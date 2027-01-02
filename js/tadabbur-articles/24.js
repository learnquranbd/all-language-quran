/**
 * Tadabbur long-form articles — surah 24.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "24:1": {
    "sections": [
      {
        "h": {
          "en": "The Surah That Introduces Itself",
          "bn": "নিজের পরিচয় দিয়ে শুরু"
        },
        "p": [
          {
            "en": "Suratun anzalnaha wa faradnaha wa anzalna fiha ayatin bayyinatin la'allakum tadhakkarun: a surah which We have sent down and made binding, and in which We have sent down clear signs, so that you may remember. Nine Arabic words, and not yet a single command. The surah speaks about itself first: who sent it, what it lays on its hearers, what it holds and what it is for. Of all the surahs in the mushaf, this alone begins with the word surah.",
            "bn": "সূরাতুন আনযালনাহা ওয়া ফারাদনাহা ওয়া আনযালনা ফীহা আয়াতিম বাইয়িনাতিল লা'আল্লাকুম তাযাক্কারূন: এ এক সূরা, যা আমি নাযিল করেছি ও ফরয করেছি, আর তাতে সুস্পষ্ট আয়াত নাযিল করেছি, যেন তোমরা মনে রাখো। আরবিতে নয়টি শব্দ, এখনো কোনো হুকুম আসেনি। সূরাটি আগে নিজের কথা বলছে: কে পাঠিয়েছেন, শ্রোতার উপর কী দায়িত্ব দিচ্ছে, ভেতরে কী আছে, আর কেন এসেছে। মুসহাফের সব সূরার মধ্যে কেবল এটিই শুরু হয়েছে 'সূরা' শব্দটি দিয়ে।"
          },
          {
            "en": "The commentators ask what this first word hangs on. At-Tabari, al-Baghawi, Ibn Kathir and as-Sa'di all supply an unspoken this: this is a surah. Al-Qurtubi also records a view that makes surah the subject and finds its predicate in 24:2; the reflections on 9:1, 19:2 and 39:1 go further into that grammar. On where it came down he reports no dispute: Madinan, by consensus. The commentaries read here give no occasion for this verse, and none of them attaches a hadith of the Prophet ﷺ to it.",
            "bn": "প্রথম শব্দটি বাক্যে কীসের উপর দাঁড়িয়ে আছে, তাফসীরকারেরা সে প্রশ্ন তুলেছেন। তাবারী, বাগাভী, ইবন কাসীর ও সা'দী সবাই একটি অনুক্ত 'এই' ধরে নেন: এই হলো এক সূরা। কুরতুবী আরেকটি মতও আনেন, যেখানে 'সূরা' উদ্দেশ্য আর তার বিধেয় আছে ২৪:২ আয়াতে। এই ব্যাকরণ নিয়ে আরও কথা আছে ৯:১, ১৯:২ ও ৩৯:১ আয়াতের আলোচনায়। কোথায় নাযিল হয়েছে, তা নিয়ে তিনি কোনো মতভেদ জানান না: সবার ঐকমত্যে মাদানী। এখানে পড়া তাফসীরগুলো এ আয়াতের কোনো শানে নুযূল দেয় না, এর সঙ্গে নবী ﷺ-এর কোনো হাদীসও জুড়ে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Say It of This One",
          "bn": "এ সূরার বেলায় আলাদা করে কেন"
        },
        "p": [
          {
            "en": "Every surah of the Qur'an was sent down. Why, then, say so here? Ibn Kathir answers in a single line: the wording draws attention to the care this surah is owed, and it does not deny the same of the others. So the verse is no ground for ranking surahs against each other. It works more like a hand laid on the reader's arm before the reading begins, asking for the attention that what follows will need.",
            "bn": "কুরআনের প্রতিটি সূরাই তো নাযিল হয়েছে। তাহলে এটির বেলায় আলাদা করে বলা কেন? ইবন কাসীর এক লাইনে জবাব দেন: এ সূরা কতটা যত্ন পাওয়ার যোগ্য, এ কথায় সেদিকে দৃষ্টি ফেরানো হয়েছে, আর অন্য সূরাগুলোর বেলায় তা অস্বীকার করা হয়নি। কাজেই এ আয়াত ধরে এক সূরাকে অন্যগুলোর উপরে তোলার সুযোগ নেই। পড়া শুরুর আগে কেউ যেন পাঠকের হাতে আলতো করে হাত রাখল, সামনের কথাগুলো যে মনোযোগ চায় তা চেয়ে নিল।"
          },
          {
            "en": "As-Sa'di hears two things in We sent it down. It came as a mercy from Allah to His servants, and He guarded it from every devil. The first is worth holding on to, because the surah goes on to speak of grave wrongs and firm limits. On his reading, the earliest thing to be known about all of it is that it was sent as a mercy. A reader who forgets that may hear only sternness in the pages ahead; this last inference is drawn here, not by him.",
            "bn": "'আমি তা নাযিল করেছি' কথাটিতে সা'দী দুটি জিনিস শোনেন। এ সূরা এসেছে বান্দাদের প্রতি আল্লাহর রহমত হয়ে, আর তিনি একে প্রত্যেক শয়তান থেকে হেফাজত করেছেন। প্রথম কথাটা মনে ধরে রাখার মতো, কারণ সামনে এ সূরা গুরুতর অন্যায় আর কঠিন সীমার কথা বলবে। তাঁর ব্যাখ্যা ধরলে পুরো সূরা সম্পর্কে সবার আগে জানার বিষয় এটাই যে, তা এসেছে রহমত হয়ে। এ কথা ভুলে গেলে পাঠক সামনের পাতাগুলোয় হয়তো শুধু কঠোরতাই শুনবেন। শেষ কথাটি অবশ্য এখানকার ভাবনা, তাঁর নয়।"
          },
          {
            "en": "The verb of sending comes twice. Anzalnaha, We sent it down, is said of the whole surah; wa anzalna fiha, and We sent down in it, is said of the signs inside. Faradnaha, We made it binding, stands between the two, and We is the speaker each time. The commentaries read here do not dwell on the repetition, so only what the wording itself shows is claimed: the surah as a whole is from Him, and so is each clear sign within it.",
            "bn": "নাযিল করার ক্রিয়াটি এসেছে দুবার। আনযালনাহা, আমি তা নাযিল করেছি, বলা হয়েছে গোটা সূরা নিয়ে। ওয়া আনযালনা ফীহা, আর তাতে আমি নাযিল করেছি, বলা হয়েছে ভেতরের আয়াতগুলো নিয়ে। এ দুটির মাঝখানে আছে ফারাদনাহা, আমি তা ফরয করেছি। তিনবারই বক্তা 'আমি'। এখানে পড়া তাফসীরগুলো এই পুনরাবৃত্তি নিয়ে আলাদা কিছু বলে না, তাই শব্দে যতটুকু দেখা যায় ততটুকুই বলা চলে: পুরো সূরাটি তাঁর কাছ থেকে, এর প্রতিটি সুস্পষ্ট আয়াতও তাঁরই কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for High Standing",
          "bn": "উঁচু মর্যাদার এক নাম"
        },
        "p": [
          {
            "en": "What does the word surah itself mean? Al-Qurtubi answers that in the language it is a name for a noble rank, and that this is why a surah of the Qur'an is called one. His witness is a line of verse he gives as Zuhayr's: \"Do you not see that Allah has given you a surah, beneath which you see every king wavering?\" (our translation). The surah in that line is no chapter of a book. It is a height of honour, and beside it kings look unsteady.",
            "bn": "'সূরা' শব্দটির নিজের অর্থ কী? কুরতুবী বলেন, আরবি ভাষায় এটি উচ্চ মর্যাদার নাম, আর এ কারণেই কুরআনের সূরাকে সূরা বলা হয়। সাক্ষী হিসেবে তিনি একটি কবিতার লাইন আনেন, যা তিনি যুহাইরের বলে উল্লেখ করেছেন: \"তুমি কি দেখো না, আল্লাহ তোমাকে এমন এক সূরা দিয়েছেন, যার নিচে প্রত্যেক রাজাকে তুমি টলমল করতে দেখো?\" (আমাদের অনুবাদ)। এখানে সূরা মানে কোনো বইয়ের অধ্যায় নয়। এ হলো সম্মানের এমন উচ্চতা, যার পাশে রাজারাও নড়বড়ে।"
          },
          {
            "en": "At-Tabari only touches on this here. Surah, he says, describes what stands raised up, and he sends his reader back to the place where he has already brought the evidence. As-Sa'di and al-Muyassar put the thought straight into their paraphrases: a surah great in worth, a mighty surah of the Qur'an. On this account the first word is praise before it is a label. The reader is told that what lies ahead stands high, and is then told, in the next breath, that it has been sent down to people.",
            "bn": "তাবারী এখানে কথাটা শুধু ছুঁয়ে যান। তাঁর কথায়, যা উঁচু হয়ে আছে 'সূরা' তারই বর্ণনা, আর এর প্রমাণ তিনি আগে যেখানে দিয়েছেন পাঠককে সেখানে ফিরিয়ে দেন। সা'দী ও মুয়াসসার ভাবটা সরাসরি নিজেদের ব্যাখ্যায় বসিয়ে দেন: মহান মর্যাদার এক সূরা, কুরআনের এক মহান সূরা। এ হিসেবে প্রথম শব্দটি নাম হওয়ার আগে প্রশংসা। পাঠক জানতে পারেন, সামনে যা আছে তার আসন অনেক উঁচুতে। আর ঠিক পরের শব্দেই জানতে পারেন, সেই উঁচু জিনিসই নামিয়ে দেওয়া হয়েছে মানুষের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb, Two Recitations",
          "bn": "এক শব্দ, দুই রকম পাঠ"
        },
        "p": [
          {
            "en": "The weight of the verse rests on faradnaha, and the reciters have it in two ways. With a light ra', as in the text quoted above, at-Tabari gives it to the reciters of Madinah, Kufah and Sham in general, and explains: We made the rulings in it obligatory on you, bound you to them and made that clear to you. With a doubled ra', farradnaha, he gives it to some reciters of the Hijaz and Basra. Al-Baghawi names two of them, Abu 'Amr and Ibn Kathir, the reciter and not the commentator.",
            "bn": "আয়াতের ভার ফারাদনাহা শব্দটির উপর, আর কারীরা তা পড়েছেন দুভাবে। উপরে উদ্ধৃত পাঠে 'রা' হালকা। তাবারীর হিসাবে মদীনা, কুফা ও শামের কারীরা সাধারণভাবে এভাবেই পড়েন। এর ব্যাখ্যায় তিনি বলেন: এতে যেসব বিধান আছে তা আমি তোমাদের উপর ওয়াজিব করেছি, তোমাদের জন্য বাধ্যতামূলক করেছি, আর তোমাদের তা পরিষ্কার জানিয়ে দিয়েছি। অন্য পাঠে 'রা' দ্বিগুণ, ফাররাদনাহা। হিজায ও বসরার কিছু কারীর পাঠ এটি। বাগাভী তাঁদের দুজনের নাম দেন: আবু আমর ও ইবন কাসীর। এই ইবন কাসীর কারী, তাফসীরকার নন।"
          },
          {
            "en": "The doubled form is explained in several ways. Those who recite it so, at-Tabari says, take it to mean: We set it out in detail and sent down various duties in it. Mujahid recited it like this, and explained it as the command to what is lawful and the prohibition of what is unlawful. Al-Qurtubi and al-Baghawi relay a further account, in which the doubling marks quantity, because the duties the surah contains are many.",
            "bn": "দ্বিগুণ 'রা'-এর পাঠটির ব্যাখ্যা একাধিক। তাবারী জানান, যাঁরা এভাবে পড়েন তাঁরা এর অর্থ করেন: আমি একে বিস্তারিত করে দিয়েছি, আর এতে নানা রকম ফরয নাযিল করেছি। মুজাহিদ এভাবেই পড়তেন। তিনি এর ব্যাখ্যা দেন হালালের আদেশ আর হারামের নিষেধ দিয়ে। কুরতুবী ও বাগাভী আরেকটি ব্যাখ্যা তুলে ধরেন। তাতে দ্বিগুণ উচ্চারণ সংখ্যার আধিক্য বোঝায়, কারণ এ সূরায় ফরয বিধান অনেক।"
          },
          {
            "en": "At-Tabari does not choose between the two. Both recitations are well known, he says, scholars among the reciters have recited each of them, and whoever recites either is right. His reason lies in the surah itself. Allah did detail it and send down kinds of rulings in it, and He did command and forbid in it and lay duties on His servants, so both senses are found there. The difference leaves the reader with two true descriptions of one surah.",
            "bn": "দুটির মধ্যে তাবারী কোনো একটিকে বেছে নেন না। তাঁর কথায় দুটি কিরাআতই সুপরিচিত, আলিম কারীরা দুটিই পড়েছেন, আর যে যেটিই পড়ুক সে সঠিক। কারণটা তিনি খুঁজে পান সূরার ভেতরেই। আল্লাহ একে বিস্তারিত করেছেন, এতে নানা ধরনের বিধান নাযিল করেছেন। আবার এতে আদেশ-নিষেধ করেছেন, বান্দাদের উপর ফরযও আরোপ করেছেন। তাই দুটি অর্থই এখানে আছে। পাঠের এই ভিন্নতায় পাঠক একই সূরার দুটি সত্য বর্ণনা পান।"
          }
        ]
      },
      {
        "h": {
          "en": "Cut, Measured, and Made Binding",
          "bn": "কাটা, মাপা, বাধ্যতামূলক করা"
        },
        "p": [
          {
            "en": "Beneath both recitations lies the root f-r-d. Al-Qurtubi says that fard is cutting, and gathers what grew out of it: the notch of a bow, the shares of an inheritance, the maintenance fixed for someone. The reflections on 2:197 and on 4:118 to 4:120 meet the same root. From Abu 'Amr he relays a sense of the doubled form that keeps close to it: We cut it up in the sending down, portion by portion. From him he relays another too: We set it out and made it clear.",
            "bn": "দুই কিরাআতেরই গোড়ায় আছে ফ-র-দ ধাতু। কুরতুবী বলেন, ফরয মানে কাটা। এ থেকে যা যা এসেছে তা-ও তিনি জড়ো করেন: ধনুকের খাঁজ, উত্তরাধিকারের অংশ, কারও জন্য বেঁধে দেওয়া খোরপোশ। ২:১৯৭ আয়াতের আর ৪:১১৮ থেকে ৪:১২০ আয়াতের আলোচনাতেও এই ধাতুর কথা আছে। দ্বিগুণ পাঠের একটি অর্থ তিনি আবু আমর থেকে আনেন, যা এই মূলের খুব কাছে: আমি একে নাযিল করার সময় ভাগ করেছি, কিস্তিতে কিস্তিতে। তাঁর থেকে আরেকটি অর্থও আনেন: আমি একে বিস্তারিত ও পরিষ্কার করেছি।"
          },
          {
            "en": "Al-Baghawi adds a sense of measuring out, introduced with it is said: We measured out the limits that are in it. He supports it with 2:237, half of what you have fixed, where the same verb is used of a dower. For the light recitation in the sense of duty he cites 28:85, He who made the Qur'an binding on you; the reflection on that verse gives the other senses proposed there. As-Sa'di's paraphrase leans to measure as well: We ordained in it what We ordained, of limits, testimonies and other matters.",
            "bn": "বাগাভী 'বলা হয়' বলে আরেকটি অর্থ যোগ করেন, পরিমাণ ঠিক করে দেওয়া: এতে যেসব সীমা আছে আমি তা নির্ধারণ করেছি। প্রমাণ হিসেবে আনেন ২:২৩৭, তোমরা যা নির্ধারণ করেছ তার অর্ধেক; সেখানে একই ক্রিয়া এসেছে মোহর নিয়ে। হালকা পাঠে ফরয করার অর্থের পক্ষে তিনি আনেন ২৮:৮৫, যিনি আপনার উপর কুরআন ফরয করেছেন। সে আয়াতে ক্রিয়াটির আর কী কী অর্থ বলা হয়েছে, তা আছে ওই আয়াতের আলোচনায়। সা'দীর ব্যাখ্যাও নির্ধারণের দিকে ঝোঁকে: এতে আমি যা নির্ধারণ করার তা করেছি, সীমা, সাক্ষ্য ও অন্যান্য বিষয়।"
          },
          {
            "en": "Side by side, the pictures do not quarrel. What is cut to a measure has an edge: it is this much, and not more or less. The commentators do not say it in these words, but their glosses together suggest it. A duty that Allah has measured is not the reader's to trim when it feels heavy, and it is not the reader's to stretch in His name when it falls on somebody else.",
            "bn": "পাশাপাশি রাখলে ছবিগুলোর মধ্যে বিরোধ নেই। মাপমতো কাটা জিনিসের একটা কিনারা থাকে: ঠিক এতটুকু, বেশিও নয়, কমও নয়। তাফসীরকারেরা ঠিক এ ভাষায় বলেননি, তবে তাঁদের ব্যাখ্যাগুলো একসঙ্গে পড়লে এমনটাই মনে হয়। আল্লাহ যে দায়িত্ব মেপে দিয়েছেন, ভারী লাগলে পাঠক তা ছেঁটে ফেলতে পারেন না। আবার সেটা অন্যের ঘাড়ে পড়লে আল্লাহর নামে টেনে বাড়াতেও পারেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "You, and Those After You",
          "bn": "আপনারা, আর আপনাদের পরের মানুষ"
        },
        "p": [
          {
            "en": "On whom is it binding? Ibn Kathir quotes al-Bukhari: whoever recites faradnaha is saying, We made it binding on you and on those after you. At-Tabari and al-Baghawi carry the phrase to its far end, until the Hour comes. They differ over where it belongs. At-Tabari offers it as a second possible sense of the doubled form, and al-Baghawi also sets it there, while al-Qurtubi gives on you and on those after you under the light one. The meaning they reach is the same.",
            "bn": "ফরয কার উপর? ইবন কাসীর বুখারীর কথা আনেন: যে ফারাদনাহা পড়ে, সে বলছে, আমি তা ফরয করেছি তোমাদের উপর আর তোমাদের পরে যারা আসবে তাদের উপর। তাবারী ও বাগাভী কথাটাকে শেষ সীমা পর্যন্ত নিয়ে যান, কিয়ামত হওয়া পর্যন্ত। তবে কথাটা কোন পাঠের সঙ্গে যাবে, তা নিয়ে তাঁদের হিসাব এক নয়। তাবারী একে দ্বিগুণ পাঠের আরেকটি সম্ভাব্য অর্থ হিসেবে দেন, বাগাভীও সেখানেই রাখেন। কুরতুবী 'তোমাদের উপর ও তোমাদের পরের মানুষদের উপর' কথাটি আনেন হালকা পাঠের নিচে। যে অর্থে তাঁরা পৌঁছান, তা একই।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, brings it nearer still. We made it binding, he explains, for this one who recites it. He does not speak of a people long ago or of a crowd somewhere else; he points at the person with the words on their tongue. Whoever opens the surah today is among those after. The first hearers in Madinah stand at one end of the sentence and the present reader at the other, and the verse has one address for them both.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ কথাটাকে আরও কাছে নিয়ে আসেন। তাঁর ব্যাখ্যা: আমি তা ফরয করেছি এই মানুষটির জন্য, যে এটি তিলাওয়াত করছে। বহু আগের কোনো জাতির কথা তিনি বলেন না, দূরের কোনো ভিড়ের কথাও নয়। তিনি দেখিয়ে দেন সেই মানুষকে, যার মুখে এখন এই শব্দগুলো। আজ যিনি সূরাটি খুলছেন, তিনিও সেই 'পরে যারা আসবে' তাদের একজন। বাক্যের এক প্রান্তে মদীনার প্রথম শ্রোতারা, অন্য প্রান্তে আজকের পাঠক। আয়াত দুজনকেই ডাকে একই সম্বোধনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Clear to Whoever Considers Them",
          "bn": "ভেবে দেখলেই স্পষ্ট"
        },
        "p": [
          {
            "en": "Ayatin bayyinat, clear signs. At-Tabari describes them as marks and pointers to the truth, clear to whoever considers them and reflects on them with a sound mind: clear that they are from Allah, for they are the plain truth and they guide to the straight path. The clarity is real, yet his sentence asks something of the reader. Ibn Jurayj names what the signs contain: the lawful, the unlawful and the limits. As-Sa'di widens it to weighty rulings, commands and restraints, and great wisdoms.",
            "bn": "আয়াতিম বাইয়িনাত, সুস্পষ্ট নিদর্শন। তাবারীর বর্ণনায় এগুলো সত্যের চিহ্ন ও পথনির্দেশ, যা স্পষ্ট তার কাছে, যে মন দিয়ে দেখে আর বিবেক খাটিয়ে ভাবে। তার কাছে পরিষ্কার হয়ে যায় যে এগুলো আল্লাহর কাছ থেকে, কারণ এগুলো প্রকাশ্য সত্য, আর এগুলো সরল পথ দেখায়। স্পষ্টতা এখানে আছেই, তবু তাঁর বাক্য পাঠকের কাছেও কিছু চায়। ভেতরে কী আছে, ইবন জুরাইজ তার নাম দেন: হালাল, হারাম আর সীমারেখা। সা'দী আরও ছড়িয়ে বলেন: গুরুত্বপূর্ণ বিধান, আদেশ ও সতর্কবাণী, আর মহান সব হিকমত।"
          },
          {
            "en": "The surah keeps coming back to this promise. In 24:18, 24:58 and 24:61 it says that Allah makes the signs clear to you, and in 24:34 and 24:46 that He has sent down signs that make things clear. What the first verse announces, later verses say again, some of them straight after a ruling. Ibn 'Abbas (RA), in at-Tabari, explains even faradnaha in this way: We made it clear. A duty was laid down here, and it was not left as a riddle.",
            "bn": "সূরাটি বারবার এই প্রতিশ্রুতিতে ফিরে আসে। ২৪:১৮, ২৪:৫৮ ও ২৪:৬১ আয়াতে বলা হয়, আল্লাহ তোমাদের জন্য আয়াতগুলো স্পষ্ট করে দেন। ২৪:৩৪ ও ২৪:৪৬ আয়াতে আছে, তিনি এমন আয়াত নাযিল করেছেন যা সব খুলে বলে। প্রথম আয়াত যা ঘোষণা করে, পরের আয়াতগুলো তা আবার শোনায়, কোনো কোনোটি বিধানের ঠিক পরেই। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) ফারাদনাহা শব্দটিরও ব্যাখ্যা করেন এভাবে: আমি তা স্পষ্ট করেছি। দায়িত্ব এখানে দেওয়া হয়েছে, কিন্তু ধাঁধা বানিয়ে রাখা হয়নি।"
          },
          {
            "en": "Then the purpose: la'allakum tadhakkarun, so that you may remember. As-Sa'di ties it to teaching: when We make it clear to you and teach you what you did not know. Al-Baghawi glosses it as taking admonition. Al-Muyassar adds the last step, that the believers be reminded by these clear signs and act on them. To be taught, to take it to heart, to act: remembering here covers the whole road. The same two words close 24:27, on asking leave before entering a house.",
            "bn": "এরপর উদ্দেশ্য: লা'আল্লাকুম তাযাক্কারূন, যেন তোমরা মনে রাখো। সা'দী একে শেখানোর সঙ্গে জুড়ে দেন: যখন আমি তোমাদের কাছে স্পষ্ট করি আর তোমরা যা জানতে না তা শেখাই। বাগাভীর ব্যাখ্যা, যেন তোমরা উপদেশ নাও। মুয়াসসার শেষ ধাপটি যোগ করেন: মুমিনরা যেন এসব সুস্পষ্ট আয়াত থেকে উপদেশ নেয় আর সে অনুযায়ী আমল করে। শেখা, মনে গেঁথে নেওয়া, আমল করা: মনে রাখা মানে এখানে পুরো পথটাই। এই একই দুটি শব্দ দিয়ে শেষ হয়েছে ২৪:২৭, কারও ঘরে ঢোকার আগে অনুমতি চাওয়ার আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked of Women and Men",
          "bn": "নারী-পুরুষ সবার কাছে চাওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi names the aim of the surah: to set out the rulings of chastity and covering. That aim is not set before women alone. The very next verse names the woman and the man together. 24:30 speaks to believing men about their eyes and their chastity before 24:31 speaks to believing women about theirs. Al-Muyassar reads the you of this opening as an address to the believers. Chastity, modesty and care for another person's name are asked of both, and anyone who quotes the surah at one of them only has left half of it unread.",
            "bn": "কুরতুবী এ সূরার উদ্দেশ্য বলে দেন: সতীত্ব ও আবরুর বিধান জানানো। এ উদ্দেশ্য শুধু নারীদের সামনে রাখা হয়নি। ঠিক পরের আয়াতেই নারী ও পুরুষের নাম এসেছে একসঙ্গে। ২৪:৩০ আয়াত আগে মুমিন পুরুষদের বলে তাদের দৃষ্টি আর সতীত্বের কথা, তারপর ২৪:৩১ মুমিন নারীদের বলে তাদেরটা। শুরুর এই 'তোমরা' কারা, মুয়াসসার তা বলে দেন: হে মুমিনগণ। সতীত্ব, লজ্জাশীলতা আর অন্যের সুনামের প্রতি যত্ন চাওয়া হয়েছে দুজনের কাছেই। যে এ সূরা শুধু একজনের দিকে তাক করে শোনায়, সে এর অর্ধেকটাই পড়েনি।"
          },
          {
            "en": "Grave rulings follow, and the reflection on 24:2 explains why they belong to a court and not to private hands. This verse calls the surah binding; it gives no reader authority over another. It licenses no suspicion of any living person, no prying, no accusation and no private enforcement. Its you begins with whoever is holding the page. Which of these clear signs was I once taught, and have since let slip? That is a question the opening leaves with each of us before the second verse begins.",
            "bn": "সামনে গুরুতর বিধান আসছে। সেগুলো কেন আদালতের কাজ, কারও ব্যক্তিগত হাতের নয়, তা বলা আছে ২৪:২ আয়াতের আলোচনায়। এ আয়াত সূরাটিকে ফরয বলছে, এক পাঠককে অন্যের উপর কর্তৃত্ব দিচ্ছে না। জীবিত কোনো মানুষকে সন্দেহ করা, কারও গোপন খোঁজা, অভিযোগ তোলা বা নিজের হাতে বিধান প্রয়োগ করা, কোনোটির অনুমতিই এখানে নেই। এর 'তোমরা' শুরু হয় তাঁকে দিয়ে, যাঁর হাতে এখন পাতাটি খোলা। এই সুস্পষ্ট আয়াতগুলোর কোনটা আমাকে একদিন শেখানো হয়েছিল, আর আমি ভুলে বসে আছি? দ্বিতীয় আয়াত শুরু হওয়ার আগেই প্রথম আয়াত আমাদের প্রত্যেকের সামনে এই প্রশ্ন রেখে যায়।"
          }
        ]
      }
    ]
  },
  "24:2": {
    "sections": [
      {
        "h": {
          "en": "A Law, Not a License",
          "bn": "আইন, ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "The Qur'an opens this sūrah by calling it a chapter We have sent down and made obligatory (24:1), and its first command is this fixed penalty for zinā, unlawful intercourse. Al-Qurtubi is emphatic on one point that removes most of the danger people fear: there is no disagreement that the one addressed by this command is the ruling authority and whoever stands in his place. Ordinary Muslims are charged with wanting the law upheld, but the state carries it out, because they cannot assemble to enforce a ḥadd themselves.",
            "bn": "সূরাটির শুরুতেই কুরআন একে বলেছে এমন এক সূরা, যা আমি নাজিল করেছি এবং ফরজ করে দিয়েছি (২৪:১)। আর এর প্রথম হুকুমই হলো যিনা, অর্থাৎ অবৈধ যৌনসম্পর্কের এই নির্ধারিত শাস্তি। কুরতুবী একটি বিষয়ে খুব জোর দেন, আর এতেই মানুষ যে বিপদের ভয় করে তার বেশির ভাগ দূর হয়ে যায়: এই হুকুম যাকে উদ্দেশ করে দেওয়া, তিনি শাসক কিংবা তাঁর স্থলাভিষিক্ত কেউ, এ নিয়ে কোনো মতভেদ নেই। সাধারণ মুসলিমের দায়িত্ব শুধু এটুকু চাওয়া যে আইনটি কায়েম থাকুক। কার্যকর করবে রাষ্ট্র, কারণ সাধারণ মানুষ নিজেরা জড়ো হয়ে হদ কায়েম করতে পারে না।"
          },
          {
            "en": "That single ruling settles what the verse does not do. It hands nothing to a family, a crowd, a neighbour, or a self-appointed guardian of virtue. Al-Qurtubi adds that a ḥadd is carried out only before the judges, by upright people the ruler selects, because, in his words, the blood and honour of a Muslim are grave and must be safeguarded by every means. So this verse describes a judicial ordinance and licenses nothing against any living person or community: no vigilante punishment, no honour violence, no private hand raised in God's name.",
            "bn": "এই একটি রায়ই পরিষ্কার করে দেয়, আয়াতটি কী করে না। পরিবার, জনতা, প্রতিবেশী বা নিজে থেকে নীতির পাহারাদার সেজে বসা কারও হাতে আয়াত কিছুই তুলে দেয় না। কুরতুবী আরও বলেন, হদ কার্যকর হয় কেবল বিচারকদের সামনে, শাসকের বেছে নেওয়া সৎ লোকদের হাতে। কারণ তাঁর ভাষায়, মুসলিমের রক্ত ও সম্মান অনেক বড় জিনিস, সম্ভাব্য সব উপায়ে তা রক্ষা করতে হবে। তাই এ আয়াত বিচারের একটি বিধান বর্ণনা করে, কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না: নিজ হাতে শাস্তি দেওয়া নয়, সম্মানের নামে সহিংসতা নয়, আল্লাহর নামে কারও ব্যক্তিগত হাত তোলা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wall of Four Witnesses",
          "bn": "চার সাক্ষীর দেয়াল"
        },
        "p": [
          {
            "en": "Now weigh what the sharīʿa demands before this penalty can ever touch a person. Ma'arif al-Qur'an notes that in ordinary claims the testimony of two witnesses settles a matter, but for the ḥadd of zinā the law requires four upright male eyewitnesses to the act itself, testifying without the slightest doubt or confusion. Al-Qurtubi's very definition of the crime excludes any act carried out under the semblance of a lawful marriage, and the jurists hold that where doubt enters, the ḥadd falls away.",
            "bn": "এবার ভেবে দেখুন, এই শাস্তি কারও গায়ে পড়ার আগে শরিয়ত কী কী শর্ত চায়। মাআরিফুল কুরআন বলে, সাধারণ মামলায় দুজন সাক্ষীর সাক্ষ্যেই ফয়সালা হয়ে যায়। কিন্তু যিনার হদের জন্য আইন চায় চারজন সৎ পুরুষ, যারা নিজ চোখে ঘটনাটা দেখেছে এবং বিন্দুমাত্র সন্দেহ বা গোলমাল ছাড়া সাক্ষ্য দেবে। কুরতুবী অপরাধটির যে সংজ্ঞা দেন, তাতেই বাহ্যত বৈধ বিয়ের মতো অবস্থায় ঘটা যেকোনো কাজ বাদ পড়ে যায়। আর ফকিহগণ বলেন, যেখানে সন্দেহ ঢোকে, সেখানে হদ বাতিল হয়ে যায়।"
          },
          {
            "en": "Then comes the turn that reveals the passage's real aim. The next verse commands that those who accuse chaste people and then fail to produce four witnesses be flogged with eighty lashes, their testimony refused ever after (24:4). Ma'arif draws the consequence plainly: a witness whose account is rejected can himself be charged with false accusation, so no one will dare testify where the smallest uncertainty remains. The law is built to make accusation almost impossible, not to hunt the guilty.",
            "bn": "এরপর আসে সেই মোড়, যেখানে গোটা অংশের আসল লক্ষ্য ধরা পড়ে। পরের আয়াত হুকুম দেয়: যারা সতী-সাধ্বী মানুষের নামে অপবাদ দেয়, অথচ চারজন সাক্ষী হাজির করতে পারে না, তাদের আশিটি বেত্রাঘাত কর, আর তাদের সাক্ষ্য আর কখনো গ্রহণ কোরো না (২৪:৪)। মাআরিফুল কুরআন এর ফলটা সোজাসুজি বলে দেয়: যে সাক্ষীর বক্তব্য খারিজ হয়, তার বিরুদ্ধেই মিথ্যা অপবাদের মামলা হতে পারে। তাই সামান্যতম সংশয় থাকলে কেউ সাক্ষী দিতে সাহস পাবে না। আইনটা গড়া হয়েছে অভিযোগকে প্রায় অসম্ভব করতে, অপরাধী খুঁজে বেড়াতে নয়।"
          },
          {
            "en": "So the thrust of these opening verses is protection: of chastity on one side and of reputation on the other. The false accuser is not left without hope either, for the very next passage exempts those who repent afterward and make amends (24:5). Read together, the verses raise the cost of a careless tongue as high as the cost of the sin itself. Guarding a person's good name, they say, is not softness; it is obedience.",
            "bn": "তাই শুরুর এই আয়াতগুলোর মূল ঝোঁক রক্ষা করা: একদিকে সতীত্ব, অন্যদিকে সুনাম। মিথ্যা অপবাদদাতাকেও আশাহীন রাখা হয়নি। ঠিক পরের আয়াতই তাদের রেহাই দেয়, যারা পরে তওবা করে নিজেকে শুধরে নেয় (২৪:৫)। আয়াতগুলো একসঙ্গে পড়লে দেখা যায়, বেপরোয়া জিভের দাম গুনাহের দামের মতোই চড়া। আয়াতগুলো বলছে, কারও সুনাম আগলে রাখা নরম মনের দুর্বলতা নয়, এ হলো আল্লাহর হুকুম মানা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hundred for the Unwed",
          "bn": "অবিবাহিতের জন্য একশ"
        },
        "p": [
          {
            "en": "The penalty named is a hundred lashes for each, and the commentators specify whom it addresses: the free, adult, sane person who is unmarried. Al-Baghawi explains that jald means to strike the skin, and that the word itself signals restraint, for the blow must not cut down to the flesh. Al-Qurtubi records a whip brought to the Prophet ﷺ, neither so new that it was harsh nor so worn that it was soft, but a whip midway between the harsh and the soft. Even the instrument was measured.",
            "bn": "আয়াতে শাস্তি বলা হয়েছে দুজনের প্রত্যেককে একশ বেত্রাঘাত। তাফসীরকারেরা স্পষ্ট করে দেন, এ শাস্তি কার জন্য: স্বাধীন, প্রাপ্তবয়স্ক, সুস্থমস্তিষ্ক অবিবাহিত মানুষের জন্য। বাগভী বলেন, 'জালদ' মানে চামড়ায় আঘাত করা। শব্দটির ভেতরেই সংযমের ইঙ্গিত আছে, কারণ আঘাত যেন চামড়া কেটে গোশত পর্যন্ত না পৌঁছায়। কুরতুবী বর্ণনা করেন, নবী ﷺ-এর কাছে একটি চাবুক আনা হয়েছিল, যা এত নতুন নয় যে শক্ত, আবার এত পুরনোও নয় যে নরম, বরং শক্ত আর নরমের মাঝামাঝি। যা দিয়ে মারা হবে, সেটাও মেপে ঠিক করা ছিল।"
          },
          {
            "en": "This hundred-lash penalty, the commentators are careful to say, concerns the unmarried. On the married they report a separate discussion, and this article only reports it. As-Sa'di and Ibn Kathir hold, on what they call the established Sunnah, that the married offender's ḥadd is stoning; Ibn Kathir cites the address of ʿUmar and a narration through ʿUbādah ibn aṣ-Ṣāmit. Al-Qurtubi records that the majority read this verse as specific to the unmarried, while Isḥāq ibn Rāhawayh and al-Ḥasan combined flogging with stoning. Their dispute is theirs; the verse before us fixes the hundred lashes.",
            "bn": "তাফসীরকারেরা সতর্কভাবে বলেন, এই একশ বেত্রাঘাতের শাস্তি অবিবাহিতের বেলায়। বিবাহিতদের নিয়ে তাঁরা আলাদা এক আলোচনার কথা জানান, আর এই লেখা কেবল সেটুকু জানায়। সা'দী ও ইবন কাসীর প্রতিষ্ঠিত সুন্নাহর ভিত্তিতে মনে করেন, বিবাহিত অপরাধীর হদ রজম। ইবন কাসীর উমর (রাঃ)-এর ভাষণ ও উবাদা ইবন সামিত (রাঃ)-এর সূত্রে বর্ণনা উদ্ধৃত করেন। কুরতুবী জানান, অধিকাংশ আলিম এ আয়াতকে অবিবাহিতের জন্য নির্দিষ্ট পড়েন, আর ইসহাক ইবন রাহওয়াইহ ও হাসান বেত্রাঘাতের সঙ্গে রজম যুক্ত করেছেন। তাঁদের মতভেদ তাঁদেরই। আমাদের সামনের আয়াত একশ বেত্রাঘাত বেঁধে দেয়।"
          },
          {
            "en": "Ma'arif sets the ruling in its sequence. The earliest directive, in Sūrat an-Nisā', confined such women to their homes and left the harm to both undefined (4:15 and 4:16), a stage the Qur'an itself marked as provisional. Al-Qurtubi records the agreement that the present verse abrogates those earlier verses of confinement and harm. Ibn ʿAbbās, cited by Ma'arif, understood this sūrah to be the promised way forward. The law arrived by stages, and this verse is where the fixed number is set down.",
            "bn": "মাআরিফুল কুরআন হুকুমটিকে তার ধাপের ভেতরে বসিয়ে দেখায়। প্রথম নির্দেশ এসেছিল সূরা নিসায়: এমন নারীদের ঘরে আটকে রাখতে হবে, আর দুজনকেই কষ্ট দিতে হবে, তবে সে কষ্ট কী, তা বলা হয়নি (৪:১৫ ও ৪:১৬)। কুরআন নিজেই এ ধাপকে সাময়িক বলে চিহ্নিত করেছিল। কুরতুবী জানান, এ ব্যাপারে সবাই একমত যে বর্তমান আয়াত আটকে রাখা ও কষ্ট দেওয়ার সেই আগের আয়াতগুলোকে রহিত করেছে। মাআরিফুল কুরআন ইবন আব্বাস (রাঃ)-এর কথা উদ্ধৃত করে: তিনি এ সূরাকেই সেই প্রতিশ্রুত পথ বলে বুঝেছিলেন। আইন এসেছে ধাপে ধাপে, আর এই আয়াতেই নির্দিষ্ট সংখ্যাটি ঠিক করে দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pity That Suspends Justice",
          "bn": "যে দয়া বিচার থামায়"
        },
        "p": [
          {
            "en": "The words wa-lā ta'khudhkum bihimā ra'fah, let no pity for the two seize you in the religion of Allah, are the most easily misread in the verse, so the commentators are exact. At-Tabari records that they divided here. Most, including Mujahid and ʿAṭā', take it to forbid abandoning the ḥadd once guilt is established; another group, al-Ḥasan and Saʿīd ibn al-Musayyab, take it to forbid softening the blows. At-Tabari prefers the first reading, since the phrase in the religion of Allah points to the duty of carrying out what He commanded.",
            "bn": "'ওয়ালা তা'খুযকুম বিহিমা রা'ফাহ', অর্থাৎ আল্লাহর দ্বীনের ব্যাপারে ওদের প্রতি দয়া যেন তোমাদের পেয়ে না বসে। আয়াতের এ অংশটাই সবচেয়ে সহজে ভুল বোঝা হয়, তাই তাফসীরকারেরা এখানে খুব মেপে কথা বলেন। তাবারী জানান, এখানে আলিমদের দুটি মত। মুজাহিদ ও আতাসহ অধিকাংশের মতে, দোষ প্রমাণিত হওয়ার পর হদ ছেড়ে দেওয়া নিষেধ। আরেক দল, হাসান ও সাঈদ ইবনুল মুসায়্যিব, মনে করেন, এখানে আঘাত হালকা করতে নিষেধ করা হয়েছে। তাবারী প্রথম মতটিকেই অগ্রাধিকার দেন, কারণ 'আল্লাহর দ্বীনে' কথাটি ইঙ্গিত করে আল্লাহর হুকুম কার্যকর করার দায়িত্বের দিকে।"
          },
          {
            "en": "Ibn Kathir closes the door on the cruel misreading. The pity forbidden here, he explains through Mujahid, is only the pity that would make a judge drop a punishment the law requires once the case has reached the authority. It is not a command against tenderness of heart. Feeling pity while carrying out a sentence, Ibn Kathir says, is natural and not forbidden; when a Companion admitted he felt pity even slaughtering a sheep, the Prophet ﷺ told him he would be rewarded for it.",
            "bn": "ইবন কাসীর নিষ্ঠুর ভুল ব্যাখ্যার দরজাটা বন্ধ করে দেন। মুজাহিদের সূত্রে তিনি বলেন, এখানে যে দয়া নিষেধ, তা কেবল সেই দয়া, যার কারণে মামলা কর্তৃপক্ষের কাছে পৌঁছানোর পর বিচারক আইনের নির্ধারিত শাস্তি বাদ দিয়ে দেন। হৃদয়ের কোমলতার বিরুদ্ধে এটা কোনো হুকুম নয়। ইবন কাসীর বলেন, শাস্তি কার্যকর করার সময় মনে দয়া জাগা স্বাভাবিক, এতে নিষেধ নেই। এক সাহাবি বলেছিলেন, একটা ভেড়া জবাই করতে গিয়েও তাঁর মায়া লাগে। নবী ﷺ তাঁকে বললেন, এর জন্যও তিনি সওয়াব পাবেন।"
          },
          {
            "en": "Al-Baghawi makes the same distinction from another angle: pity is a motion of the heart, and it is not what the verse forbids, because it does not come by a person's choice. What is forbidden is letting that feeling suspend God's command. As-Sa'di turns it further still: real mercy toward the offender is that the ḥadd be carried out for him, so that his account is settled here. Mercy pervades the religion; this clause guards one narrow gate, the judge's, against sentiment overturning a verdict already proven.",
            "bn": "বাগভী একই পার্থক্য দেখান আরেক দিক থেকে: দয়া হৃদয়ের একটা নড়াচড়া, মানুষ ইচ্ছা করে তা আনে না, তাই আয়াত সেটা নিষেধ করে না। নিষেধ হলো সেই অনুভূতিকে আল্লাহর হুকুম আটকে দিতে দেওয়া। সা'দী আরও এক ধাপ এগিয়ে বলেন: অপরাধীর প্রতি আসল রহমত হলো তার উপর হদ কায়েম হওয়া, যাতে তার হিসাব এখানেই চুকে যায়। রহমত গোটা দ্বীন জুড়ে ছড়িয়ে আছে। এই কথাটুকু কেবল একটি সরু দরজা পাহারা দেয়, বিচারকের দরজা, যাতে প্রমাণিত রায় আবেগের কারণে উল্টে না যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "In the Law of Allah",
          "bn": "আল্লাহর বিধানের ভেতরে"
        },
        "p": [
          {
            "en": "Two clauses anchor the command. In the religion of Allah, at-Tabari and al-Qurtubi explain, means in the ruling of Allah — dīn here carries the sense of judgement and law, as in another verse where dīn al-malik means the king's law. The penalty is not a private grievance settled between people; it is a matter of God's own judgement, which is why no one may bend it downward out of favour or upward out of anger.",
            "bn": "দুটি কথা হুকুমটিকে মজবুত করে বেঁধে রাখে। তাবারী ও কুরতুবী বলেন, 'আল্লাহর দ্বীনে' মানে আল্লাহর বিধানে। এখানে 'দ্বীন' শব্দের অর্থ বিচার ও আইন, যেমন আরেক আয়াতে 'দ্বীনুল মালিক' মানে বাদশাহর আইন। এ শাস্তি মানুষে মানুষে মিটিয়ে নেওয়ার মতো ব্যক্তিগত নালিশ নয়। এটা আল্লাহর নিজের বিচারের বিষয়। তাই কেউ পক্ষপাত করে একে কমাতে পারে না, রাগের বশে বাড়াতেও পারে না।"
          },
          {
            "en": "The verse then binds obedience to faith: if you should believe in Allah and the Last Day. At-Tabari reads this as encouragement and steadying — whoever truly believes in the reckoning will not defy God's command out of fear of His punishment. Al-Qurtubi hears it as a spur, the way you tell someone, if you are a man, then do this. The clause does not threaten the accused; it addresses the believing community, tying its nerve to carry out justice to its certainty about the Day it will answer for everything.",
            "bn": "এরপর আয়াত আনুগত্যকে ঈমানের সঙ্গে বেঁধে দেয়: 'যদি তোমরা আল্লাহ ও শেষ দিনের উপর ঈমান রাখো।' তাবারীর মতে, এ কথা উৎসাহ দেয় আর মনকে দৃঢ় করে। যে সত্যিই হিসাবের দিনে বিশ্বাস করে, আল্লাহর শাস্তির ভয়ে সে তাঁর হুকুম অমান্য করবে না। কুরতুবী এতে দেখেন এক তাগিদ, যেমন কাউকে বলা হয়, তুমি যদি পুরুষ হও, তবে এটা করো। এ কথা অভিযুক্তকে ভয় দেখানোর জন্য নয়। এ কথা বলা হয়েছে মুমিন সমাজকে। ন্যায়বিচার কায়েমের সাহস তারা পাবে সেই দিনের উপর দৃঢ় বিশ্বাস থেকে, যেদিন সবকিছুর জবাব দিতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Group Must Witness",
          "bn": "একদল যেন সাক্ষী থাকে"
        },
        "p": [
          {
            "en": "And let a group of the believers witness their punishment. At-Tabari and al-Qurtubi gather the readings of how many make a group. Some read it as few as one rising to a thousand, from Mujahid and Ibn ʿAbbās; others as two, from ʿAṭā' and ʿIkrimah; others as three, from az-Zuhrī and Qatādah; and Mālik with others as four, by analogy to the witnesses required for zinā itself.",
            "bn": "'আর একদল মুমিন যেন তাদের শাস্তি প্রত্যক্ষ করে।' একদল মানে কতজন, এ নিয়ে বিভিন্ন মত তাবারী ও কুরতুবী একসঙ্গে তুলে ধরেন। মুজাহিদ ও ইবন আব্বাস (রাঃ)-এর সূত্রে কারও মতে, একজন থেকে শুরু করে হাজার পর্যন্ত। আতা ও ইকরিমার সূত্রে কারও মতে দুজন। যুহরী ও কাতাদার সূত্রে কারও মতে তিনজন। আর মালিক প্রমুখের মতে চারজন, যিনার জন্য যত সাক্ষী লাগে তার সঙ্গে মিলিয়ে।"
          },
          {
            "en": "Why the public gathering? Al-Qurtubi records two purposes the scholars weighed. One is disgrace and deterrence: carrying out the ḥadd before people so that the offender and the onlookers take warning, the news spreads, and others are restrained. The other is gentler, that those present pray for the two, for their repentance and mercy. Even the harshest scene in the sūrah, the commentators leave open to a reading of concern rather than mere spectacle.",
            "bn": "প্রকাশ্যে লোক জড়ো করার দরকার কেন? কুরতুবী জানান, আলিমরা দুটি উদ্দেশ্যের কথা ভেবেছেন। একটি হলো লাঞ্ছনা ও সতর্কবার্তা: মানুষের সামনে হদ কায়েম করা, যাতে অপরাধী ও দর্শকেরা শিক্ষা নেয়, খবরটা ছড়ায়, আর অন্যরা বিরত থাকে। অন্যটি আরও কোমল: উপস্থিত লোকেরা যেন ওই দুজনের জন্য দোয়া করে, যাতে তাদের তওবা কবুল হয় আর তারা রহমত পায়। এভাবে সূরার সবচেয়ে কঠিন দৃশ্যটিকেও তাফসীরকারেরা নিছক তামাশা হিসেবে দেখেননি, সেখানেও মমতার একটা পাঠ খোলা রেখেছেন।"
          },
          {
            "en": "As-Sa'di adds a quieter reason: seeing a ruling actually carried out fixes it in people's understanding, so that it is neither added to nor cut short. Read with everything before it, the witnessing requirement is not a taste for punishment. It is the same instinct that set the evidentiary bar so high: the community sees justice done in the open, under law, by the authority, and no one carries a private sentence home to execute in the dark.",
            "bn": "সা'দী আরেকটি নীরব কারণ যোগ করেন: কোনো বিধান বাস্তবে কার্যকর হতে দেখলে তা মানুষের বুঝে গেঁথে যায়, ফলে কেউ তাতে কিছু বাড়ায়ও না, কমায়ও না। আগের সব কথার সঙ্গে মিলিয়ে পড়লে বোঝা যায়, সাক্ষী রাখার এই শর্ত শাস্তি দেখার শখ থেকে আসেনি। যে তাগিদ প্রমাণের শর্তকে এত কঠিন করেছিল, এটাও সেই একই তাগিদ। সমাজ দেখে, ন্যায়বিচার হচ্ছে খোলাখুলি, আইন মেনে, কর্তৃপক্ষের হাতে। কেউ নিজের বানানো রায় ঘরে নিয়ে গিয়ে অন্ধকারে কার্যকর করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Feared Him",
          "bn": "যে আল্লাহকে ভয় করল"
        },
        "p": [
          {
            "en": "The passage prescribes a penalty, but the Qur'an's deeper aim is the heart that never earns it. For a sound word from the Prophet ﷺ on exactly that, al-Bukhari records a hadith that honours the one who turns away when sin is within easy reach and no eye is watching. It is the mirror image of everything the ḥadd is built to deter.",
            "bn": "এই অংশে একটি শাস্তির বিধান আছে, কিন্তু কুরআনের আরও গভীর লক্ষ্য এমন হৃদয় গড়া, যে কখনো সে শাস্তির উপযুক্তই হয় না। ঠিক এ বিষয়ে নবী ﷺ-এর একটি সহিহ বাণী বুখারী বর্ণনা করেছেন। সেখানে সম্মান দেওয়া হয়েছে সেই মানুষকে, যে গুনাহ হাতের নাগালে পেয়েও, কেউ দেখছে না জেনেও, মুখ ফিরিয়ে নেয়। হদ যা ঠেকাতে চায়, এ ঠিক তার উল্টো ছবি।"
          },
          {
            "en": "The Prophet ﷺ said: 'Seven will Allah shade in His shade on the Day when there is no shade but His: a just ruler; a youth who grew up in the worship of his Lord; a man whose heart is attached to the mosques; two men who love each other for Allah's sake, meeting and parting upon that; a man whom a woman of rank and beauty calls to herself and he says, I fear Allah; a man who gives charity so secretly his left hand does not know what his right has spent; and a man who remembers Allah alone and his eyes overflow.'",
            "bn": "নবী ﷺ বলেছেন: 'যেদিন আল্লাহর ছায়া ছাড়া আর কোনো ছায়া থাকবে না, সেদিন আল্লাহ সাত ব্যক্তিকে তাঁর ছায়ায় আশ্রয় দেবেন: ন্যায়পরায়ণ শাসক; সেই যুবক, যে তার রবের ইবাদতের মধ্যে বেড়ে উঠেছে; সেই ব্যক্তি, যার অন্তর মসজিদের সঙ্গে বাঁধা; সেই দুই ব্যক্তি, যারা আল্লাহর জন্য একে অপরকে ভালোবাসে, এরই উপর একত্র হয় আর এরই উপর আলাদা হয়; সেই ব্যক্তি, যাকে কোনো সম্ভ্রান্ত সুন্দরী নারী ডাকে আর সে বলে, আমি আল্লাহকে ভয় করি; সেই ব্যক্তি, যে এত গোপনে দান করে যে তার ডান হাত কী খরচ করল, বাঁ হাত তা জানে না; আর সেই ব্যক্তি, যে নির্জনে আল্লাহর জিকির করে আর তার দুচোখ বেয়ে অশ্রু ঝরে।'"
          },
          {
            "en": "Its place is in Ṣaḥīḥ al-Bukhārī, and so it carries his authentication as sound. Notice what earns the shade: not a punishment carried out, but a private refusal, a man alone with temptation and no witness but Allah, who steps back. That is the chastity these verses are built to protect. The law's severity guards the same thing this man guarded freely, from the inside, when nobody would ever have known.",
            "bn": "হাদিসটি সহিহ বুখারীতে আছে, তাই বুখারীর সহিহ হওয়ার স্বীকৃতিও এর সঙ্গে আছে। খেয়াল করুন, ছায়াটা কীসের জন্য মেলে: কোনো শাস্তি ভোগের জন্য নয়, বরং গোপনে 'না' বলার জন্য। প্রলোভনের সামনে একা একজন মানুষ, আল্লাহ ছাড়া কোনো সাক্ষী নেই, তবু সে পিছিয়ে আসে। এই আয়াতগুলো এই সতীত্বই রক্ষা করতে চায়। আইনের কঠোরতা সেই জিনিসটাকেই পাহারা দেয়, যা এই মানুষটি ভেতর থেকে নিজের ইচ্ছায় পাহারা দিয়েছিল, যখন কেউ কোনোদিন জানতেও পারত না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Chastity Is Worth",
          "bn": "সতীত্বের মূল্য কত"
        },
        "p": [
          {
            "en": "Step back from the courtroom, which almost never convened, and see what the verse actually asks of a life. Ma'arif reads the whole sūrah as a defence of chastity, down to the chastity of the eyes, and the commands on lowering the gaze and seeking permission to enter follow soon after. The lesson a reader can live is not about a whip. It is about how much a clean heart, a guarded eye, and an unstained name are worth, and how easily a careless word or glance spends them.",
            "bn": "এবার আদালতের কথা একটু সরিয়ে রাখুন, সে আদালত তো প্রায় কখনো বসতই না। দেখুন, আয়াতটি আসলে আমাদের জীবনের কাছে কী চায়। মাআরিফুল কুরআন গোটা সূরাটিকেই সতীত্ব রক্ষার সূরা হিসেবে পড়ে, এমনকি চোখের পবিত্রতা পর্যন্ত। দৃষ্টি নিচু রাখা আর ঘরে ঢোকার আগে অনুমতি চাওয়ার হুকুমও এর একটু পরেই এসেছে। পাঠক যে শিক্ষা নিয়ে জীবন চালাতে পারেন, তা চাবুকের কথা নয়। কথাটা হলো, পরিষ্কার হৃদয়, সংযত চোখ আর দাগহীন নামের দাম কত, আর একটা বেখেয়ালি কথা বা চাহনি কত সহজে তা খরচ করে ফেলে।"
          },
          {
            "en": "Hold the two truths the verse holds together. God's justice is real, and He named a heavy penalty for a heavy wrong. Yet He fenced it with four eyewitnesses and turned the law against the false accuser, so that in practice mercy runs through the whole of it. This describes a judicial ordinance and licenses nothing against any living person: not a raised hand, not a whispered accusation, not a family taking the law as its own. What it asks of me is the harder, quieter thing: to guard my own purity, and to guard my neighbour's good name as if it were mine.",
            "bn": "আয়াতটি দুটি সত্য একসঙ্গে ধরে রাখে, আপনিও দুটোকেই ধরে রাখুন। আল্লাহর বিচার সত্য, আর ভারী অন্যায়ের জন্য তিনি ভারী শাস্তি ঠিক করেছেন। তবু তিনি একে চারজন সাক্ষীর বেড়া দিয়ে ঘিরে দিয়েছেন, আর আইনকে ঘুরিয়ে দিয়েছেন মিথ্যা অপবাদদাতার দিকে। ফলে বাস্তবে গোটা বিধান জুড়েই রহমত বয়ে চলে। এ আয়াত বিচারের একটি বিধান বর্ণনা করে, কোনো জীবিত মানুষের বিরুদ্ধে কিছুর অনুমতি দেয় না: হাত তোলা নয়, কানে কানে অপবাদ নয়, কোনো পরিবারের আইন নিজের হাতে তুলে নেওয়া নয়। আমার কাছে এ চায় আরও কঠিন, আরও নীরব কাজ: নিজের পবিত্রতা আগলে রাখা, আর প্রতিবেশীর সুনামকে নিজের সুনামের মতো আগলে রাখা।"
          }
        ]
      }
    ]
  },
  "24:3": {
    "sections": [
      {
        "h": {
          "en": "Told From Both Sides",
          "bn": "দুই দিক থেকেই বলা"
        },
        "p": [
          {
            "en": "Az-zani la yankihu illa zaniyatan aw mushrikah. The verse before, 24:2, belongs to a court and its proof. Here the subject is who joins with whom: the man given to zina with a woman like him or an idolatress, and the woman with a man like her or an idolater. It closes by saying that this has been forbidden to the believers. Al-Qurtubi remarks that the matter is told twice, for emphasis and to take it from both sides.",
            "bn": "আয-যানী লা ইয়ানকিহু ইল্লা যানিয়াতান আও মুশরিকাহ। আগের আয়াত ২৪:২ আদালত আর তার প্রমাণের বিষয়। এ আয়াত বলছে কে কার সঙ্গে জোড়ে। যিনায় ডুবে থাকা পুরুষ জোড়ে তারই মতো নারী বা মুশরিক নারীর সঙ্গে, আর তেমন নারী জোড়ে তারই মতো পুরুষ বা মুশরিক পুরুষের সঙ্গে। শেষে বলা হয়েছে, মুমিনদের জন্য তা হারাম। কুরতুবী খেয়াল করিয়ে দেন, কথাটা দুবার এসেছে জোর দিতে, আর দুই দিক থেকেই বিষয়টা ধরতে।"
          },
          {
            "en": "Al-Baghawi opens his comment by saying that the scholars differed over both the meaning of this verse and its ruling, and al-Qurtubi counts six ways of reading it. This page sets out the main readings with the names of those who held them. It chooses none of them and gives no ruling on anyone's marriage; a real case belongs with a qualified scholar who can hear all of it. The verse describes conduct. It is not a name to pin on a person.",
            "bn": "বাগাভী আলোচনা শুরুই করেন এ কথা দিয়ে যে আয়াতটির অর্থ আর হুকুম, দুটো নিয়েই আলেমদের মতভেদ আছে। কুরতুবী একে বোঝার ছয়টি ধরন গুনেছেন। এ লেখায় প্রধান মতগুলো থাকছে, কে কোনটা বলেছেন তার নামসহ। কোনোটা বেছে নেওয়া হচ্ছে না, কারও বিয়ে নিয়ে ফতোয়াও দেওয়া হচ্ছে না। বাস্তব কোনো ঘটনা থাকলে তা যোগ্য আলেমের কাছে নেওয়া উচিত, যিনি পুরোটা শুনতে পারবেন। আয়াতটি আচরণের বর্ণনা দেয়। কারও গায়ে সেঁটে দেওয়ার নাম এটা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb, Two Senses",
          "bn": "এক ক্রিয়া, দুই মানে"
        },
        "p": [
          {
            "en": "Much turns on the verb yankihu. It can mean to marry, and it can mean the physical union itself. At-Tabari relays the second sense here from Ibn 'Abbas (RA), Sa'id ibn Jubayr, 'Ikrima and ad-Dahhak: zina is committed only with someone who is also committing it, or with an idolater. Read this way, the sentence is not about weddings. Its aim, as al-Qurtubi describes this reading, is to show how ugly zina is. Ibn Kathir's gloss speaks of a partner who goes along with what the man wants. Someone who was forced does not fit that description.",
            "bn": "অনেকটাই নির্ভর করছে ইয়ানকিহু ক্রিয়াটির উপর। এর মানে বিয়ে করা হতে পারে, আবার দৈহিক মিলনও হতে পারে। তাবারী এখানে দ্বিতীয় অর্থটি আনেন ইবন আব্বাস (রাঃ), সাঈদ ইবন জুবায়র, ইকরিমা ও দাহহাক থেকে: যিনা হয় কেবল এমন কারও সঙ্গে যে নিজেও যিনা করছে, কিংবা কোনো মুশরিকের সঙ্গে। এভাবে পড়লে বাক্যটি বিয়ে নিয়ে নয়। কুরতুবীর বর্ণনায় এ মতে আয়াতের উদ্দেশ্য যিনা কত কুৎসিত তা দেখানো। ইবন কাসীরের ব্যাখ্যায় সঙ্গীটি এমন কেউ, যে পুরুষটির চাওয়ায় সায় দেয়। যার উপর জোর করা হয়েছে, তার সঙ্গে এ বর্ণনা মেলে না।"
          },
          {
            "en": "Az-Zajjaj objected: in the Book of Allah, he said, nikah is known only as marriage. Al-Qurtubi answers that this is not so, and points to 2:230, until she marries another husband, where the Prophet ﷺ explained that union is meant. At-Tabari also prefers the sense of union, and joins it to the occasion told in the next section. His reason: it was already settled that a Muslim may not marry an idolater, so the verse cannot be allowing that. Nor, he says, does it mean that a believer who fell into zina cannot contract a marriage with a chaste Muslim woman.",
            "bn": "যাজ্জাজ এতে আপত্তি তোলেন। তাঁর কথা, আল্লাহর কিতাবে নিকাহ বলতে কেবল বিয়েই বোঝায়। কুরতুবী বলেন, তা ঠিক নয়। তিনি দেখান ২:২৩০ আয়াত, যেখানে আছে 'যতক্ষণ না সে অন্য স্বামীকে বিয়ে করে', আর নবী ﷺ সেখানে মিলনের অর্থই বুঝিয়ে দিয়েছেন। তাবারীও মিলনের অর্থটিই বেছে নেন, আর পরের অংশে বলা উপলক্ষের সঙ্গে তাকে মেলান। তাঁর কারণটা এই: মুসলিম আর মুশরিকের বিয়ে যে হারাম, তা আগে থেকেই স্থির। আয়াতটি তাই সেই অনুমতি দিতে পারে না। আবার যিনায় পড়ে যাওয়া মুমিন কোনো পবিত্র মুসলিম নারীকে বিয়ে করতে পারবে না, তাঁর মতে আয়াতের মানে তা-ও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Doors Marked With Flags",
          "bn": "দরজায় যাদের নিশান উড়ত"
        },
        "p": [
          {
            "en": "Another group tied the verse to people its first listeners could have pointed to. Mujahid, 'Ata', ash-Sha'bi, Qatada and az-Zuhri, in at-Tabari and al-Baghawi, speak of women known in the time before Islam for selling themselves. A report from Ibn 'Abbas (RA) mentions flags on their doors. In al-Baghawi's account, some of the emigrants reached Madina with no money and no clan, while these women were then the best provided for in the city. Some poor Muslims thought of marrying them so as to be supported. They asked the Messenger of Allah ﷺ, and the verse came down.",
            "bn": "আরেক দল আয়াতটিকে জুড়েছেন এমন মানুষদের সঙ্গে, প্রথম শ্রোতারা যাদের চিনতেন। তাবারী ও বাগাভীর বর্ণনায় মুজাহিদ, আতা, শা'বী, কাতাদা ও যুহরী বলেন ইসলামের আগের যুগের সেই নারীদের কথা, দেহ বিক্রির জন্য যাদের পরিচিতি ছিল। ইবন আব্বাস (রাঃ) থেকে আসা এক বর্ণনায় আছে তাদের দরজার নিশানের কথা। বাগাভী জানান, মুহাজিরদের কেউ কেউ মদিনায় এসেছিলেন খালি হাতে, পাশে গোত্রও ছিল না। ওদিকে শহরে তখন সবচেয়ে সচ্ছল ছিল এই নারীরা। কয়েকজন গরিব মুসলিম ভাবলেন, এদের বিয়ে করলে খরচটা চলে যাবে। তাঁরা রাসূলুল্লাহ ﷺ-এর কাছে অনুমতি চাইলেন, তখন আয়াতটি নাযিল হয়।"
          },
          {
            "en": "Read closely, these reports show more people than the women. A narration from Ibn 'Abbas (RA) in at-Tabari says that people used to hire out their slave girls in those houses, and the list 'Ikrima gives there names each woman as the slave girl of some named man. Their names are not repeated here. Later this same surah forbids masters to force slave women into that trade, and the reflection on 24:33 tells how Allah's forgiveness meets the woman who was compelled. Whoever speaks of them should remember who was hiring them out.",
            "bn": "মন দিয়ে পড়লে এসব বর্ণনায় শুধু নারীদের দেখা যায় না। তাবারীতে ইবন আব্বাস (রাঃ)-এর এক বর্ণনায় আছে, লোকেরা ওই সব ঘরে নিজেদের দাসীদের ভাড়া খাটাত। সেখানেই ইকরিমা যে তালিকা দেন, তাতে প্রত্যেক নারীর পরিচয় কোনো না কোনো পুরুষের দাসী হিসেবে, পুরুষটির নামও আছে। নারীদের নামগুলো এখানে আর বলা হলো না। এ সূরাই পরে মনিবদের নিষেধ করেছে দাসীদের জোর করে এ কাজে নামাতে। যাকে বাধ্য করা হয়েছিল, আল্লাহর ক্ষমা তাকে কীভাবে আগলে নেয়, ২৪:৩৩ আয়াতের আলোচনায় তা আছে। এদের কথা বলতে গেলে ভাড়া খাটাত কারা, সেটাও মনে রাখা দরকার।"
          }
        ]
      },
      {
        "h": {
          "en": "Marthad Asks Before Acting",
          "bn": "আগে জিজ্ঞেস করলেন মারসাদ"
        },
        "p": [
          {
            "en": "A second report is about one Companion. Abu Dawud (2051) and an-Nasa'i (3228) record that Marthad ibn Abi Marthad (RA), who used to bring captives out of Makkah, asked the Prophet ﷺ whether he might marry a woman he had known there. The Prophet ﷺ stayed silent until this verse came. Neither entry carries a grading. At-Tirmidhi (3177) tells it at greater length and calls it hasan gharib, so only its outline is given here. Some tell the same story for a different verse, as the reflection on 2:221 mentions.",
            "bn": "দ্বিতীয় বর্ণনাটি একজন সাহাবীকে নিয়ে। আবু দাউদ (২০৫১) ও নাসাঈ (৩২২৮) বর্ণনা করেন, মারসাদ ইবন আবি মারসাদ (রাঃ) মক্কা থেকে বন্দীদের বের করে আনতেন। সেখানে তাঁর পরিচিত এক নারীকে বিয়ে করতে পারবেন কি না, তিনি নবী ﷺ-কে জিজ্ঞেস করেন। এ আয়াত নাযিল হওয়া পর্যন্ত নবী ﷺ চুপ ছিলেন। দুই বর্ণনার কোনোটিতেই হাদীসের মান উল্লেখ নেই। তিরমিযী (৩১৭৭) ঘটনাটি আরও বিস্তারিত এনে একে হাসান গরীব বলেছেন। তাই এখানে শুধু মূল রেখাটুকু দেওয়া হলো। কেউ কেউ একই ঘটনা অন্য আয়াতের সঙ্গেও বলেন, ২:২২১ আয়াতের আলোচনায় তার উল্লেখ আছে।"
          },
          {
            "en": "In al-Baghawi's telling, the acquaintance belonged to the days before Islam. When she invited him, Marthad answered that Allah has forbidden zina, and when she spoke of marriage he said he would first ask the Messenger of Allah ﷺ. What the report shows is a man who asks before he acts. Al-Khattabi, quoted by al-Qurtubi, held that the answer was particular to that woman, who was not a believer. Al-Baghawi says the same of this whole group of reports: on their view the ban concerned those women only, and not people in general.",
            "bn": "বাগাভীর বর্ণনায় সেই পরিচয় ছিল ইসলামের আগের দিনগুলোর। নারীটি তাঁকে ডাকলে মারসাদ জবাব দেন, আল্লাহ যিনা হারাম করেছেন। সে বিয়ের কথা তুললে তিনি বলেন, আগে রাসূলুল্লাহ ﷺ-কে জিজ্ঞেস করে নেবেন। বর্ণনাটিতে আমরা দেখি এমন একজনকে, যিনি কিছু করার আগে জিজ্ঞেস করে নেন। কুরতুবীর উদ্ধৃতিতে খাত্তাবীর মত, উত্তরটি ছিল শুধু ওই নারীর ব্যাপারে, যে ঈমান আনেনি। এ ধরনের সব বর্ণনা নিয়ে বাগাভীও একই কথা বলেন: এঁদের মতে নিষেধটা ছিল কেবল ওই নারীদের বেলায়, সাধারণভাবে সবার জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Repetition Does to Taste",
          "bn": "বারবার করলে রুচি বদলায়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an prefers a reading it calls simple and safe: this part of the verse is not an injunction at all but describes a fact of life. Whoever keeps to zina loses character and taste, and is drawn to people of the same habit. The things marriage is for, being faithful, raising good children, taking charge of another person's needs for life, begin to feel like a burden. Al-Muyassar speaks in the same way of what such a person is content with. As-Sa'di adds that this sin stains the honour of the one who does it and of the one who joins in.",
            "bn": "মাআরিফুল কুরআন যে অর্থটি বেছে নেয়, তাকে বলে সহজ ও নিরাপদ। আয়াতের এ অংশ কোনো হুকুম নয়, জীবনের এক বাস্তবতার বর্ণনা। যে যিনা আঁকড়ে থাকে, তার চরিত্র আর রুচি নষ্ট হয়ে যায়, একই অভ্যাসের মানুষ তাকে টানে। বিয়ে যেসবের জন্য, অর্থাৎ বিশ্বস্ত থাকা, নেক সন্তান গড়ে তোলা, সারা জীবন আরেকজনের দায়িত্ব নেওয়া, সেগুলোই তখন বোঝা মনে হয়। এমন মানুষ কিসে সন্তুষ্ট থাকে, মুয়াসসারও একইভাবে সে কথা বলে। সা'দী যোগ করেন, এ গুনাহ যে করে তার সম্মানে দাগ লাগায়, যে তাতে শরিক হয় তার সম্মানেও।"
          },
          {
            "en": "Why is the idolater named beside them? Ibn Kathir explains that such a person does not see the act as forbidden. In Ma'arif's description, someone sunk in the habit stops caring whether a union is lawful or not, and so comes to stand close to one who never held it unlawful. The same commentary sets a limit to its reading. The verse, it says, puts no bar before such a man or woman who marries a chaste person to keep a home, to have children or to lead a pure life.",
            "bn": "পাশে মুশরিকের নাম কেন? ইবন কাসীর বলেন, এমন মানুষ কাজটাকে হারামই মনে করে না। মাআরিফের বর্ণনায়, অভ্যাসে ডুবে যাওয়া মানুষ সম্পর্কটা হালাল না হারাম, তার পরোয়া করা ছেড়ে দেয়। ফলে সে গিয়ে দাঁড়ায় তার কাছাকাছি, যে কোনোদিন একে হারাম ভাবেইনি। নিজের এ ব্যাখ্যার একটা সীমাও তাফসীরটি টেনে দেয়। এমন কোনো পুরুষ বা নারী যদি সংসার করতে, সন্তান নিতে বা পবিত্র জীবন কাটাতে কোনো পবিত্র মানুষকে বিয়ে করে, আয়াতটি তাতে বাধা দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Aside, or Still Standing",
          "bn": "তুলে নেওয়া, নাকি বহাল"
        },
        "p": [
          {
            "en": "A third group read the verse as a general rule that was later lifted. Sa'id ibn al-Musayyib, in at-Tabari and through Malik in al-Qurtubi, said that it was abrogated by a verse further on in the surah, 24:32, which says to marry off the unmarried among you; such women, he said, are among the unmarried of the Muslims. Ash-Shafi'i agreed with him, and an-Nahhas said most scholars hold this. Al-Qurtubi also records early scholars who called the verse standing and not abrogated. Ma'arif al-Qur'an says that on its own reading there is no need to call it cancelled.",
            "bn": "তৃতীয় দলের মতে আয়াতটি ছিল সাধারণ এক হুকুম, পরে তা তুলে নেওয়া হয়। সাঈদ ইবনুল মুসাইয়াবের কথা তাবারী এনেছেন, কুরতুবী এনেছেন মালিকের সূত্রে। তিনি বলেন, এ সূরারই পরের এক আয়াত একে রহিত করেছে, ২৪:৩২, যেখানে আছে তোমাদের মধ্যে যারা অবিবাহিত তাদের বিয়ে দাও। এমন নারীরাও মুসলিমদের অবিবাহিতদের মধ্যেই পড়ে। শাফিঈ তাঁর সঙ্গে একমত, আর নাহহাস বলেন, অধিকাংশ আলেমের মত এটাই। কুরতুবী আগের যুগের এমন আলেমদের কথাও আনেন, যাঁরা আয়াতটিকে বহাল বলেছেন, রহিত নয়। মাআরিফুল কুরআন বলে, তার ব্যাখ্যা ধরলে একে রহিত বলার দরকারই পড়ে না।"
          },
          {
            "en": "On marriage itself the positions stand apart. Ibn Kathir reports from Ahmad ibn Hanbal that a contract between a chaste person and someone who continues in zina is not valid until that person repents, and is valid afterwards, for man and woman alike. As-Sa'di and al-Muyassar also read a prohibition that lasts until repentance. Ma'arif al-Qur'an reports that Abu Hanifa, Malik, ash-Shafi'i and the majority hold a marriage between such a person and a chaste spouse valid. About a couple who marry after zina between them, al-Qurtubi relays a stern saying from Ibn Mas'ud (RA), and from Ibn 'Abbas (RA) that its beginning was unlawful and its end is marriage.",
            "bn": "বিয়ের প্রশ্নে মতগুলো আলাদাই থাকে। ইবন কাসীর জানান, আহমাদ ইবন হাম্বলের মতে পবিত্র কোনো মানুষের সঙ্গে যিনায় লেগে থাকা কারও বিয়ের চুক্তি তওবা না করা পর্যন্ত শুদ্ধ নয়, তওবার পরে শুদ্ধ। পুরুষ আর নারী, দুজনের বেলাতেই এক কথা। সা'দী ও মুয়াসসারও এখানে তওবা পর্যন্ত নিষেধই বোঝেন। মাআরিফুল কুরআন জানায়, আবু হানীফা, মালিক, শাফিঈ ও অধিকাংশের মতে তেমন কারও সঙ্গে পবিত্র কারও বিয়ে শুদ্ধ। নিজেদের মধ্যে যিনার পরে যারা বিয়ে করে, তাদের নিয়ে কুরতুবী ইবন মাসউদ (রাঃ)-এর এক কঠোর কথা আনেন। আবার ইবন আব্বাস (রাঃ) থেকে আনেন, এর শুরুটা ছিল হারাম আর শেষটা বিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Forbidden: Which of the Two?",
          "bn": "হারাম হলো কোনটি"
        },
        "p": [
          {
            "en": "Wa hurrima dhalika 'ala l-mu'minin: and that has been forbidden to the believers. What is 'that'? At-Tabari says zina, since zina is the nikah he takes the verse to be naming. Ibn Kathir relays the same from Ibn 'Abbas (RA): Allah has forbidden zina to the believers. Qatada and Muqatil ibn Hayyan took it as marrying women of that trade, and as-Sa'di as marrying a man or a woman who persists in zina. Ma'arif al-Qur'an finds the first view clear in itself but far-fetched in this setting, and refers the word to the marriages just mentioned.",
            "bn": "ওয়া হুররিমা যালিকা আলাল মু'মিনীন: আর তা মুমিনদের জন্য হারাম করা হয়েছে। এই 'তা' কী? তাবারী বলেন যিনা, কারণ তাঁর মতে আয়াতে নিকাহ বলতে যিনাকেই বোঝানো হয়েছে। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে একই কথা আনেন: আল্লাহ মুমিনদের উপর যিনা হারাম করেছেন। কাতাদা ও মুকাতিল ইবন হাইয়ান বুঝেছেন ওই পেশার নারীদের বিয়ে করা। সা'দী বুঝেছেন যিনায় লেগে থাকা পুরুষ বা নারীকে বিয়ে করা। মাআরিফুল কুরআনের মতে প্রথম অর্থে কোনো জটিলতা নেই, তবে এ প্রসঙ্গে তা দূরের। শব্দটিকে সে ফেরায় একটু আগে বলা বিয়েগুলোর দিকে।"
          },
          {
            "en": "Ibn Kathir sets two other verses beside this one. In 4:25 the words are about women, chaste, not given to zina and not taking secret companions; in 5:5 nearly the same words are about men. What is asked of one is asked of the other. On this much the readings do not pull apart: zina is forbidden to the believers. The difference lies in what this one sentence rules about a contract, not in whether chastity matters.",
            "bn": "ইবন কাসীর এর পাশে আরও দুটি আয়াত রাখেন। ৪:২৫ আয়াতে কথাটা নারীদের নিয়ে: তারা হবে পবিত্র, যিনায় জড়াবে না, গোপন সঙ্গীও রাখবে না। ৫:৫ আয়াতে প্রায় একই কথা পুরুষদের নিয়ে। একজনের কাছে যা চাওয়া হয়েছে, অন্যজনের কাছেও তা-ই। এটুকুতে মতগুলোর মধ্যে টানাটানি নেই: যিনা মুমিনের জন্য হারাম। মতভেদ হলো এই একটি বাক্য বিয়ের চুক্তি নিয়ে কী হুকুম দেয়, তা নিয়ে। পবিত্রতার দাম আছে কি না, তা নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "He Had Already Turned Back",
          "bn": "সে তো ফিরেই এসেছিল"
        },
        "p": [
          {
            "en": "Ibn Kathir brings a scene from Ibn Abi Hatim. A man told Ibn 'Abbas (RA) that he used to go to a woman for what Allah had forbidden him, that Allah then granted him repentance, and that he now wished to marry her. People had told him that such a man marries only a woman like that. Ibn 'Abbas answered: \"This is not about that. Marry her, and whatever sin there is in it is on me.\" (our translation) It is a Companion's answer to one man, and Ibn Kathir gives it no grading.",
            "bn": "ইবন আবি হাতিমের সূত্রে ইবন কাসীর একটি ঘটনা আনেন। এক লোক ইবন আব্বাস (রাঃ)-কে বলল, আল্লাহ যা হারাম করেছেন সে কাজে সে এক নারীর কাছে যেত। তারপর আল্লাহ তাকে তওবার তাওফীক দিয়েছেন, এখন সে তাকে বিয়ে করতে চায়। লোকে তাকে বলেছে, এমন পুরুষ তো কেবল তেমন নারীকেই বিয়ে করে। ইবন আব্বাস বললেন: \"এ আয়াত ওই বিষয়ে নয়। তুমি তাকে বিয়ে করো, এতে কোনো গুনাহ থাকলে তা আমার উপর।\" (আমাদের অনুবাদ) এটি একজন মানুষকে দেওয়া একজন সাহাবীর জবাব। ইবন কাসীর এর মান উল্লেখ করেননি।"
          },
          {
            "en": "See what the people around him had done. They took this verse and held it over a man who had already turned back. Ma'arif al-Qur'an says the word in this verse is used for men and women who do not repent and who stick to the habit. The surah itself opens the way back two verses later, in 24:5, for those who wronged others with their tongues, and 25:70 opens it after zina by name. A past that someone has left with Allah is not ours to keep alive.",
            "bn": "আশপাশের লোকেরা কী করেছিল, খেয়াল করুন। যে মানুষ আগেই ফিরে এসেছে, এ আয়াত তুলে তারা তাকেই আটকাচ্ছিল। মাআরিফুল কুরআন বলে, আয়াতের শব্দটি সেই নারী-পুরুষের জন্য, যারা তওবা করে না, অভ্যাসটা আঁকড়ে থাকে। জিহ্বা দিয়ে যারা অন্যের ক্ষতি করেছে, দুই আয়াত পরেই ২৪:৫ তাদের ফেরার পথ খুলে দেয়। আর ২৫:৭০ যিনার নাম নিয়েই তার পরের পথ খুলে দেয়। যে অতীত কেউ আল্লাহর কাছে ছেড়ে এসেছে, তা জিইয়ে রাখার অধিকার আমাদের নেই।"
          },
          {
            "en": "As-Sa'di brings under this verse the opening of a hadith that Muslim records in several narrations. One of them, from Abu Hurayra (RA), reads: \"A fornicator who fornicates is not a believer as long as he commits fornication, and no one who steals is a believer as long as he commits theft, and no one who drinks wine is a believer as long as he drinks it, and repentance may be accepted after that.\" (Sahih Muslim 57) As-Sa'di explains that such a person is not thereby an idolater; what is withheld is the praise of full faith. This narration ends on repentance.",
            "bn": "এ আয়াতের আলোচনায় সা'দী একটি হাদীসের শুরুর অংশ আনেন। মুসলিম হাদীসটি কয়েকভাবে বর্ণনা করেছেন। আবু হুরায়রা (রাঃ) থেকে তার একটি: \"যিনাকারী যখন যিনা করে তখন সে মুমিন থাকে না, চোর যখন চুরি করে তখন সে মুমিন থাকে না, মদ্যপায়ী যখন মদ পান করে তখন সে মুমিন থাকে না, আর এরপরও তওবার সুযোগ সামনে থাকে।\" (সহীহ মুসলিম ৫৭; আমাদের অনুবাদ) সা'দী বুঝিয়ে দেন, এতে মানুষটি মুশরিক হয়ে যায় না। পূর্ণ ঈমানের যে প্রশংসা, সেটুকু তার জন্য বলা হয় না। এ বর্ণনার শেষ কথা তওবা।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody Is Named Here",
          "bn": "এ আয়াত কারও পরিচয় নয়"
        },
        "p": [
          {
            "en": "Some things need saying plainly. The verse describes a conduct that is chosen and kept to. It does not speak of people who were assaulted or forced; 24:33 answers compulsion with Allah's forgiveness and mercy for them. It does not invite guesses about a neighbour, a divorced woman, a convert or a suitor, for the very next verse, 24:4, punishes whoever accuses a chaste person without four witnesses. It licenses nothing against any living person or community: no insult, no exposure, no harm in the name of honour.",
            "bn": "কিছু কথা সোজাসুজি বলা দরকার। আয়াতটি এমন আচরণের বর্ণনা, যা মানুষ নিজে বেছে নেয় আর আঁকড়ে থাকে। যে নির্যাতনের শিকার হয়েছে বা যার উপর জোর করা হয়েছে, এ কথা তাকে নিয়ে নয়। যাকে বাধ্য করা হয়েছে, ২৪:৩৩ তাকে শোনায় আল্লাহর ক্ষমা আর দয়ার কথা। প্রতিবেশী, তালাকপ্রাপ্ত নারী, নওমুসলিম বা বিয়ের পাত্র-পাত্রী নিয়ে আন্দাজ করার ডাকও এখানে নেই। ঠিক পরের আয়াত ২৪:৪ তাকেই শাস্তি দেয়, যে চারজন সাক্ষী ছাড়া পবিত্র কাউকে অপবাদ দেয়। জীবিত কোনো মানুষ বা সমাজের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না: অপমান নয়, গোপন কথা ফাঁস নয়, সম্মানের নামে ক্ষতিও নয়।"
          },
          {
            "en": "What remains is for the reader alone. If I am looking for a spouse, I can ask about character as seriously as I ask about income, and offer the same chastity I hope to find. If I have fallen and come back, this verse is not my name, and I need not let anyone make it so. And if I know of someone's fall, the best I can do with that knowledge is to cover it and to pray for them.",
            "bn": "বাকিটুকু শুধু পাঠকের নিজের জন্য। জীবনসঙ্গী খুঁজতে গেলে আয়-রোজগারের মতোই গুরুত্ব দিয়ে চরিত্রের খোঁজ নিতে পারি, আর যে পবিত্রতা আশা করি তা নিজেও দিতে পারি। পড়ে গিয়ে যদি ফিরে এসে থাকি, এ আয়াত আমার পরিচয় নয়, কাউকে তা বানাতেও দেব না। আর কারও পড়ে যাওয়ার কথা যদি জানি, সে জানা নিয়ে সবচেয়ে ভালো কাজ হলো তা ঢেকে রাখা, আর তার জন্য দোয়া করা।"
          }
        ]
      }
    ]
  },
  "24:4": {
    "sections": [
      {
        "h": {
          "en": "From the Deed to the Charge",
          "bn": "কাজ থেকে অভিযোগের দিকে"
        },
        "p": [
          {
            "en": "The surah's rulings open with the penalty for zina in 24:2. This verse turns from those who commit indecency to those who speak of it. As-Sa'di draws the line between them: having made the matter of the fornicator grave, Allah then made grave the act of assaulting people's honour by accusing them of zina. The order says something. The same law that punishes the deed punishes the unproven charge, and its penalty falls on the owner of the tongue, not on the person he named.",
            "bn": "সূরার বিধানগুলোর শুরু ২৪:২ আয়াতে, ব্যভিচারের শাস্তি দিয়ে। এ আয়াত চোখ ফেরায় যারা অশ্লীল কাজ করে তাদের দিক থেকে যারা তা নিয়ে কথা বলে তাদের দিকে। সা'দী দুটোর মধ্যে যোগসূত্রটা দেখান। ব্যভিচারীর বিষয়টি গুরুতর করে দেখানোর পর আল্লাহ গুরুতর করে দেখালেন ব্যভিচারের অপবাদ দিয়ে মানুষের সম্মানে হাত দেওয়াকে। এই ক্রমের মধ্যেই একটা কথা আছে। যে আইন কাজের শাস্তি দেয়, সেই আইনই প্রমাণহীন অভিযোগেরও শাস্তি দেয়। আর সেই শাস্তি পড়ে জিভের মালিকের উপর, যার নাম সে নিয়েছে তার উপর নয়।"
          },
          {
            "en": "On what occasioned the verse, the reports differ. At-Tabari relates that Khusayf asked Sa'id ibn Jubayr which was worse, zina or accusing a chaste woman. Sa'id said zina; when Khusayf recited this verse, he replied that it concerned the affair of 'A'isha (RA) specifically. At-Tabari also relates that ad-Dahhak said it concerns the women of the Muslims. Al-Qurtubi records Sa'id's view, then adds under 'it is said' that it came down about slanderers in general, not about that one event. That story has its own verses; this one states the law.",
            "bn": "আয়াতটি কোন উপলক্ষে নাযিল হয়েছিল, সে বিষয়ে বর্ণনা এক রকম নয়। তাবারী বর্ণনা করেন, খুসাইফ সাঈদ ইবন জুবাইরকে জিজ্ঞেস করেছিলেন, কোনটা বেশি গুরুতর, ব্যভিচার নাকি সতী নারীকে অপবাদ দেওয়া? সাঈদ বললেন, ব্যভিচার। খুসাইফ তখন এ আয়াত পড়ে শোনালে তিনি বললেন, এটা বিশেষভাবে আয়েশা (রাঃ)-এর ঘটনা নিয়ে। তাবারী আরও বর্ণনা করেন, দাহহাকের মতে আয়াতটি মুসলিম নারীদের সবার ব্যাপারে। কুরতুবী সাঈদের মত উল্লেখ করে 'বলা হয়' কথাটি দিয়ে আনেন যে, আয়াতটি ওই একটি ঘটনা নয়, বরং সাধারণভাবে অপবাদদাতাদের নিয়েই নাযিল হয়েছে। সেই ঘটনার জন্য আলাদা আয়াত আছে। এ আয়াত শুধু বিধানটা জানিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wound Dealt by the Tongue",
          "bn": "জিভের দেওয়া ক্ষত"
        },
        "p": [
          {
            "en": "Yarmuna means, literally, they throw. At-Tabari glosses the phrase as those who revile chaste women and cast zina at them. Al-Qurtubi explains why a word for throwing was borrowed here: an accusation is harm done by speech, and he cites the poet an-Nabigha, 'the wound of the tongue is like the wound of the hand.' The same act, he notes, is called qadhf, another word for hurling. A stone and a sentence travel alike: once thrown, neither comes back to the hand that let it go.",
            "bn": "ইয়ারমূনা শব্দের আক্ষরিক অর্থ, তারা ছুড়ে মারে। তাবারী এর ব্যাখ্যা দেন এভাবে: যারা সতী নারীদের গালমন্দ করে আর তাদের দিকে ব্যভিচারের অভিযোগ ছুড়ে দেয়। ছুড়ে মারার শব্দটা এখানে কেন ধার নেওয়া হলো, কুরতুবী তা বুঝিয়ে বলেন। অপবাদ হলো কথা দিয়ে দেওয়া কষ্ট। সঙ্গে তিনি কবি নাবিগার পঙক্তি আনেন: 'জিভের ক্ষত হাতের ক্ষতের মতোই।' তিনি জানান, একই কাজকে কাযফও বলা হয়, সেটাও ছুড়ে ফেলারই আরেক শব্দ। পাথর আর কথা একইভাবে ছোটে। একবার ছুড়ে দিলে কোনোটাই আর ছুড়ে দেওয়া হাতে ফেরে না।"
          },
          {
            "en": "What is thrown? The verse does not name it, but as-Sa'di says the context shows it is the charge of zina, and al-Baghawi gives its plain form: to say to someone 'you committed zina' or 'O zani'. Ma'arif al-Qur'an, drawing on al-Jassas and al-Hidayah, reads the four witnesses as the proof of this: four are required only for zina, so the eighty lashes belong to that charge alone. A false accusation of any other crime is still punishable, it adds, but by a discretionary penalty (ta'zir), not by this fixed penalty.",
            "bn": "ছুড়ে দেওয়া হয় কী? আয়াত তা নাম ধরে বলেনি। সা'দী বলেন, প্রসঙ্গ থেকেই বোঝা যায় এটা ব্যভিচারের অভিযোগ। বাগাভী তার সাদামাটা রূপটা দেখান: কাউকে বলা, 'তুমি ব্যভিচার করেছ' কিংবা 'হে ব্যভিচারী'। মাআরিফুল কুরআন জাসসাস ও হিদায়ার সূত্রে চার সাক্ষীর শর্তকেই এর প্রমাণ ধরে। চারজন সাক্ষী লাগে কেবল ব্যভিচারের বেলায়, তাই আশি বেত্রাঘাত শুধু এই অভিযোগের জন্য। অন্য কোনো অপরাধের মিথ্যা অভিযোগেও শাস্তি আছে, তবে তা বিচারকের বিবেচনার শাস্তি, তা'যীর। এই নির্ধারিত শাস্তি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Chaste Women, and Men Too",
          "bn": "সতী নারী, পুরুষও"
        },
        "p": [
          {
            "en": "Al-muhsanat are the chaste. Ibn Kathir defines them here as women who are free, adult and chaste; at-Tabari as the chaste among the free Muslim women. Al-Baghawi lists five conditions for this protection: Islam, sanity, adulthood, freedom, and chastity from zina. Al-Qurtubi counts nine conditions for the penalty in all: two in the accuser, two in the charge and five in the accused. Where the accused lacks them, the slanderer is still not let off; as-Sa'di and al-Baghawi both say he receives a discretionary punishment instead.",
            "bn": "মুহসানাত মানে সচ্চরিত্রা নারী। ইবন কাসীর এখানে তাদের সংজ্ঞা দেন স্বাধীন, প্রাপ্তবয়স্ক ও সতী নারী হিসেবে। তাবারীর ভাষায়, স্বাধীন মুসলিম নারীদের মধ্যে যারা সতী। বাগাভী এই সুরক্ষার পাঁচটি শর্ত গুনিয়ে দেন: ইসলাম, সুস্থ বুদ্ধি, প্রাপ্তবয়স, স্বাধীনতা আর ব্যভিচার থেকে পবিত্রতা। কুরতুবী শাস্তির জন্য মোট নয়টি শর্ত গোনেন। দুটি অপবাদদাতার মধ্যে, দুটি অভিযোগের বিষয়ে, আর পাঁচটি যাকে অপবাদ দেওয়া হলো তার মধ্যে। এসব শর্ত পূরণ না হলেও অপবাদদাতা ছাড় পায় না। সা'দী ও বাগাভী দুজনেই বলেন, তখন তাকে তা'যীর দেওয়া হবে।"
          },
          {
            "en": "The verse names women, yet men are covered. Ibn Kathir says that if the accused is a man, his accuser is flogged likewise, and 'there is no dispute among the scholars about this'. As-Sa'di: men likewise, with no difference. Al-Muyassar renders the word as 'chaste souls, of women and men'. Al-Qurtubi gives the reason for the wording: women are named because the matter weighs more on them, and casting indecency at them is uglier and more wounding; men are included by meaning and by the consensus of the Ummah.",
            "bn": "আয়াতে নাম এসেছে নারীদের, তবু পুরুষেরাও এর আওতায়। ইবন কাসীর বলেন, অভিযুক্ত পুরুষ হলে তার অপবাদদাতাকেও একইভাবে বেত্রাঘাত করা হবে, আর 'এ নিয়ে আলেমদের মধ্যে কোনো বিরোধ নেই'। সা'দীর কথাও তাই: পুরুষেরাও, কোনো পার্থক্য নেই। মুয়াসসার শব্দটির অর্থ করে 'নারী ও পুরুষের মধ্যে যারা সচ্চরিত্র'। নারীদের নাম কেন এল, কুরতুবী তার কারণ বলেন। বিষয়টা তাদের বেলায় বেশি গুরুতর, আর তাদের দিকে অশ্লীলতার অপবাদ ছোড়া বেশি জঘন্য, মনে বেশি আঘাত দেয়। পুরুষেরা ঢুকে পড়েন অর্থের দিক থেকে, আর উম্মাহর ইজমা দিয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Jassas, adds that the verse pictures male accusers and a female accused only because of common practice or its occasion: a woman who accuses, or a man accused by a man, falls under the same eighty lashes. Al-Qurtubi also records other readings of the word. Az-Zahrawi took it as 'the chaste souls', which covers both sexes; a group took it as the chaste private parts, as in 'she who guarded her chastity' (21:91); and it is said the outside woman is named first so that a husband's accusation of his wife in 24:6 can follow it.",
            "bn": "মাআরিফুল কুরআন জাসসাসের সূত্রে আরও বলে, আয়াতে অভিযোগকারীকে পুরুষ আর অভিযুক্তকে নারী হিসেবে দেখানো হয়েছে কেবল সচরাচর যা ঘটে সে কারণে, কিংবা নাযিলের উপলক্ষের কারণে। নারী অভিযোগ তুললে, বা পুরুষ পুরুষকে অপবাদ দিলেও একই আশি বেত্রাঘাত। কুরতুবী শব্দটির আরও কয়েকটি ব্যাখ্যা উল্লেখ করেন। যাহরাভীর মতে এর অর্থ 'সচ্চরিত্র প্রাণগুলো', যা শব্দের দিক থেকেই নারী-পুরুষ দুজনকে ধরে। একদলের মতে এর অর্থ লজ্জাস্থানের পবিত্রতা, যেমন ২১:৯১ আয়াতে 'যে নিজের সতীত্ব রক্ষা করেছিল'। আবার বলা হয়, বাইরের নারীর কথা আগে এসেছে যাতে ২৪:৬ আয়াতে স্ত্রীর বিরুদ্ধে স্বামীর অভিযোগের বিধান তার পরে আসতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Witnesses or Silence",
          "bn": "চার সাক্ষী, নয়তো নীরবতা"
        },
        "p": [
          {
            "en": "Then the condition: thumma lam ya'tu bi-arba'ati shuhada', and then they do not bring four witnesses. At-Tabari describes them as four upright witnesses who testify that they saw the act; as-Sa'di as upright men who testify to it explicitly. Ibn Kathir notes the other side: if the accuser does bring proof, the penalty is turned away from him. Al-Baghawi adds that if the accused admits it, or four witnesses testify, the accuser's penalty falls away, because it is the penalty for a lie, and his truthfulness has now been established.",
            "bn": "এরপর শর্ত: সুম্মা লাম ইয়া'তূ বিআরবাআতি শুহাদা, তারপর তারা চারজন সাক্ষী আনতে পারে না। তাবারীর বর্ণনায়, চারজন ন্যায়পরায়ণ সাক্ষী, যারা সাক্ষ্য দেবে যে কাজটা তারা নিজের চোখে দেখেছে। সা'দীর ভাষায়, ন্যায়পরায়ণ পুরুষ, যারা স্পষ্ট ভাষায় সাক্ষ্য দেবে। ইবন কাসীর উল্টো দিকটাও বলেন। অভিযোগকারী প্রমাণ হাজির করতে পারলে শাস্তি তার উপর থেকে সরে যায়। বাগাভী যোগ করেন, অভিযুক্ত নিজে স্বীকার করলে বা চারজন সাক্ষ্য দিলে অভিযোগকারীর শাস্তি বাতিল হয়ে যায়। কারণ শাস্তিটা ছিল মিথ্যা অপবাদের, আর এখন তার সত্যবাদিতা প্রমাণিত।"
          },
          {
            "en": "Why four, when two witnesses settle most claims? Al-Qurtubi answers in one line: of all rights, zina alone requires four witnesses, out of mercy to His servants and as a covering for them. Ma'arif al-Qur'an draws out the practical effect. A man will risk this charge only when he has seen the act himself and is sure that three other honest men saw it too and will testify, since otherwise he alone faces eighty lashes. Al-Qurtubi also relays a case in which 'Umar (RA) flogged three witnesses when the fourth held back.",
            "bn": "বেশিরভাগ দাবি মীমাংসায় দুজন সাক্ষীই যথেষ্ট, তাহলে এখানে চারজন কেন? কুরতুবী এক বাক্যে উত্তর দেন। সব হকের মধ্যে কেবল ব্যভিচারেই চারজন সাক্ষী লাগে, বান্দাদের প্রতি রহমত হিসেবে, আর তাদের দোষ ঢেকে রাখার জন্য। মাআরিফুল কুরআন এর বাস্তব ফলটা দেখায়। কেউ এ অভিযোগের ঝুঁকি নেবে কেবল তখনই, যখন সে নিজে কাজটা দেখেছে এবং নিশ্চিত যে আরও তিনজন সৎ মানুষও দেখেছে আর সাক্ষ্য দেবে। নইলে আশি বেত্রাঘাত তাকে একাই খেতে হবে। কুরতুবী উমর (রাঃ)-এর একটি ঘটনাও উল্লেখ করেন, যেখানে চতুর্থজন পিছিয়ে যাওয়ায় তিনি বাকি তিন সাক্ষীকে বেত্রাঘাত করেছিলেন।"
          },
          {
            "en": "Does this leave wrongdoing unpunished? Ma'arif al-Qur'an raises the objection and answers it. The four-witness condition belongs only to the fixed penalty for zina. Conduct short of it, such as an unrelated man and woman seen together in a compromising state, can be testified to without that condition, and the judge may punish it at his discretion. A lone eyewitness, it says, need not testify to zina itself, but may testify to what he saw of that conduct, and the judge can act once it is established.",
            "bn": "তাহলে কি অন্যায়কারীরা পার পেয়ে যাবে? মাআরিফুল কুরআন প্রশ্নটা তুলে নিজেই জবাব দেয়। চার সাক্ষীর শর্ত শুধু ব্যভিচারের নির্ধারিত শাস্তির জন্য। এর চেয়ে নিচের আচরণ, যেমন দুজন গাইরে মাহরাম নারী-পুরুষকে আপত্তিকর অবস্থায় দেখা গেলে, সে বিষয়ে সাক্ষ্য দিতে এই শর্ত নেই। বিচারক নিজের বিবেচনায় তার শাস্তি দিতে পারেন। একা কোনো প্রত্যক্ষদর্শী, মাআরিফের ভাষায়, ব্যভিচারের সাক্ষ্য দিতে বাধ্য নয়। তবে ওই আচরণের যা সে দেখেছে, সেটুকুর সাক্ষ্য দিতে পারে, আর তা প্রমাণিত হলে বিচারক ব্যবস্থা নিতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Rulings on the Accuser",
          "bn": "অপবাদদাতার উপর তিন বিধান"
        },
        "p": [
          {
            "en": "Fa-jliduhum thamanina jaldatan: lash them eighty lashes. Ibn Kathir counts three rulings that fall on an accuser who brings no proof. He is lashed eighty times; his testimony is rejected for good; and he becomes a fasiq, not upright, 'neither with Allah nor with people'. Al-Qurtubi defines jald as striking, a word tied to the skin, jild. As-Sa'di describes the whip: a middling whip, which hurts but is not pushed to the point of ruin, 'because the aim is discipline, not destruction'.",
            "bn": "ফাজলিদূহুম সামানীনা জালদাতান: তাদের আশিটি বেত্রাঘাত কর। প্রমাণ আনতে না পারা অভিযোগকারীর উপর ইবন কাসীর তিনটি বিধান গোনেন। তাকে আশিটি বেত্রাঘাত করা হবে। তার সাক্ষ্য চিরকালের জন্য প্রত্যাখ্যাত হবে। আর সে হয়ে যাবে ফাসিক, ন্যায়পরায়ণ নয়, 'না আল্লাহর কাছে, না মানুষের কাছে'। কুরতুবী জালদের অর্থ বলেন আঘাত করা, শব্দটা জড়িয়ে আছে চামড়ার সঙ্গে, যার আরবি জিল্দ। চাবুকটা কেমন হবে, সা'দী তা বলেন: মাঝারি ধরনের, যাতে ব্যথা লাগে, কিন্তু এত বাড়াবাড়ি নয় যে মানুষটা শেষ হয়ে যায়। কারণ 'উদ্দেশ্য শিক্ষা দেওয়া, ধ্বংস করা নয়'।"
          },
          {
            "en": "The lashes end, but the second ruling outlasts them. Wa la taqbalu lahum shahadatan abada: and do not accept from them any testimony, ever. Al-Qurtubi says 'ever' spans the length of their lives. As-Sa'di calls it a further punishment: the accuser's testimony is not accepted even after he has been flogged, 'until he repents, as will come'. A man who spent his word on an unproven charge has lost what made his word worth hearing.",
            "bn": "বেত্রাঘাত একসময় শেষ হয়, কিন্তু দ্বিতীয় বিধানটা তার চেয়ে বেশি দিন টিকে থাকে। ওয়া লা তাকবালূ লাহুম শাহাদাতান আবাদা: আর তাদের কোনো সাক্ষ্য কখনো গ্রহণ কর না। কুরতুবী বলেন, 'কখনো' মানে তাদের গোটা জীবনকাল। সা'দী একে বলেন আরেকটি শাস্তি। বেত্রাঘাত খাওয়ার পরও অপবাদদাতার সাক্ষ্য গ্রহণ করা হবে না, 'যতক্ষণ না সে তওবা করে, যেমনটা সামনে আসছে'। যে মানুষ প্রমাণহীন অভিযোগে নিজের কথার দাম খরচ করে ফেলেছে, তার কথা শোনার কারণটাই সে হারিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Repentance Restores",
          "bn": "তওবা যা ফিরিয়ে দেয়"
        },
        "p": [
          {
            "en": "The next verse carries the exception: 'Except for those who repent thereafter and reform, for indeed, Allah is Forgiving and Merciful' (24:5). Ibn Kathir, in the abridged English, says it bears on the second and third rulings, not the first. The flogging has been carried out whether he repents or persists, and scholars agree no further punishment follows. Ma'arif al-Qur'an adds a point it calls the consensus of the Ummah: his testimony stays closed until he repents sincerely and the person he accused forgives him.",
            "bn": "ব্যতিক্রমটা এসেছে পরের আয়াতে: 'অবশ্য এরপর যদি তারা তাওবাহ করে ও সংশোধিত হয়, কেননা আল্লাহ বড়ই ক্ষমাশীল, অতি দয়ালু' (২৪:৫)। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, এ ব্যতিক্রম দ্বিতীয় ও তৃতীয় বিধানের বেলায়, প্রথমটির বেলায় নয়। সে তওবা করুক বা গোঁ ধরে থাকুক, বেত্রাঘাত তো হয়েই গেছে। এরপর আর কোনো শাস্তি নেই, এ নিয়ে আলেমরা একমত। মাআরিফুল কুরআন আরেকটি কথা যোগ করে, যাকে সে উম্মাহর ইজমা বলে। খাঁটি তওবা না করা পর্যন্ত, আর যাকে অপবাদ দিয়েছে সে মাফ না করা পর্যন্ত, তার সাক্ষ্য বন্ধই থাকবে।"
          },
          {
            "en": "Beyond that, the scholars part ways, and the difference should be left standing. Ibn Kathir reports that Sa'id ibn al-Musayyib, the leader of the Tabi'in, and a group of the Salaf held that his testimony is accepted once he repents, and he is no longer called a fasiq. Ash-Sha'bi and ad-Dahhak held that it is not accepted even after repentance unless he admits that what he said was false. Ma'arif al-Qur'an reports that for the Hanafis his testimony is never accepted, even after he seeks pardon; only his sin is forgiven.",
            "bn": "এর পরে আলেমদের পথ আলাদা হয়ে গেছে, আর মতভেদটা মতভেদ হিসেবেই থাকা উচিত। ইবন কাসীর জানান, তাবিঈদের নেতা সাঈদ ইবনুল মুসাইয়িব এবং সালাফের একদলের মতে তওবা করলে তার সাক্ষ্য গ্রহণযোগ্য, তাকে আর ফাসিক বলা হবে না। শা'বী ও দাহহাকের মতে তওবার পরও তার সাক্ষ্য গ্রহণ করা হবে না, যতক্ষণ না সে নিজে স্বীকার করে যে তার কথা মিথ্যা ছিল। মাআরিফুল কুরআন জানায়, হানাফীদের মতে মাফ চাওয়ার পরও তার সাক্ষ্য কখনো গ্রহণ করা হবে না। শুধু তার গুনাহ মাফ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah's Right or the Accused's",
          "bn": "আল্লাহর হক, নাকি অভিযুক্তের"
        },
        "p": [
          {
            "en": "A second question runs beneath the verse: is the penalty for slander the right of Allah, or the right of the person accused? Al-Qurtubi sets out the positions. Abu Hanifa held it is Allah's right; Malik and ash-Shafi'i, the right of the person accused; some later scholars, that it carries something of both. The difference, he explains, is practical. If it is Allah's right, the ruler applies it once the case reaches him, even if the accused does not ask, and the slanderer's repentance avails him between himself and Allah.",
            "bn": "আয়াতের নিচে আরেকটি প্রশ্ন চলে: অপবাদের শাস্তি কি আল্লাহর হক, নাকি যাকে অপবাদ দেওয়া হলো তার হক? কুরতুবী মতগুলো সাজিয়ে দেন। আবু হানীফার মতে এটা আল্লাহর হক। মালিক ও শাফিঈর মতে অভিযুক্ত মানুষটির হক। পরবর্তী যুগের কিছু আলেমের মতে এতে দুটোরই অংশ আছে। কুরতুবী বুঝিয়ে দেন, মতভেদটা নিছক তাত্ত্বিক নয়। যদি এটা আল্লাহর হক হয়, তবে বিষয়টা শাসকের কাছে পৌঁছালে তিনি শাস্তি কার্যকর করবেন, অভিযুক্ত দাবি না করলেও। আর অপবাদদাতার তওবা তার ও আল্লাহর মাঝে কাজে আসবে।"
          },
          {
            "en": "If it is a human right, the ruler applies it only when the accused demands it, it lapses if the accused forgives, and the slanderer's repentance does not avail him until the person he wronged releases him. Ma'arif al-Qur'an states the ruling as the accused's right, carried out only on that person's demand, and sets it against the penalty for zina, which it calls purely a right of Allah. We leave the positions as the sources give them, without choosing between them.",
            "bn": "আর যদি এটা মানুষের হক হয়, তবে অভিযুক্ত দাবি করলেই কেবল শাসক তা কার্যকর করবেন, অভিযুক্ত মাফ করে দিলে শাস্তি বাতিল হবে, আর যার উপর জুলুম করেছে সে দায়মুক্ত না করা পর্যন্ত অপবাদদাতার তওবা কাজে আসবে না। মাআরিফুল কুরআন বিধানটি বলে অভিযুক্তের হক হিসেবে, যা কার্যকর হয় কেবল তার দাবিতে। আর একে আলাদা করে ব্যভিচারের শাস্তি থেকে, যাকে সে বলে খাঁটি আল্লাহর হক। আমরা মতগুলো সূত্রে যেভাবে আছে সেভাবেই রেখে দিচ্ছি, কোনোটি বেছে নিচ্ছি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Flogged on the Last Day",
          "bn": "কিয়ামতের দিনের বেত্রাঘাত"
        },
        "p": [
          {
            "en": "One hadith comes with the verse in al-Qurtubi, though not as its occasion. He notes the scholars' agreement that a free man is not flogged in this world for slandering his slave, because of the gap in their standing, and cites the Prophet ﷺ through al-Bukhari and Muslim. Al-Bukhari's wording reads: \"Narrated Abu Huraira: I heard Abu-l-Qasim (the Prophet) saying, 'If somebody slanders his slave and the slave is free from what he says, he will be flogged on the Day of Resurrection unless the slave is really as he has described him.'\" (Sahih al-Bukhari 6858).",
            "bn": "কুরতুবীর আলোচনায় এ আয়াতের সঙ্গে একটি হাদীস এসেছে, তবে নাযিলের উপলক্ষ হিসেবে নয়। তিনি জানান, আলেমরা একমত যে নিজের দাসকে অপবাদ দেওয়ার জন্য স্বাধীন মানুষকে দুনিয়াতে বেত্রাঘাত করা হয় না, কারণ দুজনের মর্যাদায় ফারাক আছে। এরপর তিনি বুখারী ও মুসলিমের সূত্রে নবী ﷺ-এর কথা আনেন। বুখারীর ভাষ্য: আবু হুরায়রা (রাঃ) বলেন, আমি আবুল কাসিম (নবী ﷺ)-কে বলতে শুনেছি, 'কেউ যদি তার দাসকে অপবাদ দেয়, অথচ দাস তার কথা থেকে নির্দোষ, তবে কিয়ামতের দিন তাকে বেত্রাঘাত করা হবে, যদি না দাসটি সত্যিই তেমন হয় যেমন সে বলেছে।' (সহীহ বুখারী ৬৮৫৮; আমাদের অনুবাদ)।"
          },
          {
            "en": "The scholars al-Qurtubi quotes explain why the penalty waits for the Hereafter. There, ownership ends; the noble and the lowly, the free and the slave, stand equal, and no one has merit except by taqwa. So people are made equal in penalties and in sanctity, and each is given his due from the other, unless the wronged person forgives. The honour of the weakest person in a household is not cheaper than anyone else's. If no court in this world reaches the slanderer, the account is only postponed.",
            "bn": "শাস্তিটা কেন আখিরাতের জন্য তোলা থাকে, কুরতুবীর উদ্ধৃত আলেমরা তা ব্যাখ্যা করেন। সেখানে মালিকানা আর থাকে না। সম্মানী আর সাধারণ, স্বাধীন আর দাস সবাই সমান, তাকওয়া ছাড়া কারও কোনো শ্রেষ্ঠত্ব নেই। তাই সেদিন শাস্তি আর মর্যাদায় সবাই সমান হয়ে যায়। প্রত্যেকে অন্যের কাছ থেকে নিজের পাওনা বুঝে পায়, যদি না মজলুম জালিমকে মাফ করে দেয়। ঘরের সবচেয়ে দুর্বল মানুষটির সম্মানও কারও চেয়ে সস্তা নয়। দুনিয়ার কোনো আদালত যদি অপবাদদাতাকে নাগাল না-ও পায়, হিসাবটা শুধু পিছিয়ে যায়, মুছে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Fasiq, and Never a Weapon",
          "bn": "ফাসিক, তবু হাতিয়ার নয়"
        },
        "p": [
          {
            "en": "Wa ula'ika humu l-fasiqun: and those are the defiantly disobedient. At-Tabari explains them as those who opposed Allah's command and left His obedience, and reports Ibn Zayd's gloss, 'the liars'. As-Sa'di says why the word fits: their harm has grown great, for they violated what Allah made sacred, violated a brother's honour, set people talking about what they said, broke the brotherhood Allah tied among the believers, and showed love for indecency spreading among them. This, he says, proves that slander is among the major sins.",
            "bn": "ওয়া উলাইকা হুমুল ফাসিকূন: আর এরাই নাফরমান। তাবারীর ব্যাখ্যায়, যারা আল্লাহর আদেশের বিরুদ্ধে গেছে আর তাঁর আনুগত্য থেকে বেরিয়ে গেছে। তিনি ইবন যায়দের ব্যাখ্যাও আনেন: 'মিথ্যাবাদীরা'। শব্দটা কেন খাটে, সা'দী তা বলেন। এদের অনিষ্ট অনেক বেড়ে গেছে। এরা আল্লাহর হারাম করা সীমা লঙ্ঘন করেছে, ভাইয়ের সম্মান লুট করেছে, নিজের বলা কথা নিয়ে মানুষকে মুখ খোলার সুযোগ করে দিয়েছে, ঈমানদারদের মধ্যে আল্লাহর বাঁধা ভ্রাতৃত্ব ভেঙেছে, আর ঈমানদারদের মধ্যে অশ্লীলতা ছড়িয়ে পড়ুক, এমন চাওয়া দেখিয়েছে। তাঁর মতে এটাই প্রমাণ যে অপবাদ কবিরা গুনাহ।"
          },
          {
            "en": "Two things need saying plainly. The verse is about the slanderer. The person accused is its victim, not its subject, and nothing in it casts the least doubt on those it protects. Nor does it hand anyone a private warrant: the lashes are a court's penalty, which the sources place with the ruler and with lawful proof, never with a crowd or an angry relative. It licenses nothing against any living person. It asks each reader to guard others' honour as Allah has guarded it. The surah returns to the slanderers in 24:23.",
            "bn": "দুটি কথা সোজাসুজি বলা দরকার। আয়াতটি অপবাদদাতাকে নিয়ে। যাকে অপবাদ দেওয়া হলো সে এর শিকার, এর আলোচ্য বিষয় নয়। আয়াত যাদের রক্ষা করে, তাদের উপর বিন্দুমাত্র সন্দেহও এটা ফেলে না। আবার কারও হাতে ব্যক্তিগত শাস্তির অনুমতিও এটা তুলে দেয় না। বেত্রাঘাত আদালতের শাস্তি। সূত্রগুলো তা রেখেছে শাসক আর বৈধ প্রমাণের হাতে, কোনো জনতা বা রাগী আত্মীয়ের হাতে নয়। জীবিত কোনো মানুষের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এটা বরং প্রত্যেক পাঠককে বলে, আল্লাহ যেভাবে মানুষের সম্মান পাহারা দিয়েছেন, আপনিও সেভাবে পাহারা দিন। সূরাটি অপবাদদাতাদের প্রসঙ্গে আবার ফিরবে ২৪:২৩ আয়াতে।"
          }
        ]
      }
    ]
  },
  "24:5": {
    "sections": [
      {
        "h": {
          "en": "An Exception, But From What",
          "bn": "ব্যতিক্রম, কিন্তু কোনটি থেকে"
        },
        "p": [
          {
            "en": "Illa alladhina tabu min ba'di dhalika wa-aslahu, fa-inna Allaha ghafurun rahim: except those who repent after that and set right, for Allah is Forgiving, Merciful. The reflection on 3:89 explains these same eleven Arabic words where they follow another verdict. Here they follow 24:4, which speaks of the one who throws a charge of indecency at a chaste person and brings no four witnesses. At-Tabari says what 'after that' means in this place: after they have committed the offence of accusing chaste women. The way back opens for the person whose tongue did the harm.",
            "bn": "ইল্লাল্লাযীনা তাবূ মিম বা'দি যালিকা ওয়া আসলাহূ, ফা ইন্নাল্লাহা গাফূরুর রাহীম: তবে যারা এরপর তওবা করে আর শুধরে নেয়, কেননা আল্লাহ ক্ষমাশীল, পরম দয়ালু। এই একই ১১টি আরবি শব্দ অন্য এক রায়ের পরে এসেছে ৩:৮৯ আয়াতে, শব্দগুলোর ব্যাখ্যা সেখানকার আলোচনায় আছে। এখানে এরা এসেছে ২৪:৪ আয়াতের পরে। সে আয়াত এমন লোকের কথা বলে, যে কোনো সতী মানুষের দিকে অশ্লীলতার অভিযোগ ছুড়ে দেয় অথচ চারজন সাক্ষী আনে না। 'এরপর' বলতে এখানে কী বোঝায়, তাবারী তা বলে দেন: সতী নারীদের অপবাদ দেওয়ার অপরাধটি করে ফেলার পর। যার জিভ ক্ষতিটা করেছে, ফেরার পথ খুলছে তারই জন্য।"
          },
          {
            "en": "An exception has to be taken from something, and that is where the discussion of this verse begins. Al-Qurtubi counts three rulings in 24:4: a penalty, the refusal of the accuser's testimony for ever, and the name fasiq, one who has left obedience. On two of them he reports consensus. The exception does not undo the penalty, apart from a report from ash-Sha'bi, and it does lift the name. What people disagreed about is the one in the middle. The reflection on 24:4 gives that dispute in brief, so here each side gets a short hearing, and then come the verse's own two verbs: repent, and set right.",
            "bn": "ব্যতিক্রম মানেই কোনো কিছু থেকে আলাদা করা। কী থেকে আলাদা করা হলো, এ আয়াতের আলোচনা শুরু হয় সেখান থেকেই। কুরতুবী ২৪:৪ আয়াতে তিনটি বিধান গোনেন: শাস্তি, অপবাদদাতার সাক্ষ্য চিরতরে প্রত্যাখ্যান, আর ফাসিক নাম, মানে যে আনুগত্য থেকে বেরিয়ে গেছে। এর দুটিতে তিনি ইজমার কথা জানান। এ ব্যতিক্রমে শাস্তি বাতিল হয় না, শুধু শা'বীর একটি বর্ণনা এর বাইরে। আর ফাসিক নামটা উঠে যায়। মতভেদ মাঝেরটি নিয়ে। ২৪:৪ আয়াতের আলোচনায় সেই মতভেদ সংক্ষেপে আছে। তাই এখানে দুই পক্ষের কথা অল্পে শোনা হবে, তারপর আসবে আয়াতের নিজের দুটি ক্রিয়া: তওবা করা আর শুধরে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "His Name and His Word Restored",
          "bn": "নাম ফেরে, সাক্ষ্যও ফেরে"
        },
        "p": [
          {
            "en": "The first side takes the exception back to both. When he repents, the name goes and his testimony is accepted again. Al-Qurtubi calls this the view of the majority, and Ibn Kathir names Malik, ash-Shafi'i and Ahmad ibn Hanbal. Al-Qurtubi gives the reasoning: the testimony was refused because of the fisq, so when repentance removes the fisq, the testimony is accepted. At-Tabari relays the view from Ibn 'Abbas (RA) and chooses it himself. Allah, he says, set no condition in His Book that the testimony stay refused for ever after the penalty. As-Sa'di calls it the sound view.",
            "bn": "প্রথম পক্ষের মতে ব্যতিক্রমটি দুটোর দিকেই ফেরে। তওবা করলে ফাসিক নামও যায়, সাক্ষ্যও আবার কবুল হয়। কুরতুবী একে বলেন অধিকাংশ আলেমের মত। ইবন কাসীর নাম নেন মালিক, শাফিঈ ও আহমাদ ইবন হাম্বলের। যুক্তিটা দেন কুরতুবী: সাক্ষ্য ফিরিয়ে দেওয়া হয়েছিল ফিসকের কারণে, তাই তওবায় ফিসক চলে গেলে সাক্ষ্যও কবুল হয়। তাবারী মতটি ইবন আব্বাস (রাঃ) থেকে আনেন, আর নিজেও এটিই বেছে নেন। তিনি বলেন, শাস্তির পর সাক্ষ্য চিরকাল অগ্রাহ্য থাকবে, আল্লাহ তাঁর কিতাবে এমন শর্ত দেননি। সা'দী এ মতকেই সহীহ বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Between Him and His Lord",
          "bn": "তার আর তার রবের মাঝে"
        },
        "p": [
          {
            "en": "The other side takes the exception back to the last clause only. Shurayh the judge, Ibrahim an-Nakha'i, al-Hasan al-Basri and Abu Hanifa held that repentance lifts the name fasiq, while the testimony stays refused. At-Tabari reports the reason given on this side, that 24:4 tied the refusal to the word 'ever', and he relays Shurayh's phrase: his repentance is between him and his Lord. This is no denial of mercy. Shurayh put both halves in one sentence: Allah accepts his repentance, and I do not accept his testimony. What stays closed, on this view, is a place in a human court, not the way to Allah.",
            "bn": "অন্য পক্ষের মতে ব্যতিক্রমটি ফেরে শুধু শেষ বাক্যের দিকে। বিচারক শুরাইহ, ইবরাহীম নাখাঈ, হাসান বসরী ও আবু হানীফার মতে তওবায় ফাসিক নাম উঠে যায়, কিন্তু সাক্ষ্য অগ্রাহ্যই থাকে। এ পক্ষের যুক্তিটা তাবারী জানান: ২৪:৪ আয়াতে নিষেধটা 'কখনোই' শব্দের সঙ্গে জোড়া। শুরাইহের কথাটিও তিনি আনেন: তার তওবা তার আর তার রবের মাঝে। এতে রহমতকে অস্বীকার করা হয় না। শুরাইহ দুটো দিক এক বাক্যেই বলেছেন: আল্লাহ তার তওবা কবুল করেন, আর আমি তার সাক্ষ্য কবুল করি না। এ মতে বন্ধ থাকে মানুষের আদালতের একটি জায়গা, আল্লাহর দিকে ফেরার পথ নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an explains the reasoning further: the refusal of testimony is itself part of the penalty, and repentance remits only the torment of the Hereafter, not a penalty of this world. On the word 'ever', al-Baghawi records the first side's answer, that it lasts as long as the man persists in his accusation. Ash-Sha'bi put almost Shurayh's sentence to those who disagreed with him, as a protest: Allah accepts his repentance, and you refuse his testimony? Both sentences begin from the same certainty, that Allah accepts his repentance. None of the commentaries read here attaches a sound hadith to this verse.",
            "bn": "যুক্তিটা আরও খুলে বলে মাআরিফুল কুরআন। সাক্ষ্য অগ্রাহ্য হওয়াটাও শাস্তিরই অংশ, আর তওবায় দুনিয়ার শাস্তি মাফ হয় না, মাফ হয় শুধু আখিরাতের আযাব। 'কখনোই' শব্দটি নিয়ে প্রথম পক্ষের জবাব আনেন বাগাভী: লোকটি যত দিন নিজের অপবাদে অটল থাকে, তত দিন। শা'বী ভিন্নমতের লোকদের প্রায় শুরাইহের বাক্যটাই বলেছিলেন, তবে আপত্তির সুরে: আল্লাহ তার তওবা কবুল করেন, আর তোমরা তার সাক্ষ্য ফিরিয়ে দাও? দুটি বাক্যের শুরু একই বিশ্বাসে, আল্লাহ তার তওবা কবুল করেন। এ লেখার জন্য পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস আনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Repentance Others Can See",
          "bn": "যে তওবা দেখা যায়"
        },
        "p": [
          {
            "en": "The verse sets two verbs side by side, tabu and aslahu: they repented, and they set right. Al-Qurtubi gives two meanings for the second, that they make their repentance visible, or that they put their deeds in order. Neither leaves repentance shut inside the chest. Al-Muyassar describes someone who repented, felt regret, went back on his accusation and mended his conduct; as-Sa'di, someone who exchanged his wrongdoing for good. A charge against someone's honour was heard by other people, so its repair has to reach other people too.",
            "bn": "আয়াত পাশাপাশি রাখে দুটি ক্রিয়া, তাবূ আর আসলাহূ: তারা তওবা করল, আর শুধরে নিল। কুরতুবী দ্বিতীয়টির দুটি অর্থ দেন: তারা নিজেদের তওবা প্রকাশ করে, অথবা নিজেদের আমল ঠিক করে নেয়। কোনো অর্থেই তওবা বুকের ভেতর আটকে থাকে না। মুয়াসসারের বর্ণনায় এ এমন লোক, যে তওবা করেছে, অনুতপ্ত হয়েছে, অভিযোগ থেকে ফিরে এসেছে, নিজের আমল শুধরেছে। সা'দীর বর্ণনায়, যে মন্দ আচরণ বদলে ভালো আচরণ ধরেছে। কারও সম্মানের বিরুদ্ধে অভিযোগটা শুনেছিল অন্য মানুষেরা, তাই তার মেরামতও অন্য মানুষদের কাছে পৌঁছানো চাই।"
          },
          {
            "en": "Reports in at-Tabari show how much weight this carried. Ash-Sha'bi says that after the penalty the ruler should call the accuser to repent, and if he repents and good is noticed in him, his testimony is allowed. In another report ash-Sha'bi and Ibrahim are discussing such a man's testimony. Why do you not accept it, ash-Sha'bi asks. Because, Ibrahim answers, I do not know whether he has repented or not. People cannot see into a heart. What they can see is whether the old talk has stopped, and whether the person it hurt has been given back a good name.",
            "bn": "বিষয়টা কত গুরুত্ব পেত, তাবারীর আনা কয়েকটি বর্ণনায় তা বোঝা যায়। শা'বী বলেন, শাস্তির পর শাসকের উচিত অপবাদদাতাকে তওবার দিকে ডাকা। সে তওবা করলে আর তার মধ্যে ভালো দেখা গেলে তার সাক্ষ্য গ্রহণ করা যাবে। আরেক বর্ণনায় শা'বী আর ইবরাহীম এমন লোকের সাক্ষ্য নিয়ে কথা বলছেন। শা'বী জিজ্ঞেস করেন, আপনি তার সাক্ষ্য কবুল করেন না কেন? ইবরাহীম বলেন, কারণ আমি জানি না সে তওবা করেছে কি না। মানুষ কারও অন্তর দেখতে পায় না। মানুষ দেখতে পায় পুরোনো কথাবার্তা থেমেছে কি না, আর যে আঘাত পেয়েছে তার সুনাম ফিরিয়ে দেওয়া হয়েছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling Himself the Liar",
          "bn": "নিজেকেই মিথ্যাবাদী বলা"
        },
        "p": [
          {
            "en": "What does this repentance look like? One answer is that he must declare his own words false. Al-Qurtubi gives it as the position of 'Umar (RA) and ash-Sha'bi. At-Tabari relays it from Tawus, and from ad-Dahhak, who speaks of a man confessing openly that he spoke slander, then turning to Allah and never going back to it. One can see the sense: harm done aloud is undone aloud. Ash-Sha'bi, as at-Tabari reports him, tied it to 24:13, which asks why the accusers brought no four witnesses and calls them the liars in the sight of Allah.",
            "bn": "এ তওবার চেহারা কেমন? একটি উত্তর হলো, নিজের কথাকে তার নিজেকেই মিথ্যা বলতে হবে। কুরতুবী একে উমর (রাঃ) ও শা'বীর মত হিসেবে আনেন। তাবারী আনেন তাউস থেকে, আর দাহহাক থেকেও। দাহহাক বলেন এমন লোকের কথা, যে প্রকাশ্যে স্বীকার করে সে অপবাদ দিয়েছে, তারপর আল্লাহর কাছে তওবা করে, আর কখনো সে কাজে ফেরে না। কথাটার সঙ্গতি বোঝা যায়: যে ক্ষতি মুখ ফুটে করা, তা শোধরাতেও হয় মুখ ফুটে। তাবারীর বর্ণনায় শা'বী একে জুড়েছেন ২৪:১৩ আয়াতের সঙ্গে। সে আয়াত জিজ্ঞেস করে অভিযোগকারীরা কেন চারজন সাক্ষী আনল না, আর আল্লাহর কাছে তাদেরই মিথ্যাবাদী বলে।"
          },
          {
            "en": "As-Sa'di presses the point hardest. The accuser is obliged to call himself a liar even if he was certain that it happened, because he did not bring four witnesses. Being sure is not the test. A charge that cannot be proved in the way Allah laid down was never his to speak, and the honour of the person he named stands exactly where it stood before he opened his mouth. That person is owed a clear withdrawal, not a mumble.",
            "bn": "সবচেয়ে জোর দিয়ে কথাটা বলেন সা'দী। ঘটনাটা ঘটেছে বলে নিশ্চিত থাকলেও অপবাদদাতার উপর ওয়াজিব নিজেকে মিথ্যাবাদী বলা, কারণ সে চারজন সাক্ষী আনেনি। নিশ্চিত থাকাটা এখানে মাপকাঠি নয়। আল্লাহ যেভাবে প্রমাণ চেয়েছেন সেভাবে যে অভিযোগ প্রমাণ করা যায় না, তা মুখে আনার অধিকার তার কখনোই ছিল না। সে মুখ খোলার আগে অভিযুক্ত মানুষটির সম্মান যেখানে ছিল, এখনো ঠিক সেখানেই আছে। তার পাওনা হলো স্পষ্ট ভাষায় কথা ফিরিয়ে নেওয়া, বিড়বিড় করে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Regret, and Never Again",
          "bn": "অনুতাপ, আর কখনো নয়"
        },
        "p": [
          {
            "en": "The other answer is that his repentance is like any other. He regrets what he did, asks Allah's forgiveness, does not return to it, and his conduct becomes sound. At-Tabari gives this as the view of a number of the Successors and others, Malik among them, and chooses it. His reasoning carries a condition. This is repentance for a sin between a believer and his Lord, and the accuser stands there only once the penalty has been carried out or he has been pardoned; what people owe one another is kept apart. Al-Qurtubi reports that on this view the man need not have called his words a lie.",
            "bn": "অন্য উত্তরটি হলো, তার তওবা অন্য যেকোনো তওবার মতোই। সে অনুতপ্ত হবে, আল্লাহর কাছে মাফ চাইবে, ও কাজে আর ফিরবে না, আর তার চালচলন ঠিক হয়ে যাবে। তাবারী একে একদল তাবিঈ ও অন্যদের মত হিসেবে আনেন, মালিকও তাঁদের মধ্যে, আর নিজে এটিই বেছে নেন। তাঁর যুক্তির সঙ্গে একটা শর্ত আছে। এ হলো বান্দা আর তার রবের মাঝের গুনাহের তওবা, আর অপবাদদাতা সে জায়গায় আসে কেবল শাস্তি হয়ে যাওয়ার পর বা মাফ পাওয়ার পর। মানুষের কাছে মানুষের পাওনা আলাদা থাকে। কুরতুবী জানান, এ মতে নিজের কথাকে মিথ্যা বলাটা তার জন্য জরুরি নয়।"
          },
          {
            "en": "At-Tabari preserves a small scene from Madinah. A narrator named Husayn saw a man punished for slander. When it was over, the man reached for his garment and said that he asked Allah's forgiveness and turned to Him from slandering chaste women. Husayn mentioned this to Abu z-Zinad, who told him the practice there: if a man says this when his punishment ends, and only good is known of him, his testimony is accepted. At-Tabari files the report under the first answer, though the man's words would suit the second as well. He began by naming his own sin.",
            "bn": "মদীনার ছোট্ট একটি দৃশ্য তাবারী ধরে রেখেছেন। হুসাইন নামের এক বর্ণনাকারী দেখলেন, অপবাদের দায়ে এক লোকের শাস্তি হচ্ছে। শাস্তি শেষ হলে লোকটি নিজের কাপড় হাতে নিল আর বলল, সতী নারীদের অপবাদ দেওয়া থেকে সে আল্লাহর কাছে মাফ চায়, তাঁর কাছেই তওবা করে। হুসাইন কথাটা আবুয যিনাদকে জানালেন। তিনি বললেন সেখানকার নিয়ম: শাস্তি শেষে কেউ এ কথা বললে, আর তার সম্পর্কে ভালো ছাড়া কিছু জানা না থাকলে, তার সাক্ষ্য কবুল হয়। তাবারী বর্ণনাটি রেখেছেন প্রথম উত্তরের ঘরে, যদিও লোকটির কথা দ্বিতীয়টির সঙ্গেও মেলে। সে শুরু করেছিল নিজের গুনাহের নাম নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What She Is Still Owed",
          "bn": "তাঁর পাওনা রয়েই যায়"
        },
        "p": [
          {
            "en": "At-Tabari then asks whether the exception could also cancel the penalty, and answers no. In his reading the penalty is a right of the woman who was accused, as retaliation would be if he had injured her body. She may forgive it or claim it. A person's repentance, he says, removes the ugly names and descriptions; the rights that Allah gave people against each other do not lapse with it. Al-Baghawi says scholars in general hold the same, that it falls away by the accused's pardon and not by repentance, and records ash-Sha'bi as differing.",
            "bn": "এরপর তাবারী প্রশ্ন তোলেন, ব্যতিক্রমটি কি শাস্তিও বাতিল করতে পারে? তাঁর জবাব, না। তাঁর ব্যাখ্যায় শাস্তিটা অভিযুক্ত নারীর হক, তাঁর শরীরে আঘাত করলে যেমন কিসাস হতো তাঁর হক। তিনি চাইলে মাফ করবেন, চাইলে দাবি করবেন। তাবারী বলেন, তওবায় মুছে যায় মন্দ নাম আর মন্দ পরিচয়। কিন্তু আল্লাহ মানুষকে একে অন্যের উপর যে হক দিয়েছেন, তা তওবায় বাতিল হয় না। বাগাভী জানান, আলেমদের সাধারণ মতও তাই। শাস্তি মাফ হয় অভিযুক্তের ক্ষমায়, তওবায় নয়। এখানে শা'বীর ভিন্নমতের কথাও তিনি উল্লেখ করেন।"
          },
          {
            "en": "Ma'arif al-Qur'an builds this into the repentance itself. The accuser mends his ways until there is no risk of his doing it again, and he also obtains forgiveness from the one he accused. Whose right the penalty is has been discussed in the reflection on 24:4. What matters here is where the verse's mercy leaves the person who was wronged. The accused has done nothing that needs repentance. The way back is for the one who spoke, and it does not pass over the one he wounded, whether a woman or a man.",
            "bn": "মাআরিফুল কুরআন এ কথাটা তওবার ভেতরেই বসিয়ে দেয়। অপবাদদাতা নিজেকে এমনভাবে শুধরে নেবে যেন একই কাজ আবার করার আশঙ্কা না থাকে, আর যাকে অপবাদ দিয়েছে তার কাছ থেকেও মাফ নেবে। শাস্তিটা কার হক, সে আলোচনা ২৪:৪ আয়াতের লেখায় আছে। এখানে দেখার বিষয়, আয়াতের এই রহমত মজলুম মানুষটিকে কোথায় রাখে। অভিযুক্ত তো এমন কিছু করেননি যার জন্য তওবা লাগে। ফেরার পথ তার জন্য, যে কথাটা বলেছিল। আর সে পথ আহত মানুষটিকে পাশ কাটিয়ে যায় না, তিনি নারী হোন বা পুরুষ।"
          },
          {
            "en": "At-Tabari speaks of the accused in this passage as a woman: her pardon, her claim, her death before she could make it. 24:4 names women too, and the reflection there gives al-Qurtubi's reason, that the matter weighs more on them. An unproven word about a woman can stay with her long after the speaker has forgotten it. So the first care is owed to her. She does not have to prove her innocence, because 24:4 laid the burden of proof on the one who speaks. She owes the curious no explanation. The work that remains belongs to the person who spoke.",
            "bn": "তাবারী এ অংশে অভিযুক্তকে নারী ধরেই কথা বলেন: তাঁর মাফ করা, তাঁর দাবি, দাবি তোলার আগেই তাঁর মৃত্যু। ২৪:৪ আয়াতেও নাম এসেছে নারীদের। বিষয়টা তাঁদের বেলায় বেশি গুরুতর, কুরতুবীর এই ব্যাখ্যা আছে ওই আয়াতের লেখায়। কোনো নারীকে নিয়ে বলা প্রমাণহীন একটি কথা তাঁর সঙ্গে থেকে যেতে পারে, বক্তা তা ভুলে যাওয়ার বহু পরেও। তাই প্রথম যত্নটা তাঁরই প্রাপ্য। নির্দোষ হওয়ার প্রমাণ তাঁকে দিতে হয় না, কারণ ২৪:৪ আয়াত প্রমাণের ভার রেখেছে বক্তার উপর। কৌতূহলী লোকের কাছে তাঁর কোনো কৈফিয়তও নেই। যে কাজ বাকি, তা তার, যে কথাটা বলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Names They Have Now",
          "bn": "এখন তাদের যে নাম"
        },
        "p": [
          {
            "en": "Then the verse gives its reason: for Allah is Forgiving, Merciful. At-Tabari explains that He covers their sins by pardoning them, and in His mercy does not punish them for those sins after repentance. The one who tried to strip someone else of a good name is given a covering of his own. Al-Qurtubi's commentary also cites 20:82 here, where Allah says that He is ever forgiving to whoever repents, believes and does good. As-Sa'di says that He forgives all sins for whoever repents and turns back to Him. The door is wide, and the verse's two verbs, repent and set right, are the way through it.",
            "bn": "তারপর আয়াত কারণটা জানায়: আল্লাহ ক্ষমাশীল, পরম দয়ালু। তাবারী বোঝান, তিনি মাফ করে তাদের গুনাহ ঢেকে দেন, আর তওবার পর সেই গুনাহের জন্য শাস্তি না দেওয়াই তাদের প্রতি তাঁর রহমত। যে অন্যের সুনাম কেড়ে নিতে চেয়েছিল, তাকেই দেওয়া হচ্ছে একটি আবরণ। কুরতুবীর তাফসীরে এ প্রসঙ্গে ২০:৮২ আয়াতও এসেছে, যেখানে আল্লাহ বলেন, যে তওবা করে, ঈমান আনে আর সৎকাজ করে, তিনি তার প্রতি পরম ক্ষমাশীল। সা'দী বলেন, যে তওবা করে তাঁর দিকে ফিরে আসে, তার সব গুনাহই তিনি মাফ করেন। দরজাটা চওড়া, আর তা পেরোনোর পথ আয়াতের ওই দুটি ক্রিয়া: তওবা করা আর শুধরে নেওয়া।"
          },
          {
            "en": "At-Tabari ends with an instruction to everyone else. Accept their testimony, he says, and do not call them fasiqs; call them by the names that are theirs in the state of their repentance. The jurists differ about the courtroom, but al-Qurtubi reports no dispute that the name is lifted. He also relays Abu 'Ubayd, who argues for the first side: once Allah accepts a servant's repentance, other servants have all the more reason to accept it. People who may not spread a charge may not keep a repentant person tied to his worst sentence either. The reflection on 24:23 takes up a verse where no such exception is stated.",
            "bn": "তাবারী শেষ করেন অন্য সবার উদ্দেশে একটি নির্দেশ দিয়ে। তাদের সাক্ষ্য কবুল করো, তিনি বলেন, আর তাদের ফাসিক বলে ডেকো না। তওবার অবস্থায় তাদের যে নাম, সে নামেই ডাকো। আদালতের প্রশ্নে ফকীহদের মতভেদ আছে, কিন্তু ফাসিক নামটা যে উঠে যায়, কুরতুবী তাতে কোনো মতভেদের কথা বলেন না। তিনি আবু উবাইদের কথাও আনেন, যিনি প্রথম পক্ষের হয়ে যুক্তি দেন: আল্লাহ যখন বান্দার তওবা কবুল করেন, তখন অন্য বান্দাদের তা কবুল করা আরও বেশি উচিত। যাদের অপবাদ ছড়ানোর অনুমতি নেই, তওবাকারীকে তার সবচেয়ে খারাপ কথাটার সঙ্গে বেঁধে রাখার অনুমতিও তাদের নেই। যে আয়াতে এমন ব্যতিক্রমের উল্লেখ নেই, সেই ২৪:২৩ আয়াতের আলোচনা আছে তার নিজের লেখায়।"
          },
          {
            "en": "This needs saying plainly. The verse describes people who accused without proof and then repented, and it licenses nothing against any living person or community: no suspicion of women, no reopening of a charge that was withdrawn, no taunting of someone who has turned back. How a court should treat such a person's testimony is a question for qualified scholars, and this article does not settle it. What it leaves with a reader is simple. Guard the name you have not yet harmed. Where you have already harmed someone's, say so, ask pardon, and mend it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এমন লোকদের কথা বলে, যারা প্রমাণ ছাড়া অভিযোগ তুলেছিল, তারপর তওবা করেছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। নারীদের সন্দেহ করার নয়, ফিরিয়ে নেওয়া অভিযোগ আবার খুঁচিয়ে তোলার নয়, যে ফিরে এসেছে তাকে খোঁটা দেওয়ারও নয়। আদালত এমন লোকের সাক্ষ্য নিয়ে কী করবে, সে প্রশ্ন যোগ্য আলেমদের, এ লেখা তার মীমাংসা করে না। পাঠকের জন্য যা থাকে তা সহজ। যে সুনামে এখনো আঘাত করেননি, তা আগলে রাখুন। আর যেখানে আঘাত করেছেন, সেখানে তা স্বীকার করুন, মাফ চান, আর শুধরে দিন।"
          }
        ]
      }
    ]
  },
  "24:6": {
    "sections": [
      {
        "h": {
          "en": "When One Is the Only Witness",
          "bn": "সাক্ষী কেবল সে নিজেই"
        },
        "p": [
          {
            "en": "The sūrah has just laid down a hard rule. Whoever accuses a chaste person of adultery must produce four witnesses; if he cannot, he himself is lashed and his testimony is refused for life (24:4). For a stranger who suspects, silence is the safe path. But one case does not fit that rule. A husband who believes his own wife has betrayed him cannot simply walk away from what he thinks he has seen, and he will almost never have four witnesses to a thing done in secret.",
            "bn": "সূরাটি সবেমাত্র একটা কঠিন বিধান দিয়েছে। যে সতী কাউকে ব্যভিচারের অপবাদ দেবে, তাকে চারজন সাক্ষী হাজির করতে হবে; না পারলে তাকেই বেত্রাঘাত করা হয়, আর আজীবন তার সাক্ষ্য বাতিল (২৪:৪)। বাইরের কেউ কাউকে সন্দেহ করলে চুপ থাকাই তার নিরাপদ পথ। কিন্তু একটি অবস্থা এ বিধানে খাপ খায় না। যে স্বামী বিশ্বাস করে তার নিজের স্ত্রী তার সঙ্গে বিশ্বাসঘাতকতা করেছে, সে যা দেখেছে বলে ভাবছে তা থেকে চুপচাপ সরে যেতে পারে না। আর গোপনে করা কাজের চারজন সাক্ষী তার কাছে প্রায় কখনোই থাকবে না।"
          },
          {
            "en": "Ma'arif al-Qur'an draws out why this position is unbearable. A stranger can keep quiet to save his own back, and lose nothing he was bound to. The husband cannot. If he speaks without four witnesses he is flogged; if he stays silent he must go on living beside a betrayal he is sure of. The general law, framed for the accuser who can choose silence, was never shaped for the one man who cannot. His case needed its own answer, and the next verse gives it.",
            "bn": "মাআরিফুল কুরআন খুলে বলে, এ অবস্থা কেন অসহ্য। বাইরের লোক নিজের পিঠ বাঁচাতে চুপ থাকতে পারে, তাতে তার কোনো দায়িত্বে ঘাটতি পড়ে না। স্বামী তা পারে না। চারজন সাক্ষী ছাড়া মুখ খুললে তার পিঠে বেত পড়বে; চুপ থাকলে যে বিশ্বাসঘাতকতার ব্যাপারে সে নিশ্চিত, তা বুকে চেপে তাকে সংসার করে যেতে হবে। সাধারণ বিধানটি করা হয়েছিল এমন অভিযোগকারীর কথা ভেবে, যে চাইলে চুপ থাকতে পারে। যে লোকটি চুপ থাকতে পারে না, তার কথা ভেবে সেটি করা হয়নি। তার অবস্থার জন্য দরকার ছিল আলাদা সমাধান, আর পরের আয়াত সেটাই দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Relief and a Way Out",
          "bn": "স্বস্তি ও মুক্তির পথ"
        },
        "p": [
          {
            "en": "Ibn Kathir opens on this verse with a single word: relief. The ruling, he says, is a way out for husbands (farajan wa-makhrajan). When a man accuses his wife and cannot bring the proof, he does not act on his own. He brings her before the authority, states the charge, and the judge has him swear four oaths by God that he is truthful in what he has charged. What replaces the missing witnesses is not his fist but a sworn word taken from him in open court.",
            "bn": "ইবন কাসীর এ আয়াতের ব্যাখ্যা শুরু করেন একটি শব্দে: স্বস্তি। তিনি বলেন, এ বিধান স্বামীদের জন্য মুক্তির পথ (ফারাজান ওয়া মাখরাজান)। কেউ স্ত্রীর বিরুদ্ধে অভিযোগ আনল, কিন্তু প্রমাণ দিতে পারল না, তখন সে নিজে কিছু করে বসে না। সে স্ত্রীকে কর্তৃপক্ষের সামনে নিয়ে আসে, অভিযোগ জানায়, আর বিচারক তাকে দিয়ে আল্লাহর নামে চারবার শপথ করান যে সে তার অভিযোগে সত্যবাদী। যে সাক্ষীরা নেই, তাদের জায়গা নেয় তার ঘুষি নয়, বরং প্রকাশ্য আদালতে তার মুখ থেকে নেওয়া শপথ।"
          },
          {
            "en": "The reports name the occasion. Al-Bukhari records from Ibn ʿAbbas (Sahih al-Bukhari 4747) that Hilāl bin Umayya (RA) brought this very charge against his wife before the Prophet ﷺ, who told him: \"The proof, or a punishment on your back\" (our translation). Hilāl answered that he was truthful, and that God would send down what would clear him. Then the verse came. The Prophet ﷺ did not rush to punish either of them; he warned them that God knows one of them is lying, and asked whether either would repent.",
            "bn": "বর্ণনাগুলো জানায়, আয়াতটি কোন ঘটনায় নাজিল হয়। বুখারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন (সহীহ বুখারী ৪৭৪৭), হিলাল ইবন উমাইয়া (রাঃ) নবী ﷺ-এর কাছে ঠিক এই অভিযোগটাই তাঁর স্ত্রীর বিরুদ্ধে আনেন। নবী ﷺ তাঁকে বলেন: \"হয় প্রমাণ, নয়তো তোমার পিঠে শাস্তি\" (আমাদের অনুবাদ)। হিলাল বলেন, তিনি সত্য বলছেন, আর আল্লাহ এমন কিছু নাজিল করবেন যা তাঁকে দায়মুক্ত করবে। তারপরই আয়াতটি নাজিল হলো। নবী ﷺ তাড়াহুড়ো করে দুজনের কাউকে শাস্তি দেননি। তিনি সতর্ক করলেন, আল্লাহ জানেন তোমাদের একজন মিথ্যা বলছে, তারপর জিজ্ঞেস করলেন, কেউ কি তওবা করবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Sworn in Place of Proof",
          "bn": "সাক্ষীর বদলে শপথ"
        },
        "p": [
          {
            "en": "At-Tabari fixes the meaning of the oath's role. The four testimonies, he explains, stand in the place of the four witnesses in averting the prescribed punishment from the husband. The law does not lower the standard of proof; it substitutes, for this one relationship, a fourfold oath where four eyes cannot be found. He reads 'the witness of one of them' as: it is upon one of them to swear four oaths by God — each oath the sentence the verse dictates, that he is among the truthful.",
            "bn": "তাবারী শপথের ভূমিকাটা স্পষ্ট করে দেন। তিনি বুঝিয়ে বলেন, চারটি সাক্ষ্য স্বামীর কাছ থেকে নির্ধারিত শাস্তি সরিয়ে দেওয়ার ক্ষেত্রে চারজন সাক্ষীর জায়গায় দাঁড়ায়। আইন প্রমাণের মান নামিয়ে দেয় না; এই একটিমাত্র সম্পর্কের বেলায় যেখানে চার জোড়া চোখ পাওয়া যায় না, সেখানে চারবারের শপথকে বসিয়ে দেয়। ‘তাদের একজনের সাক্ষ্য’ কথাটি তিনি পড়েন এভাবে: তাদের একজনের উপর দায়িত্ব যে সে আল্লাহর নামে চারবার শপথ করবে। প্রতিটি শপথ আয়াতের নির্ধারিত সেই বাক্য, যে সে সত্যবাদীদের একজন।"
          },
          {
            "en": "As-Sa'di asks why an oath is called a 'testimony' at all, and answers that it stands in the place of witnesses. He lists the wisdoms particular to marriage: a husband rarely exposes the wife whose disgrace is his own disgrace unless something drives him, he has a real stake, and there is the fear of a child fathered elsewhere being attached to him. Al-Baghawi notes the two readings of 'four testimonies' — one taking the oath as what averts the punishment, the other as the act he must perform — a grammatical difference, not a difference in law.",
            "bn": "সাদী প্রশ্ন তোলেন, শপথকে ‘সাক্ষ্য’ বলা হচ্ছে কেন, আর জবাব দেন যে তা সাক্ষীদের জায়গায় দাঁড়ায়। বিবাহের বেলায় খাস কিছু হিকমতও তিনি সাজান: স্বামী সাধারণত সেই স্ত্রীকে ফাঁস করে না, যার অসম্মান তার নিজেরই অসম্মান, যদি না কিছু তাকে ঠেলে দেয়; এতে তার সত্যিকারের স্বার্থ থাকে; আর ভয় থাকে অন্যের ঔরসের সন্তান তার সঙ্গে জুড়ে যাওয়ার। বাগভী ‘চারটি সাক্ষ্য’ পড়ার দুটি ধরন তুলে ধরেন। একটিতে শপথই শাস্তি সরিয়ে দেয়, অন্যটিতে তা সেই কাজ যা তাকে করতে হবে। এটি ব্যাকরণের পার্থক্য, বিধানের নয়।"
          },
          {
            "en": "Al-Qurtubi sets down how a judge conducts it. He begins with the husband, as God began, and has him swear, four times, that he is truthful in what he charged; then, at the fifth, that God's curse be on him if he lied. Only then does the wife rise and swear, four times, that he is lying, and, at her fifth, that God's wrath be on her if he spoke true. Every step is spoken aloud, in order, before the court. Nothing here is left to a man's private judgement of his own household.",
            "bn": "কুরতুবী লিখে দেন, বিচারক কীভাবে এটি পরিচালনা করেন। আল্লাহ যেভাবে শুরু করেছেন, তিনিও স্বামীকে দিয়ে শুরু করেন আর তাকে দিয়ে চারটি শপথ করান যে সে তার অভিযোগে সত্যবাদী; তারপর পঞ্চমবারে বলান, মিথ্যা বললে তার উপর আল্লাহর লা’নত পড়ুক। এরপরই স্ত্রী দাঁড়িয়ে চারবার শপথ করে যে স্বামী মিথ্যা বলছে, আর তার পঞ্চম শপথে বলে, স্বামী সত্য বললে তার নিজের উপর আল্লাহর গযব পড়ুক। প্রতিটি ধাপ পালা করে সবার সামনে উচ্চস্বরে বলা হয়। এখানে কিছুই স্বামীর নিজের ঘর নিয়ে তার একার বিচারের হাতে ছাড়া হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Oath That Binds",
          "bn": "যে শপথ চূড়ান্ত করে"
        },
        "p": [
          {
            "en": "After the four oaths comes a fifth, and the verse makes it heavier than all before it. The husband must call down the curse of God upon himself if he is among the liars (24:7). Al-Muyassar renders it plainly: he adds, in the fifth, a prayer against his own soul, that he deserves God's curse should his charge be false. In the narration the man is stopped before this last oath and warned that it is the binding one — the punishment of this world is lighter than the punishment of the next. He does not draw back.",
            "bn": "চারটি শপথের পর আসে পঞ্চমটি, আর আয়াত এটিকে আগের সবগুলোর চেয়ে ভারী করে দেয়। স্বামীকে বলতে হয়, সে মিথ্যাবাদী হলে তার উপর আল্লাহর লা’নত পড়ুক (২৪:৭)। মুয়াসসার সোজা ভাষায় বলে: পঞ্চম শপথে সে নিজের বিরুদ্ধে বদদোয়া করে, তার অভিযোগ মিথ্যা হলে সে যেন আল্লাহর লা’নতের যোগ্য হয়। বর্ণনায় আছে, এই শেষ শপথের আগে লোকটিকে থামিয়ে সতর্ক করা হয়: এ শপথই চূড়ান্ত, আর দুনিয়ার শাস্তি আখিরাতের শাস্তির চেয়ে হালকা। তবু সে পিছিয়ে যায় না।"
          },
          {
            "en": "The gravity is deliberate. Neither spouse, after the oaths, is put to the sword or the lash in this world; the punishment each swore to escape is lifted. But the oaths do not make the truth. One of the two has sworn falsely before God, and that reckoning is not cancelled — it is only moved to where it cannot be evaded. On the verse that closes the passage, about God's grace and mercy (24:10), Ibn Kathir says something else: without that grace you would have been in straits, and many of your affairs would have been hard on you. The reflection on 24:10 sets his answer beside the others.",
            "bn": "এই গাম্ভীর্য ইচ্ছা করেই রাখা। শপথের পর স্বামী বা স্ত্রী কাউকেই দুনিয়াতে তলোয়ার বা বেতের মুখে পড়তে হয় না; যে শাস্তি থেকে বাঁচতে দুজনে শপথ করেছিল, তা উঠে যায়। কিন্তু শপথ করলেই সত্য বদলে যায় না। দুজনের একজন আল্লাহর সামনে মিথ্যা শপথ করেছে, আর সে হিসাব মাফ হয়ে যায় না। শুধু এমন জায়গায় সরে যায়, যেখান থেকে পালানোর উপায় নেই। এ অংশের শেষ আয়াতে আল্লাহর অনুগ্রহ ও রহমতের কথা আছে (২৪:১০)। সেখানে ইবন কাসীরের কথাটি অন্য বিষয়ে: তিনি বলেন, সেই অনুগ্রহ না থাকলে তোমরা সংকটে পড়তে, তোমাদের অনেক বিষয় তোমাদের জন্য কঠিন হয়ে যেত। অন্য তাফসীরকারদের জবাবের পাশে তাঁর জবাবটি আছে ২৪:১০ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Answer That Shields Her",
          "bn": "যে জবাব তাকে বাঁচায়"
        },
        "p": [
          {
            "en": "The procedure does not end with the husband, and this is its balance. The verse turns at once to the wife: his oaths do not convict her. She answers with four oaths of her own, swearing by God that he is among the liars (24:8), and a fifth that the wrath of God be upon her if he has told the truth (24:9). And the Qur'an states the effect in her favour: her testimony 'will avert the punishment from her.' Her word, sworn in the same court, is set exactly against his, and it is enough to turn the penalty away.",
            "bn": "বিধানটি স্বামীর কাছে এসে থেমে যায় না, আর এখানেই এর ভারসাম্য। আয়াত সঙ্গে সঙ্গে স্ত্রীর দিকে ফেরে: স্বামীর শপথ তাকে দোষী সাব্যস্ত করে না। সে নিজেও চারটি শপথ করে জবাব দেয়, আল্লাহর নামে বলে যে স্বামী মিথ্যাবাদীদের একজন (২৪:৮), আর পঞ্চম শপথে বলে, স্বামী সত্য বললে তার নিজের উপর আল্লাহর গযব পড়ুক (২৪:৯)। আর কুরআন তার পক্ষে ফলটা সাফ বলে দেয়: তার সাক্ষ্য ‘তার কাছ থেকে শাস্তি সরিয়ে দেবে।’ একই আদালতে করা তার কথা ঠিক স্বামীর কথার বিপরীতে বসে, আর শাস্তি সরিয়ে দিতে সেটাই যথেষ্ট।"
          },
          {
            "en": "Al-Qurtubi captures the symmetry in a single line: the husband swears to ward the punishment of false accusation off himself, and she swears to ward the punishment off herself. Neither is condemned by the other's oath. Ibn Kathir notes that her fifth oath invokes God's wrath rather than His curse, and offers a reason drawn from the usual case. Yet the law does not run on that guess. Once she has sworn, the worldly penalty is lifted from her entirely; she may not be called an adulteress, and the presumption the oaths leave standing is in her favour, not against her.",
            "bn": "কুরতুবী ভারসাম্যটা এক লাইনে ধরে ফেলেন: স্বামী শপথ করে নিজের কাছ থেকে অপবাদের শাস্তি সরাতে, আর স্ত্রী শপথ করে নিজের কাছ থেকে শাস্তি সরাতে। একজনের শপথে অন্যজন দোষী হয় না। ইবন কাসীর লক্ষ করেন, স্ত্রীর পঞ্চম শপথ আল্লাহর লা’নত নয়, তাঁর গযব ডেকে আনে, আর এর একটা কারণ তিনি সাধারণ অবস্থা থেকে দেন। তবু বিধান সেই অনুমানের উপর চলে না। শপথ করে ফেলার পর দুনিয়ার শাস্তি তার কাছ থেকে পুরোপুরি উঠে যায়; তাকে ব্যভিচারিণী বলা যায় না, আর শপথ যে ধারণাটা রেখে যায় তা তার পক্ষে, বিপক্ষে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Oath or Sworn Witness",
          "bn": "শপথ, না সাক্ষ্য"
        },
        "p": [
          {
            "en": "The jurists divide over what the liʿān really is, and al-Qurtubi lays the dispute out. Mālik and ash-Shāfiʿī hold it to be an oath; Abū Ḥanīfa holds it a testimony. The difference is not idle. If it is an oath, then whoever may lawfully swear may perform it — the blind, the non-Muslim spouse, the person whose ordinary witness would be refused. If it is a testimony, only those whose testimony is accepted may enter it. Ibn al-ʿArabī argues that a man cannot be a witness in his own cause, which points to an oath — but the verse settles the label for neither side here.",
            "bn": "লি‘আন আসলে কী, তা নিয়ে ফকীহদের মতভেদ আছে, আর কুরতুবী বিতর্কটা গুছিয়ে তুলে ধরেন। মালিক ও শাফিয়ীর মতে এটা শপথ; আবু হানীফার মতে সাক্ষ্য। এ মতভেদ শুধু কথার কথা নয়। শপথ হলে, যে কেউ বৈধভাবে শপথ করতে পারে সে-ই লি‘আন করতে পারবে: অন্ধ, অমুসলিম স্বামী বা স্ত্রী, এমনকি যার সাধারণ সাক্ষ্য গ্রহণ করা হয় না সেও। আর সাক্ষ্য হলে কেবল তারাই এতে শামিল হতে পারবে, যাদের সাক্ষ্য গ্রহণযোগ্য। ইবনুল আরাবী যুক্তি দেন, নিজের মামলায় কেউ সাক্ষী হতে পারে না, আর এ যুক্তি শপথের দিকেই ঝোঁকে। তবে আয়াতটি এখানে কোনো পক্ষের দেওয়া নাম চূড়ান্ত করে দেয় না।"
          },
          {
            "en": "Each side reaches for the verse itself. Those who call it a testimony point to the wording, 'and have no witnesses except themselves,' as putting the husband in the place of a witness. Those who call it an oath answer that a repeated sworn formula, staked on God's curse, is the language of oaths, not of evidence, and that the Prophet ﷺ spoke of 'the oaths' when he ruled. Al-Qurtubi records the exchange without flattening it, and the schools carry their positions forward. The Qur'an gives the act its shape and leaves the jurists their honest disagreement over its name.",
            "bn": "দুই পক্ষই দলিল খোঁজে আয়াতের ভেতরেই। যারা একে সাক্ষ্য বলেন, তারা দেখান ‘নিজেদের ছাড়া তাদের কোনো সাক্ষী নেই’ কথাটি, যা স্বামীকে সাক্ষীর জায়গায় বসায়। যারা একে শপথ বলেন, তারা জবাব দেন: একই কথা বারবার কসম করে বলা, আর তার সঙ্গে আল্লাহর লা’নতকে বাজি রাখা, এ তো শপথের ভাষা, সাক্ষ্যের নয়। তা ছাড়া নবী ﷺ রায় দেওয়ার সময় ‘শপথগুলো’-র কথাই বলেছিলেন। কুরতুবী দুই পক্ষের কথাই পুরো ওজনসহ লিখে রাখেন, কোনোটাকে হালকা করেন না, আর মাযহাবগুলো নিজ নিজ মত ধরে রাখে। কুরআন কাজটার রূপ ঠিক করে দেয়, আর তার নাম নিয়ে ফকীহদের আন্তরিক মতভেদের জায়গা রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "After the Oaths Are Sworn",
          "bn": "শপথ শেষ হওয়ার পর"
        },
        "p": [
          {
            "en": "When both have sworn, the marriage is over. The reports and the jurists agree that the two are parted for good and may never remarry each other. The Prophet ﷺ attached the child to the mother, ruled that it must not be reviled, and decreed that whoever slandered the woman or her child would face punishment. So the last word of the procedure is not a conviction but a set of protections: a bond dissolved without a verdict of guilt, a child guarded from insult, and a woman shielded by name against every future tongue.",
            "bn": "দুজনেই শপথ করে ফেললে বিয়েটা শেষ। বর্ণনা আর ফকীহরা একমত যে তারা চিরদিনের জন্য আলাদা হয়ে যায়, আর একে অপরকে কখনো আবার বিয়ে করতে পারে না। নবী ﷺ সন্তানকে মায়ের পরিচয়ে যুক্ত করে দেন, বলে দেন তাকে যেন গালমন্দ করা না হয়, আর ঘোষণা দেন, কেউ ওই নারী বা তার সন্তানকে অপবাদ দিলে শাস্তি পাবে। তাই এ বিধানের শেষ কথা কাউকে দোষী সাব্যস্ত করা নয়, বরং কয়েকটি সুরক্ষা: দোষের রায় ছাড়াই বিয়ের বন্ধন ভেঙে যায়, সন্তান অপমান থেকে রক্ষা পায়, আর নারীটি নাম ধরে সুরক্ষা পায় ভবিষ্যতের সব কটু কথার বিরুদ্ধে।"
          },
          {
            "en": "The reports carry two occasions, and the commentators weigh them. One names Hilāl bin Umayya; another names ʿUwaymir al-ʿAjlānī, who came to the Prophet ﷺ with the same trouble. Al-Qurtubi treats both as bound up with the revelation. Ibn Hajar and an-Nawawi reconcile them: Hilāl's case came first and drew down the verse, and ʿUwaymir's, close upon it, was judged by the ruling already given. The disagreement is over sequence, not substance. Either way the verse answered a real household in Madinah before it became a standing law for every marriage.",
            "bn": "বর্ণনায় দুটি ঘটনার কথা এসেছে, আর তাফসীরকারেরা দুটিকে মিলিয়ে দেখেন। একটিতে নাম আছে হিলাল ইবন উমাইয়ার; আরেকটিতে উওয়াইমির আল-আজলানীর, যিনি একই সমস্যা নিয়ে নবী ﷺ-এর কাছে এসেছিলেন। কুরতুবী দুটোকেই আয়াত নাজিলের সঙ্গে জড়িত বলে ধরেন। ইবন হাজার ও নববী দুটোর মধ্যে সমন্বয় করেন: হিলালের ঘটনা আগে ঘটে, আর তাতেই আয়াত নাজিল হয়; উওয়াইমিরের ঘটনা ঘটে তার পরপরই, আর আগে নাজিল হওয়া বিধান দিয়েই তার মীমাংসা হয়। মতভেদটা কোনটা আগে কোনটা পরে তা নিয়ে, মূল বিষয় নিয়ে নয়। যেভাবেই হোক, সব বিয়ের জন্য স্থায়ী বিধান হওয়ার আগে আয়াতটি মদীনার এক বাস্তব সংসারের সমস্যার জবাব দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "No Warrant Beyond the Court",
          "bn": "আদালতের বাইরে কোনো অনুমতি নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse lays down a court procedure, conducted before lawful authority and settled by solemn oath. It licenses nothing against any living person or community: no private accusation, no public shaming, no violence, no hand raised on suspicion. A man who saw and could not prove is sent to the judge, not to his own reckoning; even in the reports the Prophet ﷺ stops him and reminds him of God before the binding oath. Whoever reads this verse as leave to accuse a spouse in the street, or to strike, has read into it the very thing it forbids.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি আদালতের একটি পদ্ধতি ঠিক করে দেয়, যা চলে বৈধ কর্তৃপক্ষের সামনে আর মীমাংসা হয় গুরুগম্ভীর শপথে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না: নিজে থেকে অভিযোগ তোলা নয়, প্রকাশ্যে অপমান নয়, সহিংসতা নয়, সন্দেহের বশে হাত তোলা নয়। যে নিজে দেখেছে অথচ প্রমাণ করতে পারেনি, তাকে পাঠানো হয় বিচারকের কাছে, নিজে ফয়সালা করে নিতে নয়। বর্ণনাতেও নবী ﷺ চূড়ান্ত শপথের আগে তাকে থামিয়ে আল্লাহর কথা মনে করিয়ে দেন। কেউ যদি এ আয়াতকে রাস্তায় দাঁড়িয়ে স্ত্রীকে দোষ দেওয়ার বা গায়ে হাত তোলার ছাড়পত্র ভাবে, তবে আয়াত যা নিষেধ করে, ঠিক সেটাই সে আয়াতের ঘাড়ে চাপাল।"
          },
          {
            "en": "The lesson stands clear once the fear and the detail settle. Where the truth cannot be reached by proof, the believer's path is not the raised hand or the whispered charge, but the lawful process and the oath taken in the sight of God. The verse trusts God with what no witness saw. It answers a real agony without letting either spouse be crushed, and it leaves the hidden truth where it belongs. To live by it is to refuse both the easy accusation and the private vengeance, and to leave to God what only He can judge.",
            "bn": "ভয় আর খুঁটিনাটি থিতিয়ে গেলে শিক্ষাটা পরিষ্কার দাঁড়ায়। প্রমাণে যেখানে সত্যের নাগাল পাওয়া যায় না, মুমিনের পথ সেখানে তোলা হাত বা ফিসফিসিয়ে করা অভিযোগ নয়, বরং বৈধ পথ আর আল্লাহকে সামনে রেখে নেওয়া শপথ। কোনো সাক্ষী যা দেখেনি, আয়াত তা আল্লাহর হাতে সঁপে দেয়। এটি এক সত্যিকারের যন্ত্রণার জবাব দেয়, অথচ স্বামী-স্ত্রীর কাউকেই পিষে যেতে দেয় না, আর লুকানো সত্যটা যেখানে থাকার কথা সেখানেই রেখে দেয়। এ অনুযায়ী জীবন গড়া মানে সহজ অভিযোগ আর ব্যক্তিগত প্রতিশোধ দুটোই প্রত্যাখ্যান করা, আর যা কেবল তিনিই বিচার করতে পারেন তা আল্লাহর হাতে ছেড়ে দেওয়া।"
          }
        ]
      }
    ]
  },
  "24:7": {
    "sections": [
      {
        "h": {
          "en": "The Fifth Turns Inward",
          "bn": "পঞ্চম কথাটি নিজের দিকে"
        },
        "p": [
          {
            "en": "Wal-khamisatu anna la'nata Allahi 'alayhi in kana mina al-kadhibin: and the fifth, that the curse of Allah be upon him if he is among the liars. The verse is nine words long and finishes the sentence begun in 24:6, which set four testimonies by Allah on the husband who has no witness but himself. Those four are not retold here. This verse adds a fifth utterance of another kind. Ma'arif al-Qur'an glosses the very name of the procedure, li'an, as cursing and praying for Allah's wrath on one another.",
            "bn": "ওয়াল খামিসাতু আন্না লা’নাতাল্লাহি আলাইহি ইন কানা মিনাল কাযিবীন: আর পঞ্চমবার, সে মিথ্যাবাদী হলে তার উপর আল্লাহর লা’নত। আয়াতটি মাত্র নয়টি শব্দের। ২৪:৬ আয়াতে যে বাক্য শুরু হয়েছিল, এখানে তা শেষ হলো। সেখানে বলা হয়েছিল, নিজে ছাড়া যে স্বামীর আর কোনো সাক্ষী নেই, সে আল্লাহর নামে চারটি সাক্ষ্য দেবে। সেই চার সাক্ষ্যের কথা এখানে আর বলা হবে না। এ আয়াত যোগ করে ভিন্ন ধরনের পঞ্চম একটি উচ্চারণ। মাআরিফুল কুরআন এ বিধানের নাম লি‘আনেরই অর্থ করে লা’নত করা, একে অপরের উপর আল্লাহর গযব কামনা করা।"
          },
          {
            "en": "As-Sa'di says what the fifth does: alongside the testimony already stated, it confirms those testimonies, by having the man pray against himself, with the curse, if he is lying. The four face outward, at the charge; each says he is truthful in what he has said. The fifth faces back at the speaker. He no longer only claims something about another person; he places himself under a penalty from Allah should his claim be false. The wife's answer, and the different word in her own fifth, belong to 24:8 and 24:9.",
            "bn": "পঞ্চম কথাটির কাজ কী, সা'দী তা বলে দেন। আগের সাক্ষ্যগুলোর সঙ্গে এটি যোগ হয় সেগুলোকে পাকা করতে। লোকটি নিজেই নিজের বিরুদ্ধে দোয়া করে, মিথ্যাবাদী হলে তার উপর যেন লা’নত পড়ে। চারটি সাক্ষ্যের মুখ বাইরের দিকে, অভিযোগটার দিকে। প্রতিটিতে সে বলে, যা বলেছে তাতে সে সত্যবাদী। পঞ্চমটির মুখ ঘুরে যায় বক্তার নিজের দিকে। এখন সে কেবল অন্যের সম্পর্কে দাবি করছে না। দাবি মিথ্যা হলে আল্লাহর দেওয়া শাস্তির নিচে সে নিজেকেই দাঁড় করাচ্ছে। স্ত্রীর জবাব আর তার পঞ্চম কথার ভিন্ন শব্দটির আলোচনা ২৪:৮ ও ২৪:৯ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "From Him to Me",
          "bn": "‘তার উপর’ থেকে ‘আমার উপর’"
        },
        "p": [
          {
            "en": "The verse speaks about the man: the curse is 'alayhi, upon him, if he is among the liars. In court he does not say it about someone else. Al-Qurtubi gives the words the judge has him say at the fifth: upon me be the curse of Allah if I am among the liars, or, if he prefers, if I was lying in what I mentioned about her. Al-Baghawi has the imam prompt him, and gives the same fifth: upon me be the curse of Allah if I am among the liars in what I charged her with. The verse's 'him' becomes the oath's 'me'.",
            "bn": "আয়াতটি লোকটির কথা বলে বাইরে থেকে: লা’নত ‘আলাইহি’, তার উপর, যদি সে মিথ্যাবাদী হয়। কিন্তু আদালতে সে কথাটা অন্য কারও সম্পর্কে বলে না। পঞ্চমবারে বিচারক তাকে দিয়ে কী বলান, কুরতুবী তা উল্লেখ করেন: আমি মিথ্যাবাদী হলে আমার উপর আল্লাহর লা’নত। চাইলে সে বলতে পারে, তার সম্পর্কে যা বলেছি তাতে আমি মিথ্যাবাদী হলে। বাগাভীর বর্ণনায় ইমাম তাকে শব্দগুলো বলিয়ে দেন, আর পঞ্চম কথাটা একই: তার উপর যে অভিযোগ এনেছি তাতে আমি মিথ্যাবাদী হলে আমার উপর আল্লাহর লা’নত। আয়াতের ‘তার উপর’ শপথে এসে হয়ে যায় ‘আমার উপর’।"
          },
          {
            "en": "Al-Baghawi adds a detail that shows how carefully the words are held: any of them the husband says without the judge's prompting is not counted. Al-Qurtubi records ash-Shafi'i's form, in which the man points to his wife if she is present and ties the curse to the one charge he has made. So the fifth is not a sweeping oath over his whole life. It is fastened to a single claim, spoken in a single place, and by its own wording it falls on him only if that claim is false.",
            "bn": "শব্দগুলো কতটা যত্নে ধরা হয়, বাগাভী তার একটা নমুনা দেন: বিচারকের বলিয়ে দেওয়া ছাড়া স্বামী নিজে থেকে যে শব্দ বলে, তা গণনায় ধরা হয় না। কুরতুবী শাফিঈর পদ্ধতিও উল্লেখ করেন। সেখানে স্ত্রী উপস্থিত থাকলে লোকটি তার দিকে ইশারা করে, আর লা’নতটিকে বেঁধে দেয় তার আনা ওই একটি অভিযোগের সঙ্গে। তাই পঞ্চম কথাটি গোটা জীবনের উপর ঢালাও কোনো কসম নয়। এটি বাঁধা একটিমাত্র দাবির সঙ্গে, একটিমাত্র জায়গায় উচ্চারিত। আর এর নিজের শব্দ অনুযায়ীই লা’নত তার উপর পড়বে কেবল তখন, যখন দাবিটা মিথ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Reciters Voice It",
          "bn": "কারীদের পাঠে আয়াতটি"
        },
        "p": [
          {
            "en": "Al-Baghawi records how the reciters read the phrase. Nafi' and Ya'qub read an without the doubling, with la'natu in the nominative; the others read anna with the doubling and la'nata in the accusative, the reading of the text quoted at the top. On the word for 'the fifth' he notes one difference, and it falls on the second fifth, at 24:9: Hafs from 'Asim reads it in the accusative, as 'and she testifies the fifth testimony', while the others read it, like the first, as a subject whose predicate is the clause that follows.",
            "bn": "কারীরা অংশটি কীভাবে পড়েন, বাগাভী তা লিখে রাখেন। নাফি‘ ও ইয়াকূব ‘আন’ পড়েন তাশদীদ ছাড়া, আর ‘লা’নাতু’ পেশ দিয়ে। বাকিরা পড়েন তাশদীদসহ ‘আন্না’, আর ‘লা’নাতা’ যবর দিয়ে। শুরুতে উদ্ধৃত পাঠটি এটাই। ‘পঞ্চম’ শব্দটি নিয়ে তিনি একটিমাত্র পার্থক্যের কথা বলেন, আর সেটা দ্বিতীয় পঞ্চমে, ২৪:৯ আয়াতে। হাফস আসিম থেকে সেখানে শব্দটি পড়েন যবর দিয়ে, অর্থাৎ ‘আর সে পঞ্চম সাক্ষ্যটি দেবে’। অন্যরা সেখানেও প্রথমটির মতো পড়েন, বাক্যের শুরুর শব্দ হিসেবে, যার কথাটা পূর্ণ হয় পরের অংশে।"
          },
          {
            "en": "None of these readings changes what 24:7 says. In every one, the sentence states a curse and hangs its landing on a condition: if he is among the liars. That condition is the whole weight of the verse. The judge cannot test it, and the wife can only answer it with oaths of her own. Only Allah knows whether it is met. This is why what happens in the moment just before the fifth matters so much.",
            "bn": "এসব পাঠের কোনোটিতেই ২৪:৭ আয়াতের বক্তব্য বদলায় না। প্রতিটি পাঠে বাক্যটি একটা লা’নতের কথা বলে, আর সেটা পড়বে কি না, তা ঝুলিয়ে রাখে একটা শর্তে: সে যদি মিথ্যাবাদী হয়। আয়াতের পুরো ভার এই শর্তেই। বিচারক এটা যাচাই করতে পারেন না। স্ত্রী এর জবাব দিতে পারে কেবল নিজের শপথ দিয়ে। শর্তটা পূরণ হলো কি না, জানেন কেবল আল্লাহ। এ কারণেই পঞ্চম কথার ঠিক আগের মুহূর্তটা এত গুরুত্বপূর্ণ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hand Over the Mouth",
          "bn": "মুখের উপর একটি হাত"
        },
        "p": [
          {
            "en": "Abu Dawud records from Ibn 'Abbas: 'When the Prophet (ﷺ) ordered a man and his wife to invoke curses on each other, he ordered a man to put his hand on his mouth when he came to the fifth utterance, saying that it would be the deciding one.' The published text gives no grading from Abu Dawud for it (Sunan Abu Dawud 2255). The Arabic word rendered 'deciding' is mujiba: the utterance that makes the outcome binding. Up to the fifth, the man can still stop.",
            "bn": "আবু দাঊদ ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: স্বামী-স্ত্রীকে পরস্পর লি‘আন করার আদেশ দেওয়ার সময় নবী ﷺ একজনকে বললেন, পঞ্চমবারে এসে সে যেন তার মুখের উপর হাত রাখে, আর তিনি বলছিলেন, এটা চূড়ান্ত করে দেয়। (সুনানে আবু দাঊদ ২২৫৫) পাঠটিতে আবু দাঊদের কোনো মান নির্ণয় দেওয়া নেই। ‘চূড়ান্ত করে দেয়’ বলে যে আরবি শব্দের অনুবাদ, তা হলো মূজিবা: যে উচ্চারণ পরিণামটাকে অবধারিত করে দেয়। পঞ্চম কথার আগ পর্যন্ত লোকটি তখনো থামতে পারে।"
          },
          {
            "en": "Al-Qurtubi cites this very report as ash-Shafi'i's proof for a step in the procedure. After the four testimonies the imam admonishes the man and reminds him of Allah, telling him he fears that, if he has not spoken the truth, he will go away bearing Allah's curse. If the imam sees him set on going ahead, he has someone place a hand over his mouth and tells him that these words make it binding. If he still refuses to stop, he is left to say them.",
            "bn": "কুরতুবী ঠিক এই বর্ণনাটিকেই শাফিঈর দলিল হিসেবে আনেন, পদ্ধতির একটা ধাপের পক্ষে। চারটি সাক্ষ্যের পর ইমাম লোকটিকে নসীহত করেন, আল্লাহর কথা মনে করিয়ে দেন। বলেন, আমার ভয় হয়, তুমি সত্য না বলে থাকলে আল্লাহর লা’নত মাথায় নিয়ে ফিরবে। তারপরও যদি দেখেন সে এগিয়ে যেতে চায়, কাউকে দিয়ে তার মুখের উপর হাত রাখান, আর জানিয়ে দেন, এ কথাগুলো ব্যাপারটাকে অবধারিত করে দেবে। এরপরও যদি সে না থামে, তাকে বলতে দেওয়া হয়।"
          },
          {
            "en": "Sahih Muslim (1493) carries Ibn 'Umar's account of the first man to ask about this, in which the Prophet ﷺ recited the verses to the man 'and admonished him, and exhorted him and informed him that the torment of the world is less painful than the torment of the Hereafter. He said: No, by Him Who sent you with Truth, I did not tell a lie against her.' The Prophet ﷺ then did the same with the wife. Muslim places this admonition before the oaths; Abu Dawud's hand comes at the fifth. The procedure builds pauses into itself, each one a door left open.",
            "bn": "সহীহ মুসলিমে (১৪৯৩) ইবন উমার (রাঃ) বর্ণনা দেন সেই প্রথম লোকটির, যে এ বিষয়ে প্রশ্ন করেছিল। সেখানে নবী ﷺ লোকটিকে আয়াতগুলো পড়ে শোনালেন, তাকে নসীহত করলেন, উপদেশ দিলেন, আর জানালেন যে দুনিয়ার শাস্তি আখিরাতের শাস্তির চেয়ে হালকা। লোকটি বলল: না, যিনি আপনাকে সত্য দিয়ে পাঠিয়েছেন তাঁর কসম, আমি তার সম্পর্কে মিথ্যা বলিনি। এরপর নবী ﷺ স্ত্রীর সঙ্গেও তা-ই করলেন। মুসলিমের বর্ণনায় এই নসীহত শপথের আগে, আর আবু দাঊদের বর্ণনায় হাতটি আসে পঞ্চমবারে। পদ্ধতিটা নিজের ভেতরেই কয়েকবার থামার জায়গা রেখেছে, প্রতিটি যেন খোলা রাখা একটা দরজা।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Jurists Draw From It",
          "bn": "ফকীহদের চোখে এর ফল"
        },
        "p": [
          {
            "en": "The commentators then say what the husband's completed oath does in law, and here they speak as jurists. As-Sa'di writes that once his li'an is complete, the penalty for false accusation set in 24:4 falls away from him, by the apparent sense of the verses; and if he named the man he accused, that man's right to the penalty falls along with hers. Al-Qurtubi says that when the husband has spoken the fifth, the penalty falls from him, and where he has denied a pregnancy, the child is no longer attributed to him.",
            "bn": "এরপর তাফসীরকারেরা বলেন, স্বামীর শপথ পূর্ণ হলে আইনের দিক থেকে কী ঘটে। এখানে তাঁরা কথা বলেন ফকীহ হিসেবে। সা'দী লেখেন, লোকটির লি‘আন পূর্ণ হলে ২৪:৪ আয়াতে বর্ণিত অপবাদের শাস্তি তার উপর থেকে উঠে যায়, আয়াতগুলোর বাহ্যিক অর্থ এটাই। আর সে যদি কোনো পুরুষের নাম নিয়ে থাকে, তবে স্ত্রীর অধিকারের সঙ্গে সঙ্গে ওই পুরুষের শাস্তি দাবির অধিকারও উঠে যায়। কুরতুবী বলেন, স্বামী পঞ্চম কথাটি বলে ফেললে শাস্তি তার উপর থেকে উঠে যায়। আর সে গর্ভের সন্তান অস্বীকার করে থাকলে সেই সন্তানকে আর তার বলে গণ্য করা হয় না।"
          },
          {
            "en": "On the marriage they differ. Ibn Kathir reports that for ash-Shafi'i and a large body of scholars she is separated from him by this oath of his itself and forbidden to him forever; he gives her her dower, and the prescribed penalty becomes due on her unless she swears in turn. Ma'arif al-Qur'an, giving Abu Hanifa's ruling, says the two become unlawful to each other once the li'an is complete, but the separation itself comes through the husband's divorce, or failing that a judge's decree with the force of divorce. The sources keep both views.",
            "bn": "বিয়ের প্রশ্নে তাঁদের মত আলাদা। ইবন কাসীর জানান, শাফিঈ ও বহু আলেমের মতে স্বামীর এই শপথেই স্ত্রী তার থেকে আলাদা হয়ে যায়, আর চিরদিনের জন্য তার উপর হারাম হয়ে যায়। স্বামী তাকে মোহর দিয়ে দেবে। আর স্ত্রী পাল্টা শপথ না করলে নির্ধারিত শাস্তি তার উপর বর্তায়। মাআরিফুল কুরআন আবু হানীফার মত তুলে ধরে বলে, লি‘আন পূর্ণ হলে দুজন একে অপরের জন্য হারাম হয়ে যায়। তবে বিচ্ছেদ কার্যকর হয় স্বামীর তালাকে, আর সে তালাক না দিলে বিচারকের রায়ে, যার প্রভাব তালাকের মতোই। উৎসগুলো দুটি মতই রেখে দেয়।"
          },
          {
            "en": "If either spouse draws back, the sources again do not speak with a single voice. Al-Qurtubi says that a husband who refuses these oaths, or any part of them, receives the penalty; Ma'arif al-Qur'an says he is held until he swears or admits he lied. For the wife, as-Sa'di notes two views among scholars: that the penalty is carried out on her once he has sworn and she refuses, or that she is held. He takes the first, reading 24:8: her oath could not 'avert' a punishment that had not become due. Ma'arif al-Qur'an holds that she is held until she swears or confesses.",
            "bn": "দুজনের কেউ পিছিয়ে গেলে কী হবে, তা নিয়েও উৎসগুলোতে একাধিক কথা আছে। কুরতুবী বলেন, স্বামী এ শপথগুলো বা এর কোনো অংশ করতে অস্বীকার করলে তার উপর শাস্তি কার্যকর হবে। মাআরিফুল কুরআন বলে, শপথ না করা বা মিথ্যা স্বীকার না করা পর্যন্ত তাকে আটকে রাখা হবে। স্ত্রীর বেলায় সা'দী আলেমদের দুটি মত উল্লেখ করেন। স্বামী শপথ করার পর স্ত্রী অস্বীকার করলে হয় তার উপর শাস্তি কার্যকর হবে, নয়তো তাকে আটকে রাখা হবে। তিনি প্রথম মতটি নেন ২৪:৮ আয়াত থেকে: শাস্তি আগে বর্তায়নি, এমন শাস্তি তার শপথ ‘রহিত’ করবে কীভাবে? মাআরিফুল কুরআনের মত, শপথ বা স্বীকারোক্তি না করা পর্যন্ত তাকে আটকে রাখা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Husbands, One Question",
          "bn": "দুই স্বামী, একই প্রশ্ন"
        },
        "p": [
          {
            "en": "The tafsirs name two occasions. At-Tabari relays from 'Ikrima that the verses concern Hilal ibn Umayya (RA), and al-Baghawi gives al-Bukhari's report from Ibn 'Abbas that Hilal brought the charge before the Prophet ﷺ and the verses came down (Sahih al-Bukhari 4747). Al-Baghawi opens his account of the occasion with Sahl ibn Sa'd's report about 'Uwaymir al-'Ajlani (RA), which at-Tabari also relays through az-Zuhri. How the two fit together is taken up under 24:6; here it is enough that the sources name both.",
            "bn": "তাফসীরগুলো দুটি উপলক্ষের কথা বলে। তাবারী ইকরিমা থেকে বর্ণনা করেন, আয়াতগুলো হিলাল ইবন উমাইয়া (রাঃ)-কে নিয়ে। বাগাভী আনেন ইবন আব্বাস (রাঃ) থেকে বুখারীর বর্ণনা: হিলাল নবী ﷺ-এর সামনে অভিযোগটি তুলেছিলেন, তখন আয়াতগুলো নাযিল হয়। (সহীহ বুখারী ৪৭৪৭) আবার উপলক্ষের আলোচনা বাগাভী শুরুই করেন উওয়াইমির আজলানী (রাঃ) সম্পর্কে সাহল ইবন সা‘দ (রাঃ)-এর বর্ণনা দিয়ে। তাবারীও যুহরীর সূত্রে সেটি আনেন। দুটি ঘটনা কীভাবে মেলে, সে আলোচনা ২৪:৬ আয়াতে হয়েছে। এখানে এটুকু বলাই যথেষ্ট যে উৎসগুলো দুজনেরই নাম নেয়।"
          },
          {
            "en": "Al-Bukhari's wording of Sahl's report (Sahih al-Bukhari 5308) ends: 'So they carried out the process of Lian while I was present among the people with Allah's Messenger (ﷺ). When they had finished their Lian, 'Uwaimir said, \"O Allah's Messenger (ﷺ)! If I should now keep her with me as a wife, then I have told a lie.\" So he divorced her thrice before Allah's Messenger (ﷺ) ordered him.' Ibn Shihab adds that this became the practice for couples in li'an. 'Uwaymir's own words show how he weighed his oath: to stay would make it a lie.",
            "bn": "সাহলের বর্ণনাটির বুখারীর ভাষ্য (সহীহ বুখারী ৫৩০৮) শেষ হয় এভাবে: আমি আল্লাহর রাসূল ﷺ-এর কাছে লোকজনের মধ্যে উপস্থিত ছিলাম, আর তারা দুজন লি‘আন করল। লি‘আন শেষ হলে উওয়াইমির বললেন, হে আল্লাহর রাসূল, এখন যদি আমি তাকে স্ত্রী হিসেবে রেখে দিই, তবে তো আমি তার সম্পর্কে মিথ্যা বলেছি। এরপর আল্লাহর রাসূল ﷺ আদেশ দেওয়ার আগেই তিনি তাকে তিন তালাক দিলেন। ইবন শিহাব যোগ করেন, লি‘আনে জড়ানো দম্পতিদের জন্য পরে এটাই রীতি হয়ে যায়। উওয়াইমিরের নিজের কথাতেই বোঝা যায়, নিজের শপথকে তিনি কতটা ভারী মনে করেছিলেন: থেকে গেলে শপথটাই মিথ্যা হয়ে যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Reckoning Rests With Allah",
          "bn": "হিসাব আল্লাহর কাছে"
        },
        "p": [
          {
            "en": "Sahih Muslim (1493) also carries, from Ibn 'Umar, the Prophet's ﷺ words to a couple who had sworn: 'Your account is with Allah. One of you must be a liar. You have now no right over this woman.' That is the fifth's condition spoken plainly. The court has done what a court can: taken the oaths, lifted the penalties, ended the marriage. It has not found out who lied. Ma'arif al-Qur'an says the same: both have escaped punishment in this world, and in the Hereafter the one who lied will suffer it, since Allah knows best who that is.",
            "bn": "সহীহ মুসলিমে (১৪৯৩) ইবন উমার (রাঃ) থেকে আরও আছে, শপথ শেষ করা এক দম্পতিকে নবী ﷺ বলেছিলেন: তোমাদের হিসাব আল্লাহর কাছে। তোমাদের একজন অবশ্যই মিথ্যাবাদী। এই নারীর উপর তোমার আর কোনো অধিকার নেই। পঞ্চম কথার শর্তটাই এখানে খোলাখুলি বলা হলো। আদালতের যা করার ছিল, সে তা করেছে। শপথ নিয়েছে, শাস্তি তুলে নিয়েছে, বিয়ের বাঁধন শেষ করেছে। কে মিথ্যা বলেছে, তা সে বের করেনি। মাআরিফুল কুরআনও একই কথা বলে: দুনিয়ার শাস্তি থেকে দুজনই বেঁচে গেল, কিন্তু আখিরাতে মিথ্যাবাদী শাস্তি পাবে, কারণ কে মিথ্যাবাদী, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "The verses that follow keep one more door open. Ibn Kathir, on 24:10, reads 'Allah is Accepting of Repentance' as His accepting it from His servants even when it comes after they have sworn a confirmed oath. So the fifth word does not seal the matter forever. Whoever swore falsely is still addressed by the One who accepts repentance, and whoever swore truly has placed the matter where it is safest. Between the two, nobody else is given a share in the judgment.",
            "bn": "পরের আয়াত আরও একটা দরজা খোলা রাখে। ২৪:১০ আয়াতে ‘আল্লাহ তাওবা কবুলকারী’ কথাটির ব্যাখ্যায় ইবন কাসীর বলেন, বান্দারা পাকা কসম খাওয়ার পরও যদি তওবা করে, তিনি তা কবুল করেন। তাই পঞ্চম কথাটি ব্যাপারটাকে চিরদিনের জন্য সিলমোহর করে দেয় না। যে মিথ্যা কসম খেয়েছে, তওবা কবুলকারী আল্লাহর ডাক তখনো তার জন্য আছে। আর যে সত্য কসম খেয়েছে, সে ব্যাপারটা রেখে দিয়েছে সবচেয়ে নিরাপদ জায়গায়। এ দুজনের মাঝখানে বিচারের কোনো ভাগ আর কাউকে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shield, Never a Weapon",
          "bn": "ঢাল, অস্ত্র কখনো নয়"
        },
        "p": [
          {
            "en": "This needs saying firmly. The fifth oath belongs to a court procedure, and it protects both spouses: the husband from the lashes of 24:4 when he cannot bring four witnesses, and the wife through her own oaths in 24:8 and 24:9. It licenses no one to accuse anyone, or to shame anyone, in private or in public, and it licenses nothing against women. Ma'arif al-Qur'an states as a ruling that after the li'an it is not permissible to call the woman an adulteress, nor to call her child illegitimate.",
            "bn": "কথাটা জোর দিয়ে বলা দরকার। পঞ্চম শপথ একটি বিচারপ্রক্রিয়ার অংশ, আর তা স্বামী-স্ত্রী দুজনকেই রক্ষা করে। চারজন সাক্ষী আনতে না পারলে ২৪:৪ আয়াতের বেত্রাঘাত থেকে রক্ষা পায় স্বামী। আর ২৪:৮ ও ২৪:৯ আয়াতে নিজের শপথের মাধ্যমে রক্ষা পায় স্ত্রী। এ আয়াত কাউকে কারও বিরুদ্ধে অভিযোগ তোলার অনুমতি দেয় না, গোপনে বা প্রকাশ্যে কাউকে লজ্জায় ফেলারও না। নারীদের বিরুদ্ধে কোনো কিছুরই অনুমতি এতে নেই। মাআরিফুল কুরআন বিধান হিসেবে বলে, লি‘আনের পর ওই নারীকে ব্যভিচারিণী বলা জায়েয নয়, তার সন্তানকে অবৈধ বলাও জায়েয নয়।"
          },
          {
            "en": "Read rightly, the verse is a brake. It makes the gravest charge the costliest one to bring: a man must put his own soul under Allah's curse to bring it, before others, with a hand ready at his mouth. For the rest of us, who stand in no such court, the lesson runs away from accusation, not towards it. If a husband with every reason to speak must stake so much, how much should a passing word about anyone's honour weigh for someone who has seen nothing at all?",
            "bn": "ঠিকভাবে পড়লে আয়াতটি আসলে একটা লাগাম। সবচেয়ে গুরুতর অভিযোগটি তোলাকেই এটি সবচেয়ে দামি করে দেয়। তা তুলতে হলে মানুষের সামনে নিজের প্রাণটাকেই আল্লাহর লা’নতের নিচে রাখতে হয়, আর মুখের কাছে তখন একটা হাত তৈরি থাকে। আমরা যারা এমন কোনো আদালতে দাঁড়িয়ে নেই, আমাদের জন্য শিক্ষাটা অভিযোগের দিকে নয়, অভিযোগ থেকে দূরে সরার দিকে। কথা বলার সব কারণ থাকা একজন স্বামীকে যদি এত বড় বাজি রাখতে হয়, তবে যে কিছুই দেখেনি, কারও সম্মান নিয়ে তার মুখের একটা হালকা কথার ওজন কত হওয়া উচিত?"
          }
        ]
      }
    ]
  },
  "24:9": {
    "sections": [
      {
        "h": {
          "en": "The Last Word Is Hers",
          "bn": "শেষ কথাটি স্ত্রীর"
        },
        "p": [
          {
            "en": "The verse before sets out her answer: 'But it will prevent punishment from her if she gives four testimonies [swearing] by Allah that indeed, he is of the liars' (24:8). Then this verse: wal-khamisata anna ghadaba Allahi 'alayha in kana mina as-sadiqin, and the fifth, that the wrath of Allah be upon her if he was of the truthful. Nine words close the procedure that 24:6 opened. The husband's four oaths and his fifth (24:7) are behind us; in the whole exchange, the last sentence spoken belongs to the wife.",
            "bn": "আগের আয়াতে স্ত্রীর জবাবের কথা এসেছে: 'আর স্ত্রীর শাস্তি রহিত হবে যদি সে আল্লাহর নামে চারবার শপথ ক’রে বলে যে, সে (তার স্বামী) অবশ্যই মিথ্যেবাদী' (২৪:৮)। তারপর এই আয়াত: ওয়াল খামিসাতা আন্না গাদাবাল্লাহি আলাইহা ইন কানা মিনাস সাদিকীন। অর্থাৎ পঞ্চমবারে বলবে, স্বামী সত্যবাদী হলে তার নিজের উপর আল্লাহর গযব পড়ুক। মাত্র নয়টি শব্দ। ২৪:৬ যে প্রক্রিয়া শুরু করেছিল, এখানে তা শেষ হয়। স্বামীর চারটি কসম আর তার পঞ্চম বাক্য (২৪:৭) পেছনে পড়ে গেছে। গোটা পর্বে সবশেষ বাক্যটি উচ্চারণ করে স্ত্রী।"
          },
          {
            "en": "At-Tabari's gloss is plain: the fifth testimony is that the wrath of Allah be upon her if her husband was truthful in the charge of zina he made against her. As-Sa'di says she adds the fifth to confirm what she has sworn, by calling wrath down on herself. Al-Muyassar puts it almost the same way: in the fifth she adds a prayer against her own soul, that she deserves the wrath of Allah if her husband is truthful in accusing her. Her four oaths speak about him. The fifth speaks about her.",
            "bn": "তাবারীর ব্যাখ্যা সোজা: পঞ্চম সাক্ষ্য হলো, স্বামী যদি তার বিরুদ্ধে আনা যিনার অভিযোগে সত্যবাদী হয়, তবে তার উপর আল্লাহর গযব। সা'দী বলেন, যা সে কসম করে বলেছে, তা পাকা করতেই পঞ্চম বাক্যটি যোগ করে, নিজের উপর গযবের বদদোয়া করে। মুয়াসসারও প্রায় একই কথা বলে: পঞ্চমবারে সে নিজের বিরুদ্ধে দোয়া করে যে, স্বামী অভিযোগে সত্যবাদী হলে সে আল্লাহর গযবের যোগ্য। তার চারটি কসম স্বামীকে নিয়ে। পঞ্চমটি তার নিজেকে নিয়ে।"
          },
          {
            "en": "Al-Qurtubi gives the words she says in court. After the husband finishes, she rises and swears four times: I testify by Allah that he is a liar, or that he is among the liars, in what he claimed against me and said of me. If she is pregnant, she adds that this pregnancy of hers is from him. Then at the fifth: and upon me be the wrath of Allah if he is truthful, or among the truthful, in what he said. The verse's 'upon her' becomes, on her tongue, 'upon me'.",
            "bn": "আদালতে স্ত্রী কী কী শব্দ বলবে, কুরতুবী তা লিখে দেন। স্বামীর পালা শেষ হলে সে উঠে দাঁড়ায় এবং চারটি কসম করে: আমি আল্লাহর নামে সাক্ষ্য দিচ্ছি, সে মিথ্যাবাদী, অথবা আমার বিরুদ্ধে যা দাবি করেছে ও আমার সম্পর্কে যা বলেছে, তাতে সে মিথ্যাবাদীদের একজন। গর্ভবতী হলে সে আরও বলে, আমার এই গর্ভ তারই। তারপর পঞ্চমবারে: সে যদি নিজের কথায় সত্যবাদী হয়, বা সত্যবাদীদের একজন হয়, তবে আমার উপর আল্লাহর গযব। আয়াতে যা 'তার উপর', তার মুখে সেটাই হয়ে যায় 'আমার উপর'।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrath Where He Said Curse",
          "bn": "লা'নতের জায়গায় গযব"
        },
        "p": [
          {
            "en": "His fifth named la'na, the curse. Hers names ghadab, wrath. Ibn Kathir explains the change. Allah singled her out for wrath, he says, because in the usual case (al-ghalib) a man does not take on the disgrace of his own household and charge his wife with zina unless he is truthful and has cause, and she knows that what he charged her with is true. That is why, he says, her fifth is that the wrath of Allah be upon her. Then he defines the word: al-maghdub 'alayh is the one who knows the truth and then turns away from it.",
            "bn": "স্বামীর পঞ্চম বাক্যে ছিল লা'নত, অভিশাপ। স্ত্রীর পঞ্চমে আছে গযব, ক্রোধ। শব্দ কেন বদলাল, ইবন কাসীর তার ব্যাখ্যা দেন। তিনি বলেন, সাধারণত (আল-গালিব) একজন পুরুষ নিজের ঘরের লজ্জা মাথা পেতে নিয়ে স্ত্রীর বিরুদ্ধে যিনার অভিযোগ তোলে না, যদি না সে সত্যবাদী হয় এবং তার সংগত কারণ থাকে। আর সে ক্ষেত্রে স্ত্রী জানে, অভিযোগটি সত্য। এ কারণেই, তাঁর মতে, স্ত্রীর পঞ্চম বাক্যে আল্লাহর গযবের কথা। তারপর তিনি শব্দটির সংজ্ঞা দেন: মাগদূব আলাইহি সে, যে সত্য জেনেও তা থেকে সরে যায়।"
          },
          {
            "en": "This is Ibn Kathir's reasoning about why the word fits, drawn from what usually happens. It is not a ruling on any woman, and the verse does not turn it into a presumption of her guilt. The wrath is hung on a condition: in kana mina as-sadiqin, if he was of the truthful. If he lied, the condition fails and the wrath she named falls on no one. Her oath is then the truthful oath. Read that way, the word measures a possibility only she can know, and it fixes the penalty on exactly that.",
            "bn": "এ হলো ইবন কাসীরের যুক্তি: সাধারণত যা ঘটে, তা থেকে তিনি দেখাচ্ছেন শব্দটি কেন মানানসই। কোনো নারীর বিরুদ্ধে এ কোনো রায় নয়। আয়াতও একে স্ত্রীর দোষী হওয়ার অনুমানে পরিণত করেনি। গযব ঝুলে আছে এক শর্তে: ইন কানা মিনাস সাদিকীন, যদি স্বামী সত্যবাদী হয়। স্বামী মিথ্যা বলে থাকলে শর্ত পূরণ হয় না। তখন স্ত্রী যে গযবের কথা বলেছে, তা কারও উপরই পড়ে না, আর তার কসমটিই সত্য। এভাবে পড়লে শব্দটি এমন এক সম্ভাবনা মাপে, যা কেবল সে-ই জানে। শাস্তির কথাও বাঁধা পড়ে ঠিক সেখানেই।"
          },
          {
            "en": "The phrase Ibn Kathir defines is the one the Fatiha asks to be kept from, ghayri al-maghdubi 'alayhim (1:7). His gloss puts the weight on knowing and turning away, not on being accused. The court cannot see that knowledge; two oaths meet and the judge has nothing to weigh between them. So in al-Bukhari's report, as Hilal ibn Umayya (RA) swore and before his wife rose, the Prophet ﷺ was saying: 'Allah knows that one of you is a liar, so will any of you repent?'",
            "bn": "ইবন কাসীর যে শব্দের সংজ্ঞা দিলেন, সূরা ফাতিহায় সেই দলের পথ থেকেই বাঁচার দোয়া করা হয়: গাইরিল মাগদূবি আলাইহিম (১:৭)। তাঁর ব্যাখ্যায় ভার পড়ে জেনেও মুখ ফিরিয়ে নেওয়ার উপর, অভিযুক্ত হওয়ার উপর নয়। আদালত সেই জানাটা দেখতে পায় না। দুটি কসম মুখোমুখি দাঁড়ায়, বিচারকের হাতে মাপার মতো কিছু থাকে না। তাই বুখারীর বর্ণনায় হিলাল ইবন উমাইয়া (রাঃ) যখন কসম করছিলেন, তাঁর স্ত্রী উঠে দাঁড়ানোর আগে, নবী ﷺ বলছিলেন: 'আল্লাহ জানেন, তোমাদের দুজনের একজন মিথ্যাবাদী। তোমাদের কেউ কি তওবা করবে?'"
          }
        ]
      },
      {
        "h": {
          "en": "She Faltered, Then Went On",
          "bn": "থমকে গিয়েও এগিয়ে গেল"
        },
        "p": [
          {
            "en": "Al-Bukhari records Hilal's case from Ibn 'Abbas in his commentary on this surah (Sahih al-Bukhari 4747). Of her fifth it says: 'Then the woman got up and took the oaths and when she was going to take the fifth one, the people stopped her and said, \"It (the fifth oath) will definitely bring Allah's curse on you (if you are guilty).\" So she hesitated and recoiled (from taking the oath) so much that we thought that she would withdraw her denial. But then she said, \"I will not dishonor my family all through these days,\" and carried on (the process of taking oaths).'",
            "bn": "হিলালের ঘটনা বুখারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন এই সূরার তাফসীর অধ্যায়ের একটি হাদীসে (সহীহ বুখারী ৪৭৪৭)। স্ত্রীর পঞ্চম কসম নিয়ে সেখানে আছে: 'তারপর মহিলাটি উঠে কসম করল। যখন সে পঞ্চমটি করতে যাচ্ছিল, লোকেরা তাকে থামিয়ে বলল, এটি অবধারিতভাবে তোমার উপর আল্লাহর অভিশাপ ডেকে আনবে (যদি তুমি দোষী হও)। তখন সে এমনভাবে থমকে গেল ও পিছিয়ে এল যে, আমরা ভাবলাম সে তার অস্বীকার ফিরিয়ে নেবে। কিন্তু তারপর সে বলল, আমি আমার গোত্রকে চিরদিনের জন্য লজ্জায় ফেলব না। এরপর সে কসম শেষ করল।'"
          },
          {
            "en": "The Arabic of what the people told her is shorter than the English: innaha mujiba, it makes it binding, the same word that marks the husband's fifth in the report quoted under 24:7. Her hesitation is two verbs, tala'ka'at wa-nakasat: she faltered and drew back. Her stated reason for going on is about her people's name, la afdahu qawmi sa'ira al-yawm. The report does not say what she knew. It records that the fifth was a point where a person could still stop, and that she was given that moment.",
            "bn": "লোকেরা তাকে যা বলেছিল, আরবিতে তা ইংরেজি অনুবাদের চেয়ে ছোট: ইন্নাহা মূজিবা, এটাই চূড়ান্ত করে দেয়। ২৪:৭ আয়াতের আলোচনায় উদ্ধৃত বর্ণনায় স্বামীর পঞ্চম কথার বেলাতেও এই শব্দ এসেছে। তার দ্বিধা ধরা আছে দুটি ক্রিয়ায়: তালাক্কাআত ওয়া নাকাসাত, সে থমকে গেল আর পিছিয়ে এল। এগিয়ে যাওয়ার যে কারণ সে মুখে বলল, তা তার গোত্রের সম্মান নিয়ে: লা আফদাহু কাওমী সাইরাল ইয়াওম। সে আসলে কী জানত, বর্ণনা তা বলে না। শুধু জানায়, পঞ্চম কসমের আগে থামার সুযোগ ছিল, আর সেই মুহূর্তটি তাকে দেওয়া হয়েছিল।"
          },
          {
            "en": "Other versions are only named here. Ibn Kathir relays from Imam Ahmad a longer account of Hilal's case through 'Ikrima, and Ma'arif al-Qur'an retells one that Tafsir Mazhari takes from the Musnad. Neither carries a grading in the texts read for this verse, so nothing here is built on them. Ibn Kathir also relays Sa'id ibn Jubayr's report from Ibn 'Umar, which 24:7 has already drawn on.",
            "bn": "ঘটনাটির আরও কিছু বর্ণনা আছে, এখানে শুধু সেগুলোর নাম নেওয়া হলো। ইবন কাসীর ইমাম আহমাদ থেকে ইকরিমার সূত্রে হিলালের ঘটনার একটি দীর্ঘ বর্ণনা উদ্ধৃত করেন। মাআরিফুল কুরআনও এমন একটি বর্ণনা দেয়, যা তাফসীরে মাযহারী মুসনাদ থেকে নিয়েছে। এ আয়াতের জন্য পড়া লেখাগুলোতে এর কোনোটির মান নির্ণয় নেই, তাই এখানে এগুলোর উপর কিছু দাঁড় করানো হয়নি। সাঈদ ইবন জুবায়রের সূত্রে ইবন উমরের (রাঃ) বর্ণনাও ইবন কাসীর এনেছেন, ২৪:৭ যা আগেই ব্যবহার করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Likeness That Changed Nothing",
          "bn": "চেহারার মিলেও রায় বদলায়নি"
        },
        "p": [
          {
            "en": "Al-Bukhari's report does not end with her oath. The Prophet ﷺ told those present to watch her, and described how a child of the other man would look. She later gave birth to a child of that description. 'So the Prophet (ﷺ) said, \"If the case was not settled by Allah's Law, I would punish her severely.\"' The Arabic has lawla ma mada min kitabi Allah: were it not for what has already passed of the Book of Allah. The verse she had sworn under stood, and no worldly penalty followed.",
            "bn": "স্ত্রীর কসমেই বুখারীর বর্ণনা থামে না। নবী ﷺ উপস্থিত লোকদের বললেন তার দিকে খেয়াল রাখতে, আর অন্য লোকটির সন্তান হলে দেখতে কেমন হবে, তা বর্ণনা করলেন। পরে সে ঠিক সেই বর্ণনার একটি সন্তান জন্ম দিল। 'তখন নবী ﷺ বললেন, আল্লাহর বিধান দিয়ে বিষয়টি মীমাংসা না হয়ে থাকলে আমি তাকে কঠিন শাস্তি দিতাম।' আরবিতে আছে: লাওলা মা মাদা মিন কিতাবিল্লাহ, আল্লাহর কিতাবের যা আগেই সম্পন্ন হয়ে গেছে, তা না থাকলে। যে আয়াতের অধীনে সে কসম করেছিল, সেটাই বহাল থাকল। দুনিয়ার কোনো শাস্তি তার উপর আসেনি।"
          },
          {
            "en": "As-Sa'di states the rule in general terms. Once li'an has taken place, resemblance in the child carries no weight, just as it carries none against the marriage bed (al-firash); resemblance counts only where nothing else decides the matter. The report shows that order at work. A likeness the Prophet ﷺ himself had described did not reopen what the oaths had closed. If even that sign could not overturn the procedure, a neighbour's guess, a rumour, or a face in a family photograph has far less right to.",
            "bn": "সা'দী নিয়মটি সাধারণভাবে বলে দেন। লি'আন হয়ে যাওয়ার পর সন্তানের চেহারার মিলের কোনো দাম নেই, ঠিক যেমন বৈধ বিবাহশয্যার (আল-ফিরাশ) বিপরীতে তার দাম নেই। চেহারার মিল তখনই বিবেচনায় আসে, যখন মীমাংসার আর কোনো উপায় থাকে না। বর্ণনাটিতে এই ক্রম কাজ করতে দেখা যায়। নবী ﷺ নিজে যে চেহারার কথা বলেছিলেন, সেই মিলও কসমে বন্ধ হওয়া বিষয়টি আবার খুলতে পারেনি। এত বড় আলামতও যদি প্রক্রিয়াটিকে উল্টে দিতে না পারে, তবে প্রতিবেশীর অনুমান, কানাকানি বা পারিবারিক ছবিতে কারও মুখের আদল দিয়ে কিছু বলার অধিকার তো আরও কম।"
          }
        ]
      },
      {
        "h": {
          "en": "What Her Oath Turns Aside",
          "bn": "তার কসম কী ঠেকায়"
        },
        "p": [
          {
            "en": "Al-Baghawi reads the 'punishment' of 24:8 as the prescribed penalty, the hadd, just as the surah's opening says, 'let a group of the believers witness their punishment' (24:2), meaning their hadd. The sense of the two verses, he says, is this: once the husband has sworn his li'an, the hadd for zina becomes due on her. If she wants it lifted from herself, she swears in turn. She stands and, after the judge prompts her with the words, testifies four times that he is among the liars, then says the fifth.",
            "bn": "বাগাভী ২৪:৮ আয়াতের 'শাস্তি'কে নির্ধারিত দণ্ড, অর্থাৎ হদ্দ হিসেবে পড়েন, যেমন সূরার শুরুতে বলা হয়েছে, 'মু’মিনদের একটি দল যেন তাদের শাস্তি প্রত্যক্ষ করে' (২৪:২), মানে তাদের হদ্দ। তাঁর মতে দুই আয়াতের অর্থ দাঁড়ায় এই: স্বামী লি'আনের কসম শেষ করলে স্ত্রীর উপর যিনার হদ্দ সাব্যস্ত হয়ে যায়। সে যদি তা নিজের উপর থেকে সরাতে চায়, তবে পাল্টা কসম করে। সে দাঁড়ায়, বিচারক শব্দগুলো বলে দেন, আর সে চারটি সাক্ষ্য দেয় যে স্বামী মিথ্যাবাদীদের একজন। তারপর বলে পঞ্চম বাক্য।"
          },
          {
            "en": "Then al-Baghawi draws the limit. Her li'an carries one ruling only: the hadd falls away from her. And if the husband establishes proof of her zina, her li'an does not lift it. Al-Muyassar names the penalty at stake for a married woman, stoning to death, and adds that in this case the two are separated. So her oath does not establish what happened in the house. It stops a penalty because the proof the law demands was never brought, and it leaves the rest with Allah.",
            "bn": "এরপর বাগাভী সীমাটা টেনে দেন। স্ত্রীর লি'আনের সঙ্গে একটিমাত্র বিধান জড়িত: তার উপর থেকে হদ্দ উঠে যায়। আর স্বামী যদি যিনার পক্ষে প্রমাণ হাজির করে, তবে লি'আন সেই হদ্দ সরাতে পারে না। মুয়াসসার বলে দেয়, বিবাহিত নারীর বেলায় এখানে কোন শাস্তির প্রশ্ন: মৃত্যু পর্যন্ত রজম। সে আরও বলে, এ অবস্থায় দুজনকে আলাদা করে দেওয়া হয়। কাজেই ঘরের ভেতরে কী ঘটেছিল, স্ত্রীর কসম তা প্রতিষ্ঠা করে না। আইন যে প্রমাণ চায়, তা আসেনি বলে শাস্তিটা থেমে যায়। বাকিটা থাকে আল্লাহর কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Annulment or Divorce",
          "bn": "বিবাহ বাতিল, নাকি তালাক"
        },
        "p": [
          {
            "en": "On the nature of the separation, al-Baghawi lays out a disagreement. For many scholars, and ash-Shafi'i among them, separation by li'an is an annulment (faskh), and it is permanent. Even if the husband later declares himself a liar, his retraction is accepted against him but not in his favour: the hadd for false accusation falls on him and the child is attached to him, yet the permanent prohibition is not lifted. For Abu Hanifa, the separation is a divorce (talaq), so that if the husband retracts, he may marry her again.",
            "bn": "বিচ্ছেদের প্রকৃতি নিয়ে বাগাভী একটি মতভেদ তুলে ধরেন। শাফেয়ীসহ অনেক আলেমের মতে লি'আনের বিচ্ছেদ হলো বিবাহ বাতিল (ফাসখ), আর তা চিরস্থায়ী। পরে স্বামী নিজেকে মিথ্যাবাদী বললেও তার এ স্বীকারোক্তি গ্রহণ করা হয় তার বিপক্ষে, পক্ষে নয়। মিথ্যা অপবাদের হদ্দ তার উপর পড়ে, সন্তানও তার বলে সাব্যস্ত হয়, কিন্তু চিরস্থায়ী নিষেধাজ্ঞা ওঠে না। আবু হানীফার মতে এই বিচ্ছেদ হলো তালাক। তাই স্বামী নিজের কথা ফিরিয়ে নিলে তাকে আবার বিয়ে করতে পারে।"
          },
          {
            "en": "Ma'arif al-Qur'an states that after li'an before a judge the woman is forbidden to that man for good, as foster relatives are forbidden to each other. It relays a prophetic saying to that effect without a grading, so it is only mentioned here. It gives, as Abu Hanifa's ruling, that she may marry another man once her 'idda ends. It does not take up a husband who retracts. Each source is reported as it stands, and no position is taken here.",
            "bn": "মাআরিফুল কুরআন বলে, বিচারকের সামনে লি'আন হয়ে গেলে ওই নারী সেই পুরুষের জন্য চিরতরে হারাম হয়ে যায়, যেমন দুধ-সম্পর্কের আত্মীয়রা একে অপরের জন্য হারাম। এ প্রসঙ্গে সে নবী ﷺ-এর নামে একটি বাণী উল্লেখ করে, তবে কোনো মান নির্ণয় দেয় না, তাই এখানে শুধু তার উল্লেখটুকু রইল। আবু হানীফার ফয়সালা হিসেবে সে জানায়, ইদ্দত শেষ হলে নারীটি অন্য পুরুষকে বিয়ে করতে পারে। যে স্বামী পরে কথা ফিরিয়ে নেয়, তার প্রসঙ্গ মাআরিফ তোলে না। প্রতিটি উৎস যেমন বলেছে, তেমনই রাখা হলো, কোনো পক্ষ নেওয়া হয়নি।"
          },
          {
            "en": "Who may swear these oaths at all? Al-Baghawi reports that anyone whose oath is valid may make li'an, free or slave, Muslim or dhimmi: the view of Sa'id ibn al-Musayyib, Sulayman ibn Yasar and al-Hasan, held too by Rabi'a, Malik, ath-Thawri, ash-Shafi'i and most scholars. Az-Zuhri, al-Awza'i and the jurists he calls ashab ar-ra'y say li'an runs only between two free Muslims, neither previously punished for false accusation. Al-Baghawi himself argues that the verse's 'those who accuse their wives' draws no such line, as with zihar in 58:2. The article leaves both views standing.",
            "bn": "এ কসম আদৌ কে করতে পারে? বাগাভী জানান, যার কসম বৈধ, সে-ই লি'আন করতে পারে: স্বাধীন হোক বা দাস, মুসলিম হোক বা যিম্মী। এ মত সাঈদ ইবনুল মুসাইয়্যিব, সুলাইমান ইবন ইয়াসার ও হাসানের। রাবীআ, মালিক, সাওরী, শাফেয়ী এবং অধিকাংশ আলেমও তা-ই বলেন। অন্যদিকে যুহরী, আওযাঈ এবং যাঁদের তিনি আসহাবুর রায় বলেন, তাঁদের মতে লি'আন চলে কেবল দুজন স্বাধীন মুসলিমের মধ্যে, যাদের কেউ আগে মিথ্যা অপবাদের দণ্ড পায়নি। বাগাভী নিজে যুক্তি দেন, 'যারা নিজেদের স্ত্রীদের উপর অপবাদ দেয়' কথাটিতে এমন কোনো ভেদরেখা নেই, যেমন ৫৮:২ আয়াতে যিহারের বেলায়ও নেই। এখানে দুটি মতই পাশাপাশি রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Sentences, Word for Word",
          "bn": "পাঁচ বাক্য, হুবহু"
        },
        "p": [
          {
            "en": "As-Sa'di reads the apparent sense of the verses as making these exact words a condition of li'an, from him and from her, and their order too: nothing may be left out and nothing swapped for something else. Li'an, he adds, belongs to a husband who accuses his wife, not the reverse. Al-Baghawi agrees on the words: if someone says only some of them, no ruling attaches. Abu Hanifa, he reports, held that saying most of the words stands in for all of them.",
            "bn": "সা'দী আয়াতগুলোর বাহ্যিক অর্থ থেকে বলেন, লি'আনে এই শব্দগুলোই শর্ত, স্বামীর দিক থেকেও, স্ত্রীর দিক থেকেও। তাদের ক্রমও শর্ত। কিছুই বাদ দেওয়া যাবে না, কোনো শব্দের জায়গায় অন্য শব্দ বসানো যাবে না। তিনি আরও বলেন, লি'আন কেবল স্বামীর জন্য, যখন সে স্ত্রীর উপর অপবাদ দেয়। উল্টোটা নয়। শব্দের বেলায় বাগাভীও একমত: কেউ যদি পাঁচটি বাক্যের কিছু অংশ বলে, তাতে কোনো বিধান জড়ায় না। তবে তিনি জানান, আবু হানীফার মতে অধিকাংশ শব্দ বলে ফেললে তা পুরোটার জায়গা নেয়।"
          },
          {
            "en": "Al-Baghawi lists four ways the oath is made weightier. The first is the set number of words, which may not be cut. The second is the place, the noblest at hand: between the Corner and the Station in Makka, at the minbar in Madina, at the minbar of the main mosque elsewhere. The third is the time, after 'Asr. The fourth is a gathering of at least four people, which is recommended. On whether place and time are required or only recommended, he gives two views. Li'an is valid only before the judge or his deputy.",
            "bn": "বাগাভী চারটি বিষয়ের কথা বলেন, যা দিয়ে কসমকে আরও ভারী করা হয়। প্রথমত, নির্ধারিত সংখ্যার শব্দ, যা কমানো চলে না। দ্বিতীয়ত, স্থান, হাতের কাছে সবচেয়ে মর্যাদার জায়গা: মক্কায় রুকন ও মাকামের মাঝখানে, মদীনায় মিম্বারের কাছে, অন্য শহরে জামে মসজিদের মিম্বারের কাছে। তৃতীয়ত, সময়: আসরের পরে। চতুর্থত, অন্তত চারজন মানুষের উপস্থিতি, যা মুস্তাহাব। স্থান ও সময় বাধ্যতামূলক, নাকি শুধু মুস্তাহাব, এ নিয়ে তিনি দুটি মত উল্লেখ করেন। বিচারক বা তাঁর প্রতিনিধির সামনে ছাড়া লি'আন শুদ্ধ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict for Onlookers",
          "bn": "দর্শকের হাতে কোনো রায় নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse sets a procedure between a wife and a husband, under oath, before a judge. It does not presume which spouse is lying: 'Allah knows that one of you is a liar.' Ibn Kathir's remark about the usual case explains a word; it licenses no one to treat an accused woman as guilty. The verse licenses nothing against any living person or community: no private accusation, no shaming of a woman or her child, no harm, and no reopening of what the court has closed.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি স্বামী ও স্ত্রীর মধ্যে, কসমের মাধ্যমে, বিচারকের সামনে একটি প্রক্রিয়া ঠিক করে দেয়। কে মিথ্যা বলছে, তা আগে থেকে ধরে নেয় না: 'আল্লাহ জানেন, তোমাদের দুজনের একজন মিথ্যাবাদী।' সাধারণত কী ঘটে, ইবন কাসীরের সে কথা একটি শব্দের ব্যাখ্যা মাত্র। কোনো অভিযুক্ত নারীকে দোষী ধরে নেওয়ার অনুমতি তা কাউকে দেয় না। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না: না গোপনে অভিযোগ, না কোনো নারী বা তার সন্তানকে লজ্জা দেওয়া, না কোনো ক্ষতি, না আদালতের বন্ধ করা বিষয় আবার খুঁচিয়ে তোলা।"
          },
          {
            "en": "For the rest of us, the verse ends on a sentence spoken by someone who alone knew, before the One who knows. Every onlooker that day knew nothing, and so do we. The wrath it names belongs, on Ibn Kathir's definition, to whoever knows the truth and turns from it. That is a test each of us can run only on ourselves. And the very next verse (24:10) speaks of Allah's favour and mercy, and of Him as the One who accepts repentance.",
            "bn": "আমাদের বাকিদের জন্য আয়াতটি শেষ হয় এমন এক বাক্যে, যা বলেছে এমন একজন, যে একাই জানত, আর বলেছে সেই সত্তার সামনে, যিনি জানেন। সেদিন যারা দেখছিল, তারা কিছুই জানত না। আমরাও জানি না। ইবন কাসীরের সংজ্ঞায় এখানে যে গযবের কথা, তা তার জন্য, যে সত্য জেনেও মুখ ফিরিয়ে নেয়। এ পরীক্ষা প্রত্যেকে কেবল নিজের উপরই চালাতে পারে। আর ঠিক পরের আয়াত (২৪:১০) কথা বলে আল্লাহর অনুগ্রহ ও রহমতের, আর তাঁর তওবা কবুলকারী হওয়ার।"
          }
        ]
      }
    ]
  },
  "24:10": {
    "sections": [
      {
        "h": {
          "en": "Stopped Before the Answer",
          "bn": "জবাবের আগেই থেমে যাওয়া"
        },
        "p": [
          {
            "en": "Nine Arabic words, and the sentence never finishes: wa-lawla fadlu Allahi 'alaykum wa-rahmatuhu wa-anna Allaha tawwabun hakim. Were it not for Allah's favour upon you and His mercy, and that Allah is Accepting of repentance, All-Wise. Then what? The verse does not say. It comes straight after the oaths between a husband and wife in 24:6 to 24:9, and those verses have their own reflections. The subject here is only this unfinished sentence.",
            "bn": "আরবিতে মাত্র নয়টি শব্দ, আর বাক্যটি শেষই হয় না: ওয়া লাওলা ফাদলুল্লাহি আলাইকুম ওয়া রাহমাতুহু ওয়া আন্নাল্লাহা তাওয়াবুন হাকীম। যদি না থাকত তোমাদের উপর আল্লাহর অনুগ্রহ ও তাঁর রহমত, আর আল্লাহ যদি তওবা কবুলকারী, প্রজ্ঞাময় না হতেন। তাহলে কী হতো? আয়াত তা বলে না। এর জায়গা ২৪:৬ থেকে ২৪:৯ আয়াতে স্বামী ও স্ত্রীর শপথের ঠিক পরেই, আর সেসব আয়াতের আলাদা আলোচনা আছে। এখানে কথা শুধু এই অসমাপ্ত বাক্যটি নিয়ে।"
          },
          {
            "en": "Al-Qurtubi explains the grammar. Fadl, favour, is the subject, as Sibawayh has it, and its predicate is something the Arabs leave unvoiced. The answer of lawla is dropped as well, he says, because its like is mentioned afterwards. His note on 24:14 shows which words he means, and the reflection on that verse takes them up. So for him the missing half does arrive, but a few verses later.",
            "bn": "কুরতুবী ব্যাকরণটা বুঝিয়ে দেন। সিবওয়াইহর মতে ফাদল, অর্থাৎ অনুগ্রহ, এখানে উদ্দেশ্য, আর এর বিধেয় আরবরা মুখে আনে না। লাওলার জবাবও বাদ পড়েছে। কারণ, কুরতুবী বলেন, এর মতো কথা পরে উল্লেখ করা হয়েছে। কোন কথা তিনি বোঝাচ্ছেন, তা দেখা যায় ২৪:১৪ আয়াতে তাঁর টীকায়, আর সেই আয়াতের আলোচনায় তা এসেছে। তাঁর হিসাবে তাই বাকি অর্ধেক আসে, তবে কয়েক আয়াত পরে।"
          },
          {
            "en": "At-Tabari gives another reason for the silence: the answer was left out because the hearer already knows what is meant. As-Sa'di says the run of the passage points to it. Yet when the commentators write out what the hearer is supposed to know, they do not all write the same thing. The next three sections set their answers side by side, each with the names that hold it.",
            "bn": "নীরবতার আরেকটি কারণ দেন তাবারী: জবাবটা বাদ দেওয়া হয়েছে, কারণ কী বোঝানো হচ্ছে তা শ্রোতা জানেই। সা'দী বলেন, কথার ধারাই সেদিকে ইশারা করে। অথচ শ্রোতার যা জানা থাকার কথা, তাফসীরকারেরা যখন তা লিখে দেন, তখন সবাই একই কথা লেখেন না। পরের তিনটি অংশে তাঁদের জবাবগুলো পাশাপাশি রাখা হলো, কোনটি কার, নামসহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Hurried, Not Exposed",
          "bn": "তাড়াহুড়া নয়, ফাঁসও নয়"
        },
        "p": [
          {
            "en": "At-Tabari speaks to everyone: O people. Were it not for Allah's favour and mercy, he writes, He would have hastened punishment upon you for your disobedience, and would have disgraced the sinners among you by their sins. But He covered your sins and left off disgracing you by them here and now, as a mercy and a favour. So thank Him for His blessings, he concludes, and stop going ahead into what He has forbidden you. Two things are held back in that sentence: the punishment, and the exposure.",
            "bn": "তাবারীর সম্বোধন সবার প্রতি: হে মানুষ। তিনি লেখেন, আল্লাহর অনুগ্রহ ও রহমত না থাকলে তোমাদের নাফরমানির জন্য তিনি তাড়াতাড়ি শাস্তি দিতেন, আর তোমাদের মধ্যে যারা গুনাহগার, গুনাহ ফাঁস করে তাদের অপদস্থ করতেন। কিন্তু তিনি তোমাদের গুনাহ ঢেকে রেখেছেন, এখনই তা দিয়ে তোমাদের অপদস্থ করেননি। এটি তাঁর রহমত ও অনুগ্রহ। তাই, শেষে তিনি বলেন, তাঁর নিয়ামতের শোকর করো, আর যা তিনি নিষেধ করেছেন সেদিকে এগোনো থামাও। এই বাক্যে দুটি জিনিস আটকে রাখা হয়েছে: শাস্তি, আর ফাঁস হয়ে যাওয়া।"
          },
          {
            "en": "Al-Baghawi supplies the same first answer: He would have hastened punishment upon you. Disgrace is not in his sentence. Then he says what happened instead: He covered you, and by these oaths turned the set penalty away from you. Both commentators use the word covering, and for both, punishment was not hurried. At-Tabari speaks of people's sins in general, while al-Baghawi stays close to the oaths just described.",
            "bn": "বাগাভীও প্রথম জবাবটাই দেন: তিনি তোমাদের তাড়াতাড়ি শাস্তি দিতেন। অপদস্থ হওয়ার কথা তাঁর বাক্যে নেই। তারপর বলেন, এর বদলে কী হয়েছে: তিনি তোমাদের ঢেকে রেখেছেন, আর এই শপথের মাধ্যমে নির্ধারিত শাস্তি তোমাদের থেকে সরিয়ে দিয়েছেন। ঢেকে রাখার কথাটা দুজনেই বলেন, আর দুজনের মতেই শাস্তি তাড়াতাড়ি আসেনি। তাবারী বলেন মানুষের গুনাহ নিয়ে, সাধারণভাবে। বাগাভী থাকেন এইমাত্র বলা শপথের কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Had the Fifth Oath Landed",
          "bn": "পঞ্চম শপথ যদি ফলে যেত"
        },
        "p": [
          {
            "en": "As-Sa'di takes the answer from the lines just before. Each spouse's fifth sentence calls something down on the speaker, if the speaker is lying: the curse of Allah in 24:7, the wrath of Allah in 24:9. So the missing words, he says, are that He would have brought down on the liar of the two what that one had invoked. Al-Muyassar completes the sentence in almost the same words. Both say the liar of the two. Neither says which of the two it is.",
            "bn": "সা'দী জবাবটা নেন ঠিক আগের আয়াতগুলো থেকে। স্বামী হোক বা স্ত্রী, প্রত্যেকের পঞ্চম বাক্যে বক্তা মিথ্যাবাদী হলে নিজের উপরই কিছু ডেকে আনে: ২৪:৭ আয়াতে আল্লাহর লা'নত, ২৪:৯ আয়াতে আল্লাহর গযব। তাই তাঁর মতে বাদ পড়া কথাটি হলো, দুজনের মধ্যে যে মিথ্যাবাদী, সে নিজের উপর যা ডেকেছে, আল্লাহ তা-ই তার উপর নামিয়ে দিতেন। মুয়াসসারও প্রায় একই শব্দে বাক্যটি পূর্ণ করে। দুই তাফসীরই বলে, দুজনের মধ্যে যে মিথ্যাবাদী। সে কোনজন, তা কেউই বলে না।"
          },
          {
            "en": "The delay is not indifference. As-Sa'di goes on to list what else belongs to Allah's mercy and favour here. He made plain to you how grave and ugly zina is, and how ugly the charge of it is. And He laid down repentance from these major sins and from others. So the seriousness stays, and the way back stays with it. For someone who swore falsely, we may add, the time that was left is time to turn back.",
            "bn": "এই দেরি মানে উদাসীনতা নয়। আল্লাহর রহমত ও অনুগ্রহের মধ্যে আর কী কী আছে, সা'দী তা গুনে দেন। যিনা কত গুরুতর ও জঘন্য, আর যিনার অপবাদ দেওয়াও কত জঘন্য, আল্লাহ তা তোমাদের স্পষ্ট করে দিয়েছেন। আবার এসব কবীরা গুনাহ ও অন্য গুনাহ থেকে তওবার বিধানও দিয়েছেন। তাই গুনাহের ভার কমে না, ফেরার পথও বন্ধ হয় না। আমরা এটুকু যোগ করতে পারি: যে মিথ্যা শপথ করেছে, তার হাতে যে সময় রয়ে গেল, তা ফিরে আসার সময়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hardship Lifted by Law",
          "bn": "বিধান দিয়ে কষ্ট দূর"
        },
        "p": [
          {
            "en": "Ibn Kathir's answer is neither punishment nor exposure. Were it not for this favour, he says, you would have been in straits, and many of your affairs would have been hard on you. The abridged English edition leads into the verse the same way: Allah mentions His grace and kindness in having prescribed for people a way out of their difficulties. On this reading the favour is the ruling itself, the lawful way laid down in 24:6 to 24:9.",
            "bn": "ইবন কাসীরের জবাব শাস্তিও নয়, ফাঁস হওয়াও নয়। তিনি বলেন, এই অনুগ্রহ না থাকলে তোমরা সংকটে পড়তে, তোমাদের অনেক বিষয় তোমাদের জন্য কঠিন হয়ে যেত। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও আয়াতটির ভূমিকা দেয় এভাবে: আল্লাহ নিজের অনুগ্রহ ও দয়ার কথা বলছেন, কারণ মানুষের কষ্ট থেকে বেরোনোর একটি পথ তিনি বিধান করে দিয়েছেন। এই পাঠে অনুগ্রহ হলো বিধানটি নিজেই, ২৪:৬ থেকে ২৪:৯ আয়াতে বেঁধে দেওয়া বৈধ পথ।"
          },
          {
            "en": "Others say this alongside their own answers. As-Sa'di counts it part of Allah's mercy and favour that this ruling, particular to husband and wife, was established, because the need for it was so pressing. Al-Muyassar puts it inside the opening words: Allah's favour and mercy upon you, O believers, through this legislation for husbands and wives. A rule is not often thought of as a kindness. These commentators look at one and call it by the verse's own words.",
            "bn": "অন্যরাও নিজেদের জবাবের পাশে এ কথা বলেন। সা'দীর কাছে আল্লাহর রহমত ও অনুগ্রহের একটি অংশ হলো, স্বামী ও স্ত্রীর জন্য বিশেষ এই বিধান দেওয়া হয়েছে, কারণ এর প্রয়োজন ছিল খুব বেশি। মুয়াসসার কথাটা শুরুর শব্দগুলোর ভেতরেই বসিয়ে দেয়: হে মুমিনগণ, স্বামী ও স্ত্রীদের জন্য এই বিধান দিয়ে তোমাদের উপর আল্লাহর অনুগ্রহ ও রহমত। বিধানকে আমরা সাধারণত দয়া বলে ভাবি না। এই তাফসীরগুলো একটি বিধানের দিকে তাকিয়ে তাকে আয়াতের নিজের শব্দেই ডাকে।"
          },
          {
            "en": "So the answers stand like this. For at-Tabari and al-Baghawi, punishment would have been hastened, and at-Tabari adds disgrace. For as-Sa'di and al-Muyassar, the one of the two who lied would have met the very thing invoked. For Ibn Kathir, many matters would have become hard. This reflection does not choose between them. A sentence left open has room for more than one harm that never came.",
            "bn": "তাহলে জবাবগুলো দাঁড়ায় এমন। তাবারী ও বাগাভীর মতে শাস্তি তাড়াতাড়ি আসত, তাবারী তার সঙ্গে অপদস্থ হওয়ার কথাও যোগ করেন। সা'দী ও মুয়াসসারের মতে, দুজনের মধ্যে যে মিথ্যা বলেছে, সে যা ডেকেছিল তার উপর তা-ই নেমে আসত। ইবন কাসীরের মতে বহু বিষয় কঠিন হয়ে যেত। এই লেখা এগুলোর মধ্যে কোনো একটি বেছে নেয় না। খোলা রাখা বাক্যে এমন একাধিক ক্ষতির জায়গা থাকে, যা শেষ পর্যন্ত আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Opening, Four Places",
          "bn": "এক সূচনা, চার জায়গায়"
        },
        "p": [
          {
            "en": "The same opening comes four times in this surah: here, in 24:14, in 24:20 and in 24:21. In 24:14 the sentence is finished, and that verse has its own reflection. In 24:20 it breaks off once more, but where this verse closes on Accepting of repentance and Wise, that one closes on Kind and Merciful. There at-Tabari supplies ruin and hastened punishment. As-Sa'di says Allah would not have explained these rulings and counsels, nor given time to whoever went against His command.",
            "bn": "এই একই সূচনা এ সূরায় চারটি জায়গায় আসে: এখানে, ২৪:১৪ আয়াতে, ২৪:২০ আয়াতে আর ২৪:২১ আয়াতে। ২৪:১৪ আয়াতে বাক্যটি পূর্ণ হয়, সে আয়াতের আলাদা আলোচনা আছে। ২৪:২০ আয়াতে বাক্যটি আবার মাঝপথে থামে। তবে আলোচ্য আয়াত শেষ হয় তওবা কবুলকারী ও প্রজ্ঞাময় দিয়ে, আর সেটি শেষ হয় স্নেহশীল ও দয়ালু দিয়ে। সেখানে তাবারীর জবাব ধ্বংস আর তাড়াতাড়ি আসা শাস্তি। সা'দী বলেন, আল্লাহ এসব বিধান ও উপদেশ স্পষ্ট করে দিতেন না, আর যে তাঁর হুকুমের বিরুদ্ধে গেছে তাকে সময়ও দিতেন না।"
          },
          {
            "en": "In 24:21 the answer is spoken, and it is not a punishment: 'not one of you would have been pure, ever, but Allah purifies whom He wills'. At-Tabari explains that none of you would have been cleansed of the stain of his sins and his shirk. In that clause he addresses all people, as he does here. So nobody who watches a hard case from outside stands outside the 'you' of this sentence.",
            "bn": "২৪:২১ আয়াতে জবাবটা উচ্চারিত, আর তা কোনো শাস্তি নয়: তোমাদের একজনও কখনো পবিত্র হতে পারত না, তবে আল্লাহ যাকে চান পবিত্র করেন। তাবারীর ব্যাখ্যা, তোমাদের কেউই নিজের গুনাহ ও শিরকের ময়লা থেকে পরিষ্কার হতে পারত না। ওই কথাটিতে তাঁর সম্বোধন সব মানুষের প্রতি, যেমন এখানেও। তাই কঠিন কোনো ঘটনা যে বাইরে থেকে দেখছে, সে-ও এই বাক্যের 'তোমাদের' বাইরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Keeps Returning",
          "bn": "যিনি বারবার ফেরেন"
        },
        "p": [
          {
            "en": "At-Tabari explains tawwab here as 'awwad: Allah keeps returning to His creatures with His kindness and His bounty. Al-Baghawi ties it to the person who moves: He comes back with mercy to whoever turns back from sins. Al-Muyassar says it briefly: He is tawwab to those of His servants who repent. In at-Tabari's gloss the returning is Allah's own habit of generosity. In the other two it meets a person who is already on the way.",
            "bn": "তাবারী এখানে তাওয়াব শব্দের অর্থ করেন আওয়াদ: আল্লাহ নিজের দয়া ও দান নিয়ে বারবার তাঁর সৃষ্টির দিকে ফেরেন। বাগাভী একে জুড়ে দেন সেই মানুষের সঙ্গে, যে নিজে পা বাড়ায়: যে গুনাহ থেকে ফিরে আসে, আল্লাহ রহমত নিয়ে তার দিকে ফেরেন। মুয়াসসার বলে সংক্ষেপে: তাঁর বান্দাদের মধ্যে যে তওবা করে, তিনি তার তওবা কবুলকারী। তাবারীর ব্যাখ্যায় এই ফেরা আল্লাহর নিজেরই দানশীলতা। বাকি দুই ব্যাখ্যায় তা এমন মানুষের দেখা পায়, যে এর মধ্যেই পথে নেমেছে।"
          },
          {
            "en": "The reflection on 24:7 gives Ibn Kathir's remark that this acceptance reaches even a person who comes back after weighty oaths. Placed here, the name leaves the door open for whoever spoke falsely. Yet 24:5 had already joined repentance to putting things right, and the reflection there says what that asks of a person. A way back to Allah does not, by itself, repair someone else's name.",
            "bn": "ভারী শপথের পরে কেউ ফিরে এলেও আল্লাহ তার তওবা কবুল করেন, ইবন কাসীরের এই কথাটি ২৪:৭ আয়াতের আলোচনায় আছে। এই জায়গায় এসে নামটি তার জন্য দরজা খোলা রাখে, যে মিথ্যা বলেছে। তবে ২৪:৫ আয়াত আগেই তওবার সঙ্গে সংশোধনকে জুড়ে দিয়েছে, আর তা মানুষের কাছে কী চায়, সে কথা ওই আয়াতের আলোচনায় আছে। আল্লাহর দিকে ফেরার পথ খোলা থাকলেই অন্যের নষ্ট হওয়া সুনাম আপনা থেকে মেরামত হয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Merciful Usually Stands",
          "bn": "যেখানে সাধারণত থাকে রহীম"
        },
        "p": [
          {
            "en": "The pairing at the end is rare. As a name of Allah, tawwab comes in eleven verses of the Qur'an. In nine of them rahim, Merciful, follows it, as in 2:37, 9:104 and 49:12. In 110:3 it stands alone. Only here is it followed by hakim, Wise. None of the commentaries read for this verse stops over that, so this is a reader's observation and not a reported opinion: mercy has already been named in the verse, and the close adds wisdom.",
            "bn": "শেষের এই জোড়াটি বিরল। আল্লাহর নাম হিসেবে তাওয়াব শব্দটি কুরআনের ১১টি আয়াতে আসে। তার নয়টিতে এর পরে আছে রহীম, দয়ালু, যেমন ২:৩৭, ৯:১০৪ ও ৪৯:১২ আয়াতে। ১১০:৩ আয়াতে শব্দটি একা। শুধু এখানেই এর পরে এসেছে হাকীম, প্রজ্ঞাময়। এই আয়াতের জন্য পড়া কোনো তাফসীর এ নিয়ে থামেনি। তাই এটি পাঠকের একটি লক্ষ্য করা কথা, কারও বর্ণিত মত নয়: রহমতের কথা আয়াতে আগেই বলা হয়ে গেছে, শেষটা তার সঙ্গে প্রজ্ঞা যোগ করে।"
          },
          {
            "en": "What the commentaries do explain is where the wisdom shows. At-Tabari: in how He manages and governs His creatures. Al-Baghawi: in the set penalties He has laid down. Ibn Kathir: in what He legislates, commands and forbids. Al-Muyassar: in His law and His ordering of things. As we read it, law alone might leave a person who regrets with nowhere to go, and forgiveness alone might leave a wronged person unprotected. The verse sets both names together.",
            "bn": "তাফসীরগুলো যা বুঝিয়ে দেয় তা হলো, এই প্রজ্ঞা কোথায় দেখা যায়। তাবারী: তিনি যেভাবে সৃষ্টিকে পরিচালনা ও শাসন করেন, তাতে। বাগাভী: যে নির্ধারিত শাস্তি তিনি বেঁধে দিয়েছেন, তাতে। ইবন কাসীর: তিনি যা বিধান দেন, যা হুকুম করেন, যা নিষেধ করেন, তাতে। মুয়াসসার: তাঁর শরীয়ত ও ব্যবস্থাপনায়। আমাদের পাঠে, শুধু আইন থাকলে অনুতপ্ত মানুষটির যাওয়ার জায়গা থাকত না, আর শুধু ক্ষমা থাকলে মজলুম মানুষটি আশ্রয় পেত না। আয়াতটি দুটি নামকেই পাশাপাশি রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Cover He Left On",
          "bn": "যে পর্দা তিনি সরাননি"
        },
        "p": [
          {
            "en": "No commentary read here attaches a hadith to this verse's own wording. The reports Ibn Kathir gathers under it concern the oaths, and the reflections on 24:6, 24:7 and 24:9 deal with those. But at-Tabari's word for the favour, covering, appears in general narrations too, not attached to this verse. In Sahih al-Bukhari (2441), from Ibn 'Umar (RA), Allah brings a believer near and, once he has confessed, forgives the sins He had screened for him in the world. The wording is in the reflection on 69:19.",
            "bn": "এখানে পড়া কোনো তাফসীর এই আয়াতের নিজের শব্দের সঙ্গে কোনো হাদীস জুড়ে দেয় না। ইবন কাসীর এর নিচে যেসব বর্ণনা জড়ো করেছেন, সেগুলো শপথের ঘটনা নিয়ে, আর ২৪:৬, ২৪:৭ ও ২৪:৯ আয়াতের আলোচনায় তা এসেছে। তবে তাবারী অনুগ্রহ বোঝাতে যে শব্দটি বেছেছেন, ঢেকে রাখা, তা সাধারণ কিছু হাদীসেও আছে, যা এই আয়াতের সঙ্গে যুক্ত নয়। সহীহ বুখারীতে (২৪৪১) ইবন উমর (রাঃ) থেকে বর্ণিত, আল্লাহ মুমিনকে কাছে টেনে নেন, আর সে স্বীকার করার পর দুনিয়ায় তার যেসব গুনাহ ঢেকে রেখেছিলেন, সেগুলো মাফ করে দেন। পুরো কথাটি আছে ৬৯:১৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "Another general narration shows how a cover is lost. In Sahih al-Bukhari (6069), from Abu Hurayra (RA) and quoted at 31:12, the warning is for someone who sins at night, is screened by Allah, and tells of it in the morning. What covering asks of us towards others is in the reflection on 24:19. Covering has a limit, though. It is no reason to stay silent while someone is being harmed, or to ask the person harmed to keep quiet.",
            "bn": "পর্দা কীভাবে হারিয়ে যায়, আরেকটি সাধারণ হাদীস তা দেখায়। সহীহ বুখারীতে (৬০৬৯) আবু হুরায়রা (রাঃ) থেকে বর্ণিত হাদীসটি ৩১:১২ আয়াতের আলোচনায় উদ্ধৃত। সতর্কবাণী সেখানে সেই মানুষের জন্য, যে রাতে গুনাহ করে, আল্লাহ তা ঢেকে রাখেন, আর সকালে উঠে সে নিজেই তা বলে দেয়। অন্যের দোষ ঢাকার কথা আছে ২৪:১৯ আয়াতের আলোচনায়। তবে ঢেকে রাখার একটা সীমা আছে। কারও ক্ষতি হচ্ছে দেখেও চুপ থাকার, কিংবা যার ক্ষতি হয়েছে তাকে চুপ থাকতে বলার অজুহাত এটি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Charge Broke the Home",
          "bn": "অভিযোগে যখন ঘর ভাঙে"
        },
        "p": [
          {
            "en": "Some readers come to this verse from inside such a story: a marriage that ended in a charge, a name never quite given back. The verse tells no one which spouse lied, and it does not make the end of a marriage a proof of guilt. If you were accused of what you did not do, Allah knows it, and your standing with Him never hung on what people decided. If you said what was false, or more than you knew, the name at the end of the verse calls you back too, and so does the repair that 24:5 asks for.",
            "bn": "কেউ কেউ এই আয়াতের কাছে আসেন এমনই এক কাহিনির ভেতর থেকে: অভিযোগে শেষ হওয়া একটি সংসার, পুরোপুরি ফিরে না পাওয়া একটি সুনাম। আয়াতটি কাউকে বলে দেয় না স্বামী আর স্ত্রীর মধ্যে কে মিথ্যা বলেছে। সংসার ভাঙাকে সে দোষের প্রমাণও বানায় না। আপনি যা করেননি তার অভিযোগ যদি আপনার উপর এসে থাকে, আল্লাহ তা জানেন। মানুষ কী রায় দিল, তার উপর তাঁর কাছে আপনার মর্যাদা কখনো ঝুলে ছিল না। আর যদি আপনি মিথ্যা কিছু বলে থাকেন, কিংবা জানার চেয়ে বেশি বলে ফেলেন, তবে আয়াতের শেষের নামটি আপনাকেও ফিরে ডাকে, আর ডাকে সেই সংশোধন, যা ২৪:৫ আয়াত চায়।"
          },
          {
            "en": "One thing needs saying plainly. The verse speaks of Allah's favour over people in a hard case. It licenses nothing against any living person or community: no guess about which spouse was lying, no suspicion of a divorced woman or man, no shaming of a child, no reopening of what has been closed. We do not know what was held back from others. We are told what held it back: His favour, His mercy, His acceptance of repentance, His wisdom.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি কথা বলে কঠিন এক অবস্থায় মানুষের উপর আল্লাহর অনুগ্রহ নিয়ে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না: কে মিথ্যা বলছিল তা আন্দাজ করার নয়, তালাক হওয়া কোনো নারী বা পুরুষকে সন্দেহ করার নয়, কোনো সন্তানকে লজ্জা দেওয়ার নয়, বন্ধ হয়ে যাওয়া বিষয় আবার খুঁচিয়ে তোলারও নয়। অন্যদের থেকে কী আটকে রাখা হয়েছে, আমরা জানি না। কিসে তা আটকে রেখেছে, সেটুকু আমাদের বলা হয়েছে: তাঁর অনুগ্রহ, তাঁর রহমত, তাঁর তওবা কবুল করা, তাঁর প্রজ্ঞা।"
          }
        ]
      }
    ]
  },
  "24:11": {
    "sections": [
      {
        "h": {
          "en": "Named a Lie From the First",
          "bn": "শুরুতেই যার নাম মিথ্যা"
        },
        "p": [
          {
            "en": "Inna alladhina ja'u bi-l-ifki: those who came with the slander. Before the verse says how many they were or what awaits them, it has already judged what they carried. It is al-ifk, the lie. The verse does not repeat what was said, and it names neither the person it was said about nor the person who began it. The reader is given the verdict first and never the story. In a passage about a tale passed from tongue to tongue (24:15), that order is worth noticing.",
            "bn": "ইন্নাল্লাযীনা জাঊ বিল ইফক: যারা এই অপবাদ নিয়ে এসেছিল। তারা কতজন, তাদের সামনে কী আছে, সেসব বলার আগেই আয়াত রায় দিয়ে দেয় তারা যা বয়ে এনেছিল তার উপর। সেটা ইফক, মিথ্যা। কী বলা হয়েছিল, আয়াত তা আর উচ্চারণ করে না। কার নামে বলা হয়েছিল, কে শুরু করেছিল, তাদের নামও নেয় না। পাঠক তাই রায়টা হাতে পান সবার আগে, গল্পটা পান না কখনোই। যে কথা মুখে মুখে ছড়িয়েছিল (২৪:১৫), তার আলোচনায় এই ক্রমটা খেয়াল করার মতো।"
          },
          {
            "en": "As-Sa'di explains why it stands here. The surah had just spoken of the gravity of accusing people's chastity in general, and that became like a preface to this affair, which touched the noblest of women, the Mother of the Believers, 'A'isha (RA). Ibn Kathir says these ten verses all came down about her, and that Allah sent down her innocence to protect the honour of His Messenger ﷺ. The Qur'an itself has cleared her, and nothing here reopens what Allah has closed.",
            "bn": "আয়াতটা ঠিক এখানে কেন, সা'দী তা বলেন। সূরা এর আগে সাধারণভাবে চরিত্রে অপবাদ দেওয়ার ভয়াবহতা বলেছে, আর সেটাই যেন হয়ে গেছে এই ঘটনার ভূমিকা। ঘটনাটা সবচেয়ে মর্যাদাবান নারী, উম্মুল মুমিনীন আয়েশা (রাঃ)-কে ঘিরে। ইবন কাসীর বলেন, এই দশটি আয়াতের সবই তাঁর ব্যাপারে নাজিল হয়েছে। রাসূল ﷺ-এর সম্মান রক্ষায় আল্লাহ তাঁর নির্দোষিতা নাজিল করেছেন। তাঁকে নির্দোষ ঘোষণা করেছে স্বয়ং কুরআন। আল্লাহ যা মিটিয়ে দিয়েছেন, এ লেখা তা নতুন করে খোলে না।"
          },
          {
            "en": "What happened can be told briefly, from as-Sa'di's summary. On one of the Prophet's ﷺ campaigns 'A'isha (RA) was held back searching for a necklace that had broken, and the army moved off without missing her. Safwan ibn al-Mu'attal (RA), one of the best of the Companions, found her and made his camel kneel; she mounted without either speaking to the other, and he led her to the army. Some hypocrites on that journey then spread a lie. Al-Qurtubi relays two dates for the campaign: the sixth year from Ibn Ishaq, the fourth from Musa ibn 'Uqba.",
            "bn": "ঘটনাটা সা'দীর সংক্ষিপ্ত বর্ণনা থেকে অল্প কথায় বলা যায়। নবী ﷺ-এর এক অভিযানে আয়েশা (রাঃ) ছিঁড়ে যাওয়া হার খুঁজতে গিয়ে আটকে পড়েন। তিনি যে সঙ্গে নেই, কেউ তা টের পায়নি, বাহিনী এগিয়ে যায়। শ্রেষ্ঠ সাহাবীদের একজন সাফওয়ান ইবনুল মুআত্তাল (রাঃ) তাঁকে দেখতে পেয়ে নিজের উট বসিয়ে দেন, আর তিনি তাতে ওঠেন। দুজনের মধ্যে একটি কথাও হয়নি। সাফওয়ান উট টেনে তাঁকে বাহিনীর কাছে পৌঁছে দেন। এরপর সেই সফরের কিছু মুনাফিক একটা মিথ্যা ছড়ায়। অভিযানটা কোন সালের, কুরতুবী সে বিষয়ে দুটি মত আনেন: ইবন ইসহাক থেকে ষষ্ঠ হিজরি, মূসা ইবন উকবা থেকে চতুর্থ।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned From Its Proper Face",
          "bn": "সত্যের মুখ ঘুরিয়ে দেওয়া কথা"
        },
        "p": [
          {
            "en": "Ifk is a heavier word than an ordinary lie. Al-Baghawi calls it the worst of lying and explains the name: it is turned away from the truth, from the Arabic for turning a thing over from its proper face. Ma'arif al-Qur'an gives the same sense, to turn over or reverse, and describes a lie that makes truth false and falsehood true, and labels the God-fearing a sinner and the sinner God-fearing.",
            "bn": "ইফক সাধারণ মিথ্যার চেয়ে ভারী শব্দ। বাগাভী একে বলেন সবচেয়ে জঘন্য মিথ্যা। নামটা কেন এমন, তাও তিনি বুঝিয়ে দেন: কথাটাকে সত্য থেকে ঘুরিয়ে দেওয়া হয়েছে। আরবরা কোনো জিনিসকে তার আসল দিক থেকে উল্টে দেওয়া বোঝাতে এ শব্দ বলত। মাআরিফুল কুরআনও একই অর্থ দেয়, উল্টে দেওয়া বা পাল্টে দেওয়া। সেখানে এমন মিথ্যার কথা আছে, যা সত্যকে মিথ্যা আর মিথ্যাকে সত্য বানায়, আল্লাহভীরুকে গুনাহগার আর গুনাহগারকে আল্লাহভীরু বলে চালায়।"
          },
          {
            "en": "Al-Baghawi then applies the sense to this case. 'A'isha (RA) deserved praise, he says, for the chastity and honour that were hers, so whoever spoke ill of her turned the matter over from its face. The word is more than a label for something untrue. It describes what was done to her: a good name was taken and held upside down. In 37:86 the same word is used of false gods.",
            "bn": "এরপর বাগাভী অর্থটা এই ঘটনার সঙ্গে মিলিয়ে দেন। আয়েশা (রাঃ) তাঁর সতীত্ব ও মর্যাদার কারণে প্রশংসারই যোগ্য ছিলেন। তাই যে তাঁর সম্পর্কে মন্দ বলেছে, সে ব্যাপারটাকে তার আসল চেহারা থেকে উল্টে দিয়েছে। শব্দটা তাহলে শুধু অসত্যের একটা নাম নয়। তাঁর সঙ্গে কী করা হয়েছিল, সেটাই এটা বলে দেয়: একটা সুনাম হাতে নিয়ে উল্টো করে ধরা হয়েছিল। ৩৭:৮৬ আয়াতে একই শব্দ এসেছে মিথ্যা উপাস্যদের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Band Among Yourselves",
          "bn": "তোমাদেরই ভেতরের একটি দল"
        },
        "p": [
          {
            "en": "'Usbatun minkum: a group from among you. Not one person and not two, says Ibn Kathir, but a group. On its size al-Qurtubi relays several figures: from Ibn 'Abbas three men, and also three to ten; from Mujahid ten to fifteen; from Ibn 'Uyayna forty. Ma'arif al-Qur'an says ten to forty, though the word is used for fewer or more. The verse does not count them. At its root, al-Qurtubi adds, the word means a company whose members take one another's side. The brothers of Yusuf (AS) call themselves by it in 12:14.",
            "bn": "উসবাতুম মিনকুম: তোমাদেরই মধ্য থেকে একটা দল। ইবন কাসীর বলেন, একজন নয়, দুজনও নয়, একটা দল। দলটা কত বড়, সে বিষয়ে কুরতুবী কয়েকটি সংখ্যা আনেন। ইবন আব্বাস থেকে তিনজন, আবার তাঁর থেকেই ৩ থেকে ১০ জন। মুজাহিদের মতে ১০ থেকে ১৫ জন, ইবন উয়ায়নার মতে ৪০ জন। মাআরিফুল কুরআন বলে ১০ থেকে ৪০, তবে কম বা বেশির জন্যও শব্দটা চলে। আয়াত নিজে তাদের গোনে না। কুরতুবী আরও বলেন, মূলে শব্দটা বোঝায় এমন এক জামাআত, যারা একে অন্যের পক্ষ নেয়। ১২:১৪ আয়াতে ইউসুফ (আঃ)-এর ভাইয়েরা নিজেদের এই শব্দেই ডাকে।"
          },
          {
            "en": "How did it spread? Ibn Kathir says its leader kept gathering the talk and drawing it out until it entered the minds of some Muslims, who spoke of it, and this lasted nearly a month. As-Sa'di says the group held the sincere believer and the hypocrite alike, and that some believers were deceived. Ma'arif al-Qur'an explains how hypocrites can be from among you: they claimed to be Muslims. The Muslims who had joined in, it adds, felt remorse, and Allah accepted their repentance. This reflection leaves them unnamed, as the verse does.",
            "bn": "কথাটা ছড়াল কীভাবে? ইবন কাসীর বলেন, মূল হোতা কথাটা জড়ো করত আর খুঁচিয়ে খুঁচিয়ে বাড়াত। শেষে তা কিছু মুসলমানের মনে ঢুকে যায়, আর তারাও তা বলে। এভাবে চলে প্রায় এক মাস। সা'দী বলেন, দলটার মধ্যে খাঁটি মুমিনও ছিল, মুনাফিকও ছিল, আর কিছু মুমিন ধোঁকায় পড়েছিল। মুনাফিক কীভাবে 'তোমাদের মধ্য থেকে' হয়, মাআরিফুল কুরআন তা বুঝিয়ে দেয়: তারা নিজেদের মুসলমান বলে দাবি করত। সেখানে আরও আছে, যে মুসলমানরা এতে জড়িয়েছিল তারা অনুতপ্ত হয়েছিল, আর আল্লাহ তাদের তওবা কবুল করেছিলেন। আয়াত তাদের নাম নেয়নি, এ লেখাও নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "To Whom the Comfort Speaks",
          "bn": "সান্ত্বনার কথাটা কাদের উদ্দেশে"
        },
        "p": [
          {
            "en": "La tahsabuhu sharran lakum: do not count it an evil for you. Who is you? The commentators differ. Ibn Kathir: O family of Abu Bakr (RA). Al-Baghawi: 'A'isha (RA) and Safwan (RA), with a second view that adds her parents and the Prophet ﷺ. Al-Qurtubi: 'A'isha (RA), her family and Safwan (RA). Ma'arif al-Qur'an: the Prophet ﷺ, 'A'isha (RA), Safwan (RA) and all the Muslims hurt by the rumour. All four agree on this much: the words are for the people the lie wounded.",
            "bn": "লা তাহসাবূহু শাররাল লাকুম: এটাকে তোমাদের জন্য মন্দ ভেবো না। এই 'তোমরা' কারা? তাফসীরকারদের উত্তর এক নয়। ইবন কাসীর বলেন, হে আবু বকর (রাঃ)-এর পরিবার। বাগাভী বলেন, আয়েশা (রাঃ) ও সাফওয়ান (রাঃ)। তিনি আরেকটি মতও আনেন, তাতে আয়েশা (রাঃ)-এর বাবা-মা আর নবী ﷺ-ও আছেন। কুরতুবী বলেন, আয়েশা (রাঃ), তাঁর পরিবার ও সাফওয়ান (রাঃ)। মাআরিফুল কুরআন বলে, নবী ﷺ, আয়েশা (রাঃ), সাফওয়ান (রাঃ) আর এ গুজবে কষ্ট পাওয়া সব মুসলমান। তবু এটুকুতে চারটি মতই মেলে: কথাটা তাদের জন্য, মিথ্যাটা যাদের আঘাত করেছিল।"
          },
          {
            "en": "As-Sa'di hears a wider you. Allah made the address general to all the believers, he says, and told them that when they disparage one another it is as if they disparaged themselves. In their affection and mercy they are like one body. As a person hates to have his own honour attacked, let him hate it when anyone attacks his believing brother, who stands in the place of himself.",
            "bn": "সা'দী এই 'তোমরা'-কে আরও বড় করে শোনেন। তিনি বলেন, আল্লাহ এখানে সব মুমিনকে সম্বোধন করেছেন। আর জানিয়েছেন, মুমিনরা একে অন্যের দোষ রটালে তা যেন নিজেদেরই দোষ রটানো। ভালোবাসা আর দয়ায় তারা যেন একটাই শরীর। নিজের সম্মানে কেউ আঘাত করুক, মানুষ তা চায় না। মুমিন ভাইয়ের সম্মানে কেউ আঘাত করলেও তার তেমনই খারাপ লাগা উচিত, কারণ সে ভাই তার নিজেরই মতো।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, supplies the other half: the evil of the lie was an evil for those who spoke it. At-Tabari's own paraphrase runs: do not suppose that what they brought is an evil for you with Allah and with people; it is good for you with Him and with the believers. So the harm does not disappear. It moves, from the person who was spoken about to the people who spoke.",
            "bn": "বাকি অর্ধেকটা আসে ইবন যায়দের কথায়, তাবারী যা উদ্ধৃত করেছেন: এ মিথ্যার মন্দটা ছিল যারা তা বলেছে তাদেরই জন্য। তাবারীর নিজের ভাষ্য এমন: তারা যা এনেছে, আল্লাহর কাছে আর মানুষের কাছে তাকে নিজেদের জন্য মন্দ ভেবো না, বরং তাঁর কাছে আর মুমিনদের কাছে তা তোমাদের জন্য ভালো। ক্ষতিটা তাহলে মিলিয়ে যায় না। যার সম্পর্কে বলা হয়েছিল তার কাছ থেকে সরে গিয়ে তা পড়ে যারা বলেছিল তাদের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "More Benefit Than Harm",
          "bn": "ক্ষতির চেয়ে লাভ যেখানে বেশি"
        },
        "p": [
          {
            "en": "Bal huwa khayrun lakum: rather, it is good for you. How can a slander be good? Al-Qurtubi answers with a definition. Good is what brings more benefit than harm, and evil what brings more harm than benefit. Affliction that comes down on Allah's friends is good, he says, because its pain in this world is slight and its reward in the next abundant. So Allah was alerting 'A'isha (RA), her family and Safwan (RA) that the benefit outweighed.",
            "bn": "বাল হুওয়া খাইরুল লাকুম: বরং এটা তোমাদের জন্য ভালো। একটা অপবাদ ভালো হয় কী করে? কুরতুবী উত্তর দেন একটা সংজ্ঞা দিয়ে। ভালো সেটাই, যাতে ক্ষতির চেয়ে লাভ বেশি। মন্দ সেটাই, যাতে লাভের চেয়ে ক্ষতি বেশি। আল্লাহর প্রিয় বান্দাদের উপর যে বিপদ নামে, তাঁর মতে তা ভালো। কারণ দুনিয়ায় তার কষ্ট সামান্য, আর আখিরাতে তার সওয়াব প্রচুর। এভাবেই আল্লাহ আয়েশা (রাঃ), তাঁর পরিবার আর সাফওয়ান (রাঃ)-কে জানিয়ে দিচ্ছিলেন, লাভের পাল্লাই ভারী।"
          },
          {
            "en": "The others count the benefits. At-Tabari names three: Allah makes it an expiation for the person accused, brings that innocence to light, and opens a way out. Al-Baghawi says reward, and innocence made plain. Ibn Kathir says a true good name in this world and raised stations in the next, and an honour shown to that family through Allah's care for 'A'isha (RA). Al-Muyassar adds the sifting of the believers.",
            "bn": "বাকিরা লাভগুলো গুনে দেখান। তাবারী বলেন তিনটি কথা: যাকে অপবাদ দেওয়া হয়েছে আল্লাহ এটাকে তার জন্য কাফফারা বানান, তার নির্দোষিতা প্রকাশ করেন, আর তার বেরিয়ে আসার পথ করে দেন। বাগাভী বলেন সওয়াব আর প্রকাশ্য নির্দোষিতার কথা। ইবন কাসীর বলেন, দুনিয়ায় সত্য সুনাম আর আখিরাতে উঁচু মর্যাদা। আয়েশা (রাঃ)-এর প্রতি আল্লাহর এই যত্নে সে পরিবারের সম্মানও প্রকাশ পেয়েছে। মুয়াসসার যোগ করে মুমিনদের যাচাই-বাছাইয়ের কথা।"
          },
          {
            "en": "As-Sa'di looks beyond that one family. Because of this affair people were given verses they cannot do without, to be acted on until the Day of Resurrection. All of it is a great good, he says, and it came about only because of what the people of the slander said; when Allah wills a thing, He makes a cause for it. The good lies in what Allah brought out of the lie. The lie itself stays with its tellers, as the next clause says.",
            "bn": "সা'দী একটি পরিবার ছাড়িয়ে আরও দূরে তাকান। এই ঘটনার সূত্রে মানুষ এমন কিছু আয়াত পেয়েছে, যা ছাড়া তাদের চলে না, আর কিয়ামত পর্যন্ত যার উপর আমল চলবে। তিনি বলেন, এর সবটাই বিরাট কল্যাণ। অপবাদকারীরা কথাটা না বললে এসব হতো না। আল্লাহ কিছু চাইলে তার একটা কারণ তৈরি করে দেন। ভালোটা তাই মিথ্যার ভেতরে নয়, আল্লাহ তা থেকে যা বের করে এনেছেন তার ভেতরে। মিথ্যাটা থেকে যায় যারা বলেছে তাদের ঘাড়ে, পরের বাক্যেই তা বলা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Small in Her Own Eyes",
          "bn": "নিজের চোখে যিনি ছিলেন ছোট"
        },
        "p": [
          {
            "en": "This verse is the first of the ten that 'A'isha (RA) says came down to declare her innocence. Her long account is in both al-Bukhari (4750) and Muslim (2770). Lying on her bed, she knew that she was innocent and that Allah would show it. What she never imagined was that He would do so in revelation to be recited, \"as I considered myself too unworthy to be talked of by Allah with something that was to be recited\".",
            "bn": "আয়েশা (রাঃ) বলেছেন, তাঁর নির্দোষিতার ঘোষণায় দশটি আয়াত নাজিল হয়। এ আয়াতটি তার প্রথম। তাঁর দীর্ঘ বর্ণনাটি বুখারী (৪৭৫০) ও মুসলিম (২৭৭০) দুই কিতাবেই আছে। বিছানায় শুয়ে তিনি জানতেন যে তিনি নির্দোষ, আর আল্লাহ তা প্রকাশ করবেন। কিন্তু সেটা যে হবে তিলাওয়াত করার মতো ওহী দিয়ে, তা তিনি ভাবতেও পারেননি। তিনি বলেন, \"নিজের কাছে আমার ব্যাপারটা এর চেয়ে অনেক তুচ্ছ ছিল যে, আল্লাহ আমার সম্পর্কে এমন কোনো কথা বলবেন যা তিলাওয়াত করা হবে\" (আমাদের অনুবাদ)।"
          },
          {
            "en": "She had every right to expect to be cleared, and she did expect it; she only thought herself too slight for it to come this way. The smaller thing she had hoped for is told in the reflection on 24:12, and the Prophet's ﷺ words to her when the verses came at 24:14. Ma'arif al-Qur'an says the Qur'an's declaration raised her esteem further. The woman who thought herself too small to be spoken of is honoured wherever this surah is recited.",
            "bn": "নির্দোষ প্রমাণিত হওয়ার আশা করার পুরো হক তাঁর ছিল, আর সে আশা তিনি করেছিলেনও। শুধু ভেবেছিলেন, তা এভাবে আসার মতো বড় কেউ তিনি নন। তিনি যে আরও ছোট কিছুর আশা করেছিলেন, তা আছে ২৪:১২ আয়াতের আলোচনায়। আয়াত নাজিলের পর নবী ﷺ তাঁকে কী বলেছিলেন, তা আছে ২৪:১৪ আয়াতের আলোচনায়। মাআরিফুল কুরআন বলে, কুরআনের এই ঘোষণায় তাঁর মর্যাদা আরও উঁচু হয়েছে। যিনি নিজেকে উল্লেখের মতো বড় ভাবেননি, এ সূরা যেখানেই পড়া হয়, সেখানেই তিনি সম্মানিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Each One's Own Share",
          "bn": "যার যতটুকু, তার ততটুকু"
        },
        "p": [
          {
            "en": "Li-kulli imri'in minhum ma iktasaba mina al-ithm: for every person among them is what he earned of the sin. The verse that began with a group now takes the group apart. At-Tabari explains it as the recompense of the offence each person committed by bringing what he brought. Al-Baghawi adds the measure: according to how far he waded into it. As-Sa'di calls it a threat to those who came with the slander. Nobody's portion is lost in the crowd, and nobody is charged with the whole.",
            "bn": "লিকুল্লিমরিইম মিনহুম মাকতাসাবা মিনাল ইসম: তাদের প্রত্যেকের জন্য আছে যতটুকু গুনাহ সে কামিয়েছে। শুরুতে আয়াত বলেছিল একটা দলের কথা। এবার দলটাকে ভেঙে সে একেকজন মানুষের কাছে আসে। তাবারীর ব্যাখ্যায় এটা সেই অপরাধের বদলা, যা প্রত্যেকে করেছে ওই কথা নিয়ে এসে। বাগাভী মাপটা জুড়ে দেন: যে এতে যতটা ডুবেছে, ততটা। সা'দী একে বলেন অপবাদকারীদের প্রতি হুঁশিয়ারি। ভিড়ের মধ্যে কারও ভাগ হারিয়ে যায় না। আবার গোটা বোঝাটা একজনের ঘাড়েও চাপে না।"
          },
          {
            "en": "Ma'arif al-Qur'an says every person's sin is recorded in exact proportion to his part, and it grades the parts. The heaviest account is for whoever invented the rumour. For whoever endorsed it when it reached him, a little less. For whoever heard it and kept quiet, less again, but he too is in the count. That last step is the easiest to leave out, since a listener feels that he only happened to be in the room. Here silence is weighed as well, and 24:12 says what ought to have been spoken instead.",
            "bn": "মাআরিফুল কুরআন বলে, যার ভূমিকা যতটুকু, তার গুনাহ ঠিক ততটুকুই লেখা হয়। ভাগগুলোকে সেখানে ধাপে ধাপে সাজানো হয়েছে। সবচেয়ে ভারী হিসাব তার, যে গুজবটা বানিয়েছে। কানে আসার পর যে তাতে সায় দিয়েছে, তার একটু কম। যে শুনে চুপ থেকেছে, তার আরও কম, তবে হিসাবে সে-ও আছে। এই শেষ ধাপটাই ভুলে যাওয়া সবচেয়ে সহজ। যে শোনে তার মনে হয়, সে তো শুধু ঘরে উপস্থিত ছিল। এখানে চুপ থাকাও ওজন করা হচ্ছে। চুপ না থেকে কী বলা উচিত ছিল, ২৪:১২ তা বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Who Took the Bulk",
          "bn": "বোঝার বড় ভাগ যার কাঁধে"
        },
        "p": [
          {
            "en": "Wa-lladhi tawalla kibrahu minhum: and the one among them who took up its greater part. At-Tabari explains kibr here as the bulk of the sin and the lie, and al-Baghawi and as-Sa'di gloss it in the same way. Most reciters say kibrahu; Ya'qub reads kubrahu. Al-Baghawi cites al-Kisa'i that these are two dialect forms. At-Tabari prefers the first, the reading of the great body of reciters.",
            "bn": "ওয়াল্লাযী তাওয়াল্লা কিবরাহূ মিনহুম: আর তাদের মধ্যে যে এর বড় অংশটা তুলে নিয়েছে। তাবারী এখানে কিবর শব্দের অর্থ করেন গুনাহ আর মিথ্যার সিংহভাগ। বাগাভী ও সা'দীও একই অর্থ দেন। বেশির ভাগ কারী পড়েন কিবরাহূ, ইয়াকুব পড়েন কুবরাহূ। বাগাভী কিসাঈর কথা আনেন, এ দুটি আরবদের দুই উপভাষার রূপ। তাবারী প্রথমটিকে এগিয়ে রাখেন, কারণ কারীদের বিশাল অংশ তা-ই পড়েন।"
          },
          {
            "en": "What did taking it up mean? In at-Tabari, ad-Dahhak and Mujahid say it is the man who began it, while a report from 'A'isha (RA) describes a man who kept drawing the talk out and gathering it. Al-Bukhari (4749) records her naming him, in one line on this very verse: \"And as for him among them who had the greater share..' (24.11) was `Abdullah bin Ubai bin Salul.\" At-Tabari says scholars of the Prophet's ﷺ life do not dispute that he began it and gathered its people to tell them of it.",
            "bn": "তুলে নেওয়া মানে কী? তাবারীতে দাহহাক ও মুজাহিদ বলেন, সে হলো যে কথাটা শুরু করেছিল। সেখানেই আয়েশা (রাঃ)-এর এক বর্ণনায় এমন একজনের কথা আছে, যে কথাটা খুঁচিয়ে বের করত আর জড়ো করত। সে কে, এ আয়াত প্রসঙ্গেই বুখারীর (৪৭৪৯) এক লাইনের বর্ণনায় তিনি তা বলে দেন: \"'আর যে এর বড় অংশটা তুলে নিয়েছে' (২৪.১১), তিনি বললেন, সে আবদুল্লাহ ইবন উবাই ইবন সালূল\" (আমাদের অনুবাদ)। তাবারী বলেন, নবী ﷺ-এর সীরাতের আলেমদের মধ্যে এতে কোনো মতভেদ নেই যে, কথাটা সে-ই শুরু করেছিল, আর এর লোকদের জড়ো করে সে-ই তাদের শোনাত।"
          },
          {
            "en": "At-Tabari, al-Qurtubi and Ibn Kathir all take this man to be Ibn Ubayy, and Ibn Kathir adds that the hadith names him outright. Lahu 'adhabun 'azim: for him is a great punishment. At-Tabari places it on the Day of Resurrection, and al-Baghawi explains it as the Fire in the Hereafter. The verse says this of one man, whose own share was the largest, and says no more than that. It leaves the matter there, with Allah, and so does this page.",
            "bn": "তাবারী, কুরতুবী আর ইবন কাসীর, তিনজনের মতেই এই লোক ইবন উবাই। ইবন কাসীর আরও বলেন, হাদীসেই তার নাম স্পষ্ট করে বলা আছে। লাহূ আযাবুন আযীম: তার জন্য আছে মহা শাস্তি। তাবারী এ শাস্তিকে রাখেন কিয়ামতের দিনে, বাগাভী বলেন এটা আখিরাতের আগুন। আয়াত কথাটা বলে একজন মানুষের সম্পর্কে, যার নিজের ভাগটাই ছিল সবচেয়ে বড়। এর বেশি কিছু বলে না। ব্যাপারটা এখানেই আল্লাহর হাতে ছেড়ে দেয়, এ লেখাও তা-ই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What This Comfort Never Excuses",
          "bn": "এ সান্ত্বনা যার অজুহাত নয়"
        },
        "p": [
          {
            "en": "A caution follows from the verse's own order. It is good for you was said to the people who were wronged. It was not said to those who spoke; their share of the sin comes in the very next clause. So it gives nobody leave to tell a slandered person that the lie did them good, or to shrug at a rumour because something better may follow. It gives the hurt a reason to hope and the talkers no excuse.",
            "bn": "আয়াতের কথার ক্রম থেকেই একটা সতর্কতা বেরিয়ে আসে। 'এটা তোমাদের জন্য ভালো', কথাটা বলা হয়েছিল যাদের উপর অন্যায় হয়েছে তাদের। যারা কথা রটিয়েছিল, তাদের এ কথা বলা হয়নি। তাদের গুনাহের ভাগ আসে ঠিক পরের বাক্যে। তাই অপবাদের শিকার কাউকে 'এতে তো আপনার ভালোই হলো' বলার অনুমতি এ আয়াত দেয় না। পরে ভালো কিছু হতে পারে ভেবে গুজবকে হালকা করে দেখার অনুমতিও দেয় না। আহত মানুষকে এটা আশা দেয়, রটনাকারীকে কোনো অজুহাত দেয় না।"
          },
          {
            "en": "The verse describes one lie and the people who brought it. It licenses nothing against any living person or community, nothing against women, and no suspicion of anyone who says they were wronged. The believers who were deceived repented. And 'A'isha (RA) stands where the Qur'an placed her, cleared. What remains for the reader is small and daily: when a story about someone arrives, to remember that a share comes attached to it, and that its size is still mine to decide.",
            "bn": "আয়াতটি বলে একটি মিথ্যার কথা আর যারা তা এনেছিল তাদের কথা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটা কিছুরই অনুমতি দেয় না। নারীদের বিরুদ্ধেও নয়। কেউ যদি বলে তার উপর অন্যায় হয়েছে, তাকে সন্দেহ করারও নয়। যে মুমিনরা ধোঁকায় পড়েছিল, তারা তওবা করেছিল। আর আয়েশা (রাঃ) আছেন কুরআন তাঁকে যেখানে রেখেছে সেখানেই, সম্পূর্ণ নির্দোষ। পাঠকের জন্য যা থাকে তা ছোট, প্রতিদিনের কাজ: কারও সম্পর্কে কোনো কথা কানে এলে মনে রাখা, এর সঙ্গে একটা ভাগ জুড়ে আছে, আর সেই ভাগ কতটুকু হবে তা এখনো আমার হাতে।"
          }
        ]
      }
    ]
  },
  "24:12": {
    "sections": [
      {
        "h": {
          "en": "Where the Rebuke Lands",
          "bn": "যেখানে ভর্ৎসনা এসে পড়ে"
        },
        "p": [
          {
            "en": "This verse is a reproach. Ibn Kathir opens his comment by calling it a disciplining of the believers over the affair of ʿĀʾishah (RA), when some of them had spread the ugly talk. At-Tabari uses the same register: it is a reproof from Allah to the people of faith for what had taken hold among them. The occasion is stated plainly in the surah itself. A false rumour, an ifk, had been raised against ʿĀʾishah (RA), the Mother of the Believers, and it was being passed from mouth to mouth (24:11).",
            "bn": "এ আয়াত আসলে তিরস্কার। ইবন কাসীর ব্যাখ্যার শুরুতেই বলেন, আয়েশা (রাঃ)-এর ঘটনায় মুমিনদের কেউ কেউ যখন সেই জঘন্য কথা ছড়াচ্ছিল, তখন এ আয়াত দিয়ে আল্লাহ তাদের আদব শেখান। তাবারীও একই সুরে বলেন, তাদের মধ্যে যা ছড়িয়ে পড়েছিল, তার জন্য এটা ঈমানদারদের প্রতি আল্লাহর তিরস্কার। ঘটনাটা কী, সূরাতেই তা স্পষ্ট বলা আছে। উম্মুল মুমিনীন আয়েশা (রাঃ)-এর নামে একটি মিথ্যা গুজব রটানো হয়েছিল, যাকে বলা হয় 'ইফক', আর তা মুখে মুখে ছড়াচ্ছিল (২৪:১১)।"
          },
          {
            "en": "What matters for the reader is how the matter was settled. Not by witnesses, nor by the community weighing likelihoods. Allah Himself cleared her, from above the heavens, in the verses running from 24:11 to 24:20. ʿĀʾishah (RA) said afterwards that she had hoped only for the Prophet ﷺ to see her innocence in a dream; instead Allah sent down her acquittal in words recited until the Day of Judgement. The charge was a lie, and this verse asks why the believers had not known it at once.",
            "bn": "পাঠকের জন্য আসল কথা হলো, বিষয়টা কীভাবে মীমাংসা হলো। কোনো সাক্ষী দিয়ে নয়, সমাজ সম্ভাবনা মেপেও নয়। আল্লাহ নিজেই তাঁকে নির্দোষ ঘোষণা করলেন, আসমানের উপর থেকে, ২৪:১১ থেকে ২৪:২০ পর্যন্ত আয়াতগুলোতে। আয়েশা (রাঃ) পরে বলেছেন, তিনি কেবল এই আশা করেছিলেন যে নবী ﷺ হয়তো স্বপ্নে তাঁর নির্দোষিতা দেখবেন। অথচ আল্লাহ তাঁর নির্দোষিতা এমন বাণীতে নাজিল করলেন, যা কিয়ামত পর্যন্ত পড়া হবে। অভিযোগটা মিথ্যা ছিল, আর এ আয়াত জিজ্ঞেস করছে, মুমিনরা কেন প্রথম থেকেই সেটা বুঝল না।"
          },
          {
            "en": "One thing must be said plainly, in the verse's own spirit. The verse condemns those who spread an unproven charge; it licenses nothing against anyone who is themselves accused today, and least of all any doubt about ʿĀʾishah (RA), whose innocence Allah declared. Its whole weight falls on the hearer who repeated the rumour instead of refusing it. That is the person the verse is training, and that is the person a reader should look for in the mirror.",
            "bn": "একটা কথা আয়াতের নিজের সুরেই সোজাসুজি বলা দরকার। আয়াত তাদেরই দোষ ধরে যারা যাচাইহীন অভিযোগ ছড়ায়। আজ যার বিরুদ্ধে অভিযোগ ওঠে তার বিপক্ষে এটি কিছুরই অনুমতি দেয় না, আর আয়েশা (রাঃ) সম্পর্কে সন্দেহের তো প্রশ্নই নেই, যাঁর নির্দোষিতা স্বয়ং আল্লাহ ঘোষণা করেছেন। আয়াতের গোটা ভার গিয়ে পড়ে সেই শ্রোতার উপর, যে গুজব ফিরিয়ে না দিয়ে বরং আরও বলেছে। আয়াত এই মানুষটিকেই গড়তে চায়, আর পাঠকের উচিত আয়নায় এই মানুষটিকেই খোঁজা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Good Opinion Owed",
          "bn": "যে সুধারণা পাওনা"
        },
        "p": [
          {
            "en": "The verse turns on one small word. Lawla, at the head of the line, is not the 'if not' of a condition; al-Baghawi, al-Qurtubi and Ibn Kathir each gloss it with halla, meaning why not, or would that you had. The sentence is therefore a rebuke for something left undone. When you heard it, why did the believing men and women not think well? Good opinion is not praised here as a virtue some reach; it is demanded as a duty the hearers failed.",
            "bn": "পুরো আয়াত একটি ছোট শব্দের উপর দাঁড়িয়ে। বাক্যের শুরুতে থাকা 'লাওলা' এখানে শর্তের 'যদি না' নয়। বাগাভী, কুরতুবী আর ইবন কাসীর প্রত্যেকেই এর অর্থ করেন 'হাল্লা' দিয়ে, মানে কেন নয়, কিংবা তোমরা কেন করলে না। তাই বাক্যটা একটা না-করা কাজের জন্য ভর্ৎসনা। শোনার পর মুমিন পুরুষ ও নারীরা কেন ভালো ধারণা করল না? আয়াত এখানে সুধারণাকে এমন কোনো গুণ বলে প্রশংসা করছে না, যা কেউ কেউ অর্জন করে। আয়াত একে দায়িত্ব হিসেবে দাবি করছে, আর শ্রোতারা সে দায়িত্ব পালন করেনি।"
          },
          {
            "en": "As-Sa'di reads the good opinion the verse wants as thinking of one another with soundness: a believer is clear of what the slanderers alleged, and the faith known to be in a person repels the falsehood thrown at them. The Muyassar keeps the same line, that the best is to be assumed the moment the ifk is heard. As-Sa'di then fixes the level of obligation — this, he says, is the opinion made obligatory, that when a believer hears such talk of his brother he clears him with his tongue and gives the lie to the one who spoke it.",
            "bn": "সা'দীর মতে, আয়াত যে সুধারণা চায় তা হলো একে অন্যকে নির্দোষ ভাবা: অপবাদকারীরা যা বলেছে, মুমিন তা থেকে মুক্ত। কারও মধ্যে যে ঈমান আছে বলে জানা, সেই ঈমানই তার দিকে ছোড়া মিথ্যাকে ঠেকিয়ে দেয়। মুয়াসসারও একই কথা বলে: ইফক কানে আসামাত্রই একে অন্যের ব্যাপারে সবচেয়ে ভালোটা ধরে নেওয়া উচিত ছিল। এরপর সা'দী বলে দেন, এ দায়িত্ব কতটা জরুরি। তিনি বলেন, এ ধারণা রাখা ওয়াজিব। কোনো মুমিন নিজের ভাই সম্পর্কে এমন কথা শুনলে তার কর্তব্য মুখে ভাইকে নির্দোষ বলা, আর যে কথাটা বলেছে তাকে মিথ্যাবাদী বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "As If Your Own Self",
          "bn": "যেন নিজেরই ব্যাপার"
        },
        "p": [
          {
            "en": "The verse literally says the believers should have thought well bi-anfusihim, of their own selves, though the person slandered was someone else. The commentators explain the wording. At-Tabari says He calls them their selves because the people of Islam are all as one self, since they are one community of faith. Al-Baghawi, citing al-Hasan, reads it the same way, the believers being like a single self; and an-Nahhas, quoted by both al-Qurtubi and al-Baghawi, glosses bi-anfusihim as of their brethren. To think of a fellow believer is to think of yourself.",
            "bn": "আয়াত আক্ষরিক অর্থে বলছে, মুমিনদের উচিত ছিল 'বিআনফুসিহিম', অর্থাৎ নিজেদের সম্পর্কে ভালো ধারণা করা, যদিও অপবাদটা উঠেছিল অন্য একজনের বিরুদ্ধে। মুফাসসিরগণ শব্দটির ব্যাখ্যা দেন। তাবারী বলেন, তিনি তাদের 'নিজেদের' বলেছেন, কারণ ইসলামের লোকেরা সবাই এক সত্তার মতো, যেহেতু তারা এক দ্বীনের মানুষ। বাগাভী হাসানের উদ্ধৃতি দিয়ে একই কথা বলেন, মুমিনরা যেন এক সত্তা। আর নাহহাস, যাঁকে কুরতুবী ও বাগাভী দুজনেই উদ্ধৃত করেন, 'বিআনফুসিহিম'-এর অর্থ করেন 'তাদের ভাইদের সম্পর্কে'। একজন মুমিনের কথা ভাবা মানেই নিজের কথা ভাবা।"
          },
          {
            "en": "Ma'arif al-Qur'an draws this out. Because the tie of Islam has joined believers into one body, a Muslim who defames another in truth defames himself. It points to the Qur'an's habit of using the same figure: do not find fault with your own selves (49:11), do not kill your own selves (4:29), greet your own selves (24:61) — each phrased as if the other Muslim were oneself. At-Tabari cites Mujahid for the same reading of the parallel verses. The wound you deal a brother's name, you deal your own.",
            "bn": "মাআরিফুল কুরআন কথাটা খুলে বলে। ইসলামের বাঁধন মুমিনদের এক দেহে জুড়ে দিয়েছে। তাই যে মুসলিম অন্য মুসলিমের বদনাম করে, সে আসলে নিজেরই বদনাম করে। মাআরিফ দেখায়, কুরআন বারবার এভাবেই কথা বলে: নিজেদের দোষ ধরো না (৪৯:১১), নিজেদের হত্যা করো না (৪:২৯), নিজেদের সালাম দাও (২৪:৬১)। প্রতিটি জায়গায় অন্য মুসলিমের কথা এমনভাবে বলা হয়েছে, যেন সে নিজেই। এই সমান্তরাল আয়াতগুলোর একই ব্যাখ্যা তাবারী মুজাহিদের সূত্রে উদ্ধৃত করেন। ভাইয়ের সুনামে যে আঘাত দেন, সে আঘাত পড়ে আপনার নিজের গায়েই।"
          },
          {
            "en": "This is not sentiment. It is why the duty of good opinion is not optional. When the honour of one believer is torn down, the fabric Ma'arif calls the one body tears with it, and the tear does not stay where it began. That is why the verse addresses the whole gathering of believing men and women, not only the few who first spoke. A rumour needs a crowd to carry it, and the verse tells that crowd that the name it is careless with is, in the end, its own.",
            "bn": "এটা নিছক আবেগের কথা নয়। এ কারণেই সুধারণা রাখা ঐচ্ছিক নয়, দায়িত্ব। একজন মুমিনের সম্মান যখন ভেঙে পড়ে, মাআরিফ যাকে এক দেহ বলেছে, সেই বুননও তখন ছিঁড়ে যায়, আর সে ছেঁড়া যেখানে শুরু হয়েছিল সেখানে থেমে থাকে না। এ কারণেই আয়াত শুধু প্রথমে মুখ খোলা কয়েকজনকে নয়, মুমিন পুরুষ ও নারীদের পুরো সমাজকে সম্বোধন করে। গুজব বয়ে নিতে ভিড় লাগে। আয়াত সেই ভিড়কেই বলছে, যে নাম নিয়ে তারা এত বেখেয়াল, শেষ পর্যন্ত সেটা তাদের নিজেদেরই নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Hold It to Yourself First",
          "bn": "আগে নিজের গায়ে মাপুন"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the verse a test the hearer can run at once. To think well of your own selves, he says, is to measure the talk against yourselves: if such a thing would not befit you, the Mother of the Believers is worthier still of being cleared of it. Al-Qurtubi puts it the same way — the virtuous believers ought to have measured the matter against themselves, and if it were far-fetched of them, it was far more far-fetched of ʿĀʾishah (RA) and Safwan (RA).",
            "bn": "ইবন কাসীর আয়াত থেকে এমন একটা পরীক্ষা বের করেন, যা শ্রোতা সঙ্গে সঙ্গে নিজের উপর করে দেখতে পারে। তিনি বলেন, নিজেদের সম্পর্কে ভালো ধারণা করা মানে কথাটা নিজের গায়ে মেপে দেখা। তোমাদের পক্ষেই যদি এমন কাজ মানানসই না হয়, তবে উম্মুল মুমিনীন তো তা থেকে মুক্ত থাকার আরও বেশি হকদার। কুরতুবীও একই কথা বলেন: নেককার মুমিনদের উচিত ছিল ব্যাপারটা নিজেদের গায়ে মেপে দেখা। নিজেদের বেলায় যা অবিশ্বাস্য, আয়েশা (রাঃ) ও সাফওয়ান (রাঃ)-এর বেলায় তা আরও অনেক বেশি অবিশ্বাস্য।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both record a further reading from Ibn Zayd. The good opinion the verse asks for, he says, is that a believer knows the bond here is the bond of a mother and her children: ʿĀʾishah (RA) is a mother to the believers, and the believers stand to her as sons, a tie the Qur'an itself made sacred and inviolable. To entertain the charge at all was to forget what she was to them. Read this way, the failure the verse names is not weak reasoning but a lapse of reverence.",
            "bn": "তাবারী ও কুরতুবী দুজনেই ইবন যায়দের আরেকটি ব্যাখ্যা তুলে ধরেন। আয়াত যে সুধারণা চায়, তিনি বলেন, তা হলো মুমিন জানে এখানকার সম্পর্কটা মা আর তাঁর সন্তানের সম্পর্ক। আয়েশা (রাঃ) মুমিনদের মা, আর মুমিনরা তাঁর কাছে ছেলের মতো, এ বাঁধনকে কুরআন নিজেই পবিত্র ও অলঙ্ঘনীয় করেছে। অভিযোগটাকে মনে ঠাঁই দেওয়ার মানেই তিনি তাদের কী, তা ভুলে যাওয়া। এভাবে পড়লে আয়াত যে ব্যর্থতার কথা বলছে তা দুর্বল যুক্তি নয়, বরং সম্মানবোধের এক ঘাটতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Then Say It Aloud",
          "bn": "তারপর মুখে বলুন"
        },
        "p": [
          {
            "en": "The verse asks two things, not one. Ibn Kathir marks the join: think well of your own selves concerns the innermost heart, the baatin, while and say, this is a manifest lie is the work of the tongue, spoken out. Good opinion held silently is only half of what is owed. The believer who is sure a charge is false is bound to say so, aloud, and to name the talk for what it is. The heart's verdict has to reach the mouth.",
            "bn": "আয়াত একটি নয়, দুটি জিনিস চায়। ইবন কাসীর দুটোর জোড়টা দেখিয়ে দেন: 'নিজেদের সম্পর্কে ভালো ধারণা করা' হলো অন্তরের ভেতরের কাজ, বাতিনের কাজ; আর 'বলল, এটা খোলা মিথ্যা' হলো জিহ্বার কাজ, মুখ ফুটে বলা। মনে মনে চুপ করে রাখা সুধারণা পাওনার মাত্র অর্ধেক। যে মুমিন নিশ্চিত জানে অভিযোগটা মিথ্যা, তার কর্তব্য সেটা মুখে বলা, আর কথাটাকে তার আসল নামে ডাকা। মনের রায় মুখ পর্যন্ত পৌঁছাতে হবে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the closing clause as instilling that faith itself demanded the Muslims reject the rumour outright as a lie the instant they heard it. From this it draws a ruling: to think well of every believing man and woman is obligatory unless the contrary is proven under sacred law, and where someone accuses a Muslim without such proof, rejecting the accusation and declaring it false is itself obligatory, because it is nothing but backbiting an innocent person. The Muyassar, briefly, calls the words a plain lie against ʿĀʾishah (RA).",
            "bn": "মাআরিফুল কুরআন শেষ অংশটিকে পড়ে এভাবে যে, ঈমান নিজেই দাবি করেছিল মুসলিমরা শোনামাত্র গুজবটাকে সরাসরি মিথ্যা বলে উড়িয়ে দেবে। এখান থেকে সে একটি হুকুম বের করে, প্রতিটি মুমিন নারী-পুরুষ সম্পর্কে ভালো ধারণা রাখা ওয়াজিব, যদি না শরিয়ত অনুযায়ী উল্টোটা প্রমাণিত হয়। আর কেউ যদি এমন প্রমাণ ছাড়া কোনো মুসলিমকে অভিযোগে জড়ায়, তবে সে অভিযোগ প্রত্যাখ্যান করা আর তাকে মিথ্যা ঘোষণা করাও ওয়াজিব, কারণ এটা এক নিরপরাধ মানুষের গিবত ছাড়া কিছু নয়। মুয়াসসার সংক্ষেপে কথাগুলোকে বলে আয়েশা (রাঃ)-এর বিরুদ্ধে খোলা মিথ্যা।"
          },
          {
            "en": "At-Tabari preserves a sharper line from al-Hasan on the same clause. To call it a manifest lie, al-Hasan says, is to hold that such a thing ought not even to be uttered unless the speaker brings four witnesses and the legal charge is established — exactly what the next verse presses: why did they not bring four witnesses to it? (24:13). Speech about another's honour is not free. Until it is proven in the only way the law accepts, the believer's duty is to shut it down, not weigh it and repeat it.",
            "bn": "তাবারী একই অংশ নিয়ে হাসানের আরও কড়া একটি কথা রেখে দেন। একে খোলা মিথ্যা বলার মানে, হাসান বলেন, এমন কথা মুখেই আনা উচিত নয় যদি না বক্তা চারজন সাক্ষী হাজির করে আর শরয়ি অভিযোগ প্রতিষ্ঠিত হয়। পরের আয়াতই এ চাপটা দেয়, তারা এর উপর চারজন সাক্ষী হাজির করল না কেন (২৪:১৩)। অন্যের সম্মান নিয়ে কথা বলা এমনি এমনি জায়েজ নয়। শরিয়ত যে একমাত্র পথ মানে, সেভাবে প্রমাণ না হওয়া পর্যন্ত মুমিনের কাজ কথাটা থামিয়ে দেওয়া, মেপে দেখে ছড়ানো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name Withheld",
          "bn": "যে নামটি বলা হলো না"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an catches a turn in the grammar. After when you heard it, the sentence seemed set to continue in direct address, why did you not think well of your own selves. Instead it switches persons: why did the believers, men and women, not think well. The wording opens by speaking to you, and then withholds that you just where the rebuke bites, naming the believers in the third person rather than in the face.",
            "bn": "মাআরিফুল কুরআন ব্যাকরণের একটা মোড় ধরিয়ে দেয়। 'তোমরা যখন শুনলে' বলার পর মনে হয়, বাক্যটা সরাসরি সম্বোধনেই চলবে: তোমরা কেন নিজেদের সম্পর্কে ভালো ধারণা করলে না? কিন্তু তা না হয়ে বাক্যটা বদলে যায়: মুমিন পুরুষ ও নারীরা কেন ভালো ধারণা করল না? শুরুতে কথাটা সরাসরি 'তোমরা' বলে ডাকে, তারপর ভর্ৎসনা ঠিক যেখানে বিঁধবে, সেখানেই সেই 'তোমরা' সরিয়ে নেয়। মুখের উপর না বলে বলে 'মুমিনরা', যেন অন্য কারও কথা।"
          },
          {
            "en": "Ma'arif reads a subtle allusion into the change. By naming the believers rather than saying you, the verse hints that in the measure of this act the speakers had fallen short of the very name, since faith itself demanded that a Muslim keep the favourable view of another. The title is held up as the thing they were not living up to. It is a rebuke delivered by withholding a single word.",
            "bn": "মাআরিফ এই বদলের মধ্যে একটা সূক্ষ্ম ইঙ্গিত দেখে। 'তোমরা' না বলে 'মুমিনরা' বলে আয়াত বুঝিয়ে দেয়, এই কাজে বক্তারা নিজেদের সেই নামের মান রাখতে পারেনি। কারণ ঈমানই দাবি করেছিল, একজন মুসলিম অন্য মুসলিম সম্পর্কে ভালো ধারণাই রাখবে। আয়াত তাদের সামনে সেই উপাধিটাই তুলে ধরে, যার মর্যাদা তারা রাখেনি। একটিমাত্র শব্দ সরিয়ে নিয়েই এ ভর্ৎসনা দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Suspicion, the Falsest Talk",
          "bn": "সন্দেহ, সবচেয়ে বড় মিথ্যা"
        },
        "p": [
          {
            "en": "The verse's demand is matched by a word of the Prophet ﷺ. Al-Bukhari records it from Abu Hurayra (RA) in his Sahih, once as 6064 and again as 6066. The Prophet ﷺ tells the believers to keep clear of suspicion, because no talk is more false, and along with it to leave off prying, spying, envy, hatred and turning away from one another, and to live as brothers. The full wording is in the reflection on 49:12 and 49:13. Suspicion is named there not as a small fault but as the most lying speech, the seed this verse uproots.",
            "bn": "আয়াতের এই দাবির সঙ্গে মিলে যায় নবী ﷺ-এর একটি কথা। বুখারী তাঁর সহীহ গ্রন্থে আবু হুরায়রা (রাঃ) থেকে এটি এনেছেন, একবার ৬০৬৪ নম্বরে, আরেকবার ৬০৬৬ নম্বরে। নবী ﷺ মুমিনদের সন্দেহ থেকে দূরে থাকতে বলেন, কারণ এর চেয়ে মিথ্যা কথা আর নেই। সেই সঙ্গে ছাড়তে বলেন অন্যের দোষ খোঁজা, গোয়েন্দাগিরি, হিংসা, ঘৃণা আর একে অন্যের দিক থেকে মুখ ফেরানো, আর থাকতে বলেন ভাই ভাই হয়ে। পুরো ভাষ্য আছে ৪৯:১২ ও ৪৯:১৩ আয়াতের আলোচনায়। হাদিসটি সন্দেহকে ছোটখাটো দোষ বলেনি, বলেছে সবচেয়ে মিথ্যা কথা। এ আয়াত ঠিক এই বীজটাই উপড়ে ফেলে।"
          },
          {
            "en": "Both Ibn Kathir and at-Tabari record that some believers met the test the verse sets. When Umm Ayyub asked her husband Abu Ayyub al-Ansari (RA) whether he had heard what people were saying, he answered that it was a lie, asked whether she herself would ever do such a thing, and when she said no, by Allah, replied that ʿĀʾishah (RA) was better than her. Some early authorities held the verse came down about that exchange; Ibn Kathir adds it was also said Ubayy ibn Kaʿb (RA) spoke its like.",
            "bn": "ইবন কাসীর ও তাবারী দুজনেই বর্ণনা করেন যে কিছু মুমিন আয়াতের এ পরীক্ষায় উতরে গিয়েছিলেন। উম্মে আইয়ুব যখন স্বামী আবু আইয়ুব আনসারী (রাঃ)-কে জিজ্ঞেস করলেন, লোকে কী বলছে তা তিনি শুনেছেন কি না, তিনি জবাব দিলেন, ওটা মিথ্যা। তারপর জিজ্ঞেস করলেন, তুমি নিজে কি কখনো এমন করতে? উম্মে আইয়ুব বললেন, না, আল্লাহর কসম। তখন তিনি বললেন, আয়েশা (রাঃ) তো তোমার চেয়ে উত্তম। কিছু পূর্বসূরি মনে করেন, আয়াতটি এই কথোপকথন নিয়েই নাজিল হয়েছে। ইবন কাসীর যোগ করেন, বলা হয় উবাই ইবন কা'ব (রাঃ)-ও এমন কথা বলেছিলেন।"
          },
          {
            "en": "The affair itself is preserved in ʿĀʾishah's (RA) own long account, reported by al-Bukhari and Muslim, sound in both. Told in her voice, it moves through her distress to one destination: the coming down of the verses that declared her free of the charge. The believers around her had the same facts and far less cause to doubt, yet the account shows how readily a community carries a story it never checked. That gap, between what was known and what was repeated, is what this verse was sent to close.",
            "bn": "গোটা ঘটনাটা রক্ষিত আছে আয়েশা (রাঃ)-এর নিজের দীর্ঘ বর্ণনায়, যা বুখারী ও মুসলিম দুই জায়গাতেই বর্ণিত, আর দুটিতেই সহিহ। তাঁর নিজের মুখে বলা এ ঘটনা তাঁর কষ্টের ভেতর দিয়ে গিয়ে একটিই গন্তব্যে পৌঁছায়, সেই আয়াতগুলোর নাজিল হওয়া যা তাঁকে অভিযোগ থেকে মুক্ত ঘোষণা করল। তাঁর চারপাশের মুমিনদের হাতে তাঁর মতোই তথ্য ছিল, সন্দেহের কারণ ছিল আরও কম, তবু বর্ণনাটা দেখিয়ে দেয় যাচাই না করা কথা বইতে একটা সমাজ কত সহজে রাজি হয়ে যায়। জানা আর ছড়ানোর মাঝের সেই ফাঁকটুকু বন্ধ করতেই এ আয়াত নাজিল হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Good Name Holds",
          "bn": "সুনাম টিকে থাকে"
        },
        "p": [
          {
            "en": "Al-Qurtubi turns the verse into a standing obligation, then a principle. Allah, he says, made it binding on the Muslims that when they hear a man slander someone and impute to him some ugliness they do not know of him, they reject it and give it the lie; and He warned whoever abandons that duty or passes the talk on. From this the scholars drew a rule al-Qurtubi states in his own words: the rank of faith a person has reached, the righteousness he stands in, the garment of chastity a Muslim wears, none is stripped by a doubtful report of corrupt or unknown origin, however far it spreads.",
            "bn": "কুরতুবী আয়াতটিকে প্রথমে এক স্থায়ী দায়িত্ব, তারপর এক নীতি হিসেবে দাঁড় করান। তিনি বলেন, আল্লাহ মুসলিমদের উপর ওয়াজিব করেছেন: কেউ কারও নামে অপবাদ দিচ্ছে, তাকে এমন কোনো নোংরা কাজে জড়াচ্ছে যা তার সম্পর্কে তারা জানে না, এমন শুনলে তারা যেন কথাটা প্রত্যাখ্যান করে আর মিথ্যা বলে দেয়। আর যে এ দায়িত্ব ছেড়ে দেয় বা কথাটা আরও ছড়ায়, আল্লাহ তাকে সতর্ক করেছেন। এখান থেকে আলিমগণ একটি নীতি বের করেছেন, যা কুরতুবী নিজের ভাষায় বলেন: একজন মানুষ ঈমানের যে স্তরে পৌঁছেছে, নেককার জীবনের যে অবস্থানে দাঁড়িয়ে আছে, একজন মুসলিম সতীত্বের যে পোশাক পরে আছে, তার কোনোটাই কেড়ে নেওয়া যায় না এমন সন্দেহজনক খবরে, যার উৎস নষ্ট বা অজানা, তা যত দূরেই ছড়াক।"
          },
          {
            "en": "For the reader the verse is a rule for the moment a charge arrives, before any decision is made. The first instinct it asks for is good opinion; the first words, that an unproven charge is a lie; the first act it forbids, passing the talk along. None of this licenses ignoring a real wrong or silencing someone who reports being harmed. It is aimed squarely at the idle repeater, not at the one accused. It asks only that a believer's good name be as safe in your mouth as you would want your own to be in theirs.",
            "bn": "পাঠকের জন্য এ আয়াত একটি নিয়ম, যা খাটে অভিযোগ কানে আসার মুহূর্তেই, কোনো সিদ্ধান্ত নেওয়ার আগে। মনের প্রথম প্রতিক্রিয়া হবে সুধারণা; মুখের প্রথম কথা হবে, প্রমাণহীন অভিযোগ মিথ্যা; আর প্রথম যে কাজটা নিষেধ, তা হলো কথাটা অন্যের কানে তোলা। এর কোনোটাই সত্যিকারের অন্যায় এড়িয়ে যাওয়ার অনুমতি দেয় না, আবার কেউ নিজের ক্ষতির কথা জানালে তাকে চুপ করানোরও অনুমতি দেয় না। আয়াতের নিশানা সোজা সেই লোকের দিকে, যে বসে বসে কথা ছড়ায়, অভিযুক্তের দিকে নয়। আয়াত শুধু এটুকু চায়: একজন মুমিনের সুনাম আপনার মুখে ততটাই নিরাপদ থাকুক, যতটা নিরাপদ আপনি চান আপনার নিজের সুনাম তার মুখে।"
          }
        ]
      }
    ]
  },
  "24:14": {
    "sections": [
      {
        "h": {
          "en": "A Lawla That Is Answered",
          "bn": "যে লাওলার জবাব মেলে"
        },
        "p": [
          {
            "en": "The passage on the slander opened at 24:11, and two verses of reproach followed, each beginning with the small word lawla. In both it asks why, as a rebuke: why did the believers not think well of one another (24:12), why did the accusers not bring four witnesses (24:13). Verse 14 opens with lawla too, but now it means were it not for. A rebuke for what was left undone becomes a statement of what they were spared.",
            "bn": "অপবাদের অধ্যায় শুরু হয়েছে ২৪:১১ আয়াতে। তারপর ভর্ৎসনার দুটি আয়াত, দুটিরই শুরু একই ছোট্ট শব্দে: লাওলা। দুই জায়গাতেই শব্দটি ভর্ৎসনার সুরে জিজ্ঞেস করে 'কেন': মু'মিনরা কেন একে অপরের ব্যাপারে ভালো ধারণা করল না (২৪:১২), অভিযোগকারীরা কেন চারজন সাক্ষী আনল না (২৪:১৩)। ১৪ নম্বর আয়াতও লাওলা দিয়ে শুরু, কিন্তু এবার তার অর্থ 'যদি না থাকত'। যা করা হয়নি তার জন্য তিরস্কার এখানে এসে বদলে যায়। এবার বলা হচ্ছে, কী থেকে তাদের রেহাই দেওয়া হয়েছে।"
          },
          {
            "en": "The same opening, were it not for Allah's favour upon you and His mercy, comes four times in this surah: at 24:10, 24:14, 24:20 and 24:21. In 24:10 and 24:20 the sentence stops short and names no consequence. Here the consequence is spoken, a great punishment; in 24:21 it is spoken too, that not one of them would ever have been pure. Al-Qurtubi gives the grammar: fadl is the subject, its predicate left unexpressed, as the Arabs leave it. The answer of lawla, he adds, is dropped because its like is stated afterwards, and he quotes this verse, lamassakum, as that answer.",
            "bn": "'তোমাদের প্রতি আল্লাহর অনুগ্রহ ও তাঁর রহমত না থাকলে', এই সূচনা এ সূরায় চারবার এসেছে: ২৪:১০, ২৪:১৪, ২৪:২০ ও ২৪:২১ আয়াতে। ২৪:১০ ও ২৪:২০ আয়াতে বাক্যটা মাঝপথে থেমে যায়, কী হতো তা আর বলা হয় না। এখানে তা খুলে বলা হয়েছে: এক মহাশাস্তি। ২৪:২১ আয়াতেও বলা হয়েছে: তাদের একজনও কখনো পবিত্র হতে পারত না। কুরতুবী এ আয়াতের ব্যাখ্যায় ব্যাকরণটা বুঝিয়ে দেন। ফাদল শব্দটি উদ্দেশ্য, আর তার বিধেয় উহ্য, আরবরা যা মুখে আনে না। তিনি আরও বলেন, লাওলার জবাব বাদ দেওয়া হয়েছে কারণ তার মতো জবাব পরে উল্লেখ হয়েছে। তারপর সেই জবাব হিসেবে তিনি এ আয়াতটিই উদ্ধৃত করেন: লামাসসাকুম, তোমাদের ছুঁয়ে ফেলত।"
          },
          {
            "en": "Al-Qurtubi names the tone of the verse in two clauses. It is, he says, an eloquent reproach from Allah, an ʿitab baligh; yet by His mercy He veiled them in this world, and in the Hereafter He has mercy on whoever comes to Him repenting. The verse does not cancel the rebuke before it. It sets the rebuke inside a mercy, so that those who hear it know both what they earned and why it did not reach them.",
            "bn": "আয়াতের সুর কেমন, কুরতুবী তা দুই কথায় বলে দেন। তাঁর ভাষায় এটি আল্লাহর পক্ষ থেকে গভীর ভর্ৎসনা, ইতাব বালীগ। তবু তিনি নিজ রহমতে দুনিয়ায় তাদের দোষ ঢেকে রেখেছেন, আর আখিরাতে যে তওবা করে তাঁর কাছে আসবে তাকে রহম করবেন। আগের দুই আয়াতের তিরস্কার এ আয়াত মুছে দেয় না। তিরস্কারটাকে সে রহমতের ভেতরে রেখে দেয়। যারা শোনে তারা দুটোই জানে: কী তাদের প্রাপ্য ছিল, আর কেন তা তাদের কাছে পৌঁছায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to Those Who Waded In",
          "bn": "যারা কথায় নেমেছিল তাদের প্রতি"
        },
        "p": [
          {
            "en": "Whom does the you of this verse address? At-Tabari answers in his paraphrase: O you who plunged into the affair of ʿĀʾishah (RA), spreading the lie and the sin about her. Ibn Kathir opens with the same phrase, you who plunged into her matter. At-Tabari then cites Ibn Zayd, who says that this is for those who spoke and spread that talk. On this reading the verse turns to the speakers.",
            "bn": "এ আয়াতের 'তোমরা' কারা? তাবারী তাঁর ব্যাখ্যাতেই উত্তর দেন: হে তোমরা, যারা আয়েশা (রাঃ)-র ব্যাপারে কথায় ডুবে গিয়েছিলে আর তাঁর নামে মিথ্যা ও গুনাহের কথা ছড়িয়েছিলে। ইবন কাসীরও শুরু করেন একই কথায়: তোমরা যারা তাঁর বিষয়ে কথায় নেমেছিলে। এরপর তাবারী ইবন যায়দের কথা আনেন। তিনি সোজা বলেন, এ আয়াত তাদের জন্য যারা কথা বলেছিল আর সে কথা ছড়িয়ে দিয়েছিল। এ পাঠে আয়াতের সম্বোধন তাদের প্রতি, যারা মুখ খুলেছিল।"
          },
          {
            "en": "Ibn Kathir then narrows it further. This concerns, he says, those in whom there was faith, on account of which Allah granted them repentance, and he names Mistah, Hassan, and Hamnah bint Jahsh, the sister of Zaynab bint Jahsh. Ma'arif al-Qur'an reads it the same way: the verse came for believers who had by mistake become involved in the slander, then repented and begged Allah's pardon. Both name them as repenters, and the verse reaches them as mercy.",
            "bn": "ইবন কাসীর এরপর পরিধিটা আরও ছোট করে আনেন। তাঁর কথায়, এ আয়াত তাদের ব্যাপারে যাদের অন্তরে ঈমান ছিল, আর সেই ঈমানের কারণেই আল্লাহ তাদের তওবার তাওফীক দিয়েছেন। তিনি নাম নেন মিসতাহ, হাসসান এবং যায়নাব বিনতে জাহশের বোন হামনা বিনতে জাহশের। মাআরিফুল কুরআনও আয়াতটি একইভাবে পড়ে। সেখানে বলা হয়েছে, এ আয়াত এসেছে সেই মু'মিনদের জন্য, যারা ভুল করে অপবাদে জড়িয়ে পড়েছিল, পরে তওবা করেছিল আর আল্লাহর কাছে ক্ষমা চেয়েছিল। দুই ব্যাখ্যাতেই যাদের নাম আসে, তারা আসে তওবাকারী হিসেবে। আয়াত তাদের কাছে পৌঁছায় রহমত হয়ে।"
          },
          {
            "en": "Ibn Kathir draws one line in the other direction. Those of the hypocrites who plunged into it, such as ʿAbdullah ibn Ubayy ibn Salul and his like, are not meant in this verse, he says, because they had nothing of faith and righteous deeds to equal what they had done or to offset it. The rumour had carried believers and hypocrites along together. The verse, on his reading, separates them again, and the mercy it announces is for those whose faith remained.",
            "bn": "অন্য দিকেও ইবন কাসীর একটা সীমারেখা টানেন। মুনাফিকদের মধ্যে যারা এ কথায় নেমেছিল, যেমন আবদুল্লাহ ইবন উবাই ইবন সালূল ও তার মতো লোকেরা, তারা এ আয়াতের উদ্দেশ্য নয়। কারণ, তাঁর ভাষায়, তাদের কাছে এমন ঈমান ও নেক আমল ছিল না যা তাদের কাজের সমান হতে পারে বা তার মোকাবিলা করতে পারে। গুজবটা মু'মিন আর মুনাফিক দুই দলকেই একসঙ্গে ভাসিয়ে নিয়েছিল। ইবন কাসীরের পাঠে আয়াত তাদের আবার আলাদা করে দেয়। আয়াতে ঘোষিত রহমত তাদের জন্য, যাদের ঈমান অটুট ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Favour That Stayed the Blow",
          "bn": "অনুগ্রহ যখন আঘাত থামায়"
        },
        "p": [
          {
            "en": "The verse pairs two gifts, fadl and rahmah, favour and mercy, and at-Tabari gives each its own work. The favour was His leaving off hastening your punishment; the mercy, His pardoning you; and in this world and the Hereafter he explains as His accepting your repentance. The Muyassar runs on the same line: His goodness covered your religion and your worldly life, so He did not hasten your punishment, and He turned to whoever of you repented.",
            "bn": "আয়াতে দুটি দান পাশাপাশি এসেছে: ফাদল আর রহমাহ, অনুগ্রহ আর দয়া। তাবারী দুটিকে আলাদা কাজ দেন। তাঁর ভাষায় অনুগ্রহ হলো তিনি তোমাদের শাস্তি তাড়াতাড়ি দেননি। রহমত হলো তিনি তোমাদের মাফ করেছেন। আর 'দুনিয়া ও আখিরাতে' কথাটির ব্যাখ্যা তাঁর কাছে এই: তিনি তোমাদের তওবা কবুল করেছেন। মুয়াসসারও একই পথে চলে। আল্লাহর ইহসান তোমাদের দ্বীন আর দুনিয়া দুটোকেই ঘিরে রেখেছিল। তাই তিনি শাস্তি ত্বরান্বিত করেননি, আর তোমাদের মধ্যে যে তওবা করেছে তার তওবা কবুল করেছেন।"
          },
          {
            "en": "Ibn Kathir divides the two abodes: in this world He accepted their repentance and their turning back to Him, and for the Hereafter He pardoned them on account of their faith. As-Sa'di keeps the pair together, His goodness covering you in both, in your religion and in your worldly life. On each of these readings the mercy is more than a promise for later. Here it had already acted, holding the punishment back and taking the repentance in.",
            "bn": "ইবন কাসীর দুই জগৎকে আলাদা করে দেখান। দুনিয়ায় আল্লাহ তাদের তওবা আর তাঁর দিকে ফিরে আসা কবুল করেছেন। আখিরাতের জন্য তাদের ঈমানের কারণে তিনি তাদের মাফ করে দিয়েছেন। সা'দী দুটোকে একসঙ্গে রাখেন। তাঁর কথায়, আল্লাহর ইহসান দুই জগতেই তোমাদের ঘিরে রেখেছে, তোমাদের দ্বীনের ব্যাপারেও, দুনিয়ার ব্যাপারেও। এর যেকোনো পাঠেই রহমত শুধু পরকালের ওয়াদা নয়। দুনিয়াতেই সে কাজ করে ফেলেছে: শাস্তি ঠেকিয়ে রেখেছে, তওবা কবুল করেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an traces the worldly side of that mercy in steps: divine help to accept Islam and its faith; the company of the Prophet ﷺ, which it calls an impediment to punishment; help to repent sincerely and beg Allah's forgiveness; and at last the repentance accepted and the sin pardoned. In the Hereafter, it says, the sign of His favour and mercy is His promise to forgive and overlook. The last step of all waits on the sinner's turning.",
            "bn": "মাআরিফুল কুরআন এ রহমতের দুনিয়ার দিকটা ধাপে ধাপে দেখায়। প্রথমে এসেছে ইসলাম ও ঈমান গ্রহণের তাওফীক। তারপর নবী ﷺ-এর সাহচর্য, যাকে সে শাস্তির পথে বাধা বলে। তারপর আন্তরিকভাবে তওবা করে আল্লাহর কাছে মাফ চাওয়ার তাওফীক। শেষে তওবা কবুল হয়েছে, গুনাহ মাফ হয়েছে। আখিরাতে এ অনুগ্রহ ও রহমতের নিদর্শন হলো, তিনি ক্ষমা করার আর দোষ উপেক্ষা করার ওয়াদা দিয়েছেন। শেষ ধাপটা অবশ্য গুনাহগারের ফিরে আসার অপেক্ষায় থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Torment Here or There",
          "bn": "শাস্তি এখানে না ওখানে"
        },
        "p": [
          {
            "en": "What would the great punishment have been? The commentators differ. At-Tabari places it in this world: it would have touched you, in what you plunged into concerning her, hastened in this life, ʿajilan fi d-dunya. Al-Baghawi relays Ibn ʿAbbas the other way: a punishment with no end to it, meaning in the Hereafter. The reason given is that the punishment of this world had already been named in 24:11, for him who took upon himself the greater portion of it.",
            "bn": "মহা শাস্তিটা কী হতো? এ প্রশ্নে তাফসীরকারদের মত ভিন্ন। তাবারী একে দুনিয়ার শাস্তি ধরেন। তাঁর কথায়, তাঁর ব্যাপারে যে কথায় তোমরা ডুবে গিয়েছিলে, তার জন্য এ দুনিয়াতেই শাস্তি দ্রুত তোমাদের ছুঁয়ে ফেলত, আজিলান ফিদ-দুনইয়া। বাগাভী ইবন আব্বাসের সূত্রে উল্টো কথা আনেন: এমন শাস্তি যার কোনো শেষ নেই, অর্থাৎ আখিরাতে। কারণ হিসেবে বলা হয়েছে, দুনিয়ার শাস্তির কথা আগেই ২৪:১১ আয়াতে এসে গেছে, যে লোক এর বড় অংশের দায় নিজের কাঁধে নিয়েছিল তার প্রসঙ্গে।"
          },
          {
            "en": "Of that man al-Baghawi adds that the punishment did reach him: he was flogged and given the prescribed penalty. Al-Qurtubi reads both worlds. In his paraphrase the words in this world and the Hereafter follow the punishment, not the mercy: a great punishment would have touched you, because of what you said about ʿĀʾishah (RA), in this world and the Hereafter. Ma'arif al-Qur'an also reads both: a worldly punishment like that sent on earlier peoples, and a severe punishment in the Hereafter besides.",
            "bn": "সেই লোক সম্পর্কে বাগাভী আরও বলেন, শাস্তি তার উপর এসেছিল: তাকে বেত্রাঘাত করা হয়েছিল আর নির্ধারিত দণ্ড দেওয়া হয়েছিল। কুরতুবী দুই জগৎই ধরেন। তাঁর ব্যাখ্যায় 'দুনিয়া ও আখিরাতে' কথাটি রহমতের পরে নয়, শাস্তির পরে বসে: আয়েশা (রাঃ)-র ব্যাপারে তোমরা যা বলেছ তার কারণে দুনিয়া ও আখিরাতে মহা শাস্তি তোমাদের ছুঁয়ে ফেলত। মাআরিফুল কুরআনও দুটোই ধরে। দুনিয়ায় শাস্তি আসতে পারত, আগের জাতিগুলোর উপর যেমন এসেছিল, আর আখিরাতে আসত কঠিন শাস্তি।"
          },
          {
            "en": "The disagreement is worth keeping as it stands, because each reading teaches something. If the punishment was worldly, the mercy was that Allah did not hasten it. If it was of the Hereafter, the mercy was a pardon that reached past death. If it was both, the debt was larger than either alone. On no reading was it small. The verse that follows says the speakers counted it a light thing while with Allah it was tremendous (24:15).",
            "bn": "মতভেদটা যেমন আছে তেমনই রাখা ভালো, কারণ প্রতিটি পাঠই কিছু শেখায়। শাস্তি দুনিয়ার হলে রহমত এই যে, আল্লাহ তা ত্বরান্বিত করেননি। আখিরাতের হলে রহমত এমন ক্ষমা, যা মৃত্যুর ওপারেও পৌঁছায়। দুটোই হলে ঋণটা আরও বড়। কোনো পাঠেই ব্যাপারটা ছোট নয়। পরের আয়াতই বলে, যারা কথাটা বলেছিল তারা একে তুচ্ছ ভেবেছিল, অথচ আল্লাহর কাছে তা ছিল গুরুতর (২৪:১৫)।"
          }
        ]
      },
      {
        "h": {
          "en": "Held to Account for Talk",
          "bn": "কথার জন্যই জবাবদিহি"
        },
        "p": [
          {
            "en": "The verse names what the punishment would have been for: fi ma afadtum fihi, for that in which you were involved. Al-Qurtubi defines the word. Al-ifadah is taking up a conversation; one says afada al-qawmu fi l-hadith when people go into a piece of talk. And this, he adds, is the very thing on which the reproach fell. As-Sa'di and al-Baghawi both gloss afadtum with khudtum, you plunged, and at-Tabari and the Muyassar use the same verb in their paraphrase.",
            "bn": "শাস্তি কী কারণে হতো, আয়াত তা নিজেই বলে দেয়: ফী মা আফাদতুম ফীহি, যে কথায় তোমরা মেতে উঠেছিলে তার জন্য। কুরতুবী শব্দটার অর্থ বুঝিয়ে দেন। ইফাদা মানে কোনো আলাপে লেগে যাওয়া। লোকেরা কোনো কথা নিয়ে মেতে উঠলে আরবিতে বলা হয়, আফাদাল কাওমু ফিল-হাদীস। কুরতুবী আরও বলেন, ভর্ৎসনা এসে পড়েছে ঠিক এ কাজটার উপরেই। সা'দী ও বাগাভী দুজনেই আফাদতুম শব্দের ব্যাখ্যা করেন খুদতুম দিয়ে, অর্থাৎ তোমরা ডুবে গিয়েছিলে। তাবারী আর মুয়াসসারও তাদের ব্যাখ্যায় একই ক্রিয়া ব্যবহার করেন।"
          },
          {
            "en": "Notice the word the verse chooses. It is not a word for inventing a charge. It is afadtum: going into talk, joining a conversation and carrying it on. As-Sa'di is blunt about the weight of that: the great punishment would have touched you because you deserved it by what you said, li-stihqaqikum dhalika bi-ma qultum. Speech alone, on his reading, was enough to earn it. Nothing more had to be done with the hands.",
            "bn": "আয়াত কোন শব্দটা বেছে নিয়েছে, খেয়াল করুন। অভিযোগ বানানোর কোনো শব্দ এখানে নেই। শব্দটা আফাদতুম: কথায় নেমে পড়া, একটা আলাপে যোগ দিয়ে তা এগিয়ে নেওয়া। এর ভার কতখানি, সা'দী তা সোজাসুজি বলেন: মহা শাস্তি তোমাদের ছুঁয়ে ফেলত, কারণ তোমরা যা বলেছ তার দরুন তোমরা তার যোগ্য হয়ে গিয়েছিলে, লিস্তিহকাকিকুম যালিকা বিমা কুলতুম। তাঁর পাঠে শুধু কথাই সে শাস্তি পাওনা করে দেওয়ার জন্য যথেষ্ট ছিল। হাত দিয়ে আর কিছু করার দরকার পড়েনি।"
          },
          {
            "en": "This is uncomfortable for anyone who has passed on what they heard. Repeating may seem lighter than inventing, and to a degree the passage agrees, since 24:11 sets apart him who took the greater portion. But this verse tells the repeaters that their share was enough to call down a great punishment, held back only by favour. The verses around it go on to tongues and mouths (24:15), and to the words that should have been said instead (24:16).",
            "bn": "যে কখনো শোনা কথা অন্যকে বলেছে, তার জন্য কথাটা অস্বস্তিকর। মনে হতে পারে, বানানোর চেয়ে বলে বেড়ানো হালকা। কিছুটা অধ্যায়টিও তা মানে, কারণ ২৪:১১ আয়াত বড় অংশের দায় যে নিয়েছিল তাকে আলাদা করে রেখেছে। কিন্তু এ আয়াত যারা কথা ছড়িয়েছিল তাদের জানিয়ে দেয়, তাদের ভাগটাও মহা শাস্তি ডেকে আনার জন্য যথেষ্ট ছিল। তা ঠেকিয়ে রেখেছে কেবল অনুগ্রহ। আশপাশের আয়াতগুলো এরপর জিভ আর মুখের কথা বলে (২৪:১৫), আর বলে তার বদলে কোন কথাটা বলা উচিত ছিল (২৪:১৬)।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning With a Condition",
          "bn": "শর্তে বাঁধা হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment with a rule that reaches well beyond this verse. Such, he says, is the way of every threat that comes for a specific act: it is stated without qualification, yet it is conditioned on there being no repentance, or nothing of righteous deeds to balance it or outweigh it. A threat in the Qur'an against a deed, read this way, is real. It is also not the last word on the person who did the deed.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন এমন এক নিয়ম দিয়ে, যা এ আয়াত ছাড়িয়ে অনেক দূর যায়। তাঁর কথায়, নির্দিষ্ট কোনো কাজের উপর যে হুঁশিয়ারি আসে, তার ধরন এমনই। কথাটা শর্ত ছাড়া বলা হয়, কিন্তু তা বাঁধা থাকে একটা শর্তে: তওবা না থাকা, কিংবা এমন নেক আমল না থাকা যা তার সমান বা তার চেয়ে ভারী। এভাবে পড়লে কুরআনে কোনো কাজের বিরুদ্ধে হুঁশিয়ারি সত্যি। আবার যে কাজটা করেছে, তার ব্যাপারে সেটাই শেষ কথাও নয়।"
          },
          {
            "en": "He applies the rule to the two groups he has already named. The believers had faith, and Allah made it the means of their repentance, so the threat that their words deserved did not fall on them. The hypocrites had nothing of faith or righteous deeds to set against what they had done, and so, he says, this verse does not speak to them. In his wording both groups had plunged into the same affair. The difference lay in what stood behind each speaker.",
            "bn": "যে দুই দলের নাম তিনি আগে নিয়েছেন, এ নিয়ম তিনি তাদের উপর খাটান। মু'মিনদের ঈমান ছিল, আর আল্লাহ সে ঈমানকেই তাদের তওবার উপায় বানিয়ে দিয়েছেন। তাই তাদের কথার যে হুঁশিয়ারি পাওনা ছিল, তা তাদের উপর পড়েনি। মুনাফিকদের কাছে নিজেদের কাজের মোকাবিলায় রাখার মতো ঈমান বা নেক আমল কিছুই ছিল না। তাই তাঁর মতে এ আয়াত তাদের উদ্দেশ করে নয়। তাঁর ভাষায় দুই দলই একই ব্যাপারে কথায় নেমেছিল। পার্থক্য ছিল প্রত্যেক বক্তার পেছনে যা দাঁড়িয়ে ছিল তাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Penalty That Purifies",
          "bn": "যে দণ্ড গুনাহ ধুয়ে দেয়"
        },
        "p": [
          {
            "en": "As-Sa'di names one more gift folded into the favour and mercy of this verse. Of Allah's favour upon you, he says, is that He legislated repentance for you and made the punishment a purification for sins, jaʿala l-ʿuqubata mutahhiratan li-dh-dhunub. Ma'arif al-Qur'an notes that some of those involved were in fact punished. On as-Sa'di's reading, a penalty in this world for this sin is not the opposite of mercy. It is one of mercy's forms, clearing the account here so that it is not carried there.",
            "bn": "এ আয়াতের অনুগ্রহ ও রহমতের ভেতরে আরও একটি দানের কথা সা'দী বলেন। তাঁর ভাষায়, তোমাদের প্রতি আল্লাহর অনুগ্রহের একটি হলো, তিনি তোমাদের জন্য তওবার বিধান দিয়েছেন আর শাস্তিকে গুনাহ থেকে পবিত্র হওয়ার উপায় বানিয়েছেন, জাআলাল উকূবাতা মুতাহহিরাতান লিয-যুনূব। মাআরিফুল কুরআন জানায়, জড়িতদের কয়েকজনকে সত্যিই শাস্তি দেওয়া হয়েছিল। সা'দীর পাঠে এ গুনাহের জন্য দুনিয়ার দণ্ড রহমতের বিপরীত নয়। বরং রহমতেরই এক রূপ, যা হিসাবটা এখানেই মিটিয়ে দেয়, যাতে তা ওপারে বয়ে নিতে না হয়।"
          },
          {
            "en": "Al-Baghawi attaches a report to this verse, through ʿAmrah from ʿĀʾishah (RA), on what followed its revelation. At-Tirmidhi (3181) has one through the same narrator and grades it hasan gharib, known only through Muhammad ibn Ishaq. Both are only mentioned here: what they relate about those involved is left out, and nothing in this article is built on them. The verse itself names no one. It speaks in the plural, to all who were drawn into the talk, and what it sets first is favour and mercy.",
            "bn": "বাগাভী এ আয়াতের সঙ্গে একটি বর্ণনা জুড়ে দেন, আমরার সূত্রে আয়েশা (রাঃ) থেকে। বিষয় হলো আয়াত নাযিল হওয়ার পর যা ঘটেছিল। সেই আমরার সূত্রেই তিরমিযীতে (৩১৮১) একটি বর্ণনা আছে। তিনি তাকে হাসান গরীব বলেছেন আর জানিয়েছেন যে তা কেবল মুহাম্মাদ ইবন ইসহাকের সূত্রেই জানা যায়। দুটিরই এখানে শুধু উল্লেখ রইল। জড়িতদের সম্পর্কে তাতে যা আছে, তা বাদ দেওয়া হলো, আর এ লেখার কোনো কথাও তার উপর দাঁড় করানো হয়নি। আয়াত নিজে কারও নাম নেয় না। তা কথা বলে বহুবচনে, সেই আলাপে যারা জড়িয়ে পড়েছিল তাদের সবার সঙ্গে, আর সবার আগে রাখে অনুগ্রহ ও রহমতকে।"
          },
          {
            "en": "Ma'arif al-Qur'an holds the two facts together. All of these believers were told through this verse that what they had done was very grave, and still Allah's dealing with them was one of grace and mercy, so the chastisement they had earned was withdrawn. The sin is not made smaller to leave room for the mercy. What was held back is called great, and what held it back is called favour. A reader who has carried such talk is told both things at once: how heavy it was, and that the way back is open.",
            "bn": "মাআরিফুল কুরআন দুটি কথা একসঙ্গে ধরে রাখে। এ আয়াতের মাধ্যমে সেই মুমিনদের সবাইকে জানানো হয়েছে যে তাদের কাজটি ছিল অত্যন্ত গুরুতর। তবু তাদের সঙ্গে আল্লাহর আচরণ ছিল অনুগ্রহ ও রহমতের, তাই যে শাস্তি তাদের পাওনা হয়েছিল, তা তুলে নেওয়া হলো। রহমতের জায়গা করে দিতে গুনাহকে ছোট করা হয়নি। যা ঠেকিয়ে রাখা হলো, তাকে বলা হয়েছে মহা, আর যা তা ঠেকাল, তাকে বলা হয়েছে অনুগ্রহ। এমন আলাপ যে পাঠক কখনো বয়ে বেড়িয়েছেন, তাঁকে একসঙ্গে দুটি কথাই বলা হয়: বোঝাটা কত ভারী ছিল, আর ফেরার পথ খোলা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Cleared by Revelation",
          "bn": "ওহির ঘোষণায় নির্দোষ"
        },
        "p": [
          {
            "en": "This verse stands inside the passage that cleared ʿĀʾishah (RA), and her innocence is the Qur'an's verdict, not an opinion. In her long account, recorded by al-Bukhari (4750) and Muslim (2770), she says that when that state passed from the Prophet ﷺ, the first words he spoke were: \"Aisha, Allah has declared your innocence.\" Allah then sent down, she says, the verses beginning Indeed, those who came with the slander are a group among you, ten verses in all, and this is among them.",
            "bn": "এ আয়াত সেই অধ্যায়ের ভেতরে, যা আয়েশা (রাঃ)-কে নির্দোষ ঘোষণা করেছে। তাঁর নির্দোষিতা কারও মত নয়, কুরআনের রায়। আল-বুখারী (৪৭৫০) ও মুসলিম (২৭৭০) তাঁর দীর্ঘ বর্ণনা সংরক্ষণ করেছেন। সেখানে তিনি বলেন, ওহির সেই অবস্থা নবী ﷺ-এর উপর থেকে কেটে গেলে তাঁর মুখের প্রথম কথা ছিল: \"আয়েশা, আল্লাহ তোমার নির্দোষিতা ঘোষণা করেছেন।\" তারপর, তাঁর কথায়, আল্লাহ নাযিল করলেন সেই আয়াতগুলো, যার শুরু: যারা অপবাদ নিয়ে এসেছে তারা তোমাদেরই একটি দল। মোট দশটি আয়াত, আর এ আয়াতটি তাদের একটি।"
          },
          {
            "en": "That needs saying plainly. The passage tells what happened in a particular community at a particular time, and its reproach and its mercy are addressed to those who took part. It licenses nothing against any living person or community, including any sect, and no reviving of the charge. What it leaves the reader is a warning about the tongue, a mercy that held back what the tongue had earned, and Allah's admonition never to return to the like of it (24:17).",
            "bn": "কথাটা সোজাসুজি বলা দরকার। অধ্যায়টি নির্দিষ্ট এক সময়ে নির্দিষ্ট এক সমাজে যা ঘটেছিল তার বর্ণনা দেয়। এর ভর্ৎসনা আর রহমত দুটোই তাদের উদ্দেশে, যারা সে ঘটনায় জড়িয়েছিল। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে, কোনো দল বা মতের বিরুদ্ধেও, এ আয়াত কিছুরই অনুমতি দেয় না। পুরোনো অভিযোগ আবার তোলারও না। পাঠকের জন্য সে রেখে যায় জিভ নিয়ে এক সতর্কবাণী, জিভের পাওনা শাস্তি ঠেকিয়ে রাখা এক রহমত, আর এমন কাজে কখনো না ফেরার জন্য আল্লাহর উপদেশ (২৪:১৭)।"
          }
        ]
      }
    ]
  },
  "24:15": {
    "sections": [
      {
        "h": {
          "en": "Where the Idh Attaches",
          "bn": "ইয শব্দটি কোথায় জোড়া"
        },
        "p": [
          {
            "en": "The verse opens with idh, when, and the word does not stand on its own. At-Tabari ties it back to the verse before: idh, he says, belongs to lamassakum, a great punishment would have touched you for what you plunged into concerning ʿĀʾishah (RA), at the time when you were receiving it with your tongues. On his reading 24:14 names the punishment that was held back, and 24:15 names the moment that earned it. The two verses run as one sentence.",
            "bn": "আয়াতের শুরু ইয দিয়ে, অর্থাৎ যখন। শব্দটি একা দাঁড়িয়ে নেই। তাবারী একে আগের আয়াতের সঙ্গে জুড়ে দেন। তাঁর কথায়, ইয যুক্ত লামাসসাকুম-এর সঙ্গে: আয়েশা (রাঃ)-র ব্যাপারে তোমরা যে কথায় ডুবে গিয়েছিলে, তার জন্য মহা শাস্তি তোমাদের ছুঁয়ে ফেলত, সেই সময়ে, যখন তোমরা জিভে জিভে কথাটা লুফে নিচ্ছিলে। এ পাঠে ২৪:১৪ বলে কোন শাস্তি ঠেকিয়ে রাখা হয়েছিল, আর ২৪:১৫ বলে কোন মুহূর্তে সে শাস্তি পাওনা হয়েছিল। দুটি আয়াত মিলে যেন একটিই বাক্য।"
          },
          {
            "en": "What follows is a short indictment in three clauses: you received it with your tongues, you said with your mouths what you had no knowledge of, and you reckoned it light. None of the three describes inventing the lie. Those who came with it were named in 24:11, with the one who took the greater share. This verse turns to everyone else, those who heard and passed it on, and shows them what their part looked like from where Allah sees it.",
            "bn": "এরপর তিন অংশে ছোট্ট এক অভিযোগনামা। তোমরা জিভে জিভে তা লুফে নিয়েছিলে। যে বিষয়ে তোমাদের জ্ঞান ছিল না, তা মুখে বলছিলে। আর তোমরা একে হালকা ভেবেছিলে। তিনটির একটিও মিথ্যা বানানোর বর্ণনা নয়। যারা অপবাদ নিয়ে এসেছিল, তাদের কথা ২৪:১১ আয়াতে এসে গেছে, যে এর বড় অংশের দায় নিয়েছিল তার কথাও। এ আয়াত ফিরেছে বাকি সবার দিকে, যারা শুনেছিল আর অন্যকে শুনিয়েছিল। আল্লাহ যেখান থেকে দেখেন, সেখান থেকে তাদের ভূমিকা কেমন দেখায়, আয়াত তা-ই তাদের সামনে মেলে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "From Tongue to Tongue",
          "bn": "এক জিভ থেকে আরেক জিভে"
        },
        "p": [
          {
            "en": "Talaqqawnahu, in the reading of the mushaf, comes from talaqqi, receiving something from someone. At-Tabari explains it: you received the lie that the band of slanderers brought, accepted it, and related it one from another, as one says, I received these words from so-and-so, meaning I took them from him. Mujahid, in both chains at-Tabari gives, says only this: you related it one from another. Ibn Kathir has the same gloss from Mujahid and Saʿid ibn Jubayr, and al-Baghawi from Mujahid and Muqatil.",
            "bn": "মুসহাফের পাঠে শব্দটি তালাক্কাওনাহু, এসেছে তালাক্কী থেকে, অর্থাৎ কারও কাছ থেকে কিছু গ্রহণ করা। তাবারী ব্যাখ্যা করেন: অপবাদকারী দলটি যে মিথ্যা নিয়ে এসেছিল, তোমরা তা গ্রহণ করেছিলে, মেনে নিয়েছিলে, আর একজন আরেকজনের কাছ থেকে বর্ণনা করছিলে। লোকে যেমন বলে, এ কথা আমি অমুকের কাছ থেকে পেয়েছি, মানে তার কাছ থেকে নিয়েছি। তাবারী মুজাহিদের দুটি সনদ আনেন, আর দুটিতেই তাঁর কথা এটুকুই: তোমরা একে অন্যের কাছ থেকে তা বর্ণনা করছিলে। ইবন কাসীর একই ব্যাখ্যা আনেন মুজাহিদ ও সাঈদ ইবন জুবাইরের সূত্রে, বাগাভী আনেন মুজাহিদ ও মুকাতিলের সূত্রে।"
          },
          {
            "en": "The commentators then picture the scene. At-Tabari reports that a man among them would meet another and say: has such and such about ʿĀʾishah not reached you? He did it, at-Tabari adds, to spread the indecency about her. Al-Baghawi gives al-Kalbi's version: a man meets a man and says, I have heard such and such. Ibn Kathir supplies the voices: this one says, I heard it from so-and-so; so-and-so said such a thing; some of them mentioned such a thing.",
            "bn": "এরপর তাফসীরকারেরা দৃশ্যটা চোখের সামনে আনেন। তাবারী বর্ণনা করেন, তাদের একজন আরেকজনের সঙ্গে দেখা হলে বলত: আয়েশার ব্যাপারে অমুক অমুক কথা কি তোমার কানে আসেনি? তাবারী যোগ করেন, এভাবে সে তাঁর নামে অশ্লীলতার কথা ছড়িয়ে দিতে চাইত। বাগাভী আনেন কালবীর বর্ণনা: একজন আরেকজনের দেখা পেয়ে বলে, আমি এমন এমন শুনেছি। ইবন কাসীর যেন কণ্ঠগুলোই শুনিয়ে দেন। কেউ বলে, আমি অমুকের কাছে শুনেছি। অমুক এমন বলেছে। ওদের কেউ কেউ এমন কথা তুলেছে।"
          },
          {
            "en": "Al-Baghawi relays az-Zajjaj: one of you throws it to another. As-Sa'di uses a sharper verb, talaqqafunahu, you snatch it up, adding that they drew the talk out of one another. The Muyassar pairs the same snatching with passing it from mouth to mouth. Ma'arif al-Qur'an takes the word as asking one another and repeating before others, here meaning to repeat hearsay without probe and proof. And the verse says tongues, where news is usually received by the ears.",
            "bn": "বাগাভী যাজ্জাজের কথা আনেন: তোমাদের একজন আরেকজনের দিকে তা ছুড়ে দিচ্ছিলে। সা'দী আরও তীক্ষ্ণ ক্রিয়া বেছে নেন, তালাক্কাফূনাহু, অর্থাৎ তোমরা তা লুফে নিচ্ছিলে। সঙ্গে বলেন, তারা একে অন্যের কাছ থেকে কথাটা খুঁচিয়ে বের করছিল। মুয়াসসার এই লুফে নেওয়ার পাশে রাখে মুখে মুখে ছড়িয়ে দেওয়ার কথা। মাআরিফুল কুরআনের মতে শব্দটির অর্থ একে অন্যকে জিজ্ঞেস করা আর অন্যদের সামনে আবার বলা, এখানে যাচাই আর প্রমাণ ছাড়াই শোনা কথা আওড়ানো। আর খেয়াল করুন, আয়াত বলছে জিভের কথা, অথচ খবর সাধারণত গ্রহণ করে কান।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reading She Recited",
          "bn": "যে পাঠ তিনি পড়তেন"
        },
        "p": [
          {
            "en": "ʿĀʾishah (RA) recited the words differently. Al-Bukhari records from Ibn Abi Mulaykah that she \"used to recite idh taliqunahu bi-alsinatikum and say: al-walq is lying.\" Ibn Abi Mulaykah added: \"And she knew that better than others, because it was revealed about her\" (our translation). That is Sahih al-Bukhari 4144; a second entry, 4752, has him say only that he heard her recite it so. Ibn Kathir cites the report as being in Sahih al-Bukhari, and at-Tabari gives it with his own chains through Ibn Abi Mulaykah.",
            "bn": "আয়েশা (রাঃ) শব্দগুলো পড়তেন অন্যভাবে। ইবন আবী মুলাইকার সূত্রে আল-বুখারী বর্ণনা করেন, তিনি \"পড়তেন ইয তালিকূনাহু বিআলসিনাতিকুম, আর বলতেন: আল-ওয়ালক মানে মিথ্যা বলা।\" ইবন আবী মুলাইকা যোগ করেন: \"আর অন্যদের চেয়ে তিনি এ বিষয়ে বেশি জানতেন, কারণ এটা তাঁকে নিয়েই নাযিল হয়েছিল\" (আমাদের অনুবাদ)। এটি সহীহ বুখারীর ৪১৪৪ নম্বর বর্ণনা। আরেকটি বর্ণনায়, ৪৭৫২ নম্বরে, তিনি শুধু বলেন, তাঁকে এভাবে পড়তে শুনেছেন। ইবন কাসীর বর্ণনাটি সহীহ বুখারীর বলে উল্লেখ করেন। তাবারী ইবন আবী মুলাইকা পর্যন্ত নিজের সনদে বর্ণনাটি আনেন।"
          },
          {
            "en": "In her reading the verb is not talaqqa, to receive, but walaqa, and at-Tabari explains what she meant by it: when you persisted in your lie against her and your slander with your tongues, as one says walaqa fulanun fi s-sayr, so-and-so pressed on in his journey. Ibn Kathir gives the same sense: the lie whose teller keeps on with it. Al-Baghawi notes the reading in a line, from walq, which is lying. Al-Qurtubi gives it to Ibn Yaʿmar and ʿĀʾishah (RA), adding that they knew this matter best.",
            "bn": "তাঁর পাঠে ক্রিয়াটি তালাক্কা, অর্থাৎ গ্রহণ করা, নয়। ক্রিয়াটি ওয়ালাকা। তাবারী ব্যাখ্যা করেন তিনি কী বোঝাতে চেয়েছেন: যখন তোমরা তাঁর বিরুদ্ধে নিজেদের মিথ্যায় আর অপবাদে জিভ চালিয়ে যাচ্ছিলে, থামছিলে না। আরবরা বলে, ওয়ালাকা ফুলানুন ফিস-সাইর, অমুক পথ চলায় লেগে রইল, থামল না। ইবন কাসীরও একই অর্থ দেন: এমন মিথ্যা, যা বলনেওয়ালা বলেই চলে। বাগাভী এক লাইনে পাঠটি উল্লেখ করেন, ওয়ালক থেকে, যার অর্থ মিথ্যা। কুরতুবী পাঠটি ইবন ইয়া'মার ও আয়েশা (রাঃ)-র বলে জানান, আর যোগ করেন, এ বিষয়ে তাঁরাই সবচেয়ে বেশি জানতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Reading the Cities Kept",
          "bn": "শহরের কারিরা যে পাঠ রাখলেন"
        },
        "p": [
          {
            "en": "There was a third wording. At-Tabari reports that in the reading of Ubayy it was tatalaqqawnahu, with two letters ta, and al-Qurtubi gives the same to Ubayy and Ibn Masʿud. At-Tabari adds that this is the reading of the cities in substance, except that they recite it with a single ta, because that is how it stands in their copies. Al-Qurtubi lists further variants, among them one from Muhammad ibn as-Samayfaʿ, tulqunahu, from ilqaʾ, casting, which he calls a clear reading.",
            "bn": "আরও একটি পাঠ ছিল। তাবারী জানান, উবাইয়ের পাঠে শব্দটি ছিল তাতালাক্কাওনাহু, দুটি তা অক্ষর দিয়ে। কুরতুবীও উবাই ও ইবন মাসঊদের নামে একই পাঠ আনেন। তাবারী যোগ করেন, শহরগুলোর পাঠও মর্মে এটিই। তফাত শুধু এই যে তাঁরা পড়েন একটি তা দিয়ে, কারণ তাঁদের মুসহাফে শব্দটি সেভাবেই লেখা। কুরতুবী আরও কয়েকটি পাঠ তুলে ধরেন। তার একটি মুহাম্মাদ ইবন আস-সামাইফা'র, তুলকূনাহু, ইলকা অর্থাৎ ছুড়ে দেওয়া থেকে। কুরতুবী একে স্পষ্ট পাঠ বলেন।"
          },
          {
            "en": "On how to weigh the readings, two commentators part ways. At-Tabari, after explaining ʿĀʾishah's (RA) reading at length, writes: the reading I do not permit anything other than is idh talaqqawnahu, the reading of the cities, because the authorities among the reciters agree on it. Ibn Kathir ranks rather than excludes. The first reading, he says, is better known and the majority hold to it, but the second is narrated from the Mother of the Believers, ʿĀʾishah (RA).",
            "bn": "পাঠগুলোর ওজন কীভাবে করা হবে, এ প্রশ্নে দুই তাফসীরকারের পথ আলাদা। আয়েশা (রাঃ)-র পাঠ বিস্তারিত ব্যাখ্যা করার পর তাবারী লেখেন: ইয তালাক্কাওনাহু ছাড়া অন্য কোনো পাঠ আমি বৈধ মনে করি না। এটিই শহরগুলোর পাঠ, কারণ কারিদের মধ্যে যাঁদের কথা প্রমাণ, তাঁরা এ পাঠে একমত। ইবন কাসীর কোনো পাঠ বাদ দেন না, ক্রম সাজান। তাঁর কথায়, প্রথম পাঠটি বেশি প্রসিদ্ধ, অধিকাংশ আলেম এর উপর। তবে দ্বিতীয় পাঠটি উম্মুল মু'মিনীন আয়েশা (রাঃ) থেকে বর্ণিত।"
          },
          {
            "en": "The difference stands as each of them states it. At-Tabari will recite by the mushaf's reading alone; Ibn Kathir puts the mushaf's reading first and keeps hers in view as a narrated reading. Neither takes anything from the verse's sense. Whether the tongues were receiving the lie or pressing on in it, they were doing what the next clause names.",
            "bn": "মতপার্থক্যটা থাকুক যেভাবে তাঁরা নিজেরা বলেছেন। তাবারী তিলাওয়াতে মুসহাফের পাঠ ছাড়া আর কিছু নেবেন না। ইবন কাসীর মুসহাফের পাঠকে আগে রাখেন, আর আয়েশা (রাঃ)-র পাঠকে বর্ণিত পাঠ হিসেবে সামনে রাখেন। দুজনের কেউই আয়াতের অর্থ থেকে কিছু কমান না। জিভগুলো মিথ্যাটা গ্রহণ করছিল, নাকি তাতে লেগে ছিল, যেটাই হোক, তারা সেটাই করছিল যার নাম পরের অংশে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said With the Mouth Alone",
          "bn": "শুধু মুখের কথা"
        },
        "p": [
          {
            "en": "Wa-taquluna bi-afwahikum: and you said with your mouths. All speech comes from the mouth, so why name it? Al-Qurtubi answers in three words: mubalaghah, ilzam, taʾkid, intensifying, binding it on them, and emphasis. The phrase is there to fasten the act on the speakers. At-Tabari then supplies what was said: you were saying, we heard that ʿĀʾishah did such and such, while you knew neither the reality of it nor whether it was sound.",
            "bn": "ওয়া তাকূলূনা বিআফওয়াহিকুম: আর তোমরা মুখে বলছিলে। কথা তো মুখ দিয়েই বলা হয়, তাহলে মুখের নাম নেওয়া কেন? কুরতুবী উত্তর দেন তিনটি শব্দে: মুবালাগা, ইলযাম, তা'কীদ। অর্থাৎ জোর বাড়ানো, দায়টা তাদের ঘাড়ে বেঁধে দেওয়া, আর কথাটা পাকা করা। শব্দগুলো আছে কাজটা বক্তাদের সঙ্গেই এঁটে দিতে। এরপর তাবারী জানান কী বলা হচ্ছিল। তোমরা বলছিলে, আমরা শুনেছি আয়েশা এমন এমন করেছেন। অথচ ব্যাপারটার আসল রূপ কী, বা তা আদৌ ঠিক কি না, তোমরা কিছুই জানতে না।"
          },
          {
            "en": "Ibn Kathir's gloss is shorter: you say what you do not know. As-Sa'di finds two forbidden things in the clause, and the Muyassar names the same two: speaking falsehood, and speaking without knowledge. They are distinct faults, and here they met in a single sentence. What should have been said instead comes in 24:16: why, when you heard it, did you not say, it is not for us to speak of this? The remedy the passage gives is not better information but declining to speak.",
            "bn": "ইবন কাসীরের ব্যাখ্যা আরও ছোট: তোমরা এমন কথা বলো যা জানো না। সা'দী এই অংশে দুটি নিষিদ্ধ কাজ দেখেন, মুয়াসসারও ঠিক ওই দুটির নাম নেয়: বাতিল কথা বলা, আর না জেনে কথা বলা। দুটি আলাদা দোষ, আর এখানে দুটোই এক বাক্যে এসে মিলেছে। এর বদলে কী বলা উচিত ছিল, তা আসছে ২৪:১৬ আয়াতে: তোমরা যখন এটা শুনলে, কেন বললে না, এ নিয়ে কথা বলা আমাদের কাজ নয়? অধ্যায়টি যে প্রতিকার দেয়, তা আরও খবর জোগাড় করা নয়। প্রতিকার হলো মুখ না খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted Light, Weighed Heavy",
          "bn": "নিজের চোখে হালকা, আল্লাহর কাছে ভারী"
        },
        "p": [
          {
            "en": "Wa-tahsabunahu hayyinan: and you reckoned it light. Al-Qurtubi says the pronoun refers to the talk, the plunging into it and the broadcasting of it. What they thought light, then, was their own part. At-Tabari spells out the thought: you supposed that your saying it, relating it with your tongues and taking it one from another, was easy and simple, with no sin on you in it and no harm. Al-Baghawi and al-Qurtubi gloss it the same way: a slight thing, with no sin attaching.",
            "bn": "ওয়া তাহসাবূনাহু হাইয়িনান: আর তোমরা একে হালকা ভেবেছিলে। কুরতুবী বলেন, সর্বনামটি ফিরেছে কথাটার দিকে, তাতে ডুবে যাওয়া আর তা রটিয়ে দেওয়ার দিকে। তাহলে যা তারা হালকা ভেবেছিল, তা তাদের নিজেদের ভূমিকা। তাবারী ভাবনাটা খুলে বলেন। তোমরা ধরে নিয়েছিলে, কথাটা বলা, জিভে জিভে বর্ণনা করা, একজনের কাছ থেকে আরেকজনের নেওয়া, এসব সহজ ব্যাপার, এতে তোমাদের কোনো গুনাহ নেই, কোনো দোষ নেই। বাগাভী ও কুরতুবীর ব্যাখ্যাও একই: সামান্য ব্যাপার, যাতে কোনো গুনাহ লাগে না।"
          },
          {
            "en": "Wa-huwa ʿinda Allahi ʿazim: while with Allah it was immense. At-Tabari gives the reason in one clause: because by it you were hurting the Messenger of Allah ﷺ and his wife. Al-Qurtubi and al-Baghawi place the weight in the burden of sin, fi l-wizr. The verse sets two scales side by side, the speakers' and Allah's, and does not ask which of them the crowd agreed on. Only one of them would be used.",
            "bn": "ওয়া হুয়া ইন্দাল্লাহি আযীম: অথচ আল্লাহর কাছে তা ছিল গুরুতর। তাবারী কারণটা বলেন এক বাক্যে: কারণ এর মাধ্যমে তোমরা আল্লাহর রাসূল ﷺ আর তাঁর স্ত্রীকে কষ্ট দিচ্ছিলে। কুরতুবী ও বাগাভী ভারটা দেখেন গুনাহের বোঝায়, ফিল-উইযর। আয়াত পাশাপাশি দুটি দাঁড়িপাল্লা রাখে, একটি বক্তাদের, একটি আল্লাহর। লোকজন কোনটায় একমত হয়েছিল, সে প্রশ্ন আয়াত তোলে না। ওজন হবে কেবল একটিতে।"
          },
          {
            "en": "Ibn Kathir reasons from the person the words touched. Even had she not been the wife of the Prophet ﷺ, he says, it would not have been a light thing; how then, when she is the wife of the unlettered Prophet, the Seal of the Prophets? It is immense with Allah, he writes, that such things be said of His Messenger's wife, for Allah is jealous over this, and He would not ordain such a thing for the wife of any of His prophets. That is his argument; the verse itself states the weighing.",
            "bn": "ইবন কাসীর যুক্তি টানেন সেই মানুষটির দিক থেকে, যাঁকে নিয়ে কথাগুলো বলা হয়েছিল। তাঁর কথায়, তিনি নবী ﷺ-এর স্ত্রী না হলেও ব্যাপারটা হালকা হতো না। তাহলে কেমন হয়, যখন তিনি উম্মী নবীর স্ত্রী, যিনি নবীদের মোহর? তিনি লেখেন, আল্লাহর রাসূলের স্ত্রী সম্পর্কে এমন কথা বলা আল্লাহর কাছে গুরুতর। কারণ এ ব্যাপারে আল্লাহর আত্মমর্যাদাবোধ আছে, আর তাঁর কোনো নবীর স্ত্রীর জন্য তিনি এমন কিছু নির্ধারণ করেন না। এটি ইবন কাসীরের যুক্তি। আয়াত নিজে শুধু ওজনের কথাটা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Not Given Thought",
          "bn": "যে কথা মেপে বলা হয়নি"
        },
        "p": [
          {
            "en": "Under these closing words Ibn Kathir cites a hadith he places in the two Sahihs. Al-Bukhari's wording, from Abu Hurayrah, reports the Prophet ﷺ as saying: \"A slave (of Allah) may utter a word which pleases Allah without giving it much importance, and because of that Allah will raise him to degrees (of reward): a slave (of Allah) may utter a word (carelessly) which displeases Allah without thinking of its gravity and because of that he will be thrown into the Hell-Fire.\" (Sahih al-Bukhari 6478)",
            "bn": "আয়াতের এই শেষ কথাগুলোর নিচে ইবন কাসীর একটি হাদীস আনেন, যা তাঁর ভাষায় দুই সহীহ গ্রন্থে আছে। আবূ হুরায়রা (রাঃ)-র সূত্রে আল-বুখারীর ভাষ্যে নবী ﷺ বলেছেন: \"বান্দা কখনো আল্লাহর সন্তুষ্টির এমন কথা বলে, যাকে সে তেমন গুরুত্ব দেয় না, অথচ তার কারণে আল্লাহ তার মর্যাদা অনেক ধাপ উঁচু করে দেন। আর বান্দা কখনো আল্লাহর অসন্তুষ্টির এমন কথা বলে, যাকে সে তেমন গুরুত্ব দেয় না, অথচ তার কারণে সে জাহান্নামে গিয়ে পড়ে।\" (সহীহ বুখারী ৬৪৭৮)"
          },
          {
            "en": "Ibn Kathir's own wording adds a measure: farther than what lies between heaven and earth. In the entries we checked the measure differs. Al-Bukhari (6477) and Muslim (2988) speak of the distance of the east, Muslim adding and the west. The hadith is general; Ibn Kathir brings it here, but it is not reported as said about this verse. Its point and the verse's point still meet: the speaker did not weigh the word, and the word was weighed regardless.",
            "bn": "ইবন কাসীরের উদ্ধৃত ভাষ্যে একটি মাপও আছে: আসমান আর জমিনের মাঝের দূরত্বের চেয়েও দূরে। আমরা যে বর্ণনাগুলো মিলিয়ে দেখেছি, সেগুলোতে মাপটা আলাদা। আল-বুখারী (৬৪৭৭) ও মুসলিম (২৯৮৮) পূর্ব দিকের দূরত্বের কথা বলেন, মুসলিমে সঙ্গে পশ্চিমও আছে। হাদীসটি সাধারণ। ইবন কাসীর একে এখানে এনেছেন, কিন্তু এ আয়াত প্রসঙ্গে বলা হয়েছে বলে বর্ণিত নয়। তবু হাদীসের বক্তব্য আর আয়াতের বক্তব্য এক জায়গায় মেলে। বক্তা কথাটা মেপে দেখেনি, কিন্তু কথাটার ওজন ঠিকই মাপা হয়েছে।"
          },
          {
            "en": "Al-Qurtubi makes a different comparison. Counted it light, he says, is like the Prophet's ﷺ words in the hadith of the two graves: they are being punished, and not for something great, meaning great in your estimation. Al-Bukhari records that hadith (216) from Ibn ʿAbbas, and in it the Prophet ﷺ at once goes on to say that it was indeed great, and names the two faults: one did not guard himself from his urine, and the other went about with tale-bearing. That hadith too is general, not spoken about this verse.",
            "bn": "কুরতুবী আরেকটি তুলনা আনেন। তাঁর মতে, হালকা ভেবেছিলে কথাটি দুই কবরের হাদীসে নবী ﷺ-এর কথার মতো: তাদের শাস্তি হচ্ছে, অথচ কোনো বড় কারণে নয়, অর্থাৎ তোমাদের চোখে বড় নয়। আল-বুখারী ইবন আব্বাস (রাঃ)-র সূত্রে হাদীসটি বর্ণনা করেছেন (২১৬)। সেখানে নবী ﷺ সঙ্গে সঙ্গেই বলেন, হ্যাঁ, কারণটা বড়ই, আর দুটি দোষের নাম নেন। একজন পেশাব থেকে নিজেকে বাঁচিয়ে চলত না, আরেকজন চোগলখুরি করে বেড়াত। এ হাদীসটিও সাধারণ, এ আয়াত প্রসঙ্গে বলা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Lightness Doubles the Sin",
          "bn": "হালকা ভাবলে গুনাহ বাড়ে"
        },
        "p": [
          {
            "en": "As-Sa'di draws from counted it light the reason some took part at all. Because they thought it light, he says, some of the believers ventured into it, those who repented of it and were purified after that. The rumour did not travel only through people of ill will. On his reading it also passed through believers, carried by how small it seemed. His mention of their repentance matters as well: the verse rebukes people who had a road back, and who took it.",
            "bn": "হালকা ভেবেছিলে কথাটি থেকে সা'দী বের করেন, কেউ কেউ কেন এতে জড়িয়েছিল। তাঁর কথায়, হালকা ভেবেছিল বলেই মু'মিনদের কেউ কেউ এতে পা বাড়িয়েছিল, যারা পরে এ থেকে তওবা করেছিল আর পবিত্র হয়েছিল। গুজবটা শুধু মন্দ নিয়তের লোকদের মুখেই ঘোরেনি। সা'দীর পাঠে তা মু'মিনদের মুখেও ঘুরেছিল, ব্যাপারটা ছোট মনে হয়েছিল বলে। তাদের তওবার কথা তিনি যে আলাদা করে বলেন, সেটাও গুরুত্বপূর্ণ। আয়াত যাদের তিরস্কার করছে, তাদের সামনে ফেরার পথ খোলা ছিল, আর তারা সে পথে ফিরেও এসেছিল।"
          },
          {
            "en": "He then states the rule he finds here. In this, he says, is an eloquent rebuke against committing sins while making light of them, for a servant's reckoning a sin small does not help him in the least, and does not lighten its punishment. Rather it multiplies the sin and makes falling into it again easier. The Muyassar closes on the same note: in this is an eloquent rebuke against carelessness in spreading falsehood.",
            "bn": "এরপর তিনি এখান থেকে একটি নিয়ম বের করেন। তাঁর কথায়, এতে আছে কড়া সতর্কবাণী, যাতে কেউ গুনাহকে তুচ্ছ ভেবে তাতে জড়িয়ে না পড়ে। কারণ বান্দা গুনাহকে ছোট ভাবলে তাতে তার কোনো লাভ নেই, শাস্তিও তাতে একটুও কমে না। উল্টো গুনাহটা আরও বেড়ে যায়, আর আবার সেই গুনাহে জড়ানো তার জন্য সহজ হয়ে যায়। মুয়াসসারও শেষ করে একই সুরে: এতে আছে বাতিল কথা ছড়ানোয় গা-ছাড়া ভাবের বিরুদ্ধে কড়া সতর্কবাণী।"
          },
          {
            "en": "This verse belongs to the passage that cleared ʿĀʾishah (RA), and her innocence is settled by revelation; nothing here reopens it. The verse describes what particular people said at a particular time, believers among them who, as as-Sa'di says, repented and were purified. It licenses nothing against any living person or community, and no reviving of the charge. What it leaves the reader is a question about his own tongue, and the warning of 24:17 never to return to the like of it.",
            "bn": "এ আয়াত সেই অধ্যায়ের অংশ, যা আয়েশা (রাঃ)-কে নির্দোষ ঘোষণা করেছে। তাঁর নির্দোষিতা ওহি দিয়ে মীমাংসিত, এখানে কোনো কিছুই সে প্রশ্ন নতুন করে খোলে না। নির্দিষ্ট এক সময়ে নির্দিষ্ট কিছু মানুষ যা বলেছিল, আয়াত তারই বর্ণনা দেয়। সা'দী যেমন বলেন, তাদের মধ্যে মু'মিনরাও ছিল, যারা তওবা করে পবিত্র হয়েছিল। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না, পুরোনো অভিযোগ আবার তোলারও না। পাঠকের জন্য সে রেখে যায় নিজের জিভ নিয়ে একটি প্রশ্ন, আর ২৪:১৭ আয়াতের সতর্কবাণী: এমন কাজে আর কখনো ফিরে যেয়ো না।"
          }
        ]
      }
    ]
  },
  "24:17": {
    "sections": [
      {
        "h": {
          "en": "A Rebuke That Turns to Tomorrow",
          "bn": "তিরস্কার এবার সামনের দিকে"
        },
        "p": [
          {
            "en": "Ya'izukumu Allahu an ta'udu li-mithlihi abadan in kuntum mu'minin: Allah admonishes you never to return to the like of it, if you are believers. Nine Arabic words close a run of verses that opened at 24:11 with those who came with the ifk, the slander raised against ʿĀʾishah (RA). Allah Himself declared her innocence in these verses, 24:11 to 24:26, and that verdict stands behind every line here. The verses just before rebuked what had already been said: why did you not think well (24:12), why did you not say it is not for us to speak of this (24:16).",
            "bn": "ইয়াইযুকুমুল্লাহু আন তাঊদূ লিমিসলিহী আবাদান ইন কুনতুম মু'মিনীন: আল্লাহ তোমাদের উপদেশ দিচ্ছেন, তোমরা যেন আর কখনো এর মতো কিছুতে ফিরে না যাও, যদি তোমরা মুমিন হও। আরবিতে নয়টি শব্দ। এগুলো দিয়ে শেষ হচ্ছে সেই আয়াতের ধারা, যা ২৪:১১-এ শুরু হয়েছিল ইফক নিয়ে আসা লোকদের কথা দিয়ে। ইফক মানে আয়েশা (রাঃ)-এর নামে রটানো অপবাদ। এই আয়াতগুলোতে, ২৪:১১ থেকে ২৪:২৬ পর্যন্ত, আল্লাহ নিজেই তাঁর নির্দোষিতা ঘোষণা করেছেন, আর সেই রায় এখানকার প্রতিটি বাক্যের পেছনে দাঁড়িয়ে আছে। ঠিক আগের আয়াতগুলো তিরস্কার করেছে যা আগেই বলা হয়ে গেছে তার জন্য: কেন তোমরা ভালো ধারণা করলে না (২৪:১২), কেন বললে না, এ নিয়ে কথা বলা আমাদের কাজ নয় (২৪:১৬)।"
          },
          {
            "en": "This verse changes direction. Each rebuke before it looked back at a day that was over; this one looks ahead to every day that remains. At-Tabari names its addressees as the people he has just described: those who took up the lie with their tongues and said with their mouths what they had no knowledge of. The same community that faltered is now spoken to about its future. Allah did not cast them off. He counselled them.",
            "bn": "এই আয়াতে দিক বদলায়। আগের প্রতিটি তিরস্কার তাকিয়ে ছিল পেছনে, পার হয়ে যাওয়া একটা দিনের দিকে। এটি তাকায় সামনে, বাকি সব দিনের দিকে। তাবারী এর সম্বোধিতদের চিনিয়ে দেন সেই লোক হিসেবেই, যাদের কথা তিনি এইমাত্র বলেছেন: যারা জিহ্বায় মিথ্যাটা তুলে নিয়েছিল, আর মুখে এমন কথা বলেছিল যার কোনো জ্ঞান তাদের ছিল না। যে সমাজ হোঁচট খেয়েছিল, তাদেরকেই এখন তাদের ভবিষ্যৎ নিয়ে বলা হচ্ছে। আল্লাহ তাদের ছুড়ে ফেলেননি, নসিহত করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Counsel That Carries a Ban",
          "bn": "নিষেধের জোর নিয়ে নসিহত"
        },
        "p": [
          {
            "en": "The verb ya'izu comes from wa'z, admonition, and the commentators gloss it with a cluster of near-synonyms whose shades matter. At-Tabari: Allah reminds you and forbids you by the verses of His Book. The Muyassar keeps the same pair, reminds and forbids. Al-Baghawi sets two early glosses side by side: Ibn ʿAbbas (RA) said, Allah makes it unlawful for you, and Mujahid said, Allah forbids you. On each of these readings the counsel carries the weight of a command.",
            "bn": "ইয়াইযু ক্রিয়াটি এসেছে ওয়া'য থেকে, যার অর্থ উপদেশ। তাফসীরকারেরা একে ব্যাখ্যা করেন কাছাকাছি অর্থের কয়েকটি শব্দে, আর সেগুলোর সূক্ষ্ম পার্থক্যটা গুরুত্বপূর্ণ। তাবারী বলেন: আল্লাহ তাঁর কিতাবের আয়াত দিয়ে তোমাদের স্মরণ করিয়ে দিচ্ছেন এবং নিষেধ করছেন। মুয়াসসারও এই জোড়াই রাখে: স্মরণ করানো আর নিষেধ। বাগাভী পাশাপাশি রাখেন প্রথম যুগের দুটি ব্যাখ্যা। ইবন আব্বাস (রাঃ) বলেছেন, আল্লাহ তোমাদের জন্য এটা হারাম করছেন। মুজাহিদ বলেছেন, আল্লাহ তোমাদের নিষেধ করছেন। যে ব্যাখ্যাই ধরুন, এই নসিহতের ওজন হুকুমের সমান।"
          },
          {
            "en": "Ibn Kathir sharpens the edge. He reads ya'izukum as Allah forbidding you while threatening, mutawa'idan, that anything resembling this should ever come from you. This admonition is no gentle suggestion to be weighed and set aside. As-Sa'di turns to the other face of the word: Allah admonishes you and gives you sincere advice, and how excellent are the admonitions and counsels of our Lord. He quotes another verse that uses the same verb, inna Allaha ni'imma ya'izukum bihi, excellent is that with which Allah admonishes you (4:58).",
            "bn": "ইবন কাসীর কথাটা আরও ধারালো করেন। তাঁর পাঠে ইয়াইযুকুম মানে আল্লাহ তোমাদের নিষেধ করছেন, আর সেই সঙ্গে হুঁশিয়ার করছেন (মুতাওয়াইদান), যেন এর মতো কিছু তোমাদের কাছ থেকে আর কখনো না ঘটে। এ উপদেশ তাই এমন কোনো নরম পরামর্শ নয়, যা ভেবে দেখে পাশে সরিয়ে রাখা যায়। সা'দী শব্দটির অন্য পিঠটা দেখান: আল্লাহ তোমাদের উপদেশ দিচ্ছেন, আন্তরিক নসিহত করছেন, আর আমাদের রবের উপদেশ ও নসিহত কতই না উত্তম। তিনি একই ক্রিয়া আছে এমন আরেকটি আয়াত উদ্ধৃত করেন: ইন্নাল্লাহা নি'ইম্মা ইয়াইযুকুম বিহী, আল্লাহ তোমাদের যে উপদেশ দেন তা কতই না উত্তম (৪:৫৮)।"
          },
          {
            "en": "From this as-Sa'di draws a duty. Such counsel, he says, must be met with acceptance and compliance, with surrender, and with thanks to Allah for what He has made clear to us. Ibn Kathir hears the warning inside the counsel; as-Sa'di hears the kindness inside the warning. A listener who catches only one of them has heard half of the word.",
            "bn": "সা'দী এখান থেকে একটা দায়িত্ব বের করেন। তাঁর কথায়, এমন নসিহতের জবাব হবে কবুল করা আর মেনে নেওয়া, আত্মসমর্পণ, আর আল্লাহ আমাদের জন্য যা স্পষ্ট করেছেন তার জন্য তাঁর শোকর। ইবন কাসীর নসিহতের ভেতরে হুঁশিয়ারিটা শোনেন, সা'দী হুঁশিয়ারির ভেতরে মমতাটা। যে শ্রোতা কেবল একটা শোনে, সে শব্দটার অর্ধেক শুনেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of Dislike That You Return",
          "bn": "ফিরে যাওয়া তাঁর অপছন্দ বলে"
        },
        "p": [
          {
            "en": "Al-Qurtubi pauses on the grammar of an ta'udu, that you return. The particle an, he says, stands as a maf'ul min ajlihi, an object of purpose, and he supplies the word to be understood: karahiyata an, out of dislike that, or something like it. Read that way, the sentence does not merely say that Allah warns you about returning. It says He warns you because He dislikes that you should return. The prohibition carries its reason inside it, and the reason is Allah's own displeasure.",
            "bn": "আন তাঊদূ, অর্থাৎ তোমরা যেন ফিরে না যাও, এর ব্যাকরণে কুরতুবী একটু থামেন। তিনি বলেন, এখানে আন অব্যয়টি মাফউল লি-আজলিহী, মানে উদ্দেশ্য বা কারণ বোঝানো কর্ম। উহ্য শব্দটাও তিনি বসিয়ে দেন: কারাহিয়াতা আন, অর্থাৎ ফিরে যাওয়া অপছন্দ বলে, কিংবা এ ধরনের কিছু। এভাবে পড়লে বাক্যটা শুধু এটুকু বলে না যে আল্লাহ ফিরে যাওয়ার ব্যাপারে সতর্ক করছেন। বলে, তিনি সতর্ক করছেন কারণ তোমাদের ফিরে যাওয়া তিনি অপছন্দ করেন। নিষেধের ভেতরেই তার কারণ গাঁথা, আর সেই কারণ আল্লাহর নিজের অসন্তুষ্টি।"
          },
          {
            "en": "Then comes abadan, ever. Ibn Kathir glosses the phrase as anything resembling this, ever, and adds the time it governs: fima yustaqbal, in what is yet to come. The word shuts every door at once. There is no second time and no season for the old story. At-Tabari places abadan at the very end of his account of the deed, after the words what you had no knowledge of, so that the never is welded to the deed he has just spelled out.",
            "bn": "তারপর আসে আবাদান, কখনো। ইবন কাসীর বাক্যাংশটির ব্যাখ্যা দেন এভাবে: এর মতো কোনো কিছু, কখনো। সঙ্গে জুড়ে দেন এর সময়সীমা: ফীমা ইউসতাকবাল, অর্থাৎ যা সামনে আসছে তাতে। এই একটা শব্দ সব দরজা একসঙ্গে বন্ধ করে দেয়। দ্বিতীয়বার বলে কিছু নেই, পুরোনো কাহিনি আবার বলার কোনো মৌসুমও নেই। তাবারী আবাদান শব্দটি রাখেন তাঁর বর্ণনার একেবারে শেষে, যে কথার জ্ঞান তোমাদের ছিল না, ঠিক তার পরে। ফলে কখনো-না কথাটা জুড়ে যায় তাঁর এইমাত্র খুলে বলা কাজটির সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "How Wide Is Its Like",
          "bn": "এর মতো কতদূর পর্যন্ত"
        },
        "p": [
          {
            "en": "Li-mithlihi, to the like of it. What exactly is the it? Here the commentators part ways. At-Tabari reads it closely: the like of your deed in the matter of ʿĀʾishah (RA), your taking up with your tongues the falsehood told about her, and your saying with your mouths what you had no knowledge of. The Muyassar widens the frame a little, to the like of this act of false accusation, al-ittiham al-kadhib, without tying it to one name.",
            "bn": "লিমিসলিহী, এর মতো কিছুতে। কিন্তু এই এর বলতে ঠিক কী? এখানে তাফসীরকারদের পথ আলাদা হয়ে যায়। তাবারী পড়েন কাছ থেকে: আয়েশা (রাঃ)-এর ব্যাপারে তোমরা যা করেছিলে তার মতো কিছু। অর্থাৎ তাঁর নামে রটানো মিথ্যাটা জিহ্বায় তুলে নেওয়া, আর মুখে এমন কথা বলা যার কোনো জ্ঞান তোমাদের ছিল না। মুয়াসসার পরিধিটা একটু বাড়ায়: এই মিথ্যা অভিযোগের (আল-ইত্তিহামুল কাযিব) মতো কোনো কাজ। কোনো একজনের নামের সঙ্গে সে কথাটা বেঁধে দেয় না।"
          },
          {
            "en": "As-Sa'di widens it further. Mithlihi, he says, means its counterpart: accusing the believers of immoral conduct, ramy al-mu'minin bil-fujur. On his reading the verse guards every believer's honour. Al-Qurtubi moves the other way and narrows it. Its like, he argues, can only be the same saying about the very person spoken of, or about someone of her rank among the wives of the Prophet ﷺ, because of the harm such words do to the Messenger of Allah ﷺ in his honour and his family.",
            "bn": "সা'দী আরও বাড়ান। তাঁর মতে মিসলিহী মানে এর সমতুল্য কিছু: মুমিনদের উপর অশ্লীলতার অপবাদ চাপানো (রামইউল মু'মিনীনা বিল-ফুজূর)। এভাবে পড়লে আয়াতটি প্রত্যেক মুমিনের সম্মান পাহারা দেয়। কুরতুবী চলেন উল্টো দিকে, পরিধি ছোট করে আনেন। তাঁর যুক্তি, এর মতো বলতে বোঝাতে পারে কেবল ঠিক সেই মানুষটির ব্যাপারে একই কথা, অথবা নবী ﷺ-এর স্ত্রীদের মধ্যে তাঁর মর্যাদার কারও ব্যাপারে। কারণ এমন কথা আল্লাহর রাসূল ﷺ-কে তাঁর সম্মান ও পরিবারের ব্যাপারে কষ্ট দেয়।"
          },
          {
            "en": "The difference is real, and it is worth keeping open rather than settling. As-Sa'di reads the verse as a standing protection for the good name of every believer. Al-Qurtubi reads it as a protection drawn around the household of the Prophet ﷺ in particular. Both readings agree on the core that no one disputes: what was said about ʿĀʾishah (RA) may never be said again.",
            "bn": "পার্থক্যটা সত্যিকারের, আর একে মীমাংসা না করে খোলা রাখাই ভালো। সা'দী আয়াতটিকে দেখেন প্রত্যেক মুমিনের সুনামের স্থায়ী রক্ষাকবচ হিসেবে। কুরতুবী দেখেন বিশেষ করে নবী ﷺ-এর পরিবারকে ঘিরে টানা এক সুরক্ষা হিসেবে। মূল কথায় দুই পাঠই একমত, যা নিয়ে কারও দ্বিমত নেই: আয়েশা (রাঃ)-এর ব্যাপারে যা বলা হয়েছিল, তা আর কখনো বলা যাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "If You Are Believers",
          "bn": "যদি তোমরা মুমিন হও"
        },
        "p": [
          {
            "en": "In kuntum mu'minin, if you are believers. The condition is short, and each commentator hears a different weight in it. Ibn Kathir: if you believe in Allah and His law, and revere His Messenger ﷺ. Then he adds a sentence the verse itself does not spell out: as for one who is described by disbelief, his is another ruling. The counsel is spoken to believers, and it assumes that faith is the very thing that will make them listen to it.",
            "bn": "ইন কুনতুম মু'মিনীন, যদি তোমরা মুমিন হও। শর্তটা ছোট, আর প্রত্যেক তাফসীরকার এতে আলাদা ওজন শোনেন। ইবন কাসীর বলেন: যদি তোমরা আল্লাহ ও তাঁর শরীয়তে ঈমান রাখো, আর তাঁর রাসূল ﷺ-কে সম্মান করো। তারপর তিনি এমন একটা বাক্য যোগ করেন, যা আয়াত নিজে খুলে বলে না: আর যে কুফরে চিহ্নিত, তার হুকুম আলাদা। নসিহতটা মুমিনদের উদ্দেশে বলা। ধরে নেওয়া হচ্ছে, ঈমানই সেই জিনিস যা তাদের এ কথা শোনাবে।"
          },
          {
            "en": "At-Tabari reads the condition as a matter of response rather than of label: if you are people who take admonition from Allah's admonitions, follow His command, and stop at what He has forbidden you. Faith, for him, shows itself in being counselled. Al-Qurtubi calls the phrase tawqif wa-tawkid, a pointing-out and a strengthening, and gives an everyday parallel: as you might say, you ought to do such and such, if you are a man. The condition does not doubt the hearer's faith. It calls upon it.",
            "bn": "তাবারী শর্তটাকে দেখেন পরিচয়ের প্রশ্ন হিসেবে নয়, সাড়া দেওয়ার প্রশ্ন হিসেবে: যদি তোমরা এমন লোক হও, যারা আল্লাহর উপদেশ থেকে শিক্ষা নেয়, তাঁর আদেশ মানে, আর যা তিনি নিষেধ করেছেন তাতে থেমে যায়। তাঁর কাছে ঈমানের প্রকাশ নসিহত কবুল করার মধ্যেই। কুরতুবী বাক্যাংশটিকে বলেন তাওকীফ ওয়া তাওকীদ, অর্থাৎ বিষয়টার দিকে ইঙ্গিত করা আর তাকে জোরালো করা। রোজকার ভাষা থেকে একটা তুলনাও দেন, যেমন কাউকে বলা হয়: তুমি পুরুষ হলে তোমার এই কাজটা করা উচিত। শর্তটা শ্রোতার ঈমানে সন্দেহ করছে না, তাকে ডেকে জাগাচ্ছে।"
          },
          {
            "en": "As-Sa'di draws the general lesson in a single line. The verse shows, he says, that sincere faith prevents its holder from venturing upon what is forbidden. It is a restraint that acts on the tongue before the words leave it. If the slander could pass through a believing mouth a second time without a pause, then something in that faith was not doing the work faith is meant to do.",
            "bn": "সা'দী সাধারণ শিক্ষাটা এক লাইনে বলে দেন। তাঁর কথায়, আয়াতটি দেখায় যে খাঁটি ঈমান তার ধারককে হারামের দিকে পা বাড়াতে দেয় না। ঈমান তাঁর কাছে এক বাঁধন, যা কথা বেরোনোর আগেই জিহ্বার উপর কাজ করে। কোনো মুমিনের মুখ দিয়ে সেই অপবাদ যদি দ্বিতীয়বার বিনা দ্বিধায় বেরিয়ে যেতে পারে, তবে সেই ঈমানের ভেতরে কিছু একটা তার কাজ করছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Heart, Tongue, Then Time",
          "bn": "মন, জিহ্বা, তারপর সময়"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the abridged English of his comment on 24:16 to 24:18, heads the passage Further Discipline. It comes, he says, in addition to the command to think well of people: if something unbefitting is mentioned about good people, the believer should think well of them and feel towards them nothing but good. On glory be to You in 24:16 he adds, glory be to Allah that such a thing should be said about the wife of His Prophet and close Friend. Then comes this verse, which he reads as Allah forbidding and warning you against doing anything like this again.",
            "bn": "ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ২৪:১৬ থেকে ২৪:১৮ আয়াতের আলোচনার শিরোনাম: আরও শিষ্টাচার। তিনি বলেন, মানুষ সম্পর্কে ভালো ধারণা রাখার আদেশের পর এ হলো বাড়তি শিক্ষা। ভালো মানুষদের ব্যাপারে অনুচিত কিছু বলা হলে তাদের সম্পর্কে ভালো ধারণাই রাখতে হবে, মনে তাদের প্রতি ভালো ছাড়া আর কিছু রাখা যাবে না। ২৪:১৬ আয়াতের সুবহানাকা কথাটির ব্যাখ্যায় তিনি যোগ করেন: আল্লাহ পবিত্র, তাঁর নবী ও অন্তরঙ্গ বন্ধুর স্ত্রী সম্পর্কে এমন কথা বলা হবে, তা থেকে। তারপর আসে এই আয়াত। তাঁর পাঠে, আল্লাহ তোমাদের নিষেধ করছেন এবং সতর্ক করছেন, যেন এমন কিছু আর কখনো না করো।"
          },
          {
            "en": "Read in that order, the verses teach in steps. First the heart: think well (24:12). Then the tongue: it is not for us to speak of this (24:16). Then time itself: never return to the like of it. Al-Qurtubi's opening words on the verse point the same way. Allah admonished them, he says, about returning to the like of this hala, this state. The word is wider than a single sentence; it names the condition the listeners had fallen into. The Muyassar closes the condition briefly: if you are believers in Him.",
            "bn": "এই ক্রমে পড়লে আয়াতগুলো ধাপে ধাপে শেখায়। প্রথমে মন: ভালো ধারণা করো (২৪:১২)। তারপর জিহ্বা: এ নিয়ে কথা বলা আমাদের কাজ নয় (২৪:১৬)। তারপর সময় নিজেই: এর মতো কিছুতে আর কখনো ফিরে যেয়ো না। আয়াতটি নিয়ে কুরতুবীর প্রথম কথাও একই দিকে ইঙ্গিত করে। তিনি বলেন, আল্লাহ তাদের উপদেশ দিলেন এমন হালে, অর্থাৎ এমন অবস্থায় আর ফিরে না যেতে। শব্দটা একটা বাক্যের চেয়ে বড়। শ্রোতারা যে অবস্থায় পড়ে গিয়েছিল, সেটারই নাম এটা। মুয়াসসার শর্তটা শেষ করে অল্প কথায়: যদি তোমরা তাঁর উপর ঈমান রাখো।"
          }
        ]
      },
      {
        "h": {
          "en": "Before a Thought Becomes Speech",
          "bn": "ভাবনা কথা হয়ে ওঠার আগে"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to 24:17 itself. Ibn Kathir, commenting on the group 24:16 to 24:18, cites one on the clause before it. If an unsuitable thought about good people is put into the mind by Shaytan, he says, one should not speak of it. Al-Bukhari's wording (5269), from Abu Hurayra (RA): Allah has forgiven my followers the evil thoughts that occur to their minds, as long as such thoughts are not put into action or uttered.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই ২৪:১৭ আয়াতের সঙ্গে সরাসরি কোনো হাদীস জোড়ে না। ইবন কাসীর ২৪:১৬ থেকে ২৪:১৮ আয়াতের দলটির আলোচনায় একটি হাদীস আনেন আগের আয়াতের বাক্যাংশে। তিনি বলেন, ভালো মানুষদের ব্যাপারে শয়তান যদি মনে কোনো অনুচিত ভাবনা ঢুকিয়ে দেয়, তা নিয়ে মুখ খোলা উচিত নয়। আবূ হুরায়রা (রাঃ)-এর সূত্রে বুখারীর ভাষ্য (৫২৬৯): আল্লাহ আমার উম্মতের মনে আসা মন্দ ভাবনাগুলো ক্ষমা করে দিয়েছেন, যতক্ষণ না সেগুলো কাজে পরিণত করা হয় বা মুখে উচ্চারণ করা হয়।"
          },
          {
            "en": "Al-Bukhari gives the report in his Sahih, and Ibn Kathir notes that it is in both Sahihs. The narration is general and is not tied to this verse, but it draws the line the verse depends on. A passing thought is not yet the deed. The deed begins when the thought is spoken, or acted upon. Returning to the like of it, then, does not start with a suspicion that crosses the mind. It starts the moment that suspicion is allowed onto the tongue.",
            "bn": "বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে এনেছেন, আর ইবন কাসীর উল্লেখ করেন যে এটি দুই সহীহতেই আছে। বর্ণনাটি সাধারণ, এই আয়াতের সঙ্গে বাঁধা নয়। তবু আয়াতটি যে রেখার উপর দাঁড়িয়ে, সেটা এ হাদীস টেনে দেয়। মনে আসা ভাবনা এখনো কাজ নয়। কাজ শুরু হয় যখন ভাবনাটা মুখে আসে, কিংবা তার উপর আমল হয়। তাই এর মতো কিছুতে ফিরে যাওয়া শুরু হয় না মনে উঁকি দেওয়া কোনো সন্দেহ দিয়ে। শুরু হয় ঠিক তখন, যখন সেই সন্দেহকে জিহ্বায় উঠতে দেওয়া হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, in its comment on the same group, explains why the slanderers' words could be called a lie without further proof. It first states the doubt: if a report cannot be verified as true without proof, why may it be called a lie without proof? It is the integral spirit of Islam, it says, to consider every Muslim free from sin; anything contrary to this, put forward without proof, is a lie, and no further proof is needed to call it one. A believer's name begins clean, and the burden lies on the tongue that would stain it.",
            "bn": "মাআরিফুল কুরআন একই দলের আলোচনায় ব্যাখ্যা করে, কেন অপবাদকারীদের কথাকে বাড়তি কোনো প্রমাণ ছাড়াই মিথ্যা বলা যায়। প্রথমে সে সংশয়টা তোলে: প্রমাণ ছাড়া যদি কোনো খবরকে সত্য বলে যাচাই করা না যায়, তবে প্রমাণ ছাড়া তাকে মিথ্যা বলা যাবে কেন? জবাবে তার ভাষায়, প্রত্যেক মুসলিমকে গুনাহ থেকে মুক্ত ধরে নেওয়াই ইসলামের মূল চেতনা। প্রমাণ ছাড়া এর বিপরীত কিছু হাজির করা হলে সেটা মিথ্যা, আর একে মিথ্যা বলতে আর কোনো প্রমাণ লাগে না। মুমিনের নাম শুরু হয় নির্মল অবস্থায়, আর দায়টা বর্তায় সেই জিহ্বার উপর, যা তাতে দাগ লাগাতে চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Cleared and Closed for Good",
          "bn": "নির্দোষ ঘোষিত, চিরতরে বন্ধ"
        },
        "p": [
          {
            "en": "The next verse completes the thought: and Allah makes the verses clear to you, and Allah is Knowing, Wise (24:18). Ibn Kathir reads it as Allah making plain the rulings of His law and His decrees, knowing what is right for His servants and wise in what He lays down. After this, no one who heard the counsel can plead that the line was drawn unclearly.",
            "bn": "পরের আয়াত কথাটা পূর্ণ করে: আর আল্লাহ তোমাদের জন্য আয়াতগুলো স্পষ্ট করে বর্ণনা করেন, আর আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময় (২৪:১৮)। ইবন কাসীরের পাঠে এর অর্থ, আল্লাহ তাঁর শরীয়তের বিধান ও তাঁর ফয়সালাগুলো খুলে বলেন। বান্দাদের জন্য কী ঠিক তা তিনি জানেন, আর যা নির্ধারণ করেন তাতে তিনি প্রজ্ঞাময়। এরপর যে এই নসিহত শুনেছে, সে আর দাবি করতে পারে না যে সীমারেখাটা অস্পষ্ট ছিল।"
          },
          {
            "en": "These verses describe what was said in that one affair and the verdict Allah gave on it: ʿĀʾishah (RA) stands cleared by Allah Himself. They license nothing against any living person or community, and this verse names no one, so neither does this page. What it asks of the reader is smaller and harder: that the next unproven story about a believer should end where it arrives.",
            "bn": "এই আয়াতগুলো বর্ণনা করে সেই একটি ঘটনায় কী বলা হয়েছিল, আর তার উপর আল্লাহ কী রায় দিয়েছেন: আয়েশা (রাঃ)-কে আল্লাহ নিজেই নির্দোষ ঘোষণা করেছেন। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। এ আয়াত কারও নাম নেয় না, তাই এ লেখাও নেয় না। পাঠকের কাছে আয়াতটির চাওয়া ছোট, কিন্তু কঠিন: কোনো মুমিনের ব্যাপারে পরের অপ্রমাণিত কাহিনিটা যেন যেখানে এসে পৌঁছায়, সেখানেই শেষ হয়।"
          }
        ]
      }
    ]
  },
  "24:19": {
    "sections": [
      {
        "h": {
          "en": "The Third Discipline",
          "bn": "তৃতীয় আদব"
        },
        "p": [
          {
            "en": "The verse sits in a run of corrections to believers who heard a false charge. 24:12 asked why they had not thought well of each other; 24:15 described a report caught on the tongue and passed on without knowledge; 24:17 warned them never to return to the like of it. Ibn Kathir calls 24:19 the third disciplining (ta'dib) in the series, aimed at whoever heard evil talk, let some of it settle in his mind and spoke of it: he is not to multiply it, spread it or broadcast it.",
            "bn": "আয়াতটি এসেছে একের পর এক সংশোধনের মাঝখানে। সম্বোধন সেই মুমিনদের প্রতি, যারা এক মিথ্যা অভিযোগ শুনেছিল। ২৪:১২ আয়াত জিজ্ঞেস করেছে, তারা পরস্পরের ব্যাপারে ভালো ধারণা করল না কেন। ২৪:১৫ আয়াত দেখিয়েছে, খবরটা জিভে জিভে লুফে নিয়ে না জেনেই সামনে চালান করা হয়েছিল। ২৪:১৭ আয়াত সতর্ক করেছে, আর কখনো যেন এমন না হয়। ইবন কাসীর ২৪:১৯ আয়াতকে বলেন এ ধারার তৃতীয় আদব-শিক্ষা (তা'দীব)। লক্ষ্য সেই ব্যক্তি, যে মন্দ কথা শুনেছে, তার কিছুটা মনে বসে গেছে, আর সে তা মুখেও এনেছে। সে যেন কথাটা আর না বাড়ায়, না ছড়ায়, না প্রচার করে।"
          },
          {
            "en": "So the verse adds no account of what was said; 24:11 to 24:16 have given that. Its subject is what a community does with a report once it holds it. Ma'arif al-Qur'an reads it so: those who had any part in the slander are condemned again, with an added element, that people who propagate such rumours actually want obscenity to spread among the Muslims. The thread then runs through 24:20's reminder of Allah's favour to 24:21's warning against the footsteps of Satan, who commands indecency.",
            "bn": "অর্থাৎ কী বলা হয়েছিল, তার নতুন কোনো বিবরণ এখানে নেই। সে বিবরণ ২৪:১১ থেকে ২৪:১৬ আয়াত আগেই দিয়েছে। এ আয়াতের বিষয় হলো, কোনো খবর হাতে এলে সমাজ তা নিয়ে কী করে। মাআরিফুল কুরআন আয়াতটি এভাবেই পড়ে: অপবাদে যারা কোনোভাবে শরিক ছিল, এখানে আবার তাদের নিন্দা করা হয়েছে। নতুন যা যোগ হয়েছে তা হলো, এমন গুজব যারা ছড়ায় তারা আসলে চায় মুসলিমদের মধ্যে অশ্লীলতা ছড়িয়ে পড়ুক। এরপর ধারাটা ২৪:২০ আয়াতে আল্লাহর অনুগ্রহের কথা মনে করিয়ে ২৪:২১ আয়াতে পৌঁছায়, যেখানে সতর্কবাণী শয়তানের পদাঙ্ক নিয়ে, যে অশ্লীলতার আদেশ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "To Surface and Scatter",
          "bn": "প্রকাশ পাওয়া, ছড়িয়ে পড়া"
        },
        "p": [
          {
            "en": "An tashi'a al-fahishah: that the indecency should spread. Al-Qurtubi glosses tashi'a as tafshu, to become widespread, and lists verbal nouns of the root sh-y-', all meaning that a thing appeared and dispersed. Mujahid, in at-Tabari, says it means tazhar, that it surface. At-Tabari's own paraphrase uses a third verb: those who love that zina be broadcast (yadhi'a) among those who believed in Allah and His Messenger. The picture is of something hidden that comes out and then travels.",
            "bn": "আন তাশীআল ফাহিশাহ: অশ্লীলতা যেন ছড়িয়ে পড়ে। কুরতুবী তাশীআর অর্থ করেন তাফশূ, অর্থাৎ ব্যাপক হয়ে যাওয়া। শীন-ইয়া-আইন ধাতুর কয়েকটি ক্রিয়াবিশেষ্যও তিনি উল্লেখ করেন, সবগুলোর অর্থ একই: জিনিসটা প্রকাশ পেল এবং চারদিকে ছড়িয়ে গেল। তাবারীতে মুজাহিদ বলেন, তাশীআ মানে তাযহার, প্রকাশ পাওয়া। তাবারীর নিজের ব্যাখ্যায় আসে তৃতীয় আরেকটি ক্রিয়া: যারা চায় আল্লাহ ও তাঁর রাসূলের উপর ঈমান আনা মানুষদের মধ্যে যিনার কথা রটে যাক (ইয়াযীআ)। ছবিটা এমন: যা ঢাকা ছিল তা বেরিয়ে আসে, তারপর মুখে মুখে ঘুরতে থাকে।"
          },
          {
            "en": "What is the indecency? Al-Qurtubi gives two readings: the foul deed whose foulness passes all bounds, and, introduced with 'it is said', the evil word. Al-Muyassar joins them: an accusation of zina, or any evil speech. As-Sa'di keeps it wide, as matters shameful, repugnant and grave. Ibn Kathir explains the whole clause through speech: they prefer that ugly talk about the believers should come out into the open. Each reading places the harm in what is said about people.",
            "bn": "ফাহিশা বা অশ্লীলতা বলতে কী বোঝায়? কুরতুবী দুটি ব্যাখ্যা দেন। প্রথমটিতে ফাহিশা হলো এমন কুৎসিত কাজ, যার কদর্যতা সব সীমা ছাড়িয়ে যায়। দ্বিতীয়টি তিনি আনেন 'বলা হয়' বলে: এখানে ফাহিশা মানে মন্দ কথা। মুয়াসসার দুটোকে এক করে: যিনার অপবাদ, কিংবা যেকোনো মন্দ কথা। সা'দী অর্থটা প্রশস্ত রাখেন: জঘন্য, ঘৃণ্য ও গুরুতর বিষয়। ইবন কাসীর পুরো বাক্যটি কথার দিক থেকেই ব্যাখ্যা করেন: তারা পছন্দ করে মুমিনদের সম্পর্কে কুৎসিত কথা প্রকাশ্যে চলে আসুক। প্রতিটি ব্যাখ্যাতেই ক্ষতির জায়গা হলো মানুষের সম্পর্কে যা বলা হয়।"
          },
          {
            "en": "As-Sa'di adds a clause that matters for anyone who believes a report to be true. The threat holds, he says, whether the indecency had actually been committed or not (sawa'un kanat al-fahishah sadiratan aw ghayra sadiratin). On his reading the sin lies in wanting a believer's shame to become known, and the truth of the report does not lift it. The passage concerns a lie; as-Sa'di carries its reasoning to a real fault that someone wishes published.",
            "bn": "যারা কোনো খবরকে সত্য বলে মনে করে, তাদের জন্য সা'দী একটি গুরুত্বপূর্ণ কথা যোগ করেন। তাঁর মতে হুমকিটা বহাল থাকে, অশ্লীল কাজটা আসলেই ঘটে থাকুক বা না ঘটুক (সাওয়াউন কানাতিল ফাহিশাতু সাদিরাতান আও গাইরা সাদিরাহ)। তাঁর পাঠে গুনাহটা হলো কোনো মুমিনের লজ্জা মানুষ জেনে যাক, এই চাওয়া। খবরটা সত্য হলেও সে গুনাহ মাফ হয়ে যায় না। আলোচ্য অংশটি অবশ্য এক মিথ্যা অপবাদ নিয়ে। সা'দী আয়াতের যুক্তিকে নিয়ে যান সেই ক্ষেত্রে, যেখানে দোষটা সত্যিকারের, তবু কেউ চায় তা ফাঁস হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Words First Meant",
          "bn": "প্রথমে কারা উদ্দেশ্য ছিল"
        },
        "p": [
          {
            "en": "The commentators agree on the setting and differ only in naming the people. Mujahid, in at-Tabari, says the spreading meant was talk about the matter of A'ishah (RA). Ibn Zayd, also in at-Tabari, names Abdullah ibn Ubayy ibn Salul, as the hypocrite who spread the fabrication. Al-Baghawi says the verse means Ibn Ubayy and his companions among the hypocrites, and Tanwir al-Miqbas, the commentary ascribed to Ibn Abbas, says much the same. Al-Jalalayn says those meant are the band (al-'usbah) of 24:11.",
            "bn": "প্রেক্ষাপট নিয়ে তাফসীরকারদের মধ্যে মতভেদ নেই। ভিন্নতা শুধু মানুষগুলোর নাম বলায়। তাবারীতে মুজাহিদ বলেন, যে ছড়ানোর কথা বলা হয়েছে তা আয়েশা (রাঃ)-এর বিষয়ে কথাবার্তা। তাবারীতেই ইবন যায়দ নাম নেন আবদুল্লাহ ইবন উবাই ইবন সালুলের। তাঁর ভাষায়, এই মুনাফিকই আয়েশা (রাঃ)-এর বিরুদ্ধে মিথ্যা রটনা ছড়িয়েছিল। বাগাভী বলেন, আয়াতের উদ্দেশ্য ইবন উবাই ও তার মুনাফিক সঙ্গীরা। ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাসও প্রায় একই কথা বলে। জালালাইন বলে, এখানে উদ্দেশ্য ২৪:১১ আয়াতে উল্লিখিত সেই দল (আল-উসবা)।"
          },
          {
            "en": "Al-Qurtubi makes a remark on the wording. 'Among those who believe', he says, means the chaste men and women, and what is meant by this general expression is A'ishah and Safwan (RA). Yet the verse names no one; it speaks of 'those who believe' and 'those who love'. Maududi draws the consequence: the direct sense concerns those who cast aspersions, but the words take in every form of propagating indecency.",
            "bn": "শব্দচয়ন নিয়ে কুরতুবী একটি মন্তব্য করেন। তাঁর মতে 'যারা ঈমান এনেছে তাদের মধ্যে' মানে সচ্চরিত্র নারী-পুরুষ, আর এই ব্যাপক শব্দ দিয়ে বোঝানো হয়েছে আয়েশা ও সাফওয়ান (রাঃ)-কে। তবু আয়াত কারও নাম নেয় না। বলে শুধু 'যারা ঈমান এনেছে' আর 'যারা পছন্দ করে'। মওদূদী এখান থেকে সিদ্ধান্ত টানেন। সরাসরি অর্থে কথাটা যারা অপবাদ দেয় তাদের নিয়ে। তবে শব্দগুলো অশ্লীলতা ছড়ানোর সব পথকেই শামিল করে।"
          },
          {
            "en": "Because the verse names its targets only by what they loved and did, it is easy to point it outward, and that would misread it. It describes what the passage describes, people who wanted a lie about believers to spread, and it licenses nothing against any living person or community. Its threat is addressed to a disposition, and the first place to look for that disposition is in oneself.",
            "bn": "আয়াত তার লক্ষ্যদের চিনিয়েছে শুধু তাদের চাওয়া আর কাজ দিয়ে। তাই একে অন্যের দিকে তাক করা সহজ, আর তা হবে ভুল পাঠ। পুরো অংশটি যা বর্ণনা করে, আয়াতও তা-ই বর্ণনা করে: কিছু মানুষ চেয়েছিল মুমিনদের সম্পর্কে এক মিথ্যা ছড়িয়ে পড়ুক। কোনো জীবিত ব্যক্তি বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। হুমকিটা একটি মনোভাবের বিরুদ্ধে। সে মনোভাব খুঁজতে হবে প্রথমে নিজের ভেতরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Threat Aimed at the Heart",
          "bn": "হুমকিটা অন্তরের দিকে"
        },
        "p": [
          {
            "en": "The verb is yuhibbuna, they love. The verse does not say 'those who spread' but 'those who love that it should spread', and as-Sa'di presses the point. If this threat falls on the mere love that indecency should spread, and on relishing it in the heart (istihla' dhalika bi-l-qalb), he asks, what then of the greater wrong, making it public and passing it on? He grounds the punishment in three faults: deceit towards Muslim brothers, loving evil for them, and boldness against their honour.",
            "bn": "ক্রিয়াটি ইউহিব্বূনা, তারা ভালোবাসে বা পছন্দ করে। আয়াত বলেনি 'যারা ছড়ায়'। বলেছে 'যারা পছন্দ করে যে তা ছড়িয়ে পড়ুক'। সা'দী এ জায়গাটাতেই জোর দেন। শুধু অশ্লীলতা ছড়িয়ে পড়ার চাওয়া আর অন্তরে তার স্বাদ নেওয়ার (ইসতিহলাউ যালিকা বিল কালব) উপরই যদি এমন হুমকি থাকে, তবে এর চেয়ে বড় কাজের কী হবে, অর্থাৎ তা প্রকাশ করা আর অন্যের কাছে পৌঁছে দেওয়ার? শাস্তির কারণ হিসেবে তিনি তিনটি দোষ চিহ্নিত করেন: মুসলিম ভাইদের সঙ্গে প্রতারণা, তাদের জন্য মন্দ কামনা, আর তাদের মান-সম্মানের উপর আঘাত হানার দুঃসাহস।"
          },
          {
            "en": "Other commentators read the love through the speech it produces. Ibn Kathir frames the verse as discipline for whoever heard evil talk and spoke of it, glossing the love as preferring (yakhtaruna) that ugly talk appear. Ma'arif al-Qur'an makes the love the motive behind the propagating, and al-Jalalayn adds 'by the tongue' to the spreading. The texts read here do not set this out as a dispute; they differ in where the weight falls, as-Sa'di on the heart itself, the others on the heart as it shows in the tongue.",
            "bn": "অন্য তাফসীরকারেরা এই পছন্দকে দেখেন তার থেকে জন্ম নেওয়া কথার ভেতর দিয়ে। ইবন কাসীর আয়াতটিকে সাজান এমন লোকের আদব-শিক্ষা হিসেবে, যে মন্দ কথা শুনে তা মুখে এনেছে। আর 'পছন্দ করে'-র ব্যাখ্যা দেন 'বেছে নেয়' (ইয়াখতারূনা) দিয়ে: তারা চায় কুৎসিত কথা প্রকাশ পাক। মাআরিফুল কুরআনের কাছে এই পছন্দই প্রচারের পেছনের তাগিদ। জালালাইন ছড়ানোর সঙ্গে যোগ করে 'জিভ দিয়ে'। এখানে পড়া লেখাগুলো একে বিতর্ক হিসেবে দাঁড় করায় না। পার্থক্য শুধু জোরের জায়গায়। সা'দীর জোর অন্তরের উপর, অন্যদের জোর জিভে প্রকাশ পাওয়া অন্তরের উপর।"
          },
          {
            "en": "As-Sa'di closes with the opposite of that love. All of this, he says, is from Allah's mercy to His believing servants, guarding their honour as He guarded their blood and wealth. He commanded them what mutual sincerity requires: that each love for his brother what he loves for himself, and dislike for him what he dislikes for himself. Read so, the verse diagnoses a love turned backwards, wishing on a brother the exposure a man dreads for himself.",
            "bn": "সা'দী শেষ করেন এই পছন্দের বিপরীত কথাটা দিয়ে। তাঁর মতে এ সবই মুমিন বান্দাদের প্রতি আল্লাহর রহমত। তিনি যেমন তাদের জান ও মাল হেফাজত করেছেন, তেমনি হেফাজত করেছেন তাদের মান-সম্মানও। আর পরস্পরের প্রতি আন্তরিকতা যা দাবি করে, তারই আদেশ দিয়েছেন: প্রত্যেকে তার ভাইয়ের জন্য তা-ই পছন্দ করবে যা নিজের জন্য করে, আর তা-ই অপছন্দ করবে যা নিজের জন্য অপছন্দ করে। এভাবে পড়লে আয়াতটি এক উল্টোমুখী ভালোবাসার দোষ ধরিয়ে দেয়। যে লজ্জার ভয় মানুষ নিজের বেলায় করে, ভাইয়ের বেলায় সেটাই সে কামনা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pain in Both Worlds",
          "bn": "দুই জগতের যন্ত্রণা"
        },
        "p": [
          {
            "en": "Lahum 'adhabun alimun fi-d-dunya wa-l-akhirah: theirs is a painful punishment in this world and the Hereafter. Most of the commentators read here name the worldly part as the hadd. Ibn Kathir, al-Baghawi and al-Qurtubi say simply that it is the hadd. At-Tabari specifies the hadd Allah set for whoever accuses chaste women and chaste men of zina, and al-Jalalayn calls it the prescribed punishment for false accusation. As-Sa'di describes the pain as reaching both heart and body.",
            "bn": "লাহুম আযাবুন আলীমুন ফিদ দুনইয়া ওয়াল আখিরাহ: তাদের জন্য আছে দুনিয়া ও আখিরাতে যন্ত্রণাদায়ক শাস্তি। এখানে পড়া তাফসীরকারদের বেশিরভাগ দুনিয়ার শাস্তি বলতে হদ্দ বোঝান। ইবন কাসীর, বাগাভী ও কুরতুবী সংক্ষেপে বলেন, এটা হদ্দ। তাবারী স্পষ্ট করে বলেন, সেই হদ্দ যা আল্লাহ নির্ধারণ করেছেন সচ্চরিত্র নারী ও পুরুষের বিরুদ্ধে যিনার অপবাদ দেওয়া লোকের জন্য। জালালাইন একে বলে মিথ্যা অপবাদের নির্ধারিত শাস্তি। সা'দী বলেন, এ যন্ত্রণা পৌঁছায় অন্তর ও দেহ দুটোতেই।"
          },
          {
            "en": "Al-Muyassar widens the worldly part: the hadd, and other worldly afflictions besides (wa ghayruhu mina-l-balaya ad-dunyawiyyah). Ma'arif al-Qur'an takes up the case the hadd cannot reach. Whoever escaped it because the proof it requires was lacking has still earned the punishment, which will then be carried out in the Hereafter. This article reports these readings and draws no legal ruling from them; the hadd belongs to a court, not to a reader.",
            "bn": "মুয়াসসার দুনিয়ার শাস্তির পরিধি বাড়িয়ে দেয়: হদ্দ, আর সেই সঙ্গে দুনিয়ার অন্যান্য বিপদাপদ (ওয়া গাইরুহু মিনাল বালায়াদ দুনইয়াবিয়্যাহ)। মাআরিফুল কুরআন এমন ক্ষেত্রের কথা তোলে, যেখানে হদ্দ পৌঁছায় না। প্রয়োজনীয় প্রমাণ না থাকায় যে হদ্দ থেকে বেঁচে গেছে, শাস্তিটা সেও অর্জন করেছে। তখন তা কার্যকর হবে আখিরাতে। এ লেখা শুধু এই ব্যাখ্যাগুলো তুলে ধরে, এখান থেকে কোনো ফিকহি বিধান বের করে না। হদ্দ আদালতের বিষয়, পাঠকের হাতের বিষয় নয়।"
          },
          {
            "en": "On the Hereafter the commentators diverge. At-Tabari makes the punishment of Hell conditional: it is for whoever dies persisting in this, unrepentant (in mata musirran 'ala dhalika ghayra ta'ib), and al-Muyassar likewise says 'if they do not repent'. Al-Qurtubi restricts the Hereafter part to the hypocrites and calls the clause specific (makhsus), since he has shown that the hadd is an expiation (kaffarah) for believers; he then records at-Tabari's condition as a second account. Both readings stand.",
            "bn": "আখিরাতের শাস্তি নিয়ে তাফসীরকারদের পথ আলাদা হয়ে যায়। তাবারী জাহান্নামের শাস্তিকে শর্তযুক্ত করেন: তা সেই ব্যক্তির জন্য, যে এর উপর অটল থেকে তওবা না করেই মারা যায় (ইন মাতা মুসিররান আলা যালিকা গাইরা তাইব)। মুয়াসসারও বলে, 'যদি তারা তওবা না করে'। কুরতুবী অন্য পথে যান। তিনি আখিরাতের অংশটি মুনাফিকদের মধ্যে সীমিত রাখেন এবং বাক্যটিকে বলেন বিশেষায়িত (মাখসূস)। কারণ তাঁর ভাষায়, তিনি আগেই দেখিয়েছেন যে মুমিনদের জন্য হদ্দ হলো কাফফারা। এরপর তিনি দ্বিতীয় মত হিসেবে তাবারীর শর্তটিও উল্লেখ করেন। দুটি ব্যাখ্যাই এখানে পাশাপাশি থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Knows, You Do Not",
          "bn": "তিনি জানেন, তোমরা জানো না"
        },
        "p": [
          {
            "en": "Wa-llahu ya'lamu wa-antum la ta'lamun: and Allah knows, and you do not know. For at-Tabari, Allah knows whether those who brought the slander lied or spoke the truth, and you do not, because you do not know the unseen. So do not relate, about the people of faith, what you have no knowledge of, least of all about the wives of the Messenger ﷺ, lest you perish. Al-Baghawi names what is known: their lie, the innocence of A'ishah (RA), and the displeasure of Allah into which they plunged.",
            "bn": "ওয়াল্লাহু ইয়া'লামু ওয়া আনতুম লা তা'লামূন: আল্লাহ জানেন, আর তোমরা জানো না। তাবারীর ব্যাখ্যায়, অপবাদ নিয়ে যারা এসেছিল তারা মিথ্যা বলেছে না সত্য, আল্লাহ তা জানেন। তোমরা জানো না, কারণ গায়েবের জ্ঞান তোমাদের নেই। তাই যে বিষয়ে তোমাদের জ্ঞান নেই, ঈমানদারদের সম্পর্কে তা বর্ণনা করো না, বিশেষ করে রাসূল ﷺ-এর স্ত্রীদের সম্পর্কে। নইলে ধ্বংস হয়ে যাবে। বাগাভী বলে দেন কী জানা আছে: তাদের মিথ্যা, আয়েশা (রাঃ)-এর নির্দোষিতা, আর তারা আল্লাহর যে অসন্তুষ্টিতে ডুবে গিয়েছিল তা।"
          },
          {
            "en": "Others take the clause wider. Al-Qurtubi says Allah knows how grave this sin is and what its recompense will be; al-Muyassar, that He alone knows the good of His servants and the outcomes of things. As-Sa'di makes it the reason for the teaching: because He knows and you do not, He taught you what you did not know. Ibn Kathir turns it into counsel: refer the matter to Him and you will be guided. Maududi applies it to society, where nobody sees how far a single act reaches.",
            "bn": "অন্যরা বাক্যটি আরও প্রশস্ত অর্থে নেন। কুরতুবী বলেন, এ গুনাহ কত বড় আর তার প্রতিফল কী হবে, তা আল্লাহ জানেন। মুয়াসসার বলে, বান্দাদের কল্যাণ আর সব বিষয়ের পরিণাম একমাত্র তিনিই জানেন। সা'দী একে দেখেন এই শিক্ষারই কারণ হিসেবে: তিনি জানেন আর তোমরা জানো না, তাই তিনি তোমাদের অজানা বিষয় শিখিয়েছেন। ইবন কাসীর একে উপদেশে পরিণত করেন: বিষয়টা তাঁর উপর ছেড়ে দাও, পথ পাবে। মওদূদী এটি প্রয়োগ করেন সমাজের উপর, যেখানে একটি কাজ কত দূর গড়ায় তা কেউ দেখতে পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Covering Rather Than Tracking",
          "bn": "খোঁজা নয়, ঢেকে রাখা"
        },
        "p": [
          {
            "en": "No commentator read here attaches a sound hadith to this verse. Two general narrations, not attached to it, state its ethic. Muslim records from Ibn Umar (RA) that the Messenger of Allah ﷺ said: 'A Muslim is the brother of a Muslim; he does not wrong him and does not abandon him. Whoever sees to his brother's need, Allah sees to his need. Whoever relieves a Muslim of a hardship, Allah relieves him by it of one of the hardships of the Day of Resurrection. And whoever covers a Muslim, Allah will cover him on the Day of Resurrection.' (Muslim 2580)",
            "bn": "এখানে পড়া কোনো তাফসীরকার এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেননি। তবে দুটি সাধারণ বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়, কিন্তু একই নৈতিকতার কথা বলে। মুসলিম বর্ণনা করেন ইবন উমর (রাঃ) থেকে, রাসূলুল্লাহ ﷺ বলেছেন: 'মুসলিম মুসলিমের ভাই। সে তার উপর জুলুম করে না, তাকে শত্রুর হাতে ছেড়েও দেয় না। যে তার ভাইয়ের প্রয়োজন পূরণে থাকে, আল্লাহ তার প্রয়োজন পূরণে থাকেন। যে কোনো মুসলিমের একটি কষ্ট দূর করে, আল্লাহ এর বিনিময়ে কিয়ামতের দিনের কষ্টগুলোর একটি তার থেকে দূর করবেন। আর যে কোনো মুসলিমের দোষ ঢেকে রাখে, আল্লাহ কিয়ামতের দিন তার দোষ ঢেকে রাখবেন।' (মুসলিম ২৫৮০)"
          },
          {
            "en": "At-Tirmidhi records from Ibn Umar (RA) that the Messenger ﷺ climbed the minbar and called out in a raised voice: 'O you who have accepted Islam with the tongue while faith has not reached the heart! Do not harm the Muslims, do not shame them, and do not track down their private failings. For whoever tracks down his Muslim brother's failing, Allah will track down his, and whoever Allah tracks down, He exposes, even in the depths of his dwelling.' (Tirmidhi 2032)",
            "bn": "তিরমিযী ইবন উমর (রাঃ) থেকে বর্ণনা করেন, রাসূল ﷺ মিম্বরে উঠে উঁচু স্বরে ডেকে বললেন: 'হে সেই লোকেরা, যারা জিভে ইসলাম গ্রহণ করেছ অথচ ঈমান অন্তর পর্যন্ত পৌঁছায়নি! মুসলিমদের কষ্ট দিয়ো না, তাদের লজ্জা দিয়ো না, তাদের গোপন দোষের পেছনে লেগো না। কারণ যে তার মুসলিম ভাইয়ের গোপন দোষের পেছনে লাগে, আল্লাহ তার গোপন দোষের পেছনে লাগেন। আর আল্লাহ যার পেছনে লাগেন, তাকে লাঞ্ছিত করেন, সে নিজের ঘরের ভেতরে থাকলেও।' (তিরমিযী ২০৩২)"
          },
          {
            "en": "Nafi', the narrator, adds that Ibn Umar once looked at the Ka'bah and said: how great you are and how great your sanctity, yet the believer is greater in sanctity with Allah than you. At-Tirmidhi grades the hadith hasan gharib, known only through al-Husayn ibn Waqid, and notes a similar report from Abu Barzah al-Aslami, which Abu Dawud records (Abu Dawud 4880) with no grading of his own.",
            "bn": "বর্ণনাকারী নাফি যোগ করেন, একদিন ইবন উমর (রাঃ) কাবার দিকে তাকিয়ে বললেন: তুমি কত মহান, তোমার মর্যাদা কত বড়! তবু আল্লাহর কাছে মুমিনের মর্যাদা তোমার চেয়েও বড়। তিরমিযী হাদীসটিকে বলেন হাসান গরীব। তাঁর কথায়, আল-হুসাইন ইবন ওয়াকিদের সূত্র ছাড়া এটি জানা যায় না। তিনি আরও উল্লেখ করেন, আবু বারযা আল-আসলামী থেকেও এর কাছাকাছি বর্ণনা আছে। আবু দাউদ সে বর্ণনাটি এনেছেন (আবু দাউদ ৪৮৮০), নিজের কোনো মান-নির্ধারণ ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Before It Leaves Your Hands",
          "bn": "হাত থেকে বেরোনোর আগে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws from the verse what it calls the Qur'an's system for preventing indecency. In the first place such news should not spread. If it comes out at all, it must rest on lawful proof, so that the punishment is seen together with the news. Where there is neither proof nor punishment, it argues, publicity itself dulls people's revulsion at the deed. Its example is scandals printed daily in newspapers and read by the young, until the wickedness seems smaller and a slow inclination towards it grows.",
            "bn": "মাআরিফুল কুরআন এ আয়াত থেকে বের করে অশ্লীলতা প্রতিরোধে কুরআনের এক ব্যবস্থা। প্রথম কথা, এমন খবর ছড়ানোই উচিত নয়। আর যদি প্রকাশ পেয়েই যায়, তবে তার পেছনে থাকতে হবে শরীয়তসম্মত প্রমাণ, যাতে খবরের সঙ্গে শাস্তিটাও মানুষের চোখে পড়ে। তার যুক্তি, যেখানে প্রমাণও নেই, শাস্তিও নেই, সেখানে প্রচারটাই মানুষের মনে কাজটার প্রতি ঘৃণা ভোঁতা করে দেয়। উদাহরণ হিসেবে সে খবরের কাগজের কথা বলে। রোজ সেখানে কেলেঙ্কারি ছাপা হয়, তরুণ-তরুণীরা পড়ে। ধীরে ধীরে অপকর্মটা হালকা মনে হতে থাকে, আর মনে তার প্রতি এক চাপা ঝোঁক তৈরি হয়।"
          },
          {
            "en": "Ma'arif wrote of print; the point applies with more force where any phone can publish. A screenshot, a forwarded voice note, a post that only asks 'is this true?': each shows a believer's alleged fault to people who had no need to know of it. The verse asks the reader about his own part, and as-Sa'di's point comes first: am I pleased to have heard this? It is no warrant to accuse anyone else of loving indecency.",
            "bn": "মাআরিফের কথাটা ছাপা কাগজ নিয়ে। যেখানে যেকোনো ফোন থেকেই কিছু প্রকাশ করা যায়, সেখানে কথাটা আরও জোরালো। একটা স্ক্রিনশট, ফরোয়ার্ড করা একটা ভয়েস মেসেজ, কিংবা শুধু 'এটা কি সত্যি?' লেখা একটা পোস্ট। প্রতিটিই কোনো মুমিনের কথিত দোষ এমন মানুষের সামনে মেলে ধরে, যাদের তা জানার কোনো দরকার ছিল না। আয়াত পাঠককে প্রশ্ন করে তার নিজের ভূমিকা নিয়ে। আর সা'দীর কথাটাই আগে আসে: এটা শুনে কি আমার ভালো লেগেছে? অন্য কাউকে অশ্লীলতাপ্রেমী বলে অভিযুক্ত করার সনদ এ আয়াত নয়।"
          },
          {
            "en": "The practical rule follows the passage. Do not relate what you have no knowledge of, at-Tabari's lesson from the closing clause. Do not track down what is hidden, as at-Tirmidhi's narration forbids. Cover what you happen to see, as Muslim's narration promises. And read on into 24:20, which answers the threat with Allah's favour and mercy: the repentance that at-Tabari and al-Muyassar keep open is open also to whoever has already passed a story on.",
            "bn": "করণীয়টা এ অংশ থেকেই বেরিয়ে আসে। যে বিষয়ে জ্ঞান নেই, তা বর্ণনা করবেন না। শেষ বাক্য থেকে তাবারী এ শিক্ষাই টানেন। গোপন দোষের পেছনে লাগবেন না। তিরমিযীর বর্ণনা ঠিক এটাই নিষেধ করে। যা চোখে পড়ে যায়, তা ঢেকে রাখুন। মুসলিমের বর্ণনা এরই প্রতিদানের কথা বলে। আর পড়তে থাকুন ২৪:২০ আয়াত পর্যন্ত, যা এই হুমকির জবাব দেয় আল্লাহর অনুগ্রহ ও রহমত দিয়ে। তাবারী ও মুয়াসসার তওবার যে দরজা খোলা রাখেন, যে ইতিমধ্যে কোনো গল্প সামনে চালান করে দিয়েছে, তার জন্যও তা খোলা।"
          }
        ]
      }
    ]
  },
  "24:22": {
    "sections": [
      {
        "h": {
          "en": "After the Slander",
          "bn": "অপবাদের ঝড় থামার পর"
        },
        "p": [
          {
            "en": "Wa la ya'tali ulu-l-fadli minkum wa-s-sa'ah: and let not those of bounty and means among you swear. The verse comes straight after the passage on the ifk, the slander against 'A'isha (RA), which opens at 24:11 with those who brought the lie, a band from among you. Ibn Kathir places its revelation after Allah had sent down her innocence, after the believers' hearts had settled, after Allah had accepted the repentance of the believers who had spoken of it, and after the prescribed punishment had been carried out on those it was carried out on.",
            "bn": "ওয়ালা ইয়া'তালি উলুল ফাদলি মিনকুম ওয়াস সা'আহ: তোমাদের মধ্যে যারা অনুগ্রহ ও সচ্ছলতার অধিকারী, তারা যেন শপথ না করে। আয়াতটি এসেছে ইফকের আলোচনার ঠিক পরে। ইফক হলো আয়েশা (রাঃ)-এর বিরুদ্ধে রটানো অপবাদ, যার শুরু ২৪:১১ আয়াতে: যারা এই মিথ্যা রটনা নিয়ে এসেছে, তারা তোমাদেরই একটি দল। ইবন কাসীর জানান, আয়াতটি নাযিল হয় সব মিটে যাওয়ার পর। আল্লাহ তখন তাঁর নির্দোষিতা নাযিল করেছেন, মুমিনদের মন শান্ত হয়েছে, যে মুমিনরা এ নিয়ে কথা বলেছিল আল্লাহ তাদের তওবা কবুল করেছেন, আর যাদের উপর হদ্দ কায়েম হওয়ার কথা ছিল, তাদের উপর তা কায়েম হয়ে গেছে।"
          },
          {
            "en": "By the account al-Qurtubi calls the best known, the verse concerns Abu Bakr (RA), 'A'isha's father. At-Tabari, al-Qurtubi, Ibn Kathir, al-Baghawi and as-Sa'di all report that he used to spend on Mistah ibn Uthatha (RA), a poor relative, and that he swore to stop after Mistah had taken part in the talk. Al-Qurtubi says the report is related in the Sahih; Ibn Kathir points back to the hadith he quoted earlier in the surah; Ma'arif al-Qur'an cites al-Bukhari and Muslim for Abu Bakr's answer.",
            "bn": "কুরতুবী যে বর্ণনাকে সবচেয়ে প্রসিদ্ধ বলেন, সে অনুযায়ী আয়াতটি আয়েশা (রাঃ)-এর পিতা আবু বকর (রাঃ)-কে নিয়ে। তাবারী, কুরতুবী, ইবন কাসীর, বাগাভী ও সা'দী সবাই বলেন, মিসতাহ ইবন উসাসা (রাঃ) ছিলেন তাঁর গরিব আত্মীয়, আর আবু বকর (রাঃ) তাঁর খরচ বহন করতেন। অপবাদের কথাবার্তায় মিসতাহ জড়িয়ে পড়ার পর তিনি কসম খেলেন, আর খরচ দেবেন না। কুরতুবী বলেন, ঘটনাটি সহীহ গ্রন্থে বর্ণিত। ইবন কাসীর সূরার আগের অংশে উদ্ধৃত হাদীসের দিকে ইঙ্গিত করেন। আর আবু বকর (রাঃ)-এর জবাবের জন্য মাআরিফুল কুরআন বুখারী ও মুসলিমের বরাত দেয়।"
          },
          {
            "en": "It is part of the long hadith of 'A'isha on the ifk in Sahih al-Bukhari (4750), a collection al-Bukhari compiled as sound. In it she says: “Abu Bakr As-Siddiq who used to provide for Mistah bin Uthatha because of the latter's kinship to him and his poverty, said, \"By Allah, I will never provide for Mistah anything after what he has said about Aisha\".” Then this verse was revealed. The hadith goes on to tell that Abu Bakr answered it with the wish that Allah should forgive him, gave Mistah again what he used to give, and swore never to withhold it.",
            "bn": "বর্ণনাটি সহীহ বুখারীতে (৪৭৫০) ইফক নিয়ে আয়েশা (রাঃ)-এর দীর্ঘ হাদীসের একটি অংশ। ইমাম বুখারী এ গ্রন্থ সাজিয়েছেন তাঁর বিচারে যা সহীহ, তা দিয়ে। সেখানে আয়েশা (রাঃ) বলেন: “আবু বকর সিদ্দীক আত্মীয়তা ও দারিদ্র্যের কারণে মিসতাহ ইবন উসাসার খরচ দিতেন। তিনি বললেন, 'আল্লাহর কসম, আয়েশা সম্পর্কে সে যা বলেছে তার পর আমি মিসতাহর জন্য আর কখনো কিছুই খরচ করব না।'” (আমাদের অনুবাদ) তখন এই আয়াত নাযিল হলো। হাদীসে এরপর আছে, আবু বকর (রাঃ) জবাবে চাইলেন আল্লাহ যেন তাঁকে ক্ষমা করেন। মিসতাহকে তিনি আগে যা দিতেন তা আবার দেওয়া শুরু করলেন, আর কসম করলেন, তা আর কখনো আটকে রাখবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man or Several",
          "bn": "একজনের কসম, না অনেকের"
        },
        "p": [
          {
            "en": "The commentators do not all tell the occasion the same way. At-Tabari gives 'A'isha's own report, through Ibn Ishaq, in which Abu Bakr alone swears. He then gives two reports in which several swear: Ibn 'Abbas says that some of the Companions, Abu Bakr among them, swore not to give charity to any man who had spoken of the matter, nor to keep ties with him; ad-Dahhak says Abu Bakr and other Muslims swore it once her innocence came down. Al-Baghawi carries both versions.",
            "bn": "উপলক্ষটা সব তাফসীরকার একভাবে বলেন না। তাবারী ইবন ইসহাকের সূত্রে আয়েশা (রাঃ)-এর নিজের বর্ণনা আনেন, যেখানে কসম খেয়েছেন একা আবু বকর (রাঃ)। এরপর তিনি আরও দুটি বর্ণনা আনেন, যেখানে কসম খেয়েছিলেন একাধিক জন। ইবন আব্বাস বলেন, আবু বকরসহ কয়েকজন সাহাবী কসম খেয়েছিলেন, এ বিষয়ে যে-ই মুখ খুলেছে তাকে তাঁরা আর সদকা দেবেন না, তার সঙ্গে সম্পর্কও রাখবেন না। দাহহাক বলেন, আয়েশা (রাঃ)-এর নির্দোষিতা নাযিল হওয়ার পর আবু বকর ও আরও কিছু মুসলিম এই কসম খান। বাগাভী দুটো ভাষ্যই এনেছেন।"
          },
          {
            "en": "Mujahid, also in at-Tabari, tells it differently again: Abu Bakr swore not to benefit an orphan in his care who had spread the talk, and on hearing the verse said he would be better to that orphan than he had ever been. Al-Qurtubi weighs the accounts. The first, about Abu Bakr and Mistah, is sounder, he says; yet the verse reaches the community until the Day of Rising, so that no person of bounty and means, stung by anger, should swear to withhold benefit from such a person for good.",
            "bn": "তাবারীতেই মুজাহিদের বর্ণনা আবার ভিন্ন। তাঁর ভাষ্যে আবু বকর (রাঃ)-এর তত্ত্বাবধানে এক ইয়াতীম ছিল, যে কথাটা ছড়িয়েছিল। তিনি কসম খেয়েছিলেন, তার আর কোনো উপকার করবেন না। আয়াত শুনে বললেন, এখন থেকে ওই ইয়াতীমের জন্য আমি আগের যেকোনো সময়ের চেয়ে ভালো হব। কুরতুবী বর্ণনাগুলো মেপে দেখেন। তাঁর মতে প্রথমটি, অর্থাৎ আবু বকর ও মিসতাহর ঘটনা, বেশি বিশুদ্ধ। তবে আয়াতের বিধান কিয়ামত পর্যন্ত গোটা উম্মতের জন্য। অনুগ্রহ ও সচ্ছলতার অধিকারী কেউ যেন রাগের বশে এমন মানুষকে চিরদিনের জন্য উপকার না করার কসম না খায়।"
          }
        ]
      },
      {
        "h": {
          "en": "To Swear or to Fall Short",
          "bn": "কসম, নাকি কমতি করা"
        },
        "p": [
          {
            "en": "The opening verb raises a question of root. Ibn Kathir, at-Tabari, al-Baghawi, as-Sa'di and al-Muyassar all gloss la ya'tali as let him not swear, taking it from al-aliyya, an oath, and Ma'arif al-Qur'an says the word means to swear. Al-Qurtubi gives its pattern as yafta'il from aliyya and links it to 2:226, li-lladhina yu'luna min nisa'ihim, those who swear off their wives. At-Tabari also has Ibn 'Abbas explain the words as: do not swear an oath that you will not benefit anyone.",
            "bn": "প্রথম ক্রিয়াটি নিয়েই ধাতুর প্রশ্ন ওঠে। ইবন কাসীর, তাবারী, বাগাভী, সা'দী ও মুয়াসসার সবাই লা ইয়া'তালির অর্থ করেন: সে যেন কসম না খায়। তাঁদের মতে শব্দটি এসেছে আল-আলিয়্যা থেকে, যার মানে শপথ। মাআরিফুল কুরআনও বলে, শব্দটির অর্থ কসম খাওয়া। কুরতুবী এর গঠন বলেন আলিয়্যা থেকে ইয়াফতাইল, আর মিলিয়ে দেখান ২:২২৬ আয়াতের সঙ্গে: লিল্লাযীনা ইউ'লূনা মিন নিসাইহিম, যারা স্ত্রীদের কাছে না যাওয়ার কসম খায়। তাবারী ইবন আব্বাসের ব্যাখ্যাও আনেন: তোমরা কারও উপকার না করার কসম খেয়ো না।"
          },
          {
            "en": "Al-Qurtubi then records a second meaning. A group, he says, held that it means let him not fall short, from alawtu fi kadha, I fell short in such a thing, and he links this to 3:118, la ya'lunakum khabala, they will not fall short in ruining you. He names no holders of this view. He also reports az-Zajjaj supplying an unspoken la before an yu'tu, so the sense is swear that they will not give, while on Abu 'Ubayda's view no such la is needed. The two meanings stand side by side in his text.",
            "bn": "এরপর কুরতুবী দ্বিতীয় একটি অর্থ উল্লেখ করেন। তিনি বলেন, একদল আলেমের মতে এর মানে, সে যেন কমতি না করে। এটা এসেছে আলাওতু ফী কাযা থেকে, অর্থাৎ অমুক কাজে আমি কমতি করেছি। এর সঙ্গে তিনি মিলিয়ে দেখান ৩:১১৮ আয়াত: লা ইয়া'লূনাকুম খাবালা, তোমাদের সর্বনাশ করতে তারা কোনো কমতি করবে না। এই মতের ধারকদের নাম তিনি বলেননি। যাজ্জাজের মতও তিনি আনেন: আন ইউ'তূ-র আগে একটি না-বোধক লা ঊহ্য আছে, তাই অর্থ দাঁড়ায় দেবে না বলে কসম। আবার আবু উবায়দার মতে এমন কোনো লা ধরে নেওয়ার দরকার নেই। তাঁর লেখায় দুই অর্থই পাশাপাশি রয়ে গেছে।"
          },
          {
            "en": "There is also a variant recitation. At-Tabari says most reciters of the cities read wa la ya'tali, while Abu Ja'far and Zayd ibn Aslam are reported to have read wa la yata'alla, on the pattern yatafa'al from the same aliyya. Al-Baghawi names Abu Ja'far for it, with the ta' placed before the hamza. Both forms keep the oath meaning. At-Tabari prefers ya'tali, because it matches the script of the mushaf and the reading of the body of reciters, while the other reading departs from that script.",
            "bn": "এখানে কিরাআতের একটি ভিন্নতাও আছে। তাবারী বলেন, বিভিন্ন শহরের অধিকাংশ কারী পড়েছেন ওয়ালা ইয়া'তালি। তবে আবু জা'ফর ও যায়দ ইবন আসলাম সম্পর্কে বর্ণিত আছে, তাঁরা পড়তেন ওয়ালা ইয়াতাআল্লা, একই আলিয়্যা থেকে ইয়াতাফাআল গঠনে। বাগাভী এ কিরাআত আবু জা'ফরের নামে আনেন এবং বলেন, এতে তা অক্ষরটি হামযার আগে এসেছে। দুই রূপেই অর্থ কসম। তাবারী ইয়া'তালিকেই প্রাধান্য দেন। কারণ এটি মুসহাফের লিখনরীতির সঙ্গে মেলে আর অধিকাংশ কারী এভাবেই পড়েন, অন্যদিকে অপর কিরাআতটি সেই লিখনরীতি থেকে সরে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Relative, Needy, Emigrant",
          "bn": "আত্মীয়, অভাবী, মুহাজির"
        },
        "p": [
          {
            "en": "Ulu-l-fadli wa-s-sa'ah, those of fadl and means: the commentators gloss fadl differently. Ibn Kathir explains it as at-tawl, charity and kindness, and sa'ah as wealth; at-Tabari has those of generosity and means. Al-Muyassar reads the pair as virtue in religion and plenty in wealth. Ma'arif al-Qur'an speaks of those granted knowledge, excellence and the means to spend, and says the phrase was chosen because helping Mistah was no religious duty on Abu Bakr: people of such standing should take care not to swear an oath of this kind.",
            "bn": "উলুল ফাদলি ওয়াস সা'আহ: ফাদল ও সচ্ছলতার অধিকারীরা। ফাদল শব্দের ব্যাখ্যা তাফসীরকারেরা ভিন্ন ভিন্নভাবে দেন। ইবন কাসীরের মতে ফাদল মানে সামর্থ্য, সদকা ও সদাচরণ, আর সা'আহ মানে ধনসম্পদ। তাবারী বলেন, দানশীলতা ও সচ্ছলতার অধিকারী। মুয়াসসার জোড়াটিকে পড়ে দ্বীনের মর্যাদা আর সম্পদের প্রাচুর্য হিসেবে। মাআরিফুল কুরআন বলে, যাদের আল্লাহ জ্ঞান, মর্যাদা ও খরচ করার সামর্থ্য দিয়েছেন। তার ব্যাখ্যায় শব্দগুলো বেছে নেওয়ার কারণ, মিসতাহকে সাহায্য করা আবু বকর (রাঃ)-এর উপর দ্বীনি দায়িত্ব ছিল না। তবু এমন মর্যাদার মানুষদের এ ধরনের কসম থেকে সাবধান থাকা উচিত।"
          },
          {
            "en": "Then the three who are to receive: relatives, the needy, and the emigrants in the way of Allah. Ibn Zayd, in at-Tabari, matches each to Mistah: he was a relative, he was needy, and he had been at Badr. At-Tabari spells it out: Mistah was the son of Abu Bakr's maternal aunt, poor and in want, and among those who left Makkah for Madinah. Al-Baghawi and Ibn Kathir also call him the son of the maternal aunt; al-Qurtubi makes him the son of her daughter, and records that his name was said to be 'Awf, with Mistah a nickname.",
            "bn": "এরপর যে তিন শ্রেণিকে দিতে বলা হয়েছে: আত্মীয়, মিসকীন আর আল্লাহর পথে হিজরতকারী। তাবারীতে ইবন যায়দ তিনটিই মিসতাহর সঙ্গে মিলিয়ে দেন: তিনি আত্মীয় ছিলেন, অভাবী ছিলেন, আর বদরে অংশ নিয়েছিলেন। তাবারী খুলে বলেন, মিসতাহ ছিলেন আবু বকর (রাঃ)-এর খালার ছেলে, গরিব ও অভাবগ্রস্ত, আর মক্কা ছেড়ে মদীনায় হিজরতকারীদের একজন। বাগাভী ও ইবন কাসীরও তাঁকে খালার ছেলে বলেন। কুরতুবীর মতে তিনি খালার মেয়ের ছেলে। কুরতুবী আরও জানান, কারও কারও মতে তাঁর আসল নাম আওফ, আর মিসতাহ তাঁর উপাধি।"
          },
          {
            "en": "Al-Qurtubi draws a ruling from this naming. A false charge of unchastity is a major sin, yet it does not wipe out a person's deeds, because after what Mistah had said Allah still described him by emigration and faith. The same holds, he says, for the other major sins: nothing wipes out deeds except associating partners with Allah, and he cites 39:65, if you associate, your deeds will surely come to nothing. Ibn Kathir, for his part, says Mistah slipped once, that Allah accepted his repentance, and that the prescribed punishment was carried out.",
            "bn": "এই নামকরণ থেকে কুরতুবী একটি মাসআলা বের করেন। সতী নারীর উপর অপবাদ দেওয়া কবীরা গুনাহ। তবু তা মানুষের আমল নষ্ট করে দেয় না, কারণ মিসতাহ যা বলার বলার পরও আল্লাহ তাঁকে হিজরত ও ঈমানের গুণে উল্লেখ করেছেন। তাঁর মতে অন্য কবীরা গুনাহর বেলায়ও একই কথা। আল্লাহর সঙ্গে শিরক ছাড়া আর কিছু আমল বরবাদ করে না, আর এর দলিল হিসেবে তিনি আনেন ৩৯:৬৫ আয়াত: যদি তুমি শিরক কর, তোমার আমল অবশ্যই নিষ্ফল হয়ে যাবে। ইবন কাসীর বলেন, মিসতাহর একবার পদস্খলন হয়েছিল। আল্লাহ তাঁর তওবা কবুল করেছেন, আর তাঁর উপর হদ্দও কায়েম হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Pardon That Wears Away",
          "bn": "যে ক্ষমা দাগ মুছে দেয়"
        },
        "p": [
          {
            "en": "Wa-l-ya'fu wa-l-yasfahu: and let them pardon and overlook. At-Tabari takes the two verbs separately. Let them pardon the wrong that came from those people to them, such as Mistah's wrong against Abu Bakr in spreading the ifk about his daughter. And let them overlook: leave off punishing them for it by withholding what they used to give, and go back to the bounty they showed them before. For at-Tabari, then, the overlooking is completed only when the giving resumes.",
            "bn": "ওয়াল ইয়া'ফূ ওয়াল ইয়াসফাহূ: তারা যেন ক্ষমা করে এবং উপেক্ষা করে। তাবারী ক্রিয়া দুটির ব্যাখ্যা করেন আলাদা আলাদা। প্রথমটির মানে, ওই লোকদের দিক থেকে যে অন্যায় এসেছে তা মাফ করে দেওয়া, যেমন আবু বকর (রাঃ)-এর মেয়ের নামে ইফক ছড়িয়ে মিসতাহ তাঁর প্রতি যে অন্যায় করেছিলেন। দ্বিতীয়টির মানে, যা দিতেন তা বন্ধ রেখে তাদের শাস্তি দেওয়া ছেড়ে দেওয়া, আর আগে যে অনুগ্রহ করতেন সেখানে ফিরে যাওয়া। তাবারীর ব্যাখ্যায় তাই দেওয়া আবার শুরু হলেই উপেক্ষা পূর্ণ হয়।"
          },
          {
            "en": "Al-Qurtubi traces wa-l-ya'fu to 'afa ar-rab', said of a campsite whose traces have worn away: pardon is erasing the wrong until it fades as the marks of an old encampment fade. Ibn Kathir says the pardon covers the earlier offence and harm, and calls the command itself a sign of Allah's forbearance, generosity and gentleness toward His creatures, although they wrong themselves. Al-Muyassar ends on the hardest line: the verse urges pardon and overlooking even when they are met with ill-treatment.",
            "bn": "কুরতুবী ওয়াল ইয়া'ফূ শব্দের মূল খোঁজেন আফাল রাব' কথাটিতে, যা বলা হয় এমন বসতির ভিটা সম্পর্কে, যার চিহ্ন কালের ধুলায় মুছে গেছে। তাঁর মতে ক্ষমা মানে অন্যায়টাকে এমনভাবে মুছে ফেলা, যেভাবে পুরোনো ছাউনির দাগ মিলিয়ে যায়। ইবন কাসীর বলেন, এ ক্ষমা আগের সব দুর্ব্যবহার ও কষ্টের জন্য। আর এই আদেশকেই তিনি দেখেন আল্লাহর সহনশীলতা, দানশীলতা ও কোমলতার নিদর্শন হিসেবে, যদিও বান্দারা নিজেদের উপর জুলুম করে। মুয়াসসার শেষ করে সবচেয়ে কঠিন কথাটি দিয়ে: মন্দ ব্যবহারের জবাবেও আয়াতটি ক্ষমা ও উপেক্ষার প্রতি উৎসাহ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question That Ends the Argument",
          "bn": "যে প্রশ্নে তর্ক শেষ"
        },
        "p": [
          {
            "en": "A-la tuhibbuna an yaghfira-llahu lakum: would you not love that Allah forgive you? The commentators read it as a measure. Ibn Kathir: the recompense is of the same kind as the deed; as you forgive the one who wronged you, We forgive you, and as you overlook, We overlook you. As-Sa'di: if you treat His servants with pardon and overlooking, He treats you the same. Al-Muyassar: would you not love Allah to pass over your faults? Then pass over theirs. At-Tabari: would you not love Allah to cover your sins because of your bounty to them, and leave off punishing you for them?",
            "bn": "আলা তুহিব্বূনা আন ইয়াগফিরাল্লাহু লাকুম: তোমরা কি চাও না যে আল্লাহ তোমাদের ক্ষমা করুন? তাফসীরকারেরা প্রশ্নটিকে পড়েন একটি মাপকাঠি হিসেবে। ইবন কাসীর বলেন, প্রতিদান আমলের মতোই হয়। তুমি যেমন তোমার প্রতি অন্যায়কারীকে ক্ষমা করবে, আমিও তোমাকে ক্ষমা করব, তুমি যেমন উপেক্ষা করবে, আমিও তোমাকে উপেক্ষা করব। সা'দী বলেন, তোমরা তাঁর বান্দাদের সঙ্গে ক্ষমা ও উপেক্ষার আচরণ করলে তিনিও তোমাদের সঙ্গে তেমনই করবেন। মুয়াসসারের ভাষায়: তোমরা কি চাও না আল্লাহ তোমাদের ভুল উপেক্ষা করুন? তাহলে তোমরাও তাদের ভুল উপেক্ষা করো। আর তাবারী বলেন: তোমরা কি চাও না, তাদের প্রতি তোমাদের অনুগ্রহের কারণে আল্লাহ তোমাদের গুনাহ ঢেকে দিন এবং সেজন্য তোমাদের শাস্তি না দেন?"
          },
          {
            "en": "Al-Qurtubi calls the question tamthil wa hujja, a likeness and an argument: as you love Allah's pardon of your sins, so forgive those beneath you. He says the Prophet's ﷺ words look toward this meaning: whoever does not show mercy is not shown mercy. Al-Bukhari (5997) has the saying from Abu Hurayrah, spoken when al-Aqra' ibn Habis, seeing him kiss al-Hasan ibn 'Ali, said he had never kissed any of his ten children: \"Whoever is not merciful to others will not be treated mercifully.\" It is a general narration, not one attached to this verse. Al-Baghawi notes that the question addresses Abu Bakr.",
            "bn": "কুরতুবী প্রশ্নটিকে বলেন তামসীল ওয়া হুজ্জাহ, অর্থাৎ একই সঙ্গে উপমা ও যুক্তি। তোমরা যেমন চাও আল্লাহ তোমাদের গুনাহ মাফ করুন, তেমনি তোমাদের অধীনদের মাফ করে দাও। তাঁর মতে নবী ﷺ-এর একটি কথা এ অর্থের দিকেই ইঙ্গিত করে: যে দয়া করে না, তাকে দয়া করা হয় না। বুখারী (৫৯৯৭) কথাটি এনেছেন আবু হুরায়রা (রাঃ)-এর সূত্রে। নবী ﷺ হাসান ইবন আলীকে চুমু খেলে আকরা ইবন হাবিস বলেছিলেন, তাঁর দশটি সন্তান, কাউকে তিনি কখনো চুমু খাননি। তখন নবী ﷺ বললেন: যে অন্যের প্রতি দয়া করে না, তার প্রতিও দয়া করা হবে না। এটি একটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে যুক্ত নয়। বাগাভী জানান, প্রশ্নটি আবু বকর (রাঃ)-কে উদ্দেশ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath Worth Breaking",
          "bn": "যে কসম ভাঙাই উত্তম"
        },
        "p": [
          {
            "en": "The answer is reported in slightly different words. In at-Tabari's report from 'A'isha, Abu Bakr says: by Allah, I love that Allah forgive me; al-Bukhari's wording, quoted above, opens with yes. Ibn Kathir gives: of course, by Allah, we love, O our Lord, that You forgive us. Then he restored Mistah's maintenance and swore never to take it from him. Ibn Kathir sets the second oath against the first, never will I take it from him against never will I benefit him, and says this is why as-Siddiq was as-Siddiq.",
            "bn": "আবু বকর (রাঃ)-এর জবাব বর্ণনাভেদে সামান্য ভিন্ন শব্দে এসেছে। আয়েশা (রাঃ) থেকে তাবারীর বর্ণনায় তিনি বলেন: আল্লাহর কসম, আমি চাই আল্লাহ আমাকে ক্ষমা করুন। ওপরে উদ্ধৃত বুখারীর বর্ণনায় শুরুতে আছে, অবশ্যই। ইবন কাসীরের বর্ণনায়: অবশ্যই, আল্লাহর কসম, হে আমাদের রব, আমরা চাই তুমি আমাদের ক্ষমা করো। এরপর তিনি মিসতাহর খরচ আবার চালু করলেন এবং কসম খেলেন, তা আর কখনো তুলে নেবেন না। ইবন কাসীর দ্বিতীয় কসমটিকে প্রথমটির মুখোমুখি দাঁড় করান। একদিকে, কখনো তার উপকার করব না; অন্যদিকে, কখনো তা তুলে নেব না। তিনি বলেন, এ কারণেই সিদ্দীক ছিলেন সত্যিকারের সিদ্দীক।"
          },
          {
            "en": "Al-Qurtubi states the rule behind it: whoever swears not to do something and then sees that doing it is better should do it and expiate the oath, as he set out under Surat al-Ma'idah. He reports from al-Baji's al-Muntaqa that jurists held a perpetual oath never to do a sunnah or a recommended act to be a blemish on the swearer's testimony. Ma'arif al-Qur'an says those who swore were taught to break the oath and expiate it. As-Sa'di finds here evidence for spending on a relative, and that spending and kindness are not dropped because a person has sinned.",
            "bn": "এর পেছনের বিধানটি কুরতুবী বলে দেন: কেউ কোনো কাজ না করার কসম খাওয়ার পর যদি দেখে কাজটি করাই উত্তম, তবে সে কাজটি করবে এবং কসমের কাফফারা দেবে। সূরা মায়িদায় তিনি বিষয়টি বিস্তারিত বলেছেন। বাজীর আল-মুনতাকা থেকে তিনি আরও জানান, ফকীহদের মতে কেউ যদি কোনো সুন্নাত বা মুস্তাহাব কাজ চিরদিনের জন্য না করার কসম খায়, তবে তার সাক্ষ্যের উপর দাগ পড়ে। মাআরিফুল কুরআন বলে, যাঁরা কসম খেয়েছিলেন তাঁদের শেখানো হয়েছিল কসম ভেঙে কাফফারা দিতে। সা'দী এখানে আত্মীয়ের জন্য খরচ করার দলিল পান। তিনি আরও বলেন, কেউ গুনাহ করেছে বলে তার জন্য খরচ ও সদাচরণ ছেড়ে দেওয়া হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Called the Most Hopeful Verse",
          "bn": "সবচেয়ে আশার আয়াত"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports 'Abdullah ibn al-Mubarak's verdict: this is the most hopeful verse in the Book of Allah. Some scholars, he adds, said so because of Allah's gentleness, in this very wording, toward those who had sinned in the slander. He lists other verses given the same title: 33:47, give the believers good news of great bounty, read with 42:22, which spells that bounty out; 39:53, O My servants who have transgressed against themselves; 42:19, Allah is gentle with His servants; and 93:5, your Lord will give you, and you will be pleased.",
            "bn": "কুরতুবী আবদুল্লাহ ইবন মুবারকের মত উদ্ধৃত করেন: আল্লাহর কিতাবে এটিই সবচেয়ে আশা-জাগানো আয়াত। তিনি জানান, কোনো কোনো আলেম একথা বলেছেন এই কারণে যে, অপবাদে জড়িয়ে গুনাহ করা মানুষদের প্রতি আল্লাহ এই শব্দগুলোতেই কোমলতা দেখিয়েছেন। একই উপাধি পাওয়া অন্য আয়াতগুলোর তালিকাও তিনি দেন: ৩৩:৪৭, মুমিনদের মহা অনুগ্রহের সুসংবাদ দাও, যা পড়তে হয় ৪২:২২ আয়াতের সঙ্গে, কারণ সেখানে সেই অনুগ্রহের বিবরণ আছে; ৩৯:৫৩, হে আমার বান্দারা যারা নিজেদের উপর বাড়াবাড়ি করেছ; ৪২:১৯, আল্লাহ তাঁর বান্দাদের প্রতি কোমল; আর ৯৩:৫, তোমার রব তোমাকে দেবেন, আর তুমি সন্তুষ্ট হবে।"
          },
          {
            "en": "This needs saying plainly. The verse speaks of one wrong, the slander of 'A'isha (RA), and of the people the Qur'an and its commentators place in it; it describes only what the text describes, and it licenses nothing against any living person or community, nor any reviving of old accusations. The verses that follow, 24:23 to 24:25, warn in the Qur'an's own words that those who accuse chaste, unaware believing women are cursed. What the verse asks of the reader is turned inward: name what anger has cut off, and put its question to yourself before restoring it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি নির্দিষ্ট অন্যায়ের কথা বলে, আয়েশা (রাঃ)-এর বিরুদ্ধে রটানো অপবাদ, আর সেই ঘটনায় কুরআন ও তাফসীরকারেরা যাঁদের কথা বলেছেন তাঁদের কথা। পাঠ্যে যা বর্ণিত, আয়াত কেবল সেটুকুই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না, পুরোনো অভিযোগ খুঁচিয়ে তোলারও না। পরের আয়াতগুলো, ২৪:২৩ থেকে ২৪:২৫, কুরআনের নিজের ভাষায় সতর্ক করে: যারা সতী, সরলমনা মুমিন নারীদের অপবাদ দেয়, তারা অভিশপ্ত। এ আয়াত পাঠকের কাছে যা চায় তা নিজের ভেতরের কাজ। রাগ আপনার কাছ থেকে কী কেটে দিয়েছে, তা চিহ্নিত করুন, আর ফিরিয়ে দেওয়ার আগে আয়াতের প্রশ্নটি নিজেকে করুন।"
          }
        ]
      }
    ]
  },
  "24:23": {
    "sections": [
      {
        "h": {
          "en": "No Exception This Time",
          "bn": "এবার কোনো ব্যতিক্রম নেই"
        },
        "p": [
          {
            "en": "After the call to pardon in 24:22, the passage turns back to those who spread the charge, and its tone hardens. Inna alladhina yarmuna: those who throw, the same verb that 24:4 used for accusers who bring no four witnesses. Ma'arif al-Qur'an, drawing on Bayan al-Qur'an, grants that on the face of it the subject seems repeated, then says there is a big difference. At the end of 24:4 and 24:5, those who repent are exempted and promised forgiveness. Here the curse is announced, in this world and the next, without any exception.",
            "bn": "২৪:২২ আয়াতে ক্ষমার আহ্বানের পর আলোচনা আবার ফিরে আসে অপবাদ ছড়ানো লোকদের দিকে, আর সুর এবার কঠোর। ইন্নাল্লাযীনা ইয়ারমূনা: যারা ছুড়ে মারে। চারজন সাক্ষী হাজির করতে না পারা অভিযোগকারীদের বেলায় ২৪:৪ আয়াতও এই ক্রিয়াই ব্যবহার করেছে। মাআরিফুল কুরআন বায়ানুল কুরআনের সূত্রে মেনে নেয় যে বাহ্যত বিষয়টা পুনরাবৃত্তি মনে হয়। তারপর বলে, দুটোর মধ্যে বড় পার্থক্য আছে। ২৪:৪ ও ২৪:৫ আয়াতের শেষে তওবাকারীদের আলাদা করে মাগফিরাতের আশ্বাস দেওয়া হয়েছে। এখানে দুনিয়া ও আখিরাতে লানতের ঘোষণা এসেছে, কোনো ব্যতিক্রম ছাড়াই।"
          },
          {
            "en": "That missing exception drives most of what the commentators say here: whom the verse means, whether repentance reaches its subjects, and what kind of curse it pronounces. The rebukes, warnings and the call to pardon around it, from 24:12 to 24:22, are treated on their own pages. This article stays with the thirteen Arabic words of 24:23. It only points ahead to 24:24, where the slanderers' own tongues, hands and feet will bear witness, and to 24:26, which declares the accused innocent of what is said.",
            "bn": "এই না-থাকা ব্যতিক্রমটাই তাফসীরকারদের আলোচনার বেশির ভাগ চালিয়ে নেয়। আয়াত কাদের কথা বলছে, তওবা তাদের পর্যন্ত পৌঁছায় কি না, আর লানতটা কোন ধরনের, সব প্রশ্ন এখান থেকেই। আশপাশের তিরস্কার, সতর্কবাণী আর ক্ষমার আহ্বান, ২৪:১২ থেকে ২৪:২২ পর্যন্ত, আলাদা পাতায় আলোচিত হয়েছে। এ লেখা থাকবে ২৪:২৩ আয়াতের তেরোটি আরবি শব্দের সঙ্গেই। সামনের দিকে শুধু ইশারা থাকবে ২৪:২৪ আয়াতের, যেখানে অপবাদদাতাদের জিহ্বা, হাত ও পা তাদেরই বিরুদ্ধে সাক্ষ্য দেবে, আর ২৪:২৬ আয়াতের, যা অভিযুক্তদের লোকের কথা থেকে নির্দোষ ঘোষণা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Chaste, Unaware, Believing",
          "bn": "সতী, বেখবর, ঈমানদার"
        },
        "p": [
          {
            "en": "Al-muhsanat: at-Tabari glosses it as al-'afifat, the chaste, and as-Sa'di as women who keep themselves from immorality. The second word is the verse's most striking. Al-ghafilat means unaware, and at-Tabari says unaware of indecencies. Al-Baghawi explains that the doing of indecency does not enter such a woman's heart, and adds: and 'A'isha was like that. As-Sa'di and al-Muyassar say the same in their own words: these are women in whose hearts the thing has never even occurred.",
            "bn": "আল-মুহসানাত শব্দের অর্থ তাবারী করেন আল-আফীফাত, মানে সতী নারী। সা'দী বলেন, যারা নিজেদের অশ্লীলতা থেকে দূরে রাখে। দ্বিতীয় শব্দটিই আয়াতের সবচেয়ে চোখে পড়ার মতো। আল-গাফিলাত মানে বেখবর। তাবারীর ভাষায়, অশ্লীল কাজ সম্পর্কে বেখবর। বাগাভী খুলে বলেন, এমন নারীর মনে অশ্লীল কাজ করার কথা জাগেই না। তারপর যোগ করেন: আয়েশা (রাঃ) ছিলেন এমনই। সা'দী ও মুয়াসসার নিজেদের ভাষায় একই কথা বলেন: এরা সেই নারী, যাদের মনে এমন চিন্তা কখনো উঁকিও দেয়নি।"
          },
          {
            "en": "The third word, al-mu'minat, at-Tabari spells out as believing in Allah and His Messenger and in what he brought from Allah. Together the three describe someone with no guard up, because she has nothing to guard. That is what makes the charge so cruel: she is hurt by talk she does not know exists. Ibn Kathir slips a short aside in after al-ghafilat: it came out in the manner of the usual case. The phrase marks a description as reflecting how things normally are, not as a condition that would leave other women outside the verse.",
            "bn": "তৃতীয় শব্দ আল-মু'মিনাত। তাবারী এর ব্যাখ্যা দেন: আল্লাহ, তাঁর রাসূল এবং রাসূল আল্লাহর কাছ থেকে যা এনেছেন তার প্রতি ঈমান রাখে এমন নারী। তিনটি শব্দ মিলে এমন একজনের ছবি আঁকে, যার কোনো পাহারা নেই, কারণ পাহারা দেওয়ার মতো কিছু তার নেই। অপবাদটা এ কারণেই এত নিষ্ঠুর। যে কথার অস্তিত্বই সে জানে না, তা-ই তাকে আঘাত করে। ইবন কাসীর আল-গাফিলাত শব্দের পরে ছোট একটি মন্তব্য জুড়ে দেন: কথাটি এসেছে সাধারণ অবস্থার ধরনে। এ কথার মানে, বিশেষণটি সাধারণত যা হয় তার বিবরণ, কোনো শর্ত নয় যে এর বাইরের নারীরা আয়াতের আওতা থেকে বাদ পড়বে।"
          },
          {
            "en": "Al-Qurtubi widens the protection in the other direction. The verse names women, but he records that the scholars agree the ruling for chaste men in a charge of slander is the same as for chaste women, by analogy and inference. An-Nahhas, whom he quotes, reads the grammar itself as covering both: the implied phrase is the chaste souls, so male and female enter it, and the masculine of those who throw likewise takes in accusers of either sex.",
            "bn": "কুরতুবী সুরক্ষাটাকে অন্য দিকেও ছড়িয়ে দেন। আয়াতে নারীদের কথা এসেছে, কিন্তু তিনি লেখেন, আলেমগণ একমত যে অপবাদের বিধানে সতী পুরুষদের হুকুমও সতী নারীদের মতোই। এটা কিয়াস ও দলিল থেকে নেওয়া। তিনি নাহহাসের মতও উদ্ধৃত করেন, যিনি ব্যাকরণের ভেতরেই দুই লিঙ্গকে খুঁজে পান। তাঁর মতে এখানে উহ্য শব্দটি হলো 'সতী প্রাণসমূহ', ফলে নারী-পুরুষ দুজনই এর ভেতরে পড়ে। 'যারা ছুড়ে মারে' কথাটির পুংলিঙ্গও একইভাবে দুই লিঙ্গের অভিযোগকারীকেই ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Far in Both Worlds",
          "bn": "দুই জগতেই দূরে ঠেলে দেওয়া"
        },
        "p": [
          {
            "en": "Lu'inu: they are cursed. At-Tabari explains it as being put far from the mercy of Allah in this world and the Hereafter, and he places the great punishment in the Hereafter: the punishment of Jahannam. As-Sa'di notes that a curse falls only for a major sin, and that the verse stresses its continuing upon them in both abodes. The great punishment comes on top of the curse: He has put them far from His mercy and brought His severe retribution down on them.",
            "bn": "লুইনূ: তারা অভিশপ্ত। তাবারী এর ব্যাখ্যা দেন, দুনিয়া ও আখিরাতে আল্লাহর রহমত থেকে দূরে সরিয়ে দেওয়া। আর গুরুতর শাস্তিকে তিনি রাখেন আখিরাতে: জাহান্নামের আযাব। সা'দী লক্ষ করেন, লানত কেবল কবীরা গুনাহর উপরেই আসে, আর আয়াতটি জোর দিয়ে বলছে যে দুই জগতেই তা তাদের উপর লেগে থাকবে। গুরুতর শাস্তি আসে লানতের উপর বাড়তি হিসেবে। তিনি তাদের রহমত থেকে দূরে সরিয়েছেন, তারপর তাদের উপর নামিয়েছেন তাঁর কঠিন প্রতিশোধ।"
          },
          {
            "en": "Al-Qurtubi asks what a curse can mean for a believer who slanders. If the verse means believing accusers, he reports the scholars as saying, the curse is a distancing. Among the things they count in it are the wariness other believers come to feel toward such a person and the loss of good mention on their tongues: whoever spoils another's name loses his own. On the view that the verse concerns 'A'isha alone, he adds, these hardships fall on 'Abd Allah ibn Ubayy and those like him. Ibn Kathir sets the phrase beside 33:57, where those who harm Allah and His Messenger are cursed in this world and the Hereafter.",
            "bn": "কুরতুবী প্রশ্ন তোলেন, অপবাদ দেওয়া কোনো মু'মিনের বেলায় লানতের অর্থ কী হতে পারে। তিনি আলেমদের কথা উদ্ধৃত করেন: আয়াত যদি মু'মিন অভিযোগকারীদের বোঝায়, তবে লানত মানে দূরে ঠেলে দেওয়া। এর মধ্যে তাঁরা যা যা গোনেন, তাতে আছে এমন মানুষের ব্যাপারে অন্য মু'মিনদের মনে সংকোচ জন্মানো, আর তাদের মুখে সুনাম হারানো। যে অন্যের নাম নষ্ট করে, সে নিজের নামটাই খোয়ায়। তিনি আরও বলেন, যারা মনে করেন আয়াতটি কেবল আয়েশা (রাঃ)-র ব্যাপারে, তাদের মতে এই কষ্টগুলো পড়বে আবদুল্লাহ ইবন উবাই ও তার মতো লোকদের উপর। ইবন কাসীর এ বাক্যাংশকে পাশে রাখেন ৩৩:৫৭ আয়াতের, যেখানে আল্লাহ ও তাঁর রাসূলকে যারা কষ্ট দেয় তারা দুনিয়া ও আখিরাতে অভিশপ্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "One Woman or a Household",
          "bn": "একজন নারী, নাকি পুরো পরিবার"
        },
        "p": [
          {
            "en": "At-Tabari opens the question plainly: the people of interpretation differed over which chaste women carry this ruling. Some said it was for 'A'isha specifically. He gives Khasif's exchange with Sa'id ibn Jubayr: which is worse, fornication or slandering a chaste woman? Fornication, said Sa'id. Khasif cited this verse, and Sa'id answered that it was for 'A'isha specifically. Ibn Kathir adds that Ibn Abi Hatim relays the same words, revealed about 'A'isha specifically, from Ibn 'Abbas, and that Muqatil ibn Hayyan said so too.",
            "bn": "তাবারী প্রশ্নটা সোজাসুজি তোলেন: কোন সতী নারীদের বেলায় এ বিধান, তা নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। কেউ বলেছেন, এটা বিশেষভাবে আয়েশা (রাঃ)-র জন্য। তিনি খাসীফ ও সাঈদ ইবন জুবাইরের কথোপকথন আনেন। খাসীফ জিজ্ঞেস করলেন, কোনটা বেশি গুরুতর, যিনা নাকি সতী নারীকে অপবাদ দেওয়া? সাঈদ বললেন, যিনা। খাসীফ এ আয়াত পেশ করলেন। সাঈদ জবাব দিলেন, এটা বিশেষভাবে আয়েশা (রাঃ)-র জন্য ছিল। ইবন কাসীর যোগ করেন, ইবন আবী হাতিম ইবন আব্বাস (রাঃ) থেকে একই কথা বর্ণনা করেছেন, বিশেষভাবে আয়েশা (রাঃ)-র ব্যাপারে নাযিল হয়েছে। মুকাতিল ইবন হাইয়ানও তা-ই বলেছেন।"
          },
          {
            "en": "Others said it was for the wives of the Prophet ﷺ specifically. At-Tabari gives this from ad-Dahhak, and Ibn Kathir adds Abu l-Jawza' and Salama ibn Nubayt. A report from Ibn 'Abbas through al-'Awfi says the verse means the Prophet's wives, whom the people of hypocrisy accused, so Allah made the curse and anger binding on them. Then 24:4 came down, bringing flogging and repentance: the repentance is accepted, and the testimony is rejected.",
            "bn": "অন্যরা বলেছেন, এটা বিশেষভাবে নবী ﷺ-এর স্ত্রীদের জন্য। তাবারী এ মত আনেন দাহহাক থেকে, আর ইবন কাসীর সঙ্গে যোগ করেন আবুল জাওযা ও সালামা ইবন নুবাইতকে। আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা বলে, আয়াতের উদ্দেশ্য নবী ﷺ-এর স্ত্রীগণ, যাদের উপর মুনাফিকরা অপবাদ দিয়েছিল। তাই আল্লাহ তাদের জন্য লানত ও গযব অবধারিত করলেন। এরপর নাযিল হলো ২৪:৪ আয়াত, সঙ্গে নিয়ে এল বেত্রাঘাত ও তওবা। তওবা কবুল হয়, তবে সাক্ষ্য গ্রহণ করা হয় না।"
          },
          {
            "en": "A third report from Ibn 'Abbas comes through an unnamed shaykh, of Banu Asad in at-Tabari and of Banu Kahil in al-Baghawi. He was explaining Surat an-Nur, and at this verse he said it concerned 'A'isha and the Prophet's wives, that it was mubhama, and that there was no repentance for those slanderers. He then recited 24:4 and 24:5 and said Allah gave those a repentance and gave none to whoever slandered these. One of those present, the report says, almost rose to kiss his head. Ibn Kathir reads mubhama as general: forbidding the slander of every chaste woman.",
            "bn": "ইবন আব্বাস (রাঃ)-এর তৃতীয় বর্ণনাটি এসেছে এক অনামা শায়খের মাধ্যমে। তাবারীর বর্ণনায় তিনি বনু আসাদের লোক, বাগাভীর বর্ণনায় বনু কাহিলের। ইবন আব্বাস (রাঃ) সূরা নূরের তাফসীর করছিলেন। এ আয়াতে এসে বললেন, এটা আয়েশা (রাঃ) ও নবী ﷺ-এর স্ত্রীদের ব্যাপারে, এটা মুবহামা, আর ওই অপবাদদাতাদের জন্য তওবা নেই। তারপর ২৪:৪ ও ২৪:৫ আয়াত তিলাওয়াত করে বললেন, আল্লাহ ওদের জন্য তওবা রেখেছেন, কিন্তু এঁদের যে অপবাদ দেয় তার জন্য রাখেননি। বর্ণনা বলে, উপস্থিতদের একজন উঠে গিয়ে তাঁর মাথায় চুমু খেতে চেয়েছিলেন। ইবন কাসীর মুবহামা শব্দের অর্থ করেন ব্যাপক: প্রত্যেক সতী নারীকে অপবাদ দেওয়া হারাম করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Revealed for One, Meant for All",
          "bn": "নাযিল একজনকে ঘিরে, বিধান সবার"
        },
        "p": [
          {
            "en": "A fourth group joins the occasion to a general rule. Ibn Zayd said: this is about 'A'isha, and whoever does the like today to Muslim women has what Allah said, but 'A'isha was its imam, the first and leading case. In the same group at-Tabari places Maymun, asked by Ja'far ibn Burqan why 24:4 to 24:5 holds out repentance and this verse does not. Maymun answered that the woman of the first verse may perhaps have done something; the woman of this one has done nothing of the kind.",
            "bn": "চতুর্থ দল নাযিলের উপলক্ষকে জুড়ে দেন একটি ব্যাপক বিধানের সঙ্গে। ইবন যায়দ বলেন, এটা আয়েশা (রাঃ)-র ব্যাপারে। তবে আজও যে মুসলিম নারীদের সঙ্গে এমন করবে, আল্লাহ যা বলেছেন তা তার জন্যও। কিন্তু আয়েশা (রাঃ) ছিলেন এর ইমাম, মানে প্রথম ও প্রধান দৃষ্টান্ত। একই দলে তাবারী রাখেন মাইমুনকে। জাফর ইবন বুরকান তাঁকে জিজ্ঞেস করেছিলেন, ২৪:৪ ও ২৪:৫ আয়াতে তওবার সুযোগ আছে, এখানে নেই কেন? মাইমুন জবাব দেন, প্রথম আয়াতের নারী হয়তো কিছু একটা করে থাকতে পারে। আর এ আয়াতের নারী তেমন কিছুই করেনি।"
          },
          {
            "en": "At-Tabari then gives his own choice: the most correct view is that the verse came down about 'A'isha and that its ruling is general for every woman with the description, because Allah made the words general without singling some women out. So every accuser of such a woman is cursed in both worlds unless he repents of that sin before he dies. The exception in 24:5, he argues, shows this is the ruling for whoever accuses any chaste believing woman, and that the curse here belongs to those who perish unrepentant. Ibn Kathir: at-Tabari chose its generality, and it is the correct view.",
            "bn": "এরপর তাবারী নিজের মত জানান। তাঁর কাছে সবচেয়ে সঠিক কথা হলো, আয়াত নাযিল হয়েছে আয়েশা (রাঃ)-র ব্যাপারে, তবে এর বিধান এ গুণের অধিকারী প্রত্যেক নারীর বেলায় ব্যাপক। কারণ আল্লাহ শব্দগুলোকে ব্যাপক রেখেছেন, কাউকে আলাদা করে বেছে নেননি। তাই এমন নারীকে যে-ই অপবাদ দেবে, সে দুই জগতে অভিশপ্ত, যদি না মৃত্যুর আগে সে গুনাহ থেকে তওবা করে। তাঁর যুক্তি, ২৪:৫ আয়াতের ব্যতিক্রম দেখিয়ে দেয় যে যেকোনো সতী মু'মিন নারীকে অপবাদদাতার বিধান এটাই। আর এখানকার লানত তাদের জন্য, যারা তওবা ছাড়াই মারা যায়। ইবন কাসীর বলেন, তাবারী ব্যাপকতার মত বেছে নিয়েছেন, আর সেটাই সঠিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Is the Way Back Closed",
          "bn": "ফেরার পথ কি বন্ধ"
        },
        "p": [
          {
            "en": "So the commentators divide over repentance as well as over whom. One side holds that there is no repentance for those who slandered the Prophet's wives. The Banu Asad report from Ibn 'Abbas says so, and al-Qurtubi records the same from ad-Dahhak, setting it against the accusers of other chaste women, for whom Allah made a repentance in 24:5. The other side keeps the door open. At-Tabari reads the curse as the fate of those who die unrepentant, and al-Qurtubi records a view, introduced with it is said, that this threat is for whoever persists in the slander and does not repent.",
            "bn": "তাই তাফসীরকারেরা কাদের কথা, শুধু সে প্রশ্নেই নয়, তওবার প্রশ্নেও দুই ভাগ। এক পক্ষের মতে, যারা নবী ﷺ-এর স্ত্রীদের অপবাদ দিয়েছে তাদের তওবা নেই। ইবন আব্বাস (রাঃ)-এর বনু আসাদ সূত্রের বর্ণনা এ কথাই বলে। কুরতুবীও দাহহাক থেকে একই মত আনেন এবং একে দাঁড় করান অন্য সতী নারীদের অভিযোগকারীদের বিপরীতে, যাদের জন্য আল্লাহ ২৪:৫ আয়াতে তওবা রেখেছেন। অন্য পক্ষ দরজা খোলা রাখেন। তাবারীর কাছে লানত তাদের পরিণতি, যারা তওবা ছাড়া মারা যায়। কুরতুবী 'বলা হয়' বলে একটি মতও আনেন: এ হুমকি তার জন্য, যে অপবাদে অটল থাকে আর তওবা করে না।"
          },
          {
            "en": "Ma'arif al-Qur'an, following Bayan al-Qur'an, takes the persisting reading furthest. It holds that the verse is aimed at those who kept up the slander against 'A'isha even after her exoneration was revealed, and identifies them as the hypocrites; those who felt remorse, it says, were pardoned. Al-Baghawi records Muqatil naming 'Abd Allah ibn Ubayy the hypocrite. Al-Qurtubi also records, again with it is said, that the verse came down about the idolaters of Makka, who would say of a woman who emigrated that she had left only to be immoral.",
            "bn": "মাআরিফুল কুরআন বায়ানুল কুরআনের অনুসরণে অটল থাকার ব্যাখ্যাকে সবচেয়ে দূর পর্যন্ত নিয়ে যায়। তার মতে আয়াতের লক্ষ্য তারা, যারা আয়েশা (রাঃ)-র নির্দোষিতার আয়াত নাযিল হওয়ার পরও অপবাদ চালিয়ে গেছে। তাদের সে মুনাফিক বলে চিহ্নিত করে। আর যারা অনুতপ্ত হয়েছিল, তাদের ক্ষমা করা হয়েছে। বাগাভী মুকাতিলের কথা আনেন, যিনি নাম নেন মুনাফিক আবদুল্লাহ ইবন উবাইয়ের। কুরতুবী আবারও 'বলা হয়' বলে আরেকটি মত আনেন: আয়াত নাযিল হয়েছে মক্কার মুশরিকদের ব্যাপারে। কোনো নারী হিজরত করলে তারা বলত, সে বেরিয়েছে কেবল অশ্লীলতার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Among the Seven That Ruin",
          "bn": "ধ্বংসকারী সাতের তালিকায়"
        },
        "p": [
          {
            "en": "Ibn Kathir supports the general reading with a hadith that ends on the verse's three descriptions. He gives it through Ibn Abi Hatim and notes that both Sahihs recorded it. He cites it because it bears out the general sense: it names no particular women, and it counts the slander of any woman so described among a handful of sins that ruin the one who commits them.",
            "bn": "ব্যাপক অর্থের পক্ষে ইবন কাসীর একটি হাদীস আনেন, যার শেষে আয়াতের তিনটি বিশেষণই ফিরে এসেছে। তিনি ইবন আবী হাতিমের সূত্রে হাদীসটি উল্লেখ করে বলেন, দুই সহীহ গ্রন্থেই এটি আছে। হাদীসটি তিনি আনেন কারণ এতে ব্যাপক অর্থের সমর্থন আছে। এতে নির্দিষ্ট কোনো নারীর নাম নেই। এমন গুণের যেকোনো নারীকে অপবাদ দেওয়াকে হাদীসটি গণ্য করে হাতে-গোনা কয়েকটি গুনাহর মধ্যে, যা গুনাহকারীকে ধ্বংস করে দেয়।"
          },
          {
            "en": "Al-Bukhari's wording, from Abu Hurayra: The Prophet (ﷺ) said, \"Avoid the seven great destructive sins.\" They (the people!) asked, \"O Allah's Apostle! What are they?\" He said, \"To join partners in worship with Allah; to practice sorcery; to kill the life which Allah has forbidden except for a just cause (according to Islamic law); to eat up usury (Riba), to eat up the property of an orphan; to give one's back to the enemy and fleeing from the battle-field at the time of fighting and to accuse chaste women who never even think of anything touching chastity and are good believers.\" (Sahih al-Bukhari 6857)",
            "bn": "আবু হুরায়রা (রাঃ) থেকে বুখারীর একটি বর্ণনার ভাষ্য: নবী ﷺ বললেন, \"সাতটি ধ্বংসকারী গুনাহ থেকে বেঁচে থাকো।\" লোকেরা জিজ্ঞেস করল, \"হে আল্লাহর রাসূল, সেগুলো কী?\" তিনি বললেন, \"আল্লাহর সঙ্গে শিরক করা, জাদু, আল্লাহ যে প্রাণ হত্যা হারাম করেছেন ন্যায্য কারণ ছাড়া তা হত্যা করা, সুদ খাওয়া, ইয়াতীমের সম্পদ খাওয়া, যুদ্ধের দিন পিঠ দেখিয়ে পালানো, আর সতী, বেখবর, ঈমানদার নারীদের অপবাদ দেওয়া।\" (আমাদের অনুবাদ) (সহীহ বুখারী ৬৮৫৭)"
          },
          {
            "en": "The list sets the slander of such women beside associating partners with Allah and killing a soul, and the company it keeps says enough about its weight. Two further reports in the fetched commentaries are only mentioned here. At-Tabari relays, through his own chain, a report from 'A'isha about the moment this passage was revealed, with no grading; Ibn Kathir remarks that it shows her as the occasion of the verse, not that its ruling is hers alone. Ibn Kathir also relays from at-Tabarani a report through Hudhayfa on the weight of this sin, likewise ungraded, and nothing is built on it here.",
            "bn": "তালিকাটি এমন নারীদের অপবাদ দেওয়াকে রেখেছে শিরক ও প্রাণহত্যার পাশে। কোন গুনাহর সঙ্গে তার জায়গা হয়েছে, তাতেই তার ভার বোঝা যায়। এখানে পাওয়া তাফসীরগুলোতে আরও দুটি বর্ণনা আছে, যাদের শুধু উল্লেখ করা হচ্ছে। তাবারী নিজের সনদে আয়েশা (রাঃ) থেকে একটি বর্ণনা আনেন, এ অংশ নাযিলের মুহূর্ত নিয়ে, কোনো মান নির্ণয় ছাড়া। ইবন কাসীর মন্তব্য করেন, এতে দেখা যায় তিনি আয়াত নাযিলের উপলক্ষ, বিধানটি কেবল তাঁর জন্য সীমিত নয়। ইবন কাসীর তাবারানী থেকে হুযাইফা (রাঃ)-র সূত্রে এ গুনাহর ভার নিয়ে আরেকটি বর্ণনাও আনেন। সেটিরও মান নির্ণয় নেই, আর এখানে তার উপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "After the Acquittal Was Revealed",
          "bn": "নির্দোষিতা নাযিলের পরে"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his comment by saying the Mothers of the Believers are more entitled than any other chaste woman to be included in this verse, above all 'A'isha (RA), the occasion of its revelation. Later he turns to a report at-Tabari carries from 'A'isha (RA) herself about the hour when these verses were recited to her. It comes without a grading in the commentaries read here, so only his remark on it is given: nothing in it makes the ruling hers alone. It shows that she, and no one else, was the occasion. The passage then closes with her acquittal in 24:26, where the accused are declared innocent.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শুরু করেন এ কথা দিয়ে যে, এ আয়াতের আওতায় পড়ার অধিকার অন্য যেকোনো সতী নারীর চেয়ে উম্মাহাতুল মু'মিনীনের বেশি। বিশেষ করে তাঁর, যিনি এ আয়াত নাযিলের উপলক্ষ, আয়েশা (রাঃ)। পরে তিনি একটি বর্ণনার কথা তোলেন, যা তাবারী এনেছেন খোদ আয়েশা (রাঃ) থেকে। তাঁকে এ আয়াতগুলো পড়ে শোনানোর সময়টা নিয়ে সেই বর্ণনা। এখানে দেখা তাফসীরগুলোতে এর কোনো মান বলা নেই, তাই শুধু ইবন কাসীরের মন্তব্যটুকু দেওয়া হলো: এতে এমন কিছু নেই যে বিধানটি কেবল তাঁর জন্য। এতে বোঝা যায়, নাযিলের উপলক্ষ তিনিই, অন্য কেউ নন। এরপর আলোচনা শেষ হয় ২৪:২৬ আয়াতে তাঁর নির্দোষিতার ঘোষণা দিয়ে, যেখানে অভিযুক্তদের লোকের কথা থেকে মুক্ত বলা হয়েছে।"
          },
          {
            "en": "The verse condemns those who throw the charge, and it leaves their reckoning to Allah. No reader is invited to pass a sentence on another person with it. The accused women are the wronged party from first to last, and the verse licenses nothing against any living person or community. Its demand on the reader runs the other way: to treat every chaste believer's name, man's or woman's, as something the Qur'an has placed under guard, and a person's own tongue as the place where that guard begins.",
            "bn": "আয়াতটি নিন্দা করে অপবাদদাতাদের, আর তাদের হিসাব ছেড়ে দেয় আল্লাহর হাতে। কোনো পাঠককে কারও ব্যাপারে ফয়সালা দেওয়ার আমন্ত্রণ এতে নেই। অভিযুক্ত নারীরা শুরু থেকে শেষ পর্যন্ত মজলুম। আর আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে আয়াতটি কিছুরই অনুমতি দেয় না। পাঠকের কাছে এর দাবি বরং উল্টো দিকে। প্রত্যেক সতী মু'মিনের সুনাম, নারী হোক বা পুরুষ, কুরআন পাহারায় রেখেছে। আর সেই পাহারা শুরু হয় নিজের জিহ্বা থেকে।"
          }
        ]
      }
    ]
  },
  "24:24": {
    "sections": [
      {
        "h": {
          "en": "The Day This Sentence Names",
          "bn": "যেদিনের কথা এ বাক্যে"
        },
        "p": [
          {
            "en": "Nine Arabic words: yawma tashhadu 'alayhim alsinatuhum wa aydihim wa arjuluhum bima kanu ya'malun, on a Day when their tongues, their hands and their feet will bear witness against them about what they used to do. The sentence does not begin afresh. At-Tabari attaches yawma, the Day, to the great punishment that closes 24:23, and as-Sa'di and the Muyassar read it the same way: that punishment is on the Day of Resurrection. So 24:24 says when it comes, and it says who will speak when it does.",
            "bn": "আরবিতে মোটে নয়টি শব্দ: ইয়াওমা তাশহাদু আলাইহিম আলসিনাতুহুম ওয়া আইদীহিম ওয়া আরজুলুহুম বিমা কানূ ইয়া'মালূন। যেদিন তাদের জিহ্বা, তাদের হাত আর তাদের পা তাদের বিরুদ্ধে সাক্ষ্য দেবে, তারা যা করত সে বিষয়ে। বাক্যটা নতুন করে শুরু হয়নি। 'ইয়াওমা', অর্থাৎ 'যেদিন', শব্দটিকে তাবারী জুড়ে দেন ২৪:২৩ আয়াতের শেষের সেই গুরুতর শাস্তির সঙ্গে। সা'দী আর মুয়াসসারও এভাবেই পড়েন: সেই শাস্তি কিয়ামতের দিনে। ২৪:২৪ তাই জানিয়ে দেয় শাস্তি কবে আসবে, আর তখন কথা বলবে কারা।"
          },
          {
            "en": "By the run of the passage, the people spoken of are those of 24:23, who threw a false charge of indecency at chaste, unaware, believing women. Who those women were, and what the commentators say about repentance, is told at 24:23 and is not repeated here. The next verse, 24:25, turns to the full recompense Allah will pay that Day. Between the two stands a short scene of testimony. This article stays with its three witnesses, and with the question the first of them raises: how can a tongue speak when the mouth is sealed?",
            "bn": "আয়াতের ধারা ধরে দেখলে, যাদের কথা হচ্ছে তারা ২৪:২৩ আয়াতেরই মানুষ। সতী, বেখবর, ঈমানদার নারীদের দিকে তারা অশ্লীলতার অপবাদ ছুড়েছিল। সেই নারীরা কারা, আর তওবা নিয়ে তাফসীরকারেরা কী বলেছেন, তা ২৪:২৩ আয়াতের আলোচনায় আছে, এখানে আর বলা হচ্ছে না। পরের আয়াত ২৪:২৫ বলে সেই পুরো প্রতিদানের কথা, যা আল্লাহ সেদিন মিটিয়ে দেবেন। এ দুটির মাঝখানে সাক্ষ্যের ছোট্ট এক দৃশ্য। এ লেখা সেই দৃশ্যের তিনজন সাক্ষীকে নিয়ে, আর প্রথম সাক্ষীকে ঘিরে ওঠা প্রশ্নটি নিয়ে: মুখে মোহর পড়ে গেলে জিহ্বা কথা বলে কী করে?"
          }
        ]
      },
      {
        "h": {
          "en": "The Tongue Is Called First",
          "bn": "সবার আগে জিহ্বার ডাক"
        },
        "p": [
          {
            "en": "Other verses also describe the body testifying, each with its own list. In 36:65 the mouths are sealed while the hands speak and the feet testify; in 41:20 the witnesses are hearing, eyes and skins. Of these three lists, only the list in 24:24 calls the tongue itself as a witness, and it calls the tongue before the hands and the feet. None of the commentaries read here explains that order, so what follows is our own reading of it.",
            "bn": "শরীরের সাক্ষ্যের কথা অন্য আয়াতেও আছে, একেক জায়গায় একেক তালিকা। ৩৬:৬৫ আয়াতে মুখে মোহর পড়ে, হাত কথা বলে, পা সাক্ষ্য দেয়। ৪১:২০ আয়াতে সাক্ষী হয় কান, চোখ আর চামড়া। এই তিনটি তালিকার মধ্যে কেবল ২৪:২৪ আয়াতেই জিহ্বা নিজে সাক্ষী, আর তার ডাক পড়ে হাত ও পায়েরও আগে। এখানে দেখা তাফসীরগুলোর কোনোটিই এই ক্রমের কারণ বলে না। তাই এর পরের কথাটুকু আমাদের নিজেদের বোঝা।"
          },
          {
            "en": "The wrong in this passage was done by talking. In 24:15 the slander is received with tongues and said with mouths, by people who had no knowledge of it. When the Day comes, the part of the body that did the harm is the first called to speak about it. Hands and feet may have had their share, but the charge itself was made of words.",
            "bn": "এ অংশের অন্যায়টা হয়েছিল কথা দিয়েই। ২৪:১৫ আয়াতে দেখা যায়, অপবাদটা লোকে জিহ্বায় জিহ্বায় নিয়েছে, মুখে বলেছে, অথচ সে বিষয়ে তাদের কোনো জ্ঞান ছিল না। সেদিন এলে শরীরের যে অঙ্গ আঘাতটা করেছিল, সে বিষয়ে বলার ডাকও সবার আগে পড়বে তারই। হাত-পায়েরও হয়তো ভাগ ছিল, কিন্তু অপবাদ জিনিসটা তৈরি শব্দ দিয়ে।"
          },
          {
            "en": "Not everyone quoted here ties the scene to the slanderers. Ibn Kathir opens with a Companion's saying, relayed through Ibn Abi Hatim, that places it among the idolaters, when they choose to deny what they did. Al-Qurtubi's first explanation keeps it with the talk of this passage: what they used to do is slander and false accusation, qadhf and buhtan. At-Tabari, in his own explanation, names no group and speaks of the moment when one of them denies his sins. The difference is left here as it stands.",
            "bn": "উদ্ধৃত সবাই অবশ্য দৃশ্যটাকে অপবাদদাতাদের সঙ্গে বাঁধেন না। ইবন কাসীর শুরু করেন একজন সাহাবীর একটি কথা দিয়ে, ইবন আবী হাতিমের সূত্রে। তাতে দৃশ্যটা মুশরিকদের, যখন তারা নিজেদের কাজ অস্বীকার করার পথ ধরে। কুরতুবীর প্রথম ব্যাখ্যা থাকে এ অংশের প্রসঙ্গেই: তারা যা করত, তা হলো অপবাদ আর মিথ্যা দোষারোপ, কাযফ ও বুহতান। তাবারী নিজের ব্যাখ্যায় কোনো দলের নাম নেন না। তিনি বলেন সেই মুহূর্তের কথা, যখন তাদের একজন নিজের গুনাহ অস্বীকার করে। এই ভিন্নতা যেমন আছে, এখানে তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "If Mouths Are Sealed, Who Speaks?",
          "bn": "মোহরের পরে কার জিহ্বা"
        },
        "p": [
          {
            "en": "At-Tabari sets the moment. It is the Day of Resurrection, when one of them denies the sins he earned in the world as Allah confronts him with them; then Allah seals their mouths, and their hands and feet testify to what they used to do. Having said that, he stops for an objection a careful reader would raise: how do their tongues testify against them when their mouths have been sealed? The commentators give more than one answer, and the answers differ.",
            "bn": "মুহূর্তটা ঠিক করে দেন তাবারী। কিয়ামতের দিন আল্লাহ তাদের একজনের সামনে তার দুনিয়ার গুনাহগুলো তুলে ধরবেন, আর সে তা অস্বীকার করবে। তখন আল্লাহ তাদের মুখে মোহর মেরে দেবেন, আর তাদের হাত-পা সাক্ষ্য দেবে তারা কী করত। এটুকু বলে তিনি থামেন এমন এক আপত্তিতে, যা মন দিয়ে পড়া যেকোনো পাঠকের মনে আসবে: মুখে মোহর পড়ে গেলে তাদের জিহ্বা তাদের বিরুদ্ধে সাক্ষ্য দেয় কীভাবে? তাফসীরকারেরা এর একাধিক জবাব দেন, আর জবাবগুলো এক নয়।"
          },
          {
            "en": "At-Tabari's own answer is that the tongues belong to other people. The meaning, he says, is that the tongues of some of them testify against others, and not that their tongues speak while the mouths are sealed. Al-Qurtubi gives this explanation first and ties it to the slander: some testify against others about the false charge they used to make. Al-Baghawi records it too, introduced with it is said, and he adds the hands and the feet to it.",
            "bn": "তাবারীর নিজের জবাব, জিহ্বাগুলো অন্য মানুষের। তাঁর কথায় এর মানে, তাদের কারও জিহ্বা অন্য কারও বিরুদ্ধে সাক্ষ্য দেবে। মুখে মোহর থাকা অবস্থায় তাদের জিহ্বা কথা বলবে, এমন মানে নয়। কুরতুবী এ ব্যাখ্যাই আনেন সবার আগে, আর একে বাঁধেন অপবাদের সঙ্গে: যে মিথ্যা অভিযোগ তারা করত, তা নিয়ে তারা একে অন্যের বিরুদ্ধে সাক্ষ্য দেবে। বাগাভীও এটি আনেন, 'বলা হয়' কথাটি দিয়ে, আর এর সঙ্গে হাত ও পা-কেও জুড়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Each Person's Own Tongue",
          "bn": "নাকি যার জিহ্বা তারই বিরুদ্ধে"
        },
        "p": [
          {
            "en": "The other answer keeps each tongue with its owner. Al-Qurtubi records it after the first, with it is said: their tongues will testify against them that Day about what they spoke. The Muyassar explains the verse this way and mentions no other view: their tongues testify to what they uttered. This answer takes the words their tongues as they stand, and so it has to say where the seal of 36:65 fits.",
            "bn": "অন্য জবাবে যার জিহ্বা, তারই থাকে। প্রথম ব্যাখ্যার পরে কুরতুবী এটি আনেন 'বলা হয়' কথাটি দিয়ে: তাদের জিহ্বা সেদিন তাদের বিরুদ্ধে সাক্ষ্য দেবে, তারা যা বলেছিল তা নিয়ে। মুয়াসসার আয়াতটি এভাবেই বোঝায়, আর কোনো মতের কথা তোলে না: তাদের জিহ্বা সাক্ষ্য দেবে যা উচ্চারণ করেছিল তার। 'তাদের জিহ্বা' কথাটিকে এ জবাব যেমন আছে তেমনই নেয়। তাই ৩৬:৬৫ আয়াতের মোহর কোথায় বসবে, তা তাকে বলতে হয়।"
          },
          {
            "en": "Al-Baghawi settles it by time. The testimony of the tongues, he says, comes before their mouths are sealed; then, as it is narrated, the mouths are sealed and the hands and feet speak of what they did in the world. On this view the verse holds two moments in one sentence: first the tongue, while it can still move, and afterwards the limbs, when it no longer can.",
            "bn": "বাগাভী মেলান সময় দিয়ে। তাঁর কথায়, জিহ্বার সাক্ষ্য হবে মুখে মোহর পড়ার আগে। এরপর, যেমন বর্ণিত আছে, মুখে মোহর পড়বে, আর হাত-পা বলবে দুনিয়ায় তারা কী করেছিল। এভাবে দেখলে একটি বাক্যে দুটি মুহূর্ত ধরা আছে। আগে জিহ্বা, যখন সে নড়তে পারে। পরে হাত-পা, যখন সে আর পারে না।"
          },
          {
            "en": "Ma'arif al-Qur'an, explaining 24:24 and 24:25 together, says there is no contradiction between 24:24 and 36:65, and it offers two ways to see that. In the first, which the reflection on 36:65 already carries, they lose control of the tongue, so that it says only what is true, against their wish. In the second, mouths and tongues are sealed completely at a certain time, and the tongues are then commanded to speak the truth. It leaves the knowledge of the matter to Allah. So several answers are on record, and this page chooses none of them.",
            "bn": "মাআরিফুল কুরআন ২৪:২৪ ও ২৪:২৫ একসঙ্গে ব্যাখ্যা করে। সেখানে বলা হয়, ২৪:২৪ আর ৩৬:৬৫ আয়াতের মধ্যে কোনো বিরোধ নেই, আর তা বোঝার দুটি পথ দেখায়। প্রথমটি ৩৬:৬৫ আয়াতের আলোচনায় আগেই এসেছে: জিহ্বার উপর তাদের আর দখল থাকবে না, তাই ইচ্ছার বিরুদ্ধেও সে শুধু সত্যই বলবে। দ্বিতীয়টি হলো, কোনো এক সময়ে মুখ আর জিহ্বা পুরোপুরি মোহর করে দেওয়া হবে, তারপর জিহ্বাকে হুকুম করা হবে সত্য বলতে। আসল জ্ঞান সে ছেড়ে দেয় আল্লাহর কাছে। তাই জবাব আছে কয়েকটি, আর এ পাতা তার কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Limb Speaks for Another",
          "bn": "যে অঙ্গের কাজ, তারই কথা"
        },
        "p": [
          {
            "en": "Bima kanu ya'malun: about what they used to do. The Muyassar divides the testimony by the deed: the tongues testify to what they uttered, and the hands and feet speak of what they did. As-Sa'di puts it as a rule for the whole body: every limb testifies against them to what it did itself. On that account no witness here reports hearsay. The tongue answers for words, the hand for what the hand did, the foot for what the foot did.",
            "bn": "বিমা কানূ ইয়া'মালূন: তারা যা করত সে বিষয়ে। মুয়াসসার সাক্ষ্য ভাগ করে কাজ ধরে। জিহ্বা সাক্ষ্য দেবে যা উচ্চারণ করেছে তার, আর হাত-পা বলবে তারা যা করেছে তা। সা'দী একে পুরো শরীরের নিয়ম হিসেবে বলেন: প্রতিটি অঙ্গ তাদের বিরুদ্ধে সাক্ষ্য দেবে নিজে যা করেছে তার। এ হিসাবে এখানকার কোনো সাক্ষী শোনা কথা বলে না। জিহ্বা জবাব দেয় কথার, হাত জবাব দেয় হাতের কাজের, পা জবাব দেয় পায়ের কাজের।"
          },
          {
            "en": "As-Sa'di then says why this ends the argument. He who makes the limb speak is He who made everything speak, words that recall 41:21, and so it is not possible to deny. At-Tabari had set the scene exactly there, at the moment of denial. As for the recitation, al-Qurtubi records that most read tashhadu, with ta, while Hamza, al-Kisa'i and Khalaf read yashhadu, with ya. The difference lies in the form of the verb; the witnesses are the same three.",
            "bn": "এতে তর্ক কেন শেষ হয়ে যায়, সা'দী তা-ও বলেন। অঙ্গকে কথা বলাবেন তিনিই, যিনি সব কিছুকে কথা বলিয়েছেন। কথাটা ৪১:২১ আয়াতকে মনে করিয়ে দেয়। তাই অস্বীকার করার আর উপায় থাকে না। তাবারীও দৃশ্যটা রেখেছিলেন ঠিক সেখানে, অস্বীকারের মুহূর্তে। পাঠ নিয়ে কুরতুবী জানান, বেশির ভাগ কারি পড়েন তা দিয়ে, তাশহাদু। হামযা, কিসাঈ ও খালাফ পড়েন ইয়া দিয়ে, ইয়াশহাদু। তফাত শুধু ক্রিয়ার রূপে, সাক্ষী সেই তিনটিই।"
          }
        ]
      },
      {
        "h": {
          "en": "Fair Even in Its Witnesses",
          "bn": "সাক্ষী বাছাইয়েও ইনসাফ"
        },
        "p": [
          {
            "en": "As-Sa'di closes with a short remark on justice. Allah has been just with His servants, he says, in making their witnesses from their own selves. The remark is about fairness before it is about fear. The comparison that follows is ours. A person might complain of a stranger's testimony, that he stood too far off, or bore a grudge, or misunderstood what he saw. It is hard to say any of that about your own hand.",
            "bn": "সা'দী শেষ করেন ইনসাফ নিয়ে ছোট্ট একটি কথায়। তিনি বলেন, আল্লাহ বান্দাদের সঙ্গে ইনসাফ করেছেন, কারণ তাদের সাক্ষী বানিয়েছেন তাদের নিজেদের ভেতর থেকেই। এ কথায় ভয়ের আগে আসে ইনসাফ। এর পরের তুলনাটা আমাদের নিজেদের। বাইরের কারও সাক্ষ্য নিয়ে মানুষ আপত্তি তুলতে পারে: সে দূরে দাঁড়িয়ে ছিল, তার মনে রাগ ছিল, কিংবা যা দেখেছে তা ভুল বুঝেছে। নিজের হাত সম্পর্কে এর কোনোটাই বলা কঠিন।"
          },
          {
            "en": "Set beside the rest of the passage, the contrast is sharp, and it is our reading. The accusers spoke of what they had not seen: 24:13 asks why they did not bring four witnesses, and 24:15 says their mouths carried what they had no knowledge of. On the Day, the testimony about them comes from witnesses who were present each time. They are not judged the way they judged. No rumour is brought against them, only what their own hands and feet did and, on one reading, what their own tongues said.",
            "bn": "এ অংশের বাকি আয়াতের পাশে রাখলে বৈপরীত্যটা স্পষ্ট ধরা পড়ে। এ-ও আমাদের নিজেদের পড়া। অপবাদদাতারা বলেছিল না দেখা জিনিসের কথা। ২৪:১৩ আয়াত জিজ্ঞেস করে, তারা চারজন সাক্ষী আনল না কেন। ২৪:১৫ বলে, যে বিষয়ে তাদের জ্ঞান ছিল না তা-ই তাদের মুখে ঘুরছিল। আর সেদিন তাদের সম্পর্কে সাক্ষ্য আসবে এমন সাক্ষীর কাছ থেকে, যারা প্রতিবার হাজির ছিল। তারা যেভাবে বিচার করেছিল, তাদের বিচার সেভাবে হবে না। তাদের বিরুদ্ধে কোনো গুজব আনা হবে না, আনা হবে শুধু তাদের নিজেদের হাত-পায়ের কাজ, আর একটি ব্যাখ্যায় নিজেদের জিহ্বার কথাও।"
          },
          {
            "en": "Ibn Kathir brings here the hadith of the servant who accepts no witness against himself except one from himself, and whose limbs are then told to speak. It is in Sahih Muslim (2969), and its wording is given at 36:65. Qatada's advice about the witnesses in one's own body, which Ibn Kathir also quotes, is at 41:22. At-Tabari and Ibn Kathir relay one more report, raised to the Prophet ﷺ, on the questioning of one who denies; neither grades it, and it is only named here.",
            "bn": "ইবন কাসীর এখানে আনেন সেই বান্দার হাদীস, যে নিজের ভেতরের সাক্ষী ছাড়া নিজের বিরুদ্ধে আর কোনো সাক্ষী মানে না, আর তখন তার অঙ্গপ্রত্যঙ্গকেই কথা বলতে বলা হয়। এটি সহীহ মুসলিমে (২৯৬৯) আছে, আর এর ভাষ্য দেওয়া আছে ৩৬:৬৫ আয়াতের আলোচনায়। নিজের শরীরের সাক্ষীদের নিয়ে কাতাদার উপদেশও ইবন কাসীর এখানে আনেন, সেটি আছে ৪১:২২ আয়াতে। তাবারী ও ইবন কাসীর আরও একটি বর্ণনা আনেন নবী ﷺ-এর কথা হিসেবে, অস্বীকারকারীকে জিজ্ঞাসাবাদ নিয়ে। দুজনের কেউই এর মান বলেননি, তাই এখানে শুধু উল্লেখ করা হলো।"
          },
          {
            "en": "There is also the road of admitting. Ma'arif al-Qur'an, on this verse, sets the one who owns his sins, whom Allah pardons and covers from the crowd, against the one who denies and is answered by his own hands and feet. That covering is told in the hadith of the private conversation, Sahih al-Bukhari (2441), read at 2:284 and 69:19, where a believer admits his sins to his Lord and is forgiven. A tongue that is free today can say the truth before anything has to say it for us.",
            "bn": "স্বীকার করে নেওয়ার পথও খোলা আছে। এ আয়াতে মাআরিফুল কুরআন দুজনকে পাশাপাশি রাখে। একজন নিজের গুনাহ মেনে নেয়, আল্লাহ তাকে মাফ করেন আর ভিড়ের চোখ থেকে তা ঢেকে রাখেন। আরেকজন অস্বীকার করে, আর তার জবাব দেয় তার নিজের হাত-পা। সেই ঢেকে রাখার কথা আছে একান্ত আলাপের হাদীসে, সহীহ বুখারী (২৪৪১), যার আলোচনা ২:২৮৪ ও ৬৯:১৯ আয়াতে। সেখানে এক মু'মিন রবের কাছে নিজের গুনাহ স্বীকার করে, আর মাফ পায়। আজ যে জিহ্বা স্বাধীন, সে নিজেই সত্যটা বলতে পারে, অন্য কিছুকে তার হয়ে বলতে হওয়ার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "For Whoever Was Talked About",
          "bn": "যার নামে মিথ্যা রটেছে"
        },
        "p": [
          {
            "en": "The women of 24:23 are the wronged side from the first word to the last, and this verse asks nothing of them. They are not told to find a witness, or answer the talk, or prove what never happened. The testimony is drawn from those who spoke. For anyone who has been lied about, that is worth holding on to, and this is our reflection and not a commentator's: the truth about what was said is not lost, even if nobody here ever corrects it. Two verses later, 24:26 declares such people clear of what is said.",
            "bn": "২৪:২৩ আয়াতের নারীরা শুরু থেকে শেষ পর্যন্ত মজলুম, আর এ আয়াত তাঁদের কাছে কিছুই চায় না। সাক্ষী খুঁজে আনতে, কথার জবাব দিতে, যা কখনো ঘটেনি তা প্রমাণ করতে, কোনোটাই তাঁদের বলা হয়নি। সাক্ষ্য নেওয়া হবে যারা বলেছিল তাদের কাছ থেকেই। যার নামে মিথ্যা রটেছে, এ কথাটা তার আঁকড়ে ধরার মতো। এ আমাদের নিজেদের ভাবনা, কোনো তাফসীরকারের কথা নয়: যা বলা হয়েছিল তার সত্যটা হারায়নি, এখানে কেউ কোনোদিন তা না শোধরালেও। দুই আয়াত পরে ২৪:২৬ জানিয়ে দেয়, লোকে যা বলে এমন মানুষেরা তা থেকে মুক্ত।"
          },
          {
            "en": "The verse describes what it describes: a scene on the Day, for those who threw such a charge and, as at-Tabari reads 24:23, died without repenting. It licenses nothing against any living person or community. No reader may point at another and say, this is one of them, for nobody here knows how another person's life will end. Nor is it a verse for frightening someone who reports a harm done to them; its subject is a false charge against women who knew nothing of it.",
            "bn": "আয়াতটি একটি দৃশ্যেরই বর্ণনা, সেদিনের দৃশ্য। তা তাদের জন্য, যারা এমন অপবাদ ছুড়েছিল আর, ২৪:২৩ আয়াতে তাবারী যেমন বোঝেন, তওবা না করেই মারা গেছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। কারও দিকে আঙুল তুলে 'এ তাদের একজন' বলার অধিকার কোনো পাঠকের নেই, কারণ আরেকজনের জীবন কীভাবে শেষ হবে, এখানে কেউ তা জানে না। নিজের উপর হওয়া অন্যায়ের কথা যে জানায়, তাকে ভয় দেখানোর আয়াতও এটি নয়। এর বিষয় মিথ্যা অপবাদ, এমন নারীদের নামে, যারা তার কিছুই জানতেন না।"
          },
          {
            "en": "What is left for the reader is close at hand, since all three witnesses are with us as we read. A tongue about to pass on a story can stop. A hand about to forward it can be put down. Feet can walk away from a gathering where someone's name is being torn. And if the word has already gone out, the tongue that said it can still say that it was wrong, to Allah and to the people who heard it. What would mine say about today?",
            "bn": "পাঠকের জন্য যা থাকে, তা একেবারে হাতের কাছে। তিনটি সাক্ষীই তো পড়ার সময় আমাদের সঙ্গে আছে। যে জিহ্বা একটা গল্প আরেকজনকে বলতে যাচ্ছে, সে থেমে যেতে পারে। যে হাত তা পাঠাতে যাচ্ছে, তা নামিয়ে রাখা যায়। যে মজলিসে কারও সুনাম ছেঁড়া হচ্ছে, পা সেখান থেকে উঠে আসতে পারে। আর কথাটা যদি বেরিয়েই গিয়ে থাকে, তবে যে জিহ্বা তা বলেছিল, সে-ই এখনো আল্লাহর কাছে আর শ্রোতাদের কাছে বলতে পারে, কথাটা ভুল ছিল। আমার জিহ্বা আজকের দিনটা নিয়ে কী বলত?"
          }
        ]
      }
    ]
  },
  "24:26": {
    "sections": [
      {
        "h": {
          "en": "The Last Word on the Slander",
          "bn": "অপবাদ-পর্বের শেষ কথা"
        },
        "p": [
          {
            "en": "Al-khabithatu li-l-khabithina wa-l-khabithuna li-l-khabithat: the corrupt ones are for the corrupt, and the corrupt for the corrupt ones. The verse is built on four pairings, then a declaration, ula'ika mubarra'una mimma yaqulun, those are cleared of what they say, and a promise, lahum maghfiratun wa rizqun karim, for them is forgiveness and noble provision. The adjectives stand without a noun, and the whole dispute among the commentators turns on which noun to supply: words, or women and men.",
            "bn": "আল-খাবীসাতু লিল-খাবীসীনা ওয়াল-খাবীসূনা লিল-খাবীসাত: মন্দগুলো মন্দদের জন্য, আর মন্দরা মন্দগুলোর জন্য। আয়াতটি গাঁথা চারটি জোড়ায়। তারপর একটি ঘোষণা, উলাইকা মুবাররাউনা মিম্মা ইয়াকূলূন: লোকে যা বলে তা থেকে তারা মুক্ত। শেষে একটি প্রতিশ্রুতি, লাহুম মাগফিরাতুন ওয়া রিযকুন কারীম: তাদের জন্য আছে মাগফিরাত ও সম্মানজনক রিজিক। বিশেষণগুলোর সঙ্গে কোনো বিশেষ্য নেই। তাফসীরকারদের পুরো মতভেদ এ নিয়েই যে, সেখানে কোন শব্দটা বসবে: কথা, নাকি নারী ও পুরুষ।"
          },
          {
            "en": "It is the closing verse of the passage on the ifk, the slander against 'A'isha (RA), which opens at 24:11. The story itself is told in the articles on 24:12, 24:14 and 24:19 and is not retold here. Just before this verse, 24:23 curses those who accuse chaste, unaware believing women. Ibn Kathir relays from Ibn 'Abbas that this verse came down concerning 'A'isha and the people of the slander, and at-Tabari relays from Ibn Zayd that it came down about her when the hypocrite cast the lie at her.",
            "bn": "ইফক, অর্থাৎ আয়েশা (রাঃ)-এর বিরুদ্ধে রটানো অপবাদের যে আলোচনা ২৪:১১ আয়াতে শুরু, এটি তার শেষ আয়াত। ঘটনাটি বলা হয়েছে ২৪:১২, ২৪:১৪ ও ২৪:১৯ আয়াতের প্রবন্ধে, এখানে আর তার পুনরাবৃত্তি নেই। ঠিক আগে ২৪:২৩ আয়াত লানত করেছে তাদের, যারা সতী, সরলমনা মুমিন নারীদের উপর অপবাদ দেয়। ইবন কাসীর ইবন আব্বাস থেকে জানান, আয়াতটি নাযিল হয়েছে আয়েশা ও অপবাদ রটনাকারীদের প্রসঙ্গে। তাবারী ইবন যায়দ থেকে বর্ণনা করেন, মুনাফিক যখন তাঁর উপর মিথ্যা অপবাদ চাপাল, তখন তাঁকে নিয়েই এটি নাযিল হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Words That Go Home",
          "bn": "কথা ফেরে নিজের ঠিকানায়"
        },
        "p": [
          {
            "en": "The first and widest reading supplies words. At-Tabari opens by noting that the people of interpretation differed, then gives this view through chains to Ibn 'Abbas, Mujahid, Sa'id ibn Jubayr, ad-Dahhak and 'Ata': corrupt words are for corrupt men, and corrupt men for corrupt words; good words are for good people, and good people for good words. Ibn Kathir adds ash-Sha'bi, al-Hasan al-Basri and Habib ibn Abi Thabit to those it is narrated from. Qatadah, in at-Tabari, widens it a little: corrupt words and deeds are for corrupt people.",
            "bn": "প্রথম ও সবচেয়ে প্রচলিত ব্যাখ্যায় বিশেষ্যটা হলো কথা। তাবারী শুরুতেই বলেন, ব্যাখ্যাকারীরা এখানে ভিন্নমত পোষণ করেছেন। তারপর সনদসহ এই মতটি আনেন ইবন আব্বাস, মুজাহিদ, সাঈদ ইবন জুবাইর, দাহহাক ও আতা থেকে: মন্দ কথা মন্দ পুরুষদের জন্য, মন্দ পুরুষেরা মন্দ কথার জন্য। ভালো কথা ভালো মানুষের জন্য, ভালো মানুষ ভালো কথার জন্য। ইবন কাসীর এ মতের বর্ণনাকারীদের তালিকায় যোগ করেন শা'বী, হাসান বসরী ও হাবীব ইবন আবী সাবিতকে। তাবারীর বর্ণনায় কাতাদা পরিধিটা একটু বাড়ান: মন্দ কথা ও মন্দ কাজ মন্দ লোকের জন্য।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both call this the view of most of the commentators, and al-Qurtubi quotes an-Nahhas, in his book on the meanings of the Qur'an, calling it the best that has been said on the verse. Al-Baghawi draws out what it means for 'A'isha (RA). Corrupt speech befits only corrupt people, and good speech only good people. So corrupt words do not befit her, because she is good, and what is fitting to attach to her name is good speech: fine praise.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই একে বলেন অধিকাংশ তাফসীরকারের মত। কুরতুবী আরও উদ্ধৃত করেন নাহহাসকে, যিনি কুরআনের অর্থবিষয়ক তাঁর গ্রন্থে বলেছেন, এ আয়াত নিয়ে যত কথা বলা হয়েছে, এটিই তার মধ্যে সবচেয়ে উত্তম। আয়েশা (রাঃ)-এর বেলায় এর অর্থ কী দাঁড়ায়, বাগাভী তা খুলে বলেন। মন্দ কথা মানায় কেবল মন্দ লোককে, ভালো কথা কেবল ভালো লোককে। তিনি ভালো, তাই মন্দ কথা তাঁর সঙ্গে মানায় না। তাঁর নামের সঙ্গে জোড়া যায় কেবল ভালো কথা, সুন্দর প্রশংসা।"
          },
          {
            "en": "Ad-Dahhak, in at-Tabari, names the parties outright. This is about speech, he says: those who said of 'A'isha what they said are the corrupt, and the good are those cleared of what the corrupt said. On this reading the verse does not first rank people and then hand them words. It traces a word back to its own kind, so a lie about the pure settles on whoever told it.",
            "bn": "তাবারীর বর্ণনায় দাহহাক পক্ষগুলোর নাম সরাসরি বলে দেন। তাঁর কথা, এখানে আলোচনা কথা নিয়ে। যারা আয়েশা সম্পর্কে যা বলার বলেছে, তারাই মন্দ। আর ভালো তারা, মন্দরা যা বলেছে তা থেকে যাদের মুক্ত ঘোষণা করা হয়েছে। এ পাঠে আয়াতটি আগে মানুষকে শ্রেণিতে ভাগ করে তারপর কথা বণ্টন করে না। কথাকে সে ফিরিয়ে দেয় তার নিজের জাতের কাছে। ফলে পবিত্র মানুষকে নিয়ে বলা মিথ্যা গিয়ে বসে বক্তার ঘাড়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Weighs the Context",
          "bn": "প্রসঙ্গ দেখে তাবারীর রায়"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the readings side by side. He judges the reading of words the more fitting one: corrupt words, the ugly and the bad of speech, belong to corrupt men and women, who have the better claim to them because they are their people; good words, the fine and the beautiful of speech, belong to good people for the same reason. His argument is from context. The verses before this one came as Allah's rebuke of those who spoke the lie about 'A'isha and of those who accuse chaste, unaware believing women.",
            "bn": "তাবারী দুই মতকে পাশাপাশি রেখে চলে যান না। তাঁর বিচারে কথার ব্যাখ্যাটিই বেশি যথাযথ। মন্দ কথা, অর্থাৎ কথার কুৎসিত ও খারাপ দিক, মন্দ নারী-পুরুষেরই প্রাপ্য, কারণ তারাই এর উপযুক্ত লোক। ভালো কথা, অর্থাৎ কথার সুন্দর ও উত্তম দিক, একই কারণে ভালো মানুষের প্রাপ্য। তাঁর যুক্তি আসে প্রসঙ্গ থেকে। এর আগের আয়াতগুলো এসেছে আল্লাহর তিরস্কার হয়ে, তাদের প্রতি যারা আয়েশা সম্পর্কে মিথ্যা রটিয়েছিল, আর যারা সতী, সরলমনা মুমিন নারীদের উপর অপবাদ দেয়।"
          },
          {
            "en": "So, he reasons, to close that account by saying which of the two parties is more fitting for the lie, the thrower or the target, suits the passage better than a statement about anyone else. Ibn Kathir records that at-Tabari chose this reading and gives his reasoning: ugly speech is more fitting for the ugly among people, so what the hypocrites attributed to 'A'isha (RA) is more fitting to them, and she is more fitting for innocence and purity than they are.",
            "bn": "তাই তাঁর যুক্তি হলো, আলোচনাটা শেষ করা দরকার এই খবর দিয়ে যে, দুই পক্ষের কোনটি মিথ্যার বেশি উপযুক্ত: যে ছুড়েছে, নাকি যার দিকে ছোড়া হয়েছে। অন্য কারও সম্পর্কে খবর দেওয়ার চেয়ে এটাই প্রসঙ্গের সঙ্গে বেশি মেলে। ইবন কাসীর লেখেন, ইবন জারীর তাবারী এ মতটিই বেছে নিয়েছেন, আর তাঁর যুক্তিও তুলে ধরেন। কুৎসিত কথা কুৎসিত লোকেরই বেশি উপযুক্ত। কাজেই মুনাফিকরা আয়েশা (রাঃ)-এর দিকে যা আরোপ করেছিল, তার উপযুক্ত তারা নিজেরাই। আর নির্দোষিতা ও পবিত্রতার উপযুক্ত তিনি, তাদের চেয়ে অনেক বেশি।"
          },
          {
            "en": "Al-Baghawi adds az-Zajjaj, who reads the pairing from the side of the speaker: none speaks corrupt words but the corrupt among men and women, and none speaks good words but the good among them. On this account the verse is blame for those who accused 'A'isha and praise for those who declared her pure. Either way, the pairing describes the speaker before the person spoken of.",
            "bn": "বাগাভী যোগ করেন যাজ্জাজের মত, যিনি জোড়াটিকে পড়েন বক্তার দিক থেকে। নারী-পুরুষের মধ্যে মন্দ লোক ছাড়া কেউ মন্দ কথা বলে না, আর ভালো লোক ছাড়া কেউ ভালো কথা বলে না। এ হিসাবে আয়াতটি নিন্দা তাদের, যারা আয়েশার উপর অপবাদ দিয়েছিল, আর প্রশংসা তাদের, যারা তাঁকে পবিত্র বলে ঘোষণা করেছিল। যেভাবেই দেখা হোক, জোড়াটি যাকে নিয়ে কথা হচ্ছে তার আগে পরিচয় দেয় বক্তার।"
          }
        ]
      },
      {
        "h": {
          "en": "Wives Fitted to Husbands",
          "bn": "স্বামীর উপযুক্ত স্ত্রী"
        },
        "p": [
          {
            "en": "The second reading supplies women and men. At-Tabari gives it from Ibn Zayd, 'Abd ar-Rahman ibn Zayd ibn Aslam: corrupt women are for corrupt men, and corrupt men for corrupt women; good women are for good men, and good men for good women. Ibn Zayd applies it directly. 'Abd Allah ibn Ubayy was corrupt, and the more fitting to have a corrupt woman and be hers; the Messenger of Allah ﷺ was good, and the more fitting to have a good woman; and 'A'isha was the good woman, the more fitting to have a good man.",
            "bn": "দ্বিতীয় ব্যাখ্যায় বিশেষ্যটা নারী ও পুরুষ। তাবারী এটি আনেন ইবন যায়দ, অর্থাৎ আবদুর রহমান ইবন যায়দ ইবন আসলাম থেকে। মন্দ নারী মন্দ পুরুষের জন্য, মন্দ পুরুষ মন্দ নারীর জন্য। ভালো নারী ভালো পুরুষের জন্য, ভালো পুরুষ ভালো নারীর জন্য। ইবন যায়দ কথাটা সরাসরি ঘটনার উপর বসিয়ে দেন। আবদুল্লাহ ইবন উবাই ছিল মন্দ, মন্দ নারী তারই বেশি উপযুক্ত, সে-ও তারই। রাসূলুল্লাহ ﷺ ছিলেন ভালো, ভালো নারীই তাঁর উপযুক্ত। আর আয়েশা ছিলেন সেই ভালো নারী, ভালো পুরুষই তাঁর উপযুক্ত।"
          },
          {
            "en": "Al-Baghawi gives Ibn Zayd's reading with an addition, likening the corrupt to 'Abd Allah ibn Ubayy and those who doubted in the religion, and explains the good woman as 'A'isha, whom Allah made good for His good Messenger ﷺ. Al-Qurtubi reports a related view: that the verse is built on 24:3, on the fornicator who marries only a fornicatress or an idolatress, so the corrupt women are the unchaste and the good women the chaste. He says this is the meaning of Ibn Zayd's view, and that an-Nahhas chose it as well.",
            "bn": "বাগাভী ইবন যায়দের মতটি আনেন একটু সংযোজনসহ। মন্দদের উদাহরণে তিনি বলেন আবদুল্লাহ ইবন উবাই ও দ্বীনের ব্যাপারে সন্দেহপোষণকারীদের কথা। আর ভালো নারী বলতে বোঝান আয়েশাকে, যাঁকে আল্লাহ তাঁর পবিত্র রাসূল ﷺ-এর জন্য পবিত্র করে গড়েছেন। কুরতুবী এর কাছাকাছি আরেকটি মত জানান: আয়াতটি দাঁড়িয়ে আছে ২৪:৩ আয়াতের উপর, যেখানে বলা হয়েছে ব্যভিচারী বিয়ে করে কেবল ব্যভিচারিণী বা মুশরিক নারীকে। সে হিসাবে মন্দ নারী মানে অসতী, ভালো নারী মানে সতী। কুরতুবী বলেন, ইবন যায়দের মতের অর্থও এটাই, আর নাহহাসও এ মত গ্রহণ করেছেন।"
          },
          {
            "en": "So al-Qurtubi places an-Nahhas on both sides, and the point is left as he gives it. Ibn Kathir says the reading of women also leads back, by implication, to the reading of words: Allah would not have made 'A'isha the wife of His Messenger ﷺ unless she were good, because he is better than every good human being, and had she been corrupt she would not have been fit for him, neither by His law nor by His decree.",
            "bn": "অর্থাৎ কুরতুবী নাহহাসকে দুই মতের পক্ষেই উল্লেখ করেছেন। আমরা বিষয়টি তাঁর দেওয়া রূপেই রেখে দিচ্ছি। ইবন কাসীরের মতে নারী-পুরুষের ব্যাখ্যাও অনিবার্য ফল হিসেবে শেষ পর্যন্ত কথার ব্যাখ্যাতেই ফিরে আসে। আয়েশা ভালো না হলে আল্লাহ তাঁকে নিজ রাসূল ﷺ-এর স্ত্রী বানাতেন না। কারণ মানুষের মধ্যে যত ভালো আছে, তিনি সবার চেয়ে ভালো। আয়েশা মন্দ হলে তাঁর উপযুক্ত হতেন না, আল্লাহর বিধানেও নয়, তাকদীরেও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rule Wider Than One Case",
          "bn": "এক ঘটনার চেয়ে বড় নিয়ম"
        },
        "p": [
          {
            "en": "As-Sa'di and al-Muyassar read the verse as general, holding both readings at once: every corrupt thing among men and women, words and deeds, suits the corrupt and goes with it, and every good thing suits the good. As-Sa'di calls it a general statement from which nothing is left out, and names its greatest instance: the prophets, and above all Muhammad ﷺ, are suited only by good women. So, he says, an attack on 'A'isha (RA) in this matter is an attack on the Prophet ﷺ himself, and that was what the hypocrites intended by the slander.",
            "bn": "সা'দী ও মুয়াসসার আয়াতটিকে পড়েন সাধারণ অর্থে, যাতে দুটি ব্যাখ্যাই একসঙ্গে ধরা পড়ে। নারী-পুরুষ, কথা ও কাজ, যা কিছু মন্দ, তা মন্দেরই উপযোগী, তারই সঙ্গী। যা কিছু ভালো, তা ভালোর উপযোগী। সা'দী বলেন, এটি এমন এক ব্যাপক কথা, যার বাইরে কিছুই পড়ে না। এর সবচেয়ে বড় দৃষ্টান্তও তিনি দেখান: নবীদের, বিশেষ করে মুহাম্মাদ ﷺ-এর উপযুক্ত কেবল ভালো নারী। তাই তাঁর কথা, এ ব্যাপারে আয়েশা (রাঃ)-এর উপর আঘাত আসলে নবী ﷺ-এর উপরই আঘাত। মুনাফিকরা অপবাদ দিয়ে সেটাই চেয়েছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an, quoting Bayan al-Qur'an, frames the verse as a norm of inclination: people of a like nature are drawn to one another, and each seeks a spouse to suit. It then qualifies the norm itself. By the Qur'an's account, it notes, the wives of Nuh and Lut (AS) were disbelievers (see 66:10), yet they were never unchaste, and it cites Ibn 'Abbas, from ad-Durr al-Manthur, that no prophet's wife ever committed adultery. Its reason: a prophet's wife could be a disbeliever, but not unchaste, since people by nature find adultery repugnant in a way they do not find disbelief.",
            "bn": "মাআরিফুল কুরআন বয়ানুল কুরআন থেকে উদ্ধৃত করে আয়াতটিকে দেখায় স্বভাবের টানের নিয়ম হিসেবে। একই স্বভাবের মানুষ একে অন্যের দিকে ঝোঁকে, প্রত্যেকে নিজের মনের মতো জীবনসঙ্গী খোঁজে। তারপর সে নিজেই নিয়মটির সীমা টেনে দেয়। কুরআনের বর্ণনায় নূহ (আঃ) ও লূত (আঃ)-এর স্ত্রী ছিল কাফির (দেখুন ৬৬:১০), কিন্তু অশ্লীলতায় তারা কখনো জড়ায়নি। এখানে মাআরিফ আদ-দুররুল মানসূর থেকে ইবন আব্বাসের উক্তি আনে: কোনো নবীর স্ত্রী কখনো ব্যভিচার করেনি। কারণ হিসেবে বলে, নবীর স্ত্রী কাফির হতে পারে, অসতী নয়। মানুষ স্বভাবতই ব্যভিচারকে যতটা ঘৃণা করে, কুফরকে ততটা করে না।"
          },
          {
            "en": "That qualification matters. Neither reading, as these commentators give it, makes every marriage a verdict on both partners. Ibn Kathir's reasoning concerns what Allah chose for His Messenger ﷺ, and Ma'arif's norm is a tendency that its own examples show is not a guarantee. Whoever measures someone's chastity by a spouse, or a spouse by a rumour, has made the verse say what none of them said.",
            "bn": "সীমাটা গুরুত্বপূর্ণ। এই তাফসীরকারদের কারও ব্যাখ্যাতেই প্রতিটি বিয়ে স্বামী-স্ত্রী দুজনের চরিত্রের রায় হয়ে যায় না। ইবন কাসীরের যুক্তি আল্লাহ নিজ রাসূল ﷺ-এর জন্য কী বেছে নিয়েছেন তা নিয়ে। মাআরিফের নিয়মটি একটা প্রবণতা মাত্র, আর তার নিজের দেওয়া উদাহরণই দেখায় যে তা নিশ্চয়তা নয়। কেউ যদি জীবনসঙ্গী দেখে কারও সতীত্ব মাপে, কিংবা গুজব শুনে জীবনসঙ্গীকে, তবে আয়াতের মুখে সে এমন কথা বসাল, যা এঁদের কেউই বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Stands Cleared",
          "bn": "কারা নির্দোষ ঘোষিত"
        },
        "p": [
          {
            "en": "Ula'ika mubarra'una mimma yaqulun: those are cleared of what they say. Al-Qurtubi and al-Baghawi report that those means 'A'isha and Safwan, a plural used for two, as in 4:11, where brothers covers two brothers; al-Qurtubi credits this to al-Farra', and at-Tabari records it with it has been said. As-Sa'di points the word at 'A'isha first, and at the chaste, unaware believing women by extension.",
            "bn": "উলাইকা মুবাররাউনা মিম্মা ইয়াকূলূন: লোকে যা বলে তা থেকে তারা মুক্ত। কুরতুবী ও বাগাভী জানান, তারা বলতে বোঝানো হয়েছে আয়েশা ও সাফওয়ানকে। দুজনের জন্য বহুবচন এসেছে, যেমন ৪:১১ আয়াতে ভাইয়েরা শব্দটি দুই ভাইকেও বোঝায়। কুরতুবী মতটি ফাররার বলে উল্লেখ করেন, আর তাবারী আনেন 'বলা হয়েছে' দিয়ে। সা'দী শব্দটির লক্ষ্য দেখেন মূলত আয়েশাকে, আর তাঁর সূত্র ধরে সতী, সরলমনা মুমিন নারীদের।"
          },
          {
            "en": "The other view takes those as good people as a class; al-Qurtubi says it refers to the kind, and at-Tabari makes it his reading. The good are cleared of corrupt words: if they say such a word, Allah pardons it and forgives them, and if such a word is said about them, it harms whoever says it and leaves them unharmed. A corrupt person, he adds, gains nothing from a good word he speaks, because Allah does not accept it from him.",
            "bn": "অন্য মতে তারা বলতে ভালো মানুষের গোটা শ্রেণি। কুরতুবী বলেন, এখানে জাতি বোঝানো হয়েছে, আর তাবারী এ ব্যাখ্যাই গ্রহণ করেন। ভালো মানুষ মন্দ কথা থেকে মুক্ত। তারা নিজেরা এমন কথা বলে ফেললে আল্লাহ তা মাফ করে দেন। আর তাদের নিয়ে বলা হলে ক্ষতি হয় বক্তার, তাদের কিছু হয় না। তাবারী যোগ করেন, মন্দ লোক ভালো কথা বললেও তাতে তার লাভ হয় না, কারণ আল্লাহ তার কাছ থেকে তা কবুল করেন না।"
          },
          {
            "en": "Mujahid, in at-Tabari, gives the verse an unexpected turn: a good word spoken by a disbeliever belongs to the believer, and a corrupt word spoken by a believer belongs to the disbeliever, each being cleared of what is not true speech. Words, on this view, do not stay with whoever happens to utter them. They travel to the people they truly fit.",
            "bn": "তাবারীর বর্ণনায় মুজাহিদ আয়াতটিকে এক অপ্রত্যাশিত দিকে ঘুরিয়ে দেন। কাফিরের মুখ থেকে বের হওয়া ভালো কথা মুমিনের প্রাপ্য, আর মুমিনের মুখ থেকে বের হওয়া মন্দ কথা কাফিরের প্রাপ্য। যে কথা সত্য নয়, তা থেকে প্রত্যেকেই মুক্ত। এ মতে কথা তার উচ্চারণকারীর কাছে আটকে থাকে না। সে চলে যায় সেই মানুষের কাছে, যাকে সে সত্যিই মানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Cleared by His Own Speech",
          "bn": "তাঁর নিজের বাণীতে নির্দোষ"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays a remark from some of the people of careful verification. When Yusuf (AS) was accused of indecency, Allah cleared him on the tongue of an infant in the cradle; when Maryam (AS) was accused, He cleared her on the tongue of her son 'Isa (AS); and when 'A'isha (RA) was accused, He cleared her with the Qur'an. He was not content for her with the clearing of an infant or a prophet, until He cleared her with His own speech.",
            "bn": "কুরতুবী কয়েকজন গবেষক আলিমের একটি মন্তব্য উদ্ধৃত করেন। ইউসুফ (আঃ)-এর বিরুদ্ধে অশ্লীলতার অভিযোগ উঠলে আল্লাহ তাঁকে নির্দোষ প্রমাণ করেন দোলনার এক শিশুর মুখে। মারইয়াম (আঃ)-এর বিরুদ্ধে অভিযোগ উঠলে তাঁকে নির্দোষ প্রমাণ করেন তাঁর পুত্র ঈসা (আঃ)-এর মুখে। আর আয়েশা (রাঃ)-এর বিরুদ্ধে অভিযোগ উঠলে তাঁকে নির্দোষ ঘোষণা করেন কুরআন দিয়ে। তাঁর জন্য আল্লাহ শিশুর সাক্ষ্যে সন্তুষ্ট হননি, নবীর সাক্ষ্যেও না। নিজের বাণী দিয়েই তাঁকে নির্দোষ ঘোষণা করেছেন।"
          },
          {
            "en": "Al-Baghawi records that Masruq, whenever he narrated from her, would say: I was told by the truthful woman, daughter of the truthful man, beloved of the Messenger of Allah ﷺ, she who was cleared from heaven. Al-Qurtubi and al-Baghawi also relay a report in which she lists honours given to her alone. Al-Qurtubi's chain runs through 'Ali ibn Zayd ibn Jud'an from his grandmother, al-Baghawi gives it as it is narrated, and neither grades it, so nothing here rests on it.",
            "bn": "বাগাভী লেখেন, মাসরূক যখনই আয়েশা থেকে কিছু বর্ণনা করতেন, বলতেন: আমাকে বলেছেন সত্যবাদিনী, সত্যবাদীর কন্যা, রাসূলুল্লাহ ﷺ-এর প্রিয়তমা, আসমান থেকে যাঁর নির্দোষিতা ঘোষিত। কুরতুবী ও বাগাভী আরেকটি বর্ণনাও আনেন, যেখানে আয়েশা কেবল তাঁকেই দেওয়া কিছু সম্মানের তালিকা দেন। কুরতুবীর সনদ আলী ইবন যায়দ ইবন জুদআন হয়ে তাঁর দাদির মাধ্যমে, আর বাগাভী আনেন 'বর্ণিত আছে' বলে। কেউই এর মান নির্ণয় করেননি, তাই এখানে এর উপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise, Never a Label",
          "bn": "প্রতিশ্রুতি, তকমা নয়"
        },
        "p": [
          {
            "en": "Lahum maghfiratun wa rizqun karim. Qatadah, in at-Tabari, explains it as forgiveness for their sins and noble provision in Paradise; al-Baghawi and as-Sa'di say the same. Ibn Kathir reads the forgiveness as coming because of the lies told about them, and sees in the provision a promise that she will be the wife of the Prophet ﷺ in Paradise.",
            "bn": "লাহুম মাগফিরাতুন ওয়া রিযকুন কারীম। তাবারীর বর্ণনায় কাতাদা এর ব্যাখ্যা দেন: তাদের গুনাহের মাগফিরাত, আর জান্নাতে সম্মানজনক রিজিক। বাগাভী ও সা'দীও একই কথা বলেন। ইবন কাসীরের মতে মাগফিরাত আসে তাদের নিয়ে রটানো মিথ্যার কারণে। আর রিজিকের মধ্যে তিনি দেখেন এক প্রতিশ্রুতি: জান্নাতেও আয়েশা হবেন নবী ﷺ-এর স্ত্রী।"
          },
          {
            "en": "None of the tafsirs read here attaches a sound hadith to this verse. Ibn Kathir relays, through Ibn Abi Hatim, a saying of Ibn Mas'ud on words and the listeners they settle with, his own words and ungraded there, and, on wisdom, a narration from Ahmad's Musnad and a second report, both without grading. None of these is quoted or built on here.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন মাসউদের একটি উক্তি আনেন, কথা কোন শ্রোতার কাছে গিয়ে থিতু হয় সে বিষয়ে। সেটি তাঁর নিজের কথা, সেখানে মান নির্ণয় নেই। প্রজ্ঞা প্রসঙ্গে আহমাদের মুসনাদ থেকে একটি বর্ণনা আর আরেকটি বর্ণনাও আনেন, দুটিই মান উল্লেখ ছাড়া। এখানে এগুলোর কোনোটি উদ্ধৃত করা হয়নি, এর উপর কিছু দাঁড় করানোও হয়নি।"
          },
          {
            "en": "Last, what the verse does not license. It speaks of one slander and the people the text itself describes, and it ends by clearing. It gives no one leave to call any living woman or man corrupt, or to brand any community as the slanderers of that day. Its own pairing turns the question back on the speaker: what do my words say about me?",
            "bn": "শেষে বলা দরকার, এ আয়াত কিসের অনুমতি দেয় না। আয়াতটি কথা বলে একটি অপবাদ নিয়ে, আর সেই মানুষদের নিয়ে, যাদের কথা পাঠে নিজেই আছে। শেষ হয় নির্দোষ ঘোষণা দিয়ে। আজ বেঁচে থাকা কোনো নারী বা পুরুষকে মন্দ বলার অধিকার এটি কাউকে দেয় না। কোনো সম্প্রদায়কে সেদিনের অপবাদকারী বলে দাগানোরও না। এর নিজের জোড়াগুলোই প্রশ্নটা ফিরিয়ে দেয় বক্তার দিকে: আমার কথা আমার সম্পর্কে কী বলে?"
          }
        ]
      }
    ]
  },
  "24:27": {
    "sections": [
      {
        "h": {
          "en": "Where the Surah Turns Inward",
          "bn": "সূরা যেখানে ঘরের দিকে ফেরে"
        },
        "p": [
          {
            "en": "Surah an-Nur opens by curbing what corrupts a society, fixing punishments for indecency and cursing those who fling a false charge at a chaste woman. Ma'arif al-Qur'an reads the command to seek leave before entering a home, isti'dhan, as one of the quieter rules that follow, placed deliberately beside the penalties for adultery and slander, because a household walked into unannounced is exactly where a stray glance and a ruined name begin.",
            "bn": "সূরা আন-নূর শুরু হয় সমাজকে যা নষ্ট করে তা ঠেকানো দিয়ে: অশ্লীলতার শাস্তি ঠিক করে দেয়, আর সতী নারীর উপর যারা মিথ্যা অপবাদ ছোড়ে তাদের অভিশাপ দেয়। মাআরিফুল কুরআন ঘরে ঢোকার আগে অনুমতি চাওয়ার হুকুম, অর্থাৎ ইস্তিআযানকে, এর পরে আসা অপেক্ষাকৃত নীরব নিয়মগুলোর একটি হিসেবে পড়ে। ইচ্ছা করেই একে ব্যভিচার আর অপবাদের শাস্তির পাশে রাখা হয়েছে। কারণ না জানিয়ে ঢুকে পড়া ঘরেই শুরু হয় বেখেয়ালি দৃষ্টি আর নষ্ট সুনামের গল্প।"
          },
          {
            "en": "The verse is eighteen words, opening with 'O you who believe.' Ibn Kathir calls it simply the Islamic etiquette: do not enter houses other than your own until you seek leave and greet the people inside. Muqatil bin Hayyan, whom Ibn Kathir quotes, describes what it replaced. In the days of ignorance a man would walk straight into another's house saying only that he had come in, hard on a host who might be sitting with his wife. The command shut that door and made entry a thing asked for.",
            "bn": "আয়াতটি আঠারো শব্দের, শুরু হয়েছে 'হে ঈমানদারগণ' দিয়ে। ইবন কাসীর একে সোজা কথায় বলেন ইসলামী আদব: নিজের ঘর ছাড়া অন্যের ঘরে ঢুকবে না, যতক্ষণ না অনুমতি চাইবে আর ভেতরের লোকদের সালাম দেবে। ইবন কাসীর মুকাতিল বিন হাইয়ানের কথা উদ্ধৃত করেন, এ আদেশ কোন রীতির জায়গা নিল তা বোঝাতে। জাহিলিয়াতের যুগে লোকে অন্যের ঘরে সোজা ঢুকে পড়ত, শুধু জানিয়ে দিত যে সে ঢুকেছে। গৃহকর্তা হয়তো তখন স্ত্রীর সঙ্গে বসে আছেন; তাঁর জন্য এটা ছিল বড় কষ্টের। আদেশটি সেই দরজা বন্ধ করে দিল: ঘরে ঢোকা হয়ে গেল চেয়ে নেওয়ার জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "The Home as a Covering",
          "bn": "ঘর যেন এক আবরণ"
        },
        "p": [
          {
            "en": "As-Sa'di gives the reason in an image. A house, he says, shields what lies behind its walls as a garment shields the body's nakedness. Enter without leave and the eye falls on things inside that were never meant for it. He names a second harm: someone who slips in unseen invites suspicion, thought capable of theft or worse, since entering by stealth is itself the mark of an evil intent. Seeking leave removes both at once.",
            "bn": "সা'দী কারণটা বোঝান একটি উপমা দিয়ে। তিনি বলেন, কাপড় যেমন শরীরের লজ্জাস্থান ঢেকে রাখে, ঘরও তেমনি দেয়ালের ভেতরের সবকিছু আড়াল করে রাখে। অনুমতি ছাড়া ঢুকলে চোখ পড়ে যায় ভেতরের এমন জিনিসে, যা কখনো তার দেখার জন্য ছিল না। তিনি আরেকটা ক্ষতির কথাও বলেন। কেউ চুপিসারে ঢুকে পড়লে লোকে তাকে সন্দেহ করে, ভাবে সে চুরি বা তার চেয়েও খারাপ কিছু করতে পারে। কারণ লুকিয়ে ঢোকাটাই খারাপ নিয়তের আলামত। অনুমতি চাইলে দুটো ক্ষতিই একসঙ্গে দূর হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an builds on the Qur'an's own naming of the home as a blessing, sakan, a place of rest (16:80). A home does its work only when a person can be there without another's intrusion. From this it draws four benefits: it spares people the harm of being intruded upon; it earns the visitor a proper welcome rather than a host wishing him gone; it guards against a glance falling on the women of the house; and it protects whatever a person does in private and would not want known.",
            "bn": "মাআরিফুল কুরআন শুরু করে কুরআনের নিজের কথা দিয়ে: কুরআন ঘরকে নিয়ামত বলেছে, বলেছে সাকান, বিশ্রামের জায়গা (১৬:৮০)। ঘর তার কাজ করতে পারে তখনই, যখন মানুষ সেখানে অন্যের অনধিকার উপস্থিতি ছাড়া থাকতে পারে। এখান থেকে মাআরিফ এ বিধানের চারটি উপকার বের করে। এক, হুট করে কেউ ঢুকে পড়ার কষ্ট থেকে মানুষ বাঁচে। দুই, আগন্তুক পায় সমাদর; গৃহকর্তা মনে মনে তার বিদায় কামনা করেন না। তিন, ঘরের নারীদের উপর চোখ পড়া থেকে রক্ষা হয়। চার, মানুষ একান্তে যা করে আর অন্যকে জানাতে চায় না, তা আড়ালে থাকে।"
          },
          {
            "en": "At-Tabari and al-Qurtubi report a cause of revelation from 'Adi bin Thabit: a woman of the Ansar said she was sometimes at home in a state she would not want father or son to see, yet a man of her household kept coming in on her, and the verse came down. Read this way, the rule walls off every home alike. Ma'arif holds it binding on all, a son even upon his own mother. It casts no suspicion on women as a class and licenses nothing against any person or community; it is a courtesy every believer both owes and is owed.",
            "bn": "তাবারী ও কুরতুবী আদী বিন সাবিতের সূত্রে আয়াতটি নাজিলের একটি প্রেক্ষাপট বর্ণনা করেন। আনসারদের এক নারী বলেছিলেন, ঘরে তিনি কখনো কখনো এমন অবস্থায় থাকেন, যে অবস্থায় বাবা বা ছেলেকেও দেখাতে চান না। অথচ পরিবারের এক পুরুষ বারবার তাঁর কাছে ঢুকে পড়ে। তখন এ আয়াত নাজিল হয়। এ দিক থেকে দেখলে বিধানটি প্রতিটি ঘরকে সমানভাবে দেয়াল দিয়ে ঘিরে দেয়। মাআরিফ বলে, এ বিধান সবার উপর ওয়াজিব, এমনকি নিজের মায়ের কাছে যেতেও ছেলেকে অনুমতি নিতে হবে। এতে নারীদের ঢালাওভাবে সন্দেহ করা হয়নি, কোনো ব্যক্তি বা গোষ্ঠীর বিরুদ্ধে কোনো কিছুর ছাড়পত্রও এতে নেই। এ এমন এক আদব, যা প্রত্যেক ঈমানদার অন্যকে দেয়, আবার নিজেও পাওয়ার হকদার।"
          }
        ]
      },
      {
        "h": {
          "en": "Familiarity or Leave to Enter",
          "bn": "চেনা-জানা, নাকি অনুমতি"
        },
        "p": [
          {
            "en": "The verb the verse chooses is tastanisu, and the commentators divide over what it asks. The majority read it as isti'dhan, plainly to seek permission. Malik, quoted by al-Qurtubi, says isti'nas is isti'dhan, and at-Tabari records the same gloss from Ibn 'Abbas. As-Sa'di explains the word: permission is called isti'nas because through it uns, a settled ease, is reached between the two, whereas its absence leaves only wahsha, a cold unease.",
            "bn": "আয়াতে ক্রিয়াটি হলো তাসতা'নিসূ। এটি ঠিক কী দাবি করে, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। অধিকাংশের মতে এর অর্থ ইস্তিআযান, সোজা কথায় অনুমতি চাওয়া। কুরতুবী মালিকের কথা উদ্ধৃত করেন: ইসতি'নাস মানেই ইস্তিআযান। তাবারীও ইবন আব্বাস থেকে একই ব্যাখ্যা বর্ণনা করেন। সা'দী শব্দটির ব্যাখ্যা দেন এভাবে: অনুমতি চাওয়াকে ইসতি'নাস বলা হয়, কারণ এর মাধ্যমে দুই পক্ষের মধ্যে উনস, অর্থাৎ মনের থিতু স্বস্তি তৈরি হয়। অনুমতি না চাইলে থাকে কেবল ওয়াহশা, এক শীতল অস্বস্তি।"
          },
          {
            "en": "Others hear a different demand in the word. Mujahid glosses isti'nas as making yourself known, by clearing the throat or a like sound, and entering only once you sense you have been noticed. Al-Khalil, cited by al-Baghawi, ties it to perception, from anastu, I perceived, as in 'if you perceive in them sound judgement' (4:6). Al-Qurtubi also brings a report from Abu Ayyub al-Ansari (RA) on how isti'nas is done, which Ibn Majah records (3707). Ibn Majah gives it no grading, so it is only mentioned here. Al-Qurtubi takes it as evidence that isti'nas is something other than isti'dhan.",
            "bn": "কেউ কেউ শব্দটিতে আরেকটি দাবি দেখেন। মুজাহিদ ইসতি'নাসের অর্থ করেন নিজের উপস্থিতি জানান দেওয়া: গলা খাঁকারি দিয়ে বা এ রকম কোনো আওয়াজ করে, আর ভেতরের লোকেরা টের পেয়েছে বুঝলে তবেই ঢোকা। বাগাভী খলীলের মত আনেন, যিনি শব্দটিকে 'টের পাওয়া' অর্থের সঙ্গে যুক্ত করেন। এর মূল আনাসতু, অর্থাৎ আমি টের পেলাম, যেমন আছে 'যদি তাদের মধ্যে বুদ্ধির পরিপক্বতা টের পাও' (৪:৬) আয়াতে। ইসতি'নাস কীভাবে করতে হয়, সে বিষয়ে কুরতুবী আবু আইয়ুব আনসারী (রাঃ)-এর একটি বর্ণনাও আনেন, যা ইবন মাজাহ লিপিবদ্ধ করেছেন (৩৭০৭)। ইবন মাজাহ এর কোনো মান উল্লেখ করেননি, তাই এখানে শুধু উল্লেখটুকু রইল। কুরতুবী এ থেকে প্রমাণ নেন যে ইসতি'নাস ইস্তিআযান থেকে আলাদা জিনিস।"
          },
          {
            "en": "At-Tabari draws the two together. Isti'nas, he holds, is the istif'al form built on uns: a person seeks the household's leave to come in while making plain who he is, whether anyone is inside, and that he means to enter, so that he finds ease in their leave and they in his asking. He points to a known Arab usage, go and istanis, do you see anyone in the house, meaning look whether anyone is there. On his reading the two glosses are not rivals. Announcing yourself and asking leave are the single courtesy the word names.",
            "bn": "তাবারী দুই মতকে মিলিয়ে দেন। তাঁর মতে ইসতি'নাস হলো উনস থেকে গড়া ইসতিফআল রূপ। অর্থাৎ একজন ঘরের লোকদের কাছে ঢোকার অনুমতি চায়, আর সেই সঙ্গে জানিয়ে দেয় সে কে, খোঁজ নেয় ভেতরে কেউ আছে কি না, বুঝিয়ে দেয় যে সে ঢুকতে চায়। ফলে তাদের অনুমতিতে সে স্বস্তি পায়, তার অনুমতি চাওয়ায় তারাও স্বস্তি পায়। তিনি আরবদের একটি পরিচিত বাকরীতির কথা বলেন: 'যাও, ইসতানিস করো, ঘরে কাউকে দেখছ কি?' মানে, দেখো তো ভেতরে কেউ আছে কি না। তাঁর ব্যাখ্যায় দুই মত একে অপরের প্রতিদ্বন্দ্বী নয়। নিজের পরিচয় জানানো আর অনুমতি চাওয়া মিলেই সেই একটি আদব, শব্দটি যার নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word and the Scribe",
          "bn": "শব্দ আর লিপিকার"
        },
        "p": [
          {
            "en": "There is an old report about the wording itself. At-Tabari records, through Sa'id bin Jubayr from Ibn 'Abbas (raa), that he recited hatta tasta'dhinu, until you seek permission, and said that tastanisu was a slip of the scribe, reciting it as Ubayy bin Ka'b (raa) recited. Al-Baghawi carries the same, and adds that al-A'mash read it that way too. In the copy of Ibn Mas'ud (raa), at-Tabari notes, the two verbs stood reversed: greet the people of the house and seek their leave.",
            "bn": "শব্দটি নিয়েই একটি পুরনো বর্ণনা আছে। তাবারী সাঈদ বিন জুবায়েরের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: তিনি পড়তেন হাত্তা তাসতা'যিনূ, অর্থাৎ যতক্ষণ না অনুমতি চাও। তিনি বলতেন, তাসতা'নিসূ লিপিকারের ভুল, আর নিজে পড়তেন উবাই বিন কা'ব (রাঃ)-এর কিরাআত অনুযায়ী। বাগাভীও একই বর্ণনা আনেন, আর যোগ করেন যে আ'মাশও এভাবে পড়তেন। তাবারী আরও জানান, ইবন মাসঊদ (রাঃ)-এর মুসহাফে ক্রিয়া দুটি ছিল উল্টো ক্রমে: ঘরের লোকদের সালাম দাও আর তাদের অনুমতি চাও।"
          },
          {
            "en": "Al-Qurtubi will not let the report pass. It is not sound from Ibn 'Abbas or anyone else, he holds, for every mushaf of Islam has tastanisu fixed in it, and the agreement on it has stood since 'Uthman's day. To charge the scribe with error in a word the Companions agreed upon, he says, is not soundly ascribed to Ibn 'Abbas; and he recalls that the Qur'an is the Reminder Allah pledged to guard (15:9). Ibn 'Atiyya adds that 'Umar (raa) himself said at the Prophet's door, may I seek familiarity, O Messenger of Allah. The word every reciter carries is tastanisu.",
            "bn": "কুরতুবী এ বর্ণনা বিনা আপত্তিতে মেনে নেন না। তাঁর মতে এটি ইবন আব্বাস বা আর কারও থেকে সহীহভাবে প্রমাণিত নয়। কারণ ইসলামের প্রতিটি মুসহাফে তাসতা'নিসূ শব্দটিই লেখা, আর উসমান (রাঃ)-এর যুগ থেকে এর উপর ঐকমত্য চলে আসছে। সাহাবিরা যে শব্দে একমত, তাতে লিপিকারের ভুল ধরার কথা ইবন আব্বাসের নামে সহীহভাবে বলা যায় না, বলেন কুরতুবী। তিনি মনে করিয়ে দেন, কুরআন সেই জিকির, যা হেফাজতের দায়িত্ব আল্লাহ নিজে নিয়েছেন (১৫:৯)। ইবন আতিয়্যা যোগ করেন, উমর (রাঃ) নিজেই নবী ﷺ-এর দরজায় দাঁড়িয়ে বলেছিলেন, হে আল্লাহর রাসূল, আমি কি একটু সান্নিধ্য চাইতে পারি? প্রত্যেক কারী যে শব্দ পড়েন, তা তাসতা'নিসূ।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Comes First",
          "bn": "কোনটা আগে"
        },
        "p": [
          {
            "en": "If both the greeting and the asking are owed, which comes first? Al-Baghawi records the split. A few put the asking first, since the verse names it first. The greater number put the salam first, reading an inversion in the verse whose sense is: greet the people, then seek their leave, as the copy of Ibn Mas'ud (raa) had it. He relates that Ibn 'Umar (raa) turned away a man who asked only to enter, until he was told to greet first. Mawardi drew the line: greet first if you have already caught sight of someone, otherwise seek leave and greet as you step in.",
            "bn": "সালাম দেওয়া আর অনুমতি চাওয়া দুটোই যদি জরুরি হয়, তবে আগে কোনটা? বাগাভী এ নিয়ে মতভেদ বর্ণনা করেন। অল্প কয়েকজন অনুমতি চাওয়াকে আগে রাখেন, কারণ আয়াতে সেটাই আগে এসেছে। বেশিরভাগ আলেম সালামকে আগে রাখেন। তাঁদের মতে আয়াতে শব্দের ক্রম আগে-পিছে হয়েছে, আসল অর্থ হলো: ঘরের লোকদের সালাম দাও, তারপর অনুমতি চাও, যেমনটা ইবন মাসঊদ (রাঃ)-এর মুসহাফে ছিল। বাগাভী বর্ণনা করেন, এক লোক শুধু ঢোকার অনুমতি চাইলে ইবন উমর (রাঃ) তাকে ফিরিয়ে দেন, যতক্ষণ না তাকে বলা হলো আগে সালাম দিতে। মাওয়ারদী সীমারেখা টেনে দেন: ভেতরের কাউকে আগেই দেখে ফেললে প্রথমে সালাম দাও, নইলে অনুমতি চাও, আর ঢোকার সময় সালাম দাও।"
          },
          {
            "en": "Beneath the debate lies one settled form. As-Sa'di and the Muyassar both give it as the way of asking taught by the Sunnah: peace be upon you, may I come in? Al-Qurtubi describes how it goes. The visitor greets and asks; if leave is given he enters, and if he is told to go back he turns away. For the form itself he and Ibn Kathir cite the report of a man of Bani 'Amir who was taught how to ask, which Abu Dawud records (5177) without a grading. Al-Qurtubi has another through Jabir (RA) on beginning with the salam, with no collection named. Both are only mentioned here.",
            "bn": "এ মতভেদের নিচে একটি রীতি কিন্তু স্থির। সা'দী ও মুয়াসসার দুজনেই সুন্নাহ থেকে পাওয়া অনুমতি চাওয়ার ভাষা হিসেবে এটি বলেন: আসসালামু আলাইকুম, আমি কি ভেতরে আসতে পারি? নিয়মটা কুরতুবী বর্ণনা করেন। আগন্তুক সালাম দিয়ে অনুমতি চাইবে। অনুমতি পেলে ঢুকবে, ফিরে যেতে বলা হলে ফিরে যাবে। এ রীতির জন্য তিনি ও ইবন কাসীর বনী আমিরের এক লোকের বর্ণনা আনেন, যাকে অনুমতি চাওয়া শেখানো হয়েছিল। আবু দাউদ তা লিপিবদ্ধ করেছেন (৫১৭৭), তবে কোনো মান বলেননি। সালাম দিয়ে শুরু করা নিয়ে কুরতুবী জাবির (রাঃ)-এর সূত্রে আরেকটি বর্ণনা আনেন, কোনো হাদীসগ্রন্থের নাম ছাড়া। দুটিই এখানে শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Ordained for the Eye",
          "bn": "চোখের জন্যই এ বিধান"
        },
        "p": [
          {
            "en": "One hadith fixes the reason of the whole rule. Sahl bin Sa'd narrated that a man peeped through a hole into the Prophet's dwelling while the Prophet ﷺ had an iron comb with which he was scratching his head. The Prophet ﷺ said, 'Had I known you were looking, I would have pierced your eye with it. Permission to enter has been ordained only because of sight.' It is recorded in Sahih al-Bukhari (6241), and its wording is left whole here rather than blended with any other narration.",
            "bn": "একটি হাদিসেই গোটা বিধানের কারণ স্পষ্ট হয়ে যায়। সাহল বিন সা'দ বর্ণনা করেন, এক লোক একটি ছিদ্র দিয়ে নবী ﷺ-এর ঘরে উঁকি দিল। নবী ﷺ তখন একটি লোহার চিরুনি দিয়ে মাথা চুলকাচ্ছিলেন। নবী ﷺ বললেন, 'তুমি তাকিয়ে আছ জানলে এটা দিয়ে তোমার চোখ ফুঁড়ে দিতাম। অনুমতি চাওয়ার বিধান তো দেওয়াই হয়েছে দৃষ্টির কারণে।' হাদিসটি সহীহ বুখারীতে (৬২৪১) আছে। এর শব্দগুলো এখানে অন্য কোনো বর্ণনার সঙ্গে না মিশিয়ে হুবহু রাখা হলো।"
          },
          {
            "en": "As-Sa'di reads the entire verse through this saying: permission was legislated for the sake of the eye, so that no glance fall on what the walls of a home were built to hide. This is why the rule is more than a nicety. Ma'arif al-Qur'an lists among its aims that no eye fall on the women of a house, and the hadith puts the point at its sharpest. The threat to the eye is no licence to maim; the commentators read it as the gravity of the trespass. What the seeker of leave protects, before all else, is the sight of what was never his to see.",
            "bn": "সা'দী গোটা আয়াতটাই পড়েন এই হাদিসের আলোয়: অনুমতির বিধান দেওয়া হয়েছে চোখের কারণে, যাতে ঘরের দেয়াল যা আড়াল করার জন্য তোলা, তার উপর কারও দৃষ্টি না পড়ে। এ জন্যই বিধানটি নিছক ভদ্রতার চেয়ে বেশি কিছু। মাআরিফুল কুরআন এর উদ্দেশ্যগুলোর মধ্যে গোনে, ঘরের নারীদের উপর যেন কারও চোখ না পড়ে; হাদিসটি কথাটা সবচেয়ে ধারালোভাবে বলে। তবে চোখ ফুঁড়ে দেওয়ার হুমকি কাউকে অঙ্গহানি করার ছাড়পত্র নয়; তাফসীরকারেরা একে দেখেন সীমালঙ্ঘন কত গুরুতর তা বোঝানোর জন্য। যে অনুমতি চায়, সে সবার আগে নিজের চোখকে রক্ষা করে এমন কিছু দেখা থেকে, যা দেখার অধিকার তার কখনো ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Times, Then Withdraw",
          "bn": "তিনবার, তারপর ফিরে আসা"
        },
        "p": [
          {
            "en": "The commentators carry a spare rule for how often to ask. Al-Qurtubi, Ibn Kathir and al-Baghawi all relate, through Abu Sa'id al-Khudri (raa), that Abu Musa (raa) sought leave of 'Umar (raa) three times, was not answered, and left, citing the Prophet ﷺ: if any of you asks permission three times and is not answered, let him turn back. Malik would not have a man exceed three, unless he was sure he had not been heard. Al-Hasan read the three as stages: the first is notice, the second a request, the third a leave to withdraw.",
            "bn": "কতবার অনুমতি চাওয়া যায়, সে বিষয়ে তাফসীরকারেরা একটি সংক্ষিপ্ত নিয়ম বর্ণনা করেন। কুরতুবী, ইবন কাসীর ও বাগাভী সবাই আবু সাঈদ খুদরী (রাঃ)-এর সূত্রে বর্ণনা করেন, আবু মূসা (রাঃ) উমর (রাঃ)-এর কাছে তিনবার অনুমতি চাইলেন। সাড়া না পেয়ে তিনি ফিরে গেলেন, আর দলিল দিলেন নবী ﷺ-এর এই কথা: তোমাদের কেউ তিনবার অনুমতি চেয়ে সাড়া না পেলে সে যেন ফিরে যায়। মালিক চাইতেন না কেউ তিনবারের বেশি চাক, তবে ডাক শোনা যায়নি বলে কেউ নিশ্চিত হলে আলাদা কথা। হাসান তিনবারকে তিনটি ধাপ হিসেবে দেখেন: প্রথমবার জানান দেওয়া, দ্বিতীয়বার অনুরোধ, তৃতীয়বার ফিরে যাওয়ার অনুমতি।"
          },
          {
            "en": "There is a small point of where to stand as well. Ibn Kathir and al-Qurtubi cite Abu Dawud, from 'Abdullah bin Busr (raa), that when the Prophet ﷺ came to someone's door he would not face it head-on but stand to its right or left and say, peace be upon you, peace be upon you, for in those days the doorways had no curtain over them. The one who waits at a door, that is, is not to spend the wait looking in. The manners are of a piece: each of them keeps the person inside from being caught unready.",
            "bn": "দরজায় কোথায় দাঁড়াতে হবে, তা নিয়েও একটি ছোট কথা আছে। ইবন কাসীর ও কুরতুবী আবু দাউদের সূত্রে আবদুল্লাহ বিন বুসর (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ কারও দরজায় এলে ঠিক সামনে দাঁড়াতেন না। দাঁড়াতেন ডানে বা বাঁয়ে সরে, আর বলতেন, আসসালামু আলাইকুম, আসসালামু আলাইকুম। কারণ তখনকার দিনে দরজায় পর্দা থাকত না। অর্থাৎ দরজায় যে অপেক্ষা করছে, অপেক্ষার সময়টা সে ভেতরে তাকিয়ে কাটাবে না। এই আদবগুলো একই সুতোয় গাঁথা: প্রতিটিই ভেতরের মানুষকে অপ্রস্তুত অবস্থায় ধরা পড়া থেকে বাঁচায়।"
          },
          {
            "en": "Even the answer at the door has its manner. Ibn Kathir and al-Qurtubi relate, from the Two Sahihs, that Jabir (raa) knocked and the Prophet ﷺ asked who it was; Jabir said, it is I, and the Prophet ﷺ repeated, I? I?, as though he disliked it, because it is I tells the host nothing. One should give the name by which he is known, as 'Umar (raa) and Abu Musa (raa) did at the door. Ibn 'Abbas (raa) is reported to have named seeking leave among the rulings people have let fall out of use. The whole cluster serves one end: no one surprised, no one exposed.",
            "bn": "দরজায় জবাব দেওয়ারও আদব আছে। ইবন কাসীর ও কুরতুবী সহীহ বুখারী ও মুসলিম থেকে বর্ণনা করেন, জাবির (রাঃ) দরজায় কড়া নাড়লে নবী ﷺ জিজ্ঞেস করলেন, কে? জাবির বললেন, আমি। নবী ﷺ যেন অপছন্দ করে বললেন, আমি, আমি! কারণ শুধু 'আমি' বললে গৃহকর্তা কিছুই বুঝতে পারেন না। যে নামে মানুষ চেনে, সেই নাম বলা উচিত, যেমন উমর (রাঃ) ও আবু মূসা (রাঃ) দরজায় বলেছিলেন। ইবন আব্বাস (রাঃ) থেকে বর্ণিত আছে, তিনি অনুমতি চাওয়াকে সেই বিধানগুলোর মধ্যে গুনতেন, যেগুলোর উপর মানুষ আমল ছেড়ে দিয়েছে। এসব আদবের লক্ষ্য একটাই: কেউ যেন অপ্রস্তুত অবস্থায় ধরা না পড়ে, কারও আড়াল যেন খুলে না যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "That Is Better for You",
          "bn": "এটাই তোমাদের জন্য ভালো"
        },
        "p": [
          {
            "en": "Then the verse gives its reason: that is better for you. At-Tabari draws out two goods. Enter without leave and you do not know what you break in upon, something that may grieve or gladden you; enter with leave and you never come upon what you would hate, and you discharge the right Allah has upon you. Ibn Kathir notes that it is better for both sides at once, the caller and those inside. As-Sa'di counts it among the noble manners that are not merely fine but binding.",
            "bn": "এরপর আয়াত কারণটা জানিয়ে দেয়: এটাই তোমাদের জন্য ভালো। তাবারী এখান থেকে দুটি কল্যাণ বের করেন। অনুমতি ছাড়া ঢুকলে আপনি জানেন না কীসের মধ্যে গিয়ে পড়ছেন; এমন কিছু হতে পারে যা আপনাকে কষ্ট দেবে, আবার খুশিও করতে পারে। অনুমতি নিয়ে ঢুকলে অপছন্দের কিছুর সামনে পড়তে হয় না, আর আপনার উপর আল্লাহর যে হক, তা-ও আদায় হয়। ইবন কাসীর বলেন, এটা একসঙ্গে দুই পক্ষের জন্যই ভালো: যে ডাকছে তার জন্য, আর ভেতরে যারা আছে তাদের জন্যও। সা'দী একে গোনেন সেই উত্তম আদবগুলোর মধ্যে, যা শুধু সুন্দর নয়, ওয়াজিবও।"
          },
          {
            "en": "The verse ends, perhaps you will be reminded. At-Tabari and al-Muyassar read it as: that by doing this you may recall Allah's commands and so obey Him. And the courtesy reaches far. Through 'Ata and Ibn Mas'ud (raa) the commentators hold a man seeks leave even upon his own mother; and though not required upon a wife, Ibn Mas'ud (raa) would clear his throat as he came in so as not to startle her. A rule that trusts you with a mother's privacy, and a wife's, has already shown you how to walk into any door that is not your own.",
            "bn": "আয়াত শেষ হয় এই কথায়: যাতে তোমরা উপদেশ গ্রহণ করো। তাবারী ও মুয়াসসার এর অর্থ করেন: এভাবে চললে তোমরা আল্লাহর আদেশ মনে রাখবে আর তাঁর আনুগত্য করবে। এ আদব অনেক দূর পর্যন্ত গড়ায়। আতা ও ইবন মাসঊদ (রাঃ)-এর সূত্রে তাফসীরকারেরা বলেন, নিজের মায়ের ঘরে ঢুকতেও অনুমতি নিতে হয়। স্ত্রীর বেলায় তা বাধ্যতামূলক নয়, তবু ইবন মাসঊদ (রাঃ) ঘরে ঢোকার সময় গলা খাঁকারি দিতেন, যাতে স্ত্রী চমকে না ওঠেন। যে বিধান মায়ের আড়াল আর স্ত্রীর আড়ালও আপনার হাতে আমানত রাখে, সে বিধান আগেই শিখিয়ে দিয়েছে, নিজের নয় এমন যেকোনো দরজায় কীভাবে পা রাখতে হয়।"
          }
        ]
      }
    ]
  },
  "24:28": {
    "sections": [
      {
        "h": {
          "en": "When the Knock Goes Unanswered",
          "bn": "কড়া নাড়লাম, সাড়া নেই"
        },
        "p": [
          {
            "en": "The verse just before, 24:27, taught how to come to a door: seek leave, and greet. The present verse takes up what may happen next. Fa-in lam tajidu fiha ahadan: if you find no one in them, do not enter until you are given leave. And if you are told irji'u, go back, then go back. Two outcomes, and neither of them is the welcome the visitor hoped for. Twenty-two words are given to the person left standing outside.",
            "bn": "দরজায় কীভাবে আসতে হয়, আগের আয়াত ২৪:২৭ তা শিখিয়েছে: অনুমতি চাইতে হবে, সালাম দিতে হবে। তারপর কী হতে পারে, এ আয়াত সে কথা ধরে। ফাইন লাম তাজিদূ ফীহা আহাদান: সেখানে কাউকে না পেলে ঢুকবে না, যতক্ষণ না তোমাদের অনুমতি দেওয়া হয়। আর যদি বলা হয় ইরজিঊ, ফিরে যাও, তবে ফিরে যাবে। পরিণতি দুটি, আর কোনোটিই সেই অভ্যর্থনা নয় যার আশায় মানুষটি এসেছিল। বাইরে দাঁড়িয়ে থাকা মানুষটির জন্যই আয়াতের বাইশটি শব্দ।"
          },
          {
            "en": "At-Tabari fills out the first clause: if you find no one in them who gives you leave to come in, do not go in, because they are not yours, and entering them is not lawful for you except by the leave of their owners. Al-Baghawi words it almost the same way. The Muyassar says to wait until there is someone who can give leave. Al-Qurtubi adds that leave is valid from the young as well as the old; his example is Anas ibn Malik (RA), who used to seek leave of the Prophet ﷺ before he came of age.",
            "bn": "প্রথম কথাটির অর্থ তাবারী খুলে বলেন: ভেতরে ঢোকার অনুমতি দেবে এমন কাউকে না পেলে ঢুকবে না। কারণ ঘরগুলো তোমাদের নয়, মালিকের অনুমতি ছাড়া সেখানে ঢোকা তোমাদের জন্য হালাল নয়। বাগাভীর কথাও প্রায় একই। মুয়াসসার বলে, অনুমতি দেওয়ার মতো কাউকে পাওয়া পর্যন্ত ঢোকা যাবে না। কুরতুবী যোগ করেন, অনুমতির ব্যাপারটা ছোট-বড় সবার বেলায়ই খাটে। তাঁর উদাহরণ আনাস ইবন মালিক (রাঃ), যিনি বালেগ হওয়ার আগেই নবী ﷺ-এর কাছে অনুমতি চাইতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "No One, or No Belongings",
          "bn": "কেউ নেই, নাকি মাল নেই"
        },
        "p": [
          {
            "en": "The first clause sounds plain, yet one early voice heard something else in it. At-Tabari reports through several chains that Mujahid explained 'if you find no one in them' as: if you have no mata', no belongings, in them, then do not enter except with leave. On that reading the clause is less about who is at home than about whether the visitor has anything of his own inside. The word mata' itself comes in the next verse, 24:29, where houses that nobody lives in are discussed.",
            "bn": "প্রথম কথাটি শুনতে সোজা। তবু প্রথম যুগের একজন এতে অন্য কিছু শুনেছেন। তাবারী কয়েকটি সনদে বর্ণনা করেন, 'সেখানে কাউকে না পেলে' কথাটির ব্যাখ্যা মুজাহিদ করেছেন এভাবে: সেখানে তোমাদের কোনো মাতা', মানে মালপত্র, না থাকলে অনুমতি ছাড়া ঢুকবে না। এ অর্থে প্রশ্নটা ঘরে কে আছে তা নিয়ে ততটা নয়, যতটা আগন্তুকের নিজের কিছু ভেতরে আছে কি না তা নিয়ে। মাতা' শব্দটি এসেছে পরের আয়াত ২৪:২৯-এ, যেখানে এমন ঘরের কথা আছে যাতে কেউ বাস করে না।"
          },
          {
            "en": "At-Tabari calls this far from what Arab speech conveys. The Arabs hardly ever say 'there is no one in such a place' unless they mean that no human being is there; of goods and other things they do not say it. Al-Qurtubi agrees that the reading is very weak, and guesses at how Mujahid came to it: perhaps he held that an unlived-in house is entered without leave only when the one entering has goods there. For al-Qurtubi the sound view is that this verse is tied to the one before it.",
            "bn": "তাবারীর মতে, আরবদের কথা থেকে যা বোঝা যায়, এ ব্যাখ্যা তা থেকে দূরে। আরবরা যখন বলে 'অমুক জায়গায় কেউ নেই', তখন প্রায় সব সময়ই বোঝায় সেখানে কোনো মানুষ নেই। মালপত্র বা অন্য জিনিসের বেলায় তারা এভাবে বলে না। কুরতুবীও ব্যাখ্যাটিকে খুবই দুর্বল বলেন। মুজাহিদ কীভাবে এ কথায় পৌঁছালেন, তা নিয়ে তিনি একটা অনুমানও করেন: হয়তো মুজাহিদ মনে করতেন, যে ঘরে কেউ থাকে না, সেখানে অনুমতি ছাড়া ঢোকা যায় কেবল নিজের মাল থাকলে। কুরতুবীর কাছে সঠিক কথা হলো, এ আয়াত আগের আয়াতের সঙ্গেই বাঁধা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lock You Cannot See",
          "bn": "চোখে দেখা যায় না যে তালা"
        },
        "p": [
          {
            "en": "What if the door is standing open? Al-Qurtubi answers in a striking line. It makes no difference whether the door is shut or open, he says, because the law has already shut it by forbidding entry, until leave from its owner opens it. Ibn Kathir gives the reason as property: to walk in is to make use of what belongs to another without his leave, and he may give it or not, as he wishes. By that reasoning an open door, a low wall or a key left under a mat is not an answer.",
            "bn": "দরজা যদি খোলাই থাকে? কুরতুবীর জবাব মনে রাখার মতো। তিনি বলেন, দরজা বন্ধ হোক বা খোলা, একই কথা। ঢোকা নিষেধ করে শরীয়ত নিজেই তা বন্ধ করে রেখেছে, মালিকের অনুমতিতেই কেবল তা খোলে। ইবন কাসীর কারণ হিসেবে মালিকানার কথা বলেন। ঢুকে পড়া মানে অন্যের জিনিস তার অনুমতি ছাড়া ব্যবহার করা, আর সে চাইলে অনুমতি দেবে, না চাইলে দেবে না। সে হিসেবে খোলা দরজা, নিচু দেয়াল বা পাপোশের নিচে রাখা চাবি, এর কোনোটিই অনুমতি নয়।"
          },
          {
            "en": "The eyes are held back as well as the feet. Al-Qurtubi says the visitor should come to the door and seek leave in a way that gives him no view of the house, either as he arrives or as he turns away. He and al-Baghawi both recall here the hadith of Sahl ibn Sa'd (RA), which ties the asking of leave to sight; its wording is in the reflection on 24:27. Al-Baghawi's advice fits beside it: whoever stands waiting does not look through the crack of a closed door.",
            "bn": "শুধু পা নয়, চোখকেও থামতে হয়। কুরতুবী বলেন, আগন্তুক দরজায় আসবেন আর অনুমতি চাইবেন এমনভাবে, যাতে ঘরের ভেতরটা তাঁর চোখে না পড়ে। আসার সময়ও না, ফেরার সময়ও না। তিনি ও বাগাভী দুজনেই এখানে সাহল ইবন সা'দ (রাঃ)-এর হাদীস স্মরণ করেন, যেখানে অনুমতি চাওয়ার কারণ বলা হয়েছে দৃষ্টি। হাদীসটির ভাষা আছে ২৪:২৭ আয়াতের আলোচনায়। বাগাভীর উপদেশও এর পাশে মানায়: দাঁড়িয়ে অপেক্ষা করার সময় বন্ধ দরজার ফাঁক দিয়ে ভেতরে তাকাবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Do Not Camp on the Doorstep",
          "bn": "দোরগোড়ায় গেড়ে বসা নয়"
        },
        "p": [
          {
            "en": "Then the second case: wa-in qila lakumu rji'u, and if it is said to you, go back. Ibn Kathir takes it to cover being turned away from the door before leave was given or even after it. What does going back rule out? Sa'id ibn Jubayr, in Ibn Kathir, says: do not stand at people's doors. Qatada, in al-Baghawi, says that whoever is not given leave should not sit down at the door, for people have needs. The Muyassar adds a word about manner: do not press them.",
            "bn": "এবার দ্বিতীয় অবস্থা: ওয়া ইন কীলা লাকুমু-রজিঊ, আর যদি তোমাদের বলা হয়, ফিরে যাও। ইবন কাসীরের মতে দরজা থেকে ফিরিয়ে দেওয়াটা অনুমতির আগেও হতে পারে, এমনকি পরেও হতে পারে। ফিরে যাওয়া বলতে তাহলে কোন কাজ বাদ পড়ে? ইবন কাসীরের উদ্ধৃতিতে সাঈদ ইবন জুবাইর বলেন, মানুষের দরজায় দাঁড়িয়ে থেকো না। বাগাভীর উদ্ধৃতিতে কাতাদা বলেন, অনুমতি না পেলে কেউ যেন দরজায় বসে না থাকে, কারণ মানুষের নানা প্রয়োজন থাকে। মুয়াসসার আচরণের কথাটাও যোগ করে: পীড়াপীড়ি কোরো না।"
          },
          {
            "en": "Waiting is not always wrong, though. Al-Baghawi's note goes on: if someone comes, does not ask for leave, and sits at the door to wait, that is allowed. He tells of Ibn 'Abbas (RA), who would come to the door of the Ansar in search of hadith and sit there without asking, until the man came out. Told that he should have let him know, he would say that this is how we were ordered to seek knowledge. Al-Baghawi gives no chain for it. Ma'arif al-Qur'an relates a similar account and sees in it respect for the scholar.",
            "bn": "তবে অপেক্ষা মানেই দোষ নয়। বাগাভীর আলোচনায় এরপরই আছে: কেউ এসে অনুমতি না চেয়ে দরজায় বসে অপেক্ষা করলে তা জায়েয। তিনি ইবন আব্বাস (রাঃ)-এর কথা বলেন। হাদীসের খোঁজে তিনি আনসারদের দরজায় আসতেন, আর অনুমতি না চেয়ে বসে থাকতেন, যতক্ষণ না মানুষটি নিজে বের হন। আমাকে জানালেন না কেন, এমন কথা শুনলে তিনি বলতেন, এভাবেই আমাদের ইলম খুঁজতে বলা হয়েছে। বাগাভী এর কোনো সনদ দেননি। মাআরিফুল কুরআনও কাছাকাছি একটি বর্ণনা আনে, আর তাতে দেখে আলেমের প্রতি সম্মান।"
          }
        ]
      },
      {
        "h": {
          "en": "Even He Turned Back",
          "bn": "তিনিও ফিরে গিয়েছিলেন"
        },
        "p": [
          {
            "en": "Who was ever sent away from a door? Al-Qurtubi, explaining this verse, answers with two names: the Prophet ﷺ at the door of Sa'd (RA), and Abu Musa (RA) at the door of 'Umar (RA). Abu Dawud (5185) tells the first through Qays, the son of Sa'd ibn 'Ubadah (RA). The Prophet ﷺ greeted them from outside three times. Each time Sa'd (RA) answered in a low voice, and when his son asked why he did not give leave, he said to let him greet them more. After the third greeting the Prophet ﷺ went away.",
            "bn": "দরজা থেকে কে কবে ফিরে গেছেন? এ আয়াতের ব্যাখ্যায় কুরতুবী দুটি নাম বলেন: সা'দ (রাঃ)-এর দরজায় নবী ﷺ, আর উমর (রাঃ)-এর দরজায় আবু মূসা (রাঃ)। প্রথম ঘটনাটি আবু দাউদ (৫১৮৫) বর্ণনা করেন সা'দ ইবন উবাদা (রাঃ)-এর ছেলে কাইসের সূত্রে। নবী ﷺ বাইরে থেকে তিনবার সালাম দিলেন। প্রতিবারই সা'দ (রাঃ) নিচু গলায় জবাব দিলেন। ছেলে জিজ্ঞেস করলেন, অনুমতি দিচ্ছেন না কেন? তিনি বললেন, থাক, তিনি আমাদের আরও সালাম দিন। তৃতীয় সালামের পর নবী ﷺ ফিরে চললেন।"
          },
          {
            "en": "Sa'd (RA) ran after him and explained: 'I heard your greetings and responded in a lower tone so that you might give us many greetings.' The Prophet ﷺ went back with him and shared their meal. Abu Dawud gives no grading, and notes that two narrators passed it on without naming Qays. Of Abu Musa (RA) the reflection on 24:27 tells: three times unanswered, then home, on the Prophet's own word. Ma'arif al-Qur'an says that whoever is silent after three knocks may be praying or washing, or may not wish to meet just then.",
            "bn": "সা'দ (রাঃ) পেছন পেছন গিয়ে বুঝিয়ে বললেন: 'আমি আপনার সালাম শুনেছি, আর নিচু স্বরে জবাব দিয়েছি, যাতে আপনি আমাদের বেশি বেশি সালাম দেন' (আমাদের অনুবাদ)। নবী ﷺ তাঁর সঙ্গে ফিরে এলেন আর তাঁদের সঙ্গে খাবার খেলেন। আবু দাউদ কোনো মান বলেননি, শুধু জানিয়েছেন দুজন বর্ণনাকারী কাইসের নাম ছাড়াই এটি বর্ণনা করেছেন। আবু মূসা (রাঃ)-এর কথা আছে ২৪:২৭ আয়াতের আলোচনায়: তিনবার সাড়া না পেয়ে নবী ﷺ-এরই কথা মেনে তিনি ফিরে যান। মাআরিফুল কুরআন বলে, তিনবার কড়া নাড়ার পরও যিনি চুপ, তিনি হয়তো নামাযে বা গোসলে আছেন, কিংবা তখন দেখা করতে চাইছেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "He Hoped to Be Refused",
          "bn": "ফিরিয়ে দিক, এই ছিল আশা"
        },
        "p": [
          {
            "en": "One early Muslim heard this verse and wanted to be turned away. At-Tabari, al-Qurtubi and Ibn Kathir all carry it from Qatada, who names him only as a man of the Muhajirun, the emigrants. In at-Tabari's text he says: 'All my life I have sought this verse and have not attained it: that I should ask leave of one of my brothers and he should say to me, go back, and I should go back rejoicing' (our translation). He gave the verse itself as his reason: it is purer for you.",
            "bn": "প্রথম যুগের একজন মুসলিম এ আয়াত শুনে চাইতেন, কেউ তাঁকে দরজা থেকে ফিরিয়ে দিক। তাবারী, কুরতুবী ও ইবন কাসীর তিনজনই কাতাদা থেকে কথাটি এনেছেন। কাতাদা তাঁর নাম বলেননি, শুধু বলেছেন মুহাজিরদের একজন। তাবারীর বর্ণনায় তিনি বলেন: 'সারা জীবন আমি এই আয়াতটি খুঁজেছি, কিন্তু পাইনি: আমি আমার কোনো ভাইয়ের কাছে অনুমতি চাইব, সে আমাকে বলবে ফিরে যাও, আর আমি খুশিমনে ফিরে যাব' (আমাদের অনুবাদ)। কারণ হিসেবে তিনি আয়াতের কথাটিই বলেছেন: এটাই তোমাদের জন্য বেশি পবিত্র।"
          },
          {
            "en": "Ma'arif al-Qur'an passes on the same longing as one found among people of past ages, and explains that they hoped for the reward of acting on this command. It is worth pausing over what he had noticed. Most commands can be looked for and carried out. This one can only be obeyed on the day somebody says no to you. He kept asking leave of his brothers, none of them sent him back, and he felt he had missed something. The refusal most of us dread was, for him, a verse still waiting to be lived.",
            "bn": "মাআরিফুল কুরআন একই আকাঙ্ক্ষার কথা আনে আগের যুগের মানুষদের নামে। তার ব্যাখ্যা, এ হুকুমের উপর আমল করার সওয়াবটুকু তাঁরা পেতে চাইতেন। মানুষটি কী ধরতে পেরেছিলেন, একটু থেমে ভাবার মতো। বেশির ভাগ হুকুম নিজে এগিয়ে গিয়ে পালন করা যায়। এটি পালন করা যায় কেবল সেদিন, যেদিন কেউ আপনাকে 'না' বলে দেয়। তিনি ভাইদের কাছে বারবার অনুমতি চেয়েছেন, কেউ তাঁকে ফিরিয়ে দেননি, আর তাঁর মনে হয়েছে কী যেন বাদ রয়ে গেল। যে ফিরিয়ে দেওয়াকে আমরা ভয় পাই, তাঁর কাছে তা ছিল আমলের অপেক্ষায় থাকা এক আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Walk Home Cleans",
          "bn": "ফেরার পথে যা ধুয়ে যায়"
        },
        "p": [
          {
            "en": "Huwa azka lakum: it is purer for you. At-Tabari asks what huwa, it, points to, and answers: the act contained in go back. Your going back, when you are told to and not let in, is purer for you with Allah. Al-Baghawi glosses it as purer and better for you. As-Sa'di hears two things in azka: it does more to cleanse you of bad deeds, and more to make you grow through good ones. The same word returns two verses later, in 24:30, for the lowered gaze.",
            "bn": "হুয়া আযকা লাকুম: এটাই তোমাদের জন্য বেশি পবিত্র। 'হুয়া', মানে 'এটা', কীসের দিকে ইশারা করছে? তাবারীর জবাব, 'ফিরে যাও' কথার ভেতরে যে কাজটি আছে তার দিকে। ভেতরে আসতে না দিয়ে ফিরে যেতে বললে তোমাদের ফিরে যাওয়াটাই আল্লাহর কাছে তোমাদের জন্য বেশি পবিত্র। বাগাভী অর্থ করেন, বেশি পবিত্র ও বেশি কল্যাণকর। সা'দী আযকা শব্দে দুটি কথা শোনেন: এতে গুনাহ থেকে বেশি পরিষ্কার হওয়া যায়, আবার নেকিতেও বেশি বেড়ে ওঠা যায়। দুই আয়াত পরে ২৪:৩০-এ শব্দটি আবার এসেছে, চোখ নিচু রাখার প্রসঙ্গে।"
          },
          {
            "en": "What is there to clean? As-Sa'di names it. Do not refuse to go back, he says, and do not be angry about it. The owner of the house has not withheld a right that was due to you; he is giving something freely, and he may allow or decline. So let no one be seized by pride and distaste at this. The Muyassar gives the host's side of the same purity: a person has states in which he would hate for anyone to see him. The visitor who leaves is spared a grudge, and the one inside is spared exposure.",
            "bn": "কী পরিষ্কার হওয়ার কথা? সা'দী তা নাম ধরে বলেন। ফিরে যেতে অস্বীকার কোরো না, রাগও কোরো না। ঘরের মালিক তোমার কোনো পাওনা হক আটকে রাখেননি। তিনি যা দেন তা নিজের খুশিতে দেন, চাইলে অনুমতি দেবেন, চাইলে মানা করবেন। তাই এ অবস্থায় কাউকে যেন অহংকার আর বিরক্তি পেয়ে না বসে। একই পবিত্রতার অন্য দিকটা, ঘরের মানুষের দিকটা, বলে মুয়াসসার: মানুষের এমন অনেক অবস্থা থাকে, যা অন্য কেউ দেখুক তা সে চায় না। যিনি ফিরে গেলেন তিনি মনের ক্ষোভ থেকে বাঁচলেন, আর যিনি ভেতরে তিনি বাঁচলেন অপ্রস্তুত হওয়া থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Inside Owes Something Too",
          "bn": "ঘরের মানুষেরও দায় আছে"
        },
        "p": [
          {
            "en": "Could a host hide behind this verse and turn everyone away? Ma'arif al-Qur'an sets a second teaching beside it. The visitor is told not to take offence, and the host is told that visitors have a right over him: to call them in, show them respect and listen to them, and not to refuse without a serious excuse or a genuine reason. For this it cites a saying of the Prophet ﷺ. So the verse speaks to the one at the door, and the hadith speaks to the one behind it.",
            "bn": "এ আয়াতের আড়ালে বসে কেউ কি সবাইকে ফিরিয়ে দিতে পারে? মাআরিফুল কুরআন এর পাশে দ্বিতীয় একটি শিক্ষা রাখে। আগন্তুককে বলা হয়েছে মনে কষ্ট না নিতে। আর গৃহকর্তাকে বলা হয়েছে, যারা দেখা করতে আসে তাঁর উপর তাদের হক আছে: তাদের ভেতরে ডাকা, সম্মান করা, কথা শোনা, আর বড় কোনো ওজর বা সত্যিকারের কারণ ছাড়া ফিরিয়ে না দেওয়া। এর দলিল হিসেবে নবী ﷺ-এর একটি কথা আনা হয়েছে। দরজার এপাশের মানুষটির সঙ্গে কথা বলছে আয়াত, ওপাশের মানুষটির সঙ্গে হাদীস।"
          },
          {
            "en": "The saying is in Sahih al-Bukhari (1974), in a short narration from 'Abdullah ibn 'Amr ibn al-'As (RA), whom the Prophet ﷺ had come to see: 'your guest has a right on you, and your wife has a right on you.' Its setting there is not doors but worship: 'Abdullah (RA) then asked about the fasting of Dawud (AS), and was told it was half of the year. Even voluntary fasting is to leave room for the people who come to us. The hadith is general, and it was not said about this verse.",
            "bn": "কথাটি আছে সহীহ বুখারীতে (১৯৭৪), আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ)-এর একটি ছোট বর্ণনায়। নবী ﷺ তাঁর কাছে এসেছিলেন। তিনি বলেন: 'তোমার কাছে যারা দেখা করতে আসে, তোমার উপর তাদের হক আছে, আর তোমার উপর তোমার স্ত্রীরও হক আছে' (আমাদের অনুবাদ)। সেখানে প্রসঙ্গ দরজা নয়, ইবাদত। এরপর আবদুল্লাহ (রাঃ) দাঊদ (আঃ)-এর রোযার কথা জিজ্ঞেস করেন, আর জবাব পান, বছরের অর্ধেক। যাঁরা আমাদের কাছে আসেন, নফল রোযাও তাঁদের জন্য জায়গা রাখবে। হাদীসটি সাধারণ, এ আয়াত প্রসঙ্গে বলা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Witness on the Pavement",
          "bn": "রাস্তায় কোনো সাক্ষী নেই"
        },
        "p": [
          {
            "en": "The verse ends: wa-llahu bima ta'maluna 'alim, and Allah knows well what you do. At-Tabari keeps it at the door: He knows whether you went back after asking or did not, He keeps count of it all, and He will repay you for it. Al-Baghawi reads it as entering with leave and without it. Al-Qurtubi hears a warning to those who spy on houses, who try to get in while people are off their guard, or who look at what they may not. No commentary read here gives a separate occasion for this verse.",
            "bn": "আয়াত শেষ হয় এভাবে: ওয়াল্লাহু বিমা তা'মালূনা আলীম, তোমরা যা করো আল্লাহ তা ভালোভাবেই জানেন। তাবারী কথাটিকে দরজাতেই রাখেন। অনুমতি চাওয়ার পর তোমরা ফিরলে কি ফিরলে না, তিনি জানেন, সব গুনে রাখেন, আর তার প্রতিদান দেবেন। বাগাভীর মতে এর মধ্যে আছে অনুমতি নিয়ে ঢোকা আর অনুমতি ছাড়া ঢোকা। কুরতুবী এতে সতর্কবাণী শোনেন তাদের জন্য, যারা অন্যের ঘরে গোয়েন্দাগিরি করে, মানুষের অসতর্কতার সুযোগে ঢুকতে চায়, কিংবা যা দেখা জায়েয নয় তা দেখে। এখানে পড়া কোনো তাফসীরে এ আয়াতের আলাদা কোনো শানে নুযূল নেই।"
          },
          {
            "en": "What follows is our own reflection, not a ruling. A phone that rings out is a door nobody opened; a message left unread may be someone asleep, or worn out. We can call again later without adding it to a list of injuries. And an unlocked phone on a table is an empty house whose owner has gone out. The verse gives no one a reason to shame the person who said no, or to ignore somebody in danger. It asks for something small and hard: to turn round kindly, and go.",
            "bn": "এবারের কথাগুলো আমাদের নিজেদের ভাবনা, কোনো ফতোয়া নয়। যে ফোন বেজে বেজে থেমে যায়, সে-ও এক না-খোলা দরজা। যে বার্তা পড়া হয়নি, তার ওপাশে হয়তো কেউ ঘুমিয়ে আছে, হয়তো ক্লান্ত। মনে মনে কষ্টের তালিকা লম্বা না করেও পরে আবার ফোন করা যায়। আর টেবিলে খোলা পড়ে থাকা ফোন যেন মালিক বাইরে গেছে এমন এক খালি ঘর। যে 'না' বলেছে তাকে লজ্জা দেওয়ার, কিংবা বিপদে পড়া কাউকে এড়িয়ে যাওয়ার অজুহাত এ আয়াত কাউকে দেয় না। আয়াতটি চায় ছোট একটি কাজ, তবে সহজ নয়: হাসিমুখে ঘুরে দাঁড়ানো, তারপর চলে যাওয়া।"
          }
        ]
      }
    ]
  },
  "24:29": {
    "sections": [
      {
        "h": {
          "en": "A Third Word About Doors",
          "bn": "দরজা নিয়ে তৃতীয় কথা"
        },
        "p": [
          {
            "en": "Two verses have just spoken about doors. The first, 24:27, told believers not to enter homes that are not theirs until they have sought leave and greeted. The second, 24:28, told them to stay out when they find no one there, until leave is given. Now comes a third sentence, and it opens with ease: laysa 'alaykum junahun, there is no blame on you. It allows entering buyutan ghayra maskunatin, houses that are not lived in, where there is mata', something of use, for you.",
            "bn": "আগের দুটি আয়াতও দরজা নিয়েই। প্রথমটি, ২৪:২৭, বলেছে: অন্যের ঘরে ঢুকবেন না, যতক্ষণ না অনুমতি চান আর সালাম দেন। দ্বিতীয়টি, ২৪:২৮, বলেছে: ভেতরে কাউকে না পেলেও ঢুকবেন না, যতক্ষণ না অনুমতি মেলে। এবার তৃতীয় কথা, আর তার শুরুটাই সহজ করে দেওয়া দিয়ে: লাইসা আলাইকুম জুনাহুন, তোমাদের কোনো গুনাহ নেই। কোথায় ঢুকলে? বুয়ূতান গাইরা মাসকূনাতিন, এমন ঘরে, যেখানে কেউ বাস করে না, আর যেখানে তোমাদের জন্য আছে মাতা', অর্থাৎ কাজে লাগার মতো কিছু।"
          },
          {
            "en": "At-Tabari explains junah as sin and constraint: there is none on people who enter houses without a resident bi-ghayri isti'dhan, without asking leave. The verse does not spell out those last words; he and al-Baghawi both supply them. As-Sa'di draws out the other side of the sentence. If blame is lifted here, he says, that shows that entering the houses mentioned before without leave is forbidden and carries blame.",
            "bn": "তাবারী জুনাহ শব্দের অর্থ করেন গুনাহ ও বাধা। যে ঘরে কোনো বাসিন্দা নেই, সেখানে বিগাইরি ইস্তিআযান, মানে অনুমতি না চেয়ে ঢুকলে মানুষের উপর এর কোনোটাই নেই। 'অনুমতি না চেয়ে' কথাটা আয়াতে সরাসরি নেই, তাবারী ও বাগাভী দুজনেই তা যোগ করে অর্থ খুলে দেন। সা'দী দেখান বাক্যটির উল্টো পিঠ। এখানে গুনাহ তুলে নেওয়া হলো মানেই বোঝা গেল, আগে বলা ঘরগুলোতে বিনা অনুমতিতে ঢোকা হারাম, তাতে গুনাহ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Empty House Is Not Enough",
          "bn": "ঘর খালি হলেই হলো না"
        },
        "p": [
          {
            "en": "It would be easy to take this as a rule about any empty building. The verse just before it closes that reading. In 24:28 the visitor also finds no one inside, and still he may not enter until leave is given. Ibn Kathir explains that verse as a matter of other people's property, which its owner may open or keep closed as he wishes. An owner who has gone out is still the owner. So the word to weigh here is maskuna, lived in.",
            "bn": "মনে হতে পারে, যেকোনো খালি বাড়ির জন্যই বুঝি এ বিধান। ঠিক আগের আয়াতটিই সে পথ বন্ধ করে দেয়। ২৪:২৮ আয়াতেও আগন্তুক ভেতরে কাউকে পায় না, তবু অনুমতি না মেলা পর্যন্ত তার ঢোকা চলে না। ইবন কাসীর সেখানে বলেন, ব্যাপারটা অন্যের মালিকানার। মালিক চাইলে অনুমতি দেবেন, না চাইলে দেবেন না। মালিক বাইরে গেলেও ঘরটা তাঁরই থাকে। তাই এখানে আসল শব্দ হলো মাসকূনা, যেখানে মানুষ বাস করে।"
          },
          {
            "en": "At-Tabari marks these houses by two things they lack: residents, and known owners. The Muyassar puts it by purpose: houses not set aside for particular people to live in but for the use of whoever needs them, such as those given in charity for travellers on the road. Ibn Kathir gives a closer example, the house made ready for a guest. If the guest has some use there and was given leave the first time, he says, that is enough.",
            "bn": "তাবারী এসব ঘর চেনান দুটি জিনিসের অভাব দিয়ে: বাসিন্দা নেই, জানাশোনা কোনো মালিকও নেই। মুয়াসসার চেনায় উদ্দেশ্য দিয়ে: ঘরগুলো নির্দিষ্ট কারও থাকার জন্য নয়, যার দরকার তার কাজে লাগার জন্য, যেমন পথের মুসাফিরদের জন্য সদকা করা ঘর। ইবন কাসীর আরও কাছের একটি উদাহরণ দেন, মেহমানের জন্য তৈরি রাখা ঘর। সেখানে মেহমানের কোনো প্রয়োজন থাকলে আর প্রথমবার তাকে অনুমতি দেওয়া হয়ে থাকলে, তাঁর কথায়, সেটুকুই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Inn, Ruin, Shop or Tent",
          "bn": "সরাইখানা, ভাঙা ঘর, দোকান, তাঁবু"
        },
        "p": [
          {
            "en": "Which houses did the verse first have in view? Several early voices say the inns on the roads. At-Tabari reports this from Muhammad ibn al-Hanafiyya, from Qatadah, who calls them inns for people on journeys, and from Mujahid, who speaks of houses where travellers stop and no one lives. Mujahid also recalls a custom: on the Madinah road people used to leave pack-saddles and goods in houses with nobody in them, and it was made lawful for them to go in without asking.",
            "bn": "আয়াতটি প্রথমত কোন ঘরের কথা বলছে? প্রথম যুগের কয়েকজনের মতে, পথের সরাইখানা। তাবারী এ কথা বর্ণনা করেন মুহাম্মাদ ইবনুল হানাফিয়্যা থেকে। কাতাদা থেকেও করেন, যিনি বলেন এগুলো সফরকারীদের সরাইখানা। আর মুজাহিদ থেকে, যাঁর কথায় এসব ঘরে মুসাফিররা নামে, কিন্তু কেউ বাস করে না। মুজাহিদ একটি রেওয়াজের কথাও বলেন। মদিনার পথে লোকে জনশূন্য কিছু ঘরে উটের পালান আর মালপত্র রেখে যেত। বিনা অনুমতিতে সেখানে ঢোকা তাদের জন্য হালাল করা হলো।"
          },
          {
            "en": "Others point elsewhere. Ad-Dahhak speaks of houses that have no people of their own, on the roads and in ruins, where a traveller shelters in winter and summer. 'Ata' says ruins. Ibn Zayd and ash-Sha'bi say the shops of the markets. A second report from Ibn al-Hanafiyya names the houses of Makkah. Ibn Kathir relays through Malik, from Zayd ibn Aslam, that they are tents of hair.",
            "bn": "অন্যদের মত আলাদা। দাহহাক বলেন, যেসব ঘরের নিজস্ব কোনো বাসিন্দা নেই, পথের ধারের আর ভাঙাচোরা ঘর, শীতে-গ্রীষ্মে মুসাফির যেখানে মাথা গোঁজে। আতা বলেন, পরিত্যক্ত ভাঙা ঘর। ইবন যায়দ ও শা'বী বলেন, বাজারের দোকান। ইবনুল হানাফিয়্যা থেকে আরেকটি বর্ণনায় আছে মক্কার ঘরবাড়ির কথা। আর ইবন কাসীর মালিকের সূত্রে যায়দ ইবন আসলাম থেকে আনেন, এগুলো পশমের তাঁবু।"
          },
          {
            "en": "At-Tabari declines to pick a single place. Allah's words are general, he says, and take in every house without a resident in which we have some use. He sees no ground for singling out some of these over others: a house built by the road for passers-by, or a ruin whose people are gone. Al-Baghawi records the same breadth as the last view on his list, with no name attached. One item, though, at-Tabari leaves outside, and it is the shop.",
            "bn": "তাবারী কোনো একটি জায়গা বেছে নিতে রাজি নন। তাঁর কথায়, আল্লাহ এখানে ব্যাপকভাবে বলেছেন। বাসিন্দা নেই অথচ আমাদের কোনো প্রয়োজন আছে, এমন প্রতিটি ঘর এর মধ্যে পড়ে। কিছু ঘরকে আলাদা করে বাকিগুলো বাদ দেওয়ার কোনো কারণ তিনি দেখেন না। পথচারীদের জন্য পথে বানানো ঘর হোক, কিংবা যার বাসিন্দারা হারিয়ে গেছে এমন ভাঙা ঘর। বাগাভী তাঁর তালিকার শেষে একই রকম ব্যাপক মত আনেন, কারও নাম ছাড়া। তবে একটি জিনিস তাবারী বাইরে রাখেন, আর তা হলো দোকান।"
          }
        ]
      },
      {
        "h": {
          "en": "Does an Open Shop Say Come",
          "bn": "খোলা দোকান কি ডাকছে?"
        },
        "p": [
          {
            "en": "Ibn Zayd reads the verse as the traders' houses, the shops in the markets: people may enter them without asking, and the mata' in them is goods for everyone. Ash-Sha'bi, in al-Qurtubi, gives the reason. The traders brought their wares, set them out there and said to people, come. Ibrahim an-Nakha'i holds, in al-Baghawi, that market shops need no leave. Yet al-Baghawi adds that Ibn Sirin, on reaching a shop in the market, would say, 'Peace be upon you, may I enter?' and then go in.",
            "bn": "ইবন যায়দের মতে এখানে ব্যবসায়ীদের ঘর, মানে বাজারের দোকান বোঝানো হয়েছে। সেখানে অনুমতি না চেয়েই ঢোকা যায়, আর ভেতরের মাতা' হলো সব মানুষের জন্য রাখা পণ্য। কুরতুবীর উদ্ধৃতিতে শা'বী কারণটা বলেন: ব্যবসায়ীরা মাল এনে সেখানে সাজিয়েছে, তারপর লোকজনকে ডেকেছে, এসো। বাগাভীর বর্ণনায় ইবরাহীম নাখায়ীর মত, বাজারের দোকানে অনুমতি লাগে না। আবার বাগাভীই জানান, ইবন সীরীন বাজারের দোকানে এলে বলতেন, 'আসসালামু আলাইকুম, ভেতরে আসব?' তারপর ঢুকতেন।"
          },
          {
            "en": "At-Tabari answers at length. No one, he says, may enter the traders' houses without the leave of their owners. Someone may suppose that a trader who opens his shop and sits down for customers has thereby given leave; at-Tabari disagrees, for no one enters another's property without its owner's leave, unless driven by need or allowed by some cause. But if a trader is known to mean his open door as leave, whoever enters has entered by leave after all. A shop is also an occupied place, so for him the verse is not about it.",
            "bn": "তাবারী এর জবাব দেন বিস্তারিত। তাঁর কথায়, মালিকের অনুমতি ছাড়া ব্যবসায়ীর ঘরে কেউ ঢুকতে পারে না। কেউ ভাবতে পারে, দোকান খুলে খদ্দেরের জন্য বসা মানেই তো অনুমতি দেওয়া। তাবারী তা মানেন না। একান্ত প্রয়োজন বা ঢোকার কোনো বৈধ কারণ না থাকলে অন্যের সম্পত্তিতে মালিকের অনুমতি ছাড়া ঢোকা যায় না। তবে কোনো ব্যবসায়ী দরজা খোলা রাখাকে অনুমতি হিসেবেই ধরেন বলে জানা থাকলে, যে ঢুকল সে অনুমতি নিয়েই ঢুকল। তা ছাড়া দোকান তো জনশূন্যও নয়। তাই তাঁর মতে এ আয়াত দোকান নিয়ে নয়।"
          },
          {
            "en": "Ibn al-'Arabi, quoted by al-Qurtubi, also turns the shop reading away. The market houses, he says, are closed off because of people's property; by consensus they are not open to everyone who wishes to go in, and their owners are there to keep people back. So the commentaries stay divided: some hear an invitation in the open shop, others still ask for the owner's leave. Both are set down here as their holders gave them, not as a ruling for the reader.",
            "bn": "কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবীও দোকানের ব্যাখ্যাটি ফিরিয়ে দেন। তাঁর কথায়, বাজারের ঘরগুলোতে মানুষের মাল থাকে বলেই সেখানে ঢোকায় বাধা আছে। যে কেউ চাইলেই ঢুকতে পারবে, এমন নয়, আর এ ব্যাপারে সবাই একমত। মালিকেরা সেখানে থাকেনই লোক ঠেকানোর জন্য। কাজেই এ কিতাবগুলোতে দুটি মত পাশাপাশি আছে। এক পক্ষ খোলা দোকানে ডাক শোনে, অন্য পক্ষ তবু মালিকের অনুমতি চায়। যাঁর যে মত, এখানে তা-ই তুলে ধরা হলো, পাঠকের জন্য ফতোয়া হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Goods, or Any Good Use",
          "bn": "মালপত্র, নাকি যেকোনো উপকার"
        },
        "p": [
          {
            "en": "The verse adds a condition: fiha mata'un lakum, in them is mata' for you. Mujahid's report uses the word for goods left in such houses. Al-Qurtubi brings a wider sense from Jabir ibn Zayd. Mata' here does not mean baggage, he says, but any other need: a place where people stop by night or day, a ruin entered to relieve oneself, a house one goes to look at. Every benefit of this world is mata'. An-Nahhas called this a good explanation, in agreement with the language.",
            "bn": "আয়াতে একটি শর্ত আছে: ফীহা মাতাউল লাকুম, সেখানে তোমাদের মাতা' আছে। মুজাহিদের বর্ণনায় শব্দটি এসেছে এসব ঘরে রেখে যাওয়া মালপত্র বোঝাতে। কুরতুবী জাবির ইবন যায়দ থেকে আনেন আরও প্রশস্ত অর্থ। তিনি বলেন, এখানে মাতা' মানে সফরের সামান নয়, এর বাইরের যেকোনো প্রয়োজন। রাতে বা দিনে নামার জায়গা, হাজত সারতে ঢোকা ভাঙা ঘর, কিংবা দেখতে যাওয়া কোনো বাড়ি। দুনিয়ার সব উপকারই মাতা'। নাহহাসের মতে ব্যাখ্যাটি সুন্দর, আর ভাষার সঙ্গেও মেলে।"
          },
          {
            "en": "Al-Baghawi likewise glosses the word as benefit, and beside Qatadah's inns he spells it out: stopping there, sheltering one's goods, keeping off the heat and the cold. 'Ata' takes it as relieving oneself in the ruins. Ibn al-'Arabi preferred the sense that covers every use, and he pictured it. The student enters the school to seek knowledge, the lodger enters the inn, the customer enters the shop to buy, and each place is approached in its own way, by its own door.",
            "bn": "বাগাভীও শব্দটির অর্থ করেন উপকার। কাতাদার সরাইখানার কথায় তিনি তা খুলে বলেন: সেখানে নামা, মালপত্র রাখা, গরম আর ঠান্ডা থেকে বাঁচা। আতার মতে এর অর্থ ভাঙা ঘরে হাজত সারা। ইবনুল আরাবী পছন্দ করেন সেই অর্থ, যা সব রকম উপকারকে ধরে, আর তার একটা ছবিও আঁকেন। ছাত্র মাদরাসায় ঢোকে ইলমের খোঁজে, মুসাফির ঢোকে সরাইখানায় থাকতে, খদ্দের দোকানে ঢোকে কিনতে। প্রতিটি জায়গায় যেতে হয় তার নিজের নিয়মে, নিজের দরজা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Excepted, or a Separate Rule",
          "bn": "ব্যতিক্রম, নাকি আলাদা বিধান"
        },
        "p": [
          {
            "en": "How does this verse stand to 24:27? At-Tabari reports through Ibn Jurayj that Ibn 'Abbas (RA) recited the command not to enter other people's houses and said that it was then abrogated and an exception made, in the words of this verse. At-Tabari reports the same from 'Ikrimah, and Ibn Kathir adds al-Hasan al-Basri. On this view the first command reached every house that is not one's own, and this verse then took some of them out of it.",
            "bn": "২৪:২৭ আয়াতের সঙ্গে এ আয়াতের সম্পর্ক কী? তাবারী ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন। তিনি অন্যের ঘরে না ঢোকার হুকুমটি পড়লেন, তারপর বললেন, এরপর তা মানসূখ হয়েছে আর এ আয়াতের কথা দিয়ে ব্যতিক্রম করা হয়েছে। তাবারী ইকরিমা থেকেও একই কথা আনেন, ইবন কাসীর যোগ করেন হাসান বসরীর নাম। এ মতে প্রথম হুকুমটি নিজের ঘর ছাড়া সব ঘরকেই ধরেছিল, পরে এ আয়াত কিছু ঘরকে তা থেকে বের করে আনল।"
          },
          {
            "en": "At-Tabari himself disagrees. Nothing in this verse, he says, shows that it is an exception to the other. The first is Allah's ruling on houses that have residents and owners; the second is His ruling on houses with no residents and no known owners. Each speaks of something other than what its companion speaks of, and a thing is excepted only from its own kind.",
            "bn": "তাবারী নিজে এ মতের সঙ্গে একমত নন। তাঁর কথায়, এ আয়াত যে আগেরটির ব্যতিক্রম, এমন কোনো ইঙ্গিত এর মধ্যে নেই। প্রথমটি সেই ঘর নিয়ে আল্লাহর বিধান, যার বাসিন্দা আর মালিক আছে। দ্বিতীয়টি সেই ঘর নিয়ে, যার বাসিন্দা নেই, জানাশোনা মালিকও নেই। দুটির বিষয়ই আলাদা, আর ব্যতিক্রম তো হয় কেবল একই জাতের জিনিস থেকে।"
          },
          {
            "en": "As-Sa'di describes the link in his own way, as one of the Qur'an's wonderful precautions. The words 'do not enter houses other than your own' are general and cover every house a person does not own. So Allah brought out of them the houses that are not his, that hold his mata' and have no one living in them, and He dropped the blame for entering these. The commentators differ over how the verses are joined, but none of these views opens a lived-in home to someone who has not asked.",
            "bn": "সা'দী সম্পর্কটা বোঝান নিজের মতো করে। তাঁর চোখে এ হলো কুরআনের বিস্ময়কর সতর্কতার একটি। 'নিজের ঘর ছাড়া অন্য ঘরে ঢুকো না' কথাটি ব্যাপক, মানুষ যে ঘরের মালিক নয় তার সবই এতে পড়ে। তাই আল্লাহ সেখান থেকে বের করে আনলেন এমন ঘর, যা তার নয়, অথচ সেখানে তার মাতা' আছে আর কেউ বাস করে না। সেখানে ঢোকার গুনাহ তিনি তুলে নিলেন। আয়াতগুলো কীভাবে জোড়া, তা নিয়ে তাফসীরকারদের মত আলাদা। কিন্তু যে অনুমতি চায়নি, তার জন্য বসতঘর এর কোনো মতই খুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Reason Falls Away",
          "bn": "কারণ সরে গেলে বিধানও সরে"
        },
        "p": [
          {
            "en": "Why is leave not needed here? Al-Qurtubi answers from the purpose of asking. It exists for fear of uncovering what is private, and when the cause goes, the ruling goes with it. Al-Baghawi gives the same reason beside the unnamed view that all unlived-in houses are meant: asking came so that no one looks upon what should stay covered, and where that is not feared a person may go in. The hadith that ties asking leave to sight is quoted in the reflection on 24:27.",
            "bn": "এখানে অনুমতি লাগে না কেন? কুরতুবী উত্তর খোঁজেন অনুমতি চাওয়ার উদ্দেশ্যে। এ বিধান এসেছে মানুষের আড়াল খুলে যাওয়ার ভয় থেকে, আর কারণ না থাকলে বিধানও থাকে না। যে মতে সব জনশূন্য ঘরই উদ্দেশ্য, বাগাভী তার পাশে একই কারণ লেখেন। অনুমতি চাওয়া এসেছে যাতে ঢেকে রাখার জিনিসে কারও চোখ না পড়ে। সে ভয় যেখানে নেই, সেখানে ঢোকা যায়। অনুমতি চাওয়াকে দৃষ্টির সঙ্গে যে হাদিস জুড়ে দেয়, তা উদ্ধৃত আছে ২৪:২৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "At-Tabari sets out two purposes. Leave is sought to put the person inside at ease beforehand, so that no one bursts in on what he would not like to be seen, or it is sought so that an owner or resident may grant it. Where there is no owner whose leave is needed, and no resident to greet and set at ease, asking has no meaning. The Muyassar adds a plainer point: in such places, having to ask would be a hardship.",
            "bn": "তাবারী দুটি উদ্দেশ্যের কথা বলেন। অনুমতি চাওয়া হয় ভেতরের মানুষকে আগে থেকে স্বস্তি দেওয়ার জন্য, যাতে সে যা দেখাতে চায় না তার উপর কেউ হুট করে এসে না পড়ে। অথবা চাওয়া হয় যাতে মালিক বা বাসিন্দা অনুমতি দিতে পারেন। যেখানে অনুমতি নেওয়ার মতো মালিক নেই, সালাম দিয়ে স্বস্তি দেওয়ার মতো বাসিন্দাও নেই, সেখানে অনুমতি চাওয়ার কোনো মানে হয় না। মুয়াসসার আরও সোজা একটি কথা যোগ করে: এমন জায়গায় অনুমতি চাইতে হলে তা কষ্টকর হতো।"
          },
          {
            "en": "On the occasion of the verse, two of the commentaries read here carry a report. Al-Qurtubi's, introduced only by 'it is reported', concerns people who carried the asking of leave very far. The one in Ma'arif al-Qur'an, taken from Mazhari on the authority of Ibn Abi Hatim, concerns the halting places of travelling traders. Neither is graded there, so each is mentioned by its topic only and nothing is built on it. No commentary read here attaches a sound hadith to this verse itself.",
            "bn": "নাজিলের উপলক্ষ নিয়ে এখানে পড়া দুটি তাফসীরে একটি করে বর্ণনা আছে। কুরতুবী তাঁরটি আনেন শুধু 'বর্ণিত আছে' বলে। তার বিষয় এমন কিছু মানুষ, যাঁরা অনুমতি চাওয়াকে অনেক দূর পর্যন্ত নিয়ে গিয়েছিলেন। মাআরিফুল কুরআনেরটি মাযহারীর বরাতে ইবন আবী হাতিম থেকে নেওয়া, তার বিষয় সফররত ব্যবসায়ীদের পথের বিশ্রামস্থল। সেখানে কোনোটিরই মান বলা নেই, তাই এখানে শুধু বিষয়টুকু উল্লেখ করা হলো, এগুলোর উপর কিছু দাঁড় করানো হলো না। এখানে পড়া কোনো তাফসীরই খোদ এ আয়াতের সঙ্গে কোনো সহীহ হাদিস জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Shared Places and Their Limits",
          "bn": "সবার জায়গা, তবু সীমা আছে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an carries the verse to places built for common use, among them inns, mosques, schools, hospitals, railway stations and airports. It adds that whatever conditions their owners or managers set for entry must be kept, and that rooms reserved there for staff do not count as uninhabited houses and are not entered without permission.",
            "bn": "মাআরিফুল কুরআন আয়াতটিকে নিয়ে যায় সবার ব্যবহারের জন্য বানানো জায়গায়: মুসাফিরখানা, মসজিদ, মাদরাসা, হাসপাতাল, রেলস্টেশন, বিমানবন্দর। সেখানে এ-ও আছে যে মালিক বা কর্তৃপক্ষ ঢোকার যে শর্ত দেয় তা মানতে হবে, আর কর্মীদের জন্য আলাদা রাখা কামরা জনশূন্য ঘরের মধ্যে পড়ে না, সেখানে বিনা অনুমতিতে ঢোকা যায় না।"
          },
          {
            "en": "The verse should not be stretched past its words. It speaks of places where no one lives and where a person has a rightful use. It gives no licence to enter, occupy or take anything from a home whose people are away, displaced or unable to defend it, and it licenses nothing against any living person or community.",
            "bn": "আয়াতের কথাকে তার শব্দের চেয়ে দূরে টেনে নেওয়া ঠিক নয়। এখানে বলা হচ্ছে এমন জায়গার কথা, যেখানে কেউ বাস করে না আর মানুষের বৈধ প্রয়োজন আছে। যে ঘরের মানুষ বাইরে গেছে, উচ্ছেদ হয়েছে বা ঘর রক্ষা করতে পারছে না, সেখানে ঢোকার, দখল করার বা কিছু নেওয়ার কোনো অনুমতি এ আয়াত দেয় না। জীবিত কোনো মানুষ বা গোষ্ঠীর বিরুদ্ধে কোনো কিছুর ছাড়পত্রও এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Doorway Cannot See",
          "bn": "দরজা যা দেখতে পায় না"
        },
        "p": [
          {
            "en": "The verse closes: wa-llahu ya'lamu ma tubduna wa-ma taktumun, and Allah knows what you show and what you hide. At-Tabari ties both halves to the doorway. What you show is the asking on your tongues when you seek leave of people in lived-in houses. What you hide is what you hold in your chests as you do it: whether you mean by it to obey Allah and keep to His command, or something else. The same polite words can carry either.",
            "bn": "আয়াতের শেষ কথা: ওয়াল্লাহু ইয়া'লামু মা তুবদূনা ওয়ামা তাকতুমূন, আল্লাহ জানেন তোমরা যা দেখাও আর যা লুকাও। তাবারী দুটি অংশকেই দরজার সঙ্গে বাঁধেন। যা দেখাও, তা হলো বসতঘরের লোকদের কাছে অনুমতি চাওয়ার সময় মুখের কথা। যা লুকাও, তা হলো সে সময় বুকের ভেতরের নিয়ত। উদ্দেশ্য কি আল্লাহর আনুগত্য আর তাঁর হুকুম মেনে চলা, নাকি অন্য কিছু? একই ভদ্র কথার পেছনে দুটোর যেকোনোটাই থাকতে পারে।"
          },
          {
            "en": "As-Sa'di reads the words more broadly, as your open and hidden states, and he adds a reason for the ease. Allah knew what is good for you, and so He laid down for you the rulings you need. Set beside at-Tabari's reading, the close holds both comfort and a question. He made the way in easy, and He knows why I took it. The next verse, 24:30, turns from the feet that enter to the eyes that look.",
            "bn": "সা'দী কথাটিকে আরও প্রশস্ত করে পড়েন: তোমাদের প্রকাশ্য আর গোপন সব অবস্থা। সহজ করার কারণও তিনি যোগ করেন। তোমাদের কীসে ভালো, আল্লাহ তা জানেন, তাই তোমাদের যে বিধান দরকার তা-ই দিয়েছেন। তাবারীর ব্যাখ্যার পাশে রাখলে শেষ কথাটিতে সান্ত্বনাও মেলে, প্রশ্নও জাগে। ঢোকার পথ তিনি সহজ করেছেন, আর কেন সে পথে গেলাম তা-ও তিনি জানেন। পরের আয়াত ২৪:৩০ পায়ের কথা ছেড়ে চোখের কথায় যায়।"
          }
        ]
      }
    ]
  },
  "24:30": {
    "sections": [
      {
        "h": {
          "en": "From the Doorway to the Eye",
          "bn": "দরজা পেরিয়ে চোখের কাছে"
        },
        "p": [
          {
            "en": "Qul lil-mu'minina yaghuddu min absarihim wa-yahfazu furujahum: tell the believing men to lower some of their gaze and guard their private parts. The verses just before it, 24:27 to 24:29, taught the believers to seek leave and give salam before entering another's house. Al-Qurtubi names the link: having spoken of covering, Allah joined to it what belongs with it, the matter of looking. A wall keeps out the body; this verse reaches the eye that might still look in.",
            "bn": "কুল লিল-মু'মিনীনা ইয়াগুদ্দু মিন আবসারিহিম ওয়া ইয়াহফাযু ফুরূজাহুম: মু'মিন পুরুষদের বলুন, তারা যেন দৃষ্টির কিছু অংশ নামিয়ে রাখে আর লজ্জাস্থান হেফাজত করে। ঠিক আগের আয়াতগুলো, ২৪:২৭ থেকে ২৪:২৯, শিখিয়েছে অন্যের ঘরে ঢোকার আগে অনুমতি চাইতে আর সালাম দিতে। দুইয়ের যোগসূত্র কুরতুবী নিজেই বলে দেন। আড়ালের কথা বলার পর আল্লাহ তার সঙ্গে জুড়ে দিলেন যা তার সঙ্গেই থাকে, অর্থাৎ দেখার বিষয়টি। দেয়াল শরীরকে বাইরে রাখে। কিন্তু চোখ তবু ভেতরে উঁকি দিতে পারে, আর এ আয়াত পৌঁছে যায় সেই চোখ পর্যন্ত।"
          },
          {
            "en": "At-Tabari reads the opening as Allah speaking to His Prophet ﷺ: say to those who believe in Allah and in you, O Muhammad. As-Sa'di notices whom the command assumes, people carrying a faith that holds them back from whatever would damage it. The verse also keeps its own order. The men are addressed first, in a verse of their own, and only in 24:31 does the same pair of commands reach the women. What follows here stays with the men's verse.",
            "bn": "তাবারীর ব্যাখ্যায় শুরুর কথাটি আল্লাহর পক্ষ থেকে তাঁর নবী ﷺ-কে বলা: হে মুহাম্মাদ, যারা আল্লাহর উপর ও আপনার উপর ঈমান এনেছে, তাদের বলুন। সা'দী খেয়াল করেন, আদেশটি কাদের ধরে নিয়ে দেওয়া। তারা এমন মানুষ, যাদের ঈমানই তাদের আটকে রাখে ঈমানের ক্ষতি করে এমন সব কিছু থেকে। আয়াতের নিজস্ব একটা ক্রমও আছে। প্রথমে পুরুষদের ডাকা হয়েছে, তাদের নিজেদের আলাদা আয়াতে। একই জোড়া আদেশ নারীদের কাছে পৌঁছায় তার পরে, ২৪:৩১ আয়াতে। এখানের আলোচনা পুরুষদের এই আয়াতেই সীমিত থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lowered Rather Than Shut",
          "bn": "নামানো চোখ, বোজা চোখ নয়"
        },
        "p": [
          {
            "en": "The verb is ghadda, to lower or to lessen. Al-Qurtubi gives its forms, ghadda basarahu yaghudduhu ghaddan, and cites two lines of poetry. In one, a poet tells a rival to lower his eyes, for he is only of Numayr. In the other, 'Antara says that he lowers his eyes whenever his neighbour's wife appears, until her own dwelling hides her from view. The word was at home in the poets' Arabic, for humbled pride and for honour alike.",
            "bn": "ক্রিয়াটি গাদ্দা, যার মানে নামানো বা কমিয়ে আনা। কুরতুবী এর রূপগুলো দেখান, গাদ্দা বাসারাহু ইয়াগুদ্দুহু গাদ্দান, আর দুটি কবিতার চরণ আনেন। একটিতে এক কবি প্রতিপক্ষকে বলছেন চোখ নামাতে, কারণ সে তো নুমায়র গোত্রেরই লোক। অন্যটিতে কবি আনতারা বলছেন, প্রতিবেশীর স্ত্রী সামনে এলে তিনি চোখ নামিয়ে নেন, যতক্ষণ না তার নিজের ঘর তাকে আড়াল করে। অর্থাৎ কবিদের আরবিতে শব্দটি আগে থেকেই চেনা ছিল। কখনো তা ভাঙা অহংকারের চিহ্ন, কখনো সম্মানের।"
          },
          {
            "en": "Ma'arif al-Qur'an cites ar-Raghib that ghadd means to bring down or lower, and, following Ibn Kathir, explains lowering the eyes as turning them from what the Shari'ah forbids a person to see. Al-Qurtubi adds that the verse never names what the gaze is lowered from, nor what the private parts are guarded from. Custom makes it known, he says, and what is meant is the forbidden, not the permitted. Sight itself is not under suspicion here; only its misuse is.",
            "bn": "মাআরিফুল কুরআন রাগিবের সূত্রে বলে, গাদ্দ মানে নিচে নামানো। আর ইবন কাসীরকে অনুসরণ করে ব্যাখ্যা দেয়: চোখ নামানো মানে শরীয়ত যা দেখতে নিষেধ করেছে, তা থেকে চোখ ফিরিয়ে নেওয়া। কুরতুবী আরেকটি কথা যোগ করেন। কী থেকে দৃষ্টি নামাতে হবে, কী থেকে লজ্জাস্থান রক্ষা করতে হবে, আয়াত তার নাম বলেনি। তাঁর মতে প্রচলিত বোঝাপড়া থেকেই তা জানা যায়, আর উদ্দেশ্য হারাম জিনিস, হালাল নয়। তাই দেখা জিনিসটা এখানে সন্দেহের পাত্র নয়। সন্দেহ শুধু তার অপব্যবহার নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Small Particle, Three Readings",
          "bn": "ছোট্ট এক অব্যয়, তিন পাঠ"
        },
        "p": [
          {
            "en": "Then the small word min, in min absarihim. Al-Qurtubi sets out three readings. Some called it redundant, as in 69:47, fa-ma minkum min ahadin 'anhu hajizin. Others took it as partitive, some of their gaze, because some looking is permitted. A third reading takes ghadd itself as lessening, as when it is said that a man lowered another's standing: sight not allowed its full work is reduced, and min simply belongs to the verb, neither partitive nor redundant.",
            "bn": "তারপর ছোট্ট শব্দ মিন, মিন আবসারিহিম কথাটিতে। কুরতুবী তিনটি পাঠ তুলে ধরেন। কেউ বলেছেন এটি অতিরিক্ত, যেমন ৬৯:৪৭ আয়াতে ফামা মিনকুম মিন আহাদিন আনহু হাজিযীন। কেউ ধরেছেন আংশিক অর্থে, অর্থাৎ দৃষ্টির কিছু অংশ, কারণ কিছু দেখা তো বৈধ। তৃতীয় মত বলে, গাদ্দ শব্দটিই কমানোর অর্থ দেয়, যেমন বলা হয় অমুক অমুকের মর্যাদা নামিয়ে দিল। যে দৃষ্টিকে পুরো কাজ করতে দেওয়া হয় না, সে কমে যায়। তখন মিন কেবল ক্রিয়ার সঙ্গে লেগে থাকা অব্যয়, আংশিকও নয়, অতিরিক্তও নয়।"
          },
          {
            "en": "Al-Baghawi records the redundant and the retained readings, and explains why min stands: the believers are not commanded to lower their gaze from everything, since there is no duty to look away from what is lawful to see; they are commanded to look away from what is not. At-Tabari relays from Ibn Zayd a plainer argument. When a man sees what is not lawful for him, he lowers his gaze from it, and no one can lower his entire gaze; that is why Allah said min absarihim.",
            "bn": "বাগাভী অতিরিক্ত আর বহাল, দুই মতই উল্লেখ করেন, আর মিন কেন বহাল তার কারণ দেন। মু'মিনদের সব কিছু থেকে চোখ নামাতে বলা হয়নি, কারণ যা দেখা হালাল তা থেকে চোখ সরানো ফরজ নয়। তাদের বলা হয়েছে যা হালাল নয় তা থেকে চোখ সরাতে। তাবারী ইবন যায়দ থেকে আরও সহজ একটি যুক্তি আনেন। মানুষ যখন এমন কিছু দেখে যা তার জন্য হালাল নয়, তখন সে দৃষ্টি নামিয়ে নেয়। পুরো দৃষ্টি নামিয়ে রাখা তো কারও পক্ষেই সম্ভব নয়। সে কারণেই আল্লাহ বলেছেন মিন আবসারিহিম।"
          },
          {
            "en": "As-Sa'di draws a contrast inside the verse itself. The private parts are to be guarded with no qualifying word, he says, while for the eyes Allah brought the particle of partition, because looking is allowed in some situations of need; he names the witness, the worker and the man seeking a marriage. Al-Qurtubi reaches the matter from another side: the first, unchosen glance lies outside one's control, so partition was needed for the eye, and not for the private parts, which are within it.",
            "bn": "সা'দী আয়াতের ভেতরেই একটা তফাত দেখান। তাঁর কথায়, লজ্জাস্থান হেফাজতের আদেশ এসেছে কোনো শর্ত ছাড়া। কিন্তু চোখের বেলায় আল্লাহ আংশিকতার অব্যয় এনেছেন, কারণ প্রয়োজনের কিছু অবস্থায় দেখা বৈধ। উদাহরণ হিসেবে তিনি সাক্ষী, কর্মচারী আর বিয়ের প্রস্তাবদাতার কথা বলেন। কুরতুবী অন্য দিক থেকে একই জায়গায় পৌঁছান। প্রথম যে নজর অনিচ্ছায় পড়ে, তা মানুষের নিয়ন্ত্রণের বাইরে। তাই চোখের বেলায় আংশিকতার দরকার হয়েছে। লজ্জাস্থানের বেলায় হয়নি, কারণ তা মানুষের নিয়ন্ত্রণেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Glance Comes Unbidden",
          "bn": "অনিচ্ছায় নজর পড়ে গেলে"
        },
        "p": [
          {
            "en": "Ibn Kathir, al-Qurtubi and al-Baghawi all bring the same report here. Sahih Muslim (2159) records it from Jarir ibn 'Abdullah: \"I asked the Messenger of Allah ﷺ about the sudden glance, and he commanded me to turn my eyes away.\" At-Tirmidhi records it as well (2776) and grades it hasan sahih. Al-Qurtubi reads it as support for the partitive reading: the first glance is not chosen, so no one is charged with it; what the believer owns is what he does next.",
            "bn": "ইবন কাসীর, কুরতুবী ও বাগাভী তিনজনই এখানে একই বর্ণনা আনেন। সহীহ মুসলিম (২১৫৯) তা উদ্ধৃত করেছে জারীর ইবন আবদুল্লাহ (রাঃ) থেকে: \"আমি রাসূলুল্লাহ ﷺ-কে হঠাৎ পড়ে যাওয়া দৃষ্টি সম্পর্কে জিজ্ঞেস করলাম। তিনি আমাকে আদেশ দিলেন, আমি যেন আমার চোখ ফিরিয়ে নিই।\" তিরমিযীও বর্ণনাটি এনেছেন (২৭৭৬) এবং একে হাসান সহীহ বলেছেন। কুরতুবী একে আংশিক পাঠের সমর্থন হিসেবে পড়েন। প্রথম নজর কেউ বেছে নেয় না, তাই তার দায়ও কারও উপর চাপে না। মু'মিনের দায় শুধু তার পরের কাজটুকুর।"
          },
          {
            "en": "Ibn Kathir puts the instruction in his own words: if the eye falls by chance on what is forbidden, without intent, let it be turned away quickly. Turning, he notes, is the broader word, since it may be towards the ground or in some other direction. Nothing dramatic is asked. The eye that was taken by surprise is not blamed; it is only asked not to let the surprise settle into a stare.",
            "bn": "ইবন কাসীর নির্দেশটি নিজের ভাষায় বলেন: ইচ্ছা ছাড়া হঠাৎ যদি হারাম কিছুর উপর চোখ পড়ে যায়, তবে দ্রুত তা ফিরিয়ে নিতে হবে। তিনি খেয়াল করান, ফিরিয়ে নেওয়া কথাটির পরিসর বড়। চোখ মাটির দিকেও যেতে পারে, অন্য কোনো দিকেও। এখানে নাটকীয় কিছু চাওয়া হয়নি। যে চোখ অপ্রস্তুত অবস্থায় কিছু দেখে ফেলেছে, তাকে দোষ দেওয়া হয় না। তাকে শুধু বলা হয়, সেই আচমকা দেখাটা যেন একদৃষ্টে তাকিয়ে থাকায় না গড়ায়।"
          },
          {
            "en": "A second narration states the same thought from the other end. Sunan Abu Dawud (2149) records from Buraydah that the Prophet ﷺ said to 'Ali: \"O 'Ali, do not follow a glance with a glance, for the first is yours, and the second is not yours.\" Abu Dawud gives no grading in the text read for it. At-Tirmidhi (2777) relays it through the same narrator, Sharik, and calls it hasan gharib, known only through Sharik, so it rests on a single line of transmission.",
            "bn": "দ্বিতীয় একটি বর্ণনা একই কথা বলে উল্টো দিক থেকে। সুনান আবু দাউদ (২১৪৯) বুরায়দা (রাঃ) থেকে উদ্ধৃত করেছে, নবী ﷺ আলী (রাঃ)-কে বললেন: \"হে আলী, এক দৃষ্টির পেছনে আরেক দৃষ্টি দিয়ো না। প্রথমটি তোমার জন্য, দ্বিতীয়টি তোমার জন্য নয়।\" যে পাঠ থেকে বর্ণনাটি নেওয়া, সেখানে আবু দাউদ কোনো মান উল্লেখ করেননি। তিরমিযী (২৭৭৭) একই বর্ণনাকারী শারীকের সূত্রে এটি এনে একে হাসান গরীব বলেছেন, আর জানিয়েছেন যে শারীকের সূত্র ছাড়া এটি তাঁর জানা নেই। অর্থাৎ বর্ণনাটি দাঁড়িয়ে আছে একটিমাত্র সূত্রধারায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarded From What, From Whom",
          "bn": "কী থেকে, কার চোখ থেকে"
        },
        "p": [
          {
            "en": "Wa-yahfazu furujahum: and guard their private parts. From what? At-Tabari relays from Abu l-'Aliya that every guarding of the private parts mentioned in the Qur'an means guarding from zina, except here and in the women's verse after it, where it means covering. At-Tabari makes this his own reading: that they keep them from being seen by anyone for whom seeing them is not lawful, by wearing what covers them. Al-Baghawi records the same words of Abu l-'Aliya.",
            "bn": "ওয়া ইয়াহফাযু ফুরূজাহুম: আর তারা যেন লজ্জাস্থান হেফাজত করে। কিন্তু কী থেকে? তাবারী আবুল আলিয়া থেকে বর্ণনা করেন, কুরআনে যেখানেই লজ্জাস্থান হেফাজতের কথা এসেছে, সেখানে অর্থ যিনা থেকে বাঁচা। ব্যতিক্রম শুধু এই আয়াত আর এর পরের নারীদের আয়াত। এ দুই জায়গায় অর্থ ঢেকে রাখা। তাবারী এটিকেই নিজের ব্যাখ্যা হিসেবে নেন। তাঁর কথায়, যার জন্য দেখা হালাল নয়, সে যেন তা দেখতে না পায়, আর সেজন্য এমন পোশাক পরতে হবে যা তা ঢেকে রাখে। বাগাভীও আবুল আলিয়ার একই কথা উল্লেখ করেন।"
          },
          {
            "en": "Others widen it. Ibn Kathir says guarding the private parts is sometimes keeping them from zina, as in 70:29 and 70:30, and sometimes keeping them from being looked at. Al-Qurtubi records both views, covering and zina, and then gives his own judgement: the correct view is that all of it is meant, since the wording is general. As-Sa'di and the Muyassar likewise join the two senses. Two positions stand, and the article leaves them standing.",
            "bn": "অন্যরা অর্থটি আরও বিস্তৃত করেন। ইবন কাসীর বলেন, লজ্জাস্থান হেফাজত কখনো মানে যিনা থেকে বাঁচানো, যেমন ৭০:২৯ ও ৭০:৩০ আয়াতে। আবার কখনো মানে অন্যের দৃষ্টি থেকে আড়াল রাখা। কুরতুবী ঢেকে রাখা আর যিনা, দুটি মতই উল্লেখ করে নিজের রায় দেন: সঠিক কথা হলো দুটিই উদ্দেশ্য, কারণ শব্দটি ব্যাপক। সা'দী ও মুয়াসসারও দুই অর্থ একসঙ্গে ধরেন। এভাবে দুটি অবস্থান পাশাপাশি থেকে যায়, আর এ লেখা তাদের কোনোটিকে বাতিল করে না।"
          },
          {
            "en": "The second sense has its own hadith, which Ibn Kathir and al-Qurtubi bring. Jami' at-Tirmidhi (2769) records from Bahz ibn Hakim, from his father, from his grandfather: \"I said: O Messenger of Allah, our 'awrah, what of it must we cover and what may we leave? He said: Guard your 'awrah except from your wife or what your right hand possesses. He said: What of a man with another man? He said: If you are able that no one sees it, then do so. I said: And a man when he is alone? He said: Then Allah is more deserving that one be shy before Him.\" At-Tirmidhi grades it hasan.",
            "bn": "দ্বিতীয় অর্থের পক্ষে একটি হাদীস আছে, যা ইবন কাসীর ও কুরতুবী দুজনেই আনেন। জামে তিরমিযী (২৭৬৯) বাহয ইবন হাকীম থেকে, তিনি তাঁর পিতা থেকে, তিনি তাঁর দাদা থেকে বর্ণনা করেন: \"আমি বললাম, হে আল্লাহর রাসূল, আমাদের সতরের কতটুকু ঢাকতে হবে আর কতটুকু ছাড়া যায়? তিনি বললেন: তোমার স্ত্রী অথবা তোমার ডান হাতের মালিকানাধীন দাসী ছাড়া সবার থেকে তোমার সতর হেফাজত করো। তিনি বললেন: পুরুষ যদি আরেক পুরুষের সঙ্গে থাকে? তিনি বললেন: যদি পারো যে কেউ তা না দেখুক, তবে তা-ই করো। আমি বললাম: আর মানুষ যখন একা থাকে? তিনি বললেন: তাহলে আল্লাহই বেশি হকদার যে তাঁকে লজ্জা করা হবে।\" তিরমিযী একে হাসান বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Look Leads",
          "bn": "তাকানো যেখানে নিয়ে যায়"
        },
        "p": [
          {
            "en": "Why join the eye and the private parts in one sentence? Ibn Kathir answers that looking draws the heart towards corruption, so Allah commanded the guarding of the private parts just as He commanded the guarding of the eyes that lead to it. He quotes some early scholars: the look is a poisoned arrow into the heart. He relays from 'Abida that every act of disobedience to Allah is a major sin, and that Allah has named both ends here. Ma'arif al-Qur'an explains those ends: the first step is the look cast with a bad motive, the last is zina, and whatever lies between them is included by implication.",
            "bn": "চোখ আর লজ্জাস্থানকে একই বাক্যে জোড়া হলো কেন? ইবন কাসীরের উত্তর: দেখা অন্তরকে বিপর্যয়ের দিকে টেনে নেয়। তাই আল্লাহ লজ্জাস্থান হেফাজতের আদেশ দিয়েছেন, ঠিক যেমন আদেশ দিয়েছেন সেই চোখ হেফাজতের, যা ওদিকে নিয়ে যায়। তিনি পূর্বসূরিদের কারও কারও কথা উদ্ধৃত করেন: দৃষ্টি অন্তরের দিকে ছোড়া বিষমাখা তীর। আবীদা থেকে তিনি আরও বর্ণনা করেন, আল্লাহর প্রতিটি নাফরমানিই কবীরা গুনাহ, আর এখানে আল্লাহ দুই প্রান্তেরই নাম নিয়েছেন। মাআরিফুল কুরআন প্রান্ত দুটি খুলে বলে। প্রথম ধাপ মন্দ উদ্দেশ্যে তাকানো, শেষ ধাপ যিনা। মাঝখানে যা কিছু পড়ে, সবই এর আওতায় চলে আসে।"
          },
          {
            "en": "Ibn Kathir supports the link with a narration that Sahih Muslim (2657) records, here in Muslim's wording through Ibn 'Abbas from Abu Hurayrah: \"Allah has written for the son of Adam his share of zina, which he will reach without fail. The zina of the eyes is looking, and the zina of the tongue is speaking; the self wishes and desires, and the private part confirms that or denies it.\" It is a general narration, not attached to this verse, but it shows why a single sentence can hold both the eye and the body.",
            "bn": "এই সম্পর্কের পক্ষে ইবন কাসীর একটি বর্ণনা আনেন, যা সহীহ মুসলিম (২৬৫৭) উদ্ধৃত করেছে। এখানে মুসলিমের শব্দে, ইবন আব্বাস (রাঃ)-এর সূত্রে আবু হুরায়রা (রাঃ) থেকে: \"আল্লাহ আদম সন্তানের জন্য যিনার অংশ লিখে রেখেছেন, যা সে অবশ্যই পেয়ে যাবে। চোখের যিনা দেখা, জিহ্বার যিনা কথা বলা। মন কামনা করে, আকাঙ্ক্ষা করে, আর লজ্জাস্থান তা সত্য করে অথবা মিথ্যা করে দেয়।\" এটি সাধারণ বর্ণনা, এই আয়াতের সঙ্গে সরাসরি যুক্ত নয়। তবু তা দেখায়, একটি বাক্যে চোখ আর শরীর কেন একসঙ্গে আসতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Purer, and Made to Grow",
          "bn": "পবিত্রতা, সঙ্গে বৃদ্ধিও"
        },
        "p": [
          {
            "en": "Dhalika azka lahum: that is purer for them. At-Tabari explains that lowering the gaze from what may not be looked at, and keeping the private parts from appearing to onlookers, is purer for them with Allah and better. For Ibn Kathir it is purer for their hearts and cleaner for their religion, and he adds a saying without naming its author: whoever guards his sight, Allah gives him light in his insight, or, in another wording, in his heart. Al-Qurtubi has it purer in religion and further from people's stains.",
            "bn": "যালিকা আযকা লাহুম: এটাই তাদের জন্য বেশি পবিত্র। তাবারী বুঝিয়ে বলেন, যা দেখা যায় না তা থেকে চোখ নামিয়ে রাখা, আর লজ্জাস্থানকে দর্শকের চোখে প্রকাশ পেতে না দেওয়া, আল্লাহর কাছে তাদের জন্য বেশি পবিত্র ও উত্তম। ইবন কাসীরের কাছে এটি অন্তরের জন্য বেশি পবিত্র, দ্বীনের জন্য বেশি নির্মল। তিনি বক্তার নাম না বলে একটি কথাও জুড়ে দেন: যে নিজের দৃষ্টি হেফাজত করে, আল্লাহ তার অন্তর্দৃষ্টিতে আলো দেন। অন্য এক ভাষ্যে, তার অন্তরে। কুরতুবীর ভাষায়, এটি দ্বীনের দিক থেকে বেশি পবিত্র, আর মানুষের মলিনতা থেকে বেশি দূরে।"
          },
          {
            "en": "As-Sa'di hears growth in azka as well as purity: purer, better, and more increasing for their deeds, because they left the forbidden thing the self craved, and whoever lowers his gaze from the forbidden, Allah lights up his insight. He asks why Allah called it guarding. A guarded thing stays safe only if its keeper watches over it; so too the eye and the private parts, which, left unwatched, lead a servant into trials. Ibn Kathir says of several narrations on the reward of lowering the gaze that their chains contain weakness, so none is relied on here.",
            "bn": "সা'দী আযকা শব্দে পবিত্রতার পাশাপাশি বৃদ্ধির অর্থও শোনেন। অর্থাৎ বেশি পবিত্র, বেশি উত্তম, আর আমলের জন্য বেশি বর্ধনশীল। কারণ মন যে হারামের দিকে টানছিল, তারা তা ছেড়ে দিয়েছে। আর যে হারাম থেকে চোখ নামায়, আল্লাহ তার অন্তর্দৃষ্টি আলোকিত করেন। আল্লাহ একে হেফাজত কেন বললেন, সে প্রশ্নও তিনি তোলেন। রক্ষক যদি পাহারা না দেয়, তবে কোনো রক্ষিত জিনিস নিরাপদ থাকে না। চোখ ও লজ্জাস্থানও তেমনি, পাহারা ছাড়া থাকলে বান্দাকে বিপদে ফেলে। দৃষ্টি নামানোর পুরস্কার নিয়ে কয়েকটি বর্ণনার ব্যাপারে ইবন কাসীর বলেন, সেগুলোর সনদে দুর্বলতা আছে। তাই এখানে সেগুলোর কোনোটির উপর ভর করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the One Who Knows",
          "bn": "যিনি সব খবর রাখেন"
        },
        "p": [
          {
            "en": "Inna-llaha khabirun bima yasna'un: Allah is fully aware of what they do. Ibn Kathir sets it beside 40:19: He knows the treachery of the eyes and what the breasts conceal. At-Tabari reads it as Allah's knowledge of how people carry out His command to lower their gaze and keep themselves covered. Al-Qurtubi hears in it a warning; as-Sa'di, a reminder of His knowledge so that they strive to guard themselves. A glance is among the most private of deeds, and the verse closes on the One from whom it is never private.",
            "bn": "ইন্নাল্লাহা খাবীরুন বিমা ইয়াসনাউন: তারা যা করে, আল্লাহ সে বিষয়ে পুরোপুরি অবগত। ইবন কাসীর একে রাখেন ৪০:১৯ আয়াতের পাশে: তিনি চোখের খেয়ানত জানেন, আর অন্তর যা লুকায় তা-ও। তাবারীর ব্যাখ্যায়, দৃষ্টি নামানো আর নিজেকে ঢেকে রাখার আদেশ মানুষ কীভাবে পালন করে, আল্লাহ তা জানেন। কুরতুবী এতে সতর্কবাণী শোনেন। সা'দী শোনেন তাঁর জ্ঞানের কথা মনে করিয়ে দেওয়া, যাতে মানুষ নিজেকে রক্ষার চেষ্টা করে। একটা নজর মানুষের সবচেয়ে গোপন কাজগুলোর একটি। আর আয়াত শেষ হয় তাঁর নামে, যাঁর কাছে তা কখনো গোপন নয়।"
          },
          {
            "en": "Lowering the gaze also belongs to public life. Sahih al-Bukhari (6229) records from Abu Sa'id al-Khudri that the Prophet ﷺ said: \"Beware of sitting in the roads.\" They said, \"O Messenger of Allah, we cannot do without our sitting places, where we talk.\" He said, \"If you insist on sitting, then give the road its right.\" They asked, \"And what is the right of the road, O Messenger of Allah?\" He said, \"Lowering the gaze, holding back harm, returning the greeting, and enjoining good and forbidding evil.\" Ibn Kathir and al-Qurtubi bring it here, though it is not attached to this verse.",
            "bn": "দৃষ্টি নামানো জনজীবনেরও অংশ। সহীহ বুখারী (৬২২৯) আবু সাঈদ খুদরী (রাঃ) থেকে উদ্ধৃত করেছে, নবী ﷺ বললেন: \"রাস্তায় বসা থেকে সাবধান থেকো।\" তাঁরা বললেন: \"হে আল্লাহর রাসূল, আমাদের বসার জায়গা ছাড়া চলে না, সেখানে আমরা কথাবার্তা বলি।\" তিনি বললেন: \"বসতেই যদি চাও, তবে রাস্তাকে তার হক দাও।\" তাঁরা জিজ্ঞেস করলেন: \"হে আল্লাহর রাসূল, রাস্তার হক কী?\" তিনি বললেন: \"দৃষ্টি নামিয়ে রাখা, কষ্ট দেওয়া থেকে বিরত থাকা, সালামের জবাব দেওয়া, আর সৎকাজের আদেশ ও অসৎকাজে নিষেধ করা।\" ইবন কাসীর ও কুরতুবী এখানে বর্ণনাটি আনেন, যদিও তা এই আয়াতের সঙ্গে সরাসরি যুক্ত নয়।"
          },
          {
            "en": "The verse speaks to each believing man about his own eyes and his own body. It gives no one licence to police, shame or harm anyone, and no right to watch the eyes of others. Al-Qurtubi relays through al-Awza'i that a man named Ghazwan looked at a girl who had uncovered herself, then struck his own eye. Abu Musa al-Ash'ari told him: you have wronged your eye; ask Allah's forgiveness and repent, for it has the first glance and answers for what came after. Even towards oneself, the answer was repentance, not injury.",
            "bn": "আয়াতটি প্রত্যেক মু'মিন পুরুষকে তার নিজের চোখ আর নিজের শরীর নিয়ে বলে। কাউকে পাহারা দেওয়ার, লজ্জা দেওয়ার বা ক্ষতি করার কোনো অনুমতি এটি কাউকে দেয় না। অন্যের চোখের উপর নজরদারি করার অধিকারও দেয় না। কুরতুবী আওযায়ীর সূত্রে বর্ণনা করেন, গাযওয়ান নামে এক ব্যক্তি এক মেয়ের দিকে তাকিয়েছিলেন, যে নিজের শরীর অনাবৃত করেছিল। তারপর তিনি নিজের চোখেই আঘাত করেন। আবু মূসা আশআরী (রাঃ) তাঁকে বললেন: তুমি তোমার চোখের উপর জুলুম করেছ। আল্লাহর কাছে ক্ষমা চাও, তওবা করো। প্রথম নজর তার নিজের, আর পরে যা হয়েছে তার দায় তার উপর। নিজের বেলাতেও উত্তর ছিল তওবা, আঘাত নয়।"
          }
        ]
      }
    ]
  },
  "24:31": {
    "sections": [
      {
        "h": {
          "en": "One Charge, Both Sexes",
          "bn": "একই আদেশ, নারী-পুরুষ দুজনকেই"
        },
        "p": [
          {
            "en": "The verse cannot be read alone, and was never meant to be. The command just before it, in 24:30, tells the believing men to lower their gaze and guard their chastity. Then 24:31 opens with a single connecting word, wa-qul, and tell, so the charge to the believing women arrives as the twin of the charge to the men. Ma'arif al-Qur'an notes the plain fact: in its opening the injunction laid on women is exactly the one laid on men just before, then extended for them.",
            "bn": "আয়াতটি একা পড়া যায় না, আর একা পড়ার জন্য নাজিলও হয়নি। ঠিক আগের আদেশ, ২৪:৩০, মু’মিন পুরুষদের বলছে দৃষ্টি নামিয়ে রাখতে আর নিজেদের লজ্জাস্থান হেফাজত করতে। এরপর ২৪:৩১ শুরু হয় একটিমাত্র জোড়া-শব্দ দিয়ে, ওয়া কুল, আর বলে দাও। ফলে মু’মিন নারীদের প্রতি আদেশটা আসে পুরুষদের প্রতি আদেশটার যমজ হয়ে। মাআরিফুল কুরআন সোজা কথাটাই ধরিয়ে দেয়: শুরুতে নারীদের ওপর যে হুকুম, তা হুবহু আগের আয়াতে পুরুষদের ওপর রাখা হুকুমটাই, তারপর তাদের জন্য আরও বাড়িয়ে দেওয়া হলো।"
          },
          {
            "en": "So the reader should set aside the idea that modesty is a weight placed on women while men stand by. The order runs the other way. Allah addresses the men first, in their own verse, and only then turns, with the same verbs, to the women. What the two verses share is more than wording; it is a single principle of guarded sight and guarded self, asked of the whole believing community. The details that follow for women are additions to that shared foundation, not a burden invented for one half of it.",
            "bn": "তাই পাঠক এ ধারণা সরিয়ে রাখুন যে পর্দা শুধু নারীর ঘাড়ে চাপানো বোঝা, আর পুরুষ পাশে দাঁড়িয়ে দেখছে। ক্রমটা বরং উল্টো। আল্লাহ আগে পুরুষদের সম্বোধন করেন, তাদের নিজেদের আয়াতে; তারপর একই ক্রিয়া দিয়ে নারীদের দিকে ফেরেন। দুই আয়াতের মিল শুধু শব্দে নয়, মিলটা এক নীতিতে: চোখের হেফাজত আর নিজের হেফাজত, যা চাওয়া হয়েছে গোটা মু’মিন সমাজের কাছে। এরপর নারীদের জন্য যে খুঁটিনাটি আসে, তা ওই অভিন্ন ভিতের উপর বাড়তি সংযোজন, সমাজের এক অংশের জন্য বানিয়ে নেওয়া আলাদা বোঝা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Lowering the Gaze",
          "bn": "দৃষ্টি নামিয়ে রাখা"
        },
        "p": [
          {
            "en": "Yaghdudna min absarihinna: let them lower their gaze. Ibn Kathir reads this as turning the eyes from what Allah has forbidden them to look upon, apart from their husbands. As-Sa'di adds the same restraint, looking away from the unlawful and from a stare charged with desire. The little word min, some of their gaze, is not careless; it tells the believer that ordinary, needful seeing is not meant. The eye is asked to be governed, not shut. It is the identical verb Allah used of the men one verse earlier.",
            "bn": "ইয়াগদুদনা মিন আবসারিহিন্না: তারা যেন তাদের দৃষ্টি নামিয়ে রাখে। ইবন কাসীরের ব্যাখ্যায় এর অর্থ, আল্লাহ যা দেখতে নিষেধ করেছেন তা থেকে চোখ ফিরিয়ে নেওয়া; স্বামী এর বাইরে। আস-সা’দীও একই সংযমের কথা বলেন: হারাম জিনিস থেকে আর কামনাভরা দৃষ্টি থেকে চোখ সরিয়ে রাখা। ছোট্ট শব্দ 'মিন', অর্থাৎ দৃষ্টির কিছু অংশ, অসাবধানে আসেনি। এটি মু’মিনকে জানিয়ে দেয়, দৈনন্দিন দরকারি দেখা এ নিষেধের আওতায় নয়। চোখকে বন্ধ করতে বলা হয়নি, বলা হয়েছে সংযত রাখতে। এক আয়াত আগে পুরুষদের বেলায় আল্লাহ হুবহু এই ক্রিয়াটিই ব্যবহার করেছেন।"
          },
          {
            "en": "Wa-yahfazna furujahunna: and guard their private parts. Abu al-Aliyah made a fine observation that Ibn Kathir preserves: in every other verse the phrase means guarding oneself from unlawful intimacy, but here alone it also carries guarding oneself from being seen. As-Sa'di gathers both senses, that these be kept from any unlawful contact and from any unlawful gaze. The command, in other words, protects a person's own dignity before it regulates anyone else's eyes. That is the inner direction of the whole verse, and it should colour how every clause after it is heard.",
            "bn": "ওয়া ইয়াহফাযনা ফুরূজাহুন্না: আর তারা যেন তাদের লজ্জাস্থান হেফাজত করে। এখানে আবুল আলিয়ার একটি সূক্ষ্ম কথা ইবন কাসীর সংরক্ষণ করেছেন: অন্য সব আয়াতে কথাটির অর্থ অবৈধ মেলামেশা থেকে নিজেকে বাঁচানো, কিন্তু শুধু এই আয়াতে এর সঙ্গে আছে অন্যের চোখে পড়া থেকেও নিজেকে আড়াল করা। আস-সা’দী দুই অর্থই একসঙ্গে ধরেন: লজ্জাস্থান যেন অবৈধ স্পর্শ থেকেও রক্ষা পায়, অবৈধ দৃষ্টি থেকেও। অর্থাৎ আদেশটি অন্যের চোখ নিয়ন্ত্রণ করার আগে মানুষের নিজের মর্যাদা রক্ষা করে। গোটা আয়াতের ভেতরের দিকটা এটাই, আর এর পরের প্রতিটি অংশ এই আলোতেই বোঝা উচিত।"
          },
          {
            "en": "May a woman look at a man? Here the commentators keep a real difference open. Ma'arif al-Qur'an reports that many scholars held it forbidden for a woman to look at a non-mahram man, citing the report of Umm Salama, graded hasan sahih by at-Tirmidhi, where the Prophet ﷺ told two of his wives to screen themselves from the blind Companion Ibn Umm Maktum. Others allowed a look without desire, resting on the sound report of A'isha watching the Abyssinians from behind the Prophet ﷺ. All agreed a look charged with lust is forbidden. The article does not settle between them; the verse's weight falls on restraint, not surveillance.",
            "bn": "নারী কি পুরুষের দিকে তাকাতে পারে? এ প্রশ্নে তাফসীরকারেরা সত্যিকারের একটি মতভেদ খোলা রেখেছেন। মাআরিফুল কুরআন জানায়, অনেক আলেমের মতে গায়রে মাহরাম পুরুষের দিকে নারীর তাকানো নিষেধ। তাঁদের দলিল উম্মে সালামার বর্ণনা, তিরমিযী যাকে হাসান সহীহ বলেছেন: সেখানে নবী ﷺ তাঁর দুই স্ত্রীকে অন্ধ সাহাবী ইবনে উম্মে মাকতুমের সামনে পর্দা করতে বলেছিলেন। অন্যরা কামনা ছাড়া তাকানোর অনুমতি দিয়েছেন। তাঁদের ভিত্তি সেই সহীহ বর্ণনা, যেখানে আয়েশা (রাঃ) নবী ﷺ-এর পেছনে দাঁড়িয়ে হাবশীদের খেলা দেখছিলেন। কামনাভরা দৃষ্টি যে হারাম, এ ব্যাপারে সবাই একমত। এ লেখা তাঁদের মতভেদের মীমাংসা করে না; আয়াতের জোর সংযমের উপর, অন্যের উপর নজরদারির উপর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Except What Ordinarily Shows",
          "bn": "যা এমনিতেই প্রকাশ পায়"
        },
        "p": [
          {
            "en": "Wa-la yubdina zinatahunna illa ma zahara minha: and let them not display their adornment except what ordinarily appears of it. The clause turns on that last phrase, the single most debated point in the verse. At-Tabari lays the difference out fully. One group, headed by Ibn Mas'ud, took ma zahara to mean only the outer garment, the rida', the wrap a woman cannot hide when she goes out; al-Hasan and Ibrahim an-Nakha'i are named with him. The other, reported from Ibn Abbas through Sa'id ibn Jubayr, took it to mean the face and the hands.",
            "bn": "ওয়া লা ইউবদীনা যীনাতাহুন্না ইল্লা মা যাহারা মিনহা: আর তারা যেন তাদের শোভা প্রকাশ না করে, তবে যা এমনিতেই প্রকাশ পায় তা ছাড়া। বাক্যটির ভার ওই শেষ কথাটার ওপর, আর এটাই আয়াতের সবচেয়ে আলোচিত বিন্দু। তাবারী মতভেদটা পুরোপুরি খুলে বলেন। একটি দল, যার মাথায় ইবন মাসঊদ (রাঃ), মা যাহারা বলতে নিয়েছেন কেবল বাইরের পোশাক, রিদা, বেরোনোর সময় নারী যা লুকাতে পারে না; তাঁর সঙ্গে নাম আসে হাসান আর ইবরাহীম নাখঈর। অন্য দল, ইবন আব্বাস (রাঃ) থেকে সাঈদ ইবন জুবায়রের সূত্রে বর্ণিত, নিয়েছেন চেহারা ও দুই হাত।"
          },
          {
            "en": "At-Tabari, having weighed them, favoured the second: the words mean the face and the two hands, and into that he folds the kohl, the ring and the bracelet worn on them. Ibn Kathir carries the earlier reading from Ibn Mas'ud, that it is the clothes and outer garment, because that is what a woman genuinely cannot conceal. Ma'arif al-Qur'an frames the whole dispute as turning on whether the face and hands may be uncovered before non-mahram men, and reports the reconciling view of al-Baydawi and al-Khazin: the exception covers whatever uncovers of itself in a woman's ordinary work.",
            "bn": "তাবারী দুই মত যাচাই করে দ্বিতীয়টিকে প্রাধান্য দেন: এর অর্থ চেহারা ও দুই হাত, আর এর মধ্যেই তিনি ধরেন সুরমা, আংটি ও হাতের চুড়ি। ইবন কাসীর আনেন ইবন মাসঊদ (রাঃ)-এর আগের মতটি: এটা হলো পোশাক আর বাইরের চাদর, কারণ নারী সত্যিই এটুকু লুকাতে পারে না। মাআরিফুল কুরআনের মতে গোটা বিতর্কের মূল প্রশ্ন হলো, গায়রে মাহরাম পুরুষের সামনে চেহারা ও হাত খোলা রাখা যায় কি না। এ নিয়ে সে বায়দাবী ও খাযিনের সমন্বয়ের মতটি উল্লেখ করে: দৈনন্দিন কাজের সময় নারীর যা আপনা থেকেই খুলে যায়, ব্যতিক্রমের মধ্যে সেটুকুই পড়ে।"
          },
          {
            "en": "Be honest about what this means for the reader. This is a place where sincere scholars, working from the same Arabic, reached different conclusions, and the tafsirs preserve the difference rather than erase it. This article follows them: it reports the range and does not rule that one reading is binding and the others closed. Ma'arif al-Qur'an itself adds that all agreed on one thing, that where uncovering the face invites fitna it is not allowed, and that a woman's prayer is valid with face and hands bare. Beyond that shared ground, the question stays where the mufassirun left it.",
            "bn": "পাঠকের কাছে এর অর্থ কী, তা খোলাখুলি বলা দরকার। এটি এমন একটি জায়গা, যেখানে আন্তরিক আলেমরা একই আরবি পাঠ থেকে ভিন্ন ভিন্ন সিদ্ধান্তে পৌঁছেছেন, আর তাফসীরগুলো সেই মতভেদ মুছে না দিয়ে ধরে রেখেছে। এ লেখাও তাঁদের পথে চলে: মতগুলোর পুরো পরিসর তুলে ধরে, কোনো একটি মতকে বাধ্যতামূলক আর বাকিগুলোকে বাতিল ঘোষণা করে না। মাআরিফুল কুরআন নিজেই যোগ করে, একটি বিষয়ে সবাই একমত: যেখানে চেহারা খোলা রাখলে ফিতনার আশঙ্কা, সেখানে তা জায়েয নয়; আর চেহারা ও হাত খোলা রেখে নারীর নামাজ শুদ্ধ। এই অভিন্ন ভিতের বাইরে প্রশ্নটি সেখানেই থাকে, যেখানে মুফাসসিরগণ রেখে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawing the Headcover Close",
          "bn": "মাথার কাপড় বুকের উপর"
        },
        "p": [
          {
            "en": "Wa-l-yadribna bi-khumurihinna 'ala juyubihinna: and let them draw their headcovers over their bosoms. Al-Qurtubi defines the words with care. The khimar, plural khumur, is what a woman covers her head with; the jayb, plural juyub, is the opening cut at the neck of the garment, over the chest. Before Islam, he records, women let the cover's ends fall behind them, leaving the neck and upper chest bare; the verse redirects that same cloth forward, so the chest opening is covered. Ma'arif al-Qur'an gives the identical picture from Ibn Jubayr.",
            "bn": "ওয়াল ইয়াদরিবনা বিখুমুরিহিন্না আলা জুয়ূবিহিন্না: আর তারা যেন তাদের মাথার কাপড় বুকের উপর টেনে দেয়। কুরতুবী শব্দগুলোর অর্থ যত্ন করে বুঝিয়ে দেন। খিমার, বহুবচনে খুমুর: যা দিয়ে নারী মাথা ঢাকে। জায়ব, বহুবচনে জুয়ূব: জামার গলার কাছের কাটা অংশ, যা বুকের উপর থাকে। তিনি লেখেন, ইসলামের আগে নারীরা মাথার কাপড়ের প্রান্ত পেছনে ঝুলিয়ে রাখত, ফলে গলা আর বুকের উপরের অংশ খোলা থাকত। আয়াতটি সেই কাপড়ই সামনে টেনে আনতে বলে, যাতে বুকের কাছের খোলা অংশ ঢাকা পড়ে। মাআরিফুল কুরআন ইবন জুবায়র থেকে হুবহু একই ছবি দেয়।"
          },
          {
            "en": "How the first believing women received this is itself part of the meaning, and it is warm, not stern. Al-Bukhari records from Safiyya bint Shayba that A'isha, may Allah be pleased with her, used to say: \"When this verse, and let them draw their headcovers over their bosoms, was revealed, they took their waist-sheets and cut them at the edges and covered themselves with them.\" The report is in Bukhari's own collection, so it is sound. The picture is of women who hurried to obey the very moment the command came.",
            "bn": "প্রথম মু’মিন নারীরা এটা কীভাবে গ্রহণ করলেন, সেটাও অর্থের অংশ, আর তা কঠোর নয়, উষ্ণ। বুখারী সাফিয়্যা বিনতে শায়বা থেকে বর্ণনা করেন যে আয়েশা (রাঃ) বলতেন: “যখন এ আয়াত, আর তারা যেন মাথার কাপড় বুকের উপর টেনে দেয়, নাজিল হলো, তখন তাঁরা নিজেদের কোমরের চাদর নিয়ে ধারের দিক থেকে চিরে সেগুলো দিয়ে নিজেদের ঢাকলেন।” বর্ণনাটি বুখারীর নিজের সংকলনে আছে, তাই তা সহীহ। ছবিটা এমন নারীদের, যাঁরা হুকুম আসার মুহূর্তেই ছুটে গেলেন তা মানতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Kept Nothing From",
          "bn": "যাদের থেকে আড়াল নেই"
        },
        "p": [
          {
            "en": "The verse then names those before whom a woman's adornment may appear: her husband, her father, her husband's father, her sons, her husband's sons, her brothers, her brothers' sons, her sisters' sons, her women, and those her right hand possesses. Ibn Kathir explains that these are her close relatives whom she may never marry, and adornment before them is permitted, though without wanton display. As-Sa'di notes that father takes in the grandfather however far up, and son the grandson however far down. Ma'arif al-Qur'an counts twelve exceptions in all and reads mahram here in its wide sense, husband included.",
            "bn": "এরপর আয়াত তাঁদের নাম বলে, যাঁদের সামনে নারীর শোভা প্রকাশ পেতে পারে: তার স্বামী, বাবা, শ্বশুর, ছেলে, স্বামীর ছেলে, ভাই, ভাইয়ের ছেলে, বোনের ছেলে, তার নিজেদের নারীরা, আর তার অধিকারভুক্ত দাস-দাসী। ইবন কাসীর ব্যাখ্যা করেন, এঁরা তার সেই ঘনিষ্ঠ আত্মীয়, যাঁদের সঙ্গে তার বিয়ে কখনো হালাল নয়; তাঁদের সামনে শোভা প্রকাশ জায়েয, তবে সাজের বেপরোয়া প্রদর্শন ছাড়া। আস-সা’দী বলেন, বাবা বললে উপরের দিকে দাদা-পরদাদা সবাই এসে যান, আর ছেলে বললে নিচের দিকে নাতি-পুতি সবাই। মাআরিফুল কুরআন মোট বারোটি ব্যতিক্রম গোনে, আর এখানে মাহরাম শব্দটি নেয় ব্যাপক অর্থে, যাতে স্বামীও এর মধ্যে পড়েন।"
          },
          {
            "en": "The reasoning behind the list is gentle. Ma'arif al-Qur'an offers two grounds: these are men in whose hearts Allah has placed a natural honour for their close kinswomen, so no mischief is feared, and they share a household, where constant hiding would be a hardship. There is a telling omission. Ibn Kathir records from Ikrima that the uncle is not named, lest he describe a woman to his own son, so a woman need not uncover before him as before a father. The verse's care reaches even into who goes unmentioned.",
            "bn": "তালিকার পেছনের যুক্তিটা কোমল। মাআরিফুল কুরআন দুটি কারণ দেয়। এক, এঁদের অন্তরে আল্লাহ নিকট আত্মীয় নারীদের প্রতি স্বভাবজাত সম্মানবোধ রেখে দিয়েছেন, তাই এঁদের থেকে অঘটনের ভয় নেই। দুই, এঁরা একই ঘরে থাকেন, আর সেখানে সারাক্ষণ আড়াল রাখা কষ্টকর হতো। তালিকায় একটি অর্থবহ অনুপস্থিতিও আছে। ইবন কাসীর ইকরিমা থেকে আনেন, চাচা-মামার নাম এখানে নেই, কারণ তাঁরা হয়তো নিজের ছেলের কাছে নারীর বর্ণনা দিয়ে ফেলবেন। তাই বাবার সামনে যতটা খোলা রাখা যায়, তাঁদের সামনে নারীর ততটা খোলা রাখার দরকার নেই। কার নাম বলা হলো না, আয়াতের যত্ন সেখানেও পৌঁছে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Attendants and Small Children",
          "bn": "পরিচারক ও ছোট শিশু"
        },
        "p": [
          {
            "en": "Two further groups are named, and both need a sober gloss. The first is at-tabi'in ghayri uli al-irba mina r-rijal, male attendants having no desire. Ibn Kathir reports from Ibn Abbas that this means a man who has no interest in women, and as-Sa'di describes such a one as feeble-minded or without any remaining inclination in body or heart. Ma'arif al-Qur'an is careful to add the qualification the scholars insisted on: the exception holds only for the man genuinely without such interest, and a woman keeps her covering before any man who does take notice.",
            "bn": "আয়াতে আরও দুটি দলের নাম আছে, আর দুটিরই সংযত ব্যাখ্যা দরকার। প্রথম দল আত-তাবিঈন গায়রি উলিল ইরবাতি মিনার রিজাল: পুরুষদের মধ্যে সেই অধীন সেবক, যাদের কামনা নেই। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আনেন, এর মানে এমন পুরুষ যার নারীর প্রতি কোনো আগ্রহ নেই। আস-সা’দী এমন লোকের বর্ণনা দেন: হয় সে নির্বোধ, নয়তো দেহে-মনে তার কোনো ঝোঁক আর অবশিষ্ট নেই। মাআরিফুল কুরআন সাবধানে সেই শর্তটি যোগ করে, যার উপর আলেমরা জোর দিয়েছেন: ছাড় কেবল সেই পুরুষের বেলায়, যার সত্যিই এমন আগ্রহ নেই। যে পুরুষ নারীর ব্যাপারে খেয়াল করে, তার সামনে নারী পর্দা বজায় রাখবেন।"
          },
          {
            "en": "The second is at-tifl alladhina lam yazharu 'ala 'awrati n-nisa', children not yet aware of the private aspects of women. Ibn Kathir explains this of the young child who understands nothing of women or their ways, and adds that once a boy nears the age of noticing, a woman covers before him as before a man. As-Sa'di reads it of the child below the age of discernment, for they have no knowledge of this and no desire has yet arisen in them. The line is read plainly, as the tafsirs read it, and nothing more is pressed from it.",
            "bn": "দ্বিতীয় দল আত-তিফলুল্লাযীনা লাম ইয়াযহারূ আলা আওরাতিন নিসা: সেই শিশুরা, যারা নারীদের গোপন বিষয় সম্পর্কে এখনো কিছু বোঝে না। ইবন কাসীর এর ব্যাখ্যায় বলেন, এ সেই ছোট শিশু, যে নারী বা নারীদের ব্যাপার-স্যাপার কিছুই বোঝে না। তিনি আরও বলেন, ছেলে এসব খেয়াল করার বয়সের কাছাকাছি পৌঁছালে নারী তার সামনে প্রাপ্তবয়স্ক পুরুষের মতোই পর্দা করবেন। আস-সা’দীর মতে এখানে বোঝানো হয়েছে ভালো-মন্দ বোঝার বয়স হয়নি এমন শিশুকে, কারণ এ বিষয়ে তাদের কোনো জ্ঞান নেই, তাদের মধ্যে কোনো কামনাও এখনো জাগেনি। এ লেখা লাইনটিকে সোজাভাবেই পড়ে, যেভাবে তাফসীরগুলো পড়েছে; এর বাইরে কিছু টেনে বের করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Even the Anklet's Ring",
          "bn": "নূপুরের শব্দটুকুও নয়"
        },
        "p": [
          {
            "en": "Wa-la yadribna bi-arjulihinna li-yu'lama ma yukhfina min zinatihinna: and let them not stamp their feet to make known what they conceal of their adornment. Ibn Kathir explains that women once wore anklets no one could hear, and would stamp so that the ringing reached men's ears; the verse forbids that, and with it any movement that puts a hidden adornment on display. What is striking is the reach of the command. It guards not a sight but a sound, an ornament that stays covered and is betrayed only by a deliberate step.",
            "bn": "ওয়া লা ইয়াদরিবনা বিআরজুলিহিন্না লিইউ’লামা মা ইউখফীনা মিন যীনাতিহিন্না: আর তারা যেন পা ঠুকে না চলে, যাতে তাদের লুকানো শোভা জানাজানি হয়ে যায়। ইবন কাসীর ব্যাখ্যা করেন, নারীরা একসময় এমন নূপুর পরত যার আওয়াজ এমনিতে কেউ শুনত না, আর তারা মাটিতে পা ঠুকত, যাতে সেই রুনুঝুনু পুরুষের কানে পৌঁছায়। আয়াত তা নিষেধ করেছে, সঙ্গে এমন যেকোনো চালচলনও, যা লুকানো সাজকে প্রকাশ করে দেয়। লক্ষ করার মতো বিষয় হলো, আদেশটি কতদূর পৌঁছায়। এটি কোনো দৃশ্য নয়, পাহারা দিচ্ছে একটি আওয়াজকে: এমন গয়না যা ঢাকাই থাকে, ধরা পড়ে কেবল ইচ্ছে করে ফেলা একটি পদক্ষেপে।"
          },
          {
            "en": "From this small clause as-Sa'di draws a large principle. Stamping the foot is in itself permitted, he says, yet because here it becomes a means to something forbidden, it is itself forbidden; and from cases like it the scholars derived the rule of sadd adh-dhara'i, blocking the paths to harm, so a lawful act that reliably opens onto an unlawful one is closed off. Read as it was meant, it is a merciful logic, a fence a person sets around their own heart, not a warrant to hunt for hidden faults in anyone else.",
            "bn": "এই ছোট্ট বাক্য থেকে আস-সা’দী একটি বড় নীতি বের করেন। তিনি বলেন, পা ঠোকা নিজে জায়েয কাজ; কিন্তু এখানে তা যেহেতু হারামের মাধ্যম হয়ে দাঁড়ায়, তাই এটিও হারাম হয়ে যায়। এ ধরনের দৃষ্টান্ত থেকেই আলেমরা সাদ্দুয যারাই নীতি বের করেছেন, অর্থাৎ ক্ষতির দিকে যাওয়া পথ বন্ধ করা: যে হালাল কাজ প্রায় নিশ্চিতভাবে হারামের দরজা খুলে দেয়, তা বন্ধ রাখা হয়। যেভাবে বোঝানো উদ্দেশ্য, সেভাবে পড়লে এ এক দয়ার যুক্তি। এটা মানুষের নিজের অন্তরের চারপাশে দেওয়া বেড়া, অন্যের লুকানো দোষ খুঁজে বেড়ানোর ছাড়পত্র নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Back, All of You",
          "bn": "সবাই ফিরুন আল্লাহর দিকে"
        },
        "p": [
          {
            "en": "Wa-tubu ila-llahi jami'an ayyuha l-mu'minuna la'allakum tuflihun: and turn to Allah in repentance, all of you, O believers, that you may succeed. As-Sa'di draws out how much this ending shifts the tone. After a stretch of detailed commands, Allah seals them not with a threat but with a call to return, addressing all the believers, men and women together, so no one is left standing as judge over another. As-Sa'di reads it plainly: every believer needs this turning, and success is tied to it, there being no path to falah except through tawba.",
            "bn": "ওয়া তূবূ ইলাল্লাহি জামীআন আইয়ুহাল মু’মিনূনা লাআল্লাকুম তুফলিহূন: আর হে মু’মিনগণ, তোমরা সবাই আল্লাহর কাছে তওবা করো, যাতে তোমরা সফল হও। আস-সা’দী দেখান, এই শেষ কথাটি আয়াতের সুর কতখানি বদলে দেয়। একের পর এক বিস্তারিত আদেশের পর আল্লাহ সেগুলো কোনো হুমকি দিয়ে শেষ করেন না, শেষ করেন ফিরে আসার ডাক দিয়ে। আর তিনি ডাকেন সব মু’মিনকে, নারী-পুরুষ একসঙ্গে, যাতে কেউ অন্যের বিচারক সেজে দাঁড়িয়ে না থাকে। আস-সা’দী সোজাসুজি বলেন: প্রত্যেক মু’মিনেরই এই ফেরা দরকার, আর সফলতা এর সঙ্গেই বাঁধা; তওবা ছাড়া ফালাহর আর কোনো পথ নেই।"
          },
          {
            "en": "That inward, hopeful close should govern how the whole verse is used. Its address is to the believing woman's own consciousness of God, to the guarding she chooses for herself; it is guidance held out in trust, not a rod put in anyone's hand. It licenses nothing against any woman. It gives nobody the authority to compel her, to shame her, or to police her in God's name, for the verse turns everyone, the would-be enforcer first, back to their own repentance before Allah. A command God directed to a person's heart is disfigured the moment it is made a weapon against another.",
            "bn": "আয়াতের এই ভেতরমুখী, আশাভরা সমাপ্তিই ঠিক করে দেয়, গোটা আয়াত কীভাবে কাজে লাগানো হবে। এর সম্বোধন মু’মিন নারীর নিজের তাকওয়ার প্রতি, নিজের জন্য সে যে হেফাজত বেছে নেয় তার প্রতি। এ হলো আমানত হিসেবে বাড়িয়ে দেওয়া হিদায়াত, কারও হাতে তুলে দেওয়া লাঠি নয়। কোনো নারীর বিরুদ্ধে এ আয়াত কাউকে কিছুর অনুমতি দেয় না। আল্লাহর নামে তাকে জোর করার, লজ্জা দেওয়ার বা তার উপর খবরদারি করার অধিকার কাউকে দেয় না। কারণ আয়াত সবাইকে, সবার আগে যে জোর খাটাতে চায় তাকে, ফিরিয়ে দেয় আল্লাহর সামনে নিজের তওবার দিকে। আল্লাহ যে আদেশ মানুষের অন্তরের উদ্দেশে দিয়েছেন, অন্যের বিরুদ্ধে অস্ত্র বানানোর মুহূর্তেই তা বিকৃত হয়ে যায়।"
          },
          {
            "en": "So the verse ends where it began, as a shared trust. It opened as the counterpart of the charge to the men, and closes by folding men and women back into one address before their Lord. Between the two stands a body of guidance, some agreed, some left open by the very scholars who knew it best. What is not left open is the spirit of the last line: dignity, warmth and hope, a door held open for everyone to walk through toward Allah. The reader is invited to be one of those who walk through it.",
            "bn": "তাই আয়াত শেষ হয় যেখানে শুরু হয়েছিল সেখানেই, এক অভিন্ন আমানত হয়ে। শুরুতে এটি ছিল পুরুষদের প্রতি আদেশের যমজ, আর শেষে নারী-পুরুষ সবাইকে তাদের রবের সামনে একই সম্বোধনে ফিরিয়ে আনে। এর মাঝখানে আছে একগুচ্ছ হিদায়াত: কিছু বিষয়ে সবাই একমত, কিছু বিষয় খোলা রেখে গেছেন সেই আলেমরাই, যাঁরা এ বিষয়ে সবচেয়ে বেশি জানতেন। যা খোলা রাখা হয়নি, তা হলো শেষ লাইনের চেতনা: মর্যাদা, উষ্ণতা আর আশা; আল্লাহর দিকে এগিয়ে যাওয়ার জন্য সবার সামনে খোলা এক দরজা। পাঠক, আপনিও সেই দরজা দিয়ে যাঁরা এগিয়ে যান, তাঁদের একজন হোন।"
          }
        ]
      }
    ]
  },
  "24:32": {
    "sections": [
      {
        "h": {
          "en": "After the Guarded Gaze",
          "bn": "দৃষ্টি নামানোর পরের কথা"
        },
        "p": [
          {
            "en": "The two verses just before, 24:30 and 24:31, spoke to men and women about the gaze and about guarding themselves. Now the surah turns to marriage. Ma'arif al-Qur'an explains the order: where unlawful desire is strictly barred, it is just as important to open a lawful way for natural human feeling. Al-Qurtubi places the verse in the same setting, that of covering and integrity: marry off those among you who have no spouse, for that is the path to chastity. None of the commentaries read here reports an event behind this verse, so it is read by its place and its own words.",
            "bn": "ঠিক আগের দুই আয়াত, ২৪:৩০ ও ২৪:৩১, নারী-পুরুষ দুজনকেই দৃষ্টি আর নিজের পবিত্রতা রক্ষার কথা বলেছে। এবার সূরা ফেরে বিয়ের দিকে। মাআরিফুল কুরআন এ ক্রমের কারণ বলে: হারাম কামনার পথ যেখানে কঠোরভাবে বন্ধ, সেখানে মানুষের স্বাভাবিক চাহিদার জন্য হালাল পথ খুলে দেওয়াও সমান জরুরি। কুরতুবীও আয়াতটিকে রাখেন সংযম ও সৎ জীবনের এই প্রসঙ্গেই: তোমাদের মধ্যে যাদের সঙ্গী নেই তাদের বিয়ে দাও, কারণ পবিত্র থাকার পথ এটাই। এখানে দেখা কোনো তাফসীর আয়াতটির পেছনে বিশেষ কোনো ঘটনা আনে না। তাই একে পড়তে হয় সূরায় এর জায়গা আর এর নিজের শব্দ ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Marry Off, Not Merely Marry",
          "bn": "বিয়ে করো নয়, বিয়ে দাও"
        },
        "p": [
          {
            "en": "Wa-ankihu l-ayama minkum. Much here turns on a single letter. Al-Qurtubi reports that some took the words as addressed to husbands, but he judges it correct that they address guardians. Had husbands been meant, he argues, the verse would have said wa-nkihu, without the hamza: marry. With the hamza the verb means to marry someone off. At-Tabari glosses it the same way: give in marriage, O believers, those who have no spouse, from the free among your men and women, and the righteous among your slaves.",
            "bn": "ওয়া আনকিহুল আয়ামা মিনকুম। এখানে অনেক কিছু নির্ভর করছে একটি হরফের উপর। কুরতুবী জানান, কেউ কেউ ভেবেছেন কথাটা স্বামীদের উদ্দেশে। তবে তাঁর কাছে সঠিক হলো, এ ডাক অভিভাবকদের। তাঁর যুক্তি, স্বামীরা উদ্দেশ্য হলে শব্দটি হতো হামযা ছাড়া, ওয়ানকিহূ, মানে বিয়ে করো। হামযা থাকায় অর্থ দাঁড়ায়, অন্যের বিয়ে দাও। তাবারীও সেভাবেই বোঝান: হে মুমিনেরা, তোমাদের স্বাধীন নারী-পুরুষের মধ্যে যাদের সঙ্গী নেই তাদের বিয়ে দাও, আর তোমাদের দাস-দাসীর মধ্যে যারা নেককার তাদেরও।"
          },
          {
            "en": "As-Sa'di hears guardians and masters addressed together about those in their charge. A relative or an orphan's guardian, he says, must marry off someone in need of marriage whose upkeep he already owes. Then he reasons upward: if people are commanded to marry off those under their care, the command to marry, for themselves, holds all the more. On this reading the verse first questions the person who has a say in another's life.",
            "bn": "সা'দীর মতে ডাকটা অভিভাবক ও মনিব দুই পক্ষকেই। যারা তাদের দায়িত্বে আছে, তাদের বিয়ের ব্যবস্থা করতে বলা হচ্ছে। তিনি বলেন, আত্মীয় হোক বা এতিমের অভিভাবক, যার ভরণপোষণ তার উপর, তার বিয়ের প্রয়োজন হলে বিয়ে দেওয়া তার উপর ওয়াজিব। এরপর তিনি যুক্তিটা আরও এগিয়ে নেন। অধীনদের বিয়ে দেওয়ার আদেশ যখন আছে, তখন নিজে বিয়ে করার আদেশ তো আরও বেশি করে আছে। এভাবে পড়লে আয়াতের প্রথম প্রশ্ন সেই মানুষকে, অন্যের জীবনে যার মতামত চলে।"
          },
          {
            "en": "Must a guardian be there for a marriage to count? Jurists argued from this address and did not agree. Al-Qurtubi and al-Baghawi take it as evidence that a woman is given in marriage through a guardian, and call this the view of most scholars. Abu Hanifa, al-Qurtubi adds, held her marriage to a suitable man valid without him. Ma'arif al-Qur'an calls the guardian's part preferable and says the verse itself is silent on a marriage without it. The question is reported here, not settled.",
            "bn": "বিয়ে শুদ্ধ হতে অভিভাবক কি লাগবেই? ফকীহরা এ সম্বোধন থেকে দলিল টেনেছেন, কিন্তু একমত হননি। কুরতুবী ও বাগাভী একে প্রমাণ ধরেন যে নারীর বিয়ে হবে অভিভাবকের মাধ্যমে। দুজনেই বলেন, বেশির ভাগ আলেমের মত এটাই। কুরতুবী আরও জানান, আবু হানীফার মতে উপযুক্ত পাত্রের সঙ্গে অভিভাবক ছাড়া বিয়ে করলেও নারীর বিয়ে শুদ্ধ। মাআরিফুল কুরআন অভিভাবকের মাধ্যমে হওয়াকে উত্তম বলে। সঙ্গে এও বলে, অভিভাবক ছাড়া হওয়া বিয়ের হুকুম নিয়ে আয়াতটি নিজে চুপ। এখানে মতভেদটা শুধু জানানো হলো, মীমাংসা করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Without a Spouse, Man or Woman",
          "bn": "সঙ্গীহীন পুরুষ, সঙ্গীহীন নারী"
        },
        "p": [
          {
            "en": "Al-ayama is the plural of ayyim. At-Tabari says the word describes male and female alike, whoever has no spouse. Ibn Kathir, citing al-Jawhari from the scholars of the language, adds that it makes no difference whether the person married and then parted or never married at all. Ma'arif al-Qur'an spells out whom that takes in: those not yet married, the divorced, the widow and the widower. The same word gathers them all, and it sets no rank among them.",
            "bn": "আয়ামা শব্দটি আইয়িম-এর বহুবচন। তাবারী বলেন, শব্দটি নারী-পুরুষ দুজনের বেলাতেই চলে, যার সঙ্গী নেই সে-ই আইয়িম। ইবন কাসীর ভাষাবিদদের কথা আনেন জাওহারীর সূত্রে: আগে বিয়ে হয়ে ছাড়াছাড়ি হোক, কিংবা কখনো বিয়েই না হোক, দুই অবস্থাতেই শব্দটি খাটে। কারা এর ভেতরে পড়ে, মাআরিফুল কুরআন তা খুলে বলে: যার এখনো বিয়ে হয়নি, যার তালাক হয়েছে, বিধবা আর বিপত্নীক। এক শব্দেই সবাই এসে গেল, কাউকে কারও উপরে বা নিচে রাখা হলো না।"
          },
          {
            "en": "Al-Qurtubi looks at where the word began. The linguists agree, he says, that an ayyim was in origin a woman without a husband, whether or not she had married before; Abu 'Ubayd adds that its use for men is rarer, almost a borrowing. Yet at-Tabari and al-Qurtubi both quote a poet who uses its verb of himself: \"If you marry, I will marry, and if you stay single, though I am younger than you, I will stay single.\" (our translation)",
            "bn": "কুরতুবী শব্দটির গোড়ায় যান। তিনি বলেন, ভাষাবিদেরা একমত যে মূলে আইয়িম মানে স্বামীহীন নারী, আগে তাঁর বিয়ে হয়ে থাকুক বা না থাকুক। আবু উবায়দ যোগ করেন, পুরুষের বেলায় শব্দটির ব্যবহার কম, অনেকটা ধার করা। তবু তাবারী ও কুরতুবী দুজনেই এমন এক কবির পঙ্‌ক্তি আনেন, যিনি শব্দটির ক্রিয়ারূপ নিজের জন্যই ব্যবহার করেছেন: \"তুমি বিয়ে করলে আমিও করব, আর তুমি একা থাকলে, বয়সে তোমাদের চেয়ে ছোট হয়েও, আমি একাই থাকব।\" (আমাদের অনুবাদ)"
          }
        ]
      },
      {
        "h": {
          "en": "How Binding Is the Command",
          "bn": "আদেশটির জোর কতটুকু"
        },
        "p": [
          {
            "en": "The commentaries differ over the force of the order. Ibn Kathir reports that a group of scholars held marriage a duty on everyone able, leaning on the plain sense of the Prophet's ﷺ words to the young, which the reflection on 24:33 quotes. Al-Baghawi calls it a command of recommendation: marriage is recommended for whoever longs for it and has the means, while whoever lacks the means restrains desire by fasting. He cites that hadith too.",
            "bn": "আদেশটির জোর কতটা, তা নিয়ে তাফসীরকারেরা এক কথা বলেন না। ইবন কাসীর জানান, একদল আলেমের মতে সামর্থ্য থাকলে বিয়ে করা ওয়াজিব। তাঁদের ভিত্তি যুবকদের উদ্দেশে নবী ﷺ-এর কথার বাহ্যিক অর্থ, যা ২৪:৩৩ আয়াতের আলোচনায় উদ্ধৃত আছে। বাগাভীর মতে এ আদেশ উৎসাহের, অর্থাৎ মুস্তাহাব। যার মন বিয়ে চায় আর সামর্থ্যও আছে, তার জন্য বিয়ে করা ভালো। সামর্থ্য না থাকলে সে রোজা রেখে কামনা দমন করবে। তিনিও ওই হাদীসটিই আনেন।"
          },
          {
            "en": "The scholars al-Qurtubi calls ours tied the answer to the person's state: whoever fears ruin in religion, in this world or in both must marry. Where nothing is feared, he says, ash-Shafi'i called marriage allowed, a pleasure like eating and drinking, while Malik and Abu Hanifa called it recommended. Ma'arif al-Qur'an reports that jurists almost all call it binding on someone who has the means and strongly fears sin. Almost all of them, it adds, also call it forbidden or unbecoming for someone convinced he would fail a wife's rights.",
            "bn": "কুরতুবী যাঁদের 'আমাদের আলেম' বলেন, তাঁরা উত্তরটা মানুষের অবস্থার উপর ছেড়ে দেন। দ্বীন, দুনিয়া বা দুটোই নষ্ট হওয়ার ভয় যার, তাকে বিয়ে করতেই হবে। তেমন ভয় না থাকলে শাফিঈর মতে বিয়ে শুধু বৈধ, পানাহারের মতোই এক তৃপ্তি। মালিক ও আবু হানীফার মতে মুস্তাহাব। মাআরিফুল কুরআন জানায়, প্রায় সব ফকীহর মতেই সামর্থ্য আছে আবার গুনাহে জড়ানোর প্রবল ভয়ও আছে, এমন মানুষের জন্য বিয়ে জরুরি। আর যে নিশ্চিত জানে স্ত্রীর হক সে আদায় করতে পারবে না, প্রায় সবার মতেই তার জন্য বিয়ে নিষিদ্ধ বা অনুচিত।"
          },
          {
            "en": "What of someone able who feels no pull towards marriage? Al-Baghawi reports that ash-Shafi'i thought devotion to worship better, pointing to Yahya (AS), whom Allah honoured in 3:39, and to the elderly women, mentioned in 24:60 without any urging to marry. Abu Hanifa, in Ma'arif al-Qur'an, preferred marriage. That commentary relays a middle course from Tafsir Mazhari: marriage is preferable where family life will not hold a person back from remembering Allah. None of this gives anyone a reason to look down on a single person.",
            "bn": "যার সামর্থ্য আছে, কিন্তু মনে বিয়ের টান নেই, তার কী হবে? বাগাভী জানান, শাফিঈর মতে তার জন্য ইবাদতে মগ্ন থাকাই উত্তম। তিনি দেখান ইয়াহইয়া (আঃ)-কে, ৩:৩৯ আয়াতে আল্লাহ যাঁকে সম্মানিত করেছেন। আরও দেখান বয়স্ক নারীদের, ২৪:৬০ আয়াতে যাঁদের কথা আছে, কিন্তু বিয়ের তাগিদ নেই। মাআরিফুল কুরআনের বর্ণনায় আবু হানীফা বিয়েকেই এগিয়ে রাখেন। সেখানে তাফসীরে মাযহারী থেকে মাঝামাঝি একটি পথও আছে: সংসার যদি আল্লাহর জিকিরে বাধা না হয়, তবে বিয়ে করাই ভালো। এসবের কোনোটিই অবিবাহিত কাউকে ছোট করে দেখার কারণ হতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Those in Bondage, Named Too",
          "bn": "যারা দাসত্বে ছিল, তারাও"
        },
        "p": [
          {
            "en": "Wa-s-salihina min 'ibadikum wa-ima'ikum: and the righteous among your male and female slaves. Slavery was an institution of that age, now past, and the verse speaks to it as it stood. It places people in bondage inside the same command as the free. Ibn 'Abbas (RA), in at-Tabari, says Allah commanded the believers to marry off their free people and their slaves, and promised them riches in it. The next verse, 24:33, opens the written contract of freedom.",
            "bn": "ওয়াসসালিহীনা মিন ইবাদিকুম ওয়া ইমাইকুম: আর তোমাদের দাস ও দাসীদের মধ্যে যারা সৎ। দাসপ্রথা সেই যুগের ব্যবস্থা, আজ তা অতীত, আর আয়াতটি কথা বলছে তখনকার বাস্তবতার ভেতরে। স্বাধীন মানুষের জন্য যে আদেশ, দাসত্বে থাকা মানুষকেও আয়াত সেই আদেশের ভেতরে আনে। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, আল্লাহ মুমিনদের আদেশ দিয়েছেন তাদের স্বাধীন মানুষ আর দাসদের বিয়ে দিতে, আর এতে সচ্ছলতার ওয়াদা করেছেন। পরের আয়াত ২৪:৩৩ খুলে দেয় মুক্তির লিখিত চুক্তির পথ।"
          },
          {
            "en": "Which righteousness is meant? As-Sa'di allows two readings. It may be soundness in religion, so that the marriage rewards a good person and encourages that goodness. Or it may be fitness for marriage, those who need it, since a master is not told to arrange a marriage before there is need. He thinks both may well be intended. Al-Qurtubi explains the word as faith. Ma'arif al-Qur'an takes it as the capacity for married life, and reports that most jurists bound masters not to stand in the way.",
            "bn": "কোন সততার কথা বলা হচ্ছে? সা'দী দুটি অর্থের জায়গা রাখেন। হতে পারে দ্বীনের সততা। তখন বিয়েটা নেককার মানুষের পুরস্কার, আর নেক থাকার উৎসাহ। আবার হতে পারে বিয়ের উপযুক্ততা, অর্থাৎ যাদের বিয়ের প্রয়োজন আছে। কারণ প্রয়োজন দেখা দেওয়ার আগে বিয়ে দিতে মনিবকে বলা হয়নি। তাঁর মতে দুটো অর্থই একসঙ্গে উদ্দেশ্য হওয়া অসম্ভব নয়। কুরতুবী শব্দটির ব্যাখ্যা দেন ঈমান দিয়ে। মাআরিফুল কুরআন একে নেয় দাম্পত্য জীবনের সামর্থ্য অর্থে। সেখানে আরও আছে, বেশির ভাগ ফকীহর মতে মনিবের জন্য জরুরি হলো বিয়েতে বাধা না দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Poverty Is No Refusal",
          "bn": "দারিদ্র্য ফিরিয়ে দেওয়ার কারণ নয়"
        },
        "p": [
          {
            "en": "In yakunu fuqara'a yughnihimu llahu min fadlihi: if they are poor, Allah will enrich them from His bounty. At-Tabari turns this straight to the families: if those you marry off, men or women, free or slave, are in want, Allah enriches them from His bounty, so let their poverty not keep you from giving them in marriage. Al-Qurtubi takes the words as returning to the free, yet reaches the same counsel: do not hold back from a marriage because the man or the woman is poor.",
            "bn": "ইঁই ইয়াকূনূ ফুকারাআ ইউগনিহিমুল্লাহু মিন ফাদলিহ: তারা গরিব হলে আল্লাহ নিজ অনুগ্রহে তাদের অভাবমুক্ত করবেন। তাবারী কথাটা সোজা পরিবারের দিকে ঘুরিয়ে দেন। যাদের বিয়ে দিচ্ছ তারা অভাবী হলে, নারী হোক বা পুরুষ, স্বাধীন হোক বা দাস, আল্লাহ নিজ অনুগ্রহে তাদের সচ্ছল করেন। তাই তাদের দারিদ্র্য যেন বিয়ে দিতে তোমাদের বাধা না হয়। কুরতুবীর মতে এ কথা আবার স্বাধীনদের প্রসঙ্গে ফিরেছে। তবে তাঁর পরামর্শও একই: পাত্র বা পাত্রী গরিব বলে বিয়ে আটকে রেখো না।"
          },
          {
            "en": "As-Sa'di names the fear behind such a refusal: the notion that whoever marries will be made poor by a large family and the like. That, he says, should not stop you. Ma'arif al-Qur'an hears advice for those who turn a proposal away because of the suitor's present state: wealth does not always stay, and what matters is a person's merit. The verse questions the person refusing more than the person who is poor.",
            "bn": "এমন ফিরিয়ে দেওয়ার পেছনে যে ভয়, সা'দী তার নাম বলে দেন: বিয়ে করলে বড় সংসারের চাপে মানুষ গরিব হয়ে যাবে, এই ধারণা। তিনি বলেন, এ যেন তোমাদের না থামায়। মাআরিফুল কুরআন এতে উপদেশ শোনে তাদের জন্য, যারা পাত্রের এখনকার অবস্থা দেখে প্রস্তাব ফিরিয়ে দেয়। সম্পদ সব সময় থাকে না, আসল হলো মানুষটির গুণ। আয়াতের প্রশ্ন তাই গরিবের চেয়ে বেশি তাকে, যে ফিরিয়ে দিচ্ছে।"
          },
          {
            "en": "Early voices heard encouragement. Ibn Mas'ud (RA), in at-Tabari, tells people to seek riches in marriage and cites this verse. Al-Baghawi and al-Qurtubi relay the wonder of 'Umar (RA) at anyone who does not seek riches there when Allah has said this. Ibn Kathir relays from Ibn Abi Hatim a saying of Abu Bakr (RA), which its narrator introduces only with \"it reached me\": obey Allah in marriage, and He will fulfil the riches He promised. These are their words, resting on the verse.",
            "bn": "প্রথম যুগের কয়েকজন কথাটাকে নিয়েছেন উৎসাহ হিসেবে। তাবারীর বর্ণনায় ইবন মাসউদ (রাঃ) মানুষকে বিয়ের মধ্যে সচ্ছলতা খুঁজতে বলেন, আর এ আয়াত শোনান। বাগাভী ও কুরতুবী আনেন উমর (রাঃ)-এর বিস্ময়: আল্লাহ এ কথা বলার পরও মানুষ বিয়ের মধ্যে সচ্ছলতা খোঁজে না কেন! ইবন কাসীর ইবন আবী হাতিমের সূত্রে আবু বকর (রাঃ)-এর একটি কথা আনেন, যা বর্ণনাকারী শুধু \"আমার কাছে পৌঁছেছে\" বলে উল্লেখ করেছেন: বিয়ের ব্যাপারে আল্লাহর আদেশ মানো, তিনি সচ্ছলতার ওয়াদা পূরণ করবেন। এগুলো তাঁদের নিজের কথা, দাঁড়িয়ে আছে এ আয়াতের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "When Riches Do Not Follow",
          "bn": "সচ্ছলতা যখন আসে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi raises the honest objection: we find people who marry and do not become rich. The promise, he has already said, is for those who marry seeking Allah's pleasure and protection from disobeying Him; al-Muyassar likewise speaks of a person who marries for chastity. His first answer is that the enrichment need not last: a single moment of it would make the promise true. Others, he reports, read it as richness of the soul, and he recalls the sound hadith quoted in the reflection on 93:8.",
            "bn": "সৎ পাঠকের মনে যে প্রশ্ন আসবেই, কুরতুবী নিজেই তা তোলেন: আমরা তো দেখি, বিয়ে করেও কেউ কেউ সচ্ছল হয় না। তিনি আগেই বলে রেখেছেন, ওয়াদাটা তাদের জন্য, যারা আল্লাহর সন্তুষ্টি চেয়ে আর তাঁর নাফরমানি থেকে বাঁচতে বিয়ে করে। মুয়াসসারও বলে সেই মানুষের কথা, যে পবিত্র থাকার জন্য বিয়ে করতে চায়। কুরতুবীর প্রথম জবাব, এ সচ্ছলতা চিরস্থায়ী হওয়া শর্ত নয়, এক মুহূর্তের জন্য এলেও ওয়াদা সত্য। তিনি আরও জানান, কারও কারও মতে এ হলো মনের সচ্ছলতা। এ প্রসঙ্গে তিনি যে সহীহ হাদীস মনে করিয়ে দেন, তা ৯৩:৮ আয়াতের আলোচনায় উদ্ধৃত আছে।"
          },
          {
            "en": "He records more answers. Some said riches are not promised in every case: wealth comes and goes, so hope for it. Some understood the words if He wills, as in 6:41, where Allah removes what people call on Him about if He wills. Others took the poverty as need of marriage itself, and the enrichment as the lawful, which keeps people from zina. Al-Baghawi reports two further readings: the riches are contentment, or they are two provisions joined, the husband's and the wife's. These are their readings, and this page adds no guarantee of money to them.",
            "bn": "তিনি আরও কয়েকটি জবাব লিপিবদ্ধ করেন। কেউ বলেন, প্রত্যেকের বেলায় সম্পদের ওয়াদা এখানে নেই। সম্পদ আসে আর যায়, তাই আশা রাখো। কেউ ধরে নেন, এখানে 'তিনি চাইলে' কথাটি উহ্য আছে। যেমন ৬:৪১ আয়াতে, মানুষ যে বিপদে তাঁকে ডাকে, তিনি চাইলে তা দূর করেন। অন্যদের মতে অভাব মানে বিয়েরই অভাব, আর সচ্ছলতা মানে হালাল সঙ্গ, যা মানুষকে যিনা থেকে বাঁচায়। বাগাভী আরও দুটি ব্যাখ্যা জানান: এ সচ্ছলতা হলো অল্পে তুষ্টি, অথবা স্বামী আর স্ত্রীর দুই রিযিক এক হওয়া। এগুলো তাঁদের ব্যাখ্যা। এ লেখা নিজে থেকে কাউকে টাকার নিশ্চয়তা দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Whom Allah Helps",
          "bn": "আল্লাহ সাহায্য করেন যে তিনজনকে"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Qurtubi both bring a hadith of Abu Hurayra (RA) here. At-Tirmidhi (1655), who grades it hasan, records that the Messenger of Allah ﷺ said: \"There are three for whom it is a right upon Allah to help him: The Mujahid in the cause of Allah, the Mukatab who intends to fulfill (the Kitabah), and the one getting married who intends chastity.\" A mukatab is a slave who has contracted to buy his freedom. An-Nasa'i (3218) and Ibn Majah (2518) record it too. What it names is Allah's help, not a sum of money.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই এখানে আবু হুরায়রা (রাঃ)-এর একটি হাদীস আনেন। তিরমিযী (১৬৫৫) এটি বর্ণনা করে হাসান বলেছেন। রাসূলুল্লাহ ﷺ বলেছেন: \"তিনজনকে সাহায্য করা আল্লাহর উপর হক: আল্লাহর পথের মুজাহিদ, যে মুকাতাব চুক্তির অর্থ শোধ করতে চায়, আর যে বিয়ে করে পবিত্র থাকতে চায়।\" মুকাতাব মানে সেই দাস, যে নিজের মুক্তি কেনার চুক্তি করেছে। নাসাঈ (৩২১৮) ও ইবন মাজাহও (২৫১৮) হাদীসটি এনেছেন। এখানে যার কথা আছে তা আল্লাহর সাহায্য, টাকার কোনো অঙ্ক নয়।"
          },
          {
            "en": "Both also recall a marriage made with almost nothing, which al-Bukhari (5087) records from Sahl ibn Sa'd (RA). A Companion who asked to marry a woman could not find even an iron ring and owned only his waist-wrap; the Prophet ﷺ married her to him for what he knew of the Qur'an. Ibn Kathir adds that Allah, in His known generosity, provides what is enough for them both.",
            "bn": "দুজনেই মনে করিয়ে দেন প্রায় খালি হাতে হওয়া এক বিয়ের কথা, যা বুখারী (৫০৮৭) সাহল ইবন সা'দ (রাঃ) থেকে বর্ণনা করেছেন। এক সাহাবী বিয়ে করতে চাইলেন, অথচ লোহার একটা আংটিও জোগাড় করতে পারলেন না, সম্বল শুধু পরনের ইযার। কুরআনের যতটুকু তাঁর জানা ছিল, তার বিনিময়েই নবী ﷺ বিয়েটি দিয়ে দিলেন। ইবন কাসীর যোগ করেন, আল্লাহর চেনা দয়া এই যে তিনি দুজনের জন্য যথেষ্ট রিযিক দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "His Bounty, Then His Knowledge",
          "bn": "আগে তাঁর অনুগ্রহ, তারপর জ্ঞান"
        },
        "p": [
          {
            "en": "Wa-llahu wasi'un 'alim: and Allah is Vast, Knowing. At-Tabari ties the names to the command: Allah is vast in bounty and generous in His gifts, so give your slave women in marriage, for He widens His bounty for them if they are poor; and He knows the poor and the rich among them, and no state of His creatures is hidden from Him. As-Sa'di reads the second name as knowledge of who deserves His bounty, so that He gives each what His knowledge and wisdom require.",
            "bn": "ওয়াল্লাহু ওয়াসিউন আলীম: আর আল্লাহর দান প্রশস্ত, তিনি সব জানেন। তাবারী নাম দুটিকে আদেশের সঙ্গে জুড়ে দেন। আল্লাহর অনুগ্রহ প্রশস্ত, দানে তিনি উদার। তাই তোমাদের দাসীদের বিয়ে দাও, তারা গরিব হলে তিনি নিজ অনুগ্রহে তাদের প্রশস্ততা দেবেন। তাদের মধ্যে কে গরিব, কে ধনী, তিনি জানেন, সৃষ্টির কোনো অবস্থাই তাঁর কাছে লুকানো নয়। সা'দীর কাছে দ্বিতীয় নামটির মানে, তাঁর অনুগ্রহ পাওয়ার যোগ্য কে, তা তিনি জানেন। তাই তাঁর জ্ঞান ও হিকমত যা চায়, প্রত্যেককে তিনি তা-ই দেন।"
          },
          {
            "en": "Where it speaks of masters and slaves, the verse describes its own time. It licenses nothing against any living person or community: no pressure on any woman to marry, no contempt for the poor, none for people whose forebears were once enslaved. Nor does it reproach those who cannot marry or have not married. The next verse, 24:33, turns to people without the means, with patience and with the same bounty. For everyone who has a say in another's marriage, its question stays practical: who near me is waiting, and what could I make easier?",
            "bn": "মনিব আর দাসের কথায় আয়াতটি তার নিজের সময়ের বর্ণনা দেয়। জীবিত কোনো মানুষ বা সমাজের বিরুদ্ধে কোনো কিছুর অনুমতি এতে নেই। কোনো নারীকে বিয়ের জন্য চাপ দেওয়ার অনুমতি নেই। গরিবকে তুচ্ছ করার অনুমতি নেই, যাদের পূর্বপুরুষ একদিন দাসত্বে ছিলেন তাদেরও নয়। যারা বিয়ে করতে পারেনি বা করেনি, তাদের কোনো দোষও আয়াতটি ধরে না। পরের আয়াত ২৪:৩৩ ফেরে সামর্থ্যহীনদের দিকেই, ধৈর্যের কথা আর সেই একই অনুগ্রহের আশা নিয়ে। অন্যের বিয়েতে যার মতামত চলে, তার জন্য প্রশ্নটা একেবারে হাতের কাছের: আমার আশপাশে কে অপেক্ষায় আছে, আর তার কোন কষ্টটা আমি কমাতে পারি?"
          }
        ]
      }
    ]
  },
  "24:33": {
    "sections": [
      {
        "h": {
          "en": "For Those the Last Verse Missed",
          "bn": "আগের আয়াত যাদের ছুঁতে পারেনি"
        },
        "p": [
          {
            "en": "The verse before, 24:32, commands and promises: marry off the unmarried among you, and the righteous among your male and female slaves; if they are poor, Allah will enrich them from His bounty. Then 24:33 turns to those that command cannot yet reach: people unable to marry, people not free to arrange their own lives, and slave women pushed by their masters towards the very indecency this surah opened by condemning.",
            "bn": "ঠিক আগের আয়াত, ২৪:৩২, আদেশ দেয়, প্রতিশ্রুতিও দেয়। তোমাদের অবিবাহিতদের বিয়ে দাও, আর তোমাদের সৎ দাস-দাসীদেরও। তারা গরিব হলে আল্লাহ নিজ অনুগ্রহে তাদের অভাব দূর করবেন। এরপর ২৪:৩৩ ফেরে তাদের দিকে, যাদের কাছে ওই আদেশ এখনো পৌঁছায় না। কেউ বিয়েই করতে পারে না। কেউ নিজের জীবন নিজে সাজানোর মতো স্বাধীন নয়। আর কিছু দাসীকে তাদের মালিকেরা ঠেলে দিচ্ছিল সেই অশ্লীলতার দিকে, যার নিন্দা দিয়েই এ সূরা শুরু হয়েছে।"
          },
          {
            "en": "So the verse holds three rulings at once. Let those who find no means to marry keep chaste. Grant a written contract of freedom to the slave who asks for it, if you see good in him, and help him pay it. Do not force your slave girls into prostitution for worldly gain. In each, someone depends on a person with more power, and the ruling tells the stronger party what it owes the weaker.",
            "bn": "তাই আয়াতটি একসঙ্গে তিনটি বিধান দেয়। বিয়ের সামর্থ্য যাদের নেই, তারা সংযমী থাকুক। যে দাস মুক্তির লিখিত চুক্তি চায়, তার মধ্যে কল্যাণ দেখলে চুক্তি করো, আর সেই অর্থ শোধে তাকে সাহায্য করো। দুনিয়ার লাভের জন্য দাসীদের ব্যভিচারে বাধ্য করো না। প্রতিটিতেই কেউ নির্ভর করছে তার চেয়ে ক্ষমতাবান কারও উপর। আর প্রতিটি বিধান শক্তিমানকে বলে দেয়, দুর্বলের প্রতি তার দায় কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Finding No Way to Marry",
          "bn": "বিয়ের কোনো পথ না পেলে"
        },
        "p": [
          {
            "en": "Wa-l-yasta'fifi alladhina la yajiduna nikahan: and let those who find no marriage keep chaste, that is, work at chastity, as al-Qurtubi explains the verb. At-Tabari and al-Baghawi take them as those who lack the bridal gift and the upkeep. As-Sa'di reads wider: those unable to marry through their own poverty, their guardians' or masters' poverty, or a guardian's refusal they cannot overcome, since the narrower reading would leave out slaves and anyone whose marriage rests with a guardian. Al-Qurtubi likewise calls narrowing the command to the penniless weak.",
            "bn": "ওয়ালইয়াসতা'ফিফিল্লাযীনা লা ইয়াজিদূনা নিকাহা: যারা বিয়ের সুযোগ পায় না, তারা যেন সংযম রক্ষা করে। কুরতুবী ক্রিয়াটির অর্থ বলেন, পবিত্র থাকার চেষ্টা করা, তার পেছনে খাটা। তাবারী আর বাগাভীর মতে এরা তারা, যাদের মোহর আর ভরণপোষণের সামর্থ্য নেই। সা'দী অর্থটা আরও প্রশস্ত করেন: যারা বিয়ে করতে অক্ষম, নিজের দারিদ্র্যে, অভিভাবক বা মালিকের দারিদ্র্যে, কিংবা অভিভাবক রাজি নন আর তাঁকে রাজি করানোর উপায় নেই বলে। কারণ সংকীর্ণ ব্যাখ্যায় দাস-দাসী আর যাদের বিয়ে অভিভাবকের হাতে, তারা বাদ পড়ে যায়। কুরতুবীও আদেশটিকে শুধু টাকাহীনদের মধ্যে আটকে রাখাকে দুর্বল বলেন।"
          },
          {
            "en": "Hatta yughniyahumu llahu min fadlihi: until Allah enriches them from His bounty. As-Sa'di hears a promise to whoever keeps chaste, and a call to wait for relief so the present does not crush him. Al-Qurtubi lists the shapes it may take: the means to marry, a woman content with a small bridal gift, or the desire itself leaving him. Ma'arif al-Qur'an, citing Tafsir Mazhari, adds that the enrichment promised in 24:32 is for those who marry to guard their chastity; whoever lacks the means should wait patiently, helped by fasting often.",
            "bn": "হাত্তা ইউগনিয়াহুমুল্লাহু মিন ফাদলিহ: যতক্ষণ না আল্লাহ নিজ অনুগ্রহে তাদের অভাবমুক্ত করেন। সা'দী এতে শোনেন সংযমী মানুষের জন্য প্রতিশ্রুতি, আর মুক্তির অপেক্ষায় থাকার ডাক, যাতে বর্তমান অবস্থা তাকে পিষে না ফেলে। কুরতুবী সেই সচ্ছলতার কয়েকটি রূপ বলেন: বিয়ের খরচ জুটে যাওয়া, অল্প মোহরে রাজি কোনো নারী পাওয়া, কিংবা কামনাটাই চলে যাওয়া। মাআরিফুল কুরআন তাফসীরে মাযহারীর বরাতে যোগ করে, ২৪:৩২ আয়াতে সচ্ছলতার যে প্রতিশ্রুতি, তা তাদের জন্য, যারা পবিত্রতা রক্ষার জন্য বিয়ে করে। যার সামর্থ্য নেই, সে ধৈর্য ধরে অপেক্ষা করবে, আর বেশি বেশি রোজা রাখবে।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di bring the hadith behind that advice. Al-Bukhari records from 'Abdullah ibn Mas'ud (RA) that they were young and had no wealth when the Prophet ﷺ told them: \"O young people! Whoever among you can marry, should marry, because it helps him lower his gaze and guard his modesty (i.e. his private parts from committing illegal sexual intercourse etc.), and whoever is not able to marry, should fast, as fasting diminishes his sexual power.\" Ibn Kathir also relays 'Ikrima's counsel for a man with desire and no wife: to look into the dominion of the heavens and the earth until Allah enriches him.",
            "bn": "ইবন কাসীর আর সা'দী এ পরামর্শের পেছনের হাদীসটি আনেন। বুখারী আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে বর্ণনা করেন, তাঁরা তখন যুবক, হাতে কোনো সম্পদ নেই, আর নবী ﷺ তাঁদের বললেন: \"হে যুবকেরা! তোমাদের মধ্যে যে বিয়ের সামর্থ্য রাখে, সে যেন বিয়ে করে। কারণ এটা দৃষ্টিকে নিচু রাখতে আর লজ্জাস্থান রক্ষা করতে সাহায্য করে। আর যে বিয়ে করতে পারে না, সে যেন রোজা রাখে, কারণ রোজা তার কামনাকে দমিয়ে রাখে।\" ইবন কাসীর ইকরিমার একটি পরামর্শও আনেন, সেই পুরুষের জন্য যার মনে কামনা জাগে অথচ স্ত্রী নেই: সে আসমান ও জমিনের রাজত্বের দিকে তাকিয়ে চিন্তা করুক, যতক্ষণ না আল্লাহ তাকে সচ্ছল করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Buying Back One's Own Self",
          "bn": "নিজেকে নিজে কিনে নেওয়া"
        },
        "p": [
          {
            "en": "Slavery here is a historical institution, and the verse speaks into it as it stood; nothing below is a programme for present-day politics. Kitaba, al-Baghawi explains, is a contract in which the owner tells his slave: I contract you for a named sum in fixed instalments, and when you have paid it you are free. As-Sa'di sees two goods in it: freedom for the slave, and a fair return for the owner, since a slave working towards release may earn more than he would in bondage. Ma'arif al-Qur'an calls its essence the opening of the doors of freedom.",
            "bn": "দাসপ্রথা এখানে একটি ঐতিহাসিক প্রতিষ্ঠান, আর আয়াতটি কথা বলছে সেই সময়ের বাস্তবতার ভেতরে। নিচের কোনো কথাই আজকের রাজনীতির কর্মসূচি নয়। বাগাভী কিতাবা বুঝিয়ে দেন: মালিক তার দাসকে বলে, এত পরিমাণ অর্থে, নির্দিষ্ট কিস্তিতে, আমি তোমার সঙ্গে চুক্তি করলাম, শোধ হলে তুমি মুক্ত। সা'দী এতে দুটি কল্যাণ দেখেন। দাস পায় মুক্তি, মালিক পায় ন্যায্য বিনিময়। কারণ মুক্তির আশায় খাটা দাস দাসত্বে থাকার চেয়ে বেশি উপার্জন করতে পারে। মাআরিফুল কুরআনের ভাষায়, এর মূল কথা মুক্তির দরজা খুলে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Must the Owner Say Yes?",
          "bn": "মালিককে কি রাজি হতেই হবে"
        },
        "p": [
          {
            "en": "Fa-katibuhum: then contract with them. Is this a duty when the slave asks, or a recommendation? Ibn Kathir sets out both sides. For obligation: 'Ata' was asked whether he must contract a slave he knew had money, and said, I see it as nothing but obligatory. Al-Bukhari mentions without a full chain, as Ibn Kathir notes, that Sirin asked Anas (RA) for a contract and was refused; 'Umar (RA) told Anas to grant it, struck him with his whip when he refused, and recited the verse.",
            "bn": "ফাকাতিবূহুম: তবে তাদের সঙ্গে চুক্তি করো। দাস চাইলে এটা কি মালিকের উপর ফরজ, নাকি কেবল উত্তম? ইবন কাসীর দুই পক্ষই তুলে ধরেন। ফরজের পক্ষে: আতাকে জিজ্ঞেস করা হয়েছিল, যে দাসের কাছে টাকা আছে বলে জানি, তার সঙ্গে চুক্তি করা কি আমার উপর ওয়াজিব? তিনি বলেন, আমি তো একে ওয়াজিব ছাড়া আর কিছু দেখি না। ইবন কাসীর জানান, বুখারী পূর্ণ সনদ ছাড়া উল্লেখ করেছেন: সীরীন আনাস (রাঃ)-এর কাছে চুক্তি চাইলেন, তিনি রাজি হলেন না। উমর (রাঃ) আনাসকে চুক্তি করতে বললেন। তিনি অস্বীকার করলে উমর তাঁকে চাবুক দিয়ে মারলেন আর আয়াতটি তিলাওয়াত করলেন।"
          },
          {
            "en": "Anas then wrote the contract. Ibn Kathir adds that at-Tabari has 'Umar's words, you shall certainly contract him, with a chain he calls sahih. Ad-Dahhak called the command a firm resolve, which Ibn Kathir notes was ash-Shafi'i's earlier view. At-Tabari himself chooses obligation: the command's plain form is a command, and Allah's command binds unless the Book or the sunnah shows it to be a recommendation. Al-Qurtubi lists 'Ikrima, Masruq, 'Amr ibn Dinar and others on this side.",
            "bn": "এরপর আনাস চুক্তি লিখে দেন। ইবন কাসীর আরও জানান, তাবারীর কাছে উমরের কথাটি আছে, 'তুমি অবশ্যই তার সঙ্গে চুক্তি করবে', আর এর সনদকে তিনি সহীহ বলেন। দাহহাক এ আদেশকে বলেছেন দৃঢ় নির্দেশ। ইবন কাসীরের ভাষ্যে এটাই ছিল শাফিঈর পুরনো মত। তাবারী নিজেও ফরজের মতটি বেছে নেন। তাঁর যুক্তি, আয়াতের বাহ্যিক রূপ আদেশের, আর আল্লাহর আদেশ মানা বাধ্যতামূলক, যতক্ষণ না কিতাব বা সুন্নাহ দেখায় যে এটা কেবল উৎসাহ। কুরতুবী এ পক্ষে ইকরিমা, মাসরূক, আমর ইবন দীনার প্রমুখের নাম দেন।"
          },
          {
            "en": "On the other side, Ibn Kathir says many scholars took it as guidance and recommendation, leaving the owner free. Ash-Sha'bi said: if he wishes he contracts him, and if not, not. Malik said he had never heard of any imam forcing a man to contract his slave; it is a permission from Allah to people, not a duty. Ath-Thawri and Abu Hanifa held the same, and ash-Shafi'i in his later view. Al-Qurtubi argues that the command hangs on the owner knowing good in the slave, an inward matter left to the owner's own word. The disagreement stands.",
            "bn": "অন্য পক্ষে ইবন কাসীর বলেন, অনেক আলেম একে পথনির্দেশ ও উৎসাহ হিসেবে নিয়েছেন। তাঁদের মতে মালিক স্বাধীন। শা'বী বলেন, চাইলে চুক্তি করবে, না চাইলে করবে না। মালিক বলেন, কোনো ইমাম কাউকে তার দাসের সঙ্গে চুক্তি করতে বাধ্য করেছেন, এমন কথা তিনি কখনো শোনেননি। এটা আল্লাহর পক্ষ থেকে মানুষকে দেওয়া অনুমতি, ফরজ নয়। সাওরী আর আবু হানীফার মতও এটাই, আর শাফিঈর পরের মতও। কুরতুবীর যুক্তি, আদেশটি ঝুলে আছে মালিকের এই জানার উপর যে দাসের মধ্যে কল্যাণ আছে। এটা ভেতরের ব্যাপার, তাই মালিকের কথাই সেখানে ধরা হবে। মতভেদটা এভাবেই রয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Good That Lives Within Him",
          "bn": "যে কল্যাণ তার ভেতরে থাকে"
        },
        "p": [
          {
            "en": "In 'alimtum fihim khayran: if you know good in them. Ibn Kathir gathers the readings: some said trustworthiness, some truthfulness, some wealth, some a means of livelihood and earning. At-Tabari weighs them and chooses a strength to work and earn, faithfulness to what the slave has bound himself to, and truthful speech. He sets wealth aside with a point of grammar. The verse says fihim, in them, and wealth is not in a slave; at most it is with him or his.",
            "bn": "ইন আলিমতুম ফীহিম খাইরা: যদি তোমরা তাদের মধ্যে কল্যাণ দেখতে পাও। ইবন কাসীর ব্যাখ্যাগুলো একসঙ্গে আনেন। কেউ বলেছেন আমানতদারি, কেউ সত্যবাদিতা, কেউ সম্পদ, কেউ জীবিকার উপায় ও উপার্জনের সামর্থ্য। তাবারী এগুলো মেপে দেখে বেছে নেন তিনটি গুণ: খেটে উপার্জনের শক্তি, নিজের উপর যে দায় নিয়েছে তা পূরণ করা, আর কথায় সত্যবাদিতা। সম্পদের ব্যাখ্যা তিনি সরিয়ে রাখেন ব্যাকরণের যুক্তিতে। আয়াত বলছে ফীহিম, তাদের মধ্যে। সম্পদ দাসের ভেতরে থাকে না, বড়জোর তার কাছে থাকে বা তার মালিকানায় থাকে।"
          },
          {
            "en": "As-Sa'di reads khayr as the ability to earn together with soundness in religion. He then draws out the verse's other side: an owner is not commanded to begin a contract the slave never asked for, and if he knows the opposite of good, that the man has no way to earn and would become a burden on people, or would use his freedom for corruption, he is not commanded to contract him and is even told not to.",
            "bn": "সা'দী খাইর বলতে বোঝেন উপার্জনের সামর্থ্য আর দ্বীনের সঠিকতা, দুটো একসঙ্গে। তারপর তিনি আয়াতের উল্টো দিকটাও বের করে আনেন। দাস নিজে না চাইলে মালিককে আগ বাড়িয়ে চুক্তি করতে বলা হয়নি। আর মালিক যদি কল্যাণের উল্টোটা জানে, যেমন লোকটির উপার্জনের কোনো পথ নেই, মুক্ত হলে সে মানুষের উপর বোঝা হবে, কিংবা স্বাধীনতা পেয়ে ফাসাদে জড়াবে, তবে তাকে চুক্তির আদেশ দেওয়া হয়নি, বরং নিষেধই করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wealth That Was His First",
          "bn": "যে সম্পদ আগে তাঁরই ছিল"
        },
        "p": [
          {
            "en": "Wa-atuhum min mali llahi alladhi atakum: and give them from the wealth of Allah which He has given you. Ibn Kathir reports three answers. The owner should reduce part of the contract: so Ibn 'Abbas through 'Ali ibn Abi Talha, and Mujahid and 'Ata', with amounts given as a quarter, a third or a half. Or it is the share Allah set for them in zakat: so al-Hasan, Zayd ibn Aslam and his son 'Abd ar-Rahman, and Muqatil ibn Hayyan, a view at-Tabari chooses.",
            "bn": "ওয়া আতূহুম মিম মালিল্লাহিল্লাযী আতাকুম: আর আল্লাহ তোমাদের যে সম্পদ দিয়েছেন, তা থেকে তাদের দাও। ইবন কাসীর তিনটি উত্তর আনেন। এক, মালিক চুক্তির অর্থ থেকে কিছু কমিয়ে দেবে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ), আর মুজাহিদ ও আতা এ মতের। পরিমাণ নিয়ে কেউ বলেছেন এক-চতুর্থাংশ, কেউ এক-তৃতীয়াংশ, কেউ অর্ধেক। দুই, এ হলো যাকাতে আল্লাহর নির্ধারিত তাদের অংশ। এ মত হাসান, যায়দ ইবন আসলাম ও তাঁর ছেলে আবদুর রহমান, আর মুকাতিল ইবন হাইয়ানের। তাবারী এ মতটিই বেছে নেন।"
          },
          {
            "en": "His reason: the command binds, and no one has a binding claim on another Muslim's wealth except what Allah set for the zakat recipients, among whom are those in bondage, fi r-riqab, in 9:60. The third answer is that everyone is urged to help: so an-Nakha'i and Qatadah; Ibn 'Abbas said Allah commanded the believers to help in freeing slaves. Ibn Kathir calls the first view the best known. As-Sa'di keeps the reduction, the help of others and the zakat share together.",
            "bn": "তাবারীর যুক্তি, আদেশটি বাধ্যতামূলক। আর এক মুসলিমের সম্পদে অন্যের বাধ্যতামূলক হক নেই, শুধু যাকাতের হকদারদের জন্য আল্লাহ যা নির্ধারণ করেছেন তা ছাড়া। ৯:৬০ আয়াতে সেই হকদারদের মধ্যে আছে ফির রিকাব, অর্থাৎ যারা দাসত্বে আবদ্ধ। তিন, সবাইকে সাহায্যে উৎসাহ দেওয়া হয়েছে। নাখঈ ও কাতাদার মত এটাই। ইবন আব্বাস (রাঃ) বলেন, আল্লাহ মু'মিনদের আদেশ দিয়েছেন দাসমুক্তিতে সাহায্য করতে। ইবন কাসীর প্রথম মতটিকে সবচেয়ে প্রসিদ্ধ বলেন। সা'দী মালিকের ছাড় দেওয়া, অন্যদের সাহায্য আর যাকাতের অংশ, তিনটিকেই একসঙ্গে রাখেন।"
          },
          {
            "en": "The Companions' practice shows the spirit. Ibn Kathir relays that 'Umar (RA) handed his contracted slave Abu Umayya back his first instalment to put towards his contract, saying he feared he would not live to the last; 'Ikrima called it the first instalment paid in Islam. Ibn 'Umar (RA) reduced only at the end, fearing the slave might fail and his gift return to him. At-Tabari relays from 'Ali (RA) a quarter of the contract; a version raising it to the Prophet ﷺ Ibn Kathir calls gharib, its raising munkar.",
            "bn": "সাহাবীদের আমলে এর প্রাণটা বোঝা যায়। ইবন কাসীর বর্ণনা করেন, উমর (রাঃ)-এর সঙ্গে চুক্তিবদ্ধ দাস আবু উমাইয়া প্রথম কিস্তি নিয়ে এলে তিনি তা ফিরিয়ে দেন, যাতে সে তা নিজের চুক্তি শোধে লাগায়। তাঁর কথা, শেষ কিস্তি পর্যন্ত বেঁচে থাকব কি না, সে ভয় আমার আছে। ইকরিমা বলেন, এটাই ইসলামে আদায় হওয়া প্রথম কিস্তি। ইবন উমর (রাঃ) ছাড় দিতেন শুধু শেষে, এই ভয়ে যে দাস শোধ করতে না পারলে তাঁর দান আবার তাঁর কাছেই ফিরে আসবে। তাবারী আলী (রাঃ) থেকে চুক্তির এক-চতুর্থাংশের কথা আনেন। কথাটিকে নবী ﷺ পর্যন্ত পৌঁছানো এক বর্ণনাকে ইবন কাসীর গরীব বলেন, আর নবীর দিকে তা সম্পৃক্ত করাকে মুনকার।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Women Who Complained",
          "bn": "দুই দাসীর নালিশ"
        },
        "p": [
          {
            "en": "The third ruling ends a Jahiliyya custom: Ibn Kathir explains that an owner would send his slave woman out to commit zina and take a levy from her, and Islam forbade it. Muslim records in his Sahih from Jabir: \"A slave girl of 'Abdullah ibn Ubayy ibn Salul called Musayka, and another called Umayma: he used to compel the two of them to zina. They complained of it to the Prophet ﷺ, and Allah sent down: 'And do not compel your slave girls to prostitution' up to His words 'Forgiving, Merciful.'\" (our translation)",
            "bn": "তৃতীয় বিধানটি একটি প্রথার জবাব। ইবন কাসীর ব্যাখ্যা করেন, জাহিলী যুগে কারও দাসী থাকলে সে তাকে ব্যভিচারে পাঠাত আর তার কাছ থেকে নির্দিষ্ট কর আদায় করত। ইসলাম এসে তা নিষেধ করল। মুসলিম তাঁর সহীহ গ্রন্থে জাবির (রাঃ) থেকে বর্ণনা করেন: \"আবদুল্লাহ ইবন উবাই ইবন সালূলের এক দাসীর নাম মুসাইকা, আরেকজনের নাম উমাইমা। সে তাদের দুজনকে ব্যভিচারে বাধ্য করত। তারা নবী ﷺ-এর কাছে এ নিয়ে নালিশ করল। তখন আল্লাহ নাযিল করলেন: 'তোমাদের দাসীদের ব্যভিচারে বাধ্য করো না' থেকে 'ক্ষমাশীল, পরম দয়ালু' পর্যন্ত।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Muslim's report is not the only account of the occasion. Az-Zuhri, as-Suddi and Muqatil ibn Hayyan give other versions, with a woman named Mu'adha and differing details; they are mentioned here, not retold. Al-Qurtubi says the verse came down about this man and the hypocrites who did as he did. It licenses nothing against any living person or community.",
            "bn": "আয়াতের উপলক্ষ নিয়ে মুসলিমের বর্ণনাই একমাত্র বিবরণ নয়। যুহরী, সুদ্দী আর মুকাতিল ইবন হাইয়ান অন্য বিবরণ দেন, তাতে মুআযা নামের এক দাসীর কথা আছে, খুঁটিনাটিও ভিন্ন। এখানে সেগুলো শুধু উল্লেখ করা হলো, বিস্তারিত বলা হলো না। কুরতুবী বলেন, আয়াতটি নেমেছে এই লোক আর তার মতো কাজ করা মুনাফিকদের ব্যাপারে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "If They Desire Chastity",
          "bn": "তারা যদি পবিত্র থাকতে চায়"
        },
        "p": [
          {
            "en": "In aradna tahassunan: if they desire chastity. Does the condition mean compulsion is allowed when a woman does not want chastity? Every commentator here says no, though they explain it differently. Ibn Kathir: the phrase follows what usually happened, so no contrary meaning is drawn from it. Al-Qurtubi, following Ibn al-'Arabi, and as-Sa'di: compulsion is only conceivable when she wants to stay chaste; if she wants zina there is no compulsion, and as-Sa'di adds that her master is then bound to stop her.",
            "bn": "ইন আরাদনা তাহাসসুনা: যদি তারা পবিত্র থাকতে চায়। তাহলে কি দাসী পবিত্রতা না চাইলে জোর করা বৈধ? এখানকার প্রত্যেক তাফসীরকার বলেন, না, তবে ব্যাখ্যা দেন ভিন্ন ভিন্ন। ইবন কাসীরের মতে শর্তটি এসেছে সাধারণত যা ঘটত সেই অবস্থা ধরে, তাই এর উল্টো অর্থ টানা যাবে না। কুরতুবী, ইবনুল আরাবীর অনুসরণে, আর সা'দী বলেন: বাধ্য করার কথা ভাবাই যায় শুধু তখন, যখন সে পবিত্র থাকতে চায়। সে নিজেই ব্যভিচার চাইলে সেখানে জোরের প্রশ্ন ওঠে না। সা'দী যোগ করেন, তখন তাকে থামানো মালিকের উপর ফরজ।"
          },
          {
            "en": "Az-Zajjaj and al-Husayn ibn al-Fadl, al-Qurtubi reports, moved the clause back to the command of 24:32 to marry off the unmarried, a view he counts as weak. Ma'arif al-Qur'an notes the consensus that compulsion is barred whether or not the woman voices that wish. Then li-tabtaghu 'arada l-hayati d-dunya: to seek the passing goods of this life. Ibn Kathir names them as her earnings, her bridal payments and her children, and adds the Prophet's ﷺ word, in Muslim from Rafi' ibn Khadij: \"The price of a dog is evil, the earning of a prostitute is evil and the earning of a cupper is evil.\"",
            "bn": "কুরতুবী জানান, যাজ্জাজ আর হুসাইন ইবনুল ফাদল এ অংশটিকে ফিরিয়ে নিয়ে গেছেন ২৪:৩২ আয়াতে অবিবাহিতদের বিয়ে দেওয়ার আদেশের সঙ্গে। কুরতুবী এ মতকে দুর্বল গণ্য করেন। মাআরিফুল কুরআন উম্মাহর ঐকমত্যের কথা বলে: দাসী সে ইচ্ছা প্রকাশ করুক বা না করুক, জোর করা নিষিদ্ধ। তারপর লিতাবতাগূ আরাদাল হায়াতিদ দুনইয়া: দুনিয়ার ক্ষণিকের সামগ্রী পাওয়ার জন্য। ইবন কাসীর এর অর্থ বলেন তাদের উপার্জন, তাদের বিনিময়ের অর্থ আর তাদের সন্তান। সঙ্গে আনেন নবী ﷺ-এর কথা, মুসলিমে রাফি' ইবন খাদীজ (রাঃ) থেকে: \"কুকুরের মূল্য নিকৃষ্ট, ব্যভিচারিণীর উপার্জন নিকৃষ্ট, আর শিঙা লাগানো লোকের উপার্জন নিকৃষ্ট।\""
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Facing the Forced",
          "bn": "জোরের শিকারের দিকে রহমত"
        },
        "p": [
          {
            "en": "Wa-man yukrihhunna fa-inna llaha min ba'di ikrahihinna ghafurun rahim: and whoever compels them, then after their compulsion Allah is Forgiving, Merciful. To whom? Ibn Kathir and at-Tabari answer: to the women, and the sin lies on whoever forced them. So said Ibn 'Abbas, Mujahid, Qatadah, az-Zuhri and Zayd ibn Aslam, and al-Hasan would say, to them, by Allah, to them, by Allah. Al-Muyassar says the same.",
            "bn": "ওয়া মাই ইউকরিহহুন্না ফাইন্নাল্লাহা মিম বা'দি ইকরাহিহিন্না গাফূরুর রাহীম: আর যে তাদের বাধ্য করে, তবে বাধ্য করার পর আল্লাহ ক্ষমাশীল, পরম দয়ালু। কার প্রতি? ইবন কাসীর আর তাবারীর উত্তর, ওই নারীদের প্রতি, আর গুনাহ তার ঘাড়ে, যে তাদের বাধ্য করেছে। এ কথা ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা, যুহরী আর যায়দ ইবন আসলামের। হাসান বলতেন, তাদের প্রতি, আল্লাহর কসম, তাদের প্রতি, আল্লাহর কসম। মুয়াসসারও একই কথা বলে।"
          },
          {
            "en": "Ma'arif al-Qur'an, from Mazhari, agrees: the woman forced is pardoned, and the sin passes to whoever forced her. As-Sa'di hears in the ending an invitation to the forcer too: let him repent and leave what angers Allah, and Allah will forgive him. And he shames that master gently: it does not befit you that your slave women should be more chaste than you, while you do this to them for a passing trifle.",
            "bn": "মাআরিফুল কুরআন মাযহারীর বরাতে একমত: জোরের শিকার দাসী ক্ষমা পায়, আর গুনাহ চলে যায় যে জোর করেছে তার ঘাড়ে। সা'দী আয়াতের শেষাংশে যে জোর করেছে তার জন্যও আহ্বান শোনেন: সে তওবা করুক, আল্লাহ যাতে অসন্তুষ্ট হন তা ছেড়ে দিক, তবে আল্লাহ তাকেও ক্ষমা করবেন। ওই মালিককে তিনি নরম ভাষায় লজ্জাও দেন: তোমার দাসীরা তোমার চেয়ে বেশি পবিত্র থাকবে, আর তুমি দুনিয়ার ক্ষণিকের সামান্য লাভের জন্য তাদের সঙ্গে এমন করবে, এ তোমাকে মানায় না।"
          },
          {
            "en": "The verse describes what it describes: people without the means to marry, slaves seeking their freedom, slave women forced by a master, and a single hypocrite. It licenses nothing against any poor person, any woman, or any living community. What it leaves the reader is narrower and harder: wherever someone's chastity, freedom or honour waits on your choice, you are the one the verse is speaking to. The verse after it, 24:34, calls these clear signs and an admonition for the God-fearing.",
            "bn": "আয়াতটি যা বর্ণনা করে, ঠিক তাই বর্ণনা করে: বিয়ের সামর্থ্যহীন মানুষ, মুক্তি চাওয়া দাস, মালিকের জোরের শিকার দাসী, আর একজন মুনাফিক। কোনো গরিব মানুষ, কোনো নারী বা কোনো জীবিত সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুর অনুমতি দেয় না। পাঠকের জন্য যা থাকে, তা আরও সরু আর আরও কঠিন। কারও পবিত্রতা, মুক্তি বা সম্মান যেখানে আপনার সিদ্ধান্তের অপেক্ষায়, সেখানে আয়াত আপনাকেই সম্বোধন করছে। পরের আয়াত, ২৪:৩৪, এগুলোকে বলে সুস্পষ্ট নিদর্শন আর মুত্তাকীদের জন্য উপদেশ।"
          }
        ]
      }
    ]
  },
  "24:35": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Clear Signs",
          "bn": "সুস্পষ্ট আয়াতের ঠিক পরে"
        },
        "p": [
          {
            "en": "Allahu nuru-s-samawati wal-ard: Allah is the light of the heavens and the earth. The verse follows directly on 24:34, We have sent down to you clear signs, an example from those who passed before you and an admonition for the God-fearing. At-Tabari builds his reading on that order. Continuing the praise begun there is likelier, he argues, than a change of subject, so the sense runs: We sent you clear signs and guided you by them, for I am the Guide of the people of the heavens and the earth.",
            "bn": "আল্লাহু নূরুস সামাওয়াতি ওয়াল আরদ: আল্লাহ আসমান ও যমীনের আলো। আয়াতটি এসেছে ঠিক ২৪:৩৪-এর পরে, যেখানে বলা হয়েছে: আমি তোমাদের কাছে নাযিল করেছি সুস্পষ্ট আয়াত, পূর্ববর্তীদের দৃষ্টান্ত আর মুত্তাকীদের জন্য উপদেশ। তাবারী এই ক্রমের উপর তাঁর ব্যাখ্যা দাঁড় করান। তাঁর যুক্তি, যাঁর প্রশংসা দিয়ে কথা শুরু, তাঁর প্রশংসাতেই কথা এগোবে, প্রসঙ্গ হঠাৎ বদলাবে না। তাই অর্থ দাঁড়ায়: আমি তোমাদের সুস্পষ্ট আয়াত দিয়েছি, সেগুলো দিয়ে পথ দেখিয়েছি, কারণ আমিই আসমান ও যমীনের অধিবাসীদের পথপ্রদর্শক।"
          },
          {
            "en": "After that statement about Allah, the next sentence, mathalu nurihi, the likeness of His light, is openly a similitude, and the verse names its own genre at the close: and Allah presents examples for the people. As-Sa'di says examples bring meanings grasped by the mind near to things grasped by the senses. Then he advises: be occupied with pondering them and understanding them, not with objecting to them, for He knows and you do not.",
            "bn": "আল্লাহ সম্পর্কে এই ঘোষণার পরের বাক্য, মাসালু নূরিহী, তাঁর আলোর দৃষ্টান্ত, খোলাখুলিই উপমা। আয়াতের শেষে নিজেই জানিয়ে দেয় এটা কোন ধরনের কথা: আল্লাহ মানুষের জন্য দৃষ্টান্ত পেশ করেন। সা'দী বলেন, দৃষ্টান্ত বুদ্ধিতে ধরা অর্থকে ইন্দ্রিয়ে ধরা জিনিসের কাছে টেনে আনে। তারপর তাঁর উপদেশ: এসব দৃষ্টান্ত নিয়ে ভাবুন, বুঝুন, আপত্তি তুলতে ব্যস্ত হবেন না। তিনি জানেন, আপনারা জানেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Guide, Director, Illuminer",
          "bn": "পথপ্রদর্শক, পরিচালক, আলোদাতা"
        },
        "p": [
          {
            "en": "The early authorities gloss the first sentence in several ways. Ibn 'Abbas, in the report of 'Ali ibn Abi Talha, says it means the Guide of the people of the heavens and the earth; at-Tabari, Ibn Kathir and al-Baghawi all carry it. At-Tabari adds from Anas ibn Malik: my God says, My light is My guidance. This is the reading at-Tabari chose: by His light they are guided to the truth, and by His guidance they are kept from the bewilderment of going astray.",
            "bn": "প্রথম বাক্যের ব্যাখ্যা আদি যুগের আলেমরা কয়েকভাবে দিয়েছেন। আলী ইবন আবী তালহার বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, এর অর্থ আসমান ও যমীনের অধিবাসীদের পথপ্রদর্শক। তাবারী, ইবন কাসীর ও বাগাভী তিনজনই এটি এনেছেন। তাবারী আনাস ইবন মালিক (রাঃ)-এর কথাও যোগ করেন: আমার ইলাহ বলেন, আমার আলো হল আমার হিদায়াত। তাবারী এই ব্যাখ্যাটিই বেছে নেন। তাঁর ভাষায়, তাঁর আলোয় তারা সত্যের পথ পায়, আর তাঁর হিদায়াতে গোমরাহির দিশাহারা অবস্থা থেকে রক্ষা পায়।"
          },
          {
            "en": "Others read it differently. Mujahid and Ibn 'Abbas, through Ibn Jurayj, say He directs the affair in them, their stars, their sun and their moon. Al-Baghawi and al-Qurtubi give, from Ubayy ibn Ka'b, al-Hasan and Abu-l-'Aliya, the Adorner: He adorned the sky with sun, moon and stars, and the earth with prophets, scholars and believers. Ad-Dahhak, in al-Baghawi, says the Illuminer, who lit the sky with angels and the earth with prophets. As-Suddi, in Ibn Kathir, says by His light the heavens and the earth shone.",
            "bn": "অন্যরা ভিন্নভাবে পড়েছেন। ইবন জুরাইজের সূত্রে মুজাহিদ ও ইবন আব্বাস (রাঃ) বলেন, তিনি এ দুয়ের সব বিষয় পরিচালনা করেন, এদের তারা, সূর্য আর চাঁদ। বাগাভী ও কুরতুবী উবাই ইবন কা'ব (রাঃ), হাসান ও আবুল আলিয়া থেকে আনেন 'সাজানেওয়ালা' অর্থটি: তিনি আকাশ সাজিয়েছেন সূর্য, চাঁদ ও তারা দিয়ে, আর যমীন সাজিয়েছেন নবী, আলেম ও মুমিনদের দিয়ে। বাগাভীর বর্ণনায় দাহহাক বলেন, আলোদাতা: তিনি আকাশ আলোকিত করেছেন ফেরেশতা দিয়ে, যমীন নবীদের দিয়ে। ইবন কাসীরের বর্ণনায় সুদ্দী বলেন, তাঁর আলোতেই আসমান ও যমীন আলোকিত হয়েছে।"
          },
          {
            "en": "Al-Qurtubi sets out one more reading: by Him and by His power their lights shine and their affairs stand upright, which he gives as the sense of what Mujahid, az-Zuhri and others said. He judges it more comprehensive of the meanings than the gloss Guide. The Muyassar joins two of the readings in one line: He directs the affair in them and guides their people, and without His light the darknesses would pile one on another.",
            "bn": "কুরতুবী আরেকটি ব্যাখ্যা দেন: তাঁরই দ্বারা, তাঁর কুদরতে এদের আলো জ্বলে, এদের সব কাজ ঠিকঠাক চলে। তাঁর মতে মুজাহিদ, যুহরী ও অন্যদের কথার মর্ম এটাই। এই ব্যাখ্যাকে তিনি 'পথপ্রদর্শক' অর্থের চেয়ে বেশি অর্থ ধারণকারী মনে করেন। মুয়াসসার এক বাক্যে দুটি ব্যাখ্যা মিলিয়ে দেয়: তিনি আসমান ও যমীনের সব বিষয় পরিচালনা করেন, এদের অধিবাসীদের পথ দেখান। তাঁর আলো না থাকলে অন্ধকার একটার উপর আরেকটা জমে উঠত।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Accounts of the Name",
          "bn": "নামটির দুই রকম ব্যাখ্যা"
        },
        "p": [
          {
            "en": "On what the name says of Allah Himself, the commentators differ, and the difference is theirs to state. As-Sa'di reads the light as both sensory and of meaning. He writes that Allah in His essence is light and His veil is light, and that by Him the Throne, the Footstool, the sun, the moon and Paradise are lit. The light of meaning also returns to Him: His Book is light, His law is light, and faith and knowledge in the hearts of His messengers and believers are light.",
            "bn": "নামটি আল্লাহ সম্পর্কে নিজে কী বলে, এ প্রশ্নে তাফসীরকারদের মত ভিন্ন। মতভেদটা তাঁদের, তাই তাঁদের মুখেই থাকুক। সা'দী আলোকে পড়েন ইন্দ্রিয়গ্রাহ্য ও অর্থগত, দুই অর্থেই। তিনি লেখেন, আল্লাহ সত্তাগতভাবে আলো, তাঁর পর্দাও আলো। তাঁরই দ্বারা আলোকিত আরশ, কুরসী, সূর্য, চাঁদ ও জান্নাত। অর্থগত আলোও ফিরে যায় তাঁরই দিকে: তাঁর কিতাব আলো, তাঁর শরীয়ত আলো, আর তাঁর রাসূলদের ও মুমিন বান্দাদের অন্তরের ঈমান ও মারিফাত আলো।"
          },
          {
            "en": "In al-Qurtubi's account, light in Arab speech is what the eye perceives, and it is used figuratively for meanings that are sound and clear. So it may be said of Allah by way of praise, he writes, because He brought things into being and the light of all things begins from Him, while He is not among the lights the eye perceives. Ma'arif al-Qur'an says the word here is meant as Munawwir, He who gives light, and reports agreement on it among scholars.",
            "bn": "কুরতুবীর ব্যাখ্যায়, আরবদের কথায় নূর হল চোখে দেখা আলো। রূপক অর্থে শব্দটি খাটে সঠিক ও স্পষ্ট অর্থের বেলায়। তিনি লেখেন, প্রশংসার দিক থেকে আল্লাহর ক্ষেত্রে এ শব্দ বলা যায়, কারণ তিনিই সবকিছু অস্তিত্বে এনেছেন, সব জিনিসের আলোর সূচনা তাঁর কাছ থেকে। তবে তিনি চোখে দেখা আলোর কোনোটি নন। মাআরিফুল কুরআন বলে, এখানে শব্দটির উদ্দেশ্য মুনাওয়ির, অর্থাৎ যিনি আলো দান করেন, আর এ বিষয়ে আলেমদের ঐকমত্যের কথা জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Light Is Pictured",
          "bn": "দৃষ্টান্তটি কার আলোর"
        },
        "p": [
          {
            "en": "Mathalu nurihi, the likeness of his light: to whom does the pronoun return? Ibn Kathir names two views. On the first it returns to Allah, the likeness of His guidance in the believer's heart, which he credits to Ibn 'Abbas. On the second it returns to the believer, whom the context implies. Al-Baghawi reports that Ibn Mas'ud recited it the likeness of His light in the heart of the believer, and that Sa'id ibn Jubayr reported from Ibn 'Abbas: the likeness of His light which He gave the believer.",
            "bn": "মাসালু নূরিহী, তার আলোর দৃষ্টান্ত। এখানে সর্বনামটি কার দিকে ফিরেছে? ইবন কাসীর দুটি মত উল্লেখ করেন। প্রথম মতে তা ফিরেছে আল্লাহর দিকে, অর্থাৎ মুমিনের অন্তরে তাঁর হিদায়াতের দৃষ্টান্ত। এ মত তিনি ইবন আব্বাস (রাঃ)-এর বলে জানান। দ্বিতীয় মতে তা ফিরেছে মুমিনের দিকে, প্রসঙ্গ থেকেই যাকে বোঝা যায়। বাগাভী জানান, ইবন মাসউদ (রাঃ) পড়তেন: মুমিনের অন্তরে তাঁর আলোর দৃষ্টান্ত। আর সাঈদ ইবন জুবাইর ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: তাঁর সেই আলোর দৃষ্টান্ত, যা তিনি মুমিনকে দিয়েছেন।"
          },
          {
            "en": "Ubayy ibn Ka'b, in at-Tabari and Ibn Kathir, takes it of the believer: Allah began with the light of Himself, then mentioned the light of the believer. Ubayy recited it the likeness of the light of whoever believes in Him, a servant in whose breast Allah placed the Qur'an and faith. Sa'id ibn Jubayr and ad-Dahhak say the same in at-Tabari. A second line takes it of Muhammad ﷺ. Asked by Ibn 'Abbas, Ka'b al-Ahbar said: the likeness of His light is the likeness of Muhammad ﷺ. At-Tabari also has Sa'id ibn Jubayr saying Muhammad ﷺ.",
            "bn": "তাবারী ও ইবন কাসীরের বর্ণনায় উবাই ইবন কা'ব (রাঃ) একে মুমিনের দিকে নেন: আল্লাহ শুরু করেছেন নিজের আলোর কথা দিয়ে, তারপর বলেছেন মুমিনের আলোর কথা। উবাই (রাঃ) পড়তেন: যে তাঁর প্রতি ঈমান এনেছে, তার আলোর দৃষ্টান্ত। অর্থাৎ এমন বান্দা, যার বুকে আল্লাহ কুরআন ও ঈমান রেখে দিয়েছেন। তাবারীতে সাঈদ ইবন জুবাইর ও দাহহাকও একই কথা বলেন। দ্বিতীয় ধারার মতে এ দৃষ্টান্ত মুহাম্মাদ ﷺ-এর। ইবন আব্বাস (রাঃ)-এর প্রশ্নের জবাবে কা'ব আল-আহবার বলেন, তাঁর আলোর দৃষ্টান্ত মুহাম্মাদ ﷺ-এর দৃষ্টান্ত। তাবারী সাঈদ ইবন জুবাইর থেকেও 'মুহাম্মাদ ﷺ' কথাটি আনেন।"
          },
          {
            "en": "A third line takes it of the Qur'an: al-Hasan says the likeness of this Qur'an in the heart, and Ibn Zayd the light of the Qur'an sent down to His messenger and servants. Ibn 'Abbas, through al-'Awfi, calls it a parable for obedience to Him, which Allah named light. At-Tabari judges the Qur'an reading soundest. Al-Qurtubi relays Ibn 'Atiyya's objection that these views return the pronoun to someone not yet mentioned. The article picks none of them.",
            "bn": "তৃতীয় ধারা একে কুরআনের দিকে নেয়। হাসান বলেন, অন্তরে এই কুরআনের দৃষ্টান্ত। ইবন যায়দ বলেন, তাঁর রাসূল ও বান্দাদের উপর নাযিল হওয়া কুরআনের আলো। আওফীর সূত্রে ইবন আব্বাস (রাঃ) একে বলেন তাঁর আনুগত্যের দৃষ্টান্ত, যাকে আল্লাহ আলো নাম দিয়েছেন। তাবারীর মতে কুরআনের ব্যাখ্যাটিই সবচেয়ে সঠিক। কুরতুবী ইবন আতিয়্যার আপত্তি তুলে ধরেন যে এসব মতে সর্বনাম এমন কারও দিকে ফেরে, যার উল্লেখ আগে আসেনি। এ লেখা এদের কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Niche, Wick and Glass",
          "bn": "তাক, সলতে আর কাঁচ"
        },
        "p": [
          {
            "en": "Ka-mishkatin: like a niche. Al-Qurtubi defines it as a recess in the wall with no opening through it, citing Ibn Jubayr and most commentators, and notes that it gathers light, so a lamp shines brighter there. The Muyassar and as-Sa'di agree: it keeps the lamp's light from scattering. Ibn Kathir prefers another gloss, from Ibn 'Abbas, Mujahid and Muhammad ibn Ka'b: the place of the wick in the lamp, since within it a lamp follows.",
            "bn": "কামিশকাতিন: যেন একটি তাক। কুরতুবী ইবন জুবাইর ও অধিকাংশ তাফসীরকারের বরাতে এর সংজ্ঞা দেন: দেয়ালের এমন খোপ, যার ভেতর দিয়ে কোনো ফাঁক নেই। তিনি বলেন, এমন খোপ আলো জমিয়ে রাখে, তাই সেখানে প্রদীপ বেশি উজ্জ্বল হয়। মুয়াসসার ও সা'দীও একমত: খোপটি প্রদীপের আলো ছড়িয়ে যেতে দেয় না। ইবন কাসীর অন্য ব্যাখ্যাটি অগ্রাধিকার দেন, যা ইবন আব্বাস (রাঃ), মুজাহিদ ও মুহাম্মাদ ইবন কা'ব থেকে এসেছে: প্রদীপের যেখানে সলতে থাকে। কারণ এরপরই আসছে 'তাতে একটি প্রদীপ'।"
          },
          {
            "en": "Fiha misbah: in it a lamp. Ibn Kathir calls the misbah the burning wick that gives light; Ubayy says the misbah is the light, the Qur'an and faith in the believer's breast. Al-misbahu fi zujajah: the lamp is in glass. Al-Baghawi quotes az-Zajjaj: light shows more clearly in it than in anything else, and its brightness grows in glass. Ubayy and others, in Ibn Kathir, make the glass the counterpart of the believer's heart. In Ka'b's reading, in at-Tabari, the lamp is the Prophet's heart and the glass his breast.",
            "bn": "ফীহা মিসবাহ: তাতে একটি প্রদীপ। ইবন কাসীর বলেন, মিসবাহ হল জ্বলন্ত সলতে, যা আলো দেয়। উবাই (রাঃ) বলেন, মিসবাহ হল আলো, অর্থাৎ মুমিনের বুকে থাকা কুরআন ও ঈমান। আল-মিসবাহু ফী যুজাজাহ: প্রদীপটি কাঁচের ভেতরে। বাগাভী যাজ্জাজের কথা আনেন: কাঁচের ভেতরে আলো অন্য যেকোনো কিছুর চেয়ে স্পষ্ট দেখায়, আর কাঁচে তার উজ্জ্বলতা বাড়ে। ইবন কাসীরের বর্ণনায় উবাই (রাঃ) ও আরও অনেকে কাঁচকে মুমিনের অন্তরের প্রতিরূপ ধরেন। তাবারীতে কা'বের ব্যাখ্যায় প্রদীপ হল নবী ﷺ-এর অন্তর, আর কাঁচ তাঁর বুক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Star Like a Pearl",
          "bn": "মুক্তার মতো উজ্জ্বল তারা"
        },
        "p": [
          {
            "en": "Az-zujajatu ka-annaha kawkabun durriy: the glass as if it were a pearly star. Al-Qurtubi lists the readings. Ibn 'Amir and Hafs from 'Asim read durriyy, linked to durr, pearl, for its whiteness and clarity. Hamza and Abu Bakr from 'Asim read durri', and Abu 'Amr and al-Kisa'i dirri', both from dar', pushing. Al-Baghawi explains that sense: a star thrown at the devils, brightest at that moment, or a star rising. At-Tabari prefers durriyy, since the commentators' glosses compare the glass to a pearl in clarity and beauty.",
            "bn": "আয-যুজাজাতু কাআন্নাহা কাওকাবুন দুররিয়্য: কাঁচটি যেন মুক্তার মতো এক তারা। কুরতুবী কিরাআতগুলো তুলে ধরেন। ইবন আমির এবং আসিম থেকে হাফস পড়েছেন দুররিয়্য, দুর অর্থাৎ মুক্তার সঙ্গে সম্পর্ক রেখে, তার শুভ্রতা ও স্বচ্ছতার জন্য। আসিম থেকে আবু বকর এবং হামযা পড়েছেন দুররী', আর আবু আমর ও কিসাঈ পড়েছেন দিররী'। দুটিই এসেছে দার' থেকে, যার অর্থ ঠেলে দেওয়া। বাগাভী এ অর্থ খুলে বলেন: শয়তানের দিকে ছুড়ে দেওয়া তারা, যা তখন সবচেয়ে উজ্জ্বল, অথবা উদিত হওয়া তারা। তাবারী দুররিয়্য পাঠকেই অগ্রাধিকার দেন, কারণ তাফসীরকারদের ব্যাখ্যা কাঁচকে স্বচ্ছতা ও সৌন্দর্যে মুক্তার সঙ্গে তুলনা করে।"
          },
          {
            "en": "The verb that follows is read in several ways, and at-Tabari sets them out, among them tawaqqada, it was kindled, with the lamp as subject; yuqadu, it is lit, again the lamp; and tuqadu, with the glass as subject. He calls them close in meaning and says that whichever a reciter reads, he is correct, though he likes tawaqqada best, because kindling belongs to the lamp and not to the glass.",
            "bn": "এর পরের ক্রিয়াপদটি কয়েকভাবে পড়া হয়, আর তাবারী সেগুলো সাজিয়ে দেখান। এর মধ্যে আছে তাওয়াক্কাদা, প্রজ্বলিত হল, যার কর্তা প্রদীপ। ইউকাদু, জ্বালানো হয়, এখানেও প্রদীপ। আর তূকাদু, যার কর্তা কাঁচ। তাঁর মতে এদের অর্থ কাছাকাছি, কারী যেটাই পড়ুন, সঠিক পড়েছেন। তবে তাঁর সবচেয়ে পছন্দ তাওয়াক্কাদা, কারণ জ্বলে ওঠা প্রদীপের গুণ, কাঁচের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Olive in the Open Sun",
          "bn": "খোলা রোদে জয়তুন গাছ"
        },
        "p": [
          {
            "en": "Yuqadu min shajaratin mubarakatin zaytunah: lit from a blessed tree, an olive, meaning from its oil, as al-Qurtubi and al-Baghawi both note. Al-Qurtubi glosses blessed as abundant in growth, and gives from Ibn 'Abbas a list of the olive's uses: its oil lights lamps and is food and ointment, it serves in tanning, and its wood and pressings are burned as fuel. Al-Baghawi calls its oil the brightest and clearest of oils.",
            "bn": "ইউকাদু মিন শাজারাতিম মুবারাকাতিন যাইতূনাহ: বরকতময় এক গাছ, জয়তুন, তা থেকে জ্বালানো হয়। কুরতুবী ও বাগাভী দুজনেই বলেন, এর মানে সেই গাছের তেল থেকে। কুরতুবী 'মুবারাকা' শব্দের অর্থ করেন প্রচুর বৃদ্ধি পাওয়া। ইবন আব্বাস (রাঃ) থেকে তিনি জয়তুনের উপকারের তালিকাও আনেন: এর তেলে প্রদীপ জ্বলে, তা খাবার ও মালিশের তেল, চামড়া পাকাতে কাজে লাগে, আর এর কাঠ ও ছোবড়া জ্বালানি হয়। বাগাভী বলেন, এর তেল সব তেলের মধ্যে সবচেয়ে উজ্জ্বল ও স্বচ্ছ আলো দেয়।"
          },
          {
            "en": "La sharqiyyatin wa la gharbiyyah: neither of the east nor of the west. Ibn 'Abbas through 'Ikrima, 'Ikrima himself, Mujahid and Sa'id ibn Jubayr describe a tree in open ground that nothing screens, so the sun reaches it at rising and at setting, which is best for its oil. At-Tabari and Ibn Kathir both prefer this, as do the Muyassar and as-Sa'di, who likens it to the olives of Sham. At-Tabari reasons that the verse praises the oil's purity, and a tree that is both eastern and western yields the purest.",
            "bn": "লা শারকিয়্যাতিউঁ ওয়ালা গারবিয়্যাহ: না পূর্বের, না পশ্চিমের। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ), ইকরিমা নিজে, মুজাহিদ ও সাঈদ ইবন জুবাইর এমন গাছের কথা বলেন, যা খোলা জায়গায় দাঁড়িয়ে, কোনো কিছুর আড়ালে নয়। ফলে সূর্য ওঠার সময়ও তার গায়ে রোদ পড়ে, ডোবার সময়ও। এতে তেল সবচেয়ে ভালো হয়। তাবারী ও ইবন কাসীর দুজনেই এ মত অগ্রাধিকার দেন, মুয়াসসার ও সা'দীও এটাই বলেন। সা'দী একে শামের জয়তুনের সঙ্গে তুলনা করেন। তাবারীর যুক্তি, আয়াত তেলের স্বচ্ছতার প্রশংসা করছে, আর যে গাছ একসঙ্গে পূর্বমুখী ও পশ্চিমমুখী, তার তেলই সবচেয়ে খাঁটি।"
          },
          {
            "en": "Other reports pull another way. Ibn 'Abbas, in a different chain in at-Tabari, describes a tree in the midst of other trees; Ibn 'Atiyya, in al-Qurtubi, says this is not sound from Ibn 'Abbas, since fruit kept from the sun spoils. Ubayy reads it as a green, tender tree the sun never strikes, like the believer shielded from trials. Al-Hasan says: by Allah, were this tree on earth it would be eastern or western; it is a parable Allah struck for His light. Ibn Zayd places it in Sham.",
            "bn": "অন্য কিছু বর্ণনা আবার উল্টো দিকে টানে। তাবারীতে ভিন্ন এক সূত্রে ইবন আব্বাস (রাঃ) বলেন, গাছটি অন্য গাছের মাঝখানে। কুরতুবীতে ইবন আতিয়্যা বলেন, এ কথা ইবন আব্বাস (রাঃ) থেকে সঠিকভাবে প্রমাণিত নয়, কারণ রোদ না পাওয়া ফল নষ্ট হয়ে যায়। উবাই (রাঃ) একে পড়েন এমন সবুজ কোমল গাছ হিসেবে, যার গায়ে রোদ কখনো লাগে না, ঠিক যেমন মুমিন ফিতনা থেকে সুরক্ষিত থাকে। হাসান বলেন, আল্লাহর কসম, এ গাছ পৃথিবীতে হলে হয় পূর্বের হত, নয় পশ্চিমের। এ তো আল্লাহর দেওয়া তাঁর আলোর দৃষ্টান্ত। ইবন যায়দ একে শামের গাছ বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Light Upon Light",
          "bn": "আলোর উপরে আলো"
        },
        "p": [
          {
            "en": "Yakadu zaytuha yudi'u wa law lam tamsashu nar: its oil would almost glow though no fire touched it. Ibn 'Abbas applies this to the believer's heart, which almost acts on guidance before knowledge reaches it; when knowledge comes, it gains guidance upon guidance, as Ibrahim (AS) said of the star, this is my Lord (6:76), before anyone told him he had a Lord. As-Sa'di likens the pure oil to the fitrah, ready for divine teaching. Ka'b says Muhammad ﷺ almost showed he was a prophet before he spoke.",
            "bn": "ইয়াকাদু যাইতুহা ইউদীউ ওয়ালাও লাম তামসাসহু নার: আগুন না ছুঁলেও এর তেল যেন জ্বলে উঠবে। ইবন আব্বাস (রাঃ) একে মুমিনের অন্তরের বেলায় খাটান। জ্ঞান পৌঁছানোর আগেই সে অন্তর হিদায়াত অনুযায়ী চলতে উদ্যত থাকে, আর জ্ঞান এলে হিদায়াতের উপর হিদায়াত পায়। যেমন ইবরাহীম (আঃ), কেউ তাঁকে রবের কথা জানানোর আগেই, তারা দেখে বলেছিলেন: এ আমার রব (৬:৭৬)। সা'দী খাঁটি তেলকে তুলনা করেন ফিতরাতের সঙ্গে, যা আল্লাহর শিক্ষা গ্রহণের জন্য প্রস্তুত। কা'ব বলেন, মুহাম্মাদ ﷺ মুখ খোলার আগেই তাঁর নবী হওয়া প্রায় প্রকাশ পেয়ে যেত।"
          },
          {
            "en": "Nurun 'ala nur: light upon light. Mujahid and as-Suddi say the light of the fire and the light of the oil, and as-Suddi adds that the light of the Qur'an and of faith likewise shine only together. Ibn 'Abbas, through al-'Awfi, says the servant's faith and his deeds. Ubayy says the believer moves among five lights: his speech, his deeds, his coming in, his going out, and his return to light on the Day of Resurrection. At-Tabari reads it as the Qur'an, a light upon the proofs Allah set out before it came.",
            "bn": "নূরুন আলা নূর: আলোর উপরে আলো। মুজাহিদ ও সুদ্দী বলেন, আগুনের আলো আর তেলের আলো। সুদ্দী যোগ করেন, কুরআনের আলো আর ঈমানের আলোও তেমনি, একটি অন্যটি ছাড়া জ্বলে না। আওফীর সূত্রে ইবন আব্বাস (রাঃ) বলেন, বান্দার ঈমান আর তার আমল। উবাই (রাঃ) বলেন, মুমিন পাঁচ আলোর মধ্যে চলাফেরা করে: তার কথা আলো, তার আমল আলো, তার প্রবেশ আলো, তার প্রস্থান আলো, আর কিয়ামতের দিন তার ফেরা আলোর দিকে। তাবারী একে পড়েন কুরআন হিসেবে: আল্লাহ কুরআনের আগে যেসব প্রমাণ সাজিয়ে রেখেছিলেন, তার উপরে আরেক আলো।"
          }
        ]
      },
      {
        "h": {
          "en": "To His Light Whom He Wills",
          "bn": "যাকে চান, নিজ আলোর পথে"
        },
        "p": [
          {
            "en": "Yahdi-llahu li-nurihi man yasha': Allah guides to His light whom He wills. At-Tabari: He grants success in following His light, this Qur'an. Al-Baghawi has Ibn 'Abbas say: to the religion of Islam. Here Ibn Kathir attaches a hadith he cites from Ahmad and al-Bazzar; at-Tirmidhi (2642) has it from 'Abdullah ibn 'Amr: Indeed Allah, the Blessed and Exalted, created His creation in darkness, then He cast His Light upon them, so whoever is touched by that light he is guided, and whoever is not, he goes astray. It is for this reason that I say that the pens have dried with Allah's knowledge. At-Tirmidhi grades it hasan.",
            "bn": "ইয়াহদিল্লাহু লিনূরিহী মাই ইয়াশা: আল্লাহ যাকে চান, নিজের আলোর দিকে পথ দেখান। তাবারী বলেন, তিনি নিজের আলো, অর্থাৎ এই কুরআন মেনে চলার তাওফীক দেন। বাগাভীতে ইবন আব্বাস (রাঃ) বলেন: দ্বীন ইসলামের দিকে। এখানে ইবন কাসীর একটি হাদীস আনেন আহমাদ ও বাযযারের বরাতে। তিরমিযী (২৬৪২) আবদুল্লাহ ইবন আমর (রাঃ) থেকে এটি বর্ণনা করেছেন: নিশ্চয়ই আল্লাহ তাআলা তাঁর সৃষ্টিকে অন্ধকারে সৃষ্টি করেছেন, তারপর তাদের উপর তাঁর আলো ফেলেছেন। সেই আলো যার গায়ে লেগেছে, সে হিদায়াত পেয়েছে, আর যার গায়ে লাগেনি, সে পথ হারিয়েছে। এজন্যই আমি বলি, আল্লাহর জ্ঞান অনুযায়ী কলম শুকিয়ে গেছে। তিরমিযী একে হাসান বলেছেন।"
          },
          {
            "en": "As-Sa'di reads whom He wills as those He knows to be pure and growing, and al-Qurtubi takes the closing words, and Allah is Knowing of all things, as knowing the guided and the astray. The Muyassar on 24:36 places this shining light in mosques that Allah ordered raised, where His name is remembered, kept by men whom trade does not distract from His remembrance (24:37). Then 24:39 turns to those who disbelieve, whose deeds are a mirage.",
            "bn": "সা'দী 'যাকে চান' কথাটির অর্থ করেন: যাদের তিনি পবিত্র ও বর্ধিষ্ণু বলে জানেন। আর কুরতুবী শেষ কথাটি, আল্লাহ সবকিছু জানেন, বোঝেন এভাবে: কে হিদায়াত পেল আর কে পথ হারাল, তিনি জানেন। ২৪:৩৬ আয়াতে মুয়াসসার বলে, এই উজ্জ্বল আলো সেই মসজিদগুলোতে, যেগুলো উঁচু করার নির্দেশ আল্লাহ দিয়েছেন, যেখানে তাঁর নাম স্মরণ হয়। সেখানে আছে এমন মানুষ, ব্যবসা যাদের তাঁর জিকির থেকে ভুলিয়ে রাখে না (২৪:৩৭)। তারপর ২৪:৩৯ ফিরে যায় কাফিরদের দিকে, যাদের আমল মরীচিকা।"
          }
        ]
      }
    ]
  },
  "24:36": {
    "sections": [
      {
        "h": {
          "en": "An Address for the Lamp",
          "bn": "প্রদীপের ঠিকানা"
        },
        "p": [
          {
            "en": "Fi buyutin adhina llahu an turfa'a: in houses that Allah has permitted to be raised. The verse opens with the word in, so it leans on something said before or after it. At-Tabari joins it to 24:35: the likeness of His light is a niche with a lamp in it, in houses Allah permitted to be raised. He also allows it to hang on the kindling: that lamp is lit from a blessed tree, in these houses. What the lamp pictures is told in the reflection on 24:35.",
            "bn": "ফী বুয়ূতিন আযিনাল্লাহু আন তুরফাআ: এমন সব ঘরে, যেগুলো উঁচু করার অনুমতি আল্লাহ দিয়েছেন। আয়াতের প্রথম শব্দটাই 'মধ্যে'। কাজেই কথাটা আগের বা পরের কিছুর সঙ্গে জুড়ে আছে। তাবারী একে ২৪:৩৫ আয়াতের সঙ্গে মেলান: তাঁর আলোর দৃষ্টান্ত এক তাক, তাতে প্রদীপ, আর তা সেই ঘরগুলোতে, আল্লাহ যেগুলো উঁচু করার অনুমতি দিয়েছেন। জ্বালানোর কথাটার সঙ্গেও একে জোড়া যায় বলে তিনি মনে করেন: বরকতময় গাছ থেকে প্রদীপটি জ্বলে এসব ঘরে। প্রদীপ কীসের ছবি, তা আছে ২৪:৩৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Qurtubi lists the ways of attaching it: to the lamp, to the kindling, or forward to the glorifying in this same verse. On the last, a reciter may stop at the end of 24:35 and begin afresh here. He also asks why houses is plural when the niche is single. Among the answers he records: some speech opens in the singular and closes in the plural, as 65:1 does when it calls the Prophet ﷺ and then speaks to many; or each one of the houses is meant.",
            "bn": "কথাটা কোথায় কোথায় জোড়া যায়, কুরতুবী তার তালিকা দেন: প্রদীপের সঙ্গে, জ্বালানোর সঙ্গে, অথবা সামনে এগিয়ে এই আয়াতেরই তাসবীহের সঙ্গে। শেষ মতে তিলাওয়াতকারী ২৪:৩৫ আয়াতের শেষে থেমে এখান থেকে নতুন করে শুরু করতে পারেন। একটা প্রশ্নও তিনি তোলেন: তাকটা একবচন, তাহলে 'ঘরগুলো' কেন? তাঁর আনা জবাবগুলোর মধ্যে আছে: কোনো কোনো কথা একবচনে শুরু হয়ে বহুবচনে শেষ হয়। যেমন ৬৫:১ আয়াতে ডাকা হয় নবী ﷺ-কে, তারপর কথা চলে অনেকের সঙ্গে। অথবা ঘরগুলোর প্রতিটিই এখানে উদ্দেশ্য।"
          },
          {
            "en": "Ibn Kathir explains the order by its meaning. Allah likened the believer's heart, with the guidance and knowledge in it, to a lamp in clear glass, and then named its place, the mosques. Ma'arif al-Qur'an ties the houses to the words Allah guides to His light whom He wills, so the light is found where He is remembered. It finds this more fitting than the link to the glorifying. The Muyassar agrees: this light is in mosques.",
            "bn": "ইবন কাসীর ক্রমটা বোঝান অর্থ দিয়ে। আল্লাহ মুমিনের অন্তর আর তার ভেতরের হেদায়েত ও ইলমকে স্বচ্ছ কাঁচের প্রদীপের সঙ্গে তুলনা করলেন, তারপর বলে দিলেন তার জায়গা কোথায়: মসজিদে। মাআরিফুল কুরআন ঘরগুলোকে জোড়ে 'আল্লাহ যাকে চান তাঁর আলোর দিকে পথ দেখান' কথাটার সঙ্গে। আলোটা তাই মেলে সেখানে, যেখানে তাঁর জিকির হয়। তাসবীহের সঙ্গে জোড়ার চেয়ে এটাই তার কাছে বেশি মানানসই। মুয়াসসারও বলে, এ আলো মসজিদে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Houses Are Meant",
          "bn": "কোন ঘরগুলোর কথা"
        },
        "p": [
          {
            "en": "At-Tabari finds two answers among the early commentators. Most of those he quotes say mosques, among them Abu Salih, Mujahid, al-Hasan, Ibn Zayd, and Ibn 'Abbas, in whose words it is every mosque that is prayed in, congregational or otherwise. 'Ikrima says all houses. At-Tabari chooses the mosques, and he takes his evidence from the passage itself. Allah is glorified there morning and evening by men whom neither trade nor sale distracts from His remembrance, and that points to houses built for prayer.",
            "bn": "প্রথম যুগের তাফসীরকারদের কাছ থেকে তাবারী দুটি জবাব পান। যাঁদের কথা তিনি আনেন, তাঁদের বেশির ভাগই বলেন মসজিদ। তাঁদের মধ্যে আছেন আবু সালিহ, মুজাহিদ, হাসান, ইবন যায়দ আর ইবন আব্বাস। ইবন আব্বাসের ভাষায়, নামায হয় এমন প্রতিটি মসজিদ, জামে মসজিদ হোক বা না হোক। ইকরিমা বলেন, সব ঘরই। তাবারী মসজিদের মতটি বেছে নেন, আর দলিল নেন এ অংশের ভেতর থেকেই। সেখানে সকাল-সন্ধ্যায় তাসবীহ পড়ে এমন মানুষ, ব্যবসা বা বেচাকেনা যাদের আল্লাহর জিকির থেকে ভুলিয়ে রাখে না। তাঁর মতে, এ থেকেই বোঝা যায় ঘরগুলো নামাযের জন্য বানানো।"
          },
          {
            "en": "Al-Qurtubi counts five views. They are the mosques set apart for worship, from Ibn 'Abbas, Mujahid and al-Hasan; the houses of Bayt al-Maqdis, also from al-Hasan; the houses of the Prophet ﷺ, also from Mujahid; all houses, from 'Ikrima; and four mosques that only prophets built, from Ibn Burayda. Al-Baghawi names those four as the Ka'ba, Bayt al-Maqdis, the mosque of Madina and Quba', while al-Qurtubi's text has the house of Ariha in the second place. Al-Qurtubi finds the first view the most apparent.",
            "bn": "কুরতুবী পাঁচটি মত গোনেন। এক, ইবাদতের জন্য আলাদা করা মসজিদ, ইবন আব্বাস, মুজাহিদ ও হাসান থেকে। দুই, বায়তুল মাকদিসের ঘরগুলো, এটাও হাসান থেকে। তিন, নবী ﷺ-এর ঘরগুলো, এটাও মুজাহিদ থেকে। চার, সব ঘর, ইকরিমা থেকে। পাঁচ, কেবল নবীদের হাতে গড়া চারটি মসজিদ, ইবন বুরায়দা থেকে। বাগাভীর তালিকায় সেই চারটি হলো কাবা, বায়তুল মাকদিস, মদিনার মসজিদ ও কুবা। কুরতুবীর পাঠে দ্বিতীয়টির জায়গায় আছে আরীহার ঘর। কুরতুবীর কাছে প্রথম মতটিই সবচেয়ে স্পষ্ট।"
          },
          {
            "en": "Ma'arif al-Qur'an speaks of agreement that the houses are mosques, though the older works keep the other views beside it. Yet it relays from Abu Hayyan a wider sense, taking in houses for teaching the Qur'an. At-Tabari relays from 'Amr ibn Maymun that he met Companions of the Messenger of Allah ﷺ who used to say that the mosques are the houses of Allah, and that it is a right upon Allah to honour whoever visits Him there.",
            "bn": "মাআরিফুল কুরআনের কথায়, ঘরগুলো যে মসজিদ, এ নিয়ে তাফসীরকারেরা একমত। তবে পুরোনো কিতাবগুলো পাশে অন্য মতগুলোও রেখে দিয়েছে। আবু হাইয়ানের আরও চওড়া একটি অর্থও সেখানে আছে: কুরআন শেখানোর ঘরও এর মধ্যে পড়ে। তাবারী আমর ইবন মায়মূনের কথা আনেন। তিনি রাসূলুল্লাহ ﷺ-এর সাহাবীদের পেয়েছিলেন, তাঁরা বলতেন, মসজিদ আল্লাহর ঘর, আর সেখানে যে তাঁর সাক্ষাতে আসে, তাকে সম্মান করা আল্লাহর উপর হক।"
          }
        ]
      },
      {
        "h": {
          "en": "Leave That Is Also a Command",
          "bn": "অনুমতির ভেতরে আদেশ"
        },
        "p": [
          {
            "en": "Adhina is the ordinary word for giving leave. Ma'arif al-Qur'an says so, and then says that here it means enjoined. Ibn Kathir and the Muyassar gloss it as Allah commanded, and as-Sa'di writes commanded and enjoined. Al-Qurtubi has commanded and decreed, and he explains how the word can bear it. At its root idhn is knowledge and enabling, with nothing standing in the way. When a command and its carrying out are joined to that, the word grows stronger.",
            "bn": "আযিনা শব্দটার সাধারণ অর্থ অনুমতি দেওয়া। মাআরিফুল কুরআন সে কথা বলেই জানায়, এখানে এর মানে আদেশ করা। ইবন কাসীর ও মুয়াসসারের ব্যাখ্যা, আল্লাহ আদেশ করেছেন। সা'দী লেখেন, আদেশ ও তাকিদ করেছেন। কুরতুবীর ভাষায়, আদেশ ও ফয়সালা করেছেন। শব্দটা এত ভার নেয় কীভাবে, সেটাও তিনি বোঝান। ইযনের গোড়ার অর্থ জানা এবং সুযোগ করে দেওয়া, যেখানে কোনো বাধা নেই। তার সঙ্গে আদেশ ও তা কার্যকর করা যোগ হলে শব্দটা আরও জোরালো হয়।"
          },
          {
            "en": "Why, then, choose the softer word? Ma'arif al-Qur'an passes on a thought from Ruh al-Ma'ani. The believers are being trained to stand so ready for whatever pleases Allah that they hardly need an order. They wait only for leave, and once it comes they hurry. This is a reflection on the choice of word, not another meaning for it. Still, the picture is familiar. Some people go to the mosque because they must, and some because the door is open.",
            "bn": "তাহলে নরম শব্দটা কেন? মাআরিফুল কুরআন এখানে রূহুল মাআনীর একটি ভাবনা শোনায়। মুমিনদের এমনভাবে গড়া হচ্ছে, যেন আল্লাহ খুশি হন এমন কাজের জন্য তারা সব সময় তৈরি থাকে, হুকুমের দরকারই না পড়ে। শুধু অনুমতির অপেক্ষা, আর তা পাওয়ামাত্র ছুটে যাওয়া। এটা শব্দচয়ন নিয়ে এক ভাবনা, শব্দের আলাদা কোনো অর্থ নয়। তবু ছবিটা আমাদের চেনা। কেউ মসজিদে যায় যেতে হবে বলে, আবার কেউ যায় দরজা খোলা আছে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised in Walls or in Honour",
          "bn": "দেয়ালে উঁচু, না মর্যাদায়"
        },
        "p": [
          {
            "en": "What does raising a house mean? Mujahid says building it. Al-Qurtubi gives this to 'Ikrima too, and he and al-Baghawi set 2:127 beside it, where Ibrahim (AS) raises the foundations of the House. At-Tabari uses the same verse and prefers this reading, because that is what raising mostly means when houses and structures are spoken of. On the builder's reward, Ibn Kathir cites a hadith of 'Uthman (RA) from the two Sahihs; see the reflection on 9:18.",
            "bn": "ঘর উঁচু করা মানে কী? মুজাহিদ বলেন, তা নির্মাণ করা। কুরতুবী ইকরিমার নামেও এ মত দেন। তিনি ও বাগাভী পাশে রাখেন ২:১২৭ আয়াত, যেখানে ইবরাহীম (আঃ) কাবাঘরের ভিত উঁচু করছেন। তাবারীও এ আয়াত দিয়েই দলিল দেন এবং এ মতটিকে এগিয়ে রাখেন, কারণ ঘর ও দালানের বেলায় উঁচু করা বলতে বেশির ভাগ সময় এটাই বোঝায়। নির্মাতার সওয়াব নিয়ে ইবন কাসীর দুই সহীহ থেকে উসমান (রাঃ)-এর একটি হাদীস আনেন। সেটি আছে ৯:১৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Hasan hears honour. In at-Tabari his words are that they be magnified for His remembrance, and al-Baghawi explains him: no foul speech is to be uttered there. Ibn 'Abbas, through 'Ali ibn Abi Talha, says the mosques are to be honoured, and idle talk in them is forbidden. Ibn Kathir opens with this side of the word: Allah commanded that they be kept pure of dirt, of idle talk, and of words and deeds that do not suit them. Beside Ibn 'Abbas he names 'Ikrima, Abu Salih, ad-Dahhak and others.",
            "bn": "হাসান শোনেন সম্মানের কথা। তাবারীর বর্ণনায় তাঁর ভাষ্য হলো, আল্লাহর জিকিরের জন্য এগুলোকে বড় মর্যাদা দেওয়া হবে। বাগাভী তাঁর কথার ব্যাখ্যা দেন: সেখানে কোনো অশ্লীল কথা বলা হবে না। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস বলেন, মসজিদকে সম্মান করতে হবে, আর সেখানে অসার কথা নিষেধ। ইবন কাসীর শব্দটার এই দিক দিয়েই শুরু করেন: ময়লা, অসার কথা আর বেমানান কথা ও কাজ থেকে মসজিদকে পবিত্র রাখার আদেশ দিয়েছেন আল্লাহ। ইবন আব্বাসের পাশে তিনি ইকরিমা, আবু সালিহ, দাহহাক ও আরও কয়েকজনের নাম নেন।"
          },
          {
            "en": "Others let the word carry everything at once. Qatada, in Ibn Kathir, says Allah commanded that the mosques be built and raised, kept up and purified. The Muyassar joins their standing and their building. As-Sa'di counts under raising them their building, their sweeping, their cleaning from impurity and harm, and their protection from idle talk and from voices raised in anything but remembrance. Ma'arif al-Qur'an says the word holds both building and veneration.",
            "bn": "আবার কেউ কেউ শব্দটার মধ্যে সবটাই একসঙ্গে ধরেন। ইবন কাসীরের উদ্ধৃতিতে কাতাদা বলেন, আল্লাহ মসজিদ বানাতে ও উঁচু করতে বলেছেন, আবাদ রাখতে ও পাক রাখতেও বলেছেন। মুয়াসসার মর্যাদা আর নির্মাণ দুটোকেই মেলায়। সা'দীর হিসাবে উঁচু করার মধ্যে পড়ে মসজিদ বানানো, ঝাড়ু দেওয়া, নাপাকি ও কষ্টদায়ক জিনিস সরানো, আর অসার কথা ও জিকির ছাড়া অন্য কিছুতে গলা চড়ানো থেকে তাকে বাঁচিয়ে রাখা। মাআরিফুল কুরআন বলে, শব্দটায় নির্মাণ ও সম্মান দুটোই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bucket of Water",
          "bn": "এক বালতি পানি"
        },
        "p": [
          {
            "en": "Two narrations that the commentators bring here show what this care looked like. Abu Dawud (455) records from 'A'isha (RA) that the Messenger of Allah ﷺ commanded that mosques be built in the various localities and that they be kept clean and perfumed. Ibn Kathir and al-Qurtubi both cite it under this verse, and Abu Dawud adds no grading. On decorating mosques, al-Qurtubi notes that some disliked it and others allowed it.",
            "bn": "এ যত্ন কেমন ছিল, তাফসীরকারদের আনা দুটি বর্ণনায় তা দেখা যায়। আবু দাউদ (৪৫৫) আয়েশা (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ মহল্লায় মহল্লায় মসজিদ বানাতে আর সেগুলো পরিষ্কার ও সুগন্ধময় রাখতে আদেশ দিয়েছেন। ইবন কাসীর ও কুরতুবী দুজনেই এ আয়াতের নিচে এটি এনেছেন। আবু দাউদ নিজে এর কোনো মান বলেননি। মসজিদ সাজানো নিয়ে কুরতুবী জানান, কেউ তা অপছন্দ করেছেন, কেউ অনুমতি দিয়েছেন।"
          },
          {
            "en": "The second is in Sahih Muslim (285), from Anas ibn Malik (RA). A desert Arab stood up in the mosque and began to urinate. The Companions called out to stop him, but the Prophet ﷺ told them to leave him until he had finished. Then he called him and said: \"These mosques are not the places meant for urine and filth, but are only for the remembrance of Allah, prayer and the recitation of the Qur'an\". The narrator adds, or something like that. Then a bucket of water was brought and poured over the place.",
            "bn": "দ্বিতীয়টি সহীহ মুসলিমে (২৮৫), আনাস ইবন মালিক (রাঃ) থেকে। এক বেদুইন মসজিদে দাঁড়িয়ে পেশাব করতে শুরু করলেন। সাহাবীরা তাঁকে থামাতে চেঁচিয়ে উঠলেন, কিন্তু নবী ﷺ বললেন, শেষ না হওয়া পর্যন্ত তাঁকে ছেড়ে দিতে। তারপর তাঁকে ডেকে বললেন: \"এই মসজিদগুলো পেশাব বা নোংরা কোনো কিছুর জায়গা নয়। এগুলো তো শুধু আল্লাহর জিকির, নামায আর কুরআন তিলাওয়াতের জন্য\" (আমাদের অনুবাদ)। বর্ণনাকারী যোগ করেন, অথবা এমনই কিছু বলেছিলেন। তারপর এক বালতি পানি এনে সেখানে ঢেলে দেওয়া হলো।"
          },
          {
            "en": "Al-Qurtubi cites this hadith on what mosques are to be guarded from, and says the Qur'an points the same way in the words and His name be mentioned in them. The floor was washed. The man was allowed to finish, then called and taught in a few words. Nothing in this narration has him blamed or driven out. A house can be kept in honour without humiliating the person who did not yet know how.",
            "bn": "মসজিদকে কী কী থেকে বাঁচিয়ে রাখতে হবে, তা বলতে গিয়ে কুরতুবী হাদীসটি আনেন। তাঁর মতে কুরআনের 'আর সেখানে তাঁর নাম স্মরণ করা হবে' কথাটাও সেদিকেই ইশারা করে। মেঝে ধুয়ে ফেলা হলো। মানুষটাকে শেষ করতে দেওয়া হলো, তারপর ডেকে অল্প কথায় শিখিয়ে দেওয়া হলো। এ বর্ণনায় কোথাও তাঁকে দোষ দেওয়া বা তাড়িয়ে দেওয়ার কথা নেই। যে মানুষ এখনো আদব জানে না, তাকে অপমান না করেও ঘরের সম্মান রাখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "His Name Within the Walls",
          "bn": "চার দেয়ালে তাঁর নাম"
        },
        "p": [
          {
            "en": "Wa yudhkara fiha smuh: and that His name be mentioned in them. Ibn 'Abbas says: His Book is recited in them. At-Tabari takes it more widely, that Allah permitted His servants to mention His name there. He calls the meanings close, because reciting the Book of Allah is part of remembering Him, and he keeps the wider sense as the more apparent.",
            "bn": "ওয়া ইউযকারা ফীহাসমুহ: আর সেখানে তাঁর নাম স্মরণ করা হবে। ইবন আব্বাস বলেন, সেখানে তাঁর কিতাব তিলাওয়াত করা হবে। তাবারী অর্থটা আরও চওড়া করে নেন: আল্লাহ তাঁর বান্দাদের সেখানে তাঁর নাম নেওয়ার অনুমতি দিয়েছেন। তাঁর চোখে অর্থগুলো কাছাকাছি, কারণ আল্লাহর কিতাব তিলাওয়াতও তো জিকিরেরই এক রূপ। তবে চওড়া অর্থটাই তাঁর কাছে বেশি স্পষ্ট।"
          },
          {
            "en": "As-Sa'di gives a long list: every prayer, obligatory and voluntary, recitation, words of praise, learning and teaching, studying together, and staying in the mosque for i'tikaf. From this he draws two ways of keeping a mosque alive. One is building it and looking after it. The other is filling it with the remembrance of Allah, and he calls that the nobler of the two. The reflection on 9:18 goes further into this. Ibn Kathir sets 7:29, 7:31 and 72:18 beside this clause.",
            "bn": "সা'দী লম্বা এক তালিকা দেন: ফরয ও নফল সব নামায, তিলাওয়াত, তাসবীহ-তাহলীল, ইলম শেখা ও শেখানো, একসঙ্গে বসে আলোচনা, আর ইতিকাফ। এ থেকে তিনি মসজিদ আবাদের দুটি পথ বের করেন। একটি হলো মসজিদ বানানো আর তার দেখাশোনা করা। অন্যটি আল্লাহর জিকিরে তাকে ভরে রাখা। দ্বিতীয়টিই তাঁর কাছে বেশি মর্যাদার। আবাদ করার কথাটা আরও খুলে বলা আছে ৯:১৮ আয়াতের আলোচনায়। ইবন কাসীর এ অংশের পাশে রাখেন ৭:২৯, ৭:৩১ ও ৭২:১৮।"
          }
        ]
      },
      {
        "h": {
          "en": "One Vowel, Two Pauses",
          "bn": "এক হরকত, দুই বিরতি"
        },
        "p": [
          {
            "en": "Some read yusabbahu, with a fatha on the ba: He is glorified there. Al-Baghawi names Ibn 'Amir and Abu Bakr. Al-Qurtubi names Ibn 'Amir, 'Asim as Abu Bakr transmits him, and al-Hasan. At-Tabari names 'Asim and Ibn 'Amir. The others, al-Baghawi says, read yusabbihu, with a kasra, and make the glorifying the act of the men in 24:37. With the fatha a reciter may stop at the end of 24:36. Ibn Kathir hears a question in that silence, who glorifies Him there? The next word answers: men. With the kasra the verb is still waiting for its doer, so the reading runs on.",
            "bn": "কেউ কেউ পড়েন ইউসাব্বাহু, বা অক্ষরে যবর দিয়ে: সেখানে তাঁর তাসবীহ পড়া হয়। বাগাভী নাম নেন ইবন আমির ও আবু বকরের। কুরতুবী নাম নেন ইবন আমির, আবু বকরের বর্ণনায় আসিম, আর হাসানের। তাবারী বলেন আসিম ও ইবন আমিরের কথা। বাগাভী বলেন, অন্য কারীরা যের দিয়ে পড়েন ইউসাব্বিহু, অর্থাৎ তাসবীহ পড়ে ২৪:৩৭ আয়াতের সেই পুরুষেরা। যবর দিয়ে পড়লে ২৪:৩৬ আয়াতের শেষে থামা যায়। সেই নীরবতায় ইবন কাসীর যেন এক প্রশ্ন শোনেন: কে সেখানে তাঁর তাসবীহ পড়ে? পরের শব্দেই জবাব: পুরুষেরা। যের দিয়ে পড়লে ক্রিয়াটি তখনো কর্তার অপেক্ষায়, তাই পড়া এগিয়ে চলে।"
          },
          {
            "en": "Al-Qurtubi adds a second way to parse the fatha: men is the subject and in houses is what is said of it, so the sense is, in houses Allah permitted to be raised there are men. On that parsing there is no pause at the end of 24:36. At-Tabari prefers the kasra. Ibn Kathir, al-Baghawi and al-Qurtubi explain both readings and reject neither.",
            "bn": "যবরের পাঠটা বোঝার আরেকটা পথ কুরতুবী দেখান। 'পুরুষেরা' কর্তা, আর 'ঘরগুলোতে' তাদেরই খবর। অর্থ দাঁড়ায়: আল্লাহ যেসব ঘর উঁচু করার অনুমতি দিয়েছেন, সেখানে আছে কিছু পুরুষ। এভাবে ধরলে ২৪:৩৬ আয়াতের শেষে থামা যায় না। তাবারী যেরের পাঠকে এগিয়ে রাখেন। ইবন কাসীর, বাগাভী ও কুরতুবী দুটি পাঠই ব্যাখ্যা করেন, কোনোটাই বাদ দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mornings and Late Afternoons",
          "bn": "ভোর আর পড়ন্ত বেলা"
        },
        "p": [
          {
            "en": "Bil-ghuduwwi wal-asal: in the mornings and the evenings. Asal, Ibn Kathir says, is the plural of asil, the end of the day. Ibn 'Abbas takes glorifying as prayer throughout the Qur'an, as the reflection on 76:25 also reports. In at-Tabari he names the two: the morning is the dawn prayer and the evening is 'Asr, the first prayers Allah made obligatory, so He loved to mention them. Al-Qurtubi gives most commentators another count, all five prayers, with the dawn prayer in the morning and the other four gathered under asal.",
            "bn": "বিল গুদুউয়ি ওয়াল আসাল: সকালে ও সন্ধ্যায়। ইবন কাসীর বলেন, আসাল হলো আসীলের বহুবচন, মানে দিনের শেষ ভাগ। ইবন আব্বাসের কাছে এখানে তাসবীহ মানে নামায, গোটা কুরআনেই তিনি তা-ই ধরেন। এ নিয়মের কথা ৭৬:২৫ আয়াতের আলোচনাতেও আছে। তাবারীর বর্ণনায় তিনি দুটির নামও বলেন: সকাল মানে ফজর, সন্ধ্যা মানে আসর। এ দুটোই আল্লাহর প্রথম ফরয করা নামায, তাই আল্লাহ এদের কথা উল্লেখ করতে পছন্দ করেছেন। কুরতুবী বেশির ভাগ তাফসীরকারের নামে অন্য হিসাব দেন: পাঁচ ওয়াক্তই। সকালে ফজর, আর বাকি চারটি আসাল শব্দের ভেতরে।"
          },
          {
            "en": "Al-Baghawi gives the same two counts, and beside the dawn prayer and 'Asr he places a hadith through his own chain. Al-Bukhari (574) records it from Abu Bakr ibn Abi Musa, from his father, that the Messenger of Allah ﷺ said: \"Whoever prays the two cool prayers (`Asr and Fajr) will go to Paradise.\" As-Sa'di says these times are singled out for their honour and because the journey to Allah is easy in them. He includes the remembrances of morning and evening too.",
            "bn": "বাগাভীও এই দুই হিসাব দেন। ফজর ও আসরের পাশে নিজের সনদে তিনি একটি হাদীস আনেন। বুখারীতে (৫৭৪) সেটি আবু বকর ইবন আবী মূসা তাঁর পিতা থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"যে দুই ঠান্ডা সময়ের নামায পড়ে, সে জান্নাতে যাবে\" (আমাদের অনুবাদ)। প্রকাশিত ইংরেজি অনুবাদে বন্ধনীতে নাম দুটি আছে: আসর ও ফজর। সা'দী বলেন, এ দুই সময়ের কথা আলাদা করে এসেছে এদের মর্যাদার জন্য, আর এ সময়ে আল্লাহর দিকে চলা সহজ বলে। নামাযের বাইরের তাসবীহও তিনি এর মধ্যে ধরেন, সকাল-সন্ধ্যার জিকিরগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Noticed for a Broom",
          "bn": "ঝাড়ু হাতে যে মানুষটি"
        },
        "p": [
          {
            "en": "The verse ends before its worshippers are named; they come in 24:37. As-Sa'di and Ibn Kathir call the mosques the places Allah loves most, and Ibn Kathir adds that they are His houses, where He is worshipped and His oneness affirmed. A general narration from Abu Hurayra (RA) in Sahih Muslim (671), which these commentaries do not attach to the verse, also calls mosques the places dearest to Allah. As-Sa'di hears the closing words as praise beginning for those who keep the mosques alive with worship.",
            "bn": "আয়াতটা শেষ হয়ে যায়, অথচ ইবাদতকারীদের কথা তখনো আসেনি। তা আসে ২৪:৩৭ আয়াতে। সা'দী ও ইবন কাসীর মসজিদকে বলেন আল্লাহর সবচেয়ে প্রিয় জায়গা। ইবন কাসীর আরও বলেন, এগুলো আল্লাহর ঘর, যেখানে তাঁর ইবাদত হয়, তাঁর একত্ব ঘোষণা করা হয়। সহীহ মুসলিমে (৬৭১) আবু হুরায়রা (রাঃ)-এর একটি সাধারণ হাদীসেও মসজিদকে আল্লাহর সবচেয়ে প্রিয় জায়গা বলা হয়েছে। এই তাফসীরগুলোর কোনোটি অবশ্য হাদীসটিকে এ আয়াতের সঙ্গে জোড়েনি। আয়াতের শেষ কথাগুলোতে সা'দী তাদের প্রশংসার শুরু দেখেন, যারা ইবাদত দিয়ে মসজিদ আবাদ রাখে।"
          },
          {
            "en": "The honour in this verse belongs to the houses and to the name mentioned in them. It licenses no one to look down on a person who comes, or to judge one who stays away. What it asks is within anyone's reach. Al-Bukhari (458) tells of someone who used to sweep the mosque and died. The Prophet ﷺ asked, heard of the death, asked why he had not been told, and went to pray at the grave. That narration too is general. Raising a house of Allah can begin with a broom.",
            "bn": "এ আয়াতের সম্মানটা ঘরগুলোর, আর সেখানে যাঁর নাম নেওয়া হয় তাঁর। যে আসে তাকে ছোট করার, কিংবা যে আসে না তার বিচার করার অনুমতি এ আয়াত কাউকে দেয় না। এ আয়াত যা চায়, তা সবার নাগালে। বুখারীতে (৪৫৮) এমন একজনের কথা আছে, যে মসজিদ ঝাড়ু দিত। সে মারা গেল। নবী ﷺ খোঁজ নিয়ে মৃত্যুর কথা জানলেন, জিজ্ঞেস করলেন তাঁকে কেন জানানো হয়নি, তারপর কবরের কাছে গিয়ে জানাযা পড়লেন। এ হাদীসও সাধারণ, এ আয়াতের সঙ্গে জোড়া নয়। আল্লাহর ঘর উঁচু করা শুরু হতে পারে একটা ঝাড়ু থেকেই।"
          }
        ]
      }
    ]
  },
  "24:37": {
    "sections": [
      {
        "h": {
          "en": "Who Fills the Raised Houses",
          "bn": "সমুন্নত ঘরগুলো যাদের দিয়ে ভরা"
        },
        "p": [
          {
            "en": "Rijalun la tulhihim tijaratun wa la bay'un 'an dhikri llah: men whom neither trade nor sale distracts from the remembrance of Allah. The sentence does not begin here. 24:36 has just named the houses which Allah permitted to be raised, with His name remembered in them and glorification there in the mornings and the evenings. This verse says who does the glorifying, and 24:38 completes the thought: that Allah may reward them for the best of what they did and give them more from His bounty.",
            "bn": "রিজালুন লা তুলহীহিম তিজারাতুন ওয়ালা বাইউন আন যিকরিল্লাহ: এমন পুরুষেরা, ব্যবসা বা বেচাকেনা যাদের আল্লাহর জিকির থেকে ভুলিয়ে রাখে না। বাক্যটা কিন্তু এখান থেকে শুরু হয়নি। ঠিক আগে ২৪:৩৬ আয়াতে সেই ঘরগুলোর কথা এসেছে, আল্লাহ যেগুলোকে উঁচু করার অনুমতি দিয়েছেন, যেখানে তাঁর নাম নেওয়া হয়, সকাল-সন্ধ্যায় তাঁর তাসবীহ পড়া হয়। কারা সেই তাসবীহ পড়ে, এ আয়াত তা বলে দেয়। আর ২৪:৩৮ কথাটা শেষ করে: যাতে আল্লাহ তাদের সেরা আমলের প্রতিদান দেন এবং নিজ অনুগ্রহে আরও বাড়িয়ে দেন।"
          },
          {
            "en": "As-Sa'di reads the link plainly: Allah is glorified in those houses by men who do not prefer to their Lord a world of pleasures, or a trade and earnings that keep them from Him. At-Tabari says the same: these are the men who pray in the mosques Allah permitted to be raised. Ibn Kathir, in the abridged English, reads the lamp before this as the believer's heart, and says Allah then states where it belongs: in the mosques.",
            "bn": "সা'দী সংযোগটা সহজভাবে পড়েন: ওই ঘরগুলোতে আল্লাহর তাসবীহ পড়ে এমন পুরুষেরা, যারা ভোগে ভরা দুনিয়াকে, কিংবা তাঁর কাছ থেকে সরিয়ে রাখে এমন ব্যবসা আর রোজগারকে নিজের রবের উপরে স্থান দেয় না। তাবারীও একই কথা বলেন: এরা সেই লোক, যারা আল্লাহর অনুমতিতে উঁচু করা মসজিদগুলোতে নামায পড়ে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ আগের প্রদীপটিকে মুমিনের অন্তর হিসেবে পড়ে। তারপর বলে, আল্লাহ এবার জানিয়ে দিলেন সেই অন্তরের ঠিকানা কোথায়: মসজিদে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Word Is Men",
          "bn": "শব্দটা কেন পুরুষ"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a ruling from rijal: because Allah named men and singled them out, women have no share in the mosques in this sense, since neither the Friday prayer nor the congregation is required of them, and their prayer at home is better. He cites Abu Dawud: \"‘Abd Allah (b. Mas’ud) reported the prophet (ﷺ) as saying; it is more excellent for a woman to pray in her house than in her courtyard, and more excellent for her to pray in her private chamber than in her house.\" Abu Dawud (570) gives it no grading.",
            "bn": "রিজাল শব্দ থেকে কুরতুবী একটি বিধান বের করেন। আল্লাহ পুরুষদের নাম নিয়ে তাদের আলাদা করে উল্লেখ করেছেন, তাই তাঁর মতে এই অর্থে মসজিদে নারীদের কোনো অংশ নেই। কারণ জুমা বা জামাআত তাদের উপর বাধ্যতামূলক নয়, আর ঘরে নামায পড়াই তাদের জন্য উত্তম। সমর্থনে তিনি আবু দাউদের বর্ণনা আনেন। আবদুল্লাহ ইবন মাসউদ (রাঃ) নবী ﷺ থেকে বর্ণনা করেন: \"নারীর জন্য তার উঠানে নামায পড়ার চেয়ে ঘরে পড়া উত্তম, আর ঘরে পড়ার চেয়ে তার নিভৃত কামরায় পড়া উত্তম।\" (আমাদের অনুবাদ) আবু দাউদ (৫৭০) এর কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Al-Baghawi gives the same reason under \"it is said\". Ma'arif al-Qur'an reads a hint in the word and relays a narration from Umm Salama through Ahmad and al-Bayhaqi, which is only mentioned here. A few entries earlier, Abu Dawud (567) records, with no grading, a narration no tafsir here attaches to this verse: \"Ibn ‘Umar reported the Messenger of Allah (ﷺ) as saying; Do not prevent your women from visiting the mosque; but their houses are better for them (for praying).\" These are readings of one word, about what is required and what is preferred. The verse licenses no one to bar a woman from a mosque.",
            "bn": "বাগাভী \"বলা হয়\" বলে একই কারণ দেন। মাআরিফুল কুরআন শব্দটিতে ইঙ্গিত দেখে, আর আহমাদ ও বায়হাকীর সূত্রে উম্মে সালামা (রাঃ)-এর একটি বর্ণনা আনে। এখানে সেটি কেবল উল্লেখ করা হলো। এর কয়েকটি বর্ণনা আগে আবু দাউদ (৫৬৭) কোনো মান উল্লেখ না করে আরেকটি হাদীস এনেছেন, যা এখানকার কোনো তাফসীর এ আয়াতের সঙ্গে যুক্ত করেনি। ইবন উমার (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"তোমাদের নারীদের মসজিদে যেতে বাধা দিয়ো না, তবে তাদের ঘরই তাদের জন্য উত্তম।\" (আমাদের অনুবাদ) এগুলো একটি শব্দের ব্যাখ্যা, কী বাধ্যতামূলক আর কী উত্তম সে আলোচনা। কোনো নারীকে মসজিদে যেতে বাধা দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Trade Named, Then Sale",
          "bn": "আগে ব্যবসা, তারপর বেচাকেনা"
        },
        "p": [
          {
            "en": "Why both words, when trade already includes selling? Al-Qurtubi and al-Baghawi both say trade is singled out because it is the greatest thing that occupies a person away from prayer. Each then answers that trade here means buying, since selling is named after it. Al-Qurtubi reports this from al-Waqidi, and both point to 62:11, where people saw a trade or an amusement and broke away towards it; al-Baghawi says that trade too means buying. A second answer divides the people rather than the deal.",
            "bn": "ব্যবসার মধ্যে তো বিক্রিও পড়ে, তাহলে দুটো শব্দ কেন? কুরতুবী ও বাগাভী দুজনেই বলেন, ব্যবসাকে আলাদা করে বলা হয়েছে কারণ মানুষকে নামায থেকে সবচেয়ে বেশি আটকে রাখে এটাই। তারপর দুজনেরই জবাব, এখানে ব্যবসা মানে কেনা, কারণ বিক্রির কথা পরে আলাদা এসেছে। কুরতুবী কথাটা ওয়াকিদী থেকে বর্ণনা করেন। দুজনেই ৬২:১১ আয়াতের দিকে ইঙ্গিত করেন, যেখানে লোকেরা ব্যবসা বা তামাশা দেখে সেদিকে ছুটে গিয়েছিল। বাগাভী বলেন, সেখানেও ব্যবসা মানে কেনা। দ্বিতীয় জবাবটি লেনদেনকে নয়, মানুষকে ভাগ করে।"
          },
          {
            "en": "Al-Kalbi, in al-Qurtubi, says the traders are importers who travel with goods and the sellers are those who stay put; al-Baghawi gives al-Farra' in nearly the same terms. As-Sa'di reads it as general then particular: trade covers every earning that seeks a return, and sale is named on its own because it occupies people most. Ma'arif al-Qur'an adds that a trade venture may bring its profit late, while a sale puts the gain in the hand at once, so even the quickest gain does not outweigh prayer for these men.",
            "bn": "কুরতুবীতে কালবীর মত হলো, তাজির মানে যারা পণ্য নিয়ে সফর করে বাইরে থেকে আসে, আর বিক্রেতা মানে যারা এক জায়গায় থাকে। বাগাভী ফাররার কথা আনেন প্রায় একই ভাষায়। সা'দী একে পড়েন আগে সাধারণ, পরে বিশেষ হিসেবে। বিনিময়ের আশায় যত রোজগার, সবই ব্যবসার মধ্যে পড়ে। আর বেচাকেনার কথা আলাদা করে এসেছে, কারণ মানুষ সবচেয়ে বেশি ব্যস্ত থাকে এতেই। মাআরিফুল কুরআন যোগ করে, ব্যবসার লাভ অনেক সময় আসে দেরিতে, কিন্তু বিক্রিতে লাভ সঙ্গে সঙ্গে হাতে আসে। তবু সবচেয়ে তাড়াতাড়ি আসা লাভও এই লোকদের কাছে নামাযের চেয়ে ভারী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Earning Without Being Held",
          "bn": "রোজগার আছে, বাঁধন নেই"
        },
        "p": [
          {
            "en": "As-Sa'di is direct: even if these men trade, buy and sell, there is nothing wrong in that. What the verse denies is that they put trade first and prefer it to the remembrance of Allah, the prayer and the zakah. They made obedience to Allah the goal of what they want, and pushed away whatever stood between them and it. Ibn Kathir sets the verse beside 63:9, let not your wealth and children distract you from the remembrance of Allah, and 62:9, hasten to the remembrance of Allah and leave off selling.",
            "bn": "সা'দী সোজা কথা বলেন: এই লোকেরা ব্যবসা করলেও, কেনাবেচা করলেও তাতে কোনো দোষ নেই। আয়াত যা অস্বীকার করছে তা হলো, তারা ব্যবসাকে আল্লাহর জিকির, নামায আর যাকাতের আগে রাখে না, এর উপরে প্রাধান্য দেয় না। আল্লাহর আনুগত্যকেই তারা নিজেদের চাওয়ার লক্ষ্য বানিয়েছে, আর মাঝখানে যা-ই বাধা হয়ে দাঁড়িয়েছে, ঠেলে সরিয়ে দিয়েছে। ইবন কাসীর আয়াতটিকে রাখেন ৬৩:৯ আয়াতের পাশে, যেখানে বলা হয়েছে, ধনসম্পদ আর সন্তান যেন তোমাদের আল্লাহর জিকির থেকে ভুলিয়ে না রাখে। আর ৬২:৯ আয়াতের পাশে: আল্লাহর জিকিরের দিকে দ্রুত যাও, বেচাকেনা ছেড়ে দাও।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Ruh al-Ma'ani, says most of the Companions worked as traders or craftsmen, since the quality only means something for people in the market. Ibn Kathir relays from Ibn Abi Hatim a saying of Abu d-Darda': he stood on these steps trading, earning 300 dinars a day, and attended the prayer in the mosque daily; he did not say that was unlawful, but he loved to be among those Allah described here. Matar al-Warraq, in Ibn Kathir, says that when one of them heard the call with his scale in his hand, he lowered it and came to the prayer.",
            "bn": "রূহুল মাআনীর বরাতে মাআরিফুল কুরআন বলে, সাহাবীদের বেশির ভাগই ছিলেন ব্যবসায়ী বা কারিগর, কারণ এই গুণের অর্থ থাকে কেবল বাজারে কাজ করা মানুষের বেলায়। ইবন কাসীর ইবন আবী হাতিম থেকে আবুদ দারদা (রাঃ)-এর একটি উক্তি আনেন। তিনি এই সিঁড়ির উপর দাঁড়িয়ে ব্যবসা করতেন, দিনে ৩০০ দিনার লাভ করতেন, আর প্রতিদিন মসজিদে নামাযে হাজির থাকতেন। তিনি বলেছেন, আমি এটাকে হারাম বলছি না, তবে আমি চাই তাদের একজন হতে, যাদের কথা আল্লাহ এখানে বলেছেন। ইবন কাসীরে মাতার আল-ওয়াররাকের কথাও আছে: কারও হাতে দাঁড়িপাল্লা থাকা অবস্থায় আযান শুনলে সে তা নামিয়ে রেখে নামাযে চলে আসত।"
          }
        ]
      },
      {
        "h": {
          "en": "Shutters Down at the Iqama",
          "bn": "ইকামতে দোকানের ঝাঁপ বন্ধ"
        },
        "p": [
          {
            "en": "Ibn Kathir gives, through 'Amr ibn Dinar from Salim, that 'Abdullah ibn 'Umar was in the market when the prayer was called; the people closed their shops and went into the mosque, and Ibn 'Umar said: about them it came down. Ibn Kathir names Ibn Abi Hatim and Ibn Jarir for it, al-Baghawi and al-Qurtubi carry it too, and none of them grades it. In the at-Tabari text fetched for this verse, though, the report through 'Amr is Salim's own remark on seeing the market rise for the prayer: these are the ones Allah mentioned in His Book.",
            "bn": "ইবন কাসীর আমর ইবন দীনার থেকে, তিনি সালিম থেকে বর্ণনা করেন: আবদুল্লাহ ইবন উমার (রাঃ) একবার বাজারে ছিলেন। নামাযের ইকামত হলো, লোকেরা দোকান বন্ধ করে মসজিদে ঢুকে গেল। ইবন উমার (রাঃ) বললেন, এদের ব্যাপারেই আয়াতটি নাযিল হয়েছে। ইবন কাসীর এর উৎস হিসেবে ইবন আবী হাতিম ও ইবন জারীরের নাম নেন। বাগাভী ও কুরতুবীতেও বর্ণনাটি আছে, কেউই এর মান উল্লেখ করেননি। তবে এ আয়াতের জন্য সংগ্রহ করা তাবারীর লেখায় আমরের সূত্রের বর্ণনাটি সালিমের নিজের কথা। বাজারের লোকদের নামাযের জন্য উঠে যেতে দেখে তিনি বলেছিলেন, এরাই তারা, যাদের কথা আল্লাহ তাঁর কিতাবে বলেছেন।"
          },
          {
            "en": "Ibn 'Umar's words are a Companion's comment given without grading, so this article does not treat them as an established occasion of revelation; the verse's place is already fixed by 24:36. At-Tabari and Ibn Kathir carry a similar remark from Ibn Mas'ud through a link left unnamed. Al-Qurtubi relays, with no source, words raised to the Prophet ﷺ about travellers seeking Allah's bounty, and under \"it is said\" a story of a seller and a swordsmith in the Prophet's time. These are only noted. No tafsir fetched attaches a sound hadith to this part of the verse.",
            "bn": "ইবন উমার (রাঃ)-এর কথাটি এক সাহাবীর মন্তব্য, মান ছাড়াই এসেছে। তাই এ লেখা একে প্রতিষ্ঠিত শানে নুযূল হিসেবে ধরছে না। আয়াতের অবস্থান তো ২৪:৩৬ আয়াতেই ঠিক হয়ে আছে। তাবারী ও ইবন কাসীর ইবন মাসউদ (রাঃ) থেকেও একই রকম মন্তব্য আনেন, তবে মাঝের বর্ণনাকারীর নাম নেই। কুরতুবী কোনো সূত্র ছাড়া নবী ﷺ-এর নামে একটি কথা আনেন, আল্লাহর অনুগ্রহের খোঁজে সফরকারীদের ব্যাপারে। আবার \"বলা হয়\" বলে নবীযুগের এক বিক্রেতা ও এক তলোয়ার-কারিগরের কাহিনিও আনেন। এগুলো শুধু উল্লেখ করা হলো। সংগৃহীত কোনো তাফসীর আয়াতের এ অংশের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembrance or the Prayer Itself",
          "bn": "জিকির, নাকি স্বয়ং নামায"
        },
        "p": [
          {
            "en": "What is the remembrance of Allah here? At-Tabari and Ibn Kathir give Ibn 'Abbas, through 'Ali ibn Abi Talha: the prescribed prayer. Ibn Kathir adds ar-Rabi' ibn Anas and Muqatil ibn Hayyan for the same, and as-Suddi: the prayer in congregation. Al-Qurtubi calls the phrase disputed. 'Ata' said it means attending the prayer, and Ibn 'Abbas said so too, adding: the prescribed prayer. Yahya ibn Sallam mentioned the call to prayer. Another view is remembering Him by His most beautiful names, affirming His oneness and glorifying Him.",
            "bn": "এখানে আল্লাহর জিকির বলতে কী বোঝানো হয়েছে? তাবারী ও ইবন কাসীর আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর মত আনেন: ফরয নামায। ইবন কাসীর যোগ করেন, রাবী ইবন আনাস ও মুকাতিল ইবন হাইয়ানেরও এ মত, আর সুদ্দী বলেছেন: জামাআতের নামায। কুরতুবী বলেন, এ অংশের অর্থ নিয়ে মতভেদ আছে। আতার মতে এর মানে নামাযে হাজির হওয়া, ইবন আব্বাস (রাঃ)-ও তা বলেছেন, সঙ্গে যোগ করেছেন: ফরয নামায। ইয়াহইয়া ইবন সাল্লাম উল্লেখ করেছেন আযানের কথা। আরেক মত হলো, তাঁর সুন্দরতম নামগুলো দিয়ে তাঁকে স্মরণ করা, তাঁর একত্ব ঘোষণা আর মহিমা বর্ণনা করা।"
          },
          {
            "en": "Then al-Qurtubi argues from the next words, wa iqami s-salah: their presence shows the remembrance meant is something other than the prayer, or the verse would repeat itself. Al-Baghawi reads it the other way. For him the remembrance is the five prayers, and the prayer is named again because iqam means guarding the appointed times: whoever delays the prayer past its time is not among those who establish it. At-Tabari reads iqam as performing the prayer with its limits in its times. The two readings stand side by side.",
            "bn": "এরপর কুরতুবী পরের শব্দ ওয়া ইকামিস সালাহ থেকে যুক্তি দেন। এ শব্দ থাকায় বোঝা যায়, এখানে জিকির বলতে নামায ছাড়া অন্য কিছু বোঝানো হয়েছে, নইলে একই কথার পুনরাবৃত্তি হতো। বাগাভী পড়েন উল্টো দিক থেকে। তাঁর মতে জিকির মানে পাঁচ ওয়াক্ত নামায। নামাযের কথা আবার এসেছে, কারণ ইকাম মানে নির্ধারিত ওয়াক্তের হেফাজত। যে নামাযকে ওয়াক্ত পার করে পিছিয়ে দেয়, সে নামায কায়েমকারীদের মধ্যে গণ্য নয়। তাবারী ইকামের অর্থ করেন, নামাযকে তার সীমারেখাসহ ওয়াক্তমতো আদায় করা। দুটি ব্যাখ্যাই পাশাপাশি থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Zakah With an Empty Purse",
          "bn": "খালি থলেতেও যাকাত"
        },
        "p": [
          {
            "en": "Wa ita'i z-zakah: and the giving of zakah. Al-Qurtubi gives al-Hasan's view that this is the obligatory zakah. Al-Baghawi reads it the same way and relays from Ibn 'Abbas that when the time for paying it came, they did not hold it back; he adds, under \"it is said\", that it means righteous deeds. The Muyassar keeps to the plain sense: giving zakah to those entitled to it. On this reading the verse pictures men with money passing through their hands who still pay what is due.",
            "bn": "ওয়া ঈতাইয যাকাহ: আর যাকাত প্রদান। কুরতুবী হাসানের মত আনেন, এটি ফরয যাকাত। বাগাভীও তাই পড়েন এবং ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: যাকাত আদায়ের সময় এলে তারা তা আটকে রাখত না। \"বলা হয়\" বলে তিনি আরেকটি মতও আনেন, এর মানে সৎকর্ম। মুয়াসসার সরল অর্থেই থাকে: হকদারদের কাছে যাকাত পৌঁছে দেওয়া। এ ব্যাখ্যায় আয়াতের ছবি হলো, যাদের হাত দিয়ে টাকা আসা-যাওয়া করে, তারাও পাওনা যাকাত ঠিকঠাক আদায় করে।"
          },
          {
            "en": "At-Tabari opens differently: it is said that it means making obedience to Allah sincere. He brings Ibn 'Abbas, through 'Ali ibn Abi Talha, gathering verses where zakah appears, among them 19:55, 19:31, 24:21 and 19:13, and saying that by zakah he means obedience to Allah and sincerity. Al-Qurtubi gives Ibn 'Abbas the same sense with a reason: since not every believer has wealth. So al-Baghawi on one side, and at-Tabari and al-Qurtubi on the other, relay Ibn 'Abbas in two directions; this article leaves the reports as they stand.",
            "bn": "তাবারী শুরু করেন ভিন্নভাবে: বলা হয়, এর অর্থ আল্লাহর আনুগত্যকে খাঁটি করা। তিনি আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন। ইবন আব্বাস যাকাত শব্দ আছে এমন কয়েকটি আয়াত একসঙ্গে উল্লেখ করেন, যেমন ১৯:৫৫, ১৯:৩১, ২৪:২১ ও ১৯:১৩, তারপর বলেন, যাকাত বলতে আল্লাহর আনুগত্য ও ইখলাস বোঝানো হয়েছে। কুরতুবীও ইবন আব্বাস (রাঃ) থেকে একই অর্থ আনেন, সঙ্গে কারণও দেন: সব মুমিনের তো সম্পদ থাকে না। ফলে একদিকে বাগাভী, অন্যদিকে তাবারী ও কুরতুবী ইবন আব্বাস (রাঃ)-কে দুই রকমভাবে বর্ণনা করেন। এ লেখা বর্ণনাগুলোকে যেমন আছে তেমনই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day That Overturns Hearts",
          "bn": "যেদিন অন্তর উল্টে যায়"
        },
        "p": [
          {
            "en": "Yakhafuna yawman tataqallabu fihi l-qulubu wa l-absar: they fear a Day in which hearts and eyes turn about. At-Tabari, with Zayd ibn Aslam, says it is the Day of Resurrection: hearts turn from its terror between hope of rescue and dread of ruin, and eyes look to which side they will be taken, right or left, and from which side their books will come. The Muyassar says much the same. Ibn Kathir ties it to the force of the fright, beside 40:18, hearts at the throats, and 14:42, eyes that stare.",
            "bn": "ইয়াখাফূনা ইয়াওমান তাতাকাল্লাবু ফীহিল কুলূবু ওয়াল আবসার: তারা ভয় করে এমন এক দিনকে, যেদিন অন্তর আর দৃষ্টি উল্টেপাল্টে যাবে। তাবারী, যায়দ ইবন আসলামের সঙ্গে, বলেন এটি কিয়ামতের দিন। সেদিনের বিভীষিকায় অন্তর দোল খাবে মুক্তির আশা আর ধ্বংসের ভয়ের মাঝে। চোখ খুঁজবে, তাদের কোন দিকে নেওয়া হবে, ডানে না বামে, আর আমলনামা আসবে কোন দিক থেকে। মুয়াসসারও প্রায় একই কথা বলে। ইবন কাসীর একে আতঙ্কের তীব্রতার সঙ্গে যুক্ত করেন, পাশে রাখেন ৪০:১৮, যেখানে অন্তর কণ্ঠনালীতে এসে ঠেকে, আর ১৪:৪২, যেখানে চোখ স্থির হয়ে থাকে।"
          },
          {
            "en": "Al-Qurtubi says the hearts and eyes meant are the disbelievers': hearts torn up to the throats, neither going back nor coming out, eyes blind after seeing. Al-Baghawi gives a similar picture under \"it is said\". Both also give a reading of realisation. In al-Baghawi, hearts turn from the shirk and disbelief they held, and eyes open from their coverings; in al-Qurtubi, the doubters see certainty, like 50:22, though it will not help them then. He adds the sense of being turned over on the Fire, after 33:66 and 6:110. Whose hearts, and what turns them, is left open here.",
            "bn": "কুরতুবী বলেন, এখানে কাফিরদের অন্তর ও চোখের কথা। তাদের অন্তর উপড়ে কণ্ঠনালী পর্যন্ত উঠে আসবে, ফিরেও যাবে না, বেরিয়েও যাবে না। আর চোখ দেখতে দেখতে অন্ধ হয়ে যাবে। বাগাভীও \"বলা হয়\" বলে একই রকম ছবি দেন। দুজনেই আরেকটি ব্যাখ্যা দেন, যেখানে পরিবর্তনটা উপলব্ধির। বাগাভীতে, দুনিয়ায় যে শিরক আর কুফর অন্তরে ছিল তা থেকে অন্তর ফিরে যাবে, চোখের পর্দা খুলে যাবে। কুরতুবীতে, সন্দেহকারীরা সুনিশ্চিত সত্য দেখবে, যেমন ৫০:২২ আয়াতে আছে, তবে তখন তাতে লাভ হবে না। তিনি আগুনের উপর উল্টানোর অর্থও আনেন, ৩৩:৬৬ ও ৬:১১০ আয়াতের আলোকে। কাদের অন্তর আর কী তাকে উল্টায়, সে প্রশ্ন এখানে খোলাই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear That Lightens the Leaving",
          "bn": "যে ভয় ছেড়ে ওঠা সহজ করে"
        },
        "p": [
          {
            "en": "As-Sa'di explains why the fear is named at all. Leaving the world is hard for most souls, the love of earning through every kind of trade is dear to them, and putting Allah's right ahead of it takes effort. So Allah mentioned what would call them to it, by hope and by warning: they fear a Day that turns hearts and eyes from the force of its terror. Because they feared that Day, he says, the work became easy for them, and so did leaving whatever distracts from it.",
            "bn": "ভয়ের কথা কেন এল, সা'দী তা ব্যাখ্যা করেন। দুনিয়া ছাড়া বেশির ভাগ মানুষের জন্য কঠিন। নানা রকম ব্যবসায় রোজগারের ভালোবাসা মনের কাছে প্রিয়, আর তার আগে আল্লাহর হককে রাখতে কষ্ট করতে হয়। তাই আল্লাহ এমন কিছুর কথা বললেন, যা তাদের সেদিকে ডাকে, আশা জাগিয়ে আর সতর্ক করে: তারা এমন এক দিনকে ভয় করে, যার প্রচণ্ড বিভীষিকায় অন্তর আর চোখ উল্টে যায়। সা'দী বলেন, সেই দিনকে তারা ভয় করেছিল বলেই আমল তাদের কাছে সহজ হয়ে গেছে, আর যা আমল থেকে ভুলিয়ে রাখে তা ছেড়ে দেওয়াও।"
          },
          {
            "en": "Ma'arif al-Qur'an adds that these men, though busy with obedience and remembrance, do not grow careless or think themselves free of fear; the fear of the reckoning stays with them, the fruit of the light of guidance named in 24:35. Ibn Kathir sets beside the verse 76:8 to 76:12, those who feed others for Allah's Face and say they fear from their Lord a grim, distressful Day. And 24:38 shows where the fear leads: reward for the best of what they did, and more. A few verses on, 24:41 widens the glorifying to all in the heavens and the earth.",
            "bn": "মাআরিফুল কুরআন যোগ করে, আনুগত্য আর জিকিরে ব্যস্ত থেকেও এই লোকেরা গাফেল হয় না, নিজেদের ভয়মুক্তও মনে করে না। হিসাবের ভয় তাদের মনে থেকেই যায়, আর এটাই ২৪:৩৫ আয়াতে বলা হেদায়াতের আলোর ফল। ইবন কাসীর আয়াতটির পাশে রাখেন ৭৬:৮ থেকে ৭৬:১২, যেখানে কিছু লোক আল্লাহর সন্তুষ্টির জন্য অন্যকে খাওয়ায় আর বলে, তারা তাদের রবের কাছ থেকে এক ভয়ংকর, কঠিন দিনের ভয় করে। আর ২৪:৩৮ দেখায়, এই ভয় কোথায় নিয়ে যায়: সেরা আমলের প্রতিদানে, তারও বেশি কিছুতে। কয়েক আয়াত পরে ২৪:৪১ তাসবীহের দৃশ্যকে আসমান ও যমীনের সবার মধ্যে ছড়িয়ে দেবে।"
          }
        ]
      }
    ]
  },
  "24:38": {
    "sections": [
      {
        "h": {
          "en": "What All of It Was For",
          "bn": "এত কিছু কীসের আশায়"
        },
        "p": [
          {
            "en": "Li-yajziyahumu llahu ahsana ma 'amilu: that Allah may reward them for the best of what they did. The verse opens in the middle of a thought. 24:37 named the men whom trade does not distract, and the Day they fear; its own reflection tells that part. At-Tabari gathers all of it into a short phrase, they did that: trade and sale did not divert them from the remembrance of Allah, they established the prayer, gave the zakah and obeyed their Lord. Then comes the purpose, so that Allah would reward them on the Day of Resurrection.",
            "bn": "লিয়াজযিয়াহুমুল্লাহু আহসানা মা আমিলু: যাতে আল্লাহ তাদের সবচেয়ে ভালো আমলের প্রতিদান দেন। আয়াতটি শুরু হয়েছে চলতি কথার মাঝখান থেকে। ব্যবসা যাদের গাফেল করে না, আর যে দিনকে তারা ভয় করে, সে কথা এসেছে ২৪:৩৭ আয়াতে। তার নিজের আলোচনায় তা বলা আছে। তাবারী পুরো কথাটা ছোট এক বাক্যে গুটিয়ে আনেন: তারা এসব করেছে। অর্থাৎ ব্যবসা বা বেচাকেনা তাদের আল্লাহর জিকির থেকে সরাতে পারেনি, তারা নামায কায়েম করেছে, যাকাত দিয়েছে, রবের আনুগত্য করেছে। এরপর আসে উদ্দেশ্য: যাতে কিয়ামতের দিন আল্লাহ তাদের প্রতিদান দেন।"
          },
          {
            "en": "At-Tabari's sentence carries two motives and does not choose between them. They did it, he says, out of fear of His punishment on the Day of Resurrection, and so that He would reward them for it. The fear looks back to the end of 24:37, and the hope is the opening of 24:38. Al-Baghawi names the hope as well: they occupied themselves with the remembrance of Allah, the prayer and the zakah so that Allah would reward them. Read this way, the reward is what the work was reaching for.",
            "bn": "তাবারীর বাক্যে দুটি টান পাশাপাশি আছে। একটিকে রেখে অন্যটিকে তিনি বাদ দেন না। তিনি বলেন, তারা এ কাজ করেছে কিয়ামতের দিনের শাস্তির ভয়ে, আর করেছে যাতে আল্লাহ তাদের প্রতিদান দেন। ভয়টা ২৪:৩৭ আয়াতের শেষ কথা, আশাটা ২৪:৩৮ আয়াতের প্রথম কথা। আশার কথাটা বাগাভীও বলেন: তারা আল্লাহর জিকির, নামায আর যাকাতে ব্যস্ত থেকেছে, যাতে আল্লাহ তাদের প্রতিদান দেন। এভাবে পড়লে আমলের হাত শুরু থেকেই প্রতিদানের দিকে বাড়ানো ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Is Hoping for Reward a Fault?",
          "bn": "সওয়াবের আশা কি দোষের?"
        },
        "p": [
          {
            "en": "Some readers grow uneasy here. Would a purer worshipper not want nothing at all? The verse praises these men and names the reward as the purpose of their work. Ibn Kathir's abridged English, which comments on 24:36 to 24:38 together, sets beside them the people of 76:8 to 76:12, who feed others and say they want no reward and no thanks from them. That refusal is spoken to the people being fed. The same passage has them fear a Day from their Lord, and it ends with how He rewarded them.",
            "bn": "এখানে এসে কারও কারও অস্বস্তি লাগে। ইবাদত আরও খাঁটি হলে মানুষ কি কিছুই না চেয়ে ইবাদত করত না? আয়াত কিন্তু এই মানুষদের প্রশংসা করতে করতেই জানিয়ে দেয়, তাদের আমলের উদ্দেশ্য ছিল প্রতিদান। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরে ২৪:৩৬ থেকে ২৪:৩৮ একসঙ্গে ব্যাখ্যা করা। সেখানে এদের পাশে এসেছে ৭৬:৮ থেকে ৭৬:১২ আয়াতের মানুষেরা, যারা অন্যকে খাওয়ায় আর বলে, তোমাদের কাছে আমরা প্রতিদানও চাই না, কৃতজ্ঞতাও না। কথাটা বলা হচ্ছে তাদের, যাদের খাওয়ানো হচ্ছে। ওই আয়াতগুলোতেই তারা রবের পক্ষ থেকে এক দিনকে ভয় করে, আর শেষে আছে তিনি তাদের কী প্রতিদান দিলেন।"
          },
          {
            "en": "None of the commentaries read here attaches a narration from al-Bukhari or Muslim to the words of this verse. Ibn Kathir and al-Qurtubi relay a few reports without grading them; nothing here rests on them. A general narration, not attached to the verse, comes close to a working day. Al-Bukhari records in his Sahih (5351), from Abu Mas'ud al-Ansari (RA), that the Prophet ﷺ said: \"When a Muslim spends something on his family intending to receive Allah's reward it is regarded as Sadaqa for him.\" The groceries are the same either way. What the spender hopes for from Allah is what turns them into charity.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটি এ আয়াতের কথার সঙ্গে বুখারী বা মুসলিমের কোনো হাদীস জুড়ে দেয়নি। ইবন কাসীর ও কুরতুবী কয়েকটি বর্ণনা আনেন, তবে মান বলেন না। এখানকার কোনো কথা সেগুলোর উপর দাঁড়িয়ে নেই। আয়াতের সঙ্গে যুক্ত নয় এমন একটি সাধারণ হাদীস কর্মব্যস্ত দিনের খুব কাছের কথা বলে। বুখারী তাঁর সহীহে (৫৩৫১) আবু মাসউদ আনসারী (রাঃ) থেকে আনেন, নবী ﷺ বলেছেন: \"মুসলিম যখন সওয়াবের আশা রেখে নিজের পরিবারের জন্য কিছু খরচ করে, তা তার জন্য সদকা হয়।\" (আমাদের অনুবাদ) বাজারের থলে দুই ক্ষেত্রেই এক। খরচকারী আল্লাহর কাছে কী আশা করছে, সেটাই থলেটাকে সদকা বানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Best, Heard Three Ways",
          "bn": "সবচেয়ে ভালো বলতে কোনটা"
        },
        "p": [
          {
            "en": "Ahsana ma 'amilu, the best of what they did, is not heard in one way. At-Tabari says Allah rewards them on the Day of Resurrection by the best of the deeds they did in this world. The Muyassar is close to him: He gives them the reward of the best of their deeds. Here best is the finest part of a person's record. The reflection on 16:96 and 16:97 follows the same wording where it describes a wage.",
            "bn": "আহসানা মা আমিলু, তারা যা করেছে তার সবচেয়ে ভালোটা। কথাটা সবাই একভাবে শোনেননি। তাবারী বলেন, দুনিয়ায় তারা যেসব আমল করেছে, কিয়ামতের দিন আল্লাহ তার সেরাগুলো দিয়ে তাদের প্রতিদান দেবেন। মুয়াসসারের কথাও কাছাকাছি: আল্লাহ তাদের সেরা আমলগুলোর সওয়াব দেবেন। এখানে সবচেয়ে ভালো মানে আমলনামার সেরা অংশ। একই কথা যেখানে মজুরির বর্ণনায় এসেছে, ১৬:৯৬ ও ১৬:৯৭ আয়াতের আলোচনায় তা দেখা হয়েছে।"
          },
          {
            "en": "As-Sa'di hears a sorting. The best of what they did means their good and righteous deeds, he says, because such people also do things that are merely permitted, and other things besides, while reward belongs only to the good deed. He sets 39:35 beside it, where Allah clears the doers of good of the worst they did and rewards them by the best. On this reading the verse lifts the righteous deeds out of an ordinary day at the stall.",
            "bn": "সা'দী এতে বাছাইয়ের কথা শোনেন। তাঁর মতে সবচেয়ে ভালো মানে তাদের নেক আমলগুলো। কারণ এমন মানুষ মুবাহ কাজও করে, আরও নানা কিছু করে, অথচ সওয়াব মেলে শুধু ভালো আমলের। পাশে তিনি রাখেন ৩৯:৩৫ আয়াত, যেখানে আল্লাহ সৎকর্মশীলদের সবচেয়ে মন্দ কাজ মুছে দেন আর সেরা আমল দিয়ে তাদের প্রতিদান দেন। এ ব্যাখ্যায় আয়াতটি দোকানে কাটানো সাধারণ একটা দিনের ভেতর থেকে নেক আমলগুলো তুলে নেয়।"
          },
          {
            "en": "Ibn Kathir hears acceptance. These are among the people whose best deeds Allah accepts and whose bad deeds He passes over. Al-Baghawi runs near him: Allah rewards them for their good deeds, and whatever was bad in what they did, He does not repay them for it. Both say aloud something the verse leaves out, that these praised men had misdeeds as well. The three hearings are left side by side here.",
            "bn": "ইবন কাসীর শোনেন কবুল হওয়ার কথা। এরা সেই লোকদের দলে, যাদের সেরা আমল আল্লাহ কবুল করেন আর মন্দ কাজগুলো মাফ করে ছেড়ে দেন। বাগাভীর কথাও এর কাছাকাছি: আল্লাহ তাদের নেক আমলের প্রতিদান দেন, আর তাদের কাজে মন্দ যা ছিল তার বদলা দেন না। আয়াত যা মুখে আনেনি, দুজনেই তা বলে দেন: প্রশংসা পাওয়া এই মানুষগুলোরও মন্দ কাজ ছিল। তিনটি ব্যাখ্যাই এখানে পাশাপাশি রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Only the Good Is Named",
          "bn": "শুধু ভালো কাজের কথাই কেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops at that silence. The verse mentions the reward for good deeds and does not mention repayment for bad ones, even though, he notes, Allah does repay those as well. He gives two reasons. The first is that the verse is a targhib, words meant to awaken desire, so it keeps to what is hoped for. 24:37 had just ended with a Day that overturns hearts and eyes. The same people now hear only what draws them forward.",
            "bn": "এই নীরবতার সামনে কুরতুবী থামেন। আয়াতে ভালো কাজের প্রতিদানের কথা আছে, মন্দ কাজের প্রতিফলের কথা নেই। অথচ, তিনি মনে করিয়ে দেন, আল্লাহ মন্দেরও প্রতিফল দেন। এর দুটি কারণ তিনি বলেন। প্রথমত, এ আয়াত তারগীব, মনে আগ্রহ জাগানোর কথা, তাই শুধু আশার দিকটাই এসেছে। ২৪:৩৭ শেষ হয়েছিল এমন এক দিনের কথায়, যেদিন অন্তর আর চোখ উল্টে যাবে। সেই একই মানুষেরা এবার শুনছে কেবল সেই কথা, যা তাদের সামনে টানে।"
          },
          {
            "en": "His second reason looks at who is being described: a people from whom major sins do not come, so that their small sins were forgiven. That is al-Qurtubi's explanation, one of two, for why the verse is silent. It is not a certificate. Nobody can find his own prayer or his own shop in 24:37 and conclude that his sins no longer count. Al-Qurtubi's own sentence says in passing that bad deeds are repaid, and whose slips have been forgiven is known to Allah alone.",
            "bn": "দ্বিতীয় কারণে তিনি দেখেন বর্ণনাটা কাদের। এরা এমন লোক, যাদের থেকে কবীরা গুনাহ হয় না, তাই তাদের ছোট গুনাহগুলো মাফ হয়ে গেছে। আয়াত কেন চুপ, এ হলো কুরতুবীর দেওয়া দুই ব্যাখ্যার একটি। কারও হাতে ধরিয়ে দেওয়া সনদ নয়। ২৪:৩৭ আয়াতে নিজের নামায বা নিজের দোকান খুঁজে পেয়ে কেউ ধরে নিতে পারে না যে তার গুনাহের আর হিসাব নেই। কুরতুবীর নিজের বাক্যেই তো আছে, মন্দ কাজেরও প্রতিফল আছে। আর কার ত্রুটি মাফ হয়েছে, তা জানেন শুধু আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "On Top of the Wage",
          "bn": "পাওনার উপরে আরও"
        },
        "p": [
          {
            "en": "Wa yazidahum min fadlih: and give them more from His bounty. Al-Qurtubi allows two senses. The increase may be the good deed multiplied to ten like it, or it may be what Allah gives as a favour, not as recompense. Ibn Kathir takes the first way: Allah accepts the good from them and multiplies it, and he cites 4:40, 6:160, 2:245 and 2:261. The Muyassar likewise speaks of their good deeds being multiplied. In this sense there is still a deed underneath, grown far beyond its size.",
            "bn": "ওয়া ইয়াযীদাহুম মিন ফাদলিহ: আর নিজ অনুগ্রহ থেকে তাদের আরও বাড়িয়ে দেন। কুরতুবী এর দুটি অর্থের সুযোগ রাখেন। বাড়তিটা হতে পারে নেকির ১০ গুণ হয়ে যাওয়া। আবার হতে পারে এমন দান, যা কোনো কিছুর প্রতিদান নয়, নিছক অনুগ্রহ। ইবন কাসীর প্রথম পথে হাঁটেন: আল্লাহ তাদের ভালোটা কবুল করেন আর তা বহু গুণ করে দেন। পাশে তিনি আনেন ৪:৪০, ৬:১৬০, ২:২৪৫ ও ২:২৬১। মুয়াসসারও নেকি বহু গুণ হওয়ার কথাই বলে। এ অর্থে বাড়তির নিচে একটা আমল থাকে, শুধু তা নিজের মাপ ছাড়িয়ে অনেক বড় হয়ে গেছে।"
          },
          {
            "en": "Al-Baghawi goes the other way: the increase is what they did not earn by their deeds. At-Tabari says that, on top of the reward for their best deeds, Allah favours them with whatever He loves of His honour for them. As-Sa'di speaks of a great increase beyond the recompense that matches their deeds. The reflection on 35:29 and 35:30 follows the same phrase further.",
            "bn": "বাগাভী যান অন্য পথে: বাড়তিটা তা-ই, যা তারা আমল দিয়ে পাওনা করেনি। তাবারী বলেন, সেরা আমলের সওয়াবের উপরে আল্লাহ নিজের পক্ষ থেকে তাদের আরও অনুগ্রহ করেন, তাদের জন্য যে সম্মান তিনি পছন্দ করেন তা দিয়ে। সা'দীর ভাষায় এ হলো আমলের সমান প্রতিদানের বাইরে অনেক বড় এক বৃদ্ধি। একই কথার আরও ব্যাখ্যা আছে ৩৫:২৯ ও ৩৫:৩০ আয়াতের আলোচনায়।"
          },
          {
            "en": "The order of the two clauses matters. First comes the reward, named beside what they did. Then comes the more, named beside Him: min fadlihi, from His bounty. A general narration in Sahih al-Bukhari (6463) keeps the same balance. The Prophet ﷺ told his Companions that no one's deeds would save him, his own included, unless Allah covered him with mercy; the wording is in the reflection on 5:10. So a believer can work for the reward, as this verse says, without treating the work as its price.",
            "bn": "দুই অংশের ক্রমটা খেয়াল করার মতো। আগে প্রতিদান, যার পাশে আছে তাদের আমল। তারপর বাড়তি, যার পাশে আছেন তিনি নিজে: মিন ফাদলিহ, তাঁর অনুগ্রহ থেকে। সহীহ বুখারীর একটি সাধারণ হাদীস (৬৪৬৩) এই ভারসাম্যই ধরে রাখে। নবী ﷺ সাহাবীদের জানিয়েছিলেন, কারও আমল তাকে বাঁচাবে না, তাঁর নিজেরটাও নয়, যদি না আল্লাহ রহমতে ঢেকে নেন। পুরো ভাষ্য আছে ৫:১০ আয়াতের আলোচনায়। মুমিন তাই প্রতিদানের আশায় আমল করতে পারে, এ আয়াত যেমন বলছে, কিন্তু আমলটাকে সেই প্রতিদানের দাম ভেবে বসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Phrase in Three Verses",
          "bn": "তিন আয়াতে একই কথা"
        },
        "p": [
          {
            "en": "Min fadlihi has already been heard twice in this part of the surah. In 24:32, if those who are to be married are poor, Allah will enrich them from His bounty. In 24:33, those who cannot find the means to marry are to stay chaste until Allah enriches them from His bounty. In 24:38 the phrase returns for the men of the raised houses, and in at-Tabari's reading it belongs to the Day of Resurrection.",
            "bn": "মিন ফাদলিহ কথাটা সূরার এ অংশে আগেও দুবার এসেছে। ২৪:৩২ আয়াতে যাদের বিয়ে দেওয়া হবে, তারা গরিব হলে আল্লাহ নিজ অনুগ্রহ থেকে তাদের সচ্ছল করবেন। ২৪:৩৩ আয়াতে যাদের বিয়ের সামর্থ্য নেই, তারা সংযমে থাকবে, যতদিন না আল্লাহ নিজ অনুগ্রহ থেকে তাদের সচ্ছল করেন। ২৪:৩৮ আয়াতে কথাটা ফিরে এল সেই সমুন্নত ঘরগুলোর মানুষদের জন্য। তাবারীর ব্যাখ্যায় এবার তা কিয়ামতের দিনের কথা।"
          },
          {
            "en": "The commentators read here do not draw this line; a reader sees it only by setting the verses side by side. One person is short of money for a marriage. Another will stand before Allah with deeds that feel too few. Both are pointed to the same source, and it is not their own purse. Nor is this a promise that a shop which closes for prayer will always earn more: at-Tabari and as-Sa'di explain the end of the verse as favour, honour and reward.",
            "bn": "এখানে পড়া তাফসীরকারেরা আয়াতগুলোর মাঝে এ রেখা টানেননি। পাশাপাশি রাখলে তবেই পাঠকের চোখে তা পড়ে। একজনের বিয়ের টাকা কম। আরেকজন আল্লাহর সামনে দাঁড়াবে এমন আমল নিয়ে, যা তার নিজের কাছেই কম মনে হয়। দুজনকেই দেখানো হচ্ছে একই উৎস, আর সে উৎস তাদের নিজেদের থলে নয়। নামাযের জন্য দোকান বন্ধ করলে আয় সব সময় বাড়বে, এমন প্রতিশ্রুতিও এখানে নেই। তাবারী ও সা'দী আয়াতের শেষ কথাটা ব্যাখ্যা করেন অনুগ্রহ, সম্মান আর সওয়াব দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift With No Questions",
          "bn": "যে দানের হিসাব চাওয়া হয় না"
        },
        "p": [
          {
            "en": "Wa-llahu yarzuqu man yasha'u bi-ghayri hisab: and Allah provides for whom He wills without account. Two things are heard in hisab here. One is being called to account. At-Tabari says Allah does not reckon with a person over what He gave him; al-Qurtubi agrees and adds why: His giving has no end. The other is counting. The Muyassar and as-Sa'di both say without number and without measure, and as-Sa'di calls the phrase an expression for very great abundance. Such giving, he says, is beyond the reach of the person's deed, and even of his wish. The reflections on 2:212 and 40:40 collect other readings of the phrase.",
            "bn": "ওয়াল্লাহু ইয়ারযুকু মাই ইয়াশাউ বিগাইরি হিসাব: আর আল্লাহ যাকে চান বিনা হিসাবে রিযিক দেন। হিসাব শব্দে এখানে দুটি কথা শোনা যায়। একটি কৈফিয়ত নেওয়া। তাবারী বলেন, আল্লাহ যা দান করলেন তা নিয়ে গ্রহীতার কাছে হিসাব নেন না। কুরতুবীও তা-ই বলেন, সঙ্গে কারণটা যোগ করেন: তাঁর দানের কোনো শেষ নেই। অন্যটি গোনা। মুয়াসসার ও সা'দী, দুই জায়গাতেই আছে: না গুনে, না মেপে। সা'দীর মতে কথাটা অঢেল পরিমাণ বোঝানোর এক প্রকাশভঙ্গি। তিনি বলেন, এ দান পর্যন্ত মানুষের আমল পৌঁছায় না, এমনকি তার আকাঙ্ক্ষাও নয়। কথাটার আরও ব্যাখ্যা আছে ২:২১২ ও ৪০:৪০ আয়াতের আলোচনায়।"
          },
          {
            "en": "The next verse ends on the same word, turned round. 24:38 closes bi-ghayri hisab, without account. 24:39, on those who disbelieved, says Allah paid the man his account in full, and closes wa-llahu sari'u l-hisab, Allah is swift in account. The mirage belongs to that verse's own reflection. Both verses describe deeds and where they lead with Allah. Neither licenses anyone to place a living person or a community on either side. This verse says whom He wills, and leaves the naming to Him.",
            "bn": "পরের আয়াত শেষ হয় এই শব্দেই, তবে ঘুরিয়ে। ২৪:৩৮ থামে বিগাইরি হিসাব বলে, বিনা হিসাবে। ২৪:৩৯ কাফিরদের কথা বলতে গিয়ে জানায়, আল্লাহ লোকটির হিসাব পুরোপুরি চুকিয়ে দিলেন, আর থামে ওয়াল্লাহু সারীউল হিসাব বলে, আল্লাহ দ্রুত হিসাব নেন। মরীচিকার কথা সে আয়াতের নিজের আলোচনায় আছে। দুই আয়াতই বলছে আমলের কথা, আর আল্লাহর কাছে তা কোথায় গিয়ে দাঁড়ায়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়কে এপাশে বা ওপাশে বসানোর অনুমতি কোনোটিই দেয় না। এ আয়াত শুধু বলে, যাকে তিনি চান। নাম বলার কাজটা তাঁরই হাতে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Till Cannot Show",
          "bn": "ক্যাশবাক্সে যা ধরা পড়ে না"
        },
        "p": [
          {
            "en": "A shopkeeper who shuts for prayer can work out by evening what it cost. What 24:38 sets on the other side cannot be worked out: the best of the deed rewarded, more added to it, and a giving that is not counted. The verse does not deny the loss. It says what these men were hoping for when they accepted it. Most days hold a small exchange like that, a message left unanswered until after the prayer, or zakah paid in a month when money is tight.",
            "bn": "নামাযের জন্য দোকান বন্ধ করলে কত ক্ষতি হলো, সন্ধ্যায় তা বের করা যায়। ২৪:৩৮ আয়াত উল্টো পাল্লায় যা রাখে, তা বের করা যায় না: সেরা আমলের প্রতিদান, তার উপরে বাড়তি, আর না গুনে দেওয়া দান। আয়াত ক্ষতিটা অস্বীকার করে না। শুধু বলে, ক্ষতি মেনে নেওয়ার সময় এই মানুষেরা কীসের আশায় ছিল। আমাদেরও বেশির ভাগ দিনে এমন ছোটখাটো বিনিময় থাকে। নামাযের পর পর্যন্ত একটা মেসেজের উত্তর না দেওয়া, কিংবা টানাটানির মাসেও যাকাত দিয়ে দেওয়া।"
          },
          {
            "en": "So the verse can be carried through a single deed. Before it, hope plainly for what Allah has named here. During it, try to make this one of your best, whether it is one prayer without hurry or one honest sale. Afterwards, do not present a bill. Ask for the more, which was never owed to anyone, and ask to be among those He wills. Whether the deed was accepted is with Him.",
            "bn": "আয়াতটা তাই একটা আমলের শুরু থেকে শেষ পর্যন্ত সঙ্গে রাখা যায়। শুরুর আগে মন খুলে আশা করুন, আল্লাহ এখানে যা বলেছেন তার। করার সময় চেষ্টা করুন, এ আমলটা যেন আপনার সেরাগুলোর একটি হয়। তা হতে পারে তাড়াহুড়া ছাড়া এক ওয়াক্ত নামায, কিংবা সৎভাবে করা একটা বেচাকেনা। শেষ হলে পাওনার কাগজ এগিয়ে দেবেন না। সেই বাড়তিটুকু চান, যা কারও পাওনা ছিল না। আর চান, তিনি যাদের ইচ্ছা করেন তাদের একজন হতে। কবুল হলো কি না, সে খবর তাঁর কাছে।"
          }
        ]
      }
    ]
  },
  "24:39": {
    "sections": [
      {
        "h": {
          "en": "After the Lamp, a Mirage",
          "bn": "প্রদীপের পরে মরীচিকা"
        },
        "p": [
          {
            "en": "Wa-lladhina kafaru a'maluhum ka-sarabin bi-qi'ah: and those who disbelieved, their deeds are like a mirage on a level plain. Al-Qurtubi explains the placement in a single clause: having struck the parable of the believer, Allah struck the parable of the disbeliever. The believer's side began with the Light verse, 24:35, and ran through the houses where His name is remembered, the men whom trade does not distract, and the reward in 24:38, the best of what they did and more from His bounty.",
            "bn": "ওয়াল্লাযীনা কাফারূ আ'মালুহুম কাসারাবিম বিকী'আহ: আর যারা কুফরি করেছে, তাদের আমল সমতল প্রান্তরের মরীচিকার মতো। আয়াতটি এখানে কেন, কুরতুবী তা এক বাক্যে বলে দেন। মুমিনের উপমা দেওয়ার পর আল্লাহ কাফিরের উপমা দিলেন। মুমিনের দিকটা শুরু হয়েছিল ২৪:৩৫ আয়াতের নূরের উপমা দিয়ে। তারপর এসেছে সেই ঘরগুলোর কথা যেখানে তাঁর নাম স্মরণ করা হয়, সেই মানুষদের কথা যাদের ব্যবসা-বাণিজ্য গাফেল করে না। শেষে ২৪:৩৮ আয়াতের প্রতিদান: তাদের সেরা আমলের বিনিময়, সঙ্গে তাঁর অনুগ্রহ থেকে আরও বেশি।"
          },
          {
            "en": "Ma'arif al-Qur'an marks the same hinge. So far, it says, the righteous believers were described, whose chests are niches for the light of guidance; verses 39 and 40 turn to disbelievers who were given that light in their nature but turned away when revelation reached them, and stayed in darkness. At-Tabari names the people of the verse as those who denied the oneness of their Lord and belied this Qur'an and him who brought it. The Muyassar says: those who disbelieved in their Lord and belied His messengers.",
            "bn": "মাআরিফুল কুরআনও এই মোড়টা চিহ্নিত করে। এতক্ষণ বলা হয়েছে নেককার মুমিনদের কথা, যাদের বুক হেদায়াতের নূর রাখার তাক। ৩৯ ও ৪০ আয়াতে আসছে সেই কাফিরদের কথা, যাদের স্বভাবে আল্লাহ ওই নূর দিয়েছিলেন, কিন্তু ওহি পৌঁছালে তারা মুখ ফিরিয়ে নিল আর অন্ধকারেই থেকে গেল। তাবারী আয়াতের লোকদের পরিচয় দেন এভাবে: যারা তাদের রবের তাওহীদ অস্বীকার করেছে, এই কুরআনকে মিথ্যা বলেছে, আর যিনি তা নিয়ে এসেছেন তাঁকেও। মুয়াসসার বলে: যারা তাদের রবের সঙ্গে কুফরি করেছে এবং তাঁর রাসূলদের মিথ্যা বলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shimmer on Level Ground",
          "bn": "সমতল ভূমিতে ঝিলমিল"
        },
        "p": [
          {
            "en": "The commentators keep the sarab apart from its cousin, the al. At-Tabari says the sarab is what clings to the ground, at midday when the heat grows fierce, while the al looks like water hanging between sky and earth and comes early in the day. Ibn Kathir keeps the same division. Al-Qurtubi gives the name's origin: it is called sarab because it yasrubu, runs along like water, and it appears only in open country and heat, where the thirsty man is deceived by it. Al-Baghawi adds what happens up close: it scatters, and nothing is seen.",
            "bn": "তাফসীরকারেরা সারাবকে আলাদা রাখেন তার কাছাকাছি আরেক জিনিস 'আল' থেকে। তাবারী বলেন, সারাব মাটির সঙ্গে লেপ্টে থাকে, দেখা দেয় দুপুরে যখন গরম তীব্র হয়। আর আল দেখায় আসমান ও জমিনের মাঝখানে ঝুলে থাকা পানির মতো, আসে দিনের শুরুতে। ইবন কাসীরও একই ভাগ রাখেন। কুরতুবী নামের উৎস বলেন: একে সারাব বলা হয় কারণ তা ইয়াসরুবু, অর্থাৎ পানির মতো বয়ে চলে। খোলা প্রান্তর আর গরম ছাড়া তা দেখা দেয় না, আর সেখানেই পিপাসার্ত মানুষ ধোঁকা খায়। কাছে গেলে কী হয়, বাগাভী তা যোগ করেন: তা মিলিয়ে যায়, কিছুই আর চোখে পড়ে না।"
          },
          {
            "en": "Bi-qi'ah places the mirage. At-Tabari and Ibn Kathir take qi'ah as the plural of qa', like jirah from jar, and define the qa' as ground that spreads out wide and level, where the mirage forms; Ibn 'Abbas, in at-Tabari's chain, says simply: level ground. Al-Qurtubi records the other view, from Abu 'Ubaydah through an-Nahhas, that qi'ah and qa' are a single word in the singular. He adds that the qa' bears no plants and that its root sense is a low place where water settles. As-Sa'di glosses it as ground with no tree and no plant.",
            "bn": "বিকী'আহ শব্দটা মরীচিকার জায়গা দেখিয়ে দেয়। তাবারী ও ইবন কাসীর কী'আহকে কা' শব্দের বহুবচন ধরেন, যেমন জার থেকে জীরাহ। কা' মানে চওড়া হয়ে বিছিয়ে থাকা সমতল ভূমি, যেখানে মরীচিকা দেখা দেয়। তাবারীর সনদে ইবন আব্বাস (রাঃ) শুধু বলেন: সমতল ভূমি। কুরতুবী অন্য মতটিও আনেন, নাহহাসের মাধ্যমে আবু উবাইদা থেকে: কী'আহ আর কা' আসলে একবচনের একই শব্দ। তিনি আরও বলেন, কা'-তে কোনো গাছপালা জন্মায় না, আর শব্দটির মূল অর্থ নিচু জায়গা যেখানে পানি জমে থাকে। সা'দীর ব্যাখ্যা: এমন ভূমি যেখানে গাছও নেই, চারাও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Parched Traveller",
          "bn": "তৃষ্ণায় কাতর পথিক"
        },
        "p": [
          {
            "en": "Yahsabuhu az-zam'anu ma'an: the parched man reckons it water. At-Tabari reads az-zam'an as the thirsty among people, and Ibn Kathir as whoever needs water and heads for it to drink. As-Sa'di dwells on why the verse picks the thirsty: a man in severe thirst imagines what others would not, because of the thirst he carries, and this is a false reckoning. When he reaches it and finds nothing, as-Sa'di continues, he regrets bitterly, and his thirst grows worse, because his hope has been cut off.",
            "bn": "ইয়াহসাবুহুয যাম'আনু মা'আন: পিপাসার্ত লোকটি একে পানি মনে করে। তাবারীর ব্যাখ্যায় যাম'আন মানে মানুষের মধ্যে যে তৃষ্ণার্ত। ইবন কাসীরের ভাষায়, যার পানির দরকার, আর তাই পান করতে সেদিকে ছুটে যায়। আয়াত কেন তৃষ্ণার্তকেই বেছে নিল, সা'দী তা নিয়ে ভাবেন। প্রচণ্ড তৃষ্ণায় কাতর মানুষ এমন কিছু কল্পনা করে যা অন্যরা করে না, কারণ তৃষ্ণা তাকে তাড়া করছে। এ হিসাবটাই ভুল। সা'দী আরও বলেন, পৌঁছে কিছু না পেয়ে সে ভীষণ আফসোস করে, আর আশা ভেঙে যাওয়ায় তার তৃষ্ণা আরও বেড়ে যায়।"
          },
          {
            "en": "At-Tabari raises a question a careful reader might ask. If the mirage is nothing, what does the pronoun in ja'ahu, he came to it, point to? His answer: it is something seen from afar, like mist that looks thick at a distance, or like motes of dust, and when a man comes near it thins and becomes like air. He also allows a second reading, that the man came to the place of the mirage, the verse naming the mirage in place of its site. Al-Baghawi records that second view too, introduced with it was said.",
            "bn": "সতর্ক পাঠকের মনে যে প্রশ্ন জাগতে পারে, তাবারী নিজেই তা তোলেন। মরীচিকা যদি কিছুই না হয়, তবে জা'আহু, সে তার কাছে এল, এখানে 'তার' বলতে কী বোঝায়? তাঁর জবাব: মরীচিকা এমন জিনিস যা দূর থেকে দেখা যায়, যেমন কুয়াশা দূর থেকে ঘন দেখায়, কিংবা বাতাসে ভাসা ধূলিকণা। মানুষ কাছে গেলে তা পাতলা হয়ে বাতাসের মতো হয়ে যায়। তিনি আরেকটি অর্থও সম্ভব মনে করেন: লোকটি মরীচিকার জায়গায় এল, আয়াত জায়গার বদলে মরীচিকার নাম নিয়েছে। বাগাভীও এই দ্বিতীয় মতটি 'বলা হয়' বলে উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When He Reaches It",
          "bn": "যখন সে পৌঁছে যায়"
        },
        "p": [
          {
            "en": "When does the traveller reach the mirage? The early authorities in at-Tabari's chains place it at death. Mujahid says his coming to it is his death and his leaving the world, and that he finds Allah at that leaving. Qatadah says the disbeliever, when he dies, does not find his deed to be anything. Ibn 'Abbas, in another chain, describes a man whose thirst grew severe, who saw a mirage, went after it, reached it, found nothing, and was taken by death at that moment. Al-Baghawi says it comes when the angel of death comes.",
            "bn": "পথিক মরীচিকার কাছে পৌঁছায় কখন? তাবারীর সনদে আসা প্রথম যুগের আলিমরা এটাকে মৃত্যুর মুহূর্ত ধরেন। মুজাহিদ বলেন, তার কাছে আসা মানে তার মৃত্যু, দুনিয়া ছেড়ে যাওয়া, আর সেই বিদায়ের সময়েই সে আল্লাহকে পায়। কাতাদা বলেন, কাফির মারা গেলে দেখে তার আমল কিছুই না। আরেক সনদে ইবন আব্বাস (রাঃ) এক লোকের ছবি আঁকেন: তৃষ্ণা তীব্র হলে সে মরীচিকা দেখল, পিছু নিল, কাছে পৌঁছাল, কিছুই পেল না, আর ঠিক তখনই তার মৃত্যু হলো। বাগাভী বলেন, এ মুহূর্ত আসে যখন মৃত্যুর ফেরেশতা আসেন।"
          },
          {
            "en": "Others place the arrival on the Day of Resurrection. Ubayy ibn Ka'b, narrated by at-Tabari, says the disbeliever comes on the Day of Resurrection thinking he has good with Allah, finds none, and is entered into the Fire. Ibn Kathir, as-Sa'di and the Muyassar speak of the Day of Resurrection or the Day of Recompense, and al-Qurtubi of coming before Allah. At-Tabari holds the two together: at his perishing the disbeliever found Allah on the watch for him, and on the Day of Resurrection He paid him the reckoning of the deeds he did in the world.",
            "bn": "অন্যরা পৌঁছানোর মুহূর্তকে কিয়ামতের দিন ধরেন। তাবারীর বর্ণনায় উবাই ইবন কা'ব (রাঃ) বলেন, কাফির কিয়ামতের দিন আসবে এই ভেবে যে আল্লাহর কাছে তার কিছু কল্যাণ জমা আছে। কিছুই পাবে না, আর তাকে জাহান্নামে প্রবেশ করানো হবে। ইবন কাসীর, সা'দী ও মুয়াসসার বলেন কিয়ামতের দিন বা প্রতিদানের দিনের কথা, আর কুরতুবী বলেন আল্লাহর সামনে হাজির হওয়ার কথা। তাবারী দুই মতকে এক সঙ্গে রাখেন: মৃত্যুর সময় কাফির আল্লাহকে পেল তার জন্য সজাগ প্রহরায়, আর কিয়ামতের দিন তিনি তাকে দুনিয়ায় করা আমলের পুরো হিসাব চুকিয়ে দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "He Found Allah There",
          "bn": "সেখানে সে পেল আল্লাহকে"
        },
        "p": [
          {
            "en": "Then the verse turns: wa wajada Allaha 'indahu fa-waffahu hisabah, and he found Allah there, and He paid him his account in full. At-Tabari, al-Qurtubi, al-Baghawi and the Muyassar all gloss the clause with the phrase bil-mirsad: he found Allah on the watch. Al-Baghawi reads 'indahu as at his deed, and reports that it was said the meaning is that he came before Allah. Al-Qurtubi records two further readings, each with it was said: he found Allah's promise of recompense for his deed, or Allah's command at his gathering. The meanings, he judges, are close.",
            "bn": "তারপর আয়াত মোড় নেয়: ওয়া ওয়াজাদাল্লাহা 'ইন্দাহু ফাওয়াফফাহু হিসাবাহ, আর সে সেখানে পেল আল্লাহকে, অতঃপর তিনি তার হিসাব পুরোপুরি চুকিয়ে দিলেন। তাবারী, কুরতুবী, বাগাভী ও মুয়াসসার সবাই অংশটির ব্যাখ্যায় একই কথা বলেন, বিল-মিরসাদ: সে আল্লাহকে পেল সজাগ প্রহরায়। বাগাভীর মতে 'ইন্দাহু মানে তার আমলের কাছে। তিনি এটাও জানান, কেউ কেউ বলেছেন অর্থ হলো সে আল্লাহর সামনে হাজির হলো। কুরতুবী আরও দুটি ব্যাখ্যা আনেন, প্রতিটিই 'বলা হয়' দিয়ে: সে পেল তার আমলের প্রতিদানের ব্যাপারে আল্লাহর ওয়াদা, কিংবা হাশরের সময় আল্লাহর আদেশ। তাঁর বিচারে অর্থগুলো কাছাকাছি।"
          },
          {
            "en": "As-Sa'di draws out what the wording rules out. The deed did not simply vanish, neither for him nor against him; rather he found Allah with him, and nothing of his deed was hidden from Him, not even the groove on a date stone or the film around it, and none of it, little or much, will go missing. Wa-llahu sari'u al-hisab: at-Tabari explains that He needs no counting on fingers and no memorising by heart, for He knows it all before the servant acts and after. As-Sa'di and the Muyassar add, in identical words: let not the ignorant think that promise slow, for it must come.",
            "bn": "শব্দগুলো কী নাকচ করে দেয়, সা'দী তা খুলে বলেন। আমলটা এমনি হাওয়ায় মিলিয়ে যায়নি যে তার পক্ষেও কিছু রইল না, বিপক্ষেও না। বরং সে আল্লাহকে পেল তার কাছেই, আর তার আমলের কিছুই তাঁর কাছে গোপন রইল না, খেজুরের বিচির খাঁজ বা তার গায়ের পাতলা আবরণটুকুও না। কম-বেশি কিছুই হারাবে না। ওয়াল্লাহু সারী'উল হিসাব: তাবারী বলেন, তাঁর আঙুলে গোনার দরকার নেই, মনে রাখারও দরকার নেই, কারণ বান্দা কাজ করার আগেও তিনি সব জানেন, পরেও জানেন। সা'দী ও মুয়াসসার হুবহু একই ভাষায় যোগ করেন: অজ্ঞরা যেন সেই ওয়াদাকে দেরি মনে না করে, তা আসবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds With No Root",
          "bn": "শিকড়হীন আমল"
        },
        "p": [
          {
            "en": "Why is the water never there? At-Tabari's answer is short: the deed was done upon disbelief in Allah, so it brings no benefit. Al-Qurtubi says they relied on the reward of their deeds, and on coming before Allah found that reward voided by their disbelief, as the man at the mirage found only land without water. Ibn Kathir names two causes: nothing at all is found accepted, either for lack of sincerity or for not following the path of the Shari'ah. He sets 25:23 beside it: and We shall turn to what they did of deeds and make them scattered dust.",
            "bn": "পানি সেখানে কখনো থাকে না কেন? তাবারীর জবাব ছোট: আমলটা করা হয়েছিল আল্লাহর সঙ্গে কুফরির উপর দাঁড়িয়ে, তাই তা কোনো কাজে আসে না। কুরতুবী বলেন, তারা ভরসা করেছিল নিজেদের আমলের সওয়াবের উপর। আল্লাহর সামনে হাজির হয়ে দেখল, কুফরির কারণে সেই সওয়াব বাতিল হয়ে গেছে, ঠিক যেমন মরীচিকার পথিক পেল শুধু পানিহীন মাটি। ইবন কাসীর দুটি কারণ বলেন: কবুল হওয়া কিছুই পাওয়া যায় না, হয় ইখলাসের অভাবে, নয়তো শরিয়তের পথে না চলার কারণে। পাশে তিনি ২৫:২৩ আয়াত রাখেন: আর আমি তাদের কৃত আমলের দিকে অগ্রসর হব, তারপর সেগুলোকে বিক্ষিপ্ত ধূলিকণা বানিয়ে দেব।"
          },
          {
            "en": "As-Sa'di reads the ground itself into the parable. The qi'ah has no tree and no plant, and that, he says, is a likeness for their hearts, in which there is no good and no righteousness for deeds to grow in, because of the cause that prevents it, which is disbelief. He also describes how such deeds look to the ignorant: their outward form deceives, their image beguiles, and the doer himself, needing them as the thirsty need water, takes them for beneficial works.",
            "bn": "সা'দী জমিনটাকেও উপমার অংশ হিসেবে পড়েন। কী'আহতে গাছ নেই, চারাও নেই। তাঁর মতে এটা তাদের অন্তরের উপমা, যেখানে কোনো কল্যাণ নেই, নেকি নেই, যাতে আমল বেড়ে উঠতে পারে। বাধাটা হলো কুফর। এমন আমল অজ্ঞের চোখে কেমন দেখায়, তাও তিনি বলেন: বাইরের চেহারা ধোঁকা দেয়, কল্পনা মন ভোলায়। আর আমলকারী নিজেও, তৃষ্ণার্ত যেমন পানির মুখাপেক্ষী তেমনি সেগুলোর মুখাপেক্ষী হয়ে, সেগুলোকে উপকারী আমল ভেবে বসে।"
          },
          {
            "en": "On whom the verse concerns, al-Qurtubi gathers three reports, each in its narrator's name. Muqatil says it was revealed about Shaybah ibn Rabi'ah ibn 'Abd Shams, who lived as an ascetic seeking religion and disbelieved when the Prophet ﷺ came forth. Abu Sahl says it concerns the People of the Book; ad-Dahhak, the disbeliever's good deeds, such as joining ties of kinship and benefiting neighbours. Al-Qurtubi gives them without chains and prefers none. The Muyassar's examples run with ad-Dahhak's: keeping kinship ties and freeing captives.",
            "bn": "আয়াতটি কাদের নিয়ে, এ বিষয়ে কুরতুবী তিনটি বর্ণনা আনেন, প্রতিটি তার বর্ণনাকারীর নামে। মুকাতিল বলেন, আয়াতটি নাযিল হয়েছিল শাইবা ইবন রাবী'আ ইবন আবদে শামস সম্পর্কে। দ্বীনের খোঁজে সে সংসারবিরাগী জীবন কাটাত, কিন্তু নবী ﷺ আত্মপ্রকাশ করলে কুফরি করল। আবু সাহল বলেন, এটি আহলে কিতাব সম্পর্কে। দাহহাক বলেন, এটি কাফিরের ভালো কাজ নিয়ে, যেমন আত্মীয়তার সম্পর্ক রক্ষা ও প্রতিবেশীর উপকার। কুরতুবী এগুলো সনদ ছাড়াই আনেন, কোনোটিকে প্রাধান্য দেন না। মুয়াসসারের উদাহরণও দাহহাকের দিকেই যায়: আত্মীয়তার বন্ধন রক্ষা আর বন্দিমুক্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mirage Made of Fire",
          "bn": "আগুনের মরীচিকা"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches a single narration here, saying it is in the two Sahihs. It does not mention the verse, but it shows a mirage on the Day of Resurrection. It belongs to a long hadith of Abu Sa'id al-Khudri about that Day, which al-Bukhari records in his Sahih, no. 4581 in the Darussalam numbering; his placing it in the Sahih is his own grading of it as sound. The passage Ibn Kathir means comes after every nation is told to follow what it used to worship.",
            "bn": "ইবন কাসীর এখানে একটিমাত্র বর্ণনা যুক্ত করেন, আর বলেন তা দুই সহীহ গ্রন্থে আছে। বর্ণনাটিতে আয়াতের উল্লেখ নেই, তবে তাতে কিয়ামতের দিনের এক মরীচিকার ছবি আছে। এটি সেই দিন নিয়ে আবু সাঈদ খুদরী (রাঃ)-এর দীর্ঘ এক হাদীসের অংশ। বুখারী তা তাঁর সহীহ গ্রন্থে এনেছেন, দারুস সালাম গণনায় ৪৫৮১ নম্বরে। সহীহতে স্থান দেওয়াই তাঁর নিজের পক্ষ থেকে একে বিশুদ্ধ বলে গণ্য করা। ইবন কাসীর যে অংশের কথা বলছেন, তা আসে প্রত্যেক জাতিকে তাদের উপাস্যের পেছনে যেতে বলার পর।"
          },
          {
            "en": "In al-Bukhari's wording: “Then the Jews will be called upon and it will be said to them, 'Who do you use to worship?' They will say, 'We used to worship Ezra, the son of Allah.' It will be said to them, 'You are liars, for Allah has never taken anyone as a wife or a son. What do you want now?'”",
            "bn": "বুখারীর ভাষায়: “তারপর ইহুদিদের ডাকা হবে, তাদের বলা হবে, তোমরা কার ইবাদত করতে? তারা বলবে, আমরা আল্লাহর পুত্র উযাইরের ইবাদত করতাম। তাদের বলা হবে, তোমরা মিথ্যা বলেছ, আল্লাহ কোনো স্ত্রী বা সন্তান গ্রহণ করেননি। তাহলে তোমরা কী চাও?”"
          },
          {
            "en": "The narration goes on: “They will say, 'O our Lord! We are thirsty, so give us something to drink.' They will be directed and addressed thus, 'Will you drink,' whereupon they will be gathered unto Hell (Fire) which will look like a mirage whose different sides will be destroying each other. Then they will fall into the Fire.” Thirst, a false water and a ruinous arrival: the verse's parable, seen on that Day.",
            "bn": "বর্ণনা চলতে থাকে: “তারা বলবে, হে আমাদের রব, আমরা পিপাসার্ত, আমাদের পান করান। তখন ইশারা করে বলা হবে, তোমরা কি পানির কাছে যাবে না? অতঃপর তাদের জড়ো করা হবে জাহান্নামের দিকে, যা দেখতে মরীচিকার মতো, তার এক অংশ আরেক অংশকে চুরমার করছে। তারপর তারা একে একে আগুনে পড়ে যাবে।” তৃষ্ণা, মিথ্যা পানি, আর সর্বনাশা পৌঁছানো: আয়াতের উপমাই যেন সেদিন চোখের সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Parables, Two Kinds",
          "bn": "দুই উপমা, দুই দল"
        },
        "p": [
          {
            "en": "The next verse, 24:40, adds a second parable: darknesses in a deep sea, wave over wave, cloud above. Ibn Kathir calls the pair two parables for two kinds of disbelievers, as al-Baqarah opens with a fire parable and a water parable for the hypocrites, and ar-Ra'd gives water and fire parables for the guidance settled in hearts. In the abridged English Ibn Kathir, the mirage belongs to those who call others to their disbelief, whose ignorance is deep and advanced, and the darkness to those of simple ignorance who blindly follow the leaders of disbelief.",
            "bn": "পরের আয়াত, ২৪:৪০, আরেকটি উপমা যোগ করে: গভীর সমুদ্রের অন্ধকার, ঢেউয়ের উপর ঢেউ, তার উপর মেঘ। ইবন কাসীর এ জোড়াকে বলেন দুই ধরনের কাফিরের জন্য দুটি উপমা। যেমন সূরা বাকারার শুরুতে মুনাফিকদের জন্য আছে আগুনের উপমা আর পানির উপমা, আর সূরা রা'দে অন্তরে বসে যাওয়া হেদায়াতের জন্য পানি ও আগুনের উপমা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে মরীচিকা তাদের, যারা অন্যদের নিজেদের কুফরের দিকে ডাকে, যাদের অজ্ঞতা গভীর ও পাকা। আর অন্ধকার তাদের, যাদের অজ্ঞতা সরল, যারা কুফরের নেতাদের অন্ধভাবে অনুসরণ করে।"
          },
          {
            "en": "Ma'arif al-Qur'an divides the two kinds differently. The mirage is for disbelievers who believe in the Hereafter and expect reward for some of their good acts; the darkness is for those who deny the Day of Judgement altogether, and so lack even the illusory light the first group had. As-Sa'di does not divide the people at all: for him both are parables of the deeds of the disbelievers, in their futility, their going to waste and the regret of those who did them. Ubayy ibn Ka'b, in at-Tabari, says only: then He struck another parable.",
            "bn": "মাআরিফুল কুরআন দুই দলকে ভাগ করে অন্যভাবে। মরীচিকা সেই কাফিরদের জন্য, যারা আখিরাতে বিশ্বাস করে এবং নিজেদের কিছু ভালো কাজের প্রতিদান আশা করে। অন্ধকার তাদের জন্য, যারা বিচারের দিনকেই অস্বীকার করে, ফলে প্রথম দলের সেই ভ্রান্ত আলোটুকুও তাদের নেই। সা'দী মানুষগুলোকে আদৌ ভাগ করেন না। তাঁর কাছে দুটিই কাফিরদের আমলের উপমা: সেগুলো বাতিল, বৃথা গেছে, আর যারা করেছে তাদের জন্য রেখে গেছে আফসোস। তাবারীর বর্ণনায় উবাই ইবন কা'ব (রাঃ) শুধু বলেন: তারপর তিনি আরেকটি উপমা দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Testing One's Own Deeds",
          "bn": "নিজের আমল যাচাই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the deeds of those who disbelieved as the text describes them, and the hadith describes a scene on the Day of Resurrection; neither licenses anything against any living person or community, nor appoints the reader to weigh anyone else's deeds. The reckoning in the verse belongs to Allah, and it is He who is found at the mirage. What the parable hands the reader is a question about his own deeds and intentions.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কুফরি করা লোকদের আমলের যে বর্ণনা দেয়, তা কেবল সেই বর্ণনাই। হাদীসটিও কিয়ামতের দিনের একটি দৃশ্যের বর্ণনা। কোনোটিই কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুর অনুমতি দেয় না, আর অন্যের আমল মাপার দায়িত্বও পাঠককে দেয় না। আয়াতের হিসাব আল্লাহর হাতে, মরীচিকার কাছে তাঁকেই পাওয়া যায়। উপমাটি পাঠকের হাতে তুলে দেয় শুধু একটি প্রশ্ন, তার নিজের আমল আর নিয়ত নিয়ে।"
          },
          {
            "en": "Ibn Kathir's two causes make a usable test when turned inward: was this done for Allah, and was it done the way He taught? As-Sa'di's thirsty man shows why the test is hard from far off: need makes a person see water where there is none, and a deed we want to be good looks good at a distance. The time to look closely is now, while the road can still be changed, and not on arrival, when the traveller in the parable finds bare ground and a reckoning.",
            "bn": "ইবন কাসীরের দুটি কারণ নিজের দিকে ফেরালে কাজের একটা পরীক্ষা হয়ে দাঁড়ায়: এটা কি আল্লাহর জন্য করা হয়েছে, আর তিনি যেভাবে শিখিয়েছেন সেভাবে? সা'দীর তৃষ্ণার্ত লোকটি দেখায়, দূর থেকে এ পরীক্ষা কেন কঠিন। প্রয়োজন মানুষকে এমন জায়গায় পানি দেখায় যেখানে পানি নেই। যে আমলকে আমরা ভালো দেখতে চাই, দূর থেকে তা ভালোই দেখায়। তাই খুঁটিয়ে দেখার সময় এখনই, যখন পথ বদলানো যায়। পৌঁছানোর পর নয়, যখন উপমার পথিক পায় কেবল খালি মাটি আর হিসাব।"
          }
        ]
      }
    ]
  },
  "24:40": {
    "sections": [
      {
        "h": {
          "en": "Or Like Darknesses",
          "bn": "অথবা অন্ধকারের মতো"
        },
        "p": [
          {
            "en": "Aw ka-zulumatin fi bahrin lujjiyy: or like darknesses in a fathomless sea. The verse is the second half of a pair. 24:39 likened the deeds of those who disbelieve to a mirage on a level plain, and this verse sets a second picture beside it. At-Tabari and al-Baghawi open with the same words: this is another parable Allah struck for the deeds of the disbelievers. At-Tabari names what the likeness holds: deeds done in error, corruption, straying and confusion, without guidance.",
            "bn": "আও কা-যুলুমাতিন ফী বাহরিন লুজ্জিয়্যিন: অথবা অতল সাগরের অন্ধকাররাশির মতো। আয়াতটি একজোড়া দৃষ্টান্তের দ্বিতীয় অংশ। ২৪:৩৯ আয়াত কাফিরদের আমলকে তুলনা করেছে সমতল প্রান্তরের মরীচিকার সঙ্গে, আর এ আয়াত তার পাশে আরেকটি ছবি রাখে। তাবারী ও বাগাভী দুজনেই শুরু করেন একই কথায়: এটি কাফিরদের আমলের জন্য আল্লাহর দেওয়া আরেকটি দৃষ্টান্ত। তুলনাটা কোথায়, তাবারী তা বলে দেন। এসব আমল করা হয়েছে ভুল, বিকৃতি, পথভ্রষ্টতা আর দিশাহারা অবস্থায়, হেদায়াত ছাড়াই।"
          },
          {
            "en": "Al-Qurtubi gathers the comment on the small word aw, or. Az-Zajjaj said: if you wish, liken them to the mirage, and if you wish, to the darknesses, so the word offers a choice, as in 2:19. Al-Jurjani read the two verses apart: the first speaks of the disbelievers' deeds, the second of their disbelief, joined to the deeds because disbelief is also a deed. Abu 'Ali took it as or like one in darknesses, since his hand needs a person. Al-Qushayri sums it up: for az-Zajjaj the likeness is of the deeds, for al-Jurjani of the disbelief, for Abu 'Ali of the disbeliever himself.",
            "bn": "ছোট্ট শব্দ 'আও', অর্থাৎ অথবা, নিয়ে যে আলোচনা হয়েছে, কুরতুবী তা এক জায়গায় এনেছেন। যাজ্জাজ বলেন, চাইলে তাদের তুলনা দাও মরীচিকার সঙ্গে, চাইলে অন্ধকারের সঙ্গে। তাঁর মতে শব্দটি এখানে বেছে নেওয়ার সুযোগ দেয়, যেমন ২:১৯ আয়াতে। জুরজানী দুই আয়াতকে আলাদা করে পড়েন। প্রথমটি কাফিরদের আমলের কথা, দ্বিতীয়টি তাদের কুফরের কথা। কুফরকে আমলের সঙ্গে জোড়া হয়েছে, কারণ কুফরও তাদের এক আমল। আবু আলী অর্থ করেন, অথবা অন্ধকারে থাকা এক ব্যক্তির মতো, কারণ পরে 'তার হাত' বলতে একজন মানুষ লাগে। কুশাইরী সারকথা বলেন: যাজ্জাজের কাছে তুলনাটা আমলের, জুরজানীর কাছে কুফরের, আর আবু আলীর কাছে স্বয়ং কাফিরের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sea Without a Floor",
          "bn": "যে সাগরের তল নেই"
        },
        "p": [
          {
            "en": "Lujjiyy is formed from lujja. Qatada, in both Ibn Kathir and at-Tabari, gives one word: deep. At-Tabari explains that the sea is tied to the lujja to describe it as deep and full of water, and the lujja of a sea is its main mass. Al-Qurtubi calls it the sea whose bottom cannot be reached, and gives the verb: the sea iltajja when its waves crash into one another. As-Sa'di says: far its bottom, long its reach.",
            "bn": "লুজ্জিয়্য শব্দটি এসেছে লুজ্জা থেকে। ইবন কাসীর ও তাবারী দুজনের বর্ণনাতেই কাতাদা এক শব্দে অর্থ বলেন: গভীর। তাবারী ব্যাখ্যা করেন, সাগরকে লুজ্জার সঙ্গে যুক্ত করা হয়েছে এ কথা বোঝাতে যে তা গভীর আর পানিতে ভরা। সাগরের লুজ্জা মানে তার মূল বিস্তার। কুরতুবীর ভাষায় এ সেই সাগর যার তল নাগাল পাওয়া যায় না। তিনি ক্রিয়াপদটিও দেখান: ঢেউ যখন একটা আরেকটার গায়ে আছড়ে পড়ে, তখন বলা হয় সাগর 'ইলতাজ্জা' করেছে। সা'দী বলেন, তার তল বহু দূরে, বিস্তার বহু দীর্ঘ।"
          },
          {
            "en": "Yaghshahu mawjun min fawqihi mawjun min fawqihi sahab: a wave covers it, above which is a wave, above which is cloud. At-Tabari walks through it: a wave covers the sea; above that wave another wave covers it; above the second wave, which covers the first, a cloud. Al-Qurtubi adds what the stacking does to the one inside it: the fear of the wave, the fear of the wind and the fear of the cloud all gather at once.",
            "bn": "ইয়াগশাহু মাওজুম মিন ফাওকিহী মাওজুম মিন ফাওকিহী সাহাব: তাকে ঢেকে রাখে ঢেউ, তার উপরে ঢেউ, তার উপরে মেঘ। তাবারী ধাপে ধাপে বুঝিয়ে দেন। একটি ঢেউ সাগরকে ঢেকে রাখে, সেই ঢেউয়ের উপর আরেকটি ঢেউ এসে তাকে ঢাকে, আর প্রথম ঢেউয়ের উপর চড়া এই দ্বিতীয় ঢেউয়ের উপরে মেঘ। এই স্তূপ ভেতরের মানুষটির কী অবস্থা করে, কুরতুবী তা যোগ করেন। ঢেউয়ের ভয়, বাতাসের ভয় আর মেঘের ভয়, তিনটি একসঙ্গে এসে জমা হয়।"
          },
          {
            "en": "He records a second picture under it is said: a wave followed by a wave, one behind another until they seem stacked, which is most frightening when the waves come close and without a break. The cloud, he says, adds to fear in two ways. It has covered the stars by which one finds the way, and it brings the wind that rises with clouds and the rain that falls from them. Above the man at sea, then, the last guide is gone, and around him the sea is only rising.",
            "bn": "'বলা হয়' কথাটি দিয়ে তিনি আরেকটি ছবিও আনেন। ঢেউয়ের পেছনে ঢেউ, একটার পর একটা, এমনভাবে যে মনে হয় একটা আরেকটার উপর চেপে আছে। ঢেউ যখন ঘন ঘন, বিরতি ছাড়া আসে, তখনই সবচেয়ে বেশি ভয়। মেঘ ভয় বাড়ায় দুইভাবে, কুরতুবী বলেন। প্রথমত, যে তারা দেখে মানুষ পথ চেনে, মেঘ তা ঢেকে দিয়েছে। দ্বিতীয়ত, মেঘের সঙ্গে ওঠে বাতাস, আর তা থেকে নামে বৃষ্টি। ফলে সাগরে আটকে পড়া মানুষটির মাথার উপরে শেষ দিশাটুকুও হারিয়ে গেছে, আর চারপাশে সাগর কেবল ফুঁসে উঠছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dark Laid Over Dark",
          "bn": "আঁধারের উপর আঁধার"
        },
        "p": [
          {
            "en": "Zulumatun ba'duha fawqa ba'd: darknesses, some above others. Al-Baghawi counts three, the dark of the cloud, of the wave and of the sea, each laid on the next. Al-Qurtubi's list adds the night, so that whoever is inside sees nothing, not even a star. As-Sa'di builds it upward: the deep sea, over it the piled waves, over that the black clouds, over that the pitch-dark night. Al-Qurtubi also records, under it is said, that the darknesses are hardships; at-Tabari gives Ibn Zayd's gloss: evil, some upon other.",
            "bn": "যুলুমাতুন বা'দুহা ফাওকা বা'দ: অন্ধকাররাশি, একটার উপর আরেকটা। বাগাভী গোনেন তিনটি: মেঘের অন্ধকার, ঢেউয়ের অন্ধকার আর সাগরের অন্ধকার, প্রতিটি পরেরটার উপর চাপানো। কুরতুবীর তালিকায় যোগ হয় রাত, ফলে ভেতরে যে আছে সে কিছুই দেখে না, একটা তারাও না। সা'দী স্তরগুলো নিচ থেকে সাজান। গভীর সাগর, তার উপর জমে ওঠা ঢেউ, তার উপর কালো মেঘ, আর তারও উপর ঘুটঘুটে রাত। কুরতুবী 'বলা হয়' দিয়ে আরেকটি মতও আনেন: অন্ধকার মানে বিপদ, একটার উপর আরেকটা। তাবারী উদ্ধৃত করেন ইবন যায়দের ব্যাখ্যা: অনিষ্ট, একটার উপর আরেকটা।"
          },
          {
            "en": "Then the commentators lay the picture back over the heart. Ibn 'Abbas, in a report at-Tabari gives with its chain and Ibn Kathir cites through al-'Awfi, said: by the darknesses He means the deeds, and by the deep sea the heart of man; darkness upon darkness is the covering over the heart, the hearing and the sight, as in 2:7 and 45:23. Al-Baghawi spells out the rest: the waves are the ignorance, doubt and confusion that cover the heart, and the cloud is the seal and the stamp set upon it.",
            "bn": "এরপর তাফসীরকারেরা ছবিটা ফিরিয়ে আনেন অন্তরের উপর। ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা তাবারী সনদসহ এনেছেন, আর ইবন কাসীর তা উদ্ধৃত করেছেন আওফীর সূত্রে। তাতে তিনি বলেন: অন্ধকার মানে আমল, আর অতল সাগর মানে মানুষের অন্তর। অন্ধকারের উপর অন্ধকার হলো অন্তর, কান আর চোখের উপরের আবরণ, যেমনটা ২:৭ ও ৪৫:২৩ আয়াতে এসেছে। বাগাভী বাকিটাও খুলে বলেন। ঢেউ হলো অজ্ঞতা, সংশয় আর দিশাহারা ভাব, যা অন্তরকে ঢেকে ফেলে। আর মেঘ হলো সেই মোহর ও ছাপ, যা অন্তরের উপর মেরে দেওয়া হয়েছে।"
          },
          {
            "en": "As-Sa'di gives the heart four layers to answer the four of the sea: the darkness of a nature with no good in it, over it the darkness of disbelief, over that the darkness of ignorance, and over that the darkness of the deeds that issue from all three. At-Tabari shows how the layers shut every way in: the heart does not understand from Allah, the hearing does not hear His admonitions, the sight does not see His proofs.",
            "bn": "সাগরের চার স্তরের জবাবে সা'দী অন্তরেরও চারটি স্তর দেখান। প্রথমে এমন স্বভাবের অন্ধকার যাতে কোনো কল্যাণ নেই। তার উপর কুফরের অন্ধকার, তার উপর অজ্ঞতার অন্ধকার। আর সবার উপরে সেই আমলের অন্ধকার, যা এই তিনটি থেকে জন্ম নেয়। স্তরগুলো কীভাবে ঢোকার প্রতিটি পথ বন্ধ করে দেয়, তাবারী তা দেখান। অন্তর আল্লাহর কথা বোঝে না, কান তাঁর উপদেশ শোনে না, চোখ তাঁর প্রমাণ দেখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ubayy's Count of Five",
          "bn": "উবাই (রাঃ)-এর পাঁচ অন্ধকার"
        },
        "p": [
          {
            "en": "The best-known reading of the verse is a Companion's. Ubayy ibn Ka'b, in at-Tabari's chain through ar-Rabi' and Abu al-'Aliya, said that Allah struck another parable for the disbeliever: he turns about in five darknesses. His speech is darkness, his deed is darkness, his coming in is darkness, his going out is darkness, and his destination on the Day of Resurrection is to the darknesses, to the Fire. Ibn Kathir, al-Baghawi and al-Qurtubi all carry it, and Ibn Kathir adds that ar-Rabi' ibn Anas and as-Suddi said much the same.",
            "bn": "আয়াতটির সবচেয়ে পরিচিত ব্যাখ্যাটি একজন সাহাবীর। রাবী' ও আবুল আলিয়ার সূত্রে তাবারী উবাই ইবন কা'ব (রাঃ)-এর কথা এনেছেন। তিনি বলেন, আল্লাহ কাফিরের জন্য আরেকটি দৃষ্টান্ত দিয়েছেন: সে পাঁচ অন্ধকারের ভেতর ঘুরপাক খায়। তার কথা অন্ধকার, তার আমল অন্ধকার, তার ঢোকা অন্ধকার, তার বের হওয়া অন্ধকার। আর কিয়ামতের দিন তার গন্তব্য অন্ধকারের দিকে, জাহান্নামের দিকে। ইবন কাসীর, বাগাভী ও কুরতুবী সবাই এটি এনেছেন। ইবন কাসীর যোগ করেন, রাবী' ইবন আনাস ও সুদ্দীও প্রায় একই কথা বলেছেন।"
          },
          {
            "en": "It is Ubayy's own explanation, not words raised to the Prophet ﷺ, and it is read as that. The five are not only states of the heart. Speech and deed are what a person does; coming in and going out are the whole round of a day; the last is where the road ends. The sea's darkness pressed on the man from every side, and Ubayy's list presses on a life the same way, from what it says to where it is going.",
            "bn": "এটি উবাই (রাঃ)-এর নিজের ব্যাখ্যা, নবী ﷺ-এর মুখের কথা হিসেবে বর্ণিত নয়, আর সেভাবেই একে পড়তে হবে। পাঁচটির সবই শুধু অন্তরের অবস্থা নয়। কথা আর আমল হলো মানুষের করা কাজ। ঢোকা আর বের হওয়া মিলে পুরো একটা দিনের চলাফেরা। আর শেষটা হলো পথ যেখানে গিয়ে থামে। সাগরের অন্ধকার মানুষটিকে চারদিক থেকে চেপে ধরেছিল। উবাই (রাঃ)-এর তালিকাও একটি জীবনকে তেমনি চারদিক থেকে ঘিরে ধরে, মুখের কথা থেকে শুরু করে শেষ গন্তব্য পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "He Can Barely See His Hand",
          "bn": "নিজের হাতও প্রায় দেখা যায় না"
        },
        "p": [
          {
            "en": "Idha akhraja yadahu lam yakad yaraha: when he puts out his hand, he can hardly see it. At-Tabari and al-Baghawi say he is the onlooker. At-Tabari raises the question himself. In Arabic, I hardly saw him admits seeing him after effort, yet in darkness less than this one cannot see one's hand at all, so why hardly? He gives three answers. It means he did not come near seeing it; or it means he did not see it, the word sitting there as thought sits in a statement of certainty, as in 41:48; or he saw it, slowly and with effort.",
            "bn": "ইযা আখরাজা ইয়াদাহু লাম ইয়াকাদ ইয়ারাহা: সে হাত বের করলে তা প্রায় দেখতেই পায় না। তাবারী ও বাগাভী বলেন, 'সে' মানে যে দেখছে। তাবারী নিজেই একটা প্রশ্ন তোলেন। আরবিতে 'আমি তাকে প্রায় দেখিনি' বললে বোঝায়, কষ্ট করে শেষে দেখেছি। অথচ এর চেয়ে কম অন্ধকারেও মানুষ নিজের হাত মোটেই দেখে না। তাহলে 'প্রায়' কেন? তিনি তিনটি উত্তর দেন। এক, অর্থ হলো দেখার কাছাকাছিও যায়নি। দুই, অর্থ হলো দেখেইনি। এখানে শব্দটি বসেছে সেভাবে, যেভাবে নিশ্চিত কথায় 'ধারণা করল' বসে, যেমন ৪১:৪৮ আয়াতে। তিন, সে দেখেছে, তবে ধীরে, অনেক কষ্টে।"
          },
          {
            "en": "His verdict divides the two levels of the question. The third answer, he says, is the most apparent meaning of the word in the way Arabs use akadu. The answer that it means he did not see it is the clearer one from the side of interpretation, though it is the more hidden meaning of the word. And hardly fits here despite such darkness, he adds, because this is a parable, not a report of something that took place. He weighs language and meaning separately.",
            "bn": "তাঁর সিদ্ধান্ত প্রশ্নটির দুটি স্তরকে আলাদা করে। তিনি বলেন, আরবরা 'আকাদু' শব্দটি যেভাবে ব্যবহার করে, সে হিসেবে তৃতীয় উত্তরই শব্দের সবচেয়ে প্রকাশ্য অর্থ। আর 'দেখেইনি' উত্তরটি তাফসীরের দিক থেকে বেশি স্পষ্ট, যদিও শব্দের অর্থ হিসেবে সেটি বেশি প্রচ্ছন্ন। এত গভীর অন্ধকারেও 'প্রায়' শব্দটি এখানে মানিয়ে যায়, তিনি যোগ করেন, কারণ এটি একটি দৃষ্টান্ত, বাস্তবে ঘটে যাওয়া কোনো ঘটনার খবর নয়। ভাষা আর অর্থকে তিনি আলাদা আলাদা ওজন করেন।"
          },
          {
            "en": "Al-Qurtubi sets the grammarians side by side. Az-Zajjaj and Abu 'Ubayda: he did not see it, nor nearly, which he gives as al-Hasan's meaning too. Al-Farra': the verb is an added link, so he did not see it. Al-Mubarrad: he saw it only after effort. An-Nahhas judges soundest that he did not come near seeing it at all. Ibn Kathir and the Muyassar keep to that line, from the sheer intensity of the dark, and as-Sa'di adds: this though the hand is so close, so what of anything else?",
            "bn": "কুরতুবী ব্যাকরণবিদদের মত পাশাপাশি রাখেন। যাজ্জাজ ও আবু উবাইদা বলেন, দেখেনি, প্রায় দেখার মতোও না। কুরতুবী জানান, হাসানের কথার অর্থও এটাই। ফাররার মতে ক্রিয়াটি এখানে অতিরিক্ত সংযোগ মাত্র, অর্থাৎ দেখেনি। মুবাররাদের মতে দেখেছে, তবে অনেক চেষ্টার পর। নাহহাস সবচেয়ে বিশুদ্ধ মনে করেন এই অর্থ যে সে দেখার কাছাকাছিও যায়নি। ইবন কাসীর ও মুয়াসসারও এই পথে চলেন: অন্ধকার এত তীব্র। সা'দী যোগ করেন, হাত এত কাছে থাকার পরও যদি এই অবস্থা হয়, তাহলে অন্য কিছুর কী দশা!"
          }
        ]
      },
      {
        "h": {
          "en": "No Light Except His Gift",
          "bn": "তাঁর দান ছাড়া আলো নেই"
        },
        "p": [
          {
            "en": "Wa man lam yaj'ali llahu lahu nuran fa-ma lahu min nur: and whoever Allah has not given light has no light. At-Tabari reads light as faith, guidance out of straying, and knowledge of His Book; whom Allah does not provide with these has none of them. The Muyassar: whom Allah gives no light from His Book and the Sunnah of His Prophet to be guided by has no guide. Ibn 'Abbas, in al-Baghawi and al-Qurtubi: whom Allah gives no religion has no religion.",
            "bn": "ওয়া মাল লাম ইয়াজ'আলিল্লাহু লাহু নূরান ফামা লাহু মিন নূর: আল্লাহ যাকে আলো দেননি, তার কোনো আলো নেই। তাবারীর কাছে এখানে আলো মানে ঈমান, পথভ্রষ্টতা থেকে বেরিয়ে আসার হেদায়াত, আর আল্লাহর কিতাবের জ্ঞান। আল্লাহ যাকে এগুলো দান করেননি, তার এর কোনোটিই নেই। মুয়াসসার বলে, আল্লাহ যাকে তাঁর কিতাব ও তাঁর নবীর সুন্নাহ থেকে পথ চলার আলো দেননি, তার কোনো পথপ্রদর্শক নেই। বাগাভী ও কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, আল্লাহ যাকে দীন দেননি, তার কোনো দীন নেই।"
          },
          {
            "en": "Whether the light is of this world or the next, al-Qurtubi leaves open. In his report Ibn 'Abbas adds that whom Allah gives no light to walk by on the Day of Resurrection will not find the way to Paradise, and he reads it with 57:28, and He will give you a light by which you walk. Az-Zajjaj says it concerns this world: whom Allah does not guide is not guided. Al-Qurtubi opens with his own gloss and leaves the two standing: a light to be guided by when matters have grown dark around him.",
            "bn": "এই আলো দুনিয়ার, নাকি আখিরাতের, কুরতুবী প্রশ্নটি খোলা রাখেন। তাঁর বর্ণনায় ইবন আব্বাস (রাঃ) যোগ করেন, কিয়ামতের দিন পথ চলার আলো আল্লাহ যাকে দেননি, সে জান্নাতের পথ খুঁজে পাবে না। এর সঙ্গে তিনি পড়েন ৫৭:২৮ আয়াত: আর তিনি তোমাদের এমন আলো দেবেন, যা নিয়ে তোমরা চলবে। যাজ্জাজ বলেন, কথাটি দুনিয়ার ব্যাপারে: আল্লাহ যাকে হেদায়াত দেন না, সে হেদায়াত পায় না। কুরতুবী শুরুতে নিজের একটি ব্যাখ্যা দেন, আর দুটি মতকেই পাশাপাশি রেখে দেন। তাঁর ব্যাখ্যায় আলো মানে এমন আলো, যা দিয়ে পথ চেনা যায়, যখন চারপাশের সব কিছু অন্ধকার হয়ে আসে।"
          },
          {
            "en": "As-Sa'di gives the reason the clause is absolute. The soul is wrongful and ignorant, and holds no good and no light except what its Master gave it and its Lord granted; they lacked light because Allah left them unaided and did not give them of His light. Ibn Kathir and Ma'arif al-Qur'an both set the clause against 24:35, Allah guides to His light whom He wills: the believers' parable ends with light given, this with light withheld. Ibn Kathir joins 7:186: whom Allah sends astray has no guide.",
            "bn": "বাক্যটি কেন এত নিরঙ্কুশ, সা'দী তার কারণ বলেন। নাফস নিজে জালিম ও অজ্ঞ। তার মালিক আর তার রব তাকে যা দান করেছেন, তার বাইরে তাতে কোনো কল্যাণ বা আলো নেই। আল্লাহ তাদের সাহায্য থেকে বঞ্চিত রেখেছেন, নিজের আলো থেকে কিছু দেননি, তাই তারা আলোহীন। ইবন কাসীর ও মাআরিফুল কুরআন দুটোই বাক্যটিকে মিলিয়ে দেখে ২৪:৩৫ আয়াতের সঙ্গে: আল্লাহ যাকে ইচ্ছা নিজের আলোর দিকে পথ দেখান। মুমিনদের দৃষ্টান্ত শেষ হয় আলো পাওয়ায়, আর এটি শেষ হয় আলো না পাওয়ায়। ইবন কাসীর সঙ্গে আনেন ৭:১৮৬: আল্লাহ যাকে পথভ্রষ্ট করেন, তার কোনো পথপ্রদর্শক নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "With Them, Not Knowing Where",
          "bn": "তাদের সঙ্গে, কোথায় জানি না"
        },
        "p": [
          {
            "en": "The article on 24:39 sets out how the commentators divide the two parables between kinds of people; two points here add to it. Ibn Kathir gives the darkness to the plainly ignorant who follow the leaders of disbelief, not knowing whom they follow or where, and recalls the saying: asked where he was going, the man said, with them; asked where they were going, he said, I do not know. As-Sa'di leaves two readings open: both parables fit all the disbelievers' deeds, or the first is for the followed and the second for the followers.",
            "bn": "দুই দৃষ্টান্তকে তাফসীরকারেরা কীভাবে দুই ধরনের মানুষের মধ্যে ভাগ করেন, ২৪:৩৯ আয়াতের লেখায় তা এসেছে। এখানে দুটি কথা তার সঙ্গে যোগ হয়। ইবন কাসীর অন্ধকারের দৃষ্টান্তটি দেন সাধারণ অজ্ঞদের, যারা কুফরের নেতাদের পেছনে চলে, অথচ জানে না কার পেছনে চলছে বা কোথায় যাচ্ছে। তিনি একটি প্রবাদও মনে করিয়ে দেন। লোকটিকে জিজ্ঞেস করা হলো, কোথায় যাচ্ছ? সে বলল, ওদের সঙ্গে। জিজ্ঞেস করা হলো, ওরা কোথায় যাচ্ছে? বলল, জানি না। সা'দী দুটি সম্ভাবনাই খোলা রাখেন। হয় দুই দৃষ্টান্তই সব কাফিরের আমলের বেলায় খাটে, নয়তো প্রথমটি অনুসৃত নেতাদের আর দ্বিতীয়টি অনুসারীদের।"
          },
          {
            "en": "On whom it came down, al-Baghawi and al-Qurtubi relay Muqatil: 'Utba ibn Rabi'a, who sought religion before Islam and wore sackcloth, then disbelieved when Islam came. Al-Qurtubi adds al-Mawardi's name, Shayba ibn Rabi'a, notes that both died disbelievers, and allows that the verse means them and others; al-Baghawi says most hold it general to all disbelievers. Al-Qurtubi also relays, through ath-Tha'labi, an ungraded report raised to the Prophet ﷺ on this clause, left aside here. No fetched tafsir attaches a sound hadith to the verse.",
            "bn": "আয়াতটি কার ব্যাপারে নাযিল হয়েছে, এ নিয়ে বাগাভী ও কুরতুবী মুকাতিলের কথা আনেন: উতবা ইবন রাবীআ। ইসলামের আগে সে দীনের খোঁজ করত, চটের পোশাক পরত, তারপর ইসলাম এলে কুফরি করল। কুরতুবী মাওয়ার্দীর বর্ণিত নামও যোগ করেন, শায়বা ইবন রাবীআ। তিনি জানান, দুজনেই কাফির অবস্থায় মারা গেছে, আর আয়াতটি তাদের ও অন্যদের বোঝাতে পারে। বাগাভী বলেন, অধিকাংশের মতে আয়াতটি সব কাফিরের ব্যাপারে সাধারণ। কুরতুবী সা'লাবীর সূত্রে এ বাক্য নিয়ে নবী ﷺ-এর দিকে সম্পৃক্ত একটি বর্ণনাও আনেন, যার কোনো মান উল্লেখ নেই। এখানে তা বাদ রাখা হলো। সংগ্রহ করা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes, a parable of a state, and it licenses nothing against any living person or community. It hands no reader the right to point at a neighbour and place him in that sea. The commentators keep turning the picture inward, onto the heart, the hearing and the sight. Ma'arif al-Qur'an, citing al-Mazhari, adds that insight into the Hereafter is not won by intelligence or learning; it comes by Allah's grace alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে যতটুকু পাঠে আছে, একটি অবস্থার দৃষ্টান্ত। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীর দিকে আঙুল তুলে তাকে ওই সাগরে বসিয়ে দেওয়ার অধিকার এ আয়াত কোনো পাঠককে দেয়নি। তাফসীরকারেরা বারবার ছবিটাকে ভেতরের দিকে ফেরান, অন্তর, কান আর চোখের দিকে। মাআরিফুল কুরআন মাযহারীর উদ্ধৃতি দিয়ে যোগ করে, আখিরাতের ব্যাপারে অন্তর্দৃষ্টি বুদ্ধি বা বিদ্যার জোরে মেলে না। তা আসে কেবল আল্লাহর অনুগ্রহে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer for Light",
          "bn": "আলোর জন্য দু'আ"
        },
        "p": [
          {
            "en": "Ibn Kathir ends his comment not with a verdict but with a prayer: we ask Allah the Mighty to place light in our hearts, on our right and on our left, and to make our light great. A similar prayer is in a narration al-Bukhari records (6316), general and not attached to this verse. Ibn 'Abbas reports that the Prophet ﷺ used to say in his supplication: O Allah, place light in my heart, light in my sight, light in my hearing, light on my right, light on my left, light above me, light below me, light before me, light behind me, and make for me light.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন কোনো রায় দিয়ে নয়, একটি দু'আ দিয়ে: আমরা মহান আল্লাহর কাছে চাই, তিনি যেন আমাদের অন্তরে আলো দেন, আমাদের ডানে আলো, বাঁয়ে আলো, আর আমাদের আলোকে বড় করে দেন। এর কাছাকাছি একটি দু'আ বুখারীর এক বর্ণনায় (৬৩১৬) আছে। বর্ণনাটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়। ইবন আব্বাস (রাঃ) জানান, নবী ﷺ তাঁর দু'আয় বলতেন: হে আল্লাহ, আমার অন্তরে আলো দাও, আমার চোখে আলো, আমার কানে আলো, আমার ডানে আলো, আমার বাঁয়ে আলো, আমার উপরে আলো, আমার নিচে আলো, আমার সামনে আলো, আমার পেছনে আলো, আর আমার জন্য আলো করে দাও।"
          }
        ]
      }
    ]
  },
  "24:41": {
    "sections": [
      {
        "h": {
          "en": "From Sea Floor to Sky",
          "bn": "সমুদ্রের তলা থেকে আকাশে"
        },
        "p": [
          {
            "en": "Alam tara anna Allaha yusabbihu lahu man fi as-samawati wa al-ardi: have you not seen that Allah is glorified by whoever is in the heavens and the earth? The verse comes straight after the two parables of the disbelievers' deeds in 24:39 and 24:40, the mirage and the darkness of the deep sea, which close on the line that whoever Allah gives no light has no light. Now the surah lifts the eye from the sea floor to the open sky, to a whole creation turned towards Allah, and to birds held level in the air.",
            "bn": "আলাম তারা আন্নাল্লাহা ইউসাব্বিহু লাহু মান ফিস সামাওয়াতি ওয়াল আরদ: তুমি কি দেখ না, আসমান ও যমীনে যারা আছে সবাই আল্লাহর তাসবীহ পড়ে? আয়াতটি এসেছে ২৪:৩৯ ও ২৪:৪০ আয়াতের ঠিক পরে। সেখানে কাফিরদের আমলের দুটি দৃষ্টান্ত: মরীচিকা আর গভীর সমুদ্রের অন্ধকার। শেষ কথা ছিল, আল্লাহ যাকে আলো দেন না তার কোনো আলো নেই। এবার সূরা চোখ তুলে নেয় সমুদ্রের তলা থেকে খোলা আকাশে। সেখানে গোটা সৃষ্টি আল্লাহর দিকে মুখ করে আছে, আর বাতাসে ডানা মেলে স্থির ভেসে আছে পাখির ঝাঁক।"
          },
          {
            "en": "Al-Qurtubi reads the move as an argument that builds on itself. Having mentioned how clear the signs are, Allah added to the proof, and showed that the things He made point, by the way they change, to a Maker whose power is complete; to such a Maker belongs the sending of messengers, and He did send them, backed by miracles, telling of Paradise and the Fire. As-Sa'di frames it more simply: Allah alerts His servants to His greatness, the completeness of His authority, and the need of every creature for Him, both for its care as Lord and for its worship.",
            "bn": "কুরতুবী এই মোড়কে দেখেন ধাপে ধাপে এগোনো যুক্তি হিসেবে। নিদর্শনগুলো কত স্পষ্ট, তা বলার পর আল্লাহ প্রমাণ আরও বাড়িয়ে দিলেন। দেখালেন, তাঁর বানানো জিনিসগুলো বদলাতে থাকে, আর সেই বদলই জানিয়ে দেয় যে এদের একজন স্রষ্টা আছেন, যাঁর ক্ষমতা পূর্ণ। এমন স্রষ্টারই অধিকার রাসূল পাঠানো। তিনি পাঠিয়েছেনও, মুজিযা দিয়ে তাঁদের শক্তি দিয়েছেন, আর তাঁরা জান্নাত ও জাহান্নামের খবর দিয়েছেন। সা'দী কথাটা বলেন আরও সহজে: আল্লাহ বান্দাদের সজাগ করছেন তাঁর মহত্ত্ব আর পূর্ণ কর্তৃত্বের দিকে। প্রতিটি সৃষ্টি তাঁর মুখাপেক্ষী, প্রতিপালনের জন্যও, ইবাদতের জন্যও।"
          },
          {
            "en": "Al-Qurtubi says the question is addressed to the Prophet ﷺ and means have you not known, while the intent takes in everyone. At-Tabari glosses it: have you not looked, O Muhammad, with the eye of your heart, so that you know. The Muyassar has: do you not know, O Messenger. The gloss suits what follows, since most of this glorification is not something an eye can watch. Two verses later, 24:43 asks the same question over the clouds; here it covers all creation.",
            "bn": "কুরতুবী বলেন, প্রশ্নটি নবী ﷺ-কে সম্বোধন করে, আর এর অর্থ: তুমি কি জানো না? তবে উদ্দেশ্য সবাই। তাবারী ব্যাখ্যা করেন এভাবে: হে মুহাম্মাদ, তুমি কি অন্তরের চোখে তাকাওনি, যাতে জানতে পারো? মুয়াসসারেও আছে: হে রাসূল, তুমি কি জানো না? পরের কথাগুলোর সঙ্গে এই ব্যাখ্যা মানানসই। কারণ এই তাসবীহের বেশির ভাগই চোখে দেখে নেওয়ার মতো জিনিস নয়। দুই আয়াত পরে ২৪:৪৩ একই প্রশ্ন দিয়ে শুরু হয়, সেখানে মেঘ নিয়ে। এখানে প্রশ্নটা গোটা সৃষ্টিকে ঘিরে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Wide the Circle Runs",
          "bn": "বৃত্তটা কত বড়"
        },
        "p": [
          {
            "en": "Who is meant by man fi as-samawati wa al-ardi, whoever is in the heavens and the earth? The commentators draw the circle at different widths. At-Tabari names angels, humans and jinn: Allah is prayed to by whoever is in the heavens and the earth, of angel, human and jinn. Al-Qurtubi divides the phrase between its two halves: those in the heavens are the angels, and those in the earth are the jinn and humans. On this reading the list holds angels, humans and jinn, and the birds are then added after them by name.",
            "bn": "মান ফিস সামাওয়াতি ওয়াল আরদ, আসমান ও যমীনে যারা আছে: এরা কারা? তাফসীরকারেরা বৃত্তটা আঁকেন ভিন্ন ভিন্ন মাপে। তাবারী নাম করেন ফেরেশতা, মানুষ আর জিনের। তাঁর ভাষায়, আসমান ও যমীনে যারা আছে, ফেরেশতা, মানুষ ও জিন, সবাই আল্লাহর জন্য সালাত পড়ে। কুরতুবী শব্দগুচ্ছটা দুই ভাগে ভাগ করেন। আসমানে যারা, তারা ফেরেশতা। যমীনে যারা, তারা জিন ও মানুষ। এ পাঠে তালিকায় থাকে ফেরেশতা, মানুষ ও জিন, আর পাখিদের কথা আসে তাদের পরে, আলাদা করে নাম ধরে।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di widen it. Ibn Kathir lists angels, humans, jinn and animals, then adds: even inanimate things. He cites 17:44, the seven heavens and the earth and whoever is in them glorify Him, and there is not a thing but glorifies Him with praise, but you do not understand their glorification. As-Sa'di glosses the phrase as animals and inanimate things, and closes his comment on the same verse of al-Isra'. Neither side argues against the other here: a narrower circle takes in those who are charged and addressed, a wider circle everything that exists.",
            "bn": "ইবন কাসীর আর সা'দী বৃত্তটা আরও বড় করেন। ইবন কাসীর গোনেন ফেরেশতা, মানুষ, জিন আর প্রাণীদের, তারপর যোগ করেন: এমনকি জড় বস্তুও। তিনি উদ্ধৃত করেন ১৭:৪৪: সাতটি আসমান, যমীন আর এগুলোর মধ্যে যারা আছে সবাই তাঁর তাসবীহ পড়ে, এমন কিছু নেই যা তাঁর প্রশংসাসহ তাসবীহ পড়ে না, কিন্তু তোমরা তাদের তাসবীহ বোঝো না। সা'দী শব্দগুচ্ছের ব্যাখ্যা দেন প্রাণী ও জড় বস্তু দিয়ে, আর তাঁর আলোচনা শেষ করেন সূরা ইসরার ওই আয়াত দিয়েই। এই পাতাগুলোতে কোনো পক্ষ অন্য পক্ষের বিরুদ্ধে যুক্তি দেয় না। ছোট বৃত্তটা টানা হয় দায়িত্বপ্রাপ্ত ও সম্বোধিত সৃষ্টিকে ঘিরে, বড়টা যা কিছু আছে সবকিছু ঘিরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wings Held Level in Flight",
          "bn": "উড়ানে মেলে রাখা ডানা"
        },
        "p": [
          {
            "en": "Wa at-tayru saffatin: and the birds, wings spread. Al-Qurtubi defines saffat as wings ranged out in the air; al-Baghawi as spreading their wings in the air; as-Sa'di adds that they glorify their Lord high in the sky. Ibn Kathir places the glorification inside the flight itself: in the very state of flying they glorify their Lord and worship Him, with a glorification He inspired in them and guided them to, and He knows what they are doing. The Muyassar reads it the same way: wings spread in the sky, glorifying their Lord.",
            "bn": "ওয়াত তাইরু সাফফাতিন: আর পাখিরা, ডানা মেলে। কুরতুবীর সংজ্ঞায় সাফফাত মানে বাতাসে সারি বেঁধে মেলে রাখা ডানা। বাগাভী বলেন, বাতাসে ডানা বিছিয়ে দেওয়া। সা'দী যোগ করেন, আকাশের উঁচুতে তারা তাদের রবের তাসবীহ পড়ে। ইবন কাসীর তাসবীহকে রাখেন উড়ানের ভেতরেই। উড়ন্ত অবস্থাতেই তারা রবের তাসবীহ পড়ে, তাঁর ইবাদত করে, সেই তাসবীহ দিয়ে যা তিনি তাদের অন্তরে ঢেলে দিয়েছেন আর যার পথ দেখিয়েছেন। তারা কী করছে, তিনি তা জানেন। মুয়াসসারও একই কথা বলে: আকাশে ডানা মেলে তারা রবের তাসবীহ পড়ে।"
          },
          {
            "en": "Why name the birds at all, if they are already among what is in the heavens and the earth? Al-Baghawi reports a view, introduced with it is said, that the birds were singled out from the animals because they are between sky and earth, and so fall outside the phrase in the heavens and the earth. On the wording, al-Qurtubi notes that the reciters as a body read wa at-tayru in the nominative, joined to man. He relays that the grammarian az-Zajjaj allowed an accusative, meaning along with the birds, but only as grammar; the transmitted reading is the nominative.",
            "bn": "পাখিরা তো আসমান ও যমীনের বাসিন্দাদের মধ্যেই পড়ে, তাহলে আলাদা করে তাদের নাম কেন? বাগাভী 'বলা হয়' বলে একটি মত আনেন: প্রাণীদের মধ্য থেকে পাখিদের আলাদা করে বলা হয়েছে, কারণ তারা থাকে আসমান আর যমীনের মাঝখানে। ফলে 'আসমান ও যমীনে যারা আছে' কথাটির আওতার বাইরে পড়ে যায়। শব্দের দিক থেকে কুরতুবী জানান, কারীরা সবাই ওয়াত তাইরু পড়েছেন পেশ দিয়ে, মান শব্দের সঙ্গে জুড়ে। তিনি উল্লেখ করেন, ব্যাকরণবিদ যাজ্জাজ যবর দিয়ে পড়াকে জায়েয বলেছেন, তখন অর্থ হয় 'পাখিদের সঙ্গে'। তবে এটা কেবল ব্যাকরণের কথা। বর্ণনাসূত্রে চলে আসা পাঠ পেশ দিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Salat for Some, Tasbih for All",
          "bn": "কারও সালাত, সবার তাসবীহ"
        },
        "p": [
          {
            "en": "Kullun qad 'alima salatahu wa tasbihahu: each has known its prayer and its glorification. Why both words? At-Tabari records Mujahid by two chains. Through Ibn Abi Najih: prayer is for the human being, and glorification for the rest of creation. Through Ibn Jurayj: its prayer is for people, and its glorification is general, for everything. At-Tabari gives the reasoning: it is said that prayer belongs to the children of Adam and glorification to the other creatures, and that is why the verse separates the two. Al-Qurtubi and al-Baghawi also report Mujahid's view.",
            "bn": "কুল্লুন কাদ আলিমা সালাতাহু ওয়া তাসবীহাহু: প্রত্যেকেই নিজের সালাত ও তাসবীহ জেনে নিয়েছে। দুটি শব্দ কেন? তাবারী মুজাহিদের কথা আনেন দুটি সনদে। ইবন আবী নাজীহের সূত্রে: সালাত মানুষের জন্য, আর তাসবীহ বাকি সৃষ্টির জন্য। ইবন জুরাইজের সূত্রে: এর সালাত মানুষের জন্য, আর তাসবীহ সবার জন্য, সবকিছুর জন্য। কারণটাও তাবারী বলে দেন। বলা হয়, সালাত আদম সন্তানের, আর তাসবীহ অন্যান্য সৃষ্টির। এজন্যই আয়াত দুটিকে আলাদা করে বলেছে। কুরতুবী ও বাগাভীও মুজাহিদের এই মত উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi then gathers other views. Sufyan said the birds have a prayer with no bowing and no prostration in it. An-Naqqash relays that the beating of their wings is their prayer and their voices are their glorification; al-Baghawi reports the same with an unattributed it is said. Another view in al-Qurtubi takes glorification here to mean the trace of craftsmanship that can be seen in a created thing, so that a thing glorifies by what it shows of its Maker's work.",
            "bn": "এরপর কুরতুবী আরও কয়েকটি মত জড়ো করেন। সুফিয়ান বলেছেন, পাখিদেরও সালাত আছে, তবে তাতে রুকু নেই, সিজদাও নেই। নাক্কাশ একটি মত বর্ণনা করেন: ডানা ঝাপটানো তাদের সালাত, আর তাদের ডাক তাদের তাসবীহ। বাগাভীও একই কথা আনেন, কারও নাম না নিয়ে, 'বলা হয়' বলে। কুরতুবীতে আরেকটি মত আছে: এখানে তাসবীহ মানে সৃষ্টির গায়ে যে কারিগরির ছাপ চোখে পড়ে, সেটাই। অর্থাৎ কোনো জিনিস তার স্রষ্টার কাজের যতটুকু দেখায়, ততটুকুতেই তার তাসবীহ।"
          },
          {
            "en": "Al-Qushayri, as al-Qurtubi relays him, reads salat here in the sense of glorification, repeated for emphasis, like the pairing of the secret and the whispered talk, and notes that prayer is at times called glorification. So the views part on whether the two words name two acts or one, and on whether a bird's worship lies in its movement, its sound, or in what it shows of the One who made it.",
            "bn": "কুরতুবী কুশাইরীর মত আনেন: এখানে সালাত মানে তাসবীহ, জোর দেওয়ার জন্য দুবার বলা। যেমন গোপন কথা আর কানাকানির কথা একসঙ্গে বলা হয়। তিনি আরও বলেন, সালাতকে কখনো কখনো তাসবীহও বলা হয়। তাহলে মতভেদ দুই জায়গায়। শব্দ দুটি কি দুটি আলাদা কাজের নাম, নাকি একটিরই? আর পাখির ইবাদত কি তার নড়াচড়ায়, তার ডাকে, নাকি তার স্রষ্টার যে পরিচয় সে বহন করে তাতে?"
          }
        ]
      },
      {
        "h": {
          "en": "By Deed or by Speech",
          "bn": "কাজে, নাকি কথায়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an sets two explanations side by side. One, which it gives from Sufyan, holds that everything in the universe, earth, heavens, sun, moon, stars, water, fire, air and sand, was made for a purpose and keeps doing the task assigned to it, unable to refuse; that obedience is its glorification, by action and not by words. The other, from az-Zamakhshari and some other commentators, holds that it is not unlikely that Allah has placed in everything enough sense to recognise its Creator and Master, and taught it a kind of speech and a glorification of its own.",
            "bn": "মাআরিফুল কুরআন দুটি ব্যাখ্যা পাশাপাশি রাখে। প্রথমটি সুফিয়ানের নামে: যমীন, আসমান, সূর্য, চাঁদ, তারা, পানি, আগুন, বাতাস, বালু, জগতের সবকিছু একটা উদ্দেশ্য নিয়ে তৈরি। প্রত্যেকে তার ওপর দেওয়া কাজ করে চলেছে, অস্বীকার করার উপায় নেই। এই আনুগত্যই তার তাসবীহ, যা হয় কাজে, মুখের কথায় নয়। দ্বিতীয়টি যামাখশারী ও আরও কয়েকজন তাফসীরকারের: এটা অসম্ভব নয় যে আল্লাহ প্রত্যেক জিনিসে এতটুকু বোধ দিয়েছেন যাতে সে তার স্রষ্টা ও মালিককে চেনে। আর এটাও অসম্ভব নয় যে তিনি তাকে এক রকম ভাষা আর নিজস্ব এক তাসবীহ শিখিয়ে দিয়েছেন।"
          },
          {
            "en": "Ma'arif sees a pointer in the middle clause: all creatures glorify and worship, but the manner differs, angels in one way, humans in another, trees and plants in another, rocks and minerals in yet another. It reads 20:50 the same way, He who gave each thing its form and then guided it, and widens that guidance to the nests and burrows creatures build and their labour for food. Beside both explanations stands the end of 17:44, which as-Sa'di quotes: you do not understand their glorification. The two explanations stand as Ma'arif gives them; this article does not choose between them.",
            "bn": "মাআরিফ আয়াতের মাঝের বাক্যে একটা ইঙ্গিত দেখে। সব সৃষ্টিই তাসবীহ আর ইবাদতে ব্যস্ত, তবে ধরন আলাদা। ফেরেশতাদের এক রকম, মানুষের আরেক রকম, গাছপালার আরেক রকম, পাথর আর খনিজের আবার ভিন্ন। ২০:৫০ আয়াতও সে এভাবেই পড়ে: তিনি প্রত্যেক জিনিসকে তার আকৃতি দিয়েছেন, তারপর পথ দেখিয়েছেন। এই পথ দেখানোকে সে প্রসারিত করে প্রাণীদের বাসা আর গর্ত বানানো এবং খাবারের জন্য তাদের খাটুনি পর্যন্ত। দুই ব্যাখ্যার পাশেই আছে ১৭:৪৪ আয়াতের শেষ কথা, যা সা'দী উদ্ধৃত করেন: তোমরা তাদের তাসবীহ বোঝো না। মাআরিফ যেভাবে দিয়েছে, দুটি ব্যাখ্যা সেভাবেই রইল। এ লেখা কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Has Known Whose Prayer",
          "bn": "কে জানে, কার সালাত"
        },
        "p": [
          {
            "en": "The verb in kullun qad 'alima can be read in several ways, and at-Tabari sets out three. First, the pronoun in his prayer and his glorification goes back to each, and the knower is Allah: whoever prays and glorifies, Allah has known his prayer and glorification. Second, the pronoun again goes back to each, but the knower is each himself: he has known his own prayer and glorification, the worship he was charged with and bound to. Third, the pronoun goes back to Allah and the knowing to each: each has known the prayer to Allah that He charged it with, and its glorification of Him.",
            "bn": "কুল্লুন কাদ আলিমা, এই ক্রিয়াপদ একাধিকভাবে পড়া যায়। তাবারী তিনটি পথ দেখান। প্রথম পথে 'তার সালাত ও তাসবীহ'-এর সর্বনাম ফেরে 'প্রত্যেক'-এর দিকে, আর জানেন আল্লাহ। অর্থাৎ যে-ই সালাত পড়ে ও তাসবীহ পড়ে, আল্লাহ তার সালাত ও তাসবীহ জানেন। দ্বিতীয় পথেও সর্বনাম ফেরে 'প্রত্যেক'-এর দিকে, তবে জানে প্রত্যেকে নিজেই। সে নিজের সালাত ও তাসবীহ চেনে, যার দায়িত্ব তাকে দেওয়া হয়েছে, যা তার ওপর বাধ্যতামূলক। তৃতীয় পথে সর্বনাম ফেরে আল্লাহর দিকে, আর জানে প্রত্যেকে। অর্থাৎ আল্লাহ যে সালাতের দায়িত্ব দিয়েছেন আর তাঁর যে তাসবীহ, প্রত্যেকে তা জেনে নিয়েছে।"
          },
          {
            "en": "At-Tabari calls the first the plainest of the three: Allah has known the prayer and glorification of each. Al-Baghawi gives the same first and reports the second with it is said. Al-Qurtubi allows the first, and notes that on it kull may even take the accusative, which grammarians of Basra and Kufa permit with an implied verb. He records the second as another view: each one knows the prayer and glorification of its own that it was charged with.",
            "bn": "তাবারী বলেন, তিনটির মধ্যে প্রথমটিই সবচেয়ে স্পষ্ট: আল্লাহ প্রত্যেকের সালাত ও তাসবীহ জানেন। বাগাভীও প্রথমে এটিই দেন, আর দ্বিতীয়টি আনেন 'বলা হয়' বলে। কুরতুবী প্রথম অর্থটিকে বৈধ বলেন। তিনি জানান, এ অর্থে কুল্ল শব্দটি যবর দিয়েও পড়া যায়, কারণ বসরা ও কুফার ব্যাকরণবিদেরা এখানে একটি উহ্য ক্রিয়া ধরে নেওয়ার অনুমতি দেন। দ্বিতীয় অর্থটিও তিনি আরেকটি মত হিসেবে উল্লেখ করেন: প্রত্যেকে নিজের সেই সালাত ও তাসবীহ জানে, যার দায়িত্ব তাকে দেওয়া হয়েছে।"
          },
          {
            "en": "Al-Qurtubi goes further. Some, he says, read the verb as passive: the prayer of each is known. Some grammarians mention a reading 'ullima, taught, which could mean that Allah taught each its prayer; or that each has taught others its own prayer, teaching meaning making understood, with the sense restricted, since some people do not know; or, as al-Mahdawi said, that each has served as evidence for whoever reasons from it, the reasoning being called teaching. These are reported readings and grammar, not the recitation that is taught.",
            "bn": "কুরতুবী অন্যদের চেয়ে আরও এগিয়ে যান। তিনি বলেন, কেউ কেউ ক্রিয়াটি কর্মবাচ্যে পড়েছেন, তখন অর্থ দাঁড়ায়: প্রত্যেকের সালাত জানা আছে। কিছু ব্যাকরণবিদ উল্লেখ করেছেন, কেউ পড়েছেন উল্লিমা, অর্থাৎ শেখানো হয়েছে। তখন অর্থ হতে পারে, আল্লাহ প্রত্যেককে তার সালাত শিখিয়েছেন। অথবা প্রত্যেকে অন্যকে নিজের সালাত বুঝিয়ে দিয়েছে, তবে কথাটা সবার বেলায় নয়, কারণ কিছু মানুষ জানেই না। অথবা মাহদাবীর ভাষায়, প্রত্যেকটি সৃষ্টি চিন্তাশীলের জন্য প্রমাণ হয়ে দাঁড়িয়েছে, আর সেই প্রমাণ খোঁজাকেই শেখানো বলা হয়েছে। এগুলো বর্ণিত পাঠ আর ব্যাকরণের আলোচনা, শেখানো তিলাওয়াত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Taught by Messenger or Inspiration",
          "bn": "রাসূলের মাধ্যমে, নাকি ইলহামে"
        },
        "p": [
          {
            "en": "As-Sa'di prefers that each creature knows, and gives the knowing a source. Each has a prayer and a worship fitting its state, and Allah inspired that prayer and glorification in it: by way of the messengers, as with the jinn, humans and angels, or by direct inspiration from Him, as with every other creature. He calls this the weightier possibility because of the closing words, Allah knows what they do. The verse then joins two kinds of His knowing: His knowledge of their deeds, which came through His teaching them, and His knowledge of their deeds that carries recompense.",
            "bn": "সা'দী সেই অর্থকে প্রাধান্য দেন, যেখানে প্রত্যেক সৃষ্টি নিজেই জানে। আর এই জানার উৎসও তিনি বলে দেন। প্রত্যেকের আছে নিজের অবস্থার উপযোগী সালাত ও ইবাদত, আর সেই সালাত ও তাসবীহ আল্লাহই তার ভেতরে ঢেলে দিয়েছেন। জিন, মানুষ ও ফেরেশতাদের বেলায় রাসূলদের মাধ্যমে, আর বাকি সব সৃষ্টির বেলায় সরাসরি ইলহাম দিয়ে। এ অর্থকে তিনি বেশি জোরালো বলেন আয়াতের শেষ কথার কারণে: তারা যা করে আল্লাহ তা জানেন। তাহলে আয়াত তাঁর দুই রকম জানাকে এক করে। একটি তাদের আমলের জ্ঞান, যা এসেছে তাঁর শিক্ষা দেওয়ার পথে। অন্যটি তাদের আমলের সেই জ্ঞান, যার সঙ্গে প্রতিদান জড়িত।"
          },
          {
            "en": "He still allows the other reading: Allah has known their acts of worship, even if you, His servants, know nothing of them beyond what He has shown you. Ibn Kathir reads it as guidance: He has guided every creature to its own way and course in the worship of Allah. The Muyassar says Allah has shown every creature how to pray to Him and glorify Him. So at-Tabari prefers the reading in which Allah is the knower, and as-Sa'di the reading in which each creature knows, taught by Him. Both are kept here.",
            "bn": "তবু অন্য অর্থটিও তিনি সম্ভব বলে রাখেন: আল্লাহ তাদের ইবাদত জানেন, যদিও তোমরা, হে বান্দারা, তার কিছুই জানো না, তিনি যতটুকু জানিয়েছেন ততটুকু ছাড়া। ইবন কাসীর একে পথ দেখানো হিসেবে পড়েন: আল্লাহর ইবাদতে প্রত্যেক সৃষ্টিকে তিনি তার নিজস্ব পথ ও ধারা দেখিয়ে দিয়েছেন। মুয়াসসার বলে, আল্লাহ প্রত্যেক সৃষ্টিকে দেখিয়ে দিয়েছেন কীভাবে তাঁর জন্য সালাত পড়তে হয় আর তাসবীহ পড়তে হয়। তাহলে তাবারী প্রাধান্য দেন সেই অর্থকে, যেখানে জানেন আল্লাহ। আর সা'দী সেটিকে, যেখানে প্রত্যেক সৃষ্টি জানে, তাঁরই শেখানো পথে। আয়াতকে এখানে দুই অর্থসহই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Obedience and Disobedience Alike",
          "bn": "আনুগত্য ও নাফরমানি দুটোই"
        },
        "p": [
          {
            "en": "Wa Allahu 'alimun bima yaf'alun: and Allah knows what they do. At-Tabari explains: Allah has knowledge of what every one who prays and glorifies does; nothing of their acts is hidden from Him, their obedience and their disobedience; He encompasses all of it, and He will repay them for all of it. The Muyassar says the same: He is aware of what every worshipper does, and will repay them. Then 24:42 follows at once: and to Allah belongs the dominion of the heavens and the earth, and to Allah is the destination.",
            "bn": "ওয়াল্লাহু আলীমুন বিমা ইয়াফআলূন: তারা যা করে আল্লাহ তা জানেন। তাবারী ব্যাখ্যা করেন: যে-ই সালাত পড়ে ও তাসবীহ পড়ে, সে কী করে তার পুরো জ্ঞান আল্লাহর আছে। তাদের কোনো কাজই তাঁর কাছে গোপন নয়, আনুগত্যও না, নাফরমানিও না। সবকিছু তিনি ঘিরে রেখেছেন, আর সবকিছুর প্রতিদান তিনি দেবেন। মুয়াসসারও একই কথা বলে: প্রত্যেক ইবাদতকারী যা করে তিনি তা দেখেন, আর এর প্রতিদান দেবেন। তারপরই আসে ২৪:৪২: আসমান ও যমীনের রাজত্ব আল্লাহরই, আর ফিরে যেতে হবে আল্লাহরই কাছে।"
          },
          {
            "en": "No hadith is attached to this verse in the commentaries fetched for it. At-Tabari's pair, obedience and disobedience, shows where the verse lands for a human reader. A few verses back, 24:37 spoke of men whom neither trade nor selling distracts from the remembrance of Allah and the establishing of prayer. Set beside a whole creation at worship and birds that keep their praise in mid-flight, the opening question reads differently. The creature that can choose disobedience is asked to look at all of this, and to know its own prayer.",
            "bn": "এ আয়াতের সঙ্গে যুক্ত কোনো হাদীস এখানে পড়া তাফসীরগুলোতে নেই। তাবারীর জোড়া শব্দ, আনুগত্য ও নাফরমানি, দেখিয়ে দেয় মানুষ পাঠকের কাছে আয়াতটি কোথায় এসে থামে। কয়েক আয়াত আগে ২৪:৩৭ বলেছে এমন পুরুষদের কথা, ব্যবসা বা বেচাকেনা যাদের আল্লাহর জিকির আর সালাত কায়েম থেকে ভুলিয়ে রাখতে পারে না। ইবাদতে মগ্ন গোটা সৃষ্টি আর উড়তে উড়তেও প্রশংসা ধরে রাখা পাখিদের পাশে রাখলে শুরুর প্রশ্নটা অন্যভাবে শোনায়। যে সৃষ্টি নাফরমানি বেছে নিতে পারে, তাকে বলা হচ্ছে এই সবকিছুর দিকে তাকাতে, আর নিজের সালাত চিনে নিতে।"
          }
        ]
      }
    ]
  },
  "24:43": {
    "sections": [
      {
        "h": {
          "en": "Seen With the Heart's Eye",
          "bn": "অন্তরচক্ষু দিয়ে দেখা"
        },
        "p": [
          {
            "en": "The verse opens with alam tara, have you not seen, the opening already used two verses earlier in 24:41, where all in the heavens and the earth glorify Allah and the birds spread their wings. Between the two, 24:42 says the dominion of the heavens and the earth is His and the return is to Him. Al-Qurtubi reads 24:43 as Allah naming one more of His proofs. At-Tabari takes the question as addressed to the Prophet ﷺ: have you not seen, O Muhammad.",
            "bn": "আয়াত শুরু হয় আলাম তারা দিয়ে: তুমি কি দেখো না? দুই আয়াত আগে ২৪:৪১-এও একই সূচনা এসেছিল। সেখানে আসমান ও যমীনের সবাই আল্লাহর তাসবীহ পাঠ করে, পাখিরা ডানা মেলে উড়ে। মাঝখানে ২৪:৪২ জানিয়ে দেয়, আসমান ও যমীনের রাজত্ব তাঁরই, আর ফিরে যেতে হবে তাঁরই কাছে। কুরতুবীর মতে ২৪:৪৩ আয়াতে আল্লাহ তাঁর প্রমাণগুলোর আরও একটি তুলে ধরছেন। তাবারী প্রশ্নটিকে নবী ﷺ-এর প্রতি সম্বোধন হিসেবে পড়েন: হে মুহাম্মাদ, তুমি কি দেখো না?"
          },
          {
            "en": "What kind of seeing is meant? Al-Qurtubi: have you not seen with the eyes of your heart. As-Sa'di reads it as eyesight: have you not witnessed with your eyes the immensity of Allah's power, and how He drives the clouds. The Muyassar also opens with have you not witnessed. The stress falls differently, and the verse holds both: an event anyone can watch, and a question that asks for more than watching.",
            "bn": "কোন দেখার কথা বলা হচ্ছে? কুরতুবী বলেন: তুমি কি অন্তরের চোখে দেখো না? সা'দী একে পড়েন চোখের দেখা হিসেবে: তুমি কি নিজের চোখে আল্লাহর বিশাল কুদরত দেখো না, দেখো না কীভাবে তিনি মেঘ হাঁকিয়ে নেন? মুয়াসসারও শুরু করে 'তুমি কি দেখো না' দিয়ে, প্রত্যক্ষ দেখার অর্থে। দুই পাঠে জোর পড়ে দুই জায়গায়। আয়াতে দুটোই আছে। একদিকে এমন এক ঘটনা যা যে কেউ চেয়ে দেখতে পারে, অন্যদিকে এমন এক প্রশ্ন যা শুধু চেয়ে দেখার চেয়ে বেশি কিছু চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Driven While Still Weak",
          "bn": "দুর্বল থাকতেই হাঁকানো"
        },
        "p": [
          {
            "en": "Yuzji sahaban: He drives clouds. At-Tabari glosses yuzji as yasuqu, He drives, and adds: wherever He wills. Ibn Kathir is exact about the stage. Allah drives the clouds at the very start, when He first forms them and they are still weak, and that, he says, is the izja'. Al-Qurtubi gathers the word's uses in Arabic: the wind drives the clouds, the cow urges her calf along, and an-Nabigha speaks of driving on the last breath of a soul.",
            "bn": "ইউযজী সাহাবান: তিনি মেঘ হাঁকিয়ে নেন। তাবারী ইউযজীর অর্থ করেন ইয়াসূকু, অর্থাৎ হাঁকিয়ে নেন, আর যোগ করেন: যেখানে তিনি চান। ইবন কাসীর ধাপটা আরও নির্দিষ্ট করেন। মেঘ যখন সবে তৈরি হচ্ছে, তখনো দুর্বল, ঠিক সেই শুরুতেই আল্লাহ তা হাঁকিয়ে নেন। তাঁর ভাষায় এটাই ইযজা। কুরতুবী আরবিতে শব্দটির নানা ব্যবহার জড়ো করেন। বাতাস মেঘ হাঁকিয়ে নেয়, গাভী তার বাছুরকে আগে আগে তাড়িয়ে নেয়। কবি নাবিগা বলেন প্রাণের শেষ নিঃশ্বাসটুকু টেনে নিয়ে চলার কথা।"
          },
          {
            "en": "Thumma yu'allifu baynahu: then He joins it together. Ibn Kathir: He gathers it after it was scattered. Al-Baghawi: He brings the separate pieces of cloud together, one to another. Al-Qurtubi gives the purpose: so that it strengthens, connects and thickens. Bayna, between, needs two, and at-Tabari explains that sahab is a collective, as nakhl is to nakhla. Then thumma yaj'aluhu rukaman: then He makes it a heap. At-Tabari: piled, one part upon another. Al-Qurtubi sets the word beside sahabun markum, a heaped-up cloud, in 52:44.",
            "bn": "সুম্মা ইউআল্লিফু বাইনাহু: তারপর তিনি তা জুড়ে দেন। ইবন কাসীর: ছড়িয়ে থাকার পর তিনি তা একত্র করেন। বাগাভী: মেঘের আলাদা আলাদা খণ্ড তিনি একটার সঙ্গে আরেকটা মিলিয়ে দেন। কুরতুবী উদ্দেশ্যটাও বলে দেন: যাতে মেঘ শক্তি পায়, জোড়া লাগে, ঘন হয়। 'বাইনা' মানে মাঝখানে, তাই অন্তত দুটি জিনিস লাগে। তাবারী বোঝান, সাহাব শব্দটি অনেক মেঘ বোঝায়, এক খণ্ড হলো সাহাবাহ, যেমন নাখল আর নাখলাহ। তারপর সুম্মা ইয়াজআলুহু রুকামান: তারপর তিনি তাকে স্তূপ বানান। তাবারী: একটার উপর আরেকটা জমানো। কুরতুবী শব্দটিকে মিলিয়ে দেখেন ৫২:৪৪ আয়াতের সাহাবুম মারকূম, অর্থাৎ স্তূপ করা মেঘের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Winds Before Rain",
          "bn": "বৃষ্টির আগে চার বাতাস"
        },
        "p": [
          {
            "en": "At-Tabari and Ibn Kathir both pause here for a saying of 'Ubayd ibn 'Umayr al-Laythi. At-Tabari gives it with his own chain, through Habib ibn Abi Thabit: the winds are four. Allah sends the first, and it sweeps the earth clean; then the second, which raises clouds; then the third, which joins them and makes them a heap; then the fourth, which makes them rain. The four stages run closely alongside the verse's own sequence of driving, joining, heaping and rain.",
            "bn": "তাবারী ও ইবন কাসীর দুজনেই এখানে উবায়দ ইবন উমায়র আল-লাইসীর একটি উক্তি আনেন। তাবারী তা নিজের সনদে বর্ণনা করেন, হাবীব ইবন আবী সাবিতের সূত্রে: বাতাস মোট চারটি। আল্লাহ প্রথম বাতাস পাঠান, তা যমীন ঝেড়ে পরিষ্কার করে। তারপর দ্বিতীয়টি পাঠান, তা মেঘ তৈরি করে। তারপর তৃতীয়টি, তা মেঘগুলো জুড়ে স্তূপ বানায়। তারপর চতুর্থটি, তা বৃষ্টি ঝরায়। এই চার ধাপ আয়াতের নিজের ক্রমের প্রায় পাশাপাশি চলে: হাঁকানো, জোড়া, স্তূপ, তারপর বৃষ্টি।"
          },
          {
            "en": "Ibn Kathir's wording, which he says Ibn Abi Hatim and Ibn Jarir recorded, names the winds: al-muthira, the stirrer, which sweeps the earth; an-nashi'a, which forms the cloud; al-mu'allifa, the joiner; and al-lawaqih, which fertilise the cloud. The two wordings differ at the end, raining in one and fertilising in the other, and both are left here as given. Either way this is 'Ubayd's own saying, not a word of the Prophet ﷺ, and neither commentator presents it as one.",
            "bn": "ইবন কাসীরের ভাষ্যে বাতাসগুলোর নামও আছে। তিনি জানান, ইবন আবী হাতিম ও ইবন জারীর এটি বর্ণনা করেছেন। আল-মুসীরা, যা যমীন ঝেড়ে তোলে। আন-নাশিআ, যা মেঘ সৃষ্টি করে। আল-মুআল্লিফা, যা মেঘ জোড়া লাগায়। আর আল-লাওয়াকিহ, যা মেঘকে উর্বর করে। দুই ভাষ্যের শেষটা আলাদা: একটিতে শেষ বাতাস বৃষ্টি নামায়, অন্যটিতে মেঘকে উর্বর করে। দুটোই এখানে যেমন আছে তেমন রাখা হলো। যেভাবেই পড়ুন, এটি উবায়দের নিজের কথা, নবী ﷺ-এর বাণী নয়। দুই মুফাসসিরের কেউ একে তাঁর বাণী বলে পেশও করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Drops Through the Gaps",
          "bn": "ফাঁক গলে নামা ফোঁটা"
        },
        "p": [
          {
            "en": "Fa-tara l-wadqa yakhruju min khilalihi: and you see the wadq coming out from within it. At-Tabari: you see the rain coming out from between the clouds, and he cites a line of poetry, no rain-cloud poured its wadq. Ibn Zayd, in his report, says the wadq is the drops and the khilal is the cloud. Al-Qurtubi records two views. Abu l-Ashhab al-'Uqayli held that wadq here is lightning; the majority held that it is rain, and al-Qurtubi cites the same line.",
            "bn": "ফাতারাল ওয়াদকা ইয়াখরুজু মিন খিলালিহী: আর তুমি দেখো, তার ভেতর থেকে ওয়াদক বেরিয়ে আসছে। তাবারী বলেন: তুমি দেখো, মেঘের মাঝখান থেকে বৃষ্টি বেরিয়ে আসছে। সাক্ষী হিসেবে তিনি কবিতার একটি চরণ আনেন: কোনো মেঘ তার ওয়াদক ঝরায়নি। তাবারীর বর্ণনায় ইবন যায়দ বলেন, ওয়াদক হলো ফোঁটা, আর খিলাল হলো মেঘ। কুরতুবী দুটি মত উল্লেখ করেন। আবুল আশহাব আল-উকাইলীর মতে এখানে ওয়াদক মানে বিদ্যুৎ। অধিকাংশের মতে তা বৃষ্টি, আর কুরতুবীও সেই একই চরণ উদ্ধৃত করেন।"
          },
          {
            "en": "Khilal is the plural of khalal, a gap. Al-Qurtubi: its openings, the outlets of the rain. Al-Baghawi: its middle. At-Tabari reports with chains that Ibn 'Abbas and ad-Dahhak recited min khalalihi, in the singular, and al-Qurtubi adds Abu l-'Aliya. Abu 'Amr, told of it, called it good but said khilalihi is more general. At-Tabari keeps khilalihi, the reading of the reciters of the great cities, because the authoritative body of reciters agree on it.",
            "bn": "খিলাল শব্দটি খালাল-এর বহুবচন, যার মানে ফাঁক। কুরতুবী: মেঘের ফাটল, যেখান দিয়ে বৃষ্টির ফোঁটা বের হয়। বাগাভী: তার মাঝখান। তাবারী সনদসহ বর্ণনা করেন, ইবন আব্বাস ও দাহহাক পড়তেন মিন খালালিহী, একবচনে। কুরতুবী এর সঙ্গে আবুল আলিয়ার নামও যোগ করেন। আবু আমরকে এ পাঠের কথা জানানো হলে তিনি বলেন, এটি সুন্দর, তবে খিলালিহী বেশি ব্যাপক। তাবারী খিলালিহী-ই রাখেন। বড় বড় শহরের কারীরা এভাবেই পড়েন, আর প্রামাণ্য কারীদের সবাই এতে একমত।"
          },
          {
            "en": "As-Sa'di dwells on the manner of the falling. The rain leaves the cloud's gaps in scattered drops, so that benefit comes from it without harm; then the pools fill, the channels overflow, the valleys run, and the earth brings forth every noble kind. Al-Qurtubi recalls a saying of Ka'b he gave under al-Baqara: the cloud is the rain's sieve, and without the cloud, water coming down from the sky would ruin whatever it fell on.",
            "bn": "সা'দী থামেন বৃষ্টি নামার ধরন নিয়ে। মেঘের ফাঁক দিয়ে বৃষ্টি নামে আলাদা আলাদা ফোঁটায়, যাতে ক্ষতি ছাড়াই উপকার মেলে। তারপর ডোবা-পুকুর ভরে ওঠে, খাল উপচে পড়ে, উপত্যকায় স্রোত নামে, আর যমীন সব রকমের উৎকৃষ্ট উদ্ভিদ জন্মায়। কুরতুবী এখানে কা'বের একটি কথা মনে করিয়ে দেন, যা তিনি সূরা বাকারায় এনেছিলেন: মেঘ হলো বৃষ্টির চালুনি। মেঘ না থাকলে আকাশ থেকে নামা পানি যেখানে পড়ত, সেটাই নষ্ট করে দিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Mountains, Literal or Likened",
          "bn": "সত্যিকারের পাহাড়, নাকি উপমা"
        },
        "p": [
          {
            "en": "Wa-yunazzilu mina s-sama'i min jibalin fiha min baradin: and He sends down from the sky, from mountains in it, of hail. Here the commentators divide. At-Tabari sets out two sayings. In the first, Allah sends down hail from mountains of hail created there in the sky, as people speak of mountains of clay. In the second, He sends to the earth the measure of mountains of hail, as someone says I have two houses of straw, meaning straw enough to fill two houses. He states both and does not choose.",
            "bn": "ওয়া ইউনাযযিলু মিনাস সামায়ি মিন জিবালিন ফীহা মিম বারাদ: আর তিনি আকাশ থেকে, তাতে থাকা পাহাড় থেকে, শিলা নামান। এখানে মুফাসসিরদের মত দুই ভাগ হয়ে যায়। তাবারী দুটি উক্তি সাজিয়ে দেন। প্রথমটিতে আল্লাহ আকাশে সৃষ্টি করা শিলার পাহাড় থেকে শিলা নামান, যেমন বলা হয় মাটির পাহাড়। দ্বিতীয়টিতে তিনি যমীনে নামান পাহাড়ের সমান পরিমাণ শিলা। যেমন কেউ বলে, আমার কাছে দুই ঘর খড় আছে, মানে দুই ঘর ভরার মতো খড়। তিনি দুটোই উল্লেখ করেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "The literal reading has named support. Al-Baghawi reports Ibn 'Abbas: Allah has told us that in the sky are mountains of hail. Ibn Kathir gives it as the view of some commentators, that there are mountains of hail in the sky from which Allah sends hail down. Al-Qurtubi records it in two forms, mountains made of hail and mountains with hail in them. Al-Baghawi also lists the view of at-Tabari's second saying: an amount like mountains, in abundance, of hail.",
            "bn": "আক্ষরিক অর্থের পক্ষে নাম ধরে সমর্থন পাওয়া যায়। বাগাভী ইবন আব্বাসের কথা বর্ণনা করেন: আল্লাহ জানিয়ে দিয়েছেন, আকাশে শিলার পাহাড় আছে। ইবন কাসীর একে কিছু মুফাসসিরের মত বলে উল্লেখ করেন: আকাশে শিলার পাহাড় আছে, আল্লাহ সেখান থেকে শিলা নামান। কুরতুবী মতটি দুই রূপে আনেন: শিলা দিয়েই গড়া পাহাড়, আর এমন পাহাড় যার ভেতরে শিলা আছে। তাবারীর দ্বিতীয় উক্তির মতটিও বাগাভী উল্লেখ করেন: প্রাচুর্যে পাহাড়ের মতো পরিমাণ শিলা।"
          },
          {
            "en": "The other side reads the mountains as clouds. Ibn Kathir names those who make the mountains here an expression for the cloud. The Muyassar: He sends down hail from cloud that resembles mountains in its vastness. As-Sa'di pictures the cloud heaped up like mountains, from which Allah at times sends hail that ruins what it strikes. Ma'arif al-Qur'an takes sama' here as the clouds and jibal as great masses of cloud. Both readings stand in the sources, and this article takes no side.",
            "bn": "অন্য পক্ষ পাহাড় বলতে মেঘ বোঝে। ইবন কাসীর তাদের কথা বলেন, যারা এখানে পাহাড়কে মেঘের প্রকাশভঙ্গি ধরেন। মুয়াসসার: বিশালতায় পাহাড়ের মতো যে মেঘ, তা থেকে তিনি শিলা নামান। সা'দী আঁকেন পাহাড়ের মতো স্তূপ হয়ে থাকা মেঘের ছবি, যেখান থেকে আল্লাহ কখনো কখনো এমন শিলা নামান যা যার উপর পড়ে তাকে নষ্ট করে দেয়। মাআরিফুল কুরআন এখানে সামা বলতে মেঘ আর জিবাল বলতে মেঘের বিশাল স্তূপ বোঝে। সূত্রগুলোতে দুটো পাঠই টিকে আছে। এই লেখা কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Times Min",
          "bn": "তিনবার আসা মিন"
        },
        "p": [
          {
            "en": "Min occurs three times in the clause, and its sense follows the reading. Al-Baghawi, citing the grammarians, explains each: the first, from the sky, marks where the sending begins; the second, from mountains, is partitive, because what Allah sends down is part of those mountains in the sky; the third, of hail, names the kind, because those mountains are of hail. Ibn Kathir gives the same scheme and adds that it works only for those who hold there are mountains of hail in the sky.",
            "bn": "এই অংশে মিন এসেছে তিনবার, আর কোন পাঠ ধরা হচ্ছে তার উপর এর অর্থ নির্ভর করে। বাগাভী ব্যাকরণবিদদের বরাতে প্রতিটি বুঝিয়ে দেন। প্রথমটি, আকাশ থেকে, বোঝায় নামানো শুরু হয় কোথা থেকে। দ্বিতীয়টি, পাহাড় থেকে, অংশ বোঝায়, কারণ আল্লাহ যা নামান তা আকাশের ওই পাহাড়গুলোরই একটা অংশ। তৃতীয়টি, শিলার, বোঝায় জাত, কারণ ওই পাহাড়গুলো শিলারই। ইবন কাসীরও একই ছক দেন, তবে যোগ করেন: এটা খাটে কেবল তাদের মতে, যারা মনে করেন আকাশে শিলার পাহাড় আছে।"
          },
          {
            "en": "For those who take the mountains as clouds, Ibn Kathir says the second min also marks a starting point and stands in place of the first, so that the sky and the mountains name one source. Al-Qurtubi sets the threefold scheme after the reading of a measure or likeness of mountains, and records al-Akhfash, who held the second and third min to be extra: He sends down from the sky hail that is like mountains. Al-Qurtubi closes with: and Allah knows best.",
            "bn": "যারা পাহাড় বলতে মেঘ বোঝেন, ইবন কাসীরের মতে তাদের কাছে দ্বিতীয় মিনও শুরুর জায়গা বোঝায় এবং প্রথমটির স্থলে বসে। ফলে আকাশ আর পাহাড় একই উৎসের নাম হয়ে দাঁড়ায়। কুরতুবী তিন ভাগের ছকটি রাখেন সেই পাঠের পরে, যেখানে পাহাড়ের সমান বা পাহাড়ের মতো শিলার কথা। তিনি আখফাশের মতও আনেন। আখফাশের মতে দ্বিতীয় ও তৃতীয় মিন অতিরিক্ত, তাই অর্থ দাঁড়ায়: তিনি আকাশ থেকে পাহাড়ের মতো শিলা নামান। কুরতুবী আলোচনা শেষ করেন এ কথায়: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Struck or Turned Away",
          "bn": "আঘাত, নাকি সরিয়ে নেওয়া"
        },
        "p": [
          {
            "en": "Fa-yusibu bihi man yasha'u wa-yasrifuhu 'an man yasha': and He strikes with it whom He wills and turns it away from whom He wills. Ibn Kathir allows two readings. It may mean both kinds that come down, rain and hail; then striking is a mercy to those it reaches, and turning it away means the rain is held back. Or it may mean the hail alone; then striking is a punishment, scattering fruit and ruining crops and trees, and turning it away is a mercy.",
            "bn": "ফাইউসীবু বিহী মাই ইয়াশাউ ওয়া ইয়াসরিফুহূ আম মাই ইয়াশা: আর তিনি যাকে চান তা দিয়ে আঘাত করেন, যার থেকে চান সরিয়ে নেন। ইবন কাসীর দুটি অর্থের সম্ভাবনা রাখেন। হতে পারে 'তা' বলতে যা নামে তার দুই রকমই বোঝানো, বৃষ্টি ও শিলা। তাহলে আঘাত মানে যাদের কাছে পৌঁছায় তাদের প্রতি রহমত, আর সরিয়ে নেওয়া মানে বৃষ্টি আটকে রাখা। আবার হতে পারে শুধু শিলা। তখন আঘাত হলো শাস্তি, যা ফল ঝরিয়ে দেয়, ফসল ও গাছপালা নষ্ট করে। আর সরিয়ে নেওয়া হলো রহমত।"
          },
          {
            "en": "The other commentators read here take the hail. At-Tabari: He punishes with it whom He wills, destroying him or his crops and wealth, and turns it away from the crops and wealth of others. Al-Baghawi: it strikes so that a man's crops and wealth perish, and is turned away so that it does not harm him. Al-Qurtubi puts it briefly: its striking is retribution and its turning away a blessing. As-Sa'di and the Muyassar add: according to His decree and His wisdom.",
            "bn": "এখানে পড়া অন্য মুফাসসিরেরা শিলার অর্থই ধরেন। তাবারী: যাকে চান তিনি তা দিয়ে শাস্তি দেন, তাকে বা তার ফসল ও সম্পদ ধ্বংস করেন, আর অন্যদের ফসল ও সম্পদ থেকে তা সরিয়ে নেন। বাগাভী: শিলা পড়ে কারও ফসল ও সম্পদ নষ্ট হয়, আবার কারও থেকে সরে যায়, তার কোনো ক্ষতি হয় না। কুরতুবী সংক্ষেপে বলেন: এর আঘাত শাস্তি, এর সরে যাওয়া নিয়ামত। সা'দী ও মুয়াসসার মাপকাঠিটা জুড়ে দেন: তাঁর তাকদীর ও তাঁর হিকমত অনুযায়ী।"
          },
          {
            "en": "That is what the commentators say about the clause, and it concerns Allah's will, not other people's fortunes. None of the texts read here names a people whose fields were struck, and the verse names none. A storm that ruins one harvest and spares the next tells an onlooker that the decision is Allah's, made by a wisdom as-Sa'di calls praiseworthy; it does not tell him who deserved what. The verse licenses no judgement against any farmer, village or community struck by hail.",
            "bn": "এই অংশ নিয়ে মুফাসসিরেরা এটুকুই বলেন। কথাটা আল্লাহর ইচ্ছা নিয়ে, অন্য মানুষের ভাগ্য বিচার নিয়ে নয়। এখানে পড়া কোনো লেখায় এমন কোনো জনগোষ্ঠীর নাম নেই যাদের মাঠে শিলা পড়েছিল, আয়াতেও কারও নাম নেই। যে ঝড় একটা মাঠের ফসল নষ্ট করে আর পাশের মাঠকে রেহাই দেয়, তা দর্শককে এটুকু জানায় যে ফয়সালা আল্লাহর, আর তা হয় এমন হিকমতে যাকে সা'দী প্রশংসনীয় বলেছেন। কে কী পাওয়ার যোগ্য ছিল, তা জানায় না। শিলাবৃষ্টিতে ক্ষতিগ্রস্ত কোনো কৃষক, গ্রাম বা সম্প্রদায়ের বিরুদ্ধে কোনো রায় দেওয়ার অনুমতি এ আয়াত দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Flash Near Blinding",
          "bn": "চোখ ধাঁধানো ঝলক"
        },
        "p": [
          {
            "en": "Yakadu sana barqihi yadhhabu bi-l-absar: the sana of its lightning almost takes away the sight. At-Tabari: sana, written short, is the light of lightning, and the intensity of this cloud's lightning almost takes the sight of whoever's gaze meets it. He reports Ibn 'Abbas: the light of its lightning; Qatada: the gleam of the lightning takes away the sight; Ibn Zayd: its sana is a light that takes the sight. Ibn Kathir adds: when the eyes follow it and try to see it.",
            "bn": "ইয়াকাদু সানা বারকিহী ইয়াযহাবু বিল আবসার: তার বিদ্যুতের সানা প্রায় দৃষ্টি কেড়ে নেয়। তাবারী: সানা, শেষে টান ছাড়া, মানে বিদ্যুতের আলো। এই মেঘের বিদ্যুতের তীব্রতা যার চোখে পড়ে, তার দৃষ্টি প্রায় কেড়ে নেয়। তিনি ইবন আব্বাসের কথা আনেন: তার বিদ্যুতের আলো। কাতাদার কথা: বিদ্যুতের চমক দৃষ্টি নিয়ে যায়। ইবন যায়দের কথা: তার সানা এমন আলো যা দৃষ্টি নিয়ে যায়। ইবন কাসীর যোগ করেন: যখন চোখ তার পিছু নেয় আর তাকে দেখতে চায়।"
          },
          {
            "en": "Both words carry reading differences. Al-Qurtubi notes that sana, short, is the gleam of lightning, while sana', long, is high rank, and that Talha ibn Musarrif recited the long form for the intensity of the brightness. At-Tabari and al-Baghawi report that Abu Ja'far recited yudhhibu; al-Qurtubi gives it from al-Jahdari and Ibn al-Qa'qa'. At-Tabari keeps yadhhabu, on which the reciters agree, and argues it from Arabic usage.",
            "bn": "দুটি শব্দেই পাঠের ভিন্নতা আছে। কুরতুবী জানান, টান ছাড়া সানা মানে বিদ্যুতের ঝিলিক, আর লম্বা টানে সানা মানে উঁচু মর্যাদা। তালহা ইবন মুসাররিফ আলোর তীব্রতা বোঝাতে লম্বা রূপে পড়েছিলেন। তাবারী ও বাগাভী জানান, আবু জাফর পড়তেন ইউযহিবু। কুরতুবী এ পাঠ আনেন জাহদারী ও ইবনুল কা'কা থেকে। তাবারী ইয়াযহাবু-ই রাখেন, কারণ কারীরা এতে একমত। আরবদের ভাষারীতি থেকেও তিনি এর পক্ষে যুক্তি দেন।"
          },
          {
            "en": "Al-Qurtubi ends his comment with what the lightning signals: it is evidence that the cloud has thickened, a bearer of good news that the rain will be heavy, and a warning that thunderbolts may fall. The next verse, 24:44, read here only for context, ends with a lesson li-uli l-absar, for those who have vision. In Arabic, the sight the lightning nearly takes and the vision the next verse asks for are one word, absar.",
            "bn": "কুরতুবী তাঁর আলোচনা শেষ করেন বিদ্যুৎ কী জানান দেয় তা বলে: মেঘ যে ঘন হয়েছে তার প্রমাণ, ভারী বৃষ্টির সুসংবাদদাতা, আর বজ্রপাতের সতর্ককারী। পরের আয়াত ২৪:৪৪, যা এখানে শুধু প্রসঙ্গ বোঝার জন্য পড়া, শেষ হয় লি-উলিল আবসার দিয়ে: দৃষ্টিসম্পন্নদের জন্য শিক্ষা। আরবিতে বিদ্যুৎ যে দৃষ্টি প্রায় কেড়ে নেয়, আর পরের আয়াত যে দৃষ্টি চায়, দুটো একই শব্দ: আবসার।"
          }
        ]
      },
      {
        "h": {
          "en": "Newly Come From Its Lord",
          "bn": "রবের কাছ থেকে সদ্য আসা"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a sound hadith to this verse; al-Qurtubi refers back to what he wrote on thunder under al-Baqara and ar-Ra'd. There is a sound narration on rain itself, not tied to this verse. Muslim records it in his Sahih, number 898, from Anas: Rain fell on us while we were with the Messenger of Allah ﷺ. He drew back his garment until some of the rain fell on him. We said: Messenger of Allah, why did you do this? He said: Because it is newly come from its Lord, exalted is He.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। কুরতুবী শুধু বজ্র নিয়ে সূরা বাকারা ও সূরা রা'দে যা লিখেছেন, সেদিকে পাঠককে ফিরিয়ে দেন। তবে বৃষ্টি নিয়ে একটি সহীহ বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়। মুসলিম তাঁর সহীহ গ্রন্থে, ৮৯৮ নম্বরে, আনাস (রাঃ) থেকে বর্ণনা করেন: আমরা রাসূলুল্লাহ ﷺ-এর সঙ্গে ছিলাম, এমন সময় আমাদের উপর বৃষ্টি নামল। তিনি তাঁর কাপড় সরিয়ে দিলেন, যাতে বৃষ্টির কিছু তাঁর গায়ে লাগে। আমরা বললাম, হে আল্লাহর রাসূল, আপনি এমন করলেন কেন? তিনি বললেন: কারণ এটি সবেমাত্র তার মহান রবের কাছ থেকে এসেছে।"
          },
          {
            "en": "As-Sa'di closes with the question the verse is shaped to raise. Is not He who formed the clouds, drove them to His servants who need them, and sent the rain down so that it brings benefit and keeps harm away, perfect in power, effective in will and vast in mercy? The commentators read the cloud, the rain and the hail as proofs of His power and mercy, beside the glorification of 24:41. The verse asks to be seen with the heart, not only watched.",
            "bn": "সা'দী শেষ করেন সেই প্রশ্ন দিয়ে, যা তোলার জন্যই যেন গোটা আয়াত সাজানো। যিনি মেঘ সৃষ্টি করলেন, তা হাঁকিয়ে নিলেন তাঁর মুখাপেক্ষী বান্দাদের কাছে, আর এমনভাবে নামালেন যাতে উপকার আসে, ক্ষতি দূরে থাকে, তিনি কি পূর্ণ কুদরতের মালিক নন? তাঁর ইচ্ছা কি কার্যকর নয়, তাঁর রহমত কি প্রশস্ত নয়? মুফাসসিরেরা মেঘ, বৃষ্টি আর শিলাকে পড়েন তাঁর কুদরত ও রহমতের প্রমাণ হিসেবে, ২৪:৪১-এর তাসবীহের পাশে। আয়াত চায়, তাকে অন্তর দিয়ে দেখা হোক, শুধু চোখ মেলে চেয়ে থাকা নয়।"
          }
        ]
      }
    ]
  },
  "24:45": {
    "sections": [
      {
        "h": {
          "en": "From Sky to Ground",
          "bn": "আকাশ ছেড়ে মাটির দিকে"
        },
        "p": [
          {
            "en": "The verses just before this one sweep the sky. Allah drives the clouds and packs them into a mass until the rain breaks from within it, He alternates the night and the day, and He calls it all a lesson for people who have eyes (24:43 and 24:44). Then, with the same particle of wonder that opened those signs, the gaze drops from the heavens to the ground underfoot: wa-llāhu khalaqa kulla dābbah, and Allah created every moving creature. The wonders overhead and the small lives crossing the road are being read off one page.",
            "bn": "ঠিক আগের আয়াতগুলো আকাশ জুড়ে ঘোরে। আল্লাহ মেঘ চালান, জমিয়ে স্তূপ করেন, তারপর তার ভেতর থেকে বৃষ্টি বেরিয়ে আসে, তিনি রাত আর দিনকে পালা করে আনেন, আর এ সবকিছুকে বলেন চোখওয়ালা মানুষের জন্য শিক্ষা (২৪:৪৩ ও ২৪:৪৪)। তারপর সেই একই বিস্ময়ের সুরে দৃষ্টি আকাশ থেকে নেমে আসে পায়ের নিচের মাটিতে: ওয়াল্লাহু খালাকা কুল্লা দাব্বাহ, আল্লাহ প্রতিটি চলমান প্রাণীকে সৃষ্টি করেছেন। মাথার উপরের বিস্ময় আর পথ পেরোনো ছোট ছোট প্রাণ, দুই-ই যেন এক পাতা থেকে পড়া হচ্ছে।"
          },
          {
            "en": "Al-Qurtubi pauses on the word dābbah itself: it is everything that crawls or moves on the face of the earth, from the verb dabba, yadibbu, to creep along. The claim the verse then makes is sweeping — every last one of them, He made from water. Before any detail about legs or bellies, the sentence has already set its frame: a single Maker standing behind the whole moving, breathing world, so that what follows is not a nature note but evidence offered to a watching heart.",
            "bn": "কুরতুবী থামেন দাব্বাহ শব্দটির উপর: যা কিছু জমিনের বুকে হেঁটে বা গড়িয়ে চলে, তা-ই দাব্বাহ, দাব্বা-ইয়াদিব্বু ধাতু থেকে, যার মানে গুটিগুটি চলা। এরপর আয়াত যে দাবি করে তা বিশাল। এদের প্রত্যেককে তিনি পানি থেকে গড়েছেন। পা বা পেটের কোনো খুঁটিনাটির আগেই বাক্যটি তার কাঠামো দাঁড় করিয়ে দেয়: গোটা চলমান, নিশ্বাস নেওয়া জগতের পেছনে একজনই স্রষ্টা। ফলে যা আসছে তা কেবল প্রকৃতির টুকরো নয়, তা এক জাগ্রত হৃদয়ের সামনে পেশ করা প্রমাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Recitations, One Sense",
          "bn": "দুই কিরাআত এক অর্থ"
        },
        "p": [
          {
            "en": "The commentators note that the opening words come in two accepted recitations. Al-Baghawi and al-Qurtubi record that Hamza and al-Kisā'ī read khāliqu kulli dābbah as a genitive construction, the Creator of every creature, while the others read khalaqa kulla dābbah as a plain past-tense verb, created every creature. Al-Qurtubi adds that the participle reading was also known from Yaḥyā ibn Waththāb and al-Aʿmash. It is a small turn of grammar over one word, and the mufassirūn treat both wordings as established Qur'an.",
            "bn": "তাফসীরকারেরা লক্ষ করেন, শুরুর শব্দ দুটি কিরাআতে পড়া হয়। বাগভী আর কুরতুবী জানান, হামযা ও কিসাঈ পড়েছেন খালিকু কুল্লি দাব্বাহ, ইদাফতের গঠনে, অর্থাৎ প্রতিটি প্রাণীর স্রষ্টা। বাকিরা পড়েছেন খালাকা কুল্লা দাব্বাহ, সাধারণ অতীত ক্রিয়ায়, অর্থাৎ প্রতিটি প্রাণীকে সৃষ্টি করেছেন। কুরতুবী যোগ করেন, ইসম-ফা'য়িলের এই পড়াটি ইয়াহইয়া ইবন ওয়াসসাব ও আ'মাশ থেকেও জানা যায়। একটি শব্দের উপর ব্যাকরণের সামান্য মোড়, আর মুফাসসিরগণ দুই পাঠকেই প্রতিষ্ঠিত কুরআন হিসেবে ধরেন।"
          },
          {
            "en": "At-Tabari calls them two well-known readings, close in meaning, and says whoever recites by either is correct, since the participle carries the sense of the past — the creating has already happened. Al-Qurtubi refuses to rank them: Allah has given two true reports here, and one should not say that either recitation is sounder than the other. He mentions a nuance some raised, that the verb khalaqa suits a particular act while the name the Creator, the Maker speaks of Him in general, yet he lets both stand undisturbed.",
            "bn": "তাবারী এদের বলেন দুটি সুপরিচিত কিরাআত, অর্থেও কাছাকাছি; যে যেটিতেই পড়ুক, ঠিকই পড়েছে। কারণ ইসম-ফা'য়িলও এখানে অতীতের অর্থ বহন করে: সৃষ্টির কাজ তো ঘটেই গেছে। কুরতুবী এদের মধ্যে কোনটি আগে কোনটি পরে, তা ঠিক করতে রাজি নন। তাঁর কথায়, আল্লাহ এখানে দুটি সত্য সংবাদ দিয়েছেন; কোনো কিরাআতকে অন্যটির চেয়ে বেশি বিশুদ্ধ বলা উচিত নয়। তিনি কারও তোলা একটি সূক্ষ্ম পার্থক্যের কথা আনেন: খালাকা ক্রিয়াটি একটি নির্দিষ্ট কাজের সঙ্গে মানায়, আর খালিক, অর্থাৎ স্রষ্টা নামটি তাঁকে সাধারণভাবে বোঝায়। তবু তিনি দুটিকেই নিজ নিজ জায়গায় বহাল রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Water Means",
          "bn": "পানি বলতে কী বোঝায়"
        },
        "p": [
          {
            "en": "The commentators divide over what water means here. At-Tabari and al-Baghawi gloss min mā' as from a drop of fluid, min nuṭfah, every animal issuing from the seed of its own kind. Al-Qurtubi reports this as the reading of the mufassirūn, and cites an-Naqqāsh, who took it to mean the seed of the males. On this understanding the verse stays close to the eye: you already know how a creature comes to be, and the Qur'an points you to that familiar beginning and names it the handiwork of God.",
            "bn": "পানি এখানে কী বোঝায়, তা নিয়ে তাফসীরকারেরা ভাগ হয়ে যান। তাবারী আর বাগভী মিন মা-এর অর্থ করেন বীর্যের ফোঁটা থেকে, মিন নুতফাহ, প্রতিটি প্রাণী তার নিজ জাতের বীজ থেকে বেরিয়ে আসে। কুরতুবী একে মুফাসসিরদের পাঠ বলে জানান, আর নাক্কাশের কথা তোলেন, যিনি এর মানে নিয়েছিলেন পুরুষের বীজ। এই বোঝায় আয়াত চোখের খুব কাছে থাকে: কীভাবে একটি প্রাণী জন্ম নেয় তা আপনি জানেনই, আর কুরআন সেই পরিচিত শুরুটার দিকেই আঙুল তুলে তাকে আল্লাহর কারিগরি বলে ডাকে।"
          },
          {
            "en": "A second reading widens the frame. Al-Qurtubi ascribes to the majority of thinkers the view that every creature's very making holds water, as Adam was made from water and clay — water as the origin of all life, not merely the fluid of breeding. As-Saʿdī gathers both: animals that reproduce take their matter from the fluid of the seed, while creatures that arise from the earth, like insects, arise only from watery moisture and never from anything dry. The material is one, he says, and he cites the word, and We made from water every living thing (21:30).",
            "bn": "দ্বিতীয় একটি পাঠ পরিধি বাড়িয়ে দেয়। কুরতুবী অধিকাংশ চিন্তাবিদের বরাতে বলেন, প্রতিটি প্রাণীর গড়নের ভেতরেই পানি আছে, যেমন আদম (আঃ) সৃষ্টি হয়েছেন পানি আর মাটি থেকে। এখানে পানি মানে সব প্রাণের উৎস, কেবল বংশবৃদ্ধির তরল নয়। সা'দী দুটোকেই একসাথে ধরেন: যেসব প্রাণী বংশ বাড়ায় তাদের উপাদান বীজের তরল, আর যেসব প্রাণী মাটি থেকে জন্মায়, যেমন পোকামাকড়, তারা কেবল পানিভেজা আর্দ্রতা থেকেই জন্মায়, কখনো শুকনো কিছু থেকে নয়। উপাদান এক, তিনি বলেন, আর তিনি উদ্ধৃত করেন এই কথা, আর আমি পানি থেকে সৃষ্টি করেছি প্রতিটি জীবন্ত বস্তু (২১:৩০)।"
          },
          {
            "en": "Al-Qurtubi backs this wider reading with an exchange at Badr, when the Prophet ﷺ, asked from whom he and his companion came, answered, we are from water — a narration he adduces only as a witness to how min mā' can carry the sense of origin, not as a ruling read onto the verse. The classical commentaries attach no sound Prophetic report that explains the āyah itself. Al-Baghawi and al-Qurtubi both mark a boundary: the statement does not take in the angels or the jinn, since we do not observe them, and the authentic reports say the angels were made from light and the jinn from fire.",
            "bn": "কুরতুবী এই ব্যাপক পাঠের সমর্থনে আনেন বদরের একটি ঘটনা, যেখানে নবী ﷺ-কে জিজ্ঞেস করা হয়েছিল তিনি ও তাঁর সঙ্গী কোথাকার, তিনি জবাব দিলেন, আমরা পানি থেকে। এটি তিনি আনেন কেবল ভাষার সাক্ষী হিসেবে, মিন মা কীভাবে উৎসের অর্থ বহন করতে পারে তা দেখাতে, আয়াতের উপর চাপানো কোনো বিধান হিসেবে নয়। ধ্রুপদি তাফসীরগুলো এ আয়াতের ব্যাখ্যায় কোনো বিশুদ্ধ মারফু হাদিস যুক্ত করে না। বাগভী ও কুরতুবী দুজনেই একটি সীমা টানেন: এই কথা ফেরেশতা বা জিনকে ধরে না, কেননা আমরা তাদের দেখি না, আর বিশুদ্ধ বর্ণনায় ফেরেশতা আলো থেকে আর জিন আগুন থেকে সৃষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Belly, Two Legs, Four",
          "bn": "পেট, দুই পা, চার পা"
        },
        "p": [
          {
            "en": "The verse sorts the creatures by how they move. Of them, some go on their bellies. Ibn Kathir names the snake and its like; al-Qurtubi widens the belly-goers to take in the fish and the worm and their kind; al-Baghawi lists snakes, fish and worms together; and the Muyassar keeps it plain, describing them as those that crawl, zaḥfan, on their bellies. At-Tabari flags the oddity that walking is properly done on limbs, yet the verse speaks of walking on a belly, and answers that the word is stretched to cover the legless once they are grouped with the legged.",
            "bn": "আয়াত প্রাণীদের সাজায় তাদের চলার ধরন দিয়ে। এদের কেউ কেউ পেটে ভর দিয়ে চলে। ইবন কাসীর নাম নেন সাপ ও তার মতো প্রাণীর। কুরতুবী পেটে-চলা দলে টেনে আনেন মাছ আর কীট ও তাদের জাতকে। বাগভী একসাথে গোনেন সাপ, মাছ আর কেঁচো। মুয়াসসার সাদামাটাভাবে বলে, এরা পেটে ভর দিয়ে গুটিগুটি চলে, যাহফান। তাবারী একটা খটকা ধরিয়ে দেন, চলা তো হয় পায়ের উপর, অথচ আয়াত বলছে পেটের উপর চলা। জবাবে তিনি বলেন, পা-ওয়ালাদের সঙ্গে পা-হীনদের এক দলে রাখায় শব্দটিকে টেনে দুই জাতের উপরই খাটানো হয়েছে।"
          },
          {
            "en": "The other two classes are named the same way, each with its examples. Of them, some walk on two legs — the human being and the birds, say Ibn Kathir, at-Tabari and as-Saʿdī. And of them, some walk on four: the cattle and the grazing beasts, to which al-Baghawi adds the beasts of prey and al-Qurtubi the rest of the animals. Read straight down, the sentence is a small ordering of life drawn not to inform but to make you notice how unlike these gaits are, all sprung from one word, water.",
            "bn": "বাকি দুই শ্রেণির নামও একইভাবে এসেছে, প্রত্যেকটির সঙ্গে উদাহরণ। এদের কেউ চলে দুই পায়ে: মানুষ আর পাখি, বলেন ইবন কাসীর, তাবারী ও সা'দী। আর কেউ চলে চার পায়ে: গবাদি পশু আর চরে খাওয়া জন্তু; বাগভী এর সঙ্গে যোগ করেন হিংস্র জানোয়ার, আর কুরতুবী বাকি সব প্রাণী। শুরু থেকে শেষ পর্যন্ত একটানা পড়লে বাক্যটি যেন প্রাণীজগতের এক ছোট্ট বিন্যাস। এর উদ্দেশ্য তথ্য দেওয়া নয়; বরং আপনাকে খেয়াল করানো, এই চলনগুলো কত আলাদা, অথচ সবই এসেছে এক শব্দ থেকে: পানি।"
          }
        ]
      },
      {
        "h": {
          "en": "Creatures With More Legs",
          "bn": "চারের বেশি পায়ের প্রাণী"
        },
        "p": [
          {
            "en": "The classing stops at four, and the mufassirūn ask about the many-legged. Al-Baghawi says the verse did not mention what walks on more than four, such as the crawling insects of the earth, because in their form they resemble the four-legged. Al-Qurtubi reports that the codex of Ubayy read and of them are those that walk on more, an addition that would sweep in every creature, like the crab and the small vermin, though he is careful to add that this is a recitation not confirmed by consensus and so does not stand as Qur'an.",
            "bn": "চারে এসে ভাগ থেমে যায়, তাই মুফাসসিরগণ প্রশ্ন তোলেন: যাদের পা আরও বেশি, তাদের কী হবে? বাগভী বলেন, চারের বেশি পায়ে যারা চলে, যেমন মাটিতে চলা কীটপতঙ্গ, আয়াত তাদের আলাদা করে উল্লেখ করেনি, কারণ গড়নে তারা চারপেয়ে প্রাণীরই মতো। কুরতুবী জানান, উবাইয়ের মুসহাফে পাঠ ছিল: আর তাদের কেউ কেউ চলে আরও বেশি পায়ে। এই বাড়তি অংশে কাঁকড়া আর ছোট কীটপতঙ্গসহ সব প্রাণীই এসে যেত। তবে তিনি সাবধানে যোগ করেন, এ পাঠ ইজমা দিয়ে প্রমাণিত নয়, তাই একে কুরআন বলে ধরা যায় না।"
          },
          {
            "en": "On why four was named and not more, an-Naqqāsh offers a reason: every animal in truth rests on four, which are the frame of its walking, and the extra legs are an addition to its make that it does not lean on to move. Ibn ʿAṭiyya answers back that those many legs are not idle; the creature needs them and moves them all as it goes. Others note the plain point that the verse forbids nothing, for it never says there is none that walks on more than four. The commentators leave the disagreement open.",
            "bn": "চারের কথাই কেন বলা হলো, বেশি নয় কেন? নাক্কাশ এর একটা কারণ দেখান: আসলে প্রতিটি প্রাণী ভর রাখে চারটির উপরই, ওই চারটিই তার চলার কাঠামো। বাড়তি পাগুলো তার গড়নে বাড়তি সংযোজন, চলতে গিয়ে সে ওগুলোর উপর ভর দেয় না। ইবন আতিয়া এর জবাবে বলেন, ওই অনেকগুলো পা অকেজো নয়। প্রাণীর ওগুলো দরকার, চলার সময় সে সবগুলোই নাড়ায়। অন্যেরা সোজা একটা কথা মনে করিয়ে দেন: আয়াত তো কিছুই নাকচ করেনি, চারের বেশি পায়ে চলা কোনো প্রাণী নেই, এমন কথা কোথাও বলেনি। মুফাসসিরগণ মতভেদটা মীমাংসা না করেই রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for Persons",
          "bn": "মানুষের জন্য গড়া শব্দ"
        },
        "p": [
          {
            "en": "A grammatical detail carries weight here. The verse says fa-minhum, and of them, using the pronoun man, which in Arabic is used of rational beings, of people, though most of the creatures meant are not people at all. At-Tabari raises the question directly and answers it: the phrase is a breaking-up of what was gathered under every moving creature, and that gathering had already folded human beings in alongside the beasts. Because people and animals were mixed in the one word, they are all referred to as one refers to the children of Adam, and then spelled out with man.",
            "bn": "এখানে ব্যাকরণের একটা খুঁটিনাটি বেশ গুরুত্বপূর্ণ। আয়াত বলে ফামিনহুম, অর্থাৎ তাদের কেউ কেউ, আর এখানে এসেছে মান সর্বনাম। আরবিতে মান বলা হয় বুদ্ধিসম্পন্ন সত্তা, মানে মানুষের বেলায়, অথচ এখানে যে প্রাণীদের কথা, তাদের বেশির ভাগই মানুষ নয়। তাবারী প্রশ্নটা সরাসরি তোলেন, জবাবও দেন: প্রতিটি বিচরণশীল প্রাণী কথাটার ভেতরে যাদের একসঙ্গে ধরা হয়েছিল, এখানে তাদেরই ভাগ করে দেখানো হচ্ছে। আর ওই একসঙ্গে ধরার মধ্যে পশুর পাশাপাশি মানুষও আগে থেকেই ছিল। এক শব্দে মানুষ আর জন্তু মিশে থাকায় সবার কথা বলা হয়েছে সেভাবে, যেভাবে আদম-সন্তানের কথা বলা হয়, তারপর মান দিয়ে ভাগ করে খুলে বলা হয়েছে।"
          },
          {
            "en": "Al-Baghawi states the grammarians' rule: when a phrase gathers the rational and the non-rational, the wording gives precedence to the rational. Al-Qurtubi says the same and adds why — the human being is the one addressed and held to worship, so he takes the lead in the pronoun. Then al-Qurtubi turns the grammar into an argument. The very word walk, applied across such unlike creatures, points to the settled truth of a Maker: were there no Maker who freely chooses, they would not differ at all but would be one single kind.",
            "bn": "বাগভী ব্যাকরণবিদদের নিয়মটা জানান: কোনো কথায় বুদ্ধিসম্পন্ন আর বুদ্ধিহীন একসঙ্গে এলে শব্দ বাছাইয়ে বুদ্ধিসম্পন্নকেই আগে রাখা হয়। কুরতুবীও একই কথা বলেন, সঙ্গে কারণটাও দেন: আল্লাহর সম্বোধন তো মানুষের প্রতি, ইবাদতের দায়ও তারই, তাই সর্বনামে সে-ই আগে আসে। এরপর কুরতুবী ব্যাকরণ থেকে একটা দলিল দাঁড় করান। এত ভিন্ন ভিন্ন প্রাণীর বেলায় একই চলা শব্দটা ইশারা করে, একজন স্রষ্টা আছেন, এটা প্রতিষ্ঠিত সত্য। নিজ ইচ্ছায় বেছে নেন এমন কোনো স্রষ্টা না থাকলে এরা একটুও আলাদা হতো না, সবাই হতো এক জাতের।"
          }
        ]
      },
      {
        "h": {
          "en": "One Source, Countless Forms",
          "bn": "এক উৎস, অজস্র রূপ"
        },
        "p": [
          {
            "en": "Now the whole point of the sorting comes clear. Ibn Kathir reads the verse as a display of Allah's complete power and vast dominion: He creates the many kinds of animals, differing in their shapes and colours and in their ways of moving and resting, all from a single kind of water. As-Saʿdī draws the same conclusion more sharply, that their differing, while the origin is one, proves the efficacy of Allah's will and the reach of His power. One source, and out of it a variety that no mind could have foreseen.",
            "bn": "এবার বোঝা যায়, এই ভাগ করে দেখানোর আসল উদ্দেশ্য কী। ইবন কাসীরের মতে আয়াতটি আল্লাহর পূর্ণ কুদরত আর বিশাল রাজত্বের নিদর্শন: তিনি নানা জাতের প্রাণী সৃষ্টি করেন, আকারে, রঙে, চলাফেরা আর থেমে থাকার ধরনে তারা কত আলাদা, অথচ সবই এক রকম পানি থেকে। সা'দী একই সিদ্ধান্তে পৌঁছান আরও জোর দিয়ে: মূল এক হওয়া সত্ত্বেও এদের এই ভিন্নতা প্রমাণ করে, আল্লাহর ইচ্ছা কার্যকর আর তাঁর কুদরত সর্বব্যাপী। উৎস একটাই, অথচ তা থেকে এমন বৈচিত্র্য, যা কোনো মন আগে কল্পনাও করতে পারত না।"
          },
          {
            "en": "As-Saʿdī sets a picture from the earth beside it: the rain falls as one water, the soil is one mother, and yet the offspring it raises differ in kind and in quality — as another verse says of neighbouring plots watered by one water, some made better than others in taste (13:4). Al-Qurtubi reads the animals the same way, as a proof that runs from their difference back to the free Maker behind them. The variety is not noise. It is the fingerprint of a will that chose each thing.",
            "bn": "সা'দী এর পাশে মাটির একটা ছবি রাখেন: বৃষ্টি নামে একই পানি হয়ে, মাটিও একই মা, তবু সেই মাটিতে যা জন্মায় তা জাতে আর গুণে আলাদা। আরেক আয়াতও তো বলে, পাশাপাশি জমি একই পানিতে সেচ পায়, অথচ স্বাদে একটিকে অন্যটির চেয়ে উত্তম করা হয় (১৩:৪)। কুরতুবী প্রাণীদেরও এভাবেই দেখেন: এদের ভিন্নতা থেকে প্রমাণ পৌঁছে যায় পেছনের সেই স্রষ্টার কাছে, যিনি নিজ ইচ্ছায় বেছে নেন। এই বৈচিত্র্য এলোমেলো নয়। এ এমন এক ইচ্ছার আঙুলের ছাপ, যা প্রতিটি জিনিস বেছে বেছে গড়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Wills, He Creates",
          "bn": "যা চান, তাই গড়েন"
        },
        "p": [
          {
            "en": "The verse closes on its own point: yakhluqu-llāhu mā yashā', Allah creates what He wills; inna-llāha ʿalā kulli shay'in qadīr, indeed Allah is able over all things. Ibn Kathir ties the two clauses together — He creates what He wills by His power, for what He wills comes to be and what He does not will does not come to be — and this, he says, is why the verse ends on His being able over everything. The catalogue of gaits was never the destination; this naming of the will was.",
            "bn": "আয়াতের শেষে আসে তার আসল কথা: ইয়াখলুকুল্লাহু মা ইয়াশা, আল্লাহ যা চান তাই সৃষ্টি করেন; ইন্নাল্লাহা আলা কুল্লি শাইয়িন কাদীর, নিশ্চয়ই আল্লাহ সবকিছুর উপর ক্ষমতাবান। ইবন কাসীর দুই অংশকে এক সূত্রে বাঁধেন: তিনি নিজ কুদরতে যা চান তাই সৃষ্টি করেন, কারণ তিনি যা চান তা হয়, যা চান না তা হয় না। তাঁর মতে এ জন্যই আয়াত শেষ হয়েছে সবকিছুর উপর তাঁর ক্ষমতার কথা বলে। চলার ধরনের তালিকা কখনো লক্ষ্য ছিল না; লক্ষ্য ছিল তাঁর ইচ্ছার এই ঘোষণা।"
          },
          {
            "en": "This is where the verse lands on a reader. It asks for no theory of biology, and it is not a coded science lesson to be decoded — it asks for the older, plainer response of a wonder that turns into worship. Let the next creature you pass, a sparrow, an ant, a dog asleep in the sun, stop you for a breath. One water stands behind it, one Maker chose its form, and He who drew such range from so little is able to bring about, in your life and beyond it, whatever He wills.",
            "bn": "এখানেই আয়াত পাঠকের বুকে এসে নামে। এ জীববিজ্ঞানের কোনো তত্ত্ব চায় না, আর এটা কোনো গূঢ় বিজ্ঞানের পাঠও নয় যা খুলে পড়ে দেখাতে হবে। এ চায় সেই পুরোনো, সরল সাড়া, যে বিস্ময় গিয়ে ইবাদতে বদলে যায়। পাশ দিয়ে যাওয়া পরের প্রাণীটা, একটা চড়ুই, একটা পিঁপড়া, রোদে ঘুমানো একটা কুকুর, আপনাকে এক নিশ্বাসের জন্য থামিয়ে দিক। এর পেছনে দাঁড়িয়ে আছে এক পানি, এক স্রষ্টা বেছে নিয়েছেন এর রূপ, আর যিনি এত সামান্য থেকে এত বিস্তার এঁকেছেন, তিনি আপনার জীবনে ও তার বাইরে যা চান তাই আনতে সক্ষম।"
          }
        ]
      }
    ]
  },
  "24:48": {
    "sections": [
      {
        "h": {
          "en": "From Profession to Summons",
          "bn": "দাবি থেকে ডাক পর্যন্ত"
        },
        "p": [
          {
            "en": "The passage turns on two acts of turning. In 24:47 a group say, \"We have believed in Allah and in the Messenger, and we obey,\" then a party of them turns away after that, and the verse closes: those are not believers. Verse 24:48 names the moment where the turning shows itself. When they are called to Allah and His Messenger to judge between them, at once a party of them turns aside. A claim of obedience, made in general, meets its first particular case, and the case is a quarrel that needs a verdict.",
            "bn": "এই অংশটা দাঁড়িয়ে আছে দুটি মুখ ফেরানোর উপর। ২৪:৪৭ আয়াতে একদল বলে, আমরা আল্লাহ ও রাসূলের প্রতি ইমান এনেছি এবং আমরা মেনে চলি। এরপরই তাদের একদল মুখ ফিরিয়ে নেয়, আর আয়াতটি শেষ হয় এই কথায়: তারা মু'মিন নয়। ২৪:৪৮ আয়াত দেখিয়ে দেয়, মুখ ফেরানোটা ঠিক কোন মুহূর্তে ধরা পড়ে। তাদের মাঝে ফয়সালার জন্য যখন আল্লাহ ও তাঁর রাসূলের দিকে ডাকা হয়, তখনই তাদের একদল সরে দাঁড়ায়। আনুগত্যের দাবি এতক্ষণ ছিল সাধারণ কথা। এবার তার সামনে এল প্রথম বাস্তব ঘটনা, আর ঘটনাটা হলো একটা বিবাদ, যার রায় দরকার।"
          },
          {
            "en": "Just before, 24:46 spoke of distinct verses sent down, and of Allah guiding whom He wills to a straight path. So the passage moves from signs made plain, to a profession of faith, to a summons in which the plain signs are applied to one dispute. What 24:48 records is not ignorance. The ruling is available and the judge is present among them. A party of them simply will not come. The next verse, 24:49, shows what the refusal is really about, and 24:50 asks its reason aloud.",
            "bn": "তার একটু আগে ২৪:৪৬ আয়াতে এসেছে সুস্পষ্ট আয়াত নাজিলের কথা, আর এই কথা যে আল্লাহ যাকে চান সরল পথে চালান। তাহলে ধারাটা এমন: প্রথমে স্পষ্ট নিদর্শন, তারপর ইমানের দাবি, তারপর এমন এক ডাক, যেখানে সেই স্পষ্ট নিদর্শন একটা নির্দিষ্ট বিবাদে খাটানো হবে। ২৪:৪৮ আয়াত যা তুলে ধরে, তা অজ্ঞতা নয়। বিধান হাতের কাছেই আছে, বিচারকও তাদের মাঝেই আছেন। তবু তাদের একদল আসবে না, ব্যস। আসল ব্যাপারটা কী, তা খুলে দেয় পরের আয়াত ২৪:৪৯। আর ২৪:৫০ আয়াত কারণটা নিয়ে সরাসরি প্রশ্ন তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Called to the Book",
          "bn": "কিতাবের দিকে আহ্বান"
        },
        "p": [
          {
            "en": "What does it mean to be called to Allah? At-Tabari answers directly: when these hypocrites are called to the Book of Allah and to His Messenger, so that he may judge between them, by the ruling of Allah, in what they had quarrelled over. Al-Muyassar puts the setting in one word, their disputes: they are called, in their quarrels, to what is in the Book of Allah and to His Messenger. Both read the summons as concrete. Two parties are at odds, and the call is to settle it by revelation through the Prophet ﷺ.",
            "bn": "আল্লাহর দিকে ডাকা মানে কী? তাবারী সরাসরি উত্তর দেন। এই মুনাফিকদের যখন আল্লাহর কিতাব ও তাঁর রাসূলের দিকে ডাকা হয়, যাতে তিনি তাদের ঝগড়ার বিষয়ে আল্লাহর বিধান অনুযায়ী তাদের মাঝে ফয়সালা করেন। মুয়াসসার পুরো প্রেক্ষাপটটা ধরে দেয় একটি শব্দে: তাদের বিবাদ। নিজেদের ঝগড়ায় তাদের ডাকা হয় আল্লাহর কিতাবে যা আছে তার দিকে, আর তাঁর রাসূলের দিকে। দুজনের কাছেই ডাকটা বাস্তব একটা ব্যাপার। দুই পক্ষের মধ্যে বিরোধ বেধেছে, আর ডাকা হচ্ছে নবী ﷺ-এর মাধ্যমে ওহির আলোকে তা মিটিয়ে নিতে।"
          },
          {
            "en": "Ibn Kathir widens the frame. For him the call is that they are asked to follow the guidance in what Allah sent down to His Messenger; the dispute is one place where that guidance meets them. As-Sa'di keeps the courtroom in view: when a case arises between them and anyone else, and they are called to the ruling of Allah and His Messenger. Across these readings the call is the same call. It invites a person to let what was revealed decide a matter in which he has something to lose.",
            "bn": "ইবন কাসীর ছবিটা আরও বড় করে দেখেন। তাঁর মতে ডাকটা হলো, আল্লাহ তাঁর রাসূলের উপর যা নাজিল করেছেন, তার হিদায়াত মেনে চলার আহ্বান। বিবাদ সেই হিদায়াতের মুখোমুখি হওয়ার একটা জায়গামাত্র। সা'দী বিচারের দৃশ্যটাই সামনে রাখেন: যখন তাদের আর অন্য কারও মাঝে কোনো মামলা দাঁড়ায়, আর তাদের ডাকা হয় আল্লাহ ও তাঁর রাসূলের ফয়সালার দিকে। ব্যাখ্যাগুলো আলাদা, কিন্তু ডাক একটাই। মানুষকে বলা হচ্ছে, যে ব্যাপারে তার কিছু হারানোর ভয় আছে, সেখানে নাজিল হওয়া বিধানকেই রায় দিতে দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb Kept Singular",
          "bn": "একবচনে রাখা ক্রিয়া"
        },
        "p": [
          {
            "en": "The wording holds a small grammatical point. Two are named, Allah and His Messenger, yet the verb is liyaḥkuma, that he may judge, not the dual liyaḥkumā. Al-Qurtubi explains it: the one meant as judge is the Messenger ﷺ, and Allah is mentioned first to magnify Him and to open the speech. Al-Baghawi glosses the verb the same way in fewer words: that the Messenger may judge between them by the ruling of Allah. The same pairing returns in 24:50, where they fear that Allah and His Messenger will wrong them.",
            "bn": "শব্দচয়নে ব্যাকরণের একটা ছোট কথা আছে। নাম এসেছে দুটি, আল্লাহ ও তাঁর রাসূল। অথচ ক্রিয়াটি লিয়াহকুমা, অর্থাৎ যাতে তিনি ফয়সালা করেন। দ্বিবচনের লিয়াহকুমা নয়। কুরতুবী এর ব্যাখ্যা দেন: বিচারক হিসেবে এখানে উদ্দেশ্য রাসূল ﷺ। আল্লাহর নাম আগে এসেছে তাঁর মর্যাদা বোঝাতে আর কথার সূচনা হিসেবে। বাগাভী আরও কম কথায় একই অর্থ করেন: যাতে রাসূল আল্লাহর বিধান অনুযায়ী তাদের মাঝে ফয়সালা করেন। একই জোড়া আবার এসেছে ২৪:৫০ আয়াতে, যেখানে তারা ভয় পায় যে আল্লাহ ও তাঁর রাসূল তাদের উপর অন্যায় করবেন।"
          },
          {
            "en": "The point is more than grammar. Al-Baghawi's gloss joins the two names into one act: the judge is the Messenger, and the ruling he gives is Allah's. There are not two courts here, one divine and one human, from which a man might choose the softer. To turn aside from the Prophet's ﷺ verdict in this setting is to turn aside from the ruling of Allah that he delivers. That is why the verse can say, without any change of subject, that they were called to Allah and His Messenger.",
            "bn": "কথাটা শুধু ব্যাকরণের নয়। বাগাভীর ব্যাখ্যায় দুটি নাম মিলে যায় একটি কাজে। বিচারক রাসূল, আর তিনি যে রায় দেন, তা আল্লাহর বিধান। এখানে দুটো আলাদা আদালত নেই, একটা আল্লাহর আর একটা মানুষের, যেখান থেকে কেউ নরমটা বেছে নিতে পারে। এই প্রেক্ষাপটে নবী ﷺ-এর রায় থেকে মুখ ফেরানো মানে তাঁর মুখে আসা আল্লাহর বিধান থেকেই মুখ ফেরানো। এ কারণেই আয়াতটি বিষয় না বদলেই বলতে পারে, তাদের ডাকা হয়েছিল আল্লাহ ও তাঁর রাসূলের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "At Once, a Party Turns",
          "bn": "ডাক শুনেই একদল সরে যায়"
        },
        "p": [
          {
            "en": "The verse turns on one small word, used twice. Wa-idhā du'ū: and when they are called. Then, idhā farīqun minhum mu'riḍūn, which the translation used here renders as \"at once a party of them turns aside.\" The second idhā carries the turning straight after the call, with no interval between them. Nothing is said of deliberation, of hearing the case out, of weighing the evidence. The summons is heard, and the turning is simply there. The verse describes a reflex, the kind that shows what a person has decided long before the moment comes.",
            "bn": "আয়াতটি ঘুরে আছে একটি ছোট শব্দের উপর, যা এসেছে দুবার। ওয়া ইযা দুঊ: আর যখন তাদের ডাকা হয়। তারপর ইযা ফারীকুম মিনহুম মু'রিদূন। এখানে ব্যবহৃত অনুবাদ এর অর্থ করেছে: সঙ্গে সঙ্গে তাদের একদল মুখ ফিরিয়ে নেয়। দ্বিতীয় ইযা ডাকের ঠিক পরেই মুখ ফেরানোকে হাজির করে, মাঝে কোনো বিরতি রাখে না। ভেবে দেখা, পুরো মামলা শোনা, প্রমাণ যাচাই করা, এসবের কোনো উল্লেখ নেই। ডাক কানে এসেছে, আর মুখ ফেরানো তৈরি। আয়াতটি এক অভ্যাসের ছবি আঁকে। মুহূর্তটা আসার অনেক আগেই মানুষ কী ঠিক করে রেখেছে, এমন অভ্যাসই তা দেখিয়ে দেয়।"
          },
          {
            "en": "Two further words deserve attention. Farīqun minhum is a party of them, not all of them; the same words stood in 24:47. The verse does not sweep every professed believer into the charge. And where 24:47 used a verb, yatawallā, turns away, this verse ends on mu'riḍūn, a participle: they are ones who turn aside. The first reports something they did. The second reads like a description of where they stand. Al-Muyassar keeps the same shape in prose: a party of them is turning aside, not accepting the ruling of Allah and of His Messenger.",
            "bn": "আরও দুটি শব্দ খেয়াল করার মতো। ফারীকুম মিনহুম মানে তাদের একদল, সবাই নয়। ২৪:৪৭ আয়াতেও এই একই শব্দ ছিল। দাবি যারা করেছে, তাদের সবাইকে আয়াতটি এই অভিযোগে টেনে আনে না। আবার ২৪:৪৭ আয়াতে এসেছিল একটি ক্রিয়া, ইয়াতাওয়াল্লা, অর্থাৎ মুখ ফিরিয়ে নেয়। এ আয়াত শেষ হয়েছে মু'রিদূন দিয়ে, যা কোনো একবারের কাজ নয়, পরিচয় বোঝায়: তারা মুখ ফিরিয়ে থাকা লোক। প্রথমটি জানায় তারা কী করেছে। দ্বিতীয়টি যেন বলে তারা কোথায় দাঁড়িয়ে আছে। মুয়াসসারও গদ্যে এই ধরন রাখে: তাদের একদল মুখ ফিরিয়ে আছে, আল্লাহ ও তাঁর রাসূলের ফয়সালা কবুল করে না।"
          },
          {
            "en": "From what, exactly, do they turn? Al-Baghawi records two answers. They turn from the ruling itself, he says first; and it has been said, from answering the call at all. The first group would come and then reject the verdict; the second would not even present themselves. At-Tabari names what is refused in one phrase: they turn from accepting the truth and from being content with the ruling of the Messenger ﷺ. Al-Muyassar adds the sharpest clause of all. What they refuse, it says, is the truth in which there is no doubt.",
            "bn": "ঠিক কী থেকে তারা মুখ ফেরায়? বাগাভী দুটি উত্তর উল্লেখ করেন। প্রথমে বলেন, ফয়সালা থেকেই। তারপর বলেন, কারও মতে ডাকে সাড়া দেওয়া থেকেই। প্রথম অর্থে তারা আসে, তারপর রায় প্রত্যাখ্যান করে। দ্বিতীয় অর্থে তারা হাজিরই হয় না। কী প্রত্যাখ্যাত হয়, তাবারী তা একটি বাক্যে বলে দেন: তারা মুখ ফেরায় হক কবুল করা থেকে এবং রাসূলুল্লাহ ﷺ-এর ফয়সালায় সন্তুষ্ট থাকা থেকে। মুয়াসসার যোগ করে সবচেয়ে ধারালো কথাটি। তারা যা প্রত্যাখ্যান করে, তা এমন হক, যাতে কোনো সন্দেহ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing the Verdict Already",
          "bn": "রায় আগেই জানা ছিল"
        },
        "p": [
          {
            "en": "Why would anyone flee a just judge? As-Sa'di gives the reason in a clause that reverses what one might expect. They turn aside, he says, because they know that the right is against them, and that the Shari'a rules only by what corresponds to the facts. The refusal is not a doubt about the judge's fairness. It is certainty about it. A man who expects to be wronged at least has a grievance; a man who expects to be judged correctly, and runs, has only his own claim to protect.",
            "bn": "ন্যায়পরায়ণ বিচারকের কাছ থেকে কেউ পালাবে কেন? সা'দী কারণটা এমন এক বাক্যে বলেন, যা আমাদের প্রত্যাশা উল্টে দেয়। তারা মুখ ফেরায়, কারণ তারা জানে হক তাদের বিপক্ষে, আর শরীয়ত কেবল বাস্তবে যা ঘটেছে, তার সঙ্গে মিলিয়েই ফয়সালা করে। কাজেই এই অস্বীকার বিচারকের ন্যায্যতা নিয়ে সন্দেহ থেকে আসেনি। এসেছে সেই ন্যায্যতা সম্পর্কে নিশ্চিত জ্ঞান থেকে। যে ভাবে তার উপর অন্যায় হবে, তার অন্তত একটা নালিশ থাকে। কিন্তু যে জানে তার বিচার ঠিকঠাকই হবে, তবু পালায়, তার রক্ষা করার মতো আছে শুধু নিজের দাবিটুকু।"
          },
          {
            "en": "As-Sa'di also says what such people wanted instead. They want the rulings of the Jahiliyya, he writes, and prefer rules not drawn from the Shari'a to its rulings. Ibn Kathir names a second motive beside knowledge. When they are asked to follow the guidance, he says, they turn from it and hold themselves too proud to follow it. Knowledge of one's guilt and pride in one's own judgement are not rival explanations here. Each commentator names a different root of the same refusal, one in the mind and one in the self.",
            "bn": "এমন লোকেরা এর বদলে কী চায়, সা'দী তাও বলেন। তারা চায় জাহিলিয়াতের বিধান, আর শরীয়তের বিধানের চেয়ে শরীয়তের বাইরের নিয়মকে বেশি পছন্দ করে। ইবন কাসীর জ্ঞানের পাশাপাশি দ্বিতীয় আরেকটি কারণ বলেন। হিদায়াত মানতে বলা হলে তারা তা থেকে মুখ ফেরায়, আর মনে মনে নিজেদের এত বড় ভাবে যে তা মেনে চলতে রাজি হয় না। নিজের দোষ জানা আর নিজের বিচারবুদ্ধি নিয়ে অহংকার, এখানে এ দুটো পরস্পরবিরোধী ব্যাখ্যা নয়। একই অস্বীকারের দুটি আলাদা শিকড় দুজন তাফসীরকার দেখান, একটা বুদ্ধিতে, অন্যটা নফসে।"
          },
          {
            "en": "The following verse bears this out from the other side. \"But if the right is theirs, they come to him in prompt obedience\" (24:49). Ibn Kathir's abridged commentary on the passage draws the conclusion: such a man's acceptance at the beginning was never because he believed the ruling to be true, but because it happened to agree with his desire. So the same person who flees in 24:48 can be seen hurrying forward in 24:49. What decides his direction is not the judge but the expected outcome.",
            "bn": "পরের আয়াত উল্টো দিক থেকে কথাটা প্রমাণ করে: কিন্তু হক যদি তাদের পক্ষে থাকে, তারা বিনীত হয়ে তাঁর কাছে ছুটে আসে (২৪:৪৯)। এই অংশের উপর ইবন কাসীরের সংক্ষিপ্ত তাফসীর সিদ্ধান্ত টানে এভাবে: শুরুতে এমন লোকের মেনে নেওয়াটা কখনোই এ জন্য ছিল না যে সে ফয়সালাকে সত্য বলে বিশ্বাস করত। ছিল এ জন্য যে তা ঘটনাক্রমে তার মনের চাওয়ার সঙ্গে মিলে গিয়েছিল। তাই যে লোক ২৪:৪৮ আয়াতে পালায়, তাকেই ২৪:৪৯ আয়াতে ছুটে আসতে দেখা যায়। তার পথ ঠিক করে দেয় বিচারক নয়, বরং রায় কোন দিকে যাবে, সেই অনুমান।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Pattern in an-Nisa'",
          "bn": "সূরা নিসায় একই ছাঁচ"
        },
        "p": [
          {
            "en": "Ibn Kathir sets this verse beside two others. This is like His saying, he writes, and quotes 4:60 and 4:61. The first describes those who claim to have believed in what was revealed to the Prophet ﷺ and what was revealed before him: \"They wish to refer legislation to ṭāghūt, while they were commanded to reject it.\" The second gives the scene of the summons: \"And when it is said to them, 'Come to what Allah has revealed and to the Messenger,' you see the hypocrites turning away from you in aversion.\"",
            "bn": "ইবন কাসীর এ আয়াতের পাশে আরও দুটি আয়াত রাখেন। তিনি লেখেন, এটা আল্লাহর ঐ বাণীর মতো, তারপর উদ্ধৃত করেন ৪:৬০ ও ৪:৬১। প্রথম আয়াতে আছে তাদের কথা, যারা দাবি করে, নবী ﷺ-এর উপর যা নাজিল হয়েছে আর তাঁর আগে যা নাজিল হয়েছে, তার উপর তারা ইমান এনেছে। অথচ তারা বিচার নিয়ে যেতে চায় তাগূতের কাছে, যদিও তাকে অস্বীকার করার হুকুম তাদের দেওয়া হয়েছিল। দ্বিতীয় আয়াত ডাকের দৃশ্যটা দেখায়: যখন তাদেরকে বলা হয়- তোমরা আল্লাহর অবতীর্ণ কিতাবের এবং রসূলের দিকে এসো, তখন তুমি ঐ মুনাফিকদেরকে দেখবে, তারা তোমা হতে ঘৃণা ভরে মুখ ফিরিয়ে নিচ্ছে।"
          },
          {
            "en": "Set side by side, the two passages share their parts. Each begins with a claim of faith: yaz'umūna annahum āmanū in an-Nisa', āmannā in an-Nur. Each has a summons, to what Allah revealed and to the Messenger. Each ends in a turning, yaṣuddūna there and mu'riḍūn here. The comparison is Ibn Kathir's, and it shows that 24:48 is not an isolated remark. The Qur'an draws this figure in more than one surah: a profession of faith that holds until a verdict comes into view.",
            "bn": "দুটি অংশ পাশাপাশি রাখলে দেখা যায়, গঠন একই। দুটোরই শুরু ইমানের দাবি দিয়ে: সূরা নিসায় ইয়াযউমূনা আন্নাহুম আমানূ, অর্থাৎ তারা দাবি করে যে ইমান এনেছে, আর সূরা নূরে আমান্না, আমরা ইমান এনেছি। দুটোতেই আছে আল্লাহর নাজিল করা বিধান ও রাসূলের দিকে ডাক। দুটোরই শেষ মুখ ফেরানোয়, সেখানে ইয়াসুদ্দূনা, এখানে মু'রিদূন। তুলনাটা ইবন কাসীরের। এ থেকে বোঝা যায়, ২৪:৪৮ আয়াত কোনো বিচ্ছিন্ন মন্তব্য নয়। কুরআন একাধিক সূরায় এই ছবি আঁকে: এমন ইমানের দাবি, যা টিকে থাকে ঠিক ততক্ষণ, যতক্ষণ রায়ের প্রশ্ন সামনে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Without a Chain",
          "bn": "সনদহীন বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays an occasion for the verse, introducing it with the words \"at-Tabari and others said\". In it the verse is tied to a hypocrite named Bishr and a dispute over land with a Jewish man, who wished to take the case to the Prophet ﷺ. Al-Qurtubi gives no chain of narrators for this report and no grading of it. It is mentioned here so that the reader knows it exists, not as a fact about the verse on which anything can be built.",
            "bn": "কুরতুবী এ আয়াতের একটি শানে নুযূল উল্লেখ করেন, শুরুতে বলেন: তাবারী ও অন্যরা বলেছেন। সেই বর্ণনায় আয়াতটিকে জুড়ে দেওয়া হয়েছে বিশর নামের এক মুনাফিকের সঙ্গে, এক ইহুদি লোকের সঙ্গে জমি নিয়ে যার বিরোধ ছিল। ইহুদি লোকটি মামলাটা নবী ﷺ-এর কাছে নিতে চেয়েছিল। কুরতুবী এ বর্ণনার কোনো সনদ দেন না, কোনো মানও বলেন না। পাঠক যেন জানেন এমন একটা বর্ণনা আছে, শুধু সেজন্যই এখানে এর উল্লেখ। আয়াত সম্পর্কে এমন কোনো তথ্য হিসেবে নয়, যার উপর কিছু দাঁড় করানো যায়।"
          },
          {
            "en": "He then adds a second report, introduced with \"it has been said\" and credited to al-Mawardi, which names a different man and a dispute over water and land with 'Ali ibn Abi Talib (RA). This one too comes with no chain and no grading. The two reports disagree about whom the verse concerns, and neither can be checked from what was read for this verse. So nothing in this article rests on either. The verse itself names no one. It describes a kind of conduct, and leaves the names unspoken.",
            "bn": "এরপর তিনি দ্বিতীয় একটি বর্ণনা যোগ করেন, শুরু করেন 'বলা হয়েছে' কথাটি দিয়ে, আর উৎস হিসেবে মাওয়ার্দীর নাম বলেন। সেখানে নাম এসেছে অন্য এক লোকের, আর বিরোধ ছিল আলী ইবন আবী তালিব (রাঃ)-এর সঙ্গে পানি ও জমি নিয়ে। এরও কোনো সনদ নেই, কোনো মানও বলা হয়নি। আয়াতটি কাকে নিয়ে, এ প্রশ্নে দুই বর্ণনা একমত নয়। আর এ আয়াতের জন্য যা পড়া হয়েছে, তা দিয়ে কোনোটাই যাচাই করা যায় না। তাই এ আলোচনার কিছুই এ দুটির উপর দাঁড়িয়ে নেই। আয়াত নিজে কারও নাম নেয় না। এক ধরনের আচরণের বর্ণনা দেয়, নামগুলো অনুচ্চারিত রাখে।"
          },
          {
            "en": "Ibn Kathir, in his Arabic commentary, also relays from at-Tabarani a narration through al-Hasan from Samura, raised to the Prophet ﷺ, on the subject of a person summoned to an authority who does not answer. He gives it no grading there, and it was not confirmed in a hadith collection for this verse, so its wording is not quoted here. None of the commentaries read for this verse attaches a sound, graded hadith to it. A related report from al-Hasan is taken up in the article on 24:50.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে তাবারানী থেকে আরেকটি বর্ণনাও আনেন, হাসানের সূত্রে সামুরা থেকে, যা নবী ﷺ পর্যন্ত পৌঁছানো হয়েছে। বিষয়টা এমন লোক, যাকে কর্তৃপক্ষের কাছে ডাকা হয়, অথচ সে সাড়া দেয় না। ইবন কাসীর সেখানে এর কোনো মান বলেন না। আর এ আয়াতের জন্য কোনো হাদীস সংকলনে এটি যাচাই করা যায়নি। তাই এর শব্দ এখানে উদ্ধৃত করা হলো না। এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো সহীহ, মান-নির্ধারিত হাদীস জুড়ে দেয়নি। হাসানের কাছ থেকে আসা কাছাকাছি একটি বর্ণনার আলোচনা আছে ২৪:৫০ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Test Turned Inward",
          "bn": "নিজের দিকে ফেরানো পরীক্ষা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a party among the hypocrites of the Prophet's ﷺ own time, who professed faith and then would not come to his judgment. It licenses nothing against any living person or community, and it names no group of today. It gives no one the right to call a neighbour a hypocrite, or to read a heart from a single dispute. As-Sa'di's words about preferring other rules describe those men as he understood them. They are not a verdict to pass on anyone now.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে নবী ﷺ-এর নিজের যুগের মুনাফিকদের একটি দলকে, যারা মুখে ইমানের দাবি করেছিল, অথচ তাঁর ফয়সালার কাছে আসতে রাজি হয়নি। বর্তমানের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না, আজকের কোনো দলের নামও নেয় না। প্রতিবেশীকে মুনাফিক বলার অধিকার এটা কাউকে দেয় না। একটি বিবাদ দেখে কারও অন্তরের বিচার করার অধিকারও দেয় না। শরীয়তের বাইরের নিয়ম পছন্দ করার যে কথা সা'দী বলেছেন, তা ঐ লোকদের বর্ণনা, যেমনটা তিনি বুঝেছেন। আজ কারও উপর রায় দেওয়ার জন্য সে কথা নয়।"
          },
          {
            "en": "What the verse does leave for every reader is a question. Most people meet Allah's ruling, in the end, through ordinary disputes: a share of an inheritance, a debt, a boundary, a promise made in trade. It is easy to honour the ruling in general and to look for another door when it reaches one's own purse. The verse asks where a professed obedience stops, and it points to the place to look: the moment a just verdict might cost something.",
            "bn": "তবে প্রত্যেক পাঠকের জন্য আয়াতটি একটা প্রশ্ন রেখে যায়। বেশির ভাগ মানুষ আল্লাহর বিধানের মুখোমুখি হয় খুব সাধারণ বিবাদে। মিরাসের ভাগ, কোনো দেনা, জমির সীমানা, ব্যবসায় দেওয়া কোনো কথা। সাধারণভাবে বিধানের সম্মান করা সহজ। কিন্তু যখন তা নিজের পকেটে হাত দেয়, তখন অন্য দরজা খোঁজাও সহজ। আয়াতটি জিজ্ঞেস করে, মুখে বলা আনুগত্য কোথায় গিয়ে থেমে যায়। আর কোথায় খুঁজতে হবে, তাও দেখিয়ে দেয়: সেই মুহূর্তে, যখন ন্যায্য রায়ের জন্য কিছু ছাড়তে হতে পারে।"
          },
          {
            "en": "The answer to 24:48 comes three verses later. Verse 24:51 repeats its wording almost exactly, when they are called to Allah and His Messenger to judge between them, and gives the other response: \"We hear and we obey. And those are the successful.\" The summons is the same in both verses, and so is the judge. What differs is only what the heart does when it hears the call. That is the whole distance between turning aside and success.",
            "bn": "২৪:৪৮ আয়াতের জবাব আসে তিনটি আয়াত পরে। ২৪:৫১ আয়াত প্রায় হুবহু একই কথা ফিরিয়ে আনে: যখন তাদের মাঝে ফয়সালার জন্য আল্লাহ ও তাঁর রাসূলের দিকে ডাকা হয়। তারপর দেয় অন্য উত্তরটি: আমরা শুনলাম ও মেনে নিলাম, আর তারাই সফলকাম। দুই আয়াতে ডাক একই, বিচারকও একই। তফাত শুধু এক জায়গায়, ডাক শুনে অন্তর কী করে। মুখ ফিরিয়ে নেওয়া আর সফলতার মাঝে পুরো দূরত্বটা এটুকুই।"
          }
        ]
      }
    ]
  },
  "24:50": {
    "sections": [
      {
        "h": {
          "en": "A Summons They Refuse",
          "bn": "যে ডাক তারা এড়িয়ে যায়"
        },
        "p": [
          {
            "en": "The verses just before this one draw a portrait. In 24:47 a group say with their tongues, \"We have believed in Allah and in the Messenger, and we obey,\" and then a party of them turns away. Ibn Kathir's abridged commentary reads this as people whose deeds contradict their words: they say that which they do not do. Then 24:48 sharpens it — when they are called to Allah and His Messenger to judge between them, at once a party of them turns aside in refusal. The loud claim of faith and the quiet flight from judgment sit side by side.",
            "bn": "এই আয়াতের ঠিক আগের আয়াতগুলো একটা ছবি আঁকে। ২৪:৪৭ আয়াতে একদল মুখে বলে, আমরা আল্লাহ ও রাসূলের প্রতি ইমান আনলাম, মেনেও নিলাম। তারপর তাদেরই একদল মুখ ফিরিয়ে নেয়। ইবন কাসীরের সংক্ষিপ্ত তাফসীর একে পড়ে এভাবে: এদের কাজ তাদের কথার উল্টো, মুখে যা বলে কাজে তা করে না। তারপর ২৪:৪৮ আয়াত কথাটা আরও ধারালো করে। তাদের মাঝে ফয়সালার জন্য আল্লাহ ও তাঁর রাসূলের দিকে ডাকা হলে তাদের একদল তখনই মুখ ফিরিয়ে নেয়। ইমানের জোরালো দাবি আর ফয়সালা থেকে চুপচাপ পালানো, দুটো পাশাপাশি বসে থাকে।"
          },
          {
            "en": "What exposes them is 24:49: \"But if the right is theirs, they come to him in prompt obedience.\" Ibn Kathir explains that when the ruling will fall in their favour they come willingly and listen and obey; but if it will go against a man, he turns away and would rather be judged by someone other than the Prophet ﷺ, so that his false claim might prevail. His eagerness was never a love of the truth. It was that the truth, for the moment, matched what he wanted. The instant it stopped matching, he was gone.",
            "bn": "তাদের আসল চেহারা ফাঁস করে দেয় ২৪:৪৯ আয়াত: কিন্তু হক যদি তাদের পক্ষে থাকে, তবে তারা বিনীতভাবে ছুটে আসে। ইবন কাসীর বলেন, রায় যখন তাদের পক্ষে যাবে, তখন তারা খুশিমনে এসে শোনে ও মানে। কিন্তু রায় বিপক্ষে গেলে লোকটি মুখ ফিরিয়ে নেয়, চায় নবী ﷺ ছাড়া অন্য কারও কাছে বিচার হোক, যাতে তার মিথ্যা দাবি টিকে যায়। তার আগ্রহ কখনো হকের প্রতি ভালোবাসা ছিল না। আসলে তখনকার মতো হকটা তার চাওয়ার সঙ্গে মিলে গিয়েছিল, এই যা। যেই মেলা বন্ধ হলো, সে সরে পড়ল।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Questions, One Answer",
          "bn": "তিন প্রশ্ন, এক জবাব"
        },
        "p": [
          {
            "en": "The three questions run in a line: is there a disease in their hearts, or have they doubted, or do they fear that Allah and His Messenger will wrong them? Al-Baghawi calls this an interrogative of blame and rebuke, meaning in effect that they are indeed like that. Al-Qurtubi says the question form is chosen here because it is harsher in reproach and more eloquent in blame than a flat statement would be. To ask \"is there a sickness in here?\" of a man whose sickness is already plain is to make him stand exposed under his own excuse.",
            "bn": "তিনটি প্রশ্ন আসে একটানা: তাদের অন্তরে কি রোগ আছে, নাকি তারা সন্দেহে পড়েছে, নাকি তারা ভয় পায় যে আল্লাহ ও তাঁর রাসূল তাদের প্রতি অন্যায় করবেন? বাগাভী বলেন, এ প্রশ্ন দোষারোপ আর ভর্ৎসনার; আসল কথা হলো, তারা সত্যিই এমন। কুরতুবী বলেন, সরাসরি বলে দেওয়ার চেয়ে প্রশ্ন করে বলা তিরস্কারে বেশি কঠোর, নিন্দায় বেশি জোরালো, তাই এখানে প্রশ্নের ধরন বেছে নেওয়া হয়েছে। যার রোগ আগেই স্পষ্ট, তাকে ‘ভেতরে কি কোনো রোগ আছে?’ জিজ্ঞেস করা মানে অজুহাতের আড়ালে দাঁড়ানো লোকটিকে সবার সামনে উন্মুক্ত করে দেওয়া।"
          },
          {
            "en": "Then the verse turns on its heel: \"Rather, it is they who are the wrongdoers.\" Al-Muyassar reads the movement plainly — is the cause the disease of hypocrisy, or a doubt about the Prophet's ﷺ standing, or a fear that the ruling would be unjust? No; they do not fear any injustice at all; the real cause is that they themselves are the wrongdoers. So the three questions are not three separate charges to be weighed and totalled. They are three doors the verse opens and shuts in turn, until only one door is left standing open: the fault lies in them.",
            "bn": "তারপর আয়াত হঠাৎ মোড় ঘোরায়: বরং তারাই অন্যায়কারী। মুয়াসসার এই মোড়টা সহজ করে বুঝিয়ে দেয়। কারণটা কী? মুনাফিকির রোগ, নাকি নবী ﷺ-এর মর্যাদা নিয়ে সন্দেহ, নাকি রায়ে অবিচারের ভয়? না, কোনো অবিচারের ভয় তারা আদৌ করে না। আসল কারণ, তারা নিজেরাই অন্যায়কারী। তাই তিনটি প্রশ্ন এমন তিনটি আলাদা অভিযোগ নয়, যা ওজন করে যোগফল টানতে হবে। এ যেন তিনটি দরজা, আয়াত একটা একটা করে খোলে আর বন্ধ করে, শেষে খোলা থাকে কেবল একটি: দোষ তাদের নিজেদেরই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sickness in the Heart",
          "bn": "অন্তরের ভেতরের রোগ"
        },
        "p": [
          {
            "en": "As-Sa'di takes the first word, maraḍ, as an ailment that has driven the heart out of its health and stripped it of its sense, until it is like a sick body that turns away from what would heal it and reaches for what harms it. That is the exact shape of the refusal in the verses before: a healthy heart runs toward a just ruling, and this heart runs from it. Ibn Kathir, in his Arabic commentary, lists the same as the first of the possibilities — a disease fixed in the heart and clinging to it.",
            "bn": "সা’দী প্রথম শব্দ ‘রোগ’-কে বোঝেন এমন এক অসুখ হিসেবে, যা অন্তরকে সুস্থতা থেকে সরিয়ে দিয়েছে, তার বোধ কেড়ে নিয়েছে। ফলে অন্তরটা হয়ে যায় রোগা শরীরের মতো: যা তাকে সারিয়ে তুলত তা থেকে মুখ ফেরায়, আর যা ক্ষতি করে তার দিকে হাত বাড়ায়। আগের আয়াতগুলোর মুখ ফেরানো ঠিক এই রকমই। সুস্থ অন্তর ন্যায্য রায়ের দিকে ছুটে যায়, আর এই অন্তর তা থেকে পালায়। ইবন কাসীরও তাঁর আরবি তাফসীরে প্রথম সম্ভাবনা হিসেবে এটাই রাখেন: অন্তরে গেঁথে বসা, লেগে থাকা এক রোগ।"
          },
          {
            "en": "Al-Muyassar puts a name to the disease: the disease of hypocrisy. Naming it matters, because a hypocrite is not, in this verse's setting, a stranger outside the community. He is the very man who said \"we believe and obey\" in 24:47 and then would not stand before the ruling in 24:48. The sickness is not unbelief shouted in the open. It is a faith professed with the tongue that cannot survive its first real contact with a verdict it does not like. As-Sa'di draws the rule out of the whole passage: faith is not bare words until action is joined to it.",
            "bn": "মুয়াসসার রোগটির নাম বলে দেয়: মুনাফিকির রোগ। নামটা গুরুত্বপূর্ণ, কারণ এই আয়াতের প্রেক্ষাপটে মুনাফিক সমাজের বাইরের কোনো অচেনা লোক নয়। সে সেই লোকই, যে ২৪:৪৭ আয়াতে বলেছিল ‘আমরা ইমান আনলাম, মেনে নিলাম’, তারপর ২৪:৪৮ আয়াতে রায়ের সামনে দাঁড়াতে রাজি হলো না। এ রোগ প্রকাশ্যে চিৎকার করে বলা অবিশ্বাস নয়। এ হলো শুধু মুখে দাবি করা ইমান, যা অপছন্দের রায়ের সঙ্গে প্রথম আসল মুখোমুখিতেই ভেঙে পড়ে। সা’দী পুরো অংশ থেকে নিয়মটা বের করে আনেন: আমল যোগ না হলে নিছক মুখের কথায় ইমান হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Have They Doubted",
          "bn": "নাকি তারা সন্দেহে পড়েছে"
        },
        "p": [
          {
            "en": "At-Tabari reads am irtābū as a doubt in the Messenger's being God's Messenger, a doubt over his prophethood that holds them back from answering his ruling and being content with it. Al-Qurtubi glosses the earlier word maraḍ itself as doubt and misgiving, and irtābū as a doubt that has arisen in his prophethood and his justice. So the second question reaches deeper than the first. It is no longer a hidden sickness but an actual wavering: is he who judges truly sent by God, and is his ruling truly fair?",
            "bn": "তাবারীর মতে ‘আম ইরতাবূ’ মানে রাসূল যে সত্যিই আল্লাহর রাসূল, সে ব্যাপারে সন্দেহ। নবুয়ত নিয়ে এই সন্দেহই তাদের তাঁর রায়ে সাড়া দিতে আর তাতে সন্তুষ্ট থাকতে দেয় না। কুরতুবী আগের শব্দ ‘রোগ’-কেই ব্যাখ্যা করেন সন্দেহ ও দ্বিধা বলে, আর তাঁর মতে ‘ইরতাবূ’ মানে তাঁর নবুয়ত ও ন্যায়বিচার নিয়ে মনে জাগা সন্দেহ। তাই দ্বিতীয় প্রশ্নটা প্রথমটার চেয়ে গভীরে যায়। এটা আর লুকানো রোগ নয়, সরাসরি দোটানা: যিনি বিচার করছেন, তিনি কি সত্যিই আল্লাহর পাঠানো? তাঁর রায় কি সত্যিই ন্যায্য?"
          },
          {
            "en": "As-Sa'di adds the inner motion. They doubted, he says, and their hearts grew anxious and unsettled about the ruling of Allah and His Messenger, and they accused it of not judging by the truth. That last verb is the sharp one: the doubt does not stay a private hesitation, it hardens into an accusation aimed at the ruling itself. A heart that will not submit needs a story about why, and the story it reaches for is that the verdict cannot be trusted. Suspecting the judge is lighter to carry than obeying a judgment that crosses your wishes.",
            "bn": "সা’দী ভেতরের নড়াচড়াটুকুও দেখান। তিনি বলেন, তারা সন্দেহ করল, আল্লাহ ও তাঁর রাসূলের রায় নিয়ে তাদের অন্তর অস্থির আর উদ্বিগ্ন হয়ে উঠল, আর তারা রায়কে দোষ দিল যে তা হক অনুযায়ী বিচার করে না। এই শেষ ক্রিয়াটাই সবচেয়ে ধারালো। সন্দেহ আর মনের ভেতরের চুপচাপ দ্বিধা হয়ে থাকে না, শক্ত হয়ে খোদ রায়ের বিরুদ্ধেই অভিযোগ হয়ে দাঁড়ায়। যে অন্তর মাথা নোয়াতে চায় না, তার একটা অজুহাত লাগে। আর হাতের কাছে সবচেয়ে সহজ অজুহাত: এ রায়ে ভরসা করা যায় না। নিজের চাওয়ার উল্টো রায় মেনে নেওয়ার চেয়ে বিচারককে সন্দেহ করা অনেক হালকা বোঝা।"
          }
        ]
      },
      {
        "h": {
          "en": "Fearing an Unjust Verdict",
          "bn": "অন্যায় রায়ের ভয়"
        },
        "p": [
          {
            "en": "The third question is the heaviest: or do they fear that Allah and His Messenger will wrong them? The verb yaḥīf is from ḥayf, to deviate from justice, to lean and so to wrong. Al-Qurtubi glosses it as to deviate in the ruling and do injustice; al-Baghawi, simply, with injustice; as-Sa'di, that He rule against them an unjust, crooked ruling. The fear the verse names is precisely the fear that the divine verdict itself might be bent, that to submit could cost a man more than what is truly his due.",
            "bn": "তৃতীয় প্রশ্নটাই সবচেয়ে ভারী: নাকি তারা ভয় পায় যে আল্লাহ ও তাঁর রাসূল তাদের প্রতি অন্যায় করবেন? ‘ইয়াহীফ’ ক্রিয়াটি এসেছে ‘হাইফ’ থেকে, মানে ন্যায় থেকে সরে যাওয়া, এক দিকে হেলে পড়া, আর এভাবে অন্যায় করা। কুরতুবীর ব্যাখ্যায় এর মানে রায়ে পক্ষপাত করে জুলুম করা; বাগাভী সংক্ষেপে বলেন, জুলুম করা; আর সা’দী বলেন, তাদের বিরুদ্ধে অন্যায়, বাঁকা রায় দেওয়া। আয়াত ঠিক এই ভয়টারই নাম নেয়: খোদ আল্লাহর রায়ই হয়তো বাঁকা হবে, মেনে নিলে হয়তো ন্যায্যভাবে যা দেওয়ার কথা তার চেয়ে বেশি খেসারত দিতে হবে।"
          },
          {
            "en": "At-Tabari pauses on a fine point of the wording. The verse says they fear that Allah and His Messenger will wrong them, yet the meaning, he says, is that the Messenger ﷺ would wrong them, since the ruling in the dispute is his. God's name is placed first out of reverence for God. His evidence is 24:48 itself, which reads \"to judge between them\" with the verb kept singular, liyaḥkuma, not the dual — the Messenger alone is named as judge, though the honour of the phrase begins with God.",
            "bn": "তাবারী শব্দচয়নের একটা সূক্ষ্ম দিকে থামেন। আয়াত বলছে, তারা ভয় পায় আল্লাহ ও তাঁর রাসূল তাদের প্রতি অন্যায় করবেন; কিন্তু তাবারীর মতে আসল অর্থ হলো, রাসূল ﷺ অন্যায় করবেন, কারণ বিবাদের রায় দেওয়ার দায়িত্ব তাঁরই। আল্লাহর নাম আগে এসেছে আল্লাহর প্রতি সম্মান দেখাতে। তাঁর দলিল ২৪:৪৮ আয়াত নিজেই। সেখানে ‘তাদের মাঝে ফয়সালা করার জন্য’ কথায় ক্রিয়াটি একবচনে, দ্বিবচনে নয়। অর্থাৎ বিচারক হিসেবে নাম এসেছে কেবল রাসূলের, যদিও কথার সম্মানের শুরু আল্লাহকে দিয়ে।"
          },
          {
            "en": "To this fear the commentators answer alike. As-Sa'di says the ruling of Allah and His Messenger is the utmost in justice and fairness and accords with wisdom, and he sets beside it the Qur'an's own words, who is better than Allah in judgment for a people who are certain (5:50). Ibn Kathir says Allah and His Messenger are free of the injustice and deviation these men imagine; exalted are they above it. So the fear is not a reasonable caution the verse respects. It is itself the disease, a fear that could only take root in a heart already sick.",
            "bn": "এই ভয়ের জবাবে তাফসীরকারেরা একই কথা বলেন। সা’দী বলেন, আল্লাহ ও তাঁর রাসূলের রায় ন্যায় ও ইনসাফের চূড়ান্ত, হিকমতের সঙ্গেও তা পুরোপুরি মেলে। এর পাশে তিনি রাখেন কুরআনেরই কথা: দৃঢ় বিশ্বাসী সম্প্রদায়ের জন্য বিধান দেওয়ায় আল্লাহর চেয়ে উত্তম আর কে (৫:৫০)? ইবন কাসীর বলেন, এই লোকেরা যে অবিচার আর পক্ষপাতের কল্পনা করছে, আল্লাহ ও তাঁর রাসূল তা থেকে মুক্ত, এসবের অনেক ঊর্ধ্বে। তাই এ ভয় এমন কোনো যুক্তিসংগত সাবধানতা নয়, যাকে আয়াত গুরুত্ব দেয়। এ ভয় নিজেই সেই রোগ; আগে থেকে অসুস্থ অন্তর ছাড়া আর কোথাও এর শিকড় গাড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Occasion Behind It",
          "bn": "যে ঘটনায় নাজিল হলো"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an relates, on the authority of at-Tabari and others, that these verses came down over a particular incident. A hypocrite named Bishr had a dispute with a Jewish man over a piece of land. The Jew proposed taking the matter to the Prophet ﷺ for judgment. Bishr, knowing he was in the wrong and that the Prophet ﷺ would decide the case on its merits and so rule against him, refused, and pressed instead to take it to Ka'b ibn al-Ashraf. On this the verses were revealed. The turning-away of 24:48 has, in this account, a face and a name.",
            "bn": "মাআরিফুল কুরআন তাবারী ও অন্যদের সূত্রে বর্ণনা করে যে এই আয়াতগুলো একটা নির্দিষ্ট ঘটনাকে ঘিরে নাজিল হয়। বিশর নামের এক মুনাফিকের সঙ্গে এক ইহুদির এক টুকরো জমি নিয়ে বিবাদ ছিল। ইহুদি প্রস্তাব দেয়, বিষয়টা নবী ﷺ-এর কাছে ফয়সালার জন্য নেওয়া হোক। বিশর জানত সে অন্যায়ের উপর আছে, আর নবী ﷺ ন্যায্যতার ভিত্তিতে বিচার করে তার বিরুদ্ধেই রায় দেবেন। তাই সে রাজি হলো না, বরং জোর দিল কা’ব ইবন আল-আশরাফের কাছে নেওয়ার। এ নিয়েই আয়াতগুলো নাজিল হয়। এই বর্ণনায় ২৪:৪৮ আয়াতের মুখ ফেরানোর একটা চেহারা আছে, একটা নাম আছে।"
          },
          {
            "en": "Ma'arif then draws a careful point from the verse's own wording. To ask \"is there a malady in their hearts?\" is, it says, to set aside firm unbelief and doubt of prophethood as the real cause of Bishr's evasion. Unbelief and doubt are real enough among the hypocrites, but the underlying driver here was plainer and uglier: he knew that a case decided on merit was a case he would lose. Ibn Kathir approaches the same words from another side, holding that whichever of the three it is, it amounts to pure disbelief. The verse carries both the motive and the verdict.",
            "bn": "এরপর মাআরিফ আয়াতের শব্দ থেকেই একটা সূক্ষ্ম কথা বের করে। তার মতে, ‘তাদের অন্তরে কি রোগ?’ এই প্রশ্নের মানে হলো, বিশরের এড়িয়ে যাওয়ার আসল কারণের তালিকা থেকে পাকা অবিশ্বাস আর নবুয়তে সন্দেহকে সরিয়ে রাখা। মুনাফিকদের মধ্যে অবিশ্বাস আর সন্দেহ তো ছিলই, তবে এখানে আসল তাড়নাটা ছিল আরও সাদামাটা, আরও কুৎসিত: সে জানত, ন্যায্যভাবে বিচার হলে মামলায় সে হারবে। ইবন কাসীর একই শব্দগুলো দেখেন অন্য দিক থেকে। তাঁর মতে তিনটির যেটাই হোক, তা নিরেট কুফর। আয়াতে উদ্দেশ্য আর রায়, দুটোই ধরা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Narration Weighed",
          "bn": "একটি বর্ণনা যাচাই"
        },
        "p": [
          {
            "en": "The tafsirs attach a single narration to the verse, and they do not agree on it. Ibn Kathir cites, through Ibn Abi Hatim from al-Hasan, that a man in the right would submit when called to the Prophet ﷺ, while a man bent on wrong would turn away. Then this verse came down, and the Prophet ﷺ said, \"Whoever has something between him and his brother, and is called to one of the Muslims' judges and refuses to answer, is a wrongdoer with no right.\" Ibn Kathir himself grades this narration gharīb and mursal.",
            "bn": "তাফসীরগুলো আয়াতটির সঙ্গে একটিমাত্র বর্ণনা যুক্ত করে, আর সেটি নিয়েও তারা একমত নয়। ইবন কাসীর ইবন আবী হাতিমের সূত্রে হাসান থেকে বর্ণনা করেন: যে হকের উপর থাকত, তাকে নবী ﷺ-এর কাছে ডাকা হলে সে মেনে নিত; আর যার মতলব অন্যায়ের দিকে, সে মুখ ফিরিয়ে নিত। তখন এই আয়াত নাজিল হয়, আর নবী ﷺ বলেন, ‘যার সঙ্গে তার ভাইয়ের কোনো বিবাদ আছে, আর তাকে মুসলিমদের কোনো বিচারকের কাছে ডাকা হলে সে সাড়া দিতে অস্বীকার করে, সে অন্যায়কারী, তার কোনো হক নেই।’ ইবন কাসীর নিজেই বর্ণনাটিকে গরীব ও মুরসাল বলেছেন।"
          },
          {
            "en": "Al-Qurtubi carries the same report from al-Hasan, then records Ibn al-Arabi's verdict on it: this, he says, is a baseless hadith. Ibn al-Arabi then splits the wording. The clause \"he is a wrongdoer\" is sound speech, he grants, while \"he has no right\" does not hold, unless the meaning is that the man stands upon something other than the truth. So no sound, connected hadith is fixed to this verse in the tafsirs read here. There is a mursal report that Ibn Kathir marks weak and Ibn al-Arabi rejects, with only its first half upheld for its meaning.",
            "bn": "কুরতুবীও হাসান থেকে একই বর্ণনা আনেন, তারপর এর উপর ইবনুল আরাবীর রায় উল্লেখ করেন: তাঁর মতে এটি ভিত্তিহীন হাদিস। এরপর ইবনুল আরাবী কথাগুলো ভাগ করে দেখেন। ‘সে অন্যায়কারী’ কথাটা ঠিক, এটুকু তিনি মানেন; কিন্তু ‘তার কোনো হক নেই’ কথাটা টেকে না, যদি না এর অর্থ হয় যে লোকটি হকের বদলে অন্য কিছুর উপর দাঁড়িয়ে আছে। তাই এখানে যে তাফসীরগুলো পড়া হয়েছে, তাতে এ আয়াতের সঙ্গে কোনো সহিহ, অবিচ্ছিন্ন সনদের হাদিস যুক্ত নেই। আছে কেবল একটি মুরসাল বর্ণনা, ইবন কাসীর যাকে দুর্বল বলে চিহ্নিত করেন আর ইবনুল আরাবী প্রত্যাখ্যান করেন; অর্থের দিক থেকে এর শুধু প্রথম অর্ধেকটুকু টিকে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mirror, Not the Label",
          "bn": "আয়না, তকমা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of the hypocrites of that setting who claimed faith and then fled the Prophet's ﷺ judgment, and it names them wrongdoers. It licenses nothing against any living person or community. Bal ulā'ika humu-ẓ-ẓālimūn is a verdict on a described refusal, not a label to hang on anyone whose case has not been heard, and not on a people as a class. Al-Baghawi even turns the wrong inward: they are wrongdoers against themselves, he says, by turning away from the truth. The harm the hypocrite does lands first on his own heart.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত বলছে সেই সময়ের মুনাফিকদের কথা, যারা ইমানের দাবি করেও নবী ﷺ-এর ফয়সালা থেকে পালিয়েছিল। আয়াত তাদেরই অন্যায়কারী বলে। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। ‘বাল উলাইকা হুমুয জালিমূন’ হলো বর্ণিত এক মুখ ফেরানোর উপর রায়। যার কথা এখনো শোনাই হয়নি, তার গায়ে সাঁটার তকমা এটা নয়, কোনো জাতির গায়েও নয়। বাগাভী বরং দোষটাকে ভেতরের দিকে ফেরান: হক থেকে মুখ ফিরিয়ে তারা নিজেদের উপরই অন্যায় করেছে। মুনাফিক যে ক্ষতি করে, তা আগে পড়ে তার নিজের অন্তরেই।"
          },
          {
            "en": "Read this way, the three questions become a mirror, not a weapon. As-Sa'di takes this turn: whoever does not submit to the ruling of Allah and His Messenger shows a disease in his heart and a doubt in his faith; and it is forbidden, he adds, to think ill of the rulings of the Sharī'a or suppose them contrary to justice and wisdom. The verse hands the reader a test to run on himself, not a charge to file against a neighbour. The honest question is where I turn away, and why.",
            "bn": "এভাবে পড়লে তিনটি প্রশ্ন অস্ত্র নয়, আয়না হয়ে ওঠে। সা’দী এই দিকেই মোড় নেন: যে আল্লাহ ও তাঁর রাসূলের রায় মানে না, সে নিজেই দেখিয়ে দেয় তার অন্তরে রোগ আছে, ইমানে সন্দেহ আছে। তিনি আরও বলেন, শরীয়তের বিধান নিয়ে বদগুমান করা, কিংবা সেগুলোকে ন্যায় ও হিকমতের উল্টো ভাবা হারাম। আয়াত পাঠকের হাতে তুলে দেয় নিজেকে যাচাই করার একটা পরীক্ষা, প্রতিবেশীর বিরুদ্ধে দায়ের করার মামলা নয়। আসল প্রশ্নটা হলো: আমি নিজে কোথায় মুখ ফিরিয়ে নিই, আর কেন?"
          },
          {
            "en": "The very next verse holds up the opposite heart. When the believers are called to Allah and His Messenger to judge between them, their only word is \"we hear and we obey,\" and 24:51 seals them as the successful. The difference between the two hearts is not how much each one knows, for both hear the same summons. It is what each does when the ruling crosses his wishes. To submit when the verdict may cost you something is the exact test the hypocrite failed. That surrender, offered before you know which way the ruling will fall, is what real faith looks like.",
            "bn": "ঠিক পরের আয়াতটাই উল্টো অন্তরটাকে সামনে ধরে। মুমিনদের যখন তাদের মাঝে ফয়সালার জন্য আল্লাহ ও তাঁর রাসূলের দিকে ডাকা হয়, তাদের একটাই কথা, ‘আমরা শুনলাম ও মানলাম’, আর ২৪:৫১ আয়াত তাদের সফলকাম বলে সিলমোহর দেয়। দুই অন্তরের পার্থক্য এই নয় যে কে কতটা জানে, কারণ দুজনেই একই ডাক শোনে। পার্থক্য হলো, রায় নিজের চাওয়ার উল্টো গেলে কে কী করে। রায় হয়তো কিছু খেসারত চাইবে জেনেও মেনে নেওয়া, এই তো সেই পরীক্ষা যেখানে মুনাফিক ফেল করেছিল। রায় কোন দিকে যাবে তা জানার আগেই করা এই আত্মসমর্পণই খাঁটি ইমানের চেহারা।"
          }
        ]
      }
    ]
  },
  "24:52": {
    "sections": [
      {
        "h": {
          "en": "Beyond the Single Dispute",
          "bn": "এক বিবাদের গণ্ডি ছাড়িয়ে"
        },
        "p": [
          {
            "en": "Surah an-Nur sets two answers side by side. In 24:47 to 24:50 a party says it believes and obeys, then turns aside when called to Allah and His Messenger for judgement, and comes willingly only when the right is on its side. In 24:51 the believers answer the same call with we hear and we obey. Our verse follows at once: wa-man yuti'i Allaha wa-rasulahu wa-yakhsha Allaha wa-yattaqhi fa-ula'ika humu al-fa'izun, and whoever obeys Allah and His Messenger, fears Allah and keeps wary of Him, it is they who are the winners.",
            "bn": "সূরা আন-নূর দুটি জবাব পাশাপাশি রাখে। ২৪:৪৭ থেকে ২৪:৫০ আয়াতে একদল লোক মুখে বলে, আমরা ঈমান এনেছি, মেনে নিয়েছি। অথচ ফয়সালার জন্য আল্লাহ ও তাঁর রসূলের দিকে ডাকা হলে তারা মুখ ফিরিয়ে নেয়। হক নিজেদের পক্ষে থাকলে তবেই তারা বিনয়ের সঙ্গে ছুটে আসে। ২৪:৫১ আয়াতে মু'মিনরা একই ডাকে সাড়া দেয়: আমরা শুনলাম ও মেনে নিলাম। এর পরপরই আমাদের আয়াত: ওয়া মাঁই ইউতি'ইল্লাহা ওয়া রসূলাহু ওয়া ইয়াখশাল্লাহা ওয়া ইয়াত্তাকহি ফা-উলা'ইকা হুমুল ফা'ইযূন। যে আল্লাহ ও তাঁর রসূলের আনুগত্য করে, আল্লাহকে ভয় করে এবং তাঁর ব্যাপারে সতর্ক থাকে, তারাই সফলকাম।"
          },
          {
            "en": "As-Sa'di names the move the verse makes. Having mentioned the merit of obedience in a ruling specifically, he says, it now mentions its merit in general, in every state. The dispute of the previous verses is one occasion for obedience; this verse takes in all the others. Ibn Kathir, in the abridged English, reads the passage as a contrast between hypocrites whose deeds contradict their words and believers who seek no way apart from the Book of Allah and the Sunnah of His Messenger.",
            "bn": "আয়াতটি কোন দিকে মোড় নেয়, সা'দী তা স্পষ্ট করে বলেন। আগে বিশেষ করে ফয়সালার ক্ষেত্রে আনুগত্যের মর্যাদা এসেছে। এবার সাধারণভাবে, সব অবস্থায় আনুগত্যের মর্যাদা আসছে। আগের আয়াতগুলোর বিবাদ আনুগত্যের একটা উপলক্ষ মাত্র, আর এ আয়াত বাকি সব উপলক্ষকে ধারণ করে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ পুরো অংশটাকে পড়ে দুই দলের তুলনা হিসেবে। একদিকে মুনাফিক, যাদের কাজ তাদের কথার উল্টো। অন্যদিকে মু'মিন, যারা আল্লাহর কিতাব ও তাঁর রসূলের সুন্নাহ ছাড়া অন্য কোনো পথ খোঁজে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whether It Pleases or Pains",
          "bn": "ভালো লাগুক বা না লাগুক"
        },
        "p": [
          {
            "en": "On the core of the first clause the commentators agree: obedience is doing what is commanded and leaving what is forbidden. Ibn Kathir: in what the two of them commanded him, and leaving what they forbade him. The Muyassar: in the command and the prohibition. Al-Qurtubi: in what He commanded and ruled. As-Sa'di adds belief to action. To obey Allah and His Messenger, he says, is to affirm what they report as true and to carry out what they command. Obedience on this account has a side in the heart as well as a side in the limbs.",
            "bn": "প্রথম অংশের মূল কথায় তাফসীরকারেরা একমত: আদেশ পালন করা আর নিষেধ থেকে বিরত থাকা, এটাই আনুগত্য। ইবন কাসীর বলেন, দুজনে তাকে যা আদেশ করেছেন তাতে, আর যা নিষেধ করেছেন তা ছেড়ে দেওয়ায়। মুয়াসসার বলে, আদেশে ও নিষেধে। কুরতুবী বলেন, তিনি যা আদেশ করেছেন ও যে ফয়সালা দিয়েছেন তাতে। সা'দী আমলের সঙ্গে বিশ্বাসকেও যোগ করেন। তাঁর ভাষায়, আল্লাহ ও তাঁর রসূলের আনুগত্য মানে তাঁদের দেওয়া খবরকে সত্য বলে মেনে নেওয়া আর তাঁদের আদেশ পালন করা। তাহলে এ আনুগত্যের একটা দিক অন্তরে, আরেকটা দিক অঙ্গপ্রত্যঙ্গে।"
          },
          {
            "en": "At-Tabari adds a clause aimed squarely at the scene before it. The one who obeys, he says, obeys in what He commanded and forbade, and submits to their ruling both for him and against him: yusallimu li-hukmihima lahu wa-'alayhi. That is the exact reverse of the party in 24:49, who come in prompt obedience only when the right is theirs. Al-Baghawi records from Ibn 'Abbas (RA) a gloss in the same spirit: whoever obeys Allah and His Messenger in what displeased him and in what pleased him, fima sa'ahu wa-sarrahu.",
            "bn": "তাবারী এমন একটি কথা যোগ করেন, যা সরাসরি আগের দৃশ্যের দিকে তাক করা। তাঁর মতে, অনুগত ব্যক্তি আল্লাহর আদেশ ও নিষেধ মেনে চলে, আর তাঁদের দুজনের ফয়সালা তার পক্ষে যাক বা বিপক্ষে, সে তা মাথা পেতে নেয়: ইউসাল্লিমু লি-হুকমিহিমা লাহু ওয়া আলাইহি। ২৪:৪৯ আয়াতের সেই দল ঠিক এর উল্টো। হক তাদের দিকে থাকলে তবেই তারা অনুগত হয়ে ছুটে আসে। বাগাভী ইবন আব্বাস (রাঃ) থেকে একই সুরের একটি ব্যাখ্যা আনেন: যে আল্লাহ ও তাঁর রসূলের আনুগত্য করে, তা তার খারাপ লাগুক কিংবা ভালো লাগুক, ফীমা সা'আহু ওয়া সাররাহু।"
          },
          {
            "en": "So the real test of the first clause is the verdict that goes against me. Anyone accepts a ruling that hands him what he wanted. At-Tabari's for him and against him, and Ibn 'Abbas's displeased and pleased, both locate obedience at the point where it begins to cost. The passage presses the same command a moment later: 24:54 says obey Allah and obey the Messenger, and adds that if you obey him you will be guided.",
            "bn": "তাহলে প্রথম অংশের আসল পরীক্ষা সেই রায়, যা আমার বিপক্ষে যায়। যে ফয়সালা আমার চাওয়া জিনিসটাই হাতে তুলে দেয়, তা মেনে নিতে কারও কষ্ট হয় না। তাবারীর 'পক্ষে বা বিপক্ষে' আর ইবন আব্বাস (রাঃ)-এর 'খারাপ লাগুক বা ভালো লাগুক', দুটো কথাই আনুগত্যকে দাঁড় করায় ঠিক সেই জায়গায়, যেখান থেকে তার দাম দিতে হয়। একটু পরেই ২৪:৫৪ আয়াত একই আদেশ আবার জোর দিয়ে বলে: আল্লাহর আনুগত্য কর, রসূলের আনুগত্য কর। সঙ্গে যোগ করে, তোমরা তাঁর আনুগত্য করলে সঠিক পথ পাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rights Shared and Rights Apart",
          "bn": "যে হক দুজনের, যে হক একজনের"
        },
        "p": [
          {
            "en": "Look at the verbs and what each is joined to. Obedience is joined to Allah and His Messenger together. Fear and wariness are joined to Allah alone: wa-yakhsha Allaha wa-yattaqhi, and the him of yattaqhi is Allah, as at-Tabari's gloss makes plain when he speaks of guarding against the punishment of Allah. As-Sa'di builds a point on this arrangement. The verse, he says, contains the right shared between Allah and His Messenger, which is obedience, an obedience that entails faith, and the right that belongs to Allah alone, which is fear and taqwa.",
            "bn": "ক্রিয়াগুলো কার সঙ্গে জুড়েছে, খেয়াল করুন। আনুগত্য জুড়েছে আল্লাহ ও তাঁর রসূল, দুজনের সঙ্গেই। কিন্তু ভয় আর সতর্কতা জুড়েছে কেবল আল্লাহর সঙ্গে: ওয়া ইয়াখশাল্লাহা ওয়া ইয়াত্তাকহি। ইয়াত্তাকহির 'তাঁকে' বলতে আল্লাহকেই বোঝায়। তাবারী যখন আল্লাহর আযাব থেকে বাঁচার কথা বলেন, তখন সেটা পরিষ্কার হয়ে যায়। এই বিন্যাসের উপর সা'দী একটি কথা দাঁড় করান। তাঁর মতে আয়াতে আছে আল্লাহ ও রসূলের যৌথ হক, অর্থাৎ আনুগত্য, যে আনুগত্য ঈমানকে অপরিহার্য করে। আর আছে কেবল আল্লাহর হক, অর্থাৎ খাশইয়া ও তাকওয়া।"
          },
          {
            "en": "A third right is not named here, he observes: the one that belongs to the Messenger alone, ta'zir and tawqir, supporting and honouring him. He points to Surat al-Fath, where all three are gathered in one verse: li-tu'minu billahi wa-rasulihi wa-tu'azziruhu wa-tuwaqqiruhu wa-tusabbihuhu bukratan wa-asila, that you may believe in Allah and His Messenger, support him, honour him, and glorify Him morning and evening (48:9). Read side by side, the two verses keep the lines clear: obedience is owed to both, fear and taqwa to Allah alone, and support and honour to His Messenger ﷺ.",
            "bn": "তিনি লক্ষ করেন, এখানে তৃতীয় একটি হকের উল্লেখ নেই। সেটা কেবল রসূলের হক: তা'যীর ও তাওকীর, অর্থাৎ তাঁকে সাহায্য করা ও সম্মান করা। এর জন্য তিনি সূরা আল-ফাতহের দিকে ইঙ্গিত করেন, যেখানে এক আয়াতেই তিনটি হক একসঙ্গে এসেছে: লিতু'মিনূ বিল্লাহি ওয়া রসূলিহী ওয়া তু'আযযিরূহু ওয়া তুওয়াক্কিরূহু ওয়া তুসাব্বিহূহু বুকরাতাঁও ওয়া আসীলা। যাতে তোমরা আল্লাহ ও তাঁর রসূলের প্রতি ঈমান আন, তাঁকে সাহায্য কর, সম্মান কর, আর সকাল-সন্ধ্যা আল্লাহর পবিত্রতা ঘোষণা কর (৪৮:৯)। দুটি আয়াত পাশাপাশি পড়লে সীমারেখা পরিষ্কার থাকে। আনুগত্য দুজনেরই প্রাপ্য। খাশইয়া ও তাকওয়া কেবল আল্লাহর। আর সাহায্য ও সম্মান তাঁর রসূল ﷺ-এর।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear That Knows Its Object",
          "bn": "যে ভয় জানে কাকে ভয়"
        },
        "p": [
          {
            "en": "The third word is yakhsha, from khashya. As-Sa'di defines it with care: a fear joined with knowledge, khawfan maqrunan bi-ma'rifa. Its fruit, he says, is that whoever fears leaves what Allah forbade and holds his self back from what it craves. On this account khashya is not a vague dread. It knows whom it fears, and it shows in what a person stops doing.",
            "bn": "তৃতীয় শব্দ ইয়াখশা, এসেছে খাশইয়া থেকে। সা'দী এর সংজ্ঞা দেন যত্ন নিয়ে: এমন ভয়, যার সঙ্গে জ্ঞান জড়িয়ে আছে, খাওফান মাকরূনান বি-মা'রিফা। তাঁর মতে এর ফল হলো, ভয়কারী আল্লাহর নিষিদ্ধ জিনিস ছেড়ে দেয় আর নাফসকে তার কামনার জিনিস থেকে টেনে রাখে। এ ব্যাখ্যায় খাশইয়া কোনো অস্পষ্ট আতঙ্ক নয়। সে জানে কাকে ভয় করছে, আর মানুষ কী কী থেকে বিরত থাকে, তাতেই সে ধরা পড়ে।"
          },
          {
            "en": "At-Tabari gives the fear a target: he fears the consequence of disobeying Allah and is wary of it. The Muyassar says much the same, that he fears the consequences of disobedience. Ibn Kathir and al-Baghawi instead give the fear a direction in time. Ibn Kathir glosses wa-yakhsha Allaha as fearing Him for what has passed of his sins; al-Baghawi has him fear Allah over the sins he has already committed. Here khashya looks backward, at a record that cannot be unwritten, and the next word looks the other way.",
            "bn": "তাবারী এ ভয়ের একটা লক্ষ্য ঠিক করে দেন: সে আল্লাহর নাফরমানির পরিণামকে ভয় করে এবং তা থেকে সাবধান থাকে। মুয়াসসারও প্রায় একই কথা বলে: সে নাফরমানির পরিণামকে ভয় করে। ইবন কাসীর ও বাগাভী অবশ্য ভয়টাকে সময়ের একটা দিকে মুখ করিয়ে দেন। ইবন কাসীর ওয়া ইয়াখশাল্লাহার ব্যাখ্যা করেন এভাবে: অতীতে যেসব গুনাহ হয়ে গেছে, সেগুলোর জন্য আল্লাহকে ভয় করা। বাগাভীর কথায়, যে গুনাহ সে করে ফেলেছে, তার জন্য সে আল্লাহকে ভয় করে। এখানে খাশইয়া তাকায় পেছনে, এমন এক আমলনামার দিকে, যা আর মুছে লেখা যায় না। আর পরের শব্দটা তাকায় উল্টো দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Lies Behind, What Ahead",
          "bn": "পেছনে যা, সামনে যা"
        },
        "p": [
          {
            "en": "Ibn Kathir completes the pair: wa-yattaqhi, and he keeps wary of Him in what is to come, fima yustaqbal. Al-Baghawi says the same in two words, fima ba'dahu, in what comes after. On this reading the two verbs divide one life in two. Khashya faces what is already done, and taqwa faces what has not happened yet. A believer carries both at once: the weight of yesterday, which he cannot change, and the watchfulness over tomorrow, which is still in his hands.",
            "bn": "ইবন কাসীর জোড়াটা পূর্ণ করেন: ওয়া ইয়াত্তাকহি, আর ভবিষ্যতে যা আসবে, তাতে সে তাঁর ব্যাপারে সতর্ক থাকে, ফীমা ইউসতাকবাল। বাগাভী একই কথা বলেন দুই শব্দে, ফীমা বা'দাহু, তার পরে যা আসে তাতে। এ ব্যাখ্যায় দুটি ক্রিয়া একটি জীবনকে দুই ভাগে ভাগ করে দেয়। খাশইয়ার মুখ যা ঘটে গেছে তার দিকে, আর তাকওয়ার মুখ যা এখনো ঘটেনি তার দিকে। মু'মিন দুটোই একসঙ্গে বহন করে। গতকালের বোঝা, যা সে আর বদলাতে পারে না। আর আগামীকালের পাহারা, যা এখনো তার হাতে।"
          },
          {
            "en": "As-Sa'di draws the line by kind rather than by time. Taqwa used on its own, he says, takes in both doing what is commanded and leaving what is forbidden. But when it is paired with birr or with ta'a, obedience, as it is in this verse, it is explained as guarding against Allah's punishment by leaving His acts of disobedience. Since obedience has already been named, taqwa here takes the leaving. At-Tabari puts it differently: he guards against Allah's punishment through his obedience to Him in His command and His prohibition.",
            "bn": "সা'দী রেখাটা টানেন সময় দিয়ে নয়, কাজের ধরন দিয়ে। তাঁর মতে তাকওয়া শব্দটি একা এলে আদেশ পালন ও নিষেধ বর্জন দুটোই এর ভেতরে পড়ে। কিন্তু বির্র বা তা'আত, অর্থাৎ আনুগত্যের সঙ্গে জোড়া বাঁধলে, যেমন এ আয়াতে, তখন এর ব্যাখ্যা হয় আল্লাহর নাফরমানি ছেড়ে দিয়ে তাঁর আযাব থেকে নিজেকে বাঁচানো। আনুগত্যের কথা যেহেতু আগেই এসে গেছে, এখানে তাকওয়ার ভাগে পড়ে বর্জনের দিকটা। তাবারী বলেন একটু অন্যভাবে: আল্লাহর আদেশ ও নিষেধে তাঁর আনুগত্য করে সে তাঁর আযাব থেকে নিজেকে বাঁচায়।"
          },
          {
            "en": "So the four words are divided differently: by time in Ibn Kathir and al-Baghawi, by kind in as-Sa'di, and in at-Tabari around the punishment that obedience wards off. Al-Qurtubi, followed by Ma'arif al-Qur'an, also relays a report about a Roman nobleman who accepted Islam because of this verse, introduced only with Aslam mentioned, with no chain and no grading. It is noted here as a report and nothing in this article rests on it; the reading by past and future stands on Ibn Kathir's and al-Baghawi's own words.",
            "bn": "তাহলে চারটি শব্দের ভাগ একেকজনের কাছে একেক রকম। ইবন কাসীর ও বাগাভীর কাছে সময় দিয়ে, সা'দীর কাছে কাজের ধরন দিয়ে, আর তাবারীর কাছে সেই আযাবকে ঘিরে, যা আনুগত্য ঠেকিয়ে রাখে। কুরতুবী, আর তাঁর সূত্রে মাআরিফুল কুরআন, এ আয়াতের কারণে এক রোমান অভিজাত ব্যক্তির ইসলাম গ্রহণের একটি বিবরণও আনেন। কুরতুবী শুধু 'আসলাম উল্লেখ করেছেন' বলে তা শুরু করেন, কোনো সনদ নেই, কোনো মানের উল্লেখও নেই। এখানে কেবল একটি বর্ণনা হিসেবে তার কথা বলা হলো, এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। অতীত ও ভবিষ্যতের ভাগটা দাঁড়িয়ে আছে ইবন কাসীর ও বাগাভীর নিজেদের কথার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb, Several Sounds",
          "bn": "এক ক্রিয়া, একাধিক উচ্চারণ"
        },
        "p": [
          {
            "en": "The last verb of the condition is recited in several ways, and al-Qurtubi and al-Baghawi both set the readings out. The verb is yattaqi, he guards, with its final ya dropped for the jussive, followed by the pronoun hi, him. Hafs reads wa-yattaqhi, with the qaf silent. Al-Qurtubi explains this as silencing the qaf with the jussive in mind, and cites a poet's line: wa-man yattaq fa-inna Allaha ma'ahu, and whoever is wary, Allah is with him. The other readers give the qaf a kasra, he says, because the jussive is already marked by dropping the final letter.",
            "bn": "শর্তের শেষ ক্রিয়াটি একাধিকভাবে পড়া হয়, আর কুরতুবী ও বাগাভী দুজনেই কিরাআতগুলো সাজিয়ে দেন। মূল ক্রিয়া ইয়াত্তাকী, সে সতর্ক থাকে। জাযমের কারণে এর শেষের ইয়া পড়ে গেছে, তারপর যুক্ত হয়েছে সর্বনাম হি, তাঁকে। হাফস পড়েন ওয়া ইয়াত্তাকহি, কাফে সাকিন দিয়ে। কুরতুবী এর ব্যাখ্যায় বলেন, জাযমের নিয়তে কাফকে সাকিন করা হয়েছে। প্রমাণ হিসেবে তিনি এক কবির পঙ্‌ক্তি আনেন: ওয়া মাঁই ইয়াত্তাক ফা-ইন্নাল্লাহা মা'আহু, যে সতর্ক থাকে, আল্লাহ তার সঙ্গে আছেন। বাকি কারীরা কাফে যের দেন। কুরতুবী বলেন, কারণ শেষ অক্ষরটি ফেলে দিয়েই জাযম হয়ে গেছে।"
          },
          {
            "en": "The ha of the pronoun then takes three shapes. Abu 'Amr and Abu Bakr read it silent: wa-yattaqih. A second group reads its kasra snatched, short and light: al-Qurtubi names Ya'qub, Qalun from Nafi', al-Busti from Abu 'Amr, and Hafs, while al-Baghawi names Abu Ja'far, Ya'qub and Qalun, and says Hafs reads the qaf silent with the ha snatched. The remaining readers give the kasra its full length: wa-yattaqihi. The two lists differ a little in their names, and both are reported here as each gives them.",
            "bn": "এরপর সর্বনামের হা তিনটি রূপ নেয়। আবু আমর ও আবু বকর একে সাকিন পড়েন: ওয়া ইয়াত্তাকিহ। দ্বিতীয় একটি দল এর যেরকে ছোট ও হালকা করে পড়েন, যাকে ইখতিলাস বলে। কুরতুবী এ দলে নাম দেন ইয়াকুব, নাফি' থেকে কালূন, আবু আমর থেকে বুস্তী, আর হাফসের। বাগাভী নাম দেন আবু জা'ফর, ইয়াকুব ও কালূনের, আর বলেন হাফস কাফ সাকিন রেখে হা-কে ইখতিলাস করে পড়েন। বাকি কারীরা যেরকে পুরো টেনে পড়েন: ওয়া ইয়াত্তাকিহী। দুই তালিকার নামে সামান্য ফারাক আছে, তাই প্রত্যেকে যেভাবে দিয়েছেন, এখানে সেভাবেই রাখা হলো।"
          },
          {
            "en": "Al-Baghawi explains Hafs's reading as a usage of the Arabs: when the ya falls away for the jussive, some of them silence the letter before it as well, saying lam ashtar ta'aman, I did not buy food, with the ra silent. Neither commentator attaches a different meaning to any of these readings; what they record is a difference of sound within one word. The text printed above follows Hafs: wa-yattaqhi",
            "bn": "হাফসের কিরাআতকে বাগাভী আরবদের একটি ভাষারীতি দিয়ে ব্যাখ্যা করেন। জাযমের কারণে ইয়া পড়ে গেলে তাদের কেউ কেউ এর আগের অক্ষরটিকেও সাকিন করে দেয়। যেমন তারা বলে লাম আশতার তা'আমান, আমি খাবার কিনিনি, রা-কে সাকিন রেখে। কোনো তাফসীরকারই এসব কিরাআতের সঙ্গে আলাদা কোনো অর্থ জুড়ে দেননি। তাঁরা যা লিপিবদ্ধ করেছেন, তা একটি শব্দের ভেতরে উচ্চারণের পার্থক্য। উপরে ছাপা আয়াতের পাঠ হাফসের, ওয়া ইয়াত্তাকহি।"
          }
        ]
      },
      {
        "h": {
          "en": "Winning Kept for Them",
          "bn": "সাফল্য যাদের জন্য নির্দিষ্ট"
        },
        "p": [
          {
            "en": "Then the promise: fa-ula'ika humu al-fa'izun. As-Sa'di reads it as restriction: winning is confined to them. They are saved from the punishment because they left its causes, and they reach the reward because they did its causes. He then adds a measured qualification. Whoever does not carry their description misses winning in proportion to what he fell short of among these praised qualities. The door is not slammed on the one who falls short; what he loses is measured against what he left undone.",
            "bn": "তারপর প্রতিশ্রুতি: ফা-উলা'ইকা হুমুল ফা'ইযূন। সা'দী এখানে সীমাবদ্ধতা পড়েন: সাফল্য কেবল তাদের জন্যই নির্দিষ্ট। আযাবের কারণগুলো তারা ছেড়ে দিয়েছে বলে আযাব থেকে বেঁচে যায়। আর প্রতিদানের কারণগুলো তারা করেছে বলে প্রতিদানে পৌঁছে যায়। এরপর তিনি একটি মাপা শর্ত জুড়ে দেন। যার মধ্যে তাদের এই গুণ নেই, প্রশংসিত গুণগুলোর মধ্যে সে যতটা পিছিয়ে, ঠিক ততটা সাফল্য তার হাতছাড়া হয়। তাহলে যে পিছিয়ে পড়ে, তার মুখের উপর দরজা বন্ধ হয়ে যায় না। সে কতটা হারাবে, তা মাপা হয় সে কতটা বাকি রেখেছে তা দিয়ে।"
          },
          {
            "en": "What is won? The commentators draw it on different scales. Ibn Kathir: those who won every good and were kept safe from every evil, in this world and the Hereafter. At-Tabari places it on the Day of Resurrection: they win Allah's pleasure with them and safety from His punishment. The Muyassar: winners of the bliss of Paradise. Al-Baghawi says it in a single word, an-najun, the saved. Ma'arif al-Qur'an speaks of success in this world and the Hereafter. On the verse before, Ibn Kathir defines success as reaching what a person hopes for and being saved from what he fears.",
            "bn": "কী অর্জিত হয়? তাফসীরকারেরা একে আঁকেন ভিন্ন ভিন্ন পরিসরে। ইবন কাসীর বলেন, তারা সব কল্যাণ লাভ করেছে আর সব অকল্যাণ থেকে নিরাপদ থেকেছে, দুনিয়াতে ও আখিরাতে। তাবারী একে রাখেন কিয়ামতের দিনে: তারা লাভ করে নিজেদের প্রতি আল্লাহর সন্তুষ্টি আর তাঁর আযাব থেকে নিরাপত্তা। মুয়াসসার বলে, জান্নাতের নিয়ামত লাভকারী। বাগাভী বলেন এক শব্দে, আন-নাজূন, যারা মুক্তি পেয়েছে। মাআরিফুল কুরআন বলে দুনিয়া ও আখিরাতের সাফল্যের কথা। আগের আয়াতের আলোচনায় ইবন কাসীর সাফল্যের সংজ্ঞা দেন এভাবে: যা আশা করা হয় তা পাওয়া, আর যার ভয় করা হয় তা থেকে বেঁচে যাওয়া।"
          },
          {
            "en": "None of the commentaries fetched attaches a hadith to this verse. A general narration, not said about this verse, carries the same promise. Al-Bukhari (7280) records from Abu Hurayra (RA) that Allah's Messenger ﷺ said, \"All my followers will enter Paradise except those who refuse.\" They said, \"O Allah's Messenger! Who will refuse?\" He said, \"Whoever obeys me will enter Paradise, and whoever disobeys me is the one who refuses (to enter it).\" Obedience, in his words, is the open way, and disobedience is a refusal.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা, যা এ আয়াত প্রসঙ্গে বলা হয়নি, একই প্রতিশ্রুতি বহন করে। বুখারী (৭২৮০) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রসূল ﷺ বলেছেন: \"আমার সব উম্মত জান্নাতে প্রবেশ করবে, তবে যে অস্বীকার করে সে নয়।\" তাঁরা বললেন, \"হে আল্লাহর রসূল! কে অস্বীকার করবে?\" তিনি বললেন, \"যে আমার আনুগত্য করে সে জান্নাতে প্রবেশ করবে, আর যে আমার অবাধ্য হয় সে-ই অস্বীকার করল।\" তাঁর কথায় আনুগত্য খোলা পথ, আর অবাধ্যতা মানে প্রত্যাখ্যান।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Words to Live By",
          "bn": "দশ শব্দে এক জীবন"
        },
        "p": [
          {
            "en": "In the Arabic the verse runs to ten words, and Ma'arif al-Qur'an heads it four conditions for success. Read slowly, it gives a reader four places to look. Is my obedience still there when the verdict goes against me? Does my fear look back honestly at what I have done? Is my wariness awake to what lies ahead? And have I let any of the four stand in for the others? As-Sa'di's measured qualification keeps the questions from turning into despair: what falls short loses in proportion, and what is mended is gained.",
            "bn": "আরবিতে আয়াতটি দশটি শব্দের, আর মাআরিফুল কুরআন এর শিরোনাম দেয় সাফল্যের চারটি শর্ত। ধীরে পড়লে পাঠকের সামনে তাকানোর চারটি জায়গা খুলে যায়। রায় আমার বিপক্ষে গেলেও কি আমার আনুগত্য টিকে থাকে? আমার ভয় কি সততার সঙ্গে পেছনে ফিরে দেখে, আমি কী করেছি? সামনে যা আসছে, তার ব্যাপারে আমার সতর্কতা কি জেগে আছে? আর চারটির কোনো একটিকে কি অন্যগুলোর বদলি বানিয়ে রেখেছি? সা'দীর সেই মাপা শর্ত প্রশ্নগুলোকে হতাশায় গড়াতে দেয় না। যতটা ঘাটতি, ততটাই ক্ষতি, আর যতটা শুধরে নেওয়া যায়, ততটাই লাভ।"
          },
          {
            "en": "Something else needs saying plainly. The verses just before it describe a party that turned away from the Messenger's judgement. They describe what they describe, and they license nothing against any living person or community; they give no one a label to pin on a neighbour. This verse turns the eye inward instead. It names no group at all, only a man, wa-man, whoever, and asks each reader whether the four are in him. The answer to that question is no one's business but his own and his Lord's.",
            "bn": "আরেকটি কথা সোজাসুজি বলা দরকার। এর আগের আয়াতগুলো এমন এক দলের বর্ণনা দেয়, যারা রসূলের ফয়সালা থেকে মুখ ফিরিয়ে নিয়েছিল। আয়াতগুলো যা বর্ণনা করে, কেবল সেটুকুই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো অনুমতি দেয় না, প্রতিবেশীর গায়ে সাঁটার মতো কোনো তকমাও কারও হাতে তুলে দেয় না। এ আয়াত বরং চোখ ফেরায় ভেতরের দিকে। এখানে কোনো দলের নাম নেই, আছে শুধু ওয়া মান, যে কেউ। প্রত্যেক পাঠককে সে জিজ্ঞেস করে, চারটি গুণ কি তার মধ্যে আছে? এ প্রশ্নের উত্তর কেবল তার আর তার রবের ব্যাপার।"
          }
        ]
      }
    ]
  },
  "24:53": {
    "sections": [
      {
        "h": {
          "en": "The Text Turns Back to Them",
          "bn": "আবার সেই দলের কথা"
        },
        "p": [
          {
            "en": "Wa-aqsamu billahi jahda aymanihim: and they swore by Allah with the most solemn of their oaths. The passage has just described the believers, whose only word when called to Allah and His Messenger is \"we hear and we obey\" (24:51), and those who obey and fear Allah (24:52). Al-Qurtubi notes that the verse now returns to the hypocrites: once the text had shown their dislike of the Prophet's ﷺ ruling, it turns to what they said next. At-Tabari agrees: the swearers are those who turned from the ruling of Allah and His Messenger when called to it.",
            "bn": "ওয়া আকসামু বিল্লাহি জাহদা আইমানিহিম: আর তারা আল্লাহর নামে কসম খেল, তাদের সবচেয়ে জোরালো কসম। ঠিক আগেই এসেছে মুমিনদের কথা। আল্লাহ ও তাঁর রসূলের দিকে ডাকা হলে তাদের একটাই জবাব: আমরা শুনলাম ও মেনে নিলাম (২৪:৫১)। তারপর এসেছে যারা আল্লাহ ও রসূলের আনুগত্য করে আর আল্লাহকে ভয় করে, তাদের কথা (২৪:৫২)। কুরতুবী বলেন, এ আয়াতে কথা আবার মুনাফিকদের দিকে ফিরল। নবী ﷺ-এর ফয়সালা যে তাদের অপছন্দ, তা দেখানোর পর এবার আসছে তারা এরপর কী বলল। তাবারীও কসমকারীদের একইভাবে চিনিয়েছেন: আল্লাহ ও রসূলের ফয়সালার দিকে ডাকা হলে যারা মুখ ফিরিয়ে নিয়েছিল, এরা তারাই।"
          },
          {
            "en": "Most of the commentators fetched for this verse simply call them the hypocrites. Ibn Kathir opens with \"the people of hypocrisy\", and al-Baghawi and al-Muyassar use the same word. As-Sa'di draws the circle a little wider. He speaks of those who stayed behind from the Messenger ﷺ when he went out to fight, from among the hypocrites and from among those in whose hearts there is sickness and weakness of faith. On his account the verse reaches people whose faith is weak, and not only those whose hypocrisy was settled.",
            "bn": "এ আয়াতের যেসব তাফসীর সামনে আছে, তার বেশিরভাগ এদের সোজা মুনাফিক বলেছে। ইবন কাসীর শুরুই করেন 'নিফাকের লোকেরা' বলে। বাগাভী ও মুয়াসসারও একই শব্দ ব্যবহার করেন। সা'দী গণ্ডিটা একটু বড় করে টানেন। তাঁর কথায় এরা হলো সেই লোকেরা, যারা রসূল ﷺ জিহাদে বের হলে পেছনে থেকে যেত। এদের মধ্যে ছিল মুনাফিকরা, আবার এমন লোকও, যাদের অন্তরে রোগ আর ঈমানে দুর্বলতা। তাঁর ব্যাখ্যায় তাই আয়াতের কথা শুধু পাকা মুনাফিক পর্যন্ত থেমে থাকে না, দুর্বল ঈমানের মানুষের কাছেও পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "As Far as an Oath Reaches",
          "bn": "কসম যতদূর যেতে পারে"
        },
        "p": [
          {
            "en": "Jahda aymanihim describes how hard they swore. At-Tabari glosses it as the harshest and strongest of their oaths. Al-Qurtubi explains it as the full extent of what they were able to swear, and reads jahd grammatically as a verbal noun standing in for the phrase \"an emphatic swearing\". Al-Muyassar renders the whole clause as the hypocrites swearing by Allah with the utmost of their effort in heavy, strengthened oaths. All three put the weight on the oath itself.",
            "bn": "জাহদা আইমানিহিম বলছে তারা কতটা জোর দিয়ে কসম খেয়েছিল। তাবারীর ব্যাখ্যায় এর মানে তাদের সবচেয়ে কড়া আর সবচেয়ে শক্ত কসম। কুরতুবী বলেন, যতটা কসম খাওয়া তাদের সাধ্যে ছিল, ততটাই। ব্যাকরণের দিক থেকে তিনি জাহদ শব্দটিকে ক্রিয়াবাচক বিশেষ্য হিসেবে পড়েন, যার অর্থ দাঁড়ায় 'জোরালোভাবে কসম খেয়ে'। মুয়াসসার পুরো অংশটা এভাবে বলে: মুনাফিকরা ভারী, পাকা কসমে নিজেদের সব চেষ্টা ঢেলে আল্লাহর নামে কসম খেল। তিনজনেরই জোর কসমটার উপর।"
          },
          {
            "en": "Two others place the extremity in the Name sworn by. Al-Qurtubi relays Muqatil: whoever swears by Allah has already reached the utmost in an oath. Al-Baghawi says the same in his own words: the utmost oath is to swear by Allah, and there is no swearing above swearing by Allah. Al-Qurtubi also points back to his discussion in Surat al-An'am, where the same words open 6:109. There, and at 35:42, the oath has this verse's shape: a solemn promise of what the swearers will do if something comes, followed by a reply.",
            "bn": "আরও দুজন চরম সীমাটা দেখেন যাঁর নামে কসম, সেই নামের মধ্যে। কুরতুবী মুকাতিলের কথা আনেন: যে আল্লাহর নামে কসম খেল, সে কসমের শেষ সীমায় পৌঁছে গেল। বাগাভী নিজের ভাষায় একই কথা বলেন: সবচেয়ে বড় কসম হলো আল্লাহর নামে কসম, এর উপরে আর কোনো কসম নেই। কুরতুবী এ-ও বলেন যে সূরা আনআমে তিনি এর ব্যাখ্যা আগেই দিয়েছেন। সেখানে ৬:১০৯ আয়াত শুরু হয়েছে হুবহু এই শব্দগুলো দিয়ে। ওখানে, আর ৩৫:৪২ আয়াতেও, কসমের গড়ন এ আয়াতের মতোই। অমুক জিনিস এলে আমরা অবশ্যই এটা করব, এমন জোরালো প্রতিশ্রুতি, আর তার পরেই জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Give the Order, We Will March",
          "bn": "হুকুম দিন, আমরা বেরোব"
        },
        "p": [
          {
            "en": "La'in amartahum la-yakhrujunna: if you ordered them, they would surely go forth. At-Tabari spells out the order they had in mind: if you, Muhammad, commanded them to go out to fight your enemy and the believers' enemy. Al-Muyassar likewise has them promise to go out for jihad with the Messenger. Al-Qurtubi says they swore they would go out with him in time to come, and obey.",
            "bn": "লাইন আমারতাহুম লা-ইয়াখরুজুন্না: আপনি তাদের হুকুম দিলে তারা অবশ্যই বেরিয়ে পড়বে। কোন হুকুমের কথা তারা বলছিল, তাবারী তা খুলে বলেন: হে মুহাম্মাদ, আপনার শত্রু আর মুমিনদের শত্রুর বিরুদ্ধে জিহাদে বের হওয়ার হুকুম। মুয়াসসারেও আছে, তারা রসূলের সঙ্গে জিহাদে বের হওয়ার কথা দিয়েছিল। কুরতুবীর ভাষায়, তারা কসম খেয়েছিল যে সামনের দিনগুলোতে তারা আপনার সঙ্গে বের হবে আর আনুগত্য করবে।"
          },
          {
            "en": "Al-Baghawi fills in what such people used to say to the Messenger of Allah ﷺ: wherever you are, we will be with you; if you go out, we go out; if you stay, we stay; and if you order us to strive, we will strive. As-Sa'di weighs two senses of the conditional. It may mean if you order them in what lies ahead, or if you had named them specifically when you set out. He judges the first sense the more fitting.",
            "bn": "এ ধরনের লোকেরা আল্লাহর রসূল ﷺ-কে কী বলত, বাগাভী তা তুলে ধরেন: আপনি যেখানে, আমরাও সেখানে আপনার সঙ্গে। আপনি বের হলে আমরা বের হব, আপনি থেকে গেলে আমরাও থাকব। আর জিহাদের হুকুম দিলে জিহাদ করব। শর্তবাক্যটির দুটি অর্থ সা'দী পাশাপাশি রাখেন। এক, সামনে কখনো আপনি তাদের হুকুম দিলে। দুই, বের হওয়ার সময় আপনি যদি নাম ধরে তাদের ডাকতেন। তাঁর বিচারে প্রথম অর্থটাই বেশি মানানসই।"
          },
          {
            "en": "Al-Qurtubi also gives an occasion of revelation for the verse: after they had shown their dislike of the ruling, the hypocrites came to the Prophet ﷺ with a sweeping pledge, and the verse came down. He gives no chain or source for this report, and no other commentator fetched here repeats it, so it is only noted and nothing is built on it. What every account shares is the oath's shape: a loud promise of obedience to a command that has not yet come.",
            "bn": "কুরতুবী আয়াতটির একটি শানে নুযূলও উল্লেখ করেন। তাতে আছে, ফয়সালার প্রতি অপছন্দ দেখানোর পর মুনাফিকরা নবী ﷺ-এর কাছে এসে বিরাট এক অঙ্গীকার করল, আর তখন আয়াতটি নাজিল হলো। এ বর্ণনার কোনো সনদ বা উৎস তিনি দেননি। এখানে পড়া অন্য কোনো তাফসীরেও এটি নেই। তাই কথাটা শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হয়নি। সব বর্ণনায় যা মিলে যায়, তা হলো কসমের চেহারা: যে হুকুম এখনো আসেনি, তার আনুগত্যের জোরালো প্রতিশ্রুতি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pause, Then Two Words",
          "bn": "থেমে যাওয়া, তারপর দুটি শব্দ"
        },
        "p": [
          {
            "en": "Qul la tuqsimu: say, do not swear. Ibn Kathir and at-Tabari both gloss it plainly as \"do not take oaths\"; al-Muyassar adds a word, do not swear falsely. Al-Qurtubi and al-Baghawi each mark a pause here: the sentence is complete at la tuqsimu. What follows, ta'atun ma'rufatun, is two words standing on their own, a noun and its adjective with no verb, \"obedience known\" or \"a recognised obedience\". The commentators supply the missing part differently, and the sense turns on which part is supplied.",
            "bn": "কুল লা তুকসিমু: বলুন, কসম খেয়ো না। ইবন কাসীর ও তাবারী দুজনেই এর সোজা ব্যাখ্যা দেন: শপথ কোরো না। মুয়াসসার একটি শব্দ যোগ করে বলে, মিথ্যা কসম খেয়ো না। কুরতুবী ও বাগাভী দুজনেই বলেন, এখানে এসে বাক্য পূর্ণ হলো। এরপর আসে তাআতুম মারুফাহ। দুটি শব্দ, একটি বিশেষ্য আর তার বিশেষণ, সঙ্গে কোনো ক্রিয়া নেই। অর্থ দাঁড়ায় 'জানা আনুগত্য', কিংবা 'চেনা পথের আনুগত্য'। বাক্যের বাকি অংশটুকু প্রত্যেক তাফসীরকার নিজের মতো করে পূরণ করেন। আর কোন অংশ পূরণ করা হলো, তার উপরই নির্ভর করে আয়াতের অর্থ।"
          },
          {
            "en": "The command has a near twin in 9:94: qul la ta'tadhiru, say, do not make excuses, followed there by \"Allah has already informed us of your news\". As-Sa'di explains this verse in almost those words. Do not swear, he says, means we have no need of your oaths or your excuses, for Allah has informed us of your news. Your obedience is known and not hidden from us; we used to see in you heaviness and sluggishness without any excuse. So there is no ground, he concludes, for either your excuse or your oath.",
            "bn": "এ হুকুমের প্রায় যমজ আছে ৯:৯৪ আয়াতে: কুল লা তা'তাযিরু, বলুন, অজুহাত দেখিয়ো না। সেখানে এর পরেই আছে, আল্লাহ আমাদের তোমাদের খবর আগেই জানিয়ে দিয়েছেন। সা'দী এ আয়াতের ব্যাখ্যা দেন প্রায় সেই ভাষাতেই। কসম খেয়ো না মানে, তোমাদের কসম বা অজুহাত কোনোটারই আমাদের দরকার নেই, কারণ আল্লাহ তোমাদের খবর আমাদের জানিয়ে দিয়েছেন। তোমাদের আনুগত্য আমাদের জানা, লুকানো কিছু নয়। কোনো ওজর ছাড়াই তোমাদের গড়িমসি আর আলস্য আমরা দেখে আসছি। তাই তাঁর উপসংহার, তোমাদের অজুহাত বা কসম, কোনোটারই কোনো ভিত্তি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Already Known for What It Is",
          "bn": "যে আনুগত্যের আসল চেহারা জানা"
        },
        "p": [
          {
            "en": "The first reading takes \"known\" as an exposure. At-Tabari relates it from Mujahid, through Ibn Jurayj, on qul la tuqsimu ta'atun ma'rufatun: \"Your obedience to me is known: that you lie\" (our translation). His own gloss runs the same way: do not swear, for this is an obedience known from you, and it is marked by falsehood. Al-Qurtubi gives Mujahid's sense in fuller words: your obedience is known, and it is lying and denial; what is known from you is falsehood rather than sincerity.",
            "bn": "প্রথম পাঠে 'জানা' শব্দটি মুখোশ খুলে দেওয়ার কথা। তাবারী ইবন জুরাইজের সূত্রে মুজাহিদ থেকে কুল লা তুকসিমু তাআতুম মারুফাহ-র ব্যাখ্যা আনেন: 'আমার প্রতি তোমাদের আনুগত্য কেমন, তা জানা আছে: তোমরা মিথ্যা বলো' (আমাদের অনুবাদ)। তাবারীর নিজের ব্যাখ্যাও একই দিকে যায়। কসম খেয়ো না, কারণ তোমাদের এ আনুগত্য জানা, আর তাতে মিশে আছে মিথ্যা। কুরতুবী মুজাহিদের অর্থটা আরও খুলে বলেন। তোমাদের আনুগত্য জানা হয়ে গেছে, তা মিথ্যা আর অস্বীকার। তোমাদের কাছ থেকে যা জানা, তা মিথ্যা, ইখলাস নয়।"
          },
          {
            "en": "Al-Baghawi says this is the meaning of Mujahid's statement and phrases it his own way: this is obedience by word and tongue, without belief, and it is known, meaning it is known from you that you lie and say what you do not do. Al-Muyassar keeps the reading short: your obedience is known to be of the tongue only. As-Sa'di, as seen above, takes the same line: your obedience is known and not hidden. On this reading the two words describe the swearers, and the description is not a kind one.",
            "bn": "বাগাভী বলেন, মুজাহিদের কথার অর্থ এটাই, আর তিনি নিজের ভাষায় সেটা বলেন। এ আনুগত্য শুধু কথায় আর জিহ্বায়, অন্তরের বিশ্বাস ছাড়া। আর তা জানা, মানে তোমাদের সম্পর্কে জানা আছে যে তোমরা মিথ্যা বলো, আর যা করো না তা বলো। মুয়াসসার এ পাঠ সংক্ষেপে বলে: তোমাদের আনুগত্য জানা, সেটা কেবল মুখের। সা'দীও, আগেই যেমন দেখা গেল, একই পথে যান: তোমাদের আনুগত্য জানা, লুকানো নয়। এ পাঠে দুটি শব্দ কসমকারীদের বর্ণনা দেয়, আর বর্ণনাটা মোটেই প্রশংসার নয়।"
          },
          {
            "en": "Ibn Kathir gives this as his first reading, introduced with \"it was said\": your obedience is known, mere words with no deed behind them, and every time you swear you lie. He sets two verses beside it. One is 9:96: \"They swear to you so that you might be satisfied with them.\" The other is 63:2: \"They have taken their oaths as a cover\" (the English abridgement cites 58:16, which opens with the same words).",
            "bn": "ইবন কাসীর এটাকে প্রথম পাঠ হিসেবে আনেন, 'বলা হয়েছে' বলে। তোমাদের আনুগত্য জানা, তা কেবল কথা, পেছনে কোনো কাজ নেই। আর যতবার তোমরা কসম খাও, মিথ্যা বলো। পাশে তিনি দুটি আয়াত রাখেন। একটি ৯:৯৬: তারা তোমাদের কাছে কসম খায়, যাতে তোমরা তাদের উপর সন্তুষ্ট হও। অন্যটি ৬৩:২: তারা তাদের কসমগুলোকে ঢাল বানিয়ে নিয়েছে। (সংক্ষিপ্ত ইংরেজি সংস্করণে আছে ৫৮:১৬, যার শুরুও একই শব্দে।)"
          }
        ]
      },
      {
        "h": {
          "en": "Or a Plain, Recognised Obedience",
          "bn": "নাকি সাদামাটা, চেনা আনুগত্য"
        },
        "p": [
          {
            "en": "The second reading takes \"known\" as \"recognised, proper\", and hears an instruction. Ibn Kathir, again with \"it was said\", supplies a verb: let your affair be a recognised obedience, done in the proper way, without swearing or oaths, as the believers obey Allah and His Messenger without swearing; so be like them. Al-Qurtubi offers two ways to complete the phrase: a recognised obedience is more fitting for you than your oaths, or let there be from you recognised obedience and recognised speech, with sincerity of heart, and no need for an oath.",
            "bn": "দ্বিতীয় পাঠে 'মারুফ' মানে চেনা, যথাযথ। এখানে কানে আসে একটি নির্দেশ। ইবন কাসীর এবারও 'বলা হয়েছে' বলে একটি ক্রিয়া জুড়ে দেন। তোমাদের ব্যাপারটা হোক চেনা পথের আনুগত্য, ঠিকঠাকভাবে, কসম আর শপথ ছাড়া। মুমিনরা যেমন কোনো কসম ছাড়াই আল্লাহ ও তাঁর রসূলের আনুগত্য করে। কাজেই তোমরাও তাদের মতো হও। কুরতুবী বাক্যটি পূরণ করার দুটি উপায় দেন। এক, তোমাদের কসমের চেয়ে চেনা আনুগত্যই তোমাদের জন্য উত্তম। দুই, তোমাদের কাছ থেকে আসুক চেনা আনুগত্য আর চেনা কথা, অন্তরের ইখলাসসহ। তখন কসমের কোনো দরকারই থাকে না।"
          },
          {
            "en": "Al-Baghawi records the same line twice. Under \"it was said\" he gives: a recognised obedience with a sincere intention is better and finer than an oath of the tongue that the deed does not match. Then he names Muqatil ibn Sulayman: let there be from you a recognised obedience. On this reading the two words prescribe rather than describe. A reader may set it beside 24:51, where the believers' whole answer, \"we hear and we obey\", carries no oath at all.",
            "bn": "বাগাভী একই কথা দুবার আনেন। 'বলা হয়েছে' বলে তিনি লেখেন, খাঁটি নিয়তের চেনা আনুগত্য মুখের সেই কসমের চেয়ে উত্তম আর শ্রেয়, যার সঙ্গে কাজ মেলে না। তারপর মুকাতিল ইবন সুলাইমানের নাম নিয়ে বলেন: তোমাদের কাছ থেকে আসুক চেনা আনুগত্য। এ পাঠে দুটি শব্দ বর্ণনা দেয় না, নির্দেশ দেয়। পাঠক চাইলে এর পাশে রাখতে পারেন ২৪:৫১ আয়াত। সেখানে মুমিনদের পুরো জবাব হলো, আমরা শুনলাম ও মেনে নিলাম। তাতে কোনো কসম নেই।"
          },
          {
            "en": "The commentators leave the question open. At-Tabari, al-Muyassar and as-Sa'di give only the first. Ibn Kathir gives both, each under \"it was said\", without choosing. Al-Qurtubi lists the second before Mujahid's, and al-Baghawi lists Mujahid's before the others, and neither ranks them. They differ on whether the two words expose the swearers or instruct them. They agree on what the verse needs: an oath does not stand in for obedience, whether that obedience is known to be missing or required to be plain.",
            "bn": "কোন পাঠটি ঠিক, তাফসীরকারেরা সে প্রশ্ন খোলা রেখেছেন। তাবারী, মুয়াসসার ও সা'দী শুধু প্রথম পাঠটি দেন। ইবন কাসীর দুটিই দেন, দুটিই 'বলা হয়েছে' বলে, কোনোটিকে বেছে নেন না। কুরতুবী দ্বিতীয়টি আনেন মুজাহিদের কথার আগে, আর বাগাভী আনেন মুজাহিদের কথা আগে। কেউই একটিকে অন্যটির উপর প্রাধান্য দেননি। তাঁদের মতভেদ এখানে: দুটি শব্দ কি কসমকারীদের মুখোশ খুলছে, নাকি তাদের নির্দেশ দিচ্ছে। তবে আয়াতের মূল কথায় তাঁরা একমত। আনুগত্য না থাকুক, কিংবা সাদামাটা আনুগত্যই দাবি হোক, কসম কখনো আনুগত্যের জায়গা নিতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Creator Sees",
          "bn": "স্রষ্টা যা দেখেন"
        },
        "p": [
          {
            "en": "Inna llaha khabirun bima ta'malun: Allah is fully aware of what you do. At-Tabari spreads the phrase across every case: He is aware of your obedience to Allah and His Messenger, or your opposition to their command, or any other affair of yours; none of it is hidden from Him, and He will repay you for all of it. Al-Qurtubi narrows it to the gap the verse has exposed: your obedience in word and your opposition in deed.",
            "bn": "ইন্নাল্লাহা খাবীরুম বিমা তা'মালুন: তোমরা যা করো, আল্লাহ সে বিষয়ে পুরোপুরি অবগত। তাবারী কথাটাকে সব অবস্থায় ছড়িয়ে দেন। আল্লাহ ও তাঁর রসূলের আনুগত্য, কিংবা তাঁদের হুকুমের বিরোধিতা, কিংবা তোমাদের অন্য যেকোনো কাজ, সবকিছুর খবর তিনি রাখেন। কিছুই তাঁর কাছে গোপন নয়, আর সবকিছুর প্রতিদান তিনি দেবেন। কুরতুবী কথাটাকে আয়াতের ধরিয়ে দেওয়া সেই ফাঁকের উপর আনেন: মুখে তোমাদের আনুগত্য, আর কাজে বিরোধিতা।"
          },
          {
            "en": "Ibn Kathir draws out the contrast between two audiences. He knows you, and knows who obeys from who disobeys. Swearing and a show of obedience while the inside is otherwise may pass with created beings, but the Creator knows the secret and what is more hidden still, the words of 20:7, and no deception passes with Him. As-Sa'di hears a warning: what awaits such people, and is feared for them, is the coming of Allah's punishment, which is why the verse closes this way, and He will repay them in full.",
            "bn": "ইবন কাসীর দুই দর্শকের তফাতটা সামনে আনেন। তিনি তোমাদের জানেন, কে আনুগত্য করে আর কে নাফরমানি করে, তাও জানেন। ভেতরে এক, বাইরে কসম আর আনুগত্যের প্রদর্শনী, এটা হয়তো মানুষের কাছে চলে যায়। কিন্তু স্রষ্টা জানেন গোপন কথা, আর তার চেয়েও গোপন যা, সেটাও। কথাটা ২০:৭ আয়াতের ভাষা। কোনো ছলচাতুরী তাঁর কাছে চলে না। সা'দী এখানে শোনেন একটি সতর্কবাণী। এমন লোকদের সামনে অপেক্ষা করছে, আর তাদের জন্য আশঙ্কা হয়, আল্লাহর আজাব নেমে আসার। সে কারণেই আয়াত এভাবে শেষ হয়েছে, আর তিনি তাদের পুরো প্রতিদান দেবেন।"
          },
          {
            "en": "The next verse turns the refusal into a command. Swearing is set aside, and in its place comes 24:54: \"Say: obey Allah and obey the Messenger; but if you turn away, then upon him is only what he has been charged with, and upon you what you have been charged with.\" The English abridgement of Ibn Kathir explains it as following the Book of Allah and the Sunnah of His Messenger. None of the tafsirs fetched for this verse attaches a hadith to it.",
            "bn": "পরের আয়াত এই 'না'-কে একটি হুকুমে বদলে দেয়। কসম সরিয়ে রাখা হলো, তার জায়গায় এল ২৪:৫৪: বলুন, আল্লাহর আনুগত্য করো, রসূলের আনুগত্য করো। তোমরা মুখ ফিরিয়ে নিলে তাঁর দায় শুধু সেটুকু, যার ভার তাঁকে দেওয়া হয়েছে, আর তোমাদের দায় সেটুকু, যার ভার তোমাদের দেওয়া হয়েছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে এর ব্যাখ্যা আছে: আল্লাহর কিতাব আর তাঁর রসূলের সুন্নাহ মেনে চলা। এ আয়াতের যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pattern, Not a Name",
          "bn": "নাম নয়, একটি ধরন"
        },
        "p": [
          {
            "en": "Ibn Kathir finds lying so much a part of their nature that it reaches even what they themselves choose, and he cites 59:11 and 59:12. There the hypocrites tell their disbelieving brothers among the People of the Book, \"If you are expelled, we will surely go out with you\", and Allah bears witness that they are liars: if those are expelled, they will not go out with them. The promise there, la'in ukhrijtum la-nakhrujanna, has the same build as the oath here, and the same verb of going out.",
            "bn": "ইবন কাসীরের মতে মিথ্যা এদের স্বভাবের এতটা গভীরে যে নিজেদের বেছে নেওয়া ব্যাপারেও তা ঢুকে পড়ে। প্রমাণ হিসেবে তিনি আনেন ৫৯:১১ ও ৫৯:১২। সেখানে মুনাফিকরা আহলে কিতাবের কাফির ভাইদের বলে, তোমাদের বের করে দেওয়া হলে আমরাও অবশ্যই তোমাদের সঙ্গে বেরিয়ে যাব। আর আল্লাহ সাক্ষ্য দেন, তারা মিথ্যাবাদী। ওদের বের করে দেওয়া হলে এরা সঙ্গে বের হবে না। ওখানকার প্রতিশ্রুতি, লাইন উখরিজতুম লানাখরুজান্না, আর এখানকার কসম, দুটির গড়ন একই, বেরিয়ে পড়ার ক্রিয়াটিও একই।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: a group in the Prophet's ﷺ lifetime who swore loudly to obey an order not yet given, and whose obedience was known for what it was. It names no one living, and it licenses nothing against any person or community today. It is not a tool for calling anyone a hypocrite. Its use is inward. As-Sa'di observes that oaths and excuses help only someone whose case is uncertain, for whom an excuse might bring acquittal.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: নবী ﷺ-এর জীবদ্দশার একদল লোক, যারা এখনো না-দেওয়া হুকুম মানার জোরালো কসম খেয়েছিল, আর যাদের আনুগত্যের আসল চেহারা জানা ছিল। আয়াতটি আজকের কোনো জীবিত মানুষের নাম নেয় না। কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও দেয় না। কাউকে মুনাফিক বলে দাগানোর হাতিয়ার এটি নয়। এর কাজ ভেতরের দিকে। সা'দী লক্ষ করেন, কসম আর অজুহাত কাজে আসে শুধু তার, যার ব্যাপারটা অস্পষ্ট। তার বেলায় হয়তো অজুহাত দিয়ে নির্দোষ প্রমাণ হতে পারে।"
          },
          {
            "en": "The question left with the reader is whether his own obedience needs such props. Later in the surah, 24:63 returns to those who slip away from the Messenger's command. Here the lesson is closer to home. A promise sworn about tomorrow's test costs little; Allah is aware of today's plain deed. Real obedience will be recognised without an oath, and missing obedience will not be supplied by swearing.",
            "bn": "পাঠকের হাতে প্রশ্নটা থেকে যায়: তার নিজের আনুগত্যের কি এমন ঠেকনার দরকার পড়ে? সূরার আরও পরে ২৪:৬৩ আয়াত আবার ফিরে আসে তাদের কথায়, যারা রসূলের হুকুম থেকে চুপিচুপি সরে পড়ে। এখানে শিক্ষাটা আরও কাছের। কালকের পরীক্ষা নিয়ে কসম খেয়ে কথা দিতে কিছুই লাগে না। আল্লাহ খবর রাখেন আজকের সাদামাটা আমলের। আনুগত্য খাঁটি হলে কসম ছাড়াই তা চেনা যাবে। আর আনুগত্য না থাকলে কসম দিয়ে তার অভাব পূরণ হবে না।"
          }
        ]
      }
    ]
  },
  "24:55": {
    "sections": [
      {
        "h": {
          "en": "A Promise After the Summons",
          "bn": "আনুগত্যের ডাকের পরেই প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "The previous verse tells the Messenger ﷺ to say: obey Allah and obey the Messenger, and if you obey him you will be guided. Then a promise is made to the same listeners. Wa'ada Allahu alladhina amanu minkum: Allah has promised those of you who believe and do righteous deeds. At-Tabari glosses minkum as you people, and explains the righteous deeds as obeying Allah and His Messenger in what they commanded and forbade. The promise picks up exactly where the command left off.",
            "bn": "আগের আয়াতে রসূল ﷺ-কে বলতে বলা হয়েছে: আল্লাহর আনুগত্য কর, রসূলের আনুগত্য কর, তাঁর আনুগত্য করলে তোমরা হিদায়াত পাবে। এরপর ঠিক সেই শ্রোতাদের কাছেই এল এক প্রতিশ্রুতি। ওয়াআদাল্লাহুল্লাযীনা আমানূ মিনকুম: তোমাদের মধ্যে যারা ঈমান আনে আর নেক আমল করে, আল্লাহ তাদের প্রতিশ্রুতি দিয়েছেন। তাবারী মিনকুম-এর ব্যাখ্যা দেন: হে মানুষ, তোমাদের মধ্যে। আর নেক আমল বলতে তিনি বোঝান আল্লাহ ও তাঁর রসূল যা আদেশ করেছেন ও যা নিষেধ করেছেন, তাতে তাঁদের আনুগত্য। যেখানে আদেশ থেমেছে, প্রতিশ্রুতি ঠিক সেখান থেকেই শুরু।"
          },
          {
            "en": "The wording carries an oath. At-Tabari reports the explanation that a promise is a kind of speech, and so it can be answered the way an oath is answered: as in I promised you, I will surely honour you. Al-Qurtubi and al-Baghawi both take the lam of la-yastakhlifannahum as the reply to an unstated oath, which al-Baghawi spells out: by Allah, He will surely make them successors. Three emphatic verbs then follow one another: succession, establishment and exchange.",
            "bn": "শব্দগুলোর ভেতরে একটা কসম লুকিয়ে আছে। তাবারী একটি ব্যাখ্যা উল্লেখ করেন: প্রতিশ্রুতিও এক ধরনের কথা, তাই কসমের জবাব যেভাবে আসে, এর জবাবও সেভাবে আসতে পারে। যেমন কেউ বলে, আমি তোমাকে কথা দিলাম, অবশ্যই তোমাকে সম্মান করব। কুরতুবী ও বাগাভী দুজনেই লা-ইয়াসতাখলিফান্নাহুম শব্দের লাম-কে এক অনুচ্চারিত কসমের জবাব ধরেন। বাগাভী তা খুলে বলেন: আল্লাহর কসম, তিনি অবশ্যই তাদের খলিফা বানাবেন। এরপর পরপর আসে জোর দেওয়া তিনটি ক্রিয়া: খলিফা বানানো, প্রতিষ্ঠা দেওয়া আর অবস্থা বদলে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Pledges, One Oath",
          "bn": "এক কসমে তিন অঙ্গীকার"
        },
        "p": [
          {
            "en": "The Muyassar sets out the three pledges in one sentence. Allah promised victory to those who believe and do righteous deeds: that He would make them inherit the land of the idolaters and be successors in it, as He did with the believers before them; that He would make their religion, Islam, mighty and firmly settled; and that He would change their state from fear to security, if they worshipped Allah alone, stood firm in obeying Him and associated nothing with Him. The condition is already inside the summary.",
            "bn": "মুয়াসসার তিনটি অঙ্গীকারকে একটিমাত্র বাক্যে সাজিয়ে দেয়। যারা ঈমান আনে আর নেক আমল করে, আল্লাহ তাদের বিজয়ের প্রতিশ্রুতি দিয়েছেন। মুশরিকদের ভূমির উত্তরাধিকার তিনি তাদের দেবেন, সেখানে তাদের খলিফা বানাবেন, যেমন করেছিলেন আগের মু'মিনদের বেলায়। তাদের দ্বীন ইসলামকে তিনি করবেন মর্যাদাপূর্ণ ও মজবুত। আর ভয়ের অবস্থা বদলে দেবেন নিরাপত্তায়, যদি তারা শুধু আল্লাহর ইবাদত করে, তাঁর আনুগত্যে অবিচল থাকে আর তাঁর সঙ্গে কিছুকে শরীক না করে। লক্ষ করুন, শর্তটা সারকথার ভেতরেই রয়ে গেছে।"
          },
          {
            "en": "What succession means is put in slightly different terms. For at-Tabari, Allah will make them inherit the land of the idolaters among the Arabs and non-Arabs and make them its kings and those who govern it. As-Sa'di says they would be the successors in it, managing its affairs. Ibn Kathir reads a promise to the Messenger ﷺ that his community would become leaders of people and those in authority over them. The establishing of the religion, at-Tabari says, is that Allah will make it smooth and settled for them.",
            "bn": "খলিফা বানানোর অর্থ তাফসীরকারেরা একটু ভিন্ন ভিন্ন ভাষায় বলেন। তাবারীর মতে আল্লাহ তাদের আরব-অনারব মুশরিকদের ভূমির উত্তরাধিকারী করবেন, তাদের বানাবেন সেখানকার রাজা ও শাসক। সা'দী বলেন, তারাই হবে সেখানকার খলিফা, যারা এর কাজকর্ম পরিচালনা করবে। ইবন কাসীর এখানে রসূল ﷺ-এর প্রতি এক প্রতিশ্রুতি দেখেন: তাঁর উম্মত মানুষের নেতা ও তাদের উপর দায়িত্বশীল হবে। আর দ্বীন প্রতিষ্ঠার অর্থ, তাবারী বলেন, আল্লাহ তাদের জন্য দ্বীনকে সহজ ও স্থির করে দেবেন।"
          },
          {
            "en": "Two words carry recorded readings. Most recite kama istakhlafa, as He made those before them successors; at-Tabari and al-Baghawi report that 'Asim read kama ustukhlifa, as those before them were made successors. In wa-la-yubaddilannahum most read the doubled form, while the reciter Ibn Kathir, Ya'qub and Abu Bakr read the lighter yubdilannahum, says al-Baghawi. At-Tabari prefers the doubled reading and draws the distinction: tabdil changes a state, ibdal removes a thing and puts another in its place. Here the same people's fear is changed into security.",
            "bn": "দুটি শব্দের পাঠে ভিন্নতা বর্ণিত আছে। বেশির ভাগ কারী পড়েন কামাসতাখলাফা, অর্থাৎ যেমন তিনি পূর্ববর্তীদের খলিফা বানিয়েছিলেন। তাবারী ও বাগাভী জানান, আসিম পড়েছেন কামাসতুখলিফা, অর্থাৎ যেমন পূর্ববর্তীদের খলিফা বানানো হয়েছিল। ওয়া লা-ইউবাদ্দিলান্নাহুম শব্দটি বেশির ভাগ পড়েন তাশদীদসহ। বাগাভী বলেন, কারী ইবন কাসীর, ইয়াকুব ও আবু বকর পড়েছেন হালকা করে, ইউবদিলান্নাহুম। তাবারী তাশদীদের পাঠকেই অগ্রাধিকার দেন এবং পার্থক্যটা বুঝিয়ে দেন। তাবদীল মানে অবস্থা বদলানো, আর ইবদাল মানে এক জিনিস সরিয়ে অন্যটা বসানো। এখানে একই মানুষের ভয় বদলে যাচ্ছে নিরাপত্তায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Successors of an Earlier Age",
          "bn": "আগের যুগের উত্তরাধিকারীরা"
        },
        "p": [
          {
            "en": "Kama istakhlafa alladhina min qablihim: as He made those before them successors. At-Tabari names them as the Children of Israel, when Allah destroyed the tyrants in Syria and made them its kings and inhabitants. Al-Baghawi also relays Qatada: as He made Dawud, Sulayman and other prophets successors. Ibn Kathir and as-Sa'di both set beside it the words of Musa (AS) to his people in 7:129: perhaps your Lord will destroy your enemy and make you successors in the land, and see how you act.",
            "bn": "কামাসতাখলাফাল্লাযীনা মিন কাবলিহিম: যেমন তিনি তাদের পূর্ববর্তীদের খলিফা বানিয়েছিলেন। তাবারী তাদের পরিচয় দেন বনী ইসরাঈল বলে। আল্লাহ যখন শামের জালিমদের ধ্বংস করলেন, তখন তাদেরকেই সেখানকার রাজা ও বাসিন্দা বানালেন। বাগাভী কাতাদার কথাও আনেন: যেমন তিনি দাউদ (আঃ), সুলাইমান (আঃ) ও অন্য নবীদের খলিফা বানিয়েছিলেন। ইবন কাসীর ও সা'দী দুজনেই এর পাশে রাখেন ৭:১২৯ আয়াতে নিজ কওমের প্রতি মূসা (আঃ)-এর কথা: আশা করা যায় তোমাদের রব তোমাদের শত্রুকে ধ্বংস করবেন, তোমাদের দেশে খলিফা বানাবেন, তারপর দেখবেন তোমরা কেমন আমল কর।"
          },
          {
            "en": "Which land is meant? Al-Qurtubi gives two views. One, whose sense he credits to an-Naqqash, is the land of Makkah, because the emigrants had asked Allah for it. The other is the lands of the Arabs and non-Arabs, which Ibn al-Arabi held to be correct. The verse about Musa (AS) carries its own warning in its last words: and see how you act. Read beside it, succession is a trust handed over to be tested, not a reward that closes the account.",
            "bn": "কোন ভূমির কথা বলা হচ্ছে? কুরতুবী দুটি মত উল্লেখ করেন। একটি মত, যার মর্ম তিনি নাক্কাশের বলে জানান, মক্কার ভূমি, কারণ মুহাজিররা আল্লাহর কাছে এটাই চেয়েছিলেন। অন্য মতে আরব ও অনারবদের দেশসমূহ। ইবনুল আরাবী এ মতকেই সঠিক বলেছেন। মূসা (আঃ)-এর আয়াতটির শেষ কথায় নিজস্ব এক সতর্কবাণী আছে: তারপর দেখবেন তোমরা কেমন আমল কর। এর পাশে রেখে পড়লে বোঝা যায়, খিলাফত হাতে তুলে দেওয়া এক আমানত, যার পরীক্ষা চলতেই থাকে। এটা এমন পুরস্কার নয়, যা পেলেই হিসাব শেষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Armed Morning and Evening",
          "bn": "সকাল-সন্ধ্যা অস্ত্র হাতে"
        },
        "p": [
          {
            "en": "At-Tabari introduces it with the words it is mentioned: that it came down when some Companions complained to the Prophet ﷺ of the severe fear of the enemy in which they lived. He then gives, with its chain, a report from Abu al-'Aliya. The Prophet ﷺ stayed ten years in Makkah in fear, calling to Allah in secret and openly; then he was commanded to emigrate to Madinah, and there he and his Companions lived in fear, rising in their weapons and retiring in them.",
            "bn": "তাবারী শুরু করেন 'উল্লেখ আছে' কথাটি দিয়ে: কিছু সাহাবী শত্রুর তীব্র ভয়ে দিন কাটাচ্ছিলেন, সে কথা তাঁরা নবী ﷺ-এর কাছে জানালে আয়াতটি নাযিল হয়। এরপর তিনি সনদসহ আবুল আলিয়ার একটি বর্ণনা দেন। নবী ﷺ ১০ বছর মক্কায় ভয়ের মধ্যে ছিলেন, গোপনে ও প্রকাশ্যে আল্লাহর দিকে ডাকতেন। তারপর মদীনায় হিজরতের আদেশ এল। সেখানেও তিনি ও তাঁর সাহাবীরা ভয়ে থাকতেন। সকালে উঠতেন অস্ত্র নিয়ে, সন্ধ্যাও কাটাতেন অস্ত্র নিয়ে।"
          },
          {
            "en": "A man said: will a day never come on which we are safe and can lay down our arms? The Prophet ﷺ replied that they would wait only a little before a man among them could sit at ease in a great gathering with no weapon of iron on him, and Allah revealed this verse. Ibn Kathir, al-Qurtubi and al-Baghawi relay the same report from Abu al-'Aliya, and Ibn Kathir adds a line from al-Bara' ibn 'Azib: this verse came down while we were in severe fear. None of the commentators read here grades the report.",
            "bn": "একজন বললেন: এমন দিন কি কখনো আসবে না, যেদিন আমরা নিরাপদ থাকব আর অস্ত্র নামিয়ে রাখতে পারব? নবী ﷺ জবাব দিলেন, তোমাদের অল্প কিছুদিন অপেক্ষা করতে হবে। তারপর তোমাদের কেউ বিরাট মজলিসে আরাম করে বসে থাকবে, তার গায়ে লোহার কোনো অস্ত্র থাকবে না। তখন আল্লাহ এ আয়াত নাযিল করলেন। ইবন কাসীর, কুরতুবী ও বাগাভীও আবুল আলিয়ার এই বর্ণনাটি আনেন। ইবন কাসীর এর সঙ্গে বারা ইবন আযিব (রাঃ)-এর একটি কথা যোগ করেন: আমরা যখন তীব্র ভয়ের মধ্যে ছিলাম, তখন এ আয়াত নাযিল হয়। এখানে যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই বর্ণনাটির মান নির্ণয় করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Promise Addresses",
          "bn": "প্রতিশ্রুতি কাদের উদ্দেশে"
        },
        "p": [
          {
            "en": "Here the commentators genuinely differ. Al-Qurtubi opens with a narrow reading: it came down about Abu Bakr and 'Umar, as Malik said. He then records from ad-Dahhak, in the book of an-Naqqash, that it includes the caliphate of Abu Bakr, 'Umar, 'Uthman and 'Ali, because they were people of faith and righteous deeds. Ibn al-Arabi chose this view, he says, and al-Qushayri related it from Ibn 'Abbas. Al-Baghawi writes that the verse holds evidence for the caliphate of as-Siddiq and the imamate of the rightly guided caliphs.",
            "bn": "এখানে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে। কুরতুবী শুরু করেন একটি সংকীর্ণ ব্যাখ্যা দিয়ে: মালিকের কথা অনুযায়ী আয়াতটি নাযিল হয়েছে আবু বকর (রাঃ) ও উমর (রাঃ)-এর ব্যাপারে। তারপর তিনি নাক্কাশের গ্রন্থ থেকে দাহহাকের মত আনেন: এতে আবু বকর, উমর, উসমান ও আলী (রাঃ)-এর খিলাফত শামিল, কারণ তাঁরা ছিলেন ঈমান ও নেক আমলের মানুষ। কুরতুবী জানান, ইবনুল আরাবী এ মত গ্রহণ করেছেন, আর কুশাইরী এটি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন। বাগাভী লেখেন, এ আয়াতে সিদ্দীকের খিলাফত ও খুলাফায়ে রাশিদীনের ইমামতের প্রমাণ আছে।"
          },
          {
            "en": "Against this al-Qurtubi sets the view of a group that it is a promise to the whole community, of rule over the earth under the word of Islam, a view Ibn 'Atiyya chose as the succession of the many. Al-Qurtubi himself argues that the change from overpowered to overpowering was not peculiar to the four caliphs but was shared by all the emigrants and others. Recalling the siege described in 33:10 and 33:11, he concludes that the verse is general to the community of Muhammad ﷺ, because narrowing a general wording needs a report that must be accepted.",
            "bn": "এর বিপরীতে কুরতুবী আরেক দলের মত তুলে ধরেন: এটি পুরো উম্মতের প্রতি প্রতিশ্রুতি, ইসলামের কালিমার অধীনে গোটা পৃথিবীর কর্তৃত্বের। ইবন আতিয়্যা এ মত গ্রহণ করেছেন এবং একে বলেছেন সাধারণ মুসলিমদের খিলাফত। কুরতুবী নিজে যুক্তি দেন, পরাজিত অবস্থা থেকে বিজয়ী অবস্থায় যাওয়া শুধু চারজন খলিফার বৈশিষ্ট্য ছিল না। সব মুহাজির, এমনকি অন্যরাও এতে শরীক ছিলেন। ৩৩:১০ ও ৩৩:১১ আয়াতে বর্ণিত অবরোধের কথা মনে করিয়ে দিয়ে তিনি সিদ্ধান্তে আসেন, আয়াতটি মুহাম্মাদ ﷺ-এর পুরো উম্মতের জন্য সাধারণ। কারণ সাধারণ শব্দকে সীমিত করতে এমন বর্ণনা লাগে, যা মেনে নেওয়া বাধ্যতামূলক।"
          },
          {
            "en": "The others frame the addressees in their own ways. At-Tabari keeps minkum as you people, and relays Mujahid: that is the community of Muhammad ﷺ. Ibn Kathir reads a promise that the Prophet's community would become successors, traces its fulfilment through his lifetime and the caliphates after him, and adds that some of the early generations said the caliphate of Abu Bakr and 'Umar is true in His Book, then recited this verse. As-Sa'di reads a promise to whoever from this community establishes faith and righteous deeds. This article does not choose between these attributed readings.",
            "bn": "অন্য তাফসীরকারেরা সম্বোধিতদের চিহ্নিত করেন নিজ নিজ ভঙ্গিতে। তাবারী মিনকুম-কে রাখেন 'হে মানুষ, তোমাদের মধ্যে' অর্থে, আর মুজাহিদের কথা আনেন: এরা মুহাম্মাদ ﷺ-এর উম্মত। ইবন কাসীর এখানে দেখেন নবী ﷺ-এর উম্মতের খলিফা হওয়ার প্রতিশ্রুতি। তাঁর জীবদ্দশা আর তাঁর পরের খিলাফতগুলোর ভেতর দিয়ে তিনি এর পূরণ দেখান। সঙ্গে জানান, পূর্বসূরিদের কেউ কেউ বলেছেন, আবু বকর ও উমরের খিলাফত আল্লাহর কিতাবে সত্য, তারপর এ আয়াত তিলাওয়াত করেছেন। সা'দীর মতে প্রতিশ্রুতিটা এ উম্মতের সেই সব মানুষের জন্য, যারা ঈমান ও নেক আমল কায়েম রাখে। এ প্রবন্ধ তাঁদের এসব মতের কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Traveller From al-Hira",
          "bn": "হীরা থেকে আসা সেই মুসাফির নারী"
        },
        "p": [
          {
            "en": "Al-Baghawi and Ibn Kathir bring a narration from 'Adiyy ibn Hatim to this clause, though it does not mention the verse. In Sahih al-Bukhari (3595), 'Adiyy says that a man came and complained to the Prophet ﷺ of destitution and poverty, and another complained of robbery by highwaymen. The Prophet said, \"Adi! Have you been to Al-Hira?\" He said he had not, but had been told of it. The Prophet said, \"If you should live for a long time, you will certainly see that a lady in a Howdah traveling from Al-Hira will (safely reach Mecca and) perform the Tawaf of the Ka`ba, fearing none but Allah.\"",
            "bn": "বাগাভী ও ইবন কাসীর এ অংশের ব্যাখ্যায় আদী ইবন হাতিম (রাঃ)-এর একটি বর্ণনা আনেন, যদিও তাতে আয়াতটির উল্লেখ নেই। সহীহ বুখারীতে (৩৫৯৫) আদী বলেন, এক লোক এসে নবী ﷺ-এর কাছে অভাব-অনটনের কথা জানাল, আরেকজন জানাল পথে ডাকাতির কথা। নবী ﷺ বললেন: \"আদী, তুমি কি হীরা দেখেছ?\" তিনি বললেন, দেখিনি, তবে সে সম্পর্কে শুনেছি। নবী ﷺ বললেন: \"তুমি যদি দীর্ঘ জীবন পাও, অবশ্যই দেখবে, হাওদায় চড়া এক নারী হীরা থেকে রওনা হয়ে এসে কা'বার তাওয়াফ করছে, আল্লাহ ছাড়া কাউকে ভয় করছে না।\""
          },
          {
            "en": "'Adiyy said to himself: what of the robbers of Tayy who have spread evil through the country? The narration goes on to foretell the opening of Khosrau's treasures and a time when no one will accept charity. It closes with 'Adiyy's own witness: \"I saw a lady in a Howdah traveling from Al-Hira till she performed the Tawaf of the Ka`ba, fearing none but Allah. And I was one of those who opened (conquered) the treasures of Khosrau, son of Hurmuz.\" Al-Bukhari placed it in his Sahih. What fulfilment looks like here is a lone traveller crossing the land in safety.",
            "bn": "আদী মনে মনে ভাবলেন: তাহলে তাই গোত্রের সেই ডাকাতদের কী হবে, যারা গোটা দেশে আতঙ্ক ছড়িয়ে রেখেছে? বর্ণনাটি এরপর কিসরার ধনভান্ডার খুলে যাওয়ার কথা বলে, এমন এক সময়ের কথা বলে যখন সদকা নেওয়ার লোক পাওয়া যাবে না। শেষে আসে আদীর নিজের সাক্ষ্য: \"আমি দেখেছি, হাওদায় চড়া এক নারী হীরা থেকে রওনা হয়ে এসে কা'বার তাওয়াফ করেছে, আল্লাহ ছাড়া কাউকে ভয় করেনি। আর কিসরা ইবন হুরমুযের ধনভান্ডার যারা জয় করেছিল, আমি তাদেরই একজন।\" বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন। লক্ষ করুন, এখানে প্রতিশ্রুতি পূরণের ছবিটা কেমন: নিরাপদে দেশ পাড়ি দেওয়া একা এক মুসাফির।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship With No Partner",
          "bn": "শরীকহীন ইবাদতের শর্ত"
        },
        "p": [
          {
            "en": "Ya'budunani la yushrikuna bi shay'a: they worship Me, not associating anything with Me. Al-Qurtubi gives two ways to read its place: a description of their state, meaning while they worship Allah sincerely, or a fresh sentence in praise of them. At-Tabari explains the worship as yielding to Him in obedience and humbling themselves to His command and prohibition, associating no idol or anything else with Him in it. On every reading, the promise does not come apart from the worship.",
            "bn": "ইয়া'বুদূনানী লা ইউশরিকূনা বী শাইআ: তারা আমার ইবাদত করে, আমার সঙ্গে কিছুকে শরীক করে না। বাক্যে এর অবস্থান কুরতুবী দুইভাবে পড়েন। এক, এটি তাদের অবস্থার বর্ণনা, অর্থাৎ তারা যখন ইখলাসের সঙ্গে আল্লাহর ইবাদত করে। দুই, এটি নতুন বাক্য, তাদের প্রশংসায় বলা। তাবারী ইবাদতের ব্যাখ্যা দেন এভাবে: আনুগত্যে তাঁর সামনে নত হওয়া, তাঁর আদেশ-নিষেধের কাছে নিজেকে বিনীত করা, আর সেই ইবাদতে কোনো মূর্তি বা অন্য কিছুকে তাঁর শরীক না করা। যেভাবেই পড়া হোক, প্রতিশ্রুতি ইবাদত থেকে আলাদা হয় না।"
          },
          {
            "en": "Al-Qurtubi lists four meanings for associating nothing: they worship no god but Me, related by an-Naqqash; they do not show off their worship of Me to anyone; they fear none but Me, from Ibn 'Abbas; they love none but Me, from Mujahid. At-Tabari relays Mujahid differently: they do not fear other than Me. Read that way, the clause and the promise meet. The fear of people that the verse lifts is exchanged for a fear owed to Allah alone, and the safety it promises belongs to those who no longer fear anyone beside Him.",
            "bn": "শরীক না করার চারটি অর্থ কুরতুবী তুলে ধরেন। নাক্কাশের বর্ণনায়, তারা আমি ছাড়া আর কোনো ইলাহের ইবাদত করে না। দ্বিতীয় অর্থে, আমার ইবাদতে তারা কাউকে দেখানোর নিয়ত রাখে না। ইবন আব্বাস (রাঃ) থেকে, তারা আমি ছাড়া কাউকে ভয় করে না। মুজাহিদ থেকে, তারা আমি ছাড়া কাউকে ভালোবাসে না। তাবারী মুজাহিদের কথা আনেন ভিন্ন ভাষায়: তারা আমি ছাড়া কাউকে ভয় করে না। এভাবে পড়লে শর্ত আর প্রতিশ্রুতি এক জায়গায় এসে মেলে। আয়াত মানুষের যে ভয় তুলে নেয়, তার বদলে আসে শুধু আল্লাহর ভয়। আর প্রতিশ্রুত নিরাপত্তা তাদেরই, যারা তিনি ছাড়া আর কাউকে ভয় করে না।"
          },
          {
            "en": "Ibn Kathir sets beside this clause a narration not tied to the verse, from Mu'adh ibn Jabal. In al-Bukhari's wording (5967), the Prophet said, \"Allah's right upon his slaves is that they should worship Him alone and not worship anything else besides Him,\" and later, \"The right of the slaves upon Allah is that He will not punish them (if they do that).\" As-Sa'di adds that the promise holds until the Hour whenever they keep faith and righteous deeds, and that disbelievers gain the upper hand at times because Muslims fall short in them.",
            "bn": "এ অংশের পাশে ইবন কাসীর মুআয ইবন জাবাল (রাঃ)-এর একটি বর্ণনা রাখেন, যা আয়াতের সঙ্গে সরাসরি যুক্ত নয়। বুখারীর ভাষ্যে (৫৯৬৭) নবী ﷺ বললেন: \"বান্দাদের উপর আল্লাহর হক হল, তারা শুধু তাঁরই ইবাদত করবে, তাঁর সঙ্গে আর কিছুর ইবাদত করবে না।\" কিছুক্ষণ পরে বললেন: \"আল্লাহর উপর বান্দাদের হক হল, তারা তা করলে তিনি তাদের শাস্তি দেবেন না।\" সা'দী যোগ করেন, তারা যতদিন ঈমান ও নেক আমলে টিকে থাকবে, কিয়ামত পর্যন্ত প্রতিশ্রুতিটা বহাল থাকবে। কখনো কখনো কাফিররা যে উপরে উঠে আসে, তার কারণ ঈমান ও নেক আমলে মুসলিমদের ঘাটতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Ingratitude After the Gift",
          "bn": "নিয়ামত পাওয়ার পর অকৃতজ্ঞতা"
        },
        "p": [
          {
            "en": "Wa man kafara ba'da dhalika fa-ula'ika humu al-fasiqun: whoever disbelieves after that, those are the defiantly disobedient. At-Tabari records a difference over which kufr is meant. Abu al-'Aliya said it is ingratitude for this blessing, not disbelief in Allah, and at-Tabari judges that closer to the verse, since Allah has just promised a favour and then speaks of whoever denies it afterwards. Al-Qurtubi and al-Baghawi take the same line. Ibn Kathir reads it as leaving obedience after that, and the Muyassar joins the two: denying Allah's favours after the succession, security and establishment.",
            "bn": "ওয়া মান কাফারা বা'দা যালিকা ফা-উলাইকা হুমুল ফাসিকূন: এরপর যে কুফরি করবে, তারাই নাফরমান। কোন কুফরের কথা বলা হচ্ছে, তা নিয়ে তাবারী মতভেদ উল্লেখ করেন। আবুল আলিয়া বলেছেন, এটা এই নিয়ামতের নাশুকরি, আল্লাহর সঙ্গে কুফরি নয়। তাবারী এ ব্যাখ্যাকেই আয়াতের বেশি কাছাকাছি মনে করেন। কারণ আল্লাহ এইমাত্র এক অনুগ্রহের প্রতিশ্রুতি দিয়েছেন, তারপর বলছেন, এরপর যে তা অস্বীকার করবে। কুরতুবী ও বাগাভীও একই পথ ধরেন। ইবন কাসীর একে পড়েন এরপর আনুগত্য ছেড়ে দেওয়া অর্থে। মুয়াসসার দুটি ব্যাখ্যাকে মিলিয়ে বলে: খিলাফত, নিরাপত্তা ও প্রতিষ্ঠার পরও আল্লাহর নিয়ামত অস্বীকার করা।"
          },
          {
            "en": "Abu al-'Aliya's report, as at-Tabari gives it, goes on: Allah made them prevail over Arabia and they believed, then they grew overbearing, and Allah changed what was with them and brought back the fear He had lifted. Al-Baghawi says the commentators held that the first to deny this blessing were those who killed 'Uthman (RA), after which fear came in and those who had been brothers fought each other.",
            "bn": "তাবারীর বর্ণনায় আবুল আলিয়ার কথা আরও এগোয়: আল্লাহ তাদের আরব উপদ্বীপে বিজয়ী করলেন, তারা ঈমান আনল। তারপর তারা উদ্ধত হয়ে উঠল, আল্লাহও তাদের অবস্থা বদলে দিলেন, যে ভয় তুলে নিয়েছিলেন, তা আবার ফিরিয়ে আনলেন। বাগাভী জানান, তাফসীরকারদের মতে এ নিয়ামতকে প্রথম অস্বীকার করেছিল উসমান (রাঃ)-এর হত্যাকারীরা। এরপর ভয় ঢুকে পড়ল, আর যারা ভাই ভাই ছিল, তারা একে অন্যের সঙ্গে লড়াইয়ে নামল।"
          },
          {
            "en": "This needs saying plainly. The promise is conditional, sworn to people described by faith, righteous deeds and worship that associates nothing with Allah, and the commentators who describe its fulfilment point first to the Prophet's time and the generation after him. It does not promise political power to any present-day state, movement or group, and no one may use it to legitimise themselves or to brand others the fasiqun of its last line. The verse describes what the text describes and licenses nothing against any living person or community. Its question is put to each reader alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ প্রতিশ্রুতি শর্তযুক্ত। কসম খাওয়া হয়েছে এমন মানুষদের জন্য, যাদের পরিচয় ঈমান, নেক আমল আর শরীকমুক্ত ইবাদত। আর তাফসীরকারেরা এর পূরণের কথা বলতে গিয়ে প্রথমে দেখান নবী ﷺ-এর যুগ ও তাঁর পরের প্রজন্মকে। আজকের কোনো রাষ্ট্র, আন্দোলন বা দলকে এ আয়াত রাজনৈতিক ক্ষমতার প্রতিশ্রুতি দেয় না। নিজেকে বৈধ প্রমাণ করতে, কিংবা অন্যদের এর শেষ বাক্যের ফাসিক বলে দাগাতে কেউ একে ব্যবহার করতে পারে না। আয়াত শুধু তা-ই বলে, যা এর শব্দে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। এর প্রশ্নটা প্রত্যেক পাঠকের কাছে, একা তার নিজের কাছে।"
          }
        ]
      }
    ]
  },
  "24:58": {
    "sections": [
      {
        "h": {
          "en": "Permission Comes Home",
          "bn": "অনুমতি ঘরে ফেরে"
        },
        "p": [
          {
            "en": "The surah had already taught how to enter a house that is not your own: do not go in until you have sought leave and greeted its people (24:27). Here the same courtesy turns inward, from the gate to the bedroom door. God now addresses the believers about their own homes, and about the two groups least likely to be kept waiting outside: the servants their right hands held, and the children of the house not yet of age. Al-Qurtubi notes the pairing plainly, that the earlier verse was general while this one narrows both who must ask and when.",
            "bn": "সূরাটি আগেই শিখিয়েছে, অন্যের ঘরে কীভাবে ঢুকতে হয়: অনুমতি না নিয়ে আর ঘরের লোকদের সালাম না দিয়ে ঢুকো না (২৪:২৭)। এবার সেই একই আদব ঘরের ভেতরে আসে, বাড়ির দরজা থেকে শোবার ঘরের দরজায়। আল্লাহ এখন ঈমানদারদের বলছেন তাদের নিজেদের ঘর নিয়ে, আর এমন দুই দলের কথা, যাদের বাইরে অপেক্ষা করিয়ে রাখার কথা সাধারণত কেউ ভাবে না: তাদের মালিকানাধীন দাসদাসী, আর ঘরের সেই শিশুরা, যারা এখনো বালেগ হয়নি। কুরতুবী এই জোড়টা সহজ করে দেখান: আগের আয়াত ছিল সাধারণ, আর এই আয়াত নির্দিষ্ট করে দেয়, কারা অনুমতি নেবে আর কখন।"
          },
          {
            "en": "Ibn Kathir draws the line just as clearly. The opening of the surah concerned unrelated people seeking leave of each other; these verses concern relatives and household seeking leave among themselves. Ma'arif al-Qur'an adds that once the men of a house have come in, the family lives together and moves freely from room to room, so a separate rule is needed only for the hours when a person wants to be by himself. The verse does not fence the household off from itself. It reaches into it gently, and only at a few marked points in the day.",
            "bn": "ইবন কাসীরও রেখাটা একই রকম স্পষ্ট করে টানেন। সূরার শুরুর আয়াতগুলো ছিল অনাত্মীয় লোকদের একে অন্যের কাছে অনুমতি চাওয়া নিয়ে; আর এই আয়াতগুলো আত্মীয় আর ঘরের লোকদের নিজেদের মধ্যে অনুমতি চাওয়া নিয়ে। মাআরিফুল কুরআন যোগ করে, ঘরের পুরুষেরা ভেতরে আসার পর পরিবার একসঙ্গেই থাকে, এ ঘর থেকে ও ঘরে অবাধে যাওয়া-আসা করে। তাই আলাদা নিয়ম লাগে শুধু সেই সময়গুলোর জন্য, যখন মানুষ একা থাকতে চায়। আয়াত ঘরের মানুষদের মাঝে দেয়াল তোলে না। ঘরের ভেতরে সে আসে নরম পায়ে, তাও দিনের গুটিকয় নির্দিষ্ট সময়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Three Quiet Hours",
          "bn": "তিনটি নীরব প্রহর"
        },
        "p": [
          {
            "en": "The three times are named without euphemism and without excess. Before the dawn prayer, because people are still asleep in their bedding; at midday, when a person lays his clothes aside for the noon rest; and after the night prayer, because that is the hour of sleep. As-Sa'di observes that night sleep usually means a change out of the daytime clothes into something else, while the midday rest is short and a servant may lie down still dressed, so the verse ties that middle hour to the act itself: and when you put aside your garments at noon.",
            "bn": "আয়াত তিনটি সময়ের নাম নেয় সোজাসুজি, ঘুরিয়ে বলে না, বাড়িয়েও বলে না। ফজরের নামাজের আগে, কারণ মানুষ তখনো বিছানায় ঘুমিয়ে; দুপুরে, যখন বিশ্রামের জন্য মানুষ গায়ের কাপড় খুলে রাখে; আর ইশার নামাজের পর, কারণ তখন ঘুমের সময়। সা'দী লক্ষ করেন, রাতে ঘুমানোর সময় মানুষ সাধারণত দিনের পোশাক বদলে অন্য কিছু পরে; কিন্তু দুপুরের বিশ্রাম ছোট, দাসদাসী হয়তো কাপড় পরেই শুয়ে পড়ে। তাই আয়াত মাঝের সময়টিকে কাজটির সঙ্গেই বেঁধে দেয়: আর যখন দুপুরে তোমরা কাপড় খুলে রাখ।"
          },
          {
            "en": "And who is told to ask? The servants of the house, male and female, and the free children who have not yet reached puberty. At-Tabari records two early readings of the words those your right hands possess: Ibn Umar restricted them to males, while others read them of both men and women, since the phrase covers every servant without distinction. At-Tabari himself favours the general sense. Al-Baghawi adds a fine point about the children meant: not the infants who notice nothing of such matters, but the young who have begun to understand them and yet are not grown.",
            "bn": "তাহলে অনুমতি নিতে বলা হচ্ছে কাদের? ঘরের দাসদাসী, পুরুষ-নারী দুই-ই, আর সেই স্বাধীন শিশুরা, যারা এখনো বালেগ হয়নি। তোমাদের ডান হাত যাদের মালিক, এ কথাটি নিয়ে তাবারী পূর্বসূরিদের দুটি মত উল্লেখ করেন: ইবন উমার (রাঃ) একে শুধু পুরুষদের বেলায় ধরেছেন, আর অন্যেরা নারী-পুরুষ দুজনের বেলাতেই, কারণ কথাটি কোনো ভেদাভেদ ছাড়াই সব দাসদাসীকে বোঝায়। তাবারী নিজে সাধারণ অর্থটাই পছন্দ করেন। বাগাভী শিশুদের নিয়ে একটি সূক্ষ্ম কথা যোগ করেন: এখানে সেই একেবারে ছোট শিশুরা উদ্দেশ্য নয়, যারা এসব কিছুই খেয়াল করে না; বরং যারা বুঝতে শুরু করেছে, অথচ এখনো বড় হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Named as Uncovered Times",
          "bn": "যে সময়গুলোর নাম আবরুহীন"
        },
        "p": [
          {
            "en": "Then the verse gathers the three into a phrase: these are three times of privacy for you. The word is 'awrat, the plural of 'awra. Al-Qurtubi glosses it soberly as the hours in which a person is likely to be uncovered and at rest, and traces the sense back to the root idea of a thing with no barrier before it. He runs through why each hour qualifies: before dawn a person leaves the clothes of night for those of day, the noon rest is again a time of undress, and after the night prayer a person undresses for sleep. In these hours exposure is the rule, not the exception.",
            "bn": "এরপর আয়াত তিনটিকে এক কথায় জড়ো করে: এ তোমাদের তিনটি আবরুহীন সময়। শব্দটি 'আওরাত, 'আওরার বহুবচন। কুরতুবী সংযত ভাষায় এর ব্যাখ্যা দেন: এগুলো সেই সময়, যখন মানুষের গা অনাবৃত থাকার আর বিশ্রামে থাকার সম্ভাবনা বেশি। শব্দটির শিকড়ও তিনি দেখান: এমন জিনিস, যার সামনে কোনো আড়াল নেই। প্রতিটি সময় কেন এর মধ্যে পড়ে, তাও তিনি খুলে বলেন: ফজরের আগে মানুষ রাতের কাপড় ছেড়ে দিনের কাপড় পরে, দুপুরের বিশ্রামেও কাপড় খোলা হয়, আর ইশার পর মানুষ ঘুমের জন্য কাপড় খোলে। এই প্রহরগুলোতে গা খোলা থাকাটাই স্বাভাবিক, ব্যতিক্রম নয়।"
          },
          {
            "en": "The reciters read the phrase two ways. The readers of Medina and Basra raised the word, so that it stands as a fresh statement in its own right: these are three times of privacy. The Kufans, among them Hamza and al-Kisa'i, read it in the accusative, tying it back to the three times named just before. At-Tabari judges the two readings close in meaning and both sound, so that whichever a reciter recites he is correct, and al-Farra' preferred the first as the clearer. Either way the ruling that the phrase carries does not change.",
            "bn": "ক্বারীরা কথাটি দুইভাবে পড়েন। মদীনা ও বসরার ক্বারীরা শব্দটিকে পেশ দিয়ে পড়েন, যাতে তা নিজে থেকেই এক নতুন বাক্য হয়ে দাঁড়ায়: এ তোমাদের তিনটি আবরুহীন সময়। কূফার ক্বারীরা, যাদের মধ্যে হামযা ও কিসাঈ, একে যবর দিয়ে পড়েন, ঠিক আগে বলা তিন সময়ের সঙ্গে জুড়ে দিয়ে। তাবারী দুটি পাঠকেই অর্থে কাছাকাছি আর দুটোই বিশুদ্ধ বলে রায় দেন, তাই ক্বারী যেভাবেই পড়ুক সে সঠিক, আর ফাররা প্রথমটিকে বেশি স্পষ্ট বলে পছন্দ করেন। যেভাবেই পড়া হোক, কথাটি যে বিধান বহন করে তা বদলায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Door Stays Open",
          "bn": "দরজা কেন খোলা থাকে"
        },
        "p": [
          {
            "en": "Beyond these hours the verse lifts the burden at once: there is no blame upon you nor upon them beyond these times. The reason follows in a single word, tawwafun, they move about among you, some of you attending to others. As-Sa'di explains that servants are needed constantly, so to require permission of them at every moment of the day would be a real hardship. The command is therefore aimed narrowly at the three hours of privacy and lifted for the rest of the day, when people are dressed and busy with their ordinary work.",
            "bn": "এই প্রহরগুলোর বাইরে আয়াত সঙ্গে সঙ্গে ভার নামিয়ে দেয়: এই সময়গুলোর পর তোমাদের উপরও দোষ নেই, তাদের উপরও নেই। কারণটা আসে একটিমাত্র শব্দে, তাওয়াফূন: তারা তোমাদের মাঝে আসা-যাওয়া করে, তোমরা একে অন্যের কাজে লেগে থাকো। সা'দী বলেন, দাসদাসীর দরকার পড়ে সারাক্ষণ, তাই দিনের প্রতিটি মুহূর্তে তাদের অনুমতি চাইতে বললে সত্যিই কষ্ট হতো। তাই আদেশটা শুধু তিনটি আবরুহীন প্রহরের জন্য। দিনের বাকি সময়ে মানুষ কাপড় পরে নিজ নিজ কাজে ব্যস্ত থাকে, তখন এ আদেশ নেই।"
          },
          {
            "en": "Ibn Kathir links that very word to a saying of the Prophet. When he was asked about a cat that had drunk from water set out for ablution, he said it was not impure, for it was one of those that move about among you, min al-tawwafin 'alaykum. Tirmidhi records this from Kabsha bint Ka'b, who watched Abu Qatada tilt the vessel so the cat could drink, and Tirmidhi calls it the soundest report narrated in its chapter. What lives and circulates in a home is given a latitude that a mere visitor is not, and the household is read the same way.",
            "bn": "ইবন কাসীর ঠিক এই শব্দটিকে নবী ﷺ-এর একটি কথার সঙ্গে মেলান। অজুর জন্য রাখা পানি থেকে একটি বিড়াল পান করেছিল; এ নিয়ে জিজ্ঞেস করা হলে তিনি বললেন, এটি নাপাক নয়, কারণ এটি তোমাদের মাঝে ঘুরে বেড়ানো প্রাণীদের একটি, মিন আত-তাওয়াফীন আলাইকুম। তিরমিযী এটি বর্ণনা করেন কাবশা বিনতে কা'ব (রাঃ)-এর সূত্রে, যিনি দেখেছিলেন আবু কাতাদা (রাঃ) পাত্রটি কাত করে ধরলেন, যাতে বিড়ালটি পান করতে পারে। তিরমিযী বলেন, এ অধ্যায়ে বর্ণিত হাদিসগুলোর মধ্যে এটিই সবচেয়ে বিশুদ্ধ। যে ঘরে থাকে আর ঘরময় ঘোরাফেরা করে, সে এমন ছাড় পায়, যা বাইরের আগন্তুক পায় না। ঘরের মানুষদেরও আয়াত এভাবেই দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Within the Household",
          "bn": "ঘরের ভেতরের মানুষ"
        },
        "p": [
          {
            "en": "The verse speaks to a household of its own time, a home that included bondservants, and it is worth naming that plainly. Its living concern is not the institution but the manners owed within a home: even those with the freest run of its rooms are taught to pause at the door. Ma'arif al-Qur'an notes that an adult male servant stood, in the law of that day, among the non-mahram, so the phrase here is understood chiefly of the servant-girls and of the young who came and went about the house without anyone thinking to stop them.",
            "bn": "আয়াতটি তার নিজের কালের এক ঘরের কথা বলে, যে ঘরে দাসদাসীও থাকত। কথাটা সোজাসুজি স্বীকার করা দরকার। তবে আয়াতের আসল চিন্তা ওই প্রথা নয়, বরং ঘরের ভেতরের আদব: ঘরের কামরায় কামরায় যাদের যাতায়াত সবচেয়ে অবাধ, তাদেরও দরজায় একটু থেমে দাঁড়াতে শেখানো হয়। মাআরিফুল কুরআন লক্ষ করে, সেকালের বিধানে প্রাপ্তবয়স্ক পুরুষ দাস না-মাহরামদের মধ্যে গণ্য হতো। তাই এখানকার কথাটি মূলত দাসীদের আর সেই ছোটদের ব্যাপারে বোঝা হয়, যারা ঘরময় আসা-যাওয়া করত অথচ কেউ তাদের থামানোর কথা ভাবত না।"
          },
          {
            "en": "This much must be said without hedging. The verse describes the household as it then was and lays a duty of restraint and cover upon the people of the house; it licenses nothing against any living person and grants no one a claim over another today. Its enduring instruction runs the other way, toward guarding the rest and dignity of everyone who shares a roof. Read now, it protects the servant and the child, not any master's convenience, and it asks the strong of the house to make room for the privacy of the weak.",
            "bn": "এ কথাটা কোনো রাখঢাক ছাড়াই বলা দরকার। আয়াত ঘরের সেই সময়ের চেহারাটাই তুলে ধরে, আর ঘরের লোকদের উপর সংযম ও আবরু রক্ষার দায়িত্ব দেয়। আজকের কোনো জীবিত মানুষের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না, কাউকে অন্যের উপর কোনো দাবিও দেয় না। এর স্থায়ী শিক্ষা বরং উল্টো দিকে: এক ছাদের নিচে যারা থাকে, তাদের প্রত্যেকের বিশ্রাম আর মর্যাদা আগলে রাখা। আজ পড়লে আয়াতটি আগলে রাখে গৃহকর্মী আর শিশুকে, কোনো মালিকের সুবিধাকে নয়। আর ঘরের সবলদের বলে, দুর্বলের একান্ত সময়ের জন্য জায়গা ছেড়ে দিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Did the Rule Lapse?",
          "bn": "বিধান কি উঠে গেছে?"
        },
        "p": [
          {
            "en": "Did this command stay in force, or was it set aside? The commentators divide, and al-Qurtubi lays out their positions side by side. Some held it abrogated; Abu Qilaba read it as a recommendation rather than an obligation; and the greater number, among them al-Qasim, Jabir bin Zayd and ash-Sha'bi, held it firm and binding upon men and women alike. When ash-Sha'bi was told that people no longer act on it, he answered only, From God is help sought. Sa'id bin Jubayr likewise denied it was ever abrogated, and said rather that people had grown lax with it.",
            "bn": "এই আদেশ কি বহাল রইল, নাকি রহিত হয়ে গেল? তাফসীরকারেরা এ নিয়ে ভিন্ন মত দিয়েছেন, আর কুরতুবী মতগুলো পাশাপাশি সাজিয়ে দেন। কেউ বলেছেন এটি রহিত; আবু কিলাবা বলেছেন এটি ওয়াজিব নয়, মুস্তাহাব; আর বেশির ভাগ, যাঁদের মধ্যে কাসিম, জাবির বিন যায়দ ও শা'বী আছেন, বলেছেন এটি বহাল, আর নারী-পুরুষ সবার উপর ওয়াজিব। শা'বীকে যখন বলা হলো, মানুষ তো আর এর উপর আমল করে না, তিনি শুধু বললেন, আল্লাহর কাছেই সাহায্য চাই। সাঈদ বিন জুবায়রও বলেন, এটি কখনো রহিত হয়নি; বরং মানুষই এ ব্যাপারে গাফিল হয়ে গেছে।"
          },
          {
            "en": "Ibn Abbas (RA) gave the fullest account, which Ibn Kathir relays. He explained that in early days houses had no curtains or screens, so a servant, a child or a ward might come upon a couple unawares, and the command guarded against exactly that; later, when curtains and easier means came, people judged that these now sufficed. Yet Ibn Abbas named this among three verses that people had abandoned, alongside the verse of sharing at an inheritance (4:8) and the verse that the noblest of you is the most God-fearing, and said he still ordered his own servant-girl to ask leave before entering upon him.",
            "bn": "সবচেয়ে পূর্ণ বিবরণ দেন ইবন আব্বাস (রাঃ), ইবন কাসীর তা উদ্ধৃত করেছেন। তিনি বুঝিয়ে বলেন, শুরুর দিকে ঘরে পর্দা বা আড়াল ছিল না। ফলে কোনো খাদেম, শিশু বা ঘরে প্রতিপালিত এতিম হঠাৎ স্বামী-স্ত্রীর সামনে পড়ে যেতে পারত, আর আদেশটি ঠিক এটাই ঠেকাত। পরে যখন পর্দা এল, জীবন সচ্ছল হলো, মানুষ ভাবল এখন এটুকুই যথেষ্ট। তবু ইবন আব্বাস (রাঃ) একে সেই তিনটি আয়াতের মধ্যে গণ্য করেন, যেগুলো মানুষ ছেড়ে দিয়েছে। বাকি দুটি হলো মিরাস বণ্টনের সময় আত্মীয়দের কিছু দেওয়ার আয়াত (৪:৮), আর তোমাদের মধ্যে সবচেয়ে সম্মানিত সে-ই, যে সবচেয়ে বেশি তাকওয়াবান, এই আয়াত। তিনি আরও বলেন, নিজের দাসীকে তিনি এখনো তাঁর কাছে ঢোকার আগে অনুমতি নিতে বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Command Arose",
          "bn": "আদেশ যেভাবে এল"
        },
        "p": [
          {
            "en": "The mufassirun preserve two occasions for the revelation and give both without ranking one over the other. Al-Baghawi and al-Qurtubi relate, from Ibn Abbas, that the Prophet sent a young man of the Ansar named Mudlij to call Umar at midday, and the boy came in upon him at an hour Umar wished not to be seen; the verse then came down, and in one telling Umar prostrated in thanks. Muqatil relates instead that it concerned Asma bint Marthad, whose grown servant entered upon her at a time she disliked, and who carried her complaint to the Prophet.",
            "bn": "মুফাসসিরগণ আয়াত নাজিলের দুটি উপলক্ষ বর্ণনা করেন, আর কোনোটিকেই অন্যটির উপর প্রাধান্য দেন না। বাগাভী ও কুরতুবী ইবন আব্বাস (রাঃ)-এর সূত্রে বলেন, নবী ﷺ মুদলিজ নামে এক আনসারি কিশোরকে দুপুরবেলা উমার (রাঃ)-কে ডেকে আনতে পাঠান। ছেলেটি এমন সময়ে তাঁর ঘরে ঢুকে পড়ে, যখন উমার (রাঃ) চাননি কেউ তাঁকে ওই অবস্থায় দেখুক। তখন আয়াতটি নাজিল হয়, আর এক বর্ণনায় আছে, উমার (রাঃ) শুকরিয়ার সিজদায় লুটিয়ে পড়েন। মুকাতিল অবশ্য ভিন্ন বর্ণনা দেন: ঘটনাটি আসমা বিনতে মারসাদ (রাঃ)-কে নিয়ে। তাঁর প্রাপ্তবয়স্ক দাস এমন সময়ে তাঁর কাছে ঢুকে পড়েছিল, যা তিনি অপছন্দ করতেন, আর তিনি নবী ﷺ-এর কাছে গিয়ে এ নিয়ে অভিযোগ করেন।"
          },
          {
            "en": "The two reports point the same way. Whatever the setting, the concern is a member of the household coming upon another at a private hour, and the remedy is a small act of asking. That the verse closes, like the one that follows it, with the words God is Knowing and Wise tells the reader that the rule is not arbitrary. It is placed with knowledge of how people actually live and with a wisdom that fits every ordinance to its purpose, as as-Sa'di reads the closing names.",
            "bn": "দুটি বর্ণনাই একই দিকে ইঙ্গিত করে। প্রেক্ষাপট যা-ই হোক, চিন্তাটা একই: ঘরের একজন অন্যজনের একান্ত সময়ে হঠাৎ তার সামনে গিয়ে পড়ে। আর এর সমাধান ছোট্ট একটা কাজ, অনুমতি চাওয়া। আয়াতটি শেষ হয়েছে আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময় বলে, ঠিক পরের আয়াতের মতোই। এতে পাঠক বোঝে, বিধানটি খেয়ালখুশির নয়। সা'দী শেষের এই নাম দুটি এভাবে পড়েন: বিধানটি দেওয়া হয়েছে মানুষ আসলে কীভাবে জীবন কাটায় তা জেনে, আর এমন প্রজ্ঞায়, যা প্রতিটি বিধানকে তার উদ্দেশ্যের সঙ্গে মিলিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Teaching the Soft Knock",
          "bn": "মৃদু কড়া নাড়া শেখানো"
        },
        "p": [
          {
            "en": "The practical weight of the verse falls on the elders, not on the children. Ma'arif al-Qur'an points out that it is the grown who are charged with teaching the young to pause at these hours, much as a household teaches a child to pray at the age of seven before the child is bound to the prayer at all. Privacy, read this way, is something taught and learned: a knock, a raised voice, a moment's wait at the threshold, planted early and kept as an adab of the home rather than merely imposed as a rule from above.",
            "bn": "আয়াতের বাস্তব ভারটা পড়ে বড়দের উপর, ছোটদের উপর নয়। মাআরিফুল কুরআন মনে করিয়ে দেয়, এই সময়গুলোতে দরজায় থেমে দাঁড়াতে ছোটদের শেখানোর দায়িত্ব বড়দেরই। ঠিক যেমন ঘরের লোকেরা শিশুকে ৭ বছর বয়সে নামাজ শেখায়, নামাজ তার উপর ফরজ হওয়ার অনেক আগেই। এভাবে দেখলে একান্ততা এমন জিনিস, যা শেখাতে হয়, শিখতে হয়: কড়া নাড়া, একটু গলা খাঁকারি, চৌকাঠে এক মুহূর্তের অপেক্ষা। ছোটবেলাতেই এ অভ্যাস বুনে দিতে হয়, যাতে তা থাকে ঘরের আদব হয়ে, উপর থেকে চাপানো নিছক নিয়ম হয়ে নয়।"
          },
          {
            "en": "The verse also turns modesty inward. Cover and discretion are not only for the street and the stranger; they are a discipline that reaches the bedroom door and the noon rest, kept even among those most trusted. And it is taught gently, framed as ease rather than suspicion: ask at these hours, and move freely through the rest of the day. That God seals the verse by calling Himself Knowing and Wise is the mark set on a law whose whole aim is to protect rest, dignity, and the quiet of a home.",
            "bn": "আয়াতটি লজ্জাশীলতাকে ঘরের ভেতরেও নিয়ে আসে। আবরু আর সংযম শুধু রাস্তাঘাট আর অচেনা মানুষের জন্য নয়। এ এমন এক অনুশীলন, যা শোবার ঘরের দরজা আর দুপুরের বিশ্রাম পর্যন্ত পৌঁছায়, সবচেয়ে বিশ্বস্ত মানুষদের মাঝেও বজায় থাকে। আর তা শেখানো হয় নরমভাবে, সন্দেহের সুরে নয়, সহজ করে দেওয়ার সুরে: এই প্রহরগুলোতে অনুমতি নাও, দিনের বাকি সময় অবাধে চলাফেরা করো। আল্লাহ যে আয়াতের শেষে নিজেকে সর্বজ্ঞ, প্রজ্ঞাময় বলেন, সেটাই এই বিধানের গায়ে বসানো সিলমোহর, যার পুরো উদ্দেশ্য ঘরের বিশ্রাম, মর্যাদা আর প্রশান্তি আগলে রাখা।"
          }
        ]
      }
    ]
  },
  "24:59": {
    "sections": [
      {
        "h": {
          "en": "From Three Hours to Every Hour",
          "bn": "তিন সময় থেকে সব সময়ে"
        },
        "p": [
          {
            "en": "Wa idha balagha l-atfalu minkumu l-hulum: and when the children among you reach puberty. The preceding verse, 24:58, had the young of the house ask leave at three private hours and let them come and go freely for the rest of the day. This verse takes up those same children once they are children no longer. Its instruction is brief: fal-yasta'dhinu, then let them ask leave, as those before them asked leave. This time no hours are named.",
            "bn": "ওয়া ইযা বালাগাল আতফালু মিনকুমুল হুলুম: আর তোমাদের শিশুরা যখন সাবালক হয়। এর আগের আয়াত ২৪:৫৮ ঘরের ছোটদের তিনটি নিভৃত সময়ে অনুমতি নিতে বলেছিল, দিনের বাকি সময় তাদের আসা-যাওয়া খোলা রেখেছিল। এ আয়াত কথা বলছে সেই শিশুদের নিয়েই, যখন তারা আর শিশু নেই। নির্দেশটা ছোট: ফাল-ইয়াসতা'যিনূ, তাহলে তারা যেন অনুমতি নেয়, যেমন তাদের আগের লোকেরা অনুমতি নিয়েছে। এবার কোনো সময়ের নাম নেই।"
          },
          {
            "en": "The commentators spell out what that means. Al-Qurtubi sets the two stages side by side: children were told to ask at the three times and were left free otherwise; then, once they come of age, they are put under the same rule as grown men, asking leave at every time. At-Tabari relays it from Ibn 'Abbas (RA): whoever has come of age does not enter upon a man and his household except with leave, in every case. Al-Baghawi, as-Sa'di and al-Muyassar likewise say at all times.",
            "bn": "এর মানে কী, তাফসীরকারেরা তা খুলে বলেন। কুরতুবী দুটি ধাপ পাশাপাশি রাখেন। শিশুদের বলা হয়েছিল তিনটি সময়ে অনুমতি নিতে, অন্য সময়ে তাদের ছাড় ছিল। তারপর সাবালক হলে তাদের উপর বড় পুরুষদের নিয়মই খাটে, অর্থাৎ সব সময়ে অনুমতি নেওয়া। তাবারী ইবন আব্বাস (রাঃ) থেকে একই কথা আনেন: যে সাবালক হয়েছে, সে কোনো অবস্থাতেই অনুমতি ছাড়া কোনো ব্যক্তি ও তার পরিবারের কাছে ঢোকে না। বাগাভী, সা'দী আর মুয়াসসারও বলেন, সব সময়ে।"
          },
          {
            "en": "Nothing else in the home has moved. The rooms, the doors and the faces are the ones this child has always known. As-Sa'di draws the line simply: the detailed ruling of the three hours was for those below puberty, and after puberty there is only the asking of leave. What was once a rule for a few marked moments becomes the ordinary way of coming in to someone, kept by a person old enough to understand why it matters.",
            "bn": "বাড়িতে আর কিছুই বদলায়নি। ঘরগুলো, দরজাগুলো, চেনা মুখগুলো সব আগের মতোই আছে। সা'দী সীমারেখাটা সহজ করে টানেন: তিনটি সময়ের বিস্তারিত বিধান ছিল নাবালকদের জন্য, সাবালক হওয়ার পর আছে শুধু অনুমতি নেওয়া। যা ছিল হাতে গোনা কয়েকটা সময়ের নিয়ম, তা-ই হয়ে গেল কারও কাছে যাওয়ার স্বাভাবিক রীতি। আর তা মেনে চলে এমন একজন, যার এখন বোঝার বয়স হয়েছে এর দাম কোথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far Does It Reach?",
          "bn": "নিয়মটা কত দূর যায়?"
        },
        "p": [
          {
            "en": "Every time, then; but is any moment or any person left out? Here the commentators word things differently. At-Tabari is sweeping about the hours: let them not come in to you at any time except with leave, neither in the three hours of privacy nor outside them. 'Ata', whom he relays through Ibn Jurayj, is sweeping about the people: it is a duty on everyone, once they come of age, to ask leave of whoever it may be.",
            "bn": "তাহলে সব সময়ে। কিন্তু কোনো মুহূর্ত বা কোনো মানুষ কি এর বাইরে থাকে? এখানে তাফসীরকারদের কথার ধরন আলাদা। সময়ের ব্যাপারে তাবারী কোনো ফাঁক রাখেন না: অনুমতি ছাড়া তারা যেন কোনো সময়েই তোমাদের কাছে না ঢোকে, নিভৃতির তিনটি সময়েও না, তার বাইরেও না। ইবন জুরাইজের সূত্রে তিনি আতার যে কথা আনেন, তা ফাঁক রাখে না মানুষের ব্যাপারে: সাবালক হলে সবার উপর ওয়াজিব অনুমতি নেওয়া, যার কাছেই যাওয়া হোক।"
          },
          {
            "en": "Ibn Kathir words it with more distinctions. Asking leave becomes binding on them in every case, he writes, and then he explains what he means by that: with regard to people who are not their close kin, and with regard to the times when a couple is alone together, even outside the three hours. The three wordings are left here as they stand. On none of them may a grown son or daughter treat another person's private moment as open.",
            "bn": "ইবন কাসীর কথাটা বলেন আরেকটু ভাগ করে। তিনি লেখেন, তাদের উপর সব অবস্থায় অনুমতি নেওয়া ওয়াজিব হয়ে যায়। তারপর ব্যাখ্যা করেন এর মানে কী: যারা তাদের নিকটাত্মীয় নয় তাদের বেলায়, আর স্বামী-স্ত্রী যখন একান্তে থাকেন সেই সময়গুলোতে, তিন সময়ের বাইরে হলেও। তিনজনের কথা এখানে যেমন আছে তেমনই রইল। তবে কারও কথাতেই বড় হয়ে যাওয়া ছেলে বা মেয়ে অন্যের নিভৃত মুহূর্তকে খোলা দরজা ভাবতে পারে না।"
          },
          {
            "en": "None of the commentaries read here attaches a saying of the Prophet ﷺ to the words of this verse. The hadith that explains asking leave in general is in Sahih al-Bukhari (6241), and its wording is given in the reflection on 24:27; its gist is that leave was laid down on account of what the eye may fall on. Read beside this verse, it suggests why growing up matters: whoever stands at the door now notices what there is to see, and understands it.",
            "bn": "এখানে পড়া কোনো তাফসীরই এ আয়াতের কথাগুলোর সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয় না। অনুমতি নেওয়ার সাধারণ কারণ জানায় যে হাদীস, তা আছে সহীহ বুখারীতে (৬২৪১), আর তার পুরো কথা দেওয়া আছে ২৪:২৭ আয়াতের আলোচনায়। সারকথা এই: চোখ কোথায় গিয়ে পড়ে, সেই কারণেই অনুমতির বিধান। এ আয়াতের পাশে রেখে পড়লে আঁচ করা যায় বড় হওয়া কেন এত গুরুত্বের। দরজায় যে দাঁড়িয়ে, সে এখন খেয়াল করে, আর যা দেখে তা বোঝেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Are Those Before Them?",
          "bn": "তাদের আগের লোকেরা কারা?"
        },
        "p": [
          {
            "en": "Kama sta'dhana lladhina min qablihim: as those before them asked leave. Who are they? At-Tabari answers from inside the family: the grown ones among a man's children and his relatives. Ibn Kathir carries the same sense from Sa'id ibn Jubayr. Al-Baghawi says, more broadly, the free and the grown. On this reading the newly grown are simply told to do what their elder brothers, sisters and cousins already do when they come to a door.",
            "bn": "কামাসতা'যানাল্লাযীনা মিন কাবলিহিম: যেমন তাদের আগের লোকেরা অনুমতি নিয়েছে। তারা কারা? তাবারী উত্তর খোঁজেন পরিবারের ভেতরেই: ব্যক্তির সন্তান ও আত্মীয়দের মধ্যে যারা বড়। ইবন কাসীর সাঈদ ইবন জুবাইর থেকে একই অর্থ আনেন। বাগাভী আরও ব্যাপক করে বলেন, স্বাধীন ও বড়রা। এই অর্থে সদ্য বড় হওয়াদের সোজা কথায় বলা হচ্ছে, বড় ভাই, বোন, চাচাতো-মামাতো ভাইবোনেরা দরজায় এসে যা করে, তোমরাও তা-ই করো।"
          },
          {
            "en": "As-Sa'di finds them on the page instead. They are the people addressed in 24:27, the believers told not to enter houses other than their own until they have asked leave and greeted those inside. On his reading the young now step into a rule the surah had already given to adults. Al-Baghawi also records another view, introduced only with it is said: that these are the people who were with Ibrahim, Musa and 'Isa (AS). He does not argue for it, and the difference is left open here.",
            "bn": "সা'দী তাদের খুঁজে পান সূরার পাতাতেই। তারা হলেন ২৪:২৭ আয়াতে যাঁদের সম্বোধন করা হয়েছে, সেই মুমিনরা, যাঁদের বলা হয়েছে নিজেদের ঘর ছাড়া অন্য ঘরে অনুমতি না নিয়ে আর ঘরের লোককে সালাম না করে না ঢুকতে। তাঁর মতে সূরা বড়দের যে নিয়ম আগেই দিয়েছে, ছোটরা এখন তাতে শামিল হলো। বাগাভী 'বলা হয়' বলে আরেকটি মতও আনেন: এরা হলেন ইবরাহীম, মূসা ও ঈসা (আঃ)-এর সঙ্গে যাঁরা ছিলেন। এর পক্ষে তিনি কোনো যুক্তি দেন না, আর মতভেদটা এখানে খোলাই রইল।"
          },
          {
            "en": "If the first reading is taken, the comparison asks something of the older ones too. The young are not handed a bare command; they are pointed to people they can watch. A household where the grown children and the parents walk in on each other unannounced has no such example to offer. The verse speaks to those who have just come of age, yet the word as quietly examines everyone who came of age before them.",
            "bn": "প্রথম অর্থটা ধরলে তুলনাটা বড়দের কাছেও কিছু দাবি করে। ছোটদের হাতে শুধু হুকুম ধরিয়ে দেওয়া হয়নি, দেখিয়ে দেওয়া হয়েছে এমন মানুষ, যাদের দেখে শেখা যায়। যে বাড়িতে বড় ছেলেমেয়ে আর মা-বাবা একে অন্যের ঘরে সাড়া না দিয়েই ঢুকে পড়ে, সেখানে দেখানোর মতো কোনো নমুনা নেই। আয়াত কথা বলছে সদ্য সাবালক হওয়াদের নিয়ে। তবু 'যেমন' শব্দটা চুপচাপ যাচাই করে নেয় তাদেরও, যারা আগেই বড় হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "At a Mother's Door",
          "bn": "মায়ের দরজায় দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "Does a grown man ask leave before going in to his own mother? Two early scholars tie this very verse to that question. Sa'id ibn al-Musayyab, in at-Tabari and al-Baghawi, says that a man asks leave of his mother, and that the verse was sent down about precisely this. Az-Zuhri, in al-Qurtubi, says the same: a man asks leave of his mother, and it was with this meaning that the verse came down.",
            "bn": "বড় হয়ে যাওয়া ছেলে কি নিজের মায়ের কাছে যাওয়ার আগে অনুমতি নেবে? প্রথম যুগের দুজন আলেম ঠিক এই প্রশ্নের সঙ্গেই আয়াতটিকে জুড়ে দেন। তাবারী ও বাগাভীর বর্ণনায় সাঈদ ইবনুল মুসাইয়িব বলেন, মানুষ তার মায়ের কাছে যেতেও অনুমতি নেবে, আর আয়াতটি নাযিল হয়েছে এ নিয়েই। কুরতুবীর বর্ণনায় যুহরীও একই কথা বলেন: মানুষ তার মায়ের কাছে যেতে অনুমতি নেবে, আর এ অর্থেই আয়াতটি নাযিল হয়েছে।"
          },
          {
            "en": "Hudhayfa (RA), in al-Baghawi, was asked the same thing: does a man seek leave of his mother? Yes, he answered; if he does not, he will see of her what he would dislike to see. These are reports from a Companion and two early scholars, not sayings of the Prophet ﷺ, and al-Baghawi gives Hudhayfa's answer here without a chain or a grading. The reflection on 24:27 touches the same question through 'Ata' and Ibn Mas'ud (RA).",
            "bn": "বাগাভীর বর্ণনায় হুযাইফা (রাঃ)-কেও একই কথা জিজ্ঞেস করা হয়েছিল: মানুষ কি তার মায়ের কাছে যেতে অনুমতি নেবে? তিনি বললেন, হ্যাঁ। না নিলে সে মায়ের এমন কিছু দেখে ফেলবে, যা দেখা তার নিজেরই অপছন্দ। এগুলো একজন সাহাবী ও প্রথম যুগের দুজন আলেমের কথা, নবী ﷺ-এর হাদীস নয়। হুযাইফার উত্তরটি বাগাভী এখানে সনদ বা মান উল্লেখ না করেই এনেছেন। ২৪:২৭ আয়াতের আলোচনায় আতা ও ইবন মাসউদ (রাঃ)-এর সূত্রে একই প্রশ্ন ছুঁয়ে যাওয়া হয়েছে।"
          },
          {
            "en": "The answer runs against instinct. She raised him, and hers is the one door at which he might feel that no leave is needed. These scholars heard the verse say otherwise. Her nearness to him does not cancel her right to be ready before she is seen, and his love for her is shown in the pause, not in skipping it. What holds at a mother's door will hold more easily at a sister's, a brother's or a grown child's.",
            "bn": "উত্তরটা সহজাত ভাবনার উল্টো দিকে যায়। মা-ই তাকে বড় করেছেন। তাই মনে হতে পারে, অন্তত এই একটা দরজায় অনুমতি লাগে না। এই আলেমরা আয়াতটিতে শুনেছেন অন্য কথা। কাছের মানুষ বলে মায়ের এই হক মুছে যায় না যে, কেউ দেখার আগে তিনি নিজেকে গুছিয়ে নেবেন। আর মায়ের প্রতি ভালোবাসা প্রকাশ পায় ওই থামাটুকুতে, না থেমে ঢুকে পড়ায় নয়। মায়ের দরজায় যে আদব টেকে, বোন, ভাই বা বড় হয়ে যাওয়া সন্তানের দরজায় তা আরও সহজে টিকবে।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on this verse together with 24:58, describes what this can look like for a man coming into his own house, where the women of his close family live. He is advised to make his presence felt, by clearing his throat or by the sound of his steps. It calls this preferable rather than obligatory, though mildly disliked to leave out, and cites Tafsir Mazhari for the reason: someone inside may not be ready to be seen, and even a remote chance of that calls for care.",
            "bn": "মাআরিফুল কুরআন এ আয়াত ও ২৪:৫৮ একসঙ্গে আলোচনা করে দেখায়, নিজের যে বাড়িতে নিকটাত্মীয় নারীরা থাকেন, সেখানে ঢোকার সময় ব্যাপারটা কেমন হতে পারে। পরামর্শ হলো, গলা খাঁকারি দিয়ে বা পায়ের আওয়াজ করে নিজের উপস্থিতি জানান দেওয়া। কিতাবটির মতে এ কাজ ওয়াজিব নয়, উত্তম, তবে ছেড়ে দেওয়া হালকা মাকরূহ। কারণ হিসেবে তাফসীরে মাযহারীর উদ্ধৃতি দেয়: ভেতরে কেউ হয়তো দেখা দেওয়ার মতো অবস্থায় নেই। সম্ভাবনাটা দূরের হলেও সাবধান থাকা চাই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Duty Changes Hands",
          "bn": "দায়িত্ব এবার নিজের কাঁধে"
        },
        "p": [
          {
            "en": "A small word is missing here. In 24:58 the command was li-yasta'dhinkum, let them ask leave of you; in this verse it is fal-yasta'dhinu, let them ask leave. Al-Qurtubi notices that the you has gone and explains why it stood there before: children are not themselves addressed by the law, nor held to its acts of worship. So the earlier wording kept the elders in the sentence, and this one leaves the grown child alone with the command.",
            "bn": "এখানে ছোট একটা শব্দ নেই। ২৪:৫৮ আয়াতে নির্দেশ ছিল লি-ইয়াসতা'যিনকুম, তারা যেন তোমাদের কাছে অনুমতি নেয়। এ আয়াতে আছে ফাল-ইয়াসতা'যিনূ, তারা যেন অনুমতি নেয়। 'তোমাদের' কথাটা যে নেই, কুরতুবী তা খেয়াল করেন, আর আগে কেন ছিল তার কারণও বলেন: শিশুরা নিজেরা শরীয়তের সম্বোধনের পাত্র নয়, ইবাদতের দায়ও তাদের উপর নেই। তাই আগের বাক্যে বড়রা ছিলেন। এই বাক্যে নির্দেশের সামনে বড় হয়ে যাওয়া সন্তান একা।"
          },
          {
            "en": "As-Sa'di hears the earlier verse a little differently. Its words, no blame upon you nor upon them, show, he says, that the young child is addressed as well, just as the guardian is. Al-Qurtubi, then, has the child not yet addressed, and as-Sa'di has the child addressed beside the elder; both views are left standing. They meet at this verse. Until now a parent could be asked why a child had burst in. From now on the young man or woman answers for it.",
            "bn": "সা'দী আগের আয়াতটি একটু অন্যভাবে শোনেন। তাঁর মতে 'তোমাদের উপর কোনো দোষ নেই, তাদের উপরও নেই' কথাটা দেখায়, অভিভাবকের মতো ছোট শিশুও সম্বোধনের মধ্যে আছে। তাহলে কুরতুবীর কাছে শিশু এখনো সম্বোধনের পাত্র নয়, আর সা'দীর কাছে বড়দের পাশাপাশি সেও সম্বোধিত। দুটি মতই এখানে বহাল রইল। এ আয়াতে এসে দুজন এক জায়গায় মেলেন। এতদিন শিশু হুট করে ঢুকে পড়লে জবাব চাওয়া যেত মা-বাবার কাছে। এখন থেকে জবাব দেবে সেই তরুণ বা তরুণী নিজে।"
          }
        ]
      },
      {
        "h": {
          "en": "Taught Before It Is Owed",
          "bn": "ওয়াজিব হওয়ার আগেই শেখানো"
        },
        "p": [
          {
            "en": "A habit owed at puberty cannot begin on that day. From the two verses together as-Sa'di draws the lesson that a child's guardian is charged with teaching knowledge and good manners, because God addressed the adults about the children's asking, and that cannot happen without teaching and training. Ma'arif al-Qur'an compares it with prayer, which a hadith has parents teach from the age of seven; that report is given in the reflection on 66:6.",
            "bn": "যে অভ্যাস সাবালক হলে ওয়াজিব, তা ঠিক সেই দিন থেকে শুরু করা যায় না। দুই আয়াত মিলিয়ে সা'দী এই শিক্ষা নেন যে, শিশুকে দ্বীনের জ্ঞান ও আদব শেখানোর দায়িত্ব অভিভাবকের। কারণ শিশুদের অনুমতি নেওয়ার কথা আল্লাহ বলেছেন বড়দের সম্বোধন করে, আর শেখানো ও গড়ে তোলা ছাড়া তা সম্ভব নয়। মাআরিফুল কুরআন একে তুলনা করে নামাযের সঙ্গে, হাদীসে যা ৭ বছর বয়স থেকে শেখাতে বলা হয়েছে। হাদীসটি আছে ৬৬:৬ আয়াতের আলোচনায়।"
          },
          {
            "en": "How early should it start? Al-Qurtubi relates that Abu Ishaq al-Fazari asked al-Awza'i what marks the child who is to ask leave. Four years, he said, and such a child does not go in to a woman until he has asked. Ibn Kathir relates, through al-Awza'i from Yahya ibn Abi Kathir, the two steps in order: the young boy asks leave of his parents at the three private hours, and once he comes of age he asks at every time. The figure is one scholar's answer; the verse names no age.",
            "bn": "কত আগে শুরু করা উচিত? কুরতুবী বর্ণনা করেন, আবু ইসহাক আল-ফাযারী আওযাঈকে জিজ্ঞেস করেছিলেন, কোন বয়সের শিশু অনুমতি নেবে। তিনি বললেন, ৪ বছর, আর এমন শিশু অনুমতি না নিয়ে কোনো নারীর কাছে ঢুকবে না। ইবন কাসীর আওযাঈর সূত্রে ইয়াহইয়া ইবন আবী কাসীর থেকে দুটি ধাপ পরপর আনেন: ছোট ছেলে মা-বাবার কাছে অনুমতি নেবে নিভৃতির তিনটি সময়ে, আর সাবালক হলে সব সময়ে। বয়সের হিসাবটা একজন আলেমের উত্তর, আয়াত কোনো বয়স বলে না।"
          },
          {
            "en": "As-Sa'di has a word for whoever does the teaching. When God gave the ruling in 24:58 He gave its reason with it, three times of privacy for you; so a teacher or preacher should join a ruling to its basis and its purpose, and not throw it down bare. A parent can do the same: knock, because people rest and change and wish to be ready. He adds that a child may be asked for ordinary help about the house, so long as it does not burden him.",
            "bn": "যিনি শেখান, তাঁর জন্যও সা'দীর একটা কথা আছে। ২৪:৫৮ আয়াতে আল্লাহ বিধান দেওয়ার সঙ্গে কারণটাও বলে দিয়েছেন: এ তিনটি তোমাদের নিভৃতির সময়। তাই শিক্ষক বা ওয়ায়েযের উচিত বিধানের সঙ্গে তার দলিল আর উদ্দেশ্য জুড়ে দেওয়া, শুকনো হুকুম ছুড়ে না দেওয়া। মা-বাবাও তা পারেন: কড়া নাড়ো, কারণ মানুষ বিশ্রাম নেয়, কাপড় বদলায়, একটু গুছিয়ে নিতে চায়। তিনি আরও বলেন, শিশুকে ঘরের সাধারণ কাজে লাগানো যায়, যদি তা তার জন্য কষ্টকর না হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Is Childhood Over?",
          "bn": "শৈশব ফুরায় কখন?"
        },
        "p": [
          {
            "en": "Al-hulum is the word for the bodily sign that childhood has ended. Al-Muyassar adds what it brings: the age at which a person is charged with the rulings of the faith. As-Sa'di says the sign itself is agreed upon, and every ruling tied to maturity takes effect with it; what is disputed is whether maturity can also be settled in other ways, such as by years. The ages the jurists named are set out in the reflection on 4:5 and 4:6.",
            "bn": "আল-হুলুম হলো শৈশব শেষ হওয়ার শারীরিক লক্ষণের নাম। এর সঙ্গে কী আসে, মুয়াসসার তা যোগ করে: এই বয়সে মানুষের উপর শরীয়তের বিধান বর্তায়। সা'দী বলেন, লক্ষণটি নিয়ে সবাই একমত, আর সাবালকত্বের সঙ্গে বাঁধা প্রতিটি বিধান এতেই কার্যকর হয়। মতভেদ আছে অন্য কিছু দিয়ে, যেমন বয়সের হিসাব দিয়ে, সাবালকত্ব ধরা যায় কি না তা নিয়ে। ফকীহরা কোন কোন বয়সের কথা বলেছেন, তা আছে ৪:৫ ও ৪:৬ আয়াতের আলোচনায়।"
          },
          {
            "en": "The verse speaks only of children, though 24:58 had also named the bondservants of the household of that time. At-Tabari explains the silence: for them, old and young alike, the rule stayed at the three hours. 'Ata', as al-Qurtubi quotes him, makes the duty fall on all who come of age, free or bondservant. Both describe homes of their own age, and nothing here licenses holding any person in bondage today.",
            "bn": "আয়াতে শুধু শিশুদের কথা আছে, অথচ ২৪:৫৮ সে যুগের ঘরের দাস-দাসীদের নামও নিয়েছিল। কেন এবার তাদের কথা নেই, তাবারী তা বোঝান: ছোট হোক বা বড়, তাদের বেলায় বিধান তিনটি সময়েই রয়ে গেছে। আর কুরতুবীর উদ্ধৃতিতে আতা বলেন, সাবালক হলে দায়িত্বটা সবার, স্বাধীন হোক বা দাস। দুজনেই নিজেদের যুগের ঘরের কথা বলছেন। আজ কোনো মানুষকে দাসত্বে রাখার অনুমতি এখানে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "His Verses, His Knowledge",
          "bn": "তাঁর আয়াত, তাঁর জ্ঞান"
        },
        "p": [
          {
            "en": "Thus does Allah make clear to you His verses. The verse before ended almost word for word the same, but said the verses; here they are His. The commentaries read here do not explain the change, so it is only noted. At-Tabari takes His verses as His rulings and the laws of His religion, made clear just as He made clear the matter of these children. Al-Baghawi first says His proofs, then records another view: His rulings.",
            "bn": "এভাবেই আল্লাহ তোমাদের জন্য তাঁর আয়াতগুলো স্পষ্ট করেন। আগের আয়াতের শেষটাও প্রায় হুবহু এমন, শুধু সেখানে ছিল 'আয়াতগুলো', আর এখানে 'তাঁর আয়াতগুলো'। এখানে পড়া তাফসীরগুলো এই বদলের কোনো ব্যাখ্যা দেয় না, তাই শুধু উল্লেখ করা হলো। তাবারীর মতে এর অর্থ তাঁর বিধান ও তাঁর দ্বীনের শরীয়ত, যা তিনি এই শিশুদের ব্যাপারটার মতোই স্পষ্ট করে দেন। বাগাভী প্রথমে বলেন তাঁর প্রমাণগুলো, তারপর আরেকটি মত আনেন: তাঁর বিধান।"
          },
          {
            "en": "And Allah is Knowing, Wise: Knowing what sets His creation right, says at-Tabari, and Wise in how He directs it. He who knows what lies behind every closed door asks the grown child to stop at it. The rule is there so that members of a family guard each other. It gives no licence to spy on a son or daughter, to shame them for growing up, or to hold them under suspicion. After it, 24:60 turns to an easing for women in old age.",
            "bn": "আর আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময়। তাবারীর কথায়, কিসে তাঁর সৃষ্টির কল্যাণ তা তিনি জানেন, আর সৃষ্টি পরিচালনায় তিনি প্রজ্ঞাময়। প্রতিটি বন্ধ দরজার ওপাশে কী আছে তা যিনি জানেন, তিনিই বড় হওয়া সন্তানকে দরজায় থামতে বলছেন। পরিবারের লোক যেন একে অন্যকে আগলে রাখে, নিয়মটা সেজন্যই। ছেলে বা মেয়ের উপর গোয়েন্দাগিরি করা, বড় হয়ে ওঠা নিয়ে তাকে লজ্জা দেওয়া বা সন্দেহের চোখে রাখার কোনো অনুমতি এতে নেই। এর পরে ২৪:৬০ আসে বয়স্ক নারীদের জন্য এক সহজতা নিয়ে।"
          }
        ]
      }
    ]
  },
  "24:60": {
    "sections": [
      {
        "h": {
          "en": "Easing After the Private Hours",
          "bn": "নিভৃত সময়ের পর আরেক সহজতা"
        },
        "p": [
          {
            "en": "Wa-l-qawa'idu mina n-nisa': and the women who have sat down, from among women. The verse follows two on asking leave inside the household: 24:58 on the three private hours, and 24:59 on children who reach puberty, which closes, 'Thus does Allah make clear to you His verses; and Allah is Knowing and Wise.' Ma'arif al-Qur'an counts two exemptions in the surah's earlier rules on covering, then calls this verse a third, granted on the basis of a woman's own situation.",
            "bn": "ওয়াল-কাওয়াইদু মিনান-নিসা: আর নারীদের মধ্যে যাঁরা বসে গেছেন। এর আগের দুই আয়াত ঘরের ভেতরে অনুমতি চাওয়া নিয়ে। ২৪:৫৮ আয়াতে তিনটি নিভৃত সময়ের কথা, আর ২৪:৫৯ আয়াতে প্রাপ্তবয়স্ক হয়ে ওঠা সন্তানদের কথা, যার শেষে আছে: এভাবে আল্লাহ তোমাদের জন্য তাঁর আয়াতসমূহ স্পষ্ট করে বর্ণনা করেন, আর আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময়। মাআরিফুল কুরআন বলে, আবরণের বিধানে সূরাটি আগেই দুটি ছাড় দিয়েছে। এ আয়াত তৃতীয় ছাড়, যার ভিত্তি নারীর নিজের অবস্থা।"
          },
          {
            "en": "The verse has four parts. Falaysa 'alayhinna junahun: there is no blame on them, which at-Tabari glosses as no constraint and no sin, in laying aside their garments. A condition follows at once: ghayra mutabarrijatin bi-zina, not displaying adornment. Then a preference: wa an yasta'fifna khayrun lahunna, and that they hold back is better for them. Last come two names: Allah is Hearing, Knowing. Each part has drawn its own discussion, and the sections below take them in turn.",
            "bn": "আয়াতটির চারটি অংশ। প্রথমে ফালাইসা আলাইহিন্না জুনাহুন: তাঁদের উপর কোনো দোষ নেই। তাবারী এর ব্যাখ্যা দেন, কোনো সংকীর্ণতা নেই, কোনো গুনাহও নেই, কাপড় খুলে রাখায়। সঙ্গে সঙ্গেই শর্ত: গাইরা মুতাবাররিজাতিন বিযীনাহ, সাজসজ্জা প্রদর্শন না করে। তারপর একটি উত্তম পথের কথা: ওয়া আন ইয়াসতা'ফিফনা খাইরুল লাহুন্না, সংযত থাকা তাঁদের জন্য উত্তম। শেষে আল্লাহর দুটি নাম: তিনি সর্বশ্রোতা, সর্বজ্ঞ। প্রতিটি অংশ নিয়েই আলাদা আলোচনা আছে, নিচের অংশগুলো একে একে সেগুলো দেখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Women Who Have Sat Down",
          "bn": "যাঁরা বয়সে বসে গেছেন"
        },
        "p": [
          {
            "en": "Who are al-qawa'id? Most commentators tie the word to the body. At-Tabari: women who have sat down from bearing children because of age, so that they neither menstruate nor give birth. Ibn Kathir relays the same from Sa'id ibn Jubayr, Muqatil ibn Hayyan, Qatada and ad-Dahhak: women whose menstruation has stopped and who have despaired of a child. Al-Baghawi agrees, and al-Qurtubi describes old women who have sat down from moving about, from childbearing and from menstruation, calling this the view of most scholars.",
            "bn": "কাওয়াইদ কারা? বেশির ভাগ তাফসীরকার শব্দটিকে শরীরের অবস্থার সঙ্গে জুড়েছেন। তাবারী বলেন, যাঁরা বার্ধক্যের কারণে সন্তান জন্মদান থেকে বসে গেছেন, ফলে তাঁদের আর হায়েযও হয় না, সন্তানও হয় না। ইবন কাসীর সাঈদ ইবন জুবায়র, মুকাতিল ইবন হাইয়ান, কাতাদা ও দাহহাক থেকে একই কথা আনেন: যাঁদের হায়েয বন্ধ হয়ে গেছে আর সন্তানের আশা ফুরিয়েছে। বাগাভীও তা-ই বলেন। কুরতুবী বলেন, এঁরা সেই বৃদ্ধা, বয়সের কারণে যাঁদের চলাফেরা কমে গেছে, সন্তান জন্মদান ও হায়েযও থেমে গেছে। তাঁর ভাষায়, এটাই অধিকাংশ আলিমের মত।"
          },
          {
            "en": "Two narrower or different lines are recorded. Abu 'Ubayda, in al-Qurtubi, defined them as women past childbearing alone; al-Qurtubi then quotes al-Mahdawi's objection that this is not right, since a woman may stop bearing children while still being desired. Rabi'a, cited by both al-Qurtubi and al-Baghawi, defined them as women so aged that men find them unappealing when they see them. Al-Baghawi draws the consequence: a woman in whom some beauty remains, and who is still an object of desire, is not within this verse.",
            "bn": "এর পাশে আরও দুটি মত পাওয়া যায়। কুরতুবীর বর্ণনায় আবূ উবাইদা বলেছেন, এঁরা শুধু সন্তান জন্মদানের বয়স পেরোনো নারী। কুরতুবী এরপর মাহদাভীর আপত্তি তুলে ধরেন: কথাটা ঠিক নয়, কারণ সন্তান জন্মদান থেমে গেলেও একজন নারী তখনো আকর্ষণীয় থাকতে পারেন। রাবীআর সংজ্ঞা কুরতুবী ও বাগাভী দুজনেই এনেছেন: এঁরা এতটাই বৃদ্ধা যে পুরুষেরা দেখলে আর আকর্ষণ বোধ করে না। বাগাভী এর ফলটাও বলে দেন। যাঁর মধ্যে সৌন্দর্যের কিছু বাকি আছে, যিনি এখনো আকর্ষণের পাত্র, তিনি এ আয়াতের আওতায় পড়েন না।"
          },
          {
            "en": "As-Sa'di and al-Muyassar describe them by desire rather than by the body: women who have sat down from intimacy and desire, who neither seek marriage nor are sought for it. As-Sa'di gives two reasons a woman may be so: she is old and no longer desired, or her appearance is such that she neither desires nor is desired. The definitions therefore run from a bodily marker to the absence of desire on either side. Since this sets whom the concession covers, the difference stands as the commentators left it.",
            "bn": "সা'দী ও মুয়াসসার শরীরের চেয়ে আকাঙ্ক্ষার দিক থেকে বর্ণনা দেন: যাঁরা দাম্পত্য সুখ ও কামনা থেকে বসে গেছেন, বিয়ে চান না, কেউ তাঁদের বিয়ের প্রস্তাবও দেয় না। সা'দী এমন হওয়ার দুটি কারণ বলেন। হয় তিনি বৃদ্ধা, তাঁর প্রতি আর আকর্ষণ নেই। নয়তো তাঁর গড়ন এমন যে তিনি নিজেও কামনা করেন না, তাঁকেও কেউ কামনা করে না। ফলে সংজ্ঞাগুলো শরীরের একটি চিহ্ন থেকে শুরু করে দুই দিকেই আকাঙ্ক্ষার অনুপস্থিতি পর্যন্ত ছড়ানো। ছাড়টি কাদের জন্য, তা এ থেকেই ঠিক হয়, তাই মতভেদটা তাফসীরকারেরা যেমন রেখেছেন তেমনই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Qa'id With No Feminine Ending",
          "bn": "স্ত্রীবাচক চিহ্নহীন কাইদ"
        },
        "p": [
          {
            "en": "The singular is qa'id, and al-Qurtubi notes that it has no feminine ending: dropping it shows that this is the sitting of old age, just as the Arabs say hamil, without the ending, of a woman carrying a child. With the ending, qa'ida means a woman sitting in her house. Al-Baghawi cites Ibn Qutayba: an aged woman is called qa'id because she sits so much. Al-Qurtubi adds that the Arabs call an old woman who has put off her khimar wadi', she who has laid down.",
            "bn": "একবচনে শব্দটি কাইদ। কুরতুবী লক্ষ করেন, এতে স্ত্রীবাচক চিহ্ন নেই। চিহ্নটি বাদ পড়ায় বোঝা যায়, এ বসা বার্ধক্যের বসা। আরবরা যেমন গর্ভবতী নারীকে চিহ্ন ছাড়াই হামিল বলে। চিহ্ন যোগ করলে কাইদা মানে ঘরে বসে থাকা নারী। বাগাভী ইবন কুতাইবার কথা আনেন: বয়স্কা নারীকে কাইদ বলা হয় কারণ তিনি বেশি সময় বসে থাকেন। কুরতুবী আরও বলেন, যে বৃদ্ধা নারী খিমার নামিয়ে রেখেছেন, আরবরা তাঁকে বলে ওয়াদি', অর্থাৎ যিনি নামিয়ে রেখেছেন।"
          },
          {
            "en": "Then alla-ti la yarjuna nikahan, who do not hope for marriage. Mujahid, in at-Tabari, says simply: they do not want it. At-Tabari reads it as despair of husbands, so that they do not long for them, and Ibn Kathir as having no remaining eagerness to marry. Al-Baghawi says they do not want men because of their age. As-Sa'di and al-Muyassar make it two-sided: they do not seek marriage and are not sought. The verse itself frames the matter by the women's own hope.",
            "bn": "তারপর আল্লাতী লা ইয়ারজূনা নিকাহা: যাঁরা বিয়ের আশা রাখেন না। তাবারীর বর্ণনায় মুজাহিদ সোজা বলেন: তাঁরা বিয়ে চান না। তাবারী বলেন, স্বামী পাওয়ার আশা তাঁদের ফুরিয়েছে, তাই আর আকাঙ্ক্ষাও নেই। ইবন কাসীরের ভাষায়, বিয়ের প্রতি কোনো আগ্রহ তাঁদের আর অবশিষ্ট নেই। বাগাভী বলেন, বয়সের কারণে তাঁরা পুরুষের প্রতি আগ্রহী নন। সা'দী ও মুয়াসসার দুই দিক থেকেই দেখেন: তাঁরা বিয়ে চান না, তাঁদেরও কেউ চায় না। আয়াত নিজে কথাটা বলেছে নারীদের নিজেদের আশার ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wrap Above the Khimar",
          "bn": "খিমারের উপরের চাদর"
        },
        "p": [
          {
            "en": "Which garments may be laid aside? At-Tabari's own answer is their jilbabs: the qina' worn over the khimar, and the rida' worn over the clothes. There is no blame, he says, in laying these aside before mahram men and before non-mahram strangers, so long as there is no display. He then gives Ibn Mas'ud by several chains. One has 'the jilbab or the rida'', with a note that Sufyan was unsure which; others have 'the rida'', 'the milhafa', a wrapping sheet, and 'the jilbab'.",
            "bn": "কোন কাপড় খুলে রাখা যাবে? তাবারীর নিজের উত্তর: তাঁদের জিলবাব। অর্থাৎ খিমারের উপরে পরা কিনা', আর অন্য কাপড়ের উপরে জড়ানো রিদা। তিনি বলেন, মাহরাম পুরুষ ও গায়রে মাহরাম অপরিচিতদের সামনে এগুলো খুলে রাখায় দোষ নেই, যদি সাজ দেখানো না হয়। এরপর তিনি ইবন মাসউদ (রাঃ)-এর কথা কয়েকটি সনদে আনেন। একটিতে আছে: জিলবাব অথবা রিদা, আর সঙ্গে টীকা যে সুফইয়ান নিশ্চিত ছিলেন না কোনটি। অন্যগুলোতে আছে রিদা, মিলহাফা অর্থাৎ গা ঢাকার চাদর, আর জিলবাব।"
          },
          {
            "en": "At-Tabari also relays Ibn 'Abbas: such a woman may sit in her house in a dir' and khimar and lay aside the jilbab, so long as she does not display what Allah dislikes. For Mujahid it is their jilbabs, and in the house and the inner room, as one chain adds. Ash-Sha'bi: the woman who has grown frail and not married lays aside the jilbab. Sa'id ibn Jubayr: the rida'. Ibn Kathir adds Ibn 'Umar, al-Hasan, an-Nakha'i, Qatada, az-Zuhri, al-Awza'i and others to this view.",
            "bn": "তাবারী ইবন আব্বাস (রাঃ)-এর কথাও আনেন: এমন নারী নিজের ঘরে দির' ও খিমার পরে বসতে পারেন, জিলবাব খুলে রাখতে পারেন, যতক্ষণ না আল্লাহর অপছন্দের কিছু প্রদর্শন করেন। মুজাহিদের মতে, এ হলো তাঁদের জিলবাব। একটি সনদে আরও আছে: বাড়িতে ও ভেতরের কামরায়। শা'বী বলেন, যে নারী বয়সে অক্ষম হয়েছেন আর বিয়ে হয়নি, তিনি জিলবাব খুলে রাখবেন। সাঈদ ইবন জুবায়রের মতে, এ হলো রিদা। ইবন কাসীর এ মতের সঙ্গে ইবন উমার (রাঃ), হাসান, নাখঈ, কাতাদা, যুহরী, আওযাঈ ও আরও অনেকের নাম যোগ করেন।"
          },
          {
            "en": "On this view the khimar stays. Ibn Kathir relays Abu Salih: she lays aside the jilbab and stands before a man in her dir' and khimar. From Sa'id ibn Jubayr and others he adds that she may lay it aside before a stranger or anyone else, once a thick khimar is on her. Al-Baghawi states it outright: as for the khimar, laying it aside is not allowed. Al-Qurtubi calls this the correct view, crediting Ibn Mas'ud, Ibn Jubayr and others: she is like a young woman in covering, except for the jilbab.",
            "bn": "এ মতে খিমার থেকে যায়। ইবন কাসীর আবূ সালিহের কথা আনেন: তিনি জিলবাব খুলে রাখবেন, আর দির' ও খিমার পরে পুরুষের সামনে দাঁড়াবেন। সাঈদ ইবন জুবায়র ও অন্যদের থেকে তিনি যোগ করেন, গায়ে মোটা খিমার থাকলে অপরিচিত বা যে কারও সামনে জিলবাব খুলে রাখায় আপত্তি নেই। বাগাভী সরাসরি বলেন: খিমার খুলে রাখা জায়েয নয়। কুরতুবী একে সঠিক মত বলেন, আর কৃতিত্ব দেন ইবন মাসউদ (রাঃ), ইবন জুবায়র ও অন্যদের। তাঁর কথায়, আবরণে তিনি তরুণীরই মতো, শুধু জিলবাবটুকু বাদে।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Khimar Is Set Down",
          "bn": "যে মতে খিমারও নামে"
        },
        "p": [
          {
            "en": "The other side is also on record. At-Tabari relays Ibn Zayd: the garment is the khimar. She who does not hope for marriage has reached the point where she has no need of men, nor men of her; when women reach that, they lay aside the khimar, without display. Ibn Zayd adds that his father used to say all of this. Al-Qurtubi reports a group who held that if such a woman's hair shows there is no harm, so that on their view she may lay aside the khimar.",
            "bn": "অন্য মতটিও লিপিবদ্ধ আছে। তাবারী ইবন যায়দের কথা আনেন: এখানে কাপড় মানে খিমার। যিনি বিয়ের আশা রাখেন না, তিনি এমন পর্যায়ে পৌঁছেছেন যে পুরুষের প্রতি তাঁর কোনো প্রয়োজন নেই, তাঁর প্রতিও পুরুষের নেই। নারীরা এ পর্যায়ে পৌঁছালে সাজ না দেখিয়ে খিমার খুলে রাখতে পারেন। ইবন যায়দ বলেন, তাঁর বাবাও এ সবই বলতেন। কুরতুবী একদল লোকের মত উল্লেখ করেন: এমন নারীর চুল দেখা গেলে দোষ নেই। সে হিসেবে তাঁদের মতে তিনি খিমারও খুলে রাখতে পারেন।"
          },
          {
            "en": "As-Sa'di reads the garments as the outer ones, such as the khimar, the garment named in 24:31, and says these women may uncover their faces, since the feared harm is safe both from them and for them. Ma'arif al-Qur'an frames it differently: for such a woman strangers are treated like mahrams, so she need not cover before them what need not be covered before mahrams. 'Ata', in al-Qurtubi, limited it to their homes, outside which the jilbab stays; al-Qurtubi finds what follows from that far-fetched. The article records each side and settles none.",
            "bn": "সা'দীর মতে, এখানে কাপড় মানে বাইরের পোশাক, যেমন খিমার, ২৪:৩১ আয়াতে যার নাম এসেছে। তিনি বলেন, এই নারীরা মুখ খোলা রাখতে পারেন, কারণ যে ক্ষতির আশঙ্কা, তা থেকে তাঁরাও নিরাপদ, তাঁদের দিক থেকেও নিরাপদ। মাআরিফুল কুরআন বিষয়টি দেখে ভিন্নভাবে: এমন নারীর জন্য অপরিচিতরা মাহরামের মতো, তাই মাহরামের সামনে যা ঢাকতে হয় না, তাদের সামনেও তা ঢাকতে হবে না। কুরতুবীর বর্ণনায় আতা এ ছাড় ঘরের ভেতরে সীমিত রেখেছেন, বাইরে গেলে জিলবাব খোলা চলবে না। কুরতুবী এর পরিণতিকে দূরবর্তী মনে করেন। এ লেখা প্রতিটি মত তুলে রাখল, কোনোটির পক্ষে রায় দিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reported Readings, One Exception",
          "bn": "বর্ণিত পাঠ, একটি ব্যতিক্রম"
        },
        "p": [
          {
            "en": "Several Companions are reported to have read the phrase differently. Al-Qurtubi gives an yada'na min thiyabihinna, some of their garments, from Ibn Mas'ud, Ubayy and Ibn 'Abbas, with Ibn 'Abbas explaining it as the jilbab; he also reports min jalabibihinna, of their jilbabs, and wa an yata'affafna from Ibn Mas'ud. At-Tabari has ash-Sha'bi credit min to Ubayy. The commentators use these reported readings to explain the verse; what is recited is an yada'na thiyabahunna and wa an yasta'fifna.",
            "bn": "কয়েকজন সাহাবী বাক্যটি ভিন্নভাবে পড়েছেন বলে বর্ণিত আছে। কুরতুবী ইবন মাসউদ, উবাই ও ইবন আব্বাস (রাঃ) থেকে আনেন আন ইয়াদা'না মিন সিয়াবিহিন্না, অর্থাৎ তাঁদের কিছু কাপড়। ইবন আব্বাস (রাঃ) এর ব্যাখ্যা দেন জিলবাব বলে। ইবন মাসউদ (রাঃ) থেকে কুরতুবী আরও আনেন মিন জালাবীবিহিন্না, অর্থাৎ তাঁদের জিলবাব থেকে, আর ওয়া আন ইয়াতাআফফাফনা। তাবারীর বর্ণনায় শা'বী মিন শব্দটি উবাই (রাঃ)-এর পাঠ বলে উল্লেখ করেন। তাফসীরকারেরা এসব বর্ণিত পাঠ আয়াত বোঝাতে ব্যবহার করেন। তিলাওয়াত হয় আন ইয়াদা'না সিয়াবাহুন্না ও ওয়া আন ইয়াসতা'ফিফনা দিয়েই।"
          },
          {
            "en": "Ibn Kathir also cites Abu Dawud, who records from Ibn 'Abbas (Abu Dawud 4111): The verse: \"And say to the believing women that they should lower gaze was partly abrogated by the verse: \"Such elderly women as are past the prospect of marriage.\" The Arabic of the report says 24:31 was abrogated and an exception made from it. This is Ibn 'Abbas's own reading of how the two verses meet, not a saying of the Prophet ﷺ, and no tafsir read for this verse attaches to it any saying of the Prophet ﷺ.",
            "bn": "ইবন কাসীর আবূ দাউদের বর্ণনাও আনেন। আবূ দাউদ ইবন আব্বাস (রাঃ) থেকে লিপিবদ্ধ করেছেন (আবূ দাউদ ৪১১১): মুমিন নারীদের বলো তারা যেন দৃষ্টি নত রাখে, এ আয়াতের বিধান রহিত হয়েছে, আর তা থেকে ব্যতিক্রম করা হয়েছে এ আয়াত দিয়ে: নারীদের মধ্যে যাঁরা বসে গেছেন, যাঁরা বিয়ের আশা রাখেন না (আমাদের অনুবাদ)। অর্থাৎ ২৪:৩১ আয়াতের সাধারণ বিধান থেকে এ আয়াত একটি অংশ আলাদা করেছে। দুই আয়াত কীভাবে মেলে, এ তাঁর নিজের বোঝাপড়া, নবী ﷺ-এর বাণী নয়। এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো বাণী যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Laid Aside, Not Laid Open",
          "bn": "খুলে রাখা, মেলে ধরা নয়"
        },
        "p": [
          {
            "en": "Ghayra mutabarrijatin bi-zina sets the limit. At-Tabari: there is no blame in laying aside their wraps when they do not mean, by doing so, to show men the adornment on them; and tabarruj is a woman showing of her beauty what she ought to cover. Sa'id ibn Jubayr, in Ibn Kathir: they should not make a display by laying aside the jilbab so that their adornment is seen. Al-Baghawi says the same. The permission turns on what the woman intends.",
            "bn": "গাইরা মুতাবাররিজাতিন বিযীনাহ, এখানেই সীমা টানা। তাবারী বলেন, চাদর খুলে রাখায় দোষ নেই যদি তা করে পুরুষদের সামনে নিজের সাজ দেখানোর উদ্দেশ্য না থাকে। আর তাবাররুজ মানে নারী তাঁর সৌন্দর্যের এমন কিছু প্রকাশ করা, যা ঢেকে রাখা উচিত। ইবন কাসীরের বর্ণনায় সাঈদ ইবন জুবায়র বলেন, জিলবাব খুলে এমনভাবে নিজেকে প্রদর্শন করবেন না যাতে তাঁদের সাজ দেখা যায়। বাগাভীও একই কথা বলেন। অনুমতিটা তাই ঝুলে আছে নারীর নিয়তের উপর।"
          },
          {
            "en": "Al-Qurtubi takes tabarruj from buruj: it is uncovering and appearing to the eyes, as with buruj mushayyada, lofty towers, and the towers of the sky and of city walls, with nothing in front to screen them. As-Sa'di explains why the condition was needed: lifting the blame might be taken to allow anything, so the verse guards against that. Mere adornment on a woman, he adds, even when she is covered and even when she is not desired, can still draw an onlooker into trouble.",
            "bn": "কুরতুবী তাবাররুজ শব্দটি বুরূজ থেকে নেন: খুলে যাওয়া, চোখের সামনে প্রকাশ পাওয়া। যেমন বুরূজুম মুশাইয়াদা, সুউচ্চ দুর্গ, কিংবা আকাশের বুরূজ ও নগরপ্রাচীরের বুরূজ, যাদের সামনে আড়াল করার কিছু নেই। শর্তটি কেন দরকার ছিল, সা'দী তা বুঝিয়ে বলেন। দোষ তুলে নেওয়া থেকে কেউ ভাবতে পারত সবকিছুই জায়েয, তাই আয়াত আগেভাগে সে পথ বন্ধ করেছে। তিনি আরও বলেন, নারীর গায়ে শুধু সাজ থাকাই, তিনি ঢাকা থাকলেও, তাঁর প্রতি আকর্ষণ না থাকলেও, দর্শককে বিপদে ফেলতে পারে।"
          },
          {
            "en": "Ibn Kathir relays two scenes. Asked about henna, dyes, earrings, anklets, gold rings and thin clothes, 'A'isha told the women: 'Your story is all one: Allah has made adornment lawful for you, not as a display' (our translation). As-Suddi recalls a partner, Muslim, freedman of Hudhayfa ibn al-Yaman's wife, who came to market with henna on his hand from dyeing her hair. As-Suddi objected and was taken to her. She said: 'I am one of the qawa'id who do not hope for marriage, and Allah has said about that what you have heard' (our translation).",
            "bn": "ইবন কাসীর দুটি ঘটনা আনেন। মেহেদি, রং, কানের দুল, নূপুর, সোনার আংটি আর পাতলা কাপড় সম্পর্কে জিজ্ঞেস করা হলে আয়েশা (রাঃ) নারীদের বলেন: তোমাদের সবার কাহিনি একই। আল্লাহ তোমাদের জন্য সাজ হালাল করেছেন, প্রদর্শনের জন্য নয় (আমাদের অনুবাদ)। সুদ্দী তাঁর এক অংশীদার মুসলিমের কথা বলেন, যিনি হুযাইফা ইবনুল ইয়ামান (রাঃ)-এর স্ত্রীর মুক্ত দাস। একদিন তিনি হাতে মেহেদির দাগ নিয়ে বাজারে আসেন, মনিবের চুলে রং দিয়ে। সুদ্দী আপত্তি করলে তাঁকে তাঁর কাছে নিয়ে যাওয়া হয়। তিনি বলেন: আমি সেই কাওয়াইদের একজন, যারা বিয়ের আশা রাখে না, আর এ বিষয়ে আল্লাহ যা বলেছেন তা তো তুমি শুনেছ (আমাদের অনুবাদ)।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding Back Is Better",
          "bn": "সংযমেই বেশি কল্যাণ"
        },
        "p": [
          {
            "en": "Wa an yasta'fifna khayrun lahunna. Each reading of the garment carries into this clause. For Mujahid, holding back means wearing their jilbabs; for ash-Sha'bi, leaving the garments on; for Ibn Zayd, keeping the khimar on her head. At-Tabari: if they refrain from laying aside their jilbabs and wraps and keep them on, that is better than laying them aside. Ibn Kathir: leaving them on, even though removal is allowed, is better and more excellent for them.",
            "bn": "ওয়া আন ইয়াসতা'ফিফনা খাইরুল লাহুন্না। কাপড়ের প্রতিটি ব্যাখ্যা এ অংশেও এসে পড়ে। মুজাহিদের মতে সংযম মানে জিলবাব পরে থাকা। শা'বীর মতে কাপড় খুলে না রাখা। ইবন যায়দের মতে মাথায় খিমার রাখা। তাবারী বলেন, জিলবাব ও চাদর খুলে না রেখে যদি তাঁরা পরেই থাকেন, তবে খুলে রাখার চেয়ে সেটাই উত্তম। ইবন কাসীরের ভাষায়, খুলে রাখা জায়েয হলেও না খোলাই তাঁদের জন্য উত্তম ও অধিক মর্যাদার।"
          },
          {
            "en": "Others widen the word. Al-Qurtubi: their guarding themselves, refraining from laying the garments aside, and keeping to what young women keep to, is better for them. As-Sa'di defines isti'faf as seeking chastity by taking up its means, among them marriage, and leaving what may lead to temptation. Ma'arif al-Qur'an: it is better for them to avoid appearing before non-mahrams altogether. In every reading the verse first grants the ease and then names a better way, leaving the choice with the women themselves.",
            "bn": "কেউ কেউ শব্দটিকে আরও প্রশস্ত করেন। কুরতুবী বলেন, নিজেদের হেফাজত করা, কাপড় খুলে রাখা থেকে বিরত থাকা আর তরুণীরা যা মেনে চলেন তা মেনে চলাই তাঁদের জন্য উত্তম। সা'দীর কাছে ইসতি'ফাফ মানে পবিত্রতার উপায় গ্রহণ করে পবিত্রতা চাওয়া, যার মধ্যে বিয়েও আছে, আর যাতে ফিতনার ভয়, তা ছেড়ে দেওয়া। মাআরিফুল কুরআন বলে, গায়রে মাহরামদের সামনে একেবারেই না আসা তাঁদের জন্য ভালো। যে ব্যাখ্যাই ধরা হোক, আয়াত আগে সহজতা দেয়, তারপর একটি উত্তম পথ দেখায়, আর বেছে নেওয়ার ভার থাকে নারীদের নিজেদের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Hears the Unspoken Aim",
          "bn": "না-বলা উদ্দেশ্যও তিনি শোনেন"
        },
        "p": [
          {
            "en": "Wa-llahu sami'un 'alim. At-Tabari: Hearing what you say with your tongues, Knowing what your breasts conceal, so fear Him, lest you speak what He has forbidden or harbour what He dislikes. As-Sa'di: Hearing every voice, Knowing intentions and aims, so let them beware of every corrupt word and aim, and know that Allah repays it. Al-Muyassar: Hearing your words, Knowing your intentions and deeds. A permission that turns on what a woman means by it closes with Him who knows what she means.",
            "bn": "ওয়াল্লাহু সামীউন আলীম। তাবারী বলেন, তোমরা মুখে যা বলো তিনি তা শোনেন, অন্তরে যা লুকাও তা জানেন। তাই তাঁকে ভয় করো, যেন নিষিদ্ধ কথা মুখে না আনো, আর তাঁর অপছন্দের কিছু মনে পুষে না রাখো। সা'দী বলেন, তিনি সব আওয়াজ শোনেন, নিয়ত ও উদ্দেশ্য জানেন। তাই প্রতিটি মন্দ কথা ও মন্দ উদ্দেশ্য থেকে সাবধান থাকা উচিত, জেনে রাখা উচিত যে আল্লাহ এর প্রতিদান দেবেন। মুয়াসসার বলে, তিনি তোমাদের কথা শোনেন, নিয়ত ও আমল জানেন। যে অনুমতির ভিত্তি নারীর নিয়ত, তার শেষে আছেন সেই সত্তা, যিনি নিয়ত জানেন।"
          },
          {
            "en": "Al-Qurtubi gives the reason for the concession: Allah singled out these women because hearts turn away from them, allowed them what He did not allow others, and lifted from them the tiring burden of constant guarding. The verse is a kindness to them, spoken to them and to their own conscience. It licenses nobody to inspect, rank or police any woman, young or old, or to remark on anyone's age or looks; it speaks to the women themselves, before Him who hears and knows.",
            "bn": "ছাড়টির কারণ কুরতুবী বলে দেন: আল্লাহ এই নারীদের আলাদা করেছেন, কারণ মানুষের মন তাঁদের দিক থেকে ফিরে থাকে। অন্যদের যা অনুমতি দেননি, তাঁদের তা দিয়েছেন, আর সারাক্ষণ সতর্ক থাকার ক্লান্তিকর বোঝা তাঁদের কাঁধ থেকে নামিয়ে দিয়েছেন। আয়াতটি তাই তাঁদের প্রতি এক দয়া, বলা হয়েছে তাঁদেরকেই, তাঁদের নিজেদের বিবেকের কাছে। কোনো নারীকে, তরুণী হোন বা বৃদ্ধা, খুঁটিয়ে দেখার, মাপজোখ করার বা পাহারা দেওয়ার অধিকার এ আয়াত কাউকে দেয় না। কারও বয়স বা চেহারা নিয়ে মন্তব্যের অনুমতিও দেয় না। আয়াত কথা বলে নারীদের নিজেদের সঙ্গে, সেই সত্তার সামনে, যিনি শোনেন ও জানেন।"
          }
        ]
      }
    ]
  },
  "24:61": {
    "sections": [
      {
        "h": {
          "en": "Two Reliefs, One Verse",
          "bn": "এক আয়াতে দুই স্বস্তি"
        },
        "p": [
          {
            "en": "This is the longest verse in Surah an-Nur, 76 words, doing two things at once. First: laysa 'ala al-a'ma harajun — there is no haraj, no constraint, on the blind, the lame or the ill. Then it opens a long list of houses — your own, your parents', your siblings', your uncles' and aunts', the house whose keys you keep, a friend's — with no blame in eating from any of them, together or apart. As-Sa'di reads the verse as God announcing His favour: He placed no haraj in the religion, but eased it to the limit.",
            "bn": "সূরা নূরের সবচেয়ে দীর্ঘ আয়াত এটি, ৭৬টি শব্দ, একসঙ্গে দুটি বড় কাজ করে। প্রথমে: লাইসা আলাল আ'মা হারাজ, অন্ধ, খোঁড়া বা অসুস্থের উপর কোনো হারাজ নেই, কোনো সংকোচ বা বাধা নেই। তারপর ঘরের এক লম্বা তালিকা খোলে, নিজের ঘর, বাবা-মায়ের ঘর, ভাই-বোনের ঘর, চাচা-ফুফু-মামা-খালার ঘর, যে ঘরের চাবি আপনার জিম্মায়, বন্ধুর ঘর। এসবের কোনোটি থেকে খেতে দোষ নেই, একসঙ্গে হোক কিংবা আলাদা। সা'দী আয়াতটিকে পড়েন আল্লাহর অনুগ্রহের ঘোষণা হিসেবে, তিনি দ্বীনে কোনো হারাজ রাখেননি, বরং সহজ করেছেন একেবারে শেষ সীমা পর্যন্ত।"
          },
          {
            "en": "Hold the two halves together and the theme is one: a faith that removes needless hardship, and a life warm enough that kitchens, keys and tables pass easily between people who love one another. The verse does not treat these as separate topics. It moves from the person who felt he did not belong at the meal, straight to the meal itself, and then to the greeting exchanged at the door. Ease first, then belonging, then peace spoken aloud. Where the commentators disagree — sharply, over the opening line — this article keeps the disagreement open.",
            "bn": "দুই অংশকে একসঙ্গে ধরলে বিষয়টা একটাই। এমন এক দ্বীন, যা অপ্রয়োজনীয় কষ্ট সরিয়ে দেয়, আর এমন এক জীবন, যেখানে যারা একে অপরকে ভালোবাসে তাদের মধ্যে রান্নাঘর, চাবি আর দস্তরখান সহজে হাতবদল হয়। আয়াত এ দুটিকে আলাদা প্রসঙ্গ ভাবে না। যে মানুষ খাবারের আসরে নিজেকে বেমানান ভাবত, তার কথা থেকে সোজা চলে যায় খাবারের কথায়, তারপর দরজায় দেওয়া সালামের কথায়। আগে সহজতা, তারপর আপন হওয়া, তারপর মুখে উচ্চারিত শান্তি। যেখানে তাফসীরকারেরা দ্বিমত করেন, শুরুর লাইনটি নিয়ে তীব্রভাবেই, সেখানে এ লেখা দ্বিমতটাকে খোলা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Blame on the Blind",
          "bn": "অন্ধের উপর দোষ নেই"
        },
        "p": [
          {
            "en": "Notice what God does not say. He does not urge others to be patient with the blind, lame and ill, as though they were a difficulty to be borne. He speaks to them, and removes something from them: laysa 'alayhim haraj, there is no constraint upon them. The word haraj holds both meanings the moment carried — the tightness of a duty they could not meet, and the hot embarrassment of feeling a burden at another's table. Whichever the commentators stress, the grammar is a lifting, not a concession from above. It names them first, before parents, before friends.",
            "bn": "খেয়াল করুন, আল্লাহ কী বলেন না। তিনি অন্যদের বলেন না, অন্ধ, খোঁড়া আর অসুস্থদের নিয়ে ধৈর্য ধরো, যেন তারা এমন ঝামেলা, যা সয়ে নিতে হবে। তিনি কথা বলেন তাদের উদ্দেশেই, আর তাদের কাঁধ থেকে কিছু একটা নামিয়ে দেন: লাইসা আলাইহিম হারাজ, তাদের উপর কোনো সংকোচ নেই। হারাজ শব্দে সেই মুহূর্তের দুটি অর্থই ধরা আছে: এমন দায়িত্বের চাপ, যা তারা পালন করতে পারত না; আর অন্যের দস্তরখানে বোঝা হয়ে বসে থাকার জ্বালাধরা লজ্জা। তাফসীরকারেরা যেটার উপরই জোর দিন, বাক্যের গড়নটা ভার নামিয়ে দেওয়ার, উপর থেকে দয়া করে দেওয়া ছাড়ের নয়। আর আয়াত তাদের নামই নেয় সবার আগে, বাবা-মায়ের আগে, বন্ধুর আগে।"
          },
          {
            "en": "So the blind man is not pitied here, and the lame man not managed. They are told they belong — at the meal, in the household, in the circle the verse draws so wide. The disability clause is no footnote to a passage about food; it is why the passage opens as it does. God settles the person most likely to hold back before He describes the table everyone is welcome at. The verse gives no ground to anyone who would treat a blind, lame or ill person as a lesser guest or an object of charity, not a companion.",
            "bn": "তাই অন্ধ মানুষটিকে এখানে করুণা করা হচ্ছে না, খোঁড়া মানুষটিকে সামলানো হচ্ছে না। তাদের বলা হচ্ছে, তোমরা এখানকারই লোক, খাবারের আসরে, ঘরের ভেতরে, আয়াত যে বৃত্ত এত চওড়া করে আঁকে তার ভেতরে। এভাবে পড়লে অক্ষমতার এই কথাটা খাবার নিয়ে আলোচনার পাদটীকা নয়, বরং এ কারণেই আলোচনাটা এভাবে শুরু হয়। যে মানুষটি সবচেয়ে বেশি পিছিয়ে থাকতে পারে, দস্তরখানের বর্ণনার আগে আল্লাহ তাকেই শান্ত করেন। আয়াত এমন কাউকে এক বিন্দু জায়গা দেয় না, যে অন্ধ, খোঁড়া বা অসুস্থ মানুষকে সঙ্গীর বদলে কম মর্যাদার অতিথি বা দয়ার পাত্র বলে দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Clause Comes Here",
          "bn": "এই কথাটা এখানে কেন"
        },
        "p": [
          {
            "en": "Ibn Kathir says plainly the commentators disagreed over why the constraint is lifted here. The first reading is about duty. 'Ata' al-Khurasani and 'Abd ar-Rahman ibn Zayd ibn Aslam held that it concerns jihad: there is no sin on them for staying back from fighting, given their weakness — as Allah says elsewhere, there is no blame on the weak, the ill, or those who find nothing to spend (9:91). As-Sa'di and al-Muyassar take the verse this way too: no blame for leaving obligatory acts that depend on sight, sound legs or health.",
            "bn": "ইবন কাসীর সোজাসুজি বলেন, এখানে কেন সংকোচ তুলে নেওয়া হলো, তা নিয়ে তাফসীরকারেরা ভিন্নমত পোষণ করেছেন। প্রথম ব্যাখ্যাটি দায়িত্ব নিয়ে। আতা আল-খুরাসানী আর আব্দুর রহমান ইবন যায়দ ইবন আসলামের মতে কথাটা জিহাদ নিয়ে: দুর্বলতার কারণে যুদ্ধে না গেলে তাদের গুনাহ নেই। যেমন আল্লাহ অন্য জায়গায় বলেন, দুর্বল, অসুস্থ আর যারা খরচ করার মতো কিছু পায় না, তাদের উপর কোনো দোষ নেই (৯:৯১)। সা'দী আর মুয়াসসারও আয়াতটিকে এভাবে বোঝেন: যেসব ফরজ আমল দৃষ্টিশক্তি, সুস্থ পা কিংবা সুস্থতার উপর নির্ভর করে, সেগুলো ছেড়ে দিলে তাদের দোষ নেই।"
          },
          {
            "en": "The other reading is about the table. Sa'id ibn Jubayr and Miqsam, in Ibn Kathir, held that the able-bodied felt scruple about eating with a blind man, who could not see the best food and might be served last; with a lame man, who could not settle; with the ill, who ate less — they feared being unfair, so the verse relieved them. Al-Baghawi gives the mirror, from Sa'id ibn Jubayr and ad-Dahhak: the blind, lame and ill drew back from the healthy, and the blind would say, perhaps I eat more than my share, the lame, perhaps I take the place of two.",
            "bn": "অন্য ব্যাখ্যাটি দস্তরখান নিয়ে। ইবন কাসীরের বর্ণনায় সাঈদ ইবন জুবায়র আর মিকসাম বলেন, সুস্থ মানুষেরা অন্ধের সঙ্গে খেতে সংকোচ বোধ করত, কারণ সে ভালো খাবারটা দেখতে পায় না, হয়তো সবার শেষে পায়। খোঁড়ার সঙ্গেও, কারণ সে ঠিকমতো বসতে পারে না; অসুস্থের সঙ্গেও, কারণ সে কম খায়। তাদের ভয় ছিল, না জানি অবিচার হয়ে যায়। তাই আয়াত তাদের এই সংকোচ থেকে মুক্তি দিল। বাগাভী সাঈদ ইবন জুবায়র আর দাহহাক থেকে উল্টো ছবিটা দেন: অন্ধ, খোঁড়া আর অসুস্থরা নিজেরাই সুস্থদের সঙ্গে খেতে বসত না। অন্ধ বলত, হয়তো ভাগের চেয়ে বেশি খেয়ে ফেলব; খোঁড়া বলত, হয়তো দুজনের জায়গা নিয়ে বসব।"
          },
          {
            "en": "Other traces tie the line to being led to a relative's house. Mujahid, in Ibn Kathir, tells how a man would take a blind or lame companion to a kinsman's house, and the disabled would say, they are only taking us into other people's homes. As-Suddi adds a man who would not eat at his father's house because the master was absent. Al-Baghawi preserves al-Hasan's view that the sentence closes at nor upon the ill, and nor upon yourselves opens a fresh clause. The tradition never settled on a single story; safest is that God lifted all these constraints at once.",
            "bn": "আরও কিছু বর্ণনা লাইনটিকে জুড়ে দেয় আত্মীয়ের ঘরে নিয়ে যাওয়ার সঙ্গে। ইবন কাসীরের বর্ণনায় মুজাহিদ বলেন, কেউ তার অন্ধ বা খোঁড়া সঙ্গীকে কোনো আত্মীয়ের ঘরে নিয়ে যেত, আর অক্ষম লোকটি বলত, এরা তো আমাদের পরের ঘরে নিয়ে যাচ্ছে। সুদ্দী আরেকজনের কথা আনেন, যে বাবার ঘরেও খেত না, কারণ ঘরের কর্তা তখন বাড়িতে নেই। বাগাভী হাসানের মত রাখেন যে বাক্য শেষ হয় 'অসুস্থের উপরও নেই'-তে, আর 'তোমাদের উপরও নেই' দিয়ে নতুন কথা শুরু হয়। ঐতিহ্য কোনো একটি কাহিনিতে থিতু হয়নি; সবচেয়ে নিরাপদ বোঝা হলো, আল্লাহ এই সব সংকোচ একসঙ্গেই তুলে নিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Open Doors of Kin",
          "bn": "আত্মীয়ের খোলা দরজা"
        },
        "p": [
          {
            "en": "The verse then names the houses, and the list is deliberately full: fathers, mothers, brothers, sisters, then paternal and maternal uncles and aunts, each spelled out. It begins, oddly, with your own houses. As-Sa'di stops here: it cannot mean the house a man lives in himself, for that was never in doubt. He reads min buyutikum as the houses of your children, a house so much yours that it is named as yours. He and Ibn Kathir both add a hadith on a son's property and his father; no collector's grading comes with it, so it is only mentioned. The children are covered though never named.",
            "bn": "এরপর আয়াত ঘরগুলোর নাম নেয়, আর তালিকাটা ইচ্ছে করেই পূর্ণাঙ্গ: বাবা, মা, ভাই, বোন, তারপর চাচা-ফুফু আর মামা-খালা, প্রত্যেককে আলাদা করে বলা। শুরুটা অবশ্য অবাক করার মতো, নিজের ঘর দিয়ে। সা'দী এখানে থামেন: এর মানে মানুষ নিজে যে ঘরে থাকে তা হতে পারে না, কারণ তা নিয়ে কোনো সন্দেহ কখনো ছিল না। তিনি মিন বুয়ূতিকুম বোঝেন সন্তানের ঘর হিসেবে, যে ঘর এতটাই আপনার যে তাকে আপনার ঘর বলেই ডাকা হয়েছে। তিনি আর ইবন কাসীর দুজনেই এর সঙ্গে সন্তানের সম্পদ ও বাবাকে নিয়ে একটি হাদিস আনেন। সংকলকের দেওয়া কোনো মান সঙ্গে নেই, তাই এখানে শুধু উল্লেখ করা হলো। সন্তানদের নাম আলাদা করে না এলেও তারা এর মধ্যে পড়ে।"
          },
          {
            "en": "Why open these doors? Ibn Kathir preserves from Ibn 'Abbas that when do not consume one another's wealth wrongfully (4:29) came down, the Muslims grew so careful they said food is the best of wealth, so none may eat at another's — and stopped. The verse loosens that knot, not into a free run of others' larders. As-Sa'di draws the rule from the context: these houses open because custom and kinship made eating from them unbegrudged, so where an owner would be pained or grudging, the permission lapses. Ma'arif al-Qur'an says the same today: the licence holds only where you are sure it will please, not offend.",
            "bn": "এসব দরজা খোলা হলো কেন? ইবন কাসীর ইবন আব্বাস থেকে বর্ণনা করেন, যখন নাজিল হলো 'তোমরা একে অন্যের সম্পদ অন্যায়ভাবে খেয়ো না' (৪:২৯), মুসলিমরা এতটাই সাবধান হয়ে গেল যে বলল, খাবার তো সবচেয়ে উত্তম সম্পদ, তাই কারও জন্য অন্যের ঘরে খাওয়া বৈধ নয়। এরপর তারা খাওয়া বন্ধ করে দিল। আয়াত এই গিঁটটা খুলে দেয়, তবে অন্যের ভাঁড়ারে যথেচ্ছ হাত দেওয়ার অনুমতি দিয়ে নয়। সা'দী প্রসঙ্গ থেকে মূল নিয়মটা বের করেন: এসব ঘরের দরজা খোলা, কারণ রীতি আর আত্মীয়তার সুবাদে সেখানে খেলে কেউ মনে কিছু করে না। তাই যেখানে মালিক কষ্ট পাবেন বা মন থেকে চাইবেন না, সেখানে অনুমতি থাকে না। মাআরিফুল কুরআন আজকের দিনের জন্যও একই কথা বলে: অনুমতি তখনই, যখন আপনি নিশ্চিত যে আপনার খাওয়ায় মালিক খুশি হবেন, বিরক্ত হবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Keys in Your Hand",
          "bn": "হাতের চাবি"
        },
        "p": [
          {
            "en": "Two clauses stretch the circle past blood. The first is aw ma malaktum mafatihahu, the houses whose keys you possess. As-Sa'di reads these as houses you administer by agency or guardianship, and argues against reading it as an owned slave: you do not hold a slave's keys, but the slave himself, and his house is already his master's, so a lifting there says nothing. Sa'id ibn Jubayr and as-Suddi, in Ibn Kathir, read it as the servant or steward, who may eat from what is stored with him; al-Baghawi carries 'Ikrima's line that whoever holds the key may take a little.",
            "bn": "দুটি কথা বৃত্তটাকে রক্তের সম্পর্কের বাইরে টানে। প্রথমটি আও মা মালাকতুম মাফাতিহাহু, যেসব ঘরের চাবি তোমাদের হাতে। সা'দী এগুলোকে পড়েন সেসব ঘর হিসেবে, যা আপনি প্রতিনিধিত্ব বা তত্ত্বাবধানের জোরে চালান। মালিকানাধীন দাস অর্থ নেওয়ার বিরুদ্ধে তিনি দৃঢ় যুক্তি দেন, দাস সম্পর্কে বলা হয় না তার চাবি আপনার, বলা হয় সে-ই আপনার। আর দাসের ঘর তো এমনিতেই মালিকের ঘরের ভেতরে, সেখানে সংকোচ তোলার কথা কিছুই বলত না। ইবন কাসীরে সাঈদ ইবন জুবায়র আর সুদ্দী এটিকে পড়েন ঘরের খাদেম বা কর্মচারী হিসেবে, যে জিম্মায় রাখা জিনিস থেকে খেতে পারে। বাগাভী ইকরিমার কথা আনেন, যার হাতে চাবি সে-ই রক্ষক, অল্প কিছু খেতে পারে।"
          },
          {
            "en": "The keys clause has a story. Ibn Kathir reports from 'Urwa that 'A'isha said the Muslims on campaign would hand their keys to trusted people, saying, eat what you need; but the trustees would say, it is not lawful for us — they gave us leave reluctantly, and we are only keepers. Then aw sadiqikum, the house of your friend, the one true to you, al-Baghawi glosses. Ibn Kathir ties it to al-Harith ibn 'Amr, who left Malik ibn Zayd over his household and returned to find him worn thin, for Malik had felt the constraint of eating a friend's food unbidden.",
            "bn": "চাবির কথাটার পেছনে একটা ঘটনা আছে। ইবন কাসীর উরওয়ার সূত্রে আয়েশা (রাঃ) থেকে বর্ণনা করেন, মুসলিমরা যুদ্ধে বের হওয়ার সময় বিশ্বস্ত লোকদের হাতে চাবি দিয়ে যেত, বলত, তোমাদের যা দরকার খেয়ো। কিন্তু তারা বলত, এটা আমাদের জন্য বৈধ নয়; ওরা অনুমতি দিয়েছে মন থেকে না চেয়ে, আর আমরা তো কেবল পাহারাদার। তারপর আও সাদীকিকুম, তোমাদের বন্ধুর ঘর; বাগাভীর ব্যাখ্যায় বন্ধু মানে, যে আপনার প্রতি আন্তরিক। ইবন কাসীর এটিকে হারিস ইবন আমরের ঘটনার সঙ্গে জোড়েন। তিনি মালিক ইবন যায়দকে নিজের পরিবারের দেখাশোনার ভার দিয়ে গিয়েছিলেন। ফিরে এসে দেখেন মালিক শুকিয়ে কাঠ, কারণ অনুমতি ছাড়া বন্ধুর খাবার খেতে তিনি সংকোচ বোধ করেছিলেন।"
          },
          {
            "en": "Both stories carry the same fine grain. The permission is real, but it never overrides the owner's true heart; as-Sa'di keeps the friend's food conditioned on no known reluctance in him. What the verse breaks is not the owner's right, but the paralysing over-caution that had made people go hungry beside food that was theirs to eat. It is scruple corrected, not property loosened — the difference the whole passage turns on.",
            "bn": "দুটি ঘটনাতেই একই সূক্ষ্ম কথা আছে। অনুমতি সত্যিই আছে, তবে তা কখনো মালিকের মনের আসল চাওয়াকে ডিঙিয়ে যায় না। সা'দী বন্ধুর খাবারের অনুমতিতেও শর্ত রাখেন: বন্ধুর মনে অনিচ্ছা আছে বলে জানা থাকলে চলবে না। আয়াত মালিকের অধিকার ভাঙে না। ভাঙে সেই অতিরিক্ত সাবধানতা, যা মানুষকে এমন অসাড় করে দিয়েছিল যে খাওয়ার অধিকার থাকা খাবারের পাশে বসেও তারা না খেয়ে থাকত। এখানে সংশোধন হয়েছে বাড়াবাড়ি সংকোচের, সম্পদের মালিকানা ঢিলে হয়নি। পুরো অংশটা এই পার্থক্যের উপরই দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Together or Apart",
          "bn": "একসাথে কিংবা আলাদা"
        },
        "p": [
          {
            "en": "Then a second scruple, the opposite of the first. There is no blame on you whether you eat jami'an aw ashtatan, together or in scattered ones. Ibn Kathir reports from Ibn 'Abbas that after 4:29 some grew ashamed to eat alone and would wait for company; and from Qatadah that a clan of Banu Kinanah in Jahiliyya thought eating alone a disgrace, so a man might drive his laden camels hungry until he found someone to share with. Al-Baghawi records the reverse: the rich felt scruple about eating beside a poorer kinsman. The verse frees both the solitary eater and the shy.",
            "bn": "তারপর দ্বিতীয় এক সংকোচ, প্রথমটির ঠিক উল্টো। আয়াত বলে, তোমরা একসঙ্গে খাও কিংবা আলাদা আলাদা, জামীআন আও আশতাতান, তাতে তোমাদের দোষ নেই। ইবন কাসীর ইবন আব্বাস থেকে বর্ণনা করেন, ৪:২৯ নাজিল হওয়ার পর কেউ কেউ একা খেতে লজ্জা পেত, সঙ্গীর অপেক্ষায় বসে থাকত। আর কাতাদা থেকে বর্ণনা করেন, জাহেলি যুগে বনু কিনানার একটি গোত্র একা খাওয়াকে লজ্জার কাজ মনে করত। ফলে কেউ হয়তো খাবারবোঝাই উট নিয়ে ক্ষুধার্ত অবস্থায় পথ চলত, যতক্ষণ না ভাগ করে খাওয়ার মতো কাউকে পেত। বাগাভী উল্টো দিকটা উল্লেখ করেন: ধনীরা গরিব আত্মীয়ের পাশে বসে খেতে সংকোচ করত। আয়াত একা যে খায় তাকে, আর যে লজ্জায় গুটিয়ে থাকে তাকে, দুজনকেই মুক্ত করে।"
          },
          {
            "en": "Freeing a thing is not preferring it. As-Sa'di and Ibn Kathir note it lifts the constraint, not the merit; gathering stays better and more blessed. A narration in Abu Dawud (no. 3764), from Wahshi ibn Harb from his father from his grandfather, with no grading shown in the text consulted here, carries the point: the Companions said, Messenger of Allah, we eat but we are not satisfied; he said, perhaps you eat separately; they said, yes; he said, if you gather at your food and mention Allah's name, you will be blessed in it. Ibn Majah records 'Umar for the same, that the blessing is with the gathering.",
            "bn": "তবে কোনো কিছু বৈধ করা মানেই সেটাকে উত্তম বলা নয়। সা'দী আর ইবন কাসীর বলেন, আয়াত সংকোচ তুলে নিয়েছে, ফজিলত নয়: একসঙ্গে বসে খাওয়াই উত্তম, তাতেই বরকত বেশি। আবু দাউদের একটি বর্ণনা (নং ৩৭৬৪) কথাটা স্পষ্ট করে। এটি ওয়াহশি ইবন হারব তাঁর বাবা থেকে, তিনি তাঁর দাদা থেকে বর্ণনা করেছেন; যে পাঠ থেকে এটি নেওয়া, সেখানে এর কোনো মান উল্লেখ নেই। সাহাবীরা বললেন, হে আল্লাহর রাসূল, আমরা খাই, কিন্তু পেট ভরে না। তিনি বললেন, তোমরা হয়তো আলাদা আলাদা খাও। তাঁরা বললেন, হ্যাঁ। তিনি বললেন, তোমরা একসঙ্গে বসে খাও আর আল্লাহর নাম নাও, তাতে তোমাদের বরকত দেওয়া হবে। ইবন মাজাহ উমর (রাঃ) থেকেও একই কথা আনেন: বরকত একসঙ্গে খাওয়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Greet Your Own",
          "bn": "নিজেদের সালাম দাও"
        },
        "p": [
          {
            "en": "So when you enter houses, greet 'ala anfusikum — literally, greet yourselves. Sa'id ibn Jubayr, al-Hasan al-Basri, Qatadah and az-Zuhri, in Ibn Kathir, read it as fa-yusallim ba'dukum 'ala ba'd: let one of you greet another. As-Sa'di gives the reason the wording can say yourselves and mean one another: the believers are as though a single person, so knit in love and mercy that the greeting a man gives is a greeting to himself. The salam you send out is addressed to your own body — the same logic that made the disabled man, a few lines above, one of us at the table.",
            "bn": "তাই যখন তোমরা ঘরে ঢোকো, সালাম দাও আলা আনফুসিকুম, আক্ষরিক অর্থে, নিজেদের সালাম দাও। ইবন কাসীরের বর্ণনায় সাঈদ ইবন জুবায়র, হাসান বসরী, কাতাদা আর যুহরী এর অর্থ করেন ফাইউসাল্লিম বা'দুকুম আলা বা'দ, অর্থাৎ তোমাদের একজন অন্যজনকে সালাম দেবে। শব্দে 'নিজেদের' বলা হলেও অর্থ কেন 'একে অন্যকে', সা'দী তার কারণ দেখান: মুমিনরা যেন একজনই মানুষ, ভালোবাসা আর দয়ায় এমনভাবে বাঁধা যে একজন যে সালাম দেয়, তা যেন নিজেকেই দেয়। আপনার পাঠানো সালাম আসলে পৌঁছায় আপনার নিজেরই দেহে। এ সেই একই যুক্তি, যা কয়েক লাইন আগে অক্ষম মানুষটিকে দস্তরখানে আমাদেরই একজন করে নিয়েছিল।"
          },
          {
            "en": "The commentators widen it. Jabir ibn 'Abdullah, in Ibn Kathir, said when you enter upon your family, greet them with a greeting from Allah, blessed and good, and thought it near to obligatory. Mujahid and Qatadah teach that on entering an empty house you say as-salamu 'alayna wa 'ala 'ibad Allah is-salihin — peace be upon us and upon the righteous servants of Allah — and Qatadah adds that the angels return it. God calls it tahiyyatan min 'indihi mubarakatan tayyibatan; as-Sa'di reads mubarakah for the safety, mercy and increase in it, and tayyibah because it is of the goodly word He loves, that eases the heart and draws affection.",
            "bn": "তাফসীরকারেরা কথাটাকে আরও প্রসারিত করেন। ইবন কাসীরের বর্ণনায় জাবির ইবন আব্দুল্লাহ (রাঃ) বলেন, নিজের পরিবারের কাছে ঢুকলে তাদের সালাম দাও, আল্লাহর পক্ষ থেকে বরকতময়, পবিত্র অভিবাদন। তিনি একে প্রায় ওয়াজিব মনে করতেন। মুজাহিদ আর কাতাদা শেখান, খালি ঘরে ঢুকলে বলবে, আস-সালামু আলাইনা ওয়া আলা ইবাদিল্লাহিস সালিহীন, আমাদের উপর আর আল্লাহর নেক বান্দাদের উপর শান্তি বর্ষিত হোক। কাতাদা যোগ করেন, ফেরেশতারা এর জবাব দেন। আল্লাহ একে বলেন তাহিয়্যাতান মিন ইনদিহি মুবারাকাতান তাইয়িবাতান। সা'দী বলেন, একে মুবারাকা বলা হয়েছে, কারণ এতে আছে নিরাপত্তা, রহমত আর বৃদ্ধি; আর তাইয়িবা, কারণ এটি সেই উত্তম কথার অন্তর্ভুক্ত, যা আল্লাহ ভালোবাসেন, যা মনকে প্রশান্ত করে আর ভালোবাসা জাগায়।"
          }
        ]
      },
      {
        "h": {
          "en": "That You May Understand",
          "bn": "যাতে তোমরা বোঝো"
        },
        "p": [
          {
            "en": "The verse closes as several before it in this surah do: thus does Allah make clear to you the verses, la'allakum ta'qilun, that you may understand. As-Sa'di lingers on the ending. To grasp God's rulings as they truly are, he says, grows the intellect and ripens the mind, because their meanings are the highest and their manners the finest; whoever uses his reason to understand his Lord is given more of it. The closing is not decoration. It tells you the point of the whole passage was never a list of permitted houses, but a mind trained to read God's ease correctly.",
            "bn": "আয়াত শেষ হয় এই সূরার আগের কয়েকটির মতোই, এভাবে আল্লাহ তোমাদের জন্য আয়াতসমূহ স্পষ্ট করেন, লাআল্লাকুম তা'কিলূন, যাতে তোমরা বোঝো। সা'দী শেষটায় থমকে দাঁড়ান। আল্লাহর বিধান যথাযথভাবে বোঝা বুদ্ধি বাড়ায় আর মনকে পরিণত করে, বলেন তিনি, কারণ এগুলোর অর্থ সর্বোচ্চ আর আদব সেরা। যে নিজের বুদ্ধি খাটায় রবকে বোঝার জন্য, তাকে আরও দেওয়া হয়। এই শেষ কথাটা সাজসজ্জা নয়। এটা বলে দেয়, গোটা অংশটার উদ্দেশ্য কখনোই অনুমোদিত ঘরের তালিকা ছিল না, বরং এমন এক মন গড়া, যা আল্লাহর সহজতাকে ঠিকভাবে পড়তে শেখে।"
          },
          {
            "en": "Read from end to beginning, the verse is one movement. It wants a community that reasons, that speaks peace on the threshold, that eats together and counts the blessing in it, that lends its keys and tables freely, and that — before any of this — makes sure the blind, the lame and the ill know they are not a burden but belong. Remove any of these and the ease shrinks to a rule. Together they are what the surah keeps calling clear: a religion with no needless hardship, and a door you enter saying peace.",
            "bn": "শেষ থেকে শুরুর দিকে পড়লে আয়াতটা আসলে একটাই টানা চলা। এটি চায় এমন এক সমাজ, যা বুদ্ধি খাটায়, দরজার চৌকাঠে শান্তি উচ্চারণ করে, একসঙ্গে খায় আর তাতে বরকত গোনে, নিজের চাবি আর দস্তরখান অকুণ্ঠভাবে বিলিয়ে দেয়, আর এসব কিছুর আগে নিশ্চিত করে যে অন্ধ, খোঁড়া আর অসুস্থ জানে তারা বোঝা নয়, তারা এখানকারই লোক। এর যেকোনো একটি বাদ দিলে সহজতা ছোট হয়ে নিছক নিয়মে পরিণত হয়। সব একসঙ্গে ধরলেই পাওয়া যায় সেই জিনিস, যাকে সূরা বারবার স্পষ্ট বলে: এমন এক দ্বীন, যাতে কোনো অপ্রয়োজনীয় কষ্ট নেই, আর এমন এক দরজা, যেখানে ঢুকতে হয় সালাম দিয়ে।"
          }
        ]
      }
    ]
  },
  "24:62": {
    "sections": [
      {
        "h": {
          "en": "Leave on the Way Out",
          "bn": "বেরোনোর পথেও অনুমতি"
        },
        "p": [
          {
            "en": "Surah an-Nur has already taught its readers how to come in. 24:27 asks for leave and a salam before entering other people's houses, and 24:58 brings the asking indoors, to three private times of the day. This verse turns to the way out. Ibn Kathir puts the pair side by side: just as Allah commanded them to ask leave on entering, He commanded them to ask leave on departing, above all when they are with the Messenger ﷺ on a matter that gathers them.",
            "bn": "ঘরে ঢোকার আদব সূরা নূর আগেই শিখিয়েছে। ২৪:২৭ বলে, অন্যের ঘরে ঢোকার আগে অনুমতি নাও আর সালাম দাও। ২৪:৫৮ সেই অনুমতিকে নিয়ে আসে নিজের ঘরের ভেতরে, দিনের তিনটি একান্ত সময়ে। এ আয়াত তাকায় বেরিয়ে যাওয়ার দিকে। ইবন কাসীর দুটোকে পাশাপাশি রাখেন: আল্লাহ যেমন ঢোকার সময় অনুমতি চাইতে বলেছেন, তেমনি বলেছেন চলে যাওয়ার সময়ও। বিশেষ করে যখন তারা রসূল ﷺ-এর সঙ্গে এমন কোনো কাজে আছে, যা সবাইকে একত্র করেছে।"
          },
          {
            "en": "Al-Qurtubi sees a wider frame. The surah opened by saying that Allah had sent down clear verses in it (24:1), and it was upon Muhammad ﷺ that they were sent down. So, he says, the surah is sealed with a stress on following him, to make known that his commands are like the commands of the Qur'an. Only two verses follow this one, and here that large principle takes an ordinary shape: people are gathered, someone needs to go, and will he ask?",
            "bn": "কুরতুবী দেখেন আরও বড় একটা ছবি। সূরার শুরুতে আল্লাহ বলেছেন, এতে তিনি স্পষ্ট আয়াত নাযিল করেছেন (২৪:১), আর তা নাযিল হয়েছে মুহাম্মাদ ﷺ-এর উপর। তাই, কুরতুবী বলেন, সূরার শেষে এসে জোর পড়েছে তাঁকে অনুসরণের উপর, যাতে জানা যায় তাঁর আদেশ কুরআনের আদেশের মতোই। এর পরে সূরায় আর মাত্র দুটি আয়াত। এত বড় নীতিটা এখানে নেমে আসে খুব সাধারণ এক মুহূর্তে: সবাই জড়ো হয়েছে, একজনের যাওয়া দরকার, সে কি জিজ্ঞেস করবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Belief and Asking, Said Twice",
          "bn": "ঈমান আর অনুমতি, দুবার বলা"
        },
        "p": [
          {
            "en": "The verse makes its main point twice, from opposite ends. First, the believers are only those who believe in Allah and His Messenger and, when they are with him on a gathering matter, do not go until they have asked his leave. Then, those who ask your leave are the ones who believe in Allah and His Messenger. The first sentence starts from faith and arrives at asking; the second starts from asking and arrives at faith. Between them \"him\" becomes \"you\", as the Prophet ﷺ is addressed directly.",
            "bn": "আয়াতটি তার মূল কথা দুবার বলে, দুই দিক থেকে। প্রথমে বলে, মুমিন তো কেবল তারাই, যারা আল্লাহ ও তাঁর রসূলের উপর ঈমান আনে, আর তাঁর সঙ্গে কোনো সমষ্টিগত কাজে থাকলে অনুমতি না নিয়ে চলে যায় না। তারপর বলে, যারা আপনার কাছে অনুমতি চায়, তারাই আল্লাহ ও তাঁর রসূলের উপর ঈমান রাখে। প্রথম বাক্য ঈমান থেকে শুরু করে অনুমতিতে পৌঁছায়। দ্বিতীয়টি অনুমতি থেকে শুরু করে ঈমানে পৌঁছায়। মাঝখানে 'তাঁর' হয়ে যায় 'আপনার', কারণ এবার সরাসরি নবী ﷺ-কেই বলা হচ্ছে।"
          },
          {
            "en": "Innama, only, sets a limit. Al-Qurtubi explains it: a person's faith in Allah and His Messenger is not complete unless he listens to the Messenger and does not obstruct him, wanting to spoil by his departure what the Messenger wants to complete. At-Tabari speaks of those who believe with true faith, and Ibn Kathir of the complete believers. As-Sa'di says that faith itself requires not leaving without permission. True, complete, required: these words describe the quality of a faith. They give no reader a verdict on who is or is not a Muslim.",
            "bn": "ইন্নামা মানে কেবল, শব্দটি সীমা টেনে দেয়। কুরতুবী বুঝিয়ে বলেন: আল্লাহ ও তাঁর রসূলের উপর কারও ঈমান তখনই পূর্ণ হয়, যখন সে রসূলের কথা শোনে আর তাঁর কাজে বাধা হয়ে দাঁড়ায় না। এমন যেন না হয় যে রসূল একটা কাজ শেষ করতে চাইছেন, আর সে মাঝপথে চলে গিয়ে তা নষ্ট করতে চাইছে। তাবারী বলেন তাদের কথা, যারা সত্যিকারের ঈমান রাখে। ইবন কাসীর বলেন কামিল মুমিনদের কথা। সা'দীর মতে, অনুমতি ছাড়া না যাওয়াটা ঈমানেরই দাবি। সত্যিকারের, পূর্ণ, ঈমানের দাবি: এসব কথা ঈমানের মান বোঝায়। কে মুসলিম আর কে নয়, সে রায় দেওয়ার অধিকার এগুলো কোনো পাঠককে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Gathers Them All",
          "bn": "যে কাজ সবাইকে জড়ো করে"
        },
        "p": [
          {
            "en": "'Ala amrin jami': on a gathering matter. At-Tabari explains it as a matter that gathers them all, such as a war that has come, a prayer people have assembled for, or consultation over something that has arisen. Al-Baghawi's list is close to his, with Friday and 'Id named. As-Sa'di defines it by need: whatever, by necessity or benefit, calls for all of them to be in it together, like jihad and consultation, since the common good requires them to gather on it and not scatter.",
            "bn": "আলা আমরিন জামি': এমন এক কাজে, যা সবাইকে একত্র করে। তাবারীর ব্যাখ্যায় এ এমন বিষয় যা তাদের সবাইকে জড়ো করে, যেমন সামনে এসে পড়া যুদ্ধ, যে নামাযের জন্য লোকে একত্র হয়েছে, কিংবা নতুন কোনো বিষয়ে পরামর্শ। বাগাভীর তালিকাও প্রায় একই, তাতে জুমুআ আর ঈদের নামও আছে। সা'দী সংজ্ঞা দেন প্রয়োজন দিয়ে: জরুরত বা কল্যাণের খাতিরে যে কাজে সবার একসঙ্গে থাকা দরকার, যেমন জিহাদ ও পরামর্শ। কারণ সবার কল্যাণ চায় তারা এক জায়গায় থাকুক, ছড়িয়ে না পড়ুক।"
          },
          {
            "en": "Early reports lean towards one part of that list or another. In at-Tabari, Ibn 'Abbas calls it a matter of obedience to Allah. Az-Zuhri says it is Friday. Makhul, questioned about the verse while Ibn Jurayj listened, answered: on Friday, in an advance to battle, and in every gathering matter. Ibn Zayd names the assembly for war and Friday. Ma'arif al-Qur'an adds a boundary: Companions did leave the Prophet's ﷺ ordinary sittings without asking, so the rule concerns gatherings he had called for some need.",
            "bn": "প্রথম যুগের বর্ণনাগুলো ওই তালিকার একেক দিকে ঝোঁকে। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) একে বলেন আল্লাহর আনুগত্যের কাজ। যুহরী বলেন, এ হলো জুমুআ। মাকহুলকে আয়াতটি নিয়ে জিজ্ঞেস করা হয়েছিল, ইবন জুরাইজ তখন শুনছিলেন। তাঁর উত্তর: জুমুআর দিনে, যুদ্ধের অগ্রযাত্রায়, আর সবাইকে জড়ো করা প্রতিটি কাজে। ইবন যায়দ নাম নেন যুদ্ধের জমায়েত আর জুমুআর। মাআরিফুল কুরআন একটা সীমা যোগ করে। নবী ﷺ-এর সাধারণ মজলিস থেকে সাহাবীরা অনুমতি ছাড়াও উঠে যেতেন। কাজেই নিয়মটা সেই জমায়েতের জন্য, যা তিনি কোনো প্রয়োজনে ডেকেছেন।"
          },
          {
            "en": "One view is narrower. Al-Qurtubi reports that Ibn al-'Arabi took the rule as particular to war, following what Malik and Ibn Ishaq said about its occasion. Among his arguments: a man whose ablution breaks during the sermon has to go, and the imam has no choice in the matter, while the verse says give leave to whom you will. Al-Qurtubi replies that the general reading is worthier, higher and better. Both views are left here as their owners gave them.",
            "bn": "একটি মত আরও সংকীর্ণ। কুরতুবী জানান, ইবনুল আরাবী নিয়মটাকে শুধু যুদ্ধের জন্য ধরেছেন। আয়াত নাযিলের উপলক্ষ নিয়ে মালিক ও ইবন ইসহাক যা বলেছেন, তিনি সেটাই নিয়েছেন। তাঁর একটা যুক্তি এরকম: খুতবার মাঝে কারও ওযু ভেঙে গেলে তাকে যেতেই হবে, সেখানে ইমামের আটকে রাখার সুযোগ নেই। অথচ আয়াত বলছে, যাকে চান অনুমতি দিন। কুরতুবীর জবাব, ব্যাপক অর্থটাই বেশি উপযুক্ত, বেশি উঁচু, বেশি সুন্দর। দুটি মত যাঁর যাঁর কথাতেই এখানে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Trench Was Dug",
          "bn": "পরিখা খোঁড়ার দিনগুলোয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi relates, as something reported, that the verse came down during the digging of the trench around Madinah, in Shawwal of the fifth year, when hypocrites were slipping away from the work with false excuses. Ma'arif al-Qur'an, citing Mazhari, looks at the others there: the believers were giving the work their best, and when a need or an emergency came, they asked the Prophet ﷺ before leaving it. Al-Qurtubi also mentions two accounts of 'Umar (RA) asking leave, from Muqatil and from Ibn 'Abbas, with no collection given, so nothing here rests on them.",
            "bn": "কুরতুবী 'বর্ণিত আছে' বলে জানান, আয়াতটি নাযিল হয়েছিল মদীনা ঘিরে পরিখা খোঁড়ার সময়, পঞ্চম হিজরীর শাওয়াল মাসে। মুনাফিকেরা তখন মিথ্যা অজুহাত দেখিয়ে কাজ ফেলে সরে পড়ছিল। মাআরিফুল কুরআন তাফসীরে মাযহারীর সূত্রে তাকায় সেখানকার অন্য মানুষগুলোর দিকে। মুমিনরা প্রাণ দিয়ে খাটছিলেন, আর কোনো প্রয়োজন বা জরুরি অবস্থা এলে কাজ ছাড়ার আগে নবী ﷺ-এর কাছে অনুমতি চাইতেন। উমার (রাঃ)-এর অনুমতি চাওয়া নিয়েও কুরতুবী দুটি বর্ণনার উল্লেখ করেন, মুকাতিল ও ইবন আব্বাস (রাঃ) থেকে। কোনো হাদীসগ্রন্থের নাম তিনি দেননি, তাই এ লেখার কোনো কথা এগুলোর উপর দাঁড় করানো হয়নি।"
          },
          {
            "en": "No commentary read here ties a graded hadith to this occasion. And this needs saying plainly: the hypocrites in these reports were particular people in the Messenger's lifetime, and the verse itself names no one; it praises those who asked. It gives nobody the right to call a person today a hypocrite for getting up and leaving, and it licenses nothing against any living person or community. The only motive a reader can examine here is their own.",
            "bn": "এখানে দেখা কোনো তাফসীরই এই উপলক্ষের সঙ্গে মান উল্লেখ করা কোনো হাদীস জুড়ে দেয়নি। আর একটা কথা সোজাসুজি বলা দরকার। এসব বর্ণনার মুনাফিকেরা রসূলের জীবদ্দশার নির্দিষ্ট কিছু মানুষ। আয়াত নিজে কারও নাম নেয়নি, বরং যারা অনুমতি চেয়েছে তাদের প্রশংসা করেছে। আজ কেউ উঠে চলে গেলে তাকে মুনাফিক বলার অধিকার এ আয়াত কাউকে দেয় না। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও দেয় না। এখানে পাঠক একটা নিয়তই যাচাই করতে পারেন, সেটা তাঁর নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing Where He Could See",
          "bn": "যেখানে দাঁড়ালে তিনি দেখবেন"
        },
        "p": [
          {
            "en": "How could anyone ask while the Prophet ﷺ is addressing a full mosque? Al-Baghawi passes on what the commentators said. When he went up the pulpit on a Friday and a man wanted to leave for a need or an excuse, the man did not go out until he had stood facing the Messenger of Allah ﷺ, where he could see him. The Prophet ﷺ would know that he had stood up only to ask, and gave leave to whom he wished. The account mentions no words. The asking was done by being seen.",
            "bn": "ভরা মসজিদে নবী ﷺ কথা বলছেন, তখন অনুমতি চাওয়া যায় কীভাবে? তাফসীরকারদের কথা বাগাভী তুলে ধরেন। জুমুআর দিন তিনি মিম্বরে উঠলে কারও যদি কোনো প্রয়োজনে বা ওজরে বেরোনোর দরকার হতো, সে সোজা বেরিয়ে যেত না। আগে রসূলুল্লাহ ﷺ-এর মুখোমুখি এমন জায়গায় দাঁড়াত, যেখানে তিনি তাকে দেখতে পান। তিনি বুঝতেন, লোকটা উঠেছে শুধু অনুমতি চাইতে। তারপর যাকে চাইতেন অনুমতি দিতেন। বর্ণনায় কোনো কথার উল্লেখ নেই। চোখে পড়ার মতো করে দাঁড়ানোটাই ছিল চাওয়া।"
          },
          {
            "en": "Signs carried on the custom. Mujahid, in al-Baghawi, says the imam's permission on Friday is a gesture of his hand. Ibn Sirin, in al-Qurtubi, says people used to ask the imam on the pulpit, and when this became frequent, Ziyad said that whoever put his hand over his mouth could go out without asking. The passage adds that this was done in Madinah too.",
            "bn": "এরপর ইশারায় সেই রীতি চলতে থাকে। বাগাভীর বর্ণনায় মুজাহিদ বলেন, জুমুআর দিন ইমামের অনুমতি হলো হাতের ইশারা। কুরতুবীর বর্ণনায় ইবন সীরীন বলেন, লোকে মিম্বরে থাকা ইমামের কাছে অনুমতি চাইত। ব্যাপারটা যখন খুব বেড়ে গেল, যিয়াদ বললেন, যে মুখে হাত রাখবে সে অনুমতি ছাড়াই বেরিয়ে যেতে পারে। সেখানে আরও আছে, মদীনাতেও এর চল ছিল।"
          },
          {
            "en": "Some need not ask at all. Al-Baghawi passes on from the people of knowledge that if something arises that prevents a person from staying, such as a woman's period beginning in the mosque, a state that calls for a bath, or an illness, no permission is needed. Ibn Zayd says of the Friday sermon that whoever can neither be seen by the person in charge nor reach him has his excuse with Allah, who is most entitled to accept it.",
            "bn": "কারও কারও অনুমতি চাওয়ারই দরকার নেই। আলেমদের কথা হিসেবে বাগাভী জানান, এমন কিছু যদি ঘটে যাতে থাকা আর সম্ভব নয়, যেমন মসজিদে কোনো নারীর হায়েয শুরু হলো, কারও গোসল ফরজ হলো, কিংবা কেউ অসুস্থ হয়ে পড়ল, তাহলে অনুমতি লাগে না। জুমুআর খুতবা নিয়ে ইবন যায়দ বলেন, যে এমন জায়গায় আছে যেখান থেকে দায়িত্বশীল তাকে দেখেন না, সেও তাঁর কাছে পৌঁছাতে পারে না, তার ওজর আল্লাহর কাছে। ওজর কবুল করার সবচেয়ে বেশি হকদার তিনিই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Signal Misused",
          "bn": "ইশারার অপব্যবহার"
        },
        "p": [
          {
            "en": "At-Tabari preserves a story from al-Hasan about a sign that went wrong. A man with a need during the sermon would stand and hold his nose, and the imam would signal to him to go. One man wanted to return to his family. He stood before Harim ibn Hayyan, who was preaching, and held his nose, and Harim signalled that he could go. He went home and stayed there. When he came back, Harim asked where he had been. With my family, he said. With permission? Yes, he answered, and described the sign.",
            "bn": "একটা ইশারা কীভাবে বিগড়ে গেল, হাসানের সূত্রে সে গল্প তাবারী ধরে রেখেছেন। খুতবার সময় কারও দরকার পড়লে সে উঠে নাক চেপে ধরত, আর ইমাম ইশারায় যেতে বলতেন। এক লোক ফিরতে চাইল পরিবারের কাছে। হারিম ইবন হাইয়ান খুতবা দিচ্ছিলেন। সে তাঁর সামনে দাঁড়িয়ে নাক ধরল, হারিম ইশারায় যেতে দিলেন। সে বাড়ি গিয়ে সেখানেই থেকে গেল। ফিরে আসার পর হারিম জিজ্ঞেস করলেন, কোথায় ছিলে? সে বলল, পরিবারের কাছে। অনুমতি নিয়ে গিয়েছিলে? সে বলল, হ্যাঁ, আর সেই ইশারার কথা শোনাল।"
          },
          {
            "en": "Harim asked whether he had made this a means of deceit, or some word like it, as the report adds. The man had told no lie in words. He had taken the sign for a need and used it to cover a stay at home. The form of asking was kept and its truth was gone. Leave won by letting someone misunderstand is closer to slipping away than to asking.",
            "bn": "হারিম জানতে চাইলেন, এটাকে কি তুমি ধোঁকার উপায় বানিয়ে নিলে? বর্ণনায় যোগ করা আছে, কিংবা এর কাছাকাছি কোনো শব্দ। লোকটি মুখে কোনো মিথ্যা বলেনি। প্রয়োজনের জন্য যে ইশারা, সেটা দিয়ে সে ঢেকে দিয়েছে বাড়িতে গিয়ে থেকে যাওয়া। অনুমতি চাওয়ার চেহারাটা ঠিক ছিল, ভেতরের সত্যটা ছিল না। কাউকে ভুল বুঝিয়ে যে অনুমতি আদায় হয়, তা অনুমতি চাওয়ার চেয়ে চুপিসারে সরে পড়ারই বেশি কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "For Some Affair of Theirs",
          "bn": "নিজেদের কোনো কাজের জন্য"
        },
        "p": [
          {
            "en": "Fa'dhan li-man shi'ta minhum: give leave to whom you will of them. At-Tabari explains the affair they ask about as the needs that come up for them, and the answer is placed in the Prophet's ﷺ hands. Al-Qurtubi says he had the choice, to permit if he wished and to refuse if he wished, and al-Baghawi says the same. To ask, then, is to accept that the answer may be no.",
            "bn": "ফা'যান লিমান শি'তা মিনহুম: তাদের মধ্যে যাকে চান অনুমতি দিন। যে কাজের জন্য তারা অনুমতি চায়, তাবারীর ব্যাখ্যায় তা হলো তাদের সামনে এসে পড়া নানা প্রয়োজন। আর উত্তরটা রাখা হয়েছে নবী ﷺ-এর হাতে। কুরতুবী বলেন, সিদ্ধান্ত ছিল তাঁর: চাইলে অনুমতি দেবেন, চাইলে মানা করবেন। বাগাভীও একই কথা বলেন। কাজেই অনুমতি চাওয়া মানে এটাও মেনে নেওয়া যে উত্তর 'না' হতে পারে।"
          },
          {
            "en": "As-Sa'di finds two conditions in the wording. The request must be for a real affair or occupation; whoever asks without an excuse is not given leave. And the person asked must will it, as the common good calls for, without harm to himself. So even a person with a genuine excuse may be kept, if his staying brings a benefit through his judgement, his courage or the like. Sometimes the answer is no because you are needed.",
            "bn": "সা'দী এ কথার মধ্যে দুটি শর্ত পান। এক, অনুমতি চাইতে হবে সত্যিকারের কোনো কাজ বা ব্যস্ততার জন্য। ওজর ছাড়া যে চায়, তাকে অনুমতি দেওয়া হয় না। দুই, যাঁর কাছে চাওয়া হলো তিনি তা চাইবেন, সবার কল্যাণও তা-ই দাবি করবে, আর অনুমতিদাতার কোনো ক্ষতি হবে না। তাই সত্যিকারের ওজর থাকলেও কাউকে রেখে দেওয়া যেতে পারে, যদি তার মতামত, সাহস বা এমন কিছু দিয়ে থেকে যাওয়াটা উপকারে আসে। কখনো কখনো উত্তর 'না' হয়, কারণ আপনাকে দরকার।"
          },
          {
            "en": "Al-Qurtubi also records Qatadah's view that this permission was abrogated by 9:43; the opposite order is reported from him too, and the reflection on 9:45 sets out both sides. That passage concerns people who asked to stay behind from an expedition. The people here have already come, and they ask because their place in the gathering is not theirs alone to give up.",
            "bn": "কুরতুবী কাতাদার একটি মতও আনেন, এই অনুমতি ৯:৪৩ দিয়ে রহিত হয়েছে। তাঁর থেকে উল্টো ক্রমের বর্ণনাও আছে। ৯:৪৫ আয়াতের আলোচনায় দুই দিকই তুলে ধরা হয়েছে। সেখানে কথা হচ্ছে এমন লোকদের নিয়ে, যারা অভিযানে না গিয়ে পেছনে থেকে যাওয়ার অনুমতি চেয়েছিল। এখানকার মানুষেরা কিন্তু আগেই এসে গেছে। তারা অনুমতি চায়, কারণ জমায়েতে তাদের জায়গাটা ছেড়ে দেওয়ার সিদ্ধান্ত তাদের একার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgiveness for the Excused",
          "bn": "ওজর আছে, তবু ইস্তিগফার"
        },
        "p": [
          {
            "en": "Then comes an unexpected command: and ask Allah's forgiveness for them. They had a need, they asked, they were given leave. Why forgiveness? Al-Qurtubi says it is for their leaving the gathering, if you know that they have an excuse. As-Sa'di says it is because such a person may have fallen short in the asking. At-Tabari reads it more widely: pray that Allah graciously pardon them the consequences of what lies between Him and them.",
            "bn": "এরপর আসে এমন এক আদেশ, যা হয়তো কেউ আশা করবে না: আর তাদের জন্য আল্লাহর কাছে মাফ চান। তাদের প্রয়োজন ছিল, তারা চেয়েছে, অনুমতিও পেয়েছে। তাহলে মাফ চাওয়া কেন? কুরতুবী বলেন, জমায়েত ছেড়ে যাওয়ার জন্য, যদি আপনি জানেন যে তাদের ওজর আছে। সা'দী বলেন, কারণ অনুমতি চাওয়ার মধ্যেই হয়তো কোনো কমতি থেকে গেছে। তাবারীর অর্থ আরও ব্যাপক: দুআ করুন, আল্লাহ যেন নিজ অনুগ্রহে তাঁর ও তাদের মধ্যকার বিষয়গুলোর দায় মাফ করে দেন।"
          },
          {
            "en": "This is a mercy and not a charge. The verse has just called such people believers, and now it has the Prophet ﷺ pray for them as they go. Its closing names say the same: Allah is Forgiving, Merciful. As-Sa'di hears the mercy in the rule itself, since Allah forgives them their sins and has mercy on them by allowing them to ask leave when they have an excuse.",
            "bn": "এ হলো রহমত, অভিযোগ নয়। আয়াত একটু আগেই এমন মানুষদের মুমিন বলেছে, আর এখন তাদের যাওয়ার সময় নবী ﷺ-কে বলছে তাদের জন্য দুআ করতে। শেষের দুটি নামও সে কথাই বলে: আল্লাহ ক্ষমাশীল, পরম দয়ালু। সা'দী খোদ নিয়মটার মধ্যেই রহমত দেখেন। আল্লাহ তাদের গুনাহ মাফ করেন, আর ওজর থাকলে অনুমতি চাওয়ার সুযোগ দিয়ে তাদের উপর দয়া করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When We Get Up to Go",
          "bn": "আমরা যখন উঠে যাই"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his comment by calling this an adab, a courtesy to which Allah guided His believing servants, and says they were commanded not to leave the Messenger ﷺ until they had asked his leave and consulted him. As-Sa'di hears praise in it: Allah commends them for doing this and for their good manners with His Messenger. And in one of the explanations al-Qurtubi relays, a person who goes with permission has the bad suspicion lifted from him. The asking takes a moment. It honours the one who called the gathering, and it leaves nobody to guess why a place is empty.",
            "bn": "ইবন কাসীর আলোচনা শুরুই করেন একে আদব বলে: এ এমন এক শিষ্টাচার, যার দিকে আল্লাহ তাঁর মুমিন বান্দাদের পথ দেখিয়েছেন। তিনি বলেন, তাদের আদেশ দেওয়া হয়েছে, রসূল ﷺ-এর অনুমতি নেওয়া ও তাঁর সঙ্গে পরামর্শ করার আগে তারা যেন চলে না যায়। সা'দী এতে প্রশংসা শুনতে পান: আল্লাহ তাদের এই কাজের আর তাঁর রসূলের সঙ্গে তাদের আদবের প্রশংসা করেছেন। আর কুরতুবীর আনা একটি ব্যাখ্যায় আছে, যে অনুমতি নিয়ে যায়, তার উপর থেকে খারাপ ধারণা সরে যায়। জিজ্ঞেস করতে লাগে এক মুহূর্ত। তাতে যিনি সবাইকে ডেকেছেন তাঁর সম্মান থাকে, আর জায়গাটা খালি কেন, তা নিয়ে কাউকে অনুমান করতে হয় না।"
          },
          {
            "en": "Ibn Kathir closes his comment with a hadith on leaving well. It is general and was not said about this verse. Abu Dawud (5208) has it from Abu Hurayra (RA), and his entry shows no grading; at-Tirmidhi (2706) records it in a slightly longer wording and calls it hasan. Its gist is simple: greet with salam when you join a gathering, and greet again when you rise to leave, because the first greeting has no greater claim than the last. So the way out has its own salam, just as this verse gave it its own asking.",
            "bn": "ইবন কাসীর আলোচনা শেষ করেন সুন্দরভাবে বিদায় নেওয়ার একটি হাদীস দিয়ে। হাদীসটি সাধারণ, এ আয়াত প্রসঙ্গে বলা নয়। আবু দাউদ (৫২০৮) এটি আনেন আবু হুরায়রা (রাঃ) থেকে, তাঁর বর্ণনার সঙ্গে কোনো মান উল্লেখ নেই। তিরমিযী (২৭০৬) একটু দীর্ঘ শব্দে এটি বর্ণনা করে হাসান বলেছেন। মূল কথাটা সহজ: মজলিসে এসে সালাম দিন, উঠে যাওয়ার সময়ও সালাম দিন, কারণ প্রথম সালামের দাবি শেষেরটির চেয়ে বেশি নয়। তাই বেরোনোর পথেরও নিজের সালাম আছে, যেমন এ আয়াত তাকে দিয়েছে নিজের অনুমতি চাওয়া।"
          },
          {
            "en": "Most of us take care over arriving: the salam, the seat, the apology for being late. This hadith asks for the same care at the end, and the verse asks for more when the work is shared. Tell whoever is responsible, give the true reason, accept the answer, and go with a salam. And if you are the one being asked, let people go kindly where you can, and pray for them.",
            "bn": "আসার বেলায় আমরা বেশির ভাগ মানুষই যত্নবান: সালাম দিই, জায়গা দেখে বসি, দেরি হলে মাফ চাই। হাদীসটি চায় শেষেও একই যত্ন। আর কাজটা যখন সবার, আয়াত চায় আরও একটু বেশি। দায়িত্বে যিনি আছেন তাঁকে জানান, সত্যি কারণটা বলুন, উত্তর মেনে নিন, তারপর সালাম দিয়ে উঠুন। আর আপনার কাছেই যদি কেউ অনুমতি চায়, সম্ভব হলে হাসিমুখে যেতে দিন, আর তার জন্য দুআ করুন।"
          }
        ]
      }
    ]
  },
  "24:63": {
    "sections": [
      {
        "h": {
          "en": "A Call Unlike Any Other",
          "bn": "যে ডাক আর কারও মতো নয়"
        },
        "p": [
          {
            "en": "The preceding verse praised the believers who, when gathered with the Messenger on a matter that concerns them all, do not leave until they have asked his leave (24:62). This verse turns to the other side of that gathering. La taj'alu du'a'a r-rasuli baynakum ka-du'a'i ba'dikum ba'da: do not make the du'a' of the Messenger among you like the du'a' of some of you to others. Then: Allah already knows those of you who slip away, screening themselves. Then a warning for those who go against his command.",
            "bn": "আগের আয়াতে প্রশংসা এসেছে সেই মুমিনদের, যারা সবার স্বার্থের কোনো কাজে রসূলের সঙ্গে একত্র হলে তাঁর অনুমতি না নিয়ে চলে যায় না (২৪:৬২)। এ আয়াত সেই মজলিসের উল্টো দিকটা দেখায়। লা তাজআলূ দুআআর রসূলি বাইনাকুম কাদুআই বা'দিকুম বা'দা: রসূলের দুআকে তোমরা নিজেদের মধ্যে তোমাদের একের প্রতি অন্যের দুআর মতো বানিয়ো না। তারপর: তোমাদের মধ্যে যারা আড়াল নিয়ে চুপিসারে সরে পড়ে, আল্লাহ তাদের জানেন। শেষে সতর্কবাণী তাদের জন্য, যারা তাঁর আদেশের বিরুদ্ধে চলে।"
          },
          {
            "en": "Everything in the first clause turns on du'a', which covers calling, addressing, and praying for or against someone. And du'a' ar-rasul, the Messenger's du'a', can point either way: the call made to him, or the call he makes. The commentators read the clause in three ways, each with early names behind it, and all three are worth holding side by side before reaching for any of them.",
            "bn": "প্রথম বাক্যের সবকিছু ঘুরছে দুআ শব্দটিকে ঘিরে। এর মানে কাউকে ডাকা, সম্বোধন করা, আবার কারও পক্ষে বা বিপক্ষে প্রার্থনা করা। দুআউর রসূল কথাটাও দুই দিকে যেতে পারে: রসূলকে করা ডাক, অথবা রসূলের নিজের ডাক। তাফসীরকারেরা বাক্যটি তিনভাবে পড়েছেন, প্রতিটির পেছনে প্রথম যুগের আলেমরা। কোনোটির দিকে হাত বাড়ানোর আগে তিনটি পাঠই পাশাপাশি রেখে দেখার মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Not by His Bare Name",
          "bn": "শুধু নাম ধরে নয়"
        },
        "p": [
          {
            "en": "The first reading takes the Messenger as the person called. Ibn Kathir opens with ad-Dahhak's report from Ibn 'Abbas: they used to say, O Muhammad, O Abu l-Qasim, and Allah forbade it out of reverence for His Prophet, so they said, O Messenger of Allah, O Prophet of Allah. Mujahid and Sa'id ibn Jubayr, he adds, said the same. Muqatil adds O son of 'Abd Allah to the forms to avoid, and says: honour him instead.",
            "bn": "প্রথম পাঠে রসূল হলেন যাঁকে ডাকা হচ্ছে। ইবন কাসীর শুরু করেন দাহহাকের সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনা দিয়ে: লোকেরা বলত, ইয়া মুহাম্মাদ, ইয়া আবাল কাসিম। নবীর সম্মানের খাতিরে আল্লাহ তা নিষেধ করলেন, তখন তারা বলতে লাগল, ইয়া রসূলাল্লাহ, ইয়া নাবিয়্যাল্লাহ। ইবন কাসীর জানান, মুজাহিদ ও সাঈদ ইবন জুবাইরও একই কথা বলেছেন। মুকাতিল এড়িয়ে চলার তালিকায় যোগ করেন ইয়া ইবনা আবদিল্লাহ। তাঁর কথা, এর বদলে তাঁকে সম্মান দিয়ে ডাকো।"
          },
          {
            "en": "Others stress manner as much as name. In at-Tabari, Mujahid says they were told to call him O Messenger of Allah with gentleness and humility, not O Muhammad with a frown; Qatada says they were told to hold him in honour and dignity. Al-Qurtubi pictures a man shouting from a distance, O Abu l-Qasim, and points to 49:3 on those who lower their voices. Al-Baghawi and al-Muyassar give the same sense.",
            "bn": "কেউ কেউ নামের পাশাপাশি ধরনের উপরও জোর দেন। তাবারীর বর্ণনায় মুজাহিদ বলেন, তাদের বলা হয়েছিল নরম ও বিনয়ী সুরে ইয়া রসূলাল্লাহ বলে ডাকতে, মুখ গোমড়া করে ইয়া মুহাম্মাদ বলে নয়। কাতাদা বলেন, তাঁকে মর্যাদা ও সম্মান দিতে বলা হয়েছিল। কুরতুবী ছবি আঁকেন এমন লোকের, যে দূর থেকে চেঁচিয়ে ডাকছে, ইয়া আবাল কাসিম! তিনি মনে করিয়ে দেন ৪৯:৩ আয়াত, যেখানে রসূলের কাছে কণ্ঠ নিচু রাখা লোকদের প্রশংসা। বাগাভী ও মুয়াসসারও একই অর্থ দেন।"
          },
          {
            "en": "Ibn Kathir calls this the apparent sense of the context and sets it beside 2:104, say unzurna rather than ra'ina, and the opening of al-Hujurat, 49:2 to 49:5, on not raising voices over the Prophet's or calling him from behind the private rooms. All of this, he says, belongs to the courtesy of speaking to the Prophet. On this reading the clause teaches adab: the bearer of the message is not hailed like a neighbour.",
            "bn": "ইবন কাসীর এটাকে প্রসঙ্গের বাহ্যিক অর্থ বলেন। পাশে রাখেন ২:১০৪ আয়াত, যেখানে রা'ইনা না বলে উনযুরনা বলতে বলা হয়েছে, আর সূরা হুজুরাতের শুরু, ৪৯:২ থেকে ৪৯:৫, যেখানে নবীর কণ্ঠের উপর কণ্ঠ উঁচু না করার আর ঘরের পেছন থেকে তাঁকে না ডাকার কথা। তাঁর ভাষায়, এসবই নবীর সঙ্গে কথা বলার আদবের অধ্যায়। এ পাঠে বাক্যটি আদবের শিক্ষা। যিনি বাণী নিয়ে এসেছেন, তাঁকে প্রতিবেশীর মতো হাঁক দিয়ে ডাকা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Not to Provoke",
          "bn": "যে দুআ ডেকে আনতে নেই"
        },
        "p": [
          {
            "en": "The second reading makes the Messenger the caller, and du'a' his prayer against someone. At-Tabari gives it through the 'Awfi family chain from Ibn 'Abbas: the Messenger's prayer against you is binding, so beware of it. In his own words: do not expose yourselves to it by doing what angers him, for his prayer is not like other people's. Ibn Kathir reports that Ibn Abi Hatim recorded this from Ibn 'Abbas, al-Hasan al-Basri and 'Atiyya al-'Awfi.",
            "bn": "দ্বিতীয় পাঠে রসূল নিজেই ডাকছেন, আর দুআ মানে কারও বিরুদ্ধে তাঁর বদদুআ। তাবারী এটি আনেন আওফী পরিবারের সূত্রে ইবন আব্বাস (রাঃ) থেকে: তোমাদের বিরুদ্ধে রসূলের দুআ অবধারিত, কাজেই তা থেকে সাবধান থাকো। নিজের ভাষায় তাবারী বলেন: তাঁর অসন্তুষ্টির কাজ করে তাঁর বদদুআর মুখে নিজেদের ঠেলে দিয়ো না, কারণ তাঁর দুআ অন্য মানুষের দুআর মতো নয়। ইবন কাসীর জানান, ইবন আবী হাতিম এটি বর্ণনা করেছেন ইবন আব্বাস, হাসান বসরী ও আতিয়্যা আওফী থেকে।"
          },
          {
            "en": "Al-Baghawi gives it from Ibn 'Abbas too: his prayer against you, if you anger him, brings down affliction. So Ibn 'Abbas is reported on both sides: through ad-Dahhak for the first reading, and through the 'Awfi chain, al-Baghawi and al-Qurtubi for the second. The sources carry both reports, and none of the commentators here tries to reconcile them.",
            "bn": "বাগাভীও ইবন আব্বাস (রাঃ) থেকে এটি আনেন: রসূলকে অসন্তুষ্ট করলে তোমাদের বিরুদ্ধে তাঁর দুআ বিপদ নামিয়ে আনে। তাহলে ইবন আব্বাস (রাঃ)-এর নাম আসছে দুই দিকেই। দাহহাকের সূত্রে তিনি প্রথম পাঠের প্রবক্তা, আর আওফী সূত্রে এবং বাগাভী ও কুরতুবীর বর্ণনায় দ্বিতীয় পাঠের। সূত্রগুলো দুটি বর্ণনাই বহন করে। এখানকার কোনো তাফসীরকার দুটোকে মেলানোর চেষ্টা করেননি।"
          },
          {
            "en": "At-Tabari judges this the sounder reading, and his reason is the context. What comes before, in 24:62, forbids leaving the Messenger's gathering in a way he dislikes; what comes after threatens those who leave without his permission. A clause between them, he argues, fits better as a warning not to anger him until he is driven to pray against them than as a command to honour him in speech, which nothing around it mentions.",
            "bn": "তাবারী এটিকেই বেশি সঠিক পাঠ মনে করেন, আর তাঁর যুক্তি প্রসঙ্গ। আগে ২৪:৬২ আয়াত নিষেধ করেছে রসূলের অপছন্দের ভঙ্গিতে তাঁর মজলিস ছেড়ে যেতে। পরে আসছে বিনা অনুমতিতে চলে যাওয়া লোকদের প্রতি হুমকি। তাঁর মতে, মাঝখানের বাক্যটা সম্মানের সঙ্গে সম্বোধনের আদেশ হিসেবে কম মানায়, কারণ আশপাশে সে প্রসঙ্গের উল্লেখই নেই। বেশি মানায় সতর্কবাণী হিসেবে: তাঁকে এমন অসন্তুষ্ট করো না যে তিনি তোমাদের বিরুদ্ধে দুআ করতে বাধ্য হন।"
          }
        ]
      },
      {
        "h": {
          "en": "When He Summons, Come",
          "bn": "তিনি ডাকলে সাড়া দিন"
        },
        "p": [
          {
            "en": "A third reading also makes the Messenger the caller, but hears a summons rather than a prayer. As-Sa'di says: when the Messenger calls you, answering him is a duty, even during prayer; no one's word binds the whole community except his, because he is protected from error and we are addressed with following him. He cites 8:24: answer Allah and the Messenger when he calls you to what gives you life.",
            "bn": "তৃতীয় পাঠেও রসূল ডাকছেন, তবে এ ডাক বদদুআ নয়, আহ্বান। সা'দীর কথা: রসূল তোমাদের ডাকলে সাড়া দেওয়া ফরজ, এমনকি নামাযের মধ্যেও। রসূল ছাড়া আর কারও কথা গোটা উম্মাহর জন্য মেনে নেওয়া ও সে অনুযায়ী আমল করা বাধ্যতামূলক নয়। কারণ তিনি ভুল থেকে সুরক্ষিত, আর আমাদের তাঁকেই অনুসরণ করতে বলা হয়েছে। সা'দী উদ্ধৃত করেন ৮:২৪: আল্লাহ ও রসূলের ডাকে সাড়া দাও, যখন তিনি তোমাদের এমন কিছুর দিকে ডাকেন যা তোমাদের জীবন দেয়।"
          },
          {
            "en": "Then as-Sa'di adds the first reading too: do not call the Messenger as you call each other, O Muhammad or O Muhammad son of 'Abd Allah, but O Messenger of Allah, O Prophet of Allah, as befits his honour and his distinction from everyone else. For him the senses do not compete. The verse governs the call in both directions, his to us and ours to him.",
            "bn": "এরপর সা'দী প্রথম পাঠটিও যোগ করেন। রসূলকে তোমরা পরস্পরকে ডাকার মতো ডেকো না। ইয়া মুহাম্মাদ বা ইয়া মুহাম্মাদ ইবনা আবদিল্লাহ নয়, বলো ইয়া রসূলাল্লাহ, ইয়া নাবিয়্যাল্লাহ, কারণ তাঁর মর্যাদা আর সবার থেকে তাঁর বিশেষত্ব এটাই দাবি করে। তাঁর কাছে দুই অর্থে কোনো টানাপোড়েন নেই। ডাক দুই দিকেই চলে, তাঁর থেকে আমাদের দিকে আর আমাদের থেকে তাঁর দিকে, আর আয়াতটি দুটোরই নিয়ম বেঁধে দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an finds the summons reading more fitting in context, noting that Mazhari and Bayan al-Qur'an adopted it: when he calls, going to him is obligatory and leaving without his permission unlawful. It records the address reading as the one Ibn Kathir and al-Qurtubi relate from Ibn 'Abbas, and notes a courtesy inferred from it: elders too are called by titles of respect. So the three readings stand, each with its supporters; this article does not choose.",
            "bn": "মাআরিফুল কুরআন প্রসঙ্গের বিচারে আহ্বানের পাঠটিকে বেশি উপযুক্ত মনে করে, আর জানায় যে তাফসীরে মাযহারী ও বায়ানুল কুরআন এটিই গ্রহণ করেছে। তিনি ডাকলে তাঁর কাছে যাওয়া ফরজ, অনুমতি ছাড়া মজলিস ছেড়ে যাওয়া হারাম। সম্বোধনের পাঠটিকে সে উল্লেখ করে সেই ব্যাখ্যা হিসেবে, যা ইবন কাসীর ও কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন। এ পাঠ থেকে টানা একটা আদবের কথাও সে জানায়: মুরব্বিদেরও সম্মানসূচক সম্বোধনে ডাকা উচিত। তিনটি পাঠই তাই টিকে থাকে, প্রত্যেকটির নিজস্ব সমর্থক আছে। এ লেখা তাদের মধ্যে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Screened Behind One Another",
          "bn": "একে অন্যের আড়ালে"
        },
        "p": [
          {
            "en": "Qad ya'lamu llahu lladhina yatasallaluna minkum liwadha. Al-Qurtubi explains tasallul as slipping out, and liwadh as taking cover behind something for fear of being seen. At-Tabari, al-Baghawi and al-Qurtubi agree that liwadh is the verbal noun of lawadha, the mutual form, which is why the waw stays. The grammar is itself a picture: not a single person hiding, but a group screening each other, this man behind that.",
            "bn": "কাদ ইয়া'লামুল্লাহুল্লাযীনা ইয়াতাসাল্লালূনা মিনকুম লিওয়াযা। কুরতুবী বলেন, তাসাল্লুল মানে চুপিসারে বেরিয়ে যাওয়া, আর লিওয়ায মানে কেউ দেখে ফেলবে এই ভয়ে কোনো কিছুর আড়াল নেওয়া। তাবারী, বাগাভী ও কুরতুবী একমত, লিওয়ায হলো লাওয়াযা ক্রিয়ার মাসদার, যার মধ্যে পারস্পরিকতার অর্থ আছে, তাই ওয়াও অক্ষরটা বদলায়নি। ব্যাকরণটাই একটা ছবি এঁকে দেয়। কেউ একা লুকাচ্ছে না, একদল লোক পরস্পরকে আড়াল দিচ্ছে, এ ওর পেছনে, ও এর পেছনে।"
          },
          {
            "en": "Where did this happen? Ibn Kathir carries Muqatil ibn Hayyan's account: the hypocrites found the Friday sermon heavy and would shelter behind some of the Companions until they were out of the mosque. No one was to leave during the sermon without the Prophet's permission; a man who needed to go would point with his finger and be permitted without a word. Al-Baghawi gives the Friday account from Ibn 'Abbas, and al-Qurtubi from an-Naqqash.",
            "bn": "ঘটনাটা ঘটত কোথায়? ইবন কাসীর মুকাতিল ইবন হাইয়ানের বিবরণ আনেন: জুমুআর খুতবা মুনাফিকদের কাছে ভারী লাগত, তাই তারা কোনো কোনো সাহাবীর আড়াল নিয়ে মসজিদ থেকে বেরিয়ে যেত। খুতবা চলাকালে নবী ﷺ-এর অনুমতি ছাড়া কারও বের হওয়ার নিয়ম ছিল না। কারও যাওয়ার দরকার হলে সে আঙুল দিয়ে ইশারা করত, আর মুখে কোনো কথা ছাড়াই অনুমতি পেত। বাগাভী জুমুআর এ বিবরণ আনেন ইবন আব্বাস (রাঃ) থেকে, আর কুরতুবী আনেন নাক্কাশ থেকে।"
          },
          {
            "en": "Others place the scene elsewhere: the digging of the Trench, as a view in al-Baghawi; slipping back from a campaign, in al-Qurtubi, with al-Hasan's gloss of liwadh as flight from jihad. As-Suddi, in Ibn Kathir, says that in a congregation they hid behind each other so he would not see them. Sufyan says: from the row. Mujahid says: khilafan, in opposition. In at-Tabari, ad-Dahhak says they screened themselves behind each other and stood up to go, and Ibn Zayd names them as the hypocrites who went back without permission.",
            "bn": "কেউ কেউ দৃশ্যটা অন্য জায়গায় দেখেন। বাগাভীতে একটি মত খন্দকের পরিখা খোঁড়ার কথা বলে। কুরতুবীতে আরেকটি মত বলে যুদ্ধাভিযান থেকে চুপিচুপি ফিরে আসার কথা, সঙ্গে হাসান বসরীর ব্যাখ্যা: লিওয়ায মানে জিহাদ থেকে পালানো। ইবন কাসীরের বর্ণনায় সুদ্দী বলেন, জামাআতে তারা একে অন্যের পেছনে লুকাত, যাতে তিনি দেখতে না পান। সুফইয়ান বলেন: কাতার থেকে। মুজাহিদ বলেন: খিলাফান, বিরুদ্ধাচরণ করে। তাবারীর বর্ণনায় দাহহাক বলেন, তারা একে অন্যের আড়ালে থেকে উঠে চলে যেত। আর ইবন যায়দ বলেন, এরা সেই মুনাফিক, যারা অনুমতি ছাড়াই ফিরে যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Hidden From Him, Not From Allah",
          "bn": "তাঁর চোখ এড়ালেও আল্লাহর নয়"
        },
        "p": [
          {
            "en": "Qad ya'lamu: Allah already knows. At-Tabari draws it out for those who leave the Prophet without permission, under cover and in secret: even if what they do is hidden from the Messenger, it is not hidden from Allah. Al-Baghawi calls the sentence a threat of recompense. As-Sa'di ties it to 24:62: having praised those who stay until they ask leave, Allah threatens those who go without asking, and will repay them in full.",
            "bn": "কাদ ইয়া'লামু: আল্লাহ অবশ্যই জানেন। যারা আড়াল নিয়ে গোপনে অনুমতি ছাড়া নবীর কাছ থেকে চলে যায়, তাদের জন্য তাবারী কথাটা খুলে বলেন: তাদের কাজ রসূলের চোখ এড়িয়ে গেলেও আল্লাহর কাছে গোপন থাকে না। বাগাভী বলেন, বাক্যটি প্রতিফলের হুমকি। সা'দী একে জুড়ে দেন ২৪:৬২ আয়াতের সঙ্গে। যারা অনুমতি চাওয়া পর্যন্ত থেকে যায়, তাদের প্রশংসার পর আল্লাহ হুমকি দিচ্ছেন তাদের, যারা না জিজ্ঞেস করেই চলে যায়। তিনি তাদের পুরো প্রতিদান দেবেন।"
          },
          {
            "en": "As-Sa'di then reasons from the lesser case to the greater. Those who left were off to some affair of their own, against the command of Allah and His Messenger; how much worse for someone who abandons Allah's command with no affair at all. Slipping away is rarely loud. It usually borrows someone else's shadow, and the verse names that shadow as no shelter.",
            "bn": "এরপর সা'দী ছোট থেকে বড়র দিকে যুক্তি টানেন। যারা চলে গেছে, তারা গেছে নিজেদের কোনো কাজে, আল্লাহ ও তাঁর রসূলের আদেশের বিপরীতে। তাহলে যার কোনো কাজই নেই, তবু আল্লাহর আদেশ ফেলে চলে যায়, তার অবস্থা কত খারাপ! সরে পড়া খুব কমই শোরগোল করে হয়। সাধারণত তা অন্যের ছায়া ধার করে, আর আয়াতটি জানিয়ে দেয় সেই ছায়া কোনো আশ্রয় নয়।"
          },
          {
            "en": "This needs saying plainly. The verse describes particular people in the Messenger's lifetime, whom the commentators identify as hypocrites, and condemns what they did. It names no one living and licenses nothing against any present person or community. It gives no reader the right to call a neighbour who leaves a sermon early a hypocrite. Its mirror faces the reader's own heart, which alone knows why it leaves.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি রসূলের জীবদ্দশার নির্দিষ্ট কিছু লোকের কথা বলে, তাফসীরকারেরা যাদের মুনাফিক বলে চিহ্নিত করেছেন, আর তাদের কাজের নিন্দা করে। আজকের কোনো জীবিত মানুষের নাম এতে নেই, বর্তমানের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এটি দেয় না। খুতবা শেষের আগে উঠে যাওয়া প্রতিবেশীকে মুনাফিক বলার অধিকার এ আয়াত কাউকে দেয় না। এর আয়না পাঠকের নিজের অন্তরের দিকে ধরা, যে অন্তর একাই জানে সে কেন উঠে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Command, and Turning From",
          "bn": "কার আদেশ, কোন দিকে মুখ"
        },
        "p": [
          {
            "en": "Fal-yahdhari lladhina yukhalifuna 'an amrihi: so let those beware who go against his command. Whose command? Al-Qurtubi records both answers: Allah's, said Yahya ibn Sallam; the Messenger's, said Qatada. Ibn Kathir and al-Muyassar take it as the Messenger's. Ibn Kathir explains it as his way, his Sunna and his law, against which all words and deeds are weighed: what agrees is accepted, and what differs is returned to whoever said or did it.",
            "bn": "ফালইয়াহযারিল্লাযীনা ইউখালিফূনা আন আমরিহী: কাজেই যারা তাঁর আদেশের বিরুদ্ধে চলে, তারা সাবধান হোক। কার আদেশ? কুরতুবী দুটি উত্তরই লিখে রাখেন: ইয়াহইয়া ইবন সাল্লামের মতে আল্লাহর, কাতাদার মতে রসূলের। ইবন কাসীর ও মুয়াসসার একে রসূলের আদেশ ধরেন। ইবন কাসীরের ব্যাখ্যায় এ হলো তাঁর পথ, তাঁর সুন্নাহ ও শরীয়ত, যার পাল্লায় সব কথা ও কাজ মাপা হবে। যা মেলে তা গ্রহণযোগ্য, আর যা মেলে না তা বক্তা বা কর্তার দিকেই ফিরিয়ে দেওয়া হবে।"
          },
          {
            "en": "Here Ibn Kathir cites a general narration, not about this verse, as established in the two Sahihs and elsewhere. Muslim's wording, from 'A'isha (1718b): \"He who did any act for which there is no sanction from our behalf, that is to be rejected.\" Al-Qurtubi notes that jurists argue from this verse that a command makes its content obligatory: Allah has warned against going against it and threatened punishment, so going against it is forbidden and complying is required.",
            "bn": "এখানে ইবন কাসীর একটি সাধারণ হাদীস আনেন, যা এ আয়াত প্রসঙ্গে বর্ণিত নয়। তাঁর ভাষায় এটি দুই সহীহ গ্রন্থ ও অন্যত্র প্রমাণিত। আয়েশা (রাঃ) থেকে মুসলিমের (১৭১৮b) শব্দে: \"যে এমন কোনো আমল করল, যার উপর আমাদের নির্দেশনা নেই, তা প্রত্যাখ্যাত\" (আমাদের অনুবাদ)। কুরতুবী জানান, ফকীহগণ এ আয়াত থেকে প্রমাণ নেন যে আদেশ বাধ্যবাধকতা বোঝায়। কারণ আল্লাহ তাঁর আদেশ অমান্য করা থেকে সাবধান করেছেন আর শাস্তির হুমকি দিয়েছেন। কাজেই অমান্য করা হারাম, আর পালন করা ফরজ।"
          },
          {
            "en": "Then a small word, the 'an of 'an amrihi. Al-Qurtubi reports that Abu 'Ubayda and al-Akhfash held it redundant, and al-Baghawi's first gloss calls it a connective. Al-Khalil and Sibawayh, in al-Qurtubi, held it meaningful: after his command, as in 18:50, fa-fasaqa 'an amri rabbihi. At-Tabari reads in it the sense of turning: those who slip away from his command and turn their backs on it.",
            "bn": "এবার ছোট্ট একটি শব্দ, আন আমরিহী কথাটার আন। কুরতুবী জানান, আবূ উবায়দা ও আখফাশের মতে এটি অতিরিক্ত, আর বাগাভীর প্রথম ব্যাখ্যাও একে সংযোজক অব্যয় বলে। কুরতুবীর বর্ণনায় খলীল ও সীবাওয়াইহের মত ভিন্ন: এটি অর্থবহ, মানে তাঁর আদেশের পরে, যেমন ১৮:৫০ আয়াতে ফাফাসাকা আন আমরি রব্বিহী। তাবারী এতে মুখ ফিরিয়ে নেওয়ার অর্থ দেখেন: যারা তাঁর আদেশ থেকে সরে পড়ে আর পিঠ দেখিয়ে চলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Trial Within, a Pain Without",
          "bn": "ভেতরের ফিতনা, বাইরের যন্ত্রণা"
        },
        "p": [
          {
            "en": "An tusibahum fitnatun: lest a fitna strike them. In at-Tabari, ad-Dahhak says the heart is sealed, and such a man is not safe from voicing disbelief; at-Tabari says their hearts are sealed and they disbelieve; and the line after Ibn Zayd's report reads: the fitna here is disbelief. Al-Qurtubi adds being killed, from Ibn 'Abbas; earthquakes and terrors, from 'Ata'; an unjust ruler set over them, from Ja'far ibn Muhammad. Al-Baghawi gives Mujahid: trial in this world.",
            "bn": "আন তুসীবাহুম ফিতনাতুন: যাতে কোনো ফিতনা তাদের পেয়ে না বসে। তাবারীর বর্ণনায় দাহহাক বলেন, অন্তরে মোহর পড়ে যায়, তখন মুখে কুফর প্রকাশ করে ফেলা থেকেও সে নিরাপদ থাকে না। তাবারী নিজেও বলেন, অন্তরে মোহর পড়বে আর তারা কুফরিতে লিপ্ত হবে। ইবন যায়দের বর্ণনার পরের লাইনে আছে: এখানে ফিতনা মানে কুফর। কুরতুবী আরও মত যোগ করেন: ইবন আব্বাস (রাঃ)-এর মতে নিহত হওয়া, আতার মতে ভূমিকম্প আর ভয়াবহ বিপদ, জাফর ইবন মুহাম্মাদের মতে তাদের উপর চাপিয়ে দেওয়া এক জালিম শাসক। বাগাভী আনেন মুজাহিদের মত: দুনিয়ার বিপদ।"
          },
          {
            "en": "Ibn Kathir puts the fitna in the heart: disbelief, hypocrisy or innovation; as-Sa'di says shirk and evil. Then aw yusibahum 'adhabun alim: or a painful punishment strike them. At-Tabari places it in this world, and Ibn Kathir too, naming killing, a prescribed penalty or prison. Al-Muyassar places it in the Hereafter, as does al-Baghawi, who adds that some said it comes soon, in this world. These are readings of a warning, and none hands any reader a sentence to carry out.",
            "bn": "ইবন কাসীরের মতে এ ফিতনা অন্তরের ভেতরে: কুফর, নিফাক বা বিদআত। সা'দী বলেন শিরক আর অনিষ্ট। তারপর আও ইউসীবাহুম আযাবুন আলীম: অথবা যন্ত্রণাদায়ক শাস্তি তাদের পাকড়াও করবে। তাবারী একে দুনিয়াতেই রাখেন, ইবন কাসীরও, আর তিনি উল্লেখ করেন হত্যা, নির্ধারিত দণ্ড বা কারাবাসের কথা। মুয়াসসার একে রাখে আখিরাতে, বাগাভীও তাই, যদিও তিনি জানান কেউ কেউ বলেছেন এটি দুনিয়াতেই দ্রুত আসবে। এগুলো এক সতর্কবাণীর ব্যাখ্যা। কোনো পাঠকের হাতে কারও উপর রায় কার্যকর করার ভার এদের কোনোটিই তুলে দেয় না।"
          },
          {
            "en": "Ibn Kathir closes with a second general narration, not told about this verse, which he cites from Ahmad and says al-Bukhari and Muslim recorded. Muslim's wording through the same Hammam chain from Abu Hurayra (2284c): \"A person lit fire and when the atmosphere was aglow, moths and insects began to fall into the fire, but I am there to hold them back, but they are plunging into it despite my efforts, and he further added: That is your example and mine. I am there to hold you back from fire and to save you from it, but you are plunging into it despite my efforts.\"",
            "bn": "ইবন কাসীর শেষ করেন আরেকটি সাধারণ হাদীস দিয়ে, যা এ আয়াত প্রসঙ্গে বর্ণিত নয়। তিনি এটি আহমাদ থেকে আনেন এবং বলেন, বুখারী ও মুসলিম এটি বর্ণনা করেছেন। আবূ হুরায়রা (রাঃ) থেকে একই হাম্মাম সূত্রে মুসলিমের (২২৮৪c) শব্দে: \"আমার দৃষ্টান্ত সেই লোকের মতো, যে আগুন জ্বালাল। চারপাশ যখন আলোকিত হলো, তখন পতঙ্গ আর আগুনে পড়া এসব প্রাণী তাতে পড়তে লাগল। সে তাদের ঠেকাতে লাগল, কিন্তু তারা তাকে হারিয়ে দিয়ে আগুনে ঝাঁপিয়ে পড়তে থাকল। তিনি বললেন: এটাই আমার আর তোমাদের দৃষ্টান্ত। আমি তোমাদের কোমরবন্ধ ধরে আগুন থেকে টেনে রাখছি, আগুন থেকে সরে এসো, আগুন থেকে সরে এসো। কিন্তু তোমরা আমাকে হারিয়ে দিয়ে তাতে ঝাঁপিয়ে পড়ছ।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "That image gathers the whole verse. The caller is not calling for himself; his summons is a hand on the belt, pulling back from the fire, and slipping away is breaking free of that hand. To honour his name, to fear provoking him, to answer when he calls: every reading arrives at the same place. A believer does not weigh his word as merely another voice among many.",
            "bn": "ছবিটা পুরো আয়াতকে এক জায়গায় জড়ো করে। যিনি ডাকছেন, তিনি নিজের জন্য ডাকছেন না। তাঁর ডাক যেন কোমরবন্ধে রাখা হাত, যা আগুন থেকে পেছনে টেনে রাখে, আর চুপিসারে সরে পড়া মানে সেই হাত ছাড়িয়ে নেওয়া। তাঁর নাম সম্মানের সঙ্গে নেওয়া, তাঁকে অসন্তুষ্ট করতে ভয় পাওয়া, তিনি ডাকলে সাড়া দেওয়া: প্রতিটি পাঠ একই জায়গায় পৌঁছায়। মুমিন তাঁর কথাকে আরও অনেক কণ্ঠের মতো আরেকটা কণ্ঠ বলে মাপে না।"
          }
        ]
      }
    ]
  }
});
