/**
 * Tadabbur long-form articles — surah 73.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "73:1-6": {
    "sections": [
      {
        "h": {
          "en": "Wrapped, Then Woken",
          "bn": "চাদরে মোড়া, তারপর জাগানো"
        },
        "p": [
          {
            "en": "Ya ayyuha al-muzzammil: O you wrapped in garments. Al-Baghawi explains the form: the word was originally al-mutazammil, and the t merged into the z, as al-muddaththir comes from al-mutadaththir. Al-Qurtubi records that Ubayy ibn Ka'b (RA) read the uncontracted forms, and gives two roots for the word: zamala, to carry a load, from which a pack animal is called zamilah, and wrapping oneself up.",
            "bn": "ইয়া আইয়্যুহাল মুযযাম্মিল: হে চাদরে আবৃত ব্যক্তি। শব্দটির গড়ন বাগাভী খুলে বলেন। মূল রূপ ছিল আল-মুতাযাম্মিল, পরে ত-বর্ণ য-বর্ণের সঙ্গে মিশে গেছে, যেমন আল-মুদ্দাসসির এসেছে আল-মুতাদাসসির থেকে। কুরতুবী জানান, উবাই ইবন কা'ব (রাঃ) শব্দ দুটি না মিলিয়ে মূল রূপেই পড়তেন। শব্দের মূল নিয়ে তিনি দুটি মত আনেন। একটি হলো যামালা, অর্থাৎ বোঝা বহন করা, যে কারণে মালবাহী পশুকে বলে যামিলা। অন্যটি হলো নিজেকে কাপড়ে জড়িয়ে নেওয়া।"
          },
          {
            "en": "Wrapped in what? At-Tabari glosses the word as the one wrapped in his garments, meaning the Prophet ﷺ, and records a disagreement. Qatada said wrapped in his clothes, ready for prayer; others said wrapped in prophethood and the message, which 'Ikrimah put as: you have been wrapped in this matter, so stand by it. Ibn Kathir adds, from Ibn 'Abbas, ad-Dahhak and as-Suddi, O sleeper. At-Tabari prefers Qatada's view, because stand the night follows at once, which shows the wrapping was in garments at the hour of prayer, the plainer of the two meanings.",
            "bn": "কিসে আবৃত? তাবারী শব্দটির অর্থ করেন: যিনি নিজের কাপড়ে জড়িয়ে আছেন, অর্থাৎ নবী ﷺ। তারপর তিনি একটি মতভেদ তুলে ধরেন। কাতাদার মতে তিনি কাপড়ে জড়ানো ছিলেন, নামাযের জন্য প্রস্তুত অবস্থায়। অন্যদের মতে তিনি জড়িয়ে ছিলেন নবুওয়াত ও রিসালাতে। ইকরিমা কথাটা বলেন এভাবে: এই দায়িত্বে তোমাকে জড়ানো হয়েছে, কাজেই তা নিয়ে দাঁড়াও। ইবন কাসীর আরেকটি অর্থ যোগ করেন, ইবন আব্বাস, যাহহাক ও সুদ্দী থেকে: হে ঘুমন্ত ব্যক্তি। তাবারী কাতাদার মতকেই অগ্রাধিকার দেন। কারণ সম্বোধনের ঠিক পরেই আসে 'রাতে দাঁড়াও', আর এতে বোঝা যায় নামাযের সময়ে কাপড়ে জড়ানোর কথাই বলা হয়েছে। দুই অর্থের মধ্যে এটিই বেশি স্পষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Accounts of the Cloak",
          "bn": "চাদরের পেছনের দুই বর্ণনা"
        },
        "p": [
          {
            "en": "Why was he wrapped? The commentators give more than a single occasion. As-Sa'di ties it to the start of revelation: when Jibril (AS) first came, the Prophet ﷺ saw what he had never seen, went home to his family trembling and said zammiluni, zammiluni, wrap me up, wrap me up. Ma'arif al-Qur'an places the scene after the cave of Hira', and al-Qurtubi gives it as said, its sense reported from Ibn 'Abbas (RA).",
            "bn": "তিনি কেন চাদর জড়িয়েছিলেন? তাফসীরকারেরা একাধিক উপলক্ষের কথা বলেন। সা'দী একে যুক্ত করেন ওহীর সূচনার সঙ্গে। জিবরীল (আঃ) যখন প্রথম এলেন, নবী ﷺ এমন কিছু দেখলেন যা আগে কখনো দেখেননি। কাঁপতে কাঁপতে ঘরে ফিরে বললেন: যাম্মিলূনী, যাম্মিলূনী, আমাকে চাদরে ঢেকে দাও। মাআরিফুল কুরআন দৃশ্যটি রাখে হেরা গুহার ঘটনার পরে। কুরতুবীও এটি 'বলা হয়' বলে আনেন, আর জানান যে এর মর্ম ইবন আব্বাস (রাঃ) থেকে বর্ণিত।"
          },
          {
            "en": "The second account is the taunt. Ibn Kathir opens the surah with a report from al-Bazzar through Jabir (RA): Quraysh met in Dar an-Nadwah to fix a name for the Prophet ﷺ that would turn people from him, tried soothsayer, madman and sorcerer, and rejected each; word of it reached him, he wrapped himself in his clothes, and Jibril came with O you wrapped and O you cloaked. Al-Bazzar himself notes that a narrator in its chain, Mu'alla ibn 'Abd ar-Rahman, transmits reports no one else corroborates. Al-Qurtubi and Ma'arif al-Qur'an mention it too, among other reports.",
            "bn": "দ্বিতীয় বর্ণনাটি কুরাইশের কটূক্তি নিয়ে। ইবন কাসীর সূরার শুরুতেই বাযযারের একটি বর্ণনা আনেন, জাবির (রাঃ) থেকে। কুরাইশরা দারুন নাদওয়ায় জড়ো হলো নবী ﷺ-এর জন্য এমন একটা নাম ঠিক করতে, যা শুনে মানুষ তাঁর কাছ থেকে সরে যাবে। গণক, পাগল, জাদুকর, একে একে সব নামই তারা নিজেরাই বাতিল করল। খবরটা তাঁর কানে পৌঁছাল। তিনি কাপড়ে নিজেকে জড়িয়ে নিলেন, আর জিবরীল (আঃ) এলেন 'হে চাদরে আবৃত' ও 'হে বস্ত্রাবৃত' নিয়ে। বাযযার নিজেই সতর্ক করেন, সনদের এক রাবী মুআল্লা ইবন আব্দুর রহমান এমন সব বর্ণনা করেন যার সমর্থন আর কেউ করে না। কুরতুবী ও মাআরিফুল কুরআনও এই বর্ণনার কথা বলে, তবে কয়েকটি বর্ণনার একটি হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Named for the Moment",
          "bn": "মুহূর্তের নামে ডাকা"
        },
        "p": [
          {
            "en": "Why call him by a garment and not by his office? Al-Qurtubi quotes as-Suhayli: al-muzzammil is not among the Prophet's names ﷺ; it is drawn from his state when the address came. Its first benefit is gentleness. When the Arabs wished to soften towards a man and drop all reproach, they called him by his state, as the Prophet ﷺ woke 'Ali (RA), asleep with dust on his side, with qum ya Aba Turab. Its second is that it reaches every wrapped sleeper.",
            "bn": "পদের নামে না ডেকে কাপড়ের নামে কেন ডাকা হলো? কুরতুবী সুহাইলীর কথা উদ্ধৃত করেন। মুযযাম্মিল নবী ﷺ-এর কোনো নাম নয়। সম্বোধনের মুহূর্তে তিনি যে অবস্থায় ছিলেন, শব্দটি সেখান থেকে নেওয়া। এর প্রথম ফায়দা কোমলতা। আরবরা কারও প্রতি নরম হতে চাইলে, তিরস্কারের রেশ না রাখতে চাইলে, তাকে তার অবস্থার নামে ডাকত। নবী ﷺ যেমন আলী (রাঃ)-কে ঘুম থেকে তুলেছিলেন 'কুম ইয়া আবা তুরাব' বলে, তখন তাঁর পাঁজরে মাটি লেগে ছিল। দ্বিতীয় ফায়দা হলো, ডাকটা পৌঁছে যায় চাদর মুড়ি দিয়ে ঘুমিয়ে থাকা প্রত্যেকের কাছে।"
          },
          {
            "en": "Al-Baghawi reports scholars saying that this form of address belonged to the first days of revelation, before he had begun to convey the message, and that afterwards he was addressed as Prophet and Messenger. As-Sa'di draws the lesson from the same fact: Allah steadied him after that first fear, revelation followed revelation, and he reached a station no messenger reached, so how great is the distance between the start of his prophethood and its end.",
            "bn": "বাগাভী আলেমদের কথা উল্লেখ করেন: এই সম্বোধন ওহীর একেবারে প্রথম দিকের, রিসালাতের প্রচার শুরু হওয়ার আগের। পরে তাঁকে ডাকা হয়েছে নবী ও রাসূল বলে। সা'দী এই তথ্য থেকেই শিক্ষা টানেন। প্রথম সেই ভয়ের পর আল্লাহ তাঁকে দৃঢ়তা দিলেন, ওহীর পর ওহী আসতে থাকল, আর তিনি এমন মর্যাদায় পৌঁছালেন যেখানে আর কোনো রাসূল পৌঁছাননি। নবুওয়াতের শুরু আর শেষের মধ্যে কত বড় ব্যবধান!"
          }
        ]
      },
      {
        "h": {
          "en": "Half, or a Little Either Side",
          "bn": "অর্ধেক, একটু কম বা বেশি"
        },
        "p": [
          {
            "en": "Qumi al-layla illa qalila: stand the night, except a little. Ibn Kathir reads it as a command to leave the wrapping and rise to stand before his Lord, as in 32:16, whose sides forsake their beds. At-Tabari paraphrases: stand the whole night, Muhammad, except a little of it. Al-Qurtubi explains why a little is left out: standing all of it, night after night, is not possible, so a little was excepted for the body's rest. As-Sa'di sees mercy in it: He did not command the whole night.",
            "bn": "কুমিল লাইলা ইল্লা কালীলা: রাতে দাঁড়াও, অল্প কিছু অংশ বাদে। ইবন কাসীরের পাঠে এ হলো চাদর ছেড়ে উঠে রবের সামনে দাঁড়ানোর আদেশ, যেমন ৩২:১৬ আয়াতে আছে: তাদের পাঁজর বিছানা থেকে আলাদা থাকে। তাবারী অর্থ করেন: হে মুহাম্মাদ, গোটা রাত দাঁড়াও, শুধু অল্প একটু বাদে। অল্পটুকু কেন বাদ, কুরতুবী তা বুঝিয়ে দেন। রাতের পর রাত পুরো রাত দাঁড়িয়ে থাকা মানুষের পক্ষে সম্ভব নয়, তাই শরীরের বিশ্রামের জন্য সামান্য অংশ ছাড় দেওয়া হয়েছে। সা'দী এর মধ্যে রহমত দেখেন: তিনি গোটা রাতের আদেশ দেননি।"
          },
          {
            "en": "Then the measure: half of it, or reduce it a little, or add to it. Al-Qurtubi gives az-Zajjaj's grammar, in which half stands in apposition to the night: stand half the night, or less down to a third, or more up to two thirds. At-Tabari says Allah gave him the choice among these stations, to take whichever he wished. Al-Baghawi explains that a man could not tell when a third, a half or two thirds had passed, so he stood until morning for fear of falling short.",
            "bn": "তারপর মাপ: রাতের অর্ধেক, কিংবা তার থেকে একটু কম, কিংবা একটু বেশি। কুরতুবী যাজ্জাজের ব্যাকরণ তুলে ধরেন। তাঁর মতে 'অর্ধেক' শব্দটি 'রাত'-এর বদল। অর্থ দাঁড়ায়: রাতের অর্ধেক দাঁড়াও, কিংবা কমিয়ে এক-তৃতীয়াংশ পর্যন্ত, কিংবা বাড়িয়ে দুই-তৃতীয়াংশ পর্যন্ত। তাবারী বলেন, আল্লাহ এই কয়েকটি স্তরের মধ্যে যেকোনোটি বেছে নেওয়ার স্বাধীনতা তাঁকে দিয়েছিলেন। বাগাভী জানান: রাতের এক-তৃতীয়াংশ, অর্ধেক না দুই-তৃতীয়াংশ পেরোল, মানুষ তা ঠাহর করতে পারত না। তাই কম পড়ে যাওয়ার ভয়ে তারা ভোর পর্যন্ত দাঁড়িয়ে থাকত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Year Before the Easing",
          "bn": "সহজ হওয়ার আগের বছর"
        },
        "p": [
          {
            "en": "Was it binding, and on whom? Al-Qurtubi finds the evidence pointing to an obligation, not an encouragement, and lists three views: binding on the Prophet ﷺ alone, from Sa'id ibn Jubayr; on him and the prophets before him, from Ibn 'Abbas (RA); and on him and his community, from 'A'isha (RA) and Ibn 'Abbas as well, which al-Qurtubi calls correct. Ibn Kathir calls it binding on him alone, quoting 17:79, though he too later brings the report from 'A'isha that al-Qurtubi relies on.",
            "bn": "আদেশটি কি বাধ্যতামূলক ছিল, আর কার উপর? কুরতুবীর মতে প্রমাণগুলো ফরজের দিকেই ইঙ্গিত করে, শুধু উৎসাহের দিকে নয়। তিনি তিনটি মত উল্লেখ করেন। সাঈদ ইবন জুবাইরের মতে ফরজ ছিল কেবল নবী ﷺ-এর উপর। ইবন আব্বাস (রাঃ)-এর মতে তাঁর উপর এবং তাঁর আগের নবীদের উপর। আয়েশা (রাঃ)-এর মতে, এবং ইবন আব্বাসেরও আরেক মতে, তাঁর উপর ও তাঁর উম্মতের উপর। কুরতুবী এই শেষ মতকেই সঠিক বলেন। ইবন কাসীর ১৭:৭৯ আয়াত উদ্ধৃত করে একে কেবল নবী ﷺ-এর উপর ফরজ বলেন। তবে পরে তিনিও আয়েশা (রাঃ)-এর সেই বর্ণনাই আনেন, যার উপর কুরতুবী নির্ভর করেছেন।"
          },
          {
            "en": "Muslim records it in his Sahih (746), as part of a longer hadith in which Sa'd ibn Hisham asks 'A'isha (RA) about the night prayer of the Prophet ﷺ. She reminds him of the opening of this surah. Its first verses made the night prayer a duty, she says, and the Prophet ﷺ and his Companions kept it for a year, while the surah's ending was held back for twelve months; when that ending came down, the duty was lightened and the prayer became voluntary. Her full wording is in the reflection on 73:20.",
            "bn": "ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (৭৪৬) এটি বর্ণনা করেছেন, একটি দীর্ঘ হাদীসের অংশ হিসেবে। সেখানে সা'দ ইবন হিশাম আয়েশা (রাঃ)-কে নবী ﷺ-এর রাতের নামায সম্পর্কে জিজ্ঞেস করেন। তিনি মনে করিয়ে দেন এ সূরার শুরুর কথা। তিনি জানান, সূরার প্রথম আয়াতগুলো রাতের নামাযকে ফরজ করেছিল, আর নবী ﷺ ও তাঁর সাহাবীরা এক বছর তা আদায় করেছেন। সূরার শেষাংশ বারো মাস আটকে রাখা হয়েছিল। শেষাংশ নাযিল হলে বোঝা হালকা হলো, আর নামাযটি হয়ে গেল নফল। তাঁর কথার পুরো ভাষ্য আছে ৭৩:২০ আয়াতের আলোচনায়।"
          },
          {
            "en": "Muslim's wording does not mention swollen feet; at-Tabari's reports from Qatada and Abu 'Abd ar-Rahman as-Sulami do, as does al-Baghawi's chain of the same report from 'A'isha. On the length, the early authorities differ. At-Tabari reports Ibn 'Abbas saying that close to a year lay between the surah's beginning and its end; Qatada said a year or two; Sa'id ibn Jubayr said ten years. Al-Qurtubi notes a report in ath-Tha'labi giving eight months, against a year in Muslim. How the easing came is the subject of 73:20.",
            "bn": "মুসলিমের বর্ণনায় পা ফুলে যাওয়ার কথা নেই। তাবারী কাতাদা ও আবু আব্দুর রহমান সুলামী থেকে যে বর্ণনা আনেন তাতে আছে, আর আয়েশা (রাঃ)-এর একই বর্ণনা বাগাভী যে সনদে আনেন তাতেও আছে। সময়ের দৈর্ঘ্য নিয়ে পূর্বসূরিদের মধ্যে মতভেদ আছে। তাবারী ইবন আব্বাস (রাঃ)-এর কথা আনেন: সূরার শুরু আর শেষের মাঝে প্রায় এক বছর কেটেছিল। কাতাদা বলেছেন এক বা দুই বছর, সাঈদ ইবন জুবাইর বলেছেন ১০ বছর। কুরতুবী সা'লাবীর এক বর্ণনার কথা জানান যেখানে ৮ মাস বলা হয়েছে, অথচ মুসলিমে আছে এক বছর। সহজ করার বিধান কীভাবে এল, তা ৭৩:২০ আয়াতের আলোচনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Letters Set Like Even Teeth",
          "bn": "সারি বাঁধা দাঁতের মতো হরফ"
        },
        "p": [
          {
            "en": "Wa rattili al-Qur'ana tartila: and recite the Qur'an with tartil. At-Tabari glosses: make the Qur'an clear when you recite it, and go at an easy pace in it. He reports Ibn 'Abbas and Qatada saying bayyinhu bayanan, make it clear; al-Hasan, recite it distinctly; Mujahid, part following part, unhurried. Al-Qurtubi adds ad-Dahhak's letter by letter, and roots the word in arrangement and good order: Arabic calls teeth rattal when they are evenly set. The Muyassar says recite with deliberation, making the letters and the pauses clear.",
            "bn": "ওয়া রাত্তিলিল কুরআনা তারতীলা: আর কুরআন পড়ো তারতীলের সঙ্গে। তাবারী অর্থ করেন: পড়ার সময় কুরআনকে স্পষ্ট করো, ধীরে সুস্থে পড়ো। তিনি বর্ণনা আনেন, ইবন আব্বাস (রাঃ) ও কাতাদা বলেছেন 'বাইয়িনহু বায়ানা', অর্থাৎ স্পষ্ট করে পড়ো। হাসান বলেছেন, পরিষ্কার উচ্চারণে পড়ো। মুজাহিদ বলেছেন, একটির পরে আরেকটি, তাড়াহুড়া ছাড়া। কুরতুবী যাহহাকের কথা যোগ করেন: হরফে হরফে পড়ো। শব্দটির মূল তিনি খোঁজেন বিন্যাস ও সুন্দর শৃঙ্খলার মধ্যে। দাঁত সমান সারিতে বসানো থাকলে আরবরা তাকে বলে রাতাল। মুয়াসসার বলে: ধীরে, থেমে থেমে পড়ো, হরফ আর থামার জায়গাগুলো স্পষ্ট রেখে।"
          },
          {
            "en": "The reason is understanding. Ibn Kathir says recite it slowly, for that helps in understanding the Qur'an and reflecting on it; as-Sa'di says that through tartil come reflection, the stirring of hearts, worship through its verses and full readiness for it. Al-Baghawi and Ibn Kathir report Ibn Mas'ud (RA): do not rush through it as poetry is rushed; stop at its wonders, move the hearts with it, and let none of you make the end of the surah his concern.",
            "bn": "উদ্দেশ্য হলো বোঝা। ইবন কাসীর বলেন, ধীরে পড়ো, কারণ তা কুরআন বোঝা ও তা নিয়ে ভাবায় সাহায্য করে। সা'দীর কথায়, তারতীলের মাধ্যমেই আসে চিন্তা ও তাদাব্বুর, অন্তরে নাড়া, আয়াতের মাধ্যমে ইবাদত, আর কুরআনের জন্য পূর্ণ প্রস্তুতি। বাগাভী ও ইবন কাসীর ইবন মাসঊদ (রাঃ)-এর কথা আনেন: কবিতা যেমন গড়গড় করে আওড়ানো হয়, কুরআন তেমন করে পড়ো না। এর বিস্ময়কর জায়গাগুলোতে থামো, এ দিয়ে অন্তরকে নাড়া দাও। সূরা কখন শেষ হবে, সেটা যেন কারও চিন্তা না হয়।"
          },
          {
            "en": "How did the Prophet ﷺ recite? Al-Bukhari answers, as Ibn Kathir and al-Baghawi report. Qatada said: Anas (RA) was asked how the Prophet's recitation was ﷺ, and he said, \"It was drawn out.\" Then he recited bismillahi ar-rahmani ar-rahim, drawing out bismillah, drawing out ar-rahman, drawing out ar-rahim (Sahih al-Bukhari 5046). Ibn Kathir also cites, from 'Abdullah ibn 'Amr (RA), the saying that the companion of the Qur'an will be told: recite and rise, and recite with tartil as you used to in the world, for your rank is at the last verse you recite. At-Tirmidhi, who records it, grades it hasan sahih (Jami' at-Tirmidhi 2914).",
            "bn": "নবী ﷺ কীভাবে পড়তেন? ইবন কাসীর ও বাগাভী দুজনেই উত্তরটা আনেন বুখারী থেকে। কাতাদা বলেন: আনাস (রাঃ)-কে জিজ্ঞেস করা হলো, নবী ﷺ-এর তিলাওয়াত কেমন ছিল। তিনি বললেন, \"টেনে টেনে।\" তারপর তিনি বিসমিল্লাহির রাহমানির রাহীম পড়লেন, বিসমিল্লাহ টেনে, আর-রাহমান টেনে, আর-রাহীম টেনে (সহীহ বুখারী ৫০৪৬)। ইবন কাসীর আব্দুল্লাহ ইবন আমর (রাঃ) থেকে আরেকটি হাদীসও আনেন: কুরআনের সাথীকে বলা হবে, পড়ো আর উপরে উঠতে থাকো, দুনিয়ায় যেভাবে তারতীলের সঙ্গে পড়তে সেভাবে পড়ো, কারণ তোমার শেষ পড়া আয়াতের কাছেই তোমার মর্যাদা। ইমাম তিরমিযী এটি বর্ণনা করে একে হাসান সহীহ বলেছেন (জামে তিরমিযী ২৯১৪)।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavy in Which Sense?",
          "bn": "কোন অর্থে ভারী?"
        },
        "p": [
          {
            "en": "Inna sanulqi 'alayka qawlan thaqila: We will cast upon you a heavy word. The commentators read the weight in several directions. Heavy to act upon: al-Hasan said a man can race through a surah, but acting on it is heavy, and Qatada said, by Allah, heavy are its obligations and its limits. Heavy in its commands and prohibitions, from Muqatil in al-Baghawi; heavy with promise and threat, the lawful and the unlawful, from Abu al-'Aliyah. Heavy on the hypocrites, from Muhammad ibn Ka'b, while al-Qurtubi records a view that names the disbelievers.",
            "bn": "ইন্না সানুলকী আলাইকা কাওলান সাকীলা: আমি তোমার উপর এক ভারী বাণী অবতীর্ণ করব। এই ভার তাফসীরকারেরা নানা দিক থেকে পড়েন। আমলের দিক থেকে ভারী: হাসান বলেছেন, মানুষ গড়গড় করে একটা সূরা পড়ে ফেলতে পারে, কিন্তু সে অনুযায়ী আমল করা ভারী। কাতাদা বলেছেন, আল্লাহর কসম, এর ফরজ আর সীমারেখাগুলো ভারী। বাগাভীতে মুকাতিলের মত: আদেশ ও নিষেধের ভারে ভারী। আবুল আলিয়ার মত: প্রতিশ্রুতি ও সতর্কবাণী, হালাল ও হারামের ভারে ভারী। মুহাম্মাদ ইবন কা'বের মতে মুনাফিকদের উপর ভারী। আর কুরতুবী এক মত উল্লেখ করেন যেখানে কাফেরদের কথা বলা হয়েছে।"
          },
          {
            "en": "Heavy in its descent: Ibn Kathir, al-Qurtubi and al-Baghawi bring the report from 'A'isha (RA) that al-Harith ibn Hisham asked how revelation came, and the Prophet ﷺ said: \"Sometimes it is like the ringing of a bell, this form of inspiration is the hardest of all, and then this state passes off after I have grasped what is inspired. Sometimes the angel comes in the form of a man and talks to me and I grasp whatever he says.\" 'A'isha added: \"Verily I saw the Prophet being inspired divinely on a very cold day and noticed the sweat dropping from his forehead\" (Sahih al-Bukhari 2).",
            "bn": "অবতরণের মুহূর্তে ভারী: ইবন কাসীর, কুরতুবী ও বাগাভী আয়েশা (রাঃ)-এর বর্ণনা আনেন। হারিস ইবন হিশাম জিজ্ঞেস করেছিলেন, ওহী কীভাবে আসে। নবী ﷺ বললেন: \"কখনো তা আসে ঘণ্টাধ্বনির মতো, আর এটাই আমার উপর সবচেয়ে কঠিন। তারপর এ অবস্থা কেটে যায়, ততক্ষণে যা বলা হয়েছে তা আমি আয়ত্ত করে নিয়েছি। আর কখনো ফেরেশতা মানুষের রূপ ধরে আসেন, আমার সঙ্গে কথা বলেন, আর তিনি যা বলেন তা আমি আয়ত্ত করে নিই।\" আয়েশা (রাঃ) যোগ করেন: \"আমি দেখেছি প্রচণ্ড শীতের দিনে তাঁর উপর ওহী নাযিল হচ্ছে, আর তা শেষ হলে তাঁর কপাল থেকে ঘাম ঝরছে।\" (সহীহ বুখারী ২)"
          },
          {
            "en": "Heavy in the scale: Ibn Zayd said it is heavy and blessed, and as it is heavy in this world it will be heavy in the balance on the Day of Resurrection. Al-Qurtubi opens with a reading tied to the verses before: the night prayer itself is the heavy word, since the night is for sleep and standing most of it takes hard effort against the self. He reports Ibn al-'Arabi preferring the descent, as the literal sense. At-Tabari will not narrow it: Allah called it heavy, so it is heavy to carry and heavy to act upon.",
            "bn": "পাল্লায় ভারী: ইবন যায়দ বলেছেন, এ বাণী ভারী ও বরকতময়। দুনিয়ায় যেমন ভারী, কিয়ামতের দিন মীযানেও তেমনি ভারী হবে। কুরতুবী শুরু করেন আগের আয়াতগুলোর সঙ্গে যুক্ত এক ব্যাখ্যা দিয়ে: রাতের নামাযই সেই ভারী বাণী। রাত তো ঘুমের জন্য, আর রাতের বেশির ভাগ দাঁড়িয়ে কাটাতে নফসের বিরুদ্ধে কঠিন লড়াই লাগে। তিনি জানান, ইবনুল আরাবী অবতরণের অর্থকেই অগ্রাধিকার দিয়েছেন, কারণ সেটাই শব্দের প্রকৃত অর্থ। তাবারী অর্থটাকে সংকুচিত করেন না: আল্লাহ একে ভারী বলেছেন, কাজেই তা বহন করতেও ভারী, আমল করতেও ভারী।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hours That Rise",
          "bn": "যে প্রহরগুলো জেগে ওঠে"
        },
        "p": [
          {
            "en": "Inna nashi'ata al-layl: the rising of the night. At-Tabari glosses it as the hours of the night, each of which is a nashi'ah, and records the disagreement. Ibn 'Abbas and Ibn az-Zubayr (RA) said the whole night is nashi'ah; Ibn 'Abbas also said that in the speech of Abyssinia, when a man rises at night, they say nasha'a; Mujahid said whatever hour you rise. Abu Mijlaz and Qatada said it is what comes after 'Isha'. Al-Baghawi and al-Qurtubi add 'A'isha's view, rising after sleep, and others: the night's end, or its beginning.",
            "bn": "ইন্না নাশিআতাল লাইল: রাতের জেগে ওঠা। তাবারী এর অর্থ করেন রাতের প্রহরগুলো, যার প্রতিটি প্রহরই নাশিআ। তারপর মতভেদটা তুলে ধরেন। ইবন আব্বাস ও ইবনুয যুবাইর (রাঃ) বলেন, গোটা রাতই নাশিআ। ইবন আব্বাস আরও বলেন, হাবশার ভাষায় কেউ রাতে উঠে দাঁড়ালে বলা হয় নাশাআ। মুজাহিদের মতে, যে প্রহরেই আপনি উঠে দাঁড়ান। আবু মিজলায ও কাতাদার মতে, ইশার পরের সময়টুকু। বাগাভী ও কুরতুবী যোগ করেন আয়েশা (রাঃ)-এর মত: ঘুমের পরে ওঠা। অন্যরা বলেছেন রাতের শেষ ভাগ, কেউ বলেছেন শুরুর ভাগ।"
          },
          {
            "en": "Ashaddu wat'an: here at-Tabari records two readings. Most readers of the cities read wat'an; some read wita'an, from muwata'ah, agreement, and he holds both sound. On wat'an he says firmer, more settled in the heart; on wita'an Mujahid says your hearing, sight and heart agree with each other, and Ibn Kathir speaks of concord between heart and tongue. Al-Baghawi and al-Qurtubi give wat'an a further sense: heavier on the person praying than the hours of the day, because the night is for sleep.",
            "bn": "আশাদ্দু ওয়াত'আন: এখানে তাবারী দুটি কিরাআত উল্লেখ করেন। বিভিন্ন শহরের বেশির ভাগ কারী পড়েছেন ওয়াত'আন, কিছু কারী পড়েছেন উইতাআন, যা এসেছে মুওয়াতাআ থেকে, অর্থাৎ মিলে যাওয়া। তাবারী দুটোকেই সঠিক মনে করেন। ওয়াত'আনের অর্থ তিনি করেন বেশি দৃঢ়, অন্তরে বেশি স্থির। উইতাআন প্রসঙ্গে মুজাহিদ বলেন, তখন আপনার শোনা, দেখা আর অন্তর একে অপরের সঙ্গে মিলে যায়। ইবন কাসীর বলেন অন্তর ও জিহ্বার মিলের কথা। বাগাভী ও কুরতুবী ওয়াত'আনের আরেকটি অর্থও দেন: দিনের প্রহরের চেয়ে নামাযির উপর বেশি ভারী, কারণ রাত তো ঘুমের জন্য।"
          },
          {
            "en": "Wa aqwamu qila: and more upright in speech. At-Tabari says more correct in recitation; Qatada, better for keeping the recitation; Ibn Zayd, more upright because the heart is free of the world; Ibn 'Abbas, nearer to understanding the Qur'an. Ibn Kathir sums it up: the night gathers the mind for reciting and grasping, unlike the day, a time of scattering, raised voices and earning a living. The next verse, 73:7, names that long occupation of the day, and 73:8 turns to remembering the Name of the Lord. The night keeps unhurried words, and a heart and tongue that agree.",
            "bn": "ওয়া আকওয়ামু কীলা: আর কথায় বেশি সঠিক। তাবারীর মতে, তিলাওয়াতে বেশি নির্ভুল। কাতাদার মতে, পড়া মনে রাখার জন্য বেশি উপযোগী। ইবন যায়দের মতে, বেশি সঠিক কারণ অন্তর তখন দুনিয়া থেকে ফারেগ। ইবন আব্বাসের মতে, কুরআন বোঝার বেশি কাছাকাছি। ইবন কাসীর সারকথা বলেন এভাবে: রাত মনকে এক জায়গায় জড়ো করে পড়া ও বোঝার জন্য, দিন যেমন পারে না। দিন তো ছড়িয়ে পড়ার, হইচইয়ের আর রুজির খোঁজের সময়। পরের আয়াত ৭৩:৭ দিনের সেই দীর্ঘ ব্যস্ততার কথা বলে, আর ৭৩:৮ ফিরে যায় রবের নাম স্মরণের দিকে। রাত তুলে রাখে ধীরে উচ্চারিত কথা, আর এমন অন্তর ও জিহ্বা যা একে অপরের সঙ্গে মেলে।"
          }
        ]
      }
    ]
  },
  "73:7": {
    "sections": [
      {
        "h": {
          "en": "The Night Explained by Daylight",
          "bn": "দিনের কথায় রাতের কারণ"
        },
        "p": [
          {
            "en": "Inna laka fi n-nahari sabhan tawila: surely for you, in the day, there is a long sabh. The verse is six words in Arabic, and it speaks of daylight in the middle of a passage about the night. The verse before it, 73:6, has just said why the night hours suit prayer and recitation; that is told in the article on 73:1 to 73:6. Ibn Kathir opens his comment here with a small connecting phrase, wa li-hadha qala, and for this reason He said. He hears the sentence about the day as following directly from what was said of the night.",
            "bn": "ইন্না লাকা ফিন নাহারি সাবহান তাওয়ীলা: দিনের বেলায় তোমার জন্য আছে এক দীর্ঘ সাবহ। আরবিতে এতে আছে ছয়টি শব্দ। চারপাশে চলছে রাতের কথা, আর তার মাঝখানে এ আয়াত বলছে দিনের কথা। ঠিক আগের আয়াত ৭৩:৬ জানিয়েছে, নামাজ আর তিলাওয়াতের জন্য রাতের প্রহর কেন বেশি উপযোগী। সে আলোচনা আছে ৭৩:১ থেকে ৭৩:৬ আয়াতের লেখায়। ইবন কাসীর এখানে ব্যাখ্যা শুরু করেন ছোট্ট এক সংযোগ দিয়ে: ওয়া লিহাযা কালা, আর এ কারণেই তিনি বলেছেন। তাঁর কাছে দিনের এই বাক্য রাতের কথারই সরাসরি জের।"
          },
          {
            "en": "The address is singular. Laka, for you, is spoken to the Prophet ﷺ, and at-Tabari says so in his first line: surely for you, O Muhammad, in the day. Ma'arif al-Qur'an takes the point further, to him and to the Muslim community in general, since both have days that send them out among many tasks. None of the commentaries read here treats the line as a complaint about the day. It states what the day holds, and what the day holds turns on one word, sabh.",
            "bn": "সম্বোধনটি একবচনে। লাকা, তোমার জন্য, কথাটি নবী ﷺ-কে বলা। তাবারী প্রথম লাইনেই তা খুলে বলেন: হে মুহাম্মদ, দিনে তোমার জন্য আছে। মাআরিফুল কুরআন কথাটাকে আরও ছড়িয়ে দেয়। তার মতে এটি তাঁর বেলায় যেমন, সাধারণভাবে মুসলিম উম্মতের বেলায়ও তেমন, কারণ দিন এলে সবাইকেই নানা কাজে ছড়িয়ে পড়তে হয়। এখানে পড়া কোনো তাফসীরই বাক্যটিকে দিনের বিরুদ্ধে অভিযোগ হিসেবে নেয়নি। দিনে কী আছে, আয়াত শুধু সেটুকু জানায়। আর দিনে কী আছে, তা নির্ভর করে একটি শব্দের উপর: সাবহ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word That Keeps Moving",
          "bn": "যে শব্দ থেমে থাকে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the root in two nouns: al-jary wa-d-dawaran, running and turning round. From it, he says, comes the word for a swimmer in water, because he turns over with his hands and his legs. Al-Baghawi puts the root in speed, sur'at adh-dhahab, going quickly, and he too draws swimming from it. Ma'arif al-Qur'an says the word means to flow, walk or move about, and it notices something else in the swimmer: he moves about in the water freely, with nothing obstructing him.",
            "bn": "কুরতুবী ধাতুটির অর্থ দেন দুটি শব্দে: আল-জারয়ু ওয়াদ-দাওয়ারান, ছোটা আর ঘোরা। তাঁর মতে পানিতে যে সাঁতরায় তার নামও এখান থেকেই এসেছে, কারণ সে হাত-পা চালিয়ে এপাশ-ওপাশ করতে থাকে। বাগাভী ধাতুর মূলে দেখেন গতি, সুরআতুয যাহাব, দ্রুত চলা। সাঁতার শব্দটিকে তিনিও এর সঙ্গে জোড়েন। মাআরিফুল কুরআনের ভাষায় শব্দটির অর্থ বয়ে যাওয়া, হাঁটা বা চলাফেরা করা। সাঁতারুর মধ্যে তার চোখে পড়ে অন্য জিনিস: পানিতে সে চলে স্বাধীনভাবে, কিছুই তার পথ আটকায় না।"
          },
          {
            "en": "So one picture carries three stresses: limbs that keep turning, speed, and free movement. The same root gives the lights that swim in their orbits in 36:40 and the swimmers of the oath in 79:3, and the horse that Arabs called a swimmer is discussed in the article on that verse. What 73:7 does with the root is closer to home. It sets the word down in an ordinary day and adds tawil, long. The reader is left to ask whether this swimmer is hard at work or at ease in open water.",
            "bn": "একটি ছবিতে তাই তিনটি দিকে জোর পড়ে: অবিরাম হাত-পা চালানো, গতি, আর বাধাহীন চলা। ৩৬:৪০ আয়াতে আকাশের আলোগুলো যে নিজ নিজ কক্ষপথে সাঁতার কাটে, সেখানেও এই ধাতু। ৭৯:৩ আয়াতের শপথে যে সাঁতারুদের কথা, সেখানেও তাই। আরবরা যে ঘোড়াকে সাঁতারু বলত, সে আলোচনা ওই আয়াতের লেখায় আছে। ৭৩:৭ শব্দটিকে নিয়ে আসে আমাদের আরও কাছে, একটা সাধারণ দিনের ভেতরে, আর সঙ্গে জুড়ে দেয় তাওয়ীল, দীর্ঘ। পাঠকের মনে তখন প্রশ্ন জাগে, এই সাঁতারু কি খাটুনিতে ব্যস্ত, নাকি খোলা পানিতে স্বচ্ছন্দ?"
          }
        ]
      },
      {
        "h": {
          "en": "Full Hours or Open Hours?",
          "bn": "ভরা সময়, নাকি খোলা সময়?"
        },
        "p": [
          {
            "en": "Here the commentators part. Al-Qurtubi's first explanation, placed before the others, is activity: dealing with your needs, turning towards and turning away, going and coming. Al-Baghawi opens with almost the same words and adds your occupations. As-Sa'di reads it as going back and forth over your needs and your livelihood. Al-Muyassar speaks of moving about in your interests and of being widely occupied with the affairs of the message. On this side the day is long because it is full.",
            "bn": "এখানে এসে তাফসীরকারদের পথ আলাদা হয়। কুরতুবী সবার আগে যে ব্যাখ্যা রাখেন, তা ব্যস্ততার: নিজের প্রয়োজনের কাজ, সামনে যাওয়া আর পেছনে ফেরা, যাওয়া আর আসা। বাগাভীও শুরু করেন প্রায় একই শব্দে, সঙ্গে যোগ করেন কাজকর্মের কথা। সা'দীর ব্যাখ্যায় এর মানে নিজের প্রয়োজন আর রুজির জন্য বারবার যাওয়া-আসা। মুয়াসসার বলে নিজের নানা কল্যাণের কাজে চলাফেরার কথা, আর রিসালাতের কাজে বিস্তৃত ব্যস্ততার কথা। এঁদের কাছে দিন দীর্ঘ, কারণ দিন কাজে ভরা।"
          },
          {
            "en": "The other side hears free time. At-Tabari glosses the phrase as faraghan tawilan, a long stretch of free time, and gives Qatadah's identical words with a chain. Ibn Kathir lists the same gloss from Abu al-'Aliyah, Mujahid, ad-Dahhak, al-Hasan, ar-Rabi' ibn Anas and Sufyan ath-Thawri as well. From Mujahid at-Tabari carries a different wording, mata'an tawilan, a long enjoyment. Al-Qurtubi records the reading too, after his own, as free time for one's needs. On this side the day is long because there is room in it.",
            "bn": "অন্য পক্ষ শব্দটিতে শোনেন অবসর। তাবারী কথাটির অর্থ করেন ফারাগান তাওয়ীলা, লম্বা অবসর, আর সনদসহ কাতাদার হুবহু একই কথা আনেন। ইবন কাসীর একই ব্যাখ্যা উল্লেখ করেন আবুল আলিয়া, মুজাহিদ, দাহহাক, হাসান, রবী ইবন আনাস আর সুফিয়ান সাওরী থেকেও। মুজাহিদের কাছ থেকে তাবারী আনেন আলাদা এক শব্দ, মাতাআন তাওয়ীলা, দীর্ঘ উপভোগ। কুরতুবীও নিজের ব্যাখ্যার পরে মতটি লিখে রাখেন: প্রয়োজন মেটানোর জন্য অবসর। এঁদের কাছে দিন দীর্ঘ, কারণ দিনে জায়গা আছে।"
          },
          {
            "en": "The two are not as far apart as they first sound. At-Tabari's free time is a time in which you have room and turn about, tataqallabu fihi, so the movement is still there. Qatadah, in a second wording that Ibn Kathir keeps, joins three things: free time, something sought, and a going about. A swimmer can be pictured either way, straining or gliding. Al-Qurtubi and at-Tabari each lead with a reading of their own, and this article does not choose between them.",
            "bn": "প্রথমে যতটা মনে হয়, দুই ব্যাখ্যার দূরত্ব আসলে ততটা নয়। তাবারীর অবসর এমন সময়, যেখানে জায়গা আছে, আবার চলাফেরাও আছে: তাতাকাল্লাবু ফীহি। নড়াচড়াটা তাই থেকেই যায়। ইবন কাসীর কাতাদার আরেকটি বাক্য ধরে রেখেছেন, তাতে তিনটি জিনিস একসঙ্গে: অবসর, কোনো কিছুর খোঁজ, আর ঘোরাফেরা। সাঁতারুকে দুভাবেই ভাবা যায়, প্রাণপণে হাত চালাচ্ছে, কিংবা অনায়াসে ভেসে চলেছে। কুরতুবী আর তাবারী দুজনেই নিজের ব্যাখ্যাটি আগে রাখেন। এ লেখা দুটোর মধ্যে কোনোটি বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Needs and Your People's",
          "bn": "নিজের কাজ, আপনজনের কাজ"
        },
        "p": [
          {
            "en": "At-Tabari returns to the verse at the end of his comment and says what it means in his own words: in the day you have sa'ah, room, for meeting your needs and your people's. The last word is easy to pass over. The open hours are not described as belonging to one man alone; his people have a claim on them too. Ibn Zayd, whom at-Tabari quotes, keeps his gloss shorter: for your needs, so free the night for your religion.",
            "bn": "আলোচনার শেষে তাবারী আবার আয়াতে ফেরেন এবং নিজের ভাষায় অর্থটা বলেন: দিনে তোমার জন্য আছে সাআহ, অর্থাৎ প্রশস্ততা, যাতে তুমি তোমার নিজের আর তোমার কওমের প্রয়োজন মেটাতে পারো। শেষ শব্দটা সহজেই চোখ এড়িয়ে যায়। দিনের এই খোলা সময় একা একজনের বলে বলা হয়নি, এতে তাঁর কওমেরও হক আছে। তাবারী ইবন যায়দের যে কথা আনেন, সেটা আরও ছোট: দিন তোমার প্রয়োজনের জন্য, তাই রাতটা খালি রাখো তোমার দ্বীনের জন্য।"
          },
          {
            "en": "Ma'arif al-Qur'an fills in what such a day looked like. It reads sabh as a long chain of engagements, duties to be carried out with alacrity, and it names them: educating the people, preaching to them, reforming humanity, household chores, social responsibilities, and moving about to many other tasks. Al-Muyassar, as seen above, names the affairs of the message. Read with either, the long day of the Prophet ﷺ is a day of service, and the work of the home stands in the same list as the teaching.",
            "bn": "সেই দিনটা কেমন ছিল, মাআরিফুল কুরআন তার ছবি আঁকে। সাবহ বলতে সে বোঝে একের পর এক লম্বা ব্যস্ততা, যেসব দায়িত্ব উদ্যমের সঙ্গে সারতে হয়। নামও ধরে ধরে বলে: মানুষকে শেখানো, দাওয়াত দেওয়া, মানুষকে সংশোধন করা, ঘরের কাজ, সামাজিক দায়দায়িত্ব, আরও নানা কাজে ছোটা। মুয়াসসার, উপরে যেমন দেখা গেল, বলে রিসালাতের কাজের কথা। যেটাই ধরুন, নবী ﷺ-এর দীর্ঘ দিন ছিল মানুষের সেবার দিন। আর ঘরের কাজ সেখানে দ্বীন শেখানোর সঙ্গে একই তালিকায়।"
          },
          {
            "en": "As-Sa'di's word for part of it is ma'ash, livelihood, so earning a living has its place in the verse as well, and it is named without blame. The day as a time for seeking Allah's bounty is the subject of 25:47 and 28:73, and the end of this same surah, 73:20, counts those who travel the land in search of that bounty among the people for whom the night prayer was lightened. Those verses have their own articles.",
            "bn": "সা'দী এর একটা অংশের নাম দেন মাআশ, রুজি। রোজগারের জায়গাও তাই এ আয়াতে আছে, আর তার উল্লেখে কোনো নিন্দা নেই। দিন যে আল্লাহর অনুগ্রহ খোঁজার সময়, ২৫:৪৭ আর ২৮:৭৩ আয়াতের বিষয়ই তা। এই সূরার শেষ আয়াত ৭৩:২০ আবার সেই অনুগ্রহের খোঁজে যারা জমিনে সফর করে, তাদের রাখে ওই মানুষদের মধ্যে, যাদের জন্য রাতের নামাজ হালকা করা হয়েছে। এসব আয়াতের আলাদা লেখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sleep That Serves the Night",
          "bn": "যে ঘুম রাতের সহায়"
        },
        "p": [
          {
            "en": "A further reading narrows the free time to rest. At-Tabari carries Ibn 'Abbas's gloss, long free time, with the note ya'ni an-nawm, meaning sleep. Ibn Kathir gives free time and sleep from Ibn 'Abbas, 'Ikrimah and 'Ata'. Al-Qurtubi reports it from Ibn 'Abbas and 'Ata' in a fuller form: long free time for your sleep and your rest, so make the rising of the night for your worship. He also records a view that sabh here is simply sleep, since tasabbuh is stretching out, a point he credits to al-Khalil.",
            "bn": "আরেক ব্যাখ্যা অবসরকে নিয়ে আসে বিশ্রামের দিকে। তাবারী ইবন আব্বাস (রাঃ)-এর কথা আনেন, লম্বা অবসর, আর সঙ্গে ছোট্ট টীকা: ইয়ানি আন-নাওম, মানে ঘুম। ইবন কাসীর অবসর আর ঘুম, এ অর্থ দেন ইবন আব্বাস, ইকরিমা ও আতার নামে। কুরতুবীর কাছে ইবন আব্বাস ও আতার কথাটি আরও পূর্ণ: তোমার ঘুম আর আরামের জন্য লম্বা অবসর আছে, তাই রাতের জাগরণকে রাখো তোমার ইবাদতের জন্য। তিনি আরেকটি মতও লেখেন, এখানে সাবহ মানে সোজা ঘুম, কারণ তাসাব্বুহ মানে গা এলিয়ে দেওয়া। কথাটি তিনি খলীলের বলে উল্লেখ করেন।"
          },
          {
            "en": "Al-Baghawi, under it is said, sets sleep and errands side by side: free time and ample room for your sleep and for dealing with your needs, so pray in part of the night. As this article understands it, the verse heard this way is gentle with the body. The command to stand in the night does not leave a person without rest; it shows where some of that rest can be found. Ma'arif al-Qur'an says something close to this: a person should sleep according to his need and perform his night prayer as well.",
            "bn": "বাগাভী 'বলা হয়' কথাটি দিয়ে ঘুম আর কাজকে পাশাপাশি রাখেন: তোমার ঘুমের জন্য আর প্রয়োজন মেটানোর জন্য অবসর আর প্রশস্ততা আছে, তাই রাতের কিছু অংশে নামাজ পড়ো। এ লেখা যেভাবে বুঝেছে, তাতে আয়াতটি শরীরের প্রতি কোমল। রাতে দাঁড়ানোর হুকুম মানুষকে বিশ্রামহীন রেখে দেয় না, বরং দেখিয়ে দেয় সেই বিশ্রামের কিছুটা কোথায় মিলবে। মাআরিফুল কুরআনের কথাও এর কাছাকাছি: মানুষ নিজের প্রয়োজনমতো ঘুমাবে, আবার রাতের নামাজও পড়বে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Night Let Slip",
          "bn": "রাতে যা ছুটে গেল"
        },
        "p": [
          {
            "en": "Az-Zajjaj, quoted by al-Qurtubi, finds another use for the open hours. If something of the night escapes you, he says, then in the day you have free time for istidrak, for catching up on it. The day here is neither a rival to the night nor only a time for errands. It is a second chance at what was missed, open to someone who meant to stand and did not manage it. Of the glosses read here, his alone speaks to the morning after.",
            "bn": "দিনের এই খোলা সময়ের আরেকটা কাজ খুঁজে পান যাজ্জাজ, তাঁর কথা এনেছেন কুরতুবী। তিনি বলেন, রাতের কিছু যদি তোমার ছুটে যায়, তবে দিনে তোমার অবসর আছে ইসতিদরাকের, অর্থাৎ তা পুষিয়ে নেওয়ার। দিন এখানে রাতের প্রতিদ্বন্দ্বী নয়, শুধু কাজকর্মের সময়ও নয়। যা ছুটে গেছে তার দ্বিতীয় সুযোগ এটা। সুযোগটা তার জন্য, যে রাতে দাঁড়াতে চেয়েছিল অথচ পেরে ওঠেনি। এখানে পড়া ব্যাখ্যাগুলোর মধ্যে এটিই কথা বলে পরদিন সকালের সঙ্গে।"
          },
          {
            "en": "A narration in Sahih Muslim (746) sits well beside this: \"'A'isha reported that when the Messenger of Allah (ﷺ) missed the night prayer due to pain or any other reason, he observed twelve rak'ahs during the daytime.\" Muslim gives this short report along with the long one in which Sa'd ibn Hisham questions her about the night prayer. There she names sleep or pain as the cause, and says first that when he ﷺ prayed a prayer he liked to keep it up. Other parts of that long narration are in the articles on 73:1 to 73:6 and on 73:20.",
            "bn": "সহীহ মুসলিমের (৭৪৬) একটি বর্ণনা এর পাশে সুন্দর মানিয়ে যায়: \"আয়েশা (রাঃ) বর্ণনা করেন, ব্যথা বা অন্য কোনো কারণে আল্লাহর রাসূল ﷺ-এর রাতের নামাজ ছুটে গেলে তিনি দিনের বেলায় ১২ রাকাত পড়তেন।\" ছোট এই বর্ণনার সঙ্গে মুসলিম একটি দীর্ঘ বর্ণনাও এনেছেন, যেখানে সা'দ ইবন হিশাম তাঁকে রাতের নামাজ নিয়ে প্রশ্ন করেন। সেখানে কারণ হিসেবে এসেছে ঘুম বা ব্যথার কথা। তার আগে তিনি জানান, নবী ﷺ কোনো নামাজ পড়লে তা নিয়মিত ধরে রাখতে পছন্দ করতেন। দীর্ঘ বর্ণনাটির অন্য অংশ আছে ৭৩:১ থেকে ৭৩:৬ আর ৭৩:২০ আয়াতের লেখায়।"
          },
          {
            "en": "Setting the two together is this article's own step. Az-Zajjaj cites no hadith in the line al-Qurtubi quotes, and Ibn Kathir, who brings the long narration under this verse, uses it for the history of the night prayer and not for the making up. Yet one says that the day has room, and the other shows how the Prophet ﷺ used it. Ibn Kathir has a similar thought on 28:73, about a deed missed by night and made up by day; it is given in the article on that verse.",
            "bn": "দুটিকে পাশাপাশি রাখা এ লেখার নিজের কাজ। কুরতুবী যাজ্জাজের যে কথা এনেছেন, তাতে কোনো হাদীসের উল্লেখ নেই। ইবন কাসীর এ আয়াতের নিচে দীর্ঘ বর্ণনাটি আনেন ঠিকই, তবে আনেন রাতের নামাজের ইতিহাস বোঝাতে, পুষিয়ে নেওয়ার প্রসঙ্গে নয়। তবু একজন বলছেন দিনে জায়গা আছে, আর বর্ণনাটি দেখাচ্ছে নবী ﷺ সে জায়গা কীভাবে কাজে লাগাতেন। ২৮:৭৩ আয়াতে ইবন কাসীরের কাছাকাছি একটি কথা আছে, রাতে ছুটে যাওয়া আমল দিনে পুষিয়ে নেওয়া নিয়ে। সেটি ওই আয়াতের লেখায় পাবেন।"
          },
          {
            "en": "As-Suddi goes a step further. In Ibn Kathir's list, his gloss of the long sabh is tatawwu'an kathiran, much voluntary worship. Ibn Kathir passes it on without a comment or a reason, so nothing more is built on it here. Still, it keeps the day from being handed over entirely to errands: on this reading worship has its share of the daylight too. The next verse, 73:8, commands a remembrance tied to neither half, as its own article explains.",
            "bn": "সুদ্দী আরও এক ধাপ এগিয়ে যান। ইবন কাসীরের তালিকায় তাঁর কাছে দীর্ঘ সাবহ মানে তাতাওউআন কাসীরা, প্রচুর নফল ইবাদত। ইবন কাসীর এর সঙ্গে কোনো মন্তব্য বা কারণ জোড়েননি, তাই এ লেখাও এর উপর আর কিছু দাঁড় করাচ্ছে না। তবু এ কথা দিনটাকে পুরোপুরি কাজকর্মের হাতে ছেড়ে দেয় না। এ ব্যাখ্যায় দিনের আলোতেও ইবাদতের ভাগ আছে। পরের আয়াত ৭৩:৮ এমন এক স্মরণের হুকুম দেয়, যা রাত বা দিন কোনোটার সঙ্গেই বাঁধা নয়। সে কথা ওই আয়াতের লেখায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Different Days, the Same Night",
          "bn": "দিন নানা রকম, রাত একটাই"
        },
        "p": [
          {
            "en": "The glosses differ about the day, yet several go on to draw a conclusion, and it is the same one. Ibn Zayd: free the night for your religion. Ibn 'Abbas and 'Ata': make the rising of the night for your worship. The second view in al-Baghawi: pray in part of the night. Al-Muyassar: so free yourself at night for the worship of your Lord. Whether the day is crowded or open, the sentence about it ends, for each of them, at the night.",
            "bn": "দিন নিয়ে ব্যাখ্যাগুলো আলাদা। অথচ কয়েকটি ব্যাখ্যা সেখান থেকে একটি সিদ্ধান্তে যায়, আর সিদ্ধান্তটি একই। ইবন যায়দ বলেন, রাতটা খালি রাখো তোমার দ্বীনের জন্য। ইবন আব্বাস ও আতা বলেন, রাতের জাগরণকে রাখো তোমার ইবাদতের জন্য। বাগাভীর দ্বিতীয় মতে, রাতের কিছু অংশে নামাজ পড়ো। মুয়াসসার বলে, তাই রাতে নিজেকে অবসর করো তোমার রবের ইবাদতের জন্য। দিন কাজে ঠাসা হোক বা খোলামেলা, দিনের কথা এঁদের সবার কাছে গিয়ে থামে রাতে।"
          },
          {
            "en": "As-Sa'di explains why the night is needed. Going back and forth over needs and livelihood, he says, makes the heart occupied and keeps it from being completely free. He does not call the day's work wrong; he says what it does inside a person. Ma'arif al-Qur'an reasons the same way and counts it as the third point of wisdom in the night prayer: with such a chain of engagements it is difficult to concentrate on worship, so the night should be reserved for it.",
            "bn": "রাতটা কেন দরকার, সা'দী তা বুঝিয়ে দেন। তাঁর কথায়, প্রয়োজন আর রুজির পেছনে বারবার যাওয়া-আসা মনকে ব্যস্ত করে রাখে, পুরোপুরি খালি হতে দেয় না। দিনের কাজকে তিনি ভুল বলেন না, শুধু জানান মানুষের ভেতরে তা কী করে। মাআরিফুল কুরআনের যুক্তিও একই। রাতের নামাজের পেছনে যে হিকমতগুলো সে গোনে, এটি তার তৃতীয়: এত ব্যস্ততার ভেতরে ইবাদতে মন বসানো কঠিন, তাই রাতটা এর জন্য আলাদা রাখা চাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Lightened, Yet Still Worth Keeping",
          "bn": "হালকা হলো, তবু রাখার মতো"
        },
        "p": [
          {
            "en": "Ibn Zayd's comment comes with a note on timing. This was said, it runs, when the night prayer was an obligation; then Allah was gracious to His servants, lightened it and lifted it. The note moves from the opening of the surah to its last verse, 73:20, and then to 17:79, which speaks of the night prayer as something extra for the Prophet ﷺ. Ibn Kathir accepts this and supports it with 'A'ishah's long narration. How long the duty lasted, and whether it stayed binding on him ﷺ, is set out in the article on 73:20.",
            "bn": "ইবন যায়দের কথার সঙ্গে সময় নিয়ে একটা টীকাও আছে। তাতে বলা হয়েছে, এ কথা তখনকার, যখন রাতের নামাজ ফরজ ছিল। পরে আল্লাহ বান্দাদের উপর অনুগ্রহ করে তা হালকা করেন এবং তুলে নেন। টীকাটি সূরার শুরু থেকে যায় শেষ আয়াত ৭৩:২০-এ, তারপর ১৭:৭৯ আয়াতে, যেখানে রাতের নামাজ নবী ﷺ-এর জন্য বাড়তি আমল হিসেবে এসেছে। ইবন কাসীর এ কথা মেনে নেন এবং আয়েশা (রাঃ)-এর দীর্ঘ বর্ণনা দিয়ে একে সমর্থন করেন। ফরজটি কত দিন ছিল, আর তাঁর ﷺ উপর তা রয়ে গিয়েছিল কি না, সে আলোচনা আছে ৭৩:২০ আয়াতের লেখায়।"
          },
          {
            "en": "The duty was eased, but what the verse says of the day still holds. Most of us wake to a long sabh of our own: messages, work, children, the needs of a parent or a neighbour. Nothing here asks us to be ashamed of that. What the commentators draw from it is a part of the night kept for Allah. For someone who works through the night, or whom illness keeps in bed, this article adds only a gentle word, not a ruling: when sleep or pain took the night prayer from the Prophet ﷺ, he prayed by day, and the daylight is open to them too.",
            "bn": "ফরজের ভার হালকা হয়েছে, কিন্তু দিন নিয়ে আয়াত যা বলে তা আজও সত্যি। আমাদের বেশির ভাগের ঘুম ভাঙে নিজের এক দীর্ঘ সাবহ নিয়ে: মেসেজ, কাজ, সন্তান, মা-বাবার বা প্রতিবেশীর প্রয়োজন। এ নিয়ে লজ্জা পেতে এখানে কেউ বলছে না। তাফসীরকারেরা এখান থেকে যা তুলে আনেন তা হলো, রাতের একটা অংশ আল্লাহর জন্য রাখা। যিনি রাত জেগে কাজ করেন, কিংবা অসুস্থতায় বিছানায় পড়ে আছেন, তাঁর জন্য এ লেখা শুধু একটি কোমল কথা যোগ করছে, কোনো বিধান নয়: ঘুম বা ব্যথায় রাতের নামাজ ছুটে গেলে নবী ﷺ দিনে নামাজ পড়তেন, আর দিনের আলো এমন মানুষের জন্যও খোলা।"
          }
        ]
      }
    ]
  },
  "73:8": {
    "sections": [
      {
        "h": {
          "en": "Between Night and Day",
          "bn": "রাত আর দিনের মাঝখানে"
        },
        "p": [
          {
            "en": "The verse sits at a hinge in Surah al-Muzzammil. The surah opens with the command to stand the night in prayer and recite with tartil (73:1 to 73:4), announces the heavy word to come (73:5) and praises the hours of the night (73:6). Then 73:7 turns to the day: inna laka fi n-nahari sabhan tawila. Ibn Kathir reports Ibn 'Abbas, 'Ikrimah and 'Ata' explaining sabh as free time and sleep, and Mujahid, al-Hasan, Qatadah and others as a long stretch of free time. 'Abd ar-Rahman ibn Zayd read it as time for your own needs, so leave the night for your devotion.",
            "bn": "সূরা মুযযাম্মিলের একটা মোড়ে আয়াতটির অবস্থান। সূরার শুরুতে আদেশ এসেছে রাতে নামাযে দাঁড়ানোর আর তারতীলের সঙ্গে কুরআন পড়ার (৭৩:১ থেকে ৭৩:৪)। তারপর আসন্ন ভারী বাণীর ঘোষণা (৭৩:৫), এরপর রাতের প্রহরের প্রশংসা (৭৩:৬)। ৭৩:৭ আয়াতে কথা ঘুরে যায় দিনের দিকে: ইন্না লাকা ফিন নাহারি সাবহান তাওয়ীলা। ইবন কাসীর জানান, ইবন আব্বাস (রাঃ), ইকরিমা ও আতা সাবহ বলতে বুঝিয়েছেন অবসর আর ঘুম। মুজাহিদ, হাসান, কাতাদা প্রমুখের মতে এর অর্থ লম্বা অবসর। আবদুর রহমান ইবন যায়দ বলেন, দিন তোমার নিজের প্রয়োজনের জন্য, তাই রাতটা রাখো ইবাদতের জন্য।"
          },
          {
            "en": "Then comes 73:8: wa-dhkuri sma rabbika wa tabattal ilayhi tabtila, and remember the name of your Lord and devote yourself to Him wholly. Ma'arif al-Qur'an notes that the sentence is joined in grammar to the command of 73:2 to stand the night, while 73:7 had turned the Prophet's ﷺ attention to the day. This verse, it says, enjoins something bound to neither half: remembrance, which can be kept at any hour and in any state. The night has its prayer and the day its work, and this command runs through both.",
            "bn": "এরপর ৭৩:৮: ওয়াযকুরিসমা রব্বিকা ওয়া তাবাত্তাল ইলাইহি তাবতীলা। তোমার রবের নাম স্মরণ করো আর সব ছেড়ে পুরোপুরি তাঁর হয়ে যাও। মাআরিফুল কুরআন বলে, ব্যাকরণের দিক থেকে বাক্যটি জোড়া লেগেছে ৭৩:২ আয়াতের রাত জাগার আদেশের সঙ্গে। মাঝখানে ৭৩:৭ নবী ﷺ-এর মনোযোগ টেনেছিল দিনের দিকে। আর এ আয়াত এমন এক আমলের কথা বলে যা রাত বা দিন কোনোটার সঙ্গেই বাঁধা নয়। সেটা জিকির, যে কোনো প্রহরে, যে কোনো অবস্থায় করা যায়। রাতের আছে নামায, দিনের আছে কাজ, আর এ আদেশ চলে দুটোর ভেতর দিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling on Him by the Name",
          "bn": "নাম ধরে তাঁকে ডাকা"
        },
        "p": [
          {
            "en": "Why remember the name, and not simply remember? At-Tabari answers in two words: fa-d'uhu bihi, so call upon Him by it. The Muyassar says the same to the Prophet ﷺ: remember the name of your Lord and call upon Him by it. Al-Baghawi glosses the remembrance as bi-t-tawhid wa-t-ta'zim, by affirming His oneness and magnifying Him. As-Sa'di keeps the command at its widest: it takes in every kind of dhikr. Ibn Kathir hears in it a call to abundance: akthir min dhikrihi, remember Him much.",
            "bn": "শুধু স্মরণ নয়, নামের স্মরণ কেন? তাবারী উত্তর দেন দুই শব্দে: ফাদউহু বিহি, সেই নাম ধরে তাঁকে ডাকো। মুয়াসসারও নবী ﷺ-কে একই কথা বলে: রবের নাম স্মরণ করো, সেই নামে তাঁকে ডাকো। বাগাভীর ব্যাখ্যায় এ স্মরণ হবে তাওহীদ আর তা'যীমের সঙ্গে, অর্থাৎ তাঁর একত্ব মেনে নিয়ে আর তাঁর বড়ত্ব ঘোষণা করে। সা'দী আদেশটিকে রাখেন সবচেয়ে প্রশস্ত অর্থে: সব রকমের জিকির এর ভেতরে পড়ে। ইবন কাসীর এতে শোনেন বেশি বেশি করার ডাক: আকসির মিন যিকরিহি, তাঁকে বেশি করে স্মরণ করো।"
          },
          {
            "en": "Al-Qurtubi gathers more readings than anyone. His first: call on Him by His most beautiful names, so that alongside your prayer you gain a praiseworthy end. Others he introduces with 'it is said': aim with your deeds at the face of your Lord; or remember His name in His promise and His threat, so that you hold to His obedience and turn from disobeying Him. Sahl ties it to the prayer itself: recite bismillah ar-rahman ar-rahim at its opening, and the blessing of that recitation will carry you to your Lord and cut you off from all besides Him.",
            "bn": "সবচেয়ে বেশি ব্যাখ্যা জড়ো করেছেন কুরতুবী। তাঁর প্রথম কথা: তাঁর সুন্দরতম নামগুলো ধরে তাঁকে ডাকো, যাতে নামাযের সঙ্গে সঙ্গে প্রশংসনীয় পরিণামও তোমার হাতে আসে। এরপর 'বলা হয়' দিয়ে আনেন আরও কয়েকটি মত। এক মতে, তোমার আমলের লক্ষ্য হোক রবের সন্তুষ্টি। আরেক মতে, তাঁর নাম স্মরণ করো তাঁর প্রতিশ্রুতি আর সতর্কবাণীর প্রসঙ্গে, যাতে আনুগত্যে লেগে থাকো আর নাফরমানি থেকে ফিরে আসো। সাহল কথাটা বেঁধে দেন নামাযের সঙ্গেই: নামাযের শুরুতে বিসমিল্লাহির রহমানির রহীম পড়ো। এর বরকত তোমাকে রবের কাছে পৌঁছে দেবে আর বাকি সবকিছু থেকে বিচ্ছিন্ন করবে।"
          },
          {
            "en": "Al-Kalbi reads the phrase as prayer: pray to your Lord, meaning by day. Al-Qurtubi calls this good. The surah has spoken of the night, he reasons, so it fittingly speaks of the day, its counterpart, and he recalls 25:62, where Allah made the night and the day follow each other for whoever wishes to remember. On this reading 73:8 answers 73:7 directly: the day is long and busy, and here its share of worship is named. The commentators set these glosses side by side without ranking them, and so does this article.",
            "bn": "কালবী বাক্যটিকে নামায অর্থে নেন: রবের জন্য নামায পড়ো, অর্থাৎ দিনের বেলায়। কুরতুবী এ মতকে ভালো বলেছেন। তাঁর যুক্তি, সূরা রাতের কথা বলেছে, তাই এর জোড়া দিনের কথা বলাই মানানসই। সঙ্গে তিনি স্মরণ করান ২৫:৬২ আয়াত, যেখানে আল্লাহ রাত আর দিনকে একের পর এক আসতে দিয়েছেন তার জন্য, যে স্মরণ করতে চায়। এ ব্যাখ্যায় ৭৩:৮ সরাসরি জবাব দেয় ৭৩:৭-কে। দিন লম্বা আর ব্যস্ত, আর এখানে তার ভাগের ইবাদতের কথা বলা হলো। তাফসীরকারেরা এসব ব্যাখ্যা পাশাপাশি রেখেছেন, কোনোটাকে ওপরে তোলেননি। এ লেখাও তুলছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembrance at Every Moment",
          "bn": "প্রতিটি মুহূর্তের জিকির"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an raises a question the others leave aside. It is unthinkable, it says, that the Prophet ﷺ would ever fail to remember Allah, so the command must mean keeping to remembrance without any slackness. That is possible only if remembrance is taken in its widest sense: the name recited on the tongue, remembrance in the heart, and the body kept busy with Allah's commands. It then cites a narration from 'A'ishah (RA), which Muslim includes in his Sahih (373) in these words: 'The Prophet ﷺ used to remember Allah in all his moments.'",
            "bn": "মাআরিফুল কুরআন এমন এক প্রশ্ন তোলে, যা অন্যরা তোলেনি। নবী ﷺ কখনো আল্লাহকে স্মরণ করতেন না, এ কথা কল্পনাও করা যায় না। তাহলে আদেশটির মানে দাঁড়ায় জিকিরে লেগে থাকা, তাতে কোনো ঢিলেমি না আসা। এটা তখনই সম্ভব, যখন জিকিরকে নেওয়া হয় সবচেয়ে প্রশস্ত অর্থে। জিহ্বায় নাম উচ্চারণ, অন্তরে স্মরণ, আর শরীরকে আল্লাহর হুকুম পালনে ব্যস্ত রাখা, সবই এর ভেতরে। এরপর সে আয়েশা (রাঃ)-এর একটি বর্ণনা আনে। ইমাম মুসলিম সেটি তাঁর সহীহ মুসলিমে (৩৭৩) এনেছেন এই ভাষায়: 'নবী ﷺ তাঁর সব মুহূর্তে আল্লাহকে স্মরণ করতেন।'"
          },
          {
            "en": "Ma'arif squares the report with others: the Prophet ﷺ did not make dhikr with his tongue while relieving himself, but remembrance of the heart is possible at every moment. Quoting Shaikh Thanawi, it divides that inward remembrance in two: one carried in words formed in the mind, and one made by reflecting on the attributes of Allah's perfection. It also takes the word 'name' as approving the repetition of the name Allah as dhikr, and records that some scholars call that practice an innovation, a view it rejects. The disagreement is Ma'arif's to report; this article takes no side.",
            "bn": "অন্য বর্ণনাগুলোর সঙ্গে মাআরিফ এর মিল দেখায় এভাবে: প্রাকৃতিক প্রয়োজন সারার সময় নবী ﷺ মুখে জিকির করতেন না, কিন্তু অন্তরের জিকির প্রতিটি মুহূর্তেই সম্ভব। শায়খ থানভীর বরাতে সে এই ভেতরের জিকিরকে দুই ভাগে ভাগ করে। একটি চলে মনে গড়া শব্দের মাধ্যমে, আরেকটি আল্লাহর পূর্ণতার গুণাবলি নিয়ে চিন্তা করে। 'নাম' শব্দটি থেকে মাআরিফ আরও বোঝে যে আল্লাহ, আল্লাহ বলে নাম জপ করাও জিকির। সে জানায়, কিছু আলেম এ চর্চাকে বিদআত বলেন, আর সে মতটি সে মানে না। মতভেদটি মাআরিফের বর্ণনা। এ লেখা কোনো পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for Severing",
          "bn": "কেটে আলাদা করার শব্দ"
        },
        "p": [
          {
            "en": "The second command turns on the root b-t-l. Al-Qurtubi defines it: battaltu sh-shay', I cut the thing. Hence the Arabs call a final divorce batta batla, and a charity batta batla, meaning it is separated from its owner, his ownership of it cut away entirely. Al-Baghawi gives the same charity example: a sadaqah that is batta is cut off from its owner, who has no further claim on it. He calls the sense of cutting oneself off to Allah in worship the root of the whole matter.",
            "bn": "দ্বিতীয় আদেশটি দাঁড়িয়ে আছে ব-ত-ল ধাতুর ওপর। কুরতুবী এর সংজ্ঞা দেন: বাত্তালতুশ শাই, আমি জিনিসটা কেটে ফেললাম। এ থেকেই আরবরা চূড়ান্ত তালাককে বলে বাত্তা বাতলা। এমন সদকাকেও বলে বাত্তা বাতলা, যা মালিকের কাছ থেকে আলাদা হয়ে গেছে, তার মালিকানা পুরোপুরি কেটে গেছে। বাগাভীও সদকার একই উদাহরণ দেন: বাত্তা সদকা মালিক থেকে বিচ্ছিন্ন, তাতে আর তার কোনো দাবি থাকে না। তাঁর মতে ইবাদতে আল্লাহর দিকে নিজেকে কেটে নেওয়াই এ বিষয়ের মূল অর্থ।"
          },
          {
            "en": "From the same root, at-Tabari and al-Qurtubi both note, Maryam, the mother of 'Isa (AS), was called al-Batul, for her cutting herself off to Allah. At-Tabari adds that a worshipper cut off from the world for Allah's worship is said to have tabattala. Al-Qurtubi notes that a monk is called mutabattil, for his withdrawal from people and his solitude in worship, and quotes a line of verse that likens a light in the evening dark to the lamp of a mutabattil monk. He reports Ibn 'Arafah's view that the original Arab sense is singling oneself out, but judges the sense of cutting the stronger.",
            "bn": "তাবারী ও কুরতুবী দুজনেই বলেন, এই ধাতু থেকেই ঈসা (আঃ)-এর মা মারইয়ামকে বলা হয় আল-বাতূল, কারণ তিনি নিজেকে আল্লাহর জন্য আলাদা করে নিয়েছিলেন। তাবারী যোগ করেন, যে আবেদ দুনিয়া আর তার উপায়-উপকরণ ছেড়ে আল্লাহর ইবাদতে নিজেকে সঁপে দেয়, তার সম্পর্কে বলা হয়: সে তাবাত্তুল করেছে। কুরতুবী জানান, পাদ্রিকে বলা হয় মুতাবাত্তিল, কারণ সে মানুষ থেকে সরে একা ইবাদত করে। সাক্ষী হিসেবে তিনি একটি কবিতার চরণ আনেন, যেখানে সন্ধ্যার অন্ধকারে এক আলোকে তুলনা করা হয়েছে মুতাবাত্তিল পাদ্রির প্রদীপের সঙ্গে। ইবন আরাফার মতে আরবদের কাছে শব্দটির মূল অর্থ একা হয়ে যাওয়া। তবে কুরতুবীর বিচারে কেটে ফেলার অর্থটিই বেশি জোরালো।"
          }
        ]
      },
      {
        "h": {
          "en": "Sincerity, Striving, Free Time",
          "bn": "ইখলাস, সাধনা, অবসর"
        },
        "p": [
          {
            "en": "What, then, is the Prophet ﷺ told to do? The largest group says: make your worship sincere. Ibn Kathir lists Ibn 'Abbas, Mujahid, Abu Salih, 'Atiyyah, ad-Dahhak and as-Suddi for akhlis lahu l-'ibadah. At-Tabari gives the chains, from Ibn 'Abbas by two routes, from Mujahid by several, from Abu Yahya al-Makki and from ad-Dahhak, each saying akhlis lahu ikhlasan, be wholly sincere to Him. In one route from Mujahid the sincerity is made specific: make your asking and your supplication His alone. Qatadah says: make worship and supplication sincere to Him.",
            "bn": "তাহলে নবী ﷺ-কে কী করতে বলা হলো? সবচেয়ে বড় দলটির জবাব: ইবাদতকে খাঁটি করো। ইবন কাসীর এ মতের ধারক হিসেবে নাম দেন ইবন আব্বাস (রাঃ), মুজাহিদ, আবু সালিহ, আতিয়্যা, দাহহাক ও সুদ্দীর: আখলিস লাহুল ইবাদাহ। তাবারী সনদগুলো দেন। ইবন আব্বাস (রাঃ) থেকে দুই সূত্রে, মুজাহিদ থেকে কয়েক সূত্রে, আবু ইয়াহইয়া মাক্কী ও দাহহাক থেকেও। সবার কথা একটাই: আখলিস লাহু ইখলাসা, পুরোপুরি তাঁর জন্য খাঁটি হও। মুজাহিদের এক সূত্রে ইখলাসটা নির্দিষ্ট করে বলা আছে: তোমার চাওয়া আর দোয়া হোক কেবল তাঁরই কাছে। কাতাদা বলেন, ইবাদত আর দোয়া তাঁর জন্য খাঁটি করো।"
          },
          {
            "en": "Others stress effort and time. Al-Hasan says: battil nafsaka wa-jtahid, devote yourself and strive. Ibn Zayd says: give your free time to His worship. In at-Tabari's report he adds, how fine a thing is devotion to Allah, and recites 94:7 and 94:8, so when you are free, labour on, and to your Lord turn in longing, explaining the first as when you are free of jihad. Ibn Kathir builds his own gloss on these verses: when your work and worldly needs are done, give yourself to His worship, so that your mind is at rest.",
            "bn": "অন্যরা জোর দেন পরিশ্রম আর সময়ের ওপর। হাসান বলেন: বাত্তিল নাফসাকা ওয়াজতাহিদ, নিজেকে সঁপে দাও আর সাধনা করো। ইবন যায়দ বলেন, অবসর সময়টা তাঁর ইবাদতে দাও। তাবারীর বর্ণনায় তিনি আরও বলেন, আল্লাহর জন্য তাবাত্তুল কতই না চমৎকার! তারপর পড়েন ৯৪:৭ ও ৯৪:৮: যখন অবসর পাও, পরিশ্রম করো, আর রবের দিকেই আগ্রহ নিয়ে মন দাও। প্রথম অংশের ব্যাখ্যা দেন এভাবে: জিহাদ থেকে অবসর পেলে। ইবন কাসীর এ আয়াত দুটির ওপর নিজের ব্যাখ্যা দাঁড় করান। কাজ আর দুনিয়ার প্রয়োজন মিটে গেলে নিজেকে তাঁর ইবাদতে লাগাও, যাতে মন নির্ভার থাকে।"
          },
          {
            "en": "Al-Baghawi adds two more. Sufyan said: tawakkal 'alayhi tawakkulan, rely on Him completely. Zayd ibn Aslam said: tabattul is rejecting the world and what is in it and seeking what is with Allah; Ma'arif al-Qur'an, citing al-Mazhari, gives the same words from Ibn Zayd. At-Tabari's own gloss joins need and worship: cut yourself off to Him for your needs and your worship, apart from all else. As-Sa'di describes the inner side: it is the heart's parting from created things and its being marked by love of Allah and of all that draws near to Him. These are emphases held by different names, and none is ranked here.",
            "bn": "বাগাভী আরও দুটি মত যোগ করেন। সুফিয়ান বলেছেন: তাওয়াক্কাল আলাইহি তাওয়াক্কুলা, পুরোপুরি তাঁর ওপর ভরসা করো। যায়দ ইবন আসলাম বলেছেন, তাবাত্তুল হলো দুনিয়া ও তার সবকিছু প্রত্যাখ্যান করা আর আল্লাহর কাছে যা আছে তা খোঁজা। মাআরিফুল কুরআন মাযহারীর বরাতে একই কথা আনে ইবন যায়দের নামে। তাবারীর নিজের ব্যাখ্যায় প্রয়োজন আর ইবাদত এক সঙ্গে এসেছে: বাকি সব ছেড়ে নিজের প্রয়োজন আর ইবাদত নিয়ে তাঁর দিকেই একাগ্র হও। সা'দী বলেন ভেতরের দিকটা: সৃষ্টি থেকে অন্তরের বিচ্ছেদ, আর আল্লাহর ভালোবাসায় এবং তাঁর নিকটে নেওয়া সবকিছুর ভালোবাসায় রঙিন হওয়া। এগুলো ভিন্ন ভিন্ন জনের ভিন্ন ভিন্ন জোর। এখানে কোনোটাকে এগিয়ে রাখা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Tabtil Where Tabattul Was Due",
          "bn": "তাবাত্তুলের জায়গায় তাবতীল"
        },
        "p": [
          {
            "en": "The verse closes on a verbal noun that does not match its verb. Al-Qurtubi puts the question a careful listener would ask: how does it say tabtilan and not tabattulan? His answer is that the meaning of tabattal is battala nafsahu, he severed himself, so the noun came according to that meaning, while also keeping faith with the rhyme that closes the surah's verses.",
            "bn": "আয়াতটি শেষ হয়েছে এমন এক ক্রিয়াবিশেষ্যে, যা তার ক্রিয়ার সঙ্গে মেলে না। মনোযোগী শ্রোতার মনে যে প্রশ্ন জাগে, কুরতুবী সেটাই তোলেন: তাবাত্তুলান না বলে তাবতীলান বলা হলো কেন? তাঁর জবাব, তাবাত্তাল শব্দের অর্থই হলো বাত্তালা নাফসাহু, সে নিজেকে কেটে আলাদা করল। তাই বিশেষ্যটি এসেছে সেই অর্থ ধরে। সঙ্গে রক্ষা হয়েছে সূরার আয়াতগুলোর শেষের ছন্দও।"
          },
          {
            "en": "Al-Baghawi explains the form the same way. Tabtil is a taf'il of the root: battaltuhu fa-tabattala, I severed it and it was severed. The meaning, he says, is battil nafsaka ilayhi, sever your own self towards Him, and that is why the verse says tabtila. On both readings the noun folds an active sense into the command: not only be devoted, but take your own self and hand it over.",
            "bn": "বাগাভীও রূপটির একই ব্যাখ্যা দেন। তাবতীল এই ধাতুর তাফঈল রূপ: বাত্তালতুহু ফাতাবাত্তালা, আমি তাকে কেটে আলাদা করলাম, ফলে সে আলাদা হলো। তাঁর মতে অর্থ হলো বাত্তিল নাফসাকা ইলাইহি, নিজেকে কেটে তাঁর দিকে নিয়ে যাও, আর এ কারণেই আয়াতে এসেছে তাবতীলা। দুজনের ব্যাখ্যাতেই বিশেষ্যটি আদেশের ভেতর একটা সক্রিয় অর্থ ঢুকিয়ে দেয়। শুধু নিবেদিত হও না, নিজের সত্তাটাকে নিজ হাতে তুলে দাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Commanded Here, Forbidden There",
          "bn": "এখানে আদেশ, সেখানে নিষেধ"
        },
        "p": [
          {
            "en": "The same word appears in a narration as something the Prophet ﷺ forbade. At-Tabari mentions the report that he forbade tabattul; Ibn Kathir, citing Ibn Jarir, defines that tabattul as cutting off to worship and abandoning marriage; al-Qurtubi, as cutting oneself off from people and congregations. None names a narrator or collection. Al-Bukhari records a report on it from Sa'd ibn Abi Waqqas (RA) in his Sahih (5073), in full: 'The Messenger of Allah ﷺ turned down tabattul for 'Uthman ibn Maz'un, and had he permitted it to him, we would have castrated ourselves.'",
            "bn": "এই শব্দটিই এক বর্ণনায় এসেছে এমন কিছু হিসেবে, যা নবী ﷺ নিষেধ করেছেন। তাবারী উল্লেখ করেন সেই বর্ণনা, তিনি তাবাত্তুল নিষেধ করেছেন। ইবন কাসীর ইবন জারীরের বরাতে ওই তাবাত্তুলের অর্থ বলেন: ইবাদতে ডুবে বিয়ে ছেড়ে দেওয়া। কুরতুবীর মতে, মানুষ আর জামাত থেকে নিজেকে বিচ্ছিন্ন করা। তিনজনের কেউ বর্ণনাকারী বা গ্রন্থের নাম বলেননি। ইমাম বুখারী তাঁর সহীহ বুখারীতে (৫০৭৩) এ বিষয়ে সা'দ ইবন আবী ওয়াক্কাস (রাঃ)-এর একটি বর্ণনা এনেছেন। পুরোটা এই: 'রাসূলুল্লাহ ﷺ উসমান ইবন মাযঊনের তাবাত্তুলের আবেদন ফিরিয়ে দিয়েছিলেন। তিনি অনুমতি দিলে আমরা নিজেদের খাসি করে ফেলতাম।'"
          },
          {
            "en": "How can the Qur'an command what the Sunnah forbids? Al-Qurtubi quotes Ibn al-'Arabi: the object of the command is not the object of the prohibition, so the two do not clash, and the Prophet ﷺ was sent to make plain what was revealed. The tabattul commanded is cutting off to Allah by sincere worship, as in 98:5: they were commanded only to worship Allah, sincere to Him in religion. The tabattul forbidden is following the Christians' path of leaving marriage and living as monks in cells. Al-Qurtubi also points back to 5:87: do not forbid the good things Allah has made lawful.",
            "bn": "কুরআন যা আদেশ করে, সুন্নাহ তা নিষেধ করে কীভাবে? কুরতুবী ইবনুল আরাবীর কথা উদ্ধৃত করেন। আদেশ যে জিনিসের, নিষেধ সে জিনিসের নয়, তাই এ দুইয়ের মধ্যে কোনো বিরোধ নেই। আর নবী ﷺ-কে পাঠানোই হয়েছে নাযিল হওয়া কথা মানুষকে খুলে বলার জন্য। যে তাবাত্তুলের আদেশ এসেছে, তা হলো খাঁটি ইবাদতের মাধ্যমে আল্লাহর দিকে একাগ্র হওয়া, যেমন ৯৮:৫ আয়াতে আছে: তাদের শুধু এ আদেশই দেওয়া হয়েছিল যে তারা দ্বীনকে তাঁর জন্য খাঁটি করে আল্লাহর ইবাদত করবে। আর নিষিদ্ধ তাবাত্তুল হলো খ্রিস্টানদের পথ ধরে বিয়ে ছেড়ে আশ্রমে সন্ন্যাসী হয়ে থাকা। কুরতুবী এখানে ৫:৮৭ আয়াতের আলোচনার দিকেও ইঙ্গিত করেন: আল্লাহ যা হালাল করেছেন, সেই পবিত্র জিনিসগুলো হারাম করো না।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the same line with another verse. The tabattul enjoined here, it says, is wholly different from the monasticism the Qur'an censures in 57:27, which they invented. Monasticism in the Shari'ah's terms means giving up lawful, pure things in the belief that this is worship, or cutting ties so that people's rights are neglected. The tabattul of this verse means that one's ties with people must never overpower one's tie with Allah, and it sits easily with trade, contracts, marriage and family. Ma'arif calls it the mark of all the prophets, which the elders also name ikhlas.",
            "bn": "মাআরিফুল কুরআন একই সীমারেখা টানে আরেকটি আয়াত দিয়ে। এখানে যে তাবাত্তুলের আদেশ, তা ৫৭:২৭ আয়াতে নিন্দিত বৈরাগ্য থেকে সম্পূর্ণ আলাদা, যে বৈরাগ্য তারা নিজেরাই উদ্ভাবন করেছিল। শরীয়তের পরিভাষায় বৈরাগ্য মানে হালাল ও পবিত্র জিনিস ছেড়ে দেওয়া এই বিশ্বাসে যে এটাই ইবাদত। কিংবা এমনভাবে সম্পর্ক ছিন্ন করা যাতে মানুষের হক নষ্ট হয়। এ আয়াতের তাবাত্তুল মানে মানুষের সঙ্গে সম্পর্ক যেন কখনো আল্লাহর সঙ্গে সম্পর্ককে ছাপিয়ে না যায়। ব্যবসা, লেনদেন, বিয়ে, পরিবার, কোনোটার সঙ্গেই এর বিরোধ নেই। মাআরিফ একে বলে সব নবীর বৈশিষ্ট্য, পূর্বসূরিরা যাকে ইখলাস নামেও ডাকেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Then Reliance Follows",
          "bn": "তারপর আসে ভরসা"
        },
        "p": [
          {
            "en": "The next verse, 73:9, completes the thought: Lord of the East and the West, there is no god but He, so take Him as Disposer of your affairs. Ibn Kathir explains that He owns and governs the affairs of east and west, and that just as you single Him out for worship, you should single Him out for reliance. He cites 11:123, so worship Him and rely on Him, and 1:5, You alone we worship and You alone we ask for help. The Muyassar ends its joint gloss of the two verses the same way: depend on Him and entrust your affairs to Him.",
            "bn": "পরের আয়াত ৭৩:৯ কথাটা পূর্ণ করে: তিনি পূর্ব ও পশ্চিমের রব, তিনি ছাড়া কোনো ইলাহ নেই, তাই তাঁকেই কার্যনির্বাহক হিসেবে গ্রহণ করো। ইবন কাসীর ব্যাখ্যা করেন, পূর্ব আর পশ্চিমের সব বিষয়ের মালিক ও পরিচালক তিনিই। ইবাদতে যেমন তাঁকে একক রাখো, ভরসাতেও তাঁকে একক রাখো। প্রমাণ হিসেবে তিনি আনেন ১১:১২৩, তাঁর ইবাদত করো আর তাঁর ওপর ভরসা রাখো, এবং ১:৫, আমরা শুধু তোমারই ইবাদত করি আর শুধু তোমারই সাহায্য চাই। মুয়াসসার দুই আয়াতের যৌথ ব্যাখ্যা শেষ করে একই কথায়: তাঁর ওপর নির্ভর করো আর নিজের সব বিষয় তাঁর হাতে সঁপে দাও।"
          },
          {
            "en": "Read together, the sources leave a shape rather than a single definition. The name is held on the tongue and in the heart; every rival claim is cut away; the worship that remains is sincere; and the next verse adds trust. The surah's last verse, 73:20, later eased the long night vigil itself. What this verse asks is not a cell or a vow, but a self that, through a crowded day, still belongs to one Lord.",
            "bn": "সব সূত্র একসঙ্গে পড়লে একটিমাত্র সংজ্ঞা নয়, একটা পূর্ণ ছবি পাওয়া যায়। নাম থাকে জিহ্বায় আর অন্তরে। প্রতিদ্বন্দ্বী সব দাবি কেটে ফেলা হয়। যে ইবাদত বাকি থাকে, তা খাঁটি। আর পরের আয়াত যোগ করে ভরসা। সূরার শেষ আয়াত ৭৩:২০ পরে রাত জাগার দীর্ঘ দায়িত্বটা হালকা করে দিয়েছে। এ আয়াত কোনো আশ্রম বা শপথ চায় না। চায় এমন এক সত্তা, যা ব্যস্ত দিনের ভেতরেও একজন রবেরই থাকে।"
          }
        ]
      }
    ]
  },
  "73:9": {
    "sections": [
      {
        "h": {
          "en": "A Description Before the Command",
          "bn": "নির্দেশের আগে পরিচয়"
        },
        "p": [
          {
            "en": "Rabbu al-mashriqi wa-l-maghribi, la ilaha illa huwa, fa-ttakhidhhu wakila: Lord of the East and the West; there is no god but He, so take Him as Disposer of your affairs. The verse is nine words in Arabic and moves in three steps: a description of the Lord, a declaration of His oneness, and a command drawn from both with the particle fa, so. The command is in the singular and addressed to the Prophet ﷺ, continuing the instructions that open the surah, which have their own articles and are not retold here.",
            "bn": "রাব্বুল মাশরিকি ওয়াল মাগরিবি, লা ইলাহা ইল্লা হুওয়া, ফাত্তাখিযহু ওয়াকীলা: তিনি পূর্ব ও পশ্চিমের রব, তিনি ছাড়া কোনো ইলাহ নেই, অতএব তাঁকেই আপনার কাজের ভারপ্রাপ্ত হিসেবে গ্রহণ করুন। আরবিতে আয়াতটি নয়টি শব্দের, আর এগোয় তিনটি ধাপে। প্রথমে রবের পরিচয়, তারপর তাঁর একত্বের ঘোষণা, শেষে ফা, অর্থাৎ অতএব, দিয়ে এ দুটো থেকে টেনে আনা নির্দেশ। নির্দেশটি একবচনে, নবী ﷺ-কে সম্বোধন করে। সূরার শুরুর নির্দেশগুলোরই এটি ধারাবাহিকতা। সেগুলোর আলাদা প্রবন্ধ আছে, এখানে আর পুনরাবৃত্তি করা হচ্ছে না।"
          },
          {
            "en": "Ma'arif al-Qur'an counts this as the fifth injunction given to the Prophet ﷺ in the surah. It reports from Imam Ya'qub Karkhi that the verses from the opening up to this verse trace the stations of the spiritual path: solitude at night for worship, preoccupation with the Qur'an, constant remembrance of Allah, severance from everything other than Allah, and total trust in Him. On that reading trust is the last of the five, and before it is commanded, Allah's attribute is stated: He is the Lord of the East and the West.",
            "bn": "মাআরিফুল কুরআনের হিসাবে এ সূরায় নবী ﷺ-কে দেওয়া নির্দেশের মধ্যে এটি পঞ্চম। ইমাম ইয়াকুব কারখী থেকে সেখানে বর্ণিত আছে, সূরার শুরু থেকে এ আয়াত পর্যন্ত আধ্যাত্মিক পথের স্তরগুলোর কথা এসেছে। রাতে নির্জনে ইবাদত, কুরআনে মগ্ন থাকা, সারাক্ষণ আল্লাহর জিকির, আল্লাহ ছাড়া সবকিছু থেকে সম্পর্ক ছিন্ন করা, আর তাঁর উপর পূর্ণ ভরসা। এ পাঠে ভরসা পাঁচ স্তরের শেষটি। আর সে নির্দেশের আগে আয়াত আল্লাহর গুণটি জানিয়ে দেয়: তিনি পূর্ব ও পশ্চিমের রব।"
          }
        ]
      },
      {
        "h": {
          "en": "Rabbu or Rabbi",
          "bn": "রাব্বু, নাকি রাব্বি"
        },
        "p": [
          {
            "en": "The first word is read two ways, and three of the commentators record it. At-Tabari says the readers of Madinah generally read rabbu, in the nominative, as the start of a new sentence, since one complete verse had ended and another begun. The readers of Kufa generally read rabbi, in the genitive, as a description, referring back to the pronoun in ilayhi, to Him, at the end of 73:8. His verdict is that both are known readings, each read by learned reciters, so whoever reads either one is correct.",
            "bn": "প্রথম শব্দটি দুইভাবে পড়া হয়, আর তিনজন তাফসীরকার তা উল্লেখ করেছেন। তাবারী বলেন, মদীনার কারীরা সাধারণত পড়েছেন রাব্বু, পেশ দিয়ে, নতুন বাক্যের শুরু হিসেবে। কারণ একটি পূর্ণ আয়াত শেষ হয়ে আরেকটি শুরু হয়েছে। কূফার কারীরা সাধারণত পড়েছেন রাব্বি, যের দিয়ে, বিশেষণ হিসেবে। তা ফিরে যায় ৭৩:৮ আয়াতের শেষে ইলাইহি, অর্থাৎ তাঁর দিকে, শব্দের সর্বনামের দিকে। তাবারীর রায়: দুটোই পরিচিত কিরাআত, প্রতিটিই বিজ্ঞ কারীরা পড়েছেন। তাই যে-কোনোটি পড়লেই পাঠক সঠিক।"
          },
          {
            "en": "Al-Qurtubi gives fuller lists. Rabbu, in the nominative, was read by the people of the two Holy Cities, Ibn Muhaysin, Mujahid, Abu 'Amr, Ibn Abi Ishaq and Hafs: a subject whose predicate is la ilaha illa huwa, or, as others say, the predicate of an understood huwa, He. The rest read rabbi, as a description of the Lord in 73:8, wa-dhkuri sma rabbika, remember the name of your Lord, Lord of the East. Al-Baghawi gives the same division: the people of the Hijaz, Abu 'Amr and Hafs read rabbu, and the others rabbi.",
            "bn": "কুরতুবী তালিকা দেন আরও বিস্তারিত। পেশ দিয়ে রাব্বু পড়েছেন দুই হারামের লোকেরা, ইবন মুহাইসিন, মুজাহিদ, আবু আমর, ইবন আবী ইসহাক ও হাফস। তাঁদের পাঠে শব্দটি উদ্দেশ্য, আর তার বিধেয় লা ইলাহা ইল্লা হুওয়া। কারও মতে এটি উহ্য হুওয়া, অর্থাৎ তিনি, শব্দের বিধেয়। বাকিরা পড়েছেন রাব্বি, ৭৩:৮ আয়াতের রবের বিশেষণ হিসেবে: ওয়াযকুরিসমা রাব্বিকা, তোমার রবের নাম স্মরণ করো, যিনি পূর্বের রব। বাগাভীও একইভাবে ভাগ করেন। হিজাযের লোকেরা, আবু আমর ও হাফস পড়েছেন রাব্বু, অন্যরা রাব্বি।"
          },
          {
            "en": "The two accounts of the genitive differ in one detail. At-Tabari attaches rabbi to the pronoun in ilayhi; al-Qurtubi and al-Baghawi attach it to rabbika, a few words earlier in that same verse, 73:8. The sense is unchanged either way: the Lord just named is the Lord of the East and the West. The Arabic text printed here reads rabbu, the reading of Hafs, and the English translation supplies the understood subject: [He is] the Lord. In the genitive reading the verse simply runs on from 73:8 without a break.",
            "bn": "যের-পাঠের দুই ব্যাখ্যায় একটা জায়গায় পার্থক্য আছে। তাবারী রাব্বি-কে যুক্ত করেন ইলাইহি-র সর্বনামের সঙ্গে। কুরতুবী ও বাগাভী যুক্ত করেন ৭৩:৮ আয়াতেরই কয়েক শব্দ আগের রাব্বিকা শব্দের সঙ্গে। অর্থ অবশ্য দুই ক্ষেত্রেই এক: এইমাত্র যে রবের নাম এল, তিনিই পূর্ব ও পশ্চিমের রব। এখানে ছাপা আরবি পাঠ রাব্বু, হাফসের কিরাআত। ইংরেজি অনুবাদ উহ্য উদ্দেশ্যটি যোগ করে নেয়: (তিনি) রব। যের-পাঠে আয়াতটি কোনো বিরতি ছাড়াই ৭৩:৮ থেকে টানা চলে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Horizons and All Between",
          "bn": "দুই দিগন্ত ও মাঝের সবকিছু"
        },
        "p": [
          {
            "en": "What does Lord of the East and the West take in? At-Tabari gives the sense as the Lord of the East and the West and whatever of the world lies between them, close to the words Musa (AS) used before Pharaoh in 26:28. Ibn Kathir, in the Arabic, explains the phrase as the Owner who disposes of affairs in the easts and the wests, moving to the plural in his gloss. The Muyassar, explaining 73:8 and 73:9 together, keeps the singular: He is the Owner of the East and the West.",
            "bn": "পূর্ব ও পশ্চিমের রব, এ কথার পরিধি কতখানি? তাবারী অর্থ করেন: পূর্ব ও পশ্চিম এবং এ দুয়ের মাঝে জগতের যা কিছু আছে, তার রব। ২৬:২৮ আয়াতে ফেরাউনের সামনে মূসা (আঃ) প্রায় এই কথাই বলেছিলেন। ইবন কাসীর আরবি তাফসীরে ব্যাখ্যা করেন, তিনিই সেই মালিক, যিনি পূর্বসমূহ ও পশ্চিমসমূহে সব বিষয় পরিচালনা করেন। লক্ষ করুন, ব্যাখ্যায় তিনি বহুবচনে চলে গেছেন। মুয়াসসার ৭৩:৮ ও ৭৩:৯ একসঙ্গে ব্যাখ্যা করে একবচনই রাখে: তিনি পূর্ব ও পশ্চিমের মালিক।"
          },
          {
            "en": "As-Sa'di reads the singular broadly. The East and the West here, he says, are a generic noun, ism jins, that takes in all the easts and all the wests. He is the Lord of them, of the lights that come to be in them, and of what in the upper and lower worlds they serve; so He is the Lord of everything, its Creator and its Disposer. The horizons, in this gloss, are not two points on a map but every place of rising and setting, the light that appears in each, and all that it serves.",
            "bn": "সা'দী একবচনটিকে পড়েন বিস্তৃত অর্থে। তাঁর কথায়, এখানে পূর্ব ও পশ্চিম ইসমে জিনস, অর্থাৎ জাতিবাচক বিশেষ্য। তা সব পূর্ব আর সব পশ্চিমকে ধারণ করে। তিনি সেগুলোর রব, সেখানে যে আলো দেখা দেয় তার রব, আর ঊর্ধ্বজগৎ ও নিম্নজগতের যা কিছুর কল্যাণ তাতে জড়িত, তারও রব। সুতরাং তিনি সবকিছুর রব, সবকিছুর স্রষ্টা ও পরিচালক। এ ব্যাখ্যায় দিগন্ত মানচিত্রের দুটি বিন্দু নয়। প্রতিটি উদয়স্থল ও অস্তস্থল, সেখানে দেখা দেওয়া আলো, আর সে আলো যা কিছুর কাজে লাগে, সবই এর ভেতরে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "One, Two, Many Horizons",
          "bn": "এক, দুই, বহু দিগন্ত"
        },
        "p": [
          {
            "en": "The Qur'an names the horizons in three numbers, and this is the article's own observation rather than a commentator's. Here, as in 26:28 and 2:115, the East and the West are singular. In 55:17 they are dual: Lord of the two risings and Lord of the two settings. In 70:40 they are plural: I swear by the Lord of the risings and the settings; 37:5 likewise speaks of the Lord of the risings. Each form stands in its own passage, and the article on 70:40 sets out how the commentators there read the plural.",
            "bn": "কুরআন দিগন্তের কথা বলে তিনটি বচনে। এটি কোনো তাফসীরকারের কথা নয়, এ প্রবন্ধের নিজের পর্যবেক্ষণ। এখানে, যেমন ২৬:২৮ ও ২:১১৫ আয়াতে, পূর্ব ও পশ্চিম একবচন। ৫৫:১৭ আয়াতে দ্বিবচন: দুই উদয়স্থলের রব, দুই অস্তস্থলের রব। ৭০:৪০ আয়াতে বহুবচন: আমি শপথ করছি উদয়স্থলসমূহ ও অস্তস্থলসমূহের রবের। ৩৭:৫ আয়াতেও আছে উদয়স্থলসমূহের রবের কথা। প্রতিটি রূপ নিজ নিজ প্রসঙ্গে এসেছে। সেখানকার তাফসীরকারেরা বহুবচনটি কীভাবে পড়েছেন, তা ৭০:৪০ আয়াতের প্রবন্ধে আছে।"
          },
          {
            "en": "Do the commentators on this verse say why al-Muzzammil uses the singular rather than the dual or the plural? Of those consulted, only as-Sa'di addresses the number at all, and what he says is that the singular is generic and covers every east and west. Ibn Kathir and al-Qurtubi gloss it with the plural without comment. None of them explains the choice of form for this surah, and this article does not invent a reason. On as-Sa'di's reading, the singular here already contains what the dual and the plural spell out elsewhere.",
            "bn": "সূরা মুযযাম্মিল দ্বিবচন বা বহুবচন না নিয়ে কেন একবচন নিল, এ আয়াতের তাফসীরকারেরা কি তা বলেন? যাঁদের তাফসীর দেখা হয়েছে, তাঁদের মধ্যে কেবল সা'দী বচনের প্রশ্নে কিছু বলেছেন। তাঁর কথা এটুকুই: একবচনটি জাতিবাচক, সব পূর্ব ও সব পশ্চিমকে ধারণ করে। ইবন কাসীর ও কুরতুবী কোনো মন্তব্য ছাড়াই বহুবচনে ব্যাখ্যা করেছেন। এ সূরায় কেন এই রূপ, তা কেউ ব্যাখ্যা করেননি, আর এ প্রবন্ধও নিজে থেকে কোনো কারণ বানাবে না। সা'দীর পাঠ অনুযায়ী, দ্বিবচন আর বহুবচন অন্যত্র যা খুলে বলে, এখানকার একবচনে তা আগেই ধরা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Trust Follows Oneness",
          "bn": "একত্বের পরেই কেন ভরসা"
        },
        "p": [
          {
            "en": "Ibn Kathir's comment on the verse, already noted in the article on 73:8, makes the link explicit: just as you have singled Him out for worship, single Him out for reliance. He cites 11:123, so worship Him and rely upon Him, and 1:5, You alone we worship and You alone we ask for help, and says that many verses carry this meaning: the command to make worship and obedience exclusively for Allah, and to reserve reliance for Him alone. Ma'arif al-Qur'an repeats the point almost word for word.",
            "bn": "এ আয়াতে ইবন কাসীরের মন্তব্য ৭৩:৮ আয়াতের প্রবন্ধে আগেই এসেছে। সংযোগটা তিনি সরাসরি বলে দেন: ইবাদতে যেমন তাঁকে একক করেছ, ভরসাতেও তাঁকে একক করো। তিনি ১১:১২৩ উদ্ধৃত করেন, অতএব তাঁর ইবাদত করো আর তাঁর উপর ভরসা রাখো। আর ১:৫, আমরা কেবল তোমারই ইবাদত করি, কেবল তোমারই সাহায্য চাই। তাঁর কথায়, এ অর্থের আয়াত অনেক। সেগুলোতে নির্দেশ আছে ইবাদত ও আনুগত্য কেবল আল্লাহর জন্য রাখার, আর ভরসা কেবল তাঁর উপর রাখার। মাআরিফুল কুরআন প্রায় হুবহু একই কথা বলে।"
          },
          {
            "en": "As-Sa'di reaches the same place through the phrase in the middle. La ilaha illa huwa, he says, means there is nothing worshipped but His exalted Face, the One who deserves to be singled out for love and reverence, for honour and veneration. Then he writes wa-li-hadha qala, and for this reason He said: so take Him as wakil. In his reading the command is not a separate instruction set beside the declaration of oneness; it is drawn out of it, which is the work the particle fa, so, does in the verse itself.",
            "bn": "সা'দী একই জায়গায় পৌঁছান আয়াতের মাঝের বাক্যটি ধরে। লা ইলাহা ইল্লা হুওয়া, তাঁর ব্যাখ্যায়, মানে তাঁর সুমহান চেহারা ছাড়া আর কোনো উপাস্য নেই। ভালোবাসা ও সম্মান, মর্যাদা ও শ্রদ্ধায় একমাত্র তিনিই একক হওয়ার যোগ্য। তারপর সা'দী লেখেন: ওয়া লিহাযা কালা, এ কারণেই তিনি বলেছেন, অতএব তাঁকে ওয়াকীল হিসেবে গ্রহণ করো। তাঁর পাঠে নির্দেশটি একত্বের ঘোষণার পাশে রাখা আলাদা কোনো হুকুম নয়, সেখান থেকেই বের হয়ে আসা। আয়াতের ফা, অর্থাৎ অতএব, শব্দটিও ঠিক এ কাজটিই করে।"
          },
          {
            "en": "At-Tabari's gloss of the middle phrase is short: no god ought to be worshipped other than Allah, who is Lord of the East and the West. Al-Qurtubi draws the connection from the opening phrase instead. Whoever knows that He is Lord of the easts and the wests, he writes, cuts himself off to Him, inqata'a, with his deeds and his hopes. The Muyassar uses the same verb for tabattul in 73:8, devotion cut off from all else. For al-Qurtubi, that devotion grows out of knowing whose the horizons are.",
            "bn": "মাঝের বাক্যটির ব্যাখ্যায় তাবারী সংক্ষিপ্ত: পূর্ব ও পশ্চিমের রব আল্লাহ ছাড়া আর কোনো ইলাহের ইবাদত করা সংগত নয়। কুরতুবী সংযোগটা টানেন আয়াতের শুরুর অংশ থেকে। তাঁর কথায়, যে জানে তিনি পূর্বসমূহ ও পশ্চিমসমূহের রব, সে নিজের আমল আর আশা নিয়ে সবকিছু ছেড়ে তাঁর দিকেই চলে যায়। এখানে তাঁর ক্রিয়াপদ ইনকাতাআ। ৭৩:৮ আয়াতের তাবাত্তুল বোঝাতে মুয়াসসারও এই ক্রিয়াই ব্যবহার করে: সবকিছু থেকে ছিন্ন হয়ে তাঁর প্রতি একাগ্র হওয়া। কুরতুবীর কাছে সেই একাগ্রতার জন্ম দিগন্তগুলো কার, তা জানা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Takes the Charge",
          "bn": "যিনি ভার নেন"
        },
        "p": [
          {
            "en": "Wakil is the word that carries the command. Ma'arif al-Qur'an notes that lexically it means a person who has been given a task to do, and that to take Allah as wakil means that all matters and affairs are entrusted to Him; technically, it says, this is called tawakkul. The commentators gloss the word with different emphases. Al-Baghawi says qayyiman bi-umurika, He who takes charge of your affairs, so entrust them to Him. As-Sa'di says a guardian, hafiz, and a disposer of all your affairs.",
            "bn": "নির্দেশের ভার বহন করছে ওয়াকীল শব্দটি। মাআরিফুল কুরআন বলে, আভিধানিক অর্থে ওয়াকীল সেই ব্যক্তি, যাকে কোনো কাজের দায়িত্ব দেওয়া হয়েছে। আল্লাহকে ওয়াকীল বানানো মানে সব বিষয় ও সব কাজ তাঁর হাতে সঁপে দেওয়া। পরিভাষায় এরই নাম তাওয়াক্কুল। তাফসীরকারেরা শব্দটির ব্যাখ্যায় ভিন্ন ভিন্ন দিকে জোর দেন। বাগাভী বলেন কাইয়িমান বিউমূরিকা, যিনি তোমার কাজগুলোর দায়িত্ব নেন, তাই সেগুলো তাঁকে সঁপে দাও। সা'দী বলেন, তোমার সব কাজের হেফাজতকারী ও পরিচালক।"
          },
          {
            "en": "At-Tabari's gloss has two parts: take Him as wakil in what He commands you, and entrust your means, asbab, to Him. Al-Qurtubi gives two glosses. The first is qa'iman bi-umurika, upholding your affairs. The second, introduced with qila, it is said, is kafilan bima wa'adaka, a guarantor of what He has promised you. The Muyassar says simply: depend on Him and entrust your affairs to Him. All of them place the affairs in His hands; they differ in whether they stress management, guardianship, or a promise kept.",
            "bn": "তাবারীর ব্যাখ্যার দুটি অংশ। তিনি তোমাকে যা নির্দেশ দেন, তাতে তাঁকে ওয়াকীল বানাও, আর তোমার আসবাব, অর্থাৎ উপায়-উপকরণ, তাঁর হাতে সঁপে দাও। কুরতুবী দুটি ব্যাখ্যা দেন। প্রথমটি কাইমান বিউমূরিকা, যিনি তোমার কাজগুলো সম্পাদন করেন। দ্বিতীয়টি তিনি আনেন কীলা, অর্থাৎ বলা হয়, দিয়ে: কাফীলান বিমা ওয়াআদাকা, তিনি তোমাকে যা প্রতিশ্রুতি দিয়েছেন, তার জামিন। মুয়াসসার সোজা বলে: তাঁর উপর নির্ভর করো, তোমার কাজগুলো তাঁকে সঁপে দাও। সবাই কাজের ভার তাঁর হাতেই রাখেন। পার্থক্য কেবল জোরের জায়গায়: পরিচালনা, হেফাজত, নাকি প্রতিশ্রুতি রক্ষা।"
          }
        ]
      },
      {
        "h": {
          "en": "Means in Hand, Outcome Left",
          "bn": "হাতে উপায়, ফল তাঁর কাছে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an gives a section to the correct concept of tawakkul. Trust in Allah, it says, does not mean avoiding the apparent means of earning a living, or giving up the normal ways of protecting oneself from affliction. The means Allah has created for a purpose are not to be abandoned. They are to be used to the full, but without blind faith in material causes; once the chosen actions are taken, the result is left with Allah, without whose will no cause brings about any effect.",
            "bn": "তাওয়াক্কুলের সঠিক ধারণা নিয়ে মাআরিফুল কুরআনে আলাদা আলোচনা আছে। সেখানে বলা হয়, আল্লাহর উপর ভরসা মানে জীবিকা উপার্জনের প্রকাশ্য উপায় এড়িয়ে চলা নয়। বিপদ থেকে বাঁচার স্বাভাবিক পথগুলো ছেড়ে দেওয়াও নয়। আল্লাহ যে উদ্দেশ্যে যে উপায় সৃষ্টি করেছেন, তা পরিত্যাগ করা চলবে না। সেগুলো পুরোপুরি কাজে লাগাতে হবে, তবে বস্তুগত কার্যকারণের উপর অন্ধ বিশ্বাস রেখে নয়। নিজের সাধ্যের কাজটুকু করার পর ফলাফল ছেড়ে দিতে হবে আল্লাহর হাতে। তাঁর ইচ্ছা ছাড়া কোনো কারণই কোনো ফল আনতে পারে না।"
          },
          {
            "en": "It cites 65:3, and whoever relies upon Allah, He is sufficient for him, and adds that the heart should not be so absorbed in the search for its needs that its attention rests wholly on causes and means. At-Tabari's phrase from the previous section fits the same pattern: the asbab, the means, are not thrown away but entrusted. For the verse's first addressee this was not abstract. The Prophet ﷺ had been commanded to rise at night and recite, and the very next verse speaks of what his opponents were saying.",
            "bn": "মাআরিফুল কুরআন উদ্ধৃত করে ৬৫:৩, যে আল্লাহর উপর ভরসা করে, তার জন্য তিনিই যথেষ্ট। সঙ্গে যোগ করে, প্রয়োজন মেটানোর খোঁজে মন যেন এতটা ডুবে না যায় যে তার সবটুকু মনোযোগ কার্যকারণ আর উপকরণেই আটকে থাকে। আগের অংশে তাবারীর যে কথা এসেছে, তাও একই ধাঁচের। আসবাব বা উপায়-উপকরণ ফেলে দেওয়া হয় না, তাঁর হাতে সঁপে দেওয়া হয়। আয়াতের প্রথম শ্রোতার কাছে এ কোনো তত্ত্বকথা ছিল না। নবী ﷺ-কে রাতে উঠে কুরআন পড়ার নির্দেশ দেওয়া হয়েছিল, আর ঠিক পরের আয়াতেই আসে বিরোধীদের কথাবার্তার প্রসঙ্গ।"
          },
          {
            "en": "On narrations: none of the commentators consulted attaches a hadith to this verse. Ma'arif al-Qur'an supports its account of tawakkul with two general narrations, one through al-Baghawi's Sharh as-Sunnah and al-Bayhaqi, the other through at-Tirmidhi, and ties neither to the verse. At-Tirmidhi himself calls the second gharib, known only by that one route, and says that one of its narrators, 'Amr ibn Waqid, is munkar al-hadith. Neither is quoted here, and the point rests on the verse and its commentators.",
            "bn": "হাদীসের প্রশ্নে: যাঁদের তাফসীর দেখা হয়েছে, তাঁদের কেউ এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেননি। মাআরিফুল কুরআন তাওয়াক্কুলের আলোচনায় দুটি সাধারণ বর্ণনা আনে। একটি বাগাভীর শারহুস সুন্নাহ ও বায়হাকীর সূত্রে, অন্যটি তিরমিযীর সূত্রে। কোনোটিকেই সে এ আয়াতের সঙ্গে যুক্ত করেনি। দ্বিতীয়টিকে তিরমিযী নিজেই গরীব বলেছেন, অর্থাৎ কেবল ওই একটি সূত্রেই জানা। তিনি এও বলেছেন, এর এক বর্ণনাকারী আমর ইবন ওয়াকিদ মুনকারুল হাদীস। তাই কোনোটিই এখানে উদ্ধৃত হলো না। বক্তব্য দাঁড়িয়ে আছে আয়াত আর তার তাফসীরের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Settled Before the Insults",
          "bn": "কটুকথার আগেই ভিত"
        },
        "p": [
          {
            "en": "The verse that follows turns from the night to the company of the day: be patient over what they say, and leave them with a gracious leaving. At-Tabari explains it as patience with what the idolaters of the Prophet's people said to him and with the harm they did, and a leaving of them for Allah's sake; he adds that it is said this was abrogated. That verse has its own place. Here it matters only for its order: trust is commanded first, and patience with the opponents comes after it.",
            "bn": "পরের আয়াত রাতের প্রসঙ্গ থেকে সরে আসে দিনের মানুষজনের দিকে: তারা যা বলে তাতে ধৈর্য ধরো, আর সৌজন্যের সঙ্গে তাদের এড়িয়ে চলো। তাবারী ব্যাখ্যা করেন, নবী ﷺ-এর কওমের মুশরিকরা তাঁকে যা বলত আর যে কষ্ট দিত, তাতে ধৈর্য ধরা, আর আল্লাহর জন্য তাদের সৌজন্যের সঙ্গে ত্যাগ করা। তিনি এও যোগ করেন, বলা হয়ে থাকে এ বিধান রহিত হয়েছে। সে আয়াতের আলোচনা তার নিজের জায়গায়। এখানে শুধু ক্রমটুকু লক্ষণীয়: আগে ভরসার নির্দেশ, তারপর বিরোধীদের ব্যাপারে ধৈর্য।"
          },
          {
            "en": "Read in that order, this verse works as a foundation. Before the Prophet ﷺ is told how to bear what is said against him, he is told whose the horizons are, that there is no god but He, and to hand his affairs to Him. The verses describe a command to him in his own setting, and the warnings to the deniers that follow license nothing against any living person or community. What they offer a later reader is the sequence itself: oneness first, then trust, then the patience that trust makes possible.",
            "bn": "এই ক্রমে পড়লে আয়াতটি একটা ভিতের কাজ করে। নিজের বিরুদ্ধে বলা কথা কীভাবে সইবেন, সে নির্দেশ আসার আগেই নবী ﷺ জেনে নেন দিগন্তগুলো কার, জেনে নেন তিনি ছাড়া কোনো ইলাহ নেই, আর নির্দেশ পান নিজের কাজের ভার তাঁকে সঁপে দিতে। আয়াতগুলো তাঁর নিজের প্রেক্ষাপটে তাঁকে দেওয়া নির্দেশের বর্ণনা। পরের আয়াতে অস্বীকারকারীদের যে সতর্কবাণী, তা আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। পরের যুগের পাঠকের জন্য এখানে আছে ক্রমটুকু: আগে একত্ব, তারপর ভরসা, তারপর সেই ধৈর্য, যা ভরসাই সম্ভব করে।"
          }
        ]
      }
    ]
  },
  "73:11": {
    "sections": [
      {
        "h": {
          "en": "Six Words After the Patience",
          "bn": "ধৈর্যের পরে ছয় শব্দ"
        },
        "p": [
          {
            "en": "Wa dharni wa l-mukadhdhibina uli n-na'mati wa mahhilhum qalila: and leave Me with the deniers, the people of ease, and give them respite a little. The verse has six Arabic words, and it follows straight on from 73:10, where the Prophet ﷺ is told to be patient over what they say and to leave them with a gracious leaving. That command has its own place. Here it works as a hinge: he has been told what to do with their words, and now he is told what to do with the men themselves.",
            "bn": "ওয়া যারনী ওয়াল মুকাযযিবীনা উলিন না'মাতি ওয়া মাহহিলহুম কালীলা: আর মিথ্যা প্রতিপন্নকারী ওই সচ্ছল লোকদের ব্যাপারটা আমার হাতে ছেড়ে দাও, আর ওদের অল্প কিছুদিন অবকাশ দাও। আরবিতে আয়াতটি মাত্র ছয়টি শব্দের। ঠিক আগের আয়াত ৭৩:১০-এ নবী ﷺ-কে বলা হয়েছে, ওরা যা বলে তাতে ধৈর্য ধরুন আর সুন্দরভাবে ওদের এড়িয়ে চলুন। সে নির্দেশের আলোচনা তার নিজের জায়গায়। এখানে সেটা দুই অংশের মাঝে যোগসূত্র। ওদের কথার সঙ্গে কী করতে হবে, তা বলা হয়ে গেছে। এবার বলা হচ্ছে খোদ মানুষগুলোর ব্যাপারে কী করতে হবে।"
          },
          {
            "en": "The six words make three moves. First a handing over: leave Me with them. Then a naming: the deniers, described first by their denial and then by their ease. Then a measure of time: respite them a little. The two verses that follow, 73:12 and 73:13, say what is with Allah for such people: shackles, a blazing fire, food that chokes and a painful punishment. This article stays with the six words and lets those verses speak in their own place.",
            "bn": "ছয়টি শব্দে তিনটি ধাপ। প্রথমে সঁপে দেওয়া: ওদের আমার হাতে ছেড়ে দাও। তারপর পরিচয়: ওরা মিথ্যা প্রতিপন্নকারী, আর ওদের দ্বিতীয় পরিচয় ওদের স্বাচ্ছন্দ্য। শেষে সময়ের মাপ: ওদের অল্প কিছুদিন অবকাশ দাও। পরের দুই আয়াত, ৭৩:১২ ও ৭৩:১৩, জানায় এমন লোকদের জন্য আল্লাহর কাছে কী আছে: শেকল, দাউ দাউ আগুন, গলায় আটকে যাওয়া খাবার আর যন্ত্রণাদায়ক শাস্তি। এ লেখা ছয়টি শব্দের কাছেই থাকবে। ওই আয়াতগুলোর কথা থাকুক তাদের নিজের জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Matter Taken Into His Hand",
          "bn": "বিষয়টা তিনি নিজের হাতে নেন"
        },
        "p": [
          {
            "en": "At-Tabari gives the plain sense: leave Me, O Muhammad, with those who belie My signs. The Muyassar says the same, addressed to the Messenger: leave Me and these deniers of My signs. Al-Qurtubi puts it another way, irda bi li-'iqabihim: be content with Me for their punishment. Al-Jalalayn gives the meaning as I will suffice you against them. Ibn Kathir, in the abridged English, calls the words a threat and a warning to the Prophet's ﷺ people, and Tanwir al-Miqbas, a commentary attributed to Ibn 'Abbas, likewise calls them a threat.",
            "bn": "তাবারী সরল অর্থটা দেন: হে মুহাম্মাদ, যারা আমার আয়াতকে মিথ্যা বলে, তাদের ব্যাপারটা আমার উপর ছেড়ে দাও। মুয়াসসারও রাসূলকে সম্বোধন করে একই কথা বলে: আমাকে আর আমার আয়াত অস্বীকারকারী এই লোকদের ছেড়ে দাও। কুরতুবী বলেন অন্যভাবে, ইরদা বী লি-ইকাবিহিম: ওদের শাস্তির জন্য আমাকেই যথেষ্ট মেনে নাও। জালালাইনের ব্যাখ্যায় অর্থ দাঁড়ায়, ওদের মোকাবিলায় আমিই তোমার জন্য যথেষ্ট। সংক্ষিপ্ত ইংরেজি ইবন কাসীর একে বলেন নবী ﷺ-এর কওমের প্রতি হুমকি ও সতর্কবাণী। ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাসও একে হুমকিই বলে।"
          },
          {
            "en": "The grammar keeps the two parties in one clause. The standard word-by-word i'rab tags the wa before al-mukadhdhibina as a conjunction, joining the deniers to the pronoun Me as objects of the one verb leave. Al-Jalalayn allows that reading or a second one, in which the deniers are an object of accompaniment: leave Me together with them. On either reading, the speaker and the deniers stand inside the sentence, and the Prophet ﷺ is asked to step out of it. He is not told to fight the matter, only to let it go to its Owner.",
            "bn": "ব্যাকরণ দুই পক্ষকে একই বাক্যে রাখে। প্রচলিত শব্দভিত্তিক ই'রাবে আল-মুকাযযিবীনার আগের ওয়াওকে ধরা হয়েছে সংযোজক অব্যয়। তাতে 'আমাকে' সর্বনাম আর মিথ্যা প্রতিপন্নকারীরা দুটোই হয় 'ছেড়ে দাও' ক্রিয়ার কর্ম। জালালাইন এ পাঠ মেনেও আরেকটি পাঠের সুযোগ রাখে, যেখানে ওয়াও সঙ্গ বোঝায়: আমাকে ওদের সঙ্গে ছেড়ে দাও। যে পাঠই নিন, বক্তা আর অস্বীকারকারীরা বাক্যের ভেতরে। নবী ﷺ-কে বলা হচ্ছে সেখান থেকে সরে দাঁড়াতে। লড়াই করে মীমাংসা করতে বলা হয়নি, বিষয়টা তার আসল মালিকের হাতে যেতে দিতে বলা হয়েছে।"
          },
          {
            "en": "The same opening returns twice nearby. In 68:44 it is fa-dharni wa man yukadhdhibu bi-hadha l-hadith, so leave Me with whoever denies this speech, and in 74:11 it is dharni wa man khalaqtu wahida, leave Me with the one I created alone. The second has its own article. Set side by side, the three verses show a pattern in the wording itself: each time the Prophet ﷺ faces denial, the verb is spoken in Allah's voice, and the one who is told to leave is the Prophet ﷺ himself.",
            "bn": "একই শুরু কাছাকাছি আরও দুবার এসেছে। ৬৮:৪৪-এ আছে ফাযারনী ওয়া মান ইউকাযযিবু বিহাযাল হাদীস: যে এই বাণীকে মিথ্যা বলে, তাকে আমার হাতে ছেড়ে দাও। আর ৭৪:১১-এ আছে যারনী ওয়া মান খালাকতু ওয়াহীদা: যাকে আমি একা সৃষ্টি করেছি, তাকে আমার হাতে ছেড়ে দাও। শেষেরটির আলাদা লেখা আছে। তিনটি আয়াত পাশাপাশি রাখলে শব্দেই একটা ধারা চোখে পড়ে। প্রতিবারই নবী ﷺ অস্বীকারের মুখোমুখি, ক্রিয়াটি উচ্চারিত আল্লাহর জবানে, আর ছেড়ে দিতে বলা হচ্ছে নবী ﷺ-কেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Respite Is Not Neglect",
          "bn": "অবকাশ মানে অবহেলা নয়"
        },
        "p": [
          {
            "en": "As-Sa'di reads dharni as leave Me and them, and adds two clauses that carry the weight of the verse: I will take vengeance on them, and if I give them respite, I do not neglect them. In his Arabic the second clause is wa in amhaltuhum fa-la uhmiluhum. The two verbs share the same three letters in a different order, m-h-l and h-m-l, so that one word for delay sits beside its near twin for neglect, and the sentence denies that the first ever turns into the second.",
            "bn": "সা'দী যারনী-র ব্যাখ্যা করেন: আমাকে আর ওদের ছেড়ে দাও। তারপর দুটি বাক্য জোড়েন, আয়াতের ভার যেন সেখানেই। আমি ওদের থেকে প্রতিশোধ নেব। আর ওদের অবকাশ দিলেও ওদের অবহেলায় ফেলে রাখি না। দ্বিতীয় বাক্যটি তাঁর আরবিতে ওয়া ইন আমহালতুহুম ফালা উহমিলুহুম। আরবি দুই ক্রিয়ায় একই তিনটি অক্ষর, শুধু ক্রম আলাদা: ম-হ-ল আর হ-ম-ল। একটার মানে সময় দেওয়া, অন্যটার মানে ফেলে রাখা। পাশাপাশি বসিয়ে বাক্যটা বলে দেয়, প্রথমটা কখনো দ্বিতীয়টায় গড়ায় না।"
          },
          {
            "en": "At-Tabari relays, through his chain from Sa'id from Qatada, a comment that makes the same point from the other side: inna lillahi fihim talibatan wa hajatan. In plain terms, Allah has a claim to exact from them and a matter still to settle with them. Qatada does not explain the delay; he says the file is open. Read with as-Sa'di, the two remarks frame the word mahhil: the respite is real, and so is the reckoning that waits at its end.",
            "bn": "তাবারী তাঁর সনদে সাঈদের সূত্রে কাতাদার একটি মন্তব্য উদ্ধৃত করেন, যা একই কথা বলে উল্টো দিক থেকে: ইন্না লিল্লাহি ফীহিম তালিবাতান ওয়া হাজাতান। সহজ কথায়, ওদের কাছে আল্লাহর পাওনা আছে, ওদের সঙ্গে তাঁর একটা হিসাব এখনো মেটানো বাকি। দেরির কারণ কাতাদা ব্যাখ্যা করেন না। তিনি শুধু জানান, খাতাটা এখনো খোলা। সা'দীর কথার পাশে রাখলে দুটি মন্তব্য মাহহিল শব্দটিকে দুই দিক থেকে ঘিরে ফেলে। অবকাশ সত্যি, আর তার শেষে অপেক্ষমাণ হিসাবও সত্যি।"
          }
        ]
      },
      {
        "h": {
          "en": "Ease Spelled With a Fatha",
          "bn": "যবরযুক্ত নূনের স্বাচ্ছন্দ্য"
        },
        "p": [
          {
            "en": "Uli n-na'ma: the people of ease. Ma'arif al-Qur'an points out that the first letter, nun, carries a fatha, and gives the word's sense as ease and plenty, an abundance of wealth and children. The Arabic commentators agree on the core. At-Tabari: ahl at-tana''um fi d-dunya, the people of luxury in this world. The Muyassar: the people of comfort and soft living in this world. Al-Qurtubi: people of wealth, indulgence and pleasure in this world. Tanwir al-Miqbas: those who have wealth and riches.",
            "bn": "উলিন না'মা: স্বাচ্ছন্দ্যের লোকেরা। মাআরিফুল কুরআন খেয়াল করিয়ে দেয়, প্রথম অক্ষর নূনে যবর। শব্দটির অর্থ সেখানে দেওয়া হয়েছে আরাম আর প্রাচুর্য, ধনসম্পদ ও সন্তানসন্ততির আধিক্য। আরবি তাফসীরগুলো মূল কথায় একমত। তাবারী বলেন: আহলুত তানাউম ফিদ দুনইয়া, দুনিয়ায় ভোগবিলাসে থাকা লোকেরা। মুয়াসসার বলে: দুনিয়ায় আরাম-আয়েশ আর বিলাসিতায় মগ্ন লোকেরা। কুরতুবী বলেন: দুনিয়ায় সম্পদ, ভোগ আর মজায় ডুবে থাকা লোকেরা। তানবীরুল মিকবাস বলে: যাদের অর্থবিত্ত আর প্রাচুর্য আছে।"
          },
          {
            "en": "As-Sa'di adds the turn that explains why ease and denial are named together. The people of na'ma, he says, are those of blessing and wealth who transgressed when Allah widened His provision for them and supplied them from His bounty, and he cites 96:6 and 96:7: no indeed, man transgresses when he sees himself as self-sufficient. Ibn Kathir explains the phrase as the rich deniers who own great wealth; his remark on what such wealth asks of its owners is taken up in the article on 73:14.",
            "bn": "স্বাচ্ছন্দ্য আর অস্বীকার কেন একসঙ্গে উল্লেখ হলো, সা'দী তার সূত্র ধরিয়ে দেন। তাঁর মতে না'মার লোকেরা হলো সেই নিয়ামত ও প্রাচুর্যের মালিকেরা, আল্লাহ যখন তাদের রিযিক প্রশস্ত করেছেন আর নিজ অনুগ্রহে তাদের ভরিয়ে দিয়েছেন, তখন তারা সীমা ছাড়িয়েছে। প্রমাণ হিসেবে তিনি আনেন ৯৬:৬ ও ৯৬:৭: কখনো না, মানুষ সীমালঙ্ঘন করে, যখন সে নিজেকে অভাবমুক্ত দেখে। ইবন কাসীর শব্দবন্ধের ব্যাখ্যা দেন বিপুল সম্পদের মালিক ধনী অস্বীকারকারীরা। এমন সম্পদ মালিকের কাছে কী দাবি করে, সে বিষয়ে তাঁর মন্তব্য ৭৩:১৪-এর লেখায় আলোচিত হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Chiefs, Feeders, or One Clan",
          "bn": "সর্দার, রসদদাতা, নাকি এক গোত্র"
        },
        "p": [
          {
            "en": "Who were these people of ease? Al-Qurtubi and al-Baghawi both open with the same answer: the verse came down about the chiefs of Quraysh who mocked, and al-Qurtubi adds the leaders of Makkah. Al-Jalalayn also names the leaders of Quraysh. Then the reports narrow. Muqatil, as al-Qurtubi gives it, said it came down about the men who fed the army on the day of Badr, and they were ten; al-Qurtubi says he named them earlier, under Surat al-Anfal. Al-Baghawi gives the same report from Muqatil ibn Hayyan, and Tanwir al-Miqbas also names those who fed the army.",
            "bn": "স্বাচ্ছন্দ্যের এই লোকেরা কারা? কুরতুবী আর বাগাভী দুজনই শুরু করেন একই জবাবে: আয়াতটি নেমেছে বিদ্রূপকারী কুরাইশ সর্দারদের ব্যাপারে। কুরতুবী সঙ্গে যোগ করেন মক্কার নেতাদের কথা। জালালাইনও কুরাইশের নেতাদের নাম নেয়। এরপর বর্ণনাগুলো পরিসর ছোট করে আনে। কুরতুবীর বর্ণনায় মুকাতিল বলেছেন, আয়াতটি নেমেছে বদরের দিন যারা বাহিনীকে খাবার জুগিয়েছিল তাদের ব্যাপারে, আর তারা ছিল দশজন। কুরতুবী জানান, সূরা আনফালে তিনি আগেই তাদের নাম উল্লেখ করেছেন। বাগাভী একই বর্ণনা আনেন মুকাতিল ইবন হাইয়ানের নামে। তানবীরুল মিকবাসও খাবার জোগানদারদের কথাই বলে।"
          },
          {
            "en": "Two more names come through al-Qurtubi. Yahya ibn Sallam said they were Banu l-Mughira, one clan. Sa'id ibn Jubayr said: I was told that they were twelve men. The commentators list these without ruling between them, and none of the reports reaches back with a chain the reader can weigh here. This article leaves them as they stand: a general reading, the chiefs who mocked, and three narrower ones, ten feeders of the army, one clan, or twelve men.",
            "bn": "কুরতুবীর মাধ্যমে আরও দুটি মত পাওয়া যায়। ইয়াহইয়া ইবন সাল্লামের মতে তারা বনূ মুগীরা, একটি গোত্র। সাঈদ ইবন জুবাইর বলেছেন: আমাকে জানানো হয়েছে, তারা ছিল ১২ জন। তাফসীরকারেরা মতগুলো উল্লেখ করেন, কিন্তু এগুলোর মধ্যে কোনো রায় দেন না। কোনো বর্ণনাই এমন সনদসহ আসেনি যা পাঠক এখানে যাচাই করে দেখতে পারেন। এ লেখাও মতগুলো যেমন আছে তেমন রাখছে। একটি সাধারণ মত: বিদ্রূপকারী সর্দারেরা। আর তিনটি সংকীর্ণ মত: বাহিনীর রসদ জোগানো দশজন, একটি গোত্র, অথবা ১২ জন লোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Little While Ends",
          "bn": "অল্প কিছুদিন মানে কতদিন"
        },
        "p": [
          {
            "en": "Mahhilhum qalila: give them respite a little. At-Tabari explains it as delay them, in the punishment I have laid out for them, a little, until the decree reaches its term. The Muyassar says the same: a short time, by holding back the punishment, until the decree reaches its term with their punishment. Ibn Kathir glosses it with one word, ruwaydan, gently, for a little while, and cites 31:24: We let them enjoy a little, then We shall drive them to a harsh punishment.",
            "bn": "মাহহিলহুম কালীলা: ওদের অল্প কিছুদিন অবকাশ দাও। তাবারীর ব্যাখ্যা: ওদের জন্য যে শাস্তি আমি প্রস্তুত রেখেছি, তা অল্প কিছুকাল পিছিয়ে রাখো, যতক্ষণ না লিখিত মেয়াদ পূর্ণ হয়। মুয়াসসারও একই কথা বলে: শাস্তি পিছিয়ে রেখে অল্প সময় দাও, যতক্ষণ না তাদের শাস্তির নির্ধারিত মেয়াদ এসে পৌঁছায়। ইবন কাসীর এক শব্দে ব্যাখ্যা করেন, রুওয়াইদান, ধীরে, কিছু সময়ের জন্য। সঙ্গে আনেন ৩১:২৪: আমি তাদের অল্প কিছুদিন ভোগ করতে দিই, তারপর তাদের ঠেলে নিয়ে যাব কঠিন শাস্তির দিকে।"
          },
          {
            "en": "Where the little while ends, the sources differ. Al-Qurtubi gives two answers: to the end of their lifespans, and, introduced with it is said, to the end of this world. Al-Jalalayn and Tanwir al-Miqbas tie it to Badr, where, al-Jalalayn says, they were killed soon afterwards, and al-Baghawi's report from Muqatil ibn Hayyan ends the same way. At-Tabari notes that it is mentioned that the time between this verse and Badr was short, and relays a report from 'A'isha (RA) on that, with a chain through Ibn Ishaq; al-Qurtubi gives it without a chain. Neither grades it, and nothing here is built on it.",
            "bn": "অল্প সময়টা কোথায় গিয়ে শেষ, তা নিয়ে সূত্রগুলো আলাদা কথা বলে। কুরতুবী দুটি জবাব দেন: তাদের আয়ুর মেয়াদ পর্যন্ত, আর 'বলা হয়' কথাটি জুড়ে, এই দুনিয়ার মেয়াদ পর্যন্ত। জালালাইন আর তানবীরুল মিকবাস একে বদরের সঙ্গে যুক্ত করে। জালালাইনের ভাষায়, এর অল্প পরেই বদরে তারা নিহত হয়। মুকাতিল ইবন হাইয়ান থেকে বাগাভীর বর্ণনাও একই কথায় শেষ হয়। তাবারী জানান, উল্লেখ আছে যে এ আয়াত নাযিল হওয়া আর বদরের মাঝের সময় ছিল সামান্য। এ বিষয়ে তিনি ইবন ইসহাকের মাধ্যমে আসা সনদে আয়েশা (রাঃ)-এর একটি বর্ণনাও আনেন। কুরতুবী সেটি আনেন সনদ ছাড়া। দুজনের কেউই বর্ণনাটির মান উল্লেখ করেননি, আর এ লেখা এর উপর কিছু দাঁড় করায় না।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a hadith of the Prophet ﷺ to it. Two things in the wording itself are worth noticing. The word qalil has already measured the night in this surah: stand the night except a little, in 73:2, and reduce from it a little, in 73:3. The same word now measures the deniers' respite. And Ibn Kathir's gloss ruwaydan is the very word of 86:17, fa-mahhili l-kafirina amhilhum ruwayda, so give the disbelievers respite, give them respite a while.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। তবে আয়াতের শব্দেই দুটি জিনিস লক্ষ করার মতো। কালীল শব্দটি এই সূরায় আগেই রাতের মাপ দিয়েছে। ৭৩:২-এ: অল্প কিছু অংশ ছাড়া রাত জেগে দাঁড়াও। ৭৩:৩-এ: অথবা তা থেকে কিছু কমাও। সেই একই শব্দ এবার মাপছে অস্বীকারকারীদের অবকাশ। আর ইবন কাসীরের ব্যাখ্যার শব্দ রুওয়াইদান হুবহু ৮৬:১৭-এর শব্দ: ফামাহহিলিল কাফিরীনা আমহিলহুম রুওয়াইদা, অতএব কাফিরদের অবকাশ দাও, ওদের কিছুকাল অবকাশ দাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Ease Joined to Denial",
          "bn": "অস্বীকারের সঙ্গে জোড়া স্বাচ্ছন্দ্য"
        },
        "p": [
          {
            "en": "Why name the deniers by their ease at all? Maududi, a later commentator, reads it historically: those who led the denial in Makkah and stirred others against the Prophet ﷺ were the well-to-do, because his message of reform struck at their interests. He points to other verses where the affluent of a town resist its warner, among them 34:34 and 43:23. In both, whenever a warner came to a town, its affluent ones answered him: in the first with outright disbelief, in the second by holding to their fathers' way.",
            "bn": "অস্বীকারকারীদের স্বাচ্ছন্দ্যের পরিচয়ে চেনানো হলো কেন? পরবর্তী যুগের তাফসীরকার মওদূদী একে ইতিহাসের দিক থেকে পড়েন। তাঁর মতে মক্কায় যারা অস্বীকারের নেতৃত্ব দিত আর অন্যদের নবী ﷺ-এর বিরুদ্ধে খেপিয়ে তুলত, তারা ছিল বিত্তশালী শ্রেণি। কারণ তাঁর সংস্কারের দাওয়াত তাদের স্বার্থে আঘাত করছিল। মওদূদী আরও কিছু আয়াতের দিকে ইঙ্গিত করেন, যেখানে জনপদের সচ্ছল লোকেরা সতর্ককারীর বিরোধিতা করে। এর মধ্যে আছে ৩৪:৩৪ ও ৪৩:২৩। দুই আয়াতেই যে জনপদে সতর্ককারী এসেছেন, সেখানকার বিত্তবানরা তাঁকে জবাব দিয়েছে। প্রথমটিতে সরাসরি অবিশ্বাসের ঘোষণায়, দ্বিতীয়টিতে বাপদাদার পথ আঁকড়ে থাকার কথায়।"
          },
          {
            "en": "Ma'arif al-Qur'an adds the balance that keeps the phrase from becoming a judgement on money. Ease and plenty, it says, often fall to believers too, but they do not intoxicate them; even in a life of comfort their hearts are never empty of the Hereafter. Only the deniers live in a luxury that forgets it. Read that way, the verse joins ease to denial. As-Sa'di's word for the fault was transgression when provision was widened, not the provision itself.",
            "bn": "শব্দবন্ধটা যেন অর্থসম্পদের বিরুদ্ধে রায় না হয়ে যায়, মাআরিফুল কুরআন সেই ভারসাম্য যোগ করে। আরাম আর প্রাচুর্য প্রায়ই মুমিনদের ভাগ্যেও জোটে, কিন্তু তা তাদের মাতাল করে না। আরামের জীবনেও তাদের অন্তর কখনো আখিরাতের চিন্তা থেকে খালি হয় না। আখিরাত ভুলে থাকা বিলাস কেবল অস্বীকারকারীদের। এভাবে পড়লে আয়াত স্বাচ্ছন্দ্যকে জুড়ে দিচ্ছে অস্বীকারের সঙ্গে। সা'দীও দোষ দেখেছেন রিযিক প্রশস্ত হওয়ার পর সীমালঙ্ঘনে, রিযিকে নয়।"
          },
          {
            "en": "So a plain limit belongs here, in both languages. The verse speaks of the deniers in Makkah who mocked the Prophet ﷺ, as the commentators name them, and it describes what the text describes about them. It licenses nothing against any living person or community. It gives no rule that the wealthy of today are deniers or that the poor are in the right, and it hands no reader the task that Allah, in these very words, keeps for Himself.",
            "bn": "তাই এখানে একটা সোজা সীমারেখা টানা দরকার, দুই ভাষাতেই। তাফসীরকারদের বর্ণনা অনুযায়ী আয়াত কথা বলছে মক্কার সেই অস্বীকারকারীদের নিয়ে, যারা নবী ﷺ-কে বিদ্রূপ করত। তাদের ব্যাপারে আয়াত যা বলে, শুধু সেটুকুই বলে। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না। আজকের ধনীরা অস্বীকারকারী আর গরিবরাই ঠিক পথে, এমন কোনো নিয়মও এখানে নেই। আর যে কাজ আল্লাহ এই শব্দগুলোতেই নিজের হাতে রেখেছেন, তার ভার কোনো পাঠকের উপর এ আয়াত দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Handed Over, Not Given Up",
          "bn": "সঁপে দেওয়া, হাল ছেড়ে দেওয়া নয়"
        },
        "p": [
          {
            "en": "Taken with 73:10, the verse gives the Prophet ﷺ a full conduct toward men who had money, standing and an audience: bear what they say, keep a gracious distance, hand the matter over, and let the time run. Two verses earlier, 73:9 told him to take his Lord as the one entrusted with his affairs. Here that trust is given a concrete object. The men who mocked him are not his to deal with; they are left with the One who said leave Me with them.",
            "bn": "৭৩:১০-এর সঙ্গে মিলিয়ে পড়লে আয়াতটি নবী ﷺ-কে এমন লোকদের সঙ্গে আচরণের পুরো রীতি দেয়, যাদের ছিল টাকা, প্রভাব আর শ্রোতা। ওদের কথা সয়ে নিন, সুন্দরভাবে দূরত্ব রাখুন, বিষয়টা সঁপে দিন, আর সময়কে বয়ে যেতে দিন। দুই আয়াত আগে ৭৩:৯ তাঁকে বলেছিল রবকেই কার্যনির্বাহক হিসেবে গ্রহণ করতে। এখানে সেই ভরসা পেল একটি নির্দিষ্ট বিষয়। যারা তাঁকে বিদ্রূপ করত, তাদের মোকাবিলার দায় তাঁর নয়। তাদের ছেড়ে রাখা হলো তাঁর কাছে, যিনি বলেছেন, ওদের আমার হাতে ছেড়ে দাও।"
          },
          {
            "en": "For a later reader the verse can be held from two sides. When someone with more power wrongs you and seems untouched by it, the verse teaches the Prophet's ﷺ way: patience, distance without bitterness, and a reckoning left with Allah, who gives respite and does not neglect. And when the ease is yours, the same word qalil applies. Every comfort is held for a little while, and as-Sa'di's warning about transgression when provision widens is a mirror before it is anyone else's charge.",
            "bn": "পরবর্তী কালের পাঠক আয়াতটিকে দুই দিক থেকে ধরতে পারেন। আপনার চেয়ে ক্ষমতাবান কেউ যখন আপনার উপর অন্যায় করে আর মনে হয় তার কিছুই হচ্ছে না, আয়াত তখন নবী ﷺ-এর পথ দেখায়। ধৈর্য, তিক্ততাহীন দূরত্ব, আর হিসাবটা আল্লাহর কাছে রেখে দেওয়া, যিনি অবকাশ দেন কিন্তু অবহেলা করেন না। আর স্বাচ্ছন্দ্য যখন আপনার ভাগে, তখন কালীল শব্দটি আপনার বেলাতেও খাটে। প্রতিটি আরাম হাতে থাকে অল্প কিছুদিনের জন্য। রিযিক প্রশস্ত হলে সীমালঙ্ঘন নিয়ে সা'দীর সতর্কবাণী অন্যের বিরুদ্ধে অভিযোগ হওয়ার আগে নিজের জন্য আয়না।"
          },
          {
            "en": "The passage does not keep the warning about other people for long. After the shackles and the fire of 73:12 and 73:13, the Day of 73:14 and the seizure of Pharaoh in 73:16, it turns in 73:17 to the hearers themselves with a question of its own, which belongs to that verse. This verse prepares the ground for it. It shows the hearers that the respite they enjoy is counted, even when it does not feel short, and that He who counts it has said He will not neglect it.",
            "bn": "সতর্কবাণী বেশিক্ষণ অন্যদের নিয়ে বলা কথা হয়ে থাকে না। ৭৩:১২ ও ৭৩:১৩-এর শেকল আর আগুন, ৭৩:১৪-এর সেই দিন, ৭৩:১৬-এ ফেরাউনকে পাকড়াও, এরপর ৭৩:১৭ সরাসরি শ্রোতাদের দিকে ফেরে নিজস্ব এক প্রশ্ন নিয়ে। সে প্রশ্নের আলোচনা সেই আয়াতের জায়গায়। এ আয়াত তার জন্য জমি তৈরি করে। শ্রোতাদের দেখিয়ে দেয়, যে অবকাশ তারা ভোগ করছে তা গোনা আছে, ছোট মনে না হলেও। আর যিনি গুনে রাখছেন, তিনি বলে দিয়েছেন, তিনি তা অবহেলায় ফেলে রাখবেন না।"
          }
        ]
      }
    ]
  },
  "73:13": {
    "sections": [
      {
        "h": {
          "en": "Two More on the List",
          "bn": "তালিকায় আরও দুটি"
        },
        "p": [
          {
            "en": "Wa-ta'aman dha ghussatin wa-'adhaban alima: and food that chokes, and a painful punishment. The verse is five words long and does not begin a sentence of its own. It continues 73:12, indeed with Us are shackles and a blazing fire, and adds two things to the two already named. The Muyassar explains the two verses as a single statement: with Us for them in the Hereafter are heavy fetters and a kindled fire by which they are burned, a loathsome food that sticks in throats and cannot be swallowed, and a painful punishment.",
            "bn": "ওয়া তা'আমান যা গুসসাতিও ওয়া 'আযাবান আলীমা: আর গলায় আটকে যাওয়া খাবার, আর যন্ত্রণাদায়ক শাস্তি। আয়াতে শব্দ মাত্র পাঁচটি, আর এখানে নতুন কোনো বাক্য শুরু হয়নি। ৭৩:১২ বলেছিল, আমার কাছে আছে শেকল আর জ্বলন্ত আগুন। সেই দুটির সঙ্গে এখানে যোগ হলো আরও দুটি। মুয়াসসার দুই আয়াতকে এক কথায় বুঝিয়েছে: আখিরাতে তাদের জন্য আমার কাছে আছে ভারী বেড়ি, জ্বলন্ত আগুন যাতে তারা পুড়বে, গলায় বিঁধে থাকা জঘন্য খাবার যা গেলা যায় না, আর কষ্টদায়ক শাস্তি।"
          },
          {
            "en": "Whom it is for was said in 73:11: the deniers, people of ease, given a little respite. When it comes is said in 73:14: the Day the earth and the mountains quake. Both questions are taken up in the reflections on those verses. Shackles and fire are expected in a threat. Food is not. It is what a host offers and what a hungry person hopes for, and here a single word, ghussa, spoils it.",
            "bn": "কাদের জন্য, তা বলা হয়েছে ৭৩:১১ আয়াতে: অস্বীকারকারী সচ্ছল লোকেরা, যাদের অল্প কিছু অবকাশ দেওয়া হয়েছে। কখন, তা বলছে ৭৩:১৪: যেদিন জমিন আর পাহাড় কেঁপে উঠবে। দুটি প্রশ্নই ওই দুই আয়াতের আলোচনায় আছে। হুমকির কথায় শেকল আর আগুন আসবে, এটা মানুষ ধরেই নেয়। খাবারের কথা কেউ ভাবে না। মেজবান মেহমানকে খাবার দেয়, ক্ষুধার্ত মানুষ খাবারের আশায় থাকে। অথচ এখানে একটিমাত্র শব্দ, গুসসা, সেই খাবারকেই বিষিয়ে তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Lodges in the Throat",
          "bn": "গলায় যা বিঁধে থাকে"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops to explain the word. Al-ghussa, he says, is al-shaja, and that is whatever lodges in the throat, a bone or anything else; its plural is ghusas. So the word is not the name of a dish. It names what has gone wrong in the throat of the person eating, the lump that will not move. The verse calls this food dha ghussa, a food that has ghussa to it, as though the choking were served along with it.",
            "bn": "কুরতুবী শব্দটির অর্থ খুলে বলেন। আল-গুসসা হলো আশ-শাজা, অর্থাৎ যা গলায় বিঁধে থাকে, হাড় হোক বা অন্য কিছু। এর বহুবচন গুসাস। তাহলে শব্দটি কোনো খাবারের নাম নয়। যে খাচ্ছে তার গলায় কী বিপদ ঘটেছে, শব্দটি সে কথাই বলে: একটা দলা আটকে আছে, নড়ছে না। আয়াত এই খাবারকে বলেছে যা গুসসা, গুসসাওয়ালা খাবার। যেন গলায় আটকে যাওয়াটাও খাবারের সঙ্গেই পাতে দেওয়া হয়েছে।"
          },
          {
            "en": "He then lists the word's relatives. Ghasas is the noun for the act, from saying to a man ghasista, you choked. Whoever chokes is ghass, or ghassan, and aghsastuhu means I made him choke. His last example leaves the table altogether: al-manzil ghass bi-l-qawm, the house is choked with people, which he explains as filled with them. The house in that saying and the throat in this verse share the picture of a space with no room left in it.",
            "bn": "এরপর তিনি শব্দটির আত্মীয়দের কথা বলেন। কাজটির নাম গাসাস, যেমন কাউকে বলা হয় গাসিসতা, তোমার গলায় আটকেছে। যার আটকায় সে গাস্স বা গাসসান। আর আগসাসতুহু মানে আমি তার গলায় আটকে দিয়েছি। শেষ উদাহরণটি খাবারের প্রসঙ্গ ছেড়ে অন্য দিকে যায়: আল-মানযিলু গাস্সুন বিল কাওম, ঘরটা লোকে ঠাসা। কুরতুবী বলেন, অর্থাৎ লোকে ভরে গেছে। ওই কথার ঘর আর এ আয়াতের গলা, দুইয়ের ছবি এক: এমন ভরাট জায়গা, যেখানে আর একটুও ফাঁক নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mouthful Stopped Halfway",
          "bn": "মাঝপথে থেমে যাওয়া লোকমা"
        },
        "p": [
          {
            "en": "On what the phrase means, the commentators speak almost with one voice. At-Tabari: a food on which its eater chokes, so that it neither goes down from his throat nor comes out of it. Al-Qurtubi: not easy to swallow, it seizes the throat, neither descending nor coming out. Al-Baghawi says nearly the same. Ibn Kathir gives it as the saying of Ibn 'Abbas (RA): it sticks in the throat, and neither enters nor comes out. A foul food that went down would at least be finished with. This one is not.",
            "bn": "কথাটির অর্থ নিয়ে তাফসীরকারেরা প্রায় একসুরে কথা বলেন। তাবারী বলেন, এমন খাবার যা খেতে গিয়ে গলায় আটকে যায়, গলা থেকে নিচেও নামে না, বাইরেও আসে না। কুরতুবী বলেন, তা সহজে গেলা যায় না, গলা চেপে ধরে, নামেও না, বেরোয়ও না। বাগাভীর কথাও প্রায় একই। ইবন কাসীর এটি এনেছেন ইবন আব্বাস (রাঃ)-এর উক্তি হিসেবে: গলায় বিঁধে থাকে, ঢোকেও না, বেরোয়ও না। জঘন্য খাবারও নেমে গেলে অন্তত ব্যাপারটা চুকে যেত। এখানে তা-ও হয় না।"
          },
          {
            "en": "The Qur'an has a companion picture for drink. In 14:17 a man gulps it and hardly swallows it, la yakadu yusighuh. Al-Qurtubi and al-Baghawi both explain the food of our verse with a word from that same family: ghayr sa'igh, not going down easily. Whether the drink of 14:17 is swallowed in the end is a point on which the commentators differ, and the reflection on that verse sets out their sides. About the food here, the commentaries read for this verse record no such difference.",
            "bn": "পানীয়ের বেলায়ও কুরআনে এমন এক ছবি আছে। ১৪:১৭ আয়াতে একজন তা ঢোক ঢোক করে খায়, অথচ গিলতে পারে না বললেই চলে: লা ইয়াকাদু ইউসীগুহ। আমাদের আয়াতের খাবার বোঝাতে কুরতুবী আর বাগাভী দুজনেই ওই একই পরিবারের শব্দ এনেছেন, গাইরু সায়িগ, যা সহজে নামে না। ১৪:১৭ আয়াতের পানীয় শেষ পর্যন্ত গেলা যায় কি না, তা নিয়ে তাফসীরকারদের মতভেদ আছে। সেই আয়াতের আলোচনায় দুই পক্ষের কথাই রয়েছে। এই খাবার নিয়ে এখানে দেখা তাফসীরগুলোতে তেমন কোনো মতভেদ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thorn or a Tree",
          "bn": "কাঁটা, নাকি গাছ"
        },
        "p": [
          {
            "en": "Which food is it? The verse does not say, and the early answers differ. At-Tabari's own paraphrase names nothing. He then brings a report from Ibn 'Abbas (RA), through 'Ikrimah: shawk, thorns, which seize the throat and neither go in nor come out. After it he brings one from Mujahid, through Ibn Abi Najih: shajarat al-zaqqum, the tree of zaqqum. He sets the two reports next to each other and does not choose between them.",
            "bn": "কোন খাবার এটি? আয়াত তা বলেনি, আর প্রথম যুগের উত্তরগুলোও এক নয়। তাবারী নিজের ব্যাখ্যায় কোনো নাম নেন না। এরপর তিনি ইকরিমার সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন: শাওক, অর্থাৎ কাঁটা, যা গলা চেপে ধরে, ঢোকেও না, বেরোয়ও না। তারপর ইবন আবী নাজীহের সূত্রে আনেন মুজাহিদের কথা: শাজারাতুয যাক্কুম, যাক্কুম গাছ। বর্ণনা দুটি তিনি পাশাপাশি রাখেন, কোনো একটিকে বেছে নেন না।"
          },
          {
            "en": "Al-Qurtubi's list is longer. Ibn 'Abbas (RA), he says, named three things, ghislin, zaqqum and dari', and is also reported to have said thorns. Al-Zajjaj said their food is dari', as in 88:6, they have no food except from dari', and that it is a thorn like the 'awsaj bush. Mujahid said it is zaqqum, as in 44:43 and 44:44: the tree of zaqqum is the food of the sinful. Al-Baghawi names two of these together, zaqqum and dari'.",
            "bn": "কুরতুবীর তালিকা আরও লম্বা। তিনি বলেন, ইবন আব্বাস (রাঃ) তিনটি জিনিসের নাম নিয়েছেন: গিসলীন, যাক্কুম আর দারী'। কাঁটার কথাটিও তাঁর থেকেই বর্ণিত। যাজ্জাজ বলেন, তাদের খাবার দারী', যেমন ৮৮:৬ আয়াতে আছে: দারী' ছাড়া তাদের কোনো খাবার নেই। তাঁর মতে তা আওসাজ ঝোপের মতো কাঁটা। মুজাহিদ বলেন যাক্কুম, যেমন ৪৪:৪৩ ও ৪৪:৪৪ আয়াতে আছে: যাক্কুম গাছ পাপীর খাবার। বাগাভী এর মধ্যে দুটি একসঙ্গে বলেন, যাক্কুম আর দারী'।"
          },
          {
            "en": "Each name has its own verse. Zaqqum is followed in the reflections on 37:62 and 44:43. Dari' was a plant the Arabs knew: at-Tabari, on 88:6, says it is called shibriq, and that the people of Hijaz call it dari' when it dries. Ghislin comes in 69:36, where at-Tabari explains it as what flows from the pus of the people of the Fire. He also records there the caution of Ibn Zayd, that no one knows what ghislin and zaqqum are.",
            "bn": "প্রতিটি নামের নিজের আয়াত আছে। যাক্কুমের কথা আছে ৩৭:৬২ ও ৪৪:৪৩ আয়াতের আলোচনায়। দারী' আরবদের চেনা গাছ। ৮৮:৬ আয়াতের ব্যাখ্যায় তাবারী বলেন, একে শিবরিক বলা হয়, আর শুকিয়ে গেলে হিজাযের লোকেরা বলে দারী'। গিসলীনের কথা আছে ৬৯:৩৬ আয়াতে। তাবারী সেখানে বলেন, জাহান্নামবাসীদের পুঁজ থেকে যা গড়িয়ে পড়ে, তা-ই গিসলীন। ইবন যায়দের একটি সতর্ক কথাও তিনি সেখানে এনেছেন: গিসলীন আর যাক্কুম আসলে কী, কেউ জানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Several Names, One Meaning",
          "bn": "নাম কয়েকটি, অর্থ একটি"
        },
        "p": [
          {
            "en": "After the names, al-Qurtubi closes the matter briefly: wa-l-ma'na wahid, and the meaning is one. Whether it is called thorn, tree or discharge, the food does the same thing to whoever eats it. That remark also shows what is particular to this verse. Other passages give the food a name. Here the name is passed over and the effect is kept: we are told what happens in the throat, not what was on the plate.",
            "bn": "নামগুলোর পর কুরতুবী ছোট্ট এক কথায় প্রসঙ্গ শেষ করেন: ওয়াল মা'না ওয়াহিদ, অর্থ একটাই। কাঁটা বলুন, গাছ বলুন আর পুঁজ বলুন, যে খাবে তার দশা একই হবে। এ আয়াতের নিজস্বতাও এই কথায় ধরা পড়ে। অন্য আয়াতগুলো খাবারটির নাম দেয়। এখানে নাম বাদ দিয়ে ফলটুকু রাখা হয়েছে। গলায় কী ঘটবে তা বলা হয়েছে, পাতে কী ছিল তা নয়।"
          },
          {
            "en": "Do the names clash? Al-Qurtubi meets that question on 88:6, since that verse allows no food except dari' and 69:36 allows none except ghislin. One way he joins them is that the Fire has levels: some there have zaqqum for food, some ghislin, some dari'. Another is that the two verses may speak of two different states. The same discussion also quotes the food of our verse, with a gloss introduced by it is said: dha shawk, having thorns.",
            "bn": "নামগুলো কি একে অন্যের বিরুদ্ধে যায়? কুরতুবী প্রশ্নটির মুখোমুখি হন ৮৮:৬ আয়াতে। কারণ সেখানে দারী' ছাড়া কোনো খাবার নেই, আর ৬৯:৩৬ আয়াতে গিসলীন ছাড়া কোনো খাবার নেই। তাঁর এক সমাধান হলো, জাহান্নামের স্তর আছে: কারও খাবার যাক্কুম, কারও গিসলীন, কারও দারী'। আরেকটি হলো, দুই আয়াত দুই আলাদা অবস্থার কথা বলতে পারে। ওই আলোচনাতেই আমাদের আয়াতের খাবারের কথাও এসেছে, সঙ্গে 'বলা হয়' বলে একটি ব্যাখ্যা: যা শাওক, কাঁটাওয়ালা।"
          },
          {
            "en": "He also relays there a thought from al-Qutabi: Allah has pointed us to what is hidden with Him by what is present with us, so the names agree in what they indicate while the realities differ. A thorn bush and a mouthful that sticks are things people already know. By that rule they make the warning understandable without being a full account of the food of the Fire.",
            "bn": "সেখানে তিনি কুতাবীর একটি কথাও এনেছেন: আমাদের সামনে যা আছে, তা দিয়েই আল্লাহ তাঁর কাছে থাকা গায়েবের জিনিস আমাদের চিনিয়েছেন। তাই নামের ইশারা মেলে, কিন্তু আসল জিনিসটা আলাদা। কাঁটাঝোপ আর গলায় আটকে যাওয়া লোকমা মানুষের চেনা জিনিস। এই নিয়মে চেনা জিনিসগুলো আনা হয়েছে, যাতে সতর্কবাণীটা বোঝা যায়। জাহান্নামের খাবার ঠিক কেমন, তার পুরো বিবরণ এগুলো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why It Will Not Pass",
          "bn": "কেন তা গলা পেরোয় না"
        },
        "p": [
          {
            "en": "As-Sa'di asks a different question: not which food this is, but why it chokes. His answer is its bitterness and repulsiveness, the loathsomeness of its taste, and its vile, stinking smell. The report about thorns places the obstacle in the food's shape. As-Sa'di places it in what the food is like to taste and to smell, before anything has reached the throat. The Muyassar's karih, loathsome, sits closer to his explanation.",
            "bn": "সা'দীর প্রশ্ন অন্য। কোন খাবার, তা নয়; কেন আটকায়, সেটাই তিনি বলেন। কারণ তা তেতো আর বীভৎস, তার স্বাদ জঘন্য, আর গন্ধ পচা ও দুর্গন্ধময়। কাঁটার বর্ণনায় বাধাটা খাবারের গড়নে। সা'দীর কথায় বাধাটা তার স্বাদে আর গন্ধে, গলায় পৌঁছানোরও আগে। মুয়াসসারের শব্দ কারীহ, অর্থাৎ জঘন্য, কাঁটার চেয়ে তাঁর ব্যাখ্যারই কাছাকাছি।"
          },
          {
            "en": "The two explanations can stand together, and none of the commentaries read here sets one against the other. On 88:6 al-Qurtubi brings them into one plant. Dari', in the account he gives from 'Ikrimah and Mujahid and ascribes to most commentators, is a thorny growth that clings to the ground, that no animal goes near, and that is the foulest and ugliest of foods. And 88:7 says what such eating achieves: it neither fattens nor avails against hunger.",
            "bn": "দুটি ব্যাখ্যা একসঙ্গে চলতে পারে, আর এখানে দেখা কোনো তাফসীর একটিকে অন্যটির বিরুদ্ধে দাঁড় করায় না। ৮৮:৬ আয়াতের আলোচনায় কুরতুবী দুটোকে একই গাছে মিলিয়ে দেন। ইকরিমা ও মুজাহিদ থেকে তিনি যে বিবরণ আনেন, আর যাকে অধিকাংশ তাফসীরকারের মত বলেন, তাতে দারী' মাটি আঁকড়ে থাকা কাঁটাগাছ। কোনো পশু তার কাছে ঘেঁষে না, আর তা সবচেয়ে নোংরা ও কুৎসিত খাবার। এমন খাবারে কী লাভ, তা বলে ৮৮:৭: শরীরও পুষ্ট হয় না, ক্ষুধাও মেটে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fourth Is Left Undescribed",
          "bn": "চতুর্থটির বর্ণনা নেই"
        },
        "p": [
          {
            "en": "Wa-'adhaban alima: and a painful punishment. Shackles, fire and food are each something definite. The fourth item is not. At-Tabari explains alim as mu'lim muji', hurting and giving pain. As-Sa'di has muji' mufzi', painful and dreadful, and the Muyassar keeps to muji'. All three explain the adjective. None of them says what the punishment consists of, and al-Baghawi and the Arabic text of Ibn Kathir quote the words and leave them without comment.",
            "bn": "ওয়া 'আযাবান আলীমা: আর যন্ত্রণাদায়ক শাস্তি। শেকল, আগুন, খাবার, এর প্রতিটিই নির্দিষ্ট জিনিস। চতুর্থটি তেমন নয়। তাবারী আলীম শব্দের অর্থ করেন মু'লিম মূজি', যা কষ্ট দেয়, ব্যথা দেয়। সা'দী বলেন মূজি' মুফযি', কষ্টকর ও ভয়াবহ। মুয়াসসার শুধু মূজি' বলে। তিনটিই বিশেষণটির অর্থ বলে। শাস্তিটি আসলে কী, তা কেউ বলে না। বাগাভী আর ইবন কাসীরের আরবি পাঠ শব্দ দুটি উদ্ধৃত করে কোনো মন্তব্য ছাড়াই ছেড়ে দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an finds the meaning in that openness. After describing particular forms of punishment, it says, the verse turns general, and this indicates many more, so terrible that a person cannot even imagine them. At that point the commentary breaks off for a short prayer, asking Allah to save us from every form of punishment. It does not fill the blank with pictures of its own.",
            "bn": "মাআরিফুল কুরআন এই খোলা রাখার মধ্যেই অর্থ খুঁজে পায়। নির্দিষ্ট কয়েকটি শাস্তির পর আয়াত সাধারণ কথায় চলে গেছে। এতে বোঝা যায়, আরও বহু ভয়ংকর শাস্তি আছে, যা মানুষ কল্পনাও করতে পারে না। ঠিক এখানে তাফসীরটি থেমে ছোট্ট এক দোয়া করে: আল্লাহ যেন আমাদের সব রকম শাস্তি থেকে বাঁচান। ফাঁকা জায়গাটা সে নিজের আঁকা ছবি দিয়ে ভরতে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Evenings Without Supper",
          "bn": "না খেয়ে তিন সন্ধ্যা"
        },
        "p": [
          {
            "en": "Al-Qurtubi tells how al-Hasan heard these words. Khulayd ibn Hassan said that he was with them in the evening, fasting, and Khulayd brought him food. Then this verse came before him, and he said: take your food away. The second and third evenings went the same way. So his son told Thabit al-Bunani, Yazid al-Dabbi and Yahya al-Bakka', and they came and kept at him until he took a drink of sawiq, a preparation of roasted grain. Ma'arif al-Qur'an, citing Ruh al-Ma'ani, tells the same story of Hasan al-Basri with small differences: his sons went for help, and he ate a little.",
            "bn": "হাসান কথাগুলো কীভাবে শুনেছিলেন, কুরতুবী তা শোনান। খুলাইদ ইবন হাসসান বলেন, এক সন্ধ্যায় তিনি তাঁদের কাছে ছিলেন, রোযা অবস্থায়। খুলাইদ তাঁর জন্য খাবার আনলেন। তখন এই আয়াত তাঁর সামনে ভেসে উঠল, আর তিনি বললেন, তোমার খাবার তুলে নাও। দ্বিতীয় ও তৃতীয় সন্ধ্যায়ও তা-ই হলো। তখন তাঁর ছেলে সাবিত আল-বুনানী, ইয়াযীদ আদ-দাব্বী আর ইয়াহইয়া আল-বাক্কাকে জানালেন। তাঁরা এসে তাঁকে বলতেই থাকলেন, শেষে তিনি এক ঢোক সাওয়ীক খেলেন, ভাজা শস্যের তৈরি খাবার। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে হাসান বসরীর এই ঘটনাই বলে, সামান্য তফাতসহ: সেখানে ছেলেরা সাহায্য চাইতে যান, আর তিনি অল্প কিছু খান।"
          },
          {
            "en": "This is a report of one man's fear, not a practice the verse asks for. No one in it treats going hungry as the aim. His family goes for help, and three visitors press him until he drinks. Neither commentary draws a rule from it. A reader can take from it how seriously he heard the words, and how kind it was of the others to come.",
            "bn": "এ একজন মানুষের ভয়ের বর্ণনা, আয়াত কাউকে এমন করতে বলেনি। ঘটনার কেউ না খেয়ে থাকাকে লক্ষ্য মনে করেননি। পরিবার সাহায্য চাইতে গেছে, তিনজন এসে তাঁকে না খাইয়ে ছাড়েননি। দুই তাফসীরের কোনোটিই এখান থেকে কোনো বিধান বের করে না। পাঠক নিতে পারেন দুটি জিনিস: কত গভীরভাবে তিনি কথাগুলো শুনেছিলেন, আর যাঁরা ছুটে এলেন তাঁদের মমতা।"
          },
          {
            "en": "Another report stands beside it. At-Tabari and al-Qurtubi relay, through Humran ibn A'yan, a narration about the Prophet ﷺ reciting these verses. Neither grades it, so it is only mentioned here and nothing is built on it. Ma'arif al-Qur'an mentions a report about an unnamed person who heard the verse. The commentaries read here attach no other narration to 73:13, and none of them gives an occasion for its revelation.",
            "bn": "এর পাশে আরেকটি বর্ণনা আছে। তাবারী ও কুরতুবী হুমরান ইবন আ'ইয়ানের সূত্রে নবী ﷺ-এর এই আয়াতগুলো তিলাওয়াত করা নিয়ে একটি বর্ণনা এনেছেন। দুজনের কেউই এর মান বলেননি। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কোনো কথা দাঁড় করানো হলো না। মাআরিফুল কুরআন আয়াতটি শুনেছিলেন এমন নাম না জানা একজনের বর্ণনার কথা বলে। এখানে দেখা তাফসীরগুলো ৭৩:১৩ আয়াতের সঙ্গে আর কোনো বর্ণনা জোড়ে না, নাযিলের কোনো উপলক্ষও বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks for an Easy Swallow",
          "bn": "সহজে নামা লোকমার শোকর"
        },
        "p": [
          {
            "en": "One narration about ordinary meals, not attached to this verse, is worth reading beside it. Abu Dawud records (3851), without a grading, from Abu Ayyub al-Ansari (RA): \"When the Messenger of Allah (ﷺ) ate or drank, he said: 'Praise be to Allah Who has given food and drink and made it easy to swallow, and provided an exit for it.'\" The Arabic for made it easy to swallow is sawwaghahu, from the family of sa'igh, the word al-Qurtubi and al-Baghawi denied to the food of this verse.",
            "bn": "সাধারণ খাওয়াদাওয়া নিয়ে একটি হাদীস আছে। এ আয়াতের সঙ্গে তা জুড়ে দেওয়া হয়নি, তবে পাশে রেখে পড়ার মতো। আবু দাউদ (৩৮৫১) কোনো মান উল্লেখ না করে আবু আইয়ুব আনসারী (রাঃ) থেকে বর্ণনা করেন: রাসূলুল্লাহ ﷺ যখন খেতেন বা পান করতেন, তখন বলতেন, \"সমস্ত প্রশংসা আল্লাহর, যিনি খাওয়ালেন ও পান করালেন, তা সহজে গেলার উপযোগী করলেন এবং তার বের হওয়ার পথ করে দিলেন।\" সহজে গেলার উপযোগী করার আরবি হলো সাওওয়াগাহু। শব্দটি সায়িগের পরিবারের, যে গুণ এ আয়াতের খাবারে নেই বলে কুরতুবী ও বাগাভী জানিয়েছেন।"
          },
          {
            "en": "No commentary read here makes this comparison; it is a reader's. The exit in the prayer need not be the same thing as coming back up from the throat, so the match is not exact. Still, the prayer gives thanks at the very point where this verse gives its warning, the moment when food either passes or does not. Most mouthfuls pass unnoticed. The Prophet ﷺ thanked Allah for them.",
            "bn": "এখানে দেখা কোনো তাফসীর এই তুলনা করেনি, এটি পাঠকের ভাবনা। দোয়ায় বের হওয়ার পথ আর গলা থেকে উঠে আসা এক জিনিস না-ও হতে পারে, তাই মিলটা হুবহু নয়। তবু আয়াত যেখানে সতর্ক করে, দোয়াটি ঠিক সেখানেই শোকর করে: সেই মুহূর্ত, যখন খাবার হয় নামে, নয় নামে না। বেশির ভাগ লোকমা কখন নেমে যায়, আমরা টেরও পাই না। নবী ﷺ এর জন্য আল্লাহর শোকর করতেন।"
          },
          {
            "en": "A plain limit belongs here too. The verse describes what the text says awaits the deniers of 73:11 on the Day named in 73:14. It licenses nothing against any living person or community, it lets no one say whose food this will be, and it does not condemn wealth or a full table as such. What it leaves the reader is close at hand: to eat with thanks, and to hear the warning while the way of 73:19 is open to whoever wills.",
            "bn": "একটি সীমাও এখানে সোজাসুজি বলা দরকার। ৭৩:১১ আয়াতের অস্বীকারকারীদের জন্য ৭৩:১৪ আয়াতের সেই দিনে কী অপেক্ষা করছে, আয়াতটি শুধু তারই বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। এ খাবার কার কপালে আছে, তা বলার অধিকারও কাউকে দেয় না। ধনসম্পদ বা ভরা দস্তরখানকেও এমনিতে দোষ দেয় না। পাঠকের জন্য যা থাকে তা হাতের কাছেই: শোকর করে খাওয়া, আর ৭৩:১৯ আয়াতের পথটি যে চায় তার জন্য খোলা থাকতেই সতর্কবাণী শোনা।"
          }
        ]
      }
    ]
  },
  "73:14": {
    "sections": [
      {
        "h": {
          "en": "A Date for the Shackles",
          "bn": "শেকলের দিনক্ষণ"
        },
        "p": [
          {
            "en": "Yawma tarjufu al-ardu wa-l-jibalu: on the Day the earth and the mountains quake. The verse opens on a word of time, and that word looks back. In 73:10 the Prophet ﷺ is told to be patient over what they say and to keep away from them graciously. In 73:11 Allah says: leave Me with the deniers, the people of ease, and give them a little respite. Then 73:12 and 73:13 list what is with Him for them: ankal, jahim, food that chokes, and a painful punishment. Our verse says when.",
            "bn": "ইয়াওমা তারজুফুল আরদু ওয়াল জিবালু: যেদিন জমিন আর পাহাড়গুলো কেঁপে উঠবে। আয়াতটি শুরু হয়েছে সময়ের একটি শব্দ দিয়ে, আর শব্দটি তাকিয়ে আছে পেছনের দিকে। ৭৩:১০ আয়াতে নবী ﷺ-কে বলা হয়েছে, তারা যা বলে তাতে ধৈর্য ধরতে আর ভদ্রভাবে তাদের থেকে সরে থাকতে। ৭৩:১১ আয়াতে আল্লাহ বলেন: অস্বীকারকারী ওই সচ্ছল লোকদের ব্যাপার আমার উপর ছেড়ে দাও, আর তাদের সামান্য অবকাশ দাও। তারপর ৭৩:১২ ও ৭৩:১৩ আয়াত গুনে দেয় তাঁর কাছে তাদের জন্য কী আছে: আনকাল, জাহীম, গলায় আটকে যাওয়া খাবার আর যন্ত্রণাদায়ক শাস্তি। আমাদের আয়াত বলে দেয়, সেটা কবে।"
          },
          {
            "en": "At-Tabari makes the link in his paraphrase. With Us, he has Allah say, are for these idolaters of Quraysh who harm you, O Muhammad, the punishments He described, on the Day the earth and the mountains quake, the Day of Resurrection. The abridged English Ibn Kathir glosses the list: the ankal are fetters, from Ibn Abbas, 'Ikrimah, Tawus and many others; jahim is a blazing fire; and the food that chokes, said Ibn Abbas, sticks in the throat, neither going down nor coming out.",
            "bn": "তাবারী তাঁর ব্যাখ্যায় সংযোগটা খুলে দেখান। তাঁর ভাষ্যে আল্লাহ যেন বলছেন: হে মুহাম্মদ, কুরাইশের যে মুশরিকরা তোমাকে কষ্ট দেয়, তাদের জন্য আমার কাছে আছে বর্ণিত সেসব শাস্তি। তা ঘটবে সেদিন, যেদিন জমিন আর পাহাড় কাঁপবে, অর্থাৎ কিয়ামতের দিন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ তালিকাটির অর্থ দেয়। আনকাল হলো বেড়ি, ইবন আব্বাস (রাঃ), ইকরিমা, তাউস ও আরও অনেকের সূত্রে। জাহীম হলো দাউ দাউ আগুন। আর গলায় আটকে যাওয়া খাবার সম্পর্কে ইবন আব্বাস (রাঃ) বলেছেন: তা গলায় আটকে থাকবে, না নামবে, না বেরিয়ে আসবে।"
          },
          {
            "en": "Ma'arif al-Qur'an, whose note covers 73:14 to 73:19 together, puts the sequence plainly: verse 14 describes that the punishment will take place on the Day when the earth and mountains shake. The mountains in this verse, then, are not a scene by themselves. They mark the hour at which the penalty promised to the deniers of 73:11 arrives.",
            "bn": "মাআরিফুল কুরআন ৭৩:১৪ থেকে ৭৩:১৯ পর্যন্ত একসাথে আলোচনা করে। সেখানে ক্রমটা সোজা কথায় বলা হয়েছে: ১৪ নম্বর আয়াত জানায়, শাস্তি ঘটবে সেদিন, যেদিন জমিন আর পাহাড় কাঁপবে। কাজেই এ আয়াতের পাহাড় আলাদা কোনো দৃশ্য নয়। ৭৩:১১ আয়াতের অস্বীকারকারীদের যে শাস্তির কথা দেওয়া হয়েছে, তা কোন মুহূর্তে আসবে, পাহাড় সেটারই চিহ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word Yawma Hangs On",
          "bn": "ইয়াওমা শব্দটি কিসের সাথে বাঁধা"
        },
        "p": [
          {
            "en": "Which word does yawma depend on? Al-Qurtubi sets out three answers. In the first, yawma is an adverb of time and the action it qualifies is understood: they will be made an example of and punished on the Day the earth quakes. In the second, a preposition has dropped out, so the sense is: this punishment is on the Day the earth and the mountains quake. In the third, the governing word is dharni in 73:11: leave Me with the deniers on the Day the earth and the mountains quake.",
            "bn": "ইয়াওমা শব্দটি কোন শব্দের উপর নির্ভর করছে? কুরতুবী তিনটি উত্তর সাজিয়ে দেন। প্রথম মতে, ইয়াওমা সময়বাচক শব্দ, আর যে কাজের সময় বোঝাচ্ছে তা উহ্য: যেদিন জমিন কাঁপবে, সেদিন তাদের দৃষ্টান্তমূলক সাজা দেওয়া হবে, শাস্তি দেওয়া হবে। দ্বিতীয় মতে, মাঝখান থেকে একটি অব্যয় বাদ পড়েছে। অর্থ দাঁড়ায়: এই শাস্তি সেই দিনে, যেদিন জমিন আর পাহাড় কাঁপবে। তৃতীয় মতে, শব্দটিকে নিয়ন্ত্রণ করছে ৭৩:১১ আয়াতের যারনী: যেদিন জমিন আর পাহাড় কাঁপবে, সেদিনের জন্য অস্বীকারকারীদের ব্যাপার আমার উপর ছেড়ে দাও।"
          },
          {
            "en": "Al-Qurtubi gives the adverbial reading in his own voice and introduces the second and third with wa-qila, and it has been said; he does not argue between them. At-Tabari's paraphrase ties the Day to the punishments of 73:12 and 73:13, which sits closest to the first two. The difference is small in sense but real in feel. On the first two readings the verse dates the punishment. On the third it is attached to the command to leave the deniers to Allah, so the handing over and the Day sit in one sentence.",
            "bn": "সময়বাচক মতটি কুরতুবী নিজের কথায় বলেন। দ্বিতীয় ও তৃতীয়টির আগে লেখেন ওয়া কীলা, অর্থাৎ বলা হয়েছে। এগুলোর মধ্যে তিনি কোনো বিতর্কে যান না। তাবারীর ব্যাখ্যা দিনটিকে বেঁধেছে ৭৩:১২ ও ৭৩:১৩ আয়াতের শাস্তির সাথে, যা প্রথম দুই মতের কাছাকাছি। অর্থে পার্থক্যটা ছোট, তবে অনুভবে স্পষ্ট। প্রথম দুই মতে আয়াতটি শাস্তির দিনক্ষণ জানায়। তৃতীয় মতে দিনটি জুড়ে আছে অস্বীকারকারীদের আল্লাহর হাতে ছেড়ে দেওয়ার নির্দেশের সাথে। ফলে ছেড়ে দেওয়া আর সেই দিন একই বাক্যে এসে বসে।"
          },
          {
            "en": "Al-Qurtubi adds a note on tense: wa-kanati al-jibalu, literally and the mountains were, means wa-takunu, and the mountains will be, a past verb used for a Day still to come. The Muyassar's paraphrase also runs in the future: the earth and the mountains will convulse and quake until the mountains become a mound of sand, flowing and scattered, after they had been hard and solid.",
            "bn": "কাল নিয়েও কুরতুবী কথা বলেন। ওয়া কানাতিল জিবালু, শব্দে শব্দে যার মানে আর পাহাড়গুলো ছিল, তার অর্থ ওয়া তাকূনু, আর পাহাড়গুলো হবে। যে দিন এখনো আসেনি, তার জন্য এসেছে অতীতকালের ক্রিয়া। মুয়াসসারের ব্যাখ্যাও ভবিষ্যৎকালে চলে: জমিন আর পাহাড় দুলবে, কাঁপবে। শেষে পাহাড় হয়ে যাবে বালুর ঢিবি, গড়িয়ে পড়া, ছড়িয়ে যাওয়া। অথচ আগে সেগুলো ছিল শক্ত আর অনড়।"
          }
        ]
      },
      {
        "h": {
          "en": "Shaken With Those Upon It",
          "bn": "উপরের মানুষসহ কম্পন"
        },
        "p": [
          {
            "en": "Tarjufu: what kind of shaking? Ibn Kathir's Arabic glosses it with a single verb, tuzalzalu, it will be quaked. Al-Baghawi doubles it: tuzalzalu wa-tataharraku, quaked and set in motion. The Muyassar has tadtaribu wa-tatazalzalu, it will convulse and quake. The verb has two subjects in the verse, the earth and the mountains, and none of these glosses separates them. The ground and the heights standing on it shake together.",
            "bn": "তারজুফু: কেমন কাঁপুনি? ইবন কাসীর আরবি তাফসীরে মাত্র একটি ক্রিয়ায় অর্থ দেন: তুযালযালু, ভূকম্পনে কাঁপানো হবে। বাগাভী দুটি ক্রিয়া জোড়েন: তুযালযালু ওয়া তাতাহাররাকু, কাঁপানো হবে আর নড়ে উঠবে। মুয়াসসারে আছে তাদতারিবু ওয়া তাতাযালযালু, দুলবে আর কাঁপবে। আয়াতে এই ক্রিয়ার কর্তা দুটি, জমিন আর পাহাড়। এসব ব্যাখ্যার কোনোটি দুটিকে আলাদা করে না। মাটি আর তার উপর দাঁড়ানো উঁচু চূড়া, দুটোই একসাথে কাঁপে।"
          },
          {
            "en": "At-Tabari and al-Qurtubi add a phrase that changes the picture. At-Tabari: its rujfan is its convulsing bi-man 'alayhi, with whoever is upon it. Al-Qurtubi: it moves and convulses bi-man 'alayha, with those upon it. The quake is not watched from a distance; the people standing on the ground feel it. As-Sa'di gives a cause rather than a motion: min al-hawl al-'azim, from the immense terror. The related word rajj, used of the earth in 56:4, is treated in that verse's article.",
            "bn": "তাবারী আর কুরতুবী এমন একটি কথা যোগ করেন, যাতে ছবিটা বদলে যায়। তাবারী বলেন: এর রুজফান মানে উপরে যারা আছে তাদের নিয়েই এর দুলে ওঠা। কুরতুবী বলেন: উপরের মানুষদের নিয়েই তা নড়বে আর দুলবে। এই কম্পন দূর থেকে দেখার জিনিস নয়। মাটির উপর দাঁড়ানো মানুষ নিজেরাই তা টের পায়। সা'দী নড়াচড়ার বদলে কারণটা বলেন: মিনাল হাওলিল আযীম, প্রচণ্ড আতঙ্কের কারণে। জমিনের বেলায় ৫৬:৪ আয়াতে এসেছে কাছাকাছি আরেকটি শব্দ, রাজ্জ। সেটির আলোচনা ওই আয়াতের প্রবন্ধে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kathib, Sand Gathered Up",
          "bn": "কাসীব: জমে ওঠা বালু"
        },
        "p": [
          {
            "en": "Wa-kanati al-jibalu kathiban mahila. The verse names the mountains a second time where a pronoun would have served, and this clause is about them alone. Al-Qurtubi defines al-kathib as al-raml al-mujtami', sand gathered together, and cites a line he attributes to Hassan: I recognised the dwellings of Zaynab by the sand-hill, like the lines of writing on new parchment. In that line the word is simply the ordinary name for a mound of sand.",
            "bn": "ওয়া কানাতিল জিবালু কাসীবাম মাহীলা। সর্বনাম দিয়েই কাজ চলত, তবু আয়াত পাহাড়ের নাম দ্বিতীয়বার নিয়েছে। আর এই বাক্যাংশ শুধু পাহাড় নিয়েই। কুরতুবী আল-কাসীবের অর্থ বলেন আর-রামলুল মুজতামি', এক জায়গায় জমে থাকা বালু। সাক্ষী হিসেবে তিনি একটি পঙক্তি আনেন, যা তিনি হাসসানের বলে উল্লেখ করেন: বালির ঢিবির ধারে আমি যয়নবের ঘরবাড়ি চিনে নিলাম, যেন নতুন কাগজে লেখার রেখা। পঙক্তিতে শব্দটি বালুর স্তূপের সাধারণ নাম মাত্র।"
          },
          {
            "en": "The other commentators describe a change of state. Ibn Kathir: they become like kuthban al-raml, hills of sand, after they had been hijara samma', solid stone. As-Sa'di calls them al-rasiyat al-summ al-silab, the firmly anchored, solid, hard mountains, and says they become like al-raml al-munhal al-muntathir, sand pouring down and scattering. The Muyassar's word is tall, a mound of sand, after they had been sulba jamida, hard and rigid. Ma'arif al-Qur'an sets two pictures side by side: a heap of dust, or shifting dunes.",
            "bn": "অন্য তাফসীরকারেরা অবস্থার বদলটা বর্ণনা করেন। ইবন কাসীর: নিরেট পাথর থাকার পর সেগুলো হবে কুসবানুর রামল, বালুর টিলার মতো। সা'দী পাহাড়গুলোকে বলেন আর-রাসিয়াতুস সুম্মুস সিলাব, শিকড় গেড়ে বসা, নিরেট, কঠিন। তাঁর মতে সেগুলো হবে আর-রামলুল মুনহালুল মুনতাসির, ঝরে পড়া ছড়িয়ে যাওয়া বালুর মতো। মুয়াসসারের শব্দ তাল্ল, বালুর ঢিবি। আগে সেগুলো ছিল সুলবা জামিদা, শক্ত আর অনড়। মাআরিফুল কুরআন দুটি ছবি পাশাপাশি রাখে: ধুলার স্তূপ, অথবা সরে যাওয়া বালিয়াড়ি।"
          }
        ]
      },
      {
        "h": {
          "en": "Moved Below, Pouring From Above",
          "bn": "নিচে নাড়া, উপর থেকে ধস"
        },
        "p": [
          {
            "en": "Mahil is the heart of the phrase, and the commentators define it from the way sand behaves. At-Tabari: it is a passive participle from hiltu al-ramla fa-ana ahiluhu, I set the sand pouring, said when its lower part is moved so that it pours down from its upper part. Al-Baghawi says nearly the same: ahaltu al-ramla, when you have moved its base until it poured from its top. The sand does not fall because it is struck from above. It falls because something shifts underneath.",
            "bn": "বাক্যাংশের প্রাণ মাহীল শব্দটি। তাফসীরকারেরা এর অর্থ বলেন বালুর স্বভাব দেখে। তাবারী বলেন: শব্দটি কর্মবাচক রূপ, এসেছে হিলতুর রামলা ফা আনা আহীলুহু থেকে, আমি বালু ঝরিয়ে দিলাম। কথাটা বলা হয় তখন, যখন বালুর নিচের অংশ নাড়া হয় আর উপরের অংশ ধসে নিচে নামে। বাগাভীও প্রায় একই কথা বলেন: আহালতুর রামলা, যখন বালুর গোড়া নাড়ানো হয় আর মাথা থেকে তা ঝরে পড়ে। উপর থেকে আঘাত লেগে বালু পড়ে না। পড়ে, কারণ নিচে কিছু একটা সরে গেছে।"
          },
          {
            "en": "Two early voices describe the same behaviour from a person's side. Al-Baghawi reports al-Kalbi: it is sand from which, if you take something, what lies behind it follows you. Al-Qurtubi reports ad-Dahhak and al-Kalbi together: when you tread on it, it slips out from under your foot, and when you take hold of its lower part, it pours down. Al-Qurtubi's own gloss is: what passes beneath the feet. Such sand cannot be stood on, and nothing can be taken from it without the rest moving too.",
            "bn": "দুজন প্রাচীন ব্যাখ্যাকার একই স্বভাবের কথা বলেন মানুষের দিক থেকে। বাগাভী কালবীর কথা আনেন: এ এমন বালু, যার থেকে কিছু তুলে নিলে পেছনের বালুও আপনার পিছু পিছু চলে আসে। কুরতুবী দাহহাক আর কালবী দুজনের কথা একসাথে আনেন: এর উপর পা রাখলে পায়ের নিচ থেকে পিছলে সরে যায়, আর গোড়া ধরলে ঝরে পড়ে। কুরতুবীর নিজের ব্যাখ্যা: যা পায়ের নিচ দিয়ে সরে যায়। এমন বালুর উপর দাঁড়ানো যায় না, আর বাকিটা না নড়িয়ে এর থেকে কিছু নেওয়াও যায় না।"
          },
          {
            "en": "A grammarians' note sits alongside. At-Tabari says the Arabs have two forms, mahil and mahyul, just as they say makil and makyul for what is measured. Al-Qurtubi gives the same pairs, adds madin and madyun, and explains how the waw of the original form, mahyul, dropped out. Both quote the same line of verse, ending on such an unshortened passive, as a witness that the fuller form was in use.",
            "bn": "পাশেই আছে ব্যাকরণের একটি টীকা। তাবারী বলেন, আরবরা দুটি রূপই বলে: মাহীল ও মাহয়ূল। যেমন মাপা জিনিসকে বলে মাকীল ও মাকয়ূল। কুরতুবী একই জোড়া দেন, সাথে যোগ করেন মাদীন ও মাদয়ূন। তাঁর মতে মূল রূপ মাহয়ূল, আর তার ওয়াও অক্ষরটি কীভাবে ঝরে গেল, তা-ও তিনি ব্যাখ্যা করেন। পূর্ণ রূপটি যে চালু ছিল, তার সাক্ষী হিসেবে দুজনেই একই কবিতার পঙক্তি আনেন, যার শেষে আছে এমনই এক অসংক্ষিপ্ত কর্মবাচক রূপ।"
          }
        ]
      },
      {
        "h": {
          "en": "Flowing, Running On, Pouring Down",
          "bn": "গড়িয়ে চলা, পিছু নেওয়া, ঝরে পড়া"
        },
        "p": [
          {
            "en": "At-Tabari then names those who said the same, opening the list with the remark that the people of interpretation said the like of what he had said. From Ibn Abbas, through 'Ali ibn Abi Talha: al-raml al-sa'il, flowing sand. From Ibn Abbas again, through a chain that runs down one family, Muhammad ibn Sa'd from his father, his uncle and their forebears: al-kathib al-mahil is the soft sand which, when you touch it, runs on, grain after grain. From Mujahid, through Ibn Abi Najih: yanhalu, it pours down.",
            "bn": "এরপর তাবারী তাঁদের নাম আনেন, যাঁরা একই কথা বলেছেন। তালিকার শুরুতে বলেন, তাফসীরকারেরা তাঁর কথার মতোই বলেছেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ): আর-রামলুস সাইল, গড়িয়ে চলা বালু। আবার ইবন আব্বাস (রাঃ), এবার এক পরিবারের ভেতর দিয়ে নামা সূত্রে, মুহাম্মদ ইবন সা'দ থেকে তাঁর পিতা, চাচা ও পূর্বপুরুষদের মাধ্যমে: আল-কাসীবুল মাহীল হলো সেই নরম বালু, যা ছুঁলেই একটার পর একটা দানা গড়িয়ে চলে। ইবন আবী নাজীহর সূত্রে মুজাহিদ: ইয়ানহালু, ধসে পড়ে।"
          },
          {
            "en": "Al-Qurtubi gives Ibn Abbas's gloss as sand that flows and scatters, then traces the word to hiltu 'alayhi al-turaba, I poured earth over it. At-Tabari's own paraphrase and the Muyassar use the same pair of words, sa'il mutanathir, flowing and scattering. There is no disagreement to record on this word. The reports differ only in which moment they catch: the sand flowing, running on at a touch, or pouring down from its top.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন: মাহীলা মানে গড়িয়ে চলা, ছড়িয়ে পড়া বালু। তারপর শব্দটির উৎস দেখান হিলতু আলাইহিত তুরাবা, আমি তার উপর মাটি ঢেলে দিলাম। তাবারীর নিজের ব্যাখ্যা আর মুয়াসসারেও একই জোড়া শব্দ: সাইল মুতানাসির, গড়িয়ে চলা আর ছড়িয়ে পড়া। এ শব্দ নিয়ে লেখার মতো কোনো মতভেদ নেই। বর্ণনাগুলো শুধু আলাদা আলাদা মুহূর্ত ধরেছে: বালু গড়িয়ে চলছে, ছোঁয়া পেয়ে সরে যাচ্ছে, কিংবা মাথা থেকে ধসে পড়ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Measured Grain, Poured Grain",
          "bn": "মাপা শস্য, ঢালা শস্য"
        },
        "p": [
          {
            "en": "Al-Qurtubi brings one narration into his note, for the word and not for the verse. He relays an exchange, set at a time of drought and raised to the Prophet ﷺ, in which the verb hala, to pour without measuring, is set against measuring food, and measuring is tied to blessing. Al-Qurtubi names no collection and no chain. The exchange in his wording was not traced to a collection for this article, so its words are not quoted, and it is reported only as his illustration of the verb.",
            "bn": "কুরতুবী তাঁর আলোচনায় একটি বর্ণনা আনেন, তবে শব্দটির জন্য, আয়াতের অর্থের জন্য নয়। তিনি খরার সময়ের একটি প্রশ্নোত্তর আনেন, যা নবী ﷺ পর্যন্ত পৌঁছানো হয়েছে। তাতে মেপে না নিয়ে ঢেলে দেওয়া বোঝাতে 'হালা' ক্রিয়াটি এসেছে, খাবার মেপে নেওয়ার বিপরীতে, আর মেপে নেওয়াকে বরকতের সঙ্গে যুক্ত করা হয়েছে। কুরতুবী কোনো গ্রন্থের নাম বা সনদ দেননি। তাঁর এই শব্দে প্রশ্নোত্তরটি এ প্রবন্ধের জন্য কোনো হাদীস গ্রন্থে খুঁজে পাওয়া যায়নি। তাই এখানে এটি শুধু ক্রিয়াটির উদাহরণ হিসেবে তাঁর উদ্ধৃতি।"
          },
          {
            "en": "The command at its centre does stand with a full chain in al-Bukhari's Sahih (2128), from al-Miqdam ibn Ma'dikarib, from the Prophet ﷺ: kilu ta'amakum yubarak lakum, measure your foodstuff and you will be blessed. That narration concerns measuring food. It is not about this verse, and no commentary consulted here attaches it to the verse's meaning; none of them attaches any hadith to 73:14. What al-Qurtubi's report shows is the verb hala in daily use, for grain poured out loose instead of measured.",
            "bn": "তবে এর মাঝের নির্দেশটি পূর্ণ সনদে আছে বুখারীর সহীহ গ্রন্থে (২১২৮)। মিকদাম ইবন মা'দীকারিব (রাঃ) নবী ﷺ থেকে বর্ণনা করেন: কীলূ তাআমাকুম ইউবারাক লাকুম, তোমাদের খাদ্যদ্রব্য মেপে নাও, তোমাদের বরকত দেওয়া হবে। বর্ণনাটি খাবার মাপা নিয়ে, এ আয়াত নিয়ে নয়। এখানে দেখা কোনো তাফসীর আয়াতের অর্থের সাথে একে যুক্ত করেনি। ৭৩:১৪ আয়াতের সাথে কোনো হাদীসই তাঁরা যুক্ত করেননি। কুরতুবীর বর্ণনা শুধু দেখায়, রোজকার কথায় হালা ক্রিয়াটি কীভাবে চলত: না মেপে আলগা করে ঢেলে দেওয়া শস্যের বেলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Stage Between Stone and Dust",
          "bn": "পাথর আর ধুলার মাঝের ধাপ"
        },
        "p": [
          {
            "en": "Two commentators do not let the sand be the end. Ibn Kathir: after they become like hills of sand, tunsafu nasfan, they are blown away utterly, the verb of 20:105, so that nothing of them is left, until the earth becomes qa'an safsafa with no 'iwaj and no amt in it, the words of 20:106 and 20:107. He glosses 'iwaj as a valley and amt as a rise: nothing sinks and nothing rises. As-Sa'di: after being poured sand they tubassu, are crushed, the verb of 56:5, and become like scattered dust.",
            "bn": "দুজন তাফসীরকার বালুতেই শেষ করেন না। ইবন কাসীর বলেন: বালুর টিলার মতো হওয়ার পর তুনসাফু নাসফান, সেগুলোকে পুরোপুরি উড়িয়ে দেওয়া হবে। ক্রিয়াটি ২০:১০৫ আয়াতের। কিছুই বাকি থাকবে না, শেষে জমিন হবে কা'আন সাফসাফা, যাতে কোনো ইওয়াজ নেই, কোনো আমত নেই। এ শব্দগুলো ২০:১০৬ ও ২০:১০৭ আয়াতের। ইওয়াজ মানে তিনি বলেন উপত্যকা, আর আমত মানে টিলা: কিছুই নিচু নয়, কিছুই উঁচু নয়। সা'দী বলেন: ঝরে পড়া বালু হওয়ার পর সেগুলোকে চূর্ণ করা হবে, তুবাসসু, ৫৬:৫ আয়াতের ক্রিয়া। তারপর হবে ছড়ানো ধুলার মতো।"
          },
          {
            "en": "Those sequences are followed step by step in the articles on 20:106, 52:10 and 101:5, and are not retold here. This verse holds one stage still: the moment between stone and dust, when the mountain can still be seen as a heap but can no longer be climbed. The commentaries consulted say nothing about rock or soil beyond the words above, and neither does this article.",
            "bn": "এই ধারাবাহিকতা ধাপে ধাপে আলোচিত হয়েছে ২০:১০৬, ৫২:১০ ও ১০১:৫ আয়াতের প্রবন্ধে, এখানে আর পুনরাবৃত্তি নয়। এ আয়াত থামিয়ে রাখে একটিমাত্র ধাপ: পাথর আর ধুলার মাঝের মুহূর্ত। তখনো পাহাড়কে স্তূপ হিসেবে দেখা যায়, কিন্তু তাতে আর পা রেখে ওঠা যায় না। এখানে দেখা তাফসীরগুলো পাথর বা মাটি নিয়ে উপরের কথাগুলোর বাইরে কিছু বলেনি, এ প্রবন্ধও বলছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ease That Was Never Footing",
          "bn": "যে আরাম পায়ের তলার মাটি নয়"
        },
        "p": [
          {
            "en": "Read in its place, the verse speaks first to the Prophet ﷺ, who has been told to bear their words and leave the people of ease to Allah for a little while. This verse shows what the little while ends in. Ibn Kathir explains the people of ease as the rich deniers: more able to obey than others, he says, and asked to give others their rights, because they have what others lack. They stood on wealth as if on rock. On that Day the rock itself is sand that slips out from under a foot.",
            "bn": "প্রসঙ্গের ভেতরে পড়লে আয়াতটি প্রথমে কথা বলে নবী ﷺ-এর সাথে। তাঁকে বলা হয়েছে তাদের কথা সহ্য করতে, আর সচ্ছল লোকদের অল্প কিছুদিনের জন্য আল্লাহর হাতে ছেড়ে দিতে। এ আয়াত দেখায়, সেই অল্প কিছুদিন শেষে কী আসে। ইবন কাসীর সচ্ছল লোক বলতে বোঝান ধনী অস্বীকারকারীদের। তাঁর মতে আনুগত্যের সামর্থ্য অন্যদের চেয়ে তাদের বেশি, মানুষের হক আদায়ের দাবিও তাদের কাছে, কারণ অন্যদের যা নেই তা তাদের আছে। তারা সম্পদের উপর দাঁড়িয়েছিল, যেন পাথরের উপর। সেদিন খোদ পাথরই হবে এমন বালু, যা পায়ের নিচ থেকে পিছলে সরে যায়।"
          },
          {
            "en": "That needs a plain limit, in both languages. At-Tabari names these deniers as the idolaters of Quraysh who harmed the Prophet ﷺ. The verse describes what the text says awaits them on that Day, and nothing more. It licenses nothing against any living person or community. No reader is given the right to decide who belongs among the deniers, and the passage itself gives the Prophet ﷺ patience and a gracious distance, not a sentence to carry out.",
            "bn": "এখানে একটি সীমা পরিষ্কার করে বলা দরকার। তাবারী এই অস্বীকারকারীদের পরিচয় দেন কুরাইশের সেই মুশরিক হিসেবে, যারা নবী ﷺ-কে কষ্ট দিত। আয়াতটি শুধু এটুকুই বর্ণনা করে যে, সেদিন তাদের জন্য কী অপেক্ষা করছে বলে কুরআন জানায়। এর বাইরে কিছু নয়। বর্তমানের কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না। কে অস্বীকারকারীদের দলে, সে রায় দেওয়ার অধিকার কোনো পাঠককে দেওয়া হয়নি। এই আয়াতগুলো নবী ﷺ-কে দিয়েছে ধৈর্য আর ভদ্র দূরত্ব, কার্যকর করার মতো কোনো দণ্ড নয়।"
          },
          {
            "en": "What the verse leaves the reader is a question about footing. Its picture is not stone struck from above but sand that runs when its base is touched. The comfort of the deniers looked like ground to stand on, and in the verse's picture the ground is exactly what goes. So the question is what one is standing on now. The passage gives its own answer in 73:19: this is a reminder, so whoever wills may take a way to his Lord.",
            "bn": "আয়াতটি পাঠকের হাতে রেখে যায় পায়ের তলার মাটি নিয়ে একটি প্রশ্ন। এর ছবি উপর থেকে আঘাত খাওয়া পাথরের নয়। ছবিটা এমন বালুর, যার গোড়া ছুঁলেই তা গড়িয়ে পড়ে। অস্বীকারকারীদের আরাম দেখতে দাঁড়ানোর মাটির মতো লাগত। অথচ আয়াতের ছবিতে ঠিক সেই মাটিই সরে যায়। তাই প্রশ্ন হলো, এখন আমি কিসের উপর দাঁড়িয়ে আছি। এ অংশ নিজেই উত্তর দেয় ৭৩:১৯ আয়াতে: এটা উপদেশ, কাজেই যার ইচ্ছা সে তার রবের দিকে পথ ধরুক।"
          }
        ]
      }
    ]
  },
  "73:16": {
    "sections": [
      {
        "h": {
          "en": "Refusal, Then the Taking",
          "bn": "আগে অস্বীকার, তারপর পাকড়াও"
        },
        "p": [
          {
            "en": "The verse closes a comparison that 73:15 opens. Speaking to the people of Makka, the surah has said that a messenger has been sent to them as a witness over them, just as a messenger was sent to Pharaoh. 73:16 then finishes the older half of the comparison in six Arabic words: fa-'asa Fir'awnu al-rasula, fa-akhadhnahu akhdhan wabila. Pharaoh disobeyed the messenger, so We seized him with a heavy seizure. The verse names no plague and no sea. It gives the bare sequence, refusal and then the taking.",
            "bn": "৭৩:১৫ আয়াতে যে তুলনা শুরু হয়েছে, এ আয়াত তা শেষ করে। মক্কার লোকদের উদ্দেশে সূরাটি বলেছে, তাদের কাছে একজন রসূল পাঠানো হয়েছে তাদের উপর সাক্ষী করে, যেমন একজন রসূল পাঠানো হয়েছিল ফেরাউনের কাছে। তুলনার পুরনো অংশটা ৭৩:১৬ শেষ করে মাত্র ছয়টি আরবি শব্দে: ফাআসা ফিরআউনুর রসূলা, ফাআখাযনাহু আখযান ওয়াবীলা। ফেরাউন রসূলের নাফরমানি করল, তাই আমি তাকে ধরলাম ভারী এক ধরায়। কোনো মহামারির কথা নেই, সাগরের কথাও নেই। আছে শুধু ঘটনার কাঠামো: আগে অস্বীকার, তারপর পাকড়াও।"
          },
          {
            "en": "The Muyassar reads the two verses as one continuous address to the people of Makka. We sent you Muhammad ﷺ as a witness over the disbelief and disobedience that came from you, as We sent Musa (AS) to the tyrant Pharaoh; Pharaoh denied Musa, did not believe in his message and disobeyed his command, so We destroyed him with a severe destruction. It then names the purpose: a warning against disobeying the Messenger Muhammad ﷺ, for fear that the disobedient be struck by what struck Pharaoh and his people. The particle fa carries that logic twice.",
            "bn": "মুয়াসসার দুটি আয়াতকে পড়ে মক্কাবাসীর প্রতি একটানা এক সম্বোধন হিসেবে। তোমাদের কাছে আমি মুহাম্মাদ ﷺ-কে পাঠিয়েছি, তোমাদের কুফর আর নাফরমানির উপর সাক্ষী করে, যেমন পাঠিয়েছিলাম মূসা (আঃ)-কে জালিম ফেরাউনের কাছে। ফেরাউন মূসাকে মিথ্যা বলল, তাঁর রিসালাতে ঈমান আনল না, তাঁর আদেশ অমান্য করল। ফলে আমি তাকে কঠিনভাবে ধ্বংস করলাম। এরপর মুয়াসসার উদ্দেশ্যটাও বলে দেয়: এ হলো রসূল মুহাম্মাদ ﷺ-এর নাফরমানির বিরুদ্ধে সতর্কবাণী, যাতে নাফরমানের উপর সেই বিপদ না আসে, যা এসেছিল ফেরাউন ও তার লোকদের উপর। ফা অব্যয়টি এ যুক্তি দুবার বহন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Messenger Already Named",
          "bn": "আগেই যাঁর কথা এসেছে"
        },
        "p": [
          {
            "en": "The second mention of a messenger in the pair carries the definite article. 73:15 says rasulan, a messenger, without it; 73:16 says al-rasula, the messenger. Al-Qurtubi relays al-Mahdawi's explanation: the alif and lam entered al-rasul because the messenger had already been mentioned. He adds a parallel from letter writing, where the opening greeting was chosen as salamun 'alaykum and the closing one as al-salamu 'alaykum, the second, with its article, pointing back to the first.",
            "bn": "জোড়ার দ্বিতীয়বার রসূল শব্দটি এসেছে নির্দিষ্টবাচক আলিফ-লাম নিয়ে। ৭৩:১৫ আয়াতে আছে রসূলান, একজন রসূল, আলিফ-লাম ছাড়া। ৭৩:১৬ আয়াতে আছে আর-রসূলা, সেই রসূল। কুরতুবী এখানে মাহদাবীর ব্যাখ্যা উদ্ধৃত করেন: রসূলের কথা আগেই এসে গেছে, তাই আলিফ-লাম যুক্ত হয়েছে। সঙ্গে তিনি চিঠি লেখার রীতি থেকে একটি নজির দেন। চিঠির শুরুর সালাম হিসেবে বেছে নেওয়া হয়েছে সালামুন আলাইকুম, আর শেষের সালাম আসসালামু আলাইকুম। শেষেরটা আলিফ-লাম নিয়ে প্রথমটার দিকেই ইশারা করে।"
          },
          {
            "en": "At-Tabari glosses the same word with a short relative clause: the messenger whom We sent to him. Both explanations keep the reference tight. The verse is not speaking of messengers in general but of the one announced a verse earlier, the messenger sent to Pharaoh. The grammar holds the listener's attention on a single figure, so that when the comparison turns back to Makka, the single figure there, Muhammad ﷺ, stands in the matching place, sent as the other was sent.",
            "bn": "একই শব্দের ব্যাখ্যায় তাবারী ছোট্ট একটি বাক্যাংশ জুড়ে দেন: যে রসূলকে আমি তার কাছে পাঠিয়েছিলাম। দুটি ব্যাখ্যাই ইশারাটাকে নির্দিষ্ট করে রাখে। আয়াতটি সাধারণভাবে রসূলদের কথা বলছে না। বলছে ঠিক আগের আয়াতে ঘোষিত সেই রসূলের কথা, যাঁকে ফেরাউনের কাছে পাঠানো হয়েছিল। ব্যাকরণ শ্রোতার চোখ একজনের উপরই আটকে রাখে। ফলে তুলনা যখন আবার মক্কার দিকে ফেরে, সেখানেও একজনই দাঁড়িয়ে থাকেন একই জায়গায়: মুহাম্মাদ ﷺ, যাঁকে পাঠানো হয়েছে যেমন পাঠানো হয়েছিল আগের জনকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised Among Them as a Child",
          "bn": "শৈশব কেটেছিল তাদেরই মাঝে"
        },
        "p": [
          {
            "en": "Why this story, out of all the stories of earlier messengers? Al-Qurtubi records Muqatil's answer. Musa and Pharaoh are mentioned because the people of Makka looked down on Muhammad ﷺ and made light of him, since he had been born among them, just as Pharaoh looked down on Musa (AS) because he had raised him and Musa had grown up among them. Muqatil supports this with Pharaoh's own words in 26:18: did we not raise you among us as a child?",
            "bn": "আগের নবীদের এত কাহিনি থাকতে এখানে এই কাহিনি কেন? কুরতুবী মুকাতিলের জবাব উদ্ধৃত করেন। মূসা ও ফেরাউনের কথা আনা হয়েছে, কারণ মক্কার লোকেরা মুহাম্মাদ ﷺ-কে তুচ্ছ জ্ঞান করত, তাঁকে হালকা চোখে দেখত। তাঁর জন্ম তো তাদেরই মাঝে। ঠিক তেমনি ফেরাউনও মূসা (আঃ)-কে তুচ্ছ করেছিল, কারণ সে-ই তাঁকে লালন-পালন করেছিল, আর তিনি বড় হয়েছিলেন তাদেরই মধ্যে। মুকাতিল এর পক্ষে আনেন ২৬:১৮ আয়াতে ফেরাউনের নিজের কথা: আমরা কি তোমাকে শিশু অবস্থায় আমাদের মাঝে লালন করিনি?"
          },
          {
            "en": "On that reading the likeness lies in familiarity. A messenger who grew up in plain view can be dismissed precisely because he is known, and his childhood is held against his message. Pharaoh turned the years Musa (AS) had spent in his house into an argument, and the Makkans, in Muqatil's account, used the Prophet's ﷺ birth among them in the same way. In both cases the fault lies with the one who turned familiarity into contempt; the messenger delivered what he was sent with.",
            "bn": "এই ব্যাখ্যায় মিলটা হলো চেনাজানায়। যে রসূল সবার চোখের সামনে বড় হয়েছেন, তাঁকে উড়িয়ে দেওয়া সহজ, কারণ সবাই তাঁকে চেনে। তাঁর শৈশবকেই দাঁড় করানো হয় তাঁর বার্তার বিরুদ্ধে। মূসা (আঃ) তার ঘরে যে বছরগুলো কাটিয়েছিলেন, ফেরাউন সেগুলোকেই যুক্তি বানিয়েছিল। মুকাতিলের বর্ণনায় মক্কাবাসীও নবী ﷺ-এর জন্ম তাদের মাঝে হওয়াকে একইভাবে ব্যবহার করেছিল। দুই ক্ষেত্রেই দোষ তার, যে চেনাজানাকে অবজ্ঞায় পরিণত করেছে। রসূল তো যা নিয়ে প্রেরিত হয়েছিলেন, তা পৌঁছে দিয়েছেন।"
          },
          {
            "en": "Ibn Kathir draws a different conclusion from the comparison, framed as a warning: beware of denying this Messenger, lest what befell Pharaoh befall you, since Allah seized him with the seizure of One Mighty and Powerful. Then he adds a step: you are more deserving of ruin and destruction if you deny, because your Messenger is nobler and greater than Musa son of 'Imran. He notes that this last point is reported from Ibn 'Abbas and Mujahid, using the passive form of reporting.",
            "bn": "ইবন কাসীর তুলনা থেকে অন্য একটি সিদ্ধান্ত টানেন, সতর্কবাণীর আকারে। এই রসূলকে মিথ্যা বলা থেকে সাবধান থাকো, নইলে ফেরাউনের যা হয়েছিল তোমাদেরও তা-ই হবে। আল্লাহ তাকে ধরেছিলেন মহাপরাক্রমশালী, সর্বশক্তিমানের ধরায়। এরপর তিনি আরেক ধাপ এগোন। তোমরা যদি মিথ্যা বলো, তবে ধ্বংস আর বিনাশের তোমরাই বেশি উপযুক্ত, কারণ তোমাদের রসূল ইমরানের পুত্র মূসার চেয়েও অধিক মর্যাদাবান ও মহান। শেষ কথাটি ইবন আব্বাস (রাঃ) ও মুজাহিদ থেকে বর্ণিত বলে তিনি উল্লেখ করেন, তবে 'বর্ণনা করা হয়' এই কর্মবাচ্য রূপে।"
          }
        ]
      },
      {
        "h": {
          "en": "Disobeying the Message Itself",
          "bn": "নাফরমানি খোদ বার্তার সঙ্গে"
        },
        "p": [
          {
            "en": "Fa-'asa, he disobeyed, is explained by the commentators as more than a single act of defiance. Al-Qurtubi opens his comment with it: that is, he denied him and did not believe. As-Sa'di fills in what the messenger had brought: Allah sent Musa son of 'Imran to Pharaoh, who called him to Allah and commanded him to affirm His oneness; Pharaoh did not believe him, but rather disobeyed him. The Muyassar lists three verbs together: he denied Musa, did not believe in his message, and disobeyed his command.",
            "bn": "ফাআসা, সে নাফরমানি করল। তাফসীরকারেরা একে একবারের অবাধ্য আচরণের চেয়ে বেশি কিছু হিসেবে ব্যাখ্যা করেন। কুরতুবী তাঁর আলোচনা শুরুই করেন এ দিয়ে: অর্থাৎ সে তাঁকে মিথ্যা বলল, ঈমান আনল না। রসূল কী নিয়ে এসেছিলেন, সা'দী তা খুলে বলেন। আল্লাহ ইমরানের পুত্র মূসাকে ফেরাউনের কাছে পাঠালেন। তিনি তাকে আল্লাহর দিকে ডাকলেন, তাওহীদের আদেশ দিলেন। ফেরাউন তাঁকে সত্য বলে মানল না, বরং তাঁর নাফরমানি করল। মুয়াসসার একসঙ্গে তিনটি ক্রিয়া সাজায়: সে মূসাকে মিথ্যা বলল, তাঁর রিসালাতে ঈমান আনল না, আর তাঁর আদেশ অমান্য করল।"
          },
          {
            "en": "Read together, these glosses place the disobedience at the root, in the refusal of the message itself, and only then in the refusal of particular commands. The verse also keeps the roles distinct. The messenger delivered; the call to Allah and to His oneness reached Pharaoh in full. The verb belongs to Pharaoh alone, and the seizure is tied to his refusal by the particle fa, so then. As-Sa'di frames the whole verse as an address to its hearers: lest you disobey your Messenger and become like Pharaoh.",
            "bn": "ব্যাখ্যাগুলো একসঙ্গে পড়লে বোঝা যায়, নাফরমানির শিকড় খোদ বার্তা প্রত্যাখ্যানে। নির্দিষ্ট আদেশ অমান্য করা আসে তার পরে। ভূমিকাগুলোও আয়াত আলাদা করে রাখে। রসূল পৌঁছে দিয়েছেন। আল্লাহর দিকে আর তাঁর একত্বের দিকে ডাক ফেরাউনের কাছে পুরোপুরি পৌঁছেছিল। ক্রিয়াটি কেবল ফেরাউনের। আর পাকড়াওকে তার প্রত্যাখ্যানের সঙ্গে বেঁধে দিয়েছে ফা অব্যয়টি, যার অর্থ ফলে। সা'দী গোটা আয়াতকে শ্রোতাদের প্রতি সম্বোধন হিসেবে পড়েন: সাবধান, তোমরা যেন তোমাদের রসূলের নাফরমানি করে ফেরাউনের মতো না হয়ে যাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Chains, One Word",
          "bn": "চারটি সনদ, একটিই শব্দ"
        },
        "p": [
          {
            "en": "What kind of seizure? At-Tabari answers first in his own words: We seized him with a severe seizure, and destroyed him and those with him, all together. He then says that the people of interpretation said much the same, and gives his chains. From Ibn 'Abbas, through 'Ali from Mu'awiya: severe. From Mujahid, through Ibn Abi Najih: severe. From Qatada, by two routes, one through Sa'id and one through Ma'mar: severe. Four reports, and each gives the same single word, shadidan.",
            "bn": "কেমন পাকড়াও? তাবারী প্রথমে নিজের ভাষায় জবাব দেন: আমি তাকে ধরলাম কঠিন ধরায়, আর তাকে ও তার সঙ্গের সবাইকে একসঙ্গে ধ্বংস করলাম। এরপর তিনি বলেন, তাফসীরের আলেমরাও প্রায় একই কথা বলেছেন, আর নিজের সনদগুলো পেশ করেন। ইবন আব্বাস (রাঃ) থেকে, আলী ও মুআবিয়ার সূত্রে: কঠিন। মুজাহিদ থেকে, ইবন আবী নাজীহের সূত্রে: কঠিন। কাতাদা থেকে দুটি পথে, একটি সাঈদের সূত্রে, অন্যটি মা'মারের সূত্রে: কঠিন। চারটি বর্ণনা, আর প্রতিটিতে একই শব্দ: শাদীদান।"
          },
          {
            "en": "Ibn Kathir gives the same gloss with a longer list of names: Ibn 'Abbas, Mujahid, Qatada, as-Suddi and ath-Thawri all said that wabil here means severe. Al-Qurtubi likewise reports, from Ibn 'Abbas and Mujahid, that a wabil blow and a wabil punishment mean a severe one. As-Sa'di pairs the word with a second adjective, shadidan balighan, severe and far-reaching. On the core meaning, then, the sources fetched here agree. What the commentators go on to add are the shades the Arabic word brings with it.",
            "bn": "ইবন কাসীরও একই অর্থ দেন, নামের তালিকা আরেকটু লম্বা করে: ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা, সুদ্দী ও সাওরী, সবাই বলেছেন এখানে ওয়াবীল মানে কঠিন। কুরতুবীও ইবন আব্বাস (রাঃ) ও মুজাহিদ থেকে বর্ণনা করেন যে ওয়াবীল আঘাত আর ওয়াবীল শাস্তি মানে কঠিন আঘাত, কঠিন শাস্তি। সা'দী শব্দটির পাশে আরেকটি বিশেষণ জুড়ে দেন: শাদীদান বালীগান, কঠিন এবং চূড়ান্ত মাত্রার। তাহলে মূল অর্থে এখানে সংগৃহীত সব সূত্র একমত। তাফসীরকারেরা এরপর যা যোগ করেন, তা হলো আরবি শব্দটির সঙ্গে আসা নানা সূক্ষ্ম আভা।"
          }
        ]
      },
      {
        "h": {
          "en": "Pasture That Does Not Agree",
          "bn": "যে চারণভূমি সয় না"
        },
        "p": [
          {
            "en": "At-Tabari does not leave wabil as a bare synonym. He roots it in an Arab expression, kala' mustawbal, said of pasture when it is not wholesome to graze, and he adds that food is spoken of in the same way. The image behind the seizure, on his account, is of something taken in that does not go down well. The severity he names first is thus given a texture: not only hard, but the kind of hardness that sits badly with the one who receives it.",
            "bn": "তাবারী ওয়াবীলকে শুধু একটি সমার্থক শব্দ দিয়ে ছেড়ে দেন না। তিনি এর শিকড় খোঁজেন আরবদের একটি কথায়: কালা মুসতাওবাল। যে চারণভূমির ঘাস খেলে পশুর গায়ে সয় না, তাকে এ নামে ডাকা হয়। খাবারের বেলায়ও একই কথা বলা হয়, তিনি জানান। তাঁর ব্যাখ্যায় এই পাকড়াওয়ের পেছনের ছবিটা এমন কিছুর, যা ভেতরে নেওয়া হয়েছে অথচ হজম হয় না। প্রথমে তিনি যে কাঠিন্যের কথা বলেছেন, তা এভাবে একটা স্বাদ পায়। শুধু কঠিন নয়, বরং এমন কঠিন, যা গ্রহণকারীর ভেতরে গিয়ে বিঁধে থাকে।"
          },
          {
            "en": "Al-Qurtubi gathers the same family of usages. Water that is wabil is heavy and unwholesome; pasture and food that are mustawbal are those that do not go down well; and to say that someone istawbala a thing means he did not find its outcome praiseworthy. He quotes Zuhayr on warriors who, having dealt death among themselves, then turned away to a kala' mustawbal mutawakhkham, a pasture unwholesome and heavy, and an unattributed line about tasting at last the bitterness of al-kala' al-wabil.",
            "bn": "কুরতুবী একই শব্দপরিবারের ব্যবহারগুলো এক জায়গায় জড়ো করেন। ওয়াবীল পানি মানে ভারী, অস্বাস্থ্যকর পানি। মুসতাওবাল ঘাস বা খাবার মানে যা পেটে সয় না। আর কেউ কোনো কিছুকে ইসতাওবালা করল মানে, তার পরিণাম সে প্রশংসনীয় পায়নি। এখানে তিনি যুহাইরের কবিতা আনেন। যোদ্ধারা নিজেদের মধ্যে মৃত্যু বণ্টন শেষ করে ফিরে গেল কালা মুসতাওবাল মুতাওয়াখখামের দিকে, এমন চারণভূমিতে যা অস্বাস্থ্যকর ও ভারী। সঙ্গে আনেন কবির নাম ছাড়া একটি পঙক্তি, যাতে শেষমেশ আল-কালা আল-ওয়াবীলের তিক্ততা টের পাওয়ার কথা আছে।"
          },
          {
            "en": "Al-Khansa' is cited for the phrase itself: on the day Bajila met the horsemen of Malik, it ate an akl wabil, a ruinous meal. Al-Qurtubi also records that al-wabil is a thick staff, quoting an unattributed line, and that it can mean a bundle of firewood, after which he cites a line of Tarafa. He lists these as usages of the word in Arabic and does not tie each one to the verse; what they share, on their surface, is weight.",
            "bn": "শব্দবন্ধটির জন্য খানসার কবিতা উদ্ধৃত হয়েছে: যেদিন বাজীলা গোত্র মালিকের অশ্বারোহীদের মুখোমুখি হলো, সেদিন সে খেল আকলান ওয়াবীলা, এক সর্বনাশা আহার। কুরতুবী আরও জানান, আল-ওয়াবীল মানে মোটা লাঠিও। এর পক্ষে তিনি কবির নাম ছাড়া একটি পঙক্তি আনেন। শব্দটির আরেক অর্থ কাঠের আঁটি, আর তারপর তিনি তারাফার একটি পঙক্তি উদ্ধৃত করেন। এগুলোকে তিনি আরবি ভাষায় শব্দটির ব্যবহার হিসেবেই তালিকাভুক্ত করেন। প্রতিটিকে আলাদা করে আয়াতের সঙ্গে জোড়েন না। বাইরে থেকে দেখলে এদের সবার মধ্যে মিল একটাই: ভার।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavy, Coarse or Ruinous",
          "bn": "ভারী, রূঢ়, নাকি বিনাশী"
        },
        "p": [
          {
            "en": "Al-Qurtubi's own first gloss is thaqilan shadidan, heavy and severe, and he sets several voices beside it. Al-Akhfash links the word to matar wabil, heavy rain, which he too explains as severe. Az-Zajjaj glosses it as thaqilan ghalizan, heavy and coarse, and says the downpour is called wabil from the same sense. A further view, introduced only with qila, it is said, takes it as muhlikan, ruinous, and the meaning becomes: We punished him with a coarse punishment.",
            "bn": "কুরতুবীর নিজের প্রথম ব্যাখ্যা সাকীলান শাদীদান, ভারী ও কঠিন। এর পাশে তিনি আরও কয়েকজনের মত রাখেন। আখফাশ শব্দটিকে জোড়েন মাতারুন ওয়াবিল, অর্থাৎ মুষলধারার বৃষ্টির সঙ্গে, আর সেটাকেও তিনি ব্যাখ্যা করেন কঠিন বলে। যাজ্জাজের ব্যাখ্যা সাকীলান গালীযান, ভারী ও রূঢ়। তাঁর মতে মুষলধারার বৃষ্টিকে ওয়াবিল বলা হয় এই অর্থ থেকেই। আরেকটি মত আসে কেবল 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে। সে মতে শব্দটির অর্থ মুহলিকান, বিনাশী। তখন অর্থ দাঁড়ায়: আমি তাকে রূঢ় শাস্তি দিলাম।"
          },
          {
            "en": "Al-Baghawi joins two of these, shadidan thaqilan, severe and heavy, meaning We punished him with a coarse punishment, and he adds the aim of the verse: to make the disbelievers of Makka afraid. The commentators thus move between severity, weight, coarseness and ruin, and between rain, pasture and food as the picture behind the word. The texts fetched for this verse do not rank these meanings against each other, and this article leaves them side by side, each describing the seizure from a different side.",
            "bn": "বাগাভী এর দুটিকে এক করেন: শাদীদান সাকীলান, কঠিন ও ভারী, অর্থাৎ আমি তাকে রূঢ় শাস্তি দিলাম। সঙ্গে তিনি আয়াতের উদ্দেশ্যও বলেন: মক্কার কাফিরদের ভয় দেখানো। তাফসীরকারেরা তাই ঘুরে ফেরেন কাঠিন্য, ভার, রূঢ়তা আর বিনাশের মধ্যে। শব্দের পেছনের ছবি হিসেবে কখনো আসে বৃষ্টি, কখনো চারণভূমি, কখনো খাবার। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এসব অর্থের মধ্যে কোনোটিকে অন্যটির উপর প্রাধান্য দেয় না। এ লেখাও সেগুলো পাশাপাশিই রেখে দেয়। প্রতিটি অর্থ একই পাকড়াওকে দেখায় ভিন্ন দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Past the Water, Into the Fire",
          "bn": "পানিতে শেষ নয়, আগুন পর্যন্ত"
        },
        "p": [
          {
            "en": "Ibn Zayd, in at-Tabari, gives the word a different centre. Al-wabil, he says, is evil, and the Arabs say of someone on whom evil follows evil, laqad awbala 'alayh, and they also say awbalta 'ala sharrik. He then applies it to Pharaoh: Allah was not content that he be drowned and punished, but went on until he was settled in a lasting punishment, until he is sent on to the Fire on the Day of Resurrection. On this reading, the seizure does not end at the water.",
            "bn": "তাবারীর তাফসীরে ইবন যায়দ শব্দটির কেন্দ্র সরিয়ে আনেন অন্যখানে। তাঁর মতে আল-ওয়াবীল মানে অনিষ্ট। যার উপর একের পর এক অনিষ্ট নেমে আসে, তার সম্পর্কে আরবরা বলে, লাকাদ আওবালা আলাইহি। তারা আরও বলে, আওবালতা আলা শাররিক। এরপর তিনি কথাটা ফেরাউনের উপর প্রয়োগ করেন। তাকে ডুবিয়ে মারা আর শাস্তি দেওয়াতেই আল্লাহ ক্ষান্ত হননি। তাকে স্থায়ী শাস্তিতে স্থির করে রেখেছেন, যতদিন না কিয়ামতের দিন তাকে জাহান্নামের দিকে পাঠানো হয়। এ ব্যাখ্যায় পাকড়াও পানিতে এসে থেমে যায়নি।"
          },
          {
            "en": "Ibn Kathir points to a parallel without arguing for it, 79:25: so Allah seized him with the exemplary punishment of al-akhira and al-ula. Ma'arif al-Qur'an, reading 73:14 to 73:19 together, puts the weight on this world. Allah seized Pharaoh with terrible severity right here, and the pagans of Makka, if they persisted, could be seized the same way in this world; and if no punishment came here, none could escape the Day that 73:17 goes on to describe, which turns children grey.",
            "bn": "ইবন কাসীর তর্ক না করে শুধু একটি মিলের দিকে ইশারা করেন, ৭৯:২৫ আয়াত: ফলে আল্লাহ তাকে পাকড়াও করলেন আল-আখিরা ও আল-উলার দৃষ্টান্তমূলক শাস্তিতে। মাআরিফুল কুরআন ৭৩:১৪ থেকে ৭৩:১৯ পর্যন্ত একসঙ্গে পড়ে জোর দেয় এই দুনিয়ার উপর। আল্লাহ ফেরাউনকে এখানেই ভয়াবহ কঠোরতায় ধরেছিলেন। মক্কার মুশরিকরা জিদ ধরে থাকলে তাদেরও এই দুনিয়াতেই একইভাবে ধরা হতে পারে। আর দুনিয়ায় শাস্তি না এলেও সেদিন থেকে কেউ বাঁচবে না, যার কথা ৭৩:১৭ আয়াত সামনে বলে, যেদিন শিশুদের চুল পেকে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Turned to the Hearer",
          "bn": "প্রশ্নটা শ্রোতার দিকেই"
        },
        "p": [
          {
            "en": "The verse describes what the text describes: one ruler who refused one messenger, and the seizure that followed, set before the deniers of Makka as a warning to them. It names no one living and licenses nothing against any person, ruler or community today. The Muyassar calls Pharaoh al-taghiya, the tyrant, as a description of the man in this story, not as a label to fasten on anyone now. Nor do any of the commentaries fetched for this verse attach a hadith to it.",
            "bn": "আয়াতটি বর্ণনা করে কেবল সেটুকু, যা পাঠে আছে: একজন শাসক, যে একজন রসূলকে প্রত্যাখ্যান করেছিল, আর তার পরে আসা পাকড়াও। মক্কার অস্বীকারকারীদের সামনে এটা রাখা হয়েছে তাদেরই জন্য সতর্কবাণী হিসেবে। আয়াতটি জীবিত কারও নাম নেয় না। আজকের কোনো মানুষ, শাসক বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতিও দেয় না। মুয়াসসার ফেরাউনকে বলে আত-তাগিয়া, জালিম। এটা এই কাহিনির মানুষটির বর্ণনা, আজ কারও গায়ে সেঁটে দেওয়ার তকমা নয়। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীসও যুক্ত করেনি।"
          },
          {
            "en": "What the verse does turn outward is a question. Every commentary read here frames it as addressed to its own hearers: beware of denying this Messenger, as Ibn Kathir has it, and lest you disobey your Messenger, as as-Sa'di puts it. The story is not offered so that a listener can locate Pharaoh in someone else. It is offered so that the listener asks whether the call that reached him has been answered with obedience, or with the refusal that the first clause of this verse records.",
            "bn": "আয়াতটি বাইরের দিকে যা ছুড়ে দেয়, তা একটা প্রশ্ন। এখানে পড়া প্রতিটি তাফসীর একে তার নিজের শ্রোতাদের প্রতি সম্বোধন হিসেবে দেখে। ইবন কাসীরের ভাষায়, এই রসূলকে মিথ্যা বলা থেকে সাবধান। সা'দীর ভাষায়, তোমরা যেন তোমাদের রসূলের নাফরমানি না করো। কাহিনিটা এজন্য বলা হয়নি যে শ্রোতা অন্য কারও মধ্যে ফেরাউনকে খুঁজে বের করবে। বলা হয়েছে, যাতে শ্রোতা নিজেকে জিজ্ঞেস করে: যে ডাক আমার কাছে পৌঁছেছে, তার জবাব কি আমি দিয়েছি আনুগত্য দিয়ে, নাকি সেই প্রত্যাখ্যান দিয়ে, যার কথা এ আয়াতের প্রথম অংশেই লেখা?"
          }
        ]
      }
    ]
  },
  "73:17": {
    "sections": [
      {
        "h": {
          "en": "The Story Becomes a Question",
          "bn": "কাহিনি থেকে প্রশ্ন"
        },
        "p": [
          {
            "en": "Fa-kayfa tattaquna in kafartum yawman yaj'alu al-wildana shiba: then how will you guard yourselves, if you disbelieve, against a Day that makes children grey-haired? Eight Arabic words follow straight on from 73:15 and 73:16. The people of Makka have just been told that a messenger was sent to them as another was sent to Pharaoh, and that Pharaoh's refusal ended in a seizure. That story is not told again here. The fa, then, draws the conclusion from it, and the conclusion arrives as a question.",
            "bn": "ফাকাইফা তাত্তাকূনা ইন কাফারতুম ইয়াওমান ইয়াজআলুল উইলদানা শীবা: অতএব তোমরা যদি কুফরি কর, তবে সেই দিন থেকে নিজেদের বাঁচাবে কীভাবে, যে দিন শিশুদের চুল পাকিয়ে দেবে? আরবিতে আটটি শব্দ, আর এগুলো এসেছে ৭৩:১৫ ও ৭৩:১৬ আয়াতের ঠিক পরেই। মক্কার লোকদের এইমাত্র শোনানো হয়েছে, ফেরাউনের কাছে যেমন রসূল গিয়েছিলেন, তাদের কাছেও তেমনি রসূল এসেছেন। আর ফেরাউনের অমান্যের শেষ হয়েছিল পাকড়াওয়ে। সে কাহিনি এখানে আর বলা হয়নি। শুরুর ফা অক্ষরটি সেখান থেকে উপসংহার টানে, আর সেই উপসংহার আসে প্রশ্নের আকারে।"
          },
          {
            "en": "Al-Qurtubi names the tone at once: tawbikh wa taqri', rebuke and reproach. Nothing is being asked for information; the sense is, how will you guard against the punishment if you disbelieve? At-Tabari says Allah is addressing those who associate partners with Him. As-Sa'di's paraphrase asks how release and rescue could come to them from the Day of Resurrection. Ma'arif al-Qur'an, reading 73:14 to 73:19 together, adds that even if no torment overtakes the deniers in this world, no one can escape the terrors and the length of this Day.",
            "bn": "কুরতুবী শুরুতেই সুরটা চিনিয়ে দেন: তাওবীখ ও তাকরী', অর্থাৎ ভর্ৎসনা আর তিরস্কার। কেউ কিছু জানতে চাইছে না। কথাটা আসলে এই: কুফরি করলে আজাব থেকে তোমরা বাঁচবে কীভাবে? তাবারী বলেন, আল্লাহ এখানে কথা বলছেন তাঁর সঙ্গে শরিককারীদের উদ্দেশে। সা'দী প্রশ্নটা এভাবে সাজান: কিয়ামতের দিন থেকে তোমাদের মুক্তি আর নিস্তার মিলবে কোথা থেকে? মাআরিফুল কুরআন ৭৩:১৪ থেকে ৭৩:১৯ পর্যন্ত একসঙ্গে পড়ে আরেকটু যোগ করে। দুনিয়ায় অস্বীকারকারীদের উপর কোনো আজাব না এলেও এই দিনের বিভীষিকা আর দৈর্ঘ্য থেকে কেউ পালাতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarding Against a Day",
          "bn": "দিনটা কিসের কর্ম?"
        },
        "p": [
          {
            "en": "The grammar holds a genuine question: what is yawman, a Day, the object of? Ibn Kathir sets out two possibilities. It may be governed by tattaquna, so that the Day itself is what they would need to guard against. For this he cites the wording that at-Tabari reports for the reading of 'Abdullah ibn Mas'ud: how will you fear, O people, a Day that makes children grey-haired, if you disbelieve in Allah and do not believe in Him? At-Tabari's own paraphrase of the verse uses the same words.",
            "bn": "ব্যাকরণের ভেতরে এখানে সত্যিকারের একটা প্রশ্ন আছে: ইয়াওমান, অর্থাৎ একটি দিন, শব্দটা কোন ক্রিয়ার কর্ম? ইবন কাসীর দুটি সম্ভাবনা দেখান। প্রথমটিতে শব্দটি তাত্তাকূনার অধীন। তখন দিনটাই সেই জিনিস, যা থেকে তাদের বাঁচতে হবে। এর পক্ষে তিনি আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর কিরাআতের সেই শব্দগুলো আনেন, যা তাবারী উল্লেখ করেছেন: হে লোকসকল, তোমরা যদি আল্লাহকে অস্বীকার কর আর তাঁকে বিশ্বাস না কর, তবে সেই দিনকে কীভাবে ভয় করবে, যে দিন শিশুদের চুল পাকিয়ে দেয়? তাবারী নিজেও আয়াতের ব্যাখ্যা দিয়েছেন হুবহু এই কথায়।"
          },
          {
            "en": "Or yawman may be governed by kafartum, you disbelieve. Then, in Ibn Kathir's words, the sense is: how will you attain taqwa if you disbelieve in the Day of Resurrection and deny it? His verdict is measured. Both meanings are good, he says, but the first is more fitting, and Allah knows best. Al-Qurtubi says that on the first reading the words are moved out of their natural order, and gives that reordered wording as the reading of 'Abdullah and of 'Atiyya. On it, he adds, yawman is an object and not an adverb of time.",
            "bn": "দ্বিতীয় সম্ভাবনায় ইয়াওমান শব্দটি কাফারতুম, অর্থাৎ তোমরা অস্বীকার কর, ক্রিয়ার অধীন। ইবন কাসীরের ভাষায় তখন অর্থ দাঁড়ায়: কিয়ামতের দিনকে অস্বীকার আর প্রত্যাখ্যান করলে তোমরা তাকওয়া অর্জন করবে কীভাবে? তাঁর রায় মাপা। তিনি বলেন, দুটি অর্থই সুন্দর, তবে প্রথমটি বেশি উপযুক্ত, আর আল্লাহই ভালো জানেন। কুরতুবী প্রথম পাঠটিকে বলেন শব্দের আগপিছ হওয়া, অর্থাৎ শব্দগুলো নিজের স্বাভাবিক জায়গা থেকে সরে বসেছে। সাজিয়ে নেওয়া সেই রূপটিকে তিনি আবদুল্লাহ (রাঃ) ও আতিয়্যার কিরাআত বলে উল্লেখ করেন। তিনি আরও বলেন, এ পাঠে ইয়াওমান কর্ম, সময়বাচক শব্দ নয়।"
          },
          {
            "en": "Al-Qurtubi also allows the second reading: if kufr is taken in the sense of juhud, outright denial, then the Day is the object of kafartum. Al-Baghawi gives two glosses. In his first, the question is how you could have taqwa on the Day of Resurrection when you disbelieved in this world, meaning there is no way to it once you arrive there. In the second, introduced with it has been said, the question is how you will guard against the punishment on that Day, and with what you will fortify yourselves against it, if you disbelieve.",
            "bn": "দ্বিতীয় পাঠটিকেও কুরতুবী জায়গা দেন। কুফরকে যদি জুহূদ, অর্থাৎ সরাসরি অস্বীকার অর্থে নেওয়া হয়, তবে দিনটি কাফারতুমের কর্ম। বাগাভী দুটি ব্যাখ্যা দেন। প্রথমটিতে প্রশ্নটা এই: দুনিয়ায় কুফরি করার পর কিয়ামতের দিন তোমরা তাকওয়া পাবে কীভাবে? মানে, সেখানে পৌঁছে গেলে তাকওয়ার আর কোনো রাস্তা থাকবে না। দ্বিতীয়টি তিনি আনেন 'বলা হয়েছে' দিয়ে। সেখানে প্রশ্নটা হলো, কুফরি করলে সেদিনের আজাব থেকে তোমরা বাঁচবে কীভাবে, আর কী দিয়ে নিজেদের রক্ষা করবে?"
          }
        ]
      },
      {
        "h": {
          "en": "A Reading That Came as Gloss",
          "bn": "কিরাআত, না ব্যাখ্যা?"
        },
        "p": [
          {
            "en": "Al-Qurtubi records an argument over the second reading. Ibn al-Anbari called it qabih, poor Arabic. Tied to kafartum, he said, the Day would need a preposition, kafartum bi-yawm, you disbelieved in a Day. If someone replied that a preposition may drop and the noun after it still take the accusative, Ibn al-Anbari would answer with the reading of 'Abdullah, fa-kayfa tattaquna yawman, which places the Day straight after tattaquna and so settles which verb it belongs to.",
            "bn": "দ্বিতীয় পাঠটি নিয়ে একটি বিতর্কও কুরতুবী লিখে রেখেছেন। ইবনুল আনবারী একে বলেছেন কাবীহ, অর্থাৎ দুর্বল আরবি। তাঁর যুক্তি, কাফারতুমের সঙ্গে জুড়লে দিনটির আগে একটি অব্যয় লাগবে: কাফারতুম বি-ইয়াওম, তোমরা একটি দিনকে অস্বীকার করলে। কেউ যদি বলে, অব্যয় বাদ পড়তে পারে আর তার পরের শব্দ তবু কর্মের রূপ নিতে পারে, তাহলে ইবনুল আনবারী জবাব দেবেন আবদুল্লাহ (রাঃ)-এর কিরাআত দিয়ে: ফাকাইফা তাত্তাকূনা ইয়াওমান। সেখানে দিনটি বসেছে সরাসরি তাত্তাকূনার পরে, ফলে কোন ক্রিয়ার সঙ্গে তার সম্পর্ক, তা আর অস্পষ্ট থাকে না।"
          },
          {
            "en": "Al-Qurtubi answers in his own voice. That reading, he says, is not mutawatir, transmitted by the many; it came by way of explanation. And if kufr means juhud, then yawman is a direct object needing neither a preposition nor anything understood: how will you have taqwa of Allah and fear Him if you deny the Day of Resurrection and the recompense? So the positions stand side by side. Ibn al-Anbari rejects the second reading, al-Qurtubi defends it, and Ibn Kathir calls both good while preferring the first.",
            "bn": "কুরতুবী নিজের কণ্ঠে এর জবাব দেন। তিনি বলেন, ওই কিরাআত মুতাওয়াতির নয়, অর্থাৎ বহু সূত্রে বহু মানুষের মাধ্যমে আসেনি। এসেছে ব্যাখ্যা হিসেবে। আর কুফর যদি জুহূদ অর্থে হয়, তাহলে ইয়াওমান সরাসরি কর্ম। কোনো অব্যয় লাগে না, কিছু উহ্যও ধরতে হয় না। অর্থ দাঁড়ায়: কিয়ামতের দিন আর প্রতিদানকে অস্বীকার করলে তোমরা কীভাবে আল্লাহকে ভয় করবে আর তাঁর তাকওয়া অবলম্বন করবে? তাই মতগুলো পাশাপাশি দাঁড়িয়ে থাকে। ইবনুল আনবারী দ্বিতীয় পাঠ নাকচ করেন, কুরতুবী তার পক্ষে দাঁড়ান, আর ইবন কাসীর দুটোকেই সুন্দর বলে প্রথমটিকে অগ্রাধিকার দেন।"
          },
          {
            "en": "A third proposal did not survive. Some commentators, al-Qurtubi reports, put the full stop at kafartum and began again with yawman, as the object of yaj'alu with Allah as the doer: Allah will make the children grey on a Day. Ibn al-Anbari said this does not work, because it is the Day itself that does this, by the severity of its terror. Al-Mahdawi, also cited there, let the pronoun in yaj'alu refer to Allah or to the Day; only when it refers to the Day does the clause describe the Day directly.",
            "bn": "তৃতীয় একটি প্রস্তাব টেকেনি। কুরতুবী জানান, কিছু মুফাসসির কাফারতুমে এসে পূর্ণ বিরতি দিয়েছেন। তারপর নতুন করে শুরু করেছেন ইয়াওমান থেকে, ইয়াজআলু ক্রিয়ার কর্ম ধরে আর আল্লাহকে কর্তা ধরে: আল্লাহ এক দিনে শিশুদের চুল পাকিয়ে দেবেন। ইবনুল আনবারী বলেন, এ চলে না। কারণ এ কাজটা করে দিনটি নিজেই, তার ভয়াবহতার তীব্রতায়। মাহদাবীর মতও সেখানে আছে। তাঁর মতে ইয়াজআলু ক্রিয়ার সর্বনাম আল্লাহর দিকেও যেতে পারে, দিনের দিকেও। তবে কেবল দিনের দিকে গেলেই বাক্যাংশটি সরাসরি দিনটির বর্ণনা হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Prayer, Which Fast?",
          "bn": "কোন নামাজ, কোন রোজা?"
        },
        "p": [
          {
            "en": "Whatever the grammar, the commentators agree on the force of the question. Al-Qurtubi gives al-Hasan's gloss as a run of questions: with which prayer will you guard against the punishment? With which fast? Prayer and fasting are what a believer brings as protection, and the questions imply that someone who has rejected the faith they stand on has nothing of the kind to bring. Al-Qurtubi notes that a word is understood in the verse: how will you guard against the punishment of a Day.",
            "bn": "ব্যাকরণ যেভাবেই ধরা হোক, প্রশ্নটার জোর কোথায়, তা নিয়ে মুফাসসিরদের মধ্যে মিল আছে। কুরতুবী হাসানের ব্যাখ্যা দেন কয়েকটি প্রশ্নের আকারে: কোন নামাজ দিয়ে তোমরা আজাব থেকে বাঁচবে? কোন রোজা দিয়ে? নামাজ আর রোজাই তো মুমিনের ঢাল। প্রশ্নগুলোর ইঙ্গিত, যে ঈমানের উপর এগুলো দাঁড়িয়ে থাকে, সেই ঈমানই যে ফিরিয়ে দিয়েছে, তার হাতে এমন কিছুই নেই। কুরতুবী আরও জানান, আয়াতে একটি শব্দ উহ্য আছে। পুরো অর্থ: একটি দিনের আজাব থেকে তোমরা কীভাবে বাঁচবে?"
          },
          {
            "en": "Qatada speaks just as plainly in two chains that at-Tabari records. In the first: how will you guard against a Day when you have already disbelieved in it and do not believe in it? In the second he swears: by Allah, whoever has disbelieved in Allah will not be guarded from that Day. Al-Qurtubi's version of the second adds bi-shay', by anything. At-Tabari introduces these reports by saying that the people of interpretation said what he said, so his paraphrase and Qatada's oath belong together.",
            "bn": "কাতাদাও একই রকম সোজা কথা বলেন। তাবারী তাঁর বক্তব্য এনেছেন দুটি সনদে। প্রথমটিতে: যে দিনকে তোমরা আগেই অস্বীকার করেছ আর বিশ্বাস কর না, সেই দিন থেকে বাঁচবে কীভাবে? দ্বিতীয়টিতে তিনি কসম খেয়ে বলেন: আল্লাহর কসম, যে আল্লাহকে অস্বীকার করেছে, সে ওই দিন থেকে রক্ষা পাবে না। কুরতুবীর বর্ণনায় এর সঙ্গে একটি শব্দ বেশি আছে: বিশাইয়িন, অর্থাৎ কোনো কিছু দিয়েই নয়। এই বর্ণনাগুলো আনার আগে তাবারী বলেন, তাফসীরের আলেমরাও তাঁর মতোই বলেছেন। তাই তাঁর ব্যাখ্যা আর কাতাদার কসম এক সুরে বাঁধা।"
          },
          {
            "en": "The verb itself carries the point. Ibn Kathir and al-Baghawi both explain tattaquna through taqwa, and the Muyassar paraphrases it as shielding: how will you shield yourselves from the punishment of the Day of Resurrection? A shield has to be made of something. The verse asks what that something could be for a person who has turned away from the One who alone protects.",
            "bn": "ক্রিয়াটির ভেতরেই কথাটা লুকিয়ে আছে। ইবন কাসীর আর বাগাভী দুজনেই তাত্তাকূনার ব্যাখ্যা দেন তাকওয়া দিয়ে। আর মুয়াসসার একে বোঝায় নিজেকে আড়াল করা অর্থে: কিয়ামতের দিনের আজাব থেকে তোমরা নিজেদের বাঁচাবে কীভাবে? ঢাল বানাতে কিছু না কিছু লাগে। যিনি একমাত্র রক্ষাকারী, তাঁর দিক থেকেই যে মুখ ফিরিয়ে নিয়েছে, তার ঢাল বানানোর সেই উপকরণটা কী হবে, আয়াত সেটাই জানতে চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Small Heads Turned White",
          "bn": "ছোট মাথায় পাকা চুল"
        },
        "p": [
          {
            "en": "Then the Day is described. Al-Qurtubi glosses al-wildan as as-sibyan, young children. Al-Baghawi glosses shiba as shumtan, hair streaked with grey, and gives the cause as the Day's terror and severity. At-Tabari says the Day is the Day of Resurrection, and that the children turn grey only from the severity of its terror and its anguish. He adds Ibn Zayd's words: the little ones turn grey from the anguish of that Day. The Muyassar speaks of al-wildan as-sighar, the young children, in the same way.",
            "bn": "এরপর দিনটির বর্ণনা। কুরতুবী আল-উইলদানের অর্থ বলেন আস-সিবইয়ান, অর্থাৎ ছোট শিশু। বাগাভী শীবার অর্থ দেন শুমতান, কালো চুলে সাদার ছোপ। আর কারণ হিসেবে বলেন দিনটির বিভীষিকা ও কাঠিন্য। তাবারী বলেন, এ দিন কিয়ামতের দিন, আর শিশুদের চুল পাকে কেবল তার ভয়াবহতা আর যন্ত্রণার তীব্রতায়। সঙ্গে তিনি ইবন যায়দের কথা আনেন: সেদিনের কষ্টে ছোটদের চুল পেকে যাবে। মুয়াসসারও একইভাবে বলে আল-উইলদানুস সিগার, মানে কচি শিশুদের কথা।"
          },
          {
            "en": "Al-Qurtubi records two narrower views. As-Suddi said the children meant are those born of zina, and another unnamed view says they are the children of the polytheists. Al-Qurtubi sets both aside in two words: al-'umum asahh, the general sense is sounder. On his explanation, the young turn grey there without having grown old. Ibn Kathir's paraphrase names the cause as the severity of the Day's terrors, its quakes and its turmoil.",
            "bn": "কুরতুবী আরও দুটি সংকীর্ণ মত উল্লেখ করেন। সুদ্দী বলেছেন, এখানে শিশু মানে ব্যভিচারের মাধ্যমে জন্ম নেওয়া সন্তান। নাম না বলা আরেকটি মতে তারা মুশরিকদের সন্তান। কুরতুবী দুটোকেই এক কথায় সরিয়ে রাখেন: আল-উমূমু আসাহহ, অর্থাৎ সাধারণ অর্থই বেশি সঠিক। তাঁর ব্যাখ্যায়, সেখানে বয়স না বাড়লেও ছোটদের চুল পেকে যাবে। ইবন কাসীর কারণ হিসেবে বলেন দিনটির বিভীষিকা, তার কম্পন আর অস্থিরতার তীব্রতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Image of Terror, or Length?",
          "bn": "উপমা, নাকি দীর্ঘতা?"
        },
        "p": [
          {
            "en": "Will children really be there, growing grey? Al-Qurtubi gives a reading, introduced with it has been said, that treats the phrase as a parable for the severity of that Day, and so as figurative, majaz, because on the Day of Resurrection there will be no children. Its meaning, on that view, is that the awe of the Day is such that if a child were present, his head would turn white from it. The image measures the terror, not the age of anyone standing there.",
            "bn": "সেদিন কি সত্যিই শিশুরা থাকবে, আর তাদের চুল পাকবে? কুরতুবী 'বলা হয়েছে' দিয়ে একটি ব্যাখ্যা আনেন, যেখানে কথাটিকে ধরা হয়েছে দিনটির কাঠিন্যের উপমা হিসেবে, অর্থাৎ রূপক বা মাজায হিসেবে। কারণ কিয়ামতের দিন কোনো শিশু থাকবে না। এ মতে অর্থ হলো, দিনটির ভীতি এমন যে সেখানে কোনো শিশু থাকলে ভয়ে তার মাথার চুল সাদা হয়ে যেত। ছবিটা মাপছে ভয়ের মাত্রা, সেখানে দাঁড়ানো কারও বয়স নয়।"
          },
          {
            "en": "Al-Qurtubi then quotes az-Zamakhshari for a different possibility: the Day may be described by its length, so that children reach in it the age of old age and grey hair. Ma'arif al-Qur'an sets the two side by side, citing al-Qurtubi and Ruh al-Ma'ani. It may be a metaphor for the most calamitous happenings, it says, but some scholars say it describes reality, the Day being so long that a little child grows old. Neither source settles the matter, and this article does not either.",
            "bn": "এরপর কুরতুবী যামাখশারীর একটি ভিন্ন সম্ভাবনা উদ্ধৃত করেন: দিনটিকে বর্ণনা করা হতে পারে তার দৈর্ঘ্য দিয়ে, এত দীর্ঘ যে শিশুরা তার মধ্যেই বার্ধক্য আর পাকা চুলের বয়সে পৌঁছে যাবে। মাআরিফুল কুরআন কুরতুবী ও রূহুল মাআনীর বরাত দিয়ে দুটি মতই পাশাপাশি রাখে। কথাটি চরম বিপর্যয়ের রূপক হতে পারে। তবে কিছু আলেম বলেন, এ বাস্তবেরই বর্ণনা, কিয়ামতের দিন এত দীর্ঘ যে ছোট শিশুও বুড়ো হয়ে যাবে। কোনো উৎসই বিষয়টির মীমাংসা করেনি, এ লেখাও করছে না।"
          },
          {
            "en": "Two smaller notes sit in al-Qurtubi's passage. He relays al-Qushayri: afterwards Allah changes the states and descriptions of the people of Paradise as He wills, so, on his note, the greying is not their lasting condition. And he quotes az-Zamakhshari's anecdote, found in some book, of a man whose dark hair turned white in a single night after a dream of the Resurrection. It is a story, not a proof, and nothing here rests on it.",
            "bn": "কুরতুবীর আলোচনায় ছোট আরও দুটি কথা আছে। তিনি কুশাইরীর বক্তব্য আনেন: পরে আল্লাহ জান্নাতবাসীদের অবস্থা আর বৈশিষ্ট্য নিজের ইচ্ছামতো বদলে দেবেন। তাঁর এ কথা অনুযায়ী চুল পাকা তাদের স্থায়ী অবস্থা নয়। আর তিনি উদ্ধৃত করেন যামাখশারীর একটি ঘটনা, যা তিনি কোনো এক বইয়ে পেয়েছিলেন: কিয়ামতের স্বপ্ন দেখে এক লোকের কালো চুল এক রাতেই সাদা হয়ে যায়। এটা গল্প, প্রমাণ নয়, আর এখানে কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of Every Thousand",
          "bn": "প্রতি হাজার থেকে"
        },
        "p": [
          {
            "en": "Ibn Kathir, al-Qurtubi and al-Baghawi all place the greying at a single moment: when Adam (AS) is told to send forth the party of the Fire. The fullest account is a hadith of al-Bukhari from Abu Sa'id al-Khudri, quoted at length in this collection under 22:2, in which Allah commands Adam to bring out 999 of every thousand. In that narration the moment is also when, in the narration's words, \"a child will have grey hair\" (Sahih al-Bukhari 4741). Al-Qurtubi and Ibn Kathir both refer back to the opening of al-Hajj.",
            "bn": "ইবন কাসীর, কুরতুবী আর বাগাভী তিনজনই চুল পাকার ঘটনাকে রাখেন একটি মুহূর্তে: যখন আদম (আঃ)-কে বলা হবে জাহান্নামের দলকে বের করে পাঠাতে। এর সবচেয়ে পূর্ণাঙ্গ বিবরণ আবূ সাঈদ খুদরী (রাঃ) থেকে বুখারীর একটি হাদীসে, যার বড় অংশ এ সংকলনে ২২:২ আয়াতের আলোচনায় উদ্ধৃত আছে। সেখানে আল্লাহ আদম (আঃ)-কে প্রতি হাজার থেকে ৯৯৯ জনকে বের করার আদেশ দেন। ওই বর্ণনায় সে মুহূর্তটিই সেই সময়, যখন \"ইয়াশীবুল ওয়ালীদ\", শিশুর চুল পেকে যাবে (আমাদের অনুবাদ) (সহীহ বুখারী ৪৭৪১)। কুরতুবী ও ইবন কাসীর দুজনেই সূরা হাজ্জের শুরুর আলোচনার দিকে ইঙ্গিত করেন।"
          },
          {
            "en": "At-Tabari brings the scene through 'Abdullah ibn Mas'ud, as words the Companion used to say, not as words of the Prophet ﷺ. The chain runs through ad-Dahhak, and at-Tabari opens it with I was told, without naming who told him. Ibn Mas'ud described Adam (AS) being called, the thousand counted out, and the party driven towards the Fire, and he closed with a line of his own: fa-yashibu hunalika kullu walid, \"and there every child turns grey\" (our translation).",
            "bn": "তাবারী দৃশ্যটি আনেন আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর সূত্রে, সাহাবীর নিজের বলা কথা হিসেবে, নবী ﷺ-এর বাণী হিসেবে নয়। সনদটি দাহহাকের মাধ্যমে এসেছে, আর তাবারী তা শুরু করেছেন 'আমাকে বলা হয়েছে' দিয়ে, কে বলেছেন তার নাম না নিয়ে। ইবন মাসউদ (রাঃ) বর্ণনা করেছেন আদম (আঃ)-কে ডাকা, হাজার থেকে গুনে আলাদা করা আর দলটিকে জাহান্নামের দিকে হাঁকিয়ে নেওয়ার কথা। শেষ করেছেন নিজের একটি বাক্যে: ফাইয়াশীবু হুনালিকা কুল্লু ওয়ালীদ, \"আর সেখানে প্রতিটি শিশুর চুল পেকে যায়\" (আমাদের অনুবাদ)।"
          },
          {
            "en": "Ibn Kathir also relays, from at-Tabarani, a report through Ibn 'Abbas that the Prophet ﷺ recited this very verse and spoke of the same moment. Ibn Kathir himself calls it gharib, strange in its transmission, so it is mentioned here only and not quoted. Apart from al-Bukhari's hadith, which belongs to 22:2 and which the commentators point to rather than quote, none of the commentaries fetched for this verse attaches a sound hadith to 73:17 itself.",
            "bn": "ইবন কাসীর তাবারানী থেকে ইবন আব্বাস (রাঃ)-এর সূত্রে একটি বর্ণনাও আনেন, যেখানে বলা হয়েছে নবী ﷺ এই আয়াতটিই তিলাওয়াত করেছিলেন এবং ওই একই মুহূর্তের কথা বলেছিলেন। ইবন কাসীর নিজেই একে গরীব বলেছেন, অর্থাৎ বর্ণনাসূত্রের দিক থেকে বিরল ও অপরিচিত। তাই এখানে কেবল এর উল্লেখ, উদ্ধৃতি নয়। বুখারীর হাদীসটি ২২:২ আয়াতের সঙ্গে সম্পর্কিত, আর মুফাসসিররা সেদিকে কেবল ইঙ্গিত করেন। এটি বাদ দিলে এ আয়াতের জন্য আনা কোনো তাফসীরই ৭৩:১৭ আয়াতের সঙ্গে সরাসরি কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Said to Deniers, Heard by All",
          "bn": "অস্বীকারকারীদের উদ্দেশে, সবার কানে"
        },
        "p": [
          {
            "en": "The verse describes what the text describes: a question put to the Makkans who were denying the Messenger ﷺ, after the example of Pharaoh, about a Day still to come. It names no one living and licenses nothing against any person or community today. Nor does the count of 999 give anyone the right to say who among the living belongs to it. That judgement is Allah's alone. At-Tabari and Ma'arif al-Qur'an both read the verse as addressed to the deniers of Makka. It is a question for whoever hears it, not a verdict to press against others.",
            "bn": "আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু এর শব্দে আছে: ফেরাউনের দৃষ্টান্তের পর রসূল ﷺ-কে অস্বীকারকারী মক্কাবাসীদের সামনে রাখা একটি প্রশ্ন, এখনো আসেনি এমন এক দিন সম্পর্কে। এ আয়াত কোনো জীবিত মানুষের নাম নেয় না। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতিও দেয় না। ৯৯৯-এর হিসাবও কাউকে এ অধিকার দেয় না যে জীবিতদের মধ্যে কে সেই দলে, তা সে বলে দেবে। সে ফয়সালা কেবল আল্লাহর। তাবারী আর মাআরিফুল কুরআন দুজনেই আয়াতটিকে পড়েন মক্কার অস্বীকারকারীদের উদ্দেশে বলা কথা হিসেবে। যে শুনছে, প্রশ্নটা তার নিজের জন্য। অন্যের বিরুদ্ধে খাড়া করার রায় এটা নয়।"
          },
          {
            "en": "Around the verse, the surah builds the Day in stages. In 73:14 the earth and the mountains convulse and the mountains become loose sand; in 73:18 the sky is split apart by it. As-Sa'di gathers the picture: a Day whose matter is fearful and whose measure is great, which greys children and melts the great solid things. And 73:11 has already said, leave Me with the deniers. The question of 73:17 sits between, asking each listener what his own safety for that Day is built on, while there is still time to answer it.",
            "bn": "আয়াতের চারপাশে সূরাটি ধাপে ধাপে দিনটির ছবি আঁকে। ৭৩:১৪ আয়াতে জমিন আর পাহাড় কেঁপে ওঠে, পাহাড় হয়ে যায় ঝুরঝুরে বালুর স্তূপ। ৭৩:১৮ আয়াতে সেদিনের কারণে আকাশ ফেটে যায়। সা'দী পুরো ছবিটা এক জায়গায় আনেন: যে দিনের ব্যাপার ভয়ংকর, যার মর্যাদা বিশাল, যা শিশুদের চুল পাকিয়ে দেয় আর বড় বড় কঠিন বস্তুকে গলিয়ে দেয়। আর ৭৩:১১ আয়াত আগেই বলে দিয়েছে, অস্বীকারকারীদের ব্যাপার আমার উপর ছেড়ে দাও। ৭৩:১৭ আয়াতের প্রশ্ন বসে আছে এর মাঝখানে। প্রত্যেক শ্রোতাকে জিজ্ঞেস করছে, সেদিনের জন্য তার নিজের নিরাপত্তা কীসের উপর দাঁড়িয়ে, যতক্ষণ উত্তর দেওয়ার সময় আছে।"
          }
        ]
      }
    ]
  },
  "73:18": {
    "sections": [
      {
        "h": {
          "en": "One Small Word After Munfatir",
          "bn": "মুনফাতিরের পরের ছোট্ট শব্দ"
        },
        "p": [
          {
            "en": "As-sama'u munfatirun bihi, kana wa'duhu maf'ula: the sky is split by it; the promise is ever fulfilled. Six Arabic words make two sentences. The verse before, 73:17, asked how those who disbelieve will guard themselves against a Day that turns children grey, and it has its own reflection. This verse stays with the same Day. Al-Baghawi marks the join: He then described the terror of that Day, he says, and said that the sky is split by it. From small heads turning white, the listener is made to look up.",
            "bn": "আস-সামাউ মুনফাতিরুম বিহি, কানা ওয়া'দুহু মাফউলা: তাতে আকাশ ফেটে যাবে, ওয়াদা পূরণ হয়েই থাকে। ছয়টি আরবি শব্দে দুটি বাক্য। আগের আয়াত ৭৩:১৭ প্রশ্ন করেছিল, যারা অবিশ্বাস করে তারা সেই দিন থেকে নিজেদের বাঁচাবে কীভাবে, যে দিন শিশুদের চুল পাকিয়ে দেয়। সে আয়াতের আলোচনা আলাদা আছে। এ আয়াতও সেই একই দিনের কথা বলে। বাগাভী জোড়াটা দেখিয়ে দেন: এরপর তিনি সেই দিনের ভয়াবহতার বর্ণনা দিয়ে বললেন, তাতে আকাশ ফেটে যাবে। ছোট ছোট মাথা সাদা হওয়ার দৃশ্য থেকে শ্রোতার চোখ এবার উপরে ওঠে।"
          },
          {
            "en": "On the word munfatir the commentators stand close together. Al-Qurtubi explains it as cracked open, mutashaqqiqa; the Muyassar says mutasaddi'a, fractured; at-Tabari uses both. As-Sa'di adds what goes with it: the sky splits by it, and its stars scatter by it. They part over the short word that follows, bihi, which is only the letter ba and a pronoun. What is the ba doing here, and what does the pronoun point to? Most of what they say about the first sentence is an answer to one of those two questions.",
            "bn": "মুনফাতির শব্দটি নিয়ে তাফসীরকারদের কথা প্রায় এক। কুরতুবী অর্থ করেন মুতাশাক্কিকা, ফেটে যাওয়া। মুয়াসসার বলে মুতাসাদ্দিআ, চিড় ধরা। তাবারী দুটি শব্দই আনেন। সা'দী জানান সঙ্গে আর কী ঘটবে: তাতে আকাশ ফাটবে, আর তাতে তার তারাগুলো ঝরে ছড়িয়ে পড়বে। মতভেদ শুরু হয় এর পরের ছোট্ট শব্দ বিহি নিয়ে, যেখানে আছে শুধু বা হরফ আর একটি সর্বনাম। বা এখানে কী অর্থ দিচ্ছে? সর্বনামটি কার দিকে ফেরে? প্রথম বাক্য নিয়ে তাঁরা যা বলেছেন, তার বেশির ভাগই এ দুই প্রশ্নের কোনো একটির জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "In It or Because of It",
          "bn": "সেই দিনে, নাকি সেই দিনের কারণে"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens with time. Bihi, he says, means fihi, in it: on that Day, because of its terror. He calls this the best of what has been said about the phrase. He also records another view, that bihi means lahu, for that Day. To support it he points to ordinary speech, where a person may say he did something bi-hurmatika or li-hurmatika, out of regard for you. The ba, the lam and the word fi, he explains, are close to each other in a place like this. His proof is 21:47, where the scales are set li-yawmi l-qiyama, which he reads here as on the Day of Resurrection.",
            "bn": "কুরতুবী শুরু করেন সময় দিয়ে। তাঁর কথায়, বিহি মানে ফীহি, তার মধ্যে: অর্থাৎ সেই দিনে, সেই দিনের ভয়াবহতার কারণে। এ কথাটিকেই তিনি বলেন এ প্রসঙ্গে বলা সবচেয়ে সুন্দর কথা। আরেকটি মতও তিনি আনেন, বিহি মানে লাহু, সেই দিনের জন্য। এর পক্ষে তিনি দেখান মুখের ভাষা। কেউ বলতে পারে, কাজটা করেছি বিহুরমাতিকা বা লিহুরমাতিকা, দুটোরই মানে আপনার সম্মানে। তাঁর ব্যাখ্যা, এমন জায়গায় বা, লাম আর ফী কাছাকাছি অর্থ দেয়। প্রমাণ হিসেবে তিনি আনেন ২১:৪৭ আয়াত। সেখানে দাঁড়িপাল্লা বসানো হবে লি-ইয়াওমিল কিয়ামাহ, আর এখানে তিনি এর অর্থ করেন কিয়ামতের দিনে।"
          },
          {
            "en": "Ibn Kathir gives the cause instead. From al-Hasan and Qatada he reports bi-sababihi, because of it, from its severity and its terror. The Muyassar holds time and cause together: the sky is fractured on that Day, for the severity of its terror. Al-Qurtubi lists one more view in this family, that the pronoun means the matter itself, so that the sky is split by the very thing that makes the children grey. Heard that way, 73:17 and 73:18 share a single cause, which whitens hair below and breaks the sky above.",
            "bn": "ইবন কাসীর সামনে আনেন কারণ। হাসান ও কাতাদা থেকে তিনি বর্ণনা করেন বিসাবাবিহি, অর্থাৎ সেই দিনের কারণে, তার কঠোরতা আর ভয়াবহতায়। মুয়াসসার সময় আর কারণ দুটোই একসঙ্গে রাখে: সেই দিনে আকাশে ফাটল ধরবে, তার ভয়াবহতার তীব্রতায়। এ ধারার আরও একটি মত কুরতুবী উল্লেখ করেন। সর্বনামটি ফেরে খোদ ব্যাপারটির দিকে, অর্থাৎ যা শিশুদের চুল পাকায়, তাতেই আকাশ ফাটে। এভাবে শুনলে ৭৩:১৭ আর ৭৩:১৮ আয়াতের পেছনে কারণ একটাই। নিচে তা চুল সাদা করে, উপরে তা আকাশ ফাটায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Loaded Until It Breaks",
          "bn": "ভারে ভেঙে পড়া আকাশ"
        },
        "p": [
          {
            "en": "At-Tabari begins with weight. In his paraphrase the sky is muthqala, weighed down, by that Day, fractured and cracked open. Among those he then names, Mujahid and 'Ikrima say: weighed down by it. Qatada says: weighed down by it, that Day. Al-Hasan appears more than once. Once he says muqara muthqala, loaded and weighed down; in another report, muthqala mahzuna, weighed down and sorrowful, on the Day of Resurrection. On this reading the Day is pictured as a burden, and the sky as the thing that has to bear it.",
            "bn": "তাবারী শুরু করেন ভার দিয়ে। তাঁর ভাষায় আকাশ সেই দিনের ভারে মুসকালা, অর্থাৎ ভারাক্রান্ত, তাতে চিড় ধরেছে, তা ফেটে গেছে। এরপর তিনি যাঁদের নাম বলেন, তাঁদের মধ্যে মুজাহিদ ও ইকরিমা বলেন, তার ভারে ভারাক্রান্ত। কাতাদা বলেন, সেই দিন তার ভারে ভারাক্রান্ত। হাসানের কথা এসেছে একাধিকবার। এক বর্ণনায় তিনি বলেন মূকারা মুসকালা, বোঝাই আর ভারাক্রান্ত। আরেক বর্ণনায় মুসকালা মাহযূনা, কিয়ামতের দিনে ভারাক্রান্ত আর বিষণ্ন। এ ব্যাখ্যায় দিনটি যেন এক বোঝা, আর আকাশকে তা বইতে হয়।"
          },
          {
            "en": "Al-Qurtubi records the same view under it is said, and he joins the weight to the break: weighed down with a heaviness that leads to its splitting, because of how great the Day is upon it and how it dreads the Day's arrival. He compares 7:187, where the Hour is heavy in the heavens and the earth; the senses of that heaviness are set out in the reflection on 7:187. Al-Hasan's sorrowful and al-Qurtubi's dread both speak of the sky as if it felt something. Neither of them explains how, and this page does not try to.",
            "bn": "একই মত কুরতুবী আনেন 'বলা হয়' কথাটি দিয়ে, আর ভারের সঙ্গে ফাটলকে জুড়ে দেন: এমন ভারে ভারাক্রান্ত, যা তাকে ফাটিয়ে ছাড়ে। কারণ দিনটি তার উপর বিরাট, আর আকাশ সে দিনটি আসার ভয়ে ভীত। তুলনায় তিনি আনেন ৭:১৮৭ আয়াত, যেখানে কিয়ামতের সময়টি আসমান ও জমিনে ভারী। সেই ভার বলতে কী বোঝায়, তা ৭:১৮৭ আয়াতের আলোচনায় আছে। হাসানের 'বিষণ্ন' আর কুরতুবীর 'ভীত', দুটি কথাই আকাশের কথা এমনভাবে বলে, যেন তার অনুভূতি আছে। কীভাবে, তা তাঁদের কেউ বুঝিয়ে বলেননি। এখানেও সে চেষ্টা করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Filled, in Another Tongue",
          "bn": "হাবশার ভাষায় ভরে ওঠা"
        },
        "p": [
          {
            "en": "Beside the weight at-Tabari sets a second picture, fullness. Through 'Ikrima he reports from Ibn 'Abbas (RA) that munfatirun bihi means mumtali'a bihi, filled with it, and the report adds that this is in the tongue of Abyssinia. He then gives the same gloss by another chain that stops at 'Ikrima, with the note that it was not heard from Ibn 'Abbas. So two glosses are reported from 'Ikrima: weighed down by it, and filled with it. At-Tabari lists both without comparing them. A thing overfull and a thing overloaded are not far apart, but that remark is this page's, not his.",
            "bn": "ভারের পাশে তাবারী আরেকটি ছবি রাখেন, ভরে ওঠার ছবি। ইকরিমার সূত্রে তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, মুনফাতিরুম বিহি মানে মুমতালিআ বিহি, তাতে ভরা। বর্ণনায় আরও আছে, এ অর্থ হাবশার ভাষায়। এরপর একই অর্থ তিনি আনেন আরেক সনদে, যা ইকরিমা পর্যন্ত গিয়ে থামে। সেখানে বলা আছে, কথাটি ইবন আব্বাস থেকে শোনা নয়। ফলে ইকরিমা থেকে দুটি অর্থই বর্ণিত: তার ভারে ভারাক্রান্ত, আর তাতে ভরা। তাবারী দুটিই উল্লেখ করেন, তুলনা করেন না। উপচে পড়া আর অতিরিক্ত বোঝাই হওয়া খুব দূরের কথা নয়, তবে এ মন্তব্য এই লেখার, তাঁর নয়।"
          },
          {
            "en": "Ibn Zayd, also in at-Tabari, leaves the small word alone and names the time. This is the Day of Resurrection, he says: it made the children grey, and it is the Day when the sky splits. Then he recited 82:1, when the sky breaks apart, and said that all of this is the Day of Resurrection. The verb there, infatarat, comes from the same root as munfatir. So he reads the grey heads and the broken sky together, as belonging to one and the same Day.",
            "bn": "তাবারীর বর্ণনাতেই ইবন যায়দ ছোট শব্দটি নিয়ে কিছু বলেন না, তিনি সময়টা চিনিয়ে দেন। তাঁর কথা, এ হলো কিয়ামতের দিন। এ দিন শিশুদের চুল পাকিয়ে দিল, আর এ দিনেই আকাশ ফাটবে। তারপর তিনি ৮২:১ আয়াত পড়লেন, যখন আকাশ বিদীর্ণ হবে, আর বললেন, এ সবই কিয়ামতের দিন। সেখানকার ক্রিয়া ইনফাতারাত আর এখানকার মুনফাতির একই ধাতু থেকে আসা। অর্থাৎ পাকা চুল আর ফাটা আকাশকে তিনি একসঙ্গে পড়েন, একই দিনের কথা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Pronoun Means Allah",
          "bn": "সর্বনাম যদি আল্লাহর দিকে ফেরে"
        },
        "p": [
          {
            "en": "Another view turns the pronoun towards Allah. Al-Qurtubi reports it as split by Allah, meaning by His command. Al-Baghawi reports that it returns to the Lord, meaning by His command and the awe of Him. Ibn Kathir knows this view too. It is related, he says, from Ibn 'Abbas (RA) and Mujahid, but it is not strong, because no mention of Him has come here. His reason concerns the wording: what the pronoun can point back to. That the sky splits at Allah's command is something al-Qurtubi himself says in explaining 82:1.",
            "bn": "আরেকটি মত সর্বনামটিকে আল্লাহর দিকে ফেরায়। কুরতুবীর বর্ণনায় এর অর্থ, আল্লাহর দ্বারা বিদীর্ণ, অর্থাৎ তাঁর হুকুমে। বাগাভীর বর্ণনায় সর্বনামটি রবের দিকে ফেরে, অর্থাৎ তাঁর হুকুমে আর তাঁর প্রতি সম্ভ্রমে। ইবন কাসীরও এ মতের কথা জানান। তিনি বলেন, এটি ইবন আব্বাস (রাঃ) ও মুজাহিদ থেকে বর্ণিত, তবে মতটি শক্তিশালী নয়, কারণ এখানে আল্লাহর কোনো উল্লেখ আসেনি। ইবন কাসীরের আপত্তি শব্দের গাঁথুনি নিয়ে: সর্বনামটি কার দিকে ফিরতে পারে। আকাশ যে আল্লাহর হুকুমেই ফাটবে, সে কথা কুরতুবী নিজেই বলেছেন ৮২:১ আয়াতের ব্যাখ্যায়।"
          },
          {
            "en": "Two more explanations are recorded. Al-Baghawi's own first gloss is that the sky cracks open for the descent of the angels, and he takes bihi as in that place. At-Tabari's first report, by a single chain and with no grading from him, is given as words of Ibn 'Abbas (RA), not as a saying of the Prophet ﷺ: the sky cracks when the Merciful, Mighty and Majestic, descends. The report says nothing of how, and nothing is added to it here. The sending down of the angels is told in 25:25. All of this is the unseen, known only as far as it has been told.",
            "bn": "আরও দুটি ব্যাখ্যা বর্ণিত আছে। বাগাভীর নিজের প্রথম ব্যাখ্যা, ফেরেশতাদের নেমে আসার জন্য আকাশ ফাটবে। বিহি বলতে তিনি বোঝেন সেই জায়গায়। তাবারীর প্রথম বর্ণনাটি এসেছে একটিমাত্র সনদে, আর তিনি এর মান নিয়ে কিছু বলেননি। সেটি ইবন আব্বাস (রাঃ)-এর কথা হিসেবে বর্ণিত, নবী ﷺ-এর হাদীস হিসেবে নয়: আকাশ ফাটবে, যখন মহাপরাক্রমশালী ও মহিমান্বিত রহমান অবতরণ করবেন। কীভাবে, বর্ণনায় তা নেই, তাই এখানেও কিছু যোগ করা হলো না। ফেরেশতাদের নামিয়ে দেওয়ার কথা আছে ২৫:২৫ আয়াতে। এ সবই গায়েবের বিষয়। যতটুকু জানানো হয়েছে, আমাদের জানা ততটুকুই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sky as a Ceiling",
          "bn": "আকাশ যখন ঘরের ছাদ"
        },
        "p": [
          {
            "en": "In 82:1 and 84:1 the sky takes feminine verbs, infatarat and inshaqqat. Here the word is munfatir, not the feminine munfatira, and the commentators stop to ask why. Al-Qurtubi quotes Abu 'Amr ibn al-'Ala': it was not said as munfatira because the word is being used in the sense of as-saqf, the roof, as you say of a ceiling, this is the sama' of the house. He follows it with 21:32, where Allah made the sky a guarded roof. At-Tabari gives the same reason: whoever makes the word masculine turns it towards the roof.",
            "bn": "৮২:১ আর ৮৪:১ আয়াতে আকাশের সঙ্গে এসেছে স্ত্রীলিঙ্গের ক্রিয়া, ইনফাতারাত আর ইনশাক্কাত। অথচ এখানে শব্দটি মুনফাতির, স্ত্রীলিঙ্গের মুনফাতিরাহ নয়। কেন, সে প্রশ্নে তাফসীরকারেরা থামেন। কুরতুবী আবু আমর ইবনুল আলার কথা আনেন: মুনফাতিরাহ বলা হয়নি, কারণ শব্দটি এখানে সাকফ বা ছাদ অর্থে এসেছে। ঘরের ছাদ দেখিয়েও তো বলা হয়, এটা ঘরের সামা। এর পরেই তিনি আনেন ২১:৩২ আয়াত, যেখানে আল্লাহ আকাশকে করেছেন সুরক্ষিত ছাদ। তাবারীও একই কারণ দেন: যিনি শব্দটিকে পুংলিঙ্গ ধরেন, তিনি একে ছাদের অর্থে নেন।"
          },
          {
            "en": "At-Tabari's starting point is simpler still: the Arabs make the word both masculine and feminine. Al-Farra' says so too, in al-Qurtubi. At-Tabari also allows that sama' may be one of those nouns in which the feminine and the masculine are not set apart. Both commentators bring a line of poetry, with a small difference in its second half, in which the poet says that if the sky, masculine here, had raised a people up to itself, his own people would have joined the sky and the clouds. The point is modest. Nobody here calls the wording irregular; they show that Arabic speakers already talked this way.",
            "bn": "তাবারীর গোড়ার কথাটা আরও সহজ: আরবরা শব্দটিকে পুংলিঙ্গ আর স্ত্রীলিঙ্গ দুভাবেই ব্যবহার করে। কুরতুবীর উদ্ধৃতিতে ফাররাও তা-ই বলেন। তাবারী আরেকটি সম্ভাবনাও রাখেন। সামা হয়তো সেসব বিশেষ্যের একটি, যেগুলোতে স্ত্রীলিঙ্গ আর পুংলিঙ্গ আলাদা করা হয় না। দুজনেই কবিতার একটি চরণ আনেন, যার দ্বিতীয় অংশে সামান্য তফাত আছে। সেখানে আকাশ পুংলিঙ্গ। কবি বলেন, আকাশ যদি কোনো কওমকে নিজের কাছে তুলে নিত, তবে তাঁর লোকেরাও গিয়ে মিশত আকাশ আর মেঘের সঙ্গে। কথাটা ছোট। এখানে কেউ আয়াতের শব্দকে নিয়মের বাইরে বলেননি, বরং দেখিয়েছেন আরবদের মুখে এমন ব্যবহার আগে থেকেই ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Like Locusts, Like a Nursing Mother",
          "bn": "পঙ্গপাল আর দুধের শিশুর মায়ের মতো"
        },
        "p": [
          {
            "en": "Al-Qurtubi then passes on two explanations from Abu 'Ali. In the first, the sky belongs with three other phrases of the Qur'an: the scattered locusts of 54:7, the green tree of 36:80 and the uprooted palm trunks of 54:20. He gives only the list. What the three share, as this page reads it, is a noun that gathers many under one word, followed by a masculine adjective. The reflections on 36:80 and 54:20 explain how such nouns can go either way, so that the same palm trunks are khawiya, with the feminine ending, in 69:7. The sky, on this view, is simply one more of them.",
            "bn": "এরপর কুরতুবী আবু আলীর দুটি ব্যাখ্যা আনেন। প্রথমটিতে আকাশ বসে কুরআনের আরও তিনটি কথার পাশে: ৫৪:৭ আয়াতের ছড়িয়ে পড়া পঙ্গপাল, ৩৬:৮০ আয়াতের সবুজ গাছ আর ৫৪:২০ আয়াতের উপড়ে পড়া খেজুরের কাণ্ড। তিনি শুধু তালিকাটুকুই দেন। এই লেখার পাঠে তিনটির মিল এখানে: প্রতিটিতে এমন বিশেষ্য আছে, যা এক শব্দে অনেককে বোঝায়, আর তার পরের বিশেষণ পুংলিঙ্গ। এমন বিশেষ্য কীভাবে দুদিকেই যেতে পারে, তা আছে ৩৬:৮০ ও ৫৪:২০ আয়াতের আলোচনায়। তাই ৬৯:৭ আয়াতে একই খেজুরের কাণ্ড এসেছে স্ত্রীলিঙ্গের খাওয়িয়াহ শব্দে। এ মতে আকাশও এ রকম আরেকটি শব্দ।"
          },
          {
            "en": "In the second, munfatir tells what the sky has rather than what it does: as-sama'u dhatu nfitar, the sky is a thing with a splitting to it. Abu 'Ali's comparison is the Arabic for a nursing mother, imra'a murdi', explained as dhatu irda', one who has nursing to do; it needs no feminine ending. Why 22:2 does use the ending, murdi'a, is explained in the reflection there. Al-Qurtubi chooses none of these explanations over the others. Whichever is taken, what the verse announces stays the same. The care spent on one missing letter shows, to this page, how closely it was heard.",
            "bn": "দ্বিতীয় ব্যাখ্যায় মুনফাতির জানায় আকাশের কী আছে, আকাশ কী করছে তা নয়: আস-সামাউ যাতু ইনফিতার, আকাশ এমন, যার মধ্যে ফাটল আছে। আবু আলী তুলনা করেন দুধের শিশুর মায়ের সঙ্গে। আরবিতে তাকে বলে ইমরাআতুন মুরদি', যার ব্যাখ্যা যাতু ইরদা', দুধ খাওয়ানো যার কাজ। তাতে স্ত্রীলিঙ্গের চিহ্ন লাগে না। ২২:২ আয়াতে কেন চিহ্নসহ মুরদিআহ এসেছে, তা সেখানকার আলোচনায় আছে। কুরতুবী এসব ব্যাখ্যার কোনোটিকে বাকিগুলোর উপরে রাখেন না। যেটিই নেওয়া হোক, আয়াতের খবর বদলায় না। একটি অক্ষর না থাকা নিয়ে এত যত্ন দেখে এই লেখার মনে হয়, আয়াতটি কত মন দিয়েই না শোনা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Promise, and of What?",
          "bn": "ওয়াদা কার, আর কিসের?"
        },
        "p": [
          {
            "en": "Then the second sentence: kana wa'duhu maf'ula, where the pronoun can be His or its. At-Tabari reads it as Allah's promise. What Allah has promised to do is done, because He does not break His promise, and what He promised here is to bring about the Day when children turn grey. He then turns to his readers: so beware of that Day, O people, for it will come without any doubt. Ibn Kathir words it as the promise of this Day, which will happen with no way round it. The Muyassar names both: Allah's promise that this Day will come. The certainty is the same either way.",
            "bn": "এবার দ্বিতীয় বাক্য: কানা ওয়া'দুহু মাফউলা। এখানে সর্বনামটির অর্থ হতে পারে তাঁর, আবার তার। তাবারী একে পড়েন আল্লাহর ওয়াদা হিসেবে। আল্লাহ যা করার ওয়াদা করেছেন তা হয়েই থাকে, কারণ তিনি ওয়াদা ভাঙেন না। আর এখানে তাঁর ওয়াদা হলো সেই দিনটি আনা, যেদিন শিশুদের চুল পেকে যাবে। এরপর তিনি পাঠকদের দিকে ফেরেন: অতএব হে মানুষ, সেই দিনকে ভয় করে সাবধান হও, তা নিঃসন্দেহে আসবেই। ইবন কাসীর বলেন এই দিনের ওয়াদা, যা ঘটবেই, এড়িয়ে যাওয়ার পথ নেই। মুয়াসসার দুটোই বলে: সেই দিনটি আসার ব্যাপারে আল্লাহর ওয়াদা। যেভাবেই পড়া হোক, নিশ্চয়তা একই।"
          },
          {
            "en": "Al-Qurtubi spells out the content: the promise of the Resurrection, the reckoning and the recompense, which will be, with no doubt in it and no failing. As-Sa'di says that it must occur and that nothing stands in its way. Al-Qurtubi ends with a different voice. Muqatil took the promise to be that Allah would make His religion prevail over all religion, which makes the sentence about His religion and not about the Day. Al-Qurtubi adds no comment to it. None of the commentaries read here attaches a hadith of the Prophet ﷺ to this verse, or an occasion for its coming down.",
            "bn": "ওয়াদায় কী আছে, কুরতুবী তা খুলে বলেন: পুনরুত্থান, হিসাব আর প্রতিদানের ওয়াদা। তা হবেই, তাতে সন্দেহ নেই, খেলাফও নেই। সা'দী বলেন, এটি ঘটতেই হবে, মাঝখানে দাঁড়ানোর মতো কোনো বাধা নেই। কুরতুবী শেষ করেন ভিন্ন এক কথা দিয়ে। মুকাতিলের মতে ওয়াদাটি হলো, আল্লাহ তাঁর দ্বীনকে সব দ্বীনের উপর বিজয়ী করবেন। এতে বাক্যটি সেই দিন নিয়ে নয়, তাঁর দ্বীন নিয়ে। কুরতুবী এর উপর কোনো মন্তব্য করেন না। এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস বা নাযিলের কোনো উপলক্ষ জুড়ে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Certainty, in Prostration",
          "bn": "সিজদায় উচ্চারিত একই নিশ্চয়তা"
        },
        "p": [
          {
            "en": "The word maf'ul is heard again in 17:108, in another mood. People who had been given knowledge hear the Qur'an, fall down in prostration and say: glory be to our Lord, the promise of our Lord is surely fulfilled. As-Sa'di explains their words as the promise of resurrection and of recompense for deeds, with no failing in it and no doubt, which is close to what al-Qurtubi says here. In this surah the sentence is a warning. There it is praise, and 17:109 adds their tears. Setting the two side by side is this page's own step.",
            "bn": "মাফউল শব্দটি আবার শোনা যায় ১৭:১০৮ আয়াতে, অন্য এক সুরে। যাঁদের জ্ঞান দেওয়া হয়েছিল, তাঁরা কুরআন শুনে সিজদায় লুটিয়ে পড়েন আর বলেন: আমাদের রব পবিত্র, আমাদের রবের ওয়াদা অবশ্যই পূরণ হয়। সা'দী তাঁদের কথার ব্যাখ্যা করেন পুনরুত্থান আর আমলের প্রতিদানের ওয়াদা দিয়ে, যাতে খেলাফ নেই, সন্দেহও নেই। কুরতুবী এখানে যা বলেছেন, তা এর খুব কাছাকাছি। এই সূরায় বাক্যটি সতর্কবাণী। সেখানে তা প্রশংসা, আর ১৭:১০৯ আয়াত তার সঙ্গে যোগ করে তাঁদের চোখের পানি। আয়াত দুটি পাশাপাশি রাখা এই লেখার নিজের কাজ।"
          },
          {
            "en": "So the verse can be carried both ways, as a warning and as praise. It describes what will happen to the sky. It gives no date and no account of the heavens for science to test, and it licenses nothing against any living person or community. A frightened reader is not left without hope: the next verse, 73:19, calls this a reminder and keeps a road to his Lord open to whoever wishes. A person who believes the promise can start small today: return what is owed, mend one quarrel, pray the next prayer on time. Then, with the forehead on the ground, let the heart say what they said.",
            "bn": "আয়াতটি তাই দুভাবেই মনে রাখা যায়, সতর্কবাণী হিসেবে আর প্রশংসা হিসেবে। আকাশের কী হবে, আয়াত সে কথাই জানায়। এতে কোনো তারিখ নেই, বিজ্ঞান দিয়ে যাচাই করার মতো মহাকাশের বিবরণও নেই। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। ভয় পাওয়া পাঠককেও আয়াত আশাহীন রেখে যায় না। পরের আয়াত ৭৩:১৯ একে বলে উপদেশ, আর যে চায় তার জন্য নিজের রবের দিকে পথ খোলা রাখে। ওয়াদায় যার বিশ্বাস আছে, সে আজই ছোট কিছু দিয়ে শুরু করতে পারে: কারও পাওনা ফিরিয়ে দেওয়া, একটা ঝগড়া মিটিয়ে ফেলা, পরের নামাযটা সময়মতো পড়া। তারপর কপাল মাটিতে রেখে অন্তর বলুক সেই কথাই, যা তাঁরা বলেছিলেন।"
          }
        ]
      }
    ]
  },
  "73:20": {
    "sections": [
      {
        "h": {
          "en": "The Surah Ends with Knowing",
          "bn": "সূরার শেষ কথা: তিনি জানেন"
        },
        "p": [
          {
            "en": "The last verse of al-Muzzammil runs to 78 Arabic words, far longer than any verse before it in the surah, and it opens on a statement rather than a command: inna rabbaka ya'lamu, your Lord knows. At-Tabari reads it as Allah telling His Prophet ﷺ that He knows he stands in prayer for nearly two thirds of the night, and for half of it and a third. The opening verses had set the measure; this verse reports how the measure was lived.",
            "bn": "সূরা মুযযাম্মিলের শেষ আয়াতে আরবি শব্দ ৭৮টি। সূরার আগের যেকোনো আয়াতের চেয়ে এটি অনেক দীর্ঘ। অথচ শুরু হয় কোনো হুকুম দিয়ে নয়, একটি খবর দিয়ে: ইন্না রাব্বাকা ইয়া'লামু, তোমার রব জানেন। তাবারীর ব্যাখ্যায় আল্লাহ এখানে তাঁর নবী ﷺ-কে জানাচ্ছেন, তিনি জানেন যে নবী রাতের প্রায় দুই-তৃতীয়াংশ নামাজে দাঁড়িয়ে থাকেন, কখনো অর্ধেক, কখনো এক-তৃতীয়াংশ। সূরার শুরুর আয়াতগুলো মাপ বেঁধে দিয়েছিল। এই আয়াত জানায়, সেই মাপ বাস্তবে কীভাবে পালিত হয়েছিল।"
          },
          {
            "en": "Al-Muyassar spells out the variation: less than two thirds at one time, half at another, a third at another, with a group of Companions standing with him. Ibn Kathir says none of it was by design; they simply could not keep the exact command steadily. As-Sa'di links the surah's two ends: the opening commanded the Messenger, his community follows him in rulings, and here Allah records that he and a group of believers obeyed.",
            "bn": "মুয়াসসার এই ওঠানামা খুলে বলে: কখনো দুই-তৃতীয়াংশের কিছু কম, কখনো অর্ধেক, কখনো এক-তৃতীয়াংশ, আর সাহাবীদের একটি দল তাঁর সঙ্গে দাঁড়াতেন। ইবন কাসীরের মতে এর কিছুই ইচ্ছাকৃত ছিল না। আসলে নির্দেশিত মাপ তাঁরা নিয়মিত ধরে রাখতে পারছিলেন না। সা'দী সূরার দুই প্রান্ত জুড়ে দেন। শুরুতে হুকুম ছিল রাসূলের প্রতি, আর বিধানে উম্মত তাঁকেই অনুসরণ করে। এখানে আল্লাহ লিখে রাখছেন, তিনি এবং মুমিনদের একটি দল সে হুকুম মেনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Half and Third, Two Vowels",
          "bn": "নিসফ আর সুলুস: দুই হরকত"
        },
        "p": [
          {
            "en": "One small vowel changes the picture. At-Tabari reports that most readers of Medina and Basra read wa-nisfihi wa-thuluthihi in the genitive, joined to two thirds: you stand less than two thirds, and less than half and a third. Some readers of Mecca and most readers of Kufa read wa-nisfahu wa-thuluthahu in the accusative: you stand less than two thirds, and you stand half and a third. Al-Baghawi assigns the accusative to the people of Mecca and Kufa and the genitive to the rest. At-Tabari's verdict is that both are well-known readings, sound in meaning, and whoever reads either is right.",
            "bn": "একটিমাত্র হরকত ছবিটা বদলে দেয়। তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী পড়েছেন ওয়া নিসফিহী ওয়া সুলুসিহী, যের দিয়ে, দুই-তৃতীয়াংশের সঙ্গে জুড়ে। তখন অর্থ দাঁড়ায়: তুমি দুই-তৃতীয়াংশের কম দাঁড়াও, অর্ধেক আর এক-তৃতীয়াংশেরও কম। মক্কার কিছু কারী আর কুফার অধিকাংশ কারী পড়েছেন ওয়া নিসফাহু ওয়া সুলুসাহু, যবর দিয়ে। তখন অর্থ: তুমি দুই-তৃতীয়াংশের কম দাঁড়াও, আবার অর্ধেক ও এক-তৃতীয়াংশও দাঁড়াও। বাগাভী যবরের পাঠ দেন মক্কা ও কুফার লোকদের নামে, যেরের পাঠ বাকিদের নামে। তাবারীর রায়: দুটোই সুপরিচিত পাঠ, অর্থেও শুদ্ধ, যে কোনোটি পড়লেই পাঠক ঠিক।"
          },
          {
            "en": "Al-Qurtubi calls the genitive the reading of the general body of readers, chosen by Abu 'Ubayd and Abu Hatim, who tie it to the next phrase: if they could not keep count, how could they hit exactly half or a third? He names Ibn Kathir, the Meccan reader, and the Kufans for the accusative, and quotes al-Farra' calling it closer to correct, since after less than two thirds the verse names the lesser amounts themselves.",
            "bn": "কুরতুবীর বর্ণনায় যেরের পাঠ সাধারণ কারীদের পাঠ। আবু উবায়দ ও আবু হাতিম এটিকেই বেছে নিয়েছেন, আর যুক্তি টেনেছেন পরের বাক্য থেকে: যারা হিসাবই রাখতে পারে না, তারা ঠিক অর্ধেক বা এক-তৃতীয়াংশ দাঁড়াবে কীভাবে? যবরের পাঠ তিনি দেন মক্কার কারী ইবন কাসীর ও কুফাবাসীদের নামে। ফাররা এটিকে সঠিকের বেশি কাছাকাছি বলেছেন, কারণ দুই-তৃতীয়াংশের কম বলার পর আয়াত কম পরিমাণগুলোরই নাম নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hours Only He Can Count",
          "bn": "যে প্রহর গোনেন শুধু তিনি"
        },
        "p": [
          {
            "en": "Wallahu yuqaddiru al-layla wa-n-nahar: Allah measures the night and the day. Al-Qurtubi explains that He knows their true measures, while people know them only by estimate, where error enters. Then 'alima an lan tuhsuhu. Al-Qurtubi gives two senses: you could not know the true measures and stand by them, or you could not bear night prayer itself. He calls the first sounder, since the whole night was never made obligatory. At-Tabari takes the second, citing al-Hasan, Sa'id and Sufyan.",
            "bn": "ওয়াল্লাহু ইউকাদ্দিরুল লাইলা ওয়ান নাহার: আল্লাহই রাত ও দিনের মাপ ঠিক করেন। কুরতুবী বুঝিয়ে বলেন, প্রকৃত মাপ তিনিই জানেন। মানুষ জানে শুধু আন্দাজে, আর সেখানে ভুল ঢুকে পড়ে। এরপর আলিমা আন লান তুহসূহু। কুরতুবী এর দুটি অর্থ দেন। এক, প্রকৃত মাপ জেনে সেই অনুযায়ী দাঁড়ানো তোমাদের সাধ্যে নেই। দুই, রাতের নামাজই তোমরা বহন করতে পারবে না। প্রথম অর্থকে তিনি বেশি সঠিক বলেন, কারণ পুরো রাত দাঁড়ানো কখনো ফরজ ছিল না। তাবারী নেন দ্বিতীয় অর্থ, আর এর পক্ষে হাসান, সাঈদ ও সুফিয়ানের উদ্ধৃতি দেন।"
          },
          {
            "en": "Muqatil, cited by al-Qurtubi and al-Baghawi, describes the strain behind the phrase. A man could not tell when half the night had passed from a third, so he stood until morning for fear of falling short, until feet swelled. Ma'arif al-Qur'an adds that there were no clocks. As-Sa'di says Allah then eased it and commanded what was easy, whether that came out above the set measure or below it.",
            "bn": "কুরতুবী ও বাগাভী মুকাতিলের যে বর্ণনা আনেন, তাতে এই বাক্যের পেছনের কষ্টটা দেখা যায়। কেউ বুঝতে পারত না কখন রাতের অর্ধেক পেরোল আর কখন এক-তৃতীয়াংশ। কম পড়ে যাওয়ার ভয়ে সে ভোর পর্যন্ত দাঁড়িয়ে থাকত, শেষে পা ফুলে যেত। মাআরিফুল কুরআন যোগ করে, তখন ঘড়ি ছিল না। সা'দী বলেন, এরপর আল্লাহ বোঝা হালকা করলেন এবং যা সহজ তারই হুকুম দিলেন, নির্ধারিত মাপের চেয়ে বেশি হোক বা কম।"
          },
          {
            "en": "Fa-taba 'alaykum: so He turned to you. Al-Qurtubi gives two readings: He came back to them with pardon, which shows that some among them had left part of what was commanded; or He turned to them from the duty of standing once they were unable. The root of tawbah, he adds, is return: from heaviness to lightness, from hardship to ease. Ma'arif al-Qur'an takes it in that plain sense, naming His turning rather than a sin of theirs.",
            "bn": "ফাতাবা আলাইকুম: তাই তিনি তোমাদের দিকে ফিরলেন। কুরতুবী দুটি ব্যাখ্যা দেন। এক, তিনি ক্ষমা নিয়ে তাদের দিকে ফিরলেন। এতে বোঝা যায়, তাদের কেউ কেউ হুকুমের একাংশ ছেড়ে দিয়েছিল। দুই, তারা অক্ষম হয়ে পড়ায় তিনি দাঁড়ানোর ফরজ থেকে তাদের দিকে ফিরলেন। তিনি আরও বলেন, তওবার মূলে আছে ফিরে আসা: ভার থেকে হালকার দিকে, কঠিন থেকে সহজের দিকে। মাআরিফুল কুরআন শব্দটিকে এই সরল অর্থেই নেয়। সেখানে তওবা তাঁর ফিরে তাকানোর নাম, তাদের কোনো গুনাহর নাম নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading, or Praying?",
          "bn": "পাঠ, নাকি নামাজ?"
        },
        "p": [
          {
            "en": "Fa-qra'u ma tayassara min al-Qur'an: so recite what is easy of the Qur'an. Ibn Kathir says recitation stands for prayer, as in 17:110, where your salah means your recitation, so the sense is: stand at night for whatever is easy. Al-Qurtubi sets out two views: the command is recitation itself, within the night prayer; or it means pray what is easy, since prayer is called qur'an, as in qur'an al-fajr in 17:78. Ibn al-'Arabi, whom he quotes, prefers the second.",
            "bn": "ফাকরাউ মা তাইয়াসসারা মিনাল কুরআন: কুরআনের যতটুকু সহজ, পড়ো। ইবন কাসীর বলেন, পাঠ শব্দটি এখানে নামাজের জায়গায় এসেছে, যেমন ১৭:১১০ আয়াতে নামাজ বলতে কিরাআত বোঝানো হয়েছে। তাই অর্থ দাঁড়ায়: রাতে যতটুকু সহজ, নামাজে দাঁড়াও। কুরতুবী দুটি মত সাজিয়ে দেন। একটি মতে হুকুমটা পাঠেরই, রাতের নামাজের ভেতরে। অন্য মতে অর্থ, যতটুকু সহজ নামাজ পড়ো, কারণ নামাজকেও কুরআন বলা হয়, যেমন ১৭:৭৮ আয়াতে কুরআনাল ফাজর মানে ফজরের নামাজ। তিনি ইবনুল আরাবীর উদ্ধৃতি দেন, যিনি দ্বিতীয় মতটিকে প্রাধান্য দেন।"
          },
          {
            "en": "Al-Qurtubi himself prefers the first, taking the words at their plain sense and calling the second a figure of speech. At-Tabari joins both: recite at night, in your prayer, what is easy of the Qur'an, an easing of the duty set in 73:2 and 73:3. On how much is easy, the reports differ. At-Tabari cites al-Suddi for a hundred verses. Al-Qurtubi lists five views, from the whole Qur'an, attributed to al-Dahhak, down to 3 verses, from Abu Khalid al-Kinani.",
            "bn": "কুরতুবী নিজে প্রথম মতটিকে প্রাধান্য দেন। তিনি শব্দকে তার বাহ্যিক অর্থে নেন, আর দ্বিতীয় মতকে বলেন রূপক। তাবারী দুটোকে মিলিয়ে দেন: রাতে তোমাদের নামাজে কুরআনের যতটুকু সহজ, পড়ো। তাঁর মতে এটি ৭৩:২ ও ৭৩:৩ আয়াতে দেওয়া ফরজকে হালকা করা। কতটুকু সহজ, সে নিয়ে বর্ণনা ভিন্ন। তাবারী সুদ্দীর নামে আনেন একশো আয়াতের কথা। কুরতুবী পাঁচটি মত গুনিয়েছেন। সবচেয়ে বেশি পুরো কুরআন, যা দাহহাকের মত। সবচেয়ে কম ৩ আয়াত, যা আবু খালিদ আল-কিনানীর মত।"
          },
          {
            "en": "Al-Hasan al-Basri was asked about a man who knew the whole Qur'an by heart yet never stood with it at night. He answered harshly that such a man makes the Qur'an his pillow. When the verse was put to him, he said yes, even fifty verses in at-Tabari's copy of the report, even five in Ibn Kathir's; the number is left open here. As-Sa'di draws a gentler point: pray while you are lively, and when you flag or grow drowsy, rest, so that you come to the prayer settled.",
            "bn": "হাসান বসরীকে এক লোকের কথা জিজ্ঞেস করা হয়েছিল, যার পুরো কুরআন মুখস্থ, অথচ রাতে তা নিয়ে কখনো দাঁড়ায় না। তিনি কড়া ভাষায় বলেন, সে কুরআনকে বালিশ বানিয়ে নিয়েছে। আয়াতটি তাঁর সামনে তোলা হলে তিনি বলেন, হ্যাঁ, পঞ্চাশ আয়াত হলেও। এটা তাবারীর বর্ণনা। ইবন কাসীরের বর্ণনায় আছে পাঁচ আয়াত হলেও। তাই সংখ্যাটা এখানে খোলা রাখা হলো। সা'দী একটি কোমল শিক্ষা নেন। যতক্ষণ সতেজ থাকেন, নামাজ পড়ুন। ক্লান্তি বা ঝিমুনি এলে বিশ্রাম নিন, যাতে প্রশান্ত মনে নামাজে ফিরতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Phrase the Jurists Weighed",
          "bn": "ফকীহদের পাল্লায় একটি বাক্য"
        },
        "p": [
          {
            "en": "Because the command reads recite what is easy, jurists drew on it for a question of prayer: what is the least recitation that makes a prayer valid? Ibn Kathir reports that the companions of Imam Abu Hanifa argued from it that al-Fatiha is not specifically required, so one verse from anywhere in the Qur'an suffices, and that the majority answered with narrations naming al-Fatiha. Al-Qurtubi gives Malik and al-Shafi'i: al-Fatiha, with no substitute. For Abu Hanifa he gives one verse, with a second report of 3.",
            "bn": "হুকুমটা যেহেতু 'যতটুকু সহজ, পড়ো', তাই ফকীহগণ নামাজের একটি প্রশ্নে এ আয়াত কাজে লাগিয়েছেন: নামাজ শুদ্ধ হতে অন্তত কতটুকু কিরাআত লাগে? ইবন কাসীর জানান, ইমাম আবু হানীফার অনুসারীরা এ আয়াত থেকে যুক্তি দিয়েছেন যে সূরা ফাতিহা নির্দিষ্টভাবে আবশ্যক নয়। কুরআনের যেকোনো জায়গা থেকে এক আয়াতই যথেষ্ট। আর জমহুর আলেম ফাতিহার কথা স্পষ্ট বলা বর্ণনা দিয়ে জবাব দিয়েছেন। কুরতুবী দেন মালিক ও শাফেয়ীর মত: ফাতিহাই লাগবে, এর কোনো বিকল্প নেই। আবু হানীফার নামে তিনি দেন এক আয়াতের মত, আরেক বর্ণনায় ৩ আয়াত।"
          },
          {
            "en": "Al-Qurtubi calls the view of Malik and al-Shafi'i correct. He also records a third approach: that the verse means reciting outside prayer, and quotes al-Mawardi that most scholars then take it as recommended, while others take it as binding. These are the positions as the commentators give them; this article rules on none of them. Whoever needs a ruling for their own prayer should take it from the scholars of their school.",
            "bn": "কুরতুবী মালিক ও শাফেয়ীর মতকেই সঠিক বলেন। তিনি তৃতীয় একটি দৃষ্টিভঙ্গিও লিখে রাখেন: আয়াতের উদ্দেশ্য নামাজের বাইরে কুরআন পড়া। মাওয়ারদীর উদ্ধৃতি দিয়ে তিনি জানান, সে ক্ষেত্রে অধিকাংশ আলেম একে মুস্তাহাব ধরেন, অন্যরা ওয়াজিব বলেন। তাফসীরকারেরা যেভাবে দিয়েছেন, মতগুলো এখানে সেভাবেই রাখা হলো। এ লেখা কোনোটির পক্ষে রায় দিচ্ছে না। নিজের নামাজের জন্য যার মাসআলা দরকার, তিনি নিজের মাযহাবের আলেমদের কাছ থেকে নেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "From Duty to Free Gift",
          "bn": "ফরজ থেকে নফল"
        },
        "p": [
          {
            "en": "Ibn Kathir names Ibn 'Abbas, 'Ikrima, Mujahid, al-Hasan and Qatada among the early scholars who said this verse abrogated the night prayer first made obligatory, and adds that they differed over the time between. At-Tabari gives Qatada's account: a year of standing, until feet swelled, then the lightening. Ma'arif al-Qur'an gives the gap as a year or eight months. 'A'isha (RA) gives the same account in a long narration in Sahih Muslim (746), answering a question about the night prayer of the Messenger ﷺ.",
            "bn": "ইবন কাসীর প্রথম যুগের কয়েকজন আলেমের নাম দেন: ইবন আব্বাস, ইকরিমা, মুজাহিদ, হাসান ও কাতাদা। তাঁদের মতে শুরুতে ফরজ করা রাতের নামাজের বিধান এ আয়াত রহিত করেছে। তিনি যোগ করেন, মাঝের সময় নিয়ে তাঁদের মতভেদ আছে। তাবারী আনেন কাতাদার বিবরণ: এক বছর দাঁড়ানো, এমনকি পা ফুলে যাওয়া, তারপর হালকা করার আয়াত। মাআরিফুল কুরআনে ব্যবধান এক বছর অথবা ৮ মাস। একই বিবরণ এসেছে আয়েশা (রাঃ) থেকে, সহীহ মুসলিমের (৭৪৬) এক দীর্ঘ বর্ণনায়। সেখানে রাসূল ﷺ-এর রাতের নামাজ নিয়ে প্রশ্নের জবাবে তিনি কথাটি বলেন।"
          },
          {
            "en": "She told Sa'd ibn Hisham: \"Allah, the Exalted and the Glorious, made the observance of the night prayer at the beginning of this Surah obligatory. So the Messenger of Allah (may peace be upon him) and his Companions around him observed this (night prayer) for one year. Allah held back the concluding portion of this Surah for twelve months in the Heaven till (at the end of this period) Allah revealed the concluding verses of this Surah which lightened (the burden of this prayer), and the night prayer became a supererogatory prayer after being an obligatory one.\"",
            "bn": "সা'দ ইবন হিশামকে তিনি বলেছিলেন: \"মহান আল্লাহ এই সূরার শুরুতে রাতের নামাজ ফরজ করেছিলেন। তখন আল্লাহর রাসূল ﷺ ও তাঁর চারপাশের সাহাবীরা ১ বছর ধরে রাতের নামাজ পড়েছেন। আল্লাহ এই সূরার শেষাংশ ১২ মাস আসমানে আটকে রেখেছিলেন। তারপর আল্লাহ এই সূরার শেষ আয়াতগুলো নাজিল করলেন, যা বোঝা হালকা করে দিল, আর রাতের নামাজ ফরজ থাকার পর নফল হয়ে গেল।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Al-Qurtubi records a different timing: that the obligation lasted until after the Hijra and was lifted in Medina, since the verse mentions those who fight, and fighting was prescribed there. He quotes Ibn 'Abbas that when the Messenger ﷺ arrived, this verse abrogated it. Ibn Kathir reads the same clause the other way: the surah is Meccan, fighting had not yet been prescribed, so its mention of fighters is a sign of prophethood. The sources give a year, a year or eight months, and a Medinan date; all three are kept here.",
            "bn": "কুরতুবী সময় নিয়ে ভিন্ন একটি মতও লিখে রাখেন। সে মতে ফরজটি হিজরতের পর পর্যন্ত বহাল ছিল এবং মদীনায় রহিত হয়। কারণ আয়াতে যুদ্ধরতদের কথা আছে, আর যুদ্ধের বিধান এসেছে মদীনায়। তিনি ইবন আব্বাসের উক্তি আনেন: রাসূল ﷺ যখন এলেন, তখন এ আয়াত ফরজটি রহিত করল। একই বাক্য ইবন কাসীর পড়েন উল্টো দিক থেকে। সূরাটি মক্কী, যুদ্ধের বিধান তখনো আসেনি। তাই যোদ্ধাদের উল্লেখ নবুওয়াতের নিদর্শন। উৎসগুলোতে পাওয়া যায় এক বছর, এক বছর বা ৮ মাস, আর মদীনার সময়। তিনটি মতই এখানে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Did It Stay Binding on Him?",
          "bn": "তাঁর উপর কি ফরজ রয়ে গেল?"
        },
        "p": [
          {
            "en": "A second question follows: whom did the lifting cover? Al-Qurtubi quotes Abu Nasr al-Qushayri that the well-known view is that abrogation was for the community, while the obligation remained for the Prophet ﷺ. Another view says only the fixed measure went and the basic duty stayed, as what is easy of sacrificial animals in 2:196 still requires an animal; on this, a small duty of night prayer remains, which al-Qurtubi gives as al-Hasan's position.",
            "bn": "এরপর আরেকটি প্রশ্ন: ছাড়টা কাদের জন্য? কুরতুবী আবু নাসর কুশাইরীর উদ্ধৃতি দেন। তাঁর ভাষায় প্রসিদ্ধ মত হলো, রহিত হওয়া উম্মতের ক্ষেত্রে, আর নবী ﷺ-এর ক্ষেত্রে ফরজ রয়ে গেছে। আরেক মতে শুধু নির্দিষ্ট মাপটা রহিত হয়েছে, মূল দায়িত্ব রয়ে গেছে। যেমন ২:১৯৬ আয়াতে 'কুরবানির পশু থেকে যা সহজ' বলার পরও পশু দিতেই হয়। এই মতে রাতের নামাজের অল্প একটি ফরজ এখনো বাকি। কুরতুবী এটিকে হাসানের মত বলে উল্লেখ করেন।"
          },
          {
            "en": "Others held that it was abrogated entirely, and al-Qurtubi gives this as al-Shafi'i's position, quoting his reasoning that the Sunnah shows no prayer obligatory except the five. Some extended this to the Prophet ﷺ too, taking nafilatan lak in 17:79 in its plain sense of voluntary. Ma'arif al-Qur'an reports from Ibn 'Abbas that basic tahajjud stayed obligatory until the five prayers came on the night of the Mi'raj, and says the overwhelming majority hold it lifted for the Prophet ﷺ and the community alike.",
            "bn": "অন্যদের মতে বিধানটি পুরোপুরি রহিত হয়েছে। কুরতুবী এটিকে শাফেয়ীর মত বলেন এবং তাঁর যুক্তি উদ্ধৃত করেন: সুন্নাহ দেখায়, পাঁচ ওয়াক্ত ছাড়া কোনো নামাজ ফরজ নয়। কেউ কেউ নবী ﷺ-এর ক্ষেত্রেও এটা বলেছেন। তাঁরা ১৭:৭৯ আয়াতের নাফিলাতাল লাক কথাটিকে নফলের সরল অর্থে নেন। মাআরিফুল কুরআন ইবন আব্বাস থেকে জানায়, মিরাজের রাতে পাঁচ ওয়াক্ত নামাজ আসা পর্যন্ত মূল তাহাজ্জুদ ফরজ ছিল। তার বক্তব্য, বিপুল সংখ্যাগরিষ্ঠের মতে নবী ﷺ ও উম্মত উভয়ের জন্যই ফরজটি উঠে গেছে।"
          },
          {
            "en": "So the two rankings point opposite ways: al-Qushayri calls the view that it stayed binding on the Prophet ﷺ the well-known one, and Ma'arif al-Qur'an calls its lifting the majority view. Each stays its author's judgement. Ibn Kathir closes the matter with a narration in Sahih al-Bukhari (46) from Talha ibn 'Ubaydullah: in the part he uses, the Prophet ﷺ tells a man of Najd that five prayers are due in the day and night, and nothing more unless he volunteers (described, not quoted). The door of voluntary standing stays open.",
            "bn": "তাহলে দুটি মূল্যায়ন দুই দিকে যায়। কুশাইরী বলেন, নবী ﷺ-এর উপর ফরজ রয়ে যাওয়ার মতটিই প্রসিদ্ধ। মাআরিফুল কুরআন বলে, ফরজ উঠে যাওয়াই সংখ্যাগরিষ্ঠের মত। দুটোই যার যার নিজের মূল্যায়ন হিসেবে রাখা হলো। ইবন কাসীর প্রসঙ্গটা শেষ করেন সহীহ বুখারীর (৪৬) একটি বর্ণনা দিয়ে, যা তালহা ইবন উবায়দুল্লাহ (রাঃ) থেকে এসেছে। নজদের এক লোক ইসলাম সম্পর্কে জানতে চেয়েছিল। ইবন কাসীর যে অংশটি নেন, তাতে নবী ﷺ দিনে ও রাতে পাঁচ ওয়াক্ত নামাজের কথা বলেন। এর বাইরে আর কিছু ফরজ কিনা জিজ্ঞেস করলে তিনি জানান, না, তবে কেউ স্বেচ্ছায় নফল পড়তে পারে। বর্ণনাটি আরও দীর্ঘ; এখানে শুধু এই অংশের বিবরণ দেওয়া হলো, উদ্ধৃতি নয়। নফল দাঁড়ানোর দরজা খোলাই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sick, the Trader, the Fighter",
          "bn": "অসুস্থ, ব্যবসায়ী, যোদ্ধা"
        },
        "p": [
          {
            "en": "The verse then names who the lightening is for: the sick, those travelling the land seeking Allah's bounty, and those fighting in His cause. At-Tabari reads each as someone worn down from night prayer, by illness, by a journey for a living, or by facing the enemy. As-Sa'di sees two lightenings here: one for the healthy resident, who follows his energy without fixing the hour, and one for the sick and the traveller, whose trip, for trade or for worship, earns a lighter load.",
            "bn": "আয়াত এরপর জানায়, ছাড়টা কাদের জন্য: অসুস্থ, আল্লাহর অনুগ্রহের খোঁজে দেশে দেশে সফরকারী, আর তাঁর পথে লড়াইরত মানুষ। তাবারীর ব্যাখ্যায় এরা প্রত্যেকে রাতের নামাজে দুর্বল হয়ে পড়া মানুষ। কাউকে অসুখ কাবু করেছে, কাউকে রুজির সফর, কাউকে শত্রুর মোকাবিলা। সা'দী এখানে দুই রকম ছাড় দেখেন। একটি সুস্থ, ঘরে থাকা মানুষের জন্য, যে সময় মাপার চাপ ছাড়াই নিজের উদ্যম অনুযায়ী নামাজ পড়বে। অন্যটি অসুস্থ আর মুসাফিরের জন্য, সফর ব্যবসার জন্য হোক বা ইবাদতের জন্য, তার বোঝাও হালকা।"
          },
          {
            "en": "Al-Qurtubi notes that the verse places those who earn lawful wealth beside those who fight in Allah's path, and takes this as a sign that earning lawful wealth stands level with jihad. Al-Baghawi and al-Qurtubi both cite Ibn Mas'ud's own words: whoever brings goods to a Muslim town, patient and seeking reward, and sells at the day's price, has the rank of the martyrs with Allah; then he recited this verse. As-Sa'di adds that a sick person for whom even voluntary prayer is hard may leave it.",
            "bn": "কুরতুবী লক্ষ করেন, আয়াতটি হালাল রুজি উপার্জনকারীদের আল্লাহর পথে লড়াইরতদের পাশে রেখেছে। তাঁর মতে এটা প্রমাণ যে হালাল সম্পদ উপার্জনের মর্যাদা জিহাদের সমান। বাগাভী ও কুরতুবী দুজনেই ইবন মাসউদ (রাঃ)-এর নিজের কথা আনেন: যে লোক ধৈর্য ধরে, সওয়াবের আশায় মুসলিমদের কোনো শহরে পণ্য নিয়ে আসে এবং সেদিনের দামে বিক্রি করে, আল্লাহর কাছে তার মর্যাদা শহীদদের মতো। তারপর তিনি এই আয়াত তিলাওয়াত করেন। সা'দী যোগ করেন, অসুস্থ মানুষের কাছে নফল নামাজও কঠিন হলে সে তা ছেড়ে দিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Whole, Then Forgiven",
          "bn": "যা অটুট থাকে, তারপর ইস্তিগফার"
        },
        "p": [
          {
            "en": "What is lightened is the night vigil; what follows is not. At-Tabari reads establish prayer as the five obligatory prayers and give zakah as the zakah due on wealth, and cites Qatada: two binding obligations, with no concession for anyone. For the goodly loan he cites Ibn Zayd: voluntary giving beyond zakah. Al-Qurtubi adds 'Umar's view: spending in Allah's cause.",
            "bn": "হালকা হয়েছে রাতের দীর্ঘ জাগরণ, পরের হুকুমগুলো নয়। তাবারীর ব্যাখ্যায় নামাজ কায়েম করো মানে পাঁচ ওয়াক্ত ফরজ নামাজ, আর যাকাত দাও মানে সম্পদের ফরজ যাকাত। তিনি কাতাদার কথা আনেন: এ দুটি অবশ্যপালনীয় ফরজ, কারও জন্য এতে কোনো ছাড় নেই। উত্তম ঋণের ব্যাখ্যায় তিনি ইবন যায়দের কথা আনেন: যাকাতের বাইরে নফল দান। কুরতুবী যোগ করেন উমর (রাঃ)-এর মত: আল্লাহর পথে খরচ করা।"
          },
          {
            "en": "The verse ends with seek Allah's forgiveness. As-Sa'di sees great benefit in placing it right after the commands to obey and do good: a servant is never free of falling short in what he is commanded, either leaving it or doing it imperfectly, so he is told to patch that with istighfar. Even the eased measure will be kept imperfectly. The last word of the surah is that Allah is Forgiving, Merciful.",
            "bn": "আয়াত শেষ হয় এই হুকুমে: আল্লাহর কাছে ক্ষমা চাও। সা'দী এর বড় উপকারিতা দেখেন এখানে যে আনুগত্য আর নেক কাজের হুকুমের ঠিক পরেই এটা এসেছে। বান্দা কখনো হুকুম পালনে ঘাটতিমুক্ত থাকে না। হয় সে কাজটা করেই না, নয়তো অসম্পূর্ণভাবে করে। তাই ইস্তিগফার দিয়ে সেই ফাঁক জোড়া লাগাতে বলা হয়েছে। হালকা করে দেওয়া মাপও আমরা নিখুঁতভাবে রাখতে পারব না। সূরার শেষ কথা: আল্লাহ ক্ষমাশীল, পরম দয়ালু।"
          }
        ]
      }
    ]
  }
});
