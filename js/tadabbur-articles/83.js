/**
 * Tadabbur long-form articles — surah 83.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "83:1": {
    "sections": [
      {
        "h": {
          "en": "Two Words, No Preface",
          "bn": "ভূমিকা ছাড়াই দুটি শব্দ"
        },
        "p": [
          {
            "en": "Waylun li-l-mutaffifin: woe to those who give short. The verse is two Arabic words. No oath comes before it, no call to the listener, no scene. The first word is a threat, and the second names the people it falls on by a participle built on their act. Only the next two verses, 83:2 and 83:3, say what that act is: taking in full when they receive by measure, and giving short when they measure or weigh for others.",
            "bn": "ওয়াইলুল লিল মুতাফফিফীন: দুর্ভোগ তাদের জন্য, যারা মাপে কম দেয়। আয়াতটি আরবিতে দুটি শব্দ। আগে কোনো শপথ নেই, শ্রোতাকে কোনো ডাক নেই, কোনো দৃশ্যও নেই। প্রথম শব্দটি হুমকি। দ্বিতীয়টি জানিয়ে দেয় হুমকিটা কাদের উপর, আর তাদের নাম দেয় তাদের কাজ থেকেই গড়া একটি শব্দে। কাজটা আসলে কী, তা বলে পরের দুই আয়াত, ৮৩:২ ও ৮৩:৩: অন্যের কাছ থেকে মেপে নেওয়ার সময় পুরো নেওয়া, আর অন্যকে মেপে বা ওজন করে দেওয়ার সময় কম দেওয়া।"
          },
          {
            "en": "Those two verses are their own entries, as is 83:4, which asks whether such people do not think they will be raised. Here the listener hears the woe and the name before the deed. The commentators fill that pause in two ways: some explain wayl, the woe itself; others take apart mutaffif, the name for whoever gives short. Both follow below, with the old dispute over where the surah came down.",
            "bn": "ওই দুই আয়াত আলাদা আলোচনার বিষয়। ৮৩:৪ আয়াতও তাই, যেখানে প্রশ্ন ওঠে, এরা কি ভাবে না যে এদের আবার ওঠানো হবে? এখানে শ্রোতা কাজের কথা শোনার আগেই শোনে দুর্ভোগের কথা আর নামটা। তাফসীরকারেরা এই ফাঁকটা ভরেন দুইভাবে। কেউ বোঝান ওয়াইল, অর্থাৎ দুর্ভোগ শব্দটি। কেউ খুলে দেখান মুতাফফিফ শব্দটি, যে কম দেয় তার নাম। নিচে দুটোই আসছে, সঙ্গে সূরাটি কোথায় নাযিল হয়েছে সে নিয়ে পুরোনো মতভেদও।"
          }
        ]
      },
      {
        "h": {
          "en": "A Valley, or a Threat",
          "bn": "উপত্যকা, নাকি হুমকির শব্দ"
        },
        "p": [
          {
            "en": "At-Tabari's paraphrase puts a place where the word stands. Allah is saying, in his restatement: the valley that flows with the pus of the people of Jahannam, at its bottom, is for those who give short. He attaches no chain or hadith to it here. Al-Qurtubi reports the same picture from Ibn 'Abbas (RA): wayl is a valley in Jahannam in which the pus of the people of the Fire flows.",
            "bn": "তাবারী শব্দটির জায়গায় একটি স্থানের নাম বসিয়ে আয়াতের অর্থ বলেন। তাঁর ভাষায় আল্লাহ বলছেন: জাহান্নামের তলদেশে যে উপত্যকা দিয়ে জাহান্নামীদের পুঁজ বয়ে যায়, তা তাদের জন্য, যারা মাপে কম দেয়। এ জায়গায় এর সঙ্গে কোনো সনদ বা হাদীস তিনি জোড়েন না। কুরতুবী একই ছবি বর্ণনা করেন ইবন আব্বাস (রাঃ) থেকে: ওয়াইল জাহান্নামের এক উপত্যকা, যেখানে আগুনের বাসিন্দাদের পুঁজ বয়ে চলে।"
          },
          {
            "en": "Al-Qurtubi's own first gloss is more general: wayl means severity of punishment in the Hereafter. As-Sa'di calls it a word of punishment and threat, kalimat 'adhab wa wa'id, and says no more. Al-Muyassar opens its paraphrase with 'adhabun shadid, a severe punishment, for those who give short in the measure and the scale. Ibn Kathir's English abridgement speaks of the mutaffifin as those to whom Allah has promised loss and destruction, the ones meant by woe.",
            "bn": "কুরতুবীর নিজের প্রথম ব্যাখ্যাটি আরও সাধারণ: ওয়াইল মানে আখিরাতে কঠিন আযাব। সা'দী একে বলেন আযাব ও হুমকির শব্দ, কালিমাতু আযাবিন ওয়া ওয়াঈদ, এর বেশি কিছু বলেন না। মুয়াসসার আয়াতের ব্যাখ্যা শুরু করে আযাবুন শাদীদ দিয়ে: মাপে আর ওজনে যারা কম দেয় তাদের জন্য কঠিন শাস্তি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ মুতাফফিফীনদের কথা বলে এভাবে: আল্লাহ তাদের ক্ষতি আর ধ্বংসের সতর্কবাণী দিয়েছেন, দুর্ভোগ বলতে তাদেরকেই বোঝানো হয়েছে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the word for its legal force: the expression woe to the curtailers, it says, indicates that the practice is prohibited. The texts consulted here thus give wayl three senses. It is a named place in Jahannam, in at-Tabari and in the report from Ibn 'Abbas (RA); a severe punishment or a threat, in al-Qurtubi, as-Sa'di and al-Muyassar; and a sign of prohibition, in Ma'arif. The valley is their report of the word's meaning, not a hadith.",
            "bn": "মাআরিফুল কুরআন শব্দটির মধ্যে বিধানের দিকটা দেখে। তার মতে, কম মাপকারীদের জন্য দুর্ভোগ, এ কথা ইঙ্গিত দেয় যে কাজটি হারাম। তাহলে এখানে দেখা তাফসীরগুলোতে ওয়াইল শব্দের তিনটি অর্থ পাওয়া যায়। তাবারী আর ইবন আব্বাস (রাঃ)-এর বর্ণনায় এটি জাহান্নামের এক নির্দিষ্ট জায়গা। কুরতুবী, সা'দী আর মুয়াসসারে এটি কঠিন শাস্তি বা হুমকি। মাআরিফে এটি নিষেধের আলামত। উপত্যকার কথাটা শব্দটির অর্থ নিয়ে তাঁদের বর্ণনা, কোনো হাদীস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Stopping Just Below the Brim",
          "bn": "কানার ঠিক নিচে থেমে যাওয়া"
        },
        "p": [
          {
            "en": "At-Tabari traces mutaffif to al-shay' al-tafif, the slight thing, which he defines as the little and the scant. The mutaffif, he writes, is the one who lessens what is owed to the rightful owner, short of the full and complete amount, in measure or in weight. He adds a turn of speech: of people who are level in lineage or number, it is said that they are alike ka-taff al-sa', like a sa' measure that has come close to full and still falls short of it.",
            "bn": "তাবারী মুতাফফিফ শব্দটিকে ফিরিয়ে নেন আশ-শাইউত তাফীফ পর্যন্ত, অর্থাৎ সামান্য জিনিস, যাকে তিনি বলেন অল্প ও নগণ্য। তাঁর কথায় মুতাফফিফ সেই লোক, যে মাপে বা ওজনে হকদারের পাওনা কমিয়ে দেয়, পুরো ও পূর্ণ পরিমাণে পৌঁছাতে দেয় না। সঙ্গে তিনি একটি বাগধারাও আনেন। বংশে বা সংখ্যায় যারা সমান, তাদের সম্পর্কে বলা হয়, তারা কাতাফফিস সা', অর্থাৎ এমন সা' মাপের মতো, যা ভরতে ভরতে প্রায় পূর্ণ হয়েছে, তবু পূর্ণ হয়নি।"
          },
          {
            "en": "Az-Zajjaj explains why the word fits, and both al-Qurtubi and al-Baghawi quote him: whoever does this is called mutaffif because he can hardly steal from the measure and the scale anything but a slight, light thing. Al-Qurtubi's passage also derives the word from taff, the side of a thing. Tifaf, he explains, is what fills a measuring vessel to its edges, and tatfif is reducing the measure by not filling it up to them.",
            "bn": "শব্দটি কেন মানানসই, তা বুঝিয়েছেন যাজ্জাজ, আর কুরতুবী ও বাগাভী দুজনেই তাঁর কথা উদ্ধৃত করেন। এমন লোককে মুতাফফিফ বলা হয়, কারণ মাপের পাত্র আর দাঁড়িপাল্লা থেকে সে সামান্য আর হালকা জিনিস ছাড়া প্রায় কিছুই চুরি করতে পারে না। কুরতুবীর আলোচনায় শব্দটির আরেকটি উৎসও আছে: তাফফ, মানে কোনো জিনিসের কিনারা। তিনি বোঝান, তিফাফ হলো যতটুকু দিয়ে মাপের পাত্র কিনারা পর্যন্ত ভরে। আর তাতফীফ মানে কিনারা পর্যন্ত না ভরে মাপ কমিয়ে দেওয়া।"
          },
          {
            "en": "Al-Qurtubi also records a saying built on the same image of a measure not quite filled, which he introduces only as wa-fi l-hadith, and in the hadith. He gives it no source and no grading, so it is mentioned here and not quoted. Without it, the lexicon's point stands: the mutaffif stops a little short of the brim, and on az-Zajjaj's account his very name records how small the gap is.",
            "bn": "কুরতুবী আরেকটি কথাও উল্লেখ করেন, যা না-ভরা মাপের একই ছবির উপর দাঁড়ানো। তিনি সেটি আনেন শুধু ওয়া ফিল হাদীস, অর্থাৎ হাদীসে আছে, এটুকু বলে। কোনো উৎস বা মান তিনি দেন না, তাই এখানে কথাটির শুধু উল্লেখ থাকল, উদ্ধৃতি নয়। ওটা ছাড়াই অভিধানের কথা স্পষ্ট: মুতাফফিফ কানার একটু নিচে থেমে যায়। যাজ্জাজের ব্যাখ্যা অনুযায়ী তার নামটাই জানিয়ে দেয়, ফাঁকটুকু কত ছোট।"
          }
        ]
      },
      {
        "h": {
          "en": "More In, Less Out",
          "bn": "নেওয়ায় বেশি, দেওয়ায় কম"
        },
        "p": [
          {
            "en": "Ibn Kathir defines the word as it stands in this verse. Tatfif here, he writes in his Arabic, is al-bakhs, cheating, in the measure and the scale, either by increase when a man takes his due from people or by decrease when he pays them theirs. The English abridgement agrees. The fault runs both ways, which 83:2 and 83:3 then spell out.",
            "bn": "ইবন কাসীর শব্দটির সংজ্ঞা দেন এ আয়াতের প্রসঙ্গেই। তাঁর আরবি তাফসীরে আছে: এখানে তাতফীফ মানে মাপে আর ওজনে আল-বাখস, অর্থাৎ ঠকানো। মানুষের কাছ থেকে পাওনা নেওয়ার সময় বাড়িয়ে নিয়ে, অথবা তাদের পাওনা দেওয়ার সময় কমিয়ে দিয়ে। সংক্ষিপ্ত ইংরেজি সংস্করণও একই কথা বলে। দোষটা দুদিকেই চলে, যা ৮৩:২ ও ৮৩:৩ আয়াত খুলে বলে।"
          },
          {
            "en": "At-Tabari's paraphrase names who loses: those who give people less, cheating them of their rights in their measures when they measure for them, or in their weights when they weigh for them, below the full amount owed. Al-Baghawi: those who reduce the measure and the scale and cheat people of their rights. In each, the word concerns somebody else's haqq, their right, and not only grain or goods.",
            "bn": "কে ক্ষতিগ্রস্ত হয়, তাবারীর ব্যাখ্যায় তা স্পষ্ট: যারা মানুষকে কম দেয়, মেপে দেওয়ার সময় মাপে আর ওজন করে দেওয়ার সময় ওজনে তাদের হক মেরে দেয়, যতটুকু পুরো পাওনা তার চেয়ে কম দেয়। বাগাভীর কথায়: যারা মাপ আর ওজন কমিয়ে দেয়, মানুষকে তাদের হক থেকে ঠকায়। দুজনের ব্যাখ্যাতেই শব্দটির বিষয় অন্যের হক, শুধু শস্য বা পণ্য নয়।"
          },
          {
            "en": "Al-Qurtubi records from Ibn al-Qasim that Malik, reciting woe to the mutaffifin, turned it into an instruction for whoever measures: do not give short and do not cheat, but let it run and pour it freely until the measure is full, then release your hand and do not hold it back. He also relays, with the word ruwiya, it is reported, a saying from Ibn 'Umar (RA): the mutaffif is a man who hires the measure knowing he is unjust in his measuring, and the burden of it is on him.",
            "bn": "কুরতুবী ইবনুল কাসিম থেকে বর্ণনা করেন, ইমাম মালিক কম মাপকারীদের জন্য দুর্ভোগ আয়াতটি পড়ে মাপকারীর জন্য একটি নির্দেশ বানিয়ে দেন: কম দিয়ো না, ঠকিয়ো না। ছেড়ে দাও, মাপ পূর্ণ না হওয়া পর্যন্ত খোলা হাতে ঢালো। পূর্ণ হলে হাত ছেড়ে দাও, আটকে রেখো না। রুবিয়া, অর্থাৎ বর্ণিত আছে, এ শব্দে তিনি ইবন উমার (রাঃ)-এর একটি কথাও আনেন: মুতাফফিফ সেই লোক, যে মাপটা ভাড়া নেয় এটা জেনেও যে সে মাপে অন্যায় করে, আর এর গুনাহ তার নিজের ঘাড়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Makkah, Madinah, or Between",
          "bn": "মক্কা, মদীনা, নাকি মাঝপথে"
        },
        "p": [
          {
            "en": "Where the surah came down is disputed, and al-Qurtubi sets out the dispute at its head. It is Makkan, he writes, in the view of Ibn Mas'ud (RA), ad-Dahhak and Muqatil, and Madinan in the view of al-Hasan and 'Ikrimah; it has thirty-six verses. He then adds that Muqatil said it was the first surah revealed in Madinah, and that Ibn 'Abbas (RA) and Qatadah held it Madinan except for eight verses, from inna alladhina ajramu in 83:29 to its end, which are Makkan.",
            "bn": "সূরাটি কোথায় নাযিল হয়েছে তা নিয়ে মতভেদ আছে, আর কুরতুবী সূরার শুরুতেই মতভেদটা সাজিয়ে দেন। তাঁর ভাষায়, ইবন মাসউদ (রাঃ), দাহহাক ও মুকাতিলের মতে এটি মাক্কী, আর হাসান ও ইকরিমার মতে মাদানী। আয়াত ছত্রিশটি। এরপর তিনি যোগ করেন, মুকাতিল বলেছেন এটি মদীনায় নাযিল হওয়া প্রথম সূরা। আর ইবন আব্বাস (রাঃ) ও কাতাদার মতে সূরাটি মাদানী, শুধু ৮৩:২৯ আয়াতের ইন্নাল্লাযীনা আজরামূ থেকে শেষ পর্যন্ত আটটি আয়াত মাক্কী।"
          },
          {
            "en": "Al-Qurtubi gives one more view: al-Kalbi and Jabir ibn Zayd said it came down between Makkah and Madinah. Muqatil's name appears in his passage on both sides, in the Makkan list and for the first surah revealed in Madinah, and al-Qurtubi does not reconcile them. Ma'arif al-Qur'an groups the names differently. It reports Ibn Mas'ud (RA) calling it Makkan, adding that most copies of the Qur'an label it so, and Ibn 'Abbas (RA), Qatadah, Muqatil and ad-Dahhak calling it Madinan with about eight Makkan verses.",
            "bn": "কুরতুবী আরও একটি মত দেন: কালবী আর জাবির ইবন যায়দ বলেছেন, সূরাটি নাযিল হয়েছে মক্কা ও মদীনার মাঝপথে। তাঁর আলোচনায় মুকাতিলের নাম দুদিকেই আছে, একবার মাক্কী মতের তালিকায়, আরেকবার মদীনার প্রথম সূরার কথায়। এ দুটি কথার মিল তিনি দেখান না। মাআরিফুল কুরআন নামগুলো সাজায় অন্যভাবে। তার বর্ণনায় ইবন মাসউদ (রাঃ) একে মাক্কী বলেছেন, আর কুরআনের বেশির ভাগ কপিতে একে মাক্কী লেখা হয়। অন্যদিকে ইবন আব্বাস (রাঃ), কাতাদা, মুকাতিল ও দাহহাক একে মাদানী বলেছেন, তবে প্রায় আটটি আয়াত মাক্কী।"
          },
          {
            "en": "Ibn Kathir and al-Baghawi head the surah as Madinan. Al-Qurtubi also relays from Ibn 'Abbas (RA) that it was the first surah revealed to the Prophet ﷺ the moment he arrived in Madinah, and he quotes al-Farra' that its people are among the fullest in measure to this day. The narration from Ibn 'Abbas (RA) on the verse coming down about the people of Madinah is quoted and discussed under 83:4. Each list here is given as its own tafsir gives it, and none is settled.",
            "bn": "ইবন কাসীর আর বাগাভী সূরার শিরোনামেই একে মাদানী বলে দেন। কুরতুবী ইবন আব্বাস (রাঃ) থেকে এটাও বর্ণনা করেন যে, নবী ﷺ মদীনায় পৌঁছানোর সঙ্গে সঙ্গে তাঁর উপর নাযিল হওয়া প্রথম সূরা এটি। সঙ্গে তিনি ফাররার কথা আনেন, মদীনার লোকেরা আজও মাপে সবচেয়ে পুরো দেওয়া মানুষদের মধ্যে আছে। মদীনার লোকদের নিয়ে আয়াতটি নাযিল হওয়ার যে বর্ণনা ইবন আব্বাস (রাঃ) থেকে এসেছে, তা ৮৩:৪ আয়াতের আলোচনায় উদ্ধৃত হয়েছে। প্রতিটি তালিকা এখানে দেওয়া হলো যার যার তাফসীরে যেমন আছে, কোনোটির পক্ষে রায় দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Man With Two Measures",
          "bn": "দুই মাপের এক লোক"
        },
        "p": [
          {
            "en": "Some reports attach a name to the verse. Al-Qurtubi says a group held that it came down about a man known as Abu Juhaynah, named 'Amr, who kept two sa' measures, taking with the first and giving with the second, and he names Abu Hurayrah (RA) for it. Al-Baghawi has the same figure from as-Suddi: when the Prophet ﷺ came to Madinah, a man there called Abu Juhaynah measured out with one sa' and took in with the other. Neither gives a chain or a grading.",
            "bn": "কিছু বর্ণনা আয়াতটির সঙ্গে একটি নাম জুড়ে দেয়। কুরতুবী বলেন, একদল মনে করেন আয়াতটি নাযিল হয়েছে আবু জুহাইনা নামে পরিচিত এক লোককে নিয়ে, যার নাম আমর। তার কাছে দুটি সা' মাপ ছিল, একটা দিয়ে নিত, আরেকটা দিয়ে দিত। এ কথার জন্য তিনি আবু হুরায়রা (রাঃ)-এর নাম বলেন। বাগাভী একই লোকের কথা আনেন সুদ্দী থেকে: নবী ﷺ মদীনায় এলেন, সেখানে আবু জুহাইনা নামে একজন ছিল, যে একটি সা' দিয়ে মেপে দিত আর অন্যটি দিয়ে মেপে নিত। দুজনের কেউই কোনো সনদ বা মান উল্লেখ করেন না।"
          },
          {
            "en": "Other reports show the verse in use. At-Tabari, and Ibn Kathir after him, carry a report in which a man told 'Abdullah, addressed as Abu 'Abd ar-Rahman, that the people of Madinah give full measure, and he replied that nothing should stop them, since Allah had said this, reciting on to 83:6; Ibn Kathir's chain has an unnamed man in it. Ibn Kathir also relays from Ibn Abi Hatim that Hilal ibn Talq asked Ibn 'Umar (RA) which city measured more fully, and Ibn 'Umar pointed to this verse.",
            "bn": "অন্য কিছু বর্ণনায় দেখা যায় আয়াতটি কীভাবে ব্যবহৃত হয়েছে। তাবারী, আর তাঁর সূত্রে ইবন কাসীর, একটি বর্ণনা আনেন: এক লোক আবু আব্দির রহমান বলে সম্বোধন করে আব্দুল্লাহকে জানাল, মদীনার লোকেরা তো পুরো মাপ দেয়। তিনি বললেন, তাদের পুরো না দেওয়ার কী কারণ থাকতে পারে, আল্লাহ তো এ কথা বলেছেন। তারপর তিনি ৮৩:৬ পর্যন্ত পড়ে শোনালেন। ইবন কাসীরের সনদে একজন নামহীন লোক আছে। ইবন কাসীর ইবন আবী হাতিম থেকেও আনেন, হিলাল ইবন তালক ইবন উমার (রাঃ)-কে জিজ্ঞেস করেছিলেন কোন শহরের লোক মাপে বেশি পুরো দেয়, আর ইবন উমার এ আয়াতের দিকে ইঙ্গিত করেছিলেন।"
          },
          {
            "en": "At-Tabari also relays from 'Ikrimah a sweeping sentence: that every measurer and weigher is in the Fire. Asked about it, 'Ikrimah explained that none of them weighs for others as he weighs for himself, nor measures as he measures for himself. Read with its explanation, the remark is aimed at the double standard of 83:2 and 83:3, not at a trade. It is 'Ikrimah's own saying, relayed without a grading, and it is no verdict on anyone who works a scale honestly.",
            "bn": "তাবারী ইকরিমা থেকে একটি ঢালাও কথাও বর্ণনা করেন: প্রত্যেক মাপকারী আর ওজনকারী আগুনে যাবে। এ নিয়ে প্রশ্ন করা হলে ইকরিমা বুঝিয়ে বলেন, তাদের কেউই অন্যের জন্য সেভাবে ওজন করে না যেভাবে নিজের জন্য করে, আর সেভাবে মাপে না যেভাবে নিজের জন্য মাপে। ব্যাখ্যাসহ পড়লে কথাটির লক্ষ্য ৮৩:২ ও ৮৩:৩ আয়াতের দ্বিমুখী মাপ, কোনো পেশা নয়। এটি ইকরিমার নিজের কথা, কোনো মান ছাড়াই বর্ণিত। যে সৎভাবে দাঁড়িপাল্লা চালায়, তার বিরুদ্ধে এ কথা কোনো রায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer Has a Measure Too",
          "bn": "নামাজেরও মাপ আছে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records that others widened the word: tatfif, they said, can occur in measure and weight, in wudu and in prayer, and he adds wa-l-hadith fi l-Muwatta', the report is in the Muwatta'. Ma'arif al-Qur'an supplies a report from there. 'Umar ibn al-Khattab (RA), it says, saw a man cutting short his bowing and prostration and told him, laqad taffafta, you have given short measure. It is a remark of 'Umar (RA), not a hadith of the Prophet ﷺ.",
            "bn": "কুরতুবী জানান, অন্য কেউ কেউ শব্দটিকে আরও প্রশস্ত করেছেন। তাঁদের মতে তাতফীফ হতে পারে মাপে, ওজনে, ওযুতে আর নামাজে। সঙ্গে তিনি যোগ করেন, ওয়াল হাদীসু ফিল মুওয়াত্তা, অর্থাৎ বর্ণনাটি মুওয়াত্তায় আছে। মাআরিফুল কুরআন সেখান থেকে একটি বর্ণনা আনে। উমার ইবনুল খাত্তাব (রাঃ) এক লোককে রুকু-সিজদা ছোট করতে দেখে বলেছিলেন, লাকাদ তাফফাফতা, তুমি মাপে কম দিয়েছ। এটি উমার (রাঃ)-এর মন্তব্য, নবী ﷺ-এর হাদীস নয়।"
          },
          {
            "en": "Malik adds a rule, which al-Qurtubi gives as something said and Ma'arif as Malik's own: everything has a full measure and a short one, li-kulli shay'in wafa' wa tatfif. Al-Qurtubi relays a similar saying from Salim ibn Abi l-Ja'd: prayer is by a measure, so whoever gives it in full is given in full, and of whoever gives short, you know what Allah said: woe to the mutaffifin. Ma'arif carries the rule on to wudu, cleanliness and every act of worship, and to every duty owed to people.",
            "bn": "ইমাম মালিক এর সঙ্গে একটি নীতি যোগ করেন। কুরতুবী তা আনেন প্রচলিত কথা হিসেবে, মাআরিফ আনে মালিকের নিজের কথা হিসেবে: প্রত্যেক জিনিসের পুরো মাপও আছে, কম মাপও আছে, লিকুল্লি শাইয়িন ওয়াফাউন ওয়া তাতফীফ। কুরতুবী সালিম ইবন আবিল জা'দ থেকে প্রায় একই রকম কথা আনেন: নামাজ দেওয়া হয় মেপে। যে পুরো দেয়, সে পুরো পায়। আর যে কম দেয়, তার ব্যাপারে আল্লাহ কী বলেছেন তা তো তোমরা জানো: কম মাপকারীদের জন্য দুর্ভোগ। মাআরিফ এ নীতিকে টেনে নেয় ওযু, পবিত্রতা আর সব ইবাদত পর্যন্ত, আর মানুষের প্রতি প্রত্যেক দায়িত্ব পর্যন্ত।"
          },
          {
            "en": "Ma'arif also cites two narrations pairing sins with punishments, short measure among them, one through al-Qurtubi and al-Bazzar and one from at-Tabarani, and notes that Malik transmits the second as the saying of Ibn 'Abbas (RA). The text consulted here grades neither, so their wording is not quoted and nothing is built on them. The widening asks something quieter: whether a prayer, a promise or a debt is being handed over just under full.",
            "bn": "মাআরিফ আরও দুটি বর্ণনা আনে, যেখানে বিভিন্ন গুনাহর সঙ্গে শাস্তি জোড়া হয়েছে, তার মধ্যে কম মাপও আছে। একটি কুরতুবী ও বাযযারের সূত্রে, অন্যটি তাবারানী থেকে। মাআরিফ জানায়, দ্বিতীয়টি ইমাম মালিক ইবন আব্বাস (রাঃ)-এর নিজের কথা হিসেবে বর্ণনা করেছেন। এখানে দেখা লেখায় কোনোটিরই মান দেওয়া নেই, তাই এদের ভাষা উদ্ধৃত করা হয়নি, এদের উপর কিছু দাঁড় করানোও হয়নি। এই প্রশস্ত পাঠ জানতে চায় আরও নীরব একটি কথা: কোনো নামাজ, কোনো ওয়াদা বা কোনো ঋণ কি পুরোটার একটু কম দিয়ে শোধ হচ্ছে?"
          }
        ]
      },
      {
        "h": {
          "en": "A Woe Turned Inward",
          "bn": "নিজের দিকে ফেরানো দুর্ভোগ"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse pronounces woe on the people it describes, those who take in full and give short, and it licenses nothing against any living person or community. It names no trade and no town of today. The reports around it name a man of Madinah and the people of Madinah of that time, and the same reports end with those people measuring fully. Whoever uses the verse to brand a seller, a market or a nation has made from a warning an accusation the text does not make.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি দুর্ভোগের কথা বলে তাদের জন্য, যাদের বর্ণনা সে নিজেই দেয়: যারা পুরো নেয় আর কম দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজকের কোনো পেশা বা শহরের নাম এতে নেই। আশপাশের বর্ণনাগুলো মদীনার এক লোকের আর সে সময়ের মদীনাবাসীর নাম নেয়, আর সেই বর্ণনাগুলোই শেষ হয় তাদের পুরো মাপ দেওয়ার কথায়। কেউ যদি এ আয়াত দিয়ে কোনো বিক্রেতা, বাজার বা জাতির গায়ে দাগ লাগায়, তবে সে একটি সতর্কবাণীকে এমন অভিযোগ বানিয়ে ফেলল, যা আয়াত নিজে করে না।"
          },
          {
            "en": "Apart from the narration from Ibn 'Abbas (RA) on the surah's revelation, quoted under 83:4, the texts consulted here attach no confirmed hadith of the Prophet ﷺ to this verse, and the sayings some of them relay are left unquoted. A mutaffif, on the commentators' account, takes only the slight thing, from just below the brim. The surah opens on that little thing with woe, and leaves one question: is anything in my hands, in trade, in worship or in what I owe, handed over slightly short?",
            "bn": "সূরা নাযিলের বিষয়ে ইবন আব্বাস (রাঃ)-এর বর্ণনাটি ৮৩:৪ আয়াতের আলোচনায় এসেছে। সেটি বাদ দিলে এখানে দেখা তাফসীরগুলো এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো নিশ্চিত হাদীস জোড়ে না, আর কেউ কেউ যে কথাগুলো বর্ণনা করেন সেগুলো উদ্ধৃত করা হয়নি। তাফসীরকারদের ব্যাখ্যায় মুতাফফিফ নেয় শুধু সামান্যটুকু, কানার ঠিক নিচ থেকে। সূরাটি শুরু হয় সেই সামান্য জিনিসের উপর দুর্ভোগ দিয়ে, আর রেখে যায় একটি প্রশ্ন: লেনদেনে, ইবাদতে বা দেনায় আমার হাত দিয়ে কি কিছু একটু কম হয়ে চলে যাচ্ছে?"
          }
        ]
      }
    ]
  },
  "83:3": {
    "sections": [
      {
        "h": {
          "en": "When the Hand Turns to Give",
          "bn": "যখন দেওয়ার পালা"
        },
        "p": [
          {
            "en": "Wa-idha kaluhum aw wazanuhum yukhsirun: and when they measure for them or weigh for them, they cause loss. The verse is five Arabic words. It completes a picture begun in 83:2, where the same people take from others and take in full. Both verses open their scene with idha, when, and both close it on a single verb. There the verb is yastawfun, they take in full; here it is yukhsirun, they give short.",
            "bn": "ওয়া ইযা কালূহুম আও ওয়াযানূহুম ইউখসিরূন: আর যখন তাদের মেপে দেয় বা ওজন করে দেয়, তখন কম দেয়। আরবিতে পাঁচটি শব্দ। ৮৩:২ আয়াতে যে ছবি শুরু হয়েছিল, এখানে তা পূর্ণ হলো। সেখানে এই লোকেরাই অন্যের কাছ থেকে নিচ্ছিল, আর নিচ্ছিল পুরোটা। দুই আয়াতেই দৃশ্য খোলে ইযা, অর্থাৎ যখন, শব্দে। দুটোই শেষ হয় একটি ক্রিয়ায়। ওখানে ইয়াসতাওফূন, পুরো বুঝে নেয়; এখানে ইউখসিরূন, কম দেয়।"
          },
          {
            "en": "The woe itself and the name mutaffifin belong to 83:1, and the question about being raised belongs to 83:4; each has its own reflection. What is left for this verse is the moment of giving. As-Sa'di describes it in a clause: when they give people the right that people hold against them, by measure or by weight. So the goods in the vessel are already owed. Whoever pours them is not being generous. He is returning something that has become another person's.",
            "bn": "দুর্ভোগের ঘোষণা আর মুতাফফিফীন নামটি ৮৩:১ আয়াতের কথা, আবার ওঠানোর প্রশ্নটি ৮৩:৪ আয়াতের। দুটির আলোচনা আলাদা। এ আয়াতের জন্য থাকে দেওয়ার মুহূর্তটুকু। সা'দী এক বাক্যে তা বুঝিয়ে দেন: মানুষের যে হক তাদের কাছে পাওনা, মেপে বা ওজন করে যখন তা মানুষকে দেয়। তার মানে পাত্রের জিনিসটা আগে থেকেই পাওনা। যে ঢালছে সে দয়া করছে না। যা অন্যের হয়ে গেছে, তা-ই সে ফিরিয়ে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Missing Little Lam",
          "bn": "ছোট্ট একটি লাম নেই"
        },
        "p": [
          {
            "en": "Taken word for word, kaluhum could sound like they measured them, as if people were the thing being poured. The commentators remove the puzzle at once. At-Tabari, al-Baghawi and al-Qurtubi all explain it as kalu lahum, they measured for them, and wazanu lahum, they weighed for them. At-Tabari calls this the language of the people of the Hijaz, who say wazantuka haqqaka, I weighed you your due, and kiltuka ta'amaka, I measured you your food.",
            "bn": "শব্দ ধরে ধরে পড়লে কালূহুম শোনাতে পারে 'তাদেরকে মাপল', যেন মানুষকেই পাত্রে ঢালা হচ্ছে। তাফসীরকারেরা ধাঁধাটা শুরুতেই মিটিয়ে দেন। তাবারী, বাগাভী ও কুরতুবী তিনজনই বলেন, মানে কালূ লাহুম, তাদের জন্য মাপল, আর ওয়াযানূ লাহুম, তাদের জন্য ওজন করল। তাবারী জানান, এটা হিজাযের মানুষের ভাষা। তারা বলে ওয়াযানতুকা হাক্কাকা, তোমার পাওনা তোমাকে ওজন করে দিলাম, আর কিলতুকা তাআমাকা, তোমার খাবার তোমাকে মেপে দিলাম।"
          },
          {
            "en": "Al-Qurtubi credits the explanation to al-Akhfash and al-Farra': the letter lam, for, was dropped, and the verb then reached straight to its object. He compares nasahtuka and nasahtu laka, two ways of saying I advised you. Al-Farra' even supplies a voice from daily life. He heard a Bedouin woman say that when the people head home, we go to the merchant and he measures us the mudd and the two mudds until the next season. She too left the lam out.",
            "bn": "কুরতুবী ব্যাখ্যাটির সূত্র দেন আখফাশ ও ফাররার নামে। লাম অক্ষরটি, যার অর্থ 'জন্য', বাদ পড়েছে, আর ক্রিয়া সোজা গিয়ে পৌঁছেছে কর্মের কাছে। তুলনা দেন নাসাহতুকা আর নাসাহতু লাকা দিয়ে, দুটোরই অর্থ তোমাকে উপদেশ দিলাম। ফাররা রোজকার জীবন থেকে একটি কণ্ঠও শোনান। এক বেদুইন নারীকে তিনি বলতে শুনেছেন, লোকেরা ফিরে গেলে আমরা ব্যবসায়ীর কাছে যাই, সে পরের মৌসুম পর্যন্ত আমাদের এক মুদ্দ, দুই মুদ্দ মেপে দেয়। তাঁর কথাতেও লামটি নেই।"
          },
          {
            "en": "Al-Qurtubi then sets out two ways to account for the grammar while keeping hum, them, as the object and referring it to people. One is the dropped preposition just described, for which he quotes a line of verse that says I gathered you truffles for I gathered for you. The other is a dropped noun: what is really measured is their goods, and the word for the goods has been left out, so that them stands in its place. Either way, the people are those who receive.",
            "bn": "এরপর কুরতুবী ব্যাকরণটা বোঝানোর দুটি পথ দেখান। দুটিতেই হুম, অর্থাৎ 'তাদেরকে', কর্ম, আর তা ফেরে মানুষের দিকে। প্রথমটি ওই বাদ পড়া অব্যয়। এর নমুনা হিসেবে তিনি কবিতার একটি চরণ আনেন, যেখানে কবি 'তোমার জন্য তুললাম' বোঝাতে সোজা বলেন 'তোমাকে মাশরুম তুললাম'। দ্বিতীয়টি বাদ পড়া বিশেষ্য: আসলে মাপা হচ্ছে তাদের মালটুকু, মালের শব্দটা উহ্য, তার জায়গায় বসেছে 'তাদের'। যেভাবেই ধরা হোক, এখানে মানুষ হলো যারা পাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways to Draw Breath",
          "bn": "কোথায় থামবে কণ্ঠ"
        },
        "p": [
          {
            "en": "There is another way to hear the line. At-Tabari says it was mentioned of 'Isa ibn 'Umar that he treated each phrase as two words. He would pause at kalu and at wazanu, then begin again: hum yukhsirun, they give short. Here hum is no longer the people who receive. It is the subject, the ones holding the scale, and the two verbs stand complete by themselves: when they measure, or weigh, it is they who cause the loss.",
            "bn": "বাক্যটি শোনার আরেকটি ধরনও আছে। তাবারী বলেন, ঈসা ইবন উমর সম্পর্কে উল্লেখ করা হয়েছে যে তিনি প্রতিটি অংশকে দুই শব্দ ধরতেন। কালূ আর ওয়াযানূ বলে থামতেন, তারপর নতুন করে শুরু করতেন: হুম ইউখসিরূন, তারা কম দেয়। এভাবে পড়লে হুম আর গ্রহীতাদের বোঝায় না। তা হয়ে যায় কর্তা, পাল্লা যাদের হাতে। ক্রিয়া দুটিও নিজে নিজেই পূর্ণ: যখন তারা মাপে বা ওজন করে, তারাই ক্ষতি ঘটায়।"
          },
          {
            "en": "Ibn Kathir describes a neighbouring view. Some, he writes, make hum a pronoun that stresses the subject hidden in kalu and wazanu, they themselves measured, with the object left out because the context shows it. He prefers the first explanation, in which the verbs carry hum as their object, and calls that better. But he adds a calm remark: the two views are close. Al-Qurtubi reports from az-Zajjaj as well that some people take hum as emphasis.",
            "bn": "কাছাকাছি আরেকটি মত শোনান ইবন কাসীর। তিনি লেখেন, কেউ কেউ হুমকে ধরেন জোর দেওয়ার সর্বনাম। কালূ আর ওয়াযানূর ভেতরে যে কর্তা লুকিয়ে আছে, হুম তাকেই জোরালো করে: তারা নিজেরাই মাপল। কর্মটি উহ্য, কারণ কথার ধারা থেকেই তা বোঝা যায়। তাঁর কাছে প্রথম ব্যাখ্যাটিই উত্তম, যেখানে হুম ক্রিয়ার কর্ম। তবে শান্ত গলায় জুড়ে দেন, দুটি মত কাছাকাছি। কিছু লোক যে হুমকে জোর দেওয়ার শব্দ ধরেন, কুরতুবীও তা যাজ্জাজ থেকে জানান।"
          },
          {
            "en": "Az-Zajjaj himself, in al-Qurtubi's account, does not allow a pause at kalu or wazanu until hum is joined to it, and says the first view is the one to choose. Al-Qurtubi adds that al-Kisa'i held this too. So the difference has names on it, and it is real: object for most of these authorities, subject for 'Isa ibn 'Umar, emphasis for some who are left unnamed. On every one of these readings somebody gives short, and somebody else goes home with less.",
            "bn": "কুরতুবীর বর্ণনায় যাজ্জাজ নিজে হুম না জুড়ে কালূ বা ওয়াযানূতে থামার অনুমতি দেন না। তাঁর মতে প্রথম মতটিই বেছে নেওয়ার মতো। কুরতুবী যোগ করেন, কিসাঈর কথাও এটাই। কাজেই মতভেদটি সত্যিকারের, নামও জানা। এঁদের বেশির ভাগের কাছে হুম কর্ম, ঈসা ইবন উমরের কাছে কর্তা, আর নাম না বলা কিছু লোকের কাছে জোর দেওয়ার শব্দ। তবে যে পাঠই ধরি, একজন কম দিচ্ছে, আর আরেকজন কম নিয়ে বাড়ি ফিরছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Evidence From an Absent Alif",
          "bn": "যে আলিফ লেখা হয়নি"
        },
        "p": [
          {
            "en": "At-Tabari settles the matter for himself by looking at the page. Had kalu and wazanu been complete, with hum beginning something new, each verb would have been written with an alif after it, separating it from hum, because that is how such verbs are written when no object pronoun is attached. Here there is no alif. He calls this the clearest proof that hum is the pronoun of those to whom the act is done, and he says the right place to pause is after it.",
            "bn": "তাবারী নিজের সিদ্ধান্তে পৌঁছান লেখার দিকে তাকিয়ে। কালূ আর ওয়াযানূ যদি নিজেরাই পূর্ণ হতো আর হুম দিয়ে নতুন কথা শুরু হতো, তাহলে প্রতিটি ক্রিয়ার শেষে আলিফ লেখা থাকত, হুম থেকে তাকে আলাদা করে। কর্মের সর্বনাম জোড়া না থাকলে এ ধরনের ক্রিয়া এভাবেই লেখা হয়। এখানে আলিফ নেই। তাঁর মতে এটাই সবচেয়ে স্পষ্ট দলিল যে হুম বোঝাচ্ছে যাদের উপর কাজটি ঘটছে তাদের। থামার সঠিক জায়গাও তিনি বলেন হুমের পরে।"
          },
          {
            "en": "Al-Qurtubi relays the same argument from Abu 'Ubayd, who rests it on two supports: the writing without alif, and the usage, since Arabs do say kiltuka for I measured for you. Al-Baghawi gives both supports and adds that the written copies of the Qur'an agree in dropping the alif. Al-Qurtubi has an objection from the sentence too. If hum began afresh, he says, the first verb would be left hanging with nothing to complete it. One unwritten letter thus keeps the wronged person inside the verse.",
            "bn": "একই যুক্তি কুরতুবী আনেন আবু উবায়দ থেকে। তাঁর ভরসা দুটি: আলিফ ছাড়া লেখা, আর ভাষার ব্যবহার, কারণ আরবেরা 'তোমার জন্য মাপলাম' বোঝাতে কিলতুকা বলেই থাকে। বাগাভীও দুটি কথাই আনেন, সঙ্গে জানান যে আলিফ বাদ দেওয়ায় কুরআনের লিখিত কপিগুলো একমত। বাক্যের গঠন নিয়েও কুরতুবীর আপত্তি আছে। হুম দিয়ে নতুন কথা শুরু হলে প্রথম ক্রিয়াটি ঝুলে থাকে, তাকে পূর্ণ করার কিছু থাকে না। না-লেখা একটি অক্ষর এভাবে বঞ্চিত মানুষটিকে আয়াতের ভেতরেই ধরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Loss, and How It Happens",
          "bn": "ক্ষতিটা যেভাবে ঘটে"
        },
        "p": [
          {
            "en": "On yukhsirun the commentators are brief and agree. At-Tabari: they give them less. Ibn Kathir, al-Baghawi and al-Qurtubi: they reduce. Al-Qurtubi notes that the Arabs say both akhsartu l-mizan and khasartuhu, I made the scale fall short. The same root stands in 55:9, do not make the balance deficient, which Ibn Kathir cites here beside 17:35 and 6:152. Those three are commands, and each has its own reflection; 83:3 shows the command being broken.",
            "bn": "ইউখসিরূন নিয়ে তাফসীরকারেরা অল্প কথা বলেন, আর একমত। তাবারী: তাদের কম দেয়। ইবন কাসীর, বাগাভী ও কুরতুবী: কমিয়ে দেয়। কুরতুবী জানান, পাল্লায় কম দিলাম বোঝাতে আরবেরা আখসারতুল মীযান আর খাসারতুহু দুটোই বলে। একই ধাতু আছে ৫৫:৯ আয়াতে, ওজনে কম দিয়ো না। ইবন কাসীর এখানে সেটি আনেন ১৭:৩৫ ও ৬:১৫২ আয়াতের পাশে। ওই তিনটি হলো হুকুম, প্রতিটির আলাদা আলোচনা আছে। ৮৩:৩ দেখায় সেই হুকুম কীভাবে ভাঙা হয়।"
          },
          {
            "en": "As-Sa'di looks at the method. They reduce it, he says, either by a measure and a scale that are themselves deficient, or by not filling the measure and the scale, or in some similar way. So the tool may be false, or the tool may be true and the hand dishonest. He then names the act without softening it: this is stealing from people, and a failure to be fair to them. If the threat falls on this, he reasons, whoever takes by force or by theft deserves it more.",
            "bn": "সা'দী তাকান কৌশলের দিকে। তিনি বলেন, তারা কমায় হয় এমন মাপ ও পাল্লা দিয়ে যা নিজেই ঘাটতিওয়ালা, নয়তো মাপ ও পাল্লা পুরো না ভরে, কিংবা এ ধরনের অন্য কোনো উপায়ে। মানে যন্ত্রটা মিথ্যা হতে পারে, আবার যন্ত্র ঠিক থেকেও হাতটা অসৎ হতে পারে। তারপর কাজটার নাম তিনি রাখঢাক না করেই বলেন: এ হলো মানুষের জিনিস চুরি, তাদের প্রতি বেইনসাফি। তাঁর যুক্তি, এর উপরই যদি এমন হুমকি আসে, তবে যে জোর করে বা চুরি করে নেয়, সে এর আরও বেশি উপযুক্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Case You Argue Against",
          "bn": "প্রতিপক্ষের যুক্তিরও হক আছে"
        },
        "p": [
          {
            "en": "As-Sa'di then takes the verse somewhere unexpected. It shows, he writes, that just as a person takes from people what is his, he must give them all that is theirs, in wealth and in dealings. And he brings arguments and statements under the same rule. Two people in a debate are each eager for the points on their own side. Fairness requires each also to set out the points that belong to his opponent, and to look into the opponent's evidence as he looks into his own.",
            "bn": "এরপর সা'দী আয়াতটিকে নিয়ে যান এমন জায়গায়, যা আগে থেকে মাথায় আসে না। তিনি লেখেন, আয়াতটি দেখায়, মানুষ যেমন অন্যের কাছ থেকে নিজের পাওনা নেয়, তেমনি সম্পদে ও লেনদেনে অন্যের যা কিছু পাওনা সবটুকু দেওয়াও তার কর্তব্য। যুক্তি আর কথাবার্তাকেও তিনি এ নিয়মে আনেন। বিতর্কে দুজনেই নিজের পক্ষের কথাগুলো নিয়ে আগ্রহী থাকে। ইনসাফ চায়, প্রতিপক্ষের পক্ষে যা বলার আছে সেটাও সে তুলে ধরুক, আর নিজের দলিল যেভাবে দেখে, প্রতিপক্ষের দলিলও সেভাবে দেখুক।"
          },
          {
            "en": "This, he says, is the place where a person's fairness is told apart from his partisanship, his humility from his pride, and his good sense from his folly. Then he asks Allah for success in every good. The picture is easy to recognise. I can state my own view at full weight and the other view at half, and nobody listening will know what I left in the sack. By as-Sa'di's reading, that too is a short measure, even if every word I did say was true.",
            "bn": "তাঁর কথায়, এই জায়গাতেই চেনা যায় মানুষ ইনসাফ করছে নাকি পক্ষপাত, সে বিনয়ী নাকি অহংকারী, বিবেচক নাকি নির্বোধ। এরপর তিনি সব কল্যাণের জন্য আল্লাহর কাছে তাওফীক চান। ছবিটা চিনতে কষ্ট হয় না। নিজের মত আমি বলতে পারি পুরো ওজনে, আর অন্যের মত অর্ধেক ওজনে। থলিতে কী রেখে দিলাম, শ্রোতারা টেরও পাবে না। সা'দীর পাঠ অনুযায়ী এটাও মাপে কম দেওয়া, মুখে যা বলেছি তার প্রতিটি শব্দ সত্য হলেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Level First, Then Generous",
          "bn": "আগে সমান, তারপর বাড়তি"
        },
        "p": [
          {
            "en": "Al-Qurtubi tells of 'Ali (RA), through 'Abd Khayr, passing a man who was weighing saffron and had let the pan tip in the buyer's favour. 'Ali (RA) emptied the scale and told him to make the weight even, with justice, and after that to add as much as he liked. Al-Qurtubi explains: it is as though he ordered him to level it first so that he would grow used to that, and so that what is owed would be kept distinct from what is extra.",
            "bn": "আলী (রাঃ)-এর একটি ঘটনা কুরতুবী আনেন আবদ খায়র থেকে। এক লোক জাফরান ওজন করছিল, পাল্লাটা সে একটু ঝুঁকিয়ে বেশি দিচ্ছিল। পাশ দিয়ে যেতে যেতে আলী (রাঃ) পাল্লা খালি করে দিলেন। বললেন, আগে ইনসাফের সঙ্গে ওজন সমান করো, এরপর যত খুশি বাড়িয়ে দাও। কুরতুবীর ব্যাখ্যা: তিনি যেন তাকে আগে সমান করতে বললেন, যাতে সেটাই তার অভ্যাস হয়, আর পাওনাটুকু বাড়তি থেকে আলাদা থাকে।"
          },
          {
            "en": "No commentary read here attaches a confirmed hadith of the Prophet ﷺ to the words of this verse. Al-Qurtubi does relay a narration that pairs five sins with five outcomes, short measure among them; the reflection on 83:1 mentions it, and it is left unquoted here as well. A general report, not tied to the verse, shows the opposite of giving short. In Sahih al-Bukhari 2603, Jabir (RA) says: \"I went to the Prophet (ﷺ) in the mosque and he paid me my right and gave me more than he owed me.\"",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের কথার সঙ্গে নবী ﷺ-এর কোনো নিশ্চিত হাদীস জোড়ে না। কুরতুবী অবশ্য একটি বর্ণনা আনেন, যাতে পাঁচটি গুনাহের সঙ্গে পাঁচটি পরিণতির কথা আছে, মাপে কম দেওয়াও তার একটি। ৮৩:১ আয়াতের আলোচনায় সেটির উল্লেখ আছে, এখানেও তা উদ্ধৃত করা হলো না। একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, কম দেওয়ার উল্টো ছবিটা দেখায়। সহীহ বুখারী ২৬০৩-এ জাবির (রাঃ) বলেন: \"আমি মসজিদে নবী ﷺ-এর কাছে গেলাম। তিনি আমার পাওনা শোধ করলেন এবং পাওনার চেয়েও আমাকে বেশি দিলেন।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The order in Jabir's (RA) sentence is the order 'Ali (RA) asked for: first the right, then the more. A gift laid over an unpaid debt can hide the debt, even from the giver. An employer may hand out sweets and hold back wages; a friend may be lavish with presents and careless with what he borrowed. Settling the exact amount first keeps kindness honest. After that, as the man with the saffron was told, the pan may tip as far as the giver wishes.",
            "bn": "জাবির (রাঃ)-এর বাক্যে যে ক্রম, আলী (রাঃ)-ও সেটাই চেয়েছিলেন: আগে হক, তারপর বাড়তি। বাকি পাওনার উপর উপহার চাপালে পাওনাটা ঢাকা পড়ে যেতে পারে, এমনকি দাতার নিজের চোখেও। কোনো মালিক মিষ্টি বিলান, অথচ মজুরি আটকে রাখেন। কোনো বন্ধু উপহারে দরাজ, অথচ ধার নেওয়া জিনিসের খেয়াল রাখেন না। আগে ঠিক পাওনাটুকু মিটিয়ে দিলে দয়াটা খাঁটি থাকে। তারপর জাফরানওয়ালা লোকটিকে যেমন বলা হয়েছিল, পাল্লা যত খুশি ঝুঁকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Said to Those Who Sell",
          "bn": "বিক্রেতার কানে বলা কথা"
        },
        "p": [
          {
            "en": "Nafi' recalls, in both al-Baghawi and al-Qurtubi, that Ibn 'Umar (RA) used to pass by a seller and tell him to fear Allah and give full measure and weight, because those who give short will be made to stand on the Day of Resurrection until sweat reaches the middle of their ears. These are his own words to the man; the hadith he narrates about that standing is quoted under 83:5. He spoke to the seller face to face, as advice, and the report mentions no fault found in the man.",
            "bn": "বাগাভী ও কুরতুবী দুজনেই নাফি'র স্মৃতি আনেন। ইবন উমর (রাঃ) কোনো বিক্রেতার পাশ দিয়ে গেলে বলতেন, আল্লাহকে ভয় করো, মাপ ও ওজন পুরো দাও। কারণ যারা কম দেয়, কিয়ামতের দিন তাদের দাঁড় করিয়ে রাখা হবে, শেষে ঘাম পৌঁছাবে তাদের কানের মাঝ পর্যন্ত। কথাগুলো বিক্রেতাকে বলা তাঁর নিজের। সেই দাঁড়ানো নিয়ে তিনি যে হাদীস বর্ণনা করেন, তা ৮৩:৫ আয়াতের আলোচনায় উদ্ধৃত আছে। তিনি কথা বলতেন সামনাসামনি, নসিহত হিসেবে। বিক্রেতার কোনো দোষ ধরা পড়েছিল, এমন কথা বর্ণনায় নেই।"
          },
          {
            "en": "Al-Qurtubi also carries a story from Malik ibn Dinar, without a chain. He visited a dying neighbour who kept crying out about two mountains of fire. The man explained that he had owned two measures, one for giving and one for taking. Malik struck them together until they broke, but the neighbour said that each blow only made the thing greater. It is a story about one man's fear at the end, not a report on where he went, which Allah alone knows.",
            "bn": "মালিক ইবন দীনারের একটি কাহিনিও কুরতুবী আনেন, সনদ ছাড়া। তিনি গিয়েছিলেন এক মুমূর্ষু প্রতিবেশীকে দেখতে। লোকটি বারবার আগুনের দুটি পাহাড়ের কথা বলে চিৎকার করছিল। সে জানাল, তার দুটি মাপার পাত্র ছিল, একটি দেওয়ার, আরেকটি নেওয়ার। মালিক পাত্র দুটি একটার সঙ্গে আরেকটা ঠুকে ভেঙে ফেললেন। কিন্তু প্রতিবেশী বলল, প্রতিটি আঘাতে ব্যাপারটা কেবল আরও বড় হচ্ছে। এ একজন মানুষের শেষ সময়ের ভয়ের কাহিনি। তার ঠিকানা কোথায় হলো, সে খবর এতে নেই, তা একমাত্র আল্লাহই জানেন।"
          },
          {
            "en": "This needs saying plainly. The verse describes people who take in full and give short, and it licenses nothing against any living person or community. Ibn Kathir recalls here that the people of Shu'ayb (AS) were destroyed for cheating in measure and scale; that is told of them, and of nobody today. No trade is accused, and no seller becomes a suspect. What remains is small and close: the next thing I measure out, in goods, in hours or in words, will have somebody else's name on it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এমন লোকদের বর্ণনা দেয় যারা পুরো নেয় আর কম দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এতে নেই। ইবন কাসীর এখানে মনে করিয়ে দেন, মাপ ও পাল্লায় ঠকানোর কারণে শুআইব (আঃ)-এর কওম ধ্বংস হয়েছিল। সে কথা তাদের নিয়েই, আজকের কাউকে নিয়ে নয়। কোনো পেশাকে এখানে দোষী করা হয়নি, কোনো বিক্রেতাও সন্দেহের পাত্র হয়ে যান না। যা থাকে তা ছোট আর খুব কাছের: এরপর আমি যা মেপে দেব, পণ্যে, সময়ে বা কথায়, তার গায়ে অন্য কারও নাম লেখা।"
          }
        ]
      }
    ]
  },
  "83:4": {
    "sections": [
      {
        "h": {
          "en": "A Question After the Scale",
          "bn": "দাঁড়িপাল্লার পরে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "A-la yazunnu ula'ika annahum mab'uthun: do they not think that they will be resurrected? The verse is five Arabic words: the opening particle a-la, the verb yazunnu, the pointer ula'ika, those, then annahum, that they, and mab'uthun, ones raised. It follows 83:1 to 83:3, which open the surah with woe for those who take in full when they receive by measure and give short when they measure or weigh for others. Those verses are their own entries; here they matter only as the people the question is put to.",
            "bn": "আলা ইয়াজুন্নু উলাইকা আন্নাহুম মাবউসূন: তারা কি মনে করে না যে তাদের আবার ওঠানো হবে? আয়াতটি আরবিতে পাঁচটি শব্দ। শুরুতে আলা, তারপর ক্রিয়া ইয়াজুন্নু, তারপর ইশারার শব্দ উলাইকা, মানে ওরা। এরপর আন্নাহুম, অর্থাৎ যে তারা, আর শেষে মাবউসূন, যাদের ওঠানো হবে। এর আগে আছে ৮৩:১ থেকে ৮৩:৩। সূরা শুরু হয়েছে সেখানে দুর্ভোগের ঘোষণা দিয়ে, তাদের জন্য যারা মেপে নেওয়ার সময় পুরোটা নেয়, আর মেপে বা ওজন করে দেওয়ার সময় কম দেয়। সেগুলোর আলোচনা তাদের নিজ নিজ জায়গায়। এখানে শুধু এটুকু জানা দরকার, প্রশ্নটা কাদের দিকে ছোড়া।"
          },
          {
            "en": "Al-Qurtubi hears in the opening an inkar and a great ta'ajjub: a rebuke, and wonder at their state, in their boldness at giving short measure. It is, he writes, as if they never let the cheating cross their minds, and do not so much as guess that they will be raised and then questioned about what they do. As-Sa'di likewise reads the verse as a threat to the mutaffifin and as wonder at their persisting in what they are doing. On both readings the question asks nothing it does not already know.",
            "bn": "কুরতুবী শুরুর শব্দে শোনেন ইনকার আর গভীর তাআজ্জুব: ভর্ৎসনা, আর তাদের অবস্থা দেখে বিস্ময়। কম মাপে দেওয়ার যে দুঃসাহস তারা দেখায়, বিস্ময় সেটা নিয়েই। তিনি লেখেন, যেন এ ঠকানোর কথা কখনো তাদের মনেই আসে না। যেন তারা আন্দাজও করে না যে তাদের ওঠানো হবে, তারপর যা করে সে বিষয়ে জিজ্ঞেস করা হবে। সা'দীও আয়াতটিকে পড়েন মুতাফফিফীনের প্রতি হুঁশিয়ারি হিসেবে। যে কাজে তারা লেগে আছে, তাতে তাদের অটল থাকা দেখে বিস্ময়ও প্রকাশ পায় এতে। দুই পাঠেই প্রশ্নটা উত্তর জানতে চায় না, উত্তর তো জানাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Certainty or Only Wavering",
          "bn": "নিশ্চিত বিশ্বাস, নাকি দোলাচল"
        },
        "p": [
          {
            "en": "Everything turns on yazunnu, and the commentators consulted here do not agree on what it means here. Al-Baghawi glosses it in a single word, yastayqin: is certain. His whole comment on the verse is that gloss and two more, which makes the choice stand out. In his reading the verse does not ask whether these people have heard that a resurrection is possible. It asks whether they are not certain of it, and the short measure in their hands is the reply.",
            "bn": "সব কিছু ঘোরে ইয়াজুন্নু শব্দকে ঘিরে, আর এখানে এর অর্থ নিয়ে তাফসীরকারেরা একমত নন। বাগাভী এক শব্দে এর ব্যাখ্যা দেন: ইয়াসতাইকিন, অর্থাৎ নিশ্চিত জানে। আয়াতের উপর তাঁর পুরো মন্তব্য বলতে এই এক ব্যাখ্যা আর আরও দুটি শব্দের ব্যাখ্যা। তাই বাছাইটা চোখে পড়ে। তাঁর পাঠে আয়াত জানতে চায় না, পুনরুত্থান সম্ভব এ কথা তারা শুনেছে কি না। জানতে চায়, তারা কি এ ব্যাপারে নিশ্চিত নয়? আর তাদের হাতের কম মাপটাই সে প্রশ্নের জবাব।"
          },
          {
            "en": "Al-Qurtubi gives the same reading first. Zann here, he says, carries the meaning of yaqin, certainty: do those people not know for sure? He adds the consequence in one clause: had they been certain, they would not have given short in measure and weight. On this reading the defect lies in a missing conviction, and the cheating is where that absence becomes visible. The scale shows what the heart has not settled, even when the tongue would say it believes.",
            "bn": "কুরতুবীও প্রথমে এই পাঠটিই দেন। তিনি বলেন, এখানে জন্ন মানে ইয়াকীন, নিশ্চিত বিশ্বাস। অর্থাৎ, ওরা কি নিশ্চিত জানে না? পরিণামটা তিনি জুড়ে দেন একটিমাত্র বাক্যাংশে: নিশ্চিত হলে তারা মাপে আর ওজনে কম দিত না। এ পাঠে গলদটা বিশ্বাসের ঘাটতিতে। ঠকানো হলো সেই জায়গা, যেখানে ঘাটতিটা চোখে দেখা যায়। মুখে বিশ্বাসের কথা থাকলেও অন্তরে যা পাকা হয়নি, দাঁড়িপাল্লা তা ধরিয়ে দেয়।"
          },
          {
            "en": "Then al-Qurtubi records a second view, introduced with wa-qila, it has been said. Zann here means taraddud, wavering. The sense becomes: if they are not certain of the resurrection, why do they not at least suppose it, so that they would reflect on it, look into it, and take the more cautious course? This reading lowers the bar instead of raising it. It asks for no conviction, only that a possibility be taken seriously. Al-Qurtubi sets the two side by side, and so does this article.",
            "bn": "তারপর কুরতুবী আরেকটি মত উল্লেখ করেন, শুরু করেন ওয়া কীলা দিয়ে, অর্থাৎ বলা হয়েছে। এ মতে জন্ন মানে তারাদ্দুদ, দোলাচল। তখন অর্থ দাঁড়ায়: পুনরুত্থান নিয়ে তারা যদি নিশ্চিত না-ও হয়, অন্তত তার ধারণাটুকু কেন করে না? করলে তো তা নিয়ে ভাবত, খোঁজ নিত, আর সাবধানের পথটা ধরত। এ পাঠ মাপকাঠি উঁচু করে না, বরং নামিয়ে আনে। দৃঢ় বিশ্বাস চায় না, চায় শুধু সম্ভাবনাটাকে গুরুত্ব দেওয়া। কুরতুবী দুটি মত পাশাপাশি রাখেন, এই লেখাও তাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear, Belief, and Restatement",
          "bn": "ভয়, আকীদা, আর শুধু নতুন করে বলা"
        },
        "p": [
          {
            "en": "Ibn Kathir glosses the verb with another state of the heart altogether. In his Arabic: do those people not fear the resurrection, and standing before the One who knows hidden things and what the heart conceals? His English abridgement keeps the same line: do these people not fear the resurrection. Al-Muyassar, the plain modern paraphrase, writes a-la ya'taqidu: do those mutaffifun not firmly believe that Allah will raise them and call them to account for their deeds? Fear in one, firm belief in the other.",
            "bn": "ইবন কাসীর ক্রিয়াটির ব্যাখ্যা দেন অন্তরের সম্পূর্ণ ভিন্ন এক অবস্থা দিয়ে। তাঁর আরবি তাফসীরে: ওরা কি ভয় করে না পুনরুত্থানকে, আর সেই সত্তার সামনে দাঁড়ানোকে, যিনি গোপন বিষয় আর মনের লুকানো কথা জানেন? তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা: এরা কি পুনরুত্থানকে ভয় করে না? সহজ ভাষার আধুনিক তাফসীর মুয়াসসার লেখে, আলা ইয়াতাকিদু: ওই মুতাফফিফরা কি দৃঢ়ভাবে বিশ্বাস করে না যে আল্লাহ তাদের ওঠাবেন আর তাদের আমলের হিসাব নেবেন? একটিতে ভয়, অন্যটিতে দৃঢ় আকীদা।"
          },
          {
            "en": "Two commentators give no gloss of the word at all. At-Tabari restates the verse and fills in only who and from where: do these mutaffifun not think that they will be raised from their graves after their deaths? As-Sa'di quotes it together with 83:5 and 83:6 and moves straight to its cause. So the texts consulted here give four readings of one verb: certainty, from al-Baghawi and al-Qurtubi's first view; wavering supposition, from al-Qurtubi's reported second view; fear, from Ibn Kathir; and firm belief, from al-Muyassar. None is chosen here.",
            "bn": "দুজন তাফসীরকার শব্দটির আলাদা কোনো ব্যাখ্যাই দেন না। তাবারী আয়াতটি নতুন করে বলেন, শুধু যোগ করেন কারা আর কোথা থেকে: এই মুতাফফিফরা কি মনে করে না যে মৃত্যুর পর তাদের কবর থেকে ওঠানো হবে? সা'দী আয়াতটি উদ্ধৃত করেন ৮৩:৫ ও ৮৩:৬ সহ, তারপর সোজা চলে যান এর কারণে। ফলে হাতে আসে একই ক্রিয়ার চারটি পাঠ। নিশ্চিত বিশ্বাস, বাগাভী আর কুরতুবীর প্রথম মতে। দোলাচলের ধারণা, কুরতুবীর উল্লেখ করা দ্বিতীয় মতে। ভয়, ইবন কাসীরের কাছে। আর দৃঢ় আকীদা, মুয়াসসারে। এখানে কোনোটিকেই বেছে নেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Those, and Raised to What",
          "bn": "ওরা কারা, ওঠানো কীসের জন্য"
        },
        "p": [
          {
            "en": "Ula'ika, those, points back to the people of 83:1 to 83:3, and the commentators fill in the pointer in slightly different words. At-Tabari: these who short people in their measures and their weights. Al-Muyassar: those mutaffifun. Al-Baghawi: those who do that. As-Sa'di names the mutaffifin as the ones being threatened, and al-Qurtubi keeps them in view through their act, their boldness in giving short. None of the texts consulted here widens the pointer here beyond the people the surah has just described.",
            "bn": "উলাইকা, মানে ওরা। শব্দটি ইশারা করে ৮৩:১ থেকে ৮৩:৩ আয়াতে বর্ণিত লোকদের দিকে, আর তাফসীরকারেরা সামান্য ভিন্ন ভাষায় ইশারাটা খুলে বলেন। তাবারীর কথায়, যারা মানুষকে মাপে আর ওজনে কম দেয়। মুয়াসসারের কথায়, ওই মুতাফফিফরা। বাগাভীর কথায়, যারা এ কাজ করে। সা'দী হুঁশিয়ারির লক্ষ্য হিসেবে মুতাফফিফীনের নাম নেন। কুরতুবী তাদের চেনান তাদের কাজ দিয়ে, কম দেওয়ার দুঃসাহস দিয়ে। সূরা এইমাত্র যাদের বর্ণনা দিল, কোনো তাফসীরই এখানে ইশারাটাকে তাদের বাইরে টেনে নেয় না।"
          },
          {
            "en": "Mab'uthun, ones raised, is filled in as well. At-Tabari: raised from their graves after their deaths. Al-Muyassar makes Allah the agent: that it is Allah who raises them and calls them to account for their deeds. Al-Qurtubi joins the raising to a questioning: that they will be raised and then asked about what they did. In all three the raising is not where the sentence stops. It leads to an account, and the account is what the short measure will have to meet.",
            "bn": "মাবউসূন, যাদের ওঠানো হবে, এ শব্দও তাঁরা খুলে বলেন। তাবারী বলেন, মৃত্যুর পর কবর থেকে ওঠানো। মুয়াসসার কাজটির কর্তা হিসেবে আল্লাহর নাম আনে: আল্লাহই তাদের ওঠাবেন, আর তাদের আমলের হিসাব নেবেন। কুরতুবী ওঠানোর সঙ্গে জুড়ে দেন জিজ্ঞাসাবাদ: তাদের ওঠানো হবে, তারপর যা করেছে সে বিষয়ে প্রশ্ন করা হবে। তিনজনের কাছেই ওঠানোতে কথা শেষ হয় না। ওঠানোর পরে আছে হিসাব। আর কম মাপকে শেষ পর্যন্ত দাঁড়াতে হবে সেই হিসাবেরই সামনে।"
          },
          {
            "en": "Notice too how the verse speaks. Ula'ika and annahum are third person: the surah talks about these people, not to them, and the listener overhears the question. The commentators consulted here keep the pointer on the mutaffifin and do not hand it to anyone else. That leaves the reader with a narrow task. It is not to fill the word those with other people's names, but to check, quietly, whether its description has begun to fit the person doing the reading.",
            "bn": "আয়াতটি কীভাবে কথা বলছে, সেটাও খেয়াল করার মতো। উলাইকা আর আন্নাহুম, দুটো শব্দই অনুপস্থিত লোকদের কথা বলে। সূরা এ লোকদের সম্পর্কে বলছে, তাদের সঙ্গে নয়, আর শ্রোতা প্রশ্নটা শুনছে পাশ থেকে। তাফসীরকারেরা ইশারাটা মুতাফফিফীনের উপরেই রাখেন, অন্য কারও হাতে তুলে দেন না। ফলে পাঠকের কাজটা সরু। ওরা শব্দটার ভেতরে অন্য মানুষের নাম বসানো তার কাজ নয়। তার কাজ চুপচাপ যাচাই করা, বর্ণনাটা যে পড়ছে তার নিজের গায়েই খাপ খেতে শুরু করেছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where a Short Measure Begins",
          "bn": "কম মাপের শুরু কোথায়"
        },
        "p": [
          {
            "en": "As-Sa'di names the cause outright. What made them bold enough to give short, he writes, was their lack of iman in the Last Day. Had they believed in it, and known that they would stand before Allah, who reckons with them over little and much, they would have given it up and repented of it. The direction of the claim is worth noticing. It does not say that cheating erodes faith; it says that missing faith is what lets the cheating begin.",
            "bn": "সা'দী কারণটা সরাসরি বলে দেন। তাঁর মতে, কম দেওয়ার দুঃসাহস তারা পেয়েছে আখিরাতের উপর ঈমান না থাকায়। ঈমান থাকলে, আর জানলে যে তাদের দাঁড়াতে হবে আল্লাহর সামনে, যিনি অল্প-বেশি সবকিছুর হিসাব নেবেন, তারা এ কাজ ছেড়ে দিত, এর জন্য তওবা করত। দাবিটা কোন দিক থেকে আসছে, সেটা লক্ষ করার মতো। এখানে বলা হচ্ছে না যে ঠকানো ঈমান ক্ষয় করে। বলা হচ্ছে, ঈমানের ঘাটতিই ঠকানোর দরজা খুলে দেয়।"
          },
          {
            "en": "Al-Qurtubi points the same way when he says they act as if the matter never crosses their minds as something to answer for. Read with these commentators, the verse moves the problem of the scale from the hand to the heart. A short measure is usually small, a little grain or a sliver of weight, and it stays small because the one taking it expects no one to count. The verse does not argue with the arithmetic. It argues with the expectation.",
            "bn": "কুরতুবীও একই দিকে ইঙ্গিত করেন, যখন বলেন যে তারা এমনভাবে চলে, যেন জবাবদিহির বিষয় হিসেবে ব্যাপারটা কখনো তাদের মাথায় আসে না। এই তাফসীরকারদের সঙ্গে পড়লে আয়াতটি দাঁড়িপাল্লার সমস্যাকে হাত থেকে সরিয়ে নিয়ে যায় অন্তরে। কম মাপ সাধারণত সামান্যই হয়, অল্প একটু শস্য বা ওজনের ছোট্ট একটা ফাঁক। আর তা সামান্যই থাকে, কারণ যে নিচ্ছে সে ধরে নেয়, কেউ গুনে দেখবে না। আয়াত হিসাবের অঙ্ক নিয়ে তর্ক করে না। তর্ক করে ওই ধরে নেওয়াটা নিয়ে।"
          },
          {
            "en": "The two readings of yazunnu leave the reader with two tests. On the certainty reading, the question is whether what I say I believe about the resurrection has reached my hands. On al-Qurtubi's reported second reading, the question is humbler: even where my conviction wavers, does the bare possibility of being raised make me take the cautious course? Neither test needs anyone else to be named. Both are put to whoever happens to be holding the scale at that moment, and today that may be me.",
            "bn": "ইয়াজুন্নুর দুই পাঠ পাঠকের সামনে রাখে দুটি পরীক্ষা। নিশ্চিত বিশ্বাসের পাঠে প্রশ্ন হলো, পুনরুত্থান নিয়ে মুখে যা বিশ্বাস করি বলি, তা কি আমার হাত পর্যন্ত পৌঁছেছে? কুরতুবীর উল্লেখ করা দ্বিতীয় পাঠে প্রশ্নটা আরও বিনীত: বিশ্বাস যেখানে টলমল করে, সেখানেও কি ওঠানোর নিছক সম্ভাবনা আমাকে সাবধানের পথে রাখে? কোনো পরীক্ষাতেই অন্য কারও নাম নেওয়ার দরকার পড়ে না। যে মুহূর্তে যার হাতে দাঁড়িপাল্লা, প্রশ্ন দুটি তারই জন্য। আর আজ সে মানুষটা হয়তো আমিই।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far a Measure Reaches",
          "bn": "মাপের সীমানা কতদূর"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the English abridgement on the surah's opening verses, sets this passage beside the command to give full measure elsewhere. He cites 17:35, give full measure when you measure and weigh with a straight balance; 6:152, give full measure and full weight with justice, We burden no soul beyond what it can bear; and 55:9, observe the weight with equity and do not make the balance deficient. He adds that Allah destroyed the people of Shu'ayb (AS) because of their cheating in weights and measures.",
            "bn": "ইবন কাসীর, তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে সূরার শুরুর আয়াতগুলোর আলোচনায়, এ অংশকে রাখেন কুরআনের অন্য জায়গার পুরো মাপ দেওয়ার নির্দেশের পাশে। তিনি উদ্ধৃত করেন ১৭:৩৫: মাপলে পুরো মাপ দাও, আর সঠিক দাঁড়িপাল্লায় ওজন করো। ৬:১৫২: ন্যায়ের সঙ্গে মাপ আর ওজন পুরো করো, আমি কাউকে তার সাধ্যের বাইরে ভার দিই না। আর ৫৫:৯: ইনসাফের সঙ্গে ওজন ঠিক রাখো, পাল্লায় কম দিয়ো না। তিনি আরও বলেন, মাপে আর ওজনে ঠকানোর কারণে আল্লাহ শুআইব (আঃ)-এর কওমকে ধ্বংস করেছিলেন।"
          },
          {
            "en": "Ma'arif al-Qur'an widens the word itself. Since the purpose of weighing and measuring is to give a person what is due, it argues, tatfif is not confined to scales. It covers every means by which someone's right is assessed, whether by weight, measure, number or anything else. Its example is a worker who has agreed to work specified hours and then cuts them short. On that reading the question of 83:4 reaches anyone who owes anything, and the first person it reaches is whoever is reading it.",
            "bn": "মাআরিফুল কুরআন শব্দটির পরিধিই বাড়িয়ে দেয়। তার যুক্তি: মাপা আর ওজন করার উদ্দেশ্য তো মানুষকে তার প্রাপ্য বুঝিয়ে দেওয়া। তাই তাতফীফ শুধু দাঁড়িপাল্লায় সীমাবদ্ধ নয়। কারও হক যেভাবেই নির্ধারিত হোক, ওজনে, মাপে, সংখ্যায় বা অন্য কোনো উপায়ে, সবই এর আওতায়। উদাহরণ হিসেবে মাআরিফ আনে এমন কর্মীর কথা, যে নির্দিষ্ট সময় কাজের চুক্তি করে তারপর সময় কম দেয়। এ পাঠে ৮৩:৪ আয়াতের প্রশ্ন পৌঁছে যায় এমন প্রত্যেকের কাছে, যার কাঁধে কারও কোনো পাওনা আছে। আর সবার আগে পৌঁছায় যে পড়ছে, তার কাছে।"
          },
          {
            "en": "Al-Muyassar, whose paraphrase runs 83:2 to 83:4 as a single passage, draws an argument from the lesser case to the greater. If this severe punishment is for those who give short in measure and weight, how then of whoever steals and embezzles from both, and cheats people of their things? He is, it says, more deserving of the threat than those who skimp on the measure. The question of 83:4 is put to the small fraud, and by that reasoning it falls harder still on the large fraud.",
            "bn": "মুয়াসসার ৮৩:২ থেকে ৮৩:৪ পর্যন্ত একটানা এক অনুচ্ছেদে ব্যাখ্যা করে, আর সেখানে ছোট থেকে বড়র দিকে যুক্তি টানে। মাপে আর ওজনে যারা কম দেয়, এ কঠিন শাস্তি যদি তাদের জন্য হয়, তবে যে পাল্লা আর মাপ থেকেই চুরি করে, আত্মসাৎ করে, আর মানুষকে তাদের জিনিসে ঠকায়, তার অবস্থা কী হবে? মুয়াসসারের ভাষায়, মাপে কমতি করা লোকদের চেয়ে সে-ই এ হুঁশিয়ারির বেশি উপযুক্ত। ৮৩:৪ আয়াতের প্রশ্ন ছোট প্রতারককে করা হয়েছে, আর এ যুক্তিতে বড় প্রতারকের উপর তা পড়ে আরও ভারী হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report From Madinah",
          "bn": "মদীনা থেকে আসা বর্ণনা"
        },
        "p": [
          {
            "en": "Two of the tafsirs consulted here cite one narration on how the surah came. Ibn Kathir names an-Nasa'i and Ibn Majah; Ma'arif al-Qur'an names al-Hakim, an-Nasa'i and Ibn Majah. In Sunan Ibn Majah 2223, from Ibn 'Abbas (RA): \"When the Prophet (ﷺ) came to Al-Madinah, they were the worst people in weights and measures. Then Allah, Glorious is He revealed: 'Woe to the Mutaffifun (those who give less in measure and weight)', and they were fair in weights and measures after that.\"",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার দুটিতে সূরাটি নাজিলের প্রেক্ষাপট নিয়ে একই বর্ণনা এসেছে। ইবন কাসীর নাম নেন নাসাঈ ও ইবন মাজাহর। মাআরিফুল কুরআন নাম নেয় হাকিম, নাসাঈ ও ইবন মাজাহর। সুনানে ইবন মাজাহর ২২২৩ নম্বরে ইবন আব্বাস (রাঃ) থেকে বর্ণিত: \"নবী ﷺ যখন মদীনায় এলেন, তখন মাপে আর ওজনে তারা ছিল সবচেয়ে খারাপ লোক। তখন মহিমান্বিত আল্লাহ নাজিল করলেন: 'দুর্ভোগ মুতাফফিফীনের জন্য (যারা মাপে ও ওজনে কম দেয়)'। এরপর থেকে তারা মাপে আর ওজনে ঠিকঠাক দিতে লাগল।\""
          },
          {
            "en": "The text consulted for this report shows no grading from Ibn Majah himself, and none is supplied here. Ma'arif al-Qur'an describes the report as having a sound chain; that is Ma'arif's own assessment, reported as such. The narration concerns the surah's first verse and its revelation, not 83:4 in particular, and no tafsir consulted here attaches a hadith to 83:4 itself. The surah's place is also disputed: Ma'arif reports Ibn Mas'ud (RA) calling it Makkan, and Ibn 'Abbas (RA), Qatadah, Muqatil and ad-Dahhak calling it Madinan apart from about eight verses.",
            "bn": "এ বর্ণনার জন্য যে পাঠ দেখা হয়েছে, তাতে ইবন মাজাহর নিজের কোনো মান নির্ণয় নেই, এখানেও কোনো মান যোগ করা হচ্ছে না। মাআরিফুল কুরআন বর্ণনাটির সনদকে সহীহ বলে। এটা মাআরিফের নিজস্ব মূল্যায়ন, সেভাবেই উল্লেখ করা হলো। বর্ণনাটি সূরার প্রথম আয়াত আর সূরার নাজিল হওয়া নিয়ে, বিশেষ করে ৮৩:৪ নিয়ে নয়। দেখা কোনো তাফসীরই ৮৩:৪ আয়াতের সঙ্গে কোনো হাদিস জুড়ে দেয় না। সূরাটি কোথায় নাজিল হয়েছে, তা নিয়েও মতভেদ আছে। মাআরিফ জানায়, ইবন মাসউদ (রাঃ)-এর মতে এটি মক্কী। আর ইবন আব্বাস (রাঃ), কাতাদা, মুকাতিল ও দাহহাকের মতে মাদানী, তবে প্রায় আটটি আয়াত মক্কী।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mirror, Never a Verdict",
          "bn": "আয়না, রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse questions a group the surah has just described, the mutaffifin of 83:1 to 83:3, and it licenses nothing against any living person or community. It names no trade, no town and no people of today. The narration on its setting ends with the people it describes measuring fairly, which is a poor foundation for anyone's contempt. Whoever uses the verse to brand a seller, a profession or a nation has turned a question meant for the heart into an accusation the text never makes.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি প্রশ্ন করছে সেই দলকে, যাদের বর্ণনা সূরা এইমাত্র দিল: ৮৩:১ থেকে ৮৩:৩ আয়াতের মুতাফফিফীন। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজকের কোনো পেশা, কোনো শহর বা কোনো জাতির নাম এতে নেই। এর প্রেক্ষাপট নিয়ে যে বর্ণনা, তা শেষ হয়েছে এ কথায় যে বর্ণিত লোকেরা পরে ঠিকঠাক মাপ দিতে লাগল। কারও প্রতি অবজ্ঞার ভিত্তি এখানে খোঁজা অর্থহীন। কেউ যদি আয়াতটি দিয়ে কোনো বিক্রেতা, পেশা বা জাতির গায়ে দাগ লাগায়, তবে অন্তরের জন্য রাখা এক প্রশ্নকে সে বানিয়ে ফেলল এমন অভিযোগ, যা কুরআন কোথাও করেনি।"
          },
          {
            "en": "What the verse does invite is a question put to oneself. On every gloss the commentators give, certainty, wavering, fear or firm belief, the measure in the hand answers to what the heart expects. The next two verses, 83:5 and 83:6, say what the raising is for, and they are their own entries. Here it is enough to ask the verse's own question with nobody else in view: do I not think that I will be raised, and does my measure today look like it?",
            "bn": "আয়াতটি যা চায়, তা হলো নিজেকে নিজে প্রশ্ন করা। তাফসীরকারেরা যে ব্যাখ্যাই দিন, নিশ্চিত বিশ্বাস, দোলাচল, ভয় বা দৃঢ় আকীদা, হাতের মাপ চলে অন্তরের প্রত্যাশা মেনে। পরের দুই আয়াত, ৮৩:৫ ও ৮৩:৬, বলে ওঠানো কীসের জন্য। সেগুলোর আলোচনা তাদের নিজ জায়গায়। এখানে অন্য কারও দিকে না তাকিয়ে আয়াতের নিজের প্রশ্নটা করাই যথেষ্ট: আমি কি মনে করি না যে আমাকে আবার ওঠানো হবে? আর আজ আমার মাপ দেখে কি তা বোঝা যায়?"
          }
        ]
      }
    ]
  },
  "83:5": {
    "sections": [
      {
        "h": {
          "en": "A Day Left Unnamed",
          "bn": "নাম না-বলা এক দিন"
        },
        "p": [
          {
            "en": "Li-yawmin 'azim: for a tremendous Day. In Arabic the verse is two words, a noun and its adjective, with the small preposition li-, for, fixed to the front of the noun. It does not open a new sentence. It finishes the question that 83:4 put about those who give short measure: do they not think that they will be raised? This verse says what they are raised for. Al-Muyassar folds it straight into the raising: their being raised, it writes, will be on a Day great in horror. The verse adds no verb of its own.",
            "bn": "লিয়াওমিন আযীম: এক মহা দিবসের জন্য। আরবিতে আয়াতটি দুটি শব্দ, একটি বিশেষ্য আর তার বিশেষণ। বিশেষ্যের সামনে জোড়া আছে ছোট্ট অব্যয় লি, অর্থ জন্য। এখানে নতুন কোনো বাক্য শুরু হচ্ছে না। ৮৩:৪ আয়াত যারা মাপে কম দেয় তাদের নিয়ে যে প্রশ্ন তুলেছিল, এ আয়াত সেটাই শেষ করে: তারা কি ভাবে না যে তাদের আবার ওঠানো হবে? কীসের জন্য ওঠানো হবে, তা বলছে এই আয়াত। মুয়াসসার একে সরাসরি পুনরুত্থানের সঙ্গে গেঁথে দেয়: তাদের ওঠানো হবে এমন এক দিনে, যার বিভীষিকা বিশাল। আয়াতের নিজের কোনো ক্রিয়াপদ নেই।"
          },
          {
            "en": "The noun is indefinite: a day, not the day. For the length of these two words the verse does not say which day it means, only how great it is. The next verse supplies the name by describing what happens in it: the Day when mankind will stand before the Lord of the worlds (83:6). The commentators consulted here do not wait for it. Al-Qurtubi and al-Baghawi identify the Day in the same breath as the gloss: it is the Day of Resurrection. Neither records another candidate, and none of the texts read for this verse disputes it.",
            "bn": "বিশেষ্যটি অনির্দিষ্ট: একটি দিন, নির্দিষ্ট করে 'সেই দিন' নয়। এ দুটি শব্দ যতক্ষণ চলে, আয়াত জানায় না কোন দিনের কথা বলছে, জানায় কেবল দিনটি কত বড়। নামটা আসে পরের আয়াতে, সেদিন কী ঘটবে তার বর্ণনা দিয়ে: যেদিন মানুষ বিশ্বজগতের প্রতিপালকের সামনে দাঁড়াবে (৮৩:৬)। তবে এখানে যাঁদের তাফসীর পড়া হয়েছে, তাঁরা সে পর্যন্ত অপেক্ষা করেন না। কুরতুবী আর বাগাভী শব্দের ব্যাখ্যার সঙ্গে সঙ্গেই দিনটিকে চিনিয়ে দেন: এটা কিয়ামতের দিন। দুজনের কেউই অন্য কোনো সম্ভাবনার কথা আনেন না, আর এ আয়াতের জন্য পড়া কোনো তাফসীরেই এ নিয়ে দ্বিমত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Horror, Fright, and Weight",
          "bn": "বিভীষিকা, আতঙ্ক আর গুরুভার"
        },
        "p": [
          {
            "en": "At-Tabari restates the verse and then glosses the adjective in three short phrases: 'azimin sha'nuhu, ha'ilin amruhu, fazi'in hawluhu. Great in its standing, fearsome in its affair, dreadful in its terror. Each phrase pairs a word of size or fear with something belonging to the Day. He does not say here what the terror consists of; he names what it does to whoever faces it. Al-Qurtubi keeps only the first of those ideas. The Day is great in its sha'n, its matter or standing, he writes, and it is the Day of Resurrection.",
            "bn": "তাবারী আয়াতটি আবার উচ্চারণ করে বিশেষণটির ব্যাখ্যা দেন ছোট ছোট তিনটি কথায়: আযীমিন শা'নুহু, হাইলিন আমরুহু, ফাযীইন হাওলুহু। এর মর্যাদা বিশাল, এর ব্যাপার ভীতিকর, এর বিভীষিকা ভয়ংকর। প্রতিটি কথায় বড়ত্ব বা ভয়ের একটি শব্দ জোড়া হয়েছে দিনটির কোনো একটি দিকের সঙ্গে। সেই বিভীষিকা আসলে কী, তাবারী এখানে তা খুলে বলেন না। তিনি বলেন, যে তার মুখোমুখি হবে তার উপর এর প্রভাব কী। কুরতুবী রাখেন শুধু প্রথম ভাবটি। তাঁর ভাষায়, দিনটি তার শা'ন, অর্থাৎ ব্যাপার ও মর্যাদায় বিশাল, আর তা কিয়ামতের দিন।"
          },
          {
            "en": "Ibn Kathir, in his Arabic, piles up three descriptions of his own: 'azim al-hawl, kathir al-faza', jalil al-khatb. Great in horror, abundant in fright, weighty in its affair. His English abridgement keeps the sense: a Day that contains great horror and tremendous fright. Al-Muyassar uses the first of them, 'azim al-hawl, great in horror. So the word hawl, terror, appears in three of the glosses, and the Day's sha'n or amr, its matter, in two. The texts agree. They look at one Day from two sides: how great its business is, and how much fear it brings.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে নিজের তিনটি বর্ণনা পরপর সাজান: আযীমুল হাওল, কাসীরুল ফাযা', জালীলুল খাতব। বিভীষিকায় বিশাল, আতঙ্কে ভরপুর, ব্যাপারে গুরুভার। তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণেও ভাবটি আছে: এমন এক দিন, যাতে আছে প্রচণ্ড বিভীষিকা আর ভীষণ আতঙ্ক। মুয়াসসার নেয় এর প্রথমটি, আযীমুল হাওল, বিভীষিকায় বিশাল। ফলে হাওল, অর্থাৎ বিভীষিকা, শব্দটি এসেছে তিনটি ব্যাখ্যায়, আর দিনের শা'ন বা আমর, অর্থাৎ ব্যাপার, এসেছে দুটিতে। তাফসীরগুলোর মধ্যে কোনো বিরোধ নেই। একই দিনকে তাঁরা দেখছেন দুই দিক থেকে: এর কাজ কত বড়, আর এ কতটা ভয় নিয়ে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Loss Counts Then",
          "bn": "সেদিন কার ক্ষতি গোনা হবে"
        },
        "p": [
          {
            "en": "Ibn Kathir ends his Arabic gloss with a consequence: man khasira fihi udkhila naran hamiyah, whoever loses on that Day is made to enter a scorching Fire. His English abridgement keeps the clause: whoever loses on this Day will be made to enter into a blazing fire. The verb khasira, to lose, comes from the root kh-s-r. So does yukhsirun in 83:3, the word for what the mutaffifin do when they measure out to others: they cause loss. Ibn Kathir does not point to the echo. It is there in the letters, and noticing it is this article's own observation.",
            "bn": "ইবন কাসীর তাঁর আরবি ব্যাখ্যা শেষ করেন একটি পরিণতির কথা বলে: মান খাসিরা ফীহি উদখিলা নারান হামিয়াহ, সেদিন যে ক্ষতিগ্রস্ত হবে, তাকে ঢোকানো হবে জ্বলন্ত আগুনে। তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণেও কথাটা আছে। খাসিরা, অর্থাৎ ক্ষতিগ্রস্ত হওয়া, ক্রিয়াটি এসেছে খ-স-র ধাতু থেকে। ৮৩:৩ আয়াতের ইউখসিরূনও একই ধাতুর। মুতাফফিফরা অন্যকে মেপে দেওয়ার সময় যা করে, এ শব্দ সেটাই বোঝায়: তারা ক্ষতি করে, কম দেয়। এই প্রতিধ্বনির দিকে ইবন কাসীর ইঙ্গিত করেন না। মিলটা অক্ষরের ভেতরেই আছে, আর সেটা লক্ষ করা এ লেখার নিজস্ব পর্যবেক্ষণ।"
          },
          {
            "en": "Read side by side, the two verses reverse the scale. In 83:3 the mutaffif causes someone else a small loss. In Ibn Kathir's gloss on 83:5 the loss that matters is the loser's own, and it is not small. The short measure is slight by design: a little grain kept back at the brim, a sliver taken off the weight. The verse sets that slightness against a Day every gloss calls great. Al-Muyassar adds that on it Allah reckons with people over little and much. As-Sa'di uses the same phrase, already quoted under 83:4, and it is not repeated here.",
            "bn": "দুটি আয়াত পাশাপাশি পড়লে দাঁড়িপাল্লাটা উল্টে যায়। ৮৩:৩ আয়াতে মুতাফফিফ অন্যের সামান্য ক্ষতি করে। ৮৩:৫ আয়াতে ইবন কাসীরের ব্যাখ্যায় যে ক্ষতির হিসাব হবে, তা ক্ষতিগ্রস্তের নিজের, আর তা মোটেও সামান্য নয়। মাপের কমতি তো ইচ্ছে করেই সামান্য রাখা হয়: পাত্রের কিনারে একটু শস্য আটকে রাখা, ওজন থেকে এক চিলতে সরিয়ে নেওয়া। আয়াতটি এই সামান্যকে দাঁড় করায় এমন এক দিনের সামনে, যাকে প্রতিটি ব্যাখ্যা বিশাল বলেছে। মুয়াসসার যোগ করে, সেদিন আল্লাহ অল্প-বেশি সবকিছুর হিসাব নেবেন। সা'দীও একই কথা বলেছেন, যা ৮৩:৪ আয়াতের আলোচনায় এসে গেছে, তাই এখানে আর বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Barefoot Before the Lord",
          "bn": "খালি পায়ে রবের সামনে"
        },
        "p": [
          {
            "en": "What makes the Day great is spelled out in 83:6, a verse with its own entry, and the commentators read the two together. Al-Muyassar runs straight on: a Day on which people stand before Allah, who reckons with them, and they are humbled in it before Allah, the Lord of the worlds. Ibn Kathir's English abridgement, on 83:6, says they will stand barefooted, naked and uncircumcised, at a station that will be difficult, hard and distressful for the criminals, covered by a command from Allah that strength and the senses cannot bear.",
            "bn": "দিনটি কেন এত বড়, তা খুলে বলা হয়েছে ৮৩:৬ আয়াতে। সে আয়াতের আলোচনা আলাদা, তবে তাফসীরকারেরা দুটিকে একসঙ্গেই পড়েন। মুয়াসসার এক টানে বলে যায়: এমন এক দিন, যেদিন মানুষ আল্লাহর সামনে দাঁড়াবে, তিনি তাদের হিসাব নেবেন, আর সেদিন তারা বিশ্বজগতের রব আল্লাহর সামনে বিনীত হয়ে থাকবে। ৮৩:৬ আয়াতের আলোচনায় ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ বলে, তারা দাঁড়াবে খালি পায়ে, বস্ত্রহীন, খতনাহীন অবস্থায়। অপরাধীদের জন্য সে জায়গা হবে কঠিন, কষ্টের আর দুর্বিষহ। আল্লাহর এমন এক আদেশ তাদের ঢেকে ফেলবে, যা সইবার শক্তি দেহে বা ইন্দ্রিয়ে থাকবে না।"
          },
          {
            "en": "Ibn Kathir then relays two statements on how long the standing lasts, both of which he says Ibn Jarir, that is at-Tabari, recorded. From Ibn Mas'ud (RA): they will stand for forty years with their heads raised toward the sky, and no one will speak to them. From Ibn 'Umar (RA): they will stand for a hundred years. These are Companions' words as Ibn Kathir gives them, not raised to the Prophet ﷺ, and at-Tabari's own pages on 83:6 were not read for this article. The figures differ, and the difference is left as it stands.",
            "bn": "এরপর ইবন কাসীর দাঁড়িয়ে থাকার মেয়াদ নিয়ে দুটি উক্তি আনেন। তাঁর ভাষ্যে দুটিই ইবন জারীর, অর্থাৎ তাবারী, বর্ণনা করেছেন। ইবন মাসউদ (রাঃ) থেকে: তারা আকাশের দিকে মাথা তুলে ৪০ বছর দাঁড়িয়ে থাকবে, কেউ তাদের সঙ্গে কথা বলবে না। ইবন উমার (রাঃ) থেকে: তারা দাঁড়িয়ে থাকবে ১০০ বছর। দুটিই সাহাবিদের কথা, ইবন কাসীর যেভাবে এনেছেন সেভাবে। নবী ﷺ পর্যন্ত এগুলো পৌঁছানো হয়নি, আর ৮৩:৬ আয়াতে তাবারীর নিজের পাতা এ লেখার জন্য পড়া হয়নি। দুই সংখ্যার মধ্যে পার্থক্য আছে, পার্থক্যটা যেমন আছে তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Sweat Up to the Ears",
          "bn": "কান অবধি ঘাম"
        },
        "p": [
          {
            "en": "Ibn Kathir's first narration comes from Ibn 'Umar (RA), through Malik from Nafi'. He adds that al-Bukhari recorded it from Malik and from 'Abdullah ibn 'Awn, and that Muslim recorded it by two routes. In Sahih al-Bukhari 4938, 'Abdullah ibn 'Umar (RA) narrates: \"The Prophet (ﷺ) said, 'On the Day when all mankind will stand before the Lord of the Worlds, some of them will be enveloped in their sweat up to the middle of their ears.'\" The Prophet ﷺ recites the words of 83:6 and then completes the picture they open.",
            "bn": "ইবন কাসীরের প্রথম বর্ণনাটি ইবন উমার (রাঃ) থেকে, মালিক হয়ে নাফি'র সূত্রে। তিনি যোগ করেন, বুখারী এটি এনেছেন মালিক ও আবদুল্লাহ ইবন আওন দুজনের সূত্রে, আর মুসলিম এনেছেন দুটি সূত্রে। সহীহ বুখারীর ৪৯৩৮ নম্বরে আবদুল্লাহ ইবন উমার (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"যেদিন সমস্ত মানুষ বিশ্বজগতের প্রতিপালকের সামনে দাঁড়াবে, সেদিন তাদের কেউ কেউ কানের মাঝ বরাবর পর্যন্ত নিজের ঘামে ডুবে থাকবে।\" (আমাদের অনুবাদ) নবী ﷺ ৮৩:৬ আয়াতের শব্দগুলো পাঠ করেন, তারপর সে শব্দ যে দৃশ্য খুলে দেয়, তা পূর্ণ করে দেন।"
          },
          {
            "en": "Al-Bukhari gives it again at 6531 through Ibn 'Awn, and Sahih Muslim 2862 carries it through several chains from Nafi', which fits Ibn Kathir's description. One limit needs stating. This narration is on 83:6: it quotes that verse and describes its Day. No commentary read here attaches a hadith to the two words of 83:5 on their own. It belongs here only because 83:6 names the Day that this verse calls tremendous, and the narration shows a little of what that greatness means for those standing in it.",
            "bn": "বুখারী ৬৫৩১ নম্বরে ইবন আওনের সূত্রে এটি আবার এনেছেন, আর সহীহ মুসলিমের ২৮৬২ নম্বরে নাফি' থেকে কয়েকটি সূত্রে এটি আছে। ইবন কাসীরের বর্ণনার সঙ্গে তা মিলে যায়। তবে একটা সীমা পরিষ্কার করে বলা দরকার। এ হাদিস ৮৩:৬ আয়াত নিয়ে। এতে সে আয়াত উদ্ধৃত হয়েছে, আর তার দিনেরই বর্ণনা আছে। এখানে পড়া কোনো তাফসীর ৮৩:৫ আয়াতের এ দুটি শব্দের সঙ্গে আলাদা করে কোনো হাদিস জোড়েনি। হাদিসটি এখানে এসেছে কেবল এ কারণে যে, এ আয়াত যে দিনকে মহা দিবস বলেছে, ৮৩:৬ আয়াত সেই দিনেরই নাম বলে। আর যারা সেদিন দাঁড়াবে, তাদের জন্য সেই বিশালতার অর্থ কী, হাদিসটি তার খানিকটা দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Each by the Measure of Deeds",
          "bn": "যার যার আমলের মাপে"
        },
        "p": [
          {
            "en": "Ibn Kathir's second narration is from al-Miqdad ibn al-Aswad (RA). He gives it in Imam Ahmad's wording and says Muslim and at-Tirmidhi recorded it. The entry in Sahih Muslim, 2864, was fetched for this article, and what follows is a summary of it, not a quotation. In summary: al-Miqdad's report in Sahih Muslim 2864 describes the sun brought near on that Day and people standing in sweat by the measure of their deeds, some to the ankles and some fully bridled by it.",
            "bn": "ইবন কাসীরের দ্বিতীয় বর্ণনাটি মিকদাদ ইবনুল আসওয়াদ (রাঃ) থেকে। তিনি এটি আনেন ইমাম আহমাদের শব্দে, আর বলেন, মুসলিম ও তিরমিযী এটি বর্ণনা করেছেন। সহীহ মুসলিমের ২৮৬৪ নম্বর বর্ণনাটি এ লেখার জন্য খুলে দেখা হয়েছে। নিচে তার সারকথা দেওয়া হলো, হুবহু উদ্ধৃতি নয়। সারকথা: সহীহ মুসলিমের ২৮৬৪ নম্বরে মিকদাদ (রাঃ)-এর বর্ণনায় আছে, সেদিন সূর্যকে কাছে আনা হবে, আর মানুষ নিজ নিজ আমলের মাপে ঘামে দাঁড়িয়ে থাকবে। কারও ঘাম থাকবে গোড়ালি পর্যন্ত, আর কাউকে ঘাম পুরোপুরি লাগামের মতো আটকে ধরবে।"
          },
          {
            "en": "The narration is in Sahih Muslim. Like Ibn 'Umar's, it describes the standing of 83:6 and is not attached to the words of 83:5 themselves. It is given here as a summary rather than a quotation: the English rendering available for it could not be quoted as it stands, and this article does not set its own wording of a hadith inside quotation marks. What matters in it for this verse is plain: the Day is shared, but the sweat is not.",
            "bn": "বর্ণনাটি সহীহ মুসলিমে আছে। ইবন উমার (রাঃ)-এর বর্ণনার মতো এটিও ৮৩:৬ আয়াতের দাঁড়িয়ে থাকার বর্ণনা, ৮৩:৫ আয়াতের শব্দের সঙ্গে সরাসরি জোড়া নয়। এখানে এটি উদ্ধৃতি হিসেবে নয়, সারকথা হিসেবে এসেছে। এর যে ইংরেজি অনুবাদ পাওয়া যায়, তা যেমন আছে তেমন উদ্ধৃত করার মতো নয়, আর হাদিসের নিজের করা অনুবাদ এ লেখা উদ্ধৃতিচিহ্নের ভেতরে রাখে না। এ আয়াতের জন্য এর যে খুঁটিনাটি জরুরি তা হলো: দিনটি সবার জন্য এক, কিন্তু ঘাম সবার এক নয়।"
          },
          {
            "en": "One phrase in it rewards a second look: 'ala qadri a'malihim, according to the measure of their deeds. The surah opened on people who gave short measure. In this narration the Day itself works by measure, and the sweat rises to exactly what each person did. Neither Muslim nor Ibn Kathir draws that link; it is offered here as a reflection, not as their reading. It also shows something the bare adjective cannot. The Day is tremendous for everyone who stands in it, yet it is not the same for everyone, and what decides the difference is the deeds.",
            "bn": "বর্ণনার একটি কথা আবার ভেবে দেখার মতো: আলা কাদরি আ'মালিহিম, নিজ নিজ আমলের পরিমাণ অনুযায়ী। সূরাটি শুরু হয়েছিল মাপে কম দেওয়া লোকদের কথা দিয়ে। এ হাদিসে খোদ সেই দিনটাই চলে মাপ ধরে। প্রত্যেকে যা করেছে, ঘাম ওঠে ঠিক ততখানি। এ যোগসূত্র মুসলিম বা ইবন কাসীর কেউই টানেননি। এখানে এটা ভাবনা হিসেবে রাখা হলো, তাঁদের ব্যাখ্যা হিসেবে নয়। শুধু বিশেষণটি যা দেখাতে পারে না, হাদিসটি তা-ও দেখায়। সেদিন যারা দাঁড়াবে, সবার জন্যই দিনটি ভয়াবহ। তবু সবার জন্য দিনটি এক রকম নয়, আর পার্থক্যটা ঠিক করে দেয় আমল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fear Prophets Voiced",
          "bn": "নবীদের মুখে এই ভয়"
        },
        "p": [
          {
            "en": "The pair yawm 'azim, a tremendous day, recurs in the Qur'an, and almost every time it follows the word 'adhab: the punishment of a tremendous day. Three times the Prophet ﷺ is told to say it of himself: \"Say, 'Indeed I fear, if I should disobey my Lord, the punishment of a tremendous Day'\" (6:15, and again in 10:15 and 39:13). Nuh (AS) says it to his people (7:59), Hud (AS) to 'Ad (26:135 and 46:21), Salih (AS) over the she-camel (26:156). In 19:37 it is the scene of a tremendous Day. Here, in 83:5, the Day stands alone, without the word punishment.",
            "bn": "ইয়াওমুন আযীম, মহা দিবস, শব্দজোড়টি কুরআনে বারবার এসেছে, আর প্রায় প্রতিবারই আযাব শব্দের পরে: মহা দিবসের শাস্তি। নবী ﷺ-কে তিনবার নিজের ব্যাপারে এ কথা বলতে বলা হয়েছে: \"বল, যদি আমি আমার রবের অবাধ্য হই, তবে আমি বড় (ভয়াবহ) দিনের শাস্তির ভয় করি\" (৬:১৫, আবার ১০:১৫ ও ৩৯:১৩ আয়াতে)। নূহ (আঃ) তাঁর কওমকে এ কথা বলেছেন (৭:৫৯), হূদ (আঃ) বলেছেন আদ জাতিকে (২৬:১৩৫ ও ৪৬:২১), সালিহ (আঃ) বলেছেন উটনীর ব্যাপারে (২৬:১৫৬)। ১৯:৩৭ আয়াতে এসেছে মহা দিবসের উপস্থিতির কথা। আর এখানে, ৮৩:৫ আয়াতে, শাস্তি শব্দটি ছাড়াই দিনটি একা দাঁড়িয়ে আছে।"
          },
          {
            "en": "The fear the verse asks of those who give short measure is a fear the Prophet ﷺ was told to voice about himself first. Ibn Kathir, on 83:6, points to his practice. In Sunan Abu Dawud 766, 'A'ishah (RA) describes how he began his night prayer: takbir, praise, glorification, tahlil and seeking forgiveness, each repeated; then a short supplication for forgiveness, guidance, provision and well-being; and he would seek refuge in Allah from the hardship of standing on the Day of Resurrection. Abu Dawud gives no grading. It concerns his practice in general and is not attached to this verse.",
            "bn": "মাপে যারা কম দেয়, তাদের কাছে আয়াতটি যে ভয় চায়, সেই ভয়ের কথা নবী ﷺ-কে আগে নিজের ব্যাপারেই বলতে বলা হয়েছে। ৮৩:৬ আয়াতের আলোচনায় ইবন কাসীর তাঁর আমলের দিকে ইঙ্গিত করেন। সুনান আবু দাউদের ৭৬৬ নম্বরে আয়েশা (রাঃ) জানান, রাতের নামায তিনি কীভাবে শুরু করতেন: তাকবীর, হামদ, তাসবীহ, তাহলীল আর ইস্তিগফার, প্রতিটি কয়েকবার করে। তারপর মাগফিরাত, হিদায়াত, রিযিক আর সুস্থতার জন্য ছোট একটি দোয়া। আর তিনি কিয়ামতের দিন দাঁড়িয়ে থাকার কষ্ট থেকে আল্লাহর আশ্রয় চাইতেন। আবু দাউদ সেখানে কোনো মান উল্লেখ করেননি। বর্ণনাটি তাঁর সাধারণ আমল নিয়ে, এ আয়াতের সঙ্গে জোড়া নয়।"
          },
          {
            "en": "One occurrence sits close to this surah's subject. Shu'ayb (AS) tells the people of the thicket: \"Give full measure and do not be of those who cause loss\" (26:181). Those who cause loss, al-mukhsirin, comes from the same root as yukhsirun in 83:3. They denied him, and the punishment of the day of the black cloud seized them: \"Indeed, it was the punishment of a terrible day\" (26:189). There the great day is one that came in this world. Here al-Qurtubi and al-Baghawi identify it as the Resurrection. The link between the two passages is this article's observation, not a commentator's.",
            "bn": "একটি জায়গা এ সূরার বিষয়ের খুব কাছাকাছি। শুআইব (আঃ) বনের অধিবাসীদের বলেছিলেন: \"মাপে পূর্ণ মাত্রায় দাও আর যারা মাপে কম দেয় তাদের অন্তর্ভুক্ত হয়ো না\" (২৬:১৮১)। যারা কম দেয়, আরবিতে আল-মুখসিরীন, শব্দটি ৮৩:৩ আয়াতের ইউখসিরূনের ধাতু থেকেই। তারা তাঁকে প্রত্যাখ্যান করল, ফলে মেঘাচ্ছন্ন দিনের শাস্তি তাদের পাকড়াও করল: \"তা ছিল এক মহা দিবসের ‘আযাব\" (২৬:১৮৯)। সেখানে মহা দিবস বলতে দুনিয়াতেই নেমে আসা একটি দিন। আর এখানে কুরতুবী ও বাগাভী দিনটিকে কিয়ামত বলে চিনিয়েছেন। দুই জায়গার এ যোগসূত্র এ লেখার নিজের পর্যবেক্ষণ, কোনো তাফসীরকারের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody Else's Name Here",
          "bn": "এখানে অন্য কারও নাম নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse completes a question about the mutaffifin of 83:1 to 83:3, and 26:189 describes what befell one people in their own time. Both describe what the text describes, and they license nothing against any living person, trade or community. They give no one leave to say which seller today is headed for that Day's loss. The sweat that rises by the measure of deeds, in Muslim's narration, is a scene of the Day itself. It is not a ranking anyone may hand out now, and whoever uses it that way has misread it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াত ৮৩:১ থেকে ৮৩:৩ আয়াতের মুতাফফিফদের নিয়ে তোলা একটি প্রশ্ন শেষ করে। আর ২৬:১৮৯ আয়াত বলে একটি জাতির উপর তাদের নিজেদের সময়ে কী নেমে এসেছিল। দুটি জায়গাই কেবল তা-ই বলে, যা পাঠে আছে। কোনো জীবিত মানুষ, পেশা বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এরা দেয় না। আজকের কোন বিক্রেতা সেদিনের ক্ষতির দিকে যাচ্ছে, তা বলার অধিকারও কাউকে দেয় না। মুসলিমের বর্ণনায় আমলের মাপে ঘাম ওঠার যে ছবি, তা খোদ সেই দিনের দৃশ্য। এখন বসে কাউকে স্তর ভাগ করে দেওয়ার তালিকা এটা নয়। কেউ একে সেভাবে ব্যবহার করলে সে এর অর্থই ভুল বুঝেছে।"
          },
          {
            "en": "What the verse leaves the reader is a question of proportion. The short measure is small; the Day is tremendous; and the Prophet ﷺ was told to say that he feared it. So the useful move is to set this day's small dealings against that one: the hour cut short, the promise half kept, the sum rounded in one's own favour, the word that was nearly true. Then the question of 83:4 and 83:5 can be asked in the first person, with nobody else in view: do I not think that I will be raised, for a tremendous Day?",
            "bn": "আয়াতটি পাঠকের হাতে রেখে যায় অনুপাতের একটি প্রশ্ন। মাপের কমতি সামান্য, দিনটি বিশাল, আর নবী ﷺ-কে বলতে বলা হয়েছে যে তিনি সেদিনকে ভয় করেন। তাই কাজের কথা হলো আজকের ছোট ছোট লেনদেনকে সেদিনের পাশে রেখে দেখা। কাজের সময় থেকে কেটে নেওয়া এক ঘণ্টা, অর্ধেক রাখা কথা, নিজের দিকে গোল করে নেওয়া হিসাব, প্রায় সত্যি একটা কথা। তারপর ৮৩:৪ ও ৮৩:৫ আয়াতের প্রশ্নটা নিজেকেই করা যায়, অন্য কাউকে সামনে না রেখে: আমি কি ভাবি না যে আমাকে আবার ওঠানো হবে, এক মহা দিবসের জন্য?"
          }
        ]
      }
    ]
  },
  "83:6": {
    "sections": [
      {
        "h": {
          "en": "A Day Told by Its Verb",
          "bn": "ক্রিয়াপদ দিয়ে চেনানো দিন"
        },
        "p": [
          {
            "en": "Yawma yaqumu an-nasu li-rabbi al-'alamin: the Day when mankind will stand before the Lord of the worlds. In Arabic the verse is five words. 83:4 asked whether those who give short measure do not think they will be raised, and 83:5 said what for: a tremendous Day, left without a name. This verse tells the Day by what people do in it. There is one verb, yaqumu, stand, and the rest of the sentence hangs on it: who stands, and for whom.",
            "bn": "ইয়াওমা ইয়াকূমুন নাসু লি রাব্বিল আলামীন: যেদিন মানুষ দাঁড়াবে বিশ্বজগতের রবের সামনে। আরবিতে আয়াতটি পাঁচ শব্দের। ৮৩:৪ আয়াতের প্রশ্ন ছিল, যারা মাপে কম দেয় তারা কি ভাবে না যে তাদের ওঠানো হবে? কীসের জন্য, তা বলেছে ৮৩:৫: এক মহা দিবসের জন্য। তবে দিনটির নাম সেখানে নেই। এ আয়াত দিনটিকে চেনায় সেদিন মানুষ কী করবে তা দিয়ে। ক্রিয়াপদ একটাই, ইয়াকূমু, দাঁড়াবে। বাকি কথাটুকু ঝুলে আছে তারই গায়ে: কে দাঁড়াবে, আর কার জন্য।"
          },
          {
            "en": "The commentators ask how this day is tied to the one just mentioned. At-Tabari says it explains the day of 83:5. Since the small li-, for, is not repeated in front of it, it goes back to the word raised, as if to say: do they not think they will be raised on the day mankind stands? He also allows that it simply restates the first day. Al-Qurtubi supplies an unspoken verb, they are raised, and allows the restatement too. Either way the raising and the standing belong to one scene.",
            "bn": "একটু আগে বলা দিনটির সঙ্গে এ দিনের যোগ কোথায়, তাফসীরকারেরা সে প্রশ্ন তোলেন। তাবারী বলেন, এটি ৮৩:৫ আয়াতের দিনেরই ব্যাখ্যা। ছোট্ট লি, অর্থাৎ জন্য, এখানে আর ফিরে আসেনি। তাই কথাটা গিয়ে জোড়া লাগে ওঠানো শব্দের সঙ্গে: তারা কি ভাবে না যে মানুষ যেদিন দাঁড়াবে সেদিন তাদের ওঠানো হবে? তিনি এটাও মানেন যে এখানে হয়তো আগের দিনটিই আরেকবার বলা হলো। কুরতুবী একটা উহ্য ক্রিয়া ধরে নেন, তাদের ওঠানো হবে। আগের দিনটিই আবার বলা হয়েছে, এ সম্ভাবনাও তিনি রাখেন। যেভাবেই পড়া হোক, ওঠা আর দাঁড়ানো একই দৃশ্যের অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Are Standing For",
          "bn": "এই দাঁড়ানো কীসের জন্য"
        },
        "p": [
          {
            "en": "The little li- appears once more, now on the front of rabb: they stand for the Lord of the worlds. Al-Baghawi opens it into three: for His command, for His recompense and for His reckoning. Al-Muyassar pictures the place. Mankind stands before Allah, He reckons with them over the little and the much, and they are humbled before Him. So the standing is not an end in itself. In al-Baghawi's three words something is commanded, something is counted and something is repaid.",
            "bn": "ছোট্ট লি আবার এসেছে, এবার রব শব্দের গোড়ায়: তারা দাঁড়াবে বিশ্বজগতের রবের জন্য। বাগাভী একে তিনটি কথায় খুলে দেন: তাঁর আদেশের জন্য, তাঁর প্রতিদানের জন্য আর তাঁর হিসাবের জন্য। মুয়াসসার জায়গাটার ছবি আঁকে। মানুষ দাঁড়িয়ে আছে আল্লাহর সামনে, তিনি তাদের অল্প-বেশি সবকিছুর হিসাব নিচ্ছেন, আর তারা তাঁর কাছে বিনয়ে নত। কাজেই দাঁড়ানোতেই ব্যাপারটা শেষ নয়। বাগাভীর তিন কথায় আছে একটা আদেশ, একটা হিসাব আর একটা প্রতিদান।"
          },
          {
            "en": "Al-Qurtubi passes on three answers and chooses none. In the first, the verse means the day people stand up out of their graves. In the second, they stand in the Hereafter over the rights of His servants in this world. The third he names: Yazid ar-Rishk said that they stand before Him for judgement. The second answer sits close to the surah's opening, where other people's rights were shaved off at the scale. That link is this article's remark and not al-Qurtubi's.",
            "bn": "কুরতুবী তিনটি উত্তর জানান, কোনোটিকে বেছে নেন না। প্রথম উত্তরে আয়াতের অর্থ সেই দিন, যেদিন মানুষ কবর থেকে উঠে দাঁড়াবে। দ্বিতীয় উত্তরে তারা আখিরাতে দাঁড়াবে দুনিয়ায় আল্লাহর বান্দাদের যে হক ছিল, তা নিয়ে। তৃতীয়টির মালিকের নাম তিনি বলেন: ইয়াযীদ আর-রিশক বলেছেন, তারা তাঁর সামনে দাঁড়াবে বিচারের জন্য। দ্বিতীয় উত্তরটি সূরার শুরুর খুব কাছাকাছি, যেখানে দাঁড়িপাল্লায় মানুষের হক থেকে একটু একটু করে কেটে রাখা হচ্ছিল। এই যোগটা অবশ্য এ লেখার নিজের কথা, কুরতুবীর নয়।"
          },
          {
            "en": "Readers of other verses come back to it. Where 55:46 promises two gardens to whoever feared the standing of his Lord, at-Tabari reports Ibn Zayd reciting 83:6 to explain which standing is meant; the reflection on that verse gives the report. The reflection on 4:87 shows al-Qurtubi and al-Baghawi tracing the very name Yawm al-Qiyamah to the verb yaqumu, to stand, and citing this verse for it. The Day that 83:5 left unnamed is described here with the verb its best-known name comes from.",
            "bn": "অন্য আয়াত পড়তে গিয়েও পাঠকেরা এ আয়াতে ফিরে আসেন। ৫৫:৪৬ আয়াতে দুটি বাগানের ওয়াদা আছে তার জন্য, যে তার রবের সামনে দাঁড়ানোকে ভয় করেছে। কোন দাঁড়ানো, তা বোঝাতে ইবন যায়দ ৮৩:৬ তিলাওয়াত করেছিলেন, তাবারী সে কথা জানান। বর্ণনাটি আছে সেই আয়াতের আলোচনায়। আর ৪:৮৭ আয়াতের আলোচনায় দেখা যায়, কুরতুবী ও বাগাভী ইয়াওমুল কিয়ামাহ নামটিকেই এনেছেন ইয়াকূমু, অর্থাৎ দাঁড়ানো, ক্রিয়া থেকে, আর প্রমাণ হিসেবে এনেছেন এ আয়াত। ৮৩:৫ যে দিনের নাম বলেনি, এখানে তার পরিচয় এলো সেই ক্রিয়া দিয়ে, যা থেকে তার সবচেয়ে চেনা নামটি এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Wide Is Mankind Here",
          "bn": "মানুষ বলতে এখানে কতজন"
        },
        "p": [
          {
            "en": "An-nas, mankind, looks like the plainest word in the verse, yet al-Qurtubi records an unusual reading of it. Under the words it is said, he reports from Ibn Jubayr that it means Jibril (AS), who stands for the Lord of the worlds. Al-Qurtubi then answers it himself: this is far-fetched, because of the narrations he has just cited, in which it is people who stand, deep in their own sweat. None of the other commentaries read here mentions the reading.",
            "bn": "নাস, অর্থাৎ মানুষ, আয়াতের সবচেয়ে সহজ শব্দ বলেই মনে হয়। অথচ কুরতুবী এর এক বিরল ব্যাখ্যা তুলে ধরেন। 'বলা হয়' কথাটি দিয়ে তিনি ইবন জুবায়র থেকে জানান, এখানে উদ্দেশ্য জিবরীল (আঃ), তিনিই বিশ্বজগতের রবের জন্য দাঁড়াবেন। এরপর কুরতুবী নিজেই জবাব দেন: ব্যাখ্যাটি দূরবর্তী। কারণ একটু আগেই তিনি যেসব বর্ণনা এনেছেন, সেখানে দাঁড়িয়ে আছে মানুষই, নিজেদের ঘামে ডুবে। এখানে পড়া অন্য কোনো তাফসীরে এ ব্যাখ্যার উল্লেখ নেই।"
          },
          {
            "en": "Read as mankind, the word leaves nobody out. The question was asked about one group, those who give short measure, and its last words bring everyone to their feet. In at-Tabari, Ibn Mas'ud (RA) says that the sweat will bridle every person there, righteous and wicked alike. Ibn Kathir adds that the station is hard, tight and narrow for the wrongdoer. The ground is shared, then, and the ease is not. How people will look as they stand, barefoot and unclothed, is told in the reflection on 83:5.",
            "bn": "মানুষ অর্থেই পড়লে শব্দটি কাউকে বাদ দেয় না। প্রশ্ন উঠেছিল একটি দলকে নিয়ে, যারা মাপে কম দেয়। অথচ তার শেষ কথাগুলো দাঁড় করিয়ে দিল সবাইকে। তাবারীর বর্ণনায় ইবন মাসউদ (রাঃ) বলেন, সেদিন ঘাম লাগামের মতো প্রত্যেকের মুখ পর্যন্ত পৌঁছাবে, সে নেককার হোক বা গুনাহগার। ইবন কাসীর যোগ করেন, অপরাধীর জন্য সেই দাঁড়ানোর জায়গা হবে কঠিন, আঁটসাঁট আর সংকীর্ণ। মাটি তাহলে সবার এক, স্বস্তিটা এক নয়। খালি পায়ে, বস্ত্রহীন অবস্থায় মানুষ কীভাবে দাঁড়াবে, সে কথা আছে ৮৩:৫ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Yes, If Allah Wills",
          "bn": "হ্যাঁ, ইনশাআল্লাহ"
        },
        "p": [
          {
            "en": "One hadith belongs to the words of this verse. Ibn 'Umar (RA) reports that the Prophet ﷺ recited them and spoke of a person standing in sweat that reaches the middle of the ears. Al-Bukhari records it twice, at 4938 and 6531, and Muslim at 2862; Ibn Kathir, al-Baghawi and al-Qurtubi all bring it here. Its wording is quoted in the reflection on 83:5, along with the gist of al-Miqdad's (RA) report that the sweat will follow each person's deeds, so neither is repeated.",
            "bn": "একটি হাদীস এ আয়াতের কথাগুলোর সঙ্গেই বাঁধা। ইবন উমার (রাঃ) জানান, নবী ﷺ আয়াতটি তিলাওয়াত করে এমন মানুষের কথা বলেছেন, যে নিজের ঘামে দাঁড়িয়ে থাকবে কানের মাঝ বরাবর। বুখারী এটি দুবার এনেছেন, ৪৯৩৮ ও ৬৫৩১ নম্বরে, আর মুসলিম এনেছেন ২৮৬২ নম্বরে। ইবন কাসীর, বাগাভী ও কুরতুবী তিনজনই এখানে হাদীসটি আনেন। এর পুরো ভাষ্য আছে ৮৩:৫ আয়াতের আলোচনায়। যার যেমন আমল তার তেমন ঘাম, মিকদাদ (রাঃ)-এর সেই বর্ণনার সারকথাও সেখানে আছে। তাই এখানে আর বলা হলো না।"
          },
          {
            "en": "At-Tabari gives most of his page to this one narration, chain after chain, nearly all through Nafi'. In most of them the words are raised to the Prophet ﷺ; in a few they stop at Ibn 'Umar. One chain keeps a small exchange. Isma'il asked Ibn 'Awn whether the Prophet ﷺ was mentioned in this hadith, and he answered: yes, if Allah wills. In al-Baghawi, a narrator of al-Miqdad's report admits he does not know which sense of the word mile was meant. They measured out even their certainty honestly.",
            "bn": "তাবারী তাঁর আলোচনার বেশির ভাগ জায়গা দেন এই একটি বর্ণনাকে। একের পর এক সনদ, প্রায় সবই নাফি হয়ে। বেশির ভাগ সনদে কথাটি পৌঁছেছে নবী ﷺ পর্যন্ত, কয়েকটিতে থেমেছে ইবন উমারে এসে। একটি সনদে ছোট্ট এক আলাপ টিকে আছে। ইসমাঈল ইবন আওনকে জিজ্ঞেস করলেন, এ হাদীসে কি নবী ﷺ-এর উল্লেখ আছে? তিনি বললেন: হ্যাঁ, ইনশাআল্লাহ। বাগাভীর তাফসীরে মিকদাদের বর্ণনার এক রাবী স্বীকার করেন, মাইল শব্দটি কোন অর্থে বলা হয়েছে তা তিনি জানেন না। নিজেদের নিশ্চয়তাটুকুও তাঁরা মেপেছেন সততার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Forty, a Hundred, Three Hundred",
          "bn": "চল্লিশ, একশ, নাকি তিনশ"
        },
        "p": [
          {
            "en": "How long will they stand? At-Tabari opens with the disagreement: some say 300 years, and some say 40. He then gives the names. From Ibn Mas'ud (RA) comes 40 years, with eyes raised to the sky and no one speaking to them. From Ibn 'Umar (RA) comes 100 years. From Ka'b, through Qatada, comes 300. All of these stand in his pages as the speakers' own words, not as sayings of the Prophet ﷺ, and at-Tabari does not choose between them.",
            "bn": "কতক্ষণ দাঁড়িয়ে থাকবে মানুষ? তাবারী মতভেদ দিয়েই শুরু করেন: কেউ বলেন ৩০০ বছর, কেউ বলেন ৪০। এরপর নাম ধরে ধরে বলেন। ইবন মাসউদ (রাঃ) থেকে এসেছে ৪০ বছর, চোখ থাকবে আকাশের দিকে, কেউ তাদের সঙ্গে কথা বলবে না। ইবন উমার (রাঃ) থেকে এসেছে ১০০ বছর। কাতাদার সূত্রে কা'ব থেকে এসেছে ৩০০। তাবারীর পাতায় এগুলো সবই বক্তাদের নিজেদের কথা, নবী ﷺ-এর বাণী হিসেবে নয়। তাবারী কোনোটিকে বেছেও নেন না।"
          },
          {
            "en": "The list is longer in the other commentaries. Al-Qurtubi relays 300 years from Ibn 'Abbas (RA) as well. Ibn Kathir passes on two figures under the words it is said, 300 years and 40,000. Some reports here do raise a length of time to the Prophet ﷺ, among them one addressed to a man called Bashir al-Ghifari, which at-Tabari narrates and Ibn Kathir also gives from Ibn Abi Hatim. No grading comes with them in these pages, so they are only mentioned and nothing is built on them.",
            "bn": "অন্য তাফসীরগুলোতে তালিকা আরও লম্বা। কুরতুবী ইবন আব্বাস (রাঃ) থেকেও ৩০০ বছরের কথা জানান। ইবন কাসীর 'বলা হয়' বলে দুটি সংখ্যা আনেন, ৩০০ বছর আর ৪০,০০০ বছর। কিছু বর্ণনা অবশ্য সময়ের হিসাবকে নবী ﷺ পর্যন্ত পৌঁছায়। তার একটি বাশীর আল-গিফারী নামের একজনকে বলা কথা। সেটি তাবারী বর্ণনা করেন, ইবন কাসীরও আনেন ইবন আবী হাতিম থেকে। এসব পাতায় বর্ণনাগুলোর মান সম্পর্কে কিছু বলা নেই। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "One number has firmer ground under it. Ibn Kathir ends his list by citing Sahih Muslim, from Abu Hurayra (RA): a day whose measure is fifty thousand years. In Muslim (987) the phrase belongs to a warning about wealth whose due was never paid, and the reflection on 9:35 gives the gist of it. The Qur'an has the same number in 70:4, and the reflection there sets out how the commentators read it. The verse in front of us gives no length at all. It says that they will stand, and for whom.",
            "bn": "একটি সংখ্যার ভিত অবশ্য বেশি মজবুত। ইবন কাসীর তালিকার শেষে আবূ হুরায়রা (রাঃ)-এর সূত্রে সহীহ মুসলিমের কথা আনেন: এমন এক দিন, যার পরিমাণ পঞ্চাশ হাজার বছর। মুসলিমে (৯৮৭) কথাটি এসেছে সেই সম্পদ নিয়ে এক সতর্কবাণীর ভেতরে, যার হক আদায় করা হয়নি। তার সারকথা আছে ৯:৩৫ আয়াতের আলোচনায়। একই সংখ্যা কুরআনে আছে ৭০:৪ আয়াতে, তাফসীরকারেরা তা কীভাবে পড়েছেন সেখানে তা বলা হয়েছে। আমাদের সামনের আয়াতটি কোনো সময়ের কথাই বলে না। বলে শুধু এটুকু যে তারা দাঁড়াবে, আর কার জন্য দাঁড়াবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Light as a Single Prayer",
          "bn": "এক ওয়াক্ত নামাজের মতো হালকা"
        },
        "p": [
          {
            "en": "Several voices say that the length will not weigh the same on everyone. At-Tabari, through Qatada, gives the words of al-'Ala' ibn Ziyad al-'Adawi: it had reached him that the Day is shortened for the believer until it is like one of his obligatory prayers. Al-Qurtubi has much the same from Ibn 'Abbas (RA). He also repeats here a report on this theme from Abu Sa'id (RA), raised to the Prophet ﷺ; the reflection on 70:4 tells how Ibn Kathir weighed it, so nothing is rested on it here.",
            "bn": "দীর্ঘ সময়টা সবার উপর সমান ভারী হবে না, এমন কথা একাধিক জন বলেছেন। কাতাদার সূত্রে তাবারী আলা ইবন যিয়াদ আল-আদাওয়ীর কথা আনেন: তাঁর কাছে এ খবর পৌঁছেছে যে মুমিনের জন্য দিনটি ছোট করে দেওয়া হবে, এমনকি তা হবে তার এক ওয়াক্ত ফরজ নামাজের মতো। কুরতুবী ইবন আব্বাস (রাঃ) থেকে প্রায় একই কথা আনেন। এ বিষয়ে আবূ সাঈদ (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনাও তিনি এখানে আবার উল্লেখ করেন। ইবন কাসীর সেটিকে কীভাবে যাচাই করেছেন, তা আছে ৭০:৪ আয়াতের আলোচনায়। তাই এখানে তার উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "Al-Qurtubi then looks for support in the Qur'an itself, and finds it in 10:62: the allies of Allah will have no fear upon them, nor will they grieve. The next verse, 10:63, says who they are, those who believed and were mindful of Him. At that point he stops explaining and starts asking: may Allah make us among them, by His grace, His generosity and His bounty. Amin. He does not count himself in. The hope is real, and he holds it in the form of a prayer.",
            "bn": "এরপর কুরতুবী সমর্থন খোঁজেন কুরআনের ভেতরেই, আর পান ১০:৬২ আয়াতে: আল্লাহর বন্ধুদের কোনো ভয় নেই, তারা দুঃখও পাবে না। তারা কারা, পরের আয়াত ১০:৬৩ তা বলে দেয়: যারা ঈমান এনেছে আর তাকওয়া অবলম্বন করেছে। এখানে এসে তিনি ব্যাখ্যা থামিয়ে চাইতে শুরু করেন: আল্লাহ তাঁর অনুগ্রহ, দয়া আর দানে আমাদের তাদের মধ্যে রাখুন। আমীন। নিজেকে তিনি সেই দলে ধরে নেন না। আশাটা সত্যিই আছে, তবে তিনি তা ধরে রাখেন দোয়ার আকারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Ibn 'Umar Stopped Reciting",
          "bn": "ইবন উমার যেখানে থেমে গেলেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi tells, without giving a chain, how Ibn 'Umar (RA) once recited this surah from its opening words. When he reached this verse he wept until he fell, and he could not bring himself to recite what comes after it. Then he told what he had heard from the Prophet ﷺ about that Day. This is the same Companion through whom the hadith of the sweat has come down. He had passed the verse on to others, and it still stopped him when he met it in his own recitation.",
            "bn": "কুরতুবী সনদ উল্লেখ না করে জানান, ইবন উমার (রাঃ) একবার সূরাটি শুরু থেকে তিলাওয়াত করছিলেন। এ আয়াতে পৌঁছে তিনি এত কাঁদলেন যে পড়ে গেলেন, এর পরের অংশ আর তিলাওয়াত করতে পারলেন না। তারপর সেই দিন সম্পর্কে নবী ﷺ-এর কাছে যা শুনেছিলেন তা বললেন। ঘামের হাদীসটি আমাদের কাছে এসেছে এই সাহাবীর হাত ধরেই। আয়াতটি তিনি অন্যদের কাছে পৌঁছে দিয়েছেন। তবু নিজের তিলাওয়াতে সামনে এলে সেটিই তাঁকে থামিয়ে দিয়েছে।"
          },
          {
            "en": "A second report in al-Qurtubi, again with no chain, is about a ruler. A bedouin said to him: you have heard what Allah said about those who give short measure. Al-Qurtubi spells out the point. If so great a threat falls on them, what do you suppose about yourself, when you take the Muslims' wealth with no measure and no weight at all? The report settles nothing about the man addressed. It shows a listener who understood that the verse does not stay in the market.",
            "bn": "কুরতুবীর আরেকটি বর্ণনা, এটিও সনদ ছাড়া, এক শাসককে নিয়ে। এক বেদুইন তাঁকে বলেছিল: মাপে যারা কম দেয় তাদের নিয়ে আল্লাহ কী বলেছেন, তা তো আপনি শুনেছেন। কথাটার মর্ম কুরতুবী খুলে বলেন। তাদের উপর যদি এত বড় হুঁশিয়ারি নেমে আসে, তবে নিজের ব্যাপারে আপনার কী ধারণা, আপনি যে মুসলমানদের সম্পদ নেন কোনো মাপ বা ওজন ছাড়াই? যাঁকে বলা হলো, তাঁর সম্পর্কে এ বর্ণনা কোনো রায় দেয় না। এটি দেখায় এমন এক শ্রোতাকে, যে বুঝেছিল আয়াতটি বাজারেই আটকে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Refuge From a Narrow Standing",
          "bn": "সংকীর্ণ সেই দাঁড়ানো থেকে আশ্রয়"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment with the Prophet's ﷺ night prayer. In Sunan an-Nasa'i (1617), 'Asim ibn Humayd asks 'A'ishah (RA) how he began it, and she says: \"The Messenger of Allah (ﷺ) used to say the takbir ten times, the tahmid ten times, the tasbih ten times, and the tahlil ten times, and pray for forgiveness ten times, and say: Allahummaghfirli, wahdini, warzuqni wa 'afini. A'udhu billahi min diqil-maqami yawmal-qiyamah (O Allah, forgive me, guide me, grant me provision and good health. I seek refuge with Allah from the difficulty of standing on the Day of Resurrection.)\"",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন নবী ﷺ-এর রাতের নামাজ দিয়ে। সুনান নাসাঈতে (১৬১৭) আসিম ইবন হুমায়দ আয়েশা (রাঃ)-কে জিজ্ঞেস করেন, তিনি কী দিয়ে তা শুরু করতেন। আয়েশা (রাঃ) বলেন: \"রাসূলুল্লাহ ﷺ ১০ বার তাকবীর, ১০ বার তাহমীদ, ১০ বার তাসবীহ ও ১০ বার তাহলীল বলতেন, ১০ বার ক্ষমা চাইতেন, আর বলতেন: হে আল্লাহ, আমাকে ক্ষমা করুন, আমাকে পথ দেখান, আমাকে রিযিক দিন, আমাকে সুস্থ ও নিরাপদ রাখুন। কিয়ামতের দিন দাঁড়ানোর সংকীর্ণতা থেকে আমি আল্লাহর কাছে আশ্রয় চাই।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "An-Nasa'i gives no grading with it; the reflection on 83:5 summarises Abu Dawud's version. It describes a regular practice and was not spoken as an explanation of this verse. Diq al-maqam is literally the narrowness of the standing, close to the words tight and narrow that Ibn Kathir used for the wrongdoer's place there. One thing in the scene is worth a pause, as this article's own thought: these words were said by someone already on his feet at night. Standing before Allah now, he asked to be spared the hardship of standing before Him then.",
            "bn": "নাসাঈ এর সঙ্গে কোনো মান উল্লেখ করেননি। আবু দাউদের বর্ণনার সারকথা আছে ৮৩:৫ আয়াতের আলোচনায়। এটি তাঁর নিয়মিত আমলের বর্ণনা, এ আয়াতের ব্যাখ্যা হিসেবে বলা কথা নয়। দীকুল মাকাম মানে আক্ষরিকভাবে দাঁড়ানোর জায়গার সংকীর্ণতা। অপরাধীর দাঁড়ানোর জায়গা নিয়ে ইবন কাসীরের আঁটসাঁট আর সংকীর্ণ কথা দুটির সঙ্গে এর মিল আছে। দৃশ্যটির একটা দিক একটু থেমে ভাবার মতো, আর এ ভাবনা এ লেখার নিজের: কথাগুলো যিনি বলছেন, তিনি রাতের বেলা আগে থেকেই দাঁড়িয়ে আছেন। আজ আল্লাহর সামনে দাঁড়িয়েই তিনি সেদিনের দাঁড়ানোর কষ্ট থেকে রেহাই চাইছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing Up for Fairness Now",
          "bn": "ইনসাফের জন্য আজই দাঁড়ানো"
        },
        "p": [
          {
            "en": "Al-Qurtubi counts what the passage has gathered: rebuke, wonder, the word suppose, a Day called tremendous, people standing in it humbled, and Allah naming Himself Lord of the worlds. All of it, he says, shows how grave short measure is, and with it every unfairness in taking and giving, indeed in every word and deed. His phrase for upholding fairness, al-qiyam bi-l-qist, has the verse's own verb inside it. He does not point that out. It is our observation: whoever will stand then is asked to stand up for fairness now.",
            "bn": "এ অংশে কী কী জড়ো হয়েছে, কুরতুবী তা গুনে দেখান: ভর্ৎসনা, বিস্ময়, ধারণা শব্দটি, মহা বলে ডাকা এক দিন, সেদিন বিনয়ে নত হয়ে মানুষের দাঁড়িয়ে থাকা, আর আল্লাহর নিজেকে বিশ্বজগতের রব বলে পরিচয় দেওয়া। তাঁর মতে, এসবই বুঝিয়ে দেয় মাপে কম দেওয়া কত গুরুতর। সেই সঙ্গে গুরুতর নেওয়া-দেওয়ার যেকোনো বেইনসাফি, এমনকি প্রতিটি কথা ও কাজের বেইনসাফিও। ইনসাফ কায়েম করা বোঝাতে তিনি বলেন আল-কিয়াম বিল কিস্ত, যার ভেতরে আছে আয়াতের ক্রিয়াটিই। তিনি নিজে তা ধরিয়ে দেননি, এটি আমাদের লক্ষ করা কথা: সেদিন যে দাঁড়াবে, তাকে আজই ইনসাফের পক্ষে দাঁড়াতে বলা হচ্ছে।"
          },
          {
            "en": "This needs saying plainly. The verse describes all of mankind standing, in a passage about people who cheated in measure, and it licenses nothing against any living person, trade or community. Nobody can read from it how hard another's standing will be. What it leaves is a question for the reader alone: what do I owe that I would rather hand over today than carry to that Day? Al-Qurtubi adds a line to keep us humble: even standing for the Lord of the worlds is slight beside His greatness and His right.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। যারা মাপে ঠকাত তাদের প্রসঙ্গে আয়াতটি গোটা মানবজাতির দাঁড়ানোর বর্ণনা দেয়। জীবিত কোনো মানুষ, পেশা বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না। কার দাঁড়ানো কত কঠিন হবে, এখান থেকে কেউ তা পড়ে নিতে পারে না। পাঠকের জন্য থাকে শুধু নিজেকে করার একটা প্রশ্ন: আমার কাছে কার কোন পাওনা আছে, যা সেদিন পর্যন্ত বয়ে নেওয়ার চেয়ে আজই দিয়ে দেওয়া ভালো? আমাদের বিনয়ী রাখতে কুরতুবী একটা কথা যোগ করেন: বিশ্বজগতের রবের জন্য দাঁড়ানোও তাঁর মহিমা আর তাঁর হকের তুলনায় সামান্য।"
          }
        ]
      }
    ]
  },
  "83:7": {
    "sections": [
      {
        "h": {
          "en": "Six Words After a Question",
          "bn": "প্রশ্নের পরে ছয় শব্দ"
        },
        "p": [
          {
            "en": "Surah al-Mutaffifin opens with woe to those who give short measure, and in 83:4 to 83:6 it asks whether such people do not think they will be raised for a tremendous Day, the Day when mankind stands before the Lord of the worlds. Our verse is the reply. At-Tabari reads it as a reply to exactly that thought: kalla, the matter is not as these disbelievers suppose, that they will not be raised and will not be punished. The question is still in the air when the answer comes.",
            "bn": "সূরা আল-মুতাফফিফীন শুরু হয় মাপে কম দেওয়া লোকদের দুর্ভোগের ঘোষণা দিয়ে। তারপর ৮৩:৪ থেকে ৮৩:৬ আয়াতে প্রশ্ন ওঠে: এরা কি ভাবে না যে এক মহাদিবসে তাদের আবার ওঠানো হবে, যেদিন মানুষ জগতসমূহের রবের সামনে দাঁড়াবে? আমাদের আয়াত সেই প্রশ্নের জবাব। তাবারী একে ঠিক ওই ধারণারই জবাব হিসেবে পড়েন। কাল্লা মানে, এই কাফিররা যা ভাবছে ব্যাপারটা তেমন নয়। তারা ভাবছে, তাদের ওঠানো হবে না, শাস্তিও দেওয়া হবে না। প্রশ্নটা শেষ হতে না হতেই জবাব এসে যায়।"
          },
          {
            "en": "In Arabic the reply is six words: kalla, inna, kitaba, al-fujjari, la-fi, sijjin. No; indeed, the book of the wicked is in sijjin. The first word refuses, the second confirms, and the last four place a record in a location. The verse that follows, 83:8, asks what will make you know what sijjin is, and 83:9 follows with kitabun marqum, a written book.",
            "bn": "আরবিতে জবাবটা ছয়টি শব্দের: কাল্লা, ইন্না, কিতাবা, আল-ফুজ্জারি, লাফী, সিজ্জীন। কক্ষনো না, নিশ্চয়ই পাপাচারীদের আমলনামা সিজ্জীনে। প্রথম শব্দটি অস্বীকার করে, দ্বিতীয়টি জোর দিয়ে নিশ্চিত করে, আর শেষ চারটি শব্দ একটি লিখিত হিসাবকে একটা জায়গায় বসিয়ে দেয়। পরের আয়াত ৮৩:৮ জিজ্ঞেস করে, সিজ্জীন কী তা তোমাকে কিসে জানাবে? তার পরেই ৮৩:৯ আয়াতে আসে কিতাবুম মারকূম, লিখিত এক কিতাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Refusal Points",
          "bn": "কাল্লা কোন দিকে ফেরে"
        },
        "p": [
          {
            "en": "What does kalla push back against? At-Tabari ties it to the thought in 83:4: it is not as they suppose, that there is no raising and no punishment. Al-Qurtubi reports scholars of Arabic who call it a word of deterrence and warning: the matter is not as they are in it, whether shorting the measure and the scale or denying the Hereafter, so let them desist; then a fresh sentence begins with inna. Al-Baghawi also calls it a deterrent, and adds that the speech is complete at this point.",
            "bn": "কাল্লা আসলে কিসের প্রতিবাদ? তাবারী একে জুড়ে দেন ৮৩:৪ আয়াতের ধারণার সঙ্গে: তারা যা ভাবছে, পুনরুত্থান নেই, শাস্তিও নেই, ব্যাপারটা তেমন নয়। কুরতুবী আরবি ভাষার কিছু আলিমের কথা আনেন, যাঁরা একে বলেন ধমক আর সতর্ক করার শব্দ। তারা যে অবস্থায় আছে, মাপে আর ওজনে কম দেওয়া হোক বা আখিরাত অস্বীকার করা, তা ঠিক নয়, তাই তারা যেন বিরত হয়। এরপর ইন্না দিয়ে নতুন বাক্য শুরু। বাগাভীও একে ধমক বলেন, আর যোগ করেন যে কথাটা এখানেই পূর্ণ হয়ে গেছে।"
          },
          {
            "en": "Al-Hasan, as both al-Qurtubi and al-Baghawi report, took kalla in the sense of haqqan, truly, as an opening joined to what comes after it. Ibn Kathir's short Arabic note reads the same way: Allah says, truly, the book of the wicked is in sijjin. Al-Qurtubi also passes on a report from Ibn Abbas (RA) glossing kalla as will you not believe, which on his account puts the pause at the end of 83:6. The difference is real and stays open here. The same word returns in 83:14, and the article on that verse treats it there.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই জানান, হাসান কাল্লাকে নিয়েছেন হাক্কান অর্থে, মানে সত্যিই। তাঁর মতে এটা পরের কথার সঙ্গে যুক্ত এক সূচনা। ইবন কাসীরের ছোট্ট আরবি টীকাও একইভাবে পড়ে: আল্লাহ বলছেন, সত্যিই পাপাচারীদের আমলনামা সিজ্জীনে। কুরতুবী ইবন আব্বাস (রাঃ)-এর একটি বর্ণনাও আনেন, যেখানে কাল্লার অর্থ: তোমরা কি বিশ্বাস করবে না? কুরতুবীর হিসাবে এতে থামার জায়গা পড়ে ৮৩:৬ আয়াতের শেষে। মতভেদটা সত্যিকারের, এখানে তা খোলাই থাকছে। শব্দটি আবার আসে ৮৩:১৪ আয়াতে, সেখানকার লেখায় তা নিয়ে আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Record of Deeds or Destination",
          "bn": "আমলনামা, নাকি গন্তব্য"
        },
        "p": [
          {
            "en": "Kitab can name a record of what was done, or what has been written for someone. At-Tabari takes the first: their book in which were written the deeds they used to do in the world. Al-Baghawi says the same, the book in which their deeds were written, and Ma'arif al-Qur'an renders the phrase as the Record of Deeds of the sinners. Al-Qurtubi notes that the tafsir of Muqatil reads it as the deeds of the wicked, and passes on a report from Ibn Abbas (RA): the souls of the wicked and their deeds are in sijjin.",
            "bn": "কিতাব শব্দ দিয়ে বোঝানো যায় কৃতকর্মের লিখিত হিসাব, আবার কারও জন্য যা লিখে রাখা হয়েছে তাও। তাবারী প্রথমটি নেন: তাদের সেই খাতা, যাতে দুনিয়ায় তারা যা যা করত সেসব আমল লেখা হয়েছে। বাগাভীও একই কথা বলেন, যে খাতায় তাদের আমল লেখা হয়েছে। মাআরিফুল কুরআনও অর্থ করে পাপীদের আমলনামা। কুরতুবী জানান, মুকাতিলের তাফসীরে এর অর্থ পাপাচারীদের আমল। তিনি ইবন আব্বাস (রাঃ)-এর একটি বর্ণনাও আনেন: পাপাচারীদের রূহ আর তাদের আমল, দুটোই সিজ্জীনে।"
          },
          {
            "en": "Ibn Kathir's Arabic note reads differently: their destination and their abode are in sijjin. The Muyassar, explaining 83:7 to 83:9 together, writes of the destination of the wicked and their abode, and then of what was written for them to reach: written, settled, with nothing added to it and nothing taken from it. Ma'arif al-Qur'an allows a further possibility, a consolidated book in which the deeds of all the disbelievers of the world are recorded. The sources consulted here leave record and destination side by side.",
            "bn": "ইবন কাসীরের আরবি টীকা পড়ে অন্যভাবে: তাদের গন্তব্য আর আশ্রয়স্থল সিজ্জীনে। মুয়াসসার ৮৩:৭ থেকে ৮৩:৯ পর্যন্ত একসঙ্গে ব্যাখ্যা করে। সেখানে কথা পাপাচারীদের গন্তব্য আর আশ্রয় নিয়ে, তারপর তাদের জন্য যেখানে পৌঁছানো লিখে দেওয়া হয়েছে তা নিয়ে। সে লেখা চূড়ান্ত, তাতে কিছু বাড়ানো হবে না, কমানোও হবে না। মাআরিফুল কুরআন আরেকটি সম্ভাবনার কথা বলে: এমন এক সমন্বিত কিতাব, যাতে দুনিয়ার সব কাফিরের আমল লেখা আছে। এখানে সংগ্রহ করা তাফসীরগুলো আমলনামা আর গন্তব্য, দুটি অর্থই পাশাপাশি রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "How Wide the Word Reaches",
          "bn": "ফুজ্জার শব্দের পরিধি"
        },
        "p": [
          {
            "en": "Who are al-fujjar? As-Sa'di adds a bracketed note: this covers every fajir, of the kinds of disbelievers, hypocrites and those who sin openly. At-Tabari, reading the verse as an answer to 83:4, speaks of these disbelievers who think they will be neither raised nor punished. Ma'arif al-Qur'an says the sinners, and reports traditions in which the record of the evil deeds of every wicked person is kept separately. Ibn Kathir, reaching 83:11 in the same grouped passage, reads that later verse as explaining who the wicked deniers are.",
            "bn": "আল-ফুজ্জার কারা? সা'দী বন্ধনীর ভেতরে একটি টীকা যোগ করেন: এতে শামিল সব ধরনের ফাজির, কাফির, মুনাফিক আর প্রকাশ্যে গুনাহ করা ফাসিক। তাবারী আয়াতটিকে ৮৩:৪ আয়াতের জবাব ধরে পড়েন, তাই তাঁর কথায় এরা সেই কাফির, যারা ভাবে তাদের ওঠানোও হবে না, শাস্তিও হবে না। মাআরিফুল কুরআন বলে পাপীরা, আর এমন বর্ণনার কথা জানায়, যাতে প্রত্যেক পাপাচারীর মন্দ আমলের হিসাব আলাদা করে রাখা হয়। ইবন কাসীর একসঙ্গে ব্যাখ্যা করা অংশে ৮৩:১১ আয়াতে পৌঁছে বলেন, সেই আয়াতটিই জানায় এই পাপাচারী অস্বীকারকারীরা কারা।"
          },
          {
            "en": "Notice the range in these readings. As-Sa'di's note takes in more than disbelief alone, and al-Qurtubi's account of kalla points back to the scale as well as to denial of the Hereafter. On those readings the verse is not first a statement about distant others. The surah began with a trader's habit of taking in full and giving short, and the record it now speaks of is the kind of thing such a habit fills.",
            "bn": "এই ব্যাখ্যাগুলোর পরিধি খেয়াল করুন। সা'দীর টীকা শুধু কুফরিতে থেমে থাকে না। আর কুরতুবীর কাল্লার ব্যাখ্যা আখিরাত অস্বীকারের পাশাপাশি দাঁড়িপাল্লার দিকেও ফিরে তাকায়। এভাবে পড়লে আয়াতটি প্রথমত দূরের অন্য লোকদের নিয়ে কোনো ঘোষণা নয়। সূরা শুরু হয়েছিল এক ব্যবসায়ীর অভ্যাস দিয়ে: নেওয়ার সময় পুরোটা নেয়, দেওয়ার সময় কম দেয়। এখন যে খাতার কথা আসছে, এমন অভ্যাসই তো তা ভরে তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Built From Prison",
          "bn": "কারাগার থেকে গড়া শব্দ"
        },
        "p": [
          {
            "en": "Several commentators explain sijjin from its form. At-Tabari calls it fi''il from sijn, prison, on the pattern of sikkir from sukr, drunkenness, and fissiq from fisq, sinfulness. Ibn Kathir says the same and adds what sijn means here: ad-dayq, narrowness. Al-Qurtubi cites Abu 'Ubayda, al-Akhfash and az-Zajjaj: in sijjin means in confinement and severe narrowness, a fi''il form from sijn; al-Baghawi gives the same explanation from al-Akhfash. The Muyassar's plain paraphrase keeps only that sense: their destination is in narrowness.",
            "bn": "কয়েকজন তাফসীরকার সিজ্জীনের অর্থ খোঁজেন শব্দের গঠন থেকে। তাবারী বলেন, এটি সিজন, মানে কারাগার, থেকে ফিঈল ওজনের শব্দ, যেমন সুকর বা মাতলামি থেকে সিক্কীর, আর ফিসক বা পাপাচার থেকে ফিসসীক। ইবন কাসীরও তাই বলেন, আর যোগ করেন এখানে সিজনের অর্থ আদ-দায়ক, সংকীর্ণতা। কুরতুবী উদ্ধৃত করেন আবু উবায়দা, আখফাশ আর যাজ্জাজকে: ফী সিজ্জীন মানে বন্দিদশায়, ভীষণ সংকীর্ণতায়; শব্দটি সিজন থেকে ফিঈল ওজনে গড়া। বাগাভীও আখফাশ থেকে একই ব্যাখ্যা দেন। মুয়াসসারের সহজ ভাষ্যে শুধু এই অর্থটুকুই থাকে: তাদের গন্তব্য সংকীর্ণতায়।"
          },
          {
            "en": "Al-Qurtubi draws a meaning from this. Their book is held in confinement, which he takes as a sign of how low their standing is, or because it sits where what is turned away from and kept at a distance belongs. Ma'arif al-Qur'an derives the word from sajana, to imprison in a narrow place, and cites the Qamus for the sense of eternal imprisonment. Al-Qurtubi also records, under the words it is said, that the word was originally sijjil with the lam changed to nun, and gives Zayd ibn Aslam's distinction: sijjin in the lowest earth, sijjil in the nearest heaven.",
            "bn": "কুরতুবী এ থেকে একটা অর্থ টেনে আনেন। তাদের খাতা আটকে রাখা হয়েছে বন্দিদশায়। তাঁর মতে এটা তাদের মর্যাদা কত নিচু তার আলামত, কিংবা খাতাটা পড়ে আছে সেখানে, যেখানে থাকে মুখ ফিরিয়ে নেওয়া আর দূরে ঠেলে দেওয়া জিনিস। মাআরিফুল কুরআন শব্দটিকে নিয়ে যায় সাজানা ধাতুতে, মানে সংকীর্ণ জায়গায় বন্দি করা, আর কামূস থেকে আনে চিরস্থায়ী বন্দিত্বের অর্থ। কুরতুবী 'বলা হয়' বলে আরও জানান, মূল শব্দ ছিল সিজ্জীল, লাম বদলে নূন হয়েছে। তিনি যায়দ ইবন আসলামের পার্থক্যটিও আনেন: সিজ্জীন সবচেয়ে নিচের জমিনে, সিজ্জীল নিকটতম আসমানে।"
          },
          {
            "en": "Two further readings move away from place altogether. 'Ikrima, reported by both al-Qurtubi and al-Baghawi, said that in sijjin means in loss and misguidance; al-Qurtubi compares it to what is said of a man whose standing has fallen, that he has slipped to the very bottom. Al-Qurtubi also reports, again under it is said, that the phrase is a parable, an indication that Allah turns back the deeds they thought would benefit them. He lists these beside the readings of place without ranking them, and this article keeps them side by side as he does.",
            "bn": "আরও দুটি ব্যাখ্যা জায়গার ধারণা থেকে পুরোপুরি সরে যায়। কুরতুবী ও বাগাভী দুজনেই ইকরিমার কথা আনেন: ফী সিজ্জীন মানে ক্ষতি আর পথভ্রষ্টতায়। কুরতুবী একে তুলনা করেন সেই কথার সঙ্গে, যা বলা হয় কারও মর্যাদা পড়ে গেলে: সে একেবারে তলায় পিছলে পড়েছে। কুরতুবী আবার 'বলা হয়' বলে আরেকটি মত আনেন: কথাটা একটা উপমা। আল্লাহ তাদের সেই আমলগুলো ফিরিয়ে দেন, যেগুলো কাজে আসবে বলে তারা ভেবেছিল। জায়গা-সংক্রান্ত ব্যাখ্যাগুলোর পাশেই তিনি এগুলো রাখেন, কোনোটাকে আগে-পিছে না করে। এই লেখাও সেগুলো পাশাপাশিই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seventh Earth, Rock, or Pit",
          "bn": "সপ্তম জমিন, পাথর, নাকি গর্ত"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss is direct: sijjin is the seventh, lowest earth. He lists those who said so with their chains, among them Mughith ibn Sumayy, Qatada, ad-Dahhak, Mujahid, and a report from Ibn Abbas (RA): their deeds are in a book in the lowest earth. In Mujahid's wording, their deeds are in the seventh earth and do not rise. Al-Baghawi names Qatada, Mujahid and ad-Dahhak for the seventh earth, adding that the souls of the disbelievers are there, and al-Qurtubi adds al-Hasan and 'Ata' al-Khurasani.",
            "bn": "তাবারীর নিজের ব্যাখ্যা সোজা: সিজ্জীন হলো সপ্তম, সবচেয়ে নিচের জমিন। যাঁরা এ কথা বলেছেন, সনদসহ তিনি তাঁদের তালিকা দেন। তাঁদের মধ্যে আছেন মুগীস ইবন সুমাই, কাতাদা, দাহহাক, মুজাহিদ, আর আছে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা: তাদের আমল সবচেয়ে নিচের জমিনে এক কিতাবে লেখা। মুজাহিদের ভাষায়, তাদের আমল সপ্তম জমিনে, তা উপরে ওঠে না। বাগাভী সপ্তম জমিনের মতের জন্য কাতাদা, মুজাহিদ ও দাহহাকের নাম নেন, আর যোগ করেন যে কাফিরদের রূহ সেখানেই থাকে। কুরতুবী এর সঙ্গে যোগ করেন হাসান ও আতা আল-খুরাসানীর নাম।"
          },
          {
            "en": "A second group speaks of a rock. Mujahid, through Ibn Abi Najih, said sijjin is a rock in the seventh earth and the book of the wicked is placed beneath it; at-Tabari, al-Qurtubi and al-Baghawi all carry this, with small differences of wording. Al-Baghawi adds al-Kalbi, who described the rock as green, and al-Qurtubi gives Yahya ibn Sallam's black stone beneath the earth. At-Tabari also reports some scholars of Arabic who mentioned the rock beneath the earth and thought sijjin might be a description of it rather than its proper name.",
            "bn": "আরেক দল বলেন পাথরের কথা। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেছেন, সিজ্জীন সপ্তম জমিনের এক পাথর, যার নিচে পাপাচারীদের আমলনামা রাখা হয়। তাবারী, কুরতুবী ও বাগাভী সবাই এ বর্ণনা এনেছেন, শব্দে সামান্য হেরফেরসহ। বাগাভী এর সঙ্গে কালবীর কথা যোগ করেন, যিনি পাথরটিকে সবুজ বলেছেন। কুরতুবী আনেন ইয়াহইয়া ইবন সাল্লামের বর্ণনা: জমিনের নিচে এক কালো পাথর। তাবারী আরবি ভাষার কিছু আলিমের কথাও জানান। তাঁরা জমিনের নিচের পাথরটির উল্লেখ করেছেন, আর ভেবেছেন সিজ্জীন হয়তো পাথরটির নাম নয়, তার একটা বিশেষণ।"
          },
          {
            "en": "Others tie the place to Iblis. At-Tabari and al-Baghawi carry Ka'b al-Ahbar's answer to a question from Ibn Abbas (RA), which places sijjin by Iblis. Sa'id ibn Jubayr placed it beneath something belonging to Iblis; the word that follows Iblis is not rendered here, because the texts as consulted do not agree on its spelling. At-Tabari also lists a view that sijjin is an open pit in Jahannam, with a report from Abu Hurayra (RA) that al-Qurtubi and al-Baghawi repeat. This article could not confirm that report in a graded collection and does not quote it.",
            "bn": "আরেক দল জায়গাটিকে ইবলিসের সঙ্গে যুক্ত করেন। ইবন আব্বাস (রাঃ)-এর এক প্রশ্নের জবাবে কা'ব আল-আহবার যা বলেছিলেন, তাবারী ও বাগাভী তা এনেছেন। তাতে সিজ্জীনের অবস্থান ইবলিসের কাছে। সাঈদ ইবন জুবায়র সিজ্জীনকে রেখেছেন ইবলিসের কোনো একটা জিনিসের নিচে। ইবলিসের পরের শব্দটি এখানে অনুবাদ করা হলো না, কারণ যে পাঠগুলো দেখা হয়েছে, সেগুলোতে তার বানান মেলে না। তাবারী আরেকটি মতও আনেন: সিজ্জীন জাহান্নামের এক খোলা গর্ত। এর পক্ষে আবু হুরায়রা (রাঃ) থেকে একটি বর্ণনা আছে, যা কুরতুবী ও বাগাভীও এনেছেন। মান নির্ধারণ করা আছে এমন কোনো হাদিস সংকলনে এই লেখা বর্ণনাটি মিলিয়ে দেখতে পারেনি, তাই তা উদ্ধৃত করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Narration Left Unquoted",
          "bn": "যে বর্ণনা উদ্ধৃত হলো না"
        },
        "p": [
          {
            "en": "At-Tabari explains why he chose the seventh earth. He cites al-Bara' ibn 'Azib (RA) saying that sijjin is the lowest earth, and then, by a second chain, a longer narration from al-Bara' traced to the Prophet ﷺ about the soul of the wicked after death, which ends by placing his book in sijjin. Ibn Kathir refers to the same lengthy hadith of al-Bara', and Ma'arif al-Qur'an cites it through al-Baghawi and Ahmad, as quoted by al-Mazhari.",
            "bn": "সপ্তম জমিনের মতটি কেন বেছে নিলেন, তাবারী তা ব্যাখ্যা করেন। তিনি বারা ইবন আযিব (রাঃ)-এর কথা আনেন যে সিজ্জীন সবচেয়ে নিচের জমিন। তারপর দ্বিতীয় আরেক সনদে আনেন বারা (রাঃ) থেকেই নবী ﷺ পর্যন্ত পৌঁছানো এক দীর্ঘ বর্ণনা। তাতে মৃত্যুর পর পাপাচারীর রূহের কথা আছে, আর শেষে তার আমলনামা রাখা হয় সিজ্জীনে। ইবন কাসীরও বারা (রাঃ)-এর সেই দীর্ঘ হাদিসের উল্লেখ করেন। মাআরিফুল কুরআন মাযহারীর উদ্ধৃতিতে তা আনে বাগাভী ও আহমাদের সূত্রে।"
          },
          {
            "en": "The version this article could check, Sunan Abi Dawud 4753, is long, and its published wording does not contain the sentence about sijjin. The fuller wording with that sentence was not in any text consulted for this verse. Rather than clip a long narration or splice two versions into a hybrid, the article does not quote it. Ma'arif al-Qur'an closes its own discussion of where sijjin lies with a phrase worth keeping: and Allah knows best. Most of the readings gathered here point the same way, downward and narrow.",
            "bn": "এই লেখা যে সংস্করণটি যাচাই করতে পেরেছে, তা সুনানে আবি দাউদের ৪৭৫৩ নম্বর হাদিস। হাদিসটি দীর্ঘ, আর তার প্রকাশিত পাঠে সিজ্জীনের বাক্যটি নেই। ওই বাক্যসহ পূর্ণ পাঠ এ আয়াতের জন্য দেখা কোনো পাঠে পাওয়া যায়নি। দীর্ঘ বর্ণনা কেটে ছোট করা বা দুই সংস্করণ জোড়া দিয়ে মিশ্র কিছু বানানোর বদলে লেখাটি বর্ণনাটি উদ্ধৃতই করছে না। সিজ্জীন কোথায়, এ আলোচনা মাআরিফুল কুরআন শেষ করে এমন এক কথায়, যা মনে রাখার মতো: আল্লাহই ভালো জানেন। এখানে জড়ো করা বেশির ভাগ ব্যাখ্যা একই দিকে ইঙ্গিত করে: নিচের দিকে, সংকীর্ণতার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Book Buried Away",
          "bn": "মাটিচাপা দেওয়া খাতা"
        },
        "p": [
          {
            "en": "Al-Qurtubi quotes al-Qushayri: sijjin is a place among the lowest where the book of these people is buried, so that it does not appear but remains there as if imprisoned. He calls this a sign of the foulness of their deeds and of Allah's holding them in contempt, and points to the contrast the surah itself draws: of the book of the righteous it says that those brought near witness it, in 83:21. A book hidden away, and a book attended. The surah develops that second book in its own later verses.",
            "bn": "কুরতুবী কুশাইরীর কথা উদ্ধৃত করেন: সিজ্জীন সবচেয়ে নিচের দিকের এক জায়গা, যেখানে এদের খাতা পুঁতে রাখা হয়। তা আর প্রকাশ পায় না, বন্দির মতো সেখানেই পড়ে থাকে। তাঁর মতে এটা তাদের আমলের নোংরামির আলামত, আর আল্লাহ যে তাদের তুচ্ছ গণ্য করেন তারও। সূরা নিজেই যে তুলনাটা টেনেছে, তিনি সেটাও দেখান: নেককারদের খাতা সম্পর্কে ৮৩:২১ আয়াত বলে, নৈকট্যপ্রাপ্তরা তা প্রত্যক্ষ করে। একটি খাতা লুকিয়ে রাখা, অন্যটির পাশে উপস্থিত থাকে সাক্ষীরা। দ্বিতীয় খাতার কথা সূরা পরের আয়াতগুলোয় নিজেই খুলে বলে।"
          },
          {
            "en": "Ibn Kathir reasons from elsewhere in the Qur'an. The destination of the wicked, he says, is Hell, the lowest of the low, and he cites 95:5 to 95:6: then We returned him to the lowest of the low, except those who believe and do righteous deeds. He adds 25:13, on a narrow place into which they are thrown, chained together. Of kitabun marqum in 83:9 he says it does not explain what sijjin is but the destination recorded for them, inscribed and completed, reporting this from Muhammad ibn Ka'b al-Qurazi. The verses 83:8 to 83:9 take that question up.",
            "bn": "ইবন কাসীর যুক্তি টানেন কুরআনের অন্য জায়গা থেকে। তাঁর কথায় পাপাচারীদের গন্তব্য জাহান্নাম, নিচের চেয়েও নিচে। তিনি উদ্ধৃত করেন ৯৫:৫ ও ৯৫:৬: তারপর আমি তাকে ফিরিয়ে দিলাম হীনতমদের হীনতম স্তরে, তবে যারা ঈমান আনে আর নেক আমল করে তারা নয়। সঙ্গে আনেন ২৫:১৩, যেখানে আছে এক সংকীর্ণ জায়গার কথা, যেখানে তাদের শিকলে বাঁধা অবস্থায় নিক্ষেপ করা হবে। ৮৩:৯ আয়াতের কিতাবুম মারকূম সম্পর্কে তিনি বলেন, এটা সিজ্জীন কী তার ব্যাখ্যা নয়। এটা তাদের জন্য লিখে রাখা গন্তব্যের বর্ণনা, যা লিখিত ও চূড়ান্ত। কথাটি তিনি আনেন মুহাম্মাদ ইবন কা'ব আল-কুরাযী থেকে। ৮৩:৮ ও ৮৩:৯ আয়াত এ প্রশ্নটিই সামনে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict on Anyone",
          "bn": "কারও পরিণতির রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: the book of al-fujjar placed in sijjin, read by the commentators in the ways set out above. It licenses nothing against any living person or community. It names nobody in our time, and nothing in it allows a reader to point at a neighbour, a rival or a group and assign them to sijjin. The commentators cited here speak of what is unseen, and they speak with caution; a reader today has less warrant than they had, not more.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা পাঠে আছে: পাপাচারীদের আমলনামা সিজ্জীনে রাখা, আর তাফসীরকারেরা তা যেভাবে পড়েছেন, উপরে তা বলা হলো। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আমাদের সময়ের কারও নাম এতে নেই। প্রতিবেশী, প্রতিপক্ষ বা কোনো দলের দিকে আঙুল তুলে তাদের সিজ্জীনে পাঠিয়ে দেওয়ার কোনো সুযোগও এতে নেই। এখানে উদ্ধৃত তাফসীরকারেরা গায়েবের কথা বলেন, আর সাবধানে বলেন। আজকের পাঠকের অধিকার তাঁদের চেয়ে কম, বেশি নয়।"
          },
          {
            "en": "What the verse does hand each reader is a question about their own record. The surah began with the scale: taking in full, giving short, and acting as though nothing were being written down. At-Tabari reads kalla as the refusal of that assumption. Whatever sijjin is, and the sources give several answers, the verse places a record somewhere it is kept. The response the surah's opening invites is a practical one: to measure fairly today, to give what is due, and to live as someone whose book will be opened.",
            "bn": "প্রত্যেক পাঠকের হাতে আয়াতটি যা তুলে দেয়, তা তাঁর নিজের আমলনামা নিয়ে এক প্রশ্ন। সূরা শুরু হয়েছিল দাঁড়িপাল্লা দিয়ে: পুরোটা বুঝে নেওয়া, কম দেওয়া, আর এমন ভাব যেন কিছুই লেখা হচ্ছে না। তাবারী কাল্লাকে পড়েন ঠিক ওই ধারণার প্রত্যাখ্যান হিসেবে। সিজ্জীন আসলে কী, তাফসীরে এর কয়েক রকম জবাব আছে। তবে তা যা-ই হোক, আয়াতটি একটা লিখিত হিসাবকে এমন জায়গায় রাখে, যেখানে তা সংরক্ষিত থাকে। সূরার শুরু যে জবাব চায়, তা হাতে-কলমে: আজ ন্যায্য মাপে দেওয়া, যার যা পাওনা তা বুঝিয়ে দেওয়া, আর এমনভাবে বাঁচা যেন আমার খাতা একদিন খোলা হবে।"
          }
        ]
      }
    ]
  },
  "83:9": {
    "sections": [
      {
        "h": {
          "en": "Two Words for a Question",
          "bn": "এক প্রশ্নের দুই শব্দের জবাব"
        },
        "p": [
          {
            "en": "The passage runs in three steps. In 83:7 the surah states that the book of the wicked is in sijjin. In 83:8 it turns to ask: wa ma adraka ma sijjin, and what will make you know what sijjin is? Then 83:9 answers in two Arabic words, kitabun marqum, a book inscribed: six words in the statement, four in the question, two in the reply. Both nouns are indefinite, with no article and no further description. What sijjin is and where it lies are taken up at 83:7; this verse is about the two words that close the question.",
            "bn": "অংশটা এগোয় তিনটি ধাপে। ৮৩:৭ আয়াতে সূরা জানায়, পাপাচারীদের আমলনামা সিজ্জীনে আছে। ৮৩:৮ আয়াতে প্রশ্ন আসে: ওয়া মা আদরাকা মা সিজ্জীন, সিজ্জীন কী, তা আপনাকে কিসে জানাবে? তারপর ৮৩:৯ আয়াত জবাব দেয় আরবি দুই শব্দে: কিতাবুম মারকূম, লিখে রাখা এক কিতাব। বক্তব্যে ছয়টি শব্দ, প্রশ্নে চারটি, জবাবে দুটি। দুটো শব্দই অনির্দিষ্ট, আগে কোনো নির্দেশক নেই, পরে বাড়তি কোনো বিশেষণও নেই। সিজ্জীন কী আর কোথায়, সে আলোচনা ৮৩:৭ আয়াতে। এখানে কথা সেই দুই শব্দ নিয়ে, যা প্রশ্নটার জবাব হয়ে আসে।"
          },
          {
            "en": "The question itself is a form of emphasis. Al-Qurtubi glosses it: this is not something you knew, O Muhammad, neither you nor your people. He adds that the question does not show the word sijjin to be foreign, any more than the same form does in al-Qari'a, what is al-Qari'a, and what will make you know what al-Qari'a is; it magnifies the matter of sijjin. Al-Baghawi relays the same gloss from az-Zajjaj: not something you or your people knew.",
            "bn": "প্রশ্নটা আসলে গুরুত্ব বোঝানোর এক ধরন। কুরতুবী এর ব্যাখ্যা দেন এভাবে: হে মুহাম্মাদ, এ এমন বিষয় নয় যা আপনি জানতেন, আপনিও না, আপনার কওমও না। তিনি আরও বলেন, এ প্রশ্ন থেকে প্রমাণ হয় না যে সিজ্জীন শব্দটা আরবি নয়। আল-কারিআ সূরায়ও একই গড়নের প্রশ্ন আছে, সেখানেও তা প্রমাণ হয় না। প্রশ্নটা বরং সিজ্জীনের ব্যাপারটাকে বড় করে দেখায়। বাগাভী যাজ্জাজের সূত্রে একই কথা আনেন: এ এমন কিছু নয় যা আপনি বা আপনার কওম জানতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Answer, or Something Else?",
          "bn": "জবাব, নাকি অন্য কিছু?"
        },
        "p": [
          {
            "en": "The commentators part ways on what the two words answer. At-Tabari reads them as the reply to 83:8. He paraphrases the question as Allah saying to His Prophet: what has made you know, O Muhammad, what thing that book is? Then, he says, Allah made it plain, and said: it is kitabun marqum. On this reading the question of 83:8 already concerns the book, and 83:9 supplies its answer. At-Tabari does not set sijjin and the book against each other; he moves from one to the other.",
            "bn": "দুই শব্দ কোন প্রশ্নের জবাব, এ নিয়ে মুফাসসিরদের পথ আলাদা। তাবারী একে ৮৩:৮ আয়াতের জবাব হিসেবে পড়েন। প্রশ্নটার অর্থ তিনি করেন এভাবে: আল্লাহ তাঁর নবীকে বলছেন, হে মুহাম্মাদ, ওই কিতাবটা কী জিনিস, তা আপনাকে কিসে জানাল? তারপর, তাবারী বলেন, আল্লাহ বিষয়টা খুলে বললেন: তা কিতাবুম মারকূম। এই পড়ায় ৮৩:৮ আয়াতের প্রশ্ন আগেই কিতাবটাকে ঘিরে, আর ৮৩:৯ তার জবাব দেয়। সিজ্জীন আর কিতাবকে তাবারী মুখোমুখি দাঁড় করান না। একটা থেকে আরেকটায় তিনি সহজে চলে যান।"
          },
          {
            "en": "Al-Baghawi says the opposite in so many words: this is not the explanation of sijjin, but a statement about the book mentioned in inna kitaba al-fujjari, the book of the wicked in 83:7. It is a book in which their deeds are written. Ibn Kathir, in his Arabic, also denies that the words explain what sijjin is. For him they explain what has been written for them of the destination to sijjin, and he reports this from Muhammad ibn Ka'b al-Qurazi.",
            "bn": "বাগাভী স্পষ্ট ভাষায় উল্টো কথা বলেন। তাঁর মতে এটা সিজ্জীনের ব্যাখ্যা নয়। এটা সেই কিতাবের বিবরণ, যার কথা এসেছে ইন্না কিতাবাল ফুজ্জারি অংশে, অর্থাৎ ৮৩:৭ আয়াতের পাপাচারীদের আমলনামা। তাতে তাদের আমল লেখা আছে। ইবন কাসীরও তাঁর আরবি তাফসীরে মানেন না যে এ শব্দ দুটো সিজ্জীন কী, তার ব্যাখ্যা। তাঁর মতে শব্দ দুটো বোঝায় তাদের জন্য সিজ্জীনে যাওয়ার যে পরিণতি লিখে দেওয়া হয়েছে, সেটাকে। এ কথা তিনি মুহাম্মাদ ইবন কা'ব আল-কুরাযী থেকে বর্ণনা করেন।"
          },
          {
            "en": "The two denials are not identical. Al-Baghawi ties the words to the record of deeds; Ibn Kathir ties them to the destination decreed. Ma'arif al-Qur'an names both men together and says the words explain the book of the wicked in 83:7, while sijjin is the place where it is kept. The Muyassar, explaining 83:7 to 83:9 together, answers the question with a lasting prison and painful punishment, and what was written for them to reach. The sources consulted here leave both readings standing.",
            "bn": "দুজনের অস্বীকার অবশ্য হুবহু এক নয়। বাগাভী শব্দ দুটোকে জুড়েছেন আমলনামার সঙ্গে, ইবন কাসীর জুড়েছেন নির্ধারিত পরিণতির সঙ্গে। মাআরিফুল কুরআন দুজনের নাম একসঙ্গে এনে বলে, শব্দ দুটো ৮৩:৭ আয়াতের পাপাচারীদের আমলনামার ব্যাখ্যা, আর সিজ্জীন সেই জায়গা, যেখানে তা রাখা হয়। মুয়াসসার ৮৩:৭ থেকে ৮৩:৯ একসঙ্গে ব্যাখ্যা করে। প্রশ্নের জবাবে সে বলে, এ এক স্থায়ী কারাগার আর যন্ত্রণাদায়ক শাস্তি, আর এটাই সেই গন্তব্য যা তাদের জন্য লিখে দেওয়া হয়েছে। এখানে দেখা উৎসগুলো দুই পড়াকেই পাশাপাশি রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Finished, With No One Added",
          "bn": "খাতা বন্ধ, নতুন নাম ওঠে না"
        },
        "p": [
          {
            "en": "The line Ibn Kathir reports from al-Qurazi describes the book in three terms: marqum, maktub, mafrugh minhu. Inscribed, written, and finished with. Then: no one is added to it and no one is taken out of it. The Arabic word is ahad, a person. What al-Qurazi calls closed is the roll of those entered in it, not only the page of their deeds. The English abridgement renders it more loosely, that no one can add to it or remove anything from it.",
            "bn": "কুরাযী থেকে ইবন কাসীর যে কথা আনেন, তাতে কিতাবটার তিনটি গুণ: মারকূম, মাকতূব, মাফরূগুন মিনহু। খোদাই করা, লেখা, আর শেষ করে রাখা। তারপর বলা হয়: এতে কাউকে যোগ করা হয় না, কাউকে বাদও দেওয়া হয় না। আরবিতে শব্দটা আহাদ, অর্থাৎ কোনো ব্যক্তি। তাই কুরাযী যাকে বন্ধ বলছেন, তা শুধু আমলের পাতা নয়। তা ওই খাতায় যাদের নাম উঠেছে, তাদের তালিকা। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ কথাটা একটু ঢিলেভাবে অনুবাদ করে: কেউ এতে কিছু যোগ করতে বা এ থেকে কিছু সরাতে পারে না।"
          },
          {
            "en": "Al-Qurtubi gives nearly the same words under another name. Qatada said, he reports: marqum means written; evil was inscribed for them; no one is added to them and no one taken away from them. So one sentence travels under al-Qurazi in Ibn Kathir and under Qatada in al-Qurtubi. The Muyassar keeps the idea without the word for a person: written, finished with, nothing added to it and nothing reduced. The fetched texts do not say which wording came first.",
            "bn": "কুরতুবী প্রায় একই কথা আনেন অন্য একজনের নামে। তাঁর বর্ণনায় কাতাদা বলেছেন: মারকূম মানে লেখা। তাদের জন্য মন্দ লিখে রাখা হয়েছে। তাদের মধ্যে কাউকে যোগ করা হয় না, তাদের থেকে কাউকে বাদও দেওয়া হয় না। একই বাক্য তাহলে ইবন কাসীরে কুরাযীর নামে, আর কুরতুবীতে কাতাদার নামে পাওয়া যায়। মুয়াসসার ব্যক্তিবাচক শব্দটা ছাড়াই ভাবটা রাখে: লেখা হয়ে গেছে, শেষ করে রাখা হয়েছে, এতে কিছু বাড়ে না, কিছু কমেও না। কোন ভাষ্যটা আগের, হাতে থাকা পাঠ তা বলে না।"
          },
          {
            "en": "Ma'arif al-Qur'an pushes the point to its end: a book inscribed and sealed, to which no one can add anything, from which no one can remove anything, and in which no alteration is possible. Each of these sources describes the book as complete. None of them describes it as a draft still open to revision by anyone. That is the weight of the passive participle: marqum names a thing on which the writing has already been done.",
            "bn": "মাআরিফুল কুরআন কথাটাকে শেষ সীমা পর্যন্ত নিয়ে যায়। কিতাবটা লেখা ও সীলমোহর করা। কেউ এতে কিছু যোগ করতে পারে না, কিছু সরাতেও পারে না, এতে কোনো রদবদলও সম্ভব নয়। এখানে উদ্ধৃত প্রত্যেক উৎস কিতাবটাকে সম্পূর্ণ হিসেবে বর্ণনা করে। কেউই একে এমন খসড়া বলে না, যা কারও হাতে বদলানোর জন্য খোলা পড়ে আছে। মারকূম শব্দের গড়ন থেকেও এ ভার আসে। এটা কর্মবাচক বিশেষণ, এমন জিনিসের নাম, যার উপর লেখার কাজ আগেই শেষ হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Like a Mark in Cloth",
          "bn": "কাপড়ে বসানো নকশার মতো"
        },
        "p": [
          {
            "en": "The most common gloss of marqum is simply written. At-Tabari gives it as his own reading, al-marqum means al-maktub, and says the people of interpretation said the like. He then cites them. Qatada, through Ma'mar: a written book. Ibn Zayd: al-marqum is the written. A second chain from Qatada, through Sa'id, reads 83:8 and 83:9 together and adds a darker phrase: ruqima lahum bi-sharr, evil was inscribed for them. The verb is the same root, now with its content named.",
            "bn": "মারকূম শব্দের সবচেয়ে প্রচলিত অর্থ সোজা: লেখা। তাবারী এটাকে নিজের মত হিসেবে দেন, আল-মারকূম মানে আল-মাকতূব। তিনি বলেন, তাফসীরবিদরাও এমনটাই বলেছেন, তারপর তাঁদের কথা আনেন। মা'মারের সূত্রে কাতাদা: লেখা কিতাব। ইবন যায়দ: মারকূম মানে লিখিত। সাঈদের সূত্রে কাতাদার আরেকটি বর্ণনা ৮৩:৮ আর ৮৩:৯ একসঙ্গে পড়ে আরও কঠিন এক কথা যোগ করে: রুকিমা লাহুম বিশাররিন, তাদের জন্য মন্দ লিখে রাখা হয়েছে। ক্রিয়াটা একই ধাতুর, এবার কী লেখা হয়েছে তা-ও বলা হলো।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both add an image. The book is written ka-r-raqmi fi ath-thawb, like the raqm on a garment: it is not forgotten and it is not erased. Raqm in this image is the marking made on a piece of cloth, and the comparison is chosen for what it keeps: a mark that stays where it was put. Al-Baghawi adds where the image leads: their deeds are written in it, fixed against them, not forgotten or erased, until they are recompensed by it.",
            "bn": "কুরতুবী আর বাগাভী দুজনেই একটা উপমা যোগ করেন। কিতাবটা লেখা কাররাকমি ফিস সাওব, অর্থাৎ কাপড়ের উপর রাকমের মতো। তা ভোলা যায় না, মোছাও যায় না। উপমার রাকম হলো কাপড়ের উপর করা নকশা বা দাগ। উপমাটা বাছা হয়েছে তার টিকে থাকার গুণের জন্য: যেখানে বসানো হয়, দাগটা সেখানেই থেকে যায়। উপমাটা কোথায় গিয়ে দাঁড়ায়, বাগাভী তা-ও বলেন। তাতে তাদের আমল লেখা আছে, তাদের বিরুদ্ধে স্থির হয়ে আছে। তা ভোলা হবে না, মোছাও হবে না, যতক্ষণ না সে অনুযায়ী তাদের প্রতিফল দেওয়া হয়।"
          },
          {
            "en": "Al-Qurtubi also gives the root's origin: the basis of raqm is writing. He supports it with a line of verse in which a poet tells people far from him: I will write to you on clear water, despite your distance, if water had anyone who could write on it. The poet uses raqm for writing that cannot hold. The verse of the surah uses the same root for writing that does, set in a book that is neither forgotten nor wiped.",
            "bn": "কুরতুবী শব্দটার মূলও জানান: রাকমের আসল অর্থ লেখা। প্রমাণ হিসেবে তিনি একটি কবিতার চরণ আনেন। দূরে থাকা মানুষদের উদ্দেশে কবি বলছেন: তোমরা যত দূরেই থাকো, স্বচ্ছ পানির উপর আমি তোমাদের লিখে পাঠাব, যদি পানির উপর লেখার মতো কেউ থাকত। কবি রাকম শব্দটা ব্যবহার করেছেন এমন লেখার জন্য, যা টেকে না। সূরার আয়াত একই ধাতু ব্যবহার করে এমন লেখার জন্য, যা টিকে থাকে। সে লেখা এমন কিতাবে, যা ভোলা হয় না, মোছাও হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sealed in the Speech of Himyar",
          "bn": "হিমইয়ারের ভাষায় সীলমোহর"
        },
        "p": [
          {
            "en": "A second gloss reads marqum as makhtum, sealed. Al-Qurtubi gives it a name and a source: ad-Dahhak said marqum means sealed, in the dialect of Himyar. Al-Baghawi records the same gloss without a name, opening it with wa qila, and it is said. Ma'arif al-Qur'an adopts it outright, saying that marqum here signifies makhtum, and it describes the book as inscribed and sealed, joining the two readings rather than choosing between them.",
            "bn": "দ্বিতীয় এক ব্যাখ্যায় মারকূম মানে মাখতূম, সীলমোহর করা। কুরতুবী এর বক্তা আর উৎস দুটোই জানান: দাহহাক বলেছেন, হিমইয়ারের ভাষায় মারকূম মানে সীলমোহর করা। বাগাভী একই ব্যাখ্যা আনেন কারও নাম ছাড়া, ওয়া কীলা, অর্থাৎ বলা হয়েছে, এই বলে। মাআরিফুল কুরআন এটা সরাসরি গ্রহণ করে। তার মতে এখানে মারকূম মানে মাখতূম। কিতাবটাকে সে বলে লেখা ও সীলমোহর করা, দুই ব্যাখ্যার একটা বেছে না নিয়ে দুটোকেই জুড়ে দেয়।"
          },
          {
            "en": "A third gloss turns from the book to the person. Al-Baghawi reports from Qatada and Muqatil that a mark was set upon him, as though he had been marked with a sign by which he is known to be a disbeliever. Here raqm is a brand of identification. So the fetched commentaries carry three readings: written, sealed, and marked. At-Tabari, al-Qurtubi and al-Baghawi lead with written; the others are kept as reports. None of them sets one gloss against another as an error.",
            "bn": "তৃতীয় ব্যাখ্যা কিতাব থেকে চোখ ফেরায় মানুষটার দিকে। বাগাভী কাতাদা ও মুকাতিল থেকে বর্ণনা করেন, তার উপর একটা চিহ্ন বসিয়ে দেওয়া হয়েছে। যেন তাকে এমন আলামত দিয়ে দাগানো হয়েছে, যা দেখে চেনা যায় যে সে কাফির। রাকম এখানে পরিচয়ের ছাপ। তাহলে হাতে থাকা তাফসীরগুলোয় তিনটি পড়া মেলে: লেখা, সীলমোহর করা, আর চিহ্নিত করা। তাবারী, কুরতুবী আর বাগাভী শুরু করেন লেখা অর্থ দিয়ে। বাকিগুলো তাঁরা বর্ণনা হিসেবে রেখে দেন। কেউই এক ব্যাখ্যাকে অন্যটার বিপরীতে ভুল বলে দাঁড় করান না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Page Contains",
          "bn": "পাতায় কী লেখা আছে"
        },
        "p": [
          {
            "en": "As-Sa'di reads 83:8 and 83:9 as one phrase and says what is on the page: a book in which their foul deeds are recorded. He defines sijjin briefly as the narrow, cramped place, and adds that it is the opposite of 'illiyyin, the place of the book of the righteous, which the surah reaches shortly. The same two words, kitabun marqum, return at 83:20 for that second book; the comparison belongs to its own verses.",
            "bn": "সা'দী ৮৩:৮ আর ৮৩:৯ এক বাক্য হিসেবে পড়েন, আর জানান পাতায় কী আছে: এমন এক কিতাব, যাতে তাদের নোংরা আমলগুলো লেখা। সিজ্জীনের সংজ্ঞা তিনি দেন সংক্ষেপে: সরু, দমবন্ধ এক জায়গা। সঙ্গে যোগ করেন, সিজ্জীন হলো ইল্লিয়্যীনের বিপরীত, যেখানে থাকে নেককারদের আমলনামা, আর সূরা একটু পরেই সেখানে পৌঁছায়। সেই দ্বিতীয় কিতাবের বেলায়ও ৮৩:২০ আয়াতে একই দুই শব্দ ফিরে আসে, কিতাবুম মারকূম। দুইয়ের তুলনা সেই আয়াতগুলোর আলোচনার বিষয়।"
          },
          {
            "en": "No fetched commentary on this verse attaches a hadith to the words kitabun marqum. Ibn Kathir, in the passage that spans these verses, recalls the long narration of al-Bara' ibn 'Azib on the disbeliever's book being written in sijjin; it bears on 83:7 and is discussed there. No occasion of revelation is given for 83:9 in the texts consulted. Its place is enough: it completes the reply that opens with kalla in 83:7, answering those in 83:4 who do not think they will be raised.",
            "bn": "এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই কিতাবুম মারকূম শব্দ দুটোর সঙ্গে কোনো হাদীস জোড়ে না। এ আয়াতগুলো জুড়ে চলা আলোচনায় ইবন কাসীর বারা ইবন আযিব (রাঃ)-এর দীর্ঘ বর্ণনার কথা স্মরণ করান, যেখানে কাফিরের আমলনামা সিজ্জীনে লেখার কথা আছে। সে বর্ণনা ৮৩:৭ আয়াতের বিষয়, আলোচনাও সেখানে। দেখা পাঠগুলোয় ৮৩:৯ আয়াতের কোনো শানে নুযূল নেই। আয়াতের অবস্থানই যথেষ্ট। ৮৩:৭ আয়াতে কাল্লা দিয়ে যে জবাব শুরু হয়, এ আয়াত তা পূর্ণ করে। জবাবটা তাদের উদ্দেশে, যারা ৮৩:৪ আয়াতে মনে করে না যে তাদের আবার ওঠানো হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Roll No Reader Holds",
          "bn": "যে তালিকা কারও হাতে নেই"
        },
        "p": [
          {
            "en": "The book belongs to al-fujjar, the wicked, and the surah says at once whom it means: in 83:10 to 83:13, those who deny the Day of Recompense, every sinful transgressor who, when the verses are recited to him, calls them legends of the ancients. The verse describes the register of that group as the text describes it, and it licenses nothing against any living person or community. It gives no reader a list to fill with names, and no grounds to treat anyone as already entered in it.",
            "bn": "কিতাবটা আল-ফুজ্জার, অর্থাৎ পাপাচারীদের। কারা তারা, সূরা সঙ্গে সঙ্গে বলে দেয়। ৮৩:১০ থেকে ৮৩:১৩ আয়াতে তারা হলো সেই লোক, যারা কর্মফল দিবসকে মিথ্যা বলে। প্রত্যেক সীমালঙ্ঘনকারী পাপিষ্ঠ, যার সামনে আয়াত পড়া হলে বলে, এ তো আগের লোকদের কিসসা। আয়াতটি সেই দলের খাতার কথা বলে, ঠিক যেভাবে পাঠে আছে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো পাঠকের হাতে এটা নাম বসানোর তালিকা তুলে দেয় না। কাউকে আগেই ওই খাতায় উঠে গেছে বলে ধরে নেওয়ার ভিত্তিও দেয় না।"
          },
          {
            "en": "The sources themselves place the book beyond human reach. Ma'arif al-Qur'an says it is kept for safe custody in sijjin; al-Qurazi's line says no one is added to it or taken out, which is a statement about Allah's record, not a permission for anyone to keep such a list. The surah opened by addressing traders who short the scale in 83:1 to 83:3, people still alive and still dealing. That is a reason to hear the warning about the inscribed book first as addressed to oneself.",
            "bn": "উৎসগুলো নিজেরাই কিতাবটাকে মানুষের নাগালের বাইরে রাখে। মাআরিফুল কুরআন বলে, তা হেফাজতে রাখা আছে সিজ্জীনে। কুরাযীর কথা হলো, এতে কাউকে যোগ করা হয় না, কাউকে বাদও দেওয়া হয় না। এ কথা আল্লাহর রাখা খাতা নিয়ে। নিজে এমন তালিকা রাখার অনুমতি এতে কারও জন্য নেই। সূরার শুরু ৮৩:১ থেকে ৮৩:৩ আয়াতে, মাপে কম দেওয়া ব্যবসায়ীদের সম্বোধন করে। তারা তখনো জীবিত, তখনো লেনদেন করছে। লিখে রাখা কিতাবের সতর্কবাণী তাই আগে নিজের বলে শোনার কারণ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Writing While Ink Is Wet",
          "bn": "কালি শুকানোর আগে লেখা"
        },
        "p": [
          {
            "en": "Set the glosses side by side and they agree on one thing: what is in this book stays. Written, it is not forgotten. Sealed, it is not opened and changed. Marked like cloth, it is not wiped. For the reader, the practical weight falls on the present. Each day's dealings go somewhere, and the verse refuses the comfort that small things are lost. What earned deeds do to the heart is the subject of 83:14, read at its own verse.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে একটা বিষয়ে সবাই একমত: এ কিতাবে যা আছে, তা থেকে যায়। লেখা হলে ভোলা হয় না। সীলমোহর করা হলে খুলে বদলানো যায় না। কাপড়ের নকশার মতো বসানো হলে মোছা যায় না। পাঠকের জন্য আসল ভার পড়ে বর্তমানের উপর। প্রতিদিনের লেনদেন কোথাও না কোথাও গিয়ে জমা হয়। ছোট জিনিস হারিয়ে যায়, এ সান্ত্বনা আয়াতটা মেনে নেয় না। অর্জিত আমল অন্তরের উপর কী করে, সে কথা ৮৩:১৪ আয়াতে, আলোচনাও সেখানে।"
          },
          {
            "en": "There is also something to notice in what comes after the question. Asked what will make you know what sijjin is, the reader might expect a picture of the place: its depth, its narrowness, its fire. The verse gives none of that here. Whether kitabun marqum answers the question or turn back to the book of 83:7, what the reader is handed next is a book that has been written. The weight of the warning sits in what was done and set down, before anything is said of what follows.",
            "bn": "প্রশ্নের পরে কী আসে, সেখানেও খেয়াল করার মতো কিছু আছে। সিজ্জীন কী, তা কিসে জানাবে, এ প্রশ্ন শুনে পাঠক হয়তো জায়গাটার একটা ছবি আশা করেন: কত গভীর, কত সরু, কেমন আগুন। এখানে আয়াত তার কিছুই দেয় না। শব্দ দুটো প্রশ্নের জবাব হোক, কিংবা ৮৩:৭ আয়াতের কিতাবের দিকে ফিরে যাক, পাঠকের হাতে এরপর আসে লেখা হয়ে যাওয়া এক কিতাব। সতর্কবাণীর ভার তাই পড়ে করা কাজ আর লিখে রাখা হিসাবের উপর, পরে কী ঘটবে তা বলার আগেই।"
          },
          {
            "en": "The book in this verse is described as finished, and it belongs to a group named by its denial. The one reading it still has a page that is open. The warning comes in the middle of a surah addressed to people who were still able to hear it, to change their measures, and to expect the Day. A useful question to carry from these two words: if what I did today were inscribed and kept, would I want it read back to me as it stands?",
            "bn": "এ আয়াতের কিতাবকে শেষ হয়ে যাওয়া খাতা হিসেবে বর্ণনা করা হয়েছে, আর তা এমন দলের, যাদের পরিচয় তাদের অস্বীকারে। যিনি আয়াতটা পড়ছেন, তাঁর পাতা এখনো খোলা। সতর্কবাণীটা এসেছে এমন এক সূরার মাঝখানে, যার শ্রোতারা তখনো শুনতে পারত, নিজেদের মাপ ঠিক করতে পারত, বিচারদিবসের কথা মাথায় রাখতে পারত। এই দুই শব্দ থেকে সঙ্গে রাখার মতো একটা প্রশ্ন: আজ যা করেছি, তা যদি লিখে রেখে দেওয়া হয়, হুবহু সেভাবেই কি তা আমাকে পড়ে শোনানো হোক, আমি চাইব?"
          }
        ]
      }
    ]
  },
  "83:11": {
    "sections": [
      {
        "h": {
          "en": "Woe Given an Address",
          "bn": "দুর্ভোগের ঠিকানা"
        },
        "p": [
          {
            "en": "Verse 83:10 pronounces woe, on that Day, upon al-mukadhdhibin, the deniers, and stops there. A reader could ask what they denied, since a person can deny many things. Verse 83:11 answers in four Arabic words: alladhina yukadhdhibuna bi-yawmi d-din, those who deny the Day of Recompense. As-Sa'di reads the verse exactly as this answer. His comment opens with the words thumma bayyana al-mukadhdhibin: then He made clear who the deniers are, by saying that they are those who deny the Day of Recompense.",
            "bn": "৮৩:১০ আয়াত ঘোষণা দেয়: সেদিন দুর্ভোগ আল-মুকাযযিবীনের, অর্থাৎ অস্বীকারকারীদের। এরপর আয়াতটি থেমে যায়। পাঠকের মনে প্রশ্ন জাগতে পারে, তারা অস্বীকার করেছিল কী? মানুষ তো অনেক কিছুই অস্বীকার করে। ৮৩:১১ আয়াত আরবির চারটি শব্দে জবাব দেয়: আল্লাযীনা ইউকাযযিবূনা বিইয়াওমিদ্দীন, যারা কর্মফল দিবসকে মিথ্যা বলে। সা'দী আয়াতটিকে ঠিক এই জবাব হিসেবেই পড়েন। তাঁর ব্যাখ্যা শুরু হয় এ কথায়: সুম্মা বাইয়ানাল মুকাযযিবীন, তারপর আল্লাহ স্পষ্ট করে দিলেন অস্বীকারকারী কারা। তারা হলো সেই লোক, যারা প্রতিদানের দিনকে মিথ্যা বলে।"
          },
          {
            "en": "Ibn Kathir, in the abridged English rendering, says the same: Allah speaks here in explaining who the wicked, disbelieving deniers are. So the verse adds no new crime to the passage. It fixes the object of a word that was left open. The deniers on whom woe falls are not people who doubted a rumour or rejected a claim about the past. What they deny is a day that has not yet come, and the whole passage in which this verse sits is about that day, about the record kept for it and about the people who will meet it.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি রূপেও একই কথা: আল্লাহ এখানে বলে দিচ্ছেন পাপী, কাফির অস্বীকারকারীরা কারা। কাজেই এ আয়াত নতুন কোনো অপরাধ যোগ করে না। যে শব্দটি খোলা রেখে দেওয়া হয়েছিল, তার লক্ষ্যটা ঠিক করে দেয়। যাদের উপর দুর্ভোগ, তারা কোনো গুজবে সন্দেহ করা বা অতীতের কোনো দাবি নাকচ করা লোক নয়। তারা অস্বীকার করে এমন এক দিন, যা এখনো আসেনি। আর গোটা অনুচ্ছেদটাই সেই দিনকে নিয়ে: দিনটির জন্য রাখা আমলনামা, আর যারা সেদিনের মুখোমুখি হবে তাদের কথা।"
          },
          {
            "en": "The two verses are also joined in their grammar. The verse opens with alladhina, those who, a relative pronoun that reaches back to the last word of 83:10 and describes it. Read together, they make one sentence: woe, that Day, to the deniers who deny the Day of Recompense. The sentence then turns on itself. The woe is set on yawma'idhin, that Day, and the thing they deny is yawm ad-din, the Day. What they call false is the very day on which the woe meets them. This is a reading of the wording; the commentators fetched here do not spell it out.",
            "bn": "ব্যাকরণেও আয়াত দুটি জোড়া লেগে আছে। আয়াত শুরু হয়েছে আল্লাযীনা দিয়ে, অর্থাৎ যারা। এ সম্বন্ধবাচক সর্বনাম পেছনে গিয়ে ৮৩:১০ আয়াতের শেষ শব্দটির সঙ্গে যুক্ত হয় এবং তার বর্ণনা দেয়। দুটি একসঙ্গে পড়লে দাঁড়ায় একটিই বাক্য: সেদিন দুর্ভোগ সেই অস্বীকারকারীদের, যারা কর্মফল দিবসকে মিথ্যা বলে। বাক্যটি যেন নিজের দিকেই ফিরে আসে। দুর্ভোগ নির্ধারিত হয়েছে ইয়াওমাইযিন, সেদিনের জন্য। আর তারা যা মিথ্যা বলে, তা ইয়াওমুদ্দীন, সেই দিন। যে দিনকে তারা মিথ্যা বলে, সেদিনই দুর্ভোগ তাদের সামনে এসে দাঁড়ায়। এটা শব্দের গড়ন থেকে আমাদের পাঠ। এখানে দেখা তাফসীরগুলো কথাটা আলাদা করে বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "From a Title to a Habit",
          "bn": "পরিচয় থেকে অভ্যাসে"
        },
        "p": [
          {
            "en": "The Arabic itself shifts between the two verses, and what follows is a reading of the wording, not a claim from the commentators. Verse 83:10 uses a noun, al-mukadhdhibin, which names a group by what marks it. Verse 83:11 turns the same root into a verb, yukadhdhibuna, in the imperfect form that Arabic uses for what is done now and done repeatedly. The title in one verse becomes an activity in the next. Both come from the doubled form of k-dh-b, which means to call something a lie, not simply to tell one.",
            "bn": "দুই আয়াতের মাঝে আরবি শব্দের গড়নই বদলে যায়। এখানে যা বলছি তা শব্দের পাঠ থেকে, কোনো তাফসীরকারের বক্তব্য নয়। ৮৩:১০ আয়াতে আছে বিশেষ্য, আল-মুকাযযিবীন, যা একটি দলকে তাদের বৈশিষ্ট্য দিয়ে চেনায়। ৮৩:১১ আয়াতে একই ধাতু হয়ে যায় ক্রিয়া, ইউকাযযিবূনা। আরবিতে এ রূপ বোঝায় এমন কাজ, যা এখন চলছে এবং বারবার চলে। এক আয়াতের পরিচয় পরের আয়াতে হয়ে ওঠে চলমান কাজ। দুটিই এসেছে ক-য-ব ধাতুর দ্বিত্ব রূপ থেকে, যার মানে কোনো কিছুকে মিথ্যা বলে উড়িয়ে দেওয়া, নিজে মিথ্যা বলা নয়।"
          },
          {
            "en": "The root does not leave the passage after this. In 83:12 it returns, wa ma yukadhdhibu bihi, and none denies it, with the Day now carried by a single pronoun. In 83:17 it returns once more, in words that will be said to the people of the Fire: this is what you used to deny, kuntum bihi tukadhdhibun. What is a present habit in 83:11 has become, by 83:17, a past habit recalled to the faces of those who kept it. Verses 83:12 and 83:13 are taken up on their own pages.",
            "bn": "এরপরও ধাতুটি অনুচ্ছেদ ছেড়ে যায় না। ৮৩:১২ আয়াতে ফিরে আসে: ওয়া মা ইউকাযযিবু বিহী, আর কেউ তা অস্বীকার করে না। এখানে দিনটির জায়গা নিয়েছে একটিমাত্র সর্বনাম। ৮৩:১৭ আয়াতে আরেকবার ফিরে আসে, জাহান্নামীদের যা বলা হবে সেই কথায়: এটাই তা, যা তোমরা অস্বীকার করতে, কুনতুম বিহী তুকাযযিবূন। ৮৩:১১ আয়াতে যা চলমান অভ্যাস, ৮৩:১৭ আয়াতে পৌঁছে তা হয়ে যায় অতীতের অভ্যাস, যা অভ্যাসধারীদের মুখের সামনে মনে করিয়ে দেওয়া হয়। ৮৩:১২ ও ৮৩:১৩ আয়াতের আলোচনা তাদের নিজস্ব পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Recompense in Three Glosses",
          "bn": "প্রতিদানের তিন ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The commentators gloss yawm ad-din briefly, and their glosses differ in how much they include. As-Sa'di calls it yawm al-jaza', the day of recompense, the day on which Allah requites people by their deeds, and his verb for requiting, yadinu, comes from the same root as din. Al-Qurtubi gives three terms together: the day of reckoning, of recompense, and of judging between the servants. Al-Muyassar, which explains the verses from 83:10 to 83:17 as one passage, speaks of those who deny the occurrence of the day of recompense.",
            "bn": "ইয়াওমুদ্দীনের ব্যাখ্যা তাফসীরকারেরা দেন সংক্ষেপে, তবে কে কতটুকু ধরেন তাতে পার্থক্য আছে। সা'দী বলেন ইয়াওমুল জাযা, প্রতিদানের দিন। সেদিন আল্লাহ মানুষকে তাদের আমল অনুযায়ী প্রতিফল দেবেন। প্রতিফল দেওয়া বোঝাতে তিনি যে ক্রিয়া ব্যবহার করেন, ইয়াদীনু, তা দ্বীন শব্দের ধাতু থেকেই। কুরতুবী একসঙ্গে তিনটি কথা বলেন: হিসাবের দিন, প্রতিদানের দিন, আর বান্দাদের মাঝে ফয়সালার দিন। মুয়াসসার ৮৩:১০ থেকে ৮৩:১৭ পর্যন্ত আয়াতগুলোকে একটি অনুচ্ছেদে ব্যাখ্যা করে। সেখানে বলা হয়েছে, তারা প্রতিদান দিবস সংঘটিত হওয়াকেই মিথ্যা বলে।"
          },
          {
            "en": "All three agree on recompense as the core of the word. Al-Qurtubi widens it to the reckoning that comes before recompense and the judgement that separates one servant from another. The word din and its senses have been treated at length on the page for 82:15, and 82:9 records the same denial spoken to its hearers directly: rather, you deny the din. This page does not repeat that discussion. It is enough here that every gloss the commentators give for this verse points to a day of accounting for deeds.",
            "bn": "তিনজনই একমত যে শব্দটির মূলে আছে প্রতিদান। কুরতুবী তা আরেকটু বিস্তৃত করেন: প্রতিদানের আগের হিসাব, আর এক বান্দাকে আরেক বান্দা থেকে আলাদা করে দেওয়া ফয়সালা। দ্বীন শব্দ ও তার নানা অর্থ নিয়ে বিস্তারিত আলোচনা আছে ৮২:১৫ আয়াতের পাতায়। আর ৮২:৯ আয়াতে একই অস্বীকারের কথা শ্রোতাদের সরাসরি বলা হয়েছে: বরং তোমরা দ্বীনকে মিথ্যা বলো। সে আলোচনা এখানে আবার করা হবে না। এখানে এটুকু জানাই যথেষ্ট যে এ আয়াতের যে ব্যাখ্যাই তাফসীরকারেরা দেন, প্রতিটিই আমলের হিসাবের এক দিনের দিকে ইঙ্গিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Layers of Denial",
          "bn": "অস্বীকারের তিন স্তর"
        },
        "p": [
          {
            "en": "What does it mean to deny the Day? Ibn Kathir's Arabic answers in one sentence of three clauses. La yusaddiquna bi-wuqu'ihi: they do not affirm that it will happen. Wa la ya'taqiduna kawnahu: they do not hold as belief that it will be. Wa yastab'iduna amrahu: and they consider the matter of it far-fetched. The first clause concerns the event, the second the conviction of the heart, and the third an attitude, the habit of treating something as remote and unlikely. He sets all three side by side, joined by a simple and.",
            "bn": "দিনটিকে অস্বীকার করা মানে কী? ইবন কাসীরের আরবি তাফসীর তিন অংশের একটি বাক্যে এর উত্তর দেয়। লা ইউসাদ্দিকূনা বিউকূইহী: দিনটি যে ঘটবে, তারা তা সত্য বলে মানে না। ওয়া লা ইয়া'তাকিদূনা কাওনাহূ: দিনটি যে হবে, এ বিশ্বাস তারা অন্তরে রাখে না। ওয়া ইয়াসতাব'ইদূনা আমরাহূ: আর দিনটির ব্যাপারটাকেই তারা অসম্ভব রকম দূরের মনে করে। প্রথম অংশ ঘটনাটি নিয়ে, দ্বিতীয় অংশ অন্তরের বিশ্বাস নিয়ে। তৃতীয়টি একটি মনোভাব: কোনো কিছুকে দূরের আর অবাস্তব ভেবে রাখার অভ্যাস। তিনটিকে তিনি পাশাপাশি রাখেন, সাধারণ ‘ওয়া’ দিয়ে জুড়ে।"
          },
          {
            "en": "The abridged English rendering of Ibn Kathir carries the same three ideas but joins them differently: they do not believe it will happen, and they do not believe in its existence; thus, they consider it a matter that is far-fetched. There the third clause becomes a result of the first two. The Arabic does not say thus; it lists the three as parallel. The difference is small, but a reader who knows only the English might think Ibn Kathir explains the sense of remoteness by the unbelief, when in his Arabic it simply stands beside it.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি রূপেও এই তিনটি কথাই আছে, তবে জোড়া লাগানো হয়েছে অন্যভাবে। সেখানে বলা হয়েছে, তারা বিশ্বাস করে না যে দিনটি ঘটবে, তার অস্তিত্বেও বিশ্বাস করে না, ফলে ব্যাপারটাকে তারা দূরের মনে করে। ইংরেজিতে তৃতীয় কথাটি প্রথম দুটির ফল হয়ে দাঁড়িয়েছে। আরবিতে ‘ফলে’ বলে কিছু নেই, তিনটি কথা সমান্তরাল। পার্থক্যটা ছোট। তবু যিনি শুধু ইংরেজিটা পড়েছেন, তিনি ভাবতে পারেন ইবন কাসীর দূরত্বের ধারণাকে অবিশ্বাসের ফল বলে ব্যাখ্যা করেছেন। অথচ তাঁর আরবিতে দুটি কেবল পাশাপাশি দাঁড়িয়ে।"
          },
          {
            "en": "Al-Muyassar frames the denial in the same place, around the occurrence of the Day: alladhina yukadhdhibuna bi-wuqu'i yawmi l-jaza', those who deny that the day of recompense will take place. On this reading the deniers do not argue about the details of the reckoning or the measure of the reward. They dispute whether the day will come at all. Ibn Kathir's third clause names a quieter form of the same refusal, treating the day as too remote to matter. In his sentence that attitude belongs to the deniers; whether it can creep into anyone else is the reader's question, not his claim.",
            "bn": "মুয়াসসারও অস্বীকারটাকে একই জায়গায় রাখে, দিনটি ঘটা নিয়ে: আল্লাযীনা ইউকাযযিবূনা বিউকূই ইয়াওমিল জাযা, যারা প্রতিদান দিবস সংঘটিত হওয়াকে মিথ্যা বলে। এ পাঠ অনুযায়ী অস্বীকারকারীরা হিসাবের খুঁটিনাটি বা প্রতিদানের পরিমাণ নিয়ে তর্ক করে না। তাদের আপত্তি গোড়াতেই: দিনটি আদৌ আসবে কি না। ইবন কাসীরের তৃতীয় কথাটি একই প্রত্যাখ্যানের আরেকটি চাপা রূপের নাম দেয়: দিনটাকে এত দূরের ভাবা যে তা নিয়ে মাথা ঘামানোর দরকার পড়ে না। তাঁর বাক্যে এ মনোভাব অস্বীকারকারীদেরই। অন্য কারও মনে তা ঢুকে পড়তে পারে কি না, সে প্রশ্ন পাঠকের নিজের, তাঁর দাবি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Ibn Zayd Recited",
          "bn": "ইবন যায়দ যা পড়লেন"
        },
        "p": [
          {
            "en": "At-Tabari's entry on this verse is a single report. Through Yunus and Ibn Wahb he relays that Ibn Zayd said of alladhina yukadhdhibuna bi-yawmi d-din: ahl ash-shirk yukadhdhibuna bi-d-din, the people of shirk deny the din. Ibn Zayd names the deniers by their creed, those who associate partners with Allah. His paraphrase also leaves out the word yawm, day: in his words what they deny is ad-din itself, the word the commentators above gloss as recompense. At-Tabari adds no comment of his own here and no second report.",
            "bn": "এ আয়াতে তাবারীর আলোচনায় আছে কেবল একটি বর্ণনা। ইউনুস ও ইবন ওয়াহবের সূত্রে তিনি জানান, আল্লাযীনা ইউকাযযিবূনা বিইয়াওমিদ্দীন প্রসঙ্গে ইবন যায়দ বলেছেন: আহলুশ শিরকি ইউকাযযিবূনা বিদ্দীন, শিরককারীরা দ্বীনকে মিথ্যা বলে। ইবন যায়দ অস্বীকারকারীদের চেনান তাদের বিশ্বাস দিয়ে: যারা আল্লাহর সঙ্গে শরিক করে। নিজের কথায় তিনি ‘ইয়াওম’, অর্থাৎ দিন শব্দটি বাদ দিয়েছেন। তাঁর ভাষায় তারা অস্বীকার করে খোদ দ্বীনকে, যে শব্দের ব্যাখ্যা ওপরের তাফসীরকারেরা দিয়েছেন প্রতিদান বলে। তাবারী এখানে নিজের কোনো মন্তব্য বা দ্বিতীয় কোনো বর্ণনা যোগ করেননি।"
          },
          {
            "en": "Ibn Zayd then recited a verse in support: wa qala alladhina kafaru hal nadullukum 'ala rajulin yunabbi'ukum, and those who disbelieve say, Shall we point you to a man who will inform you. At-Tabari's text gives the verse to that point and then says, to the end of the verse. It is 34:7, and the reader can open it there for the rest. The pairing is Ibn Zayd's own. He reads the denial in Surah al-Mutaffifin alongside the scornful words that Surah Saba' reports from those who disbelieved.",
            "bn": "এরপর ইবন যায়দ সমর্থনে একটি আয়াত পড়েন: ওয়া কালাল্লাযীনা কাফারূ হাল নাদুল্লুকুম আলা রাজুলিন ইউনাব্বিউকুম, আর কাফিররা বলে, আমরা কি তোমাদের এমন এক লোকের সন্ধান দেব, যে তোমাদের খবর দেয়। তাবারীর পাঠে আয়াতটি এতটুকুই আছে, তারপর লেখা: আয়াতের শেষ পর্যন্ত। আয়াতটি ৩৪:৭। বাকি অংশ পাঠক সেখানে খুলে দেখে নিতে পারেন। দুটিকে মিলিয়ে পড়াটা ইবন যায়দের নিজের। সূরা মুতাফফিফীনের এই অস্বীকারকে তিনি পড়েন সূরা সাবায় উদ্ধৃত কাফিরদের তাচ্ছিল্যভরা কথার পাশে রেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Narration Brought on Woe",
          "bn": "দুর্ভোগ শব্দে আনা এক হাদীস"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to 83:11 itself. Ibn Kathir brings one narration a verse earlier, on the word wayl, woe, in 83:10, from Bahz ibn Hakim through his father and grandfather. At-Tirmidhi records it, number 2315, in these words: Woe to the one who talks about something to make the people laugh, in which he lies. Woe to him! Woe to him! At-Tirmidhi grades it hasan. It belongs to the word woe in the verse before, not to the verse on this page.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই ৮৩:১১ আয়াতের সঙ্গে সরাসরি কোনো হাদীস জোড়েনি। ইবন কাসীর একটি হাদীস আনেন এক আয়াত আগে, ৮৩:১০ আয়াতের ‘ওয়াইল’, অর্থাৎ দুর্ভোগ শব্দের আলোচনায়। বর্ণনাটি বাহয ইবন হাকীমের, তাঁর পিতা ও দাদার সূত্রে। তিরমিযী (হাদীস ২৩১৫) তা বর্ণনা করেছেন এই ভাষায়: নবী ﷺ বলেছেন, দুর্ভোগ সেই ব্যক্তির জন্য, যে মানুষকে হাসানোর জন্য কথা বলে এবং তাতে মিথ্যা বলে। দুর্ভোগ তার জন্য! দুর্ভোগ তার জন্য! তিরমিযী একে হাসান বলেছেন। হাদীসটি আগের আয়াতের দুর্ভোগ শব্দের সঙ্গে যুক্ত, এ পাতার আয়াতের সঙ্গে নয়।"
          },
          {
            "en": "Still, the narration shares a root with this verse. Its verb is yakdhibu, he lies, the plain form of k-dh-b, while the verse uses the doubled form, to call the truth a lie. The two acts are not the same, and nothing in the commentaries makes the joke-teller a denier of the Day. What the narration does show is that the word woe is not kept only for large refusals. The Prophet ﷺ placed it, three times over, on a falsehood told for a laugh, the kind of small lie that is easy to think harmless.",
            "bn": "তবু হাদীসটির সঙ্গে এ আয়াতের ধাতুর মিল আছে। হাদীসের ক্রিয়া ইয়াকযিবু, সে মিথ্যা বলে। এটা ক-য-ব ধাতুর সাধারণ রূপ। আর আয়াতে আছে দ্বিত্ব রূপ, যার মানে সত্যকে মিথ্যা বলা। দুটি কাজ এক নয়। যে লোক হাসানোর জন্য মিথ্যা বলে, তাকে প্রতিদান দিবসের অস্বীকারকারী বলার কোনো কথা তাফসীরগুলোতে নেই। তবে হাদীসটি এটুকু দেখায়, দুর্ভোগ শব্দটা শুধু বড় বড় প্রত্যাখ্যানের জন্য তুলে রাখা নয়। নবী ﷺ তিনবার এ শব্দ বলেছেন হাসির জন্য বলা মিথ্যার উপর, যে ছোট মিথ্যাকে নিরীহ ভাবা খুব সহজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Surah Began",
          "bn": "সূরার শুরুর সঙ্গে মিল"
        },
        "p": [
          {
            "en": "Read in its surah, the verse closes a loop. Surah al-Mutaffifin opens with woe to those who give short measure, who take in full from others and give less when they measure out to them. Verse 83:4 then asks whether such people do not think they will be raised, and 83:5 and 83:6 name the tremendous Day on which mankind will stand before the Lord of the worlds. That opening, and the record of the wicked in 83:7 to 83:9, have their own pages and are not retold here.",
            "bn": "সূরার ভেতরে রেখে পড়লে আয়াতটি একটা বৃত্ত পূর্ণ করে। সূরা মুতাফফিফীন শুরু হয়েছে মাপে কম দেওয়া লোকদের দুর্ভোগের ঘোষণা দিয়ে। তারা অন্যের কাছ থেকে নেওয়ার সময় পুরো নেয়, আর অন্যকে মেপে দেওয়ার সময় কম দেয়। এরপর ৮৩:৪ আয়াত প্রশ্ন করে, এরা কি ভাবে না যে এদের আবার ওঠানো হবে? ৮৩:৫ ও ৮৩:৬ আয়াত সেই মহা দিবসের কথা বলে, যেদিন মানুষ বিশ্বজগতের প্রতিপালকের সামনে দাঁড়াবে। শুরুর এ অংশ আর ৮৩:৭ থেকে ৮৩:৯ আয়াতের পাপীদের আমলনামার আলোচনা নিজ নিজ পাতায় আছে, এখানে আবার বলা হচ্ছে না।"
          },
          {
            "en": "What 83:4 raises as a question, 83:11 states as a description. The opening of the surah begins from a dealing in the marketplace and asks about the belief behind it. This verse begins from the belief and names the people who hold it. Read together, they suggest a simple thing. Whether a person expects the Day of Recompense is not only a matter of creed spoken aloud; it shows in how they weigh and measure for others. That is a reading of the surah's order, not a ruling any commentator here makes.",
            "bn": "৮৩:৪ আয়াত যা প্রশ্ন আকারে তোলে, ৮৩:১১ আয়াত তা বলে বর্ণনা আকারে। সূরার শুরু বাজারের লেনদেন থেকে, তারপর জানতে চায় তার পেছনের বিশ্বাস কী। আর এ আয়াত শুরু করে বিশ্বাস থেকে, তারপর সে বিশ্বাসের লোকদের পরিচয় দেয়। দুটি একসঙ্গে পড়লে একটা সহজ কথা বেরিয়ে আসে। কেউ প্রতিদান দিবসের অপেক্ষা করে কি না, তা শুধু মুখে বলা আকিদার ব্যাপার নয়। অন্যের জন্য সে কেমন করে মাপে আর ওজন করে, তাতেও তা ধরা পড়ে। এটা সূরার বিন্যাস থেকে আমাদের পাঠ, এখানে উল্লেখ করা কোনো তাফসীরকারের রায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Description, Not a Label",
          "bn": "বর্ণনা, তকমা নয়"
        },
        "p": [
          {
            "en": "The verse describes what the text describes: a group on whom woe falls on the Day, identified by their denial of it. It licenses nothing against any living person or community. Ibn Zayd's report names the people of shirk, as his own reading, and the commentators speak of deniers in general terms. None of this turns into a verdict that a reader may pass on a neighbour, a colleague or a people. Who among the living dies denying the Day, and who turns back before death, is not known to anyone but Allah.",
            "bn": "আয়াতটি যা বর্ণনা করে, ঠিক ততটুকুই বলে: একদল লোক, যাদের উপর সেদিন দুর্ভোগ, আর যাদের পরিচয় সেই দিনকে অস্বীকার করা। আজকের কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। ইবন যায়দের বর্ণনায় শিরককারীদের কথা আছে, সেটা তাঁর নিজের পাঠ। তাফসীরকারেরা অস্বীকারকারীদের কথা বলেন সাধারণভাবে। এর কোনোটাই এমন রায় নয়, যা কোনো পাঠক তার প্রতিবেশী, সহকর্মী বা কোনো জাতির উপর চাপিয়ে দিতে পারে। জীবিতদের মধ্যে কে সে দিনকে অস্বীকার করেই মারা যাবে, আর কে মৃত্যুর আগে ফিরে আসবে, তা আল্লাহ ছাড়া কেউ জানে না।"
          },
          {
            "en": "The use the verse leaves to a reader is a mirror, not a list. Its verb is in the present, and its object is a day that has not yet come. The question it puts is whether that day is near in my own reckoning or kept far off. The commentators read the deniers as people who do not believe the Day will happen. A believer who does believe it may still ask whether the weights they use, the words they speak and the promises they keep would look any different if the Day were tomorrow.",
            "bn": "পাঠকের জন্য আয়াতটির কাজ আয়না হওয়া, তালিকা হওয়া নয়। এর ক্রিয়া বর্তমান কালের, আর লক্ষ্য এমন এক দিন, যা এখনো আসেনি। আয়াত যে প্রশ্ন রাখে তা হলো, আমার নিজের হিসাবে সে দিন কাছে, নাকি দূরে সরিয়ে রাখা? তাফসীরকারেরা অস্বীকারকারী বলতে বোঝেন তাদের, যারা দিনটি ঘটবে বলে বিশ্বাসই করে না। যে মুমিন বিশ্বাস করে, সে-ও নিজেকে জিজ্ঞেস করতে পারে: দিনটি যদি কালই হতো, আমার দাঁড়িপাল্লা, আমার মুখের কথা আর আমার দেওয়া প্রতিশ্রুতি কি অন্যরকম হতো?"
          }
        ]
      }
    ]
  },
  "83:14": {
    "sections": [
      {
        "h": {
          "en": "The Charge It Answers",
          "bn": "যে অভিযোগের জবাব"
        },
        "p": [
          {
            "en": "Surah al-Mutaffifin opens on those who short the measure, and 83:4 asks whether such people do not think they will be raised. 83:7 then places the record of the wicked in sijjin. The lines just before our verse name the deniers: woe that Day to those who deny the Day of Recompense, and none denies it except every sinful transgressor (83:10 to 83:12). Then 83:13 quotes what such a man says when the verses are recited to him: legends of the former peoples. Our verse is the reply to that sentence.",
            "bn": "সূরা মুতাফফিফীন শুরু হয়েছে মাপে কম দেওয়া লোকদের কথা দিয়ে। ৮৩:৪ প্রশ্ন তোলে, এরা কি ভাবে না যে এদের আবার ওঠানো হবে? ৮৩:৭ জানায়, পাপাচারীদের আমলনামা থাকে সিজ্জীনে। আমাদের আয়াতের ঠিক আগের আয়াতগুলো অস্বীকারকারীদের পরিচয় দেয়: সেদিন দুর্ভোগ তাদের, যারা কর্মফল দিবসকে মিথ্যা বলে, আর প্রত্যেক সীমালঙ্ঘনকারী পাপী ছাড়া কেউ তা মিথ্যা বলে না (৮৩:১০ থেকে ৮৩:১২)। তারপর ৮৩:১৩ তুলে ধরে, তার সামনে আয়াত পড়া হলে সে কী বলে: এ তো আগের লোকদের উপকথা। আমাদের আয়াত সেই কথারই জবাব।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, describes the man of 83:12 as transgressive in his deeds, doing what is forbidden and exceeding the limits in what is permitted, and sinful in his speech: he lies when he speaks, breaks his promises and is abusive when he argues. On 83:13 he says that whenever this man hears the words of Allah from the Messenger he denies them, thinks ill of them and takes them for a collection gathered from the books of the ancients. He sets beside it 16:24 and 25:5, where the same phrase is put in the deniers' mouths. The Muyassar renders it as falsehoods of the ancients.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ৮৩:১২-এর লোকটির ছবি এমন: কাজে সে সীমালঙ্ঘনকারী, হারাম করে আর হালালের বেলাতেও সীমা ছাড়ায়। কথায় সে পাপী: কথা বললে মিথ্যা বলে, ওয়াদা করলে ভাঙে, তর্কে নামলে গালাগাল করে। ৮৩:১৩ প্রসঙ্গে তিনি বলেন, রাসূলের মুখে আল্লাহর কালাম শুনলেই সে তা অস্বীকার করে, তা নিয়ে খারাপ ধারণা পোষে, আর ভাবে এ আগের লোকদের বইপত্র থেকে জোগাড় করা কিছু কথা। পাশে তিনি রাখেন ১৬:২৪ ও ২৫:৫, যেখানে অস্বীকারকারীদের মুখে ঠিক এই কথাটাই আছে। মুয়াসসার শব্দটার অর্থ করেছে: আগের লোকদের বানোয়াট কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Kalla, Bal, and a Pause",
          "bn": "কাল্লা, বাল আর এক থামা"
        },
        "p": [
          {
            "en": "Kalla opens the reply. Al-Qurtubi calls it a word of rebuff and restraint, meaning: it is not legends of the ancients. At-Tabari reads it as Allah belying them in what they said: kalla, it is not so. Ibn Kathir spells out the other half of the denial: the matter is not as they claim; rather, it is the speech of Allah, His revelation sent down to His Messenger ﷺ. The Muyassar says the same in nearly the same words, and Ma'arif al-Qur'an names kalla a particle of repelling, used here to push back the claim that the Qur'an is old tales.",
            "bn": "জবাব শুরু হয় কাল্লা দিয়ে। কুরতুবী বলেন, এ শব্দে আছে ধমক আর বাধা, অর্থাৎ এ আগের লোকদের উপকথা নয়। তাবারীর ব্যাখ্যায় আল্লাহ তাদের কথাকে মিথ্যা সাব্যস্ত করছেন: কাল্লা, ব্যাপারটা মোটেই তেমন নয়। অস্বীকারের বাকি অর্ধেকটা খুলে বলেন ইবন কাসীর। ব্যাপারটা তাদের দাবির মতো নয়, বরং এ আল্লাহর কালাম, তাঁর রাসূল ﷺ-এর উপর নাজিল করা তাঁর ওহী। মুয়াসসারও প্রায় একই শব্দে একই কথা বলে। মাআরিফুল কুরআন কাল্লাকে বলে প্রতিহত করার অব্যয়, যা এখানে কুরআনকে পুরোনো কাহিনি বলার দাবিটা ঠেলে সরিয়ে দেয়।"
          },
          {
            "en": "Two other readings of the word are recorded, and they do not match the first. Al-Qurtubi reports from al-Hasan that kalla here means truly: truly, a covering has settled over their hearts. Al-Baghawi reports from Muqatil that kalla means they will not believe, after which the verse starts afresh with bal. On the first view kalla denies the deniers' sentence; on al-Hasan's it affirms what comes next; on Muqatil's it is a verdict on the deniers themselves. The commentators set these side by side without settling them, and this article leaves them as they stand.",
            "bn": "শব্দটার আরও দুটি ব্যাখ্যা বর্ণিত আছে, আর সেগুলো প্রথমটার সঙ্গে মেলে না। কুরতুবী হাসান থেকে বর্ণনা করেন, এখানে কাল্লা মানে সত্যিই: সত্যিই তাদের অন্তরে আবরণ জমে গেছে। বাগাভী মুকাতিল থেকে বর্ণনা করেন, কাল্লা মানে তারা ঈমান আনবে না। তারপর বাল দিয়ে আয়াতটা নতুন করে শুরু হয়। প্রথম মতে কাল্লা অস্বীকারকারীদের কথাটাকে নাকচ করে। হাসানের মতে তা পরের কথাটাকে জোর দিয়ে সত্য বলে। মুকাতিলের মতে তা অস্বীকারকারীদের নিজেদের সম্পর্কেই এক রায়। তাফসীরকারেরা মতগুলো পাশাপাশি রেখেছেন, মীমাংসা করেননি। এ লেখাও সেগুলো যেমন আছে তেমনই রাখছে।"
          },
          {
            "en": "Then bal, rather: the claim is set aside and the real cause takes its place. Al-Qurtubi adds a note on recitation. Hafs, he says, stops on bal and then begins rana, a stop which in his words makes the lam distinct, and is not made for the sake of a pause. The Arabic text printed here carries a small sign above bal at that point. None of the commentators fetched here explains the printed sign itself, so the explanation is left where al-Qurtubi leaves it: a stop on bal, so that its lam is heard before rana begins.",
            "bn": "তারপর বাল, অর্থাৎ বরং: দাবিটা সরিয়ে দিয়ে আসল কারণটা সামনে আনা হয়। তিলাওয়াত নিয়ে কুরতুবী একটা কথা যোগ করেন। তাঁর ভাষ্যে, হাফস বাল-এ থামেন, তারপর রানা থেকে শুরু করেন। তাঁর ভাষায় এই থামা লাম অক্ষরটাকে স্পষ্ট করার জন্য, নিছক বিরতির জন্য নয়। এখানে ছাপা আরবি পাঠে ঠিক সেখানে বাল-এর উপর ছোট একটা চিহ্ন আছে। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ছাপা চিহ্নটার ব্যাখ্যা দেয়নি। তাই ব্যাখ্যাটা থাকছে কুরতুবী যেখানে রেখেছেন সেখানেই: বাল-এ থামা, যাতে রানা শুরুর আগে তার লাম শোনা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Overpowered Before Covered",
          "bn": "ঢাকার আগে কাবু করা"
        },
        "p": [
          {
            "en": "Al-Baghawi gives the root sense plainly: the origin of rayn is overpowering. Arabs say the wine rana over his mind when it overcame him and he was drunk. The verse therefore means, he says, that sins overcame their hearts and surrounded them. At-Tabari uses the same picture: rana means that sins overcame their hearts, flooded them and encircled them until they covered them. He quotes a line of Abu Zubayd al-Ta'i about a man overcome by wine, explaining that he was drunk and would not come to his senses.",
            "bn": "শব্দের মূল অর্থ বাগাভী সোজাসুজি বলে দেন: রাইন-এর গোড়ার মানে কাবু করে ফেলা। আরবরা বলে, মদ তার বুদ্ধির উপর রানা করেছে, অর্থাৎ মদ তাকে কাবু করেছে আর সে মাতাল হয়ে গেছে। তাই তাঁর মতে আয়াতের অর্থ: গুনাহ তাদের অন্তরকে কাবু করে চারদিক থেকে ঘিরে ফেলেছে। তাবারীও একই ছবি আঁকেন। রানা মানে, গুনাহ তাদের অন্তরকে পরাস্ত করেছে, ডুবিয়ে দিয়েছে, ঘিরে ধরেছে, শেষে ঢেকে ফেলেছে। মদে কাবু এক লোককে নিয়ে তিনি আবু যুবাইদ তাঈর একটি পঙ্‌ক্তি উদ্ধৃত করেন। ব্যাখ্যায় বলেন, লোকটি মাতাল, তার আর হুঁশ ফেরে না।"
          },
          {
            "en": "Al-Qurtubi gathers the philologists. Abu 'Ubayda glosses the verse as overcame. Abu 'Ubayd says that whatever overpowers you and rises above you has rana over you, and drowsiness is said to rana over a man when it covers him. 'Umar (RA) said of al-Usayfi' of Juhayna, who kept taking on debt, that he had become rina bihi: his debts had overwhelmed him. Abu Zayd says the word is used of a man who falls into something he cannot get out of and has no strength to face.",
            "bn": "কুরতুবী ভাষাবিদদের কথা এক জায়গায় জড়ো করেন। আবু উবায়দা আয়াতটির অর্থ করেন: কাবু করেছে। আবু উবায়দ বলেন, যা কিছু আপনাকে পরাস্ত করে আপনার উপরে চড়ে বসে, তা-ই আপনার উপর রানা করেছে। ঘুম যখন কাউকে ঢেকে ফেলে, তখনও বলা হয় ঘুম তার উপর রানা করেছে। জুহাইনার উসাইফি ধারের পর ধার নিত। উমর (রাঃ) তার সম্পর্কে বলেছিলেন, সে রীনা বিহী হয়ে গেছে, অর্থাৎ দেনা তাকে ডুবিয়ে দিয়েছে। আবু যায়দ বলেন, কেউ এমন কিছুতে পড়লে, যা থেকে বেরোনোর পথ নেই আর যার মোকাবিলার শক্তিও নেই, তখন শব্দটা ব্যবহার হয়।"
          },
          {
            "en": "Al-Qurtubi then cites al-Zajjaj, who brings the word closer to a surface: rayn is like rust that covers the heart, like a thin cloud. He also records two ways of reciting it. Hamza, al-Kisa'i, al-A'mash, Abu Bakr and al-Mufaddal read rana with imala, the vowel leaning towards e, because the alif in the middle of the verb comes from a ya'. Those who keep the open a follow the base pattern of verbs like kala and ba'a, which, he says, Abu 'Ubayd and Abu Hatim preferred.",
            "bn": "এরপর কুরতুবী যাজ্জাজের কথা আনেন, যিনি শব্দটাকে কোনো কিছুর উপরিভাগের ছবির কাছে নিয়ে আসেন: রাইন হলো মরিচার মতো, যা পাতলা মেঘের মতো অন্তরকে ঢেকে দেয়। শব্দটা পড়ার দুটি ধরনও কুরতুবী উল্লেখ করেন। হামযা, কিসাঈ, আমাশ, আবু বকর ও মুফাদ্দাল রানা পড়েন ইমালা করে, অর্থাৎ আ-ধ্বনিকে এ-এর দিকে হেলিয়ে। কারণ ক্রিয়াটির মাঝের আলিফ এসেছে ইয়া থেকে। যাঁরা খোলা আ রাখেন, তাঁরা কালা, বাআ জাতীয় ক্রিয়ার মূল গঠন অনুসরণ করেন। কুরতুবী জানান, আবু উবায়দ ও আবু হাতিম এটাই পছন্দ করতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rust, Seal and Lock",
          "bn": "মরিচা, মোহর আর তালা"
        },
        "p": [
          {
            "en": "Was the covering a seal? Ibn 'Abbas (RA) is reported both ways. At-Tabari has him, by two chains, saying it means sealed: what they earned set a seal upon their hearts. Al-Baghawi likewise reports him: it sealed them. Al-Qurtubi cites through al-Tha'labi that Ibn 'Abbas said it covered them over, and adds that this is the sound report from him, God willing. The two glosses are close, but al-Qurtubi plainly prefers one transmission, and the difference is kept here as he gives it.",
            "bn": "আবরণটা কি মোহর? ইবন আব্বাস (রাঃ) থেকে দুই রকম বর্ণনাই আছে। তাবারী দুটি সূত্রে তাঁর কথা আনেন: এর মানে মোহর মেরে দেওয়া, তাদের কামাই তাদের অন্তরে মোহর মেরে দিয়েছে। বাগাভীও তাঁর থেকে একই কথা আনেন: মোহর মেরে দিয়েছে। আর কুরতুবী সা'লাবীর সূত্রে উল্লেখ করেন, ইবন আব্বাস বলেছেন: ঢেকে দিয়েছে। সঙ্গে যোগ করেন, ইনশাআল্লাহ তাঁর থেকে এটাই সঠিক বর্ণনা। দুই অর্থ কাছাকাছি, তবু কুরতুবী স্পষ্টতই একটি বর্ণনাকে অগ্রাধিকার দেন। পার্থক্যটা এখানে তিনি যেভাবে দিয়েছেন সেভাবেই রাখা হলো।"
          },
          {
            "en": "Abu Mu'adh the grammarian, quoted by al-Qurtubi, draws the words apart. Rayn is the heart blackening from sins; tab', sealing, is a seal set upon the heart and is more severe than rayn; and locking is more severe than sealing. Ibn Kathir offers a different ladder, ordered by who is touched rather than by depth: rayn comes over the hearts of the disbelievers, ghaym over the righteous, and ghayn over those brought near. Al-Zajjaj, in al-Qurtubi, glosses ghayn as rayn's like: a heart that is covered.",
            "bn": "কুরতুবীর উদ্ধৃতিতে ব্যাকরণবিদ আবু মুআয শব্দগুলোকে আলাদা করে দেখান। রাইন মানে গুনাহের কারণে অন্তর কালো হয়ে যাওয়া। তাব মানে অন্তরে মোহর মেরে দেওয়া, যা রাইনের চেয়ে কঠিন। আর তালা মেরে দেওয়া মোহরের চেয়েও কঠিন। ইবন কাসীর আরেকটা ক্রম দেন, গভীরতা দিয়ে নয়, কার উপর পড়ে তা দিয়ে। রাইন পড়ে কাফিরদের অন্তরে, গাইম নেককারদের অন্তরে, আর গাইন আল্লাহর নৈকট্যপ্রাপ্তদের অন্তরে। কুরতুবীর উদ্ধৃতিতে যাজ্জাজ বলেন, গাইনও রাইনের মতো, অর্থাৎ অন্তর ঢাকা পড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Black Spot",
          "bn": "কালো দাগ"
        },
        "p": [
          {
            "en": "Most of the commentaries fetched for this verse attach one report to it. At-Tirmidhi (3334) relates from Abu Hurayrah (RA) that the Messenger of Allah ﷺ said: \"Verily, when the slave (of Allah) commits a sin, a black spot appears on his heart. When he refrains from it, seeks forgiveness and repents, his heart is polished clean. But if he returns, it increases until it covers his entire heart. And that is the 'Ran' which Allah mentioned: 'Nay, but on their hearts is the Ran which they used to earn.'\" At-Tirmidhi said: this hadith is hasan sahih.",
            "bn": "এ আয়াতের জন্য যত তাফসীর দেখা হয়েছে, তার বেশিরভাগই একটি হাদীস এর সঙ্গে জুড়ে দেয়। তিরমিযী (৩৩৩৪) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: “বান্দা যখন কোনো গুনাহ করে, তার অন্তরে একটি কালো দাগ পড়ে। যখন সে তা ছেড়ে দেয়, ইস্তিগফার করে আর তওবা করে, তখন তার অন্তর ঘষে পরিষ্কার করে দেওয়া হয়। আর যদি সে আবার করে, দাগ বাড়তে থাকে, শেষে তা তার পুরো অন্তর ঢেকে ফেলে। এটাই সেই রান, যার কথা আল্লাহ বলেছেন: ‘কক্ষনো না, বরং তাদের কৃতকর্মই তাদের অন্তরে মরিচা ধরিয়েছে।’” তিরমিযী বলেছেন: হাদীসটি হাসান সহীহ।"
          },
          {
            "en": "At-Tabari gives it by several chains, all running through Ibn 'Ajlan and al-Qa'qa' ibn Hakim to Abu Hurayrah, and al-Baghawi adds his own chain. Ibn Kathir names at-Tirmidhi, an-Nasa'i, Ibn Majah and Ahmad, and Ma'arif al-Qur'an a longer list. The wordings differ a little: Ibn Majah's (4244) and Ahmad's open with the believer rather than the servant. In at-Tirmidhi's wording the polishing follows three acts, refraining, seeking forgiveness and repenting, while some chains in at-Tabari name repentance alone.",
            "bn": "তাবারী হাদীসটি কয়েকটি সনদে আনেন। সবগুলোই ইবন আজলান ও কা'কা ইবন হাকীম হয়ে আবু হুরায়রা পর্যন্ত পৌঁছেছে। বাগাভী নিজের সনদে বর্ণনা করেন। ইবন কাসীর নাম নেন তিরমিযী, নাসাঈ, ইবন মাজাহ ও আহমাদের, আর মাআরিফুল কুরআন দেয় আরও লম্বা তালিকা। শব্দে সামান্য তফাত আছে। ইবন মাজাহ (৪২৪৪) ও আহমাদের বর্ণনা শুরু হয় বান্দা দিয়ে নয়, মুমিন দিয়ে। তিরমিযীর বর্ণনায় অন্তর পরিষ্কার হয় তিনটি কাজের পরে: গুনাহ ছেড়ে দেওয়া, ইস্তিগফার আর তওবা। তাবারীর কয়েকটি সনদে আছে শুধু তওবার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Sin Laid on Sin",
          "bn": "গুনাহের উপর গুনাহ"
        },
        "p": [
          {
            "en": "The early commentators read the verse as a process. At-Tabari reports al-Hasan: sin upon sin until the heart goes blind and dies. Qatada swears to it: by Allah, sin upon sin, sin upon sin, until his heart died and turned black. Mujahid says the servant commits sins and they surround the heart, then rise until they cover it; by another chain, sins spread over his heart until they flooded it. Ibn Zayd says their sins overcame their hearts, so that no good reaches the heart alongside them.",
            "bn": "প্রথম যুগের তাফসীরকারেরা আয়াতটাকে পড়েছেন ধাপে ধাপে ঘটা এক ব্যাপার হিসেবে। তাবারী হাসান থেকে আনেন: গুনাহের উপর গুনাহ, শেষে অন্তর অন্ধ হয়ে মরে যায়। কাতাদা কসম খেয়ে বলেন: আল্লাহর কসম, গুনাহের উপর গুনাহ, আবার গুনাহের উপর গুনাহ, শেষে তার অন্তর মরে কালো হয়ে গেছে। মুজাহিদ বলেন, বান্দা গুনাহ করে, গুনাহ অন্তরকে ঘিরে ধরে, তারপর উঁচু হতে হতে অন্তরকে ঢেকে ফেলে। আরেক সনদে তাঁর কথা: গুনাহ অন্তরে ছড়িয়ে পড়ে তাকে ডুবিয়ে দেয়। ইবন যায়দ বলেন, গুনাহ তাদের অন্তরকে কাবু করেছে, তাই গুনাহের সঙ্গে কোনো কল্যাণ আর সেখানে পৌঁছায় না।"
          },
          {
            "en": "Mujahid also showed it with his hand. Al-A'mash reports that Mujahid held up his palm: they used to see the heart as like this. When the servant sins, a finger closes, beginning with the little finger, and with each sin another closes until all are closed; then a seal is set upon it. \"They used to consider that to be the rayn.\" Al-Qurtubi notes the same image from Hudhayfah (RA), and gives Bakr ibn 'Abdullah's version: the first sin is like the prick of a needle, but when sins multiply the heart becomes like a sieve, holding no good and keeping nothing sound.",
            "bn": "মুজাহিদ ব্যাপারটা হাত দিয়েও দেখিয়েছেন। আমাশ বর্ণনা করেন, মুজাহিদ হাতের তালু তুলে বললেন: তাঁরা অন্তরকে এমনই মনে করতেন। বান্দা গুনাহ করলে একটা আঙুল গুটিয়ে যায়, প্রথমে কড়ে আঙুল। প্রতিটি গুনাহে আরেকটা আঙুল গুটায়, শেষে সব আঙুল গুটিয়ে যায়, তারপর তাতে মোহর পড়ে। “তাঁরা মনে করতেন, এটাই রাইন।” কুরতুবী জানান, হুযায়ফা (রাঃ) থেকেও হুবহু এই ছবিই বর্ণিত। বকর ইবন আবদুল্লাহর কথাও তিনি আনেন: প্রথম গুনাহ সুঁইয়ের খোঁচার মতো। কিন্তু গুনাহ বাড়তে থাকলে অন্তর হয়ে যায় চালুনির মতো, কোনো ভালো কথা ধরে রাখে না, কোনো সংশোধন সেখানে টেকে না।"
          },
          {
            "en": "'Ata', in at-Tabari, says what such a heart loses: the sins covered their hearts and dragged them down, so they feel no alarm and hold back from nothing. Mujahid links the verse to 2:81: whoever earns an evil deed and is surrounded by his sin, those are the companions of the Fire. Both verses turn on earning. Here the thing that covered their hearts is named in the verse itself as ma kanu yaksibun, what they used to earn.",
            "bn": "অমন অন্তর কী হারায়, তাবারীর বর্ণনায় আতা তা বলে দেন: গুনাহ তাদের অন্তর ঢেকে ফেলে নিচে টেনে নিয়েছে, তাই তারা ভয়ও পায় না, কিছু থেকে বিরতও থাকে না। মুজাহিদ আয়াতটিকে মিলিয়ে দেন ২:৮১-এর সঙ্গে: যে মন্দ কামাই করে আর তার গুনাহ তাকে ঘিরে ফেলে, তারাই জাহান্নামের অধিবাসী। দুই আয়াতেরই কেন্দ্রে আছে কামাই। এখানে তাদের অন্তর যা ঢেকেছে, আয়াত নিজেই তার নাম বলে দিয়েছে: মা কানূ ইয়াকসিবূন, যা তারা কামাই করত।"
          }
        ]
      },
      {
        "h": {
          "en": "Veiled Now, Veiled Then",
          "bn": "এখানে আড়াল, সেখানেও আড়াল"
        },
        "p": [
          {
            "en": "83:15 follows: no indeed, from their Lord that Day they will be veiled. At-Tabari records a real disagreement. Qatada read it as veiled from His honour: He will not look at them nor purify them, and theirs is a painful punishment. Ibn Abi Mulayka named those meant: whoever reminds people of his favours, the arrogant, and whoever takes people's wealth by a false oath. Al-Hasan read it as veiled from seeing Him: the veil is lifted and the believers look at Him every morning and evening.",
            "bn": "এরপর আসে ৮৩:১৫: কক্ষনো না, সেদিন তারা তাদের রব থেকে আড়ালে থাকবে। তাবারী এখানে সত্যিকারের এক মতভেদ তুলে ধরেন। কাতাদার মতে আড়াল মানে তাঁর সম্মান থেকে বঞ্চিত হওয়া: তিনি তাদের দিকে তাকাবেন না, তাদের পবিত্র করবেন না, আর তাদের জন্য আছে যন্ত্রণাদায়ক শাস্তি। ইবন আবী মুলায়কা জানান এরা কারা: যে উপকার করে খোঁটা দেয়, যে অহংকারী, আর যে মিথ্যা কসম খেয়ে মানুষের সম্পদ কেড়ে নেয়। হাসানের মতে আড়াল মানে তাঁকে দেখা থেকে বঞ্চিত হওয়া: পর্দা সরানো হবে আর মুমিনরা প্রতিদিন সকাল-সন্ধ্যা তাঁর দিকে তাকাবে।"
          },
          {
            "en": "At-Tabari concludes that the statement is general, and nothing in the verse, nor any report from the Messenger ﷺ that stands as proof, restricts it, so they are veiled both from seeing Him and from His honour. The Muyassar says from the seeing of their Lord, and adds that the verse indicates the believers' seeing of their Lord in Paradise. Ibn Kathir quotes ash-Shafi'i: in this verse is a proof that the believers will see Him, the Mighty and Sublime, on that Day. 83:16 and 83:17 then send them into Hell, told: this is what you used to deny. Ibn Kathir: it is said to scold, rebuke and humiliate them.",
            "bn": "তাবারীর নিজের সিদ্ধান্ত: কথাটা ব্যাপক। আয়াতের ভেতরে কোনো ইঙ্গিত নেই, রাসূল ﷺ থেকে দলিল হওয়ার মতো কোনো বর্ণনাও নেই, যা একে কোনো এক অর্থে সীমিত করে। তাই তারা তাঁকে দেখা থেকেও আড়ালে, তাঁর সম্মান থেকেও আড়ালে। মুয়াসসার বলে, তারা রবকে দেখা থেকে আড়ালে থাকবে, আর যোগ করে, এ আয়াতে প্রমাণ আছে যে মুমিনরা জান্নাতে তাদের রবকে দেখবে। ইবন কাসীর শাফিঈর কথা উদ্ধৃত করেন: এ আয়াতে প্রমাণ আছে যে মুমিনরা সেদিন মহান পরাক্রমশালী আল্লাহকে দেখবে। তারপর ৮৩:১৬ ও ৮৩:১৭ তাদের জাহান্নামে পাঠায় এই কথা শুনিয়ে: এটাই সেটা, যা তোমরা মিথ্যা বলতে। ইবন কাসীর বলেন, কথাটা বলা হবে ধমক, তিরস্কার আর অপমান করার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Polish Before It Settles",
          "bn": "দাগ বসার আগেই ঘষা"
        },
        "p": [
          {
            "en": "The deniers of this passage are a condemned group, and the verse describes exactly them: those who heard the verses recited and called them legends of the ancients. It licenses nothing against any living person or community, and gives nobody a way to read another's heart. As-Sa'di draws the contrast: whoever is fair and seeks the plain truth does not deny the Day of Recompense, because Allah has set up for him proofs that make it certainty, like the sun to the eyes; unlike the man whose earning has rusted over his heart and whose disobedience has covered it.",
            "bn": "এ অংশের অস্বীকারকারীরা এক নিন্দিত দল, আর আয়াত ঠিক তাদেরই বর্ণনা দেয়: যারা আয়াত পড়া শুনে বলেছিল, এ আগের লোকদের উপকথা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অন্যের অন্তরের ভেতরটা পড়ে ফেলার কোনো উপায়ও কাউকে দেয় না। সা'দী তফাতটা দেখান। যে ইনসাফ করে আর স্পষ্ট সত্য খোঁজে, সে কর্মফল দিবসকে মিথ্যা বলে না। কারণ আল্লাহ তার সামনে এমন সব প্রমাণ দাঁড় করিয়েছেন, যা তাকে পাকা ইয়াকীনে পৌঁছে দেয়, চোখের সামনে সূর্যের মতো। উল্টো দিকে সেই লোক, যার কামাই তার অন্তরে মরিচা ধরিয়েছে আর নাফরমানি তা ঢেকে দিয়েছে।"
          },
          {
            "en": "The surah answers the deniers' side with the other: 83:18 to 83:21 keep the record of the righteous in 'illiyyun, witnessed by those brought near; 83:25 promises them a pure, sealed drink; and 83:34 has the believers laughing on that Day at the disbelievers who once laughed at them. The hadith shows the way back while the spot is still a spot: refrain, seek forgiveness, repent. A line of poetry quoted by al-Qurtubi says it briefly: how many a sin has covered a sinner's heart, and he repented of the sin that covered it, and the heart came clear.",
            "bn": "অস্বীকারকারীদের পাশে সূরাটি অন্য দিকটাও রেখে দেয়। ৮৩:১৮ থেকে ৮৩:২১ জানায়, নেককারদের আমলনামা থাকে ইল্লিয়্যীনে, আল্লাহর নৈকট্যপ্রাপ্তরা তা প্রত্যক্ষ করে। ৮৩:২৫ তাদের জন্য খাঁটি, মোহর করা পানীয়ের ওয়াদা দেয়। আর ৮৩:৩৪ বলে, সেদিন মুমিনরা হাসবে সেই কাফিরদের দেখে, যারা একসময় তাদের নিয়ে হাসত। দাগ যতক্ষণ শুধু দাগ, ততক্ষণ ফেরার পথ হাদীসটি দেখিয়ে দেয়: গুনাহ ছাড়ুন, ইস্তিগফার করুন, তওবা করুন। কুরতুবীর উদ্ধৃত এক পঙ্‌ক্তি কথাটা অল্পে বলে দেয়: কত গুনাহ কত পাপীর অন্তর ঢেকে দিয়েছে, তারপর সে সেই গুনাহ থেকে তওবা করেছে, আর অন্তর আবার পরিষ্কার হয়ে গেছে।"
          }
        ]
      }
    ]
  },
  "83:17": {
    "sections": [
      {
        "h": {
          "en": "Told After the Burning",
          "bn": "আগুনে ঢোকার পরের কথা"
        },
        "p": [
          {
            "en": "Thumma yuqalu hadha alladhi kuntum bihi tukadhdhibun: then it will be said, this is what you used to deny. Seven Arabic words close the passage on the deniers that opened with the woe of 83:10. By now it has said what they deny (83:11), what has covered their hearts (83:14), that they will be veiled from their Lord (83:15) and that they will burn in Hellfire (83:16). This last verse adds no further act. It adds a sentence spoken to them, and then 83:18 turns to the record of the righteous.",
            "bn": "সুম্মা ইউকালু হাযাল্লাযী কুনতুম বিহী তুকাযযিবূন: তারপর বলা হবে, এটাই তো তোমরা অস্বীকার করতে। ৮৩:১০ আয়াতের দুর্ভোগের ঘোষণা দিয়ে অস্বীকারকারীদের যে প্রসঙ্গ শুরু হয়েছিল, আরবি সাতটি শব্দে তা এখানে শেষ হয়। এর মধ্যে বলা হয়ে গেছে তারা কী অস্বীকার করে (৮৩:১১), কী তাদের অন্তর ঢেকে ফেলেছে (৮৩:১৪), তারা রবের কাছ থেকে আড়ালে থাকবে (৮৩:১৫), আর জাহান্নামে পুড়বে (৮৩:১৬)। শেষ আয়াতে নতুন কোনো কাজের কথা নেই, আছে তাদের শোনানো একটি বাক্য। এরপর ৮৩:১৮ চলে যায় সৎলোকদের আমলনামার কথায়।"
          },
          {
            "en": "Ar-Razi sets the steps in order. They are kept back in the open ground of the Resurrection, then they are ordered to the Fire, and once they have entered it they are rebuked for denying the raising and the recompense. He completes the rebuke himself: now you have seen it with your own eyes, so taste it. At-Tabari ends his paraphrase in nearly the same place: so taste it now, for you have burned in it. On both readings the words come after the entry, when nothing is left to warn about.",
            "bn": "রাযী ধাপগুলো পরপর সাজিয়ে দেন। প্রথমে কিয়ামতের ময়দানে তারা আড়ালে পড়ে যায়, তারপর তাদের আগুনে নেওয়ার হুকুম হয়। আগুনে ঢোকার পর পুনরুত্থান আর প্রতিদান অস্বীকার করার জন্য তাদের ধমক দেওয়া হয়। ধমকের বাকিটুকু তিনি নিজেই পুরো করেন: এখন তো নিজের চোখে দেখলে, অতএব এর স্বাদ নাও। তাবারীর ব্যাখ্যাও প্রায় একই জায়গায় গিয়ে থামে: এখন এর স্বাদ নাও, তোমরা তো এতে পুড়েছ। দুজনের কাছেই কথাটা আসে আগুনে ঢোকার পরে, যখন সাবধান করার মতো আর কিছু বাকি নেই।"
          },
          {
            "en": "The wording also turns to face them. From 83:11 to 83:16 the deniers are spoken about: they deny, their hearts, they will be veiled. Inside the quoted sentence they are spoken to, kuntum, you used to. This is an observation on the text, not a point the commentators make. How the present habit of 83:11 becomes a past habit here is already noted in the reflection on that verse.",
            "bn": "কথার মুখও এখানে তাদের দিকে ঘুরে যায়। ৮৩:১১ থেকে ৮৩:১৬ পর্যন্ত কথা চলেছে তাদের সম্পর্কে: তারা অস্বীকার করে, তাদের অন্তর, তারা আড়ালে থাকবে। আর উদ্ধৃত বাক্যটির ভেতরে কথা বলা হচ্ছে সরাসরি তাদের সঙ্গে: কুনতুম, তোমরা করতে। এটি আয়াতের ভাষা দেখে বলা, তাফসীরকারেরা কথাটা তোলেননি। ৮৩:১১ আয়াতের বর্তমান অভ্যাস কীভাবে এখানে এসে অতীত হয়ে যায়, তা ওই আয়াতের আলোচনাতেই বলা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Speaker Left Unnamed",
          "bn": "বক্তার নাম বলা হয়নি"
        },
        "p": [
          {
            "en": "Who says it? Yuqalu is passive, it will be said, and the verse gives no name. Most of the commentators who supply a name agree. Al-Qurtubi, al-Baghawi, Ibn al-Jawzi, Abu Hayyan and Tantawi all say that the keepers of Hell speak these words. Al-Alusi leaves two possibilities open: the keepers, or the people of Paradise. At-Tabari, Ibn Kathir, as-Sa'di and al-Muyassar keep the passive and write only that it is said to them.",
            "bn": "কথাটা কে বলবে? ইউকালু মানে বলা হবে, বক্তার নাম আয়াতে নেই। যাঁরা নাম জুড়েছেন, তাঁদের বেশির ভাগ একমত। কুরতুবী, বাগাভী, ইবনুল জাওযী, আবু হাইয়ান ও তানতাবী সবাই বলেন, কথাটা বলবে জাহান্নামের রক্ষীরা। আলূসী দুটি সম্ভাবনা খোলা রাখেন: হয় রক্ষীরা, নয়তো জান্নাতবাসীরা। তাবারী, ইবন কাসীর, সা'দী ও মুয়াসসার শব্দটিকে যেমন আছে তেমনই রাখেন। তাঁরা শুধু লেখেন, তাদের বলা হবে।"
          },
          {
            "en": "Ibn 'Ashur asks why the name is missing, and answers that knowing the speaker is not the purpose; the thing said is. He then offers another possibility. The sentence may point to the reply of Malik, the keeper of Hell, in 43:77 and 43:78. There they beg him to let their Lord put an end to them, and hear that they will remain, and that the truth was brought to them but most of them disliked it. On this reading their plea is folded away here and only the answer is kept. The reflection on 43:78 discusses whose words those are.",
            "bn": "নামটা নেই কেন, ইবন আশূর সে প্রশ্ন তোলেন। তাঁর জবাব: বক্তাকে চেনানো এখানে উদ্দেশ্য নয়, উদ্দেশ্য হলো যা বলা হচ্ছে। এরপর তিনি আরেকটি সম্ভাবনার কথা বলেন। বাক্যটি হয়তো ইশারা করছে জাহান্নামের রক্ষী মালিকের জবাবের দিকে, যা আছে ৪৩:৭৭ ও ৪৩:৭৮ আয়াতে। সেখানে তারা মিনতি করে, রব যেন তাদের শেষ করে দেন। জবাবে শোনে, তারা এখানেই থাকবে; সত্য তাদের কাছে আনা হয়েছিল, কিন্তু তাদের বেশির ভাগ তা অপছন্দ করত। এ ব্যাখ্যায় তাদের মিনতিটুকু এখানে উহ্য, রাখা হয়েছে শুধু জবাব। ওই কথাগুলো কার, সে আলোচনা আছে ৪৩:৭৮ আয়াতের পাতায়।"
          },
          {
            "en": "The same freedom shows when the commentators reach similar sentences elsewhere. At 32:20 al-Qurtubi allows that the keepers say it, or that Allah does. At 34:42 he allows Allah or the angels. At 37:21 Ibn Kathir has the angels and the believers say it together. None of them turns the question into a quarrel. What every reading keeps is the sentence itself, and the people who have to listen to it.",
            "bn": "কুরআনের অন্য জায়গায় এমন বাক্য এলেও তাফসীরকারেরা একই রকম উদার থাকেন। ৩২:২০ আয়াতে কুরতুবীর মতে কথাটা রক্ষীরা বলতে পারে, আল্লাহও বলতে পারেন। ৩৪:৪২ আয়াতে তিনি বলেন, আল্লাহ অথবা ফেরেশতারা। ৩৭:২১ আয়াতে ইবন কাসীরের ব্যাখ্যায় ফেরেশতা ও মুমিনরা মিলে কথাটা বলেন। এ নিয়ে তাঁরা কেউ বিবাদে যাননি। সব ব্যাখ্যাতেই অটুট থাকে খোদ বাক্যটি, আর সেই মানুষগুলো, যাদের তা শুনতে হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Hadha Points At",
          "bn": "হাযা বলে কী দেখানো হলো"
        },
        "p": [
          {
            "en": "Hadha means this, and the verse does not say this what. At-Tabari fills it in with care: this punishment you are in today is the punishment you were told, in the world, that you would taste, and you called it false and disowned it. Al-Baghawi and the Jalalayn also say the punishment. Ibn 'Atiyya says the word points to their being punished and to their being in Hellfire. Al-Muyassar chooses a broader noun, this recompense. Abu Hayyan is the widest: the punishment, the burning in the Fire, and this Day.",
            "bn": "হাযা মানে এটা। কিন্তু কোনটা, আয়াত তা বলে দেয় না। তাবারী যত্ন করে ফাঁকটা ভরেন: আজ তোমরা যে আযাবে আছ, এ সেই আযাব, দুনিয়ায় তোমাদের জানানো হতো যে তোমরা এর স্বাদ পাবে, আর তোমরা তা মিথ্যা বলে উড়িয়ে দিতে। বাগাভী ও জালালাইনও বলেন, আযাব। ইবন আতিয়্যা বলেন, শব্দটি দেখাচ্ছে তাদের শাস্তি পাওয়া আর জাহান্নামের ভেতরে থাকাকে। মুয়াসসার বেছে নেয় আরেকটু চওড়া শব্দ: এই প্রতিদান। সবচেয়ে বিস্তৃত আবু হাইয়ানের ব্যাখ্যা: আযাব, আগুনে পোড়া, আর এই দিনটিও।"
          },
          {
            "en": "Set beside its sister verses, the openness is striking. In 52:14 the noun is spoken: this is the Fire. In 37:21 it is the Day of Decision. In 32:20 and 34:42 the people are told to taste the punishment of the Fire. Of these five, 83:17 alone names nothing. What the passage itself has said they deny is the Day of Recompense (83:11), and ar-Razi has them rebuked for denying the raising and the recompense. So this can hold the Fire they feel and the Day they refused to expect.",
            "bn": "কাছাকাছি আয়াতগুলোর পাশে রাখলে এই খোলা ভাবটা চোখে পড়ে। ৫২:১৪ আয়াতে নামটা বলেই দেওয়া হয়েছে: এটাই সেই আগুন। ৩৭:২১ আয়াতে বলা হয়েছে ফয়সালার দিন। ৩২:২০ ও ৩৪:৪২ আয়াতে তাদের বলা হয় আগুনের আযাবের স্বাদ নিতে। এই পাঁচটির মধ্যে শুধু ৮৩:১৭ কোনো নাম নেয় না। এ প্রসঙ্গে তারা যা অস্বীকার করে বলে জানানো হয়েছে, তা হলো প্রতিদান দিবস (৮৩:১১)। রাযীও বলেন, তাদের ধমকানো হয় পুনরুত্থান আর প্রতিদান অস্বীকারের জন্য। তাই 'এটা' কথাটায় ধরে যায় গায়ে লাগা আগুন, আবার সেই দিনটিও, যার অপেক্ষা তারা করেনি।"
          },
          {
            "en": "Ibn 'Ashur draws two things out of the small word. First, pointing at the punishment shows that they have come to it; it is no longer ahead of them. Second, describing it as what they used to deny shows that it is the very punishment with which they were threatened again and again while they went on denying it. And that threatened punishment, he says, is to abide there. For him the sentence therefore tells them two things at once: that the warning has come true, and that it will not pass.",
            "bn": "ইবন আশূর ছোট্ট শব্দটি থেকে দুটি কথা বের করেন। প্রথমত, আযাবকে দেখিয়ে দেওয়ার মানে তারা সেখানে পৌঁছে গেছে, জিনিসটা আর সামনের কোনো ব্যাপার নয়। দ্বিতীয়ত, একে বলা হচ্ছে 'যা তোমরা অস্বীকার করতে'। অর্থাৎ এ হুবহু সেই আযাব, যার ভয় তাদের বারবার দেখানো হয়েছিল, আর তারা প্রতিবারই অস্বীকার করে গেছে। তাঁর মতে সেই প্রতিশ্রুত আযাব হলো সেখানে চিরকাল থাকা। বাক্যটি তাই তাদের একসঙ্গে দুটি খবর দেয়: সাবধানবাণী সত্য হয়েছে, আর এ অবস্থা কেটে যাওয়ার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Hurts, Weighed Differently",
          "bn": "তিন শাস্তি, ওজনে মতভেদ"
        },
        "p": [
          {
            "en": "As-Sa'di pauses at this verse to count. Allah has mentioned three kinds of punishment for them, he says: the punishment of Hellfire, the punishment of rebuke and blame, and the punishment of being veiled from the Lord of the worlds, which carries His displeasure and anger with them. Ibn 'Ashur also counts three across 83:15 to 83:17, and names them by their effect: humiliation in the veil, torment in the Fire, and here a rebuke that takes away hope of release from the punishment.",
            "bn": "এ আয়াতে এসে সা'দী একটু থেমে হিসাব করেন। তাঁর কথায়, আল্লাহ তাদের জন্য তিন রকম আযাবের কথা বলেছেন: জাহান্নামের আযাব, ধমক ও তিরস্কারের আযাব, আর রব্বুল আলামীনের কাছ থেকে আড়ালে থাকার আযাব, যার ভেতরে আছে তাদের উপর তাঁর অসন্তোষ ও ক্রোধ। ইবন আশূরও ৮৩:১৫ থেকে ৮৩:১৭ আয়াতে তিনটিই গোনেন, তবে নাম দেন ফল দেখে। আড়ালে রাখায় আছে অপমান, আগুনে আছে যন্ত্রণা, আর এখানে আছে এমন ধমক, যা আযাব থেকে ছাড়া পাওয়ার আশাটুকুও কেড়ে নেয়।"
          },
          {
            "en": "They part over the weight. Ibn 'Ashur reads thumma, then, in both 83:16 and 83:17 as a mark of rising degree: burning is more severe than the disgrace of being kept away, and this sentence, because it tells them the punishment abides, stands a degree further. Ash-Shawkani says the same of the thumma in 83:16. As-Sa'di puts the gravest first: being veiled from their Lord is harder on them than the punishment of the Fire. Each gives his own view without answering the other, and both are left standing here.",
            "bn": "কোনটা বেশি ভারী, সেখানে এসে তাঁদের মত আলাদা হয়ে যায়। ৮৩:১৬ ও ৮৩:১৭ দুই আয়াতেই সুম্মা বা 'তারপর' শব্দটিকে ইবন আশূর পড়েন ধাপে ধাপে কঠিন হওয়ার চিহ্ন হিসেবে। দূরে রাখার অপমানের চেয়ে আগুনে পোড়া কঠিন। আর এ বাক্য জানিয়ে দেয় আযাব স্থায়ী, তাই এটি আরও এক ধাপ উপরে। ৮৩:১৬ আয়াতের সুম্মা নিয়ে শাওকানীও একই কথা বলেন। সা'দীর কাছে সবচেয়ে ভারীটা এসেছে সবার আগে: রবের কাছ থেকে আড়ালে থাকা তাদের জন্য আগুনের আযাবের চেয়েও কঠিন। কেউ কারও কথার জবাব দেননি, তাই দুটি মতই এখানে যেমন আছে তেমন রইল।"
          },
          {
            "en": "As-Sa'di and Ibn 'Ashur both count the words themselves as part of what these people suffer. Ibn Kathir describes them with four terms, rebuke, reproach, belittling and contempt, the same four he uses at 55:43. Ibn 'Atiyya speaks of reproach and rebuke. Tantawi calls these verses a gathering of the harshest kinds of humiliation: veiled from their Lord, suffering the heat, and hearing from the keepers nothing but despair of ever leaving and reproach. A sentence that strikes no blow is listed beside the Fire.",
            "bn": "তবে সা'দী ও ইবন আশূর দুজনেই কথাগুলোকে তাদের ভোগান্তির অংশ বলে গোনেন। ইবন কাসীর চারটি শব্দে এর পরিচয় দেন: ধমক, ভর্ৎসনা, ছোট করা আর তুচ্ছ করা। ৫৫:৪৩ আয়াতেও তিনি এই চারটি শব্দই এনেছেন। ইবন আতিয়্যা বলেন ভর্ৎসনা ও ধমকের কথা। তানতাবীর কথায়, এ আয়াতগুলোতে জড়ো হয়েছে অপমানের কঠিনতম সব রূপ। তারা রবের কাছ থেকে আড়ালে, জাহান্নামের তাপে কাতর, আর রক্ষীদের মুখে শোনে শুধু বের হতে না পারার হতাশা আর তিরস্কার। যে বাক্য গায়ে কোনো আঘাত করে না, তা-ও জায়গা পেল আগুনের পাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Denial Struck",
          "bn": "অস্বীকারের আঘাত কার গায়ে"
        },
        "p": [
          {
            "en": "Al-Qurtubi completes the sentence with words the verse leaves out: this is that over which you used to call the messengers of Allah liars, in the world. The denial had a subject, the punishment or the Day, but it also had people on the receiving end. At-Tabari's paraphrase makes room for them too, since he says they used to be told that they would taste it. Somebody stood in front of them and told them, and was not believed.",
            "bn": "আয়াতে যা উহ্য, কুরতুবী তা জুড়ে বাক্যটি পুরো করেন: এ তো সেই জিনিস, যা নিয়ে দুনিয়ায় তোমরা আল্লাহর রাসূলদের মিথ্যাবাদী বলতে। অস্বীকারের একটা বিষয় ছিল, আযাব কিংবা সেই দিন। কিন্তু সে অস্বীকার গিয়ে লেগেছিল কিছু মানুষের গায়েও। তাবারীর ব্যাখ্যাতেও তাঁদের জায়গা আছে, কারণ তিনি বলেন, তাদের জানানো হতো যে তারা এর স্বাদ পাবে। অর্থাৎ কেউ একজন সামনে দাঁড়িয়ে তাদের জানিয়েছিলেন, আর তারা তাঁকে বিশ্বাস করেনি।"
          },
          {
            "en": "Ibn 'Ashur finds the same thing in the grammar. The verb kadhdhaba takes a person directly, but it takes a report through the letter ba, as in bihi here. Perhaps, he says, that ba was at root causal, with the person left unsaid: because of this, you called the one who told you a liar. That is why some commentators supply the messengers of Allah. He adds that bihi is placed before its verb to give weight to what it refers to, while also keeping the rhyme of the verses.",
            "bn": "ইবন আশূর একই কথা পান ব্যাকরণের ভেতরে। কাযযাবা ক্রিয়াটি মানুষের বেলায় সরাসরি বসে, আর খবরের বেলায় বসে 'বা' হরফ নিয়ে, যেমন এখানে বিহী। তাঁর ধারণা, এই 'বা' মূলে হয়তো কারণ বোঝাত, আর মানুষটির কথা উহ্য থাকত: এর কারণে তোমরা খবরদাতাকে মিথ্যাবাদী বলেছ। এ জন্যই কোনো কোনো তাফসীরকার এখানে আল্লাহর রাসূলদের কথা জুড়ে দেন। তিনি আরও বলেন, বিহী শব্দটি ক্রিয়ার আগে এসেছে যে জিনিসের কথা বলা হচ্ছে তাকে গুরুত্ব দিতে, আর তাতে আয়াতের অন্ত্যমিলও বজায় থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "They Had Asked for a Date",
          "bn": "তারা তারিখ জানতে চেয়েছিল"
        },
        "p": [
          {
            "en": "Tantawi hears an old question behind the rebuke. This is the punishment you used to deny in the world, he writes, while you said to whoever warned you of it: when is this promise, if you should be truthful? The Qur'an records those words more than once, in 10:48, 36:48 and 67:25 among other places. As he sets them here, they are part of the denial. The question asks for a date and, in the same breath, doubts the honesty of the person asked.",
            "bn": "এই ধমকের পেছনে তানতাবী পুরোনো একটা প্রশ্ন শুনতে পান। তিনি লেখেন, এ সেই আযাব, যা তোমরা দুনিয়ায় অস্বীকার করতে। আর যে তোমাদের সাবধান করত, তাকে বলতে: এই ওয়াদা কবে আসবে, যদি তোমরা সত্যবাদী হও? কথাটা কুরআনে একাধিকবার এসেছে, যেমন ১০:৪৮, ৩৬:৪৮ ও ৬৭:২৫ আয়াতে। তানতাবী যেভাবে এনেছেন, তাতে প্রশ্নটা অস্বীকারেরই অংশ। এতে তারিখ চাওয়া হয়, আবার একই নিঃশ্বাসে যাঁকে জিজ্ঞেস করা হচ্ছে তাঁর সততা নিয়েও সন্দেহ ছুড়ে দেওয়া হয়।"
          },
          {
            "en": "Read that way, 83:17 is the late reply. They asked when, and no date is given to them even now; the thing itself is shown, and the answer is this. The reflection on 55:43 follows the change from a report that could be refused to a sight that cannot, so it need not be repeated here. What this verse adds is how short the answer is. Years of clever questions meet one pointing word. That is a reader's observation, built on Tantawi's pairing.",
            "bn": "এভাবে পড়লে ৮৩:১৭ যেন দেরিতে পাওয়া সেই জবাব। তারা জানতে চেয়েছিল কবে। এখনো তাদের কোনো তারিখ বলা হয় না, খোদ জিনিসটাই দেখিয়ে দেওয়া হয়। জবাব শুধু: এটাই। যে খবর ফিরিয়ে দেওয়া যেত, তা কীভাবে এমন দৃশ্য হয়ে যায় যা আর ফেরানো যায় না, সে কথা ৫৫:৪৩ আয়াতের আলোচনায় আছে, এখানে আর বলা হলো না। এ আয়াত যোগ করে জবাবের সংক্ষেপটুকু। বছরের পর বছরের চতুর প্রশ্ন, আর তার উত্তরে একটিমাত্র শব্দ। এটি পাঠকের চোখে দেখা কথা, তানতাবী যে দুটি কথা পাশাপাশি রেখেছেন, তার উপর ভর করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Sentence for Our Mouths",
          "bn": "এ কথা আমাদের বলার নয়"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse, and none gives it an occasion of its own, so neither is offered. This too needs saying plainly. The verse describes what it describes: deniers of the Day of Recompense, addressed after they have entered the Fire. It licenses nothing against any living person or community. Nobody alive has been shown to us in that place, and how any neighbour's life will end is known to Allah alone.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস জোড়ে না, নাযিলের আলাদা কোনো প্রেক্ষাপটও দেয় না। তাই এখানেও সেসব আনা হলো না। আরেকটা কথা সোজাসুজি বলা দরকার। আয়াতটি যাদের কথা বলে, শুধু তাদেরই কথা বলে: প্রতিদান দিবসের অস্বীকারকারী, যাদের আগুনে ঢোকার পর কথাটা শোনানো হচ্ছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। জীবিত কাউকে আমাদের ওই জায়গায় দেখানো হয়নি, আর কোন প্রতিবেশীর জীবন কীভাবে শেষ হবে, তা জানেন শুধু আল্লাহ।"
          },
          {
            "en": "Nor is the sentence ours to borrow. Those who speak it in the commentaries are the keepers of Hell or others in the next life, and they speak it there. To throw it at someone in an argument is to use a line from that Day for contempt today. The surah itself soon turns to people who laughed at believers and winked as they passed (83:29 and 83:30), and it does not admire them.",
            "bn": "বাক্যটি ধার করে বলার অধিকারও আমাদের নেই। তাফসীরে এ কথা যাদের মুখে, তারা জাহান্নামের রক্ষী কিংবা আখিরাতের অন্য কেউ, আর কথাটা তারা বলে সেখানেই। তর্কের মধ্যে কারও দিকে তা ছুড়ে মারা মানে সেদিনের একটা কথা টেনে এনে আজ কাউকে তুচ্ছ করা। একটু পরেই সূরাটি এমন লোকদের কথা বলে, যারা মুমিনদের নিয়ে হাসত, পাশ দিয়ে গেলে চোখ টিপত (৮৩:২৯ ও ৮৩:৩০)। সে আচরণের কোনো প্রশংসা সেখানে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Making It Used To",
          "bn": "'করতাম' বলার সুযোগ এখনই"
        },
        "p": [
          {
            "en": "As-Sa'di ends his comment on this verse with a warning about sins. They cover the heart little by little, he says, until its light is put out and its insight dies, and then truth looks false to it and falsehood looks true. On his account the denial named in this verse need not begin as a theory; it can grow out of what a person keeps doing. The reflection on 83:14 treats that covering, and the way to polish it, in full.",
            "bn": "এ আয়াতের আলোচনা সা'দী শেষ করেন গুনাহ নিয়ে এক সাবধানবাণী দিয়ে। গুনাহ একটু একটু করে অন্তর ঢেকে ফেলে। একসময় অন্তরের আলো নিভে যায়, দেখার শক্তি মরে যায়। তখন সত্যকে মনে হয় মিথ্যা, মিথ্যাকে মনে হয় সত্য। তাঁর এ কথা ধরলে, আয়াতের অস্বীকার যে কোনো মতবাদ দিয়েই শুরু হবে, এমন নয়। মানুষ যা করতেই থাকে, তা থেকেও তা জন্মাতে পারে। সেই আবরণ আর তা ঘষে পরিষ্কার করার উপায় নিয়ে বিস্তারিত আছে ৮৩:১৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "That brings the verse closer to home than its scene suggests. The surah began with people who take full measure and give less, and 83:4 asked whether they do not think they will be raised. Someone may affirm the Day with the tongue and still close a sale, sign a paper or break a promise as if no one would ever ask about it. Such a person is not the denier of this verse, and the verse should not be turned on him. He may still ask himself what his dealings say.",
            "bn": "এভাবে দেখলে আয়াতটি আমাদের অনেক কাছে চলে আসে। সূরা শুরু হয়েছিল সেই লোকদের দিয়ে, যারা নেওয়ার সময় পুরো মাপে নেয়, দেওয়ার সময় কম দেয়। ৮৩:৪ আয়াতে প্রশ্ন ছিল, তারা কি ভাবে না যে তাদের আবার ওঠানো হবে? কেউ মুখে আখিরাত মেনেও এমনভাবে বেচাকেনা করতে পারে, কাগজে সই দিতে পারে, কথা ভাঙতে পারে, যেন এ নিয়ে কেউ কোনোদিন প্রশ্নই করবে না। সে এ আয়াতের অস্বীকারকারী নয়, আয়াত টেনে তাকে তা বলাও ঠিক নয়। তবে নিজেকে সে জিজ্ঞেস করতে পারে, তার লেনদেন কী সাক্ষ্য দিচ্ছে।"
          },
          {
            "en": "There is a small mercy hidden in the word kuntum, you used to. On that Day it closes a life that can no longer be changed. Said by a living person about himself, it can mean the opposite: I used to cheat, I used to mock, I used to put the reckoning out of my mind, and I stopped. Repentance turns a present habit into a past one while there is still a present to live in. The verse lets us hear the sentence early, so that we need not hear it there.",
            "bn": "কুনতুম বা 'তোমরা করতে' কথাটার ভেতরে ছোট্ট এক রহমতও খুঁজে পাওয়া যায়। সেদিন এ কথা এমন এক জীবনের উপর দাঁড়ি টেনে দেয়, যা আর বদলানো যাবে না। কিন্তু জীবিত কেউ যখন নিজের সম্পর্কে এমন কথা বলে, মানেটা উল্টে যেতে পারে: একসময় ঠকাতাম, একসময় উপহাস করতাম, হিসাবের কথা মন থেকে সরিয়ে রাখতাম, তারপর থেমেছি। তওবা আজকের অভ্যাসকে অতীত বানিয়ে দেয়, যতক্ষণ হাতে একটা আজ আছে। আয়াতটি আমাদের বাক্যটা আগেভাগে শুনিয়ে দেয়, যাতে সেখানে গিয়ে আর শুনতে না হয়।"
          }
        ]
      }
    ]
  },
  "83:18": {
    "sections": [
      {
        "h": {
          "en": "A Turn After the Fire",
          "bn": "আগুনের পরে মোড়"
        },
        "p": [
          {
            "en": "The verses before it end in the Fire. At 83:16 the deniers enter al-Jahim, and at 83:17 they are told: this is what you used to deny. Then comes kalla, and the subject changes. This verse is six Arabic words, kalla inna kitaba al-abrari la-fi 'illiyyin: no, the record of the righteous is in 'Illiyyun. A question follows at 83:19, what will make you know what 'Illiyyun is, and a two-word answer at 83:20, a register inscribed. This article stays mostly with the first.",
            "bn": "এই আয়াতের ঠিক আগের আয়াতগুলো শেষ হয় আগুনে। ৮৩:১৬ আয়াতে অস্বীকারকারীরা জাহীমে প্রবেশ করে, আর ৮৩:১৭ আয়াতে তাদের বলা হয়: এটাই তা, যা তোমরা অস্বীকার করতে। এরপর আসে কাল্লা, আর কথার বিষয় বদলে যায়। আয়াতটি আরবিতে ছয়টি শব্দের: কাল্লা ইন্না কিতাবাল আবরারি লাফী ইল্লিয়্যীন। কক্ষনো না, সৎলোকদের আমলনামা ইল্লিয়্যীনে। ৮৩:১৯ আয়াতে প্রশ্ন আসে, ইল্লিয়্যীন কী তা তোমাকে কে জানাবে। ৮৩:২০ আয়াতে দুই শব্দের উত্তর, লিখিত এক খাতা। এ লেখা মূলত প্রথম আয়াতটিতেই থাকবে।"
          },
          {
            "en": "Ibn Kathir and the Muyassar open with haqqan, truly; al-Qurtubi gives kalla the same sense, with the pause on tukadhdhibun at the end of 83:17. He then records two other readings. In one, kalla means the matter is not as they say or suppose: their book is in Sijjin, and the book of the believers is in 'Illiyyun. In Muqatil's, which al-Baghawi also carries, kalla rejects their disbelief in the punishment they will burn in. In al-Qurtubi's telling, a fresh sentence then begins: the book of the righteous is raised in 'Illiyyun, according to their rank.",
            "bn": "ইবন কাসীর আর মুয়াসসার দুজনেই ব্যাখ্যা শুরু করেন হাক্কান দিয়ে, মানে সত্যিই। কুরতুবীও কাল্লাকে এই অর্থে নেন, আর বলেন থামতে হবে ৮৩:১৭ আয়াতের শেষ শব্দ তুকাযযিবূনে। এরপর তিনি আরও দুটি পাঠ আনেন। একটিতে কাল্লা মানে, ব্যাপারটা তারা যেমন বলে বা ভাবে তেমন নয়। তাদের খাতা সিজ্জীনে, আর মুমিনদের খাতা ইল্লিয়্যীনে। মুকাতিলের পাঠটি বাগাভীও এনেছেন। তাতে কাল্লা নাকচ করে তাদের অবিশ্বাস, যে শাস্তিতে তারা পুড়বে তার প্রতি। কুরতুবীর বর্ণনায় এরপর নতুন বাক্য শুরু হয়: সৎলোকদের খাতা তাদের মর্যাদা অনুযায়ী ইল্লিয়্যীনে তুলে রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Harming Not Even an Ant",
          "bn": "পিঁপড়েরও কষ্ট নয়"
        },
        "p": [
          {
            "en": "Who are al-abrar? At-Tabari explains the word as the plural of barr: those who were dutiful to Allah by carrying out what He made obligatory and keeping away from what He made unlawful. The Muyassar names them with a single word, the muttaqun, those who guard themselves. Ibn Kathir defines them by contrast: they are unlike the fujjar, the wicked whose record was placed in Sijjin at 83:7.",
            "bn": "আল-আবরার কারা? তাবারী বলেন, শব্দটি বার্র-এর বহুবচন। এরা তারা, যারা আল্লাহর প্রতি দায়িত্ব পালন করেছে: তিনি যা ফরজ করেছেন তা আদায় করেছে, আর যা হারাম করেছেন তা থেকে দূরে থেকেছে। মুয়াসসার এক শব্দে তাদের নাম দেয়: মুত্তাকূন, যারা নিজেদের বাঁচিয়ে চলে। ইবন কাসীর তাদের চেনান বিপরীত দিয়ে। এরা ফুজ্জারের মতো নয়, যে পাপাচারীদের খাতা ৮৩:৭ আয়াতে সিজ্জীনে রাখা হয়েছে।"
          },
          {
            "en": "At-Tabari then adds a definition of another kind. Al-Hasan used to say that the abrar are those who do not harm anything, not even the dharr, the tiniest ants. At-Tabari gives it through two chains. The first definition measures righteousness by duties done and limits kept. Al-Hasan's measures it by harm withheld, down to a creature most people never notice underfoot. The two do not compete; together they describe a life that is careful both upward and downward.",
            "bn": "এরপর তাবারী আরেক ধরনের সংজ্ঞা যোগ করেন। হাসান বলতেন, আবরার তারা, যারা কোনো কিছুকে কষ্ট দেয় না, এমনকি যার, মানে একেবারে ক্ষুদ্র পিঁপড়েকেও না। তাবারী কথাটি এনেছেন দুটি সনদে। প্রথম সংজ্ঞা সৎকর্মকে মাপে আদায় করা ফরজ আর মেনে চলা সীমা দিয়ে। হাসানের সংজ্ঞা মাপে বিরত থাকা কষ্ট দিয়ে, পায়ের নিচের এমন প্রাণী পর্যন্ত, যার দিকে বেশির ভাগ মানুষ চোখই ফেরায় না। দুটির মধ্যে বিরোধ নেই। দুটো মিলে এমন এক জীবনের ছবি, যা আল্লাহর হকেও সাবধান, সৃষ্টির হকেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds Written, or a Home Reached",
          "bn": "লেখা আমল, নাকি শেষ ঠিকানা"
        },
        "p": [
          {
            "en": "What exactly is in 'Illiyyun? Ibn Kathir's Arabic reads the verse as a statement about where the righteous end up: their destination is to 'Illiyyun, the opposite of Sijjin. The Muyassar places the book in the high ranks of Paradise. As-Sa'di draws the contrast: the book of the wicked was placed in the lowest and narrowest of places, and the book of the righteous is in the highest, the widest and the most spacious. Ma'arif al-Qur'an keeps to the record of deeds of the righteous.",
            "bn": "ইল্লিয়্যীনে ঠিক কী থাকে? ইবন কাসীরের আরবি তাফসীর আয়াতটিকে পড়ে সৎলোকদের শেষ গন্তব্যের কথা হিসেবে: তাদের গন্তব্য ইল্লিয়্যীন, যা সিজ্জীনের বিপরীত। মুয়াসসার খাতাটিকে রাখে জান্নাতের উঁচু স্তরগুলোতে। সা'দী একে দাঁড় করান পাপাচারীদের খাতার পাশে। সেটি সবচেয়ে নিচের আর সবচেয়ে সংকীর্ণ জায়গায়, আর এটি সবচেয়ে উঁচু, সবচেয়ে চওড়া, সবচেয়ে প্রশস্ত জায়গায়। মাআরিফুল কুরআন থাকে সৎলোকদের আমলনামার অর্থেই।"
          },
          {
            "en": "Ibn 'Abbas (RA) is reported on the written side. Through al-'Awfi, at-Tabari has him say: their deeds are in a book with Allah in the heaven, and Ibn Kathir's version of that report has their deeds in the heaven with Allah, adding that ad-Dahhak said likewise. Al-Qurtubi's wording is close: their deeds are in the book of Allah in the heaven. So the texts consulted here hold record, rank and resting place together, much as Muqatil's raised book according to their rank already did.",
            "bn": "লেখার দিকটির পক্ষে আছে ইবন আব্বাস (রাঃ)-এর বর্ণনা। আওফীর সূত্রে তাবারী তাঁর কথা আনেন: তাদের আমল আসমানে আল্লাহর কাছে এক কিতাবে। ইবন কাসীরের পাঠে একই বর্ণনায় আছে: তাদের আমল আসমানে আল্লাহর কাছে। তিনি জানান দাহহাকও এমনই বলেছেন। কুরতুবীর ভাষা কাছাকাছি: তাদের আমল আসমানে আল্লাহর কিতাবে। ফলে এখানে দেখা তাফসীরগুলো আমলনামা, মর্যাদা আর ঠিকানা, তিনটিকেই একসঙ্গে ধরে রাখে। মুকাতিলের কথাতেও তাই ছিল: মর্যাদা অনুযায়ী তুলে রাখা খাতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Answers to Where",
          "bn": "কোথায়, তার সাত উত্তর"
        },
        "p": [
          {
            "en": "At-Tabari states the question plainly: the people of interpretation differed over what 'Illiyyun means. The first answer is the seventh heaven. Ibn 'Abbas (RA) asked Ka'b about it, with Hilal ibn Yasaf present, and Ka'b said: it is the seventh heaven, and in it are the souls of the believers. Ibn Kathir, who also carries this, adds that others said the same. At-Tabari also lists Mujahid and the father of Usama ibn Zayd for the seventh heaven, and Qatada for the highest heaven. Al-Qurtubi names ad-Dahhak, Mujahid and Qatada.",
            "bn": "তাবারী প্রশ্নটা সোজাসুজি তোলেন: ইল্লিয়্যীনের অর্থ নিয়ে তাফসীরের আলিমদের মতভেদ আছে। প্রথম উত্তর সপ্তম আসমান। ইবন আব্বাস (রাঃ) কা'বকে এ নিয়ে জিজ্ঞেস করেছিলেন, হিলাল ইবন ইয়াসাফ তখন উপস্থিত ছিলেন। কা'ব বলেন: এটা সপ্তম আসমান, আর সেখানে আছে মুমিনদের রূহ। ইবন কাসীরও এটি এনেছেন, আর যোগ করেন, আরও কয়েকজন একই কথা বলেছেন। সপ্তম আসমানের মতের পক্ষে তাবারী আরও আনেন মুজাহিদ আর উসামা ইবন যায়দের পিতার নাম, আর সবচেয়ে উঁচু আসমানের পক্ষে কাতাদার নাম। কুরতুবী নাম নেন দাহহাক, মুজাহিদ ও কাতাদার।"
          },
          {
            "en": "The second answer is the right-hand pillar of the Throne, qa'imat al-'arsh al-yumna. At-Tabari has Qatada report it from Ka'b, and also say it himself: above the seventh heaven, at the right-hand pillar of the Throne. Al-Qurtubi gives that same wording from Qatada, and al-Baghawi names Ka'b and Qatada together. Ibn Kathir's Arabic phrases Qatada's view as the right leg of the Throne. The third answer is Paradise itself: Ibn 'Abbas, through 'Ali ibn Abi Talha in at-Tabari and Ibn Kathir, and through 'Ata' in al-Baghawi.",
            "bn": "দ্বিতীয় উত্তর আরশের ডান দিকের খুঁটি, কায়িমাতুল আরশিল ইউমনা। তাবারীর বর্ণনায় কাতাদা কথাটি কা'ব থেকে জানান, আবার নিজেও বলেন: সপ্তম আসমানের উপরে, আরশের ডান দিকের খুঁটির কাছে। কুরতুবী কাতাদা থেকে ঠিক এই কথাই আনেন। বাগাভী কা'ব আর কাতাদার নাম একসঙ্গে নেন। ইবন কাসীরের আরবি তাফসীরে কাতাদার মতটি এসেছে আরশের ডান পায়া হিসেবে। তৃতীয় উত্তর স্বয়ং জান্নাত। এটি ইবন আব্বাস (রাঃ)-এর কথা, তাবারী আর ইবন কাসীরে আলী ইবন আবী তালহার সূত্রে, আর বাগাভীতে আতার সূত্রে।"
          },
          {
            "en": "The fourth is Sidrat al-Muntaha, the Lote Tree of the Utmost Boundary, from ad-Dahhak in at-Tabari, al-Qurtubi and al-Baghawi, while Ibn Kathir says only that someone else held it. The fifth is simply in the heaven with Allah, from Ibn 'Abbas through al-'Awfi and from ad-Dahhak. Al-Qurtubi and al-Baghawi add a sixth from Ibn 'Abbas, with no chain: a tablet of green chrysolite hung from the Throne, or beneath it in al-Baghawi's wording, with their deeds written on it. Al-Qurtubi has a seventh, which people relate from Ibn 'Abbas: the fourth heaven. Ibn 'Abbas thus stands behind four different answers.",
            "bn": "চতুর্থ উত্তর সিদরাতুল মুনতাহা, শেষ সীমার কুলগাছ। তাবারী, কুরতুবী ও বাগাভী এটি আনেন দাহহাক থেকে, আর ইবন কাসীর শুধু বলেন, অন্য একজন এ কথা বলেছেন। পঞ্চম উত্তর সাদামাটা: আসমানে আল্লাহর কাছে। এটি আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে, আর দাহহাক থেকেও। কুরতুবী ও বাগাভী ইবন আব্বাস (রাঃ) থেকে ষষ্ঠ একটি উত্তর আনেন, কোনো সনদ ছাড়া: সবুজ যবরজদ পাথরের এক ফলক, আরশে ঝোলানো, বাগাভীর ভাষায় আরশের নিচে। তাতে তাদের আমল লেখা। কুরতুবী আনেন সপ্তম উত্তরও, যা কিছু লোক ইবন আব্বাস (রাঃ) থেকে বর্ণনা করে: চতুর্থ আসমান। ফলে চারটি ভিন্ন উত্তরের পেছনে ইবন আব্বাস (রাঃ)-এর নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Height Above Height",
          "bn": "উচ্চতার উপরে উচ্চতা"
        },
        "p": [
          {
            "en": "Having set out the answers, at-Tabari gives his own. 'Illiyyun, he says, is a plural whose meaning is a thing above a thing: height above height, rising after rising. That is why it takes the plural ending, as 'ishrun and thalathun do. Arabs use that ending for a plural with no singular or dual built from it, whose count has no fixed end, and he cites poetry for the pattern. So la-fi 'illiyyin, for him, means in height and elevation, heaven above heaven.",
            "bn": "উত্তরগুলো সাজিয়ে রাখার পর তাবারী নিজের মত দেন। তাঁর কথায় ইল্লিয়্যূন এমন এক বহুবচন, যার অর্থ একটার উপরে আরেকটা: উচ্চতার উপরে উচ্চতা, ওঠার পরে আরও ওঠা। এ কারণেই শব্দটি বহুবচনের প্রত্যয় নিয়েছে। যে বহুবচনের নিজস্ব একবচন বা দ্বিবচন নেই, আর যার সংখ্যার কোনো বাঁধা শেষ বোঝানো হয় না, আরবরা তাকে এভাবেই বলে। ইশরূন আর সালাসূনও এমন, আর নজির হিসেবে তিনি কবিতার পঙক্তি আনেন। তাই তাঁর কাছে লাফী ইল্লিয়্যীন মানে উচ্চতায় আর উন্নতিতে, আসমানের উপরে আসমানে।"
          },
          {
            "en": "That height, he grants, may reach the seventh heaven, Sidrat al-Muntaha or the pillar of the Throne, but no report, he says, settles which of them is meant. His conclusion is a model of restraint. The record of the deeds of the righteous is in an elevation reaching a limit whose end Allah knows, and we have no knowledge of its furthest point. He fixes only a floor: it is not short of the seventh heaven, because the authorities of interpretation agree on that.",
            "bn": "তিনি মেনে নেন, এই উচ্চতা সপ্তম আসমান, সিদরাতুল মুনতাহা কিংবা আরশের খুঁটি পর্যন্ত পৌঁছাতে পারে। তবে তাঁর কথায়, এর কোনটি উদ্দেশ্য, তার মীমাংসা করে দেয় এমন কোনো বর্ণনা নেই। তাঁর উপসংহারটি সংযমের নমুনা। সৎলোকদের আমলনামা এমন এক উচ্চতায়, যার শেষ সীমা আল্লাহ জানেন, আর তার শেষ বিন্দুর কোনো জ্ঞান আমাদের নেই। তিনি শুধু নিচের সীমাটা বেঁধে দেন: তা সপ্তম আসমানের নিচে নয়, কারণ তাফসীরের প্রামাণ্য আলিমরা এ বিষয়ে একমত।"
          },
          {
            "en": "The next two verses deepen the height rather than map it. At-Tabari reads 83:19 as Allah addressing the Prophet ﷺ to make him marvel: what has made you aware, O Muhammad, what 'Illiyyun is? Ibn Kathir's abridgement says the question magnifies its matter. At 83:20, Ma'arif al-Qur'an notes that kitabun marqum is not a definition of 'Illiyyun but a description of the records themselves. At-Tabari glosses it as written with Allah's safety from the Fire, and points back to the accounts of Ka'b and ad-Dahhak of a sealed writ.",
            "bn": "পরের দুই আয়াত এই উচ্চতার মানচিত্র আঁকে না, বরং তাকে আরও গভীর করে। তাবারী ৮৩:১৯ আয়াতকে পড়েন এভাবে: আল্লাহ নবী ﷺ-কে সম্বোধন করছেন, যেন তিনি বিস্মিত হন। হে মুহাম্মাদ, ইল্লিয়্যীন কী, তা তোমাকে কিসে জানাল? ইবন কাসীরের সংক্ষিপ্ত তাফসীর বলে, এ প্রশ্ন বিষয়টির মর্যাদা বাড়িয়ে তোলে। ৮৩:২০ আয়াত নিয়ে মাআরিফুল কুরআন জানায়, কিতাবুম মারকূম ইল্লিয়্যীনের সংজ্ঞা নয়, বরং খোদ আমলনামার বর্ণনা। তাবারী এর অর্থ করেন জাহান্নাম থেকে আল্লাহর দেওয়া নিরাপত্তাসহ লেখা খাতা। সঙ্গে তিনি ফিরে দেখান কা'ব ও দাহহাকের সেই বর্ণনার দিকে, যাতে আছে সিলমোহর করা এক পরোয়ানার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plural With No Singular",
          "bn": "একবচনহীন এক বহুবচন"
        },
        "p": [
          {
            "en": "For Ibn Kathir the apparent meaning is that the word is taken from 'uluww, height, and the more a thing rises the greater and wider it becomes. The grammarians press on the odd form. Al-Farra', in both al-Qurtubi and al-Baghawi, calls it a name set on the pattern of a plural, with no singular from its own letters, like 'ishrun and thalathun; al-Qurtubi also has him say rise after rise. Al-Baghawi credits some scholars of meanings with height after height and honour after honour.",
            "bn": "ইবন কাসীরের মতে বাহ্যিক অর্থ হলো, শব্দটি এসেছে উলুউ থেকে, মানে উচ্চতা। কোনো জিনিস যত উপরে ওঠে, তত বড় আর চওড়া হয়। ব্যাকরণবিদরা নজর দেন শব্দটির অদ্ভুত গঠনে। কুরতুবী ও বাগাভী দুজনেই ফাররার কথা আনেন: এটি বহুবচনের ছাঁচে গড়া একটি নাম, যার নিজের অক্ষর থেকে কোনো একবচন নেই, যেমন ইশরূন আর সালাসূন। কুরতুবীতে ফাররা আরও বলেন: উচ্চতার পরে উচ্চতা। বাগাভী অর্থবিদদের কারও কারও কথা আনেন: উচ্চতার পরে উচ্চতা, মর্যাদার পরে মর্যাদা।"
          },
          {
            "en": "Al-Qurtubi gathers more. Az-Zajjaj says the name is declined like a plural, like Qinnasrun and Qinnasrin. Yunus the grammarian gives its singular as 'illiyy and 'illiyya. Abu al-Fath takes it as the plural of 'illiyy, a fa'il form from height; by rule it should have been 'illiyya, the word for an upper room, and when the final ta' was dropped, the plural ending came in to make up for it, as with aradun. Al-Qurtubi notes that the sense of height upon height is also at-Tabari's meaning.",
            "bn": "কুরতুবী আরও কিছু মত জড়ো করেন। যাজ্জাজ বলেন, নামটির শব্দরূপ বহুবচনের মতো চলে, যেমন বলা হয় কিন্নাসরূন আর কিন্নাসরীন। ব্যাকরণবিদ ইউনুস এর একবচন বলেন ইল্লিয়্যি ও ইল্লিয়্যা। আবুল ফাতহ একে ধরেন ইল্লিয়্যি-এর বহুবচন হিসেবে, উচ্চতা থেকে ফাঈল ওজনের শব্দ। নিয়ম অনুযায়ী হওয়ার কথা ছিল ইল্লিয়্যা, উপরতলার ঘরকে যে নামে ডাকা হয়। শেষের তা বাদ পড়ায় তার জায়গা পূরণ করেছে বহুবচনের প্রত্যয়, যেমন আরাদূন শব্দে। কুরতুবী জানান, উচ্চতার উপরে উচ্চতা, এ অর্থ তাবারীরও।"
          },
          {
            "en": "Al-Qurtubi also records, with it is said, a reading that leaves place behind: 'Illiyyun is a description of the angels, since they are the highest assembly, al-mala' al-a'la. To be in 'Illiyyun would then be like saying a man is among a certain tribe, in their company. He then points to reports that speak of the people of 'Illiyyun and draws the other conclusion from them, that 'Illiyyun is the name of an elevated place. Both stand in his text, and both are kept here.",
            "bn": "কুরতুবী 'বলা হয়' বলে এমন এক পাঠও আনেন, যা জায়গার ধারণা ছেড়ে যায়। তাতে ইল্লিয়্যীন ফেরেশতাদের বিশেষণ, কারণ তারাই আল-মালাউল আ'লা, সবচেয়ে উঁচু সভা। ইল্লিয়্যীনে থাকা তখন এমন, যেমন বলা হয় অমুক লোক অমুক গোত্রের ভেতরে আছে, মানে তাদের দলে, তাদের সঙ্গে। এরপর কুরতুবী কিছু বর্ণনার দিকে ইঙ্গিত করেন, যেগুলোতে ইল্লিয়্যীনবাসীদের কথা আছে। সেগুলো থেকে তিনি উল্টো সিদ্ধান্ত টানেন: ইল্লিয়্যীন এক উঁচু জায়গার নাম। দুটি কথাই তাঁর লেখায় আছে, এখানেও দুটিই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Narrations Allow",
          "bn": "বর্ণনাগুলো কতটুকু বলে"
        },
        "p": [
          {
            "en": "No commentary consulted for this verse attaches to it a hadith carrying a collector's grading. Al-Qurtubi and al-Baghawi each relay a short report from al-Bara' ibn 'Azib (RA), raised to the Prophet ﷺ, on where 'Illiyyun lies. Neither names a collector or gives a grading, so it is mentioned here and not quoted. Al-Qurtubi also relays from Ibn 'Umar (RA) a report about the people of 'Illiyyun, and another about how the people of Paradise see them. He names no collector, so these too are only mentioned.",
            "bn": "এই আয়াতের জন্য দেখা কোনো তাফসীর আয়াতটির সঙ্গে এমন কোনো হাদীস জোড়ে না, যার সংকলকের দেওয়া মান জানা যায়। কুরতুবী ও বাগাভী দুজনেই বারা ইবন আযিব (রাঃ) থেকে একটি ছোট বর্ণনা আনেন, যা নবী ﷺ পর্যন্ত পৌঁছানো, আর যার বিষয় ইল্লিয়্যীন কোথায়। কেউই কোনো সংকলকের নাম বা মান দেন না। তাই এখানে বর্ণনাটির শুধু উল্লেখ থাকল, উদ্ধৃতি নয়। কুরতুবী ইবন উমর (রাঃ) থেকেও একটি বর্ণনা আনেন ইল্লিয়্যীনবাসীদের নিয়ে, আর আরেকটি আনেন জান্নাতবাসীরা তাদের কীভাবে দেখে তা নিয়ে। কোনোটির সংকলকের নাম তিনি দেন না, তাই এগুলোরও শুধু উল্লেখ।"
          },
          {
            "en": "Ma'arif al-Qur'an points to the long tradition of al-Bara' (RA), which it cited earlier under Sijjin, as proof that 'Illiyyun is a particular place. The version of that long report this article could check, Sunan Abi Dawud 4753, describes the questioning in the grave, and its published wording does not mention 'Illiyyun at all. The fuller wording that Ma'arif relies on was not in any text consulted here. So nothing here is built on it.",
            "bn": "মাআরিফুল কুরআন বারা (রাঃ)-এর সেই দীর্ঘ বর্ণনার দিকে ইঙ্গিত করে, যা সে আগে সিজ্জীনের আলোচনায় এনেছে। তার দাবি, এ বর্ণনা প্রমাণ করে ইল্লিয়্যীন একটি নির্দিষ্ট জায়গা। এ লেখা ওই দীর্ঘ বর্ণনার যে রূপটি যাচাই করতে পেরেছে, তা সুনান আবী দাউদের ৪৭৫৩ নম্বর। তাতে কবরের প্রশ্নোত্তরের বিবরণ আছে, কিন্তু তার প্রকাশিত শব্দে ইল্লিয়্যীনের কোনো উল্লেখই নেই। মাআরিফ যে পূর্ণতর ভাষ্যের উপর ভর করে, তা এখানে দেখা কোনো পাঠে পাওয়া যায়নি। তাই এখানে কোনো কিছু তার উপর দাঁড় করানো হয়নি।"
          },
          {
            "en": "One narration that uses the word was confirmed, though no commentary here attaches it to this verse. In Sunan Abi Dawud 3987, Abu Sa'id al-Khudri (RA) reports that the Prophet ﷺ said: A man from the Illiyyun will look downwards at the people of Paradise and Paradise will be glittering as if it were a brilliant star. After a note on how the word durri is voiced, the report ends: Abu Bakr and 'Umar will be of them and will have some additional blessings. Abu Dawud gives it no grading.",
            "bn": "শব্দটি ব্যবহার করেছে এমন একটি বর্ণনা যাচাই করা গেছে, যদিও এখানে দেখা কোনো তাফসীর তা এই আয়াতের সঙ্গে জোড়ে না। সুনান আবী দাউদের ৩৯৮৭ নম্বরে আবু সাঈদ খুদরী (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: ইল্লিয়্যীনবাসীদের একজন জান্নাতবাসীদের দিকে উপর থেকে তাকাবে, আর জান্নাত তার চেহারার আলোয় ঝলমল করে উঠবে, যেন তা এক উজ্জ্বল তারা। দুররী শব্দটি কীভাবে উচ্চারিত হয়, সে বিষয়ে এক টীকার পর বর্ণনাটি শেষ হয় এভাবে: আবু বকর ও উমর তাদের অন্তর্ভুক্ত, আর তাঁরা আরও বাড়তি নেয়ামত পাবেন। সে পাঠে আবু দাউদ বর্ণনাটির কোনো মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept High, Left to Allah",
          "bn": "উঁচুতে রাখা, আল্লাহর হাতে ছাড়া"
        },
        "p": [
          {
            "en": "What does a reader carry away from a verse whose key word the commentators cannot pin down? Perhaps the shape of at-Tabari's answer. He weighed the reports and stopped where the evidence stopped: no lower than the seventh heaven, and beyond that known to Allah. The disagreement over 'Illiyyun is not a contest to be won. It can be held lightly while the work that fills a record is held firmly, since every reading gathered here agrees that the record of the righteous is kept high.",
            "bn": "যে আয়াতের মূল শব্দটির অবস্থান তাফসীরকারেরা নির্দিষ্ট করে বলতে পারেন না, তা থেকে পাঠক কী নিয়ে যাবেন? হয়তো তাবারীর উত্তরের ধরনটা। তিনি বর্ণনাগুলো ওজন করেছেন, আর থেমেছেন ঠিক সেখানে, যেখানে প্রমাণ থেমে গেছে: সপ্তম আসমানের নিচে নয়, তার পরেরটা আল্লাহর জ্ঞানে। ইল্লিয়্যীন নিয়ে মতভেদ জেতার মতো কোনো লড়াই নয়। মতগুলো হালকা হাতে ধরা যায়, আর শক্ত করে ধরতে হয় সেই আমল, যা দিয়ে খাতা ভরে। কারণ এখানে জড়ো করা প্রতিটি পাঠই একমত, সৎলোকদের আমলনামা রাখা হয় উঁচুতে।"
          },
          {
            "en": "And what goes up is ordinary. At-Tabari's definition of the abrar asks for duties done and the unlawful left alone; al-Hasan's asks that nothing be harmed, not even an ant. Neither describes a rare feat. Both describe a day: a prayer kept on time, a harsh word held back, a debt paid, a small creature stepped around. As-Sa'di's contrast of lowest and highest lets a reader ask which way an ordinary day is pointing.",
            "bn": "আর যা উপরে ওঠে, তা সাধারণ জিনিস। আবরারের যে সংজ্ঞা তাবারী দেন, তা চায় ফরজ আদায় আর হারাম বর্জন। হাসানের সংজ্ঞা চায়, কোনো কিছুকে কষ্ট না দেওয়া, একটা পিঁপড়েকেও না। কোনোটাই বিরল কোনো কীর্তির কথা বলে না। দুটোই বলে একটা সাধারণ দিনের কথা: সময়মতো আদায় করা নামাজ, মুখে আসা কড়া কথা গিলে ফেলা, শোধ করা ঋণ, পাশ কাটিয়ে বাঁচিয়ে দেওয়া ছোট্ট প্রাণী। সবচেয়ে নিচু আর সবচেয়ে উঁচু, সা'দীর এই তুলনা পাঠককে প্রশ্ন করতে শেখায়: আজকের সাধারণ দিনটা কোন দিকে মুখ করে আছে?"
          },
          {
            "en": "The verse describes two records and where each is kept. It licenses nothing against any living person or community. No one may point at a neighbour and assign him to Sijjin, and no one may claim 'Illiyyun for himself or for his group. The verdict belongs to Allah, who keeps the records. What the verse leaves in the reader's hands is the part of the record still unwritten, for as long as a life is still being lived.",
            "bn": "আয়াতটি দুটি খাতার কথা বলে আর জানায় কোনটি কোথায় রাখা। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো কিছুর অনুমতি দেয় না। কেউ প্রতিবেশীর দিকে আঙুল তুলে তাকে সিজ্জীনে পাঠাতে পারে না। আবার কেউ নিজের জন্য বা নিজের দলের জন্য ইল্লিয়্যীন দাবি করতে পারে না। রায় আল্লাহর, যিনি খাতাগুলো রাখেন। আয়াতটি পাঠকের হাতে যা রেখে যায়, তা খাতার সেই অংশ, যা এখনো লেখা হয়নি। আর জীবন যতক্ষণ চলছে, সে অংশ ততক্ষণ তাঁর হাতেই।"
          }
        ]
      }
    ]
  },
  "83:21": {
    "sections": [
      {
        "h": {
          "en": "The Last Words on the Register",
          "bn": "খাতা নিয়ে শেষ কথা"
        },
        "p": [
          {
            "en": "The passage turns at 83:18 with kalla, and its subject changes from the deniers to the righteous: their record is in 'Illiyyun. A question follows at 83:19, what will make you know what 'Illiyyun is, and a short answer at 83:20, kitabun marqum, a register inscribed. This verse completes that answer in two Arabic words, yashhaduhu al-muqarrabun: it is witnessed by those brought near. The next verse, 83:22, opens a new scene about the righteous themselves, so these two words are the last thing said about the record.",
            "bn": "৮৩:১৮ আয়াতে কাল্লা শব্দ দিয়ে কথার মোড় ঘোরে। অস্বীকারকারীদের কথা থেমে যায়, শুরু হয় সৎলোকদের কথা: তাদের আমলনামা ইল্লিয়্যীনে। ৮৩:১৯ আয়াতে প্রশ্ন আসে, ইল্লিয়্যীন কী তা তোমাকে কে জানাবে? ৮৩:২০ আয়াতে ছোট্ট উত্তর, কিতাবুম মারকূম, লিখিত এক খাতা। এই আয়াত সেই উত্তর শেষ করে দুটি আরবি শব্দে: ইয়াশহাদুহুল মুকাররাবূন, নৈকট্যপ্রাপ্তরা তা প্রত্যক্ষ করে। ৮৩:২২ আয়াত থেকে নতুন দৃশ্য, সেখানে কথা সৎলোকদের নিজেদের নিয়ে। ফলে আমলনামা সম্পর্কে শেষ কথা এই দুটি শব্দই।"
          },
          {
            "en": "The passage has a mirror earlier in the surah. At 83:7 the record of the wicked is placed in Sijjin, and Ibn Kathir's abridged English commentary calls 'Illiyyin the opposite of Sijjin, saying the righteous are in a situation that is the opposite of the wicked. What the righteous side gains here is a company of witnesses. This article stays with those two words: the verb and its attached pronoun, who the near ones are in the commentaries consulted for this verse, and what each of those commentators says they witness.",
            "bn": "সূরার আগের অংশে এর এক প্রতিচ্ছবি আছে। ৮৩:৭ আয়াতে পাপাচারীদের আমলনামা রাখা হয় সিজ্জীনে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ইল্লিয়্যীনকে বলে সিজ্জীনের বিপরীত, আর বলে সৎলোকদের অবস্থা পাপাচারীদের ঠিক উল্টো। সৎলোকদের দিকে এখানে বাড়তি যা যোগ হলো, তা একদল সাক্ষী। এই লেখা সেই দুটি শব্দেই থাকবে: ক্রিয়াটি আর তার সঙ্গে জোড়া ছোট্ট ‘হু’; এই আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোতে নৈকট্যপ্রাপ্তরা কারা; আর প্রত্যেক তাফসীরকারের মতে তারা কী প্রত্যক্ষ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Witness, Attend, Look Upon",
          "bn": "সাক্ষ্য, হাজিরা, দৃষ্টি"
        },
        "p": [
          {
            "en": "Yashhaduhu is a single word in the Arabic: the present-tense verb yashhadu with the attached pronoun -hu, it, as its object. Ma'arif al-Qur'an derives the verb from shuhud and lists its senses as to attend, to witness, to be present and to observe. Al-Baghawi explains it with a pair of verbs: the angels yashhaduna wa-yahdurun, they witness and they attend. The Muyassar, commenting on 83:18 to 83:21 as a group, chooses another verb altogether: yattali'u 'alayhi, the near ones look upon it.",
            "bn": "আরবিতে ইয়াশহাদুহু একটি মাত্র শব্দ। বর্তমান কালের ক্রিয়া ইয়াশহাদু, আর তার সঙ্গে লাগানো ‘হু’, মানে ‘তা’, যা ক্রিয়ার কর্ম। মাআরিফুল কুরআন ক্রিয়াটিকে শুহূদ থেকে এনেছে এবং তার অর্থ গুনিয়েছে এভাবে: উপস্থিত থাকা, সাক্ষী হওয়া, হাজির থাকা, পর্যবেক্ষণ করা। বাগাভী দুটি ক্রিয়া পাশাপাশি রেখে ব্যাখ্যা করেন: ফেরেশতারা ইয়াশহাদূনা ওয়া ইয়াহদুরূন, তারা প্রত্যক্ষ করে এবং উপস্থিত থাকে। মুয়াসসার ৮৩:১৮ থেকে ৮৩:২১ আয়াত একসঙ্গে ব্যাখ্যা করে, আর বেছে নেয় আরেকটি ক্রিয়া: ইয়াত্তালিউ আলাইহি, নৈকট্যপ্রাপ্তরা তার উপর দৃষ্টি রাখে।"
          },
          {
            "en": "Ibn Kathir's abridged English renders the phrase as to which bear witness those nearest, and quotes Ibn 'Abbas, through al-'Awfi, as saying that those nearest to Allah in each heaven will witness it. Ma'arif's own rendering is attended by those blessed with nearness to Allah. The texts consulted here therefore give three shades of the verb: bearing witness, being present, and looking upon. None of them pushes the others out, and since the commentators let them stand side by side, this article keeps all three and does not choose.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর বাক্যটির অনুবাদ করে এভাবে: যার সাক্ষ্য দেয় সবচেয়ে নিকটবর্তীরা। সেখানে আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর কথাও আছে: প্রতিটি আসমানে আল্লাহর সবচেয়ে কাছের যারা, তারা তা প্রত্যক্ষ করবে। মাআরিফ নিজে অনুবাদ করেছে: যার কাছে হাজির থাকেন আল্লাহর নৈকট্যধন্যরা। সংগ্রহ করা লেখাগুলোতে তাই ক্রিয়াটির তিন রকম অর্থ পাওয়া যায়: সাক্ষ্য দেওয়া, উপস্থিত থাকা আর দৃষ্টি রাখা। কোনোটি অন্যটিকে বাদ দেয় না। তাফসীরকারেরা এগুলো পাশাপাশি থাকতে দিয়েছেন, তাই এ লেখাও তিনটিই রাখছে, কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Little -hu Holds",
          "bn": "ছোট্ট ‘হু’ কাকে ধরে আছে"
        },
        "p": [
          {
            "en": "Most of the commentaries consulted here make the pronoun point back to the record of 83:20. At-Tabari says the near ones witness that written book, written with Allah's guarantee to the righteous among His servants of safety from the Fire and of winning the Garden. As-Sa'di speaks of their inscribed book. Al-Baghawi says they witness and attend that written thing, or that book, when it is taken up to 'Illiyyin. The Muyassar calls the book of the righteous written and settled, with nothing added to it and nothing taken from it.",
            "bn": "সংগ্রহ করা তাফসীরগুলোর বেশির ভাগ ‘হু’-কে ফিরিয়ে নেয় ৮৩:২০ আয়াতের খাতার দিকে। তাবারী বলেন, নৈকট্যপ্রাপ্তরা প্রত্যক্ষ করে সেই লিখিত কিতাব, যাতে লেখা আছে আল্লাহর বান্দাদের মধ্যে সৎলোকের জন্য জাহান্নাম থেকে আল্লাহর দেওয়া নিরাপত্তা আর জান্নাত লাভের কথা। সা'দী বলেন তাদের লিখিত কিতাবের কথা। বাগাভী বলেন, সেই লেখা বা সেই কিতাব যখন ইল্লিয়্যীনে তুলে নেওয়া হয়, তারা তা প্রত্যক্ষ করে এবং তার কাছে হাজির থাকে। মুয়াসসারের ভাষায় সৎলোকদের কিতাব লেখা হয়ে চূড়ান্ত হয়ে গেছে, তাতে কিছু যোগও হয় না, কিছু কমেও না।"
          },
          {
            "en": "Al-Qurtubi frames the object a little differently. In his first sentence, the near ones of every heaven among the angels witness 'amal al-abrar, the deeds of the righteous. At the close of his comment, after a report taken up in a later section, he glosses the verse again as they witness their writing, kitabatahum. For him, then, what is witnessed is the deed and the writing of it together. The shift is small, but it is there in the text, and it keeps the record tied to what the righteous actually did.",
            "bn": "কুরতুবী ‘তা’-কে একটু ভিন্নভাবে ধরেন। তাঁর প্রথম বাক্যে প্রতিটি আসমানের নৈকট্যপ্রাপ্ত ফেরেশতারা প্রত্যক্ষ করে আমালুল আবরার, সৎলোকদের আমল। মন্তব্যের শেষে, এক বর্ণনার পর যা নিয়ে পরের এক অংশে কথা হবে, তিনি আবার বলেন: তারা তাদের লেখা প্রত্যক্ষ করে, কিতাবাতাহুম। তাঁর কাছে তাই প্রত্যক্ষ করার বিষয় আমল আর সেই আমলের লিখিত রূপ, দুটো একসঙ্গে। পার্থক্যটা ছোট, তবে লেখায় তা আছে। আর এতে খাতাটা বাঁধা থাকে সৎলোকেরা বাস্তবে যা করেছে তার সঙ্গে।"
          },
          {
            "en": "Ma'arif al-Qur'an sets out a second possibility. If shuhud is taken in the sense of being present, it says, the pronoun refers to 'illiyyin instead of the register, and those brought near would be righteous people, not angels. The verse would then mean that the souls of those near to Allah are present in 'illiyyin. Ma'arif's first explanation, which it credits to al-Qurtubi, is the other: the record of the righteous is in the custody of angels near to Allah. Both readings are kept here, with neither preferred.",
            "bn": "মাআরিফুল কুরআন আরেকটি সম্ভাবনার কথা তোলে। তার বক্তব্য, শুহূদকে যদি উপস্থিত থাকা অর্থে নেওয়া হয়, তবে ‘হু’ ফিরবে খাতার দিকে নয়, ইল্লিয়্যীনের দিকে। তখন নৈকট্যপ্রাপ্তরা ফেরেশতা নন, বরং সৎ মানুষেরা। আয়াতের অর্থ দাঁড়াবে: আল্লাহর নৈকট্যপ্রাপ্তদের রূহ ইল্লিয়্যীনে উপস্থিত থাকে। তবে মাআরিফের প্রথম ব্যাখ্যা অন্যটি, আর সেটি সে কুরতুবীর বরাতে দেয়: সৎলোকদের আমলনামা আল্লাহর নিকটবর্তী ফেরেশতাদের হেফাজতে থাকে। এখানে দুটি পাঠই রাখা হলো, কোনোটিকে প্রাধান্য না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Are Those Brought Near",
          "bn": "নৈকট্যপ্রাপ্ত কারা"
        },
        "p": [
          {
            "en": "Al-muqarrabun means those brought near, and the texts consulted here mostly fill the word in as angels. At-Tabari's own gloss is the near ones of His angels, from every heaven of the seven heavens, and he adds that the people of interpretation said something to the same effect. He then lists them. Qatada, in his chain, says: of the angels of Allah. Ibn Zayd says simply: the angels. Ibn Kathir's Arabic text also gives Qatada's gloss as the angels, stated without any qualifier.",
            "bn": "আল মুকাররাবূন মানে যাদের কাছে টেনে নেওয়া হয়েছে। সংগ্রহ করা লেখাগুলো বেশির ভাগ ক্ষেত্রে এ শব্দের অর্থ করে ফেরেশতা। তাবারীর নিজের ব্যাখ্যা: সাতটি আসমানের প্রতিটি থেকে আল্লাহর নৈকট্যপ্রাপ্ত ফেরেশতারা। সঙ্গে তিনি জানান, তাফসীরের আলেমরাও প্রায় এ কথাই বলেছেন, তারপর তাঁদের নাম আনেন। তাঁর সনদে কাতাদা বলেন: আল্লাহর ফেরেশতাদের মধ্য থেকে। ইবন যায়দ সংক্ষেপে বলেন: ফেরেশতারা। ইবন কাসীরের আরবি তাফসীরেও কাতাদার ব্যাখ্যা একই, ফেরেশতারা, কোনো শর্ত ছাড়া।"
          },
          {
            "en": "On Ibn 'Abbas the two books carry different wordings. At-Tabari's chain to Ibn 'Abbas has him say: all the people of heaven, kull ahl as-sama'. Ibn Kathir, citing al-'Awfi from Ibn 'Abbas, has: the near ones of every heaven witness it. Ad-Dahhak, in at-Tabari's list, joins the two ideas: the near ones of the people of every heaven witness it. The texts consulted here give no way to decide which wording of Ibn 'Abbas is the earlier, so both are reported as each book gives them.",
            "bn": "ইবন আব্বাস (রাঃ)-এর কথা দুটি কিতাবে দুই রকম শব্দে এসেছে। তাবারীর সনদে তিনি বলেন: আসমানের সব অধিবাসী, কুল্লু আহলিস সামা। ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: প্রতিটি আসমানের নৈকট্যপ্রাপ্তরা তা প্রত্যক্ষ করে। তাবারীর তালিকায় দাহহাক দুটি কথাকে মিলিয়ে দেন: প্রতিটি আসমানের অধিবাসীদের মধ্যে যারা নৈকট্যপ্রাপ্ত, তারা তা প্রত্যক্ষ করে। ইবন আব্বাস (রাঃ)-এর কোন শব্দ আগের, সংগ্রহ করা লেখা থেকে তা বলার উপায় নেই। তাই প্রতিটি কিতাব যেভাবে দিয়েছে, সেভাবেই দুটি রাখা হলো।"
          },
          {
            "en": "The remaining commentators narrow or widen the circle in their own ways. Al-Baghawi says they are the angels who are in 'Illiyyin. The Muyassar says the near ones from among the angels of every heaven. Al-Qurtubi's first gloss is the near ones of every heaven from among the angels. So most of the texts consulted here agree that the witnesses are angels, and they differ over which angels: those of each heaven, all the people of heaven, or those who dwell in 'Illiyyin itself.",
            "bn": "বাকি তাফসীরকারেরা বৃত্তটা নিজের মতো করে ছোট বা বড় করেন। বাগাভী বলেন, তারা ইল্লিয়্যীনে থাকা ফেরেশতা। মুয়াসসার বলে, প্রতিটি আসমানের ফেরেশতাদের মধ্যে যারা নৈকট্যপ্রাপ্ত। কুরতুবীর প্রথম ব্যাখ্যাও প্রায় তাই: ফেরেশতাদের মধ্যে প্রতিটি আসমানের নৈকট্যপ্রাপ্তরা। ফলে সংগ্রহ করা লেখাগুলোর বেশির ভাগ একমত যে সাক্ষীরা ফেরেশতা। মতভেদ শুধু কোন ফেরেশতা, তা নিয়ে: প্রতিটি আসমানের নৈকট্যপ্রাপ্তরা, আসমানের সব অধিবাসী, নাকি যারা খোদ ইল্লিয়্যীনে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wider Company of Witnesses",
          "bn": "সাক্ষীদের আরও বড় দল"
        },
        "p": [
          {
            "en": "As-Sa'di widens the company further than anyone else in the texts consulted here. Their inscribed book, he writes, is witnessed by those brought near from among the noble angels, and by the souls of the prophets, the siddiqun and the martyrs. He then adds a line about the righteous themselves: Allah raises the mention of them in al-mala' al-a'la, the highest assembly. In his reading the record is not only kept and seen; the people it belongs to are spoken of with honour where the near ones gather.",
            "bn": "সংগ্রহ করা লেখাগুলোর মধ্যে সাক্ষীদের দল সবচেয়ে বড় করেন সা'দী। তিনি লেখেন, তাদের লিখিত কিতাব প্রত্যক্ষ করে সম্মানিত ফেরেশতাদের মধ্যে যারা নৈকট্যপ্রাপ্ত তারা, আর নবী, সিদ্দীক ও শহীদদের রূহ। তারপর সৎলোকদের নিয়ে তিনি আরেকটি কথা যোগ করেন: আল্লাহ আল মালাউল আ'লা, অর্থাৎ ঊর্ধ্বজগতের সভায় তাদের নাম উঁচু করে উল্লেখ করেন। তাঁর পাঠে আমলনামা শুধু সংরক্ষিত আর দৃষ্ট নয়। যাদের আমলনামা, নৈকট্যপ্রাপ্তদের মজলিসে তাদের কথা সম্মানের সঙ্গে আলোচিত হয়।"
          },
          {
            "en": "Ma'arif's second reading, in which the near ones are righteous souls present in 'illiyyin, is supported there with a narration in Sahih Muslim from 'Abdullah ibn Mas'ud about the souls of the martyrs. The narration was confirmed in Muslim, but it is long, and it was given to explain a different verse, so it is not quoted in part here. No commentary consulted here attaches a hadith to this verse itself. Ma'arif then moves into a long discussion of where souls abide after death, which it closes with: and Allah knows best.",
            "bn": "মাআরিফের দ্বিতীয় পাঠে নৈকট্যপ্রাপ্তরা হলেন ইল্লিয়্যীনে উপস্থিত সৎলোকদের রূহ। এর সমর্থনে মাআরিফ আনে সহীহ মুসলিমের এক বর্ণনা, আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে, শহীদদের রূহ সম্পর্কে। বর্ণনাটি মুসলিমে মিলিয়ে দেখা হয়েছে। তবে তা দীর্ঘ, আর তা এসেছে অন্য এক আয়াতের ব্যাখ্যায়, তাই এখানে আংশিক উদ্ধৃতি দেওয়া হলো না। এই আয়াতের সঙ্গেই সরাসরি কোনো হাদিস সংগ্রহ করা কোনো তাফসীর জুড়ে দেয়নি। এরপর মাআরিফ মৃত্যুর পর রূহ কোথায় থাকে, তা নিয়ে দীর্ঘ আলোচনায় যায়, আর শেষ করে এ কথায়: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wahb and Ibn Ishaq on Israfil",
          "bn": "ইসরাফীল প্রসঙ্গে ওয়াহব ও ইবন ইসহাক"
        },
        "p": [
          {
            "en": "After his first gloss, al-Qurtubi records a narrower reading: Wahb and Ibn Ishaq said that al-muqarrabun here is Israfil (AS). Their account runs as follows. When the believer does a righteous deed, the angels ascend with the scroll, and it has a light that gleams in the heavens like the light of the sun on the earth, until they bring it to Israfil, who seals it and writes. That, they say, is the meaning of yashhaduhu al-muqarrabun: he witnesses their writing.",
            "bn": "প্রথম ব্যাখ্যার পর কুরতুবী আরও সংকীর্ণ এক পাঠ উল্লেখ করেন। ওয়াহব ও ইবন ইসহাক বলেছেন, এখানে আল মুকাররাবূন মানে ইসরাফীল (আঃ)। তাঁদের বর্ণনা এরকম: মুমিন কোনো নেক আমল করলে ফেরেশতারা তার সহীফা নিয়ে উপরে ওঠে। আসমানগুলোতে তার এক আলো ঝলমল করে, যেমন জমিনে সূর্যের আলো। এভাবে তারা তা ইসরাফীল (আঃ)-এর কাছে পৌঁছে দেয়, আর তিনি তাতে মোহর দেন ও লেখেন। তাঁদের মতে ইয়াশহাদুহুল মুকাররাবূন কথার মানে এটাই: তিনি তাদের লেখা প্রত্যক্ষ করেন।"
          },
          {
            "en": "This needs to be held as it comes. In the text consulted here it is the statement of Wahb and Ibn Ishaq, attributed to them and not to the Prophet ﷺ, and al-Qurtubi places it after the reading he gives first. It describes the unseen, so this article reports it as al-Qurtubi reports it and adds nothing to it. It also stands apart in its shape: it is the only gloss in the texts consulted here that takes the plural al-muqarrabun to mean a single named angel.",
            "bn": "বর্ণনাটি যেভাবে এসেছে, সেভাবেই ধরে রাখা দরকার। সংগ্রহ করা লেখায় এটি ওয়াহব ও ইবন ইসহাকের কথা, তাঁদের নামেই বলা, নবী ﷺ-এর নামে নয়। কুরতুবীও এটিকে রেখেছেন নিজের প্রথম ব্যাখ্যার পরে। বিষয়টি গায়েবের, তাই এ লেখা কুরতুবী যেভাবে বলেছেন সেভাবেই জানাচ্ছে, নিজের থেকে কিছু যোগ করছে না। গঠনের দিক থেকেও এটি আলাদা। আল মুকাররাবূন শব্দটি বহুবচন, অথচ সংগ্রহ করা লেখাগুলোর মধ্যে একমাত্র এই ব্যাখ্যাই একে একজন নির্দিষ্ট ফেরেশতা বলে বুঝেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds Nobody Here Noticed",
          "bn": "যে আমল এখানে কারও চোখে পড়েনি"
        },
        "p": [
          {
            "en": "Laid side by side, the commentaries consulted here differ on the verb, on the pronoun and on who the near ones are, yet they share a single feature: none of them places the witnesses among the people on earth. The angels of every heaven, all the people of heaven, the angels in 'Illiyyin, the souls of prophets and martyrs, Israfil (AS) in the report of Wahb and Ibn Ishaq: every gloss looks upward and near. The verse speaks of the record of the righteous and of who witnesses it, and says nothing of who on earth saw their deeds.",
            "bn": "সংগ্রহ করা তাফসীরগুলো পাশাপাশি রাখলে দেখা যায়, ক্রিয়ার অর্থে, ‘হু’-এর লক্ষ্যে আর নৈকট্যপ্রাপ্তদের পরিচয়ে তাদের মতভেদ আছে। তবু একটি কথায় সবাই এক: তাঁদের কেউ সাক্ষীদের দুনিয়ার মানুষের মধ্যে রাখেননি। প্রতিটি আসমানের ফেরেশতা, আসমানের সব অধিবাসী, ইল্লিয়্যীনের ফেরেশতা, নবী ও শহীদদের রূহ, ওয়াহব ও ইবন ইসহাকের বর্ণনায় ইসরাফীল (আঃ)। প্রতিটি ব্যাখ্যার দৃষ্টি উপরের দিকে, নৈকট্যের দিকে। আয়াত বলে সৎলোকদের আমলনামার কথা আর কারা তা প্রত্যক্ষ করে তার কথা। দুনিয়ায় কে তাদের আমল দেখেছে, সে নিয়ে কিছুই বলে না।"
          },
          {
            "en": "That is where the verse meets an ordinary day. Much of what a believer does is seen by no person at all: a prayer in the night, charity given without a name attached, patience that nobody learned about. If, as at-Tabari puts it, the record of the righteous carries Allah's guarantee of safety from the Fire and of winning the Garden, then the worth of such a deed does not wait on an audience. In the verse, those brought near attend the register, and the crowd is simply not mentioned.",
            "bn": "এখানেই আয়াতটি আমাদের সাধারণ দিনের সঙ্গে এসে মেলে। মুমিনের অনেক আমল কোনো মানুষই দেখে না। রাতের নামাজ, নাম না জানিয়ে দেওয়া সদকা, এমন সবর যার খবর কেউ পায়নি। তাবারী যেমন বলেন, সৎলোকের আমলনামায় যদি লেখা থাকে জাহান্নাম থেকে আল্লাহর দেওয়া নিরাপত্তা আর জান্নাত লাভের কথা, তবে এমন আমলের মূল্য দর্শকের অপেক্ষায় বসে থাকে না। আয়াতে খাতার কাছে হাজির থাকে নৈকট্যপ্রাপ্তরা। ভিড়ের কথা সেখানে আসেইনি।"
          },
          {
            "en": "As-Sa'di's reading adds a quiet honour to the record: Allah raises the mention of the righteous in the highest assembly. On that reading, a servant whose good is unnoticed in this world is spoken of where the near ones gather. The word al-muqarrabun returns at 83:28, in the passage that follows this verse, and that verse has its own reflection. Here it is enough to hold what these two words give: the register of the righteous is not left unattended.",
            "bn": "সা'দীর পাঠ আমলনামার সঙ্গে এক নীরব সম্মানও যোগ করে: আল্লাহ ঊর্ধ্বজগতের সভায় সৎলোকদের নাম উঁচু করে উল্লেখ করেন। সেই পাঠ অনুযায়ী, যে বান্দার ভালো কাজ দুনিয়ায় কারও চোখে পড়ে না, নৈকট্যপ্রাপ্তদের মজলিসে তার কথা ওঠে। আল মুকাররাবূন শব্দটি আবার আসে ৮৩:২৮ আয়াতে, এই আয়াতের পরের অংশে। সে আয়াতের ভাবনা আলাদা। এখানে এই দুটি শব্দ যা দেয়, তা ধরে রাখাই যথেষ্ট: সৎলোকদের খাতা কখনো একা পড়ে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope Without a Verdict",
          "bn": "রায় নয়, আশা"
        },
        "p": [
          {
            "en": "The verse speaks only of what it names: a register of the righteous, kept high and witnessed by those brought near, set against the register of the wicked earlier in the surah. It hands nobody the knowledge of whose record lies where. It licenses nothing against any living person or community, as if a believer could point at a neighbour and assign him to Sijjin, and it gives nobody the right to claim 'Illiyyin for himself either. Those brought near see the register; the rest of us do not.",
            "bn": "আয়াতটি তা-ই বর্ণনা করে, যা তার ভাষায় আছে: সৎলোকদের আমলনামা, উঁচুতে রাখা, নৈকট্যপ্রাপ্তরা যার সাক্ষী। সূরার আগের অংশে পাপাচারীদের আমলনামার বিপরীতে তা দাঁড়িয়ে আছে। কার আমলনামা কোথায়, সে জ্ঞান আয়াত কাউকে দেয় না। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশীর দিকে আঙুল তুলে তাকে সিজ্জীনে পাঠিয়ে দেওয়ার অধিকার কারও নেই। নিজের জন্য ইল্লিয়্যীন দাবি করার অধিকারও নেই। খাতা দেখে নৈকট্যপ্রাপ্তরা, আমরা দেখি না।"
          },
          {
            "en": "What the verse leaves the reader with is work and hope held together. The Muyassar calls the book of the righteous written and settled, with nothing added and nothing taken away. While a life is still being lived, the deeds that go into it are still within reach. A deed done for Allah alone, with nobody watching, is the kind of entry this passage invites the reader to want, so that the record it belongs to may be among those the near ones witness.",
            "bn": "আয়াতটি পাঠকের হাতে তুলে দেয় আমল আর আশা, দুটো একসঙ্গে। মুয়াসসার বলে, সৎলোকদের কিতাব লেখা হয়ে চূড়ান্ত, তাতে কিছু যোগও হয় না, কিছু কমেও না। জীবন যতক্ষণ চলছে, খাতায় কোন আমল উঠবে তা এখনো মানুষের হাতে। কেউ দেখছে না, এমন সময়ে শুধু আল্লাহর জন্য করা আমল: এই অংশ পাঠককে এমন লেখাই চাইতে ডাকে, যাতে তার খাতা হয় সেই খাতাগুলোর একটি, যা নৈকট্যপ্রাপ্তরা প্রত্যক্ষ করে।"
          }
        ]
      }
    ]
  },
  "83:22": {
    "sections": [
      {
        "h": {
          "en": "From the Register to Its Owners",
          "bn": "খাতা থেকে খাতার মালিকের দিকে"
        },
        "p": [
          {
            "en": "Inna al-abrara lafi na'im: indeed, the righteous will be in bliss. Four Arabic words, and the passage turns on them. Since 83:18 the surah has been speaking about a document: the record of the righteous is in 'Illiyyun, a register inscribed, witnessed by those brought near. This verse no longer mentions a record. The subject is now the people themselves, al-abrar, and the predicate is not a place where a book is kept but a state in which they live.",
            "bn": "ইন্নাল আবরারা লাফী নাঈম: নিশ্চয়ই পুণ্যবানরা থাকবে অফুরন্ত সুখে। আরবিতে মাত্র চারটি শব্দ, অথচ গোটা অংশটা এখানে এসে মোড় নেয়। ৮৩:১৮ থেকে সূরাটি কথা বলছিল একটি দলিল নিয়ে: পুণ্যবানদের আমলনামা ইল্লিয়্যীনে, এক লিখিত খাতা, আল্লাহর নৈকট্যপ্রাপ্তরা যার সাক্ষী। এই আয়াতে আমলনামার কথা আর নেই। এবার বাক্যের কেন্দ্রে মানুষগুলো নিজেরাই, আল-আবরার। আর তাদের সম্পর্কে যা বলা হলো, তা কোনো খাতা রাখার জায়গা নয়। তা এমন এক অবস্থা, যার ভেতরে তারা বাস করবে।"
          },
          {
            "en": "As-Sa'di names the move in a single clause: once He had mentioned their book, He mentioned that they are in na'im. The order he notices is worth keeping. First the account is settled and set high; then those it belongs to are shown at ease. A reader who has just been told that every deed is written down is told, in the next breath, where a good record leads. The reflection on 83:21 dwells on the witnesses; this page stays with the bliss.",
            "bn": "সা'দী এই মোড়টা এক বাক্যেই ধরিয়ে দেন: তাদের কিতাবের কথা বলার পর আল্লাহ বললেন, তারা নাঈমে থাকবে। তিনি যে ক্রমটা লক্ষ করেছেন, সেটা মনে রাখার মতো। আগে হিসাবটা চূড়ান্ত হয়ে উঁচুতে রাখা হলো, তারপর দেখানো হলো সেই হিসাবের মালিকদের, যারা আছে আরামে। পাঠক এইমাত্র জেনেছেন, প্রতিটি আমল লিখে রাখা হয়। পরের নিঃশ্বাসেই তাঁকে জানানো হচ্ছে, ভালো আমলনামা কোথায় নিয়ে যায়। ৮৩:২১ আয়াতের আলোচনা সাক্ষীদের নিয়ে; এখানে কথা শুধু সেই সুখ নিয়ে।"
          },
          {
            "en": "The verse also works as a heading. What na'im holds is unfolded over the next six verses: couches and looking in 83:23, a brightness on their faces in 83:24, a sealed drink in 83:25 and 83:26, and the spring of Tasnim in 83:27 and 83:28. Each of those verses carries its own detail and its own questions. This page stays with the four words in front of it, and points ahead to the rest only where the four words need it.",
            "bn": "আয়াতটি একটা শিরোনামের কাজও করে। নাঈমের ভেতরে কী আছে, তা খুলে বলা হয়েছে পরের ছয়টি আয়াতে: ৮৩:২৩ আয়াতে আসন আর তাকিয়ে দেখা, ৮৩:২৪ আয়াতে মুখের উজ্জ্বলতা, ৮৩:২৫ ও ৮৩:২৬ আয়াতে সীলমোহর-আঁটা পানীয়, আর ৮৩:২৭ ও ৮৩:২৮ আয়াতে তাসনীমের ঝরনা। ওই আয়াতগুলোর প্রতিটির নিজস্ব খুঁটিনাটি আছে, নিজস্ব প্রশ্নও আছে। এই লেখা থাকবে সামনের চারটি শব্দের সঙ্গেই। পরের অংশের দিকে ইঙ্গিত করবে শুধু তখন, যখন এই চার শব্দ বুঝতে তা দরকার হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Marks of Assurance",
          "bn": "নিশ্চয়তার দুই চিহ্ন"
        },
        "p": [
          {
            "en": "The sentence is built for assurance. It opens with inna, indeed, and its predicate carries a second marker of emphasis, the la- fused to fi in lafi. Those first addressed by this surah include, as 83:10 to 83:13 describe, people who denied the Day of Judgement and called the verses recited to them tales of the ancients. The promise is pressed on such listeners as firmly as the warnings were.",
            "bn": "বাক্যটির গড়নেই নিশ্চয়তা। শুরুতে আছে ইন্না, নিশ্চয়ই। আর বিধেয়ের গায়ে আছে জোর দেওয়ার দ্বিতীয় চিহ্ন, লাফী শব্দের ভেতরে ফী-র সঙ্গে জুড়ে থাকা লা। এই সূরার প্রথম শ্রোতাদের মধ্যে এমন লোকও ছিল, যাদের কথা ৮৩:১০ থেকে ৮৩:১৩ আয়াতে এসেছে: তারা বিচারদিবসকে মিথ্যা বলত, আর তাদের সামনে আয়াত পড়া হলে বলত, এগুলো আগের লোকদের কিসসা। সতর্কবাণী যতটা দৃঢ়ভাবে তাদের সামনে রাখা হয়েছিল, প্রতিশ্রুতিও রাখা হলো ঠিক ততটাই দৃঢ়ভাবে।"
          },
          {
            "en": "The preposition is fi, in. The righteous are not said to own na'im, or merely to receive it, but to be in it, as a person is inside a garden or a house. Al-Qurtubi and the Muyassar both read it so, placing the righteous in the gardens, or the Garden, as they enjoy it. The same fi placed the record of the wicked in Sijjin at 83:7 and that of the righteous in 'Illiyyun at 83:18. Na'im is also indefinite here: the verse names the bliss before saying anything of what it contains.",
            "bn": "অব্যয়টি হলো ফী, অর্থাৎ ভেতরে। বলা হয়নি যে পুণ্যবানরা নাঈমের মালিক হবে, কিংবা শুধু তা হাতে পাবে। বলা হয়েছে, তারা থাকবে তার ভেতরে, যেমন মানুষ থাকে বাগানের ভেতরে বা ঘরের ভেতরে। কুরতুবী ও মুয়াসসার দুজনেই এভাবে পড়েছেন: পুণ্যবানরা জান্নাতে, সেখানে তারা সুখ ভোগ করছে। এই ফী দিয়েই ৮৩:৭ আয়াতে পাপাচারীদের আমলনামা রাখা হয়েছিল সিজ্জীনে, আর ৮৩:১৮ আয়াতে পুণ্যবানদেরটা ইল্লিয়্যীনে। নাঈম শব্দটি এখানে অনির্দিষ্টও। ভেতরে কী আছে তার কিছু বলার আগেই আয়াত সুখটার নাম বলে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Root, Two Vowels",
          "bn": "এক ধাতু, দুই উচ্চারণ"
        },
        "p": [
          {
            "en": "Al-Qurtubi explains the word through its family. Lafi na'im, he writes, means in ni'ma, a blessing. He then adds a note on a near relative: na'ma, with the a-vowel, means tan'im, being given a soft and pleasant life. People say na''amahu llah and na'amahu, Allah granted him ease, and then tana''ama, he lived in that ease; a woman kept in comfort is called muna''ama or muna'ama, both with one meaning. His gloss then closes: the righteous are in the gardens, yatana''amun, living at ease.",
            "bn": "কুরতুবী শব্দটি বুঝিয়েছেন তার পরিবার ধরে। তিনি লেখেন, লাফী নাঈম মানে নিয়ামতের মধ্যে, অর্থাৎ অনুগ্রহের মধ্যে। তারপর পাশের এক শব্দের কথা জুড়ে দেন: প্রথম অক্ষরে আ-কার দিয়ে উচ্চারিত না'মা মানে তান'ঈম, কাউকে কোমল ও আরামের জীবন দেওয়া। আরবরা বলে, না''আমাহুল্লাহ বা না'আমাহু, আল্লাহ তাকে আরাম দিলেন; তারপর তানা''আমা, সে সেই আরামে জীবন কাটাল। যে নারীকে স্বাচ্ছন্দ্যে রাখা হয়, তাকে বলা হয় মুনা''আমা বা মুনা'আমা, দুটোর অর্থ একই। শেষে তাঁর ব্যাখ্যা দাঁড়ায় এই: পুণ্যবানরা জান্নাতে থাকবে, ইয়াতানা''আমূন, অর্থাৎ সুখে-আরামে।"
          },
          {
            "en": "The Muyassar reaches for the same verb. The people of truthfulness and obedience, it says, are in the Garden, yatana''amun, enjoying its bliss. So one of the longest commentaries and one of the shortest both turn the noun into a verb of living. On their reading na'im is not a single gift handed over at a gate. It is the ease in which a person goes on living, day after day. Blessing, ease and delight in this family of words all grow from one root, n-'-m.",
            "bn": "মুয়াসসারও একই ক্রিয়াপদ বেছে নিয়েছে। সেখানে বলা হয়েছে, সত্যবাদিতা ও আনুগত্যের মানুষেরা জান্নাতে থাকবে, ইয়াতানা''আমূন, তার সুখ উপভোগ করবে। অর্থাৎ সবচেয়ে দীর্ঘ তাফসীরগুলোর একটি আর সবচেয়ে সংক্ষিপ্তগুলোর একটি, দুটোই বিশেষ্যটাকে বেঁচে থাকার ক্রিয়ায় রূপ দিয়েছে। তাদের পড়ায় নাঈম কোনো দরজায় দাঁড়িয়ে হাতে তুলে দেওয়া একটিমাত্র উপহার নয়। এ এমন এক আরাম, যার মধ্যে মানুষ দিনের পর দিন বেঁচে থাকে। এই শব্দপরিবারের অনুগ্রহ, আরাম আর আনন্দ, সবই জন্মেছে একই ধাতু নূন-আইন-মীম থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "When, How Long, How Wide",
          "bn": "কখন, কতদিন, কতটা জুড়ে"
        },
        "p": [
          {
            "en": "Ibn Kathir adds what the other glosses leave implicit. In his Arabic note, the verse means that on the Day of Resurrection they are in na'im muqim, a bliss that stays, and in gardens holding fadl 'amim, a favour that reaches everywhere. The English abridgement of his commentary renders this as eternal pleasure and gardens that contain comprehensive bounties, and also sets it on the Day of Judgement. Three things are fixed in one short sentence: a time, a duration and a breadth.",
            "bn": "অন্যরা যা উহ্য রেখেছেন, ইবনু কাসীর তা খুলে বলেন। তাঁর আরবি ব্যাখ্যায় আয়াতের অর্থ: কিয়ামতের দিন তারা থাকবে নাঈমে মুকীমে, এমন সুখে যা স্থায়ী, আর এমন জান্নাতে, যেখানে আছে ফাদলুন আমীম, সবদিক ছেয়ে থাকা অনুগ্রহ। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও একে বলেছে চিরস্থায়ী সুখ আর সর্বব্যাপী নিয়ামতে ভরা বাগান, এবং সেটিকেও রেখেছে বিচারদিবসে। ছোট্ট একটি বাক্যে তিনটি জিনিস স্থির হয়ে গেল: সময়, স্থায়িত্ব আর বিস্তার।"
          },
          {
            "en": "The time matters for how the verse is heard. The bliss is placed on the Day of Resurrection, the very Day the deniers of 83:11 rejected. The duration answers a worry that every pleasure in this life carries, the knowledge that it will end. Muqim, from the family of iqama, staying, describes a bliss that does not pack up and leave. At-Tabari says the same in his own words: na'im da'im, a lasting bliss that does not pass away on the Day of Resurrection, and that is their bliss in the gardens.",
            "bn": "শ্রোতা আয়াতটা কীভাবে শুনবে, তাতে সময়ের কথাটা গুরুত্বপূর্ণ। সুখটা রাখা হয়েছে কিয়ামতের দিনে, ঠিক সেই দিনে, যাকে ৮৩:১১ আয়াতের অস্বীকারকারীরা মিথ্যা বলেছিল। স্থায়িত্বের কথাটা জবাব দেয় এমন এক দুশ্চিন্তার, যা দুনিয়ার প্রতিটি আনন্দের সঙ্গে লেগে থাকে: একদিন এটা শেষ হয়ে যাবে। মুকীম শব্দটি ইকামা, অর্থাৎ থেকে যাওয়া, এই পরিবারের। এমন সুখ, যা গাঁটরি বেঁধে চলে যায় না। তাবারীও নিজের ভাষায় একই কথা বলেন: নাঈমুন দাইম, কিয়ামতের দিন এমন স্থায়ী সুখ, যা কখনো ফুরোয় না; আর সেটাই জান্নাতে তাদের সুখ।"
          },
          {
            "en": "As-Sa'di supplies the breadth of the person. Na'im, he says, is a comprehensive name, ism jami', for the bliss of the heart, of the spirit and of the body. The same three words return in the reflection on 52:17, which follows them further. Here it is enough to set his line beside Ibn Kathir's. One measures how long the bliss lasts and how far its favour spreads; the other, how much of a person it reaches. They do not disagree. They measure the same word along different lines.",
            "bn": "মানুষের কতটা জুড়ে এই সুখ, সেটা বলেন সা'দী। তাঁর মতে নাঈম এক ব্যাপক নাম, ইসমুন জামি', যা অন্তরের সুখ, রূহের সুখ আর দেহের সুখ, তিনটিকেই ধারণ করে। এই তিনটি শব্দ ৫২:১৭ আয়াতের আলোচনাতেও এসেছে, সেখানে বিষয়টা আরও এগিয়েছে। এখানে শুধু তাঁর কথাটা ইবনু কাসীরের পাশে রাখাই যথেষ্ট। একজন মাপছেন সুখটা কতকাল টিকবে আর অনুগ্রহ কতদূর ছড়াবে। অন্যজন মাপছেন, তা মানুষের কতখানি ছুঁয়ে যাবে। তাঁদের মধ্যে কোনো বিরোধ নেই। একই শব্দকে তাঁরা মেপেছেন ভিন্ন ভিন্ন দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Truthful and Obedient",
          "bn": "সত্যবাদী ও অনুগত"
        },
        "p": [
          {
            "en": "Who are al-abrar? Al-Qurtubi and the Muyassar give the same answer in the same words: ahl as-sidq wa at-ta'a, the people of truthfulness and obedience. The reflection on 83:18 sets out other definitions, among them al-Hasan's saying that the abrar harm nothing, not even the smallest ants. Here the two commentators settle on a pair, and the pair is telling. Truthfulness lives first in the heart and on the tongue; obedience shows in the hands and in how the hours of a day are spent.",
            "bn": "আল-আবরার কারা? কুরতুবী আর মুয়াসসার একই উত্তর দিয়েছেন, একই শব্দে: আহলুস সিদকি ওয়াত তা'আহ, সত্যবাদিতা ও আনুগত্যের মানুষ। ৮৩:১৮ আয়াতের আলোচনায় আরও কিছু সংজ্ঞা এসেছে, তার একটি হাসানের কথা: আবরার তারা, যারা কোনো কিছুকে কষ্ট দেয় না, ছোট্ট পিঁপড়াকেও না। এখানে দুই মুফাসসির একটি জোড়ায় এসে থেমেছেন, আর জোড়াটা অনেক কিছু বলে। সত্যবাদিতার প্রথম ঠিকানা অন্তর আর জবান। আনুগত্য দেখা যায় হাতের কাজে, আর দিনের সময়গুলো কীভাবে কাটে তাতে।"
          },
          {
            "en": "The pairing asks for both halves. A person can be honest in speech and careless of duty, or careful in outward duty while false within. The name the two commentators give belongs to those in whom both hold together. The verse itself does not reduce the name to a checklist, and it does not say how many people bear it. It describes a kind of person and promises that kind a bliss, which leaves each reader with a question about himself rather than about anyone else.",
            "bn": "জোড়াটা দুটো অংশই চায়। কেউ কথায় সৎ অথচ দায়িত্বে উদাসীন হতে পারে। আবার কেউ বাইরের দায়িত্বে যত্নশীল, অথচ ভেতরে অসৎ। দুই মুফাসসির যে নাম দিয়েছেন, তা তাদের, যাদের মধ্যে দুটোই একসঙ্গে টিকে থাকে। আয়াত নিজে এই নামকে কোনো তালিকায় নামিয়ে আনেনি, কতজন এ নামের যোগ্য তাও বলেনি। সে এক ধরনের মানুষের বর্ণনা দেয়, আর সেই ধরনের মানুষকে সুখের প্রতিশ্রুতি দেয়। ফলে প্রত্যেক পাঠকের সামনে প্রশ্ন দাঁড়ায় তার নিজেকে নিয়ে, অন্য কাউকে নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard Before in al-Infitar",
          "bn": "ইনফিতারে আগেই শোনা"
        },
        "p": [
          {
            "en": "The four words are not new to a reader of the last part of the Qur'an. Surah al-Infitar, which stands just before this surah, contains them exactly: inna al-abrara lafi na'im, at 82:13. There the next verse answers at once, wa inna al-fujjara lafi jahim, and indeed the wicked will be in a blaze, at 82:14. The two fates stand in adjacent verses, one sentence each. Al-Mutaffifin repeats the first sentence word for word but builds a longer structure around it.",
            "bn": "কুরআনের শেষ অংশ যিনি পড়েন, তাঁর কাছে এই চারটি শব্দ নতুন নয়। এ সূরার ঠিক আগের সূরা আল-ইনফিতারে হুবহু এই বাক্য আছে, ৮২:১৩ আয়াতে: ইন্নাল আবরারা লাফী নাঈম। সেখানে পরের আয়াতই সঙ্গে সঙ্গে জবাব দেয়: ওয়া ইন্নাল ফুজ্জারা লাফী জাহীম, আর নিশ্চয়ই পাপাচারীরা থাকবে জ্বলন্ত আগুনে (৮২:১৪)। দুই পরিণতি সেখানে পাশাপাশি দুই আয়াতে, প্রতিটি একটি বাক্যে। আল-মুতাফফিফীন প্রথম বাক্যটা শব্দে শব্দে আবার বলে, তবে তার চারপাশে গড়ে তোলে আরও দীর্ঘ এক কাঠামো।"
          },
          {
            "en": "Here the wicked come first. At 83:7 their record is in Sijjin; at 83:15 they are veiled from their Lord that Day; at 83:16 they will enter and burn in al-jahim. Then the surah turns with kalla at 83:18 and runs the same course for the other side: the record of the righteous in 'Illiyyun, then the righteous themselves in na'im. Ibn Kathir, opening his note on that passage, says plainly that these are in a state opposite to that of the wicked.",
            "bn": "এখানে পাপাচারীদের কথা আসে আগে। ৮৩:৭ আয়াতে তাদের আমলনামা সিজ্জীনে; ৮৩:১৫ আয়াতে সেদিন তারা তাদের রব থেকে আড়ালে থাকবে; ৮৩:১৬ আয়াতে তারা প্রবেশ করবে জাহীমে, জ্বলবে তার আগুনে। তারপর ৮৩:১৮ আয়াতে কাল্লা দিয়ে সূরাটি মোড় নেয়, আর অন্য পক্ষের জন্য একই পথ ধরে এগোয়: পুণ্যবানদের আমলনামা ইল্লিয়্যীনে, তারপর পুণ্যবানরা নিজেরাই নাঈমে। ওই অংশের আলোচনা শুরু করতে গিয়ে ইবনু কাসীর সোজাসুজি বলেন, এদের অবস্থা পাপাচারীদের ঠিক বিপরীত।"
          },
          {
            "en": "The verbal echo is close. 83:16 reads thumma innahum lasalu al-jahim, then they will burn in the Fire; 83:22 reads inna al-abrara lafi na'im. Both open with inna and carry the la- of emphasis, and one ends in jahim, the other in na'im, two nouns of the same pattern. The verse describes what the text describes of the wicked and licenses nothing against any living person or community. The contrast is drawn so that each reader asks which course he is on, not to sort anyone else.",
            "bn": "শব্দের প্রতিধ্বনিটাও কাছাকাছি। ৮৩:১৬ আয়াত: সুম্মা ইন্নাহুম লাসালুল জাহীম, তারপর তারা আগুনে জ্বলবে। ৮৩:২২ আয়াত: ইন্নাল আবরারা লাফী নাঈম। দুটোই শুরু হয় ইন্না দিয়ে, দুটোতেই জোর দেওয়ার লা আছে। একটির শেষে জাহীম, অন্যটির শেষে নাঈম, দুটি শব্দই একই ওজনের। পাপাচারীদের বিষয়ে আয়াত শুধু তা-ই বর্ণনা করে, যা পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে সে কোনো অনুমতি দেয় না। বৈপরীত্যটা আঁকা হয়েছে, যাতে প্রত্যেক পাঠক নিজেকে জিজ্ঞেস করেন তিনি কোন পথে আছেন, অন্যদের ভাগ করে ফেলার জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bliss That Reaches the Face",
          "bn": "যে সুখ মুখে ফুটে ওঠে"
        },
        "p": [
          {
            "en": "After the heading comes the detail. At 83:23 the righteous are on couches, looking. What they look upon is one of the questions of that verse; the commentators give more than one answer there, and it is left to that verse to weigh them. What can be said from the text alone is that the next picture is of rest and attention together: they are seated, and their eyes are open to what they have been given.",
            "bn": "শিরোনামের পর আসে বিস্তারিত। ৮৩:২৩ আয়াতে পুণ্যবানরা আসনে বসে তাকিয়ে দেখছে। তারা কী দেখছে, সেটা ওই আয়াতের একটা প্রশ্ন। মুফাসসিররা সেখানে একাধিক উত্তর দিয়েছেন, আর সেগুলো যাচাইয়ের ভার ওই আয়াতেরই। শুধু পাঠ থেকেই এটুকু বলা যায়: পরের ছবিটা বিশ্রাম আর মনোযোগের, দুটো একসঙ্গে। তারা বসে আছে, আর তাদের চোখ খোলা, যা তাদের দেওয়া হয়েছে তার দিকে।"
          },
          {
            "en": "At 83:24 the word comes back, this time with the article: you will recognise in their faces nadrat an-na'im, the radiance of the bliss. The bliss named in four words here becomes visible on faces two verses later, now a bliss already introduced. Then come the sealed drink, already the subject of the reflection on 83:25, and the call of 83:26, for this let the competitors compete. The verse at hand stands at the door of all this, naming in one word what the rest of the passage describes.",
            "bn": "৮৩:২৪ আয়াতে শব্দটি ফিরে আসে, এবার নির্দিষ্টবাচক আল সহ: তুমি তাদের মুখে চিনতে পারবে নাদরাতান নাঈম, সুখের উজ্জ্বলতা। এখানে চারটি শব্দে যে সুখের নাম বলা হলো, দুই আয়াত পরে তা মুখের ওপর দেখা যায়। ততক্ষণে সুখটা আর অপরিচিত নয়। তারপর আসে সীলমোহর-আঁটা পানীয়, যা নিয়ে ৮৩:২৫ আয়াতের আলোচনা আছে, আর ৮৩:২৬ আয়াতের আহ্বান: প্রতিযোগীরা এর জন্যই প্রতিযোগিতা করুক। সামনের আয়াতটি দাঁড়িয়ে আছে এই সবকিছুর দরজায়। পরের অংশ যা বর্ণনা করবে, এ আয়াত তার নাম বলে দেয় একটি শব্দে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Caller Promising Ease",
          "bn": "আরামের ঘোষণা দেওয়া আহ্বানকারী"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it. A general narration in Sahih Muslim, not tied to this verse, uses the same root. Abu Sa'id al-Khudri and Abu Hurayra (RA) report that the Prophet ﷺ said: \"A caller will call out: it is yours to be healthy and never fall ill, and it is yours to live and never die, and it is yours to be young and never grow old, and it is yours to live in ease and never fall into hardship.\" Muslim records it in his Sahih (2837).",
            "bn": "এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস যুক্ত করেনি। সহীহ মুসলিমে একটি সাধারণ বর্ণনা আছে, যা এই আয়াতের সঙ্গে বাঁধা নয়, তবে তাতে একই ধাতুর শব্দ এসেছে। আবূ সাঈদ খুদরী (রাঃ) ও আবূ হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"একজন ঘোষক ঘোষণা দেবে: তোমাদের জন্য রইল সুস্থ থাকা, আর কখনো অসুস্থ হবে না; তোমাদের জন্য রইল বেঁচে থাকা, আর কখনো মরবে না; তোমাদের জন্য রইল যৌবন, আর কখনো বুড়ো হবে না; তোমাদের জন্য রইল আরামে থাকা, আর কখনো কষ্টে পড়বে না।\" মুসলিম এটি তাঁর সহীহ গ্রন্থে এনেছেন (২৮৩৭)।"
          },
          {
            "en": "The last pair uses tan'amu, a verb from na'im's own family, and sets it against hardship. The narration then cites 7:43, where the people of the Garden are told that it was given them as an inheritance for what they used to do. Read beside 83:22, it shows the word muqim from the other side: the ease is promised with its opposite removed for good. The hadith is quoted here as a general description of the Garden, not as an explanation of this verse.",
            "bn": "শেষ জোড়ায় এসেছে তান'আমূ, নাঈমের নিজের পরিবারের ক্রিয়া, আর তাকে দাঁড় করানো হয়েছে কষ্টের বিপরীতে। এরপর বর্ণনায় ৭:৪৩ আয়াত উল্লেখ করা হয়েছে, যেখানে জান্নাতবাসীদের বলা হয়: তোমরা যা করতে, তার বিনিময়ে এ জান্নাতের উত্তরাধিকারী তোমাদের বানানো হলো। ৮৩:২২ আয়াতের পাশে রাখলে মুকীম শব্দটিকে অন্য দিক থেকে দেখা যায়: আরামের প্রতিশ্রুতি এসেছে তার বিপরীতকে চিরতরে সরিয়ে দিয়ে। হাদিসটি এখানে উদ্ধৃত হয়েছে জান্নাতের সাধারণ বর্ণনা হিসেবে, এই আয়াতের ব্যাখ্যা হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Earned by Living",
          "bn": "জীবনযাপনে অর্জিত নাম"
        },
        "p": [
          {
            "en": "The surah began with those who give short measure, at 83:1 to 83:3, and asked at 83:4 whether they do not think they will be raised. Its righteous are their opposite in kind: people of truthfulness and of obedience. The verse names no individual, living or dead, as one of the abrar, and gives no one the right to name others as outside them. It sets out a description and attaches a promise to it, and the description is open to anyone who will live by it.",
            "bn": "সূরাটি শুরু হয়েছিল মাপে কম দেওয়া লোকদের কথা দিয়ে, ৮৩:১ থেকে ৮৩:৩ আয়াতে, আর ৮৩:৪ আয়াতে প্রশ্ন করেছিল, তারা কি ভাবে না যে তাদের আবার ওঠানো হবে? এ সূরার পুণ্যবানরা স্বভাবে তাদের বিপরীত: সত্যবাদিতা আর আনুগত্যের মানুষ। আয়াতটি জীবিত বা মৃত কোনো নির্দিষ্ট ব্যক্তিকে আবরারদের একজন বলে ঘোষণা করে না। অন্যদের তাদের বাইরে বলে দেওয়ার অধিকারও কাউকে দেয় না। সে একটি বর্ণনা দেয়, তার সঙ্গে একটি প্রতিশ্রুতি জুড়ে দেয়। আর যে সেভাবে বাঁচবে, তার জন্য সেই বর্ণনার দরজা খোলা।"
          },
          {
            "en": "So the reader's use of the verse is inward. The bliss is promised to a way of living, and the way is open: truthful speech, duties done, and, as 83:26 will urge, a competition worth entering. Hope and work arrive together. Read after the warnings of 83:7 to 83:17, the four words do not let a believer settle into certainty about himself, and they do not let him despair either. They tell him where the road ends, and ask him to walk it today.",
            "bn": "তাই আয়াতটির ব্যবহার পাঠকের নিজের ভেতরে। সুখের প্রতিশ্রুতি এক জীবনধারার জন্য, আর সে পথ খোলা: সত্য কথা, পালন করা দায়িত্ব, আর ৮৩:২৬ আয়াত যেমন ডাকবে, এমন এক প্রতিযোগিতা, যাতে নামা সার্থক। আশা আর আমল এখানে একসঙ্গে আসে। ৮৩:৭ থেকে ৮৩:১৭ আয়াতের সতর্কবাণীর পর এই চারটি শব্দ মুমিনকে নিজের ব্যাপারে নিশ্চিন্ত হয়ে বসে থাকতে দেয় না। আবার নিরাশ হতেও দেয় না। পথটা কোথায় গিয়ে শেষ হয়, তা বলে দেয়, আর আজই সে পথে হাঁটতে বলে।"
          }
        ]
      }
    ]
  },
  "83:23": {
    "sections": [
      {
        "h": {
          "en": "Three Words After the Bliss",
          "bn": "নিয়ামতের পরে তিন শব্দ"
        },
        "p": [
          {
            "en": "'Ala al-ara'iki yanzurun: on the couches, looking. In the Arabic the verse is three words, a preposition with its noun and then a verb. It comes straight after 83:22, indeed the righteous will be in bliss, and names the first detail of that bliss. Before it, the passage followed the record of the righteous up to 'Illiyyun, from 83:18 to 83:21. Here it turns from the register to the people themselves, and shows first where they sit and what they do.",
            "bn": "আলাল আরাইকি ইয়ানযুরূন: উঁচু আসনে বসে দেখতে থাকবে। আরবীতে আয়াতটি তিনটি শব্দের। প্রথমে একটি অব্যয় ও তার বিশেষ্য, তারপর একটি ক্রিয়া। এটি এসেছে ঠিক ৮৩:২২ আয়াতের পরে, যেখানে বলা হয়েছে নেককারেরা থাকবে নিয়ামতের মধ্যে। সেই নিয়ামতের প্রথম যে খুঁটিনাটি সূরা নাম ধরে বলে, তা এটাই। এর আগে ৮৩:১৮ থেকে ৮৩:২১ পর্যন্ত আলোচনা নেককারদের আমলনামাকে ইল্লিয়্যীন পর্যন্ত অনুসরণ করেছে। এখানে দৃষ্টি খাতা থেকে সরে মানুষগুলোর দিকে আসে। প্রথমেই দেখানো হয়, তাঁরা কোথায় বসে আছেন আর কী করছেন।"
          },
          {
            "en": "The verb yanzurun, they look, has no object in the verse. It says that they look and stops there. The article on 83:22 noticed the gap and left it to this verse to weigh the answers. So this page has two tasks: to set out what the commentators understood by al-ara'ik, and to lay their answers about the looking side by side. They give three answers, and none of the three is chosen here.",
            "bn": "ইয়ানযুরূন মানে তারা দেখে। কিন্তু আয়াতে এই ক্রিয়ার কোনো কর্ম নেই, কী দেখে তা বলা হয়নি। দেখার কথা বলেই আয়াত থেমে যায়। ৮৩:২২ আয়াতের প্রবন্ধ এই ফাঁকটি লক্ষ করেছিল এবং উত্তরগুলো যাচাইয়ের ভার এই আয়াতের ওপর রেখে দিয়েছিল। তাই এ পাতার কাজ দুটি। এক, আরাইক শব্দে তাফসীরকারেরা কী বুঝেছেন তা তুলে ধরা। দুই, দেখার বিষয়ে তাঁদের উত্তরগুলো পাশাপাশি রাখা। তাঁরা তিনটি উত্তর দেন, আর তিনটির কোনোটিকেই এখানে বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised, Covered and Furnished",
          "bn": "উঁচু, আচ্ছাদিত, সুসজ্জিত আসন"
        },
        "p": [
          {
            "en": "On al-ara'ik the commentators agree in substance. Ibn Kathir writes wa hiya as-surur taht al-hijal: they are beds beneath canopies. Al-Qurtubi uses almost the same words, al-asirra fi al-hijal, beds within canopies. The Muyassar says only 'ala al-asirra, on beds. As-Sa'di looks at the bed rather than its cover: as-surur al-muzayyana bi-l-furush al-hisan, beds adorned with fine furnishings. The glosses do not compete. Each fills in part of one picture: a raised bed, covered over and well spread, on which a person sits at ease, in honour.",
            "bn": "আরাইক শব্দের অর্থে তাফসীরকারদের মধ্যে মূল কথায় মিল আছে। ইবন কাসীর লেখেন, ওয়া হিয়াস সুরুরু তাহতাল হিজাল: এগুলো চাঁদোয়ার নিচে রাখা পালঙ্ক। কুরতুবী প্রায় একই শব্দ ব্যবহার করেন: আল আসিররাতু ফিল হিজাল, চাঁদোয়ার ভেতরের পালঙ্ক। মুয়াসসার শুধু বলে, আলাল আসিররা, পালঙ্কের ওপর। সা'দীর নজর আচ্ছাদনের চেয়ে পালঙ্কের দিকে: আস সুরুরুল মুযাইয়্যানাতু বিল ফুরুশিল হিসান, সুন্দর বিছানায় সাজানো পালঙ্ক। ব্যাখ্যাগুলো একে অন্যের প্রতিদ্বন্দ্বী নয়। প্রত্যেকে একই ছবির একেকটি অংশ ভরাট করে: উঁচু পালঙ্ক, ওপরে আচ্ছাদন, ভালো বিছানায় ঢাকা। তাতে একজন মানুষ সম্মানের সঙ্গে আরাম করে বসে আছেন।"
          },
          {
            "en": "At-Tabari adds the material. He explains the verse as 'ala as-surur fi al-hijal min al-lu'lu' wa al-yaqut: on beds within canopies of pearl and ruby. He gives two reports behind it. From Mujahid, through Ibn Abi Najih: al-ara'ik are min al-lu'lu' wa al-yaqut, of pearl and ruby. And from Ibn 'Abbas (RA), through Mujahid, in a chain that runs through Waki' and Sufyan: al-ara'ik are as-surur fi al-hijal, beds within canopies. The second report gives Ibn Kathir's and al-Qurtubi's gloss almost word for word.",
            "bn": "তাবারী এর সঙ্গে উপাদানের কথা যোগ করেন। তাঁর ব্যাখ্যা: আলাস সুরুরি ফিল হিজালি মিনাল লু'লুই ওয়াল ইয়াকূত, মুক্তা আর ইয়াকূতের তৈরি চাঁদোয়ার ভেতরের পালঙ্কে। এর পেছনে তিনি দুটি বর্ণনা আনেন। একটি মুজাহিদ থেকে, ইবন আবী নাজীহের সূত্রে: আরাইক হলো মুক্তা আর ইয়াকূতের। অন্যটি ইবন আব্বাস (রাঃ) থেকে, মুজাহিদের মাধ্যমে, যে সনদে ওয়াকী ও সুফিয়ান আছেন: আরাইক মানে চাঁদোয়ার ভেতরের পালঙ্ক। দ্বিতীয় বর্ণনাটি ইবন কাসীর আর কুরতুবীর ব্যাখ্যাকে প্রায় হুবহু ধারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gifts That Do Not Run Out",
          "bn": "অফুরান দানের দিকে দৃষ্টি"
        },
        "p": [
          {
            "en": "The first answer is that they look at what Allah has given them. Al-Qurtubi puts it as ila ma a'adda Allahu lahum min al-karamat, at the honours Allah has prepared for them, and names three authorities for it: 'Ikrima, Ibn 'Abbas (RA) and Mujahid. Al-Baghawi words it as ila ma a'tahum Allahu min al-karama wa an-ni'ma, at what Allah has given them of honour and blessing. In his telling this is the plain reading, given without a name, and the other answer he records comes after it.",
            "bn": "প্রথম উত্তর: আল্লাহ তাঁদের যা দিয়েছেন, তাঁরা তা-ই দেখবেন। কুরতুবী বলেন, ইলা মা আআদ্দাল্লাহু লাহুম মিনাল কারামাত, আল্লাহ তাঁদের জন্য যেসব সম্মান তৈরি করে রেখেছেন সেদিকে। এ মতের পক্ষে তিনি তিনজনের নাম আনেন: ইকরিমা, ইবন আব্বাস (রাঃ) ও মুজাহিদ। বাগাভীর ভাষায়, ইলা মা আতাহুমুল্লাহু মিনাল কারামাতি ওয়ান নি'মা, আল্লাহ তাঁদের যে সম্মান আর নিয়ামত দিয়েছেন সেদিকে। তাঁর কাছে এটিই সরল পাঠ, কারও নাম ছাড়াই তিনি এটি দেন। অন্য যে মত তিনি উল্লেখ করেন, তা আসে এর পরে।"
          },
          {
            "en": "At-Tabari takes the same line and widens the list: ila ma a'tahum Allahu min al-karama wa an-na'im wa al-habra fi al-jinan, at what Allah has given them of honour, bliss and delight in the Gardens. Ibn Kathir opens with this reading too, under qila, it has been said: they look into their kingdom, mulkihim, and at what Allah has given them of good and favour, alladhi la yanqadi wa la yabid, which neither comes to an end nor perishes. His abridged English keeps both clauses.",
            "bn": "তাবারীও একই পথে চলেন, তবে তালিকাটা একটু বড় করেন: ইলা মা আতাহুমুল্লাহু মিনাল কারামাতি ওয়ান নাঈমি ওয়াল হাবরাতি ফিল জিনান, জান্নাতে আল্লাহ তাঁদের যে সম্মান, নিয়ামত আর আনন্দ দিয়েছেন সেদিকে। ইবন কাসীরও এই মত দিয়ে শুরু করেন, কীলা শব্দ দিয়ে, অর্থাৎ বলা হয়েছে: তাঁরা নিজেদের রাজত্বের দিকে তাকাবেন, আর আল্লাহ তাঁদের যে কল্যাণ ও অনুগ্রহ দিয়েছেন তার দিকে। সেই অনুগ্রহ সম্পর্কে তিনি বলেন, আল্লাযী লা ইয়ানকাদী ওয়া লা ইয়াবীদ, যা শেষ হয় না, ধ্বংসও হয় না। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে দুটি অংশই আছে।"
          },
          {
            "en": "A small difference of verb runs through these glosses. Al-Qurtubi speaks of what Allah prepared, a'adda; at-Tabari, al-Baghawi and Ibn Kathir of what He gave, a'ta. One looks at the gift as something made ready before its owners arrived, the other as something already placed in their hands. Ibn Kathir's clause adds the note that removes the last worry of every worldly gift: this one will not run out.",
            "bn": "এই ব্যাখ্যাগুলোর মধ্যে ক্রিয়াপদে ছোট একটা পার্থক্য আছে। কুরতুবী বলেন আল্লাহ যা তৈরি করে রেখেছেন, আআদ্দা। তাবারী, বাগাভী আর ইবন কাসীর বলেন তিনি যা দিয়েছেন, আতা। প্রথমটিতে দানটা যেন মালিকেরা পৌঁছানোর আগেই প্রস্তুত করা। দ্বিতীয়টিতে তা আগেই তাঁদের হাতে তুলে দেওয়া হয়েছে। দুনিয়ার প্রতিটি নিয়ামতের শেষ দুশ্চিন্তা হলো একদিন ফুরিয়ে যাওয়া। ইবন কাসীরের বাক্যটি সেই দুশ্চিন্তাও মুছে দেয়: এ দান ফুরাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Opposite of a Veil",
          "bn": "আড়ালের বিপরীত ছবি"
        },
        "p": [
          {
            "en": "The second answer is that they look at their Lord. Ibn Kathir gives it as his second qila: ila Allahi 'azza wa jall, at Allah, Mighty and Majestic. He then explains why the reading fits the passage. Wa hadha muqabalatun li-ma wusifa bihi ula'ika al-fujjar: this is the counterpart of what those wicked ones were described with, and he quotes 83:15, no, indeed from their Lord, that Day, they will be veiled. The surah, in this reading, answers a veil with a view.",
            "bn": "দ্বিতীয় উত্তর: তাঁরা তাঁদের রবকে দেখবেন। ইবন কাসীর এটি দেন তাঁর দ্বিতীয় কীলা হিসেবে: ইলাল্লাহি আযযা ওয়া জাল্ল, মহান ও মহিমান্বিত আল্লাহর দিকে। তারপর তিনি ব্যাখ্যা করেন, আলোচনার ধারার সঙ্গে এ পাঠ কেন মেলে। ওয়া হাযা মুকাবালাতুন লিমা উসিফা বিহী উলাইকাল ফুজ্জার: পাপাচারীদের যে বিবরণ দেওয়া হয়েছিল, এটি তার বিপরীত চিত্র। এরপর তিনি ৮৩:১৫ উদ্ধৃত করেন: কখনো না, সেদিন তারা তাদের রব থেকে আড়ালে থাকবে। এই পাঠ অনুযায়ী সূরা এক আড়ালের জবাব দেয় দর্শন দিয়ে।"
          },
          {
            "en": "He spells the contrast out: fa-dhakara 'an ha'ula'i annahum yubahuna an-nazara ila Allahi 'azza wa jall wa hum 'ala sururihim wa furushihim, so He mentioned of these that they are granted the looking at Allah while on their beds and their furnishings. Al-Qurtubi, closing his list with another qila, words it more richly: 'ala ara'iki afdalihi yanzuruna ila wajhihi wa jalalihi, on the couches of His favours, they look at His Face and His Majesty.",
            "bn": "বৈপরীত্যটা তিনি খুলে বলেন: ফাযাকারা আন হাউলাই আন্নাহুম ইউবাহূনান নাযারা ইলাল্লাহি আযযা ওয়া জাল্লা ওয়া হুম আলা সুরুরিহিম ওয়া ফুরুশিহিম। অর্থাৎ এঁদের সম্পর্কে তিনি জানালেন, নিজেদের পালঙ্ক আর বিছানায় বসে থাকা অবস্থায় আল্লাহর দিকে তাকানোর অনুমতি এঁদের দেওয়া হবে। কুরতুবী তাঁর তালিকা শেষ করেন আরেকটি কীলা দিয়ে, আরও গভীর শব্দে: আলা আরাইকি আফদালিহী ইয়ানযুরূনা ইলা ওয়াজহিহী ওয়া জালালিহী, তাঁর অনুগ্রহের আসনে বসে তাঁরা তাকাবেন তাঁর চেহারা ও মহিমার দিকে।"
          },
          {
            "en": "Two commentators hold both answers at once. As-Sa'di: yanzuruna ila ma a'adda Allahu lahum min an-na'im, wa yanzuruna ila wajhi rabbihim al-karim, they look at the bliss Allah has prepared for them, and they look at the Face of their Noble Lord. The Muyassar: on the beds they look ila rabbihim, wa ila ma a'adda lahum min khayrat, at their Lord and at the good things He has prepared for them. Ibn Kathir and al-Qurtubi introduce the reading with qila, it has been said; these two state it in their own voice.",
            "bn": "দুজন তাফসীরকার দুটি উত্তরই একসঙ্গে রাখেন। সা'দী বলেন: ইয়ানযুরূনা ইলা মা আআদ্দাল্লাহু লাহুম মিনান নাঈম, ওয়া ইয়ানযুরূনা ইলা ওয়াজহি রাব্বিহিমুল কারীম। অর্থাৎ আল্লাহ তাঁদের জন্য যে নিয়ামত তৈরি রেখেছেন তা তাঁরা দেখবেন, আর দেখবেন তাঁদের মহান রবের চেহারা। মুয়াসসার বলে: পালঙ্কে বসে তাঁরা তাকাবেন ইলা রাব্বিহিম, ওয়া ইলা মা আআদ্দা লাহুম মিন খাইরাত, তাঁদের রবের দিকে আর তাঁদের জন্য তৈরি রাখা কল্যাণের দিকে। ইবন কাসীর আর কুরতুবী এ মত আনেন কীলা দিয়ে, অর্থাৎ বলা হয়েছে। এই দুজন বলেন নিজেদের কণ্ঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "Muqatil Looks Elsewhere",
          "bn": "মুকাতিলের দৃষ্টি অন্যদিকে"
        },
        "p": [
          {
            "en": "The third answer comes from Muqatil, and two commentators record it. Al-Qurtubi: wa qala Muqatil: yanzuruna ila ahl an-nar, and Muqatil said: they look at the people of the Fire. Al-Baghawi gives it with a sharper edge: wa qala Muqatil: yanzuruna ila 'aduwwihim kayfa yu'adhdhabun, Muqatil said: they look at their enemy, how they are punished. In this reading the look from the couches falls downward, on those who opposed the righteous, and the seat of honour is also a seat of safety from what they see.",
            "bn": "তৃতীয় উত্তরটি মুকাতিলের, আর দুজন তাফসীরকার তা উল্লেখ করেছেন। কুরতুবী: ওয়া কালা মুকাতিল: ইয়ানযুরূনা ইলা আহলিন নার, মুকাতিল বলেছেন, তাঁরা জাহান্নামবাসীদের দিকে তাকাবেন। বাগাভী কথাটা আরও তীক্ষ্ণ করে আনেন: ওয়া কালা মুকাতিল: ইয়ানযুরূনা ইলা আদুওয়্যিহিম কাইফা ইউআযযাবূন, তাঁরা তাকাবেন তাঁদের শত্রুর দিকে, দেখবেন কীভাবে তাদের শাস্তি হচ্ছে। এই পাঠে আসন থেকে দৃষ্টি নেমে যায় নিচে, যারা নেককারদের বিরোধিতা করেছিল তাদের ওপর। সম্মানের আসনটি তখন নিরাপত্তারও আসন, যা তাঁরা দেখছেন তা থেকে তাঁরা মুক্ত।"
          },
          {
            "en": "Al-Qurtubi then adds a saying attributed to the Prophet ﷺ on the same subject, which he says al-Mahdawi mentioned. He gives no chain, no collection and no grading, so it is only mentioned here, not quoted, and nothing in this article rests on it. Al-Qurtubi and al-Baghawi each set Muqatil's reading beside the first answer without choosing between them, and this page keeps it the same way.",
            "bn": "এরপর কুরতুবী একই বিষয়ে নবী ﷺ-এর নামে বর্ণিত একটি কথা যোগ করেন। তিনি জানান, কথাটি মাহদাবী উল্লেখ করেছেন। তিনি কোনো সনদ দেননি, কোনো গ্রন্থের নাম দেননি, কোনো মানও বলেননি। তাই এখানে কেবল এর উল্লেখটুকু থাকল, উদ্ধৃতি নয়, আর এ প্রবন্ধের কোনো কথা এর ওপর দাঁড়িয়ে নেই। কুরতুবী ও বাগাভী দুজনেই মুকাতিলের মতটি প্রথম উত্তরের পাশে রেখেছেন, কোনোটিকে বেছে নেননি। এ পাতাও সেভাবেই রাখল।"
          },
          {
            "en": "This needs saying plainly. Whatever the righteous look at in this reading, the verse describes a scene of the next life, as the commentators describe it. It licenses nothing against any living person or community. It does not tell anyone today who the enemy is, who is in the Fire, or who will sit on which couch. The verse names no group of this world, and this article names none. Those judgements belong to Allah alone, and no reader is asked to make them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এই পাঠে নেককারেরা যার দিকেই তাকান, আয়াত বর্ণনা করছে আখিরাতের একটি দৃশ্য, তাফসীরকারেরা যেভাবে তা বুঝেছেন। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। শত্রু কে, জাহান্নামে কে, কে কোন আসনে বসবে, আজ কাউকে তা বলে দেয় না। এ দুনিয়ার কোনো দলের নাম আয়াতে নেই, এ প্রবন্ধেও নেই। এসব ফয়সালা কেবল আল্লাহর। কোনো পাঠককে এগুলো করতে বলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Words, Twelve Verses On",
          "bn": "বারো আয়াত পরে একই শব্দ"
        },
        "p": [
          {
            "en": "The three words return unchanged at 83:35, right after 83:34, where those who believed laugh at the disbelievers. The commentators' answers shift with the setting. There at-Tabari reads the look as at the disbelievers, who are in the Fire being punished, and al-Baghawi agrees. Ibn Kathir, who listed two readings here, gives only one there: at Allah, in answer to those who claimed the believers were astray. As-Sa'di and the Muyassar again join the gifts and the Face.",
            "bn": "এই তিনটি শব্দ হুবহু আবার আসে ৮৩:৩৫ আয়াতে, ৮৩:৩৪ আয়াতের ঠিক পরে, যেখানে মুমিনরা কাফিরদের দেখে হাসে। প্রেক্ষাপট বদলালে তাফসীরকারদের উত্তরও সরে যায়। সেখানে তাবারী দৃষ্টিকে ধরেন কাফিরদের দিকে, যারা জাহান্নামে শাস্তি ভোগ করছে। বাগাভীও তাই বলেন। ইবন কাসীর এখানে দুটি মত দিয়েছিলেন, কিন্তু সেখানে দেন কেবল একটি: আল্লাহর দিকে, যারা মুমিনদের পথভ্রষ্ট বলত তাদের জবাবে। সা'দী আর মুয়াসসার সেখানেও নিয়ামত ও চেহারা, দুটিকে একসঙ্গে রাখেন।"
          },
          {
            "en": "Set side by side, the two places show how the commentators read: each verse in the light of what stands just before it. After the bliss of 83:22, most of them start from the gifts; after the laughter of 83:34, two of them turn to the people of the Fire. The words themselves do not choose, and this page does not choose for them. What it can say is that no commentator consulted here argues against the other readings, and two of them hold the gifts and the sight of their Lord together.",
            "bn": "দুটি জায়গা পাশাপাশি রাখলে বোঝা যায় তাফসীরকারেরা কীভাবে পড়েন: প্রতিটি আয়াতকে তার ঠিক আগের কথার আলোয়। ৮৩:২২ আয়াতের নিয়ামতের পরে তাঁদের অধিকাংশ শুরু করেন দানের কথা দিয়ে। ৮৩:৩৪ আয়াতের হাসির পরে দুজন ফেরেন জাহান্নামবাসীদের দিকে। শব্দগুলো নিজে কোনো একটিকে বেছে নেয় না, এ পাতাও তাদের হয়ে বেছে নেয় না। এটুকু বলা যায় যে এখানে দেখা কোনো তাফসীরকারই অন্য মতগুলোর বিরুদ্ধে যুক্তি দেননি। আর দুজন তো নিয়ামত ও রবের দর্শন একসঙ্গেই রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing Two Narrations",
          "bn": "বর্ণনাগুলো কতটুকু বইতে পারে"
        },
        "p": [
          {
            "en": "Ibn Kathir supports his second reading by pointing back, kama taqaddama, as has preceded, to a narration from Ibn 'Umar (RA) on the ranks of the people of Paradise and what the lowest and the highest of them look upon. The text fetched names no collection. At-Tirmidhi records an Ibn 'Umar narration on that subject (3330), calls it gharib, and notes that some narrators give it as Ibn 'Umar's own words. So it is only mentioned here, unquoted, and nothing rests on it. No commentary consulted for this verse attaches a sound hadith to it.",
            "bn": "ইবন কাসীর তাঁর দ্বিতীয় মতের সমর্থনে ইবন উমার (রাঃ)-এর একটি বর্ণনার দিকে ইঙ্গিত করেন, কামা তাকাদ্দামা, অর্থাৎ যা আগে গেছে। বিষয়টি জান্নাতবাসীদের স্তর, আর তাঁদের মধ্যে সবচেয়ে নিচের ও সবচেয়ে উপরের জন কী দেখবেন। যে লেখা আনা হয়েছে, তাতে কোনো হাদিসগ্রন্থের নাম নেই। তিরমিযী একই বিষয়ে ইবন উমার (রাঃ)-এর একটি বর্ণনা এনেছেন (৩৩৩০) এবং একে গরীব বলেছেন। তিনি আরও জানান, কোনো কোনো বর্ণনাকারী এটিকে ইবন উমারের নিজের কথা হিসেবে এনেছেন। তাই এখানে শুধু উল্লেখ থাকল, উদ্ধৃতি নয়, আর কোনো কথা এর ওপর দাঁড়িয়ে নেই। এ আয়াতের জন্য দেখা কোনো তাফসীরই এর সঙ্গে কোনো সহীহ হাদিস যুক্ত করেনি।"
          },
          {
            "en": "A general narration, not tied to this verse, speaks of the sight of their Lord, and it is given here in summary only, not as a quotation. In summary: Suhayb's report in Sahih Muslim (181) says that when the people of Paradise have entered it, the veil is lifted, and nothing they were given is dearer to them than looking at their Lord. The report belongs to the Garden as a whole. It is not commentary on 83:23, and no commentator consulted here cites it for this verse.",
            "bn": "একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে বাঁধা নয়, রবের দর্শনের কথা বলে। এখানে তা উদ্ধৃতি হিসেবে নয়, কেবল সারসংক্ষেপে দেওয়া হলো। সারকথা: সহীহ মুসলিমে (১৮১) সুহাইব (রাঃ)-এর বর্ণনায় আছে, জান্নাতবাসীরা জান্নাতে প্রবেশ করার পর পর্দা সরিয়ে দেওয়া হবে, আর তাদের দেওয়া কোনো কিছুই তাদের কাছে রবের দিকে তাকানোর চেয়ে প্রিয় হবে না। বর্ণনাটি গোটা জান্নাতের কথা বলে। এটি ৮৩:২৩ আয়াতের ব্যাখ্যা নয়, আর এখানে দেখা কোনো তাফসীরকারও এ আয়াতের আলোচনায় এটি আনেননি।"
          },
          {
            "en": "In another of Muslim's chains, Hammad ibn Salama adds that the Prophet ﷺ then recited 10:26: for those who did good is the best, and more. The narration explains that verse, not the verse here. It is brought here only because several commentators read 83:23 as including the sight of their Lord, and a reader may want to know where a sound report speaks of it. It does not settle which of the three answers this verse intends, and it is not offered as doing so.",
            "bn": "মুসলিমের আরেকটি সনদে হাম্মাদ ইবন সালামা যোগ করেন, এরপর নবী ﷺ ১০:২৬ তিলাওয়াত করেন: যারা সৎকাজ করেছে তাদের জন্য আছে সর্বোত্তম প্রতিদান, এবং আরও বেশি। বর্ণনাটি সেই আয়াতের ব্যাখ্যা, এ আয়াতের নয়। এখানে আনা হয়েছে শুধু এ কারণে যে কয়েকজন তাফসীরকার ৮৩:২৩ আয়াতের অর্থে রবের দর্শনকে শামিল করেছেন। পাঠক জানতে চাইতে পারেন, কোনো সহীহ বর্ণনায় সে দর্শনের কথা কোথায় আছে। তিনটি উত্তরের কোনটি এ আয়াতের উদ্দেশ্য, বর্ণনাটি তা মীমাংসা করে না। সে দাবিও এখানে করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Eyes Learn to Rest",
          "bn": "চোখ কোথায় থামতে শেখে"
        },
        "p": [
          {
            "en": "Each answer leaves the reader something to carry. If the righteous look at what they have been given, the verse shows gratitude at its fullest, a person who stops to see the gifts in front of him. Most of us rarely do that with what we already hold. If they look at their Lord, the verse sets the highest hope a believer can keep, and the report in Muslim says nothing given will be dearer. And if, with Muqatil, they look down on punishment, the seat is one of safety, and safety is a mercy.",
            "bn": "প্রতিটি উত্তর পাঠকের হাতে কিছু না কিছু তুলে দেয়। নেককারেরা যদি তাঁদের পাওয়া নিয়ামতের দিকে তাকান, তবে আয়াত দেখায় পূর্ণ শুকরিয়ার ছবি: একজন মানুষ থেমে দাঁড়িয়ে সামনে রাখা দানগুলো দেখছেন। হাতে যা আছে, তার দিকে আমরা অনেকেই এভাবে কমই তাকাই। তাঁরা যদি তাঁদের রবকে দেখেন, তবে আয়াত মুমিনের সবচেয়ে উঁচু আশাটিকে সামনে রাখে। মুসলিমের বর্ণনা বলে, দেওয়া কোনো কিছুই এর চেয়ে প্রিয় হবে না। আর মুকাতিলের মতে তাঁরা যদি নিচে শাস্তির দিকে তাকান, তবে আসনটি নিরাপত্তার আসন। সেই নিরাপত্তাও আল্লাহর রহমত।"
          },
          {
            "en": "The verse pictures rest with open eyes. In this life a person can spend his hours of ease looking at things that leave him emptier, and call it rest. The couches of 83:23 suggest another kind: rest in which the eyes are filled with what is good. A reader can begin that now, in small ways: looking at a gift long enough to thank for it, turning the eyes from what would shame him, and letting prayer be where his attention settles.",
            "bn": "আয়াতটি বিশ্রামের যে ছবি আঁকে, তাতে চোখ খোলা। এ দুনিয়ায় মানুষ আরামের সময়গুলো এমন জিনিস দেখে কাটাতে পারে, যা মনকে আরও খালি করে দেয়, আর সেটাকেই বিশ্রাম বলে। ৮৩:২৩ আয়াতের আসনগুলো অন্য রকম বিশ্রামের কথা বলে, যেখানে চোখ ভরে থাকে ভালো কিছুতে। এর শুরুটা এখনই, ছোট ছোট উপায়ে করা যায়। কোনো নিয়ামতের দিকে এতক্ষণ তাকানো, যাতে শুকরিয়া আদায় হয়। লজ্জায় ফেলবে এমন জিনিস থেকে চোখ ফিরিয়ে নেওয়া। আর নামাজকে এমন জায়গা বানানো, যেখানে মনোযোগ এসে থিতু হয়।"
          },
          {
            "en": "One caution belongs at the end. The verse describes al-abrar, the righteous, and gives no one the right to seat himself on those couches, or to say who will sit there and who will be looked down upon. What is left to the reader is hope and work: to want the seat, to ask Allah for the sight that the narration calls dearest, and to leave every final judgement, his own included, with Allah.",
            "bn": "শেষে একটি সতর্কতা। আয়াত বর্ণনা করছে আবরার, অর্থাৎ নেককারদের। কেউ নিজেকে ওই আসনে বসিয়ে নেবে, কিংবা কে সেখানে বসবে আর কাকে নিচে দেখা হবে তা বলে দেবে, এমন অধিকার আয়াত কাউকে দেয় না। পাঠকের জন্য থাকে আশা আর আমল। সেই আসন চাওয়া, যে দর্শনকে বর্ণনাটি সবচেয়ে প্রিয় বলেছে তা আল্লাহর কাছে চাওয়া, আর নিজের ব্যাপারসহ সব চূড়ান্ত ফয়সালা আল্লাহর হাতে ছেড়ে দেওয়া।"
          }
        ]
      }
    ]
  },
  "83:25": {
    "sections": [
      {
        "h": {
          "en": "Four Words of Drink",
          "bn": "পানীয়ের চার শব্দ"
        },
        "p": [
          {
            "en": "The passage on the righteous has been building verse by verse. In 83:22 they are in na'im, delight; in 83:23 they sit on adorned couches, looking; in 83:24 the listener is told he would recognise the radiance of that delight in their faces. Then comes 83:25: yusqawna min rahiqin makhtum, they are given to drink of a sealed rahiq. In the Arabic it is four words. The al-Muyassar commentary, which explains 83:23 to 83:28 as one passage, sets the drink among the delights of the people of truthfulness and obedience in the Garden.",
            "bn": "নেককারদের বর্ণনা আয়াতে আয়াতে জমে উঠছিল। ৮৩:২২ আয়াতে তারা নাঈমে, অর্থাৎ নিয়ামতের আনন্দে। ৮৩:২৩ আয়াতে তারা সাজানো আসনে বসে দেখছে। ৮৩:২৪ আয়াতে শ্রোতাকে বলা হয়, তাদের মুখে সেই আনন্দের উজ্জ্বলতা তুমি চিনে নেবে। তারপর ৮৩:২৫: ইউসকাওনা মিন রাহীকিম মাখতূম, তাদের পান করানো হবে সীল-আঁটা রাহীক। আরবিতে মোট চারটি শব্দ। মুয়াসসার ৮৩:২৩ থেকে ৮৩:২৮ পর্যন্ত আয়াতগুলো একসঙ্গে ব্যাখ্যা করেছে। সেখানে এই পানীয় জান্নাতে সত্যনিষ্ঠ ও আনুগত্যশীল মানুষদের নিয়ামতগুলোর একটি।"
          },
          {
            "en": "The verb comes first, and it is passive: yusqawna, they are given to drink. The verse does not say that they drink; it says they are made to drink, and it leaves the one who serves them unnamed. The drink itself is described in two words only, a noun and the word that qualifies it: rahiq, and makhtum. Everything this article reports hangs on those two words, and the commentators consulted for this verse do not gloss them alike. The sections that follow set their glosses side by side and choose none of them.",
            "bn": "বাক্যের শুরুতেই ক্রিয়া: ইউসকাওনা, তাদের পান করানো হবে। আয়াত বলছে না যে তারা পান করবে। বলছে, তাদের পান করানো হবে, আর কে পান করাবেন, আয়াত তাঁর নাম বলেনি। পানীয়ের বর্ণনায় শব্দ মাত্র দুটি: একটি বিশেষ্য, আরেকটি তার বিশেষণ। রাহীক আর মাখতূম। এ লেখার সব কথা এই দুই শব্দকে ঘিরে। এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, সেগুলো শব্দ দুটির অর্থ একভাবে করেনি। সামনের অংশগুলোতে তাদের ব্যাখ্যা পাশাপাশি রাখা হলো, কোনোটিকে বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Wine Carries",
          "bn": "মদের এক নাম"
        },
        "p": [
          {
            "en": "Ibn Kathir glosses the verse plainly: they will be given to drink of a wine of the Garden. Then he defines the word. Ar-rahiq, he says, is one of the names of wine, and he lists those who said so: Ibn Mas'ud, Ibn 'Abbas, Mujahid, al-Hasan, Qatada and Ibn Zayd. The abridged English Ibn Kathir carries the same gloss and the same six names. For him, then, rahiq is not a vague word for something pleasant; it is a known name, and the verse uses it of the drink of Paradise.",
            "bn": "ইবন কাসীর আয়াতের অর্থ সোজা কথায় বলেন: তাদের পান করানো হবে জান্নাতের মদ। তারপর শব্দটির সংজ্ঞা দেন। তাঁর মতে আর-রাহীক মদের নামগুলোর একটি। কারা এ কথা বলেছেন, তাও জানান: ইবন মাসঊদ (রাঃ), ইবন আব্বাস (রাঃ), মুজাহিদ, হাসান, কাতাদা ও ইবন যায়দ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই ব্যাখ্যা, একই ছয়টি নাম। অর্থাৎ তাঁর কাছে রাহীক মনোরম কোনো কিছুর ঝাপসা নাম নয়। এ এক পরিচিত নাম, আর আয়াত সেটিই ব্যবহার করেছে জান্নাতের পানীয়ের জন্য।"
          },
          {
            "en": "Two more commentators keep the same sense and add a quality to it. Al-Muyassar renders the phrase as a wine that is pure, safiya. Al-Baghawi calls it a wine pure and good, safiya tayyiba, and then reports Muqatil's narrower gloss: the white wine. So three of the commentators consulted for this verse name the drink as wine and qualify it, each in his own words, by its purity. None of them, in what was consulted here, says more about its nature than that.",
            "bn": "আরও দুজন তাফসীরকার একই অর্থ রেখে তার সঙ্গে একটি গুণ জুড়ে দেন। মুয়াসসার বাক্যাংশটির অর্থ করেছে খাঁটি মদ, খমর সাফিয়া। বাগাভী বলেন খাঁটি ও উত্তম মদ, সাফিয়া তাইয়িবা। তারপর মুকাতিলের আরও নির্দিষ্ট ব্যাখ্যা উল্লেখ করেন: সাদা মদ। তাহলে এ আয়াতের জন্য পড়া তাফসীরগুলোর তিনটি পানীয়টিকে মদ বলেছে, আর প্রত্যেকে নিজের ভাষায় তার খাঁটিত্বের কথা বলেছে। এখানে যতটুকু পড়া হয়েছে, তাতে এর স্বরূপ নিয়ে তাঁরা এর বেশি কিছু বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Mixed Into It",
          "bn": "যাতে কোনো ভেজাল নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens with a gloss that does not use the word wine at all. Rahiq, he says, is a drink in which there is no ghishsh, no adulteration, and he credits this to al-Akhfash and az-Zajjaj. Then, under the words it was said, comes the gloss the others gave: pure wine. He adds the dictionary al-Sihah, which defines rahiq as the safwa of wine, its clearest and choicest part. After these three he remarks that the meaning is one. The glosses differ in wording, but in his view they point the same way.",
            "bn": "কুরতুবী শুরু করেন এমন এক ব্যাখ্যা দিয়ে, যেখানে মদ শব্দটিই নেই। তাঁর ভাষায় রাহীক এমন পানীয়, যাতে কোনো গিশ, অর্থাৎ ভেজাল নেই। এ ব্যাখ্যা তিনি আখফাশ ও যাজ্জাজের নামে উল্লেখ করেন। তারপর 'বলা হয়েছে' কথাটি দিয়ে আনেন অন্যদের দেওয়া অর্থ: খাঁটি মদ। এরপর আস-সিহাহ অভিধানের সংজ্ঞা যোগ করেন। সেখানে রাহীক মানে মদের সাফওয়া, তার সবচেয়ে স্বচ্ছ ও বাছাই করা অংশ। এই তিনটি উল্লেখ করে তিনি বলেন, অর্থ একটাই। শব্দ আলাদা, কিন্তু তাঁর মতে সবগুলো একই দিকে ইঙ্গিত করে।"
          },
          {
            "en": "Two further glosses follow in al-Qurtubi. Al-Khalil defines rahiq as the utmost of wine and its finest. Muqatil and others describe it as wine that is aged, white, pure of adulteration and luminous. Al-Qurtubi then quotes a line by Hassan and a line by another poet in which the word rahiq appears, showing it in use in Arabic verse. As-Sa'di, briefer still, does not name wine: rahiq, he says, is among the most pleasant of drinks there can be, and the most delicious.",
            "bn": "কুরতুবীর আলোচনায় আরও দুটি ব্যাখ্যা আসে। খলীলের সংজ্ঞায় রাহীক মানে মদের সর্বোচ্চ স্তর, তার সবচেয়ে উৎকৃষ্ট অংশ। মুকাতিল ও আরও কয়েকজন একে বর্ণনা করেন পুরোনো, সাদা, ভেজালমুক্ত আর উজ্জ্বল মদ হিসেবে। এরপর কুরতুবী হাসসানের একটি পঙ্‌ক্তি আর আরেক কবির একটি পঙ্‌ক্তি উদ্ধৃত করেন, যেখানে রাহীক শব্দটি আছে। আরবি কবিতায় শব্দটি কীভাবে চলত, তা এতে দেখা যায়। সা'দী আরও সংক্ষেপে বলেন, আর তিনিও মদের নাম নেন না। তাঁর মতে পানীয় যত রকম হতে পারে, রাহীক তার মধ্যে সবচেয়ে তৃপ্তিকর আর সুস্বাদুগুলোর একটি।"
          },
          {
            "en": "Set side by side, the glosses for rahiq gather around a few ideas without collapsing into one. Some name it as wine of Paradise (Ibn Kathir and those he cites). Some stress that nothing is mixed into it (al-Akhfash and az-Zajjaj). Some call it the choicest or finest part (al-Sihah, al-Khalil). Some describe its colour and age (Muqatil). As-Sa'di speaks only of its pleasure. This article holds all of them as given and does not pick one as the meaning.",
            "bn": "রাহীকের ব্যাখ্যাগুলো পাশাপাশি রাখলে দেখা যায়, সেগুলো কয়েকটি ভাবনাকে ঘিরে আছে, কিন্তু সব মিলে একটি হয়ে যায় না। কেউ একে বলেন জান্নাতের মদ (ইবন কাসীর ও তিনি যাঁদের নাম নিয়েছেন)। কেউ জোর দেন, এতে কিছুই মেশানো নেই (আখফাশ ও যাজ্জাজ)। কেউ বলেন, এ হলো মদের সবচেয়ে বাছাই করা বা উৎকৃষ্ট অংশ (আস-সিহাহ ও খলীল)। কেউ এর রং আর বয়সের কথা বলেন (মুকাতিল)। সা'দী বলেন শুধু এর তৃপ্তির কথা। এ লেখা সবগুলোকে যেমন পাওয়া গেছে তেমনই রাখছে, কোনোটিকে একমাত্র অর্থ বলে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept From Every Hand",
          "bn": "কোনো হাত ছোঁয়নি"
        },
        "p": [
          {
            "en": "The second word, makhtum, is where the commentators part more sharply. Al-Baghawi reads it as a literal seal and gives it a purpose: the drink has been sealed and kept from being touched by any hand until the righteous themselves break its seal. He then reports Mujahid's gloss, mutayyan, closed over with clay. On this reading the seal is the sign that nothing has reached the drink before them, and the first hand to open it is theirs.",
            "bn": "দ্বিতীয় শব্দ মাখতূম নিয়ে তাফসীরকারদের মতভেদ আরও স্পষ্ট। বাগাভী শব্দটিকে আক্ষরিক সীল হিসেবে পড়েন, আর তার একটি উদ্দেশ্যও বলেন। পানীয়টি সীল করা হয়েছে, কোনো হাত যেন তা ছুঁতে না পারে, যতক্ষণ না নেককাররা নিজেরাই সীল খোলে। এরপর তিনি মুজাহিদের ব্যাখ্যা উল্লেখ করেন: মুতাইয়ান, মাটি দিয়ে মুখ বন্ধ করা। এই পাঠে সীল জানিয়ে দেয় যে তাদের আগে কিছুই পানীয়টির কাছে পৌঁছায়নি। প্রথম যে হাত তা খুলবে, সে হাত তাদেরই।"
          },
          {
            "en": "Al-Muyassar puts the seal on the container: the drink is a pure wine whose vessel is made fast, muhkam ina'uha. Here makhtum describes something closed securely rather than something stamped. Al-Qurtubi and as-Sa'di do not explain the word makhtum at this verse, and the Arabic Ibn Kathir gives no separate gloss for it. What the next verse says of its khitam belongs to 83:26.",
            "bn": "মুয়াসসার সীলটি রাখে পাত্রের উপর। তার ভাষায় পানীয়টি এমন খাঁটি মদ, যার পাত্র শক্ত করে আটকানো, মুহকাম ইনাউহা। এখানে মাখতূম মানে ছাপ মারা নয়, বরং নিরাপদে বন্ধ রাখা। কুরতুবী ও সা'দী এ আয়াতে মাখতূম শব্দটির ব্যাখ্যা দেননি, আর ইবন কাসীরের আরবি তাফসীরেও শব্দটির আলাদা ব্যাখ্যা নেই। এর খিতাম সম্পর্কে পরের আয়াত যা বলে, সে আলোচনা ৮৩:২৬ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Seal, Mixture, or Final Note",
          "bn": "সীল, মিশ্রণ, নাকি শেষ স্বাদ"
        },
        "p": [
          {
            "en": "At-Tabari takes makhtum together with the opening of the next verse and says plainly that the people of interpretation differed over it. Through Masruq he reports Ibn Mas'ud glossing makhtum as mamzuj, mixed. Through Mujahid he reports mutayyan, closed over with clay, the same word al-Baghawi cites. And from Ibn Zayd he reports a contrast between two worlds: its seal with Allah is musk, while its seal today, in this world, is clay. Three readings of one word sit in his record together.",
            "bn": "তাবারী মাখতূম শব্দটিকে পরের আয়াতের শুরুর সঙ্গে মিলিয়ে পড়েন, আর স্পষ্ট বলেন যে তাফসীরকারেরা এ নিয়ে মতভেদ করেছেন। মাসরূকের সূত্রে তিনি ইবন মাসঊদ (রাঃ)-এর ব্যাখ্যা আনেন: মাখতূম মানে মামযূজ, মেশানো। মুজাহিদের সূত্রে আনেন মুতাইয়ান, মাটি দিয়ে মুখ বন্ধ করা, বাগাভীও এই শব্দই উল্লেখ করেছেন। আর ইবন যায়দ থেকে আনেন দুই জগতের তুলনা: আল্লাহর কাছে এর সীল মিশক, আর আজ দুনিয়ায় এর সীল মাটি। একটি শব্দের তিনটি পাঠ তাঁর বর্ণনায় পাশাপাশি জায়গা পেয়েছে।"
          },
          {
            "en": "At-Tabari then gives his own preference and his reason. In the speech of the Arabs, he says, khatm has no sense except stamping and finishing, as when it is said that a man sealed the Qur'an on reaching its end. He sees no sense in stamping a seal on the drink of the people of Paradise if their drink flows as water flows in rivers and is not aged in jars that are clayed over and sealed. So he takes the word towards the end, the last of the drink. Khatm in the sense of mixing, he adds, he does not know to be heard in Arab speech.",
            "bn": "এরপর তাবারী নিজের পছন্দ ও তার কারণ জানান। তিনি বলেন, আরবদের ভাষায় খাতম মানে কেবল দুটি: ছাপ মারা আর শেষ করা। যেমন কেউ কুরআনের শেষ পর্যন্ত পড়লে বলা হয়, সে কুরআন খতম করেছে। জান্নাতবাসীর পানীয় যদি নদীর পানির মতো বয়ে চলে, আর মাটি লেপে সীল আঁটা কলসিতে রেখে পুরোনো করা না হয়, তবে তাতে সীলের ছাপ মারার কোনো অর্থ তিনি দেখেন না। তাই তিনি শব্দটিকে নেন শেষ অর্থে, পানীয়ের শেষাংশ। তিনি আরও বলেন, আরবরা খাতম শব্দটি মেশানো অর্থে বলেছে, এমন কথা তাঁর জানা নেই।"
          },
          {
            "en": "This is a genuine disagreement, and it is kept as such here. Al-Baghawi, with Mujahid, reads a seal left whole until the righteous break it. At-Tabari reads the word towards the drink's final draught, and argues against the literal seal. Ibn Mas'ud, in at-Tabari's chain, reads mixing, which at-Tabari does not accept. The article takes no side. What the next verse adds about the khitam, and the musk the commentators bring with it, is left for 83:26.",
            "bn": "মতভেদটা সত্যিকারের, আর এখানে তা মতভেদ হিসেবেই রাখা হলো। বাগাভীর পাঠে, মুজাহিদের ব্যাখ্যাসহ, এটি এমন সীল, যা নেককাররা না ভাঙা পর্যন্ত অটুট থাকে। তাবারী শব্দটিকে নেন পানীয়ের শেষ চুমুকের দিকে, আর আক্ষরিক সীলের বিপক্ষে যুক্তি দেন। তাবারীর বর্ণিত সনদে ইবন মাসঊদ (রাঃ)-এর পাঠ হলো মিশ্রণ, কিন্তু তাবারী তা মানেননি। এ লেখা কোনো পক্ষ নিচ্ছে না। খিতাম নিয়ে পরের আয়াত যা যোগ করে, আর তাফসীরকারেরা তার সঙ্গে যে মিশকের কথা আনেন, তা ৮৩:২৬ আয়াতের জন্য রাখা থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Narration on Thirst",
          "bn": "তৃষ্ণা নিয়ে এক বর্ণনা"
        },
        "p": [
          {
            "en": "No sound hadith is attached to this verse in the commentaries consulted for it. Ibn Kathir does cite one narration under it, from Imam Ahmad, through 'Atiyya al-'Awfi from Abu Sa'id al-Khudri (RA), and the narrator in Ahmad's chain hesitates over its source: I think he traced it back to the Prophet ﷺ. The same narration, through 'Atiyya from Abu Sa'id, is in al-Tirmidhi, and it is given below whole, in al-Tirmidhi's wording, with his own grading after it.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তাতে আয়াতটির সঙ্গে কোনো সহীহ হাদিস যুক্ত নেই। তবে ইবন কাসীর এ আয়াতের আলোচনায় একটি বর্ণনা এনেছেন। বর্ণনাটি ইমাম আহমাদের, আতিয়্যা আল-আওফীর মাধ্যমে আবূ সাঈদ খুদরী (রাঃ) থেকে। আহমাদের সনদের এক বর্ণনাকারী এর উৎস নিয়ে দ্বিধায় ছিলেন। তিনি বলেন: আমার ধারণা, তিনি একে নবী ﷺ পর্যন্ত পৌঁছে দিয়েছেন। একই বর্ণনা আতিয়্যার মাধ্যমে আবূ সাঈদ থেকে তিরমিযীতেও আছে। নিচে তিরমিযীর ভাষায় পুরোটা দেওয়া হলো, তারপর তাঁর নিজের মূল্যায়ন।"
          },
          {
            "en": "Al-Tirmidhi (2449) records that the Messenger of Allah ﷺ said: \"Whichever believer feeds a hungry believer, Allah feeds him from the fruits of Paradise on the Day of Resurrection. Whichever believer gives drink to a thirsty believer, Allah gives him to drink from the 'sealed nectar' on the Day of Resurrection. Whichever believer clothes a naked believer, Allah clothes him from the green garments of Paradise.\" The phrase rendered sealed nectar is, in the Arabic, al-rahiq al-makhtum, the two words of this verse.",
            "bn": "তিরমিযী (২৪৪৯) বর্ণনা করেছেন, রাসূলুল্লাহ ﷺ বলেছেন: \"যে মুমিন কোনো ক্ষুধার্ত মুমিনকে খাওয়ায়, কিয়ামতের দিন আল্লাহ তাকে জান্নাতের ফল খাওয়াবেন। যে মুমিন কোনো তৃষ্ণার্ত মুমিনকে পান করায়, কিয়ামতের দিন আল্লাহ তাকে সীল-আঁটা রাহীক পান করাবেন। আর যে মুমিন কোনো বস্ত্রহীন মুমিনকে কাপড় পরায়, আল্লাহ তাকে জান্নাতের সবুজ পোশাক পরাবেন।\" এখানে আরবি শব্দবন্ধটি হলো আর-রাহীকুল মাখতূম, ঠিক এ আয়াতের দুটি শব্দ।"
          },
          {
            "en": "Al-Tirmidhi's grading must be reported as he gave it. He calls the hadith gharib, and he adds that it has also been narrated from 'Atiyya from Abu Sa'id as mawquf, stopping at Abu Sa'id rather than reaching the Prophet ﷺ, and that this is more correct in his view and more likely. So the collector himself prefers the version that is Abu Sa'id's own saying. The article reports the narration for that reason and builds nothing on it as a word of the Prophet ﷺ.",
            "bn": "তিরমিযীর মূল্যায়ন তিনি যেভাবে দিয়েছেন, ঠিক সেভাবেই জানাতে হবে। তিনি হাদিসটিকে গরীব বলেছেন। সঙ্গে যোগ করেছেন, এটি আতিয়্যার মাধ্যমে আবূ সাঈদ থেকে মাওকূফ হিসেবেও বর্ণিত হয়েছে, অর্থাৎ নবী ﷺ পর্যন্ত না পৌঁছে আবূ সাঈদেই থেমে গেছে। আর তাঁর মতে সেটিই বেশি সঠিক ও বেশি সম্ভাব্য। অর্থাৎ সংকলক নিজেই সেই রূপটিকে অগ্রাধিকার দেন, যেখানে কথাটি আবূ সাঈদের নিজের। তাই এ লেখা বর্ণনাটি উল্লেখ করছে ঠিক এই মূল্যায়নসহ, আর একে নবী ﷺ-এর বাণী ধরে এর উপর কিছু দাঁড় করাচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Silences Around the Drink",
          "bn": "পানীয় নিয়ে যা বলা হয়নি"
        },
        "p": [
          {
            "en": "Some things are absent from the commentaries consulted for this verse, and the article does not supply them. None of them, on this verse, compares the drink of Paradise with any drink of this world, and none describes its effects on those who drink it. None cites another verse on the drinks of Paradise in explaining this verse, so no such verse is linked here. Ma'arif al-Qur'an, whose commentary covers 83:21 to 83:25 together, spends its length on the abode of souls and says nothing of the drink.",
            "bn": "এ আয়াতের জন্য পড়া তাফসীরগুলোতে কিছু বিষয় নেই, আর এ লেখাও সেগুলো নিজে থেকে যোগ করছে না। এ আয়াতের আলোচনায় তাদের কেউ জান্নাতের পানীয়কে দুনিয়ার কোনো পানীয়ের সঙ্গে তুলনা করেননি। যারা পান করবে তাদের উপর এর কী প্রভাব, তাও কেউ বর্ণনা করেননি। এ আয়াত ব্যাখ্যায় কেউ জান্নাতের পানীয় নিয়ে অন্য কোনো আয়াত উল্লেখ করেননি, তাই এখানেও তেমন আয়াত জোড়া হলো না। মাআরিফুল কুরআন ৮৩:২১ থেকে ৮৩:২৫ পর্যন্ত একসঙ্গে আলোচনা করেছে। তার পুরো জায়গা জুড়ে আছে রূহের অবস্থানের প্রশ্ন, পানীয় নিয়ে সেখানে কোনো কথা নেই।"
          },
          {
            "en": "The passage also runs on past this verse, and its later details are not taken up here. 83:26, the verse that follows, has its own words about the drink and its own call. What is mixed into the drink, and the spring it comes from, are the subject of 83:27 and 83:28. Al-Muyassar's single summary of 83:23 to 83:28 shows how closely these verses belong together, but each of them has its own words to weigh, and this article keeps to the four in front of it.",
            "bn": "অংশটি এ আয়াতের পরেও এগিয়ে চলে, তবে পরের বিবরণগুলো এখানে ধরা হলো না। পরের আয়াত ৮৩:২৬-এ পানীয় নিয়ে নিজস্ব কথা আছে, নিজস্ব আহ্বানও আছে। পানীয়ে কী মেশানো হবে, আর তা কোন ঝরনা থেকে আসে, সে বিষয় ৮৩:২৭ ও ৮৩:২৮ আয়াতের। মুয়াসসার ৮৩:২৩ থেকে ৮৩:২৮ পর্যন্ত এক টানা সারসংক্ষেপ দিয়েছে। তাতে বোঝা যায় আয়াতগুলো কতটা ঘনিষ্ঠভাবে জড়ানো। তবু প্রতিটি আয়াতের নিজের শব্দ আছে, যা আলাদা করে ভাবার মতো। এ লেখা তাই সামনের চারটি শব্দেই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Served, and Kept Waiting",
          "bn": "তোলা আছে যাদের জন্য"
        },
        "p": [
          {
            "en": "The verse can be read slowly, word by word, as the commentators read it. Yusqawna: the righteous do not fetch their drink; it is brought to them. Rahiq: whichever gloss is followed, the commentators consulted here describe it by purity, by choiceness, by pleasure. Makhtum: on al-Baghawi's reading, it waits sealed until the righteous open it, untouched by any other hand. The reflection drawn here is the reader's own, not a claim of the commentators: what is waiting is being kept for someone.",
            "bn": "আয়াতটি ধীরে ধীরে, শব্দ ধরে ধরে পড়া যায়, যেভাবে তাফসীরকারেরা পড়েছেন। ইউসকাওনা: নেককারদের নিজে গিয়ে পানীয় আনতে হবে না, তাদের কাছে এনে দেওয়া হবে। রাহীক: যে ব্যাখ্যাই ধরা হোক, এখানে যাঁদের তাফসীর পড়া হয়েছে, তাঁরা একে চিনিয়েছেন খাঁটিত্ব, বাছাই করা মান আর তৃপ্তি দিয়ে। মাখতূম: বাগাভীর পাঠে নেককাররা নিজেরা না খোলা পর্যন্ত এটি সীল-আঁটা অবস্থায় অপেক্ষা করে, অন্য কোনো হাত তা ছোঁয় না। এখান থেকে যে ভাবনা আসে তা পাঠকের নিজের, তাফসীরকারদের দাবি নয়: যা অপেক্ষা করছে, তা কারও জন্য তুলে রাখা।"
          },
          {
            "en": "The same surah warned at 83:14 that what people earned had covered their hearts like rust. Read beside that warning, this verse describes a drink with nothing mixed into it, given to those whose record the surah has just placed high. The surah does not make that comparison itself; the reader may. The practical question is simple. A gift kept sealed is kept for the people it was meant for. The verse that follows, 83:26, turns from describing the drink to asking who will strive for it.",
            "bn": "এই সূরাই ৮৩:১৪ আয়াতে সতর্ক করেছে, মানুষ যা কামাই করেছে, তা মরিচার মতো তাদের অন্তর ঢেকে ফেলেছে। সেই সতর্কবাণীর পাশে রেখে পড়লে এ আয়াত এমন পানীয়ের কথা বলে, যাতে কিছুই মেশানো নেই। তা দেওয়া হবে তাদের, যাদের আমলনামা সূরাটি একটু আগেই উঁচু জায়গায় রেখেছে। এ তুলনা সূরা নিজে করেনি, পাঠক করতে পারেন। আমলের প্রশ্নটা সোজা। সীল-আঁটা উপহার তোলা থাকে তাদেরই জন্য, যাদের জন্য তা রাখা হয়েছে। পরের আয়াত ৮৩:২৬ পানীয়ের বর্ণনা থেকে সরে গিয়ে জিজ্ঞেস করে, এর জন্য কারা চেষ্টা করবে।"
          }
        ]
      }
    ]
  },
  "83:28": {
    "sections": [
      {
        "h": {
          "en": "Four Words at the Source",
          "bn": "উৎসের কাছে চার শব্দ"
        },
        "p": [
          {
            "en": "'Aynan yashrabu biha al-muqarrabun: a spring from which those brought near drink. The verse is four Arabic words, and it completes a sentence begun in the verse before. 83:25 told of the righteous being given a sealed drink, rahiq makhtum; 83:26 said that its khitam is musk and told those who compete to compete for this; 83:27 added that its mixture, mizaj, comes from Tasnim. This verse then says what Tasnim is, a spring, and names those who drink from it.",
            "bn": "আইনান ইয়াশরাবু বিহাল মুকাররাবূন: একটি ঝরনা, যা থেকে পান করেন নৈকট্যপ্রাপ্তরা। আরবিতে আয়াতটি চারটি শব্দের, আর আগের আয়াতে শুরু হওয়া বাক্যটা এখানে এসে শেষ হয়। ৮৩:২৫ জানিয়েছে, পুণ্যবানদের পান করানো হবে সীল-আঁটা পানীয়, রাহীকুম মাখতূম। ৮৩:২৬ বলেছে, তার খিতাম মিশক, আর প্রতিযোগীদের ডেকে বলেছে এর জন্যই প্রতিযোগিতা করতে। ৮৩:২৭ যোগ করেছে, তার মিশ্রণ, মিযাজ, আসে তাসনীম থেকে। এবার এ আয়াত বলে দেয় তাসনীম আসলে কী: একটি ঝরনা। সঙ্গে জানায়, কারা তা থেকে পান করেন।"
          },
          {
            "en": "So the passage moves in two steps. First come the righteous, al-abrar, named in 83:22, and the drink they are served. Then a second name appears, al-muqarrabun, those brought near, with a spring of their own. The commentators read the two steps as two ranks, and much of what follows is their account of the difference. Before that comes the grammar, because the verse's first word, 'aynan, stands in the accusative case, and the grammarians did not agree on why.",
            "bn": "অর্থাৎ অংশটি এগোয় দুই ধাপে। প্রথমে পুণ্যবানরা, আল-আবরার, যাদের নাম এসেছে ৮৩:২২-এ, আর তাদের দেওয়া পানীয়। তারপর আসে দ্বিতীয় একটি নাম, আল-মুকাররাবূন, নৈকট্যপ্রাপ্তরা, আর তাঁদের জন্য একটি ঝরনা। তাফসীরকারেরা এই দুই ধাপকে দেখেছেন মর্যাদার দুই স্তর হিসেবে। সামনের আলোচনার বড় অংশ সেই পার্থক্য নিয়েই। তবে তার আগে ব্যাকরণ। কারণ আয়াতের প্রথম শব্দ আইনান যবরযুক্ত, আর কেন যবর, তা নিয়ে ব্যাকরণবিদেরা একমত হননি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Case Ending, Many Readings",
          "bn": "এক যবরের নানা ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari says plainly that the scholars of Arabic differed over what makes 'aynan accusative. Some Basran grammarians, he reports, allowed either of two answers: it is the object of yusqawna in 83:25, so they are given a spring to drink; or it is praise, cut off from the sentence, as if one said a'ni, I mean, a spring. Some Kufan grammarians also gave two. In one, Tasnim acts as a verbal noun governing 'aynan, as it'am governs yatiman in 90:14 and 90:15. In the other, the sense is water raised up as a spring.",
            "bn": "তাবারী সোজাসুজি বলেন, আইনান কেন যবরযুক্ত, তা নিয়ে আরবি ভাষার পণ্ডিতদের মধ্যে মতভেদ হয়েছে। তাঁর বর্ণনায় বসরার কয়েকজন ব্যাকরণবিদ দুটি উত্তরের যেকোনোটি মেনে নিতেন। এক, শব্দটি ৮৩:২৫-এর ইউসকাওনা ক্রিয়ার কর্ম, অর্থাৎ তাদের পান করানো হবে একটি ঝরনা। দুই, এটি প্রশংসা, বাক্য থেকে আলাদা করে আনা, যেন বলা হচ্ছে আ'নী, আমি বোঝাচ্ছি, একটি ঝরনা। কুফার কয়েকজন ব্যাকরণবিদও দুটি পথ দেখিয়েছেন। একটিতে তাসনীম ক্রিয়াবাচক বিশেষ্য হয়ে আইনানকে কর্ম বানায়, যেমন ৯০:১৪ ও ৯০:১৫ আয়াতে ইত'আম শব্দটি ইয়াতীমানকে কর্ম বানিয়েছে। অন্যটিতে অর্থ দাঁড়ায়: এমন পানি, যা ঝরনা হয়ে উঁচুতে উঠেছে।"
          },
          {
            "en": "Al-Qurtubi gives the same field with names attached. His own first line is that 'aynan is accusative as praise. He then reports az-Zajjaj: it is a hal, a circumstantial word describing Tasnim, and Tasnim is a definite name. If Tasnim is taken instead as a verbal noun, 'aynan becomes its object, like yatiman in 90:15, and al-Qurtubi says this is the view of al-Farra'. For al-Akhfash the governing word is yusqawna: they are given a spring to drink, or from a spring. For al-Mubarrad it is praise, with a'ni understood. Al-Baghawi states only: accusative as hal.",
            "bn": "কুরতুবী একই মতগুলো এনেছেন, সঙ্গে প্রবক্তাদের নাম। তাঁর নিজের প্রথম কথা: আইনান যবরযুক্ত প্রশংসা হিসেবে। এরপর তিনি যাজ্জাজের মত আনেন: শব্দটি হাল, তাসনীমের অবস্থা বোঝাচ্ছে, আর তাসনীম একটি নির্দিষ্ট নাম। তাসনীমকে যদি ক্রিয়াবাচক বিশেষ্য ধরা হয়, তবে আইনান হবে তার কর্ম, ৯০:১৫ আয়াতের ইয়াতীমানের মতো। কুরতুবী জানান, এটি ফাররার মত। আখফাশের কাছে শাসক শব্দটি ইউসকাওনা: তাদের পান করানো হবে একটি ঝরনা, অথবা ঝরনা থেকে। মুবাররাদের কাছে এটি প্রশংসা, যেখানে আ'নী শব্দটি উহ্য। বাগাভী শুধু এটুকু বলেন: হাল হিসেবে যবর।"
          },
          {
            "en": "At-Tabari then gives his own choice and his reason. Tasnim, he says, is a definite name and 'aynan is indefinite, so 'aynan is accusative because it qualifies Tasnim. He grounds this in the reports he had already cited from the people of interpretation, that Tasnim is the spring itself. The other answers stand as he and al-Qurtubi record them, and this article does not choose between them.",
            "bn": "এরপর তাবারী নিজের পছন্দ জানান, সঙ্গে কারণও। তাঁর মতে তাসনীম নির্দিষ্ট নাম, আর আইনান অনির্দিষ্ট। তাই আইনান যবর পেয়েছে তাসনীমের গুণ বা বিবরণ হিসেবে। এর ভিত্তি হিসেবে তিনি দেখান তাফসীরবিদদের সেই বর্ণনাগুলো, যা তিনি আগেই এনেছেন: তাসনীম নিজেই সেই ঝরনা। বাকি উত্তরগুলো তাবারী ও কুরতুবী যেভাবে লিখেছেন সেভাবেই থাকল। কোনটি ঠিক, এ লেখা তা বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Drawn From Height",
          "bn": "উচ্চতা থেকে আসা নাম"
        },
        "p": [
          {
            "en": "On the name Tasnim itself, the texts give a derivation and a doubt. At-Tabari, commenting on 83:27, says tasnim is the pattern taf'il from the phrase sannamathum al-'ayn, said when one makes a spring run over people from above them. Here, then, it means water that comes down on them from above and flows down over them. He adds that Mujahid and al-Kalbi said the same. Mujahid, in his chain, says: Tasnim rises high. Al-Kalbi says: it pours down on them from above, and it is the drink of those brought near.",
            "bn": "তাসনীম নামটি নিয়ে উৎসগুলোতে আছে একটি ব্যুৎপত্তি, আর একটি সংশয়। ৮৩:২৭-এর তাফসীরে তাবারী বলেন, তাসনীম তাফ'ঈল ওজনের শব্দ। এসেছে সান্নামাতহুমুল আইন কথাটি থেকে, যা বলা হয় যখন কেউ ঝরনাকে লোকদের মাথার উপর থেকে তাদের উপর বইয়ে দেয়। তাই এখানে এর অর্থ: এমন পানি, যা উপর থেকে তাদের উপর নেমে আসে, গড়িয়ে পড়ে। তিনি জানান, মুজাহিদ ও কালবীও একই কথা বলেছেন। তাঁর সনদে মুজাহিদ বলেন: তাসনীম উঁচুতে ওঠে। কালবী বলেন: তা উপর থেকে তাদের উপর ঝরে পড়ে, আর তা নৈকট্যপ্রাপ্তদের পানীয়।"
          },
          {
            "en": "Al-Qurtubi, also on 83:27, gives the root sense in the language as elevation, irtifa': a spring of water running from high to low. From it, he says, comes sanam al-ba'ir, the camel's hump, so called for its height on the body, and the word for raising a grave into a mound. Al-Muyassar calls Tasnim a spring in Paradise known by that name for its height. On the other side stands az-Zajjaj, whom al-Qurtubi cites under this verse: Tasnim is definite, and no derivation is known for it. Both positions are kept here.",
            "bn": "কুরতুবীও ৮৩:২৭-এর আলোচনায় বলেন, ভাষায় শব্দটির মূল অর্থ উচ্চতা, ইরতিফা'। অর্থাৎ এমন পানির ঝরনা, যা উঁচু থেকে নিচে বয়ে যায়। তাঁর মতে এখান থেকেই এসেছে সানামুল বাঈর, উটের কুঁজ, শরীরের উপর উঁচু হয়ে থাকার কারণে। কবরকে উঁচু করে কুঁজের মতো বানানোর শব্দও এখান থেকে। মুয়াসসার তাসনীমকে বলে জান্নাতের এমন এক ঝরনা, যার এ নাম তার উচ্চতার জন্য। অন্য দিকে আছেন যাজ্জাজ, যাঁর কথা কুরতুবী এই আয়াতের নিচে এনেছেন: তাসনীম একটি নির্দিষ্ট নাম, এর কোনো ব্যুৎপত্তি জানা নেই। দুটি মতই এখানে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "From Beneath the Throne",
          "bn": "আরশের নিচ থেকে বের হওয়া"
        },
        "p": [
          {
            "en": "Some early figures describe the spring more fully, and each speaks for himself. Ibn Zayd, in at-Tabari's chain, says: we were told that it is a spring that comes out from beneath the Throne, and that it is the mixture of this wine, meaning the rahiq. The words we were told, balaghana, matter: he does not say from whom he heard it. Al-Qurtubi gives Ibn Zayd's report too, with the same balaghana and a spring running from beneath the Throne. Ad-Dahhak, in at-Tabari, says only: a drink named Tasnim, and it is among the noblest of drinks.",
            "bn": "প্রথম যুগের কয়েকজন ঝরনাটির আরও বিস্তারিত বিবরণ দিয়েছেন। প্রত্যেকের কথা তাঁর নিজের নামেই থাকছে। তাবারীর সনদে ইবন যায়দ বলেন: আমাদের কাছে খবর পৌঁছেছে যে এটি এমন এক ঝরনা, যা আরশের নিচ থেকে বের হয়, আর এটিই এই শরাবের, অর্থাৎ রাহীকের মিশ্রণ। বালাগানা, আমাদের কাছে খবর পৌঁছেছে, কথাটি গুরুত্বপূর্ণ। কার কাছ থেকে শুনেছেন, তা তিনি বলেননি। কুরতুবীও ইবন যায়দের বর্ণনাটি এনেছেন, সেই একই বালাগানা দিয়ে: আরশের নিচ থেকে বয়ে চলা এক ঝরনা। তাবারীতে দাহহাক শুধু এটুকু বলেন: তাসনীম নামের এক পানীয়, যা সবচেয়ে সম্মানিত পানীয়গুলোর একটি।"
          },
          {
            "en": "Al-Qurtubi relays from Qatada a fuller picture: Tasnim is a spring that runs through the air by Allah's power and pours into the vessels of the people of Paradise according to their measure; when they are full the water holds back, not a drop falls to the ground, and they have no need to draw water. Ibn Kathir names Abu Salih and ad-Dahhak for the view that Tasnim is the noblest and highest drink of the people of Paradise. At-Tabari's own paraphrase is a spring made to run over them from above.",
            "bn": "কুরতুবী কাতাদা থেকে আরও পূর্ণ একটি ছবি এনেছেন। তাসনীম এমন এক ঝরনা, যা আল্লাহর কুদরতে বাতাসের মধ্য দিয়ে বয়ে চলে। জান্নাতবাসীদের পাত্রে তা ঢালা হয় প্রত্যেকের প্রয়োজনমতো। পাত্র ভরে গেলে পানি থেমে যায়, এক ফোঁটাও মাটিতে পড়ে না, আর তাদের পানি তুলে আনারও দরকার হয় না। ইবন কাসীর আবু সালিহ ও দাহহাকের নাম নিয়ে বলেন, তাসনীম জান্নাতবাসীদের সবচেয়ে সম্মানিত ও সবচেয়ে উঁচু পানীয়। আর তাবারীর নিজের ভাষ্যে এটি এমন এক ঝরনা, যা উপর থেকে তাদের উপর বইয়ে দেওয়া হয়।"
          },
          {
            "en": "Two reports hold back from describing it at all. Al-Hasan, in at-Tabari's chain, says of Tasnim: hidden things that Allah has hidden for the people of Paradise. Al-Qurtubi reports Ibn 'Abbas saying that Tasnim is among what Allah meant in 32:17, no soul knows what has been hidden for them of the comfort of eyes. Al-Qurtubi also mentions a mursal report of al-Hasan on the point, which he does not grade, and nothing here rests on it.",
            "bn": "দুটি বর্ণনা এর বিবরণ দেওয়া থেকেই বিরত থাকে। তাবারীর সনদে হাসান তাসনীম সম্পর্কে বলেন: এগুলো গোপন জিনিস, যা আল্লাহ জান্নাতবাসীদের জন্য গোপন রেখেছেন। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন, তাসনীম সেই জিনিসগুলোর একটি, যার কথা আল্লাহ বলেছেন ৩২:১৭ আয়াতে: কেউ জানে না, তাদের জন্য চোখজুড়ানো কী লুকিয়ে রাখা হয়েছে। কুরতুবী এ বিষয়ে হাসানের একটি মুরসাল বর্ণনার কথাও উল্লেখ করেন। তিনি এর কোনো মান নির্ধারণ করেননি, আর এখানে এর উপর কিছুই দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Drinking By It, or From It",
          "bn": "তা দিয়ে, নাকি তা থেকে"
        },
        "p": [
          {
            "en": "The verse says yashrabu biha, literally they drink by it or with it, where one might expect minha, from it. Al-Baghawi addresses this directly: biha means minha. Al-Qurtubi's paraphrase uses minha as well: the people of Jannat 'Adn drink from it. Al-Muyassar says the spring was prepared so that those brought near would drink from it and take delight in it. The plain sense in all three is the same. The spring is not a flavouring added to something else; it is what they drink.",
            "bn": "আয়াতে আছে ইয়াশরাবু বিহা, শব্দে শব্দে: তারা তা দিয়ে পান করে। অথচ স্বাভাবিকভাবে আশা করা যেত মিনহা, তা থেকে। বাগাভী সরাসরি এ প্রশ্নের উত্তর দেন: বিহা মানে মিনহা। কুরতুবীর ব্যাখ্যাতেও মিনহা: জান্নাতে আদনের অধিবাসীরা তা থেকে পান করেন। মুয়াসসার বলে, ঝরনাটি প্রস্তুত রাখা হয়েছে, যেন নৈকট্যপ্রাপ্তরা তা থেকে পান করেন আর তার স্বাদ উপভোগ করেন। তিনটি ব্যাখ্যার সরল অর্থ একই। এখানে ঝরনাটা অন্য কিছুতে মেশানো স্বাদ নয়, এটাই তাঁদের পানীয়।"
          },
          {
            "en": "Al-Baghawi then adds a second reading under the words it is said, qila: those brought near drink it pure, sirfan. That short line opens the question that takes up most of the commentary on this verse. If Tasnim is the mixture in the drink of the righteous, as 83:27 says, what is it to those brought near? The answer most of the commentators give is that one water reaches two groups in two ways: as a blend for one and unmixed for the other.",
            "bn": "এরপর বাগাভী কীলা, বলা হয়, কথাটি দিয়ে দ্বিতীয় একটি ব্যাখ্যা যোগ করেন: নৈকট্যপ্রাপ্তরা তা পান করেন খাঁটি অবস্থায়, সিরফান। এই ছোট্ট লাইন থেকেই খোলে সেই প্রশ্ন, যা নিয়ে এ আয়াতের তাফসীরের বেশির ভাগ জায়গা খরচ হয়েছে। ৮৩:২৭ অনুযায়ী তাসনীম যদি পুণ্যবানদের পানীয়ের মিশ্রণ হয়, তবে নৈকট্যপ্রাপ্তদের কাছে তা কী? অধিকাংশ তাফসীরকারের উত্তর: একই পানি দুই দলের কাছে পৌঁছায় দুইভাবে। এক দলের কাছে মিশ্রণ হয়ে, অন্য দলের কাছে মিশ্রণ ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Unmixed for the Near Ones",
          "bn": "নৈকট্যপ্রাপ্তদের জন্য অমিশ্র"
        },
        "p": [
          {
            "en": "At-Tabari, on 83:27, lists those who said so. Through Masruq he reports 'Abdullah ibn Mas'ud: a spring in Paradise that those brought near drink, and it is mixed for the companions of the right, ashab al-yamin. Another of his chains to Ibn Mas'ud adds pure, sirfan, and Masruq says the same in his own name. Malik ibn al-Harith says: in Paradise is a spring from which those brought near drink pure, and it is mixed for the rest of the people of Paradise. Through Sa'id ibn Jubayr, Ibn 'Abbas says it is mixed for those below them.",
            "bn": "৮৩:২৭-এর তাফসীরে তাবারী এ মতের প্রবক্তাদের তালিকা দেন। মাসরূকের সূত্রে তিনি আবদুল্লাহ ইবন মাসঊদ (রাঃ)-এর কথা আনেন: জান্নাতের একটি ঝরনা, যা থেকে নৈকট্যপ্রাপ্তরা পান করেন, আর আসহাবুল ইয়ামীন, ডান দিকের লোকদের জন্য তা মেশানো হয়। তাঁর আরেক সনদে ইবন মাসঊদ (রাঃ)-এর বর্ণনায় খাঁটি, সিরফান, শব্দটিও আছে। মাসরূক নিজের নামেও একই কথা বলেছেন। মালিক ইবনুল হারিস বলেন: জান্নাতে একটি ঝরনা আছে, যা থেকে নৈকট্যপ্রাপ্তরা খাঁটি পান করেন, আর বাকি জান্নাতবাসীদের জন্য তা মেশানো হয়। সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) বলেন, তাঁদের চেয়ে নিচের স্তরের লোকদের জন্য তা মেশানো হয়।"
          },
          {
            "en": "Qatada, in at-Tabari, calls it a noble drink, a spring in Paradise that those brought near drink pure, mixed for the rest of the people of Paradise. Abu Salih says it is the noblest drink in Paradise, pure for those brought near and a mixture for the people of Paradise. Ibn Kathir names Ibn Mas'ud, Ibn 'Abbas, Masruq, Qatada and others for the reading under this verse: those brought near drink it pure, and it is mixed for the companions of the right. At-Tabari adopts it in his own gloss, and al-Qurtubi says it too.",
            "bn": "তাবারীতে কাতাদা একে বলেন সম্মানিত পানীয়: জান্নাতের একটি ঝরনা, যা থেকে নৈকট্যপ্রাপ্তরা খাঁটি পান করেন, আর বাকি জান্নাতবাসীদের জন্য তা মেশানো হয়। আবু সালিহ বলেন, এটি জান্নাতের সবচেয়ে সম্মানিত পানীয়, নৈকট্যপ্রাপ্তদের জন্য খাঁটি, আর জান্নাতবাসীদের জন্য মিশ্রণ। এই আয়াতের নিচে ইবন কাসীর এ ব্যাখ্যার জন্য ইবন মাসঊদ (রাঃ), ইবন আব্বাস (রাঃ), মাসরূক, কাতাদা ও আরও কয়েকজনের নাম নেন: নৈকট্যপ্রাপ্তরা তা খাঁটি পান করেন, আর ডান দিকের লোকদের জন্য তা মেশানো হয়। তাবারী নিজের ব্যাখ্যাতেও এ মতই নিয়েছেন, কুরতুবীও একই কথা বলেন।"
          },
          {
            "en": "As-Sa'di gives a reason. Tasnim, he says, is the highest of the drinks of Paradise without exception, and that is why it is kept pure for those brought near, who are the highest of creation in rank, while for the companions of the right it is mixed, blended with the rahiq and other delicious drinks. One report in at-Tabari stands apart: Ibn 'Abbas, by a second chain, calls it a spring of the water of Paradise with which the wine is mixed, and says nothing of anyone drinking it pure.",
            "bn": "সা'দী এর একটি কারণ দেখান। তাঁর মতে তাসনীম জান্নাতের সব পানীয়ের মধ্যে নিঃশর্তভাবে সবচেয়ে উঁচু। সেজন্যই তা খাঁটি রাখা হয়েছে নৈকট্যপ্রাপ্তদের জন্য, যাঁরা মর্যাদায় সৃষ্টির সবচেয়ে উঁচু স্তরে। আর ডান দিকের লোকদের জন্য তা মেশানো হয় রাহীক ও অন্যান্য সুস্বাদু পানীয়ের সঙ্গে। তাবারীর একটি বর্ণনা অবশ্য একটু আলাদা। আরেকটি সনদে ইবন আব্বাস (রাঃ) একে বলেন জান্নাতের পানির এমন এক ঝরনা, যা দিয়ে শরাব মেশানো হয়। কেউ তা খাঁটি পান করেন কি না, সে কথা এ বর্ণনায় নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Stands Nearest the Spring",
          "bn": "ঝরনার সবচেয়ে কাছে কারা"
        },
        "p": [
          {
            "en": "Who are al-muqarrabun here? Al-Qurtubi says: the people of Jannat 'Adn, and they are the most excellent of the people of Paradise. As-Sa'di, as above, calls them the highest of creation in rank. At-Tabari's gloss calls them those brought near to Allah. The reports give the other group three different names: the companions of the right, the rest of the people of Paradise, or those below them. Each of these wordings places both groups inside Paradise. The difference they describe is a difference of rank.",
            "bn": "এখানে আল-মুকাররাবূন কারা? কুরতুবী বলেন: জান্নাতে আদনের অধিবাসীরা, যাঁরা জান্নাতবাসীদের মধ্যে শ্রেষ্ঠ। সা'দী, যেমন আগে এসেছে, তাঁদের বলেন মর্যাদায় সৃষ্টির সবচেয়ে উঁচু স্তরের মানুষ। তাবারীর ব্যাখ্যায় তাঁরা আল্লাহর নৈকট্যপ্রাপ্ত। অন্য দলটির পরিচয় বর্ণনাগুলোতে এসেছে তিনটি ভিন্ন নামে: ডান দিকের লোকেরা, বাকি জান্নাতবাসীরা, অথবা তাঁদের চেয়ে নিচের স্তরের লোকেরা। প্রতিটি ভাষ্যেই দুই দলই জান্নাতের ভেতরে। তাঁরা যে পার্থক্যের কথা বলেন, তা মর্যাদার পার্থক্য।"
          },
          {
            "en": "The same word appeared at 83:21, where those brought near witness the record of the righteous; the commentators there read them mostly as angels. Here the near ones drink, and the commentators consulted speak of them as people of Paradise. The wording also echoes another surah. 76:5 and 76:6 say the righteous drink from a cup whose mixture is kafur, then 'aynan yashrabu biha 'ibadu-llah: a spring from which the servants of Allah drink. Al-Qurtubi says he has mentioned this material in Surat al-Insan, but no commentary consulted here sets the two passages side by side.",
            "bn": "একই শব্দ এসেছিল ৮৩:২১-এ। সেখানে নৈকট্যপ্রাপ্তরা পুণ্যবানদের আমলনামা প্রত্যক্ষ করেন, আর তাফসীরকারেরা তাঁদের বেশির ভাগই ফেরেশতা বলে বুঝেছেন। এখানে নৈকট্যপ্রাপ্তরা পান করেন, আর এখানকার তাফসীরগুলো তাঁদের কথা বলে জান্নাতবাসী হিসেবে। শব্দগুলোর প্রতিধ্বনি আরেকটি সূরাতেও শোনা যায়। ৭৬:৫ ও ৭৬:৬ আয়াতে পুণ্যবানরা পান করেন এমন পেয়ালা থেকে, যার মিশ্রণ কাফূর। তারপর আসে আইনান ইয়াশরাবু বিহা ইবাদুল্লাহ: একটি ঝরনা, যা থেকে আল্লাহর বান্দারা পান করেন। কুরতুবী জানান, এ বিষয়ের কথা তিনি সূরা আল-ইনসানে উল্লেখ করেছেন। তবে এখানে দেখা কোনো তাফসীর দুটি অংশকে পাশাপাশি রেখে আলোচনা করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Blend Now, a Spring Ahead",
          "bn": "আজ মিশ্রণ, সামনে ঝরনা"
        },
        "p": [
          {
            "en": "Some things are absent from the texts fetched for this verse. None of them attaches a hadith to it, so none is quoted here. Ma'arif al-Qur'an's entry for these verses spends itself on 83:26 and its call to compete, and says nothing of the spring. None of the texts describes the taste of Tasnim or compares it with any drink of this world. What they give is its name, its height, its place in the drink of the righteous, and the rank of those who drink it unmixed.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা লেখাগুলোতে কিছু জিনিস নেই। কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। মাআরিফুল কুরআন এ আয়াতগুলোর আলোচনা পুরোটাই খরচ করেছে ৮৩:২৬ আর তার প্রতিযোগিতার ডাক নিয়ে, ঝরনার কথা সেখানে নেই। তাসনীমের স্বাদ কেমন, কিংবা দুনিয়ার কোনো পানীয়ের সঙ্গে তার তুলনা, কোনো লেখাতেই আসেনি। যা এসেছে তা হলো: তার নাম, তার উচ্চতা, পুণ্যবানদের পানীয়ে তার জায়গা, আর যাঁরা তা খাঁটি পান করেন তাঁদের মর্যাদা।"
          },
          {
            "en": "The verse comes right after 83:26 tells those who would compete to compete for this. Read with the commentators, it shows that the race has more than one finishing line: what one group receives as a flavouring, another drinks at the source. None of this is a judgement on anyone now living. The verse names a rank in the Hereafter and leaves to Allah who reaches it. It cannot be used to place any believer, oneself included, above or below another.",
            "bn": "আয়াতটি আসে ঠিক ৮৩:২৬-এর পরে, যেখানে বলা হয়েছে প্রতিযোগীরা যেন এর জন্যই প্রতিযোগিতা করে। তাফসীরকারদের সঙ্গে মিলিয়ে পড়লে বোঝা যায়, এ দৌড়ের শেষ সীমা একটা নয়। এক দল যা পায় স্বাদ বাড়ানোর মিশ্রণ হিসেবে, আরেক দল তা পান করে উৎস থেকেই। তবে এর কোনো কিছুই এখন জীবিত কোনো মানুষের ব্যাপারে রায় নয়। আয়াতটি আখিরাতের একটি মর্যাদার নাম বলে, আর কে সেখানে পৌঁছাবে তা আল্লাহর হাতে ছেড়ে দেয়। নিজেকে বা অন্য কোনো মুমিনকে কারও উপরে বা নিচে বসানোর কাজে এ আয়াত ব্যবহার করা যায় না।"
          },
          {
            "en": "What the verse can do is lift the aim. A reader might ask which rank he or she is working towards, and whether the effort matches the hope. The verse gives no list of deeds, and none is offered here as its meaning. It leaves an image instead: a spring that comes down from above, a drink kept pure for those brought near, and, one verse earlier, the plain invitation to compete for this.",
            "bn": "আয়াতটি যা করতে পারে তা হলো লক্ষ্যটাকে উঁচু করা। পাঠক নিজেকে জিজ্ঞেস করতে পারেন, আমি কোন স্তরের দিকে কাজ করছি, আর আমার চেষ্টা কি আমার আশার সমান? আয়াতটি কোনো আমলের তালিকা দেয় না, আর এখানেও তার অর্থ হিসেবে কোনো তালিকা দেওয়া হচ্ছে না। বরং আয়াত রেখে যায় একটি ছবি: উপর থেকে নেমে আসা এক ঝরনা, নৈকট্যপ্রাপ্তদের জন্য খাঁটি রাখা এক পানীয়। আর এক আয়াত আগে সেই সরল আহ্বান: এর জন্যই প্রতিযোগিতা করো।"
          }
        ]
      }
    ]
  },
  "83:29": {
    "sections": [
      {
        "h": {
          "en": "Eight Words, Looking Back",
          "bn": "আট শব্দে পেছনে ফিরে দেখা"
        },
        "p": [
          {
            "en": "Inna alladhina ajramu kanu mina alladhina amanu yadhakun: indeed, those who committed crimes used to laugh at those who believed. In Arabic the verse is eight words. It comes straight after 83:22 to 83:28, the couches, the radiance in the faces, the sealed drink and the spring of Tasnim. As-Sa'di explains the turn: having mentioned the recompense of the criminals and of the believers, and the vast gap between them, Allah tells that the criminals used to mock the believers in the world.",
            "bn": "ইন্নাল্লাযীনা আজরামূ কানূ মিনাল্লাযীনা আমানূ ইয়াদহাকূন: নিশ্চয়ই যারা অপরাধ করেছিল, তারা ঈমানদারদের নিয়ে হাসত। আরবিতে আয়াতটি আটটি শব্দের। এর ঠিক আগে ৮৩:২২ থেকে ৮৩:২৮ পর্যন্ত এসেছে উঁচু আসন, মুখে নিয়ামতের দীপ্তি, সীল-আঁটা পানীয় আর তাসনীমের ঝর্ণা। এই মোড় ঘোরার কারণ সা'দী বুঝিয়ে দেন। অপরাধী আর ঈমানদার, দুই দলের প্রতিদান এবং দুয়ের মাঝে বিশাল ফারাকের কথা বলার পর আল্লাহ জানাচ্ছেন, দুনিয়াতে অপরাধীরা ঈমানদারদের নিয়ে ঠাট্টা করত।"
          },
          {
            "en": "The wording holds the point. Kanu, they used to, makes the laughter a habit that went on, not a single moment. The phrase mina alladhina amanu, at those who believed, is placed before the verb, and yadhakun, they laugh, closes the verse. Ibn Kathir opens his comment by fixing the setting: Allah informs about the criminals that in the abode of this world they used to laugh at the believers. The Muyassar paraphrases this verse and the four after it in one passage, and this article follows that unit up to 83:33.",
            "bn": "শব্দের গঠনেই কথাটা ধরা আছে। কানূ, তারা করত, হাসিটাকে বানিয়ে দেয় চলমান অভ্যাস, এক মুহূর্তের ঘটনা নয়। আরবিতে মিনাল্লাযীনা আমানূ, ঈমানদারদের নিয়ে, অংশটি ক্রিয়ার আগে বসেছে, আর ইয়াদহাকূন, তারা হাসে, শব্দে আয়াতটি শেষ হয়েছে। ইবন কাসীর তাঁর ব্যাখ্যার শুরুতেই প্রেক্ষাপট বেঁধে দেন: আল্লাহ অপরাধীদের সম্পর্কে জানাচ্ছেন যে দুনিয়ার জীবনে তারা ঈমানদারদের নিয়ে হাসত। মুয়াসসার এই আয়াত আর পরের চারটি আয়াতের ব্যাখ্যা দেয় একটি অনুচ্ছেদেই। এ লেখাও সেই একককে অনুসরণ করে ৮৩:৩৩ পর্যন্ত যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Earning Sins, Refusing Faith",
          "bn": "গুনাহ কামাই, ঈমান প্রত্যাখ্যান"
        },
        "p": [
          {
            "en": "Who are alladhina ajramu? At-Tabari glosses them as those who earned sins, iktasabu al-ma'athim, and so disbelieved in Allah in the world. Al-Baghawi gives a single word, ashraku, they associated partners with Allah, and adds that the disbelievers of Quraysh are meant. Al-Qurtubi reads the verse as a description of the disbelievers in the world, in their mocking of the believers. Ibn Kathir simply calls them al-mujrimin, the criminals, keeping the surah's own word. Each gloss names a refusal of faith as the root of the crime.",
            "bn": "আল্লাযীনা আজরামূ কারা? তাবারী ব্যাখ্যা দেন, যারা গুনাহ কামাই করেছিল, ইকতাসাবুল মাআসিম, আর এভাবে দুনিয়াতে আল্লাহকে অস্বীকার করেছিল। বাগাভী একটি শব্দেই বলেন, আশরাকূ, তারা আল্লাহর সঙ্গে শরিক করেছিল। সঙ্গে জুড়ে দেন যে উদ্দেশ্য কুরাইশের কাফিররা। কুরতুবী আয়াতটিকে পড়েন দুনিয়ায় কাফিরদের ছবি হিসেবে, যারা ঈমানদারদের নিয়ে বিদ্রুপ করত। ইবন কাসীর সূরার নিজের শব্দটাই রেখে দেন, আল-মুজরিমীন, অপরাধীরা। প্রতিটি ব্যাখ্যাতেই অপরাধের শিকড় হলো ঈমান প্রত্যাখ্যান।"
          },
          {
            "en": "The other side is named just as briefly. At-Tabari defines alladhina amanu as those who affirmed the oneness of Allah and believed Him, aqarru bi-wahdaniyyati Allah wa saddaqu bihi. The line the verse draws, then, runs between faith and its refusal. Reports given below add other details, such as wealth among the mockers and poverty among the believers, but the verse itself names only the crime and the faith. What made the believers a target, in at-Tabari's wording, was that they affirmed Allah's oneness and believed Him.",
            "bn": "অন্য পক্ষের পরিচয়ও সংক্ষেপে। তাবারী আল্লাযীনা আমানূর সংজ্ঞা দেন: যারা আল্লাহর একত্ব স্বীকার করেছিল এবং তাঁকে সত্য বলে মেনেছিল, আকাররূ বিওয়াহদানিয়্যাতিল্লাহি ওয়া সাদ্দাকূ বিহি। তাহলে আয়াতটি যে রেখা টানে, তা ঈমান আর ঈমান প্রত্যাখ্যানের মাঝখানে। নিচের বর্ণনাগুলো আরও কিছু খুঁটিনাটি যোগ করে, যেমন বিদ্রুপকারীদের সচ্ছলতা আর ঈমানদারদের দারিদ্র্য। কিন্তু আয়াত নিজে শুধু অপরাধ আর ঈমানের নাম নেয়। তাবারীর ভাষায়, ঈমানদারদের নিশানা বানানোর কারণ ছিল এটুকুই: তারা আল্লাহর একত্ব মেনেছিল আর তাঁকে বিশ্বাস করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Laughter Carrying Contempt",
          "bn": "তাচ্ছিল্যে ভরা হাসি"
        },
        "p": [
          {
            "en": "What kind of laughing is this? Not shared joy. At-Tabari adds one word after yadhakun: istihza'an minhum bihim, in mockery of them. Ibn Kathir gives two verbs, yastahzi'una bihim wa yahtaqirunahum: they mock them and look down on them. As-Sa'di stacks three: yaskharuna, yastahzi'una and yadhakuna minhum, they ridicule, they mock, they laugh at them. In every gloss the laugh carries a judgement. It sets the believers below the one laughing, and it asks the onlookers to agree.",
            "bn": "এ কেমন হাসি? একসঙ্গে আনন্দ করার হাসি নয়। তাবারী ইয়াদহাকূনের পর একটি কথা জুড়ে দেন: ইসতিহযাআন মিনহুম বিহিম, তাদের প্রতি বিদ্রুপ করে। ইবন কাসীর দুটি ক্রিয়া দেন, ইয়াসতাহযিঊনা বিহিম ওয়া ইয়াহতাকিরূনাহুম: তারা তাদের নিয়ে ঠাট্টা করে আর তুচ্ছ করে। সা'দী সাজান তিনটি: ইয়াসখারূনা, ইয়াসতাহযিঊনা, ইয়াদহাকূনা মিনহুম। মানে উপহাস করে, ঠাট্টা করে, তাদের নিয়ে হাসে। প্রতিটি ব্যাখ্যায় হাসিটার ভেতরে একটা রায় লুকানো। যে হাসছে, ঈমানদারদের সে নিজের নিচে নামিয়ে রাখে, আর আশপাশের লোকদের কাছে সায় চায়।"
          },
          {
            "en": "At-Tabari then cites Qatada, through Bishr, from Yazid, from Sa'id, saying what the laughter sounded like in the world: they would say, wallahi inna ha'ula'i la-kadhaba wa ma hum 'ala shay', by Allah, these people are liars and stand on nothing, in mockery of them. So the laugh had words. It called the believers liars and dismissed their faith as nothing at all. This is Qatada's own explanation of the verse, not a saying of the Prophet ﷺ, and at-Tabari gives it as such.",
            "bn": "এরপর তাবারী উদ্ধৃত করেন কাতাদাকে, বিশর থেকে, ইয়াযীদ থেকে, সাঈদ থেকে। দুনিয়াতে হাসিটার আওয়াজ কেমন ছিল, কাতাদা তা বলেন: তারা বলত, ওয়াল্লাহি ইন্না হাউলাই লাকাযাবাতুন ওয়া মা হুম আলা শাই। আল্লাহর কসম, এরা মিথ্যুক, এদের কোনো ভিত্তি নেই। এ কথা তারা বলত বিদ্রুপ করে। তাহলে হাসির সঙ্গে কথাও ছিল। সে কথা ঈমানদারদের মিথ্যুক বলত, আর তাদের ঈমানকে একেবারে কিছুই না বলে উড়িয়ে দিত। এটি আয়াতের ব্যাপারে কাতাদার নিজের ব্যাখ্যা, নবী ﷺ-এর বাণী নয়। তাবারীও এটিকে সেভাবেই আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Glance Between Them",
          "bn": "নিজেদের মধ্যে চোখাচোখি"
        },
        "p": [
          {
            "en": "83:30 adds the second gesture: wa idha marru bihim yataghamazun, and when they passed by them, they would exchange glances. The commentators differ over who was passing whom. At-Tabari makes the believers the ones walking past: when those who believed passed the criminals, they nudged each other about the believer. Al-Baghawi agrees, naming the poor among the believers passing the disbelievers. Ibn Kathir has the criminals pass by the believers. Al-Qurtubi ties the scene to the time of their coming to the Messenger of Allah ﷺ, without naming who walked past whom.",
            "bn": "৮৩:৩০ যোগ করে দ্বিতীয় ভঙ্গি: ওয়া ইযা মাররূ বিহিম ইয়াতাগামাযূন, আর যখন তারা তাদের পাশ দিয়ে যেত, পরস্পরে চোখ টিপত। কে কার পাশ দিয়ে যাচ্ছিল, তা নিয়ে তাফসীরকারদের মত আলাদা। তাবারীর মতে হেঁটে যেতেন ঈমানদাররা। তাঁরা অপরাধীদের পাশ দিয়ে গেলে ওরা ঈমানদার মানুষটিকে নিয়ে একে অপরকে খোঁচা দিত। বাগাভীও তা-ই বলেন, আর নাম নেন দরিদ্র ঈমানদারদের, যাঁরা কাফিরদের পাশ দিয়ে যেতেন। ইবন কাসীরের বর্ণনায় অপরাধীরা যেত ঈমানদারদের পাশ দিয়ে। কুরতুবী দৃশ্যটিকে বাঁধেন আল্লাহর রাসূল ﷺ-এর কাছে তাদের আসার সময়ের সঙ্গে, তবে কে কার পাশ দিয়ে গেল তা আলাদা করে বলেন না।"
          },
          {
            "en": "The verb itself gets two senses. Al-Baghawi defines al-ghamz as signalling with the eyelid and the brow: they pointed at the believers with their eyes, in mockery. Al-Qurtubi gives that meaning and then a second, under qila, it is said: they reproached them for Islam and found fault with them for it, since ghamazahu can mean he found a fault in him. As-Sa'di adds a detail about the mockers themselves. They winked out of contempt, and all the while they were at ease, with no fear crossing their minds.",
            "bn": "ক্রিয়াটির নিজেরই দুটি অর্থ আসে। বাগাভী আল-গামযের সংজ্ঞা দেন: চোখের পাতা আর ভুরু দিয়ে ইশারা করা। অর্থাৎ বিদ্রুপ করে তারা চোখের ইশারায় ঈমানদারদের দেখিয়ে দিত। কুরতুবী এই অর্থ দিয়ে তারপর 'বলা হয়' কথাটি জুড়ে আরেকটি অর্থ আনেন: তারা ইসলামের জন্য তাদের খোঁটা দিত, এর জন্য তাদের দোষ ধরত। কারণ গামাযাহু কথাটির মানে হতে পারে, সে তার দোষ ধরল। সা'দী বিদ্রুপকারীদের নিয়েই একটা খুঁটিনাটি যোগ করেন। তারা তাচ্ছিল্য করে চোখ টিপত, আর পুরো সময়টা থাকত নিশ্চিন্তে। ভয় তাদের মনেও আসত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Going Home Pleased",
          "bn": "খোশমেজাজে ঘরে ফেরা"
        },
        "p": [
          {
            "en": "83:31 follows the mockers home: wa idha inqalabu ila ahlihim inqalabu fakihin, and when they returned to their people, they returned jesting. At-Tabari explains: when they left their gatherings for their families, they went back na'imin mu'jabin, at ease and pleased with themselves. He cites Ibn 'Abbas (RA), through a chain of 'Ali, Abu Salih and Mu'awiya, with one word: mu'jabin, pleased. He cites Ibn Zayd too: he went back at ease; that was in the world, and then the Fire followed it in the Hereafter.",
            "bn": "৮৩:৩১ বিদ্রুপকারীদের পিছু পিছু ঘর পর্যন্ত যায়: ওয়া ইযানকালাবূ ইলা আহলিহিমুনকালাবূ ফাকিহীন, আর যখন তারা আপনজনদের কাছে ফিরত, ফিরত মজা করতে করতে। তাবারী ব্যাখ্যা দেন, মজলিস ছেড়ে তারা যখন পরিবারের কাছে ফিরত, ফিরত নাইমীন মুজাবীন, আরামে আর নিজেদের নিয়ে খুশি হয়ে। তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন আলী, আবু সালিহ ও মুআবিয়ার সূত্রে। কথা একটিই: মুজাবীন, খুশি। ইবন যায়দের কথাও আনেন: সে আরামে ফিরে গেল। এ ছিল দুনিয়ায়, তারপর আখিরাতে এর পেছনে এল আগুন।"
          },
          {
            "en": "The last word comes in two readings. Al-Qurtubi reports that Abu Ja'far ibn al-Qa'qa', Hafs, al-A'raj and as-Sulami read fakihin without the long a, while the others read faakihin, with it, and he cites al-Farra': they are two forms of one word, like tami' and tami'. At-Tabari quotes it as faakihin, and records that one expert in Arabic separated the two, faakihin meaning at ease and fakihin meaning merry, while another held them to be one meaning.",
            "bn": "শেষ শব্দটির দুটি কিরাআত আছে। কুরতুবী জানান, আবু জা'ফর ইবনুল কা'কা', হাফস, আল-আ'রাজ ও আস-সুলামী পড়েছেন ফাকিহীন, আলিফ ছাড়া। বাকিরা পড়েছেন আলিফসহ, ফা-কিহীন। তিনি ফাররার কথা আনেন: দুটো একই শব্দের দুই রূপ, যেমন তামি' আর তা-মি'। তাবারী শব্দটি আলিফসহ উদ্ধৃত করেন। আর লিখে রাখেন, আরবি ভাষার এক বিশেষজ্ঞ দুটোকে আলাদা করতেন: আলিফসহ রূপের মানে আরামে থাকা, আলিফ ছাড়া রূপের মানে ফুর্তিবাজ। আরেকজনের মতে দুটোর অর্থ একই।"
          },
          {
            "en": "What were they pleased about? Al-Baghawi says they were pleased with what they had and made sport of mentioning the believers, yatafakkahuna bi-dhikrihim. Al-Qurtubi adds, under it is said, that they were pleased with their own disbelief. Ibn Kathir notices something else: whatever they asked for, they found, yet they did not thank Allah for His favour; instead they busied themselves with the believers, despising and envying them. In his reading, the mockery filled a space where gratitude should have been.",
            "bn": "কী নিয়ে তারা খুশি ছিল? বাগাভী বলেন, নিজেদের যা আছে তা নিয়ে তারা খুশি, আর ঈমানদারদের কথা তুলে মজা লুটত, ইয়াতাফাক্কাহূনা বিযিকরিহিম। কুরতুবী 'বলা হয়' জুড়ে যোগ করেন, তারা খুশি ছিল নিজেদের কুফর নিয়েই। ইবন কাসীর লক্ষ করেন অন্য একটা জিনিস। তারা যা চাইত তা-ই পেত, তবু আল্লাহর নিয়ামতের শুকরিয়া আদায় করত না। উল্টো ঈমানদারদের নিয়ে ব্যস্ত থাকত, তাদের তুচ্ছ করত আর হিংসা করত। তাঁর পাঠে বিদ্রুপ জায়গা দখল করে নিয়েছিল সেখানে, যেখানে থাকার কথা ছিল কৃতজ্ঞতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Sure That Others Are Lost",
          "bn": "অন্যরা পথহারা, এই নিশ্চয়তা"
        },
        "p": [
          {
            "en": "83:32 gives the verdict: wa idha ra'awhum qalu inna ha'ula'i la-dallun, and when they saw them, they said, these people are surely astray. At-Tabari: astray from the highway of truth and the path of right direction. Al-Qurtubi and the Muyassar: astray in following Muhammad ﷺ. Al-Baghawi: they come to Muhammad ﷺ, thinking they are on something. Ibn Kathir: because they are on a religion other than theirs. Together the glosses show what the mockers counted as error: leaving the religion of their people to follow the Prophet ﷺ.",
            "bn": "৮৩:৩২ রায়টা শোনায়: ওয়া ইযা রাআওহুম কালূ ইন্না হাউলাই লাদাল্লূন, আর যখন তাদের দেখত, বলত, এরা তো নিশ্চিত পথহারা। তাবারী বলেন, সত্যের রাজপথ আর সোজা রাস্তা থেকে বিচ্যুত। কুরতুবী ও মুয়াসসারের মতে, মুহাম্মাদ ﷺ-কে অনুসরণ করায় তারা পথহারা। বাগাভী বলেন, এরা মুহাম্মাদ ﷺ-এর কাছে যায় আর ভাবে কিছু একটার উপর আছে। ইবন কাসীর বলেন, কারণ এরা তাদের ধর্ম ছেড়ে অন্য ধর্মে আছে। সব ব্যাখ্যা মিলিয়ে দেখা যায়, বিদ্রুপকারীদের চোখে ভুলটা কী ছিল: নিজেদের লোকদের ধর্ম ছেড়ে নবী ﷺ-এর অনুসরণ।"
          },
          {
            "en": "As-Sa'di calls this min a'zami ma yakunu min al-ightirar, among the greatest self-deceptions there can be. They joined the utmost wrongdoing with feeling safe in the world, as if a book and a covenant had come to them from Allah that they were among the people of felicity. They ruled that they themselves were rightly guided and the believers astray, a fabrication against Allah, and they dared to speak about Him without knowledge. In his reading the fault is a pair: certainty about others' error, and comfort about oneself.",
            "bn": "সা'দী একে বলেন মিন আ'যামি মা ইয়াকূনু মিনাল ইগতিরার, আত্মপ্রবঞ্চনার সবচেয়ে বড় রূপগুলোর একটি। তারা চরম অন্যায়ের সঙ্গে দুনিয়ায় নিশ্চিন্ত থাকাকে মিলিয়ে নিয়েছিল। যেন আল্লাহর কাছ থেকে তাদের কাছে কোনো কিতাব আর অঙ্গীকার এসেছে যে তারা সৌভাগ্যবানদের দলে। তারা নিজেরাই রায় দিল, তারা হিদায়াতপ্রাপ্ত আর ঈমানদাররা পথহারা। এটা আল্লাহর নামে বানানো কথা। না জেনে তাঁর সম্পর্কে কথা বলার দুঃসাহস তারা দেখিয়েছিল। সা'দীর পাঠে দোষটা জোড়া: অন্যের ভুল নিয়ে নিশ্চয়তা, আর নিজেকে নিয়ে নিশ্চিন্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Never Appointed as Watchers",
          "bn": "পাহারাদার করে পাঠানো হয়নি"
        },
        "p": [
          {
            "en": "83:33 answers them: wa ma ursilu 'alayhim hafizin, but they had not been sent as guardians over them. Whose words are these? None of the commentaries read for this article takes them as part of the mockers' speech; they read the line as Allah's own comment on them. At-Tabari opens with yaqulu jalla thana'uhu, He, exalted be His praise, says, and names the subject: these disbelievers who say of the believers, these are astray. Al-Baghawi: they, the idolaters, over them, the believers. The Muyassar: these criminals were not sent as observers over the Companions of Muhammad ﷺ.",
            "bn": "৮৩:৩৩ তাদের জবাব দেয়: ওয়া মা উরসিলূ আলাইহিম হাফিযীন, অথচ তাদের তো এদের উপর পাহারাদার করে পাঠানো হয়নি। কথাটা কার? এ লেখার জন্য পড়া কোনো তাফসীরই একে বিদ্রুপকারীদের কথার অংশ ধরেনি। তাঁরা পড়েছেন তাদের নিয়ে আল্লাহর নিজের মন্তব্য হিসেবে। তাবারী শুরু করেন ইয়াকূলু জাল্লা সানাউহু দিয়ে, অর্থাৎ মহিমাময় আল্লাহ বলছেন। তারপর কর্তার পরিচয় দেন: সেই কাফিররা, যারা ঈমানদারদের বলত, এরা পথহারা। বাগাভী বলেন, তারা মানে মুশরিকরা, আর তাদের উপর মানে ঈমানদারদের উপর। মুয়াসসার বলে, এই অপরাধীদের মুহাম্মাদ ﷺ-এর সাহাবিদের উপর পর্যবেক্ষক করে পাঠানো হয়নি।"
          },
          {
            "en": "What were they not appointed to do? At-Tabari: to keep the believers' deeds over them. Innama kullifu al-imana billah wa al-'amala bi-ta'atihi: they were charged only with believing in Allah and acting in obedience to Him, and were not made watchers over others, guarding and inspecting their deeds. Al-Qurtubi: entrusted with their states, watchers over them. As-Sa'di: they were not agents bound to keep the believers' deeds, that they should be so eager to charge them with error; this was only obstinacy, with no support and no proof.",
            "bn": "কোন কাজের জন্য তাদের নিযুক্ত করা হয়নি? তাবারী বলেন, ঈমানদারদের আমলের হিসাব রাখার জন্য। ইন্নামা কুল্লিফুল ঈমানা বিল্লাহি ওয়াল আমালা বিতাআতিহি: তাদের উপর দায়িত্ব ছিল শুধু আল্লাহর উপর ঈমান আনা আর তাঁর আনুগত্যে আমল করা। অন্যদের উপর পাহারাদার বানিয়ে তাদের আমল আগলে রাখতে আর খুঁটিয়ে দেখতে তাদের বসানো হয়নি। কুরতুবী বলেন, তাদের অবস্থার দেখভালের ভার বা তাদের উপর নজরদারির দায়িত্ব তাদের দেওয়া হয়নি। সা'দী বলেন, তারা এমন উকিল ছিল না যার ঘাড়ে ঈমানদারদের আমলের দায়, যে তাদের পথহারা বলে দোষ দিতে এত উৎসাহী হবে। এ শুধু জেদ আর হঠকারিতা, যার পেছনে কোনো ভিত্তি বা প্রমাণ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Names Some Reports Give",
          "bn": "কিছু বর্ণনায় আসা নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi says the ones meant are the leaders of Quraysh among the idolaters, and gives a list under rawa nasun 'an Ibn 'Abbas, some people related from Ibn 'Abbas: al-Walid ibn al-Mughira, 'Uqba ibn Abi Mu'ayt, al-'As ibn Wa'il, al-Aswad ibn 'Abd Yaghuth, al-'As ibn Hisham, Abu Jahl and an-Nadr ibn al-Harith. They laughed in ridicule, the report says, at believers among the Companions such as 'Ammar, Khabbab, Suhayb and Bilal (RA). Al-Baghawi, without a chain, names Abu Jahl, al-Walid and al-'As ibn Wa'il with their fellows among the affluent of Makkah, and the same four believers with their fellows among the poor.",
            "bn": "কুরতুবী বলেন, উদ্দেশ্য মুশরিকদের মধ্যে কুরাইশের নেতারা। তারপর একটি তালিকা দেন রাওয়া নাসুন আন ইবন আব্বাস কথাটি দিয়ে, অর্থাৎ কিছু লোক ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছে: ওয়ালীদ ইবনুল মুগীরা, উকবা ইবন আবী মুআইত, আস ইবন ওয়াইল, আসওয়াদ ইবন আবদ ইয়াগূস, আস ইবন হিশাম, আবু জাহল ও নাদর ইবনুল হারিস। বর্ণনা অনুযায়ী তারা উপহাস করে হাসত সাহাবিদের মধ্যকার ঈমানদারদের নিয়ে, যেমন আম্মার, খাব্বাব, সুহাইব ও বিলাল (রাঃ)। বাগাভী কোনো সনদ ছাড়া নাম নেন আবু জাহল, ওয়ালীদ ও আস ইবন ওয়াইলের, সঙ্গে মক্কার বিত্তশালী সঙ্গীদের। আর ঈমানদারদের পক্ষে সেই চারজন ও তাঁদের দরিদ্র সঙ্গীদের।"
          },
          {
            "en": "A different report sits in al-Qurtubi's comment on 83:30. Muqatil said it was revealed about 'Ali ibn Abi Talib (RA), who came with a group of Muslims to the Prophet ﷺ, and the munafiqun, the hypocrites, found fault with them, laughed at them and winked at one another. In this report the mockers are unnamed hypocrites, and 'Ali (RA) and the Muslims with him are the ones mocked. So the two reports set the scene differently: one names leaders of Quraysh, the other an unnamed group. Neither is chosen here.",
            "bn": "অন্য একটি বর্ণনা আছে ৮৩:৩০ আয়াতে কুরতুবীর আলোচনায়। মুকাতিল বলেছেন, আয়াতটি নাযিল হয়েছে আলী ইবন আবী তালিব (রাঃ)-এর ব্যাপারে। তিনি একদল মুসলমানকে নিয়ে নবী ﷺ-এর কাছে এসেছিলেন। তখন মুনাফিকরা তাঁদের দোষ ধরল, তাঁদের নিয়ে হাসল আর পরস্পরে চোখ টিপল। এ বর্ণনায় বিদ্রুপকারীরা নামহীন মুনাফিক। আর আলী (রাঃ) ও তাঁর সঙ্গের মুসলমানরা হলেন বিদ্রুপের শিকার। দুই বর্ণনা তাই দৃশ্যটা সাজায় দুইভাবে। একটিতে কুরাইশের নেতাদের নাম, অন্যটিতে এক নামহীন দল। এখানে কোনোটিকে বেছে নেওয়া হচ্ছে না।"
          },
          {
            "en": "These are reports, and they are weighed as such. Al-Qurtubi's list rests on some people relating from Ibn 'Abbas, with the narrators unnamed. Muqatil's account comes with no chain at all. Al-Baghawi's names come without a chain. None of the commentators grades them, and none of them attaches a hadith of the Prophet ﷺ to this verse. The verse names nobody. Its eight words describe a habit of mocking faith, and the names in the reports illustrate that habit without fixing the verse to one occasion.",
            "bn": "এগুলো বর্ণনা, আর সেই হিসেবেই এদের ওজন। কুরতুবীর তালিকা দাঁড়িয়ে আছে 'কিছু লোক ইবন আব্বাস থেকে বর্ণনা করেছে' কথার উপর, যেখানে বর্ণনাকারীদের নাম নেই। মুকাতিলের বর্ণনার কোনো সনদই নেই। বাগাভীর নামগুলোর সঙ্গে কোনো সনদ নেই। তাফসীরকারদের কেউ এগুলোর মান নির্ণয় করেননি, আর কেউই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদিস যুক্ত করেননি। আয়াত নিজে কারও নাম নেয় না। এর আটটি শব্দ ঈমান নিয়ে বিদ্রুপের একটা অভ্যাসের বর্ণনা দেয়। বর্ণনার নামগুলো সেই অভ্যাসের উদাহরণ, আয়াতকে কোনো একটি ঘটনায় বেঁধে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mockery Then, No Label Now",
          "bn": "সেদিনের বিদ্রুপ, আজকের তকমা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: people in the Prophet's time ﷺ who committed crimes and laughed at those who believed, and the commentators' reports about who they were. It licenses nothing against any living person or community. Mockery of believers then is not a label to fix on anyone today, and no reader is appointed to decide who now stands among alladhina ajramu. The verse names no living group, and this article names none.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বলে, যতটুকু এর শব্দে আছে: নবী ﷺ-এর যুগের কিছু মানুষ, যারা অপরাধ করেছিল আর ঈমানদারদের নিয়ে হাসত, আর তারা কারা ছিল সে বিষয়ে তাফসীরকারদের বর্ণনা। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। সে যুগে ঈমানদারদের নিয়ে বিদ্রুপ আজ কারও গায়ে সাঁটানোর তকমা নয়। আজ কে আল্লাযীনা আজরামূর দলে আছে, তা ঠিক করার দায়িত্বও কোনো পাঠককে দেওয়া হয়নি। আয়াত কোনো জীবিত দলের নাম নেয় না, এ লেখাও নেয় না।"
          },
          {
            "en": "Read this way, the passage turns back on the reader. The posture it condemns is a set of habits: a laugh at someone's faith, a glance exchanged as they pass, a story carried home, a verdict that they are lost, and through it all a calm sense of personal safety. 83:33 names the root: they made themselves keepers of other people's deeds. At-Tabari's line is the remedy, since each person is charged with his own faith and his own obedience. The reversal of the laughter belongs to 83:34 and is taken up there.",
            "bn": "এভাবে পড়লে অংশটি পাঠকের দিকেই ঘুরে আসে। যে ভঙ্গির নিন্দা এখানে, তা কয়েকটি অভ্যাসের সমষ্টি: কারও ঈমান নিয়ে হাসি, পাশ দিয়ে যাওয়ার সময় চোখাচোখি, ঘরে বয়ে নেওয়া গল্প, এরা পথহারা বলে রায়। আর এসবের ভেতর দিয়ে নিজের নিরাপত্তা নিয়ে এক শান্ত নিশ্চিন্তি। ৮৩:৩৩ শিকড়টা চিনিয়ে দেয়: তারা নিজেদের বানিয়ে নিয়েছিল অন্যের আমলের পাহারাদার। তাবারীর কথাতেই এর প্রতিকার আছে, কারণ প্রত্যেকের দায়িত্ব নিজের ঈমান আর নিজের আনুগত্য। হাসির পালা উল্টে যাওয়ার কথা ৮৩:৩৪ আয়াতের, সেখানেই তার আলোচনা।"
          }
        ]
      }
    ]
  },
  "83:31": {
    "sections": [
      {
        "h": {
          "en": "Six Words, One Verb Twice",
          "bn": "ছয় শব্দে একই ক্রিয়া দুবার"
        },
        "p": [
          {
            "en": "Wa idha inqalabu ila ahlihim inqalabu fakihin: and when they returned to their people, they returned jesting. The verse is six words in Arabic. It is the third line of a short sequence that began at 83:29 with the criminals laughing at the believers and went on at 83:30 with the glances they exchanged as they passed. Here the scene moves indoors. The mockers leave the street and the gathering behind and go home, and the verse records the mood they carry with them.",
            "bn": "ওয়া ইযানকালাবূ ইলা আহলিহিমুনকালাবূ ফাকিহীন: আর যখন তারা আপনজনদের কাছে ফিরত, ফিরত মজা করতে করতে। আরবিতে আয়াতটি ছয়টি শব্দের। ছোট একটি ধারাবাহিক বর্ণনার এটি তৃতীয় আয়াত। শুরু হয়েছিল ৮৩:২৯ আয়াতে, যেখানে অপরাধীরা ঈমানদারদের নিয়ে হাসত। ৮৩:৩০ আয়াতে এল পাশ দিয়ে যাওয়ার সময় তাদের চোখ টেপাটেপি। এবার দৃশ্যটা ঘরের ভেতরে ঢোকে। বিদ্রুপকারীরা রাস্তা আর মজলিস পেছনে ফেলে বাড়ি ফেরে, আর আয়াত লিখে রাখে কোন মেজাজ নিয়ে তারা ফিরছে।"
          },
          {
            "en": "The wording repeats its verb. Inqalabu, they turned back, appears once in the condition and again in the answer: when they returned, they returned. The second inqalabu could have been left out, yet it is there, and the verse then closes on the single word fakihin. None of the commentaries read for this verse remarks on the repetition, so this article draws nothing from it beyond what any reader can see: the return home is named twice, and the mood of that return ends the line.",
            "bn": "আয়াতের শব্দে একটি ক্রিয়া দুবার এসেছে। ইনকালাবূ, তারা ফিরল, একবার শর্তের অংশে, আবার তার জবাবে: যখন তারা ফিরত, ফিরত এভাবে। দ্বিতীয় ইনকালাবূ বাদ দিলেও বাক্য চলত, তবু শব্দটা আছে। তারপর আয়াত শেষ হয় একটিমাত্র শব্দে, ফাকিহীন। এ আয়াতের জন্য পড়া কোনো তাফসীরে এই পুনরাবৃত্তি নিয়ে মন্তব্য নেই। তাই যে কোনো পাঠক যা নিজের চোখে দেখেন, এ লেখা তার বেশি কিছু এখান থেকে বের করে না। ঘরে ফেরার কথা এসেছে দুবার, আর সেই ফেরার মেজাজ দিয়েই আয়াতের ইতি।"
          },
          {
            "en": "Much of what the commentators say about this verse is already set out in the article on 83:29, under the heading Going Home Pleased: at-Tabari's gloss, the one-word explanations from Ibn 'Abbas (RA) and Ibn Zayd, the two readings fakihin and faakihin, and Ibn Kathir's remark about thanklessness. Those points are not repeated here. This article takes up what remains in the sources: where the mockers went, who heard them there, how often it happened, and what the word fakihin can hold.",
            "bn": "এ আয়াত নিয়ে তাফসীরকারদের বেশির ভাগ কথা ইতিমধ্যে ৮৩:২৯ আয়াতের লেখায় এসে গেছে, ‘খোশমেজাজে ঘরে ফেরা’ শিরোনামের নিচে। সেখানে আছে তাবারীর ব্যাখ্যা, ইবন আব্বাস (রাঃ) ও ইবন যায়দের এক শব্দের ব্যাখ্যা, ফাকিহীন আর ফা-কিহীন এই দুই কিরাআত, আর অকৃতজ্ঞতা নিয়ে ইবন কাসীরের মন্তব্য। সেগুলো এখানে আবার বলা হবে না। উৎসগুলোতে এর বাইরে যা বাকি থাকে, এ লেখা সেটুকু নিয়েই। বিদ্রুপকারীরা কোথায় ফিরত, সেখানে কারা তাদের কথা শুনত, কত ঘন ঘন এমন হতো, আর ফাকিহীন শব্দটি কী কী অর্থ ধরে রাখতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Back From the Gathering",
          "bn": "মজলিস ছেড়ে বাড়ির পথে"
        },
        "p": [
          {
            "en": "The commentators gloss inqalabu with ordinary verbs of going back. Ibn Kathir uses raja'a, returned, and names the destination as manazilihim, their dwellings: when these criminals went back to their houses, they went back fakihin. Al-Qurtubi uses insarafu, they turned away and left. At-Tabari also uses insarafu and adds where they were leaving from: min majalisihim, from their gatherings. In his reading the day has two places, then: the gathering where the believers were mocked, and the house the mockers went home to afterwards.",
            "bn": "তাফসীরকারেরা ইনকালাবূর অর্থ দেন ফিরে যাওয়ার সাধারণ ক্রিয়া দিয়ে। ইবন কাসীর বলেন রাজাআ, ফিরে গেল, আর গন্তব্যের নাম দেন মানাযিলিহিম, তাদের বাসস্থান: এই অপরাধীরা যখন নিজেদের ঘরে ফিরত, ফিরত ফাকিহীন হয়ে। কুরতুবী বলেন ইনসারাফূ, তারা সরে গেল, চলে গেল। তাবারীও ইনসারাফূ বলেন, সঙ্গে জুড়ে দেন কোথা থেকে তারা চলে যেত: মিন মাজালিসিহিম, তাদের মজলিস থেকে। তাঁর পাঠে তাই দিনের দুটি জায়গা। একটা সেই মজলিস, যেখানে ঈমানদারদের নিয়ে বিদ্রুপ হতো। আরেকটা সেই ঘর, পরে যেখানে বিদ্রুপকারীরা ফিরে যেত।"
          },
          {
            "en": "Who is the subject of the verb? The verse says only they. Al-Baghawi supplies it in two words, ya'ni al-kuffar, meaning the disbelievers. Ibn Kathir calls them ha'ula'i al-mujrimun, these criminals, keeping the word of 83:29. The Muyassar, which paraphrases 83:30 to 83:33 as one passage, uses the surah's own phrase, alladhina ajramu, those who committed crimes. None of the fetched texts brings in a new group at this verse. The ones who go home are the same people who laughed and winked in the two verses before it.",
            "bn": "ক্রিয়াটির কর্তা কারা? আয়াতে শুধু ‘তারা’। বাগাভী দুই শব্দে কর্তা বলে দেন: ইয়া‘নিল কুফফার, অর্থাৎ কাফিররা। ইবন কাসীর তাদের বলেন হাউলাইল মুজরিমূন, এই অপরাধীরা, ৮৩:২৯ আয়াতের শব্দটাই ধরে রেখে। মুয়াসসার ৮৩:৩০ থেকে ৮৩:৩৩ পর্যন্ত একটি অনুচ্ছেদে ব্যাখ্যা করে, আর সূরার নিজের শব্দই ব্যবহার করে: আল্লাযীনা আজরামূ, যারা অপরাধ করেছিল। পড়া তাফসীরগুলোর কোনোটিই এ আয়াতে নতুন কোনো দলের কথা আনে না। যারা ঘরে ফেরে, তারা সেই লোকেরাই, আগের দুই আয়াতে যারা হাসত আর চোখ টিপত।"
          }
        ]
      },
      {
        "h": {
          "en": "Family, Friends and Kin",
          "bn": "পরিবার, সঙ্গী আর স্বজন"
        },
        "p": [
          {
            "en": "Ahlihim, their people, is the word the commentators open out most. Ibn Kathir reads it as their homes. Al-Qurtubi widens it into three words: ila ahlihim wa ashabihim wa dhawihim, to their families, their companions and their kin. In his gloss the audience at home is not one household only but the whole circle a man returns to at the end of the day: the people he lives with, the people he keeps company with, and the people related to him.",
            "bn": "আহলিহিম, তাদের আপনজন: এ শব্দটিকেই তাফসীরকারেরা সবচেয়ে বেশি খুলে বলেন। ইবন কাসীর এর অর্থ নেন তাদের ঘরবাড়ি। কুরতুবী একে ছড়িয়ে দেন তিনটি শব্দে: ইলা আহলিহিম ওয়া আসহাবিহিম ওয়া যাবীহিম, তাদের পরিবার, তাদের সঙ্গী আর তাদের স্বজনদের কাছে। তাঁর ব্যাখ্যায় ঘরের শ্রোতা শুধু একটি সংসারের লোক নয়। দিনশেষে মানুষ যে গোটা বৃত্তে ফেরে, তারা সবাই। যাদের সঙ্গে সে থাকে, যাদের সঙ্গে ওঠাবসা করে, আর যারা তার আত্মীয়।"
          },
          {
            "en": "The Muyassar says what happened in that circle. Its paraphrase reads: when those who committed crimes returned to their families and kin, tafakkahu ma'ahum bi-al-sukhriyyati min al-mu'minin, they amused themselves with them by ridiculing the believers. The small word ma'ahum, with them, carries the point. The families in this reading are not only listeners. The joke is shared, and the ridicule that began in the street finds a larger audience at home, and that audience takes part in it.",
            "bn": "সেই বৃত্তে কী ঘটত, মুয়াসসার তা বলে দেয়। তার ভাষ্য: অপরাধীরা যখন পরিবার আর স্বজনদের কাছে ফিরত, তাফাক্কাহূ মাআহুম বিসসুখরিয়্যাতি মিনাল মু’মিনীন, ঈমানদারদের নিয়ে বিদ্রুপ করে তাদের সঙ্গে মজা করত। ছোট্ট শব্দ মাআহুম, তাদের সঙ্গে, এখানে মূল কথাটা বহন করে। এ পাঠে পরিবারের লোকেরা কেবল শ্রোতা নয়। ঠাট্টায় সবাই শরিক। রাস্তায় যে বিদ্রুপের শুরু, ঘরে এসে তা পায় আরও বড় আসর, আর সে আসরের লোকেরাও তাতে যোগ দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 83:29 to 83:36 together, describes the same scene from the side of the story told. When the non-believers returned home, it says, they would take great pleasure in describing the mocking manner in which they had treated the poor believers, saying that Muhammad had misled the simpletons. In Ma'arif's wording the evening at home becomes a retelling: the day's mockery is performed a second time, with a verdict attached, for people who were not there to see it.",
            "bn": "মাআরিফুল কুরআন ৮৩:২৯ থেকে ৮৩:৩৬ একসঙ্গে আলোচনা করে, আর একই দৃশ্য দেখায় গল্প বলার দিক থেকে। সেখানে বলা হয়েছে, কাফিররা ঘরে ফিরে খুব মজা নিয়ে শোনাত, গরিব ঈমানদারদের সঙ্গে তারা কীভাবে ঠাট্টা করে এসেছে। সঙ্গে বলত, মুহাম্মাদ এই সরল লোকগুলোকে বিপথে নিয়ে গেছে। মাআরিফের বর্ণনায় ঘরের সন্ধ্যাটা তাই এক রকম পুনরাভিনয়। দিনের বিদ্রুপ দ্বিতীয়বার মঞ্চস্থ হয়, সঙ্গে জোড়া থাকে একটা রায়, আর দর্শক সেই লোকেরা, যারা ঘটনার সময় সেখানে ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whether Morning or Evening",
          "bn": "সকাল হোক বা সন্ধ্যা"
        },
        "p": [
          {
            "en": "As-Sa'di adds two words after inqalabu ila ahlihim that none of the others supply: sabahan aw masa'an, in the morning or in the evening. Whenever they came home, at either end of the day, they came home in the same way. He then glosses fakihin with two adjectives, masrurin mughtabitin, glad and well pleased with their lot. His comment is one line long, but those two time words turn a single scene into a routine that repeated itself.",
            "bn": "ইনকালাবূ ইলা আহলিহিম কথাটির পর সা'দী দুটি শব্দ জুড়ে দেন, যা আর কেউ দেননি: সাবাহান আও মাসাআন, সকালে হোক বা সন্ধ্যায়। দিনের যে প্রান্তেই তারা ঘরে ফিরুক, ফিরত একই ভঙ্গিতে। তারপর ফাকিহীনের অর্থ দেন দুটি বিশেষণে: মাসরূরীন মুগতাবিতীন, আনন্দিত, নিজেদের অবস্থা নিয়ে পরিতৃপ্ত। তাঁর মন্তব্য মাত্র এক লাইনের। কিন্তু সময়ের ওই দুটি শব্দ একটিমাত্র দৃশ্যকে বানিয়ে দেয় রোজকার অভ্যাস, যা বারবার ফিরে আসত।"
          },
          {
            "en": "The passage frames it the same way. 83:29 opens with kanu, they used to, and the verses after it continue that one description. As-Sa'di's morning or evening fits that frame. The mockery was not a single bad afternoon. It was part of how these men spent their days, and it came home with them as regularly as they did. Nothing in his gloss suggests unease either: glad and content is all he says of their state.",
            "bn": "পুরো অংশটিও একই ছাঁচে বাঁধা। ৮৩:২৯ শুরু হয় কানূ দিয়ে, তারা করত, আর পরের আয়াতগুলো সেই একই বর্ণনা টেনে নিয়ে যায়। সা'দীর সকাল বা সন্ধ্যা এই ছাঁচে ঠিক বসে যায়। বিদ্রুপটা কোনো এক বিকেলের ভুল ছিল না। এ লোকদের দিন কাটানোরই একটা অংশ ছিল, আর তারা যত নিয়মিত ঘরে ফিরত, বিদ্রুপও ততটাই নিয়মিত তাদের সঙ্গে ঘরে ঢুকত। তাঁর ব্যাখ্যায় কোনো অস্বস্তির আভাসও নেই। তাদের অবস্থা নিয়ে তিনি শুধু এটুকুই বলেন: আনন্দিত আর পরিতৃপ্ত।"
          },
          {
            "en": "The two translations used here lean in different directions. The English gives jesting, which puts the weight on the joking itself. The Bengali gives elated, and adds in brackets that they came home elated because they had been mocking the believers. As-Sa'di's glad and well pleased sits closer to the second, stressing their contentment. The Muyassar's paraphrase, quoted above, keeps the joking in view. The word fakihin holds both, which is why the commentators gloss it in different ways.",
            "bn": "এখানে ব্যবহৃত দুই অনুবাদ দুই দিকে একটু ঝুঁকে আছে। ইংরেজি অনুবাদে শব্দটি jesting, ঠাট্টা করতে করতে, তাতে জোর পড়ে মশকরার ওপর। বাংলা অনুবাদ বলে উৎফুল্ল হয়ে, আর বন্ধনীতে যোগ করে, মু’মিনদের ঠাট্টা করে আসার কারণেই তারা উৎফুল্ল হয়ে ফিরত। সা'দীর আনন্দিত ও পরিতৃপ্ত দ্বিতীয়টির কাছাকাছি, তাতে জোর পড়ে তাদের তৃপ্তির ওপর। ওপরে উদ্ধৃত মুয়াসসারের ভাষ্য মশকরার দিকটা চোখের সামনে রাখে। ফাকিহীন শব্দে দুটোই আছে। এ কারণেই তাফসীরকারেরা এর ব্যাখ্যা দেন একাধিক ভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Exultant, or Living at Ease",
          "bn": "উল্লাস, নাকি আরাম-আয়েশ"
        },
        "p": [
          {
            "en": "After glossing fakihin as mu'jabin, pleased with themselves, al-Qurtubi gives two further explanations, each introduced by qila, it is said. The first, that they were pleased with their own disbelief, is covered in the 83:29 article. The second comes at the very end of his comment and separates the two forms of the word: al-fakih is al-ashir al-batir, the exultant man made thankless by his ease, while al-faakih is al-na'im al-mutana'im, the man who lives in comfort and enjoys it.",
            "bn": "ফাকিহীনের অর্থ মুজাবীন, নিজেদের নিয়ে খুশি, বলার পর কুরতুবী আরও দুটি ব্যাখ্যা আনেন, দুটোই কীলা, ‘বলা হয়’ দিয়ে শুরু। প্রথমটি, তারা নিজেদের কুফর নিয়েই খুশি ছিল, ৮৩:২৯ আয়াতের লেখায় এসে গেছে। দ্বিতীয়টি আসে তাঁর আলোচনার একেবারে শেষে, আর শব্দের দুই রূপকে আলাদা করে। আল-ফাকিহ মানে আল-আশির আল-বাতির, যে উল্লাসে মাতে আর সুখে থেকে নিয়ামতের কদর ভুলে যায়। আল-ফা-কিহ মানে আন-নাইম আল-মুতানাইম, যে আরাম-আয়েশে থাকে আর তা উপভোগ করে।"
          },
          {
            "en": "Al-Qurtubi gives this distinction as a report and does not adopt it. Just before it he cites al-Farra' for the opposite view, that the two forms are simply two ways of saying one word, and he notes that the rest of the readers, beyond the four he names, read the verse with the long vowel. Between al-Farra' and the qila he refers back to his discussion in surah ad-Dukhan. That discussion was not fetched for this article, so nothing from it is reported here beyond the cross-reference itself.",
            "bn": "কুরতুবী এই পার্থক্যটা একটি মত হিসেবে উল্লেখ করেন, নিজে গ্রহণ করেন না। এর ঠিক আগেই তিনি ফাররার উল্টো মত আনেন: দুটো রূপ একই শব্দের দুই উচ্চারণ মাত্র। তিনি এটাও জানান, যে চারজনের নাম তিনি নেন, তাঁদের বাদে বাকি কারীরা আয়াতটি পড়েছেন দীর্ঘ স্বরে। ফাররার কথা আর ‘বলা হয়’-এর মাঝখানে তিনি পাঠককে ফিরিয়ে দেন সূরা দুখানে তাঁর আগের আলোচনার দিকে। সেই আলোচনা এ লেখার জন্য আনা হয়নি। তাই সূত্রনির্দেশটুকু ছাড়া সেখান থেকে এখানে কিছুই বলা হচ্ছে না।"
          },
          {
            "en": "Ad-Dukhan is where the Qur'an uses the word of Pharaoh's people. 44:25 to 44:27 lists what they left behind once they had been drowned, as 44:24 foretold: gardens and springs, crops and noble places, wa na'matin kanu fiha faakihin, and comfort in which they used to delight. In the text printed here, that verse has the long vowel and 83:31 the short one. This is an observation about the written text, not one al-Qurtubi makes, and it settles nothing, since the other readers, as al-Qurtubi reports, recite 83:31 with the long vowel as well.",
            "bn": "সূরা দুখানে শব্দটি এসেছে ফিরআউনের জাতির প্রসঙ্গে। ৪৪:২৫ থেকে ৪৪:২৭ আয়াত গুনে দেয়, ৪৪:২৪ আয়াতের কথামতো ডুবে মরার পর তারা কী কী ফেলে গিয়েছিল: বাগান আর ঝর্ণা, শস্যক্ষেত আর অভিজাত বাসস্থান, ওয়া না‘মাতিন কানূ ফীহা ফা-কিহীন, আর সেই আরাম-আয়েশ, যাতে তারা মেতে থাকত। এখানে ছাপা পাঠে সে আয়াতে আছে দীর্ঘ স্বর, আর ৮৩:৩১-এ হ্রস্ব। এটা লিখিত পাঠ নিয়ে একটা পর্যবেক্ষণ মাত্র, কুরতুবী নিজে এমন কিছু বলেননি। এতে কিছু মীমাংসাও হয় না, কারণ কুরতুবীর বর্ণনামতে বাকি কারীরা ৮৩:৩১ আয়াতও দীর্ঘ স্বরেই পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Root in the Garden",
          "bn": "জান্নাতের বর্ণনায় একই ধাতু"
        },
        "p": [
          {
            "en": "The root of fakihin also appears where the Qur'an describes Paradise. 36:55 says that the companions of Paradise, on that Day, are fi shughulin faakihun, delighting in what occupies them. 52:17 and 52:18 say that the righteous are in gardens and bliss, faakihina bima atahum rabbuhum, delighting in what their Lord has given them, and their Lord has guarded them from the punishment of Hellfire. These links come from reading the verses side by side. None of the commentaries fetched for 83:31 cites them.",
            "bn": "ফাকিহীনের ধাতু কুরআনে জান্নাতের বর্ণনাতেও এসেছে। ৩৬:৫৫ আয়াত বলে, সেদিন জান্নাতবাসীরা থাকবে ফী শুগুলিন ফা-কিহূন, নিজেদের ব্যস্ততায় আনন্দে মশগুল। ৫২:১৭ ও ৫২:১৮ আয়াত বলে, মুত্তাকীরা থাকবে বাগান আর নিয়ামতের মাঝে, ফা-কিহীনা বিমা আতাহুম রাব্বুহুম, তাদের রব তাদের যা দিয়েছেন তা নিয়ে আনন্দিত। আর তাদের রব তাদের জাহান্নামের আযাব থেকে বাঁচিয়েছেন। আয়াতগুলো পাশাপাশি পড়েই এই যোগসূত্র চোখে পড়ে। ৮৩:৩১ আয়াতের জন্য পড়া কোনো তাফসীর এগুলোর উল্লেখ করেনি।"
          },
          {
            "en": "Set next to each other, the verses show delight with two different objects. In 52:18 the pleasure is in what the Lord has given, and the Lord is named twice in a single verse. In 83:31, by the readings of the Muyassar and al-Baghawi, the pleasure lies in ridiculing the believers. Delight itself is not what the verse faults, since the same root describes the people of the garden. What it records is a delight that feeds on someone else's faith being held up for a laugh.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, আনন্দের বিষয় দুই রকম। ৫২:১৮ আয়াতে আনন্দ রবের দেওয়া জিনিস নিয়ে, আর একটি আয়াতেই রবের কথা এসেছে দুবার। মুয়াসসার আর বাগাভীর পাঠে ৮৩:৩১ আয়াতের আনন্দ ঈমানদারদের নিয়ে বিদ্রুপে। আয়াত আনন্দকে দোষ দেয় না, কারণ একই ধাতু জান্নাতবাসীদেরও বর্ণনা করে। আয়াত যা লিখে রাখে, তা এমন আনন্দ, যা জন্মায় অন্যের ঈমানকে হাসির খোরাক বানিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Spoken Lightly",
          "bn": "হালকা মনে বলা একটি কথা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it, and the reports that name the mockers, weighed in the 83:29 article, come without full chains. What follows is a general narration. No commentator connects it to this verse; it is given here because it speaks to the kind of talk the verse describes, the easy words said at home about people who are not in the room.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীরে নবী ﷺ-এর কোনো হাদীস যুক্ত নেই। আর বিদ্রুপকারীদের নাম যে বর্ণনাগুলো দেয়, যেগুলো ৮৩:২৯ আয়াতের লেখায় যাচাই করা হয়েছে, সেগুলোর কোনোটিরই পূর্ণ সনদ নেই। নিচে যা আসছে, তা একটি সাধারণ হাদীস। কোনো তাফসীরকার একে এ আয়াতের সঙ্গে যুক্ত করেননি। এখানে আনা হলো, কারণ আয়াতটি যে ধরনের কথার বর্ণনা দেয়, হাদীসটি সে বিষয়েই। ঘরে বসে হালকা মেজাজে বলা কথা, এমন লোকদের নিয়ে, যারা তখন সেখানে নেই।"
          },
          {
            "en": "Al-Bukhari records it in his Sahih (6478) from Abu Hurayra (RA). A servant may say a word that pleases Allah without giving it much importance, and Allah raises him in rank because of it. He may also say a word that displeases Allah without thinking of its weight, and because of it he is thrown into the Fire. The wording is quoted in the reflection on 24:15. In both halves the speaker thought the word was small, and in neither was it small with Allah.",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (৬৪৭৮) আবু হুরায়রা (রাঃ) থেকে এটি বর্ণনা করেন। বান্দা কখনো তেমন গুরুত্ব না দিয়ে আল্লাহর সন্তুষ্টির একটি কথা বলে, আর তার কারণে আল্লাহ তার মর্যাদা উঁচু করে দেন। আবার কখনো ওজন না ভেবেই আল্লাহর অসন্তুষ্টির একটি কথা বলে, আর তার কারণে সে জাহান্নামে গিয়ে পড়ে। হাদীসটির ভাষ্য উদ্ধৃত আছে ২৪:১৫ আয়াতের আলোচনায়। দুই জায়গাতেই বক্তা কথাটাকে ছোট ভেবেছিল, আর কোনোটিতেই তা আল্লাহর কাছে ছোট ছিল না।"
          },
          {
            "en": "The narration is about words given no weight by the speaker, and the evening talk in this verse fits that description. A joke at a believer's expense, retold at home for a laugh, rarely feels serious to the person telling it. He is among his own people, the mood is easy, and nothing seems to be at stake. The narration is a reminder that the weight of a word is not set by how lightly it was spoken.",
            "bn": "হাদীসটি এমন কথা নিয়ে, যাকে বক্তা কোনো গুরুত্বই দেয় না। এ আয়াতের সন্ধ্যার আলাপ ঠিক তেমনই। কোনো ঈমানদারকে নিয়ে ঠাট্টা, ঘরে এসে হাসির জন্য আবার শোনানো, যে বলছে তার কাছে খুব কমই গুরুতর মনে হয়। সে আছে নিজের লোকদের মাঝে, মেজাজ হালকা, কিছু হারানোর ভয়ও নেই। হাদীসটি মনে করিয়ে দেয়, কথা কত হালকা মনে বলা হলো, তা দিয়ে কথার ওজন ঠিক হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Comes Through the Door",
          "bn": "দরজা পেরিয়ে যা ঘরে ঢোকে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: people in the Prophet's time ﷺ who mocked the believers and then went home pleased, carrying the mockery to their families. It licenses nothing against any living person or community. No reader is appointed to decide who today stands among those who went home jesting, and the verse names no present group. 83:33 says the mockers were never sent as watchers over the believers, and the reader is not sent as a watcher over anyone either.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বলে, যতটুকু এর শব্দে আছে: নবী ﷺ-এর যুগের কিছু মানুষ, যারা ঈমানদারদের নিয়ে বিদ্রুপ করত, তারপর খুশি মনে ঘরে ফিরে সেই বিদ্রুপ পরিবারের কাছে বয়ে নিত। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ কারা ঠাট্টা করতে করতে ঘরে ফেরা সেই দলের, তা ঠিক করার দায়িত্ব কোনো পাঠককে দেওয়া হয়নি। আয়াত বর্তমানের কোনো দলের নাম নেয় না। ৮৩:৩৩ আয়াত বলে, বিদ্রুপকারীদের ঈমানদারদের পাহারাদার করে পাঠানো হয়নি। পাঠককেও কারও পাহারাদার করে পাঠানো হয়নি।"
          },
          {
            "en": "What the verse does offer is a question about one's own house. Every home hears an account of the day at its close. As-Sa'di's morning or evening, and al-Qurtubi's families, companions and kin, describe a circle every reader also returns to. The verse asks what is carried through the door: whether the day's talk at the table makes someone smaller for their faith, and whether the people at that table are learning to laugh from it. The answer to the mockers comes in 83:34; the question here is ours.",
            "bn": "আয়াতটি বরং নিজের ঘর নিয়ে একটা প্রশ্ন সামনে রাখে। দিনশেষে প্রতিটি ঘরেই দিনের কোনো না কোনো বিবরণ শোনা যায়। সা'দীর সকাল বা সন্ধ্যা, কুরতুবীর পরিবার, সঙ্গী আর স্বজন, এমন এক বৃত্তের কথা বলে, যেখানে প্রত্যেক পাঠকও রোজ ফেরেন। আয়াত জানতে চায়, দরজা পেরিয়ে কী ঘরে ঢুকছে। দস্তরখানের আলাপে কেউ কি তার ঈমানের জন্য ছোট হয়ে যাচ্ছে? সেখানে বসা লোকেরা কি সেই আলাপ থেকে হাসতে শিখছে? বিদ্রুপকারীদের জবাব আসে ৮৩:৩৪ আয়াতে। এখানকার প্রশ্নটা আমাদের নিজেদের।"
          }
        ]
      }
    ]
  },
  "83:34": {
    "sections": [
      {
        "h": {
          "en": "The Same Verb, Reversed",
          "bn": "একই ক্রিয়া, উল্টো দিকে"
        },
        "p": [
          {
            "en": "Fa-l-yawma alladhina amanu mina al-kuffari yadhakun: so today those who believed are laughing at the disbelievers. In the Arabic the verse is six words, and its first word opens with fa, so, which ties it to what came before. It does not begin a new subject. It answers the five verses before it, 83:29 to 83:33, where those who committed crimes used to laugh at the believers, winked at each other when they passed them, went home to their people jesting, and said of them that they were surely astray.",
            "bn": "ফাল-ইয়াওমা আল্লাযীনা আমানূ মিনাল কুফফারি ইয়াদহাকূন: তাই আজ যারা ঈমান এনেছিল, তারা কাফিরদের দেখে হাসছে। আরবিতে আয়াতটি ছয়টি শব্দের। প্রথম শব্দটি শুরু হয় 'ফা' দিয়ে, যার অর্থ 'তাই'। এই ছোট্ট অক্ষরটি আয়াতকে আগের কথার সঙ্গে বেঁধে দেয়, নতুন কোনো প্রসঙ্গ খোলে না। আগের পাঁচ আয়াতে, ৮৩:২৯ থেকে ৮৩:৩৩ পর্যন্ত, অপরাধীরা মু’মিনদের নিয়ে হাসত। পাশ দিয়ে যাওয়ার সময় একে অন্যকে চোখ টিপত, আপনজনদের কাছে ফিরত রসিকতা করতে করতে, আর মু’মিনদের সম্পর্কে বলত, এরা নিশ্চয়ই পথভ্রষ্ট। এ আয়াত সেই সবকিছুর জবাব।"
          },
          {
            "en": "Set the two verses side by side. 83:29 is eight words and ends on the same word as this one, yadhakun, they laugh. There the verb is held by kanu, they used to: a habit of the world. Here it stands beside al-yawm, today. In 83:29 those who committed crimes laugh mina alladhina amanu, at those who believed; in 83:34 those who believed laugh mina al-kuffar, at the disbelievers. The verb and its little preposition min stay; the two parties change places. The commentators read that exchange in several ways, and the sections below keep them side by side.",
            "bn": "দুটি আয়াত পাশাপাশি রাখুন। ৮৩:২৯ আটটি শব্দের, আর তা শেষ হয় এ আয়াতের শেষ শব্দটিতেই: ইয়াদহাকূন, তারা হাসে। সেখানে ক্রিয়াটির আগে আছে 'কানূ', অর্থাৎ তারা হাসত। ওটা ছিল দুনিয়ার অভ্যাস। এখানে তার পাশে দাঁড়িয়ে আছে 'আল-ইয়াওম', আজ। ৮৩:২৯ আয়াতে অপরাধীরা হাসে 'মিনাল্লাযীনা আমানূ', মু’মিনদের নিয়ে। আর ৮৩:৩৪ আয়াতে মু’মিনরা হাসে 'মিনাল কুফফার', কাফিরদের নিয়ে। ক্রিয়াটি একই থাকে, 'মিন' অব্যয়টিও থাকে। শুধু দুই পক্ষ জায়গা বদল করে। এই বদলকে মুফাসসিরগণ কয়েকভাবে পড়েছেন। নিচের অংশগুলো সেসব পাঠ পাশাপাশি রাখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Day Is Meant",
          "bn": "কোন দিনের কথা"
        },
        "p": [
          {
            "en": "Most of the commentaries consulted here give al-yawm a single gloss: the Day of Resurrection. Ibn Kathir writes fa-l-yawm ya'ni yawm al-qiyama, today means the Day of Resurrection, and his abridged English rendering has the Day of Judgement. At-Tabari says wa dhalika yawm al-qiyama, and that is the Day of Resurrection. Al-Qurtubi makes the pointing explicit: ya'ni hadha al-yawm alladhi huwa yawm al-qiyama, meaning this day, the one that is the Day of Resurrection. As-Sa'di and the Muyassar give the same identification in their own words.",
            "bn": "যেসব তাফসীর পড়া হয়েছে, তার বেশিরভাগই 'আল-ইয়াওম' শব্দের একটিই ব্যাখ্যা দেয়: কিয়ামতের দিন। ইবন কাসীর লেখেন, 'ফাল-ইয়াওম' মানে ইয়াওমুল কিয়ামাহ। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণেও আছে বিচারের দিন। তাবারী বলেন, আর সেটি কিয়ামতের দিন। কুরতুবী আঙুল দিয়ে দেখানোর মতো করে বলেন: অর্থাৎ এই দিন, যা কিয়ামতের দিন। সা'দী আর মুয়াসসারও নিজ নিজ ভাষায় এই একই দিনকে চিহ্নিত করেন।"
          },
          {
            "en": "Al-Baghawi words it more broadly: ya'ni fi al-akhira, meaning in the Hereafter. That is the next life as a whole rather than the standing of the Day alone, and the reports he cites, given below, place the believers in Paradise and the disbelievers in the Fire. As-Sa'di, having named the Day, ties the laughter to a moment within it: hina yarawnahum fi ghamarat al-'adhab yataqallabun, when they see them turning over in the floods of the punishment. So the texts consulted here give a day, the Hereafter at large, and a moment of seeing. None is chosen here.",
            "bn": "বাগাভী কথাটা বলেন আরও বিস্তৃতভাবে: অর্থাৎ আখিরাতে। এখানে শুধু হাশরের দিনটি নয়, গোটা পরকালের কথা। তিনি যে বর্ণনাগুলো আনেন, সেগুলো নিচে আসছে, আর সেখানে মু’মিনরা জান্নাতে, কাফিররা জাহান্নামে। সা'দী দিনটির নাম বলার পর হাসিকে বেঁধে দেন তার ভেতরের একটি মুহূর্তের সঙ্গে: যখন তারা তাদের দেখবে আযাবের প্রবল ঢেউয়ে উলট-পালট খেতে। তাহলে তাফসীরগুলোতে পাওয়া গেল একটি দিন, গোটা আখিরাত, আর দেখার একটি মুহূর্ত। এখানে এর কোনোটিকে বেছে নেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Laugh Answering a Laugh",
          "bn": "হাসির জবাবে হাসি"
        },
        "p": [
          {
            "en": "On what kind of laughter this is, Ibn Kathir is brief: ay fi muqabalati ma dahika bihim ula'ika, that is, in return for the way those others laughed at them. His abridged English puts it as retribution for how those people laughed at them. Al-Qurtubi gives the matching in a comparison: kama dahika al-kuffar minhum fi ad-dunya, just as the disbelievers laughed at them in the world. Both read the verse as a return that corresponds to what came first. The laughter of the Day is defined by the laughter of the world that it answers.",
            "bn": "এ হাসি কেমন হাসি, সে বিষয়ে ইবন কাসীর সংক্ষেপে বলেন: অর্থাৎ ওরা যেভাবে তাদের নিয়ে হেসেছিল, তার বদলে। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এসেছে প্রতিফল হিসেবে। কুরতুবী মিলটা দেখান তুলনা দিয়ে: যেমন কাফিররা দুনিয়ায় তাদের নিয়ে হেসেছিল। দুজনেই আয়াতটিকে পড়েন আগের কাজের সমান মাপের জবাব হিসেবে। কিয়ামতের দিনের হাসির পরিচয় তাই ঠিক হয় দুনিয়ার সেই হাসি দিয়ে, যার জবাব হিসেবে তা আসে।"
          },
          {
            "en": "As-Sa'di frames the verse with a principle before he quotes it: wa li-hadha kana jaza'uhum fi al-akhira min jinsi 'amalihim, and for this reason their recompense in the Hereafter was of the same kind as their deed. He then describes both sides of the scene. The disbelievers are turning over in the floods of the punishment, wa qad dhahaba 'anhum ma kanu yaftarun, and what they used to fabricate has left them. The believers are fi ghayat ar-raha wa at-tuma'nina, in the utmost ease and calm. In his telling, the laughter belongs to people at rest.",
            "bn": "সা'দী আয়াতটি উদ্ধৃত করার আগেই একটি নীতি সামনে আনেন: এ কারণেই আখিরাতে তাদের প্রতিদান হয়েছে তাদের কাজেরই জাতের। তারপর তিনি দৃশ্যের দুই দিকই বর্ণনা করেন। কাফিররা আযাবের প্রবল ঢেউয়ে উলট-পালট খাচ্ছে, আর যা কিছু তারা মিথ্যা রচনা করত, সব তাদের ছেড়ে চলে গেছে। মু’মিনরা আছে পরম স্বস্তি আর প্রশান্তিতে। তাঁর বর্ণনায় এ হাসি এমন মানুষের হাসি, যারা নিশ্চিন্তে বিশ্রামে আছে।"
          },
          {
            "en": "The Muyassar changes the verb in its paraphrase: yaskharu, they mock. On the Day of Resurrection, it says, those who affirmed Allah and His Messenger and acted by His law mock the disbelievers, as the disbelievers mocked them in the world. The commentators also define the believers each in his own way: those who believed in Allah in the world (at-Tabari), those who believed in Muhammad ﷺ (al-Qurtubi), and the Muyassar's fuller description. At-Tabari attaches fiha, in it, meaning in the world, to the disbelievers as well, so both parties are named by what they were before the Day.",
            "bn": "মুয়াসসার তার ব্যাখ্যায় ক্রিয়াটি বদলে দেয়: ইয়াসখারু, তারা বিদ্রুপ করে। তার ভাষ্যে, কিয়ামতের দিন যারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছিল এবং তাঁর শরীয়ত অনুযায়ী আমল করেছিল, তারা কাফিরদের বিদ্রুপ করবে, যেমন কাফিররা দুনিয়ায় তাদের বিদ্রুপ করেছিল। মু’মিনদের পরিচয়ও প্রত্যেকে দেন নিজের মতো করে। তাবারীর কাছে তারা দুনিয়ায় আল্লাহর উপর ঈমান এনেছিল। কুরতুবীর কাছে তারা মুহাম্মাদ ﷺ-এর উপর ঈমান এনেছিল। মুয়াসসারের বর্ণনা আরও বিস্তারিত। তাবারী কাফিরদের সঙ্গেও 'ফীহা' জুড়ে দেন, অর্থাৎ দুনিয়ায়। ফলে দুই পক্ষেরই পরিচয় হয় কিয়ামতের আগে তারা কী ছিল, তা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gates Opened, Then Shut",
          "bn": "খুলে দেওয়া দরজা, আবার বন্ধ"
        },
        "p": [
          {
            "en": "Two commentators report how the laughing takes place. Al-Baghawi cites Abu Salih: the gates of the Fire are opened for the disbelievers inside it, and they are told, come out. When they see the gates open they make for them to get out, while the believers watch them. When they reach the gates, the gates are shut before them. Yuf'alu dhalika bihim miraran wa al-mu'minun yadhakun: this is done to them again and again, and the believers laugh. In this report the laughter answers a scene that repeats.",
            "bn": "হাসিটা কীভাবে ঘটে, দুজন মুফাসসির তার বর্ণনা দেন। বাগাভী আবূ সালিহের কথা আনেন: জাহান্নামের ভেতরে থাকা কাফিরদের জন্য তার দরজাগুলো খুলে দেওয়া হয়, আর তাদের বলা হয়, বেরিয়ে এসো। দরজা খোলা দেখে তারা বের হওয়ার জন্য সেদিকে ছুটে আসে, আর মু’মিনরা তাদের দেখতে থাকে। দরজার কাছে পৌঁছাতেই তাদের সামনে দরজা বন্ধ হয়ে যায়। তাদের সঙ্গে এমন বারবার করা হয়, আর মু’মিনরা হাসে। এ বর্ণনায় হাসিটা আসে একটি বারবার ঘটা দৃশ্যের জবাবে।"
          },
          {
            "en": "Al-Qurtubi gives the same account with its chain. Ibn al-Mubarak mentioned that al-Kalbi informed him from Abu Salih, commenting on 2:15, Allah yastahzi'u bihim, Allah mocks them. The people of the Fire are told to come out, its gates are opened, they come towards them, and the believers look at them 'ala al-ara'ik, on the couches, until the gates are shut before them. That, the report says, is Allah's mocking of them; and the believers laugh at them when the gates are shut, which is this verse. Here the mockery is ascribed to Allah, and the believers' laughter follows it.",
            "bn": "কুরতুবী একই বর্ণনা আনেন সনদসহ। ইবনুল মুবারক উল্লেখ করেন, কালবী তাঁকে আবূ সালিহ থেকে জানিয়েছেন। আবূ সালিহ কথাটি বলেছিলেন ২:১৫ আয়াতের ব্যাখ্যায়: আল্লাহ তাদের সঙ্গে উপহাস করেন। জাহান্নামবাসীদের বলা হয় বেরিয়ে আসতে। দরজা খুলে দেওয়া হয়, তারা সেদিকে এগিয়ে আসে, আর মু’মিনরা উঁচু আসনে বসে তাদের দেখে। শেষে দরজাগুলো তাদের সামনে বন্ধ হয়ে যায়। বর্ণনা বলছে, এটাই আল্লাহর উপহাস। আর দরজা বন্ধ হলে মু’মিনরা তাদের দেখে হাসে, এটাই এ আয়াত। এখানে উপহাসের কাজটি আল্লাহর, মু’মিনদের হাসি আসে তার পরে।"
          },
          {
            "en": "The second account is from Ka'b. Al-Qurtubi has it from Ibn al-Mubarak, from Muhammad ibn Bashshar, from Qatada: it was mentioned to us that Ka'b used to say, between Paradise and the Fire there are openings, kuwa; when a believer wants to look at an enemy he had in the world, he looks out through one of them. The report cites 37:55, then he looked and saw him in the midst of the Blaze, and adds that he saw the people's skulls boiling. Al-Baghawi gives Ka'b's words without a chain: when they look from Paradise at their enemies being punished, they laugh.",
            "bn": "দ্বিতীয় বর্ণনাটি কা'বের। কুরতুবী তা আনেন ইবনুল মুবারক থেকে, তিনি মুহাম্মাদ ইবন বাশশার থেকে, তিনি কাতাদা থেকে: আমাদের জানানো হয়েছে, কা'ব বলতেন, জান্নাত আর জাহান্নামের মাঝখানে কিছু জানালা আছে। দুনিয়ায় কোনো মু’মিনের যে শত্রু ছিল, তাকে দেখতে চাইলে সে ওই জানালার কোনো একটি দিয়ে উঁকি দেয়। বর্ণনাটি ৩৭:৫৫ আয়াত উদ্ধৃত করে: অতঃপর সে উঁকি দিয়ে তাকে জাহান্নামের মাঝখানে দেখল। সঙ্গে আছে, সে দেখল লোকগুলোর মাথার খুলি টগবগ করে ফুটছে। বাগাভী কা'বের কথাটি আনেন সনদ ছাড়া: জান্নাত থেকে তারা যখন শত্রুদের শাস্তি পেতে দেখে, তখন হাসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing the Reports Honestly",
          "bn": "বর্ণনাগুলোর ন্যায্য ওজন"
        },
        "p": [
          {
            "en": "These accounts need to be held at their proper weight. They come from Abu Salih and from Ka'b, the second reaching al-Qurtubi through Qatada's words, it was mentioned to us. Neither al-Qurtubi nor al-Baghawi attributes them to the Prophet ﷺ, and neither gives them a grading. They are reported here as the two commentators report them, with the chains they print, and nothing more is claimed for them. They describe a how and a where. The verse itself says only who laughs, at whom, and on which day.",
            "bn": "এই বর্ণনাগুলোকে তাদের প্রকৃত ওজনেই রাখতে হবে। এগুলো এসেছে আবূ সালিহ আর কা'ব থেকে। দ্বিতীয়টি কুরতুবীর কাছে পৌঁছেছে কাতাদার 'আমাদের জানানো হয়েছে' কথাটির মধ্য দিয়ে। কুরতুবী বা বাগাভী কেউই এগুলোকে নবী ﷺ-এর কথা বলে উল্লেখ করেননি, আর কেউই এগুলোর মান নির্ণয় করেননি। তাই দুই মুফাসসির যেভাবে, যে সনদে এনেছেন, এখানে ঠিক সেভাবেই রাখা হলো, এর বেশি কিছু দাবি করা হচ্ছে না। বর্ণনাগুলো বলে কীভাবে আর কোথায়। আয়াত নিজে শুধু বলে কে হাসবে, কাকে নিয়ে হাসবে, আর কোন দিন।"
          },
          {
            "en": "No commentary consulted here on this verse attaches a hadith of the Prophet ﷺ to it, and none gives an occasion of revelation for it. Whatever is reported about the mockery described in 83:29 belongs to the commentary on that verse, not to the texts read for this verse, so none of it is brought in here. The verse does not need more support than it has. Its own six words, read with the passage before it and glossed by the commentators above, carry the meaning without a story attached to them.",
            "bn": "এ আয়াতের যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদিস জুড়ে দেয়নি, নাজিলের কোনো প্রেক্ষাপটও বলেনি। ৮৩:২৯ আয়াতে যে বিদ্রুপের কথা আছে, সে বিষয়ে যা কিছু বর্ণিত, তা ওই আয়াতের তাফসীরের আলোচনা। এ আয়াতের জন্য পড়া লেখাগুলোতে তা নেই, তাই এখানে তার কিছুই আনা হলো না। আয়াতটির বাড়তি কোনো সমর্থনের দরকারও নেই। আগের আয়াতগুলোর সঙ্গে মিলিয়ে পড়লে, আর উপরে মুফাসসিরদের ব্যাখ্যা সামনে রাখলে, এর নিজের ছয়টি শব্দই পুরো অর্থটা বহন করে। কোনো কাহিনি জুড়ে দিতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard Again in al-Mu'minun",
          "bn": "মু’মিনূনে একই সুর"
        },
        "p": [
          {
            "en": "Al-Qurtubi points to a parallel: nadhiruhu fi akhiri surat al-mu'minin, its counterpart is at the end of Surah al-Mu'minun. Ibn Kathir's abridged English quotes that passage, 23:108 to 23:111, before reaching this verse. Allah says to the people of the Fire: remain in it despised and do not speak to Me. A party of My servants used to say, our Lord, we believe, so forgive us and have mercy on us. You took them in mockery until they made you forget My remembrance, wa kuntum minhum tadhakun, and you used to laugh at them.",
            "bn": "কুরতুবী একটি সমান্তরাল আয়াতের দিকে ইঙ্গিত করেন: এর অনুরূপ আছে সূরা মু’মিনূনের শেষে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ আয়াতে পৌঁছানোর আগে সেই অংশটুকু উদ্ধৃত করে, ২৩:১০৮ থেকে ২৩:১১১। জাহান্নামবাসীদের আল্লাহ বলেন: লাঞ্ছিত হয়ে এর মধ্যেই পড়ে থাকো, আর আমার সঙ্গে কথা বলো না। আমার বান্দাদের একটি দল বলত, হে আমাদের রব, আমরা ঈমান এনেছি, আমাদের মাফ করুন, আমাদের উপর রহম করুন। আর তোমরা তাদের ঠাট্টার পাত্র বানিয়েছিলে, শেষে তা তোমাদের আমার জিকির ভুলিয়ে দিল। তোমরা তাদের নিয়ে হাসতে।"
          },
          {
            "en": "The wording of 23:110 meets this surah directly: the same verb of laughing, with the same min before the people laughed at. And 23:111 has its own al-yawm: inni jazaytuhumu al-yawma bima sabaru, I have rewarded them today for their patience. Ibn Kathir also reads 83:33 as a rebuke before the reversal: the criminals were not sent as guardians over the believers' deeds and words, nor made responsible for them, so why make them the focus of their attention? The article on 23:111 follows this thread from the other surah; here it is enough that the commentators hear the two passages together.",
            "bn": "২৩:১১০ আয়াতের শব্দ এ সূরার সঙ্গে সরাসরি মিলে যায়। হাসির ক্রিয়াটি একই, আর যাকে নিয়ে হাসা হচ্ছে তার আগে একই 'মিন'। ২৩:১১১ আয়াতেও আছে নিজস্ব 'আল-ইয়াওম': আজ আমি তাদের ধৈর্যের প্রতিদান দিয়েছি। ইবন কাসীর ৮৩:৩৩ আয়াতকেও পড়েন এই উল্টে যাওয়ার আগের তিরস্কার হিসেবে। অপরাধীদের মু’মিনদের কাজকর্ম আর কথাবার্তার পাহারাদার করে পাঠানো হয়নি, তাদের দায়িত্বও দেওয়া হয়নি। তাহলে মু’মিনদের নিয়ে তাদের এত মাথাব্যথা কেন? ২৩:১১১ আয়াত নিয়ে লেখা প্রবন্ধটি অন্য সূরার দিক থেকে এই সুতো ধরে এগোয়। এখানে এটুকু বলাই যথেষ্ট যে মুফাসসিরগণ দুটি অংশকে একসঙ্গে মিলিয়ে পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "No Warrant for Ridicule Now",
          "bn": "আজ কাউকে ঠাট্টার অনুমতি নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a scene of the Day of Resurrection as the commentators report it: who laughs, at whom, and where. It licenses nothing against any living person or community. It hands no one today a right to mock anyone, and it appoints no one to decide now who will stand on which side on that Day. The verse names no living group, and this article names none. The fates of people are not the reader's to pronounce, and nothing written here pronounces one.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। মুফাসসিরগণ যেভাবে বর্ণনা করেছেন, আয়াতটি কিয়ামতের দিনের তেমনই একটি দৃশ্য তুলে ধরে: কে হাসবে, কাকে নিয়ে, আর কোথায়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ কাউকে নিয়ে ঠাট্টা করার অধিকার এটি কারও হাতে তুলে দেয় না। সেদিন কে কোন পক্ষে দাঁড়াবে, এখনই তা ঠিক করার দায়িত্বও কাউকে দেয় না। আয়াতটি জীবিত কোনো গোষ্ঠীর নাম নেয় না, এ প্রবন্ধও নেয় না। মানুষের পরিণতি ঘোষণা করা পাঠকের কাজ নয়, আর এখানে লেখা কোনো কথাই তা ঘোষণা করে না।"
          },
          {
            "en": "The surrounding verses point the same way. In 83:29 to 83:32 the laughing, the winking and the verdict that others are astray belong to the side the surah condemns, and 83:33 answers that they were never sent as guardians over the believers. A reader who used this verse to sneer at others in this life would be taking up that very posture. In the Abu Salih report too, the mocking is ascribed to Allah, and the believers' laughter happens inside the scene of the Fire, not in the streets of the world.",
            "bn": "আশপাশের আয়াতগুলোও একই দিকে ইশারা করে। ৮৩:২৯ থেকে ৮৩:৩২ আয়াতে হাসাহাসি, চোখ টেপা, আর অন্যদের পথভ্রষ্ট বলে রায় দেওয়া সবই সেই পক্ষের কাজ, যাদের সূরাটি নিন্দা করছে। আর ৮৩:৩৩ জবাব দেয়, তাদের তো মু’মিনদের পাহারাদার করে পাঠানো হয়নি। কোনো পাঠক যদি এ আয়াতকে দুনিয়ায় অন্যদের তাচ্ছিল্য করার কাজে লাগায়, তবে সে ঠিক ওই আচরণটাই নিজের করে নিল। আবূ সালিহের বর্ণনাতেও উপহাসের কাজটি আল্লাহর। মু’মিনদের হাসি ঘটে জাহান্নামের দৃশ্যের ভেতরে, দুনিয়ার পথেঘাটে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Consolation for the Mocked",
          "bn": "বিদ্রুপের শিকারের সান্ত্বনা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, commenting on the whole passage, reads it as comfort for the one on the receiving end. There is much solace in this verse for the righteous believers, it says: never bother about their laughter and mockery. It closes with an Urdu couplet, rendered: so long as we fear people's laughter, the people will go on laughing at us. The comfort is addressed to the person being laughed at, not to anyone hoping to laugh back. Fear of ridicule is the thing it asks the believer to put down.",
            "bn": "মাআরিফুল কুরআন পুরো অংশটির আলোচনায় একে পড়ে বিদ্রুপের শিকার মানুষের জন্য সান্ত্বনা হিসেবে। সেখানে বলা হয়েছে, নেককার মু’মিনদের জন্য এ আয়াতে অনেক সান্ত্বনা আছে: তাদের হাসি আর ঠাট্টা নিয়ে কখনো মাথা ঘামাবেন না। শেষে আছে উর্দু একটি শের, যার অর্থ: মানুষের হাসিকে যতদিন আমরা ভয় পাব, মানুষ ততদিন আমাদের নিয়ে হাসতেই থাকবে। সান্ত্বনাটা তাই সেই মানুষের জন্য, যাকে নিয়ে হাসা হচ্ছে। পাল্টা হাসার সুযোগ যে খোঁজে, তার জন্য নয়। মু’মিনের কাছে চাওয়া একটাই: ঠাট্টার ভয়টা ঝেড়ে ফেলা।"
          },
          {
            "en": "The verses that follow complete the scene, and each has its own work: 83:35, on the couches, looking, and 83:36, have the disbelievers been repaid for what they used to do? For the reader, this verse asks something plain. Whoever is laughed at for faith, for a prayer kept or a line not crossed, may carry it with patience, since 23:111 names patience as what was rewarded. And whoever feels the pull to mock may remember which side of 83:29 that pull belongs to, and keep both tongue and glance from it.",
            "bn": "পরের আয়াতগুলো দৃশ্যটি পূর্ণ করে, আর প্রত্যেকটির কাজ আলাদা: ৮৩:৩৫, উঁচু আসনে বসে দেখছে, আর ৮৩:৩৬, কাফিররা যা করত তার প্রতিফল কি তারা পেল? পাঠকের কাছে এ আয়াতের চাওয়া সহজ। ঈমানের জন্য, নামাজ ধরে রাখার জন্য বা কোনো সীমা না পেরোনোর জন্য যাকে নিয়ে হাসা হয়, সে ধৈর্যের সঙ্গে তা সইতে পারে। কারণ ২৩:১১১ জানিয়ে দেয়, পুরস্কার মিলেছে ধৈর্যেরই। আর যার মনে কাউকে ঠাট্টা করার টান জাগে, সে মনে রাখুক, এই টান ৮৩:২৯ আয়াতের কোন পক্ষের। জিহ্বা আর চাহনি দুটোকেই সে তা থেকে সামলে রাখুক।"
          }
        ]
      }
    ]
  }
});
