/**
 * Tadabbur long-form articles — surah 51.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "51:1": {
    "sections": [
      {
        "h": {
          "en": "Two Words to Open a Surah",
          "bn": "দুই শব্দে সূরার সূচনা"
        },
        "p": [
          {
            "en": "Wa-dh-dhariyati dharwa: by the scatterers, scattering. The verse is two words long, and it gives the surah its name. Al-Qurtubi says Surat adh-Dhariyat is Makki by the word of all, and counts sixty verses in it; al-Baghawi also marks it Makki. Ma'arif al-Qur'an notes that its subject, like that of Surat Qaf before it, is mainly the Hereafter: resurrection, reckoning, judgement, and Allah's reward and punishment. The surah does not begin with that subject stated outright. It begins with an oath.",
            "bn": "ওয়ায-যারিয়াতি যারওয়া: শপথ বিক্ষেপকারীদের, যারা ছড়িয়ে দেয়। আয়াতটি মাত্র দুই শব্দের, আর এখান থেকেই সূরার নাম। কুরতুবী বলেন, সূরা যারিয়াত সবার মতেই মক্কী, আর এর আয়াত ষাটটি। বাগাভীও একে মক্কী বলেছেন। মাআরিফুল কুরআন জানায়, আগের সূরা কাফের মতো এ সূরারও মূল বিষয় আখিরাত: পুনরুত্থান, হিসাব, বিচার, আর আল্লাহর পুরস্কার ও শাস্তি। তবে সূরাটি সে কথা সরাসরি বলে শুরু হয় না। শুরু হয় একটি শপথ দিয়ে।"
          },
          {
            "en": "Ma'arif describes the opening as Allah swearing by four phenomena that the promise of resurrection is true and will come to pass. This verse is the first of the four. The next three, 51:2 to 51:4, each begin with fa, and then: the load-bearers, the easy runners, the distributors of command. The thing sworn to arrives in 51:5, what you are promised is true. This article stays with the first, the wind, and with what the commentators say about it.",
            "bn": "মাআরিফের ভাষায়, শুরুতে আল্লাহ চারটি জিনিসের শপথ করে বলছেন যে পুনরুত্থানের ওয়াদা সত্য, তা ঘটবেই। এ আয়াত সেই চারটির প্রথমটি। পরের তিনটি আয়াত, ৫১:২ থেকে ৫১:৪, প্রতিটি শুরু হয় ফা দিয়ে, যার অর্থ তারপর: বোঝা বহনকারীরা, সহজে চলমানরা, আর কাজ বণ্টনকারীরা। যে কথার উপর শপথ, তা আসে ৫১:৫ আয়াতে: তোমাদের যে ওয়াদা দেওয়া হয়েছে তা সত্য। এ লেখা থাকবে প্রথমটির সঙ্গে, অর্থাৎ বাতাস, আর মুফাসসিররা তার সম্পর্কে যা বলেছেন তার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dust Lifted and Carried",
          "bn": "ধুলো ওড়ে, ধুলো ভাসে"
        },
        "p": [
          {
            "en": "At-Tabari gives the meaning in one line: and the winds that scatter the dust, scattering. He adds the usage behind it, that the Arabs say dharat ar-rihu at-turab and adhrat, the wind scattered the dust, in two forms of the verb. Al-Baghawi gives the same gloss and the same two forms almost word for word. Al-Qurtubi records the verb with its two verbal nouns, tadhruhu dharwan and tadhrihi dhariyan, so that dharwan, the second word of the verse, is the verbal noun of the very act the first word names.",
            "bn": "তাবারী এক বাক্যে অর্থ বলে দেন: সেই বাতাসের শপথ, যা ধুলো উড়িয়ে ছড়িয়ে দেয়। সঙ্গে তিনি ভাষার ব্যবহারটাও জানান। আরবরা বলে যারাতির রীহুত তুরাব, আবার বলে আযরাত, দুটোরই মানে বাতাস ধুলো ছড়িয়ে দিল। একই ক্রিয়ার দুই রূপ। বাগাভীও প্রায় হুবহু এই ব্যাখ্যা আর এই দুই রূপ উল্লেখ করেন। কুরতুবী ক্রিয়াটির দুটি ক্রিয়াবিশেষ্য লিখে রাখেন, তাযরূহু যারওয়ান আর তাযরীহি যারইয়ান। ফলে আয়াতের দ্বিতীয় শব্দ যারওয়া হলো ঠিক সেই কাজের নাম, যা প্রথম শব্দটি বলছে।"
          },
          {
            "en": "The Muyassar words it a little differently: Allah swore by the winds that stir up the dust, al-muthirat li-t-turab. The difference is small but worth seeing. Scattering stresses the dust spread out and carried off; stirring stresses the moment it rises from the ground. Between them the picture is complete. Nothing in the verse names the wind, and nothing names the dust. Both are understood from the act. Every commentator consulted for this verse supplies the wind, and at-Tabari, al-Baghawi, al-Qurtubi and the Muyassar also name the dust.",
            "bn": "মুয়াসসারের ভাষা একটু আলাদা: আল্লাহ শপথ করেছেন সেই বাতাসের, যা ধুলো উসকে তোলে, আল-মুসীরাতু লিত-তুরাব। পার্থক্যটা ছোট, তবু চোখে পড়ার মতো। ছড়িয়ে দেওয়ার কথায় জোর পড়ে ধুলো দূরে উড়ে যাওয়ার উপর। আর উসকে তোলার কথায় জোর পড়ে সেই মুহূর্তের উপর, যখন ধুলো মাটি ছেড়ে ওঠে। দুটো মিলে ছবিটা পূর্ণ হয়। আয়াতে বাতাসের নাম নেই, ধুলোরও নাম নেই। দুটোই বোঝা যায় কাজটা থেকে। এ আয়াতের যত তাফসীর দেখা হয়েছে, সবাই বাতাসের কথা বলেছেন। ধুলোর কথাও স্পষ্ট বলেছেন তাবারী, বাগাভী, কুরতুবী ও মুয়াসসার।"
          }
        ]
      },
      {
        "h": {
          "en": "Gentle and Fierce in One Word",
          "bn": "এক শব্দে কোমল ও প্রবল"
        },
        "p": [
          {
            "en": "As-Sa'di reads the second word for its manner. By adh-dhariyat, he says, is meant the winds that scatter in their blowing, and dharwan describes that scattering as done by their softness and their gentleness, and by their strength and their disturbing force, iz'ajuha. One word of the verse is made to hold both ends of what a wind can be: the breeze that barely shifts the dust on a path, and the gale that drives it into the eyes and rattles the doors of a house.",
            "bn": "সা'দী দ্বিতীয় শব্দটিকে পড়েন তার ধরন বোঝাতে। তাঁর কথায়, যারিয়াত মানে সেই বাতাস, যা বইতে বইতে ছড়িয়ে দেয়। আর যারওয়া সেই ছড়ানোর ধরন জানায়: কখনো নরমভাবে, কোমলভাবে, কখনো জোরে, তোলপাড় করে। আরবিতে শেষ শব্দটি ইযআজুহা, অর্থাৎ তার অস্থির করে তোলা। ফলে আয়াতের একটি শব্দ বাতাসের দুই প্রান্তই ধরে রাখে। একদিকে সেই হাওয়া, যা পথের ধুলো সামান্য নাড়ায়। অন্যদিকে সেই ঝড়, যা ধুলো চোখে ছুড়ে মারে আর ঘরের দরজা কাঁপিয়ে দেয়।"
          },
          {
            "en": "This is a reading of a word, not a lesson in weather, and as-Sa'di does not develop it further. Still, it sets a frame worth keeping for the rest of the oath. What is sworn by here is not a rare or frightening sight. It is the commonest movement in the visible world, something a person feels on the skin many times a day without remarking on it. The oath takes the ordinary, holds it up, and asks the hearer to look at it again.",
            "bn": "এ হলো একটা শব্দের ব্যাখ্যা, আবহাওয়ার পাঠ নয়। সা'দী একে আর বিস্তারিত করেননি। তবু শপথের বাকি অংশ পড়ার সময় এই দৃষ্টিটা মনে রাখার মতো। এখানে যার শপথ করা হচ্ছে, তা কোনো বিরল বা ভয়ংকর দৃশ্য নয়। দৃশ্যমান জগতে এর চেয়ে সাধারণ নড়াচড়া আর নেই। দিনে বহুবার মানুষের গায়ে লাগে, কেউ খেয়ালও করে না। শপথটি এই সাধারণ জিনিসকেই তুলে ধরে, আর শ্রোতাকে বলে: আরেকবার তাকিয়ে দেখো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question at Kufa's Pulpit",
          "bn": "কূফার মিম্বরে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "Ibn Kathir opens the surah with a report from 'Ali ibn Abi Talib (RA). He climbed the pulpit at Kufa and said: do not ask me about any verse in the Book of Allah, or any sunnah from the Messenger of Allah ﷺ, but that I will tell you of it. Ibn al-Kawwa' stood and asked: O Commander of the Believers, what is the meaning of wa-dh-dhariyati dharwa? He said: the wind. Ibn Kathir names two routes through Shu'ba and adds that it is established, thabata, through more than one route.",
            "bn": "ইবন কাসীর সূরার শুরুতে আলী ইবন আবী তালিব (রাঃ)-এর একটি বর্ণনা আনেন। তিনি কূফার মিম্বরে উঠে বললেন: আল্লাহর কিতাবের কোনো আয়াত বা রাসূলুল্লাহ ﷺ-এর কোনো সুন্নাহ সম্পর্কে আমাকে জিজ্ঞেস করো, আমি তোমাদের তা জানিয়ে দেব। ইবনুল কাওয়া উঠে দাঁড়িয়ে জিজ্ঞেস করল: হে আমীরুল মুমিনীন, ওয়ায-যারিয়াতি যারওয়া কথাটির অর্থ কী? তিনি বললেন: বাতাস। ইবন কাসীর শু'বার মাধ্যমে দুটি সূত্র উল্লেখ করেন। সঙ্গে বলেন, বর্ণনাটি একাধিক সূত্রে প্রমাণিত, আরবিতে সাবাতা।"
          },
          {
            "en": "At-Tabari gives the exchange at length, in twelve reports from 'Ali (RA) through different narrators, and the setting shifts from one to the next. In one, 'Ali has come out to ar-Rahba wearing two cloaks; in another he is addressing the people; in another he tells them from the pulpit that no one asks him about a verse but he answers it. In some a man simply asks, and in one the narrator, Khalid ibn 'Ar'ara, says he asked 'Ali himself. The answer never changes: the wind, or the winds.",
            "bn": "তাবারী ঘটনাটি বিস্তারিত আনেন, আলী (রাঃ) থেকে ভিন্ন ভিন্ন বর্ণনাকারীর মাধ্যমে বারোটি বর্ণনায়। প্রেক্ষাপট একেকটিতে একেক রকম। একটিতে আলী দুটি চাদর গায়ে রাহবায় বেরিয়ে এসেছেন। আরেকটিতে তিনি লোকদের সামনে খুতবা দিচ্ছেন। আরেকটিতে মিম্বর থেকে বলছেন, কেউ আমাকে কোনো আয়াত সম্পর্কে জিজ্ঞেস করলে আমি তাকে জানিয়ে দেব। কোনোটিতে শুধু বলা হয়েছে, এক লোক জিজ্ঞেস করল। একটিতে বর্ণনাকারী খালিদ ইবন আরআরা বলছেন, তিনি নিজেই আলীকে জিজ্ঞেস করেছিলেন। কিন্তু উত্তর কখনো বদলায়নি: বাতাস।"
          },
          {
            "en": "At-Tabari prefaces the reports with his own gloss and says the people of interpretation said the same. Besides 'Ali (RA) he cites Ibn Zayd that Ibn 'Abbas (RA) used to say: they are the winds, and Mujahid: the winds. No other meaning appears among his reports on this verse. That agreement is the finding of this section. The wind is the reading of at-Tabari, of the Companions and Successors he quotes, and of every source consulted here, apart from one view al-Qurtubi records without a name, which comes later.",
            "bn": "বর্ণনাগুলোর আগে তাবারী নিজের ব্যাখ্যা দেন, তারপর বলেন, তাফসীরবিদরাও এমনটাই বলেছেন। আলী (রাঃ) ছাড়াও তিনি ইবন যায়দের সূত্রে আনেন যে ইবন আব্বাস (রাঃ) বলতেন: এ হলো বাতাস। মুজাহিদও বলেছেন: বাতাস। এ আয়াতে তাঁর আনা বর্ণনাগুলোয় অন্য কোনো অর্থ নেই। এই ঐকমত্যটুকুই এ অংশের মূল কথা। বাতাস অর্থটি তাবারীর, তাঁর উদ্ধৃত সাহাবী ও তাবিঈদের, আর এখানে দেখা প্রতিটি উৎসের। ব্যতিক্রম শুধু একটি মত, যা কুরতুবী কারও নাম ছাড়া উল্লেখ করেছেন। সেটির কথা পরে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking to Understand",
          "bn": "বোঝার জন্য প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Qurtubi carries a sharper version, from 'Amir ibn Wathila. Ibn al-Kawwa' asked, and 'Ali (RA) replied: wayluka, sal tafaqquhan wa la tas'al ta'annutan. Woe to you: ask to gain understanding, and do not ask to make difficulty. Then he answered, for this verse and the three after it. Al-Qurtubi gives the report without a grading. The rebuke comes before the answer but does not replace it. He named the kind of asking he wanted, and then gave what was asked.",
            "bn": "কুরতুবী আমির ইবন ওয়াসিলার সূত্রে আরও কড়া একটি বর্ণনা আনেন। ইবনুল কাওয়া প্রশ্ন করলে আলী (রাঃ) বললেন: ওয়াইলাকা, সাল তাফাক্কুহান ওয়া লা তাসআল তাআন্নুতান। আফসোস তোমার জন্য! বোঝার জন্য প্রশ্ন করো, কাউকে বিপাকে ফেলার জন্য নয়। তারপর তিনি এ আয়াত আর পরের তিনটির উত্তর দিলেন। কুরতুবী বর্ণনাটির কোনো মান উল্লেখ করেননি। তিরস্কার এসেছে উত্তরের আগে, কিন্তু উত্তরের জায়গা নেয়নি। কেমন প্রশ্ন তিনি চান, সেটা বলে দিয়েছেন, তারপর যা জানতে চাওয়া হয়েছিল তা জানিয়েছেন।"
          },
          {
            "en": "At-Tabari's report through Abu as-Sahba' explains the edge. 'Ali (RA) said from the pulpit that no one would ask him about a verse but he would answer, and Ibn al-Kawwa' stood, meaning to ask what Sabigh had asked 'Umar ibn al-Khattab (RA). Al-Qurtubi tells that earlier episode through Abu Bakr al-Anbari, from as-Sa'ib ibn Yazid. A man was said to go about asking for the meaning of the Qur'an's difficult passages. He came to 'Umar and asked: what is wa-dh-dhariyati dharwa? 'Umar beat him and had him sent back to his people. Al-Qurtubi gives no grading for it.",
            "bn": "আবুস সাহবার সূত্রে তাবারীর একটি বর্ণনা এই কড়া সুরের কারণ বুঝিয়ে দেয়। আলী (রাঃ) মিম্বর থেকে বললেন, কেউ কোনো আয়াত সম্পর্কে জিজ্ঞেস করলে তিনি জানিয়ে দেবেন। তখন ইবনুল কাওয়া উঠে দাঁড়াল। তার ইচ্ছা ছিল, সাবীগ উমর ইবনুল খাত্তাব (রাঃ)-কে যা জিজ্ঞেস করেছিল, সেটাই জিজ্ঞেস করবে। আগের সেই ঘটনা কুরতুবী আনেন আবু বকর আল-আনবারীর মাধ্যমে, সাইব ইবন ইয়াযীদ থেকে। এক লোক সম্পর্কে খবর এল, সে কুরআনের জটিল অংশের ব্যাখ্যা জিজ্ঞেস করে বেড়ায়। সে উমরের কাছে এসে প্রশ্ন করল: ওয়ায-যারিয়াতি যারওয়া কী? উমর তাকে প্রহার করলেন আর তার গোত্রের কাছে ফেরত পাঠালেন। কুরতুবী এরও কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "This needs saying plainly. These reports describe one man's case in the first generation, judged by the caliph of that time, and al-Qurtubi presents it ungraded. They license nothing against any living person who asks about the Qur'an. No one today may punish, shame or shut out a questioner by appeal to them. What they set beside the verse is a question about the asker's aim. The same words can be asked to understand or asked to unsettle, and 'Ali's answer names the first as the way to ask.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ বর্ণনাগুলো প্রথম প্রজন্মের এক ব্যক্তির ঘটনা, যার বিচার করেছিলেন তখনকার খলীফা। কুরতুবী বর্ণনাটি এনেছেন মান উল্লেখ না করেই। কুরআন নিয়ে প্রশ্ন করে এমন কোনো জীবিত মানুষের বিরুদ্ধে এগুলো কোনো অনুমতি দেয় না। আজ এর দোহাই দিয়ে কোনো প্রশ্নকারীকে শাস্তি দেওয়া, অপমান করা বা দূরে ঠেলে দেওয়ার অধিকার কারও নেই। এগুলো আয়াতের পাশে একটি প্রশ্নই রেখে যায়: প্রশ্নকারীর উদ্দেশ্য কী? একই কথা জিজ্ঞেস করা যায় বোঝার জন্য, আবার কাউকে টলিয়ে দেওয়ার জন্যও। আলীর জবাব বলে দেয়, প্রশ্ন করার সঠিক পথ প্রথমটিই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reports Carry",
          "bn": "বর্ণনাগুলোতে কী আছে"
        },
        "p": [
          {
            "en": "In al-Qurtubi's version from 'Amir ibn Wathila, 'Ali (RA) answers all four verses in one breath; in Ibn Kathir's English abridgement, Ibn al-Kawwa' goes on to ask verse by verse and is answered each time. The load-bearers, the easy runners and the distributors of command belong to 51:2, 51:3 and 51:4, and are taken up with those verses. Here it is enough that the first verse's reading comes inside a sequence.",
            "bn": "আমির ইবন ওয়াসিলার সূত্রে কুরতুবীর বর্ণনায় আলী (রাঃ) এক নিঃশ্বাসে চারটি আয়াতেরই উত্তর দেন। ইবন কাসীরের ইংরেজি সংক্ষেপে ইবনুল কাওয়া একটার পর একটা আয়াত জিজ্ঞেস করে যায়, আর প্রতিবার উত্তর পায়। বোঝা বহনকারী, সহজে চলমান আর কাজ বণ্টনকারীদের কথা ৫১:২, ৫১:৩ ও ৫১:৪ আয়াতের। সেগুলোর আলোচনা সেসব আয়াতেই হবে। এখানে এটুকুই যথেষ্ট যে প্রথম আয়াতের অর্থ এসেছে একটি ধারাবাহিকতার ভেতরে।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a note on the source of this explanation. It says there is a hadith explaining the four in this way whose ascription to the Prophet ﷺ Ibn Kathir held weak, and that it is also reported as a saying of 'Umar and 'Ali (RA). The portion of Ibn Kathir consulted for this verse does not reach that report, so it is not quoted. No tafsir consulted here attaches a hadith from the standard collections to this verse, and this article cites none.",
            "bn": "এ ব্যাখ্যার উৎস নিয়ে মাআরিফুল কুরআন একটি কথা যোগ করে। চারটি জিনিসের এই ব্যাখ্যা একটি হাদিসেও এসেছে, তবে নবী ﷺ পর্যন্ত এর সূত্রকে ইবন কাসীর দুর্বল বলেছেন। আর উমর ও আলী (রাঃ)-এর কথা হিসেবেও এটি বর্ণিত আছে। এ আয়াতের জন্য ইবন কাসীরের যতটুকু দেখা হয়েছে, তাতে সেই বর্ণনা নেই, তাই এখানে তা উদ্ধৃত করা হলো না। দেখা কোনো তাফসীরই এ আয়াতের সঙ্গে প্রসিদ্ধ হাদিসগ্রন্থের কোনো হাদিস জুড়ে দেয়নি। এ লেখাতেও কোনো হাদিস উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Swear by the Wind",
          "bn": "বাতাসের শপথ কেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi states the rule first: wa-dh-dhariyat and what follows it are oaths, and when the Lord swears by a thing, He affirms honour for it. Then he gives a second view under wa qila, it was said: the meaning is, by the Lord of the scatterers. On the first, the oath falls on the wind itself and raises its standing; on the second, an understood word, Lord, carries the oath through the wind to its Maker. Al-Qurtubi sets both down without ranking them, and so does this article.",
            "bn": "কুরতুবী প্রথমে নিয়মটা বলেন: ওয়ায-যারিয়াত আর তার পরের সবগুলোই শপথ। আর রব যখন কোনো কিছুর শপথ করেন, তখন তার মর্যাদা প্রতিষ্ঠা করেন। তারপর 'বলা হয়েছে' কথাটি দিয়ে তিনি দ্বিতীয় একটি মত আনেন: অর্থ হলো, বিক্ষেপকারীদের রবের শপথ। প্রথম মতে শপথটা পড়ে বাতাসের উপরেই, আর তাতে বাতাসের মর্যাদা বাড়ে। দ্বিতীয় মতে একটি উহ্য শব্দ, রব, শপথটাকে বাতাস পেরিয়ে তার স্রষ্টার কাছে নিয়ে যায়। কুরতুবী দুটো মতই পাশাপাশি রেখেছেন, কোনোটিকে প্রাধান্য দেননি। এ লেখাও দেয় না।"
          },
          {
            "en": "As-Sa'di explains the oath by its purpose. It is an oath from Allah, the Truthful in His speech, by these mighty created things in which He placed benefit and good, upon this: that His promise is true and the Recompense, the day of reckoning for deeds, will surely happen and none can turn it away. Then he presses the point. When the Truthful, the Mighty informs of it, swears upon it and sets up the proofs for it, why do the deniers deny it, and why do those who should work for it turn away?",
            "bn": "সা'দী শপথের ব্যাখ্যা দেন তার উদ্দেশ্য দিয়ে। এ শপথ আল্লাহর, যিনি কথায় সত্যবাদী। তিনি শপথ করছেন এমন বিশাল সৃষ্টির, যার মধ্যে তিনি রেখেছেন নানা কল্যাণ আর উপকার। শপথের বিষয়: তাঁর ওয়াদা সত্য, আর প্রতিদান, অর্থাৎ আমলের হিসাবের দিন, অবশ্যই ঘটবে, কেউ তা ঠেকাতে পারবে না। তারপর তিনি কথাটা আরও চেপে ধরেন। যিনি সত্যবাদী ও মহান, তিনি নিজে যখন খবর দিচ্ছেন, শপথ করছেন, প্রমাণও দাঁড় করাচ্ছেন, তখন অস্বীকারকারীরা কেন অস্বীকার করে? আর যাদের এর জন্য আমল করার কথা, তারা কেন মুখ ফিরিয়ে নেয়?"
          },
          {
            "en": "The Muyassar holds oath and answer together in a single sentence: Allah swore by the winds that stir up dust, and by what follows, that what you are promised, O people, of resurrection and reckoning is a certain truth. Al-Qurtubi names the answer as 51:5. On why created things are sworn by, the sources here give only al-Qurtubi's honour and as-Sa'di's benefit and proof, and the article stops where they stop.",
            "bn": "মুয়াসসার শপথ আর তার জবাব এক বাক্যেই ধরে রাখে: আল্লাহ ধুলো ওড়ানো বাতাসের শপথ করেছেন, পরের জিনিসগুলোরও, এই কথার উপর যে, হে মানুষ, পুনরুত্থান ও হিসাবের যে ওয়াদা তোমাদের দেওয়া হয়েছে, তা নিশ্চিত সত্য। কুরতুবী জবাবটি চিহ্নিত করেন ৫১:৫ আয়াতে। সৃষ্টির শপথ কেন, এ প্রশ্নে এখানকার উৎসগুলো শুধু দুটি কথা দিয়েছে: কুরতুবীর মর্যাদার কথা, আর সা'দীর কল্যাণ ও প্রমাণের কথা। তাঁরা যেখানে থেমেছেন, এ লেখাও সেখানে থামছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A View Recorded Without a Name",
          "bn": "নামহীন এক মত"
        },
        "p": [
          {
            "en": "Al-Qurtubi also records, under wa qila, a different identification: that the scatterers are women who bear children, since through them the generations of people are spread, and that Allah swore by them for the righteous servants who come from them. He gives two reasons why women rather than men are meant: that they are the vessels in which both scatterings meet, and that the scattering in them lasts longer. He does not say who held this view, and places it after the reading of the wind, which he has already given through 'Ali (RA).",
            "bn": "কুরতুবী 'বলা হয়েছে' কথাটি দিয়ে আরেকটি ভিন্ন ব্যাখ্যাও লিখে রাখেন। তা হলো, যারিয়াত মানে সন্তান জন্মদানকারী নারী, কারণ তাঁদের মাধ্যমেই মানুষের প্রজন্ম ছড়িয়ে পড়ে। আর আল্লাহ তাঁদের শপথ করেছেন সেই নেক বান্দাদের কারণে, যারা তাঁদের থেকে আসে। পুরুষের বদলে নারীর কথা কেন, তার দুটি কারণও তিনি বলেন। এক, তাঁরাই সেই আধার যেখানে দুই দিকের বিস্তার এসে মেলে। দুই, তাঁদের মধ্যে এ বিস্তারের সময়কাল দীর্ঘ। এ মত কার, তিনি তা বলেননি। আর এটি রেখেছেন বাতাসের ব্যাখ্যার পরে, যা তিনি আগেই আলী (রাঃ)-এর সূত্রে দিয়েছেন।"
          },
          {
            "en": "So the view is recorded, not adopted. Against it stands the reading at-Tabari reports from 'Ali, Ibn 'Abbas and Mujahid, which every other source here repeats. It is set down only so that the record of what al-Qurtubi gives is complete. A reader who meets it elsewhere will know how it was introduced: as something said, after the agreed reading.",
            "bn": "অর্থাৎ মতটি লিখে রাখা হয়েছে, গ্রহণ করা হয়নি। এর বিপরীতে আছে সেই অর্থ, যা তাবারী আলী, ইবন আব্বাস ও মুজাহিদ থেকে বর্ণনা করেছেন। এখানকার বাকি সব উৎসও সেটাই বলে। কুরতুবী যা দিয়েছেন, তার পূর্ণ চিত্র রাখতেই শুধু এটি উল্লেখ করা হলো। পাঠক অন্য কোথাও এ মত পেলে জানবেন, এটি এসেছিল 'বলা হয়েছে' হিসেবে, সর্বসম্মত অর্থের পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Known by What It Moves",
          "bn": "যা নাড়ায়, তা দিয়েই চেনা"
        },
        "p": [
          {
            "en": "Nobody sees the wind. It is known by what it moves: the dust that rises, the cloth that fills, the grass that bends together. The commentators gloss the verse by the act and supply the actor, and the oath asks the hearer to read the world the same way, to notice the movement and not stop at it. As-Sa'di's soft and strong fits what anyone has felt. The air that cools a face at evening is the same air that lifts a roof in a storm.",
            "bn": "বাতাস কেউ দেখে না। তাকে চেনা যায় সে যা নাড়ায় তা দিয়ে: ধুলো ওঠে, কাপড় ফুলে ওঠে, ঘাস একসঙ্গে নুয়ে পড়ে। মুফাসসিররা আয়াতের ব্যাখ্যা দেন কাজটা দিয়ে, তারপর যে করছে তাকে চিনিয়ে দেন। শপথটা শ্রোতাকে দুনিয়াকেও এভাবেই পড়তে বলে: নড়াচড়াটা খেয়াল করো, কিন্তু সেখানেই থেমে যেয়ো না। সা'দীর নরম আর প্রবলের কথা যে কেউ নিজের গায়ে টের পেয়েছে। সন্ধ্যায় যে হাওয়া মুখ জুড়িয়ে দেয়, ঝড়ের সময় সেই হাওয়াই ঘরের চাল উড়িয়ে নেয়।"
          },
          {
            "en": "Two things stay with the reader. One is the oath, which in every source consulted here is set to make a promise certain, the promise that 51:5 states. The other is the scene at Kufa. The verse was asked about by someone who, by at-Tabari's report, meant to test, and the answer named a better way to ask. The surah's first words invite a person to look and to ask, and the reports attached to them require only that the looking and the asking be done in order to understand.",
            "bn": "পাঠকের মনে দুটি জিনিস থেকে যায়। একটি শপথ। এখানে দেখা প্রতিটি উৎসে এর কাজ একটি ওয়াদাকে নিশ্চিত করা, যে ওয়াদার কথা আছে ৫১:৫ আয়াতে। অন্যটি কূফার সেই দৃশ্য। তাবারীর বর্ণনা অনুযায়ী প্রশ্নকারীর মনে ছিল পরীক্ষা করার ইচ্ছা, আর জবাবে তাকে প্রশ্ন করার ভালো পথটা দেখিয়ে দেওয়া হলো। সূরার প্রথম শব্দগুলো মানুষকে তাকাতে আর প্রশ্ন করতে ডাকে। এর সঙ্গে যুক্ত বর্ণনাগুলো শুধু এটুকু চায়: তাকানো আর প্রশ্ন করা হোক বোঝার জন্য।"
          }
        ]
      }
    ]
  },
  "51:3": {
    "sections": [
      {
        "h": {
          "en": "Runners Named by Their Running",
          "bn": "চলা দিয়েই যাদের পরিচয়"
        },
        "p": [
          {
            "en": "Fa-l-jariyati yusra: then by those that run with ease. The verse is two words long in Arabic, the third of the four oaths that open Surat adh-Dhariyat. It follows the scatterers of 51:1 and the load-bearers of 51:2, and comes before the distributors of command in 51:4, after which the thing sworn to is stated in 51:5. Like the oaths around it, it does not name what runs. Al-jariyat is a participle, those that run, and the reader supplies the runner from the act.",
            "bn": "ফাল-জারিয়াতি ইউসরা: তারপর শপথ তাদের, যারা অনায়াসে চলে। আরবিতে আয়াতটি মাত্র দুটি শব্দের। সূরা আয-যারিয়াত যে চারটি শপথ দিয়ে শুরু হয়েছে, এটি তার তৃতীয়টি। এর আগে আছে ৫১:১ আয়াতের বিক্ষিপ্তকারীরা আর ৫১:২ আয়াতের ভারবাহীরা, পরে ৫১:৪ আয়াতের কাজ বণ্টনকারীরা। তারপর ৫১:৫ আয়াতে আসে সেই কথা, যার উপর শপথ করা হয়েছে। আশপাশের শপথগুলোর মতো এখানেও কে চলছে, তার নাম নেই। আল-জারিয়াত মানে যারা চলে। চলমানটি কে, পাঠককে তা কাজ দেখেই বুঝে নিতে হয়।"
          },
          {
            "en": "The second word, yusran, is where the commentators agree. At-Tabari glosses it sahlan yasiran, easily and lightly. Al-Baghawi has jaryan sahlan, an easy running. The Muyassar spells it out as a running that has ease and smoothness, jaryan dha yusrin wa suhula, and as-Sa'di uses almost the same pair, 'ala wajh al-yusr wa-s-suhula. Ma'arif al-Qur'an renders it as sailing smoothly and with ease. On how the runners run, there is no dispute. The question this verse raises is the other one: who or what is running.",
            "bn": "দ্বিতীয় শব্দ ইউসরান নিয়ে তাফসীরকারেরা একমত। তাবারী এর ব্যাখ্যা দেন সাহলান ইয়াসীরান, সহজে ও হালকাভাবে। বাগাভী বলেন জারইয়ান সাহলান, সহজ চলা। মুয়াসসার খুলে বলে: এমন চলা, যাতে আছে সহজতা ও স্বাচ্ছন্দ্য, জারইয়ান যা ইউসরিন ওয়া সুহূলা। সা'দী প্রায় একই জোড়া শব্দ ব্যবহার করেন: আলা ওয়াজহিল ইউসরি ওয়াস-সুহূলা। মাআরিফুল কুরআন এর অর্থ করে মসৃণভাবে ও স্বচ্ছন্দে চলা। কীভাবে চলে, তা নিয়ে তাই কোনো মতভেদ নেই। এ আয়াতের আসল প্রশ্ন অন্যটি: চলছে কে, বা কী?"
          }
        ]
      },
      {
        "h": {
          "en": "The Ships of 'Ali's Answer",
          "bn": "আলী (রাঃ)-এর জবাবে জাহাজ"
        },
        "p": [
          {
            "en": "The reading most of the sources give is the ships. Ibn Kathir's Arabic carries it as part of the exchange at Kufa: the questioner asks about fa-l-jariyati yusra, and 'Ali (RA) says: as-sufun, the ships. His English abridgement gives the same answer within the same exchange. That scene, with its setting and its rebuke, is told in full with 51:1 and is not retold here. What matters for this verse is the single word of the answer, and how widely the commentators take it up.",
            "bn": "বেশিরভাগ সূত্র যে অর্থ দেয়, তা হলো জাহাজ। ইবন কাসীরের আরবি তাফসীরে কথাটি এসেছে কূফার সেই প্রশ্নোত্তরের অংশ হিসেবে: প্রশ্নকারী ফাল-জারিয়াতি ইউসরা সম্পর্কে জানতে চান, আর আলী (রাঃ) বলেন: আস-সুফুন, জাহাজসমূহ। তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণেও একই প্রশ্নোত্তরের ভেতরে একই জবাব। সেই ঘটনার পরিবেশ আর তিরস্কারসহ পুরো কাহিনি ৫১:১ আয়াতের আলোচনায় বলা হয়েছে, এখানে তা আর বলা হচ্ছে না। এ আয়াতের জন্য দরকারি হলো জবাবের একটিমাত্র শব্দ, আর তাফসীরকারেরা সেটি কতটা ব্যাপকভাবে গ্রহণ করেছেন।"
          },
          {
            "en": "At-Tabari makes it his own gloss: the ships that run in the seas, easily. Al-Baghawi says they are the ships that run in the water with an easy running. The Muyassar, paraphrasing the whole oath, has the ships that run in the seas with a running of ease and smoothness, and Ma'arif al-Qur'an explains the phrase as the ships that sail smoothly and with ease in the water. Al-Qurtubi too puts the ships before any other view. On this reading stand at-Tabari, al-Baghawi, the Muyassar, Ma'arif and al-Qurtubi's first view, besides the report from 'Ali (RA) in Ibn Kathir.",
            "bn": "তাবারী এটিকেই নিজের ব্যাখ্যা বানান: যে জাহাজগুলো সমুদ্রে সহজে চলে। বাগাভী বলেন, এগুলো সেই জাহাজ, যা পানিতে সহজ গতিতে চলে। মুয়াসসার পুরো শপথের ভাবার্থ দিতে গিয়ে বলে: যে জাহাজ সমুদ্রে চলে সহজ ও স্বচ্ছন্দ গতিতে। মাআরিফুল কুরআনও ব্যাখ্যা করে, এরা সেই জাহাজ, যা পানিতে মসৃণভাবে ও অনায়াসে ভেসে চলে। কুরতুবীও অন্য যেকোনো মতের আগে জাহাজের কথাই বলেন। এ অর্থের পক্ষে তাই আছেন তাবারী, বাগাভী, মুয়াসসার, মাআরিফ আর কুরতুবীর প্রথম মত, সঙ্গে ইবন কাসীরে আলী (রাঃ)-এর বর্ণনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Carried by the Wind",
          "bn": "বাতাসে ভর করে চলা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's gloss adds a detail: as-sufun tajri bi-r-riyah yusran ila haythu suyyirat, the ships run by the winds, with ease, to wherever they are sent on their way. Two things stand in that line. The ship's ease comes from the wind, not from the ship, and its course is set for it: suyyirat is passive, they were made to travel. So the wind of 51:1, which the commentators read as raising dust, returns in al-Qurtubi's gloss on the third oath as the force that carries the boats. He does not draw that connection himself; it lies in his wording.",
            "bn": "কুরতুবীর ব্যাখ্যায় একটি বাড়তি খুঁটিনাটি আছে: আস-সুফুনু তাজরী বির-রিয়াহি ইউসরান ইলা হাইসু সুইয়িরাত। জাহাজগুলো বাতাসের জোরে অনায়াসে চলে, যেদিকে তাদের চালিয়ে নেওয়া হয় সেদিকে। এ বাক্যে দুটি জিনিস লক্ষ করার মতো। জাহাজের সহজতা আসে বাতাস থেকে, জাহাজ থেকে নয়। আর তার পথও অন্য কেউ ঠিক করে দেয়: সুইয়িরাত শব্দের অর্থই হলো, তাদের চালানো হয়েছে। ফলে ৫১:১ আয়াতে যে বাতাস ধুলো ওড়ায় বলে তাফসীরকারেরা বলেন, কুরতুবীর এই ব্যাখ্যায় তৃতীয় শপথে সেই বাতাসই নৌকা বয়ে নিয়ে যায়। সংযোগটা তিনি নিজে টানেননি, তবে তাঁর শব্দের মধ্যেই তা আছে।"
          },
          {
            "en": "The Qur'an's own vocabulary sits close to this reading. In 42:32 the ships are called al-jawar, the runners, a word from the same root, and they are in the sea like mountains; 42:33 adds that if He willed He would still the wind, and they would stay motionless on the sea's surface. In 69:11, when the water overflowed, the vessel in which people were carried is al-jariya, the running one. None of the commentaries consulted for this verse cites these passages here. They are set beside it only to show how the Qur'an itself uses the word.",
            "bn": "কুরআনের নিজের শব্দভান্ডারও এ অর্থের কাছাকাছি। ৪২:৩২ আয়াতে জাহাজকে বলা হয়েছে আল-জাওয়ার, অর্থাৎ চলমানেরা। শব্দটি একই ধাতু থেকে, আর সেগুলো সমুদ্রে পাহাড়ের মতো। ৪২:৩৩ আয়াত যোগ করে, তিনি চাইলে বাতাস থামিয়ে দিতেন, আর জাহাজগুলো সমুদ্রের পিঠে নিশ্চল পড়ে থাকত। ৬৯:১১ আয়াতে পানি যখন সীমা ছাড়িয়ে গেল, তখন মানুষকে যে নৌযানে বহন করা হলো, তার নাম আল-জারিয়া, চলমান। এ আয়াতের জন্য দেখা কোনো তাফসীর এখানে এসব আয়াতের উল্লেখ করেনি। কুরআন নিজে শব্দটি কীভাবে ব্যবহার করে, শুধু তা দেখাতেই এগুলো পাশে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Runners Are Clouds",
          "bn": "চলমান যখন মেঘ"
        },
        "p": [
          {
            "en": "Al-Qurtubi then records a second view, introduced with wa qila, it was said: the runners are the clouds. He gives two ways of reading the ease on that view. In the first, yusran concerns their direction: they run to whatever lands and places Allah drives them. In the second, it concerns their manner: the ease of their moving along, which he says was well known among the Arabs. He names no one who held the view, and he gives it after the ships, which he states without any such qualifier.",
            "bn": "এরপর কুরতুবী 'ওয়া কীলা', অর্থাৎ বলা হয়েছে, কথাটি দিয়ে দ্বিতীয় একটি মত আনেন: চলমানেরা হলো মেঘ। এ মতে ইউসরান শব্দের দুটি দিক তিনি দেখান। প্রথমটি গন্তব্যের কথা: আল্লাহ যে দেশে, যে ভূখণ্ডে মেঘকে হাঁকিয়ে নেন, সেদিকেই তা চলে। দ্বিতীয়টি চলার ধরনের কথা: মেঘ যে সহজভাবে ভেসে যায়, সেটাই, আর তাঁর ভাষায় আরবদের কাছে এটা সুপরিচিত। এ মত কার, তা তিনি বলেন না। জাহাজের কথা তিনি কোনো 'বলা হয়েছে' ছাড়াই আগে বলেছেন, মেঘের মত এসেছে তার পরে।"
          },
          {
            "en": "For the second way he quotes a line of al-A'sha on a woman's walk: her going from her neighbour's house is like the going of a cloud, neither lingering nor hurried (our translation). The line is cited for a single sense, the unhurried glide of a cloud, and it is the only poetry in the sources on this verse. Al-Qurtubi does not say how this view stands with 51:2, which the sources here read as the clouds bearing their load of water. On his account it simply sits as a second opinion after the first.",
            "bn": "দ্বিতীয় দিকের পক্ষে তিনি কবি আ'শার একটি পঙক্তি আনেন, এক নারীর হাঁটার বর্ণনা: প্রতিবেশিনীর ঘর থেকে তার চলে আসা যেন মেঘের ভেসে চলা, না ঢিলেমি, না তাড়াহুড়া (আমাদের অনুবাদ)। পঙক্তিটি আনা হয়েছে শুধু মেঘের ধীর, মসৃণ চলাটুকু বোঝাতে, আর এ আয়াতের সূত্রগুলোর মধ্যে এটিই একমাত্র কবিতা। ৫১:২ আয়াতকে এখানকার সূত্রগুলো পড়েছে পানির বোঝা বয়ে চলা মেঘ হিসেবে। এ মতের সঙ্গে সেই আয়াতের সম্পর্ক কী, কুরতুবী তা বলেন না। তাঁর বর্ণনায় এটি প্রথম মতের পরে রাখা দ্বিতীয় একটি অভিমত মাত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Stars Along Their Courses",
          "bn": "কক্ষপথে চলা তারা"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse a third way. Fa-l-jariyati yusra, he writes, are the stars, which run with ease and smoothness. He then names what they give. By them the heavens are adorned; by them people find their way in the darknesses of land and sea; and benefit is drawn from reflecting on them. He offers no other identification and does not mention the ships. In his note the third oath is lifted off the sea entirely and set in the sky, among the lights a traveller steers by.",
            "bn": "সা'দী আয়াতটি পড়েন তৃতীয় এক ভাবে। তাঁর মতে ফাল-জারিয়াতি ইউসরা হলো তারকারাজি, যা সহজে ও স্বচ্ছন্দে চলে। তারপর তিনি গুনে দেন তারা কী দেয়। তাদের দিয়ে আকাশমণ্ডলী সাজানো হয়। তাদের দেখে মানুষ স্থল ও সমুদ্রের অন্ধকারে পথ খুঁজে পায়। আর তাদের নিয়ে চিন্তা করে শিক্ষা নেওয়া যায়। অন্য কোনো অর্থ তিনি দেন না, জাহাজের কথাও তোলেন না। তাঁর ব্যাখ্যায় তৃতীয় শপথ সমুদ্র ছেড়ে পুরোপুরি উঠে যায় আকাশে, সেই আলোগুলোর মাঝে, যা দেখে মুসাফির পথ চলে।"
          },
          {
            "en": "His words echo the Qur'an elsewhere, though he does not cite those verses in this note. In 37:6 Allah adorns the nearest heaven with an adornment of stars, and in 6:97 He placed the stars for people to be guided by them through the darknesses of land and sea, the very phrase as-Sa'di uses. The root of al-jariyat is also used of stars: 81:15 and 81:16 swear by al-khunnas, al-jawar al-kunnas, those that retreat, run their courses and set. As with the ships, the Qur'an's own usage leaves the word open.",
            "bn": "তাঁর কথায় কুরআনের অন্য আয়াতের প্রতিধ্বনি আছে, যদিও এ ব্যাখ্যায় তিনি সেগুলো উল্লেখ করেননি। ৩৭:৬ আয়াতে আল্লাহ নিকটতম আকাশকে তারকারাজির সৌন্দর্যে সাজিয়েছেন। ৬:৯৭ আয়াতে তিনি তারকা বানিয়েছেন, যাতে মানুষ স্থল ও সমুদ্রের অন্ধকারে সেগুলো দেখে পথ পায়। সা'দী হুবহু এই শব্দগুলোই ব্যবহার করেছেন। তারকার বেলাতেও আল-জারিয়াতের ধাতু ব্যবহৃত হয়েছে: ৮১:১৫ ও ৮১:১৬ আয়াতে শপথ করা হয়েছে আল-খুন্নাস, আল-জাওয়ার আল-কুন্নাসের, যারা পিছিয়ে যায়, নিজ পথে চলে আর অস্ত যায়। জাহাজের মতো এখানেও কুরআনের নিজের ব্যবহার শব্দটিকে খোলা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ladder From Earth to Sky",
          "bn": "নিচ থেকে ধাপে ধাপে উপরে"
        },
        "p": [
          {
            "en": "Ibn Kathir's English abridgement records the stars reading too, right after the answer from 'Ali (RA): some scholars said that al-jariyat yusra refers to the stars that float in their orbits with ease. It does not name those scholars. It does draw out what the reading would mean for the oaths. They would rise in order, beginning with the lower and going up: the winds bring the clouds, the stars are above them, and the angels who distribute by Allah's command are above that, descending with His legislative orders and the decrees He determines.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণেও তারার অর্থটি আছে, আলী (রাঃ)-এর জবাবের ঠিক পরে: কিছু আলেম বলেছেন, আল-জারিয়াত ইউসরা মানে সেই তারা, যা নিজ কক্ষপথে অনায়াসে ভেসে চলে। সেই আলেমদের নাম সেখানে নেই। তবে এ অর্থ মানলে শপথগুলোর ক্রম কেমন দাঁড়ায়, তা বলা আছে। শপথগুলো তখন নিচ থেকে ধাপে ধাপে উপরে ওঠে। বাতাস মেঘ নিয়ে আসে, তার উপরে তারা, আর তারও উপরে সেই ফেরেশতারা, যারা আল্লাহর আদেশে বণ্টন করেন এবং তাঁর শরয়ী বিধান ও নির্ধারিত ফয়সালা নিয়ে নেমে আসেন।"
          },
          {
            "en": "On the ships reading the sequence runs differently, and the Muyassar shows it plainly. Its paraphrase keeps the fa of each verse: Allah swore by the winds that stir up the dust, then the clouds carrying a great weight of water, then the ships that run in the seas, then the angels who apportion Allah's command among His creation. Ma'arif al-Qur'an lists the same four. Here the line passes from wind to cloud, down to the sea, and then to the unseen. Neither source says its order rules out the other.",
            "bn": "জাহাজের অর্থ ধরলে ক্রমটা অন্যরকম, আর মুয়াসসার তা পরিষ্কার দেখায়। তার ভাবার্থে প্রতিটি আয়াতের 'ফা', অর্থাৎ তারপর, রয়ে গেছে: আল্লাহ শপথ করেছেন ধুলো ওড়ানো বাতাসের, তারপর পানির বিরাট বোঝা বয়ে চলা মেঘের, তারপর সমুদ্রে চলা জাহাজের, তারপর সেই ফেরেশতাদের, যারা সৃষ্টির মাঝে আল্লাহর আদেশ বণ্টন করেন। মাআরিফুল কুরআনও এই চারটিই গোনায়। এখানে ধারা চলে বাতাস থেকে মেঘে, সেখান থেকে নেমে সমুদ্রে, তারপর অদৃশ্য জগতে। কোনো সূত্রই বলে না যে তার ক্রম অন্যটিকে বাতিল করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Answers Kept Side by Side",
          "bn": "তিন উত্তর, পাশাপাশি রাখা"
        },
        "p": [
          {
            "en": "Put together, the sources give three identifications of the runners. The ships: 'Ali (RA) in Ibn Kathir, at-Tabari, al-Baghawi, the Muyassar, Ma'arif, and al-Qurtubi's first view. The clouds: al-Qurtubi's second, under it was said. The stars: as-Sa'di, and the unnamed scholars in Ibn Kathir's English. The count leans to the ships, but none of these works argues against the others; al-Qurtubi and Ibn Kathir set the other views down without refuting them. This article does the same and settles nothing.",
            "bn": "সব সূত্র একসঙ্গে রাখলে চলমানদের তিনটি পরিচয় পাওয়া যায়। জাহাজ: ইবন কাসীরে আলী (রাঃ), তাবারী, বাগাভী, মুয়াসসার, মাআরিফ, আর কুরতুবীর প্রথম মত। মেঘ: 'বলা হয়েছে' দিয়ে আনা কুরতুবীর দ্বিতীয় মত। তারা: সা'দী, আর ইবন কাসীরের ইংরেজি সংস্করণের নামহীন আলেমরা। সংখ্যায় জাহাজের পাল্লা ভারী। তবে এর কোনো গ্রন্থই অন্য মতের বিরুদ্ধে যুক্তি দেয় না। কুরতুবী ও ইবন কাসীর অন্য মতগুলো খণ্ডন না করেই লিখে রাখেন। এ লেখাও তা-ই করছে, কোনো মীমাংসা টানছে না।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a note on where the ships reading comes from. It says there is a hadith explaining the four oaths this way whose ascription to the Prophet ﷺ Ibn Kathir held weak, and that it is also reported as a saying of 'Umar and 'Ali (RA). So the identification of the runners as ships is carried as the word of those Companions, not as the Prophet's ﷺ own words, and it is attributed to them here. No tafsir consulted for this verse attaches a sound hadith to it.",
            "bn": "জাহাজের অর্থটি কোথা থেকে এসেছে, সে বিষয়ে মাআরিফুল কুরআন একটি টীকা যোগ করে। সেখানে বলা হয়েছে, চারটি শপথের এমন ব্যাখ্যা নিয়ে একটি হাদীস আছে, যাকে নবী ﷺ-এর বাণী হিসেবে চালানোকে ইবন কাসীর দুর্বল বলেছেন। আবার এটি উমর (রাঃ) ও আলী (রাঃ)-এর বক্তব্য হিসেবেও বর্ণিত। তাই চলমানদের জাহাজ বলে চেনানো এসেছে ওই সাহাবীদের কথা হিসেবে, নবী ﷺ-এর নিজের বাণী হিসেবে নয়, আর এখানে তা তাঁদের নামেই বলা হলো। এ আয়াতের জন্য দেখা কোনো তাফসীর আয়াতটির সঙ্গে কোনো সহীহ হাদীস জোড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sea Travellers With a Question",
          "bn": "সমুদ্রযাত্রীদের এক প্রশ্ন"
        },
        "p": [
          {
            "en": "One narration, which no commentator here attaches to this verse, shows that ships on the sea were part of the lives of the first Muslims. At-Tirmidhi (69) records: Abu Hurairah narrated: \"A man asked Allah's Messenger 'O Messenger of Allah! We sail the seas, and we only carry a little water with us. If we use it for Wudu then we will go thirsty. So shall we perform Wudu from the (water of the) sea?' Allah's Messenger said: 'Its water is pure, and its dead are lawful.'\" At-Tirmidhi grades it hasan sahih.",
            "bn": "একটি বর্ণনা আছে, যা এখানকার কোনো তাফসীরকার এ আয়াতের সঙ্গে জোড়েননি, তবে তা দেখায় যে সমুদ্রে জাহাজে চলা প্রথম যুগের মুসলমানদের জীবনেরই অংশ ছিল। তিরমিযী (৬৯) বর্ণনা করেন, আবূ হুরায়রা (রাঃ) বলেন: এক ব্যক্তি রাসূলুল্লাহ ﷺ-কে জিজ্ঞেস করল, হে আল্লাহর রাসূল! আমরা সমুদ্রে সফর করি, আর সঙ্গে সামান্য পানি নিয়ে যাই। সেটা দিয়ে ওযু করলে আমরা তৃষ্ণার্ত থাকব। তাহলে কি আমরা সমুদ্রের পানি দিয়ে ওযু করব? রাসূলুল্লাহ ﷺ বললেন: তার পানি পবিত্র, আর তার মৃত প্রাণী হালাল। তিরমিযী হাদীসটিকে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "The question came from people for whom the sea was a road, and the answer lightened their worship on it: they need not go thirsty to save their water for wudu. That is the only use made of the narration here. It is not an explanation of 51:3, and no commentator consulted links the two. It stands beside a verse that swears by ships running with ease as a reminder that those who first heard the surah knew such voyages, with their ease and their hardship alike.",
            "bn": "প্রশ্নটি এসেছিল এমন মানুষদের কাছ থেকে, সমুদ্র যাদের চলার পথ। আর জবাবটি সেই পথে তাদের ইবাদত হালকা করে দিল: ওযুর জন্য পানি বাঁচাতে তাদের তৃষ্ণার্ত থাকতে হবে না। বর্ণনাটি এখানে শুধু এটুকুর জন্যই আনা। এটি ৫১:৩ আয়াতের ব্যাখ্যা নয়, আর এখানে দেখা কোনো তাফসীরকার এ দুটিকে যুক্ত করেননি। অনায়াসে চলা জাহাজের শপথের পাশে এটি শুধু মনে করিয়ে দেয়, যারা প্রথম এ সূরা শুনেছিলেন, তাঁরা এমন সফর চিনতেন, তার সহজতা আর কষ্ট দুই-ই।"
          }
        ]
      },
      {
        "h": {
          "en": "Ease That Is Lent",
          "bn": "ধার করা সহজতা"
        },
        "p": [
          {
            "en": "Across the three readings, one thing holds: what runs, runs easily, and it runs for others. In al-Qurtubi's wording the ships run by the winds to where they are sent, and the clouds go where Allah drives them; as-Sa'di's stars adorn the sky and guide those lost in the dark. The ease is not presented as the runner's own achievement. The oath picks out not the strain of a voyage but its smoothness, and asks the hearer to look again at what usually passes without remark.",
            "bn": "তিনটি অর্থের মধ্যেই একটি কথা স্থির: যা চলে, তা চলে সহজে, আর চলে অন্যের কাজে। কুরতুবীর ভাষায় জাহাজ বাতাসের জোরে চলে, যেদিকে পাঠানো হয় সেদিকে, আর মেঘ যায় সেখানে, যেখানে আল্লাহ তাকে হাঁকিয়ে নেন। সা'দীর তারা আকাশ সাজায়, অন্ধকারে পথহারাকে পথ দেখায়। কোনো ব্যাখ্যাতেই এই সহজতাকে চলমানের নিজের কৃতিত্ব বলা হয়নি। শপথ এখানে সফরের কষ্টকে নয়, তার মসৃণতাকে তুলে ধরে। যা সাধারণত চোখ এড়িয়ে যায়, শ্রোতাকে তা আবার দেখতে বলে।"
          },
          {
            "en": "The oaths then reach their answer: what you are promised is true, says 51:5, and 51:6 adds that the recompense will occur. Those verses are taken up in their own place. For this verse it is enough that a smooth crossing, a passing cloud or a clear night of stars is the kind of thing the surah swears by. Whoever arrives safely after a journey has been carried by ease of this sort. The verse asks that it be noticed, and that the promise sworn to by such things be held as surely as the ease itself is relied on.",
            "bn": "এরপর শপথগুলো তাদের জবাবে পৌঁছায়: ৫১:৫ আয়াত বলে, তোমাদের যে প্রতিশ্রুতি দেওয়া হয়েছে তা সত্য, আর ৫১:৬ আয়াত যোগ করে, প্রতিফল অবশ্যই ঘটবে। সে আয়াতগুলোর আলোচনা তাদের নিজের জায়গায়। এ আয়াতের জন্য এটুকুই যথেষ্ট যে নির্বিঘ্ন সমুদ্রপাড়ি, ভেসে যাওয়া মেঘ বা তারাভরা পরিষ্কার রাত, এমন জিনিসেরই শপথ করে এ সূরা। সফর শেষে যিনি নিরাপদে ঘরে ফেরেন, তিনিও এমন সহজতাতেই বাহিত হয়েছেন। আয়াতটি চায় আপনি তা খেয়াল করুন। আর যে সহজতার উপর আপনি রোজ ভরসা করেন, তার শপথে বাঁধা প্রতিশ্রুতির উপরও যেন ততটাই ভরসা থাকে।"
          }
        ]
      }
    ]
  },
  "51:4": {
    "sections": [
      {
        "h": {
          "en": "An Oath by a Sharing Out",
          "bn": "ভাগ করে দেওয়ার শপথ"
        },
        "p": [
          {
            "en": "Fa-l-muqassimati amra: then by those who distribute a matter. The verse is two words long in Arabic, and it is the last of the four oaths that open Surat adh-Dhariyat. The scatterers of 51:1, the load-bearers of 51:2 and the runners of 51:3 have gone before it, and the statement all four are sworn for follows at once in 51:5: what you are promised is true. Like its companions, the verse gives an act and leaves the doer unnamed. The difference lies in the act.",
            "bn": "ফাল-মুকাসসিমাতি আমরা: তারপর শপথ তাদের, যারা বিষয় বণ্টন করে। আরবিতে আয়াতটি মাত্র দুই শব্দের। সূরা আয-যারিয়াতের শুরুতে যে চারটি শপথ, এটি তার শেষটি। এর আগে গেছে ৫১:১ আয়াতের ধুলো ওড়ানো বাতাস, ৫১:২ আয়াতের বোঝা বহনকারী আর ৫১:৩ আয়াতের অনায়াসে চলা জিনিস। যে কথার জন্য এত শপথ, তা আসে ঠিক পরেই, ৫১:৫ আয়াতে: তোমাদের যে ওয়াদা দেওয়া হচ্ছে তা সত্য। আগের তিনটির মতো এখানেও কাজের কথা আছে, কে করে তার নাম নেই। তফাত শুধু কাজটায়।"
          },
          {
            "en": "Scattering, carrying and running are things an eye can follow, in dust, in cloud, on water. Dividing a matter is not. What is sworn by here is an allotment, and the verse shows neither the hand that gives nor the thing given. That contrast is this article's own observation, not a commentator's. It leaves a reader with two questions: who distributes, and what is distributed? The commentaries answer the first with a single word. The second draws out lists, and the lists are not all alike.",
            "bn": "ধুলো ওড়া, বোঝা বওয়া, পানিতে ভেসে চলা: এসব চোখে দেখা যায়। বিষয় ভাগ করে দেওয়া চোখে দেখা যায় না। এখানে শপথ হচ্ছে বরাদ্দের। অথচ যে হাত দেয় আয়াত তা দেখায় না, যা দেওয়া হয় তাও না। এই তফাতটা কোনো তাফসীরকারের কথা নয়, এই লেখার নিজের লক্ষ করা। পাঠকের মনে তাই দুটি প্রশ্ন থেকে যায়: কারা বণ্টন করে, আর কী বণ্টন হয়? প্রথমটির জবাব তাফসীরগুলো দেয় এক কথায়। দ্বিতীয়টির জবাবে আসে তালিকা, আর সব তালিকা এক রকম নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Settled in a Single Word",
          "bn": "এক কথাতেই মীমাংসা"
        },
        "p": [
          {
            "en": "The angels. At-Tabari gives this as his own gloss and says the people of interpretation said the same. He then sets out twelve reports that go back to 'Ali ibn Abi Talib (RA), and one each from Ibn 'Abbas (RA) and Mujahid. In some 'Ali is asked by an unnamed man, in others by Ibn al-Kawwa', and wherever the words are given the answer on this verse is the same: the angels. The scene at Kufa, with its rebuke and its lesson about asking, is told in the article on 51:1.",
            "bn": "ফেরেশতারা। তাবারী নিজের ব্যাখ্যা হিসেবেই কথাটা বলেন, আর জানান যে তাফসীরের আলেমরাও তা-ই বলেছেন। এরপর তিনি আলী ইবন আবী তালিব (রাঃ) পর্যন্ত পৌঁছানো বারোটি বর্ণনা আনেন, আর ইবন আব্বাস (রাঃ) ও মুজাহিদ থেকে একটি করে। কোথাও আলী (রাঃ)-কে প্রশ্ন করে নাম না-জানা এক লোক, কোথাও ইবনুল কাওয়া। যেখানেই জবাবের শব্দ উল্লেখ আছে, এ আয়াতের বেলায় জবাব একই: ফেরেশতারা। কূফার সেই মজলিস, তার ধমক আর প্রশ্ন করার আদবের কথা আছে ৫১:১ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn Kathir widens the list of names. Ibn 'Abbas, Ibn 'Umar, Mujahid, Sa'id ibn Jubayr, al-Hasan, Qatada, as-Suddi and others explained the oaths this way, he writes, and at-Tabari and Ibn Abi Hatim relate nothing else. Al-Qurtubi, who records a second opinion on 51:1 and again on 51:3, records none here about who distributes. Al-Baghawi, as-Sa'di, the Muyassar and Ma'arif al-Qur'an all say angels too. The oath just before it divides its readers between ships, clouds and stars; here they come back together.",
            "bn": "ইবন কাসীর নামের তালিকাটা আরও লম্বা করেন। তিনি লেখেন, ইবন আব্বাস, ইবন উমর, মুজাহিদ, সাঈদ ইবন জুবাইর, হাসান, কাতাদা, সুদ্দী এবং আরও অনেকে শপথগুলোর এই ব্যাখ্যাই করেছেন, আর তাবারী ও ইবন আবী হাতিম এর বাইরে কিছু বর্ণনা করেননি। কুরতুবী ৫১:১ আয়াতে দ্বিতীয় মত এনেছেন, ৫১:৩ আয়াতেও এনেছেন, কিন্তু এখানে কারা বণ্টন করে সে প্রশ্নে কোনো দ্বিতীয় মত আনেননি। বাগাভী, সা'দী, মুয়াসসার ও মাআরিফুল কুরআনও ফেরেশতাই বলে। ঠিক আগের শপথে পাঠকেরা জাহাজ, মেঘ আর তারায় ভাগ হয়ে গিয়েছিলেন। এই শপথে এসে তাঁরা আবার এক জায়গায় মেলেন।"
          },
          {
            "en": "One question of status belongs here. The word angels is not in the verse. It is an explanation, and a reader should know whose. No commentary read here attaches a hadith from the standard collections to this verse. What at-Tabari sets out are sayings of 'Ali and Ibn 'Abbas (RA), who were Companions, and of Mujahid, from the generation after them. This article rests on the same ground and claims no more than that.",
            "bn": "এখানে একটা কথা বলে রাখা দরকার। ফেরেশতা শব্দটি আয়াতে নেই। এটি আয়াতের ব্যাখ্যা, আর ব্যাখ্যাটা কার, পাঠকের তা জানা থাকা ভালো। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে প্রসিদ্ধ হাদীসগ্রন্থের কোনো হাদীস জুড়ে দেয়নি। তাবারী যা আনেন তা দুই সাহাবী আলী ও ইবন আব্বাস (রাঃ)-এর কথা, আর তাঁদের পরের প্রজন্মের মুজাহিদের কথা। এই লেখাও দাঁড়িয়ে আছে সেই ভিত্তির উপরই, এর বেশি কিছু দাবি করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Command, or Affair?",
          "bn": "হুকুম, নাকি বিষয়?"
        },
        "p": [
          {
            "en": "The second word, amran, is a single noun, and the commentators render it from two sides. At-Tabari takes it as Allah's command: the angels divide amr Allah among His creation. The Muyassar repeats the phrase almost to the letter. Mujahid's answer, in at-Tabari, also has the word command in it: the angels, whom He sends down by His command upon whomever He wills. On this side the stress falls on where the thing comes from. What is shared out was first an order, issued above those who carry it.",
            "bn": "দ্বিতীয় শব্দ আমরান একটিমাত্র বিশেষ্য, আর তাফসীরকারেরা একে দুই দিক থেকে ধরেন। তাবারী ধরেন আল্লাহর হুকুম অর্থে: ফেরেশতারা তাঁর সৃষ্টির মাঝে আল্লাহর আমর বণ্টন করে। মুয়াসসার প্রায় হুবহু সেই বাক্যটিই বলে। তাবারীতে মুজাহিদের জবাবেও হুকুম কথাটা আছে: ফেরেশতারা, যাদের তিনি নিজের হুকুমে নামান, যার উপর চান। এই দিক থেকে দেখলে জোর পড়ে জিনিসটা কোথা থেকে আসে তার উপর। যা বণ্টন হচ্ছে তা আগে ছিল এক আদেশ, আর সে আদেশ জারি হয়েছে বাহকদেরও উপর থেকে।"
          },
          {
            "en": "Al-Baghawi takes the word as affairs, in the plural: they divide al-umur, matters, among the creatures. As-Sa'di likewise speaks of an affair among the affairs of this world and of the Hereafter. Ibn Kathir's wording has room for both sides. The angels come down, he says, with Allah's commands, ash-shar'iyya wa-l-kawniyya, those of His law and those of His decree over creation. The first kind tells people what to do, and the second is what happens to them. None of these writers argues against another's wording.",
            "bn": "বাগাভী শব্দটি নেন বহুবচনে, বিষয়াদি অর্থে: তারা সৃষ্টির মাঝে আল-উমূর, মানে নানা বিষয়, বণ্টন করে। সা'দীও বলেন দুনিয়া ও আখিরাতের বিষয়গুলোর কোনো একটি বিষয়ের কথা। ইবন কাসীরের কথায় দুই দিকেরই জায়গা আছে। তিনি বলেন, ফেরেশতারা নামে আল্লাহর আদেশ নিয়ে, শারইয়্যা ও কাওনিয়্যা: তাঁর শরীয়তের আদেশ, আর সৃষ্টির উপর তাঁর ফয়সালার আদেশ। প্রথমটি মানুষকে জানায় কী করতে হবে, দ্বিতীয়টি মানুষের জীবনে ঘটে। এঁদের কেউ অন্যের কথার বিরুদ্ধে যুক্তি দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Plenty and Drought Together",
          "bn": "প্রাচুর্য আর খরা পাশাপাশি"
        },
        "p": [
          {
            "en": "What, then, is delivered? Ma'arif al-Qur'an, summing up the explanation handed down, lists sustenance, water, and different kinds of difficulties and comfort, as determined by Allah's orders and decrees. Al-Qurtubi brings another list through al-Farra', who introduces it only as something that was said: the angels come with a differing matter, of plenty and drought, rain, death and events. As-Sa'di names no items at all. He has just the two headings, the affairs of this world and the affairs of the next, and between them they leave nothing out.",
            "bn": "তাহলে কী পৌঁছে দেওয়া হয়? বর্ণিত ব্যাখ্যাটির সারকথা দিতে গিয়ে মাআরিফুল কুরআন বলে রিযিক, পানি, আর নানা রকমের কষ্ট ও স্বস্তির কথা, আল্লাহর আদেশ ও ফয়সালা যেমন ঠিক করে। কুরতুবী আরেকটি তালিকা আনেন ফাররার সূত্রে, আর ফাররা সেটি আনেন শুধু 'বলা হয়েছে' বলে: ফেরেশতারা আসে ভিন্ন ভিন্ন বিষয় নিয়ে, প্রাচুর্য ও খরা, বৃষ্টি, মৃত্যু আর নানা ঘটনা। সা'দী আলাদা করে কোনো জিনিসের নাম নেন না। তাঁর আছে শুধু দুটি শিরোনাম, দুনিয়ার বিষয় আর আখিরাতের বিষয়। এ দুয়ের বাইরে আর কিছু থাকে না।"
          },
          {
            "en": "Two things stand out when the lists are laid side by side. The first is that they are mixed. Drought stands next to plenty, difficulty next to comfort, and death in the same row as rain, so what is distributed is not only what people hope for. The second is that the lists do not match item for item. No commentator here says that his is complete, and this article does not blend them together. Al-Farra''s word mukhtalif, differing, suits them all.",
            "bn": "তালিকাগুলো পাশাপাশি রাখলে দুটি জিনিস চোখে পড়ে। প্রথমত, এগুলো মেশানো। প্রাচুর্যের পাশেই খরা, স্বস্তির পাশেই কষ্ট, আর বৃষ্টির সারিতেই মৃত্যু। যা বণ্টন হয় তা তাই শুধু মানুষের চাওয়া জিনিস নয়। দ্বিতীয়ত, তালিকাগুলো হুবহু মেলে না। কোনো তাফসীরকার বলেননি যে তাঁর তালিকাই পূর্ণ, আর এই লেখাও সেগুলো মিশিয়ে ফেলে না। ফাররার মুখতালিফ শব্দটি, মানে ভিন্ন ভিন্ন, সবগুলোর সঙ্গেই মানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Servants, Separate Charges",
          "bn": "অনেক বান্দা, আলাদা আলাদা ভার"
        },
        "p": [
          {
            "en": "The verse speaks in the plural and stops there. It names no angel and describes no errand. As-Sa'di, whose note the next section takes up, adds one thing about that plural: each of them, fa-kullun minhum, Allah has set over the arranging of some affair. On his wording there are many servants, and every one of them has a charge. The distributors, one could say, were given their own portions first. That way of putting it is this article's, not as-Sa'di's.",
            "bn": "আয়াতটি বহুবচনে কথা বলে, আর সেখানেই থামে। কোনো ফেরেশতার নাম নেয় না, কোনো দায়িত্বের বর্ণনাও দেয় না। এই বহুবচন নিয়ে সা'দী একটি কথা যোগ করেন, তাঁর বাকি কথা আসছে পরের অংশে: ফাকুল্লুন মিনহুম, তাদের প্রত্যেককে আল্লাহ কোনো না কোনো বিষয়ের ব্যবস্থাপনায় রেখেছেন। তাঁর কথায় এরা অনেক বান্দা, আর প্রত্যেকেরই একটা দায়িত্ব আছে। বলা যায়, যারা বণ্টন করে, তাদের নিজেদের ভাগটাই আগে বুঝিয়ে দেওয়া হয়েছে। এভাবে বলাটা এই লেখার, সা'দীর নয়।"
          },
          {
            "en": "Elsewhere the Qur'an does name a charge: in 32:11 it speaks of the angel of death as entrusted with you. Al-Qurtubi's pages on other verses go further and list angels beside their tasks, and the lists differ. On 10:3 Jibril has revelation and Mika'il rain; on 32:5, in a saying of Ibn Sabit, Jibril has the winds and the armies. Both lists are given in the articles on those verses. Here, in 51:4, the plural is left as it is.",
            "bn": "অন্য জায়গায় কুরআন দায়িত্বের নামও নেয়: ৩২:১১ আয়াতে আছে মৃত্যুর ফেরেশতার কথা, যাকে তোমাদের দায়িত্ব দেওয়া হয়েছে। অন্য আয়াতের তাফসীরে কুরতুবী আরও এগিয়ে ফেরেশতাদের নামের পাশে তাদের কাজের তালিকা দেন, আর তালিকাগুলো এক রকম নয়। ১০:৩ আয়াতে জিবরীলের দায়িত্ব ওহি, মীকাঈলের বৃষ্টি। ৩২:৫ আয়াতে ইবন সাবিতের এক উক্তিতে জিবরীলের দায়িত্ব বাতাস ও সেনাদল। দুটি তালিকাই ঐ আয়াতগুলোর আলোচনায় আছে। এখানে, ৫১:৪ আয়াতে, বহুবচনটা যেমন আছে তেমনই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Past the Line Nor Short",
          "bn": "সীমা ছাড়ায় না, কমও দেয় না"
        },
        "p": [
          {
            "en": "As-Sa'di's note on this verse is a single sentence, and it says more than the others about how the work is done. The angels divide the matter and arrange it by Allah's permission, each in the affair he was set over, whether of this world or of the next. And none of them goes past what was measured for him, bounded and drawn, or takes anything away from it. The sentence guards both edges. Whoever delivers adds nothing and holds nothing back.",
            "bn": "এ আয়াতে সা'দীর কথা মাত্র এক বাক্যের, তবু কাজটা কীভাবে হয় সে বিষয়ে তিনিই সবচেয়ে বেশি বলেন। ফেরেশতারা আল্লাহর অনুমতিতে বিষয় বণ্টন করে, তার ব্যবস্থাপনা করে, যে যার দায়িত্বের বিষয়ে, সে বিষয় দুনিয়ার হোক বা আখিরাতের। যার জন্য যা মেপে দেওয়া হয়েছে, যে সীমা টেনে দেওয়া হয়েছে, সে তা পেরোয় না, তা থেকে কিছু কমায়ও না। বাক্যটি দুই দিকই পাহারা দেয়। যে পৌঁছে দেয় সে নিজে থেকে কিছু জুড়ে দেয় না, কিছু রেখেও দেয় না।"
          },
          {
            "en": "The Qur'an describes angels in like terms elsewhere, though as-Sa'di does not cite it here. In 16:50, just after they are mentioned, they do what they are commanded, and the article on 66:6 follows al-Qurtubi on a similar clause, neither adding to the command nor leaving any of it out. Anyone who has divided an inheritance, a wage or a plate of food knows how seldom human hands manage that. One person's share grows a little, another's shrinks, and the divider can always find a reason.",
            "bn": "কুরআন অন্য জায়গাতেও ফেরেশতাদের কথা এভাবেই বলে, যদিও সা'দী এখানে সেসব আয়াত আনেননি। ১৬:৫০ আয়াতে, তাদের উল্লেখের ঠিক পরেই, বলা হয়েছে তারা তা-ই করে যা তাদের হুকুম করা হয়। ৬৬:৬ আয়াতের আলোচনায় কাছাকাছি এক বাক্যে কুরতুবীর কথা আছে: তারা হুকুমে কিছু বাড়ায় না, কিছু বাদও দেয় না। যে কখনো মিরাস, মজুরি বা এক থালা খাবার ভাগ করেছে, সে জানে মানুষের হাতে এটা কত কম হয়। কারও ভাগ একটু বেড়ে যায়, কারওটা কমে যায়, আর যার হাতে ভাগ করার ভার সে একটা না একটা যুক্তি পেয়েই যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Dividing Is His",
          "bn": "বণ্টন আসলে তাঁরই"
        },
        "p": [
          {
            "en": "The verse calls the angels distributors, and a hearer might stop there. Several of the commentators tie the work to its source in the same breath. Mujahid: He sends them down by His command upon whomever He wills. Al-Baghawi: they divide matters among the creatures according to what they were commanded. As-Sa'di: by Allah's permission. For at-Tabari and the Muyassar, what they divide is itself Allah's command. The distributing passes through their hands, and the deciding stays with Him.",
            "bn": "আয়াতটি ফেরেশতাদের বণ্টনকারী বলে, আর শ্রোতা হয়তো সেখানেই থেমে যেতে পারেন। কিন্তু কয়েকজন তাফসীরকার একই নিঃশ্বাসে কাজটাকে তার উৎসের সঙ্গে বেঁধে দেন। মুজাহিদ বলেন, তিনি নিজের হুকুমে তাদের নামান, যার উপর চান। বাগাভী বলেন, তাদের যেমন হুকুম করা হয়েছে সে অনুযায়ীই তারা সৃষ্টির মাঝে বিষয় বণ্টন করে। সা'দী বলেন, আল্লাহর অনুমতিতে। তাবারী ও মুয়াসসারের কাছে তারা যা বণ্টন করে তা-ই আল্লাহর হুকুম। বণ্টন হয় তাদের হাত দিয়ে, ফয়সালা থাকে আল্লাহর কাছে।"
          },
          {
            "en": "The same root carries the point in 43:32. When people spoke as if the Lord's mercy were theirs to hand out, the reply was: do they divide the mercy of your Lord? It is We who have divided among them their livelihood in the life of this world. There the dividing is His outright, and here it is done by His servants. The two do not compete, since delivering a share does not make someone its giver. No commentary read here sets 43:32 beside this verse; the pairing is this article's own.",
            "bn": "একই ধাতুর শব্দে ৪৩:৩২ আয়াতও কথাটা জানিয়ে দেয়। লোকেরা যখন এমনভাবে কথা বলছিল, যেন রবের রহমত বিলি করার ভার তাদের হাতে, তখন জবাব এল: আপনার রবের রহমত কি তারা বণ্টন করে? দুনিয়ার জীবনে তাদের জীবিকা তো আমিই তাদের মাঝে বণ্টন করেছি। সেখানে বণ্টন সরাসরি তাঁর, এখানে তা হয় তাঁর বান্দাদের হাতে। দুই কথায় কোনো বিরোধ নেই, কারণ যে ভাগ পৌঁছে দেয় সে দাতা হয়ে যায় না। এখানে পড়া কোনো তাফসীর এ আয়াতের পাশে ৪৩:৩২ আনেনি। মিলিয়ে দেখাটা এই লেখার নিজের।"
          },
          {
            "en": "So the verse gives no ground for calling on an angel in need; that conclusion is this article's own. Al-Qurtubi relays here that when the Lord swears by a thing He affirms an honour for it, and to be honoured is not to be prayed to. The Prophet ﷺ, opening his night prayer, named Jibril, Mika'il and Israfil, and it was their Lord he called upon. That is in Sahih Muslim (770), a general narration not attached to this verse, and its wording is quoted in the article on 27:78.",
            "bn": "তাই নিজের প্রয়োজনে কোনো ফেরেশতাকে ডাকার ভিত্তি এ আয়াতে নেই। এই সিদ্ধান্তটুকু এই লেখার নিজের। কুরতুবী এখানে এই কথাটি বর্ণনা করেন যে রব যখন কোনো কিছুর শপথ করেন, তখন তার জন্য সম্মান সাব্যস্ত করেন। কিন্তু সম্মান পাওয়া আর দোয়ায় ডাকা এক জিনিস নয়। নবী ﷺ রাতের নামাজ শুরু করার সময় জিবরীল, মীকাঈল ও ইসরাফীলের নাম নিয়েছেন, আর ডেকেছেন তাদের রবকে। এটি আছে সহীহ মুসলিমে (৭৭০)। বর্ণনাটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়, আর এর পুরো শব্দ আছে ২৭:৭৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Unseen Hands in the Evidence",
          "bn": "প্রমাণের সারিতে অদেখা হাত"
        },
        "p": [
          {
            "en": "Why swear by them at all? Al-Baghawi answers at this very verse, and for all the oaths together: He swore by these things because of what is in them of indication of His making and His power. Ibn Kathir names what the swearing is for: it is an oath from Allah that the Resurrection will take place. The article on 51:6 follows that promise through.",
            "bn": "তাদের শপথ কেন? বাগাভী ঠিক এ আয়াতেই জবাব দেন, আর সব কটি শপথের জন্য একসঙ্গে: এসব জিনিসে তাঁর সৃষ্টি ও ক্ষমতার প্রমাণ আছে বলেই তিনি এগুলোর শপথ করেছেন। শপথ কোন কথার জন্য, তা বলেন ইবন কাসীর: এ হলো আল্লাহর পক্ষ থেকে শপথ যে পুনরুত্থান অবশ্যই ঘটবে। সেই ওয়াদার কথা আছে ৫১:৬ আয়াতের আলোচনায়।"
          },
          {
            "en": "Three of the oaths point to things people see. The fourth points to servants whom ordinary eyes do not see, though what they bring is met every day. As-Sa'di has them set over affairs of this world and of the Hereafter alike. On that wording, and this step is the article's and not his, the promise sworn to in 51:5 is no stranger to those sworn by in 51:4.",
            "bn": "তিনটি শপথ মানুষের দেখা জিনিসের দিকে ইশারা করে। চতুর্থটি ইশারা করে এমন বান্দাদের দিকে, সাধারণ চোখ যাদের দেখে না, অথচ তারা যা নিয়ে আসে তার দেখা মেলে প্রতিদিন। সা'দীর কথায় তারা দুনিয়ার বিষয়েরও দায়িত্বে, আখিরাতের বিষয়েরও। এই কথা ধরে আরেক ধাপ এগোলে, আর ধাপটা এই লেখার, তাঁর নয়, দেখা যায় ৫১:৫ আয়াতের ওয়াদা ৫১:৪ আয়াতের বান্দাদের কাছে অচেনা কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Garden Watered by Name",
          "bn": "নাম ধরে সেচ পাওয়া বাগান"
        },
        "p": [
          {
            "en": "One narration, which no commentary read here links to this verse, shows a share on its way to its owner. In Sahih Muslim (2984), Abu Hurayra (RA) relates from the Prophet ﷺ that a man in open country heard a voice in a cloud: \"Irrigate the garden of so and so.\" He followed the water to a man working in his garden, asked his name, and it was the name he had heard. The report does not say whose voice it was.",
            "bn": "একটি বর্ণনায় দেখা যায়, একজনের ভাগ কীভাবে তার কাছে পৌঁছাচ্ছে। এখানে পড়া কোনো তাফসীর অবশ্য একে এ আয়াতের সঙ্গে যুক্ত করেনি। সহীহ মুসলিমে (২৯৮৪) আবু হুরায়রা (রাঃ) নবী ﷺ থেকে বর্ণনা করেন, খোলা প্রান্তরে এক লোক মেঘের ভেতর একটি আওয়াজ শুনল: \"অমুকের বাগানে পানি দাও।\" (আমাদের অনুবাদ) পানির পিছু পিছু গিয়ে সে দেখল, এক লোক নিজের বাগানে কাজ করছে। নাম জিজ্ঞেস করতেই জানা গেল, এ সেই নাম যা সে শুনেছিল। আওয়াজটি কার, বর্ণনায় তা নেই।"
          },
          {
            "en": "Asked what he did with the garden, the man said that he looked at what it yielded and divided it: a third given in charity, a third eaten by him and his family, a third put back into the land. The water had come without his arranging it. What was left to him was the next division, which begins once a share is in a person's hands. A salary, a free hour, a skill, good health: each arrives as a portion, and each waits to be portioned again.",
            "bn": "বাগান দিয়ে কী করে জিজ্ঞেস করলে লোকটি বলল, যা ফলন হয় তা দেখে সে ভাগ করে: এক-তৃতীয়াংশ সদকা, এক-তৃতীয়াংশ নিজের ও পরিবারের খাবার, এক-তৃতীয়াংশ আবার জমিতেই ফিরিয়ে দেওয়া। পানি এসেছিল তার কোনো ব্যবস্থা ছাড়াই। তার হাতে ছিল পরের ভাগটা, যে ভাগ শুরু হয় নিজের অংশ হাতে আসার পর। বেতন, অবসরের একটি ঘণ্টা, কোনো দক্ষতা, সুস্থ শরীর: প্রতিটিই আসে ভাগ হয়ে, আর প্রতিটিই আবার ভাগ হওয়ার অপেক্ষায় থাকে।"
          },
          {
            "en": "One limit needs stating plainly. The verse says that matters are distributed; it does not say what was apportioned to anyone, or why. No one may look at another person's wealth or poverty, health or illness, gain or loss, and claim to read in it whether Allah is pleased with them or what they deserved. The verse licenses no such knowledge. What it offers is steadiness: whatever is on its way is with servants who, in as-Sa'di's account, neither overstep their measure nor cut it short.",
            "bn": "একটা সীমা সোজাসুজি বলে রাখা দরকার। আয়াতটি বলে বিষয় বণ্টন হয়। কার ভাগে কী পড়েছে, কেন পড়েছে, তা বলে না। কারও সম্পদ বা অভাব, সুস্থতা বা অসুখ, লাভ বা ক্ষতি দেখে কেউ দাবি করতে পারে না যে আল্লাহ তার উপর সন্তুষ্ট কি না, বা সে কীসের যোগ্য ছিল, তা সে জেনে গেছে। এমন জানার কোনো অনুমতি এ আয়াত দেয় না। আয়াতটি যা দেয় তা হলো মনের স্থিরতা: যা আসার পথে আছে, তা এমন বান্দাদের কাছে, যারা সা'দীর কথায় নিজের মাপ ছাড়িয়ে যায় না, কমিয়েও দেয় না।"
          }
        ]
      }
    ]
  },
  "51:6": {
    "sections": [
      {
        "h": {
          "en": "Three Words After Four Oaths",
          "bn": "চার শপথের পর তিন শব্দ"
        },
        "p": [
          {
            "en": "Wa-inna d-dina la-waqi': and indeed, the recompense will surely occur. The verse is three words long in Arabic, and it completes the answer to the four oaths that open Surat adh-Dhariyat. Ibn Kathir's English abridgement relays how 'Ali ibn Abi Talib (RA), asked by Ibn al-Kawwa' at Kufa, named the four: the winds, the clouds, the ships and the angels. Ma'arif al-Qur'an adds that Ibn Kathir held the ascription of this explanation to the Prophet ﷺ weak, and that it is also reported as a saying of 'Umar and 'Ali (RA). That scene belongs to 51:1 and is treated there.",
            "bn": "ওয়া ইন্নাদ দীনা লাওয়াকি': আর নিশ্চয়ই প্রতিফল অবশ্যই ঘটবে। আরবিতে আয়াতটি মাত্র তিনটি শব্দের। সূরা আয-যারিয়াত যে চারটি শপথ দিয়ে শুরু, তার জবাব এখানে এসে পূর্ণ হয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ জানায়, কূফায় ইবনুল কাওয়া প্রশ্ন করলে আলী ইবন আবী তালিব (রাঃ) চারটির পরিচয় দেন: বাতাস, মেঘ, নৌকা আর ফেরেশতা। মাআরিফুল কুরআন যোগ করে, এই ব্যাখ্যাকে নবী ﷺ-এর কথা হিসেবে বর্ণনা করাকে ইবন কাসীর দুর্বল বলেছেন, আর তা উমর ও আলী (রাঃ)-এর উক্তি হিসেবেও বর্ণিত। সেই ঘটনা ৫১:১ আয়াতের আলোচনায় আছে, এখানে আর নয়।"
          },
          {
            "en": "What matters here is where the answer begins and ends. Al-Baghawi marks the start on 51:5: then He mentioned what is sworn upon, and quotes it. Both he and al-Qurtubi mark the end right after this verse, with the same phrase: then He began another oath, by the heaven with its pathways. So the answer to the opening oaths is exactly two verses, 51:5 and 51:6. Ibn Kathir's English abridgement sums them up as a vow from Allah that the Resurrection shall come to pass. This article stays with the second line, read beside the first.",
            "bn": "এখানে আসল কথা হলো, জবাবটা কোথায় শুরু আর কোথায় শেষ। শুরুটা বাগাভী চিহ্নিত করেন ৫১:৫ আয়াতে: তারপর তিনি উল্লেখ করলেন যার উপর শপথ করা হয়েছে, বলে তিনি আয়াতটি উদ্ধৃত করেন। শেষটা তিনি ও কুরতুবী দুজনেই দেখান ঠিক এই আয়াতের পরে, একই কথায়: তারপর তিনি আরেকটি শপথ শুরু করলেন, পথে ভরা আকাশের শপথ। অর্থাৎ শুরুর শপথগুলোর জবাব ঠিক দুটি আয়াত, ৫১:৫ ও ৫১:৬। ইবন কাসীরের ইংরেজি সংক্ষেপ দুটিকে এক কথায় বলে: পুনরুত্থান যে ঘটবেই, এ তারই উপর আল্লাহর শপথ। এ লেখা দ্বিতীয় লাইনটিকে নিয়ে, প্রথমটির পাশে রেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reckoning, Requital, or Both",
          "bn": "হিসাব, প্রতিদান, নাকি দুটোই"
        },
        "p": [
          {
            "en": "The commentators gloss ad-din with a small set of words. Ibn Kathir's Arabic is among the briefest: wa-huwa al-hisab, and it is the reckoning. At-Tabari records the same one-word answer from Mujahid, through Ibn Abi Najih: al-hisab. Al-Baghawi joins two words, the reckoning and the recompense, al-hisab wa-l-jaza'. Al-Qurtubi takes the second alone, al-jaza'. As-Sa'di gives a fuller phrase: ad-din, which is the day of recompense and of reckoning for deeds. The Muyassar speaks of the reckoning and the reward for deeds.",
            "bn": "তাফসীরকারেরা আদ-দীনের ব্যাখ্যা দেন অল্প কয়েকটি শব্দে। ইবন কাসীরের আরবি ভাষ্য খুবই সংক্ষিপ্ত: ওয়া হুয়াল হিসাব, আর তা হলো হিসাব। তাবারী ইবন আবী নাজীহের সূত্রে মুজাহিদ থেকে ঠিক এক শব্দের একই জবাব আনেন: আল-হিসাব। বাগাভী দুটি শব্দ পাশাপাশি রাখেন, হিসাব ও প্রতিদান, আল-হিসাব ওয়াল জাযা। কুরতুবী নেন শুধু দ্বিতীয়টি, আল-জাযা। সা'দী একটু বড় করে বলেন: আদ-দীন, অর্থাৎ প্রতিদান আর আমলের হিসাবের দিন। মুয়াসসার বলে, আমলের হিসাব আর তার প্রতিদানের কথা।"
          },
          {
            "en": "At-Tabari's own gloss is the widest. The verse means, he says, that the reckoning, the reward and the punishment are wajib, binding, and that Allah requites His servants for their deeds; the people of interpretation, he adds, said the same. He then gives Qatadah by two routes. In one, Qatadah reads 51:5 and 51:6 together and says: that is the Day of Resurrection, a day on which people are requited for their deeds. In the other: the day on which Allah requites the servants for their deeds.",
            "bn": "তাবারীর নিজের ব্যাখ্যা সবচেয়ে বিস্তৃত। তিনি বলেন, আয়াতের অর্থ হলো হিসাব, পুরস্কার আর শাস্তি ওয়াজিব, অর্থাৎ অবধারিত। আল্লাহ তাঁর বান্দাদের তাদের আমলের প্রতিদান দেবেন। তাফসীরবিদেরাও এ কথাই বলেছেন বলে তিনি জানান। এরপর তিনি দুই সূত্রে কাতাদার কথা আনেন। একটি সূত্রে কাতাদা ৫১:৫ ও ৫১:৬ একসঙ্গে পড়ে বলেন: সেটা কিয়ামতের দিন, যেদিন মানুষকে তাদের আমলের প্রতিদান দেওয়া হবে। অন্য সূত্রে: যেদিন আল্লাহ বান্দাদের তাদের আমলের প্রতিদান দেবেন।"
          },
          {
            "en": "Set side by side, the glosses fall on two sides of one event. Some name the accounting, the weighing of what was done. Some name what follows from it, the requital. Al-Baghawi, as-Sa'di and at-Tabari hold both, and none of the sources treats the two as rival readings. None of them, either, takes ad-din here in the sense it carries in 109:6, for you is your religion and for me is mine. In this verse the word looks forward, to a day when deeds are answered.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে দেখা যায়, সেগুলো একই ঘটনার দুই দিকে পড়ে। কেউ নাম দেন হিসাবের, অর্থাৎ যা করা হয়েছে তা মাপার। কেউ নাম দেন তার পরে যা আসে, সেই প্রতিদানের। বাগাভী, সা'দী আর তাবারী দুটোই ধরে রাখেন, আর কোনো উৎসই এ দুটিকে পরস্পরবিরোধী পাঠ হিসেবে দেখে না। ১০৯:৬ আয়াতে দীন যে অর্থে এসেছে, তোমাদের জন্য তোমাদের দীন আর আমার জন্য আমার দীন, সে অর্থেও কেউ এখানে শব্দটি নেননি। এ আয়াতে শব্দটি সামনের দিকে তাকায়, সেই দিনের দিকে, যেদিন আমলের জবাব দিতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised First, Then Requited",
          "bn": "আগে পুনরুত্থান, পরে প্রতিদান"
        },
        "p": [
          {
            "en": "How do the two lines of the answer divide the work? At-Tabari reads 51:5 this way: what you are promised, O people, of the rising of the Hour and the raising of the dead from their graves is true, meaning it will be, a certain truth. Then, on 51:6, comes the reckoning, the reward and the punishment. On his reading the first line promises the raising and the second the requital. The Muyassar divides it in the same way: resurrection and reckoning are a certain truth, and the reckoning and reward for deeds will come about without fail.",
            "bn": "জবাবের দুই লাইন কাজটা কীভাবে ভাগ করে নেয়? তাবারী ৫১:৫ পড়েন এভাবে: হে মানুষ, কিয়ামত কায়েম হওয়া আর কবর থেকে মৃতদের ওঠানোর যে ওয়াদা তোমাদের দেওয়া হয়েছে, তা সত্য, অর্থাৎ তা ঘটবেই, নিশ্চিত সত্য। তারপর ৫১:৬ আয়াতে আসে হিসাব, পুরস্কার আর শাস্তি। তাঁর পাঠে প্রথম লাইন পুনরুত্থানের ওয়াদা দেয়, দ্বিতীয় লাইন প্রতিদানের। মুয়াসসারও একইভাবে ভাগ করে: পুনরুত্থান ও হিসাব নিশ্চিত সত্য, আর আমলের হিসাব ও প্রতিদান অবশ্যই ঘটবে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi place the promise of 51:5 elsewhere. For al-Baghawi, what you are promised is the reward and the punishment. Al-Qurtubi widens it: what you are promised of good and of evil, of reward and of punishment. On their reading the first line already speaks of the outcome, and the second names it again as the recompense. The difference is kept here as it stands: at-Tabari reads the promise of 51:5 as the Hour and the resurrection, al-Qurtubi and al-Baghawi as reward and punishment.",
            "bn": "কুরতুবী ও বাগাভী ৫১:৫ আয়াতের ওয়াদাকে অন্য জায়গায় রাখেন। বাগাভীর মতে যে ওয়াদা দেওয়া হয়েছে তা হলো পুরস্কার ও শাস্তি। কুরতুবী আরও প্রশস্ত করে বলেন: ভালো ও মন্দ, পুরস্কার ও শাস্তি, যা কিছুর ওয়াদা তোমাদের দেওয়া হয়েছে। তাঁদের পাঠে প্রথম লাইনই পরিণতির কথা বলে, আর দ্বিতীয় লাইন সেটাকেই প্রতিফল নামে আবার উল্লেখ করে। মতভেদটা এখানে যেমন আছে তেমনই রাখা হলো। তাবারী ৫১:৫ আয়াতের ওয়াদাকে পড়েন কিয়ামত ও পুনরুত্থান হিসেবে, কুরতুবী ও বাগাভী পড়েন পুরস্কার ও শাস্তি হিসেবে।"
          },
          {
            "en": "Qatadah, in the first of at-Tabari's two reports from him, does not divide the lines at all. He reads them as one statement about one day: the Day of Resurrection, on which people are requited for their deeds. Whichever way the lines are divided, they meet at the same point. The raising of the dead is not an end in itself in any of these readings. It is the doorway to the account, and the account is what 51:6 names.",
            "bn": "তাবারীর আনা কাতাদার দুই বর্ণনার প্রথমটিতে কাতাদা লাইন দুটিকে আদৌ ভাগ করেন না। তিনি দুটিকে পড়েন একই দিনের বিষয়ে একটিমাত্র ঘোষণা হিসেবে: কিয়ামতের দিন, যেদিন মানুষকে তাদের আমলের প্রতিদান দেওয়া হবে। লাইন দুটি যেভাবেই ভাগ করা হোক, শেষে তারা এক বিন্দুতে মেলে। এই পাঠগুলোর কোনোটিতেই মৃতদের ওঠানো নিজেই শেষ কথা নয়। তা হিসাবের দরজা, আর সেই হিসাবেরই নাম নেয় ৫১:৬।"
          }
        ]
      },
      {
        "h": {
          "en": "A True Report, a Certain Event",
          "bn": "সত্য খবর, অবধারিত ঘটনা"
        },
        "p": [
          {
            "en": "The two lines also differ in their final word. Verse 51:5 ends in sadiq, true. Al-Qurtubi explains it as there being no lie in it, and notes that la-sadiq stands for la-sidq, a noun set in the place of the verbal noun. Ibn Kathir's Arabic glosses it as li-khabar sidq, a truthful report. At-Tabari records the same grammatical point after a report from Mujahid. The first line, then, is about the promise as speech: what has been said about the coming day is true.",
            "bn": "দুই লাইনের শেষ শব্দেও তফাত আছে। ৫১:৫ আয়াত শেষ হয় সাদিক শব্দে, সত্য। কুরতুবী বলেন, এর মধ্যে কোনো মিথ্যা নেই। তিনি আরও জানান, লাসাদিক আসলে লাসিদক অর্থে, ক্রিয়াবাচক বিশেষ্যের জায়গায় বিশেষ্য বসানো হয়েছে। ইবন কাসীরের আরবি ভাষ্যে এর অর্থ লিখাবারি সিদক, সত্য খবর। মুজাহিদের এক বর্ণনার পরে তাবারীও একই ব্যাকরণগত কথা উল্লেখ করেন। তাহলে প্রথম লাইনটি ওয়াদাকে দেখে কথা হিসেবে: আসন্ন দিনটি সম্পর্কে যা বলা হয়েছে, তা সত্য।"
          },
          {
            "en": "Verse 51:6 ends in waqi', and here each commentator reaches for a different shade. Ibn Kathir: ka'in la mahala, it will be, with no way around it. Al-Baghawi, and Ibn Zayd in at-Tabari: la-ka'in, it will surely be. At-Tabari himself: wajib, binding. As-Sa'di: inevitable, ma lahu min dafi', with nothing to turn it away. Al-Qurtubi gives the most immediate wording: al-jaza' nazilun bikum, the requital is coming down upon you. Being, necessity, the absence of any defence, and nearness: four angles on one word.",
            "bn": "৫১:৬ আয়াত শেষ হয় ওয়াকি' শব্দে, আর এখানে প্রত্যেক তাফসীরকার ভিন্ন এক দিক তুলে ধরেন। ইবন কাসীর: কাইনুন লা মাহালা, তা ঘটবেই, এড়ানোর কোনো পথ নেই। বাগাভী, আর তাবারীর বর্ণনায় ইবন যায়দ: লাকাইন, তা অবশ্যই হবে। তাবারী নিজে বলেন ওয়াজিব, অবধারিত। সা'দী বলেন অনিবার্য, মা লাহু মিন দাফি', কেউ তা ঠেকাতে পারবে না। সবচেয়ে কাছের ছবিটা কুরতুবীর: আল-জাযাউ নাযিলুন বিকুম, প্রতিদান তোমাদের উপর নেমে আসছে। হওয়া, অবধারিত হওয়া, ঠেকানোর উপায় না থাকা, আর কাছে এসে পড়া: একটি শব্দের চারটি দিক।"
          },
          {
            "en": "So the pair moves from word to event. The report is true, and what it reports will happen. A person can grant that a promise is true and still feel it as distant, a statement rather than a coming fact; the second line closes that gap. The Qur'an joins the two halves elsewhere in a single verse. In 77:7, after another set of oaths, it says innama tu'aduna la-waqi': what you are promised will surely occur. And in 52:7: the punishment of your Lord will surely occur.",
            "bn": "অর্থাৎ জোড়াটা কথা থেকে ঘটনার দিকে এগোয়। খবরটা সত্য, আর খবরে যা বলা হয়েছে তা ঘটবে। মানুষ কোনো ওয়াদাকে সত্য বলে মেনেও তাকে দূরের জিনিস ভাবতে পারে, আসন্ন বাস্তব নয়, শুধু একটা বক্তব্য। দ্বিতীয় লাইন সেই ফাঁকটা বন্ধ করে দেয়। কুরআন অন্য জায়গায় দুই অংশকে একটি আয়াতেই জুড়েছে। ৭৭:৭ আয়াতে আরেক দফা শপথের পর বলা হয়েছে ইন্নামা তূআদূনা লাওয়াকি': তোমাদের যে ওয়াদা দেওয়া হয়েছে, তা অবশ্যই ঘটবে। আর ৫২:৭ আয়াতে: তোমার রবের শাস্তি অবশ্যই ঘটবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Oaths, Two Answers",
          "bn": "দুই শপথ, দুই জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi's remark that a new oath begins after this verse has a consequence for how the passage reads. He quotes the second oath together with its answer: by the heaven with its pathways, indeed you are in differing speech, 51:7 and 51:8. The first oath is answered with what is fixed: the promise is true and the recompense will occur. The second is answered with the state of those who hear it: they disagree. Ibn Kathir's English abridgement describes their opinions as confused, not connecting or conforming to each other.",
            "bn": "এই আয়াতের পরে নতুন শপথ শুরু হয়, কুরতুবীর এই মন্তব্য অংশটি পড়ার ধরনকেও প্রভাবিত করে। দ্বিতীয় শপথটি তিনি জবাবসহ উদ্ধৃত করেন: পথে ভরা আকাশের শপথ, তোমরা অবশ্যই পরস্পরবিরোধী কথায় আছ, ৫১:৭ ও ৫১:৮। প্রথম শপথের জবাব যা স্থির তা দিয়ে: ওয়াদা সত্য, প্রতিফল ঘটবেই। দ্বিতীয় শপথের জবাব শ্রোতাদের অবস্থা দিয়ে: তারা মতভেদে জড়িয়ে আছে। ইবন কাসীরের ইংরেজি সংক্ষেপ তাদের মতামতকে বলে এলোমেলো, যার একটির সঙ্গে আরেকটির মিল নেই।"
          },
          {
            "en": "Read in that order, the surah sets a fixed fact beside the unsettled talk about it. The fact is sworn first, before any doubt is voiced. The talk then gathers until 51:12, where those the surah calls al-kharrasun ask when the Day of ad-din will be, and the word of this verse returns in their mouths. That question is studied in its own article. Here it is enough to notice that the disagreement of 51:8 moves nothing in 51:6. What is waqi' does not wait for agreement.",
            "bn": "এই ক্রমে পড়লে দেখা যায়, সূরাটি একটি স্থির সত্যের পাশে রেখেছে তা নিয়ে অস্থির কথাবার্তা। সত্যটার উপর শপথ আসে আগে, কোনো সন্দেহ মুখে আসার আগেই। তারপর কথাবার্তা জমতে জমতে পৌঁছায় ৫১:১২ আয়াতে, যেখানে সূরা যাদের খাররাসূন বলেছে, তারা জিজ্ঞেস করে দীনের দিন কবে। এই আয়াতের শব্দটাই তখন তাদের মুখে ফিরে আসে। সে প্রশ্নের আলোচনা তার নিজের লেখায় আছে। এখানে শুধু এটুকু লক্ষ করার মতো যে ৫১:৮ আয়াতের মতভেদ ৫১:৬ আয়াতের কিছুই নড়াতে পারে না। যা অবধারিত, তা কারও সম্মতির অপেক্ষায় থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to Everyone Who Hears",
          "bn": "যে শোনে, তারই উদ্দেশে"
        },
        "p": [
          {
            "en": "Two of the commentators supply an address in their paraphrase. At-Tabari writes: what you are promised, O people. The Muyassar does the same: what you are promised, O people, of resurrection and reckoning. The promise is not narrowed to the deniers described in 51:8 to 51:12. It is spoken to people as such, and so the recompense of 51:6 is every listener's recompense, the believer's included. As-Sa'di describes the oath as sworn by created things in which Allah placed benefit, upon this: that His promise is true and the recompense will happen.",
            "bn": "দুজন তাফসীরকার তাঁদের ব্যাখ্যায় একটি সম্বোধন জুড়ে দেন। তাবারী লেখেন: হে মানুষ, তোমাদের যে ওয়াদা দেওয়া হয়েছে। মুয়াসসারও তাই: হে মানুষ, পুনরুত্থান ও হিসাবের যে ওয়াদা তোমাদের দেওয়া হয়েছে। ৫১:৮ থেকে ৫১:১২ আয়াতে যে অস্বীকারকারীদের বর্ণনা, ওয়াদাটা শুধু তাদের মধ্যে সীমিত নয়। কথাটা মানুষমাত্রের উদ্দেশে, তাই ৫১:৬ আয়াতের প্রতিফল প্রত্যেক শ্রোতার প্রতিফল, মুমিনেরটাও। সা'দী বলেন, এ শপথ আল্লাহ করেছেন এমন সব সৃষ্টির নামে, যাতে তিনি কল্যাণ রেখেছেন, আর শপথটা এই কথার উপর: তাঁর ওয়াদা সত্য, আর প্রতিফল ঘটবেই।"
          },
          {
            "en": "As-Sa'di then ends his note with a question in two halves: when the Truthful, the Mighty has informed of it, sworn to it and set up its proofs, why do the deniers deny it, and why do those who work turn away from working for it? The first half is about disbelief. The second is about something a believer can fall into while holding the right creed: accepting the recompense in principle and doing nothing in preparation for it. The verse's certainty leaves neither posture standing.",
            "bn": "এরপর সা'দী তাঁর আলোচনা শেষ করেন দুই ভাগের একটি প্রশ্নে: সত্যবাদী, মহান সত্তা যখন এর খবর দিয়েছেন, এর উপর শপথ করেছেন আর এর প্রমাণ দাঁড় করিয়েছেন, তখন অস্বীকারকারীরা কেন অস্বীকার করে, আর আমলকারীরা কেন এর জন্য আমল করা থেকে মুখ ফিরিয়ে নেয়? প্রথম ভাগটা কুফরের কথা। দ্বিতীয় ভাগটা এমন জিনিস, যাতে আকীদা ঠিক রেখেও মুমিন পড়ে যেতে পারে: নীতিগতভাবে প্রতিফল মেনে নেওয়া, অথচ তার জন্য কোনো প্রস্তুতি না নেওয়া। আয়াতের নিশ্চয়তা এ দুই অবস্থার কোনোটিকেই দাঁড়াতে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Feet Can Move",
          "bn": "পা নড়ার আগে প্রশ্ন"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it. One narration, not tied to this verse, shows what the reckoning named here will ask. At-Tirmidhi (2417) records from Abu Barza al-Aslami (RA) that the Messenger of Allah ﷺ said: the two feet of a servant will not move on the Day of Resurrection until he is asked about his life and how he spent it, about his knowledge and what he did with it, about his wealth, where he earned it and on what he spent it, and about his body and how he wore it out.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস জোড়েনি। একটি বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়, তবে এখানে যে হিসাবের কথা, তাতে কী জিজ্ঞেস করা হবে তা দেখায়। তিরমিযী (২৪১৭) আবূ বারযা আল-আসলামী (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: কিয়ামতের দিন বান্দার দুই পা নড়বে না, যতক্ষণ না তাকে জিজ্ঞেস করা হবে তার জীবন সম্পর্কে, কীসে তা শেষ করেছে; তার জ্ঞান সম্পর্কে, তা দিয়ে কী করেছে; তার সম্পদ সম্পর্কে, কোথা থেকে উপার্জন করেছে আর কোথায় খরচ করেছে; আর তার দেহ সম্পর্কে, কীসে তা ক্ষয় করেছে।"
          },
          {
            "en": "At-Tirmidhi grades it hasan sahih. Set beside at-Tabari's gloss, that Allah requites His servants for their deeds, the narration fills in what deeds means. It is not only the dramatic acts. It is the hours of a life, what was done with what a person learned, the source of every income and the path of every expense, and the use made of the body itself. The recompense of 51:6 is general in its wording, and this narration shows how close to ordinary days that generality reaches.",
            "bn": "তিরমিযী হাদীসটিকে হাসান সহীহ বলেছেন। আল্লাহ বান্দাদের তাদের আমলের প্রতিদান দেবেন, তাবারীর এই ব্যাখ্যার পাশে রাখলে বর্ণনাটি বুঝিয়ে দেয় আমল বলতে কী বোঝায়। শুধু বড় বড় কাজ নয়। জীবনের প্রতিটি ঘণ্টা, যা শিখেছি তা দিয়ে কী করেছি, প্রতিটি আয়ের উৎস আর প্রতিটি খরচের পথ, আর নিজের দেহকে কীসে লাগিয়েছি, সবই এর মধ্যে। ৫১:৬ আয়াতের প্রতিফলের কথা শব্দে সাধারণ, আর এ বর্ণনা দেখায় সেই সাধারণ কথা আমাদের রোজকার দিনের কত কাছে এসে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Certainty That Shows in Conduct",
          "bn": "যে বিশ্বাস আমলে দেখা যায়"
        },
        "p": [
          {
            "en": "The verse states the recompense with no condition and no time. It does not say if, and it does not say when. That leaves the reader with only one open question, which is the reader's own state. Certainty of accountability is not meant to stay a sentence in the creed. As-Sa'di's question puts the test plainly: a promise that has been told, sworn to and proved should change the work of those who accept it. If it changes nothing, something in the acceptance is missing.",
            "bn": "আয়াতটি প্রতিফলের কথা বলে কোনো শর্ত ছাড়া, কোনো সময় উল্লেখ ছাড়া। যদি বলে না, কবে তাও বলে না। ফলে পাঠকের সামনে খোলা থাকে একটিমাত্র প্রশ্ন, আর তা তার নিজের অবস্থা নিয়ে। হিসাবের নিশ্চয়তা শুধু আকীদার একটি বাক্য হয়ে থাকার জন্য নয়। সা'দীর প্রশ্ন পরীক্ষাটা সোজাসুজি সামনে রাখে: যে ওয়াদার খবর দেওয়া হয়েছে, যার উপর শপথ করা হয়েছে আর যার প্রমাণ দেওয়া হয়েছে, তা মেনে নেওয়া মানুষের আমল বদলে দেওয়ার কথা। কিছুই না বদলালে মেনে নেওয়ার মধ্যেই কোথাও ঘাটতি আছে।"
          },
          {
            "en": "In practice this looks small. A debt repaid before it is demanded. A wrong admitted to the person wronged while that is still possible. Time not left to drain away unnoticed. Knowledge acted on rather than collected. Earnings checked at their source. None of this needs a dramatic turning. It needs only that the reckoning be treated as what the verse says it is, waqi', something that will fall whether or not it is expected, and that it be allowed to reach today and not only the end of life.",
            "bn": "বাস্তবে এর চেহারা ছোট ছোট কাজে। চাওয়ার আগেই ঋণ শোধ করা। যার উপর অন্যায় হয়েছে, সময় থাকতেই তার কাছে দোষ স্বীকার করা। সময়কে অজান্তে গড়িয়ে যেতে না দেওয়া। জ্ঞান জমিয়ে না রেখে তার উপর আমল করা। উপার্জনের উৎস যাচাই করা। এর কোনোটার জন্য নাটকীয় কোনো বাঁক লাগে না। দরকার শুধু হিসাবকে আয়াত যা বলেছে সেভাবেই নেওয়া: ওয়াকি', যা ঘটবেই, কেউ তার অপেক্ষায় থাকুক বা না থাকুক। আর দরকার সেই হিসাবকে জীবনের শেষ প্রান্তে ফেলে না রেখে আজকের দিন পর্যন্ত আসতে দেওয়া।"
          },
          {
            "en": "There is also mercy in the way the answer is given. The reckoning is not hidden until it arrives. It is announced in advance, sworn to by the winds and clouds a person meets every day, and paired with a promise that the report is true. A warning given early is a chance given early. The three words of 51:6 close an oath, but for the one who hears them now, they open a period of preparation that lasts exactly as long as a life.",
            "bn": "জবাব দেওয়ার ধরনেও রহমত আছে। হিসাবটা আসার আগ পর্যন্ত লুকিয়ে রাখা হয়নি। আগেই তার ঘোষণা এসেছে, মানুষ রোজ যে বাতাস আর মেঘ দেখে তার নামে শপথ করে, আর সঙ্গে আছে এই ওয়াদা যে খবরটা সত্য। আগে দেওয়া সতর্কবাণী মানে আগে দেওয়া সুযোগ। ৫১:৬ আয়াতের তিনটি শব্দ একটি শপথের সমাপ্তি টানে। কিন্তু আজ যে শুনছে, তার জন্য সেগুলো প্রস্তুতির একটা সময় খুলে দেয়, যা ঠিক একটা জীবনের সমান দীর্ঘ।"
          }
        ]
      }
    ]
  },
  "51:7": {
    "sections": [
      {
        "h": {
          "en": "Three Words, a Second Oath",
          "bn": "তিন শব্দে দ্বিতীয় শপথ"
        },
        "p": [
          {
            "en": "Wa-s-sama'i dhati l-hubuk: by the heaven with its hubuk. Three Arabic words open the second oath of Surah adh-Dhariyat. The first ran through four verses, the scatterers, the carriers, the runners and the apportioners, and was answered in 51:5 and 51:6 with what is fixed: the promise is true and the recompense will occur. This oath is shorter. It names one thing, the sky, by one quality, and that quality is a word the commentators explain in more ways than any other in the verse.",
            "bn": "ওয়াস-সামাই যাতিল হুবুক: শপথ হুবুক-বিশিষ্ট আকাশের। আরবিতে তিনটি শব্দ, আর এখান থেকেই সূরা আয-যারিয়াতের দ্বিতীয় শপথ শুরু। প্রথম শপথ চলেছে চারটি আয়াত জুড়ে: যা উড়িয়ে নেয়, যা বোঝা বয়, যা সহজে চলে, আর যারা কাজ ভাগ করে দেয়। তার জবাব এসেছে ৫১:৫ ও ৫১:৬ আয়াতে, অটল সত্য হিসেবে: প্রতিশ্রুতি সত্য, প্রতিদান ঘটবেই। এবারের শপথ ছোট। এতে একটিমাত্র জিনিসের নাম, আকাশ, আর তার একটিমাত্র গুণ। সেই গুণের শব্দটিই এ আয়াতে তাফসীরকারদের সবচেয়ে বেশি ব্যাখ্যার বিষয়।"
          },
          {
            "en": "The answer follows at once in 51:8: indeed, you are in differing speech. Al-Muyassar holds oath and answer in a single sentence: Allah swore by the heaven of beautiful creation that you, the deniers, are in confused talk about this Qur'an and about the Messenger ﷺ. Al-Baghawi closes his note on 51:7 by pointing on to the answer of the oath. What that differing was belongs to the verses that describe it. This article stays with the oath and with its one difficult word, al-hubuk.",
            "bn": "জবাব আসে সঙ্গে সঙ্গেই, ৫১:৮ আয়াতে: তোমরা অবশ্যই পরস্পরবিরোধী কথায় আছ। মুয়াসসার শপথ আর জবাবকে এক বাক্যে বেঁধেছে: আল্লাহ সুন্দর সৃষ্টির আকাশের শপথ করে বলেছেন, হে অস্বীকারকারীরা, এই কুরআন আর রাসূল ﷺ সম্পর্কে তোমরা এলোমেলো কথায় পড়ে আছ। বাগাভী ৫১:৭ আয়াতের আলোচনা শেষ করেছেন শপথের জবাবের দিকে ইশারা করে। সেই মতভেদ কী ছিল, তা আলোচনার জায়গা পরের আয়াতগুলো। এ লেখা থাকবে শপথটির সঙ্গে, আর তার একটি কঠিন শব্দ, আল-হুবুকের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Heaven Is Sworn By",
          "bn": "কোন আকাশের শপথ"
        },
        "p": [
          {
            "en": "Before the word, al-Qurtubi asks which sky is meant. He opens with two views, each under qila, it was said: the clouds that shade the earth, or the raised heaven itself. Then he gives a third with a name attached: it is the seventh heaven, the view of Ibn 'Umar, and he says that al-Mahdawi, ath-Tha'labi, al-Mawardi and others mention it. He sets the three down without choosing among them. Most of the other commentators simply gloss the heaven and move on to its quality.",
            "bn": "শব্দে যাওয়ার আগে কুরতুবী প্রশ্ন তোলেন, কোন আকাশের কথা বলা হচ্ছে। শুরুতে দুটি মত আনেন, দুটোই 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে। এক মতে এ আকাশ হলো মেঘ, যা পৃথিবীকে ছায়া দেয়। আরেক মতে উঁচু করে রাখা আকাশ নিজেই। তারপর তৃতীয় মতটি আনেন একজনের নামসহ: এ হলো সপ্তম আকাশ, ইবন উমর (রাঃ)-এর মত। তিনি জানান, মাহদাভী, সা'লাবী, মাওয়ার্দী ও অন্যরা এটি উল্লেখ করেছেন। তিনটি মত তিনি পাশাপাশি রেখে দেন, কোনোটিকে বেছে নেন না। বাকি তাফসীরকারদের বেশিরভাগ আকাশের সোজা অর্থ ধরে সরাসরি তার গুণের আলোচনায় চলে যান।"
          },
          {
            "en": "At-Tabari also records the seventh heaven, introducing it with wa qila, and gives it from 'Abdullah ibn 'Amr through a chain that passes through 'Amr al-Bikali. Ibn Kathir copies the same chain and the same name. So the one view reaches us under two Companions' names, Ibn 'Umar in al-Qurtubi's sources and 'Abdullah ibn 'Amr in at-Tabari's chain, and this article gives each as its book has it. Ibn Kathir adds a tentative guess about why the seventh might be meant, resting on the astronomers of his day; the article leaves it aside.",
            "bn": "তাবারীও সপ্তম আকাশের মতটি এনেছেন 'ওয়া কীলা' বলে, আর তা বর্ণনা করেছেন আবদুল্লাহ ইবন আমর (রাঃ) থেকে, এমন এক সনদে যা আমর আল-বিকালীর মধ্য দিয়ে গেছে। ইবন কাসীর হুবহু সেই সনদ আর সেই নামই এনেছেন। ফলে একই মত আমাদের কাছে এসেছে দুই সাহাবীর নামে। কুরতুবীর উৎসগুলোতে ইবন উমর (রাঃ), আর তাবারীর সনদে আবদুল্লাহ ইবন আমর (রাঃ)। এ লেখা প্রতিটি নাম রেখেছে ঠিক যেভাবে তার বইয়ে আছে। ইবন কাসীর এরপর সপ্তম আকাশ কেন বোঝানো হতে পারে, তা নিয়ে নিজের এক অনুমান যোগ করেছেন, যার ভিত্তি তাঁর যুগের জ্যোতির্বিদদের মত। এ লেখা সেটি বাদ রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Borrowed From the Loom",
          "bn": "তাঁতের ঘর থেকে আসা শব্দ"
        },
        "p": [
          {
            "en": "Al-hubuk is a plural. At-Tabari gives its singulars as hibak and habika, and al-Qurtubi gives the same forms, crediting them to al-Jawhari. At-Tabari defines the word as tara'iq, paths or lines, and adds that the crinkling of anything is its hubuk: the kinks in curly hair, the ripples on sand when a gentle wind passes over it, the wrinkles on standing water, the rings of a coat of iron mail. Each is a surface with a pattern of lines worked into it.",
            "bn": "আল-হুবুক বহুবচন। তাবারী এর একবচন দিয়েছেন হিবাক ও হাবীকা, আর কুরতুবীও একই রূপ দিয়েছেন জাওহারীর বরাতে। তাবারী শব্দটির অর্থ করেছেন 'তারাইক', মানে পথ বা রেখা। সঙ্গে যোগ করেছেন, যেকোনো জিনিসের ভাঁজ বা কোঁচকানো ভাবই তার হুবুক। কোঁকড়া চুলের প্যাঁচ, মৃদু বাতাস বয়ে গেলে বালুর উপর জাগা ঢেউ, স্থির পানির উপর কুঞ্চন, লোহার বর্মের কড়া, সবই হুবুক। প্রতিটিই এমন এক উপরিতল, যাতে রেখার নকশা বোনা।"
          },
          {
            "en": "The loom is never far from the word. 'Ikrima, asked about the verse in at-Tabari's report, answered: of beautiful creation; have you not seen the weaver, when he has woven a cloth, and it is said, how well he wove it, ma ahsana ma habakahu? Al-Baghawi gives the same saying about the weaver. Al-Qurtubi adds the lexicographer Ibn al-A'rabi: whatever you have made firm and done well, you have ihtabaktahu. In this sense the verb praises the work as much as it describes it.",
            "bn": "শব্দটির সঙ্গে তাঁতের সম্পর্ক বারবার ফিরে আসে। তাবারীর বর্ণনায় ইকরিমাকে আয়াতটি সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন: সুন্দর সৃষ্টির আকাশ। তুমি কি তাঁতিকে দেখোনি? কাপড় বোনা শেষ হলে বলা হয়, 'মা আহসানা মা হাবাকাহু', কী সুন্দর করেই না বুনেছে! বাগাভীও তাঁতির এই কথাটি এনেছেন। কুরতুবী যোগ করেছেন ভাষাবিদ ইবনুল আরাবীর কথা: যে জিনিস তুমি মজবুত করে গড়েছ আর ভালো করে বানিয়েছ, তা তুমি 'ইহতাবাকতাহু'। এ অর্থে ক্রিয়াটি কাজের বর্ণনা যতটা, তার প্রশংসাও ততটা।"
          },
          {
            "en": "Ma'arif al-Qur'an describes hubuk as the thin lines or streaks that appear on a fabric as it is woven. Because they resemble tracks and pathways, it says, pathways too are called hubuk in Arabic. For witnesses from old verse, at-Tabari and al-Qurtubi both quote a rajaz poet whose weaver drapes a rug with hibak in its pattern, and al-Qurtubi adds Zuhayr on wind-woven water and Imru' al-Qays on a firmly built horse.",
            "bn": "মাআরিফুল কুরআন বলে, হুবুক হলো বোনার সময় কাপড়ে ফুটে ওঠা সরু রেখা বা ডোরা। এগুলো দেখতে পথের দাগের মতো, তাই আরবিতে পথকেও হুবুক বলা হয়। পুরোনো কবিতার সাক্ষ্য হিসেবে তাবারী ও কুরতুবী দুজনেই এক রাজায কবিকে উদ্ধৃত করেছেন, যার তাঁতি গালিচা বিছিয়ে দেয় আর তার নকশায় থাকে হিবাক। কুরতুবী সঙ্গে আনেন বাতাসে বোনা পানি নিয়ে যুহাইরকে, আর মজবুত গড়নের ঘোড়া নিয়ে ইমরুল কায়সকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Well and Made Even",
          "bn": "সুন্দর গড়ন, সুষম গড়ন"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss holds two ideas together. Allah is saying, he writes, by the heaven of beautiful creation; and by dhat al-hubuk He meant a heaven having tara'iq, lines. He does not set beauty and lines against each other. After his definitions he adds that the people of interpretation said as he did, though their wording differed, and then lays out their wordings in turn. The first set he gives all point to beauty of make.",
            "bn": "তাবারীর নিজের ব্যাখ্যায় দুটি ভাব একসঙ্গে আছে। তিনি লেখেন, আল্লাহ বলছেন: সুন্দর সৃষ্টির আকাশের শপথ। আর 'যাতিল হুবুক' দিয়ে তিনি বুঝিয়েছেন রেখা বা পথ-বিশিষ্ট আকাশ। সৌন্দর্য আর রেখাকে তিনি পরস্পরের বিপরীতে দাঁড় করান না। সংজ্ঞা দেওয়ার পর তিনি জানান, তাফসীরের আলেমরাও তাঁর মতোই বলেছেন, যদিও তাঁদের ভাষা ভিন্ন। তারপর একে একে তাঁদের ভাষ্যগুলো সাজান। প্রথম দফায় যা আনেন, তার সবই গড়নের সৌন্দর্যের দিকে ইঙ্গিত করে।"
          },
          {
            "en": "His reports carry this from Ibn 'Abbas through two students. Through 'Ikrima: of beautiful creation. Through Sa'id ibn Jubayr: its beauty and its evenness, husnuha wa-stiwa'uha. The same words come from Qatada and ar-Rabi' ibn Anas. Al-Baghawi gives the view from Ibn 'Abbas, Qatada and 'Ikrima as beautiful, even creation, and al-Qurtubi counts it first of his seven sayings. Al-Muyassar takes it as its whole gloss. Ibn Kathir has Ibn 'Abbas say: of splendour, beauty, loveliness and evenness, and lists a long line of followers who said the same.",
            "bn": "তাঁর বর্ণনাগুলো এ মত এনেছে ইবন আব্বাস (রাঃ) থেকে, তাঁর দুই ছাত্রের মাধ্যমে। ইকরিমার মাধ্যমে: সুন্দর সৃষ্টির আকাশ। সাঈদ ইবন জুবাইরের মাধ্যমে: তার সৌন্দর্য আর তার সুষমতা, 'হুসনুহা ওয়াসতিওয়াউহা'। কাতাদা আর রাবী' ইবন আনাস থেকেও একই কথা এসেছে। বাগাভী মতটি এনেছেন ইবন আব্বাস (রাঃ), কাতাদা ও ইকরিমা থেকে: সুন্দর ও সুষম সৃষ্টি। কুরতুবী তাঁর সাতটি মতের প্রথমটিই এটি ধরেছেন। মুয়াসসার পুরো ব্যাখ্যাই করেছে এ অর্থে। ইবন কাসীরের বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: জৌলুস, সৌন্দর্য, মাধুর্য আর সুষমতার আকাশ। সঙ্গে তিনি তাবেয়ীদের এক লম্বা তালিকা দেন, যাঁরা একই কথা বলেছেন।"
          },
          {
            "en": "Mujahid is reported in two ways. In at-Tabari and al-Baghawi he says: firmly built, al-mutqan al-bunyan. Ibn Kathir and al-Qurtubi place him among those who said beauty and evenness. The two wordings lie close together, and this article gives each as its source does. Sa'id ibn Jubayr likewise appears in at-Tabari with two answers, beauty and evenness in one chain and adornment in another, which leads to the next reading.",
            "bn": "মুজাহিদ থেকে দুই রকম বর্ণনা আছে। তাবারী ও বাগাভীতে তিনি বলেন: মজবুত গাঁথুনির আকাশ, 'আল-মুতকানুল বুনইয়ান'। আর ইবন কাসীর ও কুরতুবী তাঁকে রেখেছেন সৌন্দর্য ও সুষমতার পক্ষে যাঁরা বলেছেন, তাঁদের দলে। দুটি ভাষ্য কাছাকাছি, তবু এ লেখা প্রতিটি রেখেছে তার উৎসের ভাষায়। সাঈদ ইবন জুবাইরও তাবারীতে দুই জবাবে এসেছেন। একটি সনদে সৌন্দর্য ও সুষমতা, আরেক সনদে সাজসজ্জা। এই শেষ কথাটিই নিয়ে যায় পরের মতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Adorned and Set With Stars",
          "bn": "সাজানো আকাশ, তারায় খচিত"
        },
        "p": [
          {
            "en": "A second view reads hubuk as adornment, zina. At-Tabari has it from Sa'id ibn Jubayr, through Khusayf, and from ad-Dahhak. In the report through 'Ali ibn Abi Talha, Ibn 'Abbas gives beautiful creation and the report adds: it is also said, adornment. Al-Qurtubi counts adornment as his second saying and names al-Hasan and Sa'id ibn Jubayr for it; al-Baghawi gives it from Sa'id alone. On this reading the oath points to the sky as something dressed and decorated, not only built.",
            "bn": "দ্বিতীয় মতে হুবুক মানে সাজসজ্জা, 'যীনা'। তাবারী এটি এনেছেন খুসাইফের মাধ্যমে সাঈদ ইবন জুবাইর থেকে, আর দাহহাক থেকে। আলী ইবন আবী তালহার বর্ণনায় ইবন আব্বাস (রাঃ) বলেন সুন্দর সৃষ্টির কথা, তারপর বর্ণনায় যোগ হয়: এ-ও বলা হয়, সাজসজ্জা। কুরতুবী সাজসজ্জাকে ধরেছেন তাঁর দ্বিতীয় মত, আর এর জন্য নাম নিয়েছেন হাসান বসরী ও সাঈদ ইবন জুবাইরের। বাগাভী এটি এনেছেন কেবল সাঈদ থেকে। এ পাঠে শপথ আকাশকে দেখায় শুধু গড়া জিনিস হিসেবে নয়, বরং সাজানো আর অলংকৃত কিছু হিসেবে।"
          },
          {
            "en": "A third view narrows the adornment to the stars. Al-Hasan, in three reports in at-Tabari, says: it was woven, hubikat, with beautiful creation; woven with the stars. Qatada is reported both ways: in one chain, its hubuk are its stars; in another, of beautiful creation, followed by the remark that al-Hasan used to say its hubuk are its stars. Al-Baghawi and Ibn Kathir both give al-Hasan's wording, and al-Qurtubi counts the stars as his third saying, from al-Hasan again.",
            "bn": "তৃতীয় মত সাজসজ্জাকে সীমিত করে তারায়। তাবারীতে তিনটি বর্ণনায় হাসান বসরী বলেন: আকাশকে বোনা হয়েছে, 'হুবিকাত', সুন্দর সৃষ্টি দিয়ে। বোনা হয়েছে তারা দিয়ে। কাতাদা থেকে দুই রকমই এসেছে। একটি সনদে: তার হুবুক হলো তার তারাগুলো। আরেক সনদে: সুন্দর সৃষ্টির আকাশ, তারপর মন্তব্য যে হাসান বলতেন, এর হুবুক হলো তারা। বাগাভী ও ইবন কাসীর দুজনেই হাসানের ভাষ্যটি এনেছেন। কুরতুবীও তারাকে ধরেছেন তাঁর তৃতীয় মত, আবারও হাসান থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ripples Too Far to See",
          "bn": "চোখের নাগালের বাইরের ঢেউ"
        },
        "p": [
          {
            "en": "A fourth view keeps closest to the root: hubuk as lines or paths. Ad-Dahhak, after giving adornment in at-Tabari's report, adds: it is also said that its hubuk are like the hubuk of sand, of mail, and of water when the wind strikes it and weaves it into lines. Ibn Kathir gives a similar picture from ad-Dahhak and al-Minhal ibn 'Amr: like the crinkling of water, sand and crops when the wind strikes them, so that one part weaves into another, line upon line.",
            "bn": "চতুর্থ মত শব্দমূলের সবচেয়ে কাছে থাকে: হুবুক মানে রেখা বা পথ। তাবারীর বর্ণনায় দাহহাক সাজসজ্জার কথা বলার পর যোগ করেন: এ-ও বলা হয় যে আকাশের হুবুক বালুর হুবুকের মতো, বর্মের হুবুকের মতো, আর বাতাসের ধাক্কায় পানিতে বোনা রেখার মতো। ইবন কাসীর দাহহাক ও মিনহাল ইবন আমর থেকে প্রায় একই ছবি আনেন: বাতাস লাগলে পানি, বালু আর ফসলের খেতে যে কুঞ্চন জাগে, একটা অংশ আরেকটার সঙ্গে বুনে যায়, রেখার পর রেখা, সেটাই হুবুক।"
          },
          {
            "en": "Al-Baghawi reports the same reading from Muqatil, al-Kalbi and ad-Dahhak, and adds a qualification: such lines are there, but they are not seen, because of the sky's distance from people. Al-Qurtubi says much the same after quoting al-Farra' on the crinkling of things: they are far from the servants, so they do not see them. As-Sa'di makes this view his whole gloss: the heaven of beautiful lines that resemble the ripples of sand and of pond water when a breeze stirs them. Ma'arif al-Qur'an says most interpreters take pathways as the meaning here.",
            "bn": "বাগাভী একই পাঠ এনেছেন মুকাতিল, কালবী ও দাহহাক থেকে, আর একটি শর্ত জুড়েছেন: রেখাগুলো আছে ঠিকই, কিন্তু মানুষের কাছ থেকে আকাশের দূরত্বের কারণে তা দেখা যায় না। কুরতুবীও ফাররার কথা উদ্ধৃত করার পর প্রায় একই কথা বলেন: এগুলো বান্দাদের থেকে অনেক দূরে, তাই তারা দেখতে পায় না। সা'দী এ মতকেই পুরো ব্যাখ্যা বানিয়েছেন: সুন্দর রেখার আকাশ, যা মৃদু বাতাসে নড়ে ওঠা বালু আর জলাশয়ের পানির ঢেউয়ের মতো। মাআরিফুল কুরআন জানায়, অধিকাংশ তাফসীরকার এখানে পথ অর্থটিই নিয়েছেন।"
          },
          {
            "en": "Within this view there are further proposals. Ma'arif records that some scholars took the tracks to be the paths the angels use going in and out, and others the visible courses of the planets and stars. Al-Qurtubi's seventh saying, given without a name, is the Milky Way, al-majarra, so called because it looks like the trace of something dragged. At-Tabari also relays, through Abu Qilaba from an unnamed Companion, a report about the Dajjal in which the word occurs, glossed there as curliness. He gives it no grading, Ibn Kathir copies it from him, and this article uses it only as a witness to the word.",
            "bn": "এ মতের ভেতরেও আরও কিছু প্রস্তাব আছে। মাআরিফ জানায়, কিছু আলেম এ পথগুলোকে ধরেছেন ফেরেশতাদের আসা-যাওয়ার পথ, আর কেউ ধরেছেন গ্রহ-নক্ষত্রের দৃশ্যমান কক্ষপথ। কুরতুবীর সপ্তম মতটি কারও নাম ছাড়া এসেছে: এ হলো ছায়াপথ, 'আল-মাজাররা'। নামটি এসেছে কারণ তা দেখতে টেনে নেওয়া কোনো জিনিসের দাগের মতো। তাবারী আবু কিলাবার মাধ্যমে এক অনামা সাহাবী থেকে দাজ্জাল সম্পর্কে একটি বর্ণনাও এনেছেন, যাতে শব্দটি আছে, আর সেখানে এর অর্থ করা হয়েছে কোঁকড়ানো ভাব। তিনি এর কোনো মান উল্লেখ করেননি। ইবন কাসীর তা তাঁর কাছ থেকেই নিয়েছেন। এ লেখা বর্ণনাটিকে কেবল শব্দের সাক্ষী হিসেবে উল্লেখ করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bound Tight, Woven Thick",
          "bn": "শক্ত বাঁধন, ঘন বুনন"
        },
        "p": [
          {
            "en": "Two last views take the word towards strength. Ibn Zayd, in at-Tabari, says: ash-shidda, firmness; hubikat means shuddat, it was bound tight. And he recited 78:12: and We built above you seven strong ones. Ibn Kathir gives firmness from Abu Salih as well, and al-Qurtubi counts it as his fifth saying, noting that a horse of strong build is called mahbuk. Khusayf, in Ibn Kathir and al-Qurtubi, says: dhat as-safaqa, of density, and al-Qurtubi explains it from a closely woven cloth, thawb safiq.",
            "bn": "শেষ দুটি মত শব্দটিকে নিয়ে যায় শক্তির দিকে। তাবারীতে ইবন যায়দ বলেন: 'আশ-শিদ্দা', দৃঢ়তা। 'হুবিকাত' মানে 'শুদ্দাত', শক্ত করে বাঁধা হয়েছে। আর তিনি পাঠ করেন ৭৮:১২: আর আমি তোমাদের উপরে নির্মাণ করেছি সাতটি মজবুত আকাশ। ইবন কাসীর দৃঢ়তার মত আবু সালিহ থেকেও এনেছেন, আর কুরতুবী একে ধরেছেন পঞ্চম মত। তিনি জানান, মজবুত গড়নের ঘোড়াকে বলা হয় 'মাহবুক'। খুসাইফ, ইবন কাসীর ও কুরতুবী দুই জায়গাতেই, বলেন: 'যাতুস সাফাকা', ঘনত্বের আকাশ। কুরতুবী এর ব্যাখ্যা দেন ঘন বুননের কাপড় দিয়ে, যাকে বলে 'সাওবুন সাফীক'।"
          },
          {
            "en": "Al-Qurtubi also cites, without a source, a report that 'A'isha (RA) used to tahtabik under her shift in prayer, which he explains as fastening her waist-wrapper securely; it stands here only for the verb, ungraded, and nothing rests on it. Through al-Mahdawi he lists several vowelings of the word reported from al-Hasan and others, calling one of them irregular. None of the commentaries consulted here attaches a hadith to this verse, so this article rests on the tafsir and the language the tafsir cites.",
            "bn": "কুরতুবী কোনো উৎস ছাড়া একটি বর্ণনাও উল্লেখ করেছেন যে আয়েশা (রাঃ) নামাজে জামার নিচে 'তাহতাবিক' করতেন। তিনি এর অর্থ করেছেন, কোমরের কাপড় শক্ত করে বেঁধে নেওয়া। এখানে বর্ণনাটি এসেছে কেবল ক্রিয়াপদটির জন্য। এর কোনো মান জানানো হয়নি, আর এর উপর কিছু দাঁড় করানো হয়নি। মাহদাভীর বরাতে কুরতুবী হাসান ও অন্যদের থেকে শব্দটির কয়েকটি স্বরভেদও তালিকা করেছেন, আর তার একটিকে বলেছেন অনিয়মিত। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এ লেখার ভিত্তি তাফসীর, আর তাফসীর যে ভাষার সাক্ষ্য দেয়, সেটুকু।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Saying Returns to Beauty",
          "bn": "সব মত ফেরে সৌন্দর্যে"
        },
        "p": [
          {
            "en": "Ibn Kathir, having listed these sayings, draws them together: all of them return to one thing, beauty and splendour, as Ibn 'Abbas said. Then he explains why. From its beauty, he says, the sky is raised high, clear and yet dense, strongly built, wide in its reaches, elegant in its splendour, crowned with the fixed and the moving stars, and adorned with the sun, the moon and the shining stars. That synthesis is his. Al-Qurtubi counts seven sayings and lists them without merging them.",
            "bn": "ইবন কাসীর মতগুলো তুলে ধরার পর সেগুলোকে এক জায়গায় আনেন: এ সবই ফেরে একটি জিনিসে, সৌন্দর্য আর জৌলুস, যেমনটি ইবন আব্বাস (রাঃ) বলেছেন। তারপর কারণ বলেন। তাঁর ভাষায়, সৌন্দর্যের কারণেই আকাশ উঁচু, স্বচ্ছ অথচ ঘন, মজবুত গাঁথুনির, বিস্তৃত সীমানার, মনোরম জৌলুসের। স্থির আর চলমান তারার মুকুট তার মাথায়, আর সূর্য, চাঁদ ও উজ্জ্বল তারায় সে সাজানো। এই সমন্বয় ইবন কাসীরের নিজের। কুরতুবী সাতটি মত গুনেছেন, আর সেগুলোকে না মিলিয়ে আলাদা আলাদা রেখেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an reaches a similar point from the loom: since the streaks are a fabric's beauty, some scholars read the verse as by the heaven full of beauty, grace, magnificence and perfection. One way to read the oath beside its answer, offered here as a reflection and not as any commentator's claim, is this. The listener is first shown a sky described, on every reading, as made with care, and only then told of speech that differs. The differing itself is the subject of 51:8 and 51:9.",
            "bn": "মাআরিফুল কুরআন তাঁতের দিক থেকে কাছাকাছি সিদ্ধান্তে পৌঁছায়। ডোরাই যেহেতু কাপড়ের সৌন্দর্য, কিছু আলেম আয়াতের অর্থ করেছেন: শপথ সেই আকাশের, যা সৌন্দর্য, লাবণ্য, মহিমা আর পূর্ণতায় ভরা। শপথটিকে তার জবাবের পাশে রেখে পড়ার একটি উপায় আছে। এটি কোনো তাফসীরকারের দাবি নয়, এখানে শুধু চিন্তার খোরাক হিসেবে বলা। শ্রোতাকে আগে দেখানো হয় এমন এক আকাশ, প্রতিটি মতেই যা যত্ন করে গড়া। তারপরই জানানো হয় পরস্পরবিরোধী কথার খবর। সেই মতভেদের আলোচনা ৫১:৮ ও ৫১:৯ আয়াতের।"
          },
          {
            "en": "The practical lesson is modest. The sky in this verse is not offered as a puzzle in astronomy; every view above concerns what a person can see of it or be told of it: its evenness, its stars, its lines, its strength. Looking up with attention is part of what the oath asks. And someone who has looked at a thing made that well may grow more careful that his own words about the Hereafter hold together, rather than pulling against each other like the talk the next verse describes.",
            "bn": "এখান থেকে ব্যবহারিক শিক্ষাটা ছোট, কিন্তু স্পষ্ট। এ আয়াতে আকাশ জ্যোতির্বিদ্যার ধাঁধা হিসেবে আসেনি। উপরের প্রতিটি মত আকাশের এমন কিছু নিয়ে, যা মানুষ দেখতে পারে বা যার খবর তাকে দেওয়া হয়: তার সুষমতা, তার তারা, তার রেখা, তার মজবুতি। মন দিয়ে উপরের দিকে তাকানো এ শপথেরই দাবির অংশ। আর যে এত নিখুঁতভাবে গড়া কিছুর দিকে তাকিয়েছে, সে হয়তো আখিরাত নিয়ে নিজের কথার ব্যাপারে আরও সতর্ক হবে। তার কথা যেন এক সুরে থাকে, পরের আয়াতের বর্ণিত কথার মতো একে অন্যকে উল্টো দিকে না টানে।"
          }
        ]
      }
    ]
  },
  "51:9": {
    "sections": [
      {
        "h": {
          "en": "Four Words Completing a Sentence",
          "bn": "চার শব্দে বাক্যের পূর্ণতা"
        },
        "p": [
          {
            "en": "Yu'faku 'anhu man ufika: turned away from it is whoever is turned away. The verse has four Arabic words, and two of them are one verb, from the same root and both in the passive. Read on its own, it can sound like a sentence that ends where it began. It is not meant to be read on its own. It completes a statement that opens in 51:7 with an oath by the sky and its pathways, and its subject is the speech described in 51:8.",
            "bn": "ইউ'ফাকু আনহু মান উফিকা: তা থেকে ফিরিয়ে নেওয়া হয় তাকেই, যাকে ফিরিয়ে নেওয়া হয়েছে। আয়াতে আরবি শব্দ চারটি। তার দুটি আসলে একই ক্রিয়া, একই ধাতু থেকে, দুটোই কর্মবাচ্যে। আলাদা করে পড়লে মনে হতে পারে, বাক্যটা যেখান থেকে শুরু, সেখানেই থেমে গেছে। কিন্তু একে আলাদা করে পড়ার কথা নয়। ৫১:৭ আয়াতে পথ-ভরা আকাশের শপথ দিয়ে যে কথা শুরু হয়েছে, এ আয়াত সেটাকেই পূর্ণ করে। আর এর বিষয় হলো ৫১:৮ আয়াতে বর্ণিত সেই কথাবার্তা।"
          },
          {
            "en": "Verse 51:8 tells the listeners, innakum la-fi qawlin mukhtalif: you are in speech that differs. Al-Muyassar addresses it to the deniers and names its topic: unsettled talk about this Qur'an and about the Messenger ﷺ. Ibn Kathir's English abridgement describes opinions that do not connect or conform to each other, and records Qatada's comment that some of them held the Qur'an to be true while others denied it. Verse 51:9 then says what that talk achieves and whom it carries off.",
            "bn": "৫১:৮ আয়াত শ্রোতাদের বলে, ইন্নাকুম লাফী কাওলিম মুখতালিফ: তোমরা পরস্পরবিরোধী কথার মধ্যে পড়ে আছ। মুয়াসসার কথাটা অস্বীকারকারীদের উদ্দেশে বলা বলে ধরে, আর বিষয়টাও বলে দেয়: এই কুরআন আর রাসূল ﷺ সম্পর্কে তাদের এলোমেলো কথা। ইবন কাসীরের ইংরেজি সংক্ষেপ এমন মতামতের কথা বলে, যেগুলো একটা আরেকটার সঙ্গে জোড়া লাগে না, মেলেও না। সেখানে কাতাদার মন্তব্যও আছে: তাদের কেউ কুরআনকে সত্য মানত, কেউ অস্বীকার করত। এরপর ৫১:৯ জানায়, এই কথাবার্তা শেষ পর্যন্ত কী করে, আর কাকে ভাসিয়ে নেয়।"
          },
          {
            "en": "The neighbouring verses are studied elsewhere. The certainty of the recompense in 51:6 and the askers of 51:12 have their own articles, while the sky of 51:7 and al-kharrasun of 51:10 are only pointed to here. This article stays with the four words and the three questions the commentators raise about them: what the verb means, what the pronoun in 'anhu refers to, and who it is that does the turning.",
            "bn": "আশপাশের আয়াতগুলোর আলোচনা অন্য জায়গায়। ৫১:৬ আয়াতে প্রতিদানের নিশ্চয়তা আর ৫১:১২ আয়াতের প্রশ্নকারীদের নিয়ে আলাদা প্রবন্ধ আছে। ৫১:৭ আয়াতের আকাশ আর ৫১:১০ আয়াতের খাররাসূনের দিকে এখানে শুধু ইশারা করা হলো। এ প্রবন্ধ থাকবে ওই চারটি শব্দের সঙ্গে, আর তাফসীরকারেরা এগুলো নিয়ে যে তিনটি প্রশ্ন তোলেন, সেগুলোর সঙ্গে। ক্রিয়াটির মানে কী? আনহু শব্দের সর্বনাম কাকে বোঝায়? আর ফিরিয়ে নেওয়ার কাজটা করে কে?"
          }
        ]
      },
      {
        "h": {
          "en": "Overturned and Turned Aside",
          "bn": "উল্টে দেওয়া, ঘুরিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the root first: afakahu ya'fikuhu afkan, meaning he overturned him and turned him away from a thing. He supports it from the Qur'an's own usage, quoting a-ji'tana li-ta'fikana, have you come to us to turn us away, from 46:22. Ma'arif al-Qur'an says the same in English: the word ufik literally denotes to turn away. So the verse does not describe someone who simply drifts. It speaks of being turned, and its verb leaves the one who turns unnamed.",
            "bn": "কুরতুবী আগে ধাতুটা বুঝিয়ে দেন: আফাকাহু ইয়া'ফিকুহু আফকান, অর্থাৎ তাকে উল্টে দিল, কোনো জিনিস থেকে ঘুরিয়ে দিল। প্রমাণ হিসেবে তিনি কুরআনেরই একটি ব্যবহার আনেন, ৪৬:২২ আয়াত থেকে: আজি'তানা লিতা'ফিকানা, তুমি কি আমাদের ফিরিয়ে দিতে এসেছ? মাআরিফুল কুরআন ইংরেজিতে একই কথা বলে: উফিক শব্দের আক্ষরিক অর্থ ফিরিয়ে দেওয়া। তাই আয়াতটি এমন কারও কথা বলছে না, যে আপনা-আপনি ভেসে সরে যায়। এখানে কাউকে ফিরিয়ে দেওয়া হচ্ছে। আর কে ফেরাচ্ছে, ক্রিয়াটি তার নাম বলে না।"
          },
          {
            "en": "Others offered near synonyms, and al-Qurtubi collects them. Qutrub glossed the verse with deceiving: yukhda'u 'anhu man khudi', deceived away from it is whoever is deceived. Al-Yazidi glossed it with pushing: yudfa'u 'anhu man dufi'. Al-Qurtubi closes the list in a line: the meaning is one, and all of it returns to the sense of turning away. At-Tabari's own paraphrase joins two of these verbs: turned from faith in this Qur'an is whoever is turned, and pushed from it is whoever is pushed.",
            "bn": "অন্যরা কাছাকাছি অর্থের শব্দ দিয়ে ব্যাখ্যা করেছেন, কুরতুবী সেগুলো এক জায়গায় জড়ো করেন। কুতরুব ব্যাখ্যা করেছেন ধোঁকা দিয়ে: ইউখদা'উ আনহু মান খুদি', তা থেকে ধোঁকায় সরানো হয় তাকেই, যে ধোঁকা খেয়েছে। ইয়াযীদী ব্যাখ্যা করেছেন ঠেলে দেওয়া দিয়ে: ইউদফা'উ আনহু মান দুফি'। তালিকাটা কুরতুবী এক বাক্যে শেষ করেন: অর্থ একটাই, সবই গিয়ে মেলে ফিরিয়ে দেওয়ার অর্থে। তাবারী নিজের ব্যাখ্যায় এর দুটি ক্রিয়া একসঙ্গে আনেন: এই কুরআনের উপর ঈমান থেকে তাকেই ফেরানো হয়, যাকে ফেরানো হয়েছে, আর তা থেকে তাকেই ঠেলে সরানো হয়, যাকে ঠেলে সরানো হয়েছে।"
          },
          {
            "en": "Ibn Kathir adds the gloss of Ibn 'Abbas and as-Suddi, which uses a verb of straying instead: yadillu 'anhu man dalla, led astray from it is whoever has strayed. At-Tabari keeps al-Hasan's wording, through Qatada: yusrafu 'anhu man surifa, turned from it is whoever is turned. Each of these glosses keeps the doubled shape of the verse, a verb stated and then restated. What changes from gloss to gloss is the colour of the loss: deception, pushing, straying, or a plain turning aside.",
            "bn": "ইবন কাসীর যোগ করেন ইবন আব্বাস (রাঃ) ও সুদ্দীর ব্যাখ্যা। সেখানে ক্রিয়াটা পথ হারানোর: ইয়াদিল্লু আনহু মান দাল্লা, তা থেকে বিপথে যায় সে-ই, যে পথ হারিয়েছে। তাবারী কাতাদার সূত্রে হাসান বসরীর কথাটা রেখেছেন: ইউসরাফু আনহু মান সুরিফা, তা থেকে তাকেই ফেরানো হয়, যাকে ফেরানো হয়েছে। প্রতিটি ব্যাখ্যাই আয়াতের দ্বিগুণ গড়নটা ধরে রাখে, এক ক্রিয়া একবার বলা, তারপর আবার বলা। বদলায় শুধু ক্ষতির রং। কোথাও ধোঁকা, কোথাও ঠেলে সরানো, কোথাও পথ হারানো, আবার কোথাও সোজাসুজি মুখ ঘুরিয়ে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid's Other Word",
          "bn": "মুজাহিদের ভিন্ন শব্দ"
        },
        "p": [
          {
            "en": "Mujahid is reported with a different word. Ibn Kathir has him say yu'fanu 'anhu man ufina, and al-Qurtubi explains the noun behind it: al-afn is corruption of the mind. On that gloss, the one carried away from the truth is the one whose reasoning has already been spoiled. At-Tabari's chains for the saying show the narrators themselves unsure of the exact word. Ibn 'Amr reported it as yufi or yu'fan, or a word resembling it, while al-Harith said yu'fan without any doubt.",
            "bn": "মুজাহিদের নামে ভিন্ন একটি শব্দ বর্ণিত হয়েছে। ইবন কাসীরের বর্ণনায় তিনি বলেন: ইউ'ফানু আনহু মান উফিনা। কুরতুবী এর মূল শব্দটা বুঝিয়ে দেন: আল-আফন মানে বুদ্ধির বিকৃতি। এ ব্যাখ্যায় সত্য থেকে তাকেই সরিয়ে নেওয়া হয়, যার বিচারবুদ্ধি আগেই নষ্ট হয়ে গেছে। তাবারীর সনদগুলো দেখায়, বর্ণনাকারীরা নিজেরাই শব্দটা নিয়ে নিশ্চিত ছিলেন না। ইবন আমরের বর্ণনায় আছে ইউফী, বা ইউ'ফান, বা এর কাছাকাছি কোনো শব্দ। আর হারিস কোনো সন্দেহ ছাড়াই বলেছেন ইউ'ফান।"
          },
          {
            "en": "Al-Qurtubi then relays az-Zamakhshari, who said that it was read yu'fanu 'anhu man ufina, and gave it another sense: deprived of it is whoever is deprived. The picture comes from the udder, afana ad-dar', said when milking has drained it dry. This article reports that reading only in the words it reached us in, az-Zamakhshari's 'it was read' as al-Qurtubi relays it. Neither commentator says more here about who read it, so nothing more is claimed about it here.",
            "bn": "এরপর কুরতুবী যামাখশারীর কথা উদ্ধৃত করেন। যামাখশারী বলেছেন, এটি ইউ'ফানু আনহু মান উফিনা রূপেও পড়া হয়েছে, আর তার অর্থ দিয়েছেন ভিন্ন: তা থেকে তাকেই বঞ্চিত করা হয়, যে বঞ্চিত। ছবিটা নেওয়া গাভীর ওলান থেকে। দোহন করতে করতে ওলান একেবারে শুকিয়ে গেলে বলা হয় আফানাদ দার'। এ প্রবন্ধ পাঠটির কথা বলছে শুধু সেই ভাষায়, যে ভাষায় তা আমাদের কাছে এসেছে: কুরতুবীর উদ্ধৃতিতে যামাখশারীর 'পড়া হয়েছে' কথাটি। কে পড়েছেন, সে বিষয়ে দুজনের কেউই এখানে আর কিছু বলেননি। তাই এখানেও এর বেশি কিছু দাবি করা হচ্ছে না।"
          },
          {
            "en": "Set side by side, the two words sit close. Afaka is to be turned; afana is to be spoiled in mind, or drained like an udder. Mujahid's gloss and az-Zamakhshari's picture both describe a loss inside the person, while afaka describes the movement away. Al-Qurtubi, after listing every gloss, still brings them home to one meaning of turning, so in his presentation they are shades of a single picture rather than rival interpretations that a reader must choose between.",
            "bn": "পাশাপাশি রাখলে দুটি শব্দ খুব কাছাকাছি। আফাকা মানে ফিরিয়ে দেওয়া। আফানা মানে বুদ্ধি নষ্ট হওয়া, কিংবা ওলানের মতো নিংড়ে খালি হয়ে যাওয়া। মুজাহিদের ব্যাখ্যা আর যামাখশারীর ছবি, দুটোই মানুষের ভেতরের এক ক্ষতির কথা বলে। আর আফাকা বলে সরে যাওয়ার গতির কথা। সব ব্যাখ্যা গুনে দেওয়ার পরও কুরতুবী সবগুলোকে ফিরিয়ে আনেন ফিরিয়ে দেওয়ার একটি অর্থে। তাই তাঁর উপস্থাপনায় এগুলো একই ছবির নানা রং, এমন প্রতিদ্বন্দ্বী ব্যাখ্যা নয় যার একটাকে পাঠককে বেছে নিতেই হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Away From What?",
          "bn": "ফেরানো হয় কিসের থেকে?"
        },
        "p": [
          {
            "en": "The pronoun in 'anhu, from it, needs a referent, and the commentators give two that differ in scope. The first is the Qur'an alone. Qatada, in at-Tabari's chain, said: whoever is turned away from it today, meaning the Book of Allah. At-Tabari's own paraphrase speaks of being turned from faith in this Qur'an. Ibn Kathir records al-Hasan al-Basri as saying: turned away from this Qur'an is whoever denies it.",
            "bn": "আনহু, অর্থাৎ 'তা থেকে', এই সর্বনাম কাকে বোঝায়? তাফসীরকারেরা দুটি উত্তর দেন, যাদের পরিধি আলাদা। প্রথম উত্তর: শুধু কুরআন। তাবারীর সনদে কাতাদা বলেছেন: আজ যাকে তা থেকে ফেরানো হয়েছে, অর্থাৎ আল্লাহর কিতাব থেকে। তাবারীর নিজের ব্যাখ্যাতেও আছে এই কুরআনের উপর ঈমান থেকে ফিরিয়ে নেওয়ার কথা। ইবন কাসীর হাসান বসরীর কথা উদ্ধৃত করেন: এই কুরআন থেকে তাকেই ফেরানো হয়, যে একে মিথ্যা বলেছে।"
          },
          {
            "en": "The second is the Qur'an together with the Messenger ﷺ. Al-Muyassar reads: turned away from the Qur'an and the Messenger ﷺ is whoever is turned from believing in them both. Al-Qurtubi gives: turned from faith in Muhammad and the Qur'an, and attributes it to al-Hasan and others. Al-Baghawi likewise names faith in Muhammad ﷺ and the Qur'an. Ma'arif al-Qur'an lists this as its first possibility, that the pronoun refers to the Qur'an and the Rasul.",
            "bn": "দ্বিতীয় উত্তর: কুরআন ও রাসূল ﷺ, দুটো একসঙ্গে। মুয়াসসারের ভাষায়: কুরআন ও রাসূল ﷺ থেকে তাকেই ফেরানো হয়, যাকে এ দুয়ের উপর ঈমান থেকে ফেরানো হয়েছে। কুরতুবী বলেন: মুহাম্মাদ ও কুরআনের উপর ঈমান থেকে ফেরানো। কথাটা তিনি হাসান বসরী ও আরও কয়েকজনের নামে বলেন। বাগাভীও মুহাম্মাদ ﷺ ও কুরআনের উপর ঈমানের কথাই বলেন। মাআরিফুল কুরআন একে প্রথম সম্ভাবনা হিসেবে রাখে: সর্বনামটি কুরআন ও রাসূলকে বোঝায়।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, answers a different question, who the turned ones are, and says simply that the idolaters are turned away from it. Notice too that al-Hasan's name stands behind both wordings: Ibn Kathir quotes him on the Qur'an alone, al-Qurtubi on Muhammad and the Qur'an. The two referents are not far apart, since the differing speech of 51:8 was, in al-Muyassar's words, about the Qur'an and the Messenger together. Still, the texts record the difference, and none of them settles it.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ ভিন্ন এক প্রশ্নের উত্তর দেন: ফেরানো লোকেরা কারা? তাঁর সোজা কথা: মুশরিকদেরই তা থেকে ফেরানো হয়। আরেকটা বিষয়ও খেয়াল করার মতো। দুই ভাষ্যের পেছনেই হাসান বসরীর নাম আছে। ইবন কাসীর তাঁকে উদ্ধৃত করেন শুধু কুরআনের কথায়, কুরতুবী মুহাম্মাদ ও কুরআনের কথায়। দুই উত্তরের দূরত্ব খুব বেশি নয়, কারণ মুয়াসসারের ভাষায় ৫১:৮ আয়াতের বিরোধী কথাবার্তা ছিল কুরআন ও রাসূল, দুটো নিয়েই। তবু গ্রন্থগুলো মতভেদটা লিখে রেখেছে, কেউ তার মীমাংসা করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "When 'An Means Because",
          "bn": "'আন' যখন কারণ বোঝায়"
        },
        "p": [
          {
            "en": "A third reading changes the grammar. Al-Baghawi reports, as a view introduced with qila, it was said, that 'an here means min ajl, because of. The verse would then say: because of this differing talk, someone is turned away from faith. He describes how that happened. They used to meet a man who wanted to believe and tell him: he is a sorcerer, a soothsayer, a madman, and so they turned him away. Al-Baghawi says this is the meaning of Mujahid's saying.",
            "bn": "তৃতীয় এক পাঠ ব্যাকরণটাই বদলে দেয়। বাগাভী 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে একটি মত আনেন: এখানে 'আন' মানে মিন আজলি, অর্থাৎ কারণে। তখন আয়াতের অর্থ দাঁড়ায়: এই পরস্পরবিরোধী কথার কারণে কাউকে ঈমান থেকে ফিরিয়ে দেওয়া হয়। কীভাবে, তাও তিনি বলেন। কেউ ঈমান আনতে চাইলে তারা তার সঙ্গে দেখা করে বলত: সে তো জাদুকর, গণক, পাগল। এভাবে তারা তাকে ঈমান থেকে সরিয়ে দিত। বাগাভী বলেন, মুজাহিদের কথার অর্থও এটাই।"
          },
          {
            "en": "Al-Qurtubi has a close relative of this view, also under qila: whoever wanted faith was turned from it by their saying, it is magic, soothsaying and the tales of the ancients. Ma'arif al-Qur'an gives the same idea as its second possibility. There the pronoun refers to the contradictory statement, and the meaning becomes: he who turns away from the truth because of your discordant thoughts is the one deprived of truth. In this reading the talk of 51:8 is not only confused but harmful to others.",
            "bn": "কুরতুবীর কাছেও এর কাছাকাছি একটি মত আছে, সেটাও 'কীলা' দিয়ে: যে ঈমান চাইত, তাদের এই কথায় তাকে ফিরিয়ে দেওয়া হতো যে, এ তো জাদু, গণকের কথা, আগের লোকদের কিসসা। মাআরিফুল কুরআন একই ভাবনাকে দ্বিতীয় সম্ভাবনা হিসেবে রাখে। সেখানে সর্বনামটি ওই পরস্পরবিরোধী কথাকে বোঝায়। অর্থ দাঁড়ায়: তোমাদের এলোমেলো ধারণার কারণে যে সত্য থেকে মুখ ফেরায়, সে-ই সত্য থেকে বঞ্চিত। এ পাঠে ৫১:৮ আয়াতের কথাবার্তা শুধু বিভ্রান্তই নয়, অন্যদের জন্য ক্ষতিকরও।"
          },
          {
            "en": "Al-Qurtubi records one more view, which runs the sentence the other way: kept away from that differing is whoever Allah protects. Here the pronoun points to the talk itself, and being turned from it is a rescue, not a loss. So the sides stand like this: the Qur'an (Qatada, at-Tabari, al-Hasan in Ibn Kathir); the Qur'an and the Messenger (al-Muyassar, al-Qurtubi, al-Baghawi, Ma'arif); because of the talk (al-Baghawi, al-Qurtubi, Ma'arif); away from the talk (al-Qurtubi). This article leaves them side by side.",
            "bn": "কুরতুবী আরও একটি মত লিখে রাখেন, যা বাক্যটাকে উল্টো দিকে ঘুরিয়ে দেয়: ওই মতভেদ থেকে তাকেই দূরে রাখা হয়, যাকে আল্লাহ রক্ষা করেন। এখানে সর্বনামটি ওই কথাবার্তাকেই বোঝায়। তা থেকে ফিরিয়ে নেওয়া তখন ক্ষতি নয়, উদ্ধার। তাহলে মতগুলো দাঁড়াল এভাবে। এক, শুধু কুরআন (কাতাদা, তাবারী, ইবন কাসীরের উদ্ধৃতিতে হাসান বসরী)। দুই, কুরআন ও রাসূল (মুয়াসসার, কুরতুবী, বাগাভী, মাআরিফ)। তিন, ওই কথার কারণে (বাগাভী, কুরতুবী, মাআরিফ)। চার, ওই কথা থেকে দূরে (কুরতুবী)। এ প্রবন্ধ এগুলো পাশাপাশিই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Deprived, or Turning Away",
          "bn": "বঞ্চিত, নাকি মুখ ফেরানো"
        },
        "p": [
          {
            "en": "The passive verb also raises the question of who does the turning, and here the commentators speak in two strands. One stresses deprivation. Al-Baghawi writes: turned from faith in him until he denies it, meaning the one whom Allah deprived of faith in Muhammad ﷺ and the Qur'an. At-Tabari's paraphrase ends on the same note: pushed from it is whoever is pushed, and so he is deprived of it. Ma'arif al-Qur'an says that only the one destined to be deprived of guidance turns away from the Qur'an.",
            "bn": "কর্মবাচ্যের ক্রিয়া আরেকটি প্রশ্নও তোলে: ফেরায় কে? এখানে তাফসীরকারদের কথায় দুটি ধারা পাওয়া যায়। একটি ধারা জোর দেয় বঞ্চনার উপর। বাগাভী লেখেন: তাঁর উপর ঈমান থেকে তাকে ফেরানো হয়, শেষে সে তাঁকে মিথ্যা বলে। অর্থাৎ সেই ব্যক্তি, যাকে আল্লাহ মুহাম্মাদ ﷺ ও কুরআনের উপর ঈমান থেকে বঞ্চিত করেছেন। তাবারীর ব্যাখ্যাও শেষ হয় একই সুরে: যাকে ঠেলে সরানো হয়েছে, তাকেই তা থেকে সরানো হয়, ফলে সে তা থেকে বঞ্চিত হয়। মাআরিফুল কুরআন বলে, কুরআন থেকে কেবল সে-ই মুখ ফেরায়, যার ভাগ্যে হিদায়াত থেকে বঞ্চনা লেখা হয়েছে।"
          },
          {
            "en": "The other strand looks at what the person himself did. As-Sa'di explains: turned from it is whoever was turned from faith and whose heart turned away from Allah's certain proofs and evidences. Al-Muyassar gives a reason in the same sentence: he was turned from believing in them because he turned aside from Allah's proofs and certain evidences, and so he was not granted success towards good. In both, the person's own turning aside stands at the root of what the verb describes.",
            "bn": "অন্য ধারাটি তাকায় মানুষটি নিজে কী করেছে তার দিকে। সা'দী ব্যাখ্যা করেন: তা থেকে তাকেই ফেরানো হয়, যাকে ঈমান থেকে ফেরানো হয়েছে, আর যার হৃদয় আল্লাহর অকাট্য দলিল-প্রমাণ থেকে মুখ ফিরিয়ে নিয়েছে। মুয়াসসার একই বাক্যে কারণটাও বলে দেয়: আল্লাহর দলিল আর নিশ্চিত প্রমাণ থেকে সে মুখ ঘুরিয়ে নিয়েছিল, তাই তাকে এ দুয়ের উপর ঈমান থেকে ফেরানো হয়েছে, আর কল্যাণের তাওফীক সে পায়নি। দুই জায়গাতেই ক্রিয়াটি যা বর্ণনা করে, তার গোড়ায় আছে মানুষটির নিজের মুখ ফেরানো।"
          },
          {
            "en": "Ibn Kathir's wording holds both. Such false talk, he says, gains ground only with someone astray in himself; whoever it carries off is ma'fuk and lost, a fool without understanding. He cites 37:161 to 37:163: you and what you worship cannot lead anyone astray, except him who is to burn in Hellfire. The commentators place these strands side by side without a formula, and this article keeps both as they stand, without taking a side on how divine decree and human choice meet.",
            "bn": "ইবন কাসীরের ভাষায় দুটোই ধরা আছে। তিনি বলেন, এমন বাতিল কথা কেবল তার কাছেই চলে, যে নিজেই পথভ্রষ্ট। সে যাকে ভাসিয়ে নেয়, সে মা'ফূক, পথহারা, বোধহীন নির্বোধ। এর সমর্থনে তিনি ৩৭:১৬১ থেকে ৩৭:১৬৩ আয়াত আনেন: তোমরা আর তোমরা যাদের উপাসনা করো, কাউকে বিপথে নিতে পারবে না, শুধু তাকে ছাড়া যে জাহান্নামে জ্বলবে। তাফসীরকারেরা ধারা দুটিকে পাশাপাশি রাখেন, কোনো সূত্রে বেঁধে দেন না। এ প্রবন্ধও দুটোকে যেমন আছে তেমনই রাখছে। আল্লাহর তাকদীর আর মানুষের ইচ্ছা কীভাবে মেলে, সে প্রশ্নে কোনো পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Talk That Contradicts Itself",
          "bn": "নিজেকেই খণ্ডন করা কথা"
        },
        "p": [
          {
            "en": "As-Sa'di draws a lesson from the word mukhtalif. The differing of their talk, he says, is evidence of its corruption and falsehood, just as the truth Muhammad ﷺ brought agrees with itself, one part confirming another, with no contradiction or difference in it, and that is evidence that it is from Allah. He then quotes 4:82: had it been from other than Allah, they would have found in it much contradiction. The same quality that exposes the talk vouches for the Book.",
            "bn": "মুখতালিফ শব্দ থেকে সা'দী একটি শিক্ষা বের করেন। তিনি বলেন, তাদের কথা যে পরস্পরবিরোধী, এটাই তার বিকৃতি আর অসারতার প্রমাণ। ঠিক যেমন মুহাম্মাদ ﷺ যে সত্য নিয়ে এসেছেন, তা নিজের সঙ্গে মেলে, এক অংশ অন্য অংশকে সত্যায়ন করে, তাতে কোনো বৈপরীত্য বা অমিল নেই। আর এটাই প্রমাণ যে তা আল্লাহর কাছ থেকে এসেছে। তারপর তিনি ৪:৮২ উদ্ধৃত করেন: এটি যদি আল্লাহ ছাড়া অন্য কারও কাছ থেকে আসত, তারা এতে অনেক অসঙ্গতি পেত। যে গুণ ওই কথাবার্তার মুখোশ খুলে দেয়, সেই গুণই কিতাবের সত্যতার সাক্ষ্য দেয়।"
          },
          {
            "en": "The lists in the commentaries make his point visible. In al-Baghawi the labels are sorcerer, soothsayer and madman; in al-Qurtubi they are magic, soothsaying and the tales of the ancients. Each label tries to account for the same message, and each pulls a different way. The previous surah, at 50:5, describes the deniers' state in two words, amr marij, a confused affair; that verse can be read beside this one. None of the commentaries consulted here attaches a hadith to 51:9, so this article rests on the tafsir alone.",
            "bn": "তাফসীরগুলোর তালিকাতেই সা'দীর কথাটা চোখে পড়ে। বাগাভীতে তকমাগুলো হলো জাদুকর, গণক আর পাগল। কুরতুবীতে জাদু, গণকের কথা আর আগের লোকদের কিসসা। প্রতিটি তকমা একই বাণীর ব্যাখ্যা দিতে চায়, আর প্রতিটি টানে আলাদা দিকে। আগের সূরার ৫০:৫ আয়াত অস্বীকারকারীদের অবস্থা দুই শব্দে বলে দেয়: আমরিম মারীজ, এক জট পাকানো ব্যাপার। সে আয়াতটি এর পাশে রেখে পড়া যায়। এখানে দেখা তাফসীরগুলোর কোনোটিই ৫১:৯ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এ প্রবন্ধ শুধু তাফসীরের উপর দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Turning Is Described",
          "bn": "কাদের মুখ ফেরানোর বর্ণনা"
        },
        "p": [
          {
            "en": "The verse speaks about those it addresses. Al-Muyassar calls them the deniers, Ibn Zayd the idolaters, and al-Baghawi describes men who met those wanting to believe and handed them labels. The verse describes them and what their talk did. It is not a verdict on any doubter, questioner or struggling believer today, and it licenses no one to call a living person ma'fuk, turned away. What lies in another person's heart is known to Allah, and the verse gives no reader a view into it.",
            "bn": "আয়াতটি তাদের কথাই বলছে, যাদের উদ্দেশে বলা হয়েছে। মুয়াসসার তাদের বলে অস্বীকারকারী, ইবন যায়দ বলেন মুশরিক। আর বাগাভী এমন লোকদের বর্ণনা দেন, যারা ঈমান আনতে ইচ্ছুকদের সঙ্গে দেখা করে তাদের হাতে তকমা ধরিয়ে দিত। আয়াতটি তাদের আর তাদের কথার পরিণতির বর্ণনা দেয়, এর বেশি কিছু নয়। আজকের কোনো সংশয়ী, প্রশ্নকারী বা দুর্বল ঈমানের মানুষের উপর এটি কোনো রায় নয়। কোনো জীবিত মানুষকে মা'ফূক, অর্থাৎ ফিরিয়ে দেওয়া লোক বলার অনুমতিও এটি কাউকে দেয় না। অন্যের হৃদয়ে কী আছে, তা আল্লাহ জানেন। এ আয়াত কোনো পাঠককে সেখানে উঁকি দেওয়ার সুযোগ দেয় না।"
          },
          {
            "en": "Read inwardly, each strand becomes a question for the reader himself. Ibn Kathir's point is that false talk takes hold where something has already given way; al-Muyassar and as-Sa'di trace the loss to turning from proofs; al-Qurtubi's last view adds that being kept from the confusion is Allah's protection. So the verse asks the reader to test claims about the Qur'an against the Qur'an, as 4:82 invites, to ask Allah for that protection, and never to be the voice that stands between a seeker and faith.",
            "bn": "নিজের দিকে তাকিয়ে পড়লে প্রতিটি ধারা পাঠকের নিজের জন্য একটি প্রশ্ন হয়ে দাঁড়ায়। ইবন কাসীরের কথা হলো, বাতিল কথা সেখানেই শিকড় গাড়ে, যেখানে আগেই কিছু ভেঙে গেছে। মুয়াসসার আর সা'দী ক্ষতির উৎস খুঁজে পান দলিল থেকে মুখ ফেরানোয়। কুরতুবীর শেষ মতটি যোগ করে, বিভ্রান্তি থেকে দূরে থাকতে পারাই আল্লাহর হেফাজত। তাই আয়াতটি পাঠককে বলে: কুরআন নিয়ে যে দাবিই শুনুন, ৪:৮২ আয়াতের আহ্বান মেনে কুরআন দিয়েই তা যাচাই করুন। আল্লাহর কাছে সেই হেফাজত চান। আর কখনো এমন কণ্ঠ হবেন না, যা ঈমানের পথে থাকা কারও সামনে দেয়াল হয়ে দাঁড়ায়।"
          }
        ]
      }
    ]
  },
  "51:10": {
    "sections": [
      {
        "h": {
          "en": "Two Words, One Verdict",
          "bn": "দুই শব্দের এক রায়"
        },
        "p": [
          {
            "en": "Qutila al-kharrasun: cursed are the kharrasun. The verse is two Arabic words, a verb and the people it falls on, and it says nothing more about them. No crime is listed beside the name, because the name already tells the crime. Ma'arif al-Qur'an renders the line as death upon those who make conjectures, and explains a kharras as someone who estimates, or who says things by conjecture. It adds that calling them great liars would not be out of place.",
            "bn": "কুতিলাল খাররাসূন: খাররাসূনদের উপর লানত। আয়াতে আরবি শব্দ মাত্র দুটি। একটি ক্রিয়া, আর যাদের উপর তা গিয়ে পড়ে তাদের নাম। এর বাইরে তাদের সম্পর্কে আর কিছু বলা হয়নি। নামের পাশে অপরাধের তালিকা নেই, কারণ নামটাই অপরাধ বলে দেয়। মাআরিফুল কুরআন বাক্যটির অর্থ করে: যারা আন্দাজে কথা বলে তাদের মরণ হোক। আর খাররাস কে, তা-ও বুঝিয়ে দেয়: যে আন্দাজে পরিমাণ ঠিক করে, কিংবা অনুমানের উপর কথা বলে। সঙ্গে যোগ করে, তাদের মহামিথ্যুক বললেও বেমানান হয় না।"
          },
          {
            "en": "The verse stands in a run of short sentences. Just before it, 51:8 says that the listeners are in speech that differs, and 51:9 says who is turned away. Just after it, 51:11 describes these same people as sunk in a flood, heedless, and 51:12 gives the question they ask. The articles on 51:9 and 51:12 follow those threads. This article stays with the two words: what kind of sentence qutila makes, whom the commentators took the kharrasun to be, and what khars does to a person's speech.",
            "bn": "আয়াতটি দাঁড়িয়ে আছে পরপর কয়েকটি ছোট বাক্যের মাঝখানে। ঠিক আগে ৫১:৮ জানায়, শ্রোতারা পড়ে আছে নানা রকম কথার মধ্যে। ৫১:৯ জানায়, ফিরিয়ে নেওয়া হয় কাকে। ঠিক পরে ৫১:১১ এই লোকদেরই ছবি আঁকে: তারা গভীর পানিতে ডুবে আছে, বেখবর। আর ৫১:১২ শোনায় তাদের প্রশ্ন। ৫১:৯ ও ৫১:১২ আয়াতের আলোচনা সেসব প্রবন্ধেই আছে। এখানে কথা শুধু এই দুটি শব্দ নিয়ে। কুতিলা কেমন বাক্য গড়ে? খাররাসূন বলতে তাফসীরকারেরা কাদের বুঝেছেন? আর খারস মানুষের কথাবার্তার কী দশা করে?"
          },
          {
            "en": "Al-Muyassar reads 51:10 and 51:11 as a single sentence: cursed are the liars who suppose what is not true, who are in a deep water of disbelief and misguidance, heedless and persisting. Lying and supposing are already joined in that paraphrase, and they stay joined in much of what follows. The falsehood meant need not come from someone who knows the truth and hides it. It can also come from someone who does not know, and speaks as if he did.",
            "bn": "মুয়াসসার ৫১:১০ আর ৫১:১১ মিলিয়ে এক বাক্যে পড়ে: লানত সেই মিথ্যুকদের উপর, যারা অসত্য ধারণা করে, যারা কুফর ও গোমরাহির গভীর পানিতে পড়ে আছে, বেখবর, আর তাতেই মেতে আছে। মিথ্যা বলা আর ধারণা করা, এ ব্যাখ্যায় দুটো আগে থেকেই জোড়া। সামনের আলোচনাতেও অনেক জায়গায় জোড়াই থাকবে। মিথ্যা যে শুধু সে-ই বলে যে সত্য জেনে লুকায়, তা নয়। যে জানে না, অথচ জানার ভান করে বলে, তার মুখ থেকেও মিথ্যা বেরোয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Curse, Not a Casualty",
          "bn": "লানত, মৃত্যুর খবর নয়"
        },
        "p": [
          {
            "en": "Qutila is literally he was killed, but none of the commentaries read here takes it as news of a death. At-Tabari begins with lu'ina, cursed, and so do al-Baghawi and al-Muyassar; al-Qurtubi quotes al-Farra' for the same meaning. As-Sa'di names the doer: qatala Allahu, may Allah destroy those who lied about Him. Mujahid, in at-Tabari and in Ibn Kathir, sets the verse beside 80:17, where qutila al-insan opens a sentence about man's disbelief.",
            "bn": "কুতিলা শব্দের আক্ষরিক অর্থ, তাকে হত্যা করা হলো। কিন্তু এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই একে কারও মৃত্যুর খবর হিসেবে নেয়নি। তাবারী শুরু করেন লু'ইনা দিয়ে, মানে লানত পড়ল। বাগাভী আর মুয়াসসারও তা-ই করে। কুরতুবী একই অর্থ আনেন ফাররার কথা থেকে। সা'দী কর্তার নামটাও বলে দেন: কাতালাল্লাহু, যারা আল্লাহর নামে মিথ্যা বলেছে, আল্লাহ তাদের ধ্বংস করুন। তাবারী ও ইবন কাসীরের বর্ণনায় মুজাহিদ আয়াতটিকে ৮০:১৭ আয়াতের পাশে রাখেন। সেখানে কুতিলাল ইনসান দিয়ে শুরু হয় মানুষের কুফরের কথা।"
          },
          {
            "en": "Why should a word for killing carry the sense of a curse? The reason al-Qurtubi gives, alongside al-Farra's gloss, is that this is a supplication against them, since whoever Allah has cursed is in the position of someone slain and lost. Ibn al-Anbari, quoted next, hears a sentence that was taught: we were taught the supplication against them, that is, say qutila al-kharrasun. The articles on 74:19 and 80:17 meet the same verb. In 74:19 it falls on one man; here it falls on people known only by a habit of speech.",
            "bn": "হত্যার শব্দে লানতের অর্থ আসে কীভাবে? ফাররার ব্যাখ্যার সঙ্গে কুরতুবীর লেখায় কারণটা আছে: এ হলো তাদের বিরুদ্ধে দোয়া। কেননা আল্লাহ যাকে লানত করেছেন, সে নিহত আর ধ্বংস হয়ে যাওয়া মানুষেরই মতো। এরপর আসে ইবনুল আম্বারীর কথা। তিনি এখানে শেখানো একটি বাক্য শোনেন: তাদের বিরুদ্ধে দোয়াটা আমাদের শেখানো হয়েছে, অর্থাৎ তোমরা বলো, কুতিলাল খাররাসূন। ৭৪:১৯ আর ৮০:১৭ আয়াতের প্রবন্ধেও এই ক্রিয়ার দেখা মেলে। ৭৪:১৯ আয়াতে তা পড়েছে একজন মানুষের উপর। এখানে পড়েছে এমন লোকদের উপর, যাদের পরিচয় শুধু তাদের কথা বলার অভ্যাস।"
          }
        ]
      },
      {
        "h": {
          "en": "Doubters or Soothsayers",
          "bn": "সংশয়ী, নাকি গণক"
        },
        "p": [
          {
            "en": "Who were they? At-Tabari says that the interpreters differed, and he sorts them into two groups. The first holds that the doubters are meant, al-murtabun. He relays this from Ibn 'Abbas (RA): cursed are the doubters. Ibn Kathir has the same report, through 'Ali ibn Abi Talha, and adds that Mu'adh (RA) used to say in his sermons, the doubters have perished. On this reading the fault begins in the heart, with someone who will not settle on what the surah has just called true and certain.",
            "bn": "কারা ছিল তারা? তাবারী বলেন, ব্যাখ্যাকারীদের মধ্যে এ নিয়ে মতভেদ আছে। তিনি তাঁদের দুটি দলে সাজান। প্রথম দলের মতে এখানে সংশয়ীদের কথা বলা হয়েছে, আল-মুরতাবূন। ইবন আব্বাস (রাঃ) থেকে তিনি বর্ণনা করেন: সংশয়ীদের উপর লানত। ইবন কাসীরও আলী ইবন আবি তালহার সূত্রে একই বর্ণনা আনেন। সঙ্গে যোগ করেন, মুআয (রাঃ) তাঁর খুতবায় বলতেন: সংশয়ীরা ধ্বংস হয়েছে। এ ব্যাখ্যায় দোষের শুরু অন্তরে। সূরা এইমাত্র যাকে সত্য ও নিশ্চিত বলল, মানুষটা তাতে মন স্থির করতে চায় না।"
          },
          {
            "en": "The second group is the one at-Tabari joins. His own gloss is al-mutakahhinun, those who play the soothsayer, who make up lies and falsehood out of supposition. For it he relays, again from Ibn 'Abbas (RA) but through another chain, a single word: al-kahana, the soothsayers. Under the same heading he places Mujahid, Qatada and Ibn Zayd, though their wording is not the same as his. So the line he draws runs between doubt on one side and invention on the other, and he stands with invention.",
            "bn": "দ্বিতীয় দলের সঙ্গে আছেন তাবারী নিজে। তাঁর নিজের ব্যাখ্যা আল-মুতাকাহহিনূন, মানে যারা গণক সেজে বসে, ধারণার উপর ভর করে মিথ্যা আর বাতিল কথা বানায়। এর পক্ষে তিনি আবারও ইবন আব্বাস (রাঃ)-এর কথা আনেন, তবে অন্য সনদে। কথাটা এক শব্দের: আল-কাহানা, গণকেরা। একই শিরোনামের নিচে তিনি মুজাহিদ, কাতাদা আর ইবন যায়দকেও রাখেন, যদিও তাঁদের ভাষা হুবহু তাঁর মতো নয়। তাঁর টানা রেখার একদিকে তাই সংশয়, আরেকদিকে মনগড়া কথা। তিনি দাঁড়ান মনগড়া কথার দিকে।"
          },
          {
            "en": "Al-Qurtubi's text brings the two closer together. After Ibn 'Abbas (RA) he writes: the doubters, ya'ni al-kahana, meaning the soothsayers. At-Tabari has the two words from Ibn 'Abbas as separate reports; joining them in one line is al-Qurtubi's wording, and he does not explain the step from one to the other. Al-Baghawi, for his part, gives soothsayers as the word of Mujahid. These are left here as the commentators left them, readings of one verse with names behind them, and this article does not choose between them.",
            "bn": "কুরতুবীর লেখায় দুটি মত কাছাকাছি চলে আসে। ইবন আব্বাস (রাঃ)-এর নাম নিয়ে তিনি লেখেন: সংশয়ীরা, ইয়া'নী আল-কাহানা, অর্থাৎ গণকেরা। তাবারীতে ইবন আব্বাস (রাঃ)-এর এ দুটি কথা আলাদা দুই বর্ণনায় আছে। এক লাইনে জোড়া দেওয়া ভাষাটা কুরতুবীর। একটা থেকে আরেকটায় কীভাবে গেলেন, তা তিনি খুলে বলেন না। এদিকে বাগাভী গণক কথাটা আনেন মুজাহিদের নামে। তাফসীরকারেরা মতগুলো যেভাবে রেখে গেছেন, এখানেও সেভাবেই রইল: একটি আয়াতের কয়েকটি ব্যাখ্যা, প্রতিটির পেছনে কারও না কারও নাম। এ প্রবন্ধ তার কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid's Name, More Than Once",
          "bn": "মুজাহিদের নামে একাধিক কথা"
        },
        "p": [
          {
            "en": "The names do not divide as neatly as the readings do. Mujahid alone stands behind several. At-Tabari relays from him that they are those who make up lies, and then, through the same narrators, that they are those who say, we will not be raised, and have no certainty. Ibn Kathir puts both together under Mujahid's name. Al-Baghawi has him say that they are the soothsayers. None of these commentators calls the reports a contradiction.",
            "bn": "ব্যাখ্যাগুলো যত সহজে ভাগ করা যায়, নামগুলো তত সহজে যায় না। শুধু মুজাহিদের নামেই একাধিক কথা আছে। তাবারী তাঁর থেকে বর্ণনা করেন, এরা হলো যারা মিথ্যা বানায়। তারপর একই বর্ণনাকারীদের সূত্রে আনেন, এরা হলো যারা বলে আমাদের আর ওঠানো হবে না, আর যাদের একীন নেই। ইবন কাসীর মুজাহিদের নামে দুটো কথাই একসঙ্গে রাখেন। বাগাভীর বর্ণনায় মুজাহিদ বলেন, এরা গণক। এসব বর্ণনাকে এই তাফসীরকারদের কেউ পরস্পরবিরোধী বলেননি।"
          },
          {
            "en": "Al-Hasan, in al-Qurtubi, says that they are the ones who say, we are not going to be raised. His answer speaks directly to the opening of the surah, where 51:5 and 51:6 affirm that the promise is true and the recompense will occur. Qatada's answer names no topic at all. In at-Tabari it is ahl az-zunun, the people of suppositions; in Ibn Kathir, the people of delusion and suppositions. One names what these people denied, the other names how they came to say anything.",
            "bn": "কুরতুবীর বর্ণনায় হাসান বলেন, এরা তারাই যারা বলে, আমাদের আবার ওঠানো হবে না। তাঁর কথাটা সোজা গিয়ে মেলে সূরার শুরুর সঙ্গে। সেখানে ৫১:৫ ও ৫১:৬ নিশ্চিত করে জানায়, ওয়াদা সত্য, আর প্রতিদান আসবেই। কাতাদার উত্তরে কোনো বিষয়ের নাম নেই। তাবারীতে তাঁর কথা আহলুয যুনূন, ধারণার উপর চলা লোক। ইবন কাসীরে আছে, ধোঁকা আর ধারণার লোক। একটি উত্তর বলে তারা কী অস্বীকার করত, অন্যটি বলে তাদের কথা আসত কোথা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Labels for One Messenger",
          "bn": "এক রাসূল, নানা অপবাদ"
        },
        "p": [
          {
            "en": "Ibn Zayd, in at-Tabari, points the word at a single target. They are the people who used to make up lies about the Messenger of Allah ﷺ. One party called him a sorcerer, another a poet, another a soothsayer, and another said legends of the ancients that he had had written down, the words of 25:5. Al-Farra', in al-Qurtubi, describes them in much the same way: liars who make up what they do not know, and so call Muhammad ﷺ mad, a liar, a sorcerer, a poet.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ শব্দটাকে একটিমাত্র নিশানার দিকে ঘোরান। এরা সেই লোক, যারা আল্লাহর রাসূল ﷺ-এর নামে মিথ্যা বানাত। একদল বলত তিনি জাদুকর, একদল বলত কবি, একদল বলত গণক। আরেক দল বলত, এসব আগের কালের কাহিনি, তিনি লিখিয়ে নিয়েছেন। এ শেষ কথাটা ২৫:৫ আয়াতের। কুরতুবীর উদ্ধৃতিতে ফাররাও প্রায় একই ছবি দেন: এরা মিথ্যুক, যা জানে না তা-ই বানিয়ে বলে। তাই মুহাম্মদ ﷺ-কে তারা পাগল, মিথ্যাবাদী, জাদুকর, কবি বলে।"
          },
          {
            "en": "A further report puts them on the roads. Al-Qurtubi gives it from Ibn 'Abbas (RA), and al-Baghawi without a name: these are the dividers, who shared out the approaches to Makkah among themselves, and shared out what to say about the Prophet ﷺ, to turn people away from faith. That scene and those labels belong to the article on 15:91, so they are not retold here. Ma'arif al-Qur'an keeps to the general point: stubborn deniers who said discordant things about the Messenger ﷺ without reason or evidence.",
            "bn": "আরেকটি বর্ণনা তাদের দেখায় পথের ধারে। কুরতুবী এটি আনেন ইবন আব্বাস (রাঃ)-এর নামে, বাগাভী আনেন কারও নাম না দিয়ে। এরা হলো ভাগকারীরা। মক্কায় ঢোকার পথগুলো তারা নিজেদের মধ্যে ভাগ করে নিয়েছিল, আর ভাগ করে নিয়েছিল নবী ﷺ সম্পর্কে কে কী বলবে। উদ্দেশ্য ছিল মানুষকে ঈমান থেকে ফেরানো। সেই ঘটনা আর সেই অপবাদগুলোর কথা আছে ১৫:৯১ আয়াতের প্রবন্ধে, তাই এখানে আর বলা হলো না। মাআরিফুল কুরআন সাধারণ কথাটুকুতেই থাকে: একগুঁয়ে অস্বীকারকারী, যারা কোনো যুক্তি বা প্রমাণ ছাড়াই রাসূল ﷺ সম্পর্কে এলোমেলো কথা বলত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Estimator Under the Palm",
          "bn": "খেজুরতলার আন্দাজকারী"
        },
        "p": [
          {
            "en": "The word also has an innocent life. Al-Qurtubi says that khars is lying and a kharras is a liar, but khars is also estimating what the fresh dates on a palm will come to once dried, and the one who does that is a kharras as well. The word is shared, he says, between the two. He attaches no blame to that estimate. The article on 6:116 has the palm too, with the root's sense of cutting.",
            "bn": "শব্দটার নির্দোষ একটা জীবনও আছে। কুরতুবী বলেন, খারস মানে মিথ্যা বলা, আর খাররাস মানে মিথ্যুক। আবার গাছের তাজা খেজুর শুকালে কতটা দাঁড়াবে, তা আন্দাজ করাও খারস। যে এ আন্দাজ করে, সে-ও খাররাস। তাঁর কথায়, শব্দটা দুই অর্থেই চলে। এ আন্দাজের গায়ে তিনি কোনো দোষ লাগান না। ৬:১১৬ আয়াতের প্রবন্ধেও খেজুরগাছের কথা আছে, সঙ্গে ধাতুটির 'কাটা' অর্থ।"
          },
          {
            "en": "He then lists other words from that root. One is a name for an inlet, because the water breaks away towards it. Another word is used for the bead of an earring when it hangs single, because it is cut off from its sisters. That second image suits a guess about the unseen, though the comparison is ours. Such a guess hangs alone. It may be polished and repeated with great confidence, but nothing hangs beside it that it could be checked against.",
            "bn": "এরপর তিনি একই ধাতুর আরও কিছু শব্দ শোনান। একটি শব্দ খাঁড়ির নাম, কারণ পানি আলাদা হয়ে সেদিকে চলে যায়। কানের দুলে পুঁতি একা থাকলে তার জন্যও এ ধাতুর একটি শব্দ আছে, কারণ সে তার সঙ্গীদের থেকে কাটা পড়েছে। গায়েব নিয়ে আন্দাজের সঙ্গে এই দ্বিতীয় ছবিটা বেশ মেলে, তবে তুলনাটা আমাদের। এমন আন্দাজও একা ঝুলে থাকে। তাকে ঘষেমেজে চকচকে করা যায়, জোর গলায় বারবার বলাও যায়। কিন্তু মিলিয়ে দেখার মতো কিছু তার পাশে থাকে না।"
          },
          {
            "en": "Elsewhere the Qur'an uses the verb: yakhrusun, they only guess, closes 6:116, 10:66 and 43:20, and each of those verses has its own article. There khars is something people do. Here it is what they are called. The commentators trace the plural to different singulars, al-Qurtubi to kharis and Ma'arif al-Qur'an to kharras, but either way an act has turned into a name.",
            "bn": "কুরআনের অন্য জায়গায় আছে ক্রিয়াটি। ইয়াখরুসূন, তারা শুধু আন্দাজ করে, এ কথায় শেষ হয় ৬:১১৬, ১০:৬৬ আর ৪৩:২০। প্রতিটি আয়াতেরই আলাদা প্রবন্ধ আছে। সেখানে খারস মানুষের একটা কাজ। এখানে সেটাই তাদের নাম। বহুবচনটির একবচন কী, তা নিয়ে তাফসীরকারদের কথা আলাদা। কুরতুবী বলেন খারিস, মাআরিফুল কুরআন বলে খাররাস। যেভাবেই ধরা হোক, একটা কাজ এখানে নাম হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Guess Sounds Like Knowledge",
          "bn": "আন্দাজ যখন জ্ঞানের মতো শোনায়"
        },
        "p": [
          {
            "en": "As-Sa'di names no party and no trade. He describes what they did: they lied about Allah, they denied His signs, they plunged into falsehood to defeat the truth with it, and they say about Allah what they do not know. The last item reaches furthest. A person need not be a soothsayer or an opponent to come near it. It begins wherever someone speaks for Allah, about His will or His judgement, on nothing firmer than an impression.",
            "bn": "সা'দী কোনো দলের নাম করেন না, কোনো পেশারও না। তিনি বলেন তারা কী করেছে। তারা আল্লাহর নামে মিথ্যা বলেছে, তাঁর নিদর্শন অস্বীকার করেছে, সত্যকে হারিয়ে দিতে বাতিল কথায় মেতেছে, আর আল্লাহ সম্পর্কে এমন কথা বলে যা তারা জানে না। শেষ কথাটার নাগাল সবচেয়ে দূর পর্যন্ত। এর কাছাকাছি যেতে গণক হতে হয় না, বিরোধীও হতে হয় না। আল্লাহ কী চান, তাঁর ফয়সালা কী, এ নিয়ে কেউ যখন শুধু নিজের মনে হওয়ার ভরসায় মুখ খোলে, শুরুটা সেখানেই।"
          },
          {
            "en": "Al-Qurtubi widens the word in another direction. Into khars, he says, comes the talk of the astrologers and of everyone who lays claim to intuition and guesswork. The difference from the man under the palm is easy to see, though we draw it ourselves. His figure is offered as an estimate, about dates he can look at, and the harvest will correct it. The other guess is about what nobody present can see, and it is handed over as news.",
            "bn": "কুরতুবী শব্দটাকে ছড়িয়ে দেন আরেক দিকে। তিনি বলেন, জ্যোতিষীদের কথা খারসের মধ্যে পড়ে। যারা আঁচ আর অনুমানের দাবি নিয়ে বসে, তাদের সবার কথাও পড়ে। খেজুরতলার মানুষটির সঙ্গে এদের তফাত সহজেই চোখে পড়ে, যদিও তফাতটা আমরাই টানছি। সে তার হিসাবটা আন্দাজ বলেই দেয়। খেজুরগুলো তার চোখের সামনে, আর ফসল তোলার দিন ভুলটা ধরা পড়ে যাবে। অন্য আন্দাজটা এমন কিছু নিয়ে, যা উপস্থিত কেউ দেখতে পায় না। অথচ সেটা হাতে তুলে দেওয়া হয় খবর বলে।"
          },
          {
            "en": "In 17:36 the Qur'an forbids pursuing what we have no knowledge of, and says that the hearing, the sight and the heart will all be questioned. That rule brings this verse home. A confident word on why a calamity struck a family, a ruling given because it sounds right, a forwarded message on what a verse secretly predicts: each can feel harmless, and each may be a guess dressed as knowledge. The remedy is often a short sentence: I do not know.",
            "bn": "১৭:৩৬ আয়াতে কুরআন সেই জিনিসের পেছনে ছুটতে মানা করে, যার জ্ঞান আমাদের নেই। আর জানায়, কান, চোখ ও অন্তর, সবকিছুকেই জবাব দিতে হবে। সে কথা এ আয়াতকে আমাদের ঘর পর্যন্ত নিয়ে আসে। কোনো পরিবারে বিপদ কেন এল, তা নিয়ে জোর গলায় মন্তব্য। শুনতে ঠিক লাগছে বলে মাসআলা দিয়ে দেওয়া। কোনো আয়াতে নাকি গোপন ভবিষ্যদ্বাণী আছে, এমন বার্তা পাঠিয়ে দেওয়া। প্রতিটাই নিরীহ মনে হতে পারে, আবার প্রতিটাই হতে পারে জ্ঞানের পোশাক পরা আন্দাজ। ওষুধটা অনেক সময় ছোট্ট এক বাক্য: আমি জানি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Verse Leaves Alone",
          "bn": "এ আয়াত যাকে ধরছে না"
        },
        "p": [
          {
            "en": "Because one of the readings says doubters, this needs care. A person troubled by a question, who carries it to someone able to answer, is not doing khars. Such a person admits to not knowing, and that admission is what the guesser lacks. The distinction is ours, but it fits the people the commentators describe, who denied, invented and turned others away. If a question about the raising or the reckoning weighs on you, ask it, and keep asking until you find an answer.",
            "bn": "একটি ব্যাখ্যায় যেহেতু সংশয়ীদের কথা এসেছে, এখানে একটু সাবধান হওয়া দরকার। কারও মনে প্রশ্ন জেগেছে, সে অস্থির হয়ে তা নিয়ে গেছে এমন কারও কাছে যিনি জবাব দিতে পারেন। এ কাজ খারস নয়। সে তো মেনেই নিচ্ছে যে সে জানে না, আর আন্দাজকারীর মধ্যে ঠিক এই স্বীকারটুকুই থাকে না। পার্থক্যটা আমরা টানছি। তবে তাফসীরকারেরা যাদের কথা বলেন, তারা অস্বীকার করত, মিথ্যা বানাত, অন্যদের ফিরিয়ে দিত। তাদের ছবির সঙ্গে কথাটা মেলে। পুনরুত্থান বা হিসাব নিয়ে কোনো প্রশ্ন যদি আপনার মনে ভার হয়ে থাকে, জিজ্ঞেস করুন। উত্তর না পাওয়া পর্যন্ত জিজ্ঞেস করতে থাকুন।"
          },
          {
            "en": "Nor is the verse a weapon. It describes a kind of people in the Prophet's ﷺ time, by what they said and did, and it licenses nothing against any living person or community. No reader may take it up to curse a neighbour, a rival or a whole people, or to decide who among the living is a kharras. As for hadith, none of the commentaries read here attaches a saying of the Prophet ﷺ to this verse, so this article quotes none.",
            "bn": "আয়াতটি কোনো অস্ত্রও নয়। নবী ﷺ-এর যুগের এক ধরনের মানুষের বর্ণনা এখানে, তাদের কথা আর কাজ দিয়ে। আজকের জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। প্রতিবেশী, প্রতিপক্ষ বা গোটা কোনো জনগোষ্ঠীকে লানত করতে কোনো পাঠক একে হাতে তুলে নিতে পারেন না। জীবিতদের মধ্যে কে খাররাস, সে রায় দেওয়ার অধিকারও কারও নেই। হাদিসের কথা বললে, এখানে দেখা কোনো তাফসীরই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো বাণী জুড়ে দেয়নি। তাই এ প্রবন্ধেও কোনো হাদিস উদ্ধৃত হলো না।"
          },
          {
            "en": "What remains is a question for one's own tongue. Before I say that Allah wants this, or that someone's suffering means that, I can ask what the sentence stands on: a verse, a sound report, the explained reasoning of someone who has studied, or only my feeling that it must be so. If it is only the feeling, I can keep quiet, or say openly that I am guessing. The man under the palm does that much.",
            "bn": "শেষে থাকে নিজের জিহ্বার জন্য একটা প্রশ্ন। আল্লাহ এটাই চান, কিংবা অমুকের কষ্টের মানে এই, এমন কথা বলার আগে আমি জিজ্ঞেস করতে পারি, কথাটা দাঁড়িয়ে আছে কিসের উপর? কোনো আয়াত? সহীহ কোনো বর্ণনা? পড়াশোনা করা কারও বুঝিয়ে বলা যুক্তি? নাকি শুধু আমার মনে হওয়া যে এমনই হবে? যদি শুধু মনে হওয়াই হয়, তাহলে চুপ থাকতে পারি, নয়তো খোলাখুলি বলতে পারি যে আন্দাজে বলছি। খেজুরতলার মানুষটি তো এটুকু করে।"
          }
        ]
      }
    ]
  },
  "51:12": {
    "sections": [
      {
        "h": {
          "en": "A Question After an Oath",
          "bn": "শপথের পরে প্রশ্ন"
        },
        "p": [
          {
            "en": "Yas'aluna ayyana yawmu d-din: they ask, when is the Day of Recompense? The verse is four words long, and the whole of it is a question placed in other mouths. Al-Qurtubi and at-Tabari both gloss ayyana with the plain word mata, when. The surah has already given its answer before the question arrives. In 51:6 it declared that ad-din, the recompense, is certain to occur, and the same word returns here as yawm ad-din, the Day on which that recompense falls.",
            "bn": "ইয়াসআলূনা আইয়্যানা ইয়াওমুদ্দীন: তারা জিজ্ঞেস করে, প্রতিফল দিবস কবে? আয়াতে শব্দ মোটে চারটি, আর পুরোটাই অন্যের মুখে বসানো প্রশ্ন। কুরতুবী ও তাবারী দুজনেই আইয়্যানা শব্দের অর্থ করেন সহজ শব্দ মাতা দিয়ে, মানে কবে। প্রশ্ন ওঠার আগেই সূরা জবাব দিয়ে রেখেছে। ৫১:৬ আয়াতে ঘোষণা এসেছে, আদ-দীন অর্থাৎ প্রতিফল অবশ্যই ঘটবে। সেই শব্দই এখানে ফিরে এসেছে ইয়াওমুদ্দীন হয়ে, যে দিনে ওই প্রতিফল এসে পড়বে।"
          },
          {
            "en": "Between the oath and the question stand the people who ask it. In 51:8 the listeners are told that they are in differing speech, and in 51:9 that whoever is turned away from the truth is the one who has been turned away. Then 51:10 and 51:11 pronounce against al-kharrasun, those lost in a flood, heedless. This verse completes their portrait by giving them a line to speak. Their own question shows where they stand, and the verse after it, 51:13, begins the reply.",
            "bn": "শপথ আর প্রশ্নের মাঝখানে দাঁড়িয়ে আছে প্রশ্নকারীরা নিজেরাই। ৫১:৮ আয়াতে শ্রোতাদের বলা হয়, তোমরা পরস্পরবিরোধী কথায় পড়ে আছ। ৫১:৯ আয়াত জানায়, সত্য থেকে যাকে ফিরিয়ে দেওয়া হয়েছে, সে-ই ফিরে গেছে। তারপর ৫১:১০ ও ৫১:১১ আয়াতে আল-খাররাসূনের বিরুদ্ধে কঠিন ঘোষণা আসে, যারা ডুবে আছে প্লাবনের ভেতর, উদাসীন হয়ে। এই আয়াত তাদের মুখে একটা কথা তুলে দিয়ে ছবিটা পূর্ণ করে। নিজেদের প্রশ্নই ধরিয়ে দেয় তারা কোথায় দাঁড়িয়ে। আর জবাব শুরু হয় পরের আয়াত ৫১:১৩ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Askers Are",
          "bn": "প্রশ্নকারীরা কারা"
        },
        "p": [
          {
            "en": "At-Tabari ties the verse straight back to the ones before it: these kharrasun, whose description Allah has just given, ask when the Day of requital and reckoning will be. Ma'arif al-Qur'an, treating 51:10 to 51:16 together, explains kharrasun as the plural of kharras, someone who estimates or says things by conjecture. In this setting, it says, the word refers to stubborn disbelievers who said discordant things about the Messenger ﷺ without reason or evidence. It adds that kharrasun would not be out of place read as kadhdhabun, great liars, as those that statement condemns.",
            "bn": "তাবারী আয়াতটিকে সরাসরি আগের আয়াতগুলোর সঙ্গে জুড়ে দেন: যাদের পরিচয় আল্লাহ এইমাত্র দিয়েছেন, সেই খাররাসূনরাই জানতে চায় প্রতিদান আর হিসাবের দিন কবে। মাআরিফুল কুরআন ৫১:১০ থেকে ৫১:১৬ পর্যন্ত আয়াত একসঙ্গে আলোচনা করে। তার ব্যাখ্যায় খাররাসূন হলো খাররাস শব্দের বহুবচন, অর্থাৎ যে আন্দাজে হিসাব কষে বা অনুমানে কথা বলে। এখানে শব্দটি সেই একগুঁয়ে কাফিরদের বোঝায়, যারা কোনো যুক্তি বা প্রমাণ ছাড়াই রাসূল ﷺ সম্পর্কে পরস্পরবিরোধী কথা বলত। মাআরিফ আরও বলে, ওই ঘোষণা যাদের ধিক্কার দিয়েছে, তাদের বেলায় খাররাসূনকে কাযযাবূন, অর্থাৎ ডাহা মিথ্যাবাদী অর্থে নিলেও বেমানান হবে না।"
          },
          {
            "en": "Al-Muyassar uses that harsher word on its own account: these liars, al-kadhdhabun, ask. At-Tabari also preserves the view of Ibn Zayd, who said the askers were those who used to deny that they would be requited or raised. Al-Baghawi supplies the person they were speaking to. In his wording they say, O Muhammad, when is the Day of Recompense? The question is put to the Prophet ﷺ himself, the man who brought them the news of that Day and was mocked for it.",
            "bn": "মুয়াসসার নিজের ভাষাতেই এই কঠিন শব্দটি ব্যবহার করে: এই মিথ্যাবাদীরা, আল-কাযযাবূন, জিজ্ঞেস করে। তাবারী ইবন যায়দের মতও সংরক্ষণ করেছেন। তাঁর কথায় প্রশ্নকারীরা হলো তারা, যারা অস্বীকার করত যে তাদের কাজের প্রতিদান দেওয়া হবে বা তাদের আবার ওঠানো হবে। কাকে উদ্দেশ করে প্রশ্নটা ছোড়া হয়েছিল, বাগাভী তা জানিয়ে দেন। তাঁর বর্ণনায় তারা বলে: হে মুহাম্মাদ, প্রতিদানের দিন কবে? প্রশ্নটা তাই সরাসরি নবী ﷺ-এর দিকে, যিনি তাদের কাছে সেই দিনের খবর এনেছিলেন এবং এজন্য ঠাট্টার শিকার হয়েছিলেন।"
          },
          {
            "en": "The kharrasun deserve a study of their own, and this article only touches them. What matters here is the link the commentators draw between those people and this question. None of these texts treats the asking as separate from the conjecture of 51:10. The people who guessed about the Messenger ﷺ without evidence now guess about the Day, and their question carries the guess inside it. Asking when is their way of saying that they have already decided the answer is never.",
            "bn": "খাররাসূনদের নিয়ে আলাদা আলোচনা হতে পারে, এখানে শুধু ছুঁয়ে যাওয়া হলো। এখানে জরুরি হলো, তাফসীরকারেরা ওই লোকদের সঙ্গে এই প্রশ্নকে কীভাবে জুড়ে দেন। এসব লেখার কোথাও প্রশ্ন করাটাকে ৫১:১০ আয়াতের আন্দাজবাজি থেকে আলাদা করে দেখা হয়নি। যারা প্রমাণ ছাড়া রাসূল ﷺ সম্পর্কে আন্দাজে কথা বলত, তারাই এখন আন্দাজ করে সেই দিন নিয়ে। তাদের প্রশ্নের ভেতরেই লুকিয়ে আছে সেই আন্দাজ। কবে, এ প্রশ্ন করে তারা আসলে জানিয়ে দেয়, মনে মনে তারা ঠিক করেই রেখেছে: সে দিন কখনো আসবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mockery Wearing a Question Mark",
          "bn": "প্রশ্নের মুখোশে বিদ্রূপ"
        },
        "p": [
          {
            "en": "Five of the Arabic commentaries consulted for this verse name the motive behind the question outright, and none of them calls it sincere. Ibn Kathir is the most direct: they say this only out of takdhib, 'inad, shakk and istib'ad, that is, denial, obstinacy, doubt and treating the Day as far-fetched. The word only carries weight. It rules out reading the verse as people who simply wanted information and were refused it. The form is a question; the substance, in his reading, is a refusal.",
            "bn": "এ আয়াতের যেসব আরবি তাফসীর আনা হয়েছে, তার পাঁচটিই প্রশ্নের পেছনের উদ্দেশ্য খোলাখুলি বলে দেয়। কোনোটিই একে আন্তরিক প্রশ্ন বলে না। ইবন কাসীর সবচেয়ে স্পষ্ট: তারা এ কথা বলে কেবল তাকযীব, ইনাদ, শাক্ক ও ইসতিবআদ থেকে। মানে অস্বীকার, হঠকারিতা, সন্দেহ, আর দিনটিকে অবাস্তব রকম দূরের মনে করা। এখানে আসল ভার 'কেবল' শব্দটার। এ শব্দের পর এমন পাঠের সুযোগ থাকে না যে কিছু লোক নিছক জানতে চেয়েছিল আর তাদের জানানো হয়নি। তাঁর পাঠে বাইরের চেহারা প্রশ্নের, ভেতরের কথা প্রত্যাখ্যান।"
          },
          {
            "en": "The others name the motive in their own words. Al-Qurtubi says they said it in mockery, istihza', and in doubt about the Resurrection. Al-Baghawi pairs denial with mockery. As-Sa'di says they ask by way of doubt and denial, mustab'idin, holding the thing to be remote. Al-Muyassar calls it su'al istib'ad wa-takdhib, the question of someone who thinks the matter far-fetched and gives it the lie. The vocabulary shifts from commentary to commentary, but none of them reads the asking as innocent.",
            "bn": "বাকিরাও নিজ নিজ ভাষায় উদ্দেশ্যটা বলে দেন। কুরতুবী বলেন, তারা কথাটা বলত ইসতিহযা বা বিদ্রূপ করে, আর কিয়ামত নিয়ে সন্দেহ থেকে। বাগাভী অস্বীকারের পাশে বিদ্রূপকে রাখেন। সা'দী বলেন, তারা প্রশ্ন করে সন্দেহ আর অস্বীকারের জায়গা থেকে, মুসতাবইদীন হয়ে, অর্থাৎ ব্যাপারটাকে বহু দূরের ভেবে। মুয়াসসার একে বলে সুআল ইসতিবআদ ওয়া তাকযীব: এমন লোকের প্রশ্ন, যে বিষয়টাকে অসম্ভব মনে করে আর মিথ্যা বলে উড়িয়ে দেয়। শব্দ এক তাফসীর থেকে আরেক তাফসীরে বদলায়। কিন্তু কেউই প্রশ্নটাকে নিরীহ হিসেবে পড়েন না।"
          },
          {
            "en": "Taken together, these words fall into two groups. Some describe the heart: doubt, and the sense that the Day is too remote to be real. Others describe the tongue: mockery and obstinacy. The verse holds both. A person can doubt quietly, and a person can mock loudly, and the same four words serve either purpose. That is why the commentators read the manner rather than the grammar. Nothing in the bare wording betrays the scorn; the setting of 51:10 and 51:11 does.",
            "bn": "শব্দগুলো পাশাপাশি রাখলে দুই ভাগে পড়ে। কিছু শব্দ অন্তরের অবস্থা বলে: সন্দেহ, আর এই বোধ যে দিনটা এত দূরের যে সত্যি হতে পারে না। কিছু শব্দ জিভের কাজ বলে: বিদ্রূপ আর হঠকারিতা। আয়াত দুটোকেই ধারণ করে। কেউ মনে মনে চুপচাপ সন্দেহ করতে পারে, কেউ গলা চড়িয়ে ঠাট্টা করতে পারে, আর ওই চারটি শব্দ দুজনেরই কাজে আসে। এজন্যই তাফসীরকারেরা ব্যাকরণ নয়, ভঙ্গিটা পড়েন। খালি শব্দে তাচ্ছিল্য ধরা পড়ে না। ধরা পড়ে ৫১:১০ ও ৫১:১১ আয়াতের প্রেক্ষাপটে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Day Is Called",
          "bn": "দিনটির নাম ও তার অর্থ"
        },
        "p": [
          {
            "en": "The commentators also gloss yawm ad-din, and their glosses show what the askers were dismissing. At-Tabari gives the fullest: the Day of requital and reckoning, the Day on which Allah yadinu the servants for their deeds, that is, requites them. His verb comes from the same root as din, so his gloss explains the name by the act it names. Al-Muyassar has the Day of reckoning and recompense, al-hisab wal-jaza'. Al-Qurtubi keeps to the Day of reckoning alone.",
            "bn": "তাফসীরকারেরা ইয়াওমুদ্দীন শব্দেরও ব্যাখ্যা দেন, আর সেই ব্যাখ্যা দেখায় প্রশ্নকারীরা কী জিনিস উড়িয়ে দিচ্ছিল। তাবারীর ব্যাখ্যা সবচেয়ে পূর্ণ: প্রতিদান ও হিসাবের দিন, যে দিনে আল্লাহ বান্দাদের তাদের আমলের প্রতিদান দেবেন। তিনি এখানে ইয়াদীনু ক্রিয়া ব্যবহার করেন, যা দীন শব্দেরই ধাতু থেকে এসেছে। ফলে নামটির ব্যাখ্যা তিনি দেন সেই কাজ দিয়ে, যার নামে দিনটির নাম। মুয়াসসার বলে, হিসাব ও প্রতিদানের দিন, আল-হিসাব ওয়াল-জাযা। কুরতুবী শুধু হিসাবের দিন বলেই থামেন।"
          },
          {
            "en": "Al-Baghawi glosses it as the Day of Recompense, yawm al-jaza', and then names it plainly: meaning the Day of Resurrection. As-Sa'di moves further from the wording and paraphrases the question as when will they be raised, which places the doubt at the resurrection itself. Ibn Zayd's description in at-Tabari keeps both sides: those who denied that they would be requited, or raised. Between them the glosses cover three things, the raising, the reckoning and the requital, and the askers doubted all three.",
            "bn": "বাগাভী একে বলেন প্রতিদানের দিন, ইয়াওমুল জাযা, তারপর খোলাখুলি নাম দেন: অর্থাৎ কিয়ামতের দিন। সা'দী শব্দ থেকে আরেকটু সরে প্রশ্নটার মর্ম বলেন এভাবে: তাদের কবে ওঠানো হবে। এতে সন্দেহটা গিয়ে বসে পুনরুত্থানের ওপরেই। তাবারীতে ইবন যায়দের বর্ণনা দুটো দিকই ধরে রাখে: যারা অস্বীকার করত যে তাদের প্রতিদান দেওয়া হবে, কিংবা আবার ওঠানো হবে। সব মিলিয়ে ব্যাখ্যাগুলো তিনটি জিনিস জুড়ে আছে: পুনরুত্থান, হিসাব আর প্রতিদান। প্রশ্নকারীরা তিনটিতেই সন্দেহ করত।"
          },
          {
            "en": "This shapes how the verse is heard. The askers were not curious about a date in the abstract. The day they named is, by its own name, a day of accounts. To ask when it comes while doubting that it will come at all is to ask when deeds will be weighed while acting as though they never will be. The irony sits in the phrase itself: they speak the word din, and the word they speak is the answer to their question.",
            "bn": "আয়াতটা কোন সুরে শুনতে হবে, এটাই তা ঠিক করে দেয়। প্রশ্নকারীদের কৌতূহল কোনো বিমূর্ত তারিখ নিয়ে ছিল না। যে দিনের নাম তারা নিচ্ছে, নামেই তা হিসাবনিকাশের দিন। দিনটা আদৌ আসবে কি না সন্দেহ করতে করতে কবে আসবে জিজ্ঞেস করা মানে জানতে চাওয়া, আমল কবে মাপা হবে, অথচ চলাফেরা এমন যেন কখনো মাপা হবে না। পরিহাসটা শব্দের ভেতরেই। তারা মুখে দীন শব্দ উচ্চারণ করছে, আর ওই শব্দটাই তাদের প্রশ্নের জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "When That Means Whether",
          "bn": "কবে মানে আদৌ কি"
        },
        "p": [
          {
            "en": "At-Tabari records, through Ibn Abi Najih, Mujahid's gloss on the verse: they say, when is the Day of Judgement, or, will the Day of Judgement come about? The second half turns the question inside out. On the surface the askers want a time. Underneath, according to this report, they doubt there is any such time at all. The when is a thin cover for a whether, and in their own minds the whether has already been settled against the Day.",
            "bn": "তাবারী ইবন আবী নাজীহের সূত্রে এ আয়াতের ব্যাখ্যায় মুজাহিদের কথা উদ্ধৃত করেন: তারা বলে, বিচারের দিন কবে, কিংবা, বিচারের দিন কি আদৌ হবে? দ্বিতীয় অংশটা প্রশ্নটাকে উল্টে দেয়। ওপরে ওপরে প্রশ্নকারীরা সময় জানতে চায়। এই বর্ণনা অনুযায়ী ভেতরে তারা সন্দেহ করে, এমন কোনো সময় আদৌ আছে কি না। কবে কথাটা আদৌ-র ওপর পাতলা একটা আবরণ। আর তাদের মনে আদৌ-র প্রশ্নটা আগেই মীমাংসা হয়ে গেছে, দিনটার বিপক্ষে।"
          },
          {
            "en": "This fits what the other commentators say. Istib'ad, the word used by al-Muyassar, Ibn Kathir and as-Sa'di, describes counting something far off and unlikely. Someone who counts the Day remote asks when it will come not to make ready but to underline how distant it seems. The question becomes a way of pushing the Day away while appearing to look towards it. That posture sits with the guessing for which 51:10 names these people, and at-Tabari, as noted, makes them the same people.",
            "bn": "অন্য তাফসীরকারেরা যা বলেন, এর সঙ্গে তা মিলে যায়। মুয়াসসার, ইবন কাসীর ও সা'দী যে ইসতিবআদ শব্দটি ব্যবহার করেন, তার মানে কোনো কিছুকে দূরের আর অসম্ভাব্য ধরে নেওয়া। যে দিনটাকে বহু দূরের মনে করে, সে কবে আসবে জিজ্ঞেস করে প্রস্তুতি নিতে নয়, বরং দিনটা কত দূরে তা জোর দিয়ে দেখাতে। প্রশ্নটা হয়ে দাঁড়ায় দিনটার দিকে তাকানোর ভান করে তাকে দূরে ঠেলে দেওয়ার উপায়। এই ভঙ্গি মিলে যায় সেই আন্দাজবাজির সঙ্গে, যার জন্য ৫১:১০ আয়াত তাদের নাম দিয়েছে। আর আগেই বলা হয়েছে, তাবারী দুই দলকে একই লোক বলে চিহ্নিত করেন।"
          },
          {
            "en": "Read against 51:6, the exchange is almost a dialogue. The surah states that the recompense is waqi', bound to happen. The kharrasun answer with when, and, in Mujahid's gloss, with whether. The Qur'an does not supply a date in reply. It had already supplied the certainty, and the question about timing does nothing to unsettle it. What the askers wanted was room to doubt, and the surah's opening oath had left them none.",
            "bn": "৫১:৬ আয়াতের পাশে রেখে পড়লে কথোপকথনের মতো লাগে। সূরা বলছে, প্রতিফল ওয়াকি, অর্থাৎ ঘটবেই। খাররাসূনরা জবাব দেয় কবে দিয়ে, আর মুজাহিদের ব্যাখ্যায়, আদৌ কি দিয়ে। জবাবে কুরআন কোনো তারিখ দেয় না। নিশ্চয়তা সে আগেই দিয়ে রেখেছে। সময় নিয়ে প্রশ্ন সেই নিশ্চয়তাকে একটুও নড়াতে পারে না। প্রশ্নকারীরা চাইছিল সন্দেহ করার মতো একটু জায়গা। সূরার শুরুর শপথ সেটুকুও রাখেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Between Question and Reply",
          "bn": "প্রশ্ন আর জবাবের মাঝে"
        },
        "p": [
          {
            "en": "As-Sa'di closes his short note on the verse with a sentence that looks ahead: so do not ask about their state and the evil of where they end up. He does not describe that end; he leaves it to the next verse. Verse 51:13 gives the reply, a day on which they will be tried upon the Fire, and this article leaves that verse to be read on its own. It is enough to notice that a question about when is met with a description of what.",
            "bn": "সা'দী এ আয়াতের ছোট্ট ব্যাখ্যা শেষ করেন সামনের দিকে ইঙ্গিত করা এক বাক্যে: তাদের অবস্থা আর তাদের পরিণতির মন্দ দিক নিয়ে আর জিজ্ঞেস করো না। সেই পরিণতির বর্ণনা তিনি দেন না, পরের আয়াতের হাতে ছেড়ে দেন। ৫১:১৩ আয়াত জবাব দেয়: সেদিন তাদের আগুনের ওপর পরীক্ষা করা হবে। সে আয়াত নিজের জায়গায় পড়ার জন্য রইল। এখানে শুধু এটুকু খেয়াল করার মতো: কবে-র প্রশ্নের জবাব আসে কী-র বর্ণনা দিয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an points to the turn that comes after. Following the mention of the disbelievers, it says, several verses describe the qualities of the righteous and the pleasant consequences of their righteousness. In 51:15 to 51:18 those people are among gardens and springs; before that they slept little of the night and sought forgiveness in the hours before dawn. On hadith, none of the commentaries consulted for this verse attaches a narration to it, so this article quotes none.",
            "bn": "এরপর যে মোড় আসে, মাআরিফুল কুরআন সেদিকে দৃষ্টি দেয়। কাফিরদের কথা বলার পর, তার ভাষায়, কয়েকটি আয়াত নেককারদের গুণাবলি আর তাদের নেকির সুন্দর পরিণতির কথা বলে। ৫১:১৫ থেকে ৫১:১৮ আয়াতে সেই মানুষেরা আছেন বাগান আর ঝর্ণার মাঝে। দুনিয়ায় তাঁরা রাতে অল্পই ঘুমাতেন, আর ভোরের আগের প্রহরে ইস্তিগফার করতেন। হাদিসের কথা বললে, এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো বর্ণনা যুক্ত করেনি। তাই এ লেখায় কোনো হাদিস উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Portrait, Not a Label",
          "bn": "ছবি আঁকা, তকমা দেওয়া নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a group the surah calls the kharrasun, who met the news of the Day with doubt and mockery, and whom al-Baghawi and Ma'arif al-Qur'an place among those who opposed the Prophet ﷺ in his lifetime. It licenses nothing against any living person or community. It gives nobody the right to label a neighbour, a relative or a whole people as these mockers, and it is no instrument for a reader's own contempt.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা পাঠে আছে: সূরা যাদের খাররাসূন বলেছে, যারা সেই দিনের খবরের জবাব দিয়েছিল সন্দেহ আর ঠাট্টা দিয়ে। বাগাভী ও মাআরিফুল কুরআন তাদের গণ্য করেন নবী ﷺ-এর জীবদ্দশায় তাঁর বিরোধিতাকারীদের মধ্যে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা গোটা কোনো জাতিকে এই বিদ্রূপকারীদের দলে ফেলার অধিকার এটি কাউকে দেয় না। পাঠকের নিজের তাচ্ছিল্য প্রকাশের হাতিয়ারও এ আয়াত নয়।"
          },
          {
            "en": "Nor does the verse condemn questions about the Last Day as such. Ibn Kathir's word only puts the fault in the motive: they say it only out of denial, obstinacy, doubt and treating it as remote. A believer who wonders about the Day out of fear or longing is not the subject here. What the verse exposes is narrower and more searching: a question used as a shield, asked so that the answer will never have to be lived by.",
            "bn": "শেষ দিবস নিয়ে প্রশ্ন করাকেও এ আয়াত সাধারণভাবে দোষী করে না। ইবন কাসীরের 'কেবল' শব্দটি দোষ রাখে উদ্দেশ্যের ঘাড়ে: তারা এ কথা বলে কেবল অস্বীকার, হঠকারিতা, সন্দেহ আর দিনটিকে দূরের ভাবা থেকে। যে মুমিন ভয়ে বা আকুলতায় সেই দিনের কথা ভাবেন, তিনি এখানে আলোচ্য নন। আয়াত যা ধরিয়ে দেয়, তার পরিসর আরও ছোট, কিন্তু খোঁচাটা আরও গভীরে: প্রশ্নকে ঢাল বানানো, যাতে জবাব মেনে কখনো জীবন চালাতে না হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning the Question Inward",
          "bn": "নিজের কাছে ফেরানো প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse is short enough to carry about, and its value for a reader lies in the mirror it holds up. The askers had the right words in their mouths. They even called the Day by its true name, the Day of din. What they lacked was any intention to be ready for it. Knowing the name of the Day, and talking about it, can sit alongside complete neglect of what it requires.",
            "bn": "আয়াতটি এত ছোট যে সহজেই মনে রাখা যায়। পাঠকের কাছে এর মূল্য সেই আয়নায়, যা সে সামনে তুলে ধরে। প্রশ্নকারীদের মুখে ঠিক শব্দই ছিল। দিনটাকে তারা তার আসল নামেই ডেকেছিল, দীনের দিন। তাদের যা ছিল না, তা হলো সেই দিনের জন্য তৈরি হওয়ার কোনো ইচ্ছা। দিনটার নাম জানা, তা নিয়ে কথা বলা, আর সেই দিন যা দাবি করে তা পুরোপুরি অবহেলা করা, এগুলো একসঙ্গেই চলতে পারে।"
          },
          {
            "en": "So the useful question is not when but how. When the Day is mentioned in a lecture, a recitation or a funeral, what does the reminder do to me? If it sends a person back to prayer, to repaying a debt, to mending a wrong, then the question has been asked in the right spirit. If it produces only talk about signs and dates, it has drifted towards the posture this verse describes. The surah answers when with what, and a reader can do the same.",
            "bn": "তাই কাজের প্রশ্নটা কবে নয়, কীভাবে। কোনো বয়ানে, তিলাওয়াতে বা জানাযায় যখন সেই দিনের কথা ওঠে, নসিহতটা আমার ভেতরে কী করে? যদি তা মানুষকে নামাজে ফেরায়, ঋণ শোধ করতে তাড়া দেয়, কোনো অন্যায় শুধরে নিতে বলে, তবে প্রশ্নটা ঠিক মন নিয়েই করা হয়েছে। আর যদি তা শুধু আলামত আর তারিখ নিয়ে আলাপ জন্ম দেয়, তবে তা সরে গেছে সেই ভঙ্গির দিকে, যার বর্ণনা এ আয়াতে আছে। সূরা কবে-র জবাব দেয় কী দিয়ে। পাঠকও তা-ই করতে পারেন।"
          },
          {
            "en": "The righteous described a few verses later are not shown asking about the date at all. They are shown at night, sleeping little, and at dawn, seeking forgiveness. Whatever they believed about the timing of the Day, it reached their nights before it reached their tongues. That is the quiet contrast the passage sets up, and it leaves every reader with a choice between the two ways of holding the same knowledge.",
            "bn": "কয়েক আয়াত পরে যে নেককারদের বর্ণনা আসে, তাঁদের তারিখ নিয়ে কোনো প্রশ্ন করতে দেখা যায় না। তাঁদের দেখা যায় রাতে, অল্প ঘুমিয়ে, আর ভোরে, ইস্তিগফার করতে। সেই দিনের সময় নিয়ে তাঁদের বিশ্বাস যা-ই হোক, তা তাঁদের জিভে পৌঁছানোর আগে পৌঁছে গিয়েছিল তাঁদের রাতগুলোতে। অংশটি এভাবেই নিঃশব্দে দুই দলকে মুখোমুখি দাঁড় করায়। একই জ্ঞান দুইভাবে ধরে রাখা যায়, আর কোনটা বেছে নেবেন, সে ভার প্রত্যেক পাঠকের।"
          }
        ]
      }
    ]
  },
  "51:13": {
    "sections": [
      {
        "h": {
          "en": "No Year, No Hour, a Scene",
          "bn": "সাল নেই, ক্ষণ নেই, শুধু দৃশ্য"
        },
        "p": [
          {
            "en": "Yawma hum 'ala n-nari yuftanun: the Day they are tried upon the Fire. In Arabic the verse is five words, and it follows straight on from the question of 51:12, when is the Day of Recompense? It gives no year and no hour. It names the Day by what happens to the askers on it. Al-Muyassar, reading 51:13 and 51:14 together, puts the link in two phrases: the Day of recompense, the Day they are punished by burning with the Fire.",
            "bn": "ইয়াওমা হুম আলান নারি ইউফতানূন: যেদিন তাদের আগুনের উপর পরীক্ষা করা হবে। আরবিতে আয়াতটি পাঁচটি শব্দের, আর তা আসে ৫১:১২ আয়াতের প্রশ্নের ঠিক পরেই: প্রতিফল দিবস কবে? এখানে কোনো বছর নেই, কোনো ক্ষণও নেই। দিনটাকে চেনানো হয়েছে সেদিন প্রশ্নকারীদের কী হবে তা দিয়ে। মুয়াসসার ৫১:১৩ ও ৫১:১৪ একসঙ্গে পড়ে, আর দুটি বাক্যাংশে যোগসূত্রটা ধরিয়ে দেয়: প্রতিফলের দিন, যেদিন আগুনে পুড়িয়ে তাদের শাস্তি দেওয়া হবে।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi draw the same link through the grammar, supplying a phrase the verse leaves unsaid: this recompense will be on the Day they are upon the Fire. The question treated the Day as a matter of timing; the answer treats it as a matter of condition, and the condition belongs to those who asked. This article follows the commentators through the key verb, yuftanun, through the small preposition 'ala, and through the ending of the first word, and then asks what a reader is meant to carry away.",
            "bn": "বাগাভী ও কুরতুবী একই যোগসূত্র টানেন ব্যাকরণের পথে। আয়াতে যে কথাটা উহ্য, তাঁরা তা জুড়ে দেন: এই প্রতিফল হবে সেদিন, যেদিন তারা আগুনের উপর থাকবে। প্রশ্নটা দিনটাকে দেখেছিল সময়ের হিসাব হিসেবে। জবাব দেখায় অবস্থা, আর সে অবস্থা প্রশ্নকারীদেরই। এ লেখা তাফসীরকারদের সঙ্গে আয়াতের মূল ক্রিয়া ইউফতানূন, ছোট্ট অব্যয় 'আলা' আর প্রথম শব্দের শেষ স্বরচিহ্ন পেরিয়ে যাবে। তারপর দেখবে, পাঠকের হাতে আয়াতটি কী রেখে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Gold Laid Upon the Coals",
          "bn": "জ্বলন্ত কয়লায় রাখা সোনা"
        },
        "p": [
          {
            "en": "Yuftanun comes from fitna, and the commentators who explain it reach again and again for the same picture: gold in the fire. At-Tabari records Mujahid's gloss, through Ibn Abi Najih: as gold is tried in the fire. He records 'Ikrima saying they are punished in the Fire, burnt in it, and adding, do you not see that when gold is thrown into the fire it is said futina? Ad-Dahhak, in another of his reports, says they are cooked, as gold is tried by fire.",
            "bn": "ইউফতানূন এসেছে ফিতনা থেকে। যাঁরা শব্দটির ব্যাখ্যা দিয়েছেন, তাঁরা বারবার একই ছবির কাছে ফেরেন: আগুনে সোনা। তাবারী ইবন আবী নাজীহের সূত্রে মুজাহিদের ব্যাখ্যা আনেন: যেভাবে সোনাকে আগুনে পরীক্ষা করা হয়। ইকরিমার কথাও তিনি আনেন: তাদের আগুনে শাস্তি দেওয়া হবে, তাতে পোড়ানো হবে। সঙ্গে ইকরিমা যোগ করেন, দেখো না, সোনা আগুনে ফেলা হলে বলা হয় 'ফুতিনা'? তাবারীর আরেক বর্ণনায় দাহহাক বলেন, তাদের রান্না করা হবে, যেভাবে আগুনে সোনা পরীক্ষা করা হয়।"
          },
          {
            "en": "Other reports keep the burning without the image. At-Tabari has Mujahid, through Mansur, saying yundajun bi-n-nar, they are cooked through by the Fire, and by another chain simply yuhraqun, they are burnt. The same plain word comes from 'Ikrima through Sufyan, from Sufyan himself, and from Ibn Zayd. From Ibn 'Abbas he records, by one chain, a single word: yu'adhdhabun, they are punished.",
            "bn": "কিছু বর্ণনায় ছবিটা নেই, শুধু পোড়ানোর কথা আছে। তাবারী মানসূরের সূত্রে মুজাহিদের কথা আনেন: ইউনদাজূনা বিন নার, আগুনে তাদের পুরোপুরি পাকানো হবে। আরেক সূত্রে মুজাহিদ সোজা বলেন: ইউহরাকূন, তাদের পোড়ানো হবে। এই সাদামাটা শব্দটাই এসেছে সুফইয়ানের সূত্রে ইকরিমা থেকে, সুফইয়ানের নিজের কাছ থেকে এবং ইবন যায়দ থেকে। আর ইবন আব্বাস (রাঃ) থেকে একটি সূত্রে তাবারী আনেন মাত্র একটি শব্দ: ইউআযযাবূন, তাদের শাস্তি দেওয়া হবে।"
          },
          {
            "en": "Ibn Kathir sorts the early authorities into two lists. Ibn 'Abbas, Mujahid, al-Hasan and several others said yuftanun means they are punished, and Mujahid added, as gold is tried upon the fire. Another group, Mujahid again, 'Ikrima, Ibrahim an-Nakha'i, Zayd ibn Aslam and Sufyan ath-Thawri, said it means they are burnt. Mujahid stands on both lists, and both describe the punishment of the Fire; they differ only in how plainly to name it.",
            "bn": "ইবন কাসীর প্রাচীন আলেমদের দুটি তালিকায় সাজান। ইবন আব্বাস (রাঃ), মুজাহিদ, হাসান ও আরও কয়েকজন বলেছেন, ইউফতানূন মানে তাদের শাস্তি দেওয়া হবে। মুজাহিদ যোগ করেছেন: যেভাবে সোনাকে আগুনের উপর পরীক্ষা করা হয়। আরেক দলে আছেন আবারও মুজাহিদ, সঙ্গে ইকরিমা, ইবরাহীম নাখঈ, যায়দ ইবন আসলাম ও সুফইয়ান সাওরী। তাঁদের মতে এর অর্থ, তাদের পোড়ানো হবে। মুজাহিদের নাম দুই তালিকাতেই আছে। দুটোই আগুনের শাস্তির কথা বলে, তফাত কেবল কতটা খোলাখুলি তা বলা হচ্ছে তাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Testing at the Root",
          "bn": "শব্দের গোড়ায় যাচাই"
        },
        "p": [
          {
            "en": "At-Tabari sets out the disagreement and then states his choice. The more correct of the two views, he says, is that of those who said they are punished by burning, because the root sense of fitna is ikhtibar, testing. Arabic says fatantu adh-dhahaba bi-n-nar, I tried the gold with fire, when it is heated in order to know its quality. So in this verse, he concludes, they are burnt by the Fire as gold is burnt by it.",
            "bn": "মতভেদটা তুলে ধরার পর তাবারী নিজের পছন্দ জানান। তাঁর মতে দুই মতের মধ্যে বেশি সঠিক তাঁদের কথা, যাঁরা বলেছেন: আগুনে পুড়িয়ে তাদের শাস্তি দেওয়া হবে। কারণ ফিতনার মূল অর্থ ইখতিবার, পরীক্ষা। আরবিতে বলা হয় ফাতানতুয যাহাবা বিন নার, আমি আগুনে সোনা পরীক্ষা করলাম, যখন মান জানার জন্য সোনাটা আগুনে তাপ দেওয়া হয়। তাই তাবারীর সিদ্ধান্ত, এ আয়াতেও তাদের আগুনে পোড়ানো হবে, যেমন সোনা আগুনে পোড়ে।"
          },
          {
            "en": "Al-Qurtubi reasons the same way in fewer words: yuftanun means yuhraqun, they are burnt, from the saying fatantu adh-dhahab, I burnt the gold to test it, and the root of fitna is testing. He also relays Ibn 'Abbas: yuftanun, they are punished. Then he cites a line of verse in which a poet calls every servant of Allah in the hollow of Makka oppressed, overpowered and maftun, the participle of the same verb set beside words for oppression.",
            "bn": "কুরতুবী একই যুক্তি দেন আরও অল্প কথায়। ইউফতানূন মানে ইউহরাকূন, তাদের পোড়ানো হবে। কথাটা এসেছে আরবদের এই উক্তি থেকে: ফাতানতুয যাহাব, যাচাই করতে সোনা পুড়িয়েছি। আর ফিতনার মূল অর্থ পরীক্ষা। তিনি ইবন আব্বাস (রাঃ)-এর কথাও আনেন: ইউফতানূন মানে তাদের শাস্তি দেওয়া হবে। তারপর এক কবির পঙক্তি উদ্ধৃত করেন, যেখানে মক্কার উপত্যকায় আল্লাহর প্রত্যেক বান্দাকে বলা হয়েছে নিপীড়িত, পরাভূত ও মাফতূন। শব্দটা একই ক্রিয়া থেকে, আর বসেছে নিপীড়নের শব্দগুলোর পাশে।"
          },
          {
            "en": "Al-Baghawi joins both glosses: they are punished and burnt by it, as gold is tried by fire. In all of these texts the gold is the bridge between the word's everyday sense, putting something to the test, and its sense in this verse. The askers had held the Day up to their doubt. In the verse, it is they who are on the fire.",
            "bn": "বাগাভী দুটো ব্যাখ্যাই একসঙ্গে আনেন: তাদের শাস্তি দেওয়া হবে, আগুনে পোড়ানো হবে, যেভাবে আগুনে সোনা পরীক্ষা করা হয়। এসব লেখায় সোনার ছবিটাই সেতু। এক পাশে শব্দের রোজকার অর্থ, কোনো কিছু যাচাই করা। অন্য পাশে এ আয়াতে তার অর্থ। প্রশ্নকারীরা দিনটাকে মেপেছিল নিজেদের সন্দেহের দাঁড়িপাল্লায়। আয়াতে আগুনের উপর আছে তারাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Upon the Fire, or By It",
          "bn": "আগুনের উপর, নাকি আগুন দিয়ে"
        },
        "p": [
          {
            "en": "The small word 'ala, upon, also drew comment. At-Tabari glosses the verse by keeping it: on the Day they are upon the fire of Jahannam, tried. Al-Baghawi records, under the words it is said, that 'ala here carries the sense of bi, so the phrase means by the Fire. On that reading the preposition names the instrument of the punishment rather than its place. Neither reading changes what the verse reports; they differ on whether 'ala pictures a position or a means.",
            "bn": "ছোট্ট শব্দ 'আলা', মানে উপরে, তা নিয়েও কথা হয়েছে। তাবারী শব্দটা রেখেই ব্যাখ্যা দেন: যেদিন তারা জাহান্নামের আগুনের উপর থাকবে, তাদের পরীক্ষা করা হবে। বাগাভী 'বলা হয়' বলে একটি মত আনেন: এখানে 'আলা' এসেছে 'বি'-এর অর্থে, তাই অর্থ দাঁড়ায় আগুন দিয়ে। এ পড়ায় অব্যয়টি শাস্তির জায়গা নয়, শাস্তির উপকরণ বোঝায়। কোনো পড়াই আয়াতের খবর বদলায় না। তফাত শুধু এখানে: 'আলা' কি একটা অবস্থান দেখাচ্ছে, নাকি একটা মাধ্যম?"
          },
          {
            "en": "The early reports themselves move between prepositions as they reach for the gold. In Ibn Kathir's wording Mujahid says as gold is tried 'ala n-nar, upon the fire. In at-Tabari's chain through Ibn Abi Najih he says fi n-nar, in the fire. Ad-Dahhak says bi-n-nar, by the fire, and 'Ikrima says they are punished fi n-nar. The shift does not seem to weigh with them: each uses the preposition that suits the picture, and the picture stays the same.",
            "bn": "সোনার ছবি ধরতে গিয়ে প্রাচীন বর্ণনাগুলো নিজেরাই এক অব্যয় থেকে আরেক অব্যয়ে সরে যায়। ইবন কাসীরের ভাষ্যে মুজাহিদ বলেন, যেভাবে সোনাকে আলান নার, আগুনের উপর পরীক্ষা করা হয়। তাবারীতে ইবন আবী নাজীহের সূত্রে তিনিই বলেন ফিন নার, আগুনের ভেতরে। দাহহাক বলেন বিন নার, আগুন দিয়ে। আর ইকরিমা বলেন, তাদের ফিন নার শাস্তি দেওয়া হবে। এই অদলবদল তাঁদের কাছে বড় ব্যাপার বলে মনে হয় না। যিনি যে অব্যয় ছবির সঙ্গে মানানসই পেয়েছেন, সেটাই নিয়েছেন। ছবিটা থেকেছে একই।"
          }
        ]
      },
      {
        "h": {
          "en": "Belied, or Asked at the Brink",
          "bn": "মিথ্যার দায়, নাকি কিনারায় প্রশ্ন"
        },
        "p": [
          {
            "en": "Not every reading takes yuftanun as burning. At-Tabari opens a second group with the words, others said: rather, it means that they yukadhdhabun, a verb from the root of lying. The only report he gives for it is ad-Dahhak's, the same report that says they are cooked, which goes on: it is also said that yuftanun means yukadhdhabun; all of this is said. Nothing more is explained, and the doubled verb in his wording can be heard as being given the lie or as giving it.",
            "bn": "সব ব্যাখ্যা ইউফতানূনকে পোড়ানো অর্থে নেয়নি। তাবারী আরেকটি দলের কথা শুরু করেন এভাবে: অন্যরা বলেছেন, বরং এর অর্থ তারা ইউকাযযাবূন। ক্রিয়াটি মিথ্যা শব্দের ধাতু থেকে। এ মতের পক্ষে তিনি একটিমাত্র বর্ণনা দেন, দাহহাকের। এটা সেই বর্ণনাই, যেখানে আছে 'তাদের রান্না করা হবে', আর তা এগিয়ে বলে: এ-ও বলা হয় যে ইউফতানূন মানে ইউকাযযাবূন, এসবই বলা হয়। এর বেশি ব্যাখ্যা নেই। তাঁর লেখার দ্বিত্বযুক্ত ক্রিয়াটি দুভাবে শোনা যায়: তাদের মিথ্যাবাদী সাব্যস্ত করা হবে, কিংবা তারাই মিথ্যা সাব্যস্ত করবে।"
          },
          {
            "en": "At-Tabari also records a report from Ibn 'Abbas, by a chain different from the chain that gave they are punished, which reads 51:12 and 51:13 together. Their fitna, it says, is that they asked about the Day of Din while they were held standing at the Fire, and it quotes 51:14: taste your fitna, this is what you sought to hasten. When they were made to stand, they said, in the words of 37:20, woe to us, this is the Day of Recompense; and Allah said, in 37:21, this is the Day of Decision which you used to deny.",
            "bn": "তাবারী ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনাও আনেন। এর সূত্র 'তাদের শাস্তি দেওয়া হবে' বর্ণনার সূত্র থেকে আলাদা, আর এটি ৫১:১২ ও ৫১:১৩ একসঙ্গে পড়ে। বর্ণনায় আছে: তাদের ফিতনা হলো, তারা প্রতিফল দিবস নিয়ে প্রশ্ন করেছিল এমন অবস্থায়, যখন তাদের আগুনের সামনে দাঁড় করিয়ে রাখা হয়েছে। এরপর তাতে ৫১:১৪ উদ্ধৃত হয়েছে: তোমাদের ফিতনার স্বাদ নাও, এটাই তা, যা নিয়ে তোমরা তাড়াহুড়া করতে। দাঁড় করানোর পর তারা বলল, ৩৭:২০ আয়াতের ভাষায়: হায় আমাদের দুর্ভোগ, এ তো প্রতিফল দিবস! আর আল্লাহ বললেন, ৩৭:২১ আয়াতে: এটাই ফয়সালার দিন, যাকে তোমরা মিথ্যা বলতে।"
          },
          {
            "en": "At-Tabari lists that report among those for punishment, though its wording ties the fitna to their asking. So three explanations stand: punished and burnt, as gold is tried, held by most and chosen by at-Tabari; given the lie, relayed by ad-Dahhak as also said; and the asking at the Fire, from Ibn 'Abbas by this second chain. Beyond at-Tabari's stated choice, this article settles nothing between them.",
            "bn": "তাবারী বর্ণনাটি রেখেছেন শাস্তির পক্ষের বর্ণনাগুলোর মধ্যেই, যদিও এর ভাষা ফিতনাকে জুড়ে দেয় তাদের প্রশ্নের সঙ্গে। ফলে তিনটি ব্যাখ্যা দাঁড়িয়ে থাকে। প্রথমটি শাস্তি ও দহন, যেভাবে সোনা পরীক্ষা করা হয়; এটি অধিকাংশের মত, তাবারীরও পছন্দ। দ্বিতীয়টি মিথ্যাবাদী সাব্যস্ত হওয়া, যা দাহহাক 'এ-ও বলা হয়' বলে এনেছেন। তৃতীয়টি আগুনের সামনে প্রশ্ন, ইবন আব্বাস (রাঃ) থেকে এই দ্বিতীয় সূত্রে। তাবারীর ঘোষিত পছন্দের বাইরে এ লেখা কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Yawma Takes a Fatha",
          "bn": "ইয়াওমা শব্দে যবর কেন"
        },
        "p": [
          {
            "en": "Grammarians asked why yawma, the verse's first word, ends in a fatha. At-Tabari reports that some Basran grammarians took it as an adverb of time: the question meant when is the Day of Din, and the answer came, on the Day they are tried upon the Fire, because that Day is long, with the reckoning in it and their trial upon the Fire. Some Kufan grammarians said a day joined to a clause may take this ending, and that yawmu would also have been possible, though no reciter read it so.",
            "bn": "আয়াতের প্রথম শব্দ ইয়াওমা কেন যবর নিয়ে শেষ হয়েছে, ব্যাকরণবিদেরা সে প্রশ্নও তুলেছেন। তাবারী জানান, বসরার কিছু ব্যাকরণবিদ একে সময় বোঝানো জরফ ধরেছেন। প্রশ্নের অর্থ ছিল, প্রতিফল দিবস কবে? আর জবাব এল, সেদিন, যেদিন তাদের আগুনের উপর পরীক্ষা করা হবে। কারণ সে দিন দীর্ঘ, তাতেই হিসাব, তাতেই আগুনের উপর তাদের পরীক্ষা। কূফার কিছু ব্যাকরণবিদ বলেছেন, কোনো বাক্যের সঙ্গে জোড়া 'দিন' শব্দ এই যবর নিতে পারে। পেশ দিয়ে ইয়াওমু পড়াও চলত, তবে কোনো কারী তা পড়েননি।"
          },
          {
            "en": "Another Kufan called it an incomplete annexation: the word takes the accusative while its sense is nominative, as when someone asks, when is your day? and you answer, Thursday. At-Tabari accepts this account of the ending. Al-Qurtubi supplies this recompense is on the Day, and records a view that yawma is fixed in form, its place accusative on that reading or nominative as a substitute for yawm ad-din. He quotes az-Zajjaj on the same pattern. The grammar confirms what the placement shows: 51:13 replies to 51:12.",
            "bn": "কূফার আরেকজন একে বলেছেন অসম্পূর্ণ ইযাফত: শব্দটি যবর নেয়, কিন্তু অর্থে তা পেশের জায়গায়। যেমন কেউ জিজ্ঞেস করল, তোমার দিনটা কবে? আর জবাব এল, বৃহস্পতিবার। যবরের এই ব্যাখ্যাই তাবারী গ্রহণ করেন। কুরতুবী উহ্য কথা জুড়ে পড়েন: এই প্রতিফল সেদিন। তিনি আরেকটি মতও আনেন যে ইয়াওমা রূপে অপরিবর্তনীয়। বাক্যে তার জায়গা হয় ওই উহ্য কথার সূত্রে যবরের, নয়তো ইয়াওমুদ্দীনের বদল হিসেবে পেশের। একই ধাঁচ নিয়ে তিনি যাজ্জাজের কথাও উদ্ধৃত করেন। ব্যাকরণ তা-ই নিশ্চিত করে, যা আয়াতের অবস্থান দেখায়: ৫১:১৩ হলো ৫১:১২-এর জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Punished for What They Hid",
          "bn": "ভেতরে লুকানো ময়লার শাস্তি"
        },
        "p": [
          {
            "en": "As-Sa'di gives the verse a single line and spends it on the cause: they are punished because of the filth, inward and outward, that they kept folded within themselves. His verb, intawaw 'ala, pictures something wrapped up and carried inside. On his reading, the cause of the punishment lies in what they carried within them and kept. The commentaries consulted say nothing about which particular deeds are meant, and the verse itself names only the Fire and the trial.",
            "bn": "সা'দী আয়াতটির জন্য রেখেছেন একটিমাত্র বাক্য, আর তা খরচ করেছেন কারণ বলতে: ভেতরে ও বাইরে যে নোংরামি তারা নিজেদের মধ্যে গুটিয়ে রেখেছিল, তার জন্য তাদের শাস্তি দেওয়া হবে। তাঁর ক্রিয়া ইনতাওয়াও আলা, যাতে ছবি আছে কোনো কিছু মুড়িয়ে ভেতরে বয়ে বেড়ানোর। তাঁর পড়ায় শাস্তির কারণ সেই জিনিস, যা তারা ভেতরে বয়ে বেড়িয়েছে আর আঁকড়ে রেখেছে। কোন নির্দিষ্ট আমল বোঝানো হয়েছে, দেখা তাফসীরগুলো তা বলে না। আয়াত নিজেও শুধু আগুন আর পরীক্ষার কথা বলে।"
          },
          {
            "en": "The surrounding verses fill in the picture, and this article only points to them. 51:10 and 51:11 have already named the askers al-kharrasun, those who speak by guesswork, heedless in a flood. 51:14, which al-Muyassar reads with this verse, gives the words said to them: taste your fitna, this is what you sought to hasten. Then 51:15 turns to the people of taqwa in gardens and springs, the turn Ma'arif al-Qur'an notes when it says that after the disbelievers several verses describe the righteous.",
            "bn": "আশপাশের আয়াতগুলো ছবিটা পূর্ণ করে, এ লেখা শুধু সেদিকে ইশারা করবে। ৫১:১০ ও ৫১:১১ আগেই প্রশ্নকারীদের নাম দিয়েছে আল-খাররাসূন: যারা অনুমানে কথা বলে, অজ্ঞতার প্লাবনে উদাসীন। মুয়াসসার যে ৫১:১৪ এ আয়াতের সঙ্গে মিলিয়ে পড়ে, তাতে আছে তাদের উদ্দেশে বলা কথা: তোমাদের ফিতনার স্বাদ নাও, এটাই তা, যা নিয়ে তোমরা তাড়াহুড়া করতে। তারপর ৫১:১৫ ফেরে মুত্তাকীদের দিকে, যারা জান্নাত আর ঝর্ণার মাঝে। মাআরিফুল কুরআন এই মোড়ের কথা বলে: কাফিরদের কথার পর কয়েকটি আয়াত নেককারদের বর্ণনা দেয়।"
          },
          {
            "en": "On hadith, none of the commentaries consulted for this verse attaches a narration to it, and this article quotes none. The early material is the word of Ibn 'Abbas and the early scholars after him on the meaning of yuftanun, recorded with its chains by at-Tabari and relayed more briefly by Ibn Kathir and al-Qurtubi. None of it is raised to the Prophet ﷺ, and it is read here as what it is: scholars explaining a word.",
            "bn": "হাদীসের কথা: এ আয়াতের জন্য দেখা কোনো তাফসীরই এর সঙ্গে কোনো বর্ণনা জুড়ে দেয়নি, তাই এ লেখাও কোনো হাদীস উদ্ধৃত করছে না। প্রাচীন উপাদান বলতে ইউফতানূনের অর্থ নিয়ে ইবন আব্বাস (রাঃ) ও তাঁর পরের প্রাচীন আলেমদের কথা। তাবারী সেগুলো সনদসহ সংকলন করেছেন, ইবন কাসীর ও কুরতুবী এনেছেন সংক্ষেপে। এর কোনোটিই নবী ﷺ পর্যন্ত পৌঁছায় না। এখানে তা পড়া হয়েছে আসলে যা, সেভাবেই: একটি শব্দের ব্যাখ্যায় আলেমদের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning, Not a Brand",
          "bn": "সতর্কবাণী, কারও গায়ে ছাপ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes those the passage names: people who spoke by guesswork about the Day and asked when it would come, as they did then. It reports their end and licenses nothing against any living person or community. No reader may take it as a label for a neighbour, a relative or a people today, or as a way of placing anyone on the Fire. That judgement belongs to Allah, and the verse speaks only of those He describes.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলছে শুধু তাদের কথা, যাদের এই অংশ চিহ্নিত করেছে: সেই সময়ের মানুষ, যারা দিনটা নিয়ে অনুমানে কথা বলত আর জানতে চাইত তা কবে আসবে। আয়াত তাদের পরিণতির খবর দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতি দেয় না। আজকের কোনো প্রতিবেশী, আত্মীয় বা জাতির গায়ে এটা তকমা হিসেবে লাগানো যায় না, কাউকে আগুনে বসিয়ে দেওয়ার উপায় হিসেবেও নয়। সে বিচার আল্লাহর, আর আয়াত শুধু তাদের কথাই বলে, যাদের তিনি বর্ণনা করেছেন।"
          },
          {
            "en": "What the verse does hand a reader is the image the commentators kept returning to. Gold is put into fire so that its quality becomes known. In this life a hardship can still work like that heat: what is false in a person can come to light and be turned from, while there is time for tawba. The askers met the warning with a question about its date. A reader can let the same warning do its work now, while it is still a warning.",
            "bn": "আয়াতটি পাঠকের হাতে যা তুলে দেয়, তা সেই ছবি, যার কাছে তাফসীরকারেরা বারবার ফিরেছেন। সোনা আগুনে দেওয়া হয় তার মান জানার জন্য। এ জীবনে কষ্ট এখনো সেই তাপের মতো কাজ করতে পারে। মানুষের ভেতরের মিথ্যাটা প্রকাশ পায়, আর তওবার সময় থাকতেই সেখান থেকে ফিরে আসা যায়। প্রশ্নকারীরা সতর্কবাণীর জবাব দিয়েছিল তার তারিখ জানতে চেয়ে। পাঠক সেই একই সতর্কবাণীকে এখনই কাজ করতে দিতে পারেন, যতক্ষণ তা সতর্কবাণী হয়েই আছে।"
          },
          {
            "en": "So the useful response is to examine rather than to calculate. What in my conduct would not survive being tested? Which habit, of guesswork about others or of putting off what I know is due, would I want burnt away now? The surah gives no hour. It gives the scene, then the words of 51:14, then the gardens of 51:15, and leaves each listener between them, still able to turn.",
            "bn": "তাই কাজের জবাব হিসাব কষা নয়, নিজেকে যাচাই করা। আমার আচরণের কোন অংশ পরীক্ষায় টিকবে না? অন্যদের নিয়ে অনুমানে কথা বলা, কিংবা যা পাওনা জানি তা ফেলে রাখা, এমন কোন অভ্যাস আমি এখনই পুড়িয়ে ফেলতে চাই? সূরা কোনো ক্ষণ জানায় না। জানায় দৃশ্যটা, তারপর ৫১:১৪-এর কথা, তারপর ৫১:১৫-এর বাগান। আর প্রত্যেক শ্রোতাকে রেখে যায় এ দুয়ের মাঝখানে, যখন এখনো ফেরার পথ খোলা।"
          }
        ]
      }
    ]
  },
  "51:15": {
    "sections": [
      {
        "h": {
          "en": "One Day, Two Outcomes",
          "bn": "একই দিন, দুই পরিণতি"
        },
        "p": [
          {
            "en": "Surat adh-Dhariyat reaches this verse by way of a question. In 51:12 the deniers ask, ayyana yawmu d-din: when is the Day of Recompense? The reply in 51:13 gives no date. It gives a scene instead: the Day they are tried upon the Fire. Then 51:14 adds the words spoken to them there: taste your trial; this is what you used to seek to hasten. And with nothing in between comes the verse itself: inna al-muttaqina fi jannatin wa-'uyun, the people of taqwa are in gardens and springs.",
            "bn": "সূরা আয-যারিয়াত এ আয়াতে পৌঁছায় একটা প্রশ্নের পথ ধরে। ৫১:১২ আয়াতে অস্বীকারকারীরা জানতে চায়, আইয়ানা ইয়াওমুদ দীন: প্রতিফল দিবস কবে? ৫১:১৩ আয়াতের জবাবে কোনো তারিখ নেই, আছে একটা দৃশ্য। সেদিন তাদের আগুনের উপর পরীক্ষা করা হবে। ৫১:১৪ আয়াত জানায়, সেখানে তাদের বলা হবে: তোমাদের পরীক্ষার স্বাদ নাও, এটাই সেই জিনিস যার জন্য তোমরা তাড়াহুড়া করতে। তারপর মাঝখানে আর কিছু না এনেই আসে আয়াতটি: ইন্নাল মুত্তাকীনা ফী জান্নাতিন ওয়া উয়ূন। মুত্তাকীরা থাকবে বাগান আর ঝর্ণার মাঝে।"
          },
          {
            "en": "The commentators read the turn as a deliberate pairing. Al-Qurtubi opens his note with it: having mentioned the end of the disbelievers, He mentioned the end of the believers. Ibn Kathir makes the contrast concrete. The muttaqun, he says, will on the day of their return be in gardens and springs, unlike what those wretched ones are in: torment and exemplary punishment, burning and chains. Ma'arif al-Qur'an, closing its comment on the group that begins at 51:10, says that after the mention of the disbelievers several verses describe the qualities of the righteous and the pleasant results of their righteousness.",
            "bn": "এই মোড়টাকে তাফসীরকারেরা দেখেন ভেবেচিন্তে সাজানো জোড় হিসেবে। কুরতুবী তাঁর আলোচনা শুরুই করেন এ কথায়: কাফিরদের পরিণতির কথা বলার পর আল্লাহ মুমিনদের পরিণতির কথা বললেন। ইবন কাসীর তুলনাটা চোখের সামনে এনে দেন। তাঁর ভাষায়, মুত্তাকীরা তাদের ফিরে যাওয়ার দিনে থাকবে বাগান আর ঝর্ণার মাঝে। অথচ ওই হতভাগারা থাকবে আযাব আর দৃষ্টান্তমূলক শাস্তিতে, আগুনের দহনে আর শিকলে। মাআরিফুল কুরআন ৫১:১০ থেকে শুরু হওয়া আয়াতগুচ্ছের আলোচনা শেষ করে এ কথায়: কাফিরদের প্রসঙ্গের পর বেশ কয়েকটি আয়াত নেককারদের গুণ আর তাদের নেকির সুখকর পরিণতির কথা বলে।"
          },
          {
            "en": "One caution belongs here, because the passage speaks of a condemned group. 51:10 to 51:14 describe the end of those who spoke by guesswork, sat heedless and asked when the Day would come, and the verses speak only of what they name. They license nothing against any living person or community. No reader is given the right to place a neighbour among those tried upon the Fire, nor to settle himself among the gardens. The contrast is set before each listener as a question about his own conduct, and the verses that follow make that conduct specific.",
            "bn": "এখানে একটা সতর্কতা দরকার, কারণ অংশটিতে একটি দণ্ডিত দলের কথা আছে। ৫১:১০ থেকে ৫১:১৪ আয়াত বলে তাদের পরিণতির কথা, যারা আন্দাজে কথা বলত, উদাসীন হয়ে বসে থাকত আর জিজ্ঞেস করত দিনটা কবে আসবে। আয়াতগুলো ঠিক ততটুকুই বলে, যতটুকু পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুরই অনুমতি দেয় না। প্রতিবেশীকে আগুনের উপর পরীক্ষিতদের দলে ফেলার অধিকার কোনো পাঠকের নেই, নিজেকে বাগানের বাসিন্দা ধরে নেওয়ারও নেই। তুলনাটা প্রত্যেক শ্রোতার সামনে রাখা হয়েছে তার নিজের আমল নিয়ে প্রশ্ন হিসেবে। আর সেই আমল কেমন, পরের আয়াতগুলো তা খুলে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Line, Another Setting",
          "bn": "একই বাক্য, ভিন্ন প্রেক্ষাপট"
        },
        "p": [
          {
            "en": "These five Arabic words appear, letter for letter, at 15:45, and this series already has a page on that verse. The reading of jannat as orchards, the identification of the springs and a variant vowel in 'uyun are discussed there, with the commentators on that verse, and none of it is repeated here. A sentence the Qur'an repeats is not a duplicate page, though. Its setting changes what a reader notices, and the commentators' notes on 51:15 are their own, written for this place in this surah.",
            "bn": "এই পাঁচটি আরবি শব্দ হুবহু একই অক্ষরে আছে ১৫:৪৫ আয়াতেও, আর এ সিরিজে সেই আয়াতের আলাদা পাতা আছে। জান্নাতকে ফলের বাগান অর্থে পড়া, ঝর্ণা বলতে কী বোঝায় আর উয়ূন শব্দের একটি ভিন্ন স্বরে পড়ার কথা সেখানে সেই আয়াতের তাফসীর ধরে আলোচিত হয়েছে। এখানে তার কিছুই আবার বলা হবে না। তবে কুরআন কোনো বাক্য দুবার বললে দ্বিতীয়টা নকল পাতা হয়ে যায় না। প্রেক্ষাপট বদলালে পাঠকের চোখে পড়ে অন্য জিনিস। আর ৫১:১৫ আয়াতে তাফসীরকারদের কথাগুলোও তাঁদের নিজস্ব, এ সূরার এ জায়গার জন্যই লেখা।"
          },
          {
            "en": "Two things differ between the settings. In al-Hijr the verse answered Iblis's vow and the seven gates of Hell; here it answers a question about when, and the trial of those who asked it. The second difference is what comes after. As-Sa'di opens his note on this verse by saying that Allah speaks here of the reward of the muttaqun and of their deeds, the ones that brought them to that recompense. The reward is stated first, in a single line. The deeds follow, and they take several verses.",
            "bn": "দুই প্রেক্ষাপটে পার্থক্য দুটো। সূরা আল-হিজরে আয়াতটি এসেছিল ইবলিসের কসম আর জাহান্নামের সাতটি দরজার কথার জবাবে। এখানে তা আসে 'কবে' প্রশ্নের জবাবে, আর যারা প্রশ্নটা তুলেছিল তাদের পরীক্ষার পরে। দ্বিতীয় পার্থক্য হলো পরে কী আসে। সা'দী এ আয়াতের আলোচনা শুরু করেন এ কথা বলে যে, আল্লাহ এখানে মুত্তাকীদের পুরস্কারের কথা বলছেন, সঙ্গে তাদের সেই আমলের কথাও, যা তাদের এই প্রতিদান পর্যন্ত পৌঁছে দিয়েছে। পুরস্কারের কথা আসে আগে, এক লাইনে। আমলের কথা আসে পরে, আর তা চলে কয়েক আয়াত ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Worn Within, Worn Over",
          "bn": "ভেতরের কাপড়, উপরের চাদর"
        },
        "p": [
          {
            "en": "Who are al-muttaqin? At-Tabari answers with conduct and a place: those who were mindful of Allah by obeying Him and avoiding disobedience to Him in this world. Ibn Kathir calls them the muttaqun for Allah, Mighty and Majestic, and the Muyassar says simply those who were mindful of Allah. Al-Qurtubi, setting this verse against the ones before it, names them by their faith. Having spoken of the end of the disbelievers, he says, Allah spoke of the end of the believers. His word for the people of this verse is al-mu'minin.",
            "bn": "মুত্তাকী কারা? তাবারী জবাব দেন আমল আর জায়গা দিয়ে: যারা দুনিয়ায় আল্লাহর আনুগত্য করে আর তাঁর নাফরমানি থেকে দূরে থেকে তাঁকে ভয় করেছে। ইবন কাসীর বলেন, তারা মহান ও মহিমান্বিত আল্লাহর মুত্তাকী বান্দা। মুয়াসসার শুধু বলে, যারা আল্লাহকে ভয় করেছে। কুরতুবী এ আয়াতকে আগের আয়াতগুলোর পাশে রেখে তাদের চেনান ঈমান দিয়ে। তাঁর কথায়, কাফিরদের পরিণতির কথা বলার পর আল্লাহ মুমিনদের পরিণতির কথা বললেন। এ আয়াতের মানুষদের জন্য তাঁর শব্দটি হলো আল-মু'মিনীন, মুমিনরা।"
          },
          {
            "en": "As-Sa'di offers an image instead of a definition. The muttaqun, he says, are those for whom taqwa was their shi'ar and obedience to Allah their dithar. Both are words for clothing: the shi'ar is the garment worn against the body, the dithar the one worn over it. On this reading taqwa is the layer closest to the person, unseen by others, and obedience is what covers it and shows. Each needs the other. An inner awareness with nothing over it, or an outward cover with nothing beneath, would be only half dressed.",
            "bn": "সা'দী সংজ্ঞা না দিয়ে একটা ছবি দেন। তাঁর ভাষায় মুত্তাকী তারা, তাকওয়া যাদের শি'আর আর আল্লাহর আনুগত্য যাদের দিসার। দুটোই পোশাকের নাম। শি'আর হলো গায়ের সঙ্গে লেগে থাকা ভেতরের কাপড়, দিসার তার উপরে পরা চাদর। এভাবে পড়লে তাকওয়া মানুষের সবচেয়ে কাছের স্তর, যা অন্য কেউ দেখে না। আর আনুগত্য সেটাকে ঢেকে রাখে, বাইরে থেকে দেখা যায়। একটা ছাড়া অন্যটা অসম্পূর্ণ। উপরে কিছু নেই এমন ভেতরের সচেতনতা, কিংবা নিচে কিছু নেই এমন বাইরের আবরণ, দুটোই আধখানা পোশাক।"
          },
          {
            "en": "The four glosses do not compete; they look at the same people from different sides. At-Tabari names two actions, doing and avoiding, and fixes them in this world. Al-Qurtubi names the faith from which they grow. As-Sa'di dresses the person in both layers at once. Read together, they make the title something a person can check in himself today: what he does, what he leaves, what he believes, and whether the inner garment is still there under the one that others can see.",
            "bn": "চারটি ব্যাখ্যা একে অন্যের প্রতিদ্বন্দ্বী নয়। একই মানুষদের তারা দেখে ভিন্ন ভিন্ন দিক থেকে। তাবারী দুটি কাজের নাম বলেন, করা আর বিরত থাকা, আর দুটোকেই বাঁধেন দুনিয়ার জীবনে। কুরতুবী বলেন সেই ঈমানের কথা, যেখান থেকে এসব কাজ জন্মায়। সা'দী মানুষটাকে একসঙ্গে দুই স্তরের পোশাক পরিয়ে দেন। সব মিলিয়ে পড়লে মুত্তাকী নামটা এমন কিছু হয়ে দাঁড়ায় যা আজই নিজের মধ্যে যাচাই করা যায়। আমি কী করছি, কী ছাড়ছি, কী বিশ্বাস করছি, আর অন্যরা যে পোশাক দেখে তার নিচে ভেতরের কাপড়টা এখনো আছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Gardens With No Counterpart",
          "bn": "যে বাগানের তুলনা নেই"
        },
        "p": [
          {
            "en": "Jannat is plural and indefinite. At-Tabari and al-Qurtubi both gloss it with basatin, orchards, and at-Tabari places them in the Hereafter. The Muyassar adds a single adjective, 'azima: great gardens. Ibn Kathir describes them no further in his note on this verse, and al-Baghawi gives the verse's words with no comment of his own. Most of the texts consulted here therefore leave the gardens close to how the verse itself leaves them: a plural noun, without an article, and without a list attached.",
            "bn": "জান্নাত শব্দটি বহুবচন, আর অনির্দিষ্ট। তাবারী ও কুরতুবী দুজনেই এর অর্থ করেন বাসাতীন, অর্থাৎ ফলের বাগান। তাবারী সেগুলোর স্থান বলেন আখিরাত। মুয়াসসার যোগ করে মাত্র একটি বিশেষণ, আযীমা: বিশাল বাগান। ইবন কাসীর এ আয়াতের আলোচনায় এর বেশি কিছু বর্ণনা করেন না। বাগাভী শুধু আয়াতের শব্দগুলো উল্লেখ করেন, নিজের কোনো মন্তব্য যোগ করেন না। তাই যেসব তাফসীর আনা হয়েছে তার বেশিরভাগই বাগানকে রেখে দেয় প্রায় আয়াতের মতো করেই। একটি বহুবচন বিশেষ্য, নির্দিষ্টবাচক চিহ্ন ছাড়া, সঙ্গে কোনো ফর্দ নেই।"
          },
          {
            "en": "As-Sa'di alone describes, and his description reaches past what can be described. The gardens, he says, contain every kind of tree and fruit: those that have a counterpart in this world, and those that have none, of what eyes have never looked upon the like of, what ears have not heard, and what has not occurred to the hearts of the servants. The article adds nothing to his words and quotes them as his. Half of what he lists is defined only by the absence of anything to compare it with.",
            "bn": "শুধু সা'দীই বর্ণনা দেন, আর তাঁর বর্ণনা গিয়ে পৌঁছায় বর্ণনার সীমার ওপারে। তাঁর কথায়, বাগানগুলোতে আছে সব রকমের গাছ আর ফল। কিছু এমন, দুনিয়ায় যার তুলনা পাওয়া যায়। আর কিছু এমন, যার কোনো তুলনা নেই। এমন জিনিস, যার মতো কিছু কোনো চোখ কখনো দেখেনি, কোনো কান শোনেনি, বান্দাদের অন্তরে যার কল্পনাও আসেনি। এ লেখা তাঁর কথার সঙ্গে কিছুই যোগ করে না, কথাগুলো তাঁর নামেই উদ্ধৃত করে। লক্ষ করার মতো ব্যাপার হলো, তাঁর তালিকার অর্ধেকের পরিচয়ই এই যে তুলনা দেওয়ার মতো কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Water That the Gardens Drink",
          "bn": "যে পানি বাগান পান করে"
        },
        "p": [
          {
            "en": "'Uyun is the plural of 'ayn, a word that names both a spring and an eye. As-Sa'di's short note on this verse happens to use it both ways: the eyes that have never seen the like of these gardens, and the springs that run through them. On the springs themselves the glosses agree on water and differ on what they add. At-Tabari says 'uyun ma', springs of water, in the Hereafter. The Muyassar says 'uyun ma' jariya, springs of running water.",
            "bn": "উয়ূন শব্দটি আইন-এর বহুবচন। আইন মানে ঝর্ণা, আবার চোখও। এ আয়াতে সা'দীর ছোট্ট আলোচনায় শব্দটা দুই অর্থেই এসে গেছে। একবার সেই চোখ, যা এই বাগানের মতো কিছু কখনো দেখেনি। আরেকবার সেই ঝর্ণা, যা বাগানের ভেতর দিয়ে বয়ে যায়। ঝর্ণার ব্যাপারে ব্যাখ্যাগুলো পানির কথায় একমত, পার্থক্য শুধু তার সঙ্গে কে কী যোগ করেন তাতে। তাবারী বলেন উয়ূনু মা', পানির ঝর্ণা, আখিরাতে। মুয়াসসার বলে উয়ূনু মা'ইন জারিয়া, বহমান পানির ঝর্ণা।"
          },
          {
            "en": "Al-Qurtubi places the springs inside the gardens: orchards in which there are flowing springs, at the furthest limit of what anyone could take delight in. As-Sa'di calls them sariha, running freely, and then gives them two roles. The gardens drink from them, and the servants of Allah drink from them, making them gush forth abundantly, yufajjirunaha tafjiran. In his picture the water serves the land and the people alike, and it is the people themselves who are said to set it gushing.",
            "bn": "কুরতুবী ঝর্ণাগুলোকে রাখেন বাগানের ভেতরেই: এমন বাগান, যার মধ্যে বয়ে চলেছে ঝর্ণা, মানুষ যা উপভোগ করতে পারে তার শেষ সীমায়। সা'দী এগুলোকে বলেন সারিহা, অবাধে বয়ে চলা, তারপর এদের দুটি কাজের কথা বলেন। বাগান এগুলো থেকে পান করে, আর আল্লাহর বান্দারাও এগুলো থেকে পান করে। তারা নিজেরাই এগুলোকে প্রবলভাবে প্রবাহিত করে, ইউফাজ্জিরূনাহা তাফজীরা। তাঁর ছবিতে পানি একসঙ্গে মাটি আর মানুষ দুইয়েরই কাজে লাগে। আর সেই পানিকে উথলে বইয়ে দেয় মানুষ নিজেই।"
          },
          {
            "en": "These are differences of detail, not disagreements. At-Tabari and the Muyassar name the substance and its motion. Al-Qurtubi names the delight. As-Sa'di names who benefits and who acts. None of the commentators consulted for 51:15 ties these springs to named rivers or springs elsewhere in the Qur'an, and none cites another verse here, so the article leaves the springs as they stand: water, flowing, inside gardens, and for al-Qurtubi at the very limit of pleasure.",
            "bn": "এগুলো খুঁটিনাটির পার্থক্য, মতবিরোধ নয়। তাবারী আর মুয়াসসার বলেন বস্তুটা কী আর তা কীভাবে চলে। কুরতুবী বলেন আনন্দের কথা। সা'দী বলেন কে উপকার পায় আর কে বইয়ে দেয়। ৫১:১৫ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এই ঝর্ণাকে কুরআনের অন্য কোথাও নাম ধরে বলা কোনো নদী বা ঝর্ণার সঙ্গে মেলায় না। এখানে কেউ অন্য কোনো আয়াতের উদ্ধৃতিও দেন না। তাই এ লেখা ঝর্ণাগুলোকে রেখে দেয় যেমন আছে তেমন: বহমান পানি, বাগানের ভেতরে, আর কুরতুবীর কথায় আনন্দের একেবারে শেষ সীমায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where, Not When",
          "bn": "কবে নয়, কোথায়"
        },
        "p": [
          {
            "en": "In Arabic the verse has no verb. It is inna, a particle of emphasis, then the subject, al-muttaqin, then where they are: fi jannatin wa-'uyun. English translations supply will be, and the commentators supply the time. At-Tabari sets the two halves in two worlds: their taqwa was fi d-dunya, in this world, and the gardens and springs are fi l-akhira, in the Hereafter. Ibn Kathir says they will be there yawma ma'adihim, on the day of their return.",
            "bn": "আরবিতে আয়াতটির কোনো ক্রিয়া নেই। প্রথমে ইন্না, জোর দেওয়ার অব্যয়। তারপর কর্তা, আল-মুত্তাকীন। তারপর তারা কোথায়: ফী জান্নাতিন ওয়া উয়ূন। ইংরেজি অনুবাদ 'থাকবে' জুড়ে দেয়, আর সময়টা জুড়ে দেন তাফসীরকারেরা। তাবারী আয়াতের দুই অংশকে রাখেন দুই জগতে। তাদের তাকওয়া ছিল ফিদ দুনিয়া, এই দুনিয়ায়। আর বাগান ও ঝর্ণা ফিল আখিরাহ, আখিরাতে। ইবন কাসীর বলেন, তারা সেখানে থাকবে ইয়াওমা মাআদিহিম, তাদের ফিরে যাওয়ার দিনে।"
          },
          {
            "en": "The deniers' question in 51:12 began with ayyana, when. The verse answers a different question, where, and answers it without a tense, as a settled fact introduced by inna. Ibn Kathir's phrase also links the two groups quietly. 51:13 opens with yawma, the Day they are tried upon the Fire, and he places the muttaqun in the gardens on a yawm as well, the day of their return. One Day, on his reading, has two outcomes, and at-Tabari's gloss locates what decides between them earlier, in this world.",
            "bn": "৫১:১২ আয়াতে অস্বীকারকারীদের প্রশ্ন শুরু হয়েছিল আইয়ানা দিয়ে, মানে কবে। আয়াতটি জবাব দেয় অন্য এক প্রশ্নের, কোথায়। জবাবটাও আসে কোনো কাল ছাড়া, ইন্না দিয়ে শুরু হওয়া এক মীমাংসিত সত্য হিসেবে। ইবন কাসীরের কথাটা দুই দলকে নিঃশব্দে এক সুতোয় বাঁধে। ৫১:১৩ আয়াত শুরু হয় ইয়াওমা দিয়ে, যেদিন তাদের আগুনের উপর পরীক্ষা করা হবে। আর তিনিও মুত্তাকীদের বাগানে রাখেন একটি ইয়াওমেই, তাদের ফিরে যাওয়ার দিনে। তাঁর পাঠে দিন একটাই, পরিণতি দুটো। আর কোনটা কার ভাগে পড়বে, তাবারীর ব্যাখ্যা তার মীমাংসার জায়গা দেখায় আগেই, এই দুনিয়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Straight Into a List of Deeds",
          "bn": "সোজা আমলের তালিকায়"
        },
        "p": [
          {
            "en": "The verse heads a group, and the texts consulted here read it that way. The Muyassar paraphrases 51:15 and 51:16 together: Allah gave them all they wished for of every kind of bliss, and they took it, content with it and glad at heart, for before that bliss they were muhsinin in this world through their righteous deeds. Ibn Kathir says the word akhidhin, taking, in 51:16 describes the state of the people of taqwa in the midst of the gardens and springs. That verse will need its own page.",
            "bn": "আয়াতটি একটি গুচ্ছের শুরু, আর আনা তাফসীরগুলো সেভাবেই পড়ে। মুয়াসসার ৫১:১৫ ও ৫১:১৬ আয়াতকে একসঙ্গে ব্যাখ্যা করে: আল্লাহ তাদের দিয়েছেন সব রকমের নিয়ামতের মধ্যে তারা যা চেয়েছে তার সবই। তারা তা গ্রহণ করেছে খুশি মনে, তৃপ্ত হয়ে। কারণ এই নিয়ামতের আগে দুনিয়ায় তারা নেক আমলের মাধ্যমে ছিল মুহসিন। ইবন কাসীর বলেন, ৫১:১৬ আয়াতের আখিযীন শব্দ, মানে গ্রহণকারী, বাগান আর ঝর্ণার মাঝে মুত্তাকীদের অবস্থা বোঝায়। সে আয়াতের জন্য আলাদা পাতা লাগবে।"
          },
          {
            "en": "After 51:16 the passage turns from what they receive to how they lived: little of the night spent in sleep in 51:17, forgiveness sought in the hours before dawn in 51:18, and in 51:19 a right in their wealth for the asker and the deprived. Each belongs to its own verse and is not developed here. No commentary consulted here attaches a hadith to 51:15 itself; the narrations Ibn Kathir brings in this group are attached to 51:17, and they will be weighed there.",
            "bn": "৫১:১৬ আয়াতের পর অংশটি তারা কী পায় সে কথা থেকে সরে আসে তারা কীভাবে জীবন কাটাত সে কথায়। ৫১:১৭ আয়াতে রাতের অল্প সময় ঘুমে কাটানো, ৫১:১৮ আয়াতে ভোরের আগের প্রহরে ইস্তিগফার, আর ৫১:১৯ আয়াতে তাদের সম্পদে প্রার্থী ও বঞ্চিতের হক। প্রতিটির জায়গা নিজের আয়াতে, এখানে সেগুলো খুলে বলা হচ্ছে না। আনা তাফসীরগুলোর কোনোটিই ৫১:১৫ আয়াতের সঙ্গে কোনো হাদিস জুড়ে দেয় না। এ গুচ্ছে ইবন কাসীর যেসব বর্ণনা আনেন, সেগুলো ৫১:১৭ আয়াতের সঙ্গে যুক্ত, যাচাইও হবে সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Destination With a Road",
          "bn": "পথসহ এক গন্তব্য"
        },
        "p": [
          {
            "en": "Read in its place, the verse does something gentle with fear. The listener has just heard the words taste your trial, and a passage could have stopped there. Instead it names the other outcome in five words, and then spends four verses on how people reached it. Hope arrives as a destination with a road attached, not as relief alone. On at-Tabari's reading that road is walked in this world by obeying and avoiding; on as-Sa'di's it is worn as two garments, one hidden and one seen.",
            "bn": "নিজের জায়গায় রেখে পড়লে আয়াতটি ভয়ের সঙ্গে কোমল একটা আচরণ করে। শ্রোতা এইমাত্র শুনেছে, তোমাদের পরীক্ষার স্বাদ নাও। কথা চাইলে সেখানেই থামতে পারত। তা না করে পাঁচ শব্দে অন্য পরিণতির নাম বলা হলো, তারপর চারটি আয়াত ধরে বলা হলো মানুষ সেখানে কীভাবে পৌঁছেছে। আশা তাই শুধু স্বস্তি হয়ে আসে না, আসে পথসহ এক গন্তব্য হয়ে। তাবারীর পাঠে সেই পথে হাঁটতে হয় এই দুনিয়ায়, আনুগত্য করে আর নাফরমানি এড়িয়ে। সা'দীর পাঠে তা পরতে হয় দুই প্রস্থ পোশাকের মতো, একটা লুকানো, একটা দৃশ্যমান।"
          },
          {
            "en": "That gives a reader something to do the same day. Check the inner layer: is there awareness of Allah when no one is watching? Check the outer one: was a command kept today, and a prohibition left? And notice the habit 51:14 names in those it addresses: seeking to hasten the Day, as if it were a dare. The verse asks for the opposite posture, less curiosity about when and steady care about how. The gardens take one line to describe. The work of reaching them takes much longer, and it begins now.",
            "bn": "এ থেকে পাঠক আজই কিছু করার কাজ পান। ভেতরের স্তরটা যাচাই করুন: কেউ না দেখলেও কি আল্লাহর কথা মনে থাকে? বাইরেরটাও দেখুন: আজ কি কোনো হুকুম মেনেছি, কোনো নিষেধ ছেড়েছি? আর ৫১:১৪ আয়াত যাদের সম্বোধন করে, তাদের যে অভ্যাসের কথা বলে তা খেয়াল করুন। দিনটাকে তারা তাড়াতাড়ি চাইত, যেন সেটা কোনো চ্যালেঞ্জ। আয়াতটি চায় উল্টো মনোভাব: কবে, তা নিয়ে কৌতূহল কম, আর কীভাবে, তা নিয়ে অবিরাম যত্ন। বাগানের বর্ণনায় লাগে মাত্র একটা লাইন। সেখানে পৌঁছানোর কাজে লাগে অনেক বেশি, আর তা শুরু হয় এখনই।"
          }
        ]
      }
    ]
  },
  "51:16": {
    "sections": [
      {
        "h": {
          "en": "Nine Words, Looking Both Ways",
          "bn": "নয় শব্দে সামনে ও পেছনে"
        },
        "p": [
          {
            "en": "Akhidhina ma atahum rabbuhum, innahum kanu qabla dhalika muhsinin: taking what their Lord has given them; indeed, before that, they were doers of good. The verse is nine Arabic words, and it finishes a sentence already under way. 51:15 placed the people of taqwa among gardens and springs, and the reflection on that verse stays with the place. This verse turns to the people in it. It says what they are doing, then looks back and says what they used to be.",
            "bn": "আখিযীনা মা আতাহুম রাব্বুহুম, ইন্নাহুম কানূ কাবলা যালিকা মুহসিনীন: রব তাদের যা দিয়েছেন তা তারা গ্রহণ করছে; এর আগে তারা ছিল সৎকর্মশীল। আয়াতটিতে আরবি শব্দ নয়টি, আর তা আগে শুরু হওয়া এক বাক্যকে শেষ করে। ৫১:১৫ আয়াত মুত্তাকীদের রেখেছে বাগান আর ঝর্ণার মাঝে, সেই জায়গার কথা আছে ওই আয়াতের আলোচনায়। এ আয়াত তাকায় সেখানকার মানুষগুলোর দিকে। তারা এখন কী করছে তা জানায়, তারপর পেছনে ফিরে বলে তারা আগে কেমন ছিল।"
          },
          {
            "en": "Each half leaves a question open. In the first: what are they taking, the delights of the Garden, or the duties their Lord laid on them? In the second: before what? Before they entered the Garden, or before those duties were made binding? The commentators do not agree on either, and an answer to the first question tends to bring an answer to the second along with it. Both lines are set out below under the names of those who hold them.",
            "bn": "আয়াতের দুই অংশেই একটা করে প্রশ্ন খোলা থাকে। প্রথম অংশে প্রশ্ন, তারা কী গ্রহণ করছে? জান্নাতের নিয়ামত, নাকি রবের দেওয়া দায়িত্ব? দ্বিতীয় অংশে প্রশ্ন, কীসের আগে? জান্নাতে ঢোকার আগে, নাকি সেই দায়িত্ব ফরয হওয়ার আগে? কোনোটিতেই তাফসীরকারেরা একমত নন। আর প্রথম প্রশ্নের উত্তর সাধারণত দ্বিতীয়টার উত্তরও সঙ্গে নিয়ে আসে। যাঁরা যে মত দিয়েছেন, নিচে তাঁদের নামেই দুটি ধারা তুলে ধরা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Garden Puts in Hand",
          "bn": "জান্নাতে হাতে যা আসে"
        },
        "p": [
          {
            "en": "Al-Baghawi hears reward. He explains atahum with a'tahum, another verb for giving, and says the gift is min al-khayr wal-karama, of good and honour. Al-Qurtubi passes on a similar reading from ad-Dahhak: what He gave them of reward and of many kinds of honour. Reward, thawab, is the word to notice there. On this reading what reaches their hands is an answer to something, and the second half of the verse will say to what.",
            "bn": "বাগাভী এখানে পুরস্কারের কথা শোনেন। আতাহুম শব্দটি তিনি বোঝান দেওয়া অর্থের আরেক ক্রিয়া আ'তাহুম দিয়ে। আর দানটা কী, তা বলেন এভাবে: মিনাল খাইরি ওয়াল কারামাহ, কল্যাণ আর সম্মান। কুরতুবী দাহহাক থেকে কাছাকাছি একটি ব্যাখ্যা আনেন: আল্লাহ তাদের যে সওয়াব আর নানা রকম সম্মান দিয়েছেন। এখানে খেয়াল করার শব্দ সওয়াব, অর্থাৎ প্রতিদান। এ ব্যাখ্যায় তাদের হাতে যা আসছে তা কোনো কিছুর জবাবে আসছে। কীসের জবাবে, আয়াতের দ্বিতীয় অংশ তা বলবে।"
          },
          {
            "en": "The Muyassar and Ibn Kathir add the feeling. In the Muyassar, Allah gave them all they wished for of the kinds of bliss, and they took it radina bihi, content with it, their souls glad of it. Ibn Kathir names what they receive as na'im, surur and ghibta: bliss, joy and glad contentment. The giver stays in view as well. The verse could have said only that they have, or that they enjoy. It says they take what rabbuhum, their Lord, has given.",
            "bn": "মুয়াসসার আর ইবন কাসীর এর সঙ্গে মনের অবস্থাটাও যোগ করেন। মুয়াসসারের ভাষায়, আল্লাহ তাদের সব রকম নিয়ামতের যত সাধ ছিল সবই দিয়েছেন। তারা তা নিয়েছে রাদীনা বিহী, তাতে সন্তুষ্ট হয়ে, খুশি মনে। ইবন কাসীর তাদের পাওয়া জিনিসের নাম বলেন নাঈম, সুরূর আর গিবতা: নিয়ামত, আনন্দ আর তৃপ্তিভরা খুশি। দাতাও চোখের আড়াল হন না। আয়াত শুধু বলতে পারত, তাদের আছে, কিংবা তারা উপভোগ করছে। বলেছে, তারা গ্রহণ করছে তা-ই, যা দিয়েছেন রাব্বুহুম, তাদের রব।"
          }
        ]
      },
      {
        "h": {
          "en": "Duties Taken Up and Done",
          "bn": "ফরয হাতে নিয়ে পালন করা"
        },
        "p": [
          {
            "en": "At-Tabari hears something else. His gloss is 'amilina ma amarahum bihi rabbuhum, mu'addina fara'idahu: acting on what their Lord commanded them, discharging the duties He made binding. What was given, on this reading, is the command, and to take it is to do it. For it he cites a report, carried by his own chain to Ibn 'Abbas (RA), on that same topic, the obligatory duties. The chain is taken up below, and the reading is given here as at-Tabari's own.",
            "bn": "তাবারী শোনেন অন্য কথা। তাঁর ব্যাখ্যা: আমিলীনা মা আমারাহুম বিহী রাব্বুহুম, মুআদ্দীনা ফারাইদাহু। রব তাদের যা হুকুম করেছেন তারা তা-ই করছে, তাঁর ফরযগুলো আদায় করছে। এভাবে পড়লে যা দেওয়া হয়েছে তা হলো হুকুম, আর তা গ্রহণ করা মানে পালন করা। এর পক্ষে তিনি নিজের সনদে ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন, বিষয় সেই একই, ফরযসমূহ। সনদটির কথা নিচে আসছে। এখানে ব্যাখ্যাটি তুলে ধরা হলো তাবারীর নিজের মত হিসেবেই।"
          },
          {
            "en": "Al-Qurtubi records this reading too, and gives it two names, Ibn 'Abbas and Sa'id ibn Jubayr: taking what their Lord gave them means acting on the obligatory duties. He sets it directly after the reading of ad-Dahhak and does not say which he prefers. A reader who opens his page finds both meanings side by side, the reward received and the duty performed, each with an early name attached.",
            "bn": "কুরতুবীও এ ব্যাখ্যা লিপিবদ্ধ করেন, আর এর সঙ্গে জুড়ে দেন দুটি নাম, ইবন আব্বাস ও সাঈদ ইবন জুবাইর। তাঁদের মতে রবের দেওয়া জিনিস গ্রহণ করা মানে ফরযের উপর আমল করা। দাহহাকের ব্যাখ্যার ঠিক পরেই তিনি কথাটা রাখেন, কোনটা তাঁর পছন্দ তা বলেন না। তাই তাঁর পাতা খুললে দুটি অর্থই পাশাপাশি মেলে। একদিকে পাওয়া পুরস্কার, অন্যদিকে আদায় করা ফরয, আর প্রতিটির সঙ্গে আছে প্রথম যুগের কারও নাম।"
          },
          {
            "en": "How can a command be given and taken? The Qur'an speaks that way elsewhere. In 7:144 Allah tells Musa (AS) to take what He has given him and to be among the thankful, and 7:145 goes on to the tablets and tells him to take them with strength. None of the commentaries read here brings those verses in. The comparison is this page's own, offered only as a help in hearing at-Tabari's sense, not as proof of it.",
            "bn": "হুকুম আবার দেওয়া-নেওয়া যায় কীভাবে? কুরআন অন্য জায়গায় এভাবেই কথা বলেছে। ৭:১৪৪ আয়াতে আল্লাহ মূসা (আঃ)-কে বলেন, তিনি যা দিয়েছেন তা গ্রহণ করতে আর শোকরগুজারদের দলে থাকতে। ৭:১৪৫ আয়াতে আসে ফলকের কথা, আর সেগুলো শক্ত হাতে ধরার হুকুম। এখানে পড়া কোনো তাফসীর আয়াত দুটি টেনে আনেনি। তুলনাটা এ লেখার নিজের। তা আনা হলো শুধু তাবারীর অর্থটা বোঝার সুবিধার জন্য, তার প্রমাণ হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Ibn Kathir Objects",
          "bn": "ইবন কাসীরের আপত্তি কোথায়"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his note with at-Tabari's reading, under the name Ibn Jarir, and quotes the report from Ibn 'Abbas with its chain. Then he questions it twice. On the chain, his judgement is that it is weak and that the saying is not established from Ibn 'Abbas. He goes on to note that 'Uthman ibn Abi Shayba transmitted it by another route, in which Sa'id ibn Jubayr stands between Muslim al-Batin and Ibn 'Abbas, and he adds no comment on that route.",
            "bn": "ইবন কাসীর আলোচনা শুরু করেন তাবারীর ব্যাখ্যা দিয়েই, তাঁকে ইবন জারীর নামে উল্লেখ করে। ইবন আব্বাসের বর্ণনাটিও সনদসহ তুলে দেন। তারপর আপত্তি তোলেন দুই দিক থেকে। সনদ নিয়ে তাঁর রায়, এটি দুর্বল, আর কথাটি ইবন আব্বাস থেকে প্রমাণিত নয়। এরপর তিনি জানান, উসমান ইবন আবী শাইবা এটি আরেক পথে বর্ণনা করেছেন। সে পথে মুসলিম আল-বাতীন আর ইবন আব্বাসের মাঝখানে আছেন সাঈদ ইবন জুবাইর। ওই পথ নিয়ে তিনি কোনো মন্তব্য করেন না।"
          },
          {
            "en": "On the meaning, he says the explanation is open to question, fihi nazar, and his reason is grammar. Akhidhin is a hal, a word for the state someone is in, and he ties it to the words fi jannatin wa-'uyun in the verse before. The people of taqwa, while they are in the gardens and springs, are taking what their Lord has given them. The taking happens there, and so he explains what is taken as bliss and joy.",
            "bn": "অর্থ নিয়ে তিনি বলেন, ব্যাখ্যাটি ভেবে দেখার মতো, ফীহি নাযার, অর্থাৎ এতে আপত্তির জায়গা আছে। তাঁর যুক্তি ব্যাকরণের। আখিযীন হলো হাল, মানে কেউ কোন অবস্থায় আছে তা বোঝানোর শব্দ। তিনি একে জুড়ে দেন আগের আয়াতের ফী জান্নাতিন ওয়া উয়ূন কথাটির সঙ্গে। অর্থাৎ মুত্তাকীরা বাগান আর ঝর্ণার মাঝে থাকা অবস্থাতেই রবের দেওয়া জিনিস গ্রহণ করছে। গ্রহণটা ঘটছে সেখানে। তাই যা গ্রহণ করা হচ্ছে, তিনি তার অর্থ করেন নিয়ামত আর আনন্দ।"
          },
          {
            "en": "Al-Qurtubi makes the same grammatical remark, that akhidhin is in the accusative as a hal. He draws no conclusion from it and goes on to report both readings. At-Tabari does not discuss the grammar in his note here; he says that the people of interpretation held what he holds, and cites the report from Ibn 'Abbas. The disagreement is a real one, and this page leaves it standing with the names attached to each side.",
            "bn": "ব্যাকরণের একই কথা কুরতুবীও বলেন: আখিযীন শব্দে নসব এসেছে হাল হওয়ার কারণে। তবে তা থেকে তিনি কোনো সিদ্ধান্ত টানেন না, এগিয়ে গিয়ে দুটি ব্যাখ্যাই বর্ণনা করেন। তাবারী তাঁর এ আলোচনায় ব্যাকরণের প্রসঙ্গ তোলেন না। তিনি বলেন, তাফসীরবিদেরা তাঁর মতোই বলেছেন, আর ইবন আব্বাসের বর্ণনাটি উল্লেখ করেন। মতভেদটা সত্যিকারের। দুই পক্ষের নাম পাশে রেখে এ লেখা সেটাকে সেভাবেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Best of Gifts",
          "bn": "সবচেয়ে ভালো দান"
        },
        "p": [
          {
            "en": "As-Sa'di writes yahtamil, it may mean, for each of the two. The first is the Garden: their Master has given its people all they longed for, and they took it content, with cooled eyes and glad souls. They asked for no substitute and wished for no move away from it. His wording comes close to 18:108, where those in the gardens of Firdaws desire no removal from them. He does not cite that verse; the comparison is this page's own.",
            "bn": "সা'দী দুটি অর্থের প্রতিটির বেলায় লেখেন ইয়াহতামিলু, হতে পারে। প্রথমটা জান্নাতের। মাওলা জান্নাতবাসীদের সব সাধ পূরণ করেছেন। তারা তা নিয়েছে সন্তুষ্ট হয়ে, চোখ জুড়িয়েছে, মন ভরেছে খুশিতে। এর বদলে তারা অন্য কিছু চায়নি, এখান থেকে সরে যেতেও চায় না। তাঁর কথাগুলো ১৮:১০৮ আয়াতের খুব কাছাকাছি। সেখানে ফিরদাউসের বাগানের বাসিন্দারা সেখান থেকে সরতে চায় না। তবে সা'দী আয়াতটির উল্লেখ করেননি, তুলনাটা এ লেখার নিজের।"
          },
          {
            "en": "The second is this world. The people of taqwa take what Allah gave them of commands and prohibitions, welcoming them with an open breast, carrying out what He ordered in the fullest way and holding back for His sake from what He forbade. Then comes a thought that outlasts the dispute. These commands and prohibitions are afdal al-'ataya, the best of gifts, and what they deserve is to be received with thanks to Allah and with submission.",
            "bn": "দ্বিতীয় অর্থ এই দুনিয়ার। আল্লাহ যে আদেশ আর নিষেধ দিয়েছেন, মুত্তাকীরা তা গ্রহণ করে খোলা মনে, স্বাগত জানিয়ে। যা করতে বলেছেন তা করে সবচেয়ে সুন্দরভাবে, যা থেকে মানা করেছেন তাঁর খাতিরেই তা থেকে সরে থাকে। তারপর আসে এমন এক কথা, যা মতভেদ পেরিয়েও থেকে যায়। এই আদেশ-নিষেধই আফদালুল আতায়া, সবচেয়ে ভালো দান। এর হক হলো আল্লাহর শোকর আদায় করে আর অনুগত হয়ে তা গ্রহণ করা।"
          },
          {
            "en": "He does choose. The first meaning, he says, fits the run of the passage more closely, because their life in this world and their deeds are mentioned next, in the words innahum kanu qabla dhalika. His argument is from context where Ibn Kathir's was from grammar, and both arrive at the same reading. Yet as-Sa'di leaves his praise of the second meaning on the page, and nothing in his preference takes it back.",
            "bn": "তবে সা'দী একটা বেছে নেন। তাঁর মতে প্রথম অর্থটাই কথার ধারার সঙ্গে বেশি মেলে। কারণ দুনিয়ায় তারা কেমন ছিল আর কী আমল করত, সে কথা আসছে এর পরে, ইন্নাহুম কানূ কাবলা যালিকা অংশে। ইবন কাসীরের যুক্তি ছিল ব্যাকরণের, সা'দীর যুক্তি প্রসঙ্গের। দুজনে পৌঁছান একই অর্থে। তবু দ্বিতীয় অর্থ নিয়ে সা'দীর প্রশংসাটুকু পাতায় থেকেই যায়। নিজের পছন্দ জানাতে গিয়ে তিনি তা ফিরিয়ে নেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Garden or the Duties",
          "bn": "জান্নাতের আগে, না ফরযের আগে"
        },
        "p": [
          {
            "en": "Qabla dhalika, before that. At-Tabari reads it as before the duties were made obligatory for them, and explains muhsinin as obedient to Allah before that. He cites the report from Ibn 'Abbas here again, on the same topic. Al-Qurtubi relays this reading too, under the name of Ibn 'Abbas and without a chain. On this view the good deeds came first and the obligation after them. It is set down here as the view of those who hold it, and nothing further is drawn from it.",
            "bn": "কাবলা যালিকা, এর আগে। তাবারীর মতে এর মানে, তাদের উপর ফরযগুলো ফরয হওয়ার আগে। মুহসিনীন শব্দটি তিনি বোঝান এভাবে: তারা তার আগেও আল্লাহর অনুগত ছিল। এখানেও তিনি একই বিষয়ে ইবন আব্বাসের বর্ণনাটি আনেন। কুরতুবীও ইবন আব্বাসের নামে এ ব্যাখ্যা উল্লেখ করেন, তবে সনদ ছাড়া। এ মতে ভালো কাজ এসেছে আগে, ফরয হওয়া তার পরে। কথাটা এখানে রাখা হলো যাঁরা এ মত দিয়েছেন তাঁদের মত হিসেবেই, এর উপর আর কিছু দাঁড় করানো হচ্ছে না।"
          },
          {
            "en": "The other answer points to life in this world as a whole. Al-Baghawi says before they entered the Garden, and the Muyassar says before that bliss. Al-Qurtubi's own gloss, given ahead of the report from Ibn 'Abbas, has the same time and adds a detail: in the world they were muhsinin bil-fara'id, doing well in the obligatory duties. So the duties are still on his page even where 'that' means the Garden. They have moved from the taking to the good that came before it.",
            "bn": "অন্য উত্তরটি গোটা দুনিয়ার জীবনের কথা বলে। বাগাভী বলেন, জান্নাতে ঢোকার আগে। মুয়াসসার বলে, সেই নিয়ামতের আগে। কুরতুবীর নিজের ব্যাখ্যাও এই সময়ের কথাই বলে, আর ইবন আব্বাসের বর্ণনার আগেই তিনি তা দেন। সঙ্গে যোগ করেন একটি কথা: দুনিয়ায় তারা ছিল মুহসিনীনা বিল ফারাইদ, ফরয আদায়ে সুন্দর। তাই 'এর আগে' মানে জান্নাতের আগে হলেও ফরযের কথা তাঁর পাতা থেকে হারায় না। শুধু জায়গা বদলায়। গ্রহণ করার অংশ থেকে সরে চলে যায় আগের জীবনের ভালো কাজে।"
          },
          {
            "en": "Ibn Kathir supports this answer with another verse. He explains the phrase as in the abode of this world and compares it with 69:24: eat and drink at ease for what you sent ahead in the days gone by. There too the people of the Garden are receiving, and there too the sentence looks back to days that are over. In both verses the receiving is mentioned first, and the life that led to it second.",
            "bn": "ইবন কাসীর এ উত্তরের পক্ষে আরেকটি আয়াত আনেন। কথাটার অর্থ তিনি করেন দুনিয়ার ঘরে, আর মিলিয়ে দেখান ৬৯:২৪ আয়াতের সঙ্গে: তৃপ্তি নিয়ে খাও আর পান করো, বিগত দিনগুলোতে যা আগে পাঠিয়েছিলে তার বিনিময়ে। সেখানেও জান্নাতবাসীরা পাচ্ছে, সেখানেও বাক্যটি ফিরে তাকায় ফেলে আসা দিনের দিকে। দুই আয়াতেই পাওয়ার কথা আসে আগে। যে জীবন সেখানে পৌঁছে দিয়েছে, তার কথা আসে পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Wide Their Good Was",
          "bn": "তাদের ইহসান কত দূর ছড়ানো"
        },
        "p": [
          {
            "en": "The verse does not say good at what, or good to whom. As-Sa'di takes muhsinin in its full width: it covers their ihsan in worshipping their Lord and their ihsan to His servants. The first he describes as worshipping Him as though they see Him, and if they do not see Him, He sees them. He names no source, but the words follow the Prophet's ﷺ answer to Jibril (AS) in Sahih al-Bukhari (50), a general narration, not said about this verse. Its wording is in the reflection on 31:22.",
            "bn": "কীসে ভালো, কার প্রতি ভালো, আয়াত তা বলেনি। সা'দী মুহসিনীন শব্দটিকে নেন তার পুরো বিস্তারে। রবের ইবাদতে ইহসান এর মধ্যে আছে, আছে তাঁর বান্দাদের প্রতি ইহসানও। প্রথমটা তিনি বোঝান এভাবে: তারা আল্লাহর ইবাদত করে যেন তাঁকে দেখছে, আর তারা তাঁকে না দেখলেও তিনি তাদের দেখছেন। কোনো সূত্র তিনি বলেন না। তবে কথাগুলো সহীহ বুখারীতে (৫০) জিবরীল (আঃ)-কে দেওয়া নবী ﷺ-এর জবাবের অনুসরণে। হাদীসটি সাধারণভাবে বলা, এ আয়াত প্রসঙ্গে নয়। জবাবটির ভাষ্য আছে ৩১:২২ আয়াতের আলোচনায়।"
          },
          {
            "en": "For the second kind he gives a list that most people can enter somewhere: benefiting others with money, knowledge, standing or sincere advice, enjoining what is right, forbidding what is wrong, and other ways of doing good. He then goes further. Good speech and gentle words belong to it, he says, and so does kindness to those held in slavery and to animals, whether anyone owns them or not. Even a soft answer is inside the word.",
            "bn": "দ্বিতীয়টার জন্য তিনি একটা তালিকা দেন, যার কোথাও না কোথাও প্রায় সবাই জায়গা পেতে পারে। সম্পদ, ইলম, প্রভাব বা সৎ পরামর্শ দিয়ে মানুষের উপকার করা, ভালো কাজের আদেশ, মন্দ কাজে বাধা, আর নেকির অন্য সব পথ। তারপর তিনি আরও এগিয়ে যান। তাঁর মতে ভালো কথা আর নরম ভাষাও এর মধ্যে পড়ে। দাসত্বে থাকা মানুষের প্রতি সদয় হওয়াও পড়ে, পশুর প্রতিও, তার মালিক থাকুক বা না থাকুক। একটা নরম জবাবও এই শব্দের ভেতরে।"
          },
          {
            "en": "Among the best kinds of ihsan in worship he counts the night prayer, which points to sincerity and to heart and tongue agreeing. With that he has reached the next verse. Ibn Kathir says of the order that Allah then makes clear their ihsan in deeds, and 51:17 begins. Its account of the night, and the narrations cited with it, belong there. No commentary read here attaches a saying of the Prophet ﷺ to 51:16 itself.",
            "bn": "ইবাদতে ইহসানের সেরা ধরনগুলোর মধ্যে তিনি গোনেন রাতের নামাযকে। তা ইখলাসের পরিচয় দেয়, দেখিয়ে দেয় অন্তর আর জিহ্বা এক হয়ে আছে। এ কথা বলতে বলতে তিনি পৌঁছে যান পরের আয়াতে। ইবন কাসীরও ক্রমটা ধরিয়ে দেন: এরপর আল্লাহ তাদের আমলের ইহসান খুলে বলেছেন, আর শুরু হয় ৫১:১৭। রাতের সেই বিবরণ আর তার সঙ্গে আনা হাদীসগুলো ওই আয়াতের আলোচনার বিষয়। এখানে পড়া কোনো তাফসীর খোদ ৫১:১৬ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Learning How to Receive",
          "bn": "গ্রহণ করতে শেখা"
        },
        "p": [
          {
            "en": "Put the two readings next to each other and the same posture appears in both. In the Garden, people take what their Lord gives and are content. In this world, people take what their Lord commands and carry it out with an open breast. What follows is a reflection, not a ruling between the commentators: whoever has spent years receiving duties without resentment has already been practising contentment with what comes from Allah.",
            "bn": "দুটি ব্যাখ্যা পাশাপাশি রাখলে একই ভঙ্গি চোখে পড়ে। জান্নাতে মানুষ রবের দেওয়া জিনিস নেয় আর সন্তুষ্ট থাকে। দুনিয়ায় মানুষ রবের হুকুম নেয় আর খোলা মনে তা পালন করে। এরপরের কথাটা নিছক ভাবনা, তাফসীরকারদের মধ্যে কোনো ফয়সালা নয়। বছরের পর বছর যে মানুষ মনে বিরক্তি না রেখে দায়িত্ব গ্রহণ করেছে, আল্লাহর কাছ থেকে যা আসে তাতে সন্তুষ্ট থাকার অভ্যাস তার আগেই হয়ে গেছে।"
          },
          {
            "en": "A small test can be made today. When the call to prayer comes in the middle of work, is it welcomed or merely endured? When a prohibition closes off something wanted, is there any thanks in the answer? And when a blessing arrives, is it received with contentment, or measured at once against someone else's? The people in this verse have what they were given and, as as-Sa'di puts it, ask for nothing in its place.",
            "bn": "ছোট্ট একটা পরীক্ষা আজই করা যায়। কাজের মাঝখানে আযান হলে তাকে কি স্বাগত জানাই, নাকি শুধু সয়ে নিই? কোনো নিষেধ যখন পছন্দের জিনিসের পথ আটকায়, আমার জবাবে কি একটুও শোকর থাকে? আর নিয়ামত এলে তা কি খুশি মনে নিই, নাকি সঙ্গে সঙ্গে অন্যেরটার সঙ্গে মাপতে বসি? এ আয়াতের মানুষেরা যা পাওয়ার তা পেয়েছে, আর সা'দীর ভাষায়, এর বদলে তারা অন্য কিছু চায় না।"
          },
          {
            "en": "The word 'before' deserves the last thought. For the people described, the good already lies behind them: kanu, they were. For a reader it does not, yet. As-Sa'di's list shows where to begin: sincere advice, a gentle word, kindness to an animal that nobody owns. The verse gives no list of names and asks nobody to draw it up. It leaves each of us in the part of the story that can still be changed.",
            "bn": "শেষ ভাবনাটা 'আগে' শব্দটি নিয়ে। আয়াতে যাদের কথা, তাদের ভালো কাজ পেছনে পড়ে গেছে: কানূ, তারা ছিল। পাঠকের বেলায় এখনো তা হয়নি। কোথা থেকে শুরু করা যায়, সা'দীর তালিকাই তা দেখিয়ে দেয়: সৎ পরামর্শ, একটা নরম কথা, মালিকহীন কোনো পশুর প্রতি দয়া। আয়াতটি কারও নামের তালিকা দেয় না, কাউকে তা বানাতেও বলে না। আমাদের প্রত্যেককে সে রেখে যায় গল্পের সেই অংশে, যা এখনো বদলানো যায়।"
          }
        ]
      }
    ]
  },
  "51:17": {
    "sections": [
      {
        "h": {
          "en": "Six Words and a Small Ma",
          "bn": "ছয়টি শব্দ, ছোট্ট একটি মা"
        },
        "p": [
          {
            "en": "Kanu qalilan mina al-layli ma yahja'un: they used to sleep but little of the night. The verse is six Arabic words. 51:15 placed the people of taqwa among gardens and springs, and 51:16 said that before this they were doers of good. What that good looked like begins here. Ibn Kathir's abridged English introduces the verse in just that way, as Allah describing the good acts they performed. The first to be named belongs to the night.",
            "bn": "কানূ কালীলাম মিনাল লাইলি মা ইয়াহজাঊন: রাতের সামান্য অংশই তারা ঘুমাত। আরবিতে আয়াতটিতে শব্দ ছয়টি। ৫১:১৫ মুত্তাকীদের রেখেছে বাগান আর ঝর্ণার মাঝে, ৫১:১৬ বলেছে এর আগে তারা ছিল সৎকর্মশীল। সেই সৎকর্ম দেখতে কেমন ছিল, তার বিবরণ শুরু হয় এখানে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও আয়াতটিকে এভাবেই আনে: তারা যেসব নেক কাজ করত, আল্লাহ সেগুলোর বর্ণনা দিচ্ছেন। প্রথম যে কাজটির নাম এল, সেটা রাতের।"
          },
          {
            "en": "The general sense is clear, and it is praise. The detail turns on a very short word, ma. Is it a 'not', so that there was a little of the night in which they did not sleep? Is it a connecting word, so that they slept only a little? Or does the sentence pause before it altogether? Ibn Kathir says the commentators differed and counts two views; at-Tabari sets out four groups. Each answer draws a slightly different night.",
            "bn": "মোটের উপর অর্থটা পরিষ্কার, আর তা প্রশংসার। সূক্ষ্ম পার্থক্যটা আটকে আছে খুব ছোট একটা শব্দে, মা। এটা কি 'না' অর্থে, অর্থাৎ রাতের সামান্য একটা অংশ তারা ঘুমাত না? নাকি কেবল জোড়া দেওয়ার শব্দ, অর্থাৎ তারা সামান্যই ঘুমাত? নাকি বাক্যটা এর আগেই থেমে যায়? ইবন কাসীর জানান, তাফসীরকারদের মধ্যে এ নিয়ে মতভেদ আছে, আর তিনি দুটি মত গোনেন। তাবারী সাজিয়ে দেন চারটি দল। একেক উত্তরে রাতের ছবিটা একটু একটু করে বদলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Huju' Names",
          "bn": "হুজূ মানে কোন ঘুম"
        },
        "p": [
          {
            "en": "The verb at the end, yahja'un, comes from huju'. At-Tabari says it means sleep, and gives the same gloss from Ibn 'Abbas (RA), Ibrahim and ad-Dahhak. Al-Baghawi narrows it: huju' is sleep by night and not by day. Al-Qurtubi also calls it sleep at night, and sets beside it a sister word, tahja', a light sleep, with a line by the poet Abu Qays ibn al-Aslat, who says he tastes no sleep except a light one.",
            "bn": "শেষের ক্রিয়া ইয়াহজাঊন এসেছে হুজূ থেকে। তাবারী বলেন এর মানে ঘুম, আর একই অর্থ তিনি আনেন ইবন আব্বাস (রাঃ), ইবরাহীম ও দাহহাকের কাছ থেকে। বাগাভী অর্থটা আরও নির্দিষ্ট করেন: হুজূ হলো রাতের ঘুম, দিনের নয়। কুরতুবীও একে রাতের ঘুমই বলেন। পাশে রাখেন একই পরিবারের আরেকটি শব্দ, তাহজা, মানে হালকা ঘুম। সঙ্গে আনেন কবি আবু কায়স ইবনুল আসলাতের একটি পঙ্‌ক্তি, যেখানে কবি বলেন, হালকা ঘুম ছাড়া কোনো ঘুমের স্বাদই তিনি পান না।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, brings the word down to the road. The Arabs say to a companion on a journey, ihja' bina qalilan, let us sleep a little. It is the short halt of travellers who mean to go on. Ibn Zayd offers it to explain the word, not as a parable. Still, a reader may keep the picture: people who do sleep, because bodies need it, and who have somewhere to be before morning. That last thought is this page's own.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ শব্দটাকে নামিয়ে আনেন পথের ধুলোয়। সফরে আরবরা সঙ্গীকে বলে, ইহজা বিনা কালীলান, চলো একটু ঘুমিয়ে নিই। যে মুসাফিরকে আবার পথ ধরতে হবে, এ তার অল্প সময়ের বিশ্রাম। ইবন যায়দ কথাটা এনেছেন শব্দের অর্থ বোঝাতে, উপমা দিতে নয়। তবু ছবিটা পাঠক মনে রাখতে পারেন। এরা ঘুমায়, কারণ শরীরের ঘুম লাগে, কিন্তু ভোরের আগে এদের পৌঁছানোর একটা জায়গাও আছে। শেষ কথাটুকু এ পাতার নিজের ভাবনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Hardly a Night Left Out",
          "bn": "বাদ যেত না প্রায় কোনো রাত"
        },
        "p": [
          {
            "en": "The first group in at-Tabari take ma as a denial: a little of the night they did not sleep. Ibn 'Abbas (RA) put it this way: no night would pass over them without their taking something from it, even if only a little. Mutarrif ibn 'Abdullah said: hardly a night came to them in which they did not pray to Allah, either in its first part or in its middle. Mujahid said that seldom did they sleep a night through until morning without praying tahajjud.",
            "bn": "তাবারীর প্রথম দল মা-কে ধরেন 'না' অর্থে: রাতের সামান্য একটা অংশ তারা ঘুমাত না। ইবন আব্বাস (রাঃ) কথাটা বলেন এভাবে: এমন কোনো রাত তাদের উপর দিয়ে যেত না, যেখান থেকে তারা কিছু না কিছু নিয়ে নিত না, হোক তা সামান্য। মুতাররিফ ইবন আবদুল্লাহ বলেন, এমন রাত তাদের কমই আসত, যে রাতে তারা আল্লাহর জন্য নামাজ পড়ত না, হয় রাতের শুরুতে, নয়তো মাঝখানে। মুজাহিদ বলেন, তাহাজ্জুদ না পড়ে সকাল পর্যন্ত টানা ঘুমিয়েছে, এমন রাত তাদের কমই যেত।"
          },
          {
            "en": "On this reading the little is what they gave, and the weight falls on how regularly they gave it. Abu al-'Aliyah, in at-Tabari, says they used to gain a share of the night. Ma'arif al-Qur'an, which names Ibn 'Abbas (RA), Qatada and Mujahid for this view, draws out who then comes under the verse: all who pray to Allah in any part of the night, at its beginning, its middle or its end.",
            "bn": "এই পাঠে সামান্য হলো সেটুকু, যা তারা দিত। আর জোরটা পড়ে কতটা নিয়মিত দিত, তার উপর। তাবারীর বর্ণনায় আবুল আলিয়া বলেন, রাত থেকে তারা একটা ভাগ তুলে নিত। মাআরিফুল কুরআন এ মতের পক্ষে ইবন আব্বাস (রাঃ), কাতাদা ও মুজাহিদের নাম নেয়। তারপর খুলে বলে, তাহলে আয়াতের আওতায় কারা আসে: রাতের যেকোনো অংশে যারা আল্লাহর জন্য নামাজ পড়ে তারা সবাই, শুরুতে হোক, মাঝে হোক বা শেষে।"
          }
        ]
      },
      {
        "h": {
          "en": "Only the Least of It",
          "bn": "রাতের সবচেয়ে কম অংশ"
        },
        "p": [
          {
            "en": "The second group read it the other way: they slept a little of the night. Here ma only connects, or joins with the verb to mean 'their sleeping', and the sense comes out the same. Al-Hasan al-Basri is its chief voice. They toiled at standing the night, he says, and slept no more than the least of it; they were eager and stretched the prayer on until the time just before dawn. In al-Qurtubi he adds that their sleep is counted as little beside their waking for prayer.",
            "bn": "দ্বিতীয় দল পড়েন উল্টো দিক থেকে: রাতের সামান্য অংশই তারা ঘুমাত। মা এখানে কেবল জোড়া দেয়, অথবা ক্রিয়ার সঙ্গে মিলে অর্থ দেয় 'তাদের ঘুমানো'। দুভাবেই কথা দাঁড়ায় একটাই। এ মতের প্রধান কণ্ঠ হাসান বসরী। তিনি বলেন, তারা কষ্ট করে রাতের নামাজে দাঁড়াত, আর ঘুমাত রাতের সবচেয়ে কম অংশটুকু। উদ্যম নিয়ে নামাজ টেনে নিত ভোরের ঠিক আগের সময় পর্যন্ত। কুরতুবীর কাছে তাঁর আরেকটি কথা আছে: নামাজের জন্য তাদের জেগে থাকার পাশে ঘুমটাকে সামান্য ধরা হয়েছে।"
          },
          {
            "en": "Others stand here too. Al-Baghawi opens with this meaning and spells it out: they pray for most of the night. Al-Qurtubi gives the connecting ma to Ibrahim an-Nakha'i. Ma'mar, in at-Tabari, reports that al-Hasan and az-Zuhri used to say: they prayed for much of the night. As-Sa'di fills the hours in. Their sleep at night was little, and for most of it they were devoted to their Lord, between prayer, recitation, remembrance, supplication and humble pleading.",
            "bn": "এ পক্ষে আরও অনেকে আছেন। বাগাভী শুরুই করেন এই অর্থ দিয়ে, আর খুলে বলেন: তারা রাতের বেশির ভাগ নামাজ পড়ত। জোড়া দেওয়ার মা-র মতটি কুরতুবী আনেন ইবরাহীম নাখাঈর নামে। তাবারীর কাছে মা'মার জানান, হাসান ও যুহরী বলতেন, রাতের অনেকটা জুড়ে তারা নামাজ পড়ত। সময়টা কী দিয়ে ভরা থাকত, সা'দী তা বলে দেন। রাতে তাদের ঘুম ছিল অল্প, আর বেশির ভাগ সময় তারা রবের অনুগত হয়ে কাটাত নামাজ, তিলাওয়াত, জিকির, দোয়া আর কাকুতি-মিনতিতে।"
          },
          {
            "en": "At-Tabari chooses this side and says why. Allah described them so as to praise them, and to describe them with much work, with wakefulness by night and with effort in what brings them near to Him is more fitting than to describe them with little work and much sleep. He adds that it is the meaning most apparent from the wording. Ibn Kathir notes the choice, sets both views out and ranks neither. Those who hold the first view hear praise as well, in a worship that hardly missed a night.",
            "bn": "তাবারী এ পক্ষই বেছে নেন, কারণও বলেন। আল্লাহ তাদের এই বর্ণনা দিয়েছেন প্রশংসা করতে। তাই অল্প আমল আর বেশি ঘুমের চেয়ে বেশি আমল, রাত জাগা আর আল্লাহর নৈকট্যের জন্য পরিশ্রমের বর্ণনাই এখানে বেশি মানায়। তিনি যোগ করেন, শব্দের বাহ্যিক অর্থেও এটাই সবচেয়ে জোরালো। ইবন কাসীর তাঁর এই পছন্দের কথা জানান, দুটি মতই সাজিয়ে দেন, কোনোটিকে এগিয়ে রাখেন না। প্রথম মতের লোকেরাও এখানে প্রশংসাই শোনেন, এমন ইবাদতের প্রশংসা যা প্রায় কোনো রাতেই বাদ যেত না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pause After Qalilan",
          "bn": "কালীলানের পরে বিরতি"
        },
        "p": [
          {
            "en": "A third reading moves the pause. Ad-Dahhak, in several of at-Tabari's reports, stops after qalilan, few, and ties it to the verse before: the doers of good were few among people. Then a new sentence begins, mina al-layli ma yahja'un, at night they do not sleep. He compares 57:19, where he also hears a statement end and another begin. Al-Baghawi names ad-Dahhak and Muqatil for this view: they do not sleep at night at all, but stand for prayer and worship.",
            "bn": "তৃতীয় পাঠে থামার জায়গাটাই সরে যায়। তাবারীর একাধিক বর্ণনায় দাহহাক থামেন কালীলান, অর্থাৎ অল্প, শব্দের পরে, আর একে জুড়ে দেন আগের আয়াতের সঙ্গে: মানুষের মধ্যে সৎকর্মশীলরা ছিল অল্প। এরপর শুরু হয় নতুন বাক্য, মিনাল লাইলি মা ইয়াহজাঊন, রাতে তারা ঘুমায় না। তিনি তুলনা আনেন ৫৭:১৯ থেকে, সেখানেও তিনি এক কথা শেষ হয়ে আরেক কথার শুরু শোনেন। বাগাভী এ মতে দাহহাক ও মুকাতিলের নাম নেন: তারা রাতে একেবারেই ঘুমায় না, বরং নামাজ ও ইবাদতে দাঁড়িয়ে থাকে।"
          },
          {
            "en": "Al-Qurtubi records an objection. Ya'qub al-Hadrami had reported that some pause after 'they were few' and then read on in the sense that they do sleep at night. Ibn al-Anbari calls this unsound: the verse points to how little they slept, not to how few they were, and there would be no praise in it, since all people sleep at night, unless ma is a denial. On the other readings, al-Qurtubi says, the pause falls at the end, on yahja'un.",
            "bn": "কুরতুবী এখানে একটি আপত্তি তুলে ধরেন। ইয়াকুব হাদরামী জানিয়েছিলেন, কেউ কেউ 'তারা ছিল অল্প' বলে থামেন, তারপর বাকিটা পড়েন এই অর্থে যে রাতে তারা ঘুমায়। ইবনুল আনবারী একে ভুল বলেন। আয়াত বোঝাচ্ছে তাদের ঘুম কত কম, তাদের সংখ্যা কত কম তা নয়। তা ছাড়া এতে কোনো প্রশংসাও থাকে না, কারণ রাতে তো সব মানুষই ঘুমায়, যদি না মা-কে 'না' অর্থে ধরা হয়। কুরতুবী বলেন, অন্য পাঠগুলোতে থামার জায়গা একেবারে শেষে, ইয়াহজাঊন শব্দে।"
          }
        ]
      },
      {
        "h": {
          "en": "Anas and the Evening Hours",
          "bn": "আনাসের চোখে সন্ধ্যার প্রহর"
        },
        "p": [
          {
            "en": "Anas ibn Malik (RA) places the verse early in the night. Sunan Abu Dawud (1322) records it: 'Anas said (explaining the meaning) of the following Qur'anic verse \"They used to sleep but little of the night\" (51:17): They (the people) used to pray between the Maghrib and 'Isha. The version of Yahya adds: The verse tatajafa junubuhum also means so.' These are a Companion's words explaining the verse, not a saying of the Prophet ﷺ, and Abu Dawud gives no grading with them.",
            "bn": "আনাস ইবন মালিক (রাঃ) আয়াতটিকে রাখেন রাতের শুরুর দিকে। সুনান আবু দাউদে (১৩২২) তা লিপিবদ্ধ আছে। 'তারা রাতের সামান্য অংশই ঘুমাত' (৫১:১৭), এ আয়াতের অর্থ বোঝাতে গিয়ে আনাস বলেন: 'তারা মাগরিব ও ইশার মাঝখানে নামাজ পড়ত।' ইয়াহইয়ার বর্ণনায় বাড়তি আছে: 'তাতাজাফা জুনূবুহুম আয়াতটিও তেমনই।' এগুলো আয়াতের ব্যাখ্যায় একজন সাহাবীর কথা, নবী ﷺ-এর বাণী নয়। আবু দাউদ এর সঙ্গে কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "The second verse he mentions is 32:16, and the reflection there lays out the same kind of disagreement. Al-Qurtubi gives this reading of 51:17 to Anas and Qatada together. Abu al-'Aliyah says they did not sleep between maghrib and 'isha. Muhammad ibn 'Ali, whom Ibn Kathir calls Abu Ja'far al-Baqir, says they did not sleep until they had prayed al-'atamah, the 'isha prayer. At-Tabari also lists, as a group of its own, a man of Makkah whom Qatada named, who said the verse means that prayer.",
            "bn": "দ্বিতীয় যে আয়াতের কথা এল, সেটা ৩২:১৬। সেখানকার আলোচনায় একই ধরনের মতভেদ সাজানো আছে। ৫১:১৭ আয়াতের এই ব্যাখ্যা কুরতুবী আনেন আনাস (রাঃ) ও কাতাদা দুজনের নামে। আবুল আলিয়া বলেন, মাগরিব ও ইশার মাঝখানে তারা ঘুমাত না। মুহাম্মাদ ইবন আলী, ইবন কাসীর যাঁকে আবু জাফর বাকির বলেন, তাঁর কথা: আতামা, অর্থাৎ ইশার নামাজ না পড়ে তারা ঘুমাত না। তাবারী আলাদা একটি দল হিসেবে মক্কার এক ব্যক্তির কথাও আনেন, কাতাদা যাঁর নাম বলেছিলেন। তাঁর মতে আয়াতে সেই নামাজই উদ্দেশ্য।"
          },
          {
            "en": "At-Tabari and Ibn Kathir both file these evening reports under ma as a denial: there was a little of the night, its first stretch, in which they did not sleep. What stands out is how near that is to ordinary life. It asks for no alarm and no broken sleep. It is the hour when the day's work has ended and the bed is already calling. Someone who keeps it for prayer is doing, by the explanation of Anas (RA), what this verse describes.",
            "bn": "সন্ধ্যার এই বর্ণনাগুলো তাবারী ও ইবন কাসীর দুজনেই রাখেন মা-র 'না' অর্থের নিচে: রাতের সামান্য একটা অংশ, তার প্রথম ভাগ, তারা ঘুমাত না। চোখে পড়ে, ব্যাপারটা সাধারণ জীবনের কত কাছাকাছি। এর জন্য অ্যালার্ম লাগে না, ঘুম ভাঙতেও হয় না। দিনের কাজ শেষ, বিছানা ডাকছে, সময়টা ঠিক তখনকার। যিনি এ সময়টুকু নামাজের জন্য রাখেন, আনাস (রাঃ)-এর ব্যাখ্যা অনুযায়ী তিনি সেই কাজটাই করছেন, যার বর্ণনা এ আয়াত দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Nights, and When",
          "bn": "কাদের রাত, কোন সময়ের"
        },
        "p": [
          {
            "en": "Some reports tie the verse to a time. Al-Qurtubi quotes 'Ata': this was when they were commanded to stand the night. The passage goes on to say that Abu Dharr (RA) would take a staff and lean on it, until the easing came down, and it cites the words of 73:2. That duty and its lightening are told in the reflections that open at 73:1 and 73:20. At-Tabari, introducing ad-Dahhak's reading, likewise speaks of these doers of good before the obligations were laid on them.",
            "bn": "কয়েকটি বর্ণনা আয়াতটিকে একটা সময়ের সঙ্গে বাঁধে। কুরতুবী আতার কথা আনেন: এটা তখনকার কথা, যখন তাদের রাতে দাঁড়ানোর আদেশ দেওয়া হয়েছিল। এরপর সেখানে আছে, আবু যার (রাঃ) লাঠি নিয়ে তাতে ভর দিতেন, যতক্ষণ না সহজ করার হুকুম নামল, আর উদ্ধৃত হয়েছে ৭৩:২ আয়াতের কথা। সেই দায়িত্ব আর তা হালকা হওয়ার বিবরণ আছে ৭৩:১ ও ৭৩:২০ আয়াতের আলোচনায়। দাহহাকের মতটি আনার সময় তাবারীও বলেন সেই সৎকর্মশীলদের কথা, যাদের উপর তখনো ফরজগুলো আসেনি।"
          },
          {
            "en": "Al-Qurtubi has a further report, from Mujahid: it came down about the Ansar, who would pray maghrib and 'isha in the mosque of the Prophet ﷺ and then go off to Quba'. He gives no chain for it, and the other commentaries read here do not carry it on this verse, so it is set down as a report and nothing is built on it. A similar account from Ibn Wahb is in the reflection on 51:18.",
            "bn": "কুরতুবীর কাছে মুজাহিদের আরেকটি বর্ণনা আছে: আয়াতটি নাজিল হয়েছে আনসারদের নিয়ে, যারা মাগরিব ও ইশা পড়ত নবী ﷺ-এর মসজিদে, তারপর রওনা হতো কুবার দিকে। তিনি এর কোনো সনদ দেননি। এখানে পড়া অন্য তাফসীরগুলোতেও এ আয়াতের আলোচনায় বর্ণনাটি নেই। তাই একে বর্ণনা হিসেবেই রাখা হলো, এর উপর কিছু দাঁড় করানো হলো না। ইবন ওয়াহবের কাছ থেকে কাছাকাছি একটি বিবরণ আছে ৫১:১৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Who Felt They Fell Short",
          "bn": "নিজেকে খাটো ভাবা দুজন"
        },
        "p": [
          {
            "en": "Not everyone who loved this verse found himself in it. Qatada reports that al-Ahnaf ibn Qays explained it, they slept only a little, and when he recited it said: I am not of the people of this verse. His longer weighing of his own deeds is in the reflection on 51:18. A man of Banu Tamim told Zayd ibn Aslam much the same: this is a quality I do not find in us; by Allah, little of the night do we stand.",
            "bn": "আয়াতটি যাঁরা ভালোবাসতেন, তাঁদের সবাই নিজেকে এর ভেতরে খুঁজে পাননি। কাতাদা জানান, আহনাফ ইবন কায়স এর অর্থ বলতেন, তারা সামান্যই ঘুমাত। আর আয়াতটি পড়ে বলতেন, আমি এ আয়াতের লোকদের কেউ নই। নিজের আমল নিয়ে তাঁর আরও লম্বা হিসাব আছে ৫১:১৮ আয়াতের আলোচনায়। বনু তামীমের এক ব্যক্তি যায়েদ ইবন আসলামকে প্রায় একই কথা বলেছিলেন: এ গুণ তো আমাদের মধ্যে দেখি না; আল্লাহর কসম, রাতের সামান্যই আমরা দাঁড়াই।"
          },
          {
            "en": "Zayd's answer, as his son relates it in Ibn Kathir, was gentle: good news for whoever sleeps when he is drowsy and fears Allah when he is awake. It is his own saying, not a hadith. Ma'arif al-Qur'an explains that acceptance with Allah is not necessarily tied to long waking hours at night; someone driven to sleep, who keeps from sin while awake, is also worthy of congratulation.",
            "bn": "যায়েদের জবাব ছিল কোমল। ইবন কাসীরের কাছে তাঁর ছেলের বর্ণনায় তা এ রকম: সুসংবাদ তার জন্য, যে তন্দ্রা এলে ঘুমায় আর জেগে থাকলে আল্লাহকে ভয় করে। কথাটা তাঁর নিজের, হাদীস নয়। মাআরিফুল কুরআন বুঝিয়ে বলে, আল্লাহর কাছে কবুল হওয়া কেবল দীর্ঘ রাত জাগার সঙ্গে বাঁধা নয়। ঘুম যাকে কাবু করে, অথচ জেগে থাকা অবস্থায় যে গুনাহ থেকে দূরে থাকে, সেও অভিনন্দনের যোগ্য।"
          },
          {
            "en": "A narration in Sahih al-Bukhari (212), general and not said about this verse, speaks to the same tiredness. 'Aishah (RA) reports that Allah's Messenger ﷺ said, \"If anyone of you feels drowsy while praying he should go to bed (sleep) till his slumber is over because in praying while drowsy one does not know whether one is asking for forgiveness or for a bad thing for oneself.\" Al-Bukhari placed it in his Sahih. Sleep has its place even for someone already standing in prayer.",
            "bn": "সহীহ বুখারীর একটি হাদীস (২১২) এই ক্লান্তি নিয়েই কথা বলে। হাদীসটি সাধারণ, এ আয়াত প্রসঙ্গে বলা নয়। আয়েশা (রাঃ) জানান, আল্লাহর রাসূল ﷺ বলেছেন: 'নামাজ পড়তে পড়তে তোমাদের কারও তন্দ্রা এলে সে যেন ঘুমিয়ে নেয়, যতক্ষণ না ঘুম কেটে যায়। কারণ তন্দ্রার মধ্যে নামাজ পড়লে সে জানে না, ক্ষমা চাইছে নাকি নিজের জন্য খারাপ কিছু চেয়ে বসছে।' বুখারী হাদীসটি তাঁর সহীহ গ্রন্থে এনেছেন। যিনি নামাজে দাঁড়িয়ে গেছেন, তাঁর জন্যও ঘুমের জায়গা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Share You Can Keep",
          "bn": "যেটুকু ধরে রাখা যায়"
        },
        "p": [
          {
            "en": "Ibn Kathir sets beside the verse the first words 'Abdullah ibn Salam (RA) heard from the Prophet ﷺ in Madinah, which include praying at night while people sleep. At-Tirmidhi records that narration (2485) and grades it sahih; its wording is in the reflection on 10:17. Ibn Kathir also relays a report from Ahmad on rooms in Paradise, without a grading, and nothing here rests on it. In the first, night prayer stands in company, next to greeting people with peace and feeding them.",
            "bn": "ইবন কাসীর আয়াতটির পাশে রাখেন মদীনায় নবী ﷺ-এর মুখে আবদুল্লাহ ইবন সালাম (রাঃ)-এর শোনা প্রথম কথাগুলো। তার মধ্যে আছে, মানুষ যখন ঘুমিয়ে থাকে তখন রাতে নামাজ পড়া। তিরমিযী বর্ণনাটি এনেছেন (২৪৮৫) এবং সহীহ বলেছেন। এর ভাষ্য আছে ১০:১৭ আয়াতের আলোচনায়। জান্নাতের কক্ষ নিয়ে আহমাদের একটি বর্ণনাও ইবন কাসীর আনেন, মান উল্লেখ না করে। এখানে তার উপর কিছু দাঁড় করানো হয়নি। প্রথম বর্ণনাটিতে রাতের নামাজ একা নয়, পাশেই আছে সালামের প্রসার আর মানুষকে খাওয়ানো।"
          },
          {
            "en": "The verse praises; it does not scold. None of the commentaries read here draws from it a number of hours for today's reader, or a reproach for anyone who sleeps. Someone ill, someone on a night shift, someone rocking a feverish child has no charge to answer here, and nobody should use these six words to count another person's sleep. 73:20 itself makes room for the sick and for those who travel to earn.",
            "bn": "আয়াতটি প্রশংসা করে, ধমক দেয় না। এখানে পড়া কোনো তাফসীরই এ থেকে আজকের পাঠকের জন্য ঘণ্টার হিসাব বের করেনি, ঘুমানোর জন্য কাউকে দোষও দেয়নি। যিনি অসুস্থ, যাঁর রাতের ডিউটি, যিনি জ্বরে কাতর শিশুকে কোলে নিয়ে দোলাচ্ছেন, তাঁর বিরুদ্ধে এখানে কোনো অভিযোগ নেই। এই ছয়টি শব্দ হাতে নিয়ে অন্যের ঘুম মাপতে বসাও কারও কাজ নয়। ৭৩:২০ আয়াত নিজেই জায়গা রেখেছে অসুস্থদের জন্য, আর রুজির খোঁজে যারা সফরে থাকে তাদের জন্য।"
          },
          {
            "en": "For the reader whose evening is free, the readings offer a ladder, and this last thought is a reflection, not a ruling. The lowest rung is some part of the night, however small, that seldom goes missing: a prayer before sleep, or a page recited. The highest is the night of al-Hasan's description. As-Sa'di's list shows how many things can fill either. Start where you can stay, and let 51:18 tell you how such a night should end.",
            "bn": "যাঁর সন্ধ্যাটা অবসর, এই ব্যাখ্যাগুলো তাঁর সামনে একটা মই রেখে দেয়। শেষ এই কথাটা ভাবনা, কোনো বিধান নয়। সবচেয়ে নিচের ধাপ হলো রাতের কিছু একটা অংশ, যত ছোটই হোক, যা সহজে বাদ যায় না: ঘুমের আগে একটু নামাজ, অথবা এক পাতা তিলাওয়াত। সবচেয়ে উঁচু ধাপ হাসানের বর্ণনার সেই রাত। সা'দীর তালিকা দেখায়, দুটোই কত কিছু দিয়ে ভরে তোলা যায়। যেখানে টিকে থাকতে পারবেন, সেখান থেকে শুরু করুন। এমন রাতের শেষটা কেমন হওয়া চাই, তা বলে দেবে ৫১:১৮।"
          }
        ]
      }
    ]
  },
  "51:18": {
    "sections": [
      {
        "h": {
          "en": "Three Words Before the Dawn",
          "bn": "ভোরের আগের তিনটি শব্দ"
        },
        "p": [
          {
            "en": "Wa bil-ashari hum yastaghfirun: and in the hours before dawn they would ask forgiveness. Three Arabic words close a short portrait. 51:15 placed the people of taqwa among gardens and springs, and 51:16 called them doers of good before that. 51:17 said they used to sleep but little of the night, which Ibn Kathir reads in two ways: awake for some part of every night, or asleep for only a small part of it, the reading Ibn Jarir preferred.",
            "bn": "ওয়া বিল আসহারি হুম ইয়াসতাগফিরূন: আর ভোরের আগের প্রহরগুলোতে তারা ক্ষমা চাইত। আরবিতে মাত্র তিনটি শব্দ, অথচ এগুলো দিয়েই একটা ছোট্ট ছবি পূর্ণ হয়। ৫১:১৫ মুত্তাকীদের রেখেছে বাগান আর ঝর্ণার মাঝে, ৫১:১৬ বলেছে তারা এর আগে ছিল সৎকর্মশীল। ৫১:১৭ জানিয়েছে, রাতের সামান্য অংশই তারা ঘুমাত। ইবন কাসীর এর দুই রকম ব্যাখ্যা আনেন: প্রতি রাতের কিছু অংশ তারা জেগে কাটাত, অথবা রাতের অল্প অংশই ঘুমে যেত। দ্বিতীয়টি ইবন জারীর (তাবারী) পছন্দ করেছেন।"
          },
          {
            "en": "Al-Qurtubi calls 51:18 a second praise, madh thani, after the praise of their little sleep. The Muyassar reads the two verses as one picture: these doers of good slept little of the night, praying to their Lord in humble devotion, and in the last part of the night, shortly before dawn, they asked Allah to forgive their sins. 51:19 turns to their wealth, which belongs to its own page.",
            "bn": "কুরতুবী ৫১:১৮-কে বলেন দ্বিতীয় প্রশংসা, মাদহুন সানী। প্রথম প্রশংসা ছিল তাদের কম ঘুমের। মুয়াসসার দুই আয়াতকে একসঙ্গে একটি ছবি হিসেবে পড়ে। এই সৎকর্মশীলরা রাতে অল্পই ঘুমাত, বিনয়ের সঙ্গে রবের উদ্দেশে নামাজ পড়ত। আর রাতের শেষভাগে, ফজরের ঠিক আগে, আল্লাহর কাছে নিজেদের গুনাহের ক্ষমা চাইত। ৫১:১৯ চলে যায় তাদের সম্পদের দিকে। সে আলোচনা তার নিজের পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Last Sixth of the Night",
          "bn": "রাতের শেষ ষষ্ঠাংশ"
        },
        "p": [
          {
            "en": "Ashar is the plural of sahar. At-Tabari closes his comment with Ibn Zayd's definition: as-sahar is the last sixth of the night. Ma'arif al-Qur'an gives the same measure. As-Sa'di glosses the ashar as the time just before dawn, qubayl al-fajr. Al-Qurtubi adds a word about the hour itself: the sahar is a time in which the answering of du'a is hoped for, and he refers the reader back to what he wrote under Surah Al 'Imran.",
            "bn": "আসহার শব্দটি সাহরের বহুবচন। তাবারী তাঁর আলোচনা শেষ করেন ইবন যায়দের সংজ্ঞা দিয়ে: সাহর হলো রাতের শেষ ষষ্ঠাংশ। মাআরিফুল কুরআনও একই মাপ দেয়। সা'দী আসহারের ব্যাখ্যা দেন ফজরের ঠিক আগের সময় বলে, কুবাইলাল ফাজর। কুরতুবী সময়টা নিয়ে আরেকটি কথা যোগ করেন: সাহর এমন সময়, যখন দোয়া কবুলের আশা করা যায়। এ নিয়ে বিস্তারিত তিনি সূরা আলে ইমরানে বলেছেন বলে পাঠককে সেদিকে ফিরিয়ে দেন।"
          },
          {
            "en": "That points to 3:17, which praises wal-mustaghfirina bil-ashar, those who seek forgiveness in the hours before dawn. As-Sa'di, Ibn Kathir and Ma'arif all cite it here, and as-Sa'di says that istighfar at the ashar has a merit and a distinction that no other time has. Ibn Zayd, in at-Tabari, also passes on a remark from unnamed people of knowledge linking this hour with the gates of Paradise; it has no further source, and nothing here rests on it.",
            "bn": "সে ইঙ্গিত ৩:১৭ আয়াতের দিকে, যেখানে প্রশংসা এসেছে ওয়াল মুসতাগফিরীনা বিল আসহার, শেষ রাতে যারা ক্ষমা চায় তাদের। সা'দী, ইবন কাসীর আর মাআরিফুল কুরআন তিনজনই এখানে আয়াতটি আনেন। সা'দী বলেন, শেষ রাতের ইস্তিগফারের এমন ফজিলত ও বৈশিষ্ট্য আছে, যা অন্য কোনো সময়ের নেই। তাবারীর কাছে ইবন যায়দ নাম-না-জানা কিছু আলেমের একটি কথাও পৌঁছে দেন, যাতে এ সময়কে জান্নাতের দরজার সঙ্গে জোড়া হয়েছে। এর আর কোনো সূত্র নেই, আর এ পাতার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "When Prayer Is Called Istighfar",
          "bn": "নামাজের নাম যখন ইস্তিগফার"
        },
        "p": [
          {
            "en": "At-Tabari opens by stating that the people of interpretation differed over this verse. The first group said its meaning is: and at the ashar they pray. He gives it from Ibn 'Umar, through Jabala ibn Suhaym, and from Mujahid, through Ibn Abi Najih, and in both reports the whole explanation is a single word, yusallun, they pray. Ibn Kathir reports the same from Mujahid and, in his words, more than one other. On this reading, yastaghfirun in the verse names the prayer they stood for in the last hours of the night.",
            "bn": "তাবারী শুরুতেই জানিয়ে দেন, এ আয়াতের ব্যাখ্যায় তাফসীরকারদের মধ্যে মতভেদ আছে। প্রথম দল বলেন, এর অর্থ: আর শেষ রাতে তারা নামাজ পড়ত। তিনি এ মত আনেন ইবন উমার (রাঃ) থেকে, জাবালা ইবন সুহাইমের সূত্রে, আর মুজাহিদ থেকে, ইবন আবী নাজীহের সূত্রে। দুই বর্ণনাতেই পুরো ব্যাখ্যা একটি শব্দে: ইউসাল্লূন, তারা নামাজ পড়ে। ইবন কাসীরও মুজাহিদ ও তাঁর ভাষায় আরও একাধিক জনের কাছ থেকে একই কথা আনেন। এই পাঠে আয়াতের ইয়াসতাগফিরূন শব্দটি সেই নামাজেরই নাম, যার জন্য তারা শেষ রাতে দাঁড়াত।"
          },
          {
            "en": "Ad-Dahhak's report in at-Tabari says they rise and pray, and then adds: they used to stand and sleep. He cites 73:20, where Allah tells His Messenger that his Lord knows he stands nearly two thirds of the night, or half of it, or a third, he and a group of those with him, and he explains: this part is sleep and this part is standing. Al-Qurtubi carries a different report from ad-Dahhak: it is the Fajr prayer. The two reports are kept apart here, since they do not say the same thing.",
            "bn": "তাবারীর কাছে দাহহাকের বর্ণনা বলে, তারা উঠে নামাজ পড়ত। তারপর যোগ করে: তারা দাঁড়াত, আবার ঘুমাতও। এর পক্ষে তিনি ৭৩:২০ আয়াত আনেন। সেখানে আল্লাহ তাঁর রাসূলকে জানাচ্ছেন, তাঁর রব জানেন তিনি রাতের প্রায় দুই-তৃতীয়াংশ, কখনো অর্ধেক, কখনো এক-তৃতীয়াংশ দাঁড়িয়ে কাটান, আর তাঁর সঙ্গীদের একটি দলও। দাহহাক ব্যাখ্যা করেন: এই অংশটা ঘুম, আর এই অংশটা দাঁড়ানো। কুরতুবী দাহহাক থেকে ভিন্ন আরেকটি বর্ণনা আনেন: এটা ফজরের নামাজ। দুটি বর্ণনা এক কথা বলে না, তাই এখানে আলাদা রাখা হলো।"
          },
          {
            "en": "Al-Baghawi names three more for this side, al-Kalbi, Mujahid and Muqatil: at the ashar they pray, because their prayer at the ashar was for seeking forgiveness. Al-Qurtubi, giving the view of Ibn 'Umar and Mujahid, says it from the other end: they pray at the sahar, so the prayer was called istighfar. Both explain why a verse about night prayer uses the verb of seeking forgiveness.",
            "bn": "বাগাভী এ পক্ষে আরও তিনজনের নাম নেন: কালবী, মুজাহিদ ও মুকাতিল। তাঁদের কথা, শেষ রাতে তারা নামাজ পড়ত, কারণ শেষ রাতের সেই নামাজ ছিল ক্ষমা পাওয়ার জন্য। কুরতুবী ইবন উমার (রাঃ) ও মুজাহিদের মত তুলে ধরে একই কথা উল্টো দিক থেকে বলেন: তারা সাহরের সময় নামাজ পড়ত, তাই নামাজকেই ইস্তিগফার নাম দেওয়া হয়েছে। রাতের নামাজের বর্ণনায় ক্ষমা চাওয়ার ক্রিয়া কেন এল, দুজনই তার কারণ বলে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Long Prayer, Then the Plea",
          "bn": "দীর্ঘ নামাজ, তারপর মিনতি"
        },
        "p": [
          {
            "en": "At-Tabari's second group read the verse differently: rather, it means they put off seeking forgiveness for their sins until the sahar. His report from al-Hasan pictures it: they stretched out the prayer and kept at it with energy, until the istighfar came at the sahar. Al-Qurtubi opens his own comment with al-Hasan's gloss, they seek forgiveness for their sins, and gives al-Hasan on the verse before as well: they extended the prayer from the start of the night to the sahar, then asked forgiveness at the sahar.",
            "bn": "তাবারীর দ্বিতীয় দল আয়াতটি পড়েন অন্যভাবে: বরং এর অর্থ, গুনাহের জন্য ক্ষমা চাওয়াটা তারা সাহর পর্যন্ত পিছিয়ে রাখত। হাসান থেকে তাঁর বর্ণনা ছবিটা এঁকে দেয়: তারা নামাজ লম্বা করত, উদ্যম নিয়ে লেগে থাকত, শেষে সাহরে এসে পৌঁছাত ইস্তিগফারে। কুরতুবীও নিজের আলোচনা শুরু করেন হাসানের ব্যাখ্যা দিয়ে: তারা নিজেদের গুনাহের ক্ষমা চায়। আগের আয়াত নিয়েও তিনি হাসানের কথা আনেন: রাতের শুরু থেকে সাহর পর্যন্ত তারা নামাজ দীর্ঘ করত, তারপর সাহরে ক্ষমা চাইত।"
          },
          {
            "en": "Al-Baghawi's wording from al-Hasan adds a touch of realism: they slept no more than the least of the night, and at times, when energetic, they stretched on to the sahar, and then at the ashar they took up istighfar. As-Sa'di follows this line closely. They extended their prayer to the sahar, then sat at the close of their night of standing asking Allah's forgiveness, istighfar al-mudhnib li-dhanbih, the forgiveness-seeking of a sinner for his sin. Ibn Kathir states this side too: others said they stood the night and delayed the istighfar to the ashar.",
            "bn": "বাগাভী হাসান থেকে যে ভাষ্য আনেন, তাতে বাস্তবের ছোঁয়া আরেকটু বেশি। তারা রাতের সবচেয়ে কম অংশটুকুই ঘুমাত। কখনো উদ্যম বেশি থাকলে সাহর পর্যন্ত টেনে নিত, তারপর শেষ রাতে ইস্তিগফারে মন দিত। সা'দী এই পথই অনুসরণ করেন। তারা সাহর পর্যন্ত নামাজ দীর্ঘ করত, তারপর রাতভর দাঁড়ানোর শেষে বসে আল্লাহর কাছে ক্ষমা চাইত, ইস্তিগফারুল মুযনিবি লি যানবিহি: গুনাহগার যেভাবে নিজের গুনাহের জন্য ক্ষমা চায়। ইবন কাসীরও এ পক্ষ উল্লেখ করেন: অন্যরা বলেছেন, তারা রাতে নামাজে দাঁড়াত আর ইস্তিগফার রেখে দিত শেষ রাতের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings Left Standing",
          "bn": "দুই ব্যাখ্যাই বহাল"
        },
        "p": [
          {
            "en": "At-Tabari sets out both groups with their reports and then moves on without choosing. His comment closes with Ibn Zayd's definition of the sahar, not with a verdict. Al-Qurtubi and al-Baghawi likewise give both sides and name no winner. The one sentence of weighing comes from Ibn Kathir, and it ranks rather than rejects: fa-in kana al-istighfar fi salatin fa-huwa ahsan, if the istighfar is within a prayer, that is better. He does not say that the second group is wrong.",
            "bn": "তাবারী দুই দলের মত তাদের বর্ণনাসহ সাজিয়ে দেন, তারপর কোনোটি বেছে না নিয়েই সামনে এগিয়ে যান। তাঁর আলোচনা শেষ হয় ইবন যায়দের দেওয়া সাহরের সংজ্ঞায়, কোনো রায়ে নয়। কুরতুবী আর বাগাভীও দুই পক্ষই আনেন, কাউকে জয়ী ঘোষণা করেন না। মাপজোখের একটিমাত্র বাক্য আসে ইবন কাসীরের কাছ থেকে, আর তা কোনো মতকে বাতিল করে না, শুধু একটিকে এগিয়ে রাখে: ফা ইন কানাল ইস্তিগফারু ফী সালাতিন ফাহুয়া আহসান, ইস্তিগফার যদি নামাজের ভেতরে হয়, তবে সেটা উত্তম। দ্বিতীয় দল ভুল, এমন কথা তিনি বলেন না।"
          },
          {
            "en": "So the difference stays a difference. Ibn 'Umar, Mujahid, ad-Dahhak, al-Kalbi and Muqatil take yastaghfirun as the prayer itself, offered to be forgiven. Al-Hasan, at-Tabari's second group and as-Sa'di take it as the asking that follows a long night of prayer. Both agree on the hour and on the people, those whom 51:17 describes as sleeping little. They differ only over what the verb names, and this page does not settle it.",
            "bn": "তাই মতভেদটা মতভেদ হিসেবেই থাকে। ইবন উমার (রাঃ), মুজাহিদ, দাহহাক, কালবী ও মুকাতিলের কাছে ইয়াসতাগফিরূন মানে নামাজ নিজেই, যা পড়া হতো ক্ষমা পাওয়ার আশায়। হাসান, তাবারীর দ্বিতীয় দল আর সা'দীর কাছে এর মানে দীর্ঘ রাতের নামাজের পরে মুখে ক্ষমা চাওয়া। সময় নিয়ে সবাই একমত, মানুষগুলো নিয়েও: ৫১:১৭ যাদের কম ঘুমের কথা বলেছে, তারাই। মতভেদ কেবল এখানে, ক্রিয়াটা আসলে কোন কাজের নাম। এ পাতা সে প্রশ্নের মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pardon After a Night of Worship",
          "bn": "ইবাদতের রাত শেষে ক্ষমা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an raises the question a careful reader will ask. Forgiveness is sought where there are sins, yet these are people who spent most of the night worshipping Allah. What are they asking forgiveness for? Its answer, given from Tafsir Mazhari, is that they have a true sense of Allah's majesty, dignity and splendour, and they see the shortcomings in their night-long worship. So they ask His forgiveness for not having worshipped Him as He is due. The asking grows out of the worship, not out of its absence.",
            "bn": "মনোযোগী পাঠকের মনে যে প্রশ্ন জাগে, মাআরিফুল কুরআন সেটাই তোলে। ক্ষমা তো চাওয়া হয় গুনাহ থাকলে। অথচ এরা রাতের বেশির ভাগ আল্লাহর ইবাদতে কাটিয়েছে। তাহলে তারা কীসের ক্ষমা চাইছে? তাফসীরে মাযহারী থেকে মাআরিফ এর জবাব দেয়। আল্লাহর বড়ত্ব, মর্যাদা আর মহিমা তারা সত্যিকার অর্থে বোঝে। তাই রাতভরের ইবাদতে নিজেদের কমতি তাদের চোখে পড়ে। তাঁর যেমন ইবাদত প্রাপ্য, তেমনটা করতে না পারার জন্যই তারা ক্ষমা চায়। ক্ষমা চাওয়াটা তাই জন্ম নেয় ইবাদত থেকেই, ইবাদতের অভাব থেকে নয়।"
          },
          {
            "en": "As-Sa'di's phrase sits beside that answer: people who have just finished a night of standing, asking as a sinner asks for his sin. Al-Qurtubi's label points the same way, since the istighfar is itself listed among their praises, a second madh after the first. In this portrait, asking forgiveness is not a mark against the people of taqwa. It is one of the things for which they are praised.",
            "bn": "সা'দীর কথাটা এ জবাবের পাশেই বসে। যারা সবে রাতভর দাঁড়িয়ে ইবাদত শেষ করেছে, তারা ক্ষমা চায় ঠিক যেভাবে একজন গুনাহগার নিজের গুনাহের জন্য চায়। কুরতুবীর দেওয়া নামও একই দিকে ইশারা করে: ইস্তিগফার নিজেই তাদের প্রশংসার তালিকায় উঠেছে, প্রথমটির পরে দ্বিতীয় প্রশংসা হিসেবে। এই ছবিতে ক্ষমা চাওয়া মুত্তাকীদের বিরুদ্ধে কোনো দাগ নয়। বরং এ গুণের জন্যই তাদের প্রশংসা করা হয়েছে।"
          },
          {
            "en": "Al-Qurtubi also records al-Ahnaf ibn Qays measuring himself against the verse. I set my deeds against the deeds of the people of Paradise, he said, and found a people far beyond us, whose deeds we cannot reach: they used to sleep but little of the night. I set my deeds against those of the people of the Fire and found a people with no good in them, who deny Allah's Book, His Messenger and the raising after death. And we found the best of us in rank to be a people who mixed a righteous deed with another that was bad, in the words of 9:102.",
            "bn": "কুরতুবী আরও আনেন আহনাফ ইবন কায়সের কথা, যিনি এ আয়াতের মাপে নিজেকে মেপেছিলেন। তিনি বলেন, আমি আমার আমল জান্নাতবাসীদের আমলের সামনে রাখলাম। দেখি, এমন এক দল, যারা আমাদের থেকে বহু দূর এগিয়ে, তাদের আমলের নাগাল আমরা পাই না: রাতের সামান্য অংশই তারা ঘুমাত। তারপর আমার আমল রাখলাম জাহান্নামবাসীদের আমলের সামনে। দেখি, এমন এক দল, যাদের মধ্যে কোনো কল্যাণ নেই, যারা আল্লাহর কিতাব, তাঁর রাসূল আর মৃত্যুর পরের পুনরুত্থানকে মিথ্যা বলে। আর আমাদের মধ্যে মর্যাদায় সবচেয়ে ভালো পেলাম তাদের, যারা একটি নেক আমলের সঙ্গে আরেকটি মন্দ আমল মিশিয়ে ফেলেছে, ৯:১০২ আয়াতের ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Quba' to the Prophet's Mosque",
          "bn": "কুবা থেকে মসজিদে নববী"
        },
        "p": [
          {
            "en": "Who were these people? Ibn Zayd, in at-Tabari, answers briefly: they are the believers. Al-Qurtubi records narrower reports through Ibn Wahb. In one, Ibn Wahb says the verse is about the Ansar, who used to set out early from Quba' and pray in the mosque of the Prophet ﷺ. In another, from Ibn Lahi'a from Yazid ibn Abi Habib, they drew water in buckets over the fruit trees for people of the Ansar, slept a little, then prayed at the end of the night. Neither is given as an occasion of revelation, and this page reads them as illustrations.",
            "bn": "এরা কারা? তাবারীর কাছে ইবন যায়দ সংক্ষেপে জবাব দেন: এরা মুমিনরা। কুরতুবী ইবন ওয়াহবের সূত্রে আরও সুনির্দিষ্ট বর্ণনা আনেন। একটিতে ইবন ওয়াহব বলেন, আয়াতটি আনসারদের নিয়ে, যারা খুব ভোরে কুবা থেকে রওনা হয়ে নবী ﷺ-এর মসজিদে নামাজ পড়ত। আরেকটি ইবন লাহীআ থেকে, তিনি ইয়াযীদ ইবন আবী হাবীব থেকে: তারা আনসারদের কিছু লোকের জন্য বালতি ভরে ফলের গাছে পানি দিত, তারপর অল্প একটু ঘুমাত, তারপর রাতের শেষে নামাজ পড়ত। কোনোটিকেই আয়াত নাজিলের উপলক্ষ হিসেবে পেশ করা হয়নি। এ পাতা এগুলোকে উদাহরণ হিসেবেই পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ya'qub Chooses His Hour",
          "bn": "ইয়াকুব (আঃ)-এর বেছে নেওয়া সময়"
        },
        "p": [
          {
            "en": "Ibn Zayd, in the same report in at-Tabari, turns to an earlier prophet. It reached us, he says, that when the sons of Ya'qub (AS) asked him, O our father, ask forgiveness for our sins, he answered, I will ask my Lord to forgive you, in 12:97 and 12:98, and some of the people of knowledge said that he put the istighfar off to the sahar. Ibn Kathir gives the same as the view of many of the mufassirun: he deferred them to the time of the sahar.",
            "bn": "তাবারীর কাছে একই বর্ণনায় ইবন যায়দ আগের এক নবীর কথায় যান। তিনি বলেন, আমাদের কাছে পৌঁছেছে, ইয়াকুব (আঃ)-এর ছেলেরা যখন বলল, হে আমাদের পিতা, আমাদের গুনাহের জন্য ক্ষমা চান, তিনি জবাব দিলেন, আমি আমার রবের কাছে তোমাদের জন্য ক্ষমা চাইব। ঘটনাটি ১২:৯৭ ও ১২:৯৮ আয়াতে। কিছু আলেম বলেছেন, তিনি সেই ইস্তিগফার সাহর পর্যন্ত রেখে দিয়েছিলেন। ইবন কাসীর এটাকে বহু তাফসীরকারের মত হিসেবে আনেন: তিনি তাদের বিষয়টি সাহরের সময় পর্যন্ত রেখে দিয়েছিলেন।"
          },
          {
            "en": "Read this way, his 'I will' was neither a refusal nor a reluctant delay. It was the choice of an hour: a father deciding that his plea for his sons would be made at the time that this verse and 3:17 tie to istighfar. Neither at-Tabari nor Ibn Kathir carries the report further, and this page does not either.",
            "bn": "এভাবে পড়লে তাঁর 'চাইব' কথাটা অস্বীকারও ছিল না, অনিচ্ছার দেরিও ছিল না। তিনি সময় বেছে নিয়েছিলেন। একজন পিতা ঠিক করলেন, ছেলেদের জন্য তাঁর মিনতিটা তিনি করবেন সেই সময়ে, যে সময়কে এই আয়াত ও ৩:১৭ ইস্তিগফারের সঙ্গে জুড়ে দিয়েছে। তাবারী বা ইবন কাসীর কেউই বর্ণনাটিকে এর বেশি টানেন না, এ পাতাও টানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Seeking My Forgiveness?",
          "bn": "কে আমার কাছে ক্ষমা চাইছে?"
        },
        "p": [
          {
            "en": "Ibn Kathir says it is established in the Sahih collections and others, from a number of Companions, that the Messenger of Allah ﷺ spoke of the last third of the night, and al-Baghawi gives it with his own chain from Abu Hurayrah. In al-Bukhari (no. 1145), from Abu Hurayrah: Allah's Messenger ﷺ said, \"Our Lord, Blessed and Exalted, descends every night to the nearest heaven when the last third of the night remains, saying: Who is calling upon Me, that I may answer him? Who is asking of Me, that I may give him? Who is seeking My forgiveness, that I may forgive him?\"",
            "bn": "ইবন কাসীর বলেন, সহীহ গ্রন্থগুলোতে ও অন্যত্র একাধিক সাহাবী থেকে প্রমাণিত যে আল্লাহর রাসূল ﷺ রাতের শেষ তৃতীয়াংশ নিয়ে কথা বলেছেন। বাগাভী নিজের সনদে আবু হুরায়রা (রাঃ) থেকে হাদীসটি আনেন। বুখারীতে (নং ১১৪৫) আবু হুরায়রা (রাঃ) থেকে বর্ণিত, আল্লাহর রাসূল ﷺ বলেছেন: \"আমাদের রব, যিনি বরকতময় ও মহান, প্রতি রাতে নিকটতম আসমানে নেমে আসেন, যখন রাতের শেষ তৃতীয়াংশ বাকি থাকে। তিনি বলেন: কে আমাকে ডাকছে, আমি তার ডাকে সাড়া দেব? কে আমার কাছে চাইছে, আমি তাকে দেব? কে আমার কাছে ক্ষমা চাইছে, আমি তাকে ক্ষমা করব?\""
          },
          {
            "en": "Al-Bukhari placed it in his Sahih. It is a general narration about the night, not said about this verse; the commentators set it beside 51:18 because it names the same hour and the same act. Its last question uses the verse's own verb, yastaghfiruni, and the last sixth that Ibn Zayd gives for the sahar lies within the last third it names. It is quoted here as worded, with nothing added.",
            "bn": "বুখারী হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন। এটা রাত নিয়ে একটি সাধারণ বর্ণনা, এ আয়াত উপলক্ষে বলা হয়নি। তাফসীরকারেরা একে ৫১:১৮-এর পাশে আনেন, কারণ এতে একই সময় আর একই কাজের কথা। এর শেষ প্রশ্নে আয়াতের ক্রিয়াটিই এসেছে, ইয়াসতাগফিরুনী। আর ইবন যায়দ সাহরের যে মাপ দেন, রাতের শেষ ষষ্ঠাংশ, তা হাদীসে বলা শেষ তৃতীয়াংশের ভেতরেই পড়ে। হাদীসটি এখানে যেমন বর্ণিত তেমনই উদ্ধৃত হলো, কিছু যোগ করা হয়নি।"
          },
          {
            "en": "Al-Baghawi brings two more narrations through al-Bukhari. In the first, Ibn 'Abbas describes how the Prophet ﷺ, rising at night for tahajjud, began with long praise of Allah and, near its end, asked forgiveness for what he had sent ahead and held back, concealed and disclosed (al-Bukhari, no. 1120). Ibn Kathir, on 51:17, also brings a report from 'Abdullah ibn Salam and one recorded by Ahmad from 'Abdullah ibn 'Umar, one on the first words he heard from the Prophet ﷺ in Madinah, the other on rooms in Paradise. He gives no grading for them, they belong to 51:17, and nothing here is built on them.",
            "bn": "বাগাভী বুখারীর সূত্রে আরও দুটি হাদীস আনেন। প্রথমটিতে ইবন আব্বাস (রাঃ) বর্ণনা করেন, নবী ﷺ রাতে তাহাজ্জুদের জন্য উঠে আল্লাহর দীর্ঘ প্রশংসা দিয়ে শুরু করতেন, আর শেষের দিকে আগে-পরে করা, গোপনে ও প্রকাশ্যে করা সবকিছুর জন্য ক্ষমা চাইতেন (বুখারী, নং ১১২০)। ইবন কাসীর ৫১:১৭ আয়াতের আলোচনায় আরও দুটি বর্ণনা আনেন: একটি আবদুল্লাহ ইবন সালাম (রাঃ) থেকে, অন্যটি আহমাদের সংকলনে আবদুল্লাহ ইবন উমার (রাঃ) থেকে। প্রথমটি মদীনায় নবী ﷺ-এর মুখে শোনা প্রথম কথাগুলো নিয়ে, দ্বিতীয়টি জান্নাতের কিছু কক্ষ নিয়ে। তিনি এগুলোর কোনো মান উল্লেখ করেন না, এগুলো ৫১:১৭-এর আলোচনার অংশ, আর এখানে এগুলোর উপর কিছুই দাঁড় করানো হয়নি।"
          },
          {
            "en": "In the second narration al-Baghawi brings, 'Ubada reports that the Prophet ﷺ said: \"Whoever wakes in the night and says: none has the right to be worshipped but Allah alone, without partner; His is the dominion and His the praise, and He has power over all things. Praise be to Allah, glory be to Allah, none has the right to be worshipped but Allah, Allah is greatest, and there is no might nor power except with Allah; and then says, O Allah, forgive me, or makes du'a, is answered. And if he performs wudu and prays, his prayer is accepted\" (al-Bukhari, no. 1154).",
            "bn": "বাগাভীর আনা দ্বিতীয় হাদীসে উবাদা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"যে রাতে জেগে উঠে বলে: আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি এক, তাঁর কোনো শরিক নেই, রাজত্ব তাঁরই, প্রশংসা তাঁরই, তিনি সব কিছুর উপর ক্ষমতাবান। সব প্রশংসা আল্লাহর, আল্লাহ পবিত্র, আল্লাহ ছাড়া কোনো ইলাহ নেই, আল্লাহ সবচেয়ে বড়, আল্লাহর সাহায্য ছাড়া কোনো শক্তি ও সামর্থ্য নেই; তারপর বলে, হে আল্লাহ, আমাকে ক্ষমা করুন, কিংবা দোয়া করে, তার দোয়া কবুল হয়। আর যদি অজু করে নামাজ পড়ে, তার নামাজ কবুল হয়\" (বুখারী, নং ১১৫৪)।"
          }
        ]
      }
    ]
  },
  "51:20-21": {
    "sections": [
      {
        "h": {
          "en": "After the Night Worshippers",
          "bn": "রাতজাগা বান্দাদের পরে"
        },
        "p": [
          {
            "en": "Surah adh-Dhariyat has just drawn the people of taqwa. In 51:15 they are among gardens and springs, and Ibn Kathir reads 51:17 to 51:19 as the deeds behind that reward: little sleep at night, asking forgiveness in the hours before dawn, and a due in their wealth for the asker and the deprived. Then come two short lines of four Arabic words each: wa fil-ardi ayatun lil-muqinin, wa fi anfusikum, a-fa-la tubsirun. On the earth are signs for the certain, and in yourselves. Will you not then see?",
            "bn": "সূরা আয-যারিয়াত এইমাত্র মুত্তাকীদের ছবি এঁকেছে। ৫১:১৫ আয়াতে তারা জান্নাত আর ঝর্ণাধারার মাঝে। ইবন কাসীর ৫১:১৭ থেকে ৫১:১৯ পর্যন্ত আয়াতগুলোকে পড়েন সেই পুরস্কারের পেছনের আমল হিসেবে: রাতে অল্প ঘুম, ভোররাতে ইস্তিগফার, আর সম্পদে প্রার্থী ও বঞ্চিতের হক। এরপর আসে দুটি ছোট আয়াত, প্রতিটিতে চারটি করে আরবি শব্দ: ওয়া ফিল আরদি আয়াতুল লিল মূকিনীন, ওয়া ফী আনফুসিকুম, আফালা তুবসিরূন। নিশ্চিত বিশ্বাসীদের জন্য পৃথিবীতে আছে নিদর্শন, আর তোমাদের নিজেদের মধ্যেও। তবু কি তোমরা দেখবে না?"
          },
          {
            "en": "Why the turn to evidence here? Al-Qurtubi answers in a single clause: having mentioned the matter of the two parties, He made clear that the earth holds marks pointing to His power to raise the dead and gather them. Ma'arif al-Qur'an reads the turn the same way. After the deniers and then the righteous, attention goes back to those who doubt the Day of Judgment, and it links these lines to 51:8, you are in differing speech. The next verse, 51:22, lifts the eye to the sky, where your provision is and what you are promised.",
            "bn": "প্রমাণের প্রসঙ্গ ঠিক এখানে কেন? কুরতুবী এক বাক্যে উত্তর দেন: দুই দলের কথা বলার পর আল্লাহ জানিয়ে দিলেন, পৃথিবীতে এমন আলামত আছে যা মৃতদের উঠিয়ে একত্র করার ক্ষমতার দিকে ইশারা করে। মাআরিফুল কুরআনও মোড়টা এভাবেই পড়ে। প্রথমে অস্বীকারকারী, তারপর নেককার, এরপর দৃষ্টি আবার ফেরে কিয়ামত নিয়ে যারা সন্দেহ করে তাদের দিকে। এ দুই আয়াতকে সে জুড়ে দেয় ৫১:৮ আয়াতের সঙ্গে: তোমরা তো পরস্পরবিরোধী কথায় পড়ে আছ। পরের আয়াত ৫১:২২ চোখ তোলে আকাশের দিকে, যেখানে তোমাদের রিযিক আর তোমাদের প্রতিশ্রুত বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Ground Holds",
          "bn": "মাটির বুকে যা কিছু আছে"
        },
        "p": [
          {
            "en": "Ibn Kathir fills the word ayat with an inventory. The earth holds signs of its Creator's greatness and dazzling power in what He has scattered across it: kinds of plants and animals, the spread-out ground and the mountains, the wastes, the rivers and the seas. Then, still under the earth verse, he moves to people: the differences of their tongues and colours, the wills and powers built into them, the gaps between their minds, their understanding and their movements, and their happiness and misery.",
            "bn": "আয়াত শব্দটিকে ইবন কাসীর ভরে দেন এক লম্বা তালিকায়। পৃথিবীর বুকে আল্লাহ যা ছড়িয়ে দিয়েছেন, তাতেই আছে স্রষ্টার মহিমা আর চোখধাঁধানো কুদরতের নিদর্শন: নানা জাতের উদ্ভিদ ও প্রাণী, বিছানো ভূমি ও পাহাড়, বিরান প্রান্তর, নদী আর সাগর। তারপর পৃথিবীর আয়াতের আলোচনাতেই তিনি মানুষের কথায় আসেন। মানুষের ভাষা আর গায়ের রঙের ভিন্নতা, তাদের ভেতরে গেঁথে দেওয়া ইচ্ছা আর শক্তি, বুদ্ধি, বোধ ও চলাফেরায় তাদের ফারাক, তাদের সৌভাগ্য আর দুর্ভাগ্য, সবই এই তালিকায়।"
          },
          {
            "en": "His list ends inside the body, with the wisdom of setting each organ in the place where it is needed, and then he writes: and for this reason He said, and in yourselves. As-Sa'di keeps to the land. The verse covers the earth itself and what is on it, mountains, seas, rivers, trees and plants, and these guide whoever reflects on them to their Creator's greatness, the breadth of His dominion, His all-embracing kindness and His knowledge of the outward and the inward.",
            "bn": "তালিকাটি শেষ হয় দেহের ভেতরে: প্রতিটি অঙ্গকে ঠিক সেই জায়গায় বসানোর হিকমত, যেখানে তার প্রয়োজন। তারপর তিনি লেখেন, এ কারণেই আল্লাহ বললেন, আর তোমাদের নিজেদের মধ্যেও। সা'দী থাকেন জমিনের কথায়। তাঁর মতে আয়াতটি পৃথিবী নিজে এবং তার ওপরের সবকিছুকে শামিল করে: পাহাড়, সাগর, নদী, গাছ আর উদ্ভিদ। যে এগুলো নিয়ে চিন্তা করে, এরা তাকে পৌঁছে দেয় স্রষ্টার মহিমা, তাঁর রাজত্বের বিশালতা, তাঁর সর্বব্যাপী অনুগ্রহ আর প্রকাশ্য-গোপন সবকিছু ঘিরে থাকা জ্ঞানের দিকে।"
          },
          {
            "en": "Al-Baghawi's list is shorter and carries a condition: signs for the certain when they travel through it, in mountains, seas, trees, fruits and the kinds of plants. Ma'arif al-Qur'an explains why the earth is singled out when signs fill the heavens as well. Those on earth are named, it says, because they lie closest to human experience; a person lives among them and moves about among them. The following verse, it adds, then speaks of man himself, who is required to ponder his own body, its limbs and its organs.",
            "bn": "বাগাভীর তালিকা ছোট, তবে তাতে একটা শর্ত আছে: নিশ্চিত বিশ্বাসীদের জন্য নিদর্শন, যখন তারা পৃথিবীতে ভ্রমণ করে। পাহাড়, সাগর, গাছ, ফল আর নানা প্রকার উদ্ভিদে। আকাশও তো নিদর্শনে ভরা, তবু এখানে শুধু পৃথিবীর কথা কেন, মাআরিফুল কুরআন তার ব্যাখ্যা দেয়। পৃথিবীর নিদর্শনগুলো মানুষের অভিজ্ঞতার সবচেয়ে কাছে। মানুষ এগুলোর মাঝেই থাকে, এগুলোর মাঝেই চলাফেরা করে। এরপর, সে যোগ করে, পরের আয়াত কথা বলে মানুষকে নিয়েই। নিজের দেহ, তার হাত-পা আর অঙ্গপ্রত্যঙ্গ নিয়ে ভাবার দায় তার ওপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Lessons Met on the Road",
          "bn": "পথ চলতে চোখে পড়া শিক্ষা"
        },
        "p": [
          {
            "en": "At-Tabari glosses ayat as 'ibar wa 'izat, lessons and admonitions, for the people of certainty about the reality of what they witness and see as they travel the land, and he says the people of interpretation said the same. He then gives Qatadah by two chains. In one, Qatadah calls the earth a place of lesson for whoever takes the lesson. In the other, whoever travels in Allah's earth sees lessons and mighty signs. Al-Muyassar uses the same pairing: lessons and clear proofs of the power of the earth's Creator.",
            "bn": "তাবারী আয়াত শব্দের ব্যাখ্যা করেন ইবার ওয়া ইযাত দিয়ে, অর্থাৎ শিক্ষা আর উপদেশ। এগুলো তাদের জন্য, যারা পৃথিবীতে ভ্রমণ করার সময় যা দেখে আর প্রত্যক্ষ করে, তার বাস্তবতায় দৃঢ় বিশ্বাস রাখে। তিনি বলেন, তাফসীরের আলেমরাও এমনই বলেছেন। তারপর দুটি সনদে কাতাদার কথা আনেন। একটিতে কাতাদা পৃথিবীকে বলেন শিক্ষা গ্রহণের জায়গা, যে শিক্ষা নিতে চায় তার জন্য। অন্যটিতে বলেন, যে আল্লাহর জমিনে ভ্রমণ করে, সে দেখে নানা শিক্ষা আর বিরাট বিরাট নিদর্শন। মুয়াসসারও একই জোড়া শব্দ ব্যবহার করে: পৃথিবীর স্রষ্টার কুদরতের শিক্ষা আর স্পষ্ট প্রমাণ।"
          },
          {
            "en": "Al-Qurtubi names three such marks, all pointing to the resurrection. Plants come back after they have become dry chaff. Provision has been measured out in the earth as a support for living creatures. And people travel through lands where they see the traces of the ruin that came down on the nations who denied. Al-Baghawi closes his gloss on the next verse with the same horizon: Muqatil reads its question as, do you not see how He created you, so that you come to know His power to raise you again?",
            "bn": "কুরতুবী এমন তিনটি আলামতের নাম করেন, আর তিনটিই পুনরুত্থানের দিকে ইশারা করে। শুকিয়ে খড়কুটো হয়ে যাওয়ার পরও উদ্ভিদ আবার ফিরে আসে। পৃথিবীতে খাদ্য মেপে রাখা হয়েছে, প্রাণীদের টিকে থাকার অবলম্বন হিসেবে। আর মানুষ এমন সব জনপদে ঘোরে, যেখানে চোখে পড়ে মিথ্যারোপকারী জাতিগুলোর ওপর নেমে আসা ধ্বংসের চিহ্ন। পরের আয়াতের ব্যাখ্যাও বাগাভী শেষ করেন এই দিগন্তে। মুকাতিল আয়াতের প্রশ্নটি পড়েন এভাবে: তোমরা কি দেখো না তিনি তোমাদের কীভাবে সৃষ্টি করেছেন, যাতে বুঝতে পারো আবার জীবিত করার ক্ষমতাও তাঁর আছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Certain Are Named",
          "bn": "ইয়াকীনওয়ালাদের নাম কেন"
        },
        "p": [
          {
            "en": "Why lil-muqinin, for the certain, when the earth lies open to everyone? Al-Qurtubi defines the muqinun as those who know and have verified the oneness of their Lord and the truth of their Prophet's prophethood. He singled them out by name, he says, because they are the ones who benefit from those signs and reflect on them. Al-Muyassar's definition is close: the people of certainty that Allah alone is the true God with no partner, who affirm His Messenger ﷺ.",
            "bn": "পৃথিবী তো সবার চোখের সামনে খোলা, তবু লিল মূকিনীন, নিশ্চিত বিশ্বাসীদের জন্য, বলা হলো কেন? কুরতুবীর সংজ্ঞায় মূকিনরা হলেন তারা, যারা নিজের রবের একত্ব আর নিজের নবীর নবুওয়াতের সত্যতা জেনেছেন এবং যাচাই করে পাকা করেছেন। তাঁর মতে আল্লাহ বিশেষ করে তাদের নাম নিয়েছেন, কারণ এই নিদর্শন থেকে উপকার পায় তারাই, আর তারাই এগুলো নিয়ে গভীরভাবে ভাবে। মুয়াসসারের সংজ্ঞাও কাছাকাছি: যারা নিশ্চিত যে একমাত্র আল্লাহই সত্য ইলাহ, তাঁর কোনো শরীক নেই, আর যারা তাঁর রাসূল ﷺ-কে সত্য বলে মানে।"
          },
          {
            "en": "Ma'arif al-Qur'an records two readings of who stands in view. Its own reading, given above, is that the lines turn back to the deniers and invite them to ponder signs that testify to the Creator's might and boundless power, so that they stop denying the Day of Judgment. It then reports the view of Tafsir Mazhari: this verse too describes the believers and the righteous, and the muqinin are the same God-fearing people named earlier in the passage. On that reading they keep pondering the signs on earth and in their own beings, and their belief grows.",
            "bn": "আয়াতের সামনে কারা দাঁড়িয়ে, এ নিয়ে মাআরিফুল কুরআন দুটি পাঠ উল্লেখ করে। তার নিজের পাঠ আগেই এসেছে: আয়াত দুটি আবার অস্বীকারকারীদের দিকে ফেরে, স্রষ্টার শক্তি আর অসীম কুদরতের সাক্ষী নিদর্শনগুলো নিয়ে তাদের ভাবতে ডাকে, যাতে তারা কিয়ামত অস্বীকার করা ছেড়ে দেয়। তারপর সে তাফসীরে মাযহারীর মত জানায়। সে মতে এ আয়াতও মুমিন ও নেককারদের গুণের বর্ণনা, আর মূকিনীন হলেন আগে উল্লেখ করা সেই মুত্তাকীরাই। এ পাঠে তারা পৃথিবীতে আর নিজেদের সত্তায় ছড়ানো নিদর্শন নিয়ে ভাবতেই থাকেন, আর তাতে তাদের ঈমান বাড়ে।"
          },
          {
            "en": "Mazhari's reading leans on another verse, which Ma'arif al-Qur'an quotes in support: they reflect on the creation of the heavens and the earth, from 3:191, a passage with its own article. Ma'arif gives both readings and leaves them standing side by side. One makes these lines an appeal to the doubter. The other makes them part of the portrait of the God-fearing in the preceding verses: people who keep turning these signs over in thought and grow in belief by doing so.",
            "bn": "মাযহারীর পাঠ আরেকটি আয়াতের ওপর ভর দেয়, মাআরিফুল কুরআন সমর্থনে যা উদ্ধৃত করে: তারা আসমান ও জমিনের সৃষ্টি নিয়ে চিন্তা করে। আয়াতটি ৩:১৯১, যার আলাদা প্রবন্ধ আছে। মাআরিফ দুটি পাঠই রাখে, কোনোটিকে বাদ দেয় না। একটি পাঠে এ দুই আয়াত সন্দেহকারীর প্রতি আহ্বান। অন্য পাঠে আয়াত দুটি আগের আয়াতগুলোর মুত্তাকীদের ছবিরই অংশ: তারা এই নিদর্শনগুলো নিয়ে বারবার ভাবেন, আর তাতেই তাদের বিশ্বাস বাড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Clause, Two Places",
          "bn": "এক বাক্যে দুই জায়গা"
        },
        "p": [
          {
            "en": "The second verse does not repeat the word ayat. It reads only wa fi anfusikum, and in yourselves, and leans on the clause before it. Al-Qurtubi records, under it is said, the full sentence this implies: and in the earth and in yourselves are signs for the certain. Al-Baghawi simply supplies the word, in yourselves are signs, and al-Muyassar widens the phrase to in the creation of yourselves. The address changes as well. The first verse speaks of the certain in the third person; the second turns to you and ends on a question.",
            "bn": "দ্বিতীয় আয়াতে আয়াত শব্দটি আর আসেনি। শুধু আছে ওয়া ফী আনফুসিকুম, আর তোমাদের নিজেদের মধ্যে, আর এটুকু ভর দিয়ে আছে আগের বাক্যের ওপর। কুরতুবী 'বলা হয়' কথাটি দিয়ে পুরো বাক্যটা কী দাঁড়ায় তা লেখেন: পৃথিবীতে আর তোমাদের নিজেদের মধ্যে নিশ্চিত বিশ্বাসীদের জন্য নিদর্শন আছে। বাগাভী শুধু শব্দটা বসিয়ে দেন: তোমাদের নিজেদের মধ্যে নিদর্শন আছে। মুয়াসসার কথাটাকে আরেকটু খুলে বলে: তোমাদের নিজেদের সৃষ্টির মধ্যে। সম্বোধনও বদলে যায়। প্রথম আয়াত নিশ্চিত বিশ্বাসীদের কথা বলে তাদের অনুপস্থিতিতে, দ্বিতীয়টি সরাসরি তোমাদের দিকে ফেরে, আর শেষ হয় একটি প্রশ্নে।"
          },
          {
            "en": "What exactly in the self? At-Tabari says the people of interpretation differed. Some said it is the passage of waste and urine: in it is a lesson for you and a proof of your Lord. He gives this from 'Abdullah ibn az-Zubayr by two chains, and al-Qurtubi adds Mujahid to the same view. Al-Baghawi has Ibn az-Zubayr explain it: a person eats and drinks through one entrance, and it leaves by two ways. Al-Qurtubi quotes as-Sa'ib ibn Sharik in the same vein: even if he drank pure milk, both water and waste would come out of it.",
            "bn": "নিজের মধ্যে ঠিক কোন নিদর্শন? তাবারী বলেন, এ নিয়ে তাফসীরের আলেমদের মতভেদ আছে। কারও মতে তা মল-মূত্র বের হওয়ার পথ। তাতে তোমাদের জন্য শিক্ষা আছে, আছে তোমাদের রবের প্রমাণ। এ মত তিনি আবদুল্লাহ ইবন যুবায়র (রাঃ) থেকে দুটি সনদে আনেন, আর কুরতুবী একই মতে মুজাহিদের নাম যোগ করেন। বাগাভীর বর্ণনায় ইবন যুবায়র (রাঃ) কথাটা খুলে বলেন: মানুষ খায় আর পান করে একটি পথ দিয়ে, আর তা বের হয় দুটি পথে। কুরতুবী একই ধারায় সায়িব ইবন শারীকের কথা আনেন: খাঁটি দুধ পান করলেও তা থেকে পানি আর মল দুটোই বের হতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing, Sight and a Heart",
          "bn": "শ্রবণ, দৃষ্টি আর হৃদয়"
        },
        "p": [
          {
            "en": "Others, at-Tabari continues, said the meaning is that Allah's levelling of the joints of your bodies and your limbs is a proof that you were created to worship Him. He gives Ibn Zayd, who recited 30:20, among His signs is that He created you from dust and then you are human beings spreading out, and said: in us are many signs, this hearing, sight, tongue and heart. And this speech a person stammers out. The heart is only a lump of flesh inside him in which Allah places the intellect. Does anyone know what that intellect is, what it is like, or how?",
            "bn": "তাবারী আরও বলেন, অন্যদের মতে অর্থ হলো: আল্লাহ তোমাদের দেহের গাঁট আর অঙ্গপ্রত্যঙ্গ যে সুষমভাবে বানিয়েছেন, তা প্রমাণ করে তোমাদের সৃষ্টি তাঁর ইবাদতের জন্য। এখানে তিনি ইবন যায়দের কথা আনেন। ইবন যায়দ ৩০:২০ আয়াত পড়লেন: তাঁর নিদর্শনের মধ্যে এটাও যে তিনি তোমাদের মাটি থেকে সৃষ্টি করেছেন, তারপর তোমরা মানুষ হয়ে ছড়িয়ে পড়ছ। তারপর বললেন, আমাদের মধ্যেই অনেক নিদর্শন: এই শোনা, দেখা, জিহ্বা আর হৃদয়। মুখ দিয়ে জড়িয়ে জড়িয়ে বেরোনো এই কথাও। হৃদয় তো তার পেটের ভেতরের এক টুকরো মাংস, যাতে আল্লাহ বুদ্ধি রেখে দেন। কেউ কি জানে সেই বুদ্ধি কী, তার স্বরূপ কী, তা কেমন?"
          },
          {
            "en": "At-Tabari then states his own preference, wider than either view: in yourselves too, O people, are signs and lessons that guide you to the oneness of your Maker and show that you have no god besides Him, since nothing else is able to create as He created you. Qatadah, quoted by Ibn Kathir, lands near Ibn Zayd: whoever reflects on the creation of his own self knows that he was created, and his joints made supple, only for worship. Al-Qurtubi gives Qatadah's line in two halves, the earth for the traveller and the self for whoever reflects.",
            "bn": "এরপর তাবারী নিজের পছন্দের মত জানান, যা দুটি মতের চেয়েই প্রশস্ত। হে মানুষ, তোমাদের নিজেদের মধ্যেও আছে নিদর্শন আর শিক্ষা, যা তোমাদের পথ দেখায় তোমাদের স্রষ্টার একত্বের দিকে, আর জানিয়ে দেয় তিনি ছাড়া তোমাদের কোনো ইলাহ নেই। কারণ তিনি যেভাবে তোমাদের সৃষ্টি করেছেন, তেমন সৃষ্টি করার সাধ্য আর কারও নেই। ইবন কাসীরের উদ্ধৃতিতে কাতাদা ইবন যায়দের কাছাকাছি পৌঁছান: যে নিজের সৃষ্টি নিয়ে ভাবে, সে বোঝে তাকে সৃষ্টি করা হয়েছে, আর তার গাঁটগুলো নরম করা হয়েছে, শুধু ইবাদতের জন্য। কুরতুবী কাতাদার কথাটা দুই ভাগে আনেন: পৃথিবী ভ্রমণকারীর জন্য, নিজের সত্তা চিন্তাশীলের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Youth, Grey Hair and Joints",
          "bn": "যৌবন, পাকা চুল আর গাঁট"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers the widest range. As-Suddi: in your life and death, and in the food that goes in and comes out. Al-Hasan: in old age after youth, weakness after strength, grey hair after black. Under it is said come the stages from a drop to the breathing of the spirit, the variety of tongues, colours and forms, hearts and the minds set in them, speech and the places where letters are formed, and joints made for bending. If one stiffens, helplessness comes. His verdict: all of it is meant in taking the lesson.",
            "bn": "সবচেয়ে বিস্তৃত সংগ্রহ কুরতুবীর। সুদ্দী বলেন: তোমাদের জীবন আর মৃত্যুতে, আর যে খাবার ঢোকে আর বের হয় তাতে। হাসান বলেন: যৌবনের পর বার্ধক্যে, শক্তির পর দুর্বলতায়, কালো চুলের পর পাকা চুলে। 'বলা হয়' কথাটির অধীনে আসে ফোঁটা থেকে রূহ ফুঁকে দেওয়া পর্যন্ত সৃষ্টির ধাপগুলো, ভাষা, রং আর চেহারার বৈচিত্র্য, হৃদয় আর তাতে বসানো বুদ্ধি, কথা আর হরফ উচ্চারণের জায়গাগুলো, আর বাঁকানোর জন্য বানানো গাঁট। এর একটিও শক্ত হয়ে গেলে অক্ষমতা নেমে আসে। তাঁর সিদ্ধান্ত: শিক্ষা নেওয়ার বেলায় এর সবই উদ্দেশ্য।"
          },
          {
            "en": "Al-Baghawi lists the same stages and adds 'Ata from Ibn 'Abbas: the differences of tongues, forms, colours and temperaments. Al-Qurtubi recalls his comment on the verse of tawhid in al-Baqarah, that nothing in the human body, the small world, lacks a counterpart in the great world. Ma'arif al-Qur'an calls man the universe in miniature and walks through the phases from the womb to old age, closing on 23:14, so blessed is Allah, the best of creators. A person meets all this, it says, within himself, day and night.",
            "bn": "বাগাভীও একই ধাপগুলো গুনে যান, আর যোগ করেন ইবন আব্বাস (রাঃ) থেকে আতার বর্ণনা: ভাষা, চেহারা, রং আর স্বভাবের ভিন্নতা। কুরতুবী মনে করিয়ে দেন সূরা বাকারার তাওহীদের আয়াতে তাঁর আলোচনার কথা। সেখানে তিনি বলেছিলেন, মানুষের দেহ এক ছোট জগৎ, আর তাতে এমন কিছু নেই যার জোড়া বড় জগতে নেই। মাআরিফুল কুরআন মানুষকে বলে ক্ষুদ্র আকারের বিশ্বজগৎ। মাতৃগর্ভ থেকে বার্ধক্য পর্যন্ত ধাপে ধাপে এগিয়ে সে থামে ২৩:১৪ আয়াতে: অতএব মহিমাময় আল্লাহ, শ্রেষ্ঠ স্রষ্টা। তার কথায়, এসব মানুষ বাইরে থেকে নয়, নিজের ভেতরেই দিনরাত অনুভব করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question About Looking",
          "bn": "চোখ মেলে দেখার প্রশ্ন"
        },
        "p": [
          {
            "en": "A-fa-la tubsirun: will you not then see? At-Tabari reads it as, do you not look into that and think about it, and so know the reality of your Creator's oneness? Al-Qurtubi says the seeing meant is the sight of the heart, so that they come to know the perfection of His power. Al-Muyassar hears a reproach in it: have you grown heedless of these signs, so that you do not see them and take a lesson? Al-Qurtubi also records, under it is said, that the sign in the self is the helpless man's success and the resolute man's deprivation.",
            "bn": "আফালা তুবসিরূন: তবু কি তোমরা দেখবে না? তাবারী পড়েন এভাবে: তোমরা কি এ নিয়ে তাকিয়ে দেখো না, ভেবে দেখো না, যাতে তোমাদের স্রষ্টার একত্বের বাস্তবতা জানতে পারো? কুরতুবীর মতে এখানে দেখা মানে অন্তরের দৃষ্টি, যাতে তারা তাঁর কুদরতের পূর্ণতা চিনতে পারে। মুয়াসসার এর মধ্যে তিরস্কার শোনে: তোমরা কি এসব নিদর্শন থেকে গাফেল হয়ে গেছ, তাই দেখছ না, শিক্ষাও নিচ্ছ না? কুরতুবী 'বলা হয়' দিয়ে আরেকটি মতও রাখেন: নিজের মধ্যের নিদর্শন হলো অক্ষমের সফলতা আর বিচক্ষণের বঞ্চনা।"
          },
          {
            "en": "Ma'arif al-Qur'an calls the closing words a rhetorical question and draws a modest conclusion from it. A person need not be very intelligent to grasp these facts of life, it says; if his sight is intact he can arrive at the right conclusion. As-Sa'di, briefest of all, names what the looking should find. In the servant's own self, as on the earth, there are lessons, wisdom and mercy which show that Allah alone is the One, the Single, as-Samad, and that He did not create His creation aimlessly, left to itself.",
            "bn": "মাআরিফুল কুরআন শেষ কথাটিকে বলে অলংকারপূর্ণ প্রশ্ন, যার উত্তর জানাই আছে। আর তা থেকে সে খুব সাদামাটা একটা সিদ্ধান্ত টানে। জীবনের এই বাস্তবতা বুঝতে মানুষকে খুব বুদ্ধিমান হতে হয় না। চোখ ঠিক থাকলেই সে সঠিক সিদ্ধান্তে পৌঁছাতে পারে। সবচেয়ে সংক্ষেপে বলেন সা'দী, আর বলে দেন দেখলে কী পাওয়া উচিত। পৃথিবীর মতো বান্দার নিজের সত্তাতেও আছে শিক্ষা, হিকমত আর রহমত। এগুলো দেখিয়ে দেয়, আল্লাহ একাই আহাদ, একক, সামাদ, আর তিনি সৃষ্টিকে উদ্দেশ্যহীন, লাগামছাড়া করে বানাননি।"
          },
          {
            "en": "None of the fetched commentaries attaches a hadith to these two verses. The purpose that Qatadah and Ibn Zayd find in the body appears in the surah's own words later: 51:56, I did not create the jinn and mankind except to worship Me. Before that, 51:47 to 51:49 return to the sky built with might, the earth spread out, and pairs made of every thing. And 51:22, straight after these lines, turns upward to the sky. The earth, the self and the sky are set side by side, and the question asked here is simply whether we look.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ দুই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। কাতাদা আর ইবন যায়দ দেহের মধ্যে যে উদ্দেশ্য খুঁজে পান, সূরাটি পরে নিজের ভাষাতেই তা বলে দেয়, ৫১:৫৬ আয়াতে: আমি জিন আর মানুষকে কেবল আমার ইবাদতের জন্যই সৃষ্টি করেছি। তার আগে ৫১:৪৭ থেকে ৫১:৪৯ আয়াত আবার ফেরে শক্তি দিয়ে বানানো আকাশ, বিছিয়ে দেওয়া পৃথিবী আর সবকিছুর জোড়ায় জোড়ায় সৃষ্টির দিকে। আর এ দুই আয়াতের ঠিক পরে ৫১:২২ চোখ তোলে আকাশে। পৃথিবী, নিজের সত্তা আর আকাশ পাশাপাশি সাজানো। প্রশ্ন শুধু এটুকু: আমরা তাকিয়ে দেখি কি না।"
          }
        ]
      }
    ]
  },
  "51:22": {
    "sections": [
      {
        "h": {
          "en": "Earth, Self, Then Sky",
          "bn": "যমীন, নিজ সত্তা, তারপর আকাশ"
        },
        "p": [
          {
            "en": "Wa fis-sama'i rizqukum wa ma tu'adun: and in the heaven is your provision and whatever you are promised. The verse closes a short run. 51:20 places signs in the earth for those with certainty, and 51:21 places them in yourselves and asks whether you do not see. Ibn Kathir lists the earth's signs as its plants, animals, valleys, mountains, deserts, rivers and seas, and cites Qatadah: whoever reflects on his own making finds joints made supple, so that worship comes easily. Signs below and within prepare the listener for what is said next about above.",
            "bn": "ওয়া ফিস সামাই রিযকুকুম ওয়া মা তূআদূন: আর আকাশে আছে তোমাদের রিযিক, আর যার প্রতিশ্রুতি তোমাদের দেওয়া হচ্ছে তা-ও। ছোট একটা ধারা এখানে এসে শেষ হয়। ৫১:২০ আয়াত দৃঢ় বিশ্বাসীদের জন্য নিদর্শন রাখে যমীনে, আর ৫১:২১ রাখে তোমাদের নিজেদের ভেতরে, সঙ্গে প্রশ্ন: তোমরা কি দেখ না? ইবন কাসীর যমীনের নিদর্শন গুনে দেখান: গাছপালা, প্রাণী, উপত্যকা, পাহাড়, মরুভূমি, নদী আর সাগর। কাতাদার কথাও তিনি আনেন: নিজের গড়ন নিয়ে যে ভাবে, সে দেখে তার জোড়াগুলো নমনীয় করে বানানো, যাতে ইবাদত সহজ হয়। নিচের আর ভেতরের নিদর্শন দেখিয়ে শ্রোতাকে তৈরি করা হয় উপরের কথা শোনার জন্য।"
          },
          {
            "en": "After earth and self the eye is lifted, and two things are said to be in the heaven. The commentaries read for this verse do not agree on what either of them is. Neither dispute is a quarrel over wording; each changes what the listener is asked to look at. Is the provision kept there the rain that makes food grow, or the decree of each person's share, written above? And is the promise Paradise, Paradise and the Fire, or everything promised, good and evil alike? Both disputes stay open here, and each reading goes to the names the commentaries give it.",
            "bn": "যমীন আর নিজ সত্তার পর চোখ ওঠে উপরে, আর বলা হয় আকাশে দুটি জিনিস আছে। এ আয়াতের যেসব তাফসীর পড়া হয়েছে, সেগুলো এর কোনোটার অর্থেই একমত নয়। কোনো মতভেদই নিছক শব্দ নিয়ে নয়। প্রতিটিই বদলে দেয়, শ্রোতাকে কোন দিকে তাকাতে বলা হচ্ছে। সেখানে রাখা রিযিক কি সেই বৃষ্টি, যাতে খাবার জন্মায়? নাকি উপরে লিখে রাখা প্রত্যেকের ভাগের ফয়সালা? আর প্রতিশ্রুতিটা কী? জান্নাত, নাকি জান্নাত ও জাহান্নাম, নাকি ভালো-মন্দ মিলিয়ে প্রতিশ্রুত সবকিছু? দুটো মতভেদই এখানে খোলা থাকবে। প্রতিটি ব্যাখ্যা যাবে সেই নামের সঙ্গে, তাফসীরগুলো যাঁর নামে তা এনেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain, the Cause of Provision",
          "bn": "রিযিকের উপায় বৃষ্টি"
        },
        "p": [
          {
            "en": "The first reading takes the provision to be rain. Ibn Kathir gives it to Ibn 'Abbas, Mujahid and several others, and al-Baghawi names Ibn 'Abbas, Mujahid and Muqatil, glossing it as the rain that is the cause of provisions. At-Tabari makes it his own explanation: in the heaven are the rain and the snow by which the earth brings out your provision, your sustenance of food, fruit and the rest. He adds that some of the people of interpretation said the like. He supports it with reports from ad-Dahhak and Mujahid, each saying simply: the rain.",
            "bn": "প্রথম ব্যাখ্যায় রিযিক মানে বৃষ্টি। ইবন কাসীর মতটি দেন ইবন আব্বাস (রাঃ), মুজাহিদ ও আরও অনেকের নামে। বাগাভী নাম নেন ইবন আব্বাস (রাঃ), মুজাহিদ আর মুকাতিলের, আর ব্যাখ্যা করেন: সেই বৃষ্টি, যা সব রিযিকের উপায়। তাবারী এটাকেই নিজের ব্যাখ্যা হিসেবে নেন। তাঁর ভাষায়, আকাশে আছে বৃষ্টি আর তুষার, যা দিয়ে যমীন তোমাদের রিযিক বের করে আনে: খাদ্যশস্য, ফলমূল আর বাকি সব খোরাক। তিনি জানান, তাফসীরবিদদের কেউ কেউ এ রকমই বলেছেন। সমর্থনে তিনি দাহহাক ও মুজাহিদের বর্ণনা আনেন। দুজনের কথাই ছোট্ট: বৃষ্টি।"
          },
          {
            "en": "Sa'id ibn Jubayr appears in both at-Tabari and al-Qurtubi. In at-Tabari's report he says: the snow, and every spring that flows from melted snow does not run short. Al-Qurtubi pairs him with ad-Dahhak: the provision here is what comes down from the heaven of rain and snow, by which crops grow and living things are kept alive. He adds Sa'id's line that every lasting spring comes from snow. On this reading the provision includes water that falls as snow and reaches people later through springs. At-Tabari's own gloss, rain and snow together, keeps both in view.",
            "bn": "সাঈদ ইবন জুবাইরের নাম আসে তাবারী ও কুরতুবী দুজনের কাছেই। তাবারীর বর্ণনায় তিনি বলেন: তুষার। আর গলা তুষার থেকে যত ঝরনা বয়, তার পানি কমে না। কুরতুবী তাঁকে দাহহাকের সঙ্গে মিলিয়ে আনেন: এখানে রিযিক মানে আকাশ থেকে নামা বৃষ্টি আর তুষার, যাতে ফসল গজায়, প্রাণীকুল বেঁচে থাকে। সঙ্গে সাঈদের কথাটিও আনেন: প্রতিটি স্থায়ী ঝরনার উৎস তুষার। এভাবে পড়লে রিযিকের মধ্যে সেই পানিও পড়ে, যা তুষার হয়ে নামে আর পরে ঝরনা হয়ে মানুষের কাছে পৌঁছায়। তাবারীর নিজের ব্যাখ্যাও বৃষ্টি আর তুষার দুটোকেই একসঙ্গে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Sky Means Rain",
          "bn": "আকাশ যখন বৃষ্টির নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi records how the people of ma'ani, the scholars of meaning, read the word itself. In the heaven is your provision means, for them, in the rain is your provision: rain was called sama' because it comes down from the sama'. He cites a poet for the usage: when the sky falls on a people's land, we graze it, even if they are angry. Ma'arif al-Qur'an makes a related point: on the rain reading, heaven here means whatever hangs overhead, the atmosphere and the clouds the rain falls from.",
            "bn": "শব্দটাকে মাআনী-বিশারদেরা, অর্থাৎ অর্থতত্ত্বের আলেমরা, কীভাবে পড়েন, কুরতুবী তা লিখে রাখেন। তাঁদের মতে 'আকাশে তোমাদের রিযিক' মানে 'বৃষ্টিতে তোমাদের রিযিক'। বৃষ্টির নাম সামা, কারণ তা সামা অর্থাৎ আকাশ থেকে নামে। এই ব্যবহারের প্রমাণে তিনি এক কবির পঙক্তি আনেন: কোনো গোত্রের জমিতে আকাশ ঝরলে আমরা সেখানে পশু চরাই, তারা রাগ করলেও। মাআরিফুল কুরআনও কাছাকাছি কথা বলে: বৃষ্টির ব্যাখ্যা নিলে আকাশ মানে মাথার উপরে যা ছেয়ে থাকে, বায়ুমণ্ডল আর সেই মেঘ, যা থেকে বৃষ্টি ঝরে।"
          },
          {
            "en": "Al-Hasan turned the reading into a warning. At-Tabari reports him saying of the clouds: in them, by Allah, is your provision, but you are kept from it by your sins and your deeds. Al-Qurtubi gives the scene: whenever al-Hasan saw clouds he would say this to his companions. In his hands the rain reading is not only about where food comes from. It ties the provision held overhead to the conduct of those waiting below it. Read beside his words, a passing cloud becomes a reason to look at your own deeds.",
            "bn": "হাসান এই ব্যাখ্যাকে সতর্কবাণী বানিয়ে দেন। তাবারীর বর্ণনায় মেঘ সম্পর্কে তিনি বলেন: আল্লাহর কসম, এর ভেতরে তোমাদের রিযিক আছে, কিন্তু তোমাদের গুনাহ আর আমলের কারণে তোমরা তা থেকে বঞ্চিত হও। কুরতুবী দৃশ্যটা দেন: মেঘ দেখলেই হাসান সঙ্গীদের এ কথা বলতেন। তাঁর মুখে বৃষ্টির ব্যাখ্যা শুধু খাবার কোথা থেকে আসে, সেই খবর নয়। মাথার উপরে রাখা রিযিককে তা বেঁধে দেয় নিচে অপেক্ষমাণ মানুষের আচরণের সঙ্গে। তাঁর কথার পাশে রেখে দেখলে ভেসে যাওয়া একখণ্ড মেঘও নিজের আমলের দিকে তাকানোর উপলক্ষ হয়ে ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "With the Lord of the Heaven",
          "bn": "আকাশের রবের কাছে"
        },
        "p": [
          {
            "en": "The second reading moves the provision from the weather to the decision behind it. At-Tabari introduces it with others said: the meaning is that from Allah, who is in the heaven, is your provision, and he names Wasil al-Ahdab among those who read it so. Al-Qurtubi gives three forms of it. Ibn Kaysan: upon the Lord of the heaven is your provision, and al-Qurtubi's text sets beside it 11:6, there is no creature on earth but that upon Allah is its provision. Sufyan ath-Thawri: with Allah in the heaven is your provision.",
            "bn": "দ্বিতীয় ব্যাখ্যা রিযিককে আবহাওয়া থেকে সরিয়ে নেয় তার পেছনের ফয়সালার কাছে। তাবারী মতটি শুরু করেন 'অন্যরা বলেছেন' বলে: অর্থ হলো, আকাশে যিনি আছেন সেই আল্লাহর কাছ থেকেই তোমাদের রিযিক। যাঁরা এভাবে পড়েছেন, তাঁদের মধ্যে তিনি ওয়াসিল আল-আহদাবের নাম নেন। কুরতুবী মতটির তিনটি রূপ দেন। ইবন কায়সান বলেন: আকাশের রবের দায়িত্বে তোমাদের রিযিক। কুরতুবীর লেখায় এর পাশে রাখা আছে ১১:৬: যমীনে এমন কোনো প্রাণী নেই, যার রিযিকের দায় আল্লাহর উপর নয়। সুফিয়ান সাওরী বলেন: আকাশে আল্লাহর কাছে তোমাদের রিযিক।"
          },
          {
            "en": "The third form al-Qurtubi gives without a name: in the heaven is the measuring out of your provision, and what is yours is written in the Mother of the Book. Ma'arif al-Qur'an goes further and calls this the plain and simple interpretation: in heaven means what is written in the Preserved Tablet, where a person's provision, what is promised him and its consequences are all kept. It mentions rain only afterwards, as what some scholars say, which reverses the order Ibn Kathir and al-Baghawi follow.",
            "bn": "তৃতীয় রূপটি কুরতুবী আনেন কারও নাম ছাড়া: আকাশে আছে তোমাদের রিযিকের পরিমাপ, আর তোমাদের জন্য যা আছে তা লেখা আছে উম্মুল কিতাবে। মাআরিফুল কুরআন আরও এগিয়ে এটাকেই বলে সহজ ও সরল ব্যাখ্যা: আকাশে মানে লাওহে মাহফূযে যা লেখা আছে, যেখানে মানুষের রিযিক, তাকে দেওয়া প্রতিশ্রুতি আর তার পরিণতি সবই সংরক্ষিত। বৃষ্টির কথা সেখানে আসে পরে, কিছু আলেমের মত হিসেবে। ইবন কাসীর আর বাগাভী যে ক্রমে বলেন, এ তার ঠিক উল্টো।"
          },
          {
            "en": "As-Sa'di holds both readings together without choosing. He explains the provision as its material: rains and the kinds of decrees, provision for religion and for this world alike. Al-Muyassar, without mentioning rain, ends by saying that all of it is written and decreed. Al-Qurtubi also records a variant reading: Ibn Muhaysin and Mujahid read raziqukum, your Provider, in place of rizqukum, and likewise ar-raziq at the surah's close in 51:58, where the received text reads ar-razzaq. The dispute stands, and each reading has its names.",
            "bn": "আস-সা'দী দুই ব্যাখ্যাকে একসঙ্গে ধরেন, কোনোটা বেছে নেন না। তাঁর ভাষায় এখানে রিযিক মানে রিযিকের উপাদান: বৃষ্টি আর নানা রকম তাকদীর, দ্বীনের রিযিক আর দুনিয়ার রিযিক দুটোই। মুয়াসসার বৃষ্টির উল্লেখ না করে শেষ করে এই কথায়: এর সবই লেখা, সবই নির্ধারিত। কুরতুবী একটি ভিন্ন কিরাআতও উল্লেখ করেন: ইবন মুহাইসিন ও মুজাহিদ রিযকুকুমের জায়গায় পড়েছেন রাযিকুকুম, অর্থাৎ তোমাদের রিযিকদাতা। একইভাবে সূরার শেষে ৫১:৫৮ আয়াতে তাঁরা পড়েছেন আর-রাযিক, প্রচলিত পাঠে যেখানে আছে আর-রাযযাক। মতভেদটা রয়েই যায়, আর প্রতিটি ব্যাখ্যার পেছনে আছে নিজস্ব নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Wasil in the Ruined House",
          "bn": "পোড়োবাড়িতে ওয়াসিল"
        },
        "p": [
          {
            "en": "Three of the commentaries carry the same report through Sufyan, whom Ibn Kathir and at-Tabari name as ath-Thawri: Ibn Kathir, at-Tabari and al-Qurtubi. Wasil al-Ahdab recited this verse and said: is my provision in the heaven while I seek it on the earth? He went into a ruin and stayed there three days without finding anything. On the third day there was a palm-leaf basket of fresh dates. He had a brother whose intention was better than his, who went in with him, and the baskets became two.",
            "bn": "একই বর্ণনা আছে তিনটি তাফসীরে, ইবন কাসীর, তাবারী ও কুরতুবীর কাছে, সুফিয়ানের সূত্রে। ইবন কাসীর ও তাবারী তাঁকে সুফিয়ান সাওরী বলে চিহ্নিত করেন। ওয়াসিল আল-আহদাব এই আয়াত পড়লেন, তারপর বললেন: আমার রিযিক আকাশে, আর আমি কিনা তা খুঁজে বেড়াই যমীনে? তিনি এক পোড়োবাড়িতে ঢুকলেন, সেখানে তিন দিন থাকলেন, কিছুই পেলেন না। তৃতীয় দিনে দেখা গেল খেজুরপাতার একটা ঝুড়ি, তাতে তাজা খেজুর। তাঁর এক ভাই ছিলেন, যাঁর নিয়ত তাঁর চেয়েও ভালো। তিনিও সঙ্গে ঢুকলেন, আর ঝুড়ি হয়ে গেল দুটি।"
          },
          {
            "en": "That remained their way, the report ends, until death parted them. The commentaries tell it without comment, and at-Tabari brings it as evidence of how Wasil understood the verse, drawing no ruling from it. It is the story of a man and his brother, told as theirs. Whatever it meant to its teller, the verse's near neighbour 51:19 shows the people of taqwa holding wealth in which the beggar and the deprived have a right, and Ibn Kathir calls that right a designated portion they set aside.",
            "bn": "বর্ণনার শেষ কথা: মৃত্যু তাঁদের আলাদা না করা পর্যন্ত এটাই ছিল তাঁদের রীতি। তাফসীরগুলো ঘটনাটা বলে কোনো মন্তব্য ছাড়া। তাবারী এটাকে আনেন ওয়াসিল আয়াতটি কীভাবে বুঝেছিলেন তার নজির হিসেবে, এ থেকে কোনো বিধান বের করেন না। এ এক মানুষ আর তাঁর ভাইয়ের ঘটনা, তাঁদের ঘটনা হিসেবেই বর্ণিত। বর্ণনাকারীর কাছে এর অর্থ যা-ই হোক, কাছের আয়াত ৫১:১৯ মুত্তাকীদের দেখায় এমন সম্পদের মালিক হিসেবে, যাতে সাহায্যপ্রার্থী ও বঞ্চিতের হক আছে। ইবন কাসীর সেই হককে বলেন তাঁদের আলাদা করে রাখা নির্ধারিত অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reach of the Promise",
          "bn": "প্রতিশ্রুতির পরিধি"
        },
        "p": [
          {
            "en": "Wa ma tu'adun divides the commentators more widely still. Ibn Kathir says Paradise, the view of Ibn 'Abbas, Mujahid and several others; Ma'arif al-Qur'an agrees, Paradise and its delights, and al-Qurtubi has Sufyan ibn 'Uyaynah say Paradise. Ad-Dahhak widens it to Paradise and the Fire, in at-Tabari, al-Qurtubi and al-Baghawi alike. Mujahid, in at-Tabari's reports, says whatever you are promised of good or evil, and in another chain adds that Paradise is in the heaven. So Mujahid's name stands behind Paradise in Ibn Kathir and behind the wider gloss in at-Tabari.",
            "bn": "'ওয়া মা তূআদূন' নিয়ে তাফসীরকারদের মতভেদ আরও ছড়ানো। ইবন কাসীর বলেন জান্নাত, আর এটাই ইবন আব্বাস (রাঃ), মুজাহিদ ও আরও অনেকের মত। মাআরিফুল কুরআনও তাই বলে: জান্নাত আর তার নিয়ামত। কুরতুবীর বর্ণনায় সুফিয়ান ইবন উয়াইনাও বলেন জান্নাত। দাহহাক পরিধি বাড়িয়ে বলেন জান্নাত ও জাহান্নাম, তাবারী, কুরতুবী ও বাগাভী তিনজনের কাছেই। তাবারীর বর্ণনায় মুজাহিদ বলেন: তোমাদের যত ভালো বা মন্দের প্রতিশ্রুতি দেওয়া হয়, সবই। অন্য এক সূত্রে তিনি যোগ করেন, জান্নাত আকাশে। ফলে মুজাহিদের নাম ইবন কাসীরের কাছে আছে জান্নাতের মতের পেছনে, আর তাবারীর কাছে আছে বিস্তৃত ব্যাখ্যাটির পেছনে।"
          },
          {
            "en": "Others draw other bounds. Al-Baghawi reports 'Ata': reward and punishment. Al-Qurtubi lists, without names, good alone and evil alone, and records Ibn Sirin and ar-Rabi' saying the matter of the Hour. As-Sa'di reads it as recompense in this world and the next, which comes down from Allah like the rest of His decrees. Al-Muyassar gathers it as good and evil, reward and punishment, all of it written and decreed, in the same words that cover the provision before it. The glosses thus range from a single place, Paradise, to everything decreed, here and hereafter.",
            "bn": "অন্যরা অন্য সীমা টানেন। বাগাভী আতার মত আনেন: সওয়াব ও শাস্তি। কুরতুবী নাম ছাড়া আরও দুটি মত লেখেন, শুধু ভালো, আর শুধু মন্দ। ইবন সীরীন ও রাবী'র কথাও তিনি আনেন: কিয়ামতের ব্যাপার। আস-সা'দী একে পড়েন দুনিয়া ও আখিরাতের প্রতিদান হিসেবে, যা আল্লাহর কাছ থেকে নামে তাঁর অন্য সব তাকদীরের মতোই। মুয়াসসার সব জড়ো করে বলে: ভালো-মন্দ, সওয়াব-শাস্তি, এর সবই লেখা ও নির্ধারিত। আগের রিযিকের বেলাতেও তার কথা হুবহু এটাই। ব্যাখ্যাগুলোর বিস্তার তাই একটিমাত্র জায়গা, জান্নাত, থেকে শুরু করে দুনিয়া ও আখিরাতে নির্ধারিত সবকিছু পর্যন্ত।"
          },
          {
            "en": "On this clause at-Tabari states a preference and gives his reason. The more correct of the two views, he says, is Mujahid's, because Allah made the statement general, whatever you are promised, covering every good or evil He has promised, and did not single out part of it. So it stays as general as He made it. That is at-Tabari's judgement, and the narrower glosses keep their own names beside it. Ibn Kathir, for his part, names only Paradise and moves straight on to the oath.",
            "bn": "এই অংশে তাবারী একটি মতকে প্রাধান্য দেন, কারণসহ। তাঁর মতে দুই মতের মধ্যে বেশি সঠিক মুজাহিদের মত। কেননা আল্লাহ কথাটা সাধারণভাবে বলেছেন, 'যার প্রতিশ্রুতি তোমাদের দেওয়া হয়', আর তাঁর দেওয়া সব ভালো বা মন্দের প্রতিশ্রুতিই এর মধ্যে পড়ে। কোনো অংশকে তিনি আলাদা করে নির্দিষ্ট করেননি। তাই আল্লাহ যতটা ব্যাপক রেখেছেন, কথাটাও ততটাই ব্যাপক থাকবে। এটা তাবারীর বিচার, আর সংকীর্ণ ব্যাখ্যাগুলোও নিজ নিজ নাম নিয়ে পাশে থেকে যায়। ইবন কাসীর অবশ্য শুধু জান্নাতের নাম নিয়েই সোজা শপথের আয়াতে চলে যান।"
          }
        ]
      },
      {
        "h": {
          "en": "As Sure as Your Speech",
          "bn": "মুখের কথার মতোই নিশ্চিত"
        },
        "p": [
          {
            "en": "51:23 follows at once: then by the Lord of the heaven and the earth, it is the truth, just as it is that you speak. Al-Baghawi moves into it with a single phrase: then He swore by Himself. Ibn Kathir spells out what the oath covers. Allah swears by His own Self that all that has been promised, the Judgement, the Resurrection and the Recompense, will certainly occur. It is the truth beyond doubt, so its coming is not to be doubted, just as no one doubts that he speaks.",
            "bn": "সঙ্গে সঙ্গে আসে ৫১:২৩: আকাশ ও যমীনের রবের শপথ, এটা অবশ্যই সত্য, ঠিক যেমন সত্য তোমাদের কথা বলা। বাগাভী এ আয়াতে ঢোকেন ছোট্ট এক কথায়: তারপর তিনি নিজের নামে শপথ করলেন। শপথটা কী কী জুড়ে আছে, ইবন কাসীর তা খুলে বলেন। আল্লাহ নিজ সত্তার কসম করে বলছেন, যা কিছুর প্রতিশ্রুতি দেওয়া হয়েছে, বিচার, পুনরুত্থান আর প্রতিদান, সবই নিশ্চিত ঘটবে। এটা সন্দেহাতীত সত্য। এর আগমন নিয়ে সন্দেহের কোনো জায়গা নেই, ঠিক যেমন নিজের কথা বলা নিয়ে কেউ সন্দেহ করে না।"
          },
          {
            "en": "Ibn Kathir closes with a report of how the comparison lived on in ordinary talk: when Mu'adh spoke with a friend, he would say that what he was saying was as true as the friend's being there. On hadith, none of the commentaries read for 51:22 attaches a sound narration from the collections to the verse itself, so none is quoted here. The oath carries the weight instead. It ties the promise to the plainest certainty a listener has, the sound of his own voice. Even a doubt about the promise, spoken aloud, proves the comparison in the speaking.",
            "bn": "ইবন কাসীর শেষ করেন একটি বর্ণনা দিয়ে, যাতে দেখা যায় তুলনাটা মানুষের সাধারণ কথাবার্তায় কীভাবে বেঁচে ছিল। মুআয কোনো বন্ধুর সঙ্গে কথা বললে বলতেন: আমি যা বলছি তা ততটাই সত্য, যতটা সত্য তোমার এখানে উপস্থিত থাকা। হাদীসের কথা বললে, ৫১:২২ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই আয়াতটির সঙ্গে হাদীসগ্রন্থের কোনো সহীহ বর্ণনা জুড়ে দেয়নি, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। ভারটা বহন করে শপথটাই। প্রতিশ্রুতিকে তা বেঁধে দেয় শ্রোতার সবচেয়ে সাদামাটা নিশ্চয়তার সঙ্গে: তার নিজের কণ্ঠস্বর। প্রতিশ্রুতি নিয়ে কেউ মুখ ফুটে সন্দেহ জানালেও, সেই মুখের কথাই তুলনাটাকে সত্য প্রমাণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Surah on Either Side",
          "bn": "সূরার দুই পাশে"
        },
        "p": [
          {
            "en": "The surah frames the verse on both sides. 51:12 gives the deniers' question, when is the Day of Recompense; 51:15 places the people of taqwa among gardens and springs; and right after the oath, 51:24 opens the visit of the honoured guests of Ibrahim (AS), in which, at 51:28, his fear gives way to glad tidings of a knowing son. Further on, 51:47 to 51:49 return to the sky as something built and widened, with pairs of every thing, and 51:55 and 51:56 command reminder and name worship as the purpose of creation.",
            "bn": "সূরাটি আয়াতটিকে দুই দিক থেকে ঘিরে রাখে। ৫১:১২ আয়াতে অস্বীকারকারীদের প্রশ্ন: প্রতিদান দিবস কবে? ৫১:১৫ মুত্তাকীদের রাখে বাগান আর ঝরনার মাঝে। আর শপথের ঠিক পরে ৫১:২৪ শুরু করে ইবরাহীম (আঃ)-এর সম্মানিত মেহমানদের কাহিনি, যেখানে ৫১:২৮ আয়াতে তাঁর ভয় বদলে যায় এক জ্ঞানী পুত্রের সুসংবাদে। আরও পরে ৫১:৪৭ থেকে ৫১:৪৯ আয়াত আবার আকাশে ফেরে: তা নির্মিত ও প্রশস্ত, আর সবকিছু সৃষ্টি জোড়ায় জোড়ায়। ৫১:৫৫ ও ৫১:৫৬ আদেশ দেয় উপদেশ দিতে, আর জানায় জিন ও মানুষের সৃষ্টির উদ্দেশ্য ইবাদত।"
          },
          {
            "en": "Then 51:58 names Allah ar-Razzaq, the Provider, possessed of firm strength. Read between these, 51:22 asks the listener to look up twice: once for the rain or the decree on which his provision depends, and once for the promise that waits for him. Whichever reading of each clause he follows, the verse puts what feeds him and what awaits him in the same place, beyond his reach and with his Lord. What remains in his hands is how he seeks the first and how he prepares for the second.",
            "bn": "তারপর ৫১:৫৮ আল্লাহর পরিচয় দেয় আর-রাযযাক নামে: রিযিকদাতা, প্রবল ও অটল শক্তির মালিক। এর মাঝখানে রেখে পড়লে ৫১:২২ শ্রোতাকে দুবার উপরে তাকাতে বলে। একবার সেই বৃষ্টি বা ফয়সালার দিকে, যার উপর তার রিযিক নির্ভর করে। আরেকবার সেই প্রতিশ্রুতির দিকে, যা তার অপেক্ষায় আছে। প্রতিটি অংশের যে ব্যাখ্যাই সে নিক, যা তাকে খাওয়ায় আর যা তার জন্য অপেক্ষা করছে, আয়াতটি দুটোকে রাখে একই জায়গায়: তার নাগালের বাইরে, তার রবের কাছে। তার হাতে থাকে শুধু এটুকু: প্রথমটা সে কীভাবে খোঁজে, আর দ্বিতীয়টার জন্য কীভাবে তৈরি হয়।"
          }
        ]
      }
    ]
  },
  "51:23": {
    "sections": [
      {
        "h": {
          "en": "An Oath, a Claim, a Likeness",
          "bn": "শপথ, দাবি আর উপমা"
        },
        "p": [
          {
            "en": "Fa-wa-rabbis-sama'i wal-ardi innahu la-haqqun mithla ma annakum tantiqun: then by the Lord of the heaven and the earth, it is truth, just as it is that you speak. Nine Arabic words hold an oath, a claim and a comparison. Al-Muyassar joins them in one sentence: Allah swore by His own noble Self that what He has promised you is true, so do not doubt it, as you do not doubt your speaking.",
            "bn": "ফাওয়া রাব্বিস সামাই ওয়াল আরদি ইন্নাহূ লাহাক্কুম মিসলা মা আন্নাকুম তানতিকূন: আসমান ও যমীনের রবের শপথ, এ সত্য, ঠিক যেমন সত্য যে তোমরা কথা বলো। নয়টি আরবি শব্দে ধরা আছে শপথ, দাবি আর উপমা। মুয়াসসার তিনটিকে একটি বাক্যে গেঁথে দেয়: আল্লাহ নিজের মহান সত্তার শপথ করে বলেছেন, তোমাদের যে ওয়াদা দিয়েছেন তা সত্য। তাই নিজেদের কথা বলা নিয়ে যেমন সন্দেহ করো না, এ নিয়েও সন্দেহ কোরো না।"
          },
          {
            "en": "The surah has been moving towards this sentence. It opened with four oaths, and the first thing sworn to was that what you are promised is true (51:5). Then came the signs in the earth and in yourselves, and the provision in the heaven. As-Sa'di hears an order in it: once Allah had made the signs clear and drawn attention to them, in a way that wakes a person of understanding, He swore that His promise and His recompense are true.",
            "bn": "সূরাটি শুরু থেকেই এ বাক্যের দিকে এগোচ্ছিল। শুরুতে ছিল চারটি শপথ, আর সেই শপথে প্রথম যে কথা বলা হয়েছে তা হলো, তোমাদের যার ওয়াদা দেওয়া হচ্ছে তা সত্য (৫১:৫)। তারপর এল যমীনের আর নিজেদের ভেতরের নিদর্শন, এল আসমানে থাকা রিযিকের কথা। সা'দী এর মধ্যে একটা ধারা দেখেন। আল্লাহ আগে নিদর্শনগুলো স্পষ্ট করলেন, এমনভাবে সেদিকে নজর ফেরালেন যাতে বুদ্ধিমান মানুষ জেগে ওঠে। তারপর শপথ করে বললেন, তাঁর ওয়াদা ও প্রতিদান সত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Winds to Their Lord",
          "bn": "বাতাসের শপথ থেকে বাতাসের রবের শপথ"
        },
        "p": [
          {
            "en": "At-Tabari says that here Allah swears to His creatures by Himself, and Ibn Kathir says the same. The surah's first verse swore by the winds that scatter, and 51:7 swore by the sky. Now the oath goes past the sky and names its Lord. Heaven and earth also gather up the verses just before, with their signs in the earth (51:20) and provision in the heaven (51:22). Both of these links are our own, drawn from the surah's wording, not from the commentators.",
            "bn": "তাবারী বলেন, আল্লাহ এখানে সৃষ্টির সামনে নিজেরই শপথ করছেন। ইবন কাসীরও একই কথা বলেন। সূরার প্রথম আয়াতে শপথ ছিল ধুলো ওড়ানো বাতাসের, ৫১:৭ আয়াতে আসমানের। এবার শপথ আসমান ছাড়িয়ে আসমানের রবের নাম নিল। আসমান ও যমীন শব্দ দুটি ঠিক আগের আয়াতগুলোকেও কুড়িয়ে আনে: যমীনের নিদর্শন (৫১:২০) আর আসমানের রিযিক (৫১:২২)। এই দুটি যোগসূত্র আমাদের নিজেদের, সূরার শব্দ থেকে নেওয়া, তাফসীরকারদের কথা নয়।"
          },
          {
            "en": "Al-Qurtubi counts the weight laid on the sentence. Allah stressed what He had told them about the rising and about the provision created in the heaven, and swore that it is true. Then He stressed it again, by saying just as it is that you speak. So the comparison is not an ornament added after the oath has done its work. As al-Qurtubi describes it, it is a second confirmation laid on top of the first.",
            "bn": "বাক্যটির উপর কতটা জোর পড়েছে, কুরতুবী তা ধাপে ধাপে দেখান। পুনরুত্থান আর আসমানে সৃষ্টি করা রিযিক সম্পর্কে আল্লাহ যা জানিয়েছিলেন, তা তিনি জোর দিয়ে বললেন, আর শপথ করলেন যে তা সত্য। তারপর আবার জোর দিলেন এই বলে: ঠিক যেমন তোমরা কথা বলো। উপমাটি তাই শপথের কাজ শেষ হওয়ার পর জুড়ে দেওয়া অলংকার নয়। কুরতুবীর বর্ণনায় এটি প্রথম নিশ্চয়তার উপর দ্বিতীয় নিশ্চয়তা।"
          },
          {
            "en": "The claim itself, innahu la-haqq, it is indeed the truth, stands in the same words in 10:53. There people ask the Prophet ﷺ whether it is true, and he is told to answer: yes, by my Lord, it is indeed the truth. In that verse the Messenger ﷺ is commanded to swear; here his Lord swears. The reflection on 34:3 gathers the verses where he is told to swear that the Resurrection will come.",
            "bn": "মূল দাবিটি হলো ইন্নাহূ লাহাক্ক, নিশ্চয়ই এ সত্য। হুবহু এই শব্দগুলো ১০:৫৩ আয়াতেও আছে। সেখানে লোকেরা নবী ﷺ-কে জিজ্ঞেস করে, এ কি সত্য? তাঁকে বলতে বলা হয়: হ্যাঁ, আমার রবের শপথ, নিশ্চয়ই এ সত্য। ওই আয়াতে শপথ করার আদেশ পান রাসূল ﷺ, আর এ আয়াতে শপথ করেন স্বয়ং তাঁর রব। কিয়ামত আসবেই, এ কথা তাঁকে কোথায় কোথায় শপথ করে বলতে বলা হয়েছে, ৩৪:৩ আয়াতের আলোচনায় তা একসঙ্গে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Exactly Is the Truth?",
          "bn": "কোন কথাটি সত্য"
        },
        "p": [
          {
            "en": "Innahu means 'it is', and the commentators do not all fill in the 'it' alike. At-Tabari takes it back to the whole verse before: what I told you, O people, that in the heaven is your provision and what you are promised, is true. Al-Baghawi names half of that: what I have mentioned of the matter of provision. Al-Qurtubi names two things, the rising and the provision created in the heaven.",
            "bn": "ইন্নাহূ মানে 'নিশ্চয়ই এ'। কিন্তু এই 'এ' বলতে কোনটা, তাফসীরকারেরা সবাই একভাবে বলেন না। তাবারী একে আগের পুরো আয়াতের দিকে ফেরান: হে মানুষ, আমি যে তোমাদের বলেছি আসমানে আছে তোমাদের রিযিক আর যার ওয়াদা তোমাদের দেওয়া হচ্ছে, তা সত্য। বাগাভী তার অর্ধেকটার নাম নেন: রিযিকের ব্যাপারে আমি যা উল্লেখ করেছি। কুরতুবী নাম নেন দুটি জিনিসের, পুনরুত্থান আর আসমানে সৃষ্টি করা রিযিক।"
          },
          {
            "en": "Others look to the promise. Ibn Kathir says the oath covers what they were promised of the Resurrection, the raising and the recompense: it will be without fail, a truth with no doubt in it. Ma'arif al-Qur'an likewise names Judgment, Resurrection and Recompense. As-Sa'di speaks of the promise and the recompense, and ends with the raising after death. Al-Muyassar leaves it as wide as the words: what He has promised you.",
            "bn": "অন্যদের নজর ওয়াদার দিকে। ইবন কাসীর বলেন, শপথটি কিয়ামত, পুনরুত্থান ও প্রতিদানের সেই ওয়াদা নিয়ে, যা তাদের দেওয়া হয়েছে। তা ঘটবেই, এমন সত্য যাতে কোনো সন্দেহ নেই। মাআরিফুল কুরআনও বিচার, পুনরুত্থান ও প্রতিদানের নাম নেয়। সা'দী বলেন ওয়াদা ও প্রতিদানের কথা, আর শেষ করেন মৃত্যুর পরে আবার ওঠা দিয়ে। মুয়াসসার কথাটাকে আয়াতের শব্দের মতোই খোলা রাখে: তিনি তোমাদের যে ওয়াদা দিয়েছেন।"
          },
          {
            "en": "None of them argues against another here. Each names the part he has in view, and the difference can stay as it is. It does change where the verse lands. For some listeners the oath answers a worry about tomorrow's bread; for others, a doubt about what follows the grave. At-Tabari's wording holds both, because the verse before holds both. What provision and promise mean there is set out in the reflection on 51:22.",
            "bn": "এখানে কেউ কারও কথা খণ্ডন করেননি। যাঁর চোখ যে অংশে, তিনি সেটার নাম নিয়েছেন। পার্থক্যটা যেমন আছে তেমনই থাকতে পারে। তবে এতে বদলে যায় আয়াতটি কার মনের কোথায় গিয়ে লাগে। কারও বেলায় শপথটি আগামীকালের রুটির চিন্তার জবাব, কারও বেলায় কবরের পরে কী আছে সেই সংশয়ের। তাবারীর কথায় দুটোই ধরে, কারণ আগের আয়াতেও দুটোই আছে। সেখানে রিযিক আর ওয়াদার অর্থ কী, তা ৫১:২২ আয়াতের আলোচনায় বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Speech Was Chosen",
          "bn": "উপমায় কথা বলাই কেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi asks why speech was singled out from among the senses. The others, he answers, can be entered by a likeness. The eye sees a figure in a mirror; taste turns when bile or something similar gains the upper hand; the ear hears a humming or ringing of its own. Speech is free of that. He even meets an objection. An echo does not count against it, since an echo comes only after someone has actually spoken, with nothing mixed in to make that doubtful.",
            "bn": "অন্য সব ইন্দ্রিয় রেখে কথা বলাকেই কেন বেছে নেওয়া হলো? কুরতুবীর উত্তর, বাকিগুলোতে একটার সঙ্গে আরেকটা গুলিয়ে যাওয়ার সুযোগ থাকে। চোখ আয়নায় ছবি দেখে। পিত্ত বা এমন কিছু বেড়ে গেলে জিভের স্বাদ পাল্টে যায়। কান নিজে নিজেই ভোঁ ভোঁ বা ঝিনঝিন শব্দ শোনে। কথা বলা এসব থেকে মুক্ত। একটা আপত্তির জবাবও তিনি দিয়ে রাখেন। প্রতিধ্বনি দিয়ে এর বিরুদ্ধে যুক্তি চলে না, কারণ কেউ সত্যি সত্যি কথা বলার পরেই প্রতিধ্বনি হয়, আর সেই কথা বলায় সন্দেহের কিছু মিশে থাকে না।"
          },
          {
            "en": "Ma'arif al-Qur'an passes on the point, crediting al-Qurtubi, and adds a 'probably': in sickness sweet things can taste bitter and bitter things sweet, while speech leaves no trace of illusion. As-Sa'di gives a shorter reason. Allah likened His promise to the most evident of things to us, and that is speech. Al-Baghawi describes the result: in its truth and its reality, the promise is like something you know of necessity, without having to be argued into it.",
            "bn": "মাআরিফুল কুরআন কুরতুবীর নাম নিয়েই কথাটি জানায়, তবে সঙ্গে একটা 'সম্ভবত' রাখে। অসুখে মিষ্টি জিনিস তেতো লাগতে পারে, তেতো জিনিস মিষ্টি। কিন্তু কথা বলায় বিভ্রমের কোনো ছাপ থাকে না। সা'দীর কারণটা আরও ছোট: আমাদের কাছে যা সবচেয়ে স্পষ্ট, আল্লাহ তাঁর ওয়াদার উপমা দিয়েছেন তা-ই দিয়ে, আর তা হলো কথা বলা। ফল কী দাঁড়ায়, সেটা বলেন বাগাভী। সত্যতায় আর বাস্তবতায় এ ওয়াদা এমন জিনিসের মতো, যা আপনি আপনা থেকেই জানেন, যুক্তি দিয়ে যা আপনাকে মানাতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "That You Speak, Not What",
          "bn": "বক্তব্য নয়, কথা বলাটাই"
        },
        "p": [
          {
            "en": "The Arabic has two small words where one might seem enough: ma, and then anna. At-Tabari passes on two explanations from the grammarian al-Farra'. The first is that Arabs do set side by side two words when either could do the work of the other, and he quotes lines of poetry to show it. The second is about meaning, and al-Farra' says it is the one that pleases him more.",
            "bn": "আরবিতে এখানে পাশাপাশি দুটি ছোট শব্দ আছে, মা আর তারপর আন্না। মনে হতে পারে একটাতেই কাজ চলত। তাবারী ব্যাকরণবিদ ফাররার কাছ থেকে দুটি ব্যাখ্যা তুলে দেন। প্রথমটি হলো, যে দুই শব্দের একটিই অন্যটির কাজ চালাতে পারে, আরবরা তেমন দুটি শব্দও পাশাপাশি বসায়। এর নমুনা হিসেবে তিনি কবিতার চরণ আনেন। দ্বিতীয়টি অর্থ নিয়ে, আর ফাররা বলেন, এটিই তাঁর বেশি পছন্দ।"
          },
          {
            "en": "Ask someone, 'Is your speech true?', and you are asking whether what he says is true or a lie. Ask, 'Is it true that you speak?', and you only want it confirmed that he does. Anna was brought in, al-Farra' says, to keep these two meanings apart. So the promise is not being compared with the content of human talk, some of which is false. It is compared with the bare fact that human beings talk.",
            "bn": "কাউকে জিজ্ঞেস করুন, 'তোমার কথা কি সত্য?' তাহলে জানতে চাইছেন, সে যা বলছে তা সত্য না মিথ্যা। আর যদি জিজ্ঞেস করেন, 'তুমি যে কথা বলো, এটা কি সত্য?' তাহলে শুধু নিশ্চিত হতে চাইছেন যে সে কথা বলে। ফাররা বলেন, এই দুই অর্থ আলাদা রাখতেই আন্না আনা হয়েছে। মানুষ মুখে যা বলে, তার কিছু তো মিথ্যাও হয়। ওয়াদার তুলনা সেই বক্তব্যের সঙ্গে নয়। তুলনা শুধু এই ঘটনার সঙ্গে যে মানুষ কথা বলে।"
          },
          {
            "en": "Al-Baghawi opens with a different gloss: just as you speak, and so say, there is no god but Allah. Then, under 'it is said', he gives the comparison with the fact of speech, and illustrates it with everyday phrases: it is as true as your being here, it is as true as your talking. Ibn Kathir reports the first kind of phrase from Mu'adh (RA), as the reflection on 51:22 tells. Al-Baghawi sets down both glosses and does not choose between them.",
            "bn": "বাগাভী শুরু করেন আরেকটি ব্যাখ্যা দিয়ে: যেমন তোমরা কথা বলো, বলো লা ইলাহা ইল্লাল্লাহ। তারপর 'বলা হয়' কথাটির অধীনে আনেন কথা বলার ঘটনার সঙ্গে তুলনাটি। বোঝাতে তিনি রোজকার কথা টানেন: এ ততটাই সত্য যতটা তুমি এখানে আছ, এ ততটাই সত্য যতটা তুমি কথা বলছ। প্রথম ধরনের কথাটি ইবন কাসীর মুআয (রাঃ) থেকে বর্ণনা করেন, ৫১:২২ আয়াতের আলোচনায় তা আছে। বাগাভী দুটি ব্যাখ্যাই লিখে রাখেন, কোনোটি বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mithla or Mithlu",
          "bn": "মিসলা নাকি মিসলু"
        },
        "p": [
          {
            "en": "The word for 'just as' is recited in two ways. Al-Baghawi names the readers: Hamza, al-Kisa'i and Abu Bakr from 'Asim read mithlu, with a damma, and the others mithla, with a fatha. Al-Qurtubi gives the same three for the damma and adds al-A'mash. At-Tabari sorts the readings by city: the reciters of Madinah and Basra in general have mithla, while those of Kufa in general, and some of Basra, have mithlu.",
            "bn": "'ঠিক যেমন' অর্থের শব্দটি পড়ার ধরন দুটি। বাগাভী কারীদের নাম দেন: হামযা, কিসাঈ এবং আসিম থেকে আবু বকর পড়েন মিসলু, পেশ দিয়ে। বাকিরা পড়েন মিসলা, যবর দিয়ে। কুরতুবী পেশের পক্ষে এই তিনজনের নামই দেন, সঙ্গে যোগ করেন আ'মাশের নাম। তাবারী ভাগ করেন শহর ধরে। মদিনা ও বসরার কারীরা সাধারণভাবে পড়েন মিসলা, আর কুফার কারীরা সাধারণভাবে, সঙ্গে বসরার কেউ কেউ, পড়েন মিসলু।"
          },
          {
            "en": "With the damma, at-Tabari explains, mithlu describes the truth: a truth like your speaking. With the fatha he offers several accounts, the first being that it is true with a sure and certain truth; al-Qurtubi adds the views of several grammarians. At-Tabari's verdict is generous. Both are widespread readings among the reciters of the great cities, close in meaning, and whichever a reciter uses, he is right. Someone used to mithla who hears mithlu in prayer has not heard a mistake.",
            "bn": "তাবারী বলেন, পেশ দিয়ে পড়লে মিসলু সত্য শব্দটির গুণ বোঝায়: এমন সত্য, যা তোমাদের কথা বলার মতো। যবরের বেলায় তিনি একাধিক ব্যাখ্যা দেন। প্রথমটি হলো, এ সত্য একেবারে নিশ্চিত সত্য। কুরতুবী কয়েকজন ব্যাকরণবিদের মতও যোগ করেন। তাবারীর রায়টি উদার। দুটি কিরাআতই বড় শহরগুলোর কারীদের মধ্যে ব্যাপকভাবে প্রচলিত, অর্থেও কাছাকাছি, আর কারী যেটিই পড়ুন, তিনি সঠিক। মিসলা শুনে অভ্যস্ত কেউ নামাজে মিসলু শুনলে তাই ভুল শোনেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Own Tongue, Your Own Share",
          "bn": "নিজের জিভ, নিজের ভাগ"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both pass on a saying from one of the wise, without giving a name. Just as every person speaks with his own tongue and cannot speak with another's, so every person eats his own provision and cannot eat another's. Al-Baghawi's version adds that it is the provision apportioned to him. The verse compares for the sake of certainty; the saying finds a second likeness in it, about what belongs to whom.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই এক জ্ঞানী ব্যক্তির একটি কথা আনেন, নাম বলেন না। প্রত্যেক মানুষ যেমন নিজের জিভ দিয়েই কথা বলে, অন্যের জিভ দিয়ে বলতে পারে না, তেমনি প্রত্যেকে নিজের রিযিকই খায়, অন্যের রিযিক খেতে পারে না। বাগাভীর বর্ণনায় বাড়তি আছে, এ সেই রিযিক যা তার জন্য ভাগ করে দেওয়া হয়েছে। আয়াতের উপমা নিশ্চয়তা বোঝাতে। জ্ঞানী মানুষটি তার ভেতরে আরেকটি মিল খুঁজে পান, কোনটা কার সেই মিল।"
          },
          {
            "en": "It is a kind thought for anyone who keeps measuring his plate against someone else's. It must not be turned on the hungry, though, as if their want were nobody's business. Just four verses earlier, 51:19 praises people in whose wealth the petitioner and the deprived have a right. What reaches a person through my hand is still his own share, and I was only asked to carry it. This application is ours; the saying stops at the comparison.",
            "bn": "যে মানুষ বারবার নিজের থালা অন্যের থালার সঙ্গে মেলায়, তার জন্য কথাটায় সান্ত্বনা আছে। তবে এ কথা ক্ষুধার্ত মানুষের দিকে ছুড়ে দেওয়া চলবে না, যেন তার অভাব নিয়ে কারও কিছু করার নেই। মাত্র চারটি আয়াত আগে, ৫১:১৯ আয়াতে এমন মানুষদের প্রশংসা আছে, যাদের সম্পদে হক আছে যে চায় তার, আর যে বঞ্চিত তারও। আমার হাত দিয়ে যা কারও কাছে পৌঁছায়, তা তারই ভাগ, আমি শুধু বয়ে নিয়ে গেলাম। এই প্রয়োগটুকু আমাদের, জ্ঞানী ব্যক্তির কথা উপমাতেই শেষ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bedouin Who Asked Why",
          "bn": "যে বেদুইন প্রশ্ন তুলেছিল"
        },
        "p": [
          {
            "en": "Al-Qurtubi tells a story from al-Asma'i and gives no chain for it. Near the mosque of Basra a bedouin asked him to recite something of the speech of the Most Merciful. He recited this surah as far as 51:22, and the man told him that was enough. He slaughtered his camel and shared it out among the passers-by, broke his sword and his bow, and walked off towards the desert repeating the verse. Al-Asma'i was left blaming himself.",
            "bn": "কুরতুবী আসমাঈর মুখে একটি ঘটনা শোনান, কোনো সনদ দেন না। বসরার মসজিদ থেকে ফেরার পথে এক বেদুইন তাঁকে বলল, দয়াময়ের কালাম থেকে কিছু শোনাও। তিনি এই সূরা পড়ে ৫১:২২ পর্যন্ত পৌঁছালেন। লোকটি বলল, যথেষ্ট। সে নিজের উট জবাই করে পথচারীদের মধ্যে বিলিয়ে দিল, তলোয়ার আর ধনুক ভেঙে ফেলল, তারপর আয়াতটি আওড়াতে আওড়াতে মরুভূমির দিকে চলে গেল। আসমাঈ পড়ে রইলেন নিজেকে ধিক্কার দিতে দিতে।"
          },
          {
            "en": "Later, circling the Ka'bah on hajj, al-Asma'i met him again, thin and pale. The man asked for the same recitation, and at 51:22 said that they had found what their Lord promised to be true. Was there more? Al-Asma'i recited 51:23. The bedouin cried out: who angered the Majestic until He swore? Did they not believe what He said, until they drove Him to an oath? He said it three times, the story ends, and with it his life left him.",
            "bn": "পরে হজে তাওয়াফ করতে করতে আসমাঈ আবার তার দেখা পেলেন, রোগা আর ফ্যাকাশে। লোকটি আবার সেই তিলাওয়াত শুনতে চাইল। ৫১:২২ শুনে বলল, রব আমাদের যে ওয়াদা দিয়েছিলেন, তা আমরা সত্য পেয়েছি। এরপর কি আরও আছে? আসমাঈ পড়লেন ৫১:২৩। বেদুইন চিৎকার করে উঠল: মহামহিমকে কে এত রাগাল যে তিনি শপথ করলেন? তারা কি তাঁর কথা বিশ্বাস করেনি, শেষে তাঁকে শপথ পর্যন্ত যেতে হলো? কথাটা সে তিনবার বলল, আর ঘটনার শেষে আছে, সেই সঙ্গেই তার প্রাণ বেরিয়ে গেল।"
          },
          {
            "en": "This is a story, not a hadith, and no ruling rests on it. It does not tell anyone to give away a livelihood, and faith is not measured by who collapses. What stays is the man's question, and it is best put to oneself, never aimed at someone else's faith: how much assurance do I need before I take Allah at His word? The reflection on 37:4 mentions a shorter telling and takes up why He swears at all.",
            "bn": "এ একটি ঘটনা, হাদিস নয়, এর উপর কোনো বিধান দাঁড়ায় না। রুজির উপায় বিলিয়ে দিতে এখানে কাউকে বলা হচ্ছে না। কে শুনে লুটিয়ে পড়ল, তা দিয়ে ঈমানও মাপা যায় না। থেকে যায় লোকটির প্রশ্ন। অন্যের ঈমানের দিকে তাক না করে প্রশ্নটা নিজেকে করাই ভালো: আল্লাহর কথা মেনে নিতে আমার আর কতটা নিশ্চয়তা লাগবে? ৩৭:৪ আয়াতের আলোচনায় ঘটনাটির ছোট একটি বর্ণনা আছে, আর আছে আল্লাহ আদৌ কেন শপথ করেন সেই কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Listening to Yourself Talk",
          "bn": "নিজের কথা নিজে শোনা"
        },
        "p": [
          {
            "en": "At-Tabari, Ibn Kathir and al-Qurtubi bring a report from al-Hasan about people who did not believe their Lord's oath. Al-Hasan says only that it reached him from the Prophet ﷺ and names no one in between, so it is mentioned here, not quoted. Al-Qurtubi adds two on provision: one from Abu Sa'id al-Khudri (RA), which he credits to ath-Tha'labi without grading, and one from Ibn Majah, mentioned in the reflection on 30:40. No commentary read here attaches to this verse a narration it grades as sound.",
            "bn": "তাবারী, ইবন কাসীর ও কুরতুবী হাসান থেকে একটি বর্ণনা আনেন, রবের শপথ শুনেও যারা বিশ্বাস করেনি তাদের নিয়ে। হাসান শুধু বলেন, কথাটি নবী ﷺ থেকে তাঁর কাছে পৌঁছেছে, মাঝখানের কারও নাম বলেন না। তাই এখানে শুধু উল্লেখ রইল, উদ্ধৃতি নয়। রিযিক নিয়ে কুরতুবী আরও দুটি বর্ণনা আনেন। একটি আবু সাঈদ খুদরী (রাঃ) থেকে, সূত্র হিসেবে সা'লাবীর নাম দেন, মান বলেন না। অন্যটি ইবন মাজাহর, ৩০:৪০ আয়াতের আলোচনায় তার উল্লেখ আছে। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে এমন বর্ণনা আনে না, যাকে তারা সহীহ বলেছে।"
          },
          {
            "en": "The Qur'an speaks elsewhere of speech as something given. On the Day, people ask their skins why they testified, and the skins answer that Allah made them speak, He who made everything speak (41:21). And 77:35 tells of a Day on which they will not speak. Read beside those verses, the evidence in 51:23 is itself a gift, in use at the very moment the verse points to it. Joining these verses together is our own reflection.",
            "bn": "কথা বলার ক্ষমতা যে দান, কুরআন তা অন্য জায়গাতেও বলে। সেদিন মানুষ নিজের চামড়াকে জিজ্ঞেস করবে, কেন সাক্ষ্য দিলে? চামড়া বলবে, আল্লাহ আমাদের কথা বলিয়েছেন, যিনি সবকিছুকে কথা বলিয়েছেন (৪১:২১)। আর ৭৭:৩৫ আয়াতে আছে এমন এক দিনের কথা, যেদিন তারা কথা বলবে না। এগুলোর পাশে রেখে পড়লে দেখা যায়, ৫১:২৩ যা প্রমাণ হিসেবে দেখায় তা নিজেই এক নেয়ামত, আর আয়াতটি যখন সেদিকে আঙুল তোলে তখনও আমরা তা ব্যবহার করছি। আয়াতগুলো এভাবে মেলানো আমাদের নিজেদের ভাবনা।"
          },
          {
            "en": "One small practice follows. Say something aloud today, a greeting, a child's name, a line of the Qur'an, and notice that you never wondered whether you were speaking. Then set the promise next to it: as sure as that. If the heart does not feel it yet, there is no need to hide it or despair; ask Allah for certainty and keep listening. The next verse, 51:24, opens the door on Ibrahim (AS) and his guests, who carry a promise to his house.",
            "bn": "এখান থেকে ছোট একটা অভ্যাস গড়া যায়। আজ মুখে কিছু একটা বলুন: একটা সালাম, সন্তানের নাম, কুরআনের একটি আয়াত। খেয়াল করুন, কথা বলছেন কি না তা নিয়ে আপনার মনে প্রশ্নই জাগেনি। এবার ওয়াদাটা তার পাশে রাখুন: ঠিক এতটাই নিশ্চিত। মন এখনো তা অনুভব না করলে লুকানোর কিছু নেই, হতাশ হওয়ারও কিছু নেই। আল্লাহর কাছে ইয়াকীন চান, আর শুনতে থাকুন। পরের আয়াত ৫১:২৪ ইবরাহীম (আঃ) ও তাঁর মেহমানদের দরজা খুলে দেয়, যাঁরা তাঁর ঘরে এক ওয়াদা বয়ে আনেন।"
          }
        ]
      }
    ]
  },
  "51:24-25": {
    "sections": [
      {
        "h": {
          "en": "From an Oath to a Visit",
          "bn": "শপথের পরে এক আগমন"
        },
        "p": [
          {
            "en": "The surah has just sworn by the Lord of the heaven and the earth that what it promises is as true as the fact that you speak (51:23). Then it turns, without a pause, to a story: hal ataka hadithu dayfi Ibrahima al-mukramin, has the story of Ibrahim's honoured guests reached you? Two verses carry the opening of that visit. The guests enter and say salaman, peace, and Ibrahim (AS) answers salamun, peace, adding qawmun munkarun, a people unknown. That is six Arabic words in 51:24 and nine in 51:25.",
            "bn": "সূরাটি এইমাত্র আকাশ ও পৃথিবীর রবের নামে শপথ করে বলেছে, যার প্রতিশ্রুতি দেওয়া হয়েছে তা ঠিক ততটাই সত্য, যতটা সত্য তোমাদের কথা বলা (৫১:২৩)। তারপর কোনো বিরতি ছাড়াই আসে একটি কাহিনি: হাল আতাকা হাদীসু দাইফি ইবরাহীমাল মুকরামীন, ইবরাহীমের সম্মানিত মেহমানদের খবর কি তোমার কাছে পৌঁছেছে? সেই আগমনের শুরুটুকু ধরা আছে দুই আয়াতে। মেহমানেরা ভেতরে এসে বলে সালামান, শান্তি। ইবরাহীম (আঃ) জবাবে বলেন সালামুন, শান্তি, আর সঙ্গে যোগ করেন কাওমুম মুনকারূন, অচেনা লোক। ৫১:২৪-এ আরবি শব্দ ছয়টি, ৫১:২৫-এ নয়টি।"
          },
          {
            "en": "Why a story at this point? At-Tabari reads the verse as Allah speaking to the Prophet ﷺ and telling him that He will bring on those of his people who persist in error and in disbelief, and do not repent, what He brought on the nations before them. It also reminds Quraysh, he says, by telling them those nations' stories and what was done to them. Al-Qurtubi states the aim briefly: the story of Ibrahim (AS) is told to show that Allah destroys whoever denies His signs, as He did the people of Lut.",
            "bn": "এখানে হঠাৎ কাহিনি কেন? তাবারীর ব্যাখ্যায় আল্লাহ এখানে নবী ﷺ-কে জানাচ্ছেন: তাঁর কওমের যারা গোমরাহিতে লেগে থাকবে, কুফরে অটল থাকবে আর তওবা করবে না, তাদের উপর তিনি তা-ই নামাবেন যা আগের জাতিগুলোর উপর নামিয়েছিলেন। তাবারী বলেন, এর মাধ্যমে কুরাইশকেও স্মরণ করানো হচ্ছে, সেই জাতিগুলোর কাহিনি আর তাদের পরিণতি শুনিয়ে। কুরতুবী উদ্দেশ্যটা বলেন সংক্ষেপে: ইবরাহীম (আঃ)-এর কাহিনি আনা হয়েছে এটা দেখাতে যে, যে আল্লাহর আয়াতকে মিথ্যা বলে, আল্লাহ তাকে ধ্বংস করেন, যেমন করেছিলেন লূতের কওমকে।"
          },
          {
            "en": "The guests, as-Sa'di explains, were the angels whom Allah sent to destroy the people of Lut, with orders to pass by Ibrahim on the way, so they came to him in the form of guests. Ibn Kathir and al-Qurtubi both note that the story was told before, in Surah Hud and in al-Hijr; the parallel passages are 11:69 to 11:73 and 15:51 to 15:60. Ma'arif al-Qur'an heads its comment on 51:25 'Comforting the Messenger of Allah', so the same scene that warns the deniers also reaches the Prophet ﷺ as consolation.",
            "bn": "সা'দী জানান, এই মেহমানেরা ছিলেন সেই ফেরেশতা, যাঁদের আল্লাহ পাঠিয়েছিলেন লূতের কওমকে ধ্বংস করতে। পথে ইবরাহীম (আঃ)-এর কাছে হয়ে যাওয়ার নির্দেশ ছিল তাঁদের প্রতি, তাই তাঁরা এলেন মেহমানের বেশে। ইবন কাসীর ও কুরতুবী দুজনেই মনে করিয়ে দেন, কাহিনিটি আগে সূরা হূদ ও সূরা হিজরে এসেছে। সমান্তরাল অংশগুলো হলো ১১:৬৯ থেকে ১১:৭৩ আর ১৫:৫১ থেকে ১৫:৬০। মাআরিফুল কুরআন ৫১:২৫-এর আলোচনার শিরোনাম দিয়েছে 'রাসূলুল্লাহর সান্ত্বনা'। অর্থাৎ যে দৃশ্য অস্বীকারকারীদের সতর্ক করে, সেই দৃশ্যই নবী ﷺ-এর কাছে পৌঁছায় সান্ত্বনা হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hal Ataka, Asked or Told",
          "bn": "হাল আতাকা: প্রশ্ন, নাকি খবর"
        },
        "p": [
          {
            "en": "The verse opens with a question, hal ataka, and the commentators differ over what kind of question it is. Al-Qurtubi's first gloss is a-lam ya'tika, has it not come to you? It is a question whose answer is taken for granted, meant to draw the listener in. As-Sa'di reads it the same way, a-ma ja'aka, has it not reached you, and says what the story holds: their strange and wondrous news, naba'uhum al-gharib al-'ajib. A story introduced like this asks for attention before it has said anything at all.",
            "bn": "আয়াতটি শুরু হয় প্রশ্ন দিয়ে, হাল আতাকা। প্রশ্নটা কেমন, তা নিয়ে তাফসীরকারদের মত এক নয়। কুরতুবীর প্রথম ব্যাখ্যা: আলাম ইয়া'তিকা, তোমার কাছে কি আসেনি? উত্তর এখানে আগে থেকেই জানা, প্রশ্নের কাজ শুধু শ্রোতাকে কাছে টেনে আনা। সা'দীও একইভাবে পড়েন: আমা জাআকা, তোমার কাছে কি পৌঁছায়নি? আর তিনি বলে দেন কাহিনিতে কী আছে: তাঁদের অদ্ভুত, বিস্ময়কর খবর, নাবাউহুমুল গারীবুল আজীব। এভাবে যে কাহিনি শুরু হয়, তা কিছু বলার আগেই শ্রোতার মনোযোগ চেয়ে নেয়।"
          },
          {
            "en": "Al-Qurtubi then records a second view under qila, it is said: hal here carries the sense of qad, indeed, so the verse informs rather than asks. The story of Ibrahim's guests has indeed reached you. He cites as a parallel 76:1, hal ata 'ala al-insani hinun min ad-dahr. At-Tabari spells out the address, has it reached you, O Muhammad, and al-Muyassar inserts ayyuha ar-rasul, O Messenger, after the opening words. On either reading the one first addressed is the Prophet ﷺ, and through him every later listener.",
            "bn": "এরপর কুরতুবী 'বলা হয়' কথাটি দিয়ে দ্বিতীয় একটি মত আনেন: এখানে হাল শব্দটি কাদ অর্থে, অর্থাৎ নিশ্চয়ই। তাহলে আয়াতটি প্রশ্ন করছে না, খবর দিচ্ছে: ইবরাহীমের মেহমানদের কাহিনি নিশ্চয়ই তোমার কাছে পৌঁছেছে। নজির হিসেবে তিনি আনেন ৭৬:১, হাল আতা আলাল ইনসানি হীনুম মিনাদ দাহর। তাবারী সম্বোধনটা খুলে বলেন: হে মুহাম্মাদ, তোমার কাছে কি পৌঁছেছে? মুয়াসসার শুরুর শব্দের পরেই জুড়ে দেয় আইয়্যুহার রাসূল, হে রাসূল। যে অর্থই নেওয়া হোক, প্রথম সম্বোধিত নবী ﷺ, আর তাঁর মাধ্যমে পরের প্রত্যেক শ্রোতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Honoured in Whose Eyes?",
          "bn": "কার কাছে সম্মানিত?"
        },
        "p": [
          {
            "en": "The word that draws the most comment is al-mukramin, the honoured ones. Honoured by whom? One answer is Allah. Al-Qurtubi glosses it 'inda Allah, with Allah, and gives as proof 21:26, bal 'ibadun mukramun, rather, they are honoured servants, a verse about the angels. Al-Baghawi records the same view under qila: they were angels noble with Allah, and he quotes the same verse. Al-Muyassar holds both sides in one phrase: the guests whom he honoured, and they were among the noble angels, min al-mala'ika al-kiram.",
            "bn": "সবচেয়ে বেশি আলোচনা হয়েছে আল-মুকরামীন শব্দটি নিয়ে, অর্থাৎ সম্মানিতরা। কার কাছে সম্মানিত? এক উত্তর: আল্লাহর কাছে। কুরতুবী এর ব্যাখ্যা দেন ইনদাল্লাহ, আল্লাহর কাছে। প্রমাণ হিসেবে আনেন ২১:২৬, বাল ইবাদুম মুকরামূন, বরং তাঁরা সম্মানিত বান্দা। আয়াতটি ফেরেশতাদের নিয়ে। বাগাভীও 'বলা হয়' দিয়ে একই মত উল্লেখ করেন: তাঁরা ছিলেন আল্লাহর কাছে সম্মানিত ফেরেশতা, আর তিনিও একই আয়াত উদ্ধৃত করেন। মুয়াসসার এক বাক্যে দুই দিকই ধরে রাখে: যে মেহমানদের তিনি সম্মান করেছিলেন, আর তাঁরা ছিলেন সম্মানিত ফেরেশতাদের অন্তর্ভুক্ত, মিনাল মালাইকাতিল কিরাম।"
          },
          {
            "en": "The other answer is Ibrahim (AS). At-Tabari's own explanation is that Ibrahim and Sara served them in person, khadamahum bi-anfusihima. He then cites Mujahid, through Ibn Abi Najih: Ibrahim honoured them and told his household to bring them the calf. Al-Qurtubi gives Mujahid's reason as Ibrahim serving them himself, and al-Baghawi has the same from Mujahid. Al-Baghawi adds a view under qila: Ibrahim honoured them by hastening their meal and attending to them himself with a cheerful face, bi-talaqat al-wajh.",
            "bn": "অন্য উত্তর: ইবরাহীম (আঃ)-এর কাছে। তাবারীর নিজের ব্যাখ্যা হলো, ইবরাহীম ও সারা নিজেরাই তাঁদের খেদমত করেছিলেন, খাদামাহুম বিআনফুসিহিমা। এরপর তিনি ইবন আবী নাজীহের সূত্রে মুজাহিদের কথা আনেন: ইবরাহীম তাঁদের সম্মান করলেন এবং ঘরের লোকদের বললেন তাঁদের জন্য বাছুর আনতে। কুরতুবী মুজাহিদের কারণটা দেন এভাবে: ইবরাহীম নিজ হাতে তাঁদের খেদমত করেছিলেন। বাগাভীও মুজাহিদ থেকে একই কথা আনেন। তিনি 'বলা হয়' দিয়ে আরেকটি মতও যোগ করেন: ইবরাহীম তাঁদের সম্মান করেছিলেন দ্রুত খাবার এনে, আর হাসিমুখে নিজে তাঁদের পাশে থেকে, বিতালাকাতিল ওয়াজহ।"
          },
          {
            "en": "Two more views sit between these. Al-Baghawi records under qila that they were the guests of Ibrahim, the most generous of creation, and the guests of the generous are honoured. Ibn Kathir's gloss is brief: those for whom honour had been prepared, alladhina arsada lahum al-karama. Then there is Ibn 'Abbas, and here the two books differ. Al-Qurtubi has him say they were called honoured because they were ghayr madh'urin, not alarmed. Al-Baghawi, introducing it with ruwiya, it is narrated, has ghayr mad'uwwin: they came uninvited. Each is given here as its own book has it.",
            "bn": "এ দুইয়ের মাঝামাঝি আরও দুটি মত আছে। বাগাভী 'বলা হয়' দিয়ে উল্লেখ করেন: তাঁরা ছিলেন ইবরাহীমের মেহমান, আর ইবরাহীম ছিলেন সৃষ্টির মধ্যে সবচেয়ে উদার। উদার মানুষের মেহমান তো সম্মানিতই হয়। ইবন কাসীরের ব্যাখ্যা ছোট: যাঁদের জন্য সম্মান আগে থেকেই প্রস্তুত রাখা হয়েছিল, আল্লাযীনা আরসাদা লাহুমুল কারামা। তারপর আছে ইবন আব্বাস (রাঃ)-এর কথা, আর এখানে দুই কিতাবের বর্ণনা আলাদা। কুরতুবীর বর্ণনায় তিনি বলেন, তাঁদের সম্মানিত বলা হয়েছে কারণ তাঁরা ছিলেন গাইরু মাযউরীন, ভীতসন্ত্রস্ত নন। বাগাভী 'বর্ণিত আছে' বলে আনেন গাইরু মাদউওয়ীন: তাঁরা এসেছিলেন দাওয়াত ছাড়াই। এখানে প্রত্যেকটি দেওয়া হলো তার নিজের কিতাবে যেমন আছে তেমনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Jug, the Basin, the Guest",
          "bn": "জগ, গামলা আর মেহমান"
        },
        "p": [
          {
            "en": "Al-Qurtubi follows Mujahid's view with a story. 'Abd al-Wahhab relates that 'Ali ibn 'Iyad told him he had harisa at home and asked what he thought of it. He said he thought very well of it, and 'Ali took him home. 'Ali called for his servant, who was out, and the next thing 'Abd al-Wahhab saw was 'Ali himself carrying the jug and the basin, a napkin over his shoulder. Dismayed, he protested. 'Ali answered: you are honoured with us, and the honoured one is served in person; look at hal ataka hadithu dayfi Ibrahima al-mukramin.",
            "bn": "মুজাহিদের মতের পরে কুরতুবী একটি ঘটনা আনেন। আবদুল ওয়াহহাব বলেন, আলী ইবন ইয়াদ তাঁকে বললেন, ঘরে হারীসা আছে, কেমন মনে হয়? তিনি বললেন, খুব ভালো মনে হয়। আলী তাঁকে বাড়িতে নিয়ে গেলেন। ভেতরে গিয়ে খাদেমকে ডাকলেন, কিন্তু সে বাইরে ছিল। আবদুল ওয়াহহাব হঠাৎ দেখেন, আলী নিজেই জগ আর গামলা নিয়ে আসছেন, কাঁধে রুমাল। তিনি বিব্রত হয়ে আপত্তি করলেন। আলী বললেন, আপনি আমাদের কাছে সম্মানিত, আর সম্মানিত মেহমানের খেদমত করতে হয় নিজের হাতে। দেখুন আল্লাহর বাণী: হাল আতাকা হাদীসু দাইফি ইবরাহীমাল মুকরামীন।"
          },
          {
            "en": "Ibn Kathir draws a legal note from the verse in one sentence. Imam Ahmad and a group of scholars, he writes, held that hosting the one who stops with you is obligatory, wujub ad-diyafa li-n-nazil, and the Sunna came with that, as the apparent sense of the revelation also shows. That is his report of their position, and this article adds no ruling of its own. Al-Baghawi closes his comment on 51:24 with a hadith he introduces with rawayna, we have narrated, without naming a collection.",
            "bn": "ইবন কাসীর এ আয়াত থেকে এক বাক্যে একটি ফিকহি কথা টানেন। তিনি লেখেন, ইমাম আহমাদ ও আলেমদের একটি দল মনে করেছেন, যে মেহমান আপনার কাছে এসে ওঠে তার আপ্যায়ন করা ওয়াজিব, উজূবুদ দিয়াফাতি লিন নাযীল। সুন্নাহও এ কথাই এনেছে, যেমন কুরআনের বাহ্যিক অর্থেও তা স্পষ্ট। এটা তাঁদের মত সম্পর্কে ইবন কাসীরের বিবরণ। এ লেখা নিজের পক্ষ থেকে কোনো ফিকহি রায় দিচ্ছে না। বাগাভী ৫১:২৪-এর আলোচনা শেষ করেন একটি হাদীস দিয়ে। তিনি শুরু করেন রাওয়াইনা, আমরা বর্ণনা করেছি বলে, কোনো হাদীসগ্রন্থের নাম না নিয়ে।"
          },
          {
            "en": "The wording he gives is found in Sahih al-Bukhari (6018), in these words. Narrated Abu Huraira: Allah's Messenger (ﷺ) said, \"Anybody who believes in Allah and the Last Day should not harm his neighbor, and anybody who believes in Allah and the Last Day should entertain his guest generously and anybody who believes in Allah and the Last Day should talk what is good or keep quiet. (i.e. abstain from all kinds of evil and dirty talk).\" It is a general teaching on guests, not a report about these verses' revelation; al-Baghawi joins it to the verse by its theme.",
            "bn": "তিনি যে শব্দগুলো দেন, তা সহীহ বুখারীতে (৬০১৮) আছে। আবু হুরাইরা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"যে আল্লাহ ও শেষ দিবসে ঈমান রাখে, সে যেন প্রতিবেশীকে কষ্ট না দেয়। যে আল্লাহ ও শেষ দিবসে ঈমান রাখে, সে যেন তার মেহমানের সম্মান করে। আর যে আল্লাহ ও শেষ দিবসে ঈমান রাখে, সে যেন ভালো কথা বলে, নয়তো চুপ থাকে।\" (আমাদের অনুবাদ)। এটি মেহমান সম্পর্কে একটি সাধারণ শিক্ষা, এ আয়াতগুলো নাজিল হওয়ার প্রেক্ষাপট নয়। বাগাভী বিষয়ের মিলের কারণে একে আয়াতের সঙ্গে জুড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Salaman Answered by Salamun",
          "bn": "সালামান-এর জবাবে সালামুন"
        },
        "p": [
          {
            "en": "The guests' greeting comes in the accusative, salaman; Ibrahim's reply comes in the nominative, salamun. Ibn Kathir makes a point of the change: the nominative is stronger and firmer than the accusative, ar-raf'u aqwa wa-athbat, so his reply was better than the greeting. He cites 4:86, the command to answer a greeting with something better or return it, and concludes that al-Khalil, the Friend of Allah, chose the better. Ma'arif al-Qur'an explains why: the nominative makes a nominal sentence, which carries greater strength, continuity and persistence.",
            "bn": "মেহমানদের সালাম এসেছে নসব অবস্থায়, সালামান। ইবরাহীম (আঃ)-এর জবাব এসেছে রফা অবস্থায়, সালামুন। ইবন কাসীর এই পরিবর্তনকে গুরুত্ব দেন। তাঁর কথা, রফা নসবের চেয়ে বেশি শক্তিশালী ও দৃঢ়, আর-রাফউ আকওয়া ওয়া আসবাত। তাই তাঁর জবাব ছিল সালামের চেয়েও উত্তম। তিনি ৪:৮৬ উল্লেখ করেন, যেখানে আদেশ আছে সালামের জবাব আরও উত্তমভাবে দিতে, অথবা অন্তত সেটাই ফিরিয়ে দিতে। তাঁর উপসংহার: খলীলুল্লাহ উত্তমটাই বেছে নিয়েছিলেন। মাআরিফুল কুরআন কারণটা বুঝিয়ে বলে: রফা দিয়ে বাক্যটি হয় নামবাচক বাক্য, যাতে থাকে বেশি দৃঢ়তা, ধারাবাহিকতা ও স্থায়িত্বের ভাব।"
          },
          {
            "en": "What does salamun mean as a reply? Al-Qurtubi and as-Sa'di supply 'alaykum: upon you be peace, and al-Muyassar has him return the greeting with salamun 'alaykum. Al-Qurtubi adds that it may also mean amri salam, my affair is peace, or raddi lakum salam, my reply to you is peace. On the reading itself, at-Tabari reports that most readers of Madina and Basra read salamun, meaning peace be upon you, while most readers of Kufa read silmun, meaning antum silm, you are peace. Al-Qurtubi says the Kufans read silm, except 'Asim.",
            "bn": "জবাব হিসেবে সালামুন-এর অর্থ কী? কুরতুবী ও সা'দী এর সঙ্গে যোগ করেন আলাইকুম: আপনাদের উপর শান্তি। মুয়াসসারও লেখে, তিনি সালামুন আলাইকুম বলে সালামের জবাব দিলেন। কুরতুবী আরও বলেন, এর অর্থ হতে পারে আমরী সালাম, আমার ব্যাপার শান্তি, অথবা রাদ্দী লাকুম সালাম, তোমাদের প্রতি আমার জবাব শান্তি। কিরাআত প্রসঙ্গে তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী পড়েছেন সালামুন, অর্থাৎ আপনাদের উপর শান্তি। আর কুফার অধিকাংশ কারী পড়েছেন সিলমুন, অর্থাৎ আনতুম সিলম, তোমরা শান্তি। কুরতুবী বলেন, আসিম ছাড়া কুফার কারীরা সিলম পড়েছেন।"
          },
          {
            "en": "The difference of a vowel at the end of one word carries a lesson that needs no commentary to state. The guests offered peace; Ibrahim (AS) did not merely echo it but returned it in the firmer form, before he knew who they were and before any food had been brought. Ibn Kathir reads this as obedience to the instruction of 4:86. Whoever is greeted, by a friend or a stranger, has the same choice in front of them: the bare minimum, or the fuller reply.",
            "bn": "একটি শব্দের শেষে এক স্বরচিহ্নের পার্থক্য, অথচ তাতে এমন এক শিক্ষা আছে যা বলে দিতে ব্যাখ্যার দরকার পড়ে না। মেহমানেরা শান্তির সালাম দিলেন। ইবরাহীম (আঃ) শুধু সেটাই ফিরিয়ে দেননি, দিয়েছেন আরও দৃঢ় রূপে। তখনো তিনি জানেন না তাঁরা কারা, তখনো খাবারও আসেনি। ইবন কাসীর একে দেখেন ৪:৮৬-এর নির্দেশ পালন হিসেবে। বন্ধু হোক বা অচেনা, যাকেই সালাম দেওয়া হয়, তার সামনে একই বাছাই: কোনোমতে দায় সারা জবাব, নাকি পূর্ণ জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "A People He Could Not Place",
          "bn": "যাঁদের তিনি চিনতে পারেননি"
        },
        "p": [
          {
            "en": "Then come the last two words, qawmun munkarun. At-Tabari explains: a people we do not know, and notes that qawmun is in the nominative because antum, you are, is understood before it. Al-Muyassar and al-Baghawi give the same sense: strangers, ghuraba', whom we do not know. Ibn Kathir says why they seemed strange: the angels, whom he names as Jibril, Israfil and Mika'il, came to him in the form of handsome youths with great awe upon them, and that is why he said qawmun munkarun.",
            "bn": "এরপর শেষ দুটি শব্দ, কাওমুম মুনকারূন। তাবারীর ব্যাখ্যা: এমন লোক যাদের আমরা চিনি না। তিনি জানান, কাওমুন শব্দটি রফা অবস্থায় আছে, কারণ এর আগে আনতুম, তোমরা, শব্দটি উহ্য। মুয়াসসার ও বাগাভীর অর্থও একই: অপরিচিত লোক, গুরাবা, যাদের আমরা চিনি না। কেন তাঁদের অচেনা লাগল, ইবন কাসীর তা বলেন। ফেরেশতারা, যাঁদের তিনি জিবরীল, ইসরাফীল ও মীকাঈল বলে উল্লেখ করেন, এসেছিলেন সুদর্শন যুবকের রূপে, তাঁদের চেহারায় ছিল গভীর গাম্ভীর্য। সে কারণেই তিনি বললেন কাওমুম মুনকারূন।"
          },
          {
            "en": "Was it said aloud? Al-Baghawi reports Ibn 'Abbas: he said within himself, these are a people we do not know. Ma'arif al-Qur'an gives both possibilities: he thought it to himself, or he put it to the guests as a question, to find out who they were. As-Sa'di reads it as an opening for introductions: you are a people unknown, so I would like you to make yourselves known to me. He adds that Ibrahim did not recognise them until afterwards, which is where 51:28 takes the story.",
            "bn": "কথাটা কি তিনি মুখে বলেছিলেন? বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: তিনি মনে মনে বললেন, এরা এমন লোক যাদের আমরা চিনি না। মাআরিফুল কুরআন দুটি সম্ভাবনাই রাখে: তিনি হয়তো মনে মনে ভেবেছিলেন, অথবা মেহমানদের কাছে প্রশ্নের আকারে বলেছিলেন, তাঁরা কারা তা জানার জন্য। সা'দী একে দেখেন পরিচয় জানতে চাওয়ার সূচনা হিসেবে: আপনারা অপরিচিত লোক, তাই আমি চাই আপনারা নিজেদের পরিচয় দিন। তিনি আরও বলেন, ইবরাহীম (আঃ) তাঁদের চিনেছিলেন পরে। সেই পরের অংশেই কাহিনিকে নিয়ে যায় ৫১:২৮।"
          }
        ]
      },
      {
        "h": {
          "en": "Further Reasons, and a Headcount",
          "bn": "আরও কারণ, আর কতজন এলেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi record further reasons. Al-Qurtubi gives one under qila: he saw them in a form neither of humans nor of the angels he knew. Both books record under qila that they entered without asking leave, and both cite Abu l-'Aliya: their greeting of peace was unfamiliar in that time and land. Al-Qurtubi adds, under qila, that ankarahum can mean he feared them, citing a line of poetry; that fear belongs to 51:28. None of these is a judgement on Ibrahim (AS); each tries to say what made the visitors unfamiliar.",
            "bn": "কুরতুবী ও বাগাভী আরও কিছু কারণ উল্লেখ করেন। কুরতুবী 'বলা হয়' দিয়ে একটি আনেন: তিনি তাঁদের এমন রূপে দেখেছিলেন, যা মানুষেরও নয়, আবার তাঁর চেনা ফেরেশতাদেরও নয়। দুজনেই 'বলা হয়' দিয়ে উল্লেখ করেন, তাঁরা অনুমতি না নিয়ে ভেতরে ঢুকেছিলেন। দুজনেই আবুল আলিয়ার কথাও আনেন: সেই যুগে, সেই দেশে তাঁদের সালামটাই ছিল অপরিচিত। কুরতুবী 'বলা হয়' দিয়ে আরও বলেন, আনকারাহুম মানে হতে পারে তিনি তাঁদের ভয় পেলেন, আর এর পক্ষে একটি কবিতার চরণ আনেন। সেই ভয়ের কথা ৫১:২৮-এর। এর কোনোটিই ইবরাহীম (আঃ)-এর বিচার নয়। প্রতিটি কেবল বোঝাতে চায়, মেহমানদের কোন দিকটা অচেনা ঠেকেছিল।"
          },
          {
            "en": "Who were they, and how many? The verse does not say. Al-Qurtubi gathers the reports: Ibn 'Abbas names Jibril, Mika'il and Israfil, and 'Uthman ibn Hisn adds Rafa'il; Muhammad ibn Ka'b says Jibril came with nine others; 'Ata' and a group say there were three, Jibril and Mika'il with another angel. Al-Baghawi refers the reader to Surah Hud, where he gave their number. Ibn Kathir's three names were noted above. The reports differ, and the verse itself keeps its attention on the greeting.",
            "bn": "তাঁরা কারা, কতজন? আয়াত তা বলে না। কুরতুবী বর্ণনাগুলো একত্র করেন। ইবন আব্বাস (রাঃ) নাম বলেন জিবরীল, মীকাঈল ও ইসরাফীলের, আর উসমান ইবন হিসন যোগ করেন রাফাঈলের নাম। মুহাম্মাদ ইবন কা'ব বলেন, জিবরীলের সঙ্গে ছিলেন আরও নয়জন। আতা ও একদল বলেন, তাঁরা ছিলেন তিনজন: জিবরীল, মীকাঈল আর তাঁদের সঙ্গে আরেক ফেরেশতা। বাগাভী পাঠককে পাঠান সূরা হূদের আলোচনায়, যেখানে তিনি তাঁদের সংখ্যা বলেছেন। ইবন কাসীরের দেওয়া তিন নাম ওপরে এসেছে। বর্ণনাগুলো ভিন্ন ভিন্ন, আর আয়াত নিজে মনোযোগ রাখে সালামের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Peace Before the Meal",
          "bn": "খাবারের আগে সালাম"
        },
        "p": [
          {
            "en": "The scene stops at the threshold. In 51:26 Ibrahim (AS) goes to his household and returns with a fat calf; the meal, the untouched plate and the fear belong to the verses after. These two give the arrival: a greeting returned in fuller form, an honest word about not knowing the visitors, and a description, al-mukramin, that the commentators read as the guests' rank with Allah, as the treatment they met at his door, or as both.",
            "bn": "দৃশ্যটি থেমে যায় দরজার কাছেই। ৫১:২৬-এ ইবরাহীম (আঃ) ঘরের লোকদের কাছে যান আর ফিরে আসেন একটি মোটাতাজা বাছুর নিয়ে। খাবার, অছোঁয়া থালা আর ভয়ের কথা পরের আয়াতগুলোর। এই দুই আয়াত দেখায় শুধু আগমন: আরও পূর্ণ করে ফেরানো সালাম, অতিথিদের না চেনার সৎ স্বীকারোক্তি, আর আল-মুকরামীন বিশেষণটি। তাফসীরকারেরা একে পড়েছেন আল্লাহর কাছে মেহমানদের মর্যাদা হিসেবে, তাঁর দরজায় তাঁরা যে আপ্যায়ন পেয়েছিলেন তা হিসেবে, অথবা দুটোই।"
          },
          {
            "en": "The frame matters as well. At-Tabari and al-Qurtubi read the story as a warning to those who deny, and the guests were on their way to the people of Lut. The verses describe what the text describes, a people of the past and the judgement it records; they license nothing against any living person or community. For the reader the lesson sits closer to home: answer a greeting in kind or better, and honour a guest before learning who the guest is.",
            "bn": "কাহিনির কাঠামোটাও মনে রাখা দরকার। তাবারী ও কুরতুবী একে পড়েন অস্বীকারকারীদের প্রতি সতর্কবার্তা হিসেবে, আর মেহমানেরা যাচ্ছিলেন লূতের কওমের দিকে। আয়াতগুলো কেবল তা-ই বর্ণনা করে, যা পাঠে আছে: অতীতের এক জাতি আর তাদের উপর নেমে আসা ফয়সালা। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। পাঠকের শিক্ষা বরং ঘরের কাছেই: সালামের জবাব দিন সমান বা আরও উত্তম করে, আর মেহমানের পরিচয় জানার আগেই তাকে সম্মান করুন।"
          }
        ]
      }
    ]
  },
  "51:27": {
    "sections": [
      {
        "h": {
          "en": "Five Words at the Table",
          "bn": "দস্তরখানে পাঁচটি শব্দ"
        },
        "p": [
          {
            "en": "Fa-qarrabahu ilayhim, qala ala ta'kulun: then he brought it near to them; he said, will you not eat? Five Arabic words, and two movements in them: a hand that brings the dish close and a voice that offers it. The verse sits inside a short scene that opens at 51:24 with the honoured guests of Ibrahim (AS). In 51:25 they greet him and he returns the greeting, finding them a people unknown. In 51:26 he goes to his household and comes back with a fat calf. This verse is the moment the meal reaches them.",
            "bn": "ফা-কাররাবাহু ইলাইহিম, কালা আলা তা'কুলূন: তারপর তিনি সেটি তাদের কাছে এগিয়ে দিলেন, বললেন, আপনারা খাবেন না? আরবিতে মাত্র পাঁচটি শব্দ, আর তাতে দুটি নড়াচড়া। একটি হাত, যা খাবার কাছে এগিয়ে দেয়। একটি কণ্ঠ, যা খেতে অনুরোধ করে। আয়াতটি ছোট্ট এক দৃশ্যের অংশ, যা ৫১:২৪ আয়াতে শুরু হয় ইবরাহীম (আঃ)-এর সম্মানিত মেহমানদের কথা দিয়ে। ৫১:২৫ আয়াতে তারা সালাম দেয়, তিনি জবাব দেন এবং বুঝতে পারেন এরা অচেনা লোক। ৫১:২৬ আয়াতে তিনি ঘরের লোকদের কাছে গিয়ে একটি মোটাতাজা বাছুর নিয়ে ফেরেন। আর এই আয়াতে খাবার পৌঁছায় মেহমানদের সামনে।"
          },
          {
            "en": "The story is told more than once in the Qur'an. Ibn Kathir's abridged commentary opens the passage by noting that it was mentioned before in Surah Hud and Surah al-Hijr, and he quotes 11:69, where Ibrahim (AS) hastens to bring a roasted calf, hanidh, which he explains as roasted on hot coals. Here in Surah adh-Dhariyat the telling is brief, and the brevity throws weight on small details: where the food was set, and how the invitation was worded. The commentators' notes on this verse are short, and almost all of them concern those two details.",
            "bn": "কাহিনিটি কুরআনে একাধিকবার এসেছে। ইবন কাসীরের সংক্ষিপ্ত তাফসীর এই অংশের শুরুতেই মনে করিয়ে দেয়, সূরা হূদ ও সূরা হিজরে এ ঘটনা আগে বলা হয়েছে। তিনি ১১:৬৯ আয়াত উদ্ধৃত করেন, যেখানে ইবরাহীম (আঃ) দেরি না করে ভুনা বাছুর নিয়ে আসেন। সেখানকার শব্দ হানীয, আর ইবন কাসীর এর ব্যাখ্যা দেন গরম কয়লায় ভুনা। সূরা যারিয়াতে বর্ণনাটা সংক্ষিপ্ত। এই সংক্ষেপের কারণেই ছোট ছোট খুঁটিনাটির ওজন বেড়ে যায়: খাবার কোথায় রাখা হলো, আর দাওয়াতের কথাগুলো কেমন ছিল। এ আয়াতে তাফসীরকারদের মন্তব্য অল্প, আর তার প্রায় সবটাই এই দুটি বিষয় নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Carried to Them, Not Called",
          "bn": "ডেকে নয়, এগিয়ে দিয়ে"
        },
        "p": [
          {
            "en": "Ibn Kathir glosses qarrabahu ilayhim with a single word, adnahu minhum: he brought it close to them. The verb comes from the root q-r-b, nearness, and its doubled form says that he made the dish near, not merely that it was near. Al-Qurtubi adds only that the thing brought near is the calf, ya'ni al-'ijl. Al-Muyassar lays out the whole sequence in plain steps: he slaughtered the fat calf, roasted it over the fire, then placed it in front of them, wada'ahu amamahum. As-Sa'di says simply that he brought it near and offered them the food.",
            "bn": "ইবন কাসীর কাররাবাহু ইলাইহিম-এর ব্যাখ্যা দেন এক শব্দে, আদনাহু মিনহুম: তিনি সেটি তাদের কাছে নিয়ে গেলেন। ক্রিয়াটির মূল ক-র-ব, অর্থ নৈকট্য। আর দ্বিত্বযুক্ত রূপটি বলে, খাবার আপনা থেকে কাছে ছিল না, তিনি নিজে তা কাছে এনেছিলেন। কুরতুবী শুধু যোগ করেন, যা কাছে আনা হলো তা সেই বাছুর, ইয়া'নিল ইজল। মুয়াসসার পুরো ঘটনাটা সহজ ধাপে সাজায়: তিনি মোটাতাজা বাছুরটি জবাই করলেন, আগুনে ভুনলেন, তারপর তাদের সামনে রাখলেন, ওয়াদা'আহু আমামাহুম। সা'দী সংক্ষেপে বলেন, তিনি খাবার কাছে এনে তাদের খেতে অনুরোধ করলেন।"
          },
          {
            "en": "Ibn Kathir draws a point of manners from the placing itself. Ibrahim (AS), he says, did not put the food down somewhere and then tell his guests iqtarabu, come closer; he set it between their hands, bayna aydihim. The difference is small and easy to miss. A host who calls his guests to the food asks them to get up and come to his generosity. A host who carries the food to them spares them even that. Ma'arif al-Qur'an relays the same point under its heading on the rules of entertaining guests, naming Ibn Kathir as its source.",
            "bn": "রাখার ধরন থেকেই ইবন কাসীর আদবের একটি কথা বের করেন। তিনি বলেন, ইবরাহীম (আঃ) খাবার কোথাও নামিয়ে রেখে মেহমানদের বলেননি, ইকতারিবূ, কাছে আসুন। তিনি তা রেখেছিলেন তাদের হাতের সামনে, বাইনা আইদীহিম। পার্থক্যটা ছোট, সহজেই চোখ এড়িয়ে যায়। যে মেজবান মেহমানকে খাবারের কাছে ডাকেন, তিনি তাদের উঠে এসে তাঁর বদান্যতা নিতে বলেন। আর যিনি খাবার বয়ে নিয়ে যান তাদের কাছে, তিনি সেই কষ্টটুকুও তাদের দেন না। মাআরিফুল কুরআন মেহমানদারির নিয়ম শিরোনামে একই কথা তুলে ধরে, আর উৎস হিসেবে ইবন কাসীরের নাম নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Offer Shaped as a Question",
          "bn": "প্রশ্নের আকারে প্রস্তাব"
        },
        "p": [
          {
            "en": "The second half of the verse is speech: qala ala ta'kulun, he said, will you not eat? Ibn Kathir's first comment on it is brief: talattuf fi al-'ibara wa-'ardun hasan, gentleness in the wording and a fine offer. A little later he explains what he means. Ibrahim (AS) did not give his guests an order that would weigh on whoever heard it, in the decisive form of a command, bi-sighat al-jazm. He said ala ta'kulun by way of offering and gentleness, 'ala sabil al-'ard wa-t-talattuf.",
            "bn": "আয়াতের দ্বিতীয় অর্ধেক কথা: কালা আলা তা'কুলূন, তিনি বললেন, আপনারা খাবেন না? এ নিয়ে ইবন কাসীরের প্রথম মন্তব্য খুব ছোট: তালাত্তুফুন ফিল ইবারাহ ওয়া আরদুন হাসান, কথায় কোমলতা আর সুন্দর প্রস্তাব। একটু পরে তিনি এর ব্যাখ্যা দেন। ইবরাহীম (আঃ) মেহমানদের এমন কোনো হুকুম দেননি, যা শ্রোতার কাছে ভারী লাগে, অর্থাৎ নির্দেশের দৃঢ় রূপে, বি-সীগাতিল জাযম। তিনি আলা তা'কুলূন বলেছিলেন প্রস্তাব আর কোমলতার পথে, আলা সাবীলিল আরদি ওয়াত-তালাত্তুফ।"
          },
          {
            "en": "Ibn Kathir then gives an everyday comparison: it is as when someone says today, if you see fit to do a kindness, to be generous and to give, then do so. The request is real, but it comes wrapped in deference to the one being asked. His English abridgement renders it as one of us saying to a guest, would you be kind and generous to do such and such. Al-Muyassar uses the same verb as Ibn Kathir: he was gentle, talattafa, in inviting them to the food. As-Sa'di's word for it is 'arada, he offered.",
            "bn": "তারপর ইবন কাসীর দৈনন্দিন জীবনের একটি তুলনা দেন। আজকাল কেউ যেমন বলে, আপনি যদি দয়া করে একটু অনুগ্রহ করেন, একটু উদার হয়ে দান করেন, তাহলে করুন। অনুরোধটা সত্যিই অনুরোধ, কিন্তু তা মোড়ানো থাকে যাঁকে বলা হচ্ছে তাঁর প্রতি সম্মানে। তাঁর তাফসীরের ইংরেজি সংক্ষেপে কথাটা এসেছে এভাবে: আমাদের কেউ মেহমানকে যেমন বলে, আপনি কি দয়া করে অমুক কাজটা করবেন? মুয়াসসার ইবন কাসীরের একই ক্রিয়া ব্যবহার করে: খাবারে ডাকার সময় তিনি কোমল ছিলেন, তালাত্তাফা। সা'দী শব্দ বেছে নেন আরাদা, অর্থাৎ তিনি প্রস্তাব দিলেন।"
          },
          {
            "en": "Ma'arif al-Qur'an carries Ibn Kathir's comparison into its own idiom. The question, it says, is like one of us saying to a guest: would you kindly partake of it, even if you are not hungry, at least for my sake? The last clause is Ma'arif's own colouring; Ibn Kathir's Arabic says nothing about hunger. Yet it catches what Ibn Kathir, al-Muyassar and as-Sa'di share. The host is not testing the guest's appetite or insisting that the meal be finished. He is offering it, and the choice is left with the guest.",
            "bn": "মাআরিফুল কুরআন ইবন কাসীরের তুলনাটিকে নিজের ভাষায় নিয়ে আসে। তার মতে প্রশ্নটা এমন, যেন আমাদের একজন মেহমানকে বলছে: দয়া করে একটু মুখে দিন, খিদে না থাকলেও অন্তত আমার খাতিরে। শেষ অংশটুকু মাআরিফের নিজের সংযোজন। ইবন কাসীরের আরবি পাঠে খিদের কোনো উল্লেখ নেই। তবু ইবন কাসীর, মুয়াসসার ও সা'দীর অভিন্ন কথাটা এতে ধরা পড়ে। মেজবান মেহমানের খিদে যাচাই করছেন না, খাবার শেষ করার জন্য চাপও দিচ্ছেন না। তিনি শুধু খাবারটা সামনে রাখছেন। খাবেন কি না, সে সিদ্ধান্ত মেহমানের।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Kathir's Five Courtesies",
          "bn": "ইবন কাসীরের পাঁচ আদব"
        },
        "p": [
          {
            "en": "Ibn Kathir states that this verse gathers in order the manners of hospitality: intazamat adab ad-diyafa. He then lists what he finds. First, Ibrahim (AS) brought his food quickly and from where the guests did not perceive it, min haythu la yash'urun. Second, he did not first lay a favour on them by asking, shall we bring you food? He brought it quickly and out of sight, bi-sur'a wa-khafa'. Third, he brought the best he could find of his wealth, which Ibn Kathir describes as a young, fat, roasted calf.",
            "bn": "ইবন কাসীর বলেন, এই আয়াত মেহমানদারির আদবগুলো ধারাবাহিকভাবে গেঁথে দিয়েছে: ইনতাযামাত আদাবায-যিয়াফাহ। এরপর তিনি একে একে সেগুলো গোনেন। প্রথমত, ইবরাহীম (আঃ) খাবার এনেছিলেন দ্রুত, আর এমনভাবে যে মেহমানেরা টেরই পায়নি, মিন হাইসু লা ইয়াশ'উরূন। দ্বিতীয়ত, তিনি আগে জিজ্ঞেস করে তাদের উপর অনুগ্রহের বোঝা চাপাননি যে, আপনাদের জন্য খাবার আনব কি? তিনি তা এনেছিলেন তাড়াতাড়ি আর আড়ালে, বি-সুর'আতিন ওয়া খাফা। তৃতীয়ত, নিজের সম্পদ থেকে যা সবচেয়ে ভালো পেয়েছেন তা-ই এনেছেন। ইবন কাসীরের বর্ণনায় তা ছিল কচি, মোটাতাজা, ভুনা বাছুর।"
          },
          {
            "en": "Fourth, the placing already noted: not set down at a distance with a call to come closer, but put before them. Fifth, the wording: no hard command, only an offer. Read as a list, the five touch almost every stage of a meal: preparing it, announcing it or not, choosing what to serve, where to put it, and how to invite. Ma'arif al-Qur'an reproduces the list and attributes it to Ibn Kathir. The other commentators fetched for this verse set out no such list, though al-Muyassar's gentle invitation agrees with its last item.",
            "bn": "চতুর্থত, রাখার ধরন, যার কথা আগেই এসেছে: দূরে নামিয়ে রেখে কাছে ডাকা নয়, একেবারে সামনে রাখা। পঞ্চমত, কথার ধরন: কড়া হুকুম নয়, কেবল প্রস্তাব। তালিকা হিসেবে পড়লে দেখা যায়, এই পাঁচটি বিষয় খাবারের প্রায় প্রতিটি ধাপ ছুঁয়ে যায়। রান্না, আগে জানানো বা না জানানো, কী পরিবেশন করা হবে, কোথায় রাখা হবে, আর কীভাবে খেতে বলা হবে। মাআরিফুল কুরআন তালিকাটি হুবহু এনে ইবন কাসীরের নামে উল্লেখ করে। এ আয়াতে অন্য যে তাফসীরগুলো দেখা হয়েছে, সেগুলোতে এমন কোনো তালিকা নেই। তবে মুয়াসসারের কোমল দাওয়াতের কথা তালিকার শেষ বিষয়টির সঙ্গে মেলে।"
          },
          {
            "en": "The second item deserves a pause. The verb Ibn Kathir uses, lam yamtann, means he did not hold it over them as a favour. Asking a guest whether food should be brought sounds polite, yet it puts the guest in the position of accepting a favour, or of refusing out of shyness. By bringing the meal without asking, the host lifted that weight off them. Ma'arif al-Qur'an, on the verse before, adds the reason for the discretion: had they sensed what he was doing, they would have stopped him.",
            "bn": "দ্বিতীয় বিষয়টিতে একটু থামা দরকার। ইবন কাসীর যে ক্রিয়া ব্যবহার করেছেন, লাম ইয়ামতান্ন, তার অর্থ তিনি একে তাদের প্রতি অনুগ্রহ বলে জাহির করেননি। মেহমানকে খাবার আনব কি না জিজ্ঞেস করা শুনতে ভদ্র লাগে। কিন্তু তাতে মেহমানকে হয় একটা অনুগ্রহ মেনে নিতে হয়, নয়তো লজ্জায় না বলে দিতে হয়। না জিজ্ঞেস করে খাবার নিয়ে এসে মেজবান সেই বোঝা তাদের কাঁধ থেকে নামিয়ে দিলেন। মাআরিফুল কুরআন আগের আয়াতের আলোচনায় এই গোপনীয়তার কারণও বলে: তারা টের পেলে তাঁকে থামিয়ে দিত।"
          }
        ]
      },
      {
        "h": {
          "en": "What Falls Between the Clauses",
          "bn": "দুই বাক্যের মাঝের ফাঁক"
        },
        "p": [
          {
            "en": "At-Tabari approaches the verse through its grammar. In the speech, he says, something is left unstated, matruk, because the plain sense makes it unnecessary: he brought it near to them, and they held back from eating it, fa-amsaku 'an aklihi, and so he said, will you not eat? On this reading the question is not only an opening courtesy; it is a host's response to a dish that has not been touched. Al-Baghawi's short gloss runs the same way: he brought it near so that they would eat, but they did not eat, and he said, will you not eat?",
            "bn": "তাবারী আয়াতটি পড়েন এর বাক্যগঠনের দিক থেকে। তিনি বলেন, কথার ভেতরে একটা অংশ উহ্য আছে, মাতরূক। বাহ্যিক অর্থই তা বুঝিয়ে দেয় বলে আর বলার দরকার পড়েনি। পুরো কথাটা এমন: তিনি খাবার তাদের কাছে এগিয়ে দিলেন, তারা খাওয়া থেকে বিরত রইল, ফা-আমসাকূ আন আকলিহি, তখন তিনি বললেন, আপনারা খাবেন না? এই পাঠে প্রশ্নটা কেবল শুরুর সৌজন্য নয়। না-ছোঁয়া খাবার দেখে মেজবানের সাড়াও বটে। বাগাভীর সংক্ষিপ্ত ব্যাখ্যাও একই পথে চলে: তিনি খাবার কাছে আনলেন যেন তারা খায়, কিন্তু তারা খেল না। তখন তিনি বললেন, আপনারা খাবেন না?"
          },
          {
            "en": "The two approaches sit side by side rather than against each other. Ibn Kathir, al-Muyassar and as-Sa'di describe the tone of the question, gentle and inviting; at-Tabari and al-Baghawi supply the moment that prompted it. None of the texts fetched for this verse sets one reading against the other. What followed, the fear Ibrahim (AS) felt and the reason the commentators give for it, belongs to 51:28 and is discussed there. This verse stops at the offer, and so does this reading of it.",
            "bn": "দুটি পাঠ পরস্পরবিরোধী নয়, পাশাপাশি চলে। ইবন কাসীর, মুয়াসসার ও সা'দী প্রশ্নের সুর বর্ণনা করেন: কোমল, আমন্ত্রণমূলক। তাবারী ও বাগাভী জানান কোন মুহূর্তে প্রশ্নটা এসেছিল। এ আয়াতে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই একটি পাঠকে অন্যটির বিপরীতে দাঁড় করায় না। এরপর যা ঘটল, ইবরাহীম (আঃ)-এর মনে যে ভয় জাগল আর তাফসীরকারেরা তার যে কারণ দেখান, সে আলোচনা ৫১:২৮ আয়াতের। এই আয়াত থামে প্রস্তাবে এসে। এখানকার আলোচনাও সেখানেই থামছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Calf, Cattle or Sheep",
          "bn": "বাছুর, গরু না ভেড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a remark of Qatada on why the dish was a calf: most of Ibrahim's wealth was cattle, 'ammatu mali Ibrahim al-baqar, and he chose a fat one for his guests to add to the honour he showed them. This sits close to Ibn Kathir's third courtesy, the best of what he found from his wealth, 'ijlun fatiyyun saminun mashwiyy, a young, fat, roasted calf. Ibn Kathir's English abridgement, on the verse before, says it came from the best of what he had to serve.",
            "bn": "বাছুরই কেন, এ নিয়ে কুরতুবী কাতাদার একটি মন্তব্য উল্লেখ করেন: ইবরাহীমের সম্পদের বেশির ভাগই ছিল গরু, আম্মাতু মালি ইবরাহীমাল বাকার। মেহমানদের আরও বেশি সম্মান দেখাতে তিনি তাদের জন্য একটি মোটাতাজা বাছুর বেছে নেন। কথাটা ইবন কাসীরের তৃতীয় আদবের কাছাকাছি: সম্পদ থেকে যা সবচেয়ে ভালো পাওয়া গেছে, ইজলুন ফাতিয়্যুন সামীনুন মাশউই, কচি, মোটাতাজা, ভুনা বাছুর। আগের আয়াতের আলোচনায় ইবন কাসীরের ইংরেজি সংক্ষেপ বলে, বাছুরটি ছিল তাঁর পরিবেশনযোগ্য খাবারের মধ্যে সেরা।"
          },
          {
            "en": "Al-Qurtubi also reports, with the word qila, it is said, another sense of the word: that in some dialects 'ijl means a sheep, ash-shah. He names al-Qushayri as the one who mentioned it, and does not adopt it himself. He then quotes the dictionary as-Sihah: al-'ijl is the young of a cow, al-'ijjawl is the same, its plural is 'ajajil and the female is 'ijla, on the authority of Abu al-Jarrah. Al-Qurtubi places the dialect report and the dictionary entry side by side without choosing between them, and this article leaves them there too.",
            "bn": "কুরতুবী কীলা, বলা হয়, শব্দ দিয়ে আরেকটি অর্থও উল্লেখ করেন: কোনো কোনো আঞ্চলিক ভাষায় ইজল মানে ভেড়া, আশ-শাহ। কথাটা কুশাইরী উল্লেখ করেছেন বলে তিনি জানান, নিজে তা গ্রহণ করেন না। এরপর তিনি অভিধান আস-সিহাহ থেকে উদ্ধৃত করেন: আল-ইজল হলো গাভীর বাচ্চা, আল-ইজ্জাওলও একই, বহুবচন আজাজীল, আর স্ত্রীলিঙ্গ ইজলাহ। এ বর্ণনা আবুল জাররাহ থেকে। আঞ্চলিক অর্থের বর্ণনা আর অভিধানের সংজ্ঞা কুরতুবী পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। এখানেও দুটি সেভাবেই রইল।"
          },
          {
            "en": "Al-Muyassar adds the steps the verse leaves out: he slaughtered the calf and roasted it over the fire before setting it down. Surah Hud names the dish with the word hanidh, which Ibn Kathir explains as roasted on hot coals. None of this changes the verse's point, but it shows how much work stood behind five quiet words. A calf had to be chosen, slaughtered and cooked, and, on Ibn Kathir's reading, the guests noticed none of it until it was placed before them.",
            "bn": "আয়াত যে ধাপগুলো বলে না, মুয়াসসার সেগুলো যোগ করে: সামনে রাখার আগে তিনি বাছুরটি জবাই করে আগুনে ভুনেছিলেন। সূরা হূদে খাবারটির নাম এসেছে হানীয শব্দে, ইবন কাসীর যার ব্যাখ্যা দেন গরম কয়লায় ভুনা। এতে আয়াতের মূল কথা বদলায় না। তবে বোঝা যায়, শান্ত পাঁচটি শব্দের পেছনে কত পরিশ্রম জমে ছিল। একটি বাছুর বেছে নিতে হয়েছে, জবাই করতে হয়েছে, রান্না করতে হয়েছে। অথচ ইবন কাসীরের পাঠে, সামনে রাখার আগ পর্যন্ত মেহমানেরা এর কিছুই টের পায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Honouring Guests He Did Not Know",
          "bn": "অচেনা মেহমানের সম্মান"
        },
        "p": [
          {
            "en": "Who were the guests? Ibn Kathir's English abridgement, on the passage as a whole, names them as three angels, Jibril, Mika'il and Israfil, who came to Ibrahim (AS) in the form of handsome young men. That identification is his; the verse does not name them. What the surrounding verses do show is that Ibrahim did not recognise them. In 51:25 he answers their greeting and calls them qawmun munkarun, a people unknown, and Ibn Kathir links that remark to their appearance. Only in 51:31 does he address them as messengers.",
            "bn": "মেহমান কারা ছিলেন? ইবন কাসীরের তাফসীরের ইংরেজি সংক্ষেপ পুরো অংশের আলোচনায় তাদের নাম দেয় তিনজন ফেরেশতা: জিবরীল, মীকাঈল ও ইসরাফীল। তার বর্ণনায় তারা ইবরাহীম (আঃ)-এর কাছে এসেছিলেন সুদর্শন যুবকের রূপে। নামগুলো ইবন কাসীরের দেওয়া, আয়াত কারও নাম বলে না। আশপাশের আয়াত যা দেখায় তা হলো, ইবরাহীম (আঃ) তাদের চিনতে পারেননি। ৫১:২৫ আয়াতে সালামের জবাব দিয়ে তিনি তাদের বলেন কাওমুন মুনকারূন, অচেনা লোক। ইবন কাসীর এ কথাকে তাদের চেহারার সঙ্গে যুক্ত করেন। ৫১:৩১ আয়াতে গিয়েই কেবল তিনি তাদের দূত বলে সম্বোধন করেন।"
          },
          {
            "en": "This shapes how the offer should be read. Ibrahim (AS) set food before guests he did not know, as a generous host does. Nothing in the verse or in the commentaries fetched here faults him for it; Ibn Kathir draws the manners of hospitality from that very act. The honour in the scene is his honour as a host, given to strangers before he knew anything about them. Ibn Kathir notes too, on 51:25, that his reply to their greeting was the better of the two greetings, in keeping with 4:86.",
            "bn": "প্রস্তাবটা কীভাবে পড়তে হবে, এ থেকেই তা ঠিক হয়। ইবরাহীম (আঃ) অচেনা মেহমানদের সামনে খাবার রেখেছিলেন, যেমনটা একজন উদার মেজবান রাখেন। এ জন্য আয়াতে বা এখানে দেখা কোনো তাফসীরে তাঁর কোনো দোষ ধরা হয়নি। উল্টো ইবন কাসীর ঠিক এই কাজ থেকেই মেহমানদারির আদব বের করেন। দৃশ্যটির মর্যাদা মেজবান হিসেবে তাঁর মর্যাদা, যা তিনি দেখিয়েছিলেন অচেনা মানুষদের, তাদের সম্পর্কে কিছু জানার আগেই। ৫১:২৫ আয়াতের আলোচনায় ইবন কাসীর আরও বলেন, সালামের যে জবাব তিনি দিয়েছিলেন তা ছিল দুটির মধ্যে উত্তম, ৪:৮৬ আয়াতের নির্দেশ অনুযায়ী।"
          }
        ]
      },
      {
        "h": {
          "en": "Laying a Table Today",
          "bn": "আজকের দস্তরখানে"
        },
        "p": [
          {
            "en": "The commentators' notes on these five words are brief, but together they form a practical picture. Hospitality, on Ibn Kathir's reading, is not only giving food. It is giving it quickly, without a speech about the effort, from the best of what one has, placed where the guest can reach it, with words that invite and do not compel. Each of these can be practised at an ordinary table, in a small flat as easily as in a large house, over tea and a plate of rice as easily as over a roasted calf.",
            "bn": "এই পাঁচ শব্দ নিয়ে তাফসীরকারদের মন্তব্য অল্প, কিন্তু সব মিলিয়ে একটা কাজের ছবি তৈরি হয়। ইবন কাসীরের পাঠে মেহমানদারি মানে শুধু খাবার দেওয়া নয়। দিতে হবে তাড়াতাড়ি, কত কষ্ট হলো তার বয়ান ছাড়া। দিতে হবে নিজের যা আছে তার সেরাটা। রাখতে হবে মেহমানের হাতের নাগালে। আর বলতে হবে এমন কথায়, যা ডাকে কিন্তু চাপ দেয় না। এর প্রতিটি সাধারণ দস্তরখানেই করা যায়। বড় বাড়িতে যেমন, ছোট্ট ফ্ল্যাটেও তেমন। ভুনা বাছুর দিয়ে যেমন, এক কাপ চা আর এক থালা ভাত দিয়েও তেমন।"
          },
          {
            "en": "The verse also asks something of the heart. Ibrahim (AS) offered his best to people he did not know. Most of us find it easier to be generous to those who will notice and return the favour. The scene sets a different measure: honour that does not wait to learn who the guest is. No hadith is attached to this verse in the commentaries fetched for it, so none is quoted here. The lesson stands on the verse itself and on what the commentators read in it.",
            "bn": "আয়াতটি অন্তরের কাছেও কিছু চায়। ইবরাহীম (আঃ) নিজের সেরাটা তুলে দিয়েছিলেন এমন মানুষদের, যাদের তিনি চিনতেন না। আমাদের বেশির ভাগের কাছে উদার হওয়া সহজ তাদের প্রতি, যারা খেয়াল করবে আর প্রতিদান দেবে। দৃশ্যটি অন্য এক মাপকাঠি দেয়: এমন সম্মান, যা মেহমানের পরিচয় জানার অপেক্ষায় থাকে না। এ আয়াতে দেখা তাফসীরগুলোতে আয়াতটির সঙ্গে যুক্ত কোনো হাদীস নেই, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। শিক্ষাটি দাঁড়িয়ে আছে আয়াতের উপর, আর তাফসীরকারেরা তাতে যা পড়েছেন তার উপর।"
          }
        ]
      }
    ]
  },
  "51:28": {
    "sections": [
      {
        "h": {
          "en": "Hands That Stayed Still",
          "bn": "যে হাত খাবারে নড়েনি"
        },
        "p": [
          {
            "en": "The verse picks up a scene in mid-motion. In 51:27 Ibrahim (AS) has set a fat calf close to his guests and asked, ala ta'kulun, will you not eat? Then comes fa-awjasa minhum khifa: so he felt a fear of them. The verse itself never says the guests held back; the commentators supply the missing step. Al-Muyassar opens with it: when he saw them not eating, he sensed in himself a fear of them. As-Sa'di puts it in the words of another surah: when he saw their hands not reaching the food.",
            "bn": "আয়াতটি শুরু হয় চলমান এক দৃশ্যের মাঝখান থেকে। ৫১:২৭ আয়াতে ইবরাহীম (আঃ) মোটাতাজা বাছুরটি মেহমানদের একেবারে সামনে রেখে জিজ্ঞেস করেছেন, আলা তা'কুলূন, আপনারা খাবেন না? তারপর আসে ফা-আওজাসা মিনহুম খীফাহ: তখন তিনি তাদের থেকে ভয় অনুভব করলেন। মেহমানেরা যে খাননি, সে কথা আয়াত নিজে বলে না। মাঝের ফাঁকটা পূরণ করেন তাফসীরকারেরা। মুয়াসসার শুরুতেই বলে: তিনি যখন দেখলেন তারা খাচ্ছে না, মনের ভেতরে তাদের ব্যাপারে ভয় টের পেলেন। সা'দী একই কথা বলেন অন্য সূরার ভাষায়: যখন দেখলেন তাদের হাত খাবার পর্যন্ত পৌঁছাচ্ছে না।"
          },
          {
            "en": "In Arabic the verse runs to nine words, and they make three moves. First a fear held inside. Then a reply, la takhaf, do not fear. Then glad tidings, wa-bashsharuhu bi-ghulamin 'alim, and they gave him the good news of a knowing boy. What follows belongs to other verses: his wife's cry and the guests' answer to her in 51:29 and 51:30, and his question about their errand from 51:31 onward. This article stays with the fear, the comfort and the promised son, and points to the rest.",
            "bn": "আরবিতে আয়াতটি ৯টি শব্দের, আর এই শব্দগুলো তিনটি ধাপে এগোয়। প্রথমে মনের ভেতরে চেপে রাখা ভয়। তারপর জবাব, লা তাখাফ, ভয় পাবেন না। তারপর সুসংবাদ, ওয়া বাশশারূহু বিগুলামিন আলীম, আর তারা তাঁকে এক জ্ঞানী ছেলের সুখবর দিল। এর পরের অংশ অন্য আয়াতের। স্ত্রীর চিৎকার আর তাঁকে দেওয়া মেহমানদের জবাব আছে ৫১:২৯ ও ৫১:৩০ আয়াতে, আর তাদের আসার উদ্দেশ্য নিয়ে তাঁর প্রশ্ন শুরু হয় ৫১:৩১ থেকে। এ লেখা থাকবে ভয়, সান্ত্বনা আর প্রতিশ্রুত পুত্রকে ঘিরে। বাকিগুলোর দিকে থাকবে কেবল ইশারা।"
          }
        ]
      },
      {
        "h": {
          "en": "Awjasa: Fear Held Within",
          "bn": "আওজাসা: বুকে চাপা ভয়"
        },
        "p": [
          {
            "en": "The commentators read awjasa as a fear felt inside rather than shown. At-Tabari's gloss: Ibrahim felt in himself a fear of his guests, wa-admaraha, and kept it hidden. Al-Qurtubi's first explanation is close: he sensed in himself a fear of them, ahassa minhum fi nafsihi khawfan. Al-Muyassar uses the same verb, ahassa, and the same place, fi nafsihi, in himself. So the three agree on where the fear sat. It was a stirring within him, not a word spoken to the guests and not a step back from the table.",
            "bn": "তাফসীরকারেরা আওজাসা বুঝেছেন এমন ভয় হিসেবে, যা ভেতরে টের পাওয়া যায়, বাইরে দেখানো হয় না। তাবারীর ব্যাখ্যা: ইবরাহীম মনে মনে মেহমানদের ব্যাপারে ভয় পেলেন, ওয়া আদমারাহা, আর তা গোপন রাখলেন। কুরতুবীর প্রথম ব্যাখ্যাও কাছাকাছি: তিনি নিজের ভেতরে তাদের থেকে ভয় টের পেলেন, আহাসসা মিনহুম ফী নাফসিহী খাওফান। মুয়াসসারও একই ক্রিয়া আহাসসা আর একই জায়গা ফী নাফসিহী, অর্থাৎ নিজের মনে, ব্যবহার করেছে। ভয়টা কোথায় ছিল, এ নিয়ে তিনজনই একমত। ভেতরের একটা আলোড়ন, মেহমানদের উদ্দেশে বলা কোনো কথা নয়, দস্তরখান থেকে পিছিয়ে যাওয়াও নয়।"
          },
          {
            "en": "Yet the guests answered it. Al-Qurtubi writes that when they saw what was on Ibrahim of fear, they said la takhaf, and made known to him that they were angels of Allah and His messengers. At-Tabari has the fear concealed; al-Qurtubi has it seen. Neither explains how a hidden feeling came into view, and the verse does not stop to say. It moves straight from his fear to their reply, as if the comfort was ready before he could voice anything, and that order is worth noticing.",
            "bn": "তবু মেহমানেরা সেই ভয়ের জবাব দিলেন। কুরতুবী লেখেন, ইবরাহীমের মধ্যে ভয়ের ছাপ দেখে তারা বলল লা তাখাফ, আর জানিয়ে দিল যে তারা আল্লাহর ফেরেশতা ও তাঁর প্রেরিত দূত। তাবারীর কথায় ভয়টা গোপন, কুরতুবীর কথায় তা চোখে পড়েছে। লুকানো অনুভূতি কীভাবে চোখে পড়ল, দুজনের কেউই তা ব্যাখ্যা করেননি। আয়াতও সেখানে থামে না। তাঁর ভয় থেকে সোজা চলে যায় তাদের জবাবে, যেন তিনি কিছু বলার আগেই সান্ত্বনা তৈরি ছিল। এই ক্রমটা খেয়াল করার মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "What an Untouched Plate Meant",
          "bn": "না-ছোঁয়া খাবারের ভাষা"
        },
        "p": [
          {
            "en": "Why should a meal left alone cause fear? Al-Qurtubi gives a second explanation, introduced with qila, it is said: he concealed the fear because they did not bind themselves to him through his food, lam yatahharramu bi-ta'amihi. He then states the custom behind it: it is among people's ways that whoever takes a man's food, that man is safe from him. On this reading the plate was a pledge. A guest who ate entered a bond with the host; a guest who refused left the bond unmade.",
            "bn": "খাবার না ছোঁয়ায় ভয় কেন? কুরতুবী দ্বিতীয় একটি ব্যাখ্যা আনেন 'কীলা', অর্থাৎ 'বলা হয়' কথাটি দিয়ে। তিনি ভয় গোপন রেখেছিলেন, কারণ তারা তাঁর খাবারের মাধ্যমে তাঁর সঙ্গে নিরাপত্তার বন্ধনে আসেনি, লাম ইয়াতাহাররামূ বিতা'আমিহী। এর পেছনের রীতিটাও তিনি বলে দেন। মানুষের চালচলনে আছে, কেউ কারও খাবার খেলে সেই লোক তার দিক থেকে নিরাপদ থাকে। এই ব্যাখ্যায় খাবারের থালা যেন এক অঙ্গীকার। যে মেহমান খায়, সে মেজবানের সঙ্গে এক বন্ধনে ঢুকে পড়ে। যে খায় না, বন্ধনটা অপূর্ণ থেকে যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an describes the same custom at more length. In those days, it says, noble people entertained guests who were expected to accept the host's hospitality. If they did not, the host would become apprehensive that some danger was afoot, that these were perhaps enemies come to cause trouble. Even rogues and wrongdoers, it adds, kept the noble habit of not harming anyone whose food they had eaten. So refusing to eat was a sign of hostility or danger, and it was this sign that Ibrahim (AS) read.",
            "bn": "মাআরিফুল কুরআন একই রীতি আরও খুলে বলে। সেকালে সম্ভ্রান্ত লোকেরা মেহমানদারি করতেন, আর আশা করা হতো মেহমান সেই আপ্যায়ন গ্রহণ করবে। গ্রহণ না করলে মেজবানের মনে আশঙ্কা জাগত যে কোনো বিপদ ঘনিয়ে আসছে, হয়তো এরা শত্রু, কোনো ঝামেলা বাধাতে এসেছে। সেখানে আরও বলা হয়, এমনকি দুর্বৃত্ত আর অন্যায়কারীদের মধ্যেও এই ভদ্র অভ্যাস ছিল যে যার খাবার খেয়েছে তার ক্ষতি করত না। তাই খেতে অস্বীকার করা ছিল শত্রুতা বা বিপদের আলামত। ইবরাহীম (আঃ) এই আলামতটাই পড়েছিলেন।"
          },
          {
            "en": "Both explanations rest on what such a refusal ordinarily meant, not on anything strange in Ibrahim himself. His guests were strangers; 51:25 has him say qawmun munkarun, a people unknown. They had entered, greeted, been served the best of the house, and then left the food untouched. Al-Qurtubi and Ma'arif al-Qur'an both trace the fear to that sequence and that custom. The reader who knows how the story ends may forget that, at this moment in the scene, the host did not yet know who sat at his table.",
            "bn": "দুই ব্যাখ্যাই দাঁড়িয়ে আছে এমন প্রত্যাখ্যানের সাধারণ অর্থের উপর, ইবরাহীমের নিজের মধ্যে অস্বাভাবিক কিছুর উপর নয়। মেহমানেরা ছিল অচেনা। ৫১:২৫ আয়াতে তিনি বলেন কাওমুন মুনকারূন, অপরিচিত লোক। তারা ঢুকেছে, সালাম দিয়েছে, ঘরের সেরা খাবার পেয়েছে, তারপর খাবার না ছুঁয়ে বসে থেকেছে। কুরতুবী আর মাআরিফুল কুরআন দুজনেই ভয়ের উৎস খুঁজে পান এই ঘটনাক্রম আর এই রীতির মধ্যে। কাহিনির শেষটা যে পাঠক জানেন, তিনি ভুলে যেতে পারেন যে দৃশ্যের এই মুহূর্তে মেজবান তখনও জানতেন না তাঁর দস্তরখানে কারা বসে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Surah Hud Fills the Gap",
          "bn": "সূরা হূদে বাকি অংশ"
        },
        "p": [
          {
            "en": "Ibn Kathir reads this verse through the telling of the same story in Surah Hud. Fa-awjasa minhum khifa, he says, is referred back to what came earlier there, and he quotes 11:70: when he saw their hands not reaching for it, nakirahum, he found them strange, and he felt a fear of them; they said, do not fear, we have been sent to the people of Lut. The same three Arabic words appear in both places, and Hud names the cause that 51:28 leaves unsaid. Al-Qurtubi also refers the reader back to his discussion in Hud.",
            "bn": "ইবন কাসীর এ আয়াত পড়েন সূরা হূদে একই কাহিনির বর্ণনার আলোয়। তাঁর মতে ফা-আওজাসা মিনহুম খীফাহ কথাটিকে সেখানে আগে যা এসেছে তার দিকে ফিরিয়ে বুঝতে হবে। তিনি ১১:৭০ উদ্ধৃত করেন: যখন তিনি দেখলেন তাদের হাত খাবারের দিকে যাচ্ছে না, নাকিরাহুম, তাদের অচেনা ঠেকল, আর তিনি তাদের থেকে ভয় অনুভব করলেন। তারা বলল, ভয় পাবেন না, আমাদের লূতের কওমের কাছে পাঠানো হয়েছে। আরবি তিনটি শব্দ দুই জায়গাতেই হুবহু আছে। ৫১:২৮ যে কারণটা বলেনি, হূদ সেটার নাম দিয়েছে। কুরতুবীও পাঠককে হূদ সূরায় তাঁর আলোচনার দিকে পাঠান।"
          },
          {
            "en": "Ibn Kathir carries the quotation on through 11:71, where the wife is standing by and the angels give her the tidings of Ishaq and, after Ishaq, Ya'qub, and through her astonishment in 11:72 and 11:73. That, he says, is why Allah says here, wa-bashsharuhu bi-ghulamin 'alim. In Hud the news is told to her; here it is told to him. His reconciling sentence is simple: the tidings to him are tidings to her, because the child is from the two of them, so each was given the news. Her own reaction in this surah is the next verse's subject.",
            "bn": "ইবন কাসীর উদ্ধৃতি টেনে নিয়ে যান ১১:৭১ পর্যন্ত। সেখানে স্ত্রী পাশে দাঁড়িয়ে, আর ফেরেশতারা তাঁকে ইসহাকের এবং ইসহাকের পরে ইয়াকূবের সুসংবাদ দেন। তারপর ১১:৭২ ও ১১:৭৩ আয়াতে তাঁর বিস্ময়। ইবন কাসীর বলেন, এ কারণেই আল্লাহ এখানে বলেছেন ওয়া বাশশারূহু বিগুলামিন আলীম। হূদে সুখবরটা দেওয়া হয়েছে স্ত্রীকে, এখানে স্বামীকে। দুটোকে তিনি মিলিয়ে দেন এক সহজ কথায়: তাঁকে দেওয়া সুখবর আসলে স্ত্রীরও সুখবর, কারণ সন্তান দুজনেরই, তাই দুজনকেই খবরটা দেওয়া হয়েছে। এই সূরায় স্ত্রীর নিজের প্রতিক্রিয়া পরের আয়াতের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Comfort Joined to Disclosure",
          "bn": "সান্ত্বনার সঙ্গে পরিচয়"
        },
        "p": [
          {
            "en": "La takhaf is not left standing alone in the commentaries. Al-Muyassar gives the guests' words as: do not fear, we are messengers of Allah. Al-Qurtubi says they made known to him that they were angels of Allah and His messengers, and as-Sa'di that they told him what they had come for. The fear is met by a disclosure as well as a soothing word. Ibn Kathir's abridged commentary on the passage names them as three angels, Jibril, Mika'il and Israfil, who came in the form of handsome young men, which he gives as the reason Ibrahim called them a people unknown.",
            "bn": "তাফসীরে লা তাখাফ কথাটি একা দাঁড়িয়ে থাকে না। মুয়াসসার মেহমানদের কথা এভাবে বলে: ভয় পাবেন না, আমরা আল্লাহর প্রেরিত দূত। কুরতুবী বলেন, তারা তাঁকে জানিয়ে দিল যে তারা আল্লাহর ফেরেশতা ও তাঁর দূত। সা'দী বলেন, তারা কী কাজে এসেছে তা তাঁকে জানাল। ভয়ের জবাব এল শুধু সান্ত্বনার কথায় নয়, পরিচয় খুলে দেওয়ার মধ্য দিয়েও। ইবন কাসীরের সংক্ষিপ্ত তাফসীর এ অংশের আলোচনায় তাদের নাম বলে: তিনজন ফেরেশতা, জিবরীল, মীকাঈল ও ইসরাফীল, এসেছিলেন সুদর্শন যুবকের রূপে। তাঁর মতে এ কারণেই ইবরাহীম তাদের বলেছিলেন অপরিচিত লোক।"
          },
          {
            "en": "The same abridged commentary draws manners of hospitality from the two verses before this one. Ibrahim brought the food quickly, before the guests knew it was being prepared, without first announcing the favour. He brought the best he had, a young, fat roasted calf. He set it close to them rather than calling them over to it, and he did not order them to eat but asked gently, will you not eat? Ibn Kathir likens it to saying to a guest, would you be so kind as to do such and such.",
            "bn": "একই সংক্ষিপ্ত তাফসীর এর আগের দুই আয়াত থেকে মেহমানদারির আদব বের করে আনে। ইবরাহীম খাবার আনলেন দ্রুত, মেহমানেরা টের পাওয়ার আগেই, আগে থেকে অনুগ্রহের ঘোষণা না দিয়ে। তিনি আনলেন নিজের কাছে থাকা সবচেয়ে ভালোটা, কচি মোটাতাজা ভুনা বাছুর। তাদের ডেকে খাবারের কাছে নেননি, খাবারই তাদের কাছে রেখেছেন। খেতে হুকুমও করেননি, নরম সুরে জিজ্ঞেস করেছেন, আপনারা খাবেন না? ইবন কাসীর একে তুলনা করেন মেহমানকে এভাবে বলার সঙ্গে: আপনি কি দয়া করে অমুক কাজটা করবেন?"
          },
          {
            "en": "Al-Qurtubi relays a related report as the saying of 'Amr ibn Dinar. The angels said, we eat only for a price. Ibrahim said, eat, and pay its price. They asked, what is its price? He said, that you name Allah when you eat and praise Him when you finish. They looked at one another and said, for this Allah took you as His intimate friend. No chain to the Prophet ﷺ or a Companion appears in the text consulted here, so it stands as a report al-Qurtubi relays, not as a hadith.",
            "bn": "কুরতুবী আমর ইবন দীনারের কথা হিসেবে এ প্রসঙ্গে একটি বর্ণনা আনেন। ফেরেশতারা বলল, আমরা দাম ছাড়া খাই না। ইবরাহীম বললেন, খান, আর এর দাম দিয়ে দিন। তারা জিজ্ঞেস করল, এর দাম কী? তিনি বললেন, খাওয়ার শুরুতে আল্লাহর নাম নেবেন, শেষ করে তাঁর প্রশংসা করবেন। তারা একে অপরের দিকে তাকিয়ে বলল, এ জন্যই আল্লাহ আপনাকে খলীল, অন্তরঙ্গ বন্ধু বানিয়েছেন। এখানে আনা লেখায় নবী ﷺ বা কোনো সাহাবী পর্যন্ত কোনো সনদ নেই। তাই এটি কুরতুবীর উদ্ধৃত একটি বর্ণনা, হাদিস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge Not Yet Born",
          "bn": "জন্মের আগেই জ্ঞানের খবর"
        },
        "p": [
          {
            "en": "The boy is promised before he exists, and so is his knowledge. At-Tabari explains 'alim as knowing once he has grown, 'alim idha kabura. He then reports a note from the grammarian al-Farra': some of the elders said that of someone in whom knowledge is awaited, one says he will be knowing before long, and likewise of a future chief and a future man of generosity. Al-Farra' judged that usage good, and added that the verse's own form is also good Arabic, which Allah has used in 'alim, hakim and mayyit.",
            "bn": "ছেলেটির অস্তিত্বের আগেই তার প্রতিশ্রুতি এসেছে, তার জ্ঞানের প্রতিশ্রুতিও। তাবারী আলীমের ব্যাখ্যা দেন: বড় হলে জ্ঞানী হবে, আলিমুন ইযা কাবুরা। তারপর তিনি ব্যাকরণবিদ ফাররার একটি মন্তব্য আনেন। কিছু প্রবীণ বলতেন, যার মধ্যে জ্ঞানের অপেক্ষা আছে, তার সম্পর্কে বলা হয় সে অচিরেই জ্ঞানী হবে। ভবিষ্যৎ নেতা আর ভবিষ্যৎ দানশীল মানুষের বেলায়ও এমন বলা হয়। ফাররা এই প্রয়োগকে ভালো বলেছেন, আর যোগ করেছেন যে আয়াতের নিজের রূপটিও সুন্দর আরবি, যা আল্লাহ ব্যবহার করেছেন আলীম, হাকীম ও মাইয়িত শব্দে।"
          },
          {
            "en": "Al-Qurtubi gives the content of that knowledge: after reaching maturity the boy will be among those who know Allah and His religion. Al-Muyassar says nearly the same, that the child will be among the people of knowledge of Allah and His religion. So the commentators consulted here read 'alim as a promise about the grown man, not a description of an infant. None of them glosses the word as prophethood. The Qur'an does call Ishaq a prophet in 37:112, which al-Qurtubi quotes for another purpose, but that is the other verse's statement, not their gloss on this word.",
            "bn": "সেই জ্ঞান কিসের, কুরতুবী তা বলে দেন: সাবালক হওয়ার পর ছেলেটি আল্লাহ ও তাঁর দ্বীন সম্পর্কে জ্ঞানীদের একজন হবে। মুয়াসসারও প্রায় একই কথা বলে, সন্তানটি হবে আল্লাহ ও তাঁর দ্বীনের জ্ঞানের অধিকারী লোকদের অন্তর্ভুক্ত। এখানে দেখা তাফসীরকারেরা তাই আলীম শব্দকে পড়েছেন বড় হয়ে ওঠা মানুষটির ব্যাপারে প্রতিশ্রুতি হিসেবে, শিশুর বিবরণ হিসেবে নয়। তাঁদের কেউই শব্দটির ব্যাখ্যায় নবুওয়াতের কথা বলেননি। কুরআন ৩৭:১১২ আয়াতে ইসহাককে নবী বলেছে, কুরতুবী সে আয়াত উদ্ধৃতও করেন, তবে অন্য উদ্দেশ্যে। সেটা ওই আয়াতের বক্তব্য, এ শব্দের ব্যাখ্যায় তাঁদের কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Son, and One Dissent",
          "bn": "কোন পুত্র, একটি ভিন্নমত"
        },
        "p": [
          {
            "en": "The verse does not name the boy, so the commentators do. At-Tabari answers at once: he means Ishaq (AS). He then reports, through two chains reaching Ibn Abi Najih, that Mujahid said of bi-ghulamin 'alim: Isma'il. At-Tabari states why he holds otherwise in one sentence: the tidings were of a child from Sarah, and Isma'il was Hajar's son, not Sarah's.",
            "bn": "আয়াত ছেলেটির নাম বলে না, নাম বলেন তাফসীরকারেরা। তাবারী সরাসরি উত্তর দেন: এখানে উদ্দেশ্য ইসহাক (আঃ)। তারপর তিনি ইবন আবী নাজীহ পর্যন্ত পৌঁছানো দুটি সনদে বর্ণনা করেন যে মুজাহিদ বিগুলামিন আলীম সম্পর্কে বলেছেন: ইসমাঈল। তাবারী কেন ভিন্ন মত রাখেন, তা একটি বাক্যে বলেন: সুসংবাদ ছিল সারার গর্ভের সন্তানের, আর ইসমাঈল হাজারের ছেলে, সারার নন।"
          },
          {
            "en": "Al-Qurtubi reports the same split with a count attached. The majority, al-jumhur, hold that the one announced is Ishaq; Mujahid alone said Isma'il. Al-Qurtubi dismisses the lone view in strong terms, wa-laysa bi-shay', and it is nothing, and gives his ground: Allah says, wa-bashsharnahu bi-Ishaq, and We gave him the tidings of Ishaq, and that is an explicit text. The other commentators consulted here simply name the son. Al-Muyassar says his wife Sarah would bear him a child, Ishaq (AS); as-Sa'di writes, he is Ishaq (AS).",
            "bn": "কুরতুবী একই মতভেদ উল্লেখ করেন, সঙ্গে সংখ্যার হিসাবও দেন। জুমহুর, অর্থাৎ অধিকাংশের মত, যার সুসংবাদ দেওয়া হয়েছে তিনি ইসহাক। শুধু মুজাহিদ একা বলেছেন ইসমাঈল। কুরতুবী এই একক মত কড়া ভাষায় নাকচ করেন, ওয়া লাইসা বিশাই, এর কোনো ভিত্তি নেই। কারণও দেন: আল্লাহ বলেছেন, ওয়া বাশশারনাহু বিইসহাক, আমি তাঁকে ইসহাকের সুসংবাদ দিয়েছি, আর এটি সুস্পষ্ট নস। এখানে দেখা অন্য তাফসীরগুলো শুধু নামটা বলে দেয়। মুয়াসসার বলে, তাঁর স্ত্রী সারা তাঁর জন্য সন্তান জন্ম দেবেন, তিনি ইসহাক (আঃ)। সা'দী লেখেন, তিনি ইসহাক (আঃ)।"
          },
          {
            "en": "So the record holds one voice against the identification every other source here adopts. Mujahid's view is not hidden; at-Tabari gives it a chain, and al-Qurtubi names him while rejecting it. Both give reasons, one from the story's mother and one from a verse that names the son. The article reports the dissent and the reasons as they stand. The question here is only which son 51:28 announces, and the commentaries consulted for this verse do not open any wider question from it.",
            "bn": "তাহলে বর্ণনায় দেখা যাচ্ছে, এখানকার বাকি সব উৎস যে পরিচয় মেনে নিয়েছে, তার বিপরীতে কেবল একটি কণ্ঠ। মুজাহিদের মত লুকানো হয়নি। তাবারী এর সনদ দিয়েছেন, কুরতুবী নাকচ করতে গিয়েও তাঁর নাম নিয়েছেন। দুজনেই যুক্তি দিয়েছেন: একজন কাহিনির মা কে ছিলেন তা থেকে, অন্যজন পুত্রের নাম বলে দেওয়া এক আয়াত থেকে। এ লেখা ভিন্নমত আর যুক্তিগুলো যেমন আছে তেমনই তুলে ধরছে। এখানে প্রশ্ন শুধু এটুকু, ৫১:২৮ কোন পুত্রের সুসংবাদ দিচ্ছে। এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, সেগুলো এখান থেকে আর কোনো বড় প্রশ্ন তোলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Visit Behind the Fear",
          "bn": "ভয়ের আড়ালে সুসংবাদ"
        },
        "p": [
          {
            "en": "Read as a whole, the verse turns a host's quiet fear into his household's best news inside a single sentence. The guests who would not touch the food were the ones carrying the promise of a son. The commentators explain the fear by what an untouched meal ordinarily meant, and the Qur'an follows it at once with la takhaf. The verse does not pause on the fear; it shows what came next. That order offers the reader a way to hold an unsettling moment: give it time to show what it carries.",
            "bn": "পুরো আয়াতটা একসঙ্গে পড়লে দেখা যায়, একটিমাত্র বাক্যের ভেতরে মেজবানের চাপা ভয় বদলে গেছে তাঁর পরিবারের সবচেয়ে বড় সুখবরে। যে মেহমানেরা খাবার ছোঁয়নি, পুত্রের প্রতিশ্রুতি তাদের হাতেই ছিল। তাফসীরকারেরা ভয়ের কারণ বলেছেন না-ছোঁয়া খাবারের সাধারণ অর্থ দিয়ে, আর কুরআন তার পরেই বলে লা তাখাফ। আয়াত ভয়ের উপর থেমে থাকে না, পরে কী হলো তা দেখিয়ে দেয়। এই ক্রম পাঠককে অস্থির মুহূর্ত সামলানোর একটা পথ দেখায়: মুহূর্তটাকে সময় দিন, দেখুন সে কী বয়ে এনেছে।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, so none is quoted here; the report from 'Amr ibn Dinar above is a saying al-Qurtubi relays. What the verse leaves is a sequence and a pointer onward. In 51:29 the wife comes forward, and in 51:30 the guests tell her that this is what her Lord has said. Meanwhile Ibrahim's manners at the table, as Ibn Kathir draws them out, remain within reach of any home: the best one has, brought quickly, set close and offered gently.",
            "bn": "এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হয়নি। আমর ইবন দীনারের যে বর্ণনা আগে এসেছে, সেটা কুরতুবীর উদ্ধৃত একটি উক্তি। আয়াত রেখে যায় একটা ক্রম আর সামনের দিকে একটা ইশারা। ৫১:২৯ আয়াতে স্ত্রী এগিয়ে আসেন, আর ৫১:৩০ আয়াতে মেহমানেরা তাঁকে বলেন, আপনার রব এমনই বলেছেন। ওদিকে দস্তরখানে ইবরাহীমের আদব, ইবন কাসীর যেভাবে তা তুলে ধরেছেন, যে কোনো ঘরের নাগালেই আছে: নিজের সেরাটা, দ্রুত এনে, কাছে রেখে, নরম সুরে সামনে দেওয়া।"
          }
        ]
      }
    ]
  },
  "51:29": {
    "sections": [
      {
        "h": {
          "en": "The Wife Comes Into View",
          "bn": "এবার দৃশ্যে স্ত্রী"
        },
        "p": [
          {
            "en": "The verse before this one ends with good news given to Ibrahim (AS): a knowing boy. This verse turns to the woman who would carry that boy. Fa-aqbalat imra'atuhu fi sarratin fa-sakkat wajhaha wa-qalat 'ajuzun 'aqim: then his wife came forward in a cry, struck her face, and said, a barren old woman. Nine Arabic words hold three actions and a sentence of two words. At-Tabari names her at the outset: his wife here means Sara. The verse records no reply from Ibrahim (AS) at this point; it stays on her.",
            "bn": "আগের আয়াত শেষ হয়েছে ইবরাহীম (আঃ)-কে দেওয়া এক সুসংবাদে: এক জ্ঞানবান পুত্র। এ আয়াত ফিরে তাকায় সেই নারীর দিকে, যিনি এই সন্তান গর্ভে ধরবেন। ফাআকবালাতিমরাআতুহু ফী সাররাতিন ফাসাক্কাত ওয়াজহাহা ওয়া কালাত আজূযুন আকীম: তখন তাঁর স্ত্রী চিৎকার করে এগিয়ে এলেন, নিজের মুখে আঘাত করলেন আর বললেন, বন্ধ্যা বৃদ্ধা! আরবিতে মাত্র নয়টি শব্দ, তাতে তিনটি কাজ আর দুই শব্দের একটি বাক্য। তাবারী শুরুতেই নামটা বলে দেন: এখানে তাঁর স্ত্রী মানে সারা। এ জায়গায় ইবরাহীম (আঃ)-এর কোনো জবাব আয়াতে নেই। পুরো দৃষ্টি তাঁর স্ত্রীর উপর।"
          },
          {
            "en": "Why she reacts at all is supplied by the commentators. Al-Muyassar opens: when the wife of Ibrahim heard what these angels said by way of glad tidings, she came towards them. As-Sa'di likewise begins with her hearing the tidings. Ma'arif al-Qur'an adds why the news touched her: she understood that it was as good for her as for her husband, since the son would be theirs, so both were receiving good news. Ibn Kathir's abridged English says the same in its comment on the previous verse. The guests' answer comes in 51:30; this article stays with her three acts and her two words.",
            "bn": "তিনি কেন এভাবে সাড়া দিলেন, তা তাফসীরকারেরা জানিয়ে দেন। মুয়াসসারের শুরু এভাবে: ফেরেশতাদের মুখে সুসংবাদের কথা শুনে ইবরাহীমের স্ত্রী তাঁদের দিকে এগিয়ে এলেন। সা'দীও শুরু করেন তাঁর সুসংবাদ শোনা দিয়ে। খবরটা তাঁকে কেন এতটা ছুঁয়ে গেল, মাআরিফুল কুরআন তার কারণ যোগ করে। তিনি বুঝেছিলেন, খবরটা স্বামীর জন্য যতটা সুখের, তাঁর জন্যও ততটাই। ছেলে তো দুজনেরই হবে, তাই সুসংবাদ দুজনেরই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও আগের আয়াতের আলোচনায় একই কথা বলে। অতিথিদের জবাব আসে ৫১:৩০ আয়াতে। এ লেখা থাকছে তাঁর তিনটি কাজ আর দুটি শব্দ নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Aqbalat Without Taking a Step",
          "bn": "পা না বাড়িয়েও আকবালাত"
        },
        "p": [
          {
            "en": "The first verb, aqbalat, ordinarily means she came forward. At-Tabari denies that sense here. This was not, he says, the coming of someone moving from one place to another, nor a shift from spot to spot; it is like a speaker saying aqbala yashtimuni, meaning he set about cursing me. On this reading aqbalat means she began. Al-Qurtubi reports the same denial after naming 'Ikrima and Qatada, and he gives the grammarian al-Farra' the same example: it is as when you say, he set about cursing me. Al-Baghawi gives it too, though under qila, it is said.",
            "bn": "প্রথম ক্রিয়া আকবালাত, সাধারণ অর্থে: সে এগিয়ে এল। তাবারী এখানে এ অর্থ মানেন না। তাঁর কথায়, এটা এক জায়গা থেকে আরেক জায়গায় সরে আসা নয়, এক স্থান ছেড়ে অন্য স্থানে যাওয়াও নয়। এটা বরং কারও এই কথার মতো: আকবালা ইয়াশতিমুনী, অর্থাৎ সে আমাকে গালি দিতে শুরু করল। এ পাঠে আকবালাত মানে তিনি শুরু করলেন। কুরতুবী ইকরিমা ও কাতাদার নাম নেওয়ার পর একই কথা বলেন যে এটা স্থান বদলানো ছিল না। সঙ্গে ব্যাকরণবিদ ফাররার মুখে একই উদাহরণ আনেন: যেমন তুমি বলো, সে আমাকে গালি দিতে লাগল। বাগাভীও কথাটা আনেন, তবে 'বলা হয়' শব্দে।"
          },
          {
            "en": "Al-Baghawi then supplies what she began: she set about wailing, akhadhat tuwalwil, as Allah reports of her, qalat ya waylata, she said, woe is me, in Hud 11:72. Two commentators read the verb as plain movement. Al-Muyassar writes that she came towards them, aqbalat nahwahum, in a cry. As-Sa'di glosses aqbalat with two words of his own: glad and rejoicing, farihatan mustabshiratan. So the verb holds two pictures. In one she stays where she is and breaks into a cry; in the other she advances towards the guests. The sources keep both, and so does this article.",
            "bn": "তিনি কী শুরু করলেন, বাগাভী তা-ও বলে দেন: বিলাপ করতে লাগলেন, আখাযাত তুওয়ালউইল। যেমন সূরা হূদের ১১:৭২ আয়াতে আল্লাহ তাঁর কথা জানিয়েছেন: কালাত ইয়া ওয়াইলাতা, তিনি বললেন, হায় আমার কপাল! অন্য দুজন তাফসীরকার ক্রিয়াটিকে সোজা চলার অর্থেই নেন। মুয়াসসার লেখে, তিনি চিৎকার করতে করতে তাঁদের দিকে এগিয়ে এলেন, আকবালাত নাহওয়াহুম। সা'দী আকবালাতের পাশে নিজের দুটি শব্দ বসান: ফারিহাতান মুসতাবশিরাতান, খুশি হয়ে, আনন্দে উদ্ভাসিত হয়ে। ফলে একটি ক্রিয়ায় দুটি ছবি। একটিতে তিনি যেখানে ছিলেন সেখানেই চিৎকার করে ওঠেন। অন্যটিতে অতিথিদের দিকে এগিয়ে যান। সূত্রগুলো দুটিই রেখেছে, এ লেখাও তা-ই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cry, a Moan, a Gathering",
          "bn": "চিৎকার, আহাজারি, নাকি নারীর দল"
        },
        "p": [
          {
            "en": "Fi sarratin is the second question. The largest group of early voices reads sarra as a cry. Ibn Kathir glosses it as a great shout and a ranna, and lists those who said so: Ibn 'Abbas, Mujahid, 'Ikrima, Abu Salih, ad-Dahhak, Zayd ibn Aslam, ath-Thawri and as-Suddi. He adds what the cry was: her words ya waylata. At-Tabari's own gloss is a sayha, a shout, and he says the people of interpretation said the like. He gives it with chains from Ibn 'Abbas, twice, and from Mujahid, Ibn Sabit, Ibn Zayd and ad-Dahhak.",
            "bn": "ফী সাররাতিন হলো দ্বিতীয় প্রশ্ন। প্রথম যুগের সবচেয়ে বড় দলটি সাররা মানে করেন চিৎকার। ইবন কাসীর এর ব্যাখ্যা দেন বিরাট চিৎকার আর রন্নাহ বলে, তারপর যাঁরা এ কথা বলেছেন তাঁদের নাম গোনেন: ইবন আব্বাস, মুজাহিদ, ইকরিমা, আবু সালিহ, দাহহাক, যায়দ ইবন আসলাম, সাওরী ও সুদ্দী। চিৎকারটা কী ছিল, তা-ও তিনি জুড়ে দেন: তাঁর মুখের ইয়া ওয়াইলাতা। তাবারী নিজে এর অর্থ করেন সাইহা, অর্থাৎ চিৎকার। তিনি বলেন, তাফসীরকারেরাও এমনই বলেছেন। ইবন আব্বাস থেকে দুটি সনদে, আর মুজাহিদ, ইবন সাবিত, ইবন যায়দ ও দাহহাক থেকে তিনি কথাটা বর্ণনা করেন।"
          },
          {
            "en": "A second word sits close beside the first. Qatada, in at-Tabari's report, said she came forward in a ranna, and in another chain, aqbalat tarinnu, she came forward moaning. Al-Qurtubi pairs 'Ikrima with Qatada and gives their gloss as ranna and ta'awwuh, a moaning cry and the sound of ah. At-Tabari also records that some said the cry itself was awwah, with a short alif. Al-Qurtubi's own gloss joins sayha with dajja, clamour, from Ibn 'Abbas and others, and from the same root he takes sarir al-bab, the creak of a door.",
            "bn": "প্রথম শব্দের খুব কাছেই আরেকটি শব্দ। তাবারীর বর্ণনায় কাতাদা বলেছেন, তিনি রন্নাহর মধ্যে এগিয়ে এলেন। আরেক সনদে: আকবালাত তারিন্নু, তিনি আহাজারি করতে করতে এলেন। কুরতুবী ইকরিমা ও কাতাদাকে এক সঙ্গে রেখে তাঁদের ব্যাখ্যা দেন রন্নাহ ও তাআউউহ, অর্থাৎ কাতর ধ্বনি আর আহ-উহ করা। তাবারী আরও জানান, কেউ কেউ বলেছেন, চিৎকারটা ছিল আওয়াহ, আলিফ ছোট করে। কুরতুবী নিজে সাইহার সঙ্গে জুড়ে দেন দাজ্জা, অর্থাৎ হৈচৈ, ইবন আব্বাস ও অন্যদের সূত্রে। একই ধাতু থেকে তিনি আনেন সারীরুল বাব, দরজার ক্যাঁচক্যাঁচ শব্দ।"
          },
          {
            "en": "A third reading leaves sound behind. Al-Qurtubi reports under qila that fi sarratin means in a group of women who were listening to the angels' speech. He then quotes the lexicographer al-Jawhari, who lists three senses: sarra is clamour and shouting, sarra is a group, and sarra is intensity, from distress or the like. A line of Imru' al-Qays, al-Qurtubi notes, can bear all three senses. Ma'arif al-Qur'an keeps to sound: vociferation, clamour, the most vehement clamour of crying. It adds that sarir is the sound of a pen as it writes.",
            "bn": "তৃতীয় পাঠ শব্দের দিক থেকে সরে যায়। কুরতুবী 'বলা হয়' দিয়ে আনেন যে ফী সাররাতিন মানে একদল নারীর মধ্যে, যারা ফেরেশতাদের কথা শুনছিল। এরপর তিনি অভিধানবিদ জাওহারীর উদ্ধৃতি দেন, যিনি শব্দটির তিনটি অর্থ গুনেছেন। সাররা মানে হৈচৈ ও চিৎকার, সাররা মানে দল, আর সাররা মানে কষ্ট বা এমন কিছু থেকে আসা তীব্রতা। কুরতুবী জানান, ইমরুল কায়সের একটি পঙ্‌ক্তিতে তিনটি অর্থই খাটে। মাআরিফুল কুরআন থাকে শব্দের অর্থেই: উচ্চকণ্ঠ, হৈচৈ, কান্নার সবচেয়ে তীব্র রোল। সঙ্গে যোগ করে, লেখার সময় কলমের যে আওয়াজ, তাকেও সারীর বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Cheek, Forehead or Fingertips",
          "bn": "গাল, কপাল, নাকি আঙুলের ডগা"
        },
        "p": [
          {
            "en": "Fa-sakkat wajhaha: and she struck her face. At-Tabari opens this phrase by saying that the people of interpretation differed over what her striking meant and over which part of her face she struck. One side reads it as a slap across the face. At-Tabari reports Ibn 'Abbas saying of it, latamat, she slapped it. Al-Qurtubi and al-Baghawi both carry the same word from Ibn 'Abbas, and Ibn Kathir names him for it as well. On this side the verse's wajh, face, is taken in its ordinary sense, and the act is a slap.",
            "bn": "ফাসাক্কাত ওয়াজহাহা: আর তিনি নিজের মুখে আঘাত করলেন। তাবারী এ অংশের শুরুতেই বলেন, এই আঘাতের অর্থ কী আর মুখের কোন জায়গায় আঘাত করেছিলেন, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। এক দল একে মুখে চড় মারা বলে পড়েন। তাবারী ইবন আব্বাস থেকে বর্ণনা করেন, তিনি এর অর্থ করেছেন লাতামাত, অর্থাৎ চড় মারলেন। কুরতুবী আর বাগাভীও ইবন আব্বাস থেকে এই শব্দটিই আনেন, ইবন কাসীরও এ মতের জন্য তাঁর নাম নেন। এ দলের কাছে আয়াতের ওয়াজহ, মানে মুখ, সাধারণ অর্থেই, আর কাজটি একটি চড়।"
          },
          {
            "en": "Others narrow the face to the forehead. At-Tabari gives as-Suddi's account: when Jibril gave Sara the tidings of Ishaq and, after Ishaq, Ya'qub, she struck her forehead in wonder, and that is the meaning of the phrase. Mujahid said simply: her forehead. Ibn Sabit said, she did like this, and the narrator adds that Sufyan struck his own forehead with his hand to show it. Sufyan himself is reported saying that she put her hand on her forehead in wonder, and that sakk among the Arabs means striking. Ibn Kathir names Mujahid and Ibn Sabit for the forehead reading.",
            "bn": "অন্যরা মুখ বলতে কপাল বোঝেন। তাবারী সুদ্দীর বর্ণনা আনেন: জিবরীল যখন সারাকে ইসহাকের আর ইসহাকের পরে ইয়াকুবের সুসংবাদ দিলেন, তখন তিনি বিস্ময়ে নিজের কপালে আঘাত করলেন। আয়াতের এই অংশের মানে এটাই। মুজাহিদ ছোট্ট করে বলেছেন: তাঁর কপাল। ইবন সাবিত বলেছেন, তিনি এভাবে করলেন। বর্ণনাকারী জানান, তা দেখাতে সুফিয়ান নিজের হাত নিজের কপালে মারলেন। সুফিয়ানের নিজের কথাও বর্ণিত আছে: তিনি বিস্ময়ে কপালে হাত রাখলেন, আর আরবদের কাছে সাক্ক মানে আঘাত করা। কপালের এই পাঠের জন্য ইবন কাসীর মুজাহিদ ও ইবন সাবিতের নাম নেন।"
          },
          {
            "en": "A detail of the hand is reported too. At-Tabari adds under qad qila, it has been said, that she gathered her fingers and struck her forehead with them, and al-Baghawi credits the same to others, al-akharun, using the word jabin, brow. On the word itself, al-Qurtubi says that the root meaning of sakk is striking, and he quotes a line of rajaz verse to show it. Al-Baghawi is more exact: the root of sakk is striking one thing with something broad. Neither note settles which reading is right; the commentators set them down beside each other.",
            "bn": "হাতের একটি খুঁটিনাটিও বর্ণিত হয়েছে। তাবারী 'বলা হয়েছে' কথাটি দিয়ে যোগ করেন, তিনি আঙুলগুলো জড়ো করে তা দিয়ে কপালে আঘাত করেছিলেন। বাগাভী একই কথা 'অন্যরা' বলে উল্লেখ করেন, আর কপালের জন্য ব্যবহার করেন জাবীন শব্দটি। শব্দের মূল অর্থ নিয়ে কুরতুবী বলেন, সাক্কের আসল অর্থ আঘাত করা, আর প্রমাণ হিসেবে রাজায ছন্দের একটি পঙ্‌ক্তি আনেন। বাগাভী আরও নির্দিষ্ট: সাক্ক মানে কোনো কিছুকে চওড়া কিছু দিয়ে আঘাত করা। কোন পাঠটি ঠিক, এর কোনোটিই তা মীমাংসা করে না। তাফসীরকারেরা মতগুলো পাশাপাশি রেখে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Astonishment, or a Glad Shock",
          "bn": "বিস্ময়, নাকি খুশির ধাক্কা"
        },
        "p": [
          {
            "en": "What moved the hand? Most of the sources say wonder. Al-Muyassar: she slapped her face in wonder at this matter. Al-Baghawi: she struck her brow in wonder, ta'ajjuban. Al-Qurtubi: she struck her hand on her face 'ala 'adat an-niswan 'ind at-ta'ajjub, after the custom of women when astonished, and he credits this to Sufyan ath-Thawri and others. Ibn Kathir, after Ibn 'Abbas's slap, adds: in wonder, as women wonder at a strange matter. In at-Tabari, as-Suddi's report and Sufyan's both carry the same word. On this reading the gesture is astonishment at news beyond expectation.",
            "bn": "হাত কেন উঠল? বেশির ভাগ সূত্রের জবাব: বিস্ময়ে। মুয়াসসার বলে, এ ব্যাপারে বিস্মিত হয়ে তিনি নিজের মুখে চড় মারলেন। বাগাভী বলেন, বিস্ময়ে তিনি কপালে আঘাত করলেন, তাআজ্জুবান। কুরতুবীর ভাষায়, বিস্মিত হলে নারীদের যে রীতি, সেভাবে তিনি নিজের মুখে হাত মারলেন। এ ব্যাখ্যা তিনি সুফিয়ান সাওরী ও অন্যদের নামে দেন। ইবন কাসীর ইবন আব্বাসের চড়ের কথার পর যোগ করেন: বিস্ময়ে, যেভাবে নারীরা কোনো অদ্ভুত ব্যাপারে বিস্মিত হন। তাবারীতে সুদ্দী ও সুফিয়ানের বর্ণনাতেও একই শব্দ। এ পাঠে ভঙ্গিটা প্রত্যাশার বাইরের খবরে বিস্ময়।"
          },
          {
            "en": "As-Sa'di reads the scene differently. He has her come forward glad and rejoicing, and says the striking belongs to the kind of words and acts that occur among women at moments of happiness and the like, departing from what is natural and usual. Ma'arif al-Qur'an holds both strands: she was glad for herself, screamed without meaning to, and struck her forehead as women do when faced with something amazing. These phrases about women are the commentators' descriptions of a custom they knew, and they are reported here as theirs. The verse itself speaks of a single woman in a single moment, and makes no claim about women in general.",
            "bn": "সা'দী দৃশ্যটা অন্যভাবে পড়েন। তাঁর বর্ণনায় তিনি এগিয়ে আসেন খুশি আর আনন্দ নিয়ে। আর মুখে আঘাত করাটা তাঁর মতে সেই ধরনের কথা ও কাজ, যা আনন্দের মুহূর্তে বা এমন সময়ে নারীদের মধ্যে ঘটে, স্বাভাবিক অভ্যাসের বাইরে গিয়ে। মাআরিফুল কুরআন দুটি সুতোই ধরে রাখে: নিজের জন্যও তিনি খুশি হয়েছিলেন, অজান্তে চিৎকার করে উঠেছিলেন, আর অবাক করা কিছুর সামনে নারীরা যেমন করেন, তেমনি কপালে আঘাত করেছিলেন। নারীদের নিয়ে এই কথাগুলো তাফসীরকারদের জানা এক রীতির বর্ণনা, এখানে তাঁদের কথা হিসেবেই উদ্ধৃত। আয়াত নিজে এক মুহূর্তে এক নারীর কথা বলে। নারীদের নিয়ে সাধারণ কোনো দাবি সেখানে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Hidden in Two Words",
          "bn": "দুই শব্দে লুকোনো প্রশ্ন"
        },
        "p": [
          {
            "en": "Her speech is two Arabic words, 'ajuzun 'aqim, an old woman, barren. Read alone they are a description; the commentators hear a question in them. At-Tabari explains that a verb has dropped out: she said, will she bear, atalidu, and the verb was left out because the speech points to it. Al-Baghawi gives the same reconstruction: will a barren old woman bear? Al-Qurtubi reports it in the same words and then adds the grammarian az-Zajjaj's version: she said, I am a barren old woman, so how shall I bear? Az-Zajjaj links it to her words in Hud: woe is me, shall I bear while I am an old woman?",
            "bn": "তাঁর কথা আরবিতে মাত্র দুটি শব্দ: আজূযুন আকীম, বৃদ্ধা, বন্ধ্যা। আলাদা করে পড়লে এ শুধু এক বিবরণ, কিন্তু তাফসীরকারেরা এর ভেতরে একটি প্রশ্ন শোনেন। তাবারী ব্যাখ্যা করেন, এখানে একটি ক্রিয়া বাদ পড়েছে: তিনি বললেন, আতালিদু, সে কি সন্তান জন্ম দেবে? কথার ধারা নিজেই সেদিকে ইঙ্গিত করে বলে ক্রিয়াটি উহ্য রাখা হয়েছে। বাগাভীও একইভাবে বাক্যটা পূর্ণ করেন: বন্ধ্যা বৃদ্ধা কি সন্তান জন্ম দেবে? কুরতুবী একই শব্দে কথাটা আনেন, তারপর ব্যাকরণবিদ যাজ্জাজের পাঠ যোগ করেন: তিনি বললেন, আমি তো বন্ধ্যা বৃদ্ধা, আমি কীভাবে সন্তান জন্ম দেব? যাজ্জাজ এটাকে সূরা হূদে তাঁর কথার সঙ্গে মেলান: হায় আমার কপাল, আমি বৃদ্ধা হয়ে সন্তান জন্ম দেব?"
          },
          {
            "en": "'Aqim is glossed by ad-Dahhak in two reports that at-Tabari carries: she who does not bear, and she who has no child. The commentators then carry the barrenness back through her life. Al-Baghawi notes that Sara had not borne a child before this. Ibn Kathir's Arabic gives her words as: how shall I bear when I am old, and even in my youth I was barren and did not conceive? Ma'arif al-Qur'an gives the same sense. Al-Muyassar packs it into one line: how shall I bear while I am an old, barren woman who does not bear? Her question is about means, and she names them exactly.",
            "bn": "আকীম শব্দের ব্যাখ্যায় তাবারী দাহহাক থেকে দুটি বর্ণনা আনেন: যে নারী সন্তান জন্ম দেয় না, আর যে নারীর কোনো সন্তান নেই। তাফসীরকারেরা এরপর বন্ধ্যাত্বকে তাঁর গোটা জীবনের দিকে টেনে নেন। বাগাভী জানান, এর আগে সারার কোনো সন্তান হয়নি। ইবন কাসীরের আরবি তাফসীরে তাঁর কথা এভাবে: আমি বৃদ্ধা, কীভাবে সন্তান জন্ম দেব? যৌবনেও তো আমি বন্ধ্যা ছিলাম, গর্ভধারণ করিনি। মাআরিফুল কুরআনেও একই অর্থ। মুয়াসসার পুরোটা এক লাইনে বলে: আমি বৃদ্ধা, বন্ধ্যা, সন্তান হয় না, আমি কীভাবে জন্ম দেব? তাঁর প্রশ্নটা উপায় নিয়ে, আর উপায়ের ঘাটতিগুলো তিনি ঠিক ঠিক নাম ধরে বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Barriers, Then a Third",
          "bn": "দুই বাধা, তারপর তৃতীয়টি"
        },
        "p": [
          {
            "en": "As-Sa'di counts what her two words contain. She is old, having reached an age at which women do not bear; and beyond that she is barren, her womb never fit for bearing at all. So there are two barriers, he says, each of which on its own would prevent a child. The third she names in Surah Hud, in her words wa-hadha ba'li shaykha, and this my husband is an old man (11:72). The scene is told at greater length in 11:71 to 11:73, and in 15:53 to 15:55 the question comes from Ibrahim (AS) himself; this article only points to them.",
            "bn": "তাঁর দুটি শব্দে কী আছে, সা'দী তা গুনে দেখান। তিনি বৃদ্ধা, এমন বয়সে পৌঁছেছেন যখন নারীদের সন্তান হয় না। তার উপর তিনি বন্ধ্যা, তাঁর গর্ভ কখনোই সন্তান ধারণের উপযুক্ত ছিল না। তাই সা'দীর ভাষায় এখানে দুটি বাধা, যার প্রতিটি একাই সন্তান হওয়া ঠেকাতে যথেষ্ট। তৃতীয় বাধার কথা তিনি বলেছেন সূরা হূদে: ওয়া হাযা বা'লী শাইখা, আর এই আমার স্বামী, তিনিও বৃদ্ধ (১১:৭২)। দৃশ্যটি আরও বিস্তারে এসেছে ১১:৭১ থেকে ১১:৭৩ আয়াতে। আর ১৫:৫৩ থেকে ১৫:৫৫ আয়াতে প্রশ্নটা করেছেন ইবরাহীম (আঃ) নিজে। এ লেখা শুধু সেদিকে ইঙ্গিত করে রাখছে।"
          },
          {
            "en": "What the verse makes plain is enough: the obstacles are real, and she says so without softening them. She does not argue with the guests or turn away from the news; she states what stands in its way. The guests' reply in 51:30 disputes neither her age nor her barrenness. It says kadhaliki qala rabbuki, thus has your Lord said, and closes on two of His names, the Wise and the Knowing.",
            "bn": "আয়াত নিজে যা স্পষ্ট করে, সেটুকুই যথেষ্ট: বাধাগুলো সত্যি, আর তিনি তা একটুও নরম না করে মুখে বলেছেন। অতিথিদের সঙ্গে তিনি তর্ক করেননি, খবর থেকে মুখও ফিরিয়ে নেননি। শুধু বলেছেন, পথে কী কী বাধা দাঁড়িয়ে আছে। ৫১:৩০ আয়াতে অতিথিদের জবাব তাঁর বয়স বা বন্ধ্যাত্ব কোনোটাই অস্বীকার করে না। তাঁরা শুধু বলেন, কাযালিকি কালা রাব্বুকি, তোমার রব এমনই বলেছেন, আর শেষ করেন তাঁর দুটি নামে: প্রজ্ঞাময়, সর্বজ্ঞ।"
          }
        ]
      },
      {
        "h": {
          "en": "Honouring Sara's Astonishment",
          "bn": "সারার বিস্ময়ের মর্যাদা"
        },
        "p": [
          {
            "en": "The commentators speak of Sara with respect, and Ma'arif al-Qur'an calls her Sayyidah Sarah. None of the sources mocks her cry or faults her question, and nothing of the kind should be read into them. Hers is the response of a woman hearing news that her own body had ruled out for a lifetime; whether it came from wonder or from joy, the commentators differ, and both are human. The verse describes what it describes, one woman's response at one moment, and it licenses nothing against any living person: no ridicule of anyone's reaction, and no generalisation about women made in the Qur'an's name.",
            "bn": "তাফসীরকারেরা সারার কথা বলেন সম্মানের সঙ্গে, মাআরিফুল কুরআন তাঁকে ডাকে সাইয়িদা সারা বলে। কোনো সূত্রই তাঁর চিৎকার নিয়ে ঠাট্টা করেনি, তাঁর প্রশ্নে দোষও ধরেনি। তাঁদের কথায় এমন কিছু পড়ে নেওয়াও ঠিক নয়। সারা জীবন যে খবর তাঁর শরীরই অসম্ভব করে রেখেছিল, তা শুনে একজন নারী যেভাবে সাড়া দেন, এ তা-ই। সাড়াটা বিস্ময় থেকে, নাকি আনন্দ থেকে, তাফসীরকারদের মধ্যে মতভেদ আছে, আর দুটোই মানুষের স্বভাব। আয়াত যা বর্ণনা করে তা-ই বর্ণনা করে: এক মুহূর্তে এক নারীর প্রতিক্রিয়া। কোনো জীবিত মানুষের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। কারও প্রতিক্রিয়া নিয়ে বিদ্রূপের নয়, কুরআনের নামে নারীদের নিয়ে ঢালাও মন্তব্যেরও নয়।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so none is quoted here. What remains is the shape of the scene. Ibrahim (AS) has been told of a son; his wife hears it, cries out, strikes her face and names her two barriers aloud. The reader is asked neither to admire her wonder nor to blame it. The answer that follows is not an argument about age or the body but a reminder of who has spoken. That is the turn the next verse makes, and the turn left for the reader to make in the hopes that seem closed to them.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। যা থাকে, তা দৃশ্যটির গড়ন। ইবরাহীম (আঃ)-কে পুত্রের খবর দেওয়া হয়েছে। তাঁর স্ত্রী তা শুনে চিৎকার করে ওঠেন, মুখে আঘাত করেন, আর নিজের দুটি বাধার কথা জোরে বলে ফেলেন। পাঠককে তাঁর বিস্ময়ের প্রশংসা করতে বলা হচ্ছে না, দোষ দিতেও না। পরের জবাবটা বয়স বা শরীর নিয়ে কোনো যুক্তি নয়, বরং মনে করিয়ে দেওয়া যে কথাটা কে বলেছেন। পরের আয়াত এই মোড়টাই নেয়। আর যে আশাগুলো বন্ধ মনে হয়, সেখানে এই মোড় নেওয়ার কাজটা পাঠকের।"
          }
        ]
      }
    ]
  },
  "51:32": {
    "sections": [
      {
        "h": {
          "en": "Six Words in Reply",
          "bn": "ছয় শব্দের জবাব"
        },
        "p": [
          {
            "en": "Qalu inna ursilna ila qawmin mujrimin: they said, indeed we have been sent to a criminal people. It answers the question of the verse before, fa-ma khatbukum ayyuha al-mursalun, then what is your business, O messengers? The Muyassar opens that question out as what is your affair, and for what have you been sent, and it names those being asked: the angels of Allah. Ma'arif al-Qur'an sets the moment inside the conversation itself. Once Ibrahim (AS) had discovered that his guests were angels, he asked them what their mission was.",
            "bn": "কালূ ইন্না উরসিলনা ইলা কাওমিম মুজরিমীন: তারা বলল, আমাদের পাঠানো হয়েছে এক অপরাধী জাতির কাছে। আগের আয়াতে প্রশ্ন ছিল, ফামা খাতবুকুম আইয়ুহাল মুরসালূন: তাহলে তোমাদের কাজটা কী, হে প্রেরিত দূতেরা? এ আয়াত সেই প্রশ্নেরই জবাব। মুয়াসসার প্রশ্নটা খুলে বলে এভাবে: তোমাদের ব্যাপার কী, কোন কাজে তোমাদের পাঠানো হয়েছে? কাদের জিজ্ঞেস করা হচ্ছে, সেটাও সেখানে বলা আছে: আল্লাহর ফেরেশতাদের। মাআরিফুল কুরআন মুহূর্তটাকে কথোপকথনের ভেতরেই বসায়। অতিথিরা যে ফেরেশতা, ইবরাহীম (আঃ) তা বুঝে ফেলার পর তাঁদের কাছে জানতে চাইলেন, তাঁরা কোন দায়িত্ব নিয়ে এসেছেন।"
          },
          {
            "en": "The reply is six words in the Arabic, and it gives what was asked and nothing beyond it. It says that they were sent, and to whom, in the barest description: a people, unnamed, marked by a single word. It does not yet say what will happen to them; that waits for the next verse. Ibn Kathir's abridged English glosses the question as what is the mission that you were sent with, and this verse answers exactly that. Nothing in the sentence is ornament, and nothing in it is softened.",
            "bn": "আরবিতে জবাবটা মাত্র ছয়টি শব্দের। যা জানতে চাওয়া হয়েছিল, তার বাইরে এতে কিছু নেই। তাঁদের পাঠানো হয়েছে, আর কাদের কাছে, সেটা বলা হয়েছে সবচেয়ে সংক্ষিপ্ত পরিচয়ে: এক জাতি, যার নাম নেই, শুধু একটা শব্দে যার বর্ণনা। তাদের কী হবে, সে কথা এখনো আসেনি, তা আসবে পরের আয়াতে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ প্রশ্নটার অর্থ করে এভাবে: কোন দায়িত্ব দিয়ে তোমাদের পাঠানো হয়েছে? এ আয়াত ঠিক সেটুকুরই জবাব দেয়। বাক্যে সাজসজ্জার কিছু নেই, নরম করে বলারও কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent, So as to Send",
          "bn": "প্রেরিত, পাঠানোর জন্যই"
        },
        "p": [
          {
            "en": "Ursilna is passive: we have been sent. The verse does not say by whom, and the speakers do not stop to say it, because for anyone listening there is only one sender. The Muyassar makes him explicit in its paraphrase: inna Allaha arsalana, Allah has sent us, to a people who had committed crimes. The angels speak of themselves only as the ones sent. They claim no authority in the errand and take no credit for it. The decision belongs wholly to the One who sent them, and they are its carriers.",
            "bn": "উরসিলনা ক্রিয়াটি কর্মবাচ্যে: আমাদের পাঠানো হয়েছে। কে পাঠালেন, আয়াত তা বলে না, বক্তারাও থেমে তা বলেন না। যে শুনছে তার কাছে পাঠানোর মালিক তো একজনই। মুয়াসসার তার ব্যাখ্যায় নামটা স্পষ্ট করে দেয়: ইন্নাল্লাহা আরসালানা, আল্লাহ আমাদের পাঠিয়েছেন এমন এক জাতির কাছে, যারা অপরাধ করেছে। ফেরেশতারা নিজেদের পরিচয় দেন শুধু প্রেরিত হিসেবে। এই কাজে তাঁরা কোনো ক্ষমতা দাবি করেন না, কোনো কৃতিত্বও নেন না। সিদ্ধান্ত পুরোটাই যিনি পাঠিয়েছেন তাঁর, আর তাঁরা কেবল তা বয়ে নিয়ে যান।"
          },
          {
            "en": "Listen to the root r-s-l as it runs through three verses in a row. Ibrahim (AS) addresses them as al-mursalun, the ones sent, in 51:31. They answer ursilna, we have been sent, in 51:32. And the next verse gives the purpose with li-nursila, so that we may send down upon them stones of clay, in 51:33. Sent ones, sent, in order to send: the chain does not stop with the angels. They were sent so that something else would be sent, and the reader feels a command passing down, link by link, from its source.",
            "bn": "পরপর তিনটি আয়াতে র-স-ল ধাতুটা কীভাবে ঘুরে ঘুরে আসে, খেয়াল করুন। ৫১:৩১ আয়াতে ইবরাহীম (আঃ) তাঁদের ডাকেন আল-মুরসালূন বলে, অর্থাৎ প্রেরিতগণ। ৫১:৩২ আয়াতে তাঁরা জবাব দেন উরসিলনা, আমাদের পাঠানো হয়েছে। আর ৫১:৩৩ আয়াত উদ্দেশ্যটা জানায় লিনুরসিলা শব্দে: যেন আমরা তাদের উপর মাটির পাথর বর্ষণ করি। প্রেরিত, পাঠানো হয়েছে, পাঠানোর জন্য। ধারাটা ফেরেশতাদের কাছে এসে থামে না। তাঁদের পাঠানো হয়েছে যেন আরও কিছু পাঠানো যায়। পাঠক টের পান, একটা হুকুম তার উৎস থেকে ধাপে ধাপে নেমে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Word for Word in al-Hijr",
          "bn": "সূরা হিজরে হুবহু একই কথা"
        },
        "p": [
          {
            "en": "This exchange appears twice in the Qur'an in identical words. In Surah al-Hijr, 15:57 has Ibrahim (AS) ask fa-ma khatbukum ayyuha al-mursalun, and 15:58 gives the answer qalu inna ursilna ila qawmin mujrimin, letter for letter as here in 51:31 and 51:32. The question and its reply are preserved exactly in two settings, which tells the reader that the sentence carries weight in itself and not only as a step in a story. When the Qur'an repeats a line word for word, the repetition invites a comparison of what stands around it.",
            "bn": "এই প্রশ্নোত্তর কুরআনে দুবার এসেছে, হুবহু একই শব্দে। সূরা হিজরের ১৫:৫৭ আয়াতে ইবরাহীম (আঃ) জিজ্ঞেস করেন ফামা খাতবুকুম আইয়ুহাল মুরসালূন, আর ১৫:৫৮ আয়াতে জবাব আসে কালূ ইন্না উরসিলনা ইলা কাওমিম মুজরিমীন। এখানকার ৫১:৩১ ও ৫১:৩২ আয়াতের সঙ্গে অক্ষরে অক্ষরে মিলে যায়। দুই জায়গায় প্রশ্ন আর জবাব একদম অবিকল রাখা হয়েছে। বোঝা যায়, বাক্যটার নিজেরই ওজন আছে, সেটা কেবল কাহিনির একটা ধাপ নয়। কুরআন যখন কোনো লাইন হুবহু ফিরিয়ে আনে, তখন আশপাশে কী আছে তা মিলিয়ে দেখার ডাক আসে।"
          },
          {
            "en": "And what stands around it differs. In al-Hijr the very next verse, 15:59, names a family: except the family of Lut, indeed we will save them all. The name arrives at once, and with it the exception. Here in adh-Dhariyat the next verse turns instead to the stones, and the believers who were brought out come only in 51:35 and 51:36. The people of 51:32 stay unnamed in the surah's own words. Who they were is left to be known from elsewhere, and the commentators supply it without hesitation.",
            "bn": "আর আশপাশটা আলাদা। হিজরে ঠিক পরের আয়াত, ১৫:৫৯, একটা পরিবারের নাম নেয়: তবে লূতের পরিবার বাদে, তাদের সবাইকে আমরা অবশ্যই রক্ষা করব। নামটা আসে সঙ্গে সঙ্গে, আর তার সঙ্গে ব্যতিক্রমটাও। সূরা যারিয়াতে পরের আয়াত বরং চলে যায় পাথরের দিকে। যে মু'মিনদের বের করে আনা হয়েছিল, তাদের কথা আসে আরও পরে, ৫১:৩৫ ও ৫১:৩৬ আয়াতে। সূরার নিজের ভাষায় ৫১:৩২ আয়াতের জাতিটি নামহীনই থেকে যায়। তারা কারা, তা জানতে হয় অন্য সূত্র থেকে, আর তাফসীরকারেরা কোনো দ্বিধা ছাড়াই সেটা জানিয়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name the Commentators Give",
          "bn": "তাফসীরকারদের দেওয়া পরিচয়"
        },
        "p": [
          {
            "en": "Four of the Arabic commentaries consulted for this verse give the identification in a phrase and nothing more. Ibn Kathir: ya'nuna qawma Lut, they mean the people of Lut. Al-Qurtubi: yuridu qawma Lut. Al-Baghawi: ya'ni qawma Lut. As-Sa'di opens with the same identification, wa hum qawmu Lut, before going on to say what their crime was. Ma'arif al-Qur'an and Ibn Kathir's abridged English say the same thing: the angels were sent to the people of Lut (AS) to destroy them. None of them treats the identification as uncertain.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা আরবি তাফসীরগুলোর চারটি পরিচয়টা দেয় এক টুকরো কথায়, এর বেশি কিছু নয়। ইবন কাসীর: ইয়া'নূনা কাওমা লূত, তাঁরা লূতের কওমকে বোঝাচ্ছেন। কুরতুবী: ইউরীদু কাওমা লূত। বাগাভী: ইয়া'নী কাওমা লূত। সা'দীও শুরু করেন একই পরিচয় দিয়ে, ওয়া হুম কাওমু লূত, তারপর বলেন তাদের অপরাধ কী ছিল। মাআরিফুল কুরআন আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও একই কথা বলে: ফেরেশতাদের পাঠানো হয়েছিল লূত (আঃ)-এর কওমকে ধ্বংস করতে। তাঁদের কেউই এই পরিচয় নিয়ে কোনো সংশয় দেখান না।"
          },
          {
            "en": "At-Tabari and the Muyassar, at this verse, take another route. They do not name the people; they explain the word that describes them, and the next section follows that explanation. This is a difference of emphasis, not a disagreement. Eight commentaries were consulted for this verse, and none of them attaches a hadith to it, so no hadith is quoted here. The verse is read on its own words and on what the commentators say about those words, with nothing added from outside them and nothing filled in from general memory.",
            "bn": "তাবারী আর মুয়াসসার এ আয়াতে অন্য পথে যান। তাঁরা জাতির নাম বলেন না, যে শব্দে তাদের বর্ণনা করা হয়েছে সেটার ব্যাখ্যা দেন। পরের অংশ সেই ব্যাখ্যা নিয়েই। এটা মতভেদ নয়, কেবল জোর দেওয়ার জায়গা আলাদা। এ আয়াতের জন্য আটটি তাফসীর সংগ্রহ করা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি। তাই এখানে কোনো হাদিস উদ্ধৃত করা হচ্ছে না। আয়াতটি পড়া হচ্ছে তার নিজের শব্দে, আর সেই শব্দ নিয়ে তাফসীরকারেরা যা বলেছেন তার আলোকে। বাইরে থেকে কিছু যোগ করা হয়নি, আন্দাজে কোনো ফাঁকও ভরাট করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Crime, as They Gloss It",
          "bn": "অপরাধের ব্যাখ্যা তাঁদের ভাষায়"
        },
        "p": [
          {
            "en": "At-Tabari's gloss is one clause: qad ajramu li-kufrihim billah, they had committed crimes through their disbelief in Allah. The Muyassar repeats it almost to the letter: a people who had committed crimes through their disbelief in Allah. For both of them, what made these people mujrimin, at this verse, is kufr. Neither lists any further deed here. They name the ground on which the description stands and stop, leaving the word to carry its full weight without detail, as the verse itself leaves it.",
            "bn": "তাবারীর ব্যাখ্যা একটিমাত্র বাক্যাংশ: কাদ আজরামূ লিকুফরিহিম বিল্লাহ, আল্লাহর প্রতি কুফরির কারণে তারা অপরাধী হয়েছিল। মুয়াসসার প্রায় হুবহু একই কথা বলে: এমন এক জাতি, যারা আল্লাহর প্রতি কুফরির মাধ্যমে অপরাধ করেছিল। দুজনের কাছেই এ আয়াতে মুজরিমীন হওয়ার কারণ কুফর। এখানে তাঁরা আর কোনো কাজের তালিকা দেন না। বর্ণনাটা কোন ভিতের উপর দাঁড়িয়ে, সেটুকু বলেই থামেন। আয়াত নিজে যেমন শব্দটাকে বিস্তারিত ছাড়া রেখে দিয়েছে, তাঁরাও তার পুরো ভার শব্দটার উপরই রেখে দেন।"
          },
          {
            "en": "As-Sa'di gives a fuller account in one sentence. Qad ajramu: they had committed crimes. Ashraku billah: they associated partners with Allah. Wa kadhdhabu rasulahum: and they denied their messenger. Wa atu al-fahishata ash-shan'a'a allati ma sabaqahum ilayha ahadun min al-'alamin: and they committed the hideous indecency in which no one in all the worlds had preceded them. He names three counts, in that order: shirk, the denial of their messenger, and the indecency. He does not describe the indecency beyond those words, and this article does not either.",
            "bn": "সা'দী একটি বাক্যেই আরও পূর্ণ বিবরণ দেন। কাদ আজরামূ: তারা অপরাধ করেছিল। আশরাকূ বিল্লাহ: আল্লাহর সঙ্গে শিরক করেছিল। ওয়া কাযযাবূ রাসূলাহুম: নিজেদের রাসূলকে মিথ্যাবাদী বলেছিল। ওয়া আতাউল ফাহিশাতাশ শান'আ আল্লাতী মা সাবাকাহুম ইলাইহা আহাদুম মিনাল 'আলামীন: আর তারা সেই জঘন্য অশ্লীল কাজ করেছিল, যা জগতের কেউ তাদের আগে করেনি। তিনি তিনটি অভিযোগ গোনান, এই ক্রমে: শিরক, রাসূলকে অস্বীকার, আর সেই অশ্লীলতা। অশ্লীলতার বর্ণনা তিনি এই শব্দগুলোর বাইরে দেন না, এই লেখাও দেবে না।"
          },
          {
            "en": "Ma'arif al-Qur'an speaks only of their unspeakable crime and leaves it there. So the sources consulted for this verse differ in how much they say, and none of them contradicts another. At-Tabari and the Muyassar rest the description on disbelief; as-Sa'di adds the denial of their messenger and the indecency; Ma'arif names a crime without naming its content. Both the brief readings and the fuller one are kept here as they stand, and the article does not decide how briefly or how fully the word ought to be glossed.",
            "bn": "মাআরিফুল কুরআন শুধু তাদের অকথ্য অপরাধের কথা বলে, তারপর থেমে যায়। এ আয়াতের জন্য সংগ্রহ করা সূত্রগুলোর পার্থক্য তাই কতটুকু বলা হয়েছে তাতে। কেউ কারও বিরোধিতা করেনি। তাবারী আর মুয়াসসার বর্ণনাটাকে দাঁড় করান কুফরের উপর। সা'দী তার সঙ্গে যোগ করেন রাসূলকে অস্বীকার আর সেই অশ্লীলতা। মাআরিফ একটা অপরাধের কথা বলে, কিন্তু তা কী ছিল বলে না। সংক্ষিপ্ত ব্যাখ্যা আর পূর্ণ ব্যাখ্যা, দুটোই এখানে যেমন আছে তেমন রাখা হলো। শব্দটার ব্যাখ্যা কতটা ছোট বা কতটা বিস্তারিত হওয়া উচিত, এই লেখা সে বিচার করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Words, Other Surahs",
          "bn": "অন্য শব্দ, অন্য সূরা"
        },
        "p": [
          {
            "en": "The same people receive other descriptions close by. Two verses on, in 51:34, the stones are marked lil-musrifin, for the transgressors, and the Muyassar glosses that word as those who exceeded the bound in fujur and 'isyan, in wickedness and disobedience. In 29:31 the messengers tell Ibrahim (AS) that the people of this town have been zalimin, wrongdoers. Criminals, transgressors, wrongdoers: three words in the Qur'an's own text for the one people, and each of them describes what they did, not who they were by birth or place.",
            "bn": "কাছাকাছিই এই জাতির আরও বর্ণনা আছে। দুই আয়াত পরে, ৫১:৩৪ আয়াতে, পাথরগুলো চিহ্নিত লিলমুসরিফীন, সীমালঙ্ঘনকারীদের জন্য। মুয়াসসার শব্দটার ব্যাখ্যা দেয়: যারা ফুজূর আর ইসইয়ানে, অর্থাৎ পাপাচার আর নাফরমানিতে সীমা ছাড়িয়ে গিয়েছিল। ২৯:৩১ আয়াতে দূতেরা ইবরাহীম (আঃ)-কে বলেন, এই জনপদের লোকেরা ছিল জালিমীন, জালিম। অপরাধী, সীমালঙ্ঘনকারী, জালিম: কুরআনের নিজের ভাষায় একই জাতির জন্য তিনটি শব্দ। প্রতিটি শব্দই বলে তারা কী করেছিল। জন্ম বা জায়গার সূত্রে তারা কারা ছিল, তা কোনো শব্দই বলে না।"
          },
          {
            "en": "Ibn Kathir's abridged English, commenting on this passage, brings in what adh-Dhariyat does not narrate. He quotes 11:74 to 11:76: when the fear had left Ibrahim and the glad tidings had reached him, he began to plead with Us for the people of Lut; Ibrahim was forbearing, given to humble supplication, and repentant; and then, O Ibrahim, forsake this, the command of your Lord has come. He also quotes 29:32, where Ibrahim (AS) says that Lut is in the town, and they answer that they know better who is there and will save him and his family, except his wife.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ অংশের আলোচনায় এমন কথা টেনে আনে, যা সূরা যারিয়াত বর্ণনা করে না। তিনি ১১:৭৪ থেকে ১১:৭৬ আয়াত উদ্ধৃত করেন। ইবরাহীমের ভয় কেটে গেল, সুসংবাদ তাঁর কাছে পৌঁছল, তখন তিনি লূতের কওমের ব্যাপারে আমার সঙ্গে আবেদন জানাতে লাগলেন। ইবরাহীম ছিলেন সহনশীল, বিনয়ের সঙ্গে দোয়াকারী, আল্লাহমুখী। তারপর: হে ইবরাহীম, এ থেকে বিরত হও, তোমার রবের হুকুম এসে গেছে। তিনি ২৯:৩২ আয়াতও উদ্ধৃত করেন। সেখানে ইবরাহীম (আঃ) বলেন, ওই জনপদে তো লূত আছেন। তাঁরা জবাব দেন, সেখানে কে আছে তা তাঁরা ভালো জানেন, তাঁকে আর তাঁর পরিবারকে রক্ষা করবেন, তাঁর স্ত্রীকে ছাড়া।"
          },
          {
            "en": "In this surah none of that is told. The question is short and the answer shorter. Ibn Kathir sets the two passages beside this verse so that the reader holds the whole: the concern of Ibrahim (AS) for the people, which 11:75 praises as forbearance, and the messengers' assurance about Lut (AS), which leads straight to 51:35 and 51:36. The curt reply of 51:32 did not fall on a hard heart, and the Qur'an, telling the story elsewhere, makes sure the reader knows it.",
            "bn": "এই সূরায় এর কিছুই বলা হয়নি। প্রশ্ন ছোট, জবাব আরও ছোট। ইবন কাসীর ওই দুই অংশ এ আয়াতের পাশে রাখেন, যেন পাঠক পুরো ছবিটা দেখতে পান। একদিকে কওমের জন্য ইবরাহীম (আঃ)-এর দরদ, যাকে ১১:৭৫ আয়াত সহনশীলতা বলে প্রশংসা করেছে। অন্যদিকে লূত (আঃ)-কে নিয়ে দূতদের আশ্বাস, যা সরাসরি নিয়ে যায় ৫১:৩৫ ও ৫১:৩৬ আয়াতের দিকে। ৫১:৩২ আয়াতের সংক্ষিপ্ত জবাব কোনো কঠিন হৃদয়ে গিয়ে পড়েনি। অন্য সূরায় কাহিনিটা বলার সময় কুরআন পাঠককে সে কথা জানিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Charge Sheet for Today",
          "bn": "আজকের কারও বিরুদ্ধে অভিযোগপত্র নয়"
        },
        "p": [
          {
            "en": "This must be said without hedging. The verse speaks only of what it names: a past people, judged by Allah, through messengers sent for that purpose, on charges the commentators name in their own words. It licenses nothing against any living person or community. It gives no individual, crowd or state a warrant to identify a group of today with this people, to harm anyone, or to act as though the messengers' errand had passed into human hands. The angels said that they had been sent. No reader of the verse has been sent.",
            "bn": "কথাটা কোনো দ্বিধা না রেখেই বলা দরকার। আয়াতটি শুধু তা-ই বলে, যা পাঠে আছে: অতীতের এক জাতি, যাদের বিচার করেছেন আল্লাহ, এই কাজের জন্যই পাঠানো দূতদের মাধ্যমে, এমন অভিযোগে যা তাফসীরকারেরা নিজেদের ভাষায় বলে গেছেন। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো ব্যক্তি, জনতা বা রাষ্ট্র এ আয়াতের জোরে আজকের কোনো দলকে এই জাতি বলে দাগাতে পারে না, কারও ক্ষতি করতে পারে না, কিংবা এমন আচরণ করতে পারে না যেন দূতদের সেই দায়িত্ব এখন মানুষের হাতে চলে এসেছে। ফেরেশতারা বলেছিলেন, তাঁদের পাঠানো হয়েছে। আয়াতের কোনো পাঠককে পাঠানো হয়নি।"
          },
          {
            "en": "The verse itself shows where the authority lay. Ursilna, we have been sent: even the angels did not act of themselves. The stones were marked with your Lord, as the angels tell Ibrahim (AS) in 51:34, and the believers were brought out by Him, as 51:35 says, in the words fa-akhrajna, so We brought out. A reader who takes the story as permission for his own anger has turned it upside down. What the verse asks is what 51:37 says the place was left for: a sign for those who fear the painful punishment, read first about oneself.",
            "bn": "কর্তৃত্ব কোথায় ছিল, আয়াত নিজেই তা দেখিয়ে দেয়। উরসিলনা, আমাদের পাঠানো হয়েছে: ফেরেশতারাও নিজের ইচ্ছায় কিছু করেননি। ৫১:৩৪ আয়াতে ফেরেশতারা ইবরাহীম (আঃ)-কে বলেন, পাথরগুলো চিহ্নিত তোমার রবের কাছে। ৫১:৩৫ আয়াত বলে, মু'মিনদের বের করে এনেছিলেন তিনিই: ফাআখরাজনা, অতঃপর আমি বের করে আনলাম। যে পাঠক এই কাহিনিকে নিজের রাগের অনুমতিপত্র বানায়, সে কাহিনিটাকে উল্টে দিয়েছে। আয়াত পাঠকের কাছে যা চায়, তা ৫১:৩৭ আয়াতে বলা আছে, জায়গাটা কেন রেখে দেওয়া হয়েছিল: যারা কষ্টদায়ক আযাবকে ভয় করে তাদের জন্য নিদর্শন। আর সেই নিদর্শন পড়তে হয় সবার আগে নিজের দিকে তাকিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Read First About Oneself",
          "bn": "আগে নিজেকে পড়া"
        },
        "p": [
          {
            "en": "The verses after this one complete the errand, and each deserves its own reading. 51:33 and 51:34 name the means, stones of clay marked for the transgressors. 51:35 and 51:36 tell of the believers brought out and the single house of Muslims found there. 51:37 says a sign was left in the place. This verse stands at the hinge: the question has been asked, the purpose has been stated in its shortest form, and everything after it unfolds what these six words already held.",
            "bn": "এর পরের আয়াতগুলো কাজটাকে সম্পূর্ণ করে, আর প্রতিটিই আলাদা করে পড়ার মতো। ৫১:৩৩ ও ৫১:৩৪ আয়াত উপায়টা জানায়: মাটির পাথর, সীমালঙ্ঘনকারীদের জন্য চিহ্নিত। ৫১:৩৫ ও ৫১:৩৬ আয়াত বলে মু'মিনদের বের করে আনার কথা, আর সেখানে মুসলিমদের মাত্র একটি ঘর পাওয়ার কথা। ৫১:৩৭ আয়াত বলে, জায়গাটায় একটা নিদর্শন রেখে দেওয়া হয়েছিল। এ আয়াত দাঁড়িয়ে আছে মোড়ের উপর। প্রশ্ন করা হয়ে গেছে, উদ্দেশ্য বলা হয়ে গেছে সবচেয়ে ছোট আকারে। এরপর যা আসে, তা এই ছয়টি শব্দে আগেই ধরা ছিল, শুধু খুলে খুলে বলা।"
          },
          {
            "en": "What, then, does a reader carry away from a verse that names a people only by their crime? Perhaps this. In as-Sa'di's list the indecency comes third. First come associating partners with Allah and denying the messenger sent to them, faults that need no notoriety to take root in a heart. The verse is not a mirror held up to other people's faces. It asks whether a message from my Lord has reached me, and whether I have received it, or turned it away as they did.",
            "bn": "যে আয়াত একটা জাতিকে কেবল তাদের অপরাধ দিয়ে চেনায়, পাঠক তা থেকে কী নিয়ে যাবেন? হয়তো এটুকু। সা'দীর তালিকায় অশ্লীলতা আসে তৃতীয় স্থানে। তার আগে আসে আল্লাহর সঙ্গে শিরক আর নিজেদের কাছে পাঠানো রাসূলকে অস্বীকার। এ দুটো দোষ অন্তরে শিকড় গাড়তে কোনো কুখ্যাতির দরকার হয় না। আয়াতটা অন্যদের মুখের সামনে ধরা আয়না নয়। আয়াত জানতে চায়, আমার রবের কোনো বার্তা কি আমার কাছে পৌঁছেছে? আমি কি তা গ্রহণ করেছি, নাকি তাদের মতো ফিরিয়ে দিয়েছি?"
          }
        ]
      }
    ]
  },
  "51:33": {
    "sections": [
      {
        "h": {
          "en": "Five Words Name the Means",
          "bn": "পাঁচ শব্দে উপায়ের নাম"
        },
        "p": [
          {
            "en": "Li-nursila 'alayhim hijaratan min tin: to send upon them stones of clay. The verse is five words in the Arabic, and it finishes a sentence that the angels began in 51:32. Ibrahim (AS) had asked them what their errand was, and they had said they were sent to a criminal people. This verse gives the purpose, introduced by the li- of so that. The reply now has its two halves: to whom they were sent, and what for.",
            "bn": "লিনুরসিলা আলাইহিম হিজারাতাম মিন তীন: যেন তাদের উপর মাটির পাথর পাঠাই। আরবিতে আয়াতটি পাঁচ শব্দের। ফেরেশতারা ৫১:৩২-এ যে বাক্য শুরু করেছিলেন, এ আয়াত সেটাই শেষ করে। ইবরাহীম (আঃ) জানতে চেয়েছিলেন তাঁরা কী কাজে এসেছেন। তাঁরা বলেছিলেন, এক অপরাধী জাতির কাছে তাঁদের পাঠানো হয়েছে। এবার শুরুর লি দিয়ে আসে উদ্দেশ্য: যেন। জবাবের দুই অংশই এখন পুরো হলো: কাদের কাছে পাঠানো হয়েছে, আর কিসের জন্য।"
          },
          {
            "en": "The people are not named in this verse; the commentators name them from the passage around it. Ma'arif al-Qur'an, reading 51:30 to 51:33 together, says the angels had been sent to the people of Lut (AS) to destroy them, and adds that they would be stoned to death, but not with large stones. Ibn Kathir's abridged English renders the verse as stones of baked clay. What the stones were, and why they are called clay, is where the commentators spend their words.",
            "bn": "এ আয়াতে জাতির নাম নেই। তাফসীরকারেরা আশপাশের আয়াত থেকে নামটা বলে দেন। মাআরিফুল কুরআন ৫১:৩০ থেকে ৫১:৩৩ একসঙ্গে পড়ে বলে, ফেরেশতাদের পাঠানো হয়েছিল লূত (আঃ)-এর কওমকে ধ্বংস করতে। সঙ্গে যোগ করে: পাথর মেরে তাদের শেষ করা হবে, তবে বড় পাথরে নয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ আয়াতের অনুবাদ করে পোড়া মাটির পাথর। পাথরগুলো আসলে কী ছিল, আর কেন সেগুলোকে মাটির বলা হলো, তাফসীরকারদের কথা খরচ হয়েছে মূলত সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain, Stoning, Destruction",
          "bn": "বর্ষণ, পাথর মারা, ধ্বংস"
        },
        "p": [
          {
            "en": "Three commentaries gloss the verb li-nursila, and each picks out a different side of it. At-Tabari reads it as rain: yaqulu, li-numtira 'alayhim min as-sama'i hijaratan min tin, he says, so that We may rain upon them from the sky stones of clay. That is the verb the Qur'an itself uses for the same event in 11:82 and 15:74, amtarna, We rained. On at-Tabari's reading, sending upon them means sending down, from above.",
            "bn": "লিনুরসিলা ক্রিয়াটির ব্যাখ্যা দেয় তিনটি তাফসীর, আর প্রত্যেকে এর আলাদা এক দিক তুলে ধরে। তাবারী একে পড়েন বর্ষণ হিসেবে। তাঁর ভাষায়: লিনুমতিরা আলাইহিম মিনাস সামায়ি হিজারাতাম মিন তীন, যেন আমি আকাশ থেকে তাদের উপর মাটির পাথর বর্ষণ করি। একই ঘটনার জন্য কুরআন নিজেও ১১:৮২ ও ১৫:৭৪-এ এই ক্রিয়াই ব্যবহার করেছে: আমতারনা, আমি বর্ষণ করলাম। তাবারীর পাঠে তাদের উপর পাঠানো মানে উপর থেকে নামিয়ে দেওয়া।"
          },
          {
            "en": "Al-Qurtubi's gloss is four words: ay li-narjumahum biha, that is, so that We may stone them with them. He names the act rather than the direction. The Muyassar names the outcome: li-nuhlikahum bi-hijaratin min tinin mutahajjir, to destroy them with stones of clay turned hard as stone. Rain, stoning and destruction do not compete. One tells where the stones came from, one what they did, and one what came of it, and together they make the angels' five words concrete.",
            "bn": "কুরতুবীর ব্যাখ্যা মাত্র চারটি শব্দের: আই লিনারজুমাহুম বিহা, অর্থাৎ যেন সেগুলো দিয়ে তাদের পাথর মারি। তিনি দিকের কথা না বলে কাজটার নাম বলেন। মুয়াসসার বলে পরিণতির কথা: লিনুহলিকাহুম বিহিজারাতিম মিন তীনিম মুতাহাজ্জির, যেন শক্ত হয়ে পাথর হয়ে যাওয়া মাটির ঢেলা দিয়ে তাদের ধ্বংস করি। বর্ষণ, পাথর মারা আর ধ্বংস, এ তিনের মধ্যে কোনো বিরোধ নেই। একটি বলে পাথর এল কোথা থেকে, একটি বলে পাথর কী করল, আর একটি বলে তার ফল কী দাঁড়াল। তিনটি মিলে ফেরেশতাদের পাঁচ শব্দের ছবিটা স্পষ্ট হয়।"
          },
          {
            "en": "The phrase arsala 'alayhim, he sent upon them, recurs in the Qur'an's accounts of past peoples. In this surah, 51:41 uses it for 'Ad and the barren wind. Surah al-Qamar uses it three times: a furious wind in 54:19, a single shout in 54:31, and in 54:34 a storm of stones upon Lut's people, except the family of Lut. In 105:3 birds are sent upon the army of the elephant. Each time, what is sent is beyond the people's power to stop.",
            "bn": "আরসালা আলাইহিম, তাদের উপর পাঠালেন: অতীত জাতিগুলোর কাহিনিতে কুরআন বার বার এই কথাটা বলে। এই সূরাতেই ৫১:৪১-এ আদ জাতির উপর বন্ধ্যা বাতাস পাঠানোর কথা আছে। সূরা কামার বলে তিনবার: ৫৪:১৯-এ প্রচণ্ড ঝড়ো বাতাস, ৫৪:৩১-এ একটিমাত্র বিকট আওয়াজ, আর ৫৪:৩৪-এ লূতের কওমের উপর পাথুরে ঝড়, লূতের পরিবার বাদে। ১০৫:৩-এ হাতিওয়ালা বাহিনীর উপর পাঠানো হয় পাখির ঝাঁক। প্রতিবার যা পাঠানো হয়, তা ঠেকানোর সাধ্য সেই জাতির থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Clay Turned to Stone",
          "bn": "মাটি থেকে পাথর"
        },
        "p": [
          {
            "en": "Hijaratan min tin, stones of clay, joins two things that seem to pull apart: stone is hard and clay is soft. The Muyassar resolves it in one word, mutahajjir, clay that had become stone. Al-Qurtubi takes the question up where he comments on the stones' description in the next verse, and gives two answers. The first, from Ibn Zayd, is that they were baked the way bricks are baked. That, al-Qurtubi says, is the meaning of hijaratan min sijjil, as he had explained in Surah Hud.",
            "bn": "হিজারাতাম মিন তীন, মাটির পাথর। কথাটায় দুটো জিনিস জোড়া লেগেছে, যারা যেন উল্টো দিকে টানে: পাথর শক্ত, মাটি নরম। মুয়াসসার একটি শব্দেই জট খুলে দেয়: মুতাহাজ্জির, পাথর হয়ে যাওয়া মাটি। কুরতুবী প্রশ্নটা তোলেন পরের আয়াতে পাথরের বিবরণের ব্যাখ্যা করতে গিয়ে, আর দুটি উত্তর দেন। প্রথমটি ইবন যায়দের: ইট যেভাবে পোড়ানো হয়, পাথরগুলোও সেভাবে পোড়ানো ছিল। কুরতুবী বলেন, হিজারাতাম মিন সিজ্জীলের অর্থও এটাই, সূরা হূদে যেমন তিনি ব্যাখ্যা করে এসেছেন।"
          },
          {
            "en": "The second answer al-Qurtubi introduces with qila, it has been said: these are the stones we see, whose origin is clay, made stone by the sun's burning over the passing ages. On the first answer the clay was fired for this purpose; on the second it is ordinary stone that began as clay. Al-Qurtubi records both and does not choose. Ibn Kathir's abridgement speaks of sijjil, baked clay, and Ma'arif al-Qur'an of small pebbles of baked clay.",
            "bn": "দ্বিতীয় উত্তরটি কুরতুবী আনেন কীলা দিয়ে, অর্থাৎ বলা হয়েছে। এগুলো সেই পাথরই, যা আমরা চোখে দেখি, যার গোড়ায় ছিল মাটি। যুগ যুগ ধরে সূর্যের তাপে পুড়ে তা পাথর হয়েছে। প্রথম উত্তরে মাটিটা পোড়ানো হয়েছিল বিশেষ এই কাজের জন্য। দ্বিতীয় উত্তরে এ সাধারণ পাথর, যা একসময় মাটি ছিল। কুরতুবী দুটোই লিখে রাখেন, কোনোটা বেছে নেন না। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ বলে সিজ্জীলের কথা, অর্থাৎ পোড়া মাটি। মাআরিফুল কুরআন বলে পোড়া মাটির ছোট ছোট নুড়ির কথা।"
          },
          {
            "en": "What sijjil itself means is a harder question, and it belongs to the verses where the word stands, 11:82 and 15:74, whose readings take it up. It is not retold here. This verse contributes something simpler. Where those verses use the rare word, this one uses the common one, tin, the clay of the ground. For a listener who did not know what sijjil was, the angels' words to Ibrahim (AS) say plainly what the stones were made of.",
            "bn": "সিজ্জীল শব্দের নিজের অর্থ কী, সে প্রশ্ন আরও কঠিন। সে আলোচনা সেই আয়াতগুলোর, যেখানে শব্দটা আছে: ১১:৮২ ও ১৫:৭৪। ওই আয়াতগুলোর পাঠে বিষয়টা এসেছে, এখানে তার পুনরাবৃত্তি হবে না। এ আয়াত দেয় আরও সহজ একটা জিনিস। ওই আয়াতগুলো যেখানে বিরল শব্দটা ব্যবহার করে, এখানে আছে চেনা শব্দ: তীন, জমির মাটি। সিজ্জীল কী, যে শ্রোতা জানে না, তার জন্যও ইবরাহীম (আঃ)-এর প্রতি ফেরেশতাদের কথা পরিষ্কার জানিয়ে দেয় পাথরগুলো কী দিয়ে তৈরি।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Clay Is Named",
          "bn": "মাটির নাম কেন বলা হলো"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays one more answer, from al-Qushayri, to a question a reader might not think to ask: why say of clay at all? Wa innama qala min tin li-yu'lama annaha laysat hijarata al-ma'i allati hiya al-barad. He said of clay only so that it would be known they were not the stones of water, which is hail. Stones falling from the sky could be taken for a hailstorm. Two words remove that reading before it can form.",
            "bn": "কুরতুবী কুশাইরীর বরাতে আরও একটি উত্তর দেন। প্রশ্নটা পাঠকের মাথায় হয়তো আসতই না: মাটির, এ কথা বলার দরকার কী ছিল? ওয়া ইন্নামা কালা মিন তীন লিইউ'লামা আন্নাহা লাইসাত হিজারাতাল মায়িল লাতী হিয়াল বারাদ। মাটির বলা হয়েছে শুধু এটা বোঝাতে যে এগুলো পানির পাথর নয়, অর্থাৎ শিলা নয়। আকাশ থেকে পাথর পড়ছে, এ কথা শুনলে কেউ শিলাবৃষ্টি ভেবে বসতে পারত। দুটি শব্দ সে ভুল বোঝা দানা বাঁধার আগেই সরিয়ে দেয়।"
          },
          {
            "en": "On that reading these stones were neither weather nor chance, and the next verse says they were marked. The precision is worth noticing. Five words carry the purpose, the target and the material, and one of them, on al-Qushayri's reading, exists to close off a misunderstanding. The Qur'an does not dwell on the event here, but it does not leave it vague either. It says enough to be understood, and then it moves on.",
            "bn": "এই ব্যাখ্যায় এ পাথর আবহাওয়ার খেলা নয়, কাকতালীয়ও নয়। পরের আয়াত তো বলেই দেয় যে সেগুলো চিহ্নিত ছিল। এই নিখুঁত ভাষাটা খেয়াল করার মতো। পাঁচটি শব্দে উদ্দেশ্য, লক্ষ্য আর উপাদান, তিনটিই আছে। কুশাইরীর ব্যাখ্যায় এর একটি শব্দের কাজই হলো একটা ভুল বোঝাবুঝির পথ বন্ধ করা। কুরআন এখানে ঘটনার বিস্তারে যায় না, আবার অস্পষ্টও রাখে না। বোঝার মতো যতটুকু দরকার ততটুকু বলে সামনে এগিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Marked Before They Fell",
          "bn": "পড়ার আগেই চিহ্নিত"
        },
        "p": [
          {
            "en": "The angels' sentence does not end with this verse. It runs into 51:34: musawwamatan 'inda rabbika lil-musrifin, marked with your Lord for the transgressors. Ibn Kathir and as-Sa'di quote the two verses as one unit before commenting, and every commentary read here glosses musawwamah the same way, as mu'allamah, marked: at-Tabari, al-Qurtubi, al-Baghawi, Ibn Kathir and as-Sa'di. The stones of clay in this verse are the stones described in the next, and the description is part of the purpose.",
            "bn": "ফেরেশতাদের বাক্য এ আয়াতে শেষ হয় না, গড়িয়ে যায় ৫১:৩৪-এ: মুসাওয়ামাতান ইনদা রাব্বিকা লিলমুসরিফীন, সীমালঙ্ঘনকারীদের জন্য আপনার রবের কাছে চিহ্নিত। ইবন কাসীর আর সা'দী দুটি আয়াতকে এক সঙ্গে উদ্ধৃত করে তারপর ব্যাখ্যায় যান। এখানে পড়া প্রতিটি তাফসীর মুসাওয়ামাহর একই অর্থ করে: মু'আল্লামাহ, চিহ্ন দেওয়া। তাবারী, কুরতুবী, বাগাভী, ইবন কাসীর, সা'দী সবাই। এ আয়াতের মাটির পাথর আর পরের আয়াতের বর্ণিত পাথর একই। চিহ্নের কথাটাও তাই উদ্দেশ্যেরই অংশ।"
          },
          {
            "en": "What the mark was, they describe differently. At-Tabari carries a report, with his chain, from Ibn Abbas (RA): sealed stones, a white stone with a black spot or a black one with a white spot. Ibn Kathir says each stone bore the name of the one it was for, written with Allah, and as-Sa'di that each carried its owner's mark. Al-Qurtubi lists five views under qila: streaked black and white, or black and red; known as stones of punishment; bearing the name of whoever it would destroy; or marked like seals.",
            "bn": "চিহ্নটা কেমন ছিল, তা তাঁরা বর্ণনা করেন ভিন্ন ভিন্নভাবে। তাবারী নিজের সনদে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন: সিলমোহর দেওয়া পাথর। সাদা পাথরে কালো ফোঁটা, অথবা কালো পাথরে সাদা ফোঁটা। ইবন কাসীর বলেন, প্রতিটি পাথরে লেখা ছিল যার জন্য সেটা, তার নাম, আর তা লেখা ছিল আল্লাহর কাছে। সা'দী বলেন, প্রতিটি পাথরে ছিল তার মালিকের চিহ্ন। কুরতুবী কীলা দিয়ে পাঁচটি মত সাজান: সাদা-কালো ডোরা, অথবা কালো-লাল ডোরা; শাস্তির পাথর বলে চেনা; যাকে ধ্বংস করবে তার নাম লেখা; অথবা সিলমোহরের মতো দাগ।"
          },
          {
            "en": "Al-Qurtubi adds that all of this had passed in his comment on Surah Hud, and does not choose among the views; nor does this article. On lil-musrifin, at-Tabari's report from Ibn Abbas (RA) reads those who overstep the bounds of Allah and disbelieve in Him, from Lut's people. Al-Baghawi reports Ibn Abbas (RA): for the mushrikin, followed by the words, and shirk is the most excessive of sins and the gravest. As-Sa'di says: because they were excessive and overstepped the bound.",
            "bn": "কুরতুবী যোগ করেন, এসবই সূরা হূদের ব্যাখ্যায় আগে এসে গেছে। মতগুলোর কোনোটা তিনি বেছে নেন না, এ লেখাও নেবে না। এবার লিলমুসরিফীন। ইবন আব্বাস (রাঃ) থেকে তাবারীর বর্ণনায় এর অর্থ লূতের কওমের সেইসব লোক, যারা আল্লাহর সীমা লঙ্ঘন করেছে আর তাঁকে অস্বীকার করেছে। বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: মুশরিকদের জন্য। তার পরেই আছে: আর শিরক গুনাহগুলোর মধ্যে সবচেয়ে সীমাছাড়া, সবচেয়ে গুরুতর। সা'দী বলেন: কারণ তারা বাড়াবাড়ি করেছিল, সীমা ছাড়িয়ে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Held With Your Lord",
          "bn": "আপনার রবের কাছে রাখা"
        },
        "p": [
          {
            "en": "'Inda rabbika, with your Lord: the angels do not say the stones were marked by them. Al-Qurtubi glosses the phrase as with Allah, wa qad a'addaha li-rajmi man qada bi-rajmihi, who had prepared them for the stoning of whomever He had decreed it for. In at-Tabari's report from Ibn Abbas (RA) the address is kept personal: that is their marking with your Lord, O Ibrahim. The angels carry the errand, and the decree and the marking stay with Him who sent them.",
            "bn": "ইনদা রাব্বিকা, আপনার রবের কাছে। ফেরেশতারা বলেন না যে পাথরগুলো তাঁরা চিহ্নিত করেছেন। কুরতুবী কথাটার ব্যাখ্যা দেন: আল্লাহর কাছে, ওয়া কাদ আ'আদ্দাহা লিরাজমি মান কাদা বিরাজমিহি। যার উপর পাথর বর্ষণের ফয়সালা তিনি করেছিলেন, তার জন্যই তিনি পাথরগুলো প্রস্তুত রেখেছিলেন। ইবন আব্বাস (রাঃ) থেকে তাবারীর বর্ণনায় সম্বোধনটা ব্যক্তিগতই থাকে: হে ইবরাহীম, আপনার রবের কাছে এটাই সেগুলোর চিহ্ন। ফেরেশতারা শুধু দায়িত্ব বহন করেন। ফয়সালা আর চিহ্ন, দুটোই থাকে যিনি পাঠিয়েছেন তাঁর কাছে।"
          },
          {
            "en": "Ibn Kathir follows his gloss on the names directly with 29:32: Ibrahim (AS) said that Lut was in the town, and the messengers answered that they knew better who was there and would save him and his family, except his wife. Set beside stones that each bore a name, the quotation reads as a statement of aim. The verses that follow here say the same in adh-Dhariyat's own words: in 51:35 and 51:36 the believers were brought out, and only one house of Muslims was found.",
            "bn": "নামের ব্যাখ্যার পরপরই ইবন কাসীর ২৯:৩২ উদ্ধৃত করেন। ইবরাহীম (আঃ) বললেন, জনপদে তো লূত আছেন। দূতেরা জবাব দিলেন, সেখানে কে আছে তা তাঁরা ভালো জানেন। লূত আর তাঁর পরিবারকে তাঁরা বাঁচাবেন, তাঁর স্ত্রী ছাড়া। যে পাথরের প্রতিটিতে একেকটা নাম, তার পাশে রাখলে উদ্ধৃতিটা লক্ষ্য স্থির থাকার কথাই বলে। সূরা যারিয়াতের পরের আয়াতগুলোও নিজের ভাষায় একই কথা বলে: ৫১:৩৫ ও ৫১:৩৬-এ মুমিনদের বের করে আনা হয়, আর সেখানে মুসলিমদের একটিমাত্র ঘর পাওয়া যায়।"
          },
          {
            "en": "Two commentaries carry a further detail. Ma'arif al-Qur'an says some scholars held that if a man ran in any direction, the stone bearing his name pursued him; al-Qurtubi, that the stones followed their travellers and stragglers until none was left to bring the news. Neither gives a chain, so it stands here as their narration. Ma'arif also sees no contradiction with the verses on the land turned over, and suggests, as a probability only, that the stoning came first.",
            "bn": "দুটি তাফসীর আরও একটি খুঁটিনাটি বর্ণনা করে। মাআরিফুল কুরআন বলে, কিছু আলেমের মতে কেউ যেদিকেই দৌড়াত, তার নাম লেখা পাথর তার পিছু নিত। কুরতুবী বলেন, পাথরগুলো তাদের মুসাফির আর দলছুট লোকদেরও পিছু নিয়েছিল, শেষে খবর দেওয়ার মতোও কেউ বাকি থাকেনি। কেউই এর সনদ দেন না, তাই এখানে এটা তাঁদের বর্ণনা হিসেবেই রইল। জনপদ উল্টে দেওয়ার কথা যেসব আয়াতে আছে, মাআরিফ তার সঙ্গে কোনো বিরোধ দেখে না। তার ধারণা, পাথর বর্ষণ আগে হয়েছিল, তবে কথাটা কেবল সম্ভাবনা হিসেবেই বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "No Stone in Our Hands",
          "bn": "আমাদের হাতে কোনো পাথর নেই"
        },
        "p": [
          {
            "en": "None of the commentaries read for this verse and the next attaches a hadith to either, so no hadith is quoted here, and none records an occasion of revelation. The verse is read on its own words, on the sentence it belongs to, and on what the commentators say about those words. Where they narrate more than the verse says, as with the pursuing stones, that is marked as their narration and not the verse's own statement.",
            "bn": "এ আয়াত আর পরের আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই কোনো আয়াতের সঙ্গে হাদিস যুক্ত করেনি। তাই এখানে কোনো হাদিস উদ্ধৃত হচ্ছে না। নাযিলের কোনো উপলক্ষও তারা উল্লেখ করেনি। আয়াতটি পড়া হচ্ছে তার নিজের শব্দে, যে বাক্যের সে অংশ তার ভেতরে, আর সেই শব্দ নিয়ে তাফসীরকারেরা যা বলেছেন তার আলোকে। আয়াতের চেয়ে বেশি কিছু যেখানে তাঁরা বর্ণনা করেছেন, যেমন পিছু নেওয়া পাথর, সেখানে স্পষ্ট বলা হয়েছে যে এটা তাঁদের বর্ণনা, আয়াতের নিজের বক্তব্য নয়।"
          },
          {
            "en": "This verse describes what the text describes: a past people, a punishment sent by Allah through angels, and stones marked with Him. It licenses nothing against any living person or community. It gives no person, crowd or state a warrant to identify anyone today with that people, to harm anyone, or to treat the angels' errand as if it had passed into human hands. The stones were marked 'inda rabbika, with your Lord. No list of names was ever handed to a reader.",
            "bn": "আয়াতটি শুধু তা-ই বর্ণনা করে, যা পাঠ্যে আছে: এক অতীত জাতি, ফেরেশতাদের মাধ্যমে আল্লাহর পাঠানো শাস্তি, আর তাঁর কাছে চিহ্নিত পাথর। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কাউকে সেই জাতির সঙ্গে এক করে দেখা, কারও ক্ষতি করা, কিংবা ফেরেশতাদের দায়িত্ব যেন মানুষের হাতে চলে এসেছে এমন আচরণ করা, এর কোনোটার সনদ এ আয়াত কোনো ব্যক্তি, জনতা বা রাষ্ট্রকে দেয় না। পাথরগুলো চিহ্নিত ছিল ইনদা রাব্বিকা, আপনার রবের কাছে। নামের কোনো তালিকা কোনো পাঠকের হাতে দেওয়া হয়নি।"
          },
          {
            "en": "The passage itself says what the place was left for. In 51:37: wa tarakna fiha ayatan lilladhina yakhafuna al-'adhaba al-alim, and We left in it a sign for those who fear the painful punishment. Ibn Kathir's abridgement calls it a lesson for the believers. The sign is addressed to those who fear, not to those who want someone else punished. A reader who comes away from these verses angry at other people has read them in the wrong direction.",
            "bn": "জায়গাটা কেন রেখে দেওয়া হয়েছিল, পাঠ নিজেই তা বলে দেয়। ৫১:৩৭-এ: ওয়া তারাকনা ফীহা আয়াতাল লিল্লাযীনা ইয়াখাফূনাল আযাবাল আলীম, আর যারা যন্ত্রণাদায়ক শাস্তির ভয় রাখে, তাদের জন্য আমি সেখানে একটা নিদর্শন রেখে দিলাম। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ একে মুমিনদের জন্য শিক্ষা বলে। নিদর্শনটা তাদের জন্য, যারা ভয় করে। যারা অন্যের শাস্তি দেখতে চায়, তাদের জন্য নয়। এ আয়াতগুলো পড়ে যে পাঠক অন্য মানুষের উপর রাগ নিয়ে ওঠে, সে উল্টো দিক থেকে পড়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Clay We Are Made Of",
          "bn": "যে মাটিতে আমাদের গড়া"
        },
        "p": [
          {
            "en": "One observation is this article's own; none of the commentaries read here makes it. Tin is the word the Qur'an uses for where human beings began. He created you from clay, says 6:2. He began the creation of man from clay, says 32:7, and 23:12 speaks of an extract of clay. In 7:12 Iblis refuses to bow because Adam was made from clay and he from fire. The same plain word stands in this verse, and here the clay comes down as stone.",
            "bn": "একটা পর্যবেক্ষণ এই লেখার নিজের। এখানে পড়া কোনো তাফসীর এ কথা বলে না। তীন সেই শব্দ, যা দিয়ে কুরআন মানুষের শুরুর কথা বলে। ৬:২ বলে, তিনিই তোমাদের মাটি থেকে সৃষ্টি করেছেন। ৩২:৭ বলে, তিনি মানুষের সৃষ্টি শুরু করেছেন মাটি থেকে। ২৩:১২ বলে মাটির নির্যাসের কথা। ৭:১২-এ ইবলীস সিজদা করতে অস্বীকার করে, কারণ আদমকে বানানো হয়েছে মাটি থেকে আর তাকে আগুন থেকে। এ আয়াতেও সেই সাদামাটা শব্দটাই আছে। এখানে সেই মাটি নেমে আসছে পাথর হয়ে।"
          },
          {
            "en": "A reader can hold that without forcing it. In 38:71 to 38:73 a being of clay is breathed into and the angels bow to it; the material that carried that honour could also carry a sentence. The difference was never the clay. As-Sa'di gives the reason the stones were marked: because they were excessive and overstepped the bound. The same clay can be a beginning or an ending, and what decides it is what a person does while there is still time.",
            "bn": "কথাটাকে জোর করে টেনে লম্বা না করেও মনে রাখা যায়। ৩৮:৭১ থেকে ৩৮:৭৩-এ মাটির তৈরি সৃষ্টির ভেতর রূহ ফুঁকে দেওয়া হয়, আর ফেরেশতারা তাকে সিজদা করেন। যে মাটি সেই সম্মান বহন করেছিল, সেই মাটিই শাস্তির বাহনও হতে পারে। পার্থক্যটা কখনো মাটিতে ছিল না। পাথরগুলো কেন চিহ্নিত ছিল, সা'দী তার কারণ বলেন: তারা বাড়াবাড়ি করেছিল, সীমা ছাড়িয়ে গিয়েছিল। একই মাটি শুরুও হতে পারে, শেষও হতে পারে। কোনটা হবে, তা ঠিক হয় সময় থাকতে মানুষ কী করে তা দিয়ে।"
          },
          {
            "en": "So the questions turn inward. The stones were marked before they fell; do I live as though Allah knows my deeds before they are weighed? What warning have I heard so often that I no longer hear it? When I read of a punishment, do I ask first what it says to me? And when I remember what I am made of, am I humbled by it? The verse is five words long. The answer to it is a life.",
            "bn": "তাই প্রশ্নগুলো ঘুরে আসে নিজের দিকে। পাথরগুলো পড়ার আগেই চিহ্নিত ছিল। আমি কি এমনভাবে বাঁচি যেন আমার আমল ওজন হওয়ার আগেই আল্লাহ জানেন? কোন সতর্কবাণী এত বার শুনেছি যে এখন আর শুনতেই পাই না? কোনো শাস্তির কথা পড়লে আমি কি আগে জিজ্ঞেস করি, এটা আমাকে কী বলছে? আর আমি কী দিয়ে তৈরি, তা মনে পড়লে কি বিনয়ী হই? আয়াতটি মাত্র পাঁচ শব্দের। এর জবাব দিতে লাগে একটা গোটা জীবন।"
          }
        ]
      }
    ]
  },
  "51:35": {
    "sections": [
      {
        "h": {
          "en": "Brought Out Before the End",
          "bn": "শেষের আগেই বের করে আনা"
        },
        "p": [
          {
            "en": "Fa-akhrajna man kana fiha min al-mu'minin: So We brought out whoever was in it of the believers. The verse is six words long. It comes straight after the messengers have told Ibrahim (AS) their errand in 51:32 to 51:34, and adh-Dhariyat does not narrate their arrival at the house of Lut (AS), the welcome he gave them or the night itself. It passes from the errand to its outcome in a single step, and the first outcome it reports is not the punishment but a rescue.",
            "bn": "ফা-আখরাজনা মান কানা ফীহা মিনাল মু'মিনীন: সেখানে মু'মিনদের যারা ছিল, আমি তাদের বের করে আনলাম। আয়াতটি মাত্র ছয়টি শব্দের। ৫১:৩২ থেকে ৫১:৩৪ আয়াতে ফেরেশতারা ইবরাহীম (আঃ)-কে তাদের কাজের কথা জানিয়েছেন, তার ঠিক পরেই এ আয়াত। লূত (আঃ)-এর ঘরে তাদের পৌঁছানো, তাঁর আপ্যায়ন, সেই রাত, এসবের কোনো বর্ণনা সূরা যারিয়াতে নেই। কাজের ঘোষণা থেকে সূরা এক লাফে চলে যায় তার পরিণতিতে। আর পরিণতির প্রথম যে খবর সে দেয়, তা শাস্তির নয়, উদ্ধারের।"
          },
          {
            "en": "The speaker is Allah: akhrajna, We brought out. Up to 51:34 the words were the messengers' own, reporting what they had been sent to do. Here the narration passes to Him, and the act of bringing out is claimed in His own voice. The particle fa ties the verse to what came before, so the rescue reads as the next thing in the sequence the angels had described. The verse does not say how many were brought out, or give a single name. It identifies them by one quality only, their faith.",
            "bn": "এখানে কথা বলছেন আল্লাহ নিজে: আখরাজনা, আমি বের করে আনলাম। ৫১:৩৪ পর্যন্ত কথাগুলো ছিল ফেরেশতাদের, তারা জানাচ্ছিলেন কী করতে তাদের পাঠানো হয়েছে। এ আয়াতে বর্ণনার ভার চলে যায় তাঁর কাছে, আর বের করে আনার কাজটা তিনি নিজের বলে ঘোষণা করেন। শুরুর ফা অব্যয়টি আয়াতকে আগের কথার সঙ্গে জুড়ে দেয়। তাই ফেরেশতারা যে ধারাবাহিকতার কথা বলেছিলেন, উদ্ধার আসে তারই পরের ধাপ হয়ে। কতজনকে বের করা হলো, আয়াত তা বলে না, একটি নামও নেয় না। তাদের চেনায় শুধু একটিমাত্র গুণ দিয়ে: তাদের ঈমান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Town the Surah Never Names",
          "bn": "যে জনপদের নাম সূরায় নেই"
        },
        "p": [
          {
            "en": "Fiha, in it: in what? At-Tabari answers that it is the town of Sodom, the town of Lut's people. His gloss runs: so We brought out whoever was in the town of Sodom, the town of the people of Lut, of the people of faith in Allah. He then remarks on the pronoun itself. The town is alluded to in the words man kana fiha, he says, although it had not been mentioned before. In this surah the messengers spoke in 51:32 of a people, qawm, and never of a place.",
            "bn": "ফীহা, অর্থাৎ তাতে। কিসে? তাবারীর জবাব: সাদূম জনপদে, লূত (আঃ)-এর কওমের জনপদে। তাঁর ব্যাখ্যার ভাষা এ রকম: সাদূম জনপদে, অর্থাৎ লূতের কওমের জনপদে আল্লাহর প্রতি ঈমানদারদের যারা ছিল, আমি তাদের বের করে আনলাম। তারপর তিনি সর্বনামটির দিকে নজর দেন। তাঁর কথায়, মান কানা ফীহা বলে জনপদের দিকে ইঙ্গিত করা হয়েছে, অথচ এর আগে জনপদের কোনো উল্লেখই আসেনি। সত্যিই, এ সূরায় ৫১:৩২ আয়াতে ফেরেশতারা বলেছিলেন এক কওমের কথা, কোনো জায়গার কথা নয়।"
          },
          {
            "en": "The other commentators fill the gap in slightly different ways. The Muyassar keeps to the singular and names no city: whoever was in the town of Lut's people, of the people of faith. Al-Baghawi reads the pronoun as plural in sense: in the towns, qura, of Lut's people. The English translation used here follows the plural with its bracket, them, that is the cities. Neither commentator argues against the other, and the verse leaves the place unnamed, so both glosses stand side by side.",
            "bn": "অন্য তাফসীরকারেরা ফাঁকটা ভরেন একটু ভিন্নভাবে। মুয়াসসার একবচনেই থাকে, কোনো শহরের নাম নেয় না: লূতের কওমের জনপদে ঈমানদারদের যারা ছিল। বাগাভী সর্বনামটিকে অর্থের দিক থেকে বহুবচন ধরেন: লূতের কওমের জনপদগুলোতে, কুরা। এখানে ব্যবহৃত ইংরেজি অনুবাদও বন্ধনীতে বহুবচন নিয়েছে, অর্থাৎ শহরগুলো। দুজনের কেউ অন্যজনের মত খণ্ডন করেন না। আয়াতও জায়গার নাম বলে না। তাই দুটি ব্যাখ্যাই পাশাপাশি থাকে।"
          },
          {
            "en": "Al-Qurtubi takes the pronoun another way again. In his gloss the believers were brought out from among a people rather than from a place: when We willed the destruction of Lut's people, We brought out whoever of the believers was among his people. Town, towns or community, the reference is the same in substance, the home of those named in 51:32. The word fiha returns in 51:36 and 51:37, and those verses, with what they say was found and left there, belong to their own reading.",
            "bn": "কুরতুবী সর্বনামটি ধরেন আরেকভাবে। তাঁর ব্যাখ্যায় মু'মিনদের বের করা হয়েছে কোনো জায়গা থেকে নয়, এক কওমের ভেতর থেকে: লূতের কওমকে যখন আমি ধ্বংস করতে চাইলাম, তখন তাঁর কওমের মধ্যে মু'মিনদের যারা ছিল, তাদের বের করে আনলাম। জনপদ, জনপদগুলো কিংবা কওম, যে নামেই ডাকা হোক, ইঙ্গিত একই দিকে: ৫১:৩২ আয়াতে যাদের কথা এসেছে, তাদের বসতি। ফীহা শব্দটি আবার এসেছে ৫১:৩৬ ও ৫১:৩৭ আয়াতে। সেখানে কী পাওয়া গেল আর কী রেখে দেওয়া হলো, সে আলোচনা ওই আয়াতগুলোর নিজস্ব পাঠের জন্য তোলা থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Daughters or a Household",
          "bn": "দুই মেয়ে, নাকি গোটা পরিবার"
        },
        "p": [
          {
            "en": "Who, then, were the believers brought out? Here the commentators fetched for this verse give two answers. At-Tabari, having named the town, names the people too, in a short clause: wa-hum Lutun wa-bnatahu, and they are Lut and his two daughters. His gloss counts three persons and no more. He gives no further comment on the number in this place, and he does not set it against any other view; he simply states it as the meaning of whoever was in it of the believers.",
            "bn": "তাহলে বের করে আনা সেই মু'মিনরা কারা? এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, সেগুলো এখানে দুই রকম জবাব দেয়। জনপদের নাম বলার পর তাবারী মানুষগুলোর নামও বলেন ছোট্ট এক বাক্যে: ওয়া হুম লূতুন ওয়াবনাতাহু, তারা হলেন লূত আর তাঁর দুই মেয়ে। তাঁর হিসাবে মোট তিনজন, এর বেশি নয়। সংখ্যা নিয়ে তিনি এখানে আর কিছু বলেন না, অন্য কোনো মতের সঙ্গে তুলনাও করেন না। সেখানে মু'মিনদের যারা ছিল, কথাটির অর্থ হিসেবেই তিনি এটা জানিয়ে দেন।"
          },
          {
            "en": "Ibn Kathir words it differently. In his Arabic: wa-hum Lutun wa-ahlu baytihi illa imra'atahu, and they are Lut and the people of his house, except his wife; his abridged English has Lut and his family, except his wife. As-Sa'di, commenting on this verse and 51:36 together, writes that they are the house of Lut (AS), except his wife, for she was among those destroyed. Both speak of a household and its exception, and neither gives a count.",
            "bn": "ইবন কাসীরের ভাষা অন্য রকম। তাঁর আরবিতে: ওয়া হুম লূতুন ওয়া আহলু বাইতিহি ইল্লা ইমরাআতাহু, তারা হলেন লূত আর তাঁর ঘরের লোকজন, তাঁর স্ত্রী ছাড়া। সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা: লূত ও তাঁর পরিবার, স্ত্রী বাদে। সা'দী এ আয়াত আর ৫১:৩৬ একসঙ্গে ব্যাখ্যা করে লেখেন, তারা লূত (আঃ)-এর ঘরের লোক, তাঁর স্ত্রী ছাড়া, কেননা সে ছিল ধ্বংসপ্রাপ্তদের দলে। দুজনেই বলেন একটি পরিবার আর তার ব্যতিক্রমের কথা, কেউ সংখ্যা বলেন না।"
          },
          {
            "en": "The Muyassar, al-Baghawi and al-Qurtubi name nobody at all; for them the verse speaks of the people of faith, the believers, and they leave it there. So the sources hold a genuine difference: at-Tabari's Lut and his two daughters, and the household wording of Ibn Kathir and as-Sa'di. This page settles neither. The verse gives no number, and the fetched texts say nothing more about Lut's wife than the exception itself, so nothing more is said about her here.",
            "bn": "মুয়াসসার, বাগাভী আর কুরতুবী কারও নাম বলেন না। তাঁদের কাছে আয়াতের কথা ঈমানদারদের নিয়ে, মু'মিনদের নিয়ে, ব্যস এটুকুই। তাহলে উৎসগুলোতে সত্যিকারের একটা মতভেদ থাকল। তাবারীর মতে লূত আর তাঁর দুই মেয়ে, আর ইবন কাসীর ও সা'দীর ভাষায় ঘরের লোকজন। এ লেখা কোনোটির পক্ষে রায় দেয় না। আয়াত কোনো সংখ্যা বলে না। আর লূত (আঃ)-এর স্ত্রী সম্পর্কে দেখা তাফসীরগুলো ব্যতিক্রমের কথাটুকুর বাইরে কিছু বলে না, তাই এখানেও তার সম্পর্কে আর কিছু যোগ করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Better Knowing Who Was There",
          "bn": "কে ছিল, তা ভালো জানা ছিল"
        },
        "p": [
          {
            "en": "Ibn Kathir's abridged commentary on this passage sets another verse beside it. In 29:32 Ibrahim (AS) says to the messengers inna fiha Lutan, indeed Lut is in it, and they answer nahnu a'lamu bi-man fiha: we know better who is in it; we will surely save him and his family, except his wife. Ibn Kathir then writes, and He said here, and quotes 51:35. The two verses share their key words: man fiha there, whoever is in it, and man kana fiha here, whoever was in it.",
            "bn": "এ অংশের সংক্ষিপ্ত ইংরেজি তাফসীরে ইবন কাসীর এ আয়াতের পাশে আরেকটি আয়াত রাখেন। ২৯:৩২ আয়াতে ইবরাহীম (আঃ) ফেরেশতাদের বলেন, ইন্না ফীহা লূতান, সেখানে তো লূত আছেন। তারা জবাব দেন, নাহনু আ'লামু বিমান ফীহা: সেখানে কে আছে, আমরা ভালো করেই জানি। আমরা অবশ্যই তাঁকে আর তাঁর পরিবারকে রক্ষা করব, তাঁর স্ত্রী ছাড়া। এরপর ইবন কাসীর লেখেন, আর এখানে তিনি বলেছেন, এবং ৫১:৩৫ উদ্ধৃত করেন। দুই আয়াতের মূল শব্দও এক। ওখানে মান ফীহা, যে সেখানে আছে। এখানে মান কানা ফীহা, যে সেখানে ছিল।"
          },
          {
            "en": "Read together, the earlier verse holds the assurance and this one records it kept. Before the night, the messengers told Ibrahim (AS) that those in the town were known; after it, Allah says that those of faith in it were brought out. Surat al-'Ankabut tells the same assurance reaching Lut (AS) himself: in 29:33 the messengers say to him, do not fear and do not grieve; we will save you and your family, except your wife. Both prophets heard it before anything fell.",
            "bn": "দুটি আয়াত একসঙ্গে পড়লে দেখা যায়, আগেরটিতে আশ্বাস, আর এটিতে সেই আশ্বাস পূরণের খবর। রাত নামার আগে ফেরেশতারা ইবরাহীম (আঃ)-কে জানিয়েছিলেন, জনপদে কারা আছে তা জানা আছে। রাত পেরোনোর পর আল্লাহ জানাচ্ছেন, সেখানকার ঈমানদারদের বের করে আনা হয়েছে। সূরা আনকাবূত বলে, একই আশ্বাস লূত (আঃ)-এর কাছেও পৌঁছেছিল। ২৯:৩৩ আয়াতে ফেরেশতারা তাঁকে বলেন: ভয় পাবেন না, দুঃখও করবেন না। আমরা আপনাকে আর আপনার পরিবারকে রক্ষা করব, আপনার স্ত্রী ছাড়া। কিছু ভেঙে পড়ার আগেই দুই নবী এ কথা শুনেছিলেন।"
          },
          {
            "en": "Ibn Kathir opens the same passage with 11:74 to 11:76: when the fear had left Ibrahim (AS) and the glad tidings had reached him, he began to plead with Us concerning the people of Lut. In the middle of that account the Qur'an gives its own description of him, in 11:75: forbearing, grieving and returning to Allah. The reply came that the command of his Lord had arrived. The plea was answered with a decree, and the decree, as this verse shows, came with a rescue inside it.",
            "bn": "ইবন কাসীর এ অংশের আলোচনা শুরু করেন ১১:৭৪ থেকে ১১:৭৬ আয়াত দিয়ে। ইবরাহীম (আঃ)-এর ভয় যখন কেটে গেল আর সুসংবাদ তাঁর কাছে পৌঁছাল, তিনি লূতের কওমের ব্যাপারে আমার কাছে আবেদন করতে লাগলেন। সেই বর্ণনার মাঝখানেই ১১:৭৫ আয়াতে কুরআন নিজে তাঁর পরিচয় দেয়: তিনি সহনশীল, কোমলহৃদয়, বারবার আল্লাহর দিকে ফেরেন। জবাব এল, তাঁর রবের হুকুম এসে গেছে। আবেদনের উত্তরে এল ফয়সালা। আর এ আয়াত দেখায়, সেই ফয়সালার ভেতরেই ছিল উদ্ধারের ব্যবস্থা।"
          }
        ]
      },
      {
        "h": {
          "en": "Out in a Part of Night",
          "bn": "রাতের এক প্রহরে বেরিয়ে পড়া"
        },
        "p": [
          {
            "en": "How the bringing out happened, adh-Dhariyat does not say, and two commentators point to where the Qur'an does. Al-Qurtubi explains the verse this way: when We willed the destruction of Lut's people, We brought out whoever of the believers was among his people, so that the believers would not perish, li-alla yahlika al-mu'minun; and that, he adds, is His saying fa-asri bi-ahlika, so travel with your family by night, in 11:81. The rescue, in his reading, was the purpose of the bringing out.",
            "bn": "বের করে আনা কীভাবে ঘটেছিল, সূরা যারিয়াত তা বলে না। কুরআনের কোথায় তা আছে, দুজন তাফসীরকার সেদিকে ইশারা করেন। কুরতুবী আয়াতটির ব্যাখ্যা দেন এভাবে: লূতের কওমকে যখন আমি ধ্বংস করতে চাইলাম, তখন তাঁর কওমের মু'মিনদের বের করে আনলাম, যাতে মু'মিনরা ধ্বংস না হয়, লিআল্লা ইয়াহলিকাল মু'মিনূন। তিনি যোগ করেন, এটাই আল্লাহর সেই বাণী: ফাআসরি বিআহলিকা, তোমার পরিবার নিয়ে রাতে বেরিয়ে পড়ো (১১:৮১)। তাঁর পাঠে বের করে আনার উদ্দেশ্যই ছিল মু'মিনদের বাঁচানো।"
          },
          {
            "en": "Al-Baghawi joins the verse to the same command and quotes it a little further: fa-asri bi-ahlika bi-qit'in min al-layl, so travel with your family in a portion of the night. In 11:81 the messengers first reassure Lut (AS) that his people will never reach him, and they name the morning as the appointed time. Al-Hijr gives the same order in 15:65 and adds: follow behind them, and continue on to where you are commanded. Al-Qamar, in 54:34, says the family of Lut were saved bi-sahar, before dawn.",
            "bn": "বাগাভীও আয়াতটিকে একই আদেশের সঙ্গে জোড়েন, আর আদেশটা আরেকটু বেশি উদ্ধৃত করেন: ফাআসরি বিআহলিকা বিকিত'ইম মিনাল লাইল, তোমার পরিবার নিয়ে রাতের একাংশে বেরিয়ে পড়ো। ১১:৮১ আয়াতে ফেরেশতারা প্রথমে লূত (আঃ)-কে আশ্বস্ত করেন যে তাঁর কওমের লোকেরা কখনো তাঁর নাগাল পাবে না। তারা নির্ধারিত সময় হিসেবে সকালের কথাও বলেন। সূরা হিজর ১৫:৬৫ আয়াতে একই আদেশ দেয়, সঙ্গে জুড়ে দেয়: তুমি তাদের পেছনে পেছনে চলো, আর যেখানে যেতে বলা হয়েছে সেখানে চলে যাও। সূরা কামার ৫৪:৩৪ আয়াতে বলে, লূতের পরিবারকে উদ্ধার করা হয়েছিল বিসাহার, ভোর হওয়ার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Saved Elsewhere, Brought Out Here",
          "bn": "অন্যত্র রক্ষা, এখানে বের করা"
        },
        "p": [
          {
            "en": "The Qur'an tells this rescue in several surahs, and the wording elsewhere is fairly constant. Fa-anjaynahu wa-ahlahu illa imra'atahu: so We saved him and his family, except for his wife, in 7:83 and again in 27:57. Fa-najjaynahu wa-ahlahu ajma'in, illa 'ajuzan fi al-ghabirin: so We saved him and his family, all, except an old woman among those who remained behind, in 26:170 and 26:171, with near identical words in 37:134 and 37:135. Those verses name a man and his family.",
            "bn": "কুরআন এ উদ্ধারের কথা বলেছে একাধিক সূরায়, আর অন্য জায়গাগুলোতে ভাষা প্রায় একই রকম। ফাআনজাইনাহু ওয়া আহলাহু ইল্লা ইমরাআতাহু: আমি তাঁকে আর তাঁর পরিবারকে রক্ষা করলাম, তাঁর স্ত্রী ছাড়া। এ কথা আছে ৭:৮৩ আয়াতে, আবার ২৭:৫৭ আয়াতে। ফানাজ্জাইনাহু ওয়া আহলাহু আজমাঈন, ইল্লা আজূযান ফিল গাবিরীন: আমি তাঁকে আর তাঁর পরিবারের সবাইকে রক্ষা করলাম, এক বৃদ্ধা ছাড়া, যে পেছনে থেকে যাওয়াদের দলে ছিল। এটা ২৬:১৭০ ও ২৬:১৭১ আয়াতে, আর প্রায় হুবহু একই কথা ৩৭:১৩৪ ও ৩৭:১৩৫ আয়াতে। ওই আয়াতগুলো একজন মানুষ আর তাঁর পরিবারের নাম নেয়।"
          },
          {
            "en": "This verse names neither. It speaks of whoever was there and believed, and its verb is akhraja, to bring out, where those verses use the verbs of saving. The commentaries fetched for this verse do not remark on the change, so this page draws no doctrine from it. Nor do they discuss why the next verse, 51:36, speaks of Muslims where this verse speaks of believers, and no argument is built on that here. On the surface the point is simple: in adh-Dhariyat the rescued are described by their faith.",
            "bn": "এ আয়াত কারও নাম নেয় না। এখানে কথা হলো সেখানে যারা ছিল আর ঈমান এনেছিল তাদের নিয়ে। আর এর ক্রিয়া আখরাজা, বের করে আনা, যেখানে ওই আয়াতগুলোতে আছে রক্ষা করার ক্রিয়া। এ আয়াতের জন্য দেখা তাফসীরগুলো এই পার্থক্য নিয়ে কিছু বলে না, তাই এ লেখাও এ থেকে কোনো মতবাদ দাঁড় করায় না। পরের আয়াত ৫১:৩৬ কেন মু'মিনের বদলে মুসলিম শব্দ বলে, সে আলোচনাও ওগুলোতে নেই, তাই এখানে সে নিয়েও কোনো যুক্তি গড়া হলো না। ওপরে যা দেখা যায় তা সরল: সূরা যারিয়াতে উদ্ধারপ্রাপ্তদের পরিচয় তাদের ঈমান দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Ruin Does Not Permit",
          "bn": "এ ধ্বংস যার অনুমতি দেয় না"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none is offered here. They add no detail of the night beyond the verses already cited, and this page adds none either: no account of the road, no description of what the believers saw behind them, and nothing about Lut's wife beyond the exception the Qur'an itself states. The stones and their marking belong to the verses before, which have their own pages; this verse is about those who were not under them.",
            "bn": "এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, এখানেও কোনো হাদীস আনা হলো না। আগে উল্লেখ করা আয়াতগুলোর বাইরে সেই রাতের কোনো খুঁটিনাটি তারা দেয় না, এ লেখাও দেয় না। পথের কোনো বিবরণ নেই, মু'মিনরা পেছনে কী দেখলেন তার বর্ণনা নেই। লূত (আঃ)-এর স্ত্রী সম্পর্কে কুরআন নিজে যে ব্যতিক্রমের কথা বলেছে, তার বাইরেও কিছু নেই। পাথর আর তার চিহ্নের কথা আগের আয়াতগুলোর, সেগুলোর আলাদা পাতা আছে। এ আয়াত তাদের নিয়ে, যারা সেই পাথরের নিচে ছিলেন না।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: the people of Lut, the town or towns they lived in, and, in the other surahs cited, a woman of Lut's own house who was not among those brought out. It licenses nothing against any living person or community. No group today is to be identified with Lut's people, and no woman today with his wife. The bringing out and the ruin were Allah's own acts in a past account, not a task for anyone's hands now.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: লূত (আঃ)-এর কওম, তারা যে জনপদ বা জনপদগুলোতে থাকত, আর উল্লেখ করা অন্য সূরাগুলোতে লূতের নিজের ঘরের এক নারী, যাকে বের করে আনাদের মধ্যে রাখা হয়নি। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো দলকে লূতের কওমের সঙ্গে মেলানো চলে না, কোনো নারীকে তাঁর স্ত্রীর সঙ্গেও নয়। বের করে আনা আর ধ্বংস, দুটোই ছিল অতীতের এক ঘটনায় আল্লাহর নিজের কাজ, আজ কারও হাতে তুলে নেওয়ার দায়িত্ব নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted on That Night",
          "bn": "সেই রাতে গোনায় ধরা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the reason in a short clause: so that the believers would not perish. In a place where a decree was about to fall, those who believed were known, and they were brought out before it fell. The verse does not say they were many or strong. At-Tabari counts three; Ibn Kathir and as-Sa'di speak of a single household. Whichever reading is taken, their small number did not hide them, and the messengers' words in 29:32, we know better who is in it, held true.",
            "bn": "কুরতুবী কারণটা বলেন ছোট্ট এক বাক্যাংশে: যাতে মু'মিনরা ধ্বংস না হয়। যে জায়গায় ফয়সালা নেমে আসার মুখে, সেখানে ঈমানদাররা চেনা ছিলেন, আর ফয়সালা নামার আগেই তাদের বের করে আনা হয়। আয়াত বলে না যে তারা সংখ্যায় বেশি বা শক্তিতে বড় ছিলেন। তাবারী গোনেন তিনজন, ইবন কাসীর আর সা'দী বলেন একটিমাত্র পরিবারের কথা। যে পাঠই নেওয়া হোক, তাদের অল্পসংখ্যা তাদের আড়াল করেনি। ২৯:৩২ আয়াতে ফেরেশতাদের কথা, সেখানে কে আছে আমরা ভালো জানি, সত্য প্রমাণিত হয়েছে।"
          },
          {
            "en": "The question this verse turns towards the reader is not who in our world resembles the people of Lut. It is a quieter question: if faith were the only thing counted on such a night, would mine be counted? The verse does not list wealth, lineage, numbers or standing among those brought out. It names al-mu'minin, and leaves the reader to ask what that word would find in him. That question is asked of oneself, and it has no answer to give about anybody else.",
            "bn": "এ আয়াত পাঠকের দিকে যে প্রশ্ন ঘুরিয়ে দেয়, তা এই নয় যে আমাদের জগতে কারা লূতের কওমের মতো। প্রশ্নটা আরও নিচু স্বরের: সে রকম রাতে যদি শুধু ঈমানই গোনা হতো, আমারটা কি গোনায় আসত? বের করে আনাদের তালিকায় আয়াত সম্পদ, বংশ, সংখ্যা বা মর্যাদার কথা বলে না। বলে আল-মু'মিনীন, আর পাঠককে ভাবতে দেয়, এ শব্দ তার ভেতরে কী খুঁজে পাবে। এ প্রশ্ন নিজেকে করার জন্য। অন্য কারও সম্পর্কে এর কোনো জবাব নেই।"
          },
          {
            "en": "Adh-Dhariyat then says that a sign was left in that place for those who fear the painful punishment, in 51:37, and moves on at once to Musa (AS) and Pharaoh in 51:38. The reader is placed among those who fear, not among those who pass judgement. Ibrahim (AS) was told that those in the town were known; Lut (AS) was told not to fear, and to travel with his family by night. The comfort both were given is the comfort this verse still holds: no believer is lost in a crowd that Allah sees.",
            "bn": "এরপর সূরা যারিয়াত ৫১:৩৭ আয়াতে জানায়, যারা যন্ত্রণাদায়ক আযাবকে ভয় করে, তাদের জন্য সেখানে একটি নিদর্শন রেখে দেওয়া হয়েছে। তারপরই ৫১:৩৮ আয়াতে চলে যায় মূসা (আঃ) আর ফেরাউনের কথায়। পাঠকের জায়গা তাই যারা ভয় করে তাদের মধ্যে, যারা বিচার করে বেড়ায় তাদের মধ্যে নয়। ইবরাহীম (আঃ)-কে জানানো হয়েছিল, জনপদে কারা আছে তা জানা আছে। লূত (আঃ)-কে বলা হয়েছিল ভয় না পেতে, আর পরিবার নিয়ে রাতে বেরিয়ে পড়তে। দুজন যে সান্ত্বনা পেয়েছিলেন, এ আয়াত আজও সেই সান্ত্বনা ধরে রেখেছে: আল্লাহ যে ভিড় দেখেন, তার মধ্যে কোনো মু'মিন হারিয়ে যায় না।"
          }
        ]
      }
    ]
  },
  "51:38": {
    "sections": [
      {
        "h": {
          "en": "Eight Words About Musa",
          "bn": "মূসাকে নিয়ে আটটি শব্দ"
        },
        "p": [
          {
            "en": "Wa fi Musa idh arsalnahu ila Fir'awna bi-sultanin mubin: and in Musa, when We sent him to Pharaoh with clear authority. In the Arabic it is eight words. It comes straight after the account of Lut's people, which closed at 51:37 with the words and We left therein a sign for those who fear the painful punishment. Ma'arif al-Qur'an marks the turn: after the mention of the people of Lut (AS), Musa (AS), Pharaoh and others are taken up briefly, and these stories, it notes, were told many times before.",
            "bn": "ওয়া ফী মূসা ইয আরসালনাহু ইলা ফিরআউনা বিসুলতানিম মুবীন: আর মূসার মধ্যেও, যখন আমি তাকে স্পষ্ট প্রমাণসহ ফেরাউনের কাছে পাঠালাম। আরবিতে আটটি শব্দ। এর ঠিক আগে লূত (আঃ)-এর কওমের বিবরণ শেষ হয়েছে ৫১:৩৭ আয়াতে, এই কথায়: আর আমি সেখানে একটা নিদর্শন রেখে দিলাম তাদের জন্য, যারা যন্ত্রণাদায়ক আযাবকে ভয় করে। মাআরিফুল কুরআন মোড়টা চিনিয়ে দেয়। লূত (আঃ)-এর কওমের পর সংক্ষেপে আসে মূসা (আঃ), ফেরাউন ও অন্যদের কথা। সেই সঙ্গে মনে করিয়ে দেয়, এ কাহিনিগুলো আগেও বহুবার বলা হয়েছে।"
          },
          {
            "en": "Ibn Kathir's abridged English gives the whole passage, from this verse to 51:46, one heading: Lessons from the Destruction of Fir'awn, 'Ad, Thamud, and the People of Nuh. It closes the passage by saying these stories were told in detail in his commentary on several other surahs. So the surah does not retell Musa's story here. It points to it, the way one points to a landmark everyone already knows, and sets it in a row of such landmarks.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই আয়াত থেকে ৫১:৪৬ পর্যন্ত পুরো অংশটিকে একটা শিরোনামের নিচে রাখে: ফেরাউন, আদ, সামূদ ও নূহের কওমের ধ্বংস থেকে শিক্ষা। অংশের শেষে বলা হয়, এসব কাহিনি আরও কয়েকটি সূরার তাফসীরে বিস্তারিত এসেছে। তাই সূরাটি এখানে মূসার কাহিনি নতুন করে শোনায় না। সবার চেনা কোনো নিশানার দিকে মানুষ যেমন আঙুল তোলে, এ আয়াতও তেমনি কাহিনিটার দিকে ইশারা করে। তারপর এমন আরও কিছু নিশানার সারিতে তাকে বসিয়ে দেয়।"
          },
          {
            "en": "The English rendering printed with the verse adds was a sign in square brackets, because the Arabic has no noun and no verb of its own here: only and in Musa, then a clause beginning with when. Something has to be carried over from earlier in the surah, and the commentators differ over where it comes from. That difference is the subject of the next section, and it shapes how the whole verse is heard.",
            "bn": "আয়াতের সঙ্গে ছাপা অনুবাদে বন্ধনীর ভেতরে যোগ করা হয়েছে, (নিদর্শন আছে)। কারণ আরবিতে এখানে আয়াতের নিজের কোনো বিশেষ্য বা ক্রিয়া নেই। আছে শুধু 'আর মূসার মধ্যে', তারপর 'যখন' দিয়ে শুরু হওয়া একটা বাক্যাংশ। তাই সূরার আগের কোনো জায়গা থেকে কিছু একটা টেনে আনতে হয়। কোথা থেকে আনতে হবে, তা নিয়ে তাফসীরকারদের মত আলাদা। পরের অংশ সেই মতভেদ নিয়ে। গোটা আয়াত কীভাবে শোনা হবে, তা অনেকটাই এর উপর নির্ভর করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Joined Back to Which Verse",
          "bn": "কোন আয়াতের সঙ্গে জোড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi's own gloss joins the phrase to the verb of 51:37: that is, and We left also in the story of Musa a sign. Al-Baghawi gives the same construction as his main reading, with a change of wording: and We left in the sending of Musa a sign and a lesson. On this reading the sign left at the end of Lut's story and the mission to Pharaoh stand side by side, two signs left behind for the same readers, those who fear the painful punishment.",
            "bn": "কুরতুবীর নিজের ব্যাখ্যায় শব্দগুচ্ছটি জুড়ে যায় ৫১:৩৭ আয়াতের ক্রিয়ার সঙ্গে। অর্থ দাঁড়ায়: আর মূসার কাহিনিতেও আমি একটা নিদর্শন রেখে দিলাম। বাগাভীও মূল ব্যাখ্যা হিসেবে একই গঠন নেন, শুধু শব্দ একটু বদলে: আর মূসাকে পাঠানোর ঘটনায় আমি রেখে দিলাম নিদর্শন ও শিক্ষা। এই পাঠে লূতের কাহিনির শেষে রেখে যাওয়া নিদর্শন আর ফেরাউনের কাছে পাঠানোর ঘটনা পাশাপাশি দাঁড়ায়। দুটি নিদর্শন, দুটিই রেখে যাওয়া একই পাঠকদের জন্য, যারা যন্ত্রণাদায়ক আযাবকে ভয় করে।"
          },
          {
            "en": "Al-Qurtubi then records a second view, from al-Farra': the phrase is joined to and in the earth are signs, so that the sentence runs, and in the earth are signs, and in Musa. Al-Baghawi gives the same construction under it is said, without a name. That reaches back to 51:20, eighteen verses earlier, where the surah began listing what the certain see in the earth and in themselves, a passage that has its own article on 51:20 and 51:21.",
            "bn": "এরপর কুরতুবী ফাররার আরেকটি মত উল্লেখ করেন। তাঁর মতে শব্দগুচ্ছটি জুড়েছে 'আর পৃথিবীতে আছে নিদর্শন' কথাটির সঙ্গে। তখন বাক্যটা দাঁড়ায়: পৃথিবীতে আছে নিদর্শন, আর মূসার মধ্যেও। বাগাভীও এই গঠনের কথা বলেন 'বলা হয়' দিয়ে, কারও নাম না নিয়ে। এ পাঠ আঠারো আয়াত পেছনে ৫১:২০ পর্যন্ত চলে যায়। সেখানেই সূরা গুনতে শুরু করেছিল, দৃঢ় বিশ্বাসীরা পৃথিবীতে আর নিজেদের ভেতরে কী কী দেখতে পায়। ৫১:২০ ও ৫১:২১ আয়াত নিয়ে আলাদা প্রবন্ধ আছে।"
          },
          {
            "en": "Neither commentator argues between the two. Al-Qurtubi puts his own gloss first and reports al-Farra' after it; al-Baghawi marks the second only as it is said. Both readings stay on the page here. The first sets Musa's story as a warning beside a warning. The second makes it another entry in a long inventory of evidence that began with the ground underfoot and the human self and here runs on into the history of nations.",
            "bn": "দুই মতের মধ্যে কোনটি ঠিক, তা নিয়ে কোনো তাফসীরকারই তর্কে যাননি। কুরতুবী নিজের ব্যাখ্যা আগে রেখে পরে ফাররার মত জানান। বাগাভী দ্বিতীয়টিকে শুধু 'বলা হয়' বলে চিহ্নিত করেন। এখানেও দুটি পাঠই রইল। প্রথম পাঠে মূসার কাহিনি এক সতর্কবাণীর পাশে রাখা আরেক সতর্কবাণী। দ্বিতীয় পাঠে প্রমাণের এক লম্বা তালিকার আরেকটি দফা। সে তালিকা শুরু হয়েছিল পায়ের নিচের মাটি আর মানুষের নিজের সত্তা দিয়ে, আর এই পাঠে তা গড়িয়ে চলে জাতিগুলোর ইতিহাসের ভেতর দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Fear, and the Chiefs",
          "bn": "ভয়কারীরা আর পারিষদবর্গ"
        },
        "p": [
          {
            "en": "Al-Muyassar and as-Sa'di both write the missing words out in full, and both take them from 51:37. In as-Sa'di's wording: in Musa, and in what Allah sent him with to Pharaoh, is a sign for those who fear the painful punishment. Al-Muyassar places the sign in Our sending of Musa. That fixes the audience. The story is not offered to the merely curious, or to the collector of old tales. It is addressed to people who already take the punishment seriously and so have a reason to look closely at how it fell on others.",
            "bn": "মুয়াসসার আর সা'দী দুজনেই উহ্য শব্দগুলো পুরোপুরি লিখে দেন, আর দুজনেই সেগুলো নেন ৫১:৩৭ আয়াত থেকে। সা'দীর ভাষায়: মূসার মধ্যে, আর আল্লাহ তাঁকে যা দিয়ে ফেরাউনের কাছে পাঠিয়েছিলেন তার মধ্যে, নিদর্শন আছে তাদের জন্য, যারা যন্ত্রণাদায়ক আযাবকে ভয় করে। মুয়াসসার নিদর্শনটা খুঁজে পান 'মূসাকে আমার পাঠানো'র মধ্যে। এতে শ্রোতা কারা, তা ঠিক হয়ে যায়। কাহিনিটা নিছক কৌতূহলী মানুষের জন্য নয়, পুরোনো গল্প জমানো লোকের জন্যও নয়। এটা তাদের উদ্দেশে, যারা আযাবকে আগে থেকেই গুরুত্ব দেয়। অন্যদের উপর তা কীভাবে নেমেছিল, মন দিয়ে দেখার কারণ তাদের আছে।"
          },
          {
            "en": "Both also widen the scene by one word. The verse names Pharaoh alone; al-Muyassar and as-Sa'di say Musa was sent to Pharaoh wa-mala'ihi, and his chiefs. The Qur'an uses that pairing elsewhere, as in 7:103: then We sent after them Musa with Our signs to Pharaoh and his establishment. This verse keeps its eye on the man at the top, and the next verse, 51:39, which has its own article, keeps the singular: he turned away.",
            "bn": "দুজনেই একটা শব্দ যোগ করে দৃশ্যটা আরেকটু চওড়া করেন। আয়াতে নাম আছে শুধু ফেরাউনের। মুয়াসসার আর সা'দী বলেন, মূসাকে পাঠানো হয়েছিল ফেরাউন ও তার পারিষদবর্গের কাছে। কুরআনের অন্য জায়গাতেও এই জোড়া এসেছে, যেমন ৭:১০৩ আয়াতে: তারপর তাদের পরে আমি মূসাকে আমার নিদর্শনসহ পাঠালাম ফেরাউন ও তার প্রধানদের কাছে। এ আয়াতের দৃষ্টি কিন্তু শীর্ষে বসা সেই একজনের উপর। পরের আয়াত ৫১:৩৯-ও একবচনেই থাকে: সে মুখ ফিরিয়ে নিল। সে আয়াত নিয়ে আলাদা প্রবন্ধ আছে।"
          },
          {
            "en": "The frame of this verse returns twice more in the passage. At 51:41 the surah says and in 'Ad, when We sent against them the barren wind, and at 51:43, and in Thamud, when it was said to them. Each time the Arabic opens with and in, names a people, and moves to a when-clause, and each time the English rendering supplies the same bracketed words. Musa's story is the first in that row.",
            "bn": "এ আয়াতের কাঠামো এই অংশে আরও দুবার ফিরে আসে। ৫১:৪১ আয়াতে সূরা বলে: আর আদের মধ্যেও, যখন আমি তাদের উপর পাঠালাম বন্ধ্যা বাতাস। আর ৫১:৪৩ আয়াতে: আর সামূদের মধ্যেও, যখন তাদের বলা হয়েছিল। প্রতিবারই আরবি শুরু হয় 'আর ...-এর মধ্যে' দিয়ে, একটি জাতির নাম আসে, তারপর 'যখন' দিয়ে বাক্যাংশ। প্রতিবারই অনুবাদকে বন্ধনীতে একই কথা যোগ করতে হয়। সেই সারিতে মূসার কাহিনি প্রথম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Proof Plain to the Eye",
          "bn": "চোখে ধরা পড়ে এমন প্রমাণ"
        },
        "p": [
          {
            "en": "What was the sultan? At-Tabari, who names him Musa ibn 'Imran, explains the phrase as a hujja, a proof, that makes clear to whoever sees it that it is a proof for Musa of the truth of what he says and calls to. The definition is framed around the onlooker. A sultan mubin, on his reading, is not only strong; it is legible, so that anyone standing in front of it can tell what it establishes.",
            "bn": "সুলতান জিনিসটা কী ছিল? তাবারী তাঁকে মূসা ইবন ইমরান নামে উল্লেখ করেন, আর শব্দগুচ্ছটির ব্যাখ্যা দেন হুজ্জত বা প্রমাণ দিয়ে। এমন প্রমাণ, যে দেখবে তার কাছেই পরিষ্কার হয়ে যাবে যে মূসা যা বলছেন আর যেদিকে ডাকছেন, তা সত্য, আর এ প্রমাণ তাঁরই পক্ষে। সংজ্ঞাটা গড়া হয়েছে দর্শককে ঘিরে। তাঁর পাঠে সুলতানে মুবীন শুধু জোরালো নয়, পড়ে বোঝা যায় এমন। যে-ই তার সামনে দাঁড়াক, সে ধরতে পারে এ প্রমাণ কী সাব্যস্ত করছে।"
          },
          {
            "en": "The other commentators reach for the same family of words. Ibn Kathir has bi-dalilin bahirin wa hujjatin qati'atin, with a dazzling proof and a decisive argument; his abridged English gives clear proof and plain evidence. Al-Baghawi has bi-hujjatin zahiratin, with a plain argument. None of the commentaries fetched for this verse takes sultan here as rule or dominion. Each makes it a proof, authority in the sense of an argument that holds.",
            "bn": "অন্য তাফসীরকারেরাও একই ঘরানার শব্দ বেছে নেন। ইবন কাসীর বলেন বিদালীলিন বাহিরিন ওয়া হুজ্জাতিন কাতিআ: চোখধাঁধানো দলিল আর চূড়ান্ত যুক্তি। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে আছে স্পষ্ট প্রমাণ ও প্রকাশ্য দলিল। বাগাভী বলেন বিহুজ্জাতিন যাহিরা: প্রকাশ্য প্রমাণ। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এখানে সুলতান মানে শাসন বা আধিপত্য নেয়নি। সবাই একে প্রমাণ বলেছেন। ক্ষমতা এখানে সেই অর্থে, যে যুক্তি টিকে থাকে।"
          },
          {
            "en": "The pairing sultan mubin is not unique to this verse. In 11:96 and 40:23 the Qur'an says, We sent Musa with Our signs and a clear authority, and 23:45 says the same of Musa and his brother Harun (AS). In 44:19 the messenger sent to Pharaoh's people says it himself: I have come to you with clear authority. In the first three of those verses signs and authority are named side by side; here the authority stands alone.",
            "bn": "সুলতানে মুবীন জোড়াটি শুধু এই আয়াতে নেই। ১১:৯৬ আর ৪০:২৩ আয়াতে কুরআন বলে, আমি মূসাকে পাঠালাম আমার নিদর্শন ও স্পষ্ট প্রমাণ দিয়ে। ২৩:৪৫ আয়াতে একই কথা মূসা ও তাঁর ভাই হারূন (আঃ)-এর বেলায়। আর ৪৪:১৯ আয়াতে ফেরাউনের কওমের কাছে পাঠানো রাসূল নিজেই বলেন: আমি তোমাদের কাছে স্পষ্ট প্রমাণ নিয়ে এসেছি। ওই তিনটি আয়াতে নিদর্শন আর সুলতান পাশাপাশি নাম পায়। এখানে সুলতান একা দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatada's Word: A Clear 'Udhr",
          "bn": "কাতাদার শব্দ: স্পষ্ট ওজর"
        },
        "p": [
          {
            "en": "At-Tabari backs his reading with one report, through his chain from Bishr, from Yazid, from Sa'id, from Qatada, on the words to Pharaoh with clear authority. Qatada says: bi-'udhrin mubin, with a clear 'udhr. That is the whole of it. The narration carries no further explanation, and at-Tabari adds none beyond introducing it with as, which presents it as agreeing with the gloss he has just given.",
            "bn": "তাবারী নিজের ব্যাখ্যার পক্ষে একটি বর্ণনা আনেন। সনদ চলে বিশর থেকে ইয়াযীদ, ইয়াযীদ থেকে সাঈদ, সাঈদ থেকে কাতাদা পর্যন্ত। বিষয়, 'ফেরাউনের কাছে স্পষ্ট প্রমাণসহ' কথাটি। কাতাদা বলেন: বিউযরিম মুবীন, স্পষ্ট ওজরসহ। এটুকুই। বর্ণনায় এর বেশি কোনো ব্যাখ্যা নেই, তাবারীও কিছু যোগ করেন না। তিনি শুধু 'যেমন' শব্দ দিয়ে বর্ণনাটা শুরু করেন, যাতে বোঝা যায়, এটা তাঁর সদ্য দেওয়া ব্যাখ্যার সঙ্গে মিলে যায়।"
          },
          {
            "en": "This word sets Qatada's gloss apart. 'Udhr is the ordinary Arabic word for an excuse, a plea that clears someone of blame. Glossing sultan with it moves the weight from what the proof shows to what it settles. A way to hear it, and this step is ours rather than Qatada's: a messenger who arrives with a clear 'udhr has done all that could be asked of him, and the hearer has been given what removes any plea of not having known.",
            "bn": "সব ব্যাখ্যার মধ্যে এই শব্দটাই আলাদা। উযর আরবিতে সাধারণ শব্দ, অর্থ ওজর, এমন কৈফিয়ত যা কাউকে দোষ থেকে মুক্ত করে। সুলতানের ব্যাখ্যায় এ শব্দ আনলে জোরটা সরে যায়। প্রমাণ কী দেখায়, তার চেয়ে বড় হয়ে ওঠে প্রমাণ কী মীমাংসা করে দেয়। একভাবে কথাটা শোনা যায়, আর এ পদক্ষেপ আমাদের, কাতাদার নয়: স্পষ্ট ওজর নিয়ে যে রাসূল আসেন, তাঁর কাছে যা চাওয়া যেত, তিনি সবই করে ফেলেছেন। আর শ্রোতার হাতে এমন জিনিস পৌঁছে গেছে, যার পরে 'জানতাম না' বলার সুযোগ থাকে না।"
          },
          {
            "en": "A verse elsewhere uses at-Tabari's own word in that direction. 4:165 says messengers were sent as bringers of good tidings and warners so that mankind will have no hujja, no argument, against Allah after the messengers. Neither at-Tabari nor Qatada cites that verse here; it is offered only as a reader's cross-reference. It helps explain how a proof delivered to a single king can still serve as a sign for readers long after.",
            "bn": "কুরআনের আরেক আয়াতে তাবারীর নিজের শব্দটি এই দিকেই এসেছে। ৪:১৬৫ আয়াত বলে, রাসূলদের পাঠানো হয়েছে সুসংবাদদাতা ও সতর্ককারী হিসেবে, যাতে রাসূলদের পরে আল্লাহর বিরুদ্ধে মানুষের কোনো হুজ্জত বা অজুহাত না থাকে। তাবারী বা কাতাদা কেউই এখানে আয়াতটি উল্লেখ করেননি। পাঠকের সুবিধার জন্য শুধু পাশে রাখা হলো। এতে বোঝা যায়, একজন রাজার কাছে পৌঁছানো একটিমাত্র প্রমাণের কাহিনি কেন বহু পরে আসা পাঠকদের জন্যও নিদর্শন হয়ে থাকতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs the Verse Leaves Unlisted",
          "bn": "যে নিদর্শনের তালিকা আয়াতে নেই"
        },
        "p": [
          {
            "en": "Al-Muyassar and as-Sa'di give the sultan a plural content. Al-Muyassar says Musa was sent with the signs and the evident miracles; as-Sa'di says with the clear signs and the evident miracles. As-Sa'di's sentence does not stop at this verse. It runs on, when Musa came with that clear authority, into the response that 51:39 records. His sentence carries the proof and what met it in a single breath.",
            "bn": "মুয়াসসার আর সা'দী সুলতানের ভেতরে বহুবচনের বিষয় রাখেন। মুয়াসসার বলেন, মূসাকে পাঠানো হয়েছিল নিদর্শন আর প্রকাশ্য মুজিযাসহ। সা'দী বলেন, সুস্পষ্ট নিদর্শন আর প্রকাশ্য মুজিযাসহ। সা'দীর বাক্য এ আয়াতে এসে থামে না। 'মূসা যখন সেই স্পষ্ট প্রমাণ নিয়ে এলেন' বলে তা গড়িয়ে যায় সেই জবাবের দিকে, যা ৫১:৩৯ আয়াতে আছে। প্রমাণ আর তার সঙ্গে কী আচরণ হলো, দুটোই তাঁর একই বাক্যে, এক নিঃশ্বাসে।"
          },
          {
            "en": "Neither of them, nor any other commentary fetched for this verse, lists which signs they were, and this article will not supply a list from elsewhere. The surah does not need a list at this point. Musa's mission to Pharaoh is told at length elsewhere, for example from 7:103, at 20:24, at 28:3 and in 79:15 to 79:17, and those passages carry the details in their own words.",
            "bn": "তাঁরা দুজন, কিংবা এ আয়াতের জন্য দেখা অন্য কোনো তাফসীর, নিদর্শনগুলো কী কী ছিল তার তালিকা দেয় না। এ প্রবন্ধও বাইরে থেকে কোনো তালিকা এনে বসাবে না। এখানে সূরার তার দরকারও নেই। ফেরাউনের কাছে মূসার মিশনের কথা অন্য সূরাগুলোতে বিস্তারিত এসেছে। যেমন ৭:১০৩ থেকে, ২০:২৪ আয়াতে, ২৮:৩ আয়াতে, আর ৭৯:১৫ থেকে ৭৯:১৭ পর্যন্ত। খুঁটিনাটি সেসব আয়াত নিজের ভাষাতেই বলে।"
          },
          {
            "en": "There is a fitness in the silence. A verse about a proof plain to anyone who sees it does not pause to describe the proof; it trusts the listener to know the story, which Ma'arif al-Qur'an says had been told many times already. What it asks of the reader is not new information but recognition: to see in a familiar account a proof given and seen, and to ask where the same pattern runs through one's own life.",
            "bn": "এই নীরবতার মধ্যে একটা সংগতি আছে। যে আয়াত এমন প্রমাণের কথা বলে, যা দেখলেই বোঝা যায়, সে আয়াত প্রমাণের বর্ণনা দিতে থামে না। ধরে নেয়, শ্রোতা কাহিনিটা জানে। মাআরিফুল কুরআনও বলে, এ কাহিনি আগেই বহুবার বলা হয়েছে। পাঠকের কাছে আয়াত তাই নতুন তথ্য চায় না, চায় চিনে নেওয়া। চেনা এক কাহিনিতে দেখা: প্রমাণ দেওয়া হয়েছিল, চোখেও পড়েছিল। তারপর নিজেকে জিজ্ঞেস করা, নিজের জীবনের কোথায় এই একই ছক চলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pharaoh's Court, Not Our Age",
          "bn": "ফেরাউনের দরবার, আজকের যুগ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of Pharaoh, and in al-Muyassar's and as-Sa'di's reading of his chiefs, as they were when Musa (AS) came to them. It describes what the text describes and licenses nothing against any living person or community. It gives no one the right to cast a present-day ruler, state, party or people as Pharaoh, or to turn this verse on a political opponent. The sign is addressed to the reader's own fear, not to the reader's enemies.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কথা বলে ফেরাউনকে নিয়ে, আর মুয়াসসার ও সা'দীর পাঠে তার পারিষদবর্গকে নিয়ে, মূসা (আঃ) যখন তাদের কাছে এসেছিলেন, সেই সময়ের কথা। পাঠে যা আছে, আয়াত শুধু তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো শাসক, রাষ্ট্র, দল বা জাতিকে ফেরাউন সাজানোর অধিকার এটা কাউকে দেয় না। রাজনৈতিক প্রতিপক্ষের দিকে এ আয়াত তাক করারও না। নিদর্শনটা পাঠকের নিজের ভয়ের উদ্দেশে, পাঠকের শত্রুদের উদ্দেশে নয়।"
          },
          {
            "en": "Nor do the sources fetched for this verse add anything outside it. None of the commentaries consulted attaches a hadith to it, and none gives an occasion of revelation; the narration about the winds in Ibn Kathir's abridged English for this passage belongs to 'Ad at 51:41. What follows the verse is only pointed to here: Pharaoh's turning away at 51:39, and at 51:40 his seizure with his soldiers in the sea, where the verse calls him blameworthy.",
            "bn": "এ আয়াতের জন্য যে উৎসগুলো দেখা হয়েছে, সেগুলোও আয়াতের বাইরে কিছু যোগ করে না। কোনো তাফসীরই এর সঙ্গে কোনো হাদিস যুক্ত করেনি, কোনোটিই নাযিলের কোনো প্রেক্ষাপটও দেয়নি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে এই অংশে বাতাস নিয়ে যে বর্ণনা আছে, তা ৫১:৪১ আয়াতে আদ জাতির প্রসঙ্গে। আয়াতের পরে যা আসে, এখানে শুধু তার দিকে ইশারা করা হলো। ৫১:৩৯ আয়াতে ফেরাউনের মুখ ফিরিয়ে নেওয়া, আর ৫১:৪০ আয়াতে সৈন্যসহ তাকে পাকড়াও করে সাগরে ফেলা, যেখানে আয়াত তাকে নিন্দনীয় বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Proof Has Arrived",
          "bn": "প্রমাণ যখন পৌঁছে গেছে"
        },
        "p": [
          {
            "en": "At-Tabari's definition carries a quiet test. A proof that makes the truth clear to whoever sees it leaves only one question open, and the question is not about the proof. Pharaoh, as the next verse shows, saw and turned away. The reader of this surah has also been shown things: the earth and the self at 51:20 and 51:21, provision in the sky at 51:22, and the story of Lut's people just before. What has been done with them?",
            "bn": "তাবারীর সংজ্ঞার ভেতরে নিঃশব্দে একটা পরীক্ষা লুকিয়ে আছে। যে প্রমাণ দেখলেই সত্য পরিষ্কার হয়ে যায়, তার পরে খোলা থাকে মাত্র একটা প্রশ্ন, আর সে প্রশ্ন প্রমাণ নিয়ে নয়। পরের আয়াত দেখায়, ফেরাউন দেখেছিল, তারপর মুখ ফিরিয়ে নিয়েছিল। এই সূরার পাঠককেও অনেক কিছু দেখানো হয়েছে। ৫১:২০ ও ৫১:২১ আয়াতে পৃথিবী আর নিজের সত্তা, ৫১:২২ আয়াতে আসমানে রিযিক, আর ঠিক আগে লূতের কওমের কাহিনি। সেগুলো নিয়ে কী করা হয়েছে?"
          },
          {
            "en": "Qatada's word sharpens the question. If a clear proof is also a clear 'udhr, then what we already know is never neutral. Either it is acted on, or it becomes the very thing that removes our excuse. Most of us are not short of evidence about what Allah asks of us; we are short of response. This verse does not ask for a new sign. It asks whether the sign already delivered has been allowed to do its work in us.",
            "bn": "কাতাদার শব্দ প্রশ্নটাকে আরও ধারালো করে। স্পষ্ট প্রমাণ যদি স্পষ্ট ওজরও হয়, তাহলে আমরা যা আগেই জানি, তা কখনো নিরপেক্ষ থাকে না। হয় সে অনুযায়ী আমল হয়, নয়তো সেটাই আমাদের ওজর কেড়ে নেয়। আল্লাহ আমাদের কাছে কী চান, সে বিষয়ে আমাদের বেশিরভাগের প্রমাণের অভাব নেই। অভাব সাড়া দেওয়ার। এ আয়াত নতুন কোনো নিদর্শন চায় না। জানতে চায়, যে নিদর্শন আগেই পৌঁছে গেছে, তাকে আমাদের ভেতরে কাজ করতে দেওয়া হয়েছে কি না।"
          },
          {
            "en": "And on al-Muyassar's and as-Sa'di's reading, the sign is set out for those who fear the painful punishment. That fear is not treated as a weakness to be outgrown. It is what lets the story land. A reader who brings it to these eight words will find in Musa's mission not a quarrel from a distant past, but a mirror held up to the present, while the time to turn back still remains.",
            "bn": "মুয়াসসার আর সা'দীর পাঠে নিদর্শনটা রাখা হয়েছে তাদের জন্য, যারা যন্ত্রণাদায়ক আযাবকে ভয় করে। এ ভয়কে এমন দুর্বলতা ধরা হয়নি, যা বড় হয়ে ঝেড়ে ফেলতে হবে। এই ভয়ই কাহিনিটাকে অন্তরে পৌঁছে দেয়। যে পাঠক এ ভয় নিয়ে আটটি শব্দের কাছে আসেন, তিনি মূসার মিশনে দূর অতীতের কোনো বিবাদ দেখবেন না। দেখবেন বর্তমানের সামনে ধরা এক আয়না, যতক্ষণ ফিরে আসার সময় এখনো বাকি।"
          }
        ]
      }
    ]
  },
  "51:39": {
    "sections": [
      {
        "h": {
          "en": "After the Clear Authority",
          "bn": "স্পষ্ট প্রমাণের পরে"
        },
        "p": [
          {
            "en": "Surah adh-Dhariyat moves through a gallery of signs. The people of Lut (AS) have just been dealt with when 51:38 opens a new frame: and in Musa, when We sent him to Pharaoh with clear authority. Ibn Kathir explains that authority as clear proof and plain evidence. The Muyassar, reading 51:38 and 51:39 together, finds the sign in the sending itself: Musa (AS) was sent to Pharaoh and his chiefs with signs and evident miracles, a sign for those who fear the painful punishment.",
            "bn": "সূরা আয-যারিয়াত একের পর এক নিদর্শনের ছবি দেখিয়ে চলে। লূত (আঃ)-এর কওমের কথা সবে শেষ হয়েছে, এমন সময় ৫১:৩৮ আয়াত নতুন এক দৃশ্য খোলে: আর মূসার মধ্যেও, যখন আমি তাকে স্পষ্ট প্রমাণসহ ফেরাউনের কাছে পাঠালাম। ইবন কাসীরের ব্যাখ্যায় এই সুলতান মানে স্পষ্ট দলিল আর প্রকাশ্য প্রমাণ। মুয়াসসার ৫১:৩৮ ও ৫১:৩৯ আয়াত একসঙ্গে পড়ে নিদর্শনটা খুঁজে পায় পাঠানোর ঘটনাতেই। মূসা (আঃ)-কে ফেরাউন আর তার পারিষদের কাছে পাঠানো হয়েছিল নানা নিদর্শন ও প্রকাশ্য মুজিযাসহ। যারা যন্ত্রণাদায়ক আযাবকে ভয় করে, তাদের জন্য এতে নিদর্শন আছে।"
          },
          {
            "en": "Then comes the response, six words in the Arabic: fa-tawalla bi-ruknihi wa qala sahirun aw majnun, so he turned away with his rukn and said, a magician or a madman. Ma'arif al-Qur'an notes that after the people of Lut (AS) the surah takes up Musa, Pharaoh and the others only briefly. There is no debate on the page and no reply to the proof, only a body turning and a mouth reaching for a label. The verdict follows at 51:40; this article stays with the words before it.",
            "bn": "এরপর আসে জবাব, আরবীতে মাত্র ছয়টি শব্দ: ফাতাওয়াল্লা বিরুকনিহী ওয়া কালা সাহিরুন আও মাজনূন। অর্থাৎ সে তার রুকন নিয়ে মুখ ফিরিয়ে নিল আর বলল, যাদুকর, নয়তো পাগল। মাআরিফুল কুরআন লক্ষ করে, লূত (আঃ)-এর কওমের পর সূরাটি মূসা, ফেরাউন ও অন্যদের কথা খুব সংক্ষেপে সেরে নেয়। পাতায় কোনো বিতর্ক নেই, প্রমাণের কোনো জবাবও নেই। আছে শুধু একটা ঘুরে দাঁড়ানো শরীর, আর একটা মুখ যা তকমা খুঁজছে। রায় আসে ৫১:৪০ আয়াতে। এই লেখা থেমে থাকবে তার আগের কথাগুলোতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Back Turned on Truth",
          "bn": "সত্যের দিকে পিঠ ফেরানো"
        },
        "p": [
          {
            "en": "Tawalla is the verb of turning away, and each commentator glosses it with a near neighbour. At-Tabari says adbara, he turned his back. Al-Baghawi joins two verbs, a'rada wa adbara, he turned aside and turned his back, and names what was left behind: faith. Al-Qurtubi likewise has Pharaoh turn away from belief. As-Sa'di says he turned his side away from the truth and did not so much as look towards it, then attacked it with the gravest of slurs.",
            "bn": "তাওয়াল্লা মানে মুখ ফিরিয়ে নেওয়া। প্রত্যেক মুফাসসির এর ব্যাখ্যা দেন কাছাকাছি অর্থের আরেকটি ক্রিয়া দিয়ে। তাবারী বলেন আদবারা, সে পিঠ ফিরিয়ে চলে গেল। বাগাভী দুই ক্রিয়া পাশাপাশি বসান, আ'রাদা ওয়া আদবারা, সে এড়িয়ে গেল আর পিঠ ফেরাল। কী পেছনে ফেলে গেল, তাও তিনি বলে দেন: ঈমান। কুরতুবীও বলেন, ফেরাউন ঈমান থেকে মুখ ফিরিয়ে নিয়েছিল। সা'দীর ভাষায়, সে সত্য থেকে পাশ ফিরিয়ে নিল, সেদিকে একবার তাকালও না। তারপর সবচেয়ে কঠিন অপবাদ দিয়ে সেই সত্যকেই আঘাত করল।"
          },
          {
            "en": "Ibn Kathir names the motive. Pharaoh turned from the plain truth that Musa (AS) had brought, istikbaran wa 'inadan, out of arrogance and obstinacy. He sets beside it 22:9, thaniya 'itfihi, which his abridged English renders as bending his neck in pride, and glosses that phrase as turning from the truth in arrogance. On this reading the turning is not a failure to follow an argument. It is a posture of the self, taken before any argument has been weighed, and the words that follow only give it a voice.",
            "bn": "ইবন কাসীর কারণটাও বলে দেন। মূসা (আঃ) যে স্পষ্ট সত্য নিয়ে এসেছিলেন, ফেরাউন তা থেকে মুখ ফিরিয়েছিল ইসতিকবারান ওয়া ইনাদান, অর্থাৎ অহংকার আর জেদের বশে। তিনি এর পাশে রাখেন ২২:৯ আয়াতের সানিয়া ইতফিহী, যার সংক্ষিপ্ত ইংরেজি সংস্করণে অর্থ করা হয়েছে অহংকারে ঘাড় বাঁকিয়ে। এর ব্যাখ্যাও তিনি দেন অহংকারভরে সত্য থেকে মুখ ফেরানো বলে। এই পাঠে মুখ ফেরানোটা যুক্তি বুঝতে না পারার ব্যাপার নয়। কোনো যুক্তি ওজন করার আগেই মন একটা ভঙ্গি নিয়ে ফেলেছে। পরের কথাগুলো সেই ভঙ্গিকে শুধু ভাষা দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Rukn as His Retinue",
          "bn": "রুকন মানে তার দলবল"
        },
        "p": [
          {
            "en": "The hard word is bi-ruknihi. At-Tabari gives the root sense first: a rukn is the side or quarter that something leans on and draws its strength from. Al-Baghawi makes the picture concrete, comparing it to the pillar by which a building is made strong. From there most of the readings land on people. At-Tabari's own gloss has Pharaoh turning his back with his people, his soldiers and his companions, and he adds that the people of interpretation said the same, even where their wording differs.",
            "bn": "কঠিন শব্দটা হলো বিরুকনিহী। তাবারী আগে ধাতুগত অর্থটা দেন: রুকন হলো সেই পাশ বা দিক, যার উপর কোনো কিছু ভর দেয় আর যা থেকে শক্তি পায়। বাগাভী ছবিটা আরও স্পষ্ট করেন। তাঁর উপমায় রুকন হলো সেই খুঁটি, যা দালানকে মজবুত রাখে। এখান থেকে বেশিরভাগ ব্যাখ্যা গিয়ে থামে মানুষে। তাবারীর নিজের ব্যাখ্যায় ফেরাউন পিঠ ফেরাল তার লোকজন, সৈন্যসামন্ত আর সঙ্গীসাথীদের নিয়ে। তিনি যোগ করেন, তাফসীরের আলিমরাও এ কথাই বলেছেন, যদিও তাঁদের শব্দ আলাদা।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari's report, says bi-jumu'ihi, with the forces gathered round him, and recites the words of Lut (AS) at 11:80: if only I had strength against you, or could take refuge in a strong rukn. Pharaoh, his soldiers and those with him, Ibn Zayd says, were his rukn, while Lut had not a single believer at his side. Al-Baghawi and Ma'arif al-Qur'an set the same verse beside this one; Ma'arif reads rukn as power, used here of his army and the chiefs of his government.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ বলেন বিজুমূইহী, অর্থাৎ চারপাশে জড়ো হওয়া বাহিনী নিয়ে। সঙ্গে তিনি পড়েন ১১:৮০ আয়াতে লূত (আঃ)-এর কথা: হায়, তোমাদের মোকাবেলায় যদি আমার শক্তি থাকত, কিংবা কোনো মজবুত রুকনের আশ্রয় নিতে পারতাম! ইবন যায়দের কথায়, ফেরাউন, তার সৈন্যরা আর তার সঙ্গের লোকেরাই ছিল তার রুকন। অথচ লূত (আঃ)-এর পাশে একজন মু'মিনও ছিল না। বাগাভী আর মাআরিফুল কুরআনও এই আয়াতের পাশে ওই আয়াতটি রাখে। মাআরিফের মতে রুকন মানে শক্তি, আর এখানে তা দিয়ে বোঝানো হয়েছে তার সেনাবাহিনী ও রাজ্যের নেতাদের।"
          },
          {
            "en": "Mujahid's wording comes down in two forms. At-Tabari's chain gives bi-'adudihi wa ashabihi, with his arm and his companions, the arm standing for those who back a man up. Ibn Kathir's version reads ta'azzaza bi-ashabihi, he made himself mighty through his companions. Al-Qurtubi files Ibn Zayd's gathered troops under Mujahid's meaning as well, and explains the rukn of 11:80 as protection and kinsfolk. On this cluster of readings the rukn is human: the men Pharaoh had behind him when he turned.",
            "bn": "মুজাহিদের কথা দুই রূপে পৌঁছেছে। তাবারীর সনদে আছে বিআদুদিহী ওয়া আসহাবিহী, তার বাহু আর সঙ্গীদের নিয়ে। বাহু এখানে তাদের বোঝায়, যারা মানুষের পেছনে দাঁড়ায়। ইবন কাসীরের বর্ণনায় শব্দটা তাআয্যাযা বিআসহাবিহী, সে সঙ্গীদের জোরে নিজেকে শক্তিমান ভাবল। কুরতুবী ইবন যায়দের সেই জড়ো হওয়া বাহিনীর ব্যাখ্যাকেও মুজাহিদের অর্থের মধ্যেই ধরেন। আর ১১:৮০ আয়াতের রুকনের অর্থ করেন নিরাপত্তা ও গোত্রের লোকবল। এই ব্যাখ্যাগুলোর হিসেবে রুকন মানুষ: মুখ ফেরানোর সময় যারা ফেরাউনের পেছনে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Rukn as Might or Side",
          "bn": "রুকন মানে শক্তি, নাকি পাশ"
        },
        "p": [
          {
            "en": "Other readings move the rukn from the men to the man. Al-Qurtubi reports from Ibn Abbas and Qatada bi-quwwatihi, with his strength, and supports it with a line of 'Antara, in which the poet says the grind of war never weakened his rukn, only the years gone by. The transmission is not uniform, though. At-Tabari's chain from Ibn Abbas gives his people, the narrator admitting he is unsure whether the wording was li-qawmihi or bi-qawmihi, and both at-Tabari and Ibn Kathir quote Qatada as saying: the enemy of Allah overpowered his people.",
            "bn": "আরেক দল ব্যাখ্যা রুকনকে মানুষের দল থেকে সরিয়ে আনে মানুষটার নিজের দিকে। কুরতুবী ইবন আব্বাস (রাঃ) ও কাতাদা থেকে বর্ণনা করেন বিকুওয়্যাতিহী, অর্থাৎ নিজের শক্তির জোরে। এর সমর্থনে তিনি আনেন কবি আনতারার একটি পঙক্তি। সেখানে কবি বলেন, যুদ্ধের ঘষা তার রুকনকে দুর্বল করেনি, করেছে পেরিয়ে যাওয়া বছরগুলো। তবে বর্ণনাগুলো সব এক রকম নয়। তাবারীর সনদে ইবন আব্বাস (রাঃ)-এর কথা হলো তার কওম। বর্ণনাকারী নিজেই স্বীকার করেন, শব্দটা লিকওমিহী ছিল নাকি বিকওমিহী, তিনি নিশ্চিত নন। আর তাবারী ও ইবন কাসীর দুজনেই কাতাদার কথা উদ্ধৃত করেন: আল্লাহর দুশমন তার কওমের উপর জেঁকে বসেছিল।"
          },
          {
            "en": "Al-Qurtubi then widens the field. Al-Akhfash reads bi-janibihi, with his side, and al-Mu'arrij said the same, comparing the phrase a'rada wa na'a bi-janibihi, he turns aside and withdraws on his side, which the Qur'an uses at 17:83 and 41:51. Al-Jawhari defines the rukn of a thing as its stronger side. Al-Qushayri calls it a side of the body and takes the phrase as an image of turning away to the utmost. An unnamed view, introduced with wa qila, says simply: with himself.",
            "bn": "এরপর কুরতুবী আলোচনার পরিধি আরও বাড়ান। আখফাশ অর্থ করেন বিজানিবিহী, নিজের পাশ নিয়ে। মুআররিজও একই কথা বলেছেন। তুলনা হিসেবে আসে আ'রাদা ওয়া নাআ বিজানিবিহী কথাটি, অর্থাৎ সে মুখ ফেরায় আর পাশ কাটিয়ে দূরে সরে যায়। কুরআনে এই কথাটি এসেছে ১৭:৮৩ ও ৪১:৫১ আয়াতে। জাওহারীর সংজ্ঞায় কোনো জিনিসের রুকন হলো তার মজবুত দিক। কুশাইরী একে শরীরের এক পাশ বলেন, আর পুরো কথাটাকে দেখেন চরমভাবে মুখ ফিরিয়ে নেওয়ার ছবি হিসেবে। নাম না জানা আরেকটি মত ওয়া কীলা বলে উদ্ধৃত হয়েছে। সে মত সোজা বলে: নিজেকে নিয়ে।"
          },
          {
            "en": "As-Sa'di reads with the side too: he turned his side away from the truth. The Muyassar holds two senses at once, saying Pharaoh turned away deluded by his strength and his side. Ibn Kathir, having quoted Mujahid, Qatada and Ibn Zayd, calls the first meaning, his own gloss of arrogant turning away, the strong reading. At-Tabari gathers the forces readings into a single meaning, while al-Qurtubi lays every option side by side. This article names each holder and chooses none. On every reading Pharaoh leans on something other than the truth.",
            "bn": "সা'দীও পাশের অর্থ ধরেন: সে সত্য থেকে নিজের পাশ ফিরিয়ে নিল। মুয়াসসার দুটি অর্থ একসঙ্গে রাখে। তার ভাষায়, ফেরাউন মুখ ফেরাল নিজের শক্তি আর নিজের পাশের জোরে ধোঁকা খেয়ে। ইবন কাসীর মুজাহিদ, কাতাদা ও ইবন যায়দের কথা উদ্ধৃত করার পর বলেন, প্রথম অর্থটাই জোরালো। সে অর্থ তাঁর নিজের ব্যাখ্যা: অহংকারে মুখ ফেরানো। তাবারী বাহিনী-সংক্রান্ত ব্যাখ্যাগুলোকে এক অর্থে মিলিয়ে নেন, আর কুরতুবী সব মত পাশাপাশি সাজিয়ে রাখেন। এই লেখা প্রত্যেক মতের ধারকের নাম বলে, কোনোটিকে বেছে নেয় না। যে পাঠই ধরুন, ফেরাউন ভর দিচ্ছে সত্য ছাড়া অন্য কিছুর উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Labels for a Messenger",
          "bn": "রাসূলের গায়ে দুই তকমা"
        },
        "p": [
          {
            "en": "Then he speaks: sahirun aw majnun. At-Tabari spells out whom he means and what each word claims. Pharaoh said of Musa (AS): he is a sahir who bewitches people's eyes, or a majnun, a man touched by the jinn. Ibn Kathir has Pharaoh address Musa directly: as for what you have brought me, your case cannot escape being that of a magician or a madman. The Muyassar says simply that he said it about Musa. Neither word so much as touches the proof of 51:38.",
            "bn": "এরপর সে মুখ খোলে: সাহিরুন আও মাজনূন। কাকে বলছে আর প্রতিটি শব্দে কী দাবি করছে, তাবারী তা খুলে বলেন। ফেরাউন মূসা (আঃ) সম্পর্কে বলল, সে এমন যাদুকর যে মানুষের চোখে যাদু করে। নয়তো সে মাজনূন, তাকে জিনে ধরেছে। ইবন কাসীরের বর্ণনায় ফেরাউন সরাসরি মূসাকেই বলে: তুমি আমার কাছে যা নিয়ে এসেছ, সে ব্যাপারে তোমার অবস্থা যাদুকর বা পাগল হওয়ার বাইরে নয়। মুয়াসসার শুধু এটুকু বলে যে কথাটা সে মূসা সম্পর্কে বলেছিল। ৫১:৩৮ আয়াতের সেই প্রমাণকে এ দুই শব্দের কোনোটিই ছুঁয়েও দেখে না।"
          },
          {
            "en": "As-Sa'di explains why the pair is so damaging. With these words, he says, Pharaoh struck at the message with the gravest of slurs. If Musa is a magician, what he brought is mere conjuring with nothing of the truth in it. If he is mad, nothing he says is to be taken from him, for want of reason. Both halves do the same work. Neither engages the proof, and each removes the man as someone worth hearing, so that the message falls without ever being examined.",
            "bn": "জোড়া তকমাটা কেন এত ক্ষতিকর, সা'দী তা ব্যাখ্যা করেন। তাঁর কথায়, এই শব্দগুলো দিয়ে ফেরাউন বার্তাটার উপর সবচেয়ে কঠিন আঘাত হানল। মূসা (আঃ) যাদুকর হলে তিনি যা এনেছেন তা নিছক ভেলকিবাজি, তাতে সত্যের লেশমাত্র নেই। আর তিনি পাগল হলে তাঁর মুখের কোনো কথাই ধরা যায় না, কারণ তাঁর বুদ্ধিই ঠিক নেই। দুই অংশই একই কাজ করে। কোনোটাই প্রমাণের ধারে কাছে যায় না। দুটোই মানুষটাকে শোনার অযোগ্য বানিয়ে দেয়, ফলে বার্তাটা যাচাই হওয়ার আগেই বাতিল হয়ে যায়।"
          },
          {
            "en": "As-Sa'di then adds a sentence that changes how the verse reads. They knew, he says, and Pharaoh above all, that Musa was truthful. He cites 27:14, they denied the signs though their own selves were certain of them, out of wrongdoing and haughtiness, and the words of Musa (AS) to Pharaoh at 17:102: you know well that none sent these down but the Lord of the heavens and the earth, as clear evidence. On as-Sa'di's reading the label does not come from confusion. It is a refusal dressed up as a verdict.",
            "bn": "এরপর সা'দী এমন এক বাক্য যোগ করেন, যা আয়াতটা পড়ার ধরনই বদলে দেয়। তাঁর কথায়, তারা জানত, বিশেষ করে ফেরাউন জানত, মূসা সত্যবাদী। প্রমাণ হিসেবে তিনি আনেন ২৭:১৪ আয়াত: জুলুম আর ঔদ্ধত্যের বশে তারা নিদর্শনগুলো অস্বীকার করল, অথচ তাদের অন্তর সেগুলোর ব্যাপারে নিশ্চিত ছিল। আর আনেন ১৭:১০২ আয়াতে ফেরাউনের প্রতি মূসা (আঃ)-এর কথা: তুমি ভালো করেই জানো, এগুলো আসমান ও জমিনের রবই নাজিল করেছেন, চোখ খুলে দেওয়ার মতো প্রমাণ হিসেবে। সা'দীর পাঠে তকমাটা বিভ্রান্তি থেকে আসেনি। এটা আসলে প্রত্যাখ্যান, রায়ের পোশাক পরে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Either, or Both",
          "bn": "এটা নয় ওটা, নাকি দুটোই"
        },
        "p": [
          {
            "en": "The small word aw, or, divides the commentators. Ibn Kathir and as-Sa'di read it as a true either-or. Ibn Kathir's paraphrase is la yakhlu amruka, your case cannot be free of being a magician or a madman, and as-Sa'di uses the same frame: Musa cannot escape being either the first or the second. On this reading Pharaoh builds a trap with two doors. Whichever door the listener walks through, the message is dismissed on the way.",
            "bn": "আও, অর্থাৎ অথবা, এই ছোট্ট শব্দটা নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে। ইবন কাসীর ও সা'দী একে সত্যিকারের হয় এটা নয় ওটা অর্থে পড়েন। ইবন কাসীরের ব্যাখ্যার ভাষা লা ইয়াখলূ আমরুকা: তোমার ব্যাপারটা যাদুকর বা পাগল হওয়া থেকে মুক্ত নয়। সা'দীও একই কাঠামো ব্যবহার করেন: মূসা হয় প্রথমটা, নয় দ্বিতীয়টা, এর বাইরে নন। এই পাঠে ফেরাউন দুই দরজাওয়ালা একটা ফাঁদ পাতে। শ্রোতা যে দরজা দিয়েই ঢুকুক, পথেই বার্তাটা বাতিল হয়ে যায়।"
          },
          {
            "en": "Others read aw as wa, and. At-Tabari reports that Ma'mar ibn al-Muthanna, Abu 'Ubayda, held this, because they had said both things of him, and that he cited a line of Jarir as evidence. Al-Baghawi cites Abu 'Ubayda for the same. Al-Qurtubi attributes it to al-Mu'arrij and al-Farra', with the same line of Jarir, and notes that aw is sometimes placed where wa is meant, as in 76:24, do not obey of them a sinner or a disbeliever, while wa can stand for aw, as in the mathna wa thulatha wa ruba' of 4:3.",
            "bn": "অন্যরা আও-কে পড়েন ওয়া অর্থে, অর্থাৎ এবং। তাবারী জানান, মা'মার ইবনুল মুসান্না, যিনি আবু উবায়দা নামে পরিচিত, এই মত পোষণ করতেন। কারণ তারা মূসা (আঃ)-কে দুটো কথাই বলেছিল। প্রমাণ হিসেবে আবু উবায়দা কবি জারীরের একটি পঙক্তি পেশ করেছিলেন। বাগাভীও একই কথা আবু উবায়দার সূত্রে আনেন। কুরতুবী মতটি মুআররিজ ও ফাররার বলে উল্লেখ করেন, সঙ্গে জারীরের সেই পঙক্তিও। তিনি আরও বলেন, কখনো ওয়া বোঝাতে আও বসে, যেমন ৭৬:২৪ আয়াতে: তাদের মধ্যে কোনো পাপী বা অকৃতজ্ঞের আনুগত্য কোরো না। আবার কখনো আও বোঝাতে ওয়া বসে, যেমন ৪:৩ আয়াতের মাসনা ওয়া সুলাসা ওয়া রুবা'।"
          },
          {
            "en": "So the sources give two readings, and this article keeps both. On the first, the slur is a dilemma: either the one or the other. On the second, it is a pair of charges laid side by side, both of which were actually said. At-Tabari reports Abu 'Ubayda's view without ruling on it. None of the commentaries consulted for this verse reads the aw as a sign that Pharaoh himself was unsure what Musa (AS) was, so that idea is not offered here.",
            "bn": "তাহলে উৎসগুলো দুটি পাঠ দেয়, আর এই লেখা দুটোই রাখে। প্রথম পাঠে অপবাদটা একটা উভয়সংকট: হয় একটা, নয় অন্যটা। দ্বিতীয় পাঠে এটা পাশাপাশি রাখা জোড়া অভিযোগ, যার দুটোই আসলে বলা হয়েছিল। তাবারী আবু উবায়দার মত উদ্ধৃত করেন, কিন্তু এর পক্ষে বা বিপক্ষে রায় দেন না। এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আও শব্দকে এমন ইঙ্গিত হিসেবে পড়ে না যে মূসা (আঃ) আসলে কী, তা নিয়ে ফেরাউন নিজেই দ্বিধায় ছিল। তাই সে ধারণা এখানে তোলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pillar We Lean On",
          "bn": "যে খুঁটিতে আমরা ভর দিই"
        },
        "p": [
          {
            "en": "Whatever the rukn was, the verse shows a man turning away while leaning on something. On the forces readings he leans on soldiers and chiefs; on the strength readings, on his own might; on the side readings, on the very shoulder he turns. In each case the support is spent on the act of refusal. Lut (AS), in the verse the commentators keep returning to, longed for a strong rukn, which Ibn Zayd explains as people of strength to stand with him. Pharaoh had such a rukn, and used it to turn his back.",
            "bn": "রুকন যা-ই হোক, আয়াতটি দেখায় একজন মানুষ কোনো কিছুর উপর ভর দিয়ে মুখ ফিরিয়ে নিচ্ছে। বাহিনীর ব্যাখ্যায় সে ভর দেয় সৈন্য আর নেতাদের উপর। শক্তির ব্যাখ্যায় নিজের ক্ষমতার উপর। পাশের ব্যাখ্যায় ঠিক সেই কাঁধের উপর, যেটা সে ফিরিয়ে নিচ্ছে। প্রতিটি ক্ষেত্রেই ভরসার জিনিসটা খরচ হয় প্রত্যাখ্যানের কাজে। মুফাসসিররা বারবার যে আয়াতে ফিরে যান, সেখানে লূত (আঃ) একটা মজবুত রুকন চেয়েছিলেন। ইবন যায়দের ব্যাখ্যায় তা হলো পাশে দাঁড়ানোর মতো শক্তিমান লোকজন। ফেরাউনের তেমন রুকন ছিল, আর সে তা কাজে লাগাল পিঠ ফেরাতে।"
          },
          {
            "en": "The reader's question is not about Pharaoh. What do I lean on when a truth I dislike reaches me: my standing, my circle, my sense of my own strength? And when I cannot answer the point, do I reach for a word that makes the speaker not worth hearing? As-Sa'di's remark that Pharaoh knew Musa was truthful is the sharpest warning in the passage. A label is often easiest to reach for exactly when the truth is clearest, because it spares us the work of replying to it.",
            "bn": "পাঠকের প্রশ্নটা ফেরাউনকে নিয়ে নয়। অপছন্দের কোনো সত্য যখন আমার কাছে আসে, আমি কিসে ভর দিই? আমার মর্যাদায়, আমার লোকজনে, নাকি নিজের শক্তির ধারণায়? আর যখন কথাটার জবাব দিতে পারি না, তখন কি এমন একটা শব্দ খুঁজি, যা বক্তাকে শোনার অযোগ্য করে দেয়? সা'দী যে বলেছেন ফেরাউন জানত মূসা সত্যবাদী, এই অংশে সেটাই সবচেয়ে কড়া সতর্কবাণী। সত্য যখন সবচেয়ে স্পষ্ট, তকমা লাগানো তখনই সবচেয়ে সহজ মনে হয়। কারণ তকমা আমাদের জবাব দেওয়ার খাটুনি থেকে রেহাই দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrated, Not Assigned",
          "bn": "বর্ণনা, কারও ঘাড়ে চাপানো নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a particular ruler of the past who turned from a messenger and slandered him, and who was seized for it. It licenses nothing against any living person or community. It does not authorise anyone to cast a present-day ruler, party or people in Pharaoh's role, nor to fling the words magician, madman or Pharaoh at an opponent. Used that way, the verse would be turned into the very labelling it records, and the reader would have become the speaker in it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা পাঠে আছে: অতীতের নির্দিষ্ট এক শাসক, যে এক রাসূল থেকে মুখ ফিরিয়ে তাঁর নামে অপবাদ দিয়েছিল, আর এর জন্য পাকড়াও হয়েছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো শাসক, দল বা জাতিকে ফেরাউনের ভূমিকায় বসানোর অধিকার এটা কাউকে দেয় না। প্রতিপক্ষের দিকে যাদুকর, পাগল বা ফেরাউন শব্দ ছুড়ে মারারও না। এভাবে ব্যবহার করলে আয়াতটি যে তকমাবাজির বর্ণনা দেয়, সেটাই আবার ঘটানো হয়। পাঠক তখন নিজেই আয়াতের সেই বক্তার জায়গায় গিয়ে দাঁড়ান।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it; the narration quoted in this passage of Ibn Kathir's abridged English concerns the wind that destroyed 'Ad at 51:41, not Pharaoh. What follows the six words is 51:40: so We seized him and his hosts and cast them into the sea, and he was blameworthy. The surah then moves on to 'Ad and to Thamud at 51:43, sign after sign laid out for the reader who fears the painful punishment and still has time to turn towards the truth.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস যুক্ত করেনি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে এই অংশে যে বর্ণনাটি এসেছে, তা ৫১:৪১ আয়াতে আদ জাতিকে ধ্বংস করা বাতাস নিয়ে, ফেরাউনকে নিয়ে নয়। ছয়টি শব্দের পরে আসে ৫১:৪০ আয়াত: অতঃপর আমি তাকে ও তার বাহিনীকে পাকড়াও করলাম এবং সাগরে নিক্ষেপ করলাম, আর সে ছিল নিন্দনীয়। এরপর সূরাটি চলে যায় আদ জাতির দিকে, তারপর ৫১:৪৩ আয়াতে সামূদের দিকে। নিদর্শনের পর নিদর্শন সাজানো আছে সেই পাঠকের জন্য, যে যন্ত্রণাদায়ক আযাবকে ভয় করে, আর যার হাতে এখনো সত্যের দিকে ফেরার সময় আছে।"
          }
        ]
      }
    ]
  },
  "51:41": {
    "sections": [
      {
        "h": {
          "en": "Fourth in a Roll of Signs",
          "bn": "নিদর্শনের তালিকায় চতুর্থ"
        },
        "p": [
          {
            "en": "Wa fi 'Adin idh arsalna 'alayhimu r-riha l-'aqim: and in 'Ad, when We sent against them the barren wind. Seven Arabic words, and the verse does not repeat the noun it depends on. 51:37 said of the towns of Lut's people, We left therein a sign for those who fear the painful punishment. 51:38 began, and in Musa, and this verse begins, and in 'Ad. The commentators supply the missing word. Al-Qurtubi writes: and We left in 'Ad a sign for whoever reflects. Al-Baghawi has: in the destruction of 'Ad too there is a sign.",
            "bn": "ওয়া ফী ‘আদিন ইয আরসালনা ‘আলাইহিমুর রীহাল ‘আকীম: আর ‘আদের মধ্যেও, যখন আমি তাদের উপর পাঠালাম বন্ধ্যা বাতাস। আরবিতে সাতটি শব্দ। যে বিশেষ্যের উপর বাক্যটা দাঁড়িয়ে, আয়াত তা আর উচ্চারণ করে না। ৫১:৩৭ আয়াতে লূত (আঃ)-এর কওমের জনপদ সম্পর্কে বলা হয়েছিল, যারা যন্ত্রণাদায়ক শাস্তিকে ভয় করে তাদের জন্য আমি সেখানে একটি নিদর্শন রেখে দিলাম। ৫১:৩৮ শুরু হয়েছে ‘আর মূসার মধ্যেও’ বলে, আর এ আয়াত শুরু ‘আর ‘আদের মধ্যেও’ দিয়ে। বাদ পড়া শব্দটা তাফসীরকারেরা পূরণ করে দেন। কুরতুবী লেখেন: আর ‘আদের মধ্যেও আমি চিন্তাশীলের জন্য নিদর্শন রেখে দিলাম। বাগাভী বলেন: ‘আদকে ধ্বংস করার ঘটনাতেও একটি নিদর্শন আছে।"
          },
          {
            "en": "At-Tabari puts it as: in 'Ad also, and in what We did to them, there is a sign and a lesson. The Muyassar speaks of signs and lessons in the matter of 'Ad and their destruction, for whoever reflects. As-Sa'di calls 'Ad the well-known tribe, a great sign, and gives the occasion of the wind: when they denied their prophet Hud (AS). After this run of verses, Ibn Kathir says he has already told these stories in detail under other surahs, as Ma'arif al-Qur'an also says. This article follows them, does not retell the story of 'Ad, and stays with the seven words and the verse after them.",
            "bn": "তাবারীর ভাষায়: ‘আদের মধ্যেও, আর তাদের সঙ্গে আমি যা করেছি তার মধ্যে, নিদর্শন ও শিক্ষা আছে। মুয়াসসার বলে, ‘আদের ব্যাপারে আর তাদের ধ্বংসে চিন্তাশীলের জন্য অনেক নিদর্শন ও শিক্ষা রয়েছে। সা’দী ‘আদকে বলেন সুপরিচিত গোত্র, এক বড় নিদর্শন। বাতাস কখন এসেছিল, তাও তিনি বলেন: যখন তারা নিজেদের নবী হূদ (আঃ)-কে মিথ্যা বলল। এই ধারার আয়াতগুলো শেষ করে ইবন কাসীর জানান, এসব কাহিনি তিনি অন্যান্য সূরার তাফসীরে বিস্তারিত বলে এসেছেন। মাআরিফুল কুরআনও একই কথা বলে। এই লেখাও তাঁদের পথে হাঁটে, ‘আদের কাহিনি নতুন করে বলে না। এখানে থাকবে ওই সাতটি শব্দ, আর তার পরের আয়াতটি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Makes a Wind Barren",
          "bn": "বাতাস বন্ধ্যা হয় কীসে"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss of al-'aqim is short: the wind that does not fertilise trees, and he says the people of interpretation said the like. The reports he gathers fill it out. From Ibn 'Abbas, by one chain: the severe wind that fertilises nothing; by another: it fertilises no tree and stirs up no cloud. From Mujahid: there is no mercy in it and no plant, and it fertilises no plant. From ad-Dahhak: it does not fertilise, and in another report, there is no blessing in it and it fertilises no tree. From Qatada: the wind that makes nothing grow.",
            "bn": "আল-‘আকীমের অর্থ তাবারী নিজে দেন সংক্ষেপে: যে বাতাস গাছে পরাগ মেলায় না, ফল ধরায় না। তিনি জানান, তাফসীরের আলেমরাও এমনই বলেছেন। তাঁর জড়ো করা বর্ণনাগুলো কথাটাকে আরও খুলে দেয়। একটি সনদে ইবন আব্বাস (রাঃ) বলেন: প্রচণ্ড বাতাস, যা কিছুই ফলায় না। আরেক সনদে: কোনো গাছে ফল ধরায় না, কোনো মেঘও জাগায় না। মুজাহিদ বলেন: তাতে রহমত নেই, উদ্ভিদ নেই, কোনো চারায় প্রাণ জাগায় না। দাহহাক বলেন: ফলায় না। তাঁর আরেক বর্ণনায়: তাতে বরকত নেই, গাছেও ফল ধরায় না। কাতাদা বলেন: যে বাতাস কিছুই গজায় না।"
          },
          {
            "en": "The later commentators keep both halves. Al-Baghawi: it has no good and no blessing, fertilises no tree and carries no rain. Al-Qurtubi: it fertilises neither cloud nor tree, and has in it no mercy, no blessing and no benefit. Ibn Kathir: the corrupting wind that produces nothing, as ad-Dahhak, Qatada and others said. The Muyassar: the wind with no blessing in it, which brings no good. As-Sa'di is the briefest of all: the wind in which there is no good.",
            "bn": "পরের যুগের তাফসীরকারেরাও দুটো দিকই ধরে রাখেন। বাগাভী বলেন: তাতে কোনো কল্যাণ নেই, বরকত নেই, গাছে ফল ধরায় না, বৃষ্টিও বয়ে আনে না। কুরতুবীর ভাষায়: মেঘকেও সঞ্চারিত করে না, গাছকেও না, আর তাতে না আছে রহমত, না বরকত, না কোনো উপকার। ইবন কাসীর বলেন: বিনষ্টকারী বাতাস, যা কিছুই জন্ম দেয় না। কথাটি তিনি দাহহাক, কাতাদা ও অন্যদের বলে উল্লেখ করেন। মুয়াসসার বলে: যে বাতাসে বরকত নেই, যা কোনো কল্যাণ আনে না। সবচেয়ে ছোট ব্যাখ্যা সা’দীর: যে বাতাসে কোনো কল্যাণ নেই।"
          },
          {
            "en": "Read together, the glosses describe barrenness in two ways. One is what the wind fails to do: bring rain, raise cloud, fertilise trees, make plants grow. The other is what it lacks: good, blessing, mercy, benefit. Neither strand means a weak wind. Ibn 'Abbas calls it severe and Ibn Kathir calls it corrupting. Its barrenness is not a lack of force. It is force that brings forth nothing.",
            "bn": "সব ব্যাখ্যা পাশাপাশি রাখলে বন্ধ্যাত্বের দুটি দিক চোখে পড়ে। একটা হলো বাতাস যা করে না: বৃষ্টি আনে না, মেঘ জাগায় না, গাছে ফল ধরায় না, চারা গজায় না। আরেকটা হলো তাতে যা নেই: কল্যাণ, বরকত, রহমত, উপকার। কোনোটার মানেই দুর্বল বাতাস নয়। ইবন আব্বাস (রাঃ) একে বলেন প্রচণ্ড, ইবন কাসীর বলেন বিনষ্টকারী। এ বাতাসের বন্ধ্যাত্ব তাই শক্তির অভাব নয়। শক্তি আছে পুরোটাই, শুধু তা থেকে কিছুই জন্মায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Twelve Verses Back",
          "bn": "বারো আয়াত আগের সেই শব্দ"
        },
        "p": [
          {
            "en": "Al-Qurtubi ties the word to its everyday use: from it comes the barren woman, one who does not conceive and does not give birth. A reader of this surah has met that use already. At 51:29 Ibrahim's wife, hearing the angels' tidings of a knowing son, struck her face and said: an old woman, and barren, 'ajuzun 'aqim. The same word now names a wind. The root occurs four times in the Qur'an. Besides these two verses, 42:50 says that Allah makes barren whom He wills, and 22:55 speaks of the punishment of a barren day.",
            "bn": "শব্দটিকে কুরতুবী তার রোজকার ব্যবহারের সঙ্গে জুড়ে দেন: এ থেকেই এসেছে বন্ধ্যা নারী, যে গর্ভধারণ করে না, সন্তান জন্ম দেয় না। এ সূরার পাঠক শব্দটির এই ব্যবহার আগেই দেখে এসেছেন। ৫১:২৯ আয়াতে ফেরেশতারা জ্ঞানী এক পুত্রের সুসংবাদ দিলে ইবরাহীম (আঃ)-এর স্ত্রী নিজের মুখে চাপড় দিয়ে বলেছিলেন: আমি তো বুড়ি, তার উপর বন্ধ্যা, ‘আজূযুন ‘আকীম। সেই শব্দই এখন একটি বাতাসের নাম। কুরআনে এই ধাতু এসেছে চারটি আয়াতে। এ দুটি আয়াত ছাড়া ৪২:৫০ বলে, আল্লাহ যাকে চান বন্ধ্যা করে দেন। আর ২২:৫৫ আয়াতে আছে এক বন্ধ্যা দিনের শাস্তির কথা।"
          },
          {
            "en": "Placed side by side, the two uses in this surah run in opposite directions. In the first, a woman who called herself barren was given a son, and the angels answered her wonder at 51:30: thus has your Lord said. In the second, a wind that should have carried rain was sent emptied of it. In both the outcome came from the same Lord. 42:50 says the same in a single clause, and goes on: He is Knowing and Able. Fruitfulness is not owned by a womb, and rain is not owned by the wind.",
            "bn": "এ সূরার দুটি ব্যবহার পাশাপাশি রাখলে দেখা যায়, তারা চলেছে উল্টো দিকে। প্রথমটিতে যে নারী নিজেকে বন্ধ্যা বলেছিলেন, তাঁকে পুত্র দেওয়া হলো। ৫১:৩০ আয়াতে তাঁর বিস্ময়ের জবাবে ফেরেশতারা বললেন: তোমার রব এমনটাই বলেছেন। দ্বিতীয়টিতে যে বাতাসের বৃষ্টি বয়ে আনার কথা, তাকে পাঠানো হলো বৃষ্টিশূন্য করে। দুই ক্ষেত্রেই ফল এসেছে একই রবের কাছ থেকে। ৪২:৫০ আয়াত একই কথা বলে এক বাক্যে, তারপর যোগ করে: তিনি সর্বজ্ঞ, সর্বশক্তিমান। সন্তান জন্মানো গর্ভের নিজের হাতে নয়। বৃষ্টিও বাতাসের নিজের সম্পদ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Surah's Opening Winds",
          "bn": "সূরার শুরুর বাতাস"
        },
        "p": [
          {
            "en": "Adh-Dhariyat takes its name from its first word. The Muyassar explains the opening oaths: Allah swears by the winds that stir up dust, then by the clouds that carry a great weight of water. So the surah begins with wind doing its usual work, lifting and carrying, and the load it carries is rain. Forty verses later it names a wind sent with nothing to carry. The pairing is the reader's observation, not a commentator's, but the commentators on this verse draw the same contrast between the two kinds of wind.",
            "bn": "আয-যারিয়াত নামটা এসেছে সূরার প্রথম শব্দ থেকে। শুরুর কসমগুলোর ব্যাখ্যায় মুয়াসসার বলে: আল্লাহ কসম করছেন সেই বাতাসের, যা ধুলো উড়িয়ে নেয়। তারপর সেই মেঘের, যা বয়ে বেড়ায় পানির বিপুল ভার। সূরার শুরুতে তাই বাতাস করছে তার চেনা কাজ: তুলে নেওয়া, বয়ে নেওয়া। আর বোঝাটা হলো বৃষ্টি। চল্লিশ আয়াত পরে নাম এল এমন এক বাতাসের, যাকে পাঠানো হয়েছে বইবার মতো কিছু না দিয়ে। এই জোড়া মেলানোটা পাঠকের নিজের পর্যবেক্ষণ, কোনো তাফসীরকারের নয়। তবে এ আয়াতের তাফসীরকারেরা দুই রকম বাতাসের এই তফাতটাই টানেন।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, sets them side by side. Allah sends the wind as good news ahead of His mercy, and by it gives life to root and tree. This one fertilises nothing and gives life to nothing. It is barren, with no good in it at all, only punishment. Then he recited 15:22: and We sent the winds fertilising. Qatada, also in at-Tabari, says that among the winds is one that is barren and a punishment when it is sent, and among them is a mercy by which Allah raises clouds and sends down rain.",
            "bn": "তাবারীর তাফসীরে ইবন যায়দ দুটিকে পাশাপাশি রাখেন। আল্লাহ বাতাস পাঠান তাঁর রহমতের আগে আগে সুসংবাদ হিসেবে, আর তা দিয়ে শিকড় ও গাছে প্রাণ জাগান। কিন্তু এ বাতাস কিছুই ফলায় না, কিছুতে প্রাণও দেয় না। এটা বন্ধ্যা, তাতে কল্যাণের ছিটেফোঁটাও নেই, আছে শুধু শাস্তি। তারপর তিনি তিলাওয়াত করেন ১৫:২২: আর আমি ফলদায়ী বাতাস পাঠাই। তাবারীতে কাতাদার বক্তব্যও একই সুরে: কিছু বাতাস পাঠানো হলে বন্ধ্যা হয়, শাস্তি হয়ে আসে। আর কিছু বাতাস রহমত, যা দিয়ে আল্লাহ মেঘ জাগান আর বৃষ্টি নামান।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Names for One Wind",
          "bn": "এক বাতাসের চার নাম"
        },
        "p": [
          {
            "en": "The verse says what the wind did, not where it blew from, and the early authorities named it differently. Al-Qurtubi lists the views and settles none of them. Some said it was the janub, the south wind. Muqatil said it was the dabur, and al-Qurtubi points to the narration in the Sahih. Ibn 'Abbas said it was an-nakba'. Ibn Abi Najih related from Mujahid that it was the saba. Al-Qurtubi closes the list with: and Allah knows best. Four names stand there for one wind, each with a name behind it.",
            "bn": "বাতাসটা কী করেছিল, আয়াত তা বলে। কোন দিক থেকে বয়েছিল, তা বলে না। আর প্রথম যুগের আলেমরা এর নাম দিয়েছেন ভিন্ন ভিন্ন। কুরতুবী মতগুলো তালিকা করে দেন, কোনোটির পক্ষে রায় দেন না। কেউ বলেছেন, এটা জানূব, দক্ষিণা বাতাস। মুকাতিল বলেছেন দাবূর, আর কুরতুবী এখানে সহীহ গ্রন্থের বর্ণনার দিকে ইশারা করেন। ইবন আব্বাস (রাঃ) বলেছেন নাকবা। ইবন আবী নাজীহ মুজাহিদ থেকে বর্ণনা করেছেন, এটা ছিল সাবা। তালিকা শেষ করে কুরতুবী লেখেন: আল্লাহই ভালো জানেন। এক বাতাসের জন্য চারটি নাম, প্রতিটির পেছনে একজন করে বর্ণনাকারী।"
          },
          {
            "en": "At-Tabari gives only the janub among these names, by two reports. In one, Sa'id ibn al-Musayyib used to say that the barren wind is the janub. In the other, Ibn Abi Dhi'b reports it from his maternal uncle, al-Harith ibn 'Abd ar-Rahman, as al-Harith's own gloss. Al-Qurtubi has the same pair, Ibn Abi Dhi'b from al-Harith, but he gives the words as the Prophet's ﷺ: the barren wind is the janub. Neither commentator grades the line, so this article does not present it as a hadith.",
            "bn": "এসব নামের মধ্যে তাবারী শুধু জানূবের কথা আনেন, দুটি বর্ণনায়। একটিতে সা‘ঈদ ইবনুল মুসায়্যিব বলতেন, বন্ধ্যা বাতাস হলো জানূব। অন্যটিতে ইবন আবী যি’ব তাঁর মামা হারিস ইবন আবদির রহমান থেকে কথাটি বর্ণনা করেন, হারিসের নিজের ব্যাখ্যা হিসেবে। কুরতুবীর কাছেও একই জুটি আছে, ইবন আবী যি’ব থেকে হারিস। কিন্তু তিনি কথাটি এনেছেন নবী ﷺ-এর বাণী হিসেবে: বন্ধ্যা বাতাস হলো জানূব। দুই তাফসীরকারের কেউই এ সূত্রের মান উল্লেখ করেননি। তাই এই লেখা একে হাদিস হিসেবে পেশ করছে না।"
          },
          {
            "en": "The abridged English Ibn Kathir weighs the matter in a single move. It reports that Sa'id ibn al-Musayyib and others said the barren wind was the south wind, and then sets against it the narration in the Sahih naming the dabur. Al-Qurtubi lists without choosing; Ibn Kathir lets the Sahih narration answer the janub. The difference is kept here as a difference. Whatever its direction, the verse itself is concerned with what the wind was empty of and who sent it.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বিষয়টা মাপে এক চালে। সেখানে আছে, সা‘ঈদ ইবনুল মুসায়্যিব ও অন্যরা বলেছেন বন্ধ্যা বাতাস ছিল দক্ষিণা বাতাস। তারপর এর বিপরীতে রাখা হয়েছে সহীহ গ্রন্থের সেই বর্ণনা, যেখানে নাম আছে দাবূরের। কুরতুবী তালিকা দেন, কিছু বেছে নেন না। আর ইবন কাসীর জানূবের মতের জবাব হিসেবে সহীহ বর্ণনাটিকে সামনে আনেন। মতভেদটা এখানে মতভেদ হিসেবেই থাকল। বাতাস যে দিক থেকেই আসুক, আয়াতের আগ্রহ অন্য জায়গায়: বাতাসটা কী থেকে শূন্য ছিল, আর কে তাকে পাঠিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid on Both Sides",
          "bn": "দুই দিকেই মুজাহিদ"
        },
        "p": [
          {
            "en": "The narration the Sahih carries comes from Ibn 'Abbas, and it sets two winds side by side: the saba, by which the Prophet ﷺ was helped, and the dabur, the westerly wind, by which 'Ad was destroyed. Its wording is in the reflection on 41:16. Al-Bukhari records it in his Sahih as number 1035, and Muslim records it in his Sahih as number 900, also from Ibn 'Abbas. The abridged English Ibn Kathir glosses the saba as the easterly wind. The narration itself does not mention 51:41. The link to this verse is made by the commentators: al-Qurtubi beside Muqatil's view, Qatada in at-Tabari, and Ibn Kathir.",
            "bn": "সহীহ গ্রন্থের বর্ণনাটি ইবন আব্বাস (রাঃ) থেকে। তাতে দুটি বাতাস পাশাপাশি আসে: সাবা, যা দিয়ে নবী ﷺ সাহায্য পেয়েছেন, আর দাবূর, অর্থাৎ পশ্চিমা বাতাস, যাতে ‘আদ ধ্বংস হয়েছে। এর পুরো ভাষ্য আছে ৪১:১৬ আয়াতের আলোচনায়। বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন, নম্বর ১০৩৫। মুসলিমও তাঁর সহীহ গ্রন্থে ইবন আব্বাস (রাঃ) থেকেই এনেছেন, নম্বর ৯০০। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ সাবার অর্থ করে পূবালি বাতাস। বর্ণনাটিতে ৫১:৪১ আয়াতের উল্লেখ নেই। আয়াতের সঙ্গে একে জুড়েছেন তাফসীরকারেরা: মুকাতিলের মতের পাশে কুরতুবী, তাবারীর তাফসীরে কাতাদা, আর ইবন কাসীর।"
          },
          {
            "en": "Qatada introduces it in at-Tabari with the words: it was mentioned to us that the Messenger of Allah ﷺ used to say. At-Tabari follows it with a chain from Qatada to Ibn 'Abbas, with the like of it. One detail sits beside al-Qurtubi's list without comment. In al-Bukhari's chain the narration passes through Mujahid, from Ibn 'Abbas. Yet al-Qurtubi relays from Mujahid, through Ibn Abi Najih, that the barren wind was the saba, the very wind the narration names as the Prophet's ﷺ help. Al-Qurtubi does not remark on it, and this article does not resolve it.",
            "bn": "তাবারীর তাফসীরে কাতাদা বর্ণনাটি শুরু করেন এভাবে: আমাদের কাছে উল্লেখ করা হয়েছে যে আল্লাহর রাসূল ﷺ বলতেন। এরপর তাবারী কাতাদা থেকে ইবন আব্বাস (রাঃ) পর্যন্ত একটি সনদ এনে বলেন, এরই অনুরূপ। একটা খুঁটিনাটি কুরতুবীর তালিকার পাশে চুপচাপ পড়ে থাকে। বুখারীর সনদে বর্ণনাটি এসেছে মুজাহিদের মাধ্যমে, ইবন আব্বাস (রাঃ) থেকে। অথচ কুরতুবী ইবন আবী নাজীহের সূত্রে মুজাহিদ থেকে আনেন, বন্ধ্যা বাতাস ছিল সাবা। আর বর্ণনায় সাবাকেই বলা হয়েছে নবী ﷺ-এর সাহায্যের বাতাস। কুরতুবী এ নিয়ে কিছু বলেন না। এই লেখাও এর মীমাংসা করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Dry Stalks Under the Feet",
          "bn": "পায়ে মাড়ানো শুকনো খড়"
        },
        "p": [
          {
            "en": "The next verse, 51:42, says what the barren wind left: it left nothing it came upon but that it made it like ar-ramim. At-Tabari defines the word from the speech of the Arabs: ramim is the plant growth of the earth that has dried out and been trampled. Ibn 'Abbas and Mujahid, in at-Tabari's reports, both say: like the thing that has perished. Qatada says: like the ramim of trees. The Muyassar renders it as the worn-out thing, and the abridged English Ibn Kathir as something rotten and destroyed.",
            "bn": "পরের আয়াত ৫১:৪২ জানায়, বন্ধ্যা বাতাস কী রেখে গেল: যার উপর দিয়ে গেছে, তার কিছুই সে ছাড়েনি, সবকিছুকে বানিয়ে দিয়েছে আর-রামীমের মতো। শব্দটির সংজ্ঞা তাবারী দেন আরবদের ভাষা থেকে: রামীম হলো মাটির সেই উদ্ভিদ, যা শুকিয়ে গেছে আর পায়ের নিচে মাড়ানো হয়েছে। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) ও মুজাহিদ দুজনেই বলেন: ধ্বংস হয়ে যাওয়া জিনিসের মতো। কাতাদা বলেন: গাছের রামীমের মতো। মুয়াসসার এর অর্থ করে জীর্ণ জিনিস, আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে পচে যাওয়া, বিনষ্ট জিনিস।"
          },
          {
            "en": "The two verses fit each other closely. The glosses on 51:41 said the wind would fertilise no tree and make no plant grow; the glosses on 51:42 say that what it touched became like dried, trampled plants and the remains of trees. A wind with no life to give left behind the look of growth that has died. The same root appears in only one other verse, 36:78, where a denier asks who will give life to bones once they are ramim. The answer there, in 36:79, is that the One who made them the first time will give them life.",
            "bn": "দুটি আয়াত একে অপরের সঙ্গে খুব মিলে যায়। ৫১:৪১-এর ব্যাখ্যায় বলা হয়েছিল, এ বাতাস কোনো গাছে ফল ধরায় না, কোনো চারা গজায় না। আর ৫১:৪২-এর ব্যাখ্যা বলছে, সে যা ছুঁয়েছে তা হয়ে গেছে শুকনো মাড়ানো খড় আর গাছের ধ্বংসাবশেষের মতো। যে বাতাসের দেওয়ার মতো কোনো প্রাণ ছিল না, সে পেছনে রেখে গেল মরে যাওয়া সবুজের চেহারা। এই ধাতু কুরআনে আর মাত্র একটি আয়াতে আছে, ৩৬:৭৮। সেখানে এক অবিশ্বাসী প্রশ্ন তোলে, হাড় যখন রামীম হয়ে যাবে, তখন কে তাতে প্রাণ দেবে? ৩৬:৭৯ আয়াতে জবাব: যিনি প্রথমবার বানিয়েছেন, তিনিই প্রাণ দেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "For Whoever Reflects",
          "bn": "যে ভেবে দেখে, তার জন্য"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: a wind sent upon 'Ad, a people of the past who, as as-Sa'di puts it, denied their prophet Hud (AS). It licenses nothing against any living person or community. It does not identify 'Ad with any people of today, and it gives no one standing to call a storm, a drought or a dust wind that strikes others a punishment upon them. The judgment it reports is Allah's, about one people, and the Qur'an has told it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত শুধু সেটুকুই বর্ণনা করে, যা কুরআন বর্ণনা করেছে: ‘আদের উপর পাঠানো এক বাতাস। সা’দীর ভাষায়, তারা নিজেদের নবী হূদ (আঃ)-কে মিথ্যা বলেছিল। তারা অতীতের একটি জাতি। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজকের কোনো জাতিকে এ আয়াত ‘আদ বলে চিহ্নিত করে না। অন্যের উপর ঝড়, খরা বা ধুলোর বাতাস এলে সেটাকে তাদের শাস্তি বলে ঘোষণা করার অধিকারও কাউকে দেয় না। এখানে যে ফয়সালার খবর, তা আল্লাহর, একটি জাতিকে নিয়ে, আর তা জানিয়েছে কুরআন।"
          },
          {
            "en": "What the verse asks is reflection, and the commentators say for whom: a sign for whoever reflects, in al-Qurtubi and the Muyassar, and in 51:37, for those who fear the painful punishment. Read that way, the barren wind sends the reader back to the ordinary wind. Ibn Zayd called it good news sent ahead of mercy, and it comes every day unasked. The question the verse leaves is personal. Is the air that carries rain to my fields received with thanks? And is there anything in my own effort that has force and noise but brings forth nothing?",
            "bn": "আয়াত চায় ভাবনা। কার জন্য, তাফসীরকারেরা তাও বলেন। কুরতুবী আর মুয়াসসারের ভাষায়, যে ভেবে দেখে তার জন্য নিদর্শন। আর ৫১:৩৭ আয়াতের ভাষায়, যারা যন্ত্রণাদায়ক শাস্তিকে ভয় করে তাদের জন্য। এভাবে পড়লে বন্ধ্যা বাতাস পাঠককে ফিরিয়ে নেয় সাধারণ বাতাসের কাছে। ইবন যায়দ তাকে বলেছেন রহমতের আগে পাঠানো সুসংবাদ, আর সেটা আসে রোজ, না চাইতেই। আয়াত যে প্রশ্ন রেখে যায়, তা একান্ত নিজের। আমার খেতে বৃষ্টি বয়ে আনা বাতাসকে কি আমি শুকরিয়ার সঙ্গে গ্রহণ করি? আর আমার নিজের চেষ্টায় কি এমন কিছু আছে, যাতে জোর আছে, শব্দ আছে, অথচ কিছুই জন্মায় না?"
          }
        ]
      }
    ]
  },
  "51:44": {
    "sections": [
      {
        "h": {
          "en": "Eight Words After the Respite",
          "bn": "অবকাশের পরে আটটি শব্দ"
        },
        "p": [
          {
            "en": "Fa-'ataw 'an amri rabbihim fa-akhadhat-humu s-sa'iqatu wa hum yanzurun: but they defied the command of their Lord, so the thunderbolt seized them while they looked on. In Arabic it is eight words, and it completes a sentence that 51:43 began: and in Thamud, when they were told, enjoy yourselves until a time. The surah has been setting out signs in the fates of earlier peoples, and here the sign of Thamud reaches its end.",
            "bn": "ফা'আতাও 'আন আমরি রাব্বিহিম ফাআখাযাতহুমুস সা'ইকাতু ওয়া হুম ইয়ানযুরূন: কিন্তু তারা তাদের রবের আদেশ অমান্য করল, ফলে তাদের চোখের সামনেই বজ্রাঘাত তাদের পাকড়াও করল। আরবিতে মোট আটটি শব্দ। ৫১:৪৩ আয়াতে যে বাক্য শুরু হয়েছিল, এখানে তা শেষ হয়: আর সামূদের মধ্যেও নিদর্শন আছে, যখন তাদের বলা হয়েছিল, একটা সময় পর্যন্ত ভোগ করে নাও। আগের জাতিগুলোর পরিণতিতে সূরাটি একের পর এক নিদর্শন দেখিয়ে আসছে। সামূদের নিদর্শন এসে থামে এই আয়াতে।"
          },
          {
            "en": "Two particles of fa carry the verse. The first joins the defiance to the respite: they were told to enjoy themselves, and they defied. The second joins the seizing to the defiance: they defied, so it took them. The commentators read for this article report no occasion of revelation for the verse, so its setting is simply its place in the passage. The next verse, 51:45, adds that they could not rise and could not defend themselves; it is only pointed to here.",
            "bn": "আয়াতটি দাঁড়িয়ে আছে দুটি 'ফা'-এর উপর। প্রথমটি অবকাশের সঙ্গে অবাধ্যতাকে জুড়ে দেয়: তাদের ভোগ করতে বলা হলো, আর তারা অমান্য করল। দ্বিতীয়টি অবাধ্যতার সঙ্গে পাকড়াওকে জোড়ে: তারা অমান্য করল, তাই শাস্তি তাদের ধরল। এ লেখার জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিতে এ আয়াতের শানে নুযূল নেই। তাই আয়াতটির প্রেক্ষাপট হলো এই অংশে তার অবস্থান। পরের আয়াত ৫১:৪৫ জানায়, তারা উঠে দাঁড়াতে পারেনি, আত্মরক্ষাও করতে পারেনি। সে আয়াতের দিকে এখানে শুধু ইঙ্গিত করা হলো।"
          },
          {
            "en": "Thamud have met this reading before. 50:12 and 50:13 placed them in the roll of peoples who denied before them, and 51:39 and 51:41, on Pharaoh and on 'Ad, have articles of their own, so none of that is repeated here. The surah returns at 51:52 to what earlier peoples said to their messengers. This article stays with four words: hin from the verse before, and 'ataw, as-sa'iqa and yanzurun from this verse.",
            "bn": "সামূদের দেখা আগেও মিলেছে। ৫০:১২ ও ৫০:১৩ আয়াত তাদের রেখেছে আগের অস্বীকারকারী জাতিগুলোর তালিকায়। ফেরাউন আর 'আদকে নিয়ে ৫১:৩৯ ও ৫১:৪১ আয়াতের আলাদা লেখা আছে, তাই সেসব কথা এখানে আর তোলা হলো না। আগের জাতিগুলো তাদের রাসূলদের কী বলেছিল, সূরাটি সে কথায় ফিরবে ৫১:৫২ আয়াতে। এ লেখা থাকবে চারটি শব্দ নিয়ে: আগের আয়াতের 'হীন', আর এই আয়াতের 'আতাও', আস-সা'ইকা ও ইয়ানযুরূন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lifespan or Three Days",
          "bn": "গোটা জীবন, নাকি তিন দিন"
        },
        "p": [
          {
            "en": "Tamatta'u hatta hin: enjoy yourselves until a time. The verse before this one leaves the time unnamed, and the commentators fill it in two ways. Ibn Kathir quotes Ibn Jarir, that is at-Tabari, as saying it means until the time your lifespans run out. Al-Muyassar puts it the same way: make use of your lives until your terms come to an end. On this reading the words describe an ordinary respite, the length of a life, inside which they were free to choose.",
            "bn": "তামাত্তা'ঊ হাত্তা হীন: একটা সময় পর্যন্ত ভোগ করে নাও। আগের আয়াত সময়টার নাম বলেনি, তাফসীরকারেরা তা পূরণ করেছেন দুইভাবে। ইবন কাসীর ইবন জারীর, অর্থাৎ তাবারীর কথা উদ্ধৃত করেন: এর মানে, যতদিন না তোমাদের আয়ু ফুরিয়ে যায়। মুয়াসসারও একই কথা বলে: আয়ু শেষ হওয়া পর্যন্ত জীবনকে কাজে লাগাও। এই পাঠে কথাটি এক সাধারণ অবকাশের বর্ণনা, একটা গোটা জীবনের দৈর্ঘ্য। তার ভেতরে বেছে নেওয়ার স্বাধীনতা তাদের ছিল।"
          },
          {
            "en": "Ibn Kathir himself then reads the verse beside 41:17, where Thamud were guided but preferred blindness, so the thunderbolt of humiliating punishment seized them. He explains that they waited for the punishment three days, and it came to them on the morning of the fourth day, early in the day. At-Tabari, on this verse, brings Mujahid saying that Thamud were promised the punishment three days before it fell. Al-Baghawi says the thunderbolt seized them after the three days had passed.",
            "bn": "এরপর ইবন কাসীর নিজে আয়াতটি পড়েন ৪১:১৭ আয়াতের পাশে রেখে। সেখানে আছে, সামূদকে পথ দেখানো হয়েছিল, কিন্তু তারা হেদায়েতের চেয়ে অন্ধত্বকে বেশি পছন্দ করল, ফলে অপমানজনক শাস্তির বজ্রাঘাত তাদের ধরল। তিনি ব্যাখ্যা করেন, তারা তিনটি দিন শাস্তির অপেক্ষায় ছিল, আর তা এল চতুর্থ দিনের ভোরে, দিনের একেবারে শুরুতে। তাবারী এ আয়াতে মুজাহিদের বর্ণনা আনেন: শাস্তি নামার তিন দিন আগেই সামূদকে তার ওয়াদা দেওয়া হয়েছিল। বাগাভী বলেন, তিন দিন পার হওয়ার পর বজ্রাঘাত তাদের পাকড়াও করে।"
          },
          {
            "en": "In 11:65 comes the same verb, tamatta'u, when Salih (AS), after the she-camel is hamstrung, tells them to enjoy themselves in their homes for three days. Al-Qurtubi makes the link one verse earlier. On 51:43 he explains the time as three days, as in Surah Hud, and then adds, under it is said, another sense: accept Islam and enjoy yourselves until your terms are done. The reflection on 11:65 takes up those three days. This article leaves both standing: the respite of a lifetime, and a respite of three days after the deed. Either way this verse opens with fa, and what fills the respite is defiance.",
            "bn": "পাঠক খেয়াল করবেন, ১১:৬৫ আয়াতেও একই ক্রিয়া তামাত্তা'ঊ এসেছে। সেখানে উষ্ট্রীটির পা কেটে ফেলার পর সালিহ (আঃ) তাদের বলেন, নিজেদের ঘরে তিনটি দিন ভোগ করে নাও। কুরতুবী এ যোগসূত্রটি টানেন এক আয়াত আগে। ৫১:৪৩ আয়াতে তিনি সময়টার অর্থ করেন তিন দিন, যেমন সূরা হূদে আছে। এরপর 'বলা হয়েছে' বলে আরেকটি অর্থ যোগ করেন: ইসলাম গ্রহণ করো, আর আয়ু শেষ হওয়া পর্যন্ত ভোগ করো। ওই তিন দিনের আলোচনা আছে ১১:৬৫ আয়াতে। এ লেখা দুটোকেই রেখে দিচ্ছে: গোটা জীবনের অবকাশ, আর সেই কাজের পরে তিন দিনের অবকাশ। যেভাবেই পড়ি, এই আয়াত শুরু হয় 'ফা' দিয়ে, আর অবকাশটা ভরে ওঠে অবাধ্যতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning From the Command",
          "bn": "আদেশ থেকে মুখ ফেরানো"
        },
        "p": [
          {
            "en": "Fa-'ataw 'an amri rabbihim. At-Tabari explains the verb through Ibn Zayd: al-'ati is the disobedient one who abandons the command of Allah. Al-Muyassar keeps to a single verb, they disobeyed the command of their Lord. Al-Qurtubi makes it concrete. They went against the command of Allah, he says, and hamstrung the she-camel. On his reading the defiance was not only a mood but a deed, done to the very sign they had been told to leave alone.",
            "bn": "ফা'আতাও 'আন আমরি রাব্বিহিম। তাবারী ক্রিয়াটি ব্যাখ্যা করেন ইবন যায়দের কথা দিয়ে: 'আতী হলো সেই নাফরমান, যে আল্লাহর আদেশ ছেড়ে দেয়। মুয়াসসার এক কথায় সারে: তারা রবের আদেশ অমান্য করল। কুরতুবী বিষয়টাকে চোখের সামনে এনে দেন। তাঁর ভাষায়, তারা আল্লাহর আদেশের বিরোধিতা করল এবং উষ্ট্রীটির পা কেটে ফেলল। তাঁর পাঠে অবাধ্যতা শুধু মনের ভাব ছিল না, ছিল একটা কাজ। আর সেই কাজটা করা হয়েছিল ঠিক সেই নিদর্শনের উপর, যাকে ছেড়ে দিতে বলা হয়েছিল।"
          },
          {
            "en": "The Qur'an itself joins the two. In 7:77 the same three words, wa-'ataw 'an amri rabbihim, follow directly on fa-'aqaru n-naqa, so they hamstrung the she-camel; that verse has its own article, and this one only points to it. The preposition 'an, away from, gives the defiance a direction: it was a turning away from a command, not ignorance of one. And the command is named as their Lord's, so the verse leaves no doubt whose word they turned from.",
            "bn": "কুরআন নিজেও দুটি কথাকে পাশাপাশি রেখেছে। ৭:৭৭ আয়াতে হুবহু এই তিনটি শব্দ, ওয়া'আতাও 'আন আমরি রাব্বিহিম, এসেছে ঠিক ফা'আকারুন নাকা, অর্থাৎ তারা উষ্ট্রীটির পা কেটে ফেলল, কথাটির পরেই। সে আয়াতের আলাদা লেখা আছে, এখানে শুধু তার দিকে ইঙ্গিত করা হলো। 'আন অব্যয়টির অর্থ ‘থেকে সরে’। এই অব্যয় অবাধ্যতাকে একটা দিক দেয়। তারা আদেশ জানত না, ব্যাপারটা এমন নয়। তারা জেনেশুনে আদেশ থেকে মুখ ফিরিয়েছিল। আর আদেশটাকে বলা হয়েছে তাদের রবের আদেশ। কার কথা থেকে তারা মুখ ফেরাল, আয়াত তাতে কোনো সন্দেহ রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sudden, Death, or a Shout",
          "bn": "আকস্মিক আঘাত, মৃত্যু, নাকি চিৎকার"
        },
        "p": [
          {
            "en": "Fa-akhadhat-humu s-sa'iqa: so the sa'iqa seized them. At-Tabari glosses it as the sa'iqa of punishment, coming suddenly, and says the people of interpretation held the like. Al-Muyassar uses the same pairing, the sa'iqa of punishment. Al-Baghawi reports Ibn 'Abbas (RA) as saying it is death, and Muqatil as saying it means the punishment, and he adds that a sa'iqa is any destroying punishment. Al-Qurtubi begins with death, then gives, under it is said, that it is every destroying punishment.",
            "bn": "ফাআখাযাতহুমুস সা'ইকা: ফলে সা'ইকা তাদের পাকড়াও করল। তাবারীর ব্যাখ্যায় এটি শাস্তির সা'ইকা, যা হঠাৎ এসে পড়ে। তিনি বলেন, তাফসীরকারেরাও এমনই বলেছেন। মুয়াসসারও একই জোড় ব্যবহার করে: শাস্তির সা'ইকা। বাগাভী ইবন আব্বাস (রাঃ)-এর বরাতে বলেন, এর মানে মৃত্যু। মুকাতিলের বরাতে বলেন, এর মানে শাস্তি। সঙ্গে যোগ করেন, সা'ইকা হলো যেকোনো ধ্বংসকারী শাস্তি। কুরতুবী শুরু করেন মৃত্যু দিয়ে। তারপর 'বলা হয়' কথাটি জুড়ে আনেন যে, এটি প্রতিটি ধ্বংসকারী শাস্তি।"
          },
          {
            "en": "Al-Qurtubi also quotes al-Husayn ibn Waqid: every sa'iqa in the Qur'an is punishment. Then he adds a further sense, that the sa'iqa is also the cry of punishment, and refers back to what he wrote in al-Baqara and elsewhere. As-Sa'di goes straight to that sense: the sa'iqa here, he says, is the great shout that destroyed them. So one word gathers several glosses in the sources read for this verse: a sudden punishment, death, any destroying punishment, and a shout.",
            "bn": "কুরতুবী হুসাইন ইবন ওয়াকিদের কথাও উদ্ধৃত করেন: কুরআনে যত জায়গায় সা'ইকা এসেছে, সবখানে তা শাস্তি। এরপর তিনি আরেকটি অর্থ যোগ করেন: সা'ইকা শাস্তির চিৎকারকেও বলে। এ বিষয়ে সূরা বাকারা ও অন্যান্য জায়গায় যা লিখেছেন, সেদিকে তিনি ফিরিয়ে দেন। সা'দী সরাসরি এই অর্থেই যান। তাঁর মতে এখানে সা'ইকা মানে সেই প্রচণ্ড চিৎকার, যা তাদের ধ্বংস করে দিয়েছিল। এ আয়াতের জন্য পড়া উৎসগুলোতে তাই একটি শব্দে কয়েকটি ব্যাখ্যা জমা হয়েছে: আকস্মিক শাস্তি, মৃত্যু, যেকোনো ধ্বংসকারী শাস্তি, আর চিৎকার।"
          },
          {
            "en": "The commentators set these glosses side by side and do not rank them, and this article does not rank them either. Al-Qurtubi is the one who holds three together in a single entry: death first, then any destroying punishment, then the cry. What none of them does is read the word as a weather report. Each gloss is about a punishment sent upon a people after a warning, not about lightning as an event of nature, and that point will matter again before the article ends.",
            "bn": "তাফসীরকারেরা এই ব্যাখ্যাগুলো পাশাপাশি রেখেছেন, কোনোটিকে অন্যটির উপরে তোলেননি। এ লেখাও তোলে না। একই আলোচনায় তিনটি অর্থ একসঙ্গে ধরে রেখেছেন কুরতুবী: আগে মৃত্যু, তারপর যেকোনো ধ্বংসকারী শাস্তি, তারপর চিৎকার। তবে কেউই শব্দটাকে আবহাওয়ার খবর হিসেবে পড়েননি। প্রতিটি ব্যাখ্যা এমন এক শাস্তির কথা বলে, যা সতর্ক করার পর একটি জাতির উপর পাঠানো হয়েছিল। প্রকৃতির নিয়মে পড়া বজ্রপাতের কথা এগুলো বলে না। লেখার শেষ দিকে এ কথাটা আবার কাজে লাগবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Quake, Cry and Overwhelming",
          "bn": "ভূমিকম্প, চিৎকার, প্রলয়"
        },
        "p": [
          {
            "en": "The Qur'an names Thamud's end with more than one word. In 7:78 it is ar-rajfa, the quake, that seized them. In 11:67 it is as-sayha, the cry, and in 54:31 a single cry sent upon them. In 69:5 they were destroyed bi-t-taghiya, by the overwhelming. And in 41:17, the verse Ibn Kathir set beside this one, it is sa'iqat al-'adhab al-hun, the thunderbolt of humiliating punishment. Several of these verses have articles of their own, so they are pointed to here, not retold.",
            "bn": "সামূদের পরিণতির কথা কুরআন একাধিক শব্দে বলেছে। ৭:৭৮ আয়াতে যা তাদের ধরেছিল, তা আর-রাজফা, ভূমিকম্প। ১১:৬৭ আয়াতে আস-সাইহা, চিৎকার, আর ৫৪:৩১ আয়াতে তাদের উপর পাঠানো একটিমাত্র চিৎকার। ৬৯:৫ আয়াতে বলা হয়েছে, তাদের ধ্বংস করা হয়েছিল আত-তাগিয়া দিয়ে, সীমা ছাড়ানো প্রলয় দিয়ে। আর ৪১:১৭ আয়াতে, যা ইবন কাসীর এ আয়াতের পাশে রেখেছেন, আছে সা'ইকাতুল 'আযাবিল হূন, অপমানজনক শাস্তির বজ্রাঘাত। এসব আয়াতের কয়েকটির আলাদা লেখা আছে, তাই এখানে সেগুলোর দিকে শুধু ইঙ্গিত করা হলো।"
          },
          {
            "en": "The glosses on this verse touch that range at one point. As-Sa'di's great shout and al-Qurtubi's cry of punishment bring the word sa'iqa close to the sayha of 11:67 and 54:31. Beyond that, the commentaries fetched for this verse do not say how the quake, the cry and the thunderbolt fit together, and this article does not supply an account they do not give. More than once, though, the Qur'an names the cause beside the end: in 41:17 it was for what they used to earn, and in 11:67 the cry took those who had done wrong.",
            "bn": "এ আয়াতের ব্যাখ্যাগুলো ওই শব্দগুলোর একটিকে ছুঁয়ে যায়। সা'দীর 'প্রচণ্ড চিৎকার' আর কুরতুবীর 'শাস্তির চিৎকার' সা'ইকা শব্দটিকে ১১:৬৭ ও ৫৪:৩১ আয়াতের সাইহার কাছে নিয়ে আসে। এর বেশি কিছু এ আয়াতের জন্য পড়া তাফসীরগুলো বলেনি। ভূমিকম্প, চিৎকার আর বজ্রাঘাত কীভাবে মেলে, সে ব্যাখ্যা তারা দেয়নি। যে ব্যাখ্যা তারা দেয়নি, এ লেখাও তা বানিয়ে দেবে না। তবে কুরআন একাধিকবার পরিণতির পাশে কারণটাও বলে দিয়েছে। ৪১:১৭ আয়াতে তা ছিল তাদের কৃতকর্মের কারণে, আর ১১:৬৭ আয়াতে চিৎকার ধরেছিল তাদের, যারা জুলুম করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "With the Alif or Without",
          "bn": "আলিফসহ, নাকি আলিফ ছাড়া"
        },
        "p": [
          {
            "en": "The word itself has a second reading. At-Tabari reports that the readers of the great cities, except al-Kisa'i, read as-sa'iqa, with the alif. He relates, with a chain through 'Amr ibn Maymun al-Awdi, that 'Umar ibn al-Khattab (RA) read as-sa'qa, without the alif, and says al-Kisa'i read it that way too. Then he states his own choice: we read as-sa'iqa, with the alif, because the authoritative readers agree upon it.",
            "bn": "শব্দটির আরেকটি কিরাআতও আছে। তাবারী জানান, কিসাঈ ছাড়া বড় বড় শহরের কারীরা পড়েছেন আস-সা'ইকা, আলিফসহ। আমর ইবন মাইমূন আল-আওদীর সূত্র ধরে তিনি বর্ণনা করেন, উমর ইবনুল খাত্তাব (রাঃ) পড়েছিলেন আস-সা'কা, আলিফ ছাড়া। কিসাঈও এভাবে পড়েছেন বলে তিনি উল্লেখ করেন। তারপর নিজের পছন্দ জানিয়ে দেন: আমরা আলিফসহ আস-সা'ইকাই পড়ি, কারণ নির্ভরযোগ্য কারীরা এর উপর একমত।"
          },
          {
            "en": "Al-Qurtubi gives more names for the reading without the alif: 'Umar ibn al-Khattab, Humayd, Ibn Muhaysin, Mujahid and al-Kisa'i. He explains the word from ordinary usage. It is said sa'iqa the man, sa'qatan, when he falls into a faint, and sa'aqat-humu s-sama' when the sky has thrown a thunderbolt upon them. Al-Baghawi names al-Kisa'i for the same reading and gives its sense: as-sa'qa is the sound that comes from the sa'iqa. At-Tabari, for his part, keeps the alif.",
            "bn": "আলিফ ছাড়া পাঠের পক্ষে কুরতুবী আরও কয়েকটি নাম দেন: উমর ইবনুল খাত্তাব, হুমাইদ, ইবন মুহাইসিন, মুজাহিদ ও কিসাঈ। শব্দটির মানে তিনি বোঝান সাধারণ ব্যবহার থেকে। কেউ বেহুঁশ হয়ে পড়লে আরবরা বলে, লোকটি সা'কা খেয়েছে। আর আকাশ কারও উপর বজ্র ফেললে বলে, আকাশ তাদের সা'কা দিয়েছে। বাগাভীও এই পাঠের জন্য কিসাঈর নাম নেন এবং অর্থটা বলে দেন: আস-সা'কা হলো সা'ইকা থেকে বেরোনো আওয়াজ। তাবারী অবশ্য আলিফসহ পাঠটিই ধরে রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking On, or Waiting",
          "bn": "চেয়ে দেখা, নাকি অপেক্ষা"
        },
        "p": [
          {
            "en": "Wa hum yanzurun: while they were looking. Most of the commentators fetched read it as sight. Al-Muyassar and as-Sa'di use almost the same words: they were looking at their punishment with their own eyes. Al-Baghawi says they saw it openly, 'iyanan. Al-Qurtubi adds a time of day: they were looking at it by day. On this reading the end did not come in the dark or out of view. It came where they could watch it arrive, and they could do nothing to stop it.",
            "bn": "ওয়া হুম ইয়ানযুরূন: আর তারা তাকিয়ে ছিল। যেসব তাফসীর পড়া হয়েছে, তার বেশিরভাগ একে চোখে দেখা অর্থে নিয়েছে। মুয়াসসার আর সা'দী প্রায় একই ভাষায় বলেন: তারা নিজেদের চোখে নিজেদের শাস্তির দিকে তাকিয়ে ছিল। বাগাভী বলেন, তারা তা দেখেছিল প্রকাশ্যে, চাক্ষুষ। কুরতুবী সময়টাও বলে দেন: তারা তা দেখছিল দিনের আলোয়। এই পাঠে শেষটা অন্ধকারে বা আড়ালে আসেনি। এসেছিল চোখের সামনে, তারা দেখছিল কীভাবে তা এগিয়ে আসছে, অথচ ঠেকানোর কিছুই তাদের হাতে ছিল না।"
          },
          {
            "en": "At-Tabari brings Mujahid with a different sense: wa hum yanzurun means wa hum yantazirun, while they were waiting. In Mujahid's account Thamud were promised the punishment three days before it came, and signs of its coming were set for them within those three days. The signs appeared, and on the fourth day they woke certain that the punishment was coming down on them, waiting for it to fall. Ibn Kathir's wording leans the same way: they waited for the punishment three days.",
            "bn": "তাবারী মুজাহিদের বর্ণনায় ভিন্ন একটি অর্থ আনেন: ইয়ানযুরূন মানে ইয়ানতাযিরূন, তারা অপেক্ষা করছিল। মুজাহিদের বর্ণনায়, শাস্তি নামার তিনটি দিন আগে সামূদকে তার ওয়াদা দেওয়া হয়েছিল। ওই তিন দিনের ভেতরে শাস্তি আসার কিছু আলামতও ঠিক করে দেওয়া হয়েছিল। আলামতগুলো একে একে দেখা দিল। চতুর্থ দিন সকালে তারা জেগে উঠল এই নিশ্চিত বিশ্বাস নিয়ে যে শাস্তি নেমে আসছে, আর তারই অপেক্ষায় রইল। ইবন কাসীরের কথাও এদিকেই ঝোঁকে: তারা তিন দিন শাস্তির অপেক্ষায় ছিল।"
          },
          {
            "en": "Both readings are kept here, and they paint different pictures: eyes on the blow as it lands, or a people counting down to it. At-Tabari's own entry holds both 'suddenly' and Mujahid's three-day wait, so a punishment can be expected and still fall all at once. The Qur'an uses nearly the same words, fa-akhadhat-kumu s-sa'iqatu wa antum tanzurun, in 2:55, of the people of Musa (AS) who demanded to see Allah openly. That verse has its own article.",
            "bn": "এখানে দুটো পাঠই রাখা হলো, আর দুটো দুই রকম ছবি আঁকে। একটিতে চোখ আটকে আছে নেমে আসা আঘাতের উপর। অন্যটিতে একটা জাতি দিন গুনছে তার জন্য। তাবারীর নিজের আলোচনাতেই দুটো কথা পাশাপাশি আছে: শাস্তি এসেছিল হঠাৎ, আবার মুজাহিদের বর্ণনায় তিন দিনের অপেক্ষাও আছে। অর্থাৎ শাস্তির অপেক্ষা থাকলেও তা নামতে পারে এক নিমেষে। প্রায় একই শব্দ কুরআনে এসেছে ২:৫৫ আয়াতে, ফাআখাযাতকুমুস সা'ইকাতু ওয়া আনতুম তানযুরূন। সেখানে কথাটা মূসা (আঃ)-এর সেই লোকদের নিয়ে, যারা আল্লাহকে প্রকাশ্যে দেখার দাবি করেছিল। সে আয়াতের আলাদা লেখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Thamud Then, No One Now",
          "bn": "সেদিনের সামূদ, আজকের কেউ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: what happened to Thamud, a people whose story the Qur'an tells as closed and judged. It licenses nothing against any living person or community. It is not a verdict on anyone struck by lightning, flood, earthquake or any other disaster today, and it gives no one the right to read the victims of a storm as a defiant people. None of the commentaries fetched for this verse attaches a hadith to it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু সেটুকুই বলে, যা তার ভাষায় আছে: সামূদের কী হয়েছিল। তাদের কাহিনি কুরআন বলেছে শেষ হয়ে যাওয়া, মীমাংসিত এক ঘটনা হিসেবে। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু বলার অনুমতি এ আয়াত দেয় না। বজ্রপাত, বন্যা, ভূমিকম্প বা অন্য কোনো দুর্যোগে আজ যারা আক্রান্ত হয়, এ আয়াত তাদের উপর কোনো রায় নয়। ঝড়ে মারা যাওয়া মানুষকে অবাধ্য জাতি বলে দাগানোর অধিকারও এটি কাউকে দেয় না। আর এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "What the verse does address is the reader's own respite. Every life has its hin, its time until, whichever way the word is read in 51:43. The verse shows one way of spending it: turning away from a known command while the days run on. The surah's answer comes a few verses later, in 51:50: so flee to Allah. The respite, on either reading, is the time in which that flight is still possible, and the verse shows how quickly the time can close.",
            "bn": "আয়াতটি যার কথা সত্যিই বলে, তা পাঠকের নিজের অবকাশ। ৫১:৪৩ আয়াতের 'হীন' শব্দ যেভাবেই পড়া হোক, প্রত্যেক জীবনেরই একটা 'যতক্ষণ না' আছে। সেই সময় কাটানোর একটা পথ আয়াতটি দেখিয়ে দেয়: দিন গড়িয়ে যাচ্ছে, আর মানুষ জানা আদেশ থেকে মুখ ফিরিয়ে রাখছে। সূরার জবাব আসে কয়েক আয়াত পরে, ৫১:৫০ আয়াতে: অতএব আল্লাহর দিকে দৌড়াও। দুই পাঠের যেটাই ধরি, অবকাশ মানে সেই সময়, যখন এই দৌড় এখনো সম্ভব। আর সে সময় কত দ্রুত ফুরিয়ে যেতে পারে, আয়াতটি তাও দেখিয়ে দেয়।"
          },
          {
            "en": "So the questions turn inward. Is there a command I know and keep turning from, as if the time were mine to keep? When I see signs that a consequence is near, do I change course, or only wait to see whether it comes? And when I hear of disaster falling on others, do I reach for a verdict on them or for my own repentance? The verse ends on Thamud looking on, or waiting, as what they had been warned of arrived. It asks that my eyes open while the respite lasts.",
            "bn": "তাই প্রশ্নগুলো ফিরে আসে নিজের দিকে। এমন কোনো আদেশ কি আছে, যা আমি জানি অথচ বারবার এড়িয়ে যাই, যেন সময়টা চিরকাল আমারই থাকবে? কোনো পরিণতি ঘনিয়ে আসার আলামত দেখলে আমি কি পথ বদলাই, নাকি শুধু দেখি সেটা আসে কি না? আর অন্যের উপর দুর্যোগ নামার খবর শুনলে আমি কি তাদের বিচার করতে বসি, নাকি নিজের তওবার কথা ভাবি? আয়াতটি শেষ হয় এমন মুহূর্তে, যখন সামূদ চেয়ে দেখছে, কিংবা অপেক্ষা করছে, আর যে বিষয়ে তাদের সতর্ক করা হয়েছিল তা এসে পড়ছে। আয়াত চায়, অবকাশ থাকতে থাকতেই আমার চোখ খুলুক।"
          }
        ]
      }
    ]
  },
  "51:45": {
    "sections": [
      {
        "h": {
          "en": "Seven Words, Two Inabilities",
          "bn": "সাত শব্দে দুই অক্ষমতা"
        },
        "p": [
          {
            "en": "Fa-ma stata'u min qiyamin wa ma kanu muntasirin: so they were not able to rise, and they were not ones who could defend themselves. In Arabic it is seven words, and it closes the surah's account of Thamud. 51:43 recalled what they were told, and 51:44 how they defied the command of their Lord until the thunderbolt seized them while they looked on. That verse has its own article, and the seizing is not retold here. This verse turns from the blow to the people it struck.",
            "bn": "ফামাসতাতা'ঊ মিন কিয়ামিও ওয়া মা কানূ মুনতাসিরীন: তারা উঠে দাঁড়াতে পারল না, আর নিজেদের রক্ষা করার সাধ্যও তাদের ছিল না। আরবিতে সাতটি শব্দ, আর এখানেই সূরায় সামূদের বর্ণনা শেষ হয়। ৫১:৪৩ আয়াত মনে করিয়েছে তাদের কী বলা হয়েছিল। ৫১:৪৪ আয়াত বলেছে, তারা রবের আদেশ অমান্য করল, শেষে তাদের চোখের সামনেই বজ্রাঘাত তাদের পাকড়াও করল। সে আয়াতের আলাদা প্রবন্ধ আছে, তাই পাকড়াওয়ের কথা এখানে আর বলা হবে না। এ আয়াতের নজর আঘাত থেকে সরে যায় সেই মানুষগুলোর দিকে, যাদের উপর আঘাতটা পড়েছিল।"
          },
          {
            "en": "The verse is built from two denials, each opened by ma. The first concerns capacity: istata'u is the verb of being able to do something, so the claim is not only that they did not rise but that they could not. The second describes what they were: ma kanu muntasirin, they were not of those who defend themselves. Then the surah moves on. 51:46 names the people of Nuh (AS) before them, and the signs of heaven, earth and pairs follow in 51:47 to 51:49.",
            "bn": "আয়াতটি দাঁড়িয়ে আছে দুটি না-বাচক কথার উপর, দুটিরই শুরু 'মা' দিয়ে। প্রথমটি সামর্থ্যের কথা। ইসতাতা'ঊ ক্রিয়ার মানে কোনো কিছু করতে পারা। তাই দাবিটা শুধু এই নয় যে তারা ওঠেনি, বরং তারা উঠতেই পারেনি। দ্বিতীয়টি তাদের অবস্থার বর্ণনা: মা কানূ মুনতাসিরীন, তারা নিজেদের রক্ষা করতে পারে এমন লোক ছিল না। এরপর সূরা সামনে এগোয়। ৫১:৪৬ আয়াতে আসে তাদের আগের নূহ (আঃ)-এর জাতির কথা, আর ৫১:৪৭ থেকে ৫১:৪৯ পর্যন্ত আসমান, জমিন ও জোড়ায় জোড়ায় সৃষ্টির নিদর্শন।"
          },
          {
            "en": "None of the commentaries read for this article attaches a hadith or an occasion of revelation to this verse, so its setting is simply its place in the passage. What they offer instead is a set of short glosses on two words, qiyam and muntasirin, and they agree on neither. This article sets the glosses side by side, with a name on each, and settles none of them. It also points to a few places where the Qur'an uses the same words.",
            "bn": "এ প্রবন্ধের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস বা নাযিলের প্রেক্ষাপট জুড়ে দেয়নি। তাই আয়াতের প্রেক্ষাপট বলতে অনুচ্ছেদের ভেতরে তার জায়গাটুকুই। তাফসীরকারেরা বরং দুটি শব্দের ছোট ছোট ব্যাখ্যা দিয়েছেন, কিয়াম আর মুনতাসিরীন, আর কোনোটিতেই তাঁরা একমত নন। এখানে ব্যাখ্যাগুলো পাশাপাশি রাখা হবে, প্রতিটির সঙ্গে বক্তার নাম থাকবে, কোনোটির পক্ষে রায় দেওয়া হবে না। কুরআন অন্য কোথায় একই শব্দ ব্যবহার করেছে, তারও কয়েকটি জায়গা দেখানো হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Up From That Fall",
          "bn": "সেই আছাড় থেকে আর ওঠা নয়"
        },
        "p": [
          {
            "en": "The plainest reading takes qiyam as rising from where a person has fallen. At-Tabari gives it from Qatada through two chains. In the first, through Sa'id, Qatada says the people could not get up in the face of Allah's punishment, nuhudan li-'uqubati llah, using the noun nuhud, getting up. In the second, through Ma'mar, he says only: min nuhud, of getting up. Al-Baghawi brings Qatada with a sharper picture: they did not get up from that fall, lam yanhadu min tilka s-sar'a.",
            "bn": "সবচেয়ে সরল ব্যাখ্যায় কিয়াম মানে যেখানে পড়ে গেছে সেখান থেকে উঠে দাঁড়ানো। তাবারী কাতাদা থেকে এ অর্থ এনেছেন দুটি সনদে। সাঈদের সূত্রে প্রথম বর্ণনায় কাতাদা বলেন, আল্লাহর শাস্তির মুখে লোকেরা উঠে দাঁড়াতে পারেনি, নুহূদান লি-'উকূবাতিল্লাহ। এখানে শব্দটি নুহূদ, মানে উঠে দাঁড়ানো। মা'মারের সূত্রে দ্বিতীয় বর্ণনায় তিনি শুধু বলেন: মিন নুহূদ, অর্থাৎ ওঠা। বাগাভী কাতাদার কথা আনেন আরও স্পষ্ট ছবিসহ: সেই আছাড় খেয়ে পড়ার পর তারা আর উঠতে পারেনি, লাম ইয়ানহাদূ মিন তিলকাস সার'আ।"
          },
          {
            "en": "Al-Baghawi's own gloss joins two statements: fa-ma qamu, they did not stand after the punishment came down upon them, and wa la qadaru 'ala nuhud, nor were they able to get up. The first half reports what happened, and the second puts it as a matter of capacity, which is how the verse itself words it. Al-Qurtubi opens his entry with the same sense, marked with qila, it has been said: its meaning is min nuhud, of rising.",
            "bn": "বাগাভীর নিজের ব্যাখ্যায় দুটি কথা জোড়া লাগানো। ফামা কামূ: শাস্তি নেমে আসার পর তারা আর দাঁড়ায়নি। ওয়া লা কাদারূ 'আলা নুহূদ: উঠে দাঁড়ানোর ক্ষমতাও তাদের ছিল না। প্রথম অংশে ঘটনার বিবরণ, দ্বিতীয় অংশে সেটা সামর্থ্যের প্রশ্ন, আর আয়াতের নিজের ভাষাও সামর্থ্যেরই। কুরতুবীও তাঁর আলোচনা শুরু করেন এই অর্থ দিয়ে, সামনে 'কীলা', অর্থাৎ 'বলা হয়েছে', জুড়ে দিয়ে: এর মানে মিন নুহূদ, উঠে দাঁড়ানো।"
          },
          {
            "en": "At-Tabari's own wording, given before he brings Qatada, holds two ideas at once. They were not able, he says, to make any defence, difa', against the punishment of Allah that came down upon them, and they could not rise under it, wa la qadaru 'ala nuhudin bihi. So in his reading qiyam already leans toward resisting, and not only toward standing up. That shade becomes a reading of its own in al-Qurtubi, two sections below.",
            "bn": "কাতাদার কথা আনার আগে তাবারী নিজে যে ভাষায় অর্থ করেন, তাতে দুটি ভাবনা একসঙ্গে ধরা আছে। তিনি বলেন, তাদের উপর আল্লাহর যে শাস্তি নেমেছিল, তা ঠেকানোর কোনো উপায়, দিফা', তাদের ছিল না। আর সেই ভার নিয়ে উঠে দাঁড়ানোর ক্ষমতাও ছিল না, ওয়া লা কাদারূ 'আলা নুহূদিন বিহি। অর্থাৎ তাঁর পাঠে কিয়াম শুধু দাঁড়ানোর দিকে নয়, প্রতিরোধের দিকেও ঝুঁকে আছে। এই ঝোঁকটাই কুরতুবীর কাছে আলাদা এক ব্যাখ্যা হয়ে উঠেছে, যা আসছে দুটি অংশ পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Flight Nor Footing",
          "bn": "পালানোও নেই, দাঁড়ানোও নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the Arabic, glosses qiyam with two nouns: min harabin wa la nuhud, of flight and not of rising. The English abridgement of his tafsir puts it as: they were unable to escape and run away from it. Al-Muyassar uses the same pair and places it inside the punishment: it was not possible for them to flee, nor to get up, from the punishment they were in. On this reading the verse closes the door a person still tries when disaster falls, which is to run.",
            "bn": "ইবন কাসীর আরবি তাফসীরে কিয়ামের অর্থ দেন দুটি শব্দে: মিন হারাবিন ওয়া লা নুহূদ, পালানোও না, ওঠাও না। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এমন: তারা শাস্তি থেকে বাঁচতে বা পালিয়ে যেতে পারেনি। মুয়াসসারও একই জোড়া ব্যবহার করে, আর তা বসায় শাস্তির ভেতরে: যে শাস্তিতে তারা পড়েছিল, তা থেকে পালানো বা উঠে দাঁড়ানো তাদের পক্ষে সম্ভব হয়নি। এ পাঠে বিপদ নামলে মানুষ শেষ যে পথটা চেষ্টা করে, দৌড়ে পালানো, আয়াত সেটাও বন্ধ করে দেয়।"
          },
          {
            "en": "The English abridgement also places the verse in time, as what befell Thamud when the torment overtook them after their respite; the article on 51:44 discusses that respite. As-Sa'di gives the word a purpose instead of a picture: a qiyam by which they would escape the punishment, yanjuna bihi mina l-'adhab. He does not say whether that means rising, fleeing or resisting. So Ibn Kathir, al-Muyassar and as-Sa'di put escape at the centre of the word, while Qatada keeps to getting up.",
            "bn": "ইংরেজি সংস্করণটি আয়াতকে সময়ের ভেতরেও বসায়: অবকাশের পর শাস্তি যখন সামূদকে পাকড়াও করল, তখনকার অবস্থা এটা। সেই অবকাশের আলোচনা আছে ৫১:৪৪ আয়াতের প্রবন্ধে। সা'দী শব্দটির কোনো ছবি আঁকেন না, বলেন তার উদ্দেশ্য: এমন কিয়াম, যা দিয়ে তারা শাস্তি থেকে বাঁচতে পারত, ইয়ানজূনা বিহি মিনাল 'আযাব। এর মানে ওঠা, পালানো, নাকি প্রতিরোধ, তা তিনি বলেন না। এভাবে ইবন কাসীর, মুয়াসসার ও সা'দী শব্দের কেন্দ্রে রাখেন বাঁচার পথকে, আর কাতাদা থাকেন উঠে দাঁড়ানোর অর্থে।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Heavy to Stand Up To",
          "bn": "যে ভার সামলানো যায় না"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a second reading, also marked with qila. On it, qiyam is not a movement of the body at all. They could not manage, it says, to take the punishment of Allah upon themselves, to carry it, to stand up to it and to push it away from themselves. He supports it from ordinary speech: you say la aqumu li-hadha l-amr, I cannot stand up to this matter, meaning I cannot bear it. In that idiom, standing to a matter means coping with it, not being upright.",
            "bn": "কুরতুবী আরেকটি ব্যাখ্যা উল্লেখ করেন, সেটিও 'কীলা' দিয়ে। এ ব্যাখ্যায় কিয়াম শরীরের কোনো নড়াচড়াই নয়। আল্লাহর শাস্তি নিজেদের ঘাড়ে নেওয়া, তা বহন করা, তার মোকাবিলায় দাঁড়ানো আর নিজেদের থেকে তা সরিয়ে দেওয়া, এর কোনোটিই তাদের সাধ্যে ছিল না। এর সমর্থনে তিনি আনেন রোজকার কথাবার্তা: লোকে বলে, লা আকূমু লিহাযাল আমর, অর্থাৎ এ কাজ আমি সামলাতে পারব না। এই বাগধারায় কোনো কাজের জন্য দাঁড়ানো মানে তা সামলানো, পায়ে ভর দিয়ে খাড়া থাকা নয়।"
          },
          {
            "en": "This reading changes what is being denied. On Qatada's reading, the people lay where they fell. On al-Qurtubi's second reading, they met something they could not carry, whatever their posture. At-Tabari's own gloss, with its defence and its rising under the punishment, sits between the two. The commentators list these readings without ranking them, and this article does not rank them either; the words of the verse can carry each of them.",
            "bn": "এ ব্যাখ্যায় না-বাচক কথাটার বিষয়ই বদলে যায়। কাতাদার পাঠে লোকগুলো যেখানে পড়েছিল সেখানেই পড়ে রইল। কুরতুবীর দ্বিতীয় ব্যাখ্যায় তারা এমন কিছুর মুখোমুখি হলো, যা বহন করার ক্ষমতা তাদের ছিল না, শরীর যে অবস্থাতেই থাকুক। প্রতিরোধ আর শাস্তির ভার নিয়ে ওঠার কথা মিলিয়ে তাবারীর নিজের ব্যাখ্যা বসে আছে এই দুই পাঠের মাঝামাঝি। তাফসীরকারেরা ব্যাখ্যাগুলো পাশাপাশি রেখেছেন, কোনোটিকে এগিয়ে রাখেননি। এখানেও কোনোটিকে এগিয়ে রাখা হচ্ছে না, কারণ আয়াতের শব্দ প্রতিটি অর্থই বহন করতে পারে।"
          },
          {
            "en": "Al-Qurtubi then adds a remark from Ibn 'Abbas (RA), with no chain given: their bodies went, and their souls remained in the punishment. Al-Qurtubi does not say how the remark bears on the word qiyam, and none of the other commentaries read here relays it. It is reported here as he reports it, as a comment of Ibn 'Abbas and not as words of the Prophet ﷺ, and nothing further is built on it.",
            "bn": "এরপর কুরতুবী ইবন আব্বাস (রাঃ)-এর একটি মন্তব্য আনেন, কোনো সনদ ছাড়াই: তাদের দেহ চলে গেল, আর তাদের রূহ রয়ে গেল শাস্তির মধ্যে। কিয়াম শব্দের সঙ্গে এ মন্তব্যের সম্পর্ক কী, কুরতুবী তা বলেন না। এখানে পড়া অন্য কোনো তাফসীরেও কথাটি নেই। তাই কুরতুবী যেভাবে এনেছেন, এখানেও সেভাবেই রাখা হলো: ইবন আব্বাসের মন্তব্য হিসেবে, নবী ﷺ-এর বাণী হিসেবে নয়। এর উপর আর কিছু দাঁড় করানো হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Iqama Without Its Alif",
          "bn": "আলিফ ছাড়া ইকামা"
        },
        "p": [
          {
            "en": "At-Tabari also reports a note on the form of the word from some of the people of Arabic, ba'd ahl al-'arabiyya, whom he does not name. Their gloss of the phrase is fa-ma qamu biha, they did not stand up to it, and they said that had the verse read min iqama, it would also have been correct. Qiyam stands in for iqama with the alif dropped, as in 71:17, anbatakum mina l-ardi nabata, where nabata follows the verb anbata in place of inbata.",
            "bn": "শব্দের গঠন নিয়ে তাবারী আরও একটি টীকা আনেন আরবি ভাষার কিছু পণ্ডিতের কাছ থেকে, যাঁদের তিনি বলেন বা'দু আহলিল 'আরাবিয়্যা। তাঁদের নাম তিনি জানান না। তাঁদের ব্যাখ্যায় বাক্যটির মানে ফামা কামূ বিহা, তারা এর মোকাবিলায় দাঁড়াতে পারেনি। তাঁরা বলেন, আয়াতে মিন ইকামা থাকলেও তা শুদ্ধ হতো। কিয়াম এখানে আলিফ বাদ দিয়ে ইকামার জায়গা নিয়েছে, যেমন ৭১:১৭ আয়াতে, আনবাতাকুম মিনাল আরদি নাবাতা। সেখানে আনবাতা ক্রিয়ার পরে ইনবাতের জায়গায় এসেছে নাবাত।"
          },
          {
            "en": "At-Tabari relays the note without weighing it against Qatada, and neither he nor the grammarians use it to settle the readings above. Their gloss is still worth noticing. Qamu biha, they did not stand up to it, is a close turn of speech to the idiom al-Qurtubi quotes, where standing to a matter means coping with it. The grammarians do not draw that link themselves, and al-Qurtubi does not cite them; the likeness lies in the wording alone.",
            "bn": "তাবারী টীকাটি জানিয়ে দেন, কাতাদার ব্যাখ্যার পাশে রেখে তার ওজন করেন না। ওপরের ব্যাখ্যাগুলোর মীমাংসায় তিনি বা ঐ ভাষাবিদেরা কেউই টীকাটি কাজে লাগান না। তবু তাঁদের ব্যাখ্যাটি খেয়াল করার মতো। কামূ বিহা, তারা এর মোকাবিলায় দাঁড়াতে পারেনি, কথাটির ভঙ্গি কুরতুবীর উদ্ধৃত বাগধারার খুব কাছাকাছি, যেখানে কোনো কাজের জন্য দাঁড়ানো মানে তা সামলানো। এ মিল ভাষাবিদেরা নিজেরা দেখাননি, কুরতুবীও তাঁদের উদ্ধৃত করেননি। মিলটুকু কেবল শব্দের ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Redress, Strength or a Helper",
          "bn": "বদলা, শক্তি, নাকি সাহায্যকারী"
        },
        "p": [
          {
            "en": "The second clause, wa ma kanu muntasirin, has its own set of glosses. At-Tabari's turns on redress: they were not able to take retaliation, an yastaqidu, from whoever had brought down upon them the punishment that came upon them. Intisar on this gloss is taking back what is owed, the redress a wronged party seeks. Against whoever had sent the punishment, the clause says, there was no such redress to be had.",
            "bn": "দ্বিতীয় অংশ, ওয়া মা কানূ মুনতাসিরীন, নিয়েও আলাদা আলাদা ব্যাখ্যা আছে। তাবারীর ব্যাখ্যা বদলা নেওয়াকে ঘিরে: যে তাদের উপর শাস্তি নামিয়েছিল, তার কাছ থেকে বদলা নেওয়ার, আন ইয়াসতাকীদূ, সামর্থ্য তাদের ছিল না। এ ব্যাখ্যায় ইনতিসার মানে নিজের পাওনা আদায় করে নেওয়া, যেমন জুলুমের শিকার মানুষ প্রতিকার চায়। আয়াতের এই অংশ বলে, যে শাস্তি পাঠিয়েছিল, তার বিরুদ্ধে এমন কোনো প্রতিকার পাওয়ার উপায় ছিল না।"
          },
          {
            "en": "Qatada, in both at-Tabari and al-Baghawi, reads it as strength: they had no strength with which to hold themselves back from Allah, ma kanat 'indahum min quwwatin yamtani'una biha mina llah. Al-Baghawi's own gloss is mumtani'in minna, holding out against Us, in the voice of the verse. Al-Qurtubi has mumtani'in mina l-'adhab, holding out against the punishment when they were destroyed, and then he turns to a helper: that is, they had no nasir.",
            "bn": "তাবারী আর বাগাভী দুজনের বর্ণনাতেই কাতাদা এর অর্থ করেন শক্তি দিয়ে: তাদের কাছে এমন কোনো শক্তি ছিল না, যা দিয়ে তারা আল্লাহর হাত থেকে নিজেদের ঠেকিয়ে রাখতে পারত, মা কানাত 'ইন্দাহুম মিন কুওয়াতিন ইয়ামতানি'ঊনা বিহা মিনাল্লাহ। বাগাভীর নিজের ব্যাখ্যা মুমতানি'ঈনা মিন্না, আমার কাছ থেকে নিজেদের ঠেকিয়ে রাখতে পারা, আয়াতের বক্তার জবানিতে। কুরতুবী বলেন মুমতানি'ঈনা মিনাল 'আযাব, ধ্বংসের মুহূর্তে শাস্তি থেকে নিজেদের ঠেকিয়ে রাখা। তারপর তিনি আসেন সাহায্যকারীর কথায়: অর্থাৎ তাদের কোনো নাসির ছিল না।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di keep to the reflexive sense: they were not muntasirin li-anfusihim, able to help themselves. So the commentaries fetched here give the participle three senses: taking redress, holding out by their own strength, and having someone else to help. On each of them the verse answers no. Whoever might have avenged them, whatever strength they had, and whoever might have come to their aid, none of it was there.",
            "bn": "মুয়াসসার আর সা'দী থাকেন নিজের দিকে ফেরা অর্থে: তারা নিজেদের সাহায্য করতে পারেনি, মুনতাসিরীনা লি-আনফুসিহিম। তাহলে এখানে পড়া তাফসীরগুলো এই শব্দটিকে তিনটি অর্থ দেয়: বদলা নেওয়া, নিজের শক্তিতে টিকে থাকা, আর বাইরের কারও সাহায্য পাওয়া। প্রতিটির বেলায় আয়াতের উত্তর, না। যে তাদের হয়ে বদলা নিতে পারত, যে শক্তি তাদের ছিল, যে তাদের পাশে এসে দাঁড়াতে পারত, তার কিছুই সেদিন ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Company and No Strength",
          "bn": "দলবলও নেই, শক্তিও নেই"
        },
        "p": [
          {
            "en": "The same participle closes two other stories of a man undone. In 18:43, of the owner of the two gardens: there was no company to help him other than Allah, wa ma kana muntasira, nor could he defend himself. In 28:81, after the earth swallowed Qarun and his house: there was no company to help him other than Allah, wa ma kana mina l-muntasirin. In both, the clause comes paired with the absence of helpers, much as al-Qurtubi's gloss pairs it here.",
            "bn": "একই শব্দ দিয়ে শেষ হয় আরও দুটি কাহিনি, যেখানে একজন মানুষ সর্বস্ব হারায়। ১৮:৪৩ আয়াতে দুই বাগানের মালিকের কথা: আল্লাহ ছাড়া তাকে সাহায্য করার কোনো দলবল ছিল না, ওয়া মা কানা মুনতাসিরা, নিজেকে রক্ষা করার সাধ্যও তার ছিল না। ২৮:৮১ আয়াতে, কারূন আর তার বাড়িসহ মাটি ধসে যাওয়ার পর: আল্লাহ ছাড়া তাকে সাহায্য করার কোনো দল ছিল না, ওয়া মা কানা মিনাল মুনতাসিরীন। দুই জায়গাতেই কথাটি এসেছে সাহায্যকারী না থাকার কথার সঙ্গে জোড়া বেঁধে, অনেকটা কুরতুবী এখানে যেভাবে দুটিকে জুড়েছেন।"
          },
          {
            "en": "86:10 puts both halves of that gloss in a single line about man on the Day when secrets are tested, which 86:9 names: fa-ma lahu min quwwatin wa la nasir, he will have no strength and no helper. Qatada's quwwa and al-Qurtubi's nasir are the two nouns of that verse. None of the commentaries fetched for 51:45 cites these verses at this place; they are set here only because the Qur'an itself uses the same words.",
            "bn": "৮৬:১০ আয়াতে এক লাইনেই এসেছে ঐ ব্যাখ্যার দুটি দিক। কথাটা সেই দিনের মানুষের, যেদিন গোপন বিষয় যাচাই করা হবে, যার উল্লেখ ৮৬:৯ আয়াতে: ফামা লাহূ মিন কুওয়াতিও ওয়ালা নাসির, তার না থাকবে কোনো শক্তি, না কোনো সাহায্যকারী। কাতাদার কুওয়া আর কুরতুবীর নাসির, দুটি শব্দই এ আয়াতে আছে। ৫১:৪৫ আয়াতের জন্য পড়া কোনো তাফসীর এখানে এসব আয়াতের উল্লেখ করেনি। এগুলো রাখা হলো শুধু এ কারণে যে কুরআন নিজেই একই শব্দ ব্যবহার করেছে।"
          },
          {
            "en": "The root is not only a word of defeat. In 54:10 Nuh (AS) calls on his Lord, anni maghlubun fa-ntasir: I am overpowered, so help. And 42:39 counts among the qualities of the believers that when wronged they defend themselves, hum yantasirun, with 42:41 adding that whoever does so after being wronged is open to no blame. The verb that marks Thamud's helplessness here carries a prophet's plea and a believer's lawful redress elsewhere. What the verse denies Thamud is that, at that hour, any of it was theirs.",
            "bn": "শব্দমূলটি শুধু পরাজয়ের শব্দ নয়। ৫৪:১০ আয়াতে নূহ (আঃ) তাঁর রবকে ডাকেন: আন্নী মাগলূবুন ফানতাসির, আমি পরাস্ত, তুমি প্রতিবিধান করো। আর ৪২:৩৯ আয়াতে মুমিনদের গুণের তালিকায় আছে, জুলুমের শিকার হলে তারা নিজেদের রক্ষা করে, হুম ইয়ানতাসিরূন। ৪২:৪১ আয়াত যোগ করে, জুলুমের পর যে এভাবে প্রতিকার নেয়, তার বিরুদ্ধে অভিযোগের কিছু নেই। যে ক্রিয়া এখানে সামূদের অসহায়তা বোঝায়, অন্যত্র সেটিই বহন করে একজন নবীর ফরিয়াদ আর একজন মুমিনের বৈধ প্রতিকার। সামূদের বেলায় আয়াত শুধু এটুকু বলে যে সেই মুহূর্তে এর কিছুই তাদের হাতে ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Kept for Oneself",
          "bn": "সতর্কবাণী নিজের জন্যই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the end of Thamud, a people whose story the Qur'an tells as closed and judged. It licenses nothing against any living person or community. It is not a verdict on anyone struck by lightning, an earthquake or any other disaster today, and nobody who cannot get up after a collapse, or who has no one to help them, is being described by it. Read rightly, it is a warning to oneself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেটুকুই বর্ণনা করে, যা তার শব্দে আছে: সামূদের পরিণতি, এমন এক জাতির, যাদের কাহিনি কুরআন বলে শেষ হয়ে যাওয়া ও মীমাংসিত কাহিনি হিসেবে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ বজ্রপাত, ভূমিকম্প বা অন্য কোনো দুর্যোগে যে আক্রান্ত, তার উপর এটা কোনো রায় নয়। ধসে পড়ার পর যে উঠতে পারে না, কিংবা যার পাশে দাঁড়ানোর কেউ নেই, এ আয়াত তার বর্ণনা দিচ্ছে না। ঠিকভাবে পড়লে এটা নিজের জন্য সতর্কবাণী।"
          },
          {
            "en": "The surah turns that warning into an invitation a few verses later, in 51:50: so flee to Allah, I am to you from Him a clear warner. The contrast with this verse is close. Thamud, on the reading of Ibn Kathir and al-Muyassar, had no flight left when the punishment came. The surah's command is a flight still open to whoever hears it, and the direction it names runs toward Allah, not away from Him.",
            "bn": "কয়েক আয়াত পরে, ৫১:৫০ আয়াতে, সূরা এই সতর্কবাণীকে আহ্বানে বদলে দেয়: অতএব আল্লাহর দিকে পালিয়ে এসো, আমি তাঁর পক্ষ থেকে তোমাদের জন্য স্পষ্ট সতর্ককারী। এ আয়াতের সঙ্গে বৈপরীত্যটা চোখে পড়ার মতো। ইবন কাসীর ও মুয়াসসারের পাঠে, শাস্তি যখন এল, সামূদের পালানোর কোনো পথ আর ছিল না। সূরার আদেশে যে পালানোর কথা, সে পথ যে শোনে তার জন্য এখনো খোলা। আর সে পথের দিক আল্লাহর দিকে, তাঁর কাছ থেকে দূরে নয়।"
          },
          {
            "en": "So the questions turn on the reader. What do I count as my strength, and would it hold for a moment against the command of Allah? Whom do I imagine standing with me, and have I asked Him first? And when I fall in the smaller ways, through a sin or a habit, do I get up while getting up is still possible? The verse ends on a people who could not rise. Whoever reads it still can.",
            "bn": "তাই প্রশ্নগুলো ফেরে পাঠকের দিকে। কোন জিনিসকে আমি নিজের শক্তি বলে ধরে রেখেছি? আল্লাহর আদেশের সামনে তা কি এক মুহূর্তও টিকবে? বিপদে কাদের আমি পাশে দেখব বলে ভাবি, আর তাদের আগে কি আল্লাহর কাছে চেয়েছি? ছোটখাটো পতনে, কোনো গুনাহ বা বদভ্যাসে পড়ে গেলে, ওঠার সুযোগ থাকতে থাকতে কি উঠে দাঁড়াই? আয়াত শেষ হয় এমন এক জাতির কথায়, যারা উঠতে পারেনি। যে আয়াতটি পড়ছে, সে এখনো পারে।"
          }
        ]
      }
    ]
  },
  "51:47-49": {
    "sections": [
      {
        "h": {
          "en": "From the Ruins to the Roof",
          "bn": "ধ্বংসের কাহিনি থেকে আকাশের ছাদে"
        },
        "p": [
          {
            "en": "The verses just before this passage are a roll of the destroyed. 51:41 recalls Ad and the barren wind, 51:43 and 51:44 recall Thamud and the thunderbolt that seized them, and 51:46 ends with the people of Nuh (AS). Then the subject turns to the sky: wa's-sama'a banaynaha, and the heaven, We built it. Al-Qurtubi explains the join. In the sky too, he says, there are signs and lessons showing that the Maker is able to bring things to perfection, and the sky is joined to the account of Nuh's people because both are signs.",
            "bn": "এই অংশের ঠিক আগের আয়াতগুলো যেন ধ্বংসপ্রাপ্তদের তালিকা। ৫১:৪১ আয়াতে আছে ‘আদ আর সেই বন্ধ্যা বাতাসের কথা, ৫১:৪৩ ও ৫১:৪৪ আয়াতে সামূদ আর তাদের পাকড়াও করা বজ্রাঘাতের কথা, আর ৫১:৪৬ আয়াতে তালিকা শেষ হয় নূহ (আঃ)-এর জাতিকে দিয়ে। তারপর প্রসঙ্গ চলে যায় আকাশে: ওয়াস-সামাআ বানাইনাহা, আর আকাশ, তা আমি নির্মাণ করেছি। এই জোড়াটা কুরতুবী ব্যাখ্যা করেন। তাঁর কথায়, আকাশেও আছে নিদর্শন আর শিক্ষা, যা দেখায় যে স্রষ্টা পূর্ণতা দানে সক্ষম। আকাশের কথা নূহের জাতির কাহিনির সঙ্গে জুড়ে দেওয়া হয়েছে, কারণ দুটোই নিদর্শন।"
          },
          {
            "en": "Ibn Kathir opens these three verses by saying that Allah is drawing attention to the creation of the upper world and of the lower world. Ma'arif al-Qur'an sets them in the surah's argument: the verses before spoke of the Hereafter and of the punishment of those who denied it, and these reaffirm Allah's perfect power, remind of the Day of Resurrection and prove His oneness. Earlier the surah had pointed to signs in the earth and in yourselves, at 51:20 and 51:21. Now the sky, the earth and the pairs come back as evidence.",
            "bn": "ইবন কাসীর এই তিনটি আয়াতের শুরুতে বলেন, এখানে আল্লাহ মনোযোগ টানছেন ঊর্ধ্বজগৎ ও নিম্নজগতের সৃষ্টির দিকে। মাআরিফুল কুরআন আয়াতগুলোকে সূরার যুক্তির ধারায় বসিয়ে দেখায়। আগের আয়াতগুলোতে ছিল আখিরাতের কথা আর যারা তা অস্বীকার করেছে তাদের শাস্তির কথা। এই আয়াতগুলো আবার মনে করিয়ে দেয় আল্লাহর পূর্ণ ক্ষমতা আর কিয়ামত দিবসের বাস্তবতা, আর তাঁর একত্ব প্রমাণ করে। সূরাটি আগেই ৫১:২০ ও ৫১:২১ আয়াতে জমিনে আর আপনার নিজের ভেতরে নিদর্শনের দিকে ইশারা করেছিল। এখন আকাশ, জমিন আর জোড়াগুলো আবার ফিরে আসে প্রমাণ হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Roof Raised and Guarded",
          "bn": "উঁচু করে তোলা সুরক্ষিত ছাদ"
        },
        "p": [
          {
            "en": "Banaynaha, We built it, is glossed in roofing terms. Ibn Kathir says: We made it a roof, guarded and lofty; the abridged English Ibn Kathir has it as a high roof, protected from falling. At-Tabari says: We raised it as a roof, with strength. The Muyassar and as-Sa'di both give: We created it and made it firm and exact, and set it as a roof for the earth, and as-Sa'di adds, for what is on the earth as well.",
            "bn": "বানাইনাহা, আমি তা নির্মাণ করেছি। তাফসীরকারেরা কথাটা খোলেন ছাদের ভাষায়। ইবন কাসীর বলেন: আমি একে বানিয়েছি সুরক্ষিত, উঁচু ছাদ। সংক্ষিপ্ত ইংরেজি ইবন কাসীরে আছে: উঁচু ছাদ, যা পড়ে যাওয়া থেকে রক্ষিত। তাবারী বলেন: আমি একে ছাদ করে উপরে তুলেছি, শক্তি দিয়ে। মুয়াসসার ও সা'দী দুজনেই বলেন: আমি একে সৃষ্টি করেছি, মজবুত ও নিখুঁত করেছি, আর জমিনের জন্য ছাদ বানিয়েছি। সা'দী যোগ করেন, জমিনের উপর যা কিছু আছে তাদের জন্যও।"
          },
          {
            "en": "Ibn Kathir returns to the roof when he reaches the end of the verse: We raised it without pillars, he says, until it stood on its own as it is. The placement gives this weight. The listeners have just heard what was sent against Ad and Thamud, a barren wind and a thunderbolt, and before them the ruin of the people of Nuh (AS). The same sky, in the commentators' reading, is a roof that has been raised over them and held up, and they live under it every day without a pillar in sight.",
            "bn": "আয়াতের শেষাংশে গিয়ে ইবন কাসীর আবার ছাদের কথায় ফেরেন। তাঁর ভাষায়, আমি একে কোনো খুঁটি ছাড়াই উপরে তুলেছি, শেষে তা যেমন আছে তেমনি নিজের উপর দাঁড়িয়ে গেছে। আয়াতের অবস্থান কথাটাকে ভারী করে তোলে। শ্রোতারা এইমাত্র শুনেছে ‘আদ ও সামূদের উপর কী পাঠানো হয়েছিল: বন্ধ্যা বাতাস আর বজ্রাঘাত। তারও আগে ধ্বংস হয়েছিল নূহ (আঃ)-এর জাতি। তাফসীরকারদের পাঠে সেই একই আকাশ তাদের মাথার উপর তুলে ধরা এক ছাদ। প্রতিদিন তারা তার নিচে বাস করে, অথচ কোথাও একটা খুঁটিও চোখে পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Chains, One Gloss",
          "bn": "ছয় সনদ, এক ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Bi-aydin is the word that needs care. At-Tabari first gives the meaning himself, with strength, and says that the people of interpretation said the same. Then he records it from six early authorities, each by his own chain: Ibn Abbas, Mujahid, Qatadah, Mansur, Ibn Zayd and Sufyan. All six say one word, bi-quwwah, with strength. Ibn Kathir passes on the same gloss from Ibn Abbas, Mujahid, Qatadah and ath-Thawri, adding that more than one other said it too.",
            "bn": "বিআইদিন শব্দটায় সাবধান হতে হয়। তাবারী প্রথমে নিজেই অর্থটা বলেন: শক্তি দিয়ে। তারপর জানান, তাফসীরবিদরাও একই কথা বলেছেন। এরপর তিনি কথাটা বর্ণনা করেন ছয়টি প্রাচীন সূত্র থেকে, প্রত্যেকের আলাদা সনদে: ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা, মানসূর, ইবন যায়দ ও সুফিয়ান। ছয়জনেরই কথা একটি শব্দে: বিকুওয়াহ, শক্তি দিয়ে। ইবন কাসীরও এই ব্যাখ্যা দেন ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও সাওরীর নামে, আর যোগ করেন যে আরও অনেকে একই কথা বলেছেন।"
          },
          {
            "en": "The others agree. Al-Qurtubi and al-Baghawi gloss it as with strength and power, and al-Qurtubi names Ibn Abbas and others for it; the Muyassar and as-Sa'di have with strength and immense power, and Ma'arif al-Qur'an reports from Ibn Abbas that the word means strength or power in this context. Some translations print it as hands, and the abridged English Ibn Kathir carries (with Hands) in its bracketed rendering before glossing it, at once, as with strength. Every commentary fetched for this verse reads the word that way.",
            "bn": "বাকিরাও একমত। কুরতুবী ও বাগাভী এর অর্থ করেন শক্তি ও ক্ষমতা দিয়ে, আর কুরতুবী এ ব্যাখ্যা ইবন আব্বাস (রাঃ) ও অন্যদের নামে আনেন। মুয়াসসার ও সা'দীতে আছে শক্তি ও বিপুল ক্ষমতা দিয়ে। মাআরিফুল কুরআন ইবন আব্বাস (রাঃ) থেকে জানায়, এই প্রসঙ্গে শব্দটির অর্থ শক্তি বা ক্ষমতা। কোনো কোনো অনুবাদে শব্দটি এসেছে হাত হিসেবে। সংক্ষিপ্ত ইংরেজি ইবন কাসীরের বন্ধনীর অনুবাদেও আছে (with Hands), তবে সঙ্গে সঙ্গেই তার ব্যাখ্যা দেওয়া হয়েছে শক্তি দিয়ে। এই আয়াতের জন্য সংগৃহীত প্রতিটি তাফসীর শব্দটিকে এভাবেই পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Musi'un: Able and Ample",
          "bn": "মূসিউন: সক্ষম ও প্রাচুর্যময়"
        },
        "p": [
          {
            "en": "Wa inna la-musi'un, and indeed We are musi'un. Here the commentators record several readings, and al-Qurtubi and al-Baghawi set them side by side. The first is from Ibn Abbas: qadirun, We are able. Al-Hasan has mutiqun, We are equal to it. A further view in both is dhu sa'ah, possessed of ample means, and al-Qurtubi gives al-Qutabi's wording, possessed of ample means over Our creation. None of these is about the sky as such. Each describes the Builder.",
            "bn": "ওয়া ইন্না লামূসিউন, আর নিশ্চয়ই আমি মূসিউন। এখানে তাফসীরকারেরা কয়েকটি ব্যাখ্যা বর্ণনা করেন, আর কুরতুবী ও বাগাভী সেগুলো পাশাপাশি সাজিয়ে দেন। প্রথমটি ইবন আব্বাস (রাঃ)-এর: কাদিরূন, আমি সক্ষম। হাসানের ব্যাখ্যা মুতীকূন, আমি এর সামর্থ্য রাখি। দুজনের কাছেই আরেকটি মত আছে: যূ সা‘আহ, প্রশস্ত সামর্থ্যের অধিকারী। কুরতুবী কুতাবীর ভাষাও আনেন: নিজের সৃষ্টির উপর প্রশস্ত সামর্থ্যের অধিকারী। এর কোনোটিই খোদ আকাশের বর্ণনা নয়। প্রতিটি কথা নির্মাতার পরিচয় দেয়।"
          },
          {
            "en": "At-Tabari's own reading is of the same kind: We possess ample room for creating it and for creating whatever else We will, and power over that. He supports it from 2:236, which uses the participle of a man in a divorce ruling: 'ala al-musi'i qadaruh wa 'ala al-muqtiri qadaruh, upon the one of ample means his measure, and upon the one in straits his measure. There, he says, al-musi' means the one who is strong. Ad-Dahhak uses the same verse as his proof, though his gloss comes down in two forms: in al-Qurtubi, We have made you rich; in al-Baghawi, We are rich.",
            "bn": "তাবারীর নিজের ব্যাখ্যাও একই ধরনের: আকাশ সৃষ্টিতে, আর আমি যা কিছু সৃষ্টি করতে চাই তাতে, আমার আছে প্রশস্ত অবকাশ, আছে তার উপর ক্ষমতা। প্রমাণ হিসেবে তিনি আনেন ২:২৩৬ আয়াত, যেখানে তালাকের এক বিধানে একই শব্দ এসেছে মানুষের বেলায়: আলাল মূসিই কাদারুহু ওয়া আলাল মুকতিরি কাদারুহু, সচ্ছলের উপর তার সাধ্যমতো, আর অসচ্ছলের উপর তার সাধ্যমতো। তাবারী বলেন, সেখানে মূসি মানে শক্তিমান। দাহহাকও প্রমাণ হিসেবে এই আয়াতই আনেন, তবে তাঁর ব্যাখ্যা দুই রূপে পৌঁছেছে। কুরতুবীতে: আমি তোমাদের ধনী করেছি। বাগাভীতে: আমি ধনী।"
          }
        ]
      },
      {
        "h": {
          "en": "Wide Expanses, Wide Provision",
          "bn": "প্রশস্ত দিগন্ত, প্রশস্ত রিজিক"
        },
        "p": [
          {
            "en": "Other readings turn the word towards the thing made. Ibn Kathir: We have widened its expanses and raised it without pillars. The Muyassar and as-Sa'di: musi'un for its regions and its sides. Ibn Zayd, in at-Tabari: He made it wide, exalted is His majesty. And a view al-Qurtubi records without a name: We set a wide space between it and the earth.",
            "bn": "অন্য কিছু ব্যাখ্যা শব্দটিকে সৃষ্ট বস্তুর দিকে ফেরায়। ইবন কাসীর: আমি এর দিগন্ত প্রশস্ত করেছি আর কোনো খুঁটি ছাড়াই একে উঁচু করেছি। মুয়াসসার ও সা'দী: এর প্রান্ত ও পরিধির ক্ষেত্রে আমি প্রশস্তকারী। তাবারীতে ইবন যায়দ: তিনি একে প্রশস্ত করেছেন, তাঁর মহিমা মহান। আর কুরতুবী নাম ছাড়া একটি মত আনেন: আকাশ ও জমিনের মাঝে আমি প্রশস্ত ফাঁক রেখেছি।"
          },
          {
            "en": "A third group reads it of provision. Ibn Abbas, in a second report carried by al-Qurtubi and al-Baghawi: We give provision amply to Our creation. Al-Hasan, in al-Qurtubi: We give provision amply by rain. As-Sa'di holds both senses together. Allah widened the sky's regions, he says, and He is also generous to His servants with provision: no creature in the waterless wastes, in the depths of the seas or anywhere in the upper and lower worlds but He has brought it what suffices. The surah has already said, at 51:22, that in the sky is your provision and what you are promised.",
            "bn": "তৃতীয় একদল এটিকে রিজিকের অর্থে পড়েন। কুরতুবী ও বাগাভীর বর্ণনায় ইবন আব্বাস (রাঃ)-এর দ্বিতীয় একটি বক্তব্য আছে: আমি আমার সৃষ্টিকে প্রশস্ত রিজিক দিই। কুরতুবীতে হাসান বলেন: আমি বৃষ্টি দিয়ে রিজিক প্রশস্ত করি। সা'দী দুটো অর্থই একসঙ্গে রাখেন। তাঁর কথায়, আল্লাহ আকাশের প্রান্ত প্রশস্ত করেছেন, আবার বান্দাদের রিজিকেও তিনি উদার। পানিহীন মরুপ্রান্তরে, সাগরের গভীরে, ঊর্ধ্ব ও নিম্নজগতের যেকোনো কোণে এমন কোনো প্রাণী নেই, যার কাছে তিনি যথেষ্ট রিজিক পৌঁছে দেননি। সূরাটি আগেই ৫১:২২ আয়াতে বলেছে, আকাশে আছে তোমাদের রিজিক আর যার প্রতিশ্রুতি তোমাদের দেওয়া হয়।"
          },
          {
            "en": "Al-Qurtubi's verdict is that the meanings are close to one another. He ends with the lexicographer al-Jawhari, who says that awsa'a, said of a man, means he became a man of ample means and wealth, and who reads the verse as: We are rich and able. Al-Qurtubi remarks that this takes in all the views. The article keeps every reading named here and chooses none, since al-Qurtubi himself calls them close and leaves them standing together: power, capacity to create, a widened sky, and provision given without stint.",
            "bn": "কুরতুবীর রায়, অর্থগুলো একটি আরেকটির কাছাকাছি। শেষে তিনি আনেন অভিধানবিদ জাওহারীর কথা। জাওহারী বলেন, কোনো মানুষ সম্পর্কে আওসাআ বলা হলে মানে দাঁড়ায়, সে সচ্ছল ও ধনী হয়েছে। আর আয়াতটির অর্থ তিনি করেন: আমি ধনী, সক্ষম। কুরতুবীর মন্তব্য, এতে সব মতই এসে যায়। এই লেখা এখানে উল্লেখ করা প্রতিটি ব্যাখ্যাই রাখছে, কোনোটিকে বেছে নিচ্ছে না, কারণ কুরতুবী নিজেই এগুলোকে কাছাকাছি বলে পাশাপাশি রেখে দিয়েছেন: ক্ষমতা, সৃষ্টির সামর্থ্য, প্রশস্ত আকাশ, আর অকৃপণ রিজিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Bedding Spread, Then Smoothed",
          "bn": "বিছানা পাতা, তারপর সমান করা"
        },
        "p": [
          {
            "en": "Wa'l-arda farashnaha, and the earth, We spread it out. At-Tabari, Ibn Kathir, the Muyassar and as-Sa'di all gloss it the same way: We made it a firash, a bedding, for the creatures, and the Muyassar adds, so that they may settle on it. Al-Baghawi has: We spread it out and smoothed it for you. Al-Qurtubi gives the fullest picture: We spread it out like bedding upon the face of the water, and stretched it.",
            "bn": "ওয়াল আরদা ফারাশনাহা, আর জমিন, আমি তা বিছিয়ে দিয়েছি। তাবারী, ইবন কাসীর, মুয়াসসার ও সা'দী সবাই একইভাবে ব্যাখ্যা করেন: আমি একে সৃষ্টির জন্য ফিরাশ, অর্থাৎ বিছানা বানিয়েছি। মুয়াসসার যোগ করে, যাতে তারা এর উপর স্থির হয়ে থাকতে পারে। বাগাভীর ভাষায়: আমি তোমাদের জন্য একে বিছিয়ে দিয়েছি, সমান করে দিয়েছি। সবচেয়ে পূর্ণ ছবিটা দেন কুরতুবী: আমি একে পানির উপরিভাগে বিছানার মতো বিছিয়ে দিয়েছি, আর ছড়িয়ে প্রসারিত করেছি।"
          },
          {
            "en": "Then the praise: fa-ni'ma al-mahidun, and how excellent are the ones who prepare it. At-Tabari reads: how excellent preparers for them are We. Ibn Kathir: We made it a mahd, a smoothed bed, for its people. Al-Baghawi glosses al-mahidun as al-basitun, the ones who spread it, and quotes Ibn Abbas: how excellent is what I have smoothed for My servants. Al-Qurtubi explains the word from usage: mahadtu al-firash means I spread the bedding and smoothed it, and tamhid al-umur, used of affairs, means levelling them and setting them right. The plural, he adds, is the plural of majesty.",
            "bn": "তারপর প্রশংসা: ফানি‘মাল মাহিদূন, কতই না উত্তম প্রস্তুতকারী। তাবারীর পাঠ: তাদের জন্য আমি কতই না উত্তম প্রস্তুতকারী। ইবন কাসীর: আমি একে এর বাসিন্দাদের জন্য মাহদ, অর্থাৎ সমান করা শয্যা বানিয়েছি। বাগাভী আল-মাহিদূনের অর্থ করেন আল-বাসিতূন, যারা বিছিয়ে দেয়, আর ইবন আব্বাস (রাঃ)-এর কথা আনেন: আমার বান্দাদের জন্য আমি যা সমান করে দিয়েছি, তা কতই না উত্তম। কুরতুবী শব্দটির ব্যাখ্যা দেন প্রয়োগ থেকে। মাহাদতুল ফিরাশ মানে আমি বিছানা পেতে সমান করলাম, আর কাজকর্মের বেলায় তামহীদ মানে তা গুছিয়ে ঠিকঠাক করা। তিনি আরও বলেন, এখানে বহুবচন এসেছে মহিমা বোঝাতে।"
          },
          {
            "en": "As-Sa'di draws out why the praise is added. The earth is bedding for creation, he says, on which people can do everything their welfare depends on: build dwellings, plant, sow and till, sit, and travel the roads that lead to their aims and needs. A bed can be useful in every respect, or in one respect and not another. So Allah tells that He smoothed it in the best way and the most complete, and praises Himself for it: the One who prepared for His servants what His wisdom, His mercy and His kindness called for.",
            "bn": "প্রশংসাটা কেন জুড়ে দেওয়া হলো, সা'দী তা খুলে বলেন। তাঁর কথায়, জমিন সৃষ্টির জন্য বিছানা, যার উপর মানুষ তাদের সব প্রয়োজনের কাজ করতে পারে: ঘর বাঁধা, গাছ লাগানো, বীজ বোনা, চাষ করা, বসা, আর লক্ষ্য ও দরকারের দিকে নিয়ে যাওয়া পথে চলা। কোনো বিছানা সব দিক থেকে কাজের হয়, আবার কোনোটা কেবল একটি দিক থেকে কাজের, অন্য দিক থেকে নয়। তাই আল্লাহ জানিয়ে দিলেন, তিনি একে সবচেয়ে সুন্দর আর সবচেয়ে পূর্ণভাবে সমান করেছেন, আর এজন্য নিজেই নিজের প্রশংসা করলেন। তিনিই সেই সত্তা, যিনি বান্দাদের জন্য প্রস্তুত করেছেন যা তাঁর প্রজ্ঞা, রহমত ও অনুগ্রহ দাবি করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Opposites, or Male and Female",
          "bn": "বিপরীত জোড়া, নাকি নর-নারী"
        },
        "p": [
          {
            "en": "Wa min kulli shay'in khalaqna zawjayn, and of every thing We created two mates. At-Tabari records a disagreement over what the two are. Mujahid: two differing kinds, such as disbelief and faith, misery and happiness, guidance and misguidance, night and day, heaven and earth, humans and jinn. Al-Hasan: the sun and the moon. Ibn Zayd: male and female, that is the pair, and he recited 21:90, and We set right for him his zawj, meaning his wife.",
            "bn": "ওয়া মিন কুল্লি শাইয়িন খালাকনা যাওজাইন, আর প্রত্যেক বস্তু থেকে আমি সৃষ্টি করেছি দুটি করে জোড়া। তাবারী বর্ণনা করেন, জোড়া দুটি কী, তা নিয়ে মতভেদ আছে। মুজাহিদের মতে, ভিন্ন ভিন্ন দুই প্রকার: কুফর ও ঈমান, দুর্ভাগ্য ও সৌভাগ্য, হিদায়াত ও গোমরাহি, রাত ও দিন, আকাশ ও জমিন, মানুষ ও জিন। হাসানের মতে, সূর্য ও চাঁদ। ইবন যায়দের মতে, নর ও নারী, এটাই জোড়া। তিনি ২১:৯০ আয়াত পড়েন: আর আমি তার জন্য তার যাওজকে ঠিক করে দিলাম, অর্থাৎ তার স্ত্রীকে।"
          },
          {
            "en": "At-Tabari prefers Mujahid's view: Allah created, for every thing He made, a second that differs from it in meaning, and each of the two is the zawj of the other. His reason is about power. Fire, whose nature is to heat, cannot cool, and snow, whose nature is to cool, cannot heat. Whatever can do only one kind and not its opposite cannot be called perfect; the full praise belongs to the One able to do whatever He wills, things that differ and things that agree. The pairs, on his reading, point to that.",
            "bn": "তাবারী মুজাহিদের মতকে অগ্রাধিকার দেন। তাঁর ব্যাখ্যায়, আল্লাহ যা কিছু সৃষ্টি করেছেন, প্রত্যেকটির জন্য অর্থে ভিন্ন আরেকটি সৃষ্টি করেছেন, আর দুটির প্রত্যেকটি অপরটির যাওজ। তাঁর যুক্তিটা ক্ষমতা নিয়ে। আগুনের স্বভাব গরম করা, সে ঠান্ডা করতে পারে না। বরফের স্বভাব ঠান্ডা করা, সে গরম করতে পারে না। যে কেবল একই ধরনের কাজ পারে, বিপরীতটা পারে না, তাকে পূর্ণ বলা যায় না। পূর্ণ প্রশংসা তাঁরই প্রাপ্য, যিনি ইচ্ছামতো সব কিছু করতে পারেন, পরস্পর ভিন্ন জিনিসও, মিলে যাওয়া জিনিসও। তাঁর পাঠে জোড়াগুলো সেদিকেই ইশারা করে।"
          },
          {
            "en": "The other commentators list the pairs widely. Ibn Kathir gives heaven and earth, night and day, sun and moon, land and sea, light and darkness, faith and disbelief, death and life, misery and happiness, the Garden and the Fire, and then animals and plants. Al-Baghawi adds plain and mountain, winter and summer, truth and falsehood, sweet and bitter; al-Qurtubi's report from Mujahid adds morning and evening, and differing tastes, scents and sounds. As-Sa'di reads more narrowly: male and female of every kind of animal. Surah Ya-Sin voices the same glory over all the pairs at 36:36.",
            "bn": "অন্য তাফসীরকারেরা জোড়ার তালিকা দেন বিস্তৃতভাবে। ইবন কাসীর বলেন আকাশ ও জমিন, রাত ও দিন, সূর্য ও চাঁদ, স্থল ও সাগর, আলো ও অন্ধকার, ঈমান ও কুফর, মৃত্যু ও জীবন, দুর্ভাগ্য ও সৌভাগ্য, জান্নাত ও জাহান্নাম, তারপর প্রাণী ও উদ্ভিদ। বাগাভী যোগ করেন সমতল ও পাহাড়, শীত ও গ্রীষ্ম, সত্য ও মিথ্যা, মিষ্টি ও তেতো। কুরতুবীতে মুজাহিদের বর্ণনায় আরও আছে সকাল ও সন্ধ্যা, আর নানা রকম স্বাদ, ঘ্রাণ ও আওয়াজ। সা'দী পড়েন আরও সীমিত অর্থে: প্রত্যেক জাতের প্রাণীর নর ও মাদি। সূরা ইয়াসীন ৩৬:৩৬ আয়াতে সব জোড়ার স্রষ্টার একই মহিমা ঘোষণা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Single Maker of the Pairs",
          "bn": "সব জোড়ার একক স্রষ্টা"
        },
        "p": [
          {
            "en": "The verse closes with la'allakum tadhakkarun, so that you may remember, and the commentators name different things to be remembered. Ibn Kathir: that you may know the Creator is One, without partner. Al-Baghawi: that you may know the Creator of the pairs is single. Al-Qurtubi records a view that goes further: He is witr, odd and unpaired, so that neither motion nor rest, light nor darkness, sitting nor standing, beginning nor end is to be measured into His attribute, and he closes it with 42:11, there is nothing like unto Him.",
            "bn": "আয়াতের শেষ কথা লাআল্লাকুম তাযাক্কারূন, যাতে তোমরা স্মরণ করো। কী স্মরণ করতে হবে, তাফসীরকারেরা তা ভিন্ন ভিন্নভাবে বলেন। ইবন কাসীর: যাতে তোমরা জানো, স্রষ্টা একমাত্র, তাঁর কোনো শরীক নেই। বাগাভী: যাতে তোমরা জানো, জোড়াগুলোর স্রষ্টা একক। কুরতুবী আরও এগিয়ে যাওয়া একটি মত আনেন: তিনি বিজোড়, জোড়াহীন। তাই গতি বা স্থিরতা, আলো বা অন্ধকার, বসা বা দাঁড়ানো, শুরু বা শেষ, এর কোনোটিই তাঁর গুণের মাপে আনা যায় না। মতটি তিনি শেষ করেন ৪২:১১ আয়াত দিয়ে: তাঁর মতো কিছুই নেই।"
          },
          {
            "en": "Others turn the remembrance towards His power and His gifts. At-Tabari addresses it to those who associated partners with Allah: take the lesson, and know that your Lord, who has the right to your worship, is the One able to create a thing and its opposite, and not what cannot do so. Al-Qurtubi: We made this as proof of Our power, and whoever is able to do this is able to bring the dead back. The Muyassar: that you remember Allah's power. As-Sa'di: that you remember Allah's favour in pairing the animals, which keeps every kind alive, so that you tend and raise them and draw benefit.",
            "bn": "অন্যরা এই স্মরণকে নিয়ে যান তাঁর ক্ষমতা আর তাঁর দানের দিকে। তাবারী কথাটা বলেন আল্লাহর সঙ্গে শরীককারীদের উদ্দেশে: শিক্ষা নাও, আর জেনে রাখো, তোমাদের রব, যিনি তোমাদের ইবাদতের হকদার, তিনিই সেই একমাত্র সত্তা, যিনি কোনো কিছু আর তার বিপরীত দুটোই সৃষ্টি করতে সক্ষম, যে তা পারে না সে নয়। কুরতুবী: আমি এটি বানিয়েছি আমার ক্ষমতার প্রমাণ হিসেবে, আর যে এটা পারে, সে মৃতকে আবার ফিরিয়েও আনতে পারে। মুয়াসসার: যাতে তোমরা আল্লাহর ক্ষমতা স্মরণ করো। সা'দী: যাতে তোমরা প্রাণীদের জোড়া বানানোয় আল্লাহর অনুগ্রহ স্মরণ করো, যা প্রতিটি জাতকে টিকিয়ে রাখে, যেন তোমরা তাদের লালনপালন করো আর উপকার পাও।"
          },
          {
            "en": "None of the commentaries fetched for these three verses attaches a hadith to them, so this article quotes none. The conclusion comes in the next two verses. 51:50: so flee to Allah; indeed I am to you from Him a clear warner. 51:51: and do not set up another god alongside Allah. The abridged English Ibn Kathir glosses the fleeing as seeking shelter with Him and trusting in Him in all of your affairs, and the second command as associating no partner with Him.",
            "bn": "এই তিনটি আয়াতের জন্য সংগৃহীত কোনো তাফসীর এগুলোর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এই লেখাতেও কোনো হাদীস উদ্ধৃত হয়নি। উপসংহার আসে পরের দুটি আয়াতে। ৫১:৫০: অতএব আল্লাহর দিকে পালিয়ে এসো, আমি তাঁর পক্ষ থেকে তোমাদের জন্য স্পষ্ট সতর্ককারী। ৫১:৫১: আর আল্লাহর সঙ্গে অন্য কোনো ইলাহ স্থির কোরো না। সংক্ষিপ্ত ইংরেজি ইবন কাসীর এই পালিয়ে আসার অর্থ করে: সব কাজে তাঁর আশ্রয় নেওয়া আর তাঁর উপর ভরসা করা। আর দ্বিতীয় আদেশের অর্থ করে: তাঁর সঙ্গে কোনো শরীক না করা।"
          }
        ]
      }
    ]
  },
  "51:50": {
    "sections": [
      {
        "h": {
          "en": "Where the So Comes From",
          "bn": "'তাই' শব্দটা এল কোথা থেকে"
        },
        "p": [
          {
            "en": "Fa-firru ila Allah: so flee to Allah. The verse has eight Arabic words, and the first begins with fa, so, which ties the command to something already said. As-Sa'di finds the tie in the verses just before. Allah called His servants to look at His signs, he writes, signs that call for fear of Him and for turning back to Him; then He commanded what that looking was meant to lead to, which is fleeing to Him. The sky, the earth and the pairs of 51:47 to 51:49 were leading here.",
            "bn": "ফাফিররূ ইলাল্লাহ: তাই আল্লাহর দিকে পালাও। আয়াতে আরবি শব্দ ৮টি। প্রথম শব্দের শুরুতেই আছে ফা, অর্থাৎ তাই। আদেশটা তাহলে আগের কোনো কথার সঙ্গে বাঁধা। সা'দী সেই যোগসূত্র পান ঠিক আগের আয়াতগুলোয়। তিনি লেখেন, আল্লাহ বান্দাদের ডেকেছেন তাঁর নিদর্শনের দিকে তাকাতে, যে নিদর্শন দেখলে তাঁকে ভয় করতে হয়, তাঁর কাছে ফিরতে হয়। তারপর দেখার আসল উদ্দেশ্যটাই আদেশ করলেন, আর তা হলো তাঁর দিকে পালানো। ৫১:৪৭ থেকে ৫১:৪৯ আয়াতের আকাশ, জমিন আর জোড়াগুলো আমাদের এখানেই নিয়ে আসছিল।"
          },
          {
            "en": "Al-Qurtubi ties the word further back. The surah has told how earlier peoples denied their prophets and were destroyed, and because of that, he writes, Allah told His Prophet ﷺ to say to his people: so flee to Allah. As-Sa'di hears the so after the signs, al-Qurtubi after the ruins. The surah places both before this verse, the peoples in 51:32 to 51:46 and the signs straight after them. A reader may come to the command from wonder or from warning; it is the same command.",
            "bn": "কুরতুবী শব্দটাকে বাঁধেন আরও পেছনে। আগের জাতিগুলো কীভাবে তাদের নবীদের মিথ্যাবাদী বলেছিল আর ধ্বংস হয়েছিল, সূরা তা শুনিয়েছে। কুরতুবী লেখেন, এ কারণেই আল্লাহ তাঁর নবী ﷺ-কে বললেন নিজের জাতিকে জানিয়ে দিতে: তাই আল্লাহর দিকে পালাও। সা'দীর কানে 'তাই' আসে নিদর্শনের পরে, কুরতুবীর কানে ধ্বংসস্তূপের পরে। সূরায় দুটোই এ আয়াতের আগে আছে: ৫১:৩২ থেকে ৫১:৪৬ আয়াতে জাতিগুলোর কথা, তার ঠিক পরেই নিদর্শন। পাঠক বিস্ময় থেকেও এ আদেশে পৌঁছাতে পারেন, সতর্কবাণী থেকেও। আদেশ সেই একটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Voice That Says I",
          "bn": "যে কণ্ঠ বলে 'আমি'"
        },
        "p": [
          {
            "en": "The verses before it speak as We: We built the sky, We spread the earth, We created pairs. This verse ends in another voice: inni lakum minhu nadhirun mubin, I am to you from Him a clear warner. Al-Qurtubi names the speaker. Allah is telling His Prophet ﷺ, say to them, O Muhammad, that is, say to your people. The verse has no written qul, say; he supplies it as the sense. The wording agrees with him, since the speaker calls himself a warner from Him.",
            "bn": "আগের আয়াতগুলোয় কথা বলছিল 'আমরা': আমরা আকাশ বানিয়েছি, আমরা জমিন বিছিয়েছি, আমরা জোড়া সৃষ্টি করেছি। এ আয়াতের শেষে কণ্ঠ বদলে যায়: ইন্নী লাকুম মিনহু নাযীরুম মুবীন, আমি তোমাদের জন্য তাঁর পক্ষ থেকে স্পষ্ট সতর্ককারী। কথাটা কার, কুরতুবী তা বলে দেন। আল্লাহ তাঁর নবী ﷺ-কে বলছেন, হে মুহাম্মদ, তাদের বলুন, অর্থাৎ আপনার জাতিকে বলুন। আয়াতে 'কুল', বলুন, শব্দটি লেখা নেই; অর্থ বোঝাতে তিনি তা যোগ করেছেন। আয়াতের শব্দও তাঁর কথার সঙ্গে মেলে, কারণ বক্তা নিজের পরিচয় দিচ্ছেন তাঁর পক্ষ থেকে আসা সতর্ককারী বলে।"
          },
          {
            "en": "Who is being told to run? Al-Qurtubi has the Prophet's ﷺ own people in view. At-Tabari and al-Muyassar explain the command with a wider address, ayyuha an-nas, O people. Either way the verb is plural and no kind of sinner is singled out. The person who prays and the person who has never prayed hear the same word. So the verse is poor material for pointing at a neighbour. Whoever hears it recited is among those being told to get up and go.",
            "bn": "দৌড়াতে বলা হচ্ছে কাদের? কুরতুবীর চোখে আছে নবী ﷺ-এর নিজের জাতি। তাবারী ও মুয়াসসার আদেশটা বোঝান আরও বড় ডাক দিয়ে: আইয়ুহান নাস, হে মানুষ। যেভাবেই ধরা হোক, আদেশটা সবাইকে একসঙ্গে, কোনো বিশেষ ধরনের গুনাহগারকে আলাদা করে নয়। যিনি নামাজ পড়েন আর যিনি কখনো পড়েননি, দুজনের কানে একই শব্দ আসে। তাই এ আয়াত প্রতিবেশীর দিকে আঙুল তোলার জিনিস নয়। তিলাওয়াত যার কানে পৌঁছায়, উঠে রওনা হওয়ার কথা তাকেও বলা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Verses, One Destination",
          "bn": "দশ আয়াত, গন্তব্যের নাম একবার"
        },
        "p": [
          {
            "en": "Words from f-r-r, the root for fleeing, come in ten verses of the Qur'an. In the other nine the word tells of a flight from something, or of a wish to get away. Musa (AS) fled from Pharaoh's people when he feared them (26:21). People run from death (33:16, 62:8), from the call of Nuh (AS) (71:6), from a brother on the Last Day (80:34). Startled donkeys bolt in 74:51. The rest are 18:18, 33:13 and 75:10. In none of these nine is the word for fleeing followed by ila, to, and a place to flee to.",
            "bn": "ফ-র-র ধাতু, যার অর্থ পালানো, কুরআনের দশটি আয়াতে এসেছে। বাকি নয়টি আয়াতে শব্দটি বলে কিছু একটা থেকে পালানোর কথা, কিংবা সরে পড়তে চাওয়ার কথা। মূসা (আঃ) ভয় পেয়ে ফেরাউনের লোকদের কাছ থেকে পালিয়েছিলেন (২৬:২১)। মানুষ পালায় মৃত্যু থেকে (৩৩:১৬, ৬২:৮), নূহ (আঃ)-এর ডাক থেকে (৭১:৬), শেষ দিনে নিজের ভাইয়ের কাছ থেকে (৮০:৩৪)। ৭৪:৫১ আয়াতে ছুটে পালায় ভয় পাওয়া গাধার পাল। বাকিগুলো ১৮:১৮, ৩৩:১৩ আর ৭৫:১০। এই নয়টির কোনোটিতেই পালানোর শব্দটির পরে 'ইলা', অর্থাৎ দিকে, বলে কোনো গন্তব্যের নাম আসেনি।"
          },
          {
            "en": "Among these ten, only 51:50 has the word as a command, and only here is it given an address: ila Allah, to Allah. This is our own observation from the wording of the ten verses, not a point made by the commentaries read here. It matters most beside 75:10, where man asks on the Last Day, where is the escape? The answer in 75:11 is that there is no refuge, and that verse has its own reflection. The command in 51:50 reaches the listener before that question has to be asked, while running can still take a person somewhere.",
            "bn": "এই দশটির মধ্যে শুধু ৫১:৫০ আয়াতেই শব্দটি আদেশ হয়ে এসেছে, আর শুধু এখানেই তার সঙ্গে ঠিকানা দেওয়া আছে: ইলাল্লাহ, আল্লাহর দিকে। এটি দশটি আয়াতের শব্দ পাশাপাশি রেখে আমাদের নিজেদের পর্যবেক্ষণ, এখানে পড়া তাফসীরগুলোর বক্তব্য নয়। এর গুরুত্ব সবচেয়ে বেশি টের পাওয়া যায় ৭৫:১০ আয়াতের পাশে। সেখানে শেষ দিনে মানুষ জিজ্ঞেস করে, পালানোর জায়গা কোথায়? ৭৫:১১ আয়াতের জবাব: কোনো আশ্রয় নেই। সে আয়াতের আলোচনা তার নিজের জায়গায় আছে। ৫১:৫০ আয়াতের আদেশ শ্রোতার কাছে পৌঁছে যায় সেই প্রশ্ন ওঠার আগেই, যখন দৌড়ালে এখনো কোথাও পৌঁছানো যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Away From What, Towards What",
          "bn": "কী ছেড়ে, কিসের দিকে"
        },
        "p": [
          {
            "en": "The verse names the destination but not the danger, so the commentators supply it. At-Tabari: flee, O people, from Allah's punishment to His mercy, by believing in Him, following His command and acting in obedience to Him. Al-Muyassar says nearly the same and adds belief in His Messenger. Al-Baghawi has from Allah's punishment to His reward, by faith and obedience. On this reading the ground is covered by belief and deeds.",
            "bn": "আয়াত গন্তব্যের নাম বলেছে, বিপদের নাম বলেনি। সেটা জানান তাফসীরকারেরা। তাবারীর ব্যাখ্যা: হে মানুষ, আল্লাহর শাস্তি থেকে তাঁর রহমতের দিকে পালাও, তাঁর উপর ঈমান এনে, তাঁর আদেশ মেনে, তাঁর আনুগত্যে আমল করে। মুয়াসসার প্রায় একই কথা বলে, সঙ্গে যোগ করে তাঁর রাসূলের উপর ঈমান। বাগাভীর কথায়, আল্লাহর শাস্তি থেকে তাঁর সওয়াবের দিকে, ঈমান ও আনুগত্যের পথে। এভাবে পড়লে পথটা পার হতে হয় ঈমান আর আমল দিয়ে।"
          },
          {
            "en": "Al-Qurtubi's own gloss is from disobeying Him to obeying Him. He then relays two sayings from Ibn 'Abbas (RA), without a chain: flee to Allah by repenting of your sins; and, flee from Him to Him, and act in obedience to Him. Al-Baghawi has the second as well. Ma'arif al-Qur'an, commenting on 51:50 to 51:55 together, gives the first, with the added words take shelter in Allah. Ibn Kathir does not name a danger at all: take refuge with Him, he says, and rely on Him in your affairs.",
            "bn": "কুরতুবীর নিজের ব্যাখ্যা: তাঁর নাফরমানি থেকে তাঁর আনুগত্যের দিকে। এরপর সনদ ছাড়াই তিনি ইবন আব্বাস (রাঃ)-এর দুটি কথা আনেন। এক, গুনাহ থেকে তওবা করে আল্লাহর দিকে পালাও। দুই, তাঁর থেকে তাঁরই দিকে পালাও, আর তাঁর আনুগত্যে আমল করো। দ্বিতীয় কথাটি বাগাভীতেও আছে। মাআরিফুল কুরআন ৫১:৫০ থেকে ৫১:৫৫ একসঙ্গে আলোচনা করে প্রথম কথাটি আনে, তাতে আল্লাহর কাছে আশ্রয় নেওয়ার কথাও যোগ হয়। ইবন কাসীর কোনো বিপদের নামই নেন না। তাঁর কথা: তাঁর কাছে আশ্রয় নাও, আর নিজেদের সব বিষয়ে তাঁর উপর ভরসা করো।"
          },
          {
            "en": "One reading in al-Qurtubi names a place on the map. Muhammad ibn 'Abdullah ibn 'Amr ibn 'Uthman ibn 'Affan explained the words as go out to Makkah. Al-Qurtubi passes it on and adds nothing. It is one man's reported reading, and no ruling about travel is drawn from it here. So the answers stand side by side: from punishment to mercy, from sins by way of repentance, into His care, out to Makkah. None of these commentators says that another answer is mistaken, and this article does not rank them.",
            "bn": "কুরতুবীর আনা একটি ব্যাখ্যায় মানচিত্রের এক জায়গার নামও আছে। মুহাম্মদ ইবন আবদুল্লাহ ইবন আমর ইবন উসমান ইবন আফফান কথাটা বুঝিয়েছেন এভাবে: মক্কার দিকে বেরিয়ে পড়ো। কুরতুবী তা শুধু উল্লেখ করেন, আর কিছু বলেন না। এ একজন মানুষের বর্ণিত ব্যাখ্যা, সফর নিয়ে কোনো বিধান এখানে এর থেকে টানা হচ্ছে না। উত্তরগুলো তাই পাশাপাশি থাকে: শাস্তি থেকে রহমতে, গুনাহ থেকে তওবার পথে, তাঁর আশ্রয়ে, মক্কার দিকে। এই তাফসীরকারদের কেউ অন্য উত্তরকে ভুল বলেননি, এ লেখাও কোনোটিকে আগে-পরে সাজায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Departures, Four Arrivals",
          "bn": "চার জায়গা ছেড়ে চার ঠিকানায়"
        },
        "p": [
          {
            "en": "As-Sa'di gives the fullest map of the journey. Fleeing to Him means leaving what Allah dislikes, outwardly and inwardly, for what He loves, outwardly and inwardly. Then he sets out four flights: from ignorance to knowledge, from disbelief to faith, from disobedience to obedience, and from heedlessness to the remembrance of Allah. Whoever completes these, he says, has completed the whole of the religion; what he dreaded is gone from him, and he has gained the utmost of what is sought. Dhu an-Nun al-Misri, in al-Qurtubi, also starts from ignorance to knowledge.",
            "bn": "এ সফরের সবচেয়ে পূর্ণ মানচিত্র দেন সা'দী। তাঁর দিকে পালানো মানে আল্লাহ যা অপছন্দ করেন, প্রকাশ্যে ও অন্তরে, তা ছেড়ে তিনি যা ভালোবাসেন, প্রকাশ্যে ও অন্তরে, তার দিকে যাওয়া। এরপর তিনি চারটি পালানোর কথা বলেন: অজ্ঞতা থেকে ইলমে, কুফর থেকে ঈমানে, নাফরমানি থেকে আনুগত্যে, গাফিলতি থেকে আল্লাহর জিকিরে। যে এগুলো পূর্ণ করল, সে গোটা দ্বীনই পূর্ণ করল। যা নিয়ে তার ভয় ছিল তা কেটে গেল, আর যা চাওয়ার ছিল তার শেষ সীমা সে পেয়ে গেল। কুরতুবীতে যুন-নূন মিসরীর কথাও শুরু হয় অজ্ঞতা থেকে ইলমের দিকে যাওয়া দিয়ে।"
          },
          {
            "en": "Each pair has two ends, and that is easy to miss. A habit dropped with nothing put in its place is a departure without an arrival. The pairs are also directions for whoever hears them. From disbelief to faith is a road held open, not a verdict to hand to a living person, whose heart Allah knows. And the last pair finds even those who have long believed and long obeyed, because heedlessness can settle on someone in the middle of a prayer.",
            "bn": "প্রতিটি জোড়ার দুটি মাথা আছে, কথাটা সহজেই চোখ এড়িয়ে যায়। বদভ্যাস ছাড়লাম, কিন্তু তার জায়গায় কিছু রাখলাম না, তাহলে রওনা হলাম ঠিকই, পৌঁছালাম না। জোড়াগুলো আবার শ্রোতার নিজের পথের নির্দেশনা। কুফর থেকে ঈমানে যাওয়ার কথাটা খোলা রাখা এক পথ, জীবিত কোনো মানুষের গায়ে সেঁটে দেওয়ার রায় নয়; তার অন্তরের খবর আল্লাহই জানেন। আর শেষ জোড়াটি তাদেরও খুঁজে নেয়, যারা বহুদিন ধরে ঈমান আর আনুগত্যে আছে। গাফিলতি তো নামাজের মাঝখানেও এসে বসতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Returning Is Called Fleeing",
          "bn": "ফিরে আসার নাম কেন পালানো"
        },
        "p": [
          {
            "en": "Coming back to someone is not usually called running away, and as-Sa'di explains why the word is right here. In returning to anyone other than Allah there are all kinds of fears and things disliked; in returning to Him there are all kinds of things loved, with safety, happiness and success. A person flees when danger lies behind and shelter lies ahead, and on his account that is exactly how this return stands. He adds a measure: the flight to Him is in proportion to the fear of Him.",
            "bn": "কারও কাছে ফিরে আসাকে সাধারণত পালানো বলা হয় না। এখানে শব্দটা কেন মানায়, সা'দী তা বুঝিয়ে দেন। আল্লাহ ছাড়া অন্য কারও কাছে ফিরে গেলে আছে নানা রকম ভয় আর অপছন্দের জিনিস। তাঁর কাছে ফিরলে আছে নানা রকম প্রিয় জিনিস, সঙ্গে নিরাপত্তা, সুখ আর সফলতা। মানুষ তো তখনই পালায় যখন বিপদ পেছনে আর আশ্রয় সামনে। সা'দীর কথা অনুযায়ী এই ফেরার অবস্থাও ঠিক তা-ই। তিনি একটা মাপকাঠিও দেন: তাঁকে ভয় যতখানি, তাঁর দিকে পালানোও ততখানি।"
          },
          {
            "en": "Ibn 'Abbas's (RA) words, from Him to Him, put the same Lord at both ends of the road: the One whose punishment is feared is the One to run to. So being afraid is no reason to stay away; it can be what starts a person walking. Three men who lived this are met at 9:118. As-Sa'di also writes that the servant flees from His decree to His decree. 'Umar (RA) once answered a question about plague in much the same terms, and the reflection on 2:243 tells that story. The shelter, too, is something Allah has decreed.",
            "bn": "ইবন আব্বাস (রাঃ)-এর 'তাঁর থেকে তাঁরই দিকে' কথাটায় পথের দুই মাথায় একই রব: যাঁর শাস্তির ভয়, ছুটে যেতে হবে তাঁরই কাছে। তাই ভয় লাগা দূরে থাকার কারণ নয়; সেই ভয় থেকেই কারও পথচলা শুরু হতে পারে। এভাবে বেঁচেছেন এমন তিনজন মানুষের দেখা মেলে ৯:১১৮ আয়াতে। সা'দী আরও লেখেন, বান্দা তাঁর ফয়সালা থেকে তাঁরই ফয়সালার দিকে পালায়। প্লেগ নিয়ে এক প্রশ্নের জবাবে উমর (রাঃ) প্রায় এমন কথাই বলেছিলেন, সে ঘটনা আছে ২:২৪৩ আয়াতের আলোচনায়। আশ্রয়টাও যে আল্লাহরই ফয়সালা।"
          }
        ]
      },
      {
        "h": {
          "en": "Sayings That Turn It Inward",
          "bn": "ভেতরের দিকে ফেরানো কিছু কথা"
        },
        "p": [
          {
            "en": "Al-Qurtubi also gathers sayings that move the danger inside a person. Abu Bakr al-Warraq: flee from obeying Satan to obeying the Most Merciful. Al-Junayd: Satan calls to falsehood, so flee to Allah and He will protect you from him. 'Amr ibn 'Uthman: flee from your own selves to your Lord. Ma'arif al-Qur'an, citing al-Qurtubi, words the first two as a single saying, in which the base self and the devil together invite a person to sin and deceive him, and his need is to take refuge in Allah.",
            "bn": "কুরতুবী এমন কিছু কথাও জড়ো করেন, যেখানে বিপদটা মানুষের নিজের ভেতরে। আবু বকর ওয়াররাক: শয়তানের আনুগত্য থেকে দয়াময়ের আনুগত্যের দিকে পালাও। জুনাইদ: শয়তান বাতিলের দিকে ডাকে, তাই আল্লাহর দিকে পালাও, তিনি তোমাদের তার হাত থেকে রক্ষা করবেন। আমর ইবন উসমান: নিজেদের নফস থেকে তোমাদের রবের দিকে পালাও। মাআরিফুল কুরআন কুরতুবীর বরাতে প্রথম দুজনের কথা একটি বক্তব্যে মিলিয়ে দেয়: নফস আর শয়তান মিলে মানুষকে গুনাহের দিকে ডাকে, ধোঁকা দেয়, তাই তার দরকার আল্লাহর কাছে আশ্রয় নেওয়া।"
          },
          {
            "en": "Others widen it to everything. Sahl ibn 'Abdullah, whom al-Baghawi quotes too: flee from all that is other than Allah to Allah. Al-Husayn ibn al-Fadl gives a reason: whoever flees to someone else is not protected from Him. And 'Amr ibn 'Uthman has a second saying that steadies the whole picture: flee to what has already gone ahead for you from Allah, and do not rely on your own movements. The runner has to run, yet it is not his speed that saves him. These are the sayings of individuals, given without chains.",
            "bn": "অন্যরা কথাটাকে ছড়িয়ে দেন সবকিছুর উপর। সাহল ইবন আবদুল্লাহ, যাঁর কথা বাগাভীও আনেন: আল্লাহ ছাড়া যা কিছু আছে, সব থেকে আল্লাহর দিকে পালাও। হুসাইন ইবন ফাদল কারণটা বলেন: যে অন্য কারও দিকে পালায়, সে আল্লাহর হাত থেকে রক্ষা পায় না। আমর ইবন উসমানের আরেকটি কথা পুরো ছবিটাকে স্থির করে: আল্লাহর কাছ থেকে তোমাদের জন্য যা আগেই নির্ধারিত হয়ে আছে তার দিকে পালাও, নিজেদের নড়াচড়ার উপর ভরসা কোরো না। দৌড়াতে তো হবেই, তবে দৌড়ের গতি কাউকে বাঁচায় না। এগুলো ব্যক্তিবিশেষের কথা, সনদ ছাড়া বর্ণিত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reason Given for Running",
          "bn": "দৌড়াতে বলার কারণ"
        },
        "p": [
          {
            "en": "Inni lakum minhu nadhirun mubin gives the listener a reason to move. At-Tabari spells it out: I am a warner to you from Allah; I warn you of His punishment and make you fear the torment He brought down on these nations whose stories He has told you, and which He will make them taste in the Hereafter. Mubin, he says, means that he makes his warning plain to you. Al-Qurtubi has, I warn you of His punishment for disbelief and disobedience. The same clause closes 51:51, after the command to set up no other god.",
            "bn": "ইন্নী লাকুম মিনহু নাযীরুম মুবীন: রওনা হওয়ার কারণটা শ্রোতা এখানে পেয়ে যান। তাবারী তা খুলে বলেন: আমি আল্লাহর পক্ষ থেকে তোমাদের সতর্ককারী; তোমাদের সতর্ক করছি তাঁর শাস্তি নিয়ে, ভয় দেখাচ্ছি সেই আযাবের, যা তিনি এসব জাতির উপর নামিয়েছেন, যাদের কাহিনি তোমাদের শুনিয়েছেন, আর যা আখিরাতেও তাদের ভোগ করাবেন। মুবীন মানে, তাঁর কথায়, তিনি তোমাদের কাছে সতর্কবাণী পরিষ্কার করে দেন। কুরতুবীর ব্যাখ্যা: কুফর ও নাফরমানির জন্য তাঁর শাস্তি নিয়ে তোমাদের সতর্ক করছি। আল্লাহর সঙ্গে আর কোনো ইলাহ না বানানোর আদেশের পর একই বাক্য দিয়ে শেষ হয় ৫১:৫১ আয়াতও।"
          },
          {
            "en": "The nations at-Tabari has in mind are the ones this surah has just named. Their end is told so that the hearer will move. The verse describes what the text describes, and it licenses nothing against any living person or community. None of the commentaries read here attaches a hadith from a named collection to the verse or gives an occasion for its revelation. The order of the sentence is worth keeping, too. The refuge is named first and the warning second, so the listener learns where to go before being told what to fear.",
            "bn": "তাবারী যে জাতিগুলোর কথা বলছেন, এ সূরা একটু আগেই তাদের কথা শুনিয়েছে। তাদের পরিণতি বলা হয়েছে যাতে শ্রোতা নিজে নড়ে ওঠে। আয়াত যা বর্ণনা করছে তা-ই বর্ণনা করছে; জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এখানে পড়া তাফসীরগুলোর কোনোটি এ আয়াতের সঙ্গে কোনো সংকলনের নাম দিয়ে হাদিস যোগ করে না, নাযিলের কোনো উপলক্ষও জানায় না। বাক্যের ক্রমটাও মনে রাখার মতো। আগে আশ্রয়ের নাম, পরে সতর্কবাণী। কী নিয়ে ভয়, তা শোনার আগেই শ্রোতা জেনে যান কোথায় যেতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Way My Feet Turn",
          "bn": "আমার পা কোন দিকে ঘোরে"
        },
        "p": [
          {
            "en": "Al-Muyassar closes with an example. It mentions that the Messenger of Allah ﷺ would turn to prayer when a matter weighed on him, and this, it says, is fleeing to Allah. It names no source or grading for the report; a narration on the same point, from Abu Dawud, is discussed at 18:10. What al-Muyassar adds is the link with this verse. Someone standing quite still in a corner of the house, hands folded, may be running as this verse means it, while someone who has been busy all day may not have set out.",
            "bn": "মুয়াসসার শেষ করে এক উদাহরণ দিয়ে। সেখানে বলা হয়েছে, কোনো বিষয় ভারী হয়ে উঠলে আল্লাহর রাসূল ﷺ নামাজের দিকে ফিরতেন, আর মুয়াসসারের কথায় এটাই আল্লাহর দিকে পালানো। বর্ণনাটির কোনো উৎস বা মান সেখানে বলা নেই; একই বিষয়ে আবু দাউদের এক বর্ণনার আলোচনা আছে ১৮:১০ আয়াতে। মুয়াসসার যা যোগ করে, তা হলো এ আয়াতের সঙ্গে যোগসূত্র। ঘরের এক কোণে হাত বেঁধে একদম স্থির দাঁড়িয়ে থাকা মানুষটি হয়তো এ আয়াতের অর্থে দৌড়াচ্ছেন। আবার সারা দিন ছুটোছুটি করা মানুষটি হয়তো এখনো রওনাই হননি।"
          },
          {
            "en": "Everyone has a first place to run when a day goes wrong: a screen, sleep, work, a friend's voice, an old quarrel. Some of these are harmless and some are not, but none is where the verse sends us. So take as-Sa'di's four roads and choose a step on whichever is nearest: a question about the religion finally asked, a sin left with repentance, a neglected duty done, a few minutes of remembrance in an idle hour. The step can be small. At the end of that road, in at-Tabari's words, is His mercy.",
            "bn": "দিনটা খারাপ গেলে সবারই ছুটে যাওয়ার একটা প্রথম জায়গা থাকে: ফোনের পর্দা, ঘুম, কাজ, বন্ধুর গলা, পুরোনো কোনো ঝগড়া। এর কিছু নির্দোষ, কিছু নয়, তবে আয়াত আমাদের এর কোনোটির দিকে পাঠায় না। তাই সা'দীর চারটি পথ সামনে রেখে যেটা সবচেয়ে কাছে, সেটায় একটা কদম ফেলুন: দ্বীনের যে প্রশ্নটা করা হয়নি সেটা করে ফেলা, তওবা করে একটা গুনাহ ছাড়া, ফেলে রাখা কোনো দায়িত্ব পালন করা, অবসরে কয়েক মিনিট জিকির। কদমটা ছোট হলেও চলে। সে পথের শেষে আছে, তাবারীর ভাষায়, তাঁর রহমত।"
          }
        ]
      }
    ]
  },
  "51:52": {
    "sections": [
      {
        "h": {
          "en": "After the Twice-Said Warning",
          "bn": "দুবার বলা সতর্কবাণীর পর"
        },
        "p": [
          {
            "en": "The verse closes a short run of direct address. 51:50 opens with fa-firru ila Allah, so flee to Allah, and ends inni lakum minhu nadhirun mubin, I am to you from Him a clear warner. 51:51 forbids setting up another god beside Allah and ends with the same clause, word for word. Then 51:52 opens with kadhalika, likewise, and the gaze turns from the listeners to the past: no messenger came to those before them without their saying, a magician or a madman.",
            "bn": "আয়াতটি সরাসরি সম্বোধনের ছোট একটি ধারার শেষ প্রান্তে। ৫১:৫০ শুরু হয় ফাফিররূ ইলাল্লাহ দিয়ে: অতএব আল্লাহর দিকে দৌড়াও। শেষ হয় ইন্নী লাকুম মিনহু নাযীরুম মুবীন দিয়ে: আমি তাঁর পক্ষ থেকে তোমাদের জন্য স্পষ্ট সতর্ককারী। ৫১:৫১ আল্লাহর সঙ্গে অন্য ইলাহ দাঁড় করাতে নিষেধ করে, আর শেষ হয় হুবহু ওই একই বাক্যে। তারপর ৫১:৫২ শুরু হয় কাযালিকা দিয়ে, অর্থাৎ এভাবেই। দৃষ্টি শ্রোতাদের থেকে সরে যায় অতীতের দিকে: এদের আগের লোকেদের কাছে যে রসূলই এসেছেন, তারা বলেছে, যাদুকর না হয় পাগল।"
          },
          {
            "en": "Ma'arif al-Qur'an treats 51:50 to 51:55 as a single group and comments only on 51:50, reporting Ibn 'Abbas (RA): flee from your sins and take shelter in Allah through repentance. On this verse it says nothing of its own. Read in order, the passage moves from an urgent call, to the refusal such calls have always met, to the instruction in 51:54 to turn away from them, for the Prophet ﷺ is not to be blamed. This verse stands at the hinge between the call and that release.",
            "bn": "মাআরিফুল কুরআন ৫১:৫০ থেকে ৫১:৫৫ পর্যন্ত আয়াতগুলোকে এক দলে রেখেছে, কিন্তু আলোচনা করেছে কেবল ৫১:৫০ নিয়ে। সেখানে ইবন আব্বাস (রাঃ)-এর কথা এনেছে: গুনাহ থেকে পালিয়ে তওবার মাধ্যমে আল্লাহর আশ্রয় নাও। এ আয়াত নিয়ে আলাদা কিছু বলেনি। ধারাবাহিকভাবে পড়লে অংশটি এগোয় তিন ধাপে। প্রথমে জরুরি এক ডাক। তারপর সেই প্রত্যাখ্যান, যা এমন ডাক সবসময় পেয়ে এসেছে। শেষে ৫১:৫৪-এর নির্দেশ: তাদের দিক থেকে মুখ ফিরিয়ে নাও, এর জন্য নবী ﷺ তিরস্কৃত হবেন না। ডাক আর সেই অব্যাহতির মাঝখানের জোড়াটাই এ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Not the First to Hear It",
          "bn": "এ কথা প্রথম শোনেননি"
        },
        "p": [
          {
            "en": "The commentators agree on what the verse is doing. Ibn Kathir opens with musalliyan nabiyyahu: Allah speaks consoling His Prophet ﷺ, saying that just as these idolaters said it to you, the deniers of old said it to their messengers. Al-Qurtubi names it in two words, hadha tasliya, this is consolation for the Prophet ﷺ: as your people denied you and said magician or madman, those before them denied and said the like. As-Sa'di uses Ibn Kathir's word, musalliyan li-rasulihi, consoling His Messenger.",
            "bn": "আয়াতটি কী কাজ করছে, সে ব্যাপারে তাফসীরকারেরা একমত। ইবন কাসীর শুরু করেন মুসাল্লিয়ান নাবিয়্যাহু দিয়ে: আল্লাহ তাঁর নবী ﷺ-কে সান্ত্বনা দিয়ে বলছেন, এই মুশরিকরা তোমাকে যা বলছে, আগের অস্বীকারকারীরাও তাদের রসূলদের তা-ই বলেছিল। কুরতুবী দুই শব্দে নাম দেন: হাযা তাসলিয়া, এটা নবী ﷺ-এর জন্য সান্ত্বনা। তোমার জাতি যেমন তোমাকে মিথ্যা বলেছে আর যাদুকর বা পাগল বলেছে, এদের আগের লোকেরাও তেমনি মিথ্যা বলেছিল আর একই কথা বলেছিল। সা'দীও ইবন কাসীরের শব্দটিই নেন: মুসাল্লিয়ান লিরাসূলিহি, তাঁর রসূলকে সান্ত্বনা দিয়ে।"
          },
          {
            "en": "Al-Baghawi does not use the word, but his gloss has the same shape: kama kadhdhabaka qawmuka, as your people have denied you and said magician or madman, so too. The English abridgment of Ibn Kathir heads the passage, All Messengers met the Same Type of Denial from Their Nations. What none of them says matters as much. The consolation promises no quick end to the label and no swift change of heart in the listeners. It changes only where the Prophet ﷺ stands, and that is enough to steady him.",
            "bn": "বাগাভী শব্দটা ব্যবহার করেন না, তবে তাঁর ব্যাখ্যার গড়ন একই: কামা কাযযাবাকা কাওমুকা, তোমার জাতি যেমন তোমাকে মিথ্যা বলেছে আর যাদুকর বা পাগল বলেছে, তেমনি। ইবন কাসীরের ইংরেজি সংক্ষেপে এ অংশের শিরোনাম: সব রসূলই নিজ নিজ জাতির কাছ থেকে একই ধরনের অস্বীকৃতি পেয়েছেন। কেউ কী বলেননি, সেটাও সমান জরুরি। এ সান্ত্বনা তকমা দ্রুত থেমে যাওয়ার কথা দেয় না, শ্রোতাদের মন শিগগির বদলে যাওয়ারও না। বদলায় শুধু নবী ﷺ-এর দাঁড়ানোর জায়গা, আর তাঁকে স্থির রাখতে সেটুকুই যথেষ্ট।"
          },
          {
            "en": "He no longer stands alone at the head of a strange fate. He stands at the end of a long line, every member of which heard the same words. Two of the commentators also say who them, in those before them, refers to. At-Tabari reads min qablihim as before Quraysh, the people of Muhammad ﷺ. Al-Baghawi reads it as before the disbelievers of Makkah. Both tie the pronoun to the first audience of the verse, the people who were saying these things at the time it came down.",
            "bn": "অদ্ভুত কোনো ভাগ্যের সামনে তিনি আর একা দাঁড়িয়ে নেই। তিনি দাঁড়িয়ে আছেন দীর্ঘ এক সারির শেষ মাথায়, যে সারির প্রত্যেকেই একই কথা শুনেছেন। 'এদের আগের লোকেরা' কথায় 'এদের' বলতে কারা, দুজন তাফসীরকার তাও জানিয়ে দেন। তাবারী মিন কাবলিহিম পড়েন এভাবে: মুহাম্মাদ ﷺ-এর জাতি কুরাইশের আগে। বাগাভী পড়েন: মক্কার কাফিরদের আগে। দুজনেই সর্বনামটিকে বাঁধেন আয়াতের প্রথম শ্রোতাদের সঙ্গে, অর্থাৎ আয়াত নাযিলের সময় যারা এসব কথা বলছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Poet Added, Nations Named",
          "bn": "কবি তকমা আর জাতিগুলোর নাম"
        },
        "p": [
          {
            "en": "At-Tabari and the Muyassar fill in both sides of the comparison. Just as Quraysh denied their Prophet Muhammad ﷺ, at-Tabari writes, and said of him huwa sha'irun aw sahirun aw majnun, he is a poet or a magician or a madman, so did the denying nations treat their messengers. The verse itself quotes only two of these words. The third, poet, comes from the two commentaries, as part of what they report Quraysh saying. The Muyassar gives the same three words in the same order.",
            "bn": "তুলনার দুই দিকই তাবারী আর মুয়াসসার ভরিয়ে দেন। তাবারী লেখেন, কুরাইশ যেমন তাদের নবী মুহাম্মাদ ﷺ-কে মিথ্যা বলেছিল আর তাঁর সম্পর্কে বলেছিল, হুয়া শা'ইরুন আও সাহিরুন আও মাজনূন, সে কবি, না হয় যাদুকর, না হয় পাগল, তেমনি অস্বীকারকারী জাতিগুলোও তাদের রসূলদের সঙ্গে করেছিল। আয়াত নিজে এর মধ্যে শুধু দুটি শব্দ উদ্ধৃত করে। তৃতীয়টি, কবি, এসেছে এই দুই তাফসীর থেকে, কুরাইশের মুখের কথা হিসেবে তারা যা বর্ণনা করেন তার অংশ হয়ে। মুয়াসসারও একই তিনটি শব্দ একই ক্রমে দেয়।"
          },
          {
            "en": "The Qur'an records the charge of poet elsewhere in its own words. At 52:30 it asks, or do they say, a poet for whom we await a misfortune of time? At 37:36 the deniers ask, are we to leave our gods for a mad poet? Neither commentator cites these verses here; they are added only to show that the Qur'an itself lists poet among the charges. The earlier nations' words are recorded too: the people of Nuh (AS) said a madman at 54:9, and Pharaoh called Musa (AS) mad at 26:27.",
            "bn": "কবি বলার অভিযোগ কুরআন অন্য জায়গায় নিজের ভাষায় তুলে রেখেছে। ৫২:৩০ আয়াতে প্রশ্ন: তারা কি বলে, সে এক কবি, যার জন্য আমরা কালের বিপদের অপেক্ষায় আছি? ৩৭:৩৬ আয়াতে অস্বীকারকারীরা বলে: আমরা কি এক পাগল কবির কথায় আমাদের ইলাহদের ছেড়ে দেব? দুই তাফসীরকারের কেউ এখানে এ আয়াতগুলো উল্লেখ করেননি। এগুলো আনা হলো শুধু এটুকু দেখাতে যে, কবি তকমাটিও কুরআন নিজেই অভিযোগগুলোর মধ্যে উল্লেখ করেছে। আগের জাতিগুলোর কথাও লেখা আছে। নূহ (আঃ)-এর জাতি ৫৪:৯ আয়াতে বলেছিল, এক পাগল। আর ২৬:২৭ আয়াতে ফেরাউন মূসা (আঃ)-কে পাগল বলেছিল।"
          },
          {
            "en": "At-Tabari then names the nations: the people of Nuh, 'Ad and Thamud, and Pharaoh and his people, alladhina ahalla Allahu bihim naqmatahu, on whom Allah brought down His retribution. The Muyassar ends on the same thought, fa-ahalla Allahu bihim naqmatahu. These are the peoples this surah has just walked through: Pharaoh at 51:38 to 51:40, 'Ad at 51:41, Thamud from 51:43, the people of Nuh at 51:46. So those before them is no abstraction here. The reader of the surah has just read how each of them ended.",
            "bn": "এরপর তাবারী জাতিগুলোর নাম বলেন: নূহের জাতি, আদ আর সামূদ, এবং ফেরাউন ও তার লোকজন, আল্লাযীনা আহাল্লাল্লাহু বিহিম নাকমাতাহু, যাদের ওপর আল্লাহ তাঁর শাস্তি নামিয়ে দিয়েছিলেন। মুয়াসসারও শেষ করে একই ভাবনায়: ফাআহাল্লাল্লাহু বিহিম নাকমাতাহু। এরা সেই জাতি, যাদের পাশ দিয়ে এ সূরা এইমাত্র হেঁটে এসেছে। ফেরাউন ৫১:৩৮ থেকে ৫১:৪০ আয়াতে, আদ ৫১:৪১ আয়াতে, সামূদ ৫১:৪৩ থেকে, আর নূহের জাতি ৫১:৪৬ আয়াতে। তাই এখানে 'আগের লোকেরা' কোনো বিমূর্ত কথা নয়। সূরার পাঠক এইমাত্র পড়ে এসেছেন, তাদের প্রত্যেকের পরিণতি কী হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Kadhalika Hangs On",
          "bn": "কাযালিকা কিসের সঙ্গে বাঁধা"
        },
        "p": [
          {
            "en": "Only al-Qurtubi stops on the grammar of the opening word, and he gives two possibilities without choosing. The ka of kadhalika, the like of, may be in the accusative. Then it rests on an implied verb: andhirukum indharan ka-indhari man taqaddamani min ar-rusul, I warn you with a warning like the warning of the messengers who came before me and warned their peoples. Read this way, kadhalika reaches back to the nadhirun mubin just repeated in 51:50 and 51:51, and links the Prophet's warning to theirs.",
            "bn": "শুরুর শব্দটির ব্যাকরণ নিয়ে থামেন শুধু কুরতুবী, আর তিনি দুটি সম্ভাবনা দেন, কোনোটিকে বেছে নেন না। কাযালিকা শব্দের কাফ, যার অর্থ 'মতো', নসবের অবস্থায় থাকতে পারে। তখন এর পেছনে একটা উহ্য ক্রিয়া থাকে: আনযিরুকুম ইনযারান কাইনযারি মান তাকাদ্দামানী মিনার রুসুল। অর্থাৎ, আমার আগে যে রসূলরা নিজ নিজ জাতিকে সতর্ক করেছিলেন, তাঁদের সতর্ক করার মতো করেই আমি তোমাদের সতর্ক করছি। এভাবে পড়লে কাযালিকা ফিরে যায় ৫১:৫০ ও ৫১:৫১-এ দুবার বলা নাযীরুম মুবীনের দিকে, আর নবী ﷺ-এর সতর্কবাণীকে জুড়ে দেয় তাঁদের সতর্কবাণীর সঙ্গে।"
          },
          {
            "en": "Or the ka may be in the nominative, on the reading al-amru kadhalika, the matter is thus, meaning like what came before. Al-Qurtubi then says whom each reading addresses. The first, he writes, is takhwif, a warning meant to make afraid, for those of the monotheists who disobey Allah. The second is for those who associate partners with Him. One reading speaks to believers who fall short; the other speaks to those who reject Him outright. The single word carries a warning either way.",
            "bn": "আবার কাফটি রফার অবস্থাতেও থাকতে পারে, আল-আমরু কাযালিকা অর্থে: ব্যাপারটা এমনই, অর্থাৎ আগে যা গেছে তার মতো। এরপর কুরতুবী বলেন, কোন পাঠ কাকে লক্ষ্য করে। তাঁর ভাষায় প্রথমটি তাখবীফ, ভয় দেখিয়ে সতর্ক করা, তাওহীদে বিশ্বাসীদের মধ্যে যারা আল্লাহর নাফরমানি করে তাদের জন্য। দ্বিতীয়টি তাদের জন্য, যারা তাঁর সঙ্গে শরীক করে। একটি পাঠ কথা বলে সেই মু'মিনদের সঙ্গে, যাদের আমলে ঘাটতি আছে। অন্যটি কথা বলে তাদের সঙ্গে, যারা তাঁকে সরাসরি অস্বীকার করে। যেভাবেই পড়া হোক, এই একটি শব্দ একটা সতর্কবাণী বহন করে।"
          },
          {
            "en": "Al-Qurtubi adds a point about recitation. The sense is complete at kadhalika, he reports, from Ya'qub and others, so a reciter may pause on that word before the sentence about the messengers begins. He does not tie the pause to either grammatical reading, and he does not rank the two readings. This article keeps both as he left them. On either, the consolation the other commentators describe still stands; what differs is whether the word looks back to the warner's refrain or simply states that the matter has always been so.",
            "bn": "তিলাওয়াত নিয়েও কুরতুবী একটা কথা যোগ করেন। তিনি ইয়াকূব ও অন্যদের সূত্রে জানান, অর্থ পূর্ণ হয় কাযালিকাতে গিয়ে। তাই রসূলদের নিয়ে বাক্যটি শুরুর আগে পাঠক এ শব্দে থামতে পারেন। এই থামাকে তিনি কোনো ব্যাকরণিক পাঠের সঙ্গে বাঁধেননি, আর দুই পাঠের মধ্যে কোনোটিকে এগিয়েও রাখেননি। এ প্রবন্ধও দুটিকে রেখে দিচ্ছে, যেমন তিনি রেখে গেছেন। যেকোনো পাঠেই অন্য তাফসীরকারদের বলা সান্ত্বনা বহাল থাকে। পার্থক্য শুধু এখানে: শব্দটি কি পেছনের সতর্ককারীর বারবার বলা কথার দিকে তাকায়, নাকি কেবল জানায় যে ব্যাপারটা চিরকাল এমনই ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Habit Older Than Makkah",
          "bn": "মক্কার চেয়েও পুরোনো অভ্যাস"
        },
        "p": [
          {
            "en": "The verse is built as a denial closed by an exception: ma ata... min rasulin illa qalu, there came no messenger... except that they said. No messenger is left outside it. As-Sa'di turns the sentence round in his own words: fa-ma arsala Allahu min rasulin illa ramahu qawmuhu bis-sihri aw al-junun, Allah sent no messenger but his people threw at him the charge of magic or madness. His verb, rama, means to throw at someone, and it pictures the labels as something hurled.",
            "bn": "আয়াতটির গড়ন হলো না-বাচক বাক্য, যা শেষ হয় এক ব্যতিক্রম দিয়ে: মা আতা... মির রাসূলিন ইল্লা কালূ, এমন কোনো রসূল আসেননি... যাঁকে তারা এ কথা বলেনি। কোনো রসূল এর বাইরে থাকেন না। সা'দী বাক্যটিকে নিজের ভাষায় ঘুরিয়ে বলেন: ফামা আরসালাল্লাহু মির রাসূলিন ইল্লা রামাহু কাওমুহু বিসসিহরি আওয়িল জুনূন। আল্লাহ যে রসূলকেই পাঠিয়েছেন, তাঁর জাতি তাঁর দিকে যাদু বা পাগলামির অভিযোগ ছুড়ে মেরেছে। তাঁর ক্রিয়াপদ রামা মানে ছোড়া। তাতে তকমাগুলো যেন ছুড়ে মারা ঢিল।"
          },
          {
            "en": "As-Sa'di adds that these sayings ma zalat da'ban wa 'adatan, have remained a practice and a habit, of the criminals who deny the messengers. A habit is not thought out afresh each time. It is picked up, repeated and passed along, and it saves its user the trouble of listening. He also calls what the polytheists said al-aqwal ash-shani'a, hideous sayings,. The labels, in his reading, are ugly as well as false.",
            "bn": "সা'দী যোগ করেন, এসব কথা মা যালাত দা'বান ওয়া আদাতান, রসূলদের অস্বীকারকারী অপরাধীদের চিরাচরিত রীতি আর অভ্যাস হয়ে আছে। অভ্যাস প্রতিবার নতুন করে ভেবে গড়া হয় না। তুলে নেওয়া হয়, বারবার বলা হয়, হাতে হাতে চলে যায়। আর যে ব্যবহার করে, তাকে শোনার ঝামেলা থেকে বাঁচিয়ে দেয়। মুশরিকদের কথাগুলোকে তিনি বলেন আল-আকওয়াল আশ-শানী'আ, জঘন্য কথা। তাঁর পাঠে তকমাগুলো কুৎসিত, আবার মিথ্যাও।"
          },
          {
            "en": "The same pair of words has already appeared in this surah. At 51:39 Pharaoh turns from Musa (AS) and says sahirun aw majnun, and the article on that verse sets out what each label claims and how the commentators read the small word aw. That ground is not covered again here. What 51:52 adds is the plural. What 51:39 told of one ruler and one messenger, this verse says of every people and every messenger, so that Pharaoh's reply becomes one instance of a rule.",
            "bn": "শব্দজোড়াটি এ সূরায় আগেই এসেছে। ৫১:৩৯ আয়াতে ফেরাউন মূসা (আঃ)-এর দিক থেকে মুখ ফিরিয়ে বলে, সাহিরুন আও মাজনূন। প্রতিটি তকমা কী দাবি করে আর ছোট্ট শব্দ 'আও' তাফসীরকারেরা কীভাবে পড়েন, সে আয়াতের প্রবন্ধে তা বিস্তারিত আছে। এখানে সে আলোচনা আর ফিরিয়ে আনা হচ্ছে না। ৫১:৫২ যা যোগ করে তা হলো বহুবচন। ৫১:৩৯ একজন শাসক আর একজন রসূলের যে কথা বলেছে, এ আয়াত তা বলে প্রত্যেক জাতি আর প্রত্যেক রসূল সম্পর্কে। এতে ফেরাউনের জবাব হয়ে যায় একটা নিয়মের একটি দৃষ্টান্তমাত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Passed Down, or Alike Within",
          "bn": "উত্তরাধিকার, নাকি ভেতরের মিল"
        },
        "p": [
          {
            "en": "The next verse asks the question this one raises. 51:53 says: a-tawasaw bihi, did they bequeath it to one another? Rather, they are a transgressing people. The English abridgment of Ibn Kathir explains the question as: have those of the past taught these words to the people of the present? Its answer is that they are a tyrannical people whose hearts are the same, so the later ones said what the earlier ones had said. That verse has its own place, and it is only pointed to here.",
            "bn": "এ আয়াত যে প্রশ্ন জাগায়, পরের আয়াত সেটাই করে। ৫১:৫৩ বলে: আতাওয়াসাও বিহি, তারা কি একে অন্যকে এরই অসিয়ত করে গেছে? বরং তারা সীমালঙ্ঘনকারী জাতি। ইবন কাসীরের ইংরেজি সংক্ষেপ প্রশ্নটির ব্যাখ্যা দেয় এভাবে: অতীতের লোকেরা কি এ কথাগুলো বর্তমানের লোকেদের শিখিয়ে দিয়ে গেছে? জবাবও সেখানেই: তারা উদ্ধত এক জাতি, যাদের হৃদয় একই রকম। তাই পরের লোকেরা আগের লোকেদের কথাই বলেছে। সে আয়াতের আলোচনা তার নিজের জায়গায়, এখানে শুধু ইশারা দেওয়া হলো।"
          },
          {
            "en": "Set this beside as-Sa'di's word habit. On the abridgment's explanation, the words recur with no teacher handing them on, because the hearts that speak them are alike. None of the commentaries consulted here attaches a hadith to this verse or gives an occasion for its revelation, so this article quotes no narration and names no setting beyond what at-Tabari and al-Baghawi say of its first audience. The verse is left to speak in its place in the surah, after the warning and before the release.",
            "bn": "কথাটা সা'দীর 'অভ্যাস' শব্দের পাশে রেখে দেখুন। সংক্ষেপটির ব্যাখ্যায়, কোনো শিক্ষক হাতে হাতে না দিলেও একই কথা বারবার ফিরে আসে, কারণ যে হৃদয়গুলো তা বলে সেগুলো একই রকম। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও বলেনি। তাই এ প্রবন্ধ কোনো বর্ণনা উদ্ধৃত করছে না। প্রথম শ্রোতাদের নিয়ে তাবারী আর বাগাভী যা বলেছেন, তার বাইরে কোনো প্রেক্ষাপটও দাঁড় করাচ্ছে না। আয়াতটি কথা বলুক সূরায় নিজের জায়গা থেকে, সতর্কবাণীর পরে আর অব্যাহতির আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Record, Not a Branding Iron",
          "bn": "বিবরণ, গায়ে দাগানোর লোহা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what earlier peoples said to their messengers, and at-Tabari and the Muyassar add how those peoples ended. It describes what the text describes and licenses nothing against any living person or community. No one alive today may be named, on the strength of this verse, as one of those before them, and no group may be branded the heirs of 'Ad or Thamud or Pharaoh's people. Their judgement was Allah's, and it is reported, not handed on.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায়, আগের জাতিগুলো তাদের রসূলদের কী বলেছিল। আর তাবারী ও মুয়াসসার যোগ করেন, সেই জাতিগুলোর পরিণতি কী হয়েছিল। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। এ আয়াতের জোরে আজকের কোনো মানুষকে 'আগের লোকেদের' একজন বলে চিহ্নিত করা যায় না। কোনো দলকে আদ, সামূদ বা ফেরাউনের লোকদের উত্তরসূরি বলে দেগে দেওয়াও যায় না। তাদের বিচার ছিল আল্লাহর। কুরআন তা জানিয়েছে, কারও হাতে তুলে দেয়নি।"
          },
          {
            "en": "The verse can be misused from the other side too. Its comfort was given to a messenger carrying revelation. A speaker, writer or leader who is criticised today cannot borrow it to recast every critic as a denier of the messengers, or every objection as the old slander returning. Disagreement with a person is not rejection of a prophet. And on al-Qurtubi's first reading, the warning in kadhalika is aimed at monotheists who disobey, which is to say at people very like the reader.",
            "bn": "আয়াতটির অপব্যবহার উল্টো দিক থেকেও হতে পারে। এর সান্ত্বনা দেওয়া হয়েছিল ওহী বহনকারী এক রসূলকে। আজ কোনো বক্তা, লেখক বা নেতা সমালোচনার মুখে পড়লে এ সান্ত্বনা ধার করে প্রত্যেক সমালোচককে রসূলদের অস্বীকারকারী বানাতে পারেন না। প্রতিটি আপত্তিকে সেই পুরোনো অপবাদের ফিরে আসা বলেও চালাতে পারেন না। কোনো মানুষের সঙ্গে দ্বিমত মানে নবীকে প্রত্যাখ্যান নয়। আর কুরতুবীর প্রথম পাঠ অনুযায়ী কাযালিকার সতর্কবাণী লক্ষ্য করে তাওহীদে বিশ্বাসী নাফরমানদের, অর্থাৎ পাঠকের মতোই মানুষদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Seats Beside the Verse",
          "bn": "আয়াতের পাশে দুটি আসন"
        },
        "p": [
          {
            "en": "The reader can sit in one of two places near this verse. The first is beside the one being consoled, at a distance. No reader is a messenger, but anyone who tells the truth, keeps a prayer, or refuses a wrong may be laughed at for it. The verse does not promise that the laughing will stop. It shows that the road was walked long before, by better people, and that the mockery did not decide where any of them ended. That is reason enough to keep going.",
            "bn": "এ আয়াতের কাছে পাঠক দুটি জায়গার যেকোনো একটিতে বসতে পারেন। প্রথমটি সান্ত্বনা পাওয়া মানুষটির পাশে, খানিকটা দূরত্ব রেখে। কোনো পাঠক রসূল নন। তবু যে সত্য বলে, নামাজ ধরে রাখে, বা অন্যায় করতে অস্বীকার করে, তাকে নিয়েও লোকে হাসতে পারে। আয়াত কথা দেয় না যে হাসি থেমে যাবে। দেখায় যে এ পথে আগেও হাঁটা হয়েছে, আমাদের চেয়ে অনেক ভালো মানুষেরা হেঁটেছেন। আর উপহাস তাঁদের কারও শেষ ঠিকানা ঠিক করে দেয়নি। এগিয়ে চলার জন্য এটুকুই যথেষ্ট কারণ।"
          },
          {
            "en": "The second seat is among the listeners, and it is the more honest seat to check. The old words still have living forms, quicker and politer than magician or madman, which let a person wave a reminder away without weighing it. As-Sa'di called such words a habit, and habits are what we do without noticing. The passage itself moves on to 51:55, and remind, for the reminder benefits the believers. Whether it benefits me depends on whether I hear it before I name its speaker.",
            "bn": "দ্বিতীয় আসনটি শ্রোতাদের মাঝে, আর নিজেকে যাচাই করতে হলে সেটাই বেশি জরুরি। পুরোনো কথাগুলোর আজও জীবন্ত রূপ আছে। যাদুকর বা পাগলের চেয়ে সেগুলো দ্রুত, ভদ্রও, আর সেগুলো দিয়ে কোনো নসিহত ওজন না করেই উড়িয়ে দেওয়া যায়। সা'দী এমন কথাকে অভ্যাস বলেছেন, আর অভ্যাস তো সেটাই, যা আমরা টের না পেয়েই করি। অংশটি নিজেও এগিয়ে যায় ৫১:৫৫-এর দিকে: আর উপদেশ দিতে থাক, উপদেশ মু'মিনদের উপকার করে। আমার উপকার হবে কি না, তা নির্ভর করে বক্তাকে কোনো নাম দেওয়ার আগে কথাটা আমি শুনি কি না তার ওপর।"
          }
        ]
      }
    ]
  },
  "51:53": {
    "sections": [
      {
        "h": {
          "en": "Six Words, Then a Turn",
          "bn": "ছয় শব্দের প্রশ্ন ও জবাব"
        },
        "p": [
          {
            "en": "The verse is six words long in Arabic: a-tawasaw bihi, bal hum qawmun taghun. Did they bequeath it to one another? Rather, they are a people who overstep. It answers the verse before it. 51:52 has just said that no messenger came to those before them without their saying, a magician or a madman. That verse has its own article and is not retold here. What matters for this one is the pattern 51:52 leaves behind: the same two words, in every age, from peoples who never met one another.",
            "bn": "আরবিতে আয়াতটি মাত্র ছয়টি শব্দের: আতাওয়াসাও বিহী, বাল হুম কাওমুন তাগূন। তারা কি একে অপরকে এর অসিয়ত করে গেছে? বরং তারা সীমা ছাড়িয়ে যাওয়া এক জাতি। আয়াতটি আগের আয়াতের পিঠে আসে। ৫১:৫২ এইমাত্র বলেছে, এদের আগের লোকেদের কাছে যে রসূলই এসেছেন, তারা বলেছে: যাদুকর, নয়তো পাগল। সে আয়াতের আলাদা প্রবন্ধ আছে, এখানে তার পুনরাবৃত্তি হবে না। এ আয়াতের জন্য দরকার শুধু ৫১:৫২ যে ছকটা রেখে যায়: যুগে যুগে একই দুটি শব্দ, এমন সব জাতির মুখে, যারা কেউ কাউকে কখনো দেখেনি।"
          },
          {
            "en": "So the question follows naturally: how did peoples separated by centuries reach the same words? Ibn Kathir names what the pronoun in bihi points to: hadhihi al-maqala, this saying. The Muyassar names it more widely, at-takdhib bir-rasul, denying the messenger. The verse gives its own answer in the word bal, rather, and moves on. Next, at 51:54, the Prophet ﷺ is told to turn away from them, for he is not to be blamed. None of the commentaries fetched for this verse attaches a hadith or an occasion of revelation to it.",
            "bn": "প্রশ্নটা তাই আপনা থেকেই আসে: শতাব্দীর ব্যবধানে থাকা জাতিগুলো একই কথায় পৌঁছাল কী করে? বিহী শব্দের সর্বনাম কোন দিকে ইঙ্গিত করছে, ইবন কাসীর তা বলে দেন: হাযিহিল মাকালা, এই কথাটা। মুয়াসসার আরও বড় করে বলে: আত-তাকযীব বির-রসূল, রসূলকে মিথ্যা বলা। আয়াত নিজের জবাব দেয় বাল, বরং, শব্দে, তারপর সামনে এগোয়। ৫১:৫৪ আয়াতে নবী ﷺ-কে বলা হয় তাদের থেকে মুখ ফিরিয়ে নিতে, এতে তাঁর কোনো দোষ নেই। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস বা নাযিলের প্রেক্ষাপট জোড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question That Shakes the Head",
          "bn": "ধমকের সুরে প্রশ্ন"
        },
        "p": [
          {
            "en": "The verb tawasaw speaks of something done within a group, one to another, as al-Baghawi's gloss makes plain with ba'duhum ba'dan, some of them to others. Its root gives wasiyya, a bequest or parting instruction. The Bengali translation used here renders it as a bequest handed down the generations, and adds in brackets that it means a final lesson. Al-Qurtubi and al-Baghawi both gloss the question as awsa awwaluhum akhirahum bit-takdhib, did the first of them enjoin denial on the last, and both add wa tawata'u 'alayhi, and did they agree on it together?",
            "bn": "তাওয়াসাও ক্রিয়াটি এমন কাজের কথা বলে, যা একটা দলের ভেতরে একে অপরের প্রতি ঘটে। বাগাভীর ব্যাখ্যায় বা'দুহুম বা'দান, তাদের কেউ কেউ অন্যদের, কথাটা থেকেই তা পরিষ্কার। এর ধাতু থেকে আসে অসিয়ত শব্দ, মানে উত্তরাধিকার হিসেবে রেখে যাওয়া নির্দেশ। এখানে ব্যবহৃত বাংলা অনুবাদ একে বলেছে বংশ পরম্পরায় দিয়ে আসা অসিয়ত, আর বন্ধনীতে যোগ করেছে: অন্তিম সবক। কুরতুবী ও বাগাভী দুজনেই প্রশ্নটার ব্যাখ্যা দেন আওসা আওওয়ালুহুম আখিরাহুম বিত-তাকযীব বলে: তাদের প্রথমজন কি শেষজনকে মিথ্যা বলার অসিয়ত করে গেছে? দুজনেই যোগ করেন ওয়া তাওয়াতাউ আলাইহি: আর তারা কি এ নিয়ে আগেভাগে একমত হয়েছিল?"
          },
          {
            "en": "The question does not seek information. Al-Qurtubi says the alif, the interrogative a- at the head of a-tawasaw, is lit-tawbikh wat-ta'ajjub, for rebuke and for wonder. Al-Baghawi names only the first: the alif in it is for rebuke. So the question carries a shake of the head. It asks something whose answer the speaker already knows, in order to show how strange the thing is. Could peoples so far apart really have handed this down like an heirloom? The wonder is earned, because the agreement across the generations is so exact.",
            "bn": "প্রশ্নটা কিছু জানতে চাওয়ার জন্য নয়। কুরতুবী বলেন, আতাওয়াসাও শব্দের শুরুতে প্রশ্নবোধক যে আলিফ, তা লিত-তাওবীখ ওয়াত-তাআজ্জুব: ভর্ৎসনা আর বিস্ময়ের জন্য। বাগাভী শুধু প্রথমটার কথা বলেন: এর আলিফ ভর্ৎসনার জন্য। প্রশ্নের ভেতরে তাই মাথা নাড়ার একটা ভঙ্গি আছে। বক্তা যার উত্তর আগে থেকেই জানেন, সেটাই জিজ্ঞেস করছেন, যাতে ব্যাপারটা কত অদ্ভুত তা চোখে পড়ে। এত দূরের জাতিগুলো কি সত্যিই পারিবারিক সম্পদের মতো এ কথা হাতে হাতে তুলে দিয়েছে? বিস্ময়টা অকারণ নয়, কারণ প্রজন্মের পর প্রজন্ম কথাগুলো হুবহু মিলে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fathers to Sons, or Nations",
          "bn": "বাপ থেকে ছেলে, না জাতিতে জাতিতে"
        },
        "p": [
          {
            "en": "Who is meant to have bequeathed it to whom? Here the commentators part ways. At-Tabari reads the question of Quraysh. He paraphrases it as asking whether these men of Quraysh, who denied Muhammad ﷺ over the truth he brought them, had been enjoined to deny him by their first ones and forefathers who passed away before them, so that they accepted it from them. He then says that the people of interpretation said much the same, and reports Qatada through two chains of narration.",
            "bn": "কে কাকে অসিয়ত করে গেছে বলে প্রশ্ন? এখানে তাফসীরকারদের পথ আলাদা হয়ে যায়। তাবারী প্রশ্নটাকে কুরাইশের প্রসঙ্গে পড়েন। তাঁর ভাষ্যে প্রশ্নটা এই: মুহাম্মাদ ﷺ যে সত্য নিয়ে এসেছেন, তার জন্য কুরাইশের যে লোকেরা তাঁকে মিথ্যা বলছে, তাদের কি তাদের আগে গত হওয়া পূর্বপুরুষেরা তাঁকে মিথ্যা বলার অসিয়ত করে গেছে? আর এরা কি তা তাদের কাছ থেকে মেনে নিয়েছে? তারপর তিনি বলেন, তাফসীরবিদেরাও প্রায় একই কথা বলেছেন, আর দুটি সনদে কাতাদার বক্তব্য উল্লেখ করেন।"
          },
          {
            "en": "In the first, Qatada says: awsa ulahum ukhrahum bit-takdhib, their first enjoined denial on their last. In the second: the first had enjoined denial on the one who came after. Al-Qurtubi and al-Baghawi use nearly the same words, the first of them to the last of them, without naming a people. On at-Tabari's reading the line runs inside one community, from fathers to sons, from the forefathers of Makkah to the men who now faced the Prophet ﷺ.",
            "bn": "প্রথম সনদে কাতাদা বলেন: আওসা উলাহুম উখরাহুম বিত-তাকযীব, তাদের প্রথমজন শেষজনকে মিথ্যা বলার অসিয়ত করে গেছে। দ্বিতীয়টিতে: প্রথমজন পরে আসা লোকটিকে মিথ্যা বলার অসিয়ত করে গিয়েছিল। কুরতুবী ও বাগাভীও প্রায় একই শব্দ ব্যবহার করেন, তাদের প্রথমজন থেকে শেষজন, তবে কোনো জাতির নাম নেন না। তাবারীর পাঠে ধারাটা চলে একটি সমাজের ভেতরেই। বাপ থেকে ছেলে, মক্কার পূর্বপুরুষদের কাছ থেকে সেই লোকেদের কাছে, যারা তখন নবী ﷺ-এর মুখোমুখি।"
          },
          {
            "en": "Ibn Kathir, the Muyassar and as-Sa'di read it more widely. The Muyassar asks whether al-awwalun wal-akhirun, the first and the last, enjoined on one another the denial of the messenger when they all said it. Ibn Kathir says the later ones said what the earlier ones had said, and the English abridgment glosses the question as whether those of the past taught these words to the people of the present. As-Sa'di speaks of these sayings coming from the first and the last alike. This article keeps both readings and settles neither. On both, the answer that follows is the same.",
            "bn": "ইবন কাসীর, মুয়াসসার ও সা'দী একে আরও বড় পরিসরে পড়েন। মুয়াসসারের প্রশ্ন: আল-আওওয়ালূন ওয়াল-আখিরূন, আগের ও পরের লোকেরা যখন সবাই একই কথা বলল, তখন কি তারা রসূলকে মিথ্যা বলার জন্য একে অপরকে অসিয়ত করেছিল? ইবন কাসীর বলেন, পরের লোকেরা তা-ই বলেছে যা আগের লোকেরা বলেছিল। তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণ প্রশ্নটার ব্যাখ্যা দেয় এভাবে: অতীতের লোকেরা কি বর্তমানের লোকেদের এ কথাগুলো শিখিয়ে দিয়ে গেছে? সা'দীও বলেন আগের ও পরের সবার মুখ থেকে বেরোনো কথার কথা। এ প্রবন্ধ দুটি পাঠই রাখছে, কোনোটির পক্ষে রায় দিচ্ছে না। দুই পাঠেই পরের জবাবটা এক।"
          }
        ]
      },
      {
        "h": {
          "en": "No Will Was Ever Written",
          "bn": "কোনো অসিয়তনামা লেখা হয়নি"
        },
        "p": [
          {
            "en": "Bal answers the question by setting it aside. At-Tabari spells the answer out: these polytheists did not enjoin it on their later ones, wa lakinnahum qawmun muta'addun tughatun 'an amri rabbihim, but they are a people who cross the line and overstep against their Lord's command, la ya'tamiruna li-amrihi wa la yantahuna 'amma nahahum 'anhu, not doing what He commands and not stopping at what He forbids. Al-Qurtubi puts it in one clause: lam yusi ba'duhum ba'dan, bal jama'ahum at-tughyan. They did not enjoin it on one another; tughyan brought them together.",
            "bn": "বাল শব্দটি প্রশ্নটাকে সরিয়ে রেখে জবাব দেয়। তাবারী জবাবটা খুলে বলেন: এই মুশরিকরা তাদের পরের লোকেদের এমন কোনো অসিয়ত করেনি। ওয়া লাকিন্নাহুম কাওমুন মুতাআদ্দূন তুগাতুন আন আমরি রব্বিহিম: বরং তারা এমন এক জাতি, যারা সীমা ডিঙায় আর রবের হুকুমের বিরুদ্ধে বাড়াবাড়ি করে। লা ইয়া'তামিরূনা লি-আমরিহী ওয়া লা ইয়ানতাহূনা আম্মা নাহাহুম আনহু: তাঁর হুকুম মানে না, আর যা নিষেধ করেছেন তা থেকে থামে না। কুরতুবী বলেন একটি বাক্যে: লাম ইউসি বা'দুহুম বা'দান, বাল জামাআহুমুত তুগইয়ান। তারা একে অপরকে অসিয়ত করেনি, তুগইয়ানই তাদের এক জায়গায় জড়ো করেছে।"
          },
          {
            "en": "The word for that excess, taghun, comes from the same root as tughyan. Al-Qurtubi defines tughyan as mujawazat al-hadd fil-kufr, going past the limit in disbelief. At-Tabari describes it by what it does: refusing the command, ignoring the prohibition. Ibn Kathir's gloss is two words, qawmun tughat, a people of tyrants. The answer is quietly severe. No council met, no will was written, no generation sat down to train the next. Nothing needed to be handed on, because the same state of the heart produced the same words wherever it was found.",
            "bn": "এই বাড়াবাড়ির শব্দ তাগূন, আর তুগইয়ান একই ধাতু থেকে এসেছে। কুরতুবী তুগইয়ানের সংজ্ঞা দেন মুজাওয়াযাতুল হাদ্দি ফিল কুফর: কুফরিতে সীমা পেরিয়ে যাওয়া। তাবারী এর পরিচয় দেন কাজ দিয়ে: হুকুম না মানা, নিষেধ না শোনা। ইবন কাসীরের ব্যাখ্যা দুই শব্দের: কাওমুন তুগাত, অত্যাচারী এক জাতি। জবাবটা শান্ত, কিন্তু কঠিন। কোনো সভা বসেনি, কোনো অসিয়তনামা লেখা হয়নি, কোনো প্রজন্ম পরের প্রজন্মকে বসিয়ে তালিম দেয়নি। কিছুই হাতে হাতে তুলে দিতে হয়নি। অন্তরের একই অবস্থা যেখানেই ছিল, সেখানেই একই কথা জন্ম নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Plenty That Fed the Excess",
          "bn": "প্রাচুর্য যখন বাড়াবাড়ির খোরাক"
        },
        "p": [
          {
            "en": "Al-Baghawi adds a single report from Ibn 'Abbas (RA), given without a chain, on what drove that excess. Their tughyan over what they had been given, and over the ease and plenty granted to them, he said, carried them to denying the Prophet ﷺ. In his wording the gift and the plenty both come from Allah, and the excess is theirs. What they had been given became the ground they stood on to refuse the one who called them back to the Giver. It is the only explanation of a cause that the commentaries fetched here offer.",
            "bn": "বাগাভী ইবন আব্বাস (রাঃ) থেকে একটিমাত্র বক্তব্য আনেন, কোনো সনদ ছাড়া, যে বাড়াবাড়িটা কোথা থেকে এল। তাঁর কথায়, তাদের যা দেওয়া হয়েছিল আর যে স্বচ্ছলতা ও প্রাচুর্য তাদের দেওয়া হয়েছিল, তা নিয়ে তুগইয়ানই তাদের নবী ﷺ-কে মিথ্যা বলার দিকে ঠেলে দিয়েছে। তাঁর ভাষ্যে দান আর প্রাচুর্য দুটোই আল্লাহর কাছ থেকে, বাড়াবাড়িটা তাদের নিজেদের। যা তারা পেয়েছিল, সেটাকেই তারা দাঁড়ানোর জায়গা বানাল, আর সেখানে দাঁড়িয়ে তাঁকে ফিরিয়ে দিল, যিনি তাদের দাতার দিকে ডাকছিলেন। এখানে দেখা তাফসীরগুলোর মধ্যে কারণ নিয়ে এটাই একমাত্র ব্যাখ্যা।"
          },
          {
            "en": "The Qur'an names the same movement elsewhere in plain words. At 96:6 and 96:7 it says: kalla inna al-insana la-yatgha, an ra'ahu istaghna, no, indeed man oversteps, because he sees himself as self-sufficient. The commentators do not cite those verses here; they are added only because the same root appears in them. Read together, they make a sober point. Plenty is a test, not a fault, and the same gift can leave one person grateful and another deaf. The line between the two runs through the heart, not through what a person owns.",
            "bn": "কুরআন অন্য জায়গায় সোজা ভাষায় একই গতির কথা বলে। ৯৬:৬ ও ৯৬:৭ আয়াতে আছে: কাল্লা ইন্নাল ইনসানা লা-ইয়াতগা, আর রাআহুস তাগনা। না, মানুষ অবশ্যই সীমা ছাড়ায়, কারণ সে নিজেকে অভাবমুক্ত মনে করে। তাফসীরকারেরা এখানে সে আয়াত উদ্ধৃত করেননি। একই ধাতু সেখানে আছে বলেই শুধু তা পাশে রাখা হলো। দুটো একসঙ্গে পড়লে একটা গম্ভীর কথা সামনে আসে। প্রাচুর্য দোষ নয়, পরীক্ষা। একই নেয়ামত কাউকে শোকরগুজার বানায়, কাউকে বধির। দুইয়ের মধ্যে ফারাকটা মানুষের সম্পদে নয়, তার অন্তরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts Cast in One Mould",
          "bn": "এক ছাঁচে গড়া অন্তর"
        },
        "p": [
          {
            "en": "Ibn Kathir and the Muyassar use the same phrase for why the words matched: tashabahat qulubuhum, their hearts resembled one another. The Muyassar adds wa a'maluhum bil-kufr wat-tughyan, and their deeds too, in disbelief and excess. Then both close the same way: so the later ones said what the earlier ones had said. Speech comes out of the heart. Where hearts have taken the same shape, the tongue finds the same words without being taught them, and two men who never met can sound like master and pupil.",
            "bn": "কথাগুলো কেন মিলে গেল, তার জন্য ইবন কাসীর ও মুয়াসসার একই বাক্যাংশ ব্যবহার করেন: তাশাবাহাত কুলূবুহুম, তাদের অন্তরগুলো একে অপরের মতো হয়ে গিয়েছিল। মুয়াসসার যোগ করে: ওয়া আ'মালুহুম বিল কুফরি ওয়াত তুগইয়ান, কুফরি আর বাড়াবাড়িতে তাদের আমলও এক রকম। তারপর দুজনেই একইভাবে শেষ করেন: তাই পরের লোকেরা তা-ই বলেছে, যা আগের লোকেরা বলেছিল। কথা বেরোয় অন্তর থেকে। অন্তর যেখানে একই চেহারা নেয়, সেখানে কেউ না শেখালেও জিভ একই শব্দ খুঁজে পায়। আর যে দুজন কখনো দেখা করেনি, তাদের কথা শোনায় যেন ওস্তাদ আর শাগরেদের।"
          },
          {
            "en": "As-Sa'di sets the two possibilities side by side. Were these sayings something they enjoined on one another, laqqana ba'duhum ba'dan, prompting one another with them, so that their agreement would be no surprise? Or were they a people of excess whose hearts and deeds were alike in disbelief, so that the sayings born of that excess came out alike as well? Wa hadha huwa al-waqi', he answers: this second is what actually happened. And he cites 2:118, where the Qur'an says the same thing in its own words.",
            "bn": "সা'দী দুটি সম্ভাবনা পাশাপাশি রাখেন। এ কথাগুলো কি তারা একে অপরকে অসিয়ত করেছিল, লাক্কানা বা'দুহুম বা'দান, একে অপরের মুখে তুলে দিয়েছিল, যাতে তাদের মিল দেখে অবাক হওয়ার কিছু না থাকে? নাকি তারা এমন বাড়াবাড়ির জাতি, কুফরিতে যাদের অন্তর ও আমল একই রকম, তাই সেই বাড়াবাড়ি থেকে জন্ম নেওয়া কথাও এক রকম হয়েছে? তাঁর জবাব: ওয়া হাযা হুওয়াল ওয়াকি', দ্বিতীয়টাই বাস্তবে ঘটেছে। সাক্ষী হিসেবে তিনি আনেন ২:১১৮, যেখানে কুরআন নিজের ভাষায় একই কথা বলে।"
          },
          {
            "en": "That verse reports those who do not know asking why Allah does not speak to them or send them a sign, and answers: kadhalika qala alladhina min qablihim mithla qawlihim, tashabahat qulubuhum. Thus spoke those before them, the like of their words; their hearts resemble each other. The phrase the commentators reach for here is the Qur'an's own. A near twin of this verse's ending stands at 52:32: or do their minds command them to this, or are they a transgressing people? It is pointed to here only, as one more place where the deniers' words are traced back to the excess within.",
            "bn": "সে আয়াতে আছে, যারা কিছু জানে না তারা বলে, আল্লাহ কেন আমাদের সঙ্গে কথা বলেন না, বা কোনো নিদর্শন কেন আসে না। জবাবে আয়াত বলে: কাযালিকা কালাল্লাযীনা মিন কাবলিহিম মিসলা কাওলিহিম, তাশাবাহাত কুলূবুহুম। তাদের আগের লোকেরাও এমনই বলত, হুবহু তাদের মতো, তাদের অন্তরগুলো একই রকম। তাফসীরকারেরা এখানে যে বাক্যাংশ টেনে আনেন, তা কুরআনেরই। এ আয়াতের শেষাংশের প্রায় যমজ আছে ৫২:৩২ আয়াতে: তাদের বুদ্ধি কি তাদের এ কথা বলতে বলে, নাকি তারা সীমালঙ্ঘনকারী এক জাতি? এখানে শুধু তার দিকে ইঙ্গিত করা হলো, আরেকটি জায়গা হিসেবে, যেখানে অস্বীকারকারীদের কথার শিকড় খোঁজা হয়েছে ভেতরের বাড়াবাড়িতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bequest Worth Passing On",
          "bn": "যে অসিয়ত রেখে যাওয়ার মতো"
        },
        "p": [
          {
            "en": "As-Sa'di does not stop with the deniers. Wa kadhalika al-mu'minun, he goes on: and so with the believers. When their hearts were alike in yielding to the truth, seeking it and striving for it, they hastened to believe in their messengers, to honour and revere them, and to speak to them in the way that befits them. On his reading, the likeness of hearts is not a feature of denial alone. It works in both directions. Hearts shaped by humility before the truth also find one another across the centuries, with no letter passed between them.",
            "bn": "সা'দী অস্বীকারকারীদের কথা বলেই থামেন না। ওয়া কাযালিকাল মু'মিনূন, তিনি বলে চলেন: মু'মিনদের ব্যাপারও তেমনি। হকের সামনে মাথা নোয়ানো, হক খোঁজা আর তার জন্য চেষ্টা করায় যখন তাদের অন্তর একই রকম হলো, তখন তারা ছুটে গিয়ে নিজেদের রসূলদের উপর ঈমান আনল। তাঁদের সম্মান করল, শ্রদ্ধা করল, আর তাঁদের সঙ্গে কথা বলল তাঁদের মর্যাদার উপযোগী ভাষায়। তাঁর পাঠে অন্তরের মিল শুধু অস্বীকারের বৈশিষ্ট্য নয়, তা দুই দিকেই কাজ করে। সত্যের সামনে বিনয়ে গড়া অন্তরও শতাব্দী পেরিয়ে একে অপরকে খুঁজে পায়, মাঝখানে কোনো চিঠি চালাচালি ছাড়াই।"
          },
          {
            "en": "The Qur'an uses this verse's very verb for the believers. At 103:3 it describes those who believe and do righteous deeds wa tawasaw bil-haqqi wa tawasaw bis-sabr, and who counsel one another to truth and counsel one another to patience. At 90:17 they counsel one another to patience and to compassion. The commentators do not cite these verses here; they are added because the word is the same. The deniers never needed to bequeath their refusal. The believers are described as bequeathing truth and patience on purpose, aloud, to one another.",
            "bn": "এ আয়াতের ক্রিয়াটিই কুরআন মু'মিনদের বেলায় ব্যবহার করেছে। ১০৩:৩ আয়াতে আছে ঈমান আনা ও নেক আমল করা লোকেদের কথা, ওয়া তাওয়াসাও বিল হাক্কি ওয়া তাওয়াসাও বিস সাবর: যারা পরস্পরকে হকের উপদেশ দেয় আর সবরের উপদেশ দেয়। ৯০:১৭ আয়াতে তারা পরস্পরকে সবর ও দয়ার উপদেশ দেয়। তাফসীরকারেরা এখানে এ আয়াতগুলো আনেননি। শব্দটা একই বলেই এগুলো পাশে রাখা হলো। অস্বীকারকারীদের নিজেদের অস্বীকার অসিয়ত করে যেতে হয়নি। আর মু'মিনদের ছবি এমন, যারা জেনেবুঝে, মুখ খুলে, একে অপরকে হক আর সবরের অসিয়ত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pattern, Not a Label",
          "bn": "ছক চেনায়, তকমা দেয় না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the peoples who called their messengers magicians and madmen, and the deniers of the Prophet's ﷺ own day. It licenses nothing against any living person or community. It traces a pattern of the heart; it does not hand anyone a label to fasten on someone today. No reader may name a neighbour, a group or a nation as the people who overstep on the strength of this verse. That judgement on those peoples was Allah's, and the verse reports it, not passes it on.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা পাঠে আছে: যে জাতিগুলো তাদের রসূলদের যাদুকর আর পাগল বলেছিল, আর নবী ﷺ-এর নিজের যুগের অস্বীকারকারীরা। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আয়াতটি অন্তরের একটা ছক চিনিয়ে দেয়। আজকের কারও গায়ে লাগানোর জন্য কোনো তকমা কারও হাতে তুলে দেয় না। এ আয়াতের জোরে কোনো পাঠক তার প্রতিবেশী, কোনো দল বা কোনো জাতিকে সীমালঙ্ঘনকারী জাতি বলে চিহ্নিত করতে পারেন না। সেসব জাতির ওপর রায় ছিল আল্লাহর। আয়াত তা জানিয়ে দেয়, অন্যের হাতে তুলে দেয় না।"
          },
          {
            "en": "The useful question turns inward. If refusal needs no teacher, then neither does my own. The excess at-Tabari describes, not doing what is commanded and not stopping at what is forbidden, can grow in anyone, and ease can feed it, as the report from Ibn 'Abbas (RA) suggests. The remedy the Qur'an points to is the other kind of mutual counsel: a circle of people who urge each other to truth and patience. A reader who hears the old dismissive words rising in their own mouth has found something to bring to Allah, not to others.",
            "bn": "কাজের প্রশ্নটা তাই ভেতরের দিকে ফেরে। অস্বীকারের যদি কোনো শিক্ষক না লাগে, তবে আমার অস্বীকারেরও লাগে না। তাবারী যে বাড়াবাড়ির কথা বলেন, হুকুম না মানা আর নিষেধে না থামা, তা যে কারও মধ্যে গজাতে পারে। আর ইবন আব্বাস (রাঃ)-এর বক্তব্যে যেমন ইঙ্গিত আছে, স্বচ্ছলতা তাকে খোরাক জোগাতে পারে। কুরআন যে প্রতিকারের দিকে দেখায়, তা অন্য রকম পারস্পরিক উপদেশ: এমন কিছু মানুষের সঙ্গ, যারা একে অপরকে হক আর সবরের তাগিদ দেয়। কোনো পাঠক যদি নিজের মুখেই সেই পুরোনো তাচ্ছিল্যের কথা উঠে আসতে শোনেন, তবে তিনি এমন কিছু পেয়েছেন, যা নিয়ে যেতে হবে আল্লাহর কাছে, অন্যের কাছে নয়।"
          }
        ]
      }
    ]
  },
  "51:55-56": {
    "sections": [
      {
        "h": {
          "en": "After Turn Away, Remind",
          "bn": "মুখ ফেরানোর পরও উপদেশ"
        },
        "p": [
          {
            "en": "The verses just before this pair are about denial. 51:52 says that no messenger came to earlier peoples without being called a sorcerer or a madman, and 51:53 asks whether they handed the charge down to each other as a bequest. Then 51:54: so turn away from them, for you are not to be blamed. Ibn Kathir, in the abridged English, glosses it as turning from the idolaters of Quraysh, with Allah saying, We blame you not. The very next words, wa dhakkir, keep the work going.",
            "bn": "এ আয়াত দুটির ঠিক আগের অংশের বিষয় অস্বীকার। ৫১:৫২ বলে, আগের জাতিগুলোর কাছে যে রসূলই এসেছেন, তাঁকেই তারা যাদুকর বা পাগল বলেছে। ৫১:৫৩ প্রশ্ন তোলে, তারা কি এই কথা পরস্পরকে অসিয়ত করে গেছে? তারপর ৫১:৫৪ আয়াতে নবী ﷺ-কে বলা হলো তাদের থেকে মুখ ফিরিয়ে নিতে, এতে তাঁর কোনো দোষ নেই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, এখানে কুরাইশের মুশরিকদের কথা হচ্ছে, আর আল্লাহ বলছেন: আমি তোমাকে দোষ দিই না। অথচ ঠিক পরের শব্দ ওয়া যাক্কির কাজটা থামতে দেয় না।"
          },
          {
            "en": "Al-Muyassar joins the two commands into a single instruction: alongside your turning from them, and your paying no attention to their efforts to discourage you, keep calling to Allah and keep admonishing those you were sent to. At-Tabari reads dhakkir the same way: admonish, O Muhammad, those to whom you were sent, for admonition benefits the people of faith in Allah. He supports it with Mujahid's short gloss, wa'izhum, admonish them. Turning from their discouragement, on this reading, is not turning from the mission.",
            "bn": "মুয়াসসার দুটি আদেশকে জুড়ে দেয় এক নির্দেশে। হে রসূল, তাদের থেকে মুখ ফেরানোর পাশাপাশি, আর তারা আপনাকে দমিয়ে দিতে যা করে সেদিকে ভ্রূক্ষেপ না করে, আল্লাহর দিকে দাওয়াত চালিয়ে যান, যাদের কাছে আপনাকে পাঠানো হয়েছে তাদের নসিহত করতে থাকুন। তাবারীও যাক্কির বুঝেছেন এভাবেই: হে মুহাম্মাদ, যাদের কাছে আপনি প্রেরিত, তাদের নসিহত করুন, কারণ নসিহত আল্লাহর প্রতি ঈমানদারদের উপকার করে। প্রমাণ হিসেবে তিনি আনেন মুজাহিদের ছোট্ট ব্যাখ্যা, ওয়াইযহুম: তাদের নসিহত করো। এই পাঠে দমিয়ে দেওয়ার চেষ্টা থেকে মুখ ফেরানো মানে দাওয়াত থেকে মুখ ফেরানো নয়।"
          },
          {
            "en": "With what does the Prophet ﷺ remind? Al-Qurtubi gives three answers: with admonition; with the Qur'an, which is Qatada's wording; and, under it is said, with punishment and the days of Allah. The surah has just told of such days, the angels sent to a criminal people in 51:32 and Pharaoh turning away in 51:39, and then of the built sky and paired creation in 51:47 to 51:49.",
            "bn": "নবী ﷺ কী দিয়ে উপদেশ দেবেন? কুরতুবী তিনটি জবাব দেন। নসিহত দিয়ে। কুরআন দিয়ে, এটি কাতাদার কথা। আর 'বলা হয়' বলে তৃতীয় মত: শাস্তি ও আল্লাহর দিনগুলোর কথা মনে করিয়ে দিয়ে। এমন দিনের কাহিনি সূরাটি একটু আগেই শুনিয়েছে: ৫১:৩২ আয়াতে অপরাধী জাতির কাছে ফেরেশতাদের পাঠানো, ৫১:৩৯ আয়াতে ফিরআউনের মুখ ফিরিয়ে নেওয়া। তারপর ৫১:৪৭ থেকে ৫১:৪৯ আয়াতে নির্মিত আকাশ আর জোড়ায় জোড়ায় সৃষ্টির কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Reminder Profits",
          "bn": "উপদেশে লাভ কার"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the second half in a line: only believing hearts benefit from it. Al-Qurtubi says the believers are singled out because they draw the benefit. But whom is the Prophet ﷺ told to address? Al-Baghawi records two answers. Muqatil: admonish the disbelievers of Makkah with the Qur'an, for it benefits those of them whom Allah already knew would believe. Al-Kalbi: admonish with the Qur'an those of your people who have believed. Al-Baghawi chooses neither.",
            "bn": "দ্বিতীয় অংশটুকু ইবন কাসীর এক কথায় বোঝান: এর উপকার পায় কেবল মু'মিন হৃদয়। কুরতুবী বলেন, মু'মিনদের আলাদা করে বলা হয়েছে, কারণ উপকারটা তারাই নেয়। কিন্তু নবী ﷺ কাদের উপদেশ দেবেন? বাগাভী দুটি জবাব লিখে রাখেন। মুকাতিলের মতে, কুরআন দিয়ে মক্কার কাফিরদের নসিহত করুন, কারণ তাদের মধ্যে যারা ঈমান আনবে বলে আল্লাহ আগেই জানেন, উপদেশ তাদের কাজে আসবে। কালবীর মতে, আপনার কওমের যারা ঈমান এনেছে, কুরআন দিয়ে তাদের নসিহত করুন। বাগাভী কোনোটিকেই বেছে নেন না।"
          },
          {
            "en": "Al-Muyassar names a further effect: reminding and admonition establish the proof against those who turn away. As-Sa'di explains why the benefit is tied to faith. The faith, fear of Allah, turning back to Him and following of His pleasure that believers carry make the reminder take effect in them and let the admonition land where it should. He cites 87:9 to 87:11: so remind, if the reminder benefits; whoever fears will be reminded, and the most wretched will avoid it.",
            "bn": "মুয়াসসার আরেকটি ফলের কথা বলে: উপদেশ ও নসিহতের মাধ্যমে যারা মুখ ফেরায় তাদের বিরুদ্ধে হুজ্জত কায়েম হয়ে যায়। উপকারটা কেন ঈমানের সঙ্গে বাঁধা, সা'দী তা খুলে বলেন। মু'মিনের ভেতরে আছে ঈমান, আল্লাহর ভয়, তাঁর দিকে ফেরা আর তাঁর সন্তুষ্টির খোঁজ। এগুলোই উপদেশকে তার ভেতরে কাজ করতে দেয়, নসিহত গিয়ে ঠিক জায়গায় পড়ে। প্রমাণ হিসেবে তিনি আনেন ৮৭:৯ থেকে ৮৭:১১: অতএব উপদেশ দাও, যদি উপদেশ উপকারে আসে; যে ভয় করে সে উপদেশ নেবে, আর চরম হতভাগা তা এড়িয়ে চলবে।"
          },
          {
            "en": "He adds an image for the other side: whoever has no faith and no readiness to accept the reminder is like salty ground that rain does not benefit. The verses describe what the text describes, the deniers of the Prophet's ﷺ own day and a condition of the heart, and they license nothing against any living person or community. No reader is appointed to decide that a neighbour is salty ground. The command left to every reader is to keep reminding.",
            "bn": "অন্য পক্ষের জন্য তিনি একটি উপমা দেন। যার ঈমান নেই, উপদেশ গ্রহণের প্রস্তুতিও নেই, সে লোনা মাটির মতো, বৃষ্টি যার কোনো কাজে আসে না। আয়াতগুলো যা বর্ণনা করে, তা-ই বর্ণনা করে: নবী ﷺ-এর নিজের যুগের অস্বীকারকারীরা আর হৃদয়ের একটি অবস্থা। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী লোনা মাটি কি না, সে রায় দেওয়ার দায়িত্ব কোনো পাঠককে দেওয়া হয়নি। প্রত্যেক পাঠকের জন্য রেখে যাওয়া আদেশ একটাই: উপদেশ দিয়ে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Reminding of What Is Known",
          "bn": "জানা কথা মনে করানো"
        },
        "p": [
          {
            "en": "As-Sa'di divides reminding into two kinds. The first reminds people of what they know in outline but not in detail. Allah formed human minds to love good and prefer it, and to dislike evil and turn from it, and His law agrees with that formation. So every command and prohibition of the law is itself a reminder. Reminding is complete, he says, when it mentions the good, the beauty and the benefit in what is commanded, and the harm in what is forbidden.",
            "bn": "সা'দী উপদেশকে দুই ভাগে ভাগ করেন। প্রথম ভাগে মনে করানো হয় এমন কথা, যার মোটামুটি ধারণা মানুষের আছে, খুঁটিনাটি জানা নেই। আল্লাহ মানুষের বুদ্ধিকে এমনভাবে গড়েছেন যে সে ভালোকে ভালোবাসে, ভালোকে আগে রাখে, মন্দকে অপছন্দ করে, মন্দ থেকে সরে থাকে। তাঁর শরিয়ত এই গড়নের সঙ্গে মিলে যায়। তাই শরিয়তের প্রতিটি আদেশ আর নিষেধ নিজেই একেকটি উপদেশ। তাঁর মতে, উপদেশ পূর্ণ হয় তখন, যখন আদিষ্ট কাজের কল্যাণ, সৌন্দর্য ও উপকার আর নিষিদ্ধ কাজের ক্ষতি দুটোই বলে দেওয়া হয়।"
          },
          {
            "en": "The second kind reminds believers of what they already know, but over which heedlessness and distraction have drawn a cover. It is repeated to them so that it settles firmly in their minds, so that they wake and act on what they have recalled, and so that it gives them fresh energy and resolve, bringing them benefit and raising them. On this account, hearing a familiar truth again is not wasted time. Repetition is exactly what he describes, and the verse promises that it profits.",
            "bn": "দ্বিতীয় ভাগে মু'মিনদের মনে করানো হয় এমন কথা, যা তারা আগে থেকেই জানে, কিন্তু গাফলতি আর অন্যমনস্কতা তার উপর পর্দা টেনে দিয়েছে। কথাটা তাদের সামনে বারবার আনা হয়, যাতে মনে গেঁথে যায়, যাতে তারা সজাগ হয় আর যা মনে পড়ল সে অনুযায়ী আমল করে, যাতে নতুন উদ্যম আর হিম্মত জাগে, যা তাদের উপকার দেয়, উপরে তোলে। এ হিসেবে পরিচিত সত্য আবার শোনা সময়ের অপচয় নয়। সা'দী বারবার শোনানোর কথাই বলেছেন, আর আয়াত কথা দিচ্ছে যে এতে উপকার আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Jinn and Humans Exist",
          "bn": "জিন ও মানুষ কেন সৃষ্ট"
        },
        "p": [
          {
            "en": "Then 51:56: wa ma khalaqtu al-jinna wal-insa illa li-ya'budun, I did not create the jinn and mankind except that they worship Me. Ibn Kathir restates it as a restriction: I created them only so that I may command them to worship Me, not because I need them. Al-Muyassar widens the frame: I created jinn and humans, and sent all the messengers, only for a lofty goal, the worship of Me alone. As-Sa'di likewise calls it the goal of their creation and of every messenger's call.",
            "bn": "তারপর ৫১:৫৬: ওয়া মা খালাকতুল জিন্না ওয়াল ইনসা ইল্লা লিয়া'বুদূন, আমি জিন ও মানুষকে সৃষ্টি করেছি শুধু এজন্য যে তারা আমার ইবাদত করবে। ইবন কাসীর কথাটা সীমা টেনে বলেন: আমি তাদের সৃষ্টি করেছি কেবল এজন্য যে তাদের আমার ইবাদতের আদেশ দেব, তাদের প্রতি আমার কোনো প্রয়োজন থেকে নয়। মুয়াসসার পরিসর আরও বড় করে। জিন ও মানুষকে সৃষ্টি আর সব রসূলকে পাঠানো, দুটোরই লক্ষ্য একটি মহান উদ্দেশ্য: কেবল আমারই ইবাদত। সা'দীও একে বলেন তাদের সৃষ্টির লক্ষ্য, আর সব রসূলের দাওয়াতের বিষয়।"
          },
          {
            "en": "As-Sa'di then says what this worship contains: knowing Him and loving Him, turning back to Him and coming towards Him, and turning away from all besides Him. Its completeness depends on knowing Allah; the more a servant knows his Lord, the more complete his worship. Al-Qurtubi adds the language. The root of 'ubudiyyah is humility and lowliness, and a road trodden smooth is called mu'abbad. 'Ibadah is obedience and ta'abbud is devotion. So li-ya'budun, he concludes, means that they humble themselves, submit and worship.",
            "bn": "এরপর সা'দী বলেন এই ইবাদতের ভেতরে কী কী আছে: তাঁকে চেনা, তাঁকে ভালোবাসা, তাঁর দিকে ফেরা, তাঁর দিকে এগিয়ে যাওয়া, আর তিনি ছাড়া সবকিছু থেকে মুখ ফেরানো। ইবাদতের পূর্ণতা নির্ভর করে আল্লাহকে চেনার উপর। বান্দা তার রবকে যত বেশি চেনে, তার ইবাদত তত পূর্ণ হয়। কুরতুবী যোগ করেন ভাষার দিকটা। উবূদিয়্যাহর মূলে আছে বিনয় আর হীনতা স্বীকার। পায়ে চলে চলে মসৃণ হয়ে যাওয়া পথকে বলা হয় মুআব্বাদ। ইবাদত মানে আনুগত্য, তাআব্বুদ মানে উপাসনার রীতি পালন। তাই তাঁর সিদ্ধান্ত, লিয়া'বুদূন মানে তারা বিনত হবে, নত হবে, ইবাদত করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Command, Submission or Knowledge",
          "bn": "আদেশ, আনুগত্য, না পরিচয়"
        },
        "p": [
          {
            "en": "What exactly does li-ya'budun name? The commentators record a genuine disagreement. Al-Baghawi reports 'Ali ibn Abi Talib (RA): except that I command them to worship Me and call them to My worship, and supports it with 9:31, and they were not commanded except to worship a single God. Al-Qurtubi gives the same from 'Ali (RA), except to command them to worship, adds that al-Zajjaj relied on this view, and cites the same verse. Ibn Kathir's own gloss, quoted above, runs along this line.",
            "bn": "লিয়া'বুদূন শব্দটি ঠিক কী বোঝায়? এ নিয়ে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে। বাগাভী আলী ইবন আবী তালিব (রাঃ)-এর কথা আনেন: অর্থাৎ যাতে আমি তাদের আমার ইবাদতের আদেশ দিই আর আমার ইবাদতের দিকে ডাকি। এর সমর্থনে তিনি আনেন ৯:৩১: আর তাদের আদেশ দেওয়া হয়েছিল কেবল এক ইলাহের ইবাদত করতে। কুরতুবীও আলী (রাঃ) থেকে একই কথা আনেন, ইবাদতের আদেশ দেওয়ার জন্য। তিনি জানান, যাজ্জাজ এই মতের উপর ভর করেছেন, আর সেই একই আয়াত উল্লেখ করেন। ইবন কাসীরের নিজের ব্যাখ্যা, যা আগে এসেছে, এই ধারারই।"
          },
          {
            "en": "A second reading comes from Ibn 'Abbas (RA), through 'Ali ibn Abi Talhah: except that they affirm My worship, willingly or unwillingly. Ibn Kathir carries it and notes that it was Ibn Jarir's choice. At-Tabari files it under those who say the meaning is that they yield to Me in servitude. Al-Qurtubi carries it too and explains the unwilling side: it is the trace of His making that can be seen in them. On this reading, every creature bows in some way, whether or not it chooses to.",
            "bn": "দ্বিতীয় পাঠ এসেছে ইবন আব্বাস (রাঃ) থেকে, আলী ইবন আবী তালহার সূত্রে: অর্থাৎ যাতে তারা ইচ্ছায় হোক বা অনিচ্ছায়, আমার ইবাদত স্বীকার করে। ইবন কাসীর মতটি এনে জানান, এটিই ইবন জারীরের পছন্দ। তাবারী মতটি রাখেন তাদের দলে, যারা বলেন অর্থ হলো তারা দাসত্বে আমার কাছে নতি স্বীকার করবে। কুরতুবীও মতটি আনেন, আর অনিচ্ছার দিকটা ব্যাখ্যা করেন এভাবে: তাদের মধ্যে আল্লাহর সৃষ্টিকর্মের যে ছাপ দেখা যায়, সেটাই অনিচ্ছার নতি। এই পাঠে প্রতিটি সৃষ্টি কোনো না কোনোভাবে মাথা নোয়ায়, সে চাক বা না চাক।"
          },
          {
            "en": "A third reading is knowledge. Al-Qurtubi and al-Baghawi both report Mujahid: except that they know Me. Al-Qurtubi quotes al-Tha'labi calling it a good view, and al-Baghawi calls it the best, with the same reason: had He not created them, His existence and His oneness would not be known. Both cite 43:87, if you ask them who created them, they will surely say Allah. Ibn Kathir gives the gloss illa li-ya'rifun from Ibn Jurayj. Al-Qurtubi also reports from Mujahid a different wording: except to command and forbid them.",
            "bn": "তৃতীয় পাঠ পরিচয়ের। কুরতুবী ও বাগাভী দুজনেই মুজাহিদের কথা আনেন: অর্থাৎ যাতে তারা আমাকে চেনে। কুরতুবী সা'লাবীর মন্তব্য উদ্ধৃত করেন, এটি উত্তম মত, আর বাগাভী একে বলেন সবচেয়ে ভালো। কারণ দুজনের একই: তিনি তাদের সৃষ্টি না করলে তাঁর অস্তিত্ব আর একত্ব জানা যেত না। দুজনেই আনেন ৪৩:৮৭: তুমি যদি তাদের জিজ্ঞেস করো কে তাদের সৃষ্টি করেছে, তারা অবশ্যই বলবে, আল্লাহ। ইবন কাসীর ইল্লা লিয়া'রিফূন ব্যাখ্যাটি আনেন ইবন জুরাইজ থেকে। কুরতুবী মুজাহিদ থেকে ভিন্ন আরেকটি কথাও আনেন: যাতে আমি তাদের আদেশ দিই, নিষেধ করি।"
          },
          {
            "en": "Other glosses sit near these. 'Ikrimah, in al-Qurtubi: to worship and obey, so that I reward the worshipper and punish the denier. Al-Kalbi, in al-Qurtubi and al-Baghawi: to affirm My oneness, the believer in hardship and ease, the disbeliever only in hardship. As-Suddi, in Ibn Kathir, says some worship benefits and some does not: their answer in 31:25, that Allah created the heavens and the earth, is worship, but with shirk it does not benefit them.",
            "bn": "এগুলোর কাছাকাছি আরও কিছু ব্যাখ্যা আছে। কুরতুবীতে ইকরিমা: ইবাদত ও আনুগত্যের জন্য, যাতে আমি ইবাদতকারীকে পুরস্কার দিই আর অস্বীকারকারীকে শাস্তি দিই। কুরতুবী ও বাগাভীতে কালবী: যাতে তারা আমার একত্ব স্বীকার করে। মু'মিন তা করে বিপদে ও সচ্ছলতায়, কাফির কেবল বিপদে। ইবন কাসীরে সুদ্দী বলেন, কিছু ইবাদত উপকারে আসে, কিছু আসে না। ৩১:২৫ আয়াতে আসমান-জমিন কে সৃষ্টি করেছে, এর জবাবে তারা বলে আল্লাহ। এটাও তাদের ইবাদত, কিন্তু শিরকের সঙ্গে তা কোনো কাজে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Believers Among Them",
          "bn": "তাদের মধ্যকার মু'মিনরা"
        },
        "p": [
          {
            "en": "A fourth position narrows the verse. Ibn Kathir reports ad-Dahhak: the believers are meant. Al-Baghawi gives it from al-Kalbi, ad-Dahhak and Sufyan: the verse is particular to the people of His obedience, supported by the reading of Ibn 'Abbas (RA), the jinn and mankind, of the believers, and by 7:179, We have created for Hell many of the jinn and mankind. Al-Qurtubi gives that reading as 'Abd Allah's. Ma'arif al-Qur'an names Dahhak and Sufyan Thawri.",
            "bn": "চতুর্থ মতটি আয়াতকে সীমিত করে। ইবন কাসীর দাহহাকের কথা আনেন: এখানে মু'মিনদের কথা বলা হয়েছে। বাগাভী কথাটা আনেন কালবী, দাহহাক ও সুফিয়ান থেকে: আয়াতটি কেবল আল্লাহর আনুগত্যকারীদের জন্য। সমর্থনে আছে ইবন আব্বাস (রাঃ)-এর কিরাআত, 'জিন ও মানুষের মধ্যে মু'মিনদের', আর ৭:১৭৯: আমি জাহান্নামের জন্য বহু জিন ও মানুষ সৃষ্টি করেছি। কুরতুবী এই কিরাআতকে বলেন আব্দুল্লাহর কিরাআত। মাআরিফুল কুরআন মতটির ধারক হিসেবে নাম নেয় দাহহাক ও সুফিয়ান সাওরীর।"
          },
          {
            "en": "Al-Qurtubi quotes al-Qushayri arguing that some narrowing is certain: the insane and young children were never commanded to worship, and whoever was created for Hell is not among those created for worship. So the verse is taken to mean the believers, as in 49:14, where the Bedouins said means a party of them. Close to this is the view of Zayd ibn Aslam, which at-Tabari lists first with several chains: what they were disposed to of wretchedness and felicity. The felicitous were created for worship, the wretched for disobedience.",
            "bn": "কুরতুবী কুশাইরীর যুক্তি উদ্ধৃত করেন, আয়াতে কিছুটা সীমা যে আছে তা নিশ্চিত। পাগল আর শিশুকে তো ইবাদতের আদেশই দেওয়া হয়নি। আর যাকে জাহান্নামের জন্য সৃষ্টি করা হয়েছে, সে ইবাদতের জন্য সৃষ্টদের দলে পড়ে না। তাই আয়াতটি মু'মিনদের অর্থে নেওয়া হয়, যেমন ৪৯:১৪ আয়াতে 'বেদুইনরা বলল' মানে তাদের একটি দল। এর কাছাকাছি যায়দ ইবন আসলামের মত, যা তাবারী একাধিক সনদে সবার আগে আনেন: তাদের যে দুর্ভাগ্য বা সৌভাগ্যের উপর গড়া হয়েছে, সেটাই। সৌভাগ্যবানদের সৃষ্টি ইবাদতের জন্য, হতভাগাদের সৃষ্টি নাফরমানির জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Deniers Stand",
          "bn": "অস্বীকারকারীরা কোথায় দাঁড়ায়"
        },
        "p": [
          {
            "en": "At-Tabari weighs the views and judges the reading of Ibn 'Abbas (RA) the more correct: I created the jinn and mankind only for Our worship and for humbling themselves to Our command. He then raises the obvious objection himself. How did they disbelieve, when He created them to humble themselves to His command? His answer: they are humbled to His decree, which He decreed upon them, for His decree runs over them and they cannot refuse it when it comes down. Whoever disbelieved opposed Him only in acting on what He commanded.",
            "bn": "তাবারী মতগুলো যাচাই করে ইবন আব্বাস (রাঃ)-এর পাঠকেই বেশি সঠিক বলেন: আমি জিন ও মানুষকে সৃষ্টি করেছি কেবল আমার ইবাদতের জন্য আর আমার আদেশের সামনে নত হওয়ার জন্য। তারপর স্বাভাবিক প্রশ্নটি তিনি নিজেই তোলেন। তিনি যদি তাদের সৃষ্টি করে থাকেন তাঁর আদেশের সামনে নত হওয়ার জন্য, তবে তারা কুফরি করল কীভাবে? তাঁর জবাব: আল্লাহ তাদের উপর যে ফয়সালা করেছেন, সেই ফয়সালার সামনে তারা নত হয়েই আছে। তাঁর ফয়সালা তাদের উপর চলে, নেমে এলে তা ঠেকানোর ক্ষমতা তাদের নেই। যে কুফরি করেছে, সে তাঁর বিরোধিতা করেছে কেবল তাঁর আদেশ মেনে আমল করার ক্ষেত্রে।"
          },
          {
            "en": "Al-Qurtubi carries the same question and answer. Ma'arif al-Qur'an asks how a creature made for a task could fail at it, and gathers answers. Some limit the verse to believers. Maulana Ashraf 'Ali Thanawi says Allah commanded all to worship and gave them free will, which some used rightly and some wrongly, and Ma'arif ties this to 'Ali (RA) as al-Baghawi quotes him. Tafsir Mazhari speaks of an innate capacity to worship, which each may use well or ruin.",
            "bn": "কুরতুবীও একই প্রশ্ন আর একই জবাব আনেন। মাআরিফুল কুরআন প্রশ্ন তোলে, কোনো কাজের জন্য সৃষ্টি করা হলে সৃষ্টি সে কাজে ব্যর্থ হয় কীভাবে, তারপর জবাবগুলো জড়ো করে। কেউ আয়াতকে মু'মিনদের মধ্যে সীমিত রাখেন। মাওলানা আশরাফ আলী থানভীর মতে, আল্লাহ সবাইকে ইবাদতের আদেশ দিয়েছেন, সঙ্গে দিয়েছেন ইচ্ছার স্বাধীনতা। কেউ তা ঠিকভাবে কাজে লাগিয়েছে, কেউ ভুলভাবে। মাআরিফ এটিকে বাগাভীর উদ্ধৃত আলী (রাঃ)-এর কথার সঙ্গে মেলায়। তাফসীরে মাযহারী বলে ইবাদতের এক সহজাত যোগ্যতার কথা, যা প্রত্যেকে ভালোভাবে কাজে লাগাতে পারে বা নষ্ট করতে পারে।"
          },
          {
            "en": "These are the positions with their holders: the command to worship, from 'Ali (RA); affirming worship willingly or unwillingly, from Ibn 'Abbas (RA), at-Tabari's choice; knowing Him, from Mujahid and Ibn Jurayj; the believers alone, from ad-Dahhak and others; and the disposition to felicity or wretchedness, from Zayd ibn Aslam. Ma'arif closes with Allah knows best, and this article chooses none of them.",
            "bn": "মতগুলো তাদের ধারকদের নামসহ এই: ইবাদতের আদেশ, আলী (রাঃ) থেকে। ইচ্ছায় বা অনিচ্ছায় ইবাদতের স্বীকৃতি, ইবন আব্বাস (রাঃ) থেকে, যা তাবারীর পছন্দ। তাঁকে চেনা, মুজাহিদ ও ইবন জুরাইজ থেকে। কেবল মু'মিনরা, দাহহাক ও অন্যদের থেকে। আর সৌভাগ্য বা দুর্ভাগ্যের গড়ন, যায়দ ইবন আসলাম থেকে। মাআরিফ আলোচনা শেষ করে 'আল্লাহই ভালো জানেন' বলে। এ লেখাও এদের কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Provision Asked of Them",
          "bn": "তাদের কাছে রিযক চাওয়া হয় না"
        },
        "p": [
          {
            "en": "The purpose is followed at once by what it is not. 51:57: I do not want from them any provision, nor do I want them to feed Me. 51:58: indeed it is Allah who is the Provider, the possessor of strength, the Firm. Ibn Kathir, in the abridged English, says Allah does not need His creatures; they need Him in all conditions, and He alone is their Creator and Provider. As-Sa'di ends his note on 51:56 alike: He did not create them out of need.",
            "bn": "উদ্দেশ্যের কথার পরপরই আসে, উদ্দেশ্যটা কী নয়। ৫১:৫৭: আমি তাদের কাছে কোনো রিযক চাই না, এও চাই না যে তারা আমাকে খাওয়াবে। ৫১:৫৮: নিশ্চয়ই আল্লাহই রিযকদাতা, শক্তির অধিকারী, প্রবল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, আল্লাহর তাঁর সৃষ্টির কোনো প্রয়োজন নেই, সব অবস্থায় তারাই তাঁর মুখাপেক্ষী, আর তিনি একাই তাদের স্রষ্টা ও রিযকদাতা। সা'দীও ৫১:৫৬ আয়াতের আলোচনা শেষ করেন একই কথায়: প্রয়োজন থেকে তিনি তাদের সৃষ্টি করেননি।"
          },
          {
            "en": "Ibn Kathir attaches a hadith qudsi here, on giving oneself over to Allah's worship and the provision that follows, and quotes it in Imam Ahmad's wording. At-Tirmidhi records it as 2466, from Abu Hurayrah (RA), and grades it hasan gharib, so it is mentioned here and not quoted. Its theme, that worship and provision go together, is the one the next two verses state outright: Allah asks no provision of His servants, and He alone is the Provider (51:57-58).",
            "bn": "ইবন কাসীর এখানে একটি হাদীসে কুদসী যুক্ত করেন, আল্লাহর ইবাদতে নিজেকে সঁপে দেওয়া ও তার পরের রিযক নিয়ে, আর তা আনেন ইমাম আহমাদের শব্দে। তিরমিযী এটি বর্ণনা করেছেন ২৪৬৬ নম্বরে, আবু হুরায়রা (রাঃ) থেকে, এবং একে হাসান গরীব বলেছেন, তাই এখানে কেবল এর উল্লেখ করা হলো, উদ্ধৃতি নয়। এর বিষয়, ইবাদত আর রিযক একসাথে চলে, পরের দুই আয়াত সেটাই স্পষ্ট বলে: আল্লাহ তাঁর বান্দাদের কাছে কোনো রিযক চান না, তিনিই একমাত্র রিযকদাতা (৫১:৫৭-৫৮)।"
          },
          {
            "en": "Ma'arif al-Qur'an answers a remaining worry directly: creating a being for worship does not make it unfit for the other functions of life. The surah has already said, in 51:22, that in the heaven is your provision. Read together, these verses ask for a heart turned to its Lord in knowledge and love, keep reminding it in 51:55, and leave the provision with the Provider.",
            "bn": "বাকি একটি দুশ্চিন্তার জবাব মাআরিফুল কুরআন সরাসরি দেয়: কাউকে ইবাদতের জন্য সৃষ্টি করার অর্থ এই নয় যে জীবনের অন্য কাজের জন্য সে অযোগ্য। সূরাটি আগেই ৫১:২২ আয়াতে বলে রেখেছে, আকাশে রয়েছে তোমাদের রিযক। সব মিলিয়ে পড়লে আয়াতগুলো চায় এমন একটি হৃদয়, যা জ্ঞান আর ভালোবাসা নিয়ে রবের দিকে ফেরে। ৫১:৫৫ আয়াত সেই হৃদয়কে উপদেশ দিয়ে জাগিয়ে রাখে, আর রিযকের ভার থাকে রিযকদাতার হাতে।"
          }
        ]
      }
    ]
  },
  "51:57": {
    "sections": [
      {
        "h": {
          "en": "Nine Words After the Purpose",
          "bn": "উদ্দেশ্যের পরে নয়টি শব্দ"
        },
        "p": [
          {
            "en": "Ma uridu minhum min rizqin wa-ma uridu an yut'imun: I do not want from them any provision, nor do I want them to feed Me. In Arabic the verse is nine words. It follows directly on 51:56, where Allah says He created jinn and humankind only to worship Him, and that verse has its own article. Here the speaker is still Allah, in the first person, and what He says next is what He does not want from those same creatures.",
            "bn": "মা উরীদু মিনহুম মির রিযকিন ওয়া মা উরীদু আঁই ইউত'ইমূন: আমি তাদের কাছে কোনো রিজিক চাই না, এও চাই না যে তারা আমাকে খাওয়াবে। আরবিতে আয়াতটি নয়টি শব্দের। ঠিক আগের আয়াত ৫১:৫৬-এ আল্লাহ বলেছেন, জিন ও মানুষকে তিনি সৃষ্টি করেছেন কেবল তাঁর ইবাদতের জন্য। সে আয়াতের আলাদা প্রবন্ধ আছে। এখানেও আল্লাহ নিজের কথা নিজেই বলছেন। আর এবার বলছেন, সেই সৃষ্টির কাছ থেকে তিনি কী চান না।"
          },
          {
            "en": "The verse is built from two matching negations. Ma uridu, I do not want, is said twice, and each time it governs a different object: first rizq, provision, then the act of feeding. Ibn Kathir's abridged English renders the pair as I seek not any provision from them nor do I ask that they should feed Me. The verse that follows, 51:58, turns from denial to affirmation and names Allah as the Provider. That verse is not covered here; it is enough to know that the denial does not stand alone.",
            "bn": "আয়াতটি গড়া দুটি জোড়া না-বাচক বাক্যে। মা উরীদু, আমি চাই না, কথাটি দুবার এসেছে, আর দুবার দুটি আলাদা জিনিসের কথা বলেছে। প্রথমবার রিযক বা জীবিকা, দ্বিতীয়বার খাওয়ানোর কাজ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি অনুবাদে জোড়াটি এসেছে এভাবে: আমি তাদের কাছে কোনো জীবিকা খুঁজি না, এও চাই না যে তারা আমাকে খাওয়াবে। পরের আয়াত ৫১:৫৮ অস্বীকার থেকে ঘোষণায় যায়, আল্লাহকে রিজিকদাতা বলে নাম দেয়। সে আয়াত এখানে আলোচ্য নয়। এটুকু জানাই যথেষ্ট যে এই অস্বীকার একা দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Min That Widens",
          "bn": "এক 'মিন', যা পরিধি বাড়ায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi starts with a point of grammar. In min rizqin, the min is sila, a connective particle, so the phrase means simply rizqan, provision. He follows it at once with the sense he draws: rather, I am the Provider and the Giver. On his reading the particle leaves the sense unchanged, and the noun stays indefinite. What is denied is not one kind of provision but any provision at all, which is how the English any provision catches it.",
            "bn": "কুরতুবী শুরু করেন ব্যাকরণের একটি কথা দিয়ে। মিন রিযকিন বাক্যাংশের 'মিন' হলো সিলা, অর্থাৎ সংযোগের অব্যয়। তাই কথাটির মানে দাঁড়ায় শুধু রিযকান, কোনো রিজিক। এর পরপরই তিনি অর্থটি টেনে আনেন: বরং আমিই রিজিকদাতা, আমিই দানকারী। তাঁর ব্যাখ্যায় অব্যয়টি অর্থে কোনো বদল আনে না, আর রিযক শব্দটি অনির্দিষ্টই থাকে। ফলে অস্বীকার কোনো বিশেষ ধরনের রিজিকের নয়, যেকোনো রিজিকের। ইংরেজির any provision কথাটিও সেটাই ধরে।"
          },
          {
            "en": "Al-Muyassar, the plain modern commentary, takes the same turn in almost the same words. After restating the verse it adds: for I am the Provider, the Giver. It then says that He, glory be to Him, is not in need of the creation; rather they are poor before Him in all their states, and He is their Creator, their Provider and the One free of need of them. In both commentaries the denial in 51:57 is already leaning on the name that 51:58 will speak aloud.",
            "bn": "আধুনিক সহজ তাফসীর মুয়াসসারও প্রায় একই কথায় একই দিকে মোড় নেয়। আয়াতটি আবার বলে সে যোগ করে: কেননা আমিই রিজিকদাতা, দানকারী। তারপর বলে, তিনি পবিত্র, সৃষ্টির কাছে তাঁর কোনো প্রয়োজন নেই। বরং সব অবস্থায় তারাই তাঁর কাছে মুখাপেক্ষী। তিনিই তাদের স্রষ্টা, তিনিই তাদের রিজিকদাতা, আর তিনি তাদের থেকে অমুখাপেক্ষী। দুই তাফসীরেই ৫১:৫৭-এর অস্বীকার ভর দিয়ে আছে সেই নামের উপর, যা ৫১:৫৮ জোরে উচ্চারণ করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision Meant for His Creatures",
          "bn": "তাঁর সৃষ্টির জন্য রিজিক"
        },
        "p": [
          {
            "en": "The commentators part ways on one question: provision for whom, and feeding whom? At-Tabari gives his own reading first. I do not want from those I created among jinn and humans any provision that they would provide for My creation, and I do not want from them any sustenance, qut, that they would sustain them with, nor any food, ta'am, that they would feed them with. On this reading the verse is about the creatures' needs, not about Allah's, and the servants are not appointed as feeders of the world.",
            "bn": "এখানে তাফসীরকারদের পথ আলাদা হয় একটি প্রশ্নে: রিজিক কার জন্য, আর খাওয়ানো কাকে? তাবারী আগে নিজের ব্যাখ্যা দেন। জিন ও মানুষের মধ্যে যাদের আমি সৃষ্টি করেছি, তাদের কাছে আমি এমন রিজিক চাই না যা তারা আমার সৃষ্টিকে দেবে। তাদের কাছে আমি কূত, অর্থাৎ জীবনধারণের রসদও চাই না যা দিয়ে তারা সৃষ্টিকে বাঁচিয়ে রাখবে, কিংবা তা'আম, অর্থাৎ খাবারও চাই না যা তারা সৃষ্টিকে খাওয়াবে। এই পাঠে আয়াতের কথা সৃষ্টির প্রয়োজন নিয়ে, আল্লাহর প্রয়োজন নিয়ে নয়। বান্দাদের দুনিয়ার অন্নদাতা বানানো হয়নি।"
          },
          {
            "en": "Al-Baghawi reads it in the same direction. Ma uridu minhum min rizqin means that they should provide for anyone of My creation, and he adds, or that they should provide for themselves. Wa-ma uridu an yut'imun means that they should feed anyone of My creation. Al-Qurtubi records this reading as well, but under the word qila, it is said: the meaning is, I do not want them to provide for My servants, nor to feed them. So one line runs through all three, though only at-Tabari makes it his own.",
            "bn": "বাগাভীও একই দিকে পড়েন। মা উরীদু মিনহুম মির রিযকিন মানে, তারা আমার সৃষ্টির কাউকে রিজিক দেবে, তা আমি চাই না। সঙ্গে তিনি যোগ করেন: কিংবা নিজেদের রিজিক জোগাবে, তাও না। আর ওয়া মা উরীদু আঁই ইউত'ইমূন মানে, তারা আমার সৃষ্টির কাউকে খাওয়াবে, তা আমি চাই না। কুরতুবীও এই ব্যাখ্যাটি রেখেছেন, তবে 'কীলা', অর্থাৎ 'বলা হয়' শব্দের অধীনে: অর্থ হলো, আমি চাই না তারা আমার বান্দাদের রিজিক দিক বা তাদের খাওয়াক। তিনজনের মধ্যেই এই সুতো আছে, যদিও একে নিজের মত হিসেবে নেন কেবল তাবারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Feeding Their Own Selves",
          "bn": "নিজেদের মুখের অন্ন"
        },
        "p": [
          {
            "en": "The second reading comes from Ibn 'Abbas. At-Tabari, after giving his own view, says the people of interpretation said something similar, and cites one report: from Ibn Bashshar, with a chain through Abu l-Jawza', that Ibn 'Abbas said of this verse, yut'imuna anfusahum: that they feed themselves. On these words, what Allah says He does not want is that they should feed themselves: their own keep is not the purpose for which they were created, a purpose the previous verse has already named.",
            "bn": "দ্বিতীয় ব্যাখ্যাটি ইবন আব্বাস (রাঃ)-এর। নিজের মত দেওয়ার পর তাবারী বলেন, তাফসীরবিদেরাও এর কাছাকাছি কথা বলেছেন। প্রমাণ হিসেবে তিনি একটিমাত্র বর্ণনা আনেন: ইবন বাশশার থেকে, আবুল জাওযার সূত্রে, ইবন আব্বাস (রাঃ) এ আয়াত সম্পর্কে বলেছেন, ইউত'ইমূনা আনফুসাহুম, অর্থাৎ তারা নিজেদের খাওয়াবে। এ কথা অনুযায়ী আল্লাহ যা চান না বলছেন, তা হলো তারা নিজেদের খাওয়াবে। নিজেদের পেট চালানো তাদের সৃষ্টির উদ্দেশ্য নয়। সেই উদ্দেশ্য আগের আয়াতই বলে দিয়েছে।"
          },
          {
            "en": "Al-Qurtubi names the same two: Ibn 'Abbas and Abu l-Jawza' said it means, I do not want them to provide for themselves nor to feed themselves. Notice the small tension inside at-Tabari. He presents the report as agreeing with his reading, yet the words he quotes speak of their own selves, while his own gloss speaks of My creation. Al-Baghawi holds both for provision, anyone of My creation or themselves. The sources leave the two side by side, and so does this article.",
            "bn": "কুরতুবীও একই দুজনের নাম নেন: ইবন আব্বাস (রাঃ) ও আবুল জাওযা বলেছেন, অর্থ হলো, আমি চাই না তারা নিজেদের রিজিক জোগাক বা নিজেদের খাওয়াক। তাবারীর ভেতরে একটা ছোট টানাপোড়েন চোখে পড়ে। বর্ণনাটিকে তিনি নিজের ব্যাখ্যার সমর্থন হিসেবে আনেন। অথচ উদ্ধৃত কথায় আছে 'নিজেদের', আর তাঁর নিজের ব্যাখ্যায় আছে 'আমার সৃষ্টি'। বাগাভী রিজিকের বেলায় দুটোই রাখেন: সৃষ্টির কেউ, কিংবা তারা নিজেরা। উৎসগুলো দুই ব্যাখ্যাকে পাশাপাশি রেখে দেয়, এই প্রবন্ধও তাই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Needs No One",
          "bn": "যিনি কারও মুখাপেক্ষী নন"
        },
        "p": [
          {
            "en": "A third group of commentators reads the verse plainly, as Allah speaking of Himself. As-Sa'di paraphrases: He does not want provision from them, nor that they feed Him. Then he exclaims: exalted is Allah, al-Ghani al-Mughni, the Self-Sufficient who makes others sufficient, beyond any need of anyone in any respect. All of creation, he goes on, is poor before Him in each of its needs and requests, the necessary ones and the rest. The verse becomes a statement about who Allah is.",
            "bn": "তৃতীয় দল আয়াতটিকে সোজাসুজি পড়েন: আল্লাহ এখানে নিজের কথাই বলছেন। সা'দী আয়াতটি নিজের ভাষায় বলেন: তিনি তাদের কাছে রিজিক চান না, এও চান না যে তারা তাঁকে খাওয়াবে। তারপর বলে ওঠেন: আল্লাহ মহান, তিনি আল-গনী আল-মুগনী। নিজে অমুখাপেক্ষী, অন্যকেও অভাবমুক্ত করেন। কোনো দিক থেকেই কারও কাছে তাঁর কোনো প্রয়োজন নেই। তিনি আরও বলেন, গোটা সৃষ্টি তার প্রতিটি প্রয়োজন ও চাওয়ায় তাঁর কাছে মুখাপেক্ষী, জরুরি প্রয়োজনে যেমন, অন্য প্রয়োজনেও তেমন। আয়াতটি এভাবে হয়ে ওঠে আল্লাহর পরিচয়ের ঘোষণা।"
          },
          {
            "en": "Ibn Kathir, after quoting 51:57 and 51:58 together, gives the meaning of the passage. Allah created the servants to worship Him alone with no partner. Whoever obeys Him, He rewards with the fullest reward, and whoever disobeys Him, He punishes with the severest punishment. And He has told that He is not in need of them; rather they are the poor ones before Him in all their states, and He is their Creator and their Provider. His last sentence and al-Muyassar's are nearly word for word the same.",
            "bn": "ইবন কাসীর ৫১:৫৭ ও ৫১:৫৮ একসঙ্গে উদ্ধৃত করে অংশটির অর্থ বলেন। আল্লাহ বান্দাদের সৃষ্টি করেছেন যেন তারা শরিকহীনভাবে কেবল তাঁরই ইবাদত করে। যে তাঁর আনুগত্য করে, তিনি তাকে পূর্ণতম প্রতিদান দেন। যে নাফরমানি করে, তাকে কঠোরতম শাস্তি দেন। আর তিনি জানিয়ে দিয়েছেন, তাদের কাছে তাঁর কোনো প্রয়োজন নেই। বরং সব অবস্থায় তারাই তাঁর কাছে মুখাপেক্ষী। তিনিই তাদের স্রষ্টা, তিনিই তাদের রিজিকদাতা। তাঁর এই শেষ বাক্য আর মুয়াসসারের বাক্য প্রায় হুবহু এক।"
          },
          {
            "en": "Ma'arif al-Qur'an gathers all three readings into one sentence: by creating jinn and humankind Allah does not stand in need of them, so that they would have to produce sustenance for Him, or for themselves, or for any other of His creatures, or earn to feed Him. It adds that this is said according to the general way of people. So the three readings stand side by side. At-Tabari makes the first his own, but none of the commentators fetched here argues against another's reading, and this article does not choose between them either.",
            "bn": "মাআরিফুল কুরআন তিনটি ব্যাখ্যাকে একটি বাক্যে জড়ো করে। জিন ও মানুষ সৃষ্টি করে আল্লাহ তাদের মুখাপেক্ষী হননি যে তাদের রিজিক উৎপাদন করতে হবে তাঁর জন্য, কিংবা নিজেদের জন্য, কিংবা তাঁর অন্য কোনো সৃষ্টির জন্য, অথবা উপার্জন করে তাঁকে খাওয়াতে হবে। সে আরও বলে, কথাটি বলা হয়েছে মানুষের সাধারণ রীতি অনুযায়ী। তিনটি ব্যাখ্যা তাই পাশাপাশি দাঁড়িয়ে। তাবারী প্রথমটিকে নিজের মত হিসেবে নেন, কিন্তু এখানে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই অন্যের ব্যাখ্যার বিরুদ্ধে যুক্তি দেয় না। এই প্রবন্ধও কোনোটি বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Fed Through His Dependants",
          "bn": "তাঁর পরিজনকে খাওয়ানো"
        },
        "p": [
          {
            "en": "Al-Baghawi raises a question the wording invites. If the verse means feeding His creatures, why does it say feed Me? His answer: Allah ascribes the feeding to Himself because the creatures are 'iyal Allah, Allah's dependants, the household He provides for, and whoever feeds a person's dependants has fed that person. On this reading the feeding in the verse is the feeding of people, and only the way it is spoken of is turned towards Allah, as the One whose household they are.",
            "bn": "শব্দের গঠন থেকেই একটা প্রশ্ন জাগে, বাগাভী তা তোলেন। আয়াতের কথা যদি সৃষ্টিকে খাওয়ানো হয়, তবে 'আমাকে খাওয়াবে' কেন বলা হলো? তাঁর উত্তর: আল্লাহ খাওয়ানোকে নিজের দিকে সম্বন্ধিত করেছেন, কারণ সৃষ্টি হলো 'ইয়ালুল্লাহ', আল্লাহর পরিজন, যাদের ভরণপোষণ তিনিই করেন। আর কেউ কারও পরিজনকে খাওয়ালে যেন তাকেই খাওয়াল। এই ব্যাখ্যায় আয়াতের খাওয়ানো আসলে মানুষকে খাওয়ানো। শুধু বলার ধরনটা আল্লাহর দিকে ফেরানো, কারণ তারা তাঁরই পরিজন।"
          },
          {
            "en": "He supports this with a hadith, introduced only with as came in the hadith: Allah says, I asked you for food and you did not feed Me (our translation), meaning, you did not feed My servant. Al-Baghawi names no collection. Sahih Muslim records the narration as hadith 2569, from Abu Hurayrah (RA): on the Day of Resurrection Allah will tell a son of Adam that He asked him for food and was not fed. The man asks how he could feed the Lord of the worlds.",
            "bn": "এর সমর্থনে তিনি একটি হাদিস আনেন, শুধু 'যেমন হাদিসে এসেছে' বলে: আল্লাহ বলেন, আমি তোমার কাছে খাবার চেয়েছিলাম, তুমি আমাকে খাওয়াওনি (আমাদের অনুবাদ)। অর্থাৎ তুমি আমার বান্দাকে খাওয়াওনি। বাগাভী কোনো হাদিসগ্রন্থের নাম বলেন না। সহীহ মুসলিমে বর্ণনাটি আছে ২৫৬৯ নম্বরে, আবু হুরায়রা (রাঃ) থেকে। কিয়ামতের দিন আল্লাহ আদম সন্তানকে বলবেন, তিনি তার কাছে খাবার চেয়েছিলেন, কিন্তু সে খাওয়ায়নি। লোকটি জিজ্ঞেস করবে, আপনি তো জগতসমূহের রব, আপনাকে আমি কীভাবে খাওয়াতাম?"
          },
          {
            "en": "The answer comes back that a certain servant of His asked him for food and he did not feed him, and had he fed him, he would have found that with Allah. The same pattern is repeated for visiting the sick and for giving drink. Muslim does not place this narration under 51:57; it is a general report that al-Baghawi brings to explain the wording. What it shows is the idiom he relies on, in which the Lord speaks of His servant's hunger as His own.",
            "bn": "জবাব আসবে: আমার অমুক বান্দা তোমার কাছে খাবার চেয়েছিল, তুমি তাকে খাওয়াওনি। তাকে খাওয়ালে তুমি তা আমার কাছে পেতে। রোগী দেখতে যাওয়া আর পানি পান করানোর বেলায়ও একই ধাঁচে কথা এসেছে। ইমাম মুসলিম বর্ণনাটিকে ৫১:৫৭-এর সঙ্গে যুক্ত করেননি। এটি একটি সাধারণ বর্ণনা, যা বাগাভী শব্দের ব্যাখ্যায় টেনে এনেছেন। এতে দেখা যায় সেই বাকরীতি, যার উপর তিনি ভর করেন: রব তাঁর বান্দার ক্ষুধাকে নিজের বলে উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Ibn Kathir Adds Here",
          "bn": "ইবন কাসীরের জড়ো করা বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his comment on this passage with a report from 'Abdullah ibn Mas'ud about how the Prophet ﷺ taught him to recite the words of 51:58. That concerns the next verse's wording, not this one, and is left for that verse. He then cites, from Imam Ahmad, a hadith qudsi from Abu Hurayrah (RA) about devoting oneself to worship and how it bears on a person's poverty. At-Tirmidhi (2466) and Ibn Majah (4107) record it too.",
            "bn": "এ অংশের আলোচনা ইবন কাসীর শুরু করেন আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর একটি বর্ণনা দিয়ে। নবী ﷺ তাঁকে ৫১:৫৮-এর শব্দগুলো কীভাবে পড়িয়েছিলেন, সেটাই তার বিষয়। কথাটা পরের আয়াতের পাঠ নিয়ে, এ আয়াতের নয়, তাই সেটা সে আয়াতের জন্য রইল। এরপর তিনি ইমাম আহমাদ থেকে আবু হুরায়রা (রাঃ)-এর একটি হাদিসে কুদসি আনেন। বিষয়: ইবাদতে নিজেকে নিয়োজিত করা, আর মানুষের অভাবের উপর তার প্রভাব। তিরমিযী (২৪৬৬) ও ইবন মাজাহও (৪১০৭) এটি বর্ণনা করেছেন।"
          },
          {
            "en": "At-Tirmidhi grades it hasan gharib, and in Ibn Majah's chain a narrator adds that, as far as he knows, it was traced back to the Prophet ﷺ. So it is mentioned here, not quoted, and nothing is built on it. Ibn Kathir also relays from Ahmad a report of two brothers, Habbah and Sawa', sons of Khalid, about not despairing of provision; it is ungraded in his text. Last he quotes a saying from some divine books on worship and provision, which is not a hadith.",
            "bn": "তিরমিযী একে হাসান গরীব বলেছেন। আর ইবন মাজাহর সনদে একজন বর্ণনাকারী যোগ করেন, তিনি যতদূর জানেন, হাদিসটি নবী ﷺ পর্যন্ত পৌঁছানো। তাই এখানে হাদিসটির শুধু উল্লেখ রইল, উদ্ধৃতি নয়, এর উপর কিছু দাঁড় করানো হয়নি। ইবন কাসীর আহমাদ থেকে খালিদের দুই ছেলে হাব্বা ও সাওয়া-র একটি বর্ণনাও আনেন, বিষয় রিজিক থেকে নিরাশ না হওয়া। তাঁর লেখায় এর কোনো মান বলা নেই। শেষে তিনি 'কিছু আসমানি কিতাব' থেকে ইবাদত ও রিজিক নিয়ে একটি উক্তি আনেন। সেটি হাদিস নয়।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it directly. The one sound narration in the discussion, Muslim's report of the servant who asked for food, is general and is brought in by al-Baghawi only to explain how feed Me can be said. What the verse itself says is clear without any of these reports, and the commentators' differences, set out above, concern whom the provision and the feeding are for.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই সরাসরি আয়াতটির সঙ্গে কোনো সহীহ হাদিস যুক্ত করেনি। আলোচনায় একমাত্র সহীহ বর্ণনা হলো মুসলিমের সেই হাদিস, যেখানে বান্দা খাবার চেয়েছিল। সেটি সাধারণ বর্ণনা। বাগাভী তা এনেছেন শুধু এটুকু বোঝাতে যে 'আমাকে খাওয়াবে' কথাটি কীভাবে বলা যায়। আয়াতের নিজের কথা এসব বর্ণনা ছাড়াই স্পষ্ট। তাফসীরকারদের মতভেদ, যা ওপরে বলা হলো, শুধু এ নিয়ে যে রিজিক আর খাওয়ানো কার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Master Who Profits",
          "bn": "লাভের আশায় থাকা মনিব নন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an makes the point with a picture from ordinary life. Even the most affluent of men, when he buys a slave and spends on him, does not do it for nothing. He expects the slave to work for him, help in his tasks, meet his needs and earn a living for his master. Allah, it says, is pure and above all of this. In creating human beings He gains no profit and no benefit. The verse removes the one expectation every human master brings.",
            "bn": "মাআরিফুল কুরআন কথাটা বোঝায় দৈনন্দিন জীবনের একটি ছবি দিয়ে। সবচেয়ে সচ্ছল মানুষও যখন গোলাম কেনে আর তার পেছনে খরচ করে, এমনি এমনি করে না। সে আশা করে গোলাম তার কাজ করবে, কাজে হাত লাগাবে, প্রয়োজন মেটাবে, মনিবের জন্য রোজগার করবে। মাআরিফ বলে, আল্লাহ এসব থেকে পবিত্র ও বহু ঊর্ধ্বে। মানুষ সৃষ্টি করে তিনি কোনো লাভ বা উপকার পান না। মানুষের প্রত্যেক মনিব যে প্রত্যাশা নিয়ে আসে, আয়াতটি ঠিক সেটাই সরিয়ে দেয়।"
          },
          {
            "en": "That reshapes how worship can be held. If He wants no provision and no food from us, then prayer, fasting and remembrance are not payments made to a master who would otherwise go without. Whatever they bring, they bring to whoever offers them. As-Sa'di's word for all creation is fuqara', the poor, in every need, the necessary and the rest. Worship begins from that admission, not from any thought of doing Allah a service.",
            "bn": "এতে ইবাদতের প্রতি দৃষ্টিভঙ্গিই বদলে যায়। আমাদের কাছে তিনি যদি রিজিকও না চান, খাবারও না চান, তবে নামাজ, রোজা, জিকির এমন কোনো মনিবকে দেওয়া পাওনা নয়, যে না পেলে অভাবে পড়বে। এসবের যা লাভ, তা পৌঁছায় যে করে তার কাছেই। গোটা সৃষ্টিকে সা'দী বলেন ফুকারা, অভাবী, প্রতিটি প্রয়োজনে, জরুরি প্রয়োজনে যেমন, অন্য প্রয়োজনেও তেমন। ইবাদত শুরু হয় এই স্বীকারোক্তি থেকে, আল্লাহর কোনো উপকার করছি, এমন ভাবনা থেকে নয়।"
          },
          {
            "en": "The first reading adds a quieter lesson. If Allah has not appointed His servants to provide for His creatures, then no one who feeds another is the real source of that person's keep. And al-Baghawi's reading of feed Me, with Muslim's report behind it, shows how near such feeding is counted. The hungry person at the door is one of Allah's dependants. Whoever gives them food has not supplied Allah, yet by Muslim's report what he gave is found with Him.",
            "bn": "প্রথম ব্যাখ্যা থেকে আরেকটি নিঃশব্দ শিক্ষা আসে। আল্লাহ যদি বান্দাদের সৃষ্টির রিজিকদাতা না বানিয়ে থাকেন, তবে যে কাউকে খাওয়ায়, সে আসলে তার জীবিকার উৎস নয়। আর বাগাভী 'আমাকে খাওয়াবে' কথাটি যেভাবে পড়েন, পেছনে মুসলিমের বর্ণনা নিয়ে, তাতে বোঝা যায় এমন খাওয়ানোর হিসাব কত কাছের। দরজায় দাঁড়ানো ক্ষুধার্ত মানুষটি আল্লাহর পরিজনের একজন। যে তাকে খাবার দেয়, সে আল্লাহকে কিছু জোগায় না। তবু মুসলিমের বর্ণনা অনুযায়ী, যা সে দিল তা আল্লাহর কাছে পাওয়া যাবে।"
          }
        ]
      }
    ]
  },
  "51:58": {
    "sections": [
      {
        "h": {
          "en": "After Two Denials, a Name",
          "bn": "দুই 'না'-এর পরে এক নাম"
        },
        "p": [
          {
            "en": "Inna llaha huwa r-razzaqu dhu l-quwwati l-matin: indeed it is Allah who is the Provider, the Possessor of strength, the Firm. The verse has seven Arabic words, and it completes the one before it. There Allah said twice what He does not want from jinn and humankind: provision, and to be fed. That denial, with the different readings of whose food is meant, belongs to the reflection on 51:57. Here the sentence turns round. After two statements of what is not asked comes a single statement of who gives.",
            "bn": "ইন্নাল্লাহা হুয়ার রাযযাকু যুল কুওয়াতিল মাতীন: নিশ্চয়ই আল্লাহই রিজিকদাতা, শক্তির অধিকারী, সুদৃঢ়। আরবিতে আয়াতটিতে সাতটি শব্দ, আর আগের আয়াতের কথা এখানে এসে পূর্ণ হয়। সেখানে আল্লাহ দুইবার জানিয়েছেন জিন ও মানুষের কাছে তিনি কী চান না: রিজিক চান না, তাঁকে খাওয়ানো হোক তা-ও চান না। সেই 'না', আর সেখানে কার খাবারের কথা হচ্ছে তা নিয়ে নানা ব্যাখ্যা, ৫১:৫৭ আয়াতের আলোচনায় আছে। এখানে কথা ঘুরে দাঁড়ায়। কী চাওয়া হয়নি তা দুইবার বলার পর এবার একটিমাত্র বাক্যে বলা হয়, দেন কে।"
          },
          {
            "en": "The speaker is the same, but the way He speaks changes. In 51:57 the verbs are in the first person: I do not want. In 51:58 the sentence names Him, Allah, and then gives three descriptions in a row. The Muyassar brings out the force of the opening with one added word, wahdahu: Allah alone is the Provider of His creation. People do feed one another, and 76:8 praises those who do. What this verse keeps for Him alone is being the source. How a human giver differs from the divine Provider is set out in the reflection on 34:39.",
            "bn": "বক্তা একই, বদলে যায় বলার ধরন। ৫১:৫৭ আয়াতে ক্রিয়াগুলো 'আমি' দিয়ে: আমি চাই না। ৫১:৫৮ আয়াতে আসে তাঁর নাম, আল্লাহ, তারপর পরপর তিনটি বর্ণনা। শুরুর জোরটা মুয়াসসার ধরিয়ে দেয় একটি শব্দ যোগ করে, ওয়াহদাহু: একমাত্র আল্লাহই তাঁর সৃষ্টির রিজিকদাতা। মানুষও তো মানুষকে খাওয়ায়, আর ৭৬:৮ আয়াত এমন মানুষের প্রশংসাই করে। কিন্তু রিজিকের উৎস হওয়াটা এ আয়াত রাখে শুধু তাঁর জন্য। মানুষের দেওয়া আর তাঁর দেওয়ার তফাত ৩৪:৩৯ আয়াতের আলোচনায় খুলে বলা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Food, Undertaken by Him",
          "bn": "যাঁর জিম্মায় সবার খোরাক"
        },
        "p": [
          {
            "en": "What does ar-Razzaq mean? At-Tabari answers in two phrases: the Provider of His creation, and al-mutakaffilu bi-aqwatihim, the One who has taken their food upon Himself. The Muyassar gives both phrases in almost the same words. Al-Baghawi is briefer still: for all of His creation. None of the three limits the name to the believers, or even to people. Their word is khalq, creation. So the bird on its branch and the fish in deep water come under this name as much as the person reading the verse.",
            "bn": "আর-রাযযাক মানে কী? তাবারী দুটি কথায় উত্তর দেন। তিনি তাঁর সৃষ্টির রিজিকদাতা, আর তিনি আল-মুতাকাফফিলু বি-আকওয়াতিহিম, অর্থাৎ তাদের খোরাকের ভার যিনি নিজে নিয়েছেন। মুয়াসসার প্রায় একই শব্দে দুটি কথাই বলে। বাগাভী আরও সংক্ষিপ্ত: তাঁর সমস্ত সৃষ্টির জন্য। এই তিনটি তাফসীরের কোনোটিই নামটিকে শুধু মুমিনদের মধ্যে, এমনকি শুধু মানুষের মধ্যেও আটকে রাখে না। তাদের শব্দটি হলো খালক, সৃষ্টি। তাই ডালের পাখি আর গভীর পানির মাছও এ নামের আওতায় পড়ে, ঠিক যেমন পড়েন এ আয়াতের পাঠক।"
          },
          {
            "en": "As-Sa'di hears abundance in the name: kathir ar-rizq, plentiful in provision. Then he borrows the wording of 11:6. There is no creature on the earth or in the sky whose provision is not upon Allah, and He knows where it settles and where it is deposited. The sky is as-Sa'di's addition; 11:6 itself speaks of the earth. What it means that provision is upon Him, and why creatures still go hungry, is taken up in the reflection on that verse, where none of the commentators turns the words into a promise that no one will ever go short.",
            "bn": "সা'দী নামটির ভেতরে প্রাচুর্য শোনেন: কাসীরুর রিযক, যিনি অঢেল রিজিক দেন। এরপর তিনি ১১:৬ আয়াতের ভাষা টেনে আনেন। জমিনে বা আসমানে এমন কোনো প্রাণী নেই যার রিজিক আল্লাহর জিম্মায় নয়, আর তিনি জানেন কোথায় তার থাকার জায়গা, কোথায় তার গচ্ছিত থাকার জায়গা। আসমানের কথাটি সা'দীর যোগ করা, ১১:৬ আয়াত নিজে বলে জমিনের কথা। রিজিক আল্লাহর জিম্মায় থাকার অর্থ কী, আর তবু প্রাণী না খেয়ে থাকে কেন, তা সেই আয়াতের আলোচনায় আছে। সেখানে কোনো তাফসীরকারই কথাটিকে এমন প্রতিশ্রুতি বানাননি যে কারও কখনো অভাব হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Strength Without Rival",
          "bn": "যে শক্তির কোনো প্রতিদ্বন্দ্বী নেই"
        },
        "p": [
          {
            "en": "Dhu l-quwwa means possessor of strength, and the commentators set no limit to it. The Muyassar says la yuqharu wa-la yughalab, He is not overpowered and none can contend with Him, and all power and all strength are His. Al-Baghawi folds the last two descriptions into one gloss: He is the Strong, the Able, whose strength and power reach the utmost. As-Sa'di's opening words are close to the Muyassar's: to Him belong all strength and all power. The Qur'an says in 2:165 that strength belongs wholly to Allah, and that verse has its own reflection.",
            "bn": "যুল কুওয়াহ মানে শক্তির অধিকারী, আর তাফসীরকারেরা এ শক্তির কোনো সীমা টানেন না। মুয়াসসার বলে, লা ইউকহারু ওয়ালা ইউগালাব: কেউ তাঁকে দমাতে পারে না, কেউ তাঁর সঙ্গে পাল্লা দিতে পারে না। সব ক্ষমতা আর সব শক্তি তাঁরই। বাগাভী শেষ দুটি বর্ণনাকে একটি ব্যাখ্যায় মেলান: তিনি শক্তিমান, ক্ষমতাবান, শক্তি ও সামর্থ্যে চূড়ান্ত। সা'দীর শুরুর কথাও মুয়াসসারের কাছাকাছি: সব শক্তি, সব ক্ষমতা তাঁর। ২:১৬৫ আয়াতেও আছে, সমস্ত শক্তি আল্লাহর। সে আয়াতের আলাদা আলোচনা আছে।"
          },
          {
            "en": "As-Sa'di then shows that strength at work. By it Allah brought into being the great bodies, those below and those above. By it He directs what is outward and what is inward, and His will is carried out in every creature: what He wills comes to be, and what He does not will does not. No one who flees escapes Him, and no one passes outside His authority.",
            "bn": "এরপর সা'দী দেখান সেই শক্তি কী করে। এ দিয়েই আল্লাহ অস্তিত্বে এনেছেন বিশাল সব সৃষ্টি, নিচের আর উপরের। এ দিয়েই তিনি প্রকাশ্য ও গোপন সবকিছু পরিচালনা করেন, আর সব সৃষ্টির মধ্যে তাঁর ইচ্ছাই কার্যকর হয়: তিনি যা চান তা হয়, যা চান না তা হয় না। পালিয়ে কেউ তাঁর নাগালের বাইরে যায় না, তাঁর কর্তৃত্ব থেকেও কেউ বেরোতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Matin: Rope and Backbone",
          "bn": "মাতীন: দড়ি আর পিঠের পেশি"
        },
        "p": [
          {
            "en": "The last word of the verse is al-matin. At-Tabari relays with a chain the one-word gloss of Ibn 'Abbas (RA): ash-shadid, the intensely strong. At-Tabari takes the word as a description of Allah Himself. Al-Qurtubi likewise explains the closing words as intense and strong. He also passes on from al-Farra' how the word was used of things: something twisted firm and tight, so that people say habl matin, a strong rope.",
            "bn": "আয়াতের শেষ শব্দ আল-মাতীন। তাবারী সনদসহ ইবন আব্বাস (রাঃ)-এর এক শব্দের ব্যাখ্যা আনেন: আশ-শাদীদ, প্রবল শক্তিধর। তাবারীর কাছে শব্দটি স্বয়ং আল্লাহর বর্ণনা। কুরতুবীও আয়াতের শেষ কথাগুলোর অর্থ করেন প্রবল ও শক্তিমান। জিনিসপত্রের বেলায় শব্দটি কীভাবে চলত, তা-ও তিনি ফাররার সূত্রে জানান। শক্ত করে পাকানো মজবুত জিনিসকে মাতীন বলে, যেমন লোকে বলে হাবলুন মাতীন, মজবুত দড়ি।"
          },
          {
            "en": "On 7:183 al-Qurtubi turns from the rope to the body. The origin of matin, he says, is al-matn, the thick flesh beside the backbone. Set side by side, which is this page's own step, the two pictures hold something that the plain word strong can miss: a firmness that takes the load and does not slacken. They only show how the word lives in human speech. They are no likeness of Allah, for 42:11 says that nothing is like Him.",
            "bn": "৭:১৮৩ আয়াতে কুরতুবী দড়ি থেকে যান শরীরের দিকে। তিনি বলেন, মাতীন শব্দের মূল আল-মাতন, মেরুদণ্ডের পাশের পুরু মাংস। ছবি দুটি পাশাপাশি রাখা এই লেখার নিজের কাজ। রাখলে এমন কিছু চোখে পড়ে যা শুধু 'শক্তিশালী' বললে ধরা পড়ে না: এমন দৃঢ়তা, যা ভার নেয় কিন্তু ঢিলে হয় না। তবে এসব ছবি শুধু দেখায় মানুষের মুখে শব্দটি কীভাবে চলে। এগুলো আল্লাহর কোনো উপমা নয়, কারণ ৪২:১১ আয়াত বলে, তাঁর মতো কিছুই নেই।"
          },
          {
            "en": "The word stands in only two other places in the Qur'an, and the sentence is the same in both: inna kaydi matin, My plan is firm, in 7:183 and 68:45. Those verses speak of people who denied what Allah sent and were given time. At-Tabari glosses matin in both as strong and severe. So, and this is the page's own observation, the word comes twice in a warning and once, here, beside the name of the One who provides. Those warnings are about the people the verses describe, and give no one a verdict on anyone living.",
            "bn": "কুরআনে শব্দটি আর মাত্র দুই জায়গায় আছে, আর দুটিতেই বাক্য একই: ইন্না কাইদী মাতীন, নিশ্চয়ই আমার কৌশল মজবুত, ৭:১৮৩ ও ৬৮:৪৫ আয়াতে। সেখানে কথা হচ্ছে তাদের নিয়ে, যারা আল্লাহর পাঠানো বাণী অস্বীকার করেছিল আর যাদের অবকাশ দেওয়া হয়েছিল। তাবারী দুই জায়গাতেই মাতীনের অর্থ করেন শক্তিশালী ও প্রবল। তাই শব্দটি দুবার এসেছে সতর্কবাণীতে, আর একবার, এখানে, রিজিকদাতার নামের পাশে। এ পর্যবেক্ষণ এই লেখার নিজের। ঐ সতর্কবাণী দুটি তাদের নিয়েই, যাদের কথা আয়াতে আছে। জীবিত কারও বিরুদ্ধে রায় দেওয়ার সুযোগ তা কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Strength Stands Beside Bread",
          "bn": "অন্নের পাশে শক্তির কথা কেন"
        },
        "p": [
          {
            "en": "Why should a verse about provision speak of strength? As-Sa'di gives the link in one clause. Min quwwatihi, part of His strength, is that He has delivered His provision to the whole world. Read this way, providing is an act of power as well as generosity. To bring food to every creature, wherever it lives, takes a reach that no one else has. So the second description explains the first.",
            "bn": "রিজিকের আয়াতে শক্তির কথা আসে কেন? সা'দী যোগসূত্রটা ধরিয়ে দেন অল্প কথায়। মিন কুওয়াতিহি, তাঁর শক্তিরই একটি দিক হলো, তিনি তাঁর রিজিক পৌঁছে দিয়েছেন গোটা জগতের কাছে। এভাবে পড়লে রিজিক দেওয়া যেমন উদারতা, তেমনি ক্ষমতারও প্রকাশ। যে প্রাণী যেখানেই থাকুক, তার কাছে খাবার পৌঁছাতে এমন নাগাল লাগে যা আর কারও নেই। তাই দ্বিতীয় বর্ণনাটি প্রথমটিকেই খুলে দেখায়।"
          },
          {
            "en": "Human giving makes this plain. A parent may long to feed a child and have nothing in the house. A friend may want to clear a friend's debt and have empty hands. The wish is there and the means are not. What Allah wills to give is never beyond His power. In 42:19 provision and strength stand together again: He provides for whom He wills, and He is the Strong, the Mighty. The examples of the parent and the friend are offered here only as illustration; the link between strength and provision is as-Sa'di's.",
            "bn": "মানুষের দেওয়া-নেওয়া দেখলে কথাটা পরিষ্কার হয়। মা কিংবা বাবা সন্তানকে খাওয়াতে ব্যাকুল, অথচ ঘরে কিছু নেই। বন্ধু চায় বন্ধুর ঋণ শোধ করে দিতে, অথচ তার হাত খালি। ইচ্ছা আছে, সামর্থ্য নেই। আল্লাহ যা দিতে চান, তা কখনো তাঁর ক্ষমতার বাইরে থাকে না। ৪২:১৯ আয়াতেও রিজিক আর শক্তি পাশাপাশি: তিনি যাকে চান রিজিক দেন, আর তিনি শক্তিমান, পরাক্রমশালী। মা-বাবা আর বন্ধুর উদাহরণ এখানে শুধু বোঝানোর জন্য, শক্তির সঙ্গে রিজিকের যোগসূত্রটি সা'দীর।"
          }
        ]
      },
      {
        "h": {
          "en": "Dust the Winds Carried Off",
          "bn": "বাতাসে উড়ে যাওয়া ধুলোর খোঁজ"
        },
        "p": [
          {
            "en": "As-Sa'di does not stop at food. It is also part of Allah's power and strength, he writes, that He raises the dead after decay has torn them apart, the winds have swept their dust away, and birds and wild beasts have swallowed them, when they lie scattered through empty wastes and the depths of the seas. Not one of them escapes Him. He knows what the earth diminishes of them, as-Sa'di adds, echoing 50:4, which has its own reflection. Then he closes: glory be to the Strong, the Firm.",
            "bn": "সা'দী খাবারের কথাতেই থামেন না। তিনি লেখেন, আল্লাহর ক্ষমতা ও শক্তির আরেকটি দিক হলো, তিনি মৃতদের আবার জীবিত করেন। ততদিনে পচন তাদের ছিন্নভিন্ন করেছে, বাতাস উড়িয়ে নিয়েছে তাদের মাটি, পাখি আর হিংস্র জন্তু তাদের গিলে ফেলেছে। তারা ছড়িয়ে আছে জনশূন্য প্রান্তরে আর সাগরের অতলে। তবু তাদের একজনও তাঁর হাতছাড়া হয় না। ৫০:৪ আয়াতের সুরে সা'দী যোগ করেন, মাটি তাদের যতটুকু কমিয়ে দেয় তা তিনি জানেন। সে আয়াতের আলাদা আলোচনা আছে। শেষে তিনি বলেন: পবিত্র সেই শক্তিমান, সুদৃঢ় সত্তা।"
          },
          {
            "en": "The surah gives this picture a frame. It opens in 51:1 with an oath by the scattering winds, and what its opening oaths affirm, in 51:5 and 51:6, is that the promise is true and the requital will come. It ends in 51:60 with the Day that is promised. As-Sa'di does not draw this line himself, but his words sit well inside it: winds scatter, and Allah's strength gathers what they scattered. He whose provision finds every living creature does not lose the dead in their dust.",
            "bn": "সূরাটি এই ছবিকে একটা কাঠামো দেয়। শুরুতে, ৫১:১ আয়াতে, আছে ধুলো ওড়ানো বাতাসের শপথ। শুরুর শপথগুলো যে কথার উপর জোর দেয় তা আছে ৫১:৫ ও ৫১:৬ আয়াতে: প্রতিশ্রুতি সত্য, আর প্রতিদান আসবেই। সূরা শেষ হয় ৫১:৬০ আয়াতে, সেই প্রতিশ্রুত দিনের কথায়। সা'দী নিজে এ যোগসূত্র টানেননি, তবে তাঁর কথা এখানে সুন্দর বসে যায়। বাতাস ছড়িয়ে দেয়, আর আল্লাহর শক্তি সেই ছড়ানো সবকিছু একত্র করে। যাঁর রিজিক প্রতিটি জীবিত প্রাণীকে খুঁজে নেয়, মাটিতে মিশে যাওয়া মৃতও তাঁর কাছে হারায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Bukhari's Chapter on This Verse",
          "bn": "বুখারীর অধ্যায়ে এই আয়াত"
        },
        "p": [
          {
            "en": "In the Book of Tawhid of his Sahih, al-Bukhari made this verse the title of a chapter and placed a single hadith under it: number 7378, from Abu Musa al-Ash'ari (RA). Its gist is that no one is more patient than Allah over hurtful words. People ascribe children to Him, and still He keeps them well and provides for them. The wording is given in the reflection on 10:68. Al-Bukhari leaves the placing without comment; what follows is this page's own reading. His provision reaches even those who speak wrongly of Him, so neither a full plate nor an empty one measures how a person stands with Him.",
            "bn": "বুখারী তাঁর সহীহের তাওহীদ পর্বে এ আয়াতকেই একটি অধ্যায়ের শিরোনাম করেছেন, আর তার নিচে রেখেছেন একটিমাত্র হাদীস: ৭৩৭৮ নম্বর, আবু মূসা আশআরী (রাঃ)-এর বর্ণনা। এর মর্ম হলো, কষ্ট দেওয়া কথা শুনে আল্লাহর চেয়ে বেশি সবর আর কেউ করে না। মানুষ বলে তাঁর সন্তান আছে, তারপরও তিনি তাদের সুস্থ রাখেন, রিজিক দেন। হাদীসের ভাষ্য আছে ১০:৬৮ আয়াতের আলোচনায়। কেন এখানে রাখা, বুখারী তা বলেননি। এরপরের কথাটা এই লেখার নিজের। যারা তাঁর সম্পর্কে অন্যায় কথা বলে, তাঁর রিজিক তাদের কাছেও পৌঁছায়। তাই থালা ভরা হোক বা খালি, তা দিয়ে আল্লাহর কাছে কারও অবস্থান মাপা যায় না।"
          },
          {
            "en": "Ibn Kathir opens his comment on 51:57 and 51:58 with a report from Ibn Mas'ud (RA) that the Prophet ﷺ taught him to recite this verse. At-Tirmidhi (2940) grades it hasan sahih; Abu Dawud (3993) records it too, with no grading beside it. Only its topic is mentioned here, and nothing in this reflection is built on it. The other reports Ibn Kathir brings in the same place are described in the reflection on 51:57.",
            "bn": "৫১:৫৭ ও ৫১:৫৮ আয়াতের আলোচনা ইবন কাসীর শুরু করেন ইবন মাসউদ (রাঃ)-এর একটি বর্ণনা দিয়ে: নবী ﷺ তাঁকে এ আয়াত পড়িয়েছিলেন। তিরমিযী (২৯৪০) একে হাসান সহীহ বলেছেন। আবু দাউদও (৩৯৯৩) এটি এনেছেন, সেখানে মান নিয়ে কোনো মন্তব্য নেই। এখানে শুধু তার বিষয়টুকু উল্লেখ করা হলো, এ আলোচনার কোনো কথা তার উপর দাঁড় করানো হয়নি। একই জায়গায় ইবন কাসীরের আনা অন্য বর্ণনাগুলোর কথা আছে ৫১:৫৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "For Whoever Is Short Today",
          "bn": "আজ যার ঘরে টান"
        },
        "p": [
          {
            "en": "Someone may come to this verse with an empty kitchen, or with a debt that keeps them awake. None of the commentaries read here, in explaining this verse, takes anyone's need as a sign that their faith has failed. The Prophet ﷺ himself used to seek refuge with Allah from the burden of debt; al-Bukhari's report of it is in the reflection on 3:180, and it is general, not tied to this verse. Being in need is no verdict on anyone. What the verse tells the one in need is whom they are asking: One whose strength nothing can hold back.",
            "bn": "এ আয়াতের কাছে কেউ আসতে পারেন খালি রান্নাঘর নিয়ে, কিংবা এমন ঋণ নিয়ে যা রাতে ঘুমাতে দেয় না। এখানে পড়া কোনো তাফসীরই এ আয়াতের ব্যাখ্যায় কারও অভাবকে ঈমানের ঘাটতির চিহ্ন বলে ধরেনি। নবী ﷺ নিজেও ঋণের বোঝা থেকে আল্লাহর কাছে আশ্রয় চাইতেন। বুখারীর সেই বর্ণনা আছে ৩:১৮০ আয়াতের আলোচনায়। সেটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে যুক্ত নয়। অভাবে পড়া কারও বিরুদ্ধে কোনো রায় নয়। অভাবী মানুষকে আয়াতটি জানায়, তিনি কার কাছে চাইছেন: এমন একজনের কাছে, যাঁর শক্তিকে কিছুই ঠেকাতে পারে না।"
          },
          {
            "en": "Nor does the verse tell anyone to stop working, or to leave the hungry to Allah and walk on. In 36:47 people turn a true belief into a refusal: shall we feed someone whom Allah, had He willed, would have fed? Al-Qurtubi's answer there is that the sentence was true and the argument drawn from it false. This same surah says in 51:19 that in the wealth of the people of taqwa there is a right for whoever asks and whoever is deprived. Whoever gives is passing on what first reached him from the Provider.",
            "bn": "আয়াতটি কাউকে কাজ ছেড়ে দিতে বলে না। ক্ষুধার্তকে আল্লাহর উপর ছেড়ে দিয়ে পাশ কাটিয়ে যেতেও বলে না। ৩৬:৪৭ আয়াতে কিছু লোক সত্য বিশ্বাসকেই না দেওয়ার অজুহাত বানায়: আল্লাহ চাইলে যাকে খাওয়াতেন, আমরা কি তাকে খাওয়াব? সেখানে কুরতুবীর জবাব, কথাটা সত্য, কিন্তু তা থেকে টানা যুক্তিটা মিথ্যা। এই সূরাই ৫১:১৯ আয়াতে জানায়, মুত্তাকীদের সম্পদে হক আছে যে চায় তার, আর যে বঞ্চিত তারও। যে দেয়, সে তো রিজিকদাতার কাছ থেকে আগে নিজে যা পেয়েছে, সেটাই এগিয়ে দেয়।"
          },
          {
            "en": "Whoever is struggling can call on this very name. On 7:180 as-Sa'di says that each request calls on the name that suits it, and one of his examples is: provide for me, O Razzaq. A person can pray that and then look for work, accept help, or ask a creditor for more time. In 2:280 the Qur'an itself tells the creditor to wait until things are easier for a debtor in hardship. None of this is a lack of trust. Whatever hands the help comes through, the One who was asked is ar-Razzaq, firm in strength.",
            "bn": "যার টানাটানি চলছে, সে এই নাম ধরেই ডাকতে পারে। ৭:১৮০ আয়াতে সা'দী বলেন, প্রতিটি চাওয়ায় মানানসই নামটি ধরে ডাকতে হয়, আর তাঁর একটি উদাহরণ: আমাকে রিজিক দিন, হে রাযযাক। এ দোয়া করে মানুষ কাজ খুঁজতে পারে, সাহায্য নিতে পারে, পাওনাদারের কাছে সময়ও চাইতে পারে। দেনাদার কষ্টে থাকলে অবস্থা সহজ হওয়া পর্যন্ত অপেক্ষা করতে কুরআন নিজেই পাওনাদারকে বলেছে, ২:২৮০ আয়াতে। এর কোনোটিই ভরসার কমতি নয়। সাহায্য যার হাত ধরেই আসুক, যাঁর কাছে চাওয়া হয়েছিল তিনি আর-রাযযাক, সুদৃঢ় শক্তির অধিকারী।"
          }
        ]
      }
    ]
  },
  "51:59": {
    "sections": [
      {
        "h": {
          "en": "After the Firm Provider",
          "bn": "অটল রিযকদাতার পরে"
        },
        "p": [
          {
            "en": "Fa-inna li-lladhina zalamu dhanuban mithla dhanubi ashabihim fa-la yasta'jilun: so for those who did wrong there is a dhanub like the dhanub of their companions, so let them not ask Me to hasten. The verse opens on fa, so, and follows straight on from 51:56 to 51:58, where Allah says He created jinn and humankind only to worship Him, wants no provision from them, and is Himself the Provider, possessor of firm strength. Those verses have their own article. This verse turns from what Allah asks of His creatures to what awaits those who did wrong.",
            "bn": "ফা-ইন্না লিল্লাযীনা যালামূ যানূবাম মিসলা যানূবি আসহাবিহিম ফালা ইয়াসতা'জিলূন: তাই যারা যুলম করেছে, তাদের জন্য আছে এক যানূব, তাদের সঙ্গীদের যানূবের মতো। কাজেই তারা যেন আমার কাছে তা তাড়াতাড়ি না চায়। আয়াতের শুরু ফা দিয়ে, মানে তাই। ঠিক আগে ৫১:৫৬ থেকে ৫১:৫৮ আয়াতে আল্লাহ বলেছেন, জিন ও মানুষকে তিনি সৃষ্টি করেছেন কেবল তাঁর ইবাদতের জন্য। তিনি তাদের কাছে রিযক চান না, তিনি নিজেই রিযকদাতা, অটল শক্তির মালিক। ওই আয়াতগুলোর আলাদা প্রবন্ধ আছে। এ আয়াত কথা ঘোরায়: আল্লাহ বান্দার কাছে কী চান, তা থেকে যারা যুলম করেছে তাদের জন্য কী অপেক্ষা করছে, সেদিকে।"
          },
          {
            "en": "Read aloud, the passage keeps one closing sound. Li-ya'buduni, to worship Me, in 51:56; an yut'imuni, that they feed Me, in 51:57; and now fa-la yasta'jiluni. Each time the final -ni is Allah speaking of Himself. Ibn Kathir's English abridgement renders the last words as so let them not ask Me to hasten on. The One who has just said He wants no food or provision from His creatures now says He will not be hurried by them either.",
            "bn": "জোরে পড়লে অংশটির শেষ ধ্বনি একই থেকে যায়। ৫১:৫৬ আয়াতে লিইয়া'বুদূনি, আমার ইবাদত করার জন্য। ৫১:৫৭ আয়াতে আন ইউত'ইমূনি, তারা আমাকে খাওয়াবে। আর এখানে ফালা ইয়াসতা'জিলূনি। প্রতিবার শেষের -নি বোঝায় আমাকে, আল্লাহ নিজের কথা বলছেন। ইবন কাসীরের ইংরেজি সংক্ষেপ শেষ কথাটির অনুবাদ করেছে: তারা যেন আমার কাছে তা জলদি না চায়। যিনি এইমাত্র বললেন, সৃষ্টির কাছে তিনি খাবার বা রিযক চান না, তিনিই এখন বলছেন, তাদের তাড়ায় তিনি তাড়াহুড়া করবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bucket Drawn to the Brim",
          "bn": "কানায় কানায় ভরা বালতি"
        },
        "p": [
          {
            "en": "At-Tabari begins with the noun. A dhanub is the great bucket, ad-dalw al-'azima, and it is also called a sajl once it has been filled or has nearly been filled. What is meant by it in this place, he says, is luck and share, al-hazz wa-n-nasib. He then gives the sense of the whole verse: for those who did wrong there is a portion and share of Allah's punishment coming down on them, like the share of their companions who passed before them among the nations on the same path, so let them not ask for it sooner.",
            "bn": "তাবারী শুরু করেন শব্দটি দিয়ে। যানূব হলো বড় বালতি, আদ-দালউল আযীমা। ভরে গেলে বা প্রায় ভরে এলে একে সাজলও বলা হয়। তবে এ জায়গায় যানূব বলতে বোঝানো হয়েছে ভাগ ও অংশ, আল-হাযযু ওয়ান-নাসীব। তারপর তিনি গোটা আয়াতের অর্থ দাঁড় করান এভাবে: যারা যুলম করেছে, আল্লাহর আযাব থেকে তাদের জন্য আছে এক ভাগ, যা তাদের উপর নেমে আসবে। তা তাদের সেই সঙ্গীদের ভাগের মতো, যারা আগের জাতিগুলোর মধ্যে একই পথে চলে বিদায় নিয়েছে। তাই তারা যেন তা জলদি না চায়।"
          },
          {
            "en": "Al-Qurtubi gathers the dictionary entries. He quotes al-Jawhari for four senses of the one word: a horse with a long tail, a share, the flesh at the lower part of the back, and a bucket full of water. He adds Ibn as-Sikkit: a bucket with water in it close to the brim, treated as masculine or feminine, and not called a dhanub while it is empty. Al-Baghawi says the same in fewer words: in the language the word means the great bucket filled with water, and it was then used for luck and share.",
            "bn": "কুরতুবী অভিধানের কথাগুলো এক জায়গায় জড়ো করেন। জাওহারী থেকে তিনি একই শব্দের চারটি অর্থ আনেন: লম্বা লেজওয়ালা ঘোড়া, ভাগ, পিঠের নিচের অংশের গোশত, আর পানিভরা বালতি। এর সঙ্গে যোগ করেন ইবনুস সিক্কীতের কথা: যে বালতিতে পানি প্রায় কানায় কানায়, শব্দটি পুংলিঙ্গ ও স্ত্রীলিঙ্গ দুভাবেই চলে, আর খালি বালতিকে যানূব বলা হয় না। বাগাভী একই কথা বলেন আরও সংক্ষেপে। ভাষায় শব্দটির মূল অর্থ পানিভরা বড় বালতি, পরে তা ভাগ ও অংশ বোঝাতে ব্যবহৃত হয়েছে।"
          },
          {
            "en": "So the picture is never an empty vessel. The word names a bucket at the moment it comes up heavy. Ma'arif al-Qur'an marks the vowel, dhanub with an a on the first letter, and explains it as a large bucket kept at a common well. Al-Qurtubi also cites Ibn al-A'rabi for a related phrase: yawm dhanub, a day long in its evil that does not come to an end. The verse does not use that phrase, but the word had clearly travelled far from the well.",
            "bn": "তাই এখানে খালি পাত্রের ছবি কখনো আসে না। শব্দটি সেই বালতির নাম, যা ভারী হয়ে উঠে আসছে। মাআরিফুল কুরআন উচ্চারণটা চিহ্নিত করে: প্রথম অক্ষরে যবর দিয়ে যানূব। আর ব্যাখ্যা করে, এ হলো পাড়ার সাধারণ কুয়ায় রাখা বড় বালতি। কুরতুবী ইবনুল আ'রাবী থেকে এর কাছাকাছি একটি কথাও আনেন: ইয়াওমুন যানূব, এমন দিন যার অনিষ্ট দীর্ঘ, যা শেষ হতে চায় না। আয়াতে কথাটি নেই, তবে শব্দটি যে কুয়ার পাড় ছেড়ে অনেক দূর গিয়েছিল, তা বোঝা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turns at the Shared Well",
          "bn": "এক কুয়ায় পালা করে"
        },
        "p": [
          {
            "en": "How does a bucket become a share? Al-Qurtubi gives the step: they used to draw water and divide it out by portions, so the dhanub came to be called a portion of it. Ma'arif al-Qur'an fills in the scene. The large bucket stays at the common well, each person using it is given a turn, and in that turn he draws and fills his own vessel. So the word came to mean a turn, a share, a portion, and Ma'arif renders the verse: those who did wrong deserve a share in the punishment like the share of their companions.",
            "bn": "বালতি কীভাবে ভাগ হয়ে গেল? কুরতুবী ধাপটা দেখান। লোকেরা পানি তুলত, তারপর অংশ অনুযায়ী তা ভাগ করে দিত। তাই যানূবকে বলা হতে লাগল ওই পানির একটি ভাগ। মাআরিফুল কুরআন দৃশ্যটা পূর্ণ করে। বড় বালতিটা থাকে সবার কুয়ার পাড়ে। যারা তা ব্যবহার করে, প্রত্যেকের জন্য পালা ঠিক করা থাকে, আর নিজের পালায় সে পানি তুলে নিজের পাত্র ভরে নেয়। এভাবে শব্দটির অর্থ দাঁড়াল পালা, ভাগ, অংশ। মাআরিফ আয়াতের অনুবাদ করে: যারা যুলম করেছে, আযাবে তাদের প্রাপ্য ভাগ তাদের সঙ্গীদের ভাগের মতো।"
          },
          {
            "en": "Both at-Tabari and al-Qurtubi call on the poets to show the usage. A rajaz couplet runs: ours is a bucket and yours is a bucket, and if you refuse, then the well is ours. 'Alqama ibn 'Abada praises a patron who has handed out favours, so that Sha's too has earned a bucket of his generosity. The line differs between the two books: at-Tabari's copy reads among every people, al-Qurtubi's in every day. In each, the bucket is a share given out from a common source.",
            "bn": "শব্দটির ব্যবহার দেখাতে তাবারী ও কুরতুবী দুজনেই কবিদের ডাকেন। এক রাজায কবিতায় আছে: আমাদের এক বালতি, তোমাদের এক বালতি, আর তোমরা না মানলে কুয়াটাই আমাদের। আলকামা ইবন আবাদা এক দানশীলের প্রশংসা করেন, যিনি চারদিকে অনুগ্রহ বিলিয়েছেন। তাই শা'সেরও তাঁর দানের এক বালতির হক আছে। দুই কিতাবে চরণটি একটু আলাদা। তাবারীর পাঠে আছে প্রত্যেক গোত্রে, কুরতুবীর পাঠে প্রত্যেক দিনে। দুই জায়গাতেই বালতি মানে এক উৎস থেকে বিলানো ভাগ।"
          },
          {
            "en": "Al-Qurtubi adds a third line, and it comes closest to the verse: by your life, and deaths come knocking by night, every father's sons have a bucket from them. Here the share drawn at the well is no longer water. It is a lot that reaches every family in its turn. The verse takes up that image. Those who came before had their bucket drawn. A like bucket is set for those who did wrong now. The well is the same, and only the turn is still to come.",
            "bn": "কুরতুবী তৃতীয় একটি চরণ আনেন, যা আয়াতের সবচেয়ে কাছাকাছি: তোমার জীবনের কসম, মৃত্যু রাতে এসে দরজায় কড়া নাড়ে, আর এক বাপের সন্তানদের প্রত্যেকের জন্যই তা থেকে এক বালতি আছে। এখানে কুয়া থেকে তোলা ভাগ আর পানি নয়। এ এমন এক ভাগ্য, যা পালা করে প্রত্যেক পরিবারে পৌঁছায়। আয়াত এই ছবিটাই তুলে নেয়। আগের লোকদের বালতি তোলা হয়ে গেছে। এখন যারা যুলম করেছে, তাদের জন্যও তেমনই এক বালতি ঠিক করা আছে। কুয়া একই, শুধু পালাটা আসা বাকি।"
          }
        ]
      },
      {
        "h": {
          "en": "Bucket, Sajl, or Edge",
          "bn": "বালতি, সাজল, না কিনারা"
        },
        "p": [
          {
            "en": "At-Tabari then lists the early interpreters and says they spoke along the same lines. From Ibn 'Abbas, through 'Ali ibn Abi Talha, a single word: a bucket. By a second chain Ibn 'Abbas spells it out: for those who did wrong a punishment like the punishment of their companions, so let them not ask for it sooner. Sa'id ibn Jubayr calls it a sajl of punishment, Mujahid simply a sajl, and Qatada a sajl of Allah's punishment, and in another report a punishment like that of their companions.",
            "bn": "এরপর তাবারী প্রথম যুগের তাফসীরকারদের কথা সাজান, আর বলেন, তাঁরাও এরকমই বলেছেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে একটি মাত্র শব্দ: বালতি। আরেক সূত্রে ইবন আব্বাস (রাঃ) খুলে বলেন: যারা যুলম করেছে তাদের জন্য আছে তাদের সঙ্গীদের আযাবের মতো আযাব, তাই তারা যেন জলদি না চায়। সাঈদ ইবন জুবাইর বলেন আযাবের এক সাজল, মুজাহিদ শুধু সাজল। কাতাদা বলেন আল্লাহর আযাবের এক সাজল, আর আরেক বর্ণনায় তাদের সঙ্গীদের আযাবের মতো আযাব।"
          },
          {
            "en": "Al-Hasan keeps the image whole: a bucket like the bucket of their companions. Ibn Zayd draws the line back to history: a sajl of Allah's punishment, and this was done to their companions before them, so they will have a punishment like theirs. Ibrahim chooses a smaller word, tarafan min al-'adhab, a part or edge of the punishment. The early readers thus split between those who keep the bucket and those who name what it holds, but every report at-Tabari gives points to the same thing: a portion of punishment.",
            "bn": "হাসান ছবিটা পুরোপুরি রেখে দেন: তাদের সঙ্গীদের বালতির মতো এক বালতি। ইবন যায়দ কথাটা ইতিহাসের সঙ্গে জুড়ে দেন: আল্লাহর আযাবের এক সাজল। তাদের আগের সঙ্গীদের সঙ্গে এমনটাই করা হয়েছে, তাই এদের জন্যও আছে তাদের মতো আযাব। ইবরাহীম বেছে নেন আরও ছোট একটি শব্দ, তারাফান মিনাল আযাব, আযাবের এক অংশ বা কিনারা। প্রথম যুগের তাফসীরকারদের কেউ বালতির ছবিটা ধরে রাখেন, কেউ সরাসরি বলে দেন তাতে কী আছে। তবে তাবারীর আনা প্রতিটি বর্ণনা একই দিকে ইঙ্গিত করে: আযাবের এক ভাগ।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Did Wrong Here",
          "bn": "এখানে যুলম কারা করেছিল"
        },
        "p": [
          {
            "en": "The verb is zalamu, they did wrong, and the commentators agree on what wrong is meant. At-Tabari: those who associated partners with Allah, from Quraysh and others. Al-Qurtubi and al-Baghawi: those who disbelieved, from the people of Makkah. The Muyassar: those who did wrong by denying the Messenger Muhammad ﷺ. As-Sa'di joins both descriptions: those who did wrong and denied Muhammad ﷺ. Ibn Kathir's English abridgement, reaching 51:54 just before, names the Quraysh idolaters as those the Prophet ﷺ is told to turn from.",
            "bn": "ক্রিয়াটি যালামূ, তারা যুলম করেছে। কোন যুলমের কথা, তা নিয়ে তাফসীরকারেরা একমত। তাবারী বলেন: কুরাইশ ও অন্যদের মধ্যে যারা আল্লাহর সঙ্গে শরিক করেছে। কুরতুবী ও বাগাভী বলেন: মক্কাবাসীদের মধ্যে যারা কুফরি করেছে। মুয়াসসার বলে: যারা রাসূল মুহাম্মাদ ﷺ-কে মিথ্যা বলে যুলম করেছে। সা'দী দুটো কথা একসঙ্গে বলেন: যারা যুলম করেছে আর মুহাম্মাদ ﷺ-কে মিথ্যা বলেছে। ইবন কাসীরের ইংরেজি সংক্ষেপ ঠিক আগের ৫১:৫৪ আয়াতে কুরাইশের মূর্তিপূজকদের কথা বলে, যাদের থেকে নবী ﷺ-কে মুখ ফিরিয়ে নিতে বলা হয়েছে।"
          },
          {
            "en": "Then their companions, ashabihim. At-Tabari: their companions who passed before them among the nations, on the same path. Al-Qurtubi: the disbelievers of the earlier nations. Al-Baghawi names them: those destroyed among the people of Nuh, 'Ad and Thamud. The surah has already told those stories. Musa (AS) and Pharaoh appear from 51:38, 'Ad at 51:41, Thamud at 51:43 and the people of Nuh at 51:46. The listener has just heard what their buckets held.",
            "bn": "এরপর আসহাবিহিম, তাদের সঙ্গীরা। তাবারী বলেন: আগের জাতিগুলোর মধ্যে যারা একই পথে চলে বিদায় নিয়েছে। কুরতুবী বলেন: আগের জাতিগুলোর কাফিররা। বাগাভী নাম ধরে বলেন: নূহ (আঃ)-এর কওম, আদ ও সামূদের মধ্যে যারা ধ্বংস হয়েছে। এ কাহিনিগুলো সূরাটি আগেই শুনিয়েছে। ৫১:৩৮ থেকে মূসা (আঃ) ও ফিরআউন, ৫১:৪১ আয়াতে আদ, ৫১:৪৩ আয়াতে সামূদ, আর ৫১:৪৬ আয়াতে নূহ (আঃ)-এর কওম। তাদের বালতিতে কী উঠেছিল, শ্রোতা তা এইমাত্র শুনেছে।"
          },
          {
            "en": "Why call them companions at all, when generations lay between them? As-Sa'di answers in his gloss: their companions from among the people of wrong and denial. The kinship is one of conduct, not of blood or time. Ibn Kathir's abridgement says something close on 51:53, where the Qur'an asks whether the deniers had handed their words down to each other: they are a tyrannical people whose hearts are the same, so the later ones said what the earlier ones had said.",
            "bn": "মাঝে কত প্রজন্মের ব্যবধান, তবু তাদের সঙ্গী বলা কেন? সা'দীর ব্যাখ্যায় উত্তরটা আছে: যুলম ও মিথ্যারোপকারী লোকদের মধ্য থেকে তাদের সঙ্গীরা। সম্পর্কটা আচরণের, রক্ত বা সময়ের নয়। ইবন কাসীরের সংক্ষেপ ৫১:৫৩ আয়াতে কাছাকাছি কথা বলে। সেখানে কুরআন প্রশ্ন করে, তারা কি একে অন্যকে এ কথা বলে যাওয়ার অসিয়ত করে গেছে? সংক্ষেপের জবাব: এরা সীমালঙ্ঘনকারী জাতি, এদের অন্তর একই রকম। তাই পরের লোকেরা সেই কথাই বলেছে, যা আগের লোকেরা বলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Daring the Warning to Come",
          "bn": "সতর্কবাণী ডেকে আনার স্পর্ধা"
        },
        "p": [
          {
            "en": "Fa-la yasta'jilun: so let them not ask Me to hasten it. Why would anyone ask for punishment sooner? Al-Qurtubi gives the occasion in their own words: let them not seek to hasten its descent on them, because they said, O Muhammad, bring us what you promise us, if you are among the truthful. Put that way, the demand was a challenge. It made the arrival of the punishment the test of whether the Prophet ﷺ was telling the truth.",
            "bn": "ফালা ইয়াসতা'জিলূন: তাই তারা যেন আমার কাছে তা তাড়াতাড়ি না চায়। কেউ শাস্তি জলদি চাইবে কেন? কুরতুবী কারণটা দেখান তাদের নিজেদের মুখের কথায়: তারা যেন তাদের উপর আযাব নামার জন্য তাড়াহুড়া না করে, কারণ তারা বলেছিল, হে মুহাম্মাদ, তুমি যার ভয় দেখাও তা নিয়ে এসো, যদি সত্যবাদী হও। এভাবে বলায় দাবিটা হয়ে দাঁড়াল চ্যালেঞ্জ। নবী ﷺ সত্য বলছেন কি না, তার পরীক্ষা বানানো হলো আযাব আসা না-আসাকে।"
          },
          {
            "en": "The commentators answer the challenge with one word of certainty. Ibn Kathir: let them not ask for it sooner, for it will befall them, la mahala, without any doubt. The Muyassar uses the same phrase: it is coming to them without doubt. Ma'arif al-Qur'an says they will receive their due share of the torment, and it will surely come in due time. What the deniers took for an empty threat, the verse treats as a bucket already filled and waiting for its turn at the rope.",
            "bn": "এ চ্যালেঞ্জের জবাবে তাফসীরকারেরা দেন একটিই নিশ্চিত কথা। ইবন কাসীর বলেন: তারা যেন জলদি না চায়, কেননা তা তাদের উপর ঘটবেই, লা মাহালা, কোনো সন্দেহ ছাড়াই। মুয়াসসারও একই কথা বলে: তা তাদের কাছে আসছেই, এতে সন্দেহ নেই। মাআরিফুল কুরআন বলে, আযাবে তাদের প্রাপ্য ভাগ তারা পাবেই, আর নির্ধারিত সময়ে তা অবশ্যই আসবে। অস্বীকারকারীরা যাকে ফাঁকা হুমকি ভেবেছিল, আয়াতের কাছে তা এক ভরা বালতি, যা দড়িতে টান পড়ার পালার অপেক্ষায়।"
          },
          {
            "en": "As-Sa'di turns the single case into a rule. Let them not ask for the punishment sooner, he writes, for Allah's way, His sunna, with the nations is one. Every denier who keeps to his denial without repentance or turning back will have the punishment fall on him, even if it is delayed from him for a time. The delay he names is not a gap in the rule. It is part of it. The time before the bucket comes up is time in which repentance is still possible.",
            "bn": "সা'দী একটি ঘটনাকে একটি নিয়মে পরিণত করেন। তিনি লেখেন, তারা যেন আযাব জলদি না চায়, কেননা জাতিগুলোর সঙ্গে আল্লাহর রীতি, তাঁর সুন্নাত, একটাই। যে মিথ্যারোপকারী তওবা না করে, ফিরে না এসে নিজের অস্বীকারে অটল থাকে, আযাব তার উপর পড়বেই, কিছুকাল দেরি হলেও। যে দেরির কথা তিনি বলেন, তা নিয়মের ফাঁক নয়, বরং নিয়মেরই অংশ। বালতি উঠে আসার আগের সময়টুকুতে তওবার দরজা তখনো খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "This World or the Promised Day",
          "bn": "দুনিয়ায়, নাকি প্রতিশ্রুত দিনে"
        },
        "p": [
          {
            "en": "When does the bucket come up? Here the sources differ. Al-Baghawi reads fa-la yasta'jilun as meaning that they have been deferred to the Day of Resurrection. As-Sa'di ends on the same horizon: for this reason Allah threatened them with the Day of Resurrection. The next verse, 51:60, closes the surah with that day: so woe to those who disbelieved from their day which they are promised. Ibn Kathir's abridgement explains that day as the Day of Resurrection.",
            "bn": "বালতি উঠবে কবে? এখানে উৎসগুলোর মধ্যে পার্থক্য আছে। বাগাভী ফালা ইয়াসতা'জিলূন-এর অর্থ করেন: তাদের কিয়ামতের দিন পর্যন্ত পিছিয়ে রাখা হয়েছে। সা'দীও শেষ করেন একই দিগন্তে: এ কারণেই আল্লাহ তাদের কিয়ামতের দিনের ভয় দেখিয়েছেন। পরের আয়াত ৫১:৬০ সেই দিন দিয়েই সূরাটি শেষ করে: তাই যারা কুফরি করেছে, তাদের জন্য দুর্ভোগ, তাদের সেই দিনের কারণে, যার প্রতিশ্রুতি তাদের দেওয়া হয়েছে। ইবন কাসীরের সংক্ষেপ সেই দিনের ব্যাখ্যা দেয়: কিয়ামতের দিন।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the verse more widely. The earlier communities, it says, were each given an opportunity, and when they did not use it and kept to their evil course they were punished and destroyed. The pagans of Makkah have likewise been given a time. If they do not use it and persist, they will be punished in this world, and otherwise the punishment of the Hereafter is most certain. Al-Baghawi points to the Last Day, Ma'arif leaves this world open as well, and both are kept here.",
            "bn": "মাআরিফুল কুরআন আয়াতটি আরও বিস্তৃতভাবে পড়ে। তার ভাষায়, আগের প্রতিটি জাতিকে একটা সুযোগ দেওয়া হয়েছিল। সুযোগ কাজে না লাগিয়ে তারা যখন মন্দ পথে অটল থেকেছে, তখন তাদের শাস্তি দিয়ে ধ্বংস করা হয়েছে। মক্কার মুশরিকদেরও তেমনি একটা সময় দেওয়া হয়েছে। তা কাজে না লাগিয়ে অটল থাকলে দুনিয়াতেই তাদের শাস্তি হবে, নইলে আখিরাতের শাস্তি তো একেবারে নিশ্চিত। বাগাভী দেখান শেষ দিনের দিকে, মাআরিফ দুনিয়ার সম্ভাবনাও খোলা রাখে। দুটো মতই এখানে রইল।"
          },
          {
            "en": "The two readings agree on much. Neither allows the deniers' conclusion that delay means escape. Al-Baghawi's deferral is a postponement with a date, and Ma'arif's allotted time is a turn at the well that ends. As-Sa'di holds both edges together: the punishment may be delayed for a while, and it is still certain. Whether the bucket rises in this life or on the promised Day, the verse says it is already assigned to them, like their companions' portion.",
            "bn": "দুই পাঠের মধ্যে মিল অনেক। কোনোটিই অস্বীকারকারীদের এ সিদ্ধান্ত মানে না যে দেরি মানে রেহাই। বাগাভীর কথায় এ এমন পিছিয়ে রাখা, যার দিন ঠিক করা আছে। মাআরিফের বেঁধে দেওয়া সময় হলো কুয়ায় এমন এক পালা, যা একসময় শেষ হয়। সা'দী দুই দিকই একসঙ্গে ধরে রাখেন: আযাব কিছুকাল পিছিয়ে যেতে পারে, তবু তা নিশ্চিত। বালতি এ জীবনেই উঠুক বা প্রতিশ্রুত দিনে, আয়াতের কথা হলো, তা তাদের জন্য আগেই ঠিক করা, আর তা তাদের সঙ্গীদের ভাগের মতোই।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Bucket Is Whose",
          "bn": "কার বালতি কোনটা"
        },
        "p": [
          {
            "en": "The verse describes what the text describes: those the commentators name, who associated partners with Allah and denied the Messenger ﷺ in his own time, and the destroyed nations before them. It licenses nothing against any living person or community, and no reader is given the knowledge of whose bucket is whose. None of the tafsirs fetched for this verse attaches a hadith to it. The narrations Ibn Kathir brings nearby belong to 51:56 to 51:58.",
            "bn": "আয়াতটি শুধু তা-ই বর্ণনা করে, যা কুরআনের ভাষ্যে আছে। তাফসীরকারেরা যাদের নাম নেন, তারা নবী ﷺ-এর নিজের যুগে আল্লাহর সঙ্গে শরিক করেছিল আর রাসূলকে মিথ্যা বলেছিল। আর আছে তাদের আগের ধ্বংসপ্রাপ্ত জাতিগুলো। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কার বালতি কোনটা, সে জ্ঞানও কোনো পাঠককে দেওয়া হয়নি। এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীর কাছাকাছি যে বর্ণনাগুলো আনেন, সেগুলো ৫১:৫৬ থেকে ৫১:৫৮ আয়াতের।"
          },
          {
            "en": "What is left for the reader is the turn at the well. As-Sa'di's rule carries a condition inside it: the denier who persists without repentance. Ma'arif speaks of a time and an opportunity given. Neither turns the warning outwards. The verse asks whoever hears it what the time in hand is for, and whether a delay has been mistaken for an absence. The bucket is not yet drawn, and the door of tawba stays open until it is.",
            "bn": "পাঠকের জন্য যা থাকে, তা হলো কুয়ায় নিজের পালা। সা'দীর নিয়মের ভেতরেই একটা শর্ত আছে: যে তওবা না করে অস্বীকারে অটল থাকে। মাআরিফ বলে দেওয়া সময় আর সুযোগের কথা। কোনোটিই সতর্কবাণীকে অন্যের দিকে ঘুরিয়ে দেয় না। যে-ই আয়াতটি শোনে, তাকে আয়াত জিজ্ঞেস করে: হাতে যে সময় আছে, তা কীসের জন্য? দেরিকে কি অনুপস্থিতি ভেবে বসেছি? বালতি এখনো তোলা হয়নি, আর তা তোলার আগ পর্যন্ত তওবার দরজা খোলা।"
          }
        ]
      }
    ]
  }
});
