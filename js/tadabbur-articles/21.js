/**
 * Tadabbur long-form articles — surah 21.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "21:1": {
    "sections": [
      {
        "h": {
          "en": "A Surah Opening on a Clock",
          "bn": "ঘড়ির কাঁটায় খোলা সূরা"
        },
        "p": [
          {
            "en": "Iqtaraba li-n-nasi hisabuhum wa hum fi ghaflatin mu'ridun: the reckoning of the people has drawn near, while they are in heedlessness, turning away. In Arabic it is seven words. Al-Qurtubi records that Surat al-Anbiya' is Makkan by the word of all the scholars, and that it has 112 verses. It opens with no oath, no story and no separated letters. Its first sentence is a notice of time, and the next verse carries the portrait on: whenever a fresh reminder comes from their Lord, they listen to it while they play (21:2).",
            "bn": "ইকতারাবা লিন্নাসি হিসাবুহুম ওয়াহুম ফী গাফলাতিম মু'রিদূন: মানুষের হিসাব ঘনিয়ে এসেছে, অথচ তারা গাফলতিতে ডুবে মুখ ফিরিয়ে আছে। আরবিতে মাত্র সাতটি শব্দ। কুরতুবী লেখেন, সূরা আল-আম্বিয়া সব আলেমের কথাতেই মক্কী, আর এর আয়াত ১১২টি। শুরুতে কোনো শপথ নেই, কোনো কাহিনি নেই, বিচ্ছিন্ন হরফও নেই। প্রথম বাক্যটাই সময়ের এক নোটিশ। পরের আয়াত ছবিটা আরেকটু এগিয়ে নেয়: তাদের রবের কাছ থেকে যখনই নতুন কোনো উপদেশ আসে, তারা তা শোনে খেলায় মেতে থেকে (২১:২)।"
          },
          {
            "en": "The surah itself was dear to one Companion. Ibn Kathir opens his commentary with a report he cites from al-Bukhari, and in al-Bukhari's Sahih (4739) 'Abdullah ibn Mas'ud says: \"The Suras of Bani Israel, Al-Kahf, Mariyam, Taha and Al-Anbiya are from the very old Suras which I learnt by heart, and they are my first property.\" Al-Qurtubi explains the word tilad: he means among the oldest of what he gained and kept by heart of the Qur'an, like long-held wealth. This is a virtue of the whole surah, not a comment on the words of this verse.",
            "bn": "এই সূরাটি একজন সাহাবীর কাছে ছিল খুব প্রিয়। ইবন কাসীর তাঁর তাফসীর শুরু করেন বুখারী থেকে একটি বর্ণনা দিয়ে। সহীহ বুখারীতে (৪৭৩৯) আবদুল্লাহ ইবন মাসঊদ (রাঃ) বলেন: \"বনী ইসরাঈল, কাহফ, মারইয়াম, ত্বাহা ও আম্বিয়া প্রথম যুগের উৎকৃষ্ট সূরাগুলোর অন্তর্ভুক্ত, আর এগুলো আমার পুরোনো সঞ্চয়।\" (আমাদের অনুবাদ) কুরতুবী তিলাদ শব্দটি বুঝিয়ে দেন: কুরআন থেকে তিনি যা সবার আগে অর্জন করেছেন আর মুখস্থ রেখেছেন, এগুলো তার মধ্যে পড়ে, ঠিক বহুদিনের জমানো সম্পদের মতো। তবে এটা পুরো সূরার ফজিলত, এই আয়াতের শব্দের ব্যাখ্যা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Gift Brought to Account",
          "bn": "প্রতিটি নিয়ামতের হিসাব"
        },
        "p": [
          {
            "en": "What has drawn near? Al-Qurtubi answers: the time in which they will be reckoned for their deeds. Al-Baghawi notes a view that the lam of li-n-nas carries the sense of min, so that the reckoning has drawn near from the people, and he names it the time of Allah's taking account of them for their deeds, meaning the Day of Resurrection. Al-Muyassar keeps it plain: the time of the people's reckoning for the deeds they sent ahead has come close. Ma'arif al-Qur'an says the same, and names the Day of Judgment.",
            "bn": "কী ঘনিয়ে এসেছে? কুরতুবীর উত্তর: সেই সময়, যখন আমলের জন্য তাদের হিসাব নেওয়া হবে। বাগাভী একটি মত উল্লেখ করেন যে লিন্নাস শব্দের লাম এখানে মিন অর্থে, অর্থাৎ হিসাব মানুষের কাছে এগিয়ে এসেছে। তিনি একে বলেন আমলের জন্য আল্লাহর হিসাব নেওয়ার সময়, মানে কিয়ামতের দিন। মুয়াসসার সাদামাটা কথায় বলে: মানুষ আগে যে আমল পাঠিয়েছে, তার হিসাবের সময় কাছে চলে এসেছে। মাআরিফুল কুরআনও একই কথা বলে, আর দিনটির নাম নেয় বিচার দিবস।"
          },
          {
            "en": "Al-Qurtubi also relays a point of grammar from an-Nahhas. One may not say iqtaraba hisabuhum li-n-nas, with the reckoning before the people, because the pronoun in hisabuhum would then come before the noun it points back to, and that order cannot be meant as delayed. So the people stand first in the sentence by necessity, and the account named after them follows as their own: hisabuhum, their reckoning. The verse does not speak of a reckoning in general. It speaks of one that belongs to the people it addresses, already on its way to them.",
            "bn": "কুরতুবী নাহহাস থেকে ব্যাকরণের একটি কথা উদ্ধৃত করেন। ইকতারাবা হিসাবুহুম লিন্নাস, অর্থাৎ মানুষের আগে হিসাব বসিয়ে বাক্যটা বলা যায় না। কারণ তাহলে হিসাবুহুম শব্দের সর্বনাম এমন বিশেষ্যের আগে চলে আসে, যার দিকে সে ইঙ্গিত করে, আর সেই ক্রমকে পিছিয়ে পড়া হিসেবে ধরে নেওয়ার সুযোগ নেই। তাই বাক্যে মানুষ আগে আসে প্রয়োজনের তাগিদে, তারপর আসে তাদের নিজেদের হিসাব: হিসাবুহুম। আয়াতটি সাধারণ কোনো হিসাবের কথা বলছে না। বলছে সেই হিসাবের কথা, যা সম্বোধিত মানুষদেরই নিজের, আর যা ইতিমধ্যে তাদের দিকে রওনা দিয়েছে।"
          },
          {
            "en": "At-Tabari spells out what the account will cover. The people's reckoning, he says, is for the deeds they did in their world, and for the blessings Allah gave them there: in their bodies and frames, their food, their drink, their clothing, and His other favours besides. It is His asking them what they did with all of it: whether they obeyed Him and stopped at His command and prohibition in every part, or disobeyed Him and went against it. As-Sa'di adds the other side of the ledger: their recompense for their deeds, the righteous and the corrupt alike.",
            "bn": "হিসাবের আওতায় কী কী আসবে, তাবারী তা খুলে বলেন। তাঁর ভাষায়, দুনিয়ায় মানুষ যে আমল করেছে তার হিসাব হবে। হিসাব হবে সেই নিয়ামতগুলোরও, যা আল্লাহ সেখানে তাদের দিয়েছিলেন: শরীরে ও দেহে, খাবারে, পানীয়তে, পোশাকে, আরও নানা অনুগ্রহে। আল্লাহ তাদের জিজ্ঞেস করবেন এসব দিয়ে তারা কী করেছে। তারা কি তাঁর আনুগত্য করেছে, প্রতিটি ক্ষেত্রে তাঁর আদেশ-নিষেধের সীমায় থেমেছে, নাকি নাফরমানি করে তার উল্টো পথে গেছে? সা'দী হিসাবের অন্য দিকটাও যোগ করেন: ভালো-মন্দ সব আমলের প্রতিদান।"
          }
        ]
      },
      {
        "h": {
          "en": "Near Beside the Time Gone",
          "bn": "পেরোনো সময়ের পাশে নিকট"
        },
        "p": [
          {
            "en": "Near, when the Prophet's own generation has long since passed? Al-Qurtubi gives the measure: the Resurrection is also near in proportion to the time that has already gone, for what remains of the world is less than what has passed. Ma'arif al-Qur'an says the approach is reckoned against the bygone ages, since the ummah of Muhammad ﷺ is the last of them all. Ibn Kathir reads the verse as a warning from Allah of the Hour's approach, and sets it beside two others: 16:1, and the opening of al-Qamar, 54:1 and 54:2.",
            "bn": "নবী ﷺ-এর নিজের প্রজন্ম তো কবেই চলে গেছে, তবু নিকট কীভাবে? কুরতুবী মাপকাঠিটা দেন: যে সময় পেরিয়ে গেছে তার তুলনায় কিয়ামতও কাছে, কারণ দুনিয়ার যতটুকু বাকি আছে তা পেরোনো অংশের চেয়ে কম। মাআরিফুল কুরআন বলে, এই নৈকট্য মাপা হয় অতীত যুগগুলোর তুলনায়, কারণ মুহাম্মাদ ﷺ-এর উম্মত সবার শেষে এসেছে। ইবন কাসীর আয়াতটিকে পড়েন কিয়ামত ঘনিয়ে আসার ব্যাপারে আল্লাহর সতর্কবাণী হিসেবে, আর এর পাশে রাখেন আরও দুটি জায়গা: ১৬:১, আর সূরা আল-কামারের শুরু, ৫৪:১ ও ৫৪:২।"
          },
          {
            "en": "There is a nearer measure too. Al-Qurtubi writes that whatever has gone is as though it never was, that everything coming is near, that death is certainly coming, and that the death of each person is the standing of his own Hour. Ma'arif al-Qur'an widens the word hisab to include the reckoning in the grave, which each person meets straight after death, and quotes a saying that whoever has died, his own resurrection has come. It is a saying Ma'arif uses, not a hadith. Its point is the one Ma'arif states: death is certain, and no one knows when it will come.",
            "bn": "আরও কাছের একটা মাপও আছে। কুরতুবী লেখেন, যা চলে গেছে তা যেন কখনো ছিলই না, যা আসছে তার সবই কাছে, মৃত্যু নিশ্চিতভাবে আসছে, আর প্রত্যেক মানুষের মৃত্যুই তার নিজের কিয়ামত শুরু হওয়া। মাআরিফুল কুরআন হিসাব শব্দটিকে আরও প্রশস্ত করে কবরের হিসাবকেও এর ভেতরে আনে, যার মুখোমুখি প্রত্যেকে হয় মৃত্যুর ঠিক পরেই। সেখানে একটি প্রবাদও উদ্ধৃত হয়েছে: যে মারা গেল, তার কিয়ামত শুরু হয়ে গেল। এটা মাআরিফের ব্যবহৃত একটি কথা, হাদিস নয়। এর মূল কথা মাআরিফ নিজেই বলে দেয়: মৃত্যু নিশ্চিত, আর কখন আসবে কেউ জানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which People Are Meant?",
          "bn": "মানুষ বলতে কারা"
        },
        "p": [
          {
            "en": "The verse says li-n-nas, to the people, and the commentators do not agree on how wide the word reaches. Al-Qurtubi gives Ibn 'Abbas's view that the people here are the idolaters, and the proof he cites is what follows: they listen to it while they play, down to the words would you come to magic while you can see (21:2 and 21:3). Al-Baghawi says the verse came down about those who deny the resurrection. Al-Muyassar, explaining the heedlessness, names the disbelievers as the ones living distracted from this truth.",
            "bn": "আয়াতে আছে লিন্নাস, মানুষের জন্য। শব্দটি কতদূর বিস্তৃত, তা নিয়ে তাফসীরকারেরা একমত নন। কুরতুবী ইবন আব্বাসের (রাঃ) মত উল্লেখ করেন: এখানে মানুষ মানে মুশরিকরা। প্রমাণ হিসেবে তিনি পরের আয়াতগুলো দেখান: তারা তা শোনে খেলায় মেতে থেকে, আর শেষে: তোমরা কি দেখেশুনে জাদুর কাছে যাবে (২১:২ ও ২১:৩)। বাগাভী বলেন, আয়াতটি নাযিল হয়েছে পুনরুত্থান অস্বীকারকারীদের ব্যাপারে। মুয়াসসার গাফলতির ব্যাখ্যায় কাফিরদের কথা বলে, যারা এই সত্য ভুলে খেলাচ্ছলে দিন কাটায়।"
          },
          {
            "en": "Ad-Dahhak, as al-Qurtubi relays him, reads the reckoning as their punishment and the people as the people of Makkah: they thought the punishment they had been promised was slow in coming, out of denial, and their killing came on the day of Badr. Ibn Kathir, turning to the verses that follow, says the address there is to Quraysh and to the disbelievers who resemble them. On these readings the verse looks first at a particular audience in Makkah, who heard the warning and turned from it.",
            "bn": "কুরতুবীর উদ্ধৃতিতে দাহহাক হিসাব বলতে বোঝেন তাদের শাস্তি, আর মানুষ বলতে মক্কাবাসী। প্রতিশ্রুত শাস্তিকে তারা অবিশ্বাস থেকে দেরি মনে করছিল, আর বদরের দিনে তাদের হত্যার ঘটনা ঘটে। ইবন কাসীর পরের আয়াতগুলোর আলোচনায় গিয়ে বলেন, সেখানে সম্বোধন কুরাইশ আর তাদের মতো কাফিরদের প্রতি। এসব ব্যাখ্যায় আয়াতটির প্রথম লক্ষ্য মক্কার একটি নির্দিষ্ট শ্রোতাগোষ্ঠী, যারা সতর্কবাণী শুনেছিল আর মুখ ফিরিয়ে নিয়েছিল।"
          },
          {
            "en": "The other side is stated just as clearly. Al-Qurtubi reports, with the words it is said, that al-nas is general, even though those pointed at in that hour were the disbelievers of Quraysh, as the verses after it show. Ma'arif al-Qur'an takes the warning to reach people whether believers or non-believers, whoever slumbers in worldly affairs. Ibn Kathir's own opening gloss also speaks broadly: people are heedless of the Hour, not working for it and not preparing. The two readings stand side by side here, and this article does not choose between them.",
            "bn": "অন্য পক্ষের কথাও সমান স্পষ্ট। কুরতুবী 'বলা হয়' শব্দে একটি মত আনেন: আন-নাস শব্দটি ব্যাপক, যদিও সে সময় ইঙ্গিত ছিল কুরাইশের কাফিরদের দিকে, যা পরের আয়াতগুলো থেকে বোঝা যায়। মাআরিফুল কুরআনের মতে সতর্কবাণী পৌঁছায় মুমিন-অমুমিন সবার কাছে, যে-ই দুনিয়ার ব্যস্ততায় ঘুমিয়ে আছে। ইবন কাসীরের নিজের শুরুর ব্যাখ্যাও ব্যাপক: মানুষ কিয়ামত নিয়ে গাফিল, তার জন্য আমলও করে না, প্রস্তুতিও নেয় না। দুটি ব্যাখ্যাই এখানে পাশাপাশি থাকল, এই লেখা কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Heedless of What, Turned From What",
          "bn": "কিসে গাফিল, কোথা থেকে বিমুখ"
        },
        "p": [
          {
            "en": "Wa hum fi ghaflatin mu'ridun. Al-Qurtubi parses it as a subject and its predicate, and cites Sibawayh that this waw has the sense of idh, the waw the grammarians call the waw of state: the account draws near while they are in this condition, at the same moment. He then gives two faces of the meaning. The first: they are heedless, taken up by the world, away from the Hereafter. The second: they are heedless of making ready for the reckoning, and turned away from what Muhammad ﷺ brought.",
            "bn": "ওয়াহুম ফী গাফলাতিম মু'রিদূন। কুরতুবী একে উদ্দেশ্য ও বিধেয় হিসেবে বিশ্লেষণ করেন। সীবাওয়াইহ থেকে তিনি উদ্ধৃত করেন যে এই ওয়াও ইয, অর্থাৎ 'যখন' অর্থে। ব্যাকরণবিদেরা একে বলেন অবস্থাসূচক ওয়াও। মানে, হিসাব কাছে আসছে ঠিক সেই মুহূর্তে, যখন তারা এই অবস্থায় আছে। এরপর তিনি অর্থের দুটি দিক দেখান। এক: তারা দুনিয়া নিয়ে মেতে থেকে আখিরাত থেকে গাফিল। দুই: তারা হিসাবের প্রস্তুতি থেকে গাফিল, আর মুহাম্মাদ ﷺ যা নিয়ে এসেছেন তা থেকে মুখ ফিরিয়ে আছে।"
          },
          {
            "en": "At-Tabari draws the picture at length. They are, he says, in forgetfulness and heedlessness about what Allah will do with them on the Day of Resurrection, and about how near His reckoning of them has come. They have turned away from it: they have left off thinking about it, preparing for it and making ready, out of ignorance of what they will meet there of great trial and severe terrors. Ibn Kathir says the same in fewer words: they do not work for the Hour and do not prepare for it. Al-Baghawi: they turn away from making ready for it.",
            "bn": "তাবারী ছবিটা বিস্তারিত আঁকেন। তাঁর কথায়, তারা ভুলে আছে, গাফিল হয়ে আছে: কিয়ামতের দিন আল্লাহ তাদের সঙ্গে কী করবেন, আর তাঁর হিসাব নেওয়া কতটা কাছে এসে গেছে, সে ব্যাপারে। তারা এ থেকে মুখ ফিরিয়েছে। এ নিয়ে ভাবা ছেড়ে দিয়েছে, প্রস্তুতি আর তোড়জোড়ও ছেড়ে দিয়েছে। কারণ সেখানে কী ভয়াবহ বিপদ আর কঠিন আতঙ্ক তাদের অপেক্ষায়, তা তারা জানে না। ইবন কাসীর একই কথা অল্পে বলেন: তারা কিয়ামতের জন্য আমল করে না, প্রস্তুতিও নেয় না। বাগাভীর কথায়: তারা এর প্রস্তুতি থেকে মুখ ফিরিয়ে আছে।"
          },
          {
            "en": "As-Sa'di hears the verse as an expression of wonder at the state of people: no reminder does them good and they pay no heed to a warner, though their reckoning and recompense have come near. Their heedlessness, he says, is heedlessness of what they were created for, and their turning away is a turning from what they were warned with, as though they had been created for the world and born only to enjoy it. Ma'arif al-Qur'an names this disregard of the Day of Judgment as the root cause of all ills.",
            "bn": "সা'দী আয়াতটিকে শোনেন মানুষের অবস্থা দেখে বিস্ময় প্রকাশ হিসেবে। কোনো উপদেশ তাদের কাজে আসে না, কোনো সতর্ককারীর দিকে তারা কান দেয় না, অথচ তাদের হিসাব আর প্রতিদান কাছে এসে গেছে। তাঁর মতে তাদের গাফলতি হলো যে উদ্দেশ্যে তাদের সৃষ্টি, সে ব্যাপারে গাফলতি। আর তাদের মুখ ফেরানো হলো যা দিয়ে তাদের সাবধান করা হয়েছে, তা থেকে মুখ ফেরানো। যেন দুনিয়ার জন্যই তাদের সৃষ্টি, ভোগ করার জন্যই তাদের জন্ম। মাআরিফুল কুরআন বিচার দিবসের প্রতি এই উদাসীনতাকে সব অনিষ্টের মূল বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Around the Opening",
          "bn": "সূচনাকে ঘিরে বর্ণনা"
        },
        "p": [
          {
            "en": "Two commentators relay a short narration raised to the Prophet ﷺ on the words in heedlessness, turning away. Ibn Kathir gives it from an-Nasa'i through Abu Sa'id; at-Tabari gives it through the same chain of al-A'mash and Abu Salih, but names Abu Hurayra as the Companion. We could not confirm it on a fetched page of a canonical collection, the two relays differ on the Companion, and no grading of it reaches us. So it is mentioned here and not quoted, and nothing in this article rests on it. No sound hadith we could confirm attaches to the words of 21:1.",
            "bn": "দুজন তাফসীরকার 'গাফলতিতে মুখ ফিরিয়ে আছে' কথাটির ওপর নবী ﷺ পর্যন্ত পৌঁছানো একটি ছোট বর্ণনা উদ্ধৃত করেন। ইবন কাসীর এটি আনেন নাসাঈ থেকে, আবু সাঈদের (রাঃ) সূত্রে। তাবারী আনেন আ'মাশ ও আবু সালিহের একই সনদে, তবে সাহাবী হিসেবে নাম নেন আবু হুরায়রার (রাঃ)। কোনো প্রামাণিক হাদিস গ্রন্থের পাতায় আমরা এটি যাচাই করতে পারিনি। দুই বর্ণনায় সাহাবীর নামও আলাদা, আর এর কোনো মান নির্ণয়ও আমাদের হাতে নেই। তাই এখানে শুধু উল্লেখ থাকল, উদ্ধৃতি নয়। এই লেখার কোনো কথা এর ওপর দাঁড়িয়ে নেই। যাচাই করা যায় এমন কোনো সহীহ হাদিস ২১:১ আয়াতের শব্দের সঙ্গে যুক্ত পাওয়া যায়নি।"
          },
          {
            "en": "Other reports gather around the surah's arrival and are mentioned only. Ibn Kathir relays from Ibn 'Asakir, through Musa ibn 'Ubayda, a story of 'Amir ibn Rabi'a declining a share of a land grant on the day this surah came down. Al-Qurtubi brings, with the words it is reported and no chain, a story of a Companion who was building a wall when the verse was recited to him. Ibn 'Asakir also records Abu Nuwas praising a line of the poet Abu l-'Atahiya and tracing it to this verse. None of these is a graded hadith, and none is built on here.",
            "bn": "সূরা নাযিলের দিনকে ঘিরে আরও কিছু বর্ণনা আছে, সেগুলো শুধু উল্লেখ করা হচ্ছে। ইবন কাসীর ইবন আসাকির থেকে, মূসা ইবন উবায়দার সূত্রে, আমির ইবন রাবীআর (রাঃ) একটি ঘটনা আনেন: এই সূরা নাযিলের দিনে তিনি এক খণ্ড জমির প্রস্তাব ফিরিয়ে দেন। কুরতুবী কোনো সনদ ছাড়া 'বর্ণিত আছে' বলে এক সাহাবীর ঘটনা আনেন, যিনি আয়াতটি শোনার সময় একটা দেয়াল গাঁথছিলেন। ইবন আসাকির আরও লেখেন, আবু নুওয়াস কবি আবুল আতাহিয়ার একটি পঙক্তির প্রশংসা করে সেটিকে এই আয়াতের সঙ্গে মিলিয়েছিলেন। এগুলোর কোনোটিই মান নির্ণয় করা হাদিস নয়, আর এখানে কোনোটির ওপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Label Not to Hand Out",
          "bn": "তকমা লাগানোর অনুমতি নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes people who are heedless of a reckoning drawing near, and the commentators themselves disagree over who those people are: the idolaters of Makkah, the deniers of the resurrection, or mankind at large with Quraysh first in view. It describes a state of the heart, as the text describes it. It licenses nothing against any living person or community, and it gives no one the right to point at a neighbour, a rival or a group and call them the heedless of this verse.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এমন মানুষের বর্ণনা দেয়, যারা ঘনিয়ে আসা হিসাব নিয়ে গাফিল। আর তারা কারা, তা নিয়ে তাফসীরকারেরা নিজেরাই একমত নন: মক্কার মুশরিকরা, পুনরুত্থান অস্বীকারকারীরা, নাকি সব মানুষ, যাদের মধ্যে প্রথমে কুরাইশ। আয়াতে যেমন আছে, এটা অন্তরের একটা অবস্থার বর্ণনা। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো দলের দিকে আঙুল তুলে তাদের এ আয়াতের গাফিল বলে চিহ্নিত করার অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "The verse also cuts the other way. If al-nas is general, as one reading holds and as Ma'arif al-Qur'an takes it, then the reader is inside the word, not standing outside it. Heedlessness, on as-Sa'di's account, is forgetting what one was created for, and that can settle on a believer's day as easily as on anyone's. The verse is a mirror held up to the one reading it. Whoever uses it as a stick for others has already turned away from what it asks of him.",
            "bn": "আয়াতটি উল্টো দিকেও কাটে। আন-নাস যদি ব্যাপক হয়, যেমন একটি মত বলে আর মাআরিফুল কুরআনও যেভাবে নেয়, তাহলে পাঠক নিজেই এই শব্দের ভেতরে আছেন, বাইরে দাঁড়িয়ে নেই। সা'দীর ব্যাখ্যায় গাফলতি মানে যে উদ্দেশ্যে সৃষ্টি তা ভুলে যাওয়া। আর এটা অন্য যে কারও মতো একজন মুমিনের দিনেও সহজেই নেমে আসতে পারে। আয়াতটি পাঠকের সামনে ধরা এক আয়না। যে একে অন্যকে পেটানোর লাঠি বানায়, আয়াত তার কাছে যা চায় তা থেকে সে আগেই মুখ ফিরিয়ে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Facing the Account Again",
          "bn": "আবার হিসাবের দিকে ফেরা"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws the practical line himself. Whoever knows that the Hour has drawn near, he writes, shortens his hopes, his soul becomes content to repent, and he does not lean upon the world. That is the turn the verse invites: from a head turned away to a face turned back. At-Tabari's list can serve as the inventory: the body, the food, the drink, the clothing, and every other favour, each with its question of whether it was spent in obedience. Taking that inventory now is the opposite of the heedlessness the verse describes.",
            "bn": "কাজের কথাটা কুরতুবী নিজেই বলে দেন। তাঁর ভাষায়, যে জানে কিয়ামত ঘনিয়ে এসেছে, তার আশা-আকাঙ্ক্ষা ছোট হয়ে আসে, তওবার দিকে তার মন খুশি হয়ে এগোয়, আর সে দুনিয়ার ওপর ভর দেয় না। আয়াত এই বাঁকটাই চায়: ফিরিয়ে রাখা মুখ আবার সামনে ফেরানো। তাবারীর তালিকাটা এখানে হিসাবের খাতা হতে পারে: শরীর, খাবার, পানীয়, পোশাক, আর বাকি সব অনুগ্রহ। প্রতিটির সঙ্গে একটাই প্রশ্ন, এটা আনুগত্যে খরচ হয়েছে কি না। এখনই সেই হিসাব মিলিয়ে নেওয়া মানে আয়াতে বর্ণিত গাফলতির ঠিক উল্টো পথে হাঁটা।"
          },
          {
            "en": "The next verse shows how the turning away happens in practice: a fresh reminder arrives, and it is heard while the listener is at play (21:2). The cure is not a different reminder but a different way of hearing. The reckoning is nearer today than it was yesterday, for the world and for each of us. The account is still open, and the deeds still being written. That is the mercy inside the warning: it comes while there is time to answer it.",
            "bn": "পরের আয়াত দেখায় মুখ ফেরানোটা বাস্তবে কীভাবে ঘটে: নতুন উপদেশ আসে, আর শ্রোতা তা শোনে খেলায় মেতে থেকে (২১:২)। প্রতিকার অন্য কোনো উপদেশ নয়, বরং শোনার ধরনটা বদলানো। দুনিয়ার জন্যও, আমাদের প্রত্যেকের জন্যও, হিসাব গতকালের চেয়ে আজ আরও কাছে। খাতা এখনো খোলা, আমল এখনো লেখা হচ্ছে। সতর্কবাণীর ভেতরের রহমত এখানেই: তা আসে এমন সময়ে, যখন সাড়া দেওয়ার সুযোগ এখনো আছে।"
          }
        ]
      }
    ]
  },
  "21:3": {
    "sections": [
      {
        "h": {
          "en": "A Nearing Account, a Turned Head",
          "bn": "ঘনিয়ে আসা হিসাব, ফেরানো মুখ"
        },
        "p": [
          {
            "en": "Surah al-Anbiya is Makkan, and it opens on a warning met with a shrug. The reckoning of the people has drawn near while they turn away heedless (21:1); no fresh reminder comes from their Lord but they listen to it while they are at play (21:2). Our verse finishes the portrait with the state of the heart itself: lahiyatan qulubuhum, their hearts distracted. Ibn Kathir reads the opening as a warning of the Hour's approach to people who are heedless of it, neither working for it nor preparing.",
            "bn": "সূরা আল-আম্বিয়া মক্কী সূরা। শুরুতেই আসে এক সতর্কবাণী, আর মানুষ তা উড়িয়ে দেয় অবহেলায়। মানুষের হিসাব ঘনিয়ে এসেছে, অথচ তারা গাফিল হয়ে মুখ ফিরিয়ে আছে (২১:১)। তাদের রবের কাছ থেকে নতুন কোনো উপদেশ এলেই তারা তা শোনে খেলাচ্ছলে (২১:২)। আমাদের আয়াত ছবিটা পূর্ণ করে অন্তরের অবস্থা দেখিয়ে: লাহিয়াতান কুলূবুহুম, তাদের অন্তর খেলায় মগ্ন। ইবন কাসীরের মতে সূরার শুরুটা কিয়ামত ঘনিয়ে আসার সতর্কবাণী, এমন লোকদের জন্য যারা এ নিয়ে গাফিল: এর জন্য আমলও করে না, প্রস্তুতিও নেয় না।"
          },
          {
            "en": "As-Sa'di gives the nearness two readings and keeps both. First, this ummah is the last of the nations and its messenger the last of the messengers, so the reckoning is near by comparison with the peoples who came before. Second, a person's death is his reckoning, since whoever dies has entered upon the recompense, so the verse is a wonder aimed at every heedless soul who does not know when death will fall upon him, morning or evening. On either reading the account is closer than the yawn suggests.",
            "bn": "সা'দী এই নৈকট্যের দুটি ব্যাখ্যা দেন, আর দুটোই গ্রহণ করেন। এক: এই উম্মত সর্বশেষ উম্মত, এর রাসূল সর্বশেষ রাসূল। তাই আগের জাতিগুলোর তুলনায় হিসাব কাছে চলে এসেছে। দুই: মানুষের মৃত্যুই তার হিসাব, কারণ যে মারা গেল সে প্রতিদানের জগতে ঢুকে পড়ল। তাই আয়াতটি যেন প্রতিটি গাফিল মানুষের প্রতি এক বিস্ময়ের ডাক, যে জানে না মৃত্যু তার ওপর সকালে নামবে নাকি সন্ধ্যায়। যে ব্যাখ্যাই নিন, হিসাব অনেক কাছে, তাদের ওই হাই-তোলা অবহেলা দেখে যতটা মনে হয় তার চেয়েও কাছে।"
          },
          {
            "en": "Read across the three verses, a chain of states appears: turning away, listening at play, and then hearts distracted. At-Tabari joins them tightly: these people do not listen except while they are at play, their hearts heedless of it, pondering neither its ruling nor the proofs Allah has placed in it. A sound report Ibn Kathir cites from al-Bukhari, on Ibn Mas'ud's authority, counts this surah among the earliest and most beautiful, but that is a virtue of the whole surah, not a comment on this verse; no sound hadith attaches to the words of 21:3 itself.",
            "bn": "তিনটি আয়াত একসঙ্গে পড়লে একটা ধারা চোখে পড়ে: মুখ ফেরানো, খেলাচ্ছলে শোনা, তারপর অন্তর অন্যমনস্ক হয়ে যাওয়া। তাবারী এগুলোকে শক্ত করে জুড়ে দেন: এরা শোনে শুধু খেলায় মেতে থেকে, অন্তর থাকে গাফিল। এর বিধান নিয়েও ভাবে না, আল্লাহ এর ভেতরে যে প্রমাণ রেখেছেন তা নিয়েও না। ইবন কাসীর বুখারী থেকে ইবন মাসঊদের (রাঃ) সূত্রে একটি সহীহ বর্ণনা আনেন, যেখানে এই সূরাকে সবচেয়ে প্রথম দিকের ও সবচেয়ে সুন্দর সূরাগুলোর মধ্যে গণ্য করা হয়েছে। তবে সেটা গোটা সূরার ফজিলত, এই আয়াতের ব্যাখ্যা নয়। ২১:৩ আয়াতের কথার সঙ্গে সরাসরি কোনো সহীহ হাদিস যুক্ত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts That Have Wandered Off",
          "bn": "যে অন্তর অন্যদিকে চলে গেছে"
        },
        "p": [
          {
            "en": "The word is lahiyatan. Al-Qurtubi glosses it as sahiya, inattentive, hearts turned away from the remembrance of Allah and too taken up to reflect and understand; he traces it to the Arabs' speech, lahaytu an dhikri al-shay, meaning I left a thing off and forgot it. Al-Baghawi reads it the same way, sahiya ghafila, hearts turned from His remembrance. The distraction is not a gap in information. It is a heart pointed somewhere other than what is being said to it.",
            "bn": "শব্দটি লাহিয়াতান। কুরতুবী এর অর্থ করেন সাহিয়া, অর্থাৎ উদাসীন: এমন অন্তর যা আল্লাহর জিকির থেকে মুখ ফিরিয়ে আছে, এত ব্যস্ত যে ভেবে দেখার, বোঝার ফুরসত পায় না। শব্দটির মূল তিনি খুঁজে পান আরবদের কথায়: লাহাইতু আন যিকরিশ শাই, মানে আমি জিনিসটা ছেড়ে দিয়েছি, ভুলে গেছি। বাগাভীও একই অর্থ করেন, সাহিয়া গাফিলা: যে অন্তর তাঁর জিকির থেকে সরে গেছে। এই উদাসীনতা তথ্যের অভাব নয়। অন্তরটা তাক করে আছে অন্য কোথাও, তাকে যা বলা হচ্ছে সেদিকে নয়।"
          },
          {
            "en": "At-Tabari sharpens the picture: they do not listen except while at play, their hearts heedless of the Qur'an, pondering neither its ruling nor the arguments Allah has deposited in it against them. As-Sa'di widens it to the whole person, hearts heedless and distracted by their worldly aims, bodies at play, busy taking their pleasures and trading in falsehood and worthless talk. The ear takes the words in; the heart is elsewhere, and the limbs follow the heart.",
            "bn": "তাবারী ছবিটা আরও স্পষ্ট করেন: এরা শোনে শুধু খেলায় মেতে থেকে, অন্তর কুরআন থেকে গাফিল। এর বিধান নিয়েও ভাবে না, আল্লাহ তাদের বিরুদ্ধে এর ভেতরে যে দলিল রেখেছেন তা নিয়েও না। সা'দী কথাটা গোটা মানুষের ওপর ছড়িয়ে দেন: অন্তর গাফিল, দুনিয়ার নানা লক্ষ্যে মগ্ন; শরীর খেলায় মত্ত, ভোগ-বিলাসে আর মিথ্যা ও অসার কথার কারবারে ব্যস্ত। কান কথাগুলো শোনে, অন্তর থাকে অন্য কোথাও, আর হাত-পা চলে অন্তরের পিছু পিছু।"
          },
          {
            "en": "As-Sa'di sets the opposite beside it so the loss is visible. What befits them is a heart that turns to Allah's command and prohibition and listens with real understanding of what is meant, limbs that strive in the worship for which they were created, and the Resurrection, the reckoning and the requital kept steadily in view. Measured against that, the heart at play has not merely missed a fact. It has been standing where the reminder falls and letting it slide off.",
            "bn": "ক্ষতিটা যেন চোখে পড়ে, তাই সা'দী পাশে রাখেন এর উল্টো ছবি। তাদের উচিত ছিল অন্তরকে আল্লাহর আদেশ-নিষেধের দিকে ফেরানো, আর কী বলা হচ্ছে তা সত্যিই বুঝে শোনা। উচিত ছিল হাত-পা সেই ইবাদতে খাটানো, যার জন্য তাদের সৃষ্টি। আর কিয়ামত, হিসাব ও প্রতিদান সবসময় চোখের সামনে রাখা। এর সঙ্গে মিলিয়ে দেখলে বোঝা যায়, খেলায় মগ্ন অন্তর শুধু একটা তথ্য হারায়নি। উপদেশ ঠিক যেখানে এসে পড়ে, সেখানেই দাঁড়িয়ে থেকে সে তা গা থেকে গড়িয়ে যেতে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Talk They Kept Low",
          "bn": "যে কথা তারা চাপা রাখল"
        },
        "p": [
          {
            "en": "Wa asarru an-najwa alladhina zalamu: and those who did wrong kept their private talk hidden. At-Tabari names the whisperers as the very people the Hour has neared while they turn away, and says they were called wrongdoers, zalimun, for what they did and said, their turning from the remembrance of Allah and their denial of His messenger. Al-Qurtubi and al-Baghawi fix who they are: alladhina zalamu, those who committed shirk, ashraku. The wrong is named before the words are quoted.",
            "bn": "ওয়া আসাররুন নাজওয়াল্লাযীনা যালামু: আর যারা যুলুম করল তারা নিজেদের কানাকানি গোপন রাখল। তাবারী বলেন, এই ফিসফিসকারীরা সেই লোকেরাই, যাদের কাছে কিয়ামত ঘনিয়ে এসেছে অথচ তারা মুখ ফিরিয়ে আছে। তাদের জালিম বলা হয়েছে তাদের কাজ আর কথার জন্য: আল্লাহর জিকির থেকে মুখ ফেরানো আর তাঁর রাসূলকে অস্বীকার করা। কুরতুবী ও বাগাভী স্পষ্ট করে দেন এরা কারা: আল্লাযীনা যালামু মানে যারা শিরক করেছে, আশরাকু। তাদের কথা তুলে ধরার আগেই আয়াত তাদের যুলুমের নাম বলে দেয়।"
          },
          {
            "en": "There is a nicety in the verb. Al-Qurtubi passes on Abu Ubayda's note that asarru here is from the addad, a word that carries opposite senses, so it can mean they hid the talk or that they voiced it aloud. Ma'arif al-Qur'an leans to the hidden sense: they probably discussed this among themselves in secret lest the Muslims come to know their view and lay its fallacy bare. Al-Qurtubi adds that Allah then let His prophet in on what they had whispered. The secrecy is part of the portrait, not a detail beside it.",
            "bn": "ক্রিয়াটিতে একটা সূক্ষ্ম ব্যাপার আছে। কুরতুবী আবু উবাইদার মন্তব্য তুলে ধরেন: এখানে আসাররু শব্দটি 'আদদাদ' শ্রেণির, অর্থাৎ এমন শব্দ যার দুটি বিপরীত অর্থ হয়। তাই এর মানে হতে পারে তারা কথাটা লুকাল, আবার হতে পারে তারা তা জোরে বলে ফেলল। মাআরিফুল কুরআন লুকানোর অর্থের দিকেই ঝোঁকে: সম্ভবত তারা নিজেদের মধ্যে গোপনে এ নিয়ে আলাপ করত, যাতে মুসলিমরা তাদের মত জেনে ফেলে এর অসারতা ফাঁস করে না দেয়। কুরতুবী আরও বলেন, পরে আল্লাহ তাঁর নবীকে জানিয়ে দিলেন তারা কী ফিসফিস করেছিল। এই গোপনীয়তা ছবিটারই অংশ, পাশের কোনো খুঁটিনাটি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Only a Man, They Said",
          "bn": "তারা বলল, নিছক এক মানুষ"
        },
        "p": [
          {
            "en": "The first whispered charge is hal hadha illa basharun mithlukum: is this but a man like you? Ibn Kathir spells out the reasoning behind it. They thought it far-fetched that he should be a prophet because he was a human being like them, so how could he be singled out with revelation and not they? At-Tabari fills in the sense of like you: a man like you in your forms and your making, meaning by it Muhammad, may Allah bless him and grant him peace.",
            "bn": "ফিসফিস করে তোলা প্রথম অভিযোগ: হাল হাযা ইল্লা বাশারুম মিসলুকুম, এ কি তোমাদেরই মতো একজন মানুষ ছাড়া আর কিছু? ইবন কাসীর এর পেছনের যুক্তিটা খুলে বলেন। তিনি নবী হবেন, এটা তাদের কাছে অসম্ভব ঠেকত, কারণ তিনি তো তাদেরই মতো মানুষ। তাহলে ওহির জন্য তিনিই কেন বাছাই হলেন, তারা কেন নয়? তাবারী 'তোমাদের মতো' কথাটার অর্থ পূর্ণ করেন: চেহারায় আর গড়নে তোমাদেরই মতো একজন মানুষ। এ দিয়ে তারা বোঝাত মুহাম্মাদ ﷺ-কে।"
          },
          {
            "en": "Al-Qurtubi draws out what they meant by like you: he is set off from you by nothing, he eats food and walks about in the markets as you do. Al-Baghawi reads the whisper as a demand disguised as an objection: they refused the sending of a human being and wanted an angel sent instead. The complaint is not that they lacked evidence of his ordinariness. His ordinariness was exactly what they held up as the disqualification.",
            "bn": "'তোমাদের মতো' বলতে তারা কী বোঝাত, কুরতুবী তা খুলে দেখান: কোনো দিক থেকেই সে তোমাদের থেকে আলাদা নয়, তোমাদের মতোই খাবার খায়, বাজারে ঘোরাফেরা করে। বাগাভীর মতে এই ফিসফিসানি আসলে আপত্তির মোড়কে একটা দাবি: তারা মানুষকে রাসূল হিসেবে মানতে রাজি ছিল না, চাইত তার বদলে ফেরেশতা আসুক। সমস্যাটা এই ছিল না যে তিনি সাধারণ মানুষ, এর প্রমাণ তাদের হাতে নেই। বরং তাঁর সাধারণ মানুষ হওয়াটাকেই তারা তুলে ধরল অযোগ্যতার দলিল হিসেবে।"
          },
          {
            "en": "As-Sa'di hears the whisper as a strategy, not an honest puzzle. What has raised him above you, they say to one another, and marked him out from among you? If any of you claimed the like of his claim, his word would be of the same kind. He only wants to be above you and to lead you, so do not obey him and do not believe him. The Qur'an takes up this premise directly in the verses that follow; here the verse only sets the charge down and lets it stand exposed.",
            "bn": "সা'দীর কাছে এই ফিসফিসানি একটা কৌশল, সরল মনের কোনো খটকা নয়। তারা একে অন্যকে বলে: কিসে তাকে তোমাদের ওপরে তুলল, তোমাদের মধ্য থেকে আলাদা করল? তোমাদের কেউ যদি তার মতো দাবি করত, তার কথাও তো একই রকম হতো। সে আসলে তোমাদের ওপরে উঠতে চায়, তোমাদের নেতা হতে চায়। কাজেই তাকে মেনো না, তাকে বিশ্বাস কোরো না। এই গোড়ার ধারণাটার জবাব কুরআন সরাসরি দেয় পরের আয়াতগুলোতে। এখানে আয়াত শুধু অভিযোগটা সামনে রেখে দেয়, যাতে তার আসল চেহারা খোলা পড়ে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "And They Called It Magic",
          "bn": "আর তারা একে বলল যাদু"
        },
        "p": [
          {
            "en": "The second charge lands on what he brought: afataatuna as-sihr, would you approach magic? The this they call magic is the Qur'an. At-Tabari cites Ibn Zayd: the people of disbelief said of what he brought from Allah that he was a magician and that what he brought was magic. As-Sa'di reads the whole whisper as a campaign: he is a magician and this Qur'an of his is magic, so flee from him and drive the people away from him too.",
            "bn": "দ্বিতীয় অভিযোগ গিয়ে পড়ে তিনি যা এনেছেন তার ওপর: আফাতা'তূনাস সিহর, তোমরা কি যাদুর কাছে যাবে? তারা যাকে যাদু বলছে, তা হলো কুরআন। তাবারী ইবন যায়দের কথা আনেন: তিনি আল্লাহর কাছ থেকে যা এনেছেন, সে সম্পর্কে কাফিররা বলত, লোকটা যাদুকর আর তার আনা জিনিস যাদু। সা'দী গোটা ফিসফিসানিকে দেখেন একটা প্রচারণা হিসেবে: সে যাদুকর, তার এই কুরআন যাদু, কাজেই তার কাছ থেকে পালাও, অন্যদেরও তার কাছ থেকে দূরে সরাও।"
          },
          {
            "en": "Ma'arif al-Qur'an exposes the bind they were in. Not even the most stubborn among the unbelievers could deny the charm and eloquence of the Book, nor its power over those who heard it recited. So, to keep people away from it, they took to calling it magic and black art, hoping the label alone would stop people going to the Prophet and listening to the Qur'an. They could not answer what they heard, so they renamed it.",
            "bn": "তারা কোন ফাঁপরে পড়েছিল, মাআরিফুল কুরআন তা খুলে দেখায়। কাফিরদের মধ্যে সবচেয়ে একগুঁয়ে লোকটিও এই কিতাবের মাধুর্য আর ভাষার জোর অস্বীকার করতে পারত না, যারা এর তিলাওয়াত শুনত তাদের ওপর এর প্রভাবও না। তাই মানুষকে এ থেকে দূরে রাখতে তারা একে যাদু আর কালো যাদু বলতে শুরু করল। তাদের আশা ছিল, এই নামটাই মানুষকে নবী ﷺ-এর কাছে যাওয়া আর কুরআন শোনা থেকে আটকে দেবে। যা শুনল তার জবাব দিতে পারল না, তাই তার একটা নতুন নাম দিয়ে দিল।"
          },
          {
            "en": "Now the two charges collide. Al-Qurtubi notes that sihr in the language is anything dressed up and made to shine with no reality or truth behind it. Set that against only a man like you. If this is nothing but the ordinary speech of a man no different from them, then it is not magic that grips and overpowers; and if it grips like magic, it is not the ordinary speech of a man like them. The same tongue, in the same low breath, says both.",
            "bn": "এবার দুই অভিযোগ একে অন্যের সঙ্গে ধাক্কা খায়। কুরতুবী বলেন, ভাষায় সিহর মানে এমন জিনিস যা সাজিয়ে-গুছিয়ে চকচকে করে তোলা হয়েছে, অথচ পেছনে কোনো বাস্তবতা বা সত্য নেই। এর পাশে রাখুন 'তোমাদেরই মতো একজন মানুষ' কথাটা। এ যদি তাদেরই মতো এক সাধারণ মানুষের সাধারণ কথা হয়, তবে এ এমন যাদু হতে পারে না যা মানুষকে আঁকড়ে ধরে, কাবু করে ফেলে। আর এ যদি যাদুর মতো আঁকড়ে ধরে, তবে এ তাদের মতো কোনো মানুষের সাধারণ কথা নয়। অথচ একই মুখ, একই চাপা গলায়, দুটো কথাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes Open, and Still",
          "bn": "চোখ খোলা, তবুও"
        },
        "p": [
          {
            "en": "The verse ends by turning their own claim against them: wa antum tubsirun, while you see. Al-Qurtubi offers three readings and each cuts. It can mean while you see that he is a man like you, tubsirun standing in for taaqilun, since reason is a kind of sight; or, do you accept magic while you know it to be magic; or, do you turn to falsehood while you know the truth. Over all of them, he says, the mood of the sentence is rebuke. Ibn Kathir reads it plainly: would you be like someone who goes to magic while he knows it is magic?",
            "bn": "আয়াত শেষ হয় তাদের নিজেদের দাবিটা তাদের বিরুদ্ধে ঘুরিয়ে দিয়ে: ওয়া আনতুম তুবসিরূন, অথচ তোমরা দেখছ। কুরতুবী তিনটি অর্থ দেন, আর প্রতিটিই গায়ে লাগে। এর মানে হতে পারে, অথচ তোমরা দেখছ যে সে তোমাদেরই মতো এক মানুষ, তুবসিরূন এখানে তা'কিলূন-এর জায়গায়, কারণ বুদ্ধি এক ধরনের দৃষ্টি। কিংবা, তোমরা কি যাদুকে যাদু জেনেও তা গ্রহণ করবে? কিংবা, তোমরা কি সত্য জেনেও মিথ্যার দিকে ঝুঁকবে? তিনি বলেন, সব পাঠেই বাক্যটির সুর তিরস্কারের। ইবন কাসীর একে সোজাভাবে পড়েন: তোমরা কি এমন কারও মতো হবে যে যাদুকে যাদু জেনেও তার কাছে যায়?"
          },
          {
            "en": "As-Sa'di presses the hardest point. They said all this while they knew he was truly the Messenger of Allah, from the dazzling signs they had witnessed that others had not; but wretchedness, wrongdoing and sheer obstinacy drove them to it. That is where the contradiction gathers to a head. They boasted of clear sight, and used the very clarity they claimed as the excuse for calling light a spell. Eyes open was not their defence; it was their charge.",
            "bn": "সবচেয়ে কঠিন কথাটা সা'দী জোর দিয়ে বলেন। তারা এসব বলেছিল জেনেশুনেই যে তিনি সত্যিই আল্লাহর রাসূল, কারণ তারা এমন উজ্জ্বল নিদর্শন দেখেছিল যা অন্যরা দেখেনি। কিন্তু দুর্ভাগ্য, যুলুম আর নিছক একগুঁয়েমি তাদের এ পথে ঠেলে দিল। স্ববিরোধটা এখানেই চরমে পৌঁছায়। তারা খোলা চোখের বড়াই করল, অথচ নিজেদের দাবি করা সেই স্পষ্ট দৃষ্টিকেই বানাল আলোকে যাদুর মন্ত্র বলার অজুহাত। খোলা চোখ তাদের পক্ষে সাফাই ছিল না, ছিল তাদের বিরুদ্ধেই অভিযোগ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict Not Ours",
          "bn": "রায় দেওয়া আমাদের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The wrongdoers here are the deniers of that hour in Makkah, condemned by the verse for turning from the reminder, hearing it at play, and whispering against the Prophet out of obstinacy. The verse describes a mindset, heedlessness knotted together with mockery and hidden stubbornness. It licenses nothing against any living person or community. It is not a name a reader today may lift out and pin on a neighbour, a rival or a stranger, and no verdict on anyone's heart is his to pass.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এখানে জালিম বলতে বোঝানো হয়েছে মক্কার সেই সময়ের অস্বীকারকারীদের। আয়াত তাদের দোষী করেছে উপদেশ থেকে মুখ ফেরানোর জন্য, খেলাচ্ছলে শোনার জন্য, আর একগুঁয়েমি থেকে নবী ﷺ-এর বিরুদ্ধে কানাকানি করার জন্য। আয়াত একটা মানসিকতার ছবি আঁকে: গাফিলতির সঙ্গে ঠাট্টা আর গোপন জেদ জট পাকিয়ে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজকের পাঠক এই নাম তুলে নিয়ে প্রতিবেশী, প্রতিদ্বন্দ্বী বা অচেনা কারও গায়ে সেঁটে দিতে পারেন না। কারও অন্তরের ওপর রায় দেওয়ার অধিকারও পাঠকের নেই।"
          },
          {
            "en": "As-Sa'di closes on where the account belongs. Allah has encompassed in His knowledge what they whispered, and He will requite them for it. The reckoning of a heart, and of talk kept low so that nobody else would hear it, sits with Him who hears the secret counsel, not with any of us. What the verse hands the reader is a description to hold himself up against, not a charge to level. It turns the light inward before it turns it anywhere else.",
            "bn": "হিসাব কার হাতে, এই কথা দিয়ে সা'দী শেষ করেন। তারা যা কানাকানি করেছিল, আল্লাহ তা পুরোপুরি জানেন, আর এর প্রতিফলও তিনিই দেবেন। অন্তরের হিসাব, আর এমন চাপা গলার কথার হিসাব যা আর কেউ শুনতে না পায়, থাকে তাঁরই হাতে যিনি গোপন পরামর্শও শোনেন, আমাদের কারও হাতে নয়। আয়াত পাঠকের হাতে তুলে দেয় একটা ছবি, যার সামনে নিজেকে দাঁড় করিয়ে দেখতে হয়। এটা অন্যের ঘাড়ে চাপানোর অভিযোগ নয়। আয়াতের আলো অন্য কোথাও পড়ার আগে পড়ে নিজের ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reminder and My Own Ear",
          "bn": "উপদেশ আর আমার নিজের কান"
        },
        "p": [
          {
            "en": "Turn it inward, then, where the verse points it. The heedless heart here is not one that never heard. It heard, at play. The reflex the verse lays bare is the move of meeting a truth you cannot answer and giving it a name that lets you leave: only a man, only magic, only the usual. Anyone can do to a reminder what those whisperers did to the Qur'an, reaching for a label the moment the words start to convict, so that the labelling stands in for the listening.",
            "bn": "তাহলে আয়াত যেদিকে আলো ফেলে, সেই নিজের ভেতরের দিকেই তাকান। এখানে গাফিল অন্তর এমন নয় যে কখনো শোনেনি। শুনেছে, তবে খেলায় মেতে থেকে। আয়াত যে অভ্যাসটা ফাঁস করে দেয় তা এই: এমন কোনো সত্যের সামনে পড়লাম যার জবাব নেই, অমনি তাকে একটা নাম দিয়ে দিলাম, যাতে পাশ কাটিয়ে চলে যাওয়া যায়। নিছক একজন মানুষ, নিছক যাদু, সেই পুরনো কথা। ওই কানাকানিকারীরা কুরআনের সঙ্গে যা করেছিল, যে কেউ উপদেশের সঙ্গে তা-ই করতে পারে। কথাগুলো যখনই নিজের দোষ ধরিয়ে দিতে শুরু করে, তখনই একটা তকমা খোঁজা, যাতে তকমা লাগানোটাই শোনার জায়গা দখল করে নেয়।"
          },
          {
            "en": "So the verse leaves a test rather than a story to watch from outside. When the reminder reaches me and my heart is somewhere else, do I even notice it has wandered off? When I cannot refute a thing, do I answer it, or do I reach for a label? Those wrongdoers claimed to see clearly and spent that very confidence calling light a spell. The safeguard the verse points to is the plain opposite of a heart at play: a heart that lets the reminder in and lets it do its work.",
            "bn": "তাই আয়াত বাইরে থেকে দেখার মতো কোনো কাহিনি রেখে যায় না, রেখে যায় একটা পরীক্ষা। উপদেশ যখন আমার কাছে আসে আর আমার অন্তর থাকে অন্য কোথাও, আমি কি টেরও পাই যে মন সরে গেছে? কোনো কথা খণ্ডন করতে না পারলে আমি কি সত্যিই তার মোকাবিলা করি, নাকি একটা তকমা খুঁজি? ওই জালিমরা দাবি করেছিল তারা পরিষ্কার দেখে, অথচ সেই আত্মবিশ্বাস খরচ করেছিল আলোকে যাদুর মন্ত্র বলতে গিয়ে। আয়াত যে রক্ষাকবচ দেখায় তা খেলায় মগ্ন অন্তরের ঠিক উল্টো: এমন অন্তর যা উপদেশকে ভেতরে ঢুকতে দেয়, আর তাকে তার কাজ করতে দেয়।"
          }
        ]
      }
    ]
  },
  "21:5": {
    "sections": [
      {
        "h": {
          "en": "Nay, They Said",
          "bn": "না, বরং তারা বলল"
        },
        "p": [
          {
            "en": "Surah al-Anbiya opens on a reckoning drawn near and a people turned away, hearing each fresh reminder from their Lord while at play (21:1 and 21:2). The third verse reports what the wrongdoers whispered among themselves, and the fourth gives the reply: my Lord knows what is said in the heaven and the earth. Our verse picks up straight after that reply with bal qalu, nay, they said. That whisper has its own article; here the talk turns into a run of verdicts on what he recited.",
            "bn": "সূরা আল-আম্বিয়া শুরু হয় ঘনিয়ে আসা হিসাবের কথা দিয়ে, আর এমন এক জাতির কথা দিয়ে যারা মুখ ফিরিয়ে আছে। রবের কাছ থেকে নতুন যে উপদেশই আসে, তারা তা শোনে খেলাচ্ছলে (২১:১ ও ২১:২)। তৃতীয় আয়াতে আছে যালিমরা নিজেদের মধ্যে কী কানাকানি করেছিল, আর চতুর্থ আয়াতে তার জবাব: আসমান ও যমীনে যা বলা হয়, আমার রব সব জানেন। সেই জবাবের ঠিক পরেই আমাদের আয়াত শুরু হয় বাল কালূ দিয়ে: না, বরং তারা বলল। সেই কানাকানি নিয়ে আলাদা প্রবন্ধ আছে। এখানে কথাটা গড়িয়ে যায় তিনি যা তিলাওয়াত করতেন, তার উপর একের পর এক রায়ে।"
          },
          {
            "en": "At-Tabari pauses on that opening word. He notes that no denial appears openly in the words before it for bal to answer, and explains why none is needed: the report is about people of denial and rejection, so the listeners' own knowledge of what bal points to was allowed to stand in for spelling it out. He then supplies the unspoken step himself. They did not believe in the wisdom of this Qur'an, nor that it came from Allah, nor that it was revelation sent to Muhammad ﷺ. Rather, some of them said this, and others that.",
            "bn": "প্রথম শব্দটার কাছে তাবারী একটু থামেন। তিনি লক্ষ করেন, এর আগের কথায় এমন কোনো অস্বীকার খোলাখুলি নেই, যার জবাবে বাল আসতে পারে। কেন দরকার নেই, তাও তিনি বলেন। খবরটা অস্বীকারকারী আর মিথ্যা প্রতিপন্নকারী লোকদের নিয়ে, তাই বাল কোন দিকে ইঙ্গিত করছে তা শ্রোতারা নিজেরাই বোঝে, আলাদা করে বলার প্রয়োজন পড়ে না। তারপর না-বলা ধাপটা তিনি নিজেই জুড়ে দেন। তারা এই কুরআনের হিকমাতে বিশ্বাস করেনি, এটা যে আল্লাহর কাছ থেকে এসেছে তাও মানেনি, মুহাম্মাদ ﷺ-এর কাছে পাঠানো ওয়াহী বলেও স্বীকার করেনি। বরং তাদের কেউ বলল এটা, কেউ বলল ওটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Dreams Without a Shape",
          "bn": "আকারহীন স্বপ্নের জট"
        },
        "p": [
          {
            "en": "The first verdict is adghathu ahlamin, a jumble of dreams. At-Tabari paraphrases it as the frightful phantoms of a vision he saw in his sleep, and gathers three early glosses with their chains. Qatada: the doing of a dreamer, merely a vision he saw. Ibn Abbas, through Ali ibn Abi Talha: mushtabiha, confused, one thing blurring into the next. Mujahid: ahawiluha, the dream's terrors and phantoms. Al-Baghawi folds these together: the dreams' falsehoods, their sayings and their phantoms, seen in sleep.",
            "bn": "প্রথম রায় আদগাসু আহলাম, স্বপ্নের জট। তাবারী এর অর্থ করেন ঘুমের মধ্যে দেখা কোনো স্বপ্নের ভয়ংকর ছায়ামূর্তি। সঙ্গে সনদসহ তিনটি পুরোনো ব্যাখ্যা আনেন। কাতাদা বলেন, স্বপ্নদ্রষ্টার কাণ্ড, শুধু একটা স্বপ্ন যা সে দেখেছে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, মুশতাবিহা, অর্থাৎ গোলমেলে, একটার সঙ্গে আরেকটা মিশে ঝাপসা। মুজাহিদ বলেন, আহাউইলুহা, স্বপ্নের বিভীষিকা আর ছায়ামূর্তি। বাগাভী তিনটিকে এক জায়গায় মেলান: স্বপ্নের অসার কথা, নানা বুলি আর ছায়ামূর্তি, যা ঘুমের মধ্যে দেখা হয়।"
          },
          {
            "en": "Al-Qurtubi sets out the word's range. Az-Zajjaj supplies the missing subject: what he brings is a jumble of dreams. Others say mixtures like mingled dreams, phantoms seen in sleep, which he attributes in meaning to Mujahid and Qatada, and he quotes a line of verse about a dream whose dreamer is fooled by it. Al-Qutabi says it is the lying dream; al-Yazidi, that adghath are dreams with no interpretation. Al-Qurtubi adds that the phrase was treated in Surah Yusuf, where the king's counsellors use it (12:44).",
            "bn": "শব্দটার অর্থের পরিসর কুরতুবী সাজিয়ে দেখান। যাজ্জাজ বাদ পড়া কর্তাটা জুড়ে দেন: তিনি যা নিয়ে আসেন, তা স্বপ্নের জট। অন্যরা বলেন, মিশে যাওয়া স্বপ্নের মতো খিচুড়ি, ঘুমে দেখা ছায়ামূর্তি। কুরতুবীর মতে অর্থের দিক থেকে এটাই মুজাহিদ ও কাতাদার কথা। এখানে তিনি এক কবির পঙক্তিও উদ্ধৃত করেন, যেখানে স্বপ্ন তার দ্রষ্টাকেই ধোঁকা দেয়। কুতাবী বলেন, এ হলো মিথ্যা স্বপ্ন। ইয়াযীদী বলেন, আদগাস সেই স্বপ্ন যার কোনো তাবীর নেই। কুরতুবী আরও জানান, শব্দবন্ধটির আলোচনা সূরা ইউসুফে হয়ে গেছে, যেখানে রাজার সভাসদরা এটি ব্যবহার করে (১২:৪৪)।"
          },
          {
            "en": "As-Sa'di gives the charge its sharpest edge: the speech of a raving sleeper who has no sense of what he is saying. Ma'arif al-Qur'an explains the term as dreams mixed with a person's own thoughts and those of Shaytan, which is why it renders it hotch-potch dreams. The Muyassar keeps it plain: mixtures of dreams with no reality to them. Notice what this first label does. It does not yet call him a liar. It makes him a man talking in his sleep, saying words he neither chose nor understood.",
            "bn": "সা'দীর হাতে অভিযোগটা সবচেয়ে তীক্ষ্ণ হয়: ঘুমের ঘোরে প্রলাপ বকা লোকের কথা, যে কী বলছে টেরই পায় না। মাআরিফুল কুরআন ব্যাখ্যা করে, যে স্বপ্নে মানুষের নিজের চিন্তা আর শয়তানের কুমন্ত্রণা মিশে যায়, তাকেই এ নামে ডাকা হয়। সেজন্যই সে এর তরজমা করে এলোমেলো স্বপ্ন। মুয়াসসার সাদামাটা কথায় বলে: স্বপ্নের এমন মিশ্রণ, যার কোনো বাস্তবতা নেই। লক্ষ করুন, প্রথম নামটা কী করে। এখনো তাঁকে মিথ্যাবাদী বলা হচ্ছে না। বলা হচ্ছে, তিনি ঘুমের মধ্যে কথা বলা এক মানুষ, যে কথা তিনি নিজে বেছে নেননি, বোঝেনও না।"
          }
        ]
      },
      {
        "h": {
          "en": "From Sleep to Craft",
          "bn": "ঘুমের ঘোর থেকে কারিগরিতে"
        },
        "p": [
          {
            "en": "Then comes bal iftarahu, nay, he invented it. At-Tabari explains it as a fabrication and a forgery that he made up and contrived of himself. Al-Baghawi gives one word, ikhtalaqahu, he concocted it; as-Sa'di, that he made it up and put it into words from his own self. The Muyassar says invention and lies, and not revelation. Ma'arif al-Qur'an names what the charge really is: a forgery against Allah, made by calling it His word. Then the third: bal huwa sha'irun, nay, he is a poet.",
            "bn": "তারপর আসে বালিফতারাহু: না, বরং সে এটা বানিয়েছে। তাবারী ব্যাখ্যা করেন, এ এক মনগড়া রচনা আর জালিয়াতি, যা তিনি নিজের পক্ষ থেকে বানিয়ে নিয়েছেন। বাগাভী এক শব্দে বলেন, ইখতালাকাহু, অর্থাৎ বানিয়ে এনেছে। সা'দী বলেন, নিজের মন থেকে বানিয়ে নিজেই ভাষা দিয়েছে। মুয়াসসার বলে, এ বানানো কথা আর মিথ্যা, ওয়াহী নয়। অভিযোগটা আসলে কী, মাআরিফুল কুরআন সেটা স্পষ্ট করে: আল্লাহর নামে জালিয়াতি, কারণ একে তাঁর বাণী বলা হচ্ছে। তারপর তৃতীয় রায়: বাল হুয়া শাইর, না, বরং সে একজন কবি।"
          },
          {
            "en": "At-Tabari, al-Baghawi, as-Sa'di and the Muyassar all give the poet charge the same two halves: Muhammad is a poet, and what he has brought you is poetry. Set the three labels in a row and they pull against each other. Nobody chooses a dream; it happens to the sleeper. A fabrication is chosen and planned. A poem is a made thing, a craft practised in full waking. The same recitation cannot be all three. The Qur'an meets the poet charge directly elsewhere, in 52:29 and 52:30 and in 69:41 and 69:42.",
            "bn": "কবি-অভিযোগের দুটি অংশ তাবারী, বাগাভী, সা'দী আর মুয়াসসার একইভাবে বলেন: মুহাম্মাদ একজন কবি, আর তিনি তোমাদের কাছে যা এনেছেন তা কবিতা। তিনটি নাম পাশাপাশি রাখলে একটা আরেকটার উল্টো দিকে টানে। স্বপ্ন কেউ বেছে নেয় না, ঘুমন্ত মানুষের উপর তা আপনিই ঘটে যায়। জালিয়াতি ভেবেচিন্তে, পরিকল্পনা করে করতে হয়। আর কবিতা জেগে থেকে হাতে গড়া জিনিস, এক ধরনের শিল্প। একই তিলাওয়াত তিনটাই হতে পারে না। কবি-অভিযোগের সরাসরি জবাব কুরআন অন্য জায়গায় দিয়েছে, ৫২:২৯ ও ৫২:৩০ আয়াতে এবং ৬৯:৪১ ও ৬৯:৪২ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Crowd or Many?",
          "bn": "এক দল, নাকি অনেক দল?"
        },
        "p": [
          {
            "en": "How do the three nays relate to one another? The commentators read them two ways. Al-Qurtubi's first reading is a retreat in stages: when they saw that the matter was not as they had said, they moved off it and said he invented it, then moved off that and said he is a poet. They are bewildered, he says, settling on nothing: once magic, once dreams, once invention, once a poet. Ma'arif al-Qur'an lays out the same sequence: first magic, the charge the third verse has already voiced, then dreams, then forgery, and finally the poet.",
            "bn": "তিনটি বাল একটা আরেকটার সঙ্গে কীভাবে যুক্ত? মুফাসসিররা দুইভাবে পড়েন। কুরতুবীর প্রথম পাঠে এ ধাপে ধাপে পিছু হটা। তারা যখন দেখল ব্যাপারটা তাদের কথামতো নয়, তখন সেখান থেকে সরে বলল, সে বানিয়েছে। তারপর সেটা থেকেও সরে বলল, সে কবি। তাঁর ভাষায়, তারা দিশেহারা, কোনো কিছুতেই স্থির থাকতে পারে না: একবার জাদু, একবার স্বপ্ন, একবার বানানো কথা, একবার কবি। মাআরিফুল কুরআনও একই ক্রম সাজায়: প্রথমে জাদু, যে অভিযোগ তৃতীয় আয়াতেই উঠেছে, তারপর স্বপ্ন, তারপর জালিয়াতি, আর সবশেষে কবি।"
          },
          {
            "en": "The second reading divides the labels among different people. At-Tabari writes it that way from the start: some of them said a vision, some said a forgery, some said a poet. Al-Baghawi says the idolaters shared the talk out among themselves, and the Muyassar likewise gives each claim its own speaker. Al-Qurtubi records this too, under the words it is said: a party said a sorcerer, another dreams, another an invention, another a poet. Ibn Kathir and as-Sa'di write sometimes they said this, sometimes that, without settling which.",
            "bn": "দ্বিতীয় পাঠে নামগুলো ভাগ হয়ে যায় ভিন্ন ভিন্ন লোকের মধ্যে। তাবারী শুরু থেকেই এভাবে লেখেন: তাদের কেউ বলল স্বপ্ন, কেউ বলল জালিয়াতি, কেউ বলল কবি। বাগাভী বলেন, মুশরিকরা কথাটা নিজেদের মধ্যে ভাগাভাগি করে নিয়েছিল। মুয়াসসারেও প্রত্যেক দাবির জন্য আলাদা বক্তা। কুরতুবীও 'বলা হয়' কথাটি দিয়ে এ পাঠ উল্লেখ করেন: এক দল বলল জাদুকর, এক দল স্বপ্ন, এক দল বানানো কথা, এক দল কবি। ইবন কাসীর আর সা'দী লেখেন, কখনো তারা এটা বলত, কখনো ওটা। কোন পাঠ ঠিক, তাঁরা তা নির্ধারণ করেন না।"
          },
          {
            "en": "The two readings stay side by side here, as they do in the sources. Qatada's line, which at-Tabari preserves, fits either: all of this came from them. Ibn Kathir names what the verse exposes: their obstinacy and deviation, their disagreement over what to call the Qur'an, their bewilderment about it and their straying from it. He joins it to 17:48 and 25:9, see how they strike comparisons for you, so they have strayed and cannot find a way. One crowd shifting or many voices clashing, the verdict refuses to hold still.",
            "bn": "দুটি পাঠই এখানে পাশাপাশি থাকছে, উৎসগুলোতেও যেমন আছে। তাবারী কাতাদার যে কথাটি সংরক্ষণ করেছেন, তা দুই পাঠেই খাটে: এর সবই তাদের কাছ থেকে এসেছে। আয়াতটি কী ফাঁস করে দেয়, ইবন কাসীর তার নাম দেন। তাদের একগুঁয়েমি আর বক্রতা, কুরআনকে কী নামে ডাকবে তা নিয়ে নিজেদের মতভেদ, এ নিয়ে তাদের দিশেহারা অবস্থা আর এ থেকে পথ হারানো। তিনি এর সঙ্গে জুড়ে দেন ১৭:৪৮ ও ২৫:৯ আয়াত: দেখুন, তারা আপনার জন্য কেমন সব উপমা দেয়, ফলে পথ হারিয়েছে, আর কোনো পথ খুঁজে পায় না। একই দল বারবার মত বদলাক বা অনেক কণ্ঠ পরস্পরের সঙ্গে ঠোকাঠুকি করুক, রায়টা কোথাও স্থির থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign Like the First",
          "bn": "আগের রাসূলদের মতো নিদর্শন"
        },
        "p": [
          {
            "en": "The verse ends on a demand: fal-ya'tina bi-ayatin kama ursila al-awwalun, so let him bring us a sign, as the first ones were sent. At-Tabari spells out its conditions. Let Muhammad bring it if he is truthful in saying that Allah sent him to us and that what he recites is revelation: an argument and a proof of what he claims, of the kind the earlier messengers brought, raising the dead, healing the blind and the leper, the she-camel of Salih (AS), wonders that only Allah can do and only prophets bring.",
            "bn": "আয়াতটি শেষ হয় এক দাবি দিয়ে: ফালইয়া'তিনা বিআয়াতিন কামা উরসিলাল আওয়ালূন, তাহলে সে আমাদের কাছে একটা নিদর্শন আনুক, যেমন আগের রাসূলদের পাঠানো হয়েছিল। দাবির শর্তগুলো তাবারী খুলে বলেন। মুহাম্মাদ যদি এ কথায় সত্যবাদী হয় যে আল্লাহ তাকে আমাদের কাছে রাসূল করে পাঠিয়েছেন আর সে যা পড়ে শোনায় তা ওয়াহী, তবে সে প্রমাণ নিয়ে আসুক। এমন প্রমাণ, যা আগের রাসূলরা এনেছিলেন: মৃতকে জীবিত করা, জন্মান্ধ আর কুষ্ঠরোগীকে সুস্থ করা, সালিহ (আঃ)-এর উটনী। এমন অলৌকিক কাজ, যা আল্লাহ ছাড়া কেউ পারে না, আর নবী-রাসূল ছাড়া কেউ আনে না।"
          },
          {
            "en": "Which earlier signs they had in mind, the commentators name in slightly different lists. Qatada, in at-Tabari: as Isa (AS) came with clear proofs, and Musa (AS), and the messengers. Ibn Kathir: the she-camel of Salih and the signs of Musa and Isa. Al-Qurtubi: Musa sent with the staff and other signs, and the like of the she-camel. As-Sa'di: the she-camel and the staff. The Muyassar adds the telling word, a miracle mahsusa, one that can be perceived by the senses. They wanted something to see and touch, not words to hear.",
            "bn": "আগের কোন নিদর্শনগুলোর কথা তারা ভাবছিল, মুফাসসিররা তার তালিকা দেন একটু ভিন্ন ভিন্নভাবে। তাবারীর বর্ণনায় কাতাদা বলেন: যেমন ঈসা (আঃ) স্পষ্ট প্রমাণ নিয়ে এসেছিলেন, মূসা (আঃ)-ও, আর অন্য রাসূলরাও। ইবন কাসীর বলেন: সালিহ (আঃ)-এর উটনী, আর মূসা ও ঈসার নিদর্শন। কুরতুবী বলেন: মূসাকে যেমন লাঠি আর অন্যান্য নিদর্শন দিয়ে পাঠানো হয়েছিল, আর উটনীর মতো কিছু। সা'দী বলেন: উটনী আর লাঠি। মুয়াসসার জুড়ে দেয় অর্থবহ একটি শব্দ, মু'জিযা মাহসূসা, এমন অলৌকিক নিদর্শন যা ইন্দ্রিয় দিয়ে অনুভব করা যায়। তারা চাইছিল চোখে দেখার আর হাতে ছোঁয়ার মতো কিছু, কানে শোনার বাণী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Demand Built to Fail",
          "bn": "যে দাবি ব্যর্থ হওয়ার জন্যই"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not take the demand at face value. They knew, he says, that the Qur'an was neither magic nor a dream; what they wanted was a sign of their own proposing, and they had no claim to propose one after seeing a sign already. And if they would not believe a sign of the very kind they knew better than anyone, with no room for doubt in it, how would they believe another? Had he healed the blind and the leper, they would have said: that is medicine, not our craft.",
            "bn": "কুরতুবী দাবিটাকে বাইরের চেহারায় নেন না। তাঁর কথা, তারা জানত কুরআন জাদুও নয়, স্বপ্নও নয়। তারা চাইছিল নিজেদের পছন্দমতো এক নিদর্শন। অথচ একটা নিদর্শন দেখার পর নতুন করে ফরমায়েশ দেওয়ার কোনো অধিকার তাদের ছিল না। যে ধরনের জিনিস তারা সবার চেয়ে ভালো বোঝে, সন্দেহের কোনো সুযোগ যাতে নেই, সেই নিদর্শনেই যদি ঈমান না আনে, তবে অন্য নিদর্শনে আনবে কীভাবে? তিনি যদি জন্মান্ধ আর কুষ্ঠরোগীকে সুস্থও করতেন, তারা বলত: এ তো চিকিৎসার ব্যাপার, আমাদের পেশা নয়।"
          },
          {
            "en": "So their asking, al-Qurtubi concludes, was ta'annut, a demand made to obstruct, since Allah had already given them signs enough; had they been people who would believe, He would have given what they asked, as 8:23 says. As-Sa'di frames it as a dilemma. If their aim was to know the truth, its proof was already plain without the signs they named. If their aim was to defeat him and excuse themselves, they would not believe even if every sign came to them, until they saw the painful punishment.",
            "bn": "কুরতুবীর উপসংহার, তাদের চাওয়াটা ছিল তা'আন্নুত, বাধা দেওয়ার জন্য জেদ। কারণ যথেষ্ট নিদর্শন আল্লাহ তাদের আগেই দিয়েছিলেন। তারা ঈমান আনার লোক হলে আল্লাহ তাদের চাওয়া পূরণ করতেন, ৮:২৩ আয়াত যেমন বলে। সা'দী বিষয়টাকে দুই দিক থেকে আটকে দেন। তাদের উদ্দেশ্য যদি হয় সত্য জানা, তবে তার প্রমাণ এসব নিদর্শন ছাড়াই স্পষ্ট হয়ে গেছে। আর উদ্দেশ্য যদি হয় তাঁকে অক্ষম প্রমাণ করা আর নিজেদের জন্য অজুহাত দাঁড় করানো, তবে সব নিদর্শন এলেও তারা ঈমান আনবে না, যতক্ষণ না যন্ত্রণাদায়ক শাস্তি নিজের চোখে দেখে।"
          },
          {
            "en": "Why was the named sign withheld? Ibn Kathir answers with 17:59: nothing kept Us from sending the signs except that the earlier peoples denied them, and Thamud were given the she-camel and wronged her. Ma'arif al-Qur'an explains the mercy in it: peoples of old were shown the miracles they chose, did not submit, and were destroyed, and Allah, out of mercy and the Prophet's honour, spared this ummah that end. Al-Baghawi notes that Allah answers them in the very next verse, 21:6, which carries that argument further.",
            "bn": "তাদের ফরমায়েশি নিদর্শন কেন দেওয়া হলো না? ইবন কাসীর জবাব দেন ১৭:৫৯ আয়াত দিয়ে: নিদর্শন পাঠাতে আমাকে কিছুই বাধা দেয়নি, শুধু এটুকু ছাড়া যে আগের লোকেরা সেগুলো প্রত্যাখ্যান করেছিল। সামূদকে উটনী দেওয়া হয়েছিল, আর তারা তার উপর যুলম করেছিল। মাআরিফুল কুরআন এর ভেতরের রহমতটা ব্যাখ্যা করে। আগের জাতিগুলো তাদের পছন্দের মু'জিযা দেখেছিল, তবু মাথা নত করেনি, ফলে ধ্বংস হয়েছে। আল্লাহ রহমত করে এবং নবী ﷺ-এর মর্যাদার খাতিরে এই উম্মতকে সেই পরিণতি থেকে রক্ষা করেছেন। বাগাভী জানান, ঠিক পরের আয়াত ২১:৬-এ আল্লাহ তাদের জবাব দিয়েছেন, যা যুক্তিটাকে আরও এগিয়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sign Already Recited",
          "bn": "যে নিদর্শন তিলাওয়াত হচ্ছিল"
        },
        "p": [
          {
            "en": "As-Sa'di turns from the labels to the thing labelled. Anyone with the least knowledge of the Messenger's life who looked at what he brought, he says, would be certain beyond doubt that it is the most sublime of speech, that it is from Allah, and that no human being could produce the like of even part of it. Allah challenged His enemies to do so; they had every motive, and could not. What else kept them up at night and tangled their tongues, he asks, but a truth nothing can stand against?",
            "bn": "সা'দী নামগুলো ছেড়ে নজর দেন যাকে নাম দেওয়া হচ্ছে তার দিকে। তিনি বলেন, রাসূলের জীবন সম্পর্কে সামান্য জানাশোনাও যার আছে, সে যদি তাঁর আনা বাণীর দিকে তাকায়, তবে নিঃসন্দেহে বুঝবে, এ সবচেয়ে মহান কথা, এ আল্লাহর কাছ থেকে এসেছে, আর কোনো মানুষ এর একটা অংশের মতোও কিছু বানাতে পারে না। আল্লাহ তাঁর শত্রুদের সে চ্যালেঞ্জ দিয়েছিলেন। মোকাবেলা করার সব তাগিদ তাদের ছিল, তবু তারা পারেনি। তিনি প্রশ্ন করেন, যে সত্যের সামনে কিছুই টেকে না, সেটা ছাড়া আর কী তাদের রাতের ঘুম কেড়ে নিয়েছিল, জিভ জড়িয়ে দিয়েছিল?"
          },
          {
            "en": "The labels, as-Sa'di says, were spoken to put off those who did not yet know the Qur'an. For it is the greatest of the lasting signs, proof of the Messenger's truthfulness, sufficient and healing; whoever seeks some other proof, or proposes some sign besides it, is ignorant and a wrongdoer, like these obstinate deniers. Ibn Kathir closes his passage the same way: the signs they witnessed at the Prophet's hands were clearer and more overwhelming than any shown with another prophet. None of the eight tafsirs fetched attaches a sound hadith to this verse.",
            "bn": "সা'দী বলেন, এসব নাম দেওয়া হয়েছিল যারা কুরআনকে তখনো চেনেনি, তাদের দূরে সরিয়ে রাখতে। অথচ কুরআনই সবচেয়ে বড় চিরস্থায়ী নিদর্শন, রাসূলের সত্যবাদিতার প্রমাণ, যথেষ্ট এবং শিফা। এর বাইরে যে অন্য প্রমাণ খোঁজে বা অন্য কোনো নিদর্শনের ফরমায়েশ দেয়, সে অজ্ঞ ও যালিম, এই জেদি অস্বীকারকারীদেরই মতো। ইবন কাসীরও তাঁর আলোচনা এভাবেই শেষ করেন: নবী ﷺ-এর হাতে তারা যেসব নিদর্শন দেখেছিল, তা অন্য যেকোনো নবীর নিদর্শনের চেয়ে স্পষ্ট ও প্রবল। যে আটটি তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          },
          {
            "en": "This needs saying plainly. The speakers here are the deniers of Quraysh in Makkah at that hour, and the verse records what they said about the Qur'an and its Messenger. It licenses nothing against any living person or community, neither a neighbour who doubts nor any people as a whole. The fourth verse has already placed the verdict where it belongs: my Lord knows what is said in the heaven and the earth. What the verse hands the reader is not a target but a mirror.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এখানে যারা কথা বলছে, তারা সে সময়ের মক্কায় কুরাইশের অস্বীকারকারীরা। কুরআন আর তার রাসূল সম্পর্কে তারা যা বলেছিল, আয়াতটি তা-ই লিপিবদ্ধ করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। সন্দেহে ভোগা কোনো প্রতিবেশীর বিরুদ্ধে নয়, কোনো জাতির বিরুদ্ধেও নয়। রায়টা কোথায় থাকবে, চতুর্থ আয়াত আগেই তা বলে দিয়েছে: আসমান ও যমীনে যা বলা হয়, আমার রব সব জানেন। আয়াতটি পাঠকের হাতে কোনো নিশানা তুলে দেয় না, তুলে দেয় একটা আয়না।"
          }
        ]
      },
      {
        "h": {
          "en": "Names That Spare Listening",
          "bn": "না শোনার সহজ নাম"
        },
        "p": [
          {
            "en": "Turn it inward. What the verse lays bare is a habit any of us can fall into: meeting words we cannot answer by giving them a name that frees us from answering. Only a dream. Only made up. Only poetry. The names need not agree with each other, because their work is not to describe but to excuse. When one fails, the next arrives. And at the end of the list comes the demand for some other proof, as though the proof already being recited could wait.",
            "bn": "এবার দৃষ্টিটা নিজের দিকে ফেরান। আয়াতটি যে অভ্যাস খুলে দেখায়, তাতে আমাদের যে কেউ পড়ে যেতে পারি। যে কথার জবাব দিতে পারি না, তাকে এমন একটা নাম দিয়ে দিই, যাতে আর জবাব দিতে না হয়। ওটা তো স্বপ্ন। ওটা তো বানানো। ওটা তো কবিতা মাত্র। নামগুলোর মধ্যে মিল থাকার দরকার পড়ে না, কারণ তাদের কাজ বর্ণনা করা নয়, অজুহাত জোগানো। একটা খাটে না, পরেরটা হাজির হয়। আর তালিকার শেষে আসে অন্য কোনো প্রমাণের দাবি, যেন যে প্রমাণ সামনে তিলাওয়াত হচ্ছে, সেটা অপেক্ষা করতে পারে।"
          },
          {
            "en": "So the verse asks something of the one reading it. When a passage of the Qur'an presses on a part of my life I would rather leave alone, do I sit with it, or do I file it away: not for me, not for now, not meant literally? If my reasons keep changing while my refusal stays the same, the reasons were never the point. The way out is the one as-Sa'di's reasoning points to: look at what was brought, read it, and let the words themselves be the sign they already are.",
            "bn": "তাই আয়াতটি পাঠকের কাছে কিছু চায়। কুরআনের কোনো অংশ যখন আমার জীবনের এমন জায়গায় চাপ দেয়, যেখানে হাত দিতে মন চায় না, তখন আমি কি তার সঙ্গে একটু বসি, নাকি তাকের উপর তুলে রাখি: এটা আমার জন্য নয়, এখন নয়, এর আক্ষরিক অর্থ নেওয়া যাবে না? আমার কারণগুলো যদি বারবার বদলায় অথচ অস্বীকারটা একই থাকে, তবে বুঝতে হবে কারণগুলো কখনোই আসল ব্যাপার ছিল না। বেরোনোর পথ সেটাই, যেদিকে সা'দীর যুক্তি ইশারা করে: যা আনা হয়েছে তার দিকে তাকান, পড়ুন, আর বাণীকে নিজেই সেই নিদর্শন হতে দিন, যা সে আগে থেকেই।"
          }
        ]
      }
    ]
  },
  "21:7": {
    "sections": [
      {
        "h": {
          "en": "The Whisper in Verse Three",
          "bn": "তিন নম্বর আয়াতের ফিসফাস"
        },
        "p": [
          {
            "en": "Earlier in the same surah its scene is already drawn. The reckoning has come near, yet the people meet each fresh reminder at play, their hearts distracted, and the wrongdoers among them draw aside to whisper. Al-Anbiyāʾ names their secret conversation before it names their objection, so that we hear the tone before the argument. This is not open challenge but a murmur passed hand to hand, the private sneer of people who will not say aloud what they are willing to insinuate in a corner.",
            "bn": "সূরাটি আগেই তার দৃশ্য এঁকে ফেলেছে। হিসাবের সময় ঘনিয়ে এসেছে, তবু মানুষ প্রতিটি নতুন উপদেশ শোনে খেলার ছলে, অন্তর অন্যমনস্ক, আর তাদের মধ্যের জালিমরা আড়ালে সরে গিয়ে ফিসফিস করে। আল-আম্বিয়া তাদের আপত্তির কথা বলার আগে বলে তাদের গোপন পরামর্শের কথা, যাতে যুক্তির আগে আমরা সুরটা শুনি। এটা খোলাখুলি চ্যালেঞ্জ নয়, কানে কানে ছড়ানো গুঞ্জন। যে কথা তারা প্রকাশ্যে বলবে না, কোণে দাঁড়িয়ে ইশারায় ঠিকই বলবে, এ তাদেরই চাপা টিটকারি।"
          },
          {
            "en": "What they murmur is a question that expects the answer no. Is this, they say in 21:3, anything but a human being like yourselves? Would you walk open-eyed into sorcery? The whole weight of the doubt rests on one word, human. A man eats, ages, tires and dies; how could such a one carry heaven's word? This verse answers that exact objection, and it does not soften it. It grants the humanity and then shows that the objection was never an objection at all.",
            "bn": "তাদের ফিসফিসানি এমন এক প্রশ্ন, যার উত্তর তারা আগেই ঠিক করে রেখেছে: না। ২১:৩ আয়াতে তারা বলে, এ কি তোমাদেরই মতো একজন মানুষ ছাড়া আর কিছু? তোমরা কি দেখেশুনে যাদুর কাছে যাবে? সন্দেহের পুরো ভার একটি শব্দের ওপর: মানুষ। মানুষ খায়, বুড়ো হয়, ক্লান্ত হয়, মারা যায়; এমন কেউ আসমানের বাণী বহন করবে কী করে? এ আয়াত ঠিক এই আপত্তিরই জবাব দেয়, আর আপত্তিটাকে একটুও হালকা করে না। মানুষ হওয়ার কথা মেনে নিয়েই দেখিয়ে দেয়, আপত্তিটা আসলে কোনো আপত্তিই ছিল না।"
          },
          {
            "en": "Their whispered complaint is not their only demand. Two verses before, in 21:5, they had called the revelation tangled dreams, or invention, or poetry, and dared him to bring a sign as the earlier messengers were sent with. So a pair of things is asked at once: a wonder to compel them, and a messenger unlike themselves. This verse takes up the latter demand and turns it over, by reminding them what the earlier messengers, the very ones they invoke, actually were in their own lives.",
            "bn": "চাপা গলার এই অভিযোগই তাদের একমাত্র দাবি নয়। দুই আয়াত আগে, ২১:৫ আয়াতে, তারা ওহিকে বলেছিল এলোমেলো স্বপ্ন, কখনো বানানো কথা, কখনো কবিতা। আর তাঁকে চ্যালেঞ্জ করেছিল, আগের রাসূলরা যেমন নিদর্শন নিয়ে এসেছিলেন, তেমন একটা নিদর্শন এনে দেখাতে। তাহলে তারা একসঙ্গে দুটো জিনিস চাইছে: মানতে বাধ্য করবে এমন এক অলৌকিক ঘটনা, আর তাদের মতো নয় এমন এক রাসূল। এ আয়াত দ্বিতীয় দাবিটা হাতে নিয়ে উল্টে দেয়। তারা যে আগের রাসূলদের দোহাই দিচ্ছে, তাঁরা নিজেদের জীবনে আসলে কেমন ছিলেন, সেটাই মনে করিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Only Men Were Sent",
          "bn": "পাঠানো হয়েছে শুধু মানুষ"
        },
        "p": [
          {
            "en": "And We sent not before you except men to whom We revealed: rijālan, men. Ibn Kathir reads the word at full strength. Every messenger who preceded Muhammad was a man, a human being; there was no angel among them. He gathers the Qur'an's own echoes, that God sent before the Prophet only men from the people of the towns (12:109), and that older nations too had scoffed, shall mere mortals guide us (64:6)? The pattern he draws is fixed and old.",
            "bn": "আর তোমার আগে আমি মানুষ ছাড়া কাউকে পাঠাইনি, যাদের কাছে আমি ওহি পাঠাতাম: রিজালান, মানুষ। ইবন কাসীর শব্দটিকে পুরো অর্থে নেন। মুহাম্মদের আগে যত রাসূল এসেছেন, সবাই ছিলেন মানুষ; তাঁদের মধ্যে কোনো ফেরেশতা ছিলেন না। এর সমর্থনে তিনি কুরআনের অন্য আয়াতগুলো একসঙ্গে আনেন: আল্লাহ নবীর আগে জনপদের অধিবাসীদের মধ্য থেকে কেবল মানুষকেই পাঠিয়েছেন (১২:১০৯), আর আগের জাতিগুলোও ঠাট্টা করে বলেছিল, মানুষই কি আমাদের পথ দেখাবে (৬৪:৬)? তাঁর দেখানো এই ধারা পুরনো, আর কখনো বদলায়নি।"
          },
          {
            "en": "At-Tabari turns the same word toward the deniers directly. We sent to every earlier nation only men like them, carrying what We willed to reveal of command and prohibition, and never angels. So what, he asks in God's own voice, have you found to reject in the sending of a messenger to you, when you are a man exactly as every messenger before you was to his people? Al-Baghawi states the negative plainly: We did not send angels to the ancients; We sent men and revealed to them.",
            "bn": "তাবারী একই শব্দকে সরাসরি অস্বীকারকারীদের দিকে ঘুরিয়ে দেন। আগের প্রতিটি জাতির কাছে আমি তাদেরই মতো মানুষ পাঠিয়েছি, আদেশ-নিষেধের যা ইচ্ছা তাদের কাছে ওহি করেছি; কখনো ফেরেশতা পাঠাইনি। তাহলে, আল্লাহর জবানিতে তিনি প্রশ্ন তোলেন, তোমাদের কাছে একজন রাসূল পাঠানোয় তোমরা আপত্তির কী পেলে, যখন তুমিও ঠিক তেমনই একজন মানুষ, যেমন তোমার আগের প্রত্যেক রাসূল ছিলেন নিজ জাতির কাছে? বাগাভী সোজাসাপ্টা বলেন: আগের লোকদের কাছে আমি ফেরেশতা পাঠাইনি, মানুষ পাঠিয়েছি আর তাদের কাছে ওহি করেছি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Angel They Demanded",
          "bn": "তারা যে ফেরেশতা চেয়েছিল"
        },
        "p": [
          {
            "en": "As-Sa'di reads this stretch of verses as one sustained reply to a doubt. The deniers reasoned: had he been a true messenger, he would be an angel who needs no food or drink, does not move through the markets, and never dies; since he is none of these, he is no messenger. Sa'di notes that the doubt is old and recurring. Rejection wears the same face in every age, he writes, so the words of the rejecters come to resemble one another across the centuries.",
            "bn": "সা'দী এই আয়াতগুলোকে পড়েন এক টানা জবাব হিসেবে। অস্বীকারকারীরা যুক্তি সাজিয়েছিল, সত্যিকারের রাসূল হলে তো সে হতো এমন ফেরেশতা যার খাবার-পানির দরকার নেই, বাজারে যে হাঁটে না, যে কখনো মরে না; এসবের কিছুই যেহেতু সে নয়, তাই সে রাসূল নয়। সা'দী মনে করিয়ে দেন, এ সন্দেহ পুরনো, বারবার ফিরে আসে। অস্বীকার প্রতি যুগেই একই চেহারার, তাই শতাব্দী পেরিয়েও অস্বীকারকারীদের কথাগুলো একটার সঙ্গে আরেকটা মিলে যায়।"
          },
          {
            "en": "Then Sa'di springs the trap hidden inside the objection. These same people affirm the messengers before Muhammad, if only Ibrahim (AS), whose prophethood every faction accepts and whose religion the idolaters claim as their own. Yet all of them were human, ate food, walked the markets and met death like anyone. So the very feature they use to deny Muhammad sits untouched in the prophets they already accept. Their argument, Sa'di says, they have themselves refuted by affirming its opposite; it collapses of its own contradiction.",
            "bn": "তারপর সা'দী তাদের আপত্তির ভেতরেই লুকানো ফাঁদটা টেনে বের করেন। এই লোকেরাই তো মুহাম্মদের আগের রাসূলদের, অন্তত ইবরাহীম (আঃ)-কে, স্বীকার করে, যাঁর নবুয়ত সব দলই মানে আর যাঁর দ্বীনকে মুশরিকরা নিজেদের বলে দাবি করে। অথচ তাঁরা সবাই ছিলেন মানুষ, খাবার খেতেন, বাজারে হাঁটতেন, আর সবার মতোই মৃত্যুবরণ করতেন। তাহলে যে বৈশিষ্ট্য দিয়ে তারা মুহাম্মদকে অস্বীকার করছে, সেটাই তো তাদের মেনে নেওয়া নবীদের মধ্যে অক্ষত রয়ে গেছে। সা'দী বলেন, তাদের যুক্তি তারা নিজেরাই খণ্ডন করেছে এর উল্টোটা মেনে নিয়ে; নিজের ভেতরের বিরোধেই তা ভেঙে পড়ে।"
          },
          {
            "en": "And if they retreat to denying human prophethood altogether, insisting a prophet must be a deathless angel who eats nothing, Sa'di points to the further Qur'anic answer he cites here. Had God sent an angel down, the matter would have been settled at once with no reprieve; and were the earth walked by settled angels, He would have sent them an angel from heaven. Revelation drawn straight from the angelic realm is more than human frames can bear, so mercy set a man in that place instead.",
            "bn": "আর তারা যদি পিছু হটে মানুষের নবুয়তকেই পুরোপুরি অস্বীকার করে, বলে যে নবীকে হতে হবে এমন অমর ফেরেশতা যে কিছুই খায় না, তবে সা'দী এখানে কুরআনের আরেকটি জবাব তুলে ধরেন। আল্লাহ যদি ফেরেশতা নামাতেন, তবে তখনই ফয়সালা হয়ে যেত, কোনো অবকাশ মিলত না। আর পৃথিবীতে যদি ফেরেশতারা নিশ্চিন্তে চলাফেরা করত, তবে তিনি আসমান থেকে তাদের কাছে ফেরেশতাকেই রাসূল করে পাঠাতেন। ফেরেশতাদের জগৎ থেকে সরাসরি ওহি নেওয়ার সাধ্য মানুষের শরীরের নেই। রহমত তাই সেই জায়গায় বসিয়েছে একজন মানুষকে।"
          }
        ]
      },
      {
        "h": {
          "en": "They Ate and They Died",
          "bn": "তাঁরা খেতেন, তাঁরা মরতেন"
        },
        "p": [
          {
            "en": "The next verse presses the same point onto the body. We did not make them forms that ate no food, nor were they immortal on earth. Ibn Kathir reads it as flat correction: rather they had bodies that ate, as another verse says the messengers all ate food and walked the markets to earn a living, and this lowered them not at all. Their mortality is stated as plainly, nor immortal, for they lived and then died, since no human before the Prophet was granted unending life.",
            "bn": "পরের আয়াত একই কথা বলে দেহের দিক থেকে। আমি তাদের এমন দেহ দিইনি যা খাবার খেত না, আর তারা অমরও ছিল না। ইবন কাসীরের কাছে এটা সোজাসুজি ভুল শুধরে দেওয়া: বরং তাঁদের দেহ খাবার খেত। যেমন আরেক আয়াত বলে, রাসূলরা সবাই খাবার খেতেন, রুজির খোঁজে বাজারে যেতেন, আর এতে তাঁদের মর্যাদা এতটুকুও কমেনি। তাঁদের মৃত্যুর কথাও তেমনি স্পষ্ট, 'অমরও ছিল না': তাঁরা বেঁচে ছিলেন, তারপর মারা গেছেন, কারণ নবীর আগে কোনো মানুষকে অনন্ত জীবন দেওয়া হয়নি।"
          },
          {
            "en": "This is why the surah lingers on eating and dying rather than waving them away. Hunger and death are not flaws that a real messenger would have escaped; they are the marks that he belongs among the very people he is sent to. What set the prophets apart, Ibn Kathir says, was not that they were spared the human condition but that revelation came to them, the angels bringing down God's rulings for His creation. The ordinary body was kept in place; only the message that reached it was extraordinary.",
            "bn": "এ কারণেই সূরাটি খাওয়া আর মৃত্যুর কথা উড়িয়ে না দিয়ে তার ওপর থামে। ক্ষুধা আর মৃত্যু এমন কোনো দোষ নয় যা থেকে সত্যিকারের রাসূল রেহাই পেতেন। বরং এগুলোই প্রমাণ করে, তিনি সেই মানুষদেরই একজন, যাদের কাছে তাঁকে পাঠানো হয়েছে। ইবন কাসীর বলেন, নবীদের আলাদা করেছে মানুষের স্বাভাবিক অবস্থা থেকে রেহাই নয়, বরং তাঁদের কাছে ওহি আসা: ফেরেশতারা আল্লাহর বিধান নিয়ে তাঁর সৃষ্টির কাছে নেমে আসতেন। সাধারণ দেহটা যেমন ছিল তেমনই রইল; অসাধারণ ছিল কেবল সেই বার্তা, যা তার কাছে পৌঁছাল।"
          }
        ]
      },
      {
        "h": {
          "en": "Ask Who Kept the Books",
          "bn": "কিতাবের ধারকদের জিজ্ঞেস করুন"
        },
        "p": [
          {
            "en": "So ask the people of the Reminder if you do not know. Read in the surah's own current, the command settles one thing: whether the earlier prophets were men or angels. If you are unsure, ask those who hold the older scriptures. At-Tabari, on the authority of Qatada, names them the people of the Torah and the Gospel, who will tell you the messengers were men who ate food and walked the markets. Al-Muyassar keeps it just as narrow: ask those who know the earlier revealed books.",
            "bn": "তোমরা যদি না জানো, তবে যিকরের অধিকারীদের জিজ্ঞেস করো। সূরার নিজের প্রসঙ্গে পড়লে এই আদেশ একটা বিষয়েরই মীমাংসা করে: আগের নবীরা মানুষ ছিলেন, নাকি ফেরেশতা। সন্দেহ থাকলে তাদের জিজ্ঞেস করো, যাদের কাছে আগের কিতাব আছে। তাবারী কাতাদার সূত্রে বলেন, এরা তাওরাত ও ইঞ্জিলের অনুসারী। তারাই বলে দেবে, রাসূলরা ছিলেন মানুষ, খাবার খেতেন, বাজারে চলাফেরা করতেন। মুয়াসসারও অর্থটা ঠিক তেমনি সীমিত রাখেন: আগের নাজিল হওয়া কিতাব সম্পর্কে যারা জানে, তাদের জিজ্ঞেস করো।"
          },
          {
            "en": "Al-Qurtubi explains why these people in particular. They were called ahl adh-dhikr because they carried the record of the prophets that the Arabs did not possess, and the pagans of Quraysh used to consult the People of the Book about Muhammad. Al-Baghawi adds a sharp turn: even those who denied the Prophet's own mission would not deny that the messengers were human, so their word here is decisive precisely because it comes from people who had no motive to help his case.",
            "bn": "বিশেষ করে এই লোকদেরই কেন, কুরতুবী তা ব্যাখ্যা করেন। তাদের 'যিকরের অধিকারী' বলা হয়েছে, কারণ নবীদের যে বিবরণ আরবদের কাছে ছিল না, তা তাদের কাছে সংরক্ষিত ছিল। আর কুরাইশের মুশরিকরা মুহাম্মদের ব্যাপারে আহলে কিতাবের কাছেই খোঁজ নিত। বাগাভী এতে একটা ধারালো কথা যোগ করেন: যারা নবীর নিজের রিসালাত অস্বীকার করত, তারাও এ কথা অস্বীকার করত না যে রাসূলরা মানুষ ছিলেন। তাই এখানে তাদের সাক্ষ্যই চূড়ান্ত, কারণ তা আসছে এমন লোকদের কাছ থেকে, তাঁর পক্ষ নেওয়ার কোনো কারণ যাদের ছিল না।"
          },
          {
            "en": "Ma'arif al-Qur'an sets the address at its widest. If you do not know whether the prophets of the past were angels or ordinary men, it explains, find out from the scholars of the Gospel and the Torah, for they know perfectly well that every prophet was a human being. The term may even reach all Jews and Christians, it adds, including those who never accepted the Prophet's mission, since on this single fact, the humanity of the messengers, their testimony and the Qur'an's claim agree.",
            "bn": "মাআরিফুল কুরআন সম্বোধনটাকে সবচেয়ে বড় পরিসরে দেখে। সেখানে বলা হয়েছে: আগের নবীরা ফেরেশতা ছিলেন নাকি সাধারণ মানুষ, তা যদি না জানো, তবে ইঞ্জিল ও তাওরাতের আলিমদের কাছ থেকে জেনে নাও। তারা ভালো করেই জানে, প্রত্যেক নবী ছিলেন মানুষ। এমনকি শব্দটি সব ইহুদি ও খ্রিস্টানকেও বোঝাতে পারে, তাদেরও যারা নবীর রিসালাত কখনো মানেনি। কারণ এই একটি বিষয়ে, অর্থাৎ রাসূলরা যে মানুষ ছিলেন, তাদের সাক্ষ্য আর কুরআনের দাবি মিলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Meaning, Two Readings",
          "bn": "এক অর্থ, দুই পাঠ"
        },
        "p": [
          {
            "en": "Not every commentator hears the same referent in ahl adh-dhikr. The majority, at-Tabari, al-Baghawi, and al-Qurtubi on Sufyan's authority, read the people of Torah and Gospel. Ibn Zayd reads dhikr as the Qur'an itself, and so the people of the Reminder as the knowing believers, citing that God Himself sent down the Reminder and guards it (15:9). At-Tabari also records the report of Ali (RA), we are the people of the Reminder. The commentators leave the two readings side by side rather than forcing one out.",
            "bn": "'আহলে যিকর' বলতে কাদের বোঝানো হয়েছে, তা নিয়ে সব তাফসীরকার একমত নন। বেশিরভাগের মতে, যেমন তাবারী, বাগাভী, আর সুফিয়ানের সূত্রে কুরতুবী, এরা তাওরাত ও ইঞ্জিলের অনুসারী। ইবন যায়দ যিকর বলতে বোঝেন কুরআনকেই, তাই তাঁর মতে আহলে যিকর হলেন জ্ঞানী মুমিনরা। দলিল হিসেবে তিনি আনেন আল্লাহর বাণী: তিনি নিজেই যিকর নাজিল করেছেন, আর তিনিই তা রক্ষা করেন (১৫:৯)। তাবারী আলী (রাঃ)-এর একটি বর্ণনাও উল্লেখ করেন: আমরাই আহলে যিকর। তাফসীরকাররা দুটি অর্থ পাশাপাশি রেখে দেন, জোর করে একটিকে বাদ দেন না।"
          },
          {
            "en": "From this same command later scholars drew a broad rule, that whoever lacks knowledge of a matter of religion must ask those who have it. Al-Qurtubi and as-Sa'di both take that wider lesson. But its force in al-Anbiyāʾ is narrower and sharper. Here the question is single and pointed, put to a specific witness for a specific purpose: were the earlier messengers mortal men? The verse widens into a general principle only after it has done its first work, closing the door on the demand for an angel.",
            "bn": "পরবর্তী আলিমরা এই আদেশ থেকেই একটা বড় নীতি বের করেছেন: দ্বীনের কোনো বিষয় যার জানা নেই, সে যেন জানা লোককে জিজ্ঞেস করে। কুরতুবী আর সা'দী দুজনেই এই বিস্তৃত শিক্ষাটা নেন। তবে আল-আম্বিয়ায় আয়াতটির জোর আরও সরু, আরও তীক্ষ্ণ। এখানে প্রশ্ন একটাই, নির্দিষ্ট এক সাক্ষীর কাছে নির্দিষ্ট এক উদ্দেশ্যে রাখা: আগের রাসূলরা কি মরণশীল মানুষ ছিলেন? প্রথম কাজটা সেরে, অর্থাৎ ফেরেশতার দাবির দরজা বন্ধ করে দেওয়ার পরেই আয়াতটি একটা সাধারণ নীতিতে ছড়িয়ে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reports Are",
          "bn": "এগুলো কী ধরনের বর্ণনা"
        },
        "p": [
          {
            "en": "A word on what stands behind these readings. The commentaries consulted for this verse attach no saying of the Prophet (ﷺ) to it; there is no sound hadith cited here, and that is itself worth stating rather than filling the space with a weak one. What the tafsirs carry are reports from the generation after him, Qatada glossing ahl adh-dhikr as the people of Torah and Gospel, Ibn Zayd glossing it as the people of the Qur'an. These are explanations of a phrase, not Prophetic narrations about the verse.",
            "bn": "এই অর্থগুলোর পেছনে কী আছে, সে বিষয়ে দু'টি কথা। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো বাণী যুক্ত করেনি। এখানে কোনো সহীহ হাদিস উদ্ধৃত হয়নি। দুর্বল কিছু দিয়ে জায়গা না ভরে এ কথাটা খোলাখুলি বলে দেওয়াই ভালো। তাফসীরে যা আছে তা তাঁর পরের প্রজন্মের বর্ণনা: কাতাদা 'আহলে যিকর' বলতে বুঝিয়েছেন তাওরাত ও ইঞ্জিলের অনুসারীদের, আর ইবন যায়দ বুঝিয়েছেন কুরআনের অনুসারীদের। এগুলো একটি শব্দবন্ধের ব্যাখ্যা, আয়াত সম্পর্কে নবীর বাণী নয়।"
          },
          {
            "en": "The report ascribed to Ali (RA), we are the people of the Reminder, at-Tabari transmits through a chain that later critics questioned, so it is passed on as a saying and not leaned on as proof. The real weight of the verse falls where the commentators put it, on the Qur'an explaining itself: the repeated statements that every messenger ate and walked and died, that none was made deathless, that earlier peoples raised the same complaint. Scripture answers the objection out of its own mouth.",
            "bn": "'আমরাই আহলে যিকর': আলী (রাঃ)-এর নামে প্রচলিত এই বর্ণনাটি তাবারী এনেছেন এমন এক সনদে, যা নিয়ে পরের সমালোচকরা প্রশ্ন তুলেছেন। তাই কথাটা একটা উক্তি হিসেবে উল্লেখ করা হয়, দলিল হিসেবে এর ওপর ভর করা হয় না। আয়াতের আসল ভার সেখানেই, যেখানে তাফসীরকাররা রেখেছেন: কুরআন নিজেই নিজেকে ব্যাখ্যা করছে। বারবার বলছে, প্রত্যেক রাসূল খেতেন, হাঁটতেন, মারা যেতেন; কাউকে অমর করা হয়নি; আগের জাতিরাও একই অভিযোগ তুলেছিল। কুরআন আপত্তির জবাব দেয় নিজের মুখেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Messenger You Can Follow",
          "bn": "যাঁকে অনুসরণ করা যায়"
        },
        "p": [
          {
            "en": "Turn the objection over and it becomes the gift. A messenger who ate at a table, worked with his hands, felt hunger and fatigue and grief, and in the end tasted death, is a messenger a human being can actually follow. An angel could be marveled at but not imitated; you cannot pattern a life on a being that never tires. Because the Prophet (ﷺ) lived a fully human life, every part of it, his patience, his dealings, his worship, his rest, becomes a path a person can walk.",
            "bn": "আপত্তিটা উল্টে দেখুন, সেটাই হয়ে ওঠে উপহার। যে রাসূল দস্তরখানে বসে খেতেন, নিজ হাতে কাজ করতেন, ক্ষুধা, ক্লান্তি আর শোক অনুভব করতেন, আর শেষে মৃত্যুর স্বাদ নিয়েছেন, তাঁকেই একজন মানুষ সত্যিকার অর্থে অনুসরণ করতে পারে। ফেরেশতাকে দেখে বিস্মিত হওয়া যায়, কিন্তু তার অনুকরণ করা যায় না; যে কখনো ক্লান্ত হয় না, তার আদলে জীবন গড়া যায় না। নবী ﷺ পুরোপুরি মানুষের জীবন কাটিয়েছেন বলেই তাঁর জীবনের প্রতিটি দিক, তাঁর ধৈর্য, লেনদেন, ইবাদত, বিশ্রাম, হয়ে উঠেছে এমন পথ, যে পথে একজন মানুষ হাঁটতে পারে।"
          },
          {
            "en": "The whisper from the surah's opening did not die with Quraysh. It returns whenever we treat the Prophet's ordinary example as too plain to bother with, or wait for some spectacle before obeying what is already clear. The verse quietly refuses both. It grants that he was a man and makes that the reason to listen, not the excuse to turn away. The question it leaves is personal: which piece of that human life, offered to me as a road, am I still declining to take?",
            "bn": "সূরার শুরুর সেই ফিসফিসানি কুরাইশের সঙ্গেই মরে যায়নি। যখনই আমরা নবীর সাধারণ আদর্শকে মামুলি ভেবে পাশ কাটাই, কিংবা যা আগেই স্পষ্ট তা মানার আগে কোনো চমকের অপেক্ষায় বসে থাকি, তখনই তা ফিরে আসে। আয়াতটি চুপচাপ দুটোকেই নাকচ করে দেয়। তিনি মানুষ ছিলেন, এ কথা মেনে নিয়ে সেটাকেই বানায় তাঁর কথা শোনার কারণ, মুখ ফেরানোর অজুহাত নয়। শেষে যে প্রশ্ন থাকে, তা একান্ত নিজের: সেই মানবজীবনের কোন অংশটা আমার সামনে পথ হিসেবে রাখা আছে, অথচ আমি এখনো সে পথে পা বাড়াইনি?"
          }
        ]
      }
    ]
  },
  "21:10": {
    "sections": [
      {
        "h": {
          "en": "Turning From Them to You",
          "bn": "তাদের কথা থেকে আপনাদের দিকে"
        },
        "p": [
          {
            "en": "The passage before this verse is a record of excuses. In 21:5 the Qur'an is called a jumble of dreams, then a forgery, then poetry, and a sign is demanded like those the earlier messengers brought. Verse 21:6 answers that no town destroyed before them had believed, 21:7 and 21:8 that every messenger was a man who ate food and did not live forever, and 21:9 that Allah kept His promise to them. Then 21:10 stops describing the listeners and speaks to them: la-qad anzalna ilaykum kitaban fihi dhikrukum, afala ta'qilun.",
            "bn": "এ আয়াতের আগের অংশটা যেন অজুহাতের এক তালিকা। ২১:৫ আয়াতে কুরআনকে প্রথমে বলা হয় এলোমেলো স্বপ্ন, তারপর বানানো কথা, তারপর কবিতা। সঙ্গে দাবি ওঠে, আগের রাসূলদের মতো কোনো নিদর্শন আনা হোক। ২১:৬ আয়াত জবাব দেয়, এদের আগে যত জনপদ ধ্বংস হয়েছে, তাদের একটিও ঈমান আনেনি। ২১:৭ ও ২১:৮ আয়াত বলে, প্রত্যেক রাসূল ছিলেন মানুষ, খাবার খেতেন, চিরকাল বেঁচে থাকেননি। ২১:৯ আয়াত বলে, আল্লাহ তাঁদের দেওয়া ওয়াদা পূরণ করেছেন। এরপর ২১:১০ আয়াত শ্রোতাদের বর্ণনা থামিয়ে সরাসরি তাদের সম্বোধন করে: লাকাদ আনযালনা ইলাইকুম কিতাবান ফীহি যিকরুকুম, আফালা তা'কিলূন।"
          },
          {
            "en": "The verse is eight Arabic words. Al-Qurtubi identifies kitaban, a Book, as the Qur'an, and reads fihi dhikrukum as a small sentence of its own that describes the Book: a Book, in it your dhikr. Ibn Kathir opens his comment by saying that Allah here draws attention to the honour of the Qur'an and urges them to know its worth. The verse does not argue. It states what has been sent down and to whom, then asks one question and leaves the listeners to answer it.",
            "bn": "আরবিতে আয়াতটি মাত্র আটটি শব্দ। কুরতুবী বলেন, কিতাবান মানে কুরআন। আর ফীহি যিকরুকুম তাঁর মতে আলাদা একটি ছোট বাক্য, যা কিতাবের পরিচয় দেয়: এক কিতাব, যার ভেতরে তোমাদের যিকর। ইবন কাসীর তাঁর আলোচনা শুরু করেন এই বলে যে, আল্লাহ এখানে কুরআনের মর্যাদার দিকে দৃষ্টি ফেরাচ্ছেন এবং তাদের উৎসাহ দিচ্ছেন এর কদর বুঝতে। আয়াতটি তর্কে যায় না। কী নাযিল হয়েছে আর কার প্রতি, শুধু এটুকু জানিয়ে একটি প্রশ্ন রাখে, উত্তরের ভার ছেড়ে দেয় শ্রোতার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Quraysh, the Arabs, or All",
          "bn": "কুরাইশ, আরব, নাকি সবাই"
        },
        "p": [
          {
            "en": "Ilaykum, to you, is plural, and the commentators fetched for this verse draw its edge in three places. Al-Baghawi fills it in with a direct call: O company of Quraysh. Ma'arif al-Qur'an reads it through the language of the revelation, saying that the sending down of the Qur'an in Arabic is a great honour and lasting renown for the Arabs, which they should value as such. As-Sa'di widens the address to everyone to whom the Messenger was sent.",
            "bn": "ইলাইকুম, অর্থাৎ তোমাদের প্রতি, শব্দটি বহুবচন। এ আয়াতের যে তাফসীরগুলো হাতে আছে, তারা এর সীমা টানেন তিনটি জায়গায়। বাগাভী সরাসরি সম্বোধন জুড়ে দেন: হে কুরাইশের দল। মাআরিফুল কুরআন শব্দটি পড়ে নাযিলের ভাষার দিক থেকে। তার মতে কুরআন আরবিতে নাযিল হওয়া আরবদের জন্য বিরাট সম্মান আর চিরস্থায়ী খ্যাতি, এর কদর তাদের বোঝা উচিত। সা'দী সম্বোধনকে আরও ছড়িয়ে দেন: যাদের কাছেই রাসূলকে পাঠানো হয়েছে, তারা সবাই।"
          },
          {
            "en": "These read less like rival claims than like circles of different width. The first hearers in Makkah were Quraysh, the Book came in the speech of the Arabs, and the Messenger was sent beyond both. As-Sa'di's circle is the widest, and it is this circle that lets a later reader hear the verse as spoken to them. Al-Baghawi, in the same sentence that names Quraysh, adds that the honour is for whoever believes in the Book, and Ma'arif, as the last section shows, ties the Arabs' standing to the Qur'an rather than to tribe or language.",
            "bn": "তিনটি মতকে পরস্পরবিরোধী না ভেবে ভিন্ন ভিন্ন মাপের বৃত্ত ভাবাই সহজ। মক্কায় প্রথম শ্রোতা ছিল কুরাইশ। কিতাব এসেছে আরবদের ভাষায়। আর রাসূলকে পাঠানো হয়েছে এ দুইয়েরও বাইরে। সা'দীর বৃত্তটাই সবচেয়ে বড়, আর সেটাই পরের যুগের পাঠককে আয়াতটি নিজের প্রতি বলা কথা হিসেবে শুনতে দেয়। বাগাভী যে বাক্যে কুরাইশের নাম নেন, সেখানেই যোগ করেন, এ মর্যাদা তার জন্য যে কিতাবের উপর ঈমান আনে। আর মাআরিফুল কুরআন, শেষ অংশে যেমন দেখা যাবে, আরবদের অবস্থানকে বংশ বা ভাষার সঙ্গে নয়, কুরআনের সঙ্গে বেঁধে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Dhikrukum Holds",
          "bn": "যিকরুকুম শব্দে কী আছে"
        },
        "p": [
          {
            "en": "The commentators fetched here give dhikrukum several senses and do not all settle on one. Ibn Kathir lists three early answers in a row. Ibn 'Abbas (RA) said: your honour. Mujahid said: your talk, hadithukum. Al-Hasan said: your religion. At-Tabari opens his entry by saying that the people of interpretation differed over the meaning. He gives Mujahid's reading first, through two separate chains, one by way of Ibn Abi Najih and one by way of Ibn Jurayj, and both end in the same single word: hadithukum, your talk.",
            "bn": "এখানে যে তাফসীরগুলো দেখা হয়েছে, তারা যিকরুকুম শব্দের একাধিক অর্থ দেন, সবাই একটিতে এসে থামেন না। ইবন কাসীর পরপর তিনটি প্রাচীন মত আনেন। ইবন আব্বাস (রাঃ) বলেছেন: তোমাদের মর্যাদা। মুজাহিদ বলেছেন: তোমাদের কথা, হাদীসুকুম। হাসান বলেছেন: তোমাদের দ্বীন। তাবারী আলোচনা শুরু করেন এই বলে যে, এর অর্থ নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। প্রথমে তিনি আনেন মুজাহিদের মত, দুটি আলাদা সনদে। একটি ইবন আবী নাজীহের সূত্রে, অন্যটি ইবন জুরাইজের সূত্রে। দুটিই শেষ হয় একই শব্দে: হাদীসুকুম, তোমাদের কথা।"
          },
          {
            "en": "At-Tabari then relays a saying of Sufyan: the Qur'an came down with noble traits of character, makarim al-akhlaq, and Sufyan quotes this very verse as his evidence. Al-Baghawi reports al-Hasan more fully: in it is the mention of what you need of the matter of your religion. Al-Qurtubi gathers the most. Besides honour and Mujahid's talk, he gives, under the words it is said, the mention of your religion, the rulings of your law and the reward or punishment you are heading for; and, again as it is said, your noble traits and good deeds.",
            "bn": "এরপর তাবারী সুফইয়ানের একটি কথা আনেন: কুরআন নাযিল হয়েছে উত্তম চরিত্র, মাকারিমুল আখলাক নিয়ে। আর প্রমাণ হিসেবে সুফইয়ান এই আয়াতটিই পড়ে শোনান। বাগাভী হাসানের মতটি আরেকটু বিস্তারিতভাবে আনেন: এতে আছে তোমাদের দ্বীনের যা কিছু তোমাদের দরকার, তার উল্লেখ। সবচেয়ে বেশি মত জড়ো করেন কুরতুবী। মর্যাদা আর মুজাহিদের 'কথা' ছাড়াও তিনি 'বলা হয়' বলে আনেন আরেকটি মত: তোমাদের দ্বীনের বিষয়, তোমাদের শরীয়তের বিধান, আর যে সওয়াব বা শাস্তির দিকে তোমরা চলেছ, তার উল্লেখ। আবার 'বলা হয়' বলেই আনেন: তোমাদের উত্তম চরিত্র আর ভালো আমল।"
          },
          {
            "en": "He adds one more, from Sahl ibn 'Abdullah: acting on that in which your life lies. So the readings sit side by side: honour, talk, religion, character, and the life that comes from acting on the Book. Ibn Kathir names Ibn 'Abbas for honour; at-Tabari, who prefers honour, credits it only to others who said so. The Muyassar joins two words, might and honour, and adds both worlds to them: in it is your might and your honour in this world and the next, if you take its reminder.",
            "bn": "কুরতুবী আরও একটি মত যোগ করেন সাহল ইবন আবদুল্লাহর কাছ থেকে: যাতে তোমাদের জীবন, সেটার উপর আমল করা। তাহলে মতগুলো পাশাপাশি দাঁড়ায় এভাবে: মর্যাদা, কথা, দ্বীন, চরিত্র, আর কিতাবের উপর আমল করে পাওয়া জীবন। মর্যাদার মতটি ইবন কাসীর ইবন আব্বাস (রাঃ)-এর নামে আনেন। তাবারী নিজে এই মতকেই অগ্রাধিকার দেন, কিন্তু তিনি এটি শুধু 'অন্যরা বলেছেন' বলে উল্লেখ করেন। মুয়াসসার দুটি শব্দ একসঙ্গে আনে, ইজ্জত আর মর্যাদা, সঙ্গে দুই জগৎ: এতে আছে দুনিয়া ও আখিরাতে তোমাদের ইজ্জত ও মর্যাদা, যদি তোমরা এর থেকে উপদেশ নাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Closest to the Word",
          "bn": "শব্দের অর্থের সবচেয়ে কাছে"
        },
        "p": [
          {
            "en": "At-Tabari does what the others mostly leave undone: he chooses. After setting out talk on one side and honour on the other, Abu Ja'far says that the second saying is closer to the meaning of the word. He then reaches back to Sufyan and says the preferred reading is close to what Sufyan said. His reason comes in a single clause: it is an honour for whoever follows the Book and acts on what is in it. The choice is stated as his own.",
            "bn": "অন্যরা যা সাধারণত করেন না, তাবারী তা করেন: তিনি একটি মত বেছে নেন। একদিকে 'কথা', অন্যদিকে 'মর্যাদা', দুটো মত সাজিয়ে আবু জা'ফর বলেন, দ্বিতীয় মতটিই শব্দের অর্থের বেশি কাছাকাছি। তারপর সুফইয়ানের কথায় ফিরে গিয়ে বলেন, এই পছন্দের মতটি সুফইয়ানের কথারই কাছাকাছি। কারণটা তিনি দেন এক বাক্যে: যে কিতাবের অনুসরণ করে আর এর ভেতরে যা আছে তার উপর আমল করে, তার জন্য এটি মর্যাদা। এই বাছাই তিনি নিজের মত হিসেবেই বলেছেন।"
          },
          {
            "en": "Al-Qurtubi reaches a similar place by another road. He puts honour first, and after listing the rest he says in his own voice that these sayings share one meaning and the first takes them all in, since every one of them is an honour. Mujahid, in at-Tabari's second chain, also adds a pointer on the closing words afala ta'qilun. He points to 23:71 in al-Mu'minun: bal ataynahum bi-dhikrihim, fa-hum 'an dhikrihim mu'ridun, We brought them their dhikr, and from their dhikr they turn away.",
            "bn": "কুরতুবী অন্য পথ ধরে প্রায় একই জায়গায় পৌঁছান। তিনি মর্যাদার মতটি প্রথমে রাখেন। বাকি মতগুলো গুনিয়ে নিজের ভাষায় বলেন, এসব মতের অর্থ আসলে একটাই, আর প্রথম মতটি সবগুলোকে ধারণ করে, কারণ এর প্রতিটিই মর্যাদা। এদিকে তাবারীর দ্বিতীয় সনদে মুজাহিদ আয়াতের শেষ কথা আফালা তা'কিলূন-এর উপর একটি ইঙ্গিতও জুড়ে দেন। তিনি দেখিয়ে দেন সূরা মু'মিনূনের ২৩:৭১ আয়াত: বাল আতাইনাহুম বিযিকরিহিম, ফাহুম আন যিকরিহিম মু'রিদূন। অর্থাৎ আমি তাদের কাছে তাদের যিকর এনেছি, অথচ নিজেদের যিকর থেকেই তারা মুখ ফিরিয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour That Must Be Taken Up",
          "bn": "যে মর্যাদা হাতে তুলে নিতে হয়"
        },
        "p": [
          {
            "en": "On one point the sources agree with unusual consistency: the honour is conditional. At-Tabari says it is an honour for whoever follows the Book and acts on what is in it. Al-Baghawi says it is an honour for whoever believes in it. Al-Qurtubi says the Book is an honour for our Prophet ﷺ because it is his miracle, and an honour for us if we act on what is in it. The Muyassar and as-Sa'di both write the same condition into their gloss with one phrase: if you take its reminder.",
            "bn": "একটি বিষয়ে তাফসীরগুলো আশ্চর্য রকম একমত: মর্যাদাটা শর্তসাপেক্ষ। তাবারী বলেন, যে কিতাবের অনুসরণ করে আর এর উপর আমল করে, তার জন্য এটি মর্যাদা। বাগাভী বলেন, যে এর উপর ঈমান আনে, তার জন্য মর্যাদা। কুরতুবী বলেন, কিতাবটি আমাদের নবী ﷺ-এর জন্য মর্যাদা, কারণ এটি তাঁর মু'জিযা। আর আমাদের জন্য মর্যাদা, যদি আমরা এর উপর আমল করি। মুয়াসসার ও সা'দী দুজনেই তাদের ব্যাখ্যায় একই শর্ত একই কথায় বসিয়ে দেন: যদি তোমরা এর থেকে উপদেশ নাও।"
          },
          {
            "en": "As-Sa'di spells out what taking the reminder involves. Your honour, your pride and your elevation lie in it, he says, if you take reminder from the true reports it carries and believe them, carry out what it commands and keep away from what it forbids. The verb he uses, tadhakkartum, comes from the same root as dhikr, so in his sentence the reminder and the honour are drawn from one word: the Book reminds, and the one who takes the reminder is raised.",
            "bn": "উপদেশ নেওয়া বলতে কী বোঝায়, সা'দী তা খুলে বলেন। তাঁর ভাষায়, তোমাদের মর্যাদা, গৌরব আর উন্নতি এতেই আছে। তবে শর্ত হলো, এতে যে সত্য খবরগুলো আছে, তা থেকে উপদেশ নিয়ে সেগুলো বিশ্বাস করবে, এর হুকুম পালন করবে, আর এর নিষেধ থেকে দূরে থাকবে। তিনি যে ক্রিয়াটি ব্যবহার করেন, তাযাক্কারতুম, সেটি যিকর শব্দের একই ধাতু থেকে এসেছে। ফলে তাঁর বাক্যে উপদেশ আর মর্যাদা একই শব্দ থেকে উঠে আসে। কিতাব মনে করিয়ে দেয়, আর যে মনে রাখে, সে উপরে ওঠে।"
          },
          {
            "en": "Ibn Kathir, al-Baghawi and al-Qurtubi each set beside this verse another from Surah az-Zukhruf: wa-innahu la-dhikrun laka wa-li-qawmika, wa-sawfa tus'alun, and indeed it is a dhikr for you and your people, and you will be questioned (43:44). They cite it as the parallel and leave it there. For the reader the conditional honour has a plain consequence. A Book that raises those who act on it is not a family heirloom. It comes as a trust, and the honour and the responsibility arrive in the same hand.",
            "bn": "ইবন কাসীর, বাগাভী ও কুরতুবী তিনজনই এ আয়াতের পাশে সূরা যুখরুফের একটি আয়াত রাখেন: ওয়া ইন্নাহু লাযিকরুল লাকা ওয়ালি কাওমিকা, ওয়া সাওফা তুস'আলূন। অর্থাৎ নিশ্চয়ই এটি তোমার ও তোমার কওমের জন্য যিকর, আর অচিরেই তোমাদের জিজ্ঞেস করা হবে (৪৩:৪৪)। তাঁরা এটিকে সমান্তরাল আয়াত হিসেবে উল্লেখ করেই থেমে যান। পাঠকের জন্য শর্তসাপেক্ষ মর্যাদার ফল খুব সোজা। যে কিতাব তার উপর আমলকারীকে উঁচু করে, তা কোনো পারিবারিক উত্তরাধিকার নয়। এটি আসে আমানত হিসেবে। মর্যাদা আর দায়িত্ব, দুটোই আসে একই হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Proof For You or Against",
          "bn": "পক্ষে প্রমাণ, নাকি বিপক্ষে"
        },
        "p": [
          {
            "en": "Al-Qurtubi closes his comment with a saying of the Prophet ﷺ as evidence that the Book honours those who act on it: al-Qur'anu hujjatun laka aw 'alayka, the Qur'an is a proof for you or against you. He names no collection. The words are found inside a longer saying that Muslim records in his Sahih. It is not a report about this verse or its occasion; al-Qurtubi brings it in as a general teaching that fits the verse.",
            "bn": "কুরতুবী তাঁর আলোচনা শেষ করেন নবী ﷺ-এর একটি বাণী দিয়ে, প্রমাণ হিসেবে যে কিতাব তার উপর আমলকারীকেই মর্যাদা দেয়: আলকুরআনু হুজ্জাতুন লাকা আও আলাইকা, কুরআন তোমার পক্ষে অথবা তোমার বিপক্ষে প্রমাণ। তিনি কোনো হাদীসগ্রন্থের নাম বলেননি। কথাটি পাওয়া যায় একটি দীর্ঘ হাদীসের ভেতরে, যা মুসলিম তাঁর সহীহ গ্রন্থে বর্ণনা করেছেন। হাদীসটি এ আয়াত বা এর নাযিলের প্রেক্ষাপট নিয়ে নয়। কুরতুবী একে এনেছেন একটি সাধারণ শিক্ষা হিসেবে, যা আয়াতের সঙ্গে মিলে যায়।"
          },
          {
            "en": "Sahih Muslim 223: \"Abu Malik at-Ash'ari reported: The Messenger of Allah (ﷺ) said: Cleanliness is half of faith and al-Hamdu Lillah (all praise and gratitude is for Allah alone) fills the scale, and Subhan Allah (Glory be to Allah) and al-Hamdu Lillah fill up what is between the heavens and the earth, and prayer is a light, and charity is proof (of one's faith) and endurance is a brightness and the Holy Qur'an is a proof on your behalf or against you. All men go out early in the morning and sell themselves, thereby setting themselves free or destroying themselves.\"",
            "bn": "সহীহ মুসলিম ২২৩: \"আবু মালিক আশআরী (রাঃ) বলেন, রাসূলুল্লাহ ﷺ বলেছেন: পবিত্রতা ঈমানের অর্ধেক। আলহামদুলিল্লাহ মীযানের পাল্লা ভরে দেয়। সুবহানাল্লাহ আর আলহামদুলিল্লাহ আসমান ও যমীনের মাঝখানের সবকিছু ভরে দেয়। নামায আলো, সদকা প্রমাণ, সবর উজ্জ্বল দীপ্তি, আর কুরআন তোমার পক্ষে অথবা তোমার বিপক্ষে প্রমাণ। প্রত্যেক মানুষ ভোরে বেরিয়ে পড়ে নিজেকে বিক্রি করে। তাতে কেউ নিজেকে মুক্ত করে, কেউ নিজেকে ধ্বংস করে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Read beside 21:10, the clause turns the honour of the verse into something with two sides. The same Book that is your dhikr can be called as a witness for you or against you, and which of the two it becomes depends on what you do with it. The saying's closing line points the same way: every person goes out in the morning and sells himself, either setting himself free or ruining himself. Al-Qurtubi himself uses only the clause about the Qur'an.",
            "bn": "২১:১০ আয়াতের পাশে রেখে পড়লে এই বাক্যটি আয়াতের মর্যাদাকে দুই দিকওয়ালা করে তোলে। যে কিতাব আপনার যিকর, সেই কিতাবই আপনার পক্ষে সাক্ষী হতে পারে, আবার বিপক্ষেও। কোনটা হবে, তা নির্ভর করে কিতাবটি নিয়ে আপনি কী করেন তার উপর। হাদীসের শেষ বাক্যও একই দিকে ইশারা করে: প্রত্যেক মানুষ সকালে বেরিয়ে নিজেকে বিক্রি করে, হয় নিজেকে মুক্ত করে, নয়তো ধ্বংস করে। কুরতুবী নিজে কেবল কুরআন সম্পর্কিত অংশটুকুই ব্যবহার করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question That Halts",
          "bn": "যে প্রশ্ন থামিয়ে দেয়"
        },
        "p": [
          {
            "en": "The verse ends on afala ta'qilun, will you not reason? Al-Qurtubi calls it a question whose meaning is tawqif: asked not to gain information but to bring the listener to a stop before the matter. Ibn Kathir's English abridgement glosses it: will you not understand this blessing, and accept it? The Muyassar asks: will you not understand what I have favoured you with over others? Each makes the question about the gift just named.",
            "bn": "আয়াতটি শেষ হয় আফালা তা'কিলূন দিয়ে: তবুও কি তোমরা বুঝবে না? কুরতুবী বলেন, এ প্রশ্নের অর্থ তাওকীফ। কিছু জানার জন্য প্রশ্নটা করা হয়নি, করা হয়েছে শ্রোতাকে বিষয়টির সামনে দাঁড় করিয়ে থামিয়ে দিতে। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণের ব্যাখ্যা: তোমরা কি এই নিয়ামত বুঝবে না, আর গ্রহণ করবে না? মুয়াসসারের প্রশ্ন: অন্যদের উপর তোমাদের যা দিয়ে আমি শ্রেষ্ঠত্ব দিয়েছি, তা কি বুঝবে না? প্রত্যেকেই প্রশ্নটাকে বেঁধে দেন সদ্য উল্লেখ করা দানের সঙ্গে।"
          },
          {
            "en": "As-Sa'di asks it as: will you not understand what benefits you and what harms you? Then he presses it hard. How can you not be content with, and work for, what holds your honour in this world and the next? Had you sound minds, he says, you would have taken this path; since you did not, and took other roads that hold your lowliness and misery in both worlds, it is known that you have no sound reasoning. In his reading reason is not cleverness. It shows itself in what a person chooses to follow.",
            "bn": "সা'দী প্রশ্নটা পড়েন এভাবে: কিসে তোমাদের লাভ আর কিসে ক্ষতি, তা কি তোমরা বুঝবে না? তারপর তিনি কঠিন চাপ দেন। দুনিয়া ও আখিরাতে যাতে তোমাদের মর্যাদা, তাতে তোমরা কেন সন্তুষ্ট হও না, কেন তার জন্য কাজ করো না? তাঁর কথায়, তোমাদের যদি বুদ্ধি থাকত, এ পথেই চলতে। যেহেতু চলোনি, বরং এমন পথ ধরেছ যাতে দুই জগতেই তোমাদের হীনতা আর দুর্ভাগ্য, তাই বোঝা গেল তোমাদের সুস্থ বিবেচনা নেই। সা'দীর পাঠে বুদ্ধি মানে চালাকি নয়। মানুষ কিসের অনুসরণ বেছে নেয়, তাতেই বুদ্ধির পরিচয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not by Tribe or Tongue",
          "bn": "বংশ বা ভাষার জোরে নয়"
        },
        "p": [
          {
            "en": "Two commentators look to history. As-Sa'di says the verse is borne out by what happened: those who believed in the Messenger and took reminder from the Qur'an, the Companions and those after them, gained elevation, renown and honour over kings, while those who did not raise their heads with it met contempt and lowliness. Ma'arif al-Qur'an says the Arabs held sway over the world for a long time by the blessing of the Qur'an, and adds its own caveat: not because of any tribal or linguistic supremacy, but because of the Qur'an.",
            "bn": "দুজন তাফসীরকার ইতিহাসের দিকে তাকান। সা'দী বলেন, যা ঘটেছে তা-ই এ আয়াতের সত্যতার সাক্ষী। যারা রাসূলের উপর ঈমান এনে কুরআন থেকে উপদেশ নিয়েছিলেন, সাহাবারা আর তাঁদের পরের লোকেরা, তাঁরা পেয়েছিলেন উন্নতি, খ্যাতি আর রাজাদের উপরেও মর্যাদা। আর যারা এ কুরআন দিয়ে মাথা তোলেনি, তাদের ভাগ্যে জুটেছে ঘৃণা আর হীনতা। মাআরিফুল কুরআন বলে, কুরআনের বরকতে আরবরা দীর্ঘকাল দুনিয়ায় প্রভাব বিস্তার করেছিল। সঙ্গে নিজেই একটি শর্ত জুড়ে দেয়: এটা কোনো গোত্রীয় বা ভাষাগত শ্রেষ্ঠত্বের কারণে নয়, কুরআনের কারণে।"
          },
          {
            "en": "Those are their readings, given as theirs. The verse itself names no nation and promises no rule. It was addressed to Quraysh, to the Arabs and to all to whom the Messenger was sent, and it questions those who do not reason about the Book. It licenses no pride of blood or language, no contempt for any living person or community, and no claim about any present-day state or politics. As-Sa'di's own sentence draws the line in the right place: what raised people was taking the reminder, and what lowered them was leaving it.",
            "bn": "এগুলো তাঁদের নিজস্ব পাঠ, তাঁদের নামেই বলা হলো। আয়াতটি নিজে কোনো জাতির নাম নেয় না, কোনো শাসনের প্রতিশ্রুতিও দেয় না। এর সম্বোধন কুরাইশ, আরব আর যাদের কাছে রাসূলকে পাঠানো হয়েছে তাদের সবার প্রতি। আর যারা কিতাব নিয়ে ভাবে না, আয়াত তাদের প্রশ্ন করে। এ আয়াত বংশ বা ভাষার অহংকারের অনুমতি দেয় না। জীবিত কোনো মানুষ বা সম্প্রদায়কে তুচ্ছ করার অনুমতি দেয় না। আজকের কোনো রাষ্ট্র বা রাজনীতির পক্ষে দাবি তোলারও অনুমতি দেয় না। সা'দীর নিজের বাক্যই সীমাটা ঠিক জায়গায় টানে: মানুষকে উঁচু করেছিল উপদেশ গ্রহণ, আর নিচু করেছিল তা ছেড়ে দেওয়া।"
          },
          {
            "en": "Which brings the verse back to the reader. A Book has been sent down in which is my dhikr, whichever sense of the word lies closest: my honour, my talk, my religion, my character, my life. None of these is mine by owning a copy or by being born near the language it came in. The honour arrives in the doing: believing its reports, carrying out its commands, keeping clear of what it forbids. The question at the end is still open, and it is put to me: will you not reason?",
            "bn": "কথাটা তাহলে পাঠকের কাছেই ফিরে আসে। এমন এক কিতাব নাযিল হয়েছে, যাতে আমার যিকর আছে। শব্দটির যে অর্থই সবচেয়ে কাছের হোক: আমার মর্যাদা, আমার কথা, আমার দ্বীন, আমার চরিত্র, আমার জীবন। এর কোনোটাই আমার হয়ে যায় না একটা কপি ঘরে রাখলে, কিংবা যে ভাষায় কিতাব এসেছে তার কাছাকাছি জন্ম নিলে। মর্যাদা আসে আমলের ভেতর দিয়ে: এর খবর বিশ্বাস করা, হুকুম মানা, নিষেধ থেকে দূরে থাকা। শেষের প্রশ্নটা এখনো খোলা, আর তা আমাকেই জিজ্ঞেস করা হচ্ছে: তবুও কি তোমরা বুঝবে না?"
          }
        ]
      }
    ]
  },
  "21:11": {
    "sections": [
      {
        "h": {
          "en": "A Count Left Unfinished",
          "bn": "যে গণনা শেষ হয় না"
        },
        "p": [
          {
            "en": "The verse before this one ends on a question: We have sent down to you a Book in which is your mention; will you not then reason? (21:10). Verse 11 answers the silence with a count. Wa kam qasamna min qaryatin kanat zalimatan wa ansha'na ba'daha qawman akharin: and how many a town that was doing wrong have We shattered, and raised up after it another people. As-Sa'di reads the turn as a warning to these wrongdoers who denied the Messenger, drawn from what was done to the nations that denied the messengers before him.",
            "bn": "আগের আয়াতটি শেষ হয় এক প্রশ্নে: আমি তোমাদের কাছে এমন এক কিতাব নাযিল করেছি, যাতে তোমাদেরই কথা আছে; তবুও কি তোমরা বুঝবে না? (২১:১০)। এর পরের নীরবতার জবাব আসে ১১ নম্বর আয়াতে, একটা গণনা দিয়ে। ওয়া কাম কাসামনা মিন কারইয়াতিন কানাত জালিমাতান ওয়া আনশা'না বা'দাহা কাওমান আখারীন: কত জালিম জনপদকে আমি চূর্ণ করেছি, আর তাদের পরে গড়ে তুলেছি আরেক জাতি। সা'দীর মতে এখানে সতর্ক করা হচ্ছে সেই জালিমদের, যারা রাসূলকে মিথ্যা বলছিল। সতর্কবাণীর উপাদান হলো আগের সেই জাতিগুলোর পরিণতি, যারা অন্য রাসূলদের মিথ্যা বলেছিল।"
          },
          {
            "en": "Ibn Kathir calls kam here a form of multiplicity: the point is not one town but a great many. He sets it beside two verses that use the same device. And how many generations have We destroyed after Nuh (17:17). And how many a town We destroyed while it was doing wrong, so that it lies fallen on its roofs, with an abandoned well and a lofty palace (22:45). The verse gives a number it never states, and the reader is left to feel how large it is.",
            "bn": "ইবন কাসীর বলেন, এখানে 'কাম' শব্দটি আধিক্য বোঝায়। কথা একটা জনপদের নয়, অগণিত জনপদের। একই ভঙ্গির আরও দুটি আয়াত তিনি পাশাপাশি রাখেন। নূহ (আঃ)-এর পরে আমি কত প্রজন্মকে ধ্বংস করেছি (১৭:১৭)। আর কত জনপদ আমি ধ্বংস করেছি যখন তারা জুলুম করছিল, ফলে সেগুলো ছাদসহ মুখ থুবড়ে পড়ে আছে, পড়ে আছে পরিত্যক্ত কূপ আর সুউচ্চ প্রাসাদ (২২:৪৫)। আয়াতটি একটা সংখ্যার কথা বলে, কিন্তু সংখ্যাটা বলে না। কত বড় সেটা, পাঠককে নিজে অনুভব করতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb of a Snapped Back",
          "bn": "মেরুদণ্ড ভাঙার ক্রিয়া"
        },
        "p": [
          {
            "en": "At-Tabari begins with the root. Al-qasm, he says, is in origin breaking: the Arabs say qasamtu zahra fulan when they have broken a man's back, and inqasamat sinnuhu when a tooth has broken. Here it means ahlakna, We destroyed, and he adds that this is how the people of interpretation read it. His reports bear him out. Mujahid, by two chains, glosses qasamna as We destroyed, and the fuller phrase as We destroyed it; Ibn Zayd says that qasamaha means He destroyed it.",
            "bn": "তাবারী শুরু করেন ধাতু থেকে। তিনি বলেন, কাসম শব্দের মূল অর্থ ভাঙা। কারও মেরুদণ্ড ভেঙে দিলে আরবরা বলে কাসামতু জাহরা ফুলান, আর দাঁত ভেঙে গেলে বলে ইনকাসামাত সিন্নুহু। এখানে শব্দটির অর্থ আহলাকনা, আমি ধ্বংস করেছি। তাফসীরকারেরা এভাবেই বুঝেছেন, তিনি সেটাও জানিয়ে দেন। তাঁর বর্ণনাগুলো সে কথার সাক্ষ্য দেয়। মুজাহিদ দুই সনদে কাসামনা-র অর্থ বলেন, আমি ধ্বংস করেছি, আর পুরো বাক্যাংশের অর্থ বলেন, আমি তাকে ধ্বংস করেছি। ইবন যায়দ বলেন, কাসামাহা মানে তিনি তাকে ধ্বংস করেছেন।"
          },
          {
            "en": "Al-Qurtubi gives the same definition and adds a contrast that sharpens it. Al-qasm, with the letter qaf, is breaking, and here it means destruction. Al-fasm, with the letter fa, is a split in a thing without the parts coming apart. He illustrates fasm with a line of poetry and with a phrase from 'Aisha's description of revelation, in a hadith that al-Bukhari records in his Sahih (Sahih al-Bukhari 2). He cites it only for the word. No fetched commentary attaches any hadith to this verse itself.",
            "bn": "কুরতুবী একই সংজ্ঞা দেন, তারপর একটা তুলনা জুড়ে অর্থটাকে আরও ধারালো করেন। কাফ অক্ষর দিয়ে কাসম মানে ভাঙা, আর এখানে তার অর্থ ধ্বংস। ফা অক্ষর দিয়ে ফাসম মানে কোনো কিছুতে ফাটল ধরা, কিন্তু টুকরোগুলো আলাদা হয়ে যায় না। ফাসম বোঝাতে তিনি এক পঙক্তি কবিতা আনেন, আর ওহী নাযিলের বর্ণনায় আয়েশা (রাঃ)-এর একটি বাক্যাংশ আনেন। হাদীসটি বুখারী তাঁর সহীহ গ্রন্থে এনেছেন (সহীহ বুখারী ২)। কুরতুবী সেটা এনেছেন শুধু শব্দটা বোঝাতে। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "So qasama is not a neutral word for ending. A crack can be lived with; a snapped back cannot. As-Sa'di puts the same point in the language of outcome: We destroyed them with a punishment that tore them out by the root, a town that perished down to its last. The Muyassar says Allah destroyed them with a punishment that wiped them out entirely. None of these readings softens the verb, and none of them needs to.",
            "bn": "তাই কাসামা কোনো নিরীহ শব্দ নয়, যা শুধু শেষ হয়ে যাওয়া বোঝায়। ফাটল নিয়ে বেঁচে থাকা যায়, ভাঙা মেরুদণ্ড নিয়ে যায় না। সা'দী একই কথা বলেন পরিণতির ভাষায়: আমি তাদের এমন শাস্তিতে ধ্বংস করেছি, যা তাদের শিকড়সুদ্ধ উপড়ে ফেলেছে, জনপদটি শেষ মানুষটি পর্যন্ত বিলীন হয়ে গেছে। মুয়াসসার বলে, আল্লাহ তাদের এমন শাস্তিতে ধ্বংস করেছেন, যা তাদের সবাইকে নিশ্চিহ্ন করে দিয়েছে। এই ব্যাখ্যাগুলোর কোনোটিই ক্রিয়াটির কঠোরতা কমায় না, কমানোর দরকারও পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Walls Do Not Do Wrong",
          "bn": "দেয়াল জুলুম করে না"
        },
        "p": [
          {
            "en": "Min qaryatin kanat zalimatan: of a town that was doing wrong. At-Tabari notes that the sentence runs on the town while what is meant is its people, because the listeners know the sense. A town does not do wrong; those who live in it do. Al-Baghawi and al-Qurtubi say it in a few words: kafira, disbelieving, meaning its people. The walls and streets are named, but the verdict falls on the people inside them, and on their choices.",
            "bn": "মিন কারইয়াতিন কানাত জালিমাতান: এমন জনপদ, যা জুলুম করছিল। তাবারী খেয়াল করিয়ে দেন, বাক্যটা জনপদের উপর চলছে, কিন্তু উদ্দেশ্য তার অধিবাসীরা। শ্রোতারা অর্থটা জানে বলেই এভাবে বলা হয়েছে। জনপদ নিজে জুলুম করে না, করে তার বাসিন্দারা। বাগাভী আর কুরতুবী অল্প কথায় একই কথা বলেন: কাফিরা, অর্থাৎ অবিশ্বাসী, মানে তার লোকেরা। নাম আসে দেয়াল আর রাস্তার, কিন্তু রায় যায় ভেতরের মানুষগুলোর উপর, তাদের বেছে নেওয়া পথের উপর।"
          },
          {
            "en": "What was their wrong? At-Tabari's answer is direct: its wrong, as he puts it, was its disbelief in Allah and its denial of His messengers. The Muyassar agrees: the people of those towns were wrongdoers by disbelieving what their messengers brought them. Al-Qurtubi then gives the definition that carries the verse beyond its history. Zulm is placing a thing in other than its place, and these people put disbelief in the place where faith belonged.",
            "bn": "তাদের জুলুমটা কী ছিল? তাবারীর জবাব সোজা: আল্লাহকে অস্বীকার করা আর তাঁর রাসূলদের মিথ্যা বলা। মুয়াসসারও তা-ই বলে: রাসূলরা যা নিয়ে এসেছিলেন তা অস্বীকার করেই সেসব জনপদের মানুষ জালিম হয়েছিল। এরপর কুরতুবী এমন এক সংজ্ঞা দেন, যা আয়াতটিকে তার ইতিহাসের বাইরে নিয়ে যায়। জুলুম মানে কোনো জিনিসকে তার নিজের জায়গা ছাড়া অন্য জায়গায় রাখা। এই লোকেরা ঈমানের জায়গায় বসিয়েছিল কুফরকে।"
          },
          {
            "en": "That definition explains why the Qur'an calls disbelief wrongdoing and not merely mistake. Something is put out of its place, and something is wronged by it. Notice too what the verse does not say. It does not say these towns were broken for being weak, poor or few. It names one cause, and names it in a single phrase: kanat zalimatan, it was doing wrong. The charge against them was the wrong, and nothing else.",
            "bn": "এই সংজ্ঞা থেকেই বোঝা যায়, কুরআন কুফরকে কেন শুধু ভুল না বলে জুলুম বলে। একটা জিনিস তার জায়গা থেকে সরে যায়, আর তাতে কারও না কারও উপর অন্যায় হয়। আয়াতটি কী বলে না, সেটাও লক্ষ করার মতো। দুর্বল, গরিব বা সংখ্যায় কম ছিল বলে জনপদগুলো চূর্ণ হয়েছে, এমন কথা আয়াতে নেই। কারণ একটাই, আর তা এক বাক্যাংশে: কানাত জালিমাতান, সে জুলুম করছিল। তাদের বিরুদ্ধে অভিযোগ ছিল ওই জুলুমই, আর কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hadur and the Yemen Reports",
          "bn": "হাদূর ও ইয়ামানের বর্ণনা"
        },
        "p": [
          {
            "en": "Some commentators put a name to the verse. At-Tabari records that Ibn Jurayj said of qasamna min qaryatin: it was in Yemen that We shattered; they were destroyed by the sword. Al-Qurtubi opens his comment by saying the verse means cities that were in Yemen. He then relays what he attributes to the people of tafsir and of historical reports: that it meant the people of Hadur, to whom a prophet named Shu'ayb ibn Dhi Mahdam was sent, and that this was not Shu'ayb of Madyan.",
            "bn": "কিছু তাফসীরকার আয়াতটির সঙ্গে নির্দিষ্ট নাম জুড়েছেন। তাবারী বর্ণনা করেন, ইবন জুরাইজ 'কাসামনা মিন কারইয়াতিন' প্রসঙ্গে বলেছেন: ইয়ামানে আমি চূর্ণ করেছি, তরবারির আঘাতে তারা ধ্বংস হয়েছে। কুরতুবী তাঁর আলোচনা শুরুই করেন এই বলে যে, আয়াতে ইয়ামানের কিছু শহরের কথা বলা হয়েছে। এরপর তিনি তাফসীর ও ইতিহাস-বর্ণনাকারীদের বরাতে একটি বিবরণ আনেন। তাতে বলা হয়, এখানে উদ্দেশ্য হাদূরের অধিবাসীরা। তাদের কাছে শু'আইব ইবন যী মাহদাম নামে একজন নবী পাঠানো হয়েছিল। ইনি মাদইয়ানের শু'আইব (আঃ) নন।"
          },
          {
            "en": "His report goes on: the people of Hadur killed their prophet, and Nebuchadnezzar was later set over the land of the Arabs, raided Hadur, killed, took captives, laid waste what was built, and left no trace of it. Ma'arif al-Qur'an gives a shorter form, naming the settlements as Hadura and Qilabah of Yemen. It notes that the prophet's name is given differently, as Musa ibn Misha by some and as Shu'aib by others, that his people killed him, and that Nebuchadnezzar annihilated them.",
            "bn": "বিবরণটি আরও বলে, হাদূরের লোকেরা তাদের নবীকে হত্যা করেছিল। পরে বুখতনাসরকে আরবের ভূমির উপর ক্ষমতা দেওয়া হয়। সে হাদূরে হামলা চালায়, মানুষ হত্যা করে, বন্দি করে নিয়ে যায়, বসতি উজাড় করে দেয়, আর হাদূরের কোনো চিহ্ন রাখেনি। মাআরিফুল কুরআন বিবরণটি দেয় সংক্ষেপে। সেখানে জনপদ দুটির নাম ইয়ামানের হাদূরা ও কিলাবা। নবীর নাম নিয়ে ভিন্ন ভিন্ন বর্ণনা আছে বলে জানায়: কেউ বলেন মূসা ইবন মীশা, কেউ বলেন শু'আইব। তাঁর কওম তাঁকে হত্যা করেছিল, আর বুখতনাসর তাদের নিশ্চিহ্ন করে দেয়।"
          },
          {
            "en": "These are reports, and the texts present them as reports. Ibn Jurayj speaks in his own name, with no chain to the Prophet ﷺ in at-Tabari's text. Al-Qurtubi gives his account from the people of reports, with no chain at all, and Ma'arif says only that some exegetes took the verse this way. Al-Qurtubi's own text does not agree with itself on the map: it begins with Yemen and later places Hadur in the land of the Hijaz, in the direction of Syria.",
            "bn": "এগুলো বর্ণনা মাত্র, আর তাফসীরগুলোও এগুলোকে বর্ণনা হিসেবেই এনেছে। ইবন জুরাইজ কথা বলেছেন নিজের পক্ষ থেকে। তাবারীর পাঠে নবী ﷺ পর্যন্ত কোনো সনদ নেই। কুরতুবী তাঁর বিবরণ এনেছেন ইতিহাস-বর্ণনাকারীদের বরাতে, কোনো সনদ ছাড়াই। আর মাআরিফ শুধু এটুকু বলে যে, কিছু তাফসীরকার আয়াতটিকে এভাবে বুঝেছেন। জায়গাটা কোথায়, সে প্রশ্নে কুরতুবীর নিজের লেখাও একমত নয়। শুরুতে তিনি বলেন ইয়ামান, পরে হাদূরকে রাখেন হিজাযের ভূমিতে, শামের দিকে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the sound conclusion itself. The Qur'an has not identified any specific settlement, so it is apt to leave the subject open, with the settlements of Yemen also falling within its reach; and Allah knows best. The wording supports that. Kam, how many, is a count of towns, not the name of one. The other commentators read here, Ibn Kathir, as-Sa'di, al-Baghawi and the Muyassar, name no town at all, and neither does at-Tabari in his own voice.",
            "bn": "সঠিক সিদ্ধান্তটা মাআরিফুল কুরআন নিজেই টানে। কুরআন নির্দিষ্ট কোনো জনপদের নাম বলেনি। তাই বিষয়টা খোলা রাখাই ভালো, যাতে ইয়ামানের ওই জনপদগুলোও এর আওতায় আসে। আর আল্লাহই ভালো জানেন। আয়াতের শব্দও এ কথার পক্ষে। 'কাম' মানে কত, এটা জনপদের গণনা, কোনো একটির নাম নয়। এখানে যাঁদের তাফসীর পড়া হয়েছে, তাঁদের মধ্যে ইবন কাসীর, সা'দী, বাগাভী ও মুয়াসসার কোনো জনপদের নাম বলেন না। তাবারীও নিজের ভাষ্যে কোনো নাম বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Running From the Blow",
          "bn": "আঘাত টের পেয়ে পলায়ন"
        },
        "p": [
          {
            "en": "The next verses show what such a town did when its hour came, and the commentators keep the picture close to the words. Falamma ahassu ba'sana: at-Tabari says they saw that Our punishment had come down on them and felt its touch. Al-Qurtubi records al-Akhfash's reading that ahassu means they feared it and expected it. Idha hum minha yarkudun: at-Tabari explains that they fled fast, in haste, running in rout; al-Qurtubi defines rakd as running with a hard tread.",
            "bn": "পরের আয়াতগুলো দেখায়, শেষ সময় এলে এমন জনপদ কী করেছিল। তাফসীরকারেরা ছবিটা আয়াতের শব্দের কাছাকাছিই রাখেন। ফালাম্মা আহাসসূ বা'সানা: তাবারী বলেন, তারা দেখল আমার শাস্তি তাদের উপর নেমে এসেছে, আর তার ছোঁয়া টের পেল। কুরতুবী আখফাশের ব্যাখ্যা উদ্ধৃত করেন: আহাসসূ মানে তারা ভয় পেল আর আশঙ্কা করল। ইযা হুম মিনহা ইয়ারকুদূন: তাবারী বলেন, তারা দ্রুত পালাচ্ছিল, তাড়াহুড়া করে, পরাজিতের মতো দৌড়ে। কুরতুবীর সংজ্ঞায় রাকদ মানে মাটিতে জোরে পা ফেলে দৌড়ানো।"
          },
          {
            "en": "Then a voice: do not run; go back to the luxury you were given and to your homes, la'allakum tus'alun (21:13). Qatadah, in at-Tabari and in Ibn Kathir, calls it mockery of them, and al-Qurtubi records, under the words it is said, that the angels called this out to them as they fled. The last phrase is read in more than one way. Mujahid says it means that you may understand. Qatadah says it means that you may be asked for something of your world, in mockery. Ibn Kathir has: asked whether you gave thanks for what you had.",
            "bn": "তারপর একটা ডাক: দৌড়ে পালিয়ো না, ফিরে যাও সেই ভোগবিলাসে যা তোমাদের দেওয়া হয়েছিল, আর তোমাদের ঘরবাড়িতে, লা'আল্লাকুম তুস'আলূন (২১:১৩)। তাবারী ও ইবন কাসীর কাতাদার কথা আনেন: এটা তাদের নিয়ে উপহাস। কুরতুবী 'বলা হয়' কথাটি দিয়ে উল্লেখ করেন, তারা যখন পালাচ্ছিল, ফেরেশতারা তাদের এ কথা ডেকে বলেছিলেন। শেষ বাক্যাংশের ব্যাখ্যা একাধিক। মুজাহিদ বলেন, যাতে তোমরা বুঝতে পারো। কাতাদা বলেন, যাতে তোমাদের কাছে তোমাদের দুনিয়ার কিছু চাওয়া হয়, উপহাস করে। ইবন কাসীরের ব্যাখ্যা: যাতে জিজ্ঞেস করা হয়, যা পেয়েছিলে তার শোকর আদায় করেছিলে কি না।"
          },
          {
            "en": "Al-Qurtubi adds two more readings: that you may be asked about the punishment that came down on you and tell of it, or that you may be asked to believe, as you were asked before the blow fell. At-Tabari sets out Mujahid's and Qatadah's readings as a difference among the people of interpretation, and it stays a difference here. Then the confession: woe to us, we were wrongdoers (21:14). Ibn Kathir says they confess when it is of no benefit, and keep saying it until they are mown down and their voices stop (21:15).",
            "bn": "কুরতুবী আরও দুটি ব্যাখ্যা যোগ করেন। এক, যাতে তোমাদের উপর নেমে আসা শাস্তি সম্পর্কে জিজ্ঞেস করা হয় আর তোমরা তার খবর দাও। দুই, যাতে তোমাদের কাছে ঈমান চাওয়া হয়, যেমন আঘাত আসার আগে চাওয়া হতো। মুজাহিদ ও কাতাদার ব্যাখ্যা দুটিকে তাবারী তাফসীরকারদের মতভেদ হিসেবেই উপস্থাপন করেন, এখানেও তা মতভেদ হিসেবেই থাকল। তারপর স্বীকারোক্তি: হায় আমাদের দুর্ভোগ, আমরাই তো জালিম ছিলাম (২১:১৪)। ইবন কাসীর বলেন, তারা স্বীকার করে তখন, যখন তাতে আর লাভ নেই। আর তা বলতেই থাকে, যতক্ষণ না তাদের কাটা ফসলের মতো করে দেওয়া হয় আর তাদের কণ্ঠ থেমে যায় (২১:১৫)।"
          }
        ]
      },
      {
        "h": {
          "en": "Past Towns, Not Present Neighbours",
          "bn": "অতীতের জনপদ, আজকের প্রতিবেশী নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: towns of the past whose people denied their messengers, and the end that came to them. It licenses nothing against any living person or community. The reports that place a town of this kind in Yemen say nothing about the people of Yemen, or of the Hijaz, or of any land today. Their past is told as a warning to the listener, not as a charge that passes to anyone born after them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বলে, যতটুকু তার শব্দে আছে: অতীতের কিছু জনপদ, যাদের মানুষ নিজেদের রাসূলদের মিথ্যা বলেছিল, আর তাদের পরিণতি। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু বলার অনুমতি এ আয়াত দেয় না। যে বর্ণনাগুলো এমন এক জনপদকে ইয়ামানে রাখে, সেগুলো আজকের ইয়ামান, হিজায বা অন্য কোনো দেশের মানুষ সম্পর্কে কিছুই বলে না। তাদের অতীত বলা হয়েছে শ্রোতাকে সতর্ক করতে। পরে জন্ম নেওয়া কারও ঘাড়ে সেটা অভিযোগ হয়ে চাপে না।"
          },
          {
            "en": "Nor does the verse give anyone the right to point at a ruined place, a flood or a war in our own time and declare which people were shattered for their wrong. The towns here are judged by Him who sent their messengers and knew what was in them. The commentators read here speak of disbelief and the denial of messengers, a verdict the Qur'an itself gives about those towns, not a verdict handed to its readers to pass on their neighbours. The only person a reader may question with this verse is himself.",
            "bn": "আমাদের সময়ের কোনো ধ্বংসস্তূপ, বন্যা বা যুদ্ধের দিকে আঙুল তুলে কোন জাতি তাদের জুলুমের কারণে চূর্ণ হলো, সে ঘোষণা দেওয়ার অধিকারও এ আয়াত কাউকে দেয় না। এখানকার জনপদগুলোর বিচার করেছেন তিনি, যিনি তাদের কাছে রাসূল পাঠিয়েছিলেন আর তাদের ভেতরের খবর জানতেন। এখানে পড়া তাফসীরকারেরা কুফর আর রাসূলদের মিথ্যা বলার কথা বলেন। সে রায় কুরআন নিজে দিয়েছে ওই জনপদগুলো সম্পর্কে। পাঠকের হাতে তা তুলে দেওয়া হয়নি, যাতে সে প্রতিবেশীর উপর রায় দেয়। এ আয়াত দিয়ে পাঠক প্রশ্ন করতে পারে কেবল নিজেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Others Raised in Their Place",
          "bn": "তাদের জায়গায় অন্য জাতি"
        },
        "p": [
          {
            "en": "Wa ansha'na ba'daha qawman akharin. At-Tabari explains: We brought into being, after We had destroyed these wrongdoers among the people of this town, which We shattered for its wrong, another people besides them. Ibn Kathir says simply: another nation after them. Al-Baghawi: We brought about, after the destruction of its people, another people. Al-Qurtubi glosses ansha'na with two verbs, We brought into existence and We originated, and at-Tabari and the Muyassar both close on the same word, siwahum, others than them.",
            "bn": "ওয়া আনশা'না বা'দাহা কাওমান আখারীন। তাবারী ব্যাখ্যা করেন: এই জনপদকে তার জুলুমের কারণে চূর্ণ করে তার জালিম অধিবাসীদের ধ্বংস করার পর আমি তাদের ছাড়া আরেক জাতিকে অস্তিত্বে এনেছি। ইবন কাসীর সংক্ষেপে বলেন: তাদের পরে আরেক উম্মত। বাগাভী বলেন: জনপদের অধিবাসীদের ধ্বংসের পর আমি আরেক জাতিকে সৃষ্টি করেছি। কুরতুবী আনশা'না শব্দের অর্থ দেন দুটি ক্রিয়ায়: অস্তিত্বে আনা আর নতুন করে সৃষ্টি করা। তাবারী আর মুয়াসসার দুজনেই কথা শেষ করেন একই শব্দে: সিওয়াহুম, তারা ছাড়া অন্যরা।"
          },
          {
            "en": "The phrase is short, and it says something pride finds hard to hear: the earth does not depend on any one people. The town is broken, and others are raised after it. Earlier in the surah, 21:6 said that not one town destroyed before them believed; this verse adds that none of them was beyond replacing. The people raised afterwards are not handed a reward for their predecessors' fall. They are handed the same warning, and the same chance to heed it.",
            "bn": "বাক্যাংশটা ছোট, কিন্তু তাতে এমন এক কথা আছে যা অহংকারী মন শুনতে চায় না: পৃথিবী কোনো একটা জাতির উপর নির্ভর করে না। জনপদ চূর্ণ হয়, আর তার পরে অন্যদের গড়ে তোলা হয়। সূরার শুরুর দিকে ২১:৬ আয়াত বলেছিল, তাদের আগে ধ্বংস হওয়া জনপদগুলোর একটিও ঈমান আনেনি। এ আয়াত যোগ করে, তাদের কোনোটিই এমন ছিল না যার জায়গা আর কেউ নিতে পারবে না। পরে যাদের আনা হয়, আগেরদের পতনের জন্য তাদের কোনো পুরস্কার দেওয়া হয় না। তাদের হাতে দেওয়া হয় সেই একই সতর্কবাণী, আর তা মেনে চলার সেই একই সুযোগ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wrong That Empties a House",
          "bn": "যে জুলুম ঘর খালি করে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's definition of zulm, placing a thing outside its place, is the way into this verse for a reader who faces no ruined town. Those towns put disbelief where faith belonged. A smaller displacement can happen inside one life: trust placed in what cannot hold it, anger where patience belonged, comfort turned into a reason not to listen. Al-Qurtubi calls the luxury of 21:13 the blessings that were the cause of their insolence, and Ibn Kathir reads its question as whether they gave thanks.",
            "bn": "কুরতুবীর সংজ্ঞা, অর্থাৎ কোনো জিনিসকে তার জায়গার বাইরে রাখাই জুলুম, এমন পাঠকের জন্য আয়াতে ঢোকার দরজা, যার সামনে কোনো ধ্বংসস্তূপ নেই। ওই জনপদগুলো ঈমানের জায়গায় বসিয়েছিল কুফর। একজন মানুষের জীবনেও ছোট পরিসরে এমন সরে যাওয়া ঘটতে পারে। ভরসা রাখা হয় এমন কিছুর উপর, যা ভার বইতে পারে না। ধৈর্যের জায়গায় আসে রাগ। আরাম হয়ে দাঁড়ায় কথা না শোনার অজুহাত। ২১:১৩ আয়াতের ভোগবিলাসকে কুরতুবী বলেন সেই নিয়ামত, যা তাদের ঔদ্ধত্যের কারণ হয়েছিল। আর ইবন কাসীর সেখানকার প্রশ্নটা পড়েন এভাবে: তারা শোকর আদায় করেছিল কি না।"
          },
          {
            "en": "These are not the towns' sin, and the verse does not make them equal. But they are the same kind of act, and the passage leaves one door open to a living reader. The confession of 21:14 came, as Ibn Kathir says, when it was of no benefit. Said now, while no blow has fallen, the same words, I have been a wrongdoer, are the beginning of tawbah. Reading about towns broken beyond mending is meant to move that sentence earlier, into a day when it can still set something back in its place.",
            "bn": "এগুলো ওই জনপদগুলোর গুনাহের সমান নয়, আয়াতও এগুলোকে সমান করে না। তবে কাজের ধরনটা একই। আর এই আয়াতগুলো জীবিত পাঠকের জন্য একটা দরজা খোলা রাখে। ইবন কাসীর বলেন, ২১:১৪ আয়াতের স্বীকারোক্তি এসেছিল তখন, যখন তাতে আর কোনো লাভ ছিল না। কোনো আঘাত আসার আগে, এখনই যদি একই কথা বলা হয়, আমি জুলুম করেছি, তাহলে সেটাই তওবার শুরু। যে জনপদগুলো আর জোড়া না লাগার মতো ভেঙে গেছে, তাদের কথা পড়ার উদ্দেশ্য ওই বাক্যটাকে আগে টেনে আনা। এমন দিনে, যখন তা দিয়ে কোনো জিনিসকে আবার তার জায়গায় ফিরিয়ে আনা যায়।"
          }
        ]
      }
    ]
  },
  "21:14": {
    "sections": [
      {
        "h": {
          "en": "The Only Reply Left",
          "bn": "বাকি ছিল একটাই জবাব"
        },
        "p": [
          {
            "en": "Qalu ya waylana inna kunna zalimin: they said, O woe to us, we were wrongdoers. Five words in the Arabic close a short scene. Towns that did wrong were shattered (21:11). Their people felt the blow and ran (21:12). A voice told them not to run but to go back to the luxury they had been given and to their homes, that perhaps they would be asked (21:13). This verse is what they said; the next tells how long they kept saying it.",
            "bn": "কালু ইয়া ওয়াইলানা ইন্না কুন্না যালিমীন: তারা বলল, হায় আমাদের দুর্ভোগ, আমরা তো জালিম ছিলাম। আরবিতে পাঁচটি শব্দ, আর এগুলো দিয়েই একটা ছোট দৃশ্য শেষ হয়। অন্যায়কারী জনপদগুলো চূর্ণ হয়েছে (২১:১১)। তাদের লোকেরা আঘাত টের পেয়ে দৌড়ে পালাচ্ছিল (২১:১২)। একটা কণ্ঠ তাদের বলল, পালিয়ো না, ফিরে যাও যে ভোগবিলাস তোমাদের দেওয়া হয়েছিল তার দিকে, তোমাদের ঘরবাড়িতে, হয়তো তোমাদের কিছু জিজ্ঞেস করা হবে (২১:১৩)। এ আয়াত জানায় তারা কী বলল। পরের আয়াত জানায়, কতক্ষণ ধরে তারা কথাটা বলতেই থাকল।"
          },
          {
            "en": "The Muyassar reads the verse as the end of that exchange: they had no answer but to admit their crime. As-Sa'di, on 21:13, hears the taunt as saying that running and regret will not help them; go back to your pleasures if you can, and how far off that is. On 21:14 he goes on: how could they reach it, when the time had passed, the punishment and the loathing had come down, their power, honour and world were gone, and only remorse and anguish remained? So they said: woe to us.",
            "bn": "মুয়াসসার আয়াতটিকে ওই কথোপকথনের শেষ বলে পড়ে: নিজেদের অপরাধ স্বীকার করা ছাড়া তাদের আর কোনো জবাব ছিল না। সা'দী ২১:১৩ আয়াতের ব্যাখ্যায় বিদ্রূপটার অর্থ খোলেন এভাবে: দৌড়ানো আর আফসোস তোমাদের কোনো কাজে আসবে না। পারলে ফিরে যাও তোমাদের ভোগের জিনিসে, কিন্তু তা কত দূরের কথা! ২১:১৪ আয়াতে তিনি কথাটা এগিয়ে নেন। সেখানে তারা পৌঁছাবে কীভাবে? সময় তো ফুরিয়ে গেছে। শাস্তি আর ক্রোধ নেমে এসেছে। তাদের ক্ষমতা, মর্যাদা আর দুনিয়া সব হাতছাড়া। পড়ে আছে শুধু অনুশোচনা আর হাহাকার। তাই তারা বলে উঠল: হায় আমাদের দুর্ভোগ।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling Out to Their Own Ruin",
          "bn": "নিজেদের সর্বনাশকে ডাকা"
        },
        "p": [
          {
            "en": "Ya waylana is a call. Al-Jalalayn says the ya is there to rouse attention, and woe to us means this is our destruction; the Muyassar renders it ya halakana, O our ruin. On the next verse, as-Sa'di calls their cry a calling down of woe and perdition, and the Muyassar a prayer of destruction upon themselves. The call goes to no one who can answer. They do not cry to Allah, nor to the gods they had served, but to their own ruin, as if it could hear.",
            "bn": "ইয়া ওয়াইলানা একটা ডাক। জালালাইন বলেন, এখানে 'ইয়া' এসেছে মনোযোগ জাগাতে, আর 'হায় আমাদের দুর্ভোগ' মানে: এই তো আমাদের ধ্বংস। মুয়াসসার শব্দটিকে বলে 'ইয়া হালাকানা', হায় আমাদের বিনাশ। পরের আয়াতের ব্যাখ্যায় সা'দী তাদের এই আর্তনাদকে বলেন দুর্ভোগ আর সর্বনাশকে ডেকে আনা, আর মুয়াসসার বলে নিজেদের উপর ধ্বংসের বদদোয়া। ডাকটা এমন কারও দিকে যাচ্ছে না, যে সাড়া দিতে পারে। তারা আল্লাহকে ডাকছে না, যেসব উপাস্যের পূজা করত তাদেরও না। তারা ডাকছে নিজেদের সর্বনাশকে, যেন সেটা শুনতে পায়।"
          },
          {
            "en": "The same words return twice more in this surah, each time at the touch of punishment. If a whiff of your Lord's punishment touched them, they would surely say, O woe to us, we have been wrongdoers (21:46). When the true promise draws near, the disbelievers' eyes will stare: O woe to us, we were heedless of this; no, we were wrongdoers (21:97). The surah opened on people heedless and turning away as their reckoning drew near (21:1). Their voice comes only when the punishment does.",
            "bn": "এই সূরায় একই কথা আরও দুবার ফিরে আসে, প্রতিবারই শাস্তির ছোঁয়া লাগার মুহূর্তে। তোমার রবের শাস্তির সামান্য একটা ঝাপটা যদি তাদের ছুঁয়ে যায়, তারা নিশ্চয়ই বলবে, হায় আমাদের দুর্ভোগ, আমরা তো জালিম ছিলাম (২১:৪৬)। আবার যখন সত্য প্রতিশ্রুতি কাছে চলে আসবে, কাফিরদের চোখ স্থির হয়ে থাকবে: হায় আমাদের দুর্ভোগ, আমরা এ ব্যাপারে গাফেল ছিলাম, বরং আমরা জালিম ছিলাম (২১:৯৭)। সূরাটি শুরু হয়েছিল এমন মানুষের কথা দিয়ে, যাদের হিসাব ঘনিয়ে এসেছে অথচ তারা গাফেল, মুখ ফিরিয়ে আছে (২১:১)। তাদের মুখে কথা ফোটে শুধু তখন, যখন শাস্তি এসে হাজির হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wrong Named at Last",
          "bn": "অবশেষে অন্যায়ের নাম"
        },
        "p": [
          {
            "en": "Inna kunna zalimin: we were wrongdoers. What wrong? At-Tabari answers in a short phrase: by our disbelief in our Lord. The speakers, he says, are those on whom Allah brought His punishment for their wrong, and they say it as it comes down. The Muyassar makes it a wrong against the self: we wronged ourselves by our disbelief. The commentators read here agree: what is confessed is not a slip or a single misdeed, but the denial of their Lord.",
            "bn": "ইন্না কুন্না যালিমীন: আমরা জালিম ছিলাম। কোন জুলুম? তাবারী উত্তর দেন ছোট্ট এক কথায়: আমাদের রবকে অস্বীকার করে। তিনি বলেন, কথাটা তাদের, যাদের উপর আল্লাহ তাদের জুলুমের কারণে নিজের শাস্তি নামিয়েছেন, আর শাস্তি নামার মুহূর্তেই তারা এ কথা বলে। মুয়াসসার জুলুমটাকে দেখে নিজের বিরুদ্ধে করা অন্যায় হিসেবে: কুফরি করে আমরা নিজেদের উপরই জুলুম করেছি। এখানে পড়া তাফসীরকারেরা একমত: যা স্বীকার করা হচ্ছে তা কোনো পদস্খলন বা বিচ্ছিন্ন ভুল নয়। তা নিজের রবকে অস্বীকার করা।"
          },
          {
            "en": "As-Sa'di, explaining on 21:15 what their cry held, adds a second layer: woe and ruin, regret, and the admission against themselves that they had done wrong and that Allah was just in what He brought upon them. Their confession carries a verdict on the Judge, and it is in His favour. Surat al-A'raf gives the same scene: how many a town We destroyed, and Our punishment came upon it (7:4), and their call, when Our punishment came, was only that they said, we were wrongdoers (7:5).",
            "bn": "২১:১৫ আয়াতে তাদের আর্তনাদে কী ছিল, তা বলতে গিয়ে সা'দী আরেকটা স্তর যোগ করেন। তাতে ছিল দুর্ভোগ আর সর্বনাশের ডাক, ছিল অনুশোচনা। আর ছিল নিজেদের বিরুদ্ধে এই স্বীকৃতি যে তারা জুলুম করেছে, এবং আল্লাহ তাদের উপর যা নামিয়েছেন তাতে তিনি ন্যায়বিচারই করেছেন। অর্থাৎ তাদের স্বীকারোক্তির ভেতরে বিচারকের ব্যাপারেও একটা রায় আছে, আর সে রায় তাঁরই পক্ষে। সূরা আ'রাফে একই দৃশ্য: কত জনপদ আমি ধ্বংস করেছি, আমার শাস্তি তাদের উপর এসে পড়েছে (৭:৪)। আর যখন আমার শাস্তি এল, তাদের ডাক ছিল শুধু এটুকু: আমরা তো জালিম ছিলাম (৭:৫)।"
          },
          {
            "en": "What the sentence leaves out says as much as what it holds. It has no excuse and blames nobody else. It also has no request. They do not ask forgiveness or turn to Allah by name; the call goes to their own ruin. And kunna, we were, looks back over what they had been, not only over what they had just done. These are people who finally see their whole past clearly, at the very moment when seeing it can change nothing.",
            "bn": "বাক্যটায় কী নেই, সেটাও কম কিছু বলে না। এতে কোনো অজুহাত নেই, দোষ চাপানোর অন্য কেউ নেই। আবার কোনো প্রার্থনাও নেই। তারা ক্ষমা চায় না, আল্লাহর নাম নিয়ে তাঁর দিকে ফেরেও না। ডাকটা যায় নিজেদের সর্বনাশের দিকে। আর 'কুন্না', আমরা ছিলাম, কথাটা শুধু সদ্য করা কাজের দিকে তাকায় না। তাকায় তারা যা হয়ে ছিল তার দিকে। এরা এমন মানুষ, যারা অবশেষে নিজেদের পুরো অতীত পরিষ্কার দেখতে পাচ্ছে। কিন্তু দেখছে ঠিক সেই মুহূর্তে, যখন দেখে আর কিছুই বদলানো যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "True Words, Wrong Hour",
          "bn": "সত্য কথা, ভুল সময়"
        },
        "p": [
          {
            "en": "Every commentator read here agrees that the words were true and that the truth came too late. Ibn Kathir: they confessed their sins when that did not benefit them. Al-Qurtubi: they admitted their wrong when admission does not benefit. As-Sa'di: the time had passed. None faults the content of the confession; each faults its hour. A person can say exactly the right thing about himself, in exactly the right words, and still say it too late.",
            "bn": "এখানে পড়া প্রত্যেক তাফসীরকার একমত যে কথাগুলো সত্য ছিল, আর সেই সত্য এসেছিল অনেক দেরিতে। ইবন কাসীর বলেন, তারা নিজেদের গুনাহ স্বীকার করেছে এমন সময়ে, যখন তা আর কোনো উপকারে আসে না। কুরতুবী বলেন, তারা জুলুমের কথা স্বীকার করেছে তখন, যখন স্বীকারোক্তির আর কোনো লাভ নেই। সা'দীর ভাষায়, সময় পেরিয়ে গিয়েছিল। তাঁদের কেউ স্বীকারোক্তির বিষয়বস্তুতে খুঁত ধরেন না, সবাই খুঁত ধরেন তার সময়ে। মানুষ নিজের সম্পর্কে একদম ঠিক কথাটা, একদম ঠিক শব্দে বলতে পারে, আর তবু বলতে পারে বড্ড দেরিতে।"
          },
          {
            "en": "The Qur'an states the rule elsewhere. When they saw Our punishment they said, we believe in Allah alone and reject what we used to associate with Him; but their faith did not benefit them once they had seen Our punishment, the way of Allah that has gone before among His servants (40:84 and 40:85). On the Day some of your Lord's signs come, no soul will benefit from a faith it did not hold before (6:158). It did not benefit is the Qur'an's own verdict.",
            "bn": "কুরআন অন্য জায়গাতেও নিয়মটা বলে দেয়। যখন তারা আমার শাস্তি দেখল, বলল, আমরা এক আল্লাহর উপর ঈমান আনলাম, আর যাদের তাঁর শরিক করতাম তাদের অস্বীকার করলাম। কিন্তু আমার শাস্তি দেখে ফেলার পর তাদের ঈমান তাদের কোনো উপকারে আসেনি। এটাই আল্লাহর রীতি, যা তাঁর বান্দাদের মধ্যে আগে থেকে চলে আসছে (৪০:৮৪ ও ৪০:৮৫)। যেদিন তোমার রবের কিছু নিদর্শন এসে পড়বে, সেদিন এমন কারও ঈমান কাজে আসবে না, যে আগে ঈমান আনেনি (৬:১৫৮)। 'উপকারে আসে না' কথাটা কুরআনেরই রায়।"
          },
          {
            "en": "For a single life the line falls at death. Tawbah accepted by Allah is for those who do wrong in ignorance and repent soon after; it is not for those who go on doing evil until, when death comes to any of them, he says, now I repent (4:17 and 4:18). Pharaoh, as the sea closed over him, declared his belief, and was answered: now, when you disobeyed before and were among the corrupters? (10:90 and 10:91). The fault in 21:14 is not in the words. It is in the waiting.",
            "bn": "একজন মানুষের জীবনের বেলায় এই সীমারেখা পড়ে মৃত্যুর কাছে। আল্লাহর কাছে কবুল তওবা তাদের, যারা অজ্ঞতাবশত মন্দ কাজ করে ফেলে, তারপর দেরি না করে তওবা করে। তাদের তওবা নয়, যারা মন্দ কাজ করেই যায়, যতক্ষণ না তাদের কারও মৃত্যু এসে পড়ে আর সে বলে, এখন আমি তওবা করলাম (৪:১৭ ও ৪:১৮)। ফিরআউন যখন ডুবে যাচ্ছিল, সে ঈমানের ঘোষণা দিল। জবাব এল: এখন? অথচ এর আগে তুমি নাফরমানি করেছ, আর ছিলে ফাসাদকারীদের দলে (১০:৯০ ও ১০:৯১)। ২১:১৪ আয়াতে দোষটা কথায় নয়। দোষটা অপেক্ষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Refrain Until the Silence",
          "bn": "নীরবতা পর্যন্ত একই বুলি"
        },
        "p": [
          {
            "en": "Fa-ma zalat tilka da'wahum: and that cry of theirs did not cease (21:15). Ibn Kathir calls the confession of wrong their hijjira, the refrain a person keeps returning to, until We reaped them and their movements and voices died away. At-Tabari uses the same word: facing the punishment, they had no refrain but woe to us, we were wrongdoers, until Allah destroyed them. Al-Baghawi says it was their call, cried out and repeated.",
            "bn": "ফামা যালাত তিলকা দা'ওয়াহুম: তাদের সেই আর্তনাদ থামেনি (২১:১৫)। ইবন কাসীর জুলুমের এই স্বীকারোক্তিকে বলেন তাদের 'হিজ্জীরা', মানুষ বারবার যে বুলিতে ফিরে আসে। তা চলতেই থাকল, যতক্ষণ না আমি তাদের কেটে ফেললাম, আর তাদের নড়াচড়া ও আওয়াজ থেমে গেল। তাবারীও একই শব্দ ব্যবহার করেন: শাস্তি চোখের সামনে দেখে 'হায় আমাদের দুর্ভোগ, আমরা জালিম ছিলাম' ছাড়া তাদের মুখে আর কোনো বুলি ছিল না, যতক্ষণ না আল্লাহ তাদের ধ্বংস করলেন। বাগাভী বলেন, এটাই ছিল তাদের ডাক, যা তারা বারবার আওড়াত।"
          },
          {
            "en": "Hasidan, a reaped field, is read two ways, and al-Qurtubi sets them side by side. Mujahid says they were cut down by swords, as crops are cut with a sickle; al-Hasan says it was by the punishment. At-Tabari's own wording follows the first: Allah killed them and reaped them with the sword, as a crop is reaped and cut away with sickles. As-Sa'di keeps the picture without naming the means: like plants reaped and laid flat. The verse does not say which, and the difference stands.",
            "bn": "'হাসীদান', কেটে ফেলা ফসল, শব্দটার দুই রকম ব্যাখ্যা আছে, আর কুরতুবী দুটোকে পাশাপাশি রাখেন। মুজাহিদ বলেন, তাদের কাটা হয়েছিল তলোয়ার দিয়ে, যেমন কাস্তে দিয়ে ফসল কাটা হয়। হাসান বলেন, কাটা হয়েছিল শাস্তি দিয়ে। তাবারীর নিজের ভাষা প্রথম মতের সঙ্গে যায়: আল্লাহ তাদের হত্যা করলেন, তলোয়ারে কেটে ফেললেন, যেমন কাস্তে দিয়ে ফসল কেটে সাফ করা হয়। সা'দী উপায়ের নাম না নিয়ে শুধু ছবিটা রাখেন: কেটে মাটিতে শুইয়ে দেওয়া চারাগাছের মতো। আয়াত নিজে বলে না কোনটা, তাই মতভেদটা যেমন আছে তেমনই থাকল।"
          },
          {
            "en": "Khamidin, extinguished, completes the picture. At-Tabari reports Ibn Abbas (RA), through Ibn Jurayj, glossing it as a fire dying down when it is put out, and explains it himself: perished, their spark quenched, their movement stilled, gone quiet as a fire goes quiet. Al-Qurtubi notes that the end of life is likened here to the end of a fire, as people say of the dead that they have been put out. The last thing to stop was the confession. Then there was nothing left to hear.",
            "bn": "'খামিদীন', নিভে যাওয়া, শব্দটা ছবিটা পূর্ণ করে। তাবারী ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন: আগুন নিভিয়ে দিলে যেমন তা ঝিমিয়ে যায়। তারপর নিজে বুঝিয়ে বলেন: তারা ধ্বংস হলো, তাদের স্ফুলিঙ্গ নিভে গেল, নড়াচড়া থেমে গেল, আগুন যেমন নিভে চুপ হয়ে যায়। কুরতুবী বলেন, এখানে জীবনের নিভে যাওয়াকে আগুনের নিভে যাওয়ার সঙ্গে তুলনা করা হয়েছে, যেমন কেউ মারা গেলে লোকে বলে, সে নিভে গেছে। সবার শেষে যা থামল, তা ওই স্বীকারোক্তি। তারপর শোনার মতো আর কিছুই রইল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports That Name the Town",
          "bn": "যেসব বর্ণনা জনপদের নাম দেয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi ties the cry to his report for the passage: when the angels called to them not to run and they saw no one speaking, they understood that Allah had set their enemy over them for killing the prophet sent among them. At-Tabari, on 21:15, records Mujahid saying they were people of fortresses, that Allah sent Nebuchadnezzar against them, and that they had killed a prophet of theirs. Neither report has a chain to the Prophet ﷺ in these texts; the reflection on 21:11 sets out the variants. Ma'arif al-Qur'an concludes that the Qur'an names no settlement, so the matter is best left open.",
            "bn": "কুরতুবী এই আর্তনাদকে মেলান পুরো অংশের জন্য তাঁর দেওয়া বর্ণনার সঙ্গে: ফেরেশতারা যখন ডেকে বলল, পালিয়ো না, আর কথা বলছে এমন কাউকে তারা দেখতে পেল না, তখন বুঝল, তাদের মধ্যে পাঠানো নবীকে হত্যা করার কারণেই আল্লাহ তাদের উপর শত্রু চাপিয়ে দিয়েছেন। তাবারী ২১:১৫ আয়াতে মুজাহিদের কথা আনেন: তারা ছিল দুর্গবাসী, আল্লাহ তাদের বিরুদ্ধে বুখতে নসরকে পাঠালেন, আর তারা তাদের এক নবীকে হত্যা করেছিল। এই পাঠগুলোতে কোনো বর্ণনারই নবী ﷺ পর্যন্ত সনদ নেই, আর ২১:১১ আয়াতের আলোচনায় এদের বিভিন্ন রূপ তুলে ধরা হয়েছে। মাআরিফুল কুরআনের সিদ্ধান্ত: কুরআন কোনো জনপদের নাম বলেনি, তাই বিষয়টা খোলা রাখাই ভালো।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: people of past towns who denied their messengers and confessed too late. It licenses nothing against any living person or community, and gives no one the right to point at a town, a flood, an earthquake or a war today and declare its people wrongdoers getting their due. In a narration not attached to this verse, al-Bukhari records that the Prophet ﷺ said: Do not enter upon these punished people unless you are weeping; if you are not weeping, do not enter upon them, lest what befell them befall you (Sahih al-Bukhari 433).",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা পাঠে আছে: অতীতের কিছু জনপদের লোক, যারা নিজেদের রাসূলদের অস্বীকার করেছিল আর স্বীকার করেছিল বড্ড দেরিতে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো শহর, বন্যা, ভূমিকম্প বা যুদ্ধের দিকে আঙুল তুলে কেউ বলতে পারে না যে সেখানকার লোকেরা জালিম ছিল, তাই উচিত সাজা পেয়েছে। এ আয়াতের সঙ্গে যুক্ত নয় এমন একটি বর্ণনায় বুখারী এনেছেন, নবী ﷺ বলেছেন: শাস্তিপ্রাপ্ত এই লোকদের কাছে কাঁদতে কাঁদতে ছাড়া প্রবেশ কোরো না। যদি কান্না না আসে, তবে তাদের কাছে প্রবেশ কোরো না, যাতে তাদের উপর যা এসেছিল তা তোমাদের উপরও না আসে (সহীহ বুখারী ৪৩৩)।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Words in Time",
          "bn": "সময় থাকতে একই কথা"
        },
        "p": [
          {
            "en": "The Qur'an shows these very words at another hour. The owners of the garden in Surat al-Qalam swore to cut its fruit at dawn (68:17), meaning to let no poor person in (68:24); an affliction struck it as they slept, leaving it as though reaped (68:19 and 68:20). They said: glory be to our Lord, we were wrongdoers (68:29). They fell to blaming each other (68:30), then said: O woe to us, we were transgressors (68:31). But their speech goes on: perhaps our Lord will give us better in its place; to our Lord we turn in longing (68:32).",
            "bn": "কুরআন এই একই কথা আরেক সময়ে বলতে দেখায়। সূরা কলমের বাগানের মালিকেরা কসম খেয়েছিল, ভোরবেলা ফল পেড়ে নেবে (৬৮:১৭)। মতলব ছিল, কোনো গরিব যেন ঢুকতে না পারে (৬৮:২৪)। তারা যখন ঘুমিয়ে, তখনই এক বিপদ এসে বাগানটাকে এমন করে দিল, যেন কেটে সাফ করা হয়েছে (৬৮:১৯ ও ৬৮:২০)। তারা বলল: আমাদের রব পবিত্র, আমরা তো জালিম ছিলাম (৬৮:২৯)। তারপর পরস্পরকে দোষারোপ করতে লাগল (৬৮:৩০), আর বলল: হায় আমাদের দুর্ভোগ, আমরা তো সীমালঙ্ঘনকারী ছিলাম (৬৮:৩১)। কিন্তু তাদের কথা এখানে থামে না: হয়তো আমাদের রব এর বদলে এর চেয়ে ভালো কিছু দেবেন, আমরা আমাদের রবের দিকেই আশা নিয়ে ফিরছি (৬৮:৩২)।"
          },
          {
            "en": "Their loss was a garden, in this world, and they still had mornings in which to turn. The Qur'an closes the story with its own warning: such is the punishment, and the punishment of the Hereafter is greater, if only they knew (68:33). Later in this surah the same admission becomes a prayer. Dhun-Nun (AS) called out in the darkness: there is no god but You; glory be to You; I have been of the wrongdoers (21:87). And the answer: so We responded to him and saved him from the distress, and thus do We save the believers (21:88).",
            "bn": "তাদের হারানো জিনিস ছিল একটা বাগান, এই দুনিয়ায়, আর ফেরার মতো সকাল তখনো তাদের হাতে ছিল। কুরআন কাহিনিটা শেষ করে নিজের সতর্কবাণী দিয়ে: শাস্তি এমনই হয়, আর আখিরাতের শাস্তি আরও বড়, যদি তারা জানত (৬৮:৩৩)। এই সূরাতেই সামনে একই স্বীকৃতি আসে দোয়ার রূপে। যুন-নূন (আঃ) অন্ধকারের ভেতর ডেকে বললেন: তুমি ছাড়া কোনো ইলাহ নেই, তুমি পবিত্র, আমি জালিমদের একজন ছিলাম (২১:৮৭)। আর জবাব: আমি তাঁর ডাকে সাড়া দিলাম, তাঁকে দুশ্চিন্তা থেকে উদ্ধার করলাম, আর এভাবেই আমি মুমিনদের উদ্ধার করি (২১:৮৮)।"
          },
          {
            "en": "Set the three sentences side by side and the difference is plain. The towns' words admit the wrong and stop. The garden's owners admit it and go on to hope in their Lord. The prayer of 21:87 admits it inside a declaration of Allah's oneness and glory, addressed to Him directly. What separates them is not a better choice of words about oneself. It is the hour, and the Lord to whom the words are said.",
            "bn": "তিনটি বাক্য পাশাপাশি রাখলেই পার্থক্যটা চোখে পড়ে। জনপদবাসীর কথা অন্যায় স্বীকার করে, তারপর থেমে যায়। বাগানের মালিকেরা স্বীকার করে, তারপর রবের কাছে আশা রাখে। ২১:৮৭ আয়াতের দোয়া স্বীকৃতিটা রাখে আল্লাহর একত্ব আর পবিত্রতার ঘোষণার ভেতরে, আর তা সরাসরি তাঁকেই উদ্দেশ করে বলা। তাদের আলাদা করে দেয় নিজের সম্পর্কে আরও ভালো শব্দ বাছাই নয়। আলাদা করে দেয় সময়, আর সেই রব, যাঁকে কথাটা বলা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Sun Rises West",
          "bn": "পশ্চিমে সূর্য ওঠার আগে"
        },
        "p": [
          {
            "en": "No commentator read here attaches a hadith to this verse. A general narration, not attached to it, gives the hour from the other side. Muslim records in his Sahih from Abu Hurayrah (RA) that the Messenger of Allah ﷺ said: Whoever repents before the sun rises from where it sets, Allah turns to him (Sahih Muslim 2703). Read with 4:17 and 4:18, the door the towns found shut stays open to the reader while the world lasts and while death has not yet come.",
            "bn": "এখানে পড়া কোনো তাফসীরকার এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেননি। একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, সময়ের কথাটা উল্টো দিক থেকে বলে। মুসলিম তাঁর সহীহ গ্রন্থে আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: যে ব্যক্তি পশ্চিম দিক থেকে সূর্য ওঠার আগে তওবা করে, আল্লাহ তার তওবা কবুল করেন (সহীহ মুসলিম ২৭০৩)। ৪:১৭ ও ৪:১৮ আয়াতের সঙ্গে মিলিয়ে পড়লে বোঝা যায়, যে দরজা জনপদবাসীরা বন্ধ পেয়েছিল, পাঠকের জন্য তা খোলা থাকে, যতদিন দুনিয়া আছে আর যতক্ষণ মৃত্যু এসে হাজির না হয়।"
          },
          {
            "en": "As-Sa'di and the Muyassar close their comment on 21:15 by turning to the listener: beware, you who are addressed, of persisting in denial of the Messenger, lest what came down on those nations come down on you. That is why the verse is kept. The towns' confession helped none who spoke it; it stays in the Qur'an so that others can say it first. I have been a wrongdoer is a hard sentence. Said today, to Allah, with a plea for forgiveness after it, it begins tawbah.",
            "bn": "২১:১৫ আয়াতের ব্যাখ্যা শেষে সা'দী আর মুয়াসসার শ্রোতার দিকে ফেরেন: হে সম্বোধিত লোকেরা, সাবধান! রাসূলকে অস্বীকার করার উপর অটল থেকো না, নইলে আগের জাতিগুলোর উপর যা নেমেছিল, তোমাদের উপরও তা নামবে। এ আয়াত এ কারণেই রয়ে গেছে। জনপদবাসীর স্বীকারোক্তি যারা বলেছিল তাদের কারও কাজে আসেনি। কুরআনে তা রয়ে গেছে, যাতে অন্যরা আগেভাগে কথাটা বলে ফেলতে পারে। 'আমি জালিম ছিলাম' বলা কঠিন কথা। আজই কথাটা আল্লাহকে বলুন, সঙ্গে ক্ষমা চেয়ে নিন। তখন এটাই তওবার শুরু।"
          }
        ]
      }
    ]
  },
  "21:16": {
    "sections": [
      {
        "h": {
          "en": "From the Ruined Towns",
          "bn": "বিধ্বস্ত জনপদ থেকে"
        },
        "p": [
          {
            "en": "The verses just before it read like a walk through the graveyard of nations. Allah shattered town after wrongdoing town and raised other peoples in their place (21:11), until nothing was left of the guilty but a cry, their own admission that they had been the wrongdoers. Then, without a pause, the gaze lifts off the rubble of history and opens onto the whole of it: the sky above, the earth below, and the reach of what lies between. The subject has moved from a ruined city to the entire creation.",
            "bn": "ঠিক আগের আয়াতগুলো পড়লে মনে হয় যেন জাতিগুলোর কবরস্থানের ভেতর দিয়ে হাঁটছি। আল্লাহ একের পর এক জালিম জনপদকে চূর্ণ করেছেন, আর তাদের জায়গায় দাঁড় করিয়েছেন অন্য জাতিকে (২১:১১)। শেষে অপরাধীদের থেকে রইল শুধু এক আর্তনাদ, নিজেদের মুখের স্বীকারোক্তি: আমরাই ছিলাম জালিম। তারপর কোনো বিরতি ছাড়াই দৃষ্টি ইতিহাসের ধ্বংসস্তূপ ছেড়ে উঠে যায় গোটা সৃষ্টির দিকে: ওপরে আকাশ, নিচে যমীন, আর দুয়ের মাঝের বিস্তার। আলোচনা একটি বিধ্বস্ত শহর থেকে সরে এসেছে পুরো সৃষ্টিজগতে।"
          },
          {
            "en": "Ma'arif al-Qur'an catches why these scenes sit together. Just as those settlements were not destroyed at random but by a set purpose, the heavens and the earth were not thrown up at random either. The same wisdom that ends a nation for its wrong is the wisdom that built the worlds. Neither the making nor the unmaking is idle. The verse tells us to see everything around us the way we would see those ruins: as the work of a purpose, weighed and intended, never as an accident that simply fell out this way.",
            "bn": "কেন এসব দৃশ্য পাশাপাশি বসল, মাআরিফুল কুরআন তা ধরিয়ে দেয়। ওই জনপদগুলো যেমন এলোমেলোভাবে ধ্বংস হয়নি, বরং এক নির্দিষ্ট উদ্দেশ্যে, তেমনি আসমান-যমীনও এলোমেলোভাবে দাঁড় করানো হয়নি। যে হিকমতে একটি জাতি তার অন্যায়ের কারণে শেষ হয়, সেই হিকমতেই গড়া হয়েছে এ জগৎ। বানানোও অলস নয়, ভাঙাও নয়। আয়াতটি বলে, চারপাশের সবকিছুকে আমরা যেন ওই ধ্বংসস্তূপের মতো করেই দেখি: মেপে ও ভেবে করা এক উদ্দেশ্যের কাজ হিসেবে, কখনো নিছক দুর্ঘটনা হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Play Denies",
          "bn": "খেলায় যা থাকে না"
        },
        "p": [
          {
            "en": "The single word that carries the denial is laa'ibin, usually rendered 'in play.' Al-Baghawi gives the briefest gloss: it means in 'abath and batil, in futility and falsehood. Al-Qurtubi opens with the very same pair, and so does al-Muyassar, who reads the line as vanity and falsehood. Three commentators reach for one identical pair of words, as though the plainest way to explain 'play' here is to name the two things it is not: purpose and truth.",
            "bn": "অস্বীকারের পুরো ভার একটি শব্দের ওপর: লা'ইবীন, সাধারণত যার অনুবাদ হয় 'খেলাচ্ছলে'। বাগভী সবচেয়ে ছোট ব্যাখ্যাটা দেন: এর মানে 'আবাস ও বাতিল, অর্থাৎ বৃথা ও অসার। কুরতুবীও শুরু করেন ঠিক এই জোড়া দিয়ে, মুয়াসসারও তাই; তিনি লাইনটির অর্থ করেন অনর্থক ও অসার। তিনজন তাফসীরকার একই জোড়া শব্দের দিকে হাত বাড়ান। যেন এখানে 'খেলা' বোঝানোর সবচেয়ে সোজা উপায় হলো, খেলায় যে দুটি জিনিস নেই তার নাম বলা: উদ্দেশ্য আর সত্য।"
          },
          {
            "en": "At-Tabari adds a witness from the earliest generation. He carries a report from Qatadah on this verse: 'We did not create them in vain nor in falsehood.' The word 'abath is the sharper of the two, the doing of a thing for no end at all, the way a bored hand toys with an object it does not need. To deny it of the heavens and the earth is to say that not one part of this enormous making is without a point.",
            "bn": "তাবারী একেবারে প্রথম যুগের এক সাক্ষী হাজির করেন। এ আয়াত প্রসঙ্গে তিনি কাতাদার একটি কথা আনেন: 'আমি এগুলো বৃথা বা অসারভাবে সৃষ্টি করিনি।' দুই শব্দের মধ্যে 'আবাস বেশি ধারালো। এর মানে কোনো উদ্দেশ্য ছাড়াই কিছু করা, যেমন একঘেয়েমিতে ভোগা হাত অকারণে কোনো অদরকারি জিনিস নিয়ে নাড়াচাড়া করে। আসমান-যমীন সম্পর্কে এ কথা নাকচ করা মানে বলা: এই বিশাল সৃষ্টির একটি অংশও অর্থহীন নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an sharpens the vocabulary further, citing Raghib: laa'ib, play, is an act that has no useful objective, something done without a real aim. That is exactly what the verse refuses to admit of creation. A little reflection, it adds, shows that even the smallest particle of the universe has its use, and every created thing carries a purpose that points back to the knowledge and the oneness of its Maker. Nothing here is filler; nothing is set down merely to be looked at and thrown away.",
            "bn": "মাআরিফুল কুরআন শব্দটিকে আরও ধারালো করে, রাগিবকে উদ্ধৃত করে: লা'ইব বা খেলা হলো এমন কাজ যার কোনো কার্যকর উদ্দেশ্য নেই, যা সত্যিকারের কোনো লক্ষ্য ছাড়াই করা হয়। সৃষ্টির বেলায় ঠিক এ জিনিসকেই আয়াতটি মানতে অস্বীকার করে। সামান্য একটু ভাবলেই দেখা যায়, বিশ্বজগতের ক্ষুদ্রতম কণারও কাজ আছে, আর প্রতিটি সৃষ্ট জিনিস এমন উদ্দেশ্য বহন করে যা তার স্রষ্টার জ্ঞান আর একত্বের দিকেই ফিরিয়ে দেয়। এখানে কিছুই ফাঁক ভরানোর জিনিস নয়, কিছুই নিছক দেখে ফেলে দেওয়ার জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Made in Truth",
          "bn": "সত্যের ভিত্তিতে সৃষ্টি"
        },
        "p": [
          {
            "en": "If the verse denies play, what does it affirm? Ibn Kathir answers directly: Allah created the heavens and the earth bi'l-haqq, in truth, meaning with justice and fairness. Creation is not a neutral stage; it is built on a moral footing. Ibn Kathir reads the line alongside another verse, that He may requite those who did evil for what they did and reward those who did good with the best (53:31). A world made in truth is a world in which deeds are weighed and answered.",
            "bn": "আয়াত যদি খেলাকে অস্বীকার করে, তবে কী নিশ্চিত করে? ইবন কাসীর সরাসরি জবাব দেন: আল্লাহ আসমান-যমীন সৃষ্টি করেছেন বিল-হক, অর্থাৎ সত্যের ভিত্তিতে, ইনসাফ ও ন্যায়ের সঙ্গে। সৃষ্টি নিরপেক্ষ কোনো মঞ্চ নয়, এর ভিত্তি নৈতিক। ইবন কাসীর কথাটি আরেক আয়াতের পাশে রেখে পড়েন, যাতে তিনি মন্দকারীদের তাদের কাজের প্রতিফল দেন আর সৎকর্মশীলদের দেন উত্তম প্রতিদান (৫৩:৩১)। সত্যের ভিত্তিতে গড়া জগৎ এমন যেখানে আমল মাপা হয়, তারপর জবাব দেওয়া হয়।"
          },
          {
            "en": "As-Sa'di gathers the same thread and widens it. He created the heavens and the earth not in 'abath, nor in play without benefit, but in truth and for truth, so that His servants might take them as evidence that He is the Magnificent Creator, the Wise Disposer, the Most Merciful, perfect in every attribute, truthful in what He says and in what His messengers report. For as-Sa'di the created order is not merely purposeful in itself; it is a standing argument, pointing past itself to its Author.",
            "bn": "সা'দী এ একই সুতো তুলে নিয়ে তা প্রসারিত করেন। তিনি আসমান-যমীন সৃষ্টি করেছেন 'আবাসভাবে নয়, ফায়দাহীন খেলা হিসেবেও নয়, বরং সত্যের ভিত্তিতে আর সত্যের জন্য, যাতে তাঁর বান্দারা এগুলোকে দলিল হিসেবে নেয় যে তিনিই মহান স্রষ্টা, প্রজ্ঞাময় পরিচালক, পরম দয়ালু, প্রতিটি গুণে পূর্ণ, নিজের কথায় আর নিজের রাসূলদের বর্ণনায় সত্যবাদী। সা'দীর কাছে এ সৃষ্টিজগৎ শুধু নিজে উদ্দেশ্যপূর্ণ নয়। এ নিজেই এক স্থায়ী দলিল, যা নিজেকে ছাড়িয়ে তার স্রষ্টার দিকে ইশারা করে।"
          },
          {
            "en": "Ibn Kathir sets a third verse beside this to seal the point: We did not create the heaven and the earth and what is between them in vain; that is the assumption of those who disbelieve (38:27). To imagine the universe purposeless is not a neutral guess about how things happen to be. The Qur'an names it the very thought of denial. The believing assumption runs the other way: that behind every atom stands an intention, and behind the whole stands a Maker who meant it.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে তৃতীয় আরেক আয়াত বসিয়ে কথাটা পাকা করেন: আমি আসমান, যমীন আর এ দুয়ের মাঝের কিছুই বৃথা সৃষ্টি করিনি; এটা তো তাদেরই ধারণা যারা কুফরি করে (৩৮:২৭)। বিশ্বজগৎকে উদ্দেশ্যহীন ভাবা নিরপেক্ষ কোনো অনুমান নয়। কুরআন একে বলে ঠিক অস্বীকারের ধারণা। মুমিনের অনুমান চলে উল্টো পথে: প্রতিটি অণুর পেছনে দাঁড়িয়ে আছে এক ইচ্ছা, আর গোটাটার পেছনে দাঁড়িয়ে আছেন এমন এক স্রষ্টা যিনি একে ইচ্ছা করেই বানিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Standing Proof",
          "bn": "এক স্থায়ী দলিল"
        },
        "p": [
          {
            "en": "At-Tabari draws out what the purpose is for us. He says the heavens and the earth were made as nothing less than a proof against you, O people, and so that you would take heed from all of it, and thereby come to know that their Maker has nothing at all resembling Him, that divinity belongs to Him alone, and that worship is fitting for none but Him. The purpose of a purposeful creation, on this reading, is to lead the honest mind straight back to its Maker.",
            "bn": "উদ্দেশ্যটা আমাদের জন্য কী, তাবারী তা খুলে দেন। তিনি বলেন, আসমান-যমীন বানানো হয়েছে তোমাদের বিরুদ্ধে এক প্রমাণ হিসেবেই, হে মানুষ, আর যাতে তোমরা এ সবকিছু থেকে শিক্ষা নাও, এবং তাতে জেনে নাও যে এর স্রষ্টার মতো কিছুই নেই, ইলাহিয়্যাত কেবল তাঁরই, আর ইবাদত তিনি ছাড়া আর কারও জন্য সাজে না। উদ্দেশ্যভরা সৃষ্টির উদ্দেশ্যই হলো সৎ মনকে সোজা তার স্রষ্টার কাছে ফিরিয়ে নেওয়া।"
          },
          {
            "en": "Al-Muyassar says it in almost the same breath: not in futility and falsehood, but to establish the proof against you, O people, and so that you would take a lesson from it all, and know that its Maker has nothing like Him, and that worship is fit for none but Him. Both commentators turn the denial of play into a summons. If the world is no toy, then honest looking should end not in a shrug but in worship of the Maker whose hand marks all of it.",
            "bn": "মুয়াসসারও প্রায় একই নিঃশ্বাসে কথাটা বলেন: বৃথা ও অসারভাবে নয়, বরং তোমাদের বিরুদ্ধে প্রমাণ দাঁড় করাতে, হে মানুষ, আর যাতে তোমরা এ সবকিছু থেকে শিক্ষা নাও, এবং জেনে নাও এর স্রষ্টার মতো কিছুই নেই, আর ইবাদত তিনি ছাড়া আর কারও জন্য সাজে না। দুই তাফসীরকারই খেলার অস্বীকারকে বদলে দেন এক ডাকে। জগৎ যদি খেলনা না হয়, তবে সৎ চোখে দেখার পর মানুষ উদাসীন হয়ে ফিরে যাবে না। সে পৌঁছাবে সেই স্রষ্টার ইবাদতে, যাঁর হাতের ছাপ এর সবখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wise Do Not Trifle",
          "bn": "জ্ঞানী কেউ খেলা করে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi frames the whole matter as a contrast between two kinds of maker. The play the verse denies, he says, is a play negated of the Wise; its opposite is wisdom itself. A trifler makes things for no reason and abandons them; the Wise makes nothing without a reason. So the verse speaks not only of the world but of its Author. To call the heavens a plaything is, in effect, to accuse their Maker of foolishness, and the tight order stamped on every part of them refuses the charge.",
            "bn": "কুরতুবী পুরো বিষয়টাকে দেখেন দুই ধরনের নির্মাতার তুলনা হিসেবে। তিনি বলেন, আয়াত যে খেলাকে অস্বীকার করে, তা এমন খেলা যা প্রজ্ঞাময়ের বেলায় হতে পারে না; খেলার বিপরীতই হলো হিকমত। খেলুড়ে অকারণে জিনিস বানায়, তারপর ফেলে রাখে; প্রজ্ঞাময় কারণ ছাড়া কিছুই বানান না। তাই আয়াতটি শুধু জগতের কথা বলে না, তার স্রষ্টার কথাও বলে। আকাশকে খেলনা বলা মানে কার্যত তার স্রষ্টাকে নির্বোধ বলে অভিযোগ করা। অথচ আকাশের প্রতিটি অংশে খোদাই করা নিখুঁত শৃঙ্খলা সেই অভিযোগ নাকচ করে দেয়।"
          },
          {
            "en": "This is why al-Qurtubi says the point of the sky is to draw attention to the fact that it has a Creator, powerful, whose command must be obeyed, and who requites both the wrongdoer and the doer of good. The reasoning runs from design to designer to accountability in an unbroken line. A wise Maker does not build an intricate world and then ignore what is done inside it. Wisdom in the making implies a real seriousness about the living beneath the sky.",
            "bn": "এ কারণেই কুরতুবী বলেন, আকাশের উদ্দেশ্য হলো এই সত্যের দিকে মনোযোগ টানা যে এর একজন স্রষ্টা আছেন। তিনি শক্তিমান, তাঁর হুকুম মানতেই হবে, আর তিনি অন্যায়কারী ও সৎকর্মশীল দুজনকেই প্রতিফল দেন। যুক্তিটা এক টানা এগিয়ে যায়: নকশা থেকে নকশাকার, নকশাকার থেকে জবাবদিহি। প্রজ্ঞাময় স্রষ্টা এত জটিল জগৎ গড়ে তার ভেতরে কী হচ্ছে তা থেকে চোখ ফিরিয়ে থাকেন না। সৃষ্টিতে হিকমত থাকা মানে, আকাশের নিচে যারা বেঁচে আছে, তাদের ব্যাপারটা তাঁর কাছে সত্যিই গুরুতর।"
          }
        ]
      },
      {
        "h": {
          "en": "Purpose Asks a Reckoning",
          "bn": "উদ্দেশ্য হিসাব চায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi then spells out the reckoning the verse implies, and his logic is worth following. We did not create the heaven and the earth, he says, so that some people might wrong others, and some might disbelieve, and some might defy what they were commanded, and then simply die without being requited. Read backwards, a world with no final accounting would make creation exactly the pointless game the verse denies. The refusal of play is, underneath, an argument for a day of judgment.",
            "bn": "এরপর আয়াত যে হিসাবের দিকে ইশারা করে, কুরতুবী তা খুলে বলেন। তাঁর যুক্তিটা মন দিয়ে অনুসরণ করার মতো। তিনি বলেন, আমি আসমান-যমীন এ জন্য সৃষ্টি করিনি যে কিছু মানুষ অন্যদের ওপর জুলুম করবে, কেউ কুফরি করবে, কেউ আদেশ অমান্য করবে, তারপর কোনো প্রতিফল ছাড়াই মরে যাবে। কথাটা উল্টো দিক থেকে ভাবুন। শেষ হিসাব না থাকলে সৃষ্টি হয়ে যেত ঠিক সেই অর্থহীন খেলা, যা আয়াত অস্বীকার করে। তাই খেলাকে অস্বীকার করার ভেতরে আসলে লুকিয়ে আছে বিচার দিবসের পক্ষে এক যুক্তি।"
          },
          {
            "en": "As-Sa'di reaches the same destination from the side of power. The Maker who was able to create the heavens and the earth, with all their vastness and immensity, he says, is surely able to bring bodies back after their death, in order to reward the doer of good for his good and to requite the evildoer for his evil. The sheer size of the first creation is itself the proof that a second is no difficulty at all. Purpose at the beginning, for as-Sa'di, guarantees an accounting at the end.",
            "bn": "সা'দী একই গন্তব্যে পৌঁছান কুদরতের দিক থেকে। যে স্রষ্টা আসমান-যমীনকে তাদের সমস্ত বিশালতা আর বিরাটত্বসহ সৃষ্টি করতে সক্ষম হয়েছেন, তিনি বলেন, তিনি নিশ্চয়ই দেহগুলোকে মৃত্যুর পর আবার ফিরিয়ে আনতে সক্ষম, যাতে সৎকর্মশীলকে তার ভালোর প্রতিদান আর মন্দকারীকে তার মন্দের প্রতিফল দেওয়া যায়। প্রথম সৃষ্টির এই বিশাল আকারই প্রমাণ যে দ্বিতীয় সৃষ্টি মোটেও কঠিন নয়। সা'দীর কাছে শুরুতে উদ্দেশ্য থাকা শেষে হিসাবেরই নিশ্চয়তা দেয়।"
          },
          {
            "en": "Put the two commentators side by side and the verse's quiet weight comes clear. A creation made in truth cannot end in a moral blank. If good and evil were to close on the same silence, the whole vast making would collapse back into the very play it denies. So the small word laa'ibin holds a large claim: because none of this is a game, none of it goes unanswered, and the deeds a person does under this open sky are neither lost nor forgotten but kept.",
            "bn": "দুই তাফসীরকারকে পাশাপাশি রাখুন, আয়াতের নীরব ভার স্পষ্ট হয়ে ওঠে। সত্যের ভিত্তিতে গড়া সৃষ্টি নৈতিক শূন্যতায় শেষ হতে পারে না। ভালো আর মন্দ যদি একই নীরবতায় মিলিয়ে যায়, তবে এ গোটা বিশাল সৃষ্টি ভেঙে ফিরে যাবে ঠিক সেই খেলাতেই যা সে অস্বীকার করে। তাই ছোট্ট শব্দ লা'ইবীন ধরে রাখে বিরাট এক দাবি: যেহেতু এর কিছুই খেলা নয়, তাই কিছুই জবাবহীন থাকে না, আর এ খোলা আকাশের নিচে মানুষ যা আমল করে তা হারায় না, ভুলেও যায় না, বরং জমা থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Call It Sport",
          "bn": "যারা একে খেলা ভাবে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an describes the very mind the verse is aimed at. Those who argue against the Prophet ﷺ and against the Qur'an, who reject the oneness of Allah and deny His power in the teeth of its endless signs, are behaving as though all this creation were made for amusement and idle pastime. That is the false view the verse throws out. The disbeliever need not say aloud that the world is a toy; he need only live as though nothing in it will be weighed, and he has assumed the very thing the ayah denies.",
            "bn": "মাআরিফুল কুরআন ঠিক সেই মনটার বর্ণনা দেয় যার দিকে আয়াতটি তাক করা। যারা নবী ﷺ-এর বিরুদ্ধে আর কুরআনের বিরুদ্ধে তর্ক করে, যারা আল্লাহর একত্ব অস্বীকার করে আর তাঁর অসংখ্য নিদর্শনের সামনে দাঁড়িয়েও তাঁর কুদরতকে নাকচ করে, তারা এমন আচরণ করছে যেন এ গোটা সৃষ্টি বানানো হয়েছে আমোদ আর অলস সময় কাটানোর জন্য। এটাই সেই ভুল ধারণা যা আয়াত ছুঁড়ে ফেলে। অবিশ্বাসীকে মুখে বলতে হয় না যে জগৎটা খেলনা। তাকে শুধু এমনভাবে বাঁচতে হয় যেন এর কিছুই ওজন করা হবে না, আর তাতেই সে ধরে নিয়েছে ঠিক সেই জিনিস যা আয়াত অস্বীকার করে।"
          },
          {
            "en": "A word on the reports is due here. None of the commentaries consulted attaches a sound hadith of the Prophet ﷺ specifically to this verse; its weight comes from the reading of the Qur'an itself and from the sister verses the scholars set beside it, not from a narration tied to this ayah alone. Where an early witness is named on the passage, it is Qatadah's plain reading carried by at-Tabari, that the worlds were not made in vain, and the point stands firmly on the words of the verse.",
            "bn": "এখানে বর্ণনা নিয়ে একটা কথা বলা দরকার। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই নবী ﷺ-এর কোনো সহীহ হাদিসকে বিশেষভাবে এ আয়াতের সঙ্গে যুক্ত করেনি। এর ভার আসে কুরআনের নিজের পাঠ থেকে, আর আলিমরা এর পাশে যেসব কাছাকাছি অর্থের আয়াত রাখেন সেগুলো থেকে; শুধু এ আয়াতের সঙ্গে বাঁধা কোনো বর্ণনা থেকে নয়। এ অংশে প্রথম যুগের যে সাক্ষীর নাম আসে, তিনি কাতাদা; তাবারী তাঁর সোজা ব্যাখ্যাটা বর্ণনা করেছেন: জগৎ বৃথা বানানো হয়নি। আর কথাটা আয়াতের শব্দের ওপরই মজবুতভাবে দাঁড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Life Is Not a Game",
          "bn": "জীবন কোনো খেলা নয়"
        },
        "p": [
          {
            "en": "So what does the verse ask of whoever reads it today? First, a way of seeing. To walk through a day as though the sky were only scenery and the hours only time to be killed is to hold, in daily practice, the very belief the verse denies. The believing eye reads creation as a made thing with a meaning, and reads its own life by the same light: as something set here on purpose, and therefore owed back, in the end, to its Maker.",
            "bn": "তাহলে আজ যে এই আয়াত পড়ছে, তার কাছে আয়াতটি কী চায়? প্রথমত, দেখার একটা ধরন। কেউ যদি দিন কাটায় এমনভাবে যেন আকাশ শুধু দৃশ্য আর সময় শুধু কোনোমতে পার করার জিনিস, তবে সে প্রতিদিনের জীবনে ঠিক সেই বিশ্বাসই আঁকড়ে আছে, যা আয়াত অস্বীকার করে। মুমিনের চোখ সৃষ্টিকে দেখে অর্থপূর্ণ এক নির্মাণ হিসেবে। নিজের জীবনকেও সে দেখে একই আলোয়: উদ্দেশ্য নিয়েই তাকে এখানে রাখা হয়েছে, তাই শেষমেশ এ জীবন তার স্রষ্টার কাছেই ফিরিয়ে দিতে হবে।"
          },
          {
            "en": "Second, a seriousness. If none of this is a game, then a life lived as a game has misread its own nature at the root. The person who treats his years as a long amusement, with no thought of ever being asked, has made himself the single pointless thing in a universe otherwise full of purpose. The verse does not so much scold as wake the sleeper: everything around you is in earnest; do not be the only part of the whole that is merely playing.",
            "bn": "দ্বিতীয়ত, গুরুত্ব দিয়ে বাঁচা। এর কিছুই যদি খেলা না হয়, তবে খেলা ভেবে কাটানো জীবন নিজের স্বভাবটাই গোড়া থেকে ভুল বুঝেছে। যে মানুষ নিজের বছরগুলোকে এক লম্বা আমোদ ভেবে কাটায়, কোনোদিন তাকে জিজ্ঞেস করা হবে, এ কথা একবারও না ভেবে, সে উদ্দেশ্যে ভরা এই জগতে নিজেকেই বানিয়ে ফেলেছে একমাত্র অর্থহীন জিনিস। আয়াতটি যতটা না ধমক দেয়, তার চেয়ে বেশি ঘুমন্তকে জাগিয়ে তোলে: আপনার চারপাশের সবকিছু গুরুত্বের সঙ্গে চলছে; গোটা সৃষ্টির মধ্যে আপনিই একমাত্র অংশ হবেন না, যে শুধু খেলছে।"
          },
          {
            "en": "And third, a hope. A world made in truth, by a Maker who weighs good and evil, is a world in which nothing good is ever wasted and nothing wrong is finally ignored. That is a heavy thought for the careless and a comfort for the wronged, but it is the same thought seen from both sides. The heavens and the earth were not made in play, and neither were you. So live as someone who understands the seriousness of the gift, and who knows that he will, one day, be asked.",
            "bn": "আর তৃতীয়ত, আশা। যে জগৎ সত্যের ভিত্তিতে গড়া, যার স্রষ্টা ভালো-মন্দ ওজন করেন, সেখানে কোনো ভালো কাজ কখনো বৃথা যায় না, কোনো অন্যায়ও শেষ পর্যন্ত উপেক্ষিত থাকে না। বেপরোয়া মানুষের কাছে এ এক ভারী চিন্তা, মজলুমের কাছে সান্ত্বনা; তবে চিন্তাটা একই, শুধু দুই দিক থেকে দেখা। আসমান-যমীন খেলাচ্ছলে বানানো হয়নি, আপনাকেও না। তাই এমনভাবে বাঁচুন, যেন আপনি এই দানের গুরুত্ব বোঝেন, আর জানেন যে একদিন আপনাকে জিজ্ঞেস করা হবে।"
          }
        ]
      }
    ]
  },
  "21:17": {
    "sections": [
      {
        "h": {
          "en": "Supposing the Impossible",
          "bn": "অসম্ভবকে একবার ধরে নেওয়া"
        },
        "p": [
          {
            "en": "The verse before this one closed a door: We did not create the heaven and the earth and what lies between them in play (21:16). Verse 17 does not repeat that point; it tests it from the other side. Law aradna an nattakhidha lahwan: had We willed to take a lahw, We would have taken it min ladunna, from what is with Us, in kunna fa'ilin, if We were to do so. Eleven Arabic words, and nearly every one has drawn comment, because the verse argues by supposing what will never be.",
            "bn": "আগের আয়াত একটা দরজা বন্ধ করে দিয়েছে: আসমান, যমীন আর এ দুয়ের মাঝে যা আছে, তা আমি খেলাচ্ছলে সৃষ্টি করিনি (২১:১৬)। ১৭ নম্বর আয়াত সে কথা আবার বলে না। বরং উল্টো দিক থেকে কথাটা যাচাই করে। লাও আরাদনা আন নাত্তাখিযা লাহওয়ান: আমি যদি কোনো লাহও গ্রহণ করতে চাইতাম, তবে তা নিতাম মিল লাদুন্না, আমার নিজের কাছ থেকে, ইন কুন্না ফাইলীন, যদি তা করারই হতো। আরবিতে মাত্র ১১টি শব্দ। অথচ প্রায় প্রতিটি শব্দ নিয়ে তাফসীরকারেরা কথা বলেছেন। কারণ আয়াতটি যুক্তি সাজায় এমন কিছু ধরে নিয়ে, যা কখনো ঘটবে না।"
          },
          {
            "en": "The grammar of the verse is a grammar of denial. Ma'arif al-Qur'an notes that the Arabic law is used for things imagined and non-existent, and that this is its sense here. As-Sa'di says the same in his opening words: the verse speaks by way of supposing and positing the impossible. Nothing in the sentence admits that such a thing could happen. It lets a claim stand for a moment, follows it to its end, and shows that it cannot stand. The verse after it, 21:18, turns from supposition to action: truth is hurled at falsehood and breaks it.",
            "bn": "আয়াতের ব্যাকরণটাই অস্বীকারের ব্যাকরণ। মাআরিফুল কুরআন জানায়, আরবিতে 'লাও' শব্দ ব্যবহার হয় কাল্পনিক ও অস্তিত্বহীন বিষয়ের জন্য, আর এখানেও সে অর্থেই এসেছে। সা'দী তাঁর ব্যাখ্যার শুরুতেই একই কথা বলেন: এ হলো অসম্ভবকে ধরে নিয়ে কথা বলা। বাক্যের কোথাও স্বীকার করা হয়নি যে এমনটা ঘটতে পারে। একটা দাবিকে কিছুক্ষণ দাঁড়াতে দেওয়া হয়, তারপর তার শেষ মাথা পর্যন্ত গিয়ে দেখানো হয়, দাবিটা টেকে না। পরের আয়াত, ২১:১৮, ধরে নেওয়া থেকে সরে আসে সরাসরি কাজে: সত্যকে ছুড়ে মারা হয় মিথ্যার উপর, আর তা মিথ্যাকে চূর্ণ করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Wife, Child or Pastime",
          "bn": "স্ত্রী, সন্তান, না খেলা?"
        },
        "p": [
          {
            "en": "What is the lahw the verse denies? The commentators split three ways. The first answer is a wife. At-Tabari carries an eyewitness report: a man saw al-Hasan in Makkah when Tawus, 'Ata' and Mujahid came to ask him about this verse, and al-Hasan answered that the lahw is the woman. At-Tabari also carries Mujahid himself, through Layth, saying simply: a wife. And he gives Qatada by two chains, explaining that in the speech of the people of Yemen, lahw means the woman.",
            "bn": "আয়াত যে লাহও অস্বীকার করছে, তা আসলে কী? এ প্রশ্নে তাফসীরকারেরা তিনটি দিকে গেছেন। প্রথম উত্তর: স্ত্রী। তাবারী এক প্রত্যক্ষদর্শীর বর্ণনা আনেন। এক ব্যক্তি মক্কায় হাসানকে দেখেছিলেন। তাউস, আতা ও মুজাহিদ তখন এসে এ আয়াত সম্পর্কে তাঁকে জিজ্ঞেস করলেন, আর হাসান জবাব দিলেন, লাহও মানে নারী। তাবারী লাইসের সূত্রে খোদ মুজাহিদের কথাও আনেন, ছোট্ট এক শব্দে: স্ত্রী। কাতাদার ব্যাখ্যাও তিনি দুটি সূত্রে দেন: ইয়েমেনবাসীর ভাষায় লাহও বলতে নারীকে বোঝায়।"
          },
          {
            "en": "The second answer is a child. Ibn Kathir reports from 'Ikrima and as-Suddi that lahw here means a child. The reports from Ibn 'Abbas differ: al-Baghawi has him say a wife in the narration of 'Ata' and a child in the narration of al-Kalbi, while al-Qurtubi gives him only the child, adding that al-Hasan said this too. Al-Baghawi then weighs the two and judges the wife the more evident meaning, because, he says, the language uses lahw for marital intimacy, and the wife is its proper place.",
            "bn": "দ্বিতীয় উত্তর: সন্তান। ইবন কাসীর ইকরিমা ও সুদ্দী থেকে বর্ণনা করেন, এখানে লাহও মানে সন্তান। ইবন আব্বাস (রাঃ) থেকে আসা বর্ণনাগুলো এক রকম নয়। বাগাভীর বর্ণনায় আতার সূত্রে তিনি বলেছেন স্ত্রী, আর কালবীর সূত্রে বলেছেন সন্তান। কুরতুবী অবশ্য তাঁর নামে শুধু সন্তানের কথাটাই আনেন, আর যোগ করেন যে হাসানও এ কথা বলেছেন। বাগাভী দুটি মত মেপে দেখে স্ত্রীর অর্থকেই বেশি স্পষ্ট মনে করেন। তাঁর যুক্তি: আরবি ভাষায় দাম্পত্য মিলনকেও লাহও বলা হয়, আর তার যথাস্থান তো স্ত্রী।"
          },
          {
            "en": "Ibn Kathir does not set the first two against each other: the wife and the child, he says, go together, each bound up with the other. At-Tabari's own paraphrase holds both at once, had We willed to take a wife and a child, and al-Muyassar reads a lahw of child or consort. The third answer is wider. Ma'arif al-Qur'an takes the commonly accepted meaning, a purposeless pastime, and gives the wife or children as the view of some commentators. As-Sa'di likewise reads the verse as denying frivolity and play.",
            "bn": "প্রথম দুটি মতকে ইবন কাসীর পরস্পরের বিপরীতে দাঁড় করান না। তাঁর মতে স্ত্রী আর সন্তান একে অন্যের সঙ্গে জড়ানো, একটির কথা এলে অন্যটিও আসে। তাবারীর নিজের ব্যাখ্যাতেও দুটোই একসঙ্গে আছে: আমি যদি স্ত্রী ও সন্তান গ্রহণ করতে চাইতাম। মুয়াসসারও পড়েন সন্তান বা সঙ্গিনী রূপে লাহও। তৃতীয় উত্তরটি আরও বিস্তৃত। মাআরিফুল কুরআন প্রচলিত অর্থটাই নেয়, অর্থাৎ উদ্দেশ্যহীন খেলা বা বিনোদন। স্ত্রী বা সন্তানের অর্থকে সে কিছু তাফসীরকারের মত হিসেবে উল্লেখ করে। সা'দীও আয়াতটিকে পড়েন অনর্থক কাজ আর খেলার অস্বীকার হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Claim It Was Answering",
          "bn": "কোন দাবির জবাবে"
        },
        "p": [
          {
            "en": "Whose claim does the verse answer? Al-Qurtubi opens his comment with the occasion in general terms: because a people believed that He had a child, He said this. He then reports, under the words it is said, that it answers those who called the idols the daughters of Allah, as if to ask how a thing you carved could be Our child. He cites Ibn Qutayba that the verse answers the Christians. At-Tabari's report from Ibn Jurayj names the claim: they said Maryam (AS) was His consort and 'Isa (AS) His son. Al-Baghawi reads it the same way, and Ma'arif al-Qur'an mentions 'Uzayr and the Messiah.",
            "bn": "আয়াতটি কার দাবির জবাব? কুরতুবী তাঁর আলোচনা শুরু করেন সাধারণ কথায়: একদল লোক বিশ্বাস করেছিল যে তাঁর সন্তান আছে, তাই তিনি এ কথা বললেন। তারপর 'বলা হয়' কথাটি জুড়ে তিনি জানান, এটা তাদের জবাব যারা মূর্তিগুলোকে আল্লাহর কন্যা বলত। ভাবটা এমন: তোমাদের হাতে খোদাই করা জিনিস কীভাবে আমার সন্তান হয়? তিনি ইবন কুতাইবার মতও আনেন যে আয়াতটি খ্রিস্টানদের জবাব। তাবারীর আনা ইবন জুরাইজের বর্ণনা দাবিটা খুলে বলে: তারা বলেছিল, মারইয়াম (আঃ) তাঁর সঙ্গিনী আর ঈসা (আঃ) তাঁর পুত্র। বাগাভীও একইভাবে পড়েন। মাআরিফুল কুরআন উল্লেখ করে উযাইর ও মসীহর কথা।"
          },
          {
            "en": "These are the tafsirs' accounts of the setting, and they differ on whom it names. What the verse itself establishes is about Allah, not about any group: that He is far above taking a wife or a child. It describes a claim that was made and answers it. It licenses nothing against any living person or community, and it is no warrant for treating a neighbour of another faith with contempt. Its force is tanzih, declaring Allah free of what does not befit Him, and that is a duty a believer owes first in his own heart.",
            "bn": "প্রেক্ষাপট নিয়ে এগুলো তাফসীরগুলোর বিবরণ, আর কাদের কথা বলা হচ্ছে, তা নিয়ে তাদের মধ্যে ভিন্নতা আছে। আয়াত নিজে যা প্রতিষ্ঠা করে, তা আল্লাহ সম্পর্কে, কোনো দল সম্পর্কে নয়: স্ত্রী বা সন্তান গ্রহণ থেকে তিনি বহু ঊর্ধ্বে। আয়াতটি একটা দাবির বর্ণনা দেয়, যা একসময় তোলা হয়েছিল, আর তার জবাব দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। ভিন্ন ধর্মের প্রতিবেশীকে তুচ্ছ করারও কোনো ছাড়পত্র এ আয়াত দেয় না। এর আসল শক্তি তানযীহে, অর্থাৎ যা তাঁর শানে মানায় না, তা থেকে আল্লাহকে পবিত্র ঘোষণা করা। আর এ দায় একজন মুমিনের প্রথমে নিজের অন্তরের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "From What Is With Us",
          "bn": "আমার নিজের কাছে যা আছে"
        },
        "p": [
          {
            "en": "The heart of the verse is min ladunna, from Our own presence. Al-Qurtubi and al-Muyassar gloss it in the same words: from what is with Us, not from what is with you. Ibn Jurayj, in al-Qurtubi's report, says: from the people of heaven, not from the people of the earth. Ibrahim an-Nakha'i, as Ibn Kathir carries him, names it more closely: from the hur al-'in. Al-Baghawi joins the two, from the hur al-'in who are with Us, not from you, the people of the earth.",
            "bn": "আয়াতের কেন্দ্রে আছে মিল লাদুন্না, আমার নিজের কাছ থেকে। কুরতুবী আর মুয়াসসার একই কথায় এর ব্যাখ্যা দেন: আমার কাছে যা আছে তা থেকে, তোমাদের কাছে যা আছে তা থেকে নয়। কুরতুবীর বর্ণনায় ইবন জুরাইজ বলেন: আসমানের বাসিন্দাদের মধ্য থেকে, পৃথিবীর বাসিন্দাদের মধ্য থেকে নয়। ইবন কাসীর ইবরাহীম নাখঈর যে কথা আনেন, তা আরও নির্দিষ্ট: হূরে ঈন থেকে। বাগাভী দুটি কথা মিলিয়ে বলেন: আমার কাছে থাকা হূরে ঈন থেকে, তোমাদের মতো পৃথিবীর বাসিন্দাদের থেকে নয়।"
          },
          {
            "en": "Why does this phrase answer the claim? Al-Baghawi spells out the logic: you yourselves know that a man's child and wife are with him, not with someone else. Ma'arif al-Qur'an puts the same point as a question: if Allah wished to have children, why should they be from human beings and not from the creatures around Him? The claim fails on its own terms. Whatever the claimants pointed to, a carved idol or a human being, belonged to the earth, and nothing of the earth is what is with Him in the heavens.",
            "bn": "এ শব্দবন্ধ কীভাবে দাবিটার জবাব হয়? বাগাভী যুক্তিটা খুলে বলেন: তোমরা নিজেরাই জানো, একজন মানুষের সন্তান আর স্ত্রী তার নিজের কাছেই থাকে, অন্য কারও কাছে নয়। মাআরিফুল কুরআন একই কথা প্রশ্নের আকারে রাখে: আল্লাহ যদি সন্তান চাইতেন, তবে তা মানুষের মধ্য থেকে কেন হবে, তাঁর চারপাশের অন্য সৃষ্টির মধ্য থেকে কেন নয়? দাবিটা নিজের যুক্তিতেই ভেঙে পড়ে। দাবিদারেরা যার দিকেই আঙুল তুলুক, খোদাই করা মূর্তি হোক বা মানুষ, সবই এই পৃথিবীর। আর আসমানে তাঁর কাছে যা আছে, তা পৃথিবীর কিছু নয়।"
          },
          {
            "en": "Two commentators add a further turn. Al-Baghawi reports, under it is said, that had such a thing been permissible in His description, He would not have placed it where people could see it, but would have kept it hidden from them. As-Sa'di goes further: We would not have shown you anything containing frivolity and play, because that is a deficiency and an evil likeness We would not wish you to see. So the heavens and the earth, always before your eyes, cannot have been made for play.",
            "bn": "দুজন তাফসীরকার আরেকটু এগিয়ে যান। বাগাভী 'বলা হয়' বলে একটি মত আনেন: তাঁর গুণাবলিতে এমন কিছু যদি জায়েযও হতো, তবু তিনি তা মানুষের চোখের সামনে রাখতেন না, তাদের কাছ থেকে গোপন রাখতেন। সা'দী আরও এক ধাপ এগোন। তাঁর ব্যাখ্যায় আল্লাহ যেন বলছেন: অনর্থক কাজ আর খেলার কিছু আমি তোমাদের দেখাতাম না। কারণ তা ত্রুটি, মন্দ দৃষ্টান্ত, যা তোমাদের দেখাতে আমি চাই না। তাহলে আসমান আর যমীন, যা সারাক্ষণ তোমাদের চোখের সামনে, তা খেলার জন্য বানানো হতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Garden, No Fire, No Account",
          "bn": "না জান্নাত, না জাহান্নাম, না হিসাব"
        },
        "p": [
          {
            "en": "One early line on this verse is terse and striking. Mujahid, through Ibn Abi Najih, glosses min ladunna as from what is with Us, and adds: and We did not create Paradise, nor Fire, nor death, nor resurrection, nor reckoning. Ibn Kathir carries it with the reckoning at the end; at-Tabari's copy of the same chain stops at resurrection. At-Tabari's report from Ibn Jurayj has the full list, set right after the claim about Maryam (AS) and 'Isa (AS): from what is with Us, and We did not create Paradise, Fire, death, resurrection or reckoning.",
            "bn": "এ আয়াত নিয়ে প্রথম যুগের একটি কথা খুব সংক্ষিপ্ত, অথচ চোখে পড়ার মতো। ইবন আবী নাজীহের সূত্রে মুজাহিদ মিল লাদুন্নার অর্থ বলেন, আমার কাছে যা আছে তা থেকে। তারপর যোগ করেন: আর আমি জান্নাত সৃষ্টি করিনি, জাহান্নামও না, মৃত্যুও না, পুনরুত্থানও না, হিসাবও না। ইবন কাসীর কথাটা আনেন শেষে হিসাবসহ। তাবারীর কাছে একই সূত্রের কপিটি থেমে যায় পুনরুত্থানে। তবে ইবন জুরাইজ থেকে তাবারীর বর্ণনায় পুরো তালিকাটাই আছে, মারইয়াম (আঃ) ও ঈসা (আঃ) সংক্রান্ত দাবির ঠিক পরে: আমার কাছ থেকে, আর আমি জান্নাত, জাহান্নাম, মৃত্যু, পুনরুত্থান বা হিসাব সৃষ্টি করিনি।"
          },
          {
            "en": "Al-Qurtubi places the same list inside the conditional reading of the verse's end, which he reports under it is said: if We were doing that, but We are not, because a child for Us is impossible, since had that been so, We would not have created Paradise, Fire, death, resurrection or reckoning. The early line is compressed, and the tafsirs fetched do not unpack it further. Read beside 21:16, it seems to tie Allah's freedom from wife and child to the seriousness of what He has made: a Garden, a Fire and a day of account. That link is our reading, not a claim of the commentators.",
            "bn": "কুরতুবী 'বলা হয়' বলে আয়াতের শেষাংশের যে শর্তবাচক ব্যাখ্যা আনেন, একই তালিকা তিনি বসান তার ভেতরে: যদি আমি তা করতাম, কিন্তু আমি তা করি না, কারণ আমার সন্তান থাকা অসম্ভব। তেমন হলে আমি জান্নাত, জাহান্নাম, মৃত্যু, পুনরুত্থান বা হিসাব সৃষ্টি করতাম না। প্রথম যুগের কথাটি খুব ঘন, আর যে তাফসীরগুলো আমরা দেখেছি, সেগুলো এর বেশি খুলে বলে না। ২১:১৬-এর পাশে রেখে পড়লে মনে হয়, স্ত্রী-সন্তান থেকে আল্লাহর পবিত্রতাকে এ কথা জুড়ে দিচ্ছে তাঁর সৃষ্টির গুরুত্বের সঙ্গে: এক জান্নাত, এক জাহান্নাম, আর হিসাবের এক দিন। এ সংযোগটা আমাদের নিজেদের পাঠ, তাফসীরকারদের দাবি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Small Word Read Twice",
          "bn": "ছোট্ট 'ইন', দুই পাঠ"
        },
        "p": [
          {
            "en": "The last phrase, in kunna fa'ilin, turns on the particle in, and here the commentators keep two readings. The first takes in as negation: We were not going to do it. Ibn Kathir names Qatada, as-Suddi, Ibrahim an-Nakha'i and Mughira ibn Miqsam for it, and at-Tabari carries Qatada's words, We were not doers. Al-Qurtubi gives it from Qatada, Muqatil, Ibn Jurayj and al-Hasan, compares in anta illa nadhir, you are only a warner (35:23), and says the sentence is complete at min ladunna.",
            "bn": "শেষ শব্দগুচ্ছ ইন কুন্না ফাইলীন ঘুরছে ছোট্ট 'ইন' শব্দটিকে ঘিরে। এখানে তাফসীরকারেরা দুটি পাঠ ধরে রাখেন। প্রথম পাঠে 'ইন' না-বোধক: আমি তা করার নই। ইবন কাসীর এ মতে কাতাদা, সুদ্দী, ইবরাহীম নাখঈ ও মুগীরা ইবন মিকসামের নাম বলেন, আর তাবারী আনেন কাতাদার কথা: আমি করার ছিলাম না। কুরতুবী মতটি আনেন কাতাদা, মুকাতিল, ইবন জুরাইজ ও হাসান থেকে। তিনি এর তুলনা দেন ইন আনতা ইল্লা নাযীর আয়াতের সঙ্গে, অর্থাৎ তুমি তো কেবল একজন সতর্ককারী (৩৫:২৩)। তাঁর মতে বাক্যটি মিল লাদুন্নাতে এসেই পূর্ণ হয়ে গেছে।"
          },
          {
            "en": "Ibn Kathir adds a broader statement from Mujahid: every in in the Qur'an is a denial. Al-Baghawi too names Qatada, Muqatil and Ibn Jurayj for the negative reading. The second reading, which al-Qurtubi and al-Baghawi each report under it is said, takes in as a condition. On al-Qurtubi's wording: if We were doing that; but We are not, since a child for Us is impossible. On al-Baghawi's: if We were of those who do such a thing, We would have taken it from what is with Us; but We have not done it, for it does not befit Lordship.",
            "bn": "ইবন কাসীর মুজাহিদের আরও ব্যাপক একটি কথা যোগ করেন: কুরআনে যেখানেই এমন 'ইন', তা অস্বীকার। বাগাভীও না-বোধক পাঠের পক্ষে কাতাদা, মুকাতিল ও ইবন জুরাইজের নাম বলেন। দ্বিতীয় পাঠ কুরতুবী আর বাগাভী দুজনেই আনেন 'বলা হয়' বলে। এ পাঠে 'ইন' শর্তবাচক। কুরতুবীর ভাষায়: যদি আমি তা করতাম, কিন্তু আমি তা করি না, কারণ আমার সন্তান থাকা অসম্ভব। বাগাভীর ভাষায়: আমি যদি এমন কাজ করার মতো হতাম, তবে আমার নিজের কাছ থেকেই তা নিতাম। কিন্তু আমি তা করিনি, কারণ রবের শানে তা মানায় না।"
          },
          {
            "en": "The two readings travel by different roads to one place. On the first, the verse ends with a flat denial; on the second, the denial is left for the listener to complete. At-Tabari's paraphrase sits close to the first and says it outright: had We willed to take a wife and a child We would have taken that from what is with Us, but We do not do it, and it is neither fitting nor proper for Us. The difference is one of grammar. On either reading, no lahw was ever taken.",
            "bn": "দুটি পাঠ দুই পথে হেঁটে একই জায়গায় পৌঁছায়। প্রথম পাঠে আয়াত শেষ হয় সরাসরি অস্বীকারে। দ্বিতীয় পাঠে অস্বীকারটুকু শ্রোতার উপর ছেড়ে দেওয়া হয়, সে নিজেই বাক্যটা পূর্ণ করে নেবে। তাবারীর ব্যাখ্যা প্রথম পাঠের কাছাকাছি, আর তিনি কথাটা খোলাখুলিই বলেন: আমি যদি স্ত্রী ও সন্তান গ্রহণ করতে চাইতাম, তবে আমার কাছ থেকেই তা নিতাম। কিন্তু আমি তা করি না, আর তা আমার জন্য উপযুক্তও নয়, শোভনও নয়। পার্থক্যটা ব্যাকরণের। যে পাঠই ধরুন, কোনো লাহও কখনো গ্রহণ করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Above Consort and Son",
          "bn": "সঙ্গিনী ও সন্তানের ঊর্ধ্বে"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse beside another: had Allah willed to take a son, He could have chosen from what He creates whatever He willed; glory be to Him (39:4). By this, he says, Allah declared Himself free of taking a child in any sense at all, and above all of the falsehood people had said, of taking 'Isa (AS), 'Uzayr or the angels. He then cites the close of a third verse: glory be to Him, and exalted is He far above what they say (17:43). The three verses speak with one voice.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন আরেকটি আয়াতের পাশে রেখে: আল্লাহ যদি সন্তান গ্রহণ করতে চাইতেন, তবে নিজের সৃষ্টির মধ্য থেকে যাকে ইচ্ছা বেছে নিতেন; তিনি পবিত্র (৩৯:৪)। তাঁর মতে এর মাধ্যমে আল্লাহ যে কোনো অর্থে সন্তান গ্রহণ থেকে নিজেকে পবিত্র ঘোষণা করেছেন। বিশেষ করে মানুষ যে মিথ্যা বলেছিল, ঈসা (আঃ), উযাইর বা ফেরেশতাদের সন্তান বানানোর কথা, তা থেকে। এরপর তিনি তৃতীয় এক আয়াতের শেষাংশ আনেন: তিনি পবিত্র, আর তারা যা বলে, তা থেকে তিনি বহু ঊর্ধ্বে (১৭:৪৩)। তিনটি আয়াত একই সুরে কথা বলে।"
          },
          {
            "en": "Each commentator gives the reason in his own words. At-Tabari: it is not fitting that Allah should have a child or a consort. Al-Muyassar: because it is impossible that We should have a child or a consort. Al-Baghawi: it does not befit Lordship. As-Sa'di: it would be a deficiency and an evil likeness. None of the tafsirs fetched on this verse attaches a hadith of the Prophet ﷺ to it; its explanation rests on the Qur'an's own parallels and on the readings of Ibn 'Abbas and the early commentators named above.",
            "bn": "কারণটা প্রত্যেক তাফসীরকার নিজের ভাষায় বলেন। তাবারী: আল্লাহর সন্তান বা সঙ্গিনী থাকা শোভন নয়। মুয়াসসার: কারণ আমার সন্তান বা সঙ্গিনী থাকা অসম্ভব। বাগাভী: রবের শানে তা মানায় না। সা'দী: তা হতো ত্রুটি আর মন্দ দৃষ্টান্ত। এ আয়াতের যে তাফসীরগুলো আমরা দেখেছি, তার কোনোটিই নবী ﷺ-এর কোনো হাদীস এর সঙ্গে জুড়ে দেয়নি। এর ব্যাখ্যা দাঁড়িয়ে আছে কুরআনের নিজের সমার্থক আয়াতগুলোর উপর, আর ইবন আব্বাস (রাঃ) ও উপরে নাম আসা প্রথম যুগের তাফসীরকারদের পাঠের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "An Argument, Not a Curse",
          "bn": "অভিশাপ নয়, যুক্তি"
        },
        "p": [
          {
            "en": "As-Sa'di closes his comment on a note of wonder. All of this, he says, is Allah coming down to the level of small minds and convincing them by every convincing way; so glory be to the Forbearing, the Merciful, the Wise, who sets things in their proper places. The claim this verse answers is among the gravest a person can make about his Lord, and yet the reply is not a curse. It is an argument, patient enough to suppose the impossible for a moment so that the listener can see for himself where it leads.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন বিস্ময়ের সুরে। তিনি বলেন, এ সবই ছোট বুদ্ধির মানুষের স্তরে নেমে এসে তাদের বোঝানো, যত উপায়ে বোঝানো যায় সব উপায়ে। তাই পবিত্র সেই সহনশীল, দয়াময়, প্রজ্ঞাময় সত্তা, যিনি প্রতিটি জিনিসকে তার যথাস্থানে রাখেন। এ আয়াত যে দাবির জবাব দিচ্ছে, রব সম্পর্কে মানুষ যত কথা বলতে পারে, তার মধ্যে সেটা সবচেয়ে গুরুতরগুলোর একটি। তবু জবাবটা অভিশাপ নয়। জবাবটা যুক্তি, এতটা ধৈর্যশীল যে কিছুক্ষণের জন্য অসম্ভবকেও ধরে নেয়, যাতে শ্রোতা নিজের চোখে দেখতে পায় কথাটা কোথায় গিয়ে ঠেকে।"
          },
          {
            "en": "That gives the reader two tasks. The first is inward: to keep the picture of Allah in the believer's own heart free of creaturely measures, of need, of company, of heirs, and to say of Him only what He has said of Himself. The surah soon puts the same plea in words, glory be to Allah, Lord of the Throne, above what they describe (21:22). The second is outward: when we answer a mistaken belief, to answer as this verse does, with reasons and without contempt, and to trust that truth, hurled at falsehood, does its own breaking (21:18).",
            "bn": "পাঠকের জন্য তাই দুটি কাজ থাকে। প্রথমটি ভেতরের। নিজের অন্তরে আল্লাহর যে ছবি, তাকে সৃষ্টির সব মাপ থেকে মুক্ত রাখা: অভাব, সঙ্গ, উত্তরাধিকারী, কোনোটাই তাঁর নয়। আর তাঁর সম্পর্কে কেবল সে কথাই বলা, যা তিনি নিজে নিজের সম্পর্কে বলেছেন। সূরাটি একটু পরেই কথাটা শব্দে বেঁধে দেয়: আরশের রব আল্লাহ পবিত্র, তারা যা বর্ণনা করে তা থেকে (২১:২২)। দ্বিতীয়টি বাইরের। কোনো ভুল বিশ্বাসের জবাব দিতে গেলে এ আয়াতের মতোই জবাব দেওয়া, যুক্তি দিয়ে, তুচ্ছতাচ্ছিল্য ছাড়া। আর ভরসা রাখা যে সত্যকে মিথ্যার উপর ছুড়ে দিলে, ভাঙার কাজটা সত্য নিজেই করে (২১:১৮)।"
          }
        ]
      }
    ]
  },
  "21:19": {
    "sections": [
      {
        "h": {
          "en": "Where the Verse Falls",
          "bn": "আয়াতটি যেখানে দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "The verses just before this one have been dismantling a false picture of God. The heavens and the earth were not made in play (21:16); had Allah wanted a diversion He could have taken it from what is with Him (21:17); rather He flings the truth at falsehood and shatters it, and woe to those who ascribe to Him what is false (21:18). Into that argument comes verse nineteen, and at-Tabari reads its opening as the answer to a question the passage has been pressing: how could Allah take a diversion or a child when to Him belongs the dominion of all who are in the heavens and the earth?",
            "bn": "এর ঠিক আগের আয়াতগুলো আল্লাহ সম্পর্কে একটা ভুল ছবি ভেঙে দিচ্ছিল। আসমান-যমীন খেলাচ্ছলে বানানো হয়নি (২১:১৬); আল্লাহ খেলার বস্তু চাইলে নিজের কাছে যা আছে তা থেকেই নিতেন (২১:১৭); বরং তিনি সত্যকে মিথ্যের উপর ছুঁড়ে মারেন, তা মিথ্যেকে চূর্ণ করে দেয়, আর যারা তাঁর প্রতি মিথ্যা আরোপ করে তাদের জন্য দুর্ভোগ (২১:১৮)। এই তর্কের ভেতরেই আসে ঊনিশ নম্বর আয়াত। তাবারী এর শুরুটাকে পড়েন পুরো আলোচনার তোলা এক প্রশ্নের জবাব হিসেবে: আসমান-যমীনের সবাই যখন তাঁরই মালিকানাধীন, তখন আল্লাহ কী করে খেলার বস্তু বা সন্তান নেবেন?"
          },
          {
            "en": "At-Tabari carries the thought on in the commentator's own voice: those near Him among His creation do not disdain to worship Him, nor do they grow weary from the length of their service, and everyone in the heavens and the earth is His slave, so how could He have a consort or a son? The verse, on this reading, is not a change of subject. It is the proof. The beings the pagans had exalted are marshalled as witnesses against the very claim that was made about them.",
            "bn": "তাবারী তাফসীরকারের নিজের ভাষায় কথাটা টেনে নেন: তাঁর কাছের সৃষ্টিরা তাঁর ‘ইবাদাত করতে অবজ্ঞা করে না, দীর্ঘ খেদমতে ক্লান্তও হয় না, আর আসমান-যমীনের সবাই তাঁর বান্দা; তবে তাঁর স্ত্রী বা সন্তান হয় কী করে? এ পড়া অনুযায়ী আয়াতটি প্রসঙ্গ বদলায় না। এটাই প্রমাণ। মুশরিকরা যাদের উঁচু করে তুলেছিল, তাদেরকেই সাক্ষী বানানো হচ্ছে তাদের সম্পর্কে করা দাবির বিরুদ্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Everything Is His",
          "bn": "সবকিছুই তাঁর"
        },
        "p": [
          {
            "en": "Wa lahu man fi's-samawati wa'l-ard: to Him belongs whoever is in the heavens and the earth. Al-Qurtubi glosses the belonging as two things at once, mulkan wa khalqan, by ownership and by creation, and draws the conclusion the passage is driving at: how could anything be set up as a partner to Him when it is His own slave and His own making? Al-Baghawi says the same in a phrase, that they are His as slaves and possession (ʿabidan wa mulkan). What is owned cannot be a rival to its owner.",
            "bn": "ওয়া লাহু মান ফিস-সামাওয়াতি ওয়াল-আরদ: আসমান-যমীনে যারা আছে সবাই তাঁর। কুরতুবী এই ‘তাঁর হওয়া’-কে একসাথে দুই অর্থে ধরেন, মুলকান ওয়া খালকান, মালিকানায় ও সৃষ্টিতে। তারপর আলোচনার মূল সিদ্ধান্তে পৌঁছান: যা তাঁরই বান্দা আর তাঁরই বানানো, তাকে তাঁর শরিক বানানো যায় কী করে? বাগাভী এক কথায় একই বলেন, তারা তাঁর, বান্দা ও মালিকানা হিসেবে (আবীদান ওয়া মুলকান)। যা মালিকানাধীন, তা তার মালিকের প্রতিদ্বন্দ্বী হতে পারে না।"
          },
          {
            "en": "As-Sa'di widens it. All of them are His slaves and His possessions; none has any dominion, nor any share of it, nor any power to assist Him, and none intercedes except by His permission. So how, he asks, could gods be taken from among these, and how could a son be assigned to Him? Exalted and holy is He, the great Owner before whom necks are bowed and hard things yield. The verse names the angels last, but it has already placed them inside this \"whoever\": creatures, owned, like all the rest.",
            "bn": "সাদী পরিধিটা আরো বড় করেন। সবাই তাঁর বান্দা ও তাঁর মালিকানাধীন; কারো কোনো রাজত্ব নেই, রাজত্বের কোনো ভাগ নেই, তাঁকে সাহায্য করার সাধ্য নেই, আর তাঁর অনুমতি ছাড়া কেউ সুপারিশও করে না। তাহলে এদের মধ্য থেকে ইলাহ বানানো হয় কী করে, আর তাঁর জন্য সন্তান ঠিক করা হয় কী করে? তিনি মহান ও পবিত্র, সেই মহান মালিক যাঁর সামনে ঘাড় নত হয় আর কঠিন জিনিস বশ মানে। আয়াতটি ফেরেশতাদের নাম নেয় শেষে, কিন্তু এই ‘যারা আছে’-র ভেতরেই তাদের আগে বসিয়ে দিয়েছে: বাকি সবার মতোই সৃষ্টি, মালিকানাধীন।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Nearest Him",
          "bn": "তাঁর সবচেয়ে কাছে যারা"
        },
        "p": [
          {
            "en": "Wa man ʿindahu: and those with Him, those in His presence. Every commentator consulted reads this of the angels — Ibn Kathir, at-Tabari, al-Qurtubi, al-Baghawi, al-Muyassar and as-Sa'di alike. Al-Qurtubi sharpens why it matters here: these are \"the angels whom you claimed are daughters of Allah.\" The pagans had picked the nearest creatures to God and made them His offspring and objects of worship. The verse takes those same near ones and shows what their nearness actually looks like.",
            "bn": "ওয়া মান ‘ইনদাহু: আর যারা তাঁর কাছে আছে, তাঁর সান্নিধ্যে। যত তাফসীর দেখা হয়েছে, সবগুলোতেই এর অর্থ ফেরেশতা: ইবন কাসীর, তাবারী, কুরতুবী, বাগাভী, মুয়াসসার, সাদী সবাই একমত। এখানে কথাটা কেন জরুরি, কুরতুবী তা ধারালো করে বলেন: এরা ‘সেই ফেরেশতা, যাদের তোমরা আল্লাহর মেয়ে বলে দাবি করেছ।’ মুশরিকরা আল্লাহর সবচেয়ে কাছের সৃষ্টিকেই বেছে নিয়ে বানিয়েছিল তাঁর সন্তান আর ‘ইবাদাতের পাত্র। আয়াত সেই কাছের সৃষ্টিকেই সামনে এনে দেখায়, তাদের নৈকট্য আসলে কেমন।"
          },
          {
            "en": "Nearness here is rank and honour, not place. As-Sa'di describes them as al-mala'ika al-muqarrabun, the brought-near angels, who humble themselves before Him (khashaʿat lahu) and submit to Him with worship that is perpetual and unbroken. Their closeness is not a licence to relax in His presence; it is the reason they never stop. The two clauses that follow spell that nearness out as two things they do not do — and both are things we do.",
            "bn": "এখানে নৈকট্য মানে মর্যাদা ও সম্মান, জায়গা নয়। সাদী তাদের বলেন আল-মালাইকাতুল মুকাররাবূন, নৈকট্যপ্রাপ্ত ফেরেশতা। তারা তাঁর সামনে বিনীত থাকে (খাশা‘আত লাহু), আর বিরামহীন, অবিচ্ছিন্ন ‘ইবাদাতে তাঁর কাছে নত হয়। তাঁর কাছে থাকা মানে তাঁর সামনে ঢিলেমির অনুমতি নয়; বরং এ জন্যই তারা কখনো থামে না। পরের দুই বাক্যে সেই নৈকট্যের পরিচয় এসেছে এমন দুটি কাজ দিয়ে, যা তারা করে না। আর দুটোই আমরা করি।"
          }
        ]
      },
      {
        "h": {
          "en": "Never Too Proud to Bow",
          "bn": "নত হতে অহংকার নেই"
        },
        "p": [
          {
            "en": "La yastakbiruna ʿan ʿibadatih: they are not too proud to worship Him. Ibn Kathir glosses yastakbirun as yastankifun, they do not scorn it or hold themselves above it, and points to a sister verse: the Messiah will never disdain to be a slave of Allah, nor will the angels brought near, and whoever scorns His worship and is proud, He will gather them all to Himself (4:172). Al-Qurtubi reads the negation as two motions at once: they do not disdain His worship (la ya'nafun) and they lower themselves before Him (at-tadhallul lah).",
            "bn": "লা ইয়াসতাকবিরূনা ‘আন ‘ইবাদাতিহ: তারা অহংকার করে তাঁর ‘ইবাদাত থেকে মুখ ফেরায় না। ইবন কাসীর ইয়াসতাকবিরূন-এর অর্থ করেন ইয়াসতানকিফূন দিয়ে: তারা একে তুচ্ছ ভাবে না, নিজেকে এর ঊর্ধ্বেও মনে করে না। এর সঙ্গে তিনি মিলিয়ে দেখান আরেকটি আয়াত: মসীহ (আঃ) আল্লাহর বান্দা হতে কখনো হেয় বোধ করবেন না, নৈকট্যপ্রাপ্ত ফেরেশতারাও না; আর যে তাঁর ‘ইবাদাতকে তুচ্ছ ভেবে অহংকার করে, তিনি তাদের সবাইকে নিজের কাছে একত্র করবেন (৪:১৭২)। কুরতুবী এই না-বাচক কথার মধ্যে একসাথে দুটি দিক দেখেন: তারা তাঁর ‘ইবাদাতকে হেয় করে না (লা ইয়া’নাফূন), আর তাঁর সামনে নিজেকে ছোট করে (আত-তাযাল্লুল লাহু)।"
          },
          {
            "en": "Al-Baghawi adds that they neither disdain worship nor swell with self-importance over it (la yataʿazzamun), and reports from as-Suddi the same single gloss: they are not too great for worship. Al-Muyassar keeps it plain, they do not scorn (la ya'nafun) His worship. Put together, the commentators are naming one specific sin and denying it of the angels: the pride that treats bowing as beneath one's station. It is the first thing that keeps a creature from worship, and the nearest creatures to God are wholly free of it.",
            "bn": "বাগাভী যোগ করেন, তারা ‘ইবাদাতকে হেয়ও করে না, এতে নিজেকে বড়ও ভাবে না (লা ইয়াতা‘আজ্জামূন), আর সুদ্দী থেকে ঠিক একই কথা আনেন: তারা ‘ইবাদাতের জন্য নিজেকে অনেক বড় ভাবে না। মুয়াসসার সাদামাটা রাখেন, তারা তাঁর ‘ইবাদাতকে তুচ্ছ করে না (লা ইয়া’নাফূন)। সব মিলিয়ে তাফসীরকাররা একটা নির্দিষ্ট গুনাহের নাম বলছেন, আর জানাচ্ছেন যে ফেরেশতাদের মধ্যে তা নেই: সেই অহংকার, যা নত হওয়াকে নিজের মর্যাদার চেয়ে নিচু কাজ মনে করে। কোনো সৃষ্টিকে ‘ইবাদাত থেকে প্রথমে আটকায় এটাই, আর আল্লাহর সবচেয়ে কাছের সৃষ্টি এ থেকে পুরোপুরি মুক্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Camel That Halts",
          "bn": "যে উট থেমে যায়"
        },
        "p": [
          {
            "en": "Wa la yastahsirun: nor do they tire. The word carries a picture, and three of the commentators reach for it. Al-Qurtubi, al-Baghawi and at-Tabari all trace yastahsirun to al-hasir, the camel that is cut off by exhaustion — hasara al-baʿir, the beast that spends itself on the road and stops, unable to go a step further. At-Tabari even quotes a line of the pre-Islamic poet ʿAlqama ibn ʿAbada in which the hasra, the broken-down mounts, lie dead of fatigue. The angels never reach that point.",
            "bn": "ওয়া লা ইয়াসতাহসিরূন: আর তারা ক্লান্ত হয় না। শব্দটার ভেতরে একটা ছবি আছে, আর তিনজন তাফসীরকার সেই ছবিটাই তুলে আনেন। কুরতুবী, বাগাভী আর তাবারী তিনজনই ইয়াসতাহসিরূন-এর মূল খুঁজে পান আল-হাসীর শব্দে, অর্থাৎ ক্লান্তিতে অচল হয়ে পড়া উট। হাসারাল বা‘ইর: যে উট পথ চলতে চলতে নিঃশেষ হয়ে থেমে যায়, আর এক পা-ও এগোতে পারে না। তাবারী তো জাহেলি যুগের কবি আলকামা ইবন ‘আবাদার একটি চরণও উদ্ধৃত করেন, যেখানে হাসরা, অর্থাৎ ভেঙে পড়া বাহনগুলো ক্লান্তিতে মরে পড়ে আছে। ফেরেশতারা কখনো সে অবস্থায় পৌঁছায় না।"
          },
          {
            "en": "The early authorities gathered many words for it and said they meant one thing. At-Tabari collects the readings: Qatadah, they do not tire (la yuʿyawn); Mujahid, they do not flag; Ibn Zayd, they do not grow bored (la yamallun), nor slacken, nor weary, \"and this is all one meaning, only the wording differs.\" Ibn ʿAbbas, in at-Tabari's chain, glosses it la yarjiʿun, they do not turn back. Al-Qurtubi lines the same up: yaʿyawn from Qatadah, la yamallun from Ibn Zayd, la yakillun from Abu Zayd, and it is said la yafshalun, they do not lose heart.",
            "bn": "পূর্বসূরি ইমামরা এর জন্য অনেক শব্দ জড়ো করেছেন আর বলেছেন সবগুলোর অর্থ এক। তাবারী পড়াগুলো একত্র করেন: কাতাদা, তারা ক্লান্ত হয় না (লা ইউ‘ইয়াওন); মুজাহিদ, তারা নিস্তেজ হয় না; ইবন যায়দ, তারা বিরক্ত হয় না (লা ইয়ামাল্লূন), ঢিলও দেয় না, ক্লান্তও হয় না, ‘আর এসবের অর্থ এক, কেবল শব্দ আলাদা।’ ইবন ‘আব্বাস, তাবারীর সনদে, একে বোঝান লা ইয়ারজি‘ঊন, তারা পিছু হটে না। কুরতুবী একই সারি সাজান: কাতাদা থেকে ইয়া‘ইয়াওন, ইবন যায়দ থেকে লা ইয়ামাল্লূন, আবু যায়দ থেকে লা ইয়াকিল্লূন, আর বলা হয় লা ইয়াফশালূন, তারা হিম্মত হারায় না।"
          },
          {
            "en": "Ibn Kathir sums the pair simply: la yastakbirun means they do not scorn worship, and la yastahsirun means la yataʿabun wa la yamallun, they do not tire and do not grow bored. The two negations sit side by side because they name the two ends at which worship usually breaks. One is at the start, in the will that will not stoop. The other is along the way, in the body and the spirit that wear out. Of the angels, both are denied.",
            "bn": "ইবন কাসীর জোড়াটা সংক্ষেপে ধরেন: লা ইয়াসতাকবিরূন মানে তারা ‘ইবাদাতকে তুচ্ছ করে না, আর লা ইয়াসতাহসিরূন মানে লা ইয়াতা‘আবূন ওয়া লা ইয়ামাল্লূন, তারা ক্লান্ত হয় না আর বিরক্তও হয় না। দুটি না-বাচক কথা পাশাপাশি এসেছে, কারণ ‘ইবাদাত সাধারণত যে দুই জায়গায় ভেঙে পড়ে, এ দুটি ঠিক সেই দুই জায়গার নাম বলে। একটা শুরুতে: ইচ্ছাটাই নত হতে চায় না। অন্যটা চলার পথে: শরীর আর মন ক্লান্ত হয়ে পড়ে। ফেরেশতাদের মধ্যে এর কোনোটিই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship Born of Love",
          "bn": "ভালোবাসা থেকে ‘ইবাদাত"
        },
        "p": [
          {
            "en": "Why do they not wear out? As-Sa'di answers the question the verse leaves open. They do not grow bored or weary of His worship, he writes, for three reasons: the intensity of their longing for it (raghba), the completeness of their love (mahabba), and the strength of their frames (quwwat abdanihim). Tirelessness, on his reading, is not first a fact about stamina. It is a fact about desire. What you love, you do not count as a cost.",
            "bn": "তারা ক্লান্ত হয় না কেন? আয়াত যে প্রশ্নটা খোলা রেখে গেছে, সাদী তার জবাব দেন। তিনি লেখেন, তিনটি কারণে তারা তাঁর ‘ইবাদাতে বিরক্ত বা ক্লান্ত হয় না: ‘ইবাদাতের প্রতি তাদের প্রবল আগ্রহ (রাগবা), তাদের পূর্ণ ভালোবাসা (মাহাব্বা), আর তাদের দেহের শক্তি (কুওয়াতু আবদানিহিম)। তাঁর ব্যাখ্যায় অক্লান্ত থাকা প্রথমত সহ্যশক্তির ব্যাপার নয়, আগে তা চাওয়ার ব্যাপার। যা আপনি ভালোবাসেন, তার পেছনের খাটুনিকে আপনি খরচ বলে গোনেন না।"
          },
          {
            "en": "This reframes the whole verse. To not tire in worship is not mainly to be built differently; it is to want it differently. The angels' constancy flows from what they see and love, not merely from a body that does not sleep. As-Sa'di puts longing and love ahead of strength in his list, and the order is the lesson: fix the wanting, and the wearying loosens its grip. A worship carried only by willpower tires; a worship carried by love keeps renewing itself.",
            "bn": "এতে গোটা আয়াতের চেহারা বদলে যায়। ‘ইবাদাতে ক্লান্ত না হওয়া মানে মূলত আলাদা গড়নের হওয়া নয়; এর মানে আলাদাভাবে চাওয়া। ফেরেশতাদের এই স্থিরতা আসে তারা যা দেখে আর ভালোবাসে সেখান থেকে, নিছক না-ঘুমানো দেহ থেকে নয়। সাদী তাঁর তালিকায় শক্তির আগে আগ্রহ আর ভালোবাসাকে রাখেন, আর এই ক্রমটাই শিক্ষা: চাওয়াটা ঠিক করুন, ক্লান্তির পাকড় আলগা হয়ে আসবে। কেবল জেদের জোরে টানা ‘ইবাদাত ক্লান্ত হয়; ভালোবাসায় টানা ‘ইবাদাত নিজেই নিজেকে নতুন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Two Excuses",
          "bn": "দুই অজুহাত"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an turns the verse on the reader with unusual directness. It is human nature, it says, to judge others by our own case, and there are exactly two things that stop a person worshipping without pause. The first is that he thinks it below his dignity to bow before anyone. The second is that he cannot physically keep on without rest. The verse, it notes, frees the angels from both: they do not think worship beneath them, and they do not tire or need sleep. The two clauses answer the two excuses, in order.",
            "bn": "মাআরিফুল কুরআন আয়াতটাকে অসাধারণ সোজাসুজি পাঠকের দিকে ঘুরিয়ে দেয়। মাআরিফ বলে, নিজের অবস্থা দিয়ে অন্যকে মাপা মানুষের স্বভাব। আর ঠিক দুটো জিনিস মানুষকে বিরামহীন ‘ইবাদাত থেকে আটকে রাখে। এক, কারো সামনে মাথা নত করাকে সে নিজের মর্যাদার নিচে মনে করে। দুই, বিশ্রাম ছাড়া তার শরীর টানা চলতে পারে না। মাআরিফ দেখায়, আয়াত ফেরেশতাদের এ দুটো থেকেই মুক্ত বলে জানায়: তারা ‘ইবাদাতকে নিজেদের মর্যাদার নিচে ভাবে না, আর তারা ক্লান্তও হয় না, তাদের ঘুমেরও দরকার পড়ে না। আয়াতের দুই অংশ ক্রম মেনে এই দুই অজুহাতের জবাব দেয়।"
          },
          {
            "en": "And there is a mercy folded into the argument. Ma'arif adds that if a person will not worship, it takes nothing from Allah; the loss falls entirely on the one who refuses. The near angels do not worship because He needs it. They worship because that is what nearness to Him is. When my own worship stalls, this verse hands me a clean diagnosis: it is either the pride the first clause denies of them, or the fatigue the second denies, and neither of them is a reason, only an excuse.",
            "bn": "এই যুক্তির ভেতরে একটা রহমতও লুকিয়ে আছে। মাআরিফ যোগ করে, কেউ ‘ইবাদাত না করলে আল্লাহর কিছুই কমে না; পুরো ক্ষতিটা যে মুখ ফেরায় তার। কাছের ফেরেশতারা ‘ইবাদাত করে না এ জন্য যে আল্লাহর তা দরকার। তারা ‘ইবাদাত করে, কারণ তাঁর কাছে থাকা মানেই এটা। আমার নিজের ‘ইবাদাত যখন থমকে যায়, এ আয়াত পরিষ্কার ধরিয়ে দেয় গোলমালটা কোথায়। হয় অহংকার, যা প্রথম অংশ ফেরেশতাদের বেলায় নাকচ করে; নয়তো ক্লান্তি, যা দ্বিতীয় অংশ নাকচ করে। কোনোটাই কারণ নয়, নিছক অজুহাত।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reports Give",
          "bn": "বর্ণনাগুলো যা দেয়"
        },
        "p": [
          {
            "en": "On this verse, the material in hand is mostly the verse itself. None of the tafsir consulted — Ibn Kathir, at-Tabari, al-Qurtubi, al-Baghawi, al-Muyassar, as-Sa'di and Ma'arif al-Qur'an — attaches a Prophetic hadith to 21:19; what they narrate are the word-glosses of the early authorities, Ibn ʿAbbas, Mujahid, Qatadah, Ibn Zayd and others, quoted above. Where the classical commentary offers no sound narration tied to a verse, the honest course is to say so and let the ayah carry its own weight, which here it amply does.",
            "bn": "এ আয়াতে হাতে যা আছে তা মূলত আয়াতটাই। যেসব তাফসীর দেখা হয়েছে, ইবন কাসীর, তাবারী, কুরতুবী, বাগাভী, মুয়াসসার, সাদী আর মাআরিফুল কুরআন, তাদের কোনোটিই ২১:১৯-এর সাথে নবী ﷺ-এর কোনো হাদিস জোড়ে না। তারা যা বর্ণনা করে তা পূর্বসূরিদের শব্দ-ব্যাখ্যা: ইবন ‘আব্বাস, মুজাহিদ, কাতাদা, ইবন যায়দ প্রমুখের কথা, যা ওপরে এসেছে। কোনো আয়াতের সাথে যুক্ত সহীহ বর্ণনা যখন ধ্রুপদী তাফসীরে পাওয়া যায় না, তখন সৎ পথ হলো সেটা খোলাখুলি বলে দেওয়া, আর আয়াতকে নিজের ভার নিজেই বইতে দেওয়া। এখানে আয়াত তা ভালোভাবেই পারে।"
          },
          {
            "en": "So the verse stands as its own witness. It answers a false theology by producing the very exalted beings the pagans misused, and showing them for what they are: owned, near, bowed, unwearying. And it leaves a mirror. The creatures closest to Allah are the humblest before Him and the last to tire in His service. Whatever slows my worship, I already know its name from this verse. The angels are nearer to Him than I will ever be, and they carry neither the pride nor the weariness that I do.",
            "bn": "তাই আয়াতটা নিজেই নিজের সাক্ষী। মুশরিকরা যে মহান সৃষ্টিদের অপব্যবহার করেছিল, আয়াত তাদেরই সামনে এনে একটা ভ্রান্ত আকীদার জবাব দেয়, আর দেখিয়ে দেয় তারা আসলে কী: আল্লাহর মালিকানাধীন, তাঁর কাছের, তাঁর সামনে নত, অক্লান্ত। সঙ্গে রেখে যায় একটা আয়না। আল্লাহর সবচেয়ে কাছের সৃষ্টিরাই তাঁর সামনে সবচেয়ে বিনয়ী, আর তাঁর খেদমতে সবার শেষে ক্লান্ত হয়। আমার ‘ইবাদাতে যা-ই ভাটা আনুক, তার নাম এ আয়াত থেকে আমি আগেই জানি। ফেরেশতারা তাঁর যত কাছে, আমি কখনো তত কাছে পৌঁছাব না; তবু যে অহংকার আর ক্লান্তি আমি বয়ে বেড়াই, তার কোনোটাই তাদের নেই।"
          }
        ]
      }
    ]
  },
  "21:22": {
    "sections": [
      {
        "h": {
          "en": "Gods Taken From the Earth",
          "bn": "মাটির দেবতাদের প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse answers a question asked one verse earlier. In 21:21 the passage asks: or have they taken gods from the earth who raise the dead? Ibn Kathir's abridged commentary, which treats 21:21 to 21:23 as a single unit, draws out its force. Can these gods bring the dead back to life and bring them forth from the earth? They cannot do any of that, so how can people make them rivals to Allah and worship them alongside Him? The question exposes a weakness. Our verse moves from weakness to impossibility.",
            "bn": "আয়াতটি ঠিক আগের আয়াতের একটা প্রশ্নের জবাব। ২১:২১ আয়াতে জিজ্ঞেস করা হয়েছে: তারা কি মাটি থেকে এমন দেবতা বানিয়ে নিয়েছে, যারা মৃতকে জীবিত করে? ইবন কাসীরের সংক্ষিপ্ত তাফসীর ২১:২১ থেকে ২১:২৩ পর্যন্ত এক সঙ্গে আলোচনা করে, আর প্রশ্নটার ধার খুলে দেখায়। এই দেবতারা কি মৃতকে বাঁচিয়ে মাটি থেকে বের করে আনতে পারে? এর কিছুই তারা পারে না। তাহলে মানুষ কীভাবে তাদের আল্লাহর প্রতিদ্বন্দ্বী বানায়, তাঁর সঙ্গে তাদেরও পূজা করে? প্রশ্নটা দুর্বলতা ধরিয়ে দেয়। আমাদের আয়াত দুর্বলতা থেকে এক ধাপ এগিয়ে অসম্ভবতার কথা বলে।"
          },
          {
            "en": "Ibn Kathir frames the step in one line: Allah now tells us that if there were another god besides Him, the heavens and the earth would be ruined. So the three verses run in order. First a challenge about what the false gods cannot do, then a proof that no second god could exist in the heavens and the earth at all, and then, in 21:23, a statement of who answers to whom. This article follows that order and leaves to their own articles what 21:16, 21:19 and 21:25 say.",
            "bn": "ইবন কাসীর এক বাক্যে ধাপটা বুঝিয়ে দেন: এবার আল্লাহ জানাচ্ছেন, তিনি ছাড়া আর কোনো ইলাহ থাকলে আসমান ও যমীন ধ্বংস হয়ে যেত। তিনটি আয়াত তাই একটা ক্রম ধরে চলে। প্রথমে চ্যালেঞ্জ: মিথ্যা দেবতারা কী পারে না। তারপর প্রমাণ: আসমান ও যমীনে দ্বিতীয় কোনো ইলাহের অস্তিত্বই সম্ভব নয়। তারপর ২১:২৩ আয়াতে জানানো হয়, কে কার কাছে জবাবদিহি করবে। এই লেখা সেই ক্রমেই এগোবে। ২১:১৬, ২১:১৯ ও ২১:২৫ আয়াত যা বলে, তা সেসব আয়াতের নিজস্ব লেখায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Than, Not Except",
          "bn": "ইল্লা মানে গায়র"
        },
        "p": [
          {
            "en": "The phrase that carries the verse is alihatun illa llah. Illa is most often the particle of exception, but al-Qurtubi reports that al-Kisa'i and Sibawayh both took it here in the sense of ghayr, other than. Once illa stands in the place of ghayr, he explains, the noun after it takes the grammatical case that ghayr itself would take. So the meaning is gods other than Allah, gods besides Him, and that is how the translation renders it. Al-Baghawi and al-Muyassar give the same gloss, ghayr.",
            "bn": "আয়াতের ভার বহন করছে আলিহাতুন ইল্লাল্লাহ কথাটি। ইল্লা সাধারণত ব্যতিক্রম বোঝানোর শব্দ। কিন্তু কুরতুবী জানান, কিসাঈ ও সীবাওয়াইহ দুজনেই এখানে শব্দটিকে নিয়েছেন গায়র অর্থে, মানে 'ছাড়া অন্য'। তিনি বুঝিয়ে বলেন, ইল্লা যখন গায়রের জায়গায় বসে, তখন তার পরের বিশেষ্য সেই ব্যাকরণিক রূপ নেয় যা গায়র নিজে নিত। অর্থ তাই দাঁড়ায়: আল্লাহ ছাড়া অন্য ইলাহ, তাঁকে বাদ দিয়ে আর কোনো ইলাহ। অনুবাদও এভাবেই করা হয়েছে। বাগাভী ও মুয়াসসারও একই ব্যাখ্যা দেন: গায়র।"
          },
          {
            "en": "Al-Qurtubi supports the usage with a line of old poetry: every brother will be parted from his brother, by your father's life, illa al-farqadan, other than the Farqadan, the one pair the poet sets apart from all the rest. He adds an example Sibawayh recorded: law kana ma'ana rajulun illa Zaydun lahalakna, had there been with us a man other than Zayd, we would have perished. Al-Farra' gives a near synonym, siwa, besides. Read this way, the condition is simply the presence of gods other than Allah in the heavens and the earth, and the consequence is ruin.",
            "bn": "এই ব্যবহারের পক্ষে কুরতুবী পুরোনো এক কবিতার পঙ্‌ক্তি আনেন: তোমার পিতার জীবনের কসম, প্রত্যেক ভাই একদিন তার ভাই থেকে আলাদা হবে, ইল্লাল ফারকাদান, ফারকাদান জুটি ছাড়া। কবি এই একটি জুটিকেই বাকি সবার থেকে আলাদা করে রেখেছেন। সীবাওয়াইহের লিপিবদ্ধ একটি উদাহরণও তিনি দেন: লাও কানা মাআনা রাজুলুন ইল্লা যায়দুন লাহালাকনা, যায়দ ছাড়া অন্য কোনো লোক আমাদের সঙ্গে থাকলে আমরা ধ্বংস হয়ে যেতাম। ফাররা কাছাকাছি একটি শব্দ দেন: সিওয়া, অর্থাৎ ব্যতীত। এভাবে পড়লে শর্তটা সোজা: আসমান ও যমীনে আল্লাহ ছাড়া অন্য ইলাহ থাকা। আর তার ফল: ধ্বংস।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Ruin Would Fall",
          "bn": "ধ্বংস কোথায় নামত"
        },
        "p": [
          {
            "en": "Lafasadata is dual: the two of them, heaven and earth, would have been ruined. The commentators differ on what the ruin would touch. At-Tabari reads it through the inhabitants: the people of the heavens and the earth would have been corrupted. Al-Farra', in al-Qurtubi's report, says the same, that their people would have been ruined. At-Tabari also defines the gods in question with care: gods fit to be worshipped other than Allah, who is the Creator of all things and to whom alone worship and divinity belong.",
            "bn": "লাফাসাদাতা ক্রিয়াটি দ্বিবচন: দুই-ই, আসমান আর যমীন, ধ্বংস হয়ে যেত। ধ্বংস ঠিক কোথায় লাগত, তা নিয়ে তাফসীরকারদের মত ভিন্ন। তাবারী একে পড়েন বাসিন্দাদের দিক থেকে: আসমান ও যমীনের অধিবাসীরা বিপর্যস্ত হত। কুরতুবীর বর্ণনায় ফাররাও একই কথা বলেন, এ দুয়ের বাসিন্দারা ধ্বংস হত। কোন ইলাহের কথা হচ্ছে, তাবারী সেটাও যত্ন করে বলে দেন: আল্লাহ ছাড়া এমন ইলাহ যাদের ইবাদত চলে। অথচ সব কিছুর স্রষ্টা তিনিই, আর ইবাদত ও উলূহিয়্যাত কেবল তাঁরই প্রাপ্য, আর কারও নয়।"
          },
          {
            "en": "Others take the word more physically. Al-Qurtubi reports a view, introduced as it is said, that the two would have fallen to ruin and all in them perished, through the strife of disagreement among partners. Al-Baghawi takes this sense outright, adding that it comes from the mutual hindrance among the gods. As-Sa'di joins both: ruined in themselves, and their creatures with them. Al-Qurtubi also relays an unnamed commentator for whom it is the management, at-tadbir, that would fail, and al-Muyassar says their order would break down. None of the fetched texts argues one of these against the others.",
            "bn": "কেউ কেউ শব্দটিকে আরও বাস্তব অর্থে নেন। কুরতুবী 'বলা হয়' বলে একটি মত আনেন: শরিকদের মতভেদ থেকে যে বিবাদ বাধে, তাতে আসমান-যমীন দুই-ই বিরান হয়ে যেত, ভেতরের সবাই মারা পড়ত। বাগাভী সরাসরি এই অর্থই নেন, আর বলেন এর কারণ ইলাহদের পারস্পরিক বাধাদান। সা'দী দুটোকে মেলান: আসমান-যমীন নিজেরাও ধ্বংস হত, তাদের ভেতরের সৃষ্টিও। কুরতুবী নাম না জানিয়ে আরেকজনের মত আনেন, যাঁর কাছে নষ্ট হত পরিচালনা, আত-তাদবীর। মুয়াসসার বলেন, এ দুয়ের শৃঙ্খলা ভেঙে পড়ত। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এক মতের বিরুদ্ধে আরেক মতকে দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Wills Over One World",
          "bn": "এক জগতে দুই ইচ্ছা"
        },
        "p": [
          {
            "en": "As-Sa'di sets out the reasoning in full and gives it a name, the proof of mutual hindrance, dalil at-tamanu'. He begins from what anyone can see. The upper world and the lower world, as they appear, are in the most complete soundness and order, with no flaw and no defect, no hindering and no opposing. That, he says, shows that their director is one, their Lord is one and their God is one. Were there two directors and two lords or more, the order would fail and its pillars would collapse.",
            "bn": "সা'দী যুক্তিটা পুরো খুলে বলেন, আর এর একটা নামও দেন: দালীলুত তামানু', পারস্পরিক বাধাদানের প্রমাণ। তিনি শুরু করেন এমন জিনিস দিয়ে যা যে কেউ দেখতে পায়। উপরের জগৎ আর নিচের জগৎ, যেমনটা চোখে পড়ে, পরিপূর্ণ সুস্থতা ও শৃঙ্খলায় আছে। কোথাও খুঁত নেই, ত্রুটি নেই, কেউ কাউকে আটকাচ্ছে না, কেউ কারও বিরোধিতা করছে না। তাঁর মতে এটাই দেখায়, এর পরিচালক একজন, রব একজন, ইলাহ একজন। পরিচালক দুজন হলে, রব দুজন বা তার বেশি হলে, শৃঙ্খলা ভেঙে পড়ত, খুঁটিগুলো ধসে যেত।"
          },
          {
            "en": "Then come the steps. The two would hinder and oppose each other. If one willed to bring a thing about and the other willed that it not be, both wills cannot be realised together, for that is impossible. If one will is realised and not the other, that shows the other's incapacity and lack of power. And for the two to agree on one will in every matter, as-Sa'di says, is not possible. What remains is that the Overpowering, whose will alone is done with none to hinder or resist, is Allah, the One, al-Qahhar.",
            "bn": "এরপর ধাপগুলো। দুজন একে অপরকে বাধা দিত, একে অপরের বিরোধিতা করত। একজন কোনো কিছু ঘটাতে চাইলেন, অন্যজন চাইলেন তা না ঘটুক। দুজনের ইচ্ছা একসঙ্গে পূরণ হওয়া অসম্ভব। একজনের ইচ্ছা পূরণ হল, অন্যজনেরটা হল না, তাহলে বোঝা গেল দ্বিতীয়জন অক্ষম, তাঁর ক্ষমতা নেই। আর সা'দী বলেন, সব বিষয়ে দুজনের এক ইচ্ছায় একমত থাকা সম্ভব নয়। তাহলে বাকি থাকে একটাই কথা: যিনি সবার উপর প্রবল, যাঁর ইচ্ছা একাই কার্যকর হয়, কেউ বাধা দিতে বা ঠেকাতে পারে না, তিনি আল্লাহ, এক, আল-কাহহার।"
          },
          {
            "en": "Al-Qurtubi gives a shorter form of the same reasoning from another commentator: had there been two gods, the management would have been ruined, because if one of them willed a thing and the other willed its opposite, one of the two would be incapable. Al-Baghawi states the principle beneath it in a single clause: every matter that issues from two or more does not run on one order.",
            "bn": "একই যুক্তির ছোট একটা রূপ কুরতুবী আনেন আরেকজন তাফসীরকারের কাছ থেকে: ইলাহ দুজন হলে পরিচালনা ভেস্তে যেত। কারণ একজন কোনো কিছু চাইলে আর অন্যজন তার উল্টোটা চাইলে, দুজনের একজনকে অক্ষম হতেই হত। বাগাভী এর তলার নীতিটা এক বাক্যে বলে দেন: যে কাজ দুই বা তার বেশি জনের হাত থেকে আসে, তা এক শৃঙ্খলায় চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "And If They Agreed",
          "bn": "যদি তারা একমত হত"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an calls the verse an argument from common nature, drawn from ordinary experience, and also a logical proof, noting that a great deal of literature explaining it exists in the books of theology, 'ilm al-kalam. Its common-sense form runs like this. If there were two gods, each independent and sovereign, the commands of both would have to prevail in the earth and the sky, which cannot be, since it is inconceivable that they would hold one view on every matter. Where power is shared, differences are inevitable, and differences lead to conflict, chaos and confusion.",
            "bn": "মাআরিফুল কুরআন আয়াতটিকে বলে সাধারণ স্বভাবের যুক্তি, যা মানুষের রোজকার অভিজ্ঞতা থেকে আসে। সেই সঙ্গে এটি একটি যৌক্তিক প্রমাণও। এর ব্যাখ্যায় ইলমুল কালাম, অর্থাৎ আকীদাশাস্ত্রের বইয়ে প্রচুর লেখা আছে বলেও সে জানায়। সাধারণ বুদ্ধির রূপটা এমন। দুজন ইলাহ থাকলে, আর দুজনেই স্বাধীন ও সার্বভৌম হলে, আকাশে আর পৃথিবীতে দুজনের হুকুমই চালু থাকতে হত। সেটা হতে পারে না, কারণ সব বিষয়ে তাঁদের মত এক হবে, এ কল্পনাও করা যায় না। ক্ষমতা ভাগাভাগি হলে মতভেদ আসবেই, আর মতভেদ থেকে আসে সংঘাত, বিশৃঙ্খলা আর গোলমাল।"
          },
          {
            "en": "The obvious reply is that two gods might consult before acting. Ma'arif notes that this suggestion has been discussed and rejected in the books of theology, and gives the reason that matters: if the two had to decide jointly, neither would be sovereign, and a god with divided sovereignty is not God. As-Sa'di shuts the same door from his side when he says their agreeing on one will in all matters is not possible.",
            "bn": "সহজ একটা আপত্তি ওঠে: দুই ইলাহ তো কাজের আগে পরামর্শ করে নিতে পারেন। মাআরিফুল কুরআন জানায়, আকীদাশাস্ত্রের বইয়ে এই প্রস্তাব নিয়ে আলোচনা হয়েছে এবং তা বাতিল হয়েছে। আসল কারণটাও সে বলে দেয়: দুজনকে যদি একসঙ্গে সিদ্ধান্ত নিতে হয়, তবে কেউই সার্বভৌম থাকেন না। আর যার সার্বভৌমত্ব ভাগ করা, সে ইলাহ নয়। সা'দী নিজের দিক থেকে একই দরজা বন্ধ করেন, যখন বলেন সব বিষয়ে দুজনের এক ইচ্ছায় একমত হওয়া সম্ভব নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Lord of the Throne, Far Above",
          "bn": "আরশের রব, সবকিছুর ঊর্ধ্বে"
        },
        "p": [
          {
            "en": "Then the verse turns from proof to praise: fa-subhana llahi rabbi l-'arshi 'amma yasifun. At-Tabari explains the subhan as a declaring of Allah pure, a clearing of Him from the lies these associators fabricate against Him. He cites Qatada, by his chain, on the whole verse: He glorifies Himself, since slander was spoken against Him. Al-Qurtubi adds that Allah declared Himself pure and commanded His servants to declare Him pure of having a partner or a son. The closing clause is praise, and it is also an instruction to the one who recites it.",
            "bn": "এরপর আয়াত প্রমাণ থেকে প্রশংসায় যায়: ফাসুবহানাল্লাহি রাব্বিল আরশি আম্মা ইয়াসিফূন। তাবারী সুবহানের ব্যাখ্যা দেন এভাবে: আল্লাহকে পবিত্র ঘোষণা করা, এই মুশরিকরা তাঁর নামে যে মিথ্যা বানায় তা থেকে তাঁকে মুক্ত বলা। তিনি নিজের সনদে পুরো আয়াত সম্পর্কে কাতাদার কথা আনেন: তাঁর বিরুদ্ধে অপবাদ রটানো হয়েছে, তাই তিনি নিজেই নিজের পবিত্রতা ঘোষণা করছেন। কুরতুবী যোগ করেন, আল্লাহ নিজেকে শরিক বা সন্তান থেকে পবিত্র ঘোষণা করেছেন, আর বান্দাদেরও হুকুম দিয়েছেন তাঁকে পবিত্র ঘোষণা করতে। শেষ বাক্যটা তাই প্রশংসা, আবার যে তিলাওয়াত করে তার জন্য একটা নির্দেশও।"
          },
          {
            "en": "Why the Throne here? As-Sa'di answers from the size of what is named. The Throne is the roof of created things, the widest and the greatest of them, so if He is its Lord, His lordship over everything beneath it follows all the more. On 'amma yasifun, above what they describe, as-Sa'di lists taking a son and a consort, and having a partner in any way at all. Ibn Kathir and al-Baghawi name the son and the partner, and al-Muyassar widens it to falsehood, fabrication and every deficiency.",
            "bn": "এখানে আরশের কথা কেন? সা'দী জবাব দেন যা উল্লেখ করা হয়েছে তার বিশালতা দিয়ে। আরশ সৃষ্টিজগতের ছাদ, সৃষ্টির মধ্যে সবচেয়ে প্রশস্ত, সবচেয়ে বড়। তিনি যদি তার রব হন, তবে তার নিচের সব কিছুর রব তিনি আরও বেশি করেই। আম্মা ইয়াসিফূন, তারা যা আরোপ করে তা থেকে: সা'দী এখানে গুনে বলেন সন্তান ও স্ত্রী গ্রহণের কথা, আর কোনোভাবে কোনো শরিক থাকার কথা। ইবন কাসীর ও বাগাভী নাম নেন সন্তান ও শরিকের। মুয়াসসার পরিধিটা বাড়িয়ে দেন: মিথ্যা, অপবাদ আর সব রকম অপূর্ণতা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Proof Elsewhere",
          "bn": "অন্য আয়াতে একই প্রমাণ"
        },
        "p": [
          {
            "en": "Ibn Kathir reads this verse alongside 23:91: Allah has not taken any son, nor has there ever been with Him any deity; then each deity would have taken what it created, and some would have overcome others. Exalted is Allah above what they describe. As-Sa'di cites the same verse as a place where Allah states the proof of mutual hindrance. The two verses close on the same words, subhana llahi 'amma yasifun, and here the close adds rabbi l-'arsh. The article on 23:91 works through that verse's own two steps, so they are not repeated here.",
            "bn": "ইবন কাসীর এই আয়াতকে ২৩:৯১ আয়াতের পাশে রেখে পড়েন: আল্লাহ কোনো সন্তান গ্রহণ করেননি, তাঁর সঙ্গে কোনো ইলাহও কখনো ছিল না। থাকলে প্রত্যেক ইলাহ নিজের সৃষ্টি নিয়ে আলাদা হয়ে যেত, আর একে অপরের উপর চড়াও হত। তারা যা আরোপ করে, আল্লাহ তা থেকে পবিত্র। সা'দীও এই আয়াতকে এমন জায়গা হিসেবে উল্লেখ করেন যেখানে আল্লাহ পারস্পরিক বাধাদানের প্রমাণ দিয়েছেন। দুটো আয়াত শেষ হয় একই কথায়: সুবহানাল্লাহি আম্মা ইয়াসিফূন। এখানে শেষ অংশে বাড়তি আছে রাব্বিল আরশ। ২৩:৯১ আয়াতের নিজস্ব দুটি ধাপ তার আলাদা লেখায় আলোচিত হয়েছে, তাই এখানে আর বলা হল না।"
          },
          {
            "en": "As-Sa'di adds a third verse, 17:42, and is careful to say it belongs here only on one of its two interpretations: say, if there had been gods with Him as they claim, they would have sought a way to the Owner of the Throne. He does not set out the other interpretation in this comment, and this article does not supply it. What a reader can see directly is that the Throne returns, dhi l-'arsh there and rabbi l-'arsh here. None of the commentaries fetched for this verse attaches a hadith to it, so the article cites none.",
            "bn": "সা'দী তৃতীয় একটি আয়াতও আনেন, ১৭:৪২, তবে সাবধানে বলে দেন যে দুই ব্যাখ্যার একটি অনুযায়ীই কেবল এটি এখানে খাটে: বল, তারা যেমন বলে, তাঁর সঙ্গে যদি আরও ইলাহ থাকত, তবে তারা আরশের অধিপতির দিকে পথ খুঁজত। অন্য ব্যাখ্যাটি তিনি এই আলোচনায় খুলে বলেননি, এই লেখাও তা নিজে থেকে যোগ করছে না। পাঠক নিজেই যা দেখতে পান তা হল, আরশ আবার ফিরে আসে: সেখানে যিল আরশ, এখানে রাব্বিল আরশ। এই আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটি এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এ লেখায়ও কোনো হাদীস উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "None Above Him to Ask",
          "bn": "তাঁকে জিজ্ঞেস করার কেউ নেই"
        },
        "p": [
          {
            "en": "The next verse completes the thought: He is not questioned about what He does, but they will be questioned (21:23). At-Tabari explains that no one asks the Lord of the Throne about how He disposes of His creation, in life and death, honour and abasement, because they are His creatures and His servants, the judgment is His, and there is nothing above Him to say, why did You do this? Everyone in the heavens and the earth, by contrast, will be questioned and called to account. He relays the same sense from Qatada, Ibn Jurayj and ad-Dahhak.",
            "bn": "পরের আয়াত ভাবনাটা পূর্ণ করে: তিনি যা করেন সে ব্যাপারে তাঁকে জিজ্ঞেস করা হবে না, বরং তাদেরকেই জিজ্ঞেস করা হবে (২১:২৩)। তাবারী ব্যাখ্যা করেন, জীবন-মৃত্যু, সম্মান-অপমান দিয়ে আরশের রব তাঁর সৃষ্টিকে যেভাবে পরিচালনা করেন, সে বিষয়ে কেউ তাঁকে প্রশ্ন করে না। কারণ তারা তাঁরই সৃষ্টি, তাঁরই বান্দা, হুকুম তাঁর। তাঁর উপরে এমন কিছু নেই যা বলবে, এটা কেন করলেন? অন্যদিকে আসমান ও যমীনের সবাইকে প্রশ্ন করা হবে, সবার হিসাব নেওয়া হবে। একই অর্থ তিনি কাতাদা, ইবন জুরাইজ ও দাহহাক থেকেও বর্ণনা করেন।"
          },
          {
            "en": "As-Sa'di ties the two verses together with the same vocabulary. No one is able to hinder or oppose Him, by word or by deed, because of His greatness, might and complete power; and no question is directed at Him, because of His perfect wisdom, since His creation has no flaw in it. Al-Qurtubi draws the consequence for false worship: whoever will be questioned tomorrow about his deeds, such as the Messiah (AS) and the angels, is not fit for divinity. Ibn Kathir's abridged commentary sets beside it 15:92 and 15:93: by your Lord, We will surely question them all about what they used to do.",
            "bn": "সা'দী একই শব্দভান্ডার দিয়ে দুই আয়াতকে জুড়ে দেন। তাঁর মহত্ত্ব, পরাক্রম আর পরিপূর্ণ ক্ষমতার কারণে কেউ কথায় বা কাজে তাঁকে বাধা দিতে বা তাঁর বিরোধিতা করতে পারে না। আর তাঁর পরিপূর্ণ প্রজ্ঞার কারণে তাঁর দিকে কোনো প্রশ্ন ওঠে না, কেননা তাঁর সৃষ্টিতে কোনো খুঁত নেই। কুরতুবী এ থেকে মিথ্যা ইবাদতের ব্যাপারে সিদ্ধান্ত টানেন: আগামীকাল যাকে নিজের আমলের জন্য প্রশ্ন করা হবে, যেমন মাসীহ (আঃ) ও ফেরেশতারা, সে ইলাহ হওয়ার যোগ্য নয়। ইবন কাসীরের সংক্ষিপ্ত তাফসীর এর পাশে রাখে ১৫:৯২ ও ১৫:৯৩: তোমার রবের কসম, তারা যা করত সে সম্পর্কে আমি অবশ্যই তাদের সবাইকে জিজ্ঞেস করব।"
          }
        ]
      },
      {
        "h": {
          "en": "Order as a Signpost",
          "bn": "শৃঙ্খলা যে পথ দেখায়"
        },
        "p": [
          {
            "en": "As-Sa'di's starting point can be the reader's too: the world, as it is seen, stands in the most complete soundness and order, without flaw or defect. The verse asks us to treat that order as testimony rather than background. The sun keeps its hour, the seasons turn, the body keeps countless processes in step without being told. It needs only the habit of looking, and then of asking what such seamless agreement says about the will behind it, and whether that will could be more than one.",
            "bn": "সা'দী যেখান থেকে শুরু করেন, পাঠকও সেখান থেকে শুরু করতে পারেন: যে জগৎ চোখে পড়ে, তা পরিপূর্ণ সুস্থতা ও শৃঙ্খলায় দাঁড়িয়ে আছে, খুঁত বা ত্রুটি ছাড়া। আয়াত চায়, আমরা এই শৃঙ্খলাকে শুধু পটভূমি না ভেবে সাক্ষ্য হিসেবে দেখি। সূর্য তার সময় মেনে চলে, ঋতু ঘুরে ঘুরে আসে, শরীরের অগণিত কাজ কাউকে না বলেই তালে তালে চলে। লাগে শুধু তাকিয়ে দেখার অভ্যাস। তারপর প্রশ্ন করা: এত নিখুঁত মিল এর পেছনের ইচ্ছা সম্পর্কে কী বলে, আর সে ইচ্ছা কি একটার বেশি হতে পারে?"
          },
          {
            "en": "There is a practical edge as well. A life divided among several masters, people's approval, wealth, the fear of loss, shows something of the disorder the verse describes: demands that pull against each other, and no single order. Worship of the One is the reverse, one will obeyed and everything else arranged beneath it. The verse closes in tasbih, and reflection can close there too. It answers a belief and not a person; it describes what the text describes and licenses nothing against any living person or community. Its question is put first to the one reading it.",
            "bn": "এর একটা বাস্তব দিকও আছে। মানুষের প্রশংসা, টাকা-পয়সা, হারানোর ভয়, এমন কয়েকজন মনিবের মধ্যে ভাগ হয়ে যাওয়া জীবনে আয়াতে বর্ণিত বিশৃঙ্খলার একটা ছায়া দেখা যায়। চাহিদাগুলো একে অপরের উল্টো দিকে টানে, কোনো একক শৃঙ্খলা থাকে না। এক আল্লাহর ইবাদত ঠিক এর উল্টো: এক ইচ্ছার আনুগত্য, বাকি সব তার নিচে সাজানো। আয়াত শেষ হয় তাসবীহে, ভাবনাও সেখানে শেষ হতে পারে। আয়াতটি একটি বিশ্বাসের জবাব দেয়, কোনো মানুষের নয়। আয়াত যা বর্ণনা করে, কথা ততটুকুই। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। এর প্রশ্নটা সবার আগে তার কাছে, যে এটা পড়ছে।"
          }
        ]
      }
    ]
  },
  "21:24": {
    "sections": [
      {
        "h": {
          "en": "The Question Comes Back",
          "bn": "প্রশ্নটা আবার ফিরে আসে"
        },
        "p": [
          {
            "en": "Am ittakhadhu min dunihi alihatan: or have they taken gods besides Him? The verse opens with words heard only three verses earlier. In 21:21 the question was whether the gods they had taken from the earth could raise the dead. Then came the argument that gods besides Allah would have ruined the heavens and the earth (21:22), and the reminder that He is not questioned about what He does while they will be (21:23). After that pause on His sovereignty the same opening returns, and this time it ends in a command to the Prophet ﷺ: say, bring your proof.",
            "bn": "আমিত্তাখাযূ মিন দূনিহী আলিহাতান: নাকি তারা তাঁকে বাদ দিয়ে অনেক ইলাহ গ্রহণ করেছে? আয়াতের শুরুর কথাগুলো মাত্র তিনটি আয়াত আগেও শোনা গেছে। ২১:২১ আয়াতে প্রশ্ন ছিল, পৃথিবী থেকে নেওয়া যে দেবতাদের তারা গ্রহণ করেছে, তারা কি মৃতকে জীবিত করতে পারে। তারপর এসেছে যুক্তি: আল্লাহ ছাড়া আরও ইলাহ থাকলে আসমান ও যমীন দুটোই ধ্বংস হয়ে যেত (২১:২২)। এরপর মনে করিয়ে দেওয়া হয়েছে, তিনি যা করেন তা নিয়ে তাঁকে জিজ্ঞেস করা হবে না, অথচ তাদের জিজ্ঞেস করা হবে (২১:২৩)। তাঁর সার্বভৌমত্বের কথায় এই বিরতির পর আবার সেই একই সূচনা। এবার তা শেষ হয় নবী ﷺ-এর প্রতি একটি আদেশে: বলুন, তোমাদের প্রমাণ আনো।"
          },
          {
            "en": "As-Sa'di reads the return as a turn back to exposing how ugly the idolaters' state is, and has the Prophet ﷺ answer them in rebuke and reproach. Al-Baghawi calls it a question of denial and rebuke. Al-Qurtubi says the wonder at their taking gods is repeated to press the rebuke harder. The commentators gloss the small particle am differently. Ibn Kathir opens his paraphrase with bal: rather, they have taken gods. Al-Qurtubi takes am in the sense of hal, a plain interrogative, and al-Muyassar's paraphrase also begins with hal. Read either way, the question asks for no information; it exposes.",
            "bn": "সা'দী বলেন, আয়াতটি আবার মুশরিকদের অবস্থা কতটা কদর্য, সেই কথায় ফিরে এসেছে। নবী ﷺ-কে বলা হচ্ছে তিরস্কার ও ভর্ৎসনার সুরে তাদের জবাব দিতে। বাগাভী একে বলেন অস্বীকার আর তিরস্কারের প্রশ্ন। কুরতুবী বলেন, ইলাহ গ্রহণ নিয়ে বিস্ময় এখানে দ্বিতীয়বার আনা হয়েছে তিরস্কারকে আরও কড়া করতে। ছোট্ট অব্যয় 'আম'-এর ব্যাখ্যায় তাঁরা ভিন্ন পথে যান। ইবন কাসীর ব্যাখ্যা শুরু করেন 'বাল' দিয়ে, অর্থাৎ বরং তারা ইলাহ বানিয়ে নিয়েছে। কুরতুবী 'আম'-কে নেন 'হাল' অর্থে, সাধারণ প্রশ্নবোধক হিসেবে। মুয়াসসারের ব্যাখ্যাও শুরু হয় 'হাল' দিয়ে। যেভাবেই পড়া হোক, প্রশ্নটা কিছু জানতে চায় না, মুখোশ খুলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Reason to Scripture",
          "bn": "যুক্তি থেকে কিতাবের দিকে"
        },
        "p": [
          {
            "en": "Why ask the same question twice? Al-Qurtubi's first answer is that the gods are being held to the description already given, of raising up and giving life, and that the idolaters should now bring proof of it. Then he records a second explanation, introduced with 'it is said'. The first challenge, it runs, argued from what reason can test: they raise the dead? Far from it. The second argues from what has been handed down. Bring your proof from that side, then: in which book was this revealed? In the Qur'an, or in the books sent down to the other prophets?",
            "bn": "একই প্রশ্ন দুবার কেন? কুরতুবীর প্রথম জবাব: আগে দেবতাদের যে গুণের কথা এসেছে, অর্থাৎ ওঠানো আর জীবন দেওয়া, সেই গুণেই তাদের ধরা হচ্ছে, আর মুশরিকদের বলা হচ্ছে এর প্রমাণ আনতে। তারপর তিনি 'বলা হয়' বলে দ্বিতীয় একটি ব্যাখ্যা আনেন। প্রথম চ্যালেঞ্জ ছিল বুদ্ধি দিয়ে যাচাই করার মতো বিষয়ে: ওরা মৃতকে জীবিত করে? অসম্ভব! দ্বিতীয়টি বর্ণিত দলিলের দিক থেকে। তাহলে সেই দিক থেকে প্রমাণ আনো: এ কথা কোন কিতাবে নাযিল হয়েছে? কুরআনে, নাকি অন্য নবীদের উপর নাযিল হওয়া কিতাবগুলোতে?"
          },
          {
            "en": "On this reading the two verses make a pair. Reason was asked to look at the idols and find a power to give life; scripture is now asked to show one line that orders the worship of anyone else. Al-Qurtubi spells out the invitation: look and see whether any of these books says that Allah commanded gods to be taken besides Him. The revealed laws, he adds, did not differ on what concerns His oneness; they differed only in commands and prohibitions. That one message runs through every book is the subject of the next verse, 21:25, and is taken up there.",
            "bn": "এই ব্যাখ্যায় দুটি আয়াত মিলে একটি জোড়া। বুদ্ধিকে বলা হয়েছিল মূর্তিগুলোর দিকে তাকিয়ে জীবন দেওয়ার কোনো ক্ষমতা খুঁজে বের করতে। এবার কিতাবকে বলা হচ্ছে এমন একটি লাইন দেখাতে, যেখানে আল্লাহ ছাড়া অন্য কারও ইবাদতের আদেশ আছে। কুরতুবী আমন্ত্রণটা খুলে বলেন: দেখো তো, এই কিতাবগুলোর কোনোটিতে কি আছে যে আল্লাহ তাঁকে ছাড়া অন্য ইলাহ গ্রহণের আদেশ দিয়েছেন? তিনি যোগ করেন, তাওহীদের প্রশ্নে শরীয়তগুলো কখনো আলাদা হয়নি। আলাদা হয়েছে শুধু আদেশ-নিষেধে। প্রতিটি কিতাবে একই বাণী, এ বিষয়টি পরের আয়াত ২১:২৫-এর আলোচ্য, সেখানেই তা এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Proof With No Rival",
          "bn": "যে প্রমাণের কোনো প্রতিপক্ষ নেই"
        },
        "p": [
          {
            "en": "Hatu burhanakum: bring your proof. At-Tabari glosses burhan as hujjah, an argument, and expands the command: bring, if you claim to be in the right in what you say, an argument and evidence for your truthfulness. He cites Qatadah through his own chain: bring your clear evidence for what you say. Ibn Kathir's gloss is the same in fewer words, your evidence for what you claim. None of them reads the demand as a call for eloquence or numbers. What is asked for is something that would show the claim to be true.",
            "bn": "হাতূ বুরহানাকুম: তোমাদের প্রমাণ আনো। তাবারী বুরহানের অর্থ করেন হুজ্জাত, অর্থাৎ দলিল। আদেশটা তিনি খুলে বলেন এভাবে: তোমরা যদি দাবি করো যে নিজেদের কথায় তোমরা সঠিক, তাহলে তোমাদের সত্যতার পক্ষে দলিল-প্রমাণ হাজির করো। নিজের সনদে তিনি কাতাদার কথা আনেন: তোমরা যা বলছ, তার পক্ষে স্পষ্ট সাক্ষ্য আনো। ইবন কাসীর একই কথা বলেন আরও অল্পে: তোমরা যা দাবি করছ, তার দলিল। তাঁদের কেউই দাবিটিকে বাগ্মিতা বা দলের ভারী সংখ্যা দেখানোর আহ্বান হিসেবে পড়েন না। চাওয়া হচ্ছে এমন কিছু, যা দাবিটাকে সত্য বলে দেখাবে।"
          },
          {
            "en": "What would the proof have to show? At-Tabari's paraphrase of the question names it: have they taken, besides Allah, gods that benefit and harm, that create, give life and cause death? Al-Muyassar asks the same, and then completes the Prophet's answer: bring whatever proof you have for what you have taken as gods, for there is nothing in the Qur'an I brought, nor in the earlier books, that supports your view. A claim of godhood, on this reading, is a claim about power, and a claim about power can be tested.",
            "bn": "প্রমাণে কী দেখাতে হতো? তাবারী প্রশ্নটা নিজের ভাষায় বলতে গিয়েই তা জানিয়ে দেন: তারা কি আল্লাহকে বাদ দিয়ে এমন ইলাহ নিয়েছে, যারা উপকার ও ক্ষতি করে, সৃষ্টি করে, জীবন দেয় আর মৃত্যু ঘটায়? মুয়াসসারও একই প্রশ্ন করে, তারপর নবী ﷺ-এর জবাবটা পুরো করে দেয়: যাদের ইলাহ বানিয়েছ, তাদের পক্ষে তোমাদের কাছে যে প্রমাণ আছে তা আনো। কারণ আমি যে কুরআন এনেছি তাতে, কিংবা আগের কিতাবগুলোতে, তোমাদের মতের পক্ষে কোনো দলিল নেই। এই ব্যাখ্যায় ইলাহ হওয়ার দাবি মানে ক্ষমতার দাবি। আর ক্ষমতার দাবি যাচাই করা যায়।"
          },
          {
            "en": "As-Sa'di says plainly that they will never find a way to such proof, because decisive proofs have already established that their claim is void. Then he makes a point about proof itself. A decisive proof, by its nature, has nothing that can stand against it; otherwise it would not be decisive. Whatever objections are raised against it are only doubts, which avail nothing against the truth. So, he concludes, once it was known that the proof had been established against them, it was known that they had none. The challenge can be made in the open because no answer to it exists.",
            "bn": "সা'দী সোজাসুজি বলেন, এমন প্রমাণের পথ তারা কখনো পাবে না, কারণ অকাট্য দলিল আগেই তাদের দাবিকে বাতিল প্রমাণ করেছে। তারপর তিনি প্রমাণ নিয়েই একটা কথা বলেন। অকাট্য দলিলের স্বভাবই এমন যে তার মোকাবিলায় দাঁড়ানোর মতো কিছু থাকে না, থাকলে তা আর অকাট্য হতো না। তার বিরুদ্ধে যত আপত্তিই তোলা হোক, সেগুলো কেবল সংশয়, সত্যের সামনে যার কোনো দাম নেই। তাই তাঁর উপসংহার: যখন জানা গেল তাদের বিরুদ্ধে প্রমাণ দাঁড়িয়ে গেছে, তখনই জানা গেল তাদের পক্ষে কোনো প্রমাণ নেই। চ্যালেঞ্জটা খোলাখুলি দেওয়া যায়, কারণ এর কোনো জবাব নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Book on the Table",
          "bn": "সব কিতাব সামনে খোলা"
        },
        "p": [
          {
            "en": "Hadha dhikru man ma'iya wa-dhikru man qabli: this is the message of those with me and the message of those before me. One family of readings takes dhikr as revealed scripture. Ibn Kathir: those with me means the Qur'an, and those before me means the earlier books, contrary to what you claim; every book sent down to every prophet declares that there is no god but Allah. Al-Baghawi relays the same from Ibn 'Abbas (RA) in the narration of 'Ata': the message of those with me is the Qur'an, and of those before me, the Torah and the Injil.",
            "bn": "হাযা যিকরু মাম মা'ইয়া ওয়া যিকরু মান কাবলী: এটাই আমার সঙ্গে যারা আছে তাদের বাণী, আর আমার আগে যারা ছিল তাদের বাণী। এক দল ব্যাখ্যা যিকর বলতে নাযিল হওয়া কিতাব বোঝে। ইবন কাসীর বলেন, আমার সঙ্গে যারা আছে মানে কুরআন, আর আমার আগে যারা ছিল মানে আগের কিতাবগুলো, তোমাদের দাবির উল্টো। প্রত্যেক নবীর উপর নাযিল হওয়া প্রতিটি কিতাব ঘোষণা করে, আল্লাহ ছাড়া কোনো ইলাহ নেই। বাগাভী আতার বর্ণনায় ইবন আব্বাস (রাঃ) থেকে একই কথা আনেন: আমার সঙ্গে যারা আছে তাদের যিকর হলো কুরআন, আর আগে যারা ছিল তাদের যিকর তাওরাত ও ইঞ্জীল।"
          },
          {
            "en": "Al-Baghawi gives that report's sense as an instruction: go back to the Qur'an, the Torah, the Injil and the other books, and see whether you find in them that Allah took a son, a phrase that looks ahead to the claim answered in 21:26. Al-Qurtubi names the Torah, the Injil and whatever else Allah sent down. As-Sa'di: the books and the laws agree on the truth of what I told you, that shirk is void; this Book holds proofs of reason and report, and the earlier books are all proofs of what I said. Ma'arif al-Qur'an, whose translation follows this reading, adds the Zabur.",
            "bn": "বাগাভী ওই বর্ণনার অর্থ দেন একটি নির্দেশের আকারে: কুরআন, তাওরাত, ইঞ্জীল আর বাকি কিতাবগুলো খুলে দেখো, কোথাও কি পাও যে আল্লাহ সন্তান গ্রহণ করেছেন? এই কথাটি সামনের ২১:২৬ আয়াতের দাবির দিকে ইঙ্গিত করে, যার জবাব সেখানে আসছে। কুরতুবী নাম নেন তাওরাত, ইঞ্জীল আর আল্লাহর নাযিল করা অন্য সব কিতাবের। সা'দী বলেন, শিরক বাতিল, তোমাদের যে কথা আমি বলেছি তার সত্যতায় সব কিতাব আর শরীয়ত একমত। এই কিতাবে আছে বুদ্ধির দলিল আর বর্ণনার দলিল, আর আগের কিতাবগুলোও আমার কথারই প্রমাণ। মাআরিফুল কুরআনের অনুবাদ এই ব্যাখ্যা ধরেই করা, সেখানে যাবূরের নামও যোগ হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "News of Now and Before",
          "bn": "এখনকার আর আগেকার খবর"
        },
        "p": [
          {
            "en": "At-Tabari reads dhikr another way, and says the people of interpretation said much the same. This, the Qur'an I have brought you from Allah, is the news of those with me: the reward from Allah they have for their faith and obedience, and the punishment that awaits disobedience and disbelief. And it is the news of those before me, the nations that went before, and what Allah did with them in this world and will do with them in the Hereafter. On this reading the verse points not to a shelf of books but to what the Qur'an itself reports.",
            "bn": "তাবারী যিকরকে পড়েন অন্যভাবে, আর বলেন, তাফসীরকারেরাও প্রায় এ কথাই বলেছেন। আল্লাহর কাছ থেকে আমি যে কুরআন নিয়ে এসেছি, তাতে আছে আমার সঙ্গে যারা আছে তাদের খবর। ঈমান আর আনুগত্যের জন্য আল্লাহর কাছে তাদের কী পুরস্কার, আর নাফরমানি ও কুফরের জন্য কী শাস্তি অপেক্ষা করছে। আর তাতে আছে আমার আগে যারা ছিল তাদের খবর, বিগত জাতিগুলোর কথা। দুনিয়ায় আল্লাহ তাদের সঙ্গে কী করেছেন, আর আখিরাতে কী করবেন। এই ব্যাখ্যায় আয়াতটি কিতাবের তাকের দিকে ইশারা করে না। ইশারা করে কুরআন নিজে যা জানায় তার দিকে।"
          },
          {
            "en": "He supports it with two early voices. Qatadah: this Qur'an holds the mention of the lawful and the unlawful, and the mention of those before me is the deeds of past nations and what Allah did with them, to where they ended. Ibn Jurayj: the story of those with me, and the story of those before me. Al-Qurtubi's wording of Qatadah's view names the past nations as those saved by faith and those destroyed by shirk. Al-Baghawi gives this reading as his first gloss, widening those with me to everyone who follows the Prophet ﷺ in his religion until the Day of Resurrection.",
            "bn": "এর সমর্থনে তিনি আগের যুগের দুজনের কথা আনেন। কাতাদা বলেন, এই কুরআনে আছে হালাল-হারামের কথা, আর আগে যারা ছিল তাদের যিকর মানে বিগত জাতিগুলোর আমল, আর আল্লাহ তাদের সঙ্গে কী করেছেন, শেষে তারা কোথায় গিয়ে পৌঁছেছে। ইবন জুরাইজ বলেন: আমার সঙ্গে যারা আছে তাদের কাহিনি, আর আমার আগে যারা ছিল তাদের কাহিনি। কুরতুবী কাতাদার মতটি যে ভাষায় আনেন, তাতে বিগত জাতি মানে যারা ঈমানের কারণে বেঁচে গেছে আর যারা শিরকের কারণে ধ্বংস হয়েছে। বাগাভীর প্রথম ব্যাখ্যাও এটাই। তিনি 'আমার সঙ্গে যারা আছে' কথাটিকে প্রসারিত করেন কিয়ামত পর্যন্ত নবী ﷺ-এর দ্বীনের প্রত্যেক অনুসারী পর্যন্ত।"
          },
          {
            "en": "Ma'arif al-Qur'an cites al-Bahr al-Muhit for a related sense, dhikr as description: the Qur'an describes the Shari'ah's rules for the Prophet's own generation, and keeps alive the stories of peoples long gone. Al-Qurtubi adds a further reading, again under 'it is said': the words are a threat, as if to say, do what you will, for soon the covering will be lifted. Scripture, news or warning: the commentators keep all three, and none is ruled out here. Whichever is meant, the verse sets something before its hearers in the same breath as it asks them for proof.",
            "bn": "মাআরিফুল কুরআন আল-বাহরুল মুহীতের বরাতে কাছাকাছি আরেকটি অর্থ আনে: যিকর মানে বিবরণ। কুরআন নবী ﷺ-এর সমকালীন মানুষের জন্য শরীয়তের বিধান বর্ণনা করে, আর বহু আগে চলে যাওয়া জাতিগুলোর কাহিনি জীবিত রাখে। কুরতুবী আবারও 'বলা হয়' বলে আরেকটি ব্যাখ্যা আনেন: কথাগুলো আসলে হুমকি ও সতর্কবাণী। যেন বলা হচ্ছে, যা খুশি করো, শিগগিরই পর্দা সরে যাবে। কিতাব, খবর, নাকি সতর্কবাণী? তাফসীরকারেরা তিনটিই রেখেছেন, এখানে কোনোটিকে বাদ দেওয়া হচ্ছে না। যেটাই উদ্দেশ্য হোক, প্রমাণ চাওয়ার একই নিঃশ্বাসে আয়াত শ্রোতাদের সামনে কিছু একটা রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Tanwin and a Moved Pause",
          "bn": "তানউইন আর সরে যাওয়া থামা"
        },
        "p": [
          {
            "en": "Al-Qurtubi also records two recitations outside the common reading. Abu Hatim reported that Yahya ibn Ya'mar and Talhah ibn Musarrif recited dhikrun min ma'iya, with tanwin on dhikr and a kasrah on the mim, so that min becomes the preposition from rather than the pronoun who; Abu Hatim claimed it had no sound basis. Az-Zajjaj explained it: this is a reminder from what was sent down to me and is with me, and a reminder from before me. Another explanation al-Qurtubi records: I have brought what the prophets before me brought.",
            "bn": "কুরতুবী প্রচলিত পাঠের বাইরে আরও দুটি কিরাআত উল্লেখ করেন। আবু হাতিম বর্ণনা করেন, ইয়াহইয়া ইবন ইয়া'মার আর তালহা ইবন মুসাররিফ পড়েছেন 'যিকরুম মিম মা'ইয়া', যিকরে তানউইন দিয়ে আর মীমে যের দিয়ে। এতে 'মান' (যারা) হয়ে যায় 'মিন' (থেকে)। আবু হাতিমের দাবি, এ পাঠের কোনো সঠিক ভিত্তি নেই। যাজ্জাজ এর ব্যাখ্যা দেন: এটি আমার উপর যা নাযিল হয়েছে ও আমার কাছে যা আছে তা থেকে উপদেশ, আর আমার আগে থেকে আসা উপদেশ। কুরতুবী আরেকটি ব্যাখ্যাও আনেন: আমার আগের নবীরা যা নিয়ে এসেছিলেন, আমিও তা-ই নিয়ে এসেছি।"
          },
          {
            "en": "The second variant touches al-haqq. Ibn Muhaysin and al-Hasan recited al-haqqu, in the nominative, with the sense it is the truth, or this is the truth. Al-Qurtubi notes what follows for the recitation: on that reading the reciter pauses after la ya'lamun, they do not know, and a new sentence begins; on the common reading, with al-haqqa as the object of the verb, no pause is made there. The translation above follows the common reading: most of them do not know the truth, and so they turn away.",
            "bn": "দ্বিতীয় ভিন্ন পাঠটি 'আল-হাক্ক' শব্দে। ইবন মুহাইসিন আর হাসান পড়েছেন 'আল-হাক্কু', পেশ দিয়ে। অর্থ দাঁড়ায়: এটাই সত্য। কুরতুবী তিলাওয়াতের উপর এর প্রভাবও জানান। এই পাঠে 'লা ইয়া'লামূন', অর্থাৎ তারা জানে না, এখানে থামতে হয়, তারপর নতুন বাক্য শুরু হয়। প্রচলিত পাঠে 'আল-হাক্কা' ক্রিয়ার কর্ম, তাই সেখানে থামা হয় না। উপরের অনুবাদ প্রচলিত পাঠ ধরেই করা: তাদের বেশিরভাগ সত্য জানে না, তাই তারা মুখ ফিরিয়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Knowing, Then Turning",
          "bn": "না জানা, তারপর মুখ ফেরানো"
        },
        "p": [
          {
            "en": "Bal aktharuhum la ya'lamuna l-haqqa fa-hum mu'ridun: but most of them do not know the truth, so they are turning away. At-Tabari: most of these idolaters do not know what is right in what they say, nor in what they do and leave undone, so they turn from the truth out of ignorance of it and little understanding. Al-Muyassar: they associated partners only out of ignorance and blind following. Qatadah, in at-Tabari, names what they turn from: the Book of Allah. Al-Qurtubi: from the truth, which is the Qur'an, so they do not ponder the argument for His oneness.",
            "bn": "বাল আকসারুহুম লা ইয়া'লামূনাল হাক্কা ফাহুম মু'রিদূন: বরং তাদের বেশিরভাগ সত্য জানে না, তাই তারা মুখ ফিরিয়ে আছে। তাবারী বলেন, এই মুশরিকদের বেশিরভাগ জানে না কোনটা ঠিক, না তাদের কথায়, না তাদের করা আর ছেড়ে দেওয়া কাজে। তাই অজ্ঞতা আর বোঝার ঘাটতি থেকে তারা সত্য থেকে মুখ ফেরায়। মুয়াসসার বলে, তারা শিরক করেছে কেবল অজ্ঞতা আর অন্ধ অনুকরণ থেকে। তাবারীর বর্ণনায় কাতাদা বলে দেন কী থেকে তারা মুখ ফেরায়: আল্লাহর কিতাব থেকে। কুরতুবীও বলেন, সত্য থেকে, আর সেই সত্য হলো কুরআন। তাই তাওহীদের দলিল নিয়ে তারা ভাবে না।"
          },
          {
            "en": "As-Sa'di runs the cause the other way. They kept to what they held, he says, in imitation of their forefathers, disputing without knowledge or guidance. But their not knowing the truth is not because it is hidden or obscure. It is because they turn away from it; had they turned toward it even slightly, truth would have stood out from falsehood, clear and unmistakable. That, he says, is why the verse ends: so they are turning away. At-Tabari has ignorance produce the turning; as-Sa'di has the turning keep the ignorance in place. Both are in the commentary, and both are named here.",
            "bn": "সা'দী কার্যকারণটা উল্টো দিক থেকে দেখেন। তিনি বলেন, বাপ-দাদার অনুকরণে তারা যেখানে ছিল সেখানেই রয়ে গেছে, জ্ঞান আর হেদায়েত ছাড়াই তর্ক করে গেছে। কিন্তু সত্য না জানার কারণ এই নয় যে সত্য লুকানো বা দুর্বোধ্য। কারণ হলো, তারা সত্য থেকে মুখ ফিরিয়ে আছে। একটুখানিও যদি সেদিকে তাকাত, তবে সত্য আর মিথ্যা স্পষ্টভাবে আলাদা হয়ে চোখে পড়ত। তিনি বলেন, এ জন্যই আয়াত শেষ হয়েছে 'তাই তারা মুখ ফিরিয়ে আছে' দিয়ে। তাবারীর কাছে অজ্ঞতা থেকে জন্ম নেয় মুখ ফেরানো। সা'দীর কাছে মুখ ফেরানোই অজ্ঞতাকে টিকিয়ে রাখে। দুটো মতই তাফসীরে আছে, এখানে দুটোই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Demand Turned Inward",
          "bn": "দাবিটা নিজের দিকে ফেরানো"
        },
        "p": [
          {
            "en": "The commentators name those addressed: at-Tabari's these idolaters, Ibn Kathir's you idolaters, the people who had taken gods besides Allah in the Prophet's own day. The verse describes what the text describes, a debate in words with them, and licenses nothing against any living person or community. Its weapon is a request for evidence, met, if at all, with evidence. None of the fetched commentaries attaches a hadith or an occasion of revelation to this verse, so what it teaches rests on its own words.",
            "bn": "কাদের সম্বোধন করা হচ্ছে, তাফসীরকারেরা তা বলে দেন: তাবারীর ভাষায় এই মুশরিকরা, ইবন কাসীরের ভাষায় হে মুশরিকরা। অর্থাৎ নবী ﷺ-এর নিজের সময়ে যারা আল্লাহকে বাদ দিয়ে ইলাহ বানিয়ে নিয়েছিল। আয়াত যা বর্ণনা করে, তা তাদের সঙ্গে কথার মাধ্যমে এক বিতর্ক। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না। এর হাতিয়ার হলো প্রমাণ চাওয়া, আর জবাব এলে তা প্রমাণ দিয়েই। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস বা নাযিলের প্রেক্ষাপট জুড়ে দেয়নি। তাই এর শিক্ষা দাঁড়িয়ে আছে আয়াতের নিজের কথার উপর।"
          },
          {
            "en": "Those words turn easily toward the reader. Bring your proof is a fair question to put to anything I let rule my fear, my hope or my obedience beside Allah. And as-Sa'di's point cuts close: much of what I do not know about my faith is not hidden from me. The Qur'an is open, the record is set out, and the distance between me and the truth may be no more than the angle of my face. The verse asks for the slightest turning back, and leaves the rest to what I then see.",
            "bn": "এই কথাগুলো সহজেই পাঠকের দিকে ঘুরে যায়। আল্লাহর পাশে যা কিছুকে আমি আমার ভয়, আশা বা আনুগত্যের উপর কর্তৃত্ব করতে দিই, তাদের প্রত্যেককে 'তোমাদের প্রমাণ আনো' প্রশ্নটা করা যায়। সা'দীর কথাটাও খুব কাছে এসে লাগে। দ্বীনের যে কথাগুলো আমি জানি না, তার অনেকটাই আমার কাছ থেকে লুকানো নয়। কুরআন খোলা, দলিল সামনে রাখা। আমার আর সত্যের মাঝখানের দূরত্ব হয়তো শুধু মুখটা কোন দিকে ফেরানো, ততটুকুই। আয়াত চায় একটুখানি ফিরে তাকানো। বাকিটা ছেড়ে দেয় তারপর যা চোখে পড়বে তার উপর।"
          }
        ]
      }
    ]
  },
  "21:25": {
    "sections": [
      {
        "h": {
          "en": "The Answer to Produce Your Proof",
          "bn": "প্রমাণ চাওয়ার জবাব"
        },
        "p": [
          {
            "en": "The verses just before this one throw down a challenge. Or have they taken gods besides Him? Say: Produce your proof (21:24). The idolaters are asked to bring one shred of evidence that anything beside Allah deserves worship, and the demand hangs there unanswered. Then this verse supplies the counter-evidence from the highest record there is, the archive of revelation itself. Not one messenger, God says, was ever sent without this single line coming down with him. The proof the idolaters cannot produce is the proof every prophet already carried.",
            "bn": "এই আয়াতের ঠিক আগের আয়াতগুলো একটা চ্যালেঞ্জ ছুঁড়ে দেয়। তারা কি তাঁকে বাদ দিয়ে অন্য ইলাহ গ্রহণ করেছে? বলো, তোমাদের প্রমাণ হাজির করো (২১:২৪)। মুশরিকদের বলা হচ্ছে, আল্লাহ ছাড়া আর কিছু ইবাদাতের যোগ্য, এর সপক্ষে একটুও দলিল এনে দেখাও। কিন্তু দাবিটা জবাবহীন ঝুলে থাকে। এরপর এই আয়াত সবচেয়ে বড় নথি থেকে উল্টো প্রমাণ হাজির করে, আর সে নথি হলো ওহির ইতিহাস। আল্লাহ বলছেন, কোনো রাসূলকেই এই একটি বাক্য ছাড়া পাঠানো হয়নি। মুশরিকরা যে প্রমাণ আনতে পারে না, প্রতিটি নবী তা আগে থেকেই বয়ে এনেছেন।"
          },
          {
            "en": "Here are the words. And We sent not before you any messenger except We revealed to him that there is no deity except Me, so worship Me. At-Tabari fills in the reach of it, that no messenger was sent to any nation of the nations before you, Muhammad, without this being revealed to him. The sentence is God addressing His last Prophet about all the ones who came first. Behind the long line of names stands one unchanging dispatch, sent down again and again to age after age.",
            "bn": "আয়াতের কথাগুলো এই: আমি তোমার আগে এমন কোনো রাসূল পাঠাইনি, যার প্রতি এ ওহি করিনি যে, আমি ছাড়া কোনো ইলাহ নেই, তাই তোমরা আমারই ইবাদাত করো। তাবারী এর ব্যাপ্তিটা ধরিয়ে দেন: হে মুহাম্মদ ﷺ, তোমার আগের জাতিগুলোর যে জাতির কাছেই কোনো রাসূল পাঠানো হয়েছে, তাঁর কাছে এ কথা ওহি করা হয়েছে। বাক্যটা আল্লাহর; তিনি তাঁর শেষ নবীকে আগের সব নবীর কথা বলছেন। নামের সেই লম্বা সারির পেছনে দাঁড়িয়ে আছে একটাই অপরিবর্তিত বার্তা, যা যুগের পর যুগ বারবার নাজিল হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sentence, Every Revelation",
          "bn": "প্রতিটি ওহিতে এক বাক্য"
        },
        "p": [
          {
            "en": "As-Sa'di draws out what sits at the center. The cream of every messenger's mission, he says, and its very root, together with their revealed books, is the command to worship Allah alone with no partner, to make plain that He is the true God who is worthy of worship, and that the worship of anything besides Him is void. Strip a prophet's task of its local detail and this is what remains. It is not a theme the messengers happened to share; it is the trunk from which every branch of their teaching grew.",
            "bn": "সব কিছুর কেন্দ্রে কী আছে, সা'দী তা খুলে দেখান। তিনি বলেন, প্রত্যেক রাসূলের দাওয়াত আর তাঁদের ওপর নাজিল হওয়া কিতাবের সার ও মূল একটাই: শরিকহীন এক আল্লাহর ইবাদাত করার নির্দেশ। সঙ্গে এ কথা স্পষ্ট করে দেওয়া যে তিনিই সত্য ইলাহ, একমাত্র তিনিই ইবাদাতের যোগ্য, আর তিনি ছাড়া অন্য কিছুর ইবাদাত বাতিল। কোনো নবীর দায়িত্ব থেকে স্থানীয় খুঁটিনাটি সরিয়ে দিন, পড়ে থাকবে এটাই। এটা এমন কোনো বিষয় নয় যা নবীদের মধ্যে ঘটনাক্রমে মিলে গেছে; এটা সেই কাণ্ড, যা থেকে তাঁদের শিক্ষার প্রতিটি ডালপালা গজিয়েছে।"
          },
          {
            "en": "Ibn Kathir reads the verse the same way and gathers the Qur'an's own echoes of it. Every prophet Allah sent, he writes, called people to the worship of Allah alone, with no partner or associate. He points to the parallel in Sūrah an-Naḥl, that in every nation We raised a messenger: worship Allah and shun false gods (16:36). The claim is not made once and left; the Qur'an lays it down in surah after surah, as if to leave no room to imagine that any true prophet ever taught otherwise.",
            "bn": "ইবন কাসীরও আয়াতটা একইভাবে পড়েন, আর কুরআনের ভেতরেই এর প্রতিধ্বনিগুলো জড়ো করেন। তিনি লেখেন, আল্লাহ যত নবী পাঠিয়েছেন প্রত্যেকে মানুষকে ডেকেছেন এক আল্লাহর ইবাদাতের দিকে, যাঁর কোনো শরিক নেই। তিনি সূরা নাহলের সমান্তরাল আয়াতটির দিকে ইশারা করেন: আমি প্রত্যেক জাতিতেই একজন রাসূল পাঠিয়েছি এই বার্তা দিয়ে যে, আল্লাহর ইবাদাত করো আর তাগুতকে বর্জন করো (১৬:৩৬)। কথাটা একবার বলে ছেড়ে দেওয়া হয়নি, কুরআন সূরার পর সূরায় তা রাখে, যেন এ ভাবারও জায়গা না থাকে যে কোনো সত্য নবী কখনো এর উল্টো শিখিয়েছেন।"
          },
          {
            "en": "Al-Muyassar keeps the sense at its plainest: there is no one worshipped in truth except Allah, so devote worship to Him alone. Notice the two halves of the revealed line. First a fact about reality, that only One is real as an object of worship; then a command that follows straight from it, so worship Me. Belief and action are welded together in a single breath. To grasp the first while ignoring the second is to have heard only half of what every messenger was ever sent to say.",
            "bn": "মুয়াসসার অর্থটা সবচেয়ে সহজ করে বলে: সত্যিকার অর্থে ইবাদাত পাওয়ার যোগ্য আল্লাহ ছাড়া কেউ নেই, তাই ইবাদাত কেবল তাঁর জন্যই খাঁটি করো। ওহির এই বাক্যের দুটো অংশ খেয়াল করুন। প্রথমে বাস্তবতা সম্পর্কে একটা সত্য: ইবাদাতের সত্যিকার যোগ্য কেবল একজন। তারপর সেখান থেকেই সরাসরি আসা নির্দেশ: তাই আমারই ইবাদাত করো। বিশ্বাস আর আমল এক নিঃশ্বাসে জোড়া লাগানো। প্রথমটা বুঝে দ্বিতীয়টা উপেক্ষা করলে, প্রত্যেক রাসূল যা বলতে এসেছিলেন তার অর্ধেকটাই কেবল শোনা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "What Worship Me Adds",
          "bn": "‘আমারই ইবাদাত করো’ কী যোগ করে"
        },
        "p": [
          {
            "en": "The command faʿbudūn, so worship Me, carries more than it seems. At-Tabari unpacks it as make your worship purely for Me, and single out divinity for Me alone. Al-Baghawi glosses the same word even more tightly: faʿbudūn here means declare My oneness. So the closing command is not a general call to be religious. It fences worship off for one Owner and forbids it to everyone else. A person may bow, fast and give, and still fail this verse, if any part of that devotion is quietly addressed somewhere else.",
            "bn": "ফা'বুদূন, তাই আমারই ইবাদাত করো: এই নির্দেশের ভেতরে যতটা মনে হয় তার চেয়ে বেশি আছে। তাবারী একে খুলে বলেন: তোমাদের ইবাদাত কেবল আমার জন্য খাঁটি করো, আর ইলাহ হওয়ার অধিকার কেবল আমার জন্য নির্দিষ্ট রাখো। বাগাভী একই শব্দের আরও আঁটসাঁট অর্থ করেন: এখানে ফা'বুদূন মানে আমার একত্ব ঘোষণা করো। তাই শেষের নির্দেশটা শুধু ধার্মিক হওয়ার সাধারণ ডাক নয়। এটা ইবাদাতকে এক মালিকের জন্য ঘিরে রাখে, আর বাকি সবার জন্য নিষিদ্ধ করে। কেউ রুকু করে, রোজা রাখে, দান করে, তবু এ আয়াতের মানদণ্ডে ব্যর্থ হতে পারে, যদি তার ইবাদাতের কোনো অংশ চুপিচুপি অন্য কারো দিকে যায়।"
          },
          {
            "en": "There is a fine point in how the verb is recited. Al-Qurtubi notes that Ḥafṣ, Ḥamza and al-Kisāʾī read nūḥī, We reveal, with the same divine We that opened the verse in We sent, while the other readers have the passive it is revealed. Al-Baghawi records the same two readings. The favored reading keeps one hand on the whole act: the same God who sends the messenger is the God who hands him his words. The sending and the message are not two events but one, and its content never varies.",
            "bn": "ক্রিয়াটা কীভাবে পড়া হয়, তাতেও একটা সূক্ষ্ম কথা আছে। কুরতুবী জানান, হাফস, হামযা ও কিসাঈ পড়েন নূহী, অর্থাৎ আমি ওহি করি। আয়াতের শুরুতে আমি পাঠিয়েছি কথায় যে মহিমাময় আমি এসেছে, এখানেও সেই একই আমি। বাকি কারীরা পড়েন কর্মবাচ্যে: ওহি করা হয়। বাগাভীও এই দুই কিরাআত উল্লেখ করেন। প্রাধান্য পাওয়া কিরাআতে গোটা কাজটা এক হাতেই থাকে: যে আল্লাহ রাসূল পাঠান, তিনিই তাঁর মুখে কথা তুলে দেন। পাঠানো আর বার্তা দুটো আলাদা ঘটনা নয়, একটাই; আর সেই বার্তার বিষয় কখনো বদলায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Creed, Many Laws",
          "bn": "এক আকীদা, বহু শরীয়ত"
        },
        "p": [
          {
            "en": "At-Tabari brings a saying of Qatāda that opens the verse wide. The messengers, Qatāda said, were all sent with sincerity and with declaring God one; no deed is accepted from a person until he says it and affirms it. Then he adds the part that unlocks so much of scripture: the laws differ. In the Torah is a law, in the Gospel a law, in the Qur'an a law, each with its own lawful and forbidden. But all of this rests on sincerity to Allah and on His oneness. The creed is one; the code around it moves.",
            "bn": "তাবারী কাতাদার একটা উক্তি আনেন যা আয়াতটাকে অনেক চওড়া করে খুলে দেয়। কাতাদা বলেন, সব রাসূলকেই পাঠানো হয়েছিল ইখলাস আর তাওহিদ দিয়ে; কারও কোনো আমল কবুল হয় না যতক্ষণ না সে তা মুখে বলে ও মেনে নেয়। এরপর তিনি সেই অংশটা যোগ করেন যা বহু কিছু খুলে দেয়: শরীয়ত ভিন্ন ভিন্ন। তাওরাতে এক শরীয়ত, ইঞ্জিলে এক শরীয়ত, কুরআনে এক শরীয়ত, প্রত্যেকটির নিজস্ব হালাল ও হারাম। কিন্তু এ সবই দাঁড়িয়ে আছে আল্লাহর জন্য ইখলাস আর তাঁর তাওহিদের উপর। আকীদা এক, তার চারপাশের বিধান বদলায়।"
          },
          {
            "en": "Al-Qurtubi carries the same words from Qatāda: no prophet was ever sent except with declaring God one, and the laws in the Torah, the Gospel and the Qur'an differ, all of them resting on sincerity and oneness. When two commentators, working from separate chains, land on the very same distinction, it stops being a clever reading and becomes the settled sense of the verse. What God guards across all of time is the creed. The particular rites and rulings He may lighten or change from one people to the next.",
            "bn": "কুরতুবীও কাতাদার একই কথা উদ্ধৃত করেন: তাওহিদ ছাড়া কোনো নবীকেই পাঠানো হয়নি; তাওরাত, ইঞ্জিল ও কুরআনের শরীয়ত আলাদা, তবে সবই ইখলাস আর তাওহিদের ওপর দাঁড়িয়ে। দুজন মুফাসসির আলাদা সনদ ধরে এগিয়ে যখন হুবহু একই পার্থক্যে পৌঁছান, তখন সেটা আর কারো চতুর ব্যাখ্যা থাকে না, হয়ে যায় আয়াতের প্রতিষ্ঠিত অর্থ। সব যুগে আল্লাহ যা আগলে রাখেন, তা হলো আকীদা। নির্দিষ্ট রীতি আর বিধান তিনি এক জাতি থেকে আরেক জাতিতে হালকা করতে বা বদলে দিতে পারেন।"
          },
          {
            "en": "This one distinction settles a great deal. It means the differences between the earlier communities in their sacred law were never a sign that God kept changing His mind about the truth. He did not. The truth about who is worshipped held perfectly still while the forms of obedience were fitted to each age. It also means a believer today can hold the creed with total rigidity and still meet lawful differences over practice with an open hand. The two are simply not the same kind of thing, and confusing them is a common mistake.",
            "bn": "এই একটা পার্থক্য অনেক কিছু মীমাংসা করে দেয়। এর মানে, আগের সম্প্রদায়গুলোর শরীয়তে যে পার্থক্য ছিল, তা কখনো এ প্রমাণ ছিল না যে আল্লাহ সত্য নিয়ে বারবার মত বদলাচ্ছিলেন। তিনি বদলাননি। কে ইবাদাতের যোগ্য, সে সত্য পুরোপুরি স্থির ছিল, শুধু আনুগত্যের রূপগুলো প্রতিটি যুগের সঙ্গে মানিয়ে সাজানো হয়েছিল। এর মানে আরও, আজকের একজন মুমিন আকীদা পুরো কঠোরভাবে ধরে রেখেও আমলের বৈধ মতভেদকে খোলা মনে মেনে নিতে পারে। দুটো তো আসলে একই জাতের জিনিস নয়, আর এই দুইকে গুলিয়ে ফেলা একটা চেনা ভুল।"
          }
        ]
      },
      {
        "h": {
          "en": "Reason and Report Agree",
          "bn": "বুদ্ধি ও বর্ণনা একমত"
        },
        "p": [
          {
            "en": "Al-Qurtubi frames the case for one God as resting on two kinds of evidence. The proofs of reason, he says, bear witness that He has no partner, and the transmitted report from all of the prophets is there on record as well; a proof, he concludes, is either rational or transmitted. On this verse both point the same way. The mind, thinking honestly about a single ordered world, is drawn toward a single Lord. And the entire line of messengers, questioned across the centuries, returns one answer. Nothing in either channel dissents.",
            "bn": "কুরতুবী এক আল্লাহর পক্ষের যুক্তিকে দুই ধরনের প্রমাণের ওপর দাঁড় করান। তিনি বলেন, বুদ্ধির দলিল সাক্ষ্য দেয় যে তাঁর কোনো শরিক নেই, আর সব নবীর কাছ থেকে আসা বর্ণনাও সংরক্ষিত আছে; দলিল হয় বুদ্ধির, নয়তো বর্ণনার। এ আয়াতে দুটোই একই দিকে ইশারা করে। একটা সুশৃঙ্খল জগৎ নিয়ে মন যখন সৎভাবে ভাবে, তখন এক রবের দিকেই তার টান পড়ে। আর যুগে যুগে রাসূলদের গোটা সারিকে জিজ্ঞেস করলে একটাই জবাব ফিরে আসে। কোনো পথেই ভিন্নমতের কোনো সুর নেই।"
          },
          {
            "en": "Ibn Kathir adds a third witness that sits inside the person. The natural disposition of man, the fiṭrah, testifies to this too, he says, while the idolaters have no proof at all; their argument collapses before their Lord. So the challenge of the previous verse, produce your proof, was never a fair fight. Reason leans one way, the prophets speak with one voice, and something planted in the human heart already knows. The one who worships many gods is, in the end, arguing against his own evidence.",
            "bn": "ইবন কাসীর তৃতীয় একটা সাক্ষী যোগ করেন, যে মানুষের ভেতরেই বসে আছে। তিনি বলেন, মানুষের স্বভাব, ফিতরাত, এরও সাক্ষ্য দেয়, আর মুশরিকদের কাছে কোনো প্রমাণই নেই; তাদের রবের কাছে তাদের যুক্তি ভেঙে পড়ে। তাই আগের আয়াতের চ্যালেঞ্জ, তোমাদের প্রমাণ হাজির করো, কখনো সমানে সমানে লড়াই ছিল না। বুদ্ধি এক দিকে ঝোঁকে, নবীরা এক সুরে কথা বলেন, আর মানুষের অন্তরে বসানো কিছু একটা আগে থেকেই জানে। যে বহু ইলাহের ইবাদাত করে, সে শেষ বিচারে নিজের প্রমাণের বিরুদ্ধেই তর্ক করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Older Books Kept",
          "bn": "পুরনো কিতাব যা ধরে রেখেছে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, commenting on the verse just before, takes the message of those with me and the message of those before me to mean the Qur'an together with the earlier books, the Torah, the Gospel and the Psalms. Its point bears directly on our verse: none of these scriptures, old or new, contains anything to suggest the worship of anyone but Allah. The revelations are many and spread across ages, but on this one matter they do not disagree by a hair.",
            "bn": "মাআরিফুল কুরআন ঠিক আগের আয়াতের ব্যাখ্যায় বলে, আমার সঙ্গে যারা আছে তাদের বার্তা মানে কুরআন, আর আমার আগে যারা ছিল তাদের বার্তা মানে আগের কিতাবগুলো: তাওরাত, ইঞ্জিল ও যাবূর। এ কথা সরাসরি আমাদের আয়াতের সঙ্গে মেলে। এসব কিতাবের কোনোটিতেই, পুরনো হোক বা নতুন, আল্লাহ ছাড়া অন্য কারো ইবাদাতের ইঙ্গিতটুকুও নেই। ওহি অনেক, যুগে যুগে ছড়ানো, কিন্তু এই এক বিষয়ে তাদের মধ্যে চুল পরিমাণও অমিল নেই।"
          },
          {
            "en": "Ma'arif then presses a striking observation. Even though the texts of the Torah and the Gospel have been altered over time, it says, not even in their altered state do they suggest that Allah has partners who share His authority. Whatever human hands have done to the wording, the bare claim of one Sovereign has proved almost impossible to erase. This is what our verse asserts from the other direction: the message went out pure to every prophet, and its central line has survived every attempt, deliberate or careless, to blur it.",
            "bn": "এরপর মাআরিফ একটা চমকে দেওয়ার মতো কথা বলে। তাওরাত ও ইঞ্জিলের পাঠ কালক্রমে বদলে গেছে, তবু বদলে যাওয়া রূপেও এ কিতাবগুলো এমন ইঙ্গিত দেয় না যে আল্লাহর কোনো শরিক আছে, যে তাঁর কর্তৃত্বে ভাগ বসায়। মানুষের হাত শব্দগুলো নিয়ে যা-ই করুক, এক সার্বভৌমের মূল দাবিটা মুছে ফেলা প্রায় অসম্ভব থেকে গেছে। আমাদের আয়াত উল্টো দিক থেকে এটাই বলে: বার্তাটা প্রত্যেক নবীর কাছে খাঁটি অবস্থায় পৌঁছেছিল, আর জেনে হোক বা অবহেলায়, একে ঝাপসা করার সব চেষ্টা পেরিয়ে এর মূল বাক্যটা টিকে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Prophets Are Brothers",
          "bn": "নবীরা পরস্পর ভাই"
        },
        "p": [
          {
            "en": "A hadith of the Prophet ﷺ says in an image what the verse says in a statement. Abu Hurayra (RA) reported that God's Messenger ﷺ said: I am the nearest of all people to Jesus, the son of Mary, in this world and the Hereafter. The prophets are paternal brothers; their mothers are different, but their religion is one. It is recorded in Ṣaḥīḥ al-Bukhārī, so its soundness is beyond question. Paternal brothers, in the Arabic, are those who share one father and differ only in their mothers.",
            "bn": "নবী ﷺ-এর একটা হাদিস ছবির ভাষায় সেটাই বলে যা আয়াত বলে বিবৃতির ভাষায়। আবু হুরায়রা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: দুনিয়া ও আখিরাতে মারইয়ামের পুত্র ঈসার সবচেয়ে কাছের মানুষ আমি। নবীরা বৈমাত্রেয় ভাই; তাঁদের মায়েরা ভিন্ন, কিন্তু তাঁদের দ্বীন এক। এটি সহীহ বুখারীতে বর্ণিত, তাই এর সহীহ হওয়া নিয়ে কোনো সংশয় নেই। আরবিতে বৈমাত্রেয় ভাই মানে যাদের বাবা এক, কেবল মা আলাদা।"
          },
          {
            "en": "Read beside Qatāda's distinction, the image explains itself. The single father is the one religion every prophet was sent with, the worship of God alone. The differing mothers are the differing sacred laws, the rites and rulings that changed from Moses (AS) to Jesus (AS) to Muhammad ﷺ. Brothers of one father are still one family, however their households differ. So the messengers are not the founders of rival faiths competing for followers. They are one brotherhood carrying one creed down the generations, each handing it on whole to the next.",
            "bn": "কাতাদার সেই পার্থক্যের পাশে রাখলে ছবিটার অর্থ নিজেই খুলে যায়। এক বাবা হলো সেই এক দ্বীন, যা দিয়ে প্রত্যেক নবীকে পাঠানো হয়েছিল: কেবল আল্লাহর ইবাদাত। আলাদা আলাদা মা হলো আলাদা শরীয়ত, সেই রীতি ও বিধান যা মূসা (আঃ) থেকে ঈসা (আঃ) হয়ে মুহাম্মদ ﷺ পর্যন্ত বদলেছে। এক বাবার ছেলেরা যত আলাদা ঘরেই থাকুক, তারা এক পরিবার। তাই রাসূলরা প্রতিদ্বন্দ্বী ধর্মের প্রতিষ্ঠাতা নন, যাঁরা অনুসারী নিয়ে কাড়াকাড়ি করেন। তাঁরা এক ভ্রাতৃত্ব। প্রজন্মের পর প্রজন্ম ধরে একই আকীদা বয়ে এনেছেন, আর প্রত্যেকে তা অটুট অবস্থায় পরের জনের হাতে তুলে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Call, One Answer",
          "bn": "এক ডাক, এক জবাব"
        },
        "p": [
          {
            "en": "Set the pieces side by side and one picture forms. The essence of every message was the same (as-Sa'di); the creed held while the laws moved (Qatāda); reason, transmission and the fiṭrah all point one way (al-Qurtubi and Ibn Kathir); even tampered scriptures kept the claim (Ma'arif); and the prophets themselves are named one brotherhood of one religion. The call that reaches you is not a new opinion asking for a hearing. It is the oldest, most tested, most unanimous message ever put before a human being.",
            "bn": "টুকরোগুলো পাশাপাশি রাখুন, একটা পুরো ছবি দাঁড়িয়ে যায়। প্রত্যেক বার্তার সার একই ছিল (সা'দী); আকীদা স্থির থেকেছে, শরীয়ত বদলেছে (কাতাদা); বুদ্ধি, বর্ণনা আর ফিতরাত সবাই একই দিক দেখায় (কুরতুবী ও ইবন কাসীর); বিকৃত কিতাবগুলোও দাবিটা ধরে রেখেছে (মাআরিফ); আর নবীদের নিজেদেরই বলা হয়েছে এক দ্বীনের এক ভ্রাতৃত্ব। আপনার কাছে যে ডাক এসেছে, তা শোনার জন্য আবদার জানানো কোনো নতুন মত নয়। মানুষের সামনে রাখা বার্তাগুলোর মধ্যে এটাই সবচেয়ে পুরনো, সবচেয়ে বেশি পরীক্ষিত, সবচেয়ে সর্বসম্মত।"
          },
          {
            "en": "Which leaves only one open question, and it is not about the message. Every prophet did his part; the line came down whole, guarded across every century. The single thing still undecided is the response, and the verse ends by placing it in your hands: so worship Me. Not so admire Me, or so acknowledge that I exist. The One who never changed His call is waiting to see whether you will change your life around it. After all the messengers, the last word is yours.",
            "bn": "তাহলে খোলা থাকে কেবল একটা প্রশ্ন, আর সেটা বার্তা নিয়ে নয়। প্রত্যেক নবী নিজের দায়িত্ব পালন করেছেন; বাক্যটা অটুট অবস্থায় নেমে এসেছে, প্রতিটি শতাব্দী জুড়ে সুরক্ষিত থেকে। এখনো যা ঠিক হয়নি তা হলো সাড়া, আর আয়াতের শেষ কথাটা সেটা আপনার হাতে তুলে দেয়: তাই আমারই ইবাদাত করো। বলা হয়নি, আমাকে মুগ্ধ হয়ে দেখো; বলা হয়নি, শুধু মেনে নাও যে আমি আছি। যিনি তাঁর ডাক কখনো বদলাননি, তিনি দেখছেন আপনি সেই ডাক ঘিরে নিজের জীবন বদলান কি না। এত রাসূলের পরে শেষ কথাটা আপনার।"
          }
        ]
      }
    ]
  },
  "21:28": {
    "sections": [
      {
        "h": {
          "en": "Who the Pronoun Points To",
          "bn": "আয়াতের ‘তারা’ কারা"
        },
        "p": [
          {
            "en": "Ya'lamu ma bayna aydihim wa ma khalfahum: He knows what is before them and what is behind them. The verse continues a reply that began two verses earlier. In 21:26 the idolaters say that the Most Merciful has taken offspring, and the answer comes at once: rather, they are honoured servants. Ibn Kathir explains that some of the Arabs believed the angels were the daughters of Allah, and Ma'arif al-Qur'an, commenting on 21:27, names the pagans of Makkah as the ones who made that claim.",
            "bn": "ইয়া'লামু মা বাইনা আইদীহিম ওয়ামা খালফাহুম: তাদের সামনে যা আছে আর পেছনে যা আছে, তিনি জানেন। আয়াতটি এমন এক জবাবের অংশ, যার শুরু দুই আয়াত আগে। ২১:২৬ আয়াতে মুশরিকরা বলে, দয়াময় সন্তান গ্রহণ করেছেন। সঙ্গে সঙ্গে জবাব আসে: না, তারা সম্মানিত বান্দা। ইবন কাসীর ব্যাখ্যা করেন, আরবদের কিছু লোক বিশ্বাস করত ফেরেশতারা আল্লাহর কন্যা। মাআরিফুল কুরআন ২১:২৭ আয়াতের আলোচনায় জানায়, দাবিটা ছিল মক্কার মুশরিকদের।"
          },
          {
            "en": "So the pronoun throughout is the angels, and the commentators say so outright. At-Tabari opens his gloss with the words 'what is before His angels'. The Muyassar speaks of the deeds of the angels, and al-Qurtubi, reaching the clause about fear, adds 'that is, the angels'. The verse then makes three statements about these servants: what Allah knows of them, what they may do on behalf of others, and what they feel before Him. Each statement takes something away from the claim that they are His children or His partners.",
            "bn": "তাই পুরো আয়াতে ‘তারা’ মানে ফেরেশতারা, আর তাফসীরকারেরা তা খোলাখুলিই বলেন। তাবারী তাঁর ব্যাখ্যা শুরুই করেন ‘তাঁর ফেরেশতাদের সামনে যা আছে’ বলে। মুয়াসসার কথা বলে ফেরেশতাদের আমল নিয়ে, আর কুরতুবী ভয়ের অংশে এসে যোগ করেন: অর্থাৎ ফেরেশতারা। এরপর আয়াত এই বান্দাদের সম্পর্কে তিনটি কথা বলে। আল্লাহ তাদের কী জানেন, অন্যের পক্ষে তারা কী করতে পারে, আর তাঁর সামনে তাদের মনের অবস্থা কেমন। প্রতিটি কথাই তাঁর সন্তান বা শরীক হওয়ার দাবি থেকে কিছু না কিছু কেড়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ahead of Them, Behind Them",
          "bn": "সামনের আর পেছনের হিসাব"
        },
        "p": [
          {
            "en": "What lies before them and what lies behind them is read in more than one way. At-Tabari takes 'before them' as what they have not yet reached, and whatever they will be saying and doing in it, and 'behind them' as what has passed before today, the ages and eras they have left behind and what they did in them. All of it, he says, is counted for them and against them, and none of it is hidden from Him. The Muyassar says much the same: no deed of the angels, earlier or later, escapes His knowledge and His reckoning.",
            "bn": "সামনে আর পেছনে যা আছে, এর ব্যাখ্যা একাধিক। তাবারীর মতে ‘সামনে’ মানে যে সময়ে তারা এখনো পৌঁছায়নি, আর সেখানে তারা যা বলবে ও করবে। ‘পেছনে’ মানে আজকের আগে যা পেরিয়ে গেছে: যে যুগ আর কাল তারা পেছনে ফেলে এসেছে, আর সেখানে যা করেছে। তিনি বলেন, এর সবই তাদের পক্ষে ও বিপক্ষে গুনে রাখা আছে, কোনো কিছুই তাঁর কাছে গোপন নয়। মুয়াসসারও প্রায় একই কথা বলে: ফেরেশতাদের আগের বা পরের কোনো আমল আল্লাহর জ্ঞান আর হিসাবের বাইরে নয়।"
          },
          {
            "en": "Others draw the line differently. At-Tabari also relays from Ibn 'Abbas, through the chain of al-'Awfi, that it means what they sent ahead and what they let slip of their deeds, a reading about their record rather than their timeline. Al-Baghawi gives 'what they have done and what they will do', then adds, under the words 'it is said', a wider reading: what was before their creation and what will be after it. As-Sa'di keeps it general, as their past and their future affairs.",
            "bn": "অন্যরা রেখাটা টানেন অন্যভাবে। তাবারী আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যাও আনেন: তারা যে আমল আগে পাঠিয়েছে আর যা হেলায় হারিয়েছে। এ ব্যাখ্যা সময়ের হিসাব নয়, আমলনামার হিসাব। বাগাভী বলেন, তারা যা করেছে আর যা করবে। তারপর ‘বলা হয়’ কথাটি জুড়ে আরও বিস্তৃত এক অর্থ আনেন: তাদের সৃষ্টির আগে যা ছিল আর সৃষ্টির পরে যা হবে। সা'দী কথাটা সাধারণ রাখেন: তাদের অতীত ও ভবিষ্যতের সব ব্যাপার।"
          },
          {
            "en": "The readings measure different things, time in some and deeds in another, but they arrive at the same place. As-Sa'di states it: His knowledge has encompassed them, so there is no going out of His knowledge for them, just as there is no going out of His command and His governance. That is the answer to the claim. Whatever the angels are, they are known to Him completely, before and after, and a being so wholly known and so wholly governed is a servant, not a partner of the One it serves.",
            "bn": "ব্যাখ্যাগুলো মাপে ভিন্ন ভিন্ন জিনিস, কোনোটা সময়, কোনোটা আমল। কিন্তু সবাই পৌঁছায় একই জায়গায়। সা'দী কথাটা বলেন এভাবে: আল্লাহর জ্ঞান তাদের ঘিরে রেখেছে। তাঁর আদেশ আর পরিচালনার বাইরে যেমন তাদের যাওয়ার পথ নেই, তেমনি তাঁর জ্ঞানের বাইরেও নেই। মুশরিকদের দাবির জবাব এখানেই। ফেরেশতারা যা-ই হোক, আগের-পরের সবকিছুসহ তারা তাঁর কাছে পুরোপুরি জানা। যে এভাবে পুরোপুরি জানা আর পুরোপুরি পরিচালিত, সে বান্দা। যাঁর ইবাদত সে করে, তাঁর অংশীদার সে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge Before Any Plea",
          "bn": "সুপারিশের আগে জ্ঞান"
        },
        "p": [
          {
            "en": "The order of the clauses is worth noticing: knowledge comes first and intercession second, and the same pairing stands in the Throne Verse. In 2:255 the question 'Who is it that can intercede with Him except by His permission?' is followed directly by 'He knows what is before them and what will be after them'. Ibn Kathir sets the clause on intercession in our verse beside that verse and beside 34:23, where intercession does not benefit with Him except for the person He permits, and he adds that many verses carry the same meaning.",
            "bn": "আয়াতের অংশগুলোর ক্রমও লক্ষ করার মতো। আগে জ্ঞান, পরে সুপারিশ। আয়াতুল কুরসীতেও এই জুটি একসঙ্গে আছে। ২:২৫৫ আয়াতে প্রশ্ন আসে, কে আছে যে তাঁর অনুমতি ছাড়া তাঁর কাছে সুপারিশ করবে? ঠিক পরেই আসে: তাদের সামনে ও পেছনে যা আছে, তিনি জানেন। ইবন কাসীর আমাদের আয়াতের সুপারিশের অংশটিকে রাখেন ওই আয়াতের পাশে, আর ৩৪:২৩ আয়াতের পাশে। সেখানে বলা হয়েছে, তিনি যাকে অনুমতি দেন সে ছাড়া কারও পক্ষে সুপারিশ তাঁর কাছে কোনো কাজে আসে না। তিনি যোগ করেন, এ অর্থের আয়াত অনেক।"
          },
          {
            "en": "The pairing makes sense. Among people, a go-between is valued for what he knows of the case or for the weight he carries with the one in charge. Neither holds here. The One who already knows all that lies before and behind His servants learns nothing new from their pleading, and needs none of them. As-Sa'di draws the link to the verse before: one of the particulars of their not preceding Him in speech is that they intercede for no one without His permission and His pleasure. Their silence until He speaks covers their pleading too.",
            "bn": "জুটিটার মানে বোঝা কঠিন নয়। মানুষের মধ্যে মধ্যস্থতাকারীর কদর হয় দুই কারণে: ব্যাপারটা সে এমন কিছু জানে যা কর্তা জানে না, অথবা কর্তার কাছে তার নিজের একটা ওজন আছে। এখানে এর কোনোটাই খাটে না। বান্দাদের সামনে-পেছনের সবকিছু যিনি আগেই জানেন, তাদের অনুরোধ তাঁকে নতুন কিছু জানায় না, আর তাদের কাউকে তাঁর প্রয়োজনও নেই। সা'দী আগের আয়াতের সঙ্গে যোগসূত্র টানেন। তারা তাঁর আগে কথা বলে না, এরই একটা দিক হলো: তাঁর অনুমতি ও সন্তুষ্টি ছাড়া তারা কারও জন্য সুপারিশ করে না। তিনি বলার আগে তারা চুপ, আর সেই নীরবতা তাদের সুপারিশকেও বেঁধে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "For Whom He Has Approved",
          "bn": "যাঁর পছন্দ, তাঁরই সিদ্ধান্ত"
        },
        "p": [
          {
            "en": "Wa la yashfa'una illa li-man irtada: and they do not intercede except for the person He has approved. Who is that person? At-Tabari relays from Ibn 'Abbas, through 'Ali ibn Abi Talha, that it means those for whom He has approved the testimony that there is no god but Allah. Al-Qurtubi reports Ibn 'Abbas as saying they are the people of that testimony, and al-Baghawi reports him as saying it is whoever said la ilaha illa llah. On this reading the approval is tied to the creed itself.",
            "bn": "ওয়ালা ইয়াশফাঊনা ইল্লা লিমানির তাদা: তিনি যার প্রতি সন্তুষ্ট, তার জন্য ছাড়া তারা সুপারিশ করে না। কে সেই মানুষ? তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: যাদের জন্য তিনি ‘আল্লাহ ছাড়া কোনো ইলাহ নেই’ এই সাক্ষ্যকে পছন্দ করেছেন। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, তারা এই সাক্ষ্যের লোক। বাগাভীর বর্ণনায় তিনি বলেন, যে লা ইলাহা ইল্লাল্লাহ বলেছে। এ ব্যাখ্যায় সন্তুষ্টি বাঁধা আছে খোদ কালিমার সঙ্গে।"
          },
          {
            "en": "Mujahid reads it more broadly: for whoever He is pleased with. At-Tabari carries this from him by way of Ibn Abi Najih and of Ibn Jurayj, and al-Qurtubi and al-Baghawi each set it beside the report from Ibn 'Abbas. At-Tabari's other report from Ibn 'Abbas, through al-'Awfi, runs the same way: the angels intercede only for whoever Allah is pleased with. The Muyassar phrases it from the angels' side: they do not come forward with intercession except for those for whom Allah has approved their intercession.",
            "bn": "মুজাহিদের ব্যাখ্যা আরও প্রশস্ত: যার প্রতি তিনি সন্তুষ্ট। তাবারী তাঁর কাছ থেকে এটি আনেন ইবন আবী নাজীহ ও ইবন জুরাইজের সূত্রে, আর কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ)-এর বর্ণনার পাশে এটি রাখেন। আওফীর সূত্রে তাবারীর আনা ইবন আব্বাস (রাঃ)-এর অন্য বর্ণনাও এ দিকেই যায়: আল্লাহ যার প্রতি সন্তুষ্ট, ফেরেশতারা কেবল তার জন্যই সুপারিশ করে। মুয়াসসার কথাটা বলে ফেরেশতাদের দিক থেকে: যাদের জন্য তাদের সুপারিশকে আল্লাহ পছন্দ করেছেন, তাদের ছাড়া আর কারও জন্য তারা সুপারিশ নিয়ে এগোয় না।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi place the two readings side by side without choosing, and so does this article. The difference is real: Ibn 'Abbas, in the report through 'Ali ibn Abi Talha, ties the approval to the testimony of tawhid, while Mujahid leaves its measure with Allah, whoever He is pleased with. As-Sa'di, naming neither side, states what pleases Him: He approves of no word or deed except what is done sincerely for His sake, following the Messenger ﷺ. On every reading the decision is His, made before any angel speaks.",
            "bn": "কুরতুবী আর বাগাভী দুটি ব্যাখ্যা পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। এ লেখাও বেছে নেয় না। তবে পার্থক্যটা সত্যিকারের। আলী ইবন আবী তালহার সূত্রের বর্ণনায় ইবন আব্বাস (রাঃ) সন্তুষ্টিকে বাঁধেন তাওহীদের সাক্ষ্যের সঙ্গে। মুজাহিদ মাপকাঠি রেখে দেন আল্লাহর হাতে: যার প্রতি তিনি সন্তুষ্ট। সা'দী কোনো পক্ষের নাম না নিয়ে বলেন, কিসে তিনি সন্তুষ্ট হন: যে কথা ও আমল খাঁটিভাবে তাঁরই জন্য, আর যাতে রাসূল ﷺ-এর অনুসরণ আছে, এর বাইরে কিছুতে নয়। যে ব্যাখ্যাই ধরা হোক, সিদ্ধান্ত তাঁর, আর তা হয়ে যায় কোনো ফেরেশতা মুখ খোলার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "On That Day, and Now",
          "bn": "সেদিন, আর এখনো"
        },
        "p": [
          {
            "en": "When does this intercession take place? Qatada answers in a word: on the Day of Resurrection. At-Tabari carries his gloss by way of Sa'id and by way of Ma'mar, and both have the same sense: they will not intercede on the Day of Resurrection except for whoever He has approved. Read this way, the clause looks ahead to the Day itself. On that Day the angels will plead, but only inside a boundary Allah has already drawn, and only for people He has already accepted.",
            "bn": "এই সুপারিশ কখন? কাতাদা এক কথায় উত্তর দেন: কিয়ামতের দিন। তাবারী তাঁর ব্যাখ্যা আনেন সাঈদের সূত্রে এবং মা'মারের সূত্রে, দুটোরই অর্থ অভিন্ন: কিয়ামতের দিন তিনি যার প্রতি সন্তুষ্ট, তার জন্য ছাড়া তারা সুপারিশ করবে না। এভাবে পড়লে অংশটি তাকিয়ে আছে সেই দিনের দিকে। সেদিন ফেরেশতারা সুপারিশ করবে ঠিকই, তবে আল্লাহর আগে থেকে টেনে দেওয়া সীমার ভেতরে, আর কেবল তাদের জন্য, যাদের তিনি আগেই কবুল করেছেন।"
          },
          {
            "en": "Al-Qurtubi widens the frame. The angels intercede tomorrow in the Hereafter, he says, and in this world as well, for they ask forgiveness for the believers and for those on the earth, as the revelation states. He does not name the verses in this passage, but the Qur'an says both things plainly: the bearers of the Throne and those around it ask forgiveness for those who have believed (40:7), and the angels ask forgiveness for those on earth (42:5). On his reading, their pleading for others has already begun.",
            "bn": "কুরতুবী পরিসরটা বড় করেন। তাঁর মতে ফেরেশতারা আগামীতে আখিরাতে সুপারিশ করবে, আর এই দুনিয়াতেও করে। কারণ তারা মু'মিনদের জন্য আর পৃথিবীতে যারা আছে তাদের জন্য ক্ষমা চায়, যেমনটা কুরআনে বলা আছে। এখানে তিনি আয়াতগুলোর উল্লেখ করেন না। তবে কুরআন কথা দুটো সোজাসুজিই বলে: আরশ বহনকারী আর তার চারপাশের ফেরেশতারা মু'মিনদের জন্য ক্ষমা চায় (৪০:৭), আর ফেরেশতারা পৃথিবীবাসীর জন্য ক্ষমা চায় (৪২:৫)। তাঁর ব্যাখ্যায়, অন্যদের জন্য তাদের আবেদন এখনই শুরু হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Angels Have Interceded",
          "bn": "ফেরেশতারা সুপারিশ করেছে"
        },
        "p": [
          {
            "en": "For the Hereafter, al-Qurtubi points to Sahih Muslim 'and others' without giving a number. We located the matching wording at Muslim 183, the long hadith of Abu Sa'id al-Khudri about the Day of Resurrection, in which the believers plead for their brethren in the Fire. Near its end comes this sentence: 'Then Allah, Exalted and Great, would say: The angels have interceded, the apostles have interceded and the believers have interceded, and no one remains (to grant pardon) but the Most Merciful of the mercifuls.' Muslim placed it in his Sahih and gives it no separate grading.",
            "bn": "আখিরাতের সুপারিশের ব্যাপারে কুরতুবী সহীহ মুসলিম ‘ও অন্যান্য গ্রন্থের’ দিকে ইঙ্গিত করেন, কোনো নম্বর দেন না। মিলে যাওয়া শব্দগুলো আমরা পেয়েছি মুসলিম ১৮৩ নম্বরে। এটি কিয়ামতের দিন নিয়ে আবু সাঈদ খুদরী (রাঃ)-এর দীর্ঘ হাদীস, যেখানে মু'মিনরা জাহান্নামে থাকা তাদের ভাইদের জন্য আবেদন জানায়। শেষের দিকে আছে এই বাক্য: ‘তখন মহিমান্বিত মহান আল্লাহ বলবেন: ফেরেশতারা সুপারিশ করেছে, নবীরা সুপারিশ করেছে, মু'মিনরা সুপারিশ করেছে, এখন দয়ালুদের শ্রেষ্ঠ দয়ালু ছাড়া আর কেউ বাকি নেই’ (আমাদের অনুবাদ)। মুসলিম এটি তাঁর সহীহ গ্রন্থে রেখেছেন, আলাদা কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Two cautions keep the sentence in its place. The hadith does not mention this verse; it is a general narration about intercession on the Day, not a report attached to 21:28, and al-Qurtubi cites it only to show that the angels do intercede. And in it, as in the verse, the angels plead within limits, and after them it is the Most Merciful Himself who acts. As-Sa'di draws the doctrinal point from the verse alone: it is among the proofs that intercession is real and that the angels intercede, once He permits it and approves the person they plead for.",
            "bn": "দুটি সতর্কতা বাক্যটিকে তার জায়গায় রাখে। হাদীসটিতে এ আয়াতের উল্লেখ নেই। এটি কিয়ামতের দিনের সুপারিশ নিয়ে সাধারণ বর্ণনা, ২১:২৮ আয়াতের সঙ্গে জুড়ে বর্ণিত নয়। কুরতুবী এটি আনেন শুধু এটুকু দেখাতে যে ফেরেশতারা সত্যিই সুপারিশ করবে। আর সেখানেও, আয়াতের মতোই, ফেরেশতাদের সুপারিশ সীমার ভেতরে। তাদের পরে কাজ করেন দয়াময় নিজে। আকীদার কথাটি সা'দী টানেন শুধু আয়াত থেকেই: সুপারিশ যে সত্য এবং ফেরেশতারা যে সুপারিশ করে, এ আয়াত তার অন্যতম দলিল। তবে তা তখনই, যখন তিনি অনুমতি দেন আর যার জন্য সুপারিশ, তার প্রতি সন্তুষ্ট হন।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Secure From His Plan",
          "bn": "তাঁর কৌশল থেকে নির্ভয় নয়"
        },
        "p": [
          {
            "en": "Wa hum min khashyatihi mushfiqun: and they, from fear of Him, are apprehensive. Ibn Kathir glosses min khashyatihi as from fear of Him and dread of Him. At-Tabari spells out both halves. They are in fear of Allah and on guard lest His punishment fall upon them, and mushfiqun means wary: careful not to disobey Him or go against His command and His prohibition. The Muyassar says the same in fewer words. Their fear is not only a feeling; it shows itself as constant watchfulness over obedience.",
            "bn": "ওয়াহুম মিন খাশইয়াতিহী মুশফিকূন: আর তারা তাঁর ভয়ে সন্ত্রস্ত। ইবন কাসীর মিন খাশইয়াতিহী-র অর্থ করেন: তাঁর ভয় ও আতঙ্ক থেকে। তাবারী দুটো দিকই খুলে বলেন। তারা আল্লাহকে ভয় করে, আর সাবধান থাকে যেন তাঁর শাস্তি তাদের উপর নেমে না আসে। মুশফিকূন মানে সতর্ক: তাঁর নাফরমানি থেকে, তাঁর আদেশ-নিষেধের বিরুদ্ধে যাওয়া থেকে তারা সজাগ। মুয়াসসারও অল্প কথায় একই কথা বলে। তাদের ভয় শুধু মনের অনুভূতি নয়। তা প্রকাশ পায় আনুগত্যের ব্যাপারে সারাক্ষণের সতর্কতায়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi gloss mushfiqun with the same phrase: kha'ifun la ya'manuna makrahu, afraid, not feeling safe from His makr. The phrase needs care. The Qur'an uses it of Allah in 7:99, after asking whether the people of the towns felt secure from His punishment coming by night or by day: no one feels secure from the plan of Allah except the losing people. The verb of feeling secure there shares its root with theirs. So the phrase does not mean the angels suspect Him of wrong. It means they never treat their nearness as a guarantee.",
            "bn": "কুরতুবী আর বাগাভী মুশফিকূন-এর অর্থ দেন একই কথায়: খাইফূনা লা ইয়া'মানূনা মাকরাহু, তারা ভীত, তাঁর মাকর থেকে নিজেদের নিরাপদ ভাবে না। কথাটা সাবধানে বোঝা দরকার। কুরআন ৭:৯৯ আয়াতে শব্দটি আল্লাহর ক্ষেত্রে ব্যবহার করেছে। তার আগে প্রশ্ন রাখা হয়েছে, জনপদের লোকেরা কি রাতে বা দিনে তাঁর শাস্তি আসা থেকে নিজেদের নিরাপদ ভেবেছিল? তারপর বলা হয়েছে: ক্ষতিগ্রস্ত সম্প্রদায় ছাড়া আল্লাহর কৌশল থেকে কেউ নির্ভয় হয় না। সেখানে নিরাপদ ভাবার ক্রিয়াটি আর তাঁদের ব্যবহৃত ক্রিয়াটি একই ধাতুর। অর্থাৎ ফেরেশতারা আল্লাহর ব্যাপারে অন্যায়ের সন্দেহ করে, এমন নয়। তারা নিজেদের নৈকট্যকে কখনো নিশ্চয়তার সনদ ধরে নেয় না।"
          },
          {
            "en": "As-Sa'di describes the same fear from the inside: afraid and trembling, they have humbled themselves before His majesty, and their faces are lowered before His might and His beauty. Here the argument of the passage closes. The idolaters made the angels into daughters and partners; the verse shows them as servants who are fully known, who plead only where He has approved, and who stand in awe of Him. The beings the idolaters raised to divinity are themselves afraid of Him, and their fear is the clearest sign of what they are.",
            "bn": "সা'দী একই ভয়কে দেখান ভেতর থেকে: তারা ভীত, কম্পিত। তাঁর প্রতাপের সামনে তারা মাথা নুইয়েছে, তাঁর পরাক্রম আর সৌন্দর্যের সামনে তাদের মুখ অবনত। এখানে এসে পুরো যুক্তি পূর্ণ হয়। মুশরিকরা ফেরেশতাদের বানিয়েছিল কন্যা ও শরীক। আয়াত দেখায়, তারা বান্দা: তাঁর কাছে পুরোপুরি জানা, তিনি যেখানে সন্তুষ্ট শুধু সেখানেই সুপারিশকারী, আর তাঁর সামনে ভয়ে বিনত। মুশরিকরা যাদের ইলাহের আসনে বসিয়েছিল, তারা নিজেরাই তাঁকে ভয় করে। তারা আসলে কী, এই ভয়ই তার সবচেয়ে স্পষ্ট প্রমাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Near, Yet Never Presuming",
          "bn": "কাছের, তবু নিশ্চিন্ত নয়"
        },
        "p": [
          {
            "en": "The next verse, 21:29, completes the reply: whoever of them should say 'I am a god besides Him', him We would recompense with Hell. Ibn Kathir notes that this is a conditional sentence whose condition need not ever happen, and sets it beside 43:81 and 39:65, which are built the same way; that verse is its own subject. What must be said plainly here is this: these verses describe the idolaters of that time who called the angels daughters of Allah, and they license nothing against any living person or community.",
            "bn": "পরের আয়াত ২১:২৯ জবাবটি সম্পূর্ণ করে: তাদের মধ্যে যে বলবে, তিনি ছাড়া আমিই ইলাহ, তাকে আমি প্রতিফল দেব জাহান্নাম। ইবন কাসীর মন্তব্য করেন, এটি শর্তবাচক বাক্য, আর শর্তটি কখনো ঘটতেই হবে এমন নয়। তিনি এর পাশে রাখেন ৪৩:৮১ ও ৩৯:৬৫ আয়াত, যেগুলোর গঠনও এমনই। সে আয়াতের আলোচনা আলাদা। এখানে যা সোজাসুজি বলা দরকার: এ আয়াতগুলো সেই সময়ের মুশরিকদের কথা বলে, যারা ফেরেশতাদের আল্লাহর কন্যা বলত। আজকের কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "What the verse leaves with the reader is hope and fear held together. Intercession is real, as as-Sa'di says, but it cannot be bought, borrowed or claimed through a connection; it reaches only those Allah is pleased with. The commentators name what that pleasure rests on: the testimony that there is no god but Allah, in Ibn 'Abbas's report, and sincere deeds that follow the Messenger ﷺ, in as-Sa'di's words. And the fear that keeps the angels watchful is no sign of distance from Him. The honoured servants of 21:26 are the ones who do not feel safe.",
            "bn": "আয়াতটি পাঠকের হাতে রেখে যায় আশা আর ভয়, দুটো একসঙ্গে। সা'দী যেমন বলেন, সুপারিশ সত্য। কিন্তু তা কেনা যায় না, ধার করা যায় না, কারও সঙ্গে সম্পর্কের জোরে দাবিও করা যায় না। তা পৌঁছায় কেবল তাদের কাছে, যাদের প্রতি আল্লাহ সন্তুষ্ট। এই সন্তুষ্টি কিসের উপর দাঁড়িয়ে, তাফসীরকারেরা তা বলে দেন: ইবন আব্বাস (রাঃ)-এর বর্ণনায় ‘আল্লাহ ছাড়া কোনো ইলাহ নেই’ এই সাক্ষ্য, আর সা'দীর ভাষায় রাসূল ﷺ-এর অনুসরণে খাঁটি আমল। আর যে ভয় ফেরেশতাদের সজাগ রাখে, তা তাঁর থেকে দূরত্বের চিহ্ন নয়। ২১:২৬ আয়াতের সম্মানিত বান্দারাই নিজেদের নিরাপদ ভাবে না।"
          }
        ]
      }
    ]
  },
  "21:30": {
    "sections": [
      {
        "h": {
          "en": "From Argument to Exhibit",
          "bn": "যুক্তি থেকে নিদর্শনে"
        },
        "p": [
          {
            "en": "The surah has been answering a claim. In 21:24 the idolaters are told to produce their proof; 21:25 says every messenger before was sent with one message, there is no god but Me, so worship Me; 21:26 to 21:29 answer the saying that the Most Merciful has taken a son, calling the angels honoured servants. Then 21:30 stops arguing over who may be worshipped and points at what was made: awa lam yara-lladhina kafaru, have those who disbelieved not seen that the heavens and the earth were joined, and We parted them?",
            "bn": "সূরাটি এতক্ষণ একটা দাবির জবাব দিচ্ছিল। ২১:২৪ আয়াতে মুশরিকদের বলা হয়েছে, তোমাদের প্রমাণ আনো। ২১:২৫ জানায়, আগের প্রত্যেক রসূলকে একই বার্তা দিয়ে পাঠানো হয়েছিল: আমি ছাড়া কোনো ইলাহ নেই, অতএব আমারই ইবাদত করো। ২১:২৬ থেকে ২১:২৯ জবাব দেয় 'দয়াময় সন্তান গ্রহণ করেছেন' কথাটির, আর ফেরেশতাদের বলে সম্মানিত বান্দা। এরপর ২১:৩০ কে ইবাদতের যোগ্য, সে তর্ক থামিয়ে সৃষ্টির দিকে আঙুল তোলে: আওয়া লাম ইয়ারাল্লাযীনা কাফারূ, যারা কুফরি করেছে তারা কি দেখেনি যে আকাশমণ্ডলী ও পৃথিবী জোড়া লাগানো ছিল, তারপর আমি দুটোকে আলাদা করেছি?"
          },
          {
            "en": "Ibn Kathir names the purpose in his first line: Allah draws attention to His complete power and great dominion in creating things and His mastery over every creature. The addressees, he says, are those who deny His divinity and worship others with Him, and he sets out the argument as a question: do they not know that Allah alone creates and alone directs, so how can it be fitting to worship another or join anything to Him? Earlier the surah said creation was not made in play (21:16) and that all in the heavens and the earth is His (21:19).",
            "bn": "ইবন কাসীর প্রথম বাক্যেই উদ্দেশ্যটা বলে দেন: সৃষ্টিতে আল্লাহর পূর্ণ কুদরত, তাঁর বিশাল আধিপত্য আর সব মাখলুকের উপর তাঁর কর্তৃত্বের দিকে আল্লাহ এখানে মনোযোগ টানছেন। তাঁর মতে সম্বোধিত লোকেরা হলো যারা আল্লাহর ইলাহ হওয়াকে অস্বীকার করে আর তাঁর সঙ্গে অন্যের ইবাদত করে। যুক্তিটা তিনি সাজান প্রশ্নের আকারে: তারা কি জানে না, সৃষ্টি একা আল্লাহরই, পরিচালনাও একা তাঁরই? তাহলে অন্য কারও ইবাদত করা বা তাঁর সঙ্গে কাউকে শরিক করা কীভাবে মানায়? এর আগে সূরাটি বলেছে, সৃষ্টি খেলার ছলে বানানো হয়নি (২১:১৬), আর আকাশ ও পৃথিবীতে যা আছে সবই তাঁর (২১:১৯)।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing That Is Knowing",
          "bn": "যে দেখা আসলে জানা"
        },
        "p": [
          {
            "en": "Yara here is not only the eye. At-Tabari glosses it: have these who disbelieved in Allah not looked with the eyes of their hearts, bi-absari qulubihim, so as to see by them and know? Al-Muyassar, al-Baghawi and al-Qurtubi all render it as knowing: have they not known? As-Sa'di makes the object a proof they can witness that He is the Lord worthy of worship. Ma'arif al-Qur'an says the word carries its general sense of knowledge, gained by observation or by inference, and that what follows is partly observed and partly inferred.",
            "bn": "এখানে ইয়ারা মানে শুধু চোখে দেখা নয়। তাবারী ব্যাখ্যা করেন: আল্লাহর সঙ্গে কুফরি করা এই লোকেরা কি অন্তরের চোখে, বিআবসারি কুলূবিহিম, তাকিয়ে দেখেনি, যাতে দেখে বুঝতে পারে? মুয়াসসার, বাগাভী ও কুরতুবী তিনজনই একে জানার অর্থে নেন: তারা কি জানেনি? সা'দীর কাছে দেখার বিষয়টা হলো চোখের সামনের এমন প্রমাণ, যা বলে দেয় তিনিই ইবাদতের যোগ্য রব। মাআরিফুল কুরআন বলে, শব্দটি এখানে জ্ঞানের সাধারণ অর্থে এসেছে, সে জ্ঞান চোখে দেখে আসুক বা যুক্তি খাটিয়ে। পরের আলোচনার কিছুটা দেখা জিনিস, কিছুটা যুক্তিতে বোঝা।"
          },
          {
            "en": "The first word also carries a variant reading. Al-Baghawi reports that Ibn Kathir the Meccan reciter, not the commentator, read a-lam yara without the waw, and that it is written so in the Meccan copies. Al-Qurtubi gives the common reading with the waw and names, for the reading without it, Ibn Kathir, Ibn Muhaysin, Humayd and Shibl ibn 'Abbad, adding that this is how it stands in the mushaf of Makkah. Neither commentator draws a different meaning from the two.",
            "bn": "প্রথম শব্দটিতে একটা কিরাআতের ভিন্নতাও আছে। বাগাভী জানান, মক্কার কারী ইবন কাসীর, মুফাসসির ইবন কাসীর নন, ওয়াও ছাড়া পড়েছেন আলাম ইয়ারা, আর মক্কার মুসহাফগুলোতে এভাবেই লেখা। কুরতুবী বলেন, সাধারণ কিরাআত ওয়াও সহ। ওয়াও ছাড়া পড়ার কারী হিসেবে তিনি ইবন কাসীর, ইবন মুহাইসিন, হুমাইদ ও শিবল ইবন আব্বাদের নাম নেন, আর যোগ করেন যে মক্কার মুসহাফে এভাবেই আছে। দুই পাঠ থেকে দুই রকম অর্থ কোনো মুফাসসিরই বের করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sewn Shut, Then Split Open",
          "bn": "সেলাই করা, তারপর চেরা"
        },
        "p": [
          {
            "en": "At-Tabari explains ratq as having no opening: they were stuck together. The Arabs say rataqa fulanun al-fatq when someone closes up a tear, and a woman whose private parts are fused is called ratqa'. Fataqnahuma, he says, means We cleft them and opened a gap between them. Al-Baghawi gives the bare lexicon: ratq is blocking, sadd, and fatq is splitting, shaqq. Ma'arif al-Qur'an adds that the pair used together denotes full control in managing an affair, and al-Qurtubi quotes a line of verse praising men who mend what is torn and tear open what is mended.",
            "bn": "তাবারী রাতকের অর্থ বলেন: কোনো ফাঁক না থাকা, দুটো একসঙ্গে লেগে থাকা। আরবরা বলে রাতাকা ফুলানুনিল ফাতক, যখন কেউ ছেঁড়া জায়গা সেলাই করে বন্ধ করে দেয়। যে নারীর লজ্জাস্থান জোড়া লাগানো, তাকে বলা হয় রাতকা। আর ফাতাকনাহুমা মানে, তাবারীর ভাষায়, আমি দুটোকে চিরে ফাঁক করে দিলাম। বাগাভী শুধু অভিধানের অর্থটা দেন: রাতক মানে বন্ধ করা, ফাতক মানে চেরা। মাআরিফুল কুরআন যোগ করে, শব্দ দুটো একসঙ্গে এলে বোঝায় কোনো কাজ পরিচালনায় পূর্ণ কর্তৃত্ব। কুরতুবী এক কবিতার চরণ উদ্ধৃত করেন, যেখানে এমন লোকদের প্রশংসা আছে যারা ছেঁড়া জোড়ে আর জোড়া ছেঁড়ে।"
          },
          {
            "en": "The grammar drew comment too. Ratqan is singular though it describes two things, and at-Tabari and al-Baghawi explain that it is a verbal noun, used like zur or sawm; al-Qurtubi, from Abu Ishaq, reads it as possessors of ratq. Kanata is dual though the heavens are plural. At-Tabari says the heavens are one kind and the earth another; al-Akhfash in al-Qurtubi says the same and points to the dual of 35:41. Abu Ishaq adds that the heavens were once a single heaven.",
            "bn": "ব্যাকরণ নিয়েও কথা হয়েছে। রাতকান শব্দটি একবচন, অথচ বর্ণনা করছে দুটো জিনিসকে। তাবারী ও বাগাভী বলেন, এটি মাসদার, যূর বা সাওমের মতো ব্যবহৃত। কুরতুবী আবু ইসহাকের সূত্রে এর অর্থ নেন রাতকওয়ালা দুটি। আবার কানাতা দ্বিবচন, অথচ আকাশ বহুবচন। তাবারীর ব্যাখ্যা: আকাশমণ্ডলী এক শ্রেণি, পৃথিবী আরেক শ্রেণি। কুরতুবীর বর্ণনায় আখফাশও একই কথা বলেন এবং ৩৫:৪১ আয়াতের দ্বিবচন দেখান। আবু ইসহাক যোগ করেন, আকাশগুলো একসময় একটিই আকাশ ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways to Read the Parting",
          "bn": "আলাদা করার তিন পাঠ"
        },
        "p": [
          {
            "en": "At-Tabari records that the interpreters differed over what the joining was and how the parting happened. The first reading: the heavens and the earth were one joined mass, and Allah separated them. In reports at-Tabari carries, Ibn Abbas (RA) says they were stuck together, and He raised the heaven and set down the earth. Al-Hasan and Qatadah say they were together and Allah divided them with this air. Ibn Kathir adds Sa'id ibn Jubayr: when He raised the heaven and brought the earth out from it, that was the parting. Al-Baghawi names 'Ata' too, and al-Qurtubi ad-Dahhak.",
            "bn": "তাবারী পরিষ্কার বলেন, জোড়া লাগানো অবস্থাটা কী ছিল আর আলাদা করা কীভাবে হলো, তা নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। প্রথম মত: আকাশ ও পৃথিবী ছিল জোড়া লাগানো একটিই পিণ্ড, আল্লাহ দুটোকে পৃথক করেছেন। তাবারীর আনা বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, দুটো লেগে ছিল, তিনি আকাশকে উপরে তুললেন আর পৃথিবীকে নিচে রাখলেন। হাসান ও কাতাদা বলেন, দুটো একসঙ্গে ছিল, আল্লাহ এই বাতাস দিয়ে মাঝখানে ফাঁক করে দিলেন। ইবন কাসীর সাঈদ ইবন জুবায়রের কথা আনেন: আকাশকে তুলে তার ভেতর থেকে পৃথিবীকে বের করে আনাই সেই আলাদা করা। বাগাভী আতার নামও নেন, কুরতুবী যাহহাকের।"
          },
          {
            "en": "The second reading: the heavens were a single layer and He split them into seven, and the earth likewise into seven. At-Tabari gives it from Mujahid, as-Suddi and Abu Salih; al-Qurtubi names the same three, and Ibn Kathir Abu Salih and Mujahid. Mujahid adds a clause that sets him against the first reading: the earth and the heaven were never touching. As-Suddi, in at-Tabari, says it was one heaven that He split and made seven in two days, Thursday and Friday.",
            "bn": "দ্বিতীয় মত: আকাশগুলো ছিল একটিমাত্র স্তর, তিনি তা চিরে সাত আকাশ বানালেন, পৃথিবীকেও তেমনি সাত স্তরে ভাগ করলেন। তাবারী মতটি এনেছেন মুজাহিদ, সুদ্দী ও আবু সালিহ থেকে। কুরতুবীও এই তিনজনের নাম নেন, আর ইবন কাসীর আবু সালিহ ও মুজাহিদের। মুজাহিদ একটা কথা যোগ করেন, যা তাঁকে প্রথম মতের বিপরীতে দাঁড় করায়: পৃথিবী আর আকাশ কখনো পরস্পরকে ছুঁয়ে ছিল না। তাবারীর বর্ণনায় সুদ্দী বলেন, আকাশ ছিল একটিই, তিনি তা চিরে দুই দিনে, বৃহস্পতি ও শুক্রবারে, সাতটি বানালেন।"
          },
          {
            "en": "The third reading: the heaven was closed and gave no rain, the earth was closed and grew nothing, and He opened the heaven with rain and the earth with plants. At-Tabari gives it from 'Ikrimah, 'Atiyyah and Ibn Zayd; al-Qurtubi adds Ibn Abbas (RA), as al-Mahdawi records, and al-Baghawi names 'Ikrimah and 'Atiyyah. 'Ikrimah tied it to 86:11 and 86:12: by the sky that returns, and the earth that splits. At-Tabari lists one more, narrower view: the parting means night came before day, and then the day was split open.",
            "bn": "তৃতীয় মত: আকাশ বন্ধ ছিল, বৃষ্টি দিত না। পৃথিবী বন্ধ ছিল, কিছুই জন্মাত না। তিনি আকাশকে খুলে দিলেন বৃষ্টি দিয়ে, পৃথিবীকে উদ্ভিদ দিয়ে। তাবারী মতটি এনেছেন ইকরিমা, আতিয়্যা ও ইবন যায়দ থেকে। কুরতুবী মাহদাবীর সূত্রে ইবন আব্বাস (রাঃ)-এর নামও যোগ করেন, আর বাগাভী নাম নেন ইকরিমা ও আতিয়্যার। ইকরিমা একে মিলিয়েছেন ৮৬:১১ ও ৮৬:১২ আয়াতের সঙ্গে: শপথ ফিরে ফিরে আসা আকাশের, আর ফেটে যাওয়া পৃথিবীর। তাবারী আরও একটি সংকীর্ণ মত উল্লেখ করেন: আলাদা করার অর্থ হলো রাত ছিল দিনের আগে, তারপর দিনকে চিরে বের করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Go and Ask That Old Man",
          "bn": "যাও, ওই শাইখকে জিজ্ঞেস করো"
        },
        "p": [
          {
            "en": "Ibn Kathir carries, from Ibn Abi Hatim, a report from Ibn Umar (RA). A man came asking him about the heavens and the earth being ratq and then parted. Ibn Umar sent him to Ibn Abbas (RA): go to that old man, ask him, then come back and tell me what he said. Ibn Abbas answered that the heavens were closed and gave no rain, and the earth was closed and grew nothing; when He created inhabitants for the earth, He opened the one with rain and the other with plants. Ibn Umar said: he has spoken the truth, so it was.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন উমার (রাঃ)-এর একটি বর্ণনা আনেন। এক লোক এসে তাঁকে জিজ্ঞেস করল, আকাশ ও পৃথিবী রাতক ছিল, তারপর আলাদা করা হলো, এর মানে কী? ইবন উমার তাকে পাঠালেন ইবন আব্বাস (রাঃ)-এর কাছে। বললেন, ওই শাইখের কাছে যাও, জিজ্ঞেস করো, তারপর এসে আমাকে জানাও তিনি কী বললেন। ইবন আব্বাস উত্তর দিলেন, আকাশ বন্ধ ছিল, বৃষ্টি দিত না। পৃথিবী বন্ধ ছিল, কিছু জন্মাত না। পৃথিবীর জন্য বাসিন্দা সৃষ্টি করার পর তিনি একটিকে খুলে দিলেন বৃষ্টি দিয়ে, অন্যটিকে উদ্ভিদ দিয়ে। ইবন উমার বললেন, তিনি সত্য বলেছেন, এমনই ছিল।"
          },
          {
            "en": "Ibn Umar went on: I used to say that Ibn Abbas's daring in explaining the Qur'an did not please me; now I know he has been given knowledge of the Qur'an. Ma'arif al-Qur'an adds that Ruh al-Ma'ani carries the story through Ibn al-Mundhir and Abu Nu'aim, and that al-Hakim accepted it as sound. Yet the same Companion stands behind several readings. At-Tabari has him on the joined mass, and Ibn Kathir has him asked whether night or day came first: when they were joined, was there anything between them but darkness? So you may know night came first.",
            "bn": "ইবন উমার আরও বললেন: আমি বলতাম, কুরআনের ব্যাখ্যায় ইবন আব্বাসের সাহস আমার পছন্দ নয়। এখন জানলাম, তাঁকে কুরআনের জ্ঞান দেওয়া হয়েছে। মাআরিফুল কুরআন যোগ করে, রূহুল মাআনীতে কাহিনিটি এসেছে ইবনুল মুনযির ও আবু নুআইমের সূত্রে, আর হাকিম একে সহীহ বলে গ্রহণ করেছেন। তবু লক্ষ করার মতো, একই সাহাবীর নাম একাধিক মতের পেছনে আছে। তাবারী তাঁর থেকে জোড়া লাগানো পিণ্ডের মতটি আনেন। ইবন কাসীরের বর্ণনায় তাঁকে জিজ্ঞেস করা হয়, রাত আগে না দিন? তিনি বলেন, আকাশ ও পৃথিবী যখন জোড়া লাগানো ছিল, তখন মাঝখানে অন্ধকার ছাড়া আর কিছু ছিল কি? এ থেকে জেনে নাও, রাত আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Leaned Which Way",
          "bn": "কে কোন দিকে ঝুঁকলেন"
        },
        "p": [
          {
            "en": "At-Tabari judges the rain-and-plants reading the most correct, and argues from the next clause: and We made from water every living thing. Allah would not follow the verse with that description of water, he says, unless what came before spoke of its causes. He then meets an objection: rain falls from the lowest heaven, so why say the heavens? He answers that where rain descends from is itself disputed, some saying the seventh heaven and others the fourth, and that even if it is the lowest, a plural may name one thing whose every part is a heaven.",
            "bn": "তাবারী বৃষ্টি ও উদ্ভিদের মতটিকেই সবচেয়ে সঠিক বলেন। তাঁর যুক্তি পরের বাক্যটি: আর আমি পানি থেকে প্রত্যেক জীবন্ত জিনিস বানিয়েছি। তাঁর কথায়, আগের অংশে পানির উৎসের কথা না থাকলে আল্লাহ এর পরেই পানির এই গুণ বর্ণনা করতেন না। তারপর তিনি একটা আপত্তির জবাব দেন। বৃষ্টি তো নামে নিকটতম আকাশ থেকে, তাহলে আকাশমণ্ডলী বলা হলো কেন? তাঁর উত্তর, বৃষ্টি কোথা থেকে নামে তা নিয়েই মতভেদ আছে। কেউ বলেন সপ্তম আকাশ থেকে, কেউ বলেন চতুর্থ থেকে। আর নিকটতম আকাশ হলেও বহুবচন দিয়ে একটি জিনিসকে বোঝানো যায়, যার প্রতিটি অংশই একেকটি আকাশ।"
          },
          {
            "en": "Al-Qurtubi records that at-Tabari chose it for that reason and adds his own remark: by this reading the lesson comes through what is seen and witnessed, which is why the Qur'an reports it in several verses, to point to His perfect power and to the raising and the recompense. Ma'arif al-Qur'an says this is the meaning the Companions and most commentators adopted. Al-Muyassar writes it as the plain sense, and so does as-Sa'di: a sky clear without a wisp of cloud, an earth still and dead, then rain, and the ground stirs and swells.",
            "bn": "কুরতুবী উল্লেখ করেন, তাবারী এই কারণেই মতটি বেছে নিয়েছেন। তারপর নিজের মন্তব্য যোগ করেন: এই পাঠে শিক্ষাটা আসে চোখে দেখা আর প্রত্যক্ষ করা জিনিস থেকে। এ জন্যই কুরআন একাধিক আয়াতে এর কথা বলেছে, তাঁর পূর্ণ কুদরত, পুনরুত্থান আর প্রতিদানের দিকে ইঙ্গিত করতে। মাআরিফুল কুরআন বলে, সাহাবীগণ ও অধিকাংশ মুফাসসির এই অর্থই নিয়েছেন। মুয়াসসার একে সরল অর্থ হিসেবেই লেখে, সা'দীও তাই। তাঁর ছবিতে আকাশ একদম পরিষ্কার, এক টুকরো মেঘও নেই। পৃথিবী নিথর, মৃত। তারপর বৃষ্টি নামে, আর মাটি নড়ে ওঠে, ফুলে ওঠে।"
          },
          {
            "en": "Ibn Kathir's own summary blends two readings: at the start all was one piece, joined and heaped, then He separated them, made the heavens seven and the earth seven, set the air between the lowest heaven and the earth, and the sky rained and the earth grew; hence, he says, the water clause follows. In Ma'arif al-Qur'an, a note by Muhammad Taqi Usmani takes ratq and fatq as compact and separated, an event of early creation, and says contemporary research on the Big Bang is close to that description, adding that the Qur'an's descriptions stand independent of any scientific theory.",
            "bn": "ইবন কাসীরের নিজের সারকথায় দুই মত মিশে আছে। শুরুতে সব ছিল এক টুকরো, জোড়া লাগানো, একটার উপর আরেকটা স্তূপ করা। তারপর তিনি সেগুলো আলাদা করলেন, আকাশ সাতটি আর পৃথিবী সাতটি বানালেন, নিকটতম আকাশ ও পৃথিবীর মাঝে বাতাস রাখলেন। তখন আকাশ বৃষ্টি দিল, পৃথিবী ফসল ফলাল। তাঁর মতে এ জন্যই পানির বাক্যটি পরে এসেছে। মাআরিফুল কুরআনে মুহাম্মাদ তাকী উসমানীর একটি টীকা রাতক ও ফাতকের অর্থ নেয় ঘন হয়ে থাকা ও পৃথক হওয়া, অর্থাৎ সৃষ্টির শুরুর এক ঘটনা। তিনি বলেন, বিগ ব্যাং নিয়ে সমকালীন গবেষণা এই বর্ণনার কাছাকাছি। সঙ্গে যোগ করেন, কুরআনের বর্ণনা কোনো বৈজ্ঞানিক তত্ত্বের অধীন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Made From Water, Kept by Water",
          "bn": "পানি থেকে গড়া, পানিতে টিকে থাকা"
        },
        "p": [
          {
            "en": "Wa ja'alna mina-l-ma'i kulla shay'in hayy. Al-Qurtubi, reading ja'alna as We created, sets out three interpretations: that He created everything from water, said by Qatadah; that He preserves the life of everything by water; and, from Qutrub, that He made every living thing from the water of the loins. Al-Baghawi records Abu al-'Aliyah saying it means the sperm-drop. Ibn Kathir's gloss is short: the origin of all living things is from it. At-Tabari reads it as giving life: We revived everything by the water We send down from the sky.",
            "bn": "ওয়া জাআলনা মিনাল মাই কুল্লা শাইয়িন হাইয়। কুরতুবী জাআলনার অর্থ নেন আমি সৃষ্টি করেছি, তারপর তিনটি ব্যাখ্যা দেন। এক, তিনি সবকিছু পানি থেকে সৃষ্টি করেছেন, এটা কাতাদার কথা। দুই, তিনি পানি দিয়ে সবকিছুর জীবন টিকিয়ে রাখেন। তিন, কুতরুবের মতে, তিনি প্রত্যেক জীবন্ত জিনিসকে বানিয়েছেন পিঠের পানি, অর্থাৎ শুক্র থেকে। বাগাভী আবুল আলিয়ার কথা আনেন যে এর অর্থ নুতফা। ইবন কাসীরের ব্যাখ্যা ছোট: সব প্রাণের মূল এই পানি। তাবারী একে জীবন দানের অর্থে পড়েন: আকাশ থেকে যে পানি নামাই, তা দিয়ে আমি সবকিছুকে জীবিত করেছি।"
          },
          {
            "en": "At-Tabari asks how every living thing can be singled out when crops, plants and trees also live by water, though they are not called alive or dead; he answers that each of them has a life and a death of its own, though they lack spirits. Al-Baghawi lets plants and trees into the meaning, cites 24:45, Allah created every creature from water, and meets the objection that some living things were not made from water: most living things on earth were created from water or survive by it. Al-Qurtubi notes some take every to mean some, citing 27:23 and 46:25, but holds the general sense correct.",
            "bn": "তাবারী জিজ্ঞেস করেন, ফসল, গাছপালা, বৃক্ষ সবই তো পানিতে বাঁচে, অথচ এদের জীবিত বা মৃত বলা হয় না। তাহলে শুধু জীবন্ত জিনিসের কথা আলাদা করে বলা হলো কেন? তাঁর উত্তর, এদের প্রত্যেকেরই নিজের ধরনের জীবন ও মৃত্যু আছে, যদিও প্রাণীর মতো রূহ এদের নেই। বাগাভী গাছপালাকে অর্থের ভেতরে নেন, ২৪:৪৫ আয়াত উদ্ধৃত করেন, আল্লাহ প্রত্যেক প্রাণীকে পানি থেকে সৃষ্টি করেছেন। কিছু প্রাণী তো পানি থেকে নয়, এই আপত্তির জবাবে বলেন, পৃথিবীর অধিকাংশ প্রাণী পানি থেকে সৃষ্ট, নয়তো পানিতেই টিকে থাকে। কুরতুবী জানান, কেউ কেউ এখানে 'প্রত্যেক' মানে 'কিছু' ধরেছেন, ২৭:২৩ ও ৪৬:২৫ আয়াতের মতো। তবে তাঁর মতে সঠিক হলো সাধারণ অর্থ।"
          },
          {
            "en": "His reason is Abu Hurayrah's (RA) report. Ibn Kathir carries it from Ibn Abi Hatim in these words: O Prophet of Allah, when I see you my eye is cooled and my soul is glad, so tell me about everything; he ﷺ said: everything was created from water. Ahmad's version adds a question on deeds leading to Paradise. Ibn Kathir notes Ahmad alone has it, that its chain meets the conditions of the two Sahihs except Abu Maymunah, a narrator of the Sunan whom at-Tirmidhi authenticates, and that Sa'id ibn Abi 'Arubah narrated it from Qatadah as mursal. Al-Qurtubi cites it from Ibn Hibban. Neither collection was checked here.",
            "bn": "তাঁর দলিল আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা। ইবন কাসীর ইবন আবী হাতিমের সূত্রে এটি এনেছেন এই ভাষায়: হে আল্লাহর নবী, আপনাকে দেখলে আমার চোখ জুড়ায়, মন ভরে যায়, আমাকে সবকিছুর কথা বলুন। নবী ﷺ বললেন: সবকিছু পানি থেকে সৃষ্টি করা হয়েছে। ইমাম আহমাদের বর্ণনায় এর সঙ্গে জান্নাতে নিয়ে যাওয়া আমল নিয়ে আরেকটি প্রশ্ন আছে। ইবন কাসীর বলেন, আহমাদ একাই এটি বর্ণনা করেছেন। সনদ দুই সহীহর শর্তে উত্তীর্ণ, শুধু আবু মাইমূনা সুনান গ্রন্থগুলোর রাবী, তিরমিযী তাঁর বর্ণনাকে সহীহ বলেন। আর সাঈদ ইবন আবী আরূবা কাতাদা থেকে এটি মুরসাল হিসেবে বর্ণনা করেছেন। কুরতুবী এটি এনেছেন ইবন হিব্বান থেকে। এই দুই গ্রন্থ এখানে মিলিয়ে দেখা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question Left Open",
          "bn": "যে প্রশ্ন খোলা থাকে"
        },
        "p": [
          {
            "en": "Afala yu'minun: will they not then believe? At-Tabari reads it as: will they not affirm this, acknowledge the divinity of the One who did it, and worship Him alone? Al-Qurtubi: will they not believe what they witness, that it did not come about by itself but has a Maker who brought it into being? As-Sa'di asks for faith that is sound, with neither doubt nor shirk in it, and reads the opened sky as proof that He gives life to the dead.",
            "bn": "আফালা ইউমিনূন: তবুও কি তারা ঈমান আনবে না? তাবারী এর অর্থ নেন: তারা কি এটা মেনে নেবে না, যিনি এসব করেছেন তাঁর ইলাহ হওয়া স্বীকার করবে না, একা তাঁরই ইবাদত করবে না? কুরতুবীর ব্যাখ্যা: যা নিজের চোখে দেখছে তা কি তারা বিশ্বাস করবে না? এসব নিজে নিজে হয়নি, একজন স্রষ্টা অস্তিত্বে এনেছেন। সা'দী চান এমন সহীহ ঈমান, যাতে সন্দেহ নেই, শিরকও নেই। খুলে দেওয়া আকাশকে তিনি দেখেন এই প্রমাণ হিসেবে যে আল্লাহই মৃতকে জীবিত করেন।"
          },
          {
            "en": "The proofs keep coming. 21:31 sets firm mountains in the earth and passes through them as roads; 21:32 makes the sky a protected roof, from whose signs they turn away; 21:33 sets night and day, sun and moon, each swimming in an orbit. Then 21:35 says every soul shall taste death. The question was put to the deniers the surah addressed; it describes them, and licenses nothing against any living person or community.",
            "bn": "প্রমাণ আসতেই থাকে। ২১:৩১ পৃথিবীতে মজবুত পাহাড় গেড়ে দেয়, আর তার মাঝ দিয়ে পথ বানায়। ২১:৩২ আকাশকে করে সুরক্ষিত ছাদ, অথচ তার নিদর্শন থেকে তারা মুখ ফিরিয়ে নেয়। ২১:৩৩ রাত-দিন আর সূর্য-চাঁদের কথা বলে, প্রত্যেকে নিজ কক্ষপথে সাঁতার কাটে। এরপর ২১:৩৫ জানায়, প্রত্যেক প্রাণকে মৃত্যুর স্বাদ নিতে হবে। প্রশ্নটা করা হয়েছিল সূরার সম্বোধিত অস্বীকারকারীদের। আয়াত তাদের বর্ণনা দেয় মাত্র, আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      }
    ]
  },
  "21:31": {
    "sections": [
      {
        "h": {
          "en": "The Question Still Hanging",
          "bn": "প্রশ্নটা এখনো ঝুলে আছে"
        },
        "p": [
          {
            "en": "Wa ja'alna fi l-ardi rawasiya an tamida bihim: and We placed in the earth firmly set mountains, lest it sway with them. The verse opens with and, and at-Tabari reads it as still governed by the question of the verse before, a-wa lam yara, have they not seen. He paraphrases: have these disbelievers not seen, too, among Our proofs against them and against all Our creation, that We set firm mountains in the earth? The joined and parted heavens and the water of life belong to 21:30; this verse brings the argument down to the ground.",
            "bn": "ওয়া জাআলনা ফিল আরদি রাওয়াসিয়া আন তামীদা বিহিম: আর আমি পৃথিবীতে গেঁথে দিয়েছি অটল পাহাড়, যাতে তা তাদের নিয়ে দুলে না ওঠে। আয়াতের শুরু 'আর' দিয়ে। তাবারীর মতে আগের আয়াতের প্রশ্নটা এখানেও বহাল আছে: আওয়া লাম ইয়ারা, তারা কি দেখেনি? তাঁর ভাষায় কথাটা দাঁড়ায় এমন: এই কাফিররা কি এটাও দেখেনি, তাদের এবং আমার গোটা সৃষ্টির বিরুদ্ধে আমার প্রমাণগুলোর মধ্যে এও আছে যে আমি পৃথিবীতে অটল পাহাড় বসিয়েছি? আকাশ আর পৃথিবীর জোড়া থাকা ও আলাদা হওয়া, পানি থেকে প্রাণ, এসব ২১:৩০ আয়াতের বিষয়। এ আয়াত যুক্তিটাকে নামিয়ে আনে পায়ের নিচের মাটিতে।"
          },
          {
            "en": "From 21:30 to 21:32 the speaker says ja'alna, We made, four times: life from water, the mountains and the passes in this verse, and the sky as a guarded ceiling in 21:32, which follows. The proof is the kind anyone can check by looking. At-Tabari names its first audience as the disbelievers who heard it, and in the same phrase widens it to all creation. The verse describes what the text describes, an argument set before those who denied at the time. It licenses nothing against any living person or community.",
            "bn": "২১:৩০ থেকে ২১:৩২ পর্যন্ত চারটি জায়গায় এসেছে জাআলনা, আমি বানিয়েছি। একবার পানি থেকে প্রাণ, এ আয়াতে দুবার, পাহাড় আর গিরিপথ, তারপর ২১:৩২ আয়াতে সুরক্ষিত ছাদ হিসেবে আকাশ। প্রমাণটা এমন, যা যে কেউ চোখ মেলে যাচাই করে নিতে পারে। তাবারী এর প্রথম শ্রোতা বলেছেন সেই কাফিরদের, যারা তখন তা শুনেছিল। আবার একই বাক্যে তিনি একে ছড়িয়ে দিয়েছেন গোটা সৃষ্টির দিকে। আয়াত শুধু তা-ই বর্ণনা করে যা তাতে আছে: সেকালের অস্বীকারকারীদের সামনে রাখা একটি যুক্তি। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Named for Staying Put",
          "bn": "যারা জায়গা ছাড়ে না"
        },
        "p": [
          {
            "en": "Rawasi is a plural, and at-Tabari gives its singular, rasiya, and its sense: the firm, the fixed. The noun it describes is left unsaid, and Qatada, in at-Tabari's report, supplies it in one word: jibal, mountains. Al-Qurtubi and al-Baghawi say the same in two words, jibalan thawabit, mountains that stay fixed. So the verse names the mountains by what they do rather than by what they are: these are the things that do not move, set into a thing that otherwise would.",
            "bn": "রাওয়াসী বহুবচন। তাবারী এর একবচন বলেন রাসিয়া, আর অর্থ বলেন যা অটল, যা নড়ে না। কোন জিনিস অটল, আয়াতে তার নাম নেই। তাবারীর বর্ণনায় কাতাদা এক শব্দে সেই ফাঁক পূরণ করেন: জিবাল, পাহাড়। কুরতুবী আর বাগাভীও একই কথা বলেন দুই শব্দে, জিবালান সাওয়াবিত, স্থির পাহাড়। অর্থাৎ আয়াত পাহাড়কে চেনায় তার কাজ দিয়ে, তার চেহারা দিয়ে নয়। এরা সেই জিনিস যারা নড়ে না, আর এদের গেঁথে দেওয়া হয়েছে এমন কিছুর ভেতরে, যা এদের ছাড়া নড়ত।"
          },
          {
            "en": "Ibn Kathir unfolds the verb. Allah anchored the earth with the mountains, settled it and gave it weight, so a mountain is less an ornament on the ground than a load placed in it. As-Sa'di adds a second verb and a reason: because the earth would not settle except with mountains, He anchored it with them and drove them in as pegs, awtadaha. The word recalls 78:7, which calls the mountains awtad, stakes. Al-Muyassar's plain gloss says only that He created in the earth mountains that hold it steady.",
            "bn": "ইবন কাসীর ক্রিয়াটার ভেতরটা খুলে দেখান। আল্লাহ পাহাড় দিয়ে পৃথিবীকে নোঙর করেছেন, একে থিতু করেছেন, ভার দিয়েছেন। তাহলে পাহাড় মাটির উপরের সাজসজ্জা যতটা, তার চেয়ে বেশি মাটির ভেতরে রাখা এক ভার। সা'দী আরেকটি ক্রিয়া আর একটি কারণ যোগ করেন। পাহাড় ছাড়া পৃথিবী স্থির থাকত না, তাই তিনি পাহাড় দিয়ে একে নোঙর করেছেন, পাহাড়কে কীলকের মতো পুঁতে দিয়েছেন: আওতাদাহা। শব্দটা মনে করিয়ে দেয় ৭৮:৭ আয়াত, যেখানে পাহাড়কে বলা হয়েছে আওতাদ, কীলক। মুয়াসসার সাদামাটা কথায় শুধু বলে, তিনি পৃথিবীতে এমন পাহাড় সৃষ্টি করেছেন যা একে স্থির রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lest, or for Fear It Sway",
          "bn": "যাতে না দোলে, না দোলার ভয়ে"
        },
        "p": [
          {
            "en": "An tamida bihim reads word for word 'that it sway with them', and the sense is plainly the reverse. Al-Qurtubi reports two grammatical accounts. The Kufans, he says, take it as li-alla tamida: so that it does not sway or move, and settling upon it is made complete. The Basrans take the meaning as karahiyata an tamida, out of dislike that it should sway. He sets the two side by side without choosing, and notes that the matter was covered in full in Surat an-Nahl, at 16:15, where nearly the same words come.",
            "bn": "আন তামীদা বিহিম শব্দে শব্দে দাঁড়ায়, 'যে তা তাদের নিয়ে দোলে', অথচ অর্থটা স্পষ্টতই উল্টো। কুরতুবী ব্যাকরণের দুটি ব্যাখ্যা জানান। কূফার আলেমদের মতে এর মানে লিআল্লা তামীদা: যাতে তা না দোলে, না নড়ে, আর এর উপর থিতু হয়ে থাকা পূর্ণ হয়। বসরার আলেমদের মতে মানে হলো কারাহিয়াতা আন তামীদা: তা দুলে উঠুক, এটা অপছন্দ বলে। দুটিকে তিনি পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। আর জানান, সূরা নাহলে ১৬:১৫ আয়াতে, যেখানে প্রায় একই শব্দ এসেছে, বিষয়টি পুরোপুরি আলোচিত হয়েছে।"
          },
          {
            "en": "At-Tabari and al-Baghawi give the sense without the grammar: at-Tabari has an la tatakaffa'a bihim, that it not tip over with them, and al-Baghawi kay la tamida, so that it does not sway. As for the word itself, al-Qurtubi defines al-mayd as moving and turning round, and cites the idiom mada ra'suhu, his head went round. Ma'arif al-Qur'an renders it as being convulsed. In every gloss the picture is the same: ground that will not keep still under the people who stand on it.",
            "bn": "তাবারী আর বাগাভী ব্যাকরণে না গিয়ে সরাসরি অর্থ বলেন। তাবারীর শব্দ আন লা তাতাকাফ্ফাআ বিহিম, যাতে তা তাদের নিয়ে উল্টে না পড়ে। বাগাভীর শব্দ কাই লা তামীদা, যাতে না দোলে। আর মূল শব্দ মাইদ সম্পর্কে কুরতুবী বলেন, এর মানে নড়াচড়া আর ঘুরপাক খাওয়া। প্রমাণ হিসেবে তিনি আরবদের কথা আনেন: মাদা রা'সুহু, তার মাথা ঘুরে গেল। মাআরিফুল কুরআন একে বলে প্রবল ঝাঁকুনি। ব্যাখ্যা যার যা-ই হোক, ছবিটা একই। যে মাটির উপর মানুষ দাঁড়িয়ে, তা কিছুতেই স্থির থাকছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Waking to Pegged Ground",
          "bn": "ঘুম ভেঙে কীলকে বাঁধা মাটি"
        },
        "p": [
          {
            "en": "Qatada, in a report at-Tabari carries with its chain in support of his own reading, tells it as a scene. They were on the earth, he says, and it was heaving with them, tamuru bihim, never settling; then they woke in the morning to find that Allah had made the mountains, the rawasi, pegs for the earth. That is Qatada's account. What it adds to the verse is the sense of before and after: a home that keeps moving cannot be lived in, and the stillness arrived as something given.",
            "bn": "কাতাদার একটি বর্ণনা তাবারী সনদসহ এনেছেন নিজের ব্যাখ্যার সমর্থনে। কাতাদা ঘটনাটা বলেন একটি দৃশ্যের মতো। মানুষ পৃথিবীর উপর ছিল, আর পৃথিবী তাদের নিয়ে টলছিল, তামূরু বিহিম, কিছুতেই থিতু হচ্ছিল না। তারপর ভোরে উঠে তারা দেখল, আল্লাহ পাহাড়গুলোকে, অর্থাৎ রাওয়াসীকে, পৃথিবীর কীলক বানিয়ে দিয়েছেন। এটা কাতাদার বর্ণনা। আয়াতের সঙ্গে এটুকু সে যোগ করে: আগে আর পরের তফাত। যে ঘর সারাক্ষণ দোলে, তাতে বাস করা যায় না। আর স্থিরতা এসেছে দান হিসেবে, কারও অর্জন হিসেবে নয়।"
          },
          {
            "en": "The commentators then say what the stillness is for. At-Tabari: so that people would be able to stand firm on its back. As-Sa'di lists what a swaying earth would take away: the servants could not dwell in it, could not plough it, could not settle on it; by anchoring it with mountains, Allah brought about the benefits that followed. Ma'arif al-Qur'an puts the same thing as danger: any violent movement of the earth would be catastrophic for those who live on it. The favour is counted in ordinary days, a house that stays where it was built, a field that can be sown.",
            "bn": "এরপর তাফসীরকারেরা বলেন, এই স্থিরতা কিসের জন্য। তাবারী বলেন, যাতে মানুষ এর পিঠের উপর অটল হয়ে দাঁড়াতে পারে। দুলতে থাকা পৃথিবী কী কী কেড়ে নিত, সা'দী তার তালিকা দেন। বান্দারা এতে বাস করতে পারত না, চাষ করতে পারত না, থিতু হতে পারত না। পাহাড় দিয়ে নোঙর করে আল্লাহ সেসব কল্যাণ ও উপকার এনে দিয়েছেন, যা তারপর এসেছে। মাআরিফুল কুরআন একই কথা বলে বিপদের দিক থেকে: পৃথিবীর যে কোনো প্রবল নড়াচড়া এর বাসিন্দাদের জন্য সর্বনাশ ডেকে আনত। এ নিয়ামতের হিসাব হয় রোজকার জীবনে। যেখানে বানানো, সেখানেই দাঁড়িয়ে থাকা ঘর। বীজ বোনা যায় এমন খেত।"
          },
          {
            "en": "Ibn Kathir adds a remark of his own when he explains why the earth would otherwise sway. It is, he says, submerged in water except for about a quarter, which lies open to the air and the sun, so that its people may look at the sky and the dazzling signs, wisdom and proofs it holds. That is his reasoning, in his own words; the verse itself states only the purpose, lest it sway with them. Nothing here needs a modern scientific gloss, and none is offered. The verse is allowed to say what it says.",
            "bn": "পাহাড় না থাকলে পৃথিবী কেন দুলত, তা বোঝাতে গিয়ে ইবন কাসীর নিজের একটি মন্তব্য যোগ করেন। তাঁর কথায়, পৃথিবীর মোটামুটি এক চতুর্থাংশ ছাড়া বাকিটা পানিতে ডুবে আছে। ওই অংশটুকু খোলা রয়েছে বাতাস আর রোদের দিকে, যাতে এর বাসিন্দারা আকাশ আর তাতে থাকা চোখধাঁধানো নিদর্শন, হিকমত ও প্রমাণগুলো দেখতে পায়। এটা তাঁর নিজের যুক্তি, তাঁর নিজের ভাষায়। আয়াত শুধু উদ্দেশ্যটা বলে: যাতে তা তাদের নিয়ে না দোলে। আধুনিক বিজ্ঞানের কোনো ব্যাখ্যা এখানে জুড়ে দেওয়ার দরকার নেই, দেওয়াও হচ্ছে না। আয়াত যা বলে, তাকে ততটুকুই বলতে দেওয়া হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Between the Peaks, or Everywhere",
          "bn": "পাহাড়ের ফাঁকে, নাকি সবখানে"
        },
        "p": [
          {
            "en": "Then comes wa ja'alna fiha fijajan subulan, and We made therein wide passes as roads. The pronoun in fiha, therein, can point back to two things. Ibn Abbas, in a report at-Tabari carries from Ibn Jurayj and introduces with the words 'as is mentioned from him', said it means within the rawasi: the passes are between the mountains. Al-Qurtubi gives the same reading from Ibn Abbas, and al-Baghawi glosses fiha simply as in the rawasi, adding that Allah made roads between the mountains so that people could reach their destinations.",
            "bn": "তারপর আসে ওয়া জাআলনা ফীহা ফিজাজান সুবুলা: আর আমি তাতে বানিয়েছি চওড়া গিরিপথ, চলার রাস্তা হিসেবে। ফীহা, তাতে, এই সর্বনাম দুটি জিনিসের যে কোনোটির দিকে ফিরতে পারে। ইবন জুরাইজের সূত্রে তাবারী ইবন আব্বাস (রাঃ)-এর একটি কথা আনেন, শুরুতে বলে নেন 'তাঁর থেকে যেমন উল্লেখ করা হয়'। তাতে বলা হয়েছে, ফীহা মানে রাওয়াসী, অর্থাৎ গিরিপথগুলো পাহাড়ের মাঝখানে। কুরতুবীও ইবন আব্বাস (রাঃ) থেকে একই ব্যাখ্যা আনেন। বাগাভী সোজা বলেন, ফীহা মানে পাহাড়গুলোতে। সঙ্গে যোগ করেন, আল্লাহ পাহাড়ের মাঝে রাস্তা বানিয়েছেন, যাতে মানুষ নিজেদের গন্তব্যে পৌঁছাতে পারে।"
          },
          {
            "en": "At-Tabari takes the other reading and explains why. He refers the pronoun to the earth, because the earth takes in both plain and mountain; all of it is earth, and Allah has made wide ways for His creatures in all of it. Nothing in the verse, he argues, shows that only some of the earth's passes are meant and not others, so the general reading is the more fitting. Al-Qurtubi records this second view and names it as at-Tabari's choice.",
            "bn": "তাবারী অন্য ব্যাখ্যাটি নেন, আর কারণও বলেন। তিনি সর্বনামটিকে ফেরান পৃথিবীর দিকে, কারণ পৃথিবী বললে সমতল আর পাহাড় দুটোই এর ভেতরে আসে। সবটাই তো পৃথিবী, আর আল্লাহ এর সবখানেই নিজের সৃষ্টির জন্য চওড়া পথ বানিয়েছেন। তাঁর যুক্তি, আয়াতে এমন কোনো ইঙ্গিত নেই যে পৃথিবীর কিছু পথ বোঝানো হয়েছে আর বাকিগুলো নয়। কাজেই ব্যাপক অর্থ নেওয়াই বেশি সংগত। কুরতুবী এই দ্বিতীয় মতটিও উল্লেখ করেন, আর জানিয়ে দেন যে এটা তাবারীর পছন্দ।"
          },
          {
            "en": "The difference is real, and both readings are kept here as the commentators keep them. On Ibn Abbas's reading the verse turns on a sharp image: the very mountains that hold the earth still are opened from within, so the barrier carries its own way through. On at-Tabari's reading the gift widens to every track across plain and valley as well. The first is the narrower picture and the second the wider claim. The words carry either, and the preference for the wider one is at-Tabari's own.",
            "bn": "মতভেদটা সত্যিকারের, আর তাফসীরকারেরা যেভাবে দুটি মত রেখেছেন, এখানেও সেভাবেই রাখা হলো। ইবন আব্বাস (রাঃ)-এর ব্যাখ্যায় আয়াতের কেন্দ্রে একটি তীক্ষ্ণ ছবি। যে পাহাড় পৃথিবীকে স্থির রাখে, সেই পাহাড়ের ভেতরেই পথ খোলা হয়েছে। বাধার মধ্যেই রয়ে গেছে পার হওয়ার রাস্তা। তাবারীর ব্যাখ্যায় নিয়ামতটা আরও ছড়িয়ে পড়ে, সমতল আর উপত্যকার প্রতিটি পথও এর মধ্যে আসে। প্রথমটি ছোট পরিসরের ছবি, দ্বিতীয়টি বড় পরিসরের দাবি। আয়াতের শব্দ দুটোই বহন করতে পারে। বড়টিকে বেছে নেওয়া তাবারীর নিজের সিদ্ধান্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gap That Leads Somewhere",
          "bn": "যে ফাঁক কোথাও পৌঁছে দেয়"
        },
        "p": [
          {
            "en": "Fijaj is the plural of fajj. Al-Qurtubi and al-Baghawi both define the fajj as the wide road between two mountains, and both say that subulan, roads, explains fijaj. Al-Qurtubi gives the reason the explanation is needed: a fajj may be a through-road that people travel, or it may not be. Adding subul settles it. These are not dead-end gaps in a ridge but passes that lead somewhere and are walked. The same pair comes in the reverse order in 71:20, subulan fijajan, in the words of Nuh (AS) to his people.",
            "bn": "ফিজাজ বহুবচন, একবচন ফাজ্জ। কুরতুবী আর বাগাভী দুজনেই ফাজ্জের সংজ্ঞা দেন: দুই পাহাড়ের মাঝখানের চওড়া রাস্তা। দুজনেই বলেন, সুবুলা শব্দটি ফিজাজের ব্যাখ্যা। ব্যাখ্যার দরকার কেন, কুরতুবী তা-ও বলেন। ফাজ্জ এমন রাস্তা হতে পারে যা এপার থেকে ওপারে গেছে আর মানুষ তাতে চলে, আবার এমনও হতে পারে যা কোথাও যায়নি। সুবুল শব্দ যোগ হওয়ায় প্রশ্ন মিটে যায়। এগুলো পাহাড়ের গায়ে কানাগলি নয়। এগুলো এমন গিরিপথ, যা কোথাও পৌঁছায়, আর যাতে মানুষ হাঁটে। ৭১:২০ আয়াতে নূহ (আঃ) তাঁর কওমকে যা বলেছিলেন, সেখানে এই জোড়া এসেছে উল্টো ক্রমে: সুবুলান ফিজাজা।"
          },
          {
            "en": "Qatada glosses fijaj differently. In at-Tabari's report he says they are a'lam, landmarks. At-Tabari's own gloss of the pair is masalik, ways to travel, with fajj as the singular, and he explains subul as roads, the plural of sabil. So the wide pass is understood by most as a way through and by Qatada as the sign that marks a way. A traveller in the hills needs both, the opening itself and some means of finding it, and the verse gives no reason to think either was forgotten.",
            "bn": "ফিজাজের অন্য রকম ব্যাখ্যা দেন কাতাদা। তাবারীর বর্ণনায় তিনি বলেন, ফিজাজ মানে আ'লাম, পথের নিশানা। তাবারী নিজে জোড়াটির অর্থ বলেন মাসালিক, চলাচলের পথ, যার একবচন ফাজ্জ। আর সুবুলের অর্থ বলেন রাস্তা, সাবীলের বহুবচন। তাহলে চওড়া গিরিপথকে বেশির ভাগ ব্যাখ্যাকার দেখেন পার হওয়ার পথ হিসেবে, আর কাতাদা দেখেন পথ চেনানোর নিশানা হিসেবে। পাহাড়ি এলাকার পথিকের দুটোই লাগে: খোলা পথ, আর সেই পথ খুঁজে পাওয়ার উপায়। আয়াত পড়ে মনে হওয়ার কারণ নেই যে এর কোনোটি বাদ পড়েছে।"
          },
          {
            "en": "Ibn Kathir describes what anyone can see. A mountain stands as a barrier between this land and that one, and Allah makes a gap in it, so that people pass from here to there, from region to region and from country to country. As-Sa'di draws out the mercy in it. Mountains join one another over great distances; had they stayed as they were, lofty peaks and towering summits, travel between many lands would have been cut off. So, from His wisdom and mercy, He placed between them passes, roads that are easy and not rugged.",
            "bn": "ইবন কাসীর এমন কিছুর বর্ণনা দেন যা সবাই দেখে। পাহাড় এক দেশ আর আরেক দেশের মাঝে দেয়াল হয়ে দাঁড়িয়ে থাকে। আল্লাহ তাতে একটা ফাঁক করে দেন, যাতে মানুষ এখান থেকে ওখানে যেতে পারে, এক অঞ্চল থেকে আরেক অঞ্চলে, এক দেশ থেকে আরেক দেশে। এর ভেতরের রহমতটুকু বের করে আনেন সা'দী। পাহাড়ের পর পাহাড় জুড়ে থাকে বহু দূর পর্যন্ত। সেগুলো যদি যেমন ছিল তেমনই থাকত, উঁচু উঁচু চূড়া আর খাড়া শৃঙ্গ হয়ে, তাহলে বহু জনপদের মধ্যে যোগাযোগ বন্ধ হয়ে যেত। তাই নিজের হিকমত আর রহমতে তিনি সেগুলোর মাঝে গিরিপথ রেখেছেন। সে পথ সহজ, দুর্গম নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Guided Along Two Kinds of Road",
          "bn": "দুই রকম পথের হিদায়াত"
        },
        "p": [
          {
            "en": "La'allahum yahtadun: that they may be guided. Several commentators take the guidance first as finding the way. At-Tabari: He made these passes so that they would be guided to travel through the earth. Al-Baghawi: guided to their destinations. Ibn Kathir ends his account of the gaps through the mountains with this phrase, as their purpose. As-Sa'di: that they may be guided to reach what they seek among the lands. Al-Muyassar names their livelihoods, ma'ayish, as one thing the roads lead people to.",
            "bn": "লাআল্লাহুম ইয়াহতাদূন: যাতে তারা পথ পায়। কয়েকজন তাফসীরকার এই হিদায়াতকে প্রথমে নেন রাস্তা খুঁজে পাওয়া অর্থে। তাবারী বলেন, এসব গিরিপথ তিনি বানিয়েছেন যাতে তারা পৃথিবীতে চলাফেরার পথ পায়। বাগাভী বলেন, যাতে তারা নিজেদের গন্তব্যের পথ পায়। ইবন কাসীর পাহাড়ের ফাঁকের বর্ণনা শেষ করেন এই কথাটুকু দিয়ে, ফাঁকগুলোর উদ্দেশ্য হিসেবে। সা'দী বলেন, যাতে তারা বিভিন্ন জনপদে নিজেদের চাওয়া জিনিসের কাছে পৌঁছাতে পারে। মুয়াসসার উল্লেখ করে জীবিকার কথা, মাআয়িশ, রাস্তা মানুষকে যেদিকে নিয়ে যায় তার একটি হিসেবে।"
          },
          {
            "en": "Others read a second guidance in the same words. Al-Muyassar joins it directly to the first: the roads were made in hope that creation would be guided to their livelihoods and to the oneness of their Creator. As-Sa'di likewise adds: and that they may be guided, by reasoning from this, to the oneness of the Bestower, al-Mannan. Al-Qurtubi records the reading with qila, it is said: that they be guided, by taking a lesson from it, to their religion. None of them sets the two guidances against each other.",
            "bn": "একই শব্দে কেউ কেউ দ্বিতীয় আরেকটি হিদায়াত পড়েন। মুয়াসসার প্রথমটির সঙ্গে সরাসরি একে জুড়ে দেয়। রাস্তাগুলো বানানো হয়েছে এই আশায় যে সৃষ্টি তার জীবিকার পথ পাবে, আর পাবে নিজের স্রষ্টার একত্বের পথও। সা'দীও যোগ করেন, যাতে তারা এ থেকে যুক্তি টেনে মহাদাতা আল-মান্নানের একত্বে পৌঁছাতে পারে। কুরতুবী এই ব্যাখ্যা আনেন কীলা দিয়ে, অর্থাৎ 'বলা হয়'। যাতে তারা এ থেকে শিক্ষা নিয়ে নিজেদের দ্বীনের পথ পায়। এঁদের কেউই দুই হিদায়াতকে একটির বিপরীতে আরেকটিকে দাঁড় করান না।"
          },
          {
            "en": "The same close comes in 16:15, after mountains, rivers and roads, la'allakum tahtadun, and in 43:10, after the earth made a bed with roads upon it. A road reaches its end and a traveller arrives; the verse leaves it to him whether he also arrives at the One who laid the road. No hadith is attached to this verse in the commentaries read for it, so none is quoted here. The verse is left to make its argument from mountains and passes alone, as it does.",
            "bn": "এই একই সমাপ্তি এসেছে ১৬:১৫ আয়াতে, পাহাড়, নদী আর রাস্তার কথার পর: লাআল্লাকুম তাহতাদূন। আবার ৪৩:১০ আয়াতেও, পৃথিবীকে বিছানা বানানো আর তাতে রাস্তা করে দেওয়ার পর। রাস্তা একসময় শেষ হয়, পথিক পৌঁছে যায়। কিন্তু যিনি রাস্তা বানিয়েছেন তাঁর কাছেও সে পৌঁছাল কি না, সে ভার আয়াত পথিকের উপরেই ছেড়ে দেয়। এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিতে এর সঙ্গে যুক্ত কোনো হাদীস নেই, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। আয়াত যেভাবে তার যুক্তি দাঁড় করায়, শুধু পাহাড় আর গিরিপথ দিয়ে, সেভাবেই তাকে রেখে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "What Holds Under My Feet",
          "bn": "পায়ের নিচে যা ধরে রাখে"
        },
        "p": [
          {
            "en": "The verse that follows, 21:32, turns to the sky and closes on people who turn away from its signs. The ground offers signs that are harder to miss, because they lie underfoot, and yet most people notice the steadiness of the earth only on the day it fails. This verse asks for the notice before that day: a floor that holds, a road that crosses a ridge, each placed there by the same One, with the purpose given in two words, la'allahum yahtadun.",
            "bn": "পরের আয়াত, ২১:৩২, আকাশের দিকে ফেরে, আর শেষ হয় এমন লোকদের কথায় যারা তার নিদর্শন থেকে মুখ ফিরিয়ে নেয়। মাটির নিদর্শন তো আরও কাছে, একেবারে পায়ের নিচে। তবু বেশির ভাগ মানুষ মাটির স্থিরতা টের পায় কেবল সেদিন, যেদিন তা আর স্থির থাকে না। এ আয়াত সেই দিনের আগেই খেয়াল করতে বলে। যে মেঝে ভার সয়ে যায়, যে রাস্তা পাহাড়ের শিরদাঁড়া পার হয়ে যায়, সবই একই জনের রাখা। আর উদ্দেশ্যটাও বলে দেওয়া হয়েছে দুই শব্দে: লাআল্লাহুম ইয়াহতাদূন।"
          },
          {
            "en": "For a reader, the verse leaves two questions. The first is gratitude: the steadiness I live on is not mine to make or to keep. The second is direction: every road I take ends somewhere, and the reading that finds two guidances in la'allahum yahtadun turns that into a question. Does the traveller arrive only at his town, or also at its Maker? And a ridge with a pass cut through it is a fair picture of how help often comes: not by removing the mountain, but by opening a way across it.",
            "bn": "পাঠকের সামনে আয়াত দুটি প্রশ্ন রেখে যায়। প্রথমটি শুকরিয়ার। যে স্থিরতার উপর আমি বেঁচে আছি, তা বানানো বা ধরে রাখা আমার কাজ নয়। দ্বিতীয়টি দিকের। আমার প্রতিটি রাস্তা কোথাও গিয়ে শেষ হয়। লাআল্লাহুম ইয়াহতাদূন-এ যাঁরা দুই রকম হিদায়াত দেখেছেন, তাঁদের পাঠ একে প্রশ্ন বানিয়ে দেয়: পথিক কি শুধু শহরে পৌঁছায়, নাকি শহরের স্রষ্টার কাছেও? আর যে পাহাড়ের বুক চিরে গিরিপথ গেছে, তা সাহায্য আসার এক চেনা ছবি। পাহাড় সরিয়ে দিয়ে নয়, তার ভেতর দিয়ে পথ খুলে দিয়ে।"
          }
        ]
      }
    ]
  },
  "21:33": {
    "sections": [
      {
        "h": {
          "en": "After the Guarded Ceiling",
          "bn": "সুরক্ষিত ছাদের পরে"
        },
        "p": [
          {
            "en": "Wa huwa alladhi khalaqa al-layla wa-n-nahara wa-sh-shamsa wa-l-qamar; kullun fi falakin yasbahun: and it is He who created the night and the day, and the sun and the moon; each in an orbit, swimming. The verse follows 21:32, which calls the sky a guarded ceiling and says that people turn away from its signs. Here four of those signs are named in turn, and the sentence opens on the pronoun: it is He who made them.",
            "bn": "ওয়া হুওয়াল্লাযী খালাকাল লাইলা ওয়ান নাহারা ওয়াশ শামসা ওয়াল কামার, কুল্লুন ফী ফালাকিন ইয়াসবাহূন: আর তিনিই সৃষ্টি করেছেন রাত ও দিন, সূর্য ও চাঁদ। প্রত্যেকেই এক কক্ষপথে সাঁতার কাটছে। আয়াতটি এসেছে ঠিক ২১:৩২-এর পরে। সেখানে আকাশকে বলা হয়েছে সুরক্ষিত ছাদ, আর বলা হয়েছে মানুষ তার নিদর্শন থেকে মুখ ফিরিয়ে রাখে। এখানে সেই নিদর্শনগুলোর চারটির নাম একে একে নেওয়া হলো। বাক্যের শুরুটাই 'তিনি' দিয়ে: এগুলো বানিয়েছেন তিনিই।"
          },
          {
            "en": "Ibn Kathir introduces the verse as Allah drawing attention to some of His signs. At-Tabari reads it as spoken to people at large: Allah created the night and the day for you, O people, as a blessing from Him upon you and as a proof, a sign of His great authority and of the fact that godhood belongs to Him alone, apart from everything besides Him. Night and day alternate over you, he adds, for the good of your livelihoods and of your affairs in this world and the next.",
            "bn": "ইবন কাসীর আয়াতটির ভূমিকা দেন এভাবে: আল্লাহ এখানে তাঁর কিছু নিদর্শনের দিকে মনোযোগ ফেরাচ্ছেন। তাবারী একে পড়েন সব মানুষের প্রতি সম্বোধন হিসেবে। তাঁর ভাষায়, হে মানুষ, আল্লাহ তোমাদের জন্য রাত ও দিন সৃষ্টি করেছেন। এটা তোমাদের উপর তাঁর নিয়ামত, আবার দলিলও। এ থেকে বোঝা যায় তাঁর ক্ষমতা কত বিশাল, আর ইলাহ হওয়ার হক শুধু তাঁরই, অন্য কারও নয়। তিনি আরও বলেন, রাত আর দিন পালা করে তোমাদের উপর আসে, যাতে তোমাদের জীবিকা আর দুনিয়া ও আখিরাতের কাজকর্ম ঠিকঠাক চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Stillness by Night, Company by Day",
          "bn": "রাতে প্রশান্তি, দিনে সঙ্গ"
        },
        "p": [
          {
            "en": "Ibn Kathir describes the pair in a few words: the one with its darkness and its stillness, the other with its brightness and its uns, the ease of human company. This one grows long at one time and short at another, and the other does the reverse. The Muyassar gives each its purpose: the night, so that people may rest in it, and the day, so that they may seek their living in it. Al-Qurtubi calls the verse a reminder of another blessing, worded in the same way.",
            "bn": "ইবন কাসীর জোড়াটিকে অল্প কথায় বর্ণনা করেন। একটির আছে অন্ধকার আর প্রশান্তি, অন্যটির আছে আলো আর 'উনস', মানে মানুষের সঙ্গের স্বস্তি। একটা কখনো লম্বা হয়, কখনো ছোট, আর অন্যটা হয় ঠিক উল্টো। মুয়াসসার প্রত্যেকটির উদ্দেশ্য বলে দেয়: রাত, যাতে মানুষ তাতে বিশ্রাম নেয়, আর দিন, যাতে তারা তাতে জীবিকা খোঁজে। কুরতুবী আয়াতটিকে বলেন আরেকটি নিয়ামতের কথা মনে করিয়ে দেওয়া, আর উদ্দেশ্যগুলো বলেন প্রায় একই ভাষায়।"
          },
          {
            "en": "The second pair answers the first. Al-Qurtubi says Allah made the sun the sign of the day and the moon the sign of the night, so that months, years and reckoning may be known, referring back to Surat Subhan, al-Isra'. The Muyassar words it almost identically: He created the sun as a sign for the day and the moon as a sign for the night. Two of the four created things are spans of time; the other two are the markers by which those spans are counted.",
            "bn": "দ্বিতীয় জোড়াটি প্রথম জোড়ার সঙ্গে মিলে যায়। কুরতুবী বলেন, আল্লাহ সূর্যকে করেছেন দিনের নিদর্শন আর চাঁদকে রাতের নিদর্শন, যাতে মাস, বছর আর হিসাব জানা যায়। এ প্রসঙ্গে তিনি ফিরিয়ে দেন সূরা সুবহান, অর্থাৎ বনী ইসরাঈলের আলোচনার দিকে। মুয়াসসারের কথাও প্রায় হুবহু এক: তিনি সূর্যকে সৃষ্টি করেছেন দিনের নিদর্শন করে, আর চাঁদকে রাতের নিদর্শন করে। চারটি সৃষ্টির দুটি তাই সময়ের পরিসর, আর বাকি দুটি সেই চিহ্ন, যা দিয়ে সেই পরিসর গোনা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Light Apart for Each",
          "bn": "প্রত্যেকের নিজস্ব আলো"
        },
        "p": [
          {
            "en": "Ibn Kathir dwells on the difference between the sun and the moon. The sun, he says, has a light that belongs to it alone, a falak of its own, a time apart, and a motion and course particular to it. The moon has another light of its own, another falak, another course and another measuring. He then sets beside the verse 6:96: Cleaver of the daybreak, He made the night for rest and the sun and the moon for reckoning; that is the measuring of the Almighty, the All-Knowing.",
            "bn": "সূর্য আর চাঁদের পার্থক্য নিয়ে ইবন কাসীর একটু থামেন। তিনি বলেন, সূর্যের আছে এমন আলো, যা শুধু তারই। তার আছে নিজের ফালাক, আলাদা সময়, আর নিজস্ব গতি ও চলার পথ। চাঁদেরও আছে নিজস্ব অন্য আলো, অন্য ফালাক, অন্য পথ আর অন্য পরিমাপ। এরপর তিনি আয়াতটির পাশে রাখেন ৬:৯৬: তিনি প্রভাত উন্মোচনকারী। তিনি রাতকে করেছেন বিশ্রামের সময়, আর সূর্য ও চাঁদকে হিসাবের মাধ্যম। এ হলো মহাপরাক্রমশালী, সর্বজ্ঞের নির্ধারণ।"
          },
          {
            "en": "Who is meant by kullun, each? Al-Qurtubi casts the net wide: each of the sun, the moon, the stars, the planets, the night and the day. The Muyassar keeps to the two lights named: each of them has a course in which it runs and swims and from which it does not swerve. The same closing words return at 36:40, as wa-kullun fi falakin yasbahun.",
            "bn": "'কুল্লুন', অর্থাৎ প্রত্যেকে, বলতে কারা? কুরতুবী জাল ফেলেন অনেক দূর পর্যন্ত: সূর্য, চাঁদ, নক্ষত্র, গ্রহ, রাত আর দিন, এদের প্রত্যেকে। মুয়াসসার থাকে নাম নেওয়া দুই আলোর মধ্যেই: এদের প্রত্যেকের আছে একটা পথ, যাতে সে চলে আর সাঁতার কাটে, আর সেখান থেকে একটুও সরে না। শেষের এই কথাগুলো আবার এসেছে ৩৬:৪০ আয়াতে, 'ওয়া কুল্লুন ফী ফালাকিন ইয়াসবাহূন' রূপে।"
          }
        ]
      },
      {
        "h": {
          "en": "Anything That Turns",
          "bn": "যা কিছু ঘোরে"
        },
        "p": [
          {
            "en": "The word falak comes first. At-Tabari says that in the speech of the Arabs a falak is anything that revolves, and its plural is aflak; he cites a line of rajaz verse that speaks of al-falak ad-dawwar, the turning falak. Al-Baghawi says it is anything round, and that the falka of the spindle takes its name from it: the small round weight that keeps a hand spindle turning. Al-Qurtubi traces the root to turning and names the same spindle-whorl, so called because it is round.",
            "bn": "প্রথমে 'ফালাক' শব্দটি। তাবারী বলেন, আরবদের ভাষায় ফালাক মানে যা কিছু ঘোরে, আর এর বহুবচন 'আফলাক'। সাক্ষী হিসেবে তিনি রাজায ছন্দের একটি পঙক্তি আনেন, যাতে আছে 'আল-ফালাকুদ দাওয়ার', মানে ঘূর্ণমান ফালাক। বাগাভী বলেন, ফালাক মানে যা কিছু গোল, আর টাকুর 'ফালকা' নামটাও এখান থেকেই এসেছে। ফালকা হলো সেই ছোট গোল চাকতি, যা হাতের টাকুকে ঘুরিয়ে রাখে। কুরতুবী শব্দের মূল খুঁজে পান ঘোরার অর্থে, আর সেই টাকুর চাকতির কথাই বলেন, গোল বলে যার এই নাম।"
          },
          {
            "en": "Al-Qurtubi gives an example of the word in use: a report from Ibn Mas'ud with the words: I left my horse as if it were turning in a falak. He explains that the horse, for its turning, was likened to the falak of the sky on which the stars turn. Ma'arif al-Qur'an says the word is used for a circle or anything round, sometimes for the sky, and that here it means the orbits in which the sun and moon revolve.",
            "bn": "শব্দটির ব্যবহারের একটি উদাহরণ দেন কুরতুবী। ইবন মাসঊদ (রাঃ) থেকে বর্ণিত এক কথায় আছে: আমি আমার ঘোড়াকে রেখে এলাম এমন অবস্থায়, যেন সেটা কোনো ফালাকে ঘুরছে। কুরতুবী ব্যাখ্যা দেন, ঘুরতে থাকার কারণেই ঘোড়াটিকে আকাশের সেই ফালাকের সঙ্গে তুলনা করা হয়েছে, যার উপর নক্ষত্ররা ঘোরে। মাআরিফুল কুরআন বলে, শব্দটি বৃত্ত বা যেকোনো গোল জিনিসের জন্য ব্যবহৃত হয়, কখনো আকাশের জন্যও। আর এখানে এর অর্থ সূর্য ও চাঁদের সেই কক্ষপথ, যাতে তারা ঘোরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whorl, Wave or Pole",
          "bn": "চাকতি, ঢেউ, নাকি মেরু"
        },
        "p": [
          {
            "en": "At-Tabari records that the interpreters differed over what this falak is. Mujahid, and Ibn Jurayj with him, said it is like the iron of a hand-mill; al-Qurtubi relays Mujahid with the addition that this iron is the mill's pole. Ibn Abbas, in a chain through Qabus, said it is the falak of the sky. Ad-Dahhak said the falak is the running and the speed, which al-Qurtubi gives as its course and the speed of its travel. Others said it is a wave held back, in which the sun, the moon and the stars run.",
            "bn": "তাবারী জানান, এই ফালাক আসলে কী, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ হয়েছে। মুজাহিদ বলেছেন, আর তাঁর সঙ্গে ইবন জুরাইজও, এটা যাঁতার লোহার মতো। কুরতুবী মুজাহিদের কথাটি আনেন এই সংযোজনসহ যে, এই লোহাই যাঁতার কেন্দ্রদণ্ড। কাবূসের সূত্রে ইবন আব্বাস (রাঃ) বলেছেন, এটা আকাশের ফালাক। দাহহাক বলেছেন, ফালাক মানে চলা আর দ্রুততা। কুরতুবী তাঁর কথাটি দেন এভাবে: এর চলার পথ আর চলার গতি। আরেক দল বলেছেন, এটা আটকে রাখা এক ঢেউ, যার ভেতরে সূর্য, চাঁদ আর নক্ষত্ররা চলে।"
          },
          {
            "en": "Still others, at-Tabari continues, said it is the pole around which the stars turn. Qatada said: in the falak of the sky, and in another report, it runs in the falak of the sky as you have seen. Al-Qurtubi has Qatada say the falak is a circling in the sky that turns with the stars while the sky itself stays fixed. Ibn Zayd placed it between the sky and the earth, as the courses of the stars, the sun and the moon, and recited 25:61 on the buruj set in the sky.",
            "bn": "তাবারী আরও বলেন, কেউ কেউ বলেছেন এটা সেই মেরু, যাকে ঘিরে নক্ষত্ররা ঘোরে। কাতাদা বলেছেন: আকাশের ফালাকে। আরেক বর্ণনায় তিনি বলেন, এটা আকাশের ফালাকে চলে, যেমনটা তুমি দেখছ। কুরতুবীর বর্ণনায় কাতাদার কথা এমন: ফালাক হলো আকাশের ভেতরে এক ঘূর্ণন, যা নক্ষত্রদের নিয়ে ঘোরে, অথচ আকাশ নিজে স্থির থাকে। ইবন যায়দ একে রেখেছেন আকাশ আর পৃথিবীর মাঝখানে, নক্ষত্র, সূর্য আর চাঁদের চলার পথ হিসেবে। প্রমাণ হিসেবে তিনি তিলাওয়াত করেছেন ২৫:৬১, যেখানে আকাশে স্থাপিত বুরুজের কথা আছে।"
          },
          {
            "en": "Al-Hasan is reported to have said it is a mill shaped like the whorl of a spindle; al-Baghawi explains that he means the path the stars run in is round, as a mill is round. Al-Baghawi adds al-Kalbi, the circling of the sky. Ibn Kathir glosses yasbahun as yadurun, they revolve, and gives Ibn Abbas saying they revolve as the spindle turns in its whorl. Mujahid adds that the spindle turns only with the whorl, and the whorl only with the spindle; so too the stars, the sun and the moon turn only by it, and it turns only by them.",
            "bn": "হাসান থেকে বর্ণিত আছে, এটা টাকুর চাকতির মতো দেখতে এক যাঁতা। বাগাভী ব্যাখ্যা করেন, তিনি বোঝাতে চেয়েছেন নক্ষত্ররা যে পথে চলে তা গোল, যেমন যাঁতা গোল। বাগাভী কালবীর মতও যোগ করেন: আকাশের ঘূর্ণন। ইবন কাসীর 'ইয়াসবাহূন'-এর অর্থ করেন 'ইয়াদূরূন', মানে তারা ঘোরে। তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: টাকু যেমন তার চাকতিতে ঘোরে, তারাও তেমনি ঘোরে। মুজাহিদ যোগ করেন, চাকতি ছাড়া টাকু ঘোরে না, আর টাকু ছাড়া চাকতিও না। তেমনি নক্ষত্র, সূর্য আর চাঁদ এর সাহায্যেই ঘোরে, আর এটাও ঘোরে তাদের সাহায্যেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Swimming Without Water",
          "bn": "পানি ছাড়াই সাঁতার"
        },
        "p": [
          {
            "en": "Then the verb. At-Tabari says yasbahun means yajrun, they run, and gives it from Mujahid through two chains and from Ibn Zayd. Al-Qurtubi and al-Baghawi both say they run and travel swiftly, like a swimmer in water. Al-Qurtubi cites 79:3, wa-s-sabihati sabha, by those who glide along, and notes that a horse which stretches its forelegs as it runs is called sabih, a swimmer. The Muyassar joins the two verbs: each runs in its course and swims, without swerving.",
            "bn": "এবার ক্রিয়াপদটি। তাবারী বলেন, 'ইয়াসবাহূন' মানে 'ইয়াজরূন', তারা চলে। মুজাহিদ থেকে দুই সূত্রে আর ইবন যায়দ থেকে তিনি এ অর্থ বর্ণনা করেন। কুরতুবী ও বাগাভী দুজনেই বলেন, তারা চলে আর দ্রুত এগিয়ে যায়, পানিতে সাঁতারুর মতো। কুরতুবী প্রমাণ আনেন ৭৯:৩ থেকে, 'ওয়াস সাবিহাতি সাবহা', শপথ তাদের যারা সাঁতরে চলে। তিনি আরও জানান, যে ঘোড়া দৌড়ানোর সময় সামনের পা টানটান করে বাড়িয়ে দেয়, তাকে বলে 'সাবিহ', সাঁতারু। মুয়াসসার দুটি ক্রিয়াকে একসঙ্গে আনে: প্রত্যেকে নিজের পথে চলে আর সাঁতার কাটে, একটুও না সরে।"
          },
          {
            "en": "The grammar raises a question. Yasbahun ends in the masculine plural used for rational beings, though the sun and the moon are not. The sources explain the form, not the number; none says why a plural stands where two are named. At-Tabari answers that the report about them was cast in the form used for the children of Adam, with waw and nun, rather than yasbahna or tasbahu, just as 12:4 says of the sun and moon, I saw them prostrating to me. Prostration is a human act, he says, and once they were described with human acts, the report about them ran as it runs about humans.",
            "bn": "ব্যাকরণ এখানে একটা প্রশ্ন তোলে। 'ইয়াসবাহূন' শব্দের শেষে আছে বুদ্ধিমান সত্তার জন্য ব্যবহৃত পুংলিঙ্গ বহুবচনের রূপ, অথচ সূর্য-চাঁদ তো বুদ্ধিমান সত্তা নয়। সূত্রগুলো ব্যাখ্যা দেয় রূপের, সংখ্যার নয়: নাম তো দুটির, তবু বহুবচন কেন, তা কেউ বলেননি। তাবারী জবাব দেন, তাদের সম্পর্কে খবরটি দেওয়া হয়েছে আদম সন্তানদের বেলায় যে রূপ চলে সেই রূপে, ওয়াও আর নূন দিয়ে। 'ইয়াসবাহনা' বা 'তাসবাহু' বলা হয়নি। ঠিক যেমন ১২:৪ আয়াতে সূর্য ও চাঁদ সম্পর্কে বলা হয়েছে, আমি দেখলাম তারা আমাকে সিজদা করছে। তাঁর ব্যাখ্যা, সিজদা মানুষের কাজ। সূর্য-চাঁদকে যখন মানুষের মতো কাজে বর্ণনা করা হলো, তখন তাদের খবরও মানুষের খবরের নিয়মেই এল।"
          },
          {
            "en": "Al-Baghawi gives the same reason: the verse ascribed to them acts of rational beings, running and swimming. Al-Qurtubi relays Sibawayh's view that, having reported of them an act of the rational and placed them in obedience at the rank of the rational, the verse speaks of them as of the rational; al-Farra' said much the same. Al-Kisa'i explained it instead as the verse's end-rhyme, as 54:44 says nahnu jami'un muntasir rather than muntasirun. A further view, also in al-Qurtubi, gives the running to the falak itself and only ascribes it to them.",
            "bn": "বাগাভীও একই কারণ দেন: আয়াতটি তাদের উপর বুদ্ধিমান সত্তার কাজ আরোপ করেছে, চলা আর সাঁতার কাটা। কুরতুবী সীবাওয়াইহের মত বর্ণনা করেন: আয়াত যখন তাদের সম্পর্কে বুদ্ধিমানের কাজের খবর দিল, আর আনুগত্যে তাদের বসাল বুদ্ধিমানের আসনে, তখন তাদের কথা বলল বুদ্ধিমানের মতো করেই। ফাররাও প্রায় একই কথা বলেছেন। কিসাঈ ব্যাখ্যা দেন অন্যভাবে: এটা আয়াতের শেষের অন্ত্যমিলের জন্য। যেমন ৫৪:৪৪ আয়াতে বলা হয়েছে 'নাহনু জামীউন মুনতাসির', 'মুনতাসিরূন' নয়। কুরতুবীতে আরেকটি মতও আছে: চলাটা আসলে ফালাকের, তাদের দিকে শুধু সম্পর্কিত করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Saying Only What He Said",
          "bn": "তিনি যা বলেছেন, শুধু ততটুকু"
        },
        "p": [
          {
            "en": "At-Tabari closes the list with a ruling on it. The right course, he says, is to say as Allah said. The falak may be like the iron of the mill, as Mujahid said, or the mill-wheel, as is reported from al-Hasan; it may be a wave held back, or the pole of the sky, since in Arabic a falak is anything that turns. There is no evidence in the Book of Allah, nor in a report from the Messenger ﷺ, nor from anyone whose word settles the matter, to show which it is.",
            "bn": "তালিকা শেষ করে তাবারী এ নিয়ে নিজের সিদ্ধান্ত দেন। তিনি বলেন, সঠিক পথ হলো আল্লাহ যেমন বলেছেন তেমনই বলা। ফালাক হতে পারে যাঁতার লোহার মতো, যেমন মুজাহিদ বলেছেন। হতে পারে যাঁতার চাকা, যেমন হাসান থেকে বর্ণিত। হতে পারে আটকে রাখা ঢেউ, কিংবা আকাশের মেরু। কারণ আরবিতে যা কিছু ঘোরে তাকেই ফালাক বলে। কিন্তু এর কোনটি ঠিক, তা দেখানোর মতো প্রমাণ আল্লাহর কিতাবে নেই, রাসূল ﷺ থেকে কোনো বর্ণনায় নেই, এমন কারও কাছ থেকেও নেই যাঁর কথায় বিষয়টির নিষ্পত্তি হয়ে যায়।"
          },
          {
            "en": "So, at-Tabari concludes, the duty is to say what He said and to keep silent about what we have no knowledge of, and he renders the clause: the sun and the moon, each of them in something that turns, swimming. Al-Qurtubi goes further. What he calls most correct is that the planets run in the falak, in seven spheres beneath the layered heavens: the moon in the lowest, then Mercury, Venus, the sun, Mars, Jupiter and Saturn, with the sphere of the zodiac eighth and the greatest sphere ninth. He ends his list with: and Allah knows best.",
            "bn": "তাই তাবারীর সিদ্ধান্ত, কর্তব্য হলো তিনি যা বলেছেন তা-ই বলা, আর যে বিষয়ে আমাদের জ্ঞান নেই সে বিষয়ে চুপ থাকা। বাক্যটির অর্থ তিনি করেন এভাবে: সূর্য ও চাঁদ, এদের প্রত্যেকে এমন কিছুতে সাঁতার কাটছে, যা ঘোরে। কুরতুবী আরও এগিয়ে যান। তাঁর মতে সবচেয়ে সঠিক কথা হলো, গ্রহগুলো ফালাকে চলে, আর স্তরে স্তরে সাজানো আসমানের নিচে আছে সাতটি ফালাক। সবচেয়ে নিচেরটিতে চাঁদ, তারপর বুধ, শুক্র, সূর্য, মঙ্গল, বৃহস্পতি ও শনি। অষ্টমটি রাশিচক্রের ফালাক, নবমটি সবচেয়ে বড় ফালাক। তালিকার শেষে তিনি বলেন: আর আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Ma'arif al-Qur'an says the Qur'anic words do not specify where in space the orbits lie, then adds that space research places them far below the sky, and that the verse apparently indicates the sun also moves in an orbit, which it says modern research has come to accept. These are each work's own claims; this article takes no position on astronomy, old or new. What every source fetched here shares is smaller and firmer: the four are created, they move, and their moving is round and ordered.",
            "bn": "মাআরিফুল কুরআন বলে, কক্ষপথগুলো মহাশূন্যের ঠিক কোথায়, কুরআনের শব্দ তা নির্দিষ্ট করে বলেনি। এরপর যোগ করে, মহাকাশ গবেষণা এগুলোর অবস্থান দেখিয়েছে আকাশের অনেক নিচে। আরও বলে, আয়াতটি বাহ্যত ইঙ্গিত দেয় সূর্যও এক কক্ষপথে চলে, আর আধুনিক গবেষণা নাকি এখন তা মেনে নিয়েছে। এগুলো প্রত্যেক গ্রন্থের নিজস্ব দাবি, তাদের দাবি হিসেবেই এখানে আনা হলো। প্রাচীন বা আধুনিক, কোনো জ্যোতির্বিদ্যা নিয়েই এ লেখা কোনো অবস্থান নেয় না। এখানে আনা সব সূত্র যে কথায় একমত, তা ছোট কিন্তু দৃঢ়: এই চারটি সৃষ্ট, এরা চলে, আর এদের চলা গোলাকার ও সুশৃঙ্খল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Course Set to End",
          "bn": "যে পথের শেষ আছে"
        },
        "p": [
          {
            "en": "As-Sa'di's comment, given on 21:32 and filed with this verse as well, reads the signs of the sky together: its sun and its moon, from which night and day arise, both always swimming in their falak, and the stars likewise. Through these, he says, the servants' benefits come about: heat and cold and the seasons; knowing the reckoning of their worship and their dealings; resting in their nights, and going out in their days to work for their living.",
            "bn": "সা'দীর আলোচনাটি ২১:৩২ আয়াতের উপর, আর এ আয়াতের সঙ্গেও সেটিই রাখা হয়েছে। তিনি আকাশের নিদর্শনগুলো একসঙ্গে পড়েন: তার সূর্য আর চাঁদ, যাদের থেকে রাত ও দিনের জন্ম, যারা সব সময় নিজেদের ফালাকে সাঁতার কাটছে, আর তেমনি নক্ষত্ররাও। তিনি বলেন, এদের মাধ্যমেই বান্দাদের কল্যাণ সাধিত হয়। গরম আর ঠান্ডা আসে, ঋতু বদলায়। তারা নিজেদের ইবাদত আর লেনদেনের হিসাব জানতে পারে। রাতে তারা বিশ্রাম নেয়, আর দিনে বেরিয়ে পড়ে জীবিকার খোঁজে।"
          },
          {
            "en": "Then he draws the conclusion. Whoever reflects on these and looks closely, he says, will judge without doubt that Allah set them for a known time, to an appointed term; after it they will pass away and fade. He who brought them into being will end them, and He who set them moving will make them still. Those charged with duty will move to another abode and find their deeds repaid in full. This world is a farm for the lasting home, a traveller's halt and not a place to stay.",
            "bn": "এরপর তিনি সিদ্ধান্তে পৌঁছান। তাঁর কথায়, যে এগুলো নিয়ে চিন্তা করে আর মনোযোগ দিয়ে দেখে, সে নিঃসন্দেহে বুঝবে, আল্লাহ এদের রেখেছেন এক জানা সময়ের জন্য, এক নির্ধারিত মেয়াদ পর্যন্ত। তারপর এরা বিলীন হবে, মিলিয়ে যাবে। যিনি এদের অস্তিত্ব দিয়েছেন, তিনিই এদের শেষ করবেন। যিনি এদের চালু করেছেন, তিনিই এদের থামিয়ে দেবেন। আর যাদের উপর দায়িত্ব আছে, তারা চলে যাবে অন্য এক ঘরে, সেখানে নিজেদের আমলের পূর্ণ প্রতিদান পাবে। এ দুনিয়া স্থায়ী ঘরের জন্য এক খেত, মুসাফিরের এক বিরতিস্থল, থেকে যাওয়ার জায়গা নয়।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a hadith to it. The verse itself asks only for a look: at the dark and the light, at the two lamps and their courses, and at the One who made them all. The verse before named the failure, turning away, and the one after, 21:34, turns to death, since no human before was granted eternity. Between the two, every night that falls and every morning that breaks brings the same sign back to anyone willing to look up.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। আয়াতটি নিজে শুধু একবার তাকাতে বলে: অন্ধকার আর আলোর দিকে, দুই প্রদীপ আর তাদের পথের দিকে, আর যিনি এ সবকিছু বানিয়েছেন তাঁর দিকে। আগের আয়াত ব্যর্থতাটির নাম বলে দিয়েছে: মুখ ফিরিয়ে নেওয়া। পরের আয়াত, ২১:৩৪, মৃত্যুর দিকে ফেরে, কারণ এর আগে কোনো মানুষকে চিরস্থায়ী জীবন দেওয়া হয়নি। এ দুইয়ের মাঝখানে প্রতিটা রাত নামা আর প্রতিটা ভোর হওয়া একই নিদর্শন ফিরিয়ে আনে, যে মাথা তুলে দেখতে চায় তার জন্য।"
          }
        ]
      }
    ]
  },
  "21:35": {
    "sections": [
      {
        "h": {
          "en": "Outliving the Messenger",
          "bn": "রসূলের পরে বেঁচে থাকার আশা"
        },
        "p": [
          {
            "en": "Kullu nafsin dha'iqatu-l-mawt, wa nablukum bish-sharri wal-khayri fitnatan, wa ilayna turja'un: every soul will taste death, and We test you with evil and with good as a trial, and to Us you will be returned. The verse completes a thought begun in 21:34: We did not grant any human before you eternity, so if you die, will they live forever? At-Tabari reads the address as to the Prophet ﷺ: no descendant of Adam was kept forever in this world before you, so you too must die, as Our messengers died before you.",
            "bn": "কুল্লু নাফসিন যাইকাতুল মাওত, ওয়া নাবলূকুম বিশ-শাররি ওয়াল-খাইরি ফিতনাতান, ওয়া ইলাইনা তুরজাঊন: প্রত্যেক প্রাণ মৃত্যুর স্বাদ নেবে, আর আমি তোমাদের মন্দ ও ভালো দিয়ে পরীক্ষা করি যাচাই হিসেবে, আর আমার কাছেই তোমাদের ফিরিয়ে আনা হবে। কথাটা শুরু হয়েছিল ২১:৩৪-এ: তোমার আগে কোনো মানুষকে আমি চিরস্থায়ী করিনি, তাহলে তুমি মারা গেলে তারা কি চিরকাল থাকবে? তাবারীর মতে সম্বোধন নবী ﷺ-কে। তোমার আগে আদমসন্তানের কাউকে দুনিয়ায় চিরকাল রাখা হয়নি। কাজেই আমার আগের রসূলরা যেমন মারা গেছেন, তোমাকেও তেমনি মৃত্যুবরণ করতে হবে।"
          },
          {
            "en": "Who are they? At-Tabari names them: the polytheists. Will they live on in this world after you? Not so; they will die in any case, whether you live or die. Ibn Kathir says they hope to live on after him, and that will not be, for everything passes away; he cites 55:26 and 55:27, all that is on the earth perishes, and the Face of your Lord, full of majesty and honour, remains. Then, he writes, for this reason Allah said: every soul will taste death. Verse 35 is the general rule from which the answer to verse 34 follows.",
            "bn": "‘তারা’ কারা? তাবারী বলেন, মুশরিকরা। তুমি চলে গেলে তারা কি দুনিয়ায় চিরকাল থেকে যাবে? তা নয়। তুমি বাঁচো বা মারা যাও, তারা মরবেই। ইবন কাসীর লেখেন, তারা আশা করে তাঁর পরেও বেঁচে থাকবে, কিন্তু তা হবার নয়, সবকিছুই ফুরিয়ে যাবে। প্রমাণ হিসেবে তিনি আনেন ৫৫:২৬ ও ৫৫:২৭: পৃথিবীর ওপর যা আছে সবই নশ্বর, আর থেকে যাবে তোমার রবের চেহারা, যিনি মহিমাময় ও মহানুভব। তারপর তিনি বলেন, এ কারণেই আল্লাহ বললেন: প্রত্যেক প্রাণ মৃত্যুর স্বাদ নেবে। অর্থাৎ ৩৫ নম্বর আয়াত সেই সাধারণ নিয়ম, যা থেকে ৩৪ নম্বরের জবাব বেরিয়ে আসে।"
          },
          {
            "en": "Al-Qurtubi gives an occasion for 21:34, without a chain: it came down when they said, we are waiting for the blows of fate to overtake Muhammad. The polytheists, he explains, rejected his prophethood, calling him a poet and hoping he would die as the poet of such-and-such a clan had died. The reply, in his words: prophets died before you, and Allah took charge of His religion with help and protection, and so We will guard your religion and your law. He quotes al-Farra' that the fa' answers their saying he will die, and concludes: there is no gloating over death.",
            "bn": "কুরতুবী ২১:৩৪-এর একটি প্রেক্ষাপট দেন, কোনো সনদ ছাড়া: আয়াতটি নাযিল হয় যখন তারা বলেছিল, আমরা মুহাম্মাদের ওপর কালের আঘাত নেমে আসার অপেক্ষায় আছি। তাঁর ব্যাখ্যায়, মুশরিকরা তাঁর নবুওয়াত মানত না। বলত, সে একজন কবি, অমুক গোত্রের কবি যেমন মারা গেছে, সে-ও হয়তো তেমনি মারা যাবে। জবাবটা কুরতুবীর ভাষায়: তোমার আগেও নবীরা মারা গেছেন, আর আল্লাহ সাহায্য ও হেফাজত দিয়ে নিজ দ্বীনের ভার নিয়েছেন। তেমনি আমি তোমার দ্বীন ও শরীয়ত রক্ষা করব। তিনি ফাররার মত আনেন যে ‘ফা’ অব্যয়টি তাদের ‘সে মারা যাবে’ কথার জবাব। তারপর তাঁর সিদ্ধান্ত: মৃত্যু নিয়ে উল্লাসের কিছু নেই।"
          },
          {
            "en": "Ibn Kathir opens his comment on 21:35 with two lines of verse reported from al-Shafi'i: men wished that I would die, and if I die, that is a road on which I am not alone; so tell whoever hopes for the opposite of what has passed, make ready for another like it, as if it has already come. The taunters in these verses are a group the Qur'an condemns. The verse describes what it describes about them and licenses nothing against any living person or community. Its edge turns on anyone who counts on outliving someone else.",
            "bn": "২১:৩৫-এর আলোচনা ইবন কাসীর শুরু করেন শাফিঈর নামে বর্ণিত দুটি কবিতার চরণ দিয়ে: কিছু লোক চেয়েছে আমি যেন মরি। মরলে তো এমন পথেই যাব, যে পথে আমি একা নই। যে অতীতের উল্টোটা আশা করে, তাকে বলে দাও: এমনই আরেকটির জন্য তৈরি হও, যেন তা এসেই গেছে। এ আয়াতগুলোর উপহাসকারীরা এমন এক দল, যাদের কুরআন নিন্দা করেছে। আয়াতটি তাদের সম্পর্কে যা বলে কেবল তা-ই বর্ণনা করে, কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। এর ধার বরং তার দিকে ফেরে, যে অন্য কারও চেয়ে বেশি দিন বাঁচার হিসাব কষে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Soul a Taster",
          "bn": "প্রতিটি প্রাণ স্বাদ নেবে"
        },
        "p": [
          {
            "en": "At-Tabari glosses the first clause closely: every breathing soul among His creatures, grappling with the choking pangs of death and swallowing its cup. The Arabic uses a participle, dha'iqa, a taster of death, and his two glosses keep that shape. The Muyassar adds the word that rules out exceptions: inevitably, however long it is given to live in this world. As-Sa'di says the sentence takes in the souls of all creatures, and calls death a cup that must be drunk, however long the servant's span runs and however many years he is given.",
            "bn": "প্রথম বাক্যাংশের ব্যাখ্যায় তাবারী খুব কাছ থেকে দেখেন: তাঁর সৃষ্টির প্রতিটি শ্বাসধারী প্রাণ মৃত্যুর দম-আটকানো যন্ত্রণার সঙ্গে লড়বে, আর তার পেয়ালা গিলবে। আরবিতে শব্দটি কর্তৃবাচক বিশেষ্য, যাইকাহ, অর্থাৎ মৃত্যুর স্বাদ গ্রহণকারী। তাবারীর দুটি ব্যাখ্যাও সেই গড়ন ধরে রাখে। মুয়াসসার এমন একটি শব্দ যোগ করে যা কোনো ব্যতিক্রম রাখে না: অনিবার্যভাবে, দুনিয়ায় যত দীর্ঘ আয়ুই পাক। সা'দী বলেন, বাক্যটি সব সৃষ্টির প্রাণকে শামিল করে। মৃত্যুকে তিনি বলেন এমন পেয়ালা, যা পান করতেই হবে, বান্দার মেয়াদ যত লম্বাই হোক, যত বছরই সে বাঁচুক।"
          },
          {
            "en": "The same opening sentence stands at the head of 3:185, and al-Qurtubi simply points back there: it was treated under Al 'Imran. That verse goes on to wages paid in full on the Day of Resurrection, and 29:57 follows it only with the return to Us. Here two clauses follow, and the middle one appears in neither: We test you with evil and with good. Death is named first, and then the test that fills the time until it arrives.",
            "bn": "এই একই প্রথম বাক্য ৩:১৮৫ আয়াতের শুরুতেও আছে। কুরতুবী তাই শুধু সেদিকে ইশারা করেন: আলে ইমরানে এর আলোচনা হয়ে গেছে। সে আয়াত এগিয়ে যায় কিয়ামতের দিন পুরো পারিশ্রমিক বুঝিয়ে দেওয়ার কথায়। ২৯:৫৭ আয়াতে এর পরে আছে শুধু আমার কাছে ফেরার কথা। এখানে পরে আসে দুটি বাক্যাংশ, আর মাঝেরটি ওই দুই আয়াতের কোনোটিতেই নেই: আমি তোমাদের মন্দ ও ভালো দিয়ে পরীক্ষা করি। প্রথমে মৃত্যুর উল্লেখ, তারপর সেই পরীক্ষার, যা মৃত্যু আসা পর্যন্ত সময়টা ভরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Souls Are Meant",
          "bn": "কোন কোন প্রাণের কথা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, citing Ruh al-Ma'ani, takes soul here to mean the living things of the earth, not the angels, and reports a disagreement it does not settle. Some say every living thing, of the earth or of the heavens, will die, even if only for a moment. Others hold that the angels, and the hur and ghilman of Paradise, are excluded from the general rule. Ma'arif closes the point with only God knows best, and the question is left there.",
            "bn": "মাআরিফুল কুরআন রূহুল মাআনীর বরাতে বলে, এখানে প্রাণ মানে পৃথিবীর জীবন্ত সৃষ্টি, ফেরেশতারা নয়। সঙ্গে একটি মতভেদের কথাও জানায়, যার মীমাংসা সে করে না। কেউ বলেন, পৃথিবীর হোক বা আসমানের, প্রতিটি জীবন্ত সত্তাই মারা যাবে, ক্ষণিকের জন্য হলেও। অন্যদের মতে ফেরেশতারা এবং জান্নাতের হুর ও গিলমান এই সাধারণ নিয়মের বাইরে। মাআরিফ প্রসঙ্গটি শেষ করে ‘আল্লাহই ভালো জানেন’ বলে, আর প্রশ্নটা সেখানেই থেকে যায়।"
          },
          {
            "en": "Two commentators draw a narrower conclusion about one human figure. Ibn Kathir, on 21:34, reports that the scholars who held that al-Khidr (AS) died and is not alive today argued from this passage, since he was human, whether a saint, a prophet or a messenger. As-Sa'di, on 21:35, is blunter: the verse shows the falsity of the claim that al-Khidr remains alive, kept forever in this world. It is a claim without evidence, he says, and it contradicts the proofs of the law.",
            "bn": "দুজন তাফসীরকার একজন নির্দিষ্ট মানুষ সম্পর্কে আরও সরু একটি সিদ্ধান্ত টানেন। ইবন কাসীর ২১:৩৪-এর আলোচনায় জানান, যে আলিমরা মনে করেন খিযির (আঃ) মারা গেছেন এবং আজ আর জীবিত নেই, তাঁরা এ আয়াত থেকেই দলিল নেন। কারণ তিনি মানুষ ছিলেন, ওলি হোন, নবী হোন বা রসূল। সা'দী ২১:৩৫-এর আলোচনায় আরও স্পষ্ট: খিযির এখনো বেঁচে আছেন, দুনিয়ায় চিরকাল থাকবেন, এই দাবি যে বাতিল, আয়াতটি তা দেখিয়ে দেয়। তাঁর ভাষায়, এ এমন কথা যার কোনো দলিল নেই, আর শরীয়তের দলিলের সঙ্গে তা সাংঘর্ষিক।"
          }
        ]
      },
      {
        "h": {
          "en": "From Fortune to Choice",
          "bn": "ভাগ্য থেকে বাছাই পর্যন্ত"
        },
        "p": [
          {
            "en": "Wa nablukum bish-sharri wal-khayri: and We test you with evil and with good. At-Tabari defines both words. Evil is hardship, al-shidda, with which We try you; good is ease, plenty and well-being, with which We put you to the test. Al-Baghawi gives three pairs, hardship and ease, health and sickness, wealth and poverty, and adds, under the words it is said, a wider reading: with what you love and what you dislike. At-Tabari reports that wider reading from Ibn Zayd: We test them with what they love and with what they hate.",
            "bn": "ওয়া নাবলূকুম বিশ-শাররি ওয়াল-খাইরি: আর আমি তোমাদের মন্দ ও ভালো দিয়ে পরীক্ষা করি। তাবারী দুটি শব্দেরই সংজ্ঞা দেন। মন্দ হলো কষ্ট, আশ-শিদ্দাহ, যা দিয়ে আমি তোমাদের যাচাই করি। ভালো হলো স্বাচ্ছন্দ্য, প্রাচুর্য ও সুস্থতা, যা দিয়ে আমি তোমাদের পরীক্ষায় ফেলি। বাগাভী তিনটি জোড়া দেন: কষ্ট ও স্বাচ্ছন্দ্য, সুস্থতা ও অসুস্থতা, সচ্ছলতা ও দারিদ্র্য। তারপর ‘বলা হয়’ বলে আরও বিস্তৃত একটি পাঠ যোগ করেন: যা তোমরা ভালোবাসো আর যা অপছন্দ করো, তা দিয়ে। এই বিস্তৃত পাঠ তাবারী বর্ণনা করেন ইবন যায়দ থেকে: আমি তাদের পরীক্ষা করি যা তারা ভালোবাসে আর যা তারা ঘৃণা করে তা দিয়ে।"
          },
          {
            "en": "The longest gloss is a report from Ibn 'Abbas through 'Ali ibn Abi Talha, carried by both at-Tabari and Ibn Kathir: We test you with hardship and ease, health and sickness, wealth and poverty, the lawful and the forbidden, obedience and disobedience, guidance and misguidance. The list starts with fortune and ends with choices. Al-Qurtubi also names the lawful and the forbidden. The Muyassar sets the two halves side by side: life itself is a test by obligations, commanded and forbidden, and by changing states, good and bad.",
            "bn": "সবচেয়ে দীর্ঘ ব্যাখ্যাটি আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনা, তাবারী ও ইবন কাসীর দুজনেই যা এনেছেন: আমি তোমাদের পরীক্ষা করি কষ্ট ও স্বাচ্ছন্দ্য, সুস্থতা ও অসুস্থতা, সচ্ছলতা ও দারিদ্র্য, হালাল ও হারাম, আনুগত্য ও নাফরমানি, হিদায়াত ও গোমরাহি দিয়ে। তালিকার শুরু ভাগ্যে যা আসে তা দিয়ে, শেষ মানুষ যা বেছে নেয় তা দিয়ে। কুরতুবীও হালাল ও হারামের কথা বলেন। মুয়াসসার দুটি দিক পাশাপাশি রাখে: জীবনটাই এক পরীক্ষা, আদেশ ও নিষেধের দায়িত্ব দিয়ে, আর ভালো-মন্দ অবস্থার ওলটপালট দিয়ে।"
          },
          {
            "en": "As-Sa'di widens the pairs again: good and evil, wealth and poverty, honour and humiliation, life and death, a trial from Him to see which of them is best in deed, and who falls at the places of trial and who comes through. Read together, the commentators make the test cover both what happens to a person and what is put in front of him: a hardship to bear, a blessing to use well, a lawful thing to take and a forbidden thing to leave.",
            "bn": "সা'দী জোড়াগুলো আরও বাড়ান: ভালো ও মন্দ, সচ্ছলতা ও দারিদ্র্য, সম্মান ও অপমান, জীবন ও মৃত্যু। এ তাঁর পক্ষ থেকে পরীক্ষা, কে আমলে সবচেয়ে ভালো তা দেখার জন্য, আর দেখার জন্য ফিতনার জায়গায় কে পা পিছলে পড়ে আর কে বেঁচে যায়। তাফসীরকারদের কথা একসঙ্গে পড়লে পরীক্ষা দুই দিকই ঢেকে নেয়: মানুষের ওপর যা ঘটে, আর তার সামনে যা রাখা হয়। সইবার মতো কষ্ট, ঠিকভাবে কাজে লাগানোর মতো নিয়ামত, গ্রহণ করার মতো হালাল আর ছেড়ে দেওয়ার মতো হারাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Bala' and Fitnah",
          "bn": "বালা আর ফিতনা"
        },
        "p": [
          {
            "en": "The clause ends on fitnatan. Al-Qurtubi notes its grammar: it is a verbal noun not built on the verb's own wording. The verb nablu and the noun fitnah come from different roots, yet the noun stands as the verb's own object in meaning, We test you with a testing. Qatada, in at-Tabari, splits the pair between the two words: We test you with evil as bala', and with good as fitnah. Ibn 'Abbas, in another report at-Tabari carries through Ibn Jurayj, does not split them: with ease and with hardship, and both of them are bala'.",
            "bn": "বাক্যাংশটি শেষ হয় ফিতনাতান শব্দে। কুরতুবী এর ব্যাকরণ লক্ষ করেন: এটি এমন মাসদার, যা ক্রিয়ার নিজের শব্দ থেকে গড়া নয়। নাবলূ ক্রিয়া এক ধাতুর, ফিতনা আরেক ধাতুর। তবু অর্থের দিক থেকে বিশেষ্যটি ক্রিয়ারই নিজস্ব কর্ম হয়ে দাঁড়ায়, যেন বলা হচ্ছে: আমি তোমাদের পরীক্ষার মতো পরীক্ষা করি। তাবারীর বর্ণনায় কাতাদা জোড়াটি দুই শব্দে ভাগ করেন: মন্দ দিয়ে আমি তোমাদের পরীক্ষা করি বালা হিসেবে, আর ভালো দিয়ে ফিতনা হিসেবে। ইবন জুরাইজের সূত্রে তাবারীর আনা আরেক বর্ণনায় ইবন আব্বাস (রাঃ) এমন ভাগ করেন না: স্বাচ্ছন্দ্য দিয়ে আর কষ্ট দিয়ে, আর দুটোই বালা।"
          },
          {
            "en": "That report also names ease before hardship, the reverse of the verse. None of the commentators read here explains why the verse puts evil first. Ibn Kathir keeps its order, calamities at one time and blessings at another, and Ibn Jurayj's report reverses it without remark. What they agree on is the point of the clause: the two are one examination. Al-Baghawi defines fitnah here simply as ibtila', a trial, so that it may be seen how you give thanks in what you love and how you endure in what you dislike.",
            "bn": "ওই বর্ণনায় স্বাচ্ছন্দ্যের নাম আসে কষ্টের আগে, আয়াতের ঠিক উল্টো ক্রমে। আয়াত কেন মন্দকে আগে রেখেছে, এখানে পড়া তাফসীরকারদের কেউ তার ব্যাখ্যা দেন না। ইবন কাসীর আয়াতের ক্রমই রাখেন: কখনো বিপদ দিয়ে, কখনো নিয়ামত দিয়ে। আর ইবন জুরাইজের বর্ণনা কোনো মন্তব্য ছাড়াই ক্রমটা উল্টে দেয়। যে কথায় সবাই একমত, তা হলো বাক্যাংশটির মূল বক্তব্য: দুটি মিলে একটিই পরীক্ষা। বাগাভী এখানে ফিতনার অর্থ করেন সোজা ইবতিলা, অর্থাৎ পরীক্ষা। যাতে দেখা যায়, যা ভালোবাসো তাতে তোমরা কেমন শোকর করো, আর যা অপছন্দ করো তাতে কেমন সবর করো।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks, the Harder Half",
          "bn": "শোকরই কঠিন অর্ধেক"
        },
        "p": [
          {
            "en": "Every gloss names the answer the test asks for. Ibn Kathir: to see who gives thanks and who is ungrateful, who is patient and who despairs. Ibn Zayd, in at-Tabari: to see how their gratitude is in what they love and their patience in what they hate. Al-Qurtubi: so We see how your thanks and your patience are. Ease, then, is not a pause between trials. On these readings it is the half of the trial that is answered with gratitude, as hardship is the half answered with patience.",
            "bn": "প্রতিটি ব্যাখ্যাই বলে দেয় পরীক্ষাটা কী উত্তর চায়। ইবন কাসীর: কে শোকর করে আর কে অকৃতজ্ঞ হয়, কে সবর করে আর কে হতাশ হয়ে পড়ে, তা দেখার জন্য। তাবারীর বর্ণনায় ইবন যায়দ: যা তারা ভালোবাসে তাতে তাদের শোকর কেমন, আর যা ঘৃণা করে তাতে তাদের সবর কেমন, তা দেখার জন্য। কুরতুবী: যাতে আমি দেখি তোমাদের শোকর আর সবর কেমন। তাহলে স্বাচ্ছন্দ্য দুই পরীক্ষার মাঝের বিরতি নয়। এসব ব্যাখ্যা অনুযায়ী তা পরীক্ষারই সেই অর্ধেক, যার উত্তর শোকর, যেমন কষ্ট সেই অর্ধেক, যার উত্তর সবর।"
          },
          {
            "en": "Ma'arif al-Qur'an presses the point further. It takes evil to include illness, grief, pain and poverty, and good to mean health, happiness, comfort and abundance, and reports that the wise have said it is harder to stay steadfast in thanking Allah for His gifts than to persevere in hardship. It cites, from Ruh al-Ma'ani, a saying of 'Umar (RA): we were tested with hardship and we were patient, and we were tested with ease and we were not patient. That means, Ma'arif explains, that they could not offer gratitude to Allah as was due.",
            "bn": "মাআরিফুল কুরআন কথাটাকে আরও এগিয়ে নেয়। তার মতে মন্দের মধ্যে পড়ে অসুখ, দুঃখ, যন্ত্রণা ও দারিদ্র্য, আর ভালো মানে সুস্থতা, আনন্দ, আরাম ও প্রাচুর্য। সে জানায়, জ্ঞানীরা বলেছেন, কষ্টে সবর করার চেয়ে আল্লাহর দানের জন্য অবিচলভাবে শোকর করে যাওয়া বেশি কঠিন। রূহুল মাআনীর বরাতে সে উমর (রাঃ)-এর একটি উক্তি আনে: কষ্ট দিয়ে আমাদের পরীক্ষা করা হলো, আমরা সবর করলাম। স্বাচ্ছন্দ্য দিয়ে পরীক্ষা করা হলো, আমরা সবর করতে পারলাম না। মাআরিফের ব্যাখ্যায় এর মানে, আল্লাহর যেমন শোকর প্রাপ্য, তেমন শোকর তাঁরা আদায় করতে পারেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Returned to Be Repaid",
          "bn": "ফেরা প্রতিদানের জন্য"
        },
        "p": [
          {
            "en": "Wa ilayna turja'un: and to Us you will be returned. Every commentator read here takes the return as a return for recompense. At-Tabari: they are brought back to Us and repaid for their deeds, the good of them and the bad. Ibn Kathir: We will requite you for your deeds. Al-Qurtubi: for the recompense of deeds. The Muyassar: the final return is to Allah alone, for the reckoning and the recompense. The verb is passive. The return is not something a person chooses, and no one is left out of it.",
            "bn": "ওয়া ইলাইনা তুরজাঊন: আর আমার কাছেই তোমাদের ফিরিয়ে আনা হবে। এখানে পড়া প্রত্যেক তাফসীরকার এই ফেরাকে প্রতিদানের জন্য ফেরা হিসেবেই বোঝেন। তাবারী: তাদের আমার কাছে ফিরিয়ে আনা হবে, আর তাদের আমলের প্রতিদান দেওয়া হবে, ভালো আমলেরও, মন্দ আমলেরও। ইবন কাসীর: আমি তোমাদের আমলের প্রতিফল দেব। কুরতুবী: আমলের প্রতিদানের জন্য। মুয়াসসার: শেষ গন্তব্য একমাত্র আল্লাহর কাছে, হিসাব আর প্রতিদানের জন্য। ক্রিয়াটি কর্মবাচ্য। ফেরাটা কেউ নিজে বেছে নেয় না, আর কেউ এর বাইরেও থাকে না।"
          },
          {
            "en": "As-Sa'di gives the rule of that recompense: if good, then good, and if evil, then evil. He closes with the end of 41:46: and your Lord is not unjust to His servants. Here the three clauses meet. Death fixes the end of the test, the test fills the time until then, and the return gives both their meaning. A trial that is never marked would be only pressure, and the verse does not leave this trial unmarked.",
            "bn": "সেই প্রতিদানের নিয়ম সা'দী বলে দেন: ভালো হলে ভালো, মন্দ হলে মন্দ। শেষ করেন ৪১:৪৬ আয়াতের শেষাংশ দিয়ে: আর তোমার রব বান্দাদের প্রতি জুলুমকারী নন। তিনটি বাক্যাংশ এখানে এসে মেলে। মৃত্যু পরীক্ষার শেষ সীমা ঠিক করে দেয়। পরীক্ষা সেই সময়টুকু ভরে রাখে। আর ফেরা দুটোকেই অর্থ দেয়। যে পরীক্ষার খাতা কখনো দেখা হয় না, তা কেবল চাপ। এ আয়াত এই পরীক্ষাকে দেখা-না-হওয়া খাতা হয়ে থাকতে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question in Good Days",
          "bn": "সুদিনেও একই প্রশ্ন"
        },
        "p": [
          {
            "en": "No commentator read here attaches a hadith to this verse. Sahih Muslim (2999) has a narration, not tied to the verse, on the same two answers. Suhaib reported that Allah's Messenger ﷺ said: Strange are the ways of a believer for there is good in every affair of his and this is not the case with anyone else except in the case of a believer for if he has an occasion to feel delight, he thanks (God), thus there is a good for him in it, and if he gets into trouble and shows resignation (and endures it patiently), there is a good for him in it.",
            "bn": "এখানে পড়া তাফসীরকারদের কেউ এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেননি। সহীহ মুসলিমে (২৯৯৯) একটি বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়, তবে কথা ওই দুই উত্তর নিয়েই। সুহাইব (রাঃ) বর্ণনা করেন, আল্লাহর রসূল ﷺ বলেছেন: মুমিনের ব্যাপারটা কী বিস্ময়কর! তার সব ব্যাপারই তার জন্য কল্যাণ, আর মুমিন ছাড়া আর কারও বেলায় এমন হয় না। আনন্দের কিছু ঘটলে সে শোকর করে, তাতে তার কল্যাণ হয়। আর কষ্টে পড়লে সে সবর করে, তাতেও তার কল্যাণ হয়।"
          },
          {
            "en": "Lived out, the verse adds a question to the good days. In hardship most people already ask what is being asked of them; the verse asks it in ease as well, when the test is least noticed. The commentators have already given the answers: patience for what is disliked, thanks for what is loved, and, from Ibn 'Abbas's list, obedience, the lawful and guidance for what is set before a person. And since every soul tastes death and is returned, neither answer is lost.",
            "bn": "জীবনে নামিয়ে আনলে আয়াতটি সুদিনের সঙ্গে একটি প্রশ্ন জুড়ে দেয়। কষ্টের সময় বেশির ভাগ মানুষ এমনিতেই জিজ্ঞেস করে, আমার কাছে কী চাওয়া হচ্ছে। আয়াত বলে, স্বাচ্ছন্দ্যের সময়ও একই প্রশ্ন করুন, কারণ তখনই পরীক্ষাটা সবচেয়ে কম চোখে পড়ে। উত্তরগুলো তাফসীরকারেরা আগেই দিয়ে রেখেছেন: অপছন্দের জিনিসে সবর, প্রিয় জিনিসে শোকর। আর মানুষের সামনে যা রাখা হয়, তার বেলায় ইবন আব্বাস (রাঃ)-এর তালিকা থেকে আনুগত্য, হালাল আর হিদায়াত। প্রত্যেক প্রাণ যেহেতু মৃত্যুর স্বাদ নেবে এবং ফিরে যাবে, তাই কোনো উত্তরই বৃথা যায় না।"
          }
        ]
      }
    ]
  },
  "21:37": {
    "sections": [
      {
        "h": {
          "en": "Between the Jibe and the Dare",
          "bn": "বিদ্রূপ আর চ্যালেঞ্জের মাঝখানে"
        },
        "p": [
          {
            "en": "This verse stands between two scenes. In 21:36 the disbelievers see the Prophet ﷺ and mock him: is this the man who speaks of your gods? In 21:38 they ask, when is this promise, if you are truthful? Between the jibe and the dare come eight Arabic words: man was created of haste; I will show you My signs, so do not ask Me to hurry. The Muyassar names the setting: Quraysh hastened the punishment and found it slow, so Allah warned them that He would show them what they were hurrying.",
            "bn": "আয়াতটি দাঁড়িয়ে আছে দুটি দৃশ্যের মাঝখানে। ২১:৩৬ আয়াতে কাফিররা নবী ﷺ-কে দেখে তাঁকে নিয়ে তামাশা করে: এ-ই কি সে, যে তোমাদের দেবতাদের কথা বলে বেড়ায়? ২১:৩৮ আয়াতে তারা জিজ্ঞেস করে: তোমরা সত্যবাদী হলে বলো, এই প্রতিশ্রুতি কবে আসবে? ঠাট্টা আর চ্যালেঞ্জের মাঝখানে আসে আরবির আটটি শব্দ: মানুষকে সৃষ্টি করা হয়েছে তাড়াহুড়া দিয়ে; শীঘ্রই আমি তোমাদের আমার নিদর্শন দেখাব, কাজেই আমাকে তাড়া দিয়ো না। মুয়াসসার প্রেক্ষাপটটা সোজা ভাষায় বলে দেয়। কুরাইশ আযাবের জন্য তাড়াহুড়া করছিল, আর আযাব আসতে দেরি হচ্ছে বলে মনে করছিল। তাই আল্লাহ তাদের সতর্ক করলেন, যার জন্য তারা তাড়া দিচ্ছে, তা তিনি তাদের দেখাবেনই।"
          },
          {
            "en": "No established occasion of revelation comes with the verse in the commentaries read for it. Al-Baghawi and al-Qurtubi each report, under the words it is said, that it came down about an-Nadr ibn al-Harith, and al-Baghawi's main line is simply that the idolaters used to hasten the punishment, saying, rain stones on us from the sky. So the verse is best read where it sits, as Allah's reply inside a running exchange. Its first half names something in the one who asks, and its second half answers the asking.",
            "bn": "এ আয়াতের জন্য পড়া তাফসীরগুলোতে নাযিলের কোনো প্রতিষ্ঠিত উপলক্ষ পাওয়া যায় না। বাগাভী আর কুরতুবী দুজনেই 'বলা হয়' কথাটি জুড়ে দিয়ে আনেন যে আয়াতটি নাদর ইবনুল হারিসকে নিয়ে নাযিল হয়েছিল। বাগাভীর মূল কথা অবশ্য এটুকুই: মুশরিকরা আযাব নিয়ে তাড়াহুড়া করত, আর বলত, আকাশ থেকে আমাদের উপর পাথর বর্ষণ করো। তাই আয়াতটিকে তার নিজের জায়গাতেই পড়া ভালো। চলমান এক কথোপকথনের ভেতরে এটি আল্লাহর জবাব। প্রথম অর্ধেক প্রশ্নকারীর ভেতরের একটা জিনিসের নাম বলে দেয়, আর দ্বিতীয় অর্ধেক তার প্রশ্নের জবাব দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Built Upon Hurry",
          "bn": "তাড়ার উপর গড়া স্বভাব"
        },
        "p": [
          {
            "en": "The first reading takes min 'ajal as a description of temperament. Qatada, in at-Tabari's chain, says simply: he was created hasty. Al-Qurtubi explains the turn of phrase. Man was built upon haste and so created hasty, just as 30:54 says Allah created you from weakness, meaning weak. The Arabs, he adds, say a man was created of evil when they want to stress how evil he is,. Al-Baghawi gives the same idiom: one says you were created of play, or of anger, to describe someone overflowing with it.",
            "bn": "প্রথম ব্যাখ্যায় মিন আজাল কথাটি মানুষের মেজাজের বর্ণনা। তাবারীর সনদে কাতাদা ছোট্ট করে বলেন: তাকে তাড়াহুড়াপ্রবণ করে সৃষ্টি করা হয়েছে। বাকরীতিটা কুরতুবী খুলে বলেন। মানুষকে গড়া হয়েছে তাড়ার উপর, ফলে সে জন্ম থেকেই তাড়াহুড়াপ্রবণ। যেমন ৩০:৫৪ আয়াত বলছে, আল্লাহ তোমাদের সৃষ্টি করেছেন দুর্বলতা থেকে, অর্থাৎ দুর্বল করে। তিনি আরও বলেন, আরবরা কাউকে খুব মন্দ বোঝাতে বলে, তাকে মন্দ দিয়ে গড়া হয়েছে। বাগাভীও একই বাকরীতি আনেন। কারও মধ্যে খেলা বা রাগ উপচে পড়লে বলা হয়, তোমাকে খেলা দিয়ে, কিংবা রাগ দিয়ে গড়া হয়েছে।"
          },
          {
            "en": "Ibn Kathir and al-Baghawi both pair the verse with 17:11, and man is ever hasty; Ibn Kathir adds, in all matters. As-Sa'di and the Muyassar gloss it in near-identical words: created hasty, rushing at things and hurrying their arrival. Al-Qurtubi draws out the cost. Haste is man's nature, he says, so he hurries after many things even when they harm him.",
            "bn": "ইবন কাসীর আর বাগাভী দুজনেই আয়াতটিকে ১৭:১১ আয়াতের পাশে রাখেন: মানুষ বড়ই তাড়াহুড়াপ্রবণ। ইবন কাসীর যোগ করেন, সব ব্যাপারেই। সা'দী আর মুয়াসসার প্রায় একই ভাষায় ব্যাখ্যা দেন। মানুষ তাড়াহুড়াপ্রবণ, সবকিছুর দিকে ছুটে যায়, আর চায় সব তাড়াতাড়ি ঘটুক। এর মাশুল কী, কুরতুবী তা দেখিয়ে দেন। তাড়াহুড়া মানুষের স্বভাব, তাই ক্ষতিকর হলেও অনেক কিছুর পেছনে সে তাড়াহুড়া করে ছোটে।"
          },
          {
            "en": "Al-Qurtubi says this reading means man was made a creature who cannot hold himself back, and points to a saying of the Prophet ﷺ. Muslim records a hadith with that phrase, from Anas, in his Sahih (2611): \"When Allah fashioned Adam in Paradise, He left him as He liked him to leave. Then Iblis roamed round him to see what actually that was and when he found him hollow from within, he recognised that he had been created with a disposition that he would not have control over himself.\" It is a general narration, not attached to this verse.",
            "bn": "কুরতুবী বলেন, এ ব্যাখ্যার অর্থ হলো মানুষকে এমন সৃষ্টি বানানো হয়েছে, যে নিজেকে সামলে রাখতে পারে না। এখানে তিনি নবী ﷺ-এর একটি বাণীর দিকে ইঙ্গিত করেন। ওই কথাটি আছে এমন একটি হাদীস মুসলিম তাঁর সহীহ গ্রন্থে আনাস (রাঃ) থেকে বর্ণনা করেছেন (২৬১১): \"আল্লাহ যখন জান্নাতে আদমের আকৃতি গড়লেন, যতদিন চাইলেন তাঁকে সেভাবে রেখে দিলেন। ইবলীস তাঁর চারপাশে ঘুরে দেখতে লাগল জিনিসটা কী। যখন দেখল ভেতরটা ফাঁপা, তখন বুঝে নিল, এমন এক সৃষ্টি বানানো হয়েছে যে নিজেকে সামলাতে পারে না।\" (আমাদের অনুবাদ) এটি একটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে যুক্ত করে বলা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Spirit Reached His Feet",
          "bn": "রূহ পা পর্যন্ত পৌঁছানোর আগে"
        },
        "p": [
          {
            "en": "A second line of reports reads al-insan as Adam (AS) himself, and places the haste at the moment he was given life. At-Tabari says man here means Adam. He relays from as-Suddi that when the spirit entered Adam's head he sneezed; the angels told him to say al-hamdu lillah, he said it, and Allah answered, your Lord has had mercy on you. When the spirit entered his eyes he looked at the fruits of the Garden, and when it entered his belly he desired food. Then he leapt toward the fruits before the spirit had reached his legs.",
            "bn": "দ্বিতীয় এক ধারার বর্ণনায় আল-ইনসান মানে স্বয়ং আদম (আঃ), আর তাড়াহুড়ার ঘটনাটা ঘটে তাঁকে প্রাণ দেওয়ার মুহূর্তে। তাবারী বলেন, এখানে মানুষ মানে আদম। তিনি সুদ্দী থেকে বর্ণনা করেন, রূহ যখন আদমের মাথায় প্রবেশ করল, তিনি হাঁচি দিলেন। ফেরেশতারা বললেন, আলহামদুলিল্লাহ বলুন। তিনি বললেন। আল্লাহ জবাব দিলেন, তোমার রব তোমার উপর রহম করেছেন। রূহ চোখে প্রবেশ করলে তিনি জান্নাতের ফলের দিকে তাকালেন। পেটে প্রবেশ করলে খাবারের ইচ্ছা জাগল। আর রূহ পা পর্যন্ত পৌঁছানোর আগেই তিনি ফলের দিকে লাফিয়ে উঠলেন।"
          },
          {
            "en": "As-Suddi closes: that is when He says, man was created of haste, meaning created hasty. A shorter report in at-Tabari, from Sa'id, says that when the spirit reached his knees he went to rise. Al-Qurtubi and al-Baghawi give the fruit report under the names of Sa'id ibn Jubayr and as-Suddi; al-Baghawi adds that he fell, and that Adam passed haste on to his children. These are reports from the generation after the Companions, not words of the Prophet ﷺ. They describe a body coming to life, and they bring no charge against Adam (AS).",
            "bn": "সুদ্দী শেষ করেন এভাবে: এ কারণেই তিনি বলছেন, মানুষকে সৃষ্টি করা হয়েছে তাড়াহুড়া দিয়ে, অর্থাৎ তাড়াহুড়াপ্রবণ করে। তাবারীতে সাঈদ থেকে আরও ছোট একটি বর্ণনা আছে: রূহ যখন হাঁটু পর্যন্ত পৌঁছাল, তিনি উঠে দাঁড়াতে গেলেন। কুরতুবী আর বাগাভী ফলের বর্ণনাটি আনেন সাঈদ ইবন জুবায়র ও সুদ্দীর নামে। বাগাভী যোগ করেন, তিনি পড়ে গেলেন, আর আদম তাঁর সন্তানদের মধ্যে তাড়াহুড়ার স্বভাব রেখে গেলেন। এগুলো সাহাবীদের পরের প্রজন্মের বর্ণনা, নবী ﷺ-এর বাণী নয়। এগুলো প্রাণ পাওয়া এক দেহের ছবি আঁকে, আদম (আঃ)-এর বিরুদ্ধে কোনো অভিযোগ তোলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Racing the Friday Sunset",
          "bn": "জুমার সূর্যাস্তের আগে"
        },
        "p": [
          {
            "en": "Others, in at-Tabari's account, read min 'ajal as speed in the act of creating. Allah made Adam at the end of the day on Friday, and his making was hurried to finish before the sun went down. Mujahid, by several chains, says it was Adam's own plea: when the spirit had given life to his eyes, his tongue and his head but had not reached his lower half, he said, my Lord, hasten my creation before the sun sets. Ibn Zayd joins both senses: Adam was made in haste at the end of that day, and made hasty.",
            "bn": "তাবারীর বিবরণে আরেক দল মিন আজালকে পড়েন সৃষ্টির কাজের দ্রুততা হিসেবে। আল্লাহ আদমকে বানিয়েছেন জুমার দিনের শেষ ভাগে, আর সূর্য ডোবার আগে শেষ করতে তাঁর সৃষ্টি দ্রুত সারা হয়েছিল। মুজাহিদ একাধিক সনদে বলেন, এটা ছিল আদমের নিজের আরজি। রূহ যখন তাঁর চোখ, জিভ আর মাথায় প্রাণ এনেছে, কিন্তু নিচের অংশে পৌঁছায়নি, তিনি বললেন: হে রব, সূর্য ডোবার আগেই আমার সৃষ্টি তাড়াতাড়ি শেষ করুন। ইবন যায়দ দুই অর্থ একসঙ্গে ধরেন। ওই দিনের শেষে আদমকে তাড়াতাড়ি বানানো হয়েছে, আর তাঁকে তাড়াহুড়াপ্রবণও করা হয়েছে।"
          },
          {
            "en": "This is the reading at-Tabari calls correct in his view: man was created in haste because his creation was hurried toward sunset in the last hour of Friday, when the spirit was breathed into him. His proof is the second half, I will show you My signs, so do not ask Me to hurry, and he paraphrases: created of haste, and that is why he asks his Lord to hasten the punishment. Al-Qurtubi reads the same words the other way, as strengthening the first reading, that haste is man's nature. Two mufassirun lean on one clause for different conclusions.",
            "bn": "তাবারী নিজের মতে এ ব্যাখ্যাকেই সঠিক বলেন। মানুষকে তাড়াতাড়ি সৃষ্টি করা হয়েছে, কারণ জুমার দিনের শেষ প্রহরে সূর্যাস্তের দিকে তাঁর সৃষ্টি দ্রুত এগিয়ে নেওয়া হয়েছিল, আর তখনই তাঁর মধ্যে রূহ ফুঁকে দেওয়া হয়। তাঁর দলিল আয়াতের দ্বিতীয় অর্ধেক: শীঘ্রই আমি তোমাদের আমার নিদর্শন দেখাব, কাজেই আমাকে তাড়া দিয়ো না। তাঁর ভাষ্যে পুরো কথাটা দাঁড়ায়: মানুষকে তাড়াহুড়া দিয়ে সৃষ্টি করা হয়েছে, তাই সে রবের কাছে আযাব তাড়াতাড়ি চায়। কুরতুবী একই কথাকে পড়েন উল্টো দিক থেকে। তাঁর মতে এটি প্রথম ব্যাখ্যাকেই জোরালো করে, অর্থাৎ তাড়াহুড়া মানুষের স্বভাব। একই বাক্যের উপর ভর দিয়ে দুই মুফাসসির পৌঁছান দুই সিদ্ধান্তে।"
          },
          {
            "en": "Al-Qurtubi lists the Friday report too, under it is said, from al-Kalbi, Mujahid and others: once Allah had given life to Adam's head he grew impatient and asked that the spirit be completed before sunset. Al-Baghawi records a further sense, also under it is said: Adam was created swiftly, without the stages through which the rest of humankind is formed, from drop to clinging clot to lump. The verse's wording leaves room for each reading.",
            "bn": "কুরতুবী জুমার বর্ণনাটিও আনেন, 'বলা হয়' কথাটি দিয়ে, কালবী, মুজাহিদ ও অন্যদের সূত্রে। আল্লাহ যখন আদমের মাথায় প্রাণ দিলেন, তিনি অধৈর্য হয়ে পড়লেন, আর চাইলেন সূর্য ডোবার আগেই রূহ ফুঁকে দেওয়া পূর্ণ হোক। বাগাভী আরেকটি অর্থ আনেন, সেটাও 'বলা হয়' দিয়ে: আদমকে সৃষ্টি করা হয়েছে দ্রুত। বাকি মানুষ যে ধাপ পেরিয়ে গড়ে ওঠে, শুক্রবিন্দু, জমাট রক্ত, মাংসপিণ্ড, তিনি সেই ক্রম মেনে গড়া হননি। আয়াতের শব্দ প্রতিটি ব্যাখ্যার জন্যই জায়গা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Clay, Command or Inversion",
          "bn": "কাদা, আদেশ, নাকি উল্টো বাক্য"
        },
        "p": [
          {
            "en": "Three further readings come with a grammarian's argument. Abu 'Ubayda and many scholars of meanings, says al-Qurtubi, held that 'ajal means clay in the dialect of Himyar, and cite a line of verse: the palm grows between water and 'ajal. Al-Baghawi gives the same line for some who said, from clay. Al-Qurtubi joins this to a report in the tafsir of Ibn Abbas that al-insan here is an-Nadr ibn al-Harith: it does not befit one created of lowly clay to mock the signs of Allah and His messengers.",
            "bn": "আরও তিনটি ব্যাখ্যা আসে ব্যাকরণবিদদের যুক্তি সঙ্গে নিয়ে। কুরতুবী বলেন, আবু উবায়দা ও অর্থবিদদের অনেকে মনে করতেন, হিময়ারের উপভাষায় আজাল মানে কাদামাটি। প্রমাণ হিসেবে তাঁরা একটি কবিতার চরণ আনেন: খেজুরগাছ জন্মায় পানি আর আজালের মাঝে। বাগাভীও একই চরণ আনেন একদলের মত হিসেবে, যাঁরা বলেন, কাদা থেকে। কুরতুবী এর সঙ্গে জোড়েন ইবন আব্বাসের তাফসীর থেকে একটি বর্ণনা, যাতে এখানে মানুষ বলতে নাদর ইবনুল হারিস। তুচ্ছ কাদা থেকে যাকে গড়া হয়েছে, আল্লাহর আয়াত আর তাঁর রাসূলদের নিয়ে ঠাট্টা করা তাকে মানায় না।"
          },
          {
            "en": "A Basran grammarian, says at-Tabari, held that created of haste means created by the command be, and it is; al-Qurtubi names al-Akhfash for this, and reads the second half to match: the One who says be is not unable to bring what they hurry. At-Tabari rejects it. On that account, he argues, everything Allah made was made of haste, since all of it came by be. So why single out man? That man is singled out, he says, is itself clear evidence that the meaning lies elsewhere.",
            "bn": "তাবারী বলেন, বসরার একজন ব্যাকরণবিদের মতে তাড়াহুড়া দিয়ে সৃষ্টি মানে 'হও' আদেশে সৃষ্টি, আর তা হয়ে যায়। কুরতুবী এ মতের জন্য আখফাশের নাম নেন। দ্বিতীয় অর্ধেকও তিনি সেভাবে পড়েন: যিনি কোনো কিছুকে বলেন 'হও', তারা যা নিয়ে তাড়া দিচ্ছে তা হাজির করতে তিনি অক্ষম নন। তাবারী এ মত নাকচ করেন। তাঁর যুক্তি, তাহলে আল্লাহর সব সৃষ্টিই তাড়াহুড়া দিয়ে সৃষ্টি, কারণ সবই এসেছে 'হও' দিয়ে। তবে আলাদা করে মানুষের কথা কেন? মানুষকে যে আলাদা করে বলা হলো, সেটাই তাঁর মতে স্পষ্ট প্রমাণ যে অর্থটা অন্য কিছু।"
          },
          {
            "en": "Others called the phrase an inversion: haste was created from man, as in 28:76, where the keys weigh down a band of strong men, meaning the men were weighed down by them. At-Tabari answers that the mufassirun's consensus against this reading is enough to show it unsound. Al-Qurtubi files the inversion too under Abu 'Ubayda, and quotes an-Nahhas: this is not an answer to give about the Book of Allah, since inversion occurs in poetry only by necessity.",
            "bn": "অন্যরা বাক্যটিকে উল্টো গঠনের বাক্য বলেছেন: আসলে মানুষ থেকে তাড়াহুড়া সৃষ্টি হয়েছে। তুলনা হিসেবে আনেন ২৮:৭৬ আয়াত, যেখানে বাহ্যত চাবিগুলো শক্তিশালী একদল লোককে ভারে নুইয়ে দেয়, অর্থাৎ লোকগুলোই চাবির ভারে নুয়ে পড়ে। তাবারীর জবাব, মুফাসসিরদের ঐকমত্য এ মতের বিপক্ষে, এর অসারতা বোঝাতে এটুকুই যথেষ্ট। কুরতুবী উল্টো বাক্যের মতটিও আবু উবায়দার নামে রাখেন, আর নাহহাসের কথা আনেন: আল্লাহর কিতাবের ব্যাপারে এ জবাব দেওয়া চলে না, কারণ উল্টো গঠন কেবল কবিতায় ঠেকায় পড়ে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Salam and the Hour",
          "bn": "ইবন সালাম ও জুমার প্রহর"
        },
        "p": [
          {
            "en": "At-Tabari backs his choice with a report from Abu Hurayrah on the hour of Friday in which prayers are answered, followed by words of Abdullah ibn Salam; Ibn Kathir relays a fuller version through Ibn Abi Hatim. Neither commentary gives the chain a collection number or a grading. Ibn Salam's own remark is this: he said he knew the hour, the last hour of the day on Friday, and in Ibn Kathir's version the hour in which Allah created Adam; then he recited this verse. The link to the verse is Ibn Salam's, not the Prophet's ﷺ.",
            "bn": "তাবারী তাঁর মতের সমর্থনে আবু হুরায়রা (রাঃ) থেকে একটি বর্ণনা আনেন, জুমার দিনের সেই প্রহর নিয়ে যখন দোয়া কবুল হয়। এর পরে আছে আবদুল্লাহ ইবন সালাম (রাঃ)-এর কথা। ইবন কাসীর ইবন আবী হাতিমের সূত্রে আরও বিস্তারিত একটি রূপ আনেন। কোনো তাফসীরেই সনদটির জন্য হাদীসগ্রন্থের নম্বর বা মান দেওয়া নেই। দুটোতেই ইবন সালামের নিজের যে কথা আছে তা এই: তিনি বললেন, প্রহরটা তিনি জানেন, জুমার দিনের শেষ প্রহর। ইবন কাসীরের রূপে যোগ আছে, এই সেই প্রহর যখন আল্লাহ আদমকে সৃষ্টি করেছেন। তারপর তিনি এ আয়াত পাঠ করলেন। আয়াতের সঙ্গে সংযোগটা ইবন সালামের, নবী ﷺ-এর নয়।"
          },
          {
            "en": "The hour itself is confirmed in al-Bukhari (935), from Abu Hurayrah: \"Allah's Messenger (ﷺ) (p.b.u.h) talked about Friday and said, \"There is an hour (opportune time) on Friday and if a Muslim gets it while praying and asks something from Allah, then Allah will definitely meet his demand.\" And he (the Prophet) pointed out the shortness of that time with his hands.\" Muslim (854) records, from Abu Hurayrah, that Friday is the best day on which the sun has risen and that Adam was created on it. Neither names the hour of Adam's creation or mentions this verse.",
            "bn": "প্রহরটির কথা নিশ্চিতভাবে আছে বুখারীতে (৯৩৫), আবু হুরায়রা (রাঃ) থেকে: \"আল্লাহর রাসূল ﷺ জুমার দিনের কথা বললেন। তিনি বললেন, এ দিনে একটি প্রহর আছে। কোনো মুসলিম বান্দা নামাযে দাঁড়ানো অবস্থায় যদি সে প্রহর পায় আর আল্লাহর কাছে কিছু চায়, আল্লাহ তাকে তা অবশ্যই দেন। আর তিনি হাত দিয়ে ইশারা করে বোঝালেন, সময়টা খুব অল্প।\" (আমাদের অনুবাদ) মুসলিম (৮৫৪) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, সূর্য ওঠা দিনগুলোর মধ্যে জুমাই শ্রেষ্ঠ, আর এ দিনেই আদমকে সৃষ্টি করা হয়েছে। এর কোনোটিতেই আদম সৃষ্টির প্রহরের কথা নেই, এ আয়াতের উল্লেখও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Signs Were Promised",
          "bn": "কোন নিদর্শনের প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Sa-urikum ayati: I will show you My signs. The mufassirun differ over which signs. Ibn Kathir reads them as My vengeance, My ruling and My power over those who disobey Me; as-Sa'di as My vengeance on whoever disbelieves in Me and disobeys Me; the Muyassar as the punishment they were hurrying. Al-Qurtubi gives first the miracles that showed Muhammad ﷺ to be truthful and the praiseworthy outcome Allah granted him, and then, under it is said, the punishment they demanded when they asked, when is this promise.",
            "bn": "সাউরীকুম আয়াতী: শীঘ্রই আমি তোমাদের আমার নিদর্শন দেখাব। কোন নিদর্শন, তা নিয়ে মুফাসসিরদের মত আলাদা। ইবন কাসীরের মতে এগুলো হলো, যারা আমার নাফরমানি করে তাদের উপর আমার প্রতিশোধ, আমার ফয়সালা আর আমার ক্ষমতা। সা'দীর মতে, যে আমাকে অস্বীকার করে আর আমার অবাধ্য হয় তার উপর আমার প্রতিশোধ। মুয়াসসারের মতে, যে আযাবের জন্য তারা তাড়া দিচ্ছিল সেটাই। কুরতুবী প্রথমে আনেন সেসব মুজিযা, যা মুহাম্মাদ ﷺ-এর সত্যতা দেখিয়েছে, আর আল্লাহ তাঁকে যে প্রশংসনীয় পরিণতি দিয়েছেন তা। তারপর 'বলা হয়' দিয়ে আনেন তাদের চাওয়া সেই আযাব, যখন তারা বলেছিল, এই প্রতিশ্রুতি কবে?"
          },
          {
            "en": "Al-Baghawi glosses ayati as My promises: do not seek the punishment before its time, and Allah showed it to them on the day of Badr; he also notes a view that they were hurrying the Hour itself. Ma'arif al-Qur'an, citing al-Qurtubi, reads the signs as the miracles and events that bore witness to the Prophet's ﷺ honesty, and says these came about at Badr, when Muslims thought weak won a great victory. The word ayat can carry each reading.",
            "bn": "বাগাভী আয়াতীর অর্থ করেন আমার প্রতিশ্রুতিগুলো। সময়ের আগে আযাব চেয়ো না, আর আল্লাহ বদরের দিন তা তাদের দেখিয়ে দিয়েছেন। তিনি এ মতও উল্লেখ করেন যে তারা কিয়ামতকেই তাড়াতাড়ি চাইছিল। মাআরিফুল কুরআন কুরতুবীর বরাতে নিদর্শন বলতে বোঝায় সেসব মুজিযা ও ঘটনা, যা নবী ﷺ-এর সততার সাক্ষ্য দিয়েছে। বলে, এগুলো ঘটেছে বদরে, যখন দুর্বল ও তুচ্ছ বলে গণ্য মুসলিমরা বিরাট বিজয় পেয়েছিলেন। আয়াত শব্দটি প্রতিটি মতকেই ধারণ করতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Impatience on Both Sides",
          "bn": "দুই পক্ষেরই অধৈর্য"
        },
        "p": [
          {
            "en": "Ibn Kathir explains why haste is mentioned at this point. Once the mockers of the Messenger had been described, hearts wanted swift revenge on them and wished it sooner. So Allah says, man was created of haste, because He gives the wrongdoer respite until, when He seizes him, He does not let him go: He delays, then hastens; He waits, then does not postpone. On this reading the verse checks the believers' impatience as well as the deniers' dare.",
            "bn": "এ জায়গায় তাড়াহুড়ার কথা কেন এল, ইবন কাসীর তা ব্যাখ্যা করেন। রাসূলকে নিয়ে যারা ঠাট্টা করত তাদের কথা আসার পর মানুষের মনে জাগল তাদের উপর দ্রুত প্রতিশোধের ইচ্ছা, আর চাইল সেটা তাড়াতাড়ি হোক। তাই আল্লাহ বললেন, মানুষকে সৃষ্টি করা হয়েছে তাড়াহুড়া দিয়ে। কারণ তিনি জালিমকে অবকাশ দেন, কিন্তু যখন ধরেন, আর ছাড়েন না। তিনি দেরি করেন, তারপর তাড়াতাড়ি করেন; অপেক্ষা করেন, তারপর আর পেছান না। এ ব্যাখ্যায় আয়াতটি অস্বীকারকারীদের চ্যালেঞ্জের পাশাপাশি মুমিনদের অধৈর্যকেও থামায়।"
          },
          {
            "en": "As-Sa'di lays the two kinds of hurry side by side. The believers hasten Allah's punishment of the disbelievers and find it slow; the disbelievers turn away and hasten the punishment out of denial and stubbornness, saying, when is this promise. Allah, he says, grants respite but does not neglect; He is forbearing and sets them a fixed term, and he cites the Qur'an's words that when their term comes they cannot delay it by an hour or bring it forward. One wants justice early, the other dares it to come; both are told to wait.",
            "bn": "সা'দী দুই রকম তাড়াকে পাশাপাশি রাখেন। মুমিনরা কাফিরদের উপর আল্লাহর শাস্তি তাড়াতাড়ি চান, আর সেটা দেরিতে আসছে বলে মনে করেন। কাফিররা মুখ ফিরিয়ে নেয়, আর অস্বীকার ও জেদের বশে আযাব তাড়াতাড়ি চায়, বলে: এই প্রতিশ্রুতি কবে? তিনি বলেন, আল্লাহ অবকাশ দেন, কিন্তু অবহেলা করেন না। তিনি সহনশীল, আর তাদের জন্য একটি নির্দিষ্ট মেয়াদ ঠিক করে রাখেন। এখানে তিনি কুরআনের সেই কথা আনেন: যখন তাদের মেয়াদ এসে যায়, তারা এক মুহূর্তও পেছাতে পারে না, এগোতেও পারে না। একপক্ষ ন্যায়বিচার আগেভাগে চায়, অন্যপক্ষ চ্যালেঞ্জ দেয়, আসুক তো। দুই পক্ষকেই বলা হলো অপেক্ষা করতে।"
          },
          {
            "en": "The people the verse answers are the Quraysh who demanded the punishment, among them, in the reports al-Qurtubi and al-Baghawi give, an-Nadr ibn al-Harith. The verse describes what the text describes, their dare and the respite they were given, and it licenses nothing against any living person or community. It gives no one a warrant to wish ruin on those who mock today. Read with Ibn Kathir, it points the other way, at the believer's own impatience: the haste to be checked first is one's own.",
            "bn": "আয়াতটি জবাব দিচ্ছে সেই কুরাইশদের, যারা আযাব দাবি করেছিল। কুরতুবী ও বাগাভীর আনা বর্ণনায় তাদের একজন নাদর ইবনুল হারিস। পাঠ যা বর্ণনা করে, আয়াত তা-ই বর্ণনা করে: তাদের চ্যালেঞ্জ আর তাদের দেওয়া অবকাশ। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজ যারা ঠাট্টা করে, তাদের ধ্বংস কামনার সনদও এটি কাউকে দেয় না। ইবন কাসীরের ব্যাখ্যায় বরং আঙুল উঠে যায় অন্য দিকে, মুমিনের নিজের অধৈর্যের দিকে। প্রথমে যে তাড়াকে সামলাতে হবে, সেটা নিজের।"
          }
        ]
      }
    ]
  },
  "21:39": {
    "sections": [
      {
        "h": {
          "en": "A Dare Dressed as a Question",
          "bn": "প্রশ্নের আড়ালে চ্যালেঞ্জ"
        },
        "p": [
          {
            "en": "This verse answers a question. In 21:36 the deniers see the Prophet ﷺ and make a joke of him: is this the man who speaks of your gods? In 21:37 comes the line, man was created of haste; I will show you My signs, so do not ask Me to hurry. In 21:38 they say: when is this promise, if you are truthful? At-Tabari names the people of 21:39 by that question. They are, he says, these disbelievers who seek to hasten the punishment of their Lord.",
            "bn": "এ আয়াত একটি প্রশ্নের জবাব। ২১:৩৬ আয়াতে অবিশ্বাসীরা নবী ﷺ-কে দেখে ঠাট্টা করে: এই কি সেই লোক, যে তোমাদের দেবতাদের কথা তোলে? ২১:৩৭ আয়াতে আসে: মানুষকে সৃষ্টি করা হয়েছে তাড়াহুড়া দিয়ে; আমি শীঘ্রই তোমাদের আমার নিদর্শন দেখাব, তাই আমাকে তাড়া দিয়ো না। আর ২১:৩৮ আয়াতে তারা বলে: তোমরা সত্যবাদী হলে বলো, এই প্রতিশ্রুতি কবে? ২১:৩৯ আয়াতের লোকদের পরিচয় তাবারী দেন ঠিক এই প্রশ্ন দিয়েই। তাঁর ভাষায় তারা সেই কাফির, যারা নিজেদের রবের আযাব তাড়াতাড়ি নিয়ে আসতে চায়।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, reads 21:38 the same way. The idolaters seek to hasten the punishment upon themselves, he says, out of denial, rejection, disbelief and stubbornness, and from a belief that it will never happen. That last clause shapes everything that follows. Nobody asks for a punishment they expect to arrive. The question when is this promise is not curiosity about a calendar; it is a dare, offered by people sure that nothing will answer it. The verse answers it anyway, though not with a date.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরও ২১:৩৮ আয়াতকে একইভাবে পড়ে। তাঁর কথায়, মুশরিকরা নিজেদের উপর শাস্তি তাড়াতাড়ি ডেকে আনতে চায়। কারণ অস্বীকার, প্রত্যাখ্যান, কুফর আর একগুঁয়েমি, সঙ্গে এই বিশ্বাস যে তা কখনো ঘটবেই না। শেষ কথাটাই পরের সবকিছুর রং ঠিক করে দেয়। যে শাস্তি সত্যিই আসবে বলে কেউ মনে করে, তা কেউ ডেকে আনে না। তাই 'প্রতিশ্রুতি কবে' প্রশ্নটা পঞ্জিকা নিয়ে কৌতূহল নয়। এ এক চ্যালেঞ্জ, যারা ছুড়ে দেয় তারা নিশ্চিত যে কোনো জবাব আসবে না। আয়াত তবু জবাব দেয়, তবে তারিখ দিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Wanting It Before Its Time",
          "bn": "সময়ের আগেই চাওয়া"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, in its note on 21:37, defines the trait the deniers were showing. 'Ajal means haste or hurry, and the word is used when someone wants things to happen before their time; the trait, it says, is bad by its very nature. It points to 17:11, man is ever hasty, meaning very impatient. And it explains the idiom made of haste: when the Arabs identified a man by some deep trait, they said he was made of it, so a short-tempered man was a man made of anger.",
            "bn": "মাআরিফুল কুরআন ২১:৩৭ আয়াতের আলোচনায় অবিশ্বাসীদের সেই স্বভাবটার সংজ্ঞা দেয়। 'আজাল' মানে তাড়া বা তাড়াহুড়া। কোনো কিছু তার সময়ের আগেই ঘটুক, এমন চাওয়ার ক্ষেত্রে শব্দটি ব্যবহৃত হয়, আর তাফসীরটির মতে এ স্বভাব নিজ প্রকৃতিতেই মন্দ। এরপর ১৭:১১ আয়াতের দিকে ইঙ্গিত করে: মানুষ বড়ই তাড়াপ্রবণ, অর্থাৎ খুব অধৈর্য। 'তাড়াহুড়া দিয়ে সৃষ্টি' কথাটার ব্যাখ্যাও দেয়। আরবরা কাউকে তার গভীর কোনো স্বভাব দিয়ে চেনাতে চাইলে বলত, সে ওই জিনিস দিয়ে তৈরি। যেমন বদমেজাজি লোককে বলা হতো রাগ দিয়ে গড়া মানুষ।"
          },
          {
            "en": "The same note draws a line that will matter later. The prophets and the devout who race one another in righteous deeds are praised, and their zeal is not haste, it says, because they do not try to do those deeds before their time; they do them on time and compete in quantity and quality. It reads the signs of 21:37, citing al-Qurtubi, as the miracles and events that bore witness to the Prophet's ﷺ truth, some of which occurred at Badr. Haste, then, is not speed. It is reaching for what is not yet due.",
            "bn": "একই আলোচনায় একটি সীমারেখা টানা হয়েছে, যা পরে কাজে লাগবে। নবীগণ আর যে নেককার মানুষেরা নেক আমলে একে অপরকে ছাড়িয়ে যেতে চান, তাঁদের প্রশংসা করা হয়েছে। তাফসীরটির মতে তাঁদের আগ্রহ তাড়াহুড়া নয়, কারণ তাঁরা কোনো আমল তার সময়ের আগে করতে চান না। সময়মতোই করেন, আর প্রতিযোগিতা করেন পরিমাণে ও মানে। ২১:৩৭ আয়াতের নিদর্শনকে কুরতুবীর বরাতে সে পড়ে এমন মুজিযা ও ঘটনা হিসেবে, যা নবী ﷺ-এর সত্যতার সাক্ষ্য দিয়েছিল। তার কিছু ঘটেছিল বদরে। তাহলে তাড়াহুড়া মানে দ্রুততা নয়। মানে যার সময় এখনো আসেনি, তার দিকে হাত বাড়ানো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Time Itself as Object",
          "bn": "জানার বিষয় সময়টাই"
        },
        "p": [
          {
            "en": "Law ya'lamu alladhina kafaru hina la yakuffuna 'an wujuhihimu an-nara wa la 'an zuhurihim wa la hum yunsarun: if those who disbelieved only knew the time when they will not keep the Fire from their faces, nor from their backs, and they will not be helped. Al-Qurtubi begins with the grammar of the first verb. Knowing here, he says, has the sense of ma'rifa, recognising, so it takes no second object, as in 8:60, you do not know them; Allah knows them.",
            "bn": "লাও ইয়া'লামুল্লাযীনা কাফারূ হীনা লা ইয়াকুফফূনা 'আন উজূহিহিমুন নারা ওয়া লা 'আন যুহূরিহিম ওয়া লা হুম ইউনসারূন: কাফিররা যদি জানত সেই সময়টা, যখন তারা নিজেদের মুখ থেকে আগুন ঠেকাতে পারবে না, পিঠ থেকেও না, আর তাদের সাহায্যও করা হবে না। কুরতুবী শুরু করেন প্রথম ক্রিয়াটির ব্যাকরণ দিয়ে। তাঁর মতে এখানে 'জানা' মানে মা'রিফা, অর্থাৎ চেনা। তাই এর দ্বিতীয় কোনো কর্ম লাগে না। যেমন ৮:৬০ আয়াতে: তোমরা তাদের জানো না, আল্লাহ তাদের জানেন।"
          },
          {
            "en": "So what they do not know is the time itself. Al-Qurtubi's paraphrase makes it explicit: had they known the time in which they cannot keep the Fire from their faces and backs, and recognised it. The abridged English of Ibn Kathir adds the same word in brackets, knew (the time) when. There is a quiet symmetry here. They asked mata, when; the verse answers with hina, a when of its own. But it defines that time by what happens in it, not by its date, which is the one thing they asked for and the one thing they are not given.",
            "bn": "অর্থাৎ তারা যা জানে না, তা সময়টাই। কুরতুবীর ব্যাখ্যায় কথাটা স্পষ্ট: তারা যদি সেই সময়টা জানত ও চিনত, যখন মুখ আর পিঠ থেকে আগুন ঠেকাতে পারবে না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরও বন্ধনীতে একই শব্দ যোগ করে: যদি তারা জানত (সেই সময়), যখন। এখানে একটা নিঃশব্দ মিল আছে। তারা জিজ্ঞেস করেছিল 'মাতা', কবে। আয়াত জবাব দেয় 'হীনা' দিয়ে, যা নিজেও এক 'কখন'। তবে সময়টাকে চেনায় তার ভেতরে কী ঘটবে তা দিয়ে, তারিখ দিয়ে নয়। অথচ তারা চেয়েছিল ঠিক তারিখটাই, আর সেটাই তাদের দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Unspoken Half",
          "bn": "যে অর্ধেক বলা হয়নি"
        },
        "p": [
          {
            "en": "A sentence opened with law, if only, normally closes with its answer: if they knew, they would. This one does not. Al-Qurtubi says so directly: the answer of law is elided, jawab law mahdhuf. Al-Baghawi says the same. Al-Qurtubi then supplies the missing half: had they known that time and recognised it, they would not have sought to hasten the threat. Ibn Kathir completes it in nearly the same words: if they were certain that it will befall them without fail, they would not have sought to hasten it.",
            "bn": "'লাও', অর্থাৎ 'যদি', দিয়ে শুরু হওয়া বাক্য সাধারণত তার জবাব দিয়ে শেষ হয়: যদি তারা জানত, তাহলে তারা এমন করত। এ বাক্য তা করে না। কুরতুবী সরাসরি বলেন, 'লাও'-এর জবাব এখানে উহ্য। বাগাভীও একই কথা বলেন। তারপর কুরতুবী বাদ পড়া অংশটুকু পূরণ করেন: তারা যদি সেই সময়টা জানত ও চিনত, তাহলে হুমকিটা তাড়াতাড়ি চাইত না। ইবন কাসীর প্রায় একই ভাষায় বাক্যটি সম্পূর্ণ করেন: তারা যদি নিশ্চিত হতো যে তা অবধারিতভাবে তাদের উপর আসবে, তাহলে তা তাড়াতাড়ি চাইত না।"
          },
          {
            "en": "The Muyassar folds two completions into a single plain line: if these disbelievers knew what they will meet when they cannot push the Fire from their faces and their backs, and find no helper to help them, they would not have stayed in their disbelief and would not have sought to hasten their punishment. One widely used English translation ends the verse with an ellipsis, and that is honest to the Arabic. The verse stops where the listener has to take over, and the half that is not spoken lands harder than a stated answer would.",
            "bn": "মুয়াসসার দুটি পূর্ণতাকে এক সরল বাক্যে মিলিয়ে দেয়। এই কাফিররা যদি জানত, যখন মুখ ও পিঠ থেকে আগুন সরাতে পারবে না আর সাহায্য করার কাউকে পাবে না, তখন তাদের কী ভোগ করতে হবে, তাহলে তারা কুফরে টিকে থাকত না, নিজেদের শাস্তিও তাড়াতাড়ি চাইত না। বহুল প্রচলিত একটি ইংরেজি অনুবাদ আয়াতটি শেষ করে তিনটি বিন্দু দিয়ে। আরবির প্রতি সেটা বিশ্বস্ত। আয়াতটি থামে ঠিক সেখানে, যেখান থেকে শ্রোতাকে নিজে এগোতে হয়। আর না-বলা অংশটাই বলা অংশের চেয়ে বেশি জোরে বাজে।"
          }
        ]
      },
      {
        "h": {
          "en": "Several Ways to Finish It",
          "bn": "শেষ করার কয়েকটি পথ"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not stop at one completion. He records az-Zajjaj's: they would have known that the promise was true. He then gives another, introduced only as it is said: had they known it, they would not have stayed in disbelief, and they would have believed. And he reports al-Kisa'i, who reads the verse as a pointer to the certainty that the Hour will come: had they known it with the knowledge of certainty, they would have known that the Hour is coming.",
            "bn": "কুরতুবী একটিমাত্র পূর্ণতায় থামেন না। তিনি যাজ্জাজের মত উল্লেখ করেন: তাহলে তারা জানত যে প্রতিশ্রুতিটা সত্য। এরপর আরেকটি মত আনেন, শুধু 'বলা হয়' কথাটি দিয়ে: তারা যদি জানত, তাহলে কুফরে টিকে থাকত না, ঈমান আনত। আর কিসাঈর মত বর্ণনা করেন। তাঁর মতে আয়াতটি কিয়ামত নিশ্চিতভাবে ঘটার দিকে সতর্ক ইঙ্গিত। তারা যদি নিশ্চিত জ্ঞানে তা জানত, তাহলে জেনে যেত যে কিয়ামত আসছেই।"
          },
          {
            "en": "Al-Baghawi lets the completion run into the verse before it: had they known, they would not have persisted in their disbelief, nor sought to hasten it, nor said, when is this promise? At-Tabari gives the fullest form. Had they known, they would not have stayed in the disbelief they were holding to; they would have hurried to repentance from it and to faith in Allah; and they would not have sought to hasten trial upon themselves. In his wording the same hurry survives, but it is turned the other way, toward tawbah.",
            "bn": "বাগাভী পূর্ণতাটাকে আগের আয়াতের সঙ্গে জুড়ে দেন: তারা যদি জানত, তাহলে কুফরে অটল থাকত না, তাড়াও দিত না, আর বলত না, এই প্রতিশ্রুতি কবে? তাবারী দেন সবচেয়ে পূর্ণ রূপটি। তারা যদি জানত, তাহলে যে কুফর আঁকড়ে ছিল, তাতে টিকে থাকত না। বরং তা থেকে তওবা করতে আর আল্লাহর উপর ঈমান আনতে দ্রুত এগিয়ে যেত। আর নিজেদের উপর বিপদ তাড়াতাড়ি ডেকে আনতে চাইত না। তাঁর ভাষায় তাড়াটা থেকেই যায়, শুধু তার মুখ ঘুরে যায় উল্টো দিকে, তওবার দিকে।"
          },
          {
            "en": "None of the commentators read here rejects another's completion; they stand side by side in al-Qurtubi's list, and the others give one or two of the same. Read together they move in steps: from what the deniers would have known, that the promise and the Hour are true, to what they would have stopped doing, persisting and hastening, to what they would have begun, faith and repentance. The elided answer is wide enough to hold all of it, which may be part of why it was left unsaid.",
            "bn": "এখানে পড়া কোনো তাফসীরকার অন্যের দেওয়া পূর্ণতাকে নাকচ করেন না। কুরতুবীর তালিকায় সবগুলো পাশাপাশি দাঁড়িয়ে আছে, আর বাকিরা তার একটি বা দুটি দেন। একসঙ্গে পড়লে মতগুলো ধাপে ধাপে এগোয়। প্রথমে তারা কী জানত: প্রতিশ্রুতি আর কিয়ামত দুটোই সত্য। তারপর কী ছেড়ে দিত: কুফরে অটল থাকা আর তাড়া দেওয়া। শেষে কী শুরু করত: ঈমান আর তওবা। উহ্য জবাবটা এত প্রশস্ত যে সবকিছুই তাতে ধরে যায়। হয়তো সে কারণেও তা মুখে বলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Face Nor Back",
          "bn": "না মুখে, না পিঠে"
        },
        "p": [
          {
            "en": "La yakuffuna: they will not keep it off. Al-Baghawi glosses the verb as la yadfa'un, they will not push it away. At-Tabari spells out what is missing: they cannot keep the Fire from their faces, nor from their backs, so as to repel it from them by themselves. Ibn Kathir reads the pairing of faces and backs as saying that the punishment surrounds them from every direction, and sets beside it 39:16, 7:41 and 14:50, verses that describe the same enclosing.",
            "bn": "লা ইয়াকুফফূন: তারা ঠেকাতে পারবে না। বাগাভী ক্রিয়াটির অর্থ করেন 'লা ইয়াদফা'ঊন', তারা সরিয়ে দিতে পারবে না। তাবারী খুলে বলেন কী তাদের হাতে থাকবে না: নিজেদের মুখ থেকে আগুন ঠেকাতে পারবে না, পিঠ থেকেও না, যাতে নিজেরাই তা দূরে ঠেলে দিতে পারে। মুখ আর পিঠের এই জোড়াকে ইবন কাসীর পড়েন এভাবে যে শাস্তি তাদের চারদিক থেকে ঘিরে রাখবে। পাশে তিনি রাখেন ৩৯:১৬, ৭:৪১ ও ১৪:৫০ আয়াত, যেগুলো একই রকম ঘিরে ফেলার কথা বলে।"
          },
          {
            "en": "As-Sa'di says it in a single clause: it will have surrounded them on every side and covered them from every place. Wa la hum yunsarun: and they will not be helped. Al-Baghawi: they will not be shielded from the punishment. At-Tabari: no helper will rescue them then from Allah's punishment. Ibn Kathir: they will have no helper, and he adds 13:34, they have no protector against Allah. As-Sa'di doubles it: no one else helps them, so they were neither helped by others nor able to help themselves.",
            "bn": "সা'দী এক বাক্যে বলেন: আগুন তাদের প্রতিটি দিক থেকে ঘিরে ফেলবে, প্রতিটি জায়গা থেকে ঢেকে দেবে। ওয়া লা হুম ইউনসারূন: আর তাদের সাহায্য করা হবে না। বাগাভীর ব্যাখ্যায়, শাস্তি থেকে তাদের রক্ষা করা হবে না। তাবারীর ব্যাখ্যায়, তখন এমন কোনো সাহায্যকারী থাকবে না, যে তাদের আল্লাহর শাস্তি থেকে উদ্ধার করবে। ইবন কাসীর বলেন, তাদের কোনো সাহায্যকারী থাকবে না, আর যোগ করেন ১৩:৩৪ আয়াত: আল্লাহর বিরুদ্ধে তাদের কোনো রক্ষাকারী নেই। সা'দী কথাটাকে দ্বিগুণ করেন: অন্য কেউ তাদের সাহায্য করবে না, তাই তারা না অন্যের সাহায্য পেল, না নিজেরা নিজেদের বাঁচাতে পারল।"
          },
          {
            "en": "The verse itself names three things and no more: the face, the back, and the absence of any helper. This article keeps to that. Its weight is not in a picture but in a loss of means. Those who were asking to be shown the threat will have no hand free to turn it aside and no one to call. A few verses on, 21:43 says the same of the gods they rely on: they cannot help even themselves. The root of yunsarun returns there, in nasra anfusihim.",
            "bn": "আয়াত নিজে তিনটি জিনিসের নাম নেয়, এর বেশি নয়: মুখ, পিঠ, আর কোনো সাহায্যকারী না থাকা। এ লেখাও সেখানেই থামছে। আয়াতের ভার কোনো দৃশ্যে নয়, উপায় হারিয়ে ফেলায়। যারা হুমকিটা দেখতে চাইছিল, তখন তা ঠেকানোর মতো হাত তাদের থাকবে না, ডাকার মতো কেউও থাকবে না। কয়েক আয়াত পরে ২১:৪৩ আয়াত তাদের ভরসার দেবতাদের সম্পর্কেও একই কথা বলে: তারা নিজেদেরও সাহায্য করতে পারে না। 'ইউনসারূন'-এর ধাতুটাই সেখানে ফিরে আসে, 'নাসরা আনফুসিহিম' কথাটিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Appointment Is Kept",
          "bn": "নির্ধারিত দিনক্ষণ জানানো হয় না"
        },
        "p": [
          {
            "en": "The next verse turns the sentence with bal, rather. Bal ta'tihim baghtatan fa-tabhatuhum: rather, it will come upon them suddenly and confound them. Ibn Kathir, in the abridged English, reads it as the Fire coming upon them suddenly and taking them by surprise; it will scare them, and they will succumb to it in confusion, not knowing what they are doing. They will have no means to avert it, and it will not be delayed for them, he says, even for an instant.",
            "bn": "পরের আয়াত বাক্যের মোড় ঘোরায় 'বাল', অর্থাৎ 'বরং' দিয়ে। বাল তা'তীহিম বাগতাতান ফাতাবহাতুহুম: বরং তা তাদের উপর আচমকা আসবে আর তাদের হতবুদ্ধি করে দেবে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এর অর্থ করে এভাবে: আগুন তাদের উপর হঠাৎ এসে পড়বে, অপ্রস্তুত অবস্থায় ধরবে। তারা ভয় পাবে, দিশেহারা হয়ে তার কাছে হার মানবে, কী করছে তাও বুঝবে না। তা ফেরানোর কোনো উপায় তাদের থাকবে না। আর তাঁর কথায়, এক মুহূর্তের জন্যও তাদের সময় দেওয়া হবে না।"
          },
          {
            "en": "Placed beside 21:37 and 21:38, the reply is complete. They asked when, and were told it will not come by appointment. They asked for it to hurry, and were told that when it comes it will not wait a moment. The reprieve they have now, the delay they took as proof that nothing would come, is the only delay there will be. None of the commentaries read for this verse attaches a hadith to it or reports an occasion of revelation for it, and none is added here.",
            "bn": "২১:৩৭ ও ২১:৩৮ আয়াতের পাশে রাখলে জবাবটা পূর্ণ হয়। তারা জানতে চেয়েছিল, কবে। জবাব এল, তা কোনো ঘোষিত দিনক্ষণে আসবে না। তারা তাড়া দিয়েছিল। জবাব এল, যখন আসবে তখন এক মুহূর্তও দেরি করবে না। এখন তারা যে অবকাশ পাচ্ছে, যে দেরিকে তারা ধরে নিয়েছিল কিছুই না আসার প্রমাণ বলে, সেটাই একমাত্র দেরি। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো প্রেক্ষাপটও বর্ণনা করেনি। এখানেও কিছু যোগ করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Description, Not a Roll Call",
          "bn": "বর্ণনা, কারও নামের খাতা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: those who disbelieved and mocked the warning in its own setting, the deniers of 21:36, 21:37 and 21:38, and what the verse says awaits them. It licenses nothing against any living person or community. No living person may be named among them, and no reader is made judge of who will stand in that moment. The commentators read here speak of these disbelievers who hastened the threat, not of anyone's neighbour, rival or relative.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে কেবল ততটুকু, যতটুকু তার শব্দে আছে: নিজের প্রেক্ষাপটে যারা কুফর করেছিল আর সতর্কবাণী নিয়ে ঠাট্টা করেছিল, অর্থাৎ ২১:৩৬, ২১:৩৭ ও ২১:৩৮ আয়াতের অস্বীকারকারীরা, আর তাদের জন্য যা অপেক্ষা করছে বলে আয়াত জানায়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। জীবিত কারও নাম তাদের মধ্যে বসানো চলে না। সেই মুহূর্তে কে দাঁড়াবে, তার বিচারক কোনো পাঠককে বানানো হয়নি। এখানে পড়া তাফসীরকারেরা কথা বলেন সেই কাফিরদের নিয়ে, যারা হুমকিটা তাড়াতাড়ি চেয়েছিল। কারও প্রতিবেশী, প্রতিদ্বন্দ্বী বা আত্মীয়কে নিয়ে নয়।"
          },
          {
            "en": "What the verse leaves to a believer is turned inward. Haste and heedlessness are not some other party's traits. Ma'arif al-Qur'an calls haste one of the weaknesses inherent in human nature, and 21:37 says it of al-insan, the human being, not of one group. Whoever reads 21:39 only to point at others has skipped the line two verses earlier, which describes the reader as well. The warning reaches the one who hears it first, and the hearer here is me.",
            "bn": "আয়াতটি একজন মুমিনের জন্য যা রেখে যায়, তার মুখ ভেতরের দিকে। তাড়াহুড়া আর গাফিলতি অন্য কোনো দলের একচেটিয়া স্বভাব নয়। মাআরিফুল কুরআন তাড়াহুড়াকে মানুষের স্বভাবে মিশে থাকা দুর্বলতাগুলোর একটি বলে, আর ২১:৩৭ আয়াত কথাটা বলে 'আল-ইনসান' সম্পর্কে, অর্থাৎ মানুষ সম্পর্কে, কোনো এক গোষ্ঠী সম্পর্কে নয়। যে ২১:৩৯ আয়াত পড়ে শুধু অন্যের দিকে আঙুল তোলে, সে দুই আয়াত আগের লাইনটা এড়িয়ে গেছে, যা পাঠককেও বর্ণনা করে। সতর্কবাণী প্রথমে পৌঁছায় যে শোনে তার কাছে। আর এখানে শ্রোতা আমি নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Certainty That Slows the Step",
          "bn": "যে নিশ্চয়তা পা থামায়"
        },
        "p": [
          {
            "en": "Two words in the commentaries mark the dividing line. Ibn Kathir completes the verse with tayaqqanu, had they been certain; al-Kisa'i, in al-Qurtubi, with 'ilm yaqin, the knowledge of certainty. The deniers had heard the warning. What they lacked was not information but certainty. A believer can stand in a softer version of the same place: knowing that the Day is true and living as if it were far off. That is heedlessness, and the verse names it from the far side.",
            "bn": "তাফসীরের দুটি শব্দ সীমারেখাটা চিনিয়ে দেয়। ইবন কাসীর আয়াতটি পূর্ণ করেন 'তায়াক্কানূ' দিয়ে, যদি তারা নিশ্চিত হতো। আর কুরতুবীর বর্ণনায় কিসাঈ পূর্ণ করেন 'ইলমু ইয়াকীন' দিয়ে, নিশ্চিত জ্ঞান। অস্বীকারকারীরা সতর্কবাণী শুনেছিল। তাদের অভাব তথ্যের ছিল না, ছিল নিশ্চয়তার। একজন মুমিনও এর নরম একটা রূপে দাঁড়িয়ে থাকতে পারে। জানে যে সেই দিন সত্য, অথচ এমনভাবে চলে যেন তা বহু দূরে। এরই নাম গাফিলতি, আর আয়াতটি তা চিনিয়ে দেয় উল্টো পাশ থেকে।"
          },
          {
            "en": "Two habits follow from it. When I find myself demanding results now, from people, from my own efforts, even from my prayers, I can ask whether I want them before their time, the haste Ma'arif describes. And when a warning I know well no longer moves me, I can remember at-Tabari's completion: knowing would have turned their hurry toward repentance. The verse does not ask me to lose the energy of haste. It asks me to point it at tawbah, while the delay still lasts.",
            "bn": "এ থেকে দুটি অভ্যাস জন্ম নেয়। যখন দেখি মানুষের কাছে, নিজের চেষ্টার কাছে, এমনকি নিজের দোয়ার কাছেও এখনই ফল দাবি করছি, তখন নিজেকে জিজ্ঞেস করতে পারি: সময়ের আগেই কি চাইছি? মাআরিফুল কুরআন যে তাড়াহুড়ার কথা বলে, এ সেটাই। আর জানা কোনো সতর্কবাণী যখন আর নাড়া দেয় না, তখন মনে করতে পারি তাবারীর পূর্ণতাটা: জানলে তাদের তাড়া ছুটত তওবার দিকে। আয়াত আমাকে তাড়ার শক্তিটা হারাতে বলে না। বলে, অবকাশ থাকতে থাকতেই সেটাকে তওবার দিকে ঘুরিয়ে দিতে।"
          }
        ]
      }
    ]
  },
  "21:41": {
    "sections": [
      {
        "h": {
          "en": "Consolation, Not Coincidence",
          "bn": "সান্ত্বনা, কাকতালীয় নয়"
        },
        "p": [
          {
            "en": "Just before this verse, the deniers see the Prophet ﷺ and turn him into a joke: is this the man who mentions your gods? The mockery is the wound, and 21:41 is the dressing laid on it. Ibn Kathir opens his comment by saying Allah is consoling His Messenger for the pain and insult the idolaters caused him. Al-Qurtubi calls the verse a tasliyah, a consolation and comfort, to the Prophet ﷺ. The verse does not argue with the mockers first; it steadies the mocked.",
            "bn": "এ আয়াতের ঠিক আগেই কাফিররা নবী ﷺ-কে দেখে তাঁকে নিয়ে ঠাট্টা করে: এই কি সেই লোক যে তোমাদের দেবতাগুলোর কথা বলে? ঠাট্টাটাই ক্ষত, আর ২১:৪১ সেই ক্ষতের উপর রাখা মলম। ইবন কাসীর তাঁর আলোচনা শুরু করেন এই বলে যে মুশরিকদের ঠাট্টা ও কষ্ট দেওয়ার জবাবে আল্লাহ তাঁর রাসূলকে সান্ত্বনা দিচ্ছেন। কুরতুবী আয়াতটিকে বলেন তাসলিয়াহ, নবী ﷺ-এর জন্য এক সান্ত্বনা ও প্রবোধ। আয়াত আগে ঠাট্টাকারীদের সঙ্গে তর্কে নামে না, বরং যাকে ঠাট্টা করা হচ্ছে তাকে শক্ত করে দাঁড় করায়।"
          },
          {
            "en": "As-Sa'di draws the thread tight. Having quoted their sneer, is this the man who mentions your gods, he says Allah consoled the Prophet ﷺ by telling him that this was the habit of the earlier nations with their messengers. So the comfort is not a vague reassurance. It is specific: the exact treatment you are receiving has a long precedent, and you already know how that precedent ended. The scorn is old news, and old news is not a verdict against you.",
            "bn": "সাদী সুতোটা আরও টান টান করেন। তাদের বিদ্রুপটা তিনি উদ্ধৃত করেন: এই কি সেই লোক যে তোমাদের দেবতাদের কথা বলে? তারপর বলেন, আল্লাহ নবী ﷺ-কে এই বলে সান্ত্বনা দিলেন যে আগের জাতিগুলোও তাদের রাসূলদের সঙ্গে এমনই আচরণ করত। তাই এই সান্ত্বনা ভাসা-ভাসা কোনো আশ্বাস নয়, একেবারে নির্দিষ্ট: আপনার সঙ্গে যে আচরণ হচ্ছে, তার লম্বা নজির আছে, আর সেই নজির কীভাবে শেষ হয়েছিল তা আপনি জানেন। এই উপহাস পুরনো খবর, আর পুরনো খবর আপনার বিরুদ্ধে কোনো রায় নয়।"
          },
          {
            "en": "The Arabic opens with wa-laqad, a doubled emphasis that reads like an oath: already, and beyond doubt, messengers were ridiculed before you. At-Tabari fills in the sense: messengers from among Our messengers, whom We sent before you to their peoples. The point of the emphasis is reach. This is not a single bad crowd in a single city. It is a pattern as old as prophethood itself, and naming it as a pattern is the first mercy the verse offers to whoever carries the message now.",
            "bn": "আয়াতের শুরু ওয়ালাক্বাদ দিয়ে, দুই স্তরের জোর, শুনতে শপথের মতো: নিশ্চয়ই, কোনো সন্দেহ ছাড়াই, তোমার আগেও রাসূলদের নিয়ে ঠাট্টা করা হয়েছে। তাবারী অর্থটা পূর্ণ করেন: আমার রাসূলদের মধ্য থেকে কিছু রাসূল, যাঁদের তোমার আগে তাঁদের জাতির কাছে পাঠিয়েছিলাম। এই জোরের উদ্দেশ্য ব্যাপ্তি বোঝানো। ব্যাপারটা এক শহরের একদল খারাপ লোকের নয়। এটা নবুয়তের মতোই পুরনো এক চিরচেনা ধারা। আর একে ধারা হিসেবে চিনিয়ে দেওয়াই আজ যে এই বার্তা বহন করছে, তার প্রতি আয়াতের প্রথম রহমত।"
          }
        ]
      },
      {
        "h": {
          "en": "Messengers Before You",
          "bn": "তোমার আগের রাসূলগণ"
        },
        "p": [
          {
            "en": "The verse says messengers, in the plural, and before you. At-Tabari reads it as the messengers Allah sent to their nations ahead of Muhammad ﷺ, each met with the same reception. The Qur'an does not name them here, and the commentators do not force names into the gap. The weight sits on the number, not on the roster: whoever came calling people away from their idols was laughed at, so a single lifetime of scorn is a small sample drawn from a very long record.",
            "bn": "আয়াতে রাসূল শব্দটা বহুবচনে, সঙ্গে আছে তোমার আগে কথাটা। তাবারী এর অর্থ করেন: মুহাম্মদ ﷺ-এর আগে আল্লাহ তাঁদের জাতিগুলোর কাছে যেসব রাসূল পাঠিয়েছিলেন, তাঁদের প্রত্যেকে একই আচরণ পেয়েছেন। কুরআন এখানে তাঁদের নাম বলে না, আর মুফাসসিররাও সেই ফাঁকে জোর করে নাম বসান না। জোরটা সংখ্যায়, নামের তালিকায় নয়: যিনিই মানুষকে মূর্তি ছেড়ে আসতে ডেকেছেন, তাঁকে নিয়েই হাসাহাসি হয়েছে। তাই এক জীবনের উপহাস বহু লম্বা এক ইতিহাস থেকে তোলা ছোট্ট একটা নমুনা।"
          },
          {
            "en": "There is a quiet dignity in being told you stand in that line. At-Tabari closes his note by saying these mockers of yours will be no different from their forebears among the nations who denied their messengers, and the like of the punishment and wrath that fell on those will descend on these for mocking you. The consolation and the warning stand barely a sentence apart: you stand where the messengers stood, and your mockers stand where the destroyed once stood.",
            "bn": "এই কাতারে আপনি দাঁড়িয়ে আছেন, এ কথা শোনার মধ্যে একটা নীরব মর্যাদা আছে। তাবারী তাঁর আলোচনা শেষ করেন এই বলে: তোমাকে নিয়ে যারা ঠাট্টা করছে, তারা জাতিগুলোর মধ্যে তাদের সেই পূর্বসূরিদের চেয়ে আলাদা কিছু হবে না, যারা নিজেদের রাসূলদের অস্বীকার করেছিল। ওদের ওপর যে আযাব আর গযব নেমেছিল, তোমাকে ঠাট্টা করার কারণে তেমন আযাব-গযব এদের ওপরও নামবে। সান্ত্বনা আর সতর্কবাণী এখানে মাত্র এক বাক্যের ব্যবধানে: আপনি দাঁড়িয়ে আছেন সেখানে, যেখানে রাসূলরা দাঁড়িয়েছিলেন; আর আপনাকে যারা ঠাট্টা করে, তারা দাঁড়িয়ে আছে সেখানে, যেখানে একদিন ধ্বংস হয়ে যাওয়া জাতিরা দাঁড়িয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Ḥāqa Carries",
          "bn": "হাক্ব শব্দের ভার"
        },
        "p": [
          {
            "en": "The hinge of the verse is one verb: fa-ḥāqa. Al-Qurtubi glosses it as aḥāṭa wa-dāra, it encompassed and went round, so the punishment did not merely strike the mockers, it encircled them, closing in from every side with no gap to slip through. The image is of a siege rather than a single blow. What they had pushed to the far edge of their concern came back and drew a ring around them, tightening until there was nowhere left to stand.",
            "bn": "পুরো আয়াত ঘোরে একটা ক্রিয়াকে ঘিরে: ফাহাক্ব। কুরতুবী এর অর্থ করেন আহাত্বা ওয়া দা-রা, ঘিরে ধরল আর চারদিক থেকে বেষ্টন করল। অর্থাৎ শাস্তি ঠাট্টাকারীদের কেবল আঘাত করেনি, চারপাশ থেকে এমনভাবে ঘিরে ফেলেছে যে গলে বেরোনোর কোনো ফাঁক ছিল না। ছবিটা একটামাত্র আঘাতের নয়, অবরোধের। যে জিনিসকে তারা নিজেদের ভাবনার একেবারে কিনারায় ঠেলে রেখেছিল, সেটাই ফিরে এসে তাদের চারপাশে বৃত্ত টানল, আর চাপতে চাপতে এমন হলো যে দাঁড়ানোর জায়গাও রইল না।"
          },
          {
            "en": "Other commentators press a second shade of the same verb. Al-Baghawi says plainly that fa-ḥāqa here means nazala, it descended, it came down upon them. At-Tabari uses fa-wajaba wa-nazala, it became due and descended upon those who mocked, and as-Sa'di likewise reads it as nazala bihim, it came down on them. Between them the verb holds both motions at once: a thing that falls onto you from above and a thing that closes around you from every side, which is exactly how a dreaded outcome finally arrives.",
            "bn": "অন্য তাফসীরকারেরা একই ক্রিয়ার দ্বিতীয় একটি রঙে জোর দেন। বাগাভী সোজা বলেন, এখানে ফাহাক্ব মানে নাযালা, নেমে এল, তাদের উপর এসে পড়ল। তাবারী ব্যবহার করেন ফাওয়াজাবা ওয়া নাযালা, ঠাট্টাকারীদের উপর তা অবধারিত হয়ে নেমে এল, আর সাদীও একে পড়েন নাযালা বিহিম, তাদের উপর নেমে এল। দুইয়ে মিলে ক্রিয়াটি একসঙ্গে দুই গতি ধরে রাখে: যা উপর থেকে আপনার উপর পড়ে আর যা চারপাশ থেকে আপনাকে ঘিরে ধরে। ভয়ের জিনিস শেষমেশ ঠিক এভাবেই আসে।"
          },
          {
            "en": "Kept together, aḥāṭa and nazala describe a single event from two angles. The punishment descends, and in descending it surrounds; there is no direction the mockers can face that is clear of it. The Qur'an did not have to spend a second verb to say the doom came; ḥāqa alone tells you it came and that it left no exit behind it. That is the whole difference between a warning laughed at and a warning arrived, and this one verb carries it.",
            "bn": "একসঙ্গে রাখলে আহাত্বা আর নাযালা একই ঘটনাকে দুই দিক থেকে দেখায়। শাস্তি নেমে আসে, আর নেমে আসতে আসতে ঘিরে ফেলে। ঠাট্টাকারীরা যে দিকেই মুখ ফেরাক, কোনো দিকই সেই শাস্তি থেকে খালি নেই। কুরআনকে ধ্বংস এসেছিল বলতে দ্বিতীয় একটা ক্রিয়া খরচ করতে হয়নি। ফাহাক্ব একাই বলে দেয় তা এসেছিল আর পেছনে কোনো বেরোনোর পথ রাখেনি। ঠাট্টা করে উড়িয়ে দেওয়া সতর্কবাণী আর এসে পড়া সতর্কবাণীর গোটা ফারাক এটাই, আর এই একটি ক্রিয়াই তা বহন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Threat They Laughed Off",
          "bn": "যে শাস্তি নিয়ে হাসি"
        },
        "p": [
          {
            "en": "What was it that encircled them? The verse answers with a phrase that turns the sentence back on the mockers: mā kānū bihi yastahzi'ūn, the very thing they used to ridicule. Ibn Kathir identifies it as the punishment whose occurrence they deemed far-fetched. They had treated the threatened doom as a joke precisely because they were certain it would never land. The thing they were most confident was empty is the very thing that came and filled the whole horizon.",
            "bn": "যা তাদের ঘিরে ধরল, সেটা কী? আয়াত জবাব দেয় এমন এক বাক্যাংশে যা কথাটা ঠাট্টাকারীদের দিকেই ফিরিয়ে দেয়: মা কা-নূ বিহি ইয়াসতাহযিউন, যা নিয়ে তারা ঠাট্টা করত সেই জিনিসটাই। ইবন কাসীর একে চিহ্নিত করেন সেই শাস্তি হিসেবে, যার ঘটে যাওয়াকে তারা অসম্ভব মনে করত। তারা প্রতিশ্রুত ধ্বংসকে ঠাট্টার পাত্র বানিয়েছিল ঠিক এ কারণেই যে তারা নিশ্চিত ছিল ওটা কখনো আসবে না। যাকে তারা সবচেয়ে ফাঁপা ভেবেছিল, সেটাই এসে গোটা আকাশ ভরে দিল।"
          },
          {
            "en": "Al-Muyassar names it directly: the punishment that had been the object of their scoffing. At-Tabari sharpens it further: the trial and torment their own messengers had warned them was coming down upon them. So the messengers had pointed at a specific danger, the crowds had made that danger their favourite joke, and then the danger did exactly what the messengers said it would. The mockery and the answer to it are made, in the end, out of the very same material.",
            "bn": "মুয়াসসার একে সরাসরি নাম দেন: যে শাস্তি ছিল তাদের ঠাট্টার লক্ষ্য। তাবারী আরও ধারালো করেন: সেই বিপদ ও আযাব, যা নেমে আসার কথা তাদের নিজেদের রাসূলগণ তাদের সাবধান করে বলেছিলেন। অর্থাৎ রাসূলগণ একটা নির্দিষ্ট বিপদের দিকে আঙুল তুলেছিলেন, ভিড় সেই বিপদকে বানিয়েছিল তাদের প্রিয় ঠাট্টা, তারপর বিপদ ঠিক তা-ই করল যা রাসূলগণ বলেছিলেন। ঠাট্টা আর তার জবাব শেষ পর্যন্ত একই উপাদানে গড়া।"
          },
          {
            "en": "This is the verse's grim symmetry. What you mock is not weakened by your mockery; if it is real, it simply waits. The scoffers did not disarm the punishment by laughing at it, they only recorded, in advance, how completely they had misjudged it. The laughter is still hanging in the air when the thing laughed at arrives, and the sound of it becomes the exact measure of the error. Ridicule aimed at the truth returns, in full, to whoever aimed it.",
            "bn": "এখানেই আয়াতের নির্মম মিল। আপনি যাকে ঠাট্টা করেন, আপনার ঠাট্টায় তা দুর্বল হয় না; সত্যি হলে তা শুধু অপেক্ষা করে। ঠাট্টাকারীরা হেসে শাস্তিকে নিরস্ত্র করেনি, তারা কেবল আগেভাগে লিখে রেখেছিল যে জিনিসটাকে তারা কতটা ভুল মেপেছিল। হাসিটা তখনো বাতাসে ঝুলছে, এমন সময় যাকে নিয়ে হাসা হয়েছিল সেটা এসে হাজির, আর সেই হাসির শব্দই হয়ে ওঠে ভুলের নিখুঁত মাপকাঠি। সত্যের দিকে ছোড়া ঠাট্টা পুরোপুরি ছুড়ে দেওয়া লোকের কাছেই ফেরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Measured to the Mockery",
          "bn": "ঠাট্টার মাপেই ফেরত"
        },
        "p": [
          {
            "en": "Both al-Baghawi and al-Qurtubi add a single word that frames the whole event: jazā'an, as a recompense. What came down was the requital of their mockery, matched to it. This is not blind misfortune falling on unlucky people. It is an answer sized to a deed, the return on a specific choice to treat a warning as entertainment. Al-Qurtubi's encircling and this recompense are the same fact read twice over: the ring that closed around them was the wage that was owed.",
            "bn": "বাগাভী আর কুরতুবী দুজনেই একটি শব্দ জোড়েন যা গোটা ঘটনাটাকে কাঠামো দেয়: জাযাআন, প্রতিফল হিসেবে। যা নেমে এল তা ছিল তাদের ঠাট্টার বদলা, ঠিক তার মাপে। এটা অভাগা কিছু মানুষের উপর এলোমেলো এসে পড়া দুর্ভাগ্য নয়। এটা একটা কাজের মাপে দেওয়া জবাব, সতর্কবাণীকে তামাশা বানানোর নির্দিষ্ট সিদ্ধান্তের প্রতিদান। কুরতুবীর সেই ঘিরে ধরা আর এই প্রতিফল একই সত্য দুবার পড়া: যে বৃত্ত তাদের ঘিরে বন্ধ হলো, সেটাই ছিল প্রাপ্য মজুরি।"
          },
          {
            "en": "As-Sa'di finishes the thought with a hard image: the punishment came down on them, and the means were cut off from them, taqaṭṭaʿat ʿanhum al-asbāb, every rope they might have grabbed was severed. Then he turns it toward the reader's own time: so let these people beware, lest what struck those deniers strike them too. The verse is not a museum piece behind glass; it is a caution kept deliberately live for anyone tempted to make the very same joke today.",
            "bn": "সাদী ভাবনাটা শেষ করেন এক কঠিন ছবিতে: শাস্তি তাদের উপর নেমে এল, আর সব অবলম্বন তাদের কাছ থেকে কেটে গেল, তাক্বাত্তাআত আনহুমুল আসবাব, যে দড়িই তারা ধরতে পারত সব ছিঁড়ে গেল। তারপর তিনি একে পাঠকের নিজের সময়ের দিকে ঘুরিয়ে দেন: তাই এরা যেন সাবধান হয়, পাছে সেই অস্বীকারকারীদের যা পেয়েছিল তা এদেরও পায়। আয়াত কাচের ওপারে রাখা জাদুঘরের জিনিস নয়; আজ যে একই ঠাট্টা করতে চাইবে তার জন্য এটা ইচ্ছে করে জাগিয়ে রাখা এক সতর্কতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience and a Promise",
          "bn": "ধৈর্য আর এক প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Underneath the consolation sits a command. Al-Qurtubi reads the verse as telling the Prophet ﷺ, in effect: if these people mock you, messengers before you were mocked, so be patient as they were patient. And then, he notes, Allah promised him victory. The comfort is not an invitation to sit down with the hurt; it is a door opening onto endurance. You are shown the pattern precisely so that you can hold your place inside it the way the messengers before you held theirs.",
            "bn": "সান্ত্বনার নিচেই আছে একটা আদেশ। কুরতুবীর ব্যাখ্যায় আয়াতটা যেন নবী ﷺ-কে বলছে: এরা যদি তোমাকে নিয়ে ঠাট্টা করে, তবে মনে রেখো, তোমার আগের রাসূলদের নিয়েও ঠাট্টা করা হয়েছিল; তাই তাঁরা যেমন সবর করেছিলেন, তুমিও তেমনি সবর করো। কুরতুবী আরও উল্লেখ করেন, এরপর আল্লাহ তাঁকে বিজয়ের প্রতিশ্রুতি দেন। এই সান্ত্বনা কষ্ট নিয়ে বসে থাকার ডাক নয়; এটা ধৈর্যের দিকে খুলে যাওয়া একটা দরজা। এই ধারাটা আপনাকে দেখানো হয় ঠিক এ জন্যই, যাতে এর ভেতরে আপনি নিজের জায়গায় অটল থাকতে পারেন, যেমন আপনার আগের রাসূলরা অটল ছিলেন।"
          },
          {
            "en": "Ibn Kathir reaches for a sister verse to make the same point, 6:34: messengers were denied before you, but they bore the denial and the injury with patience until Our help reached them, and none can alter the words of Allah. The shape is identical to this one: scorn, then patience, then the arrival of a help that no one could hold back. The mockery of 21:41 is only the front end of a story whose ending was already written before it began.",
            "bn": "একই কথা বোঝাতে ইবন কাসীর এর কাছাকাছি আরেকটা আয়াত টেনে আনেন, ৬:৩৪: তোমার আগেও রাসূলদের অস্বীকার করা হয়েছিল, কিন্তু অস্বীকার আর কষ্ট তাঁরা সবরের সঙ্গে সয়ে গেছেন, যতক্ষণ না আমার সাহায্য তাঁদের কাছে পৌঁছেছে; আর আল্লাহর বাণী বদলানোর কেউ নেই। এ আয়াতের গড়নও হুবহু এক: ঠাট্টা, তারপর সবর, তারপর এমন সাহায্য যা কেউ ঠেকাতে পারেনি। ২১:৪১-এর ঠাট্টা তো কেবল একটা কাহিনির শুরুটুকু, যার শেষ লেখা হয়ে গিয়েছিল কাহিনি শুরুর আগেই।"
          },
          {
            "en": "On this verse the commentaries offer no sound, verse-specific hadith to add, and none should be invented to fill the gap; the tafsir itself carries the meaning fully. What they leave in its place is a discipline: the believer meets ridicule the way the messengers met it, with patience and with the quiet certainty that a warning laughed at is still, entirely, a warning. The steadiness the verse asks for is the same steadiness it promises will one day be vindicated.",
            "bn": "এ আয়াতের সঙ্গে যুক্ত করার মতো কোনো সহীহ হাদিস তাফসীরগুলো দেয় না, আর সেই ফাঁক ভরাতে কিছু বানিয়ে নেওয়াও চলে না; তাফসীর নিজেই অর্থটা পুরোপুরি বহন করে। হাদিসের জায়গায় তারা রেখে যায় একটা চর্চা: রাসূলরা যেভাবে ঠাট্টার মুখোমুখি হয়েছিলেন, মুমিনও সেভাবে হয়। সবর নিয়ে, আর এই শান্ত বিশ্বাস নিয়ে যে, হেসে উড়িয়ে দেওয়া সতর্কবাণীও পুরোপুরি সতর্কবাণীই থাকে। আয়াত যে অবিচলতা চায়, সেই অবিচলতাই একদিন সঠিক প্রমাণিত হবে বলে কথাও দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Charge to Level",
          "bn": "জীবিত কারো বিরুদ্ধে নয়"
        },
        "p": [
          {
            "en": "One thing must be said plainly, in case the verse is misread. It describes a class the Qur'an itself condemns: mockers who denied their messengers and were answered by the very doom they had scoffed at. It reports what happened to them; it hands no one today a licence to pass that verdict on any living person or community, to name a neighbour a doomed mocker, or to treat scorn received as proof of another's damnation. The judgement in the verse is Allah's, upon a people the text has already judged.",
            "bn": "একটা কথা পরিষ্কার বলে রাখা দরকার, যাতে কেউ আয়াতটা ভুল না বোঝে। আয়াত এমন এক দলের কথা বলছে, কুরআন নিজেই যাদের দোষী সাব্যস্ত করেছে: তারা নিজেদের রাসূলদের অস্বীকার করেছিল, আর যে ধ্বংস নিয়ে তামাশা করত, সেই ধ্বংসই এসে তাদের জবাব দিয়েছিল। আয়াত জানায় তাদের সঙ্গে কী ঘটেছিল। কিন্তু আজ কাউকে এই অনুমতি দেয় না যে সে কোনো জীবিত মানুষ বা জনগোষ্ঠীর ওপর সেই রায় চাপাবে, কোনো প্রতিবেশীকে ধ্বংস-নির্ধারিত ঠাট্টাকারী বলবে, কিংবা নিজের পাওয়া উপহাসকে অন্যের ধ্বংসের প্রমাণ ভাববে। আয়াতের রায় আল্লাহর, আর তা এমন এক জাতির ব্যাপারে, যাদের ফয়সালা কুরআন আগেই করে দিয়েছে।"
          },
          {
            "en": "What the verse asks of the living is turned inward, not outward. It is a warning to me about my own mockery and a comfort to me under someone else's, not a weapon to point at a face. As-Sa'di's let them beware is addressed to whoever is reading, not to a list of the already condemned. The verse closes no door on any person still able to turn back; it only refuses to let anyone laugh at the truth as though the laughter had settled it.",
            "bn": "জীবিত মানুষের কাছে আয়াত যা চায় তা ভেতরের দিকে ফেরানো, বাইরের দিকে নয়। এটা আমার নিজের ঠাট্টা নিয়ে আমার প্রতি সতর্কবাণী, আর অন্যের ঠাট্টার নিচে আমার জন্য সান্ত্বনা; কারও মুখের দিকে তাক করার অস্ত্র নয়। সাদীর সেই এরা যেন সাবধান হয় কথাটা যে পড়ছে তার উদ্দেশে বলা, আগে থেকেই দোষী কোনো তালিকার উদ্দেশে নয়। যে এখনো ফিরতে পারে তার জন্য আয়াত কোনো দরজা বন্ধ করে না; এটা শুধু কাউকে সত্যকে নিয়ে এভাবে হাসতে দেয় না যেন হাসিই তার ফয়সালা করে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mirror in the Mockery",
          "bn": "ঠাট্টার ভেতরের আয়না"
        },
        "p": [
          {
            "en": "So the verse hands the reader two postures to check. When you are the person laughed at for holding to something true, this is your ground: you stand in the oldest company there is, and a crowd's amusement has never once decided whether a thing is real. The messengers were not wrong because they were mocked; they were mocked because they were right, and the laughter aged very badly. Being scorned for the truth is a hard place to stand, but it has never been a lonely place.",
            "bn": "তাই আয়াত পাঠকের সামনে নিজের দুটো অবস্থান যাচাই করার সুযোগ রাখে। কোনো সত্য আঁকড়ে থাকার কারণে যখন আপনাকে নিয়ে হাসাহাসি হয়, তখন এটাই আপনার পায়ের নিচের মাটি: আপনি দাঁড়িয়ে আছেন সবচেয়ে পুরনো কাফেলায়, আর ভিড়ের হাসি কোনো দিন একবারও ঠিক করে দেয়নি কোনো কিছু সত্য কি না। ঠাট্টার শিকার হয়েছিলেন বলে রাসূলরা ভুল ছিলেন না; তাঁরা সঠিক ছিলেন বলেই ঠাট্টার শিকার হয়েছিলেন, আর সময় সেই হাসিকেই হাস্যকর বানিয়ে ছেড়েছে। সত্যের জন্য উপহাস সওয়া কঠিন, কিন্তু সেখানে আপনি কখনো একা নন।"
          },
          {
            "en": "And when you are the one doing the laughing, the verse asks a quieter question: are you answering the idea, or only avoiding it? Mockery is cheap because it costs nothing and proves nothing; it lets a person feel they have defeated a claim they never actually faced. The safest thing this verse teaches is to be slow to laugh at what warns you, and slower still to mistake a clever dismissal for a real reply. What you wave away today does not, on that account, go away.",
            "bn": "আর হাসছেন যখন আপনি নিজেই, তখন আয়াত একটা নিচু গলার প্রশ্ন করে: আপনি কি কথাটার জবাব দিচ্ছেন, নাকি শুধু এড়িয়ে যাচ্ছেন? ঠাট্টা সস্তা, কারণ তাতে কিছু খরচ হয় না, কিছু প্রমাণও হয় না। এতে মানুষ ভাবে, যে দাবির সে কখনো মুখোমুখিই হয়নি, তাকে সে হারিয়ে দিয়েছে। এ আয়াতের সবচেয়ে নিরাপদ শিক্ষা হলো: যা আপনাকে সাবধান করে, তা নিয়ে হাসার আগে থামুন; আর চতুর একটা তাচ্ছিল্যকে আসল জবাব ভেবে নেওয়ার আগে আরও বেশি থামুন। আজ আপনি যা উড়িয়ে দেন, উড়িয়ে দিয়েছেন বলেই তা চলে যায় না।"
          }
        ]
      }
    ]
  },
  "21:43": {
    "sections": [
      {
        "h": {
          "en": "Who Else Stands Guard",
          "bn": "আর কে পাহারা দেবে"
        },
        "p": [
          {
            "en": "The verse is the second half of a challenge. Just before it, 21:42 tells the Prophet ﷺ to ask who can guard them by night and by day from the Most Merciful, and observes that they turn away from the remembrance of their Lord. Ibn Kathir, in a passage the abridged English edition groups across 21:41 to 21:43, reads that question as a reminder of a favour: Allah Himself protects His creatures by night and by day and watches over them. The question in 21:43 then comes at the same claim from the other side.",
            "bn": "আয়াতটি একটি চ্যালেঞ্জের দ্বিতীয় অংশ। ঠিক আগে ২১:৪২ আয়াতে নবী ﷺ-কে বলা হয়েছে জিজ্ঞেস করতে, রাতে আর দিনে রহমানের হাত থেকে কে তাদের পাহারা দেবে। সঙ্গে এও বলা হয়েছে যে তারা তাদের রবের স্মরণ থেকে মুখ ফিরিয়ে আছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ২১:৪১ থেকে ২১:৪৩ পর্যন্ত এক অংশে রেখেছে। সেখানে তিনি প্রশ্নটিকে পড়েন এক অনুগ্রহের স্মরণ হিসেবে: রাতে-দিনে আল্লাহ নিজেই তাঁর সৃষ্টিকে রক্ষা করেন, তাদের দেখাশোনা করেন। ২১:৪৩ একই দাবির কাছে আসে উল্টো দিক থেকে।"
          },
          {
            "en": "At-Tabari names who is being asked. He opens: do these people, who were urging their Lord to bring the punishment on, have gods that will defend them if We bring Our punishment down on them and send Our might upon them? That ties the verse back to 21:37 and 21:38, where those addressed are told not to hurry Allah and they ask when the promise will come. Ibn Kathir's Arabic gloss even borrows the verb of 21:42: do they have gods that defend them and guard them, takla'uhum, other than Us?",
            "bn": "কাকে প্রশ্ন করা হচ্ছে, তাবারী তা স্পষ্ট করে দেন। তাঁর শুরুর কথা: যারা নিজেদের রবের কাছে আযাব তাড়াতাড়ি চেয়ে বসেছিল, আমি যদি তাদের উপর আযাব নামাই, আমার কঠোর আঘাত পাঠাই, তবে কি তাদের এমন উপাস্য আছে যারা তাদের রক্ষা করবে? এতে আয়াতটি ফিরে যায় ২১:৩৭ ও ২১:৩৮ আয়াতের কাছে। সেখানে তাদের বলা হয়েছে আল্লাহকে তাড়া না দিতে, আর তারা জানতে চেয়েছে প্রতিশ্রুতি কবে আসবে। ইবন কাসীরের আরবি ব্যাখ্যা তো ২১:৪২ আয়াতের ক্রিয়াটিই ধার নেয়: আমি ছাড়া তাদের কি এমন উপাস্য আছে, যারা তাদের ঠেকিয়ে রাখবে, তাদের পাহারা দেবে, তাকলাউহুম?"
          }
        ]
      },
      {
        "h": {
          "en": "Asked to Shame, Not to Learn",
          "bn": "প্রশ্নের ভেতরে ধমক"
        },
        "p": [
          {
            "en": "Am lahum alihatun: or have they gods. Al-Qurtubi and al-Baghawi both treat am here as a connective, so that the sense is simply a-lahum, have they? Ibn Kathir names the kind of question: an istifham of denial, reproach and rebuke. It is not asking for information. It expects the hearer to supply the answer, no, and to feel the reproof in having to give it. Ibn Kathir then says it outright: the matter is not as they imagined, nor as they claimed.",
            "bn": "আম লাহুম আলিহাতুন: নাকি তাদের কোনো উপাস্য আছে? কুরতুবী ও বাগাভী দুজনেই এখানে 'আম'-কে সংযোগের শব্দ ধরেন। অর্থটা তাই সোজা দাঁড়ায় 'আ-লাহুম', তাদের কি আছে? প্রশ্নটা কোন জাতের, ইবন কাসীর তার নাম দেন: অস্বীকার, ভর্ৎসনা আর তিরস্কারের প্রশ্ন। এ প্রশ্ন কোনো তথ্য জানতে চায় না। শ্রোতা নিজেই উত্তর দেবে, না, আর উত্তরটা দিতে গিয়েই ধমকটা টের পাবে। তারপর ইবন কাসীর সোজাসুজি বলে দেন: ব্যাপারটা তারা যেমন ভেবেছে, যেমন দাবি করেছে, তেমন নয়।"
          },
          {
            "en": "The word order drew comment too. Al-Baghawi says the verse holds a fronting and a postponing, and restores the plain order: am lahum alihatun min dunina tamna'uhum, have they gods besides Us who defend them? At-Tabari gives the same paraphrase and adds one word, minna: gods besides Us who defend them from Us. In at-Tabari's wording, then, the gods stand in a place other than Allah's, and the defence they are imagined to offer is a defence against Allah Himself. That is what makes the question unanswerable.",
            "bn": "শব্দের ক্রম নিয়েও কথা হয়েছে। বাগাভী বলেন, আয়াতে কিছু শব্দ আগে আর কিছু পরে এসেছে। স্বাভাবিক ক্রমে সাজালে দাঁড়ায়: আম লাহুম আলিহাতুন মিন দূনিনা তামনাউহুম, আমি ছাড়া তাদের কি এমন উপাস্য আছে যারা তাদের রক্ষা করবে? তাবারীও একই কথা বলেন, শুধু একটি শব্দ জুড়ে দেন, 'মিন্না'। অর্থাৎ আমি ছাড়া এমন উপাস্য, যারা আমার হাত থেকেই তাদের রক্ষা করবে। তাবারীর ভাষায় তাই উপাস্যগুলো আল্লাহর জায়গার বাইরে দাঁড়িয়ে, আর তাদের কাছে যে রক্ষার আশা, তা খোদ আল্লাহর বিরুদ্ধে রক্ষা। এ কারণেই প্রশ্নটির কোনো জবাব নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Shelter From What, Exactly",
          "bn": "আশ্রয়, কিন্তু কিসের থেকে"
        },
        "p": [
          {
            "en": "Defend them from what? Al-Qurtubi answers in a phrase: min dunina here means from Our punishment. The Muyassar puts the question the same way: have they gods that would defend them from Our punishment? As-Sa'di frames it a little more widely. If We intend harm for them, he paraphrases, is there anyone among their gods able to hold back that harm and the evil coming down on them? His paraphrase names no particular punishment; it speaks of any harm that Allah intends for them.",
            "bn": "রক্ষা করবে কিসের থেকে? কুরতুবী এক কথায় জবাব দেন: এখানে 'মিন দূনিনা' মানে আমার আযাব থেকে। মুয়াসসারও প্রশ্নটা একইভাবে রাখে: তাদের কি এমন উপাস্য আছে, যারা আমার আযাব থেকে তাদের ঠেকাবে? সা'দী ছবিটা একটু বড় করে আঁকেন। তাঁর ভাষ্যে প্রশ্নটা এরকম: আমি যদি তাদের অমঙ্গল চাই, তাদের উপাস্যদের মধ্যে কেউ কি আছে যে সেই অমঙ্গল আর নেমে আসা বিপদ আটকে দিতে পারে? তিনি নির্দিষ্ট কোনো শাস্তির নাম নেন না। আল্লাহ তাদের জন্য যে ক্ষতিই চান, তাঁর কথা সবকিছুকেই ধরে।"
          },
          {
            "en": "At-Tabari's version is the most concrete, because he has the people of 21:38 in view: if We let Our punishment fall on them and send Our might upon them. Laid side by side, the readings agree on the shape of the question. The danger comes from Allah, so any shelter would have to hold against Allah. Nothing created can stand in that place, and the rest of the verse says why, beginning with the weakness of the gods themselves.",
            "bn": "তাবারীর ভাষ্য সবচেয়ে নির্দিষ্ট, কারণ তাঁর চোখের সামনে ২১:৩৮ আয়াতের সেই লোকেরা: আমি যদি তাদের উপর আযাব নামাই, আমার কঠোর আঘাত পাঠাই। ব্যাখ্যাগুলো পাশাপাশি রাখলে প্রশ্নের কাঠামো নিয়ে সবাই একমত। বিপদ আসছে আল্লাহর কাছ থেকে, তাই যে আশ্রয়ই হোক, তাকে টিকতে হবে আল্লাহর বিরুদ্ধে। কোনো সৃষ্টি সে জায়গায় দাঁড়াতে পারে না। কেন পারে না, আয়াতের বাকি অংশ তা বলে দেয়, আর শুরু করে উপাস্যদের নিজেদের দুর্বলতা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Helpless in Their Own Cause",
          "bn": "নিজের বেলাতেই অসহায়"
        },
        "p": [
          {
            "en": "La yastati'una nasra anfusihim: they cannot help themselves. At-Tabari says that here Allah describes the gods with weakness and lowliness, as they truly are, and spells out the argument: how could their gods, whom they call on besides Us, defend them from Us, when they cannot even help themselves? Al-Baghawi glosses the help as defence: they cannot defend themselves. Al-Qurtubi makes clear whose weakness is meant: those whom these disbelievers claimed would come to their aid.",
            "bn": "লা ইয়াসতাতীঊনা নাসরা আনফুসিহিম: তারা নিজেদেরই সাহায্য করতে পারে না। তাবারী বলেন, এখানে আল্লাহ উপাস্যদের বর্ণনা দিয়েছেন তাদের আসল চেহারায়, দুর্বল আর তুচ্ছ হিসেবে। যুক্তিটাও তিনি খুলে বলেন: আমাকে বাদ দিয়ে যাদের তারা ডাকে, সেই উপাস্যরা আমার হাত থেকে তাদের কী করে বাঁচাবে, যখন নিজেদেরই সাহায্য করার ক্ষমতা তাদের নেই? বাগাভী সাহায্যের অর্থ করেন প্রতিরোধ: তারা নিজেদের রক্ষা করতে পারে না। কাদের দুর্বলতার কথা, কুরতুবী তা পরিষ্কার করেন: এই কাফিররা যাদের নিজেদের সাহায্যকারী বলে দাবি করত।"
          },
          {
            "en": "Then al-Qurtubi, al-Baghawi and the Muyassar draw the same conclusion in almost the same words: so how could they help those who worship them? The reasoning runs from the lesser case to the greater. A protector's first test is whether he can keep harm from his own person. Fail that, and every promise he makes on behalf of others is empty. The verse need not argue at length that the idols are false; it only has to point at what they cannot do.",
            "bn": "এরপর কুরতুবী, বাগাভী আর মুয়াসসার প্রায় একই ভাষায় একই সিদ্ধান্তে পৌঁছান: তাহলে যারা তাদের পূজা করে, তাদের সাহায্য ওরা করবে কী করে? যুক্তিটা ছোট থেকে বড়র দিকে যায়। রক্ষাকর্তার প্রথম পরীক্ষা, সে নিজের গা থেকে বিপদ সরাতে পারে কি না। এতেই যে ফেল করে, অন্যের হয়ে তার দেওয়া সব কথাই ফাঁকা। মূর্তিগুলো যে মিথ্যা, তা প্রমাণে আয়াতকে লম্বা তর্কে যেতে হয় না। ওরা কী পারে না, শুধু সেদিকে আঙুল তুললেই চলে।"
          },
          {
            "en": "The Qur'an uses this test more than once. In 7:192 and 7:197 the same words return: those you call on besides Him can neither help you nor help themselves. In this surah, at 21:66, Ibrahim (AS) puts it to his people over the broken idols, which could neither benefit them nor harm them, and that verse has its own reflection. Here the argument passes from the idol to the worshipper standing behind it: if the gods have no help even for themselves, there is none left over for him.",
            "bn": "কুরআন এই পরীক্ষা একাধিকবার করেছে। ৭:১৯২ ও ৭:১৯৭ আয়াতে একই কথা ফিরে আসে: তাঁকে ছাড়া যাদের তোমরা ডাক, তারা না তোমাদের সাহায্য করতে পারে, না নিজেদের। এই সূরাতেই ২১:৬৬ আয়াতে ইবরাহীম (আঃ) ভাঙা মূর্তিগুলোর সামনে দাঁড়িয়ে তাঁর কওমকে একই প্রশ্ন করেন: যা তোমাদের কোনো উপকারও করতে পারে না, ক্ষতিও না, তার উপাসনা কর? সে আয়াতের আলাদা আলোচনা আছে। এখানে যুক্তিটা মূর্তি থেকে সরে আসে তার পেছনে দাঁড়ানো উপাসকের দিকে। উপাস্যদের হাতে নিজেদের জন্যই সাহায্য নেই, তার জন্য আর কী থাকবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Four Glosses on Yushabun",
          "bn": "ইউসহাবূনের চার ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The verse closes with wa la hum minna yushabun, and the last word is where the commentators part. Its root, s-h-b, is the root of companionship, and the form is passive: they are not accompanied. But what kind of accompanying does a person in danger need? The answers gathered in the tafsirs fetched for this verse fall into four sets: defended, granted protection, helped or guarded, and accompanied by good. Each comes under a named early authority, and some names carry several.",
            "bn": "আয়াতের শেষ বাক্য ওয়া লা হুম মিন্না ইউসহাবূন, আর শেষ শব্দটিতে এসেই তাফসীরকারদের পথ আলাদা হয়ে যায়। এর ধাতু স-হ-ব, যা থেকে সঙ্গ বা সাহচর্যের অর্থ আসে। রূপটা কর্মবাচ্য: তাদের সঙ্গ দেওয়া হবে না। কিন্তু বিপদে পড়া মানুষের কেমন সঙ্গ দরকার? এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোতে উত্তরগুলো চারটি ভাগে পড়ে: রক্ষা করা, আশ্রয় দেওয়া, সাহায্য বা হেফাজত করা, আর কল্যাণের সঙ্গ দেওয়া। প্রতিটির পেছনে আছেন প্রথম যুগের কোনো না কোনো নামধারী ব্যক্তি, আর কারও কারও নামে একাধিক ব্যাখ্যা।"
          },
          {
            "en": "From Ibn Abbas the reports differ. Al-Qurtubi and al-Baghawi give his gloss as yumna'un, they will not be defended; Ibn Kathir records the same word from an unnamed other. At-Tabari carries yujarun, they will not be given protection, from Ibn Abbas through two separate chains. Ibn Kathir cites the same gloss from Ibn Abbas through al-Awfi, al-Baghawi has it through Atiyya, and al-Qurtubi notes that yujarun is at-Tabari's choice. Ibn Jurayj, in at-Tabari, relays a third gloss from Ibn Abbas: yunsarun, they will not be helped.",
            "bn": "ইবন আব্বাস (রাঃ) থেকে বর্ণনাগুলো এক রকম নয়। কুরতুবী ও বাগাভীর মতে তাঁর ব্যাখ্যা 'ইউমনাঊন', তাদের রক্ষা করা হবে না। ইবন কাসীর একই শব্দ আনেন নাম না বলা অন্য একজনের সূত্রে। তাবারী দুটি আলাদা সনদে ইবন আব্বাস (রাঃ) থেকে আনেন 'ইউজারূন', তাদের আশ্রয় দেওয়া হবে না। ইবন কাসীর একই ব্যাখ্যা আনেন আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে, বাগাভী আনেন আতিয়্যার সূত্রে, আর কুরতুবী জানান যে 'ইউজারূন' তাবারীর বেছে নেওয়া অর্থ। তাবারীতে ইবন জুরাইজ ইবন আব্বাস (রাঃ) থেকে তৃতীয় একটি ব্যাখ্যাও আনেন: 'ইউনসারূন', তাদের সাহায্য করা হবে না।"
          },
          {
            "en": "Mujahid is reported with yunsarun through Ibn Abi Najih, and with yuhfazun, they will not be guarded, through Ibn Jurayj; al-Qurtubi joins the two, helped meaning guarded. Qatada reads the word as companionship of another sort: they are not accompanied from Allah by any good. Al-Qurtubi's wording of Qatada adds that Allah does not make His mercy their companion. As-Sa'di's own gloss sits close to Mujahid's: they are not aided in their affairs from Our side.",
            "bn": "মুজাহিদ থেকে ইবন আবী নাজীহের সূত্রে এসেছে 'ইউনসারূন', আর ইবন জুরাইজের সূত্রে 'ইউহফাযূন', তাদের হেফাজত করা হবে না। কুরতুবী দুটিকে এক করে বলেন, সাহায্য মানে এখানে হেফাজত। কাতাদা শব্দটিকে পড়েন অন্য রকম সঙ্গ হিসেবে: আল্লাহর পক্ষ থেকে কোনো কল্যাণ তাদের সঙ্গী হবে না। কুরতুবী কাতাদার কথাটা আনেন আরেকটু যোগ করে: আল্লাহ তাঁর রহমতকে তাদের সঙ্গী বানান না। সা'দীর নিজের ব্যাখ্যা মুজাহিদের কাছাকাছি: আমার পক্ষ থেকে তাদের কাজে কোনো সহায়তা আসবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Gods or Their Worshippers",
          "bn": "উপাস্য, না উপাসক"
        },
        "p": [
          {
            "en": "A second question sits under the first: who are the hum, the they, of wa la hum? At-Tabari reports that the people of interpretation differed on this and on the word's meaning together. One group took it to mean the gods: the false gods are not accompanied by any good from Allah. At-Tabari places Qatada in this group. On that reading the whole verse stays with the idols to the end: they cannot help themselves, and nothing good from Allah attends them.",
            "bn": "প্রথম প্রশ্নের নিচে আরেকটা প্রশ্ন লুকিয়ে আছে: 'ওয়া লা হুম'-এর 'হুম', মানে 'তারা', কারা? তাবারী জানান, এ নিয়ে আর শব্দটির অর্থ নিয়ে একসঙ্গেই ব্যাখ্যাকারদের মতভেদ হয়েছে। একটি দল বলেছেন, এখানে উপাস্যদের কথা বলা হচ্ছে। সেই মিথ্যা উপাস্যদের সঙ্গে আল্লাহর পক্ষ থেকে কোনো কল্যাণ থাকে না। তাবারী কাতাদাকে এই দলে রাখেন। এই পাঠে পুরো আয়াতটি শেষ পর্যন্ত মূর্তিদের নিয়েই থাকে। তারা নিজেদের সাহায্য করতে পারে না, আর আল্লাহর কোনো কল্যাণও তাদের সঙ্গী নয়।"
          },
          {
            "en": "At-Tabari himself prefers the report from Ibn Abbas. The they, he says, are the disbelievers, and yushabun means they are not escorted under a grant of protection. On that reading the verse turns in its last clause from the gods to their worshippers. Both readings are on record, the first with Qatada and the second as at-Tabari's choice, and this article sets them side by side without choosing. What the two share is the first half: the gods cannot help themselves.",
            "bn": "তাবারী নিজে ইবন আব্বাস (রাঃ)-এর বর্ণনাটিকেই অগ্রাধিকার দেন। তাঁর মতে 'তারা' মানে কাফিররা, আর 'ইউসহাবূন' মানে আশ্রয়ের নিশ্চয়তা দিয়ে তাদের সঙ্গে কেউ থাকবে না। এই পাঠে আয়াতের শেষ বাক্যে কথা উপাস্য থেকে ঘুরে যায় তাদের উপাসকদের দিকে। দুটি পাঠই বর্ণিত আছে: প্রথমটি কাতাদার নামে, দ্বিতীয়টি তাবারীর পছন্দ হিসেবে। এখানে দুটিকে পাশাপাশি রাখা হলো, কোনোটিকে বেছে নেওয়া হলো না। দুই পাঠে যা মেলে, তা আয়াতের প্রথম অংশ: উপাস্যরা নিজেদের সাহায্য করতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Neighbour Against the Spears",
          "bn": "বর্শার মুখে আশ্রয়দাতা"
        },
        "p": [
          {
            "en": "At-Tabari's reason comes from Arab speech. The Arabs, he says, are reported to say ana laka jarun min fulanin wa sahib, I am your neighbour and your companion against so-and-so, meaning I give you protection and defend you. Al-Qurtubi and al-Baghawi cite the same expression and gloss it as one who protects you from him. The second of at-Tabari's two reports from Ibn Abbas explains the companion the same way: a person has a khafir, an escort, against whatever he fears, and that is what yushabun means.",
            "bn": "তাবারী তাঁর কারণটা আনেন আরবদের কথা থেকে। তিনি বলেন, আরবদের সম্পর্কে বর্ণিত আছে যে তারা বলত, 'আনা লাকা জারুন মিন ফুলানিন ওয়া সাহিব', অমুকের বিরুদ্ধে আমি তোমার প্রতিবেশী, তোমার সঙ্গী। মানে, আমি তোমাকে আশ্রয় দিচ্ছি, তোমাকে রক্ষা করব। কুরতুবী ও বাগাভীও একই কথাটা এনে অর্থ করেন: তার হাত থেকে যে তোমাকে বাঁচায়। ইবন আব্বাস (রাঃ) থেকে তাবারীর দুটি বর্ণনার দ্বিতীয়টিতেও সঙ্গীর ব্যাখ্যা একই রকম। যার যে বিপদের ভয়, তার বিরুদ্ধে তার সঙ্গে থাকে একজন 'খাফীর', পাহারাদার সঙ্গী। ইউসহাবূন বলতে সেটাই বোঝায়।"
          },
          {
            "en": "Al-Qurtubi adds a line of poetry, from a poet he does not name, to show the usage alive: he calls out at the top of his voice, seeking refuge, so that he may be given protection from it, while the spears draw near. The verb there is the same, yushab. The picture is of a man in danger shouting for someone to take him under protection before the blow lands. On at-Tabari's reading, the verse says that against Allah no one will answer that shout.",
            "bn": "কথাটা যে আরবদের মুখে চালু ছিল, তা দেখাতে কুরতুবী একটি কবিতার চরণ আনেন। কবির নাম তিনি বলেননি। চরণটির অর্থ: আশ্রয় চেয়ে সে গলা ফাটিয়ে ডাকছে, যাতে তাকে এর থেকে রক্ষার সঙ্গ দেওয়া হয়, আর বর্শাগুলো তখন একেবারে কাছে। সেখানেও ক্রিয়াটি একই, 'ইউসহাব'। ছবিটা এমন এক মানুষের, যে বিপদের মুখে চিৎকার করছে, আঘাত নামার আগেই কেউ যেন তাকে আশ্রয়ে নিয়ে নেয়। তাবারীর পাঠে আয়াতটি বলছে, আল্লাহর বিরুদ্ধে সেই ডাকে কেউ সাড়া দেবে না।"
          },
          {
            "en": "The same report from Ibn Abbas links the word to another verse: and He protects while none can protect against Him, wa huwa yujiru wa la yujaru 'alayh, which stands in 23:88. Allah gives protection; no one gives protection against Him. At-Tabari then folds the other glosses into his choice. If they are not escorted under protection, he reasons, and have no one to hold off Allah's punishment while Allah is angry with them, then they are not accompanied by any good and they are not helped either.",
            "bn": "ইবন আব্বাস (রাঃ)-এর একই বর্ণনা শব্দটিকে আরেকটি আয়াতের সঙ্গে জুড়ে দেয়: ওয়া হুয়া ইউজীরু ওয়া লা ইউজারু আলাইহ, তিনিই আশ্রয় দেন, আর তাঁর বিরুদ্ধে কেউ আশ্রয় দিতে পারে না। আয়াতটি ২৩:৮৮। আশ্রয় দেন আল্লাহ, তাঁর বিপক্ষে কেউ আশ্রয় দিতে পারে না। এরপর তাবারী বাকি ব্যাখ্যাগুলোকেও নিজের পছন্দের ভেতরে টেনে আনেন। তাঁর যুক্তি: আশ্রয়ের সঙ্গ যখন তারা পাবে না, আর আল্লাহর ক্রোধ মাথায় নিয়ে তাঁর আযাব ঠেকানোর কেউ যখন থাকবে না, তখন কোনো কল্যাণও তাদের সঙ্গী হবে না, কোনো সাহায্যও তারা পাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Hadith, No Verdict",
          "bn": "বর্ণনা নেই, ছাড়পত্রও নেই"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it, and none gives an occasion of revelation. Its context is its placement, in the run of verses from 21:36 that answers the disbelievers who met the Prophet ﷺ with ridicule and asked when the promised punishment would come. Ma'arif al-Qur'an's passage for this group, as fetched, deals with the haste of 21:37 and says nothing particular about this verse, so it is not cited here.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও বলেনি। আয়াতটির প্রেক্ষাপট তাই তার অবস্থান। ২১:৩৬ থেকে শুরু হওয়া এই ধারাবাহিক আয়াতগুলো সেই কাফিরদের জবাব দেয়, যারা নবী ﷺ-কে দেখলেই ঠাট্টা করত আর জানতে চাইত প্রতিশ্রুত আযাব কবে আসবে। এই অংশের জন্য মাআরিফুল কুরআনের যে আলোচনা পাওয়া গেছে, তা ২১:৩৭ আয়াতের তাড়াহুড়ার প্রসঙ্গ নিয়ে। এ আয়াত সম্পর্কে আলাদা কিছু তাতে নেই, তাই এখানে তার উল্লেখ নেই।"
          },
          {
            "en": "One thing should be said plainly. The verse describes the idolaters it addresses and the gods they relied on, and its rebuke belongs to them as the text describes them. It licenses nothing against any living person or community: no one may use it to brand a neighbour, a family or a people as doomed or beyond Allah's protection. Its question is meant to be asked by each reader of himself, about whatever he leans on in place of Allah.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি যাদের সম্বোধন করছে, সেই মূর্তিপূজারি আর তাদের ভরসার উপাস্যদের বর্ণনা দেয়। এর ভর্ৎসনা তাদেরই প্রাপ্য, ঠিক যেভাবে আয়াত তাদের বর্ণনা করেছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কোনো প্রতিবেশী, পরিবার বা জাতিকে ধ্বংসপ্রাপ্ত কিংবা আল্লাহর আশ্রয়ের বাইরে বলে দাগানোর কাজে একে ব্যবহার করা যায় না। এর প্রশ্নটা প্রত্যেক পাঠকের নিজের কাছে করার জন্য: আল্লাহর জায়গায় আমি কিসের উপর ভর দিয়ে আছি?"
          }
        ]
      },
      {
        "h": {
          "en": "What I Lean On",
          "bn": "আমি কিসে ভর দিই"
        },
        "p": [
          {
            "en": "As-Sa'di draws the consequence in a single line. Whoever is not aided by Allah is forsaken in his affairs, makhdhul: he can neither bring himself a benefit nor push away a harm. In his reading that is the condition of anyone left without Allah's help, whatever else he may hold. The next verse, 21:44, suggests why the deniers felt so safe: they and their fathers were given enjoyment of this world until their lives grew long.",
            "bn": "সা'দী পরিণামটা এক বাক্যে বলে দেন। আল্লাহর সহায়তা যে পায় না, সে তার সব কাজে অসহায় হয়ে পড়ে, 'মাখযূল'। সে নিজের জন্য কোনো উপকার আনতে পারে না, কোনো ক্ষতিও ঠেকাতে পারে না। তাঁর পাঠে এটাই সেই মানুষের অবস্থা, যে আল্লাহর সাহায্য থেকে বঞ্চিত, তার হাতে আর যা-ই থাকুক। পরের আয়াত ২১:৪৪ বলে দেয়, অস্বীকারকারীরা নিজেদের এত নিরাপদ ভাবত কেন। তাদের আর তাদের বাপদাদাদের দুনিয়ার ভোগের সামগ্রী দেওয়া হয়েছিল, আর এভাবে তাদের আয়ু দীর্ঘ হয়ে গিয়েছিল।"
          },
          {
            "en": "The application is not hard to find. Few readers bow to stone, but most of us have something we quietly count on to stand between us and what Allah decrees: a salary, a family name, a powerful acquaintance, our own cleverness. The verse puts one question to each of them. Can it help itself? Every created thing fails that test in the end. The guard by night and by day of 21:42 is the Most Merciful Himself, and the fitting answer is the remembrance the deniers turned away from.",
            "bn": "নিজের জীবনে এর প্রয়োগ খুঁজে পেতে কষ্ট হয় না। পাথরের সামনে মাথা নোয়ানো পাঠক কম। তবু আমাদের প্রায় সবারই এমন কিছু আছে, যার উপর মনে মনে ভরসা রাখি যে আল্লাহর ফয়সালা আর আমার মাঝে সে দাঁড়াবে। বেতন, বংশের নাম, প্রভাবশালী চেনা লোক, নিজের বুদ্ধি। আয়াতটি প্রত্যেকটিকে একটাই প্রশ্ন করে: সে কি নিজেকে বাঁচাতে পারে? শেষ পর্যন্ত প্রতিটি সৃষ্টি এ পরীক্ষায় হেরে যায়। ২১:৪২ আয়াতের রাত-দিনের পাহারাদার স্বয়ং রহমান। তাই এর উপযুক্ত জবাব সেই জিকির, যা থেকে অস্বীকারকারীরা মুখ ফিরিয়ে নিয়েছিল।"
          }
        ]
      }
    ]
  },
  "21:45": {
    "sections": [
      {
        "h": {
          "en": "Warned Through Revelation Alone",
          "bn": "সতর্কবাণীর একটিই পথ"
        },
        "p": [
          {
            "en": "Qul innama undhirukum bi-l-wahy, wa la yasma'u s-summu d-du'a'a idha ma yundharun: say, I only warn you by revelation; but the deaf do not hear the call when they are warned. In Arabic it is 11 words, in two halves. The first is a command to the Prophet ﷺ to define his own warning. The second turns from the speaker to the listeners and names what goes wrong on their side. Between the halves sits the whole difficulty of calling people to the truth: a true message, and an ear that will not take it in.",
            "bn": "কুল ইন্নামা উনযিরুকুম বিল-ওয়াহয়ি, ওয়া লা ইয়াসমাউস সুম্মুদ দুআআ ইযা মা ইউনযারূন: বলো, আমি তো তোমাদের সতর্ক করি কেবল ওয়াহী দিয়ে; কিন্তু বধিররা ডাক শোনে না, যখন তাদের সতর্ক করা হয়। আরবিতে মাত্র ১১টি শব্দ, দুই ভাগে। প্রথম ভাগে নবী ﷺ-কে আদেশ করা হচ্ছে, নিজের সতর্কবাণীর পরিচয় তিনি নিজেই দেবেন। দ্বিতীয় ভাগে কথা ঘুরে যায় বক্তা থেকে শ্রোতার দিকে, আর জানিয়ে দেয় গোলমালটা কোথায়, শ্রোতার দিকে। এ দুই ভাগের মাঝখানেই দাওয়াতের পুরো সমস্যাটা ধরা আছে। বার্তা সত্য, অথচ কান তা ভেতরে নিতে রাজি নয়।"
          },
          {
            "en": "At-Tabari places the verse inside the argument the surah has been building. Allah tells His Prophet: say, O Muhammad, to these people who said let him bring us a sign as the former ones were sent, the demand recorded in 21:5. The answer offers no sign on demand. It names what he already brings: I warn you, O people, by the revelation of Allah which He reveals to me from Himself, and through it I make you fear His might. The proof they asked for is replaced by the warning they already had.",
            "bn": "তাবারী আয়াতটিকে বসান সেই বিতর্কের ভেতরে, যা সূরাটি ধাপে ধাপে গড়ে তুলছে। আল্লাহ তাঁর নবীকে বলছেন: হে মুহাম্মাদ, যারা বলেছিল, আগের রাসূলদের যেমন পাঠানো হয়েছিল তেমন কোনো নিদর্শন সে আমাদের এনে দিক, তাদের বলে দাও। এই দাবির কথা আছে ২১:৫ আয়াতে। জবাবে কোনো ফরমায়েশি নিদর্শন দেওয়া হয় না। বলা হয়, তিনি যা নিয়ে এসেছেন সেটাই: হে লোকেরা, আমি তোমাদের সতর্ক করি আল্লাহর সেই ওয়াহী দিয়ে, যা তিনি নিজের কাছ থেকে আমার কাছে পাঠান, আর তা দিয়েই তোমাদের তাঁর পাকড়াওয়ের ভয় দেখাই। তারা যে প্রমাণ চেয়েছিল, তার জায়গায় দাঁড়ায় সেই সতর্কবাণী, যা তাদের হাতে আগে থেকেই ছিল।"
          },
          {
            "en": "What revelation means here, the sources answer in a word. At-Tabari relays from Qatada: by this Qur'an. Al-Qurtubi and al-Baghawi gloss the clause the same way: I make you fear, I caution you, with the Qur'an. Al-Muyassar phrases it as a restriction: I make you fear the punishment only by a revelation from Allah, and that is the Qur'an. The particle innama, only, carries the weight. The warning has a single channel, and it is the book these listeners were already hearing recited.",
            "bn": "এখানে ওয়াহী বলতে কী বোঝানো হয়েছে, তাফসীরগুলো তার জবাব দেয় এক কথায়। তাবারী কাতাদা থেকে আনেন: অর্থাৎ এই কুরআন দিয়ে। কুরতুবী ও বাগাভীও একই ব্যাখ্যা দেন: আমি তোমাদের ভয় দেখাই, সাবধান করি কুরআন দিয়ে। মুয়াসসার কথাটা বলেন সীমা টেনে: আল্লাহর কাছ থেকে আসা ওয়াহী ছাড়া অন্য কিছু দিয়ে আমি তোমাদের আযাবের ভয় দেখাই না, আর সে ওয়াহী হলো কুরআন। ভারটা বহন করছে ইন্নামা শব্দটি, যার মানে কেবল। সতর্কবাণী আসার পথ একটাই। আর সেটা সেই কিতাব, যার তিলাওয়াত এ শ্রোতারা আগে থেকেই শুনে আসছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Messenger With No Treasuries",
          "bn": "যাঁর হাতে কোনো ভান্ডার নেই"
        },
        "p": [
          {
            "en": "As-Sa'di reads the command as addressed through the Prophet ﷺ to all people, and he spells out what innama shuts out. I am only a messenger, he paraphrases: I bring you nothing from myself, I do not hold the treasuries of Allah, I do not know the unseen, and I do not say that I am an angel. I only warn you with what Allah has revealed to me. His wording echoes the Qur'an's own language elsewhere, though he cites no verse for it.",
            "bn": "সা'দীর মতে আদেশটি নবী ﷺ-এর মাধ্যমে সব মানুষের উদ্দেশে, আর ইন্নামা শব্দটি কোন কোন দাবি বাদ দিয়ে দেয়, তিনি তা খুলে বলেন। তাঁর ভাষায় নবী যেন বলছেন: আমি কেবল একজন রাসূল। নিজের পক্ষ থেকে তোমাদের কাছে কিছু আনি না। আল্লাহর ভান্ডার আমার কাছে নেই, গায়েবও আমি জানি না, আর নিজেকে ফেরেশতাও দাবি করি না। আল্লাহ আমার কাছে যা ওয়াহী করেছেন, শুধু তা দিয়েই তোমাদের সতর্ক করি। তাঁর এ ভাষা কুরআনের অন্য জায়গার ভাষার প্রতিধ্বনি, যদিও তিনি কোনো আয়াতের উল্লেখ করেননি।"
          },
          {
            "en": "Then as-Sa'di draws the consequence. If you respond, you have responded to Allah, and He will reward you for it; if you turn away and resist, nothing of the matter is in my hand, for the matter is Allah's and all decree belongs to Him. Ibn Kathir makes the same point from the messenger's side: I am only a conveyer from Allah of the punishment and the exemplary penalty with which I warn you, and none of it comes from anything but what Allah has revealed to me.",
            "bn": "এরপর সা'দী এর ফল টানেন। তোমরা সাড়া দিলে আসলে আল্লাহর ডাকেই সাড়া দিলে, আর তিনিই এর প্রতিদান দেবেন। মুখ ফিরিয়ে নিলে আর বিরোধিতা করলে, ব্যাপারটার কিছুই আমার হাতে নেই। সব বিষয় আল্লাহর, তাকদীরও পুরোটাই তাঁর। ইবন কাসীর একই কথা বলেন রাসূলের দিক থেকে। আমি তো শুধু আল্লাহর পক্ষ থেকে পৌঁছে দিই সেই আযাব আর দৃষ্টান্তমূলক শাস্তির খবর, যার ভয় তোমাদের দেখাই। এর কিছুই আল্লাহ আমার কাছে যা ওয়াহী করেছেন, তার বাইরের নয়।"
          },
          {
            "en": "This disclaimer is not modesty for its own sake; it moves the argument. A demand for a sign treats the messenger as a wonder-worker who must perform on cue. The answer relocates the proof in the message. If the warning is refused, it is not a man who has been turned down, and the warning loses nothing of its weight. That is why the second half of the verse speaks about the listeners and says nothing about the speaker's skill.",
            "bn": "এ অস্বীকার শুধু বিনয় দেখানোর জন্য নয়, এতে যুক্তির মোড় ঘুরে যায়। নিদর্শনের দাবি রাসূলকে বানিয়ে ফেলে এমন কেউ, যাকে ফরমায়েশমতো অলৌকিক কাণ্ড দেখাতে হবে। জবাবটা প্রমাণকে সরিয়ে আনে বার্তার ভেতরে। সতর্কবাণী কেউ ফিরিয়ে দিলে কোনো মানুষকে ফিরিয়ে দেওয়া হলো না, আর বাণীর ভারও তাতে একটুও কমে না। এ কারণেই আয়াতের দ্বিতীয় ভাগ কথা বলে শ্রোতাদের নিয়ে। বক্তার দক্ষতা নিয়ে সেখানে একটি কথাও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways to Voice One Verb",
          "bn": "এক ক্রিয়ার তিন রকম পাঠ"
        },
        "p": [
          {
            "en": "The second half carries a difference of reading that changes who is doing what. Most of the readers of the great cities, as at-Tabari puts it, read wa la yasma'u s-summu, with the verb opening on ya' with fatha: the deaf do not hear. He explains that the verb is then the act of the deaf themselves. Al-Baghawi gives the same reading as that of the other readers, everyone apart from Ibn 'Amir, with as-summu in the nominative. On this reading the failure belongs to the listeners.",
            "bn": "আয়াতের দ্বিতীয় ভাগে পাঠের এমন এক পার্থক্য আছে, যাতে কাজটা কে করছে সেটাই বদলে যায়। তাবারীর ভাষায় বড় বড় নগরের অধিকাংশ কারি পড়েছেন ওয়া লা ইয়াসমাউস সুম্মু, ক্রিয়ার শুরুতে ইয়া, তাতে যবর: বধিররা শোনে না। তিনি বুঝিয়ে দেন, এ পাঠে শোনা না-শোনার কাজটা বধিরদের নিজেদের। বাগাভীও এ পাঠকে বলেন বাকি কারিদের পাঠ, অর্থাৎ ইবন আমির ছাড়া সবার, যেখানে আস-সুম্মু কর্তৃকারকে। এ পাঠে ব্যর্থতার দায় শ্রোতাদের।"
          },
          {
            "en": "Ibn 'Amir read wa la tusmi'u s-summa, with ta' carrying damma, the mim with kasra, and as-summa in the accusative. Al-Baghawi says this makes the address to the Prophet ﷺ, and al-Qurtubi gives the sense: you, O Muhammad, do not make the deaf hear the call. Al-Qurtubi names others who read with Ibn 'Amir here: as-Sulami as well, Abu Haywa and Yahya ibn al-Harith. On this reading the line becomes a word to the Messenger about the limit of his own reach.",
            "bn": "ইবন আমির পড়েছেন ওয়া লা তুসমিউস সুম্মা: তা-তে পেশ, মীমে যের, আর আস-সুম্মা কর্মকারকে। বাগাভী বলেন, এ পাঠে সম্বোধনটা নবী ﷺ-এর প্রতি। কুরতুবী অর্থটা দেন এভাবে: হে মুহাম্মাদ, তুমি বধিরদের ডাক শোনাতে পারবে না। এ পাঠে ইবন আমিরের সঙ্গে আর যাঁরা ছিলেন, কুরতুবী তাঁদের নামও দেন: সুলামীও, তা ছাড়া আবু হাইওয়া আর ইয়াহইয়া ইবনুল হারিস। এ পাঠে বাক্যটি হয়ে যায় রাসূলের প্রতি এক কথা, তাঁর নিজের নাগালের সীমা নিয়ে।"
          },
          {
            "en": "Al-Qurtubi records a third reading. Abu 'Abd ar-Rahman as-Sulami and Muhammad ibn as-Samayfa' read wa la yusma'u, with ya' carrying damma and the mim with fatha, the verb in the passive, and as-summu in the nominative: the deaf are not made to hear. Al-Qurtubi explains it as meaning that Allah does not make them hear. So a single verb, read three ways, points in turn at the listener, at the messenger, and at the One who gives hearing.",
            "bn": "কুরতুবী তৃতীয় আরেকটি পাঠও লিখে রাখেন। আবু আবদির রহমান সুলামী ও মুহাম্মাদ ইবনুস সামাইফা' পড়েছেন ওয়া লা ইউসমাউ: ইয়াতে পেশ, মীমে যবর, ক্রিয়াটি কর্মবাচ্যে, আর আস-সুম্মু কর্তৃকারকে। অর্থ দাঁড়ায়, বধিরদের শোনানো হয় না। কুরতুবীর ব্যাখ্যায় এর মানে, আল্লাহ তাদের শোনান না। তাহলে একই ক্রিয়া তিনটি পাঠে পালা করে তিনটি দিকে আঙুল তোলে: শ্রোতার দিকে, রাসূলের দিকে, আর যিনি শোনার শক্তি দেন সেই মহান সত্তার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Preference, Not a Verdict",
          "bn": "পছন্দ জানানো, রায় দেওয়া নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi also records an objection to Ibn 'Amir's reading. Some scholars of the language rejected it, he says, arguing that if the verse addressed the Prophet ﷺ it ought to have ended idha ma tundhiruhum, when you warn them, rather than idha ma yundharun, when they are warned. He then gives an-Nahhas's reply: that is permissible, because the meaning is already known. On that reply, the move from you to they leaves the sense intact.",
            "bn": "ইবন আমিরের পাঠ নিয়ে একটি আপত্তির কথাও কুরতুবী লিখে রাখেন। তিনি বলেন, ভাষাবিদদের কেউ কেউ এ পাঠ প্রত্যাখ্যান করেছেন। তাঁদের যুক্তি, সম্বোধন যদি নবী ﷺ-এর প্রতিই হয়, তবে আয়াতের শেষে থাকা উচিত ছিল ইযা মা তুনযিরুহুম, যখন তুমি তাদের সতর্ক করো। ইযা মা ইউনযারূন, যখন তাদের সতর্ক করা হয়, নয়। এরপর কুরতুবী নাহহাসের জবাব আনেন: এমন বলা বৈধ, কারণ অর্থ তো জানাই আছে। এ জবাব অনুযায়ী তুমি থেকে তারা-তে সরে গেলেও অর্থে কোনো ফাঁক পড়ে না।"
          },
          {
            "en": "At-Tabari states a position of his own: the right reading in our view, he writes, is the reading followed by the readers of the cities, because the authoritative body of readers agrees on it. That is his preference and his stated reason, and it is reported here as no more than that. Ibn 'Amir's wording, for its part, is the wording the Qur'an uses elsewhere: in 27:80 and 30:52 the Prophet ﷺ is told that he will not make the deaf hear the call when they turn their backs, retreating.",
            "bn": "তাবারী নিজের অবস্থান পরিষ্কার করে বলেন: আমাদের মতে সঠিক পাঠ সেটাই, যা নগরগুলোর কারিরা পড়েন, কারণ নির্ভরযোগ্য কারিদের সবাই এতে একমত। এটা তাঁর পছন্দ আর তার পক্ষে তাঁর দেওয়া কারণ। এখানে তা এর বেশি কিছু হিসেবে আনা হচ্ছে না। অন্যদিকে ইবন আমিরের পাঠের শব্দগুলো কুরআনেরই অন্য জায়গার শব্দ। ২৭:৮০ ও ৩০:৫২ আয়াতে নবী ﷺ-কে বলা হয়েছে, বধিররা যখন পিঠ ফিরিয়ে চলে যায়, তখন তুমি তাদের ডাক শোনাতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Working Ears, Closed Hearing",
          "bn": "কান সচল, শোনা বন্ধ"
        },
        "p": [
          {
            "en": "None of the commentators fetched here takes the deafness as a fault in the ear. At-Tabari gives the meaning: whoever disbelieves in Allah does not turn the hearing of his heart towards the admonitions and reminders in Allah's revelation, to be reminded by them, take the lesson and be held back from the misguidance he persists in, when it is recited to him and meant for him. Instead he turns away from taking the lesson and from thinking about it, acting as a deaf man acts.",
            "bn": "এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁদের কেউই এ বধিরতাকে কানের ত্রুটি বলে ধরেননি। তাবারী অর্থ বলেন এভাবে: আল্লাহর প্রতি যে কুফরি করে, আল্লাহর ওয়াহীতে যে উপদেশ আর স্মরণ আছে, সেদিকে সে অন্তরের কান পাতে না। পাতলে সে স্মরণ করত, শিক্ষা নিত, যে গোমরাহিতে আটকে আছে তা থেকে ফিরে আসত, যখন তা তাকে পড়ে শোনানো হয় আর তাকেই উদ্দেশ্য করে বলা হয়। সে বরং শিক্ষা নেওয়া আর ভেবে দেখা থেকে মুখ ফিরিয়ে নেয়। আচরণ করে বধিরের মতো, যে তাকে বলা কথা শোনেই না যে তার উপর আমল করবে।"
          },
          {
            "en": "At-Tabari adds that the people of interpretation said the like, and relays Qatada: the disbeliever has gone deaf to the Book of Allah; he does not hear it, does not benefit from it and does not understand it, as the believer and the people of faith hear it. Al-Muyassar says the same in a phrase: the disbelievers do not hear what is put to them with the hearing of reflection, sama' tadabbur, when they are warned, and so they draw no benefit from it.",
            "bn": "তাবারী যোগ করেন, তাফসীরকারেরাও এমনই বলেছেন, আর কাতাদার কথা আনেন: কাফির আল্লাহর কিতাবের ব্যাপারে বধির হয়ে গেছে। সে তা শোনে না, তা থেকে উপকার নেয় না, তা বোঝেও না, যেভাবে মুমিন আর ঈমানদাররা তা শোনে। মুয়াসসার একই কথা বলেন অল্প কথায়। সতর্ক করা হলে তাদের সামনে যা পেশ করা হয়, কাফিররা তা শোনে না সামাউ তাদাব্বুর দিয়ে, মানে ভেবে দেখার শোনা দিয়ে। তাই তা থেকে তারা কোনো উপকার পায় না।"
          },
          {
            "en": "The surah has already shown this kind of hearing. In 21:2 no fresh reminder comes to them from their Lord except that they listen to it while they are at play, and 21:3 adds, with their hearts distracted. The sound reached them; they listened. Read beside those verses, the deafness of 21:45 is not silence. It is a reminder heard and set aside, the same words arriving at an ear that has already decided not to keep them.",
            "bn": "এ ধরনের শোনার ছবি সূরাটি আগেই দেখিয়েছে। ২১:২ আয়াতে আছে, তাদের রবের কাছ থেকে নতুন যে উপদেশই তাদের কাছে আসে, তারা তা শোনে খেলাচ্ছলে। আর ২১:৩ আয়াত যোগ করে, তাদের অন্তর থাকে উদাসীন। আওয়াজ তাদের কানে পৌঁছেছিল, তারা শুনেছিলও। সেই আয়াতগুলোর পাশে রেখে পড়লে বোঝা যায়, ২১:৪৫-এর বধিরতা মানে নিস্তব্ধতা নয়। এ হলো শোনা উপদেশকে পাশে সরিয়ে রাখা। একই কথা এসে পড়ে এমন কানে, যা আগেই ঠিক করে রেখেছে, এ কথা সে রাখবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing Needs a Receiver",
          "bn": "শোনার জন্য চাই গ্রহণের জায়গা"
        },
        "p": [
          {
            "en": "As-Sa'di draws the clearest picture. The deaf man does not hear a voice because his hearing has been spoiled and put out of use; for hearing to happen there must be, along with the voice, a place able to receive it. In the same way revelation is a cause of life for hearts and souls, and of understanding from Allah. But when the heart is not receptive to hearing guidance, it stands towards guidance and faith as the deaf man stands towards sounds.",
            "bn": "ছবিটা সবচেয়ে স্পষ্ট করে আঁকেন সা'দী। বধির লোক আওয়াজ শোনে না, কারণ তার শ্রবণশক্তি নষ্ট হয়ে অকেজো পড়ে আছে। শোনার জন্য শুধু আওয়াজ থাকলেই চলে না, তা গ্রহণ করার মতো একটা জায়গাও থাকতে হয়। ওয়াহীর ব্যাপারটাও তেমন। ওয়াহী অন্তর আর রূহকে জীবন দেয়, আল্লাহর কথা বোঝার পথ খুলে দেয়। কিন্তু অন্তর যদি হিদায়াতের কথা শোনার মতো অবস্থায় না থাকে, তবে হিদায়াত আর ঈমানের বেলায় সে অন্তর ঠিক তেমন, আওয়াজের বেলায় বধির যেমন।"
          },
          {
            "en": "These idolaters, he concludes, are deaf to guidance, so their not being guided should cause no surprise, especially in their present state, when the punishment has not yet come to them nor its pain touched them. The next verse, 21:46, takes up what a mere touch of it would draw from them; that belongs to its own page and is only pointed at here. As-Sa'di's remark leaves the matter on a note of timing: they are deaf while nothing yet hurts.",
            "bn": "তিনি উপসংহার টানেন: এই মুশরিকরা হিদায়াতের ব্যাপারে বধির, তাই তারা হিদায়াত পায় না দেখে অবাক হওয়ার কিছু নেই। বিশেষ করে এখনকার অবস্থায়, যখন আযাব তাদের কাছে আসেনি, তার যন্ত্রণাও তাদের ছোঁয়নি। আযাবের সামান্য ছোঁয়া লাগলে তাদের মুখ থেকে কী বেরোবে, সে কথা পরের আয়াত ২১:৪৬-এর। তার আলোচনা তার নিজের পাতায়, এখানে শুধু ইঙ্গিত। সা'দীর মন্তব্য কথাটাকে সময়ের সঙ্গে বেঁধে দেয়। যতক্ষণ কিছুতে ব্যথা লাগছে না, ততক্ষণ তারা বধির।"
          },
          {
            "en": "Ibn Kathir and al-Qurtubi frame the deafness in the Qur'an's language of sealing. For Ibn Kathir the warning does not avail a person whose inner sight Allah has blinded and whose hearing and heart He has sealed. For al-Qurtubi the deaf are those whose hearts Allah has made deaf, whose hearing He has sealed and over whose sight He has set a covering, against understanding the signs and hearing the truth. This page reports their wording and takes no further side on how the sealing works.",
            "bn": "ইবন কাসীর ও কুরতুবী এ বধিরতাকে বোঝান কুরআনের মোহর মারার ভাষায়। ইবন কাসীরের মতে, আল্লাহ যার অন্তর্দৃষ্টি অন্ধ করে দিয়েছেন আর যার কান ও অন্তরে মোহর মেরে দিয়েছেন, এ সতর্কবাণী তার কোনো কাজে আসে না। কুরতুবীর মতে বধির তারা, যাদের অন্তরকে আল্লাহ বধির করে দিয়েছেন, কানে মোহর মেরেছেন, চোখে পর্দা টেনে দিয়েছেন, ফলে তারা আয়াত বোঝে না, সত্য কথা শোনে না। এ লেখা তাঁদের ভাষাটুকুই তুলে ধরছে। মোহর কীভাবে কাজ করে, সে প্রশ্নে এর বাইরে কোনো পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "At the Moment of Warning",
          "bn": "ঠিক সতর্ক করার মুহূর্তে"
        },
        "p": [
          {
            "en": "The verse ends on a time clause: idha ma yundharun, when they are warned. Al-Baghawi glosses yundharun as yukhawwafun, they are made to fear. The deafness is fixed to a moment. It is not that these listeners never hear anything; it is that at the very point when a warning is addressed to them, when it ought to matter most, the hearing closes. At-Tabari's wording lands in the same place: when it is recited to him and he is the one it is meant for.",
            "bn": "আয়াত শেষ হয় সময় বোঝানো এক বাক্যাংশে: ইযা মা ইউনযারূন, যখন তাদের সতর্ক করা হয়। বাগাভী ইউনযারূনের ব্যাখ্যা দেন ইউখাওয়াফূন দিয়ে, মানে তাদের ভয় দেখানো হয়। বধিরতাকে এখানে একটা নির্দিষ্ট মুহূর্তের সঙ্গে বাঁধা হয়েছে। এ শ্রোতারা কিছুই শোনে না, ব্যাপারটা তা নয়। যে মুহূর্তে সতর্কবাণী সরাসরি তাদের দিকে আসে, যখন শোনাটা সবচেয়ে জরুরি, ঠিক তখনই শোনার দরজা বন্ধ হয়ে যায়। তাবারীর কথাও একই জায়গায় গিয়ে থামে: যখন তা তাকে পড়ে শোনানো হয়, আর তাকেই উদ্দেশ্য করে বলা হয়।"
          },
          {
            "en": "Ibn Kathir reads the verse straight after 21:44, on people deceived by comfort and long life into believing they were following something good; the warning of 21:45 is addressed to listeners in that state. That neighbour has its own page to come and is only pointed at here. No tafsir fetched for this verse attaches a hadith to it, and none is brought here. The verse is left to speak in its own words, as it says the warning itself does: by revelation alone.",
            "bn": "ইবন কাসীর আয়াতটি পড়েন ঠিক ২১:৪৪-এর পরে, যেখানে কথা হচ্ছে এমন লোকদের নিয়ে, যারা আরাম-আয়েশ আর দীর্ঘ জীবন পেয়ে ধোঁকায় পড়ে ভেবেছিল, তারা ভালো কিছুর উপরই আছে। ২১:৪৫-এর সতর্কবাণী সেই অবস্থার শ্রোতাদের উদ্দেশে। পাশের সেই আয়াতের আলোচনা আসবে তার নিজের পাতায়, এখানে শুধু ইঙ্গিত। এ আয়াতের জন্য যত তাফসীর দেখা হয়েছে, কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, তাই এখানেও কোনো হাদীস আনা হচ্ছে না। আয়াতটি নিজের ভাষাতেই কথা বলুক, যেমন আয়াত নিজেই জানায়, সতর্কবাণী আসে কেবল ওয়াহী দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Deaf Were",
          "bn": "বধির বলতে যাদের বোঝানো"
        },
        "p": [
          {
            "en": "Who the deaf are, the context states. At-Tabari has the verse addressed to those who demanded a sign and then turned away from the lesson already in front of them. Al-Muyassar and as-Sa'di call them the disbelievers and the idolaters to whom the Prophet ﷺ was sent. The verse describes what it describes: those listeners and that refusal. It licenses nothing against any living person or community, and gives no one the right to call a person who disagrees with him deaf, or to give up on him.",
            "bn": "বধির কারা, প্রসঙ্গই তা বলে দেয়। তাবারীর মতে আয়াতটি তাদের উদ্দেশে, যারা নিদর্শন দাবি করেছিল, তারপর চোখের সামনে থাকা শিক্ষা থেকে মুখ ফিরিয়ে নিয়েছিল। মুয়াসসার ও সা'দী তাদের বলেন কাফির আর মুশরিক, যাদের কাছে নবী ﷺ প্রেরিত হয়েছিলেন। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: সেই শ্রোতাদের আর তাদের সেই প্রত্যাখ্যান। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। নিজের সঙ্গে দ্বিমত করা কাউকে বধির বলার, বা তার আশা ছেড়ে দেওয়ার অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "Two lessons are left for the reader. For anyone who passes on a reminder, as-Sa'di's point stands: the result is not in the warner's hand, and the matter belongs to Allah. That frees whoever calls from both pride and despair. For anyone who listens, Qatada's contrast is the test: the believer hears the Book. Every recitation is a fresh chance for the hearing of the heart to open, and the verse quietly asks, each time, whether it does.",
            "bn": "পাঠকের জন্য রইল দুটি শিক্ষা। যিনি অন্যকে উপদেশ পৌঁছে দেন, তাঁর জন্য সা'দীর কথাটাই যথেষ্ট: ফল সতর্ককারীর হাতে নেই, সব বিষয় আল্লাহর। এ কথা দাওয়াতদাতাকে অহংকার থেকেও বাঁচায়, হতাশা থেকেও। আর যিনি শোনেন, তাঁর জন্য পরীক্ষা কাতাদার সেই তুলনা: মুমিন কিতাব শোনে। প্রতিটি তিলাওয়াত অন্তরের কান খোলার নতুন সুযোগ। আর প্রতিবার আয়াতটি নিঃশব্দে জিজ্ঞেস করে, কানটা কি খুলল?"
          }
        ]
      }
    ]
  },
  "21:47-48": {
    "sections": [
      {
        "h": {
          "en": "The Scale for That Day",
          "bn": "সেদিনের মানদণ্ড"
        },
        "p": [
          {
            "en": "Wa-nada'u al-mawazin al-qist li-yawm al-qiyamah: and We place the scales of justice for the Day of Resurrection. At-Tabari reads al-qist as al-'adl, justice, and notes that this single word describes the plural mawazin because it stands for a whole disposition of fairness and acceptance. He explains li-yawm al-qiyamah as for the people of that Day, everyone who comes before Allah among His creation, and mentions that some Arabic grammarians turned the sense toward on the Day. The picture is fixed before any deed is named: an instrument of measure is set up, and its defining quality is justice.",
            "bn": "ওয়া নাদাউল মাওয়াযীনাল কিসতা লিইয়াওমিল কিয়ামাহ: আর কিয়ামাতের দিনের জন্য আমি ন্যায়ের পাল্লা স্থাপন করব। তাবারী কিসত শব্দের অর্থ করেন আল-আদল, অর্থাৎ ইনসাফ। তিনি খেয়াল করান, শব্দটা একবচন, অথচ বহুবচন মাওয়াযীনের গুণ বোঝাচ্ছে, কারণ এটা ইনসাফ আর সন্তুষ্টির গোটা একটা ব্যবস্থাকে বোঝায়। লিইয়াওমিল কিয়ামাহর ব্যাখ্যায় তিনি বলেন, এর মানে সেদিনের মানুষদের জন্য, অর্থাৎ আল্লাহর সৃষ্টির মধ্যে যারাই সেদিন তাঁর সামনে হাজির হবে, তাদের সবার জন্য। তিনি এও উল্লেখ করেন, আরবি ব্যাকরণবিদদের কেউ কেউ এর অর্থ নিয়েছেন সেই দিনে। কোনো আমলের নাম আসার আগেই ছবিটা স্থির হয়ে যায়: মাপের একটা যন্ত্র বসানো হচ্ছে, আর তার মূল পরিচয় ইনসাফ।"
          },
          {
            "en": "Qist, al-Qurtubi says, is exactly justice: there is no shortchanging in this scale and no wrong, unlike the weighing of this world, where a merchant can shave the measure. Then comes fala tuzlamu nafsun shay'an, no soul is wronged in the least. Both al-Qurtubi and al-Baghawi read this as nothing subtracted from a good-doer's good and nothing added to a wrongdoer's evil. At-Tabari puts it as a promise from Allah about Himself: He punishes none for a sin he did not commit, and docks nobody the reward of an obedience he performed.",
            "bn": "কুরতুবী বলেন, কিসত মানে ঠিক ইনসাফ। এ পাল্লায় কম দেওয়া নেই, কোনো জুলুম নেই; দুনিয়ার ওজনের মতো নয়, যেখানে ব্যবসায়ী মাপে কম দিতে পারে। এরপর আসে ফালা তুজলামু নাফসুন শাইআ, কারো প্রতি এতটুকুও জুলুম করা হবে না। কুরতুবী ও বাগাভী দুজনেই এর অর্থ করেন: নেককারের নেকি থেকে কিছু কমানো হবে না, আর গুনাহগারের গুনাহে কিছু যোগ করা হবে না। তাবারী একে দেখেন আল্লাহর নিজের সম্পর্কে দেওয়া কথা হিসেবে: যে গুনাহ কেউ করেনি, তার জন্য তিনি কাউকে শাস্তি দেন না; আর যে আনুগত্য কেউ করেছে, তার সওয়াব থেকে কাউকে বঞ্চিত করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Balance or Many",
          "bn": "একটি পাল্লা না অনেক"
        },
        "p": [
          {
            "en": "Mawazin is the plural of mizan, a scale, and the plural sets the commentators a question. Ma'arif al-Qur'an reports that some exegetes read the plural as many scales in fact: perhaps a different balance for different individuals, or a different balance for different classes of deed. It is a reading the words allow, and Ma'arif lays it out fairly before turning to the alternative that most scholars settled on, which it says is the sounder of the two.",
            "bn": "মাওয়াযীন হলো মীযান শব্দের বহুবচন, মীযান মানে পাল্লা। এই বহুবচন তাফসীরকারদের সামনে একটা প্রশ্ন রাখে। মাআরিফুল কুরআন জানায়, কিছু তাফসীরকার বহুবচনকে সত্যিই অনেক পাল্লা অর্থে নিয়েছেন। হয়তো একেক মানুষের জন্য একেক পাল্লা, নয়তো একেক ধরনের আমলের জন্য আলাদা পাল্লা। শব্দগুলো এই অর্থের সুযোগ রাখে, আর মাআরিফ মতটা ন্যায্যভাবেই তুলে ধরে। তারপর যায় অন্য মতের দিকে, যাতে অধিকাংশ আলিম স্থির হয়েছেন, আর মাআরিফের মতে সেটাই দুইয়ের মধ্যে বেশি সঠিক।"
          },
          {
            "en": "That majority view, in Ma'arif and again in Ibn Kathir, is that there is a single Balance, and the plural is used to reflect the vast number of deeds it will weigh, the deeds of all the children of Adam from the first of them to the Day whose count only Allah knows. Al-Qurtubi lays out three possibilities together: a balance for every accountable person; several balances for one person, each weighing a category of his deeds; or one balance named in the plural. He does not force a single answer onto the grammar.",
            "bn": "মাআরিফ ও পরে ইবন কাসীরের কাছে সেই অধিকাংশের মত হলো, পাল্লা একটিই, আর বহুবচন ব্যবহার হয়েছে সেই অগণিত আমলের কথা বোঝাতে যা এতে ওজন হবে। আদম সন্তানের প্রথমজন থেকে সেই দিন পর্যন্ত সবার আমল, যার সংখ্যা কেবল আল্লাহই জানেন। কুরতুবী একসঙ্গে তিনটি সম্ভাবনা তুলে ধরেন। প্রতিটি দায়বদ্ধ মানুষের জন্য একটি পাল্লা, কিংবা একজনের জন্য কয়েকটি পাল্লা যার প্রতিটি তার এক শ্রেণির আমল মাপে, অথবা একটিমাত্র পাল্লা যাকে বহুবচনে বলা হয়েছে। তিনি ব্যাকরণের উপর একটিমাত্র জবাব চাপিয়ে দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Metaphor or Real Scale",
          "bn": "উপমা না সত্যিকার পাল্লা"
        },
        "p": [
          {
            "en": "There is a deeper disagreement underneath. Al-Qurtubi records that Mujahid, Qatadah and ad-Dahhak held the mention of the mizan to be a figure of speech, with no literal scale at all; on their reading the word simply means al-'adl, justice itself. At-Tabari carries the same from Mujahid in his own words: innama huwa mathal, it is only a likeness, for just as the weighing is a valid image so the truth it stands for is valid. On this view the verse pictures a fairness rather than an object.",
            "bn": "এর নিচে আরও গভীর একটা মতভেদ আছে। কুরতুবী উল্লেখ করেন যে মুজাহিদ, কাতাদা ও দাহহাক মীযানের উল্লেখকে একটা উপমা মনে করতেন, সত্যিকারের কোনো পাল্লা এখানে নেই। তাঁদের পাঠে শব্দটির অর্থ কেবল আল-আদল, অর্থাৎ ইনসাফ নিজেই। তাবারী মুজাহিদ থেকে একই কথা তাঁর নিজের ভাষায় আনেন: ইন্নামা হুওয়া মাসাল, এ কেবল একটা উপমা, ওজন করাটা যেমন সঠিক ছবি, তেমনি তা যে সত্যকে বোঝায় সেটাও সঠিক। এই মতে আয়াত কোনো বস্তু নয়, বরং একটা ইনসাফের ছবি আঁকে।"
          },
          {
            "en": "But al-Qurtubi does not leave it there. What the reports came with, he says, and what the great body of the community holds, is that the balance is real, and he points to his fuller treatment in al-Tadhkirah and in his comments on al-A'raf and al-Kahf. Al-Baghawi adds from the narrations that the mizan has a tongue and two pans, and al-Qurtubi describes it with two pans, cords, a tongue and a pointer. The verse itself does not settle the shape; both readings keep the same certainty, that justice on that Day is exact.",
            "bn": "কিন্তু কুরতুবী সেখানেই থামেন না। তিনি বলেন, বর্ণনাগুলো যা নিয়ে এসেছে আর উম্মতের বড় অংশ যা মানে, তা হলো, পাল্লাটা সত্যিকারের। তিনি আত-তাযকিরা এবং সূরা আরাফ ও কাহাফের আলোচনায় তাঁর বিস্তারিত বক্তব্যের দিকে ইশারা করেন। বাগাভী বর্ণনা থেকে যোগ করেন, মীযানের একটা জিহ্বা আর দুটি পাল্লা আছে, আর কুরতুবী একে বর্ণনা করেন দুই পাল্লা, দড়ি, জিহ্বা ও কাঁটাসহ। আয়াত নিজে আকৃতির মীমাংসা করে না। দুই পাঠই একই নিশ্চয়তা ধরে রাখে, সেদিনের ইনসাফ নিখুঁত।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Mustard Seed Lost",
          "bn": "সরিষার দানাও বাদ যায় না"
        },
        "p": [
          {
            "en": "Wa in kana mithqala habbatin min khardal atayna biha: even the weight of a mustard seed, We will bring it forth. As-Sa'di stops on the choice of image. The mustard seed is the smallest and most trifling of things, and the verse takes it as the measure of a deed, good or bad; whatever weighs that little, atayna biha, We bring it and present it, so its owner is repaid for it. He hears in this the promise of Surah az-Zalzalah: whoever does an atom's weight of good will see it, and whoever does an atom's weight of evil will see it.",
            "bn": "ওয়া ইন কানা মিসকালা হাব্বাতিন মিন খারদাল আতাইনা বিহা: সরিষার দানা পরিমাণ হলেও তা আমি হাযির করব। সাদী এখানে উপমাটার দিকে মনোযোগ দেন। সরিষার দানা সবচেয়ে ছোট, সবচেয়ে তুচ্ছ জিনিস, আর আয়াত সেটাকেই আমলের মাপ বানিয়েছে, ভালো হোক বা মন্দ। এতটুকু ওজনের যা কিছু, আতাইনা বিহা, আমি তা এনে হাযির করি, যাতে আমলকারী তার প্রতিদান পায়। সাদী এতে সূরা যিলযালের প্রতিশ্রুতির প্রতিধ্বনি শোনেন: কেউ অণু পরিমাণ নেকি করলে তা দেখবে, আর অণু পরিমাণ মন্দ করলে তাও দেখবে।"
          },
          {
            "en": "Ibn Kathir gathers the Qur'an's own parallels around the line. Your Lord wrongs none, from 18:49; Allah does not wrong so much as an atom's weight, and if there is any good He doubles it, from 4:40; and Luqman's counsel to his son in 31:16, that if a thing be the weight of a mustard seed, hidden in a rock or in the heavens or in the earth, Allah will bring it forth, for He is Subtle and Well-Aware. The mustard seed is small only to us; to the God who set the scale nothing is too small to find.",
            "bn": "ইবন কাসীর এই আয়াতের পাশে কুরআনেরই মিল-থাকা আয়াতগুলো এনে রাখেন। ১৮:৪৯-এ আছে: তোমার রব কারো প্রতি জুলুম করেন না। ৪:৪০-এ আছে: আল্লাহ অণু পরিমাণও জুলুম করেন না, আর কোনো নেকি থাকলে তা দ্বিগুণ করে দেন। আর ৩১:১৬-এ লুকমান ছেলেকে উপদেশ দেন: কোনো জিনিস সরিষার দানা পরিমাণ হলেও, পাথরের ভেতরে বা আসমানে বা যমীনে লুকিয়ে থাকলেও, আল্লাহ তা বের করে আনবেন। তিনি সূক্ষ্মদর্শী, সব খবর রাখেন। সরিষার দানা ছোট কেবল আমাদের চোখে। যিনি পাল্লা বসিয়েছেন, তাঁর কাছে এত ছোট কিছু নেই যা তিনি খুঁজে পাবেন না।"
          },
          {
            "en": "At-Tabari records a reading behind the words. In the common recitation atayna biha means We brought it forth and produced it for the servant. Mujahid recited it aatayna, with a long alif, giving jazayna biha, We recompensed him for it, and Ibn Zayd read the bringing forth as a writing down: We wrote it and counted it, for a person and against him, then He pardons if He wills or takes His due. Reckoning, recompense and record are one motion here; the seed is not merely found but answered for.",
            "bn": "তাবারী এই শব্দের আরেকটি কিরাআতের কথা উল্লেখ করেন। প্রচলিত কিরাআতে আতাইনা বিহা মানে, আমি তা বান্দার জন্য এনে হাযির করলাম। মুজাহিদ পড়েছেন লম্বা আলিফ দিয়ে, আ-তাইনা, যার মানে জাযাইনা বিহা: আমি তার প্রতিদান দিলাম। আর ইবন যায়দ এই হাযির করাকে বুঝেছেন লিখে রাখা অর্থে: আমি তা লিখে রেখেছি, গুনে রেখেছি, মানুষের পক্ষে হোক বা বিপক্ষে। তারপর তিনি চাইলে মাফ করেন, নয়তো নিজের প্রাপ্য আদায় করেন। হিসাব, প্রতিদান আর লিখে রাখা এখানে একই কাজের অংশ। দানাটা শুধু খুঁজে পাওয়া হয় না, তার হিসাবও দিতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough as the Reckoner",
          "bn": "হিসাব গ্রহণে তিনিই যথেষ্ট"
        },
        "p": [
          {
            "en": "Wa kafa bina hasibin: and sufficient are We as reckoner. As-Sa'di reads the phrase as Allah speaking of His own noble Self, and sufficient He is as a reckoner. He unfolds what that sufficiency contains: He who knows the deeds of the servants, preserves them, sets them down in the Book, knows their measures and the measure of their reward and punishment and what each deserves, and delivers to the workers their recompense. Nothing in the process waits on a witness or a second hand; the knowing, the keeping and the paying are all His.",
            "bn": "ওয়া কাফা বিনা হাসিবীন: হিসাব গ্রহণে আমিই যথেষ্ট। সাদী বলেন, এখানে আল্লাহ নিজের মহান সত্তার কথা বলছেন: হিসাব নেওয়ার জন্য তিনিই যথেষ্ট। এই যথেষ্ট হওয়ার মধ্যে কী কী আছে, সাদী তা খুলে বলেন। তিনি বান্দাদের আমল জানেন, তা সংরক্ষণ করেন, কিতাবে লিখে রাখেন। কোন আমলের কত ওজন, তার পুরস্কার বা শাস্তি কতটা, কে কীসের যোগ্য, সবই তিনি জানেন। আর আমলকারীদের প্রতিদান তিনিই তাদের কাছে পৌঁছে দেন। এর কোনো ধাপেই কোনো সাক্ষী বা অন্য কারও সাহায্যের অপেক্ষা নেই। জানা, সংরক্ষণ করা আর প্রতিদান দেওয়া, সবই তাঁর।"
          },
          {
            "en": "The earlier commentators weigh the single word hasibin. Al-Baghawi reports as-Suddi glossing it as one who tallies, muhsin, since hisab is at root counting, al-'add; and he brings Ibn 'Abbas reading it as knowing and preserving, 'alimin hafizin, on the ground that whoever counts a thing has known it and kept it. Al-Qurtubi adds that hasibin can also carry that none is swifter in reckoning than He. To be reckoned by such a One is not a threat of oversight but its opposite: nothing about you is mislaid.",
            "bn": "আগেকার তাফসীরকারেরা শুধু হাসিবীন শব্দটা নিয়েই ভেবেছেন। বাগাভী জানান, সুদ্দি এর অর্থ করেছেন গণনাকারী, মুহসিন, কারণ হিসাব শব্দের মূল অর্থই গোনা, আল-আদ্দ। তিনি ইবন আব্বাসের ব্যাখ্যাও আনেন: জ্ঞানী ও সংরক্ষণকারী, আলিমীন হাফিযীন। যুক্তি হলো, যে কোনো কিছু গোনে, সে তা জানে আর মনে রাখে। কুরতুবী যোগ করেন, হাসিবীন শব্দে এই অর্থও আছে যে তাঁর চেয়ে দ্রুত হিসাব নিতে কেউ পারে না। এমন সত্তার হিসাবে কিছু বাদ পড়ার ভয় নেই, বরং ঠিক উল্টো: আপনার কোনো কিছুই হারিয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavy in the Balance",
          "bn": "পাল্লায় ভারী"
        },
        "p": [
          {
            "en": "One sound hadith lands squarely on the mizan of this verse. Al-Bukhari records from Abu Hurayrah that the Prophet, may Allah bless him and grant him peace, said: There are two expressions very easy for the tongue to say, very heavy in the balance, and very dear to the Most Merciful: Subhan Allah al-'Azim, and Subhan Allah wa bihamdihi. Being in al-Bukhari, it is sound. Ibn Kathir cites this very report under 21:47, and its point is sharp: words that cost the tongue almost nothing can weigh much on the pan the verse has just set up.",
            "bn": "একটি সহিহ হাদিস সরাসরি এই আয়াতের মীযানের কথা বলে। বুখারী আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: দুটি কথা আছে, যা জিহ্বায় খুব হালকা, পাল্লায় খুব ভারী, আর রহমানের কাছে খুব প্রিয়: সুবহানাল্লাহিল আযীম, আর সুবহানাল্লাহি ওয়া বিহামদিহি। হাদিসটি বুখারীতে আছে, তাই সহিহ। ইবন কাসীর ২১:৪৭ আয়াতের তাফসীরে ঠিক এই হাদিসটিই এনেছেন। শিক্ষাটা খুব স্পষ্ট: যে কথা বলতে মুখের প্রায় কোনো কষ্টই হয় না, আয়াতের বসানো ওই পাল্লায় তা অনেক ভারী হতে পারে।"
          },
          {
            "en": "The commentators also carry a scene tied to the verse. Ibn Kathir, by way of Imam Ahmad, and Ma'arif, by way of Qurtubi and Tirmidhi, report a man who told the Prophet, may Allah bless him and grant him peace, that his slaves lied to him, betrayed him and disobeyed him, and that he punished them. He was told the wrong they did and the punishment he gave would be set against each other, and any excess of his would be taken back from him. The man wept, and the Prophet recited this verse; the man freed them all.",
            "bn": "তাফসীরকারেরা এই আয়াতের সঙ্গে জড়িত একটি ঘটনাও বর্ণনা করেন। ইবন কাসীর ইমাম আহমাদের সূত্রে, আর মাআরিফ কুরতুবী ও তিরমিযীর সূত্রে বর্ণনা করেন: এক ব্যক্তি নবী ﷺ-কে বলল, তার গোলামরা তার সঙ্গে মিথ্যা বলে, খেয়ানত করে, তার অবাধ্য হয়, আর সে তাদের শাস্তি দেয়। তাকে বলা হলো, তাদের অন্যায় আর তার দেওয়া শাস্তি পাল্লায় মাপা হবে, আর শাস্তি বেশি হয়ে গেলে সেই বাড়তিটুকুর বদলা তার কাছ থেকে নেওয়া হবে। লোকটি কেঁদে ফেলল, আর নবী ﷺ এই আয়াতটি পড়লেন। লোকটি তাদের সবাইকে মুক্ত করে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Criterion for Moses",
          "bn": "মূসাকে দেওয়া ফুরকান"
        },
        "p": [
          {
            "en": "Wa laqad atayna Musa wa Harun al-Furqan: and We had already given Moses and Aaron the Criterion. Al-Furqan is from the root that means to separate, and the first body of commentators takes it as the Book that parts truth from falsehood. At-Tabari names it the Torah on that view; Mujahid glosses al-Furqan as the Scripture, Qatadah as the Torah, its lawful and its forbidden and what Allah separated truth from falsehood by. As-Sa'di reads it the same, the Torah that divides truth from falsehood and guidance from misguidance.",
            "bn": "ওয়া লাকাদ আতাইনা মূসা ওয়া হারূনাল ফুরকান: আমি মূসা ও হারূনকে ফুরকান দিয়েছিলাম। ফুরকান শব্দের মূলের অর্থ আলাদা করা। তাফসীরকারদের প্রথম দলের মতে, এটি সেই কিতাব, যা হক আর বাতিলকে আলাদা করে দেয়। এই মতে তাবারী একে তাওরাত বলেন। মুজাহিদ ফুরকানের অর্থ করেছেন কিতাব, আর কাতাদা বলেছেন তাওরাত: তার হালাল, তার হারাম, আর যা দিয়ে আল্লাহ হক-বাতিল আলাদা করেছেন। সাদীও তা-ই বলেন: এ সেই তাওরাত, যা হক থেকে বাতিল আর হেদায়েত থেকে গুমরাহিকে আলাদা করে।"
          },
          {
            "en": "A second reading takes al-Furqan differently. Ibn Zayd, cited by at-Tabari, al-Baghawi and al-Qurtubi, understands it here as the victory over enemies, pointing to yawm al-furqan, the day of the Criterion, in 8:41, which is the day of Badr. At-Tabari and, through ath-Tha'labi, al-Baghawi lean toward this because of the conjunction: the verse says and a light, wa-diya', and had al-Furqan itself been the Torah, which is the light, the wording would not join a light to it with a waw. The waw hints that the Criterion is something other than the light.",
            "bn": "আরেকটি ব্যাখ্যায় ফুরকানের অর্থ ভিন্ন। ইবন যায়দের মতে, যা তাবারী, বাগাভী ও কুরতুবী উদ্ধৃত করেছেন, এখানে ফুরকান মানে শত্রুর উপর বিজয়। তিনি দলিল দেন ৮:৪১ আয়াতের ইয়াওমুল ফুরকান, অর্থাৎ ফয়সালার দিন দিয়ে, যা ছিল বদরের দিন। তাবারী, আর সাআলাবীর সূত্রে বাগাভী, এই মতের দিকে ঝোঁকেন একটি সংযোজক শব্দের কারণে। আয়াতে আছে, আর আলো, ওয়া দিয়াআ। ফুরকান নিজেই যদি তাওরাত হতো, আর তাওরাতই তো সেই আলো, তাহলে আলোকে ওয়াও দিয়ে তার সঙ্গে জোড়া হতো না। এই ওয়াও ইঙ্গিত দেয়, ফুরকান আলো থেকে আলাদা কিছু।"
          },
          {
            "en": "The disagreement stays live, and al-Qurtubi records the answer to it. Az-Zajjaj rebutted al-Farra', who had allowed the waw to be extra, saying the waw comes for a meaning and is not added in vain; on that ground az-Zajjaj holds al-Furqan to be the Torah, for in it is the parting of the forbidden from the lawful. Ibn Kathir reconciles the two: the heavenly Books all carry the separation of truth from falsehood and a light cast into the hearts, so both the criterion and the victory sit within what was given.",
            "bn": "মতভেদটা থেকেই যায়, আর কুরতুবী এর জবাবও উল্লেখ করেছেন। ফাররা ওয়াওকে বাড়তি ধরার সুযোগ রেখেছিলেন। যাজ্জাজ তাঁর মত খণ্ডন করে বলেন, ওয়াও আসে কোনো অর্থ নিয়ে, অকারণে বসে না। এই ভিত্তিতে যাজ্জাজ ফুরকানকে তাওরাতই ধরেন, কারণ তাওরাতে হারাম থেকে হালালকে আলাদা করা হয়েছে। ইবন কাসীর দুই মতকে মিলিয়ে দেন। সব আসমানি কিতাবেই আছে হক-বাতিলের পার্থক্য, আর আছে অন্তরে ঢেলে দেওয়া আলো। তাই ফয়সালা আর বিজয়, দুটোই সেই দানের মধ্যে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Light and a Reminder",
          "bn": "আলো আর উপদেশ"
        },
        "p": [
          {
            "en": "Wa-diya'an wa-dhikran li-l-muttaqin: and a light and a reminder for the God-fearing. As-Sa'di reads diya' as a light by which the guided find their way and the travellers are led, by which rulings are known and the lawful parted from the forbidden, a light that shines into the darkness of ignorance, innovation and going astray. Ma'arif lists the three gifts together as belonging to the Torah, criterion, light and reminder, while noting al-Qurtubi's point that the criterion may stand apart from the other two because of the waw.",
            "bn": "ওয়া দিয়াআ ওয়া যিকরাল লিলমুত্তাকীন: আর মুত্তাকীদের জন্য আলো ও উপদেশ। সাদী বলেন, দিয়া হলো এমন আলো, যা দেখে হেদায়েতপ্রাপ্তরা পথ চেনে আর পথিকেরা পথ খুঁজে পায়। এ আলোয় বিধান জানা যায়, হালাল আর হারাম আলাদা হয়ে যায়। এই আলো গিয়ে পড়ে জেহালত, বিদআত আর গুমরাহির অন্ধকারে। মাআরিফ তিনটি দানকেই, ফুরকান, আলো ও উপদেশ, একসঙ্গে তাওরাতের দান বলে ধরে। তবে কুরতুবীর কথাটাও উল্লেখ করে যে, ওয়াওয়ের কারণে ফুরকান হয়তো বাকি দুটি থেকে আলাদা।"
          },
          {
            "en": "The reminder, dhikr, is named for the muttaqin. As-Sa'di explains that by it they remember what benefits and what harms them, and remember good and evil; the God-fearing are singled out because they are the ones who take the benefit, in knowledge and in deed. At-Tabari reads it as a reminder to whoever fears Allah by obeying Him, keeping His duties and shunning His disobedience. The surah has just set a scale that parts deed from deed, and now names a criterion that parts truth from falsehood: the light to sort right from wrong reaches a person before the Day that sorts the person.",
            "bn": "উপদেশ বা জিকিরকে আয়াত মুত্তাকীদের সঙ্গে জুড়ে দিয়েছে। সাদী বলেন, এর মাধ্যমে তারা মনে রাখে কীসে তাদের উপকার আর কীসে ক্ষতি, মনে রাখে ভালো আর মন্দ। মুত্তাকীদের আলাদা করে বলা হয়েছে, কারণ জ্ঞানে আর আমলে এর ফায়দা তারাই নেয়। তাবারীর মতে, এটি তাদের জন্য উপদেশ, যারা আল্লাহর আনুগত্য করে, তাঁর ফরজগুলো পালন করে আর নাফরমানি থেকে দূরে থেকে তাঁকে ভয় করে। সূরাটি এইমাত্র এমন এক পাল্লা বসিয়েছে, যা আমল থেকে আমলকে আলাদা করে। এখন বলছে এমন এক ফুরকানের কথা, যা হক থেকে বাতিলকে আলাদা করে। যেদিন মানুষকে বাছাই করা হবে, তার আগেই ঠিক-ভুল বাছাইয়ের আলো মানুষের কাছে পৌঁছে যায়।"
          }
        ]
      }
    ]
  },
  "21:49": {
    "sections": [
      {
        "h": {
          "en": "Who the Muttaqin Are",
          "bn": "মুত্তাকী কারা, তার উত্তর"
        },
        "p": [
          {
            "en": "Alladhina yakhshawna rabbahum bi-l-ghaybi wa hum mina s-sa'ati mushfiqun: those who fear their Lord unseen, while they are apprehensive of the Hour. The verse opens with alladhina, those who, and has no main clause of its own. It completes a sentence begun in 21:48, where Allah says He gave Musa and Harun (AS) al-Furqan, a light and a reminder li-l-muttaqin, for the God-fearing. That verse, with the scales of 21:47, has its own article. Here it is the frame: 21:49 says who those God-fearing are.",
            "bn": "আল্লাযীনা ইয়াখশাওনা রাব্বাহুম বিল-গায়বি ওয়া হুম মিনাস সাআতি মুশফিকূন: যারা না দেখেই তাদের রবকে ভয় করে, আর কিয়ামাতের ব্যাপারে থাকে শঙ্কিত। আয়াতটি শুরু হয়েছে আল্লাযীনা দিয়ে, অর্থাৎ যারা। এর নিজের কোনো মূল বাক্য নেই। ২১:৪৮ আয়াতে যে কথা শুরু হয়েছিল, এ আয়াত সেটাকেই পূর্ণ করে। সেখানে আল্লাহ বলেছেন, তিনি মূসা (আঃ) ও হারূন (আঃ)-কে দিয়েছিলেন ফুরকান, আলো আর উপদেশ, লিল-মুত্তাকীন, মুত্তাকীদের জন্য। ২১:৪৭ আয়াতের মানদণ্ডসহ সেই আয়াতের আলোচনা আলাদা প্রবন্ধে আছে। এখানে তার কাজ শুধু প্রেক্ষাপট দেওয়া। ২১:৪৯ জানিয়ে দেয়, সেই মুত্তাকীরা কারা।"
          },
          {
            "en": "The commentators read it so. Ibn Kathir opens with thumma wasafahum, then He described them. As-Sa'di writes thumma fassara al-muttaqin, then He explained who the God-fearing are. At-Tabari carries the sentence straight on: the reminder given to the two brothers is for the muttaqin who fear their Lord unseen. Al-Muyassar runs both verses as one statement: a Book, the Torah, by which truth was parted from falsehood, and a light that guides the God-fearing who fear their Lord's punishment. Taqwa is not left as a title of honour; it is defined, in eight Arabic words.",
            "bn": "তাফসীরকারেরা আয়াতটিকে ঠিক এভাবেই পড়েন। ইবন কাসীর শুরু করেন ছুম্মা ওয়াসাফাহুম বলে: তারপর তিনি তাদের পরিচয় দিলেন। সা'দী লেখেন ছুম্মা ফাসসারাল মুত্তাকীন: তারপর তিনি বুঝিয়ে দিলেন মুত্তাকী কারা। তাবারী বাক্যটাকে থামতে দেন না। তাঁর ভাষায়, দুই ভাইকে দেওয়া উপদেশ সেই মুত্তাকীদের জন্য, যারা না দেখে রবকে ভয় করে। মুয়াসসার দুই আয়াতকে একটানা এক বক্তব্য হিসেবে পড়ে: এক কিতাব, তাওরাত, যা দিয়ে হক ও বাতিল আলাদা করা হয়েছে, আর এক আলো, যা পথ দেখায় সেই মুত্তাকীদের, যারা রবের শাস্তিকে ভয় করে। তাকওয়া তাই এখানে শুধু সম্মানের উপাধি নয়। আরবির মাত্র আটটি শব্দে তার সংজ্ঞা দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear That Guards the Limits",
          "bn": "যে ভয় সীমার পাহারা দেয়"
        },
        "p": [
          {
            "en": "Yakhshawna, they fear. At-Tabari glosses it yakhafuna, al-Baghawi yakhafunahu, they fear Him, and al-Muyassar names the object more closely: they fear the punishment of their Lord. At-Tabari says what that punishment is for. They fear that He will punish them in the Hereafter, when they come before Him, for having let slip the obligations He laid on them. The verse itself names rabbahum, their Lord, as the object; the commentators hold both together, the Lord and the reckoning that is His.",
            "bn": "ইয়াখশাওনা, তারা ভয় করে। তাবারী এর অর্থ করেন ইয়াখাফূনা, বাগাভী ইয়াখাফূনাহু, অর্থাৎ তাঁকে ভয় করে। মুয়াসসার ভয়ের বিষয়টা আরও খুলে বলে: তারা ভয় করে রবের শাস্তিকে। শাস্তিটা কীসের জন্য, তাবারী তাও বলেন। তারা আশঙ্কা করে, আখিরাতে যখন তাঁর সামনে হাজির হবে, তখন তিনি তাদের ধরবেন। কারণ তিনি যে ফরযগুলো তাদের উপর দিয়েছিলেন, সেগুলো তারা নষ্ট করেছে। আয়াত নিজে ভয়ের লক্ষ্য হিসেবে নাম নেয় রাব্বাহুম, তাদের রবের। তাফসীরকারেরা দুটোকে একসঙ্গে রাখেন: রব, আর তাঁর হাতের হিসাব।"
          },
          {
            "en": "Both at-Tabari and as-Sa'di measure the fear by what it produces. At-Tabari: fa-hum min khashyatihi yuhafizuna 'ala hududihi wa fara'idihi, out of their fear of Him they keep watch over His limits and His obligations. As-Sa'di: fa-yatawarra'una 'amma harrama wa yaquomuna bima alzama, they hold back scrupulously from what He forbade and carry out what He required. Neither describes a feeling and stops there; both describe a life arranged around it. A dread that changes nothing in conduct is not what these two commentators find in the word.",
            "bn": "তাবারী ও সা'দী দুজনেই ভয়কে মাপেন তার ফল দিয়ে। তাবারী বলেন: ফাহুম মিন খাশইয়াতিহী ইউহাফিযূনা আলা হুদূদিহী ওয়া ফারাইদিহী। তাঁর ভয়েই তারা তাঁর সীমারেখা আর ফরযগুলোর পাহারা দেয়। সা'দী বলেন: ফাইয়াতাওয়াররাঊনা আম্মা হাররামা ওয়া ইয়াকূমূনা বিমা আলযামা। যা তিনি হারাম করেছেন, তা থেকে তারা সযত্নে দূরে থাকে, আর যা তিনি বাধ্যতামূলক করেছেন, তা পালন করে। কেউই শুধু একটা অনুভূতির কথা বলে থেমে যান না। দুজনেই বর্ণনা করেন এমন এক জীবন, যা সেই ভয়কে ঘিরে সাজানো। যে আতঙ্ক আমলে কিছুই বদলায় না, এ দুই তাফসীরকার শব্দটির মধ্যে সেটা খুঁজে পান না।"
          }
        ]
      },
      {
        "h": {
          "en": "Unseen, Yet Reasoned Out",
          "bn": "না দেখেও যুক্তিতে চেনা"
        },
        "p": [
          {
            "en": "Bi-l-ghayb, in the unseen, is where the commentators spend most of their words, and they find more than one layer in it. Al-Baghawi gives the plainest: yakhafunahu wa lam yarawhu, they fear Him though they have not seen Him. Al-Qurtubi says the same and then explains how such fear is possible. They are gha'ibin, unseeing, because they have not seen Allah; bal 'arafu bi-n-nazar wa-l-istidlal, rather they came to know, by reflection and by reasoning from evidence, that they have a Lord who is able and who requites deeds.",
            "bn": "বিল-গায়ব, অর্থাৎ অদৃশ্যে। তাফসীরকারেরা সবচেয়ে বেশি কথা বলেছেন এ শব্দটি নিয়েই, আর এর ভেতরে একাধিক স্তর খুঁজে পেয়েছেন। সবচেয়ে সরল ব্যাখ্যা বাগাভীর: ইয়াখাফূনাহু ওয়া লাম ইয়ারাওহু, তারা তাঁকে ভয় করে, অথচ তাঁকে দেখেনি। কুরতুবীও একই কথা বলেন, তারপর বুঝিয়ে দেন এমন ভয় কীভাবে সম্ভব। তারা গায়িবীন, দেখা থেকে দূরে, কারণ আল্লাহকে তারা দেখেনি। বাল আরাফূ বিন-নাযারি ওয়াল-ইসতিদলাল: বরং চিন্তা করে আর প্রমাণ থেকে যুক্তি টেনে তারা জেনে নিয়েছে, তাদের একজন রব আছেন, যিনি সর্বশক্তিমান এবং আমলের প্রতিদান দেন।"
          },
          {
            "en": "This fear is not the fright of someone who has seen a thing and recoiled. It is the end of a line of thought: there is a Lord, He is able, and He repays what is done. A person who has reasoned that far carries the fear into every room, because it does not depend on anything being visible. The surah has already set such evidence before its listeners, in 21:30 among other places; what the God-fearing add is not a sight but the reasoning that turns it into reverence.",
            "bn": "কিছু একটা দেখে কেউ আঁতকে উঠল, এ ভয় তেমন নয়। এ ভয় একটা চিন্তার শেষ ধাপ। একজন রব আছেন, তিনি সব পারেন, আর যা করা হয় তার প্রতিদান তিনি দেবেন। যে মানুষ এতদূর ভেবে পৌঁছেছে, তার ভয় সঙ্গে চলে প্রতিটি ঘরে, কারণ কিছু চোখের সামনে থাকা না থাকার উপর তা নির্ভর করে না। এমন প্রমাণ সূরাটি আগেই শ্রোতাদের সামনে রেখেছে, ২১:৩০ আয়াতসহ আরও কয়েক জায়গায়। মুত্তাকীরা বাড়তি যা যোগ করে, তা নতুন কোনো দেখা নয়। তা সেই চিন্তা, যা দেখাকে ভক্তিতে বদলে দেয়।"
          },
          {
            "en": "At-Tabari adds another angle. He glosses bi-l-ghayb as ya'ni fi d-dunya, meaning in this world: they fear, here and now, that He will punish them in the Hereafter. On his reading the unseen is everything that still lies ahead. These are emphases rather than rival positions: the Lord who is not seen, in al-Baghawi and al-Qurtubi, and the life to come that is not yet seen, in at-Tabari. A third layer, which most readers feel first, comes next.",
            "bn": "তাবারী আরেকটি দিক যোগ করেন। বিল-গায়বের ব্যাখ্যায় তিনি বলেন: ইয়া'নী ফিদ-দুনইয়া, অর্থাৎ এই দুনিয়াতে। তারা এখনই, এখানে বসেই ভয় করে যে আখিরাতে তিনি তাদের শাস্তি দেবেন। তাঁর পাঠে অদৃশ্য মানে সামনে যা কিছু অপেক্ষা করছে, তার সবটা। এগুলো পরস্পরবিরোধী মত নয়, একেকজনের জোর একেক জায়গায়। বাগাভী ও কুরতুবীর কাছে অদৃশ্য সেই রব, যাঁকে দেখা যায় না। তাবারীর কাছে অদৃশ্য সেই পরকাল, যা এখনো দেখা হয়নি। তৃতীয় স্তরটি, পাঠক সাধারণত যা আগে টের পান, আসছে পরের অংশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Absent From Every Eye",
          "bn": "সব চোখের আড়ালে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's comment goes on past the unseen Lord to the unseen servant: fa-hum yakhshawnahu fi sara'irihim wa khalawatihim allati yaghibuna fiha 'an an-nas, so they fear Him in their inmost selves and in their times alone, in which they are absent from people. Here the ghayb is the person's own absence from view. As-Sa'di reads the phrase in just this way: yakhshawnahu fi hali ghaybatihim wa 'adami mushahadati n-nasi lahum, they fear Him when they are out of sight and people do not see them.",
            "bn": "অদৃশ্য রবের কথা বলেই কুরতুবী থামেন না, এগিয়ে যান অদৃশ্য বান্দার কথায়: ফাহুম ইয়াখশাওনাহু ফী সারাইরিহিম ওয়া খালাওয়াতিহিম। তারা তাঁকে ভয় করে মনের গভীরে, আর সেই নির্জন সময়গুলোতে, যখন তারা মানুষের চোখের আড়ালে থাকে। এখানে গায়ব মানে মানুষটার নিজেরই চোখের বাইরে থাকা। সা'দী শব্দটিকে ঠিক এভাবেই পড়েন: ফী হালি গায়বাতিহিম ওয়া আদামি মুশাহাদাতিন নাসি লাহুম। তারা তাঁকে ভয় করে তখনও, যখন তারা আড়ালে থাকে আর লোকে তাদের দেখতে পায় না।"
          },
          {
            "en": "As-Sa'di then adds three words that carry the whole argument: fa-ma'a l-mushahada awla, and when they are seen, all the more so. If they fear Him where no one is looking, they will certainly fear Him where everyone is. Piety in public proves nothing about piety in private, but piety in private carries over into public. Al-Qurtubi holds both readings in a single comment, the Lord unseen and the servant unseen, while al-Baghawi gives only the first; none of them sets the readings against each other.",
            "bn": "তারপর সা'দী মাত্র তিনটি শব্দ জুড়ে দেন, যার উপর পুরো যুক্তিটা দাঁড়িয়ে: ফামাআল মুশাহাদাতি আওলা। লোকের সামনে থাকলে তো আরও বেশি। যেখানে কেউ দেখছে না, সেখানেই যদি তারা তাঁকে ভয় করে, তবে সবার সামনে নিশ্চয়ই করবে। প্রকাশ্যে তাকওয়া দেখালেই প্রমাণ হয় না যে নিভৃতেও তা আছে। কিন্তু নিভৃতের তাকওয়া প্রকাশ্যেও সঙ্গে আসে। কুরতুবী এক মন্তব্যেই দুই পাঠ রাখেন, অদৃশ্য রব আর অদৃশ্য বান্দা। বাগাভী দেন শুধু প্রথমটি। তাঁদের কেউই এক পাঠকে অন্যটির বিপক্ষে দাঁড় করান না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Verses That Echo It",
          "bn": "দুই আয়াতে একই প্রতিধ্বনি"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the phrase by setting two other verses beside it, in both his Arabic text and the English abridgement. The first is 50:33: man khashiya r-Rahmana bi-l-ghaybi wa ja'a bi-qalbin munib, whoever feared the Most Merciful unseen and came with a heart that turns back to Him. The second is 67:12: inna lladhina yakhshawna rabbahum bi-l-ghaybi lahum maghfiratun wa ajrun kabir, those who fear their Lord unseen will have forgiveness and a great reward. The second repeats almost word for word the opening of 21:49.",
            "bn": "শব্দবন্ধটি বোঝাতে ইবন কাসীর এর পাশে আরও দুটি আয়াত রাখেন, তাঁর আরবি তাফসীরে এবং ইংরেজি সংক্ষেপেও। প্রথমটি ৫০:৩৩: মান খাশিয়ার রাহমানা বিল-গায়বি ওয়া জাআ বিকালবিম মুনীব। যে না দেখে পরম দয়াময়কে ভয় করেছে, আর এসেছে এমন এক হৃদয় নিয়ে, যা বারবার তাঁর দিকে ফেরে। দ্বিতীয়টি ৬৭:১২: ইন্নাল্লাযীনা ইয়াখশাওনা রাব্বাহুম বিল-গায়বি লাহুম মাগফিরাতুঁও ওয়া আজরুন কাবীর। যারা না দেখে রবকে ভয় করে, তাদের জন্য আছে মাগফিরাত আর বিরাট প্রতিদান। দ্বিতীয় আয়াতের শুরুটা প্রায় হুবহু ২১:৪৯-এর শুরুর মতো।"
          },
          {
            "en": "Read together, the three verses fill in one portrait. Here, in 21:49, we learn who these people are and what they dread. In 50:33 we learn what they bring with them: a heart that keeps returning. In 67:12 we learn what waits for them: forgiveness and a great reward. In 50:33, notably, it is the Most Merciful who is feared. The fear these verses praise is not despair of Allah; it is the fear of people who also know His mercy and hope for His forgiveness.",
            "bn": "তিনটি আয়াত পাশাপাশি পড়লে একটি পূর্ণ ছবি দাঁড়ায়। এখানে, ২১:৪৯ আয়াতে, জানা যায় এরা কারা আর কীসের আশঙ্কা করে। ৫০:৩৩ বলে তারা সঙ্গে কী নিয়ে আসে: এমন হৃদয়, যা বারবার ফিরে আসে। ৬৭:১২ বলে তাদের জন্য কী অপেক্ষা করছে: মাগফিরাত আর বিরাট প্রতিদান। খেয়াল করার মতো, ৫০:৩৩-এ যাঁকে ভয় করা হচ্ছে, তিনি আর-রাহমান, পরম দয়াময়। এ আয়াতগুলো যে ভয়ের প্রশংসা করে, তা আল্লাহর রহমত থেকে নিরাশ হওয়া নয়। এ সেই মানুষদের ভয়, যারা তাঁর রহমতও চেনে, তাঁর মাগফিরাতের আশাও রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dreading the Hour Unready",
          "bn": "অপ্রস্তুত অবস্থায় কিয়ামাতের শঙ্কা"
        },
        "p": [
          {
            "en": "Wa hum mina s-sa'ati mushfiqun: and of the Hour they are apprehensive. Ibn Kathir, al-Qurtubi, as-Sa'di and al-Muyassar all gloss mushfiqun with the same pair, kha'ifun wajilun, afraid and in dread; al-Baghawi gives kha'ifun alone. At-Tabari chooses a different word, hadhirun, on their guard. He and al-Muyassar also say which hour is meant: as-sa'a allati taqumu fiha l-qiyama, the Hour in which the Resurrection takes place. No more is needed: the surah opened with the people's reckoning drawing near, and set out the scales of the Day of Resurrection two verses back.",
            "bn": "ওয়া হুম মিনাস সাআতি মুশফিকূন: আর কিয়ামাতের ব্যাপারে তারা শঙ্কিত। ইবন কাসীর, কুরতুবী, সা'দী ও মুয়াসসার, চারজনই মুশফিকূনের অর্থ করেন একই জোড়া শব্দে: খাইফূনা ওয়াজিলূন, ভীত ও কম্পিত। বাগাভী শুধু বলেন খাইফূন। তাবারী বেছে নেন আলাদা শব্দ, হাযিরূন, অর্থাৎ সতর্ক, পাহারায় থাকা। কোন সাআর কথা হচ্ছে, তা তিনি ও মুয়াসসার স্পষ্ট করেন: সেই সময়, যখন কিয়ামাত সংঘটিত হবে। আয়াতে শুধু আস-সাআহ বলাই যথেষ্ট। সূরাটি শুরুই হয়েছে মানুষের হিসাব ঘনিয়ে আসার কথা দিয়ে, আর দুই আয়াত আগেই কিয়ামাত দিবসের মানদণ্ডের কথা এসেছে।"
          },
          {
            "en": "What exactly do they dread? At-Tabari answers: that it should rise upon them and they come before their Lord having fallen short in what they owed Allah, so that He punishes them with a punishment they have no power to bear. Al-Qurtubi compresses it into a short phrase: min qiyamiha qabla t-tawba, of its coming before repentance. On both readings the dread is not of the Hour as such but of being caught by it unready. As-Sa'di names the cause of that dread: li-kamali ma'rifatihim bi-rabbihim, because of the completeness of their knowledge of their Lord.",
            "bn": "ঠিক কীসের আশঙ্কা তাদের? তাবারী উত্তর দেন: কিয়ামাত তাদের উপর এসে পড়বে, আর তারা রবের সামনে হাজির হবে আল্লাহর হক আদায়ে কমতি নিয়ে। তখন তিনি এমন শাস্তি দেবেন, যা সহ্য করার শক্তি তাদের নেই। কুরতুবী একে ছোট করে বলেন: মিন কিয়ামিহা কাবলাত তাওবাহ, তওবার আগেই তার এসে পড়ার ভয়। দুই পাঠেই আশঙ্কাটা কিয়ামাত নিয়ে নয়, অপ্রস্তুত অবস্থায় তার মুখোমুখি হওয়া নিয়ে। এ আশঙ্কার কারণও সা'দী বলে দেন: লিকামালি মা'রিফাতিহিম বিরাব্বিহিম। রবকে তারা পুরোপুরি চেনে বলেই এই ভয়।"
          },
          {
            "en": "Fear here is the fruit of knowledge, not of ignorance: the better a person knows their Lord, the more seriously they take the meeting with Him. The verse's own form also shifts. Its first half uses a verb, yakhshawna, they fear; its second is a nominal clause built on a participle, wa hum mushfiqun, they are apprehensive. No commentary read here remarks on the shift, so it is noted only as the shape of the words: a fear they act on, and a wariness they carry.",
            "bn": "এখানে ভয় অজ্ঞতার ফল নয়, জ্ঞানের ফল। মানুষ রবকে যত ভালো চেনে, তাঁর সঙ্গে সাক্ষাৎকে তত গুরুত্ব দেয়। আয়াতের নিজের গড়নেও একটা বদল আছে। প্রথম অংশে ক্রিয়া: ইয়াখশাওনা, তারা ভয় করে। দ্বিতীয় অংশে কোনো ক্রিয়া নেই, আছে তাদের অবস্থার বর্ণনা: ওয়া হুম মুশফিকূন, তারা শঙ্কিত। এ আয়াতের যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এ বদল নিয়ে কিছু বলেনি। তাই একে শুধু শব্দের গড়ন হিসেবেই উল্লেখ করা হলো: এক ভয়, যা নিয়ে তারা কাজ করে, আর এক সতর্কতা, যা তারা সবসময় বয়ে বেড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One People, Two Marks",
          "bn": "এক দল, দুই চিহ্ন"
        },
        "p": [
          {
            "en": "As-Sa'di closes his comment with a point of grammar that settles who is being described. The waw joining the two halves, he says, is min babi 'atfi s-sifat al-mutaghayirat al-warida 'ala shay'in wahid wa mawsufin wahid: a conjunction of distinct attributes that fall on one and the same described party. The verse does not name one group who fear their Lord unseen and a second group who dread the Hour. It names one people, and both marks belong to them. In his words, fa-jama'u bayna l-ihsan wa-l-khawf, they joined excellence in deed with fear.",
            "bn": "সা'দী তাঁর মন্তব্য শেষ করেন ব্যাকরণের একটি কথা দিয়ে, যা ঠিক করে দেয় কাদের বর্ণনা হচ্ছে। দুই অংশের মাঝের ওয়াও, তাঁর ভাষায়, মিন বাবি আতফিস সিফাতিল মুতাগায়িরাতিল ওয়ারিদাতি আলা শাইয়িন ওয়াহিদ। অর্থাৎ ভিন্ন ভিন্ন গুণ, কিন্তু সবগুলো একই দলের। আয়াতটি এমন বলছে না যে একদল না দেখে রবকে ভয় করে, আর আরেকদল কিয়ামাতের আশঙ্কা করে। মানুষ একই, দুই চিহ্নই তাদের গায়ে। সা'দীর ভাষায়, ফাজামাঊ বাইনাল ইহসানি ওয়াল খাওফ: তারা উত্তম আমল আর ভয়, দুটোকে একসঙ্গে ধরেছে।"
          },
          {
            "en": "The next verse turns from Musa (AS) to the listener. Wa hadha dhikrun mubarakun anzalnahu, afa-antum lahu munkirun: and this is a blessed reminder which We have sent down; will you then deny it? Ibn Kathir, in the English abridgement, identifies it as the Magnificent Qur'an, and notes that Allah often mentions Musa and Muhammad ﷺ together, and their Books together. The word dhikr links the verses: a reminder for the God-fearing then, a blessed reminder now. Between them stands the definition in 21:49, so the reader can measure himself against it first.",
            "bn": "পরের আয়াত মূসা (আঃ)-এর কাহিনি থেকে সরাসরি শ্রোতার দিকে ফেরে: ওয়া হাযা যিকরুম মুবারাকুন আনযালনাহু, আফাআনতুম লাহু মুনকিরূন। আর এ এক বরকতময় উপদেশ, যা আমি নাযিল করেছি। তবুও কি তোমরা একে অস্বীকার করবে? ইবন কাসীরের ইংরেজি সংক্ষেপ বলে, এ হলো মহান কুরআন। তিনি এও লক্ষ করেন, আল্লাহ প্রায়ই মূসা (আঃ) ও মুহাম্মাদ ﷺ-কে একসঙ্গে উল্লেখ করেন, তাঁদের কিতাবকেও একসঙ্গে। যিকর শব্দটি দুটোকে জুড়ে দেয়: তখন মুত্তাকীদের জন্য উপদেশ, এখন বরকতময় উপদেশ। মাঝখানে দাঁড়িয়ে আছে ২১:৪৯-এর সংজ্ঞা। প্রশ্নটা আসার আগেই পাঠক যেন নিজেকে তার সঙ্গে মিলিয়ে দেখতে পারেন।"
          },
          {
            "en": "None of the eight commentaries consulted for this verse attaches a prophetic hadith to it, and none reports an occasion of revelation. Their work here is the meaning of the words and the two parallel verses Ibn Kathir brings, and this article adds nothing to that from elsewhere. The verse is short and its commentators brief, because the definition is clear. What remains is not to explain it further but to stand in front of it and ask whether the description fits.",
            "bn": "এ আয়াতের জন্য যে আটটি তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। নাযিলের কোনো উপলক্ষের কথাও কেউ বলেনি। এখানে তাঁদের কাজ শব্দের অর্থ বোঝানো, আর ইবন কাসীরের আনা দুটি সমার্থক আয়াত। এ প্রবন্ধও বাইরে থেকে কিছু জুড়ে দিচ্ছে না। আয়াতটি ছোট, তাফসীরকারেরাও সংক্ষিপ্ত, কারণ সংজ্ঞাটা পরিষ্কার। বাকি থাকে আর ব্যাখ্যা করা নয়, বরং তার সামনে দাঁড়িয়ে নিজেকে জিজ্ঞেস করা: বর্ণনাটা কি আমার সঙ্গে মেলে?"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Breath Arrives",
          "bn": "ঝাপটা লাগার আগেই"
        },
        "p": [
          {
            "en": "Three verses earlier the surah described another kind of fear. Of those who would not hear the warning, 21:46 says that if a mere breath of your Lord's punishment touched them, they would cry: woe to us, we were wrongdoers. Their fear comes late, at the touch, when it can only confess. The God-fearing of 21:49 fear before anything is seen. That contrast describes what the text describes, people in the setting of these verses; it gives no reader a label to fix on anyone living. Its use is as a mirror: which of the two fears is mine?",
            "bn": "তিনটি আয়াত আগে সূরাটি আরেক রকম ভয়ের কথা বলেছে। যারা সতর্কবাণী শুনতে চায়নি, তাদের সম্পর্কে ২১:৪৬ বলে: রবের আযাবের সামান্য এক ঝাপটাও যদি তাদের ছোঁয়, তারা চেঁচিয়ে উঠবে, হায় আমাদের দুর্ভাগ্য, আমরাই তো জালিম ছিলাম। তাদের ভয় আসে দেরিতে, ছোঁয়া লাগার পর, যখন শুধু স্বীকার করা ছাড়া আর কিছু করার থাকে না। ২১:৪৯-এর মুত্তাকীরা ভয় করে কিছু দেখার আগেই। এ তুলনা শুধু তা-ই বর্ণনা করে, যা আয়াতে আছে, এই আয়াতগুলোর প্রেক্ষাপটের মানুষদের কথা। জীবিত কারও গায়ে তকমা লাগানোর অনুমতি এ থেকে কোনো পাঠক পান না। এর কাজ আয়নার: দুই ভয়ের কোনটা আমার?"
          },
          {
            "en": "As-Sa'di's three words, all the more so when seen, can be turned into a test. If private fear carries over into public, then what a person does in private is the truer measure of their sincerity. Public conduct has many props: reputation, habit, the eyes of family and colleagues. In a closed room, on a private screen, at an hour when no one will ask, the props fall away. What is left there is the fear the verse describes, or its absence. Sincerity is not proven by what others see; it is shown in what no one sees.",
            "bn": "সা'দীর সেই তিনটি শব্দ, লোকের সামনে তো আরও বেশি, একটা পরীক্ষায় রূপ নিতে পারে। নিভৃতের ভয় যদি প্রকাশ্যেও সঙ্গে আসে, তবে নিভৃতে মানুষ যা করে, সেটাই তার ইখলাসের সত্যিকার মাপ। প্রকাশ্য আচরণের অনেক ঠেকনা থাকে: সুনাম, অভ্যাস, পরিবার আর সহকর্মীদের চোখ। বন্ধ ঘরে, নিজের একান্ত পর্দার সামনে, এমন সময়ে যখন কেউ কিছু জিজ্ঞেস করবে না, সেই ঠেকনাগুলো সরে যায়। সেখানে যা বাকি থাকে, তা হয় আয়াতে বর্ণিত সেই ভয়, নয়তো তার অভাব। অন্যরা যা দেখে, তা দিয়ে ইখলাস প্রমাণ হয় না। তা ধরা পড়ে সেখানে, যা কেউ দেখে না।"
          },
          {
            "en": "The commentators also give the test its content. At-Tabari and as-Sa'di both measure this fear by limits kept and duties done, so the private hour is checked by the same two questions: what forbidden thing did I leave there, and what required thing did I keep? Al-Qurtubi's phrase, before repentance, adds a third: is there anything I am leaving for later that I would not want the Hour to find unfinished? A short honest account of one such hour each night is a small practice, but it trains exactly the fear this verse names.",
            "bn": "পরীক্ষাটার বিষয়বস্তুও তাফসীরকারেরা দিয়ে দেন। তাবারী ও সা'দী দুজনেই এ ভয় মাপেন সীমা রক্ষা আর ফরয আদায় দিয়ে। তাই নিভৃতের সময়টাও যাচাই হবে সেই দুই প্রশ্নে: সেখানে কোন হারাম কাজ আমি ছেড়েছি, আর কোন জরুরি কাজ আমি ধরে রেখেছি? কুরতুবীর কথা, তওবার আগেই, তৃতীয় একটি প্রশ্ন যোগ করে: এমন কিছু কি আমি পরে করব বলে ফেলে রাখছি, যা অসমাপ্ত অবস্থায় কিয়ামাতের হাতে পড়ুক, তা আমি চাই না? প্রতি রাতে এমন একটি সময়ের সৎ হিসাব নেওয়া ছোট্ট একটি অভ্যাস। কিন্তু এ আয়াত যে ভয়ের নাম নেয়, ঠিক সেটাকেই তা গড়ে তোলে।"
          }
        ]
      }
    ]
  },
  "21:54": {
    "sections": [
      {
        "h": {
          "en": "The Answer to Their Fathers",
          "bn": "পিতৃপুরুষের জবাবে"
        },
        "p": [
          {
            "en": "In the verse before, his people had given their whole defence in a single line: we found our fathers worshipping them (21:53). It was an appeal to inheritance, not to evidence. Ibrahim's reply in 21:54 refuses to let the fathers stand as a shield. You were certainly, he says, you and your fathers, in manifest error. Ibn Kathir explains the force of it: speaking to your fathers, whose deeds you cite as proof, would be the same as speaking to you, for both of you are astray and off the straight path.",
            "bn": "আগের আয়াতে তাঁর জাতি নিজেদের সব যুক্তি এক বাক্যেই সেরে ফেলেছিল: আমরা আমাদের পিতৃপুরুষদের এদের পূজা করতে দেখেছি (২১:৫৩)। এ ছিল উত্তরাধিকারের দোহাই, কোনো প্রমাণ নয়। ২১:৫৪ আয়াতে ইবরাহীম (আঃ) এমন জবাব দেন, যাতে পিতৃপুরুষদের আর ঢাল বানানো যায় না। তিনি বলেন, তোমরা আর তোমাদের পিতৃপুরুষরা স্পষ্ট গুমরাহীতে আছ, এতে কোনো সন্দেহ নেই। ইবন কাসীর এর জোরটা খুলে বলেন: যে পিতৃপুরুষদের কাজকে তোমরা প্রমাণ হিসেবে টানছ, তাদের সঙ্গে কথা বলা আর তোমাদের সঙ্গে কথা বলা একই কথা, কারণ তোমরা সবাই সোজা পথ থেকে সরে গেছ।"
          },
          {
            "en": "Ibn Kathir sets the reply inside the whole scene. This denunciation of idols, he notes, was the guidance God had given Ibrahim from his youth, the same proof mentioned in 6:83. Having asked what these statues were that they clung to, he now names the practice for what it is. The Arabic Ibn Kathir uses is blunt: Ibrahim called their reasoning foolish, declared their fathers misguided, and belittled their gods, all in the space of a few words. The appeal to ancestry does not survive the sentence.",
            "bn": "ইবন কাসীর এই জবাবকে গোটা ঘটনার ভেতরে রেখে দেখেন। তিনি বলেন, মূর্তির বিরুদ্ধে এই প্রতিবাদ ছিল সেই হেদায়েত, যা আল্লাহ ইবরাহীম (আঃ)-কে যৌবন থেকেই দিয়েছিলেন। এ সেই দলিল, যার কথা ৬:৮৩ আয়াতে এসেছে। আগে তিনি জিজ্ঞেস করেছিলেন, এই মূর্তিগুলো কী, যাদের তোমরা আঁকড়ে ধরে আছ? এবার তিনি কাজটাকে তার আসল নামে ডাকেন। ইবন কাসীরের আরবি ভাষা এখানে বেশ কড়া: ইবরাহীম তাদের বুদ্ধিকে বোকামি বললেন, তাদের পিতৃপুরুষদের গুমরাহ বললেন, আর তাদের দেবতাদের তুচ্ছ করলেন, মাত্র কয়েকটি কথায়। পূর্বপুরুষের দোহাই এই বাক্যের পর আর টেকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Manifest Error Made Plain",
          "bn": "স্পষ্ট গুমরাহীর মানে"
        },
        "p": [
          {
            "en": "The words he chooses are ḍalāl mubīn, manifest error. At-Tabari reads ḍalāl here as a going-away from the path of truth and a swerving from the right road. The word mubīn, he adds, means plain to anyone who considers it with reason: the deviation is not hidden or subtle, but open to any mind willing to look. So the charge is not that idol-worship is a small slip along the way. It is a wandering that has left the road entirely, and reason itself, unaided, could detect it.",
            "bn": "তিনি শব্দ বেছে নেন দালাল মুবীন, স্পষ্ট গুমরাহি। তাবারী বলেন, এখানে দালাল মানে সত্যের পথ ছেড়ে দূরে সরে যাওয়া, সোজা রাস্তা থেকে বেঁকে যাওয়া। আর মুবীন মানে, যে বিবেক খাটিয়ে ভাবে, তার কাছেই যা পরিষ্কার। এই বিপথে যাওয়া লুকানো বা সূক্ষ্ম কিছু নয়, যে-ই দেখতে চায়, সে-ই দেখতে পায়। তাই অভিযোগটা এমন নয় যে মূর্তিপূজা চলার পথে একটু পা পিছলে যাওয়া। এ হলো রাস্তা ছেড়ে পুরোপুরি সরে যাওয়া, আর অন্য কোনো সাহায্য ছাড়া শুধু বিবেক দিয়েই তা ধরা যেত।"
          },
          {
            "en": "Other commentators keep to the same plain sense. Al-Muyassar renders the verse as a clear, evident distance from the truth in your worship of these idols. Al-Baghawi calls it an obvious mistake in worshipping them. Neither reaches for anything ornate. The verdict is stark because the matter is stark: to bow to what you have made, or to what your fathers made, is not a defensible position with two honest sides to weigh. Ibrahim states it as a fact his listeners could verify for themselves, if only they paused to weigh it.",
            "bn": "অন্য তাফসীরকারেরাও এই সোজা অর্থই নেন। মুয়াসসারের ভাষায়: এই মূর্তিগুলোর পূজা করে তোমরা সত্য থেকে স্পষ্টভাবেই দূরে সরে আছ। বাগভী বলেন, এদের পূজা করা এক সুস্পষ্ট ভুল। কেউই কথা সাজিয়ে অলংকার জুড়তে যাননি। রায়টা কঠিন, কারণ ব্যাপারটাই কঠিন। নিজের হাতে বানানো, কিংবা পিতৃপুরুষদের বানানো জিনিসের সামনে মাথা নোয়ানো এমন কোনো অবস্থান নয়, যার পক্ষে-বিপক্ষে দুই দিকেই সৎ যুক্তি আছে। ইবরাহীম (আঃ) কথাটা এমন এক সত্য হিসেবে বলেন, যা শ্রোতারা একটু থেমে ভাবলেই নিজেরা যাচাই করে নিতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "Fathers and Sons Together",
          "bn": "পিতা ও পুত্র একসাথে"
        },
        "p": [
          {
            "en": "Notice that Ibrahim does not spare the fathers to soften the blow to the sons, nor blame the fathers to excuse the sons. As-Sa'di observes that he declares all of them misguided together, and asks what error could be more extreme than error in shirk, in abandoning the worship of God alone. The two generations stand in a single verdict. The reverence the sons felt for their fathers cannot be transferred to the fathers' practice, because a wrong handed down is still wrong in the hand that first held it.",
            "bn": "খেয়াল করুন, ছেলেদের উপর আঘাতটা হালকা করতে ইবরাহীম (আঃ) পিতৃপুরুষদের রেহাই দেন না, আবার ছেলেদের দায়মুক্ত করতে সব দোষ পিতৃপুরুষদের ঘাড়েও চাপান না। সা'দী লক্ষ করেন, তিনি সবাইকে একসঙ্গে গুমরাহ বলেন। তারপর প্রশ্ন তোলেন, শিরকের চেয়ে, এক আল্লাহর ইবাদত ছেড়ে দেওয়ার চেয়ে বড় গুমরাহি আর কী হতে পারে? দুই প্রজন্মের উপর একই রায়। পিতৃপুরুষদের প্রতি ছেলেদের যে শ্রদ্ধা, তা পিতৃপুরুষদের কাজের উপর চাপিয়ে দেওয়া যায় না। কারণ উত্তরাধিকারে পাওয়া ভুল শুরু থেকেই ভুল, প্রথম যার হাতে ছিল তার হাতেও।"
          },
          {
            "en": "Ibn Kathir makes the same point from the other side. To answer the fathers you invoke, he writes, would be no different from answering you, for you and they alike are astray. This is why the reply does not argue about the idols first. It goes straight to the logic the people had offered: our fathers did it. Ibrahim grants the fact and denies that it proves anything. That the fathers worshipped these statues is exactly what is being called manifest error, not a reason left standing to keep worshipping them.",
            "bn": "ইবন কাসীর একই কথা অন্য দিক থেকে বলেন। তিনি লেখেন, তোমরা যে পিতৃপুরুষদের দোহাই দিচ্ছ, তাদের জবাব দেওয়া আর তোমাদের জবাব দেওয়া একই কথা, কারণ তোমরা আর তারা সমানভাবে বিপথে। এ কারণেই জবাবটা প্রথমে মূর্তি নিয়ে তর্কে যায় না। সরাসরি ধরে জাতির দেওয়া যুক্তিটাকে: আমাদের পিতৃপুরুষরা এমন করেছে। ইবরাহীম (আঃ) ঘটনাটা মেনে নেন, কিন্তু মানেন না যে এতে কিছু প্রমাণ হয়। পিতৃপুরুষরা এই মূর্তিগুলোর পূজা করত, ঠিক এটাকেই তো স্পষ্ট গুমরাহি বলা হচ্ছে। এটা পূজা চালিয়ে যাওয়ার কোনো কারণ হতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Cannot Help or Harm",
          "bn": "যা উপকার বা ক্ষতি করে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws out why the error is so plain by looking at the objects themselves. To worship these statues, he writes, is loss, because they are inanimate things that neither benefit nor harm nor know. The point is quietly devastating. A god worth the name would at least be aware of the person bowing before it; these could not tell a worshipper from a passing stranger. To hand your devotion, your fear and your hope to something that cannot so much as register that you exist is the clearest kind of misplacement.",
            "bn": "কুরতুবী মূর্তিগুলোর দিকে তাকিয়েই দেখান, কেন এই গুমরাহি এত স্পষ্ট। তিনি লেখেন, এদের পূজা করা নিছক লোকসান, কারণ এরা প্রাণহীন জিনিস। উপকার করে না, ক্ষতিও করে না, কিছু জানেও না। কথাটা শান্ত, কিন্তু ভেতরে গিয়ে বেঁধে। সত্যিকারের কোনো ইলাহ হলে অন্তত জানত, তার সামনে কে মাথা নোয়াচ্ছে। এরা তো পূজারি আর পথচলতি অচেনা লোকের তফাতও বোঝে না। নিজের ভক্তি, ভয় আর আশা এমন কিছুর হাতে তুলে দেওয়া, যে টেরই পায় না আপনি আছেন কি নেই, ভুল জায়গায় সঁপে দেওয়ার এর চেয়ে স্পষ্ট উদাহরণ আর নেই।"
          },
          {
            "en": "This connects back to the question that opened the scene in 21:52, when Ibrahim asked what these statues were that they sat devoted to. The statues never answer, then or now. Al-Qurtubi's reading fills in the silence: there is nothing there to answer. The manifest error is not merely that the people chose the wrong god among options. It is that they gave the whole weight of worship to objects that, by their very nature, can hold none of it. The mismatch between the worship and its object is total.",
            "bn": "এ কথা আমাদের ফিরিয়ে নেয় ২১:৫২ আয়াতের সেই প্রশ্নে, যা দিয়ে ঘটনাটা শুরু হয়েছিল। ইবরাহীম (আঃ) জিজ্ঞেস করেছিলেন, এই মূর্তিগুলো কী, যাদের ভক্তিতে তোমরা বসে আছ? মূর্তিরা তখনও জবাব দেয়নি, এখনও দেয় না। কুরতুবীর ব্যাখ্যা সেই নীরবতার মানে বলে দেয়: জবাব দেওয়ার মতো ওখানে কিছুই নেই। স্পষ্ট গুমরাহি শুধু এটুকু নয় যে জাতিটা অনেকগুলোর মধ্যে ভুল ইলাহ বেছে নিয়েছে। আসল কথা হলো, তারা ইবাদতের পুরো ভার তুলে দিয়েছে এমন জিনিসের উপর, যা স্বভাবগতভাবেই তার কণামাত্রও বইতে পারে না। ইবাদত আর যার ইবাদত করা হচ্ছে, এ দুয়ের মধ্যে কোনো মিলই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Custom Is Not Proof",
          "bn": "রীতিই কোনো প্রমাণ নয়"
        },
        "p": [
          {
            "en": "Here the verse turns from that people to a rule that outlasts them. As-Sa'di draws it out: what you said, he has Ibrahim mean, is not fit to be clung to, for you and your fathers share the same plain error. The defence we found our fathers doing it is answered not by a longer argument but by a change of standard. The question is never how many walked a road, or for how long, but whether the road itself is true. Age and numbers, on their own, are not evidence of anything.",
            "bn": "এখানে আয়াত সেই জাতির কথা থেকে সরে এমন এক নিয়মে পৌঁছায়, যা তাদের পরেও টিকে থাকে। সা'দী তা খুলে বলেন। তাঁর ব্যাখ্যায় ইবরাহীম (আঃ)-এর কথার মানে: তোমরা যা বললে, তা আঁকড়ে ধরার মতো কিছু নয়, কারণ তোমরা আর তোমাদের পিতৃপুরুষরা একই স্পষ্ট গুমরাহিতে আছ। আমরা পিতৃপুরুষদের এমন করতে দেখেছি, এই দোহাইয়ের জবাব লম্বা তর্কে আসে না, আসে মাপকাঠি বদলে দিয়ে। প্রশ্ন কখনো এই নয় যে এ পথে কতজন হেঁটেছে, কতকাল হেঁটেছে। প্রশ্ন হলো, পথটা নিজে সত্য কি না। শুধু পুরনো হওয়া বা অনেক মানুষের মানা, নিজে থেকে কোনো কিছুরই প্রমাণ নয়।"
          },
          {
            "en": "The Qur'an returns to this appeal often, because it is the most natural defence in the world: this is what we found our people doing. It feels like solid ground precisely because so many stand on it. Ibrahim's answer strips that comfort away. A practice inherited from those you honour can be false, and honouring them does not make it true. To see this is possible; to say it aloud, to the very people who taught you, is far harder, and it is the courage the verse quietly asks of a believer.",
            "bn": "কুরআন বারবার এই দোহাইয়ের কথা তোলে, কারণ নিজের পক্ষে মানুষ এর চেয়ে স্বাভাবিক কথা আর বলে না: আমরা আমাদের লোকদের এমন করতে দেখেছি। এত মানুষ এর উপর দাঁড়িয়ে আছে বলেই একে শক্ত মাটি মনে হয়। ইবরাহীম (আঃ)-এর জবাব সেই ভরসাটুকু কেড়ে নেয়। যাদের আপনি সম্মান করেন, তাদের কাছ থেকে পাওয়া রীতিও মিথ্যা হতে পারে, আর তাদের সম্মান করলেই তা সত্য হয়ে যায় না। এটা বুঝে ফেলা সম্ভব। কিন্তু যারা আপনাকে শিখিয়েছে, তাদের মুখের উপর তা বলা অনেক কঠিন, আর এই সাহসটুকুই আয়াতটি চুপচাপ একজন মুমিনের কাছে চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Guided from His Youth",
          "bn": "যৌবন থেকেই পাওয়া পথ"
        },
        "p": [
          {
            "en": "Where did such certainty come from? The passage itself answers, a few verses earlier, when God says He gave Ibrahim his sound judgement before, and was well aware of him (21:51). Ibn Kathir explains this as guidance inspired in him from an early age, truth and clear proof against his people, and points to the parallel in 6:83, the argument God gave Ibrahim over his folk. No sound hadith is narrated directly on this verse; the reading rests on the passage itself and that parallel. His stand was not youthful arrogance but a discernment God had placed in him.",
            "bn": "এমন দৃঢ়তা এল কোথা থেকে? কয়েক আয়াত আগেই এর জবাব আছে, যেখানে আল্লাহ বলেন, তিনি আগেই ইবরাহীম (আঃ)-কে সঠিক বুঝ দিয়েছিলেন, আর তাঁর সম্পর্কে ভালোভাবেই জানতেন (২১:৫১)। ইবন কাসীর বলেন, এ ছিল ছোটবেলা থেকেই তাঁর অন্তরে দেওয়া হেদায়েত: সত্য, আর নিজের জাতির বিরুদ্ধে স্পষ্ট দলিল। তিনি ৬:৮৩ আয়াতের দিকেও ইঙ্গিত করেন, যেখানে আল্লাহ ইবরাহীমকে তাঁর জাতির বিরুদ্ধে যে যুক্তি দিয়েছিলেন, তার কথা আছে। এই আয়াতের উপর সরাসরি কোনো সহিহ হাদিস বর্ণিত হয়নি। এই ব্যাখ্যার ভিত্তি আয়াতগুলো নিজেই, আর ওই মিল-থাকা আয়াত। তাঁর অবস্থান তরুণ বয়সের অহংকার ছিল না, ছিল আল্লাহর দেওয়া অন্তর্দৃষ্টি।"
          },
          {
            "en": "That matters for how we take the lesson. Ibrahim did not measure the fathers against his own preference and find them wanting; he measured them against the truth his Lord had shown him. Challenging inherited custom is not a virtue in itself, and rebellion for its own sake is only another way of being led astray. What made his stand right was not that it went against the crowd, but that it was for the truth. The standard is never the self set against the many. It is the truth set above both alike.",
            "bn": "শিক্ষাটা আমরা কীভাবে নেব, তার জন্য এ কথা জরুরি। ইবরাহীম (আঃ) পিতৃপুরুষদের নিজের পছন্দ দিয়ে মেপে বাতিল করেননি। তিনি তাদের মেপেছেন সেই সত্য দিয়ে, যা তাঁর রব তাঁকে দেখিয়েছিলেন। উত্তরাধিকারে পাওয়া রীতির বিরোধিতা করা নিজে কোনো গুণ নয়, আর শুধু বিদ্রোহের জন্য বিদ্রোহ আরেক রকম বিপথে যাওয়া মাত্র। তাঁর অবস্থান সঠিক ছিল এজন্য নয় যে তা ভিড়ের বিরুদ্ধে গিয়েছিল, বরং এজন্য যে তা ছিল সত্যের পক্ষে। মাপকাঠি কখনো এটা নয় যে আমি একা অনেকের বিরুদ্ধে দাঁড়িয়েছি। মাপকাঠি হলো সত্য, যা আমার আর তাদের, দুয়েরই উপরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Error, Not the Person",
          "bn": "গুমরাহি, ব্যক্তি নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly, in this verse as in every account of a condemned practice. The verse describes the idol-worship of a people and their forefathers, and names it manifest error. It licenses nothing against any living person or community today. It is a judgement on a stance, worshipping what is not God, not a charge to level at anyone now, and certainly not a verdict any of us is placed here to pass on another. To read it as permission to look down on people has already lost the thread of what Ibrahim was doing.",
            "bn": "নিন্দিত কোনো কাজের প্রতিটি বর্ণনার মতো এই আয়াতেও কথাটা সোজাসুজি বলা দরকার। আয়াতটি এক জাতি আর তাদের পিতৃপুরুষদের মূর্তিপূজার বর্ণনা দেয়, আর একে স্পষ্ট গুমরাহি বলে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটা কোনো কিছুরই অনুমতি দেয় না। রায়টা একটা অবস্থানের উপর, আল্লাহ ছাড়া অন্য কিছুর ইবাদত করার উপর। এটা আজ কারও বিরুদ্ধে তোলার মতো অভিযোগ নয়, আর এমন রায়ও নয় যা অন্যের উপর দেওয়ার জন্য আমাদের কাউকে এখানে পাঠানো হয়েছে। একে মানুষকে ছোট করে দেখার অনুমতি ভেবে পড়লে, ইবরাহীম (আঃ) কী করছিলেন সেটাই আর ধরা যায় না।"
          },
          {
            "en": "What the verse condemns is the error, and the error can be described exactly because it is not a person. Idol-worship gives to the made what belongs to the Maker; that is the wrong, wherever and whenever it appears. Ibrahim's aim was never to shame his people but to turn them, which is why the very next exchange still has him speaking with them rather than walking away. The believer takes from this a warning to examine himself first, not a warrant to indict his neighbour or to congratulate himself on standing elsewhere.",
            "bn": "আয়াত নিন্দা করে গুমরাহিটার, আর গুমরাহিকে নিখুঁতভাবে বর্ণনা করা যায় ঠিক এজন্যই যে তা কোনো মানুষ নয়। মূর্তিপূজা সৃষ্টিকে দিয়ে দেয় সেই হক, যা কেবল স্রষ্টার। যেখানে যখনই তা দেখা দিক, ভুল এটাই। ইবরাহীম (আঃ)-এর লক্ষ্য কখনো জাতিকে লজ্জা দেওয়া ছিল না, ছিল তাদের ফিরিয়ে আনা। এজন্যই ঠিক পরের কথোপকথনেও তিনি চলে যাননি, তাদের সঙ্গেই কথা বলছেন। মুমিন এখান থেকে সতর্কবার্তা নেয়, আগে নিজেকে যাচাই করার। প্রতিবেশীকে দোষী বানানোর, বা আমি তো ওদের দলে নেই বলে নিজের পিঠ চাপড়ানোর ছাড়পত্র নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mirror for Habit",
          "bn": "অভ্যাসের সামনে এক আয়না"
        },
        "p": [
          {
            "en": "Turned toward ourselves, the verse becomes a mirror. Few of us bow to statues, but all of us inherit practices, assumptions and loyalties we never chose and rarely examine. Some are good and worth keeping; the verse does not say otherwise. What it forbids is letting we have always done it settle the question of whether a thing is true. Ibrahim's people had age, numbers and family feeling on their side, and each of these can attach as easily to error as to truth. The test is the truth of the thing, nothing else.",
            "bn": "আয়াতটাকে নিজেদের দিকে ফেরালে তা আয়না হয়ে যায়। আমাদের খুব কম মানুষই মূর্তির সামনে মাথা নোয়ায়। কিন্তু আমরা সবাই উত্তরাধিকারে কিছু রীতি, কিছু ধরে নেওয়া বিশ্বাস আর কিছু টান পাই, যা নিজে কখনো বেছে নিইনি, আর খুব কমই যাচাই করি। এর কিছু ভালো, রাখার মতো, আয়াত তা অস্বীকার করে না। আয়াত শুধু এটুকু নিষেধ করে: আমরা তো সবসময় এমনই করে এসেছি, এই কথা দিয়ে কোনো কিছু সত্য কি না তার মীমাংসা করে ফেলা। ইবরাহীম (আঃ)-এর জাতির পক্ষে ছিল প্রাচীনতা, দলে ভারী হওয়া আর পারিবারিক টান। এর প্রতিটিই সত্যের সঙ্গে যেমন জুড়তে পারে, গুমরাহির সঙ্গেও তেমনি সহজে জুড়ে যায়। পরীক্ষা একটাই: জিনিসটা সত্য কি না।"
          },
          {
            "en": "So the verse hands each reader a plain and searching task. Take up the things you do out of habit or heritage and hold them, each in turn, against the truth, not against how old they are or how many keep them. Where they are true, custom and conviction agree and you lose nothing at all. Where they are not, Ibrahim has shown what faithfulness asks, even when the ones you must part from in the matter are the ones you most love. That is the courage the verse keeps alive.",
            "bn": "তাই আয়াতটি প্রত্যেক পাঠককে একটা সহজ, কিন্তু গভীর কাজ দেয়। অভ্যাসে বা উত্তরাধিকারসূত্রে যা যা করেন, একে একে তুলে নিয়ে সত্যের সামনে ধরুন, কত পুরনো বা কতজন মানে সেই মাপে নয়। যেখানে তা সত্য, সেখানে রীতি আর বিশ্বাস মিলে যায়, আপনার কিছুই হারায় না। আর যেখানে সত্য নয়, সেখানে বিশ্বস্ততা কী চায় তা ইবরাহীম (আঃ) দেখিয়ে গেছেন, এমনকি যখন এ ব্যাপারে যাদের থেকে আলাদা হতে হয়, তারাই আপনার সবচেয়ে প্রিয় মানুষ। এই সাহসই আয়াতটি বাঁচিয়ে রাখে।"
          }
        ]
      }
    ]
  },
  "21:56": {
    "sections": [
      {
        "h": {
          "en": "Not a Joke but a Lord",
          "bn": "তামাশা নয়, রবের পরিচয়"
        },
        "p": [
          {
            "en": "Qala bal rabbukum rabbu s-samawati wa-l-ardi lladhi fatarahunna, wa-ana 'ala dhalikum mina sh-shahidin: he said, no, rather your Lord is the Lord of the heavens and the earth, who created them, and to that I am one of the witnesses. The verse is a reply. Ibrahim (AS) had told his people that they and their fathers were in manifest error (21:54), and they answered with a choice: have you come to us with the truth, or are you one of those who jest (21:55)?",
            "bn": "কালা বাল রাব্বুকুম রাব্বুস সামাওয়াতি ওয়াল আরদিল্লাযী ফাতারাহুন্না, ওয়া আনা আলা যালিকুম মিনাশ শাহিদীন: সে বলল, না, বরং তোমাদের রব আসমান ও জমিনের রব, যিনি এগুলো সৃষ্টি করেছেন, আর এ কথার ওপর আমি সাক্ষীদের একজন। আয়াতটি একটি জবাব। ইবরাহীম (আঃ) তাঁর জাতিকে বলেছিলেন, তারা আর তাদের পিতৃপুরুষেরা স্পষ্ট গোমরাহিতে আছে (২১:৫৪)। উত্তরে তারা তাঁর সামনে দুটো পথ রাখল: তুমি কি আমাদের কাছে সত্য নিয়ে এসেছ, নাকি তুমি তামাশাকারীদের একজন (২১:৫৫)?"
          },
          {
            "en": "Ibn Kathir's abridged commentary gives the sense of their question: these words you are saying, are you speaking in jest or telling the truth, for we have never heard such a thing before. Sayyid Abul A'la Maududi, in Tafhim al-Qur'an, reads the same doubt from inside their certainty. They were so sure their creed was true, he writes, that they could not imagine anyone being serious in declaring it false. The question was less an inquiry than a way out: perhaps he was only playing.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত তাফসীর তাদের প্রশ্নের মানে খুলে বলে: এই যে কথাগুলো বলছ, তুমি কি ঠাট্টা করছ, নাকি সত্য বলছ? কারণ এমন কথা আমরা আগে কখনো শুনিনি। সাইয়্যেদ আবুল আ'লা মওদূদী তাফহীমুল কুরআনে একই সন্দেহকে দেখেন তাদের আত্মবিশ্বাসের ভেতর থেকে। তাঁর মতে নিজেদের ধর্মবিশ্বাসকে তারা এতটাই সত্য ভাবত যে কেউ গুরুত্ব দিয়ে সেটাকে মিথ্যা বলতে পারে, এ তাদের কল্পনাতেও আসত না। তাই প্রশ্নটা যতটা না জানার চেষ্টা, তার চেয়ে বেশি পালানোর একটা পথ: হয়তো লোকটা শুধু মজা করছে।"
          },
          {
            "en": "The first word of his answer closes that way out. At-Tabari spells it out: bal ji'tukum bi-l-haqqi la l-la'ib, rather I have come to you with the truth, not with play. Al-Qurtubi puts it in his own words, lastu bi-la'ib, I am not one who jests. Ibrahim (AS) does not argue for his own sincerity at all. He turns from himself to God, and lets the weight of what he says about his Lord show whether he is serious.",
            "bn": "তাঁর জবাবের প্রথম শব্দটাই সেই পালানোর পথ বন্ধ করে দেয়। তাবারী কথাটা খুলে বলেন: বাল জি'তুকুম বিল হাক্কি লাল লা'ইব, বরং আমি তোমাদের কাছে সত্য নিয়ে এসেছি, খেলা নিয়ে নয়। কুরতুবী নিজের ভাষায় বলেন, লাসতু বিলা'ইব, আমি তামাশাকারী নই। নিজের আন্তরিকতার পক্ষে ইবরাহীম (আঃ) একটি কথাও বলেন না। তিনি নিজের দিক থেকে চোখ সরিয়ে আল্লাহর কথা বলেন। তিনি সত্যি বলছেন কি না, তা বোঝা যাবে রব সম্পর্কে তাঁর কথার ভার থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Lord, Already Yours",
          "bn": "তিনি আগে থেকেই তোমাদের রব"
        },
        "p": [
          {
            "en": "Notice the pronoun. He does not say my Lord; he says rabbukum, your Lord. Al-Muyassar keeps that edge: your Lord, whom I call you to worship, is the Lord of the heavens and the earth who created them. Al-Qurtubi widens the word: your Lord, wa-l-qa'imu bi-tadbirikum, the One who carries out the ordering of your affairs, the Creator of the heavens and the earth. Al-Jalalayn glosses it as the only One worthy of being worshipped, the Owner of both.",
            "bn": "সর্বনামটা খেয়াল করুন। তিনি বলেননি আমার রব, বলেছেন রাব্বুকুম, তোমাদের রব। মুয়াসসার এই ধারটা ধরে রাখে: তোমাদের রব, যাঁর ইবাদতের দিকে আমি তোমাদের ডাকছি, তিনিই আসমান ও জমিনের রব, যিনি এগুলো সৃষ্টি করেছেন। কুরতুবী শব্দটাকে আরও প্রশস্ত করেন: তোমাদের রব, ওয়াল কা'ইমু বিতাদবীরিকুম, যিনি তোমাদের সব বিষয়ের ব্যবস্থাপনা করছেন, আসমান ও জমিনের স্রষ্টা। জালালাইন এর ব্যাখ্যায় বলে, তিনিই একমাত্র ইবাদতের যোগ্য, এ দুয়ের মালিক।"
          },
          {
            "en": "Read together, these glosses show what kind of claim Ibrahim (AS) is making. He is not offering his people another god to set beside the statues. He is telling them who their Lord already is. Ibn Kathir puts it as rabbukumu lladhi la ilaha ghayruh, your Lord besides whom there is no other god. On this reading He who orders their lives was ordering them even as they sat devoted to the images. They had not lacked a Lord; they had misplaced their worship.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে বোঝা যায় ইবরাহীম (আঃ) কী ধরনের দাবি করছেন। তিনি মূর্তিগুলোর পাশে বসানোর জন্য আরেকজন দেবতা হাজির করছেন না। তিনি জানিয়ে দিচ্ছেন, তাদের রব আগে থেকেই কে। ইবন কাসীরের ভাষায়: রাব্বুকুমুল্লাযী লা ইলাহা গাইরুহ, তোমাদের রব, যিনি ছাড়া আর কোনো ইলাহ নেই। এ ব্যাখ্যা অনুযায়ী মূর্তির সামনে ভক্তিতে বসে থাকার সময়ও যিনি তাদের জীবন চালাচ্ছিলেন, তিনি তিনিই। তাদের রবের অভাব ছিল না। ইবাদতটাই তারা ভুল জায়গায় রেখেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Into Being First",
          "bn": "যিনি প্রথম অস্তিত্বে আনলেন"
        },
        "p": [
          {
            "en": "The verb is fatara, and the commentators read it with care. Ibn Kathir says your Lord is He who created the heavens and the earth and the creatures they contain, alladhi btada'a khalqahunn, who began their creation, and He is the Creator of all things. Al-Qurtubi pairs two verbs: khalaqahunna wa-abda'ahunn, He created them and brought them forth new. Al-Jalalayn says He originated them, creating them without any precedent. Al-Baghawi and al-Muyassar keep the plain gloss: He created them.",
            "bn": "ক্রিয়াটি ফাতারা, আর তাফসীরকারেরা একে যত্ন নিয়ে পড়েন। ইবন কাসীর বলেন, তোমাদের রব তিনিই, যিনি আসমান ও জমিন আর এগুলোর ভেতরের সব সৃষ্টিকে বানিয়েছেন, আল্লাযিবতাদা'আ খালকাহুন্ন, যিনি এগুলোর সৃষ্টি শুরু করেছেন। তিনিই সবকিছুর স্রষ্টা। কুরতুবী দুটি ক্রিয়া পাশাপাশি আনেন: খালাকাহুন্না ওয়া আবদা'আহুন্ন, তিনি এগুলো সৃষ্টি করেছেন এবং নতুন করে উদ্ভাবন করেছেন। জালালাইন বলে, তিনি এগুলোর সূচনা করেছেন, আগের কোনো নমুনা ছাড়াই। বাগাভী ও মুয়াসসার সাদামাটা অর্থেই থাকেন: তিনি এগুলো সৃষ্টি করেছেন।"
          },
          {
            "en": "The pronoun in fatarahunna is a feminine plural. Ibn Kathir makes its referent explicit, the heavens and the earth, and none of the commentators read for this verse takes it any other way. That reading carries the argument. At-Tabari sets the Lord who created the heavens and the earth against the statues: He is the Lord, duna t-tamathil, and not the images. Here stands the Maker of the whole frame of things; there, figures shaped by hand inside that frame.",
            "bn": "ফাতারাহুন্না শব্দের সর্বনামটি স্ত্রীবাচক বহুবচন। ইবন কাসীর স্পষ্ট করে বলে দেন, এটি আসমান ও জমিনকে বোঝায়। এ আয়াতের জন্য পড়া কোনো তাফসীরই একে অন্য কিছুর দিকে ফেরায় না। যুক্তির ভারটা এখানেই। তাবারী আসমান ও জমিনের স্রষ্টা রবকে দাঁড় করান মূর্তিগুলোর বিপরীতে: তিনিই রব, দূনাত তামাসীল, মূর্তিগুলো নয়। এক দিকে গোটা সৃষ্টিজগতের কাঠামো যিনি বানিয়েছেন, তিনি। অন্য দিকে সেই কাঠামোর ভেতরেই হাতে গড়া কিছু মূর্তি।"
          },
          {
            "en": "The same verb comes back to Ibrahim (AS) elsewhere in the Qur'an. In 6:79 he says, I have turned my face to the One who fatara the heavens and the earth, inclining to the truth. In 43:26 and 43:27 he tells his father and his people that he is free of what they worship, except the One who fatarani, who created me, and He will guide me. In 14:10 the messengers together ask whether there can be doubt about Allah, Fatir of the heavens and the earth.",
            "bn": "একই ক্রিয়া কুরআনের অন্য জায়গাতেও ইবরাহীম (আঃ)-এর মুখে ফিরে আসে। ৬:৭৯ আয়াতে তিনি বলেন, আমি একনিষ্ঠ হয়ে তাঁর দিকে মুখ ফিরিয়েছি, যিনি আসমান ও জমিন ফাতারা করেছেন। ৪৩:২৬ ও ৪৩:২৭ আয়াতে তিনি পিতা ও জাতিকে জানান, তারা যাদের ইবাদত করে তাদের সঙ্গে তাঁর কোনো সম্পর্ক নেই। সম্পর্ক শুধু তাঁর সঙ্গে, যিনি তাঁকে ফাতারা করেছেন, আর তিনিই তাঁকে পথ দেখাবেন। ১৪:১০ আয়াতে রাসূলেরা একসঙ্গে প্রশ্ন তোলেন: আসমান ও জমিনের ফাতির আল্লাহ সম্পর্কে কি সন্দেহ থাকতে পারে?"
          }
        ]
      },
      {
        "h": {
          "en": "The Statues Among His Works",
          "bn": "মূর্তিও তাঁরই সৃষ্টির অংশ"
        },
        "p": [
          {
            "en": "At-Tabari closes his reading of the verse with the conclusion Ibrahim (AS) is drawing: fa-iyyahu fa'budu, so worship Him, la hadhihi t-tamathila llati hiya khalquh, not these statues, which are His creation and which neither harm nor benefit. The phrase which are His creation turns the argument round. The images do not stand outside the heavens and the earth as rivals to their Maker. They stand inside what He made, so the very verse that names the Creator has already counted them among His works.",
            "bn": "তাবারী আয়াতের ব্যাখ্যা শেষ করেন সেই সিদ্ধান্ত দিয়ে, যেটা ইবরাহীম (আঃ) টানছেন: ফা-ইয়্যাহু ফা'বুদূ, অতএব তাঁরই ইবাদত করো, লা হাযিহিত তামাসীলাল্লাতী হিয়া খালকুহ, এই মূর্তিগুলোর নয়, যেগুলো তাঁরই সৃষ্টি এবং যেগুলো কোনো ক্ষতিও করতে পারে না, উপকারও না। 'যেগুলো তাঁরই সৃষ্টি' কথাটা যুক্তিটাকে ঘুরিয়ে দেয়। মূর্তিগুলো আসমান-জমিনের বাইরে দাঁড়িয়ে তার স্রষ্টার প্রতিদ্বন্দ্বী হয়ে ওঠেনি। তিনি যা বানিয়েছেন তার ভেতরেই সেগুলোর জায়গা। তাই যে আয়াত স্রষ্টার নাম নেয়, সেই আয়াতই এগুলোকে তাঁর সৃষ্টির তালিকায় তুলে রেখেছে।"
          },
          {
            "en": "As-Sa'di draws out the same point in general terms. Allah alone, he writes, is the Creator of every creature, of the children of Adam, the angels, the jinn, the animals, the heavens and the earth, and the One who manages them in every way. So every created thing is mafturan mudabbaran mutasarrafan fih, originated, managed, disposed of by another, wa-dakhala fi dhalika jami'u ma 'ubida min duni llah: and into that falls everything worshipped besides Allah.",
            "bn": "সা'দী একই কথাকে সাধারণ নিয়মের রূপ দেন। তিনি লেখেন, প্রতিটি সৃষ্টির স্রষ্টা একমাত্র আল্লাহ: আদম সন্তান, ফেরেশতা, জিন, পশুপাখি, আসমান ও জমিন। আর সব ধরনের ব্যবস্থাপনায় এগুলোকে চালান তিনিই। তাই প্রতিটি সৃষ্টি মাফতূরান মুদাব্বারান মুতাসাররাফান ফীহ: অন্যের হাতে তৈরি, অন্যের পরিচালনায় চলে, অন্যের ইচ্ছায় তার ওপর হুকুম চলে। ওয়া দাখালা ফী যালিকা জামী'উ মা উবিদা মিন দূনিল্লাহ: আল্লাহ ছাড়া যার যার ইবাদত করা হয়েছে, সবাই এর ভেতরে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reason and Report Together",
          "bn": "বুদ্ধির দলিল, বর্ণনার দলিল"
        },
        "p": [
          {
            "en": "As-Sa'di sees two kinds of proof packed into this one sentence. Ibrahim (AS), he says, answered them with a reply that laid bare the folly of their position, and fa-jama'a lahum bayna d-dalili l-'aqli wa-d-dalili s-sam'i: he brought together for them the proof of reason and the proof of report. The verse's first half is the argument from reason; its second, I am one of the witnesses, is the argument from what a messenger conveys.",
            "bn": "সা'দী এই এক বাক্যের ভেতরে দুই ধরনের প্রমাণ দেখতে পান। তাঁর মতে ইবরাহীম (আঃ) এমন জবাব দিলেন, যাতে তাদের অবস্থানের বোকামিটা খুলে গেল। ফা-জামা'আ লাহুম বাইনাদ দালীলিল আকলি ওয়াদ দালীলিস সাম'ঈ: তিনি তাদের সামনে বুদ্ধির দলিল আর বর্ণনার দলিল দুটোই একসঙ্গে রাখলেন। আয়াতের প্রথম অংশ বুদ্ধির যুক্তি। দ্বিতীয় অংশ, আমি সাক্ষীদের একজন, সেই যুক্তি যা একজন রাসূল পৌঁছে দেন।"
          },
          {
            "en": "The argument from reason, as-Sa'di frames it, rests on something everyone knew, even the people Ibrahim (AS) was disputing with: that Allah alone created every creature and manages it. Then he asks: does it befit anyone with adna maskatin min 'aqlin wa-tamyiz, the least hold of reason and discernment, to worship a created thing that owns no benefit or harm, no death, life or raising up, and to leave the worship of the Creator, the Provider, the One who manages all?",
            "bn": "সা'দীর উপস্থাপনায় বুদ্ধির যুক্তি দাঁড়িয়ে আছে এমন এক কথার ওপর, যা সবাই জানত, এমনকি ইবরাহীম (আঃ) যাদের সঙ্গে তর্ক করছিলেন তারাও: প্রতিটি সৃষ্টিকে একমাত্র আল্লাহই সৃষ্টি করেছেন এবং তিনিই তা চালান। তারপর তিনি প্রশ্ন তোলেন: যার আদনা মাসকাতিন মিন আকলিন ওয়া তাময়ীয, সামান্যতম বুদ্ধি ও বিবেচনা আছে, তার পক্ষে কি মানায় এমন এক সৃষ্ট জিনিসের ইবাদত করা, যার হাতে উপকার নেই, ক্ষতি নেই, মৃত্যু নেই, জীবন নেই, পুনরুত্থানও নেই? আর স্রষ্টা, রিজিকদাতা, সব কিছুর ব্যবস্থাপকের ইবাদত ছেড়ে দেওয়া?"
          },
          {
            "en": "The argument from report, he continues, is what is transmitted from the messengers, for what they bring is ma'sum, protected: it does not err and does not tell anything but the truth. A messenger's own testimony is one form of it, and that, he says, is why Ibrahim (AS) added, and to that I am one of the witnesses. Then as-Sa'di asks: what testimony, after the testimony of Allah, stands higher than that of the messengers, above all the resolute among them, and above all the Friend of the Most Merciful?",
            "bn": "সা'দী আরও বলেন, বর্ণনার দলিল হলো রাসূলদের কাছ থেকে যা এসেছে, কারণ তাঁরা যা নিয়ে আসেন তা মা'সূম, সুরক্ষিত। তাতে ভুল হয় না, সত্য ছাড়া অন্য কোনো খবরও তাতে থাকে না। রাসূলের নিজের সাক্ষ্য এই দলিলেরই একটি রূপ। এ কারণেই, তাঁর মতে, ইবরাহীম (আঃ) যোগ করলেন: আর এ কথার ওপর আমি সাক্ষীদের একজন। তারপর সা'দী প্রশ্ন রাখেন: আল্লাহর সাক্ষ্যের পর রাসূলদের সাক্ষ্যের চেয়ে উঁচু আর কোন সাক্ষ্য হতে পারে? বিশেষ করে দৃঢ়প্রতিজ্ঞ রাসূলদের, আর তাঁদের মধ্যেও বিশেষ করে খলীলুর রহমানের?"
          }
        ]
      },
      {
        "h": {
          "en": "A Witness to What",
          "bn": "সাক্ষ্যটা কিসের"
        },
        "p": [
          {
            "en": "What exactly does Ibrahim (AS) bear witness to? The commentators do not all answer alike. Ibn Kathir reads it as the creed itself: wa-ana ashhadu annahu la ilaha ghayruhu wa-la rabba siwah, I bear witness that there is no god other than Him and no lord besides Him. Al-Baghawi gives two readings. First, that He is the God whom none but He deserves to be worshipped. Then, introduced with wa-qila, it is said: a witness that He is the Creator of the heavens and the earth.",
            "bn": "ইবরাহীম (আঃ) ঠিক কিসের সাক্ষ্য দিচ্ছেন? তাফসীরকারেরা এর উত্তর একভাবে দেননি। ইবন কাসীর একে পড়েন সরাসরি আকীদার ঘোষণা হিসেবে: ওয়া আনা আশহাদু আন্নাহু লা ইলাহা গাইরুহু ওয়া লা রাব্বা সিওয়াহ, আমি সাক্ষ্য দিই, তিনি ছাড়া কোনো ইলাহ নেই, তিনি ছাড়া কোনো রব নেই। বাগাভী দুটি ব্যাখ্যা দেন। প্রথমটি: তিনিই সেই ইলাহ, যিনি ছাড়া আর কেউ ইবাদতের হকদার নয়। তারপর 'ওয়া কীলা', বলা হয়েছে, এই শব্দে দ্বিতীয়টি আনেন: তিনি যে আসমান ও জমিনের স্রষ্টা, সেই কথার সাক্ষী।"
          },
          {
            "en": "Al-Qurtubi takes the line closest to the verse's wording: 'ala annahu rabbu s-samawati wa-l-ard, a witness that He is the Lord of the heavens and the earth. At-Tabari joins lordship to the right to worship. I bear witness, he has Ibrahim (AS) say, that your Lord is the Lord of the heavens and the earth who originated them, not the statues, and not anyone else besides Him. For him, witness to that lordship is already witness against every rival. Al-Jalalayn and Tanwir al-Miqbas, the commentary attributed to Ibn 'Abbas, keep it general: a witness to what I have said.",
            "bn": "কুরতুবী আয়াতের শব্দের সবচেয়ে কাছের অর্থটা নেন: আলা আন্নাহু রাব্বুস সামাওয়াতি ওয়াল আরদ, তিনি যে আসমান ও জমিনের রব, তার সাক্ষী। তাবারী রুবূবিয়াতের সঙ্গে ইবাদতের হককে জুড়ে দেন। তাঁর ব্যাখ্যায় ইবরাহীম (আঃ) বলছেন, আমি সাক্ষ্য দিই যে তোমাদের রবই আসমান ও জমিনের রব, যিনি এগুলোর সূচনা করেছেন। মূর্তিগুলো নয়, তিনি ছাড়া আর কেউও নয়। তাবারীর কাছে এই রুবূবিয়াতের সাক্ষ্য দেওয়া মানেই প্রত্যেক প্রতিদ্বন্দ্বীর বিরুদ্ধে সাক্ষ্য দেওয়া। জালালাইন আর ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাস কথাটাকে সাধারণ রাখে: আমি যা বলেছি, তার সাক্ষী।"
          },
          {
            "en": "Al-Qurtubi then gives the word shahid a second edge. Al-shahidu yubayyinu l-hukm, he writes: a witness makes the ruling clear, and from this sense comes shahida llah, Allah bears witness (3:18), meaning Allah has made it plain. So the verse means, in his words, wa-ana ubayyinu bi-d-dalili ma aqul: and I make clear, by proof, what I am saying. Ibn Kathir's reading stresses the declaration and al-Qurtubi's the demonstration, and the texts read here do not weigh one against the other.",
            "bn": "কুরতুবী এরপর শাহিদ শব্দের আরেকটা দিক দেখান। আশ শাহিদু ইউবাইয়্যিনুল হুকম, তিনি লেখেন: সাক্ষী রায়টা স্পষ্ট করে দেয়। এই অর্থ থেকেই এসেছে 'শাহিদাল্লাহ', আল্লাহ সাক্ষ্য দেন (৩:১৮), অর্থাৎ আল্লাহ বিষয়টা পরিষ্কার করে দিয়েছেন। তাই তাঁর ভাষায় আয়াতের মানে: ওয়া আনা উবাইয়্যিনু বিদ দালীলি মা আকূল, আমি যা বলছি তা দলিল দিয়ে স্পষ্ট করে দিই। ইবন কাসীরের জোর ঘোষণায়, কুরতুবীর জোর প্রমাণে। এখানে পড়া তাফসীরগুলো একটিকে অন্যটির ওপর প্রাধান্য দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Before the Deed",
          "bn": "কাজের আগে কথা"
        },
        "p": [
          {
            "en": "The verse that follows changes register. Wa-ta-llahi la-akidanna asnamakum, and by Allah, I will surely plan against your idols once you have turned and gone away (21:57). Maududi reads the link between the two as a sequence of proofs: if you do not understand this by argument, he has Ibrahim (AS) mean, I will present a practical proof that these idols are helpless and have no powers. The reasoned word about the Lord of the heavens and the earth comes first, and the rest of the passage stands on it.",
            "bn": "পরের আয়াতে কথার সুর বদলে যায়। ওয়া তাল্লাহি লা আকীদান্না আসনামাকুম, আল্লাহর কসম, তোমরা পিঠ ফিরিয়ে চলে গেলে আমি অবশ্যই তোমাদের মূর্তিগুলোর বিরুদ্ধে একটা কৌশল নেব (২১:৫৭)। মওদূদী দুই আয়াতের সম্পর্কটাকে দেখেন প্রমাণের ধারাবাহিকতা হিসেবে। তাঁর ব্যাখ্যায় ইবরাহীম (আঃ)-এর কথার মানে: যুক্তি দিয়ে যদি না বোঝো, তবে হাতে-কলমে দেখিয়ে দেব যে এই মূর্তিগুলো অসহায়, এদের কোনো ক্ষমতা নেই। আসমান ও জমিনের রব সম্পর্কে যুক্তিপূর্ণ কথাটা আসে আগে, আর এই অংশের বাকি সবকিছু দাঁড়িয়ে আছে তারই ওপর।"
          },
          {
            "en": "None of the commentaries read for this verse attaches a hadith or an occasion of revelation to it; they explain it from its own words and its place in the dialogue. Read in that place, the reply answers both halves of the question put to him. They asked whether he had come bi-l-haqq, with the truth, or as a jester. He stated the truth itself, about who made the heavens and the earth, and left them to judge whether a jester talks like that.",
            "bn": "এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস বা শানে নুযূল যুক্ত করেনি। আয়াতের নিজের শব্দ আর সংলাপের ভেতরে তার জায়গা থেকেই তাঁরা এর ব্যাখ্যা দেন। সেই জায়গায় রেখে পড়লে দেখা যায়, জবাবটা তাঁর সামনে রাখা প্রশ্নের দুই দিকেরই উত্তর দেয়। তারা জানতে চেয়েছিল, তিনি বিল হাক্ক, সত্য নিয়ে এসেছেন, নাকি তামাশা করতে। আসমান ও জমিন কে বানিয়েছেন, সেই সত্যটাই সরাসরি বলে দিয়েছেন। তামাশাকারী কি এভাবে কথা বলে, সে বিচার তাদের হাতেই ছেড়ে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Bearing Witness Today",
          "bn": "আজকের দিনে সাক্ষ্য"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports a debate between a prophet and his own people, an idol-worshipping community of the past, in a story the Qur'an tells. It describes what it describes, and it licenses nothing against any living person or community: no contempt, no insult and no harm. What Ibrahim (AS) offers in this verse is speech and proof alone. He names the Lord, gives his reason and stands behind it as a witness. What he does next belongs to a prophet's mission and is not a pattern for anyone to copy.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কুরআনের বলা এক কাহিনির ভেতরে একজন নবী আর তাঁর নিজের জাতির, অতীতের এক মূর্তিপূজারী সমাজের, বিতর্কের বর্ণনা দেয়। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না: তাচ্ছিল্যের না, অপমানের না, ক্ষতির না। এ আয়াতে ইবরাহীম (আঃ) যা দিচ্ছেন তা কেবল কথা আর দলিল। তিনি রবের পরিচয় দেন, যুক্তি দেন, আর সাক্ষী হয়ে সে কথার পেছনে দাঁড়ান। এর পরে তিনি যা করেন, তা একজন নবীর দায়িত্বের অংশ, অন্য কারও অনুকরণের নমুনা নয়।"
          },
          {
            "en": "Turned toward the reader, the verse becomes a model for answering mockery. When faith is treated as something no serious person could hold, the instinct is to defend oneself, one's feelings and one's sincerity. Ibrahim (AS) spends no words on himself. He says something true about God and lets it carry its own weight. And he says your Lord, not my Lord: he speaks to the people laughing at him as people who already belong to the same Lord. That leaves no room for contempt.",
            "bn": "পাঠকের দিকে ফেরালে আয়াতটি ঠাট্টার জবাব দেওয়ার একটা নমুনা হয়ে ওঠে। ঈমানকে যখন এমন জিনিস ভাবা হয় যা কোনো বুদ্ধিমান মানুষ ধরে রাখতে পারে না, তখন মন চায় নিজেকে বাঁচাতে, নিজের অনুভূতি আর আন্তরিকতার পক্ষে কথা বলতে। ইবরাহীম (আঃ) নিজের জন্য একটি শব্দও খরচ করেননি। আল্লাহ সম্পর্কে একটা সত্য কথা বলেছেন, আর সেই কথাকেই নিজের ভার বইতে দিয়েছেন। তিনি বলেছেন তোমাদের রব, আমার রব নয়। যারা তাঁকে নিয়ে হাসছে, তাদের সঙ্গে তিনি কথা বলছেন এমন মানুষ হিসেবে, যারা আগে থেকেই একই রবের বান্দা। এতে তাচ্ছিল্যের কোনো জায়গা থাকে না।"
          },
          {
            "en": "The two readings of the witness also reach the reader. Ibn Kathir's witness declares there is no god but Him; al-Qurtubi's makes clear by proof what he says. A believer is asked for both: to state the creed without embarrassment, and to be able to give a reason a doubter can weigh. No one else stands where Ibrahim (AS) stood, but everyone who says the same words joins those who bear witness to it, and how they live will show whether they mean it.",
            "bn": "সাক্ষীর দুই ব্যাখ্যাও পাঠকের কাছে এসে পৌঁছায়। ইবন কাসীরের সাক্ষী ঘোষণা করে, তিনি ছাড়া কোনো ইলাহ নেই। কুরতুবীর সাক্ষী যা বলে, তা দলিল দিয়ে স্পষ্ট করে। মুমিনের কাছে দুটোই চাওয়া হয়: সংকোচ ছাড়া আকীদার কথা বলা, আর এমন যুক্তি দিতে পারা যা একজন সংশয়ী মানুষ যাচাই করে দেখতে পারে। ইবরাহীম (আঃ) যেখানে দাঁড়িয়েছিলেন, সেখানে আর কেউ দাঁড়ায় না। তবু যে-ই একই কথা বলে, সে এর সাক্ষীদের কাতারে শামিল হয়। আর সে কথাটা সত্যিই মানে কি না, তা বলে দেবে তার জীবনযাপন।"
          }
        ]
      }
    ]
  },
  "21:59": {
    "sections": [
      {
        "h": {
          "en": "Home From the Festival",
          "bn": "উৎসব শেষে ফিরে"
        },
        "p": [
          {
            "en": "Two verses earlier Ibrahim (AS) had sworn by Allah that he would plot against their idols once they had turned their backs and gone (21:57). Then he broke them into fragments, all but the largest of them, that they might return to it (21:58). Now the people come home. Al-Qurtubi sets the scene in a line: when they returned from their festival and saw what had been done to their gods. The Muyassar adds that they found their idols smashed and humiliated, and asked one another who had done it.",
            "bn": "দুই আয়াত আগে ইবরাহীম (আঃ) আল্লাহর কসম খেয়ে বলেছিলেন, তারা পিঠ ফিরিয়ে চলে গেলেই তিনি তাদের মূর্তিগুলোর বিরুদ্ধে একটা কৌশল নেবেন (২১:৫৭)। তারপর তিনি সেগুলো ভেঙে টুকরো টুকরো করলেন, শুধু সবচেয়ে বড়টা রেখে দিলেন, যাতে তারা ওটার দিকেই ফেরে (২১:৫৮)। এবার লোকেরা ঘরে ফিরছে। কুরতুবী এক বাক্যে দৃশ্যটা আঁকেন: উৎসব থেকে ফিরে তারা দেখল, তাদের উপাস্যদের কী দশা করা হয়েছে। মুয়াসসার যোগ করে, তারা দেখল মূর্তিগুলো চুরমার, অপমানিত হয়ে পড়ে আছে। তখন তারা একে অন্যকে জিজ্ঞেস করল, এ কাজ কে করেছে।"
          },
          {
            "en": "At-Tabari paints the same moment with one detail of his own: they saw their gods hewn to pieces, except the one to which Ibrahim had tied the axe. Ibn Kathir names what they were looking at: the humiliation and abasement that al-Khalil had dealt their idols. Their reply runs to eight Arabic words: qalu man fa'ala hadha bi-alihatina, innahu la-mina z-zalimin. They said, who has done this to our gods? Surely he is one of the wrongdoers. The sentence has two halves, a question and a verdict, and both deserve a closer look.",
            "bn": "তাবারী একই মুহূর্ত আঁকেন, সঙ্গে নিজের একটা খুঁটিনাটি জুড়ে: তারা দেখল তাদের উপাস্যরা কেটে টুকরো করা, শুধু সেইটি বাদে, যার গায়ে ইবরাহীম কুড়ালটা বেঁধে রেখেছিলেন। ইবন কাসীর বলেন তারা কী দেখছিল: খলীল তাদের মূর্তিগুলোর যে অপমান আর লাঞ্ছনা ঘটিয়েছিলেন, সেটাই। তাদের জবাব আরবিতে মাত্র আটটি শব্দের: কালূ মান ফাআলা হাযা বিআলিহাতিনা, ইন্নাহু লামিনায যালিমীন। তারা বলল, আমাদের উপাস্যদের সাথে এ কাজ কে করল? সে নিশ্চয়ই যালিমদের একজন। বাক্যের দুটি ভাগ, একটা প্রশ্ন আর একটা রায়। দুটোই একটু কাছ থেকে দেখার মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking and Convicting at Once",
          "bn": "প্রশ্নের সঙ্গেই রায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads the first half as a real question, asked 'ala jihat al-bahth wa-l-inkar: by way of searching and of outrage. They sought the culprit and denounced the deed. He then records a second view, introduced with it is said: that man here is not a question at all but the subject of a statement, whose predicate is la-mina z-zalimin. On that reading the sentence means simply that whoever did this is a wrongdoer.",
            "bn": "কুরতুবী প্রথম ভাগটাকে সত্যিকারের প্রশ্ন হিসেবেই পড়েন, যা তারা করেছিল খোঁজ আর ক্ষোভ দুই মিলিয়ে। তারা অপরাধীকে খুঁজছিল, আর কাজটাকে ধিক্কারও দিচ্ছিল। এরপর তিনি 'বলা হয়' বলে আরেকটা মত আনেন। সে মতে এখানে মান শব্দটা প্রশ্নবোধক নয়। এটা একটা বাক্যের উদ্দেশ্য, আর লামিনায যালিমীন তার বিধেয়। এভাবে পড়লে বাক্যের অর্থ দাঁড়ায় সোজা একটা ঘোষণা: যে এ কাজ করেছে, সে যালিম।"
          },
          {
            "en": "Al-Qurtubi judges the first reading the sounder, and his reason sits in the next verse. We heard a young man mention them, some answered, a youth called Ibrahim (21:60), and that, he says, is the reply to who did this. A question that receives an answer was a question. Yet on either reading the verdict arrives before the evidence. In the same breath that asks who the doer was, they have settled what he is. They do not yet know his name, but they already know he is a wrongdoer.",
            "bn": "কুরতুবীর বিচারে প্রথম পাঠটাই বেশি সঠিক, আর তার কারণ পরের আয়াতে। কেউ কেউ বলল, আমরা এক যুবককে এদের কথা বলতে শুনেছি, তাকে ইবরাহীম বলা হয় (২১:৬০)। কুরতুবী বলেন, এটাই 'কে করল' প্রশ্নের জবাব। যে কথার জবাব আসে, সেটা প্রশ্নই ছিল। তবে যেভাবেই পড়া হোক, প্রমাণের আগেই রায় এসে গেছে। যে নিঃশ্বাসে তারা জানতে চাইছে কাজটা কে করল, সেই নিঃশ্বাসেই ঠিক করে ফেলেছে লোকটা কেমন। তার নাম তখনো তারা জানে না, অথচ জানে সে যালিম।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrong by Whose Measure",
          "bn": "কার মাপে অন্যায়"
        },
        "p": [
          {
            "en": "What did they mean by a wrongdoer? The commentators give their words a plain sense. At-Tabari glosses la-mina z-zalimin as one of those who did to the idols what he had no right to do. Al-Baghawi offers a single word for it: one of the criminals, al-mujrimin. Ibn Kathir ties the charge to the deed alone, fi sani'ihi hadha, in this act of his. None of them makes the accusation larger than it was: it is a judgement on what was done to stone, spoken by those who worshipped the stone.",
            "bn": "যালিম বলতে তারা কী বোঝাল? তাফসীরকারেরা তাদের কথার একটা সাদামাটা অর্থ দেন। তাবারী লামিনায যালিমীনের ব্যাখ্যা দেন এভাবে: যে মূর্তিগুলোর সাথে এমন কাজ করেছে, যা করার অধিকার তার ছিল না। বাগাভী এক শব্দে বলেন: অপরাধীদের একজন। ইবন কাসীর অভিযোগটাকে শুধু ঘটনার সঙ্গেই বাঁধেন, তার এই কাজের বেলায়। তাঁদের কেউই অভিযোগকে যতটা ছিল তার চেয়ে বড় করেন না। এ রায় পাথরের সঙ্গে যা ঘটেছে তা নিয়ে, আর রায় দিচ্ছে সেই পাথরের পূজারীরা।"
          },
          {
            "en": "The Muyassar spells out the logic from inside their own world. He is a wrongdoer, it has them saying, in his daring against the gods that deserve veneration and reverence. The words deserving of veneration are theirs, reported, not the Muyassar's judgement. In their eyes the idols had rights, and to break them was to trespass on those rights. The charge makes sense only inside that frame, and the whole passage sets out to break the frame.",
            "bn": "মুয়াসসার তাদের নিজেদের জগতের ভেতর থেকে যুক্তিটা খুলে দেখায়। তাদের মুখে সে কথাটা এভাবে রাখে: সে যালিম, কারণ সম্মান আর ভক্তি পাওয়ার যোগ্য দেবতাদের বিরুদ্ধে সে দুঃসাহস দেখিয়েছে। 'সম্মানের যোগ্য' কথাটা তাদের, মুয়াসসার শুধু তা তুলে ধরছে। এটা তার নিজের রায় নয়। তাদের চোখে মূর্তিগুলোর হক ছিল, আর সেগুলো ভাঙা মানে সেই হকে হাত দেওয়া। অভিযোগটা অর্থ পায় শুধু এই কাঠামোর ভেতরে, আর গোটা কাহিনিটা ঠিক এই কাঠামোটাই ভাঙতে চায়।"
          },
          {
            "en": "There is an irony in the word they chose. The Qur'an uses the same root for the very thing they were doing. Luqman tells his son, do not associate anything with Allah: inna sh-shirka la-zulmun 'azim, association is a tremendous wrong (31:13). Ibrahim's people reached for zulm to describe the breaking of idols, while the Qur'an reserves its gravest zulm for the worship of them. The accusation was right that a great wrong had been done in that temple. It was wrong only about who had done it.",
            "bn": "যে শব্দটা তারা বেছে নিল, তার মধ্যেই একটা পরিহাস আছে। তারা নিজেরা যা করছিল, কুরআন ঠিক সেটার জন্যই এই ধাতু ব্যবহার করে। লুকমান ছেলেকে বলেন, আল্লাহর সঙ্গে শরিক কোরো না: ইন্নাশ শিরকা লাযুলমুন আযীম, নিশ্চয়ই শিরক বিরাট জুলুম (৩১:১৩)। ইবরাহীমের (আঃ) কওম মূর্তি ভাঙাকে বলল জুলুম। অথচ কুরআন সবচেয়ে বড় জুলুম বলে রেখেছে মূর্তির পূজাকেই। ওই মন্দিরে একটা বড় অন্যায় যে হয়েছিল, অভিযোগের এই অংশটা ঠিক। ভুল শুধু একটা জায়গায়: অন্যায়টা করেছিল কে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Charge Comes Home",
          "bn": "অভিযোগ ফিরল নিজেদের দিকে"
        },
        "p": [
          {
            "en": "As-Sa'di says it outright. They threw the charge of zulm at Ibrahim, he writes, when they themselves were more deserving of it: fa-ramaw Ibrahima bi-z-zulmi alladhi hum awla bihi. He had broken the idols, and they did not realise that breaking them was among the finest of his merits, min afdal manaqibihi, and an expression of his justice and his tawhid. What they called wrongdoing was, in as-Sa'di's reading, an act of justice.",
            "bn": "সা'দী কথাটা সরাসরিই বলেন। তাঁর ভাষায়, তারা ইবরাহীমের (আঃ) গায়ে জুলুমের অপবাদ ছুড়ে দিল, অথচ সে অপবাদের বেশি যোগ্য তারা নিজেরাই। তিনি মূর্তিগুলো ভেঙেছিলেন। তারা বুঝল না যে এই ভাঙাটাই ছিল তাঁর শ্রেষ্ঠ গুণগুলোর একটি, তাঁর ন্যায়পরায়ণতা আর তাওহীদের প্রকাশ। সা'দীর পাঠে, যাকে তারা জুলুম বলল, তা আসলে ছিল ন্যায়ের কাজ।"
          },
          {
            "en": "Then as-Sa'di names the true wrongdoer: whoever took these things as gods, wa-qad ra'a ma yuf'alu biha, when he had seen with his own eyes what could be done to them. The worshippers were standing over the proof. Their gods had been knocked down and could not get up, had been struck and could not strike back. Whoever looks at that and still bows to it has wronged himself, and wronged Him to whom all worship is owed.",
            "bn": "এরপর সা'দী আসল যালিমের পরিচয় দেন। আসল যালিম সে, যে এগুলোকে উপাস্য বানিয়ে নিয়েছে, অথচ নিজের চোখেই দেখেছে এগুলোর সাথে কী করা যায়। পূজারীরা দাঁড়িয়ে ছিল প্রমাণের ঠিক উপরে। তাদের দেবতাদের ধাক্কা দিয়ে ফেলে দেওয়া হয়েছে, তারা উঠতে পারেনি। আঘাত করা হয়েছে, পাল্টা আঘাত করতে পারেনি। এসব দেখার পরও যে তার সামনে মাথা নোয়ায়, সে জুলুম করে নিজের উপর। জুলুম করে তাঁর উপরও, ইবাদত যাঁর হক।"
          },
          {
            "en": "The Qur'an's own sequence bears this out within five verses. A moment comes when fa-raja'u ila anfusihim, they returned to themselves, and said, innakum antumu z-zalimun: it is you who are the wrongdoers (21:64). The same word now points back at the people who used it. The insight did not hold, for the very next verse has them turned on their heads again (21:65). But for one moment the accusation had found its proper address.",
            "bn": "পাঁচ আয়াতের মধ্যেই কুরআনের নিজের বর্ণনাক্রম এ কথার সাক্ষ্য দেয়। একটা মুহূর্ত আসে। তারা নিজেদের দিকে ফিরে তাকায় আর বলে, ইন্নাকুম আনতুমুয যালিমূন: যালিম তো তোমরা নিজেরাই (২১:৬৪)। যে শব্দ তারা ব্যবহার করেছিল, এবার সেটা তাদের দিকেই ঘুরে এল। বোধটা টেকেনি, পরের আয়াতেই তাদের মাথা আবার উল্টে যায় (২১:৬৫)। তবু এক মুহূর্তের জন্য অভিযোগটা তার সঠিক ঠিকানায় পৌঁছেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Gods Who Saw Nothing",
          "bn": "যে দেবতারা কিছুই দেখেনি"
        },
        "p": [
          {
            "en": "Ibn Kathir draws the lesson from the wreckage itself. What had been done to the idols, he says, was a humiliation and abasement that pointed to their lack of divinity, al-dall 'ala 'adam ilahiyyatiha, and to the feeble minds of those who worshipped them. Ibrahim (AS) had not yet said a word to the crowd. The broken pieces on the floor were already making his argument. A god that can be shattered has answered, without speaking, the question of whether it is a god.",
            "bn": "ইবন কাসীর ধ্বংসস্তূপ থেকেই শিক্ষাটা বের করে আনেন। তিনি বলেন, মূর্তিগুলোর সাথে যা করা হয়েছিল, সেই অপমান আর লাঞ্ছনাই প্রমাণ করছিল যে এগুলো উপাস্য নয়। প্রমাণ করছিল তাদের পূজারীদের বুদ্ধির দৈন্যও। ইবরাহীম (আঃ) তখনো জনতার সামনে একটা কথাও বলেননি। মেঝেতে ছড়িয়ে থাকা টুকরোগুলোই তাঁর হয়ে যুক্তি দিচ্ছিল। যে উপাস্যকে ভেঙে ফেলা যায়, সে মুখ না খুলেই জবাব দিয়ে দিয়েছে, সে আসলে উপাস্য কি না।"
          },
          {
            "en": "Notice, too, whom they ask. The Muyassar has them asking each other, and the question itself gives them away: who has done this to our gods? The gods were in the room when it happened, and they cannot say. The worshippers must turn to each other for a witness because the objects of their worship saw nothing and know nothing. Ibrahim (AS) will later say it aloud, ask them if they can speak (21:63); here the people have already conceded it in the way they frame their question.",
            "bn": "আরেকটা জিনিস খেয়াল করার মতো: তারা প্রশ্নটা করছে কাকে। মুয়াসসারের বর্ণনায় তারা একে অন্যকে জিজ্ঞেস করছে, আর প্রশ্নটাই তাদের ধরিয়ে দেয়: আমাদের উপাস্যদের সাথে এ কাজ কে করল? ঘটনার সময় দেবতারা তো ঘরেই ছিল, অথচ তারা কিছু বলতে পারে না। সাক্ষীর জন্য পূজারীদের তাই একে অন্যের দিকে তাকাতে হয়, কারণ তাদের উপাস্যরা কিছু দেখেনি, কিছু জানেও না। পরে ইবরাহীম (আঃ) এ কথাটা মুখেই বলবেন, যদি কথা বলতে পারে তবে ওদেরই জিজ্ঞেস করো (২১:৬৩)। কিন্তু এই আয়াতেই প্রশ্ন সাজানোর ধরনে লোকেরা কথাটা মেনে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Idol Left Whole",
          "bn": "অক্ষত রাখা বড় মূর্তি"
        },
        "p": [
          {
            "en": "The scene they walked into had one figure still standing: illa kabiran lahum, except a large one of theirs (21:58). Ma'arif al-Qur'an allows that it was larger either in size or in the esteem of its worshippers. It then gives three explanations of la'allahum ilayhi yarji'un. The pronoun may refer to Ibrahim (AS), who wanted them to come and ask him, so that he could show them that what they worshipped could not look after itself. Or the hope was that the sight of the fragments would bring them back towards his religion.",
            "bn": "যে দৃশ্যে তারা ঢুকল, সেখানে একটা মূর্তিই দাঁড়িয়ে ছিল: ইল্লা কাবীরাল লাহুম, শুধু তাদের বড়টা ছাড়া (২১:৫৮)। মাআরিফুল কুরআনের মতে সেটা হয় আকারে বড় ছিল, নয়তো পূজারীদের চোখে মর্যাদায় বড়। এরপর লাআল্লাহুম ইলাইহি ইয়ারজিঊন কথাটার তিনটি ব্যাখ্যা দেওয়া হয়েছে। সর্বনামটা ইবরাহীমের (আঃ) দিকে ফিরতে পারে। তিনি চাইছিলেন তারা তাঁর কাছে এসে জিজ্ঞেস করুক, যাতে তিনি দেখাতে পারেন, যার পূজা তারা করে, সে নিজের দেখভালও করতে পারে না। অথবা আশা ছিল, টুকরোগুলো দেখে তারা হয়তো তাঁর দ্বীনের দিকে ফিরে আসবে।"
          },
          {
            "en": "The third explanation Ma'arif credits to al-Kalbi: the pronoun points to the big idol. Seeing it intact with a hammer resting on its shoulder, they might turn to it for an account of what happened, get no answer, and see its helplessness for themselves. The tool appears in other commentators too, in different places. At-Tabari, as quoted above, says plainly that Ibrahim tied the axe to it. Ibn Kathir's abridged tafsir, under it was said, has him put a hammer in its hands, so they would think it had grown jealous and broken the smaller ones.",
            "bn": "তৃতীয় ব্যাখ্যাটা মাআরিফুল কুরআন কালবীর নামে দেয়: সর্বনামটা বড় মূর্তিটার দিকেই ফেরে। তারা সেটাকে অক্ষত দেখবে, কাঁধে একটা হাতুড়ি রাখা। তখন ঘটনার ব্যাখ্যা জানতে হয়তো সেটার দিকেই ফিরবে, কোনো জবাব পাবে না, আর নিজেরাই দেখবে সেটা কতটা অসহায়। হাতিয়ারটার কথা অন্য তাফসীরেও আছে, তবে ভিন্ন ভিন্ন জায়গায়। আগে যেমন বলা হলো, তাবারী সোজাসুজি বলেন, ইবরাহীম কুড়ালটা সেটার গায়ে বেঁধে দিয়েছিলেন। ইবন কাসীরের সংক্ষিপ্ত তাফসীর 'বলা হয়' কথাটা জুড়ে আনে যে তিনি হাতুড়িটা সেটার হাতে দিয়েছিলেন। উদ্দেশ্য ছিল, লোকে ভাববে সেটা ঈর্ষায় জ্বলে ছোটগুলোকে ভেঙেছে।"
          },
          {
            "en": "So the detail is reported in three different forms: tied to the idol in at-Tabari, placed in its hands in Ibn Kathir's abridgement, resting on its shoulder in al-Kalbi as Ma'arif relays him. At-Tabari gives it without qualification; the abridged Ibn Kathir marks it as something said. The verse itself names no tool. Al-Kalbi's reading states the purpose most plainly: the idol left whole was there to be asked, and to be seen failing to answer.",
            "bn": "অর্থাৎ খুঁটিনাটিটা এসেছে তিনটি ভিন্ন রূপে। তাবারীর বর্ণনায় মূর্তির গায়ে বাঁধা, ইবন কাসীরের সংক্ষিপ্ত তাফসীরে তার হাতে রাখা, আর মাআরিফুল কুরআনে উদ্ধৃত কালবীর বর্ণনায় তার কাঁধে রাখা। তাবারী কোনো শর্ত ছাড়াই বলেন। সংক্ষিপ্ত ইবন কাসীর এটাকে 'বলা হয়' বলে চিহ্নিত করে। আয়াত নিজে কোনো হাতিয়ারের নাম নেয় না। উদ্দেশ্যটা সবচেয়ে পরিষ্কার করে বলে কালবীর পাঠ: অক্ষত মূর্তিটা রাখা হয়েছিল জিজ্ঞাসার জন্য, আর জবাব দিতে না পারার দৃশ্যটা দেখানোর জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prophet's Act, Not Ours",
          "bn": "নবীর কাজ, আমাদের নয়"
        },
        "p": [
          {
            "en": "None of the eight tafsirs read for this verse attaches a hadith to it. What 21:59 records is the people's own speech, and the commentators explain it from its language and its scene. The narration most often linked to this passage, which the abridged Ibn Kathir cites from the two Sahihs about Ibrahim's three statements and which al-Bukhari records as 3358, comes in his tafsir at Ibrahim's reply in 21:63, and it belongs to that verse rather than to this.",
            "bn": "এ আয়াতের জন্য পড়া আটটি তাফসীরের কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। ২১:৫৯ আয়াতে আছে লোকদের নিজেদের মুখের কথা, আর তাফসীরকারেরা তা ব্যাখ্যা করেছেন ভাষা আর দৃশ্য থেকে। এই অংশের সঙ্গে সবচেয়ে বেশি যে বর্ণনাটা জোড়া হয়, সংক্ষিপ্ত ইবন কাসীর তা দুই সহীহ গ্রন্থ থেকে উদ্ধৃত করে। তাতে ইবরাহীমের (আঃ) তিনটি কথার উল্লেখ আছে, আর বুখারীতে এর নম্বর ৩৩৫৮। ইবন কাসীর এটা এনেছেন ২১:৬৩ আয়াতে ইবরাহীমের জবাবের আলোচনায়। হাদীসটির জায়গা সেই আয়াতে, এখানে নয়।"
          },
          {
            "en": "This needs saying plainly. The verse reports the words of a past people, Ibrahim's own community, in a story the Qur'an tells. It licenses nothing against any living person or community, and it endorses no destruction of anyone's property, images or places of worship today. What Ibrahim (AS) did was a prophet's act, done by his station, among his own people, to call them to their Lord; he made no secret of his intent beforehand (21:57), and he answered for it before the whole gathering. That station belongs to no one who reads the story now.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কুরআনের বলা এক কাহিনিতে অতীতের এক জাতির, ইবরাহীমের (আঃ) নিজের কওমের মুখের কথা তুলে ধরে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ কারও সম্পদ, মূর্তি বা উপাসনালয় ধ্বংস করাকেও এ আয়াত সমর্থন করে না। ইবরাহীম (আঃ) যা করেছিলেন, তা ছিল একজন নবীর কাজ, তাঁর নবুওয়াতের মর্যাদা থেকে, নিজের কওমের মাঝে, তাদের রবের দিকে ডাকার জন্য। নিজের সংকল্প তিনি আগে থেকে গোপন রাখেননি (২১:৫৭), আর পরে গোটা জনতার সামনে তার জবাবও দিয়েছিলেন। কাহিনিটা আজ যে পড়ে, সেই মর্যাদা তার নয়।"
          },
          {
            "en": "The Qur'an's own instruction to believers points the same way. Do not revile those whom they call upon besides Allah, it says, lest they revile Allah in enmity, without knowledge (6:108). The story around 21:59 teaches the powerlessness of false gods; it does not hand anyone a method for treating other people's sacred things. Its target is the heart that worships what cannot help it, and the reader is meant to find that heart first in himself, not in a neighbour across the street.",
            "bn": "মুমিনদের প্রতি কুরআনের নিজের নির্দেশও একই দিকে ইশারা করে। কুরআন বলে, আল্লাহকে ছেড়ে তারা যাদের ডাকে, তাদের গালি দিয়ো না, তাহলে তারাও শত্রুতাবশে না জেনে আল্লাহকে গালি দেবে (৬:১০৮)। ২১:৫৯ আয়াত ঘিরে যে কাহিনি, তা মিথ্যা উপাস্যের অক্ষমতা শেখায়। অন্যের পবিত্র জিনিসের সঙ্গে কেমন আচরণ করতে হবে, তার কোনো পদ্ধতি এটা কারও হাতে তুলে দেয় না। এর লক্ষ্য সেই অন্তর, যে এমন কিছুর ইবাদত করে যা তার কোনো কাজে আসে না। আর পাঠককে সেই অন্তর খুঁজতে হবে আগে নিজের ভেতরে, রাস্তার ওপারের প্রতিবেশীর মধ্যে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Blaming the One Who Shows",
          "bn": "যে দেখায়, দোষ তারই"
        },
        "p": [
          {
            "en": "The pattern in this verse outlives the temple. When something a person has trusted is exposed as empty, the anger rarely lands on the thing that failed. It lands on whoever made the failure visible. Ibrahim's people could not be angry with their gods for being breakable, since that would mean admitting what the fragments already said. So the anger went to the man, and the word wrongdoer went with it. The question who did this is easier to ask than the question what was it worth.",
            "bn": "এ আয়াতের ধাঁচটা ওই মন্দিরের চেয়ে অনেক বেশি দিন টিকে আছে। মানুষ যার উপর ভরসা করেছিল, তা ফাঁপা বলে ধরা পড়লে রাগটা খুব কমই গিয়ে পড়ে ব্যর্থ জিনিসটার উপর। রাগ গিয়ে পড়ে তার উপর, যে ব্যর্থতাটা চোখের সামনে এনে দিল। ইবরাহীমের (আঃ) কওম ভঙ্গুর হওয়ার জন্য তাদের দেবতাদের উপর রাগ করতে পারেনি। তা করলে মেনে নিতে হতো, টুকরোগুলো যা আগেই বলে দিয়েছে। তাই রাগটা গেল মানুষটার দিকে, সঙ্গে গেল যালিম শব্দটাও। 'কে করল' জিজ্ঞেস করা সহজ। 'এর দাম কী ছিল' জিজ্ঞেস করা কঠিন।"
          },
          {
            "en": "Few readers keep idols of stone, but most keep something they would defend in the same tone: a habit inherited from their elders, a standing among people, an opinion they have built a life around. When a fact or a friend knocks one of these over, the first words that rise are often theirs: who has done this, and how dare he? The verse asks for a pause before the verdict, long enough to ask whether the thing on the floor could ever have helped.",
            "bn": "পাথরের মূর্তি খুব কম পাঠকই রাখেন। কিন্তু প্রায় সবারই এমন কিছু আছে, যাকে তারা ঠিক ওই সুরেই আগলে রাখেন: মুরব্বিদের কাছ থেকে পাওয়া কোনো অভ্যাস, মানুষের মাঝে নিজের অবস্থান, কিংবা এমন কোনো মত, যাকে ঘিরে গোটা জীবন সাজানো। কোনো সত্য বা কোনো বন্ধু যখন এর একটাকে ধাক্কা দিয়ে ফেলে দেয়, মুখে প্রথম যে কথা আসে, প্রায়ই তা ওদেরই কথা: এ কাজ কে করল, তার এত সাহস? আয়াতটি রায় দেওয়ার আগে একটু থামতে বলে। এতটুকু থামা, যাতে প্রশ্ন করা যায়, মেঝেতে পড়ে থাকা জিনিসটা কি কখনো কোনো কাজে আসতে পারত?"
          },
          {
            "en": "The passage that opens with their accusation turns, five verses on, to a moment of honesty: you are the wrongdoers (21:64). Zulm, in this story, is measured by the truth and not by what the speakers loved. The reader who learns to name the wrong rightly, even when it falls on himself, has taken the step that Ibrahim's people took for a moment and then let go.",
            "bn": "যে কাহিনি তাদের অভিযোগ দিয়ে শুরু, পাঁচ আয়াত পরে তা পৌঁছায় সততার এক মুহূর্তে: যালিম তো তোমরাই (২১:৬৪)। এ কাহিনিতে জুলুম মাপা হয় সত্য দিয়ে, বক্তারা কী ভালোবাসত তা দিয়ে নয়। যে পাঠক অন্যায়কে ঠিক নামে ডাকতে শেখেন, দোষটা নিজের ঘাড়ে পড়লেও, তিনি সেই পা-টা ফেলেছেন। ইবরাহীমের (আঃ) কওম এক মুহূর্তের জন্য সে পা ফেলেছিল, তারপর ছেড়ে দিয়েছিল।"
          }
        ]
      }
    ]
  },
  "21:61": {
    "sections": [
      {
        "h": {
          "en": "Bring Him Out Openly",
          "bn": "প্রকাশ্যে হাজির করো"
        },
        "p": [
          {
            "en": "The people had come back to their temple and found their gods in fragments, and they asked who had done it (21:59). Some answered that they had heard a young man mention them, a youth called Ibrahim (21:60). Now comes their decision: qalu fa'tu bihi. Al-Baghawi names the speaker as Nimrud, saying \"bring him out in the open, in the sight of the people,\" and al-Qurtubi frames it as the moment when the news reached Nimrud and the nobles of his people (ashraf qawmihi). Al-Muyassar attributes the words to their chiefs (ru'asa'uhum). It is a ruling class deciding what to do with a young dissenter.",
            "bn": "লোকজন মন্দিরে ফিরে এসে দেখল তাদের দেবতারা টুকরো টুকরো, আর জিজ্ঞেস করল এ কাজ কে করল (২১:৫৯)। কেউ কেউ বলল, তারা এক যুবককে এদের নিয়ে বলতে শুনেছে, তাকে ইবরাহীম বলা হয় (২১:৬০)। এবার এল তাদের সিদ্ধান্ত, কালূ ফা'তূ বিহি। বাগাভী বক্তা হিসেবে নমরূদের নাম দেন, যে বলল, তাকে খোলাখুলি লোকচক্ষুর সামনে নিয়ে এসো। কুরতুবী দৃশ্যটাকে ধরেন সেই মুহূর্ত হিসেবে যখন খবরটা নমরূদ আর তার কওমের প্রধানদের কাছে পৌঁছাল। মুয়াসসার কথাগুলো তুলে দেন তাদের সর্দারদের মুখে। এ যেন এক শাসকগোষ্ঠী ঠিক করছে এক বিদ্রোহী যুবকের কী করা হবে।"
          },
          {
            "en": "The order is not a quiet arrest. At-Tabari records that they resolved to produce \"the one who did this to our gods, whom you heard finding fault with them and reviling them,\" and to do it before an assembly. He even preserves an argument, reported through Ibn Ishaq, that the wording proves they wanted a spectacle and not merely a witness: had they only wanted testimony that he was the culprit, they would have said \"see who watched him do it,\" not \"bring him out before a gathering of people.\" From the first word, the plan is public.",
            "bn": "হুকুমটা কোনো নীরব গ্রেফতার নয়। তাবারী লেখেন, তারা ঠিক করল সেই লোককে হাজির করবে, যে তাদের দেবতাদের সাথে এ কাজ করেছে, যাকে তারা এদের দোষ ধরতে আর গালমন্দ করতে শুনেছে, আর তা করবে সবার জমায়েতের সামনে। ইবন ইসহাকের সূত্রে তিনি একটা যুক্তিও রেখে দেন, শব্দগুলোই বলে দেয় তারা চেয়েছিল এক তামাশা, নিছক এক সাক্ষী নয়। কেবল সাক্ষ্য চাইলে তারা বলত, দেখো কে তাকে এ কাজ করতে দেখেছে, বলত না, তাকে লোকজনের জমায়েতে নিয়ে এসো। প্রথম শব্দ থেকেই পরিকল্পনাটা প্রকাশ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "On the Eyes of the People",
          "bn": "লোকচক্ষুর সামনে"
        },
        "p": [
          {
            "en": "The phrase they use, ala a'yuni'n-nas, is literally \"upon the eyes of the people.\" At-Tabari gives two glosses. Some read it as ala ru'usi'n-nas, upon the heads of the people, meaning in a raised and prominent place; others read it as bi-a'yuni'n-nas wa mar'an minhum, before their eyes and in their sight. He adds an Arab idiom to settle it: when a matter becomes open and notorious, the Arabs say it happened ala a'yuni'n-nas. As-Sa'di reads it the same way, bi-mar'an minhum wa masma', where the people can both see and hear.",
            "bn": "তাদের ব্যবহার করা কথাটা, আলা আ'ইউনিন নাস, আক্ষরিক অর্থে লোকজনের চোখের উপর। তাবারী এর দুটি ব্যাখ্যা দেন। কেউ পড়েন আলা রুঊসিন নাস, লোকজনের মাথার উপর, অর্থাৎ উঁচু আর চোখে পড়ার মতো জায়গায়। কেউ পড়েন বি-আ'ইউনিন নাস, তাদের চোখের সামনে আর দৃষ্টির নাগালে। তিনি একটা আরবি বাগধারা টেনে বিষয়টা পাকা করেন, কোনো ব্যাপার যখন খোলা আর জানাজানি হয়ে যায়, আরবরা বলে সেটা ঘটেছে আলা আ'ইউনিন নাস। সা'দীও একইভাবে পড়েন, বি-মার'আন মিনহুম ওয়া মাসমা', যেখানে লোকজন একসাথে দেখতে আর শুনতে পায়।"
          },
          {
            "en": "Ibn Kathir sharpens the picture to its widest setting: ala ru'usi'l-ashhad fi'l-mala'i'l-akbar bi-hadrati'n-nas kullihim, before the heads of the witnesses, in the greatest assembly, in the presence of all the people. The English abridgement of his tafsir renders it simply as \"in front of a large audience so that all the people could be present.\" What the idolaters demand is maximum visibility. They do not want a corner and a few onlookers; they want the whole town in the square, every eye on the accused. The size of the crowd is the point of the sentence.",
            "bn": "ইবন কাসীর ছবিটাকে সবচেয়ে বড় করে আঁকেন: আলা রুঊসিল আশহাদ ফিল মালাইল আকবার বি-হাদরাতিন নাস কুল্লিহিম, সাক্ষীদের মাথার উপরে, সবচেয়ে বড় জমায়েতে, সব মানুষের উপস্থিতিতে। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ সোজা ভাষায় বলে, বিশাল এক শ্রোতার সামনে, যাতে সব মানুষ হাজির থাকতে পারে। মূর্তিপূজারীরা চায় যত বেশি সম্ভব চোখ। কোনো এক কোণে গুটিকয় দর্শক তারা চায় না। তারা চায় গোটা শহর ময়দানে জড়ো হোক, প্রতিটি চোখ থাকুক অভিযুক্তের দিকে। ভিড় কত বড়, এ বাক্যের আসল কথা সেটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "That They May Testify",
          "bn": "যাতে তারা সাক্ষী দেয়"
        },
        "p": [
          {
            "en": "The closing words, la'allahum yashhadun, divide the commentators, and the division is worth keeping. One reading: that the people may testify against him, that he was the one who did it, so their testimony stands as a proof (hujja) against him. At-Tabari carries this from as-Suddi and Qatada, and adds their motive in a clause: they disliked to seize him without clear evidence (karihu an ya'khudhuhu bi-ghayri bayyina). Al-Baghawi names al-Hasan, Qatada and as-Suddi for the same reading, and al-Muyassar has them testify to his own admission of what he had said.",
            "bn": "শেষ কথাগুলো, লা'আল্লাহুম ইয়াশহাদূন, নিয়ে তাফসীরকারদের মধ্যে দুই মত, আর দুটো মতই মনে রাখার মতো। এক ব্যাখ্যা: লোকজন যেন তার বিরুদ্ধে সাক্ষ্য দেয় যে সে-ই এ কাজ করেছে, যাতে তাদের সাক্ষ্য তার বিরুদ্ধে দলিল হয়ে দাঁড়ায়। তাবারী এটা এনেছেন সুদ্দী আর কাতাদার সূত্রে, আর তাদের উদ্দেশ্যও এক বাক্যে জুড়ে দিয়েছেন: তারা প্রমাণ ছাড়া তাকে ধরতে চায়নি। বাগাভী এই ব্যাখ্যার জন্য হাসান, কাতাদা আর সুদ্দীর নাম নেন। মুয়াসসারে আছে, লোকজন সাক্ষী থাকবে তার নিজের স্বীকারোক্তির, অর্থাৎ সে যা বলেছিল তার।"
          },
          {
            "en": "The other reading turns yashhadun from testifying to attending: that they may witness the punishment inflicted on him, seeing it with their own eyes. At-Tabari carries this from Ibn Ishaq, and al-Baghawi ascribes it to Muhammad ibn Ishaq, that they be present at his chastisement and what is done to him (yahduruna iqabahu). Al-Qurtubi lists both, then adds two further shades: that some testify they saw him break the idols, or that they witness his open reviling of their gods, so that all would know he had earned punishment. The one Arabic word holds a courtroom and an execution ground at once.",
            "bn": "অন্য ব্যাখ্যায় ইয়াশহাদূন মানে সাক্ষ্য দেওয়া নয়, উপস্থিত থাকা: লোকজন যেন তার উপর দেওয়া শাস্তি নিজের চোখে দেখে। তাবারী এটা এনেছেন ইবন ইসহাকের সূত্রে, আর বাগাভীও এটাকে মুহাম্মাদ ইবন ইসহাকের মত বলে উল্লেখ করেন: তারা যেন তার শাস্তি আর তার সঙ্গে যা করা হবে, তা দেখতে হাজির থাকে। কুরতুবী দুটো মতই উল্লেখ করেন, তারপর আরও দুটি দিক যোগ করেন। হয়তো কেউ কেউ সাক্ষ্য দেবে যে তারা তাকে মূর্তি ভাঙতে দেখেছে। কিংবা লোকজন সাক্ষী থাকবে যে সে প্রকাশ্যে তাদের দেবতাদের গালমন্দ করেছে, যাতে সবাই বোঝে সে শাস্তির যোগ্য। একটিমাত্র আরবি শব্দ একসঙ্গে আদালত আর ফাঁসির মঞ্চ, দুটোকেই ধরে রাখে।"
          },
          {
            "en": "The commentators do not force these two into one, and neither should we. Some of the early authorities heard in the words a demand for legal proof, and some heard the appetite of a crowd wanting to watch a man suffer; the phrase is broad enough to carry both at once, and the people who spoke it may well have meant both. What matters for the reader is that even the harsher reading keeps its shape: they still would not act without gathering people first. The verse leaves the two senses side by side, and the honest thing is to let them stand there.",
            "bn": "তাফসীরকারেরা এ দুই মতকে জোর করে এক করেন না, আমাদেরও করা উচিত নয়। প্রথম যুগের কেউ কেউ এ কথায় শুনেছেন আইনি প্রমাণের দাবি। কেউ শুনেছেন এমন এক ভিড়ের খিদে, যে একজন মানুষকে কষ্ট পেতে দেখতে চায়। কথাটার অর্থ এত প্রশস্ত যে দুটোই একসঙ্গে ধরে, আর যারা বলেছিল তারা হয়তো দুটোই বুঝিয়েছিল। পাঠকের জন্য আসল কথা হলো, কড়া ব্যাখ্যাতেও একটা জিনিস বদলায় না: আগে লোক জড়ো না করে তারা কিছুই করত না। আয়াত দুই অর্থকে পাশাপাশি রেখে দেয়, আর সততা হলো সেভাবেই থাকতে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Report Belongs",
          "bn": "বর্ণনাটি কোন আয়াতের"
        },
        "p": [
          {
            "en": "It is worth saying clearly that no sound, raised hadith is narrated on this verse itself. The famous authentic report in this passage, from Abu Hurayra in Bukhari and Muslim, that Ibrahim (AS) spoke by way of indirection on three occasions, is placed by Ibn Kathir not on the summons of this verse but on the words of 21:63, \"rather, the biggest of them did it,\" and on 37:89. Ibn Kathir grades it fi'l-Sahihayn, that is, Bukhari and Muslim. Its wording is left for that later verse, since it answers the questioning, not this command to gather a crowd.",
            "bn": "পরিষ্কার করে বলা দরকার, এ আয়াতের উপর সরাসরি কোনো সহিহ মারফূ হাদিস বর্ণিত নেই। এ অংশের বিখ্যাত সহিহ বর্ণনাটি আবূ হুরাইরা (রাঃ) থেকে সহীহাইনে এসেছে: ইবরাহীম (আঃ) তিনবার ঘুরিয়ে কথা বলেছিলেন। ইবন কাসীর এটি এ আয়াতের ডাকের প্রসঙ্গে আনেননি। এনেছেন ২১:৬৩ আয়াতের কথা, বড়টাই এটা করেছে, তার প্রসঙ্গে, আর ৩৭:৮৯ আয়াতের প্রসঙ্গে। ইবন কাসীর এর মান বলেন ফিস সহীহাইন, অর্থাৎ বুখারী ও মুসলিম। হাদিসটির শব্দগুলো তাই ওই পরের আয়াতের আলোচনায় থাকবে, কারণ তা জিজ্ঞাসাবাদের জবাবের সঙ্গে জড়িত, ভিড় জড়ো করার এ হুকুমের সঙ্গে নয়।"
          },
          {
            "en": "So what stands under this verse is not a prophetic saying but the tafsir tradition itself: the reports (athar) from as-Suddi, Qatada and Ibn Ishaq, gathered by at-Tabari and passed on by al-Baghawi and al-Qurtubi. Those are the words of the early commentators, weighing what la'allahum yashhadun meant. The reader should take the two readings above as that interpretive record, valuable and old, but not to be quoted as though the Prophet (ﷺ) had settled the question. Where the sources give commentary and not hadith, it is more honest to name it as commentary.",
            "bn": "তাই এ আয়াতের নিচে কোনো নববী বাণী নেই, আছে তাফসীরের ধারা: সুদ্দী, কাতাদা আর ইবন ইসহাকের বর্ণনা, যা তাবারী জড়ো করেছেন, আর বাগাভী ও কুরতুবী পরে তুলে এনেছেন। এগুলো প্রথম যুগের তাফসীরকারদের কথা, লা'আল্লাহুম ইয়াশহাদূন কী বোঝায় তা নিয়ে তাঁদের বিবেচনা। উপরের দুই ব্যাখ্যাকে পাঠক তাফসীরের সেই ধারা হিসেবেই নিন। তা মূল্যবান, পুরনোও, তবে এমনভাবে উদ্ধৃত করার নয় যেন নবী ﷺ নিজে প্রশ্নটার মীমাংসা করে দিয়েছেন। সূত্রে যেখানে হাদিস নয়, তাফসীর আছে, সেখানে সেটাকে তাফসীর বলাই বেশি সৎ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Trial That Backfires",
          "bn": "ফাঁদ যেভাবে উল্টে যায়"
        },
        "p": [
          {
            "en": "Here as-Sa'di makes the turn explicit, and it is the heart of the verse. This public showing, he says, is the very thing Ibrahim intended and aimed at: that the clarification of the truth take place before a gathering of people, so that they witness the truth and the proof stands over them (li-yushahidu'l-haqq wa taqum alayhim al-hujja). He likens it to Musa (AS) fixing his appointment with Pharaoh \"on the day of the festival, when the people are assembled in the forenoon\" (20:59). The crowd the idolaters summon to condemn Ibrahim is exactly the audience he would have chosen for himself.",
            "bn": "এখানে সা'দী মোড়টা খোলাখুলি দেখিয়ে দেন, আর এটাই আয়াতের প্রাণ। তিনি বলেন, এই প্রকাশ্য হাজিরাই ছিল ইবরাহীম (আঃ)-এর আসল চাওয়া, তাঁর লক্ষ্য: মানুষের জমায়েতের সামনে সত্যটা পরিষ্কার হোক, তারা নিজের চোখে সত্য দেখুক, আর তাদের উপর দলিল প্রতিষ্ঠিত হোক। তিনি এর তুলনা দেন মূসা (আঃ)-এর সঙ্গে, যিনি ফেরাউনের সঙ্গে সাক্ষাতের সময় ঠিক করেছিলেন উৎসবের দিন, যখন সকালবেলা লোকজন জড়ো হয় (২০:৫৯)। মূর্তিপূজারীরা ইবরাহীমকে দোষী করতে যে ভিড় ডেকে আনল, তিনি নিজে বাছলেও ঠিক এমন শ্রোতাই বাছতেন।"
          },
          {
            "en": "Ibn Kathir says the same from Ibrahim's side: this great assembly was al-maqsud al-akbar, his greatest aim, that the depth of their ignorance and the poverty of their reasoning in worshipping such idols be laid bare before everyone. The verse stops at the summons. What Ibrahim says when they question him comes in 21:62 and 21:63, and their turning back upon themselves comes in 21:64. This verse only sets the stage. But the stage is set by the accusers' own hands, and it is built wide enough to hold the very truth they mean to bury.",
            "bn": "ইবন কাসীরও ইবরাহীমের দিক থেকে একই কথা বলেন। এই বিরাট জমায়েত ছিল আল-মাকসূদুল আকবার, তাঁর সবচেয়ে বড় উদ্দেশ্য: এমন মূর্তির পূজায় তাদের অজ্ঞতা কত গভীর আর বুদ্ধি কত দীন, তা যেন সবার সামনে ফাঁস হয়ে যায়। আয়াতটা থামে ডাক দেওয়াতেই। জিজ্ঞাসাবাদে ইবরাহীম কী বলেন, তা আসে ২১:৬২ ও ২১:৬৩ আয়াতে, আর তাদের নিজেদের দিকে ফিরে তাকানো আসে ২১:৬৪ আয়াতে। এ আয়াত শুধু মঞ্চটা সাজায়। কিন্তু মঞ্চটা সাজায় অভিযোগকারীরা নিজের হাতে, আর এত বড় করে সাজায় যে তাতে সেই সত্যেরও জায়গা হয়ে যায়, যাকে তারা চাপা দিতে চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Idols Cannot Do",
          "bn": "মূর্তিরা যা পারে না"
        },
        "p": [
          {
            "en": "Ibn Kathir names exactly what the gathering was meant to see. Ibrahim wanted the crowd to grasp how foolish it was to worship idols \"that cannot ward off harm from themselves, nor possess any help for themselves, so how could anything of that be sought from them?\" (la tadfa'u an nafsiha darran wa la tamliku laha nasran). That is the exhibit the whole spectacle was arranged to display, though the people arranging it thought the exhibit was a man. The object on trial, once the crowd assembled, would turn out to be the gods, not the youth accused of breaking them.",
            "bn": "জমায়েতটা আসলে কী দেখার কথা, ইবন কাসীর ঠিক তা বলে দেন। ইবরাহীম চাইছিলেন, ভিড় বুঝুক এমন মূর্তির পূজা কত বড় বোকামি, যারা নিজেদের থেকে কোনো ক্ষতি ঠেকাতে পারে না, নিজেদের কোনো সাহায্যও করতে পারে না। তাহলে তাদের কাছে এসবের কিছু চাওয়া যায় কী করে? গোটা আয়োজনটা সাজানো হয়েছিল আসলে এটাই দেখাতে, যদিও আয়োজকরা ভেবেছিল প্রদর্শনীর বস্তু একজন মানুষ। ভিড় জড়ো হওয়ার পর দেখা গেল, কাঠগড়ায় দাঁড়িয়েছে দেবতারাই, তাদের ভাঙার দায়ে অভিযুক্ত যুবকটি নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, reading the earlier verse \"that they might return to it\" (21:58), records from Kalbi that the biggest idol was left standing with a hammer resting on its shoulder, so that when the people came back and found the rest in pieces, they would turn to it for an answer and, getting none, \"see for themselves the helplessness of the idol.\" That is the private logic of the broken temple made public at last. The confrontation demanded in this verse is where the silence of the big idol was meant to become everyone's problem, not only Ibrahim's argument.",
            "bn": "মাআরিফুল কুরআন আগের আয়াত, যাতে তারা ওটার দিকে ফেরে (২১:৫৮), ব্যাখ্যা করতে গিয়ে কালবী থেকে বর্ণনা আনে: সবচেয়ে বড় মূর্তিটাকে দাঁড় করিয়ে রাখা হয়েছিল, কাঁধে একটা হাতুড়ি রেখে। উদ্দেশ্য ছিল, লোকজন ফিরে এসে বাকিগুলো টুকরো টুকরো দেখে ওর কাছেই জবাব চাইবে, আর জবাব না পেয়ে নিজের চোখেই মূর্তির অসহায়তা দেখবে। ভাঙা মন্দিরের ভেতরের সেই যুক্তি শেষমেশ সবার সামনে এল। এ আয়াতে যে মুখোমুখি হওয়ার দাবি উঠেছে, সেখানেই বড় মূর্তির নীরবতা আর শুধু ইবরাহীমের যুক্তি থাকার কথা নয়, হয়ে ওঠার কথা সবার সমস্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "No One on a Bare Claim",
          "bn": "শুধু অভিযোগে কাউকে নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a point of law out of the phrasing. Because they said \"bring him out, that they may testify,\" he reasons that in earlier times no one was held answerable on the mere accusation of another; a charge needed witnesses to stand. He then adds that this holds in the revealed law too: wa hakadha'l-amru fi shar'ina wa la khilafa fihi, and so it is in our own law, with no disagreement on it. Even these idolaters, wrong in the gods they served, would not seize a man and punish him without a proof they could show.",
            "bn": "কুরতুবী কথাটার গঠন থেকে একটা আইনি বিধান বের করেন। তারা বলেছিল, তাকে বের করে আনো, যাতে তারা সাক্ষ্য দেয়। এ থেকে তিনি বোঝেন, আগের যুগেও কাউকে শুধু অন্যের অভিযোগের ভিত্তিতে দায়ী করা হতো না, অভিযোগ টিকাতে সাক্ষী লাগত। তারপর তিনি যোগ করেন, আমাদের শরীয়তেও বিষয়টা এমনই, আর এতে কোনো মতভেদ নেই। যে মূর্তিপূজারীরা দেবতা বাছাইয়ে এত বড় ভুল করেছিল, তারাও দেখানোর মতো প্রমাণ ছাড়া কাউকে ধরে শাস্তি দিত না।"
          },
          {
            "en": "The point is not to praise their court. It is that the demand for evidence before condemnation is old and sound, whatever mouth happens to voice it. For the reader the caution runs the opposite way from the mob's instinct: gather the truth before you gather a crowd, and never let sheer numbers stand in for proof. The idolaters got the procedure right and the gods wrong. It is possible to be scrupulous about who may be accused and still be worshipping something that cannot answer a single question put to it.",
            "bn": "এখানে তাদের বিচারব্যবস্থার প্রশংসা করা উদ্দেশ্য নয়। উদ্দেশ্য হলো, কাউকে দোষী বলার আগে প্রমাণ চাওয়ার নিয়মটা পুরনো আর সঠিক, তা যার মুখ থেকেই আসুক। পাঠকের জন্য শিক্ষাটা ভিড়ের স্বভাবের ঠিক উল্টো: ভিড় জড়ো করার আগে সত্যটা জোগাড় করুন, আর শুধু লোকসংখ্যাকে কখনো প্রমাণের জায়গা নিতে দেবেন না। মূর্তিপূজারীরা পদ্ধতি ঠিক রেখেছিল, কিন্তু দেবতা বেছেছিল ভুল। কাকে অভিযুক্ত করা যাবে সে ব্যাপারে খুব সাবধান থেকেও কেউ এমন কিছুর পূজা করতে পারে, যে তার সামনে রাখা একটা প্রশ্নেরও জবাব দিতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verdict Left Unspoken",
          "bn": "যে রায় দেওয়া হয়নি"
        },
        "p": [
          {
            "en": "This should be said plainly. The verse reports the speech of Ibrahim's idolatrous people and the plan they laid against him. It speaks only of what it names, and it passes no verdict on any living person or community, and licenses nothing against anyone today. The word \"wrongdoers\" spoken in this scene (zalimun, 21:59) is the accusers' word about Ibrahim, in their mouths, in that story; and by the verses that follow it recoils on the ones who said it, when they \"return to themselves\" and see who the wrongdoers really are (21:64).",
            "bn": "এটা সোজাসুজি বলা দরকার। আয়াতটি ইবরাহীমের মূর্তিপূজারী কওমের কথা আর তাঁর বিরুদ্ধে তাদের ষড়যন্ত্রের বর্ণনা দেয়। পাঠে যা আছে, আয়াত শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর উপর রায় দেয় না, আজ কারও বিরুদ্ধে কিছুর অনুমতিও দেয় না। এ দৃশ্যে উচ্চারিত জালিম শব্দটা (২১:৫৯) অভিযোগকারীদের মুখের কথা, ইবরাহীমকে নিয়ে, ওই কাহিনির ভেতরে। পরের আয়াতগুলোতে কথাটা উল্টে পড়ে যারা বলেছিল তাদের উপরেই, যখন তারা নিজেদের দিকে ফিরে তাকায় আর দেখে আসল জালিম কারা (২১:৬৪)।"
          },
          {
            "en": "For the reader the verse is a mirror about how we use a crowd. They wanted daylight and an audience to break one man, and the daylight broke what they worshipped instead. When I reach to expose someone before the eyes of the people, it is worth asking what the light will actually reveal, and whether the truth I claim to be serving would survive the same exposure. A confrontation staged to shame another is a strange and dangerous thing: it shines its light on whoever is least able to stand in it, and that may not be the person I dragged into the square.",
            "bn": "পাঠকের জন্য আয়াতটি এক আয়না: আমরা ভিড়কে কীভাবে ব্যবহার করি। তারা একজন মানুষকে ভেঙে দিতে চেয়েছিল দিনের আলো আর দর্শকের ভিড়ে, অথচ সেই আলো ভেঙে দিল তাদের উপাস্যদেরই। আমি যখন কাউকে লোকচক্ষুর সামনে ধরিয়ে দিতে যাই, তখন ভেবে দেখা উচিত, আলোয় আসলে কী ধরা পড়বে। আর যে সত্যের সেবা করছি বলে দাবি করি, সেটা কি একই আলোয় টিকবে? অন্যকে লজ্জা দিতে সাজানো মুখোমুখি হওয়া এক অদ্ভুত আর বিপজ্জনক জিনিস। তার আলো গিয়ে পড়ে তার উপর, যে ওই আলোয় দাঁড়াতে সবচেয়ে কম পারে, আর সে হয়তো সেই মানুষ নয়, যাকে আমি টেনে ময়দানে এনেছি।"
          }
        ]
      }
    ]
  },
  "21:66": {
    "sections": [
      {
        "h": {
          "en": "Turning Their Words Back",
          "bn": "তাদের কথাই ফিরিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "A moment before, the crowd had said it themselves. Cornered about the smashed idols in 21:65, they dropped their heads and admitted, you already know that these do not speak. It is a confession, and Ibrahim (AS) does not let it pass. He takes their own sentence and turns it into a question they cannot escape: qala afataʿbuduna min duni llahi ma la yanfaʿukum shayʾan wa-la yaḍurrukum, he said, then do you worship, instead of Allah, that which does not benefit you at all, nor harms you? The whole weight rests on that opening afa, that then.",
            "bn": "কিছুক্ষণ আগেই ভিড়টা নিজ মুখে কথাটা বলেছিল। ভাঙা মূর্তিগুলো নিয়ে কোণঠাসা হয়ে ২১:৬৫ আয়াতে তারা মাথা নিচু করে স্বীকার করে, তুমি তো জানই এরা কথা বলে না। এ এক স্বীকারোক্তি, আর ইবরাহীম (আঃ) সেটা এড়িয়ে যেতে দেন না। তিনি তাদের নিজেদের বাক্যটাই ধরে এমন এক প্রশ্নে বদলে দেন, যা থেকে পালানোর পথ নেই। কালা আফাতাবুদূনা মিন দূনিল্লাহি মা লা ইয়ানফাউকুম শাইআঁও ওয়ালা ইয়াদুররুকুম, তিনি বললেন, তাহলে তোমরা কি আল্লাহকে ছেড়ে এমন কিছুর ইবাদত কর, যা তোমাদের কোনো উপকার করে না, ক্ষতিও করে না? গোটা ভার চেপে আছে ওই শুরুর আফা শব্দে, ওই তাহলে কথাটিতে।"
          },
          {
            "en": "The word order matters. Ibrahim (AS) does not open a fresh sermon; he builds directly on what they just conceded. You have granted that these things cannot speak, cannot answer, cannot act, so then, on your own admission, why is your worship going to them? It is the argument of a man who has let his opponents supply the premise and now only draws the conclusion. Nothing here is asserted that the crowd has not already handed him. That is why the verse lands: they are answering to their own words.",
            "bn": "শব্দের সাজানোটা গুরুত্বপূর্ণ। ইবরাহীম (আঃ) নতুন কোনো ভাষণ শুরু করেন না। তারা এইমাত্র যা মেনে নিয়েছে, তার উপরেই সরাসরি গাঁথেন। তোমরা তো স্বীকার করেছ এসব কথা বলতে পারে না, জবাব দিতে পারে না, কিছু করতে পারে না, তাহলে তোমাদের নিজেদের কথা অনুযায়ীই, ইবাদতটা এদের কাছে যাচ্ছে কেন? এ সেই লোকের যুক্তি, যিনি প্রতিপক্ষকে দিয়েই মূল কথাটা বলিয়ে নিয়েছেন, এখন শুধু সিদ্ধান্তটুকু টানছেন। এখানে এমন কিছু দাবি করা হয়নি, যা ভিড়টা আগেই তাঁর হাতে তুলে দেয়নি। এ কারণেই আয়াতটা আঘাত করে, তারা নিজেদের কথারই জবাব দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Measure of a God",
          "bn": "উপাস্যের আসল মাপকাঠি"
        },
        "p": [
          {
            "en": "What is the test hidden inside the question? Ibn Kathir reads the verse plainly: since these idols do not speak, and neither harm nor benefit, why worship them instead of Allah. Al-Baghawi sharpens the two halves into a pair of conditions, that the idol will not benefit you if you worship it, and will not harm you if you abandon its worship. Between those two clauses the whole logic of devotion is laid bare. A thing worth worship must at least be able to reward those who serve it and to touch those who turn away.",
            "bn": "প্রশ্নটার ভেতরে লুকানো মাপকাঠিটা কী? ইবন কাসীর আয়াতটা সোজা অর্থে পড়েন, যেহেতু এসব মূর্তি কথা বলে না, ক্ষতিও করে না উপকারও করে না, তাহলে আল্লাহকে ছেড়ে এদের ইবাদত কেন। বাগাভী দুই অংশকে ধারালো করে দুটি শর্তে দাঁড় করান, তুমি ইবাদত করলেও মূর্তি তোমার উপকার করবে না, আর ইবাদত ছেড়ে দিলেও তোমার ক্ষতি করবে না। এই দুই বাক্যের মাঝেই ইবাদতের গোটা যুক্তিটা খোলা পড়ে যায়। যা ইবাদতের যোগ্য, অন্তত এটুকু তার থাকতে হবে, যে সেবা করে তাকে সে কিছু দিতে পারে, আর যে মুখ ফিরিয়ে নেয় তাকে সে ছুঁতে পারে।"
          },
          {
            "en": "Al-Muyassar puts the same point in the voice of a man belittling what stands before him: how can you worship idols that bring no benefit when they are served, and do no harm when they are left? Say it that way and the absurdity is exposed. These carved figures owe their entire standing to the crowd that props them up. They receive worship and give nothing back for it; they are deserted and exact no price for the desertion. A power that can neither reward nor punish is no power, and what has no power is no god.",
            "bn": "মুয়াসসার একই কথা এমন এক লোকের সুরে রাখে, যে সামনের জিনিসকে তুচ্ছ করছে, তোমরা এমন মূর্তির ইবাদত কর কী করে, যাদের সেবা করলে কোনো উপকার নেই, ছেড়ে দিলে কোনো ক্ষতি নেই? এভাবে বললেই অসারতাটা ধরা পড়ে। এই খোদাই করা মূর্তিদের গোটা মর্যাদা টিকে আছে সেই ভিড়ের কাঁধে, যারা এদের খাড়া করে রেখেছে। ইবাদত পায়, বদলে কিছু দেয় না। পরিত্যক্ত হয়, তার জন্য কোনো দাম আদায় করে না। যে ক্ষমতা পুরস্কারও দিতে পারে না, শাস্তিও দিতে পারে না, তা ক্ষমতাই নয়, আর যার ক্ষমতা নেই, সে উপাস্যও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "It Could Not Save Itself",
          "bn": "নিজেকেই বাঁচাতে পারল না"
        },
        "p": [
          {
            "en": "At-Tabari drives the point further than speech. You worship, he has Ibrahim (AS) say, what does not benefit you at all nor harm you, and you know it could not even keep harm off itself from anyone who meant it ill, nor speak if it were asked who had wronged it, and answer. Are you not ashamed to worship a thing that is like this? The broken idols are the exhibit. They lay smashed and did not lift a hand; they could not name their attacker; they could not undo the smallest part of what was done to them.",
            "bn": "তাবারী কথাটা কথা বলা-না-বলার চেয়েও দূরে নিয়ে যান। ইবরাহীম (আঃ)-এর মুখে তিনি বলান, তোমরা এমন কিছুর ইবাদত কর যা তোমাদের কোনো উপকার করে না ক্ষতিও করে না, অথচ তোমরা জান, যে-ই তার অনিষ্ট চেয়েছে তার থেকে সে নিজের গা বাঁচাতে পারেনি, কে তার উপর জুলুম করল জিজ্ঞেস করলেও সে বলে জানাতে পারে না। এমন জিনিসের ইবাদত করতে তোমাদের কি লজ্জা হয় না? ভাঙা মূর্তিগুলোই তার প্রমাণ। ভেঙে পড়ে রইল, হাত তুলল না। আক্রমণকারীর নাম বলতে পারল না। তার উপর যা ঘটল, তার সামান্যটুকুও ফেরাতে পারল না।"
          },
          {
            "en": "At-Tabari then relays a line from Ibn Ishaq that closes the circle. Do you not see, it runs, that they did not push away from themselves the harm that reached them, and that they do not speak to tell you who did this to them, so how are they to benefit you or harm you? The reasoning moves from the small case to the large. A being that cannot defend its own body cannot possibly defend yours; one that cannot say a word about its own ruin will never speak to your need. Their helplessness before their own fate settles the matter.",
            "bn": "এরপর তাবারী ইবন ইসহাক থেকে একটি কথা আনেন, যা যুক্তিটা পূর্ণ করে দেয়। কথাটা এমন: তোমরা কি দেখছ না, যে ক্ষতি এদের উপর নেমে এল তা এরা নিজেদের থেকে সরাতে পারল না, আর কে এদের সাথে এমন করল তা বলে দিতেও এরা মুখ খোলে না? তাহলে এরা তোমাদের উপকার বা ক্ষতি করবে কীভাবে? যুক্তিটা ছোট উদাহরণ থেকে বড় সিদ্ধান্তে যায়। যে নিজের দেহটাই আগলাতে পারে না, সে আপনার দেহ আগলাবে কী করে? যে নিজের ধ্বংস নিয়ে একটি শব্দও বলতে পারে না, সে আপনার প্রয়োজনে কোনোদিন মুখ খুলবে না। নিজেদের পরিণতির সামনে এদের এই অসহায়তাই ফয়সালা করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Before the Whole Crowd",
          "bn": "গোটা জনতার সামনে বলা"
        },
        "p": [
          {
            "en": "As-Sa'di notices where this is spoken. Ibrahim (AS), he says, rebuking them and publishing their idol-worship before the assembled heads of the people, and making clear that their gods do not deserve worship, says: do you worship, instead of Allah, what does not benefit you at all nor harm you? Then As-Sa'di closes with the shortest possible verdict: so no benefit and no warding off of harm. It is not a private whisper of doubt. Ibrahim (AS) states the case out loud, in the open, so that everyone who props up these idols hears the ground cut from under them.",
            "bn": "সা'দী খেয়াল করেন, কথাটা কোথায় বলা হচ্ছে। তিনি বলেন, ইবরাহীম (আঃ) তাদের ভর্ৎসনা করেন, জড়ো হওয়া সবার সামনে তাদের মূর্তিপূজা ফাঁস করে দেন, আর স্পষ্ট করে দেন যে তাদের উপাস্যরা ইবাদতের যোগ্য নয়। তিনি বলেন, তোমরা কি আল্লাহকে ছেড়ে এমন কিছুর ইবাদত কর, যা তোমাদের উপকারও করে না, ক্ষতিও করে না? এরপর সা'দী সবচেয়ে ছোট এক রায়ে শেষ করেন: না উপকার, না ক্ষতি ঠেকানো। এ কোনো আড়ালে ফিসফিস করে বলা সন্দেহ নয়। ইবরাহীম (আঃ) কথাটা খোলাখুলি, জোর গলায় বলেন, যাতে এই মূর্তিদের যারা খাড়া করে রেখেছে, তারা সবাই টের পায় পায়ের নিচের মাটি সরে যাচ্ছে।"
          },
          {
            "en": "Al-Qurtubi catches the force of the single word qala, he said. Ibrahim (AS) speaks, in his reading, cutting off the nonsense they were babbling and silencing them in what they were inventing. The idols cannot answer, and now neither can the crowd. Their earlier confession has stripped away every reply they might have reached for, and the question stands in the room with nothing to meet it. What began as their interrogation of Ibrahim (AS) has quietly become his interrogation of them, and it is one they can only lose.",
            "bn": "কুরতুবী একটি শব্দের জোর ধরেন: কালা, তিনি বললেন। তাঁর ব্যাখ্যায় ইবরাহীম (আঃ)-এর এই কথা তাদের আবোলতাবোল বকা থামিয়ে দেয়, আর তারা যা বানিয়ে বলছিল তাতে তাদের মুখ বন্ধ করে দেয়। মূর্তিরা জবাব দিতে পারে না, এখন ভিড়টাও পারে না। তাদের আগের স্বীকারোক্তিই সম্ভাব্য সব জবাব কেড়ে নিয়েছে। প্রশ্নটা ঝুলে থাকে, তার জবাব দেওয়ার মতো কিছুই নেই। যা শুরু হয়েছিল ইবরাহীম (আঃ)-কে জেরা করা দিয়ে, তা নিঃশব্দে হয়ে গেছে তাদের উপর তাঁর জেরা, আর সে জেরায় তাদের হার ছাড়া পথ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Proof He Was Given",
          "bn": "তাঁকে দেওয়া সেই যুক্তি"
        },
        "p": [
          {
            "en": "Ibn Kathir, in his abridged commentary, reads the whole exchange as a contest that Ibrahim (AS) wins outright. When the crowd admitted their idols could not speak, he says, Ibrahim pressed the question home: if they cannot speak and can neither benefit you nor harm you, then why worship them instead of Allah? Ibn Kathir's summary of the outcome is blunt. He defeated them in argument and left them with no way out. This was no lucky retort but a case built step by step from what the people themselves had granted.",
            "bn": "ইবন কাসীর তাঁর সংক্ষিপ্ত তাফসীরে গোটা কথোপকথনকে এমন এক লড়াই হিসেবে পড়েন, যাতে ইবরাহীম (আঃ) পুরোপুরি জেতেন। তিনি বলেন, ভিড়টা যখন স্বীকার করল তাদের মূর্তিরা কথা বলতে পারে না, তখন ইবরাহীম প্রশ্নটা চেপে ধরলেন, এরা যদি কথাই বলতে না পারে, তোমাদের উপকারও করতে না পারে ক্ষতিও করতে না পারে, তাহলে আল্লাহকে ছেড়ে এদের ইবাদত কেন? পরিণতি নিয়ে ইবন কাসীরের সারকথা সরাসরি। তিনি তাদের যুক্তিতে হারিয়ে দিলেন, বেরোনোর কোনো পথ রাখলেন না। এ কোনো হঠাৎ পাওয়া জবাব ছিল না, বরং মানুষ নিজেরা যা মেনে নিয়েছিল তা থেকেই ধাপে ধাপে গড়া এক দলিল।"
          },
          {
            "en": "Ibn Kathir does not leave the victory as merely clever. He reads it back to its source in another verse, where Allah says of this very kind of reasoning, and that was Our proof which We gave Ibrahim against his people, at 6:83. The argument, on this reading, is not Ibrahim's private wit but a proof placed in his mouth. That reframes the whole scene. A believer who reasons soundly against falsehood is not showing off his own sharpness; he is carrying an argument that was handed to him, and the clarity belongs to the Lord who gave it.",
            "bn": "ইবন কাসীর এই জয়কে নিছক চতুরতা বলে থেমে যান না। তিনি এর উৎস দেখান আরেক আয়াতে, যেখানে আল্লাহ ঠিক এই ধরনের যুক্তি সম্পর্কে বলেন: আর এই ছিল আমার সেই দলিল, যা আমি ইবরাহীমকে তার জাতির বিরুদ্ধে দিয়েছিলাম (৬:৮৩)। এ ব্যাখ্যায় যুক্তিটা ইবরাহীমের নিজের বুদ্ধির খেলা নয়, তাঁর মুখে তুলে দেওয়া এক দলিল। এতে গোটা দৃশ্যের চেহারাই বদলে যায়। যে মুমিন মিথ্যার বিরুদ্ধে সঠিক যুক্তি দেয়, সে নিজের বুদ্ধির বাহাদুরি দেখায় না। সে বহন করছে এমন এক যুক্তি, যা তাকে দেওয়া হয়েছে, আর সেই স্পষ্টতা তার রবের, যিনি তা দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "No Narration to Attach",
          "bn": "জোড়ার মতো বর্ণনা নেই"
        },
        "p": [
          {
            "en": "It is worth saying plainly what this section does not carry. Among the commentaries gathered for this verse, none attaches a sound Prophetic hadith to Ibrahim's argument that the idols benefit and harm nobody. The mufassirun make their case from the wording of the verse itself and from the crowd's own admission, not from a narration. Where there is no sound report tied directly to a verse, the honest course is to say so and not to fill the space with something loosely relevant. The verse's force does not need propping up.",
            "bn": "এ অংশে কী নেই, তা সোজাসুজি বলে রাখা ভালো। ইবরাহীমের যুক্তি ছিল, মূর্তিরা কারও উপকারও করে না, ক্ষতিও করে না। এই আয়াতের জন্য যত তাফসীর জড়ো করা হয়েছে, তার কোনোটিই এ যুক্তির সঙ্গে কোনো সহিহ হাদিস জুড়ে দেয়নি। মুফাসসিরগণ তাঁদের কথা দাঁড় করান আয়াতের শব্দ আর ভিড়ের নিজের স্বীকারোক্তির উপর, কোনো বর্ণনার উপর নয়। যেখানে কোনো আয়াতের সঙ্গে সরাসরি জড়িত সহিহ বর্ণনা নেই, সেখানে সৎ পথ হলো সেটা বলে দেওয়া, কাছাকাছি বিষয়ের কিছু দিয়ে ফাঁক ভরানো নয়। আয়াতের জোর টিকিয়ে রাখতে বাইরের কোনো ঠেকনা লাগে না।"
          },
          {
            "en": "There is a well-known narration in Bukhari and Muslim that touches this whole story of Ibrahim (AS), but it belongs to the earlier verse 21:63, where he says the largest idol did it, and it turns on how his words there are to be understood. Ma'arif al-Qur'an takes that report at length and reads those words as allusion rather than untruth. Whatever its own discussion, it is not fixed to our verse, so it is set aside here. The argument of 21:66 stands on its own terms.",
            "bn": "ইবরাহীম (আঃ)-এর এই গোটা কাহিনির সঙ্গে জড়িত একটি সুপরিচিত বর্ণনা সহীহ বুখারী ও মুসলিমে আছে। তবে সেটি আগের আয়াত ২১:৬৩-এর সঙ্গে সম্পর্কিত, যেখানে তিনি বলেন সবচেয়ে বড় মূর্তিটাই এ কাজ করেছে। সেই বর্ণনার মূল প্রশ্ন হলো, সেখানে তাঁর কথাগুলো কীভাবে বোঝা হবে। মাআরিফুল কুরআন বর্ণনাটি বিস্তারিত এনেছে, আর ওই কথাগুলোকে মিথ্যা নয়, ইঙ্গিত হিসেবে ব্যাখ্যা করেছে। সে আলোচনা যা-ই হোক, বর্ণনাটি আমাদের আয়াতের সঙ্গে বাঁধা নয়, তাই এখানে তা আনা হলো না। ২১:৬৬ আয়াতের যুক্তি নিজের জোরেই দাঁড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Idols Old and New",
          "bn": "মূর্তি, পুরনো ও নতুন"
        },
        "p": [
          {
            "en": "The test Ibrahim (AS) hands his people is portable. Take anything you have set your worship, your fear or your deepest hope upon, and ask it the two questions in the verse: can it truly benefit you, and can it truly harm you? Carved stone fails at once. But so does much that no one would call an idol. Wealth cannot lengthen an hour of your life; a reputation cannot forgive you; the approval of a crowd cannot answer a single prayer. Measured honestly, each is as powerless over your real good as the figures in that temple.",
            "bn": "ইবরাহীম (আঃ) তাঁর জাতিকে যে মাপকাঠি ধরিয়ে দেন, তা যেকোনো জায়গায় কাজে লাগানো যায়। যার উপর আপনি আপনার ইবাদত, ভয় কিংবা গভীরতম আশা রেখেছেন, তাকে আয়াতের দুই প্রশ্ন করুন: সে কি সত্যিই আপনার উপকার করতে পারে, আর সত্যিই ক্ষতি করতে পারে? খোদাই করা পাথর সঙ্গে সঙ্গেই এ পরীক্ষায় হেরে যায়। কিন্তু আরও অনেক কিছুই হারে, যাকে কেউ মূর্তি বলবে না। টাকা আপনার জীবনের একটি ঘণ্টাও বাড়াতে পারে না। সুনাম আপনাকে মাফ করতে পারে না। জনতার বাহবা একটি দোয়ারও জবাব দিতে পারে না। খাঁটিভাবে মেপে দেখলে, আপনার আসল কল্যাণের উপর এদের প্রত্যেকে ওই মন্দিরের মূর্তির মতোই অক্ষম।"
          },
          {
            "en": "This is why the verse is not a museum piece about ancient statues. The pull it exposes is the pull of handing your heart to what cannot hold it. A person can bow to nothing carved and still live in dread of a boss, a market, a diagnosis, as though these commanded his benefit and harm outright. The cure is the same as Ibrahim (AS) offered: put the object beside the two questions and let its powerlessness show. Worship, at its root, belongs only to what actually holds your good and your harm in its hand.",
            "bn": "এ কারণেই আয়াতটা প্রাচীন মূর্তি নিয়ে জাদুঘরে রাখার মতো কোনো নিদর্শন নয়। আয়াত যে টান ধরিয়ে দেয়, তা হলো নিজের হৃদয় এমন কিছুর হাতে সঁপে দেওয়ার টান, যা তা ধরে রাখতে পারে না। কেউ খোদাই করা কোনো কিছুকে সিজদা না করেও এক মনিব, এক বাজার কিংবা ডাক্তারের এক রায়ের ভয়ে দিন কাটাতে পারে, যেন এরাই তার উপকার-অপকারের পুরো মালিক। ওষুধ সেটাই, যা ইবরাহীম (আঃ) দিয়েছিলেন: জিনিসটাকে ওই দুই প্রশ্নের সামনে রাখুন, তার অক্ষমতা নিজেই বেরিয়ে আসবে। ইবাদত মূলত কেবল তারই প্রাপ্য, যার হাতে সত্যিই আপনার ভালো আর মন্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "What This Verse Condemns",
          "bn": "আয়াত কীসের নিন্দা করে"
        },
        "p": [
          {
            "en": "It should be stated clearly what is being condemned here and what is not. The verse rejects a stance, the worship of what holds no power over benefit or harm, and it exposes that stance as false. It describes the error of Ibrahim's people as the text describes it, and it licenses nothing against any living person or community. To see the emptiness of worshipping the powerless is not a warrant to despise anyone who does so, or to treat a neighbour of another faith as a target. The argument is aimed at an idea, and it is won by clarity, not by force.",
            "bn": "এখানে কীসের নিন্দা করা হচ্ছে আর কীসের নয়, তা স্পষ্ট করে বলা দরকার। আয়াতটি একটা অবস্থানকে প্রত্যাখ্যান করে: এমন কিছুর ইবাদত, যার হাতে উপকার বা ক্ষতির কোনো ক্ষমতা নেই। আর সেই অবস্থানকে মিথ্যা বলে ধরিয়ে দেয়। ইবরাহীমের জাতির ভুলটা আয়াত বর্ণনা করে ঠিক যেভাবে কুরআনে আছে, আর এতে কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি নেই। অক্ষমের ইবাদত যে অসার, তা বুঝলেই যারা তা করে তাদের ঘৃণা করার অধিকার জন্মায় না, অন্য ধর্মের প্রতিবেশীকে নিশানা বানানোর ছাড়ও মেলে না। যুক্তিটা একটা ধারণার বিরুদ্ধে, আর এ লড়াই জেতা হয় স্পষ্টতা দিয়ে, জোর খাটিয়ে নয়।"
          },
          {
            "en": "There is a mercy in this that reaches the reader last. Ibrahim (AS) does not curse the crowd or wish them destroyed; he holds up a mirror and asks them to look. The kindest thing he can do for people bowing to what cannot help them is to show them, plainly, that it cannot. That leaves the reader with a task about himself before anyone else. The honest reading of this verse is not a verdict handed down on the ancient idolater. It is a question carried home: what powerless thing am I still serving as though it ruled me?",
            "bn": "এর মধ্যে এক দয়া আছে, যা পাঠকের কাছে পৌঁছায় সবার শেষে। ইবরাহীম (আঃ) ভিড়টাকে অভিশাপ দেন না, তাদের ধ্বংসও কামনা করেন না। তিনি একটা আয়না তুলে ধরে তাদের দেখতে বলেন। যারা এমন কিছুর সামনে মাথা নোয়ায় যা তাদের কোনো সাহায্য করতে পারে না, তাদের প্রতি সবচেয়ে বড় দয়া হলো সোজাসুজি দেখিয়ে দেওয়া যে তা পারে না। তাই পাঠকের প্রথম কাজ অন্য কাউকে নিয়ে নয়, নিজেকে নিয়ে। এ আয়াতের সৎ পাঠ প্রাচীন মূর্তিপূজকের উপর কোনো রায় ঘোষণা নয়। এ এমন এক প্রশ্ন, যা ঘরে নিয়ে যেতে হয়: কোন অক্ষম জিনিসের সেবা আমি এখনো করে যাচ্ছি, যেন সে-ই আমার উপর রাজত্ব করে?"
          }
        ]
      }
    ]
  },
  "21:69": {
    "sections": [
      {
        "h": {
          "en": "When the Argument Ran Out",
          "bn": "যুক্তি ফুরোলে আগুন"
        },
        "p": [
          {
            "en": "The verse before this one records a verdict, not an answer: burn him and support your gods, if you are to act (21:68). Al-Muyassar joins the two verses in one movement. When their proof had collapsed and the truth was plain, it says, they turned to the use of their power. They lit a great fire and threw him into it, and Allah came to the aid of His messenger and said to the fire, be coolness and safety upon Ibrahim, so that no harm reached him there and nothing hateful touched him.",
            "bn": "এর আগের আয়াতে আছে একটা রায়, কোনো জবাব নয়: তাকে পুড়িয়ে দাও, আর তোমাদের উপাস্যদের সাহায্য করো, যদি কিছু করতেই চাও (২১:৬৮)। মুয়াসসার দুটি আয়াতকে এক টানে পড়ে। তাদের যুক্তি যখন ভেঙে পড়ল আর সত্য স্পষ্ট হয়ে গেল, তখন তারা ক্ষমতার জোর খাটাতে নামল। বিশাল আগুন জ্বালিয়ে তাঁকে তাতে ছুড়ে ফেলল। তখন আল্লাহ তাঁর রাসূলের পক্ষ নিলেন এবং আগুনকে বললেন, ইবরাহীমের জন্য শীতল ও নিরাপদ হয়ে যাও। ফলে সেখানে কোনো কষ্ট তাঁকে ছুঁতে পারল না, কোনো অপ্রিয় কিছুও তাঁর গায়ে লাগল না।"
          },
          {
            "en": "The verse itself leaps from the order to burn straight to the order given to the fire. At-Tabari notes that something has been left out of the wording, and that what is said around it is enough to supply it: they kindled a fire for him in order to burn him, then threw him into it, and We said to the fire. The building, the wood and the throwing get no word here. As-Sa'di keeps to the result: the fire was coolness and safety upon him, no harm reached him in it, and he felt nothing he disliked.",
            "bn": "আয়াতটি পোড়ানোর হুকুম থেকে সোজা লাফ দেয় আগুনকে দেওয়া হুকুমে। তাবারী বলেন, এখানে কথার একটা অংশ উহ্য রাখা হয়েছে, আশপাশের কথাই তা বুঝিয়ে দেয়। উহ্য অংশটা এই: তারা তাঁকে পোড়াতে আগুন জ্বালাল, তারপর তাঁকে তাতে ফেলে দিল, তখন আমি আগুনকে বললাম। কাঠামো বানানো, কাঠ জোগাড়, ছুড়ে ফেলা, এর কোনোটার জন্য এ আয়াতে একটি শব্দও খরচ হয়নি। সা'দী থাকেন ফলাফলে: আগুন তাঁর জন্য শীতল ও নিরাপদ হয়ে গেল, তাতে কোনো কষ্ট তাঁকে স্পর্শ করেনি, অপছন্দের কিছু তিনি টেরও পাননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken Straight to the Flames",
          "bn": "সরাসরি আগুনকে সম্বোধন"
        },
        "p": [
          {
            "en": "Qulna, We said, opens the verse, and the speaker is Allah. Al-Qurtubi introduces the command with a phrase of his own, and He is the most truthful of those who speak. Then ya naru, O fire: the fire is called by the vocative used for a person, and told what to be. The verse records no answer; the next one takes its obedience for granted.",
            "bn": "আয়াতের শুরু কুলনা দিয়ে, অর্থাৎ আমি বললাম। বক্তা আল্লাহ নিজে। কুরতুবী হুকুমটির আগে নিজের একটি বাক্য জুড়ে দেন: আর তিনিই সবচেয়ে সত্যবাদী বক্তা। তারপর ইয়া নারু, হে আগুন। মানুষকে যেভাবে ডাকা হয়, আগুনকে সেভাবেই ডাকা হলো, আর বলে দেওয়া হলো তাকে কী হতে হবে। আগুনের কোনো জবাব আয়াতে নেই। পরের আয়াত তার আনুগত্যকে স্বাভাবিক ধরে নিয়েই এগোয়।"
          },
          {
            "en": "Two reports in the tafsirs pull in different directions over who called out. At the end of a long account from as-Suddi, at-Tabari has it that Jibril called to the fire. In a report from Sa'id ibn Jubayr, which Ibn Kathir gives from Ibn Abbas (RA), the angel in charge of rain hoped to be allowed to send rain, but Allah's command was swifter, and He said: O fire, be coolness and safety. Neither report is traced to the Prophet ﷺ. The verse's own word is qulna.",
            "bn": "কে আগুনকে ডেকেছিল, এ নিয়ে তাফসীরের দুটি বর্ণনা দুই দিকে যায়। সুদ্দীর এক দীর্ঘ বর্ণনার শেষে তাবারী আনেন যে আগুনকে ডেকেছিলেন জিবরীল। আবার সাঈদ ইবন জুবাইরের এক বর্ণনায়, যা ইবন কাসীর ইবন আব্বাস (রাঃ)-এর সূত্রে দেন, বৃষ্টির দায়িত্বে থাকা ফেরেশতা আশা করছিলেন বৃষ্টি পাঠানোর অনুমতি পাবেন। কিন্তু আল্লাহর হুকুম তার আগেই এসে গেল, তিনি বললেন: হে আগুন, শীতল ও নিরাপদ হয়ে যাও। কোনো বর্ণনাই নবী ﷺ পর্যন্ত পৌঁছায় না। আয়াতের নিজের শব্দ কুলনা, আমি বললাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Coolness Held by Safety",
          "bn": "নিরাপত্তায় বাঁধা শীতলতা"
        },
        "p": [
          {
            "en": "Why both words, bardan wa salaman, coolness and safety? The early answer is that coolness alone could have been its own harm. Ibn Kathir relays from Ibn Abbas (RA) and Abu l-'Aliya that, had Allah not said wa salaman, Ibrahim would have been hurt by its cold. At-Tabari and al-Baghawi give the Ibn Abbas report more sharply: had its coolness not been followed by safety, Ibrahim would have died of its cold. In at-Tabari, Abu l-'Aliya says the cold would otherwise have been harder on him than the heat.",
            "bn": "দুটি শব্দ কেন, বারদান ওয়া সালামান, শীতল ও নিরাপদ? প্রথম যুগের জবাব হলো, শুধু শীতলতাও নিজেই এক কষ্ট হয়ে উঠতে পারত। ইবন কাসীর ইবন আব্বাস (রাঃ) ও আবুল আলিয়ার কথা আনেন: আল্লাহ যদি ওয়া সালামান না বলতেন, তবে এর ঠান্ডাই ইবরাহীমকে কষ্ট দিত। তাবারী ও বাগাভী ইবন আব্বাসের বর্ণনাটি আরও কড়া ভাষায় দেন: শীতলতার পরে নিরাপত্তা না এলে ঠান্ডাতেই ইবরাহীম মারা যেতেন। তাবারীর বর্ণনায় আবুল আলিয়া বলেন, তা না হলে ঠান্ডা তাঁর উপর গরমের চেয়েও কঠিন হতো।"
          },
          {
            "en": "A report from Ali ibn Abi Talib (RA), in at-Tabari and Ibn Kathir, turns the same idea into a moment: it grew cold upon him until it almost killed him, until it was said, and safety, meaning do not harm him. At-Tabari's chain for it runs through al-A'mash from a shaykh who is not named. Ibn Jurayj, also in at-Tabari, divides the work between the two words: bardan, it grew cool upon him; wa salaman, it did not hurt him. One word removes the heat; the other keeps the remedy from becoming a wound.",
            "bn": "আলী ইবন আবী তালিব (রাঃ)-এর এক বর্ণনা, যা তাবারী ও ইবন কাসীর দুজনেই আনেন, একই ভাবনাকে একটা মুহূর্তে রূপ দেয়। আগুন তাঁর উপর এত ঠান্ডা হয়ে গেল যে প্রায় তাঁকে মেরে ফেলছিল, তখন বলা হলো: ওয়া সালামান, অর্থাৎ তাঁকে কষ্ট দিয়ো না। তাবারীর সনদে এ বর্ণনা আ'মাশ থেকে এক শায়খের মাধ্যমে আসে, যাঁর নাম বলা হয়নি। তাবারীতেই ইবন জুরাইজ দুই শব্দের কাজ ভাগ করে দেন: বারদান, আগুন তাঁর জন্য ঠান্ডা হলো; ওয়া সালামান, তা তাঁকে কষ্ট দিল না। একটি শব্দ তাপ সরায়, অন্যটি খেয়াল রাখে যাতে প্রতিকারটাই আবার আঘাত না হয়ে দাঁড়ায়।"
          },
          {
            "en": "Al-Qurtubi records a subtler reading from some scholars: Allah placed in the fire a coolness that took away its heat and a heat that took away its coolness, so that it became safety for him. He then gives Abu l-'Aliya a second limit, on the last words of the verse: had He not said 'ala Ibrahim, upon Ibrahim, its coolness would have remained forever. Al-Baghawi states the same point without naming anyone. On these readings nothing in the seven words is spare: the cool, the safety, and the name at the end each set a boundary.",
            "bn": "কুরতুবী কিছু আলিমের আরও সূক্ষ্ম একটি ব্যাখ্যা আনেন। আল্লাহ আগুনের মধ্যে এমন শীতলতা দিলেন যা তার তাপ সরিয়ে দেয়, আবার এমন উষ্ণতা দিলেন যা তার শীতলতা সরিয়ে দেয়। এভাবে আগুন তাঁর জন্য নিরাপত্তা হয়ে গেল। এরপর তিনি আয়াতের শেষ শব্দগুলো নিয়ে আবুল আলিয়ার আরেকটি সীমারেখা উল্লেখ করেন: আলা ইবরাহীম, ইবরাহীমের জন্য, এ কথা না বললে আগুনের শীতলতা চিরকাল থেকে যেত। বাগাভীও একই কথা বলেন, তবে কারও নাম না নিয়ে। এসব ব্যাখ্যায় সাতটি শব্দের কোনোটিই বাড়তি নয়। শীতলতা, নিরাপত্তা আর শেষের নামটি, প্রত্যেকটি একেকটা সীমা টেনে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Still Fire, Yet Harmless",
          "bn": "আগুন রইল, ক্ষতি রইল না"
        },
        "p": [
          {
            "en": "Did the fire stop being fire? Ma'arif al-Qur'an sets out two explanations. One is that it ceased to be fire and turned into a pleasant breeze. The other, which it calls the more plausible, is that it remained fire but did not touch his body, while it burned the things around him, so much so that it burned through the rope that bound him. On either explanation the verse fixes what matters: the command is not be cool, simply, but be coolness and safety upon Ibrahim, a person named.",
            "bn": "আগুন কি আগুনই থাকল না? মাআরিফুল কুরআন দুটি ব্যাখ্যা দেয়। একটি হলো, আগুন আর আগুন রইল না, বদলে গেল মনোরম বাতাসে। অন্যটিকে সে বেশি যুক্তিসংগত বলে: আগুন আগুনই রইল, কিন্তু তাঁর শরীর স্পর্শ করল না। আশপাশের জিনিস পুড়ল, এমনকি যে দড়িতে তাঁকে বাঁধা হয়েছিল তাও পুড়ে গেল। যে ব্যাখ্যাই ধরা হোক, আসল কথাটা আয়াত নিজেই ঠিক করে দেয়। আগুনকে শুধু ঠান্ডা হতে বলা হয়নি, বলা হয়েছে নাম ধরে একজন মানুষের জন্য, ইবরাহীমের জন্য, শীতল ও নিরাপদ হতে।"
          },
          {
            "en": "The detail of the rope comes from a report of Ka'b al-Ahbar, relayed by four of the commentaries on this verse: the fire burned nothing of Ibrahim except his bonds. At-Tabari gives it through Qatada by several chains, and once through Ibn Jurayj, where it is the bonds they had tied him with. Ibn Kathir and al-Baghawi carry it from Ka'b; al-Qurtubi names Ka'b and Qatada together. It is a report from Ka'b, not a narration from the Prophet ﷺ, and it is weighed as such.",
            "bn": "দড়ির কথাটা এসেছে কা'ব আল-আহবারের এক বর্ণনা থেকে, এ আয়াতের চারটি তাফসীরে যা পাওয়া যায়: আগুন ইবরাহীমের কিছুই পোড়ায়নি, শুধু তাঁর বাঁধন ছাড়া। তাবারী কথাটা কাতাদার মাধ্যমে একাধিক সনদে আনেন, আর একবার ইবন জুরাইজের মাধ্যমে, সেখানে বলা আছে, যে বাঁধনে তারা তাঁকে বেঁধেছিল। ইবন কাসীর ও বাগাভী তা কা'ব থেকে আনেন, আর কুরতুবী কা'ব ও কাতাদা দুজনের নাম একসঙ্গে নেন। এটি কা'বের বর্ণনা, নবী ﷺ থেকে আসা কোনো হাদীস নয়। তাই এর ওজনও সেই মাপেই।"
          },
          {
            "en": "A wider report says the command reached further than one blaze. In at-Tabari, Ibn Abbas (RA) says that no fire on earth remained that day without going out, each one thinking it was the one addressed. Al-Qurtubi gives it from Ali and Ibn Abbas together, and al-Baghawi calls it what is well known in the reports, adding that no one in the world drew benefit from fire that day. Al-Baghawi holds this beside Abu l-'Aliya's limit in one passage: the fires went out on that day, and upon Ibrahim kept the cold from lasting.",
            "bn": "আরেকটি বর্ণনা বলে, হুকুমের প্রভাব একটি আগুনের চেয়ে অনেক দূর গিয়েছিল। তাবারীতে ইবন আব্বাস (রাঃ) বলেন, সেদিন পৃথিবীর এমন কোনো আগুন বাকি ছিল না যা নিভে যায়নি। প্রতিটি আগুনই ভেবেছিল, হুকুমটা বুঝি তাকেই দেওয়া হয়েছে। কুরতুবী কথাটা আলী ও ইবন আব্বাস দুজনের নামে আনেন। বাগাভী একে বর্ণনাগুলোর মধ্যে সুপরিচিত কথা বলেন এবং যোগ করেন, সেদিন দুনিয়ার কেউ আগুন থেকে কোনো উপকার পায়নি। এক অনুচ্ছেদেই বাগাভী আবুল আলিয়ার সীমারেখার কথাও রাখেন: আগুনগুলো নিভেছিল সেই দিনটির জন্য, আর আলা ইবরাহীম শব্দ দুটি ঠান্ডাকে স্থায়ী হতে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "His Last Words Before",
          "bn": "আগুনে পড়ার আগের কথা"
        },
        "p": [
          {
            "en": "What did Ibrahim say as he was thrown? Ibn Kathir, writing on these verses, points to a narration of al-Bukhari from Ibn Abbas (RA). In Sahih al-Bukhari 4563 it reads whole: Allah is sufficient for us and He is the best Disposer of affairs, was said by Abraham when he was thrown into the fire; and it was said by Muhammad when they said, a great army is gathering against you, therefore fear them, but it only increased their faith and they said: Allah is sufficient for us, and He is the best Disposer of affairs.",
            "bn": "ছুড়ে ফেলার মুহূর্তে ইবরাহীম (আঃ) কী বলেছিলেন? ইবন কাসীর এ আয়াতগুলোর আলোচনায় ইবন আব্বাস (রাঃ) থেকে বুখারীর একটি বর্ণনার দিকে ইঙ্গিত করেন। সহীহ বুখারী ৪৫৬৩-এ পুরো বর্ণনাটি এরকম: হাসবুনাল্লাহু ওয়া নি'মাল ওয়াকীল, আল্লাহই আমাদের জন্য যথেষ্ট, আর তিনি কত উত্তম কর্মবিধায়ক। এ কথা ইবরাহীম বলেছিলেন যখন তাঁকে আগুনে ফেলা হয়েছিল। আর মুহাম্মাদ ﷺ বলেছিলেন যখন লোকেরা বলল, তোমাদের বিরুদ্ধে বিশাল বাহিনী জড়ো হয়েছে, তাদের ভয় করো। কিন্তু এতে তাদের ঈমান আরও বেড়ে গেল, আর তারা বলল: আল্লাহই আমাদের জন্য যথেষ্ট, আর তিনি কত উত্তম কর্মবিধায়ক।"
          },
          {
            "en": "The narration sits in al-Bukhari's Sahih, and its words are those of Ibn Abbas (RA), not a saying of the Prophet ﷺ. It ties the moment before this verse to 3:173, where the same sentence answered news of a gathered army. Ibn Kathir sets it beside a report from Shu'ayb al-Jaba'i with the same words. The order matters: the sentence came before the command to the fire, while the flames were still real to everyone there.",
            "bn": "বর্ণনাটি বুখারীর সহীহ গ্রন্থের, আর কথাগুলো ইবন আব্বাস (রাঃ)-এর, নবী ﷺ-এর নিজের উক্তি নয়। এ বর্ণনা এ আয়াতের ঠিক আগের মুহূর্তকে জুড়ে দেয় ৩:১৭৩ আয়াতের সঙ্গে, যেখানে বাহিনী জড়ো হওয়ার খবরের জবাবে একই বাক্য উচ্চারিত হয়েছিল। ইবন কাসীর এর পাশে শুআইব আল-জাবাঈর একটি বর্ণনাও রাখেন, যাতে একই কথা আছে। ক্রমটা গুরুত্বপূর্ণ। বাক্যটি এসেছিল আগুনকে হুকুম দেওয়ার আগে, যখন উপস্থিত সবার চোখে আগুন তখনও সত্যিকারের আগুন।"
          },
          {
            "en": "At-Tabari keeps other reports of what was said. In as-Suddi's account, Ibrahim raised his head to the sky and said that no one on earth worshipped Allah but him, then said, Allah is sufficient for me. Through Mu'tamir, from some of his companions who are not named, Jibril came while Ibrahim was being bound and asked whether he needed anything; he answered that he needed nothing from him. As-Suddi's account also has heaven and earth plead for him and receive a reply, which is left unquoted here as an unconfirmed report.",
            "bn": "কী বলা হয়েছিল, এ নিয়ে তাবারী আরও কিছু বর্ণনা রাখেন। সুদ্দীর বর্ণনায় ইবরাহীম (আঃ) আকাশের দিকে মাথা তুললেন, বললেন যে পৃথিবীতে আল্লাহর ইবাদাত করার মতো তিনি ছাড়া আর কেউ নেই, তারপর বললেন: আল্লাহই আমার জন্য যথেষ্ট। মু'তামিরের মাধ্যমে, তাঁর এমন কিছু সঙ্গী থেকে যাঁদের নাম বলা হয়নি, বর্ণনা আছে: তাঁকে যখন বাঁধা হচ্ছিল, জিবরীল এসে জিজ্ঞেস করলেন, কিছু লাগবে কি না। তিনি জবাব দিলেন, আপনার কাছে আমার কিছু চাওয়ার নেই। সুদ্দীর বর্ণনায় আসমান-জমিনের সুপারিশ আর তার জবাবের কথাও আছে। অনিশ্চিত বর্ণনা বলে সে অংশ এখানে উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Stories Told Around the Blaze",
          "bn": "আগুন ঘিরে গড়ে ওঠা কাহিনি"
        },
        "p": [
          {
            "en": "Around these seven words the tafsirs gather a great deal of narrative. As-Suddi, in at-Tabari and in Ibn Kathir's abridged English, describes how the people collected wood and how fierce the blaze became, and in Ibn Kathir's version the same account has him put into a catapult. None of this is in the Qur'an, and none of it is traced to the Prophet ﷺ. They are mentioned here only so the reader knows they exist, not as part of the verse.",
            "bn": "এই সাতটি শব্দকে ঘিরে তাফসীরগুলোতে অনেক কাহিনি জমেছে। সুদ্দী, তাবারীতে এবং ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে, বর্ণনা করেন লোকেরা কীভাবে কাঠ জোগাড় করেছিল আর আগুন কত ভয়াবহ হয়েছিল। ইবন কাসীরের সংস্করণে একই বর্ণনায় আছে, তাঁকে একটি নিক্ষেপ-যন্ত্রে বসানো হয়েছিল। এর কিছুই কুরআনে নেই, কিছুই নবী ﷺ পর্যন্ত পৌঁছায় না। এখানে উল্লেখ শুধু এটুকু জানাতে যে এমন বর্ণনা আছে, আয়াতের অংশ হিসেবে নয়।"
          },
          {
            "en": "The same holds for what is said of the inside of the fire. Al-Qurtubi and al-Baghawi report that he stayed there seven days, and Ma'arif al-Qur'an gives the same from some historical accounts. Several tafsirs speak of an angel of shade beside him, and al-Baghawi and al-Qurtubi tell of a king watching from a tower who then offered a great sacrifice. Al-Minhal ibn Amr has Ibrahim say that no days of his life were more pleasant; in Ibn Kathir's chain al-Minhal himself says only, I was told.",
            "bn": "আগুনের ভেতরের বর্ণনাগুলোর ব্যাপারেও একই কথা। কুরতুবী ও বাগাভী বলেন, তিনি সেখানে সাতটি দিন ছিলেন, আর মাআরিফুল কুরআনও কিছু ঐতিহাসিক বর্ণনার বরাতে একই কথা বলে। কয়েকটি তাফসীরে তাঁর পাশে ছায়ার ফেরেশতার কথা আছে। বাগাভী ও কুরতুবী শোনান এক রাজার কথা, যে উঁচু মিনার থেকে তাকিয়ে দেখছিল এবং পরে বড় এক কুরবানির প্রস্তাব দিয়েছিল। মিনহাল ইবন আমরের বর্ণনায় ইবরাহীম (আঃ) বলেন, জীবনে এর চেয়ে আরামের দিন তিনি কাটাননি। অথচ ইবন কাসীরের সনদে মিনহাল নিজেই শুধু বলেন: আমাকে জানানো হয়েছে।"
          },
          {
            "en": "Even his age is reported two ways, and al-Qurtubi keeps the difference without settling it. A Shu'ayb, whose surname the tafsirs spell differently, says Ibrahim was sixteen when he was thrown into the fire; Ibn Jurayj says he was twenty-six. Al-Qurtubi notes that ath-Tha'labi mentions the first and al-Mawardi the second, and closes with Allah knows best. The verse itself gives no age, no number of days and no king's name. It gives a command and a name, and al-Qurtubi's restraint at the edges is a fair model for the reader.",
            "bn": "এমনকি তাঁর বয়স নিয়েও দুই রকম বর্ণনা আছে, আর কুরতুবী মীমাংসা না করে মতভেদটা রেখে দেন। শুআইব নামের এক বর্ণনাকারী, তাফসীরগুলোতে যাঁর পদবির বানান একেক রকম, বলেন আগুনে নিক্ষেপের সময় ইবরাহীম (আঃ)-এর বয়স ছিল ষোলো। ইবন জুরাইজ বলেন, ছাব্বিশ। কুরতুবী জানান, প্রথম মতটি সা'লাবী উল্লেখ করেছেন, দ্বিতীয়টি মাওয়ার্দী, তারপর শেষ করেন আল্লাহু আ'লাম বলে। আয়াত নিজে কোনো বয়স দেয় না, দিনের হিসাব দেয় না, কোনো রাজার নামও নেয় না। দেয় একটি হুকুম আর একটি নাম। কিনারার এসব বিষয়ে কুরতুবীর এই সংযম পাঠকের জন্যও ভালো আদর্শ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Plotters Made the Losers",
          "bn": "চক্রান্তকারীরাই হলো ক্ষতিগ্রস্ত"
        },
        "p": [
          {
            "en": "The verse that follows names the result from the other side: they intended a plot against him, and We made them the greatest losers (21:70). Ibn Kathir's abridged English reads it plainly: they were defeated and humiliated, because they had plotted against the Prophet of Allah, and Allah saved him from the fire. The same scene is told again in 29:24, where the people's answer is kill him or burn him, and in 37:97 and 37:98, where they build a structure and cast him into the blaze. In 29:24 Allah's rescue is stated outright; in 37:98, as in 21:70, the plotters are the ones brought low.",
            "bn": "পরের আয়াত ফলাফলটা বলে অন্য পক্ষের দিক থেকে: তারা তাঁর বিরুদ্ধে চক্রান্ত করতে চেয়েছিল, কিন্তু আমি তাদেরকেই সবচেয়ে ক্ষতিগ্রস্ত করলাম (২১:৭০)। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একে সরলভাবে পড়ে: তারা পরাজিত ও অপমানিত হলো, কারণ তারা আল্লাহর নবীর বিরুদ্ধে চক্রান্ত করেছিল, আর আল্লাহ তাঁকে আগুন থেকে বাঁচালেন। একই দৃশ্য আবার আসে ২৯:২৪ আয়াতে, যেখানে জাতির জবাব ছিল, তাকে হত্যা করো অথবা পুড়িয়ে দাও। আসে ৩৭:৯৭ ও ৩৭:৯৮ আয়াতেও, যেখানে তারা একটি কাঠামো বানিয়ে তাঁকে আগুনে ফেলে। ২৯:২৪ আয়াতে আল্লাহর উদ্ধারের কথা সরাসরি বলা আছে। আর ৩৭:৯৮ আয়াতে, ২১:৭০ আয়াতের মতোই, নিচু হয় চক্রান্তকারীরাই।"
          },
          {
            "en": "This needs saying plainly. The verse describes what one people did to one prophet, and what Allah did in answer, as the Qur'an tells it. It licenses nothing against any living person or community, and it gives no one the right to treat today's opponents as that crowd, or to call down their fate on anyone. The people of the story chose force when argument failed. A reader who answers disagreement with contempt or harm has stepped toward their side of the story, not toward Ibrahim's.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। কুরআন যেভাবে বলেছে, আয়াতটি সেভাবেই বর্ণনা করে একটি জাতি একজন নবীর সঙ্গে কী করেছিল, আর জবাবে আল্লাহ কী করেছিলেন। বর্তমানের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের প্রতিপক্ষকে সেই ভিড়ের মতো গণ্য করার, কিংবা কারও উপর তাদের পরিণতি কামনা করার অধিকারও কাউকে দেয় না। কাহিনির লোকেরা যুক্তিতে হেরে শক্তির পথ বেছে নিয়েছিল। যে পাঠক মতভেদের জবাব দেয় অবজ্ঞা বা আঘাত দিয়ে, সে কাহিনির ওদের দিকেই এক পা এগোল, ইবরাহীম (আঃ)-এর দিকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Fire Is Ours",
          "bn": "আগুন যখন আমাদের সামনে"
        },
        "p": [
          {
            "en": "This verse is a sign given to a prophet, and it promises no believer that fire will not burn. What the verse teaches every reader is the order of command: the fire was addressed, and it obeyed. Whatever stands in front of us, a threat, an illness, a crowd that has already decided, is not the last word in its own right. It too stands under the One who said qulna.",
            "bn": "এ আয়াত একজন নবীকে দেওয়া নিদর্শন। আগুন কোনো মুমিনকে পোড়াবে না, এমন প্রতিশ্রুতি এতে নেই। প্রত্যেক পাঠককে আয়াতটি যা শেখায় তা হলো হুকুমের ক্রম: আগুনকে সম্বোধন করা হলো, আর আগুন মেনে নিল। আমাদের সামনে যা-ই দাঁড়িয়ে থাকুক, কোনো হুমকি, কোনো অসুখ, কিংবা আগেই সিদ্ধান্ত নিয়ে ফেলা কোনো ভিড়, নিজের জোরে কোনোটাই শেষ কথা নয়। সেটাও তাঁরই অধীনে, যিনি বলেছিলেন কুলনা।"
          },
          {
            "en": "So the practice the verse leaves is the sentence Ibrahim said before it, not a hope that every danger will vanish: Allah is sufficient, and He is the best Disposer of affairs. It is said while the fire is still fire. And the verse's own words suggest a second practice. Coolness and safety were what Allah gave a man surrounded by hatred; we cannot command flames, but we can be a little coolness and safety for someone standing in theirs, by our words, our presence and our refusal to join the crowd.",
            "bn": "তাই আয়াতটি যে আমল রেখে যায়, তা প্রতিটি বিপদ উবে যাওয়ার আশা নয়। সেটা হলো আগুনের আগে ইবরাহীম (আঃ)-এর বলা বাক্য: আল্লাহই যথেষ্ট, আর তিনি কত উত্তম কর্মবিধায়ক। কথাটা বলা হয় আগুন যখনও আগুন। আয়াতের নিজের শব্দ আরেকটি আমলের দিকেও ইশারা করে। ঘৃণায় ঘেরা একজন মানুষকে আল্লাহ দিয়েছিলেন শীতলতা আর নিরাপত্তা। আমরা আগুনকে হুকুম দিতে পারি না। কিন্তু কেউ নিজের আগুনে দাঁড়িয়ে থাকলে আমরা তার জন্য একটু শীতলতা আর নিরাপত্তা হতে পারি: কথা দিয়ে, পাশে থেকে, আর ভিড়ের সঙ্গে গলা না মিলিয়ে।"
          }
        ]
      }
    ]
  },
  "21:72": {
    "sections": [
      {
        "h": {
          "en": "After the Fire, a Gift",
          "bn": "আগুনের পর এক দান"
        },
        "p": [
          {
            "en": "The verse arrives on the far side of an ordeal. Just before it, a fire kindled to burn Ibrahim (AS) was commanded to be coolness and safety (21:69), the plot laid against him collapsed on its authors (21:70), and he was carried out with Lut (AS) to a land Allah had blessed (21:71). As-Sadi anchors this giving to that very moment: We gave him Ishaq, he writes, when he had withdrawn from his people. The gift is the sequel to the loss.",
            "bn": "এই আয়াত আসে এক কঠিন পরীক্ষা পার হওয়ার পর। ঠিক আগেই তাঁকে পোড়াতে জ্বালানো আগুনকে হুকুম দেওয়া হয়েছিল শীতল ও নিরাপদ হয়ে যেতে (২১:৬৯)। তাঁর বিরুদ্ধে পাতা ফাঁদ উল্টে পড়েছিল যারা পেতেছিল তাদের উপরেই (২১:৭০)। আর তাঁকে লূত (আঃ)-সহ বের করে নিয়ে যাওয়া হয়েছিল এমন এক দেশে, যাকে আল্লাহ বরকতময় করেছেন (২১:৭১)। সা'দী এই দানকে ঠিক সেই মুহূর্তের সঙ্গে জুড়ে দেন। তিনি লেখেন, ইবরাহীম (আঃ) যখন নিজের জাতিকে ছেড়ে সরে এলেন, তখন আমি তাঁকে ইসহাক দিলাম। হারানোর পরেই এল এই দান।"
          },
          {
            "en": "Ibn Kathir, in the abridged commentary, reads the same sequence: Allah saved Ibrahim from the fire lit by his people, brought him out from among them, and set him migrating to the sacred land of Ash-Sham. A man had walked away from a whole nation for the sake of one truth, and had walked away childless and old. What comes next is not a throne or an army. It is a son, then a grandson, and a single word for the surplus.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত তাফসীরেও ঘটনার ধারা একই। আল্লাহ ইবরাহীম (আঃ)-কে তাঁর জাতির জ্বালানো আগুন থেকে রক্ষা করলেন, তাদের মধ্য থেকে বের করে আনলেন, আর হিজরত করিয়ে পাঠালেন শামের পবিত্র ভূমিতে। একটি সত্যের জন্য একজন মানুষ গোটা এক জাতিকে ছেড়ে এলেন, আর এলেন নিঃসন্তান ও বৃদ্ধ অবস্থায়। এরপর যা আসে তা কোনো সিংহাসন নয়, কোনো সৈন্যদল নয়। আসে এক ছেলে, তারপর এক পৌত্র, আর সেই বাড়তিটুকুর জন্য একটিমাত্র শব্দ।"
          },
          {
            "en": "As-Sadi fills in why the gift reads as surplus. It came, he notes, after Ibrahim (AS) had grown old and his wife was barren, so that the angels' glad tidings of Ishaq broke into a closed situation. A son at that point was already past the ordinary course of things; a grandson named in the same breath was further still. The verse hands abundance to a house that had, by every human measure, run out of time.",
            "bn": "কেন এই দানকে বাড়তি বলে পড়া হয়, সা'দী তা খুলে বলেন। তিনি জানান, এ এসেছিল যখন ইবরাহীম (আঃ) বৃদ্ধ হয়ে গেছেন আর তাঁর স্ত্রী ছিলেন বন্ধ্যা, তাই ইসহাকের সুসংবাদ নিয়ে ফেরেশতাদের আসা যেন এক বন্ধ দরজায় আলো ঢুকল। সে বয়সে একটি ছেলে হওয়াই ছিল স্বাভাবিক নিয়মের বাইরে। আর একই নিঃশ্বাসে পৌত্রের নাম বলা তো আরও দূরের কথা। মানুষের সব হিসাবে যে ঘরের সময় ফুরিয়ে গিয়েছিল, আয়াত সেই ঘরে ঢেলে দেয় প্রাচুর্য।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight of Nafila",
          "bn": "নাফিলা শব্দের ভার"
        },
        "p": [
          {
            "en": "Nafila is the hinge of the verse, and the commentators begin with the word itself. Ma'arif al-Qur'an says it originally means extra. At-Tabari defines it as al-fadl min ash-shay, the surplus of a thing that reaches a man from wherever it comes. Al-Qurtubi glosses it simply as ziyada, an increase. Before it names any person, the word names a category: something over and above the reckoned amount, given without being owed.",
            "bn": "নাফিলা শব্দটাই এ আয়াতের মূল চাবি, আর তাফসীরকারেরাও শুরু করেন শব্দটা দিয়েই। মাআরিফুল কুরআন বলে, এর মূল অর্থ বাড়তি। তাবারীর সংজ্ঞা: আল-ফাদল মিন আশ-শাই, অর্থাৎ কোনো কিছুর উদ্বৃত্ত, যা যেখান থেকেই হোক মানুষের কাছে এসে পৌঁছায়। কুরতুবী সোজা কথায় বলেন যিয়াদা, মানে বৃদ্ধি। কোনো ব্যক্তির নাম নেওয়ার আগে শব্দটা একটা ধরন বুঝিয়ে দেয়: হিসাবের চেয়ে বেশি কিছু, যা পাওনা না থাকলেও দেওয়া হয়।"
          },
          {
            "en": "Al-Qurtubi draws out why the word fits here on two counts. Ibrahim (AS) had prayed regarding Ishaq, he notes, and Yaqub was added without any prayer at all — so Yaqub was nafila, a surplus over what had been asked. And, he adds, a grandson is called nafila in the language anyway, because he is an increase beyond the child. Either way the word points past the thing requested to a thing thrown in.",
            "bn": "কুরতুবী দেখান, দুই দিক থেকেই শব্দটা এখানে খাপ খায়। তিনি বলেন, ইবরাহীম (আঃ) দোয়া করেছিলেন ইসহাককে ঘিরে, আর ইয়াকুব যোগ হলেন কোনো দোয়া ছাড়াই। তাই ইয়াকুব ছিলেন নাফিলা, যা চাওয়া হয়েছিল তার ওপরে বাড়তি। তিনি আরও বলেন, ভাষাতেই পৌত্রকে নাফিলা বলা হয়, কারণ সে সন্তানের ওপরে একটা বাড়তি। যেভাবেই দেখা হোক, শব্দটা চাওয়া জিনিসকে ছাড়িয়ে ইঙ্গিত করে সেই জিনিসের দিকে, যা সঙ্গে জুড়ে দেওয়া হয়েছে।"
          },
          {
            "en": "The word carries this sense from its root. Nafila belongs with nafl, what a person does or receives over and above the required amount — the voluntary prayer beyond the obligatory ones bears the same name. Applied here it keeps that flavour: not the denial of any debt owed to Ibrahim, but a giving that stood outside every account, freely added on top. Whether it lands on the grandson or on both sons, it marks the register of grace, not of wages.",
            "bn": "এই অর্থ শব্দটা পেয়েছে তার মূল থেকেই। নাফিলা আর নফল একই মূলের শব্দ। নফল মানে, ফরজের চেয়ে বেশি যা মানুষ করে বা পায়। ফরজ নামাজের বাইরে যে নামাজ মানুষ নিজের ইচ্ছায় পড়ে, তার নামও তো নফল। এখানেও শব্দটার সেই আমেজ রয়ে গেছে। এর মানে এই নয় যে ইবরাহীম (আঃ)-এর পাওনা কিছু অস্বীকার করা হলো, বরং এ এমন দান, যা সব হিসাবের বাইরে, খুশি হয়ে উপরি দেওয়া। নাফিলা পৌত্রকে বোঝাক বা দুই ছেলেকে, শব্দটা মজুরির খাতায় নয়, অনুগ্রহের খাতায় লেখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Grandson, or Both Sons",
          "bn": "পৌত্র, নাকি দুই ছেলে"
        },
        "p": [
          {
            "en": "On whom the word lands, the early authorities split. One group reads nafila as Yaqub in particular: the extra is the grandson. At-Tabari carries this from Ibn Abbas and Qatada, and Ibn Kathir adds al-Hakam bin Uyayna, all glossing nafila as walad al-walad, the son's son. Ibrahim (AS) was given Ishaq as his child, and Yaqub, Ishaq's child, as the surplus. Al-Baghawi names Ubayy bin Kab and Abu Zayd on the same side.",
            "bn": "নাফিলা শব্দটা কাকে বোঝায়, তা নিয়ে আগেকার আলেমরা দুই ভাগে বিভক্ত। এক দলের মতে, নাফিলা বিশেষভাবে ইয়াকুব, অর্থাৎ বাড়তি দানটা হলো পৌত্র। তাবারী এ মত এনেছেন ইবন আব্বাস ও কাতাদা থেকে, আর ইবন কাসীর এর সঙ্গে হাকাম ইবন উয়ায়নার নাম যোগ করেছেন। তাঁরা সবাই নাফিলার অর্থ করেন ওয়ালাদুল ওয়ালাদ, মানে ছেলের ছেলে। ইবরাহীম (আঃ)-কে ইসহাক দেওয়া হলো সন্তান হিসেবে, আর ইসহাকের সন্তান ইয়াকুবকে দেওয়া হলো বাড়তি হিসেবে। বাগাভীও এই পক্ষে উবাই ইবন কাব ও আবু যায়দের নাম উল্লেখ করেন।"
          },
          {
            "en": "A second group reads nafila as the gift itself, covering both sons. At-Tabari cites Ata and Mujahid, who gloss it as atiyya, a bestowal; al-Baghawi reports al-Hasan and ad-Dahhak reading it as fadl, a grace. On this view Ishaq and Yaqub together were a favour from Allah, given freely to Ibrahim, and nafila describes the manner of the giving rather than singling out the grandson.",
            "bn": "দ্বিতীয় দলের মতে নাফিলা মানে দানটাই, আর তা দুই ছেলেকেই শামিল করে। তাবারী আতা ও মুজাহিদের মত আনেন: এর অর্থ আতিয়্যা, মানে দান। বাগাভী হাসান ও দাহহাক থেকে আনেন: এর অর্থ ফাদল, মানে অনুগ্রহ। এই মতে ইসহাক ও ইয়াকুব দুজনেই আল্লাহর অনুগ্রহ, যা তিনি উদার হাতে ইবরাহীম (আঃ)-কে দিয়েছেন। নাফিলা শব্দটা এখানে পৌত্রকে আলাদা করে দেখায় না, বরং দানটা কেমন ছিল তা বলে।"
          },
          {
            "en": "Both camps reach for the same neighbouring verse. When the glad tidings first came, the Qur'an had paired them: We gave her good news of Ishaq, and after Ishaq, Yaqub (11:71). Ibn Kathir and as-Sadi both cite it here, because it already places the grandson within the same gift as the son. The line of descent was announced from the first, before either child had yet come.",
            "bn": "দুই পক্ষই দলিল হিসেবে কাছের একই আয়াত টেনে আনেন। সুসংবাদ যখন প্রথম আসে, কুরআন তখনই দুজনের কথা একসঙ্গে বলেছিল: আমি তাকে ইসহাকের সুসংবাদ দিলাম, আর ইসহাকের পরে ইয়াকুবের (১১:৭১)। ইবন কাসীর ও সা'দী দুজনেই এখানে আয়াতটি উল্লেখ করেন, কারণ এটি পৌত্রকে আগেই ছেলের সঙ্গে একই দানের মধ্যে রেখে দেয়। বংশধারার ঘোষণা এসেছিল একেবারে শুরুতেই, দুই সন্তানের কেউ জন্মানোর আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Leaves It Open",
          "bn": "তাবারী রায় দেননি"
        },
        "p": [
          {
            "en": "At-Tabari, having laid both readings out, declines to choose between them. Nafila, he says, is the surplus that reaches a man from any source, and both of Ibrahim's descendants, Ishaq and Yaqub, were a grace from Allah and a gift bestowed on him. It is allowable, he writes, that the word means both were given as nafila, and allowable that it means Yaqub alone; no proof shows which is intended, so nothing is better than to say what Allah said.",
            "bn": "তাবারী দুটি মতই তুলে ধরেন, কিন্তু কোনোটিকে বেছে নেন না। তিনি বলেন, নাফিলা মানে বাড়তি পাওয়া, যেখান থেকেই তা মানুষের হাতে আসুক। আর ইবরাহীম (আঃ)-এর দুই বংশধর ইসহাক ও ইয়াকুব দুজনেই ছিলেন আল্লাহর অনুগ্রহ, তাঁকে দেওয়া দান। তিনি লেখেন, শব্দটার অর্থ হতে পারে দুজনকেই নাফিলা হিসেবে দেওয়া হয়েছে, আবার হতে পারে কেবল ইয়াকুবকে। কোনটা উদ্দেশ্য, তার কোনো প্রমাণ নেই। তাই আল্লাহ যা বলেছেন, সেটুকু বলাই সবচেয়ে ভালো।"
          },
          {
            "en": "This is not indecision but restraint. Where the wording carries two sound meanings and revelation does not settle the point, at-Tabari holds them both rather than manufacture a preference. For a reader the effect is not confusion but width: the verse can be heard as a grandson thrown in beyond a son, or as a whole line given as unearned grace, and the tradition keeps its door open on both.",
            "bn": "এটা দোটানা নয়, সংযম। শব্দে যখন দুটি সঠিক অর্থের সুযোগ থাকে আর ওহিতে বিষয়টার মীমাংসা নেই, তখন তাবারী জোর করে একটাকে প্রাধান্য না দিয়ে দুটোকেই রাখেন। পাঠকের জন্য এতে বিভ্রান্তি আসে না, বরং পরিসর বাড়ে। আয়াতটা এভাবে শোনা যায়: ছেলের ওপর বাড়তি এক পৌত্র। আবার এভাবেও: অর্জন ছাড়াই পাওয়া গোটা এক বংশধারা। আমাদের পূর্বসূরিরা দুটো অর্থের পথই খোলা রেখেছেন।"
          },
          {
            "en": "And the split, in the end, does not divide the meaning so much as double it. If nafila is Yaqub, the gift is a generation beyond the one asked for; if it is both sons, the whole descent is unearned favour. Either way the verse is measuring the same distance — between what a servant may request and what a generous Lord may add. The disagreement is over the address of the surplus, not over whether there was one.",
            "bn": "শেষ পর্যন্ত এই মতভেদ অর্থকে ভাগ করে না, বরং দ্বিগুণ করে। নাফিলা যদি ইয়াকুব হন, তবে দানটা চাওয়ার চেয়েও এক প্রজন্ম বেশি। আর যদি দুই ছেলেই হন, তবে গোটা বংশধারাই অর্জন ছাড়া পাওয়া অনুগ্রহ। যেভাবেই পড়ি, আয়াত একই দূরত্ব মাপছে: বান্দা যা চাইতে পারে, আর দয়ালু রব তার সঙ্গে যা যোগ করে দিতে পারেন। মতভেদ শুধু এই নিয়ে যে বাড়তিটুকু কার ভাগে পড়েছে, বাড়তি ছিল কি না তা নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "More Than He Asked",
          "bn": "যা চেয়েছিলেন তার বেশি"
        },
        "p": [
          {
            "en": "The strongest thread tying the word to the story is the prayer behind it. Abd ar-Rahman bin Zayd bin Aslam, cited by both at-Tabari and Ibn Kathir, reads it this way: Ibrahim (AS) asked for one, saying My Lord, grant me one of the righteous (37:100); so Allah gave him Ishaq, and added Yaqub as nafila. Al-Qurtubi builds the same case — the prayer was made regarding Ishaq, and Yaqub came with no prayer at all.",
            "bn": "শব্দটাকে কাহিনির সঙ্গে সবচেয়ে শক্ত করে বাঁধে এর পেছনের দোয়া। আবদুর রহমান ইবন যায়দ ইবন আসলাম এভাবেই ব্যাখ্যা করেন, আর তাবারী ও ইবন কাসীর দুজনেই তাঁর কথা এনেছেন। ইবরাহীম (আঃ) চেয়েছিলেন একজনকে। তিনি বলেছিলেন, হে আমার রব, আমাকে এক সৎকর্মশীল সন্তান দান করুন (৩৭:১০০)। আল্লাহ তাঁকে দিলেন ইসহাককে, আর নাফিলা হিসেবে বাড়তি দিলেন ইয়াকুবকে। কুরতুবীও একই কথা বলেন: দোয়াটা ছিল ইসহাককে নিয়ে, ইয়াকুব এসেছেন কোনো দোয়া ছাড়াই।"
          },
          {
            "en": "Read so, the verse frames a particular kind of answer. A man asks for a single righteous child, names nothing beyond that, and receives the child and then a second generation he never thought to request. The request is honoured to its letter and then overrun. Nafila is the name the Qur'an gives to the margin between what was asked and what was actually sent.",
            "bn": "এভাবে পড়লে আয়াতটা এক বিশেষ ধরনের সাড়ার ছবি আঁকে। একজন মানুষ চাইলেন শুধু একটি সৎকর্মশীল সন্তান, এর বেশি কিছু বললেন না। পেলেন সেই সন্তান, তারপর আরও এক প্রজন্ম, যা চাওয়ার কথা তাঁর মনেও আসেনি। চাওয়াটা পুরোপুরি পূরণ হলো, তারপর তাকেও ছাড়িয়ে গেল। যা চাওয়া হয়েছিল আর আসলে যা পাঠানো হলো, এই দুইয়ের মাঝের বাড়তিটুকুর নামই কুরআনে নাফিলা।"
          },
          {
            "en": "There is a discipline in that for anyone who prays. Ibrahim (AS) named his need exactly — one righteous child — and did not try to script the whole of the answer. What he could not have asked for, a grandson and a line, was precisely what came as nafila. The lesson the commentators draw is not to inflate the request but to trust the Giver, who honours the letter of the prayer and then reaches past it.",
            "bn": "যে দোয়া করে, তার জন্য এখানে একটা শিক্ষা আছে। ইবরাহীম (আঃ) নিজের প্রয়োজনটা ঠিক ঠিক বললেন: একটি সৎকর্মশীল সন্তান। গোটা উত্তরটা তিনি নিজে সাজিয়ে দিতে যাননি। যা তিনি চাইতেই পারতেন না, এক পৌত্র আর এক বংশধারা, ঠিক তা-ই এলো নাফিলা হয়ে। তাফসীরকারেরা এ থেকে যে শিক্ষা নেন তা হলো: চাওয়াকে ফুলিয়ে-ফাঁপিয়ে বড় করা নয়, বরং দাতার ওপর ভরসা রাখা। তিনি দোয়ার কথাটুকু পূরণ করেন, তারপর তারও বেশি দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "And All Were Made Righteous",
          "bn": "সবাইকে করা হলো সৎকর্মশীল"
        },
        "p": [
          {
            "en": "The verse does not end with the giving; it says what the given ones became. And all of them, kullan, We made righteous. At-Tabari fixes the reference of kullan as the three named across the giving — Ibrahim, Ishaq and Yaqub — and reads salihin as those who act by obedience to Allah and keep clear of what He forbade. The gift was not merely that they arrived; it was that they were made good.",
            "bn": "আয়াত দান দিয়েই শেষ হয় না, যাঁদের দেওয়া হলো তাঁরা কেমন হলেন সেটাও বলে: আর তাদের প্রত্যেককে, কুল্লান, আমি সৎকর্মশীল করেছি। তাবারীর মতে কুল্লান বলতে এই দানের প্রসঙ্গে যাঁদের নাম এসেছে সেই তিনজন: ইবরাহীম, ইসহাক ও ইয়াকুব (আঃ)। আর সালিহীন মানে তাঁরা, যাঁরা আল্লাহর আনুগত্যে চলেন আর তিনি যা নিষেধ করেছেন তা থেকে দূরে থাকেন। দান শুধু এটুকু নয় যে তাঁরা এলেন; দান এই যে তাঁদের নেককার বানানো হলো।"
          },
          {
            "en": "As-Sadi reads that righteousness as a double fidelity: they stood by the rights owed to Allah and the rights owed to His servants. Ibn Kathir keeps it plain — both of them were people of good and of righteousness. Al-Muyassar folds it into the same breath as the giving: each of Ibrahim, Ishaq and Yaqub, Allah made righteous and obedient to Him. The lineage was not only continued; it was made sound.",
            "bn": "সা'দী এই সৎকর্মশীলতাকে দেখেন দুই দিকের বিশ্বস্ততা হিসেবে: তাঁরা আল্লাহর হকও আদায় করেছেন, তাঁর বান্দাদের হকও। ইবন কাসীর সোজা কথায় বলেন, দুজনেই ছিলেন ভালো ও নেককার মানুষ। মুয়াসসার দানের কথার সঙ্গেই এটা বলে দেয়: ইবরাহীম, ইসহাক ও ইয়াকুব (আঃ), প্রত্যেককেই আল্লাহ সৎকর্মশীল ও নিজের অনুগত বানিয়েছেন। বংশধারা শুধু টিকেই থাকেনি, খাঁটিও হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Work Their Goodness Is",
          "bn": "তাঁদের সততা কার হাতে গড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi pauses on the verb We made them righteous and draws a point of doctrine from it. Their being made righteous, he writes, is realised by Allah's creating uprightness and obedience in them, and by His creating in them the power to obey; and then whatever the servant earns is itself created by Allah. The goodness of these three is traced, in his reading, straight back to the Giver himself.",
            "bn": "আমি তাদের সৎকর্মশীল করেছি, এই ক্রিয়াটায় এসে কুরতুবী থামেন এবং এখান থেকে আকীদার একটা কথা বের করেন। তিনি লেখেন, তাঁদের সৎকর্মশীল হওয়া মানে আল্লাহ তাঁদের মধ্যে সততা ও আনুগত্য সৃষ্টি করেছেন, আর আনুগত্যের সামর্থ্যও সৃষ্টি করেছেন। তারপর বান্দা যা অর্জন করে, তা-ও আল্লাহরই সৃষ্টি। তাঁর ব্যাখ্যায় এই তিনজনের ভালো হওয়ার মূল সোজা গিয়ে পৌঁছায় দাতার কাছেই।"
          },
          {
            "en": "This closes a circle the verse had opened. If the sons were nafila, an unearned surplus, then so, on al-Qurtubi's reading, was their righteousness — not a return they paid on the gift but a further reach of it. The phrasing supports him: the Qur'an does not say they became righteous but that We made them righteous. The Giver's hand is on the character as much as on the birth.",
            "bn": "আয়াত যে বৃত্তটা শুরু করেছিল, এখানে এসে তা পূর্ণ হয়। ছেলেরা যদি নাফিলা হন, অর্থাৎ অর্জন ছাড়া পাওয়া বাড়তি দান, তবে কুরতুবীর ব্যাখ্যায় তাঁদের সৎকর্মশীলতাও তাই। এটা দানের বিনিময়ে তাঁদের শোধ করা কিছু নয়, বরং সেই দানেরই আরও বিস্তার। আয়াতের ভাষাও তাঁর পক্ষে। কুরআন বলেনি যে তাঁরা সৎকর্মশীল হয়ে গেলেন, বলেছে: আমি তাদের সৎকর্মশীল করেছি। জন্মের ওপর যেমন, চরিত্রের ওপরও তেমনি দাতার হাত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Line Left Behind",
          "bn": "রেখে যাওয়া এক বংশধারা"
        },
        "p": [
          {
            "en": "As-Sadi lets the eye travel down the line the verse begins. Yaqub, he notes, is Israel, from whom came a great nation. A childless man leaving his people is, in the space of one verse, handed not a single lifetime's comfort but a descent that would carry his faith for generations. The nafila was not a keepsake; it was a beginning that reached far past the one who first received it.",
            "bn": "আয়াত যে বংশধারার সূচনা করে, সা'দী তার দিকে আরও সামনে তাকান। তিনি মনে করিয়ে দেন, ইয়াকুব (আঃ)-ই ইসরাঈল, যাঁর থেকে এসেছে এক বিরাট জাতি। এক নিঃসন্তান মানুষ নিজের জাতি ছেড়ে যাচ্ছেন। আর একটি আয়াতের মধ্যেই তাঁকে দেওয়া হচ্ছে এক জীবনের সান্ত্বনা নয়, এমন এক বংশধারা যা প্রজন্মের পর প্রজন্ম তাঁর দ্বীন বয়ে নেবে। নাফিলা কোনো স্মৃতিচিহ্ন ছিল না। ছিল এক সূচনা, যা প্রথম যিনি পেয়েছিলেন তাঁকে ছাড়িয়ে বহু দূর গেছে।"
          },
          {
            "en": "For a reader the verse holds two mercies at once. The first is that an answered prayer can run past its own wording, so that what arrives is larger than what was named — Ishaq asked for, Yaqub added. The second, and the greater, is buried in three words: We made them righteous. The worth of the gift was not its size but its soundness, that those who came were made good.",
            "bn": "পাঠকের জন্য আয়াতটায় একসঙ্গে দুটি রহমত আছে। প্রথমটা: কবুল হওয়া দোয়া নিজের শব্দকেও ছাড়িয়ে যেতে পারে, ফলে যা আসে তা চাওয়ার চেয়ে বড়। চাওয়া হয়েছিল ইসহাককে, সঙ্গে যোগ হলেন ইয়াকুব। দ্বিতীয়টা, আর সেটাই বড়, লুকিয়ে আছে আয়াতের তিনটি শব্দে: আমি তাদের সৎকর্মশীল করেছি। দানের মূল্য তার আকারে নয়, তার খাঁটিত্বে। যাঁরা এলেন, তাঁদের নেককার বানানো হলো।"
          },
          {
            "en": "It is worth saying plainly what the sources do not supply. None of the commentaries consulted here attaches a sound, verse-specific hadith to 21:72; its meaning rests on the Qur'an's own wording, the neighbouring verse of the glad tidings (11:71), and the readings of the early authorities. That is enough. The verse asks to be received, not proven — a gift acknowledged, and a prayer that the ones who come after us be made righteous too.",
            "bn": "সূত্রগুলোতে যা নেই, তা সোজাসুজি বলে দেওয়া ভালো। এখানে দেখা কোনো তাফসীরই ২১:৭২-এর সঙ্গে নির্দিষ্টভাবে এই আয়াত নিয়ে কোনো সহীহ হাদিস জুড়ে দেয়নি। এর অর্থ দাঁড়িয়ে আছে কুরআনের নিজের শব্দের ওপর, পাশের সুসংবাদের আয়াতের ওপর (১১:৭১), আর প্রথম যুগের আলেমদের ব্যাখ্যার ওপর। এটুকুই যথেষ্ট। আয়াতটা প্রমাণ করার জিনিস নয়, গ্রহণ করার জিনিস। এক দানকে স্বীকার করা, আর এই দোয়া করা যে আমাদের পরে যারা আসবে, তাদেরও যেন সৎকর্মশীল বানানো হয়।"
          }
        ]
      }
    ]
  },
  "21:73": {
    "sections": [
      {
        "h": {
          "en": "From Gift to Leadership",
          "bn": "দান থেকে নেতৃত্বে"
        },
        "p": [
          {
            "en": "The verse continues a list of favours. Ibrahim (AS) has been delivered from the fire (21:69), brought with Lut (AS) to the blessed land (21:71), and given Ishaq (AS) and Ya'qub (AS), each made righteous (21:72). Now comes a gift of another order. Wa-ja'alnahum a'immatan yahduna bi-amrina: and We made them leaders who guide by Our command. Four things follow in fifteen Arabic words: a rank, a mandate, a revelation of deeds, and a closing description of who these men were before Allah.",
            "bn": "আয়াতটি একের পর এক অনুগ্রহের তালিকা এগিয়ে নেয়। ইবরাহীম (আঃ) আগুন থেকে রক্ষা পেয়েছেন (২১:৬৯), লূত (আঃ)-কে সঙ্গে নিয়ে পৌঁছেছেন বরকতময় ভূমিতে (২১:৭১), আর পেয়েছেন ইসহাক (আঃ) ও ইয়াকুব (আঃ)-কে, যাঁদের প্রত্যেককে সৎকর্মশীল বানানো হয়েছে (২১:৭২)। এবার আসে ভিন্ন স্তরের এক দান। ওয়া জাআলনাহুম আইম্মাতান ইয়াহদূনা বিআমরিনা: আর আমি তাঁদের বানালাম নেতা, যাঁরা আমার নির্দেশে পথ দেখান। মাত্র পনেরোটি আরবি শব্দে চারটি কথা আসে। একটি মর্যাদা, একটি দায়িত্ব, আমলের ওহী, আর শেষে আল্লাহর কাছে এই মানুষগুলো কেমন ছিলেন তার বিবরণ।"
          },
          {
            "en": "Who are they? At-Tabari names them in his paraphrase: We made Ibrahim, Ishaq and Ya'qub imams. Al-Muyassar names the same three. Neither adds Lut (AS), whose own gifts of judgement and knowledge open the very next verse (21:74), so the commentators fetched here leave him to his own passage. As-Sa'di ties the verse to the one before it. He opens with min salahihim, of their righteousness: part of what it meant that Allah made them righteous was that He made them leaders guiding by His command.",
            "bn": "তাঁরা কারা? তাবারী তাঁর ব্যাখ্যায় নাম বলে দেন: আমি ইবরাহীম, ইসহাক ও ইয়াকুবকে ইমাম বানালাম। মুয়াসসারও এই তিনজনের নাম নেয়। দুজনের কেউই এখানে লূত (আঃ)-কে যোগ করেননি। তাঁর নিজের বিচারশক্তি ও জ্ঞানের দান শুরু হয় ঠিক পরের আয়াতে (২১:৭৪)। তাই এখানে যে তাফসীরগুলো দেখা হয়েছে, সেগুলো তাঁর কথা তাঁর নিজের অংশের জন্য রেখে দেয়। সা'দী আয়াতটিকে আগের আয়াতের সঙ্গে জুড়ে দেন। তিনি শুরু করেন মিন সালাহিহিম দিয়ে, অর্থাৎ তাঁদের সৎকর্মশীলতারই অংশ। আল্লাহ তাঁদের সৎ বানিয়েছিলেন, আর সেই সততার একটি রূপ হলো তাঁর নির্দেশে পথ দেখানোর নেতৃত্ব।"
          }
        ]
      },
      {
        "h": {
          "en": "Followed in What Is Good",
          "bn": "কল্যাণে যাঁদের অনুসরণ"
        },
        "p": [
          {
            "en": "An imam, in every commentary read here, is first of all someone others follow. At-Tabari says they were made imams who are followed in good, in obedience to Allah, in keeping His command and His prohibition, imitated and followed in it. He brings Qatadah, by his chain: Allah made them imams who are imitated in the affair of Allah. Al-Qurtubi calls them ru'asa', heads, imitated in good deeds and acts of obedience. Al-Baghawi has followed in good; Ibn Kathir, examples to be followed; al-Muyassar, a model for people.",
            "bn": "এখানে পড়া প্রতিটি তাফসীরে ইমাম মানে সবার আগে এমন মানুষ, যাঁকে অন্যরা অনুসরণ করে। তাবারী বলেন, তাঁদের এমন ইমাম বানানো হয়েছিল যাঁদের অনুসরণ করা হয় কল্যাণে, আল্লাহর আনুগত্যে, তাঁর আদেশ ও নিষেধ মানায়। মানুষ এসবে তাঁদের দেখে চলে, তাঁদের পেছনে হাঁটে। নিজের সনদে তিনি কাতাদার কথা আনেন: আল্লাহ তাঁদের এমন ইমাম বানিয়েছেন, আল্লাহর বিষয়ে যাঁদের অনুকরণ করা হয়। কুরতুবী তাঁদের বলেন রুআসা, অর্থাৎ প্রধান, যাঁদের দেখে মানুষ ভালো কাজ ও আনুগত্যের আমল করে। বাগাভী বলেন, কল্যাণে যাঁদের অনুসরণ হয়। ইবন কাসীর বলেন অনুসরণীয় আদর্শ, আর মুয়াসসার বলে মানুষের জন্য নমুনা।"
          },
          {
            "en": "Notice what all these definitions share. None of them speaks of rule over people; even al-Qurtubi's heads are heads who are imitated. Each makes the imam a pattern for conduct, followed in good and in obedience. The authority lies in the example. Al-Jalalayn adds a note on the word itself: a'immatan may be read pronouncing both hamzas, or with the second softened into a ya'. Either way it is the plural of imam, and his gloss matches the others: those whose example of good conduct is followed.",
            "bn": "এই সব সংজ্ঞার মিলটা খেয়াল করুন। কোনোটিই মানুষের ওপর শাসনের কথা বলে না। কুরতুবীর প্রধানরাও এমন প্রধান, যাঁদের দেখে মানুষ চলে। প্রত্যেকে ইমামকে বানিয়েছেন আচরণের নমুনা, যাঁকে কল্যাণে ও আনুগত্যে অনুসরণ করা হয়। কর্তৃত্ব এখানে দৃষ্টান্তের ভেতরেই। জালালাইন শব্দটি নিয়ে একটি টীকা যোগ করেন। আইম্মাতান পড়া যায় দুটি হামযা উচ্চারণ করে, আবার দ্বিতীয় হামযাকে নরম করে ইয়া বানিয়েও। দুই পাঠেই এটি ইমাম শব্দের বহুবচন। তাঁর ব্যাখ্যাও অন্যদের সঙ্গে মেলে: যাঁদের ভালো আচরণের দৃষ্টান্ত মানুষ অনুসরণ করে।"
          },
          {
            "en": "As-Sa'di calls this one of the greatest blessings Allah gives a servant: to be an imam by whom the guided are guided, and behind whom the travellers on the path walk. He adds a reason, in words that echo 32:24, where the same phrase, imams who guide by Our command, is said of others: that was because they were patient and were certain of Allah's signs. The rank, on his reading, was not handed out at random. It came to men already tested.",
            "bn": "সা'দী একে বলেন বান্দার প্রতি আল্লাহর সবচেয়ে বড় নিয়ামতগুলোর একটি। এমন ইমাম হওয়া, যাঁর মাধ্যমে হিদায়াতপ্রাপ্তরা পথ পায়, আর পথের যাত্রীরা যাঁর পেছনে হাঁটে। তিনি একটি কারণও বলেন, এমন শব্দে যা ৩২:২৪ আয়াতের কথা মনে করিয়ে দেয়। সেখানে অন্যদের সম্পর্কে একই বাক্যাংশ এসেছে: ইমাম, যাঁরা আমার নির্দেশে পথ দেখান। সা'দীর কারণটি হলো, তাঁরা সবর করেছিলেন এবং আল্লাহর আয়াতে দৃঢ় বিশ্বাস রাখতেন। তাঁর পাঠে এই মর্যাদা এলোমেলোভাবে দেওয়া হয়নি। এসেছিল আগেই পরীক্ষিত মানুষদের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Readings of Bi-Amrina",
          "bn": "বিআমরিনা: তিন রকম পাঠ"
        },
        "p": [
          {
            "en": "Yahduna bi-amrina: they guide by Our command. What does the preposition carry? At-Tabari reads it as a mandate: they guide people by Allah's commanding them to do so, and call them to Allah and to His worship. The guidance is a task they were given. Al-Qurtubi gives this as a second view, introduced with qila, it is said: they guide people to Our religion by Our commanding them to direct creation and call it to tawhid.",
            "bn": "ইয়াহদূনা বিআমরিনা: তাঁরা আমার নির্দেশে পথ দেখান। এখানে 'বি' অব্যয়টি কী অর্থ বহন করে? তাবারী একে দেখেন দায়িত্ব হিসেবে। আল্লাহ তাঁদের হুকুম দিয়েছিলেন বলেই তাঁরা মানুষকে পথ দেখান, ডাকেন আল্লাহর দিকে আর তাঁর ইবাদতের দিকে। অর্থাৎ পথ দেখানো ছিল তাঁদের ওপর অর্পিত কাজ। কুরতুবী এটিকে আনেন দ্বিতীয় মত হিসেবে, কীলা অর্থাৎ 'বলা হয়' দিয়ে শুরু করে। সে মতে তাঁরা মানুষকে আমার দ্বীনের দিকে পথ দেখান, কারণ আমি তাঁদের হুকুম দিয়েছি সৃষ্টিকে পথ দেখাতে আর তাওহীদের দিকে ডাকতে।"
          },
          {
            "en": "Al-Qurtubi's first view looks at the content instead: by Our command means by what We sent down to them of revelation, command and prohibition, as if He had said, they guide by Our Book. As-Sa'di reads it the same way and sharpens it: they guide people by Our religion. They do not command by their own desires, but by Allah's command and His religion and the pursuit of His pleasure. And he adds a rule: a servant is not an imam until he calls to the command of Allah.",
            "bn": "কুরতুবীর প্রথম মত তাকায় বিষয়বস্তুর দিকে। আমার নির্দেশে মানে, ওহী, আদেশ ও নিষেধের যা কিছু আমি তাঁদের ওপর নাযিল করেছি তা দিয়ে। যেন আল্লাহ বলছেন, তাঁরা আমার কিতাব দিয়ে পথ দেখান। সা'দীও এভাবেই পড়েন, আর কথাটাকে আরও ধারালো করেন: তাঁরা মানুষকে পথ দেখান আমার দ্বীন দিয়ে। নিজের মনের খেয়ালে তাঁরা হুকুম দেন না। হুকুম দেন আল্লাহর আদেশ, তাঁর দ্বীন আর তাঁর সন্তুষ্টির অনুসরণে। এরপর তিনি একটি নিয়ম জুড়ে দেন: বান্দা ততক্ষণ ইমাম হয় না, যতক্ষণ না সে আল্লাহর হুকুমের দিকে ডাকে।"
          },
          {
            "en": "A third shade comes from Ibn Kathir and al-Muyassar, who both gloss bi-amrina as by His leave, bi-idhnihi: they call to Allah with His permission. Al-Qurtubi sets his two views side by side and does not choose. The readings sit together without strain. The prophets were commissioned by Allah, guided with what He revealed, and acted with His leave. Every reading keeps the source of the guidance outside the guide.",
            "bn": "তৃতীয় একটি রং আসে ইবন কাসীর ও মুয়াসসার থেকে। দুজনেই বিআমরিনার ব্যাখ্যা করেন বিইযনিহি দিয়ে, অর্থাৎ তাঁর অনুমতিতে। তাঁরা আল্লাহর দিকে ডাকেন তাঁরই অনুমতি নিয়ে। কুরতুবী তাঁর দুটি মত পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। পাঠগুলো একসঙ্গে থাকতে কোনো টানাপোড়েন নেই। নবীরা আল্লাহর পক্ষ থেকে দায়িত্বপ্রাপ্ত ছিলেন, তাঁর নাযিল করা বাণী দিয়ে পথ দেখাতেন, আর কাজ করতেন তাঁর অনুমতিতে। প্রতিটি পাঠেই হিদায়াতের উৎস থাকে পথপ্রদর্শকের বাইরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Revealed as Deeds, Not Ideas",
          "bn": "ওহী এল আমল হয়ে"
        },
        "p": [
          {
            "en": "Wa-awhayna ilayhim fi'la al-khayrat: and We revealed to them the doing of good deeds. The object of the revelation is not a doctrine but a doing. At-Tabari turns it into direct speech: among what We revealed, We revealed, do good deeds, and establish the prayer, by Our commanding them to do so. Al-Qurtubi: that they should do acts of obedience. Al-Baghawi: acting upon the laws. Al-Muyassar: acting upon the laws of the prophets.",
            "bn": "ওয়া আওহাইনা ইলাইহিম ফি'লাল খাইরাত: আর আমি তাঁদের প্রতি ওহী করলাম ভালো কাজ করার কথা। ওহীর বিষয় এখানে কোনো মতবাদ নয়, একটি করা। তাবারী একে সরাসরি আদেশের ভাষায় বলেন: যা যা ওহী করেছি তার মধ্যে এটাও ছিল যে, ভালো কাজ করো আর নামায কায়েম করো। আমি তাঁদের এর হুকুম দিয়েছিলাম। কুরতুবী বলেন, যেন তাঁরা আনুগত্যের কাজ করেন। বাগাভী বলেন, শরীয়ত অনুযায়ী আমল। মুয়াসসার বলে, নবীদের শরীয়ত অনুযায়ী আমল।"
          },
          {
            "en": "Who was meant to do these deeds? As-Sa'di answers briefly: they do them, and call people to them. He also widens the phrase: it covers all good deeds of every kind, the rights of Allah and the rights of His servants alike. Al-Jalalayn reads the same double reach into it: We revealed that these good deeds be done, the prayer kept and the zakat paid, by them and by their followers. The leaders were not exempt from what they taught. It was revealed to them first.",
            "bn": "এই আমলগুলো কাদের করার কথা ছিল? সা'দীর উত্তর ছোট: তাঁরা নিজেরা তা করেন, আর মানুষকে তার দিকে ডাকেন। তিনি শব্দটির পরিধিও বাড়িয়ে দেন। এর মধ্যে আছে সব ধরনের ভালো কাজ, আল্লাহর হক আর বান্দার হক দুটোই। জালালাইনও এতে এই দুই দিকের টান দেখেন। আমি ওহী করেছিলাম যে, এই ভালো কাজগুলো করা হোক, নামায কায়েম হোক, যাকাত আদায় হোক, তাঁদের নিজেদের দ্বারা এবং তাঁদের অনুসারীদের দ্বারা। যা তাঁরা শেখাতেন, তা থেকে নেতারা ছাড় পাননি। ওহী আগে এসেছিল তাঁদেরই কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Deeds Named Twice",
          "bn": "দুই আমল, দুবার উল্লেখ"
        },
        "p": [
          {
            "en": "Prayer and zakat are already good deeds, so why name them after the general phrase? Ibn Kathir answers with a term of the grammarians: min babi 'atfi al-khassi 'ala al-'amm, joining the specific to the general. The English abridgement of his tafsir puts it as: here the general is followed by the specific. The device singles out a member of a class for honour by naming it again after the class has been named. As-Sa'di uses the same term, and then gives reasons.",
            "bn": "নামায ও যাকাত তো এমনিতেই ভালো কাজ। তাহলে সাধারণ কথার পর এদের আলাদা করে নাম নেওয়া কেন? ইবন কাসীর উত্তর দেন ব্যাকরণবিদদের একটি পরিভাষায়: মিন বাবি আতফিল খাসসি আলাল আম্ম, অর্থাৎ সাধারণের পরে বিশেষকে জুড়ে দেওয়া। তাঁর তাফসীরের ইংরেজি সংক্ষেপেও একই কথা: এখানে সাধারণের পর বিশেষ এসেছে। এই রীতিতে একটি শ্রেণির নাম নেওয়ার পর তার কোনো একটি সদস্যের নাম আবার নিয়ে তাকে সম্মান দেওয়া হয়। সা'দীও একই পরিভাষা ব্যবহার করেন, তারপর কারণগুলো খুলে বলেন।"
          },
          {
            "en": "First, the nobility and excellence of these two acts of worship. Second, whoever completes them as commanded is upholding his religion, and whoever neglects them will neglect everything else even more. Third, and most finely: prayer is the best of the deeds that hold Allah's right, and zakat the best of the deeds that hold kindness to His creation. Named together, the two stand for both directions of a servant's duty, upward to his Lord and outward to people.",
            "bn": "প্রথম কারণ, এই দুই ইবাদতের মর্যাদা ও শ্রেষ্ঠত্ব। দ্বিতীয়, যে আদেশমতো এ দুটিকে পূর্ণ করে, সে তার দ্বীনকে দাঁড় করিয়ে রাখে। আর যে এ দুটি নষ্ট করে, বাকি সবকিছু সে আরও বেশি নষ্ট করবে। তৃতীয় কারণটি সবচেয়ে সূক্ষ্ম। নামায হলো সেই আমলগুলোর মধ্যে শ্রেষ্ঠ, যাতে আল্লাহর হক আছে। আর যাকাত সেই আমলগুলোর মধ্যে শ্রেষ্ঠ, যাতে আছে তাঁর সৃষ্টির প্রতি ইহসান। দুটিকে একসঙ্গে উল্লেখ করায় বান্দার দায়িত্বের দুই দিকই ধরা পড়ে, ওপরে রবের দিকে আর বাইরে মানুষের দিকে।"
          },
          {
            "en": "Even the word for establishing is worth a glance. The verse says iqam as-salah, not the more usual iqamat as-salah. Al-Jalalayn notes it: the final ha' of iqama has been dropped to lighten the reading. Al-Baghawi glosses iqam as guarding the prayer, al-muhafazah 'alayha, and al-Muyassar as establishing it in its proper manner. Both glosses point the same way. Establishing prayer means keeping it, done properly and kept up, not merely performing it once.",
            "bn": "কায়েম করা বোঝাতে যে শব্দ এসেছে, তার গঠনও একবার দেখে নেওয়ার মতো। আয়াতে আছে ইকামাস সালাহ, বেশি প্রচলিত ইকামাতুস সালাহ নয়। জালালাইন এ কথা উল্লেখ করেন: উচ্চারণ হালকা করতে ইকামাহ শব্দের শেষের হা বাদ দেওয়া হয়েছে। বাগাভী ইকামের ব্যাখ্যা করেন নামাযের হেফাজত দিয়ে, আল-মুহাফাযাতু আলাইহা। মুয়াসসার বলে, নামাযকে তার সঠিক নিয়মে কায়েম করা। দুই ব্যাখ্যা একই দিকে ইশারা করে। নামায কায়েম মানে শুধু একবার আদায় করা নয়, নিয়ম মেনে আর নিয়মিত তা ধরে রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Deed Dearest to Allah",
          "bn": "আল্লাহর কাছে প্রিয়তম আমল"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse. A general narration sits close to as-Sa'di's point that prayer is the best of deeds, and is offered as that, not as the verse's explanation. Al-Bukhari records in his Sahih (527) that 'Abdullah ibn Mas'ud (RA) said: I asked the Prophet ﷺ, which deed is dearest to Allah? He said: the prayer at its time. I said: then what? He said: then dutifulness to parents. I said: then what? He said: jihad in the way of Allah. 'Abdullah said: he told me these, and had I asked for more, he would have told me more.",
            "bn": "এখানে পড়া কোনো তাফসীর এই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা সা'দীর সেই কথার কাছাকাছি, যে নামায শ্রেষ্ঠ আমল। এটি এখানে সেভাবেই আনা হলো, আয়াতের ব্যাখ্যা হিসেবে নয়। বুখারী তাঁর সহীহ গ্রন্থে (৫২৭) বর্ণনা করেন, আবদুল্লাহ ইবন মাসউদ (রাঃ) বলেছেন: আমি নবী ﷺ-কে জিজ্ঞেস করলাম, কোন আমল আল্লাহর কাছে সবচেয়ে প্রিয়? তিনি বললেন: সময়মতো নামায। আমি বললাম: তারপর কোনটি? তিনি বললেন: তারপর পিতামাতার সঙ্গে সদ্ব্যবহার। আমি বললাম: তারপর কোনটি? তিনি বললেন: আল্লাহর পথে জিহাদ। আবদুল্লাহ বলেন: তিনি আমাকে এগুলো বললেন, আরও জানতে চাইলে তিনি আরও বলতেন।"
          },
          {
            "en": "The order is worth noticing beside the verse. The first answer is a right owed to Allah, the second a right owed to people. That is the same pairing as-Sa'di saw in prayer and zakat, though the narration was not said about this verse and should not be pressed into it. What the two share is a priority. The verse names prayer first among the deeds it singles out, and the hadith puts prayer at its time first among the deeds dearest to Allah. Whatever else a believer builds, it rests on that.",
            "bn": "আয়াতের পাশে রাখলে ক্রমটি চোখে পড়ে। প্রথম উত্তরটি আল্লাহর প্রাপ্য হক, দ্বিতীয়টি মানুষের প্রাপ্য হক। নামায আর যাকাতে সা'দী ঠিক এই জোড়াই দেখেছিলেন। তবে বর্ণনাটি এই আয়াত নিয়ে বলা হয়নি, তাই একে আয়াতের ভেতরে টেনে আনা ঠিক হবে না। দুটির মিল একটি অগ্রাধিকারে। আয়াতটি আলাদা করে যে আমলগুলোর নাম নেয়, তার প্রথমটি নামায। আর হাদীসটি আল্লাহর কাছে প্রিয় আমলগুলোর মধ্যে প্রথমে রাখে সময়মতো নামাযকে। মুমিন আর যা কিছুই গড়ে তুলুক, তার ভিত এটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Worshippers of Us Alone",
          "bn": "শুধু আমারই ইবাদতকারী"
        },
        "p": [
          {
            "en": "Wa-kanu lana 'abidin: and they were worshippers of Us. As-Sa'di glosses lana, to Us, as la li-ghayrina, not to anyone other than Us. Al-Muyassar says the same in plainer words: submissive and obedient to Allah alone, apart from any other. Al-Baghawi gives a single word, muwahhidin, people who affirmed His oneness. Coming after a fire lit for the sake of idols (21:68), the phrase settles whom this family served.",
            "bn": "ওয়া কানূ লানা আবিদীন: আর তাঁরা ছিলেন আমারই ইবাদতকারী। সা'দী 'লানা' অর্থাৎ 'আমার জন্য' শব্দের ব্যাখ্যা দেন ছোট্ট এক কথায়: লা লিগাইরিনা, আমি ছাড়া অন্য কারও জন্য নয়। মুয়াসসার সহজ ভাষায় একই কথা বলে: তাঁরা ছিলেন কেবল আল্লাহর অনুগত ও বাধ্য, আর কারও নয়। বাগাভী একটি শব্দেই বলেন, মুওয়াহহিদীন, অর্থাৎ তাওহীদে বিশ্বাসী। মূর্তির পক্ষ নিয়ে যে আগুন জ্বালানো হয়েছিল (২১:৬৮), তার পরে এই বাক্যাংশ স্থির করে দেয়, এই পরিবার কার বন্দেগি করত।"
          },
          {
            "en": "The other commentators describe the quality of that worship. At-Tabari: they were humble before Us, khashi'in, not too proud to obey and worship Us. Al-Qurtubi: obedient. As-Sa'di: they kept up the worship of the heart, the tongue and the body through most of their time, so that worship became their description. They took on, he says, the very thing Allah commanded all creation to do and created them for. On his reading, 'abidin names what they were, not something they did once.",
            "bn": "অন্য মুফাসসিররা সেই ইবাদতের ধরন বর্ণনা করেন। তাবারী বলেন, তাঁরা আমার সামনে বিনয়ী ছিলেন, খাশিঈন, আমার আনুগত্য ও ইবাদতে অহংকার করতেন না। কুরতুবী বলেন, অনুগত। সা'দী বলেন, অন্তরের, মুখের ও দেহের ইবাদত তাঁরা জীবনের বেশির ভাগ সময় ধরে রাখতেন, ফলে ইবাদতই হয়ে গিয়েছিল তাঁদের পরিচয়। তাঁর ভাষায়, আল্লাহ সব সৃষ্টিকে যে কাজের হুকুম দিয়েছেন আর যার জন্য তাদের সৃষ্টি করেছেন, তাঁরা নিজেদের সেই গুণেই গুণান্বিত করেছিলেন। তাঁর পাঠে আবিদীন বোঝায় তাঁরা কী ছিলেন, এক বার করা কোনো কাজ নয়।"
          },
          {
            "en": "Ibn Kathir reads the clause another way, and it is the sharpest of all: they were worshippers of Us means they did what they commanded people to do. On his reading the verse ends by closing the gap that ruins leaders, the gap between what is preached and what is practised. The order of the verse supports it. First they are made guides; then the deeds are revealed to them; last comes the statement that they themselves lived those deeds.",
            "bn": "ইবন কাসীর বাক্যাংশটি পড়েন অন্যভাবে, আর তাঁর পাঠটি সবচেয়ে ধারালো। তাঁরা আমার ইবাদতকারী ছিলেন মানে, মানুষকে যা করতে বলতেন, নিজেরাও তা করতেন। তাঁর পাঠে আয়াতটি শেষ হয় সেই ফাঁক বন্ধ করে, যা নেতাদের সর্বনাশ করে: মুখের কথা আর নিজের আমলের মধ্যকার ফাঁক। আয়াতের ক্রমও এর পক্ষে কথা বলে। প্রথমে তাঁদের পথপ্রদর্শক বানানো হয়, তারপর তাঁদের প্রতি আমলের ওহী আসে। আর শেষে আসে এই ঘোষণা যে, সেই আমল তাঁরা নিজেরাই জীবনে ধারণ করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Leading From the Prayer Mat",
          "bn": "জায়নামায থেকে নেতৃত্ব"
        },
        "p": [
          {
            "en": "The rank in this verse belongs to prophets, and no one reading it inherits their station. What can be inherited is the pattern, which is why they were made imams to be followed at all. Most people lead someone: a parent leads a household, a teacher a class, an elder a family, a manager a team, a friend whoever comes to them for advice. Each of these is a small imama, and the verse gives it three tests.",
            "bn": "এই আয়াতের মর্যাদা নবীদের। আয়াত পড়ে কেউ তাঁদের সেই আসনের উত্তরাধিকারী হয় না। উত্তরাধিকার পাওয়া যায় তাঁদের দেখানো ধারাটির, আর সেজন্যই তো তাঁদের অনুসরণীয় ইমাম বানানো হয়েছিল। প্রায় সবাই কাউকে না কাউকে পথ দেখায়। বাবা-মা পরিবারকে, শিক্ষক ক্লাসকে, মুরব্বি আত্মীয়দের, কর্মকর্তা তাঁর দলকে, আর বন্ধু সেই মানুষটিকে যে পরামর্শ চাইতে আসে। এর প্রত্যেকটিই ছোট এক ইমামত। আয়াতটি তার জন্য তিনটি পরীক্ষা রেখে যায়।"
          },
          {
            "en": "Where am I taking them? As-Sa'di's line holds here: by Allah's command and His religion, not by personal desire. Am I doing it myself? Ibn Kathir's reading asks whether I do what I tell others to do. And what lies underneath? The verse ends not with their influence but with their worship, the prayer kept and the zakat given. Leadership that grows from that root guides people toward Allah. Leadership cut off from it guides them only toward the leader.",
            "bn": "আমি তাদের কোথায় নিয়ে যাচ্ছি? এখানে সা'দীর কথাটি খাটে: আল্লাহর হুকুম ও তাঁর দ্বীন অনুযায়ী, নিজের খেয়াল অনুযায়ী নয়। আমি কি নিজে তা করি? ইবন কাসীরের পাঠ জানতে চায়, অন্যকে যা করতে বলি, আমি নিজে তা করি কি না। আর নিচে কী আছে? আয়াতটি শেষ হয় তাঁদের প্রভাব দিয়ে নয়, তাঁদের ইবাদত দিয়ে, কায়েম করা নামায আর আদায় করা যাকাত দিয়ে। এই শিকড় থেকে যে নেতৃত্ব জন্মায়, তা মানুষকে আল্লাহর দিকে নিয়ে যায়। আর এই শিকড় থেকে বিচ্ছিন্ন নেতৃত্ব মানুষকে নিয়ে যায় শুধু নেতার দিকেই।"
          }
        ]
      }
    ]
  },
  "21:78": {
    "sections": [
      {
        "h": {
          "en": "A Field Brought to Judgement",
          "bn": "বিচারের সামনে এক ক্ষেত"
        },
        "p": [
          {
            "en": "The surah has been naming prophets in turn: Ibrahim and his line, Lut, then Nuh saved from the flood. With wa-Dawuda wa-Sulaymana the roll call reaches a father and son, and the scene shifts from rescue to a courtroom. At-Tabari reads the opening as an address to the Prophet ﷺ: and remember, O Muhammad, David and Solomon when they judged concerning the field. As-Sa'di adds the tone of that remembering: mention these two noble prophets with praise and honour, since Allah had given them wide knowledge and the work of judging between His servants.",
            "bn": "সূরাটি পালা করে নবীদের কথা বলে আসছে: ইবরাহীম (আঃ) ও তাঁর বংশধর, লূত (আঃ), তারপর বন্যা থেকে রক্ষা পাওয়া নূহ (আঃ)। ওয়া দাঊদা ওয়া সুলায়মানা বলে এবার তালিকায় আসেন এক পিতা ও তাঁর পুত্র। দৃশ্যটাও বদলে যায়, উদ্ধারের কাহিনি থেকে আমরা চলে আসি বিচারের আসরে। তাবারী শুরুর কথাটিকে নবী ﷺ-এর প্রতি সম্বোধন হিসেবে পড়েন: হে মুহাম্মাদ, স্মরণ করুন দাঊদ ও সুলায়মানকে, যখন তাঁরা ক্ষেতের ব্যাপারে বিচার করছিলেন। সা'দী এই স্মরণের সুরটা ধরিয়ে দেন: এই দুই সম্মানিত নবীর কথা প্রশংসা ও মর্যাদার সঙ্গে উল্লেখ করুন, কারণ আল্লাহ তাঁদের দিয়েছিলেন প্রশস্ত জ্ঞান আর বান্দাদের মধ্যে বিচার করার দায়িত্ব।"
          },
          {
            "en": "The verse is short and almost entirely narrative. It names the judges, the field, the sheep, their owners and the hour, then closes with a sentence about Allah. The next verse, 21:79, says what came of the case and what each prophet was given, and it has its own article. This one stays inside 21:78: the words it chooses, what the early authorities said those words describe, and the line about divine witness that frames the whole hearing.",
            "bn": "আয়াতটি ছোট, আর প্রায় পুরোটাই বর্ণনা। এতে আছে বিচারকদের নাম, ক্ষেত, মেষ, মেষের মালিক আর ঘটনার সময়। শেষে আল্লাহ সম্পর্কে একটি বাক্য। মামলার পরিণতি কী হলো আর কোন নবীকে কী দেওয়া হলো, সে কথা আছে পরের আয়াতে, ২১:৭৯-এ, আর তার আলোচনা আলাদা। এখানে আমরা থাকব ২১:৭৮-এর ভেতরেই: আয়াতটি কোন শব্দ বেছে নিয়েছে, প্রথম যুগের আলেমদের মতে সেই শব্দগুলো কী বোঝায়, আর গোটা শুনানিকে ঘিরে রাখা আল্লাহর সাক্ষী থাকার বাক্যটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Judges, Each Alone",
          "bn": "দুই বিচারক, আলাদা রায়"
        },
        "p": [
          {
            "en": "Idh yahkumani, when the two of them were judging: the verb is dual, and a reader might take it to mean that father and son sat together and issued one ruling between them. Al-Qurtubi rules that reading out. The verse does not mean that they joined in the judgement, he says, even though it joins them in the wording, because two judges giving a single ruling is not permitted. Each of them judged on his own, and Solomon was the one who understood the case, through Allah making him understand it. The verse gathers two separate rulings under one remembering.",
            "bn": "ইয ইয়াহকুমান, যখন তাঁরা দুজন বিচার করছিলেন। ক্রিয়াটি দ্বিবচন, তাই কেউ ভাবতে পারেন পিতা-পুত্র একসঙ্গে বসে দুজনে মিলে একটি রায় দিয়েছিলেন। কুরতুবী এই পাঠ নাকচ করে দেন। তাঁর কথায়, আয়াত দুজনকে এক বাক্যে এনেছে ঠিকই, কিন্তু বোঝাতে চায়নি যে তাঁরা বিচারে একজোট হয়েছিলেন, কারণ এক রায়ের ওপর দুই বিচারক বসা বৈধ নয়। দুজনের প্রত্যেকে আলাদাভাবে রায় দিয়েছিলেন, আর মামলাটি বুঝেছিলেন সুলায়মান (আঃ), আল্লাহ তাঁকে বুঝিয়ে দিয়েছিলেন বলে। এভাবে আয়াত দুটি পৃথক রায়কে একই স্মরণের ভেতরে জড়ো করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Vines Heavy with Clusters",
          "bn": "থোকায় ভরা আঙুরলতা"
        },
        "p": [
          {
            "en": "What was al-harth? The word means tilled ground, and the commentators part over what grew in it. Ibn Kathir and at-Tabari carry from Ibn Mas'ud that it was a vineyard whose grape clusters had formed, and Shurayh said the same. Murra, in at-Tabari, says it was growing plants, and Qatadah reports that the people's sheep fell on a sown crop by night. Al-Baghawi gives the vineyard to Ibn Mas'ud, Ibn Abbas and most commentators, and the sown crop to Qatadah. Al-Qurtubi records both and adds that harth is said of both, though of grain it is the more literal use.",
            "bn": "আল-হারস বলতে কী ছিল? শব্দটির অর্থ চাষ করা জমি, আর তাতে কী জন্মেছিল তা নিয়ে তাফসীরকারদের মত দুই রকম। ইবন কাসীর ও তাবারী ইবন মাসঊদ (রাঃ) থেকে বর্ণনা করেন, সেটা ছিল আঙুরের বাগান, যাতে থোকা ধরে গিয়েছিল। শুরাইহও একই কথা বলেছেন। তাবারীর বর্ণনায় মুররা বলেন, সেটা ছিল গজিয়ে ওঠা ফসল। কাতাদা জানান, লোকদের মেষ রাতের বেলা একটি শস্যক্ষেতে ঢুকে পড়েছিল। বাগাভী আঙুরবাগানের মতটি দেন ইবন মাসঊদ, ইবন আব্বাস (রাঃ) ও অধিকাংশ তাফসীরকারের নামে, আর শস্যক্ষেতের মতটি কাতাদার নামে। কুরতুবী দুটোই উল্লেখ করে বলেন, হারস শব্দ দুটোর জন্যই চলে, তবে শস্যের বেলায় তা বেশি আক্ষরিক।"
          },
          {
            "en": "At-Tabari settles it in a way worth noticing. The soundest position, he says, is what Allah Himself said, when they judged concerning the field, and harth is simply the tilling of land. It may have been a sown crop and it may have been planted trees, and not knowing which does no harm. The Qur'an gives what the lesson needs, a field someone had worked and was waiting on, and leaves the rest unsaid. A reader who spends the verse arguing over grapes and wheat has walked straight past the two men standing in it.",
            "bn": "তাবারী বিষয়টির যে মীমাংসা করেন, তা লক্ষ করার মতো। তিনি বলেন, সবচেয়ে সঠিক কথা সেটাই, যা আল্লাহ নিজে বলেছেন: যখন তাঁরা ক্ষেতের ব্যাপারে বিচার করছিলেন। আর হারস মানে কেবল জমি চাষ। তা শস্যও হতে পারে, লাগানো গাছও হতে পারে, আর কোনটা ছিল তা না জানায় কোনো ক্ষতি নেই। শিক্ষার জন্য যতটুকু দরকার, কুরআন ততটুকুই দেয়: এমন এক ক্ষেত, যাতে কেউ খেটেছিল আর যার ফসলের অপেক্ষায় ছিল। বাকিটা সে বলে না। যে পাঠক আঙুর না গম, এই তর্কে আয়াতটা পার করে দেন, তিনি আয়াতের ভেতরে দাঁড়িয়ে থাকা দুই মানুষকেই পাশ কাটিয়ে গেলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Grazing After Dark",
          "bn": "অন্ধকারে চরে বেড়ানো"
        },
        "p": [
          {
            "en": "Nafashat fihi ghanamu al-qawm: the people's sheep strayed into it. Ibn Abbas, in Ibn Kathir, says nafash is grazing; Shurayh, az-Zuhri and Qatadah say it is grazing by night, and Qatadah adds that the daytime word is hamal. Al-Qurtubi defines it the same way and gives the condition behind both words: animals grazing with no herdsman. He also relays Ibn Sida's note that hamal is not said of sheep, only of camels. Ma'arif al-Qur'an keeps to the plain sense: an animal getting into a field at night and damaging it.",
            "bn": "নাফাশাত ফীহি গানামুল কাওম: লোকদের মেষ তাতে ঢুকে চরে বেড়াল। ইবন কাসীরের বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, নাফাশ মানে চরা। শুরাইহ, যুহরী ও কাতাদা বলেন, এ হলো রাতের চরা, আর কাতাদা যোগ করেন, দিনের চরাকে বলে হামাল। কুরতুবীও একই সংজ্ঞা দেন, আর দুটো শব্দের পেছনের শর্তটা জানিয়ে দেন: রাখাল ছাড়া পশুর চরে বেড়ানো। তিনি ইবন সীদার একটি মন্তব্যও আনেন: হামাল শব্দ মেষের বেলায় বলা হয় না, কেবল উটের বেলায়। মাআরিফুল কুরআন সাদামাটা অর্থেই থাকে: রাতের বেলা কোনো পশুর ক্ষেতে ঢুকে তা নষ্ট করা।"
          },
          {
            "en": "The single verb therefore carries the whole circumstance: a flock loose and unattended, at an hour when the field's owner was asleep. At-Tabari spells out the rest of the phrase. Ghanam al-qawm are the sheep of other people, not the owners of the field, which entered the crop by night and grazed it or ruined it. In al-Baghawi the field's owner complains that the other man's sheep broke loose at night and spoiled his field until nothing of it was left. The verse never says the shepherd meant harm. It names an absence of care, and the loss that followed.",
            "bn": "তাই একটিমাত্র ক্রিয়াই পুরো পরিস্থিতি বহন করে: রাখালহীন, ছাড়া পাওয়া এক পাল মেষ, এমন সময়ে যখন ক্ষেতের মালিক ঘুমিয়ে। বাক্যের বাকি অংশ তাবারী খুলে বলেন। গানামুল কাওম মানে অন্য লোকদের মেষ, ক্ষেতের মালিকদের নয়। সেগুলো রাতের বেলা ফসলে ঢুকে তা খেয়ে ফেলেছিল বা নষ্ট করেছিল। বাগাভীর বর্ণনায় ক্ষেতের মালিক নালিশ করে: এর মেষগুলো রাতে ছাড়া পেয়ে আমার ক্ষেতে ঢুকে এমনভাবে নষ্ট করেছে যে কিছুই আর বাকি নেই। রাখাল ক্ষতি করতে চেয়েছিল, এমন কথা আয়াত কোথাও বলে না। সে শুধু জানায় দেখাশোনার অভাবের কথা, আর তার পরে আসা ক্ষতির কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Flock for Field, or Repair",
          "bn": "মেষের বদলে ক্ষেত, নাকি মেরামত"
        },
        "p": [
          {
            "en": "The early authorities supply the details the verse leaves out, each under its own name. In the report at-Tabari gives from Ibn Mas'ud, relayed by Ibn Kathir, David gave the sheep to the vineyard's owner. Solomon said, other than this, O Prophet of Allah: give the vineyard to the shepherd to tend until it returns as it was, and give the sheep to the vineyard's owner to benefit from meanwhile; then each takes back his own. Ibn Kathir says al-Awfi reports the same from Ibn Abbas.",
            "bn": "আয়াত যে বিস্তারিত বলে না, তা দেন প্রথম যুগের আলেমরা, প্রত্যেকে নিজের নামে। ইবন কাসীর তাবারী থেকে ইবন মাসঊদ (রাঃ)-এর যে বর্ণনা আনেন, তাতে দাঊদ (আঃ) মেষগুলো আঙুরবাগানের মালিককে দিয়ে দেন। সুলায়মান (আঃ) বলেন, হে আল্লাহর নবী, অন্যভাবেও হতে পারে। বাগানটা মেষের মালিককে দেওয়া হোক, সে যত্ন নিয়ে আগের অবস্থায় ফিরিয়ে আনুক। আর মেষগুলো যাক বাগানের মালিকের কাছে, এই সময়টায় সে এগুলো থেকে উপকার নিক। তারপর যার যার জিনিস সে ফেরত নেবে। ইবন কাসীর জানান, আওফী ইবন আব্বাস (রাঃ) থেকেও একই কথা বর্ণনা করেছেন।"
          },
          {
            "en": "The tellings differ in detail. In another report from Ibn Abbas the shepherds leave David's court with their dogs, and Solomon asks how he judged; his ruling gives the field's owner the lambs, milk, ghee and other yield, while the flock's owners sow for him a crop like the one lost. Masruq, in Ibn Abi Hatim's report, says the sheep left neither a leaf nor a cluster, and Ibn Kathir lists Shurayh, Murra, Mujahid, Qatadah and Ibn Zayd as saying the like. Al-Baghawi has, as a further report, Solomon calling his way gentler on both parties, and in his main account David then rules by it.",
            "bn": "বর্ণনাগুলোর খুঁটিনাটিতে পার্থক্য আছে। ইবন আব্বাস (রাঃ) থেকে আরেক বর্ণনায় রাখালেরা কুকুর সঙ্গে নিয়ে দাঊদ (আঃ)-এর দরবার থেকে বের হয়, আর সুলায়মান (আঃ) জিজ্ঞেস করেন, তিনি তোমাদের মধ্যে কী রায় দিলেন? তাঁর নিজের রায়ে ক্ষেতের মালিক পায় মেষের বাচ্চা, দুধ, ঘি আর অন্যান্য উপকার, আর মেষের মালিকেরা তার জন্য হারানো ফসলের মতো ফসল বুনে দেয়। ইবন আবী হাতিমের বর্ণনায় মাসরূক বলেন, মেষগুলো একটা পাতা বা একটা থোকাও বাকি রাখেনি। ইবন কাসীর জানান, শুরাইহ, মুররা, মুজাহিদ, কাতাদা ও ইবন যায়দও এমনই বলেছেন। বাগাভী আরেকটি বর্ণনা আনেন, যাতে সুলায়মান (আঃ) নিজের পথটিকে দুই পক্ষের জন্যই কোমলতর বলেন। আর তাঁর মূল বর্ণনায় দাঊদ (আঃ) এরপর সেই অনুযায়ী রায় দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Each Ruling Weighed",
          "bn": "কোন রায় কী বিবেচনা করল"
        },
        "p": [
          {
            "en": "The commentators also explain why each ruling took its shape, and they do so without blame. The Muyassar says David awarded the sheep to the field's owner as property, in return for what they had destroyed, because their values were equal. As-Sa'di gives a further reason: David looked at the negligence of the flock's owners and penalised them for it. Solomon's ruling, he says, agreed with what was right, letting the owner draw on the flock's milk and wool while the shepherds restored his orchard; this came, in his words, from the fullness of Solomon's understanding.",
            "bn": "কোন রায় কেন এমন রূপ নিল, তাফসীরকারেরা সেটাও ব্যাখ্যা করেন, আর তা করেন কাউকে দোষ না দিয়ে। মুয়াসসার বলে, দাঊদ (আঃ) মেষগুলো ক্ষেতের মালিককে মালিকানা হিসেবে দিয়েছিলেন, সেগুলো যা নষ্ট করেছিল তার বিনিময়ে, কারণ দুইয়ের মূল্য ছিল সমান। সা'দী আরেকটি কারণ বলেন: দাঊদ (আঃ) মেষের মালিকদের অবহেলার দিকে তাকিয়েছিলেন, আর সেই অবহেলার শাস্তি দিয়েছিলেন। সা'দীর ভাষায়, সুলায়মান (আঃ)-এর রায় সঠিকের সঙ্গে মিলে গিয়েছিল। তাতে ক্ষেতের মালিক মেষের দুধ আর পশম কাজে লাগাত, আর রাখালেরা তার বাগান আগের অবস্থায় ফিরিয়ে আনত। সা'দী বলেন, এ ছিল সুলায়মান (আঃ)-এর বুঝ ও বিচক্ষণতার পূর্ণতা।"
          },
          {
            "en": "Read side by side, the two rulings answer two questions. One asks what the loss was worth and who let it happen; the other asks how both households can be made whole without either losing everything. Ibn Kathir, writing on this passage (21:78 to 21:82 taken together), says plainly that the prophets, peace be upon them, were all protected and supported by Allah. As-Sa'di's opening, that both are to be remembered with praise and honour, sets the same tone. The verse gives no ground for anyone to speak of David as having failed.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, দুই রায় দুটি আলাদা প্রশ্নের উত্তর দেয়। একটি জানতে চায়, ক্ষতির দাম কত, আর কার গাফিলতিতে তা ঘটল। অন্যটি জানতে চায়, কীভাবে দুই পরিবারই আবার পুরোপুরি দাঁড়াতে পারে, কাউকে সব হারাতে না হয়। ইবন কাসীর এই অংশের আলোচনায় (২১:৭৮ থেকে ২১:৮২ একসঙ্গে) স্পষ্ট বলেন, নবীরা সবাই আল্লাহর হেফাজত ও সাহায্যপ্রাপ্ত ছিলেন। সা'দীর শুরুর কথাটিও একই সুর বাঁধে: দুজনকেই স্মরণ করতে হবে প্রশংসা ও সম্মানের সঙ্গে। দাঊদ (আঃ) ব্যর্থ হয়েছিলেন, এমন কথা বলার কোনো সুযোগ আয়াত কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Witness to the Hearing",
          "bn": "শুনানির সাক্ষী"
        },
        "p": [
          {
            "en": "Wa-kunna li-hukmihim shahidin: and We were witness to their judgement. Notice the pronoun. Two judges are named, yet the verse says hukmihim, their judgement, in the plural rather than the dual. Al-Baghawi relays al-Farra': he joined two under a plural because two can count as a plural, as in the verse on inheritance, if he has brothers, his mother receives a sixth (4:11), which is read as two brothers. Al-Qurtubi takes the verse as evidence that the least plural is two, then gives a second reading: the plural takes in the two judges and the party judged.",
            "bn": "ওয়া কুন্না লিহুকমিহিম শাহিদীন: আর আমি তাদের বিচার প্রত্যক্ষ করছিলাম। সর্বনামটা খেয়াল করুন। নাম এসেছে দুই বিচারকের, অথচ আয়াত বলছে হুকমিহিম, তাদের বিচার, দ্বিবচনে নয়, বহুবচনে। বাগাভী ফাররার ব্যাখ্যা আনেন: দুজনকে বহুবচনে জড়ো করা হয়েছে, কারণ দুইও বহুবচন হিসেবে গণ্য হতে পারে। যেমন উত্তরাধিকারের আয়াতে আছে, তার যদি ভাই থাকে, তবে তার মা পাবে ছয় ভাগের এক ভাগ (৪:১১), আর সেখানে দুই ভাইও ধরা হয়। কুরতুবী আয়াতটিকে প্রমাণ হিসেবে নেন যে বহুবচনের সর্বনিম্ন সংখ্যা দুই। তারপর আরেকটি পাঠও দেন: বহুবচনে দুই বিচারক আর যাদের বিচার হচ্ছিল, সবাই শামিল।"
          },
          {
            "en": "At-Tabari's gloss holds both readings together: We were witnesses to the judgement of David and Solomon and of the people between whom they judged, over what one side's sheep had spoiled of the other's field; nothing of it was hidden from Us, and Our knowledge of it was never absent. Al-Baghawi puts it as, it happened with Our knowledge and in Our sight. The Muyassar says simply, it was not absent from Us. Each of them reads the line as the same assurance, that the whole hearing took place under Allah's eye.",
            "bn": "তাবারীর ব্যাখ্যায় দুই পাঠই একসঙ্গে ধরা পড়ে: দাঊদ ও সুলায়মানের বিচার, আর যাদের মধ্যে তাঁরা বিচার করছিলেন সেই লোকদের ব্যাপার, অর্থাৎ এক পক্ষের মেষ অন্য পক্ষের ক্ষেতের যা নষ্ট করেছিল, সবকিছুর সাক্ষী ছিলাম আমি। এর কিছুই আমার কাছে গোপন ছিল না, আর এর জ্ঞান কখনো আমার থেকে সরে যায়নি। বাগাভী বলেন, সবকিছু ঘটেছিল আমার জ্ঞানে আর আমার চোখের সামনে। মুয়াসসার সংক্ষেপে বলে, কিছুই আমার অগোচরে ছিল না। সবাই বাক্যটিকে একই আশ্বাস হিসেবে পড়েন: গোটা শুনানিটাই হয়েছিল আল্লাহর দৃষ্টির সামনে।"
          },
          {
            "en": "Ibn Kathir relays from Ibn Abi Hatim how al-Hasan al-Basri recited this verse to a newly appointed judge, Iyas ibn Mu'awiya. Al-Hasan then named three things Allah requires of judges: not to sell His signs for a small price, not to follow their own desires, and not to fear people in their judgements, reciting 38:26 and 5:44 for them. Set beside We were witness, the list reads as a reminder of who is watching, and of why no one else need be feared.",
            "bn": "ইবন কাসীর ইবন আবী হাতিম থেকে বর্ণনা করেন, হাসান বসরী সদ্য নিযুক্ত বিচারক ইয়াস ইবন মুআবিয়াকে এই আয়াত তিলাওয়াত করে শুনিয়েছিলেন। তারপর তিনি বলেন, আল্লাহ বিচারকদের কাছে তিনটি জিনিস চান: তাঁর আয়াত সামান্য দামে বিক্রি না করা, নিজের খেয়ালখুশির অনুসরণ না করা, আর বিচারের ব্যাপারে মানুষকে ভয় না করা। এর প্রমাণ হিসেবে তিনি ৩৮:২৬ ও ৫:৪৪ তিলাওয়াত করেন। আমি প্রত্যক্ষ করছিলাম, এই কথার পাশে রাখলে তালিকাটা মনে করিয়ে দেয় কে দেখছেন, আর কেন অন্য কাউকে ভয় করার দরকার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarded by Day, by Night",
          "bn": "দিনের পাহারা, রাতের পাহারা"
        },
        "p": [
          {
            "en": "The words by night drew the jurists' attention early. Ibn Kathir relays from at-Tabari that two men came to Shurayh, one complaining that the other's goat had cut his spun yarn. Shurayh asked, by day or by night? If by day, the goat's owner is cleared; if by night, he is liable. Then he recited this verse. Ibn Kathir says Shurayh's answer resembles a hadith about a she-camel of al-Bara' ibn Azib, which he cites through Ahmad, Abu Dawud and Ibn Majah, and al-Baghawi gives it with his own chain through Malik.",
            "bn": "রাতের বেলা কথাটি শুরু থেকেই ফকীহদের মনোযোগ কেড়েছে। ইবন কাসীর তাবারী থেকে বর্ণনা করেন, দুজন লোক শুরাইহের কাছে এল। একজনের নালিশ, অন্যজনের ছাগল তার সুতা ছিঁড়ে ফেলেছে। শুরাইহ জিজ্ঞেস করলেন, দিনে না রাতে? দিনে হলে ছাগলের মালিক দায়মুক্ত, রাতে হলে সে ক্ষতিপূরণ দেবে। তারপর তিনি এই আয়াত তিলাওয়াত করলেন। ইবন কাসীর বলেন, শুরাইহের উত্তর বারা ইবন আযিব (রাঃ)-এর একটি উটনী সম্পর্কিত হাদীসের মতো, যা তিনি আহমাদ, আবূ দাঊদ ও ইবন মাজাহর সূত্রে উল্লেখ করেন। বাগাভী হাদীসটি নিজের সনদে মালিকের সূত্রে আনেন।"
          },
          {
            "en": "Abu Dawud's wording (Sunan Abi Dawud 3570) reads: Al-Bara' had a she-camel which was accustomed to graze the standing crop belonging to the people. She entered a garden and did damage to it. The Messenger of Allah ﷺ was informed about it. So he gave decision that the owners of gardens are responsible for guarding them by day, and the owners of the animals are responsible for guarding them by night. Any damage done by animals during the night is a responsibility lying on their owners. Abu Dawud gives it no grading of his own.",
            "bn": "আবূ দাঊদের ভাষ্য (সুনান আবী দাঊদ ৩৫৭০) এরকম: বারা (রাঃ)-এর একটি উটনী ছিল, যা লোকদের ক্ষেতের ফসল খেয়ে বেড়াতে অভ্যস্ত ছিল। সেটি একটি বাগানে ঢুকে তার ক্ষতি করল। আল্লাহর রাসূল ﷺ-কে বিষয়টি জানানো হলো। তিনি ফায়সালা দিলেন, দিনের বেলা বাগান পাহারার দায়িত্ব বাগানের মালিকদের, আর রাতের বেলা পশু পাহারার দায়িত্ব পশুর মালিকদের। রাতের বেলা পশু যে ক্ষতি করে, তার দায় পশুর মালিকদের ওপর। আবূ দাঊদ নিজে হাদীসটির কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Three cautions belong with it. The hadith does not mention this verse; Ibn Kathir and al-Baghawi bring it here, so it is not a report attached to the verse. Ibn Kathir himself notes that the hadith has been faulted for a defect, and refers to his longer discussion in his book on rulings. And the jurists did not all agree: al-Baghawi states the day-and-night rule with its basis in custom, that crops are guarded by day and flocks brought home at night, then records a group of jurists who held an absent owner liable for nothing, by day or night. This article settles no such question.",
            "bn": "এর সঙ্গে তিনটি সতর্কতা মনে রাখা দরকার। হাদীসটিতে এই আয়াতের উল্লেখ নেই। ইবন কাসীর ও বাগাভী এটিকে এখানে এনেছেন, তাই একে আয়াতের সঙ্গে যুক্ত বর্ণনা বলা যায় না। ইবন কাসীর নিজেই জানান, হাদীসটির সূত্রে ত্রুটির অভিযোগ আছে, আর এ নিয়ে তাঁর বিস্তারিত আলোচনা আছে বিধান বিষয়ক বইয়ে। ফকীহরাও সবাই একমত নন। বাগাভী দিন-রাতের বিধানটি বলেন, আর তার ভিত্তি দেখান প্রচলিত রীতিতে: মানুষ দিনে ফসল পাহারা দেয়, আর রাতে পশু ফিরিয়ে আনে খোঁয়াড়ে। তারপর তিনি ফকীহদের এক দলের মত উল্লেখ করেন, যাঁদের মতে মালিক সঙ্গে না থাকলে দিনে হোক বা রাতে, পশুর করা ক্ষতির কোনো দায় তার নেই। এ ধরনের কোনো প্রশ্নের মীমাংসা এই লেখা করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Small Case Seen",
          "bn": "ছোট মামলাও দৃষ্টির বাইরে নয়"
        },
        "p": [
          {
            "en": "In its plain lines the verse speaks to anyone who has had to settle something. Someone's labour has been lost, someone else's carelessness caused it, and a person with authority has to decide what is fair. The commentators show two prophets weighing it in two ways, one by the value of the loss and the fault behind it, the other by what would let both households recover. Both are spoken of with honour. Neither is the reader's to rank, and neither ruling is the reader's to apply without the jurists' own discussion.",
            "bn": "সাদামাটা কথায় এ আয়াত তার সঙ্গেই কথা বলে, যাকে কখনো কোনো বিবাদ মেটাতে হয়েছে। কারও পরিশ্রম নষ্ট হয়েছে, অন্য কারও অবহেলায়, আর দায়িত্বে থাকা কাউকে ঠিক করতে হবে কোনটা ন্যায্য। তাফসীরকারেরা দেখান, দুই নবী বিষয়টিকে দুইভাবে মেপেছেন। একজন ক্ষতির মূল্য আর তার পেছনের গাফিলতি দিয়ে, অন্যজন এমন পথ দিয়ে যাতে দুই পরিবারই আবার দাঁড়াতে পারে। দুজনের কথাই আসে সম্মানের সঙ্গে। তাঁদের মধ্যে ক্রম সাজানো পাঠকের কাজ নয়, আর ফকীহদের নিজস্ব আলোচনা ছাড়া কোনো রায় নিজে প্রয়োগ করাও পাঠকের কাজ নয়।"
          },
          {
            "en": "What the verse hands to every reader is its last line. However small the matter, a few sheep, one field, a single night, Allah says We were witness. The judge at a desk, the parent between two children, the manager hearing a complaint, the neighbour whose animal broke a fence: each decides in full view of Him. That is not meant to freeze anyone. It is meant to slow the hand, keep the reasons honest, and send each of us looking first for what would put the other person's field right again.",
            "bn": "প্রত্যেক পাঠকের হাতে আয়াতটি যা তুলে দেয়, তা তার শেষ বাক্য। বিষয়টা যত ছোটই হোক, কয়েকটা মেষ, একটা ক্ষেত, একটা রাত, আল্লাহ বলেন: আমি প্রত্যক্ষ করছিলাম। টেবিলে বসা বিচারক, দুই সন্তানের মাঝে দাঁড়ানো বাবা-মা, অভিযোগ শুনছেন এমন কর্মকর্তা, যার পশু প্রতিবেশীর বেড়া ভেঙেছে সেই প্রতিবেশী, সবাই সিদ্ধান্ত নেন তাঁর চোখের সামনে। এ কথা কাউকে আড়ষ্ট করে দেওয়ার জন্য নয়। এর কাজ হাতটা একটু থামানো, যুক্তিগুলো সৎ রাখা, আর আমাদের প্রত্যেককে আগে সেই পথ খুঁজতে পাঠানো, যাতে অন্যের ক্ষেত আবার ঠিক হয়ে যায়।"
          }
        ]
      }
    ]
  },
  "21:79": {
    "sections": [
      {
        "h": {
          "en": "One Field, Two Judges",
          "bn": "এক ক্ষেত, দুই বিচারক"
        },
        "p": [
          {
            "en": "The verse before this one sets the scene: David and Solomon judging together concerning a field, when the sheep of a people had overrun it, and God says He witnessed their judgement (21:78). Then comes our verse: We gave Solomon understanding of the case, and to each We gave judgement and knowledge. The reader who arrives here wanting to know which prophet was wiser has already misread the frame. God places the two side by side, names an understanding given to the younger, and in the same breath grants judgement and knowledge to both. The verse is built so that raising one cannot lower the other.",
            "bn": "আগের আয়াতটি দৃশ্যটা সাজিয়ে দেয়: এক সম্প্রদায়ের মেষ এক ক্ষেতে ঢুকে পড়েছিল, আর দাঊদ ও সুলায়মান (আঃ) একসঙ্গে সেই ক্ষেত নিয়ে বিচার করছিলেন। আল্লাহ বলেন, তিনি তাঁদের বিচার দেখছিলেন (২১:৭৮)। তারপর আমাদের আয়াত: আমি সুলায়মানকে এ বিষয়ের বুঝ দিলাম, আর দুজনকেই দিলাম বিচারশক্তি ও জ্ঞান। কোন নবী বেশি জ্ঞানী, এটা জানতে যে পাঠক এখানে আসেন, তিনি শুরুতেই আয়াতের কাঠামো ভুল বুঝেছেন। আল্লাহ দুজনকে পাশাপাশি রাখেন, বয়সে ছোটজনকে দেওয়া একটা বুঝের কথা বলেন, আর সেই সঙ্গেই দুজনকে দেন বিচারশক্তি ও জ্ঞান। আয়াতটি এমনভাবে গাঁথা যে একজনকে উঁচু করলে অন্যজন নিচু হন না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Two Judgements Were",
          "bn": "দুই রায় ঠিক কী ছিল"
        },
        "p": [
          {
            "en": "At-Tabari fills in the case from the early authorities. Ibn Mas'ud reports that the sheep had spoiled a vineyard whose clusters had formed, and David ruled that the flock be handed to the owner of the vines. Solomon said, not this, O Prophet of God, and proposed instead that the vineyard be given to the shepherd to tend until it returned as it was, while the flock went to the vine-owner to draw its milk and wool; then each man would take back his own. Az-Zuhri and Qatadah carry the same account, and at-Tabari notes their agreement that nafash, straying, happens only at night.",
            "bn": "তাবারী প্রথম যুগের আলেমদের বর্ণনা থেকে ঘটনার বিস্তারিত তুলে ধরেন। ইবন মাসঊদ (রাঃ) বলেন, মেষগুলো এমন এক আঙুরবাগান নষ্ট করেছিল যাতে থোকা ধরে গিয়েছিল। দাঊদ (আঃ) রায় দিলেন, মেষপাল বাগানের মালিককে দিয়ে দেওয়া হোক। সুলায়মান (আঃ) বললেন, হে আল্লাহর নবী, এমন নয়। বরং বাগানটা মেষের মালিককে দেওয়া হোক, সে যত্ন করে আগের মতো করে তুলুক। আর মেষপাল যাক বাগানের মালিকের কাছে, সে এর দুধ আর পশম কাজে লাগাক। তারপর যার যার জিনিস সে ফেরত নেবে। যুহরী ও কাতাদাও একই বর্ণনা দেন। তাবারী জানান, তাঁরা সবাই একমত যে নাফাশ, অর্থাৎ পশুর ছাড়া পেয়ে ঢুকে পড়া, কেবল রাতেই হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, reporting the same story through al-Baghawi from Ibn Abbas, Qatadah and Zuhri, adds the human detail: the two men had met Solomon at the door on their way out of his father's court, told him the ruling, and heard him say that were he the judge his verdict would differ. He then went to David and laid out the more beneficial arrangement, and David approved it and called the men back. The Muyassar states the principle plainly: Solomon was made to grasp the interest of both parties together with justice, because the value of the ruined crop equalled the benefit of the flock.",
            "bn": "মাআরিফুল কুরআন একই ঘটনা বাগাভীর সূত্রে ইবন আব্বাস, কাতাদা ও যুহরী থেকে এনে একটা মানবিক খুঁটিনাটি যোগ করে। দুই লোক তাঁর বাবার আদালত থেকে বেরোনোর পথে দরজায় সুলায়মানের (আঃ) দেখা পায়। রায়টা তাঁকে জানালে তিনি বলেন, তিনি বিচারক হলে রায় অন্য রকম হতো। এরপর তিনি দাঊদের (আঃ) কাছে গিয়ে বেশি উপকারী ব্যবস্থাটা খুলে বলেন। দাঊদ তা মেনে নেন এবং লোক দুজনকে ফিরিয়ে ডাকেন। মুয়াসসার মূল নীতিটা সোজা কথায় বলে: আল্লাহ সুলায়মানকে বুঝিয়ে দিয়েছিলেন কীভাবে ন্যায় বজায় রেখে দুই পক্ষের স্বার্থই রক্ষা করা যায়, কারণ নষ্ট ফসলের দাম আর মেষের উপকার ছিল সমান সমান।"
          }
        ]
      },
      {
        "h": {
          "en": "We Gave Understanding to Solomon",
          "bn": "সুলায়মানকে বুঝ দিলাম"
        },
        "p": [
          {
            "en": "The single most careful reading here is as-Sa'di's. He says God made Solomon understand this particular case, and this does not indicate that God failed to make David understand anything else; that is exactly why the verse singles this case out, and then balances it with the words to each of them We gave judgement and knowledge. In other words, the specifying of Solomon in one matter is not a general verdict on David. As-Sa'di draws the wider point: a judge may hit the truth and may miss it, and when he misses after exerting his effort, no fault is recorded against him.",
            "bn": "এখানে সবচেয়ে সতর্ক পাঠটা সা'দীর। তিনি বলেন, আল্লাহ সুলায়মানকে (আঃ) এই বিশেষ বিষয়ের বুঝ দিয়েছিলেন, আর এতে এ ইঙ্গিত নেই যে দাঊদকে (আঃ) আল্লাহ অন্য কিছুর বুঝ দেননি। ঠিক এ কারণেই আয়াতটি কেবল এই বিষয়টাই আলাদা করে বলে, তারপর ভারসাম্য এনে বলে, দুজনকেই দিয়েছি বিচারশক্তি ও জ্ঞান। অর্থাৎ একটি বিষয়ে সুলায়মানকে নির্দিষ্ট করা দাঊদের ব্যাপারে ঢালাও কোনো রায় নয়। সা'দী বড় কথাটা টেনে আনেন: একজন বিচারক সত্যে পৌঁছাতে পারেন, আবার তা থেকে সরেও যেতে পারেন; আর পূর্ণ চেষ্টা দেওয়ার পর সরে গেলে তাঁর নামে কোনো দোষ লেখা হয় না।"
          },
          {
            "en": "At-Tabari reads the closing phrase widely. To each, he says, meaning David, Solomon and the messengers named at the start of this surah, We gave judgement, which is prophethood, and knowledge, meaning knowledge of God's rulings. So the two gifts named are not a consolation handed to David to soften a rebuke; they are the standing endowment of the prophets, stated here about both men together. The verse never sorts them into a wiser and a lesser. It records that God gave understanding of this case to Solomon and gave the substance of judgement and knowledge to each.",
            "bn": "তাবারী শেষ বাক্যটা ব্যাপক অর্থে নেন। তিনি বলেন, দুজনকেই মানে দাঊদ, সুলায়মান আর এই সূরার শুরুতে যে রাসূলদের নাম এসেছে তাঁরা সবাই। আমি দিয়েছি বিচারশক্তি, মানে নবুওয়ত, আর জ্ঞান, মানে আল্লাহর বিধানের জ্ঞান। কাজেই এখানে বলা দুটি দান ভর্ৎসনার কষ্ট কমাতে দাঊদকে দেওয়া কোনো সান্ত্বনা নয়। এ তো নবীদের স্থায়ী সম্পদ, যা এখানে দুজনের ব্যাপারেই বলা হলো। আয়াত কোথাও তাঁদের একজনকে বেশি জ্ঞানী আর অন্যজনকে কম বলে ভাগ করে না। আয়াত শুধু জানায়, এই বিষয়ের বুঝ আল্লাহ দিয়েছিলেন সুলায়মানকে, আর বিচারশক্তি ও জ্ঞানের মূল সম্পদ দিয়েছিলেন দুজনকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Praised, and Not Condemned",
          "bn": "প্রশংসা আছে, নিন্দা নেই"
        },
        "p": [
          {
            "en": "Al-Baghawi and Ibn Kathir both preserve a line from al-Hasan al-Basri that reads the verse as a whole. Were it not for this verse, he says, you would think the judges had been ruined; but God praised this one for his soundness and commended that one for his effort. In Ibn Kathir's wording of the same, God praised Solomon and did not blame David. That is the point at the centre: the Qur'an lifts Solomon's ruling as the more apt for this case while leaving David uncensured, so it is not for us to say that David judged wrongly.",
            "bn": "বাগাভী ও ইবন কাসীর দুজনেই হাসান বসরীর একটি কথা সংরক্ষণ করেছেন, যা গোটা আয়াতটাকে একসঙ্গে পড়ে। তিনি বলেন, এ আয়াত না থাকলে আপনি ভাবতেন বিচারকেরা বুঝি ধ্বংস হয়ে গেছেন। কিন্তু আল্লাহ একজনের প্রশংসা করলেন সঠিক রায়ের জন্য, আর অন্যজনের তারিফ করলেন তাঁর ইজতিহাদের জন্য। ইবন কাসীরের ভাষায় একই কথা: আল্লাহ সুলায়মানের (আঃ) প্রশংসা করলেন, আর দাঊদকে (আঃ) দোষ দিলেন না। এটাই মূল কথা। কুরআন এই বিষয়ে সুলায়মানের রায়কে বেশি উপযুক্ত বলে তুলে ধরে, অথচ দাঊদকে কোনো ভর্ৎসনা করে না। তাই দাঊদ ভুল রায় দিয়েছিলেন, এমন কথা বলা আমাদের কাজ নয়।"
          },
          {
            "en": "Beneath that agreement the commentators genuinely differ, and Ma'arif al-Qur'an lays the dispute out from al-Qurtubi. Some hold that both prophets judged by ijtihad, David's ruling being valid jurisprudence and Solomon's the more fitting; Mujahid holds both judgements sound in their own right, David's strictly legal and Solomon's a settlement between the parties, the Qur'an itself saying reconciliation is better (4:128). Others hold that they judged by revelation and Solomon's ruling superseded David's. The verse is cited by every side. The article keeps the disagreement as a disagreement and takes no position beyond what all of them grant.",
            "bn": "এই ঐকমত্যের ভেতরেও তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে। মাআরিফুল কুরআন কুরতুবীর বরাতে বিতর্কটা খুলে বলে। কারও মতে দুই নবীই ইজতিহাদ করে রায় দিয়েছিলেন। দাঊদের (আঃ) রায় ফিকহের দিক থেকে সঠিক ছিল, আর সুলায়মানের (আঃ) রায় ছিল বেশি মানানসই। মুজাহিদের মতে দুই রায়ই নিজ নিজ জায়গায় সঠিক: দাঊদেরটা ছিল খাঁটি আইনি রায়, আর সুলায়মানেরটা দুই পক্ষের মধ্যে আপস। কুরআন নিজেই বলে, আপস করাই উত্তম (৪:১২৮)। আবার কারও মতে তাঁরা ওহির ভিত্তিতে রায় দিয়েছিলেন, আর সুলায়মানের রায় দাঊদের রায়কে রহিত করেছিল। প্রতিটি পক্ষই এই আয়াতকে দলিল হিসেবে আনে। এই লেখা মতভেদকে মতভেদ হিসেবেই রাখে, আর সবাই যা মানেন তার বাইরে কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Rewards, or One",
          "bn": "দুই সওয়াব, নাকি এক"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches to this verse a hadith in Sahih al-Bukhari from Amr ibn al-As, who heard the Messenger of God, may God's peace and blessings be upon him, say: If a judge gives a verdict and strives to be right and is correct, he has two rewards; and if he gives a verdict and strives and is wrong, he has one reward. Being in al-Bukhari, its grading is sahih. Ibn Kathir brings it to answer a judge named Iyas, who had wept fearing that a judge who erred after his best effort would go to the Fire. The hadith, Ibn Kathir says, refutes that fear outright.",
            "bn": "ইবন কাসীর এই আয়াতের সঙ্গে সহীহ বুখারীর একটি হাদিস যোগ করেন। আমর ইবনুল আস (রাঃ) রাসূলুল্লাহ ﷺ-কে বলতে শুনেছেন: বিচারক যখন রায় দেয়, সঠিকটা খুঁজতে চেষ্টা করে এবং সঠিক রায়ে পৌঁছায়, তার জন্য দুটি সওয়াব। আর যখন রায় দেয়, চেষ্টা করে, অথচ ভুল করে, তার জন্য একটি সওয়াব। হাদিসটি বুখারীতে আছে, তাই এর মান সহীহ। ইবন কাসীর এটি এনেছেন ইয়াস নামের এক বিচারকের কথার জবাবে। তিনি কেঁদেছিলেন এই ভয়ে যে সাধ্যমতো চেষ্টার পরও যে বিচারক ভুল করে, সে জাহান্নামে যাবে। ইবন কাসীর বলেন, হাদিসটি সেই ভয়কে সরাসরি নাকচ করে দেয়।"
          },
          {
            "en": "Two guards stand around this hadith so it is not misused. First, Ibn Kathir states plainly that the prophets, peace be upon them, are all protected and supported by God, so the ruling about a rewarded error is about human judges, not about David. Second, al-Baghawi is careful that this reward is not payment for being wrong; it is payment for the effort of seeking the truth, because that striving is itself an act of worship, while the sin of the error is lifted from a judge who spared no effort. Read this way, the hadith explains the verse rather than second-guessing a prophet.",
            "bn": "হাদিসটির যাতে অপব্যবহার না হয়, সে জন্য দুটি সতর্কতা আছে। প্রথমত, ইবন কাসীর পরিষ্কার বলেন, নবীগণ সবাই আল্লাহর হেফাজত ও সাহায্যে ছিলেন। কাজেই ভুলের জন্য সওয়াব পাওয়ার কথাটা মানুষ-বিচারকদের নিয়ে, দাঊদ (আঃ)-কে নিয়ে নয়। দ্বিতীয়ত, বাগাভী সাবধান করেন যে ওই সওয়াব ভুল করার জন্য নয়, সত্য খোঁজার চেষ্টার জন্য, কারণ সেই চেষ্টা নিজেই এক ইবাদত। আর যে বিচারক চেষ্টায় কোনো ত্রুটি রাখেননি, ভুলের গুনাহ তাঁর থেকে তুলে নেওয়া হয়। এভাবে পড়লে হাদিসটি আয়াতকে ব্যাখ্যা করে, কোনো নবীকে প্রশ্নের মুখে দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mountains Answered His Praise",
          "bn": "পর্বত জবাব দিত তাঁর প্রশংসায়"
        },
        "p": [
          {
            "en": "The verse then turns from the court to the hills: We subjected the mountains to glorify along with David, and the birds. As-Sa'di ties this to the man David was. He was among the most devoted of people, the most given to remembering, glorifying and magnifying God, and God had granted him a beauty and tenderness of voice given to no one else; so when he glorified and praised God, the silent mountains and the mute birds would answer him back. This, as-Sa'di adds, was God's grace and kindness to him, which is why the verse ends, and We were doing it.",
            "bn": "এরপর আয়াত আদালত থেকে ফিরে আসে পাহাড়ের দিকে: আমি পর্বতগুলোকে দাঊদের সঙ্গে তাসবীহ করতে অধীন করে দিয়েছিলাম, আর পাখিদেরও। সা'দী এটা জুড়ে দেন দাঊদ (আঃ) কেমন মানুষ ছিলেন তার সঙ্গে। তিনি ছিলেন সবচেয়ে ইবাদতগুজার মানুষদের একজন, আল্লাহর জিকির, তাসবীহ ও মহিমা-ঘোষণায় সবার আগে; আর আল্লাহ তাঁকে এমন সুন্দর ও কোমল কণ্ঠ দিয়েছিলেন যা আর কাউকে দেননি। তাই তিনি যখন আল্লাহর তাসবীহ ও প্রশংসা করতেন, নীরব পর্বত আর নির্বাক পাখিরা তাঁকে জবাব দিত। সা'দী বলেন, এ ছিল তাঁর প্রতি আল্লাহর অনুগ্রহ ও ইহসান, আর সে জন্যই আয়াত শেষ হয়, আর এসব আমিই করতাম।"
          },
          {
            "en": "The commentators picture the joining slightly differently. Ibn Kathir ties it to the beauty of his voice reciting his book, the Zabur: when he chanted it the birds would halt in the air and answer him, and the mountains would echo his words back. Al-Baghawi gathers the readings: Wahb has the mountains and birds answer his glorifying; Ibn Abbas has David understanding the glorifying of stone and tree; some say that when David flagged, God let him hear the mountains and birds glorify to revive his own longing to glorify. The whole scene is praise answered by praise.",
            "bn": "এই যোগ দেওয়ার ছবিটা তাফসীরকারেরা কিছুটা ভিন্নভাবে আঁকেন। ইবন কাসীর এটা জোড়েন তাঁর কিতাব যাবূর তিলাওয়াতের সুন্দর কণ্ঠের সঙ্গে: তিনি যখন সুর করে পড়তেন পাখিরা বাতাসে থেমে যেত আর তাঁকে জবাব দিত, পর্বত তাঁর কথার প্রতিধ্বনি ফিরিয়ে দিত। বাগাভী পাঠগুলো একত্র করেন: ওহবের বর্ণনায় পর্বত ও পাখি তাঁর তাসবীহের জবাব দিত; ইবন আব্বাসের (রাঃ) বর্ণনায় দাঊদ (আঃ) পাথর ও গাছের তাসবীহ বুঝতেন; কেউ বলেন, দাঊদ শিথিল হলে আল্লাহ তাঁকে পর্বত ও পাখির তাসবীহ শোনাতেন, যাতে তাঁর নিজের তাসবীহের আগ্রহ আবার জেগে ওঠে। গোটা দৃশ্যটাই প্রশংসার জবাবে প্রশংসা।"
          }
        ]
      },
      {
        "h": {
          "en": "What Their Glorifying Means",
          "bn": "তাদের তাসবীহের অর্থ"
        },
        "p": [
          {
            "en": "What is this glorifying, yusabbihna? Qatadah, in both at-Tabari and al-Qurtubi, reads it as they pray along with David when he prayed, taking tasbih here as prayer. Al-Qurtubi records this and Wahb's reading that the mountains answered David's glorifying, and calls both possible. He adds a note on the word itself: tasbih is derived from sibaha, the sense of coursing or moving, and points to the parallel command elsewhere, O mountains, echo with him (34:10). At-Tabari, closing the verse, glosses and We were doing it as, We had already decreed in the Mother of the Book that We would do this and subject the mountains and the birds with David.",
            "bn": "এই তাসবীহ, ইউসাব্বিহনা, মানে কী? তাবারী ও কুরতুবী দুজনেই কাতাদার মত এনেছেন: দাঊদ (আঃ) যখন নামাজ পড়তেন, তারাও তাঁর সঙ্গে নামাজ পড়ত। অর্থাৎ এখানে তাসবীহ মানে নামাজ। কুরতুবী এই মত এবং ওহবের মত, অর্থাৎ পর্বত দাঊদের তাসবীহের জবাব দিত, দুটোই উল্লেখ করে দুটোকেই সম্ভব বলেন। শব্দটা নিয়েও তিনি একটা কথা বলেন: তাসবীহ এসেছে সিবাহা থেকে, যার অর্থ ছুটে চলা। সঙ্গে তিনি অন্য আয়াতের সেই নির্দেশের কথা মনে করিয়ে দেন: হে পর্বত, তার সঙ্গে প্রতিধ্বনি তোলো (৩৪:১০)। আয়াতের শেষে তাবারী আর এসব আমিই করতাম-এর ব্যাখ্যা দেন এভাবে: উম্মুল কিতাবে আমি আগেই ঠিক করে রেখেছিলাম যে এটা করব, দাঊদের সঙ্গে পর্বত ও পাখিকে অধীন করে দেব।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the theological line. The melodious voice was an outward gift, but the birds and mountains joining David in praise was a miracle; and a miracle need not assume that stones and birds already possess life and mind, for a miracle can grant awareness to what lacked it. Al-Qurtubi presses the same point from the other side: because mountains do not reason, their glorifying is itself a proof, a sign pointing back to the God who made them speak. Either way the wonder is not the hillside but the One who set it answering, which is why the verse seals it, and We were doing it.",
            "bn": "মাআরিফুল কুরআন এখানে আকীদার দিকটা স্পষ্ট করে। সুরেলা কণ্ঠ ছিল বাহ্যিক একটা দান, কিন্তু পাখি ও পর্বতের দাঊদের (আঃ) সঙ্গে প্রশংসায় যোগ দেওয়া ছিল মু‘জিযা। আর মু‘জিযার জন্য ধরে নিতে হয় না যে পাথর আর পাখির আগে থেকেই প্রাণ ও বুদ্ধি আছে। যার চেতনা নেই, মু‘জিযা তাকেও চেতনা দিতে পারে। কুরতুবী অন্য দিক থেকে একই কথা জোর দিয়ে বলেন: পর্বতের যেহেতু বুদ্ধি নেই, তাই তাদের তাসবীহ নিজেই এক প্রমাণ, এক নিদর্শন, যা দেখিয়ে দেয় সেই আল্লাহকে যিনি তাদের মুখে কথা দিয়েছেন। যেভাবেই দেখি, বিস্ময়টা পাহাড়ে নয়, তাঁর মধ্যে, যিনি পাহাড়কে জবাব দিতে লাগিয়েছেন। সে জন্যই আয়াত শেষ হয় এই কথায়: আর এসব আমিই করতাম।"
          }
        ]
      },
      {
        "h": {
          "en": "The Field and the Hillside",
          "bn": "ক্ষেত আর পাহাড়ের ঢাল"
        },
        "p": [
          {
            "en": "Set the two halves of the verse together and one lesson runs through both. In the court, wisdom is a gift given, not a rank seized; the younger prophet's better answer takes nothing from the elder, because to each God gave judgement and knowledge. Ma'arif draws from the same story the manner Umar urged on his judges, to seek a settlement before a verdict, since a verdict leaves the loser resentful while a settlement removes the ill will. The one who is corrected here loses nothing, and the one who corrects claims nothing; the understanding was God's to give.",
            "bn": "আয়াতের দুই অংশ পাশাপাশি রাখুন, দুটোতেই একই শিক্ষা পাবেন। আদালতে প্রজ্ঞা আল্লাহর দেওয়া দান, কেড়ে নেওয়া পদমর্যাদা নয়। ছোট নবীর ভালো উত্তর বড়জনের কিছুই কমায় না, কারণ দুজনকেই আল্লাহ দিয়েছেন বিচারশক্তি ও জ্ঞান। মাআরিফ এই ঘটনা থেকে উমর (রাঃ)-এর সেই নীতির কথা আনে, যা তিনি তাঁর বিচারকদের বারবার বলতেন: রায় দেওয়ার আগে আপসের চেষ্টা করা হোক। কারণ রায় হেরে যাওয়া পক্ষের মনে ক্ষোভ রেখে যায়, আর আপস মন থেকে বিদ্বেষ মুছে দেয়। এখানে যাঁকে শুধরে দেওয়া হলো তিনি কিছুই হারান না, আর যিনি শুধরে দিলেন তিনিও কিছু দাবি করেন না। বুঝ দেওয়ার মালিক তো আল্লাহ।"
          },
          {
            "en": "On the hillside the same truth stands without a courtroom. The mountains and birds keep up a glorifying that needs no audience and claims no credit, and God says of the whole scene, We were doing it. A reader who wants the verse to crown a favourite prophet leaves empty-handed; a reader who wants to learn how to be corrected, and how to join a creation already praising, leaves with both hands full. The field settled a dispute; the hills settled a heart. Both point past the servant to the God who gives the wisdom and answers the praise.",
            "bn": "পাহাড়ের ঢালে কোনো আদালত নেই, তবু সেখানেও একই সত্য। পর্বত আর পাখিরা অবিরাম তাসবীহ করে যায়; তার কোনো দর্শক লাগে না, কোনো কৃতিত্বের দাবিও নেই। আর গোটা দৃশ্য নিয়ে আল্লাহ বলেন, এসব আমিই করতাম। যে পাঠক চান আয়াতটা তাঁর প্রিয় নবীর মাথায় মুকুট পরাক, তিনি খালি হাতে ফেরেন। আর যিনি শিখতে চান কীভাবে শুধরে দেওয়াকে মেনে নিতে হয়, কীভাবে আগে থেকেই প্রশংসারত সৃষ্টির সঙ্গে যোগ দিতে হয়, তিনি দুই হাত ভরে ফেরেন। ক্ষেত মিটিয়েছিল একটা বিবাদ, পাহাড় শান্ত করেছিল একটা হৃদয়। দুটোই বান্দাকে ছাড়িয়ে দেখিয়ে দেয় সেই আল্লাহকে, যিনি প্রজ্ঞা দেন আর প্রশংসার জবাব দেন।"
          }
        ]
      }
    ]
  },
  "21:81": {
    "sections": [
      {
        "h": {
          "en": "A Wind Placed Under Him",
          "bn": "যে বাতাস তাঁর অধীন হলো"
        },
        "p": [
          {
            "en": "The verses before this one gather the gifts of David: mountains and birds glorifying with him (21:79), and the craft of armour taught to him for people's protection, closing on a question, so will you then be grateful? (21:80). Then, without a new verb, the verse turns: wa-li-Sulaymana r-riha, and to Solomon the wind. The commentators supply the verb from what came before. At-Tabari, al-Qurtubi, al-Baghawi and Ibn Kathir all read it as sakhkharna, We subjected, and as-Sa'di writes the same. The wind is the object of God's act before it is anything else.",
            "bn": "এর আগের আয়াতগুলোতে দাঊদ (আঃ)-এর নিয়ামতের তালিকা। পাহাড় আর পাখি তাঁর সঙ্গে তাসবীহ পড়ত (২১:৭৯)। মানুষের সুরক্ষার জন্য তাঁকে বর্ম বানানোর কৌশল শেখানো হয়েছিল, আর সে কথা শেষ হয় একটি প্রশ্নে: তবে কি তোমরা কৃতজ্ঞ হবে? (২১:৮০)। এরপর নতুন কোনো ক্রিয়া ছাড়াই আয়াত মোড় নেয়: ওয়া লিসুলায়মানার রীহা, আর সুলায়মানের জন্য বাতাস। ক্রিয়াটা মুফাসসিরগণ আগের কথা থেকে টেনে আনেন। তাবারী, কুরতুবী, বাগাভী ও ইবন কাসীর সবাই একে পড়েন সাখখারনা, অর্থাৎ আমি অধীন করে দিয়েছিলাম। সা'দীও একই কথা লেখেন। কাজেই বাতাস এখানে সবার আগে আল্লাহর কাজের বিষয়, তারপর অন্য কিছু।"
          },
          {
            "en": "At-Tabari keeps a line from Qatadah that sets the gift in its lineage. God made Solomon heir to David, Qatadah says, passing to him his prophethood and his kingship, and added to that by subjecting to him the wind and the devils. His comment also covers the devils of the next verse (21:82), which has its own reflection. Here the subject is the wind alone, and the shape of the sentence keeps the Giver first: what Solomon had, he had because it was given.",
            "bn": "তাবারী কাতাদার একটি কথা রেখে দিয়েছেন, যা এই নিয়ামতকে তার উত্তরাধিকারের সঙ্গে জুড়ে দেয়। কাতাদা বলেন, আল্লাহ সুলায়মান (আঃ)-কে দাঊদ (আঃ)-এর উত্তরসূরি করলেন, তাঁকে দিলেন পিতার নবুওয়াত আর রাজত্ব। তার উপর বাড়তি দিলেন বাতাস আর শয়তানদের অধীন করে দেওয়া। তাঁর এ কথা পরের আয়াতের শয়তানদেরও ছুঁয়ে যায় (২১:৮২), তবে সে আয়াতের আলোচনা আলাদা। এখানে কথা শুধু বাতাস নিয়ে, আর বাক্যের গড়নই দাতাকে রাখে সবার আগে। সুলায়মানের যা ছিল, তা ছিল কারণ তা তাঁকে দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "With David, For Solomon",
          "bn": "দাঊদের সঙ্গে, সুলায়মানের জন্য"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an notices a small difference in the prepositions. Of David the Qur'an said wa-sakhkharna ma'a Dawuda, We subjected with David the mountains and the birds; of Solomon it says li-Sulayman, for Solomon. Citing Ruh al-Ma'ani, which takes it from al-Baydawi, Ma'arif reads a hint that the two subjections differed. The mountains and birds praised God together with David without any command from him. The wind acted on Solomon's commands and carried him where and when he wished. The verse states that second half in its own words: tajri bi-amrihi, running by his command.",
            "bn": "মাআরিফুল কুরআন দুটি অব্যয়ের ছোট্ট এক পার্থক্যে চোখ রাখে। দাঊদ (আঃ)-এর বেলায় কুরআন বলেছে ওয়া সাখখারনা মাআ দাঊদা, দাঊদের সঙ্গে আমি পাহাড় আর পাখিদের অধীন করেছিলাম। আর সুলায়মান (আঃ)-এর বেলায় বলছে লিসুলায়মান, সুলায়মানের জন্য। রূহুল মাআনীর বরাতে, যা আবার বাইদাবী থেকে নেওয়া, মাআরিফ এখানে ইঙ্গিত পায় যে দুই অধীনতা এক রকম ছিল না। পাহাড় আর পাখি দাঊদের সঙ্গে আল্লাহর তাসবীহ পড়ত, তাঁর কোনো হুকুম ছাড়াই। কিন্তু বাতাস চলত সুলায়মানের হুকুমে, তিনি যেখানে যখন চাইতেন তাঁকে নিয়ে যেত। দ্বিতীয় কথাটা আয়াত নিজেই বলে দেয়: তাজরী বিআমরিহী, তাঁর হুকুমে বয়ে চলত।"
          },
          {
            "en": "The command is real, but it sits inside a larger command. The sentence opens with what God did and closes with what God knows; Solomon's command stands between them, the channel through which a subjected thing moved. Al-Qurtubi records that Abd ar-Rahman al-A'raj, as-Sulami and Abu Bakr read ar-rihu in the nominative: to Solomon belonged the subjecting of the wind. At-Tabari, naming al-A'raj, permits no reading but the accusative of the cities' readers, on which the authoritative reciters agree.",
            "bn": "হুকুমটা সত্যিই তাঁর, তবে তা আরেকটি বড় হুকুমের ভেতরে। বাক্য শুরু হয় আল্লাহ কী করলেন তা দিয়ে, আর শেষ হয় আল্লাহ কী জানেন তা দিয়ে। মাঝখানে সুলায়মানের হুকুম, যার পথ ধরে অধীন করা জিনিসটি চলত। কুরতুবী জানান, আবদুর রহমান আল-আ'রাজ, সুলামী ও আবু বকর পড়েছেন আর-রীহু, পেশ দিয়ে। তখন অর্থ দাঁড়ায়: সুলায়মানের জন্য ছিল বাতাসকে অধীন করে দেওয়া। তাবারী আল-আ'রাজের নাম উল্লেখ করে বলেন, শহরগুলোর কারীদের যবরযুক্ত পাঠ ছাড়া অন্য কিছু তিনি অনুমোদন করেন না, কারণ নির্ভরযোগ্য কারীগণ তাতে একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "Storming, or Simply Swift",
          "bn": "প্রচণ্ড, নাকি কেবল দ্রুত"
        },
        "p": [
          {
            "en": "Asifatan describes the wind as it ran. At-Tabari defines its 'usuf as the intensity of its blowing, and quotes Ibn Zayd: storming means strong. Al-Qurtubi gives the lexicon. The Arabs say 'asafat ar-rih when the wind grew strong, so it is a wind 'asif and 'usuf, and in the dialect of Banu Asad a'safat, with mu'sif and mu'sifa. He traces the word to al-'asf, straw, the wind's force being named for the way it sends chaff flying. The Muyassar glosses it as fierce in its blowing, and adds that it carried Solomon and those with him.",
            "bn": "আসিফাতান শব্দটি চলমান বাতাসের বিশেষণ। তাবারী এর উসূফের ব্যাখ্যা দেন বাতাস বয়ে যাওয়ার তীব্রতা বলে, আর ইবন যায়দের কথা আনেন: আসিফা মানে প্রবল। কুরতুবী আনেন অভিধানের কথা। বাতাস জোরালো হলে আরবরা বলে আসাফাতির রীহ, তখন সে বাতাস আসিফ ও উসূফ। বনু আসাদের ভাষায় বলা হয় আ'সাফাত, মু'সিফ ও মু'সিফা। তিনি শব্দটির মূল খুঁজে পান আল-আসফে, যার মানে খড়। বাতাসের জোরের নাম হয়েছে খড়কুটো উড়িয়ে নেওয়ার ধরন থেকে। মুয়াসসার এর অর্থ করে প্রচণ্ড বেগে বয়ে যাওয়া, আর যোগ করে যে বাতাস সুলায়মান ও তাঁর সঙ্গীদের বহন করত।"
          },
          {
            "en": "As-Sa'di takes another line. For him 'asifatan means sari'atan fi mururiha, swift in its passing, which puts the stress on speed rather than violence. Ma'arif al-Qur'an gives the literal sense as a strong and violent wind. Most commentators read the word as force; as-Sa'di lets that force be read as pace. The distinction matters at once, because elsewhere the Qur'an describes Solomon's wind with a word that seems to point the other way.",
            "bn": "সা'দী অন্য পথে যান। তাঁর কাছে আসিফাতান মানে সারীআতান ফী মুরূরিহা, চলার পথে দ্রুতগামী। এতে জোর পড়ে গতির উপর, প্রচণ্ডতার উপর নয়। মাআরিফুল কুরআন এর আক্ষরিক অর্থ দেয় জোরালো ও প্রচণ্ড বাতাস। অধিকাংশ মুফাসসির শব্দটিতে শক্তির কথা পড়েন, আর সা'দী সেই শক্তিকে গতি হিসেবেও পড়ার সুযোগ রাখেন। পার্থক্যটা এখনই কাজে লাগে। কারণ কুরআনের অন্য জায়গায় সুলায়মানের বাতাসের জন্য এমন শব্দ এসেছে, যা আপাতদৃষ্টিতে উল্টো দিকে ইঙ্গিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Wind, Two Descriptions",
          "bn": "এক বাতাস, দুই বর্ণনা"
        },
        "p": [
          {
            "en": "In 38:36 God says: so We subjected to him the wind, running by his command, rukha'an, gently, wherever he aimed. Al-Qurtubi defines rukha' as soft. Al-Baghawi puts the question directly: if it is said that elsewhere He called it gentle, and rukha' is softness, how is it storming here? His answer is that the wind was under Solomon's command. If he wished it to blow hard it blew hard, and if he wished it to soften it softened. On this reading the two verses describe one wind under one command, each naming a mode it took.",
            "bn": "৩৮:৩৬ আয়াতে আল্লাহ বলেন: অতঃপর আমি বাতাসকে তাঁর অধীন করে দিলাম, তা তাঁর হুকুমে মৃদুভাবে বয়ে যেত, রুখাআন, যেখানে তিনি যেতে চাইতেন। কুরতুবী রুখাআর অর্থ করেন কোমল। বাগাভী প্রশ্নটা সরাসরি তোলেন: যদি বলা হয়, অন্য জায়গায় তো বলেছেন মৃদু, আর রুখাআ মানে কোমলতা, তাহলে এখানে প্রচণ্ড কেন? তাঁর জবাব: বাতাস ছিল সুলায়মানের হুকুমের অধীন। তিনি চাইলে তা জোরে বইত, চাইলে নরম হয়ে যেত। এই পাঠে দুই আয়াত একই বাতাসের কথা বলে, যা একই হুকুমে চলে। প্রতিটি আয়াত তার একেকটি অবস্থার নাম দেয়।"
          },
          {
            "en": "A second reconciliation comes in a report from Wahb ibn Munabbih, carried by at-Tabari, al-Qurtubi and al-Baghawi. Setting out on campaign, Solomon had a wooden frame raised and loaded with people, mounts and weapons. He ordered the storming wind, which went beneath the frame and lifted it; once it was aloft he ordered the gentle wind, which bore it a month's journey in its going and a month in its return. At-Tabari's chain runs through Ibn Ishaq from some of the people of knowledge, and inside the account stand the words: as they claim.",
            "bn": "দ্বিতীয় সমাধান আসে ওয়াহব ইবন মুনাব্বিহের এক বর্ণনায়, যা তাবারী, কুরতুবী ও বাগাভী তিনজনই এনেছেন। যুদ্ধযাত্রার সময় সুলায়মান কাঠের একটি মাচা খাড়া করাতেন। তার উপর তোলা হতো মানুষ, বাহন আর যুদ্ধের সরঞ্জাম। তারপর তিনি প্রচণ্ড বাতাসকে হুকুম দিতেন। সে মাচার নিচে ঢুকে তাকে তুলে নিত। উপরে উঠে গেলে হুকুম দিতেন মৃদু বাতাসকে, আর সে তা বয়ে নিত যাওয়ার পথে এক মাসের দূরত্ব, ফেরার পথে আরও এক মাসের। তাবারীর সনদ ইবন ইসহাক হয়ে কয়েকজন অজ্ঞাতনামা আলেমের মাধ্যমে ওয়াহব পর্যন্ত গেছে। আর বর্ণনার ভেতরেই আছে এই কথা: যেমনটা তারা দাবি করে।"
          },
          {
            "en": "Ma'arif al-Qur'an offers a third. In itself the wind was strong enough to cover two months' journey in a day, yet it raised no turbulence, and it is reported that no bird was ever harmed by its speed. Al-Baghawi's text of Wahb has a similar line: the gentle wind passed over his camp and over a sown field without stirring it, raising dust or hurting a bird. Each reconciles in his own way, and none treats the two verses as at odds.",
            "bn": "মাআরিফুল কুরআন দেয় তৃতীয় একটি ব্যাখ্যা। বাতাস নিজে এত শক্তিশালী ছিল যে এক দিনে দুই মাসের পথ পাড়ি দিত, তবু কোনো তোলপাড় তুলত না। বর্ণিত আছে, তার গতিতে কোনো পাখির কখনো ক্ষতি হয়নি। বাগাভীর উদ্ধৃত ওয়াহবের বর্ণনাতেও একই রকম কথা আছে: মৃদু বাতাস তাঁর ছাউনি আর ফসলের খেতের উপর দিয়ে যেত, কিছু নাড়াত না, ধুলো ওড়াত না, কোনো পাখিকে কষ্ট দিত না। প্রত্যেকে নিজের মতো করে মিলিয়েছেন, কেউই দুই আয়াতকে পরস্পরবিরোধী মনে করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Home to the Blessed Land",
          "bn": "বরকতময় ভূমিতে ফেরা"
        },
        "p": [
          {
            "en": "Ila l-ardi llati barakna fiha: toward the land in which We placed blessing. The commentators who name it all say ash-Sham, greater Syria: at-Tabari, al-Qurtubi, al-Baghawi, Ibn Kathir and as-Sa'di, with at-Tabari also quoting Ibn Zayd for it. The Muyassar is more specific, naming the land of Bayt al-Maqdis in ash-Sham and explaining the blessing as abundant good things. The phrase has already appeared in this surah. A few verses earlier God brought Abraham and Lot to safety, ila l-ardi llati barakna fiha lil-'alamin, to the land We blessed for all the worlds (21:71).",
            "bn": "ইলাল আরদিল্লাতী বারাকনা ফীহা: সেই ভূমির দিকে, যাতে আমি বরকত রেখেছি। যে মুফাসসিরগণ ভূমিটির নাম বলেছেন, সবাই বলেছেন শাম: তাবারী, কুরতুবী, বাগাভী, ইবন কাসীর ও সা'দী। তাবারী এর পক্ষে ইবন যায়দের কথাও আনেন। মুয়াসসার আরও নির্দিষ্ট করে বলে, শামের বাইতুল মাকদিসের ভূমি, আর বরকত মানে প্রচুর কল্যাণ। কথাটা এ সূরায় আগেও এসেছে। কয়েক আয়াত আগে আল্লাহ ইবরাহীম (আঃ) ও লূত (আঃ)-কে উদ্ধার করে নিয়ে গিয়েছিলেন ইলাল আরদিল্লাতী বারাকনা ফীহা লিল আলামীন, সেই ভূমিতে যাতে আমি বিশ্ববাসীর জন্য বরকত রেখেছি (২১:৭১)।"
          },
          {
            "en": "Why say the wind ran toward that land, when Solomon travelled far beyond it? At-Tabari answers: the wind carried Solomon and his companions wherever he wished and then brought him back to his home in ash-Sham, and for that reason it was said, to the land We blessed. Al-Baghawi says the same, and al-Qurtubi gives it as something reported. As-Sa'di fills in the picture: ash-Sham was where Solomon was settled, so he would go out on the wind east and west, and its shelter and return were the blessed land. The journeys ranged wide; the homecoming was fixed.",
            "bn": "সুলায়মান (আঃ) তো সে ভূমির বহু দূরেও সফর করতেন। তাহলে বাতাস সেদিকে বইত, এ কথা কেন? তাবারীর জবাব: বাতাস সুলায়মান ও তাঁর সঙ্গীদের যেখানে তিনি চাইতেন নিয়ে যেত, তারপর শামে তাঁর নিবাসে ফিরিয়ে আনত। এ কারণেই বলা হয়েছে, বরকতময় ভূমির দিকে। বাগাভীও একই কথা বলেন, আর কুরতুবী এটাকে বর্ণিত কথা হিসেবে আনেন। সা'দী ছবিটা পূর্ণ করেন: শাম ছিল সুলায়মানের স্থায়ী আবাস। তিনি বাতাসে চড়ে পূর্বে-পশ্চিমে যেতেন, আর বাতাসের আশ্রয় ও ফেরার জায়গা ছিল সেই বরকতময় ভূমি। সফর ছড়িয়ে যেত বহু দূর, কিন্তু ফেরার ঠিকানা ছিল একটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports of a Flying Court",
          "bn": "উড়ন্ত দরবারের কাহিনি"
        },
        "p": [
          {
            "en": "The commentators also carry descriptions of how the wind bore Solomon, and these need careful handling. Ibn Kathir writes that he had a platform of wood holding everything his kingdom required, horses, camels, tents and troops; he would order the wind to carry it, the wind would go beneath and lift it, and birds shaded him from the heat until it set him down where he wished. He adds a report Ibn Abi Hatim gives with the words it was mentioned, reaching Sa'id ibn Jubayr: six hundred thousand chairs were set out, believing humans nearest Solomon, believing jinn behind them, birds above.",
            "bn": "বাতাস কীভাবে সুলায়মান (আঃ)-কে বহন করত, তার বর্ণনাও তাফসীরে আছে। এগুলো সাবধানে ধরতে হয়। ইবন কাসীর লেখেন, তাঁর কাঠের একটি পাটাতন ছিল। তাতে রাখা হতো রাজ্যের সব প্রয়োজনীয় জিনিস: ঘোড়া, উট, তাঁবু আর সৈন্য। তিনি বাতাসকে হুকুম দিতেন, বাতাস নিচে ঢুকে তা তুলে নিত। পাখিরা রোদের তাপ থেকে তাঁকে ছায়া দিত, যতক্ষণ না বাতাস তাঁকে কাঙ্ক্ষিত জায়গায় নামিয়ে দিত। এরপর তিনি ইবন আবী হাতিমের একটি বর্ণনা আনেন, যা শুরু হয় 'উল্লেখ করা হয়েছে' কথাটি দিয়ে এবং সাঈদ ইবন জুবাইর পর্যন্ত পৌঁছায়। তাতে আছে, ৬ লাখ চেয়ার পাতা হতো। তাঁর কাছে বসত মুমিন মানুষ, তাদের পেছনে মুমিন জিন, আর উপরে পাখিরা।"
          },
          {
            "en": "Al-Baghawi gathers more. Muqatil says the devils wove Solomon a carpet a parasang square, of gold worked into silk, with a golden pulpit at its centre and thousands of chairs around it. Ibn Zayd describes a wooden vessel with a thousand corners. An unattributed report traces a route from Iraq to China and back through Persia to ash-Sham. None of these reaches back to the Prophet ﷺ. They belong to the isra'iliyyat, narratives of earlier nations that the commentators record but cannot verify.",
            "bn": "বাগাভী আরও বর্ণনা জড়ো করেন। মুকাতিল বলেন, শয়তানরা সুলায়মানের জন্য এক ফারসাখ লম্বা ও এক ফারসাখ চওড়া একটি গালিচা বুনেছিল, রেশমে সোনার কাজ করা। মাঝখানে সোনার মিম্বার, চারপাশে হাজার হাজার চেয়ার। ইবন যায়দ বর্ণনা করেন হাজার কোণওয়ালা এক কাঠের বাহনের কথা। কারও নাম ছাড়া আসা এক বর্ণনায় আছে ইরাক থেকে চীন, তারপর পারস্য হয়ে শামে ফেরার পথের বিবরণ। এর কোনোটিই নবী ﷺ পর্যন্ত পৌঁছায় না। এগুলো ইসরাঈলিয়াতের অন্তর্ভুক্ত, অর্থাৎ পূর্ববর্তী জাতিগুলোর এমন কাহিনি, যা মুফাসসিরগণ লিখে রেখেছেন কিন্তু যাচাই করতে পারেননি।"
          },
          {
            "en": "The commentators themselves signal the weight of these reports. At-Tabari keeps as they claim inside Wahb's account, al-Qurtubi opens his summary with it is reported, and Ibn Abi Hatim's report comes with it was mentioned. The Qur'an itself states only that the wind ran by Solomon's command toward the blessed land; 38:36 adds that it ran gently wherever he aimed, and 34:12 that its morning course was a month and its evening course a month. What the Qur'an says is affirmed. The rest is recorded as report, and this article builds nothing on it.",
            "bn": "এসব বর্ণনার ওজন কতটুকু, মুফাসসিরগণ নিজেরাই তার ইশারা দিয়ে গেছেন। তাবারী ওয়াহবের বর্ণনার ভেতরে 'যেমনটা তারা দাবি করে' কথাটা রেখে দেন। কুরতুবী তাঁর সারকথা শুরু করেন 'বর্ণিত আছে' বলে। আর ইবন আবী হাতিমের বর্ণনা আসে 'উল্লেখ করা হয়েছে' বলে। কুরআন নিজে শুধু এটুকু বলে যে বাতাস সুলায়মানের হুকুমে বরকতময় ভূমির দিকে বইত। ৩৮:৩৬ আয়াত যোগ করে, তিনি যেখানে চাইতেন সেখানে তা মৃদুভাবে বইত। আর ৩৪:১২ আয়াত বলে, তার সকালের যাত্রা এক মাসের, বিকেলের যাত্রাও এক মাসের। কুরআন যা বলে, তা মেনে নেওয়া হয়। বাকিটা বর্ণনা হিসেবেই লিপিবদ্ধ, এ লেখা তার উপর কিছুই দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing Where Gifts Belong",
          "bn": "নিয়ামত কোথায় মানায়"
        },
        "p": [
          {
            "en": "Wa-kunna bi-kulli shay'in 'alimin: and We are, of all things, Knowing. At-Tabari reads it as God saying that in all He did for Solomon, subjecting the wind to him and granting him kingship and the good of creation, He acted from knowledge of where that gift belonged; He knows all things, and nothing is hidden from Him. Al-Qurtubi glosses: knowing how to govern everything We did. The Muyassar and as-Sa'di say God's knowledge encompassed all things, as-Sa'di adding that God knew of David and Solomon what brought them to the gifts described.",
            "bn": "ওয়া কুন্না বিকুল্লি শাইয়িন আলিমীন: আর আমি সব বিষয়ে অবগত। তাবারী এর অর্থ করেন এভাবে: সুলায়মানের জন্য আল্লাহ যা কিছু করেছেন, বাতাসকে অধীন করা, রাজত্ব দেওয়া, সৃষ্টির কল্যাণ দান করা, সবই করেছেন এ জ্ঞান নিয়ে যে নিয়ামতটি কোথায় মানায়। তিনি সবকিছু জানেন, কিছুই তাঁর কাছে গোপন নয়। কুরতুবীর ব্যাখ্যা: আমি যা কিছু করেছি, তার পরিচালনা কীভাবে করতে হয় তা আমি জানি। মুয়াসসার ও সা'দী বলেন, আল্লাহর জ্ঞান সবকিছুকে ঘিরে আছে। সা'দী যোগ করেন, দাঊদ ও সুলায়মানের মধ্যে আল্লাহ এমন কিছু জানতেন, যা তাঁদের এসব নিয়ামত পর্যন্ত পৌঁছে দিয়েছে।"
          },
          {
            "en": "Al-Baghawi draws the moral thread most clearly. God knew, he says, that what Solomon was given, the wind and the rest, would call him to humble himself before his Lord. Ibn Kathir carries a report from Abd Allah ibn Ubayd ibn Umayr that pictures exactly that. As the wind raised Solomon high, he kept his head bowed, looking neither right nor left, out of reverence for God and in gratitude, knowing how small his own state was within God's dominion. That too is a report and not a word of the Prophet ﷺ, but it agrees with what al-Baghawi reads in the verse.",
            "bn": "নৈতিক সূত্রটা সবচেয়ে স্পষ্ট করে টানেন বাগাভী। তিনি বলেন, আল্লাহ জানতেন সুলায়মান (আঃ)-কে যা দেওয়া হয়েছে, বাতাস ও অন্যান্য নিয়ামত, তা তাঁকে রবের সামনে আরও নত হতে ডাকবে। ইবন কাসীর আবদুল্লাহ ইবন উবাইদ ইবন উমাইরের একটি বর্ণনা আনেন, যাতে ঠিক এই ছবিই ফুটে ওঠে। বাতাস যখন সুলায়মানকে অনেক উঁচুতে তুলে নিত, তিনি মাথা নিচু করে রাখতেন, ডানে-বামে তাকাতেন না। এ ছিল আল্লাহর প্রতি সম্মান আর কৃতজ্ঞতা থেকে, কারণ তিনি জানতেন আল্লাহর রাজত্বের মধ্যে তাঁর নিজের অবস্থান কত ছোট। এটাও একটি বর্ণনা, নবী ﷺ-এর বাণী নয়। তবে বাগাভী আয়াত থেকে যা পড়েন, তার সঙ্গে এটি মিলে যায়।"
          },
          {
            "en": "This is why the subjection must not be read as Solomon's own power. Sakhkharna is God's verb; bi-amrihi is Solomon's command inside it, effective because it was made effective. Qatadah's word for the gift is that God added it, and at-Tabari explains the closing as God placing it where He knew it belonged. In 34:12 the jinn who worked for Solomon did so bi-idhni rabbihi, by the permission of his Lord. The next verse here ends the same way, and We were guarding them (21:82). In this passage power is always held from above.",
            "bn": "এ কারণেই এই অধীনতাকে সুলায়মানের নিজস্ব ক্ষমতা ভাবা চলে না। সাখখারনা আল্লাহর ক্রিয়া। বিআমরিহী হলো তার ভেতরে সুলায়মানের হুকুম, যা কার্যকর হয়েছে কারণ আল্লাহ তা কার্যকর করেছেন। কাতাদা এই নিয়ামতকে বলেছেন আল্লাহর বাড়তি দান। আর তাবারী আয়াতের শেষাংশ ব্যাখ্যা করেন এভাবে যে, আল্লাহ জানতেন নিয়ামতটি কোথায় রাখতে হবে। ৩৪:১২ আয়াতে যে জিনেরা সুলায়মানের জন্য কাজ করত, তারা করত বিইযনি রাব্বিহী, তাঁর রবের অনুমতিতে। এখানকার পরের আয়াতও শেষ হয় একইভাবে: আর আমি তাদের পাহারা দিতাম (২১:৮২)। এ অংশে ক্ষমতা সবসময় উপর থেকে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking the Storm's Good",
          "bn": "ঝড়ের কল্যাণ চাওয়া"
        },
        "p": [
          {
            "en": "No commentator fetched for this verse attaches a hadith of the Prophet ﷺ to it. A narration in Sahih Muslim (899), not attached to this verse, shows how the Prophet ﷺ met a strong wind himself. Aishah reports that whenever the wind blew stormily, idha 'asafati r-rih, from the root of this verse's 'asifatan, he would say: O Allah, I ask You for its good, the good of what is in it, and the good of what it was sent with; and I seek refuge with You from its evil, the evil of what is in it, and the evil of what it was sent with.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর নবী ﷺ-এর কোনো হাদীস এর সঙ্গে যুক্ত করেনি। সহীহ মুসলিমের একটি বর্ণনা (৮৯৯), যা এ আয়াতের সঙ্গে যুক্ত নয়, দেখায় প্রবল বাতাসের সামনে নবী ﷺ নিজে কী করতেন। আয়েশা (রাঃ) বলেন, বাতাস যখন ঝড়ের বেগে বইত, ইযা আসাফাতির রীহ, যা এ আয়াতের আসিফাতান শব্দেরই ধাতু থেকে, তিনি বলতেন: হে আল্লাহ, আমি তোমার কাছে চাই এর কল্যাণ, এর ভেতরে যা আছে তার কল্যাণ, আর যা নিয়ে একে পাঠানো হয়েছে তার কল্যাণ। আর তোমার কাছে আশ্রয় চাই এর অনিষ্ট থেকে, এর ভেতরে যা আছে তার অনিষ্ট থেকে, আর যা নিয়ে একে পাঠানো হয়েছে তার অনিষ্ট থেকে।"
          },
          {
            "en": "The two pictures belong together. To one prophet God subjected the storm, so that it ran by his command toward a blessed land. In the narration the Prophet ﷺ gives the wind no command; when it blows hard he turns to the One who sends it, asking for its good and refuge from its harm. Both stand under the same Lord. What answers to us is placed under us in the same way, and what we cannot command is still in His hand: gratitude for the first, supplication for the second.",
            "bn": "দুটি ছবি পাশাপাশি রাখার মতো। একজন নবীর জন্য আল্লাহ ঝড়কে অধীন করে দিয়েছিলেন, আর তা তাঁর হুকুমে বরকতময় ভূমির দিকে বইত। বর্ণনাটিতে নবী ﷺ বাতাসকে কোনো হুকুম দেন না। বাতাস জোরে বইলে তিনি ফেরেন তাঁর দিকে, যিনি বাতাস পাঠান। চান তার কল্যাণ, আর আশ্রয় চান তার অনিষ্ট থেকে। দুজনই একই রবের অধীন। আমাদের কথায় যা চলে, তা-ও একইভাবে আমাদের অধীনে রাখা। আর যার উপর আমাদের হুকুম চলে না, তা-ও তাঁরই হাতে। প্রথমটির জন্য শুকরিয়া, দ্বিতীয়টির জন্য দোয়া।"
          }
        ]
      }
    ]
  },
  "21:84": {
    "sections": [
      {
        "h": {
          "en": "Harm Had Touched Him",
          "bn": "কষ্ট যখন তাঁকে ছুঁয়েছিল"
        },
        "p": [
          {
            "en": "Fa-stajabna lahu: so We answered him. The verse is the second half of a pair. In 21:83 Ayyub (AS) calls to his Lord with two statements and no request: harm has touched me, and You are the most merciful of those who show mercy. He names his state and he names his Lord. This verse is the reply, spoken by Allah in the plural of majesty, and it moves in a chain of verbs: We answered him, We removed the harm that was on him, and We gave him his family.",
            "bn": "ফাসতাজাবনা লাহু: তখন আমি তার ডাকে সাড়া দিলাম। আয়াতটি একজোড়া আয়াতের দ্বিতীয় অংশ। ২১:৮৩ আয়াতে আইয়ুব (আঃ) রবকে ডাকেন দুটি কথা বলে, কোনো আবদার ছাড়াই: কষ্ট আমাকে ছুঁয়েছে, আর তুমি দয়ালুদের মধ্যে সবচেয়ে বড় দয়ালু। তিনি নিজের অবস্থার কথা বলেন, আর বলেন রবের পরিচয়। এ আয়াত সেই ডাকের জবাব। আল্লাহ কথা বলছেন মর্যাদার বহুবচনে, আর জবাব এগোয় পরপর কয়েকটি ক্রিয়ায়: আমি সাড়া দিলাম, তার কষ্ট দূর করলাম, তাকে তার পরিবার দিলাম।"
          },
          {
            "en": "The same opening, fa-stajabna lahu, comes twice more within a few verses, for Dhun-Nun in 21:88 and for Zakariyya (AS) in 21:90, so the passage reads as a run of calls, each met by its answer. Here the answer fills sixteen Arabic words. The harm is lifted, the family is given, the like of them is given with them, and the whole is then named twice over: as a mercy from Us, and as a reminder for those who worship. The rest of this article follows those clauses in order.",
            "bn": "ফাসতাজাবনা লাহু কথাটি কয়েক আয়াতের ভেতরে আরও দুবার আসে: ২১:৮৮ আয়াতে যুন-নূনের জন্য, আর ২১:৯০ আয়াতে যাকারিয়া (আঃ)-এর জন্য। পুরো অংশটা তাই পড়তে লাগে একের পর এক ডাকের মতো, আর প্রতিটি ডাকের পরেই তার জবাব। এখানে জবাবটি ষোলোটি আরবি শব্দ জুড়ে। কষ্ট সরে যায়, পরিবার ফিরে আসে, তাদের সঙ্গে আসে তাদের মতো আরও। তারপর পুরো ঘটনার দুটি নাম দেওয়া হয়: আমার পক্ষ থেকে রহমত, আর যারা ইবাদত করে তাদের জন্য স্মরণ। এ লেখা সেই অংশগুলো ধরে ধরেই এগোবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Water From a Struck Ground",
          "bn": "পায়ের আঘাতে জেগে ওঠা পানি"
        },
        "p": [
          {
            "en": "The verse says only fa-kashafna ma bihi min durr: We removed what harm was on him. It does not say how. As-Sa'di fills the gap from Surah Sad: Allah told him, strike with your foot; this is a cool place for washing, and a drink (38:42). He struck the ground, a cool spring came out, he washed in it and drank, and Allah took away the harm that was on him. The Muyassar stays within the verse: We answered his supplication and lifted the trial from him.",
            "bn": "আয়াত শুধু বলে, ফাকাশাফনা মা বিহী মিন দুর্র: তার যে কষ্ট ছিল, আমি তা দূর করে দিলাম। কীভাবে, সে কথা বলে না। সা'দী এই ফাঁকটা পূরণ করেন সূরা সোয়াদ থেকে। আল্লাহ তাঁকে বললেন: তোমার পা দিয়ে আঘাত করো, এই তো গোসলের ঠান্ডা পানি, আর পান করার পানি (৩৮:৪২)। তিনি মাটিতে পা ঠুকলেন, ঠান্ডা পানির এক ঝরনা বেরিয়ে এল। তিনি তাতে গোসল করলেন, পান করলেন, আর আল্লাহ তাঁর কষ্ট দূর করে দিলেন। মুয়াসসার আয়াতের সীমার ভেতরেই থাকে: আমি তার দোয়া কবুল করলাম আর তার উপর থেকে পরীক্ষা তুলে নিলাম।"
          },
          {
            "en": "Al-Baghawi divides the healing in two. From a first spring Ayyub (AS) washed, and every illness on the outside of his body left him. He walked forty paces and struck the ground again; from a second, cool spring he drank, and every illness within him left, until he was as sound and handsome as any man. At-Tabari carries a report from al-Hasan with the same two springs, adding that his youth and beauty returned. These are reports from the Successors and later, not hadith; the firm ground is the Qur'an's own account in 38:41 to 38:44.",
            "bn": "বাগাভী আরোগ্যকে দুই ভাগে দেখান। প্রথম ঝরনায় আইয়ুব (আঃ) গোসল করলেন, আর শরীরের বাইরের সব রোগ চলে গেল। তিনি চল্লিশ কদম হেঁটে আবার মাটিতে পা ঠুকলেন। দ্বিতীয় ঝরনার ঠান্ডা পানি তিনি পান করলেন, আর ভেতরের সব রোগও সেরে গেল। শেষে তিনি হয়ে উঠলেন সবচেয়ে সুস্থ ও সুদর্শন মানুষদের মতো। তাবারী হাসানের সূত্রে একই দুই ঝরনার বর্ণনা আনেন, সঙ্গে যোগ করেন যে তাঁর যৌবন ও সৌন্দর্য ফিরে এসেছিল। এগুলো তাবিঈ ও পরবর্তীদের বর্ণনা, হাদীস নয়। নিশ্চিত ভিত্তি হলো কুরআনের নিজের বর্ণনা, ৩৮:৪১ থেকে ৩৮:৪৪ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call, Not a Grievance",
          "bn": "ডাক, নালিশ নয়"
        },
        "p": [
          {
            "en": "The commentaries carry long accounts of the illness itself: how long it lasted, what it did to his body, where he was left. Al-Qurtubi lists reports of its length that disagree with one another, and the Qur'an gives no length at all. Ma'arif al-Qur'an opens its treatment with a warning: the story of Ayyub (AS) rests mostly on Jewish legends, and the Qur'an tells us only that he suffered a serious illness and bore it with fortitude. This article keeps that restraint and describes nothing of his body that the Qur'an does not.",
            "bn": "তাফসীরগুলোতে রোগটির লম্বা লম্বা বর্ণনা আছে: কতদিন চলেছিল, শরীরে কী করেছিল, তাঁকে কোথায় রেখে আসা হয়েছিল। কুরতুবী এর মেয়াদ নিয়ে কয়েকটি বর্ণনা তুলে দেন, যেগুলো একটি আরেকটির সঙ্গে মেলে না। কুরআন কোনো মেয়াদই বলে না। মাআরিফুল কুরআন আলোচনার শুরুতেই সতর্ক করে দেয়: আইয়ুব (আঃ)-এর কাহিনির বেশির ভাগ এসেছে ইহুদি লোককথা থেকে। কুরআন শুধু এটুকু জানায় যে তিনি কঠিন রোগে ভুগেছিলেন আর দৃঢ়তার সঙ্গে তা সয়েছিলেন। এ লেখাও সেই সংযম ধরে রাখে। তাঁর শরীরের এমন কোনো বর্ণনা এখানে নেই, যা কুরআনে নেই।"
          },
          {
            "en": "Was his call a complaint? Ma'arif al-Qur'an says it was not: asking Allah for relief does not mean an absence of patience, and his words were a prayer with no sense of grievance. Allah set the seal on his endurance: inna wajadnahu sabiran, We found him patient (38:44). At-Tabari relays from Ibn Abbas (RA), through al-Awfi's chain, that he kept remembering Allah much, and the trial only increased him in longing for Allah and in sound faith. His words in 21:83 describe his state and name his Lord's mercy. They blame no one.",
            "bn": "তাঁর ডাক কি নালিশ ছিল? মাআরিফুল কুরআন বলে: না। কষ্ট থেকে মুক্তির জন্য আল্লাহর কাছে চাওয়া মানে ধৈর্যের অভাব নয়। তাঁর কথাগুলো ছিল দোয়া, তাতে অভিযোগের কোনো সুর ছিল না। আল্লাহ নিজেই তাঁর সহনশীলতার উপর সিলমোহর দিয়েছেন: ইন্না ওয়াজাদনাহু সাবিরা, আমি তাকে ধৈর্যশীল পেয়েছি (৩৮:৪৪)। তাবারী আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: তিনি বেশি বেশি আল্লাহর জিকির করতেন, আর পরীক্ষা তাঁর মধ্যে আল্লাহর প্রতি আকাঙ্ক্ষা ও ঈমানের সৌন্দর্যই শুধু বাড়িয়েছে। ২১:৮৩ আয়াতে তাঁর কথা নিজের অবস্থা জানায়, আর রবের রহমতের কথা বলে। কারও উপর দোষ চাপায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Returned in Their Own Persons",
          "bn": "সেই মানুষগুলোই ফিরে এলেন"
        },
        "p": [
          {
            "en": "Wa-ataynahu ahlahu wa-mithlahum ma'ahum: and We gave him his family, and the like of them with them. At-Tabari states the question: was this family given to Ayyub (AS) in this world, or is it a promise kept for the hereafter? The first answer is that the same family came back. Ibn Mas'ud (RA), through ad-Dahhak, says it in two words: ahluhu bi-a'yanihim, his family in their own persons. Ibn Abbas (RA), through al-Awfi, says Allah replaced all he had lost twice over, returning his family and their like with them.",
            "bn": "ওয়া আতাইনাহু আহলাহু ওয়া মিসলাহুম মাআহুম: আর আমি তাকে দিলাম তার পরিবার, আর তাদের সঙ্গে তাদের মতো আরও। তাবারী প্রশ্নটা স্পষ্ট করে তোলেন: এই পরিবার কি আইয়ুব (আঃ)-কে দুনিয়াতেই দেওয়া হয়েছিল, নাকি এটি আখিরাতের জন্য রাখা এক প্রতিশ্রুতি? প্রথম উত্তর: সেই পরিবারই ফিরে এসেছিল। দাহহাকের সূত্রে ইবন মাসউদ (রাঃ) দুই শব্দে বলেন: আহলুহু বি-আ'ইয়ানিহিম, তাঁর পরিবার, সেই মানুষগুলোই। আওফীর সূত্রে ইবন আব্বাস (রাঃ) বলেন, যা কিছু তিনি হারিয়েছিলেন, আল্লাহ তার দ্বিগুণ ফিরিয়ে দিলেন, পরিবারকে ফেরালেন, আর সঙ্গে দিলেন তাদের মতো আরও।"
          },
          {
            "en": "Al-Hasan and Qatadah, in at-Tabari, say Allah brought his family back to life in person and added as many again. Al-Baghawi names Ibn Mas'ud, Qatadah, Ibn Abbas, al-Hasan and most commentators for this view and calls it the apparent sense of the Qur'an. Al-Qurtubi, through ad-Dahhak from Ibn Mas'ud, has all but his wife dead and then revived, and quotes ath-Tha'labi that this is closer to the wording. They died before their terms as a trial, he explains, like those who fled their homes in 2:243 and the seventy struck down in 2:55 and 2:56.",
            "bn": "তাবারীর বর্ণনায় হাসান ও কাতাদা বলেন, আল্লাহ তাঁর পরিবারকে সেই মানুষগুলোসহই আবার জীবিত করলেন, আর সমান সংখ্যায় আরও যোগ করলেন। বাগাভী এই মতের পক্ষে ইবন মাসউদ, কাতাদা, ইবন আব্বাস, হাসান ও বেশির ভাগ মুফাসসিরের নাম আনেন, আর বলেন এটিই কুরআনের বাহ্যিক অর্থ। কুরতুবী দাহহাকের সূত্রে ইবন মাসউদ থেকে আনেন: স্ত্রী ছাড়া পরিবারের সবাই মারা গিয়েছিল, পরে আল্লাহ তাদের জীবিত করেন। সা'লাবীর কথাও তিনি তুলে দেন: এই মত শব্দের বেশি কাছাকাছি। কুরতুবীর ব্যাখ্যা, পরীক্ষা হিসেবে তারা নির্ধারিত সময়ের আগেই মারা গিয়েছিল, যেমন ২:২৪৩ আয়াতে ঘর ছেড়ে পালানো লোকেরা, আর ২:৫৫ ও ২:৫৬ আয়াতে বজ্রে আক্রান্ত সেই সত্তরজন।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Kept for the Hereafter",
          "bn": "নাকি আখিরাতে জমা রইল"
        },
        "p": [
          {
            "en": "At-Tabari's second answer is that those who died were not returned in this world: Ayyub (AS) was given their like here, and the family itself was promised him in the hereafter. Mujahid, he relates, sent a man named Qasim to ask Ikrimah. Ikrimah replied: it was said to him, your family is yours in the hereafter; if you wish We hasten them to you here, or they stay yours there and We give you their like here. He chose the hereafter. Told of the answer, Mujahid said: he got it right.",
            "bn": "তাবারীর দ্বিতীয় উত্তর: যারা মারা গিয়েছিল, দুনিয়াতে তাদের ফিরিয়ে দেওয়া হয়নি। আইয়ুব (আঃ)-কে এখানে দেওয়া হয়েছিল তাদের মতো অন্যদের, আর সেই পরিবারকে তাঁর জন্য রাখা হয়েছিল আখিরাতের প্রতিশ্রুতিতে। তাবারী বর্ণনা করেন, মুজাহিদ কাসিম নামের এক লোককে ইকরিমার কাছে পাঠালেন। ইকরিমা বললেন, তাঁকে বলা হয়েছিল: তোমার পরিবার আখিরাতে তোমারই থাকবে। চাইলে আমি দুনিয়াতেই তাদের এগিয়ে এনে দিই, নয়তো তারা সেখানে তোমার থাকুক, আর এখানে আমি তোমাকে তাদের মতো আরও দিই। তিনি আখিরাতকেই বেছে নিলেন। উত্তর শুনে মুজাহিদ বললেন: ঠিক বলেছেন।"
          },
          {
            "en": "Mujahid is reported both ways. At-Tabari carries from him, through Layth, the same choice; through Ibn Jurayj, quoting the parallel wording of 38:43, that Allah revived them in person. Ibn Kathir counts him with the first view, then quotes his account of the choice. Al-Qurtubi gives the choice from Mujahid and Ikrimah, notes that al-Mahdawi relates it from Ibn Abbas, and draws the meaning: his family in the hereafter, their like in this world. Ibn Kathir adds Nawf al-Bikali: their reward in the hereafter, their like here. Told of it, Mutarrif said: I did not know its sense until today.",
            "bn": "মুজাহিদ থেকে দুই রকম বর্ণনাই আছে। তাবারী লাইসের সূত্রে তাঁর কাছ থেকে একই বাছাইয়ের কথা আনেন। আবার ইবন জুরাইজের সূত্রে, ৩৮:৪৩ আয়াতের সমান্তরাল শব্দ উদ্ধৃত করে, আনেন যে আল্লাহ সেই মানুষগুলোকেই জীবিত করেছিলেন। ইবন কাসীর তাঁকে প্রথম মতের লোকদের মধ্যে গোনেন, তারপর বাছাইয়ের বর্ণনাটিও তাঁর কাছ থেকে উদ্ধৃত করেন। কুরতুবী বাছাইয়ের কথা আনেন মুজাহিদ ও ইকরিমা থেকে, জানান যে মাহদাবী এটি ইবন আব্বাস থেকে বর্ণনা করেছেন, আর অর্থ দাঁড় করান: পরিবার আখিরাতে, তাদের মতো আরও দুনিয়াতে। ইবন কাসীর নাওফ বিকালীর কথা যোগ করেন: তাদের প্রতিদান আখিরাতে, তাদের মতো আরও এখানে। এ কথা শুনে মুতাররিফ বলেছিলেন: আজকের আগে এর অর্থ আমি বুঝিনি।"
          },
          {
            "en": "A third reading, from al-Hasan in at-Tabari, takes wa-mithlahum to mean from their offspring; al-Baghawi phrases it as the like from the increase of what was restored to him, and Ma'arif al-Qur'an mentions grandchildren. Ibn Abbas and Qatadah, like Mujahid, are named on more than one side. At-Tabari sets out the views and, in the text consulted, names no preference; al-Baghawi and ath-Tha'labi lean to the first. The disagreement stays open here. Every reading agrees on one thing: nothing he lost was lost to him for good.",
            "bn": "তৃতীয় একটি ব্যাখ্যা আছে তাবারীতে, হাসানের কাছ থেকে: ওয়া মিসলাহুম মানে তাদের বংশধরদের মধ্য থেকে। বাগাভী কথাটা বলেন এভাবে: যা তাঁকে ফিরিয়ে দেওয়া হয়েছিল, তার বংশবৃদ্ধি থেকেই এই সমান আরও। মাআরিফুল কুরআন নাতি-নাতনিদের কথা বলে। মুজাহিদের মতো ইবন আব্বাস ও কাতাদার নামও একাধিক মতের পক্ষে পাওয়া যায়। তাবারী মতগুলো সাজিয়ে দেন, তবে যে পাঠ দেখা হয়েছে তাতে কোনোটিকে প্রাধান্য দেন না। বাগাভী ও সা'লাবী প্রথম মতের দিকে ঝোঁকেন। মতভেদটা এখানে খোলাই থাকছে। তবে একটি কথায় সব ব্যাখ্যাই একমত: তিনি যা হারিয়েছিলেন, তার কিছুই চিরতরে হারায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mercy, Not a Name",
          "bn": "রহমত, কারও নাম নয়"
        },
        "p": [
          {
            "en": "Rahmatan min 'indina: a mercy from Us. At-Tabari explains the case ending: rahmatan is accusative, meaning We did that for him as a mercy from Us. Ibn Kathir glosses it alike, and al-Baghawi reads rahma here as ni'ma, a blessing. Ibn Kathir also uses the word to correct a claim that the name of Ayyub's wife was Rahma. If that was taken from the verse's wording, he says, they went far afield for it; if from the People of the Book, and sound from them, it is neither believed nor denied.",
            "bn": "রাহমাতাম মিন ইনদিনা: আমার পক্ষ থেকে রহমত। তাবারী শব্দটির শেষের স্বরচিহ্ন ব্যাখ্যা করেন: রাহমাতান এখানে নসবের অবস্থায়, অর্থ দাঁড়ায়, আমার পক্ষ থেকে রহমত হিসেবে আমি তার জন্য এসব করলাম। ইবন কাসীরও একই অর্থ করেন, আর বাগাভী রহমতকে পড়েন নিয়ামত অর্থে। ইবন কাসীর শব্দটি দিয়ে একটি দাবিও শুধরে দেন: আইয়ুবের স্ত্রীর নাম নাকি ছিল রহমত। তিনি বলেন, এ কথা আয়াতের শব্দ থেকে নেওয়া হলে তারা অনেক দূর গিয়ে খুঁজেছে। আর আহলে কিতাবের কাছ থেকে নেওয়া হলে, এবং তাদের কাছ থেকে ঠিকমতো এসে থাকলে, তা বিশ্বাসও করা হয় না, অস্বীকারও করা হয় না।"
          },
          {
            "en": "Where does the mercy lie? As-Sa'di places it in the relief: because he was patient and content, Allah rewarded him in this life, ahead of the reward of the hereafter. Al-Qurtubi records another reading under the words it is said: We tried him so that his reward tomorrow would be greater. On that reading the trial itself belongs to the mercy, not only its ending. The two readings do not cancel each other. Min 'indina, from Our own presence, marks the mercy as Allah's own giving, whichever reading is taken.",
            "bn": "রহমতটা কোথায়? সা'দী তা দেখেন মুক্তির মধ্যে। তিনি ধৈর্য ধরেছিলেন আর সন্তুষ্ট ছিলেন, তাই আখিরাতের প্রতিদানের আগেই আল্লাহ দুনিয়াতে তাঁকে এক প্রতিদান দিলেন। কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটি ব্যাখ্যা আনেন: আমি তাকে পরীক্ষায় ফেলেছিলাম, যাতে আগামীতে তার প্রতিদান আরও বড় হয়। এই ব্যাখ্যায় শুধু পরীক্ষার শেষটা নয়, পরীক্ষাটাও রহমতের অংশ। দুটি ব্যাখ্যা একটি আরেকটিকে বাতিল করে না। মিন ইনদিনা, আমার নিজের পক্ষ থেকে: যে ব্যাখ্যাই নেওয়া হোক, কথাটি রহমতকে আল্লাহর নিজের দান হিসেবে চিহ্নিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Sign of Contempt",
          "bn": "অবহেলার লক্ষণ নয়"
        },
        "p": [
          {
            "en": "Wa-dhikra lil-'abidin: and a reminder for those who worship. Ibn Kathir reads it as a guard against one thought: We made him an example so that people under trial do not think We did this to them because they count for little with Us, and so that they take him as their model in patience. At-Tabari says Allah may test His friends and those He loves in their persons, families and wealth, not out of contempt but as a test, so that by patience, hope of reward and firm certainty they reach the honour prepared for them.",
            "bn": "ওয়া যিকরা লিল-আবিদীন: আর ইবাদতকারীদের জন্য স্মরণ। ইবন কাসীর কথাটিকে পড়েন একটি ভাবনার বিরুদ্ধে পাহারা হিসেবে: আমি তাকে দৃষ্টান্ত বানালাম, যাতে পরীক্ষায় পড়া মানুষ এমন না ভাবে যে তারা আমার কাছে তুচ্ছ বলেই তাদের সঙ্গে এমন করা হয়েছে, আর যাতে ধৈর্যের বেলায় তারা তাঁকেই আদর্শ বানায়। তাবারী বলেন, আল্লাহ তাঁর বন্ধুদের, আর যাদের তিনি ভালোবাসেন তাদেরও, জান, পরিবার ও সম্পদে পরীক্ষায় ফেলতে পারেন। সেটা অবহেলা থেকে নয়, পরীক্ষা হিসেবে, যাতে ধৈর্য, সওয়াবের আশা আর দৃঢ় ইয়াকীনের মধ্য দিয়ে তারা তাদের জন্য তৈরি রাখা সম্মানের স্তরে পৌঁছায়।"
          },
          {
            "en": "As-Sa'di describes how the reminder works: the worshippers look at the trial, then at what came after it, and find that the cause was patience, which is why Allah praised him in 38:44. Al-Qurtubi notes that Ayyub (AS) was the best of his time, so worshippers who recall his trial steel themselves for this world's hardships. Muhammad ibn Ka'b al-Qurazi, in at-Tabari, speaks on this verse and on 38:43: any believer struck by a trial should recall Ayyub and say, one better than us was struck, a prophet among the prophets.",
            "bn": "স্মরণটা কীভাবে কাজ করে, সা'দী তা বলেন। ইবাদতকারীরা পরীক্ষাটার দিকে তাকায়, তারপর তার পরে যা এল সেদিকে, আর দেখে কারণটা ছিল ধৈর্য। এজন্যই ৩৮:৪৪ আয়াতে আল্লাহ তাঁর প্রশংসা করেছেন। কুরতুবী মনে করিয়ে দেন, আইয়ুব (আঃ) ছিলেন তাঁর যুগের শ্রেষ্ঠ মানুষ। তাই তাঁর পরীক্ষার কথা মনে করে ইবাদতকারীরা দুনিয়ার কষ্ট সইবার জন্য মন শক্ত করে নেয়। তাবারীতে মুহাম্মাদ ইবন কা'ব কুরাযী এই আয়াত আর ৩৮:৪৩ নিয়ে বলেন: কোনো মুমিন পরীক্ষায় পড়লে আইয়ুবের কথা মনে করুক, আর বলুক, আমাদের চেয়ে উত্তম একজনের উপরও এসেছিল, নবীদের মধ্যে একজন নবীর উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Locusts of Gold",
          "bn": "সোনার পঙ্গপাল"
        },
        "p": [
          {
            "en": "No commentary consulted gives this verse an occasion of revelation or a sound hadith. Al-Baghawi brings under it, by his own chain, a narration of Abu Hurayrah (RA) that al-Bukhari records in his Sahih, no. 279, in the book of bathing. In al-Bukhari's wording the Prophet ﷺ said: \"When the Prophet Job (Aiyub) was taking a bath naked, golden locusts began to fall on him. Job started collecting them in his clothes. His Lord addressed him, 'O Job! Haven't I given you enough so that you are not in need of them.' Job replied, 'Yes!' By Your Honor (power)! But I cannot dispense with Your Blessings.'\"",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিতে এই আয়াতের শানে নুযূল নেই, আর কেউই এর শব্দের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেননি। তবে বাগাভী এই আয়াতের নিচে নিজের সনদে আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা আনেন। বুখারী তাঁর সহীহ গ্রন্থে গোসলের অধ্যায়ে এটি এনেছেন, নং ২৭৯। বুখারীর শব্দে নবী ﷺ বলেছেন: \"আইয়ুব (আঃ) একবার বিবস্ত্র হয়ে গোসল করছিলেন, এমন সময় তাঁর উপর সোনার পঙ্গপাল ঝরে পড়তে লাগল। আইয়ুব সেগুলো কাপড়ে তুলে নিতে লাগলেন। তাঁর রব তাঁকে ডেকে বললেন: হে আইয়ুব, তুমি যা দেখছ, তা থেকে আমি কি তোমাকে অভাবমুক্ত করে দিইনি? তিনি বললেন: অবশ্যই, তোমার ইজ্জতের কসম! কিন্তু তোমার বরকত থেকে আমি অমুখাপেক্ষী নই।\""
          },
          {
            "en": "The narration does not say when this happened, nor tie it to the healing; al-Baghawi makes that link by placing it here. Its point is in the reply. Ayyub (AS) does not deny that he has been given enough; he calls what is falling baraka, blessing, and says no servant can do without it. Ibn Kathir, in the abridged English edition, relays another wording of this report from Ibn Abi Hatim; it is noted here and not quoted. Al-Bukhari's text is enough: the man who had been tried did not, once relieved, stop needing his Lord.",
            "bn": "ঘটনাটা কখন ঘটেছিল, বর্ণনায় তা বলা নেই, আরোগ্যের সঙ্গেও তা জোড়া হয়নি। বাগাভী এখানে এনে সেই যোগটা করেছেন। বর্ণনার মূল কথা জবাবটিতে। আইয়ুব (আঃ) অস্বীকার করেন না যে তাঁকে যথেষ্ট দেওয়া হয়েছে। যা ঝরে পড়ছে, তাকে তিনি বলেন বরকত, আর বলেন, এ থেকে কোনো বান্দা অমুখাপেক্ষী হতে পারে না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ইবন আবী হাতিমের সূত্রে এই বর্ণনার আরেকটি শব্দরূপ আছে। এখানে শুধু তার উল্লেখ রইল, উদ্ধৃতি নয়। বুখারীর পাঠই যথেষ্ট: যিনি পরীক্ষার ভেতর দিয়ে গিয়েছিলেন, মুক্তি পাওয়ার পরও রবের প্রতি তাঁর মুখাপেক্ষিতা ফুরোয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying the Reminder Home",
          "bn": "স্মরণটুকু সঙ্গে নিয়ে"
        },
        "p": [
          {
            "en": "The verse names its own purpose: a reminder for those who worship. Three things in it travel into any trial. First, the shape of the call: a plain account of his state and the naming of Allah's mercy, with no grievance against Him. Second, the reading of hardship that Ibn Kathir and at-Tabari both reject, that it means the servant is cheap in Allah's sight. Third, the answer itself: whether the family came back in this world or was kept for the next, nothing was lost with Allah.",
            "bn": "আয়াত নিজেই নিজের উদ্দেশ্য বলে দেয়: ইবাদতকারীদের জন্য স্মরণ। যেকোনো পরীক্ষায় এ থেকে তিনটি জিনিস সঙ্গে নেওয়া যায়। প্রথমটি ডাকের ধরন: নিজের অবস্থার সোজা বর্ণনা, আর আল্লাহর রহমতের কথা বলা, তাঁর বিরুদ্ধে কোনো নালিশ ছাড়া। দ্বিতীয়টি কষ্টের সেই ব্যাখ্যা, যা ইবন কাসীর ও তাবারী দুজনেই নাকচ করেন: কষ্ট মানে বান্দা আল্লাহর কাছে তুচ্ছ। তৃতীয়টি জবাব নিজেই। পরিবার দুনিয়াতেই ফিরে আসুক বা আখিরাতের জন্য জমা থাকুক, আল্লাহর কাছে কিছুই হারায়নি।"
          },
          {
            "en": "A caution follows. The verse tells of a prophet's trial and its end; it promises no particular person a particular outcome by a particular day. Nor does it license anyone to look at a sick or bereaved neighbour and conclude that Allah holds them cheap, the very thought the reminder was sent to correct. What it gives the worshipper is a way to speak when harm touches him, and a reason to keep worshipping while he waits.",
            "bn": "এখান থেকে একটি সতর্কতাও আসে। আয়াতটি একজন নবীর পরীক্ষা আর তার সমাপ্তির কথা বলে। কোনো নির্দিষ্ট মানুষকে নির্দিষ্ট দিনে নির্দিষ্ট ফলের প্রতিশ্রুতি দেয় না। আবার অসুস্থ বা স্বজনহারা কোনো প্রতিবেশীর দিকে তাকিয়ে এই সিদ্ধান্ত টানার অনুমতিও দেয় না যে আল্লাহ তাকে তুচ্ছ মনে করেন। ঠিক এই ভাবনাটাকেই শুধরে দিতে স্মরণটা এসেছে। ইবাদতকারীকে আয়াত দেয় কষ্ট ছুঁয়ে গেলে কথা বলার একটি পথ, আর অপেক্ষার সময়েও ইবাদত চালিয়ে যাওয়ার কারণ।"
          }
        ]
      }
    ]
  },
  "21:87": {
    "sections": [
      {
        "h": {
          "en": "The Man of the Nun",
          "bn": "নূনের সেই মানুষটি"
        },
        "p": [
          {
            "en": "Wa dha-n-nun: and the man of the nun. At-Tabari explains the title plainly: Dhun-Nun means the companion of the nun, the nun is the fish, and the person meant is Yunus ibn Matta (AS). Al-Qurtubi adds that it is a title given to Yunus because the nun swallowed him. The verse stands in a run of prophets who call and are answered: Ayyub (AS) in 21:83 and 21:84 just before it, and Zakariyya (AS), whose call for an heir comes next in 21:89.",
            "bn": "ওয়া যান-নূন: আর নূনের সেই মানুষটি। তাবারী উপাধিটার মানে সোজা করে বলেন। যুন-নূন মানে নূনের সঙ্গী, নূন মানে মাছ, আর এখানে উদ্দেশ্য ইউনুস ইবন মাত্তা (আঃ)। কুরতুবী যোগ করেন, নূন তাঁকে গিলে ফেলেছিল বলেই ইউনুস (আঃ)-এর এই উপাধি। আয়াতটি বসেছে এমন কয়েকজন নবীর ধারায়, যাঁরা ডেকেছেন আর সাড়া পেয়েছেন। ঠিক আগে ২১:৮৩ ও ২১:৮৪ আয়াতে আছেন আইয়ুব (আঃ)। ঠিক পরে ২১:৮৯ আয়াতে আসছেন যাকারিয়া (আঃ), উত্তরাধিকারী চেয়ে যাঁর ডাক।"
          },
          {
            "en": "As-Sa'di reads the opening as a command to remember Our servant and messenger Dhun-Nun with beautiful mention and good praise. He then names what he counts among the greatest of his merits: the vast community that believed through his call. His people saw the punishment with their own eyes, cried out to Allah and repented, and it was lifted, as 10:98 says of the one town whose faith benefited it. As-Sa'di also cites 37:147: he was sent to a hundred thousand or more, and they believed.",
            "bn": "সাদীর পাঠে শুরুর কথাটা একটা আদেশ: আমার বান্দা ও রাসূল যুন-নূনকে সুন্দরভাবে স্মরণ করো, তাঁর ভালো প্রশংসা করো। তারপর তিনি বলেন, ইউনুস (আঃ)-এর সবচেয়ে বড় মর্যাদাগুলোর একটি হলো সেই বিশাল জনগোষ্ঠী, যারা তাঁর দাওয়াতে ঈমান এনেছিল। তাঁর কওম আযাব নিজের চোখে দেখেছিল। তারা আল্লাহর কাছে কেঁদে ফরিয়াদ করল, তওবা করল, আর আযাব উঠে গেল। ১০:৯৮ আয়াত এ কথাই বলে, একমাত্র এই জনপদের ঈমানই তাদের কাজে এসেছিল। সাদী ৩৭:১৪৭ আয়াতও উদ্ধৃত করেন: তাঁকে পাঠানো হয়েছিল এক লাখ বা তারও বেশি মানুষের কাছে, আর তারা ঈমান এনেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Angry, but at Whom?",
          "bn": "রাগ, কিন্তু কার উপর?"
        },
        "p": [
          {
            "en": "Idh dhahaba mughadiban: when he went off in anger. At-Tabari opens by saying the people of interpretation differed over what his going in anger meant, from whom he went, and at whom his anger was. A first group says it was at his people. At-Tabari gives this from Ibn Abbas, by the chain of al-Awfi, in the words he was angry with his people, and from ad-Dahhak: as for his anger, it was at his people. Ibn Kathir and al-Baghawi carry ad-Dahhak's word too.",
            "bn": "ইয যাহাবা মুগাদিবান: যখন সে রাগ করে চলে গেল। তাবারী শুরুতেই জানান, তাফসীরকারেরা এখানে একমত নন। রাগ করে চলে যাওয়ার মানে কী, তিনি কাদের ছেড়ে গেলেন, আর রাগটা কার উপর, তিনটি প্রশ্নেই মতভেদ আছে। প্রথম দলের মতে রাগ ছিল তাঁর কওমের উপর। তাবারী এ মত আনেন আওফীর সনদে ইবন আব্বাস থেকে, যাঁর কথা: তিনি কওমের উপর রাগ করেছিলেন। দাহহাক থেকেও আনেন: তাঁর রাগ ছিল তাঁর কওমের উপর। ইবন কাসীর ও বাগাভীও দাহহাকের এই কথা উদ্ধৃত করেন।"
          },
          {
            "en": "The Muyassar fills in the picture behind this reading. Yunus (AS) called his people and they did not believe; he warned them of punishment and they did not turn back; and he went out from among them angry at them, his chest tight at their disobedience. Ibn Kathir tells what followed: he had warned them of punishment after three days, and once they were sure of it, they went out into the open with their children and herds, pleaded with Allah, and He lifted it from them.",
            "bn": "এ পাঠের পেছনের ছবিটা মুয়াসসার পূর্ণ করে দেয়। ইউনুস (আঃ) কওমকে দাওয়াত দিলেন, তারা ঈমান আনল না। আযাবের ভয় দেখালেন, তবু তারা ফিরল না। তখন তিনি তাদের মাঝ থেকে বেরিয়ে গেলেন তাদের উপর রাগ নিয়ে, তাদের নাফরমানিতে তাঁর বুক তখন সংকুচিত। পরের ঘটনা বলেন ইবন কাসীর। তিনি তাদের সতর্ক করেছিলেন, তিনটি দিন পেরোলেই আযাব আসবে। তারা যখন নিশ্চিত হলো, সন্তান আর গবাদিপশু নিয়ে খোলা প্রান্তরে বেরিয়ে পড়ল, আল্লাহর কাছে কাকুতি-মিনতি করল, আর তিনি তাদের উপর থেকে আযাব তুলে নিলেন।"
          },
          {
            "en": "A second group, at-Tabari continues, says he left his people mughadiban li-rabbihi, angry in relation to his Lord, when the punishment he had promised them was lifted. He gives it from Sa'id ibn Jubayr from Ibn Abbas, and from ash-Sha'bi. In Sa'id's report Yunus (AS) waits for news, hears that the town repented and was spared, and says: by Allah, I will never go back to them as a liar. Al-Baghawi names Urwa ibn az-Zubayr and Sa'id ibn Jubayr for this view, and qualifies it: the anger was a proud refusal to be called a liar, not a dislike of Allah's judgement.",
            "bn": "দ্বিতীয় দলের কথা, তাবারী বলে চলেন: তিনি কওম ছেড়ে গিয়েছিলেন মুগাদিবান লি-রাব্বিহী, অর্থাৎ রবের প্রসঙ্গে রাগ নিয়ে। কারণ, যে আযাবের কথা তিনি কওমকে দিয়েছিলেন, তা তাদের উপর থেকে উঠে গিয়েছিল। তাবারী এ মত আনেন সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস থেকে, আর শাবী থেকে। সাঈদের বর্ণনায় ইউনুস (আঃ) খবরের অপেক্ষায় থাকেন। শোনেন, জনপদ তওবা করেছে, রক্ষাও পেয়েছে। তখন বলেন: আল্লাহর কসম, মিথ্যাবাদী হয়ে আমি আর কখনো ওদের কাছে ফিরব না। বাগাভী এ মতের সঙ্গে উরওয়া ইবন যুবাইর ও সাঈদ ইবন জুবাইরের নাম দেন, আর একটা সীমা টেনে দেন: রাগটা ছিল মিথ্যাবাদী বলে পরিচিত হওয়ার প্রতি আত্মমর্যাদার আপত্তি, আল্লাহর ফয়সালার প্রতি অপছন্দ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where an-Nahhas and at-Tabari Part",
          "bn": "নাহহাস ও তাবারীর দুই পথ"
        },
        "p": [
          {
            "en": "The commentators then weigh the two, and part ways. Al-Qurtubi gives the view from al-Hasan, ash-Sha'bi and Sa'id ibn Jubayr, but reads it through the grammarian an-Nahhas: mughadiban li-rabbihi means angry for the sake of his Lord, as the Arabs say ghadibtu laka, I was angry on your account. Al-Qurtubi says it outright: he was not angry at Allah but angry for Allah, and he calls an-Nahhas's reading the best said on it: angry at his people for their disbelief in his Lord.",
            "bn": "এরপর তাফসীরকারেরা দুই মত মেপে দেখেন, আর তাঁদের পথ আলাদা হয়ে যায়। কুরতুবী মতটা আনেন হাসান, শাবী ও সাঈদ ইবন জুবাইর থেকে। কিন্তু পড়েন ব্যাকরণবিদ নাহহাসের চোখ দিয়ে। মুগাদিবান লি-রাব্বিহী মানে রবের জন্য রাগান্বিত, যেমন আরবরা বলে গাদিবতু লাকা, আমি তোমার জন্য রাগ করেছি। কুরতুবী সোজাসুজি বলেন, তিনি আল্লাহর উপর রাগ করেননি, রাগ করেছিলেন আল্লাহর জন্য। নাহহাসের ব্যাখ্যাকেই তিনি এ বিষয়ে সবচেয়ে উত্তম কথা বলেন: রবের সঙ্গে কুফরি করায় তিনি কওমের উপর রাগ করেছিলেন।"
          },
          {
            "en": "At-Tabari takes the other road. He judges that leaving his people angry in relation to his Lord fits the verse better, because the words that follow, he thought We would not naqdira 'alayhi, point that way. Those who turned it to anger at his people, he says, did so out of reluctance to say a prophet was angry with his Lord, and he argues that their reading, if anything, says more against him, not less. Al-Baghawi weighs it the opposite way: the earlier readings, that he was angry at his people or at the king who pressed him to go, better fit the station of prophets.",
            "bn": "তাবারী যান অন্য পথে। তাঁর বিচারে রবের প্রসঙ্গে রাগ নিয়ে কওম ছেড়ে যাওয়ার ব্যাখ্যাটাই আয়াতের সঙ্গে বেশি মেলে। কারণ পরের কথা, সে ভেবেছিল আমি তার উপর নাকদির করব না, সেদিকেই ইঙ্গিত করে। তিনি বলেন, যাঁরা একে কওমের উপর রাগ ধরেছেন, তাঁরা তা করেছেন একজন নবী রবের প্রসঙ্গে রাগ করেছেন এ কথা বলতে সংকোচ থেকে। আর তাঁর যুক্তি, তাঁদের ব্যাখ্যা বরং তাঁর বিরুদ্ধে বেশিই বলে, কম নয়। বাগাভী মাপেন উল্টো দিকে। তাঁর মতে আগের ব্যাখ্যাগুলোই নবীদের মর্যাদার সঙ্গে বেশি মানানসই: রাগ ছিল কওমের উপর, কিংবা সেই রাজার উপর, যে তাঁকে যেতে চাপ দিয়েছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an holds that the anger was plainly against his people, citing Ibn Abbas, and calls his decision not to return a matter of his own judgement, ijtihad, which in its words did not constitute a sin. As-Sa'di links his going to 37:142, wa huwa mulim, which he glosses as someone who did what draws blame, and declines to name the matter: Allah has not named it in His Book, he says, and we have no need to identify it. That word has its own article at 37:142; here the disagreement stays where the commentators leave it.",
            "bn": "মাআরিফুল কুরআনের মতে রাগটা যে কওমের উপর ছিল, তা স্পষ্ট। এ জন্য ইবন আব্বাসের উদ্ধৃতি দেয়। ফিরে না যাওয়ার সিদ্ধান্তকে বলে তাঁর নিজস্ব ইজতিহাদ, আর তার ভাষায় তা গুনাহের পর্যায়ে পড়ে না। সাদী তাঁর চলে যাওয়াকে জোড়েন ৩৭:১৪২ আয়াতের ওয়া হুয়া মুলীম কথাটার সঙ্গে, যার ব্যাখ্যা তিনি দেন: এমন কাজ যে করেছে, যাতে তিরস্কার আসে। তবে বিষয়টা কী ছিল, তা তিনি নির্দিষ্ট করেন না। তাঁর কথা, আল্লাহ তাঁর কিতাবে তা উল্লেখ করেননি, আর তা চিহ্নিত করার কোনো প্রয়োজনও আমাদের নেই। ওই শব্দের আলাদা প্রবন্ধ আছে ৩৭:১৪২ আয়াতে। এখানে মতভেদটা যেখানে তাফসীরকারেরা রেখেছেন, সেখানেই থাক।"
          }
        ]
      },
      {
        "h": {
          "en": "Straitened, or Decreed Against",
          "bn": "সংকীর্ণ করা, না ফয়সালা করা"
        },
        "p": [
          {
            "en": "Fa-zanna an lan naqdira 'alayhi: and he thought that We would not naqdira over him. The verb is the crux. The first reading takes it from qadr in the sense of tightness: he thought We would not straiten him. Ibn Kathir glosses it as constrict him in the belly of the fish, reports the like from Ibn Abbas, Mujahid and ad-Dahhak, and says Ibn Jarir chose it, citing 65:7, whoever's provision is qudira, restricted.",
            "bn": "ফা-যান্না আল লান নাকদিরা আলাইহি: আর সে ভেবেছিল, আমি তার উপর নাকদির করব না। পুরো আয়াতের জট এই ক্রিয়াটিতে। প্রথম পাঠে শব্দটা এসেছে কদর থেকে, যার মানে সংকীর্ণতা: সে ভেবেছিল, আমি তাকে সংকটে ফেলব না। ইবন কাসীর এর ব্যাখ্যা দেন, মাছের পেটে তাকে আটকে চেপে রাখব না। ইবন আব্বাস, মুজাহিদ ও দাহহাক থেকে এ রকম কথা আনেন। আর বলেন, ইবন জারীর এটাই বেছে নিয়েছেন, দলিল ৬৫:৭ আয়াত: যার রিযক কুদিরা, অর্থাৎ সীমিত করা হয়েছে।"
          },
          {
            "en": "Al-Qurtubi gives the same reading from Ata', Sa'id ibn Jubayr and many scholars, and from al-Hasan, who tied it to 13:26: Allah spreads provision for whom He wills, wa yaqdir, and restricts it. Al-Baghawi carries it from Ata' and many scholars, and Ma'arif al-Qur'an calls it the reading most commentators adopt. At-Tabari, after listing every view, states his own choice: Yunus (AS) thought We would not confine him and straiten him for having gone off in anger.",
            "bn": "কুরতুবী একই পাঠ আনেন আতা, সাঈদ ইবন জুবাইর ও বহু আলেম থেকে, আর হাসান থেকে। হাসান একে জোড়েন ১৩:২৬ আয়াতের সঙ্গে: আল্লাহ যার জন্য চান রিযক প্রশস্ত করেন, ওয়া ইয়াকদির, আর সংকীর্ণও করেন। বাগাভী এ পাঠ আনেন আতা ও বহু আলেম থেকে। মাআরিফুল কুরআন বলে, অধিকাংশ তাফসীরকার এটাই গ্রহণ করেছেন। তাবারী সব মত গুনে শেষে নিজের পছন্দ জানান: ইউনুস (আঃ) ভেবেছিলেন, রাগ করে চলে যাওয়ার কারণে আমি তাঁকে আটকে রাখব না, সংকীর্ণতায় ফেলব না।"
          },
          {
            "en": "The second reading takes the verb from qadar, decree: he thought We would not decree a penalty against him. Al-Baghawi gives it from Mujahid, Qatada, ad-Dahhak and al-Kalbi, and from Ibn Abbas by al-Awfi's chain; al-Qurtubi and Ma'arif al-Qur'an name Qatada, Mujahid and al-Farra'. Ibn Kathir gives it from Atiyya al-Awfi, noting that the Arabs say qadara and qaddara with the same meaning. Al-Qurtubi cites the grammarian Tha'lab: the word comes from taqdir, decreeing, not from qudra, power.",
            "bn": "দ্বিতীয় পাঠে ক্রিয়াটা এসেছে কদর থেকে, তবে ফয়সালা অর্থে: সে ভেবেছিল, আমি তার বিরুদ্ধে কোনো শাস্তির ফয়সালা করব না। বাগাভী এটি আনেন মুজাহিদ, কাতাদা, দাহহাক ও কালবী থেকে, আর আওফীর সনদে ইবন আব্বাস থেকে। কুরতুবী ও মাআরিফুল কুরআন নাম দেন কাতাদা, মুজাহিদ ও ফাররার। ইবন কাসীর আনেন আতিয়্যা আওফী থেকে, সঙ্গে মনে করিয়ে দেন, আরবরা কাদারা আর কাদ্দারা একই অর্থে বলে। কুরতুবী উদ্ধৃত করেন ব্যাকরণবিদ সালাবকে: শব্দটা এসেছে তাকদীর, মানে নির্ধারণ থেকে, কুদরত বা সামর্থ্য থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sense They Refused",
          "bn": "যে অর্থ তাঁরা ফিরিয়ে দেন"
        },
        "p": [
          {
            "en": "The readers carried the decree sense in the letters too. Al-Qurtubi and al-Baghawi report that Umar ibn Abd al-Aziz and az-Zuhri read nuqaddira, with the doubled letter, from taqdir. Ya'qub read yuqdara, in the passive, and al-Qurtubi adds Abd Allah ibn Abi Ishaq, al-Hasan and Ibn Abbas to that reading; all of it, he says, means decreeing. The names also cross over: at-Tabari places Mujahid and Qatada under his straitening group, while al-Baghawi and al-Qurtubi list them for decree.",
            "bn": "ফয়সালার অর্থটা কিরাআতের অক্ষরেও ধরা আছে। কুরতুবী ও বাগাভী জানান, উমার ইবন আবদুল আযীয ও যুহরী পড়তেন নুকাদ্দিরা, তাশদীদসহ, তাকদীর থেকে। ইয়াকূব পড়তেন ইউকদারা, কর্মবাচ্যে। কুরতুবী এই কিরাআতে আবদুল্লাহ ইবন আবী ইসহাক, হাসান ও ইবন আব্বাসের নামও যোগ করেন। তাঁর মতে এর সবটাই নির্ধারণের অর্থ বহন করে। নামগুলোও এক দল থেকে আরেক দলে চলে যায়। তাবারী মুজাহিদ ও কাতাদাকে রাখেন সংকীর্ণ করার দলে, আর বাগাভী ও কুরতুবী তাঁদের নাম দেন ফয়সালার পাঠে।"
          },
          {
            "en": "Al-Qurtubi, at-Tabari and Ma'arif al-Qur'an reject one sense outright: that Yunus (AS) thought Allah could not reach or overpower him. Al-Qurtubi records it as a claim and calls it rejected, to be turned from, because it is disbelief. At-Tabari says it is not permissible to ascribe disbelief to someone Allah chose for prophethood, and describing him as thinking his Lord unable is exactly that. Ma'arif al-Qur'an calls it plainly unacceptable, a thought no Muslim could hold, least of all a prophet.",
            "bn": "কুরতুবী, তাবারী ও মাআরিফুল কুরআন একটি অর্থ সরাসরি ফিরিয়ে দেন: ইউনুস (আঃ) ভেবেছিলেন, আল্লাহ তাঁর নাগাল পাবেন না বা তাঁর উপর ক্ষমতা খাটাতে পারবেন না। কুরতুবী এমন একটা কথার উল্লেখ করেন, আর বলেন তা প্রত্যাখ্যাত, তা থেকে মুখ ফিরিয়ে নিতে হবে, কারণ এ তো কুফরি। তাবারী বলেন, যাঁকে আল্লাহ নবুওয়াতের জন্য বেছে নিয়েছেন, তাঁর দিকে কুফরি আরোপ করা জায়েয নয়। আর রবকে অক্ষম ভেবেছেন বলা মানে ঠিক সেটাই। মাআরিফুল কুরআন একে সাফ অগ্রহণযোগ্য বলে। কোনো মুসলিমই এমন ভাবনা মনে ঠাঁই দিতে পারে না, একজন নবী তো নয়ই।"
          },
          {
            "en": "Ibn Zayd read the clause as a question: did he think We would not have power over him? At-Tabari answers that the Arabs drop nothing they need without leaving a sign of it, and here there is none. As-Sa'di, for his part, keeps two senses side by side: that Allah would not straiten him in the belly of the fish, or that he thought he would slip beyond Allah. He adds that such a thought may come to the most complete of people in a way that neither settles nor lasts.",
            "bn": "ইবন যাইদ বাক্যটাকে প্রশ্ন হিসেবে পড়েছেন: সে কি ভেবেছিল, আমি তার উপর ক্ষমতা রাখি না? তাবারীর জবাব, আরবরা দরকারি কিছু বাদ দিলে তার একটা চিহ্ন রেখে যায়, আর এখানে তেমন কোনো চিহ্ন নেই। সাদী আবার দুটি অর্থ পাশাপাশি রাখেন। হয় আল্লাহ মাছের পেটে তাঁকে সংকীর্ণতায় ফেলবেন না, নয়তো তিনি ভেবেছিলেন আল্লাহর হাত ফসকে যাবেন। সঙ্গে যোগ করেন, সৃষ্টির সবচেয়ে পূর্ণ মানুষদের মনেও এমন ভাবনা আসতে পারে, তবে এমনভাবে যে তা স্থির হয় না, টিকেও থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting the Darknesses",
          "bn": "অন্ধকারগুলোর হিসাব"
        },
        "p": [
          {
            "en": "Fa-nada fi-z-zulumat: then he called out within the darknesses, the word plural. Ibn Kathir gives Ibn Mas'ud's count: the darkness of the fish's belly, of the sea and of the night, and lists the same from Ibn Abbas, Amr ibn Maymun, Sa'id ibn Jubayr, Muhammad ibn Ka'b, ad-Dahhak, al-Hasan and Qatada. Salim ibn Abi al-Ja'd counted otherwise: a fish inside another fish, in the darkness of the sea. Ibn Mas'ud and Ibn Abbas add that the fish carried him to the sea floor, where he heard the pebbles glorifying, and there he said it.",
            "bn": "ফা-নাদা ফিয-যুলুমাত: তখন সে অন্ধকাররাশির ভেতর থেকে ডাকল। শব্দটা বহুবচন। ইবন কাসীর ইবন মাসউদের হিসাব দেন: মাছের পেটের অন্ধকার, সমুদ্রের অন্ধকার আর রাতের অন্ধকার। একই কথা তিনি তালিকা করেন ইবন আব্বাস, আমর ইবন মায়মূন, সাঈদ ইবন জুবাইর, মুহাম্মাদ ইবন কাব, দাহহাক, হাসান ও কাতাদা থেকে। সালিম ইবন আবিল জাদ গুনেছেন অন্যভাবে: এক মাছের ভেতরে আরেক মাছ, তার উপর সমুদ্রের অন্ধকার। ইবন মাসউদ ও ইবন আব্বাস যোগ করেন, মাছটা তাঁকে নিয়ে গিয়েছিল সাগরের তলায়। সেখানে তিনি নুড়িপাথরের তাসবীহ শুনলেন, আর তখনই কথাগুলো বললেন।"
          },
          {
            "en": "At-Tabari's verdict is careful. Of the darknesses, he says, the belly of the fish is certainly meant and so is the sea; the third is disputed, and could be the night or a second fish, with no evidence to settle it, so nothing is closer to the truth than accepting the outward wording. Al-Qurtubi allows that the plural may name the single belly, dark on every side, as with ghayabat al-jubb, the depths of the well. He records al-Mawardi's possibility too: the darkness of wrongdoing, of hardship and of solitude.",
            "bn": "তাবারীর রায় সতর্ক। তিনি বলেন, অন্ধকারগুলোর মধ্যে মাছের পেট নিশ্চিতভাবে উদ্দেশ্য, সমুদ্রও। তৃতীয়টি নিয়ে মতভেদ আছে। তা রাত হতে পারে, দ্বিতীয় কোনো মাছও হতে পারে, আর মীমাংসা করার মতো কোনো দলিল নেই। তাই আয়াতের বাহ্যিক ভাষা মেনে নেওয়ার চেয়ে সত্যের কাছাকাছি আর কোনো কথা নেই। কুরতুবী সুযোগ রাখেন যে বহুবচনটি একটিমাত্র পেটকেও বোঝাতে পারে, যার প্রতিটি দিকেই অন্ধকার, যেমন গায়াবাতিল জুব্ব, কূপের গভীর তলা। মাওয়ার্দীর একটি সম্ভাবনাও তিনি উল্লেখ করেন: অন্যায়ের অন্ধকার, কষ্টের অন্ধকার আর নিঃসঙ্গতার অন্ধকার।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise That Holds a Plea",
          "bn": "প্রশংসার ভেতরে লুকানো আরজি"
        },
        "p": [
          {
            "en": "Then the words: la ilaha illa anta, subhanaka, inni kuntu mina-z-zalimin, there is no god but You, exalted are You, I have been of the wrongdoers. As-Sa'di reads them in three movements: he affirmed for Allah the perfection of divinity, declared Him free of every deficiency and flaw, and acknowledged wronging himself. Al-Qurtubi notes that there is no explicit request in them at all; the asking lies inside the acknowledgement, as a hint rather than a plea. At-Tabari, from Ibn Abbas by Sa'id ibn Jubayr, hears in it acknowledgement and repentance.",
            "bn": "তারপর সেই কথাগুলো: লা ইলাহা ইল্লা আনতা, সুবহানাকা, ইন্নী কুনতু মিনায যালিমীন। তুমি ছাড়া কোনো ইলাহ নেই, তুমি পবিত্র, আমি ছিলাম যালিমদের একজন। সাদী এতে তিনটি ধাপ দেখেন। প্রথমে আল্লাহর জন্য উলূহিয়্যাতের পূর্ণতা স্বীকার, তারপর সব ত্রুটি ও খুঁত থেকে তাঁকে পবিত্র ঘোষণা, শেষে নিজের উপর জুলুমের স্বীকারোক্তি। কুরতুবী খেয়াল করান, এতে সরাসরি কোনো চাওয়াই নেই। চাওয়াটা লুকিয়ে আছে স্বীকারোক্তির ভেতরে, ইশারা হয়ে, আরজি হয়ে নয়। তাবারী সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস থেকে আনেন, এ ডাক ছিল স্বীকারোক্তি আর তওবার ডাক।"
          },
          {
            "en": "Here the commentators take care. Al-Qurtubi gives it as concerning his not staying on with his people and bearing with them, or, it is said, going out without leave, or having prayed against his people, as Nuh (AS) did without being taken to task. He records al-Wasiti: he declared his Lord free of wrong and took the wrong upon himself, as Adam and Hawwa said in 7:23, our Lord, we have wronged ourselves. And with al-Mawardi he adds that prophets are not punished: what befell Yunus (AS) was tamhis, a purifying.",
            "bn": "এখানে তাফসীরকারেরা বিশেষ সাবধান। কুরতুবী এর কয়েকটি দিক দেন। কওমের সঙ্গে থেকে তাদের উপর সবর না করার ব্যাপারে, কিংবা কারও মতে অনুমতি ছাড়া বেরিয়ে যাওয়ার ব্যাপারে, কিংবা কওমের বিরুদ্ধে বদদোয়া করার ব্যাপারে। নূহ (আঃ)-ও তা করেছিলেন, তাঁকে ধরা হয়নি। কুরতুবী ওয়াসিতীর কথা আনেন: তিনি রবকে জুলুম থেকে পবিত্র ঘোষণা করলেন, আর জুলুমটা নিজের ঘাড়ে নিলেন, যেমন আদম ও হাওয়া ৭:২৩ আয়াতে বলেছিলেন, হে আমাদের রব, আমরা নিজেদের উপর জুলুম করেছি। মাওয়ার্দীর সূত্রে তিনি যোগ করেন, নবীদের শাস্তি দেওয়া হয় না। ইউনুস (আঃ)-এর উপর যা এসেছিল, তা ছিল তামহীস, পরিশুদ্ধি।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Left for Every Believer",
          "bn": "প্রত্যেক মুমিনের জন্য রেখে যাওয়া কথা"
        },
        "p": [
          {
            "en": "At-Tirmidhi relates from Sa'd ibn Abi Waqqas (RA) that the Messenger of Allah ﷺ said: 'The supplication of Dhun-Nun when he supplicated, while in the belly of the whale, was: There is none worthy of worship except You, Glory to You, indeed I have been of the transgressors. So indeed, no Muslim man supplicates with it for anything, ever, except Allah responds to him' (Tirmidhi 3505). In the text fetched, at-Tirmidhi gives it no grading; he remarks only that the chain is narrated both with and without the words from his father.",
            "bn": "তিরমিযী সাদ ইবন আবী ওয়াক্কাস (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: 'যুন-নূন মাছের পেটে থাকা অবস্থায় যে দোয়া করেছিলেন, তা হলো: লা ইলাহা ইল্লা আনতা সুবহানাকা ইন্নী কুনতু মিনায যালিমীন, তুমি ছাড়া কোনো ইলাহ নেই, তুমি পবিত্র, নিশ্চয় আমি ছিলাম সীমালঙ্ঘনকারীদের একজন। কোনো মুসলিম ব্যক্তি যে কোনো বিষয়ে কখনো এ দিয়ে দোয়া করলে আল্লাহ অবশ্যই তার ডাকে সাড়া দেন।' (তিরমিযী ৩৫০৫)। যে পাঠটি দেখা হয়েছে, তাতে তিরমিযী কোনো মান উল্লেখ করেননি। তিনি শুধু বলেন, সনদটি 'তাঁর পিতা থেকে' কথাটিসহ এবং কথাটি ছাড়া, দুইভাবেই বর্ণিত হয়েছে।"
          },
          {
            "en": "Ibn Kathir attaches the hadith under this verse and the next, through a longer narration from Imam Ahmad, noting that at-Tirmidhi and an-Nasa'i record it too. Then 21:88: so We answered him and saved him from the distress, and thus do We save the believers. Ibn Kathir reads the last clause as: when they call on Us in difficulty and turn to Us, especially with these words. Al-Hasan, in a report at-Tabari carries, says Yunus (AS) had a store of earlier worship and glorifying, and Allah overtook him through it.",
            "bn": "ইবন কাসীর হাদিসটি এ আয়াত ও পরের আয়াতের সঙ্গে জুড়ে দেন। আনেন ইমাম আহমাদের দীর্ঘতর এক বর্ণনার মাধ্যমে, আর জানান, তিরমিযী ও নাসাঈও এটি বর্ণনা করেছেন। তারপর ২১:৮৮ আয়াত: আমি তার ডাকে সাড়া দিলাম, দুশ্চিন্তা থেকে তাকে মুক্ত করলাম, আর এভাবেই আমি মুমিনদের উদ্ধার করি। শেষ অংশের ব্যাখ্যায় ইবন কাসীর বলেন, যখন তারা বিপদে আমাকে ডাকে আর আমার দিকে ফেরে, বিশেষ করে এই কথাগুলো দিয়ে। তাবারীর আনা এক বর্ণনায় হাসান বলেন, ইউনুস (আঃ)-এর আগে থেকে জমানো ইবাদত আর তাসবীহ ছিল, আর তারই বদৌলতে আল্লাহ তাঁকে উদ্ধার করে নেন।"
          }
        ]
      }
    ]
  },
  "21:89": {
    "sections": [
      {
        "h": {
          "en": "Three Calls, One Reply",
          "bn": "তিন ডাক, একই সাড়া"
        },
        "p": [
          {
            "en": "Surah al-Anbiya sets three calls in a row. Ayyub (AS) calls out in 21:83, Yunus (AS) calls from within the darknesses in 21:87, and Zakariyya (AS) calls here. Each call is followed by the same words, fa-stajabna lahu, so We answered him: in 21:84, 21:88 and 21:90. Ayyub's call ends wa anta arhamu al-rahimin, and You are the most merciful of the merciful; this one ends wa anta khayru al-warithin, and You are the best of inheritors. After Yunus the surah adds that thus do We save the believers, and after Zakariyya it turns to Maryam and her son in 21:91.",
            "bn": "সূরা আল-আম্বিয়া পরপর তিনটি ডাক সাজিয়ে রেখেছে। ২১:৮৩ আয়াতে ডাকেন আইয়ুব (আঃ), ২১:৮৭ আয়াতে অন্ধকারের ভেতর থেকে ডাকেন ইউনুস (আঃ), আর এখানে ডাকেন যাকারিয়্যা (আঃ)। প্রতিটি ডাকের পরে একই কথা আসে: ফাসতাজাবনা লাহু, তখন আমি তার ডাকে সাড়া দিলাম। ২১:৮৪, ২১:৮৮ ও ২১:৯০ আয়াতে কথাটি ফিরে ফিরে আসে। আইয়ুব (আঃ)-এর দোয়া শেষ হয় ওয়া আনতা আরহামুর রাহিমীন দিয়ে, আপনি দয়ালুদের মধ্যে সবচেয়ে দয়ালু। এ দোয়া শেষ হয় ওয়া আনতা খাইরুল ওয়ারিসীন দিয়ে, আপনিই উত্তরাধিকারীদের মধ্যে সর্বোত্তম। ইউনুস (আঃ)-এর পরে সূরাটি বলে, এভাবেই আমি মুমিনদের উদ্ধার করি। আর যাকারিয়্যা (আঃ)-এর পরে ২১:৯১ আয়াতে আসে মারইয়াম ও তাঁর পুত্রের কথা।"
          },
          {
            "en": "Ibn Kathir begins by saying that Allah is telling of His servant Zakariyya, who asked to be granted a son who would be a prophet after him. The story, he notes, has already been given at length at the opening of Surah Maryam and in Surah Al Imran too, and here it is shorter than both. Those fuller accounts, 19:2 to 19:11 and 3:38 to 3:41, are read in their own places. At-Tabari renders the opening as remember, O Muhammad, Zakariyya when he called his Lord; the Muyassar as remember, O Messenger, the story of Allah's servant Zakariyya.",
            "bn": "ইবন কাসীর শুরুতেই বলেন, আল্লাহ এখানে তাঁর বান্দা যাকারিয়্যার কথা জানাচ্ছেন, যিনি চেয়েছিলেন আল্লাহ তাঁকে এমন এক পুত্র দিন, যে তাঁর পরে নবী হবে। তিনি মনে করিয়ে দেন, কাহিনিটি সূরা মারইয়ামের শুরুতে আর সূরা আলে ইমরানেও বিস্তারিত এসে গেছে, এখানে তা দুই জায়গার চেয়েই সংক্ষিপ্ত। ১৯:২ থেকে ১৯:১১ আর ৩:৩৮ থেকে ৩:৪১, সেই পূর্ণ বর্ণনাগুলো যার যার জায়গায় পড়ার। তাবারী আয়াতের শুরুটা বোঝান এভাবে: হে মুহাম্মাদ, স্মরণ করুন যাকারিয়্যাকে, যখন তিনি তাঁর রবকে ডেকেছিলেন। মুয়াসসারের ভাষায়: হে রাসূল, আল্লাহর বান্দা যাকারিয়্যার কাহিনি স্মরণ করুন।"
          },
          {
            "en": "As-Sa'di reads the same opening as an honour. Remember Our servant and messenger Zakariyya, he paraphrases, raising his mention and spreading his merits and virtues, and among them is this great merit. He names what it contains: Zakariyya's sincere care for people, and Allah's mercy towards him. So before a word of the prayer is heard, the commentator has told the reader how to hear it. The du'a that follows is to be read as a virtue being made known, not as a weakness being confessed.",
            "bn": "সা'দী একই শুরুকে পড়েন সম্মানের ঘোষণা হিসেবে। তাঁর ব্যাখ্যায় অর্থ দাঁড়ায়: আমার বান্দা ও রাসূল যাকারিয়্যাকে স্মরণ করুন, তাঁর নাম উঁচু করে, তাঁর গুণ ও মর্যাদার কথা ছড়িয়ে দিয়ে। আর সেসব গুণের একটি হলো এই মহান মর্যাদা। এর ভেতরে কী আছে, তাও তিনি বলেন: মানুষের প্রতি যাকারিয়্যা (আঃ)-এর আন্তরিক কল্যাণকামিতা, আর তাঁর প্রতি আল্লাহর রহমত। ফলে দোয়ার একটি শব্দ শোনার আগেই পাঠক জেনে যান, কীভাবে শুনতে হবে। সামনের দোয়াটি দুর্বলতার স্বীকারোক্তি নয়, একটি গুণের প্রকাশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Called Out in Secret",
          "bn": "গোপনে করা ডাক"
        },
        "p": [
          {
            "en": "The verb is nada, he called, and al-Baghawi glosses it with the plainest word, da'a: he supplicated his Lord. Ibn Kathir adds something the verse itself does not state. He explains idh nada rabbahu as meaning in secret, hidden from his people. The Muyassar supplies the circumstance: Zakariyya asked his Lord for offspring when his age had grown great. None of the three makes the call dramatic. An old man, out of his people's hearing, tells his Lord the thing he most wants, and the surah counts that moment among those it chose to record.",
            "bn": "ক্রিয়াটি নাদা, তিনি ডাকলেন। বাগাভী এর অর্থ দেন সবচেয়ে সহজ শব্দে, দাআ: তিনি তাঁর রবের কাছে দোয়া করলেন। ইবন কাসীর এমন একটি কথা যোগ করেন, যা আয়াতে নিজে বলা নেই। তাঁর ব্যাখ্যায় ইয নাদা রাব্বাহু মানে গোপনে, নিজের কওমের চোখের আড়ালে। মুয়াসসার জানায় প্রেক্ষাপট: বয়স যখন অনেক হয়ে গেছে, তখন যাকারিয়্যা (আঃ) রবের কাছে সন্তান চেয়েছিলেন। তিনজনের কেউই ডাকটাকে নাটকীয় করে তোলেননি। এক বৃদ্ধ মানুষ, লোকের কানের আড়ালে, নিজের সবচেয়ে বড় চাওয়াটা রবকে বলছেন। আর সূরাটি সেই মুহূর্তকেই বেছে নিয়েছে লিখে রাখার জন্য।"
          },
          {
            "en": "As-Sa'di explains the short verse by setting the long telling beside it. He quotes 19:4 to 19:6 in full, where Zakariyya says that his bones have weakened and his head is aflame with grey, that he has never been disappointed in calling his Lord, that he fears the kinsmen after him and his wife is barren, and asks for an heir from Allah's own presence who will inherit from him and from the family of Ya'qub. From these verses, as-Sa'di says, we know what rabbi la tadharni fardan meant. The fuller telling is not retold here, but it is the key he uses to open the shorter verse.",
            "bn": "সা'দী ছোট আয়াতটি বোঝান বড় বর্ণনাটি পাশে রেখে। তিনি ১৯:৪ থেকে ১৯:৬ পুরোটা উদ্ধৃত করেন। সেখানে যাকারিয়্যা (আঃ) বলেন, তাঁর হাড় দুর্বল হয়ে গেছে, মাথা পাকা চুলে সাদা হয়ে জ্বলছে, রবকে ডেকে তিনি কখনো বিফল হননি। তিনি তাঁর পরে স্বজনদের নিয়ে শঙ্কিত, তাঁর স্ত্রী বন্ধ্যা। তাই তিনি চান, রব নিজের কাছ থেকে তাঁকে এমন এক উত্তরসূরি দিন, যে তাঁর ও ইয়াকুবের বংশের উত্তরাধিকার পাবে। সা'দী বলেন, এ আয়াতগুলো থেকেই আমরা জানি রাব্বি লা তাযারনী ফারদান কথাটির অর্থ কী। পূর্ণ কাহিনি এখানে আবার বলা হয়নি, কিন্তু ছোট আয়াতটি খোলার চাবি সেটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Fardan in Five Commentaries",
          "bn": "পাঁচ তাফসীরে ফারদান"
        },
        "p": [
          {
            "en": "The request is put as a negative: rabbi la tadharni fardan, my Lord, do not leave me single. The commentators agree on what single means here and differ only in what they add. At-Tabari glosses it as alone, with no child and no 'aqib, no line of descendants to follow. Al-Qurtubi gives munfaridan, on my own, with no child. Al-Baghawi says alone, with no child, and reads a request into it: and grant me an heir. Ibn Kathir has no child and no heir to stand after me among the people.",
            "bn": "চাওয়াটা এসেছে না-বাচক বাক্যে: রাব্বি লা তাযারনী ফারদান, হে আমার রব, আমাকে একা রেখে দেবেন না। একা বলতে এখানে কী বোঝায়, তাফসীরকারেরা তাতে একমত। পার্থক্য কেবল কে কী যোগ করেন তাতে। তাবারীর ব্যাখ্যায়: একা, কোনো সন্তান নেই, কোনো আকিব নেই, অর্থাৎ পেছনে চলার মতো বংশধর নেই। কুরতুবী বলেন মুনফারিদান, নিঃসঙ্গ, সন্তানহীন। বাগাভীর ব্যাখ্যায়: একা, সন্তানহীন। তিনি এর ভেতরে একটি আবেদনও পড়েন: আর আমাকে একজন উত্তরাধিকারী দিন। ইবন কাসীর বলেন: আমার কোনো সন্তান নেই, এমন কোনো উত্তরাধিকারীও নেই যে আমার পরে মানুষের মাঝে দাঁড়াবে।"
          },
          {
            "en": "The Muyassar spells out the request that the negative holds: do not leave me alone with no posterity; grant me an heir who will take up the affair of the religion among the people after me. Put side by side, the glosses widen in one direction. At-Tabari and al-Qurtubi stay with the child; Ibn Kathir and the Muyassar add the public role, an heir among the people. Ibn Kathir's opening has already named that role outright: a son who would be a prophet after him. On every reading, the fear is less about an empty house than an empty place.",
            "bn": "না-বাচক বাক্যের ভেতরে যে আবেদন লুকিয়ে আছে, মুয়াসসার তা খুলে বলে: আমাকে বংশধরহীন একা রেখে দেবেন না, আমাকে এমন এক উত্তরাধিকারী দিন, যে আমার পরে মানুষের মাঝে দ্বীনের দায়িত্ব কাঁধে নেবে। ব্যাখ্যাগুলো পাশাপাশি রাখলে দেখা যায়, অর্থ একটা নির্দিষ্ট দিকে প্রসারিত হচ্ছে। তাবারী ও কুরতুবী সন্তানের কথাতেই থামেন। ইবন কাসীর ও মুয়াসসার যোগ করেন মানুষের মাঝে দায়িত্বের কথা। ইবন কাসীর তো শুরুতেই সেই দায়িত্বের নাম বলে দিয়েছেন: এমন পুত্র, যে তাঁর পরে নবী হবে। যেভাবেই পড়ুন, ভয়টা খালি ঘরের চেয়ে বেশি খালি আসনের।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Would Stand in His Place",
          "bn": "তাঁর জায়গায় কে দাঁড়াবে"
        },
        "p": [
          {
            "en": "As-Sa'di draws his conclusion from 19:4 to 19:6. When his term drew near, Zakariyya feared that no one would stand in his place after him in calling to Allah and in sincere counsel to Allah's servants; that he would be single in his time, leaving no one behind to second him and help him in what he had carried. Read this way, fardan is a caller's word. The loneliness he asks to be spared is that of a man whose work has no next pair of hands, and the merit as-Sa'di began with, care for people, is what the fear is made of.",
            "bn": "সা'দী ১৯:৪ থেকে ১৯:৬ থেকে সিদ্ধান্ত টানেন। মৃত্যুর সময় যখন কাছে এসে গেল, যাকারিয়্যা (আঃ) আশঙ্কা করলেন, তাঁর পরে আল্লাহর দিকে দাওয়াত দেওয়ার কাজে, আল্লাহর বান্দাদের কল্যাণ কামনার কাজে তাঁর জায়গায় কেউ দাঁড়াবে না। তিনি নিজের যুগে একা থেকে যাবেন। এমন কাউকে রেখে যাবেন না, যে তাঁর পাশে দাঁড়াবে, তাঁর বয়ে আনা দায়িত্বে সাহায্য করবে। এভাবে পড়লে ফারদান একজন দাঈর শব্দ। যে নিঃসঙ্গতা থেকে তিনি রেহাই চাইছেন, তা এমন মানুষের নিঃসঙ্গতা, যার কাজ এগিয়ে নেওয়ার মতো পরের হাত নেই। আর সা'দী যে গুণ দিয়ে শুরু করেছিলেন, মানুষের কল্যাণকামিতা, এ ভয় সেই গুণ থেকেই জন্ম নিয়েছে।"
          },
          {
            "en": "Al-Qurtubi reaches the same place from another direction. He ties the verse's closing words to the phrase yarithuni, who will inherit from me, in Surah Maryam, and gives Zakariyya's meaning in the first person: I know that You will not let Your religion be lost, but do not cut off this virtue, standing up for the affair of the religion, from my descendants. In his reading the request carries no anxiety for the religion itself. It is the wish that one particular honour, serving it, should continue in his own line. For the full explanation he sends the reader back to Surah Maryam.",
            "bn": "কুরতুবী একই জায়গায় পৌঁছান অন্য পথে। তিনি আয়াতের শেষ কথাটিকে জুড়ে দেন সূরা মারইয়ামের ইয়ারিসুনী, যে আমার উত্তরাধিকারী হবে, কথাটির সঙ্গে। তারপর যাকারিয়্যা (আঃ)-এর মনের কথা বলেন তাঁরই জবানিতে: আমি জানি, আপনি আপনার দ্বীনকে হারিয়ে যেতে দেবেন না। তবে দ্বীনের দায়িত্ব পালনের এই মর্যাদা আমার বংশধারা থেকে বিচ্ছিন্ন করবেন না। কুরতুবীর পাঠে চাওয়াটার মধ্যে দ্বীন নিয়ে কোনো দুশ্চিন্তা নেই। চাওয়াটা হলো, দ্বীনের খিদমতের বিশেষ সম্মানটুকু যেন তাঁর নিজের বংশে টিকে থাকে। পূর্ণ ব্যাখ্যার জন্য তিনি পাঠককে সূরা মারইয়ামের দিকে পাঠান।"
          }
        ]
      },
      {
        "h": {
          "en": "Best of Those Who Remain",
          "bn": "যাঁরা থাকেন, তাঁদের সেরা"
        },
        "p": [
          {
            "en": "Then the closing clause: wa anta khayru al-warithin, and You are the best of inheritors. The commentators give it two strands of meaning. Al-Qurtubi explains it as the best of those who remain after everyone who dies. Al-Baghawi calls it praise of Allah: that He remains after creation has perished, and the best of any who has stayed alive. On this strand an inheritor is simply whoever is still there when the others are gone, and Allah is named as the Inheritor who is always still there.",
            "bn": "এরপর শেষ বাক্য: ওয়া আনতা খাইরুল ওয়ারিসীন, আর আপনিই উত্তরাধিকারীদের মধ্যে সর্বোত্তম। তাফসীরকারেরা এতে দুই ধারার অর্থ দেন। কুরতুবীর ব্যাখ্যায়: যারা মারা যায় তাদের সবার পরে যাঁরা থেকে যান, তাঁদের মধ্যে আপনিই সেরা। বাগাভী একে বলেন আল্লাহর প্রশংসা: সৃষ্টি বিলীন হয়ে যাওয়ার পরও তিনিই থাকেন, আর যারা বেঁচে থেকেছে তাদের সবার চেয়ে তিনি উত্তম। এই ধারায় উত্তরাধিকারী মানে সেই জন, অন্যরা চলে গেলেও যে থেকে যায়। আর আল্লাহকে ডাকা হচ্ছে সেই সত্তা হিসেবে, যিনি সব সময়ই থাকেন।"
          },
          {
            "en": "The Muyassar and as-Sa'di use the same pair of phrases: the best of those who remain, and the best of those who would succeed me with good. The second phrase opens the other strand. Here the inheritor is a successor, someone who takes charge of what a man leaves behind and looks after it. Both strands fit a man asking for an heir. The first sets Allah's permanence against his own mortality; the second names Allah as the One best able to care for whatever he leaves. Their own pair of phrases already holds both meanings together.",
            "bn": "মুয়াসসার ও সা'দী একই জোড়া কথা ব্যবহার করেন: যাঁরা থেকে যান তাঁদের মধ্যে সেরা, আর আমার পরে যিনি কল্যাণের সঙ্গে আমার স্থলাভিষিক্ত হবেন, তাঁদের মধ্যে সেরা। দ্বিতীয় কথাটি অন্য ধারাটি খুলে দেয়। এখানে উত্তরাধিকারী মানে স্থলাভিষিক্ত, যে কারও রেখে যাওয়া জিনিসের দায়িত্ব নেয়, দেখাশোনা করে। দুই ধারাই উত্তরাধিকারী চাওয়া একজন মানুষের মুখে মানানসই। প্রথমটি তাঁর নিজের নশ্বরতার বিপরীতে আল্লাহর চিরস্থায়িত্বের কথা বলে। দ্বিতীয়টি বলে, তিনি যা রেখে যাবেন, তার দেখাশোনায় আল্লাহই সবচেয়ে যোগ্য। এ দুজনের নিজেদের জোড়া কথাতেই দুটো অর্থ একসঙ্গে ধরা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Returning the Matter to Allah",
          "bn": "বিষয়টি আল্লাহর দিকে ফেরানো"
        },
        "p": [
          {
            "en": "Why add this clause after the request at all? Ibn Kathir's answer is brief: it is supplication together with praise suited to what is being asked. At-Tabari reads a request folded inside it, so grant me an heir from the family of Ya'qub who will inherit from me, and then describes the clause as Zakariyya returning the matter to Allah. Having asked, he hands the outcome back. Ma'arif al-Qur'an says the same in its own terms: he wished for a son and prayed for one, yet made clear at the same time that Allah is the best heir whether or not he had a son.",
            "bn": "চাওয়ার পরে এ বাক্যটি জুড়ে দেওয়া কেন? ইবন কাসীরের উত্তর সংক্ষিপ্ত: এটা দোয়া, সঙ্গে চাওয়ার বিষয়ের সঙ্গে মানানসই প্রশংসা। তাবারী এর ভেতরে একটি আবেদন ভাঁজ করা দেখতে পান: তাহলে আমাকে ইয়াকুবের বংশ থেকে এমন উত্তরাধিকারী দিন, যে আমার উত্তরাধিকার পাবে। তারপর তিনি বাক্যটির বর্ণনা দেন এভাবে: যাকারিয়্যা (আঃ) বিষয়টি আল্লাহর দিকেই ফিরিয়ে দিলেন। চেয়ে নেওয়ার পর ফলাফল তাঁর হাতেই সঁপে দিলেন। মাআরিফুল কুরআনও নিজের ভাষায় একই কথা বলে: তিনি পুত্র চেয়েছিলেন, তার জন্য দোয়াও করেছিলেন, তবু সঙ্গে সঙ্গে স্পষ্ট করে দিলেন, পুত্র থাকুক বা না থাকুক, আল্লাহই সর্বোত্তম উত্তরাধিকারী।"
          },
          {
            "en": "Ma'arif calls this the respect proper to prophets: their main concern stays turned towards Allah, and even when someone else comes into focus, their attention does not leave that aim. As-Sa'di gives the same balance words from inside the prayer. You are the best of those who remain, he paraphrases, and You are more merciful to Your servants than I am; but I want something my heart can rest in and my soul be calmed by, whose reward will run in my scales. The asking is real, and so is the trust. Neither cancels the other.",
            "bn": "মাআরিফুল কুরআন একে বলে নবীদের আদব: তাঁদের মূল মনোযোগ সব সময় আল্লাহর দিকে থাকে, অন্য কেউ সামনে এলেও মূল লক্ষ্য থেকে তাঁদের দৃষ্টি সরে না। সা'দী দোয়ার ভেতর থেকেই এই ভারসাম্যের ভাষা দেন। তাঁর ব্যাখ্যায় কথাটা দাঁড়ায়: আপনিই যাঁরা থাকেন তাঁদের সেরা, আর আপনার বান্দাদের প্রতি আপনি আমার চেয়ে বেশি দয়ালু। তবু আমি এমন কিছু চাই, যাতে আমার মন শান্ত হয়, প্রাণ স্থির হয়, আর যার সওয়াব আমার আমলের পাল্লায় জমা হতে থাকে। চাওয়াটা সত্যি, ভরসাটাও সত্যি। একটি অন্যটিকে বাতিল করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Yahya Given, a Wife Set Right",
          "bn": "ইয়াহইয়া দান, স্ত্রীকে সুস্থ করা"
        },
        "p": [
          {
            "en": "21:90 gives the answer: so We answered him, gave him Yahya and set his wife right for him, aslahna lahu zawjah. What setting her right meant is disputed. Ibn Kathir reports from Ibn Abbas (RA), Mujahid and Sa'id ibn Jubayr that she was barren and then gave birth; and from 'Ata' that there was a length in her tongue, or in another narration something in her character, which Allah set right, with Muhammad ibn Ka'b and as-Suddi saying the like. He finds the first plainer in context. Al-Qurtubi gives the barrenness reading to Qatada, Sa'id ibn Jubayr and most commentators, and the character reading to Ibn Abbas and 'Ata'.",
            "bn": "২১:৯০ আয়াতে আসে সাড়া: আমি তার ডাকে সাড়া দিলাম, তাকে ইয়াহইয়া দান করলাম, আর তার জন্য তার স্ত্রীকে ঠিক করে দিলাম, আসলাহনা লাহু যাওজাহ। এই ঠিক করে দেওয়ার অর্থ নিয়ে মতভেদ আছে। ইবন কাসীর ইবন আব্বাস (রাঃ), মুজাহিদ ও সাঈদ ইবন জুবাইর থেকে বর্ণনা করেন, তিনি বন্ধ্যা ছিলেন, পরে সন্তান জন্ম দেন। আতা থেকে বর্ণনা করেন, তাঁর জিহ্বা লম্বা ছিল, অন্য বর্ণনায় স্বভাবে কিছু ছিল, আল্লাহ তা ঠিক করে দেন। মুহাম্মাদ ইবন কা'ব ও সুদ্দীও একই কথা বলেছেন। ইবন কাসীরের বিচারে প্রসঙ্গের সঙ্গে প্রথম মতটিই বেশি স্পষ্ট। কুরতুবী বন্ধ্যাত্বের মতটি দেন কাতাদা, সাঈদ ইবন জুবাইর ও অধিকাংশ মুফাসসিরের নামে, আর স্বভাবের মতটি ইবন আব্বাস ও আতার নামে।"
          },
          {
            "en": "At-Tabari sets out both readings, the first with its chains, and then declines to choose. Allah set her right, he says, by making her fruitful and good in character, because both are meanings of setting right and Allah did not restrict it to one of them. Al-Qurtubi allows the same, that she may have been given both, and the Muyassar states both as the meaning. As-Sa'di keeps to the womb made fit for pregnancy, done for the sake of His prophet, and draws from it the blessing a righteous companion brings to the one beside them: Yahya came to be shared between both parents.",
            "bn": "তাবারী দুই মতই তুলে ধরেন, প্রথমটি বর্ণনাসূত্রসহ, তারপর একটিকে বেছে নিতে রাজি হন না। তিনি বলেন, আল্লাহ তাঁকে ঠিক করে দিয়েছিলেন সন্তানধারণে সক্ষম করে এবং সুন্দর স্বভাব দিয়ে, কারণ দুটোই ঠিক করে দেওয়ার অর্থের মধ্যে পড়ে, আর আল্লাহ এর কোনো একটিকে নির্দিষ্ট করে দেননি। কুরতুবীও সম্ভাবনা রাখেন যে তিনি দুটোই পেয়েছিলেন। মুয়াসসার দুটোকেই অর্থ হিসেবে উল্লেখ করে। সা'দী থাকেন গর্ভ সন্তানধারণের উপযোগী করে দেওয়ার কথায়, যা আল্লাহ করেছিলেন তাঁর নবীর খাতিরে। এখান থেকে তিনি দেখান, নেককার সঙ্গী তার সাথির জন্যও বরকতের কারণ হয়: ইয়াহইয়া (আঃ) হয়ে গেলেন বাবা-মা দুজনেরই।"
          },
          {
            "en": "The verse then praises them: they hastened to good deeds, called on Us raghaban wa rahaban, and were humble before Us. Who they are is read two ways. At-Tabari names Zakariyya, his wife and Yahya; al-Baghawi and al-Qurtubi say the prophets named in this surah, al-Qurtubi recording the household as another view. At-Tabari takes the calling as worship, in longing for Allah's mercy and dread of His punishment, and cites Ibn Zayd: fear and hope, and neither should part from the other. Al-Qurtubi adds a reading: in ease and in hardship. Khashi'in, at-Tabari says, means humble and lowly, never too proud to worship.",
            "bn": "এরপর আয়াতটি তাঁদের প্রশংসা করে: তারা নেক কাজে দ্রুত এগিয়ে যেত, আমাকে ডাকত রাগাবান ওয়া রাহাবান, আর তারা ছিল আমার সামনে বিনয়ী। তারা কারা, তা দুইভাবে পড়া হয়। তাবারী বলেন যাকারিয়্যা (আঃ), তাঁর স্ত্রী ও ইয়াহইয়া (আঃ)। বাগাভী ও কুরতুবী বলেন, এ সূরায় যে নবীদের নাম এসেছে তাঁরা। কুরতুবী পরিবারের মতটিও আরেক অভিমত হিসেবে উল্লেখ করেন। তাবারী এখানে ডাকার অর্থ নেন ইবাদত: আল্লাহর রহমতের আশায় আর তাঁর আযাবের ভয়ে। তিনি ইবন যায়দের কথা আনেন: ভয় ও আশা, আর একটি যেন কখনো অন্যটি থেকে আলাদা না হয়। কুরতুবী আরেকটি অর্থ দেন: সুখে ও কষ্টে, দুই অবস্থাতেই ডাকা। তাবারীর ব্যাখ্যায় খাশিঈন মানে বিনয়ী, নত, ইবাদতে যারা অহংকার করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer for Unfinished Work",
          "bn": "অসমাপ্ত কাজের জন্য দোয়া"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it, so the verse is left to speak for itself. What it gives is a shape anyone can use. Name the lack you actually fear, plainly and without decoration: do not leave me single. Say, at least to Allah, why it matters: in as-Sa'di's and al-Qurtubi's readings, what Zakariyya (AS) wanted carried on was the work of calling to Allah and serving His religion. Then close with something true about Allah that answers the need directly, and leave the outcome with Him.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই নবী ﷺ-এর কোনো হাদীস এর সঙ্গে যুক্ত করেনি। তাই আয়াতটি নিজের কথা নিজেই বলে। আর তা এমন একটি ধাঁচ দেয়, যা যে কেউ কাজে লাগাতে পারেন। যে অভাবের ভয় আপনি সত্যিই পান, সেটা সোজাসুজি, কোনো সাজসজ্জা ছাড়া বলুন: আমাকে একা রেখে দেবেন না। কেন তা জরুরি, অন্তত আল্লাহকে তা বলুন। সা'দী ও কুরতুবীর পাঠে যাকারিয়্যা (আঃ) চেয়েছিলেন, আল্লাহর দিকে ডাকা আর দ্বীনের খিদমতের কাজটা যেন চলতে থাকে। তারপর আল্লাহ সম্পর্কে এমন একটি সত্য কথা দিয়ে শেষ করুন, যা সরাসরি সেই প্রয়োজনের জবাব দেয়, আর ফলাফল তাঁর কাছেই রেখে দিন।"
          },
          {
            "en": "Most people carry some work they fear will stop with them: a family's faith, a circle of learning, a duty of care, a good thing begun in a place that needs it. The verse does not promise that every such prayer is answered as Zakariyya's was. It shows a prophet asking openly for continuity while saying, in the same breath, that Allah is the best heir whether the child comes or not. Ask for the heir, and keep the main concern turned towards Allah. Then hasten to good, in hope and in fear, as 21:90 describes the people He answered.",
            "bn": "প্রায় সবার কাঁধেই এমন কোনো কাজ থাকে, যা নিজের সঙ্গে থেমে যাবে বলে ভয় হয়: পরিবারের দ্বীনদারি, ইলমের কোনো মজলিস, কারও দেখাশোনার দায়িত্ব, কিংবা দরকারি কোনো জায়গায় শুরু করা কোনো ভালো কাজ। আয়াতটি কথা দেয় না যে এমন প্রতিটি দোয়া যাকারিয়্যা (আঃ)-এর দোয়ার মতোই কবুল হবে। আয়াতটি দেখায়, একজন নবী খোলাখুলি ধারাবাহিকতা চাইছেন, আবার একই নিঃশ্বাসে বলছেন, সন্তান আসুক বা না আসুক, আল্লাহই সর্বোত্তম উত্তরাধিকারী। উত্তরসূরি চান, তবে মূল মনোযোগ আল্লাহর দিকেই রাখুন। তারপর ২১:৯০ যাদের কথা বলে, তাদের মতো আশা ও ভয় নিয়ে নেক কাজে দ্রুত এগিয়ে যান।"
          }
        ]
      }
    ]
  },
  "21:91": {
    "sections": [
      {
        "h": {
          "en": "Unnamed in the Prophets' Roll",
          "bn": "নবীদের তালিকায় নামহীন এক নারী"
        },
        "p": [
          {
            "en": "Wa-llati ahsanat farjaha: and she who guarded her chastity. The verse opens without a name; of its eleven Arabic words, none is Maryam. At-Tabari reads the opening as Allah telling His Prophet ﷺ: and remember the one who guarded her chastity, meaning Maryam daughter of 'Imran. Ma'arif al-Qur'an likewise says the verse directs the Prophet ﷺ to tell his people her story. Ibn Kathir supplies the name from 66:12, where the same description follows it: and Maryam, daughter of 'Imran, who guarded her chastity.",
            "bn": "ওয়াল্লাতী আহসানাত ফারজাহা: আর সেই নারী, যিনি নিজের সতীত্ব রক্ষা করেছিলেন। আয়াতের শুরুতে কোনো নাম নেই। ১১টি আরবি শব্দের একটিও মারইয়াম নয়। তাবারীর ব্যাখ্যায় আল্লাহ এখানে তাঁর নবী ﷺ-কে বলছেন: স্মরণ করুন সেই নারীকে, যিনি সতীত্ব রক্ষা করেছিলেন। অর্থাৎ ইমরানের কন্যা মারইয়াম। মাআরিফুল কুরআনও বলে, আয়াতটি নবী ﷺ-কে তাঁর কাওমের কাছে এই নারীর কাহিনি শোনাতে বলছে। নামটা ইবন কাসীর নিয়ে আসেন ৬৬:১২ থেকে। সেখানে একই গুণ নামের পরে এসেছে: আর ইমরানের কন্যা মারইয়াম, যিনি নিজের সতীত্ব রক্ষা করেছিলেন।"
          },
          {
            "en": "She stands in unusual company. Surat al-Anbiya, the surah of the prophets, has just named Ayyub, Isma'il, Idris, Dhu'l-Kifl, Dhu'n-Nun and Zakariyya (AS), each in turn. Al-Qurtubi notes that she is mentioned although she is not among the prophets, so that the mention of 'Isa (AS) might be complete. As-Sa'di gives the other side: she is remembered here in praise, to make her worth plain and her honour known. Her place in the roll belongs to her son and to herself together.",
            "bn": "তিনি এখানে এক অন্যরকম সঙ্গে দাঁড়িয়ে। সূরা আল-আম্বিয়া, নবীদের সূরা। এর আগে একের পর এক নাম এসেছে আইয়ূব, ইসমাঈল, ইদরীস, যুল-কিফল, যুন-নূন আর যাকারিয়া (আঃ)-এর। কুরতুবী লক্ষ করেন, মারইয়াম নবীদের অন্তর্ভুক্ত নন, তবু তাঁর কথা এসেছে, যাতে ঈসা (আঃ)-এর আলোচনা পূর্ণ হয়। সা'দী দেখান অন্য দিকটা: তাঁর কথা এখানে এসেছে প্রশংসা হিসেবে, তাঁর মর্যাদা স্পষ্ট করতে আর তাঁর সম্মানের কথা সবাইকে জানাতে। তালিকায় তাঁর জায়গা তাই পুত্রের কারণেও, নিজের কারণেও।"
          }
        ]
      },
      {
        "h": {
          "en": "An Old Man, Then a Maiden",
          "bn": "বৃদ্ধ পিতা, তারপর কুমারী মা"
        },
        "p": [
          {
            "en": "Ibn Kathir explains why Maryam follows Zakariyya (AS) here. The earlier story, he says, prepares the ground for hers. In it a child is brought into being from an old man far advanced in years and from an aged, barren wife who had not given birth even in her youth. Then comes the story of Maryam, which is more wondrous still: a child brought into being from a woman without a man. He notes that the Qur'an keeps the same order in Surat Al 'Imran and in Surat Maryam.",
            "bn": "যাকারিয়া (আঃ)-এর পরেই কেন মারইয়ামের কথা, ইবন কাসীর তার কারণ বলেন। তাঁর মতে আগের কাহিনিটা এই কাহিনির জন্য জমিন তৈরি করে। সেখানে সন্তান আসে বয়সের ভারে ন্যুব্জ এক বৃদ্ধ থেকে, আর এমন এক বন্ধ্যা বৃদ্ধা থেকে, যৌবনেও যাঁর সন্তান হয়নি। এরপর আসে মারইয়ামের কাহিনি, যা আরও বিস্ময়কর: পুরুষের স্পর্শ ছাড়া এক নারী থেকে সন্তানের জন্ম। ইবন কাসীর আরও বলেন, সূরা আলে ইমরান ও সূরা মারইয়ামেও কুরআন ঠিক এই ক্রম রেখেছে।"
          },
          {
            "en": "The order teaches by steps. In 21:90 Allah responded to Zakariyya and set his wife right for him, opening a door that age and barrenness had shut. In the very next verse comes a birth with no ordinary course at all, and the reader who has accepted the first wonder is led on to the greater. The article on 21:89 follows Zakariyya's own call; here the point is the sequence itself.",
            "bn": "এই ক্রম ধাপে ধাপে শেখায়। ২১:৯০ আয়াতে আল্লাহ যাকারিয়ার ডাকে সাড়া দিয়েছেন, তাঁর স্ত্রীকে সুস্থ করে দিয়েছেন। বার্ধক্য আর বন্ধ্যাত্ব যে দরজা বন্ধ করে রেখেছিল, তা খুলে গেল। ঠিক পরের আয়াতে এমন জন্মের কথা, যার কোনো সাধারণ পথই নেই। প্রথম বিস্ময় যে মেনে নিয়েছে, তাকে নিয়ে যাওয়া হয় বড় বিস্ময়ের দিকে। যাকারিয়ার দোয়ার আলোচনা আছে ২১:৮৯ আয়াতের প্রবন্ধে। এখানে দেখার বিষয় ক্রমটা নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Weighs Two Senses",
          "bn": "তাবারীর পাল্লায় দুই অর্থ"
        },
        "p": [
          {
            "en": "Ahsanat, at-Tabari explains, means she kept and withheld her farj from what Allah had forbidden her to make lawful. Then he records a disagreement over which farj the verse means. Some said it is her own person, which she kept from indecency. Others said it is the jayb of her robe, the opening at its neck: she kept Jibril (AS) away from it before she knew he was her Lord's messenger, and before recognition of him had settled in her.",
            "bn": "তাবারী বলেন, আহসানাত মানে তিনি নিজের ফারজকে সেই কাজ থেকে হেফাজত করেছেন ও আটকে রেখেছেন, যা আল্লাহ তাঁর জন্য হারাম করেছেন। এরপর তিনি একটি মতভেদ উল্লেখ করেন: আয়াতে কোন ফারজের কথা বলা হয়েছে? কেউ বলেছেন, তাঁর নিজের দেহ, যা তিনি অশ্লীলতা থেকে রক্ষা করেছেন। অন্যরা বলেছেন, এটি তাঁর জামার জাইব, অর্থাৎ গলার কাছের খোলা অংশ। জিবরীল (আঃ) যে তাঁর রবের প্রেরিত দূত, এ কথা জানার আগে, তাঁকে চিনে স্থির হওয়ার আগে, তিনি জিবরীলকে সেখান থেকে দূরে রেখেছিলেন।"
          },
          {
            "en": "Those who held the second view argued from the words that follow. Fa-nafakhna fiha, so We breathed into her, comes straight after the guarding, they said, and so the sense was known to be: she who guarded the opening of her garment, so We breathed into her of Our spirit. On their reading the guarding and the breath concern one and the same place, and the clause praises her refusal to let a stranger near before she knew who he was.",
            "bn": "দ্বিতীয় মতের লোকেরা দলিল আনেন পরের শব্দগুলো থেকে। ফানাফাখনা ফীহা, অতঃপর আমি তাঁর ভেতর ফুঁকে দিলাম, কথাটি হেফাজতের ঠিক পরেই এসেছে। তাই তাঁদের মতে অর্থ দাঁড়ায়: যিনি নিজের জামার খোলা অংশ রক্ষা করেছিলেন, অতঃপর আমি তাতে আমার রূহ ফুঁকে দিলাম। এ ব্যাখ্যায় হেফাজত আর ফুঁক একই জায়গার কথা। বাক্যাংশটি তখন তাঁর সেই অস্বীকৃতির প্রশংসা, যখন তিনি অচেনা আগন্তুককে চেনার আগে কাছে আসতে দেননি।"
          },
          {
            "en": "At-Tabari then gives his own judgement. The more fitting view, he says, is that she guarded her chastity from indecency, because that is the more common of the word's two senses and the more apparent in the plain wording. Yet in the next clause he explains fa-nafakhna fiha as: We breathed into the opening of her robe. So he keeps both, chastity in the first clause and the garment in the second; the article on 66:12 sets out the garment reading at length.",
            "bn": "এরপর তাবারী নিজের রায় দেন। তাঁর মতে দুই মতের মধ্যে বেশি সঙ্গত হলো এই যে, তিনি অশ্লীলতা থেকে নিজের সতীত্ব রক্ষা করেছিলেন। কারণ শব্দটির দুই অর্থের মধ্যে এটিই বেশি প্রচলিত, আর বাক্যের বাহ্যিক অর্থে এটিই বেশি স্পষ্ট। অথচ ঠিক পরের অংশে তিনি ফানাফাখনা ফীহা-র ব্যাখ্যা করেন এভাবে: আমি তাঁর জামার গলার খোলা অংশে ফুঁকে দিলাম। অর্থাৎ তিনি দুটোই রাখেন। প্রথম অংশে সতীত্ব, দ্বিতীয় অংশে জামা। জামার অর্থটির বিস্তারিত আলোচনা আছে ৬৬:১২ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Courtesy of Wording",
          "bn": "শব্দের শালীনতা"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses ahsanat as: she was chaste, and so held back from indecency. Then, under the words it is said, he gives the garment reading in a gentler form. The farj meant is the opening of her shirt, that is, no suspicion ever clung to her clothing; she was pure of garment. He even lists the openings of a shirt, the two sleeves, the top and the bottom, as if to keep the reader's attention fixed on the cloth.",
            "bn": "কুরতুবী আহসানাত-এর অর্থ করেন: তিনি সচ্চরিত্র ছিলেন, তাই অশ্লীলতা থেকে বিরত থেকেছেন। এরপর 'বলা হয়' কথাটি জুড়ে দিয়ে তিনি জামার ব্যাখ্যাটি আনেন আরও কোমল রূপে। এখানে ফারজ মানে তাঁর জামার খোলা অংশ। অর্থাৎ তাঁর পোশাকে কখনো কোনো সন্দেহের দাগ লাগেনি, তিনি ছিলেন পবিত্র পোশাকের নারী। কুরতুবী এমনকি জামার খোলা অংশগুলো গুনিয়ে দেন: দুই আস্তিন, উপরের অংশ আর নিচের অংশ। যেন পাঠকের মনোযোগ কাপড়েই আটকে থাকে।"
          },
          {
            "en": "He then quotes as-Suhayli, who turns to the reader directly: do not let your thoughts go anywhere else, for this is a subtle allusion. The Qur'an, he says, is purer in meaning, more measured in wording, finer in its hints and better in its phrasing than to intend what an ignorant mind imagines, all the more since the breath came from Ruh al-Qudus by the command of al-Quddus, the Most Holy. So join the holy to the Holy, he says, and keep the sanctified, purified woman clear of false suspicion and guesswork.",
            "bn": "এরপর তিনি সুহাইলীর কথা উদ্ধৃত করেন, যিনি সরাসরি পাঠককে বলেন: তোমার ভাবনা যেন অন্য কোথাও না যায়, এ এক সূক্ষ্ম ইঙ্গিত। তাঁর ভাষায়, অজ্ঞ মন যা কল্পনা করে, কুরআন তা বোঝাবে, এমন হতেই পারে না। কুরআনের অর্থ এর চেয়ে পবিত্র, শব্দ এর চেয়ে মাপা, ইঙ্গিত এর চেয়ে সূক্ষ্ম, প্রকাশ এর চেয়ে সুন্দর। বিশেষ করে যখন ফুঁক এসেছে রূহুল কুদস থেকে, মহাপবিত্র আল-কুদ্দূসের আদেশে। তাই পবিত্রকে মহাপবিত্রের সঙ্গে জুড়ে দেখো, আর সেই পূতপবিত্র নারীকে মিথ্যা ধারণা ও অনুমানের ঊর্ধ্বে রাখো।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarded Beyond the Forbidden",
          "bn": "হারামের সীমা ছাড়িয়ে হেফাজত"
        },
        "p": [
          {
            "en": "As-Sa'di reads the praise more widely. She guarded herself, he says, from the forbidden and from going near it, and even from the lawful: she did not marry, because she was occupied with worship and her time was taken up in serving her Lord. The Muyassar keeps to the plain line: she guarded herself from what is forbidden and never committed an indecency in her life. Al-Baghawi says only that she guarded herself from the forbidden, and names the woman meant: Maryam daughter of 'Imran.",
            "bn": "সা'দী প্রশংসাটা আরও বড় পরিসরে পড়েন। তাঁর ভাষায়, তিনি নিজেকে হারাম থেকে, হারামের কাছে যাওয়া থেকেও রক্ষা করেছিলেন। এমনকি হালাল থেকেও। তিনি বিয়ে করেননি, কারণ ইবাদতে মগ্ন ছিলেন, আর তাঁর সময় কাটত রবের খেদমতে। মুয়াসসার থাকে সরল কথায়: তিনি হারাম থেকে নিজেকে রক্ষা করেছিলেন, জীবনে কখনো কোনো অশ্লীল কাজে জড়াননি। বাগাভী শুধু বলেন, তিনি হারাম থেকে নিজেকে হেফাজত করেছিলেন, আর জানিয়ে দেন কার কথা বলা হচ্ছে: ইমরানের কন্যা মারইয়াম।"
          },
          {
            "en": "As-Sa'di then ties her guarding to what followed. When Jibril (AS) came to her as a man complete in form and beauty, she said, I seek refuge in the Most Merciful from you, if you are God-fearing (19:18). So Allah, he says, repaid her in the kind of her own deed and gave her a child without a father. How the messenger answered her refuge belongs to 19:19; here the point is the fit between what she kept and what she was given.",
            "bn": "এরপর সা'দী তাঁর হেফাজতকে জুড়ে দেন পরের ঘটনার সঙ্গে। জিবরীল (আঃ) যখন সুঠাম, সুন্দর পূর্ণাঙ্গ মানুষের রূপে তাঁর কাছে এলেন, তিনি বললেন, তুমি যদি আল্লাহকে ভয় কর, তবে আমি তোমার থেকে দয়াময়ের আশ্রয় চাই (১৯:১৮)। সা'দী বলেন, আল্লাহ তাঁকে তাঁর আমলের জাত অনুযায়ীই প্রতিদান দিলেন, পিতা ছাড়া এক সন্তান দান করলেন। দূত কীভাবে তাঁর আশ্রয়প্রার্থনার জবাব দিলেন, সে কথা ১৯:১৯ আয়াতের। এখানে দেখার বিষয়, তিনি যা রক্ষা করেছিলেন আর যা পেলেন, এ দুয়ের মিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Breathed at His Command",
          "bn": "তাঁর আদেশে দেওয়া ফুঁক"
        },
        "p": [
          {
            "en": "Fa-nafakhna fiha min ruhina: so We breathed into her of Our spirit. The commentators read here agree on how it was done. Al-Qurtubi and al-Baghawi both explain: We commanded Jibril, he breathed into the opening of her robe, and by that breath We brought the Messiah into being in her womb. The Muyassar adds the steps between: the breath reached her womb, Allah created 'Isa (AS) by it, and she conceived him without a husband.",
            "bn": "ফানাফাখনা ফীহা মির রূহিনা: অতঃপর আমি তাঁর ভেতর আমার রূহ থেকে ফুঁকে দিলাম। কাজটি কীভাবে সম্পন্ন হলো, এ নিয়ে এখানে পড়া তাফসীরগুলো একমত। কুরতুবী ও বাগাভী দুজনেই বলেন: আমি জিবরীলকে আদেশ দিলাম, তিনি তাঁর জামার গলার খোলা অংশে ফুঁ দিলেন, আর সেই ফুঁক দিয়ে আমি তাঁর গর্ভে মাসীহকে সৃষ্টি করলাম। মুয়াসসার মাঝের ধাপগুলোও বলে: ফুঁক পৌঁছাল তাঁর গর্ভে, তা দিয়ে আল্লাহ ঈসা (আঃ)-কে সৃষ্টি করলেন, আর স্বামী ছাড়াই তিনি গর্ভবতী হলেন।"
          },
          {
            "en": "The verb keeps the act with Allah, We breathed, though an angel was the one sent. As-Sa'di says Jibril breathed into her and she conceived by Allah's leave; Ma'arif al-Qur'an says that through Jibra'il Allah breathed His Spirit into her. Al-Baghawi adds why the spirit is called Ours: Allah joined it to Himself to honour 'Isa (AS). Where 66:12 says fihi, into it, this verse says fiha, into her; the article on 66:12 treats that one letter, and the question of which spirit is meant.",
            "bn": "দূত হিসেবে ফেরেশতাকে পাঠানো হলেও ক্রিয়াটি কাজটিকে আল্লাহর সঙ্গেই রাখে: আমি ফুঁকে দিলাম। সা'দী বলেন, জিবরীল তাঁর ভেতর ফুঁ দিলেন, আর আল্লাহর অনুমতিতে তিনি গর্ভবতী হলেন। মাআরিফুল কুরআন বলে, জিবরীলের মাধ্যমে আল্লাহ তাঁর ভেতর নিজের রূহ ফুঁকে দিয়েছিলেন। বাগাভী জানান, রূহকে 'আমার' বলা হলো কেন: ঈসা (আঃ)-কে সম্মানিত করতে আল্লাহ রূহকে নিজের দিকে সম্বন্ধযুক্ত করেছেন। ৬৬:১২ আয়াতে আছে ফীহি, তাতে; আর এ আয়াতে ফীহা, তাঁর ভেতর। এই একটি অক্ষরের পার্থক্য আর কোন রূহের কথা বলা হয়েছে, সে আলোচনা ৬৬:১২ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ayah, Not Ayatayn",
          "bn": "আয়াতাইন নয়, আয়াহ"
        },
        "p": [
          {
            "en": "Wa ja'alnaha wa-bnaha ayatan lil-'alamin: and We made her and her son a sign for the worlds. Two are named, and the noun is singular. At-Tabari asks why the verse says ayah and not ayatayn, two signs, and answers that the sense is: We made the two of them one token and proof for Us. Each of them, in pointing to Allah and to the greatness of His power, stands in the place of the other, since in that pointing their affair is one.",
            "bn": "ওয়া জাআলনাহা ওয়াবনাহা আয়াতাল লিল-আলামীন: আর আমি তাঁকে ও তাঁর পুত্রকে বিশ্বজগতের জন্য নিদর্শন বানালাম। নাম এসেছে দুজনের, অথচ বিশেষ্যটি একবচন। তাবারী প্রশ্ন তোলেন, আয়াতাইন, অর্থাৎ দুই নিদর্শন না বলে আয়াহ কেন বলা হলো? তাঁর উত্তর: অর্থ হলো, আমি তাঁদের দুজনকে আমার পক্ষে এক নিশানা ও প্রমাণ বানালাম। আল্লাহর দিকে আর তাঁর ক্ষমতার বিশালতার দিকে ইঙ্গিত করার বেলায় দুজনের যে কেউ অপরজনের জায়গায় দাঁড়াতে পারেন। কারণ এই ইঙ্গিতে তাঁদের ব্যাপারটা একই।"
          },
          {
            "en": "Al-Qurtubi gathers the grammarians. Az-Zajjaj said the sign in the two is one, because she bore him without a male. For Sibawayh the sentence is fuller underneath: We made her a sign for the worlds and made her son a sign for the worlds, with one half left unsaid. For al-Farra' the order is: We made her a sign for the worlds, and her son, like 9:62, Allah and His Messenger are more worthy that they should please Him, one pronoun for two names.",
            "bn": "কুরতুবী ব্যাকরণবিদদের মত একত্র করেন। যাজ্জাজ বলেন, দুজনের মধ্যে নিদর্শন একটিই, কারণ তিনি পুরুষ ছাড়াই তাঁকে জন্ম দিয়েছেন। সীবাওয়াইহির মতে বাক্যের ভেতরে আরও পূর্ণ একটি রূপ লুকিয়ে আছে: আমি তাঁকে বিশ্বজগতের জন্য নিদর্শন বানালাম, তাঁর পুত্রকেও বিশ্বজগতের জন্য নিদর্শন বানালাম। পরে এক অংশ বাদ দেওয়া হয়েছে। ফাররার মতে বিন্যাসটা এমন: আমি তাঁকে বিশ্বজগতের জন্য নিদর্শন বানালাম, আর তাঁর পুত্রকেও। যেমন ৯:৬২ আয়াতে আল্লাহ ও তাঁর রাসূল দুজনের নাম এসেছে, অথচ সর্বনাম একটি।"
          },
          {
            "en": "Al-Baghawi gives both reasons in a line: their affair is one sign, and the sign in them was one, that she brought him forth without a male. The article on 23:50 meets the same singular through other authorities. Here the verse also names her first, her and her son. The mother is no frame around her son's wonder; she stands inside the one sign.",
            "bn": "বাগাভী দুটি কারণ এক বাক্যে বলেন: দুজনের ব্যাপারটা মিলে এক নিদর্শন, আর তাঁদের মধ্যে নিদর্শন ছিল একটিই, তিনি পুরুষ ছাড়া তাঁকে জন্ম দিয়েছেন। ২৩:৫০ আয়াতের প্রবন্ধেও একই একবচনের আলোচনা আছে, ভিন্ন সূত্র ধরে। এখানে আয়াত আগে তাঁর নাম নেয়, তারপর পুত্রের: তাঁকে ও তাঁর পুত্রকে। মা এখানে পুত্রের বিস্ময়ের চারপাশের ফ্রেম নন, তিনি সেই এক নিদর্শনের ভেতরেই দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign Read Across Ages",
          "bn": "যুগে যুগে পড়া এক নিদর্শন"
        },
        "p": [
          {
            "en": "What does the sign show? Ibn Kathir: that Allah is able to do all things and creates whatever He wills, His command being only to say to a thing Be, and it is (36:82); he compares 19:21, and to make him a sign for people. Al-Qurtubi calls it a mark and a wonder for creation, a token of the prophethood of 'Isa (AS), and proof that Allah's power reaches whatever He wills. Ma'arif al-Qur'an adds that the same power created Adam (AS) without either parent.",
            "bn": "নিদর্শনটা কী দেখায়? ইবন কাসীরের উত্তর: আল্লাহ সবকিছুর উপর ক্ষমতাবান, যা চান তা-ই সৃষ্টি করেন। কোনো কিছু চাইলে তিনি শুধু বলেন হও, আর তা হয়ে যায় (৩৬:৮২)। তিনি তুলনা টানেন ১৯:২১ আয়াতের সঙ্গে: আর যাতে আমি তাঁকে মানুষের জন্য নিদর্শন বানাই। কুরতুবীর ভাষায় এ সৃষ্টির জন্য আলামত ও বিস্ময়, ঈসা (আঃ)-এর নবুওয়াতের নিশানা, আর এ কথার প্রমাণ যে আল্লাহ যা চান সেখানেই তাঁর ক্ষমতা পৌঁছায়। মাআরিফুল কুরআন যোগ করে, এই একই ক্ষমতা আদম (আঃ)-কে সৃষ্টি করেছে মা-বাবা দুজন ছাড়াই।"
          },
          {
            "en": "As-Sa'di fills the sign with its details: she carried him and gave birth to him with no one's touch; he spoke in the cradle, cleared her of what her accusers suspected and told who he was; and Allah worked wonders at his hands. Al-Qurtubi also lists, each under the words it is said, signs belonging to her: that she was the first woman accepted under a vow for the place of worship, that Allah fed her with provision from Himself through no servant's hand, and that she never took a breast.",
            "bn": "সা'দী নিদর্শনটির খুঁটিনাটি তুলে ধরেন। কারও স্পর্শ ছাড়াই তিনি তাঁকে গর্ভে ধারণ করেছেন ও জন্ম দিয়েছেন। শিশু দোলনায় কথা বলেছেন, অপবাদদাতারা মায়ের সম্পর্কে যে সন্দেহ করেছিল তা থেকে তাঁকে মুক্ত করেছেন, আর নিজের পরিচয় দিয়েছেন। তাঁর হাতে আল্লাহ বহু অলৌকিক ঘটনা ঘটিয়েছেন। কুরতুবী আবার 'বলা হয়' বলে মারইয়ামের নিজের কিছু নিদর্শনও গুনিয়ে দেন: মানতের মাধ্যমে ইবাদতখানার জন্য কবুল হওয়া তিনিই প্রথম নারী, আল্লাহ তাঁকে কোনো বান্দার হাত দিয়ে নয়, নিজের কাছ থেকে রিজিক দিতেন, আর তিনি কখনো স্তন্যপান করেননি।"
          },
          {
            "en": "For which worlds? Here the commentators differ, and both views stand. At-Tabari takes it as the worlds of their own time, who would take a lesson from the two of them, reflect on their affair and so know the greatness of Allah's authority. Ibn Kathir relays, through Ibn Abi Hatim, Ibn 'Abbas (RA) saying the worlds are jinn and humankind. The Muyassar extends the lesson to all creation until the Hour rises, and as-Sa'di says it is told generation after generation, and those who reflect take its lesson.",
            "bn": "কোন বিশ্বজগতের জন্য? এখানে তাফসীরকারদের মত ভিন্ন, আর দুটি মতই নিজের জায়গায় আছে। তাবারীর মতে এর অর্থ তাঁদের নিজেদের যুগের মানুষ, যারা মা ও পুত্র থেকে শিক্ষা নেবে, তাঁদের ব্যাপার নিয়ে ভাববে, আর এভাবে আল্লাহর রাজত্বের বিশালতা জানবে। ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: আলামীন মানে জিন ও মানুষ। মুয়াসসারের মতে এ শিক্ষা কিয়ামত পর্যন্ত সব সৃষ্টির জন্য। আর সা'দী বলেন, প্রজন্মের পর প্রজন্ম এ কাহিনি বলে চলে, আর যারা ভাবে, তারা এ থেকে শিক্ষা নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour Without a Quarrel",
          "bn": "বিবাদহীন সম্মান"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse praises a woman and names a sign; it argues with no one. The accusers as-Sa'di mentions belonged to her own time, and the verse describes only what the text describes. It licenses nothing against any Christian or Jewish person or community today: no contempt, no mockery, no harm. Where Muslims and Christians understand Maryam and her son differently, the difference can be stated calmly.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একজন নারীর প্রশংসা করে আর একটি নিদর্শনের কথা বলে, কারও সঙ্গে তর্ক করে না। সা'দী যে অপবাদদাতাদের কথা বলেছেন, তারা ছিল মারইয়ামের নিজের যুগের মানুষ। আয়াত শুধু ততটুকুই বলে, যতটুকু তার ভাষায় আছে। আজকের কোনো খ্রিস্টান বা ইহুদি ব্যক্তি কিংবা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না: না তাচ্ছিল্যের, না উপহাসের, না ক্ষতির। মারইয়াম ও তাঁর পুত্রকে মুসলমান ও খ্রিস্টানরা যেখানে ভিন্নভাবে বোঝেন, সেই পার্থক্যও বলা যায় শান্ত স্বরে।"
          },
          {
            "en": "None of the commentaries read for this verse attaches a hadith of the Prophet ﷺ to it or cites an occasion of revelation; the one early report is the gloss of Ibn 'Abbas (RA) on the worlds. The next verse, 21:92, gathers the whole roll into one sentence: this community of yours is one community, and I am your Lord, so worship Me. The reader passes from Maryam and her son straight into it.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীরই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, কোনো শানে নুযূলও উল্লেখ করেনি। একমাত্র প্রাচীন বর্ণনা হলো আলামীন শব্দ নিয়ে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা। পরের আয়াত ২১:৯২ পুরো তালিকাকে এক বাক্যে বেঁধে দেয়: তোমাদের এই উম্মত এক উম্মত, আর আমি তোমাদের রব, অতএব আমারই ইবাদত কর। মারইয়াম ও তাঁর পুত্রের কথা শেষ হতেই পাঠক সরাসরি পৌঁছে যায় সেই বাক্যে।"
          },
          {
            "en": "So the verse leaves a reader three things. She is known by what she guarded, and that much is open to anyone: honour kept when no one is watching. The Qur'an speaks of the most private matter with a reserve the commentators copied, and our own speech should copy it too. And the sign itself is about Allah: what He wills, He creates, with the ordinary means or without them. The guarding was hers; the wonder was His alone.",
            "bn": "তাহলে আয়াতটি পাঠকের হাতে তিনটি জিনিস রেখে যায়। তাঁকে চেনা যায় তিনি যা রক্ষা করেছিলেন তা দিয়ে, আর এটুকু যে কারও নাগালে: কেউ না দেখলেও নিজের সম্মান রক্ষা করা। সবচেয়ে গোপন বিষয়ে কুরআন যে সংযমে কথা বলে, তাফসীরকারেরা তা অনুসরণ করেছেন। আমাদের কথাতেও সেই সংযম থাকা চাই। আর নিদর্শনটি আসলে আল্লাহর কথা বলে: তিনি যা চান তা সৃষ্টি করেন, সাধারণ উপকরণ দিয়ে বা তা ছাড়াই। হেফাজত ছিল তাঁর, মারইয়ামের। বিস্ময় ছিল একমাত্র আল্লাহর।"
          }
        ]
      }
    ]
  },
  "21:96": {
    "sections": [
      {
        "h": {
          "en": "An Until That Looks Back",
          "bn": "পেছনে তাকানো এক ‘যতক্ষণ না’"
        },
        "p": [
          {
            "en": "Hatta idha futihat Ya'juj wa-Ma'juj wa-hum min kulli hadabin yansilun: until, when Gog and Magog are opened, and they swarm down from every rise of ground. Ten Arabic words, and the first of them cannot stand alone. Hatta, until, measures something already said, and the thing it measures sits in the verse before, 21:95: it is forbidden for a town We destroyed that they should return. This verse is the far end of that sentence, the point up to which the ban is said to hold.",
            "bn": "হাত্তা ইযা ফুতিহাত ইয়াজূজু ওয়া মাজূজু ওয়া হুম মিন কুল্লি হাদাবিন ইয়ানসিলূন: যতক্ষণ না ইয়াজূজ ও মাজূজকে খুলে দেওয়া হয়, আর তারা প্রতিটি উঁচু ভূমি থেকে ছুটে নামে। আরবিতে দশটি শব্দ, আর প্রথম শব্দটি একা দাঁড়াতে পারে না। হাত্তা মানে ‘যতক্ষণ না’, আর তা মাপে আগে বলা কোনো কথার সীমা। সেই কথা আছে আগের আয়াতে, ২১:৯৫-এ: যে জনপদকে আমি ধ্বংস করেছি, তাদের ফিরে আসা নিষিদ্ধ। এ আয়াত সেই বাক্যেরই শেষ প্রান্ত। নিষেধটা কতদূর পর্যন্ত বহাল, এখানে তা-ই বলা হচ্ছে।"
          },
          {
            "en": "How the two verses join depends on how 21:95 is read. Ibn Kathir, in the abridged English on 21:95, reports from Ibn Abbas that the ban is decreed: the people of every destroyed township will not return to this world before the Day of Resurrection, and he notes the same from Abu Ja'far al-Baqir, Qatada and others. Ma'arif al-Qur'an makes the link explicit. The phrase until Gog and Magog appear, it says, really means such people will never return, because that appearance will be a sign that the Day is near.",
            "bn": "দুই আয়াত কীভাবে জোড়া লাগে, তা নির্ভর করে ২১:৯৫ কীভাবে পড়া হয় তার ওপর। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ২১:৯৫-এ ইবন আব্বাস থেকে আনে যে নিষেধটা স্থির করা সিদ্ধান্ত: ধ্বংস হওয়া প্রতিটি জনপদের লোকেরা কিয়ামতের আগে আর দুনিয়ায় ফিরবে না। একই কথা তিনি আবু জা'ফর আল-বাকির, কাতাদা ও অন্যদের থেকেও উল্লেখ করেন। মাআরিফুল কুরআন যোগসূত্রটা খোলাখুলি বলে দেয়। তার ভাষায়, ‘যতক্ষণ না ইয়াজূজ ও মাজূজ বের হয়’ কথাটির আসল অর্থ, তারা কখনোই ফিরবে না। কারণ ইয়াজূজ-মাজূজের আবির্ভাব হবে কিয়ামত ঘনিয়ে আসার আলামত।"
          },
          {
            "en": "At-Tabari and al-Qurtubi, on 21:95, read the ban another way. At-Tabari prefers Ikrima's sense, that a town God destroyed by sealing its hearts will not return from disbelief to faith; al-Qurtubi relays the same from Ibn Abbas: they will not repent. Neither, in the text I fetched, spells out what the until then measures. The Muyassar runs this verse straight on into the next: when the barrier is opened and they spread out hastening, the Day draws near. Where that when finally lands is taken up in the 21:97 article.",
            "bn": "তাবারী ও কুরতুবী ২১:৯৫-এর নিষেধটা পড়েন অন্যভাবে। তাবারী ইকরিমার ব্যাখ্যাকে অগ্রাধিকার দেন: যে জনপদকে আল্লাহ তাদের অন্তরে মোহর মেরে ধ্বংস করেছেন, তারা কুফর ছেড়ে ঈমানে ফিরবে না। কুরতুবী ইবন আব্বাস থেকে একই কথা আনেন: তারা তওবা করবে না। তবে আমার সংগ্রহ করা পাঠে দুজনের কেউই বলেননি, এই ব্যাখ্যায় ‘যতক্ষণ না’ ঠিক কী মাপছে। মুয়াসসার এ আয়াতকে সোজা পরের আয়াতের সঙ্গে জুড়ে দেয়: প্রাচীর খুলে গেলে আর তারা দ্রুত ছড়িয়ে পড়লে কিয়ামত কাছে চলে আসে। এই ‘যখন’-এর জবাব কোথায়, তা ২১:৯৭-এর প্রবন্ধে আলোচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Opened, but What Was Shut",
          "bn": "খুলল, কিন্তু বন্ধ ছিল কী"
        },
        "p": [
          {
            "en": "The verb is futihat, were opened, and its grammatical subject is Gog and Magog themselves. Peoples are not opened, so something has been left unsaid. Al-Qurtubi names it: there is an ellipsis, meaning until the barrier of Gog and Magog is opened, like the words ask the town in 12:82, where the town's people are meant. At-Tabari paraphrases the same way, until it is opened away from Gog and Magog, and calls them two nations whose barrier, their radm, is opened.",
            "bn": "ক্রিয়াটি ফুতিহাত, খুলে দেওয়া হলো, আর ব্যাকরণে তার কর্তা ইয়াজূজ ও মাজূজ নিজেরাই। মানুষকে তো দরজার মতো খোলা যায় না, তাই একটা শব্দ এখানে উহ্য। কুরতুবী সেটার নাম বলে দেন: বাক্যে বিলোপ আছে, অর্থাৎ যখন ইয়াজূজ ও মাজূজের প্রাচীর খুলে দেওয়া হবে। যেমন ১২:৮২-এ বলা হয়েছে ‘জনপদকে জিজ্ঞেস করুন’, অথচ উদ্দেশ্য জনপদের লোকজন। তাবারীও একইভাবে ব্যাখ্যা করেন: যখন ইয়াজূজ ও মাজূজের সামনে থেকে খুলে দেওয়া হবে। তাঁর ভাষায় তারা দুটি জাতি, যাদের প্রাচীর, যাদের রাদম, খুলে দেওয়া হবে।"
          },
          {
            "en": "Al-Baghawi records a difference in the reading: Ibn Amir, Abu Ja'far and Ya'qub read futtihat, with the middle letter doubled, for intensity, while the rest read it single. Ma'arif al-Qur'an draws a point from the verb itself: to be let loose implies they stay restrained behind some barrier until the appointed time. As for who they are, as-Sa'di says two great tribes of the children of Adam. The building and levelling of their barrier belong to Surat al-Kahf and the articles on 18:94, 18:96 and 18:99.",
            "bn": "বাগাভী কিরাআতের একটি পার্থক্য উল্লেখ করেন। ইবন আমির, আবু জা'ফর ও ইয়াকূব পড়েছেন ফুত্তিহাত, মাঝের অক্ষরে তাশদীদ দিয়ে, আধিক্য বোঝাতে। বাকিরা পড়েছেন তাশদীদ ছাড়া। মাআরিফুল কুরআন খোদ ক্রিয়াটি থেকে একটা কথা বের করে। ছেড়ে দেওয়ার কথা বলা মানেই, নির্ধারিত সময় পর্যন্ত তারা কোনো প্রাচীরের আড়ালে আটকে থাকবে। তারা কারা, এর জবাবে সা'দী বলেন: আদম সন্তানদের দুটি বিশাল গোত্র। প্রাচীর বানানো আর তা ভেঙে সমান করার কাহিনি সূরা কাহফের বিষয়, আর ১৮:৯৪, ১৮:৯৬ ও ১৮:৯৯-এর প্রবন্ধে তা আলোচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "From Every Rise of Ground",
          "bn": "প্রতিটি টিলা ও উঁচু জমি থেকে"
        },
        "p": [
          {
            "en": "Min kulli hadabin: from every hadab. At-Tabari glosses it as every sharaf, nashaz and akama, every height, every swelling of the ground, every hillock, and says the people of interpretation said the like. He gives Ibn Abbas: from every height they come on. Qatada: from every hillock. Ibn Zayd: the hadab is the thing that rises above. Al-Qurtubi adds the root: hadab is ground that rises, taken from the hump of a back, and he quotes a line of Antara for its plural.",
            "bn": "মিন কুল্লি হাদাবিন: প্রতিটি হাদাব থেকে। তাবারী এর ব্যাখ্যা দেন শারাফ, নাশায আর আকামা দিয়ে, অর্থাৎ প্রতিটি উঁচু জায়গা, মাটির প্রতিটি ফোলা অংশ, প্রতিটি টিলা। তিনি বলেন, তাফসীরকারেরাও এমনই বলেছেন। ইবন আব্বাসের কথা তিনি আনেন: প্রতিটি উঁচু জায়গা থেকে তারা এগিয়ে আসবে। কাতাদা বলেন: প্রতিটি টিলা থেকে। ইবন যায়দ বলেন: হাদাব হলো যা উঁচু হয়ে থাকে। কুরতুবী শব্দের মূলটাও দেখান। হাদাব হলো মাটির উঁচু অংশ, এসেছে পিঠের কুঁজ বোঝানো শব্দ থেকে। এর বহুবচনের প্রমাণে তিনি আনতারার একটি পঙক্তি উদ্ধৃত করেন।"
          },
          {
            "en": "Al-Baghawi: a raised patch and a mound. Ibn Kathir: the raised part of the land, said by Ibn Abbas, Ikrima, Abu Salih, ath-Thawri and others. Ma'arif al-Qur'an allows a mountain or just a lump in the ground. Why every? Al-Qurtubi explains Ibn Abbas's gloss: because of their great number, they hasten in from every direction. The Muyassar has them setting out from the heights of the earth and spreading across its sides. Not one gate and one column, then: every hill becomes a doorway.",
            "bn": "বাগাভীর ভাষায়: উঁচু জমি আর ঢিবি। ইবন কাসীর বলেন: ভূমির উঁচু অংশ, এ কথা ইবন আব্বাস, ইকরিমা, আবু সালিহ, সাওরী ও অন্যদের। মাআরিফুল কুরআনের মতে তা পাহাড়ও হতে পারে, মাটির সামান্য ঢিবিও হতে পারে। কিন্তু ‘প্রতিটি’ কেন? ইবন আব্বাসের ব্যাখ্যা খুলে কুরতুবী বলেন, সংখ্যায় তারা এত বেশি যে সব দিক থেকেই দ্রুত ছুটে আসবে। মুয়াসসারের বর্ণনায় তারা পৃথিবীর উঁচু জায়গাগুলো থেকে বেরিয়ে তার চারপাশে ছড়িয়ে পড়বে। তাহলে এটা একটা দরজা দিয়ে বেরোনো এক সারি নয়। প্রতিটি টিলাই হয়ে উঠবে একেকটা দরজা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wolf's Quickened Gait",
          "bn": "নেকড়ের দ্রুত চলন"
        },
        "p": [
          {
            "en": "Yansilun names their movement. At-Tabari explains it: they come out on foot, hastening in their walk like the naslan of the wolf, and cites a line on a wolf at nightfall, chilled, breaking into that run. Az-Zajjaj, quoted by al-Qurtubi, defines naslan as the wolf's gait when it hurries. Al-Baghawi joins the verb to the place: they hasten in coming down from the mounds and hills, like the quick going of the wolf.",
            "bn": "ইয়ানসিলূন শব্দে বলা হয়েছে তাদের চলার ধরন। তাবারী ব্যাখ্যা করেন: তারা পায়ে হেঁটে বেরোবে, দ্রুত পা ফেলে, যেমন নেকড়ের ‘নাসালান’। প্রমাণে তিনি একটি পঙক্তি আনেন: সন্ধ্যার ঠান্ডায় এক নেকড়ে হঠাৎ সেই দৌড় শুরু করেছে। কুরতুবী যাজ্জাজের সংজ্ঞা উদ্ধৃত করেন: নাসালান হলো নেকড়ে যখন তাড়াহুড়া করে, তখনকার চলন। বাগাভী ক্রিয়াটিকে জায়গার সঙ্গে মিলিয়ে দেন। টিলা আর ঢিবি থেকে তারা দ্রুত নেমে আসবে, ঠিক নেকড়ের ক্ষিপ্র চলার মতো।"
          },
          {
            "en": "Al-Qurtubi records two senses: some said yansilun means they come out, citing Imru' al-Qays; others said they hasten, citing an-Nabigha's line on the wolf. Ibn Kathir gives the speed a direction: they hasten in their walking toward corruption. As-Sa'di reads the word as showing their dazzling number and their speed through the land, either by their own bodies or by means God creates for them, means that bring the distant near and make the hard easy.",
            "bn": "কুরতুবী দুটি অর্থ উল্লেখ করেন। কেউ বলেছেন ইয়ানসিলূন মানে তারা বেরিয়ে আসবে, প্রমাণ ইমরুল কায়সের কবিতা। আবার কেউ বলেছেন তারা দ্রুত ছুটবে, প্রমাণ নেকড়ে নিয়ে নাবিগার পঙক্তি। ইবন কাসীর এই গতির একটা গন্তব্যও বলে দেন: তারা দ্রুত পা চালাবে ফাসাদের দিকে। সা'দী শব্দটিতে দেখেন তাদের চোখধাঁধানো সংখ্যা আর পৃথিবীজুড়ে তাদের গতি। সেই গতি হয় তাদের নিজেদের শরীরের, নয়তো আল্লাহর সৃষ্টি করা এমন উপায়ের, যা দূরকে কাছে আনে আর কঠিনকে সহজ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Swarming Is This",
          "bn": "ছুটে আসছে কারা"
        },
        "p": [
          {
            "en": "Who are the they of wa-hum? At-Tabari reports that the people of interpretation differed. Mujahid said it is mankind gathered on the Day of Resurrection from every place they came from, so that every such place is a hadab, and the scene is the gathering to where people will stand. Al-Qurtubi records the same view: all creation, hastening from every side to the place of standing. Al-Baghawi gives it as well: some said all creation is meant, coming out of their graves.",
            "bn": "ওয়া হুম, ‘আর তারা’: এই ‘তারা’ কারা? তাবারী জানান, তাফসীরকারদের মধ্যে মতভেদ আছে। মুজাহিদ বলেছেন, এরা কিয়ামতের দিন একত্র করা সমস্ত মানুষ, যে যেখান থেকে এসেছে সেখান থেকে। সেই প্রতিটি জায়গাই তখন হাদাব, আর দৃশ্যটা মানুষকে দাঁড়ানোর ময়দানে জড়ো করার। কুরতুবীও এই মত উল্লেখ করেন: সমস্ত সৃষ্টি, সব দিক থেকে দ্রুত ছুটে যাচ্ছে হাশরের ময়দানের দিকে। বাগাভীও তা আনেন। কেউ কেউ বলেছেন, এখানে উদ্দেশ্য গোটা সৃষ্টি, যারা নিজেদের কবর থেকে বেরিয়ে আসছে।"
          },
          {
            "en": "A variant reading stands behind that view. Al-Qurtubi notes one outside the accepted readings, min kulli jadathin, from every grave, which al-Mahdawi reports from Ibn Mas'ud, and ath-Tha'labi from Mujahid and Abu as-Sahba'; al-Baghawi gives it as Mujahid's reading. Both point to 36:51: and the Horn is blown, and at once from the graves to their Lord they hasten. The verb there is yansilun as well.",
            "bn": "এই মতের পেছনে একটি ভিন্ন পাঠও আছে। কুরতুবী জানান, প্রচলিত কিরাআতের বাইরের এক পাঠে আছে মিন কুল্লি জাদাসিন, প্রতিটি কবর থেকে। মাহদাভী এটি বর্ণনা করেছেন ইবন মাসঊদ থেকে, আর সা'লাবী মুজাহিদ ও আবুস সাহবা থেকে। বাগাভী এটিকে মুজাহিদের পাঠ বলে উল্লেখ করেন। দুজনেই ইঙ্গিত করেন ৩৬:৫১-এর দিকে: শিঙায় ফুঁ দেওয়া হবে, আর তখনই তারা কবর থেকে নিজেদের রবের দিকে ছুটে চলবে। সেখানেও ক্রিয়াটি ইয়ানসিলূন।"
          },
          {
            "en": "The other view takes the pronoun as Gog and Magog. Al-Qurtubi calls it the more evident one, and the view of Ibn Mas'ud and Ibn Abbas. At-Tabari judges it correct, on the strength of a report he narrates from Abu Sa'id al-Khudri (RA) that the Prophet ﷺ said: Gog and Magog will be opened and come out upon people, as Allah said, from every hadab they swarm, and they will cover the earth. The texts I fetched give it no grading.",
            "bn": "অন্য মতে সর্বনামটি ইয়াজূজ ও মাজূজকেই বোঝায়। কুরতুবী এটিকে বেশি স্পষ্ট মত বলেছেন, আর জানিয়েছেন এটি ইবন মাসঊদ ও ইবন আব্বাসের মত। তাবারী এটিকেই সঠিক বলে রায় দেন। ভিত্তি হিসেবে তিনি আবু সাঈদ খুদরী (রাঃ) থেকে নিজের সনদে একটি বর্ণনা আনেন। নবী ﷺ বলেছেন: ইয়াজূজ ও মাজূজকে খুলে দেওয়া হবে, তারা মানুষের ওপর বেরিয়ে আসবে, যেমন আল্লাহ বলেছেন, প্রতিটি উঁচু ভূমি থেকে তারা ছুটে নামবে, আর তারা পৃথিবী ছেয়ে ফেলবে। আমার সংগ্রহ করা পাঠে এর কোনো মান উল্লেখ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Told as Though Watched",
          "bn": "চোখের সামনে ঘটছে যেন"
        },
        "p": [
          {
            "en": "Ibn Kathir dwells on how the verse is told. This, he says, is their description at the moment they come out, as if whoever hears it were watching, and he joins it to 35:14: none can inform you like the All-Aware. It is news, he says, from Him who knows what has been and what will be, and the unseen of the heavens and the earth. The verse does not only say that they will come. It shows them coming.",
            "bn": "আয়াতটি কীভাবে বলা হয়েছে, ইবন কাসীর তা নিয়ে থামেন। তাঁর ভাষায়, বেরিয়ে আসার মুহূর্তে তারা কেমন হবে, এটা তারই বর্ণনা, যেন শ্রোতা নিজের চোখে দেখছে। এর সঙ্গে তিনি জুড়ে দেন ৩৫:১৪: সর্বজ্ঞের মতো কেউ আপনাকে জানাতে পারে না। তিনি বলেন, এ খবর আসছে তাঁর কাছ থেকে, যিনি জানেন যা ঘটেছে আর যা ঘটবে, যিনি আসমান ও জমিনের গায়েব জানেন। আয়াত শুধু বলে না যে তারা আসবে। তাদের আসাটা চোখের সামনে দেখিয়ে দেয়।"
          },
          {
            "en": "At-Tabari and Ibn Kathir both keep one small scene from Ibn Abbas: he saw boys at play leaping over one another and said, this is how Gog and Magog will come out. Ibn Zayd, in at-Tabari, places the verse in time: this is the beginning of the Day of Resurrection. At-Tabari also gathers reports of Companions and Successors on their numbers and on lakes drunk dry, some from Ka'b; the verse counts nothing, so this article leaves them aside.",
            "bn": "তাবারী ও ইবন কাসীর দুজনেই ইবন আব্বাসের একটি ছোট দৃশ্য সংরক্ষণ করেছেন। তিনি দেখলেন কিছু বালক খেলছে, একজন আরেকজনের ওপর দিয়ে লাফিয়ে পড়ছে। তিনি বললেন, ইয়াজূজ ও মাজূজ এভাবেই বেরিয়ে আসবে। তাবারীর বর্ণনায় ইবন যায়দ আয়াতটিকে সময়ের মধ্যে বসিয়ে দেন: এ হলো কিয়ামতের সূচনা। তাবারী সাহাবী ও তাবেয়ীদের আরও বর্ণনা জড়ো করেছেন, তাদের সংখ্যা নিয়ে, শুকিয়ে ফেলা হ্রদ নিয়ে, যার কিছু কা'ব থেকে। আয়াত নিজে কিছুই গোনে না, তাই এ প্রবন্ধ সেসব পাশে রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hadith That Quotes the Verse",
          "bn": "যে হাদীসে আয়াতটি উদ্ধৃত"
        },
        "p": [
          {
            "en": "One sound narration places the verse inside a sequence. Muslim records it in his Sahih (2937), from an-Nawwas ibn Sam'an (RA): a long hadith on the Dajjal and his end at the hands of Isa son of Maryam (AS). At-Tabari and Ibn Kathir both bring it under this verse. In Muslim's wording, after the Dajjal is killed: Allah will reveal to Isa, I have brought out servants of Mine against whom no one has the hands to fight, so take My servants to safety at the Tur.",
            "bn": "একটি সহীহ বর্ণনা আয়াতটিকে ঘটনার এক ধারাবাহিকতার ভেতরে বসিয়ে দেয়। মুসলিম তাঁর সহীহ গ্রন্থে (২৯৩৭) নাওয়াস ইবন সামআন (রাঃ) থেকে এটি বর্ণনা করেছেন। দীর্ঘ হাদীসটি দাজ্জাল আর ঈসা ইবন মারইয়াম (আঃ)-এর হাতে তার পরিণতি নিয়ে। তাবারী ও ইবন কাসীর দুজনেই এটি এ আয়াতের আলোচনায় এনেছেন। মুসলিমের ভাষ্যে দাজ্জাল নিহত হওয়ার পরের অংশ এমন: আল্লাহ ঈসার কাছে ওহি পাঠাবেন, আমি আমার এমন কিছু বান্দাকে বের করেছি, যাদের সঙ্গে লড়াই করার সাধ্য কারও নেই। তাই আমার বান্দাদের নিরাপদে তূর পাহাড়ে নিয়ে যাও।"
          },
          {
            "en": "And Allah will send Gog and Magog, and they from every hadab will swarm. The first of them will pass by the lake of Tiberias and drink what is in it, and the last of them will pass and say: there was once water in this. And the Prophet of Allah Isa and his companions will be besieged, until the head of an ox is better to one of them than a hundred dinars to one of you today.",
            "bn": "আর আল্লাহ ইয়াজূজ ও মাজূজকে পাঠাবেন, আর তারা প্রতিটি উঁচু ভূমি থেকে ছুটে নামবে। তাদের প্রথম দল তাবারিয়া হ্রদের পাশ দিয়ে যাবে আর তার সব পানি পান করে ফেলবে। শেষ দল যখন সেখান দিয়ে যাবে, তারা বলবে: এখানে একসময় পানি ছিল। আল্লাহর নবী ঈসা (আঃ) ও তাঁর সঙ্গীরা অবরুদ্ধ হয়ে পড়বেন। অবস্থা এমন হবে যে তাঁদের একজনের কাছে একটা গরুর মাথা তোমাদের কারও কাছে আজকের একশো দিনারের চেয়েও দামি মনে হবে।"
          },
          {
            "en": "Then the Prophet of Allah Isa and his companions will turn to Allah in earnest, and Allah will send upon them the naghaf, worms in their necks, and by morning they will lie dead like the death of a single soul. Muslim's inclusion in his Sahih is the grading. Note what the Prophet Isa (AS) is told to do: not to march out against them but to shelter the believers. What ends the siege is not a battle. It is their turning to Allah.",
            "bn": "তখন আল্লাহর নবী ঈসা (আঃ) ও তাঁর সঙ্গীরা মন-প্রাণ দিয়ে আল্লাহর দিকে ফিরবেন। আল্লাহ তাদের ঘাড়ে নাগাফ, এক ধরনের পোকা, পাঠাবেন। সকাল হতেই তারা সবাই মরে পড়ে থাকবে, যেন একটি প্রাণের মৃত্যু। মুসলিম তাঁর সহীহ গ্রন্থে এটি এনেছেন, এটাই হাদীসটির মান। খেয়াল করার বিষয়, নবী ঈসা (আঃ)-কে কী করতে বলা হলো। তাদের বিরুদ্ধে অভিযানে নামতে নয়, মুমিনদের আশ্রয়ে নিয়ে যেতে। অবরোধের অবসান কোনো যুদ্ধে হয়নি। হয়েছে আল্লাহর দিকে তাঁদের ফিরে যাওয়ায়।"
          },
          {
            "en": "Another sound report bears on the verse, and Ibn Kathir cites it here. Al-Bukhari records in his Sahih (1593), from Abu Sa'id al-Khudri (RA), that the Prophet ﷺ said: the House will surely be visited for Hajj and for Umrah after Gog and Magog come out. Al-Bukhari also gives Shu'ba's wording, that the Hour will not come until the House is no longer visited for Hajj, and notes that the first wording is carried by more narrators.",
            "bn": "আয়াতের সঙ্গে সম্পর্কিত আরেকটি সহীহ বর্ণনা ইবন কাসীর এখানে উল্লেখ করেন। বুখারী তাঁর সহীহ গ্রন্থে (১৫৯৩) আবু সাঈদ খুদরী (রাঃ) থেকে বর্ণনা করেছেন, নবী ﷺ বলেছেন: ইয়াজূজ ও মাজূজ বের হওয়ার পরও অবশ্যই বাইতুল্লাহর হজ ও উমরা করা হবে। বুখারী শু'বার ভাষ্যও এনেছেন: বাইতুল্লাহর হজ বন্ধ না হওয়া পর্যন্ত কিয়ামত হবে না। সঙ্গে তিনি জানিয়েছেন, প্রথম ভাষ্যটির বর্ণনাকারী বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign, Not a Suspect",
          "bn": "আলামত, অভিযুক্ত নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: a barrier opened by Allah's decree at a time He has set, and multitudes pouring out who are named only as Gog and Magog. It licenses nothing against any living person or community. It names no present nation, and no reader is entitled to supply one. The hadith models one response only: shelter for the believers, and turning to Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, ঠিক তা-ই বর্ণনা করে। আল্লাহর নির্ধারিত সময়ে তাঁর হুকুমে একটি প্রাচীর খুলে যাবে, আর বেরিয়ে আসবে বিপুল জনস্রোত, যাদের নাম শুধু ইয়াজূজ ও মাজূজ। আজকের কোনো ব্যক্তি বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আয়াত বর্তমান কোনো জাতির নাম নেয় না, আর কোনো পাঠকেরও অধিকার নেই নিজে থেকে নাম বসানোর। হাদীস একটিই প্রতিক্রিয়া দেখায়: মুমিনদের আশ্রয় দেওয়া, আর আল্লাহর দিকে ফেরা।"
          },
          {
            "en": "As-Sa'di draws a further consequence. Their swarming shows, he says, that they will overpower people and rise over them in this world, and that no one will have the hand to fight them. That matches the hadith's words: no one has the hands. So the verse is no call to arms against anyone. It tells believers that some trials are lifted by Allah alone, and that their own part is faith, refuge and prayer.",
            "bn": "সা'দী এখান থেকে আরেকটি সিদ্ধান্ত টানেন। তাঁর মতে, তাদের এই ছুটে আসা দেখায় যে দুনিয়াতে তারা মানুষকে পরাভূত করবে, তাদের ওপর প্রবল হবে, আর তাদের সঙ্গে লড়াই করার সাধ্য কারও থাকবে না। হাদীসের ভাষাও এটাই: লড়াই করার সাধ্য কারও নেই। তাই এ আয়াত কারও বিরুদ্ধে অস্ত্র তোলার ডাক নয়। আয়াত মুমিনদের জানায়, কিছু পরীক্ষা কেবল আল্লাহই সরিয়ে দেন। তাদের নিজেদের কাজ ঈমান, আশ্রয় আর দোয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Slopes Fill",
          "bn": "ঢালগুলো ভরে ওঠার আগে"
        },
        "p": [
          {
            "en": "As-Sa'di opens his comment with the verse's purpose: this is a warning from Allah to people against persisting in disbelief and sins, and a notice that the opening of Gog and Magog has drawn near. The verse is not set before us to feed curiosity about the end. It stands beside 21:94, where no believer's righteous effort goes unrecorded, and 21:95, where a destroyed town does not return. The until in between marks how long anyone has to act.",
            "bn": "সা'দী তাঁর আলোচনা শুরু করেন আয়াতের উদ্দেশ্য দিয়ে। এ হলো মানুষের প্রতি আল্লাহর সতর্কবাণী, যেন তারা কুফর আর গুনাহে অটল না থাকে, আর এ খবরও যে ইয়াজূজ-মাজূজের মুক্তি কাছে চলে এসেছে। শেষ জমানা নিয়ে কৌতূহল মেটাতে আয়াতটি আমাদের সামনে রাখা হয়নি। এর একপাশে ২১:৯৪, যেখানে মুমিনের কোনো নেক চেষ্টা অস্বীকার করা হয় না। অন্যপাশে ২১:৯৫, যেখানে ধ্বংস হওয়া জনপদ আর ফেরে না। মাঝখানের ‘যতক্ষণ না’ বলে দেয়, কাজ করার সময় কতটুকু।"
          },
          {
            "en": "That is the verse's quiet demand. A barrier can look permanent and still open on the day its Lord decides. The time we are given before such days, as peoples and as single persons, is the time in which the door of return to Allah stands open. Hearing of the swarm, the believer does not go looking for someone to blame. He looks at his own deeds, and turns.",
            "bn": "আয়াতের নীরব দাবি এটাই। একটা প্রাচীরকে চিরস্থায়ী মনে হতে পারে, তবু যেদিন তার রব চাইবেন, সেদিন তা খুলে যাবে। এমন দিনের আগে জাতি হিসেবে আর আলাদা মানুষ হিসেবে আমাদের যে সময় দেওয়া হয়েছে, সেই সময়েই আল্লাহর দিকে ফেরার দরজা খোলা। ইয়াজূজ-মাজূজের কথা শুনে মুমিন দোষ চাপানোর লোক খোঁজে না। সে নিজের আমলের দিকে তাকায়, আর আল্লাহর দিকে ফেরে।"
          }
        ]
      }
    ]
  },
  "21:97": {
    "sections": [
      {
        "h": {
          "en": "When the Promise Comes Close",
          "bn": "সত্য ওয়াদা যখন কাছে"
        },
        "p": [
          {
            "en": "The verse opens on a single line of dread: and the true promise has drawn near. Ibn Kathir and at-Tabari agree on what that promise is, the Day of Resurrection, the day God promised His servants that He would raise them from their graves for reckoning and requital. At-Tabari lingers on one word in it, haqq, true. This is no threat that might quietly be waived. As-Sa'di puts it plainly, that God promised its coming, and His promise is truth and honesty itself. The whole scene that follows hangs on that one certainty.",
            "bn": "আয়াতটি শুরু হয় এক লাইনের আতঙ্ক দিয়ে: আর সত্য ওয়াদার সময় ঘনিয়ে এসেছে। ইবন কাসীর ও তাবারী একমত, সেই ওয়াদা হলো কিয়ামতের দিন, যেদিন হিসাব ও প্রতিদানের জন্য কবর থেকে তুলবেন বলে আল্লাহ তাঁর বান্দাদের ওয়াদা দিয়েছেন। তাবারী এর একটি শব্দে থামেন: হক, সত্য। এটা এমন হুমকি নয় যা চুপচাপ মাফ হয়ে যেতে পারে। সাদী সোজা কথায় বলেন, আল্লাহ এর আসার ওয়াদা দিয়েছেন, আর তাঁর ওয়াদা মানেই সত্য, মানেই সততা। পরের গোটা দৃশ্য এই একটি নিশ্চয়তার ওপর দাঁড়িয়ে।"
          },
          {
            "en": "What the verse does next is show us that day arriving through the eyes of the very people who spent their lives insisting it would never come. It does not describe the believers here; that comes later, from 21:101 onward. It fixes the camera on the deniers at the instant the thing they mocked becomes undeniable. Before a single punishment is named, the Qur'an lets us watch their faces. The horror is in the looking, and in the words that break out of them once looking is all that is left to them.",
            "bn": "এরপর আয়াতটি সেই দিনের আসা দেখায় ঠিক তাদের চোখ দিয়ে, যারা সারা জীবন গোঁ ধরে বলেছিল এ দিন কখনো আসবে না। এখানে মুমিনদের কথা বলা হয়নি, সেটা আসে পরে, ২১:১০১ থেকে। আয়াতটি ক্যামেরা স্থির করে অস্বীকারকারীদের উপর, ঠিক সেই মুহূর্তে যখন তাদের ঠাট্টার জিনিসটা আর অস্বীকার করা যায় না। একটিও শাস্তির নাম নেওয়ার আগে কুরআন আমাদের তাদের মুখের দিকে তাকাতে দেয়। ভয়টা লুকিয়ে আছে তাকিয়ে থাকায়, আর সেই কথাগুলোতে যা তাদের মুখ ফুঁড়ে বেরিয়ে আসে যখন তাকিয়ে থাকা ছাড়া আর কিছুই বাকি থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word That Joins",
          "bn": "যে ওয়াও জোড়া লাগায়"
        },
        "p": [
          {
            "en": "There is an old grammarians' puzzle in the opening word. The verse before it closed with Gog and Magog pouring down from every height, and this one begins with a connecting waw: and the true promise has drawn near. Al-Farra and al-Kisa'i, cited by at-Tabari, al-Baghawi and al-Qurtubi, read that waw as extra, so the sense runs straight through: until, when Gog and Magog are released, the true promise draws near. On that reading the drawing-near is itself the answer to the when.",
            "bn": "প্রথম শব্দটাতেই ব্যাকরণবিদদের একটা পুরোনো ধাঁধা আছে। আগের আয়াত শেষ হয় ইয়াজূজ-মাজূজের প্রতিটি উঁচু জায়গা থেকে ছুটে নামা দিয়ে, আর এটি শুরু হয় জোড়া লাগানো এক ওয়াও দিয়ে, আর সত্য ওয়াদার সময় ঘনিয়ে এসেছে। ফাররা ও কিসাঈ, যাদের কথা তাবারী, বাগাভী ও কুরতুবী তুলে ধরেন, এই ওয়াওকে বাড়তি বলে পড়েন। ফলে অর্থ সোজা বয়ে যায়, যখন ইয়াজূজ-মাজূজকে ছেড়ে দেওয়া হবে, তখন সত্য ওয়াদার সময় ঘনিয়ে আসবে। এই পড়ায় ঘনিয়ে আসাটাই সেই যখনের জবাব।"
          },
          {
            "en": "Others would not delete the waw at all. At-Tabari reports the Basran grammarians, and az-Zajjaj, holding that the answer to the when is simply left unspoken; the sentence rushes on to their cry, they said, woe to us, and the connecting word keeps its place. Al-Qurtubi records a further option from al-Kisa'i, that the answer is the staring itself. The commentators do not force a decision here. The disagreement is small, but it shows how tightly this verse is stitched to the sign that came right before it.",
            "bn": "আবার কেউ কেউ ওয়াওটাকে মোটেও বাদ দিতে চান না। তাবারী বসরার ব্যাকরণবিদ ও যাজ্জাজের মত তুলে ধরেন যে সেই যখনের জবাব কেবল অনুক্ত রেখে দেওয়া হয়েছে। বাক্যটি সরাসরি ছুটে যায় তাদের আর্তনাদের দিকে, তারা বলল, হায় আমাদের দুর্ভোগ, আর জোড়া লাগানো শব্দটি নিজের জায়গায় থেকে যায়। কুরতুবী কিসাঈ থেকে আরেকটি সম্ভাবনার কথা লেখেন, জবাবটা হলো সেই স্থির দৃষ্টিই। তাফসীরকারেরা এখানে কোনো একটি রায় চাপিয়ে দেন না। মতভেদটা ছোট, তবু এতে বোঝা যায় আয়াতটি ঠিক আগের আলামতের সঙ্গে কত শক্ত করে সেলাই করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes That Will Not Blink",
          "bn": "যে চোখ পলক ফেলে না"
        },
        "p": [
          {
            "en": "Then suddenly the eyes of those who disbelieved are staring. Get the grammar right, because it carries the whole image: the eyes are the subject, and shakhisa is what they do. To be shakhis is to be fixed wide open, the gaze frozen, unable to fall shut. Al-Qurtubi and al-Baghawi both gloss it through al-Kalbi: the eyes of the disbelievers stare and can barely blink from the terror of that day and its horror. The Muyassar says the same in plain words, open, not quite able to close.",
            "bn": "তারপর হঠাৎ যারা কুফরি করেছিল, তাদের চোখ স্থির হয়ে যায়। ব্যাকরণটা ঠিকমতো ধরুন, কারণ পুরো ছবিটা এর ওপরই দাঁড়িয়ে। চোখই এখানে কর্তা, আর শাখিসা হলো চোখের কাজ। শাখিস মানে বড় বড় করে খোলা অবস্থায় আটকে থাকা, দৃষ্টি জমে যাওয়া, পলক পড়তে না পারা। কুরতুবী ও বাগাভী দুজনেই কালবীর সূত্রে ব্যাখ্যা দেন: সেই দিনের আতঙ্ক আর ভয়াবহতায় কাফিরদের চোখ তাকিয়েই থাকে, পলক প্রায় ফেলতেই পারে না। মুয়াসসার সাদামাটা ভাষায় একই কথা বলে: খোলা, বন্ধ করার সাধ্য যেন নেই।"
          },
          {
            "en": "One nicety occupies the commentators here: the little pronoun hiya, she, standing before the eyes are even named. At-Tabari, al-Baghawi and al-Qurtubi lay out the readings. It may stand in for the eyes, which are then spelled out afterward to explain it, so the line means: and behold, the eyes, the eyes of the disbelievers, staring. Or hiya may be a mere prop, a grammatical support, as in and behold, it is not the eyes that go blind, at 22:46. Either way the eyes end up the subject that stares.",
            "bn": "একটা সূক্ষ্ম বিষয় নিয়ে তাফসীরকারেরা এখানে ভাবেন: ছোট্ট সর্বনাম হিয়া, সে, যা চোখের নাম আসার আগেই বসে আছে। তাবারী, বাগাভী ও কুরতুবী এর ব্যাখ্যাগুলো তুলে ধরেন। হতে পারে এটা চোখের জায়গায় বসেছে, আর পরে চোখের কথা স্পষ্ট করে বলা হয়েছে সেটা বোঝাতে। তখন লাইনটার মানে দাঁড়ায়: আর দেখো, সেই চোখ, কাফিরদের চোখ, স্থির হয়ে আছে। কিংবা হিয়া নিছক একটা ঠেকনা, ব্যাকরণের অবলম্বন, যেমন ২২:৪৬ আয়াতে: আর দেখো, চোখ তো অন্ধ হয় না। যেভাবেই পড়ুন, শেষে চোখই কর্তা, চোখই তাকিয়ে থাকে।"
          },
          {
            "en": "Why the fixed stare? The commentators tie it to what the eyes are seeing. Ibn Kathir says it is from the sheer scale of what they now witness, the enormous matters breaking over them. As-Sa'di gathers the causes: the violence of the panic, the appalling upheavals, and their sudden sight of the crimes and sins they had refused all along to count. The body tells the truth before the mouth does. The eye that would not look at the promise for a whole lifetime now cannot look away from it.",
            "bn": "স্থির এই দৃষ্টি কেন? তাফসীরকারেরা একে বেঁধে দেন চোখ যা দেখছে তার সঙ্গে। ইবন কাসীর বলেন, এটা তারা এখন যা দেখছে তার বিশালতার কারণে, বিরাট সব ব্যাপার যা তাদের উপর ভেঙে পড়ছে। সাদী কারণগুলো একসঙ্গে আনেন, আতঙ্কের প্রচণ্ডতা, ভয়ংকর সব ওলটপালট, আর নিজেদের সেই অপরাধ ও গুনাহ হঠাৎ চোখের সামনে দেখা, যা তারা এতদিন গুনতে চায়নি। মুখ যা বলার আগেই শরীর সত্যটা বলে দেয়। যে চোখ সারা জীবন ওয়াদার দিকে তাকাতে চায়নি, সে চোখ এখন তা থেকে চোখ সরাতে পারছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Signs That Ran Ahead",
          "bn": "আগে ছুটে আসা আলামত"
        },
        "p": [
          {
            "en": "Is there a sound hadith fixed to this scene? The tafsirs I read do not attach any to the confession itself; the narrations they gather sit on the verse before, about the release of Gog and Magog. The nearest firm report is in Sahih Muslim, from Hudhayfah ibn Usayd (RA), who heard the Prophet ﷺ say the Hour will not come until you see ten signs, and he named the smoke, the Dajjal, the beast, the sun rising from the west, the descent of Jesus son of Mary, Gog and Magog, three landslides, and a fire that drives people to their gathering place.",
            "bn": "এ দৃশ্যের সঙ্গে বাঁধা কোনো সহীহ হাদিস কি আছে? আমি যে তাফসীরগুলো পড়েছি, সেগুলো এই স্বীকারোক্তির সঙ্গে কোনো হাদিস জোড়েনি। তারা যে বর্ণনাগুলো একত্র করে, সেগুলো বসে আছে আগের আয়াতের উপর, ইয়াজূজ-মাজূজকে ছেড়ে দেওয়া নিয়ে। সবচেয়ে কাছের দৃঢ় বর্ণনাটি সহীহ মুসলিমে, হুযাইফা ইবন উসাইদ (রাঃ) থেকে, যিনি নবী ﷺ-কে বলতে শুনেছেন, কিয়ামত আসবে না যতক্ষণ না তোমরা দশটি আলামত দেখো। তিনি নাম নেন ধোঁয়া, দাজ্জাল, দাব্বাতুল আরদ, পশ্চিম দিক থেকে সূর্য ওঠা, মারইয়ামের পুত্র ঈসার নেমে আসা, ইয়াজূজ-মাজূজ, তিনটি ভূমিধস, আর এক আগুন যা মানুষকে তাদের মহাসমাবেশের দিকে হাঁকিয়ে নেবে।"
          },
          {
            "en": "That report belongs to the run-up, not to the reckoning: Gog and Magog are one sign among the ten, and the fire herding people to the plain of gathering is the seam where this verse takes over. So the honest statement is this: the true promise of 21:97 arrives with no separate sound narration decorating it, and it needs none. The verse is its own witness. What the hadith adds is only the sense that the signs were always running ahead of the deniers, unheeded, while there was still time to heed them.",
            "bn": "ওই বর্ণনা কিয়ামতের আগের পর্বের, হিসাবের নয়। ইয়াজূজ-মাজূজ দশ আলামতের একটি মাত্র। আর যে আগুন মানুষকে মহাসমাবেশের ময়দানের দিকে তাড়িয়ে নেবে, সেখানে এসেই এই আয়াতের দৃশ্য শুরু হয়। তাই সৎ কথা এটাই: ২১:৯৭-এর সত্য ওয়াদার সঙ্গে আলাদা কোনো সহীহ বর্ণনা জুড়ে নেই, আর তার দরকারও নেই। আয়াত নিজেই নিজের সাক্ষী। হাদিস শুধু এটুকু যোগ করে যে আলামতগুলো সবসময় অস্বীকারকারীদের আগে আগে ছুটছিল, কেউ কান দেয়নি, অথচ তখনো কান দেওয়ার সময় ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "We Were Simply Heedless",
          "bn": "আমরা তো উদাসীন ছিলাম"
        },
        "p": [
          {
            "en": "Now the cry itself, and its first half. Woe to us, they say, we had been heedless of this. At-Tabari fills in the unspoken words: before this moment, back in the world, we were oblivious to this that we now see and touch, this vast affliction come down upon us. Ibn Kathir marks the same, that the heedlessness was in the dunya, the life they had treated as the only real one. The complaint, on its face, sounds almost like an excuse: we simply did not notice, it slipped past us.",
            "bn": "এবার সেই আর্তনাদ, আর তার প্রথম অংশ। তারা বলে, হায় আমাদের দুর্ভোগ, আমরা তো এ ব্যাপারে উদাসীন ছিলাম। তাবারী না-বলা কথাগুলো পূরণ করে দেন: এই মুহূর্তের আগে, দুনিয়ায় থাকতে, আমরা এ ব্যাপারে বেখবর ছিলাম, যা আজ চোখে দেখছি, হাতে ছুঁয়ে দেখছি, আমাদের ওপর নেমে আসা এই বিরাট বিপদ। ইবন কাসীরও একই কথা বলেন: উদাসীনতাটা ছিল দুনিয়ায়, যে জীবনকে তারা একমাত্র আসল জীবন ভেবেছিল। ওপর থেকে শুনলে অভিযোগটা প্রায় অজুহাতের মতো: আমরা তো খেয়ালই করিনি, কখন যে পাশ কাটিয়ে চলে গেল।"
          },
          {
            "en": "As-Sa'di refuses to let that excuse stand as innocent. Their heedlessness, he says, was no blank space; they were drowned in it, sunk in the play and pleasure of the world, taking their fill of it until certainty reached them and they arrived at the Resurrection. If a person could die of regret and grief over what he let slip, he writes, these people would have died of it. Heedlessness, in his reading, was not the absence of knowledge but the burial of it under appetite. They chose not to look.",
            "bn": "সাদী সেই অজুহাতকে নিরপরাধ বলে দাঁড়াতে দেন না। তাদের উদাসীনতা, তিনি বলেন, কোনো ফাঁকা জায়গা ছিল না। তারা তাতে ডুবে ছিল, দুনিয়ার খেলা আর ভোগে গলা পর্যন্ত ডোবা, পেট ভরে ভোগ করে নিয়েছিল, যতক্ষণ না নিশ্চিত সত্য তাদের কাছে এসে পৌঁছাল আর তারা কিয়ামতে গিয়ে হাজির হলো। যদি কেউ হাতছাড়া করা জিনিসের আফসোস আর দুঃখে মরতে পারত, তিনি লেখেন, তবে এরা তাতেই মরে যেত। তাঁর পড়ায় উদাসীনতা মানে জানার অভাব নয়, বরং খাহেশের নিচে জানাটাকে চাপা দিয়ে দেওয়া। তারা নিজেরাই তাকাতে চায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "No, We Did Wrong",
          "bn": "না, আমরা অন্যায় করেছি"
        },
        "p": [
          {
            "en": "Then the sentence turns on one small word: bal, rather. No, we were wrongdoers. This is the heart of the verse. They begin by pleading heedlessness and then correct themselves upward, to something far heavier. Heedlessness could be spun as misfortune; zulm, wrongdoing, cannot be. It is a verdict a person passes on his own conduct. As-Sa'di says outright that they confess their wrongdoing and confess God's justice in dealing with them. The bal is them taking back their own excuse before anyone else can take it from them.",
            "bn": "তারপর বাক্যটা ঘুরে যায় একটা ছোট্ট শব্দে: বাল, বরং। না, আমরা ছিলাম জালিম। এটাই আয়াতের প্রাণ। তারা শুরু করে উদাসীনতার দোহাই দিয়ে, তারপর নিজেরাই কথা শুধরে আরও অনেক ভারী এক স্বীকারোক্তিতে পৌঁছায়। উদাসীনতাকে দুর্ভাগ্য বলে চালিয়ে দেওয়া যায়, কিন্তু জুলুমকে যায় না। জুলুম এমন রায়, যা মানুষ নিজের আচরণের ওপর নিজেই দেয়। সাদী স্পষ্ট বলেন, তারা নিজেদের জুলুম স্বীকার করে, আর তাদের ব্যাপারে আল্লাহর ইনসাফও স্বীকার করে। এই বাল মানে নিজেদের অজুহাত নিজেরাই ফিরিয়ে নেওয়া, অন্য কেউ তা কেড়ে নেওয়ার আগেই।"
          },
          {
            "en": "The commentators say what the wrong actually consisted of. At-Tabari has them admit: we did nothing for this day that might save us from its terrors; rather we wronged ourselves by disobeying our Lord and obeying Iblis and his host in worshipping other than God. Al-Baghawi and al-Qurtubi put it more sharply still: they were wrongdoers by setting worship down in the wrong place, giving to others what was owed to God alone. Their heedlessness had a content, and the content was misdirected worship.",
            "bn": "অন্যায়টা আসলে কী ছিল, তাফসীরকারেরা তা বলেন। তাবারী তাদের মুখে বলান, আমরা এই দিনের জন্য এমন কিছুই করিনি যা এর ভয়াবহতা থেকে আমাদের বাঁচাতে পারত, বরং আমরা নিজেদের ওপর জুলুম করেছি আমাদের রবের নাফরমানি করে আর আল্লাহ ছাড়া অন্যের ইবাদতে ইবলিস ও তার দলের কথা মেনে। বাগাভী ও কুরতুবী আরও ধারালো করে বলেন, তারা জালিম হয়েছিল ইবাদতকে ভুল জায়গায় বসিয়ে, যা কেবল আল্লাহর প্রাপ্য তা অন্যকে দিয়ে। তাদের উদাসীনতা ফাঁপা ছিল না; তার ভেতরে ছিল ভুল ঠিকানায় যাওয়া ইবাদত।"
          },
          {
            "en": "And it comes too late by the length of a whole life. Ibn Kathir notes the sting in it, that they admit their wrong at the very moment when the admission can no longer benefit them. This is the difference the verse wants me to feel. The same words, we were wrongdoers, are a door when they are said now and a wound when they are said then. Confession is not itself the achievement; timely confession is. Said in time, it turns a person around; said at the staring, it only makes the record accurate.",
            "bn": "আর এটা আসে গোটা একটা জীবন দেরিতে। ইবন কাসীর এর ভেতরের যন্ত্রণাটা ধরিয়ে দেন, ঠিক সেই মুহূর্তে তারা নিজেদের অন্যায় স্বীকার করে যখন সেই স্বীকারোক্তি আর তাদের কোনো কাজে আসে না। আয়াতটি আমাকে এই পার্থক্যটাই অনুভব করাতে চায়। একই কথা, আমরা জালিম ছিলাম, এখন বললে তা দরজা, আর তখন বললে তা ক্ষত। স্বীকারোক্তি নিজে কোনো অর্জন নয়, সময়মতো স্বীকারোক্তিই অর্জন। সময় থাকতে বললে তা মানুষকে ঘুরিয়ে দেয়, আর স্থির দৃষ্টির মুহূর্তে বললে তা কেবল হিসাবের খাতাটাকে সঠিক করে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Scene Does Not License",
          "bn": "এ দৃশ্য যার অনুমতি দেয় না"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse describes a specific class at Judgement, those who denied the true promise and died wronging themselves, and it says no more about them than that. It licenses nothing against any living person or community. No one on earth today is the subject of this stare; the deniers here are named by God at the very end of their reckoning, not by us in the middle of ours. To read it as permission to look down on a living neighbour is to miss it entirely.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বিচারের দিনের একটা নির্দিষ্ট দলের কথা বলে: যারা সত্য ওয়াদাকে অস্বীকার করেছিল আর নিজেদের ওপর জুলুম করা অবস্থায় মারা গিয়েছিল। তাদের সম্পর্কে আয়াত এর বেশি কিছু বলে না। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটা কোনো ছাড়পত্র দেয় না। আজ দুনিয়ার কেউ এই স্থির দৃষ্টির পাত্র নয়। এখানকার অস্বীকারকারীদের চিহ্নিত করেন আল্লাহ, তাদের হিসাবের একেবারে শেষে; আমরা নই, আমাদের নিজেদের হিসাব চলার মাঝপথে। একে জীবিত প্রতিবেশীকে ছোট চোখে দেখার অনুমতি ভাবলে আয়াতটাই পুরো হারিয়ে যায়।"
          },
          {
            "en": "Its address, rather, is reflexive. Ibn Kathir's own framing keeps the whole weight on the self: the tragedy is a confession made at the moment it is useless. The verse hands me their hindsight while it is still my foresight. It asks not who around me is heedless, but where I stand, what promise I am treating as distant, which of my own habits I would have to rename from slip to wrong if I were honest with myself. Every mercy of the warning is that it reaches me before the eyes lock open.",
            "bn": "বরং আয়াতটির ইশারা নিজের দিকেই ফেরানো। ইবন কাসীরও পুরো ভারটা রাখেন নিজের ওপর: আসল ট্র্যাজেডি হলো, স্বীকারোক্তিটা আসে ঠিক তখন, যখন তাতে আর কোনো লাভ নেই। ওদের কাছে যা পেছন ফিরে দেখা, আয়াতটি তা আমার হাতে তুলে দেয় এমন সময়ে, যখন আমার জন্য তা এখনো সামনে দেখার সুযোগ। আয়াতটি জানতে চায় না আমার আশপাশে কে উদাসীন। জানতে চায়, আমি নিজে কোথায় দাঁড়িয়ে আছি, কোন ওয়াদাকে দূরের মনে করছি, আর নিজের সঙ্গে সৎ হলে আমার কোন অভ্যাসকে 'ছোট্ট ভুল' না বলে 'অন্যায়' বলতে হতো। এই সতর্কবাণীর পুরো রহমত এখানেই: চোখ পলকহীন হয়ে আটকে যাওয়ার আগেই এটা আমার কাছে পৌঁছে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Correcting Yourself in Time",
          "bn": "সময় থাকতে নিজেকে শোধরানো"
        },
        "p": [
          {
            "en": "So the practical shape of this verse is a single move made early. The deniers get there in the end, from we were heedless to we were wrongdoers, but they arrive after the gate has already shut. The believer's whole task is to make that identical correction while it is still worth making. It means refusing the softer word for my own faults. Carelessness, oversight, a slip: these are the vocabulary of ghaflah, and they let a wrong keep breathing quietly under a gentler name.",
            "bn": "তাই বাস্তব জীবনে এই আয়াতের দাবি একটাই: কাজটা আগেভাগে সেরে ফেলা। অস্বীকারকারীরাও শেষমেশ সেখানে পৌঁছায়, 'আমরা উদাসীন ছিলাম' থেকে 'আমরা জালিম ছিলাম' পর্যন্ত। কিন্তু পৌঁছায় দরজা বন্ধ হয়ে যাওয়ার পর। মুমিনের পুরো কাজ হলো ঠিক এই সংশোধনটাই করে ফেলা, যখন তার দাম এখনো আছে। এর মানে, নিজের দোষকে নরম নাম দিতে রাজি না হওয়া। অসাবধানতা, খেয়াল ছিল না, ছোট্ট ভুল: এগুলো গাফলতের ভাষা। এসব নরম নামের আড়ালে একটা অন্যায় চুপচাপ বেঁচে থাকে।"
          },
          {
            "en": "There is a mercy in how near God set this verse to the false gods it condemns next, and to the safe ones it names soon after. The scene is not built to crush; it is built to warn me early enough for the warning to matter. The true promise is still, for me right now, a promise and not yet a sight. That gap is the entire opportunity. To say now, honestly, that I was a wrongdoer in this, and then to turn, is to spend the very gift that the staring crowd spent far too late.",
            "bn": "আল্লাহ এই আয়াতটিকে যেখানে বসিয়েছেন, তাতেও রহমত আছে। ঠিক পরেই মিথ্যা উপাস্যদের নিন্দা, আর তার একটু পরেই সেই নিরাপদ লোকদের কথা। দৃশ্যটা গুঁড়িয়ে দেওয়ার জন্য সাজানো নয়, সাজানো আমাকে সময় থাকতে সতর্ক করার জন্য, যাতে সতর্কবাণীটা কাজে আসে। সত্য ওয়াদা এই মুহূর্তে আমার কাছে এখনো ওয়াদা, চোখে দেখা জিনিস নয়। এই ফাঁকটুকুই পুরো সুযোগ। এখনই সৎভাবে স্বীকার করা যে এ ব্যাপারে আমি জালিম ছিলাম, তারপর ফিরে আসা: এভাবেই সেই দান কাজে লাগানো যায়, যা ওই পলকহীন চোখের ভিড় খরচ করেছিল অনেক দেরিতে।"
          }
        ]
      }
    ]
  },
  "21:100": {
    "sections": [
      {
        "h": {
          "en": "Seven Words, Twice Therein",
          "bn": "সাত শব্দ, দুবার 'সেখানে'"
        },
        "p": [
          {
            "en": "Lahum fiha zafirun wa-hum fiha la yasma'un: for them therein is zafir, and they, therein, will not hear. The verse is seven Arabic words in two clauses, three words and then four, and the word fiha, therein, stands in both. The first clause gives the sound the people of the Fire make. The second takes away every sound that might reach them. Nothing else is said: no flame is described, no drink, no garment. The verse is a thing heard and then a thing not heard, and it leaves the listener with both.",
            "bn": "লাহুম ফীহা যাফীরুন ওয়া হুম ফীহা লা ইয়াসমাঊন: সেখানে তাদের জন্য আছে যাফীর, আর সেখানে তারা কিছুই শুনবে না। আরবিতে মোট সাতটি শব্দ, দুই অংশে ভাগ করা। প্রথমে তিনটি শব্দ, তারপর চারটি। দুই অংশেই আছে ফীহা, মানে সেখানে। প্রথম অংশ জানায় আগুনের বাসিন্দারা কোন শব্দ করবে। দ্বিতীয় অংশ কেড়ে নেয় তাদের কানে পৌঁছাতে পারত এমন সব শব্দ। এর বাইরে আর কিছু বলা নেই। আগুনের শিখা, পানীয় বা পোশাকের কোনো বর্ণনা নেই। আয়াতটি প্রথমে একটা শব্দ শোনায়, তারপর শোনায় নীরবতা, আর শ্রোতার হাতে দুটোই রেখে যায়।"
          },
          {
            "en": "The verse closes a run that opens at 21:98, where the idolaters of Makkah are told that they and what they worship besides Allah are the fuel of Hell, and continues in 21:99: had these been gods they would not have entered it, and all of them abide in it. Ibn Kathir's abridged English reads the three verses as one address to the people of Makkah and the idols they served. Al-Baghawi ends his note on this verse with the words then He made an exception, and that exception, 21:101, belongs to its own article.",
            "bn": "আয়াতটি একটি ধারাবাহিক বক্তব্যের শেষ কথা। শুরু ২১:৯৮ আয়াতে। সেখানে মক্কার মুশরিকদের বলা হয়েছে, তোমরা আর আল্লাহকে বাদ দিয়ে তোমরা যাদের ইবাদত কর, সবাই জাহান্নামের জ্বালানি। ২১:৯৯ আয়াত তার পরের কথা বলে: এরা সত্যিই ইলাহ হলে সেখানে ঢুকত না, আর সবাই সেখানে চিরকাল থাকবে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ তিনটি আয়াতকে একসঙ্গে পড়ে, মক্কাবাসী আর তাদের মূর্তিগুলোর প্রতি একটিই সম্বোধন হিসেবে। বাগাভী এ আয়াতের আলোচনা শেষ করেন এই কথায়: তারপর তিনি ব্যতিক্রম জুড়ে দিলেন। সেই ব্যতিক্রম ২১:১০১ আয়াত, যার আলোচনা আলাদা প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Groaning Together, or Not",
          "bn": "'তাদের' বলতে কারা"
        },
        "p": [
          {
            "en": "Who are they in for them? At-Tabari answers from the grammar. The pronoun in lahum, he says, refers back to kull, all, in the closing words of 21:99, and all there means the idolaters and their gods together. So he paraphrases the clause as for all of them in Hell is zafir. On his reading the groan is shared: those who worshipped and what they worshipped make the same sound in the same place, and nothing that was once called on is spared the very thing its worshippers suffer.",
            "bn": "'তাদের জন্য' বলতে কাদের কথা? তাবারী উত্তর দেন ব্যাকরণ থেকে। তাঁর মতে লাহুম-এর সর্বনাম ফিরে যায় ২১:৯৯ আয়াতের শেষ অংশের কুল্লুন শব্দে, যার অর্থ সবাই। আর সেখানে সবাই মানে মুশরিকরা ও তাদের উপাস্যরা একসঙ্গে। তাই তিনি অংশটির ব্যাখ্যা করেন এভাবে: জাহান্নামে তাদের সবার জন্য আছে যাফীর। তাঁর পাঠে গোঙানিটা সবার। যারা পূজা করত আর যাদের পূজা করা হতো, একই জায়গায় তারা একই শব্দ করবে। যাকে একদিন ডাকা হতো, পূজারিদের কষ্ট থেকে সে-ও রেহাই পায় না।"
          },
          {
            "en": "Al-Qurtubi draws the circle more narrowly. For them, he writes, means those who came to the Fire from among the disbelievers and the devils. As for the idols, he records a disagreement with two views: whether Allah will give them life and punish them so that they too have zafir, or not. As-Sa'di, discussing the same verses, limits the gods of the idolaters who enter the Fire to the idols themselves, or to one who was worshipped and was pleased with being worshipped. The commentators part here, and the article leaves them parted.",
            "bn": "কুরতুবী বৃত্তটা ছোট করে আঁকেন। তাঁর মতে 'তাদের জন্য' মানে কাফির ও শয়তানদের মধ্যে যারা আগুনে পৌঁছেছে। মূর্তিগুলোর ব্যাপারে তিনি দুটি মতের একটি মতভেদ উল্লেখ করেন। একটি মত, আল্লাহ সেগুলোকে জীবন দিয়ে শাস্তি দেবেন, ফলে তাদেরও যাফীর হবে। অন্য মত, তা হবে না। সা'দী একই আয়াতগুলোর আলোচনায় বলেন, মুশরিকদের যে উপাস্যরা আগুনে ঢুকবে, তারা হলো কেবল মূর্তি, অথবা এমন কেউ যার পূজা করা হতো আর সে তাতে খুশি ছিল। তাফসীরকারেরা এখানে ভিন্ন পথে গেছেন, আর এ প্রবন্ধ তাঁদের মতভেদ সেভাবেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Breath Forced From the Chest",
          "bn": "বুক ঠেলে বেরোনো নিঃশ্বাস"
        },
        "p": [
          {
            "en": "What is zafir? Ibn Kathir explains it through 11:106, where the people of the Fire are given zafir and shahiq, and he splits the pair: zafir is the going out of their breaths, shahiq the coming in. Al-Qurtubi gives the sound rather than the motion: zafir is the noise of the breath of a person weighed down by grief, coming out from the heart, and he refers the reader back to his note on Hud. The Muyassar joins the two. It speaks of pains that their zafir makes known, a breath driven out of their chests with force.",
            "bn": "যাফীর কী? ইবন কাসীর তা বোঝান ১১:১০৬ আয়াত দিয়ে, যেখানে আগুনের বাসিন্দাদের জন্য যাফীর ও শাহীক দুটোর কথাই আছে। তিনি জোড়াটা ভাগ করে দেন: যাফীর হলো তাদের নিঃশ্বাস বেরিয়ে যাওয়া, শাহীক হলো ভেতরে ঢোকা। কুরতুবী নড়াচড়ার বদলে শব্দটার কথা বলেন। তাঁর ভাষায় যাফীর হলো দুঃখে ভারাক্রান্ত মানুষের নিঃশ্বাসের আওয়াজ, যা হৃদয় থেকে বেরিয়ে আসে। পাঠককে তিনি সূরা হুদের আলোচনায় ফিরে যেতে বলেন। মুয়াসসার দুটি ব্যাখ্যা মিলিয়ে দেয়। সেখানে আছে এমন যন্ত্রণার কথা, যা তাদের যাফীর জানিয়ে দেয়, যে নিঃশ্বাসে বুক থেকে বাতাস সজোরে বেরিয়ে আসে।"
          },
          {
            "en": "As-Sa'di gives the cause in three words: from the severity of the punishment. Put together, the commentators describe something that is not speech. Three verses earlier, in 21:97, those who disbelieved still had words, a cry of woe and a confession. Here there is only breath. A groan of this kind is not chosen. It is what the body does when there is nothing left to say, and the verse records it as the first thing heard from them. Whatever they once said for their gods, what reaches the listener now is an exhaled sound.",
            "bn": "সা'দী কারণটা বলেন তিনটি শব্দে: শাস্তির তীব্রতা থেকে। সব মিলিয়ে তাফসীরকারেরা এমন কিছুর বর্ণনা দেন, যা কথা নয়। তিনটি আয়াত আগে, ২১:৯৭ আয়াতে, কাফিরদের মুখে তখনো কথা ছিল। ছিল হায় আফসোস, ছিল স্বীকারোক্তি। এখানে আছে শুধু নিঃশ্বাস। এ রকম গোঙানি কেউ বেছে নেয় না। বলার মতো আর কিছু না থাকলে শরীর নিজেই এমনটা করে। আয়াত তাদের কাছ থেকে প্রথম যে শব্দ শোনায়, তা এটাই। উপাস্যদের পক্ষে একসময় তারা যত কথাই বলে থাকুক, শ্রোতার কানে এখন পৌঁছায় কেবল বেরিয়ে যাওয়া নিঃশ্বাসের আওয়াজ।"
          }
        ]
      },
      {
        "h": {
          "en": "What Goes Unheard",
          "bn": "যা কানে পৌঁছায় না"
        },
        "p": [
          {
            "en": "At-Tabari glosses the second clause in its plain sense, they in the Fire do not hear, and moves on. Al-Qurtubi asks what it is they do not hear, and sets out three answers. The first takes the sentence as elliptical, with an object left unstated: they hear nothing at all, because they are gathered deaf, as Allah says in 17:97 that He will gather them on the Day of Resurrection on their faces, blind, dumb and deaf. On this reading the silence is total, and it begins on the Day itself.",
            "bn": "তাবারী দ্বিতীয় অংশের সাদা অর্থটুকু বলেন, আগুনে তারা শুনবে না, তারপর এগিয়ে যান। কুরতুবী জানতে চান, কী তারা শুনবে না। তিনি তিনটি উত্তর সাজান। প্রথম উত্তরে বাক্যটির কর্ম উহ্য: তারা কিছুই শুনবে না। কারণ তাদের বধির অবস্থায় হাশরে আনা হবে, যেমন আল্লাহ ১৭:৯৭ আয়াতে বলেছেন, কিয়ামতের দিন তিনি তাদের মুখের উপর ভর দিয়ে চালিয়ে আনবেন অন্ধ, বোবা ও বধির করে। এই পাঠে নীরবতা পুরোপুরি, আর তার শুরু সেই দিনেই।"
          },
          {
            "en": "The second answer narrows the loss: they do not hear what would please them, though they do hear the voice of the guardians of the Fire who carry out their punishment. The third ties the deafness to a moment. When they are told, in 23:108, remain despised in it and do not speak to Me, they then become deaf and dumb. Al-Qurtubi supports this third view with the report from Ibn Mas'ud that the next section takes up. Each answer keeps the words of the verse and reads a different silence into them.",
            "bn": "দ্বিতীয় উত্তর ক্ষতিটাকে সীমিত করে। যা শুনলে তারা খুশি হতো, তা তারা শুনবে না। তবে যে প্রহরীরা তাদের শাস্তি দেয়, তাদের আওয়াজ তারা শুনবে। তৃতীয় উত্তর বধিরতাকে একটি নির্দিষ্ট মুহূর্তের সঙ্গে জুড়ে দেয়। ২৩:১০৮ আয়াতে যখন তাদের বলা হবে, এর মধ্যেই লাঞ্ছিত হয়ে পড়ে থাকো আর আমার সঙ্গে কথা বোলো না, তখন থেকে তারা বধির ও বোবা হয়ে যাবে। এই তৃতীয় মতের পক্ষে কুরতুবী ইবন মাসউদ (রাঃ)-এর একটি বর্ণনা আনেন, যার কথা পরের অংশে। প্রতিটি উত্তর আয়াতের শব্দ অক্ষুণ্ণ রাখে, কিন্তু তার ভেতরে পড়ে ভিন্ন ধরনের নীরবতা।"
          },
          {
            "en": "As-Sa'di offers two readings of his own. Either they are deaf, dumb and blind, or they hear no sound except the sound of the Fire itself, because of the intensity of its boiling and the force of its zafir and its fury. In that second reading the word zafir returns, now as the roar of the Fire rather than the groan of those in it, and it drowns everything else. The Muyassar gives a different cause again: they do not hear because of the horror of their punishment. The fetched commentators agree on the silence and differ on its shape.",
            "bn": "সা'দী নিজে দুটি পাঠ দেন। হয় তারা বধির, বোবা ও অন্ধ। নয়তো আগুনের নিজের আওয়াজ ছাড়া আর কোনো শব্দ তারা শুনবে না, কারণ আগুন প্রচণ্ড ফুটছে, তার যাফীর ও ক্রোধ ভীষণ। এই দ্বিতীয় পাঠে যাফীর শব্দটা আবার ফিরে আসে, তবে এবার আগুনের বাসিন্দাদের গোঙানি হিসেবে নয়, আগুনের গর্জন হিসেবে। সেই গর্জন বাকি সব শব্দ ঢেকে দেয়। মুয়াসসার আরেকটি কারণ বলে: শাস্তির বিভীষিকার কারণে তারা শুনতে পায় না। যে তাফসীরগুলো দেখা হয়েছে, নীরবতার ব্যাপারে সবাই একমত, তার ধরন নিয়ে মত আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Mas'ud's Coffins of Fire",
          "bn": "ইবন মাসউদের আগুনের সিন্দুক"
        },
        "p": [
          {
            "en": "At-Tabari introduces the report as Ibn Mas'ud's interpretation of the words and they therein will not hear. Through Hajjaj, from al-Mas'udi, from Yunus ibn Khabbab, he relates that Ibn Mas'ud recited the verse and said: when those who will abide forever in the Fire are cast into it, they are put in coffins of fire; then those coffins are put in other coffins; then the coffins are put in other coffins in which are nails of fire; so none of them sees that anyone in the Fire is punished except himself. Then he recited the verse again.",
            "bn": "তাবারী বর্ণনাটি আনেন 'আর সেখানে তারা শুনবে না' কথাটির ব্যাপারে ইবন মাসউদ (রাঃ)-এর ব্যাখ্যা হিসেবে। হাজ্জাজ থেকে, তিনি মাসঊদী থেকে, তিনি ইউনুস ইবন খাব্বাব থেকে বর্ণনা করেন: ইবন মাসউদ (রাঃ) আয়াতটি পড়লেন, তারপর বললেন, যারা চিরকাল আগুনে থাকবে, তাদের যখন সেখানে ফেলা হবে, তখন তাদের আগুনের সিন্দুকে ভরা হবে। তারপর সেই সিন্দুকগুলো রাখা হবে আরও সিন্দুকের ভেতরে। তারপর সেগুলো রাখা হবে আরও এক প্রস্থ সিন্দুকে, যাতে আছে আগুনের পেরেক। ফলে তাদের কেউ মনে করবে না যে আগুনে সে ছাড়া আর কাউকে শাস্তি দেওয়া হচ্ছে। তারপর তিনি আবার আয়াতটি পড়লেন।"
          },
          {
            "en": "Ibn Kathir gives a shorter wording through Ibn Abi Hatim, by a chain from al-Mas'udi from his father: once only those who will abide forever remain in the Fire, they are placed in coffins of fire with nails of fire, so that none of them thinks anyone in the Fire is punished but himself; then Abdullah recited the verse. Ibn Kathir notes that Ibn Jarir relates it through al-Mas'udi from Yunus ibn Khabbab. Al-Baghawi and al-Qurtubi carry a wording with one clause more: so they hear nothing, and none of them sees that anyone else is punished.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে আরও সংক্ষিপ্ত একটি ভাষ্য দেন, মাসঊদী থেকে তাঁর পিতার মাধ্যমে। তাতে আছে: আগুনে যখন কেবল চিরস্থায়ীরাই বাকি থাকবে, তখন তাদের আগুনের পেরেকওয়ালা আগুনের সিন্দুকে রাখা হবে। ফলে তাদের কেউ ভাববে না যে আগুনে সে ছাড়া আর কেউ শাস্তি পাচ্ছে। তারপর আবদুল্লাহ (রাঃ) আয়াতটি পড়লেন। ইবন কাসীর জানান, ইবন জারীর এটি বর্ণনা করেছেন মাসঊদী থেকে ইউনুস ইবন খাব্বাবের সূত্রে। বাগাভী ও কুরতুবীর ভাষ্যে একটি বাক্য বেশি আছে: ফলে তারা কিছুই শুনবে না, আর কেউ দেখবে না যে অন্য কাউকে শাস্তি দেওয়া হচ্ছে।"
          },
          {
            "en": "Two things should be said about its standing. These are the words of a Companion, not words the commentators raise to the Prophet ﷺ, and none of the commentators fetched for this verse grades either chain; it is reported here as they report it, as Ibn Mas'ud's reading. Second, no fetched tafsir attaches a hadith of the Prophet ﷺ to this verse, and none is supplied in its place. What the report adds to the verse is not a new fact about the Fire. It is a reading of the silence as solitude.",
            "bn": "বর্ণনাটির মান নিয়ে দুটি কথা বলা দরকার। প্রথমত, এগুলো একজন সাহাবীর কথা। তাফসীরকারেরা এগুলোকে নবী ﷺ-এর কথা বলে উল্লেখ করেননি। আর এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই কোনো সনদের মান নির্ণয় করেনি। তাই এখানে বর্ণনাটি তাঁরা যেভাবে এনেছেন সেভাবেই আছে, ইবন মাসউদ (রাঃ)-এর ব্যাখ্যা হিসেবে। দ্বিতীয়ত, দেখা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, আর তার জায়গায় অন্য কিছু বসানো হয়নি। বর্ণনাটি আগুন সম্পর্কে নতুন কোনো তথ্য যোগ করে না। এটি নীরবতাকে পড়ে একাকিত্ব হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ease and Company Withheld",
          "bn": "স্বস্তি ও সঙ্গ কেড়ে নেওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds one sentence that changes how the clause is felt. In the hearing of things, he writes, there is ease and companionship, rawh and uns, and Allah has denied the disbelievers that in the Fire. Hearing, on this view, is not only a channel for information. A voice in the dark, a word from someone nearby, even the sound of another person breathing tells a human being that he is not alone. To take hearing away is to take away that assurance, and the verse places this loss beside the groan as part of the punishment itself.",
            "bn": "কুরতুবী একটি বাক্য যোগ করেন, যা অংশটির অনুভূতিই বদলে দেয়। তিনি লেখেন, কোনো কিছু শুনতে পাওয়ার মধ্যে আছে স্বস্তি আর সঙ্গ, রাওহ ও উনস। আগুনে আল্লাহ কাফিরদের তা থেকে বঞ্চিত করেছেন। এই দৃষ্টিতে শোনা কেবল খবর পাওয়ার পথ নয়। অন্ধকারে একটা কণ্ঠ, পাশের কারও একটা কথা, এমনকি অন্য কারও নিঃশ্বাসের শব্দও মানুষকে জানিয়ে দেয় যে সে একা নয়। শোনার ক্ষমতা কেড়ে নেওয়া মানে সেই ভরসাটুকুও কেড়ে নেওয়া। আয়াত এই বঞ্চনাকে গোঙানির পাশে রাখে, শাস্তিরই অংশ হিসেবে।"
          },
          {
            "en": "Set al-Qurtubi's sentence beside Ibn Mas'ud's report, and the two point the same way, though this joining is ours and not theirs. In the report each one believes he alone is being punished. The people who once gathered around idols together, and were cast in together, end without even the knowledge of one another. The scene of 21:98 and 21:99 is crowded; this verse empties it. Company was what they had chosen over Allah, and it is the first thing the verse lets go.",
            "bn": "কুরতুবীর বাক্যটি ইবন মাসউদ (রাঃ)-এর বর্ণনার পাশে রাখলে দুটি কথা একই দিকে ইঙ্গিত করে। তবে এই জোড়া লাগানোটা আমাদের, তাঁদের নয়। বর্ণনায় প্রত্যেকে ভাবে, শুধু সে-ই শাস্তি পাচ্ছে। যে মানুষগুলো একসময় দল বেঁধে মূর্তির চারপাশে জড়ো হতো, একসঙ্গেই আগুনে নিক্ষিপ্ত হলো, শেষে তারা একে অন্যের খবরটুকুও পায় না। ২১:৯৮ ও ২১:৯৯ আয়াতের দৃশ্যে অনেক ভিড়। এ আয়াত সেই ভিড় খালি করে দেয়। আল্লাহকে ছেড়ে তারা যে দল বেছে নিয়েছিল, আয়াত সবার আগে সেটাই সরিয়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Verb, Two Verses On",
          "bn": "দুই আয়াত পরে একই ক্রিয়া"
        },
        "p": [
          {
            "en": "The verb returns almost at once. In 21:102 those for whom the best has gone before from Allah la yasma'una hasisaha: they will not hear even its faint sound. The same negated verb describes the opposite people. Here they are inside the Fire and hear nothing else; there they are kept so far from it that not even its sound reaches them. Ibn Kathir's abridged English glosses that later phrase as not feeling its heat in their bodies. That verse has its own article, and is only pointed to here.",
            "bn": "ক্রিয়াটি প্রায় সঙ্গে সঙ্গেই ফিরে আসে। ২১:১০২ আয়াতে, আল্লাহর পক্ষ থেকে যাদের জন্য কল্যাণ আগেই নির্ধারিত, তাদের সম্পর্কে বলা হয়েছে, লা ইয়াসমাঊনা হাসীসাহা: তারা জাহান্নামের ক্ষীণতম শব্দও শুনবে না। না-বোধক একই ক্রিয়া বলা হলো বিপরীত মানুষদের কথা। এখানে তারা আগুনের ভেতরে, আর কিছুই শোনে না। সেখানে তাদের আগুন থেকে এত দূরে রাখা হয় যে তার শব্দটুকুও পৌঁছায় না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ পরের অংশটির ব্যাখ্যা দেয় এভাবে: নিজেদের শরীরে তারা এর তাপ টের পাবে না। ওই আয়াতের আলোচনা আলাদা প্রবন্ধে, এখানে শুধু ইঙ্গিত।"
          },
          {
            "en": "Between the two stands 21:101, and the commentators tie it to an objection raised against 21:98 about 'Isa (AS), 'Uzayr and the angels, who were also worshipped. Ibn Kathir relays from Ibn Ishaq's Sirah, opened with according to what I have heard and given without a chain, a gathering of Quraysh at which 21:98 was recited as far as this verse; Ma'arif al-Qur'an relays the objection from Ibn Abbas through al-Qurtubi. The objection and its answer belong to 21:101 and are not argued here. This verse ends the passage on the Fire.",
            "bn": "দুই আয়াতের মাঝে আছে ২১:১০১। তাফসীরকারেরা এটিকে ২১:৯৮ আয়াতের বিরুদ্ধে তোলা একটি আপত্তির সঙ্গে যুক্ত করেন। আপত্তিটা ছিল ঈসা (আঃ), উযায়র আর ফেরেশতাদের নিয়ে, কারণ তাঁদেরও পূজা করা হতো। ইবন কাসীর ইবন ইসহাকের সীরাত থেকে একটি ঘটনা আনেন, যা শুরু হয় 'আমি যতটুকু শুনেছি' কথা দিয়ে, কোনো সনদ ছাড়া। তাতে কুরাইশের এক মজলিসে ২১:৯৮ থেকে এ আয়াত পর্যন্ত পড়ে শোনানোর কথা আছে। মাআরিফুল কুরআন আপত্তিটি আনে কুরতুবীর সূত্রে, ইবন আব্বাস (রাঃ) থেকে। আপত্তি ও তার জবাব ২১:১০১ আয়াতের বিষয়, এখানে সে তর্কে যাওয়া হচ্ছে না। আগুনের বর্ণনা শেষ হয় এ আয়াতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Ear Still Hears",
          "bn": "কান যতদিন শুনতে পায়"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse describes what it describes: those it speaks of, the idolaters addressed in 21:98 and what they served, in the Fire on the Day it is set. It names no living person and no present community. It gives no one licence to say of a neighbour, a rival or any group that they will be the ones groaning there, and no licence to treat anyone alive as already judged. That verdict belongs to Allah alone. A reader who uses this verse to place others in the Fire has heard it wrongly.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। ২১:৯৮ আয়াতে যে মুশরিকদের সম্বোধন করা হয়েছে, তারা আর তাদের উপাস্যরা, নির্ধারিত দিনে আগুনে। আয়াতটি কোনো জীবিত মানুষের নাম নেয় না, বর্তমানের কোনো জনগোষ্ঠীরও না। প্রতিবেশী, প্রতিপক্ষ বা কোনো দল সম্পর্কে 'ওরাই সেখানে গোঙাবে' বলার অনুমতি এ আয়াত কাউকে দেয় না। কোনো জীবিত মানুষকে আগেভাগে বিচার হয়ে যাওয়া লোক ভাবার অনুমতিও দেয় না। সে রায় কেবল আল্লাহর। যে পাঠক এ আয়াত দিয়ে অন্যকে আগুনে পাঠায়, সে আয়াতটি ভুল শুনেছে।"
          },
          {
            "en": "The verse is meant for whoever can still hear it. The passage was addressed, as Ibn Kathir reads it, to the people of Makkah while they were alive and could still answer, and Ibn Mas'ud recited it twice while explaining it. The warning works only on an ear that is open. So the questions it leaves are about now: what voices of truth and comfort I take for granted, what reminder I have heard many times and set aside, and what I lean on besides Allah that will not be able to hear me, or help me, on the Day.",
            "bn": "আয়াতটি তার জন্য, যে এখনো শুনতে পায়। ইবন কাসীরের পাঠে পুরো বক্তব্যটির সম্বোধন ছিল মক্কাবাসীর প্রতি, যখন তারা জীবিত, চাইলে তখনো সাড়া দিতে পারত। ইবন মাসউদ (রাঃ) ব্যাখ্যার সময় আয়াতটি দুবার পড়েছিলেন। সতর্কবাণী কাজ করে শুধু খোলা কানে। তাই আয়াত যে প্রশ্নগুলো রেখে যায়, সবই এখনকার। সত্য আর সান্ত্বনার কোন কণ্ঠগুলোকে আমি এমনিই পাওয়া ধরে নিই? কোন উপদেশ বহুবার শুনেও সরিয়ে রেখেছি? আল্লাহকে ছেড়ে কিসের উপর ভর দিই, যে সেই দিন আমার ডাক শুনবে না, আমাকে সাহায্যও করতে পারবে না?"
          }
        ]
      }
    ]
  },
  "21:104": {
    "sections": [
      {
        "h": {
          "en": "Inside the Promised Day",
          "bn": "ওয়াদা করা দিনের ভেতরে"
        },
        "p": [
          {
            "en": "The previous verse ends in a greeting. Those of 21:101, for whom the best has gone ahead from Allah, are not grieved by the greatest terror, and the angels meet them saying: this is your Day, the Day you were promised. Then comes yawma natwi as-sama': the Day We fold the heaven. At-Tabari reads the two verses as one sentence. The Day is tied to la yahzunuhum, so the believers are spared grief on the very day the sky is folded. The cosmic scene arrives inside a reassurance.",
            "bn": "আগের আয়াতটি শেষ হয়েছে অভ্যর্থনায়। ২১:১০১ আয়াতে যাদের কথা এসেছে, আল্লাহর পক্ষ থেকে যাদের জন্য কল্যাণ আগেই নির্ধারিত, মহা ত্রাস তাদের চিন্তিত করবে না। ফেরেশতারা এগিয়ে এসে তাদের বলবে: এটাই তোমাদের সেই দিন, যার ওয়াদা তোমাদের দেওয়া হয়েছিল। তারপরই আসে ইয়াওমা নাতবিস সামা: যেদিন আমি আকাশকে গুটিয়ে নেব। তাবারী দুই আয়াতকে একটানা একটি বাক্য হিসেবে পড়েন। তাঁর মতে 'দিন' শব্দটি লা ইয়াহযুনুহুম, অর্থাৎ 'তাদের চিন্তিত করবে না', এর সঙ্গে জোড়া। মানে, যেদিন আকাশ গুটানো হবে, ঠিক সেদিনই মুমিনরা দুশ্চিন্তা থেকে মুক্ত থাকবে। মহাজাগতিক দৃশ্যটা তাই আসে আশ্বাসের ভেতর দিয়ে।"
          },
          {
            "en": "Al-Qurtubi sets out four ways to read the word yawma. It may stand in for the promise of the previous verse, so that the Day you were promised is the Day We fold the heaven. It may be governed by nu'iduhu, We will repeat it, later in this verse. It may hang on la yahzunuhum, as at-Tabari has it. Or an unstated 'remember' may stand before it. Each reading ties the folding of the sky to the promise and the return, not to terror alone.",
            "bn": "কুরতুবী ইয়াওমা শব্দটি পড়ার চারটি সম্ভাব্য পথ দেখান। হতে পারে এটি আগের আয়াতের ওয়াদার জায়গায় বসেছে। তখন অর্থ দাঁড়ায়: তোমাদের যে দিনের ওয়াদা দেওয়া হয়েছিল, সেটা হলো আকাশ গুটানোর দিন। হতে পারে এর নিয়ন্ত্রক এই আয়াতেরই পরের ক্রিয়া নুঈদুহু, 'আবার তা ফিরিয়ে আনব'। হতে পারে এটি লা ইয়াহযুনুহুম-এর সঙ্গে যুক্ত, তাবারী যেমন বলেছেন। আবার আগে একটি অনুচ্চারিত 'স্মরণ করো' থাকাও সম্ভব। যেভাবেই পড়া হোক, আকাশ গুটানোর ছবিটা বাঁধা পড়ে ওয়াদা আর পুনরুত্থানের সঙ্গে, শুধু আতঙ্কের সঙ্গে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Rolled Shut Like Paper",
          "bn": "কাগজের মতো গুটিয়ে বন্ধ"
        },
        "p": [
          {
            "en": "The verb is tayy. Al-Baghawi defines it as darj, rolling up, the opposite of nashr, spreading out. As-Sa'di draws the picture: on the Day of Resurrection Allah folds the heavens, for all their greatness and breadth, as a writer folds the sijill, the sheet with writing on it. Their stars are scattered, their sun and moon are wound up, and they pass from their places. The Muyassar keeps it short: We fold the heaven as a sheet is folded over what was written in it.",
            "bn": "ক্রিয়াটি হলো তাইয়। বাগাভী এর অর্থ বলেন দারজ, মানে গুটিয়ে নেওয়া, যা নাশর বা মেলে ধরার উল্টো। সা'দী ছবিটা এঁকে দেন। কিয়ামতের দিন আল্লাহ আকাশমণ্ডলীকে গুটিয়ে নেবেন, তার এত বিশালতা আর বিস্তার সত্ত্বেও, যেমন লেখক সিজিল্ল গুটিয়ে রাখে। সিজিল্ল মানে যে কাগজে লেখা আছে। তারকারা তখন ছড়িয়ে পড়বে, সূর্য আর চাঁদকে জড়িয়ে গুটিয়ে ফেলা হবে, সবকিছু নিজের জায়গা থেকে সরে যাবে। মুয়াসসার কথাটা ছোট করে বলে: আমি আকাশকে গুটিয়ে নেব, যেমন কাগজ গুটানো হয় তাতে লেখা কথার উপর।"
          },
          {
            "en": "Al-Qurtubi finds two possible senses in the folding. The first is rolling up, the opposite of spreading, and he cites 39:67: the heavens rolled up in His right hand. The second is hiding, blotting out and effacing: Allah wipes away the heaven's features and dims its stars. For this he cites 81:1, 81:2 and 81:11, when the sun is wound round, when the stars fall dim, when the heaven is stripped away.",
            "bn": "কুরতুবী এই গুটানোর দুটি সম্ভাব্য অর্থ দেখেন। প্রথমটি হলো পেঁচিয়ে গুটানো, মেলে ধরার বিপরীত। এর প্রমাণ হিসেবে তিনি আনেন ৩৯:৬৭: আকাশমণ্ডলী তাঁর ডান হাতে গুটানো থাকবে। দ্বিতীয়টি হলো আড়াল করা, মুছে দেওয়া, চিহ্ন বিলীন করা। আল্লাহ আকাশের সব নিশানা মুছে দেবেন, তারকাদের আলো নিভিয়ে দেবেন। এর জন্য তিনি উদ্ধৃত করেন ৮১:১, ৮১:২ ও ৮১:১১: যখন সূর্যকে জড়িয়ে নেওয়া হবে, তারকারা যখন নিষ্প্রভ হবে, আকাশের আবরণ যখন সরিয়ে নেওয়া হবে।"
          },
          {
            "en": "Ibn Kathir opens his comment with the same cross-reference: this will happen on the Day of Resurrection, as Allah said in 39:67, the whole earth in His grip on that Day and the heavens rolled up in His right hand. He then cites al-Bukhari. The fetched page of Sahih al-Bukhari, no. 7412, gives Ibn Umar's report in this wording: the Messenger of Allah ﷺ said, \"Allah will grasp the earth on the Day of Resurrection, and the heavens will be in His right hand; then He will say: I am the King.\"",
            "bn": "ইবন কাসীরও তাঁর আলোচনা শুরু করেন একই আয়াতের দিকে ইঙ্গিত করে। তিনি বলেন, এটা ঘটবে কিয়ামতের দিন, যেমন আল্লাহ ৩৯:৬৭ আয়াতে বলেছেন: সেদিন গোটা পৃথিবী থাকবে তাঁর মুঠোয়, আর আকাশমণ্ডলী গুটানো থাকবে তাঁর ডান হাতে। এরপর তিনি বুখারীর বর্ণনা আনেন। সহীহ বুখারীর ৭৪১২ নম্বর হাদীসে ইবন উমার (রাঃ)-এর বর্ণনার ভাষা এমন: রাসূলুল্লাহ ﷺ বলেছেন, \"কিয়ামতের দিন আল্লাহ পৃথিবীকে মুঠোয় নেবেন, আর আকাশমণ্ডলী থাকবে তাঁর ডান হাতে। তারপর তিনি বলবেন: আমিই বাদশাহ।\""
          }
        ]
      },
      {
        "h": {
          "en": "Sheet, Angel or Scribe",
          "bn": "কাগজ, ফেরেশতা নাকি লেখক"
        },
        "p": [
          {
            "en": "The hardest word in the verse is as-sijill, and at-Tabari opens by saying the interpreters differed over it. Some said it is the name of an angel. He gives this from Ibn Umar: as-sijill is an angel, and when the seeking of forgiveness rises he says, write it as light. He gives the same from as-Suddi, and Ibn Kathir gives as-Suddi's fuller form: an angel entrusted with the scrolls, who receives a person's record when he dies, folds it and lifts it until the Day of Resurrection.",
            "bn": "আয়াতের সবচেয়ে কঠিন শব্দ আস-সিজিল্ল। তাবারী শুরুতেই জানান, তাফসীরকারেরা এর অর্থ নিয়ে মতভেদ করেছেন। কেউ বলেছেন, এটি একজন ফেরেশতার নাম। এ মত তিনি আনেন ইবন উমার (রাঃ) থেকে: সিজিল্ল একজন ফেরেশতা। ইস্তিগফার যখন উপরে ওঠে, তিনি বলেন, এটাকে নূর হিসেবে লেখো। সুদ্দী থেকেও তিনি একই মত আনেন। ইবন কাসীর সুদ্দীর কথাটা আরও বিস্তারিত দেন। এই ফেরেশতা আমলনামার দায়িত্বে নিযুক্ত। মানুষ মারা গেলে তার আমলনামা তাঁর কাছে তুলে নেওয়া হয়। তিনি সেটা গুটিয়ে কিয়ামত পর্যন্ত উপরে রেখে দেন।"
          },
          {
            "en": "Others said as-sijill was a man who wrote for the Messenger of Allah ﷺ. At-Tabari gives it from Ibn Abbas through Abu al-Jawza: as-sijill was a scribe who used to write for the Messenger of Allah ﷺ. Ibn Kathir adds that Abu Dawud and an-Nasa'i transmitted it by this route. A third group said it is the sheet on which things are written. At-Tabari gives this from Ibn Abbas through Ali ibn Abi Talha, like the folding of the sheet over the writing, and from Mujahid by two chains: as-sijill, the sheet.",
            "bn": "অন্যরা বলেছেন, সিজিল্ল ছিলেন একজন মানুষ, যিনি রাসূলুল্লাহ ﷺ-এর জন্য লিখতেন। তাবারী এটা আনেন ইবন আব্বাস (রাঃ) থেকে, আবুল জাওযার সূত্রে: সিজিল্ল একজন লেখক, যিনি রাসূলুল্লাহ ﷺ-এর লেখার কাজ করতেন। ইবন কাসীর জানান, আবু দাঊদ ও নাসাঈ এই সূত্রেই বর্ণনাটি এনেছেন। তৃতীয় দলের মতে সিজিল্ল হলো সেই কাগজ, যাতে লেখা হয়। তাবারী এটা আনেন ইবন আব্বাস (রাঃ) থেকে আলী ইবন আবী তালহার সূত্রে: যেমন কাগজ গুটানো হয় তার লেখার উপর। মুজাহিদ থেকেও দুটি সূত্রে আনেন: সিজিল্ল মানে কাগজ।"
          },
          {
            "en": "Al-Baghawi presents the sheet as the view of the majority: Ibn Abbas, Mujahid and most scholars said the sijill is the sheet, folded over what is written on it. He names as-Suddi for the angel who writes the servants' deeds. He also gives the word's root: sijill comes from musajala, writing back and forth. Al-Qurtubi traces it further. The root is sajl, a large bucket: two men drawing water bucket for bucket were said to vie, saajala, and the word was then borrowed for an exchange of letters.",
            "bn": "বাগাভী কাগজের মতকে সংখ্যাগরিষ্ঠের মত হিসেবে তুলে ধরেন। ইবন আব্বাস (রাঃ), মুজাহিদ ও অধিকাংশ আলিম বলেছেন, সিজিল্ল হলো কাগজ, যা গুটানো হয় তাতে লেখা কথার উপর। ফেরেশতার মতের জন্য তিনি নাম নেন সুদ্দীর, যাঁর মতে এই ফেরেশতা বান্দাদের আমল লেখেন। শব্দটির মূলও তিনি দেখান: সিজিল্ল এসেছে মুসাজালা থেকে, মানে পরস্পর চিঠি লেখালেখি। কুরতুবী আরও গভীরে যান। মূল শব্দ সাজল, মানে বড় বালতি। দুজন লোক পাল্লা দিয়ে বালতি বালতি পানি তুললে বলা হতো সাজালা। পরে শব্দটি ধার নেওয়া হয় চিঠি আদান-প্রদানের অর্থে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing the Three Views",
          "bn": "তিন মতের ওজন"
        },
        "p": [
          {
            "en": "At-Tabari decides. The most correct view, he says, is that as-sijill here is the sheet, because that is the known meaning in the speech of the Arabs, and no scribe of our Prophet ﷺ is known to have been named as-Sijill, nor any angel by that name. Al-Qurtubi calls the scribe report from Ibn Abbas not strong, for the same reason: the Prophet's scribes are known, this name is not among them, and none of his Companions was called as-Sijill. He records the angel view without judging it.",
            "bn": "তাবারী রায় দেন। তাঁর মতে সবচেয়ে সঠিক কথা হলো, এখানে সিজিল্ল মানে কাগজ। কারণ আরবদের ভাষায় শব্দটির পরিচিত অর্থ এটাই। আর আমাদের নবী ﷺ-এর সিজিল্ল নামে কোনো লেখক ছিলেন বলে জানা যায় না, এ নামে কোনো ফেরেশতাও পরিচিত নন। কুরতুবীও ইবন আব্বাস (রাঃ) থেকে আসা লেখকের বর্ণনাকে মজবুত নয় বলেছেন, একই কারণে। নবী ﷺ-এর লেখকরা সুপরিচিত, তাঁদের মধ্যে এ নাম নেই, সাহাবীদের মধ্যেও সিজিল্ল নামে কেউ ছিলেন না। ফেরেশতার মতটি অবশ্য তিনি কোনো রায় ছাড়াই উল্লেখ করেছেন।"
          },
          {
            "en": "Ibn Kathir is the sharpest. He calls the report through Nafi' from Ibn Umar, that as-sijill was the Prophet's scribe, very munkar, and says it does not hold at all. The Ibn Abbas report transmitted by Abu Dawud and others, he says, does not hold either, and he wrote a separate treatise on it. He praises at-Tabari's refutation and concludes that what is sound from Ibn Abbas is that the sijill is the sheet. He lists the angel view without a ruling of its own, but his choice is the sheet.",
            "bn": "সবচেয়ে কড়া ইবন কাসীর। নাফি থেকে ইবন উমার (রাঃ)-এর সূত্রে আসা বর্ণনা, যাতে সিজিল্লকে নবী ﷺ-এর লেখক বলা হয়েছে, তাকে তিনি অত্যন্ত মুনকার বলেন। তাঁর ভাষায়, এটা একেবারেই টেকে না। আবু দাঊদ ও অন্যদের বর্ণিত ইবন আব্বাস (রাঃ)-এর বর্ণনাটিও টেকে না। এ হাদীস নিয়ে তিনি আলাদা একটি পুস্তিকাও লিখেছেন। তাবারীর খণ্ডনের তিনি প্রশংসা করেন, আর সিদ্ধান্ত টানেন যে ইবন আব্বাস (রাঃ) থেকে সহীহভাবে যা এসেছে তা হলো, সিজিল্ল মানে কাগজ। ফেরেশতার মতটি তিনি আলাদা কোনো রায় ছাড়াই উল্লেখ করেন, তবে তাঁর নিজের পছন্দ কাগজ।"
          },
          {
            "en": "If the sijill is a sheet, how is a sheet folded for the writing? At-Tabari raises the question himself and answers that the lam in lil-kitab means 'ala, over: like folding the sheet over what is written on it. Ibn Kathir reads kitab as maktub, what is written, and gives a parallel from 37:103, tallahu lil-jabin, he laid him on his forehead, where the same lam means on. Al-Baghawi notes the angel reading's grammar: for those who take that view, the lam is an extra particle, as in 27:72.",
            "bn": "সিজিল্ল যদি কাগজ হয়, তাহলে 'লেখার জন্য' কাগজ গুটানোর মানে কী? প্রশ্নটা তাবারী নিজেই তোলেন, আর উত্তর দেন: লিল-কিতাব কথাটির লাম এখানে আলা অর্থে, মানে 'উপর'। অর্থাৎ কাগজ গুটানো হয় তাতে লেখা কথার উপর। ইবন কাসীর কিতাব মানে করেন মাকতূব, অর্থাৎ যা লেখা হয়েছে। এর নজির দেন ৩৭:১০৩ থেকে: তাল্লাহু লিল-জাবীন, তিনি তাকে কপালের উপর শুইয়ে দিলেন। সেখানেও এই লাম 'উপর' অর্থে। বাগাভী ফেরেশতা-মতের ব্যাকরণও দেখান। যাঁরা সে মত নেন, তাঁদের কাছে লাম এখানে অতিরিক্ত অব্যয়, যেমন ২৭:৭২ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Variant Readings of the Fold",
          "bn": "গুটানোর পাঠভেদ"
        },
        "p": [
          {
            "en": "The words reached the reciters in more than a single form. The common reading is natwi, We fold, in the first-person plural of majesty. Abu Ja'far recited tutwa as-sama'u, the heaven will be folded, without naming who folds it, and al-Qurtubi lists Shayba ibn Nisah, al-A'raj and az-Zuhri with him. At-Tabari keeps natwi, because the authoritative reciters of the cities agree on it and the other reading stands apart from them.",
            "bn": "শব্দগুলো কারীদের কাছে একাধিক রূপে পৌঁছেছে। প্রচলিত পাঠ নাতবী, 'আমি গুটাব', মহিমার বহুবচনে। আবু জা'ফর পড়েছেন তুতওয়াস সামাউ, 'আকাশ গুটানো হবে', যে গুটাবে তার নাম না নিয়ে। কুরতুবী তাঁর সঙ্গে শাইবা ইবন নিসাহ, আ'রাজ ও যুহরীর নাম যোগ করেন। তাবারী নাতবী পাঠই রাখেন। কারণ বিভিন্ন শহরের নির্ভরযোগ্য কারীরা এ পাঠে একমত, আর ভিন্ন পাঠটি তাঁদের থেকে আলাদা হয়ে আছে।"
          },
          {
            "en": "The last word differs too. Al-Baghawi reports that Hamza, al-Kisa'i and Hafs from Asim read lil-kutub, plural, and the rest lil-kitab, singular. The Arabic printed above, in the reading of Hafs, has lil-kutub. At-Tabari preferred the singular: in his reading the sheet is folded over the writing it holds, and he saw no ground for a plural. Al-Qurtubi notes that the sentence closes at that word, and at-Tabari likewise ends the statement with the simile; a fresh statement begins with kama bada'na.",
            "bn": "শেষ শব্দেও পাঠভেদ আছে। বাগাভী জানান, হামযা, কিসাঈ এবং আসিম থেকে হাফস পড়েছেন লিল-কুতুব, বহুবচনে। বাকিরা পড়েছেন লিল-কিতাব, একবচনে। উপরে ছাপা আরবি পাঠ হাফসের রিওয়ায়াত অনুযায়ী, তাই সেখানে লিল-কুতুব। তাবারী একবচন পছন্দ করেছেন। তাঁর ব্যাখ্যায় কাগজ গুটানো হয় তার ভেতরের লেখার উপর, তাই বহুবচনের পক্ষে তিনি কোনো যুক্তি দেখেননি। কুরতুবী বলেন, বাক্য শেষ হয় ওই শব্দেই। তাবারীও বলেন, উপমাটির সঙ্গেই বক্তব্য শেষ। নতুন বক্তব্য শুরু হয় কামা বাদা'না থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Returned as First Made",
          "bn": "প্রথমবারের মতোই ফেরা"
        },
        "p": [
          {
            "en": "At-Tabari reads kama bada'na as a new statement about what Allah will do with His creation that Day. The kaf of kama belongs to nu'id, placed ahead of it, so the sense is: We will bring the creation back barefoot, naked and uncircumcised, as We began them the first time, in their mothers' wombs. He gives this from Mujahid and says a report from the Prophet ﷺ supports it. Al-Baghawi and al-Qurtubi read it the same way and set beside it 6:94: you have come to Us alone, as We created you the first time.",
            "bn": "তাবারী কামা বাদা'না থেকে পড়েন নতুন এক বক্তব্য হিসেবে, সেদিন আল্লাহ তাঁর সৃষ্টির সঙ্গে কী করবেন সে বিষয়ে। কামা-র কাফ যুক্ত নুঈদ ক্রিয়ার সঙ্গে, শুধু আগে চলে এসেছে। অর্থ তাই দাঁড়ায়: মায়ের গর্ভে প্রথমবার যেভাবে তাদের সৃষ্টি শুরু করেছিলাম, তেমনি খালি পায়ে, বস্ত্রহীন, খতনাহীন অবস্থায় তাদের ফিরিয়ে আনব। মুজাহিদ থেকে তিনি এই ব্যাখ্যা আনেন, আর বলেন নবী ﷺ-এর একটি বর্ণনা এর পক্ষে আছে। বাগাভী ও কুরতুবীও একই অর্থ নেন, আর পাশে রাখেন ৬:৯৪: তোমরা আমার কাছে একা একা এসেছ, যেমন প্রথমবার তোমাদের সৃষ্টি করেছিলাম।"
          },
          {
            "en": "As-Sa'di draws out the argument: as We began their creation when they were nothing, so We restore them after their death. A second reading is also on record. Through al-Awfi, Ibn Abbas is reported to have said: We destroy everything, as it was the first time. At-Tabari phrases this view as: as We were, with nothing besides Us, so We bring things back to nothing until nothing remains but Us. Al-Qurtubi gives both and judges the first view, the raising of the people, the more correct.",
            "bn": "সা'দী যুক্তিটা খুলে বলেন। তারা যখন কিছুই ছিল না, তখন যেভাবে তাদের সৃষ্টি শুরু করেছি, মৃত্যুর পর সেভাবেই তাদের আবার ফিরিয়ে আনব। আরেকটি ব্যাখ্যাও বর্ণিত আছে। আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে এসেছে: আমি সবকিছু ধ্বংস করে দেব, যেমন প্রথমবার ছিল। তাবারী এ মতটি এভাবে সাজান: আমি যেমন ছিলাম, আমি ছাড়া আর কিছুই ছিল না, তেমনি সবকিছুকে আবার শূন্যে ফিরিয়ে দেব, যতক্ষণ না আমি ছাড়া আর কিছু অবশিষ্ট থাকে। কুরতুবী দুটোই উল্লেখ করেন, তবে প্রথম মতটি, মানে মানুষের পুনরুত্থান, বেশি সঠিক বলে রায় দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Barefoot Before Allah",
          "bn": "আল্লাহর সামনে খালি পায়ে"
        },
        "p": [
          {
            "en": "Ibn Kathir notes that al-Bukhari placed the Prophet's ﷺ sermon at this verse in his book, and al-Qurtubi says Muslim has it too. The fetched page of Sahih al-Bukhari, no. 4740, gives it from Ibn Abbas: the Prophet ﷺ gave a sermon and said, \"You will be gathered to Allah barefoot, naked and uncircumcised: As We began the first creation, We will repeat it, a promise binding on Us; indeed, We will do it. Then the first to be clothed on the Day of Resurrection is Ibrahim.\"",
            "bn": "ইবন কাসীর জানান, বুখারী নবী ﷺ-এর এই খুতবাটি তাঁর গ্রন্থে এই আয়াতের কাছেই এনেছেন। কুরতুবী বলেন, মুসলিমেও এটি আছে। সহীহ বুখারীর ৪৭৪০ নম্বর হাদীসে ইবন আব্বাস (রাঃ) বর্ণনা করেন: নবী ﷺ খুতবা দিলেন এবং বললেন, \"তোমাদের আল্লাহর কাছে সমবেত করা হবে খালি পায়ে, বস্ত্রহীন ও খতনাহীন অবস্থায়: যেভাবে প্রথম সৃষ্টির সূচনা করেছি, সেভাবেই তা আবার করব। এ ওয়াদা পূরণ করা আমার দায়িত্ব, আমি তা করবই। তারপর কিয়ামতের দিন সবার আগে যাঁকে পোশাক পরানো হবে, তিনি ইবরাহীম।\""
          },
          {
            "en": "The sermon goes on: \"And men of my community will be brought and taken toward the left, and I will say: My Lord, my companions! It will be said: You do not know what they introduced after you. So I will say as the righteous servant said: And I was a witness over them as long as I remained among them, up to His words, Witness (5:117). Then it will be said: These never stopped turning back on their heels since you parted from them.\" The report names no one. It is a warning to every follower about what he adds after the Prophet ﷺ.",
            "bn": "খুতবা চলতে থাকে: \"আর আমার উম্মতের কিছু লোককে আনা হবে, তারপর তাদের বাঁ দিকে নিয়ে যাওয়া হবে। আমি বলব: হে রব, এরা তো আমার সঙ্গী! বলা হবে: আপনার পরে তারা কী কী নতুন জিনিস চালু করেছিল, আপনি জানেন না। তখন আমি তা-ই বলব, যা নেক বান্দা বলেছিলেন: যতদিন আমি তাদের মাঝে ছিলাম, ততদিন আমি তাদের উপর সাক্ষী ছিলাম, তাঁর বাণী 'সাক্ষী' পর্যন্ত (৫:১১৭)। তখন বলা হবে: আপনি তাদের ছেড়ে আসার পর থেকে এরা পেছনের দিকে ফিরে যেতেই থেকেছে।\" হাদীসটি কারও নাম নেয় না। এ এক সতর্কবাণী প্রত্যেক অনুসারীর জন্য, নবী ﷺ-এর পরে নিজে সে দ্বীনে কী যোগ করছে, তা নিয়ে।"
          },
          {
            "en": "A second report in the same book does not quote this verse, but it gives the scene a human question. The fetched page, no. 6527, has it from Aisha: the Messenger of Allah ﷺ said, \"You will be gathered barefoot, naked, uncircumcised.\" Aisha said: I said, Messenger of Allah, men and women looking at one another? He said: \"The matter will be too grave for that to concern them.\" The first creation was a newborn with nothing in its hands. The return is the same, and no one will have attention to spare.",
            "bn": "একই গ্রন্থের আরেকটি বর্ণনায় এ আয়াতের উদ্ধৃতি নেই, তবে দৃশ্যটিতে একটি মানবিক প্রশ্ন যোগ হয়েছে। ৬৫২৭ নম্বর হাদীসে আয়িশা (রাঃ) বর্ণনা করেন: রাসূলুল্লাহ ﷺ বললেন, \"তোমাদের সমবেত করা হবে খালি পায়ে, বস্ত্রহীন, খতনাহীন অবস্থায়।\" আয়িশা (রাঃ) বলেন, আমি বললাম, হে আল্লাহর রাসূল, পুরুষ আর নারীরা একে অপরের দিকে তাকাবে? তিনি বললেন, \"অবস্থা এত কঠিন হবে যে সেদিকে মন দেওয়ার মতো অবকাশ কারও থাকবে না।\" প্রথম সৃষ্টি ছিল খালি হাতের এক নবজাতক। ফেরাও হবে তেমনই, আর অন্যের দিকে তাকানোর ফুরসত কারও থাকবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise He Binds on Himself",
          "bn": "নিজের উপর বাঁধা ওয়াদা"
        },
        "p": [
          {
            "en": "Wa'dan 'alayna: a promise upon Us. Al-Qurtubi parses wa'dan as a verbal noun: We promised a promise whose fulfilment is upon Us, meaning the raising and the return. At-Tabari: We promised you this as a promise binding on Us, to keep what We promised. Ibn Kathir calls it certain, because it belongs to Allah's promise that is neither broken nor changed. For inna kunna fa'ilin, al-Qurtubi gives az-Zajjaj's sense, We are able to do whatever We will, and another, We will do what We promised, as in 73:18: His promise is ever fulfilled.",
            "bn": "ওয়া'দান আলাইনা: আমার উপর ওয়াদা। কুরতুবী ওয়া'দান শব্দটিকে ক্রিয়ামূল হিসেবে দেখেন। অর্থাৎ আমি এমন ওয়াদা করেছি, যা পূরণ করার দায় আমার উপর, আর সেটা হলো পুনরুত্থান ও ফিরিয়ে আনা। তাবারীর ভাষায়: এই ওয়াদা আমি তোমাদের দিয়েছি, আর ওয়াদা রক্ষা করা আমার উপর অবধারিত। ইবন কাসীর একে নিশ্চিত বলেন, কারণ এটা আল্লাহর সেই ওয়াদার অংশ যা ভাঙে না, বদলায়ও না। ইন্না কুন্না ফা'ইলীন কথাটির ব্যাখ্যায় কুরতুবী আনেন যাজ্জাজের মত: আমি যা চাই তা করতে সক্ষম। আরেক মত: আমি যা ওয়াদা করেছি তা করব, যেমন ৭৩:১৮ আয়াতে: তাঁর ওয়াদা পূর্ণ হবেই।"
          },
          {
            "en": "As-Sa'di grounds it in His perfect power: nothing can hold out against Him. At-Tabari closes his comment by turning to the listeners: it has already gone ahead in Our judgement and decree, it will surely happen, so get ready and prepare. The heaven will be folded like a written sheet, and each person will return as he came. The record still open is the part a person can still write, and the time to write it is now.",
            "bn": "সা'দী এর ভিত্তি দেখান আল্লাহর পরিপূর্ণ ক্ষমতায়: কোনো কিছুই তাঁকে ঠেকাতে পারে না। তাবারী তাঁর আলোচনা শেষ করেন শ্রোতাদের দিকে ফিরে। এটা আমার হুকুম আর ফয়সালায় আগেই স্থির হয়ে আছে, ঘটবেই। তাই প্রস্তুত হও, তৈরি থাকো। আকাশ গুটানো হবে লিখিত কাগজের মতো, আর প্রত্যেকে ফিরবে যেভাবে এসেছিল। আমলনামা এখনো খোলা। এর যে অংশ মানুষ নিজে লিখতে পারে, সেটা লেখার সময় এখনই।"
          }
        ]
      }
    ]
  },
  "21:105": {
    "sections": [
      {
        "h": {
          "en": "A Sentence Already Written",
          "bn": "লিখে রাখা এক ফয়সালা"
        },
        "p": [
          {
            "en": "The sūrah has just described the Day the heaven is folded like a sheet of records (21:104). Then comes this line: wa-laqad katabnā, and We have already written. Ibn Kathir reads the perfect tense as its own argument. What is fixed here, he says, is set down in the books of divine law and of divine decree alike, so it will come to pass without fail. The promise is not a hope offered to the pious; it is a matter already entered into the record before the world was made, and stated as certain rather than wished for.",
            "bn": "সূরাটি এইমাত্র সেই দিনের কথা বলেছে, যেদিন আকাশকে গুটিয়ে নেওয়া হবে, যেভাবে দলিলের কাগজ গুটিয়ে রাখা হয় (২১:১০৪)। এর পরপরই আসে এই লাইন: ওয়া লাক্বাদ কাতাবনা, আমি আগেই লিখে রেখেছি। ইবন কাসীর অতীত কালের এই ক্রিয়াটিকেই একটা দলিল হিসেবে দেখেন। তাঁর কথায়, এখানে যা স্থির হলো তা লেখা আছে শরীয়তের কিতাবেও, তাকদীরের কিতাবেও; তাই তা ঘটবেই, এর কোনো নড়চড় হবে না। এ কোনো নেককার লোকের সামনে ঝুলিয়ে দেওয়া আশা নয়। এ হলো দুনিয়া সৃষ্টির আগেই খাতায় তুলে রাখা এক পাকা ফয়সালা, যা বলা হয়েছে নিশ্চিত কথা হিসেবে, কামনা হিসেবে নয়।"
          },
          {
            "en": "That certainty is the easy part. The words that carry it are harder. We have written fī l-zabūr, in the Zabūr, min baʿdi l-dhikr, after the Dhikr, that al-arḍ, the land, is inherited by ʿibādī l-ṣāliḥūn, My righteous servants. Every noun here has been disputed. What is the Zabūr, and what is the Dhikr it comes after? Is the land this earth or the Garden? At-Tabari and al-Qurtubi preserve the arguments rather than flatten them, and reading the verse well means holding the disagreements open, not choosing quickly.",
            "bn": "নিশ্চয়তার অংশটুকুই সহজ। কঠিন হলো সেই শব্দগুলো, যেগুলো এই নিশ্চয়তা বহন করছে। আল্লাহ বলছেন, আমি যাবূরে (ফিল-যাবূর) জিকিরের পরে (মিন বাদিয-যিকর) লিখে দিয়েছি যে জমিনের (আল-আরদ) উত্তরাধিকারী হবে আমার সৎকর্মশীল বান্দারা (ইবাদিয়াস-সালিহূন)। এখানে প্রতিটি শব্দ নিয়েই মতভেদ আছে। যাবূর কী, আর যে জিকিরের পরে তা এসেছে, সেই জিকিরই বা কী? জমিন বলতে কি এই পৃথিবী, নাকি জান্নাত? তাবারী ও কুরতুবী মতগুলোকে মিলিয়ে এক করে ফেলেননি, যুক্তিগুলো যেমন ছিল তেমনই ধরে রেখেছেন। আয়াতটা ভালোভাবে বুঝতে হলে মতভেদগুলো খোলা রাখতে হয়, তাড়াহুড়ো করে একটা বেছে নিলে চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Book, Which Reminder",
          "bn": "কোন কিতাব, কোন জিকির"
        },
        "p": [
          {
            "en": "One group ties the words to named scriptures. Ibn Kathir reports from Ibn ʿAbbās, ash-Shaʿbī, al-Ḥasan and Qatāda that the Zabūr is what was revealed to Dāwūd (AS) and the Dhikr is the Torah of Mūsā (AS); al-Baghawi and at-Tabari carry ash-Shaʿbī's version in the same terms. On this reading the verse means that the promise about the righteous stood written in David's Psalms, given after the earlier Torah. Al-Qurtubi adds a second version from Ibn ʿAbbās: the Zabūr is the scriptures sent after Mūsā, the Dhikr the Torah revealed to him.",
            "bn": "একদল আলিম শব্দগুলোকে নির্দিষ্ট কিতাবের সঙ্গে মেলান। ইবন কাসীর ইবন আব্বাস, শাবী, হাসান ও কাতাদাহ থেকে বর্ণনা করেন: যাবূর হলো দাঊদ (আঃ)-এর ওপর নাজিল হওয়া কিতাব, আর জিকির হলো মূসা (আঃ)-এর তাওরাত। বাগাভী ও তাবারীও শাবীর এই বর্ণনা প্রায় একই ভাষায় এনেছেন। এ ব্যাখ্যায় আয়াতের অর্থ দাঁড়ায়: সৎকর্মশীলদের নিয়ে ওয়াদাটা লেখা ছিল দাঊদের যাবূরে, যা এসেছে আগের তাওরাতের পরে। কুরতুবী ইবন আব্বাস থেকে আরেকটি বর্ণনা যোগ করেন: যাবূর মানে মূসার পরে নাজিল হওয়া কিতাবগুলো, আর জিকির মানে তাঁর ওপর নাজিল হওয়া তাওরাত।"
          },
          {
            "en": "A second group widens the Zabūr past any single book. Saʿīd ibn Jubayr, questioned by al-Aʿmash, said the Zabūr is the Torah, the Injīl and the Qur'an together, and the Dhikr is that which is in heaven. Mujāhid glosses the Zabūr simply as the Book and the Dhikr as the Umm al-Kitāb, the Mother of the Book with Allah. Ibn Zayd agrees: the Zabūr is the scriptures sent down to the prophets, the Dhikr the record in which things are written beforehand. As-Saʿdi and the Muyassar follow this line.",
            "bn": "আরেক দল যাবূরকে কোনো একটি কিতাবে সীমাবদ্ধ রাখেন না। আমাশ জিজ্ঞেস করলে সাঈদ ইবন জুবাইর বলেন, যাবূর মানে তাওরাত, ইনজীল ও কুরআন মিলিয়ে, আর জিকির মানে যা আসমানে আছে। মুজাহিদ যাবূরের অর্থ করেন সোজা 'কিতাব', আর জিকিরের অর্থ করেন উম্মুল কিতাব, আল্লাহর কাছে রাখা মূল কিতাব। ইবন যায়দও একমত: যাবূর হলো নবীদের ওপর নাজিল হওয়া কিতাবগুলো, আর জিকির সেই খাতা, যেখানে সবকিছু আগে থেকেই লেখা থাকে। সাদী ও মুয়াসসারও এই মতই অনুসরণ করেন।"
          },
          {
            "en": "Still narrower readings sit alongside these. Zayd ibn Aslam calls the Dhikr the First Book; ath-Thawrī names it the Preserved Tablet, al-Lawḥ al-Maḥfūẓ. Ad-Ḍaḥḥāk, in al-Baghawi, makes the Dhikr the Torah and the Zabūr the books sent after it, while a further report from Ibn ʿAbbās in Ibn Kathir simply calls the Zabūr the Qur'an. The commentators do not converge, and none of these readings treats the matter as settled. What they share is only that the promise was inscribed, in scripture and before it, more than once.",
            "bn": "এর পাশাপাশি আরও সুনির্দিষ্ট কিছু ব্যাখ্যাও আছে। যায়দ ইবন আসলাম জিকিরকে বলেন প্রথম কিতাব; সাওরী বলেন লাওহে মাহফূয, সংরক্ষিত ফলক। বাগাভীর বর্ণনায় দাহহাক জিকির বলতে তাওরাত আর যাবূর বলতে তার পরের কিতাবগুলো বোঝেন। আবার ইবন কাসীরে ইবন আব্বাস থেকে আরেক বর্ণনায় যাবূর মানে সোজা কুরআন। তাফসীরকারেরা এক মতে পৌঁছাননি, আর এর কোনো ব্যাখ্যাই বিষয়টাকে মীমাংসিত বলে ধরে না। সবার মিল শুধু এক জায়গায়: ওয়াদাটা লেখা হয়েছিল একাধিকবার, কিতাবে, এবং কিতাবেরও আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "How at-Tabari Chose",
          "bn": "তাবারী যেভাবে বেছে নেন"
        },
        "p": [
          {
            "en": "At-Tabari does take a side, and gives his grounds. He prefers the reading of Saʿīd ibn Jubayr and Mujāhid: We have written in the books, after the Umm al-Kitāb in which Allah recorded all that would be before He created the heavens and the earth. His argument is linguistic. Zabūr means simply a written book, from zabartu, I wrote; and every scripture Allah sent to a prophet can be called a dhikr. So the definite article on al-Dhikr must point to one particular Reminder the first hearers already knew — the Mother of the Book.",
            "bn": "তবে তাবারী ঠিকই একটা পক্ষ নেন, আর তার কারণও দেখান। তিনি সাঈদ ইবন জুবাইর ও মুজাহিদের ব্যাখ্যাকেই অগ্রাধিকার দেন: আমি কিতাবগুলোতে লিখেছি উম্মুল কিতাবের পরে, যেখানে আল্লাহ আসমান-জমিন সৃষ্টির আগেই যা কিছু হবে সব লিখে রেখেছেন। তাঁর যুক্তি ভাষাগত। যাবূর মানে নিছক লেখা কিতাব; শব্দটা এসেছে যাবারতু থেকে, অর্থাৎ আমি লিখলাম। আর আল্লাহ কোনো নবীর কাছে যে কিতাবই পাঠিয়েছেন, তাকেই জিকির বলা চলে। তাই আল-যিকর শব্দের আলিফ-লামই বলে দেয়, এখানে একটি নির্দিষ্ট জিকিরের কথা, যা প্রথম শ্রোতারা আগে থেকেই চিনত। সেটি উম্মুল কিতাব।"
          },
          {
            "en": "He presses the point with a case: were the definite Dhikr some revealed book, the Torah would have no better claim to it than the scrolls of Ibrāhīm (AS), which came before Dāwūd's Zabūr. Only the Mother of the Book stands uniquely above them all. Ibn Kathir notes that Ibn Jarīr — at-Tabari himself — settled on this view. The disagreement is real, but it is worth seeing what even the rival readings hold in common: the promise predates its parchment, written first where nothing gets revised.",
            "bn": "একটা উদাহরণ দিয়ে তিনি কথাটা আরও পাকা করেন: নির্দিষ্ট জিকির যদি কোনো নাজিল হওয়া কিতাব হতো, তবে এই নামের দাবিদার হিসেবে তাওরাত ইবরাহীম (আঃ)-এর সহীফার চেয়ে এগিয়ে থাকত না, কারণ সেগুলোও দাঊদের যাবূরের আগের। সবার ওপরে অনন্য কেবল উম্মুল কিতাব। ইবন কাসীর জানান, ইবন জারীর, অর্থাৎ তাবারী নিজে, এই মতেই স্থির হয়েছিলেন। মতভেদটা সত্যি, তবু দেখার মতো যে বিপরীত ব্যাখ্যাগুলোও এক জায়গায় মেলে: ওয়াদাটা কাগজে আসার আগে থেকেই ছিল, প্রথমে লেখা হয়েছিল এমন জায়গায়, যেখানে কিছুই আর বদলায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Earth or Paradise",
          "bn": "পৃথিবী নাকি জান্নাত"
        },
        "p": [
          {
            "en": "The second dispute is over al-arḍ, the land. Many read it as the land of Paradise. Al-Qurtubi calls this the best of what has been said, citing Saʿīd ibn Jubayr, and gives a clean reason: the earth of this world has already been inherited by the righteous and unrighteous alike, so a land promised to the righteous alone must be another land. As-Saʿdi and al-Baghawi read arḍ al-jannah in the same way, and identify the servants as those who kept Allah's commands and shunned what He forbade.",
            "bn": "দ্বিতীয় মতভেদ আল-আরদ, অর্থাৎ জমিন শব্দটি নিয়ে। অনেকে একে জান্নাতের জমিন বলে বোঝেন। সাঈদ ইবন জুবাইরের বক্তব্য উদ্ধৃত করে কুরতুবী একে সবচেয়ে ভালো ব্যাখ্যা বলেছেন, আর একটা পরিষ্কার কারণও দিয়েছেন: দুনিয়ার এই জমিনের উত্তরাধিকার তো সৎ-অসৎ সবাই পেয়ে এসেছে। কাজেই শুধু সৎকর্মশীলদের জন্য যে জমিনের ওয়াদা, তা নিশ্চয়ই অন্য কোনো জমিন। সাদী ও বাগাভীও একে আরদুল জান্নাহ, অর্থাৎ জান্নাতের জমিন বলেই বুঝেছেন। তাঁদের মতে বান্দা বলতে তারা, যারা আল্লাহর হুকুম মেনেছে আর তাঁর নিষেধ থেকে দূরে থেকেছে।"
          },
          {
            "en": "Maʿārif al-Qur'ān goes further, saying the commentators agree the land here is Paradise, and reports the reading from Ibn ʿAbbās, Mujāhid, Ibn Jubayr, ʿIkrima, as-Suddī and Abū al-ʿĀliya. It offers two supports. A companion verse has the people of the Garden say, and has bequeathed to us the land, to dwell in Paradise where we will (39:74). And the promise falls just after the mention of the Resurrection; once the Day has come, there is no earth of this world left to inherit, only the land of the Garden.",
            "bn": "মাআরিফুল কুরআন আরও এক ধাপ এগিয়ে বলে, তাফসীরকারেরা একমত যে এখানে জমিন মানে জান্নাত। আর এই ব্যাখ্যা বর্ণনা করে ইবন আব্বাস, মুজাহিদ, ইবন জুবাইর, ইকরিমা, সুদ্দী ও আবুল আলিয়া থেকে। এর পক্ষে দলিল দুটি। এক, আরেকটি আয়াতে জান্নাতবাসীরা বলে: তিনি আমাদের এই জমিনের উত্তরাধিকারী বানিয়েছেন, জান্নাতে যেখানে খুশি আমরা থাকব (৩৯:৭৪)। দুই, ওয়াদাটা এসেছে কিয়ামতের উল্লেখের ঠিক পরে; সেই দিন এসে গেলে উত্তরাধিকার পাওয়ার মতো দুনিয়ার কোনো জমিন আর থাকে না, থাকে কেবল জান্নাতের জমিন।"
          },
          {
            "en": "Yet the earthly reading is not abandoned. Another report from Ibn ʿAbbās, in Maʿārif, takes the land to mean land as such — this world's and Paradise's both — since the Qur'an elsewhere promises the believing righteous succession on earth. At-Tabari records still other views he does not adopt: that it is the earth Allah gives believers in this life, that it means the Children of Israel whom Allah settled after their weakness, and, from Ibn ʿAbbās through ʿAlī ibn Abī Ṭalḥa, that it is the lands of the disbelieving nations the Muslim community would come to hold.",
            "bn": "তবু দুনিয়ার জমিন অর্থে বোঝার মতটি বাদ পড়েনি। মাআরিফে ইবন আব্বাস থেকে আরেক বর্ণনায় জমিন মানে জমিনই, দুনিয়ার জমিন আর জান্নাতের জমিন দুটোই, কারণ কুরআন অন্যত্র ঈমানদার সৎকর্মশীলদের জমিনে খিলাফতের ওয়াদা দিয়েছে। তাবারী আরও কিছু মত উল্লেখ করেন, যেগুলো তিনি নিজে গ্রহণ করেননি: এটা সেই জমিন, যা আল্লাহ দুনিয়াতেই ঈমানদারদের দেন; এখানে বনী ইসরাঈলের কথা বলা হয়েছে, দুর্বল অবস্থার পর আল্লাহ যাদের প্রতিষ্ঠা দিয়েছিলেন; আর আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস থেকে, এটা কাফির জাতিগুলোর জমিন, যা পরে মুসলিম উম্মাহর অধিকারে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "My Righteous Servants",
          "bn": "আমার সৎকর্মশীল বান্দা"
        },
        "p": [
          {
            "en": "Whatever the land, the heirs are named the same way: ʿibādī l-ṣāliḥūn, My righteous servants. As-Saʿdi defines them as those who carried out what they were commanded and kept away from what they were forbidden — the doers whom Allah brings into His gardens. The Muyassar reads them as the community of Muḥammad ﷺ, and al-Qurtubi says most commentators take the righteous servants to mean that community. The possessive is not incidental: they are His before they are righteous, servants Allah claims as His own.",
            "bn": "জমিন যা-ই হোক, উত্তরাধিকারীদের পরিচয় একই: ইবাদিয়াস-সালিহূন, আমার সৎকর্মশীল বান্দারা। সাদীর সংজ্ঞায় তারা সেই লোক, যারা আদেশ পালন করেছে আর নিষেধ থেকে দূরে থেকেছে; এই আমলকারীদেরই আল্লাহ তাঁর জান্নাতে প্রবেশ করান। মুয়াসসারের মতে তারা মুহাম্মাদ ﷺ-এর উম্মাহ, আর কুরতুবী বলেন, অধিকাংশ তাফসীরকার সৎকর্মশীল বান্দা বলতে এই উম্মাহকেই বোঝেন। 'আমার' শব্দটা এমনি আসেনি। সৎ হওয়ার আগেও তারা তাঁরই; আল্লাহ নিজে তাদের আপন বান্দা বলে দাবি করেন।"
          },
          {
            "en": "That claim is worth weighing. The verse hands the inheritance to a described character, not to a bloodline or a badge — the ṣāliḥ is known by obeying and abstaining, as as-Saʿdi spells out, and al-Qurtubi's majority reading of the Muslim community assumes a community living that way. Nothing in these commentaries lets anyone read himself into the promise by name alone. The heir is defined by what he does before Allah, which means the promise is at once wide open and strictly conditioned.",
            "bn": "এই দাবিটা ভেবে দেখার মতো। আয়াতটি উত্তরাধিকার দেয় নির্দিষ্ট গুণের মানুষকে, কোনো বংশ বা তকমাকে নয়। সাদী যেমন খুলে বলেছেন, সালিহ চেনা যায় হুকুম মানা আর নিষেধ এড়িয়ে চলা দিয়ে। কুরতুবী অধিকাংশের যে মত আনেন, তাতে বান্দা মানে মুসলিম উম্মাহ, তবে এমন উম্মাহ, যারা এভাবেই চলে। এই তাফসীরগুলোর কোথাও এমন সুযোগ নেই যে কেউ শুধু নামের জোরে নিজেকে ওয়াদার ভেতর ধরে নেবে। উত্তরাধিকারী চেনা যায় আল্লাহর সামনে তার আমল দিয়ে। তাই ওয়াদাটা একই সঙ্গে সবার জন্য খোলা, আবার কড়া শর্তে বাঁধা।"
          }
        ]
      },
      {
        "h": {
          "en": "Promises Across the Book",
          "bn": "কুরআনজুড়ে একই ওয়াদা"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the verse among a chain of like promises, and the parallels shape how it is heard. Surely the earth is Allah's; He gives it in heritage to whom He wills of His servants, and the good end is for the God-fearing (7:128). Surely We will help Our messengers and those who believe, in the life of this world and on the Day the witnesses arise (40:51). Allah has promised those who believe and do righteous deeds that He will make them successors in the land (24:55).",
            "bn": "ইবন কাসীর আয়াতটাকে রাখেন একই রকম আরও কয়েকটি ওয়াদার পাশে, আর এই মিলগুলো থেকেই বোঝা যায় আয়াতটা কোন সুরে শুনতে হবে। নিশ্চয়ই জমিন আল্লাহর; তিনি তাঁর বান্দাদের মধ্যে যাকে ইচ্ছা এর উত্তরাধিকার দেন, আর শুভ পরিণাম মুত্তাকীদের (৭:১২৮)। নিশ্চয়ই আমি আমার রাসূলদের ও ঈমানদারদের সাহায্য করব দুনিয়ার জীবনে এবং যেদিন সাক্ষীরা দাঁড়াবে (৪০:৫১)। যারা ঈমান আনে ও নেক আমল করে, আল্লাহ তাদের ওয়াদা দিয়েছেন যে তিনি তাদের জমিনে খলীফা বানাবেন (২৪:৫৫)।"
          },
          {
            "en": "As-Saʿdi draws these in to open a second possibility beside Paradise: that the verse also promises istikhlāf, the settling of the righteous in authority on earth, exactly as 24:55 pledges. Read this way, the two meanings are not rivals. The righteous are given to inherit a share of the earth as a foretaste and the Garden as the fulfilment. Ibn Kathir puts both together plainly — the blessed inherit the earth in this world and the next — so the reader is not forced to choose between a promise for history and a promise for eternity.",
            "bn": "সাদী এই আয়াতগুলো টেনে এনে জান্নাতের পাশাপাশি আরেকটি সম্ভাবনার দরজা খোলেন: আয়াতটি ইসতিখলাফেরও ওয়াদা হতে পারে, অর্থাৎ সৎকর্মশীলদের জমিনে কর্তৃত্বে প্রতিষ্ঠা দেওয়া, ঠিক যেমন ২৪:৫৫-এ ওয়াদা করা হয়েছে। এভাবে পড়লে দুটি অর্থের মধ্যে কোনো বিরোধ থাকে না। দুনিয়ায় জমিনের একটা অংশ তাদের জন্য আগাম স্বাদ, আর জান্নাত সেই ওয়াদার পূর্ণতা। ইবন কাসীর দুটোকেই সোজাসুজি একসঙ্গে বলেছেন: নেক বান্দারা দুনিয়াতেও জমিনের উত্তরাধিকারী, আখিরাতেও। তাই পাঠককে ইতিহাসের ওয়াদা আর চিরকালের ওয়াদার মধ্যে একটা বেছে নিতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Portrait of the Righteous",
          "bn": "সৎ বান্দার ছবি"
        },
        "p": [
          {
            "en": "One thing the sources do not offer is a Prophetic ḥadīth tied to this verse. None of the commentaries consulted attaches a sound narration to 21:105; what they cite is the testimony of Companions and their students and a web of cross-references within the Qur'an itself. That absence is worth stating rather than papering over. The verse does not need a report to establish it; the Qur'an is establishing something the commentators say was already written in every prior book and in the record above them.",
            "bn": "একটা জিনিস সূত্রগুলোতে নেই: এই আয়াতের সঙ্গে যুক্ত রাসূলের কোনো হাদিস। যেসব তাফসীর দেখা হয়েছে, তার একটিও ২১:১০৫-এর সঙ্গে কোনো সহীহ বর্ণনা জোড়ে না। সেখানে আছে সাহাবা ও তাবিঈদের বক্তব্য, আর কুরআনেরই নানা আয়াতের পারস্পরিক যোগসূত্র। এই না-থাকাটা চেপে না গিয়ে খোলাখুলি বলে দেওয়াই ভালো। আয়াতটি প্রতিষ্ঠা করতে কোনো বর্ণনার দরকার নেই। কুরআন এখানে এমন একটি সত্য প্রতিষ্ঠা করছে, তাফসীরকারদের মতে যা আগের প্রতিটি কিতাবে এবং সেগুলোর ওপরের খাতায় আগেই লেখা ছিল।"
          },
          {
            "en": "For a picture of the righteous servants, one sound ḥadīth speaks well, though it is general and not tied to this verse. Abū Hurayra reports that the Prophet ﷺ named seven whom Allah shades on the Day when there is no shade but His: a just ruler, a youth raised worshipping his Lord, a man whose heart clings to the mosques, two who love each other for Allah, a man who refuses a woman of rank and beauty saying he fears Allah, one whose charity is so secret his left hand does not know, and one who weeps remembering Allah alone (Bukhari 660).",
            "bn": "সৎকর্মশীল বান্দার চেহারা কেমন, তা একটি সহীহ হাদিসে সুন্দরভাবে ফুটে উঠেছে, যদিও হাদিসটি সাধারণ, এই আয়াতের সঙ্গে সরাসরি যুক্ত নয়। আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ সাত শ্রেণির মানুষের কথা বলেছেন, যাদের আল্লাহ সেই দিন তাঁর ছায়া দেবেন, যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না: ন্যায়পরায়ণ শাসক; যে যুবক রবের ইবাদতে বেড়ে উঠেছে; যার মন মসজিদের সঙ্গে লেগে থাকে; যে দুজন আল্লাহর জন্য একে অপরকে ভালোবাসে; যাকে সম্ভ্রান্ত সুন্দরী নারী ডাকলে সে বলে, 'আমি আল্লাহকে ভয় করি'; যে এত গোপনে দান করে যে তার বাঁ হাত জানে না ডান হাত কী দিল; আর যে নির্জনে আল্লাহকে স্মরণ করে চোখের পানি ফেলে (বুখারী ৬৬০)।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise, Not a Weapon",
          "bn": "ওয়াদা, অস্ত্র নয়"
        },
        "p": [
          {
            "en": "One reading of the land — the lands of disbelieving nations passing to the Muslim community — can be pulled toward triumphalism, so a caveat belongs here. The verse describes a decree of Allah about who finally inherits; it licenses nothing against any living person or community, and grounds no claim of one people's right to another's home. The heirs it names are defined by righteousness, not by conquest or lineage, and every commentator who read it of this world still tied the inheritance to obeying Allah, not to force.",
            "bn": "জমিনের একটা ব্যাখ্যা হলো, কাফির জাতিগুলোর জমিন মুসলিম উম্মাহর হাতে আসবে। এই ব্যাখ্যাকে সহজেই বিজয়ের অহংকারের দিকে টেনে নেওয়া যায়, তাই এখানে একটু সতর্ক থাকা দরকার। আয়াতটি আল্লাহর একটি ফয়সালার কথা বলে: শেষ পর্যন্ত উত্তরাধিকার কে পাবে। এটা জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না, আর এক জাতিকে অন্য জাতির ঘরবাড়ির ওপর কোনো অধিকারও দেয় না। আয়াতে যাদের উত্তরাধিকারী বলা হয়েছে, তাদের পরিচয় সৎকর্মে, বিজয় বা বংশে নয়। যে তাফসীরকারেরা একে দুনিয়ার জমিন বুঝেছেন, তাঁরাও উত্তরাধিকারকে বেঁধেছেন আল্লাহর আনুগত্যের সঙ্গে, শক্তির সঙ্গে নয়।"
          },
          {
            "en": "What is left for the reader is quieter than a map of the future. The line comes near the close of a sūrah crowded with people who thought power was theirs to keep, and it answers them with a sentence written before power existed. The righteous inherit — the land, the Garden, or both — because Allah wrote it, not because they seized it. So the task is not to secure the inheritance but to become the kind of servant it was written for, and to trust the record on the days the world seems to be running the other way.",
            "bn": "শেষে পাঠকের হাতে যা থাকে, তা ভবিষ্যতের কোনো মানচিত্র নয়, তার চেয়ে অনেক শান্ত কিছু। সূরাটি ভরা এমন সব মানুষের কথায়, যারা ভেবেছিল ক্ষমতা চিরকাল তাদের হাতেই থাকবে। এই লাইন দিয়ে সূরা তার শেষ প্রান্তে এসে তাদের জবাব দেয় এমন এক বাক্যে, যা লেখা হয়েছিল ক্ষমতার জন্মেরও আগে। সৎকর্মশীলরা উত্তরাধিকার পায়, জমিন হোক, জান্নাত হোক বা দুটোই, কারণ আল্লাহ তা লিখে রেখেছেন; তারা ছিনিয়ে নিয়েছে বলে নয়। তাই আমাদের কাজ উত্তরাধিকার দখল করা নয়, বরং সেই বান্দা হয়ে ওঠা, যাদের জন্য তা লেখা হয়েছে। আর যেদিন মনে হয় দুনিয়া উল্টো দিকে ছুটছে, সেদিনও সেই লেখার ওপর ভরসা রাখা।"
          }
        ]
      }
    ]
  },
  "21:107": {
    "sections": [
      {
        "h": {
          "en": "From the Message to the Messenger",
          "bn": "বাণী থেকে বাণীবাহকের দিকে"
        },
        "p": [
          {
            "en": "The verses just before it speak of a book and a promise. In 21:105 Allah says He has written that His righteous servants will inherit the land, and in 21:106 that in this there is a plain message for a people who worship. Ibn Kathir explains the second: in this Qur'an revealed to Muhammad ﷺ there is a message that benefits and suffices people who worship Allah in the way He has prescribed and loves. As-Sa'di marks the turn that follows: then Allah praised His Messenger, who came with the Qur'an.",
            "bn": "ঠিক আগের আয়াতগুলোতে কথা চলছিল এক কিতাব আর এক ওয়াদা নিয়ে। ২১:১০৫ আয়াতে আল্লাহ জানান, তিনি লিখে রেখেছেন যে তাঁর সৎকর্মশীল বান্দারাই জমিনের উত্তরাধিকারী হবে। ২১:১০৬ আয়াতে বলেন, এতে ইবাদতকারী লোকদের জন্য রয়েছে স্পষ্ট বার্তা। ইবন কাসীর দ্বিতীয়টির ব্যাখ্যা দেন এভাবে: মুহাম্মাদ ﷺ-এর উপর নাযিল হওয়া এই কুরআনে এমন বার্তা আছে, যা আল্লাহর দেখানো ও পছন্দের পথে ইবাদতকারীদের উপকার দেয় এবং তাদের জন্য যথেষ্ট। এরপর যে মোড় আসে, সা'দী তা চিহ্নিত করেন: তারপর আল্লাহ প্রশংসা করলেন তাঁর রাসূলের, যিনি কুরআন নিয়ে এসেছেন।"
          },
          {
            "en": "The praise takes five Arabic words: wa ma arsalnaka illa rahmatan lil-'alamin, and We have not sent you except as a mercy to the worlds. The sentence is a negation closed by an exception, not... except, so it gives the whole sending a single description. At-Tabari paraphrases it as Allah speaking to His Prophet: We did not send you, O Muhammad, to Our creation except as a mercy to those of My creation to whom I sent you. His paraphrase already holds the question the rest of this article follows: who exactly are the ones he was sent to, and how does the mercy reach each of them?",
            "bn": "প্রশংসাটুকু মাত্র পাঁচটি আরবি শব্দে: ওয়া মা আরসালনাকা ইল্লা রাহমাতাল লিল-আলামীন, আর আমি তোমাকে বিশ্ববাসীর জন্য রহমত ছাড়া অন্য কিছু করে পাঠাইনি। বাক্যটি শুরু হয় 'না' দিয়ে, শেষ হয় 'ছাড়া' দিয়ে। ফলে গোটা প্রেরণের একটিই পরিচয় দাঁড়ায়। তাবারী একে আল্লাহর মুখে তাঁর নবীর প্রতি সম্বোধন হিসেবে খুলে বলেন: হে মুহাম্মাদ, আমার সৃষ্টির কাছে তোমাকে পাঠিয়েছি কেবল এজন্য যে, আমার সৃষ্টির মধ্যে যাদের কাছে তোমাকে পাঠিয়েছি, তুমি তাদের জন্য রহমত। এই ব্যাখ্যার ভেতরেই সেই প্রশ্ন লুকিয়ে আছে, যা নিয়ে এ লেখা সামনে এগোবে। ঠিক কারা সেই মানুষ, যাদের কাছে তাঁকে পাঠানো হয়েছে? আর রহমত তাদের প্রত্যেকের কাছে পৌঁছায় কীভাবে?"
          }
        ]
      },
      {
        "h": {
          "en": "A Person Who Is Mercy",
          "bn": "যিনি নিজেই রহমত"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as a statement about the Prophet ﷺ himself: Allah made Muhammad a mercy to the worlds, meaning He sent him as a mercy to all of them. As-Sa'di puts it in one phrase: he is Allah's mercy, given as a gift to His servants. Al-Baghawi, reporting Ibn 'Abbas (RA), says of whoever believes that he is a mercy to him. In each of these the mercy is not only something he carried; it is what he is. None of the commentaries fetched for this verse takes the grammar of rahmatan further than that.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন সরাসরি নবী ﷺ-এর পরিচয় হিসেবে: আল্লাহ মুহাম্মাদকে বিশ্ববাসীর জন্য রহমত বানিয়েছেন, অর্থাৎ তাদের সবার জন্য রহমত করে পাঠিয়েছেন। সা'দী একই কথা বলেন এক কথায়: তিনি আল্লাহর রহমত, বান্দাদের জন্য উপহার হিসেবে পাঠানো। বাগাভী ইবন আব্বাস (রাঃ)-এর বরাতে বলেন, যে ঈমান আনে, তিনি তার জন্য রহমত। তিনজনের কথাতেই রহমত কেবল এমন কিছু নয় যা তিনি বয়ে এনেছেন। রহমত তাঁর নিজেরই পরিচয়। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর 'রাহমাতান' শব্দের ব্যাকরণ নিয়ে এর বেশি আলোচনায় যায়নি।"
          },
          {
            "en": "As-Sa'di's phrase echoes words that several commentaries quote as the Prophet's ﷺ own: innama ana rahmatun muhdat, I am only a mercy given as a gift. Al-Baghawi cites it without a chain, and Ma'arif al-Qur'an cites it through Ibn 'Asakir from Abu Hurayrah (RA). Ibn Kathir, who sets out the chains, records a problem with them. Ibrahim al-Harbi said that others narrated it from Waki' without naming Abu Hurayrah, and al-Bukhari, asked about the report, said that Hafs ibn Ghiyath had it mursal, that is, without the Companion's name in the chain.",
            "bn": "সা'দীর কথাটি এমন এক বাক্যের প্রতিধ্বনি, যা কয়েকটি তাফসীর নবী ﷺ-এর নিজের কথা হিসেবে উদ্ধৃত করে: ইন্নামা আনা রাহমাতুম মুহদাহ, আমি তো উপহার হিসেবে পাঠানো এক রহমত। বাগাভী এটি আনেন কোনো সনদ ছাড়াই। মাআরিফুল কুরআন আনে ইবন আসাকিরের সূত্রে, আবু হুরায়রা (রাঃ) থেকে। ইবন কাসীর সনদগুলো খুলে দেখান, আর তাতে একটা সমস্যার কথাও লিখে রাখেন। ইবরাহীম আল-হারবী বলেছেন, অন্যরা ওয়াকী' থেকে এটি বর্ণনা করেছেন আবু হুরায়রার নাম ছাড়াই। বুখারীকে এ বর্ণনা সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন, হাফস ইবন গিয়াসের কাছে এটি ছিল মুরসাল, মানে সনদে সাহাবীর নাম নেই।"
          },
          {
            "en": "Ibn Kathir then lists routes that do reach Abu Hurayrah, through Ibn 'Asakir, and a version from Ibn 'Umar (RA) that passes through an unnamed man: Allah sent me as a mercy given as a gift, to raise some people and lower others. The critics he quotes dispute whether the first is connected, and the second names no one at one link of its chain, so this article does not lean on either as an established hadith. The meaning they carry does not depend on them, because the verse itself already calls him a mercy.",
            "bn": "এরপর ইবন কাসীর এমন কিছু সূত্র উল্লেখ করেন, যা ইবন আসাকিরের মাধ্যমে আবু হুরায়রা পর্যন্ত পৌঁছায়। ইবন উমর (রাঃ) থেকেও একটি ভাষ্য আনেন, যার সনদে এক অজ্ঞাতনামা লোক আছে: আল্লাহ আমাকে উপহারস্বরূপ রহমত করে পাঠিয়েছেন, কিছু মানুষকে উঁচু করতে আর কিছু মানুষকে নিচু করতে। প্রথমটির সনদ অবিচ্ছিন্ন কি না, তা নিয়ে তাঁর উদ্ধৃত সমালোচকদের আপত্তি আছে। দ্বিতীয়টির সনদের এক স্তরে কারও নামই নেই। তাই এ লেখা এ দুটির কোনোটিকেই প্রতিষ্ঠিত হাদীস হিসেবে ধরছে না। তাতে মূল কথার কোনো ক্ষতি হয় না, কারণ আয়াত নিজেই তাঁকে রহমত বলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Wide the Worlds Reach",
          "bn": "বিশ্ববাসীর পরিধি কত দূর"
        },
        "p": [
          {
            "en": "Al-'alamin is the plural of 'alam, and the commentaries draw its circle at different widths. The Muyassar renders the phrase as a mercy to all people. Al-Qurtubi reports Ibn 'Abbas saying that Muhammad ﷺ was a mercy to all people. At-Tabari's paraphrase keeps it to those of Allah's creation to whom the Prophet was sent. Ma'arif al-Qur'an takes it at its widest: 'alam means world, and the plural includes all creatures, humans, animals, plants and jinn among them.",
            "bn": "আলামীন শব্দটি আলাম-এর বহুবচন। তাফসীরকারেরা এর পরিধি আঁকেন ভিন্ন ভিন্ন মাপে। মুয়াসসার অর্থ করে: সব মানুষের জন্য রহমত। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা উদ্ধৃত করেন, মুহাম্মাদ ﷺ ছিলেন সব মানুষের জন্য রহমত। তাবারীর ব্যাখ্যায় পরিধি হলো আল্লাহর সৃষ্টির মধ্যে যাদের কাছে নবীকে পাঠানো হয়েছে। মাআরিফুল কুরআন নেয় সবচেয়ে বড় পরিধি। আলাম মানে জগৎ, আর এর বহুবচনে সব সৃষ্টিই আসে: মানুষ, প্রাণী, উদ্ভিদ, জিন সবাই।"
          },
          {
            "en": "Ma'arif al-Qur'an gives a reason for that width. The true essence of the universe, it says, is the remembrance and worship of Allah; when no one is left to worship Him, everything in the world will perish, and that is the day of the Hour. Since his ﷺ teachings and the purity of his life keep that worship alive until the Hour, every creature's continued existence is bound up with his mission. At the narrow end, Ibn Zayd limits al-'alamin to those who believed in him, as the coming sections show.",
            "bn": "এত বড় পরিধির পক্ষে মাআরিফুল কুরআন একটা যুক্তিও দেয়। তার মতে গোটা জগতের আসল প্রাণ হলো আল্লাহর জিকির আর ইবাদত। যেদিন তাঁর ইবাদত করার মতো কেউ থাকবে না, সেদিন জগতের সবকিছু ধ্বংস হয়ে যাবে, আর সেটাই কিয়ামতের দিন। নবী ﷺ-এর শিক্ষা আর তাঁর পবিত্র জীবনই কিয়ামত পর্যন্ত সেই ইবাদতকে বাঁচিয়ে রাখে। তাই প্রতিটি সৃষ্টির টিকে থাকা তাঁর মিশনের সঙ্গে বাঁধা। অন্য প্রান্তে আছেন ইবন যায়দ, যিনি আলামীন বলতে কেবল তাঁর উপর ঈমান আনা লোকদের বোঝান। সে কথা আসছে সামনের অংশগুলোতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Even for the Rejecters",
          "bn": "প্রত্যাখ্যানকারীর জন্যও রহমত"
        },
        "p": [
          {
            "en": "At-Tabari states the disagreement as a single question. The people of interpretation differed, he writes: is the verse meant for the whole world to whom Muhammad ﷺ was sent, believer and disbeliever alike, or for the people of faith alone, to the exclusion of the people of disbelief? He then gives each side with its chain, which makes his entry the fullest record of the dispute among the commentaries fetched for this verse.",
            "bn": "মতভেদটা তাবারী একটি প্রশ্নে তুলে ধরেন। তিনি লেখেন, ব্যাখ্যাকারীরা এ নিয়ে ভিন্নমত পোষণ করেছেন। মুহাম্মাদ ﷺ-কে যে গোটা জগতের কাছে পাঠানো হয়েছে, মুমিন-কাফির নির্বিশেষে, আয়াতে কি তাদের সবাইকে বোঝানো হয়েছে? নাকি কেবল ঈমানদারদের, কুফরের লোকদের বাদ দিয়ে? এরপর তিনি প্রতিটি মত তার সনদসহ উল্লেখ করেন। এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোর মধ্যে এ বিতর্কের সবচেয়ে পূর্ণ বিবরণ তাই তাঁর কাছেই পাওয়া যায়।"
          },
          {
            "en": "The first answer comes from Ibn 'Abbas, through Sa'id ibn Jubayr, in two chains in at-Tabari. In one: whoever believed in Allah and the Last Day, mercy was written for him in this world and the next; whoever did not believe in Allah and His Messenger was kept safe from what struck the nations, the swallowing by the earth and the stoning from the sky. In the other: the mercy was made complete for whoever believed in him, in this world and the next, and whoever did not was kept safe from what had struck the nations before.",
            "bn": "প্রথম উত্তর ইবন আব্বাস (রাঃ)-এর, সাঈদ ইবন জুবাইরের মাধ্যমে, তাবারীতে দুটি সনদে। একটিতে আছে: যে আল্লাহ ও আখিরাতের উপর ঈমান এনেছে, তার জন্য দুনিয়া ও আখিরাতে রহমত লিখে দেওয়া হয়েছে। আর যে আল্লাহ ও তাঁর রাসূলের উপর ঈমান আনেনি, সে রেহাই পেয়েছে আগের জাতিগুলোর উপর যা নেমেছিল তা থেকে: মাটিতে ধসিয়ে দেওয়া আর আকাশ থেকে পাথর বর্ষণ। অন্যটিতে আছে: যে তাঁর উপর ঈমান এনেছে, দুনিয়া ও আখিরাতে তার জন্য রহমত পূর্ণ হয়েছে। আর যে আনেনি, সে রেহাই পেয়েছে আগের জাতিগুলোর উপর নেমে আসা আযাব থেকে।"
          },
          {
            "en": "The same report runs through the other commentaries with small differences. Ibn Kathir gives at-Tabari's chain and adds versions from Ibn Abi Hatim and at-Tabarani; one reads: whoever followed him, it was a mercy for him in both worlds. Al-Qurtubi's wording names drowning beside the swallowing. Al-Baghawi spells out the worldly share of those who did not believe: the punishment was postponed for them, and transformation, swallowing and uprooting were lifted from them.",
            "bn": "অন্য তাফসীরগুলোতেও একই বর্ণনা এসেছে, সামান্য পার্থক্যসহ। ইবন কাসীর তাবারীর সনদটি দেন, সঙ্গে ইবন আবী হাতিম ও তাবারানীর ভাষ্যও আনেন। তার একটিতে আছে: যে তাঁকে অনুসরণ করেছে, দুই জাহানেই তার জন্য তিনি রহমত। কুরতুবীর ভাষ্যে ধসিয়ে দেওয়ার পাশে ডুবিয়ে মারার কথাও আছে। যারা ঈমান আনেনি, দুনিয়াতে তাদের ভাগে কী পড়েছে, বাগাভী তা খুলে বলেন। তাদের আযাব পিছিয়ে দেওয়া হয়েছে, আর চেহারা বিকৃত করা, মাটিতে ধসিয়ে দেওয়া ও সমূলে উৎখাত করার শাস্তি তাদের উপর থেকে তুলে নেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Zayd's Narrower Circle",
          "bn": "ইবন যায়দের সংকীর্ণতর বৃত্ত"
        },
        "p": [
          {
            "en": "The second answer belongs to Ibn Zayd, whom at-Tabari quotes through Ibn Wahb. Al-'alamun, he said, are those who believed in him and affirmed him. He supports it from 21:111, a few verses ahead: and I do not know; perhaps it is a trial for you and an enjoyment for a time. For these it is a trial, Ibn Zayd said, and for those a mercy; the matter came in general terms, a mercy to the worlds, but the worlds here are those who believed in him, affirmed him and obeyed him.",
            "bn": "দ্বিতীয় উত্তর ইবন যায়দের। তাবারী তাঁর কথা আনেন ইবন ওয়াহবের সূত্রে। তিনি বলেন, আলামীন হলো তারা, যারা তাঁর উপর ঈমান এনেছে ও তাঁকে সত্য বলে মেনেছে। নিজের কথার পক্ষে তিনি টেনে আনেন কয়েক আয়াত পরের ২১:১১১: আর আমি জানি না, হয়তো এটা তোমাদের জন্য এক পরীক্ষা এবং কিছুকালের ভোগ। ইবন যায়দ বলেন, এদের জন্য এটা পরীক্ষা, ওদের জন্য রহমত। কথাটা এসেছে সাধারণভাবে, বিশ্ববাসীর জন্য রহমত। কিন্তু এখানে বিশ্ববাসী মানে তারা, যারা তাঁর উপর ঈমান এনেছে, তাঁকে সত্য বলে মেনেছে আর তাঁর আনুগত্য করেছে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both record Ibn Zayd's view beside Ibn 'Abbas's. Al-Qurtubi gives it in a line: by the worlds he meant the believers specifically. Al-Baghawi says the same and then places Ibn 'Abbas's report after it, that the verse is general for whoever believed and whoever did not. Neither of them states a preference. At-Tabari does: the sounder of the two sayings, he writes, is the one related from Ibn 'Abbas, that Allah sent His Prophet ﷺ as a mercy to the whole world, believer and disbeliever.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ)-এর মতের পাশে ইবন যায়দের মতটিও লিখে রাখেন। কুরতুবী তা বলেন এক লাইনে: আলামীন বলতে তিনি বিশেষভাবে মুমিনদেরই বুঝিয়েছেন। বাগাভীও একই কথা বলেন, তারপর তার পরে রাখেন ইবন আব্বাসের বর্ণনা: আয়াতটি ঈমানদার ও বেঈমান সবার বেলায় সাধারণ। তাঁরা কেউই কোনো একটিকে বেছে নেন না। তাবারী বেছে নেন। তিনি লেখেন, দুই মতের মধ্যে বেশি সঠিক হলো ইবন আব্বাস থেকে বর্ণিত মতটি: আল্লাহ তাঁর নবী ﷺ-কে গোটা জগতের জন্য রহমত করে পাঠিয়েছেন, মুমিন ও কাফির সবার জন্য।"
          },
          {
            "en": "He explains both halves. The believer Allah guided through him and brought into Paradise by faith in him and by acting on what he brought from Allah. From the disbeliever He turned away, through him, the swift calamity that used to come down on the nations that belied their messengers before him. That is at-Tabari's judgment. Ibn Zayd's reading stays on record in three commentaries, and this article sets the two before the reader without deciding between them.",
            "bn": "দুটো দিকই তিনি ব্যাখ্যা করেন। মুমিনকে আল্লাহ তাঁর মাধ্যমে হেদায়াত দিয়েছেন, আর তাঁর উপর ঈমান এবং আল্লাহর কাছ থেকে তিনি যা এনেছেন তার উপর আমলের বদৌলতে তাকে জান্নাতে প্রবেশ করিয়েছেন। আর কাফিরের উপর থেকে তাঁর কারণে সরিয়ে দিয়েছেন সেই তাৎক্ষণিক বিপদ, যা তাঁর আগে রাসূলদের মিথ্যা বলা জাতিগুলোর উপর নেমে আসত। এটা তাবারীর নিজের সিদ্ধান্ত। ইবন যায়দের মতটিও তিনটি তাফসীরে সংরক্ষিত আছে। এ লেখা দুটি মতই পাঠকের সামনে রাখছে, কোনোটির পক্ষে রায় না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Offered to All, Taken by Some",
          "bn": "সবার জন্য খোলা, নিল কেউ কেউ"
        },
        "p": [
          {
            "en": "Ibn Kathir, as-Sa'di and the Muyassar frame the mercy as extended to everyone, with the difference lying in the response. Whoever accepts this mercy and gives thanks for this blessing, Ibn Kathir writes, is happy in this world and the next, and whoever rejects and denies it loses in both. He cites 14:28 and 14:29, on those who exchanged the blessing of Allah for disbelief and brought their people down to the abode of ruin. As-Sa'di: the believers accepted this mercy, thanked it and upheld it, while others refused Allah's mercy and favour.",
            "bn": "ইবন কাসীর, সা'দী ও মুয়াসসার বিষয়টা দেখেন এভাবে: রহমত সবার দিকেই বাড়ানো হয়েছে, পার্থক্য কেবল কে কীভাবে নিল তাতে। ইবন কাসীর লেখেন, যে এ রহমত গ্রহণ করে আর এ নিয়ামতের শোকর আদায় করে, সে দুনিয়া ও আখিরাতে সফল। আর যে একে ফিরিয়ে দেয় ও অস্বীকার করে, সে দুই জাহানেই ক্ষতিগ্রস্ত। তিনি উদ্ধৃত করেন ১৪:২৮ ও ১৪:২৯, যেখানে আছে তাদের কথা, যারা আল্লাহর নিয়ামতকে কুফর দিয়ে বদলে নিয়েছে আর নিজের কওমকে নামিয়ে এনেছে ধ্বংসের ঘরে। সা'দী বলেন, মুমিনরা এ রহমত কবুল করেছে, এর শোকর করেছে, একে ধরে রেখেছে। অন্যরা আল্লাহর রহমত ও নিয়ামত ফিরিয়ে দিয়েছে।"
          },
          {
            "en": "Ibn Kathir adds 41:44: for those who believe, the Qur'an is guidance and healing, and for those who do not, it is blindness to them. Yet he then asks what mercy came to those who disbelieved, and answers with Ibn 'Abbas's report, so in his telling the offer and the reprieve sit together. All of this concerns the people who met the Prophet ﷺ. The verse describes what the texts describe and licenses nothing against any living person or community; its question is how the reader receives the mercy.",
            "bn": "ইবন কাসীর সঙ্গে আনেন ৪১:৪৪: যারা ঈমান আনে, তাদের জন্য কুরআন হেদায়াত ও শিফা, আর যারা আনে না, তাদের জন্য তা অন্ধত্ব। তবু এরপর তিনি নিজেই প্রশ্ন তোলেন, যারা কুফরি করেছে তারা কোন রহমত পেল? উত্তরে আনেন ইবন আব্বাস (রাঃ)-এর বর্ণনা। ফলে তাঁর কাছে প্রস্তাব আর অবকাশ দুটোই পাশাপাশি থাকে। এসব কথা নবী ﷺ-এর সমকালীন মানুষদের নিয়ে। আয়াতটি কেবল সেটুকুই বর্ণনা করে যা বর্ণনায় আছে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। এর প্রশ্ন বরং পাঠকের দিকে: আপনি নিজে রহমতকে কীভাবে গ্রহণ করছেন?"
          }
        ]
      },
      {
        "h": {
          "en": "Asked to Curse, He Declined",
          "bn": "অভিশাপ চাওয়া হলে তিনি ফেরালেন"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches one narration from a sound collection to this verse. Muslim recorded it in his Sahih (no. 2599): Abu Huraira reported it was said to Allah's Messenger ﷺ: Invoke curse upon the polytheists, whereupon he said: I have not been sent as the invoker of curse, but I have been sent as mercy. The wording is Muslim's, and Muslim graded it sound by placing it in his Sahih; Ibn Kathir notes that Muslim alone recorded it.",
            "bn": "ইবন কাসীর এ আয়াতের সঙ্গে একটি সহীহ সংকলনের বর্ণনা যুক্ত করেন। মুসলিম তাঁর সহীহতে (নং ২৫৯৯) এটি এনেছেন: আবু হুরায়রা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ-কে বলা হলো, মুশরিকদের উপর বদদোয়া করুন। তিনি বললেন: আমাকে অভিশাপকারী করে পাঠানো হয়নি, আমাকে পাঠানো হয়েছে রহমত করে। শব্দগুলো মুসলিমের, আর তিনি নিজের সহীহতে স্থান দিয়ে একে বিশুদ্ধ বলে গণ্য করেছেন। ইবন কাসীর উল্লেখ করেন, এটি কেবল মুসলিমই বর্ণনা করেছেন।"
          },
          {
            "en": "The polytheists in the request were the very people the dispute above concerns, those who had not believed. The reply does not weigh whether they deserved a curse; it turns to what he was sent as. Whichever reading is held on how the mercy reached them, the narration shows that mercy in his own speech, at the moment a curse was asked of him. It records what he said about his own mission, and gives nobody a verdict to pass on others.",
            "bn": "অনুরোধে যে মুশরিকদের কথা, ওপরের বিতর্ক তাদেরই নিয়ে, যারা ঈমান আনেনি। উত্তরে তিনি হিসাব কষতে বসেননি, তারা অভিশাপের যোগ্য কি না। তিনি ফিরে গেছেন নিজের প্রেরণের উদ্দেশ্যে। রহমত তাদের কাছে কীভাবে পৌঁছেছে, সে বিষয়ে যে মতই ধরুন, এ বর্ণনা দেখায় সেই রহমত তাঁর নিজের মুখের কথায়, ঠিক যখন তাঁর কাছে অভিশাপ চাওয়া হয়েছিল। বর্ণনাটি জানায় তিনি নিজের মিশন সম্পর্কে কী বলেছেন। অন্যদের উপর রায় দেওয়ার কোনো ছাড়পত্র এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Receiving the Mercy Yourself",
          "bn": "রহমত নিজের হাতে নেওয়া"
        },
        "p": [
          {
            "en": "The verses that follow say what the mercy carries. In 21:108 the Prophet ﷺ is told to say that it is only revealed to him that your god is one God, so will you submit? In 21:109, if they turn away, he is to say: I have announced it to you all alike, and I do not know whether what you are promised is near or far. The mercy reaches people as a message, given equally to all who hear it, and the answer is left with each of them.",
            "bn": "পরের আয়াতগুলো জানায় রহমতের ভেতরে কী আছে। ২১:১০৮ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে, আমার কাছে কেবল এ ওহিই আসে যে তোমাদের ইলাহ একজনই ইলাহ, তবে কি তোমরা আত্মসমর্পণ করবে? ২১:১০৯ আয়াতে বলা হয়েছে, তারা মুখ ফিরিয়ে নিলে বলো: আমি তোমাদের সবাইকে সমানভাবে জানিয়ে দিয়েছি, আর আমি জানি না তোমাদের যে ওয়াদা দেওয়া হয়েছে তা কাছে না দূরে। রহমত মানুষের কাছে আসে বার্তা হয়ে, যারা শোনে তাদের সবার কাছে সমানভাবে। আর জবাব দেওয়ার ভার থাকে প্রত্যেকের নিজের উপর।"
          },
          {
            "en": "So the commentators' words become questions for the reader. As-Sa'di names three things the believers did with this mercy: they accepted it, thanked it and upheld it. Have I accepted what he brought as mercy, or only as a list of rules? Do I thank Allah for having been sent it? When I speak of people who anger me, does my speech sound anything like his reply to the request for a curse? And 41:44 warns that the same Qur'an can be healing to one heart and blindness to another.",
            "bn": "তাফসীরকারদের কথাগুলো তাই পাঠকের জন্য প্রশ্ন হয়ে দাঁড়ায়। সা'দী বলেন, মুমিনরা এ রহমত নিয়ে তিনটি কাজ করেছে: কবুল করেছে, শোকর করেছে, ধরে রেখেছে। নবী ﷺ যা এনেছেন, আপনি কি তাকে রহমত হিসেবে গ্রহণ করেছেন, নাকি শুধু নিয়মের তালিকা হিসেবে? এ রহমত পাঠানো হয়েছে বলে আল্লাহর শোকর কি আদায় করেন? যারা আপনাকে রাগিয়ে দেয়, তাদের নিয়ে কথা বলার সময় আপনার ভাষা কি অভিশাপ চাওয়ার জবাবে দেওয়া তাঁর উত্তরের কাছাকাছিও যায়? আর ৪১:৪৪ সতর্ক করে, একই কুরআন এক অন্তরের জন্য শিফা, আরেক অন্তরের জন্য অন্ধত্ব হতে পারে।"
          }
        ]
      }
    ]
  },
  "21:112": {
    "sections": [
      {
        "h": {
          "en": "The Sura's Closing Prayer",
          "bn": "সূরার শেষ দোয়া"
        },
        "p": [
          {
            "en": "Qala rabbi-hkum bi-l-haqq, wa rabbuna r-rahmanu l-musta'anu 'ala ma tasifun: he said, My Lord, judge with the truth; and our Lord is the Most Merciful, whose help is sought against what you describe. These ten words close Surat al-Anbiya, and both Ibn Kathir and at-Tabari end their commentary on the sura here. Al-Qurtubi names what the ending does: Allah closed the sura by commanding His Prophet ﷺ to hand the matter over to Him and to look for relief from Him alone.",
            "bn": "কালা রাব্বিহকুম বিল-হাক্কি, ওয়া রাব্বুনার রাহমানুল মুসতাআনু আলা মা তাসিফূন: সে বলল, হে আমার রব, সত্য দিয়ে ফায়সালা করে দাও। আর আমাদের রব পরম দয়াময়, তোমরা যা বলে বেড়াও তার মোকাবিলায় তাঁরই কাছে সাহায্য চাওয়া হয়। এই দশটি শব্দেই সূরা আল-আম্বিয়া শেষ। ইবন কাসীর ও তাবারী দুজনেই সূরার তাফসীর এখানে শেষ করেছেন। শেষটা কী কাজ করে, কুরতুবী তা বলে দেন। আল্লাহ সূরাটি শেষ করেছেন নবী ﷺ-কে এই নির্দেশ দিয়ে যে তিনি সব বিষয় আল্লাহর হাতে সঁপে দেবেন আর মুক্তির আশা রাখবেন কেবল তাঁরই কাছে।"
          },
          {
            "en": "The verses just before set the scene and need only light recalling. In 21:108 the Prophet ﷺ is told to say that what is revealed to him is that your god is one God. In 21:109, if they turn away, he is to say he has informed them all alike, and that he does not know whether what they are promised is near or far. In 21:110 and 21:111 he adds that Allah knows what is said openly and what is hidden, and that the delay may be a trial and a brief enjoyment.",
            "bn": "আগের আয়াতগুলো পটভূমি তৈরি করে, সেগুলো হালকাভাবে মনে করলেই চলে। ২১:১০৮ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে, তাঁর কাছে ওয়াহী এসেছে যে তোমাদের ইলাহ একজনই। ২১:১০৯ আয়াতে বলা হয়েছে, তারা মুখ ফিরিয়ে নিলে তিনি যেন বলেন, আমি তোমাদের সবাইকে সমানভাবে জানিয়ে দিয়েছি। যার ওয়াদা দেওয়া হয়েছে তা কাছে না দূরে, আমি জানি না। ২১:১১০ ও ২১:১১১ আয়াতে তিনি আরও বলেন, প্রকাশ্য কথা আর গোপন কথা দুটোই আল্লাহ জানেন। আর এই বিলম্ব হয়তো পরীক্ষা, কিছুকালের ভোগমাত্র।"
          },
          {
            "en": "The sura opened in 21:1 with people's reckoning drawn near while they turn away in heedlessness. It closes with the Messenger who brought that warning asking his Lord to judge. A few verses back, 21:107 calls him a mercy to the worlds; that verse has its own article, and this article stays with the prayer itself.",
            "bn": "সূরাটি শুরু হয়েছিল ২১:১ আয়াতে এই কথা দিয়ে যে মানুষের হিসাবের সময় ঘনিয়ে এসেছে, অথচ তারা গাফিল হয়ে মুখ ফিরিয়ে আছে। আর শেষ হচ্ছে সেই সতর্কবাণী যিনি নিয়ে এসেছেন, রবের কাছে তাঁর ফায়সালা চাওয়ার মধ্য দিয়ে। কয়েক আয়াত আগে ২১:১০৭ তাঁকে বলেছে বিশ্বজগতের জন্য রহমত। সে আয়াতের আলাদা প্রবন্ধ আছে। এ প্রবন্ধ থাকছে দোয়াটিকে ঘিরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "He Said, or Say",
          "bn": "তিনি বললেন, নাকি বলো"
        },
        "p": [
          {
            "en": "This article follows the reading of Hafs from 'Asim, in which the verse opens qala, he said. Al-Baghawi records the difference directly: Hafs from 'Asim reads qala rabbi-hkum, and the others read qul rabbi-hkum, say: my Lord, judge. On the Hafs reading the verse reports the prayer as spoken by the Prophet ﷺ, and the Muyassar, which glosses that reading, begins: the Prophet ﷺ said. On the other reading it is a command telling him what to say.",
            "bn": "এ প্রবন্ধ আসিম থেকে হাফসের কিরাআত অনুসরণ করে। সেখানে আয়াতের শুরু কালা, অর্থাৎ তিনি বললেন। পার্থক্যটা বাগাভী সরাসরি লিখে রেখেছেন। আসিম থেকে হাফস পড়েন কালা রাব্বিহকুম, আর অন্যরা পড়েন কুল রাব্বিহকুম, অর্থাৎ বলো: হে আমার রব, ফায়সালা করো। হাফসের কিরাআতে আয়াতটি জানায়, নবী ﷺ এই দোয়া করেছিলেন। মুয়াসসার এই কিরাআতের ব্যাখ্যা শুরুই করে এভাবে: নবী ﷺ বললেন। অন্য কিরাআতে এটি আদেশ, তাঁকে কী বলতে হবে তা শিখিয়ে দেওয়া।"
          },
          {
            "en": "At-Tabari comments on the reading qul and treats the verse throughout as an instruction: say, O Muhammad, my Lord, separate me from those of my people who belied me. He reports that the generality of the reciters of the cities read it qul, with a kasra under the ba of rabbi and the alif of uhkum joined, as a prayer and a request. Al-Qurtubi adds that rabbi stands in the accusative position, because it is a vocative attached to a possessive: my Lord.",
            "bn": "তাবারী আলোচনা করেন কুল কিরাআত ধরে, তাই পুরো আয়াতটাই তাঁর কাছে নির্দেশ। হে মুহাম্মাদ, বলো: হে আমার রব, আমার কওমের যারা আমাকে মিথ্যাবাদী বলেছে, তাদের আর আমার মাঝে ফায়সালা করে দাও। তিনি জানান, বিভিন্ন নগরের অধিকাংশ কারী পড়েছেন কুল। রাব্বি শব্দের বা-তে যের, আর উহকুম শব্দের আলিফ মিলিয়ে পড়া, দোয়া ও প্রার্থনা হিসেবে। কুরতুবী যোগ করেন, রাব্বি এখানে নসবের অবস্থানে আছে, কারণ এটি সম্বন্ধযুক্ত সম্বোধন: হে আমার রব।"
          }
        ]
      },
      {
        "h": {
          "en": "Rabbi Ahkamu, a Rarer Reading",
          "bn": "রাব্বি আহকামু: বিরল এক কিরাআত"
        },
        "p": [
          {
            "en": "At-Tabari and al-Qurtubi both mention rabbu, with a damma on the ba, as a call to a single addressee; at-Tabari gives it to Abu Ja'far, al-Qurtubi to Abu Ja'far ibn al-Qa'qa' and Ibn Muhaysin. A further reading turns the prayer into a statement. At-Tabari reports from ad-Dahhak ibn Muzahim rabbi ahkamu bi-l-haqq: my Lord judges by truth better than any judge, with the ya kept on rabbi and ahkamu read with a hamza and a damma.",
            "bn": "তাবারী ও কুরতুবী দুজনেই রাব্বু কিরাআতের কথা বলেন। এতে বা-তে পেশ, একক কাউকে ডাকার ভঙ্গিতে। তাবারী এটি আবূ জা'ফরের বলে উল্লেখ করেন, কুরতুবী বলেন আবূ জা'ফর ইবনুল কা'কা' ও ইবন মুহাইসিনের। আরেকটি কিরাআত দোয়াকে বানিয়ে দেয় একটি বিবৃতি। তাবারী দাহহাক ইবন মুযাহিম থেকে বর্ণনা করেন রাব্বী আহকামু বিল-হাক্ক। অর্থ: আমার রব যেকোনো বিচারকের চেয়ে বেশি সত্য দিয়ে বিচার করেন। এতে রাব্বী শব্দে ইয়া থাকে, আর আহকামু পড়া হয় হামযা ও পেশ দিয়ে।"
          },
          {
            "en": "Al-Qurtubi gives qala rabbi ahkamu from ad-Dahhak, Talha and Ya'qub, explained as: Muhammad said, my Lord judges by truth better than any judge; and qul rabbi ahkamu from al-Jahdari, meaning He settles affairs by truth. At-Tabari does not accept the statement reading. The correct reading for him is that of the reciters of the cities, because the authority of the reciters agrees on it and what differs is isolated; ad-Dahhak's reading, he adds, puts a letter into the written text of the mushafs that should not be added there.",
            "bn": "কুরতুবী দাহহাক, তালহা ও ইয়াকূব থেকে দেন কালা রাব্বী আহকামু, যার ব্যাখ্যা: মুহাম্মাদ ﷺ বললেন, আমার রব যেকোনো বিচারকের চেয়ে বেশি সত্য দিয়ে বিচার করেন। আর জাহদারী থেকে দেন কুল রাব্বী আহকামু, অর্থাৎ তিনি সব বিষয় সত্য দিয়ে মীমাংসা করেন। তাবারী বিবৃতিমূলক এই কিরাআত গ্রহণ করেন না। তাঁর কাছে সঠিক কিরাআত নগরগুলোর কারীদেরটাই, কারণ কারীদের প্রামাণ্য দল এতে একমত, আর এর বিপরীতটা বিচ্ছিন্ন। দাহহাকের কিরাআত সম্পর্কে তিনি আরও বলেন, এতে মুসহাফের লিখিত রূপে একটি হরফ বেড়ে যায়, যা সেখানে বাড়ানো উচিত নয়।"
          },
          {
            "en": "Al-Qurtubi records a further difference, at the verse's end. Al-Mufaddal and as-Sulami read yasifun, what they describe, as a report about the opponents; the rest read tasifun, what you describe, addressing them directly, and that is the reading of Hafs. Read as a prayer or as a statement, every version the commentators record places the final word on the dispute with Allah, and makes it a word of truth.",
            "bn": "আয়াতের শেষ অংশেও কুরতুবী আরেকটি পার্থক্য উল্লেখ করেন। মুফাদ্দাল ও সুলামী পড়েছেন ইয়াসিফূন, অর্থাৎ তারা যা বলে বেড়ায়, বিরোধীদের সম্পর্কে খবর হিসেবে। বাকিরা পড়েছেন তাসিফূন, অর্থাৎ তোমরা যা বলে বেড়াও, সরাসরি তাদের সম্বোধন করে। হাফসের কিরাআতও এটাই। দোয়া হিসেবে পড়া হোক বা বিবৃতি হিসেবে, তাফসীরকারেরা যত রূপ উল্লেখ করেছেন, সবগুলোতেই বিবাদের শেষ কথা আল্লাহর, আর সে কথা সত্যের।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for What Is Certain",
          "bn": "যা নিশ্চিত, তা-ই চাওয়া"
        },
        "p": [
          {
            "en": "Al-Baghawi raises the question a careful reader will ask: how can he say judge with the truth, when Allah judges only with the truth? A prayer for something already certain seems to ask for nothing. The commentators answer in two ways, and they do not all choose the same answer. Both are given here, the first in this section and the second in the next.",
            "bn": "সতর্ক পাঠকের মনে যে প্রশ্ন জাগবে, বাগাভী নিজেই তা তুলেছেন। আল্লাহ তো সত্য ছাড়া ফায়সালাই করেন না, তাহলে সত্য দিয়ে ফায়সালা করো বলার মানে কী? যা আগে থেকেই নিশ্চিত, তা চাওয়া মানে যেন কিছুই না চাওয়া। তাফসীরকারেরা এর দুই রকম উত্তর দিয়েছেন, আর সবাই একই উত্তর বেছে নেননি। দুটোই এখানে থাকছে, প্রথমটি এই অংশে, দ্বিতীয়টি পরের অংশে।"
          },
          {
            "en": "The first answer runs through at-Tabari. He relays from Ibn 'Abbas (RA), by way of Ibn Jurayj, that none judges with the truth except Allah, but the Prophet ﷺ was asking for it to be hastened in this world, asking his Lord against his people. At-Tabari's own gloss fits that: separate me from those of my people who belied me, disbelieved in You and worshipped others, by bringing Your punishment and retribution on them; and that, he says, is the truth Allah commanded His Prophet to ask for.",
            "bn": "প্রথম উত্তর পাওয়া যায় তাবারীর কাছে। তিনি ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: সত্য দিয়ে আল্লাহ ছাড়া কেউ ফায়সালা করে না। নবী ﷺ আসলে চাইছিলেন সেই ফায়সালা যেন দুনিয়াতেই দ্রুত আসে। তিনি নিজের কওমের ব্যাপারে রবের কাছে চাইছিলেন। তাবারীর নিজের ব্যাখ্যাও এর সঙ্গে মেলে। আমার কওমের যারা আমাকে মিথ্যাবাদী বলেছে, তোমাকে অস্বীকার করেছে আর তোমাকে ছেড়ে অন্যের ইবাদত করেছে, তাদের উপর তোমার আযাব নামিয়ে আমার আর তাদের মাঝে ফায়সালা করে দাও। তাবারী বলেন, এটাই সেই সত্য, যা চাইতে আল্লাহ তাঁর নবীকে আদেশ করেছিলেন।"
          },
          {
            "en": "Al-Baghawi gives the same answer in sharper terms: al-haqq here means the punishment, as though he were asking for it to come quickly upon his people, and they were punished on the Day of Badr. As-Sa'di likewise says Allah answered this prayer and judged between them in this world before the next, through what He brought upon the disbelievers at Badr and elsewhere. On this view the truth asked for is a judgment made visible now, rather than one left wholly to the Hereafter.",
            "bn": "বাগাভী একই উত্তর দেন আরও স্পষ্ট করে। তাঁর মতে এখানে আল-হাক্ক মানে আযাব। যেন নবী ﷺ নিজের কওমের উপর আযাব দ্রুত আসার দোয়া করছিলেন, আর বদরের দিনে তাদের শাস্তি হয়েছিল। সা'দীও বলেন, আল্লাহ এ দোয়া কবুল করেছেন। আখিরাতের আগে দুনিয়াতেই তিনি তাদের মাঝে ফায়সালা করেছেন, বদরে ও অন্যান্য ঘটনায় কাফেরদের উপর যা নামিয়েছিলেন তার মাধ্যমে। এই ব্যাখ্যায় যে সত্য চাওয়া হচ্ছে, তা পুরোপুরি আখিরাতের জন্য তুলে রাখা কোনো ফায়সালা নয়, বরং এখনই চোখের সামনে প্রকাশ পাওয়া ফায়সালা।"
          }
        ]
      },
      {
        "h": {
          "en": "Judge by Your True Judgment",
          "bn": "তোমার সত্য ফায়সালা দিয়ে"
        },
        "p": [
          {
            "en": "The second answer is grammatical. Al-Qurtubi relays Abu 'Ubayda: an adjective has been put in place of the noun it describes, and the full sense is my Lord, judge with Your judgment that is true. Al-Baghawi gives the same from the scholars of meanings, ahl al-ma'ani: the word judgment was dropped and al-haqq set in its place. At-Tabari reports it too, as what some have claimed, and grants that it has a valid line, though he holds his own explanation clearer and closer to what the early interpreters said.",
            "bn": "দ্বিতীয় উত্তরটি ব্যাকরণগত। কুরতুবী আবূ উবাইদা থেকে বর্ণনা করেন: এখানে বিশেষণকে বিশেষ্যের জায়গায় বসানো হয়েছে। পুরো অর্থ দাঁড়ায়: হে আমার রব, তোমার সত্য ফায়সালা দিয়ে ফায়সালা করো। বাগাভীও আহলুল মাআনী, অর্থাৎ অর্থবিদ আলেমদের কাছ থেকে একই কথা আনেন। ফায়সালা শব্দটি বাদ পড়েছে, আর তার জায়গায় বসেছে আল-হাক্ক। তাবারীও মতটি উল্লেখ করেন, কারও কারও দাবি হিসেবে। তিনি মানেন এরও একটা গ্রহণযোগ্য দিক আছে। তবে তাঁর মতে তাঁর নিজের ব্যাখ্যাই বেশি স্পষ্ট, আর পূর্বসূরি তাফসীরকারদের কথার বেশি কাছাকাছি।"
          },
          {
            "en": "Al-Baghawi then answers the original difficulty on this view. Allah judges with the truth whether it is asked of Him or not; the point of asking is that the asker shows his longing for Allah's true judgment. Read this way, the prayer does not request something Allah might otherwise leave undone. It is the believer placing himself openly on the side of whatever Allah decides. At-Tabari prefers the first, al-Baghawi records both, and this article keeps both.",
            "bn": "এই মত অনুযায়ী মূল প্রশ্নের জবাবও বাগাভী দেন। কেউ চাক বা না চাক, আল্লাহ সত্য দিয়েই ফায়সালা করেন। চাওয়ার উদ্দেশ্য হলো, যে চাইছে তার মনে আল্লাহর সত্য ফায়সালার প্রতি যে আকাঙ্ক্ষা, তা প্রকাশ পাওয়া। এভাবে পড়লে দোয়াটি এমন কিছু চাইছে না, যা না চাইলে আল্লাহ হয়তো করতেন না। বরং মুমিন খোলাখুলি নিজেকে দাঁড় করাচ্ছে আল্লাহর যেকোনো সিদ্ধান্তের পক্ষে। তাবারী প্রথমটিকে অগ্রাধিকার দেন, বাগাভী দুটোই উল্লেখ করেন, আর এ প্রবন্ধও দুটোই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer the Prophets Shared",
          "bn": "নবীদের মুখে একই দোয়া"
        },
        "p": [
          {
            "en": "Qatada, as Ibn Kathir and al-Qurtubi relay him, said that the prophets used to say rabbana-ftah baynana wa bayna qawmina bi-l-haqqi wa anta khayru l-fatihin: our Lord, decide between us and our people with the truth, and You are the best of those who decide. The Messenger of Allah ﷺ, he said, was commanded to say this too. Those words are in 7:89, where Shu'ayb (AS) and those who believed with him answer the chiefs who threatened to drive them out of their town. At-Tabari cites it as a parallel too.",
            "bn": "ইবন কাসীর ও কুরতুবী কাতাদা থেকে বর্ণনা করেন, নবীগণ বলতেন: রাব্বানাফতাহ বাইনানা ওয়া বাইনা কাওমিনা বিল-হাক্কি ওয়া আনতা খাইরুল ফাতিহীন। হে আমাদের রব, আমাদের আর আমাদের কওমের মাঝে সত্য দিয়ে ফায়সালা করে দাও, তুমিই শ্রেষ্ঠ ফায়সালাকারী। কাতাদা বলেন, রসূলুল্লাহ ﷺ-কেও এ কথা বলার আদেশ দেওয়া হয়েছিল। এই শব্দগুলো আছে ৭:৮৯ আয়াতে। সেখানে শুআইব (আঃ) ও তাঁর সঙ্গী মুমিনরা জবাব দিচ্ছেন সেই সর্দারদের, যারা তাদের জনপদ থেকে বের করে দেওয়ার হুমকি দিয়েছিল। তাবারীও সেই আয়াতকে এ আয়াতের সমতুল্য হিসেবে উল্লেখ করেন।"
          },
          {
            "en": "The commentators also relay that the Prophet ﷺ used this prayer when fighting began. At-Tabari reports through Ma'mar from Qatada that when the Prophet ﷺ witnessed fighting he would say rabbi-hkum bi-l-haqq. Ibn Kathir has it from Malik from Zayd ibn Aslam in the same sense. Al-Qurtubi's version, from Sa'id from Qatada, has him say it when he met the enemy, knowing that he was on the truth and his enemy on falsehood, with the gloss: decide by it.",
            "bn": "তাফসীরকারেরা আরও বর্ণনা করেন, লড়াই শুরু হলে নবী ﷺ এই দোয়া পড়তেন। তাবারী মা'মারের সূত্রে কাতাদা থেকে বর্ণনা করেন, নবী ﷺ কোনো যুদ্ধে উপস্থিত হলে বলতেন: রাব্বিহকুম বিল-হাক্ক। ইবন কাসীর একই কথা আনেন মালিকের সূত্রে যায়দ ইবন আসলাম থেকে। কুরতুবীর বর্ণনা সাঈদের সূত্রে কাতাদা থেকে। সেখানে আছে, শত্রুর মুখোমুখি হলে তিনি এ কথা বলতেন, জেনেই যে তিনি সত্যের উপর আর তাঁর শত্রু বাতিলের উপর। সঙ্গে ব্যাখ্যা: সত্য দিয়েই ফায়সালা করো।"
          },
          {
            "en": "None of these chains, as the commentators give them, names a Companion who heard it from the Prophet ﷺ, and no commentary here grades them; no tafsir fetched for this verse attaches a hadith from the major collections to it. So they stand as early reports of how the verse was used. What they describe is a prayer that hands the outcome to Allah. They give no one today a licence to name enemies and treat this verse as a warrant against them.",
            "bn": "তাফসীরকারেরা এসব বর্ণনার যে সনদ দিয়েছেন, তার কোনোটিতেই এমন কোনো সাহাবীর নাম নেই, যিনি নবী ﷺ থেকে কথাটি শুনেছেন। এখানকার কোনো তাফসীর এগুলোর মান নির্ণয়ও করেনি। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই প্রধান হাদীসগ্রন্থের কোনো হাদীস এ আয়াতের সঙ্গে যুক্ত করেনি। তাই এগুলো আয়াতটি কীভাবে পড়া হতো, তার প্রাথমিক বর্ণনা হিসেবেই থাকছে। এগুলোতে যা আছে, তা এমন এক দোয়া, যা ফলাফল আল্লাহর হাতে ছেড়ে দেয়। আজ কাউকে শত্রু ঠিক করে তার বিরুদ্ধে এ আয়াতকে দলিল বানানোর অনুমতি এগুলো কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Kept Describing",
          "bn": "যা তারা বলে বেড়াত"
        },
        "p": [
          {
            "en": "Ma tasifun, what you describe, is where the commentators gather the opponents' words. At-Tabari fills it with phrases the sura itself has recorded: is this anything but a human like you, so will you come to sorcery with open eyes (21:3); rather he forged it, rather he is a poet (21:5); and their lie against Allah, ar-Rahman has taken a son (21:26). It is easy for Allah, he says, to change all that, and to separate the Prophet ﷺ from them by hastening the penalty for what they describe.",
            "bn": "মা তাসিফূন, অর্থাৎ তোমরা যা বলে বেড়াও। তাফসীরকারেরা এখানে বিরোধীদের কথাগুলো জড়ো করেন। তাবারী এর ব্যাখ্যায় আনেন সেই কথাগুলোই, যা এ সূরা আগেই উদ্ধৃত করেছে। এ তো তোমাদেরই মতো একজন মানুষ, তবু কি তোমরা দেখেশুনে জাদুর দিকে যাবে (২১:৩)? বরং সে এটা বানিয়েছে, বরং সে একজন কবি (২১:৫)। আর আল্লাহর নামে তাদের মিথ্যা: রহমান সন্তান গ্রহণ করেছেন (২১:২৬)। তাবারী বলেন, এ সবকিছু বদলে দেওয়া আল্লাহর জন্য সহজ। তাদের কথার শাস্তি দ্রুত এনে তিনি নবী ﷺ আর তাদের মাঝে ফায়সালা করে দিতে পারেন।"
          },
          {
            "en": "Ibn Kathir reads it as the lies and fabrications they kept producing, moving from one kind of denial and slander to another. Al-Qurtubi names disbelief and denial, and al-Baghawi lies and falsehood. The Muyassar and as-Sa'di add something forward-looking: what the opponents threatened, that they would gain the upper hand. As-Sa'di puts their words as: we will prevail over you, and your religion will fade away.",
            "bn": "ইবন কাসীরের মতে এর মানে তাদের বানানো মিথ্যা আর অপবাদ, যা তারা একের পর এক বলে যেত, অস্বীকার আর কুৎসার এক ধরন থেকে আরেক ধরনে সরে সরে। কুরতুবী বলেন কুফর ও অস্বীকারের কথা, বাগাভী বলেন মিথ্যা ও বাতিলের কথা। মুয়াসসার ও সা'দী এর সঙ্গে ভবিষ্যৎ নিয়ে একটা কথা যোগ করেন। বিরোধীরা হুমকি দিত, তারাই জয়ী হবে। সা'দী তাদের কথাটা তুলে ধরেন এভাবে: আমরা তোমাদের উপর জয়ী হব, আর তোমাদের দীন মিলিয়ে যাবে।"
          },
          {
            "en": "Ar-Rahman is the name given to Him whose help is sought. At-Tabari glosses it as our Lord who has mercy on His servants and embraces them all with His favour. The same name has run through the sura's quarrel: in 21:26 they claimed ar-Rahman had taken a son, and in 21:36 they disbelieve in the mention of ar-Rahman. The closing sentence turns for help to that same name.",
            "bn": "যাঁর কাছে সাহায্য চাওয়া হয়, তাঁর নাম এখানে আর-রহমান। তাবারী এর ব্যাখ্যা দেন: আমাদের সেই রব, যিনি বান্দাদের উপর দয়া করেন আর সবাইকে তাঁর নিয়ামতে ঘিরে রাখেন। সূরার পুরো বিতর্কে এই নামটি বারবার এসেছে। ২১:২৬ আয়াতে তারা দাবি করেছিল, রহমান সন্তান গ্রহণ করেছেন। ২১:৩৬ আয়াতে তারা রহমানের জিকিরকেই অস্বীকার করে। সূরার শেষ বাক্য সাহায্যের জন্য ফিরে যায় সেই নামেরই কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Leaning on Our Own Strength",
          "bn": "নিজের শক্তিতে ভরসা নয়"
        },
        "p": [
          {
            "en": "As-Sa'di draws the believers' posture out of the word al-musta'an. Faced with that boast, he has them say: we do not admire ourselves, nor rely on our own power and strength; we seek help only from ar-Rahman, in whose hand is the forelock of every creature, and we hope He will complete, out of His mercy, what we sought His help for. And He did, he adds, and praise belongs to Allah. The verse ends not with a counter-boast but with a declaration of where help comes from.",
            "bn": "আল-মুসতাআন শব্দ থেকে সা'দী মুমিনদের মনোভাবটা বের করে আনেন। ওই দম্ভের মুখে তাঁর ভাষায় মুমিনরা বলে: আমরা নিজেদের নিয়ে মুগ্ধ নই, নিজেদের শক্তি-সামর্থ্যের উপরও ভরসা করি না। আমরা সাহায্য চাই কেবল রহমানের কাছে, প্রতিটি সৃষ্টির কপালের চুল যাঁর হাতে। আর আশা রাখি, যে বিষয়ে তাঁর সাহায্য চেয়েছি, নিজের রহমতে তিনি তা পূর্ণ করবেন। সা'দী যোগ করেন, তিনি তা করেছেনও, আলহামদুলিল্লাহ। আয়াতটি তাই পাল্টা দম্ভে শেষ হয় না। শেষ হয় এই ঘোষণায় যে সাহায্য আসে কোথা থেকে।"
          },
          {
            "en": "This needs saying plainly. What you describe refers to what the Prophet's opponents said in his day: the charges this sura records and the threats the commentators name. The verse describes what the text describes and licenses nothing against any living person or community. It gives no one a warrant to call down judgment on neighbours who believe differently. Its own movement runs the other way: the speaker hands the verdict to Allah rather than taking it into his own hands.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তোমরা যা বলে বেড়াও, এ কথা দিয়ে বোঝানো হয়েছে নবী ﷺ-এর সময়ের বিরোধীদের কথা: এ সূরা যেসব অভিযোগ উদ্ধৃত করেছে, আর তাফসীরকারেরা যেসব হুমকির কথা বলেছেন। আয়াতটি কেবল তা-ই বর্ণনা করে, যা এর পাঠে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। ভিন্ন বিশ্বাসের প্রতিবেশীর উপর ফায়সালা ডেকে আনার কোনো সনদও কাউকে দেয় না। আয়াতের নিজের গতি বরং উল্টো দিকে। যিনি দোয়া করছেন, তিনি রায় নিজের হাতে তুলে নেন না, তুলে দেন আল্লাহর হাতে।"
          },
          {
            "en": "For a reader, the verse gives a shape for the hour of being described falsely. Ask that the truth decide, knowing that Allah's judgment by truth may weigh you as well as the other side. Name ar-Rahman as your helper, rather than your eloquence, your numbers or your anger. Then leave the timing with Him: in 21:109 the Prophet ﷺ himself was told to say, I do not know whether it is near or far.",
            "bn": "পাঠকের জন্য আয়াতটি একটা পথ দেখায়, যখন কেউ আপনার নামে মিথ্যা বলে। চান যেন সত্যই ফায়সালা করে। মনে রাখুন, আল্লাহর সত্য ফায়সালা অপর পক্ষের মতো আপনাকেও মাপতে পারে। সাহায্য চাওয়ার জায়গা হিসেবে নাম নিন রহমানের, নিজের বাকপটুতা, দলবল বা রাগের নয়। তারপর সময়ের ব্যাপারটা তাঁর হাতেই ছেড়ে দিন। ২১:১০৯ আয়াতে স্বয়ং নবী ﷺ-কে বলতে বলা হয়েছিল: আমি জানি না, তা কাছে না দূরে।"
          }
        ]
      }
    ]
  }
});
