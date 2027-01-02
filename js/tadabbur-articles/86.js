/**
 * Tadabbur long-form articles — surah 86.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "86:1": {
    "sections": [
      {
        "h": {
          "en": "Two Words, Two Oaths",
          "bn": "দুই শব্দে দুই শপথ"
        },
        "p": [
          {
            "en": "Wa-s-sama'i wa-t-tariq: by the sky, and by at-tariq, the one that comes at night. The verse is two words in the Arabic text, and it opens Surat at-Tariq, which Ibn Kathir, al-Baghawi and al-Qurtubi all call Makkan. Al-Qurtubi adds that it has seventeen verses. Before he explains a single word, he counts what the verse holds: two oaths. The sky is one oath, he says, and at-tariq is another. So the surah begins with two witnesses, joined by a single wa, and.",
            "bn": "ওয়াস সামায়ি ওয়াত তারিক: শপথ আসমানের, আর শপথ আত-তারিকের, যে রাতে আসে। আরবি পাঠে আয়াতটি মাত্র দুটি শব্দ। এ দিয়েই শুরু সূরা আত-তারিক, যাকে ইবন কাসীর, বাগাভী ও কুরতুবী তিনজনই মক্কী বলেছেন। কুরতুবী যোগ করেন, এর আয়াত সতেরোটি। কোনো শব্দের ব্যাখ্যায় যাওয়ার আগে তিনি গুনে দেখান আয়াতে কী আছে: দুটি শপথ। আসমান একটি শপথ, আর আত-তারিক আরেকটি। অর্থাৎ সূরা শুরু হচ্ছে দুজন সাক্ষী দিয়ে, মাঝে শুধু একটি ওয়া, মানে আর।"
          },
          {
            "en": "An oath in Arabic leaves the listener waiting for what it is sworn for. The next verse asks, and what will make you know what at-tariq is? The verse after answers, an-najm ath-thaqib, the piercing star. Only then comes the sentence the oaths were sworn for, that every soul has a guardian over it, treated in its own article under 86:4. As-Sa'di's note on this verse is a single line: Allah the Exalted says, followed by the two words themselves.",
            "bn": "আরবিতে শপথ শুনলে শ্রোতা অপেক্ষা করে, কীসের জন্য এই শপথ। পরের আয়াতে প্রশ্ন: আত-তারিক কী, তা তোমাকে কে জানাবে? তার পরের আয়াতে উত্তর: আন-নাজমুস সাকিব, ভেদকারী তারা। তারপরই আসে সেই বাক্য, যার জন্য শপথগুলো করা হয়েছে: প্রত্যেক প্রাণের উপর একজন রক্ষক আছে। সে আলোচনা ৮৬:৪ আয়াতের নিজস্ব প্রবন্ধে। এ আয়াতে সাদীর টীকা মাত্র এক লাইন: আল্লাহ তাআলা বলেন, তারপর শব্দ দুটি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sky and What It Holds",
          "bn": "আসমান ও তার বুকে যা আছে"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the pair as one picture. Allah swears, he says, by the sky and by what He has placed in it of shining stars, and that is why He said, by the sky and at-tariq. The Muyassar puts it in one line: Allah, glorified is He, swore by the sky and by the star that comes at night. At-Tabari and al-Qurtubi both relay from Ibn 'Abbas the shortest gloss: the sky, and what comes knocking in it. On each reading the second oath belongs to the first.",
            "bn": "ইবন কাসীর জোড়াটিকে একটি ছবি হিসেবে পড়েন। তাঁর ভাষায়, আল্লাহ শপথ করছেন আসমানের, আর তাতে তিনি যে উজ্জ্বল তারাগুলো রেখেছেন তার। সে কারণেই বলেছেন: শপথ আসমানের ও আত-তারিকের। মুয়াসসার এক লাইনে বলে: মহিমাময় আল্লাহ শপথ করেছেন আসমানের, আর সেই তারার যা রাতে আসে। তাবারী ও কুরতুবী দুজনেই ইবন আব্বাস (রাঃ) থেকে সবচেয়ে ছোট ব্যাখ্যাটি আনেন: আসমান, আর তাতে যা কড়া নেড়ে আসে। প্রতিটি পাঠেই দ্বিতীয় শপথ প্রথমটিরই অংশ।"
          },
          {
            "en": "Ma'arif al-Qur'an calls this the first oath of the surah, by the sky and tariq, and renders the word as the Night-Comer. Stars, it explains, normally disappear during the day and appear only at night, and so they are called tariq. It notes that the Qur'an itself raises the question in 86:2 and answers it in 86:3. The two words of this verse are a summons to look up; what is seen there is named a moment later.",
            "bn": "মাআরিফুল কুরআন একে বলে সূরার প্রথম শপথ: আসমান ও তারিকের শপথ। শব্দটির অর্থ সেখানে রাতের আগন্তুক। ব্যাখ্যা এই: তারারা সাধারণত দিনে হারিয়ে যায়, দেখা দেয় শুধু রাতে, তাই তাদের তারিক বলা হয়। মাআরিফ লক্ষ করে, প্রশ্নটা কুরআন নিজেই তোলে ৮৬:২ আয়াতে, আর উত্তরও দেয় ৮৬:৩ আয়াতে। এ আয়াতের দুটি শব্দ আসলে উপরে তাকানোর ডাক। সেখানে কী দেখা যায়, তার নাম আসে একটু পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Name for Every Night Visitor",
          "bn": "রাতের সব আগন্তুকের এক নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi records Qatada's view that the word is general, covering all the stars, because they rise by night, and whoever comes to you by night is a tariq. Al-Qurtubi then states it as his own explanation: at-tariq is the star, a name for a kind rather than for one star, so called because it comes by night. Al-Baghawi says the same in fewer words: at-tariq is the star that appears at night, and whatever comes to you by night is a tariq.",
            "bn": "কুরতুবী কাতাদার মত উল্লেখ করেন: শব্দটি সাধারণ, সব তারাকে বোঝায়, কারণ তারা রাতে ওঠে। আর যে রাতে তোমার কাছে আসে, সে-ই তারিক। এরপর কুরতুবী নিজের ব্যাখ্যা হিসেবে বলেন: আত-তারিক মানে তারা। এটি কোনো একটি তারার নাম নয়, গোটা জাতের নাম। রাতে আসে বলেই এ নাম। বাগাভী আরও কম কথায় একই কথা বলেন: আত-তারিক সেই তারা যা রাতে দেখা দেয়, আর রাতে যা-ই তোমার কাছে আসে, তা-ই তারিক।"
          },
          {
            "en": "Al-Qurtubi writes that the Arabs call anyone who heads somewhere at night a tariq. People say taraqa fulan, so-and-so came by night, and the verb runs taraqa, yatruqu, turuqan, and the person who does it is a tariq. At-Tabari gives Qatada by a second chain with a slightly different turn: at-tariq is the appearing of the stars, as if to say, it comes to you at night. The root's older sense of knocking, which al-Qurtubi takes from al-Mawardi, is set out under 86:4.",
            "bn": "কুরতুবী লেখেন, রাতে কোথাও যাওয়া যে-কোনো লোককে আরবরা বলে তারিক। বলা হয়, তারাকা ফুলান, অমুক রাতে এসেছে। ক্রিয়াটির রূপ তারাকা, ইয়াতরুকু, তুরূকান, আর যে আসে সে তারিক। তাবারী আরেকটি সনদে কাতাদার কথা আনেন, তাতে সামান্য ভিন্ন সুর: আত-তারিক মানে তারাদের দেখা দেওয়া, যেন বলা হচ্ছে, সে রাতে তোমার কাছে আসে। ধাতুটির পুরোনো অর্থ কড়া নাড়া, যা কুরতুবী মাওয়ারদী থেকে নিয়েছেন, তার আলোচনা ৮৬:৪ আয়াতে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the plain conclusion. The Qur'an does not specify any particular star, and so the word may be applied to any star. It adds that some commentators name the Pleiades or Saturn, and support their view from Arabic speech. That dispute is laid out under 86:4. What this verse adds is the breadth of the word: a name that the Arabs gave to every arrival after dark, which the Qur'an here gives to the stars.",
            "bn": "মাআরিফুল কুরআন সহজ সিদ্ধান্ত টানে। কুরআন কোনো নির্দিষ্ট তারার কথা বলেনি, তাই শব্দটি যে-কোনো তারার বেলায় খাটে। সেখানে এ কথাও আছে যে কিছু তাফসীরকার সুরাইয়া (কৃত্তিকা নক্ষত্রপুঞ্জ) কিংবা শনি গ্রহের নাম বলেন, আর আরবদের কথা থেকে প্রমাণ দেন। সেই মতভেদের আলোচনা ৮৬:৪ আয়াতে। এ আয়াত যা যোগ করে তা শব্দটির প্রশস্ততা: আরবরা অন্ধকারের পর আসা সব আগন্তুককে যে নাম দিত, কুরআন এখানে সে নামটাই দিচ্ছে তারাদের।"
          }
        ]
      },
      {
        "h": {
          "en": "By Night, or Also by Day",
          "bn": "শুধু রাতে, নাকি দিনেও"
        },
        "p": [
          {
            "en": "Most of the sources tie the word to the night. At-Tabari's Qatada says a visitor that knocks by night and hides by day; al-Baghawi says whatever comes to you by night; Ma'arif al-Qur'an says the stars appear only at night. Al-Qurtubi records a dissenting note with the words wa-qala qawm, and a group said: it can also be by day. He supports it from Arab usage, where one says ataytuka al-yawma tarqatayn, I came to you today twice, using the same root for a daytime visit.",
            "bn": "বেশির ভাগ উৎস শব্দটিকে রাতের সঙ্গে বাঁধে। তাবারীর বর্ণনায় কাতাদা বলেন, এমন আগন্তুক যে রাতে কড়া নাড়ে আর দিনে লুকিয়ে থাকে। বাগাভী বলেন, রাতে যা তোমার কাছে আসে। মাআরিফুল কুরআন বলে, তারারা দেখা দেয় শুধু রাতে। কুরতুবী এর বিপরীতে একটি মত আনেন, ওয়া কালা কাওম, অর্থাৎ একদল বলেছে: দিনেও হতে পারে। প্রমাণ দেন আরবদের বাকরীতি থেকে। তারা বলে, আতাইতুকাল ইয়াওমা তারকাতাইন, আজ আমি তোমার কাছে দুবার এসেছি। দিনের বেলার আসাতেও একই ধাতু।"
          },
          {
            "en": "Al-Qurtubi follows this with a supplication he attributes to the Prophet ﷺ that uses the plural tawariq of the night and of the day. He gives it no source and no chain, and no text read here confirms it, so it is only mentioned here as evidence he offers for usage, and nothing is built on it. He does not decide between the two views, and neither does this article. For the verse itself the difference is small: the star it swears by is one that is seen once the day has gone.",
            "bn": "এরপর কুরতুবী নবী ﷺ-এর নামে একটি দোয়া উল্লেখ করেন, যাতে রাতের ও দিনের তাওয়ারিক, অর্থাৎ আগন্তুকদের কথা আছে। তিনি এর কোনো উৎস বা সনদ দেননি, আর যাচাই করা কোনো পাঠও তা নিশ্চিত করে না। তাই শব্দের ব্যবহার দেখাতে তিনি যে প্রমাণ দিয়েছেন, শুধু সে হিসেবেই এর উল্লেখ। এর উপর কিছু দাঁড় করানো হলো না। দুই মতের মধ্যে কুরতুবী কোনোটি বেছে নেননি, এ প্রবন্ধও নেয় না। আয়াতের জন্য পার্থক্যটা সামান্য। যে তারার শপথ এখানে, তা দেখা যায় দিন ফুরোনোর পর।"
          }
        ]
      },
      {
        "h": {
          "en": "Lines the Poets Left",
          "bn": "কবিদের রেখে যাওয়া চরণ"
        },
        "p": [
          {
            "en": "To show how the Arabs used the word, al-Qurtubi quotes their poets. He first quotes two lines of old love poetry for the verb of coming by night, one of them saying, whenever I came as a tariq. Then he gives two lines of Ibn ar-Rumi: O you who sleep the night, glad at its beginning, misfortunes may come knocking before dawn. Do not rejoice in a night whose first part was sweet, for many a night's end has kindled a fire. Here the verb yatruqna, they knock by night, is used of calamities.",
            "bn": "আরবরা শব্দটি কীভাবে ব্যবহার করত, তা দেখাতে কুরতুবী তাদের কবিদের উদ্ধৃত করেন। রাতে আসার ক্রিয়ার প্রমাণে তিনি প্রথমে পুরোনো প্রেমের কবিতার দুটি চরণ আনেন। একটিতে কবি বলেন, যখনই আমি তারিক হয়ে এসেছি। তারপর ইবনুর রূমীর দুটি চরণ: ওহে রাতের ঘুমন্ত, রাতের শুরু দেখে খুশি হয়ে আছ, বিপদ কিন্তু ভোরের আগেই কড়া নাড়তে পারে। যে রাতের প্রথম ভাগ মধুর, তা নিয়ে উল্লাস কোরো না। কত রাতের শেষ ভাগে আগুন জ্বলে উঠেছে। এখানে ইয়াতরুকনা, রাতে কড়া নাড়ে, ক্রিয়াটি বলা হয়েছে বিপদের বেলায়।"
          },
          {
            "en": "He also cites Jarir on turuq, a night visit: the hunter of hearts came to you by night, but this is no hour for visiting, so go back in peace. And he gives a lexical witness. In as-Sihah, he reports, at-tariq is the star that is called the morning star. From that sense comes the line of Hind: nahnu banatu Tariq, we are the daughters of Tariq, walking on cushions. Al-Qurtubi explains it: our father, in nobility, is like the shining star.",
            "bn": "রাতের আগমন, তুরূক, বোঝাতে তিনি জারীরের চরণও আনেন: হৃদয়-শিকারিণী রাতে তোমার কাছে এসেছে, কিন্তু এটা দেখা করার সময় নয়, শান্তিতে ফিরে যাও। সঙ্গে একটি অভিধানের সাক্ষ্যও দেন। তিনি জানান, আস-সিহাহ অভিধানে আত-তারিক সেই তারা, যাকে ভোরের তারা বলা হয়। এই অর্থ থেকেই হিন্দের চরণ: নাহনু বানাতু তারিক, আমরা তারিকের কন্যা, গদির উপর দিয়ে হাঁটি। কুরতুবী এর ব্যাখ্যা দেন: আমাদের পিতা আভিজাত্যে উজ্জ্বল তারার মতো।"
          },
          {
            "en": "These lines are evidence for meaning, not commentary on the verse. Together they show the range of the word: a visit in love poetry, a guest turned away, a disaster before dawn, a noble ancestor, the morning star. The Qur'an takes a word that carried all of this and fixes its sense for the listener in 86:3. Ibn ar-Rumi's two lines are worth keeping all the same. A night that began well is not yet over, and the surah itself soon turns to the Day when secrets are put to the test, in 86:9.",
            "bn": "এ চরণগুলো অর্থের সাক্ষী, আয়াতের তাফসীর নয়। একসঙ্গে রাখলে শব্দটির পরিসর চোখে পড়ে: প্রেমের কবিতার রাতের সাক্ষাৎ, ফিরিয়ে দেওয়া অতিথি, ভোরের আগের বিপদ, অভিজাত পূর্বপুরুষ, ভোরের তারা। এত অর্থ বহন করা একটি শব্দ কুরআন নেয়, আর ৮৬:৩ আয়াতে শ্রোতার জন্য তার অর্থ বেঁধে দেয়। তবু ইবনুর রূমীর চরণ দুটি মনে রাখার মতো। যে রাত ভালোভাবে শুরু হয়েছে, তা এখনো শেষ হয়নি। আর সূরাটিও একটু পরেই ফিরে তাকায় সেই দিনের দিকে, যেদিন গোপন কথাগুলো যাচাই করা হবে, ৮৬:৯ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Traveller Coming Home Late",
          "bn": "দেরিতে ঘরে ফেরা মুসাফির"
        },
        "p": [
          {
            "en": "The same verb appears in a hadith. Al-Qurtubi cites a prohibition on the traveller coming to his family by night; Ibn Kathir says the authentic hadith supports Qatada's reading. Al-Bukhari records it in his Sahih from Jabir in these words: the Prophet ﷺ forbade a man to come to his family by night. The Arabic is an yatruqa ahlahu laylan, and the case meant is a man returning from a journey. In another entry al-Bukhari records from Jabir that the Prophet ﷺ disliked a man coming to his family turuqan, by night.",
            "bn": "একই ক্রিয়া একটি হাদীসে এসেছে। কুরতুবী উল্লেখ করেন, মুসাফিরকে রাতে পরিবারের কাছে আসতে নিষেধ করা হয়েছে। ইবন কাসীর বলেন, সহীহ হাদীস কাতাদার ব্যাখ্যাকে সমর্থন করে। বুখারী তাঁর সহীহ গ্রন্থে জাবির (রাঃ) থেকে তা বর্ণনা করেছেন এই ভাষায়: নবী ﷺ নিষেধ করেছেন, কেউ যেন রাতে নিজের পরিবারের কাছে না আসে। আরবিতে: আন ইয়াতরুকা আহলাহু লাইলান। কথাটা সফর থেকে ফেরা লোকের বেলায়। আরেকটি বর্ণনায় বুখারী জাবির (রাঃ) থেকে আনেন, নবী ﷺ অপছন্দ করতেন কেউ তুরূকান, অর্থাৎ রাতে, নিজের পরিবারের কাছে আসুক।"
          },
          {
            "en": "Al-Qurtubi's version gives the reason: so that the household may make itself ready, and al-Bukhari records a reason of that kind from Jabir in a separate entry. The hadith is about manners, not about this verse, and none of the commentators attaches it to the oath as its meaning. What it shows is the feel of the word: a tariq arrives unannounced, after the house has settled. The star of this verse comes the same way, without asking, once the light is gone.",
            "bn": "কুরতুবীর বর্ণনায় কারণটাও আছে: যাতে ঘরের লোকেরা নিজেদের গুছিয়ে নিতে পারে। এ ধরনের কারণ বুখারীও জাবির (রাঃ) থেকে আলাদা একটি বর্ণনায় এনেছেন। হাদীসটি আদব নিয়ে, এ আয়াত নিয়ে নয়। কোনো তাফসীরকারই একে শপথটির অর্থ হিসেবে জোড়েননি। এটি দেখায় শব্দটির স্বাদ: তারিক আসে না জানিয়ে, ঘর যখন নিঝুম হয়ে গেছে তখন। এ আয়াতের তারাও আসে সেভাবেই, অনুমতি না চেয়ে, আলো নিভে যাওয়ার পর।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited at Zuhr and 'Asr",
          "bn": "জোহর ও আসরের তিলাওয়াত"
        },
        "p": [
          {
            "en": "One narration names this surah in the daily prayer. At-Tirmidhi records from Jabir ibn Samura: For Zuhr and 'Asr, Allah's Messenger ﷺ would recite: By the heavens, holding the Buruj, and By the heavens and at-Tariq, and similar to them. At-Tirmidhi grades it hasan. An-Nasa'i records the same report from Jabir ibn Samura in his Sunan, without a grading of his own. None of the tafsir fetched for this verse cites it, and it is not attached to the verse's meaning; it tells us how the surah was used.",
            "bn": "একটি বর্ণনায় দৈনিক নামাজে এ সূরার নাম এসেছে। তিরমিযী জাবির ইবন সামুরা (রাঃ) থেকে বর্ণনা করেন: জোহর ও আসরে আল্লাহর রাসূল ﷺ পড়তেন ওয়াস সামায়ি যাতিল বুরূজ, আর ওয়াস সামায়ি ওয়াত তারিক, আর এ রকম সূরা। তিরমিযী একে হাসান বলেছেন। নাসায়ীও তাঁর সুনানে জাবির ইবন সামুরা (রাঃ) থেকে একই বর্ণনা এনেছেন, নিজে কোনো মান উল্লেখ করেননি। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এটি উদ্ধৃত করেনি, আর এটি আয়াতের অর্থের সঙ্গে জোড়া নয়। এ থেকে জানা যায়, সূরাটি কীভাবে পড়া হতো।"
          },
          {
            "en": "Ibn Kathir also opens the surah with a narration which he relays from an-Nasa'i through Jabir, about Mu'adh lengthening the Maghrib prayer, in which this surah is named among those that would have sufficed. That wording could not be confirmed in a text read here. The entry on the Mu'adh episode read from an-Nasa'i's Sunan names other surahs and not this surah. So Ibn Kathir's report is mentioned here, with its source as he gives it, and nothing is drawn from its wording.",
            "bn": "ইবন কাসীর সূরার শুরুতে আরেকটি বর্ণনা আনেন, যা তিনি নাসায়ী থেকে জাবির (রাঃ)-এর সূত্রে উল্লেখ করেন। বিষয়: মুআয (রাঃ) মাগরিবের নামাজ লম্বা করেছিলেন, আর সেখানে যে সূরাগুলো যথেষ্ট হতো তার মধ্যে এ সূরার নাম আছে। এই ভাষ্য যাচাই করা কোনো পাঠে নিশ্চিত করা যায়নি। নাসায়ীর সুনান থেকে মুআয (রাঃ)-এর ঘটনার যে বর্ণনা সংগ্রহ করা হয়েছে, তাতে অন্য সূরার নাম আছে, এটির নয়। তাই ইবন কাসীরের বর্ণনাটি তাঁর দেওয়া উৎসসহ শুধু উল্লেখ করা হলো। এর ভাষা থেকে কিছু নেওয়া হলো না।"
          },
          {
            "en": "What can be said with confidence is modest and useful. A surah of seventeen short verses, opening with two words about the night sky, was part of the noon and afternoon prayers. By at-Tirmidhi's grading, a believer who learns it recites what the Prophet ﷺ recited. The oath that begins it then reaches ordinary worshippers in the quiet of the noon and afternoon prayers, and not only those who read tafsir.",
            "bn": "নিশ্চিতভাবে যা বলা যায় তা সামান্য, কিন্তু কাজের। রাতের আকাশ নিয়ে দুটি শব্দে শুরু হওয়া সতেরো ছোট আয়াতের এই সূরা জোহর ও আসরের নামাজে পড়া হতো। তিরমিযীর দেওয়া মান অনুযায়ী, যে মুমিন এটি শেখে, সে তা-ই পড়ে যা নবী ﷺ পড়তেন। ফলে এর শুরুর শপথটি শুধু তাফসীর-পাঠকের কাছে নয়, জোহর ও আসরের নীরব তিলাওয়াতে সাধারণ নামাজির কাছেও পৌঁছে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports About Its Setting",
          "bn": "প্রেক্ষাপট নিয়ে দুটি বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir begins his tafsir of the surah with a report through 'Abdullah, son of Imam Ahmad, from Khalid al-'Adwani. Khalid recalls seeing the Prophet ﷺ in the east of Thaqif, standing on a bow or a staff, when he had come to them seeking support, and hearing him recite this surah to its end. He says he memorised it as an idolater and recited it again in Islam, and that Quraysh who were present dismissed it. Ibn Kathir gives no grading, so the report is mentioned and not built on.",
            "bn": "ইবন কাসীর সূরার তাফসীর শুরু করেন ইমাম আহমাদের পুত্র আবদুল্লাহর সূত্রে খালিদ আল-আদওয়ানী থেকে আসা একটি বর্ণনা দিয়ে। খালিদ স্মরণ করেন, তিনি নবী ﷺ-কে সাকীফ গোত্রের পূর্ব দিকে একটি ধনুক বা লাঠির উপর ভর দিয়ে দাঁড়ানো দেখেছিলেন। নবী ﷺ তখন তাদের কাছে সাহায্য চাইতে গিয়েছিলেন, আর খালিদ তাঁকে এ সূরা শেষ পর্যন্ত পড়তে শোনেন। তিনি বলেন, মুশরিক অবস্থায় সূরাটি মুখস্থ করেন, পরে ইসলামে এসে আবার পড়েন, আর সেখানে উপস্থিত কুরাইশরা একে উড়িয়ে দিয়েছিল। ইবন কাসীর কোনো মান উল্লেখ করেননি, তাই বর্ণনাটির শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "The second report concerns an occasion of revelation. Al-Baghawi relays from al-Kalbi, and al-Qurtubi through Abu Salih from Ibn 'Abbas, a story in which a star fell while the Prophet ﷺ sat with Abu Talib, Abu Talib was alarmed, and the verse then came down. Neither author grades it, and neither presents it as settled. It is mentioned here as their report only, not as the established cause of the surah. Ibn Kathir, al-Baghawi and al-Qurtubi all call the surah Makkan, and the fetched sources go no further than that.",
            "bn": "দ্বিতীয় বর্ণনা নাযিলের উপলক্ষ নিয়ে। বাগাভী কালবী থেকে, আর কুরতুবী আবু সালিহের সূত্রে ইবন আব্বাস (রাঃ) থেকে একটি কাহিনি আনেন: নবী ﷺ আবু তালিবের সঙ্গে বসে ছিলেন, এমন সময় একটি তারা খসে পড়ে, আবু তালিব ভয় পান, আর তখন আয়াতটি নাযিল হয়। দুজনের কেউই এর মান উল্লেখ করেননি, কেউই একে নিশ্চিত বলে উপস্থাপন করেননি। তাই এটি শুধু তাঁদের বর্ণনা হিসেবে উল্লেখ করা হলো, সূরার প্রতিষ্ঠিত শানে নুযূল হিসেবে নয়। ইবন কাসীর, বাগাভী ও কুরতুবী তিনজনই সূরাটিকে মক্কী বলেন। সংগৃহীত উৎস এর বেশি কিছু বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Witness, Not an Omen",
          "bn": "সাক্ষী, কুলক্ষণ নয়"
        },
        "p": [
          {
            "en": "One thing needs saying plainly. The verse swears by the sky and by a star as things Allah made; Ibn Kathir's phrase is what He has placed in it. It says nothing about stars shaping a person's fortune, and it gives no licence to read the night sky for luck, marriage or harvest. The oath points the other way, from the star to the soul. Ma'arif al-Qur'an moves from it straight to the guardian over every person and the record kept for the Day of Reckoning.",
            "bn": "একটি কথা সোজাসুজি বলা দরকার। আয়াতটি আসমান আর একটি তারার শপথ করছে আল্লাহর সৃষ্টি হিসেবে। ইবন কাসীরের ভাষায়, তিনি তাতে যা রেখেছেন। তারা মানুষের ভাগ্য গড়ে দেয়, এমন কোনো কথা এতে নেই। ভাগ্য, বিয়ে বা ফসলের খবর জানতে রাতের আকাশ পড়ার কোনো অনুমতিও এ আয়াত দেয় না। শপথটি উল্টো দিকে ইশারা করে, তারা থেকে মানুষের প্রাণের দিকে। মাআরিফুল কুরআন এখান থেকে সোজা চলে যায় প্রত্যেক মানুষের উপর নিযুক্ত রক্ষক আর হিসাবের দিনের জন্য রাখা আমলনামার কথায়।"
          },
          {
            "en": "So the verse asks the listener to look up on a dark night and notice what has come. It names a star that shows itself only when the day is done, in an oath that will soon turn to his own soul. Whatever else knocks on a person's door at night, a worry, a temptation, a hard memory, this verse sets one visitor first: a sign from Allah, sworn by, and waiting to be understood.",
            "bn": "আয়াতটি শ্রোতাকে বলে অন্ধকার রাতে চোখ তুলে দেখতে, কী এসেছে। নাম নেয় এমন এক তারার, যা দিন শেষ হলে তবেই দেখা দেয়, এমন এক শপথে যা একটু পরেই ফিরবে তার নিজের প্রাণের দিকে। রাতে মানুষের দরজায় আর যা-ই কড়া নাড়ুক, দুশ্চিন্তা, প্রলোভন বা কোনো কষ্টের স্মৃতি, এ আয়াত একজন আগন্তুককে সবার আগে রাখে: আল্লাহর এক নিদর্শন, যার শপথ করা হয়েছে, আর যা বোঝার অপেক্ষায় আছে।"
          }
        ]
      }
    ]
  },
  "86:4": {
    "sections": [
      {
        "h": {
          "en": "Answer to a Night Oath",
          "bn": "রাতের শপথের জবাব"
        },
        "p": [
          {
            "en": "In kullu nafsin lamma 'alayha hafiz: there is no soul but that it has over it a guardian. The verse is six Arabic words, and it arrives after three verses of oath. Allah swears by the sky and by at-tariq, asks what at-tariq is, and answers: an-najm ath-thaqib, the piercing star. Only then comes the sentence the oath was sworn for. Al-Baghawi and as-Sa'di both name this verse as the thing sworn to, and Ma'arif al-Qur'an calls it the subject of the oath.",
            "bn": "ইন কুল্লু নাফসিল লাম্মা আলাইহা হাফিয: এমন কোনো প্রাণ নেই, যার উপর একজন হেফাজতকারী নেই। আয়াতটি মাত্র ছয়টি আরবি শব্দ, আর এটি আসে তিনটি আয়াত জুড়ে শপথের পরে। আল্লাহ শপথ করেন আসমানের, আর আত-তারিকের। তারপর প্রশ্ন করেন, আত-তারিক কী? নিজেই জবাব দেন: আন-নাজমুস সাকিব, ভেদকারী নক্ষত্র। এরপরই আসে সেই বাক্য, যার জন্য শপথ। বাগাভী আর সা'দী দুজনেই এ আয়াতকে শপথের জবাব বলেছেন। মাআরিফুল কুরআনও একে শপথের বিষয়বস্তু বলে চিহ্নিত করে।"
          },
          {
            "en": "Al-Qurtubi opens the verse with Qatada's gloss and then says plainly that this is the answer of the oath. He records a second view with the words it was said: that the answer comes later, in 86:8, innahu 'ala raj'ihi la-qadir, He is able to bring him back, a view he attributes to at-Tirmidhi, Muhammad ibn 'Ali. Either way, the guardian over every soul sits inside the surah's argument, which moves from the night sky to the soul, and from there to man's beginning and his return.",
            "bn": "কুরতুবী আয়াতের আলোচনা শুরু করেন কাতাদার ব্যাখ্যা দিয়ে। তারপর স্পষ্ট বলেন, এটিই শপথের জবাব। এরপর 'বলা হয়েছে' বলে আরেকটি মত উল্লেখ করেন: জবাব আসলে পরে, ৮৬:৮ আয়াতে, ইন্নাহু আলা রাজইহি লাকাদির, তিনি তাকে ফিরিয়ে আনতে সক্ষম। এই মতটি তিনি তিরমিযী, অর্থাৎ মুহাম্মাদ ইবন আলীর বলে উল্লেখ করেন। যে মতই ধরা হোক, প্রতিটি প্রাণের উপর হেফাজতকারীর কথা সূরার মূল যুক্তির ভেতরেই আছে। সে যুক্তি রাতের আকাশ থেকে নেমে আসে প্রাণের কাছে, তারপর মানুষের শুরু আর তার ফিরে যাওয়ার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Knocks at Night",
          "bn": "রাতে যে কড়া নাড়ে"
        },
        "p": [
          {
            "en": "At-Tabari explains the oath: our Lord swore by the sky and by at-tariq, that which comes by night from among the shining stars and is hidden by day, and whatever comes by night has done tarq. He cites Qatada: a visitor that comes by night and hides by day. Ad-Dahhak says simply, the star. Al-Qurtubi adds, from al-Mawardi, that the root t-r-q means to knock, which is why a hammer is a mitraqa: the night visitor was named for the knock he must make to be let in.",
            "bn": "তাবারী শপথটি খুলে বলেন: আমাদের রব শপথ করেছেন আসমানের, আর আত-তারিকের। তারিক হলো উজ্জ্বল নক্ষত্রের মধ্যে যা রাতে আসে আর দিনে লুকিয়ে থাকে। রাতে যে-ই আসে, আরবিতে সে 'তারাকা' করেছে। তিনি কাতাদার কথা আনেন: রাতে আসা এক আগন্তুক, যে দিনে লুকিয়ে যায়। দাহহাক সংক্ষেপে বলেন, তারিক মানে নক্ষত্র। কুরতুবী মাওয়ারদী থেকে যোগ করেন, ত-র-ক ধাতুর মূল অর্থ ঠোকা। এ জন্যই হাতুড়িকে বলে মিতরাকা। রাতের আগন্তুককে ঘরে ঢুকতে কড়া নাড়তে হয়, তাই তার নাম তারিক।"
          },
          {
            "en": "Then ath-thaqib. At-Tabari gives Ibn 'Abbas by two chains: the shining one, and the shining stars, whose thuqub is their giving light. 'Ikrima says: that which pierces. Mujahid says: that which blazes. Qatada says its piercing is its light. Al-Qurtubi defines ath-thaqib as al-mudi', the luminous, and points to shihab thaqib, a piercing flame, and to the Arab saying athqib naraka, make your fire blaze. The Muyassar gathers the three verses into one line: the star that comes at night, the bright, glowing star.",
            "bn": "এরপর আস-সাকিব। তাবারী দুটি সনদে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন: যা আলো দেয়। আরেক বর্ণনায়: উজ্জ্বল নক্ষত্ররাজি, আলো দেওয়াই তাদের ভেদ করা। ইকরিমা বলেন, যা ভেদ করে। মুজাহিদ বলেন, যা জ্বলজ্বল করে। কাতাদার মতে, তার ভেদ করা মানে তার আলো। কুরতুবী আস-সাকিবের অর্থ করেন আল-মুদী, আলো ছড়ানো। উদাহরণ দেন 'শিহাবুন সাকিব' থেকে, ভেদকারী অগ্নিশিখা। আরবরা বলে 'আসকিব নারাকা', তোমার আগুন জ্বালিয়ে তোলো। মুয়াসসার তিনটি আয়াতকে একটি বাক্যে বাঁধে: রাতে আসা নক্ষত্র, উজ্জ্বল ও দীপ্তিমান।"
          },
          {
            "en": "There is a second sense in the word. At-Tabari relays from Ibn Zayd that ath-thaqib is also what has risen above the other stars, since the Arabs say of a bird that climbs to the belly of the sky that it has thaqaba. Al-Qurtubi gives the same usage from al-Farra'. So the star is described by light and by height: it pierces the dark with its brightness, and it stands above. The sky sworn by here is the same sky a reader can look up into on any clear night.",
            "bn": "শব্দটির আরেকটি অর্থও আছে। তাবারী ইবন যায়দ থেকে বর্ণনা করেন, আস-সাকিব সেই নক্ষত্রও, যা অন্য নক্ষত্রদের ছাড়িয়ে উপরে উঠে গেছে। কারণ কোনো পাখি আকাশের গভীরে উঁচুতে উঠে গেলে আরবরা বলে, সে 'সাকাবা' করেছে। কুরতুবী একই ব্যবহার ফাররা থেকে উল্লেখ করেন। নক্ষত্রটির পরিচয় তাহলে দুই দিক থেকে: আলোয় আর উচ্চতায়। উজ্জ্বলতা দিয়ে সে অন্ধকার ভেদ করে, আর থাকে সবার উপরে। এখানে যে আকাশের শপথ করা হয়েছে, পরিষ্কার যেকোনো রাতে পাঠক সেই আকাশের দিকেই চোখ তুলে তাকাতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Saturn, Pleiades, or Every Star",
          "bn": "শনি, সুরাইয়া, নাকি সব তারা"
        },
        "p": [
          {
            "en": "Which star is meant? Al-Qurtubi says plainly that the scholars differed. Some said Zuhal, Saturn, which Muhammad ibn al-Hasan mentions in his tafsir along with reports, of which al-Qurtubi says: Allah knows best whether they are sound. Ibn Zayd said the Pleiades, and Saturn is also reported from him, which al-Farra' held as well. From Ibn 'Abbas he reports al-Jady. At-Tabari's text from Ibn Zayd notes that the Arabs used to call the Pleiades simply the star, and adds: it is said the piercing star is Saturn.",
            "bn": "কোন নক্ষত্রের কথা বলা হচ্ছে? কুরতুবী সোজাসুজি বলেন, আলেমরা এ নিয়ে মতভেদ করেছেন। কেউ বলেছেন যুহাল, অর্থাৎ শনি। মুহাম্মাদ ইবনুল হাসান তাঁর তাফসীরে এ মত কিছু বর্ণনাসহ এনেছেন। সেগুলো সম্পর্কে কুরতুবীর মন্তব্য: সেগুলো সহীহ কি না, আল্লাহই ভালো জানেন। ইবন যায়দ বলেছেন সুরাইয়া, অর্থাৎ কৃত্তিকা নক্ষত্রপুঞ্জ। তাঁর থেকে শনির কথাও বর্ণিত আছে, ফাররাও তাই বলেছেন। ইবন আব্বাস (রাঃ) থেকে কুরতুবী আল-জাদির কথা আনেন। তাবারীতে ইবন যায়দের বর্ণনায় আছে, আরবরা সুরাইয়াকে শুধু 'নক্ষত্র' বলেই ডাকত। সঙ্গে আছে: বলা হয়, ভেদকারী নক্ষত্রটি শনি।"
          },
          {
            "en": "Against these single names stands the general reading. Al-Qurtubi gives Qatada's view that the word covers all the stars, because they all rise by night, and he reports that al-Qushayri and most scholars take at-tariq and ath-thaqib as names for a kind, meant for every star, in line with what he cites from Mujahid. At-Tabari's own opening already speaks of the shining stars in the plural. These positions are reported here as the commentators give them. The fetched texts settle no single star, and this article does not either.",
            "bn": "এই একক নামগুলোর বিপরীতে আছে ব্যাপক অর্থের মত। কুরতুবী কাতাদার মত আনেন: শব্দটি সব নক্ষত্রকেই বোঝায়, কারণ সবাই রাতে উদিত হয়। তিনি আরও জানান, কুশাইরী এবং অধিকাংশ আলেম আত-তারিক আর আস-সাকিবকে জাতিবাচক নাম হিসেবে নিয়েছেন। এর দ্বারা উদ্দেশ্য সব নক্ষত্র, মুজাহিদ থেকে তিনি যা এনেছেন তার সাথেও এটি মেলে। তাবারী নিজের ব্যাখ্যার শুরুতেই বহুবচনে উজ্জ্বল নক্ষত্ররাজির কথা বলেছেন। মতগুলো এখানে রাখা হলো তাফসীরকারেরা যেভাবে দিয়েছেন সেভাবে। যে তাফসীরগুলো দেখা হয়েছে, সেগুলো কোনো একটি নক্ষত্রকে চূড়ান্ত করে না। এ লেখাও করছে না।"
          },
          {
            "en": "One more strand connects the star to the unseen. Al-Qurtubi reports from Ibn 'Abbas and 'Ata' that ath-thaqib is the star with which the devils are pelted, and Ibn Kathir gives 'Ikrima's gloss: it gives light and it burns the devil. Al-Qurtubi also relays, through Abu Salih from Ibn 'Abbas, a report naming a falling star as the occasion of the surah's revelation. He gives it no grading and no fetched source confirms it, so it is mentioned and not built on here.",
            "bn": "আরেকটি সূত্র নক্ষত্রকে অদৃশ্য জগতের সাথে জোড়ে। কুরতুবী ইবন আব্বাস (রাঃ) ও আতা থেকে বর্ণনা করেন, আস-সাকিব সেই নক্ষত্র, যা দিয়ে শয়তানদের দিকে নিক্ষেপ করা হয়। ইবন কাসীর ইকরিমার ব্যাখ্যা আনেন: তা আলো দেয়, আর শয়তানকে পোড়ায়। কুরতুবী আবু সালিহের সূত্রে ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনাও আনেন। তাতে সূরাটি নাযিলের উপলক্ষ হিসেবে একটি খসে পড়া নক্ষত্রের কথা আছে। তিনি এর কোনো মান উল্লেখ করেননি, আর দেখা কোনো উৎস তা সমর্থনও করে না। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lamma, Doubled or Light",
          "bn": "লাম্মা, দ্বিত্বসহ না হালকা"
        },
        "p": [
          {
            "en": "The word lamma is read in two ways, and both are canonical readings. With the mim doubled, lamma, al-Baghawi names Abu Ja'far, Ibn 'Amir, 'Asim and Hamza; al-Qurtubi names Ibn 'Amir, 'Asim and Hamza; at-Tabari names Abu Ja'far of Madina and Hamza of Kufa, and reports that al-Hasan read it so and glossed it as illa 'alayha hafiz. On this reading in is a negative, and lamma means illa, except: there is no soul but that it has a guardian over it. The text printed above carries this reading.",
            "bn": "লাম্মা শব্দটি দুইভাবে পড়া হয়, আর দুটিই স্বীকৃত কিরাআত। মীমে তাশদীদ দিয়ে 'লাম্মা' পড়েছেন যাঁরা, বাগাভী তাঁদের নাম দেন: আবু জাফর, ইবন আমির, আসিম ও হামযা। কুরতুবী নাম দেন ইবন আমির, আসিম ও হামযার। তাবারী বলেন, মদীনার আবু জাফর আর কূফার হামযা এভাবে পড়েছেন। তিনি আরও জানান, হাসানও এভাবে পড়তেন, আর অর্থ করতেন 'ইল্লা আলাইহা হাফিয'। এই কিরাআতে 'ইন' না-বাচক, আর 'লাম্মা' মানে 'ইল্লা', ছাড়া। অর্থ দাঁড়ায়: এমন কোনো প্রাণ নেই, যার উপর হেফাজতকারী নেই। উপরে ছাপা আয়াতের পাঠ এটিই।"
          },
          {
            "en": "Why should lamma mean except? The commentators answer from the speech of one tribe. Al-Baghawi says it is the dialect of Hudhayl, who use lamma in the sense of illa and say nashadtuka Allaha lamma qumta, meaning: I adjure you by Allah to do nothing but stand. Al-Qurtubi gives the same tribe and the same saying. At-Tabari reports al-Farra' as holding that Hudhayl join lamma to a lightened in in this way, and Ma'arif al-Qur'an calls it an exceptive particle in the dialect of Banu Hudhail.",
            "bn": "লাম্মা কেন 'ছাড়া' অর্থ দেবে? তাফসীরকারেরা এর জবাব দেন একটি গোত্রের ভাষা থেকে। বাগাভী বলেন, এটি হুযাইল গোত্রের ভাষা। তারা লাম্মাকে ইল্লার অর্থে ব্যবহার করে। তারা বলে, 'নাশাদতুকাল্লাহা লাম্মা কুমতা', অর্থাৎ আল্লাহর দোহাই, তুমি দাঁড়ানো ছাড়া আর কিছু করো না। কুরতুবীও একই গোত্র আর একই বাক্যের উল্লেখ করেন। তাবারী ফাররার মত বর্ণনা করেন: হুযাইল গোত্র হালকা 'ইন'-এর সাথে এভাবে লাম্মা জুড়ে দেয়। মাআরিফুল কুরআনও বলে, বনু হুযাইলের ভাষায় এটি ব্যতিক্রমবাচক অব্যয়।"
          },
          {
            "en": "The other reading is light, lama. At-Tabari names Nafi' of Madina and Abu 'Amr of Basra; al-Qurtubi and al-Baghawi say the remaining readers. Here in is lightened from inna, the lam is its answer, and ma is an extra word for emphasis: surely every soul has a guardian over it. At-Tabari chose this reading as the better known in Arab speech, yet wrote that if al-Farra' is right about Hudhayl, reading with the doubled mim is permissible and sound. The two readings reach one claim by two grammars.",
            "bn": "অন্য কিরাআতটি হালকা, 'লামা'। তাবারী নাম দেন মদীনার নাফে আর বসরার আবু আমরের। কুরতুবী আর বাগাভী বলেন, বাকি কারীগণ এভাবে পড়েছেন। এখানে 'ইন' মূলত 'ইন্না', হালকা করে পড়া। 'লাম' তার জবাব, আর 'মা' জোর দেওয়ার জন্য অতিরিক্ত শব্দ। অর্থ দাঁড়ায়: নিশ্চয়ই প্রতিটি প্রাণের উপর একজন হেফাজতকারী আছেন। তাবারী নিজে এ কিরাআত বেছে নিয়েছেন, কারণ আরবদের কথায় এটি বেশি পরিচিত। তবু তিনি লিখেছেন, হুযাইল সম্পর্কে ফাররার কথা ঠিক হলে তাশদীদসহ পড়াও বৈধ ও সঠিক। দুই কিরাআত দুই ব্যাকরণে একই কথায় পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Keeper of Every Deed",
          "bn": "প্রতিটি আমলের সংরক্ষক"
        },
        "p": [
          {
            "en": "Who is the guardian? At-Tabari gives his own answer first: every soul has over it a guardian from its Lord, who keeps its deeds and counts against it what it earns of good or evil, and he says the people of interpretation said the like. He then cites Ibn 'Abbas: every soul has over it guardians from among the angels. Qatada widens the list: guardians who keep your deeds, your provision and your appointed term, and when you have completed it, son of Adam, you are taken to your Lord.",
            "bn": "হেফাজতকারী কে? তাবারী প্রথমে নিজের ব্যাখ্যা দেন: প্রতিটি প্রাণের উপর তার রবের পক্ষ থেকে একজন হেফাজতকারী আছেন। তিনি তার আমল সংরক্ষণ করেন, আর ভালো-মন্দ যা সে অর্জন করে, তার হিসাব গুনে রাখেন। তাবারী বলেন, তাফসীরবিদরাও এমনই বলেছেন। এরপর তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: প্রতিটি প্রাণের উপর ফেরেশতাদের মধ্য থেকে হেফাজতকারীরা আছেন। কাতাদা তালিকাটা আরও বড় করেন। তাঁর ভাষায়, তাঁরা তোমার আমল, তোমার রিযিক আর তোমার নির্ধারিত আয়ু সংরক্ষণ করেন। হে আদমসন্তান, সেটা পূর্ণ হলে তোমাকে তোমার রবের কাছে তুলে নেওয়া হয়।"
          },
          {
            "en": "Al-Qurtubi gives a second line from Qatada: his companion, qarin, keeps his deeds for him, good or evil. The Muyassar is direct: there is no soul but that an angel watcher has been put in charge of it, keeping its deeds so that it is called to account for them on the Day of Resurrection. As-Sa'di says the guardian keeps its good and evil deeds, and the soul will be repaid by the deeds kept against it. Al-Baghawi repeats at-Tabari's wording and Ibn 'Abbas's angels.",
            "bn": "কুরতুবী কাতাদা থেকে আরেকটি বর্ণনা দেন: তার সঙ্গী, কারীন, তার ভালো-মন্দ আমল সংরক্ষণ করে। মুয়াসসার সরাসরি বলে, এমন কোনো প্রাণ নেই, যার দায়িত্বে একজন পর্যবেক্ষক ফেরেশতা নিযুক্ত নেই। তিনি তার আমল সংরক্ষণ করেন, যেন কিয়ামতের দিন সে আমলের হিসাব নেওয়া যায়। সা'দী বলেন, হেফাজতকারী তার নেক ও মন্দ দুই ধরনের আমলই সংরক্ষণ করেন। আর যে আমল তার নামে সংরক্ষিত, তারই প্রতিদান সে পাবে। বাগাভী তাবারীর কথাগুলোই ফিরিয়ে আনেন, সঙ্গে ইবন আব্বাস (রাঃ)-এর ফেরেশতাদের কথা।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a point of grammar. Hafiz is singular in form but generic in sense, because there is not one recording angel but a host of them, and it points to 82:10 and 82:11: wa inna 'alaykum la-hafizin, kiraman katibin, and over you are guardians, noble, writing. On this reading the six words say that no act of any soul goes unwitnessed. A deed done where no person could see it is still done in front of someone who keeps it.",
            "bn": "মাআরিফুল কুরআন ব্যাকরণের একটি দিক যোগ করে। 'হাফিয' শব্দটি রূপে একবচন, কিন্তু অর্থে জাতিবাচক। কারণ আমল লেখার ফেরেশতা একজন নন, অনেকজন। প্রমাণ হিসেবে মাআরিফ ৮২:১০ ও ৮২:১১ আয়াতের দিকে ইঙ্গিত করে: ওয়া ইন্না আলাইকুম লাহাফিযীন, কিরামান কাতিবীন, নিশ্চয়ই তোমাদের উপর আছেন হেফাজতকারীরা, সম্মানিত লেখকগণ। এই অর্থে ছয়টি শব্দের বক্তব্য হলো, কোনো প্রাণের কোনো কাজই সাক্ষীর বাইরে ঘটে না। যে কাজ কোনো মানুষের চোখে পড়েনি, সেটাও ঘটেছে এমন একজনের সামনে, যিনি তা সংরক্ষণ করছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Shielded Until the Decree",
          "bn": "তাকদীর আসা পর্যন্ত পাহারা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the guardian another way: every soul has over it a guardian from Allah who protects it from calamities, and he cites 13:11, lahu mu'aqqibatun min bayni yadayhi wa min khalfihi yahfazunahu min amri Allah, for him are angels in succession, before him and behind him, guarding him by Allah's command. Al-Qurtubi gives this sense with the words it was said: the guardian shields the soul from harm until it hands it over to the decree. He attributes the same to al-Farra' and al-Kalbi.",
            "bn": "ইবন কাসীর হেফাজতকারীকে অন্যভাবে বোঝেন: প্রতিটি প্রাণের উপর আল্লাহর পক্ষ থেকে একজন হেফাজতকারী আছেন, যিনি তাকে বিপদাপদ থেকে রক্ষা করেন। তিনি ১৩:১১ আয়াত আনেন: লাহু মুআক্কিবাতুম মিম বাইনি ইয়াদাইহি ওয়া মিন খালফিহি ইয়াহফাযূনাহু মিন আমরিল্লাহ। তার জন্য আছে একের পর এক আসা ফেরেশতা, সামনে ও পেছনে, যাঁরা আল্লাহর আদেশে তাকে পাহারা দেন। কুরতুবী 'বলা হয়েছে' বলে এ অর্থও আনেন: হেফাজতকারী প্রাণকে বিপদ থেকে আগলে রাখেন, যতক্ষণ না তাকে তাকদীরের হাতে সঁপে দেন। একই কথা তিনি ফাররা ও কালবীর বলে উল্লেখ করেন।"
          },
          {
            "en": "Al-Baghawi's report from al-Kalbi joins the two senses: a guardian from Allah keeps the soul and keeps its words and its acts, until he hands it over to what has been decreed and then leaves it. Ma'arif al-Qur'an states the second sense as angels appointed to protect a person from every kind of calamity, by day and night, except what Allah has decreed for him. On this reading the guardian does not cancel the decree; it keeps away everything that was not written.",
            "bn": "বাগাভী কালবী থেকে যে বর্ণনা দেন, তাতে দুই অর্থ একসাথে মেলে। আল্লাহর পক্ষ থেকে একজন হেফাজতকারী প্রাণটিকে রক্ষা করেন, তার কথা ও কাজও সংরক্ষণ করেন। তারপর তাকদীরে যা লেখা, তার হাতে সঁপে দিয়ে সরে যান। মাআরিফুল কুরআন দ্বিতীয় অর্থটি এভাবে বলে: কিছু ফেরেশতা নিযুক্ত আছেন, যাঁরা দিনে-রাতে মানুষকে সব রকম বিপদ থেকে রক্ষা করেন। ব্যতিক্রম শুধু সেই বিপদ, যা আল্লাহ তার জন্য নির্ধারণ করেছেন। এই অর্থে হেফাজতকারী তাকদীর বাতিল করেন না। যা লেখা নেই, শুধু তা-ই দূরে রাখেন।"
          },
          {
            "en": "None of the tafsir fetched for this verse attaches a sound hadith to it. Al-Qurtubi relays from Abu Umama a report raised to the Prophet ﷺ about angels assigned to defend the believer. He gives it no chain and no grading, and Ma'arif al-Qur'an, retelling it from him, gives a different count. It is mentioned here and nothing is built on it. What the commentators lean on is the verse itself, 13:11, and 82:10 and 82:11.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সাথে কোনো সহীহ হাদীস যুক্ত করেনি। কুরতুবী আবু উমামা (রাঃ) থেকে নবী ﷺ-এর বলে একটি বর্ণনা আনেন। বিষয়টি মুমিনকে রক্ষার জন্য নিযুক্ত ফেরেশতা। তিনি এর সনদ বা মান কিছুই উল্লেখ করেননি। মাআরিফুল কুরআন তাঁর থেকেই বর্ণনাটি আনে, কিন্তু সংখ্যা দেয় ভিন্ন। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না। তাফসীরকারেরা আসলে ভর করেন আয়াতটির উপর, আর ১৩:১১, ৮২:১০ ও ৮২:১১ আয়াতের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah Behind Every Means",
          "bn": "সব মাধ্যমের পেছনে আল্লাহ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two further views, each with it was said. One: the guardian is Allah Himself, for were it not for His keeping, the soul would not last. The other: the guardian over a person is his own intellect, which guides him to what benefits him and holds him back from what harms him. Ma'arif al-Qur'an keeps to the two angelic senses and presents both as possible. The commentators set these readings side by side, and so does this article.",
            "bn": "কুরতুবী 'বলা হয়েছে' বলে আরও দুটি মত উল্লেখ করেন। একটি হলো, হেফাজতকারী স্বয়ং আল্লাহ, কারণ তিনি রক্ষা না করলে প্রাণ টিকে থাকত না। অন্যটি হলো, মানুষের উপর হেফাজতকারী তার নিজের বুদ্ধি। বুদ্ধি তাকে কল্যাণের পথ দেখায়, ক্ষতির কাজ থেকে ফিরিয়ে রাখে। মাআরিফুল কুরআন ফেরেশতা-সংক্রান্ত দুই অর্থেই থাকে, আর দুটিকেই সম্ভাব্য বলে উপস্থাপন করে। তাফসীরকারেরা মতগুলো পাশাপাশি রেখেছেন, এ লেখাও তা-ই রাখছে।"
          },
          {
            "en": "Then al-Qurtubi speaks in his own voice: the intellect and the rest are intermediaries, and the guardian in truth is Allah. He cites 12:64, fa-Allahu khayrun hafiza, Allah is the best guardian, and 21:42, qul man yakla'ukum bil-layli wan-nahari mina r-Rahman, say: who guards you by night and by day from the Most Merciful? On his account the angels, the record and the mind are all real, and none of them works on its own.",
            "bn": "এরপর কুরতুবী নিজের কথা বলেন: বুদ্ধি আর অন্য সবকিছু মাধ্যম মাত্র, প্রকৃত হেফাজতকারী আল্লাহ। তিনি ১২:৬৪ আয়াত আনেন: ফাল্লাহু খাইরুন হাফিযা, আল্লাহই সর্বোত্তম হেফাজতকারী। সঙ্গে ২১:৪২: কুল মাই ইয়াকলাউকুম বিল্লাইলি ওয়ান্নাহারি মিনার রাহমান, বলুন, রাতে ও দিনে কে তোমাদের রহমান থেকে পাহারা দেয়? তাঁর ব্যাখ্যায় ফেরেশতা, আমলনামা, বুদ্ধি সবই সত্য। কিন্তু এদের কোনোটিই নিজে নিজে কাজ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Hour Left Unwatched",
          "bn": "পাহারাহীন কোনো প্রহর নেই"
        },
        "p": [
          {
            "en": "Read with all its senses, the verse leaves no gap. What a soul does is kept, and what reaches it has passed a guarded door. That can sound like surveillance, but Ibn Kathir's phrase is a guardian from Allah, and several commentators describe it as protection as well as record. A person who believes it has two duties at once: to watch what he sends out, and to stop fearing that he has been forgotten.",
            "bn": "সব অর্থ মিলিয়ে পড়লে আয়াতে কোনো ফাঁক থাকে না। প্রাণ যা করে, তা সংরক্ষিত হয়। আর তার কাছে যা পৌঁছায়, তা আসে পাহারা দেওয়া দরজা পেরিয়ে। শুনে মনে হতে পারে নজরদারি। কিন্তু ইবন কাসীরের ভাষায় এ হেফাজতকারী আল্লাহর পক্ষ থেকে, আর একাধিক তাফসীরকার একে আমল লেখার পাশাপাশি রক্ষা করা হিসেবেও বর্ণনা করেছেন। যে এ কথা বিশ্বাস করে, তার দায়িত্ব দুটি। নিজে কী পাঠাচ্ছে তা খেয়াল রাখা, আর ভুলে যাওয়া হয়েছে, এই ভয় ছেড়ে দেওয়া।"
          },
          {
            "en": "The oath placed this sentence under a night sky, where a single star is seen because the dark is complete. The next verse turns from the guardian to the guarded, and asks man to consider what he was made from. Before that question comes, this verse settles where he stands: never alone, never unrecorded, and never outside the keeping of the One who made him.",
            "bn": "শপথটি এ বাক্যকে রেখেছে রাতের আকাশের নিচে, যেখানে অন্ধকার পুরো বলেই একটি নক্ষত্রও চোখে পড়ে। পরের আয়াত হেফাজতকারী থেকে চোখ ফেরায় যাকে হেফাজত করা হচ্ছে তার দিকে। মানুষকে বলে, ভেবে দেখো কী থেকে তোমাকে বানানো হয়েছে। সে প্রশ্ন আসার আগেই এ আয়াত জানিয়ে দেয় মানুষ কোথায় দাঁড়িয়ে। সে কখনো একা নয়, তার কিছুই অলিখিত থাকে না। আর যিনি তাকে বানিয়েছেন, তাঁর হেফাজতের বাইরে সে কখনো নয়।"
          }
        ]
      }
    ]
  },
  "86:5": {
    "sections": [
      {
        "h": {
          "en": "Four Words and a Question",
          "bn": "চার শব্দের এক প্রশ্ন"
        },
        "p": [
          {
            "en": "Fal-yanzuri l-insanu mimma khuliq: so let man look at what he was created from. Four Arabic words, and the last two are a question. Al-Qurtubi says so plainly: mimma khuliq is an istifham, an interrogative, meaning min ayyi shay'in khuliq, from what thing was he created? At-Tabari and al-Baghawi paraphrase it the same way, from what thing his Lord created him, naming the Creator whom the verse leaves unnamed. The verse asks, and leaves the reader holding the question for one breath.",
            "bn": "ফালইয়ানযুরিল ইনসানু মিম্মা খুলিক: অতএব মানুষ ভেবে দেখুক, তাকে কী থেকে সৃষ্টি করা হয়েছে। আরবিতে মোট চারটি শব্দ, আর শেষ দুটি শব্দ আসলে একটা প্রশ্ন। কুরতুবী সরাসরি বলেন, মিম্মা খুলিক হলো ইস্তিফহাম, মানে প্রশ্নবাচক কথা: মিন আইয়ি শাইয়িন খুলিক, কোন জিনিস থেকে তাকে সৃষ্টি করা হলো? তাবারী ও বাগাভীও কথাটা একইভাবে খুলে বলেন: কোন জিনিস থেকে তার রব তাকে সৃষ্টি করেছেন। আয়াতে স্রষ্টার নাম উহ্য, তাঁরা সেই নাম মুখে এনে দিলেন। প্রশ্নটা পাঠকের হাতে তুলে দিয়ে আয়াত যেন এক নিঃশ্বাস থেমে থাকে।"
          },
          {
            "en": "At-Tabari marks what follows the question: thumma akhbara, then Allah, exalted be His praise, informed him of what He created him from. That answer comes in 86:6 and 86:7, and this article gives it one section below. Here the order matters. The Qur'an asks before it tells. A person handed the answer first could nod and move on; a person asked first has to search himself, and only then hears what he already half knew. The question does part of the teaching before a single fact is supplied.",
            "bn": "প্রশ্নের পরে কী আসে, তাবারী সেটাও দেখিয়ে দেন: সুম্মা আখবারা, তারপর আল্লাহ, যাঁর প্রশংসা মহিমান্বিত, জানিয়ে দিলেন কী থেকে তিনি তাকে সৃষ্টি করেছেন। সেই উত্তর আছে ৮৬:৬ ও ৮৬:৭ আয়াতে, আর এ লেখায় নিচে তার জন্য একটি অংশ রাখা আছে। এখানে খেয়াল করার মতো বিষয় হলো ক্রম। কুরআন আগে প্রশ্ন করে, পরে জানায়। উত্তর আগে হাতে পেলে মানুষ মাথা নেড়ে চলে যেতে পারত। আগে প্রশ্ন শুনলে তাকে নিজের ভেতরে খুঁজতে হয়, তারপর সে এমন কথা শোনে যা সে আগেই আধাআধি জানত। একটা তথ্যও দেওয়ার আগে প্রশ্নটাই শিক্ষার খানিকটা সেরে ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Look of One Who Reflects",
          "bn": "চিন্তাশীলের দৃষ্টি"
        },
        "p": [
          {
            "en": "What kind of looking is meant? Nobody saw his own beginning, so the verb cannot mean the eyes alone. Al-Baghawi settles it briefly: fal-yanzur nazar al-mutafakkir, let him look with the look of one who reflects. As-Sa'di gives the verb a fuller name: fal-yatadabbar khilqatahu wa mabda'ah, let him ponder his make and his beginning. Both turn a command about seeing into a command about thinking, and neither needs more than a line to do it.",
            "bn": "কোন ধরনের দেখা এখানে উদ্দেশ্য? নিজের সূচনা কেউ নিজের চোখে দেখেনি, তাই শুধু চোখের দেখা এর অর্থ হতে পারে না। বাগাভী অল্প কথায় মীমাংসা করে দেন: ফালইয়ানযুর নাযারাল মুতাফাক্কির, সে দেখুক চিন্তাশীলের দৃষ্টিতে। সা'দী ক্রিয়াটিকে আরও স্পষ্ট নাম দেন: ফালইয়াতাদাব্বার খিলকাতাহু ওয়া মাবদাআহ, সে গভীরভাবে ভাবুক নিজের গড়ন আর নিজের শুরু নিয়ে। দুজনেই দেখার আদেশকে বানিয়ে দেন ভাবার আদেশ, আর এ কাজে কারও একটা লাইনের বেশি লাগেনি।"
          },
          {
            "en": "As-Sa'di's word is tadabbur, the word this module takes its name from, and he gives it two objects. Khilqah is the way a person is made, the frame he lives in. Mabda' is where he started. The first he sees every day; the second he knows only by report and by reasoning. Al-Baghawi's mutafakkir points the same way: the looking happens in the mind, by turning a fact over until it yields what it implies. The eyes supply the body; reflection supplies its meaning.",
            "bn": "সা'দীর শব্দটা তাদাব্বুর, আর তাদাব্বুর বিভাগের নামও এই শব্দ থেকেই। তিনি এর দুটি বিষয় ঠিক করে দেন। খিলকাহ হলো মানুষকে যেভাবে গড়া হয়েছে, যে দেহ নিয়ে সে চলাফেরা করে। মাবদা হলো তার শুরু। প্রথমটা সে রোজ দেখে। দ্বিতীয়টা সে জানে কেবল খবর আর যুক্তি দিয়ে। বাগাভীর মুতাফাক্কির শব্দও একই দিকে ইশারা করে: এ দেখা ঘটে মনের ভেতরে, একটা সত্যকে উল্টেপাল্টে দেখতে দেখতে, যতক্ষণ না তার ভেতরের কথাটা বেরিয়ে আসে। চোখ দেয় দেহের ছবি, ভাবনা দেয় তার মানে।"
          },
          {
            "en": "A reader can know a great deal about the body and still not have done what the verse asks, because the command is not to gather information but to draw a conclusion from it. On al-Baghawi's and as-Sa'di's glosses, the look is complete only when it reaches Him who did the making, which is exactly where the paraphrase his Lord created him had already placed it.",
            "bn": "দেহ সম্পর্কে অনেক কিছু জেনেও কেউ আয়াতের দাবি পূরণ না করে থাকতে পারে, কারণ আদেশটা তথ্য জমানোর নয়, তথ্য থেকে সিদ্ধান্তে পৌঁছানোর। বাগাভী ও সা'দীর ব্যাখ্যা ধরলে এ দেখা পূর্ণ হয় তখনই, যখন তা গিয়ে পৌঁছায় তাঁর কাছে যিনি সৃষ্টি করেছেন। 'তার রব তাকে সৃষ্টি করেছেন' ব্যাখ্যাটি দৃষ্টিকে আগেই ঠিক সেখানে রেখে দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Told to Look",
          "bn": "দেখতে বলা হলো কাকে"
        },
        "p": [
          {
            "en": "The commentators do not all aim the verse at the same reader. At-Tabari names him narrowly: al-insan al-mukadhdhib bil-ba'th, the man who belies the raising after death and denies that Allah has the power to bring him to life once he has died. The Muyassar says the same in fewer words, al-insan al-munkir lil-ba'th, the man who denies the resurrection, and gives the purpose of the look: so that he knows that re-creating a human being is no harder than creating him the first time.",
            "bn": "সব তাফসীরকার আয়াতটিকে একই পাঠকের দিকে তাক করেন না। তাবারী তাকে চিনিয়ে দেন সীমিত করে: আল-ইনসানুল মুকাযযিবু বিল-বা'স, সেই মানুষ যে মৃত্যুর পরের পুনরুত্থানকে মিথ্যা বলে, মৃত্যুর পর তাকে আবার জীবিত করার ব্যাপারে আল্লাহর ক্ষমতা অস্বীকার করে। মুয়াসসার আরও সংক্ষেপে একই কথা বলে, আল-ইনসানুল মুনকিরু লিল-বা'স, পুনরুত্থান অস্বীকারকারী মানুষ। দেখার উদ্দেশ্যও সে বলে দেয়: যেন সে বোঝে, মানুষকে দ্বিতীয়বার সৃষ্টি করা প্রথমবার সৃষ্টি করার চেয়ে কঠিন নয়।"
          },
          {
            "en": "Al-Qurtubi reads the word more widely. Al-insan, he writes, means ibn Adam, the son of Adam, with no qualifier, and the work he draws from the verse, as a later section shows, is the work of someone preparing for the Day. As-Sa'di and al-Baghawi likewise attach no qualifier to the word. So the texts carry two emphases: a reply to the denier, in at-Tabari and the Muyassar, and a counsel to every human being, in al-Qurtubi. They are left here side by side, as the commentators left them.",
            "bn": "কুরতুবী শব্দটাকে পড়েন আরও ব্যাপক অর্থে। তাঁর মতে আল-ইনসান মানে ইবনু আদম, আদম (আঃ)-এর সন্তান, কোনো শর্ত ছাড়াই। আয়াত থেকে তিনি যে আমলের কথা বের করেন, তা কিয়ামতের দিনের জন্য প্রস্তুতি নেওয়া মানুষের আমল, সামনের এক অংশে সেটা আসবে। সা'দী ও বাগাভীও শব্দটির সাথে কোনো শর্ত জোড়েন না। ফলে তাফসীরে দুটি ঝোঁক পাওয়া যায়। তাবারী ও মুয়াসসারে এটা অস্বীকারকারীর প্রতি জবাব, কুরতুবীতে প্রত্যেক মানুষের প্রতি উপদেশ। তাফসীরকারেরা দুটিকে যেভাবে রেখেছেন, এখানেও সেভাবে পাশাপাশি রইল।"
          },
          {
            "en": "Either way, the verse meets its reader with something he cannot dispute. A man may argue about a Day he has not seen; he cannot argue that he once was not, and then was. The look the verse asks for starts from ground the doubter and the believer share. That is why one sentence can serve as an answer to the first and a reminder to the second.",
            "bn": "যেভাবেই পড়া হোক, আয়াত পাঠকের সামনে রাখে এমন জিনিস যা নিয়ে তর্ক চলে না। না-দেখা দিন নিয়ে মানুষ তর্ক করতে পারে। কিন্তু সে একসময় ছিল না, তারপর হলো, এ নিয়ে তর্ক করা যায় না। আয়াত যে দেখার কথা বলে, তা শুরু হয় এমন জমিন থেকে যা সন্দেহকারী আর বিশ্বাসী দুজনেরই। তাই একই বাক্য প্রথমজনের কাছে জবাব আর দ্বিতীয়জনের কাছে স্মরণ হয়ে ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "Beginning as Proof of Return",
          "bn": "শুরুই ফেরার প্রমাণ"
        },
        "p": [
          {
            "en": "Ibn Kathir's comment is one sentence with two halves. The verse, he writes, is a tanbih, an alert, to man about the weakness of the origin he was created from, and an irshad, a guidance, towards acknowledging al-ma'ad, the return. Then comes the reason: whoever was able to begin is able to repeat, bi-tariq al-awla, all the more so. The phrase does not say only that a second creation is as possible as the first. It says that once the first is granted, the second follows with greater force.",
            "bn": "ইবন কাসীরের ব্যাখ্যা একটিমাত্র বাক্যে, তবে তার দুটি ভাগ। তিনি বলেন, আয়াতটি মানুষের জন্য তানবীহ, মানে সতর্কবার্তা: যে মূল থেকে তাকে সৃষ্টি করা হয়েছে, তার দুর্বলতার দিকে। আবার এটি ইরশাদ, মানে পথনির্দেশ: মাআদ, অর্থাৎ ফিরে যাওয়াকে মেনে নেওয়ার দিকে। এরপর কারণ: যিনি শুরু করতে পেরেছেন, তিনি আবার করতে পারবেন বি-তারীকিল আওলা, আরও বেশি সংগত কারণে। কথাটা কেবল এটুকু বলে না যে দ্বিতীয় সৃষ্টি প্রথমটার মতোই সম্ভব। বলে, প্রথমটা মেনে নিলে দ্বিতীয়টা আরও জোরালোভাবে মেনে নিতে হয়।"
          },
          {
            "en": "He cites 30:27: wa huwa alladhi yabda'u l-khalqa thumma yu'iduhu wa huwa ahwanu 'alayh, and He it is who begins the creation, then repeats it, and that is easier for Him. The abridged English of his tafsir adds, at 86:8, that Allah has mentioned this proof in more than one place in the Qur'an. The Muyassar puts the same reasoning at the end of its gloss: He who created man from this water is able to return him to life after death.",
            "bn": "তিনি ৩০:২৭ আয়াত উদ্ধৃত করেন: ওয়া হুওয়াল্লাযী ইয়াবদাউল খালকা সুম্মা ইউঈদুহু ওয়া হুওয়া আহওয়ানু আলাইহ, তিনিই সৃষ্টির সূচনা করেন, তারপর আবার তা করবেন, আর সেটা তাঁর জন্য আরও সহজ। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৮৬:৮ আয়াতের আলোচনায় যোগ করে, এই প্রমাণ আল্লাহ কুরআনের একটির বেশি জায়গায় উল্লেখ করেছেন। মুয়াসসারও তার ব্যাখ্যা শেষ করে এই যুক্তিতে: যিনি মানুষকে এই পানি থেকে সৃষ্টি করেছেন, মৃত্যুর পর তাকে আবার জীবনে ফিরিয়ে আনতে তিনি অবশ্যই সক্ষম।"
          },
          {
            "en": "The verses after ours carry the argument to its close, and this article only names them. Ibn Kathir reads 86:8 as Allah's being able to bring this man back and raise him, 86:9 as the Day when secrets are tested and laid open, and 86:10 as man having no power within himself and no helper from outside. The look backwards in 86:5 is, on every reading above, the first step of that argument.",
            "bn": "আমাদের আয়াতের পরের আয়াতগুলো যুক্তিটাকে শেষ পর্যন্ত নিয়ে যায়, এ লেখা কেবল তাদের নাম নেয়। ইবন কাসীরের ব্যাখ্যায় ৮৬:৮ বলে, আল্লাহ এই মানুষকে ফিরিয়ে এনে পুনরুত্থিত করতে সক্ষম। ৮৬:৯ সেই দিনের কথা, যেদিন গোপন বিষয় যাচাই করে খুলে দেওয়া হবে। ৮৬:১০ বলে, সেদিন মানুষের নিজের ভেতরে কোনো শক্তি থাকবে না, বাইরে থেকেও কোনো সাহায্যকারী থাকবে না। ওপরের সব ব্যাখ্যাতেই ৮৬:৫ আয়াতের পেছনে তাকানো সেই যুক্তির প্রথম ধাপ।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Aims in One Sentence",
          "bn": "এক বাক্যে দুই লক্ষ্য"
        },
        "p": [
          {
            "en": "Read again, Ibn Kathir's two halves aim at two different faults. The alert about weakness speaks to pride: a person who thinks well of his own strength is reminded where that strength began. The guidance towards the return speaks to doubt: a person who thinks the grave is the end is shown that his own existence already answers him. On Ibn Kathir's reading, one verse treats both faults, and it treats them with a single fact the reader carries with him.",
            "bn": "আবার পড়লে দেখা যায়, ইবন কাসীরের দুই ভাগ দুই ভিন্ন দোষের দিকে তাক করা। দুর্বলতার সতর্কবার্তা অহংকারের জবাব। যে নিজের শক্তি নিয়ে বড় ভাবে, তাকে মনে করিয়ে দেওয়া হয় সেই শক্তির শুরু কোথায়। ফিরে যাওয়ার পথনির্দেশ সন্দেহের জবাব। যে ভাবে কবরেই সব শেষ, তাকে দেখানো হয় যে তার নিজের অস্তিত্বই তাকে উত্তর দিয়ে রেখেছে। ইবন কাসীরের পাঠে একটি আয়াত দুটি দোষেরই চিকিৎসা করে, আর তা করে এমন এক সত্য দিয়ে যা পাঠক সারাক্ষণ নিজের সাথে বয়ে বেড়ায়।"
          },
          {
            "en": "That is also why the verse can be so brief. It does not prove the resurrection through a chain of premises. It points to something every reader already has, his own beginning, and asks him to draw the conclusion himself. At-Tabari's order fits this: the denier is first told to look, and only then informed of what he was made from. The argument works because the listener supplies its first step from his own life, and a step a person takes himself is harder to deny.",
            "bn": "আয়াতটি এত ছোট হতে পারে এ কারণেই। পুনরুত্থান প্রমাণ করতে সে একের পর এক যুক্তি সাজায় না। প্রত্যেক পাঠকের কাছে আগে থেকেই যা আছে, অর্থাৎ তার নিজের শুরু, সেদিকে আঙুল তোলে, আর সিদ্ধান্তটা টানতে বলে তাকেই। তাবারীর বর্ণনার ক্রমও এর সাথে মেলে: অস্বীকারকারীকে আগে দেখতে বলা হয়, তারপর জানানো হয় কী থেকে তাকে বানানো হয়েছে। যুক্তির প্রথম ধাপটা শ্রোতা নিজের জীবন থেকে নিজেই জোগায়, তাই যুক্তিটা কাজ করে। নিজে যে পা ফেলেছে, তা অস্বীকার করা কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Backbone and Chest, as Glossed",
          "bn": "শিরদাঁড়া ও বুক: তাফসীরের ভাষ্য"
        },
        "p": [
          {
            "en": "86:6 answers the question: he was created from a gushing fluid. 86:7 adds that it emerges from between as-sulb wat-tara'ib, the backbone and the ribs. The companion article on 86:6 treats the fluid and its grammar. On the two nouns of 86:7, the Muyassar gives the reading most of these texts share: from between the backbone of the man and the chest of the woman. Ibn Kathir's abridged English says the same: the backbone, or loins, of the man and the ribs of the woman, meaning her chest.",
            "bn": "৮৬:৬ আয়াত প্রশ্নের উত্তর দেয়: তাকে সৃষ্টি করা হয়েছে সবেগে বের হওয়া পানি থেকে। ৮৬:৭ যোগ করে, তা বের হয় আস-সুলব ওয়াত-তারাইবের মাঝখান থেকে, অর্থাৎ শিরদাঁড়া ও পাঁজরের মাঝখান থেকে। পানি আর তার ব্যাকরণ নিয়ে আলোচনা আছে ৮৬:৬ আয়াতের সঙ্গী লেখায়। ৮৬:৭ আয়াতের শব্দ দুটির বেলায় মুয়াসসার দেয় সেই ব্যাখ্যা, যা এখানকার বেশির ভাগ তাফসীরে মেলে: পুরুষের শিরদাঁড়া আর নারীর বুকের মাঝখান থেকে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও তা-ই বলে: পুরুষের শিরদাঁড়া বা কটিদেশ, আর নারীর পাঁজর, মানে তার বুক।"
          },
          {
            "en": "Ibn Kathir supports this with a report from Ibn 'Abbas (RA), through Shabib ibn Bishr from 'Ikrimah: the backbone of the man and the ribs of the woman; the fluid is yellow and fine; and the child is not born except from both of them. Ma'arif al-Qur'an, commenting on 86:6 and 86:7 together, calls this the explanation of the general body of commentators: the fluid comes out from the loins of men and the chest-bones of women.",
            "bn": "এর সমর্থনে ইবন কাসীর ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, যা শাবীব ইবন বিশর ইকরিমা থেকে বর্ণনা করেছেন: পুরুষের শিরদাঁড়া আর নারীর পাঁজর। পানিটা হলদে ও পাতলা, আর দুজনের পানি ছাড়া সন্তান জন্মায় না। মাআরিফুল কুরআন ৮৬:৬ ও ৮৬:৭ আয়াত একসাথে আলোচনা করে বলে, তাফসীরকারেরা সাধারণভাবে এ ব্যাখ্যাই দিয়েছেন: এ পানি বের হয় পুরুষের কটিদেশ আর নারীর বুকের হাড় থেকে।"
          },
          {
            "en": "Ma'arif then adds a reading of its own. The verse, it observes, does not specify man or woman; it says only that the fluid comes out from between the loins and the chest-bones. That may signify the entire body of both, since the chest is the front of the body and the loin its back, the principal parts, so that naming the two can mean the whole. Ma'arif sets this beside a discussion drawn from embryology and from al-Baidawi, which this article does not report. The readings stand here as the texts give them.",
            "bn": "এরপর মাআরিফুল কুরআন নিজের একটি ব্যাখ্যা যোগ করে। সে লক্ষ করে, আয়াতে পুরুষ বা নারী কারও নাম নেই। আয়াত শুধু বলে, পানি বের হয় কটিদেশ আর বুকের হাড়ের মাঝখান থেকে। এর অর্থ হতে পারে নারী-পুরুষ দুজনেরই পুরো দেহ। কারণ দেহের সামনের দিক বুক, পেছনের দিক কটিদেশ, এ দুটিই প্রধান অংশ, তাই দুটির উল্লেখ গোটা দেহ বোঝাতে পারে। মাআরিফ এর পাশে ভ্রূণবিদ্যা ও বায়যাভী থেকে নেওয়া একটি আলোচনাও রাখে, এ লেখা সেটা তুলে ধরছে না। তাফসীরগুলো যেভাবে দিয়েছে, ব্যাখ্যাগুলো এখানে সেভাবেই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Dictating to the Guardian",
          "bn": "রক্ষককে যা লেখানো হয়"
        },
        "p": [
          {
            "en": "The verse opens with fa, so, and al-Qurtubi asks what it joins. 86:4 has just said that over every soul there is a guardian, which Ibn Kathir explains as a guardian from Allah protecting it from calamities, and Ma'arif al-Qur'an also as the angels who record deeds, citing 82:10 and 82:11. Al-Qurtubi's wajh al-ittisal, the line of connection, runs like this: the verse counsels man to look at the start of his affair and his first course, so that he knows the One who brought him into being is able to return him and repay him.",
            "bn": "আয়াতটি শুরু হয়েছে ফা দিয়ে, মানে 'অতএব', আর কুরতুবী প্রশ্ন তোলেন, এটা কীসের সাথে জোড়া। ঠিক আগে ৮৬:৪ আয়াত বলেছে, প্রত্যেক প্রাণের ওপর একজন রক্ষক আছে। ইবন কাসীর একে বোঝান আল্লাহর পক্ষ থেকে নিযুক্ত রক্ষক, যে বিপদাপদ থেকে তাকে রক্ষা করে। মাআরিফুল কুরআন ৮২:১০ ও ৮২:১১ উদ্ধৃত করে আমল লিপিবদ্ধকারী ফেরেশতাদের কথাও বলে। কুরতুবীর ওয়াজহুল ইত্তিসাল, অর্থাৎ যোগসূত্র, এরকম: আয়াতটি মানুষকে উপদেশ দেয় তার ব্যাপারের শুরু আর তার প্রথম অবস্থার দিকে তাকাতে, যেন সে জানে, যিনি তাকে অস্তিত্বে এনেছেন তিনি তাকে ফিরিয়ে আনতে ও প্রতিদান দিতে সক্ষম।"
          },
          {
            "en": "Then al-Qurtubi draws the practical end. Knowing that, man should work for the Day of return and recompense, wa la yumli 'ala hafizihi illa ma yasurruhu fi 'aqibati amrih: and dictate to his guardian only what will gladden him at the end of his affair. Yumli means to dictate. In al-Qurtubi's sentence the person speaks and acts, and his guardian, the hafiz of 86:4, is taking it down, so each day becomes a page the person is composing for himself.",
            "bn": "এরপর কুরতুবী আমলের কথায় আসেন। এ কথা জেনে মানুষ কাজ করুক ফেরার ও প্রতিদানের দিনের জন্য, ওয়া লা ইউমলী আলা হাফিযিহী ইল্লা মা ইয়াসুররুহু ফী আকিবাতি আমরিহ: আর নিজের রক্ষককে কেবল তা-ই লেখাক, যা শেষ পরিণামে তাকে খুশি করবে। ইউমলী মানে বলে বলে লেখানো। কুরতুবীর বাক্যে মানুষ বলে আর করে, আর তা লিখে নেন তার রক্ষক, ৮৬:৪ আয়াতের সেই হাফিয। ফলে প্রতিটি দিন হয়ে ওঠে এমন এক পাতা, যা মানুষ নিজেই নিজের জন্য লিখছে।"
          },
          {
            "en": "This turns the look backwards into a look forwards. The origin proves the return, and the return gives every present action its weight. On al-Qurtubi's reading, the verse is not only an argument to be accepted but a habit to be kept: remember where you came from, remember that He who began you will bring you back, and choose today what you would be glad to find written then.",
            "bn": "এভাবে পেছনে তাকানো বদলে যায় সামনে তাকানোয়। শুরু প্রমাণ করে ফেরাকে, আর ফেরা আজকের প্রতিটি আমলকে ভারী করে তোলে। কুরতুবীর পাঠে আয়াতটি শুধু মেনে নেওয়ার মতো যুক্তি নয়, ধরে রাখার মতো অভ্যাসও। মনে রাখুন আপনি কোথা থেকে এসেছেন। মনে রাখুন, যিনি আপনাকে শুরু করেছেন তিনিই আপনাকে ফিরিয়ে নেবেন। আর আজ সেটাই বেছে নিন, যা সেদিন লেখা দেখে আপনি খুশি হবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Back Before Pride",
          "bn": "অহংকারের আগে পেছনে তাকানো"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, and none gives an occasion of revelation. What they give is enough: a question, a way of looking, and a conclusion drawn from it. The look that al-Baghawi and as-Sa'di describe can be practised anywhere. It needs only a pause in which a person asks the verse's question of himself and answers it honestly, without ornament and without shame.",
            "bn": "এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এর সাথে কোনো হাদীস জোড়েনি, কোনোটিই নাযিলের প্রেক্ষাপটও উল্লেখ করেনি। তারা যা দিয়েছে তা-ই যথেষ্ট: একটা প্রশ্ন, দেখার একটা ধরন, আর তা থেকে টানা একটা সিদ্ধান্ত। বাগাভী ও সা'দী যে দেখার কথা বলেন, তা যেকোনো জায়গায় চর্চা করা যায়। দরকার শুধু একটু থামা, যখন মানুষ আয়াতের প্রশ্নটা নিজেকে করে আর সৎভাবে তার উত্তর দেয়, কোনো সাজসজ্জা ছাড়া, কোনো লজ্জা ছাড়া।"
          },
          {
            "en": "Ibn Kathir's word da'f, weakness, is the key to the practice. Whatever a person has since become, in strength, knowledge or standing, began in something he did not choose and could not have produced. The verse does not ask him to despise himself; it asks him to remember accurately. On the readings above, accurate memory of the beginning bears two fruits: humility before Him who made him, and confidence that He will bring him back.",
            "bn": "এ চর্চার চাবি ইবন কাসীরের শব্দ দা'ফ, মানে দুর্বলতা। মানুষ পরে যা-ই হোক, শক্তিতে, জ্ঞানে বা মর্যাদায়, সবকিছুর শুরু এমন জিনিসে যা সে বেছে নেয়নি, নিজে বানাতেও পারত না। আয়াত তাকে নিজেকে তুচ্ছ ভাবতে বলে না। বলে শুধু ঠিকঠাক মনে রাখতে। ওপরের ব্যাখ্যাগুলো ধরলে শুরুর কথা ঠিকঠাক মনে রাখার দুটি ফল। যিনি সৃষ্টি করেছেন তাঁর সামনে বিনয়, আর এই আস্থা যে তিনিই তাকে আবার ফিরিয়ে আনবেন।"
          },
          {
            "en": "So the verse can be carried as a single question for the moment pride rises or doubt creeps in: from what was I created? The honest answer quiets boasting, because no one can boast of a beginning he did not make. And it steadies faith, because the One who made the first beginning has lost none of His power. Look back, the verse says, and you will know which way to face.",
            "bn": "তাই আয়াতটিকে একটিমাত্র প্রশ্ন হিসেবে সাথে রাখা যায়, যখন অহংকার মাথা তোলে বা সন্দেহ চুপিচুপি ঢোকে: আমাকে কী থেকে সৃষ্টি করা হয়েছে? সৎ উত্তর বড়াই থামিয়ে দেয়, কারণ যে শুরু কেউ নিজে বানায়নি, তা নিয়ে বড়াই চলে না। আবার সেই উত্তর ঈমানকে স্থির করে, কারণ যিনি প্রথম শুরুটা করেছিলেন, তাঁর ক্ষমতা একটুও কমেনি। পেছনে তাকান, আয়াত বলে, তাহলেই বুঝবেন কোন দিকে মুখ ফেরাতে হবে।"
          }
        ]
      }
    ]
  },
  "86:6": {
    "sections": [
      {
        "h": {
          "en": "The Reply in Four Words",
          "bn": "চার শব্দের জবাব"
        },
        "p": [
          {
            "en": "Khuliqa min ma'in dafiq: he was created from a fluid, gushing. Four Arabic words. The verse before ends on a question, mimma khuliq, from what was he created, and this verse is the reply. Al-Qurtubi says so in as many words: khuliqa, he writes, is the answer to the question. As-Sa'di opens his comment with fa-innahu makhluq, for he is created, a small 'for' that leans back on the command to look, and then names the fluid in one word: al-mani.",
            "bn": "খুলিকা মিন মা-ইন দাফিক: তাকে সৃষ্টি করা হয়েছে সবেগে বের হওয়া পানি থেকে। আরবিতে মাত্র চারটি শব্দ। আগের আয়াত শেষ হয়েছিল একটা প্রশ্নে, মিম্মা খুলিক, কী থেকে তাকে সৃষ্টি করা হয়েছে? এ আয়াত সেই প্রশ্নেরই জবাব। কুরতুবী কথাটা সরাসরি বলেন: খুলিকা হলো প্রশ্নের উত্তর। সা'দী তাঁর ব্যাখ্যা শুরু করেন ফা-ইন্নাহু মাখলূক দিয়ে, অর্থাৎ কারণ সে সৃষ্ট। এই ছোট্ট 'কারণ' শব্দটা পেছনের আয়াতের দেখার আদেশের সঙ্গে জোড়া লাগে। তারপর তিনি এক শব্দে পানিটার নাম বলেন: আল-মানী, বীর্য।"
          },
          {
            "en": "The verb khuliqa is passive: he was created, with the doer left unnamed, and the subject of the sentence is the one acted upon. Dafiq is an active participle describing the water. English renderings already part ways over it. The English translation used here has a fluid, ejected; the abridged English of Ibn Kathir has a water gushing forth; Ma'arif al-Qur'an has a spouting water. Those differences are not careless. They reflect a question of grammar that the commentators raise themselves, and the article returns to it below.",
            "bn": "খুলিকা ক্রিয়াটি কর্মবাচ্যে: তাকে সৃষ্টি করা হয়েছে, কে করেছেন তা এখানে বলা হয়নি। বাক্যের কর্তা যে, সে আসলে কাজটা গ্রহণকারী। দাফিক কর্তৃবাচক বিশেষণ, পানির গুণ বলছে। ইংরেজি অনুবাদগুলো এখানেই আলাদা হয়ে যায়। এখানে ব্যবহৃত ইংরেজি অনুবাদে আছে বের করে দেওয়া পানি, ইবন কাসীরের সংক্ষিপ্ত ইংরেজিতে সবেগে বেরিয়ে আসা পানি, মাআরিফুল কুরআনে ছিটকে বের হওয়া পানি। এ পার্থক্য অসাবধানতার ফল নয়। এর পেছনে ব্যাকরণের একটা প্রশ্ন আছে, যা মুফাসসিররা নিজেরাই তুলেছেন। লেখার সামনের অংশে সে প্রশ্নে আবার ফিরব।"
          },
          {
            "en": "The companion article on 86:5 has already set this verse beside 32:8 and 77:20, discussed the plain register in which the Qur'an names this beginning, and followed the argument forward to the return promised in 86:8. None of that is repeated here. This article stays with the four words themselves: what the commentators consulted for this verse say the water is, whose it is, and what kind of word dafiq is, with each reading kept under its own name.",
            "bn": "৮৬:৫ আয়াতের সঙ্গী লেখায় এ আয়াতকে ৩২:৮ ও ৭৭:২০ আয়াতের পাশে রেখে দেখা হয়েছে। মানুষের শুরুর কথা কুরআন যে সাদামাটা ভাষায় বলে, সেটা নিয়েও কথা হয়েছে, আর যুক্তিটাকে অনুসরণ করা হয়েছে ৮৬:৮ আয়াতের ফিরিয়ে আনার প্রতিশ্রুতি পর্যন্ত। সেসব এখানে আর বলা হবে না। এই লেখা থাকবে চারটি শব্দের ভেতরেই। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, সেগুলো পানিটাকে কী বলে, পানিটা কার, আর দাফিক কেমন শব্দ, সেটুকুই। প্রতিটি মত থাকবে যাঁর মত, তাঁর নামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Fluid Plainly",
          "bn": "পানিটার সোজা নাম"
        },
        "p": [
          {
            "en": "What is the water? As-Sa'di, al-Baghawi, al-Qurtubi and Ibn Kathir all answer with the same word, al-mani. As-Sa'di stops there. Al-Baghawi adds masbub fi al-rahim, poured into the womb, and al-Qurtubi reports that same gloss from al-Farra' and al-Akhfash. The Muyassar, which paraphrases 86:5 to 86:8 as one passage, writes of mani poured swiftly into the womb. Ibn Kathir describes it as coming out dafqan, in a gush, which is simply the verbal noun of the verse's own word.",
            "bn": "পানিটা কী? সা'দী, বাগাভী, কুরতুবী ও ইবন কাসীর সবাই একই শব্দে উত্তর দেন: আল-মানী। সা'দী সেখানেই থামেন। বাগাভী যোগ করেন মাসবূব ফির রাহিম, অর্থাৎ জরায়ুতে ঢেলে দেওয়া। কুরতুবী এই একই ব্যাখ্যা উদ্ধৃত করেন ফাররা ও আখফাশ থেকে। মুয়াসসার ৮৬:৫ থেকে ৮৬:৮ পর্যন্ত আয়াতগুলোকে এক টানা অংশ হিসেবে ব্যাখ্যা করে। সেখানে আছে দ্রুত বেগে জরায়ুতে ঢেলে দেওয়া বীর্যের কথা। ইবন কাসীর বলেন, তা বের হয় দাফকান, অর্থাৎ সবেগে। শব্দটা আয়াতের নিজের শব্দেরই ক্রিয়াবিশেষ্য।"
          },
          {
            "en": "At-Tabari, commenting on this verse, does not name the substance at all. He restates the phrase as min ma'in madfuq, from a water poured, and spends the rest of his comment on grammar. What stands out across all of them is how little they say. Each gives a line or two, in ordinary words, and moves on. Nobody dwells, and nobody turns coy. This article follows the same discipline: what the commentators say, in the words they use, and nothing added.",
            "bn": "এ আয়াতের ব্যাখ্যায় তাবারী জিনিসটার নামই নেন না। বাক্যাংশটাকে নতুন করে বলেন মিন মা-ইন মাদফূক, ঢেলে দেওয়া পানি থেকে। বাকি আলোচনা পুরোটাই ব্যাকরণ নিয়ে। সবার লেখায় একটা জিনিস চোখে পড়ে: তাঁরা কত কম বলেন। প্রত্যেকে এক-দুই লাইন লেখেন, সাধারণ ভাষায়, তারপর এগিয়ে যান। কেউ বিষয়টা টেনে লম্বা করেন না, আবার লজ্জায় এড়িয়েও যান না। এই লেখাও সেই নিয়ম মেনে চলবে। মুফাসসিররা যা বলেন, যে ভাষায় বলেন, ততটুকুই। নিজের থেকে কিছু যোগ হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Waters, Named as One",
          "bn": "দুই পানি, এক নামে"
        },
        "p": [
          {
            "en": "Whose water is it? Ibn Kathir's Arabic answers in one sentence: it comes out in a gush from the man and from the woman, and the child is generated from the two of them bi-idhni Allah, by the permission of Allah, mighty and majestic is He. The abridged English keeps the sense: the child is produced from both of them by the permission of Allah. The closing words matter. Both parents are named, and the outcome is still placed under His leave.",
            "bn": "পানিটা কার? ইবন কাসীরের আরবি এক বাক্যে উত্তর দেয়: তা সবেগে বের হয় পুরুষ থেকে এবং নারী থেকে, আর দুজনের কাছ থেকে সন্তান জন্ম নেয় বি-ইযনিল্লাহ, মহান ও প্রতাপশালী আল্লাহর অনুমতিতে। সংক্ষিপ্ত ইংরেজিতেও কথাটা একই থাকে: দুজন থেকেই সন্তান তৈরি হয় আল্লাহর অনুমতিতে। শেষ কথাগুলোর ওজন আছে। বাবা-মা দুজনের নামই এসেছে, তবু ফলটা রাখা হয়েছে তাঁর অনুমতির অধীনে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi say the same and then explain why the verse uses a singular noun. Al-Qurtubi: arada ma'ayn, He meant two waters, the water of the man and the water of the woman, because the human being is created from both, but He made them one water li-mtizajihima, because the two mix. Al-Baghawi says it in nearly the same words: the child is created from both, and He made it one because they mix. The singular, on their reading, describes a joining.",
            "bn": "কুরতুবী ও বাগাভীও একই কথা বলেন, তারপর ব্যাখ্যা দেন আয়াতে একবচন কেন। কুরতুবী লেখেন: আরাদা মা-আইন, আল্লাহ দুই পানি বুঝিয়েছেন, পুরুষের পানি ও নারীর পানি, কারণ মানুষ দুটো থেকেই সৃষ্টি। তবে দুটোকে এক পানি বলেছেন লি-ইমতিযাজিহিমা, কারণ দুটো মিশে যায়। বাগাভীও প্রায় একই ভাষায় বলেন: সন্তান দুজন থেকেই সৃষ্টি, মিশে যায় বলে তাকে এক বলা হয়েছে। তাঁদের পাঠে একবচন শব্দটা আসলে একটা মিলনের ছবি।"
          },
          {
            "en": "One gloss is absent. None of the texts consulted for this verse limits the water to the man's alone. As-Sa'di names al-mani without saying whose it is, and at-Tabari's comment here does not take the question up. So the reading of both waters is stated by Ibn Kathir, al-Qurtubi and al-Baghawi, and where a commentator is silent this article leaves him silent rather than guessing what he would have said.",
            "bn": "একটা ব্যাখ্যা এখানে নেই। এ আয়াতের জন্য যে লেখাগুলো আনা হয়েছে, তার কোনোটাই পানিটাকে শুধু পুরুষের বলে সীমিত করে না। সা'দী আল-মানী বলেছেন, কার তা বলেননি। তাবারীর এখানকার লেখা এ প্রশ্নে যায়ইনি। কাজেই দুই পানির কথা স্পষ্ট করে বলেছেন ইবন কাসীর, কুরতুবী ও বাগাভী। যেখানে কোনো মুফাসসির চুপ, এ লেখা তাঁকে চুপই থাকতে দেয়। তিনি কী বলতেন, তা আন্দাজ করে বসিয়ে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Doer's Form, a Receiver's Sense",
          "bn": "রূপে কর্তা, অর্থে কর্ম"
        },
        "p": [
          {
            "en": "Now the word itself. Dafiq has the pattern fa'il, the form Arabic uses for the doer of an action. Yet the water does not obviously pour itself. At-Tabari meets this directly. He glosses dafiq as madfuq, poured, and says it is among the words the Arabs bring out in the form of fa'il while it carries the meaning of maf'ul, the thing acted upon. He adds, under 'it is said', that the people of the Hijaz use this most, when the word serves as a description.",
            "bn": "এবার শব্দটা নিজেই। দাফিক এসেছে ফা'ইল ছাঁচে, আরবিতে যে ছাঁচ কাজটা যে করে তার জন্য। অথচ পানি নিজে নিজেকে ঢালে, এমন তো সহজে বলা যায় না। তাবারী সমস্যাটার মুখোমুখি হন সরাসরি। তিনি দাফিকের অর্থ করেন মাদফূক, ঢেলে দেওয়া। তাঁর কথায়, আরবরা কিছু শব্দ ফা'ইল রূপে বলে, কিন্তু অর্থ থাকে মাফ'ঊলের, অর্থাৎ যার উপর কাজটা ঘটে। 'বলা হয়' কথাটি জুড়ে তিনি যোগ করেন, হিজাযের লোকেরাই এর ব্যবহার সবচেয়ে বেশি করে, যখন শব্দটা গুণবাচক হিসেবে আসে।"
          },
          {
            "en": "His examples are sirrun katim and hammun nasib, phrases built the same way. Al-Qurtubi uses the first of them and spells it out: sirrun katim means maktum, a secret that is kept, not one that keeps. He defines al-dafq as the pouring of water, gives the verb in the first person, dafaqtu al-ma'a, I poured the water, and so ma'un dafiq means madfuq. He traces it to the verb used in the form whose doer is not named.",
            "bn": "তাবারীর উদাহরণ সিররুন কাতিম ও হাম্মুন নাসিব, একই ধাঁচে গড়া দুটি কথা। কুরতুবী প্রথমটি ব্যবহার করে খুলে বলেন: সিররুন কাতিম মানে মাকতূম, গোপন রাখা রহস্য, যে রহস্য নিজে কিছু গোপন রাখে তা নয়। তিনি আদ-দাফককে সংজ্ঞায়িত করেন পানি ঢালা হিসেবে। ক্রিয়াটা দেন উত্তম পুরুষে, দাফাকতুল মা-আ, আমি পানি ঢাললাম। কাজেই মা-উন দাফিক মানে মাদফূক। শব্দটার মূল তিনি খোঁজেন সেই ক্রিয়ায়, যার কর্তার নাম নেওয়া হয় না।"
          },
          {
            "en": "Al-Baghawi reaches the same place with an example from the Qur'an. He writes madfuq, poured into the womb, and then: fa'il bi-ma'na maf'ul, an active form with a passive sense, ka-qawlihi, like His words 'ishatin radiyah in 69:21, meaning mardiyyah. Read that way, the life in 69:21 is not itself pleased; it is a life found pleasing. So too, on this reading, the water in 86:6 is not doing the pouring. It is poured.",
            "bn": "বাগাভী একই জায়গায় পৌঁছান কুরআনের একটা উদাহরণ দিয়ে। তিনি লেখেন মাদফূক, জরায়ুতে ঢেলে দেওয়া। তারপর বলেন: ফা'ইল বি-মা'না মাফ'ঊল, রূপে কর্তৃবাচক, অর্থে কর্মবাচক। যেমন আল্লাহর বাণী ৬৯:২১ আয়াতে 'ঈশাতির রাদিয়াহ, যার মানে মারদিয়্যাহ। এভাবে পড়লে ৬৯:২১ আয়াতের জীবনটা নিজে সন্তুষ্ট নয়, বরং এমন জীবন যা পছন্দনীয়। এই পাঠ অনুযায়ী ৮৬:৬ আয়াতের পানিও ঢালছে না, তাকে ঢালা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Water With Its Own Rush",
          "bn": "নাকি নিজের বেগে ছোটা পানি"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not leave it there. He reports a second account from az-Zajjaj: min ma'in dhi indifaq, from a water possessed of a gushing. The model is a set of words like dari', faris and nabil, which mean the man with armour, the man with a horse, the man with arrows. The pattern names someone who has a thing, not someone who does it. Al-Qurtubi calls this the school of Sibawayh, and draws the conclusion: the dafiq is what gushes out by the force of its strength.",
            "bn": "কুরতুবী এখানেই থামেন না। তিনি যাজ্জাজ থেকে দ্বিতীয় একটা ব্যাখ্যা আনেন: মিন মা-ইন যী ইনদিফাক, এমন পানি থেকে যার মধ্যে বেগ আছে। নমুনা হিসেবে আছে দারি', ফারিস ও নাবিলের মতো শব্দ। এদের মানে বর্মওয়ালা, ঘোড়াওয়ালা, তীরওয়ালা। এখানে ছাঁচটা বোঝায় যার কাছে জিনিসটা আছে, যে কাজটা করছে তাকে নয়। কুরতুবী একে সিবাওয়াইহির মত বলে উল্লেখ করেন। তারপর সিদ্ধান্ত টানেন: দাফিক হলো যা নিজের শক্তির জোরে সবেগে বেরিয়ে আসে।"
          },
          {
            "en": "So the commentators give two grammars for one word. On the first, from at-Tabari and al-Baghawi, and from al-Farra' and al-Akhfash as al-Qurtubi reports them, dafiq is active in form and passive in sense: poured. On the second, from az-Zajjaj in the school of Sibawayh, it describes water that has a rush of its own. Al-Qurtubi records both. This article keeps both and chooses neither. The difference is about how the word works; on what the water is, they agree.",
            "bn": "তাহলে একটি শব্দের জন্য দুই রকম ব্যাকরণ। প্রথম মতে দাফিক রূপে কর্তৃবাচক, অর্থে কর্মবাচক, মানে ঢেলে দেওয়া। এ মত তাবারী ও বাগাভীর, আর কুরতুবীর বর্ণনায় ফাররা ও আখফাশেরও। দ্বিতীয় মত যাজ্জাজের, সিবাওয়াইহির ধারায়। সেখানে শব্দটা বোঝায় এমন পানি, যার নিজেরই বেগ আছে। কুরতুবী দুটোই লিখে রেখেছেন। এই লেখাও দুটোই রাখে, কোনোটা বেছে নেয় না। মতভেদ শব্দটা কীভাবে কাজ করে তা নিয়ে। পানিটা কী, সে বিষয়ে তাঁরা একমত।"
          },
          {
            "en": "Al-Qurtubi closes with two smaller notes. People say dafaqa Allahu ruhahu, may Allah pour out his soul, when praying for someone's death, which shows the verb at work outside this verse. And by way of 'Ikrimah from Ibn 'Abbas (RA) he records a single-word gloss of dafiq: lazij, thick or viscous. That gloss speaks of texture rather than motion. Al-Qurtubi gives it with those two names only and adds no comment, and it is reported here exactly as he gives it.",
            "bn": "কুরতুবী শেষ করেন দুটি ছোট কথা দিয়ে। কারও মৃত্যু কামনা করে বদদোয়া দিতে লোকে বলে দাফাকাল্লাহু রূহাহু, অর্থাৎ আল্লাহ তার প্রাণ ঢেলে দিন। এতে বোঝা যায়, এ আয়াতের বাইরেও ক্রিয়াটা কীভাবে চলে। আর ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে তিনি দাফিকের এক শব্দের ব্যাখ্যা উল্লেখ করেন: লাযিজ, ঘন বা আঠালো। এ ব্যাখ্যা নড়াচড়ার কথা বলে না, বলে গঠনের কথা। কুরতুবী শুধু এই দুই নাম দিয়ে কথাটা আনেন, কোনো মন্তব্য যোগ করেন না। এখানেও তা ঠিক সেভাবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Four Words End",
          "bn": "চার শব্দ যেখানে শেষ"
        },
        "p": [
          {
            "en": "The verse that follows, 86:7, says the water comes out from between the backbone and the ribs. That is its own verse, with its own questions, and here it is only named. Ma'arif al-Qur'an comments on 86:6 and 86:7 together, and nearly all of that comment, including what it reports from embryological research, concerns the place named in 86:7. It belongs with that verse and is left there, as is the Muyassar's and the abridged Ibn Kathir's reading of where the water comes from.",
            "bn": "পরের আয়াত ৮৬:৭ বলে, পানিটা বের হয় মেরুদণ্ড ও পাঁজরের মাঝখান থেকে। সেটা আলাদা আয়াত, তার প্রশ্নও আলাদা। এখানে শুধু তার নাম নেওয়া হলো। মাআরিফুল কুরআন ৮৬:৬ ও ৮৬:৭ আয়াতের ব্যাখ্যা একসঙ্গে দেয়। সেই আলোচনার প্রায় পুরোটাই, ভ্রূণবিদ্যার গবেষণা থেকে সে যা উদ্ধৃত করে তা-সহ, ৮৬:৭ আয়াতে বলা জায়গাটা নিয়ে। ওটা সেই আয়াতেরই বিষয়, তাই সেখানেই রইল। পানিটা কোথা থেকে আসে, এ নিয়ে মুয়াসসার ও সংক্ষিপ্ত ইবন কাসীরের কথাও সেখানেই থাকল।"
          },
          {
            "en": "None of the commentators consulted for 86:6 itself draws a scientific claim out of these four words, and this article adds none of its own. They explain a word, its grammar and whose water it is, in a line or two each, and stop. Nor does any of them attach a hadith of the Prophet ﷺ to this verse. The narrations in Ibn Kathir's grouped comment concern reciting the surah, the word tariq and the Day of 86:9, not this verse, and none is used here.",
            "bn": "৮৬:৬ আয়াতের জন্য যে মুফাসসিরদের লেখা আনা হয়েছে, তাঁদের কেউ এই চার শব্দ থেকে কোনো বৈজ্ঞানিক দাবি বের করেন না। এ লেখাও নিজের থেকে তেমন কিছু যোগ করে না। তাঁরা এই চারটি শব্দের একটির অর্থ, তার ব্যাকরণ আর পানিটা কার, এটুকু এক-দুই লাইনে বলেন, তারপর থামেন। এ আয়াতের সঙ্গে তাঁদের কেউ নবী ﷺ-এর কোনো হাদিসও জুড়ে দেননি। ইবন কাসীরের সম্মিলিত আলোচনায় যে বর্ণনাগুলো আছে, সেগুলো সূরাটি তিলাওয়াত, তারিক শব্দটি আর ৮৬:৯ আয়াতের দিনটি নিয়ে, এ আয়াত নিয়ে নয়। তাই এখানে কোনোটাই নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Created, and Not Consulted",
          "bn": "সৃষ্ট, অথচ জিজ্ঞাসিত নয়"
        },
        "p": [
          {
            "en": "Set the grammar dispute beside the verb and something stands out. Whether dafiq means poured or rushing with its own force, khuliqa is passive. The person this verse describes is not the one acting. He did not choose his beginning, arrange it or agree to it. On the first reading even the water is acted upon; on the second it has force, but the force is not his. Either way, the sentence about his origin has him only as its object.",
            "bn": "ব্যাকরণের মতভেদটাকে ক্রিয়াপদের পাশে রাখলে একটা জিনিস চোখে পড়ে। দাফিক মানে ঢেলে দেওয়া হোক বা নিজের জোরে ছোটা, খুলিকা কর্মবাচ্যেই থাকে। আয়াত যে মানুষের কথা বলছে, কাজটা সে করছে না। নিজের শুরু সে বাছেনি, সাজায়নি, তাতে সম্মতিও দেয়নি। প্রথম পাঠে পানিটার উপরও কাজ ঘটছে। দ্বিতীয় পাঠে পানির নিজের বেগ আছে, কিন্তু সে বেগ মানুষটার নয়। যেভাবেই পড়ুন, নিজের উৎসের কথা যে বাক্যে, সেখানে সে কেবল কর্ম, কর্তা নয়।"
          },
          {
            "en": "Ibn Kathir's sentence adds the other half. The child comes from both parents, and it comes bi-idhni Allah, by the permission of Allah. The parents' part is real and both of them are named, yet the outcome rests on His leave. A reader who takes this in has a reason for two kinds of gratitude at once: to the Maker who permitted his existence, and to the two people through whom it came.",
            "bn": "ইবন কাসীরের বাক্য বাকি অর্ধেকটা যোগ করে। সন্তান আসে বাবা-মা দুজনের কাছ থেকে, আর আসে বি-ইযনিল্লাহ, আল্লাহর অনুমতিতে। বাবা-মায়ের ভূমিকা সত্য, দুজনের কথাই বলা হয়েছে। তবু ফলটা নির্ভর করে তাঁর অনুমতির উপর। যে পাঠক কথাটা মনে গেঁথে নেন, তাঁর কাছে একসঙ্গে দুই রকম শোকরের কারণ থাকে। একটা সেই স্রষ্টার প্রতি, যিনি তাঁর অস্তিত্বের অনুমতি দিয়েছেন। আরেকটা সেই দুজন মানুষের প্রতি, যাঁদের মধ্য দিয়ে তিনি এসেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Plain Speech About the Body",
          "bn": "শরীর নিয়ে সাদা কথা"
        },
        "p": [
          {
            "en": "There is a lesson in the commentators' manner as well as their content. They speak of the human beginning without embarrassment and without excess. As-Sa'di needs one word. The others name the fluid, the womb and the two parents, and then turn to grammar. That is a model for speaking of the body at all: plainly, briefly and honestly, neither coarse nor evasive. The verse is Allah's own speech, recited in prayer, and nothing in it is shameful to say aloud.",
            "bn": "মুফাসসিররা কী বলেন, তাতে যেমন শিক্ষা আছে, কীভাবে বলেন, তাতেও আছে। মানুষের শুরুর কথা তাঁরা বলেন লজ্জা ছাড়া, বাড়াবাড়িও ছাড়া। সা'দীর লেগেছে একটিমাত্র শব্দ। অন্যরা পানি, জরায়ু আর বাবা-মা দুজনের কথা বলে ব্যাকরণে চলে যান। শরীর নিয়ে কথা বলার এটাই নমুনা: সোজাসুজি, সংক্ষেপে, সততার সঙ্গে। অশালীনও নয়, এড়িয়ে যাওয়াও নয়। আয়াতটা আল্লাহর নিজের কালাম, নামাজে তিলাওয়াত হয়। এর কোনো কথাই মুখে আনতে লজ্জার নয়।"
          },
          {
            "en": "And the verse still answers pride. Whatever a person has since made of himself, the honest answer to 'from what?' is these four words, given without ornament. The fitting response is not shame, since the Qur'an itself names this beginning, but a quieter estimate of oneself. Whoever was poured, or came in a rush he did not command, is in no position to call himself self-made. What remains is thanks to the Maker who formed him.",
            "bn": "তবু আয়াতটা অহংকারের জবাব দেয়। পরে মানুষ নিজেকে যত কিছুই বানিয়ে থাকুক, 'কী থেকে?' প্রশ্নের সৎ উত্তর এই চারটি শব্দ, কোনো সাজসজ্জা ছাড়া। এর উপযুক্ত প্রতিক্রিয়া লজ্জা নয়, কারণ কুরআন নিজেই এই শুরুর নাম নিয়েছে। উপযুক্ত প্রতিক্রিয়া হলো নিজের সম্পর্কে একটু নরম হিসাব। যাকে ঢেলে দেওয়া হয়েছে, কিংবা যে এসেছে এমন বেগে যার উপর তার কোনো হুকুম ছিল না, সে নিজেকে স্বয়ম্ভূ বলতে পারে না। বাকি থাকে শুধু তাঁর শোকর, যিনি তাকে বানিয়েছেন।"
          }
        ]
      }
    ]
  },
  "86:7": {
    "sections": [
      {
        "h": {
          "en": "From Between, Meaning From Both",
          "bn": "মাঝখান থেকে, মানে দুটি থেকেই"
        },
        "p": [
          {
            "en": "Yakhruju min bayni s-sulbi wa-t-tara'ib: it comes out from between the backbone and the ribs. Five Arabic words finish the answer that 86:6 began. The commentators spend little time on what as-sulb means; al-Qurtubi gives it one ordinary word, az-zahr, the back. The noun beside it is another matter. At-Tabari says openly that the interpreters differed over what at-tara'ib means and where it is, and most of what the commentaries read here say about this verse is an attempt to place that one word.",
            "bn": "ইয়াখরুজু মিম বাইনিস সুলবি ওয়াত তারাইব: যা বের হয় শিরদাঁড়া ও পাঁজরের মাঝখান থেকে। ৮৬:৬ আয়াতে যে জবাব শুরু হয়েছিল, পাঁচটি আরবি শব্দে তা এখানে পূর্ণ হয়। আস-সুলবের অর্থ নিয়ে মুফাসসিররা বেশি সময় নেন না। কুরতুবী চেনা একটা শব্দেই তা বলে দেন: আয-যাহর, অর্থাৎ পিঠ। পাশের শব্দটার বেলায় ব্যাপার আলাদা। তাবারী খোলাখুলি বলেন, আত-তারাইব মানে কী আর তা কোথায়, এ নিয়ে ব্যাখ্যাকারদের মতভেদ হয়েছে। এ আয়াত নিয়ে এখানে পড়া তাফসীরগুলোর বেশির ভাগ কথাই ওই একটি শব্দের জায়গা খোঁজা।"
          },
          {
            "en": "First, though, a small phrase. 'From between' can sound like a gap with something on either side. At-Tabari does not take it that way. The sense, he says, is minhuma, from the two of them, just as people say that much good will come out from between these two things and mean that it will come from both. Al-Qurtubi relays from al-Farra' that the like of this is heard from the Arabs, so that 'from between the backbone' comes to mean 'from the backbone'. On this explanation the verse is naming two sources, not the space that separates them.",
            "bn": "তার আগে একটা ছোট কথা। 'মাঝখান থেকে' শুনলে মনে হতে পারে দুই জিনিসের মধ্যে একটা ফাঁকা জায়গা। তাবারী কথাটা সেভাবে নেন না। তাঁর মতে অর্থ হলো মিনহুমা, ওই দুটি থেকেই। মানুষ যেমন বলে, এই দুই জিনিসের মাঝখান থেকে অনেক ভালো কিছু বেরোবে, আর বোঝায় দুটি থেকেই বেরোবে। কুরতুবী ফাররা থেকে জানান, আরবদের মুখে এমন কথা শোনা যায়। তখন 'সুলবের মাঝখান থেকে' মানে দাঁড়ায় সুলব থেকে। এ ব্যাখ্যায় আয়াত দুটি উৎসের নাম বলছে, তাদের মাঝের ফাঁকের নয়।"
          },
          {
            "en": "Both nouns are rare in the Qur'an. Sulb comes once more, in the plural, in 4:23, where it is used of a man's own sons. Tara'ib comes nowhere else at all. A reader who wants its meaning cannot set this verse beside another that uses the word. That may help explain why the commentaries turn to two other witnesses: what the early teachers said about it, and how the Arabs used it in their speech and their poetry.",
            "bn": "কুরআনে শব্দ দুটি খুব কম এসেছে। সুলব আর একবার আছে, বহুবচনে, ৪:২৩ আয়াতে, যেখানে কথা হচ্ছে মানুষের নিজের ঔরসের ছেলেদের নিয়ে। তারাইব আর কোথাও নেই। তাই শব্দটার মানে জানতে চাইলে পাশে রেখে মেলানোর মতো দ্বিতীয় কোনো আয়াত পাওয়া যায় না। তাফসীরগুলো কেন অন্য দুই সাক্ষীর কাছে যায়, এ থেকে হয়তো তা খানিকটা বোঝা যায়। এক, প্রথম যুগের শিক্ষকেরা কী বলেছেন। দুই, আরবরা নিজেদের কথায় আর কবিতায় শব্দটা কীভাবে ব্যবহার করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where a Necklace Rests",
          "bn": "গলার হার যেখানে থাকে"
        },
        "p": [
          {
            "en": "At-Tabari lists first the view that at-tara'ib is the place of the necklace on a woman's chest. He reports it from Ibn 'Abbas (RA) through 'Atiyyah al-'Awfi: the tara'ib, the place of the necklace. Al-Baghawi and al-Qurtubi have the same gloss from Ibn 'Abbas, and Ibn Kathir adds that 'Ikrimah and Sa'id ibn Jubayr said it as well. It is a definition anyone can follow. It does not describe the body; it finds the spot by naming what people wear there.",
            "bn": "তাবারী সবার আগে আনেন এই মত যে আত-তারাইব হলো নারীর বুকে হার থাকার জায়গা। আতিয়্যাহ আল-আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে তাঁর বর্ণনা: তারাইব, হারের জায়গা। বাগাভী ও কুরতুবী ইবন আব্বাস থেকে একই ব্যাখ্যা দেন। ইবন কাসীর যোগ করেন, ইকরিমা আর সাঈদ ইবন জুবাইরও এ কথা বলেছেন। ব্যাখ্যাটা যে কেউ বুঝতে পারে। এতে শরীরের বর্ণনা নেই। মানুষ সেখানে যা পরে, তার নাম নিয়েই জায়গাটা চিনিয়ে দেওয়া হয়েছে।"
          },
          {
            "en": "The singular, al-Qurtubi and al-Baghawi both note, is taribah. Al-Baghawi says the tara'ib are the bones of the chest and of an-nahr, the base of the throat. Al-Qurtubi explains the word as the chest, and the taribah as the place on it where the necklace lies. One speaks of bones and the other of an ornament, yet the two descriptions meet in the same region: the upper front of the body, just under the throat.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই জানান, একবচনে শব্দটা তারীবাহ। বাগাভীর কথায় তারাইব হলো বুকের হাড় আর আন-নাহর, অর্থাৎ গলার গোড়ার হাড়। কুরতুবী তারাইবের অর্থ করেন বুক, আর তারীবাহকে বলেন বুকের সেই জায়গা যেখানে হার থাকে। একজন বলছেন হাড়ের কথা, আরেকজন অলংকারের। তবু দুটি বর্ণনা এসে মেলে একই জায়গায়: শরীরের সামনের উপরের অংশ, গলার ঠিক নিচে।"
          }
        ]
      },
      {
        "h": {
          "en": "Answered With a Hand",
          "bn": "বুকে হাত রেখে জবাব"
        },
        "p": [
          {
            "en": "Some early teachers showed the word instead of defining it. 'Ikrimah was asked about the tara'ib, at-Tabari reports through Abu Raja', and he said, 'This', and laid his hand on his chest. Ibn Kathir carries a report from Ibn Abi Hatim in which al-Hakam relates from Ibn 'Abbas (RA), 'These are the tara'ib', again with a hand placed on the chest. Ibn Zayd did the like for the other noun. The tara'ib are the chest, he said, and this is the sulb; and he pointed to his back.",
            "bn": "প্রথম যুগের কয়েকজন শিক্ষক শব্দটার সংজ্ঞা দেননি, দেখিয়ে দিয়েছেন। আবু রাজার সূত্রে তাবারী বর্ণনা করেন, ইকরিমাকে তারাইব নিয়ে জিজ্ঞেস করা হলে তিনি বললেন, 'এটা', আর নিজের বুকে হাত রাখলেন। ইবন কাসীর ইবন আবী হাতিম থেকে আরেকটি বর্ণনা আনেন। সেখানে হাকাম ইবন আব্বাস (রাঃ) থেকে জানান, 'এগুলোই তারাইব', আর এখানেও হাত রাখা হয়েছে বুকে। অন্য শব্দটার বেলায় একই কাজ করেন ইবন যায়দ। তিনি বলেন, তারাইব হলো বুক, আর সুলব হলো এটা। বলে নিজের পিঠের দিকে ইশারা করেন।"
          },
          {
            "en": "Others gave the answer in a single word. At-Tabari has as-sadr, the chest, from Sa'id ibn Jubayr and from Abu 'Iyad. The manner is worth noticing along with the meaning. A question comes up about where a human being begins, and it is met with a hand and a word, neither coarse nor embarrassed. The teacher touches his own chest, and nothing more is said. A parent or teacher who has to explain such a verse to the young has a good pattern here.",
            "bn": "অন্যরা জবাব দিয়েছেন এক শব্দে। সাঈদ ইবন জুবাইর আর আবু ইয়াদ থেকে তাবারী আনেন আস-সদর, মানে বুক। অর্থের পাশাপাশি বলার ধরনটাও খেয়াল করার মতো। মানুষের শুরু কোথায়, এই প্রশ্নের জবাব এসেছে হাতের একটা ইশারায় আর একটা শব্দে। তাতে অশালীনতা নেই, জড়তাও নেই। শিক্ষক নিজের বুক ছুঁয়ে দেখালেন, এর বেশি কিছু বললেন না। ছোটদের এমন আয়াত বোঝাতে হলে মা-বাবা বা শিক্ষক এখানে ভালো একটা নমুনা পাবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Collarbones, Throat and Ribs",
          "bn": "কণ্ঠার হাড়, গলা আর পাঁজর"
        },
        "p": [
          {
            "en": "Within that region the reports move a little up or down. At-Tabari quotes Mujahid twice, once for what lies between the shoulders and the chest and once for what is below the collarbones. Al-Qurtubi adds two more from him, the chest and the collarbones themselves. From Sufyan at-Tabari has the upper part of the chest. Al-Baghawi reports an-nahr, the base of the throat, from Qatadah, and al-Qurtubi reports al-jid, the neck, from Sa'id ibn Jubayr.",
            "bn": "ওই একই অংশের ভেতরে বর্ণনাগুলো একটু উপরে-নিচে সরে। তাবারী মুজাহিদের কথা আনেন দুভাবে। একবার কাঁধ দুটি আর বুকের মাঝের অংশ, আরেকবার কণ্ঠার হাড়ের নিচের জায়গা। কুরতুবী তাঁর থেকে আরও দুটি কথা যোগ করেন: বুক, আর খোদ কণ্ঠার হাড়। সুফিয়ান থেকে তাবারী আনেন বুকের উপরের অংশ। কাতাদা থেকে বাগাভীর বর্ণনায় আছে আন-নাহর, গলার গোড়া। সাঈদ ইবন জুবাইর থেকে কুরতুবীর বর্ণনায় আছে আল-জীদ, মানে গলা।"
          },
          {
            "en": "Others speak of ribs. Al-Qurtubi relays from az-Zajjaj that the tara'ib are four ribs on the right of the chest and four on the left. Ibn Kathir has from Sa'id ibn Jubayr four ribs on this lower side, and at-Tabari lists separately a report from Sa'id that they are the ribs below the backbone. So the name of Sa'id ibn Jubayr stands beside the necklace, the chest, the neck and the ribs, depending on the book and the report. The commentators leave these side by side, and this article does the same.",
            "bn": "কেউ কেউ বলেন পাঁজরের হাড়ের কথা। কুরতুবী যাজ্জাজ থেকে জানান, তারাইব হলো বুকের ডান দিকের চারটি আর বাঁ দিকের চারটি পাঁজর। ইবন কাসীর সাঈদ ইবন জুবাইর থেকে আনেন এই নিচের দিকের চারটি পাঁজর। তাবারী সাঈদ থেকে আলাদা করে একটি বর্ণনা রাখেন: শিরদাঁড়ার নিচের পাঁজরগুলো। ফলে কিতাব আর বর্ণনা বদলালে সাঈদ ইবন জুবাইরের নাম পাওয়া যায় হারের জায়গা, বুক, গলা আর পাঁজর, সবগুলোর পাশেই। মুফাসসিররা এগুলো পাশাপাশি রেখেছেন, এ লেখাও তা-ই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings Beyond the Chest Bones",
          "bn": "বুকের হাড়ের বাইরে দুটি মত"
        },
        "p": [
          {
            "en": "Two explanations leave the bones of the chest behind. At-Tabari reports from ad-Dahhak that the tara'ib are the hands and the feet, and in another report the eyes, the hands and the feet. Through one of his chains from Ibn 'Abbas (RA) he has nearly the same: the extremities of a man, his hands, feet and eyes. So even the name of Ibn 'Abbas is attached to more than one meaning. A reader who meets 'Ibn 'Abbas said' in a short book does well to remember that it is one report among several.",
            "bn": "দুটি ব্যাখ্যা বুকের হাড় ছেড়ে অন্যদিকে যায়। দাহহাক থেকে তাবারী বর্ণনা করেন, তারাইব হলো দুই হাত আর দুই পা। আরেক বর্ণনায় আছে চোখ, হাত আর পা। ইবন আব্বাস (রাঃ) থেকে তাঁর একটি সনদেও প্রায় একই কথা আসে: পুরুষের শরীরের প্রান্তগুলো, তার হাত, পা আর চোখ। অর্থাৎ ইবন আব্বাসের নামের সঙ্গেও জুড়ে আছে একাধিক অর্থ। ছোট কোনো বইয়ে 'ইবন আব্বাস বলেছেন' পড়লে মনে রাখা ভালো, সেটা কয়েকটি বর্ণনার একটি।"
          },
          {
            "en": "The other comes with its distance marked. Ma'mar ibn Abi Habibah of Madinah says that it reached him, about these words, that this is 'usarat al-qalb, the pressing of the heart. He does not say from whom it reached him. At-Tabari records the report with that phrase, and Ibn Kathir keeps the phrase when he gives it. Neither drops the saying, and neither argues from it. They leave it on the page with its label, and a careful reader keeps the label on when passing it along.",
            "bn": "অন্যটি এসেছে দূরত্বের চিহ্ন গায়ে নিয়ে। মদীনার মা'মার ইবন আবী হাবীবাহ বলেন, এ আয়াতের ব্যাপারে তাঁর কাছে পৌঁছেছে যে এটা উসারাতুল কালব, হৃদয়ের নির্যাস। কার কাছ থেকে পৌঁছেছে, তা তিনি বলেন না। 'পৌঁছেছে' কথাটা তাবারী রেখে দেন, ইবন কাসীরও মতটা আনার সময় সেটা বাদ দেন না। দুজনের কেউ মতটা ফেলে দেননি, আবার তার উপর কোনো যুক্তিও দাঁড় করাননি। চিহ্নসহ রেখে দিয়েছেন। অন্যকে বলার সময় সতর্ক পাঠকও চিহ্নটা সঙ্গে রাখবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Settled by Speech and Poetry",
          "bn": "ফয়সালা আরবদের ভাষায়"
        },
        "p": [
          {
            "en": "After listing them all, at-Tabari judges. The correct view, for him, is that of those who said the place of the necklace on a woman, where it falls on her chest. The reason he gives is language: that is what is known in the speech of the Arabs, and their poems came with it. He then quotes two lines of verse in support, one of them by al-Muthaqqib al-'Abdi. He does not deny that the other explanations were given; he has just recorded them himself. He says which sense the word is known to carry.",
            "bn": "সব মত সাজিয়ে তাবারী নিজের রায় দেন। তাঁর কাছে সঠিক কথা তাঁদেরই, যাঁরা বলেছেন নারীর বুকের সেই জায়গা যেখানে হার এসে পড়ে। কারণ হিসেবে তিনি দেখান ভাষা: আরবদের কথায় এটাই পরিচিত, তাদের কবিতাতেও এভাবেই এসেছে। সমর্থনে তিনি দুটি কবিতার চরণ আনেন, তার একটি মুসাক্কিব আল-আবদীর। অন্য ব্যাখ্যাগুলো যে দেওয়া হয়েছে, তা তিনি অস্বীকার করেন না। সেগুলো তো একটু আগে তিনিই লিখেছেন। তিনি শুধু বলেন, শব্দটা কোন অর্থে পরিচিত।"
          },
          {
            "en": "Al-Qurtubi stands on the same ground and words the result a little more broadly: the well-known sense in the speech of the Arabs is the bones of the chest and the nahr. Among the lines he quotes is a threat to an enemy by Durayd ibn as-Simmah: 'If you turn away, we take you in your backs, and if you come forward, we take you in the tara'ib' (our translation). He adds no comment. The line sets backs and tara'ib opposite each other, behind and in front, and it uses the word of opponents in a fight.",
            "bn": "কুরতুবীও দাঁড়ান একই ভিত্তিতে, তবে কথাটা বলেন একটু চওড়া করে: আরবদের কথায় তারাইবের প্রসিদ্ধ অর্থ বুক আর নাহর-এর হাড়। তিনি যেসব চরণ আনেন, তার একটিতে আছে শত্রুকে দেওয়া হুমকি, দুরাইদ ইবনুস সিম্মাহর: 'তোমরা পিঠ ফেরালে আমরা তোমাদের ধরব পিঠে, আর সামনে এগোলে ধরব তারাইবে' (আমাদের অনুবাদ)। কুরতুবী কোনো মন্তব্য করেন না। চরণটা পিঠ আর তারাইবকে মুখোমুখি রাখে, একটা পেছনে, একটা সামনে। আর এখানে শব্দটা এসেছে লড়াইয়ের প্রতিপক্ষকে নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Back, Whose Chest",
          "bn": "কার পিঠ, কার বুক"
        },
        "p": [
          {
            "en": "The verse names two places and no owner. The reading these books carry most often is the man's back and the woman's chest. Ibn Kathir has it from Ibn 'Abbas (RA) by way of 'Ikrimah, and says that Sa'id ibn Jubayr, 'Ikrimah, Qatadah, as-Suddi and others said the same. Al-Baghawi and al-Muyassar give it as their own explanation. The reflection on 86:5 has already set this reading out, together with the remark in Ma'arif al-Qur'an that the two places may stand for front and back, so here it is only named.",
            "bn": "আয়াত দুটি জায়গার নাম বলে, কার তা বলে না। এই কিতাবগুলোতে সবচেয়ে বেশি যে ব্যাখ্যা পাওয়া যায়, তা হলো পুরুষের পিঠ আর নারীর বুক। ইবন কাসীর এটা আনেন ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে। তিনি জানান, সাঈদ ইবন জুবাইর, ইকরিমা, কাতাদা, সুদ্দী ও অন্যরাও একই কথা বলেছেন। বাগাভী ও মুয়াসসার এটাকেই নিজেদের ব্যাখ্যা হিসেবে দেন। ৮৬:৫ আয়াতের লেখায় এই ব্যাখ্যা তুলে ধরা হয়েছে। দুটি জায়গা দিয়ে শরীরের সামনে-পেছনে দুই দিকই বোঝানো হতে পারে, মাআরিফুল কুরআনের সেই কথাও সেখানে আছে। তাই এখানে শুধু নামটুকু নেওয়া হলো।"
          },
          {
            "en": "Al-Hasan gives both places to both parents: from the man's back and the man's chest, and from the woman's back and the woman's chest. Al-Qurtubi reports that from him. A third reading keeps both in the man. At-Tabari lists it as a view of its own, from Qatadah: between the man's back and his nahr. Ibn Kathir ends his comment with a like report from Qatadah, though he had counted him a few lines earlier among those who said the man and the woman. Qatadah's name, too, stands on two sides.",
            "bn": "হাসান দুটি জায়গাই দেন দুজনকে: পুরুষের পিঠ ও পুরুষের বুক থেকে, আর নারীর পিঠ ও নারীর বুক থেকে। কুরতুবী তাঁর এই কথা বর্ণনা করেন। তৃতীয় এক ব্যাখ্যায় দুটিই পুরুষের। তাবারী এটাকে আলাদা মত হিসেবে আনেন কাতাদা থেকে: পুরুষের পিঠ আর তার নাহর-এর মাঝখান থেকে। ইবন কাসীর তাঁর আলোচনা শেষ করেন কাতাদার প্রায় একই কথা দিয়ে। অথচ কয়েক লাইন আগে তিনি কাতাদাকে গুনেছিলেন তাঁদের মধ্যে, যাঁরা পুরুষ ও নারী দুজনের কথা বলেছেন। কাতাদার নামও তাই দুই দিকেই আছে।"
          },
          {
            "en": "The answer changes the grammar as well. Yakhruju, it comes out, does not say what comes out. Al-Qurtubi himself reads it as this water. But he also reports from al-Mahdawi that the pronoun follows the reading. Whoever takes both places to be the man's makes it the water that comes out; whoever takes the back to be the man's and the chest the woman's makes it the human being. On that second reading the verse is saying that a person comes from two people, a father and a mother.",
            "bn": "জবাব বদলালে ব্যাকরণও বদলায়। ইয়াখরুজু মানে বের হয়, কিন্তু কী বের হয় তা শব্দে বলা নেই। কুরতুবী নিজে ধরেন, এই পানি। আবার মাহদাভী থেকে তিনি জানান, সর্বনামটা কার দিকে ফিরবে তা নির্ভর করে ব্যাখ্যার উপর। যাঁরা দুটি জায়গাই পুরুষের ধরেন, তাঁদের মতে বের হয় পানি। যাঁরা পিঠ পুরুষের আর বুক নারীর ধরেন, তাঁদের মতে বের হয় মানুষ। এই দ্বিতীয় ব্যাখ্যায় আয়াতের কথা দাঁড়ায়, মানুষ আসে দুজনের কাছ থেকে, বাবা আর মা।"
          }
        ]
      },
      {
        "h": {
          "en": "Perhaps, and Allah Knows Best",
          "bn": "হয়তো, আর আল্লাহই ভালো জানেন"
        },
        "p": [
          {
            "en": "As-Sa'di treats the question as open and reasons through it. It may be, he writes, that the man's back and the woman's chest are meant. It may also be that both places are the man's, and perhaps this is the more fitting. He gives two grounds. Allah was describing a gushing water, and the water that is felt and seen to gush is the man's. And tara'ib is a word used of men too; had the woman been meant, he would expect a different word. Then he closes: and Allah knows best.",
            "bn": "সা'দী প্রশ্নটা খোলা রেখে যুক্তি সাজান। তিনি লেখেন, হতে পারে পুরুষের পিঠ আর নারীর বুক বোঝানো হয়েছে। আবার হতে পারে দুটি জায়গাই পুরুষের, আর হয়তো এটাই বেশি মানানসই। তাঁর যুক্তি দুটি। আল্লাহ বর্ণনা দিচ্ছিলেন সবেগে বের হওয়া পানির, আর যে পানির বেগ টের পাওয়া যায়, দেখা যায়, তা পুরুষের। তা ছাড়া তারাইব শব্দটা পুরুষের বেলাতেও ব্যবহৃত হয়। নারীকে বোঝানো হলে অন্য শব্দ আসত বলে তাঁর ধারণা। তারপর তিনি শেষ করেন: আর আল্লাহই ভালো জানেন।"
          },
          {
            "en": "This does not agree with at-Tabari, who hears in the same word the place of a woman's necklace. Both argue from how Arabic is used, and they come out in different places. This article chooses neither. What can be taken from both is the way they carry their opinions. At-Tabari records every view he has before naming his own. As-Sa'di writes 'it may be' and 'perhaps', so that his reader knows how sure he is, and no one need mistake his leaning for the verse itself.",
            "bn": "এ কথা তাবারীর সঙ্গে মেলে না। একই শব্দে তিনি পান নারীর হারের জায়গা। দুজনেই যুক্তি দেন আরবি ভাষার ব্যবহার থেকে, অথচ পৌঁছান দুই জায়গায়। এ লেখা কোনোটা বেছে নেয় না। তবে মত কীভাবে বহন করতে হয়, সেটা দুজনের কাছ থেকেই নেওয়া যায়। তাবারী নিজের মত বলার আগে তাঁর কাছে থাকা সব মত লিখে রাখেন। সা'দী লেখেন 'হতে পারে' আর 'হয়তো'। ফলে পাঠক জানেন তিনি কতটা নিশ্চিত, আর তাঁর ঝোঁককে আয়াতের কথা বলে ভুল করার দরকার পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Beginning We Did Not Witness",
          "bn": "যে শুরু আমরা দেখিনি"
        },
        "p": [
          {
            "en": "None of the commentaries read here quotes a hadith of the Prophet ﷺ under this verse, or gives an occasion of revelation. Al-Qurtubi only notes, in passing, that a report raised to the Prophet ﷺ stands earlier in his book, at the start of Al 'Imran. What these books hold is one word traced with patience, inside a passage that has a purpose. Al-Muyassar opens its comment on 86:5 to 86:8 with the person who denies being raised, and the passage answers that denial with an argument. It describes a claim and replies to it. It licenses nothing against any living person or community.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটি এ আয়াতের নিচে নবী ﷺ-এর কোনো হাদীস উদ্ধৃত করেনি, নাযিলের কোনো প্রেক্ষাপটও দেয়নি। কুরতুবী শুধু প্রসঙ্গক্রমে জানান, নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা তাঁর কিতাবে আগে এসেছে, আলে ইমরানের শুরুতে। এসব তাফসীরে আছে ধৈর্য ধরে খোঁজা একটি শব্দ, আর সেই শব্দ এসেছে এমন এক অংশে যার একটা উদ্দেশ্য আছে। মুয়াসসার ৮৬:৫ থেকে ৮৬:৮ আয়াতের ব্যাখ্যা শুরু করে পুনরুত্থান অস্বীকারকারী মানুষকে দিয়ে, আর আয়াতগুলো সেই অস্বীকারের জবাব দেয় যুক্তি দিয়ে। এখানে একটা দাবির বর্ণনা আছে, তার উত্তর আছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          },
          {
            "en": "Nobody remembers his own beginning. A person learns of it from others, and here he hears of it from the One who made him, who names the place in two nouns. A scholar who weighed those nouns with care could still write that Allah knows best, and lose nothing by it. A believer can hold the verse in the same way: certain that it is true, honest about how far his own knowledge reaches, and ready for 86:8, which says that He is able to bring him back.",
            "bn": "নিজের শুরু কারও মনে থাকে না। মানুষ তা জানে অন্যের মুখে। আর এখানে সে শুনছে তাঁর কাছ থেকে, যিনি তাকে বানিয়েছেন, যিনি দুটি শব্দে জায়গাটার নাম বলে দেন। যত্ন করে শব্দ দুটি মেপে দেখার পরও একজন আলিম লিখতে পেরেছেন, আল্লাহই ভালো জানেন। তাতে তাঁর কিছু কমেনি। মুমিনও আয়াতটাকে এভাবেই ধরে রাখতে পারে। এর সত্যতায় সে নিশ্চিত, নিজের জানা কতদূর সে ব্যাপারে সৎ, আর ৮৬:৮ শোনার জন্য তৈরি, যেখানে বলা হয়েছে, তিনি তাকে ফিরিয়ে আনতে সক্ষম।"
          }
        ]
      }
    ]
  },
  "86:8": {
    "sections": [
      {
        "h": {
          "en": "The One Who Can Bring Back",
          "bn": "যিনি ফিরিয়ে আনতে পারেন"
        },
        "p": [
          {
            "en": "Innahu 'ala raj'ihi la-qadir: indeed He is able to bring him back. Four Arabic words, and they arrive straight after man has been told, in 86:5 to 86:7, to look at what he was made from, a gushing fluid that comes out from between the backbone and the ribs. Ma'arif al-Qur'an glosses raj' simply as bringing back. Those verses have their own articles, and the reasoning from a first creation to a second is set out there. This article keeps to what the four words themselves have drawn from the commentators.",
            "bn": "ইন্নাহু 'আলা রাজ'ইহী লাকাদির: নিশ্চয়ই তিনি তাকে ফিরিয়ে আনতে সক্ষম। আরবিতে মাত্র চারটি শব্দ। এর ঠিক আগে ৮৬:৫ থেকে ৮৬:৭ আয়াতে মানুষকে বলা হয়েছে, সে যেন দেখে কী থেকে তাকে বানানো হয়েছে: সবেগে বের হওয়া পানি, যা আসে শিরদাঁড়া আর পাঁজরের মাঝখান থেকে। মাআরিফুল কুরআন রাজ' শব্দের অর্থ করে সোজাসুজি: ফিরিয়ে আনা। ওই আয়াতগুলোর আলাদা প্রবন্ধ আছে, প্রথম সৃষ্টি থেকে দ্বিতীয় সৃষ্টির যুক্তি সেখানেই খুলে বলা হয়েছে। এই প্রবন্ধ থাকবে শুধু এই চার শব্দ নিয়ে তাফসীরকারেরা যা বলেছেন তার মধ্যে।"
          },
          {
            "en": "At-Tabari opens with a paraphrase that holds the whole setting in one sentence. This One who created you, O people, from this gushing water, and made you a well-formed human being after you had been poured-out water, is able over raj'ihi, and there he keeps the verse's own word. The paraphrase leaves the pronoun as open as the verse does. Raj'ihi can mean his return or its return, and the suffix alone does not say which. Everything that follows in the commentaries grows out of that small letter and what it points back to.",
            "bn": "তাবারী শুরু করেন একটি বাক্যের ব্যাখ্যা দিয়ে, যাতে পুরো প্রেক্ষাপট ধরা আছে। হে মানুষ, যিনি তোমাদের এই সবেগে বের হওয়া পানি থেকে সৃষ্টি করেছেন, ঢেলে দেওয়া পানি থেকে তোমাদের পূর্ণাঙ্গ মানুষ বানিয়েছেন, তিনি রাজ'ইহীর উপর সক্ষম। শেষ শব্দটা তিনি আয়াত থেকেই হুবহু রেখে দেন। ফলে সর্বনামটা আয়াতের মতোই খোলা থাকে। রাজ'ইহী মানে তার ফিরে আসা, কিংবা সেটার ফিরে আসা। শুধু শব্দের শেষের অক্ষরটা দেখে বলা যায় না কোনটা। তাফসীরগুলোতে এর পরে যা আসে, সবই এই ছোট্ট অক্ষর আর সেটা কার দিকে ইঙ্গিত করে, সেই প্রশ্ন থেকে বেরিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Pronoun, Two Directions",
          "bn": "এক সর্বনাম, দুই দিক"
        },
        "p": [
          {
            "en": "At-Tabari says it outright: the people of interpretation differed over the ha' in 'ala raj'ihi, over what it refers back to. Some said it refers to the water, and the meaning is that Allah is able to send the nutfa, the drop, back to the place it came out from. Others took the pronoun to refer to the human being, and among these he lists three separate meanings. So the dispute is not one quarrel but a branching: first over the referent, then, on each side, over what bringing back means.",
            "bn": "তাবারী খোলাখুলি বলেন, 'আলা রাজ'ইহী কথাটার 'হা' অক্ষরটি কার দিকে ফিরেছে, তা নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ হয়েছে। একদল বলেছেন, এটি পানির দিকে ফিরেছে। তখন অর্থ দাঁড়ায়, নুতফা বা বীর্যের ফোঁটা যেখান থেকে বেরিয়েছে, আল্লাহ তা সেখানে ফেরত পাঠাতে সক্ষম। আরেক দল সর্বনামটিকে মানুষের দিকে ফিরিয়েছেন, আর তাঁদের মধ্যেও তাবারী তিনটি আলাদা অর্থ উল্লেখ করেন। তাই এখানে বিরোধ একটা নয়, ডালপালা ছড়ানো। প্রথমে প্রশ্ন, সর্বনামটা কার। তারপর দুই পক্ষেই প্রশ্ন, ফিরিয়ে আনা বলতে ঠিক কী বোঝায়।"
          },
          {
            "en": "The other commentators consulted keep much the same map. Al-Qurtubi and al-Baghawi list the readings name by name, with little comment of their own until the end. Ibn Kathir, in the Arabic, reduces them to two sayings: the water returned to the place it came from, and the man returned and raised to the next abode. As-Sa'di states the raising first and then mentions the water reading in order to set it aside. The sections below go through the sides in turn, keeping each name with the source that gives it.",
            "bn": "অন্য যে তাফসীরগুলো দেখা হয়েছে, সেগুলোতেও মানচিত্রটা মোটামুটি একই। কুরতুবী আর বাগাভী একেকটি মত তার বক্তার নাম ধরে তালিকা করেন, শেষের আগে নিজেরা বিশেষ কিছু বলেন না। আরবি ইবন কাসীর সবগুলোকে দুটি মতে গুছিয়ে আনেন। এক, পানিকে তার বেরিয়ে আসার জায়গায় ফিরিয়ে দেওয়া। দুই, মানুষকে ফিরিয়ে এনে আখিরাতের জগতে পুনরুত্থিত করা। সা'দী আগে পুনরুত্থানের অর্থটা বলেন, তারপর পানির ব্যাখ্যাটা উল্লেখ করেন সেটাকে সরিয়ে রাখার জন্য। নিচের অংশগুলোতে একে একে প্রতিটি পক্ষ আসবে, আর প্রতিটি নাম থাকবে যে কিতাব তা জানিয়েছে তার সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent Back Where It Came From",
          "bn": "যেখান থেকে এসেছিল, সেখানেই"
        },
        "p": [
          {
            "en": "The first side reads the pronoun as the water. At-Tabari gives Mujahid's view through several chains, and the wording barely moves between them: able to return the water into the ihlil, the passage it leaves by; to return the nutfa into the ihlil; simply, in the ihlil; returning it into the ihlil. Al-Baghawi has Mujahid on the nutfa returned into the ihlil. Al-Qurtubi gives the same return of the water into the ihlil and names two authorities for it, Mujahid and ad-Dahhak.",
            "bn": "প্রথম পক্ষ সর্বনামটিকে পানির দিকে ফেরান। তাবারী মুজাহিদের মত কয়েকটি সনদে বর্ণনা করেন, আর সনদ বদলালেও কথা প্রায় বদলায় না। পানিকে ইহলীলে, অর্থাৎ যে পথ দিয়ে তা বের হয় সেখানে, ফিরিয়ে দিতে তিনি সক্ষম। নুতফাকে ইহলীলে ফিরিয়ে দেওয়া। কোথাও শুধু: ইহলীলে। কোথাও: তাকে ইহলীলে ফিরিয়ে দেওয়া। বাগাভীও মুজাহিদ থেকে নুতফাকে ইহলীলে ফেরানোর কথা আনেন। কুরতুবী পানিকে ইহলীলে ফেরানোর একই ব্যাখ্যা দেন, আর এর পেছনে দুজনের নাম বলেন: মুজাহিদ ও দাহহাক।"
          },
          {
            "en": "'Ikrima places the return further back. In at-Tabari's two reports from him, Allah is able to return it into his sulb, his backbone, and, more briefly, to the sulb. Al-Baghawi spells it out: returning the water into the backbone it came out from. Al-Qurtubi reports this second meaning from Mujahid and ad-Dahhak as well, and adds that 'Ikrima said it. Ibn Kathir folds both into one saying, the gushing water returned to the resting place it came out from, and credits it to Mujahid, 'Ikrima and others.",
            "bn": "ইকরিমা ফেরার জায়গাটা আরও পেছনে নিয়ে যান। তাবারী তাঁর থেকে দুটি বর্ণনা আনেন। একটিতে আছে, আল্লাহ তাকে তার সুলব, মানে শিরদাঁড়ায় ফিরিয়ে দিতে সক্ষম। অন্যটি আরও ছোট: সুলবে। বাগাভী কথাটা খুলে বলেন: পানি যে শিরদাঁড়া থেকে বেরিয়েছে, সেখানেই তাকে ফিরিয়ে দেওয়া। কুরতুবী এই দ্বিতীয় অর্থটাও মুজাহিদ ও দাহহাক থেকে বর্ণনা করেন, এবং জানান যে ইকরিমাও এটা বলেছেন। ইবন কাসীর দুটোকে একটি মতে মিলিয়ে দেন: সবেগে বের হওয়া পানিকে তার উৎসস্থলে ফিরিয়ে দেওয়া। মতটি তিনি মুজাহিদ, ইকরিমা ও আরও কয়েকজনের নামে বলেন।"
          },
          {
            "en": "Ibn Zayd's reading differs in kind. For him the power is to hold the water back. At-Tabari reports him: able over the return of that water so that it does not come out; as He was able to create from it what He created, He is able to return it. Al-Baghawi and al-Qurtubi both give his withholding of the water so that it does not come out. As-Sa'di mentions the water reading under the words it has been said, and the water he names is the poured water returned into the sulb.",
            "bn": "ইবন যায়দের ব্যাখ্যা ধরনেই আলাদা। তাঁর কাছে ক্ষমতাটা হলো পানিকে আটকে রাখার। তাবারী তাঁর কথা আনেন এভাবে: সেই পানিকে ফিরিয়ে রাখতে তিনি সক্ষম, যাতে তা বের না হয়। যিনি সেই পানি থেকে যা সৃষ্টি করার করতে পেরেছেন, তিনি তাকে ফিরিয়ে রাখতেও পারেন। বাগাভী আর কুরতুবী দুজনেই ইবন যায়দের এই আটকে রাখার ব্যাখ্যা দেন, যাতে পানি বের না হয়। সা'দী পানির ব্যাখ্যাটা আনেন 'বলা হয়েছে' কথাটি দিয়ে। তাঁর উল্লেখ করা অর্থ হলো, ঢেলে দেওয়া পানিকে সুলবে ফিরিয়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Backwards Through a Lifetime",
          "bn": "জীবনের পথ উল্টো দিকে"
        },
        "p": [
          {
            "en": "The second side reads the pronoun as the man, and its first two meanings stay close to the verses before. At-Tabari reports ad-Dahhak saying that, if He wills, He returns him as He created him, from water. Al-Baghawi and al-Qurtubi give the same from ad-Dahhak: returning the man to water, as he was. Then comes a fuller report. At-Tabari has it from Muqatil ibn Hayyan, who heard ad-Dahhak: if He wills, He returns him from old age to youth, from youth to childhood, and from childhood to the nutfa.",
            "bn": "দ্বিতীয় পক্ষ সর্বনামটিকে মানুষের দিকে ফেরান, আর তাঁদের প্রথম দুটি অর্থ আগের আয়াতগুলোর খুব কাছাকাছি থাকে। তাবারী দাহহাক থেকে বর্ণনা করেন: তিনি চাইলে তাকে আবার পানিতে ফিরিয়ে দেন, যেভাবে পানি থেকে তাকে সৃষ্টি করেছিলেন। বাগাভী আর কুরতুবীও দাহহাক থেকে একই কথা আনেন: মানুষকে আগের মতো পানিতে ফিরিয়ে দেওয়া। এরপর আরও বিস্তারিত এক বর্ণনা। তাবারী সেটা আনেন মুকাতিল ইবন হাইয়ানের সূত্রে, যিনি দাহহাককে বলতে শুনেছেন: তিনি চাইলে তাকে বার্ধক্য থেকে যৌবনে, যৌবন থেকে শৈশবে, আর শৈশব থেকে নুতফায় ফিরিয়ে দেন।"
          },
          {
            "en": "At-Tabari draws the consequence himself: on this interpretation the ha' in 'ala raj'ihi refers to the man. Al-Baghawi gives the same sequence, old age to youth, youth to childhood, childhood to the nutfa, but under Muqatil ibn Hayyan's own name. Al-Qurtubi has the report from ad-Dahhak in another shape, from old age to youth and from youth to old age, and says that this is how al-Mahdawi has it. In al-Mawardi and ath-Tha'labi, he adds, the sequence runs on to childhood and from childhood to the nutfa.",
            "bn": "তাবারী নিজেই ফলটা টেনে বলেন: এই ব্যাখ্যায় 'আলা রাজ'ইহীর 'হা' মানুষের দিকে ফিরেছে। বাগাভী একই ধারা দেন, বার্ধক্য থেকে যৌবন, যৌবন থেকে শৈশব, শৈশব থেকে নুতফা। তবে তিনি কথাটা মুকাতিল ইবন হাইয়ানের নিজের নামে আনেন। কুরতুবী দাহহাকের বর্ণনাটা দেন অন্য চেহারায়: বার্ধক্য থেকে যৌবনে, আর যৌবন থেকে বার্ধক্যে। তিনি জানান, মাহদাভীর কিতাবে কথাটা এভাবেই আছে। আর মাওয়ার্দী ও সা'লাবীর কিতাবে, তাঁর ভাষায়, ধারাটা এগিয়ে যায় শৈশব পর্যন্ত, তারপর শৈশব থেকে নুতফা পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Alive Again After Death",
          "bn": "মৃত্যুর পর আবার জীবিত"
        },
        "p": [
          {
            "en": "The third meaning on the human side is what most readers hear first. At-Tabari introduces it as the view of others among those who held the pronoun to be the man's: He is able to give him life after his death. His report is from Qatada: Allah is able to raise him and bring him back. Al-Qurtubi gives the return of man after death from Ibn 'Abbas, Qatada, al-Hasan and 'Ikrima, the last named again after his reading of the backbone, and adds that this is at-Tabari's choice.",
            "bn": "মানুষের পক্ষে তৃতীয় অর্থটাই বেশির ভাগ পাঠকের মনে প্রথমে আসে। তাবারী এটাকে আনেন সর্বনামকে মানুষের দিকে ফেরানো লোকদের মধ্যে আরেক দলের মত হিসেবে: মৃত্যুর পর তাকে জীবিত করতে তিনি সক্ষম। এর পক্ষে তিনি কাতাদার বর্ণনা আনেন: আল্লাহ তাকে পুনরুত্থিত করতে ও ফিরিয়ে আনতে সক্ষম। কুরতুবী মৃত্যুর পর মানুষকে ফিরিয়ে আনার অর্থটা দেন ইবন আব্বাস (রাঃ), কাতাদা, হাসান ও ইকরিমা থেকে। শিরদাঁড়ার ব্যাখ্যার পর ইকরিমার নাম এখানে আবার আসে। কুরতুবী সঙ্গে জানিয়ে দেন, তাবারী এই মতটাই বেছে নিয়েছেন।"
          },
          {
            "en": "The shorter commentaries read the verse this way without setting out alternatives. The Muyassar, whose gloss is quoted in the article on 86:5, has return to life after death. Ma'arif al-Qur'an says that Allah, who created man from a drop of seminal fluid, is well able to bring him back to life after death, a fortiori, and the abridged English of Ibn Kathir gives only this reading. As-Sa'di: He who brought man into being from gushing water is able to return him in the Hereafter, bringing him back for the raising, the gathering and the recompense.",
            "bn": "ছোট তাফসীরগুলো বিকল্প মত না সাজিয়ে আয়াতটা এভাবেই পড়ে। মুয়াসসার, যার ব্যাখ্যা ৮৬:৫ আয়াতের প্রবন্ধে উদ্ধৃত হয়েছে, এখানে মৃত্যুর পর জীবনে ফিরিয়ে আনার অর্থ নেয়। মাআরিফুল কুরআন বলে, যে আল্লাহ মানুষকে বীর্যের এক ফোঁটা থেকে বানিয়েছেন, মৃত্যুর পর তাকে আবার জীবিত করা তাঁর পক্ষে আরও সহজে সম্ভব। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও শুধু এই অর্থটাই আছে। সা'দীর কথায়, যিনি সবেগে বের হওয়া পানি থেকে মানুষকে অস্তিত্বে এনেছেন, তিনি আখিরাতে তাকে ফিরিয়ে আনতে সক্ষম, পুনরুত্থান, সমাবেশ আর প্রতিদানের জন্য।"
          },
          {
            "en": "Al-Qurtubi records one more possibility and marks it as one. Al-Mawardi, he writes, said that it may mean Allah is able to return him to this world after raising him in the Hereafter, because the disbelievers will ask Allah there for that return. The word is yuhtamal, it is possible, and no earlier authority is named for it. On this reading the verse points to a return the disbelievers will ask for, where the Muyassar speaks of man as one who denies the raising.",
            "bn": "কুরতুবী আরও একটি সম্ভাবনার কথা লেখেন, আর সেটাকে সম্ভাবনা বলেই চিহ্নিত করেন। তাঁর বর্ণনায় মাওয়ার্দী বলেছেন, এর অর্থ এমনও হতে পারে যে আখিরাতে পুনরুত্থানের পর আল্লাহ তাকে দুনিয়ায় ফিরিয়ে দিতে সক্ষম। কারণ কাফেররা সেখানে আল্লাহর কাছে এই ফিরে যাওয়াই চাইবে। শব্দটা 'ইউহতামাল', অর্থাৎ সম্ভব, আর এর পক্ষে আগের কোনো আলিমের নাম বলা হয়নি। এই ব্যাখ্যায় আয়াতটি ইঙ্গিত করে এমন এক ফেরার দিকে, যা কাফেররা নিজেরাই চাইবে। অথচ মুয়াসসার এখানকার মানুষকে বর্ণনা করে পুনরুত্থান অস্বীকারকারী হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Next Verse Decides",
          "bn": "পরের আয়াতই মীমাংসা করে"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the question open. The most correct of the sayings, he writes, is that Allah is able to return the man created from gushing water, alive after his death, in the form he had before it. His reason is the verse that follows: yawma tubla s-sara'ir, the Day when secrets are tested. Placing a piece of news about the Resurrection straight after 86:8, he argues, shows that what comes before it belongs to the Resurrection too.",
            "bn": "তাবারী প্রশ্নটা ঝুলিয়ে রাখেন না। তাঁর মতে সবচেয়ে সঠিক কথা হলো, সবেগে বের হওয়া পানি থেকে সৃষ্ট মানুষকে মৃত্যুর পর আল্লাহ জীবিত করে ফিরিয়ে আনতে সক্ষম, মৃত্যুর আগে সে যেমন ছিল তেমন চেহারায়। কারণ হিসেবে তিনি দেখান পরের আয়াতটি: ইয়াওমা তুবলাস সারাইর, যেদিন গোপন বিষয় যাচাই করা হবে। তাঁর যুক্তি, ৮৬:৮ আয়াতের ঠিক পরেই কিয়ামতের একটি খবর বসানো হয়েছে। এ থেকে বোঝা যায়, আগের কথাটাও কিয়ামতেরই।"
          },
          {
            "en": "He then reads the two verses as one sentence. The Day, he says, is a description of the raj', because the meaning is: He is able to return him on the Day secrets are tested. Al-Baghawi, after listing the views and closing with Qatada's, calls that one the most fitting of the sayings, for the same reason, the Day of tested secrets. Al-Qurtubi relays ath-Tha'labi calling it the strongest, again because of yawma tubla s-sara'ir, and Ibn Kathir notes that Ibn Jarir chose it.",
            "bn": "এরপর তিনি দুই আয়াতকে একটি বাক্য হিসেবে পড়েন। তাঁর ভাষায়, 'দিন' শব্দটি রাজ'-এর বিবরণ। কারণ অর্থ দাঁড়ায়: যেদিন গোপন বিষয় যাচাই হবে, সেদিন তাকে ফিরিয়ে আনতে তিনি সক্ষম। বাগাভী সব মত সাজিয়ে শেষে কাতাদার মতটি আনেন, তারপর বলেন এটিই সবচেয়ে উপযুক্ত ব্যাখ্যা। কারণ একই, গোপন বিষয় যাচাইয়ের দিনটি। কুরতুবী সা'লাবীর কথা বর্ণনা করেন যে এটিই সবচেয়ে শক্ত মত, সেও ইয়াওমা তুবলাস সারাইরের কারণে। আর ইবন কাসীর জানান, ইবন জারীর এ মতটাই গ্রহণ করেছেন।"
          },
          {
            "en": "As-Sa'di weighs the other side with care. The reading that Allah is able to return the poured water into the backbone, he says, is not what the verse means, even if its meaning is sound. A sense can be true and still not be this verse's sense. The two verses after ours are only named here. In 86:9 the Day is one on which secrets are tested; 86:10 says that man will then have no power and no helper. None of the commentaries consulted attaches a hadith of the Prophet ﷺ to 86:8, and none is used here.",
            "bn": "সা'দী অন্য পক্ষকে মাপেন যত্ন করে। তাঁর কথা, আল্লাহ ঢেলে দেওয়া পানিকে শিরদাঁড়ায় ফিরিয়ে দিতে সক্ষম, এই অর্থ নিজে সঠিক হলেও আয়াতের উদ্দেশ্য সেটা নয়। একটা অর্থ সত্য হতে পারে, তবু এই আয়াতের অর্থ না-ও হতে পারে। পরের দুই আয়াতের এখানে শুধু নাম আসবে। ৮৬:৯ আয়াতে সেই দিনের কথা, যেদিন গোপন বিষয় যাচাই হবে। ৮৬:১০ বলে, তখন মানুষের নিজের কোনো শক্তি থাকবে না, কোনো সাহায্যকারীও থাকবে না। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই ৮৬:৮ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, তাই এখানেও কোনো হাদীস নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Name in Two Columns",
          "bn": "দাহহাকের নাম দুই পক্ষে"
        },
        "p": [
          {
            "en": "One name in this dispute needs care. Ibn Kathir puts ad-Dahhak on the side of the raising: the man returned, brought back and raised to the next abode, a saying, he writes, that ad-Dahhak held and Ibn Jarir chose. Yet the reports from ad-Dahhak in at-Tabari's own commentary say something else, a return to water as he was created and a return from old age back to youth. The view at-Tabari chooses, he supports with Qatada's words, not ad-Dahhak's.",
            "bn": "এই বিতর্কে একটি নাম নিয়ে সাবধান থাকা দরকার। ইবন কাসীর দাহহাককে রাখেন পুনরুত্থানের পক্ষে: মানুষকে ফিরিয়ে এনে আখিরাতের জগতে পুনরুত্থিত করা। তাঁর ভাষায়, এ মত দাহহাকের, আর ইবন জারীর এটাই বেছে নিয়েছেন। অথচ তাবারীর নিজের তাফসীরে দাহহাক থেকে যে বর্ণনাগুলো আছে, সেগুলো অন্য কথা বলে। একটিতে মানুষকে আগের মতো পানিতে ফিরিয়ে দেওয়া, অন্যটিতে বার্ধক্য থেকে যৌবনে ফিরিয়ে নেওয়া। আর তাবারী যে মতটি বেছে নেন, তার পক্ষে তিনি কাতাদার কথা আনেন, দাহহাকের নয়।"
          },
          {
            "en": "Al-Qurtubi widens the spread. He gives ad-Dahhak with Mujahid on the water returned into the ihlil, and on the water returned into the backbone, and then, from him again, the return to water and the return through the ages of life. 'Ikrima too appears on both sides in al-Qurtubi, for the backbone and for life after death. These are the sources as they stand. This article reports each attribution from the book that makes it and does not try to settle which report about ad-Dahhak is the earlier or the better.",
            "bn": "কুরতুবীতে ছবিটা আরও ছড়িয়ে যায়। তিনি দাহহাককে মুজাহিদের সঙ্গে রাখেন পানিকে ইহলীলে ফেরানোর মতে, আবার শিরদাঁড়ায় ফেরানোর মতেও। তারপর তাঁর থেকেই আনেন মানুষকে পানিতে ফিরিয়ে দেওয়া আর জীবনের বয়সগুলোর মধ্য দিয়ে ফিরিয়ে নেওয়ার কথা। কুরতুবীতে ইকরিমাও দুই পক্ষে আছেন, শিরদাঁড়ার মতে আর মৃত্যুর পর জীবনের মতে। উৎসগুলো যেমন আছে, তেমনই রাখা হলো। এই প্রবন্ধ প্রতিটি মত সেই কিতাবের নামেই বলে, যে কিতাব তা জানিয়েছে। দাহহাকের কোন বর্ণনাটা আগের বা বেশি নির্ভরযোগ্য, তার মীমাংসা করতে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Secrets Fit to Be Tested",
          "bn": "যাচাইয়ের যোগ্য গোপন কথা"
        },
        "p": [
          {
            "en": "Read with the commentators, the verse widens rather than narrows. On every reading its subject is Allah's power over what man is made of and what man becomes: the drop held back or sent back, a life run backwards to its beginning, a body raised after death. At-Tabari's choice ties that power to a Day, and the Day to secrets. The surah's call to look at a fluid ends, on his reading, with the person who came from that fluid standing to have his hidden self examined.",
            "bn": "তাফসীরকারদের সঙ্গে পড়লে আয়াতটি সংকীর্ণ হয় না, বরং আরও প্রশস্ত হয়। যে ব্যাখ্যাই ধরা হোক, বিষয় একটাই: মানুষ যা দিয়ে তৈরি আর মানুষ যা হয়ে ওঠে, তার উপর আল্লাহর ক্ষমতা। ফোঁটাটিকে আটকে রাখা বা ফিরিয়ে দেওয়া, একটা জীবনকে উল্টো পথে তার শুরুতে নিয়ে যাওয়া, মৃত্যুর পর দেহকে আবার ওঠানো। তাবারীর বেছে নেওয়া মত এই ক্ষমতাকে একটি দিনের সঙ্গে বাঁধে, আর সেই দিনকে বাঁধে গোপন বিষয়ের সঙ্গে। তাঁর পাঠে, এক ফোঁটা পানির দিকে তাকানোর ডাক শেষ হয় সেই পানি থেকে আসা মানুষটির ভেতরের সবকিছু যাচাইয়ে।"
          },
          {
            "en": "That gives the reader something to do now. Ma'arif al-Qur'an, on 86:9, counts among the secrets a person's beliefs, thoughts, motives and intentions, and deeds done where no one saw. Belief in the return is then more than an answer to a doubter; it shapes how a person lives with what is hidden. To prepare is to make those private things into what you would not mind having tested: an intention kept sincere, a debt repaid, a wrong put right while there is still time to put it right.",
            "bn": "এ থেকে পাঠকের জন্য এখনই করার মতো কাজ বেরিয়ে আসে। মাআরিফুল কুরআন ৮৬:৯ আয়াতের আলোচনায় গোপন বিষয়ের মধ্যে গণ্য করে মানুষের আকীদা, চিন্তা, উদ্দেশ্য আর নিয়ত, আর সেই আমলও যা কেউ দেখেনি। তাহলে ফিরে আসায় বিশ্বাস শুধু সংশয়ীকে দেওয়া জবাব নয়। ভেতরের লুকানো জিনিসগুলো নিয়ে কীভাবে বাঁচব, তাও এটাই ঠিক করে দেয়। প্রস্তুতি মানে সেই একান্ত বিষয়গুলোকে এমন করে তোলা, যা যাচাই হলেও আপত্তি থাকবে না। নিয়তটা খাঁটি রাখা, ঋণটা শোধ করা, আর সময় থাকতেই কোনো অন্যায়ের প্রতিকার করে নেওয়া।"
          }
        ]
      }
    ]
  },
  "86:9": {
    "sections": [
      {
        "h": {
          "en": "Three Words for a Day",
          "bn": "তিন শব্দে একটি দিন"
        },
        "p": [
          {
            "en": "Yawma tubla s-sara'ir: the Day the secrets are put to the test. The verse is only three Arabic words, and it comes straight after 86:8, where Allah is able to bring man back. Ma'arif al-Qur'an takes the words singly: tubla literally means to test or examine, and sara'ir means secrets. Al-Baghawi says plainly which day is meant, the Day of Resurrection. How at-Tabari used this verse to choose among the meanings given for 86:8 is told in the reflection on that verse.",
            "bn": "ইয়াওমা তুবলাস সারাইর: যেদিন গোপন বিষয়গুলো যাচাই হবে। আয়াতটিতে মাত্র তিনটি আরবি শব্দ। ঠিক আগের আয়াত, ৮৬:৮, বলেছে আল্লাহ মানুষকে ফিরিয়ে আনতে সক্ষম। মাআরিফুল কুরআন শব্দ দুটির অর্থ আলাদা করে দেয়: তুবলা মানে পরীক্ষা বা যাচাই করা, আর সারাইর মানে গোপন বিষয়। কোন দিনের কথা, বাগাভী তা সোজাসুজি বলে দেন: কিয়ামতের দিন। ৮৬:৮ আয়াতের নানা অর্থের মধ্য থেকে একটি বেছে নিতে তাবারী এ আয়াতকে কীভাবে কাজে লাগিয়েছেন, সে কথা ওই আয়াতের আলোচনায় আছে।"
          },
          {
            "en": "Al-Qurtubi begins with a question of grammar that touches the meaning: what does the word yawma, on the Day, hang upon? For those who read 86:8 as the raising of man, he says, it hangs on la-qadir, able: He is able to do it on that Day. For the other readings, such as the drop of fluid being sent back, a hidden verb has to be supplied, because those readings speak of something in this world. So on the first view our three words complete the sentence before them, and on the others they lean on a verb left unsaid.",
            "bn": "কুরতুবী শুরু করেন ব্যাকরণের এমন এক প্রশ্ন দিয়ে, যা অর্থকেও ছুঁয়ে যায়: ইয়াওমা, অর্থাৎ 'যেদিন', শব্দটি কার সঙ্গে জুড়ে আছে? যাঁরা ৮৬:৮ আয়াতে মানুষের পুনরুত্থান বোঝেন, তাঁদের মতে এটি জুড়ে আছে লাকাদির, অর্থাৎ 'সক্ষম' শব্দের সঙ্গে: সেদিন তিনি তা করতে সক্ষম। অন্য অর্থগুলোতে, যেমন পানির ফোঁটাকে ফিরিয়ে দেওয়া, একটি উহ্য ক্রিয়া ধরে নিতে হয়। কারণ সেসব অর্থ দুনিয়ার ব্যাপার নিয়ে। তাহলে প্রথম মতে আমাদের তিনটি শব্দ আগের বাক্যকে পূর্ণ করে, আর অন্য মতগুলোতে ভর দেয় না-বলা এক ক্রিয়ার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Tested, Known, or Brought Out",
          "bn": "যাচাই, চেনা, নাকি প্রকাশ"
        },
        "p": [
          {
            "en": "What is done to the secrets? The first answer is that they are tested. At-Tabari explains tubla as tukhtabar, they are tried, and carries the same single word from Sufyan; from Qatada he has that these secrets will be tested. Al-Baghawi gives that sense from Qatada and Muqatil, al-Qurtubi opens with two verbs for it, tumtahan and tukhtabar, and as-Sa'di has it too. The Muyassar adds what such a test is for: the sound among the secrets is told apart from the corrupt.",
            "bn": "গোপন বিষয়গুলো নিয়ে কী করা হবে? প্রথম জবাব: সেগুলো যাচাই করা হবে। তাবারী তুবলা শব্দের অর্থ করেন তুখতাবার, পরীক্ষা করা হবে। সুফিয়ান থেকেও তিনি এই একটি শব্দই আনেন। আর কাতাদা থেকে আনেন, এসব গোপন বিষয়ের পরীক্ষা হবে। বাগাভী এ অর্থ আনেন কাতাদা ও মুকাতিল থেকে। কুরতুবী শুরুতেই এর জন্য দুটি ক্রিয়া দেন, তুমতাহান ও তুখতাবার। সা'দীও একই কথা বলেন। এমন পরীক্ষার উদ্দেশ্য কী, মুয়াসসার সেটুকু যোগ করে: গোপন বিষয়ের মধ্যে ভালোটা মন্দ থেকে আলাদা হয়ে যাবে।"
          },
          {
            "en": "Al-Qurtubi then listens to the poets. In one line of verse, I test you and you test me, he explains, means I know you and you know me, so testing shades into knowing. In a line by Abu al-Ghul at-Tuhawi about the courage of fighters, he records two forms of the verb, one from testing, the other meaning that these men do not weaken however often war returns. The second belongs to the poem, and he does not offer it for our verse.",
            "bn": "এরপর কুরতুবী কান পাতেন কবিদের কথায়। এক কবিতায় আছে, আমি তোমাকে পরখ করি, তুমি আমাকে। কুরতুবীর ব্যাখ্যা: আমি তোমাকে চিনি, তুমি আমাকে চেনো। এভাবে যাচাই গিয়ে মেশে চেনার সঙ্গে। যোদ্ধাদের সাহস নিয়ে আবুল গুল তুহাবীর একটি লাইনে তিনি ক্রিয়াটির দুটি রূপের কথা জানান। একটিতে পরীক্ষার অর্থ, অন্যটিতে অর্থ হলো, যুদ্ধ বারবার ফিরে এলেও এরা দুর্বল হয় না। দ্বিতীয় রূপটি কবিতার, আমাদের আয়াতের জন্য তিনি তা পেশ করেননি।"
          },
          {
            "en": "The second answer is that the secrets are brought out. Al-Qurtubi gives it under the words it was said: what they conceal comes out and appears. Al-Baghawi writes that hidden things appear, and Ibn Kathir that the secrets become visible and plain, so that what was secret is public and what was covered is widely known. These glosses need not be rivals. At-Tabari joins them in a single sentence, the secrets are tested and so what was hidden appears, and Ma'arif al-Qur'an has them tested, examined and laid bare.",
            "bn": "দ্বিতীয় জবাব: গোপন বিষয়গুলো বের করে আনা হবে। কুরতুবী 'বলা হয়েছে' বলে এটি আনেন: সেগুলোর ভেতরে যা লুকানো, তা বেরিয়ে এসে প্রকাশ পাবে। বাগাভী লেখেন, লুকানো জিনিস প্রকাশ পাবে। ইবন কাসীর লেখেন, গোপন বিষয় সামনে এসে স্পষ্ট হয়ে যাবে। তখন যা গোপন ছিল তা প্রকাশ্য, যা ঢাকা ছিল তা সবার জানা। এই অর্থগুলোকে পরস্পরের বিরোধী ধরার দরকার নেই। তাবারী এক বাক্যেই দুটিকে মিলিয়ে দেন: গোপন বিষয় যাচাই হবে, ফলে যা লুকানো ছিল তা প্রকাশ পাবে। মাআরিফুল কুরআনেও আছে যাচাই, পরীক্ষা আর উন্মোচন, তিনটিই।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship Nobody Can Check",
          "bn": "যে ইবাদতের সাক্ষী নেই"
        },
        "p": [
          {
            "en": "Which secrets? At-Tabari's answer is narrower than many readers expect. What comes to light on that Day, he writes, is what was hidden in this world from people's eyes of the duties Allah had laid on a person and charged him to carry out. His witness is 'Ata' ibn Abi Rabah, who named three: fasting, prayer, and the full washing after janaba, the state that requires it. If a person wished, 'Ata' said, he could say I have fasted when he had not, I have prayed when he had not, I have washed when he had not.",
            "bn": "কোন গোপন বিষয়? তাবারীর জবাব অনেক পাঠকের ধারণার চেয়ে সীমিত। তিনি লেখেন, আল্লাহ মানুষের উপর যেসব ফরজ চাপিয়েছেন, যার দায়িত্ব দিয়েছেন, তার যতটুকু দুনিয়ায় মানুষের চোখের আড়ালে ছিল, সেদিন সেটাই প্রকাশ পাবে। এর পক্ষে তিনি আনেন আতা ইবন আবী রাবাহের কথা। আতা তিনটি জিনিসের নাম নেন: রোজা, নামায আর জানাবাতের গোসল, অর্থাৎ নাপাকি থেকে পবিত্র হওয়ার ফরজ গোসল। তিনি বলেন, মানুষ চাইলে বলতে পারে রোজা রেখেছি, অথচ রাখেনি। বলতে পারে নামায পড়েছি, অথচ পড়েনি। বলতে পারে গোসল করেছি, অথচ করেনি।"
          },
          {
            "en": "Al-Baghawi has 'Ata' again, with a phrase that explains the choice. These acts are sara'ir bayna Allahi ta'ala wa bayna al-'abd, secrets between Allah and the servant, and they are tested until it is clear who carried them out and who let them go to waste. Other people have only the person's word for them. What makes the act a secret, on this view, is not that it is shameful but that it is private.",
            "bn": "বাগাভীও আতার কথা আনেন, আর সেখানে এমন এক কথা আছে যাতে বোঝা যায় কেন এই কাজগুলোই। এগুলো সারাইরু বাইনাল্লাহি তাআলা ওয়া বাইনাল আবদ, আল্লাহ আর বান্দার মাঝের গোপন বিষয়। এগুলোর পরীক্ষা হবে, যতক্ষণ না স্পষ্ট হয় কে আদায় করেছে আর কে নষ্ট করেছে। অন্যদের হাতে থাকে শুধু তার মুখের কথা। এই মতে কাজটি গোপন এজন্য নয় যে তা লজ্জার। গোপন এজন্য যে তা একান্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Malik Is Asked About Ablution",
          "bn": "অজু নিয়ে মালিককে প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Qurtubi preserves a conversation. Ashhab asked Malik about this verse: has it reached you that ablution is among the secrets? Malik answered that it had reached him as something people say, but as for a hadith he would narrate, no. Then he went on: prayer is among the secrets, and fasting is among the secrets, since a person can say I have prayed when he has not. And among the secrets, he added, is what is in the hearts, and by it Allah recompenses the servants.",
            "bn": "কুরতুবী একটি কথোপকথন ধরে রেখেছেন। আশহাব মালিককে এ আয়াত নিয়ে জিজ্ঞেস করলেন: অজু যে গোপন বিষয়গুলোর একটি, এমন কথা কি আপনার কাছে পৌঁছেছে? মালিক বললেন, লোকে যা বলে তার মধ্যে এ কথা পৌঁছেছে। কিন্তু হাদীস হিসেবে বর্ণনা করার মতো কিছু? না। তারপর তিনি বলে গেলেন: নামায গোপন বিষয়ের মধ্যে পড়ে, রোজাও পড়ে। মানুষ চাইলে নামায না পড়েও বলতে পারে, পড়েছি। আর অন্তরে যা আছে, তা-ও গোপন বিষয়ের মধ্যে, আল্লাহ বান্দাদের তার প্রতিদান দেন।"
          },
          {
            "en": "Malik separates what people say from what he would pass on as a hadith. And his list does not stop at outward acts, for whatever the heart holds stands beside the fast and the prayer. Al-Qurtubi goes on to the idea of a trust, and relays from Ubayy ibn Ka'b (RA) that it is part of the trust that a woman is entrusted with what concerns her own body. The trust in its full width is the subject of the reflection on 4:58.",
            "bn": "লোকে যা বলে আর যা হাদীস হিসেবে বর্ণনা করা যায়, মালিক দুটিকে আলাদা রাখেন। আর তাঁর তালিকা বাইরের আমলে থেমে যায় না। রোজা ও নামাযের পাশেই জায়গা পায় অন্তরের সবকিছু। এরপর কুরতুবী যান আমানতের প্রসঙ্গে। উবাই ইবন কা'ব (রাঃ) থেকে তিনি আনেন, নারীকে তার নিজের শরীরের বিষয়ে আমানতদার মানা হয়েছে, এটিও আমানতের অংশ। আমানতের পুরো পরিধি নিয়ে কথা আছে ৪:৫৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "All That the Heart Holds",
          "bn": "অন্তরে যা কিছু জমা"
        },
        "p": [
          {
            "en": "Others read the word as wide as it sounds. Al-Qurtubi, still under the words it was said, describes the secrets as everything a person kept to himself, good or evil, and whatever he held within of faith or unbelief. As-Sa'di speaks of sara'ir as-sudur, the secrets of the breasts, and of the good and evil that were in the hearts. Ma'arif al-Qur'an fills in the list: beliefs, thoughts, motives and intentions that no one knew about in this life, and after them the deeds done in secret that no one was aware of.",
            "bn": "অন্যরা শব্দটিকে নিয়েছেন তার পুরো বিস্তারে। কুরতুবী সেই 'বলা হয়েছে' কথাটির অধীনেই জানান, গোপন বিষয় মানে মানুষ নিজের ভেতরে যা কিছু রেখেছে, ভালো হোক বা মন্দ, আর ঈমান বা কুফরের যা কিছু মনে পুষেছে। সা'দী বলেন সারাইরুস সুদূর, বুকের ভেতরের গোপন বিষয়, আর অন্তরে থাকা ভালো-মন্দের কথা। তালিকাটা পূর্ণ করে মাআরিফুল কুরআন: আকীদা, চিন্তা, উদ্দেশ্য আর নিয়ত, যা এ জীবনে কেউ জানত না। তারপর সেসব কাজ, যা গোপনে করা হয়েছে আর কেউ টের পায়নি।"
          },
          {
            "en": "So there are two lists, and the books leave room for both. At-Tabari speaks of hidden duties; al-Qurtubi and Ma'arif al-Qur'an speak of everything hidden; Malik, as reported, sets some of each side by side. This reflection leaves the two standing. Al-Qurtubi also quotes al-Ahwas, a poet who borrowed the verse for a hidden love: a secret of affection, he says, will remain for her deep in the heart on the Day the secrets are tested.",
            "bn": "তাহলে তালিকা দুটি, আর কিতাবগুলোতে দুটিরই জায়গা আছে। তাবারী বলেন আড়ালে থাকা ফরজের কথা। কুরতুবী ও মাআরিফুল কুরআন বলে গোপন সবকিছুর কথা। মালিকের যে কথা বর্ণিত হয়েছে, তাতে দুই দিকেরই কিছু কিছু পাশাপাশি আছে। এ আলোচনায়ও দুটিই থাকল। কুরতুবী আহওয়াস নামের এক কবির লাইনও আনেন, যিনি গোপন ভালোবাসার কথা বলতে এ আয়াতের শব্দ ধার নিয়েছিলেন: যেদিন গোপন বিষয় যাচাই হবে, সেদিনও অন্তরের গভীরে তার জন্য ভালোবাসার এক গোপন কথা রয়ে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Written Across the Faces",
          "bn": "চেহারায় ফুটে ওঠা কথা"
        },
        "p": [
          {
            "en": "How will the secrets show? Al-Baghawi and al-Qurtubi both carry a saying of Ibn 'Umar (RA), given as his own words and not raised to the Prophet ﷺ: on the Day of Resurrection Allah will bring every secret into the open, and it will be an adornment on some faces and a blemish on others. Al-Baghawi's text adds an explanation that returns to the hidden duties. Whoever carried them out will have a radiant face, and whoever let them go to waste will have a face the colour of dust.",
            "bn": "গোপন বিষয় প্রকাশ পাবে কীভাবে? বাগাভী ও কুরতুবী দুজনেই ইবন উমর (রাঃ)-এর একটি কথা আনেন। কথাটি তাঁর নিজের, নবী ﷺ-এর হাদীস হিসেবে বর্ণিত নয়। কিয়ামতের দিন আল্লাহ প্রতিটি গোপন বিষয় প্রকাশ করে দেবেন। কোনো চেহারায় তা হবে সৌন্দর্য, কোনো চেহারায় দাগ। বাগাভীর বর্ণনায় একটি ব্যাখ্যাও আছে, যা আবার সেই আড়ালের ফরজগুলোর দিকে ফিরে যায়। যে সেগুলো আদায় করেছে, তার চেহারা হবে উজ্জ্বল। যে নষ্ট করেছে, তার চেহারা হবে ধূলিমলিন।"
          },
          {
            "en": "As-Sa'di says something close about the heart: the good and evil it held appear on the faces, and he cites 3:106, the Day when some faces turn white and others turn dark. In this world, he writes, many things stay concealed and do not show openly to people; at the Resurrection the goodness of the good and the wickedness of the wicked appear. The brightness and darkness here are signs of deeds on that Day. They say nothing about the colour of anyone's skin, and nobody's face today can be read by them.",
            "bn": "সা'দী অন্তর নিয়ে কাছাকাছি কথা বলেন: সেখানে যে ভালো-মন্দ ছিল, তা চেহারায় ফুটে উঠবে। তিনি উদ্ধৃত করেন ৩:১০৬, যেদিন কিছু চেহারা উজ্জ্বল হবে আর কিছু চেহারা কালো হবে। তিনি লেখেন, দুনিয়ায় অনেক কিছুই চাপা থাকে, মানুষের চোখে স্পষ্ট ধরা পড়ে না। কিয়ামতে নেককারদের নেকি আর পাপাচারীদের পাপাচার প্রকাশ পেয়ে যাবে। এখানকার উজ্জ্বলতা ও কালিমা সেই দিনের আমলের চিহ্ন। কারও গায়ের রঙের সঙ্গে এর কোনো সম্পর্ক নেই, আর আজ কারও মুখ দেখে এ দিয়ে কিছু বোঝারও উপায় নেই।"
          },
          {
            "en": "Does Allah need a test in order to find out? Near the end of his comment on the verse, al-Qurtubi says in a few words what settles it: Allah knows everything. The examining, then, is not a search for something unknown to Him. It is what He has always known, made plain. The surah has already said, in 86:4, that every soul has a keeper over it.",
            "bn": "জানার জন্য কি আল্লাহর পরীক্ষার দরকার হয়? আয়াতটির আলোচনার শেষ দিকে কুরতুবী অল্প কথায় যা বলেন, তাতেই এর জবাব: আল্লাহ সবকিছু জানেন। তাহলে এ যাচাই তাঁর অজানা কিছু খুঁজে বের করা নয়। তিনি যা বরাবরই জানেন, সেটাই স্পষ্ট করে দেওয়া। সূরাটি আগেই, ৮৬:৪ আয়াতে, বলে রেখেছে যে প্রত্যেক প্রাণের উপর একজন হেফাজতকারী আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Banner for the Betrayer",
          "bn": "বিশ্বাসঘাতকের নামে পতাকা"
        },
        "p": [
          {
            "en": "Ibn Kathir sets one hadith beside this verse. After saying that the secret will become public, he cites from the two Sahihs the report of Ibn 'Umar (RA) about the banner raised for every betrayer on the Day of Resurrection, with the announcement of whose betrayal it is. Al-Bukhari has it (6177 and 6178), and so does Muslim (1735). The wording is in the reflection on 16:27. It speaks of betrayal in general and does not mention this verse; in Ibn Kathir's comment it stands as an example of something hidden made known.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে একটি হাদীস রাখেন। গোপন বিষয় প্রকাশ্য হয়ে যাবে, এ কথা বলার পর তিনি দুই সহীহ থেকে ইবন উমর (রাঃ)-এর বর্ণনা আনেন। বিষয়: কিয়ামতের দিন প্রত্যেক বিশ্বাসঘাতকের জন্য তোলা পতাকা, সঙ্গে ঘোষণা যে বিশ্বাসঘাতকতাটি কার। বুখারীতে এটি আছে (৬১৭৭ ও ৬১৭৮), মুসলিমেও আছে (১৭৩৫)। পুরো কথাটি আছে ১৬:২৭ আয়াতের আলোচনায়। হাদীসটি সাধারণভাবে বিশ্বাসঘাতকতা নিয়ে, এ আয়াতের উল্লেখ তাতে নেই। ইবন কাসীরের আলোচনায় এটি গোপন জিনিস জানাজানি হওয়ার এক উদাহরণ।"
          },
          {
            "en": "Al-Qurtubi relays three more reports raised to the Prophet ﷺ, naming al-Mahdawi, ath-Tha'labi and al-Mawardi as those who mention them. Their subject is the acts of worship given to people as a trust. He gives no grading for any of them, so they are only mentioned here and nothing is built on them. The thought that prayer, fasting and washing are among the secrets does not depend on them: at-Tabari has it as the saying of 'Ata', and al-Qurtubi notes that ath-Tha'labi also gives the last of the three from 'Ata'.",
            "bn": "কুরতুবী নবী ﷺ-এর নামে আরও তিনটি বর্ণনা আনেন। কারা এগুলো উল্লেখ করেছেন, তা-ও বলেন: মাহদাবী, সা'লাবী ও মাওয়ারদী। বিষয়: যেসব ইবাদত মানুষের হাতে আমানত হিসেবে দেওয়া হয়েছে। কোনোটিরই মান তিনি বলেননি। তাই এখানে শুধু উল্লেখ থাকল, এগুলোর উপর কোনো কথা দাঁড় করানো হলো না। নামায, রোজা আর গোসল যে গোপন বিষয়ের মধ্যে পড়ে, সে কথা এগুলোর উপর নির্ভরও করে না। তাবারী তা এনেছেন আতার কথা হিসেবে। আর কুরতুবী জানান, তিনটির শেষেরটি সা'লাবী আতা থেকেও এনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Kept Out of Sight",
          "bn": "চোখের আড়ালে রাখা নেকি"
        },
        "p": [
          {
            "en": "It is easy to hear this verse only as a threat. Qatada, in at-Tabari, drew something else from it. These secrets will be tested, he said, so keep good in secret and show it openly, if you are able, and there is no strength except through Allah. He does not tell people to have no secrets; he tells them to have good ones. And he ends by admitting that even this takes Allah's help.",
            "bn": "আয়াতটিকে শুধু হুমকি হিসেবে শোনা সহজ। তাবারীর বর্ণনায় কাতাদা এখান থেকে অন্য কিছুও তুলে আনেন। তিনি বলেন, এসব গোপন বিষয়ের পরীক্ষা হবে। তাই পারলে গোপনে ভালো কিছু রাখো, প্রকাশ্যেও ভালোটাই করো, আর আল্লাহর সাহায্য ছাড়া কোনো শক্তি নেই। তিনি বলেননি যে মানুষের গোপন কিছু থাকবে না। বলেছেন, গোপন জিনিসটা যেন ভালো হয়। শেষে মেনেও নিয়েছেন যে এর জন্যও আল্লাহর সাহায্য লাগে।"
          },
          {
            "en": "As-Sa'di's comment holds the same hope, since the goodness of the good appears on that Day too. The prayer nobody saw and the help given without a name are not lost. And what of a believer whose secrets include sins? A general narration in Sahih al-Bukhari (2441), not attached to this verse, comes from Ibn 'Umar (RA). Allah draws a believer near and screens him, has him admit his sins, and forgives what He had covered for him in the world. The wording is in the reflection on 69:19.",
            "bn": "সা'দীর কথাতেও একই আশা আছে, কারণ সেদিন নেককারদের নেকিও প্রকাশ পাবে। যে নামায কেউ দেখেনি, যে সাহায্য নাম গোপন রেখে করা, তার কিছুই হারায় না। কিন্তু যে মুমিনের গোপন বিষয়ের মধ্যে গুনাহও আছে, তার কী হবে? সহীহ বুখারীতে (২৪৪১) ইবন উমর (রাঃ) থেকে একটি সাধারণ বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়। আল্লাহ মুমিনকে কাছে টেনে আড়াল করে নেন, তাকে দিয়ে গুনাহ স্বীকার করান, তারপর দুনিয়ায় যা ঢেকে রেখেছিলেন তা মাফ করে দেন। পুরো কথাটি আছে ৬৯:১৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Ours to Test",
          "bn": "যাচাইয়ের ভার আমাদের নয়"
        },
        "p": [
          {
            "en": "The verse describes what will happen on that Day and licenses nothing against any living person or community. It gives no one leave to begin now: to search another person's phone, press for a confession, or announce what somebody must have intended. 49:12 says it directly, do not spy. At-Tabari wrote, on another verse, that Allah did not give people the task of searching out secrets, and that is told in the reflection on 9:73.",
            "bn": "আয়াতটি সেই দিনের কথা বলে। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এতে নেই। যাচাইয়ের কাজটা এখনই শুরু করার অনুমতি কাউকে দেয় না। কারও ফোন ঘাঁটা, স্বীকারোক্তির জন্য চাপ দেওয়া, কার মনে কী ছিল তা রটিয়ে দেওয়া, কোনোটিরই নয়। ৪৯:১২ সোজাসুজি বলে, গোয়েন্দাগিরি কোরো না। তাবারী অন্য এক আয়াতের আলোচনায় লিখেছেন, গোপন বিষয় খুঁজে দেখার কাজ আল্লাহ মানুষকে দেননি। সে কথা আছে ৯:৭৩ আয়াতের আলোচনায়।"
          },
          {
            "en": "Some secrets are simply painful: an illness, a loss, a wrong that someone else did. The commentaries read here speak of duties, beliefs, intentions and deeds. None of them names such pain among the secrets, calls it shameful, or asks anyone to reveal it. A sin already repented of can stay with Allah as well. But silence is not a duty when there is harm. Someone who is being hurt behind closed doors and tells a person who can help has not exposed a secret; they have asked for protection.",
            "bn": "কিছু গোপন কথা শুধুই কষ্টের: একটা অসুখ, একটা হারানোর বেদনা, অন্য কারও করা অন্যায়। এখানে পড়া তাফসীরগুলো বলে ফরজ, বিশ্বাস, নিয়ত আর কাজের কথা। এমন কষ্টকে কোনোটিই গোপন বিষয়ের তালিকায় রাখেনি, লজ্জার বলেনি, কাউকে তা প্রকাশ করতেও বলেনি। যে গুনাহ থেকে তওবা করা হয়েছে, তা-ও আল্লাহর কাছেই থাকতে পারে। তবে যেখানে ক্ষতি হচ্ছে, সেখানে চুপ থাকা কোনো দায়িত্ব নয়। বন্ধ দরজার ওপাশে যার উপর নির্যাতন হচ্ছে, সে যদি সাহায্য করতে পারে এমন কাউকে জানায়, সে গোপন কথা ফাঁস করেনি, নিরাপত্তা চেয়েছে।"
          },
          {
            "en": "What is left is my own part. The next verse, 86:10, says that man will then have no power and no helper, so whatever needs putting right is better put right today. A neglected duty can be taken up again, something owed can be given back, and a good deed can be done without telling anyone. Turning back to Allah is open tonight, and it can stay between Him and me.",
            "bn": "বাকি থাকে আমার নিজের অংশটুকু। পরের আয়াত, ৮৬:১০, বলে সেদিন মানুষের কোনো শক্তি থাকবে না, সাহায্যকারীও থাকবে না। তাই যা ঠিক করার, আজই ঠিক করে নেওয়া ভালো। যে ফরজে অবহেলা হয়েছে, তা আবার ধরা যায়। কারও পাওনা থাকলে ফিরিয়ে দেওয়া যায়। কাউকে না জানিয়ে একটা ভালো কাজ করা যায়। তওবার দরজা আজ রাতেও খোলা, আর সে কথা থাকতে পারে শুধু তাঁর আর আমার মাঝে।"
          }
        ]
      }
    ]
  },
  "86:11": {
    "sections": [
      {
        "h": {
          "en": "Two Witnesses, Three Words Each",
          "bn": "দুই সাক্ষী, তিন শব্দের দুই আয়াত"
        },
        "p": [
          {
            "en": "Wa-s-sama'i dhati ar-raj': by the sky that has the returning. The next verse completes the pair: wa-l-ardi dhati as-sad', and by the earth that has the splitting. Each verse is three words in the Arabic text, and both are built the same way: the wa of an oath, a part of creation, then dhat, possessor of, followed by a single noun. The surah opened in 86:1 with an oath by the sky and at-tariq. Here the sky returns, this time beside the earth, and each is named by one thing it does.",
            "bn": "ওয়াস সামাই যাতির রাজ': শপথ সেই আকাশের, যার আছে ফিরে আসা। পরের আয়াত জোড়াটা পূর্ণ করে: ওয়াল আরদি যাতিস সাদ', আর শপথ সেই জমিনের, যার আছে ফেটে যাওয়া। আরবি পাঠে দুটি আয়াতই তিনটি শব্দের, গড়নও এক। প্রথমে শপথের ওয়া, তারপর সৃষ্টির একটি অংশ, তারপর যাত, মানে অধিকারী, আর শেষে একটিমাত্র বিশেষ্য। সূরার শুরুতে ৮৬:১ আয়াতে শপথ ছিল আকাশ আর তারিকের। এখানে আকাশ আবার ফিরে এসেছে, এবার জমিনের পাশে। দুটোকেই চেনানো হয়েছে তাদের একটি করে কাজ দিয়ে।"
          },
          {
            "en": "The commentators mark the shift. As-Sa'di writes that Allah then swore a second oath on the truthfulness of the Qur'an, and he explains the two verses together. Al-Baghawi opens his note with the words then He mentioned another oath, and al-Qurtubi closes his note on 86:11 with: and this is an oath. The Muyassar explains 86:11 to 86:14 as one passage. The oath's answer is 86:13, the decisive word, which has its own entry; this article stays with the two witnesses and what each word names.",
            "bn": "তাফসীরকারেরা এই মোড়টা চিহ্নিত করেছেন। সা'দী লেখেন, এরপর আল্লাহ কুরআনের সত্যতার উপর দ্বিতীয় একটি শপথ করলেন। দুটি আয়াতের ব্যাখ্যাও তিনি দেন একসঙ্গে। বাগাভী তাঁর আলোচনা শুরু করেন এই বলে: তারপর তিনি আরেকটি শপথ উল্লেখ করলেন। কুরতুবী ৮৬:১১-এর আলোচনা শেষ করেন এক বাক্যে: আর এটি একটি শপথ। মুয়াসসার ৮৬:১১ থেকে ৮৬:১৪ পর্যন্ত একটানা ব্যাখ্যা করে। শপথের জবাব ৮৬:১৩ আয়াতে, সেই চূড়ান্ত বাণী, যার আলাদা আলোচনা আছে। এ লেখা থাকবে শুধু দুই সাক্ষী আর তাদের দুই শব্দের অর্থ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Poets Used for Rain",
          "bn": "কবিদের ভাষায় বৃষ্টির নাম"
        },
        "p": [
          {
            "en": "Raj' is a verbal noun from the root r-j-', to return. Al-Qurtubi reports that the people of language said raj' means rain, and he quotes al-Khalil: raj' is the rain itself, and raj' is also the plants of spring. He adds that rain is sometimes called awb, another word for coming back, just as it is called raj'. He cites a line of poetry about a lofty peak whose summit nothing reaches except the clouds, the awb and the downpour. On this account, Arabic already named rain by a word for return.",
            "bn": "রাজ' শব্দটি এসেছে র-জ-আ ধাতু থেকে, যার অর্থ ফিরে আসা। কুরতুবী জানান, ভাষাবিদেরা বলেছেন রাজ' মানে বৃষ্টি। খলীলের কথাও তিনি তুলে আনেন: রাজ' হলো খোদ বৃষ্টি, আবার বসন্তের গাছগাছালিকেও রাজ' বলা হয়। কুরতুবী আরও বলেন, বৃষ্টিকে যেমন রাজ' বলা হয়, তেমনি কখনো আওবও বলা হয়, আর আওব শব্দেও আছে ফিরে আসার অর্থ। প্রমাণ হিসেবে তিনি একটি কবিতার চরণ আনেন। তাতে এক উঁচু চূড়ার বর্ণনা, যার শিখরে মেঘ, আওব আর মুষলধারা ছাড়া কিছুই পৌঁছায় না। এই হিসাবে আরবি ভাষা বৃষ্টিকে আগে থেকেই ফিরে আসার একটি শব্দে ডাকত।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both cite a line by al-Mutanakhkhil that describes a sword as white like the raj'. Al-Qurtubi explains that the poet likens the sword to water. Such a simile only works if raj' already meant rain to the listener. At-Tabari sets the line straight after his own paraphrase, introducing it with wa-minhu, and of this usage is. The word, then, was not coined by the commentators to fit the verse. It was a usage they could point to in the poetry the Arabs already knew.",
            "bn": "তাবারী ও কুরতুবী দুজনেই মুতানাখখিলের একটি চরণ উদ্ধৃত করেন, যেখানে একটি তলোয়ারকে বলা হয়েছে রাজ'-এর মতো সাদা। কুরতুবী বুঝিয়ে দেন, কবি তলোয়ারকে পানির সঙ্গে তুলনা করেছেন। এমন উপমা তখনই খাটে, যখন শ্রোতার কাছে রাজ' মানেই বৃষ্টি। তাবারী নিজের ব্যাখ্যার ঠিক পরেই চরণটি বসান, ওয়া মিনহু বলে, অর্থাৎ এ ব্যবহারেরই নমুনা। কাজেই আয়াতের সঙ্গে মেলাতে তাফসীরকারেরা শব্দটি বানিয়ে নেননি। আরবদের চেনা কবিতাতেই এ ব্যবহার ছিল, আর তাঁরা সেদিকেই আঙুল তুলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain After Rain",
          "bn": "বৃষ্টির পরে বৃষ্টি"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the main reading in a line: the sky that has rain, returning every year with rain after rain, and he says this is what the general body of commentators said. Al-Baghawi agrees, calling it the sky of rain because rain returns every year and repeats. Ibn Kathir's Arabic gathers three reports from Ibn 'Abbas: raj' is rain; it is the clouds that hold rain; and, of the whole phrase, it rains and then rains again. The Muyassar's gloss is short: the sky of repeated rain.",
            "bn": "কুরতুবী মূল ব্যাখ্যাটা দেন এক লাইনে: বৃষ্টির অধিকারী আকাশ, যা প্রতি বছর বৃষ্টির পর বৃষ্টি নিয়ে ফিরে আসে। তিনি জানান, সাধারণভাবে তাফসীরকারেরা এ কথাই বলেছেন। বাগাভীও একমত। তাঁর ভাষায় এটি বৃষ্টির আকাশ, কারণ বৃষ্টি প্রতি বছর ফিরে আসে, বারবার হয়। ইবন কাসীরের আরবি তাফসীরে ইবন আব্বাস (রাঃ) থেকে তিনটি বর্ণনা একসঙ্গে পাওয়া যায়। রাজ' মানে বৃষ্টি। রাজ' মানে বৃষ্টিভরা মেঘ। আর পুরো বাক্যাংশের অর্থ, বৃষ্টি হয়, তারপর আবার বৃষ্টি হয়। মুয়াসসারের ব্যাখ্যা সংক্ষিপ্ত: বারবার বৃষ্টি দেওয়া আকাশ।"
          },
          {
            "en": "At-Tabari supplies the chains. Through 'Ikrimah, Ibn 'Abbas said: the clouds with rain in them, and in a second wording, the sky that has clouds with rain in them. Through another chain he said raj' means the drops of rain and provision, every year. Ad-Dahhak said simply: rain. Mujahid described the movement: the clouds rain, then return with rain. Al-Baghawi likewise reports Ibn 'Abbas: it is the clouds that return with rain. Ma'arif al-Qur'an keeps to the same picture, rain that comes down, stops, and then returns.",
            "bn": "বর্ণনার সূত্রগুলো দেন তাবারী। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) বলেছেন: বৃষ্টিভরা মেঘ। আরেক শব্দে: বৃষ্টিভরা মেঘের অধিকারী আকাশ। ভিন্ন এক সূত্রে তিনি বলেছেন, রাজ' মানে বৃষ্টির ফোঁটা আর রিযিক, প্রতি বছর। দাহহাক বলেছেন শুধু একটি শব্দ: বৃষ্টি। মুজাহিদ বর্ণনা করেছেন চলাচলটা: মেঘ বৃষ্টি ঝরায়, তারপর বৃষ্টি নিয়ে আবার ফিরে আসে। বাগাভীও ইবন আব্বাস (রাঃ) থেকে একই কথা আনেন: এ সেই মেঘ, যা বৃষ্টি নিয়ে ফিরে আসে। মাআরিফুল কুরআনের ছবিটাও এক। বৃষ্টি নামে, থামে, তারপর আবার ফিরে আসে।"
          },
          {
            "en": "Two shades sit inside this agreement. One places the return in the rain itself, coming back season after season. The other places it in the clouds, which empty and come back full. Ibn 'Abbas is reported with both, and the books set them side by side without ranking one over the other. This article does not turn Mujahid's few words into a lesson in physics or a modern theory of water. He describes what anyone who watches the sky can see, and that is all the text attributes to him.",
            "bn": "এই ঐকমত্যের ভেতরেও দুটি সূক্ষ্ম ভিন্নতা আছে। একটি মতে ফিরে আসাটা খোদ বৃষ্টির, মৌসুমের পর মৌসুম যা ফিরে আসে। অন্য মতে ফিরে আসাটা মেঘের, যা খালি হয়ে আবার ভরা অবস্থায় ফেরে। ইবন আব্বাস (রাঃ) থেকে দুটো কথাই বর্ণিত, আর কিতাবগুলো একটিকে অন্যটির উপর প্রাধান্য না দিয়ে পাশাপাশি রেখেছে। মুজাহিদের এই অল্প কথাকে এ লেখা পদার্থবিদ্যার পাঠ বা পানি নিয়ে কোনো আধুনিক তত্ত্ব বানাবে না। আকাশের দিকে যে-ই তাকায়, সে যা দেখে, মুজাহিদ সেটুকুই বলেছেন। তাঁর নামে পাঠে এর বেশি কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision Sent Back Each Year",
          "bn": "প্রতি বছর ফেরত আসা রিযিক"
        },
        "p": [
          {
            "en": "Several of the early authorities hear raj' less as weather than as livelihood. Qatadah, in at-Tabari's chain through Sa'id, said: it returns with the provision of the servants every year, and were it not for that they would perish and their livestock would perish. Ibn Kathir's Arabic carries the same words from Qatadah. Through Ma'mar, Qatadah is reported more briefly: it returns with the ghayth, the rain, every year. Al-Hasan said: it returns with people's provisions every year. For these men, the sky gives back a living.",
            "bn": "প্রথম যুগের কয়েকজন রাজ' শব্দে আবহাওয়ার চেয়ে জীবিকার কথাই বেশি শুনেছেন। সাঈদের সূত্রে তাবারী কাতাদার কথা আনেন: আকাশ প্রতি বছর বান্দাদের রিযিক নিয়ে ফিরে আসে। তা না হলে তারা ধ্বংস হয়ে যেত, তাদের গবাদি পশুও ধ্বংস হতো। ইবন কাসীরের আরবি তাফসীরেও কাতাদার এই কথাই আছে। মা'মারের সূত্রে কাতাদার কথা আরও ছোট: আকাশ প্রতি বছর গাইস, অর্থাৎ বৃষ্টি, নিয়ে ফিরে আসে। হাসান বলেছেন: প্রতি বছর মানুষের রিযিক নিয়ে ফিরে আসে। তাঁদের চোখে আকাশ ফিরিয়ে দেয় মানুষের জীবিকা।"
          },
          {
            "en": "Abu Raja', who narrated al-Hasan's words, adds that 'Ikrimah was asked about the verse and said: it came back with the rain. At-Tabari's own paraphrase joins the two strands, the sky returning with the clouds and with the provisions of the servants every year. He says the people of interpretation said something like this, then lists the reports above. As-Sa'di draws out the consequence. The sky returns with rain every year and the earth splits for plants, and by that, he says, human beings and animals live.",
            "bn": "হাসানের কথাটি যিনি বর্ণনা করেছেন, সেই আবু রাজা যোগ করেন: ইকরিমাকে আয়াতটি সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেছিলেন, আকাশ বৃষ্টি নিয়ে ফিরে এসেছে। তাবারী নিজের ব্যাখ্যায় দুটি ধারাকে এক করেছেন। তাঁর ভাষায়, আকাশ প্রতি বছর মেঘ নিয়ে আর বান্দাদের রিযিক নিয়ে ফিরে আসে। তিনি বলেন, ব্যাখ্যাকারেরা এ রকমই বলেছেন, তারপর উপরের বর্ণনাগুলো সাজিয়ে দেন। সা'দী এর ফলটা স্পষ্ট করেন। আকাশ প্রতি বছর বৃষ্টি নিয়ে ফেরে, জমিন ফেটে চারা বের হয়, আর তাঁর ভাষায়, এতেই মানুষ আর পশুপাখি বেঁচে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sky's Other Returns",
          "bn": "আকাশের আরও কিছু ফিরে আসা"
        },
        "p": [
          {
            "en": "A minority reading moves the return from rain to the heavenly bodies. At-Tabari introduces it with and others said: its sun and moon set and rise. He gives it from Ibn Zayd, who said: its sun, its moon and its stars come from here. Ibn Kathir reports the same from Ibn Zayd, with the verb return: its stars, sun and moon return. Al-Qurtubi words Ibn Zayd's view as the sun, moon and stars returning in the sky, rising from one side and setting in another. At-Tabari lists this view after the rain reports.",
            "bn": "অল্প কয়েকজনের মতে ফিরে আসাটা বৃষ্টির নয়, আকাশের জ্যোতিষ্কগুলোর। তাবারী এ মতটি আনেন 'অন্যরা বলেছেন' বলে: আকাশের সূর্য আর চাঁদ অস্ত যায়, আবার ওঠে। মতটি তিনি দেন ইবন যায়দ থেকে। ইবন যায়দ বলেছেন: এর সূর্য, চাঁদ আর তারাগুলো এদিক থেকে আসে। ইবন কাসীরও ইবন যায়দ থেকে একই কথা আনেন, তবে 'ফিরে আসে' ক্রিয়াটি দিয়ে: এর তারা, সূর্য আর চাঁদ ফিরে ফিরে আসে। কুরতুবীর ভাষায় ইবন যায়দের মত এই: সূর্য, চাঁদ আর তারা আকাশে ফিরে ফিরে আসে, এক দিক থেকে ওঠে, অন্য দিকে ডোবে। তাবারী এই মতটি রেখেছেন বৃষ্টির বর্ণনাগুলোর পরে।"
          },
          {
            "en": "Al-Qurtubi records two more readings without naming who held them. One, introduced with it is said, takes dhat ar-raj' as the sky that has benefit. The other takes it as the sky of the angels, because they return to it with the deeds of the servants. As-Sa'di, after the rain, adds a sense of his own: the sky also returns with the divine decrees and affairs at every moment. None of these commentators rejects the rain reading. The other senses are set down beside it, and this article leaves them there.",
            "bn": "কুরতুবী আরও দুটি মত লিখেছেন, কারা বলেছেন তা উল্লেখ না করে। 'বলা হয়' দিয়ে শুরু হওয়া প্রথম মতে যাতির রাজ' মানে উপকারের অধিকারী আকাশ। দ্বিতীয় মতে এটি ফেরেশতাদের আকাশ, কারণ বান্দাদের আমল নিয়ে তাঁরা সেখানে ফিরে যান। সা'দী বৃষ্টির কথা বলার পর নিজের একটি অর্থ যোগ করেন। আকাশ প্রতিটি মুহূর্তে আল্লাহর ফয়সালা আর নানা বিষয় নিয়েও ফিরে আসে। এই তাফসীরকারদের কেউই বৃষ্টির ব্যাখ্যা নাকচ করেননি। অন্য অর্থগুলো তাঁরা পাশে রেখেছেন, এ লেখাও সেগুলো সেখানেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground That Opens for Growth",
          "bn": "চারার জন্য খুলে যাওয়া মাটি"
        },
        "p": [
          {
            "en": "Then the second witness: wa-l-ardi dhati as-sad'. Al-Qurtubi defines sad' as shaqq, splitting, and reads the verse as another oath: the earth splits open from plants, trees, fruits and rivers. He cites as a parallel 80:26, then We split the earth open. He adds a neat turn: it is as though He said the earth of plants, because the plant is what splits the earth. Al-Baghawi gives almost the same list. In his words, the earth splits and cracks open from plants, trees and rivers.",
            "bn": "তারপর দ্বিতীয় সাক্ষী: ওয়াল আরদি যাতিস সাদ'। কুরতুবী সাদ'-এর অর্থ দেন শাক্ক, অর্থাৎ ফাটল। আয়াতটিকে তিনি আরেকটি শপথ হিসেবে পড়েন: জমিন ফেটে বের হয় চারাগাছ, বৃক্ষ, ফলমূল আর নদী। সমার্থক আয়াত হিসেবে তিনি আনেন ৮০:২৬, তারপর আমি জমিনকে বিদীর্ণ করেছি। তিনি একটি সুন্দর কথাও যোগ করেন। যেন বলা হয়েছে, গাছপালার অধিকারী জমিন, কারণ চারাগাছই তো মাটি ফাটিয়ে বের হয়। বাগাভীর তালিকাও প্রায় এক। তাঁর ভাষায়, জমিন ফেটে চৌচির হয়ে বের হয় চারা, গাছ আর নদী।"
          },
          {
            "en": "Ibn Kathir's Arabic reports Ibn 'Abbas: it is the earth splitting open from plants, and says the same was said by Sa'id ibn Jubayr, 'Ikrimah, Abu Malik, ad-Dahhak, al-Hasan, Qatadah, as-Suddi and more than one other. At-Tabari's paraphrase is the earth that has the splitting with plants. His chains give Ibn 'Abbas saying the earth that has plants, and by another chain, its splitting is bringing out plants every year. Qatadah said it splits from fruits and plants, adding: as you have seen. The Muyassar speaks of the earth cracking with the plants that pass through it.",
            "bn": "ইবন কাসীরের আরবি তাফসীরে ইবন আব্বাস (রাঃ)-এর কথা: এ হলো চারাগাছ বের করতে জমিনের ফেটে যাওয়া। তিনি জানান, সাঈদ ইবন জুবাইর, ইকরিমা, আবু মালিক, দাহহাক, হাসান, কাতাদা, সুদ্দী এবং আরও অনেকে একই কথা বলেছেন। তাবারীর ব্যাখ্যা: চারাগাছ নিয়ে ফেটে যাওয়ার অধিকারী জমিন। তাঁর সূত্রগুলোতে ইবন আব্বাস (রাঃ) বলেন, গাছপালার অধিকারী জমিন। আরেক সূত্রে বলেন, জমিনের ফাটল মানে প্রতি বছর চারা বের করে দেওয়া। কাতাদা বলেছেন, জমিন ফেটে ফলমূল আর চারাগাছ বের হয়, তারপর যোগ করেছেন: যেমন তোমরা দেখেছ। মুয়াসসার বলে, জমিন ফাটে, আর সেই ফাটল দিয়ে চারাগাছ বেরিয়ে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Passes, Furrows and the Dead",
          "bn": "গিরিপথ, লাঙলের রেখা আর কবর"
        },
        "p": [
          {
            "en": "Other glosses widen the picture. Al-Hasan said: this splits from what is beneath it; and 'Ikrimah, asked about it, said: this splits from provision. Ibn Zayd recited 80:26 to 80:28, then We split the earth open, and caused grain to grow in it, and grapes and herbage, and said: its splitting is for tillage. Al-Qurtubi also records the tillage reading, introduced with it is said, because ploughing splits the earth. Each of these keeps the earth's opening tied to food and to the work of the people who live on it.",
            "bn": "অন্য কিছু ব্যাখ্যা ছবিটাকে আরও বড় করে। হাসান বলেছেন: জমিন ফেটে বের করে দেয় তার নিচে যা আছে। আর ইকরিমাকে জিজ্ঞেস করা হলে তিনি বলেছেন: জমিন ফেটে রিযিক বের হয়। ইবন যায়দ পড়েছেন ৮০:২৬ থেকে ৮০:২৮ আয়াত: তারপর আমি জমিনকে বিদীর্ণ করেছি, তাতে উৎপন্ন করেছি শস্য, আঙুর আর শাকসবজি। তারপর বলেছেন, জমিনের ফাটল মানে চাষাবাদের জন্য ফাটল। 'বলা হয়' দিয়ে কুরতুবীও চাষের ব্যাখ্যাটি লিখেছেন, কারণ লাঙল মাটি চিরে দেয়। এই সব ব্যাখ্যাতেই জমিনের খুলে যাওয়া বাঁধা আছে খাবারের সঙ্গে, আর সেই মানুষদের শ্রমের সঙ্গে, যারা এ মাটিতে বাস করে।"
          },
          {
            "en": "Mujahid is reported in two different ways. In at-Tabari's two chains he says the sad' is like the ma'zim, the narrow pass, of Mina, and in one wording adds: not the valleys and not the eroded banks. In al-Qurtubi he says it is the earth that has paths, which those who walk cut into it. Both make the splitting a feature of the land's shape rather than its growth. They are still not the same description, and each is kept here as its own book gives it, without one being used to correct the other.",
            "bn": "মুজাহিদের কথা পাওয়া যায় দুই রকমে। তাবারীর দুটি সূত্রে তিনি বলেন, সাদ' হলো মিনার মা'যিমের মতো, অর্থাৎ সরু গিরিপথের মতো। এক বর্ণনায় যোগ করেন: উপত্যকা নয়, ক্ষয়ে যাওয়া পাড়ও নয়। কুরতুবীর বর্ণনায় তিনি বলেন, এ সেই জমিন, যাতে পথ আছে, আর পথচারীরা হেঁটে হেঁটে সে পথ কেটে ফেলে। দুটো ব্যাখ্যাতেই ফাটল জমিনের গড়নের অংশ, উদ্ভিদের ব্যাপার নয়। তবু বর্ণনা দুটো এক নয়। এখানে প্রতিটি রাখা হলো তার নিজের কিতাবে যেমন আছে তেমন, একটি দিয়ে অন্যটিকে সংশোধন না করে।"
          },
          {
            "en": "A further reading reaches past this life. Al-Qurtubi records, again with it is said, that this is the earth of the dead, because it splits away from them at the raising. As-Sa'di, after the plants, says in his own voice that the earth also splits open from the dead. A reader will recall that 86:8 has just said Allah is able to bring man back. Neither commentator links the two verses in the text fetched for this entry, so this article only places them side by side and claims no more.",
            "bn": "আরেকটি ব্যাখ্যা এই জীবনের সীমা পেরিয়ে যায়। কুরতুবী আবার 'বলা হয়' দিয়ে লিখেছেন, এটি মৃতদের জমিন, কারণ পুনরুত্থানের সময় তাদের সামনে জমিন ফেটে যাবে। সা'দী চারাগাছের কথা বলার পর নিজের ভাষায় বলেন, জমিন মৃতদের জন্যও ফেটে যায়। পাঠকের মনে পড়বে, ৮৬:৮ আয়াত এইমাত্র বলেছে, আল্লাহ মানুষকে ফিরিয়ে আনতে সক্ষম। তবে এ আলোচনার জন্য সংগৃহীত পাঠে দুই তাফসীরকারের কেউই আয়াত দুটিকে জোড়া লাগাননি। তাই এ লেখা শুধু দুটোকে পাশাপাশি রাখছে, এর বেশি কিছু দাবি করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Witnesses We Lean On",
          "bn": "যাদের উপর আমরা ভর দিই"
        },
        "p": [
          {
            "en": "No commentary consulted here attaches a hadith or an occasion of revelation to 86:11 or 86:12, and none is supplied. The Muyassar adds to this passage its ruling that a creature may swear only by Allah, a point already treated under 85:1. What remains is the plain force of the two witnesses. Rain and split soil are not distant wonders. Qatadah's words put the stakes simply: without that yearly return, people and their animals would perish. The oath calls as witness the very things a life depends on.",
            "bn": "এখানে দেখা কোনো তাফসীর ৮৬:১১ বা ৮৬:১২ আয়াতের সঙ্গে কোনো হাদীস বা শানে নুযূল জুড়ে দেয়নি, তাই এ লেখাতেও তা আনা হয়নি। মুয়াসসার এ অংশে বিধানটি যোগ করে যে সৃষ্টি কেবল আল্লাহর নামেই শপথ করতে পারে। বিষয়টি ৮৫:১ আয়াতের আলোচনায় এসে গেছে। বাকি থাকে দুই সাক্ষীর সাদামাটা জোর। বৃষ্টি আর ফাটা মাটি দূরের কোনো বিস্ময় নয়। কাতাদার কথায় বিষয়টা পরিষ্কার: প্রতি বছরের এই ফিরে আসা না থাকলে মানুষ আর তাদের পশু ধ্বংস হয়ে যেত। শপথে সাক্ষী করা হয়েছে ঠিক সেই জিনিসগুলোকে, যাদের উপর জীবন টিকে আছে।"
          },
          {
            "en": "That gives the verse a hold on the reader. Most of what feeds us arrives by a return we did not arrange: a season that comes round, a cloud that fills again, ground that opens at the right time. Because it keeps coming back, it is easy to stop seeing it. The surah asks for the opposite habit. Look at what keeps returning and recognise the Sender behind it, and let the steady faithfulness of the sky and the earth stand behind the word they are sworn for in 86:13.",
            "bn": "এখানেই আয়াতটি পাঠককে ধরে ফেলে। আমাদের মুখের খাবারের বেশির ভাগই আসে এমন এক ফিরে আসার পথ ধরে, যার ব্যবস্থা আমরা করিনি। মৌসুম ঘুরে আসে, মেঘ আবার ভরে ওঠে, ঠিক সময়ে মাটি খুলে যায়। বারবার ফিরে আসে বলেই এগুলো আর চোখে পড়ে না। সূরাটি চায় উল্টো অভ্যাস। যা বারবার ফিরে আসে, তার দিকে তাকান, আর চিনে নিন কে তা ফিরিয়ে দেন। আকাশ আর জমিনের এই অটল বিশ্বস্ততা যে বাণীর জন্য শপথ হয়ে এসেছে, ৮৬:১৩ আয়াতের সেই বাণীর পেছনে তাকে দাঁড়াতে দিন।"
          }
        ]
      }
    ]
  },
  "86:13": {
    "sections": [
      {
        "h": {
          "en": "Where the Two Oaths Land",
          "bn": "দুই শপথ যেখানে গিয়ে থামে"
        },
        "p": [
          {
            "en": "Innahu la-qawlun faslun: indeed, it is a decisive word. The verse is three words in the Arabic text. It comes straight after two oaths. 86:11 swears by the sky that has raj', which Ibn Kathir's abridged English reports Ibn 'Abbas explaining as rain, and Qatadah as the sky returning the provision of creatures every year. 86:12 swears by the earth that has sad', the splitting, which Ibn 'Abbas explains as splitting open to bring out plants. An oath in Arabic waits for its answer, and the listener waits with it.",
            "bn": "ইন্নাহু লাকাওলুন ফাসল: নিশ্চয়ই এ এক চূড়ান্ত ফয়সালার বাণী। আরবি পাঠে আয়াতটি তিনটি শব্দের। এর ঠিক আগে দুটি শপথ। ৮৬:১১ আয়াতে শপথ সেই আকাশের, যার আছে রাজ'। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ জানায়, ইবন আব্বাস (রাঃ) এর অর্থ করেছেন বৃষ্টি, আর কাতাদা বলেছেন, আকাশ প্রতি বছর সৃষ্টিজগতের রিযিক ফিরিয়ে দেয়। ৮৬:১২ আয়াতে শপথ সেই জমিনের, যার আছে সাদ', অর্থাৎ ফাটল। ইবন আব্বাস (রাঃ) বলেন, চারাগাছ বের করে দিতে জমিন ফেটে যায়। আরবিতে শপথ উচ্চারিত হলে তার জবাবের অপেক্ষা থাকে, শ্রোতাও অপেক্ষা করে।"
          },
          {
            "en": "Our verse is that answer. Al-Baghawi says so in as many words: the answer to the oath is His saying innahu. Al-Qurtubi puts it the same way, that the oath fell upon this. So the sky that keeps sending back its rain and the earth that keeps opening for its crops are brought in as witnesses for one claim, and the claim is about a word. The sentence is built to be heard as settled: it opens with inna, indeed, and puts the particle la- on qawl, so the statement is affirmed twice over before it is even finished.",
            "bn": "আমাদের আয়াতটিই সেই জবাব। বাগাভী কথাটা সরাসরি বলেন: শপথের জবাব হলো তাঁর বাণী ইন্নাহু। কুরতুবীও একই কথা বলেন, শপথটা এসে পড়েছে এর উপরেই। যে আকাশ বারবার বৃষ্টি ফিরিয়ে দেয়, আর যে জমিন বারবার ফসলের জন্য খুলে যায়, দুটোকেই সাক্ষী হিসেবে আনা হয়েছে একটি দাবির পক্ষে। আর দাবিটা একটি বাণী নিয়ে। বাক্যটার গড়নই এমন যে তা মীমাংসিত কথা হিসেবে কানে আসে। শুরুতে ইন্না, অর্থাৎ নিশ্চয়ই। তারপর কাওল শব্দের গায়ে লা- অব্যয়। বাক্য শেষ হওয়ার আগেই কথাটা দুবার জোর পেয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Pronoun Points To",
          "bn": "সর্বনামটি কাকে বোঝায়"
        },
        "p": [
          {
            "en": "The -hu in innahu, it, does not name itself, and the commentators fill it in. As-Sa'di writes simply: innahu, that is, the Qur'an. Al-Baghawi says the same, meaning the Qur'an. Al-Qurtubi reads the line as saying that the Qur'an separates truth from falsehood, and the Muyassar, which explains 86:11 to 86:14 as one passage, also says the Qur'an is a decisive word. Ma'arif al-Qur'an begins its note with the words in other words, the Qur'an is truly a Decisive Word. This is the reading most of the sources consulted here give.",
            "bn": "ইন্নাহু শব্দের -হু, অর্থাৎ 'এটি', নিজে নিজের নাম বলে না। তাফসীরকারেরা সেই শূন্যস্থান পূরণ করেন। সা'দী সোজা লেখেন: ইন্নাহু, অর্থাৎ কুরআন। বাগাভীও একই কথা বলেন, এর দ্বারা উদ্দেশ্য কুরআন। কুরতুবী আয়াতটিকে এভাবে পড়েন যে কুরআন সত্য আর মিথ্যাকে আলাদা করে দেয়। মুয়াসসার ৮৬:১১ থেকে ৮৬:১৪ পর্যন্ত এক অংশ হিসেবে ব্যাখ্যা করে, আর সেখানেও বলে, কুরআন এক চূড়ান্ত ফয়সালার বাণী। মাআরিফুল কুরআন তার আলোচনা শুরু করে এই কথা দিয়ে যে কুরআন সত্যিই এক ফয়সালাকারী বাণী। সংগৃহীত সূত্রগুলোর বেশির ভাগ এ ব্যাখ্যাই দেয়।"
          },
          {
            "en": "At-Tabari words it more broadly. He paraphrases: indeed this statement and this report is a decisive word. He does not stop to name what this statement is, and he leaves it at the speech and the news that the surah has been delivering. Al-Qurtubi then records a second view, introduced with wa-qila, and it is said. On that view the decisive word is the warning given earlier in this same surah, in His saying indeed He is able to bring him back, on the Day when the secrets are put to the test: that is, 86:8 and 86:9.",
            "bn": "তাবারী কথাটা আরও ব্যাপক অর্থে বলেন। তাঁর ব্যাখ্যা: নিশ্চয়ই এই কথা আর এই সংবাদ এক চূড়ান্ত ফয়সালার বাণী। 'এই কথা' বলতে ঠিক কী, তা তিনি আলাদা করে নাম ধরে বলেন না। সূরাটি যে বক্তব্য আর যে খবর শুনিয়ে আসছে, তিনি সেটুকুতেই থামেন। এরপর কুরতুবী ওয়া কীলা, অর্থাৎ 'বলা হয়েছে' দিয়ে দ্বিতীয় একটি মত উল্লেখ করেন। সে মতে চূড়ান্ত বাণী হলো এই সূরাতেই আগে আসা সতর্কবাণী, তাঁর এই কথা: নিশ্চয়ই তিনি তাকে ফিরিয়ে আনতে সক্ষম, যেদিন গোপন বিষয়গুলো যাচাই করা হবে। অর্থাৎ ৮৬:৮ ও ৮৬:৯।"
          },
          {
            "en": "So the sources give two answers to whose word is meant. Most say the Qur'an as a whole. Al-Qurtubi's second report narrows it to the promise of return and reckoning made a few verses back. The two are not far apart, since the promise of 86:8 is itself part of the Qur'an, but they are not the same claim, and this article does not choose between them. On either reading the oaths stand behind the same thing: a word that came from Allah and will not be found hollow. The argument from origin to return was treated under 86:5.",
            "bn": "তাহলে বাণীটা কোনটি, এ প্রশ্নে সূত্রগুলো দুটি উত্তর দেয়। বেশির ভাগ বলেন, পুরো কুরআন। কুরতুবীর উল্লেখ করা দ্বিতীয় মত একে সীমিত করে কয়েক আয়াত আগের পুনরুত্থান ও হিসাবের প্রতিশ্রুতিতে। দুটো খুব দূরের কথা নয়, কারণ ৮৬:৮ আয়াতের প্রতিশ্রুতিও কুরআনেরই অংশ। তবু দাবি দুটো এক নয়, আর এ লেখা কোনোটিকে বেছে নেয় না। যে ব্যাখ্যাই ধরা হোক, শপথগুলো একই জিনিসের পক্ষে দাঁড়ায়: আল্লাহর কাছ থেকে আসা এমন বাণী, যা কখনো ফাঁপা প্রমাণিত হবে না। সৃষ্টির শুরু থেকে ফিরে আসার যুক্তিটি ৮৬:৫ আয়াতের আলোচনায় এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word That Separates",
          "bn": "যে বাণী আলাদা করে দেয়"
        },
        "p": [
          {
            "en": "Fasl is a noun of separating, here standing as the description of qawl, a word or statement. At-Tabari unpacks it as a word that separates, yafsilu, between truth and falsehood by its clear exposition. Then he adds a note on method: the people of interpretation said something like this, though they differed in how they expressed it. Some of them said a word of truth, haqq. Some of them said a word of judgement, hukm. He treats these as different phrasings of one meaning rather than rival meanings, and he gives a chain for each.",
            "bn": "ফাসল শব্দের মূল অর্থ আলাদা করা। এখানে তা কাওল, অর্থাৎ কথা বা বাণীর বিশেষণ হয়ে এসেছে। তাবারী এর ব্যাখ্যা দেন এভাবে: এমন বাণী, যা নিজের সুস্পষ্ট বর্ণনার জোরে সত্য ও মিথ্যার মাঝে পার্থক্য করে দেয়, ইয়াফসিলু। এরপর তিনি পদ্ধতি নিয়ে একটি কথা যোগ করেন। তাফসীরের আলেমরা এ রকমই বলেছেন, যদিও প্রকাশের ভাষায় তাঁদের মধ্যে পার্থক্য ছিল। কেউ বলেছেন, সত্যের বাণী, হক। কেউ বলেছেন, ফয়সালার বাণী, হুকম। তাবারী এগুলোকে পরস্পরবিরোধী অর্থ নয়, একই অর্থের ভিন্ন ভিন্ন প্রকাশ হিসেবে দেখেন। প্রতিটির জন্য তিনি সনদও উল্লেখ করেন।"
          },
          {
            "en": "The first chain runs through Abu Salih and Mu'awiyah, from 'Ali ibn Abi Talhah, to Ibn 'Abbas, who said of innahu la-qawlun fasl: haqq, true. The second runs through Sa'id to Qatadah, who said: hukm, a judgement. Ibn Kathir's Arabic records the matter a little differently. He writes that Ibn 'Abbas said haqq, that Qatadah said the same, and that someone else said hukmun 'adl, a just ruling. His abridged English matches that: Ibn 'Abbas said true, Qatadah also said the same, and someone else said a just ruling.",
            "bn": "প্রথম সনদটি আবু সালিহ ও মুআবিয়া হয়ে আলী ইবন আবি তালহা থেকে ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছায়। ইন্নাহু লাকাওলুন ফাসল সম্পর্কে তিনি বলেছেন: হক, অর্থাৎ সত্য। দ্বিতীয় সনদটি সাঈদ হয়ে কাতাদা পর্যন্ত যায়। তিনি বলেছেন: হুকম, অর্থাৎ ফয়সালা। ইবন কাসীরের আরবি তাফসীরে বিষয়টা একটু ভিন্নভাবে এসেছে। তিনি লেখেন, ইবন আব্বাস (রাঃ) বলেছেন হক, কাতাদাও একই কথা বলেছেন, আর অন্য একজন বলেছেন হুকমুন আদল, অর্থাৎ ন্যায়সঙ্গত ফয়সালা। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণও একই কথা বলে: ইবন আব্বাস (রাঃ) বলেছেন সত্য, কাতাদাও তা-ই বলেছেন, আর অন্য একজন বলেছেন ন্যায়সঙ্গত ফয়সালা।"
          },
          {
            "en": "So the two records disagree on Qatadah. In at-Tabari he says a judgement; in Ibn Kathir he says true, alongside Ibn 'Abbas, and the word judgement goes to an unnamed other. Both reports are kept here as the books give them, and neither is corrected by the other. What the two do not disagree on is the range of the word. Fasl can be heard as truth that stands against falsehood, or as a verdict that ends a dispute, and both commentators set the two side by side without rejecting either.",
            "bn": "অর্থাৎ কাতাদার কথা নিয়ে দুই বর্ণনা মেলে না। তাবারীতে তিনি বলেন ফয়সালা। ইবন কাসীরে তিনি ইবন আব্বাস (রাঃ)-এর সঙ্গে মিলে বলেন সত্য, আর ফয়সালার কথাটা যায় নাম-না-জানা অন্য একজনের ভাগে। দুটো বর্ণনাই এখানে রাখা হলো যেভাবে কিতাবে আছে, একটিকে দিয়ে অন্যটিকে শোধরানো হলো না। তবে শব্দটার পরিসর নিয়ে দুজনের মধ্যে কোনো বিরোধ নেই। ফাসল শোনা যায় মিথ্যার বিপরীতে দাঁড়ানো সত্য হিসেবে, আবার বিবাদ মিটিয়ে দেওয়া রায় হিসেবেও। দুই তাফসীরকারই দুটোকে পাশাপাশি রাখেন, কোনোটিকে বাতিল করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "True, Earnest and Plain",
          "bn": "সত্য, গুরুগম্ভীর, সুস্পষ্ট"
        },
        "p": [
          {
            "en": "The later commentators keep to the same field but each picks his own words. As-Sa'di glosses qawlun faslun as haqq wa sidq bayyin wadih: true and truthful, evident and clear. His stress falls on clarity; a decisive word, for him, is one that leaves no fog around what it says. Al-Baghawi writes haqq wa jidd, yafsilu bayna al-haqq wa al-batil: true and earnest, separating truth from falsehood. He adds jidd, seriousness, to the definition of fasl itself, a word the passage will soon need.",
            "bn": "পরবর্তী তাফসীরকারেরাও একই সীমার ভেতরে থাকেন, তবে প্রত্যেকে নিজের শব্দ বেছে নেন। সা'দী কাওলুন ফাসলের অর্থ করেন হক্ক ওয়া সিদক বাইয়িন ওয়াদিহ: সত্য ও সত্যনিষ্ঠ, প্রকাশ্য ও সুস্পষ্ট। তাঁর জোর স্পষ্টতার উপর। তাঁর কাছে চূড়ান্ত বাণী সেটাই, যার বক্তব্যের চারপাশে কোনো কুয়াশা থাকে না। বাগাভী লেখেন হক্ক ওয়া জিদ্দ, ইয়াফসিলু বাইনাল হক্কি ওয়াল বাতিল: সত্য ও গুরুগম্ভীর, যা সত্য ও মিথ্যাকে আলাদা করে দেয়। ফাসলের সংজ্ঞাতেই তিনি জিদ্দ, অর্থাৎ গুরুত্ব শব্দটি যোগ করেন। শব্দটির প্রয়োজন এ অংশে একটু পরেই পড়বে।"
          },
          {
            "en": "The Muyassar gives the separating sense in its plainest form: the Qur'an is a decisive word between truth and falsehood. Ma'arif al-Qur'an adds a note of certainty. It says the Qur'an decides between truth and falsehood, and there is no room for any doubt in it. Set beside one another, the glosses form a small family. Truth, a judgement, a just ruling, clarity, seriousness, the line between truth and falsehood: no commentator consulted for this verse says fasl means anything outside that family, and none of them rules out the others.",
            "bn": "মুয়াসসার পার্থক্য করার অর্থটি সবচেয়ে সরল ভাষায় দেয়: কুরআন সত্য ও মিথ্যার মাঝে চূড়ান্ত ফয়সালার বাণী। মাআরিফুল কুরআন এতে নিশ্চয়তার কথা যোগ করে। সেখানে বলা হয়েছে, কুরআন সত্য ও মিথ্যার মাঝে ফয়সালা করে, আর এতে সন্দেহের কোনো অবকাশ নেই। ব্যাখ্যাগুলো পাশাপাশি রাখলে একটা ছোট পরিবার দাঁড়ায়। সত্য, ফয়সালা, ন্যায়সঙ্গত রায়, স্পষ্টতা, গুরুত্ব, আর সত্য-মিথ্যার মাঝের রেখা। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীরকার ফাসলকে এই পরিবারের বাইরের কোনো অর্থে নেন না। কেউ অন্যদের ব্যাখ্যাকে বাতিলও করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain That Returns, Word That Holds",
          "bn": "ফিরে আসা বৃষ্টি, অটল বাণী"
        },
        "p": [
          {
            "en": "A reader of the Arabic will notice a word repeating. 86:8 says that He is able to bring man back, 'ala raj'ihi, and 86:11 swears by the sky dhati al-raj', that has the returning. The same root, r-j-', stands in both verses. The commentators consulted here do not draw a line between the two, so this article does not claim one for them. It only notes what the text shows: the surah speaks of a return of the human being, and then calls as witness a sky whose rain keeps coming back.",
            "bn": "আরবি পাঠক একটি শব্দের পুনরাবৃত্তি খেয়াল করবেন। ৮৬:৮ আয়াত বলে, তিনি মানুষকে ফিরিয়ে আনতে সক্ষম, আলা রাজ'ইহি। আর ৮৬:১১ আয়াতে শপথ করা হয় যাতির রাজ' আকাশের, যার আছে ফিরে আসা। দুই আয়াতেই একই ধাতু, র-জ-আ। এখানে সংগৃহীত তাফসীরকারেরা দুটোর মধ্যে কোনো যোগসূত্র টানেননি, তাই এ লেখাও তাঁদের নামে কোনো যোগসূত্র দাবি করে না। পাঠে যা দেখা যায়, শুধু সেটুকুই বলা হলো। সূরাটি মানুষের ফিরে আসার কথা বলে, তারপর সাক্ষী হিসেবে ডাকে এমন আকাশকে, যার বৃষ্টি বারবার ফিরে আসে।"
          },
          {
            "en": "What the commentators do give is the plain sense of the two witnesses. Ibn 'Abbas, in the abridged Ibn Kathir, says the sky rains and then rains again. Of the earth he says it splits to bring forth plants, and the same source reports that reading of the earth from Sa'id ibn Jubayr, 'Ikrimah, al-Hasan, Qatadah and others. These are things nobody waits on with doubt; the farmer plants because the rain has come before. Whatever else the oaths do, they set the decisive word beside two of the most dependable things a listener knows.",
            "bn": "তাফসীরকারেরা যা দেন, তা হলো দুই সাক্ষীর সরল অর্থ। ইবন কাসীরের সংক্ষিপ্ত সংস্করণে ইবন আব্বাস (রাঃ) বলেন, আকাশ বৃষ্টি দেয়, তারপর আবার দেয়। আর জমিন ফেটে যায় চারাগাছ বের করে দিতে। জমিন সম্পর্কে এ ব্যাখ্যা সাঈদ ইবন জুবাইর, ইকরিমা, হাসান, কাতাদা ও আরও অনেকে দিয়েছেন বলে একই সূত্র জানায়। এগুলো এমন জিনিস, যার জন্য কেউ সন্দেহ নিয়ে অপেক্ষা করে না। কৃষক বীজ বোনে, কারণ বৃষ্টি আগেও এসেছে। শপথ দুটো আর যা-ই করুক, চূড়ান্ত বাণীকে তারা দাঁড় করায় শ্রোতার জানা সবচেয়ে নির্ভরযোগ্য দুটো জিনিসের পাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Narration of al-Harith",
          "bn": "হারিসের বর্ণনা"
        },
        "p": [
          {
            "en": "Two of the commentaries bring in a narration. Al-Qurtubi says he gave it earlier, in the introduction to his work: al-Harith reports from 'Ali that he heard the Messenger of Allah ﷺ describe the Book of Allah, and the description uses this passage's own words, huwa al-fasl, laysa bi-l-hazl, it is the decisive word, not a jest. Ma'arif al-Qur'an cites it from 'Ali as well. Jami' at-Tirmidhi records this narration as number 2906.",
            "bn": "দুটি তাফসীর এখানে একটি বর্ণনা আনে। কুরতুবী বলেন, তিনি এটা আগেই তাঁর গ্রন্থের ভূমিকায় এনেছেন। হারিস আলী (রাঃ) থেকে বর্ণনা করেন, তিনি রাসূলুল্লাহ ﷺ-কে আল্লাহর কিতাবের বর্ণনা দিতে শুনেছেন। সেই বর্ণনায় এ অংশেরই শব্দ আছে: হুওয়াল ফাসলু, লাইসা বিল-হাযল, এ চূড়ান্ত ফয়সালার বাণী, ঠাট্টা নয়। মাআরিফুল কুরআনও আলী (রাঃ)-এর সূত্রে বর্ণনাটি উল্লেখ করে। জামি' আত-তিরমিযী বর্ণনাটি ২৯০৬ নম্বরে এনেছে।"
          },
          {
            "en": "At-Tirmidhi comments on its standing himself. In the Arabic he says it is gharib, known only through Hamzah az-Zayyat, that its chain is majhul, unknown, and that there is criticism concerning al-Harith. The published English omits that verdict, and the English text of the narration runs to nearly 300 words, so it is not quoted here rather than quoted in part. It is a general narration about the Qur'an, not tied to this verse, and no commentary consulted here attaches a sound hadith to 86:13.",
            "bn": "তিরমিযী নিজেই এর মান নিয়ে মন্তব্য করেছেন। আরবি পাঠে তিনি বলেন, বর্ণনাটি গরীব, হামযা আয-যাইয়াতের সূত্র ছাড়া এটি জানা যায় না। এর সনদ মাজহুল, অর্থাৎ অজ্ঞাত, আর হারিসের ব্যাপারে আপত্তি আছে। প্রকাশিত ইংরেজি অনুবাদে এই রায় নেই। বর্ণনাটির ইংরেজি পাঠ প্রায় ৩০০ শব্দের, তাই আংশিক উদ্ধৃতি না দিয়ে এখানে তা উদ্ধৃতই করা হলো না। এটি কুরআন সম্পর্কে একটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে যুক্ত নয়। সংগৃহীত কোনো তাফসীর ৮৬:১৩ আয়াতের সঙ্গে কোনো সহীহ হাদিস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Said, Reported, and Settled",
          "bn": "বলা কথা, দেওয়া খবর, মীমাংসিত রায়"
        },
        "p": [
          {
            "en": "Here the verse does not call the Qur'an a book or a sign. It calls it a qawl, something said. At-Tabari's paraphrase pairs that with khabar, a report: this statement and this report. Statements and reports are the ordinary currency of human life, and most of them are partly true, partly coloured by whoever speaks, and soon forgotten. Among everything that is said, this one is set apart by a single word, fasl. It is not offered as one more report to be weighed; the oaths present it as the word that does the weighing.",
            "bn": "এখানে আয়াতটি কুরআনকে কিতাব বা নিদর্শন বলেনি। বলেছে কাওল, অর্থাৎ যা বলা হয়েছে। তাবারী তাঁর ব্যাখ্যায় এর সঙ্গে জুড়ে দেন খবর শব্দটি: এই কথা আর এই সংবাদ। মানুষের প্রতিদিনের জীবন চলে কথা আর খবরের উপর। তার বেশির ভাগই আংশিক সত্য, বক্তার রঙে খানিকটা রাঙানো, আর অল্প দিনেই ভুলে যাওয়া। যা কিছু বলা হয়, তার মধ্যে এই কথাটিকে আলাদা করে দিয়েছে একটিমাত্র শব্দ, ফাসল। মেপে দেখার জন্য আরেকটা খবর হিসেবে একে হাজির করা হয়নি। শপথগুলো একে দাঁড় করায় সেই বাণী হিসেবে, যা নিজেই সবকিছু মেপে দেয়।"
          },
          {
            "en": "The Muyassar adds to this passage its ruling that a creature may swear only by Allah, a point already treated under 85:1 and not repeated here. The verse that follows, 86:14, takes up a further side of the same word, and the closing verses of the surah, 86:15 to 86:17, move to their own subject. Both lie beyond this verse and are left for their own entries. What belongs to 86:13 is narrower and firmer: a claim, sworn to by the sky and the earth, that this word decides.",
            "bn": "মুয়াসসার এ অংশে বিধান যোগ করে যে সৃষ্টি কেবল আল্লাহর নামেই শপথ করতে পারে। বিষয়টি ৮৫:১ আয়াতের আলোচনায় এসেছে, এখানে আর পুনরাবৃত্তি করা হলো না। এর পরের আয়াত, ৮৬:১৪, একই বাণীর আরেকটি দিক তুলে ধরে। আর সূরার শেষ আয়াতগুলো, ৮৬:১৫ থেকে ৮৬:১৭, নিজেদের বিষয়ের দিকে এগিয়ে যায়। দুটোই এ আয়াতের সীমার বাইরে, তাই নিজ নিজ আলোচনার জন্য রেখে দেওয়া হলো। ৮৬:১৩ আয়াতের ভাগে যা পড়ে, তা আরও সংকীর্ণ, আরও দৃঢ়। আকাশ আর জমিনের শপথ দিয়ে প্রতিষ্ঠিত একটি দাবি: এই বাণী ফয়সালা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for a Ruling",
          "bn": "সমর্থন নয়, রায় চাওয়া"
        },
        "p": [
          {
            "en": "The glosses gathered above turn easily into questions for the reader. If the word is haqq, it is to be believed, not merely admired. If it is hukm, it is to be obeyed, not merely consulted. If it is bayyin wadih, plain and clear, it is not to be reread again and again until it finally says what was wanted. Many people come to the Qur'an with a decision already made, hoping to find support for it. A decisive word reverses that habit: it does the deciding, and it is the reader who gets sorted.",
            "bn": "উপরে যে ব্যাখ্যাগুলো জড়ো হলো, সেগুলো সহজেই পাঠকের জন্য প্রশ্ন হয়ে দাঁড়ায়। বাণীটা যদি হক হয়, তবে তা বিশ্বাস করার জিনিস, শুধু প্রশংসা করার নয়। যদি তা হুকম হয়, তবে মানার জিনিস, শুধু পরামর্শ নেওয়ার নয়। যদি তা বাইয়িন ওয়াদিহ হয়, অর্থাৎ প্রকাশ্য ও সুস্পষ্ট, তবে মনের মতো কথা না বলা পর্যন্ত বারবার ঘুরিয়ে পড়ার জিনিস নয়। অনেকে কুরআনের কাছে যান আগে থেকে নেওয়া সিদ্ধান্ত নিয়ে, তার পক্ষে সমর্থন খুঁজতে। চূড়ান্ত বাণী এই অভ্যাস উল্টে দেয়। ফয়সালা করে বাণী, আর বাছাই হয় পাঠক।"
          },
          {
            "en": "There is a humility in the same lesson. The very commentators who call the Qur'an decisive differ over whose word the pronoun means and over what Qatadah said, and they record those differences without embarrassment. Firmness about the Book is not the same as certainty about one's own reading of it. What is decisive is the word, not any reader's grasp of it. So the posture this verse asks for has two parts: hold the text as settled, and hold one's understanding of it open to correction by those who know it better.",
            "bn": "একই শিক্ষার ভেতরে বিনয়ের কথাও আছে। যে তাফসীরকারেরা কুরআনকে চূড়ান্ত বাণী বলেন, তাঁরাই সর্বনামটি কার দিকে ইঙ্গিত করে আর কাতাদা কী বলেছিলেন, এ নিয়ে ভিন্নমত রাখেন। আর সেই ভিন্নমত তাঁরা কোনো সংকোচ ছাড়াই লিখে রাখেন। কিতাবের ব্যাপারে দৃঢ় থাকা আর নিজের বোঝার ব্যাপারে নিশ্চিত থাকা এক কথা নয়। চূড়ান্ত হলো বাণী, কোনো পাঠকের বোঝা নয়। তাই এ আয়াত যে মনোভাব চায়, তার দুটি দিক। মূল পাঠকে মীমাংসিত বলে মানা, আর নিজের বোঝাকে যাঁরা বেশি জানেন তাঁদের সংশোধনের জন্য খোলা রাখা।"
          }
        ]
      }
    ]
  },
  "86:15": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Second Oath",
          "bn": "দ্বিতীয় শপথের ঠিক পরে"
        },
        "p": [
          {
            "en": "Innahum yakiduna kaydan: indeed, they are plotting a plot. The verse is three words in the Arabic text, and it follows straight on from the surah's second oath. 86:11 and 86:12 swear by the sky and by the earth, 86:13 gives what is sworn to, that the Qur'an is a decisive word, and 86:14 adds that it is not jest. The surah has just said what the Book is. Now, with no joining word at all, it turns to what the Book's opponents are doing.",
            "bn": "ইন্নাহুম ইয়াকীদূনা কাইদা: নিশ্চয়ই তারা চক্রান্ত করছে, এক চক্রান্ত। আরবি পাঠে আয়াতটি মাত্র তিনটি শব্দের। সূরার দ্বিতীয় শপথের ঠিক পরেই এর জায়গা। ৮৬:১১ ও ৮৬:১২ আয়াতে আকাশ আর জমিনের শপথ, ৮৬:১৩ আয়াতে শপথের বিষয়: কুরআন চূড়ান্ত ফয়সালার বাণী। ৮৬:১৪ আয়াত যোগ করে, এটা কোনো ঠাট্টা নয়। কিতাবটা কী, সূরা এইমাত্র তা বলে দিল। এবার কোনো সংযোগ-শব্দ ছাড়াই সে চলে যায় অন্য প্রসঙ্গে: কিতাবের বিরোধীরা কী করছে।"
          },
          {
            "en": "The abridged English Ibn Kathir sets 86:11 to 86:17 under one title: swearing to the truthfulness of the Qur'an and the failure of those who oppose it. The title holds the passage together. The Book is sworn to be true, its opponents are said to plot, and the plot is said to fail. Between 86:15 and 86:16 the whole contest takes five Arabic words, three for their side and two for the answer that comes from Allah. This article stays with the first three, and turns to the answer only as far as it explains them.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৮৬:১১ থেকে ৮৬:১৭ পর্যন্ত আয়াতগুলোকে একটি শিরোনামের নিচে রাখে: কুরআনের সত্যতার শপথ, আর এর বিরোধীদের ব্যর্থতা। এই শিরোনামই অংশটিকে এক সুতোয় বাঁধে। কিতাব সত্য বলে শপথ করা হয়েছে, বিরোধীরা চক্রান্ত করে, আর সেই চক্রান্ত ব্যর্থ হয়। ৮৬:১৫ ও ৮৬:১৬ আয়াত মিলিয়ে গোটা লড়াইটা আরবিতে পাঁচ শব্দে বলা। তিনটি শব্দ তাদের দিকের, দুই শব্দ আল্লাহর জবাব। এই লেখা প্রথম তিনটি শব্দ নিয়েই। জবাবের কথা আসবে ততটুকু, যতটুকু ওই তিনটি শব্দ বুঝতে লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "The People Behind the Pronoun",
          "bn": "সর্বনামের আড়ালে যারা"
        },
        "p": [
          {
            "en": "Innahum, indeed they. Before this point the surah has named no group of people. 86:10 spoke of man in the singular, standing with no power and no helper on the Day secrets are tested. The plural arrives here without a name, and the surah supplies the name two verses later: fa-mahhil al-kafirin, so give respite to the disbelievers. The people behind the pronoun are named by the command given about them. The commentators then fill in the picture from different sides, and each description adds a little.",
            "bn": "ইন্নাহুম, নিশ্চয়ই তারা। এর আগে সূরা কোনো দলের নাম নেয়নি। ৮৬:১০ আয়াতে কথা হয়েছে একবচনে, মানুষকে নিয়ে: যেদিন গোপন বিষয় যাচাই হবে, সেদিন তার না থাকবে শক্তি, না কোনো সাহায্যকারী। এখানে বহুবচন এসেছে নাম ছাড়াই। নামটা সূরা দেয় দুই আয়াত পরে: ফামাহহিলিল কাফিরীন, কাজেই কাফিরদের অবকাশ দাও। সর্বনামের পেছনের লোকদের চেনা যায় তাদের ব্যাপারে দেওয়া আদেশ থেকেই। তাফসীরকারেরা তারপর নানা দিক থেকে ছবিটা পূর্ণ করেন, প্রত্যেকের বর্ণনা কিছু না কিছু যোগ করে।"
          },
          {
            "en": "At-Tabari: these who deny Allah and His Messenger, and the promise and the threat. Al-Qurtubi glosses innahum as the enemies of Allah. Al-Baghawi says that here Allah gives news about the mushrikun of Makkah. Al-Muyassar names them as those who deny the Messenger ﷺ and the Qur'an. The abridged Ibn Kathir says Allah now tells of the disbelievers, that they reject Him and hinder others from His path. The descriptions overlap rather than compete. Al-Baghawi alone names a place, and at-Tabari alone lists the promise and the threat among the things denied.",
            "bn": "তাবারী বলেন: এরা সেই লোক, যারা আল্লাহ, তাঁর রাসূল, প্রতিশ্রুতি ও শাস্তির হুঁশিয়ারি, সবকিছুকে মিথ্যা বলে। কুরতুবী ইন্নাহুম-এর ব্যাখ্যা করেন আল্লাহর শত্রু বলে। বাগাভী বলেন, এখানে আল্লাহ মক্কার মুশরিকদের খবর দিচ্ছেন। মুয়াসসারের ভাষায় তারা রাসূল ﷺ ও কুরআনকে অস্বীকারকারী। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, আল্লাহ এখন কাফিরদের কথা জানাচ্ছেন: তারা তাঁকে অস্বীকার করে আর অন্যদের তাঁর পথ থেকে আটকায়। বর্ণনাগুলো একে অন্যের বিরোধী নয়, বরং একটার উপর আরেকটা পড়ে। জায়গার নাম নেন শুধু বাগাভী। আর অস্বীকৃত বিষয়ের তালিকায় প্রতিশ্রুতি ও হুঁশিয়ারি রাখেন শুধু তাবারী।"
          },
          {
            "en": "At-Tabari's list deserves a second look. To deny the promise and the threat is to deny what this surah has been saying from its start. It set a guardian over every soul in 86:4, argued from the fluid of creation to Allah's power to bring man back in 86:8, and named the Day secrets are tested in 86:9. Whoever denies the promise and the threat has turned away from all of that. In 86:15 the same denial is no longer only a belief held in silence; it has become work.",
            "bn": "তাবারীর তালিকাটা আরেকবার দেখার মতো। প্রতিশ্রুতি আর হুঁশিয়ারিকে অস্বীকার করা মানে সূরার শুরু থেকে বলা কথাগুলোকেই অস্বীকার করা। ৮৬:৪ আয়াতে প্রতিটি প্রাণের উপর একজন রক্ষক নিযুক্ত। ৮৬:৮ আয়াতে সৃষ্টির পানির কথা থেকে যুক্তি টানা হয়েছে যে আল্লাহ মানুষকে আবার ফিরিয়ে আনতে সক্ষম। ৮৬:৯ আয়াতে এসেছে সেই দিনের কথা, যেদিন গোপন বিষয় যাচাই হবে। যে প্রতিশ্রুতি আর হুঁশিয়ারি মানে না, সে এ সবকিছু থেকেই মুখ ফিরিয়েছে। ৮৬:১৫ আয়াতে সেই অস্বীকার আর মনের ভেতরের চুপচাপ বিশ্বাস হয়ে থাকেনি, তা রীতিমতো কাজে নেমেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kayd Restated as Makr",
          "bn": "কাইদের ব্যাখ্যায় মাকর"
        },
        "p": [
          {
            "en": "Yakiduna kaydan: they plot a plot. The verb and the noun after it come from the same root, k-y-d, so the act is named twice within three words. 86:16 repeats the shape from the other side, akidu kaydan, I plot a plot. The two verses mirror each other almost word for word, with only the speaker changed. The commentators explain kayd with a near word. At-Tabari restates the verse as yamkuruna makran, they scheme a scheme, keeping the doubled shape but changing the root, and al-Qurtubi uses the same verb and noun.",
            "bn": "ইয়াকীদূনা কাইদা: তারা চক্রান্ত করছে, এক চক্রান্ত। ক্রিয়া আর তার পরের বিশেষ্য, দুটোই এসেছে একই ধাতু ক-ই-দ থেকে। ফলে তিনটি শব্দের ভেতরে কাজটার নাম আসে দুবার। ৮৬:১৬ আয়াত উল্টো দিক থেকে একই গড়ন ফিরিয়ে আনে: আকীদু কাইদা, আমিও কৌশল করছি। দুই আয়াত প্রায় শব্দে শব্দে একে অন্যের প্রতিচ্ছবি, বদলেছে শুধু বক্তা। তাফসীরকারেরা কাইদ বোঝান কাছাকাছি অর্থের আরেকটি শব্দ দিয়ে। তাবারী আয়াতটা নতুন করে বলেন ইয়ামকুরূনা মাকরা, তারা ফন্দি আঁটে। দ্বিগুণ গড়নটা থাকে, ধাতু বদলায়। কুরতুবীও ঠিক এই ক্রিয়া আর বিশেষ্যই ব্যবহার করেন।"
          },
          {
            "en": "Ibn Kathir, in the Arabic, also reaches for makr: yamkuruna bi-n-nas, they scheme against people. Al-Muyassar pairs two verbs, yakiduna wa-yudabbiruna, they plot and they arrange, and the second word is about ordering affairs ahead of time. So the verse is not describing a passing burst of anger or mockery, even though the surah has just said that the Qur'an itself is no jest. It describes an effort that is planned and carried out. The opponents appear here not as people who misunderstood, but as people at work.",
            "bn": "আরবি তাফসীরে ইবন কাসীরও মাকর শব্দটাই নেন: ইয়ামকুরূনা বিন্নাস, তারা মানুষের বিরুদ্ধে ফন্দি আঁটে। মুয়াসসার দুটি ক্রিয়া পাশাপাশি রাখে: ইয়াকীদূনা ওয়া ইউদাব্বিরূনা, তারা চক্রান্ত করে আর পরিকল্পনা সাজায়। দ্বিতীয় শব্দটা আগেভাগে কাজ গুছিয়ে রাখার কথা বলে। তাই আয়াতটা ক্ষণিকের রাগ বা উপহাসের বর্ণনা নয়, যদিও সূরা এইমাত্র বলেছে কুরআন নিজে কোনো ঠাট্টা নয়। এখানে বর্ণনা ভেবেচিন্তে সাজানো আর বাস্তবায়িত এক প্রচেষ্টার। বিরোধীরা এখানে ভুল-বোঝা মানুষ হিসেবে আসেনি, এসেছে কাজে নামা মানুষ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Aimed at People, Prophet, Truth",
          "bn": "নিশানা মানুষ, নবী, না সত্য"
        },
        "p": [
          {
            "en": "Against whom is the plot aimed? The commentators give three answers. Ibn Kathir's Arabic says they scheme against people, in calling them to oppose the Qur'an. The plot on this reading is a campaign aimed at listeners, an effort to turn others away from the Book. The abridged English version keeps that sense and sets it beside the line about hindering others from Allah's path. Here the plot works through persuasion, and those it harms are the people it reaches and turns.",
            "bn": "চক্রান্তের নিশানা কে? তাফসীরকারেরা তিনটি উত্তর দেন। ইবন কাসীরের আরবি তাফসীর বলে, তারা মানুষকে কুরআনের বিরোধিতার দিকে ডেকে তাদের বিরুদ্ধে ফন্দি আঁটে। এই পাঠে চক্রান্ত হলো শ্রোতাদের লক্ষ্য করে চালানো এক অভিযান, অন্যদের কিতাব থেকে ফিরিয়ে নেওয়ার চেষ্টা। সংক্ষিপ্ত ইংরেজি সংস্করণও এই অর্থ রাখে, আর পাশে বসায় আল্লাহর পথ থেকে অন্যদের আটকানোর কথা। এখানে চক্রান্ত চলে কথা দিয়ে, প্ররোচনা দিয়ে। আর ক্ষতি হয় তাদের, যাদের কাছে তা পৌঁছায় আর যাদের তা ফিরিয়ে নেয়।"
          },
          {
            "en": "Al-Qurtubi names a different target: the enemies of Allah scheme against Muhammad ﷺ and his Companions. Here the plot is aimed at persons, the Messenger and those with him. As-Sa'di names neither listeners nor persons but the truth itself. They plot, he says, to push back the truth by their plotting and to prop up falsehood. Al-Muyassar gives the same purpose in nearly the same words, after naming the deniers of the Messenger ﷺ and the Qur'an as the ones who plot.",
            "bn": "কুরতুবী অন্য এক নিশানার কথা বলেন: আল্লাহর শত্রুরা মুহাম্মাদ ﷺ ও তাঁর সাহাবিদের বিরুদ্ধে ফন্দি আঁটে। এখানে চক্রান্তের লক্ষ্য কয়েকজন মানুষ, রাসূল আর তাঁর সঙ্গীরা। সা'দী শ্রোতা বা ব্যক্তি কারও নাম নেন না। তিনি নাম নেন খোদ সত্যের। তাঁর কথায়, তারা চক্রান্ত করে যাতে চক্রান্ত দিয়ে সত্যকে ঠেকানো যায় আর মিথ্যাকে মজবুত করা যায়। মুয়াসসারও প্রায় একই ভাষায় একই উদ্দেশ্যের কথা বলে। তার আগে সে চক্রান্তকারী হিসেবে চিহ্নিত করে রাসূল ﷺ ও কুরআনকে অস্বীকারকারীদের।"
          },
          {
            "en": "The three readings overlap, and this article does not choose between them. A campaign to turn people away from the Qur'an is also a move against the one who brings it, and both reach in the end towards the truth the Qur'an carries. Each commentator puts forward the face of the plot that he sees first. What they share is that the plot is aimed at what Allah sent down and at those who carry it, and that is enough to read the verse by.",
            "bn": "তিনটি পাঠ একটার সঙ্গে আরেকটা মিশে যায়, আর এই লেখা তাদের মধ্যে কোনোটাকে বেছে নেয় না। মানুষকে কুরআন থেকে ফেরানোর অভিযান একই সঙ্গে কুরআনের বাহকের বিরুদ্ধেও এক চাল। আর শেষ পর্যন্ত দুটোই গিয়ে ঠেকে কুরআনের বয়ে আনা সত্যে। প্রত্যেক তাফসীরকার চক্রান্তের সেই দিকটাই সামনে আনেন, যা তাঁর চোখে প্রথম পড়ে। তাঁদের সবার কথায় যা মেলে তা হলো, চক্রান্তের নিশানা আল্লাহর নাজিল করা বাণী আর তার বাহকেরা। আয়াতটা পড়ার জন্য এটুকুই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Under a Different Face",
          "bn": "উল্টো চেহারার নিচে ভয়"
        },
        "p": [
          {
            "en": "Al-Baghawi adds a detail none of the others gives. After saying that Allah now gives news about the mushrikun of Makkah, he explains the plot in two clauses: they fear the Prophet ﷺ, and they show the opposite of what they hold. In his gloss the plot has two layers, what the plotters feel and hold inside and what they put on display outside. What is shown is not what is held, and on his reading the plotting lives in the gap between the two.",
            "bn": "বাগাভী এমন একটা খুঁটিনাটি যোগ করেন, যা অন্যদের কাছে নেই। আল্লাহ এখানে মক্কার মুশরিকদের খবর দিচ্ছেন, এ কথা বলার পর তিনি চক্রান্তের ব্যাখ্যা দেন দুই বাক্যাংশে: তারা নবী ﷺ-কে ভয় পায়, আর ভেতরে যা ধারণ করে, বাইরে দেখায় তার উল্টো। তাঁর ব্যাখ্যায় চক্রান্তের দুটো স্তর। একটা ভেতরের, চক্রান্তকারীরা যা অনুভব করে আর মনে পোষে। আরেকটা বাইরের, যা তারা লোকের সামনে তুলে ধরে। যা দেখানো হয়, তা ভেতরের জিনিস নয়। তাঁর পাঠে চক্রান্তের বাস এই দুইয়ের মাঝের ফাঁকটুকুতে।"
          },
          {
            "en": "Read beside the surah's earlier verses, the gloss gains weight. 86:9 has already announced yawma tubla as-sara'ir, the Day when secrets are put on trial, and 86:10 says that on that Day there is no power and no helper. The plotters work by keeping what is inside them hidden. The surah has already said that what is inside will be examined. These are the surah's own verses set side by side; al-Baghawi does not draw the link himself, and it is offered here only as a reading of the surah's order.",
            "bn": "সূরার আগের আয়াতগুলোর পাশে রাখলে এই ব্যাখ্যার ওজন বাড়ে। ৮৬:৯ আয়াত আগেই ঘোষণা দিয়েছে: ইয়াওমা তুবলাস সারাইর, যেদিন গোপন বিষয় যাচাই করা হবে। ৮৬:১০ আয়াত বলেছে, সেদিন না থাকবে শক্তি, না কোনো সাহায্যকারী। চক্রান্তকারীদের কাজ চলে ভেতরের কথা লুকিয়ে রেখে। আর সূরা আগেই জানিয়ে দিয়েছে, ভেতরের কথাই পরীক্ষা হবে। এখানে শুধু সূরার নিজের আয়াতগুলো পাশাপাশি রাখা হলো। বাগাভী নিজে এই যোগসূত্র টানেননি। এটা কেবল সূরার আয়াতের ক্রম থেকে একটা পাঠ।"
          }
        ]
      },
      {
        "h": {
          "en": "Answered in Two Words",
          "bn": "দুই শব্দেই জবাব"
        },
        "p": [
          {
            "en": "86:16 is not the subject of this article, but it completes the verse and cannot be left out: wa-akidu kaydan, and I plot a plot. Two words answer three. The commentators explain Allah's kayd by its outcome, and this article keeps to their words. Ibn Kathir: I plan such that every plot of the disbelievers fails and success is attained by the believers. Al-Muyassar: I plot to make the truth manifest, even though the disbelievers dislike it. Neither turns the word into a debate.",
            "bn": "৮৬:১৬ আয়াত এই লেখার বিষয় নয়, তবু এটা বাদ দিলে আলোচ্য আয়াত অসম্পূর্ণ থাকে: ওয়া আকীদু কাইদা, আর আমিও কৌশল করছি। তিনটি শব্দের জবাব দুই শব্দে। তাফসীরকারেরা আল্লাহর কাইদ ব্যাখ্যা করেন তার পরিণাম দিয়ে, আর এই লেখা তাঁদের কথার বাইরে যায় না। ইবন কাসীর বলেন, আমি এমন কৌশল করি যাতে কাফিরদের সব চক্রান্ত ব্যর্থ হয় আর সফলতা পায় মুমিনরা। মুয়াসসার বলে, আমি কৌশল করি সত্যকে প্রকাশ করার জন্য, কাফিররা তা যতই অপছন্দ করুক। কেউই শব্দটাকে তর্কের বিষয় বানান না।"
          },
          {
            "en": "The two glosses answer the two aims named for the human plot. As-Sa'di and al-Muyassar said the plotters work to push back the truth and prop up falsehood; al-Muyassar's gloss on 86:16 says the truth will be made manifest. Ibn Kathir said the plotters work on people, calling them away from the Qur'an; his gloss on the reply says the believers succeed. Their plot is named first and in more words, but it does not have the last say. 86:17 then adds one instruction to the Prophet ﷺ, which al-Muyassar reads as: do not hasten their punishment.",
            "bn": "মানুষের চক্রান্তের যে দুটি লক্ষ্যের কথা এসেছিল, এই দুই ব্যাখ্যা ঠিক সেগুলোরই জবাব। সা'দী ও মুয়াসসার বলেছিলেন, চক্রান্তকারীরা সত্যকে ঠেকাতে আর মিথ্যাকে মজবুত করতে চায়। ৮৬:১৬ আয়াতের ব্যাখ্যায় মুয়াসসার বলে, সত্য প্রকাশিত হবেই। ইবন কাসীর বলেছিলেন, চক্রান্তকারীরা মানুষকে কুরআন থেকে সরিয়ে নিতে কাজ করে। জবাবের ব্যাখ্যায় তিনি বলেন, সফল হবে মুমিনরা। তাদের চক্রান্তের কথা আগে এসেছে, বেশি শব্দেও এসেছে, কিন্তু শেষ কথা তাদের নয়। এরপর ৮৬:১৭ আয়াত নবী ﷺ-কে একটি নির্দেশ দেয়। মুয়াসসার তার অর্থ করে: তাদের শাস্তির জন্য তাড়াহুড়া কোরো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report, Not a Warrant",
          "bn": "বিবরণ, ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes those who opposed the Messenger ﷺ and the Qur'an he brought: in the commentators' words, deniers of Allah and His Messenger, enemies of Allah, the mushrikun of Makkah. It reports what they did and what Allah answers. It licenses nothing against any living person or community. It is not a key for naming some present-day group as the plotters of 86:15, and it gives no reader the role that 86:16 gives to Allah alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তাদের বর্ণনা দেয়, যারা রাসূল ﷺ আর তাঁর আনা কুরআনের বিরোধিতা করেছিল। তাফসীরকারদের ভাষায় তারা আল্লাহ ও তাঁর রাসূলকে অস্বীকারকারী, আল্লাহর শত্রু, মক্কার মুশরিক। আয়াত জানায় তারা কী করেছিল আর আল্লাহ কী জবাব দেন। কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো দলকে ৮৬:১৫ আয়াতের চক্রান্তকারী বলে দাগিয়ে দেওয়ার চাবিও এটা নয়। আর ৮৬:১৬ আয়াত যে ভূমিকা শুধু আল্লাহর জন্য রেখেছে, কোনো পাঠককে তা দেয় না।"
          },
          {
            "en": "Two further limits. None of the commentaries consulted here attaches a hadith or an occasion of revelation to this verse, so this article cites neither. And none of them turns the verse into a general theory of hidden conspiracies. They keep to the plotters the surah means and to the truth those plotters opposed. A reader who takes the verse as a reason to see plots behind every event has moved away from what it says, which is about opposition to the Book and nothing wider.",
            "bn": "আরও দুটি সীমা আছে। এখানে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস বা নাজিলের প্রেক্ষাপট যুক্ত করেনি। তাই এই লেখাও কোনোটি উল্লেখ করছে না। তাছাড়া কোনো তাফসীরকারই আয়াতটাকে গোপন ষড়যন্ত্রের কোনো সাধারণ তত্ত্ব বানাননি। সূরা যাদের কথা বলছে, তাঁরা সেই চক্রান্তকারীদের মধ্যেই থাকেন, আর থাকেন সেই সত্যের প্রসঙ্গে, যার বিরোধিতা তারা করেছিল। যে পাঠক এ আয়াত দেখে প্রতিটি ঘটনার পেছনে চক্রান্ত খোঁজেন, তিনি আয়াতের কথা থেকে সরে গেছেন। আয়াতের কথা কিতাবের বিরোধিতা নিয়ে, এর চেয়ে বড় কিছু নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping Inside and Outside One",
          "bn": "ভেতর আর বাইরে এক রাখা"
        },
        "p": [
          {
            "en": "What does a believer take from three words about other people's plotting? First, a steadiness that comes from the order of the two verses. The plot is real; the Qur'an does not pretend the truth goes unopposed. But the plot is named and answered at once. The believer who watches the truth being pushed back is not told to despair or to match scheme with scheme. He is told that the opposition is seen and answered, and, two verses later, to wait.",
            "bn": "অন্যদের চক্রান্ত নিয়ে তিনটি শব্দ থেকে একজন মুমিন কী নেবেন? প্রথমত, দুই আয়াতের ক্রম থেকে আসা এক ধরনের স্থিরতা। চক্রান্ত বাস্তব। সত্যের কোনো বিরোধী নেই, কুরআন এমন ভান করে না। কিন্তু চক্রান্তের নাম নেওয়া আর জবাব দেওয়া, দুটোই ঘটে একসঙ্গে। যে মুমিন দেখছেন সত্যকে ঠেলে সরানো হচ্ছে, তাঁকে হতাশ হতে বলা হয়নি। চক্রান্তের পাল্টা চক্রান্ত করতেও বলা হয়নি। তাঁকে জানানো হয়েছে, বিরোধিতা আল্লাহর চোখের সামনে, আর তার জবাব দেওয়া হয়েছে। দুই আয়াত পরে তাঁকে বলা হয়েছে অপেক্ষা করতে।"
          },
          {
            "en": "Second, a mirror. As-Sa'di and al-Muyassar define the plot by its aim: to push back the truth and prop up falsehood. That aim is not reserved for the opponents of the first generation. Any of us can argue against a ruling we know is right because it costs us, or arrange matters so that what we prefer stands and what is true is quietly set aside. The verse is not describing us. It gives us a measure to check ourselves by.",
            "bn": "দ্বিতীয়ত, একটা আয়না। সা'দী ও মুয়াসসার চক্রান্তকে চিনিয়ে দেন তার উদ্দেশ্য দিয়ে: সত্যকে ঠেকানো আর মিথ্যাকে মজবুত করা। এই উদ্দেশ্য শুধু প্রথম যুগের বিরোধীদের জন্য তোলা নেই। আমরা যে কেউ এমন বিধানের বিরুদ্ধে তর্ক করতে পারি, যা ঠিক বলে জানি, কিন্তু মানলে নিজের ক্ষতি। অথবা এমনভাবে সব গুছিয়ে নিতে পারি, যাতে নিজের পছন্দটা টিকে যায় আর সত্যটা নিঃশব্দে একপাশে সরে যায়। আয়াতটি আমাদের বর্ণনা দিচ্ছে না। তবে নিজেকে মেপে দেখার একটা মাপকাঠি দিচ্ছে।"
          },
          {
            "en": "Third, a caution drawn from al-Baghawi's gloss and the surah's own 86:9. Showing one thing while holding another is the plotter's method, and the Day secrets are tested leaves no room for it. The best answer a reader can give is to keep inside and outside the same: to accept the decisive word of 86:13 openly and in private alike, and to leave the plots of others to the One who has already said that He, too, plans.",
            "bn": "তৃতীয়ত, বাগাভীর ব্যাখ্যা আর সূরার নিজের ৮৬:৯ আয়াত থেকে নেওয়া একটা সতর্কতা। ভেতরে এক জিনিস রেখে বাইরে আরেক জিনিস দেখানো চক্রান্তকারীর কৌশল। আর যেদিন গোপন বিষয় যাচাই হবে, সেদিন এই কৌশলের কোনো জায়গা থাকবে না। পাঠকের সবচেয়ে ভালো জবাব হলো ভেতর আর বাইরে এক রাখা। ৮৬:১৩ আয়াতের চূড়ান্ত বাণীকে প্রকাশ্যে আর গোপনে সমানভাবে মেনে নেওয়া। আর অন্যদের চক্রান্তের ভার ছেড়ে দেওয়া তাঁর হাতে, যিনি আগেই জানিয়ে দিয়েছেন, তিনিও কৌশল করছেন।"
          }
        ]
      }
    ]
  },
  "86:17": {
    "sections": [
      {
        "h": {
          "en": "Where Surat at-Tariq Ends",
          "bn": "সূরা আত-তারিক যেখানে থামে"
        },
        "p": [
          {
            "en": "Fa-mahhili l-kafirina amhilhum ruwayda: so give respite to the disbelievers; respite them a little. The verse has four Arabic words, and it is the last verse of the surah. At-Tabari closes his commentary on it with the words: the end of the tafsir of the surah of the sky and the night-comer. Ibn Kathir, al-Qurtubi and as-Sa'di each mark the same close in their own phrasing. The surah that began with an oath by the sky and its star ends on a command about time.",
            "bn": "ফা-মাহহিলিল কাফিরীনা আমহিলহুম রুওয়াইদা: কাজেই কাফিরদের অবকাশ দিন, তাদের অল্প কিছুক্ষণ অবকাশ দিন। আরবিতে চারটি শব্দ, আর এটিই সূরার শেষ আয়াত। তাবারী এর ব্যাখ্যা শেষ করেন এই কথায়: আকাশ ও রাতের আগন্তুকের সূরার তাফসীর এখানে শেষ। ইবন কাসীর, কুরতুবী ও সা'দীও নিজ নিজ ভাষায় একই সমাপ্তির কথা জানান। যে সূরা শুরু হয়েছিল আকাশ আর তার তারার শপথ দিয়ে, তা শেষ হয় সময় নিয়ে এক আদেশে।"
          },
          {
            "en": "The command answers what comes just before it. In 86:15 the deniers plot a plot, and in 86:16 Allah says that He too plots a plot. The article on 86:15 has already discussed both of these verses and who the plotters were. What 86:17 adds is an instruction about the waiting between the two plots and their outcome. Al-Muyassar, which explains 86:15 to 86:17 together, runs straight from Allah's plot to make the truth manifest, even though the disbelievers dislike it, into the command: so do not seek to hasten their punishment.",
            "bn": "আদেশটি ঠিক আগের কথার জবাব। ৮৬:১৫ আয়াতে অস্বীকারকারীরা ষড়যন্ত্র করে, আর ৮৬:১৬ আয়াতে আল্লাহ বলেন, তিনিও কৌশল করছেন। ষড়যন্ত্রকারী কারা আর দুই আয়াতের কথা কী, ৮৬:১৫-এর প্রবন্ধে সে আলোচনা হয়ে গেছে। ৮৬:১৭ যোগ করে অপেক্ষার নির্দেশ: দুই কৌশল আর তার পরিণতির মাঝের সময়টা কীভাবে কাটবে। মুয়াসসার ৮৬:১৫ থেকে ৮৬:১৭ পর্যন্ত এক টানে ব্যাখ্যা করে। সেখানে কাফিররা অপছন্দ করলেও সত্যকে প্রকাশ করার জন্য আল্লাহর কৌশলের কথা বলেই সরাসরি আসে আদেশটি: কাজেই তাদের শাস্তি তাড়াতাড়ি চাইবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb in Two Forms",
          "bn": "এক ক্রিয়ার দুই রূপ"
        },
        "p": [
          {
            "en": "The command is given twice, first as mahhil and then as amhil. Al-Qurtubi says the second, amhilhum, is ta'kid, emphasis, and that mahhala and amhala carry one meaning, in the way that nazzala and anzala both mean to send down. Al-Baghawi gives the same pairing in a short line: the meaning of mahhil and amhil is give time and do not hurry. So the verse does not issue two different orders. It says one thing and then says it again in a second form of the same root.",
            "bn": "আদেশটা আসে দুবার, প্রথমে 'মাহহিল', তারপর 'আমহিল'। কুরতুবী বলেন, দ্বিতীয়টি অর্থাৎ 'আমহিলহুম' হলো তাকীদ, জোর দেওয়া। তাঁর মতে মাহহালা আর আমহালা একই অর্থ বহন করে, যেমন নাযযালা আর আনযালা দুটোরই মানে নাযিল করা। বাগাভীও ছোট্ট এক বাক্যে একই জোড়া দেখান: মাহহিল আর আমহিলের মানে, সময় দিন, তাড়াহুড়া করবেন না। কাজেই আয়াতে দুটি আলাদা হুকুম নেই। একই কথা বলা হয়েছে, তারপর একই ধাতুর আরেক রূপে কথাটা আবার বলা হয়েছে।"
          },
          {
            "en": "Al-Qurtubi then sets out the word's family. Amhalahu means he gave him time; the noun is al-mahla, a respite; al-istimhal is asking for time. Tamahhala fi amrihi means he was deliberate in his affair, and the Arabs say mahlan ya fulan, meaning gently, and be still. He also records a related form for standing straight and upright, and for calm and slackness. Across the family runs one thread: slowness that is chosen, not forced. That is the colour the verse gives to the waiting it commands.",
            "bn": "এরপর কুরতুবী শব্দটির পুরো পরিবার সাজিয়ে দেন। আমহালাহু মানে তাকে সময় দিল। বিশেষ্য হলো মাহলা, অর্থাৎ অবকাশ। ইসতিমহাল মানে সময় চাওয়া। তামাহহালা ফী আমরিহি মানে কাজে সে ধীরস্থির থাকল। আরবরা বলে 'মাহলান ইয়া ফুলান', অর্থাৎ আস্তে, শান্ত হও। সোজা হয়ে দাঁড়ানো এবং স্থিরতা ও শিথিলতার জন্য একটি সম্পর্কিত রূপের কথাও তিনি লেখেন। গোটা পরিবারে একটাই সুতো: এমন ধীরতা, যা বাধ্য হয়ে নয়, বেছে নেওয়া। আয়াত যে অপেক্ষার আদেশ দেয়, তার রংও এটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Told Not to Hasten",
          "bn": "তাড়াহুড়া না করার আদেশ"
        },
        "p": [
          {
            "en": "At-Tabari names whom the verse addresses: Allah, exalted be His mention, is saying to His Prophet Muhammad ﷺ, give respite, O Muhammad, to the disbelievers, and do not hasten against them. Ibn Kathir's gloss is close: wait for them and do not be in haste concerning them. Al-Muyassar speaks to the Messenger directly: do not hasten against them, O Messenger, by asking for the punishment to be sent down on them; rather, give them respite and wait for them a little.",
            "bn": "কাকে বলা হচ্ছে, তাবারী তা স্পষ্ট করেন: মহিমান্বিত আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন, হে মুহাম্মাদ, কাফিরদের অবকাশ দিন, তাদের বিরুদ্ধে তাড়াহুড়া করবেন না। ইবন কাসীরের ব্যাখ্যাও কাছাকাছি: তাদের জন্য অপেক্ষা করুন, তাদের ব্যাপারে তাড়াহুড়া করবেন না। মুয়াসসার সরাসরি রাসূলকে সম্বোধন করে: হে রাসূল, তাদের উপর শাস্তি নাযিলের আবেদন করে তাড়াহুড়া করবেন না। বরং তাদের অবকাশ দিন, অল্প কিছুদিন তাদের জন্য অপেক্ষা করুন।"
          },
          {
            "en": "Al-Qurtubi's wording takes the instruction inward: delay them, and do not ask Allah to hasten their destruction, and be content with what He arranges in their affair. So the respite here is not a power the Prophet ﷺ holds over the deniers. The commentators read it as restraint in what he asks for. The punishment, if it comes, is Allah's to send; the time is Allah's to set. What is asked of the Messenger is that he leave both where they belong and accept the arrangement.",
            "bn": "কুরতুবীর ভাষায় আদেশটা ভেতরের দিকে ঘুরে যায়: তাদের পিছিয়ে দিন, আল্লাহর কাছে তাদের ধ্বংস তাড়াতাড়ি চাইবেন না, আর তাদের ব্যাপারে তিনি যা ব্যবস্থা করেন তাতে সন্তুষ্ট থাকুন। তাহলে এখানে অবকাশ এমন কোনো ক্ষমতা নয়, যা নবী ﷺ অস্বীকারকারীদের উপর খাটান। তাফসীরকারেরা একে পড়েন তাঁর চাওয়ার সংযম হিসেবে। শাস্তি যদি আসে, তা পাঠাবেন আল্লাহ। সময়ও ঠিক করবেন আল্লাহ। রাসূলের কাছে চাওয়া হচ্ছে, এ দুটো যেখানে থাকার সেখানে রেখে দিন, আর আল্লাহর ব্যবস্থা মেনে নিন।"
          },
          {
            "en": "The commentators differ only in emphasis. At-Tabari and Ibn Kathir speak of not hurrying against the deniers. Al-Muyassar names the specific hurry: asking for the punishment to come down. Al-Qurtubi adds a positive duty to the negative one: contentment with Allah's arrangement. None of them turns the command into a reproach, and none says the Prophet ﷺ had asked for anything. They gloss it as guidance for the time of waiting, and this article reads it the same way.",
            "bn": "তাফসীরকারদের মধ্যে পার্থক্য শুধু জোরের জায়গায়। তাবারী ও ইবন কাসীর বলেন, অস্বীকারকারীদের বিরুদ্ধে তাড়াহুড়া না করার কথা। মুয়াসসার নির্দিষ্ট করে বলে কোন তাড়াহুড়া: শাস্তি নাযিলের আবেদন। কুরতুবী 'না'-এর সঙ্গে একটা 'হ্যাঁ'-ও যোগ করেন: আল্লাহর ব্যবস্থায় সন্তুষ্ট থাকা। তাঁদের কেউ আদেশটাকে তিরস্কার বানান না, আর নবী ﷺ কিছু চেয়েছিলেন, এমন কথাও কেউ বলেন না। তাঁরা একে অপেক্ষার সময়ের দিকনির্দেশনা হিসেবে ব্যাখ্যা করেন। এ প্রবন্ধও একে সেভাবেই পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Soon, or for a Short While",
          "bn": "শিগগিরই, নাকি অল্প সময়"
        },
        "p": [
          {
            "en": "The last word, ruwayda, is where the early authorities part. At-Tabari relays, through his chain to Ibn 'Abbas, that it means qariban, near. Through another chain he relays from Qatada that ar-ruwayd means al-qalil, little. Al-Qurtubi gives both names in the same order: near, from Ibn 'Abbas; little, from Qatada. Neither commentator rules between them. They are close in effect but not the same, and each points the reader's attention at a different part of the waiting.",
            "bn": "শেষ শব্দ 'রুওয়াইদা'-তে এসে প্রথম যুগের ব্যাখ্যাকারদের পথ আলাদা হয়। তাবারী নিজের সনদে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এর অর্থ 'কারীবান', নিকটে। আরেক সনদে তিনি কাতাদা থেকে আনেন, 'আর-রুওয়াইদ' মানে 'আল-কালীল', অল্প। কুরতুবীও একই ক্রমে দুজনের নাম দেন: নিকটে, ইবন আব্বাসের মত; অল্প, কাতাদার মত। দুজনের কেউই এর মধ্যে ফয়সালা করেন না। ফলের দিক থেকে কাছাকাছি হলেও কথা দুটো এক নয়। প্রত্যেকটি পাঠকের চোখ টেনে নেয় অপেক্ষার ভিন্ন একটা দিকে।"
          },
          {
            "en": "Near measures the distance to the end: what they are waiting for is not far off. Little measures the length of the respite itself: the time granted is short. Most of the later glosses take the second sense. Ibn Kathir, al-Baghawi, as-Sa'di and al-Muyassar all write qalilan, and al-Qurtubi spells out the construction as amhilhum imhalan qalilan, respite them with a little respite. At-Tabari's own paraphrase uses a word for a brief moment: respite them a short while.",
            "bn": "'নিকটে' মাপে শেষ পর্যন্ত দূরত্ব: যে পরিণতির অপেক্ষা, তা বেশি দূরে নয়। 'অল্প' মাপে অবকাশের দৈর্ঘ্য: যে সময় দেওয়া হচ্ছে, তা ছোট। পরের দিকের বেশিরভাগ ব্যাখ্যা দ্বিতীয় অর্থটা নেয়। ইবন কাসীর, বাগাভী, সা'দী ও মুয়াসসার সবাই লেখেন 'কালীলান', অল্প। কুরতুবী বাক্যের গঠন খুলে দেখান: আমহিলহুম ইমহালান কালীলান, তাদের অল্প অবকাশ দিন। তাবারীর নিজের ব্যাখ্যায় আছে ক্ষণিক সময় বোঝানোর একটি শব্দ: তাদের অল্প কিছুক্ষণ অবকাশ দিন।"
          },
          {
            "en": "At-Tabari then adds what the little while is for: and wait for them until the appointed time, which is the time when the vengeance comes down on them. So in his reading the respite has an end fixed in advance. He also notes that the people of interpretation said the like, and then lists the reports of Ibn 'Abbas, Qatada and Ibn Zayd under that heading. He presents both senses of ruwayd as in line with his own reading, and leaves the reader to hold them together.",
            "bn": "এরপর তাবারী জানান, অল্প সময়টা কিসের জন্য: নির্ধারিত সময় পর্যন্ত তাদের জন্য অপেক্ষা করুন, আর তা হলো তাদের উপর প্রতিশোধ নেমে আসার সময়। অর্থাৎ তাঁর পাঠে অবকাশের একটা শেষ আছে, যা আগে থেকেই ঠিক করা। তিনি এটাও বলেন, তাফসীরবিদরাও এমনই বলেছেন। তারপর সেই শিরোনামের নিচে ইবন আব্বাস, কাতাদা ও ইবন যায়দের বর্ণনা সাজিয়ে দেন। 'রুওয়াইদ'-এর দুই অর্থকেই তিনি নিজের পাঠের সঙ্গে মিলিয়ে দেখান, আর দুটোকে একসঙ্গে ধরে রাখার ভার পাঠকের উপর ছেড়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for a Gentle Pace",
          "bn": "ধীর চালের একটি শব্দ"
        },
        "p": [
          {
            "en": "Al-Qurtubi traces ruwayd further back. In the speech of the Arabs, he says, it is the diminutive of rawd, and he notes that Abu 'Ubayd said the same. He quotes a line of verse, which he assigns to al-Jumuh az-Zafari, describing one, spoken of as she, whose tread barely dents the sandy valley floor: as if she were one swaying with drink, walking 'ala rawd. He glosses the phrase as 'ala mahl, at a slow pace. The word for respite in the verse and the word for slowness in the poem meet here.",
            "bn": "কুরতুবী 'রুওয়াইদ'-এর শিকড় আরও পেছনে খোঁজেন। তিনি বলেন, আরবদের ভাষায় এটি 'রাওদ'-এর ক্ষুদ্রতাবাচক রূপ, আর আবূ উবাইদও এ কথাই বলেছেন। তিনি একটি কবিতার চরণ আনেন, যা তিনি জুমূহ আয-যাফারীর বলে উল্লেখ করেন। চরণটিতে যার কথা, তার পায়ের চাপে বালুময় উপত্যকায় দাগ পড়ে না বললেই চলে: যেন নেশায় টলতে থাকা কেউ 'আলা রাওদ' হেঁটে চলেছে। কুরতুবী এর ব্যাখ্যা দেন 'আলা মাহল', অর্থাৎ ধীর পায়ে। আয়াতের অবকাশের শব্দ আর কবিতার ধীরতার শব্দ এখানে এসে মিলে যায়।"
          },
          {
            "en": "He then gives a longer grammatical note and closes it by saying that al-Jawhari said all of it. Ruwayd is explained as mahlan, gently, and ruwaydaka as amhil, give time. It is a contracted diminutive of irwad, the verbal noun of arwada, yurwidu. It has four uses: as a verbal noun standing for a command, ruwayda 'Amran, give 'Amr time; as an adjective, they travelled at a gentle pace; as a circumstantial word, the people travelled gently; and as a verbal noun in a construct phrase, which he compares to fa-darba r-riqab in 47:4.",
            "bn": "এরপর তিনি ব্যাকরণের একটি দীর্ঘ টীকা দেন, আর শেষে বলেন, এর পুরোটাই জাওহারীর কথা। 'রুওয়াইদ'-এর ব্যাখ্যা 'মাহলান', আস্তে। 'রুওয়াইদাকা' মানে 'আমহিল', সময় দাও। শব্দটি 'ইরওয়াদ'-এর সংক্ষেপিত ক্ষুদ্রতাবাচক রূপ, যা আরওয়াদা ইউরউইদু ক্রিয়ার মূল বিশেষ্য। এর ব্যবহার চারটি। আদেশের জায়গায় বসা ক্রিয়া-বিশেষ্য: রুওয়াইদা আমরান, আমরকে সময় দাও। বিশেষণ: তারা ধীর চালে চলল। অবস্থাবাচক: লোকেরা ধীরে ধীরে চলল। আর সম্বন্ধপদে মূল বিশেষ্য, যাকে তিনি ৪৭:৪ আয়াতের 'ফা-দারবার রিকাব'-এর সঙ্গে তুলনা করেন।"
          },
          {
            "en": "Which use is in the verse? Al-Qurtubi names one first: it describes the verbal noun, so that the sense is a gentle respite, imhalan ruwaydan. Then he allows a second: it may be circumstantial, so that the sense is: give them respite while not hastening the punishment for them. The first says something about the kind of waiting; the second says something about the one who waits. Al-Qurtubi puts the first forward and keeps the second as permitted, and both fit the command.",
            "bn": "আয়াতে তাহলে কোন ব্যবহার? কুরতুবী প্রথমে একটির কথা বলেন: এটি মূল বিশেষ্যের বিশেষণ, তখন অর্থ হবে ধীর ও কোমল অবকাশ, ইমহালান রুওয়াইদান। এরপর দ্বিতীয়টিকেও বৈধ বলেন: এটি অবস্থাবাচক হতে পারে, তখন অর্থ: তাদের শাস্তি তাড়াতাড়ি না চেয়ে তাদের অবকাশ দিন। প্রথমটি বলে অপেক্ষাটা কেমন। দ্বিতীয়টি বলে, যিনি অপেক্ষা করছেন তিনি কেমন থাকবেন। কুরতুবী প্রথমটিকে সামনে রাখেন, দ্বিতীয়টিকে অনুমোদিত হিসেবে রেখে দেন। দুটোই আদেশের সঙ্গে খাপ খায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Respite That Is a Warning",
          "bn": "অবকাশের ভেতরে হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "The same words read differently depending on who hears them. To the Prophet ﷺ they are an instruction to wait. About the deniers, al-Baghawi relays a short comment from Ibn 'Abbas on fa-mahhili l-kafirin: this is a threat from Allah, mighty and majestic, to them. On that reading the respite is not a pardon. It is time given, and the giving is itself a warning. The verse that calms one listener is meant to unsettle another.",
            "bn": "একই কথা শ্রোতাভেদে ভিন্নভাবে পড়া হয়। নবী ﷺ-এর জন্য এ হলো অপেক্ষার নির্দেশ। আর অস্বীকারকারীদের ব্যাপারে বাগাভী 'ফা-মাহহিলিল কাফিরীন' প্রসঙ্গে ইবন আব্বাস (রাঃ)-এর একটি ছোট মন্তব্য আনেন: এটি তাদের প্রতি মহান ও পরাক্রমশালী আল্লাহর পক্ষ থেকে হুমকি। এই পাঠে অবকাশ মানে ক্ষমা নয়। এ হলো সময় দেওয়া, আর সময় দেওয়াটাই এক সতর্কবার্তা। যে আয়াত এক শ্রোতাকে শান্ত করে, তা আরেক শ্রোতাকে নাড়া দেওয়ার জন্যই।"
          },
          {
            "en": "Ibn Kathir completes the thought from the Prophet's ﷺ side: a little, and you will see what befalls them of punishment, chastisement, penalty and destruction. He links it to 31:24, where Allah says He lets such people enjoy themselves a little and then drives them to a heavy punishment. Al-Muyassar uses almost the same words: you will see what comes down on them. As-Sa'di turns the knowing toward the deniers themselves: they will know the outcome of their affair when the punishment comes down on them.",
            "bn": "ইবন কাসীর নবী ﷺ-এর দিক থেকে কথাটা পূর্ণ করেন: অল্প সময়, তারপর আপনি দেখবেন তাদের উপর কী আযাব, শাস্তি, দণ্ড আর ধ্বংস নেমে আসে। তিনি একে জুড়ে দেন ৩১:২৪ আয়াতের সঙ্গে, যেখানে আল্লাহ বলেন, এমন লোকদের তিনি অল্প কিছুকাল ভোগ করতে দেন, তারপর তাদের কঠিন আযাবের দিকে ঠেলে নিয়ে যান। মুয়াসসারও প্রায় একই ভাষায় বলে: তাদের উপর কী নেমে আসে, আপনি দেখবেন। সা'দী জানার কথাটা অস্বীকারকারীদের দিকেই ফিরিয়ে দেন: শাস্তি যখন নামবে, তখন তারা নিজেদের পরিণতি জানতে পারবে।"
          },
          {
            "en": "So the commentators place two kinds of seeing at the end of the little while. The Prophet ﷺ will see, in Ibn Kathir's and al-Muyassar's wording; the deniers will know, in as-Sa'di's. None of them says what form that end takes in this passage beyond the words punishment and destruction. The next section turns to those who do name an event, and keeps their reading as theirs.",
            "bn": "অর্থাৎ তাফসীরকারেরা অল্প সময়ের শেষে দুই রকম দেখার কথা রাখেন। ইবন কাসীর ও মুয়াসসারের ভাষায় দেখবেন নবী ﷺ। সা'দীর ভাষায় জানবে অস্বীকারকারীরা। এ আলোচনায় তাঁরা আযাব ও ধ্বংস শব্দ দুটোর বাইরে সেই পরিণতির রূপ নিয়ে কিছু বলেন না। পরের অংশে আসছে তাঁদের কথা, যাঁরা একটি নির্দিষ্ট ঘটনার নাম নেন। সেটাও তাঁদের পাঠ হিসেবেই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Badr and the Later Command",
          "bn": "বদর ও পরের নির্দেশ"
        },
        "p": [
          {
            "en": "Three sources say where the respite ended for the Prophet's ﷺ own opponents. Al-Baghawi: Allah seized them on the day of Badr, and the respite was abrogated by the verse of the sword. Al-Qurtubi also says the verse was later abrogated by the verse of the sword, and quotes a clause from 9:5 to identify it. At-Tabari relays from Ibn Zayd: give them respite and do not hurry against them, until, when Allah willed to take victory over them, He commanded him to strive against them, to fight them and to be stern with them.",
            "bn": "নবী ﷺ-এর নিজের বিরোধীদের জন্য অবকাশ কোথায় শেষ হলো, তিনটি উৎস তা বলে। বাগাভী: বদরের দিন আল্লাহ তাদের পাকড়াও করলেন, আর তরবারির আয়াত দিয়ে অবকাশের হুকুম রহিত হলো। কুরতুবীও বলেন, পরে তরবারির আয়াত এ আয়াতকে রহিত করেছে, আর সেটি চেনাতে তিনি ৯:৫ আয়াতের একটি অংশ উদ্ধৃত করেন। তাবারী ইবন যায়দ থেকে বর্ণনা করেন: তাদের অবকাশ দিন, তাদের বিরুদ্ধে তাড়াহুড়া করবেন না। শেষে আল্লাহ যখন তাদের উপর বিজয় দিতে চাইলেন, তখন নবীকে তাদের বিরুদ্ধে জিহাদ করতে, লড়াই করতে আর কঠোর হতে আদেশ দিলেন।"
          },
          {
            "en": "This is the commentators' historical reading of one episode: the Makkan deniers who opposed the Prophet ﷺ in his lifetime, and how the waiting with them came to an end. At-Tabari, Ibn Kathir, as-Sa'di and al-Muyassar gloss the verse without mentioning abrogation or Badr. The article on 73:11 already treats the related command mahhilhum qalila and the views on where its little while ended, and is not repeated here.",
            "bn": "এটি একটি নির্দিষ্ট অধ্যায় নিয়ে তাফসীরকারদের ঐতিহাসিক পাঠ: মক্কার যে অস্বীকারকারীরা নবী ﷺ-এর জীবদ্দশায় তাঁর বিরোধিতা করেছিল, আর তাদের সঙ্গে অপেক্ষার পর্ব কীভাবে শেষ হলো। তাবারী, ইবন কাসীর, সা'দী ও মুয়াসসার এ আয়াতের ব্যাখ্যায় রহিত হওয়া বা বদরের কথা তোলেন না। এর কাছাকাছি আদেশ 'মাহহিলহুম কালীলা' এবং তার অল্প সময় কোথায় শেষ হলো, সে নিয়ে মতামত ৭৩:১১-এর প্রবন্ধে আলোচিত হয়েছে। এখানে তার পুনরাবৃত্তি করা হলো না।"
          },
          {
            "en": "One limit needs stating in plain words. The verse speaks about the deniers who plotted against the Prophet ﷺ and the Qur'an, and it describes what the text describes. It gives no reader today a list of people whose ruin to expect, and no warrant to act against any living person or community. The decision about time and outcome is given to Allah. None of the tafsirs consulted attaches a hadith or an occasion of revelation to this verse, so the article cites neither.",
            "bn": "একটা সীমা পরিষ্কার ভাষায় বলে রাখা দরকার। আয়াতটি সেই অস্বীকারকারীদের কথা বলে, যারা নবী ﷺ ও কুরআনের বিরুদ্ধে ষড়যন্ত্র করেছিল, আর পাঠ যা বর্ণনা করে, আয়াত শুধু তা-ই বর্ণনা করে। আজকের কোনো পাঠককে এ আয়াত এমন কোনো তালিকা দেয় না, যাদের ধ্বংসের অপেক্ষা করতে হবে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও দেয় না। সময় আর পরিণতির সিদ্ধান্ত আল্লাহর হাতে। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস বা শানে নুযূল যুক্ত করে না, তাই এ প্রবন্ধে দুটোর কোনোটিই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Without a Deadline",
          "bn": "সময় বেঁধে না দেওয়া ধৈর্য"
        },
        "p": [
          {
            "en": "For a later reader, the verse offers a discipline more than a forecast. When you stand for what is right and meet opposition, the pull is to want the matter closed now, and closed in a way you can watch. Al-Qurtubi's gloss names the remedy: do not ask Allah to hasten their destruction, and be content with what He arranges. The family of the root adds its own note. Tamahhul is deliberateness, and mahlan is said to someone who needs to slow down. Firmness on the truth and an unhurried heart are meant to go together.",
            "bn": "পরের যুগের পাঠকের জন্য আয়াতটি ভবিষ্যদ্বাণীর চেয়ে বেশি এক অনুশীলন। হকের পক্ষে দাঁড়িয়ে যখন বিরোধিতার মুখে পড়েন, মন চায় বিষয়টা এখনই মিটে যাক, আর এমনভাবে মিটুক যাতে চোখের সামনে দেখা যায়। কুরতুবীর ব্যাখ্যায় এর প্রতিকার আছে: আল্লাহর কাছে তাদের ধ্বংস তাড়াতাড়ি চাইবেন না, আর তিনি যা ব্যবস্থা করেন তাতে সন্তুষ্ট থাকুন। ধাতুর পরিবারও নিজের কথা যোগ করে। তামাহহুল মানে ধীরস্থিরতা, আর 'মাহলান' বলা হয় তাকে, যার একটু থামা দরকার। হকের উপর অটলতা আর তাড়াহুড়াহীন মন, দুটো একসঙ্গেই চলার কথা।"
          },
          {
            "en": "The verse can also be read from the other side. Ibn 'Abbas heard a threat in it, and Ibn Kathir set it beside 31:24, the brief enjoyment before a heavy end. Anyone who is being given time, while persisting in what he knows is wrong, has no reason to take the quiet for approval. The respite in this verse has a term set by Allah. Between the plot of 86:15 and that term, the surah asks one thing of the believer: wait gently, and leave the hour to Him.",
            "bn": "আয়াতটি উল্টো দিক থেকেও পড়া যায়। ইবন আব্বাস (রাঃ) এতে হুমকি শুনেছেন, আর ইবন কাসীর একে রেখেছেন ৩১:২৪ আয়াতের পাশে, যেখানে কঠিন পরিণতির আগে অল্প কিছুকাল ভোগের কথা। যে জেনেশুনে অন্যায়ে লেগে আছে, অথচ তাকে সময় দেওয়া হচ্ছে, সে যেন এই নীরবতাকে সম্মতি না ভাবে। এ আয়াতের অবকাশের একটা মেয়াদ আছে, যা আল্লাহ ঠিক করে রেখেছেন। ৮৬:১৫-এর ষড়যন্ত্র আর সেই মেয়াদের মাঝখানে সূরাটি মুমিনের কাছে একটা জিনিসই চায়: ধীরে, শান্ত মনে অপেক্ষা করুন, আর সময়টা তাঁর হাতে ছেড়ে দিন।"
          }
        ]
      }
    ]
  }
});
