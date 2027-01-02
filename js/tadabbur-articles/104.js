/**
 * Tadabbur long-form articles — surah 104.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "104:1": {
    "sections": [
      {
        "h": {
          "en": "Ruin Named Before Its Target",
          "bn": "কার জন্য, তার আগে দুর্ভোগ"
        },
        "p": [
          {
            "en": "Surah al-Humazah opens with four Arabic words: waylun li-kulli humazatin lumazah, woe to every humazah, lumazah. The commentators settle the first word before the two that follow it. Al-Qurtubi says wayl has been discussed in more than one place, and that its meaning is disgrace, punishment and destruction; then, under the formula it is said, he adds that it is a valley in Jahannam. As-Sa'di glosses it as a threat, an evil outcome and severe punishment, and the Muyassar, on this verse, gives evil and ruin.",
            "bn": "সূরা হুমাযাহ শুরু হয়েছে আরবি চারটি শব্দে: ওয়াইলুল লিকুল্লি হুমাযাতিল লুমাযাহ, দুর্ভোগ প্রত্যেক হুমাযাহ ও লুমাযাহর জন্য। পরের দুই শব্দে যাওয়ার আগে তাফসীরকারেরা প্রথম শব্দটির মানে ঠিক করে নেন। কুরতুবী বলেন, ওয়াইল নিয়ে আগেও একাধিক জায়গায় কথা হয়েছে, আর এর অর্থ লাঞ্ছনা, শাস্তি ও ধ্বংস। তারপর 'বলা হয়' কথাটি দিয়ে যোগ করেন, এটি জাহান্নামের একটি উপত্যকা। সা'দীর ব্যাখ্যায় ওয়াইল মানে হুমকি, মন্দ পরিণাম আর কঠিন শাস্তি। মুয়াসসার এ আয়াতে দুটি শব্দে সারে: অনিষ্ট আর ধ্বংস।"
          },
          {
            "en": "At-Tabari gives the valley reading differently: not as a reported alternative but inside his own explanation of the verse. Wayl, he says, is the valley that flows with the festering discharge and pus of the people of the Fire. So the sources hold two senses side by side, a word of ruin and the name of a place, and al-Qurtubi marks the second as a report while at-Tabari states it as his gloss. Whichever sense is taken, the sentence pronounces its verdict first and only then says whom the verdict is for.",
            "bn": "তাবারী উপত্যকার অর্থটি আনেন অন্যভাবে। বর্ণিত বিকল্প হিসেবে নয়, আয়াতের নিজস্ব ব্যাখ্যার ভেতরেই। তাঁর ভাষায়, ওয়াইল হলো সেই উপত্যকা, যেখান দিয়ে জাহান্নামবাসীদের গলিত রস আর পুঁজ বয়ে যায়। ফলে উৎসগুলোতে দুটি অর্থ পাশাপাশি থাকে: একটি ধ্বংসের শব্দ, অন্যটি একটি জায়গার নাম। কুরতুবী দ্বিতীয়টিকে বর্ণনা বলে চিহ্নিত করেন, আর তাবারী সেটিকেই নিজের ব্যাখ্যা হিসেবে বলেন। যে অর্থই ধরা হোক, বাক্যটি আগে রায় শোনায়, তারপর জানায় রায়টি কার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "What Hamz Breaks",
          "bn": "হামযের মূলে ভাঙন"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both give the root sense of hamz as breaking, and biting down on something with force. Al-Qurtubi adds the everyday uses: the name of the letter hamzah comes from it, one says hamaztu ra'sahu of a blow to the head, and of walnuts that one cracked them in the palm. A Bedouin, asked whether his people hamz the mouse, answered that the cat does that. Al-Qurtubi also records a second view, that the root of both hamz and lamz is pushing and striking.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই হামযের মূল অর্থ বলেন ভাঙা, আর কোনো কিছুতে জোরে কামড় বসানো। কুরতুবী রোজকার ব্যবহারও দেখান। হামযাহ বর্ণের নাম এখান থেকেই। মাথায় আঘাত করলে বলা হয় হামাযতু রা'সাহু, আর হাতের তালুতে আখরোট ভাঙলেও একই ক্রিয়া চলে। এক বেদুইনকে জিজ্ঞেস করা হয়েছিল, তোমরা কি ইঁদুরকে হাময করো? সে উত্তর দিয়েছিল, ওটা বিড়ালের কাজ। কুরতুবী আরেকটি মতও আনেন: হাময আর লামযের মূল অর্থ ধাক্কা দেওয়া ও আঘাত করা।"
          },
          {
            "en": "The shape of the two words matters as much as the root. Al-Qurtubi calls humazah a noun made for intensity in this meaning, like sukhara and duhaka for one who mocks and laughs at people. Al-Baghawi says the same, calling both words descriptions of the doer on that pattern, and adds that read with the middle letter unvowelled, humzah and lumzah, they name the one it is done to. Al-Qurtubi reports that reading from Abu Ja'far Muhammad ibn Ali and al-A'raj, if it is sound from them: the person who exposes himself until people mock him.",
            "bn": "শব্দ দুটির মূলের মতো গড়নও গুরুত্বপূর্ণ। কুরতুবী বলেন, হুমাযাহ এমন বিশেষ্য, যা এই অর্থে আধিক্য বোঝাতে তৈরি। যেমন সুখারাহ আর দুহাকাহ বলা হয় তাকে, যে মানুষকে নিয়ে বিদ্রূপ করে আর হাসে। বাগাভীও একই কথা বলেন: দুটিই এই ছাঁচে কর্তার বিশেষণ। তিনি যোগ করেন, মাঝের অক্ষরে সাকিন দিয়ে হুমযাহ ও লুমযাহ পড়লে অর্থ দাঁড়ায় সেই ব্যক্তি, যার সঙ্গে এমনটা করা হয়। কুরতুবী এই কিরাআত আনেন আবু জা'ফর মুহাম্মাদ ইবন আলী ও আ'রাজ থেকে, সঙ্গে শর্ত জুড়ে দেন, যদি তাঁদের থেকে তা সহীহ হয়। তখন অর্থ হবে সেই লোক, যে নিজেকে এমনভাবে মানুষের সামনে মেলে ধরে যে তারা তাকে নিয়ে উপহাস করে।"
          }
        ]
      },
      {
        "h": {
          "en": "To the Face, or Behind",
          "bn": "মুখের ওপর, না আড়ালে"
        },
        "p": [
          {
            "en": "The first way the commentators divide the pair is by where the victim stands. At-Tabari carries from Abu al-Aliya that the humazah jabs a man to his face and the lumazah does it from behind him; Ibn Kathir carries the same from ar-Rabi' ibn Anas. Al-Qurtubi names Abu al-Aliya, al-Hasan, Mujahid and Ata ibn Abi Rabah for it, and says an-Nahhas chose this view, citing 9:58, and among them is one who criticises you concerning the charities, where the verb is the same lamz.",
            "bn": "তাফসীরকারেরা জোড়াটিকে প্রথমে ভাগ করেন আক্রান্ত মানুষটি কোথায় আছে, তা দিয়ে। তাবারী আবুল আলিয়া থেকে আনেন: হুমাযাহ মানুষকে খোঁচায় তার মুখের ওপর, আর লুমাযাহ খোঁচায় তার পেছনে। ইবন কাসীর একই কথা আনেন রাবী ইবন আনাস থেকে। কুরতুবী এ মতের সঙ্গে আবুল আলিয়া, হাসান, মুজাহিদ ও আতা ইবন আবী রাবাহর নাম জুড়ে দেন। তিনি জানান, নাহহাস এ মতটিই বেছে নিয়েছেন এবং প্রমাণ হিসেবে এনেছেন ৯:৫৮: আর তাদের কেউ কেউ সদকা নিয়ে আপনাকে দোষারোপ করে। সেখানে ক্রিয়াটি সেই লামযই।"
          },
          {
            "en": "Muqatil reverses it. In al-Qurtubi and al-Baghawi alike, his humazah faults you in your absence and his lumazah faults you to your face, and al-Baghawi then sets Abu al-Aliya and al-Hasan against him with the opposite. Ma'arif al-Qur'an follows the direction Muqatil gives and attributes it to most commentators: humazah is backbiting, speaking ill of a person behind his back, and lumazah is deriding him to his face. The same early names stand behind the first direction, and Muqatil behind the reverse.",
            "bn": "মুকাতিল বলেন ঠিক উল্টো। কুরতুবী ও বাগাভী দুজনের বর্ণনাতেই তাঁর মতে হুমাযাহ সে, যে আপনার অনুপস্থিতিতে দোষ ধরে, আর লুমাযাহ সে, যে মুখের ওপর দোষ ধরে। বাগাভী এরপর জানান, আবুল আলিয়া ও হাসান এর বিপরীত কথা বলেছেন। মাআরিফুল কুরআন মুকাতিলের দিকটিই নেয় এবং বলে, বেশির ভাগ তাফসীরকারের মত এটাই: হুমাযাহ মানে গীবত, অর্থাৎ কারও অসাক্ষাতে তার নিন্দা, আর লুমাযাহ মানে মুখের ওপর তাকে হেয় করা। একদিকে দাঁড়িয়ে আছেন সেই প্রথম যুগের নামগুলো, অন্যদিকে মুকাতিল।"
          },
          {
            "en": "Ma'arif al-Qur'an then asks which of the two is worse, and refuses to give a single answer. From one angle backbiting is worse: the person spoken of is absent, cannot defend himself or stop it, and so the sin keeps growing. From another angle the face-to-face jab is worse, because it insults and belittles the person directly, which hurts more and carries the heavier punishment. The commentary keeps both angles, and the verse, with the two words joined, condemns both habits at once without asking the reader to rank them.",
            "bn": "মাআরিফুল কুরআন এরপর প্রশ্ন তোলে, দুটির মধ্যে কোনটি বেশি মন্দ। একটিমাত্র উত্তর সে দেয় না। এক দিক থেকে গীবত বেশি মন্দ। যার কথা হচ্ছে সে অনুপস্থিত, নিজের পক্ষে কিছু বলতে বা থামাতে পারে না, তাই গুনাহটা বাড়তেই থাকে। আরেক দিক থেকে মুখের ওপর খোঁচা বেশি মন্দ। এতে মানুষটিকে সরাসরি অপমান ও হেয় করা হয়, আঘাতটা বেশি লাগে, শাস্তিও তাই কঠিন। ব্যাখ্যাটি দুই দিকই ধরে রাখে। আর আয়াত দুটি শব্দ পাশাপাশি বসিয়ে দুই অভ্যাসকেই একসঙ্গে নিন্দা করে, পাঠককে ক্রম সাজাতে বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hand, Eye and Tongue",
          "bn": "হাত, চোখ আর জিভ"
        },
        "p": [
          {
            "en": "A second division goes by the instrument rather than the place. Ibn Kathir carries from Mujahid that the humazah works with the hand and the eye and the lumazah with the tongue, and says Ibn Zayd held the same; at-Tabari has Mujahid say the hand for one and the tongue for the other. In al-Qurtubi and al-Baghawi, Ibn Zayd's humazah jabs people with his hand and strikes them, while his lumazah faults them with his tongue. As-Sa'di agrees in direction: the hammaz faults people by gesture and deed, the lammaz by what he says.",
            "bn": "দ্বিতীয় ভাগটি জায়গা দিয়ে নয়, হাতিয়ার দিয়ে। ইবন কাসীর মুজাহিদ থেকে আনেন: হুমাযাহর কাজ হাত ও চোখ দিয়ে, লুমাযাহর কাজ জিভ দিয়ে। তিনি বলেন, ইবন যায়দও তা-ই বলেছেন। তাবারীর বর্ণনায় মুজাহিদ একটির জন্য হাত আর অন্যটির জন্য জিভের কথা বলেন। কুরতুবী ও বাগাভীতে ইবন যায়দের হুমাযাহ হাত দিয়ে মানুষকে খোঁচায় ও মারে, আর তাঁর লুমাযাহ জিভ দিয়ে তাদের দোষ ধরে। সা'দীও একই দিকে যান: হাম্মায মানুষের দোষ ধরে ইশারা আর কাজ দিয়ে, লাম্মায মুখের কথা দিয়ে।"
          },
          {
            "en": "Others run the same division the other way. Ibn Kathir's own opening line on the surah reads: the hammaz is by word and the lammaz by deed, meaning he looks down on people and belittles them, and he refers back to 68:11, a hammaz going about with slander. Sufyan ath-Thawri, in al-Qurtubi and al-Baghawi, says the hamz is with the tongue and the lamz with the eye. Ibn Kaysan's humazah hurts those sitting with him with ugly words, and his lumazah winks at his companion and signals with head and eyebrow. Qatada simply names both tongue and eye.",
            "bn": "কেউ কেউ একই ভাগ করেন উল্টো দিক থেকে। সূরার শুরুতে ইবন কাসীরের নিজের বাক্য: হাম্মায কথায়, লাম্মায কাজে। অর্থাৎ সে মানুষকে তুচ্ছ করে, ছোট করে দেখে। এখানে তিনি ৬৮:১১-এর দিকে ফিরিয়ে দেন: যে হাম্মায, চোগলখুরি নিয়ে ঘুরে বেড়ায়। কুরতুবী ও বাগাভীর বর্ণনায় সুফিয়ান সাওরী বলেন, হাময জিভ দিয়ে, লাময চোখ দিয়ে। ইবন কায়সানের হুমাযাহ পাশে বসা মানুষদের কষ্ট দেয় কুৎসিত কথায়। তাঁর লুমাযাহ সঙ্গীর দিকে চোখ টেপে, মাথা আর ভুরু দিয়ে ইশারা করে। কাতাদা সোজাসুজি জিভ ও চোখ দুটোরই নাম নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Names or One Fault",
          "bn": "দুই নাম, না এক দোষ"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss makes the humazah the one who backbites people and bears them ill will, and quotes the poet Ziyad al-A'jam: you offer me friendship falsely when you meet me, and if I am absent, you are the hamiz, the lumazah. The lumazah, he says, faults people and attacks them. He then lays out three narrations from Mujahid: the humazah eats people's flesh and the lumazah attacks; the same reversed; and one of them eats flesh, the other attacks. This shows, at-Tabari remarks, that the narrator himself found the two words hard.",
            "bn": "তাবারীর নিজের ব্যাখ্যায় হুমাযাহ সে, যে মানুষের গীবত করে আর মনে তাদের প্রতি বিদ্বেষ পোষে। এখানে তিনি কবি যিয়াদ আল-আ'জামের পঙক্তি আনেন: দেখা হলে তুমি মিথ্যা করে আমার প্রতি ভালোবাসা দেখাও, আর আমি আড়ালে গেলে তুমিই হামিয, তুমিই লুমাযাহ। লুমাযাহ, তাঁর কথায়, যে মানুষের দোষ ধরে আর তাদের আক্রমণ করে। তারপর তিনি মুজাহিদ থেকে তিনটি বর্ণনা সাজান। একটিতে হুমাযাহ মানুষের গোশত খায় আর লুমাযাহ আক্রমণ করে। আরেকটিতে ঠিক উল্টো। তৃতীয়টিতে শুধু বলা হয়, একজন গোশত খায়, অন্যজন আক্রমণ করে। তাবারী মন্তব্য করেন, এতে বোঝা যায় বর্ণনাকারীর নিজের কাছেই শব্দ দুটির ব্যাখ্যা জটিল ঠেকেছিল।"
          },
          {
            "en": "Some refuse to split them at all. Al-Baghawi carries from Ibn Abbas (RA) that they are those who go about with tale-bearing, who divide loved ones, who seek out faults in the innocent, and adds that the two words mean one thing, the fault-finder; al-Qurtubi, on the same report, says that on this reading they are one in meaning, and quotes Murra: they are the same, the tale-bearer who attacks a man when he is away. Ibn Kathir's line from Ibn Abbas is one who attacks and finds fault. The sources keep every division, and so does this page.",
            "bn": "কেউ কেউ শব্দ দুটিকে আলাদা করতেই রাজি নন। বাগাভী ইবন আব্বাস (রাঃ) থেকে আনেন: এরা সেই লোক, যারা চোগলখুরি করে বেড়ায়, প্রিয়জনদের মধ্যে বিভেদ ঘটায়, নির্দোষ মানুষের দোষ খুঁজে বেড়ায়। তিনি যোগ করেন, দুই শব্দের অর্থ একটাই: দোষ ধরা লোক। একই বর্ণনার পর কুরতুবী বলেন, এই অর্থে দুটি সমার্থক। তিনি মুররার কথাও আনেন: দুটো একই জিনিস, সেই চোগলখোর, যে মানুষ আড়ালে গেলে তাকে আক্রমণ করে। ইবন কাসীরে ইবন আব্বাসের (রাঃ) কথাটি এমন: যে আক্রমণ করে আর দোষ ধরে। উৎসগুলো প্রতিটি ভাগই রেখে দেয়, এ লেখাও তাই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Names in Reports, Every Mocker",
          "bn": "বর্ণনায় নাম, আয়াতে সবাই"
        },
        "p": [
          {
            "en": "The commentators also carry reports naming the man the verse was about, and the reports disagree. Al-Baghawi says they differed: al-Kalbi named al-Akhnas ibn Shariq ath-Thaqafi, who used to fall upon people and backbite them; Muhammad ibn Ishaq said, we kept hearing that it came down about Umayya ibn Khalaf al-Jumahi; Muqatil named al-Walid ibn al-Mughira, who backbit the Prophet ﷺ behind him and attacked him to his face. Al-Qurtubi has al-Akhnas through ad-Dahhak from Ibn Abbas (RA) and al-Walid from Ibn Jurayj, and under it is said adds Ubayy ibn Khalaf and Jamil ibn Amir ath-Thaqafi.",
            "bn": "আয়াতটি কার সম্পর্কে, সে বিষয়েও তাফসীরকারেরা কিছু বর্ণনা আনেন, আর বর্ণনাগুলো একে অন্যের সঙ্গে মেলে না। বাগাভী বলেন, এ নিয়ে মতভেদ আছে। কালবীর মতে আয়াতটি আখনাস ইবন শারীক সাকাফী সম্পর্কে, যে মানুষের নিন্দায় মেতে থাকত আর গীবত করত। মুহাম্মাদ ইবন ইসহাক বলেন, আমরা বরাবর শুনে এসেছি, এটি নেমেছে উমাইয়া ইবন খালাফ জুমাহী সম্পর্কে। মুকাতিলের মতে ওয়ালীদ ইবন মুগীরা, যে নবী ﷺ-এর পেছনে তাঁর গীবত করত আর সামনে তাঁকে আক্রমণ করত। কুরতুবী আখনাসের কথা আনেন দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে, ওয়ালীদের কথা ইবন জুরাইজ থেকে। আর 'বলা হয়' দিয়ে যোগ করেন উবাই ইবন খালাফ ও জামীল ইবন আমির সাকাফীর নাম।"
          },
          {
            "en": "At-Tabari names Jamil ibn Amir al-Jumahi, on the word of a man from ar-Raqqa, and al-Akhnas from others, so even the names do not agree: Umayya in one book, Ubayy in another; al-Jumahi in one, ath-Thaqafi in another. Against all of them stands Mujahid, in at-Tabari, al-Qurtubi, al-Baghawi and Ibn Kathir: it is not specific to anyone. Al-Qurtubi calls generality the view of the majority. At-Tabari's verdict rests on the word kull: Allah made the statement general to every humazah lumazah; whoever has the description, his path is that man's path, whoever he may be.",
            "bn": "তাবারী রাক্কার এক ব্যক্তির বরাতে জামীল ইবন আমির জুমাহীর নাম আনেন, আর অন্যদের বরাতে আখনাসের। ফলে নামগুলোও মেলে না। এক কিতাবে উমাইয়া, আরেকটিতে উবাই। একটিতে জুমাহী, আরেকটিতে সাকাফী। এসবের বিপরীতে মুজাহিদের কথা পাওয়া যায় তাবারী, কুরতুবী, বাগাভী ও ইবন কাসীর চারজনের কাছেই: আয়াতটি কারও জন্য নির্দিষ্ট নয়। কুরতুবী বলেন, সাধারণ অর্থের মতটিই বেশির ভাগের মত। তাবারীর রায় দাঁড়িয়ে আছে কুল্লি শব্দটির ওপর। আল্লাহ কথাটি প্রত্যেক হুমাযাহ লুমাযাহর জন্য সাধারণ রেখেছেন। যার মধ্যে এই গুণ আছে, তার পথ সেই লোকের পথই, সে যে-ই হোক।"
          },
          {
            "en": "So the names stay what the books call them: reports, several of them carried without a chain in these texts, and at odds with one another. This page picks none of them. The verse describes what it describes, a manner of speech and the man who has made it his own, and it licenses nothing against any living person or community: no label for a rival, a relative or an opposing group. Reaching for this surah to brand someone a humazah would be the very jab the surah condemns.",
            "bn": "তাই নামগুলো থাকে তা-ই, কিতাবগুলো যা বলে: বর্ণনা। এখানকার লেখাগুলোতে এর কয়েকটি এসেছে কোনো সনদ ছাড়া, আর একটি আরেকটির সঙ্গে মেলে না। এ লেখা এগুলোর কোনোটিকেই বেছে নেয় না। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে: কথা বলার এক ধরন, আর সেই মানুষ, যে ধরনটাকে নিজের স্বভাব বানিয়ে ফেলেছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রতিদ্বন্দ্বী, আত্মীয় বা অন্য কোনো দলের গায়ে লেবেল সাঁটার হাতিয়ার এটি নয়। কাউকে হুমাযাহ বলে দাগাতে এই সূরা টেনে আনা মানে ঠিক সেই খোঁচাটাই দেওয়া, যার নিন্দা সূরাটি করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted Coins, a Crushing Fire",
          "bn": "গোনা সম্পদ, চূর্ণ করা আগুন"
        },
        "p": [
          {
            "en": "The next verses describe the same man from another side. Ibn Kathir, whose abridged English commentary treats 104:1 to 104:9 as one passage, explains 104:2, who gathered wealth and counted it, as piling some of it on top of the rest and counting it up, compares 70:18, and gathered and hoarded, and names as-Suddi and Ibn Jarir for it. He quotes Muhammad ibn Ka'b: his wealth occupies his day, going from this to that, and when night comes he sleeps like a rotting corpse. On 104:3, the man thinks that gathering wealth will make him last forever in this world.",
            "bn": "পরের আয়াতগুলো একই মানুষকে দেখায় আরেক দিক থেকে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ১০৪:১ থেকে ১০৪:৯ পর্যন্ত এক অংশ হিসেবে আলোচনা করে। ১০৪:২, যে সম্পদ জমায় আর তা গুনে রাখে, এর ব্যাখ্যায় তিনি বলেন, সে সম্পদের ওপর সম্পদ স্তূপ করে আর গুনতে থাকে। তুলনা টানেন ৭০:১৮-এর সঙ্গে: জমা করেছে, তারপর আগলে রেখেছে। এ ব্যাখ্যার জন্য তিনি সুদ্দী ও ইবন জারীরের নাম নেন। মুহাম্মাদ ইবন কা'বের কথাও আনেন: দিনভর তার সম্পদ তাকে এদিক-ওদিক ব্যস্ত রাখে, আর রাত এলে সে পচা লাশের মতো ঘুমায়। ১০৪:৩-এ লোকটি ভাবে, সম্পদ জমালে দুনিয়ায় সে চিরকাল থাকবে।"
          },
          {
            "en": "Kalla, no: Ibn Kathir reads it as the matter is not as he claims or reckons. He will be thrown into al-Hutamah, a descriptive name of the Fire, because it crushes whoever is in it. Of the fire that mounts to the hearts, Ibn Kathir quotes Thabit al-Bunani, it will burn them all the way to their hearts while they are still alive, and then Thabit wept; and Muhammad ibn Ka'b, that it devours every part of the body until it reaches the heart. The closing over in 104:8 has its own reflection in this collection.",
            "bn": "কাল্লা, কখনো নয়: ইবন কাসীরের ব্যাখ্যায় এর অর্থ, ব্যাপারটা তেমন নয়, যেমন সে দাবি করে বা হিসাব কষে। তাকে নিক্ষেপ করা হবে হুতামায়। এটি জাহান্নামের এক বর্ণনামূলক নাম, কারণ যে তাতে পড়ে তাকে সে চূর্ণ করে ফেলে। যে আগুন হৃদয় পর্যন্ত চড়ে যায়, সে প্রসঙ্গে ইবন কাসীর সাবিত আল-বুনানীর কথা আনেন: জীবিত থাকা অবস্থাতেই আগুন তাদের পুড়িয়ে হৃদয় পর্যন্ত পৌঁছাবে। এ কথা বলে সাবিত কেঁদে ফেলেছিলেন। মুহাম্মাদ ইবন কা'বের কথাও আনেন: আগুন শরীরের প্রতিটি অংশ গ্রাস করে হৃদয় পর্যন্ত পৌঁছে যাবে। ১০৪:৮-এর বন্ধ করে দেওয়ার কথা নিয়ে এ সংকলনে আলাদা আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Channel Is Covered",
          "bn": "কোনো পথই বাদ নেই"
        },
        "p": [
          {
            "en": "Set the glosses side by side and a map appears. Face and back, hand and eye, eyebrow and tongue, a man's flesh and his lineage: whichever way the commentators divide the pair, between them no channel of contempt is left outside the verse. The useful question for a reader is therefore not which division is correct, which the sources leave open, but which of these one does. A person may never mock to a face and still sigh, wink or raise an eyebrow when a name comes up.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে একটা মানচিত্র ফুটে ওঠে। মুখের ওপর আর পেছনে, হাত আর চোখ, ভুরু আর জিভ, মানুষের গোশত আর তার বংশ। তাফসীরকারেরা জোড়াটিকে যেভাবেই ভাগ করুন, সব মিলিয়ে অবজ্ঞার কোনো পথই আয়াতের বাইরে থাকে না। তাই পাঠকের কাজের প্রশ্নটা এই নয় যে কোন ভাগটি সঠিক। উৎসগুলো সে প্রশ্ন খোলা রেখেছে। আসল প্রশ্ন হলো, এর কোনটা আমি নিজে করি। কেউ হয়তো কখনো কারও মুখের ওপর উপহাস করেন না, অথচ কারও নাম উঠলেই দীর্ঘশ্বাস ফেলেন, চোখ টেপেন বা ভুরু তোলেন।"
          },
          {
            "en": "Notice, too, where the glosses place the harm. Ibn Kaysan's humazah hurts those sitting with him; the report from Ibn Abbas (RA) speaks of dividing loved ones; Ziyad al-A'jam's verse, in at-Tabari, describes friendship offered to the face and an attack once the friend is gone. The fault lives among companions, not strangers. One honest test follows from that line of poetry: would I say this about him in the same words if he were sitting here? If the words would change, the change is the thing to examine.",
            "bn": "খেয়াল করুন, ব্যাখ্যাগুলো ক্ষতিটা কোথায় দেখায়। ইবন কায়সানের হুমাযাহ কষ্ট দেয় পাশে বসা মানুষদের। ইবন আব্বাসের (রাঃ) বর্ণনায় আছে প্রিয়জনদের মধ্যে বিভেদ ঘটানোর কথা। তাবারীতে উদ্ধৃত যিয়াদ আল-আ'জামের পঙক্তিতে ছবিটা এমন: সামনে বন্ধুত্ব, আর বন্ধু চলে গেলেই আক্রমণ। দোষটা বাস করে সঙ্গীদের মাঝে, অচেনাদের মাঝে নয়। ওই পঙক্তি থেকেই একটা সৎ পরীক্ষা বেরিয়ে আসে। মানুষটি এখানে বসে থাকলে আমি কি একই শব্দে তার কথা বলতাম? শব্দ বদলে গেলে সেই বদলটাই খতিয়ে দেখার জিনিস।"
          },
          {
            "en": "No hadith is attached to this verse here in a form confirmed in a collection. Al-Qurtubi and Ma'arif al-Qur'an carry a saying in the Prophet's ﷺ name, that the worst of Allah's servants are those who go about with tale-bearing and divide loved ones, without naming where it is recorded, and at-Tabari carries nearly the same words as Ibn Abbas's (RA) own answer; it is not quoted here as a hadith. The Qur'an's direct commands on the subject sit at 49:11, which forbids lamz, and 49:12, which forbids backbiting; they have their own reflections.",
            "bn": "কোনো হাদীস-সংকলনে নিশ্চিত হওয়া রূপে এ আয়াতের সঙ্গে কোনো হাদীস এখানে যুক্ত নেই। কুরতুবী ও মাআরিফুল কুরআন নবী ﷺ-এর নামে একটি কথা আনে: আল্লাহর নিকৃষ্টতম বান্দা তারা, যারা চোগলখুরি করে বেড়ায় আর প্রিয়জনদের মধ্যে বিভেদ ঘটায়। কিন্তু কোথায় তা সংকলিত, সে কথা বলে না। তাবারী প্রায় একই শব্দগুলো আনেন ইবন আব্বাসের (রাঃ) নিজের উত্তর হিসেবে। তাই এখানে কথাটি হাদীস হিসেবে উদ্ধৃত হলো না। এ বিষয়ে কুরআনের সরাসরি নির্দেশ আছে ৪৯:১১ আয়াতে, যা লামযকে নিষেধ করে, আর ৪৯:১২ আয়াতে, যা গীবতকে নিষেধ করে। সেগুলোর আলোচনা আলাদা জায়গায় আছে।"
          }
        ]
      }
    ]
  },
  "104:2": {
    "sections": [
      {
        "h": {
          "en": "Two Verbs After a Scorner",
          "bn": "নিন্দুকের পরে দুটি ক্রিয়া"
        },
        "p": [
          {
            "en": "Alladhi jama'a malan wa-'addadahu: who gathered wealth and counted it. In Arabic it is four words, and it opens with a relative pronoun, so the verse has no subject of its own. It hangs on the man of 104:1, the humaza lumaza, the scorner and mocker over whom woe has just been pronounced, and adds a second portrait of him. Al-Baghawi marks the join with a short phrase: then He described him. As-Sa'di opens his comment with the same link, calling what follows part of the description of this scorner and mocker.",
            "bn": "আল্লাযী জামাআ মালাও ওয়া আদ্দাদাহ: যে সম্পদ জমা করেছে আর তা গুনে রেখেছে। আরবিতে চারটি শব্দ। শুরু হয়েছে একটি সম্বন্ধবাচক সর্বনাম দিয়ে, তাই আয়াতটির নিজের আলাদা কর্তা নেই। এটি ঝুলে আছে ১০৪:১ আয়াতের লোকটির সঙ্গে, সেই হুমাযাহ লুমাযাহ, যে মানুষকে খোঁচা দেয় আর বিদ্রূপ করে, আর যার জন্য এইমাত্র দুর্ভোগের ঘোষণা এসেছে। এ আয়াত তার দ্বিতীয় একটি ছবি আঁকে। বাগাভী জোড়টা দেখান ছোট্ট এক কথায়: তারপর তিনি তার বর্ণনা দিলেন। সা'দীও তাঁর ব্যাখ্যা শুরু করেন একই যোগসূত্র ধরে। তাঁর ভাষায়, এরপর যা আসছে তা এই নিন্দুক ও বিদ্রূপকারীরই গুণের বর্ণনা।"
          },
          {
            "en": "Both verbs are perfect-tense forms: he gathered, he counted. The verse names no sum, no trade and no source for the money; how much he had is not its question. It names two acts, and the commentators linger longest over the second. The verse after it, 104:3, gives the belief that sits under both acts, that his wealth has made him everlasting, and 104:4 answers that belief with kalla. This verse supplies the hands; the next supplies the thought behind them.",
            "bn": "দুটি ক্রিয়াই অতীতকালের রূপে: সে জমিয়েছে, সে গুনেছে। কত টাকা, কোন ব্যবসা, কোথা থেকে এল, আয়াত এর কিছুই বলে না। পরিমাণ এখানে প্রশ্নই নয়। আয়াত শুধু দুটি কাজের নাম নেয়, আর তাফসীরকারেরা বেশি সময় দেন দ্বিতীয়টির পেছনে। পরের আয়াত, ১০৪:৩, দুই কাজের নিচে লুকানো বিশ্বাসটা সামনে আনে: তার ধারণা, সম্পদ তাকে চিরস্থায়ী করে দিয়েছে। ১০৪:৪ আয়াত সেই ধারণার জবাব দেয় কাল্লা বলে। এ আয়াত দেখায় হাতের কাজ, পরেরটা দেখায় সেই কাজের পেছনের চিন্তা।"
          }
        ]
      },
      {
        "h": {
          "en": "Jama'a, Light or Doubled",
          "bn": "জামাআ: হালকা না তাশদীদে"
        },
        "p": [
          {
            "en": "The first verb was read in two ways. At-Tabari reports that Abu Ja'far among the readers of Madinah, and most of the readers of Kufa apart from 'Asim, read jamma'a, with the mim doubled. Most readers of Madinah and the Hijaz other than Abu Ja'far, most of the readers of Basra and, from Kufa, 'Asim read it light, jama'a. He judges both correct: they are two known readings of the cities, close in meaning, and whichever a reciter follows, he is right.",
            "bn": "প্রথম ক্রিয়াটি দুইভাবে পড়া হয়েছে। তাবারী জানান, মদীনার কারীদের মধ্যে আবু জাফর আর আসিম ছাড়া কুফার অধিকাংশ কারী পড়েছেন জাম্মাআ, মীমে তাশদীদ দিয়ে। অন্যদিকে আবু জাফর ছাড়া মদীনা ও হিজাযের অধিকাংশ কারী, বসরার অধিকাংশ কারী, আর কুফা থেকে আসিম পড়েছেন হালকা করে, জামাআ। তাবারীর রায়: দুটিই সঠিক। দুটিই শহরগুলোর পরিচিত কিরাআত, অর্থেও কাছাকাছি। যে যেটা পড়ুক, ঠিকই পড়েছে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi give their own lists. Al-Qurtubi calls the light jama'a the reading of the main body of readers, and names Ibn 'Amir, Hamza and al-Kisa'i for the doubled form, read for multiplying, that is, for doing the thing many times over. He adds that Abu 'Ubayd chose the doubled form because of wa-'addadahu beside it. Al-Baghawi names Abu Ja'far, Ibn 'Amir, Hamza and al-Kisa'i for the doubled reading, also for multiplying, and the others for the light form.",
            "bn": "কুরতুবী আর বাগাভী নিজেদের তালিকা দেন। কুরতুবীর মতে হালকা জামাআ হলো অধিকাংশ কারীর কিরাআত। তাশদীদওয়ালা রূপের জন্য তিনি নাম নেন ইবন আমির, হামযা ও কিসাঈর। এ রূপের উদ্দেশ্য আধিক্য বোঝানো, মানে কাজটা বারবার, অনেক বেশি করে করা। তিনি আরও জানান, আবু উবাইদ তাশদীদের রূপটাই বেছে নিয়েছিলেন, কারণ পাশেই আছে ওয়া আদ্দাদাহ। বাগাভী তাশদীদের কিরাআতে নাম নেন আবু জাফর, ইবন আমির, হামযা ও কিসাঈর, উদ্দেশ্য সেই আধিক্য। বাকিরা পড়েছেন হালকা করে।"
          },
          {
            "en": "The second verb has no such pair. At-Tabari says all the readers agree on the doubled dal of 'addadahu. Some early figures, he notes, were reported by a chain he calls unestablished to have read wa-'adadahu, light: he gathered wealth and gathered his clan and number. He will not allow it, since it departs from the reading of the cities. Al-Qurtubi names al-Hasan, Nasr ibn 'Asim and Abu l-'Aliya for it, calls it far-fetched because the mushaf writes two dals, and records al-Mahdawi's view that the light form is a noun joined to wealth.",
            "bn": "দ্বিতীয় ক্রিয়ার এমন জোড়া কিরাআত নেই। তাবারী বলেন, আদ্দাদাহুর দালে তাশদীদের ব্যাপারে সব কারী একমত। তবে কয়েকজন পূর্বসূরি থেকে এমন এক সনদে, যাকে তিনি অপ্রমাণিত বলেন, বর্ণিত আছে যে তাঁরা হালকা করে পড়েছেন ওয়া আদাদাহ। তখন মানে দাঁড়ায়: সে সম্পদ জমিয়েছে, আর জমিয়েছে নিজের গোষ্ঠী ও লোকবল। তাবারী এ পাঠ অনুমোদন করেন না, কারণ তা শহরগুলোর কিরাআতের বিপরীত। কুরতুবী এ পাঠের জন্য হাসান, নাসর ইবন আসিম ও আবুল আলিয়ার নাম নেন। মুসহাফে দুটি দাল লেখা আছে বলে তিনি একে দূরবর্তী বলেন। মাহদাভীর মতও তিনি উল্লেখ করেন: হালকা রূপটি একটি বিশেষ্য, যা সম্পদের সঙ্গে যুক্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Tallied, Readied or Paraded",
          "bn": "গোনা, তৈরি রাখা, না জাহির করা"
        },
        "p": [
          {
            "en": "What, then, does 'addadahu mean? The plainest answer is that he counted it. At-Tabari glosses it as he reckoned up its number, ahsa 'adadahu, and al-Baghawi's first word on it is ahsahu, he tallied it. Al-Qurtubi gives the same sense under as-Suddi's name. On this reading the man is not only a collector but a counter. The sum is something he keeps track of, and the verse places that keeping track right beside the gathering.",
            "bn": "তাহলে আদ্দাদাহুর মানে কী? সবচেয়ে সোজা উত্তর: সে তা গুনেছে। তাবারী এর ব্যাখ্যা করেন আহসা আদাদাহ বলে, মানে সে এর সংখ্যা হিসাব করে রেখেছে। বাগাভীর প্রথম কথাও আহসাহ, সে এর হিসাব রেখেছে। কুরতুবী একই অর্থ আনেন সুদ্দীর নামে। এ ব্যাখ্যায় লোকটি শুধু জমা করে না, গোনেও। কত আছে, সে খবর সে সব সময় রাখে। আর আয়াত এই হিসাব রাখাকে বসিয়েছে জমা করার ঠিক পাশে।"
          },
          {
            "en": "Al-Qurtubi's first gloss, however, is different. He reads 'addadahu as a'addahu, he prepared it, and inserts the word za'ama, as he claimed: prepared it for the blows of fortune. He compares the pair karrama and akrama, two forms with one meaning. Ad-Dahhak, in al-Qurtubi's report, takes the preparing another way: he readied his wealth for those of his children who would inherit it. And under it was said, al-Qurtubi records a further sense: he boasted of its number and its abundance.",
            "bn": "তবে কুরতুবীর প্রথম ব্যাখ্যা অন্যরকম। তিনি আদ্দাদাহকে পড়েন আআদ্দাহ অর্থে, অর্থাৎ সে তা তৈরি করে রেখেছে। সঙ্গে জুড়ে দেন যাআমা শব্দটি, মানে তার দাবি অনুযায়ী: যুগের বিপদ-আপদের জন্য সে তা প্রস্তুত রেখেছে। তুলনা দেন কাররামা আর আকরামার সঙ্গে, যেখানে দুই রূপের অর্থ একই। কুরতুবীর বর্ণনায় দাহহাক এই প্রস্তুত রাখার অন্য অর্থ করেন: সে তার সম্পদ রেখে দিয়েছে সন্তানদের মধ্যে যারা ওয়ারিশ হবে তাদের জন্য। আর 'বলা হয়' দিয়ে কুরতুবী আরেকটি অর্থ আনেন: সে এর সংখ্যা আর প্রাচুর্য নিয়ে বড়াই করেছে।"
          },
          {
            "en": "Al-Baghawi brings Muqatil: he set it aside, stored it and made it a provision, 'atad, for himself. He adds a usage, that one says a'dadtu a thing and 'addadtuhu when one holds it back. These are different pictures: a man with his tally, a man laying in against hardship, a father thinking of his heirs, a man parading his numbers. The commentaries set them side by side, and this reflection leaves the choice among them open. Most of them share one thing: wealth kept rather than spent.",
            "bn": "বাগাভী আনেন মুকাতিলের ব্যাখ্যা: সে তা আলাদা করে রেখেছে, জমিয়ে রেখেছে, নিজের জন্য সম্বল বা আতাদ বানিয়েছে। সঙ্গে একটি ভাষারীতিও জানান: কোনো জিনিস ধরে রাখলে বলা হয় আ'দাদতুহু, আবার আদ্দাদতুহুও বলা হয়। ছবিগুলো আলাদা। কেউ হিসাবের খাতা নিয়ে বসে আছে, কেউ কঠিন দিনের জন্য সঞ্চয় করছে, কেউ ওয়ারিশদের কথা ভাবছে, কেউ নিজের অঙ্ক দেখিয়ে বেড়াচ্ছে। তাফসীরগুলো এগুলো পাশাপাশি রাখে। এ লেখাও কোনো একটিকে বেছে নেয় না। তবে বেশিরভাগ ছবিতে একটা মিল আছে: সম্পদ খরচ হয় না, আটকে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Blame Lands",
          "bn": "দোষটা কোথায় গিয়ে পড়ে"
        },
        "p": [
          {
            "en": "None of these pictures is a crime by itself, and the commentators say where the fault lies. At-Tabari's gloss does not stop at counting. He gathered wealth and reckoned its number, he writes, and did not spend it in the way of Allah, and did not render Allah's due in it, but gathered it, stored it away and kept it. The blame in his reading is a list of things left undone. The fault is not that money arrived, but that none of it left by the doors where it was owed.",
            "bn": "এই ছবিগুলোর কোনোটাই নিজে নিজে অপরাধ নয়। দোষটা কোথায়, তাফসীরকারেরা তা বলে দেন। তাবারীর ব্যাখ্যা গোনাতে গিয়ে থামে না। তিনি লেখেন: সে সম্পদ জমিয়েছে, তার সংখ্যা হিসাব করেছে, কিন্তু আল্লাহর পথে খরচ করেনি, তাতে আল্লাহর যে হক ছিল তা আদায় করেনি। বরং জমিয়েছে, আগলে রেখেছে, পাহারা দিয়েছে। তাবারীর পাঠে দোষ মানে না-করা কাজের একটা তালিকা। টাকা হাতে এসেছে, সেটা দোষ নয়। দোষ হলো, যেখানে যেখানে পাওনা ছিল, সে পথে এক পয়সাও বের হয়নি।"
          },
          {
            "en": "Al-Qurtubi puts it in one sentence: what is intended is blame for holding wealth back from the path of obedience. He supports it with two other descriptions in the Qur'an, manna'in lil-khayr, a hinderer of good, at 50:25, and wa-jama'a fa-aw'a, and gathered and hoarded, at 70:18. Both join gathering to holding back. The second is also the verse that Ibn Kathir sets beside this one, as the reflection on 104:1 already notes.",
            "bn": "কুরতুবী কথাটা একটি বাক্যে বলেন: উদ্দেশ্য হলো আনুগত্যের পথ থেকে সম্পদ আটকে রাখার নিন্দা। এর সমর্থনে তিনি কুরআনের আরও দুটি বর্ণনা আনেন। ৫০:২৫ আয়াতে মান্নাইল লিল খাইর, ভালো কাজে বাধাদানকারী। আর ৭০:১৮ আয়াতে ওয়া জামাআ ফাআওআ, জমা করেছে, তারপর আগলে রেখেছে। দুটিতেই জমানোর সঙ্গে জুড়ে আছে আটকে রাখা। দ্বিতীয় আয়াতটি ইবন কাসীরও এ আয়াতের পাশে রেখেছেন, ১০৪:১ আয়াতের আলোচনায় সে কথা আগেই এসেছে।"
          },
          {
            "en": "As-Sa'di and the Muyassar describe the inner side. For as-Sa'di this man has no concern besides gathering wealth, counting it and delighting in it, and no wish to spend it on the ways of good, on ties of kinship and the like. The Muyassar is shorter still: the man whose concern was gathering wealth and counting it. Ma'arif al-Qur'an's caution that owning wealth is not itself the sin is taken up in the reflection on 104:4.",
            "bn": "সা'দী আর মুয়াসসার দেখান ভেতরের দিকটা। সা'দীর ভাষায়, সম্পদ জমানো, গোনা আর তা নিয়ে খুশি থাকা ছাড়া এ লোকের আর কোনো চিন্তা নেই। ভালো কাজের পথে, আত্মীয়তার বন্ধন রক্ষায় বা এ রকম কোনো খাতে খরচ করার কোনো আগ্রহও তার নেই। মুয়াসসার আরও সংক্ষেপে বলে: যার চিন্তা ছিল সম্পদ জমানো আর গোনা। সম্পদের মালিক হওয়াটাই গুনাহ নয়, মাআরিফুল কুরআনের এই সতর্কবাণী নিয়ে কথা হয়েছে ১০৪:৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Concern That Fills the Day",
          "bn": "যে চিন্তায় দিন ভরে থাকে"
        },
        "p": [
          {
            "en": "Two of these commentaries reach for the same word, hamm: concern, preoccupation, what a person's mind is set on. That moves the verse from the purse to the heart. A man can hold great wealth with a light grip, and a man can hold very little with a grip that never loosens. On as-Sa'di's reading, what marks this man is that gathering and counting are his whole concern, so that no room is left for any wish to spend.",
            "bn": "এর মধ্যে দুটি তাফসীর একই শব্দ ব্যবহার করে: হাম্ম। মানে চিন্তা, ধ্যান, মন যেদিকে লেগে থাকে। এতে আয়াতের নজর থলে থেকে সরে আসে অন্তরের দিকে। অনেক সম্পদও হালকা হাতে ধরা যায়। আবার সামান্য জিনিসও এমনভাবে আঁকড়ে রাখা যায় যে মুঠো কখনো আলগা হয় না। সা'দীর ব্যাখ্যায় এ লোকের পরিচয় হলো, জমানো আর গোনাই তার সব চিন্তা। খরচ করার ইচ্ছার জন্য সেখানে আর কোনো জায়গা নেই।"
          },
          {
            "en": "Readers sometimes take the verse to mean counting over and over, but the Arabic itself should be the measure. The doubling that the commentators explain as multiplying belongs to the first verb, jamma'a, in the reading of those who double it. For 'addadahu, the doubled dal is agreed by all the readers, as at-Tabari says, and its sense is what was set out above: counted, readied or held back.",
            "bn": "আয়াতটিকে অনেকে বারবার গোনার অর্থে বোঝেন। তবে মাপকাঠি হওয়া উচিত আরবি শব্দ নিজেই। তাফসীরকারেরা যে তাশদীদকে আধিক্যের অর্থে ব্যাখ্যা করেছেন, তা প্রথম ক্রিয়ার, যাঁরা জাম্মাআ পড়েন তাঁদের কিরাআতে। আর আদ্দাদাহুর দালে তাশদীদ নিয়ে সব কারী একমত, তাবারী যেমন বলেন। এর অর্থ সেটাই, যা ওপরে এসেছে: গোনা, তৈরি রাখা বা ধরে রাখা।"
          },
          {
            "en": "This makes the verse a mirror more than a ledger. It never asks how much I have. It asks what my attention keeps returning to. A balance checked on a phone, a column of savings, a mental tally of what others owe me: none of these is forbidden. The verse asks what else, besides the sum, has a claim on my concern, and whether Allah's due and my kin are among those claims.",
            "bn": "ফলে আয়াতটা হিসাবের খাতার চেয়ে বেশি একটা আয়না। আমার কত আছে, সে প্রশ্ন আয়াত কখনো করে না। প্রশ্ন হলো, আমার মন বারবার কোথায় ফিরে যায়। মোবাইলে ব্যালান্স দেখা, সঞ্চয়ের হিসাব রাখা, কার কাছে কত পাওনা তা মনে মনে গুনে রাখা, এর কোনোটাই নিষেধ নয়। আয়াত জানতে চায়, অঙ্কটা ছাড়া আর কী কী আমার চিন্তার ওপর দাবি রাখে। আর সেই দাবিগুলোর মধ্যে আল্লাহর হক আর আত্মীয়ের হক আছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mocker and Hoarder, One Man",
          "bn": "নিন্দুক আর কৃপণ একই মানুষ"
        },
        "p": [
          {
            "en": "The verse is tied to 104:1 by alladhi, and as-Sa'di treats what follows as part of the scorner's own description. The Qur'an does not say here why the two traits belong together, and no commentary fetched for this verse explains the link. What can be said is what the text does: it sets a tongue that belittles people beside hands that gather and count, and puts both under one woe.",
            "bn": "আল্লাযী শব্দটি এ আয়াতকে ১০৪:১-এর সঙ্গে বেঁধে দিয়েছে, আর সা'দী পরের কথাগুলোকে ওই নিন্দুকেরই বর্ণনা ধরে নেন। দুটি স্বভাব কেন একসঙ্গে এল, কুরআন এখানে তা বলে না। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, সেগুলোও এই যোগসূত্র ব্যাখ্যা করে না। যা বলা যায় তা শুধু এটুকু: মানুষকে ছোট করা জিহ্বা আর সম্পদ জমানো ও গোনার হাত, আয়াত দুটিকে পাশাপাশি রাখে এবং একই দুর্ভোগের নিচে আনে।"
          },
          {
            "en": "A reader may still notice how easily the two sit together. Contempt measures people and finds them small; counting measures possessions and finds them large. The verse after this one, 104:3, names the hope underneath, that wealth will keep its owner forever. This is a reflection on the order of the verses, not a reading that any commentator cited here gives, and it should be held as such.",
            "bn": "তবু পাঠকের চোখে পড়তে পারে, দুটি স্বভাব কত সহজে একসঙ্গে থাকে। অবজ্ঞা মানুষকে মাপে আর ছোট দেখে। গোনা সম্পদকে মাপে আর বড় দেখে। পরের আয়াত, ১০৪:৩, নিচের আশাটা খুলে বলে: সম্পদ তার মালিককে চিরকাল টিকিয়ে রাখবে। এটি আয়াতগুলোর বিন্যাস নিয়ে একটা চিন্তা মাত্র। এখানে যে তাফসীরকারদের কথা এসেছে, তাঁদের কেউ এ ব্যাখ্যা দেননি। তাই একে সেভাবেই ধরতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports, Names and Limits",
          "bn": "বর্ণনা, নাম আর সীমারেখা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it, or gives an occasion of revelation for it, and this reflection quotes none. Ibn Kathir's comment on the verse does carry a saying of Muhammad ibn Ka'b about how such wealth fills a man's day, and that saying is set out in the reflection on 104:1. The fire that answers this man is described from 104:4 to 104:8, where it is called the fire of Allah, kindled.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, নাজিলের কোনো প্রেক্ষাপটও দেয়নি। এ লেখাতেও তাই কোনো হাদীস উদ্ধৃত হয়নি। ইবন কাসীরের ব্যাখ্যায় মুহাম্মাদ ইবন কা'বের একটি উক্তি আছে, এমন সম্পদ কীভাবে মানুষের দিন দখল করে রাখে তা নিয়ে। সে উক্তি এসেছে ১০৪:১ আয়াতের আলোচনায়। এ লোকের জবাবে যে আগুন, তার বর্ণনা ১০৪:৪ থেকে ১০৪:৮ পর্যন্ত। সেখানে একে বলা হয়েছে আল্লাহর প্রজ্বলিত আগুন।"
          },
          {
            "en": "The verse describes the scorner and hoarder of 104:1 to 104:3, a type the Qur'an condemns, and the reports gathered under 104:1 name particular men. It licenses nothing against any living person or community: not against the wealthy as a class, not against a neighbour or relative whose spending you dislike, and not against anyone whose accounts you cannot see. Its question is addressed to the reader, about the reader's own hands.",
            "bn": "আয়াতটি বর্ণনা করে ১০৪:১ থেকে ১০৪:৩ পর্যন্ত বর্ণিত সেই নিন্দুক ও সম্পদ আগলে রাখা লোকের কথা, যার ধরনকে কুরআন নিন্দা করেছে। ১০৪:১ আয়াতের আলোচনায় যে বর্ণনাগুলো এসেছে, সেগুলোতে কয়েকজন নির্দিষ্ট লোকের নামও আছে। কিন্তু জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। ধনীদের গোটা শ্রেণির বিরুদ্ধে নয়। যে প্রতিবেশী বা আত্মীয়ের খরচের ধরন আপনার পছন্দ নয়, তার বিরুদ্ধেও নয়। যার হিসাব আপনি দেখতে পান না, তার বিরুদ্ধে তো নয়ই। আয়াতের প্রশ্ন পাঠকের কাছে, পাঠকের নিজের হাত নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting With an Open Hand",
          "bn": "খোলা হাতে হিসাব রাখা"
        },
        "p": [
          {
            "en": "The commentators' own words give the practical turn. At-Tabari names the way of Allah and Allah's due in wealth; as-Sa'di names the ways of good and the ties of kinship. These are the doors the man in this verse kept shut. A reader who counts his money, as most people must, can let each count end with a second question: of this, what is due, and to whom? The tally the verse blames then becomes a reckoning of a different kind.",
            "bn": "কাজের কথাটা তাফসীরকারদের নিজেদের শব্দেই আছে। তাবারী নাম নেন আল্লাহর পথ আর সম্পদে আল্লাহর হকের। সা'দী নাম নেন ভালো কাজের পথ আর আত্মীয়তার বন্ধনের। এই দরজাগুলোই আয়াতের লোকটি বন্ধ রেখেছিল। হিসাব তো প্রায় সবাইকেই রাখতে হয়। শুধু প্রতিবার গোনার শেষে আরেকটা প্রশ্ন জুড়ে দিন: এর মধ্যে কতটা পাওনা, আর কার পাওনা? তখন যে গোনার নিন্দা আয়াত করছে, সেটাই অন্য রকম এক হিসাবে বদলে যায়।"
          },
          {
            "en": "Al-Qurtubi's gloss of 'addadahu as preparing for the blows of fortune is worth keeping in view, because it is the most sympathetic of the pictures, and even there he writes za'ama, as he claimed. Saving against hardship is a human instinct. The man of this verse let it become his whole concern, and the next verse shows where that leads: to a belief that the sum has made him everlasting. Kalla, in 104:4, answers that belief.",
            "bn": "কুরতুবী আদ্দাদাহুর যে ব্যাখ্যা দেন, যুগের বিপদ-আপদের জন্য তৈরি রাখা, সেটা মনে রাখার মতো। ছবিগুলোর মধ্যে এটাই সবচেয়ে সহানুভূতির। তবু সেখানেও তিনি লিখেছেন যাআমা, তার দাবি অনুযায়ী। কঠিন দিনের জন্য কিছু রেখে দেওয়া মানুষের স্বভাবেরই অংশ। কিন্তু এ আয়াতের লোকটি সেটাকেই তার সব চিন্তা বানিয়ে ফেলেছিল। পরের আয়াত দেখায় তার পরিণতি: সে বিশ্বাস করে বসে, অঙ্কটাই তাকে চিরস্থায়ী করে দিয়েছে। ১০৪:৪ আয়াতের কাল্লা সেই বিশ্বাসেরই জবাব।"
          }
        ]
      }
    ]
  },
  "104:4": {
    "sections": [
      {
        "h": {
          "en": "A Sum Answered in One Word",
          "bn": "এক শব্দে হিসাবের জবাব"
        },
        "p": [
          {
            "en": "Kalla, la-yunbadhanna fi al-hutamah: no! He will surely be flung into al-Hutamah. Four Arabic words, and the first of them is a reply. The verses before it have drawn a man in two strokes. In 104:2 he gathered wealth and counted it; in 104:3 he supposes that his wealth has made him everlasting. Those two verses have their own reading and are only pointed to here. What matters for this verse is that 104:3 ends on a thought inside the man's head, and 104:4 begins by contradicting it.",
            "bn": "কাল্লা, লাইউনবাযান্না ফিল হুতামাহ: কক্ষনো না! তাকে অবশ্যই নিক্ষেপ করা হবে আল-হুতামায়। আরবিতে চারটি শব্দ, আর প্রথম শব্দটিই একটি জবাব। আগের আয়াত দুটি এক লোকের ছবি এঁকেছে দুই টানে। ১০৪:২ আয়াতে সে সম্পদ জমিয়েছে আর গুনেছে। ১০৪:৩ আয়াতে সে মনে করে, তার সম্পদ তাকে চিরস্থায়ী করে দিয়েছে। ওই দুই আয়াতের নিজস্ব আলোচনা আছে, এখানে শুধু সেদিকে ইশারা। এ আয়াতের জন্য জরুরি কথা হলো, ১০৪:৩ শেষ হয় লোকটির মনের ভেতরের একটি ধারণায়, আর ১০৪:৪ শুরু হয় সেই ধারণাকে নাকচ করে।"
          },
          {
            "en": "So the verse moves in two steps. The first answers a supposition: the man reckoned, and the reckoning is wrong. The second says what will happen instead, and it reverses the picture of the verses before. He was the gatherer, who held things together and counted them; now he is thrown. The commentators follow both steps, the denial and the throwing, and this article follows them.",
            "bn": "ফলে আয়াতটি এগোয় দুই ধাপে। প্রথম ধাপ একটি ধারণার জবাব: লোকটি হিসাব কষেছিল, আর সে হিসাব ভুল। দ্বিতীয় ধাপ বলে, তার বদলে কী ঘটবে, আর সেখানে আগের আয়াতগুলোর ছবি উল্টে যায়। সে ছিল জমাকারী, যে জিনিস আঁকড়ে রাখত আর গুনত। এখন তাকেই ছুড়ে ফেলা হচ্ছে। তাফসীরকারেরা দুটো ধাপেরই ব্যাখ্যা দেন, নাকচেরও, নিক্ষেপেরও। এ প্রবন্ধ তাঁদের পথ ধরেই এগোবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Kalla Denies",
          "bn": "কাল্লা যা নাকচ করে"
        },
        "p": [
          {
            "en": "The commentators agree on what kalla is answering. At-Tabari: ma dhalika kama zanna, it is not as he supposed; his wealth is not making him everlasting. The Muyassar uses nearly the same words, the matter is not as he supposed. Al-Baghawi calls the word a rebuttal of him, that his wealth will not make him last forever. Al-Qurtubi calls it a rebuttal of what the disbeliever imagined, and spells it out: he will not be made to last, and no wealth will remain to him. He adds that kalla has already been discussed in full earlier in his commentary.",
            "bn": "কাল্লা কিসের জবাব, এ নিয়ে তাফসীরকারেরা একমত। তাবারী বলেন, মা যালিকা কামা যান্না: ব্যাপারটা সে যেমন ভেবেছে তেমন নয়, তার সম্পদ তাকে চিরস্থায়ী করছে না। মুয়াসসার প্রায় একই কথা বলে: ব্যাপারটা সে যা ভেবেছে তা নয়। বাগাভী শব্দটিকে বলেন লোকটির কথার খণ্ডন, তার সম্পদ তাকে চিরকাল টিকিয়ে রাখবে না। কুরতুবী একে বলেন কাফিরের কল্পনার খণ্ডন, আর খুলে বলেন: সে চিরকাল থাকবে না, তার সম্পদও তার কাছে টিকবে না। তিনি এটাও জানান যে কাল্লা নিয়ে পূর্ণ আলোচনা তাঁর তাফসীরে আগেই এসে গেছে।"
          },
          {
            "en": "Al-Qurtubi then relays a sharper line from Umar ibn Abd Allah, the freedman of Ghufra: when you hear Allah, Mighty and Majestic, say kalla, He is saying, you lied. Set beside the verse, that gloss has a particular edge. The man of 104:3 told no lie to anyone else; what he held was a belief about himself. On this reading the word treats that private belief as a falsehood all the same. A person can deceive himself as surely as he deceives others, and the word kalla answers both kinds alike.",
            "bn": "এরপর কুরতুবী গুফরার মুক্ত দাস উমর ইবন আবদুল্লাহর আরও তীক্ষ্ণ একটি কথা জানান: যখন শুনবে মহিমান্বিত আল্লাহ কাল্লা বলছেন, বুঝবে তিনি বলছেন, তুমি মিথ্যা বলেছ। আয়াতের পাশে রাখলে এ ব্যাখ্যার একটা আলাদা ধার আছে। ১০৪:৩ আয়াতের লোকটি অন্য কাউকে মিথ্যা বলেনি। তার কাছে ছিল নিজের সম্পর্কে একটা বিশ্বাস। এ ব্যাখ্যায় সেই গোপন বিশ্বাসকেও মিথ্যাই ধরা হয়। মানুষ অন্যকে যেমন ঠকায়, নিজেকেও তেমনি ঠকাতে পারে। কাল্লা দুটোরই জবাব দেয়।"
          },
          {
            "en": "At-Tabari carries the answer past the denial. After saying the man's wealth will not keep him, he writes that Allah then informed that he is perishing and will be punished for his deeds and his acts of disobedience which he used to commit in this world. In at-Tabari's reading the punishment is tied to what the man did, not to the fact that he owned something, a theme a later section returns to.",
            "bn": "তাবারী জবাবটাকে নাকচের চেয়ে আরও এগিয়ে নেন। লোকটির সম্পদ তাকে টিকিয়ে রাখবে না, এ কথা বলার পর তিনি লেখেন: তারপর আল্লাহ জানালেন, সে ধ্বংস হবে আর শাস্তি পাবে তার সেই কাজ ও নাফরমানির জন্য, যা সে দুনিয়ায় করত। তাবারীর পাঠে শাস্তি বাঁধা লোকটির কাজের সঙ্গে, তার কিছু একটার মালিক হওয়ার সঙ্গে নয়। সামনের এক অংশে এ কথায় আবার ফেরা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Flung, Cast and Thrown",
          "bn": "ছুড়ে ফেলা, নিক্ষেপ করা"
        },
        "p": [
          {
            "en": "The verb is la-yunbadhanna, from nabdh, and the commentators gloss it with a cluster of words for throwing. As-Sa'di and al-Baghawi both give la-yutrahanna, he will surely be flung down; the Muyassar uses the same verb. Al-Qurtubi pairs it with a second, la-yutrahanna wa-la-yulqayanna, flung and cast. The Arabic Ibn Kathir gives la-yulqayanna, he will surely be cast. At-Tabari chooses la-yuqdhafanna, he will surely be hurled, and fixes the time: yawm al-qiyamah, on the Day of Resurrection. None of them softens the verb into something gentler.",
            "bn": "ক্রিয়াটি লাইউনবাযান্না, এসেছে নাবয থেকে। তাফসীরকারেরা এর ব্যাখ্যা দেন ছুড়ে ফেলার কয়েকটি শব্দ দিয়ে। সা'দী ও বাগাভী দুজনেই বলেন লাইউতরাহান্না, তাকে অবশ্যই ছুড়ে ফেলা হবে। মুয়াসসারও একই ক্রিয়া ব্যবহার করে। কুরতুবী এর সঙ্গে আরেকটি জোড়েন: লাইউতরাহান্না ওয়া লাইউলকায়ান্না, ছুড়ে ফেলা হবে, নিক্ষেপ করা হবে। ইবন কাসীরের আরবি তাফসীরে আছে লাইউলকায়ান্না, তাকে অবশ্যই নিক্ষেপ করা হবে। তাবারী বেছে নেন লাইউকযাফান্না, তাকে অবশ্যই ছুড়ে মারা হবে, আর সময়টাও বেঁধে দেন: ইয়াওমাল কিয়ামাহ, কিয়ামতের দিন। কেউই ক্রিয়াটিকে নরম করে অন্য কিছু বানান না।"
          },
          {
            "en": "The force of the verb comes from two features. It opens with la- and closes with the doubled nun, the Arabic way of saying surely, and the commentators keep that emphasis in every gloss. And it is passive: the man does not walk in, he is thrown, and the verse does not stop to name who throws him. Read after 104:2, the contrast is plain. The man whose life was spent gathering things in is now himself something cast out. The verb that ends his story is the opposite of the verb that described it.",
            "bn": "ক্রিয়াটির জোর আসে দুটি বৈশিষ্ট্য থেকে। শুরুতে লা-, শেষে দ্বিত্ব নূন, আরবিতে 'অবশ্যই' বলার ধরন, আর তাফসীরকারেরা প্রতিটি ব্যাখ্যায় সেই জোর ধরে রাখেন। আর ক্রিয়াটি কর্মবাচ্য: লোকটি নিজে হেঁটে ঢোকে না, তাকে ছুড়ে ফেলা হয়। কে ছুড়ে ফেলে, আয়াত তা থেমে বলে না। ১০৪:২ আয়াতের পরে পড়লে বৈপরীত্যটা চোখে পড়ে। যার জীবন কেটেছে জিনিস কুড়িয়ে জমা করতে, এখন সে নিজেই ছুড়ে ফেলা জিনিস। যে ক্রিয়ায় তার গল্প শেষ হয়, তা ঠিক সেই ক্রিয়ার উল্টো, যা দিয়ে তার গল্প বলা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Ways the Verb Was Read",
          "bn": "ক্রিয়াটির অন্য পাঠগুলো"
        },
        "p": [
          {
            "en": "The recited text, the one in the mushaf and in the translations above, is la-yunbadhanna, singular: he will be thrown. Two commentators record other forms reported from early figures. At-Tabari, introducing it with dhukira, it is mentioned, says al-Hasan al-Basri used to read la-yunbadhanni, in the dual: he will be thrown, together with his wealth. At-Tabari explains the dual himself: this humazah lumazah and his wealth, so he made it two. Al-Qurtubi gives the same dual reading from a longer list: al-Hasan, Muhammad ibn Ka'b, Nasr ibn Asim, Mujahid, Humayd and Ibn Muhaysin.",
            "bn": "তিলাওয়াতের পাঠ, যা মুসহাফে আছে আর উপরের অনুবাদগুলোতে এসেছে, তা হলো লাইউনবাযান্না, একবচন: তাকে নিক্ষেপ করা হবে। দুজন তাফসীরকার প্রথম যুগের কয়েকজনের নামে বর্ণিত অন্য কয়েকটি রূপ লিখে রেখেছেন। তাবারী 'যুকিরা', অর্থাৎ 'উল্লেখ আছে', বলে জানান যে হাসান বসরী পড়তেন লাইউনবাযান্নি, দ্বিবচনে: তাকে আর তার সম্পদকে একসঙ্গে নিক্ষেপ করা হবে। দ্বিবচনের ব্যাখ্যাও তাবারী নিজেই দেন: এই খোঁটাদাতা নিন্দুক আর তার সম্পদ, তাই দুজন ধরা হয়েছে। কুরতুবী একই দ্বিবচন পাঠ আনেন আরও লম্বা তালিকা থেকে: হাসান, মুহাম্মাদ ইবন কা'ব, নাসর ইবন আসিম, মুজাহিদ, হুমাইদ ও ইবন মুহাইসিন।"
          },
          {
            "en": "Al-Qurtubi then lists three further forms, all from al-Hasan. One, which he explains as meaning his wealth, makes the wealth the object of the throwing. Another, la-nanbudhannahu, with the first-person nun, has Allah speaking of Himself: We will surely fling him, meaning the owner of the wealth. A third, la-yunbadhunna, with a damma on the dhal, is plural, and al-Qurtubi says it takes in the humazah, the lumazah, the wealth and the one who gathered it. He records the forms and their sense, and chooses none of them.",
            "bn": "এরপর কুরতুবী আরও তিনটি রূপ জানান, সবগুলোই হাসানের নামে। একটির অর্থ তিনি বলেন 'তার সম্পদ', অর্থাৎ নিক্ষেপের বস্তু হয়ে যায় সম্পদ। আরেকটি লানাম্বুযান্নাহু, শুরুতে নূন দিয়ে, যেখানে আল্লাহ নিজের কথা বলছেন: আমি অবশ্যই তাকে ছুড়ে ফেলব, অর্থাৎ সম্পদের মালিককে। তৃতীয়টি লাইউনবাযুন্না, যালে পেশ দিয়ে, বহুবচন। কুরতুবীর কথায় এতে খোঁটাদাতা, নিন্দুক, সম্পদ আর সম্পদের জমাকারী, সবাই এসে যায়। রূপগুলো আর তাদের অর্থ তিনি লিখে রাখেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "These are reports of how individuals read, carried by the commentators; none is the text recited today, and this article settles nothing between them. The dual and the plural both put the wealth into the fire beside its owner, so that what he trusted to keep him goes down with him. That picture belongs to these reported readings, not to the recited verse, which speaks of the man alone.",
            "bn": "এগুলো কয়েকজন ব্যক্তির পাঠের বর্ণনা, তাফসীরকারেরা যা বহন করে এনেছেন। আজ যা তিলাওয়াত হয়, এর কোনোটিই তা নয়, আর এ প্রবন্ধ এগুলোর মধ্যে কোনো মীমাংসা করে না। দ্বিবচন আর বহুবচন দুটোতেই সম্পদকে তার মালিকের পাশাপাশি আগুনে ফেলা হয়। ফলে টিকে থাকার জন্য যার উপর সে ভরসা করত, তা-ও তার সঙ্গে ডোবে। তবে এ ছবি বর্ণিত এই পাঠগুলোর। তিলাওয়াতের আয়াত কেবল লোকটির কথাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Among the Fire's Names",
          "bn": "আগুনের বহু নামের এক নাম"
        },
        "p": [
          {
            "en": "The reflection on 104:1 has already given Ibn Kathir's line on the name, so here the other commentators speak. At-Tabari calls al-Hutamah one of the names of the Fire, as it is also called Jahannam, Saqar and Laza; al-Baghawi lists it the same way beside Saqar and Laza. At-Tabari then offers the reason with a careful wa-ahsibuha, and I reckon: it was named so for crushing everything cast into it, just as a man who eats greedily is called a hutamah. The word that names the fire was already in use for a glutton.",
            "bn": "নামটি নিয়ে ইবন কাসীরের কথা ১০৪:১ আয়াতের আলোচনায় এসে গেছে, তাই এখানে অন্য তাফসীরকারদের কথা। তাবারী বলেন, আল-হুতামা আগুনের নামগুলোর একটি, যেমন তাকে জাহান্নাম, সাকার ও লাযা বলা হয়। বাগাভীও একইভাবে সাকার ও লাযার পাশে একে রাখেন। তারপর তাবারী সতর্ক শব্দে কারণ বলেন, ওয়া আহসিবুহা, আমার ধারণা: যা কিছু এতে ফেলা হয়, সব চূর্ণ করে বলেই এ নাম, যেমন খুব বেশি খায় এমন লোককে বলা হয় হুতামা। যে শব্দে আগুনের নাম, সে শব্দ পেটুক লোকের জন্য আগে থেকেই চালু ছিল।"
          },
          {
            "en": "The others describe the breaking in their own words. Al-Baghawi says it was named Hutamah because it crushes the bones and smashes them. The Muyassar glosses the whole phrase as the fire that shatters everything thrown into it. Al-Qurtubi calls it nar Allah, the Fire of Allah, named for breaking, crushing and shattering whatever is cast in, and he cites a rajaz line for the verb: we crushed Mus'ab with the rod, the day we broke his nose to make him angry. In ordinary speech, hatama is what a rod does to a nose.",
            "bn": "ভাঙার কথাটা অন্যরা বলেন নিজের নিজের ভাষায়। বাগাভী বলেন, এর নাম হুতামা কারণ তা হাড় চূর্ণ করে, ভেঙে ফেলে। মুয়াসসার পুরো কথাটির ব্যাখ্যা দেয় এভাবে: সেই আগুন, যাতে যা ফেলা হয় সব গুঁড়িয়ে দেয়। কুরতুবী একে বলেন নারুল্লাহ, আল্লাহর আগুন, যার নাম এসেছে যা কিছু ফেলা হয় তা ভাঙা, চূর্ণ করা আর গুঁড়িয়ে দেওয়া থেকে। ক্রিয়াটির প্রমাণে তিনি রজয ছন্দের একটি চরণ আনেন: লাঠি দিয়ে আমরা মুসআবকে চূর্ণ করেছিলাম, যেদিন তাকে রাগাতে তার নাক ভেঙে দিয়েছিলাম। চলতি কথায় হাতামা মানে লাঠি নাকের সঙ্গে যা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Level, If a Level",
          "bn": "কোন স্তর, আদৌ স্তর কি না"
        },
        "p": [
          {
            "en": "Whether al-Hutamah is one part of the Fire or another name for all of it, the sources do not agree. Al-Qurtubi gathers the views. Al-Mawardi relates from al-Kalbi that it is the sixth layer of Jahannam; al-Qushayri relates from the same al-Kalbi that it is the second level of the Fire. Ad-Dahhak says the fourth level. Ibn Zayd says it is simply one of the names of Jahannam.",
            "bn": "আল-হুতামা কি আগুনের একটি অংশ, নাকি পুরো আগুনেরই আরেক নাম, এ নিয়ে সূত্রগুলো একমত নয়। কুরতুবী মতগুলো এক জায়গায় আনেন। মাওয়ারদী কালবী থেকে বর্ণনা করেন, এটি জাহান্নামের ষষ্ঠ স্তর। কুশাইরী সেই কালবী থেকেই বর্ণনা করেন, এটি আগুনের দ্বিতীয় স্তর। যাহহাক বলেন চতুর্থ স্তর। ইবন যায়দ বলেন, এটি কেবল জাহান্নামের নামগুলোর একটি।"
          },
          {
            "en": "The other commentators line up without settling it. Ibn Kathir, in his Arabic text, calls al-Hutamah the name of a tabaqah, a layer, among the names of the Fire, without saying which. At-Tabari and al-Baghawi call it one of the Fire's names, like Saqar and Laza, which sits closer to Ibn Zayd. No commentator consulted here brings a narration from the Prophet ﷺ to decide the matter. The sides are recorded as they stand, and this article does not number the Fire's levels where the sources themselves do not agree.",
            "bn": "বাকি তাফসীরকারেরাও বিষয়টির মীমাংসা করেন না। ইবন কাসীর তাঁর আরবি তাফসীরে আল-হুতামাকে বলেন আগুনের নামগুলোর মধ্যে একটি তাবাকা বা স্তরের নাম, তবে কোন স্তর তা বলেন না। তাবারী ও বাগাভী একে বলেন সাকার ও লাযার মতো আগুনের একটি নাম, যা ইবন যায়দের মতের কাছাকাছি। এখানে আনা কোনো তাফসীরকার বিষয়টি নিষ্পত্তির জন্য নবী ﷺ থেকে কোনো বর্ণনা আনেন না। প্রতিটি মত যেমন আছে তেমনই রাখা হলো। সূত্রগুলো নিজেরাই যেখানে একমত নয়, সেখানে এ প্রবন্ধ আগুনের স্তর গুনে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not the Owning but the Trusting",
          "bn": "মালিকানা নয়, ভরসাটাই দোষ"
        },
        "p": [
          {
            "en": "A verse this severe, placed straight after a man counting his money, invites a careless conclusion: that wealth itself leads to the Crusher. Ma'arif al-Qur'an, commenting on 104:2 to 104:6 together, closes that door. It says that other verses and hadith bear witness that amassing wealth is not in principle prohibited or sinful, and that the verse must be read in their light. The condemnation falls on a particular kind of man, and the commentary goes on to describe him in three ways.",
            "bn": "এত কঠোর একটি আয়াত, তাও আবার টাকা গোনা এক লোকের ঠিক পরেই, একটা অসতর্ক সিদ্ধান্তের দিকে টানে: সম্পদই বুঝি মানুষকে চূর্ণকারী আগুনে নিয়ে যায়। মাআরিফুল কুরআন ১০৪:২ থেকে ১০৪:৬ আয়াত একসঙ্গে আলোচনা করে, আর এই ভুল পথটা বন্ধ করে দেয়। সেখানে বলা হয়েছে, অন্য আয়াত ও হাদিস সাক্ষ্য দেয় যে সম্পদ জমানো মূলত নিষিদ্ধ বা গুনাহ নয়, আর এ আয়াতকে সেগুলোর আলোতেই বুঝতে হবে। নিন্দাটা পড়ে বিশেষ এক ধরনের মানুষের উপর, আর ব্যাখ্যায় তাকে চেনানো হয়েছে তিনটি দিক থেকে।"
          },
          {
            "en": "He is the man who gathers wealth and does not pay the dues obligatory on it; or whose greed for it leads him to pride and arrogance; or whose love of hoarding absorbs him so deeply that he forgets his religious obligations. Such a person, the commentary says, is condemned in the strongest terms. This matches at-Tabari's phrasing above, that the man is punished for his deeds and his disobedience. The verses do not punish him for a balance in an account. They answer what the balance did to him, and what he left undone because of it.",
            "bn": "সে এমন লোক, যে সম্পদ জমায় কিন্তু তার উপর ফরজ হক আদায় করে না। অথবা সম্পদের লোভ যাকে অহংকার আর দম্ভের দিকে ঠেলে দেয়। অথবা জমানোর মোহে যে এতটা ডুবে যায় যে দ্বীনের ফরজগুলোই ভুলে বসে। মাআরিফুল কুরআন বলে, এমন মানুষের কাজের নিন্দা করা হয়েছে সবচেয়ে কঠিন ভাষায়। উপরে তাবারীর কথার সঙ্গে এটা মিলে যায়: লোকটি শাস্তি পায় তার কাজ আর নাফরমানির জন্য। হিসাবের খাতায় কত টাকা জমা আছে, সেজন্য আয়াতগুলো তাকে শাস্তি দেয় না। জবাব দেয় সেই টাকা তার কী করেছে, আর সে কারণে সে কী কী করতে বাকি রেখেছে, তার।"
          },
          {
            "en": "The surah's own words point the same way. The fault named in 104:3 is not having wealth but a belief about it, that it has made its owner everlasting, and kalla answers the belief. Ibn Kathir's English abridgement, on 104:2, compares 70:18, and gathered and hoarded, a verse with its own reading. In both places the Qur'an joins gathering to withholding.",
            "bn": "সূরার নিজের শব্দও একই দিকে ইঙ্গিত করে। ১০৪:৩ আয়াতে যে দোষের কথা, তা সম্পদ থাকা নয়, বরং সম্পদ নিয়ে একটা বিশ্বাস: এটি মালিককে চিরস্থায়ী করে দিয়েছে। কাল্লা জবাব দেয় সেই বিশ্বাসেরই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১০৪:২ আয়াতের আলোচনায় তুলনা টানে ৭০:১৮ আয়াতের সঙ্গে: সে জমা করেছিল আর আগলে রেখেছিল। সে আয়াতের নিজস্ব আলোচনা আছে। দুই জায়গাতেই কুরআন জমানোর সঙ্গে আটকে রাখাকে জুড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered In, Then Thrown Out",
          "bn": "কুড়িয়ে জমানো, শেষে ছুড়ে ফেলা"
        },
        "p": [
          {
            "en": "The verse also leaves a question open, and the next verse asks it aloud: what will make you know what al-Hutamah is? The answer in 104:5 to 104:7, the Fire of Allah kindled, mounting over the hearts, belongs to those verses. The reports from Thabit al-Bunani and Muhammad ibn Ka'b on the fire reaching the heart are given in the reflection on 104:1, and the closing over in 104:8 has its own page. This verse stops at the threshold: the man, the throw, and the name of the place.",
            "bn": "আয়াতটি একটা প্রশ্নও খোলা রেখে যায়, আর পরের আয়াত তা জোরে জিজ্ঞেস করে: আল-হুতামা কী, তা তোমাকে কিসে জানাবে? এর জবাব, আল্লাহর প্রজ্বলিত আগুন, যা হৃদয় পর্যন্ত চড়ে যায়, ১০৪:৫ থেকে ১০৪:৭ আয়াতের বিষয়। হৃদয় পর্যন্ত আগুন পৌঁছানো নিয়ে সাবিত আল-বুনানী ও মুহাম্মাদ ইবন কা'বের বর্ণনা ১০৪:১ আয়াতের আলোচনায় এসেছে, আর ১০৪:৮ আয়াতের বন্ধ হয়ে যাওয়ার কথার আলাদা পাতা আছে। এ আয়াত থামে দোরগোড়ায়: লোকটি, ছুড়ে ফেলা, আর জায়গাটির নাম।"
          },
          {
            "en": "No tafsir consulted for this verse attaches a hadith to it, and none is supplied here. What the verse gives instead is a reversal a reader can test on himself. The man spent his effort gathering, and the effort was real; what failed was the conclusion he drew from it. Kalla does not tell anyone to stop earning. It tells the man who counts that the count is not a shelter. The useful question is not how much I have, but what I believe my having will do for me.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি, আর এখানেও কোনো হাদিস আনা হলো না। আয়াতটি তার বদলে দেয় এমন এক উল্টে যাওয়ার ছবি, যা পাঠক নিজের উপর যাচাই করতে পারেন। লোকটি জমানোর পেছনে খেটেছে, আর সে খাটুনি মিথ্যা ছিল না। ভুল ছিল সেখান থেকে টানা তার সিদ্ধান্তে। কাল্লা কাউকে উপার্জন ছাড়তে বলে না। যে গোনে, তাকে বলে: এই হিসাব কোনো আশ্রয় নয়। কাজের প্রশ্নটা তাই এই নয় যে আমার কত আছে। প্রশ্ন হলো, আমার যা আছে তা আমার জন্য কী করবে বলে আমি বিশ্বাস করি।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawn by Deeds, Not by Name",
          "bn": "নাম নয়, কাজ দিয়ে আঁকা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The man thrown in this verse is the figure the surah has drawn by his conduct: the mocker and slanderer of 104:1, the gatherer and counter of 104:2, the man of 104:3 who trusts his wealth to keep him. The verse describes what the text describes, and it licenses nothing against any living person or community. It names no tribe, no class and no neighbour, and it does not make the rich as a group its target. Judgement over any soul belongs to Allah, not to a reader.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াতে যাকে ছুড়ে ফেলা হয়, সে সেই লোক, সূরাটি যার ছবি এঁকেছে তার আচরণ দিয়ে: ১০৪:১ আয়াতের খোঁটাদাতা ও নিন্দুক, ১০৪:২ আয়াতের জমাকারী ও গণনাকারী, ১০৪:৩ আয়াতের সেই লোক, যে ভরসা করে তার সম্পদ তাকে টিকিয়ে রাখবে। আয়াতটি কেবল তা-ই বর্ণনা করে, যা পাঠে আছে। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি এটি দেয় না। এতে কোনো গোত্র, শ্রেণি বা প্রতিবেশীর নাম নেই, আর ধনীদের গোটা দলকেও এ আয়াত নিশানা বানায় না। কোনো মানুষের ব্যাপারে ফয়সালা আল্লাহর, পাঠকের নয়।"
          },
          {
            "en": "There is a reason beyond caution. A reader who fastens this verse on a wealthy rival or a miserly relative has taken up the very weapon the surah opened against, the tongue that faults others. Read inwardly instead, kalla becomes a question put to the reader while there is still time to answer it: what have I been counting on, and would it hold if it were taken away?",
            "bn": "সাবধানতার বাইরেও একটা কারণ আছে। কোনো পাঠক যদি এ আয়াত কোনো ধনী প্রতিদ্বন্দ্বী বা কৃপণ আত্মীয়ের গায়ে সেঁটে দেন, তবে সূরাটি যে অস্ত্রের বিরুদ্ধে শুরু হয়েছিল, অন্যের দোষ ধরা সেই জিহ্বাই তিনি হাতে তুলে নিলেন। বরং নিজের দিকে ফিরিয়ে পড়লে কাল্লা হয়ে ওঠে পাঠকের প্রতি একটি প্রশ্ন, এমন সময়ে যখন জবাব দেওয়ার সুযোগ এখনো আছে: আমি কিসের উপর ভরসা করে আছি, আর তা কেড়ে নেওয়া হলে কি টিকবে?"
          }
        ]
      }
    ]
  },
  "104:6-7": {
    "sections": [
      {
        "h": {
          "en": "The Answer Follows at Once",
          "bn": "প্রশ্নের সঙ্গে সঙ্গেই উত্তর"
        },
        "p": [
          {
            "en": "Naru Allahi al-muqadah, allati tattali'u 'ala al-af'idah: the fire of Allah, kindled, which mounts up over the hearts. The two verses hold seven Arabic words, three and then four, and they make one sentence, since 104:7 opens with allati, which, and describes the fire that 104:6 has just named. They are read together here for that reason. They come as a reply. 104:5 has asked, and what can make you know what al-Hutamah is? At-Tabari joins the two: then He informed him about it, what it is, and said that it is the fire of Allah.",
            "bn": "নারুল্লাহিল মূকাদাহ, আল্লাতী তাত্তালিউ আলাল আফইদাহ: আল্লাহর জ্বালানো আগুন, যা হৃদয়ের উপর উঠে আসে। দুই আয়াতে আরবি শব্দ সাতটি, প্রথমে তিনটি, পরে চারটি। দুটি মিলে একটিই বাক্য। কারণ ১০৪:৭ শুরু হয়েছে আল্লাতী দিয়ে, মানে 'যা', আর ১০৪:৬ যে আগুনের নাম নিল, তারই বর্ণনা দিচ্ছে। তাই এখানে দুটিকে একসঙ্গে পড়া হচ্ছে। আয়াত দুটি এসেছে জবাব হয়ে। ১০৪:৫ জিজ্ঞেস করেছে, তুমি কি জানো হুতামাহ কী? তাবারী প্রশ্ন আর উত্তরকে জুড়ে দেন এভাবে: এরপর আল্লাহ তাঁকে জানিয়ে দিলেন সেটা কী, বললেন, তা আল্লাহর আগুন।"
          },
          {
            "en": "The phrase wa ma adraka, what can make you know, is taken up in the reflection on 90:12, and the name al-Hutamah, with the throw into it, in the reflection on 104:4. What remains for these verses is the answer itself. It does not say where this fire is or how large it is. It tells the listener whose fire it is, that it has been lit, and that it mounts up over the hearts. The closing over comes next, in 104:8, which has its own reflection.",
            "bn": "ওয়া মা আদরাকা, 'তুমি কি জানো', এ কথাটির আলোচনা আছে ৯০:১২ আয়াতের প্রবন্ধে। হুতামাহ নামটি আর তাতে নিক্ষেপের কথা আছে ১০৪:৪ আয়াতের প্রবন্ধে। এ দুই আয়াতের জন্য বাকি থাকে খোদ উত্তরটা। আগুনটা কোথায়, কত বড়, উত্তরে সে কথা নেই। শ্রোতা জানতে পারে তিনটি জিনিস: আগুনটা কার, তা জ্বালানো হয়ে গেছে, আর তা হৃদয়ের উপর উঠে আসে। বন্ধ করে দেওয়ার কথা আসে এর পরে, ১০৪:৮ আয়াতে। তার আলোচনাও আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Fire This Is",
          "bn": "এ আগুন কার"
        },
        "p": [
          {
            "en": "The first thing the answer gives is a name of belonging: naru Allah, the fire of Allah. In the text of the whole Qur'an the word nar, fire, stands directly joined to the name Allah only here. The adjective that follows, al-muqadah, is also found only here in this form, though other words from its root occur elsewhere. The Qur'an speaks of the Fire often and calls it by several names, but here it is tied directly to Allah's own name. None of the commentaries read here for these verses explains why, so no reason is offered as theirs.",
            "bn": "উত্তরের প্রথম কথাটাই মালিকানার: নারুল্লাহ, আল্লাহর আগুন। পুরো কুরআনে নার, অর্থাৎ আগুন, শব্দটি আল্লাহ নামের সঙ্গে সরাসরি জুড়ে এসেছে শুধু এখানেই। এর পরের বিশেষণ আল-মূকাদাহও ঠিক এই রূপে আর কোথাও নেই, তবে একই ধাতুর অন্য শব্দ অন্য জায়গায় আছে। জাহান্নামের কথা কুরআনে বহুবার এসেছে, নানা নামে। কিন্তু এখানে আগুনকে সরাসরি জুড়ে দেওয়া হয়েছে আল্লাহর নিজের নামের সঙ্গে। কেন, তা এ দুই আয়াতের জন্য পড়া কোনো তাফসীরে বলা নেই। তাই কোনো কারণ তাঁদের নামে এখানে লেখা হলো না।"
          },
          {
            "en": "A reader may still notice what stands nearby, as an observation and not as tafsir. In 104:3 the man supposes that maluhu, his wealth, has made him everlasting. The possessive there is his. Three verses later another possessive comes, and it is not his. What he called his own could not keep him, and what he now meets belongs to Allah.",
            "bn": "তবু কাছেই কী আছে, পাঠক তা খেয়াল করতে পারেন। এটি নিছক একটি পর্যবেক্ষণ, তাফসীর নয়। ১০৪:৩ আয়াতে লোকটি ভাবে, মালুহু, 'তার সম্পদ', তাকে চিরস্থায়ী করেছে। সেখানে মালিক সে নিজে। তিনটি আয়াত পরে আবার মালিকানার কথা আসে, কিন্তু এবার মালিক সে নয়। যাকে সে নিজের বলত, তা তাকে টিকিয়ে রাখতে পারেনি। আর এখন সে যার মুখোমুখি, তা আল্লাহর।"
          }
        ]
      },
      {
        "h": {
          "en": "Kindled and Not Dying Down",
          "bn": "জ্বালানো আগুন, যা নিভে আসে না"
        },
        "p": [
          {
            "en": "Al-muqadah is a passive participle: kindled, set alight. Al-Muyassar explains it with al-mushta'ilah ash-shadidat al-lahab, burning, fierce in its flame. Al-Qurtubi draws out something else, that it does not go out: fa-hiya ghayru khamidah, so it is not dying down. He adds that Allah prepared it for al-'usat, those who disobey. He also gives a length of time for its kindling, but he names no source for the figure here, so it is left with him and not repeated as a fact.",
            "bn": "আল-মূকাদাহ মানে যাকে জ্বালানো হয়েছে, যাতে আগুন ধরানো হয়েছে। মুয়াসসার শব্দটি খোলে এভাবে: আল-মুশতাইলাহ আশ-শাদীদাতুল লাহাব, জ্বলন্ত, যার শিখা প্রচণ্ড। কুরতুবী বের করে আনেন অন্য একটি দিক, এ আগুন নেভে না: ফাহিয়া গাইরু খামিদাহ, তাই তা স্তিমিত হয় না। তিনি আরও বলেন, আল্লাহ তা তৈরি রেখেছেন নাফরমানদের জন্য। কতকাল ধরে তা জ্বালানো হয়েছে, তার একটা হিসাবও তিনি দেন। তবে সে হিসাবের কোনো সূত্র এখানে বলেন না। তাই সেটা তাঁর কাছেই রইল, নিশ্চিত তথ্য হিসেবে এখানে আনা হলো না।"
          },
          {
            "en": "As-Sa'di explains the word by what feeds the fire: whose fuel is people and stones. He gives no verse number, but the same description stands in 2:24 and again in 66:6, and waqud, fuel, shares its root with muqadah, kindled. So one word of the Qur'an is opened with another of the same family. The reflection on 66:6 treats that fuel in full. That verse is addressed to those who believe, about themselves and their own families.",
            "bn": "সা'দী শব্দটি বোঝান আগুনের জ্বালানি দিয়ে: যার জ্বালানি মানুষ আর পাথর। আয়াতের নম্বর তিনি বলেন না, তবে একই বর্ণনা আছে ২:২৪ আয়াতে, আবার ৬৬:৬ আয়াতেও। জ্বালানি অর্থের ওয়াকূদ আর জ্বালানো অর্থের মূকাদাহ একই ধাতুর শব্দ। অর্থাৎ কুরআনের এক শব্দ খুলে যায় একই পরিবারের আরেক শব্দ দিয়ে। সে জ্বালানির পুরো আলোচনা ৬৬:৬ আয়াতের প্রবন্ধে আছে। সে আয়াতের ডাক যারা ঈমান এনেছে তাদেরই প্রতি, তাদের নিজেদের আর পরিবারের ব্যাপারে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Did You Reach Our Land?",
          "bn": "আমাদের এলাকায় কবে পৌঁছালে?"
        },
        "p": [
          {
            "en": "How does a fire mount up over hearts? At-Tabari answers with arrival: its pain and its blaze, alamuha wa-wahajuha, reach the hearts. Ittila', coming up over something, and bulugh, reaching it, can carry one meaning, he says, and he supports it with a saying heard from the Arabs: mata tala'ta ardana, when did you reach our land? Al-Baghawi reads the verse the same way, that its pain and its ache arrive at the hearts, and he brings the same saying to show it.",
            "bn": "আগুন হৃদয়ের উপর চড়ে কীভাবে? তাবারীর জবাব, পৌঁছানোর অর্থে: আলামুহা ওয়া ওয়াহাজুহা, তার যন্ত্রণা আর তার তেজ হৃদয়ে গিয়ে পৌঁছায়। তাঁর মতে ইত্তিলা, কোনো কিছুর উপর উঠে আসা, আর বুলূগ, পৌঁছানো, দুটো একই অর্থে আসতে পারে। প্রমাণ হিসেবে আনেন আরবদের মুখে শোনা একটি কথা: মাতা তালা'তা আরদানা, আমাদের এলাকায় কবে পৌঁছালে? বাগাভীও আয়াতটি এভাবেই পড়েন, আগুনের ব্যথা আর কষ্ট হৃদয় পর্যন্ত পৌঁছে যায়। একই কথাটি তিনিও প্রমাণ হিসেবে আনেন।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di use a different verb, tanfudhu, it passes through. From the severity of its heat, says al-Muyassar, it passes from the bodies through to the hearts, and as-Sa'di says nearly the same in fewer words. The two pairs do not argue with each other, but the emphasis differs. In the first, pain arrives at the heart as a traveller arrives in a land. In the second, the fire passes through the body to the heart. All four have it reach the heart.",
            "bn": "মুয়াসসার আর সা'দী নেন অন্য একটি ক্রিয়া, তানফুযু: ভেদ করে যায়। মুয়াসসারের কথায়, তাপের প্রচণ্ডতায় তা শরীর ভেদ করে হৃদয়ে পৌঁছায়। সা'দী প্রায় একই কথা বলেন আরও অল্প শব্দে। এই দুই জোড়া ব্যাখ্যার মধ্যে কোনো বিবাদ নেই, তবে জোর পড়ে আলাদা জায়গায়। প্রথম জোড়ায় যন্ত্রণা হৃদয়ে এসে পৌঁছায়, যেমন মুসাফির এসে পৌঁছায় কোনো দেশে। দ্বিতীয় জোড়ায় আগুন শরীর ভেদ করে হৃদয়ে যায়। হৃদয়ে পৌঁছানোর কথা চারজনই বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "If a Fire Can Know",
          "bn": "আগুন যদি জানতে পারে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records another reading, introduced with qila, it is said. In this view the verse means that the fire knows the measure of punishment each of them deserves. It knows this, the reading adds, through a sign pointing to it that Allah has left in place. The proof is again from speech: ittala'a fulan 'ala kadha, so-and-so came to know of such a thing. The verb is the verse's own, and so is the preposition 'ala. Only the sense has moved, from reaching a heart to knowing what its owner has earned.",
            "bn": "কুরতুবী আরেকটি মতও আনেন, 'কীলা' বা 'বলা হয়' কথাটি দিয়ে। এ মতে আয়াতের অর্থ, তাদের প্রত্যেকে কতটুকু শাস্তির যোগ্য, আগুন তা জানে। কীভাবে জানে, তা-ও বলা আছে: আল্লাহ এমন এক আলামত রেখে দিয়েছেন, যা তা চিনিয়ে দেয়। প্রমাণ এবারও মানুষের মুখের ভাষা থেকে: ইত্তালাআ ফুলানুন আলা কাযা, অমুক ব্যক্তি অমুক বিষয় জানতে পেরেছে। ক্রিয়াটি আয়াতেরই ক্রিয়া, সঙ্গের আলা অব্যয়টিও তা-ই। বদলেছে শুধু অর্থ। হৃদয়ে পৌঁছানোর জায়গায় এসেছে হৃদয়ের মালিক কী কামাই করেছে তা জানা।"
          },
          {
            "en": "Can a fire be said to know? The passage in al-Qurtubi answers from the Qur'an, quoting two verses without numbers. One is 70:17, where the fire calls whoever turned his back and turned away; the views on that call are set out in the reflection on it. The other is 25:12, where it sees them from a distant place and they hear its fury and its roaring. Allah has described it in such terms, the passage concludes, so it is not far-fetched that it should be described with knowledge. Both readings are kept here, and neither is ranked above the other.",
            "bn": "আগুন জানে, এমন কথা কি বলা চলে? কুরতুবীর আলোচনায় জবাব আসে কুরআন থেকেই, নম্বর ছাড়া দুটি আয়াত দিয়ে। একটি ৭০:১৭। সেখানে আগুন ডাকে তাকে, যে পিঠ ফিরিয়েছিল আর মুখ ঘুরিয়ে নিয়েছিল। সে ডাক নিয়ে নানা মত ওই আয়াতের প্রবন্ধে আছে। অন্যটি ২৫:১২। সেখানে আগুন দূর থেকে তাদের দেখে, আর তারা শোনে তার ক্রোধ আর গর্জন। আলোচনার শেষ কথা, আল্লাহ যখন আগুনের এমন বর্ণনা দিয়েছেন, তখন জানার গুণে তার বর্ণনা দেওয়াটাও দূরের কিছু নয়। এখানে দুটি মতই রাখা হলো, কোনোটিকে অন্যটির উপরে তোলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Wordings, Kept Apart",
          "bn": "তিন রকম বর্ণনা, আলাদা করেই"
        },
        "p": [
          {
            "en": "What happens once the heart is reached? The commentators carry an answer from Muhammad ibn Ka'b, and they do not carry it in the same words. The reflection on 104:1 gives the first half of it from Ibn Kathir, beside the weeping of Thabit al-Bunani, and it is not retold here. Ibn Kathir's wording then goes on: it returns upon his body. In al-Qurtubi's wording, when the fire has reached the heart they are created anew, and it goes back to consuming them.",
            "bn": "হৃদয়ে পৌঁছানোর পর কী হয়? তাফসীরকারেরা এর একটা জবাব আনেন মুহাম্মাদ ইবন কা'ব থেকে, তবে সবার বর্ণনার শব্দ এক নয়। কথাটির প্রথম অংশ ইবন কাসীরের সূত্রে ১০৪:১ আয়াতের প্রবন্ধে আছে, সাবিত আল-বুনানীর কান্নার পাশেই। এখানে তা আবার বলা হচ্ছে না। ইবন কাসীরের বর্ণনা এরপর বলে, আগুন তার শরীরের উপর ফিরে আসে। কুরতুবীর বর্ণনায় আছে, আগুন হৃদয়ে পৌঁছালে তাদের নতুন করে সৃষ্টি করা হয়, আর আগুন আবার তাদের গ্রাস করতে থাকে।"
          },
          {
            "en": "Al-Baghawi reports a shorter form, from al-Qurazi and al-Kalbi: it consumes everything of him until it ends at his heart. Nothing is said there of a return. On this verse he writes only al-Qurazi. On 6:109, beside the same al-Kalbi, he gives the name in full, Muhammad ibn Ka'b al-Qurazi, so this is most likely the same man. The wordings still differ, and joining them would create a saying that none of these books contains. They are kept apart here. What all three share is short and clear: the burning does not stop at the surface, and it goes as far as the heart.",
            "bn": "বাগাভী আনেন আরও ছোট একটি বর্ণনা, কুরাযী ও কালবী থেকে: আগুন তার সবকিছু গ্রাস করে, শেষে গিয়ে থামে তার হৃদয়ে। ফিরে আসার কোনো কথা সেখানে নেই। এ আয়াতে তিনি শুধু 'কুরাযী' লেখেন। ৬:১০৯ আয়াতে একই কালবীর পাশে পুরো নামটি দেন, মুহাম্মাদ ইবন কা'ব আল-কুরাযী। তাই খুব সম্ভব ইনি একই ব্যক্তি। তবু বর্ণনার শব্দ আলাদা। তিনটিকে জুড়ে দিলে এমন এক উক্তি তৈরি হবে, যা এসব কিতাবের কোনোটিতেই নেই। তাই এখানে সেগুলো আলাদাই রইল। তিনটিরই মিল অল্প কথায় বলা যায়: পোড়া উপরে উপরে থেমে থাকে না, হৃদয় পর্যন্ত যায়।"
          },
          {
            "en": "Al-Qurtubi also mentions a report on this subject that Khalid ibn Abi 'Imran relates from the Prophet ﷺ. His text names no Companion between the two, no collection and no grading, so only its existence is noted here and nothing is built on it. The commentaries read here attach no other narration from the Prophet ﷺ to these two verses. The explanations above are the words of commentators and early scholars, and they should be passed on as that and no more.",
            "bn": "এ বিষয়ে কুরতুবী আরেকটি বর্ণনার উল্লেখ করেন, যা খালিদ ইবন আবী ইমরান নবী ﷺ থেকে বর্ণনা করেন। কুরতুবীর লেখায় দুজনের মাঝখানে কোনো সাহাবীর নাম নেই, কোনো হাদীসগ্রন্থের নাম নেই, বর্ণনাটির মান নিয়েও কিছু বলা নেই। তাই এখানে শুধু জানানো হলো যে বর্ণনাটি আছে, এর উপর কিছু দাঁড় করানো হলো না। এখানে পড়া তাফসীরগুলো এ দুই আয়াতের সঙ্গে নবী ﷺ-এর আর কোনো হাদীস যুক্ত করেনি। উপরের ব্যাখ্যাগুলো তাফসীরকার আর আগের যুগের আলেমদের কথা। অন্যকে জানাতে হলে সেভাবেই জানানো উচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Hearts Are Named",
          "bn": "হৃদয়ের কথাই কেন এল"
        },
        "p": [
          {
            "en": "Why name the hearts, out of everything in a body? Al-Qurtubi gives a reason: when pain comes to the heart, its owner dies. These people are in the state of one who is dying, and yet they do not die, as Allah says, he neither dies in it nor lives. He gives no number; the words la yamutu fiha wa la yahya stand in 20:74 and again in 87:13, and 20:74 has its own reflection. He closes with a short line: they are then living, in the sense of the dead.",
            "bn": "শরীরে এত কিছু থাকতে হৃদয়ের নামই কেন? কুরতুবী একটা কারণ বলেন: যন্ত্রণা হৃদয়ে পৌঁছে গেলে মানুষ মারা যায়। এরা আছে মরণাপন্ন মানুষের অবস্থায়, অথচ মরে না। যেমন আল্লাহ বলেছেন, সেখানে সে মরবেও না, বাঁচবেও না। তিনি আয়াতের নম্বর দেন না। লা ইয়ামূতু ফীহা ওয়া লা ইয়াহইয়া কথাটি আছে ২০:৭৪ আয়াতে, আবার ৮৭:১৩ আয়াতেও। ২০:৭৪ নিয়ে আলাদা প্রবন্ধ আছে। কুরতুবী শেষ করেন ছোট্ট এক কথায়: তারা তাহলে এমন জীবিত, যারা মৃতেরই শামিল।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 104:7 to 104:9 together, comes at it by comparison. The fire of this world kills a person before it even gets to the heart. The fire described here reaches the heart while the person is still alive, and that, it says, is why this feature is singled out. So the two commentaries explain one word from two sides: one from what pain in the heart normally means, the other from what fire in this world normally does. In both, what is missing is the end that death would bring.",
            "bn": "মাআরিফুল কুরআন ১০৪:৭ থেকে ১০৪:৯ পর্যন্ত একসঙ্গে ব্যাখ্যা করে, আর কারণটা দেখায় তুলনা দিয়ে। দুনিয়ার আগুন হৃদয়ে পৌঁছানোর আগেই মানুষকে মেরে ফেলে। আয়াতের আগুন হৃদয়ে পৌঁছায় মানুষ জীবিত থাকতেই। তাদের মতে এ বৈশিষ্ট্যটি আলাদা করে বলার কারণ এটাই। তাহলে দুই তাফসীর একটি শব্দকে বোঝায় দুই দিক থেকে। একটি দেখে হৃদয়ে যন্ত্রণা পৌঁছালে সাধারণত কী হয়, অন্যটি দেখে দুনিয়ার আগুন সাধারণত কী করে। দুটোতেই একটা জিনিস নেই: মৃত্যু এসে যে সমাপ্তি টানত, সেই সমাপ্তি।"
          },
          {
            "en": "The word itself is al-af'idah, the plural of fu'ad. In the reflections on 16:78 and 23:78, commentators read it as the means by which people understand. The commentaries here do not bring that sense in; they speak of pain, and of what each person deserves. A reader may still recall, as an observation only, that this surah places one of its faults in a thought. Yahsabu, he supposes, says 104:3. The mocking and the counting could be seen from outside. The supposing went on within, and within is where this fire is said to reach.",
            "bn": "শব্দটি আল-আফইদাহ, ফুআদের বহুবচন। ১৬:৭৮ ও ২৩:৭৮ আয়াতের প্রবন্ধে দেখা যায়, তাফসীরকারেরা সেখানে একে পড়েন মানুষের বোঝার মাধ্যম হিসেবে। এখানকার তাফসীরগুলো সে অর্থ টানে না। তারা বলে যন্ত্রণার কথা, আর কে কতটুকু শাস্তির যোগ্য সে কথা। তবু পাঠক মনে করতে পারেন, নিছক পর্যবেক্ষণ হিসেবে, এ সূরার একটি দোষ থাকে মনের ভাবনায়। ১০৪:৩ বলে, ইয়াহসাবু, সে মনে করে। বিদ্রূপ আর গোনা বাইরে থেকে দেখা যেত। মনে করাটা চলত ভেতরে, আর এ আগুনও পৌঁছায় সেই ভেতরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Going to the Heart First",
          "bn": "আগে নিজের হৃদয়ের কাছে যাওয়া"
        },
        "p": [
          {
            "en": "This needs saying plainly. These verses describe a fire and its reach, within a portrait that the surah has drawn by conduct: mocking, slandering, hoarding, and trusting wealth to last. They name no person, no class and no community, and they license nothing against any living person or community. No one may look at a mocker or a miser and announce where he will end, or take pleasure in the thought. What lies in a heart, and what becomes of its owner, is for Allah to judge and not for a reader.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ দুই আয়াত বর্ণনা দেয় একটি আগুনের, আর তা কতদূর পৌঁছায় তার। যে ছবির ভেতরে এ বর্ণনা, সূরাটি তা এঁকেছে কাজ দিয়ে: বিদ্রূপ, বদনাম, সম্পদ জমিয়ে রাখা, আর সে সম্পদ চিরকাল থাকবে বলে ভরসা। এখানে কোনো ব্যক্তি, শ্রেণি বা সম্প্রদায়ের নাম নেই, আর জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও নেই। কোনো বিদ্রূপকারী বা কৃপণকে দেখিয়ে তার শেষ ঠিকানা ঘোষণা করা যায় না, তা ভেবে খুশি হওয়াও চলে না। কার হৃদয়ে কী আছে, তার পরিণতি কী, সে বিচার আল্লাহর, পাঠকের নয়।"
          },
          {
            "en": "What a reader can do is go to the same place first. The faults that open the surah are heard on the tongue and seen in the hand, so it is easy to mend only what shows: to hold back the remark and keep the contempt, to give the coin and still lean on the rest. These verses speak of hearts, and the mending has to go that far too. Two honest questions would do for tonight. Whom do I look down on without ever saying so? And what do I secretly believe will keep me safe?",
            "bn": "পাঠক যা পারেন তা হলো, আগে নিজেই সেই জায়গায় যাওয়া। সূরার শুরুর দোষগুলো জিহ্বায় শোনা যায়, হাতে দেখা যায়। তাই শুধু বাইরেরটুকু শুধরে নেওয়া সহজ। মন্তব্যটা গিলে ফেললাম, কিন্তু তাচ্ছিল্য রয়ে গেল। কিছু টাকা দিলাম, কিন্তু ভরসা রইল বাকি টাকার উপরেই। এ দুই আয়াত হৃদয়ের কথা বলে, শুধরে নেওয়াটাও তাই অতদূর যেতে হবে। আজ রাতের জন্য দুটি সৎ প্রশ্নই যথেষ্ট। মুখে না বলেও আমি কাকে ছোট করে দেখি? আর মনে মনে কোন জিনিসকে ভাবি আমার নিরাপত্তা?"
          }
        ]
      }
    ]
  },
  "104:8": {
    "sections": [
      {
        "h": {
          "en": "A Door Shut in Three Words",
          "bn": "তিন শব্দে বন্ধ দরজা"
        },
        "p": [
          {
            "en": "Innaha 'alayhim mu'sadah: indeed, it will be closed over them. The Arabic has three words. Innaha joins inna, indeed, to -ha, it; 'alayhim means upon them, or over them; and mu'sadah is the word the commentators gloss as shut, closed over, covering. The verse stands between 104:7, the fire that mounts up over the hearts, and 104:9, in columns stretched out. Those neighbours are named here only to place the verse; 104:9 has its own reading and is not treated in this article.",
            "bn": "ইন্নাহা আলাইহিম মু'সাদাহ: নিশ্চয়ই তা তাদের উপর বন্ধ করে দেওয়া হবে। আরবিতে শব্দ মাত্র তিনটি। ইন্নাহা গঠিত ইন্না (নিশ্চয়ই) আর -হা (তা) মিলে। আলাইহিম মানে তাদের উপর। আর মু'সাদাহ সেই শব্দ, তাফসীরকারেরা যার ব্যাখ্যা করেন বন্ধ, উপর থেকে ঢাকা, ঢেকে রাখা বলে। আয়াতটির আগে আছে ১০৪:৭, যে আগুন হৃদয় পর্যন্ত চড়ে যায়। পরে আছে ১০৪:৯, লম্বা লম্বা স্তম্ভে। প্রতিবেশী আয়াত দুটির কথা এখানে শুধু জায়গা চেনানোর জন্য। ১০৪:৯ আয়াতের নিজস্ব আলোচনা আছে, এ প্রবন্ধে তা ধরা হয়নি।"
          },
          {
            "en": "Short as it is, the verse carries the weight of the whole passage. From 104:4 the surah has been describing al-Hutamah: what it is, whose fire it is, how far it reaches. Here the description stops moving inward and closes. The commentators consulted for this verse spend nearly all their words on the single term mu'sadah, and they do not agree on exactly which picture it draws. That disagreement, and the small linguistic evidence they bring for it, is the matter of most of what follows.",
            "bn": "আয়াতটি ছোট, তবু গোটা অংশের ভার এর উপর। ১০৪:৪ থেকে সূরাটি আল-হুতামার বর্ণনা দিয়ে আসছে: সেটা কী, কার আগুন, কতদূর পৌঁছায়। এখানে এসে বর্ণনা আর ভেতরের দিকে এগোয় না, বন্ধ হয়ে যায়। এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, সেগুলোর প্রায় সব কথাই মু'সাদাহ শব্দটিকে ঘিরে। শব্দটি ঠিক কোন ছবি আঁকে, তা নিয়ে তাঁরা পুরোপুরি একমত নন। সেই মতভেদ, আর তার পক্ষে তাঁরা ভাষার যে ছোট ছোট সাক্ষ্য আনেন, সেটাই সামনের বেশিরভাগ আলোচনার বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What It Is, Who They Are",
          "bn": "কী সেটা, কারা তারা"
        },
        "p": [
          {
            "en": "At-Tabari settles both pronouns in a single sentence. Inna al-Hutamata allati wusifat sifatuha, he writes: the -ha is al-Hutamah, whose description has just been given in 104:4 to 104:7. And 'alayhim, upon them, he explains as upon these hammazin and lammazin, the people who mock and slander that 104:1 opened with. The Muyassar keeps the plain pronoun: it is closed over them. Ibn Kathir's English abridgement reads the verse in the same run, straight on from the fire that leaps up over the hearts.",
            "bn": "দুটো সর্বনামের মীমাংসা তাবারী এক বাক্যেই করে দেন। তিনি লেখেন, ইন্নাল হুতামাতাল্লাতী উসিফাত সিফাতুহা: অর্থাৎ -হা মানে আল-হুতামা, যার বর্ণনা এইমাত্র ১০৪:৪ থেকে ১০৪:৭ আয়াতে দেওয়া হলো। আর আলাইহিম, তাদের উপর, এর ব্যাখ্যায় তিনি বলেন, এই হাম্মাযীন ও লাম্মাযীনদের উপর, অর্থাৎ যারা খোঁটা দেয় আর আড়ালে নিন্দা করে, যাদের কথা দিয়ে ১০৪:১ শুরু হয়েছিল। মুয়াসসার সর্বনামটিকে সাদামাটাই রাখে: তা তাদের উপর বন্ধ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও আয়াতটিকে পড়ে একই ধারায়, হৃদয় পর্যন্ত চড়ে যাওয়া আগুনের ঠিক পরের কথা হিসেবে।"
          },
          {
            "en": "That reading keeps the surah in a single line. The woe of 104:1 falls on a character drawn in conduct: the mocker, the slanderer, the man of 104:2 and 104:3 who gathers wealth, counts it and supposes it will keep him forever. The fire is then named, described, and at last shut. The meaning of the name al-Hutamah, and its fit with a life spent breaking others, has already been drawn out in the reflection on 104:1, so it is not rebuilt here. This verse adds only the closing.",
            "bn": "এভাবে পড়লে গোটা সূরা একটানা এক রেখায় চলে। ১০৪:১ আয়াতের ধ্বংসের ঘোষণা পড়েছে আচরণ দিয়ে আঁকা এক চরিত্রের উপর: যে খোঁটা দেয়, যে আড়ালে নিন্দা করে, আর ১০৪:২ ও ১০৪:৩ আয়াতের সেই লোক, যে সম্পদ জমায়, গুনে রাখে, আর ভাবে এই সম্পদই তাকে চিরকাল টিকিয়ে রাখবে। এরপর আগুনের নাম আসে, বর্ণনা আসে, শেষে আসে বন্ধ হয়ে যাওয়া। আল-হুতামা নামের অর্থ, আর অন্যকে ভেঙে দেওয়া জীবনের সঙ্গে তার মিল, ১০৪:১ আয়াতের আলোচনায় আগেই এসেছে। তাই এখানে তা নতুন করে বলা হলো না। এ আয়াত শুধু যোগ করে বন্ধ হওয়ার কথাটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Closed Over, or Shut Fast",
          "bn": "উপর থেকে ঢাকা, নাকি তালাবদ্ধ"
        },
        "p": [
          {
            "en": "Two Arabic words carry most of the glossing. The first is mutbaqah, closed over or covered. At-Tabari gives it as his own explanation, and then lists those he says held the same: Ibn Abbas (RA) through Abu Malik, Atiyyah, al-Hasan, ad-Dahhak, Qatadah and Ibn Zayd, each quoted with the single word mutbaqah. Al-Qurtubi opens with the same gloss and credits it to al-Hasan and ad-Dahhak. The Arabic Ibn Kathir gives mutbaqah too, and says it was already explained under Surat al-Balad.",
            "bn": "ব্যাখ্যার বেশিরভাগ ভার বহন করে আরবি দুটি শব্দ। প্রথমটি মুতবাকাহ, অর্থাৎ উপর থেকে বন্ধ, ঢেকে দেওয়া। তাবারী এটিকে নিজের ব্যাখ্যা হিসেবে দেন, তারপর তাঁদের নাম আনেন যাঁরা তাঁর কথায় একই মত দিয়েছেন: আবু মালিকের সূত্রে ইবন আব্বাস (রাঃ), আতিয়্যা, আল-হাসান, যাহহাক, কাতাদা ও ইবন যায়দ। তাঁদের প্রত্যেকের কথা উদ্ধৃত হয়েছে ওই এক শব্দে, মুতবাকাহ। কুরতুবীও এই ব্যাখ্যা দিয়েই শুরু করেন এবং তা আল-হাসান ও যাহহাকের মত বলে উল্লেখ করেন। ইবন কাসীরের আরবি মূল তাফসীরেও আছে মুতবাকাহ, সঙ্গে এ কথাও যে সূরা আল-বালাদে এর ব্যাখ্যা আগেই এসেছে।"
          },
          {
            "en": "The second word is mughlaqah, shut, as a door is shut. At-Tabari records it from Ibn Abbas (RA) as well, through a different chain: 'alayhim mughlaqah, shut upon them. Al-Qurtubi gives it as a further reading, introduced with qila, it has been said, and ties it to the speech of Quraysh, closing the note with the words: Mujahid said it. As-Sa'di uses mughlaqah alone. Al-Baghawi sets the two words side by side without choosing, mutbaqah mughlaqah, closed over and shut. Ibn Kathir's English abridgement renders the gloss as covering.",
            "bn": "দ্বিতীয় শব্দটি মুগলাকাহ, অর্থাৎ বন্ধ, যেভাবে দরজা বন্ধ করা হয়। তাবারী এটিও ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, তবে ভিন্ন এক সূত্রে: আলাইহিম মুগলাকাহ, তাদের উপর বন্ধ। কুরতুবী একে আনেন আরেকটি মত হিসেবে, 'কীলা' বা 'বলা হয়েছে' দিয়ে শুরু করে, আর একে কুরাইশের ভাষার সঙ্গে যুক্ত করেন। নোটটি তিনি শেষ করেন এই কথায়: মুজাহিদ এটি বলেছেন। সা'দী শুধু মুগলাকাহ শব্দটিই ব্যবহার করেন। বাগাভী কোনোটা বেছে না নিয়ে দুটি শব্দ পাশাপাশি রাখেন: মুতবাকাহ মুগলাকাহ, উপর থেকে ঢাকা এবং বন্ধ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ব্যাখ্যাটিকে অনুবাদ করে covering, অর্থাৎ ঢেকে রাখা।"
          },
          {
            "en": "The two glosses are close, and none of these commentators sets them against each other; but they are not the same picture. Mutbaqah draws something laid over the people inside, closing them in from above. Mughlaqah draws an exit that has been shut. This article does not choose between them. What is worth noticing is that Ibn Abbas (RA) appears in at-Tabari's list under both words, by two separate chains, so in at-Tabari's own record both readings reach back to a Companion.",
            "bn": "ব্যাখ্যা দুটি কাছাকাছি, আর এই তাফসীরকারদের কেউ একটিকে অন্যটির বিপরীতে দাঁড় করান না। তবু দুটো ছবি এক নয়। মুতবাকাহর ছবিতে ভেতরের লোকদের উপর কিছু একটা বিছিয়ে দেওয়া, যা উপর থেকে তাদের আটকে রাখে। মুগলাকাহর ছবিতে বেরোনোর পথটা বন্ধ করে দেওয়া। এ প্রবন্ধ এর কোনোটিকেই বেছে নেয় না। তবে লক্ষ করার মতো ব্যাপার হলো, তাবারীর তালিকায় ইবন আব্বাস (রাঃ)-এর নাম দুটো শব্দের নিচেই আছে, দুটি আলাদা সূত্রে। অর্থাৎ তাবারীর নিজের বর্ণনাতেই দুটো ব্যাখ্যা একজন সাহাবি পর্যন্ত পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Language of Doors",
          "bn": "দরজার ভাষা"
        },
        "p": [
          {
            "en": "The commentators also bring the evidence of ordinary speech. At-Tabari closes his list with Ibn Zayd, who after giving mutbaqah adds: the Arabs say awsada al-bab, meaning aghlaqa, he shut the door. Al-Qurtubi reports a second form of the verb from the people of Quraysh: asadtu al-bab, I shut the door. Both notes put the word in the doorway of a house before it is ever applied to the fire. That everyday sense is what lets the verse be heard as a door closing.",
            "bn": "তাফসীরকারেরা সাধারণ কথাবার্তার সাক্ষ্যও হাজির করেন। তাবারী তাঁর তালিকা শেষ করেন ইবন যায়দকে দিয়ে। মুতবাকাহ বলার পর ইবন যায়দ যোগ করেন: আরবরা বলে আওসাদাল বাবা, মানে আগলাকা, সে দরজা বন্ধ করল। কুরতুবী কুরাইশের লোকদের থেকে ক্রিয়াটির আরেকটি রূপ জানান: আসাদতুল বাবা, আমি দরজা বন্ধ করলাম। দুটো কথাই শব্দটিকে আগুনের প্রসঙ্গে আনার আগে ঘরের দরজায় দাঁড় করায়। প্রতিদিনের এই অর্থের কারণেই আয়াতটি কানে বাজে দরজা বন্ধ হওয়ার মতো।"
          },
          {
            "en": "Al-Qurtubi then cites a line of poetry by Ubaydullah ibn Qays ar-Ruqayyat. It speaks of a gazelle within a palace, if only we could enter, with the curtain mu'sad 'alayhi, closed over it. The pairing is the verse's own: the word for shut, joined to 'ala, over, with a pronoun for whoever is kept inside. In the poem the barrier keeps the speaker out; in the verse the same kind of barrier keeps those inside from leaving. The commentators let the parallel stand and draw no further lesson from it.",
            "bn": "এরপর কুরতুবী উবাইদুল্লাহ ইবন কাইস আর-রুকাইয়াতের একটি কবিতার চরণ উদ্ধৃত করেন। চরণটি এক প্রাসাদের ভেতরের এক হরিণীর কথা বলে, আহা, যদি আমরা ভেতরে ঢুকতে পারতাম! কিন্তু পর্দা তার উপর মু'সাদ আলাইহি, বন্ধ করে দেওয়া। জোড়টা আয়াতেরই: বন্ধ বোঝানোর শব্দ, তার সঙ্গে আলা, উপর, আর ভেতরে যে আটকে আছে তার জন্য একটি সর্বনাম। কবিতায় পর্দা বক্তাকে বাইরে আটকে রাখে। আয়াতে একই রকম বাধা ভেতরের লোকদের বেরোতে দেয় না। তাফসীরকারেরা মিলটা রেখে দেন, এর বেশি কোনো শিক্ষা টানেন না।"
          },
          {
            "en": "At-Tabari adds a note on how the word is pronounced. Wa-hiya tuhmaz wa-la tuhmaz, he says: it is read with the hamzah and without it, and both have been recited. So the word may be heard as mu'sadah, or with the glottal stop softened. He names no reciters for either and does not prefer one, and nothing in the texts consulted here says the meaning changes between them. Both forms of the verb reported above, awsada and asada, keep the same sense of shutting.",
            "bn": "শব্দটির উচ্চারণ নিয়ে তাবারী একটি কথা যোগ করেন। ওয়া হিয়া তুহমাযু ওয়া লা তুহমায, তিনি বলেন: শব্দটি হামযাসহ পড়া হয়, হামযা ছাড়াও পড়া হয়, আর দুভাবেই তিলাওয়াত হয়েছে। অর্থাৎ শব্দটি শোনা যেতে পারে মু'সাদাহ হিসেবে, আবার হামযার ধাক্কা নরম করেও। কোন কারী কীভাবে পড়েছেন, তিনি তা বলেন না, কোনোটিকে প্রাধান্যও দেন না। আনা তাফসীরগুলোর কোথাও বলা নেই যে দুই উচ্চারণে অর্থ বদলায়। উপরে ক্রিয়াটির যে দুই রূপ এসেছে, আওসাদা ও আসাদা, দুটোতেই বন্ধ করার একই অর্থ।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Carried, Not Graded Up",
          "bn": "যে বর্ণনা যেমন এসেছে"
        },
        "p": [
          {
            "en": "Ibn Kathir also brings a report on the meaning of mu'sadah through Ibn Marduyah, with a chain running from Abu Salih to Abu Hurayrah (RA) and on to the Prophet ﷺ. In the next breath he records that Abu Bakr ibn Abi Shaybah narrated it through another chain as the words of Abu Salih himself, wa-lam yarfa'hu, without raising it to the Prophet ﷺ. Ibn Kathir gives no grading for it, so only its topic is named here, and nothing is built on it.",
            "bn": "মু'সাদাহ শব্দের অর্থ নিয়ে ইবন কাসীর ইবন মারদুয়াহর সূত্রে একটি বর্ণনাও আনেন। এর সনদ আবু সালিহ থেকে আবু হুরায়রা (রাঃ) হয়ে নবী ﷺ পর্যন্ত গেছে। পরের বাক্যেই তিনি জানান, আবু বকর ইবন আবী শাইবা অন্য এক সনদে এটি বর্ণনা করেছেন আবু সালিহের নিজের কথা হিসেবে, ওয়া লাম ইয়ারফা'হু, অর্থাৎ নবী ﷺ পর্যন্ত পৌঁছাননি। ইবন কাসীর এর কোনো মান উল্লেখ করেননি। তাই এখানে শুধু এর বিষয়টুকু বলা হলো, এর উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "Ibn Marduyah's work is not one of the six well-known hadith collections, and none of the commentaries read here brings a narration from those six on this verse. That is a sound outcome, not a gap to be filled. The two glosses set out above do not depend on the report either. At-Tabari brings them without it, through other chains: mutbaqah from Ibn Abbas (RA), Qatadah and others, and mughlaqah from Ibn Abbas (RA) as well.",
            "bn": "ইবন মারদুয়াহর গ্রন্থ প্রসিদ্ধ ছয়টি হাদিসগ্রন্থের মধ্যে পড়ে না। এখানে পড়া তাফসীরগুলোর কোনোটিই ওই ছয়টি থেকে কোনো বর্ণনা এ আয়াতের সঙ্গে জুড়ে দেয়নি। এতে দোষের কিছু নেই; এটা পূরণ করার মতো কোনো ফাঁক নয়। উপরের ব্যাখ্যা দুটিও এ বর্ণনার উপর নির্ভর করে না। তাবারী সেগুলো এনেছেন এটি ছাড়াই, অন্য সনদে: মুতবাকাহ ইবন আব্বাস (রাঃ), কাতাদা ও অন্যদের কাছ থেকে, আর মুগলাকাহ-ও ইবন আব্বাস (রাঃ) থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heat With No Way Out",
          "bn": "তাপের ভেতর, বেরোনোর পথ নেই"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as the next step after 104:7. Wa-ma'a hadhihi al-hararah al-balighah, he writes: and along with this extreme heat, they are confined within it and have despaired of leaving it; that is why He said, innaha 'alayhim mu'sadah, meaning shut. On his reading the verse adds something to what came before. The fire has been described by what it does; this verse describes what it withholds, which is any way out. He says no more than that about the fire.",
            "bn": "সা'দী আয়াতটিকে পড়েন ১০৪:৭ আয়াতের পরের ধাপ হিসেবে। তিনি লেখেন, ওয়া মাআ হাযিহিল হারারাতিল বালিগাহ: এই তীব্র তাপের সঙ্গে সঙ্গে তারা সেখানে আটকে থাকবে, বেরোনোর আশা তারা হারিয়ে ফেলেছে। সে কারণেই আল্লাহ বলেছেন, ইন্নাহা আলাইহিম মু'সাদাহ, অর্থাৎ বন্ধ। তাঁর পাঠে আয়াতটি আগের কথার সঙ্গে নতুন কিছু যোগ করে। আগুন কী করে, তা আগে বলা হয়েছে। এ আয়াত বলে আগুন কী দেয় না, আর তা হলো বেরোনোর পথ। আগুন নিয়ে সা'দী এর বেশি কিছু বলেন না।"
          },
          {
            "en": "The Muyassar takes this verse together with 104:9 and glosses both at once: it is closed over them, in long chains and fetters, so that they do not come out. The chains belong to its reading of the next verse, and are left there. Ma'arif al-Qur'an likewise groups 104:7 to 104:9, but its comment speaks only of the fire reaching the hearts, and it has nothing separate on this verse. So the reading of the closing comes from the Arabic commentators above.",
            "bn": "মুয়াসসার এ আয়াতকে ১০৪:৯ আয়াতের সঙ্গে এক করে দুটোর ব্যাখ্যা একসঙ্গে দেয়: তা তাদের উপর বন্ধ, লম্বা লম্বা শিকল আর বেড়ির মধ্যে, যাতে তারা বেরিয়ে আসতে না পারে। শিকলের কথাটা পরের আয়াতের পাঠের অংশ, তাই সেটা সেখানেই রাখা হলো। মাআরিফুল কুরআনও ১০৪:৭ থেকে ১০৪:৯ পর্যন্ত একসঙ্গে রাখে, তবে তার আলোচনা শুধু হৃদয় পর্যন্ত আগুন পৌঁছানো নিয়ে। এ আয়াত নিয়ে আলাদা কিছু সেখানে নেই। তাই বন্ধ হওয়ার ব্যাখ্যা আসে উপরের আরবি তাফসীরগুলো থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "An Echo From al-Balad",
          "bn": "সূরা আল-বালাদের প্রতিধ্বনি"
        },
        "p": [
          {
            "en": "Both Ibn Kathir and al-Qurtubi send the reader back to Surat al-Balad, and the English abridgement of Ibn Kathir names the verse: 90:20, 'alayhim narun mu'sadah, upon them is a fire closed over. The same two words meet there, 'alayhim and mu'sadah, at the close of another surah. Those commentators explained the word at that earlier point and here only point back to it. What they say at 90:20 was not read for this reflection, so it is not reported here, and that verse is left to its own reading.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই পাঠককে ফেরত পাঠান সূরা আল-বালাদে, আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ আয়াতটির নম্বরও দেয়: ৯০:২০, আলাইহিম নারুম মু'সাদাহ, তাদের উপর থাকবে বন্ধ করে দেওয়া আগুন। সেখানেও এই দুটো শব্দ একসঙ্গে, আলাইহিম আর মু'সাদাহ, আরেকটি সূরার শেষে। এই তাফসীরকারেরা শব্দটির ব্যাখ্যা সেখানেই দিয়েছেন, এখানে শুধু সেদিকে ইশারা করেন। ৯০:২০ আয়াতে তাঁরা কী বলেছেন, এ আলোচনার জন্য তা পড়া হয়নি। তাই তা এখানে জানানো হলো না, আর সে আয়াতকে তার নিজের আলোচনার জন্য রেখে দেওয়া হলো।"
          },
          {
            "en": "The two verses are not worded quite alike. In 90:20 the fire is named in the verse itself, narun, a fire. Here there is only the pronoun -ha, it, which at-Tabari refers back to al-Hutamah; the fire was named two verses earlier, in 104:6. That comparison is our own observation from the wording. On the word they share, Ibn Kathir keeps one gloss for both places: his Arabic gives mutbaqah, closed over, here, and says it was explained that way in Surat al-Balad. Al-Qurtubi points back to the same surah, then adds the further reading, mughlaqah, shut.",
            "bn": "আয়াত দুটির ভাষা পুরোপুরি এক নয়। ৯০:২০ আয়াতে আগুনের নাম আয়াতের ভেতরেই আছে: নারুন, আগুন। এখানে আছে শুধু সর্বনাম -হা, অর্থাৎ তা। তাবারী বলেন, এই সর্বনাম আল-হুতামার দিকে ফেরে। আগুনের নাম এসেছে দুই আয়াত আগে, ১০৪:৬ আয়াতে। ভাষার এই তুলনাটুকু আমাদের নিজেদের পর্যবেক্ষণ। দুই আয়াতে যে শব্দটি একই, ইবন কাসীর দুই জায়গাতেই তার একটিই ব্যাখ্যা রাখেন। তাঁর আরবি তাফসীরে এখানে আছে মুতবাকাহ, অর্থাৎ উপর থেকে বন্ধ, আর তিনি বলেন, সূরা আল-বালাদে এই ব্যাখ্যাই আগে দেওয়া হয়েছে। কুরতুবীও সেই সূরার দিকেই ফেরান, তারপর যোগ করেন অন্য মতটি: মুগলাকাহ, বন্ধ করে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Portrait, Not a Target List",
          "bn": "ছবি আঁকা, নিশানা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names, a fire closed over those whom 104:1 to 104:3 portray by their conduct, and it licenses nothing against any living person or community. It names no tribe, no faction and no neighbour. At-Tabari's 'alayhim points to the mockers and slanderers of the opening verse, a description of deeds, and the article passes no verdict on anyone's end. Judgement over any soul belongs to Allah, and not to a reader of this verse.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা পাঠে আছে: এমন আগুন, যা তাদের উপর বন্ধ, ১০৪:১ থেকে ১০৪:৩ আয়াত যাদের ছবি এঁকেছে তাদের আচরণ দিয়ে। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি এ আয়াত দেয় না। এতে কোনো গোত্র, দল বা প্রতিবেশীর নাম নেই। তাবারীর ব্যাখ্যায় আলাইহিম ইঙ্গিত করে প্রথম আয়াতের খোঁটাদাতা আর নিন্দুকদের দিকে, আর সেটা কাজের বর্ণনা। কারও পরিণতি নিয়ে এ প্রবন্ধ কোনো রায় দেয় না। কোনো মানুষের ব্যাপারে ফয়সালা আল্লাহর, এ আয়াতের পাঠকের নয়।"
          },
          {
            "en": "There is a sharper reason for restraint. The conduct the surah condemns is the mocking look and the slanderous word. A reader who takes this verse and fastens it on a rival, a relative or a group has done with the tongue the very thing 104:1 opened against. The verse is easy to aim outward and hard to aim inward, and only the inward aim fits the surah. The question it leaves is not who is inside, but whether the reader recognises any of the portrait.",
            "bn": "সংযমের পেছনে আরও তীক্ষ্ণ একটা কারণ আছে। সূরাটি যে আচরণের নিন্দা করে, তা হলো খোঁটা দেওয়া দৃষ্টি আর অপবাদের কথা। কোনো পাঠক যদি এ আয়াত তুলে কোনো প্রতিদ্বন্দ্বী, আত্মীয় বা দলের গায়ে সেঁটে দেয়, তবে ১০৪:১ আয়াত যার বিরুদ্ধে শুরু হয়েছিল, জিহ্বা দিয়ে সে ঠিক সেই কাজটাই করল। আয়াতটিকে বাইরের দিকে তাক করা সহজ, নিজের দিকে ফেরানো কঠিন। অথচ সূরার সঙ্গে মেলে কেবল নিজের দিকে ফেরানো। আয়াত যে প্রশ্ন রেখে যায় তা এই নয় যে ভেতরে কারা। প্রশ্ন হলো, ছবিটার কোনো অংশে পাঠক নিজেকে চিনতে পারেন কি না।"
          },
          {
            "en": "Read that way, the image of a shut door turns back on the reader's present. The man of 104:3 thought his wealth would keep him forever; the surah's answer ends here, with a door that does not open. Every habit the portrait describes is still, for the reader, a door that can be walked through the other way: a remark withdrawn, a name restored, wealth spent rather than counted. The verse speaks of a closing. The reader, while reading it, is still among doors that open.",
            "bn": "এভাবে পড়লে বন্ধ দরজার ছবিটা পাঠকের বর্তমানের দিকে ফিরে আসে। ১০৪:৩ আয়াতের লোকটি ভেবেছিল তার সম্পদ তাকে চিরকাল টিকিয়ে রাখবে। সূরার জবাব শেষ হয় এখানে, এমন এক দরজায়, যা আর খোলে না। ছবিতে যে অভ্যাসগুলোর কথা আছে, পাঠকের জন্য সেগুলোর প্রতিটি এখনো এমন দরজা, যা দিয়ে উল্টো দিকে হেঁটে বেরোনো যায়: ফিরিয়ে নেওয়া একটা কথা, ফিরিয়ে দেওয়া কারও সুনাম, গুনে না রেখে খরচ করা সম্পদ। আয়াতটি বন্ধ হওয়ার কথা বলে। আর পাঠক, যতক্ষণ তা পড়ছেন, ততক্ষণ এখনো খোলা দরজার মাঝেই আছেন।"
          }
        ]
      }
    ]
  },
  "104:9": {
    "sections": [
      {
        "h": {
          "en": "The Phrase That Finishes 104:8",
          "bn": "আগের আয়াতের বাকি অংশ"
        },
        "p": [
          {
            "en": "Fi 'amadin mumaddadah: in extended columns. The verse has three Arabic words and no verb. It opens with fi, in, so it cannot stand by itself; it completes the sentence begun in 104:8, indeed, it will be closed down upon them. The closing itself, and the word mu'sadah, have their own reflection there. What is left for this verse is the last detail the surah gives: columns, and the fact that they have been stretched out. After that the surah is over.",
            "bn": "ফী আমাদিম মুমাদ্দাদাহ: লম্বা করে দেওয়া স্তম্ভে। আয়াতে আরবি শব্দ তিনটি, কোনো ক্রিয়া নেই। শুরু হয়েছে 'ফী' দিয়ে, অর্থ 'মধ্যে' বা 'ভেতরে'। তাই এটি একা দাঁড়াতে পারে না। ১০৪:৮ আয়াতে যে বাক্য শুরু হয়েছিল, নিশ্চয়ই তা তাদের উপর বন্ধ করে দেওয়া হবে, সেটি এখানে এসে পূর্ণ হয়। বন্ধ হওয়ার কথা আর মু'সাদাহ শব্দের ব্যাখ্যা সেই আয়াতের আলোচনাতেই আছে। এ আয়াতের ভাগে পড়েছে সূরার শেষ তথ্যটুকু: স্তম্ভ, আর সেগুলোকে লম্বা করে দেওয়া হয়েছে। এরপর সূরা শেষ।"
          },
          {
            "en": "How the phrase joins on is where the commentators part. If the people are in the columns, the columns are what holds them. If the shutting is done by means of columns, they are what keeps the doors closed. And if the columns are something in the Fire used to punish, they are neither. At-Tabari says openly that the people of interpretation differed over the meaning, and the later books carry the same spread of answers. The sections below set them out in turn, each with the names these books give.",
            "bn": "বাক্যের সঙ্গে এই অংশটুকু কীভাবে জুড়বে, তাফসীরকারদের পথ আলাদা হয় সেখানেই। মানুষগুলো যদি স্তম্ভের ভেতরে থাকে, তবে স্তম্ভই তাদের আটকে রাখে। বন্ধ করার কাজটা যদি স্তম্ভ দিয়ে হয়, তবে স্তম্ভ দরজা এঁটে রাখে। আর স্তম্ভ যদি আগুনের ভেতরে শাস্তির কোনো উপকরণ হয়, তবে এ দুটোর কোনোটাই নয়। তাবারী খোলাখুলি বলেন, এর অর্থ নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ হয়েছে। পরের গ্রন্থগুলোতেও উত্তরগুলো এভাবেই ছড়িয়ে আছে। নিচে একে একে সেগুলো এল, সঙ্গে সেই নামগুলো, যা এসব গ্রন্থে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "'Amad or 'Umud, Both Recited",
          "bn": "আমাদ ও উমুদ, দুটোই পঠিত"
        },
        "p": [
          {
            "en": "The word for columns is recited in two ways. Al-Qurtubi and al-Baghawi say that Hamzah, al-Kisa'i and Abu Bakr, whom al-Qurtubi cites as narrating from 'Asim, read 'umud, with a damma on the first two letters; al-Baghawi adds that the others read 'amad, with two fathas. At-Tabari describes the same split by city: most reciters of Madinah and Basra with the fathas, most of Kufa with the dammas. He calls both well-known recitations and sound forms of the language, and says that whichever of them a reciter uses, he is correct.",
            "bn": "স্তম্ভ বোঝানো শব্দটি দুভাবে তিলাওয়াত করা হয়। কুরতুবী ও বাগাভী জানান, হামযা, কিসাঈ এবং আবু বকর পড়েছেন 'উমুদ', প্রথম দুই হরফে পেশ দিয়ে। কুরতুবীর ভাষায় এই আবু বকর পড়েছেন আসিমের সূত্রে। বাগাভী যোগ করেন, বাকিরা পড়েছেন 'আমাদ', দুই যবর দিয়ে। তাবারী একই ভাগটা দেখান শহর ধরে: মদিনা ও বসরার অধিকাংশ কারী যবর দিয়ে, কুফার অধিকাংশ পেশ দিয়ে। তাঁর মতে দুটোই সুপরিচিত কিরাআত, ভাষার দিক থেকেও দুটোই শুদ্ধ। কারী যেটাই পড়ুন, তিনি সঠিক।"
          },
          {
            "en": "The two forms do not pull the meaning apart. Both are plurals. Al-Farra', quoted by al-Qurtubi and al-Baghawi, takes them as two plurals of 'amud, a column; Abu 'Ubaydah takes the word as the plural of 'imad, a support. Al-Qurtubi adds that Abu 'Ubayd and Abu Hatim preferred the fathas, by comparison with 13:2, where the heavens are raised without 'amad that you see and, he says, all agree on that vowelling. A preference of that kind concerns the sound. It does not cancel the other recitation.",
            "bn": "দুই রূপে অর্থ আলাদা হয়ে যায় না। দুটোই বহুবচন। কুরতুবী ও বাগাভী ফাররার কথা আনেন: দুটোই 'আমূদ' বা স্তম্ভ শব্দের বহুবচন। আবু উবায়দার মতে শব্দটি 'ইমাদ' বা অবলম্বন শব্দের বহুবচন। কুরতুবী আরও জানান, আবু উবাইদ ও আবু হাতিম যবরের পাঠটি পছন্দ করেছেন ১৩:২ আয়াতের সঙ্গে মিলিয়ে। সেখানে আসমান উঁচু করা হয়েছে এমন কোনো 'আমাদ' ছাড়া, যা তোমরা দেখতে পাও, আর তাঁর কথায় সেখানে যবর নিয়ে সবাই একমত। এ ধরনের পছন্দ উচ্চারণের ব্যাপার। এতে অন্য কিরাআতটি বাতিল হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word From House and Sky",
          "bn": "ঘর আর আকাশের চেনা শব্দ"
        },
        "p": [
          {
            "en": "Before it is a word about the Fire, 'amud is a word about a house. Al-Qurtubi quotes al-Jawhari, who begins his entry with the column of the house and then gives its plurals, and he quotes Abu 'Ubaydah: an 'amud is any long piece of wood or iron, and it is a base for building, as an 'imad is. He also gives the verb: to prop a thing is to set it up on a support it can lean on. In ordinary use, then, a column is what keeps a roof over people.",
            "bn": "আগুনের প্রসঙ্গে আসার আগে 'আমূদ' ঘরেরই শব্দ। কুরতুবী জাওহারীর কথা আনেন। জাওহারী শুরু করেন ঘরের খুঁটি দিয়ে, তারপর শব্দটির বহুবচনগুলো বলেন। কুরতুবী আবু উবায়দার কথাও আনেন: কাঠ বা লোহার যেকোনো লম্বা খণ্ডই আমূদ, আর 'ইমাদ'-এর মতো এটিও দালানের ভিত্তি। এর ক্রিয়াটিও তিনি দেন: কোনো জিনিসে খুঁটি লাগানো মানে এমন অবলম্বনে দাঁড় করানো, যার উপর তা ভর দিতে পারে। অর্থাৎ সাধারণ ব্যবহারে স্তম্ভের কাজ মানুষের মাথার উপর ছাদটা ধরে রাখা।"
          },
          {
            "en": "The Qur'an uses 'amad in only two other places, and both look up. In 13:2 and 31:10 the heavens stand without columns that you see; the two ways of hearing that phrase are in the reflections on those verses. What follows is our own observation, not a commentator's. In those verses columns are named so that we notice a mercy: a roof over everyone, with no support in sight. Here they are named over people who have been shut in. The man of 104:3 supposed his wealth would hold him up for good, and the last support his surah mentions is one that gives no shelter.",
            "bn": "কুরআনে 'আমাদ' শব্দটি এসেছে আর মাত্র দুই জায়গায়, দুটোতেই দৃষ্টি উপরের দিকে। ১৩:২ ও ৩১:১০ আয়াতে আসমান দাঁড়িয়ে আছে এমন স্তম্ভ ছাড়া, যা তোমরা দেখতে পাও। কথাটা যে দুভাবে বোঝা হয়, তা ওই আয়াতগুলোর আলোচনায় আছে। এরপরের কথাটুকু আমাদের নিজেদের পর্যবেক্ষণ, কোনো তাফসীরকারের নয়। ওই দুই আয়াতে স্তম্ভের নাম আসে একটা রহমত চোখে ধরিয়ে দিতে: সবার মাথার উপর ছাদ, অথচ কোনো খুঁটি দেখা যায় না। আর এখানে নামটা আসে এমন লোকদের প্রসঙ্গে, যাদের আটকে দেওয়া হয়েছে। ১০৪:৩ আয়াতের লোকটি ভেবেছিল, সম্পদ তাকে চিরকাল ধরে রাখবে। তার সূরায় শেষ যে অবলম্বনের কথা আসে, তা কোনো আশ্রয় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Columns That Hold the Gates",
          "bn": "যে স্তম্ভ দরজা এঁটে রাখে"
        },
        "p": [
          {
            "en": "On one reading the columns belong to the shutting. At-Tabari reports it first, from some whom he does not name: closed and covered over them by means of extended columns. Al-Qurtubi opens with the same sense and credits it to Ibn Mas'ud (RA). He then cites al-Qushayri, who says that most hold the columns to be the pegs of the covers that are closed over the people of the Fire. Al-Baghawi passes on the same explanation under it is said, without a name.",
            "bn": "এক ব্যাখ্যায় স্তম্ভগুলো বন্ধ করার কাজেরই অংশ। তাবারী এটিই আগে আনেন, একদল ব্যাখ্যাকারের কথা হিসেবে, নাম না বলে: লম্বা স্তম্ভ দিয়ে তাদের উপর তা বন্ধ ও ঢাকা। কুরতুবীও শুরু করেন এই অর্থ দিয়ে এবং একে ইবন মাসউদ (রাঃ)-এর কথা বলে জানান। এরপর তিনি কুশাইরীর কথা আনেন: অধিকাংশের মতে এ স্তম্ভগুলো হলো সেই ঢাকনাগুলোর কীলক, যা আগুনের অধিবাসীদের উপর বন্ধ করা হয়। বাগাভী একই ব্যাখ্যা আনেন 'বলা হয়েছে' বলে, কারও নাম ছাড়া।"
          },
          {
            "en": "Others say it in terms of doors. Muqatil, in al-Baghawi, says that the gates are closed over them and then made fast with pegs, so that no gate is opened to them. As-Sa'di places the columns behind the gates, stretched out so that the people do not come out, and he continues in the words of 32:20: whenever they want to come out of it, they are returned to it. Ibn Kathir carries a report through 'Ikrimah in which Ibn 'Abbas (RA) says that it is the gates themselves that are extended.",
            "bn": "অন্যরা কথাটা বলেন দরজার ভাষায়। বাগাভীর গ্রন্থে মুকাতিল বলেন, দরজাগুলো তাদের উপর বন্ধ করা হয়, তারপর কীলক দিয়ে এঁটে দেওয়া হয়, ফলে কোনো দরজা তাদের জন্য খোলে না। সা'দীর মতে স্তম্ভগুলো থাকে দরজার পেছনে, লম্বা করে দেওয়া, যাতে তারা বেরিয়ে আসতে না পারে। এরপর তিনি ৩২:২০ আয়াতের ভাষায় কথা চালিয়ে যান: যখনই তারা সেখান থেকে বের হতে চাইবে, তাদের সেখানেই ফিরিয়ে দেওয়া হবে। ইবন কাসীর ইকরিমার সূত্রে একটি বর্ণনা আনেন। তাতে ইবন আব্বাস (রাঃ) বলেন, লম্বা করে দেওয়া বলতে দরজাগুলোকেই বোঝানো হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Columns That Hold the People",
          "bn": "যে স্তম্ভের ভেতরে মানুষ"
        },
        "p": [
          {
            "en": "On a second reading the small word in keeps its plain sense, and the people are inside the columns. At-Tabari gives it from Ibn 'Abbas (RA) through a family chain: He made them enter columns, which were then stretched over them with a support; the report also mentions chains, and the gates being shut by them. Ibn Zayd, also in at-Tabari, has them held inside the columns too. Ibn Kathir and al-Baghawi carry the report of Ibn 'Abbas (RA), al-Baghawi in a shorter form. Al-Jalalayn turns the picture round: the Fire is inside the columns.",
            "bn": "দ্বিতীয় ব্যাখ্যায় 'ফী' তার সোজা অর্থেই থাকে: মানুষগুলো স্তম্ভের ভেতরে। তাবারী এটি এক পারিবারিক সনদে ইবন আব্বাস (রাঃ) থেকে আনেন: আল্লাহ তাদের স্তম্ভের ভেতরে ঢোকালেন, তারপর সেগুলো অবলম্বনসহ তাদের উপর টেনে দেওয়া হলো। বর্ণনাটিতে শিকলের কথাও আছে, আর আছে তা দিয়ে দরজাগুলো বন্ধ করার কথা। তাবারীর গ্রন্থে ইবন যায়দও বলেন, তারা স্তম্ভের ভেতরেই আটকানো। ইবন কাসীর ও বাগাভীও ইবন আব্বাস (রাঃ)-এর বর্ণনাটি আনেন, বাগাভী একটু ছোট করে। জালালাইন ছবিটা উল্টো দিক থেকে দেখে: আগুনটাই স্তম্ভগুলোর ভেতরে।"
          },
          {
            "en": "Close to this are those who hear columns as a word for bonds. Al-Qurtubi has Ibn 'Abbas (RA) say that the extended columns are shackles on their necks, and Abu Salih that they are fetters on their feet; in Ibn Kathir, Abu Salih's words are simply the long fetters. Al-Muyassar follows this line: in long chains and shackles, so that they do not come out. So several explanations stand under the name of Ibn 'Abbas (RA) in these books, and we report each as it is given, without merging them.",
            "bn": "এর কাছাকাছি আছেন তাঁরা, যাঁদের কাছে স্তম্ভ মানে বাঁধন। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, লম্বা স্তম্ভ হলো তাদের গলার বেড়ি। আবু সালিহের মতে তা তাদের পায়ের শিকল। ইবন কাসীরের গ্রন্থে আবু সালিহের কথাটা শুধু 'লম্বা শিকল'। মুয়াসসারও এ পথেই চলে: লম্বা লম্বা শিকল আর বেড়িতে, যাতে তারা সেখান থেকে বেরোতে না পারে। দেখা যাচ্ছে, এসব গ্রন্থে ইবন আব্বাস (রাঃ)-এর নামে একাধিক ব্যাখ্যা আছে। যেটা যেভাবে এসেছে, আমরা সেভাবেই জানালাম, মিলিয়ে এক করে দিলাম না।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Chooses, Then Stops",
          "bn": "বেছে নিয়েও তাবারী থেমে যান"
        },
        "p": [
          {
            "en": "The third reading comes from Qatada. We used to be told, he says in at-Tabari, that they are columns by which they are punished in the Fire; al-Baghawi has him say, it has reached us. He does not say who told him. Ibn Kathir also lists two short answers about what the columns are made of: 'Atiyyah al-'Awfi says iron, and as-Suddi says fire. Neither answer says what the columns are for, so either could sit beside any of the three readings.",
            "bn": "তৃতীয় ব্যাখ্যাটি কাতাদার। তাবারীর গ্রন্থে তিনি বলেন, আমাদের বলা হতো, এগুলো এমন স্তম্ভ, যা দিয়ে আগুনে তাদের শাস্তি দেওয়া হয়। বাগাভীর গ্রন্থে তাঁর কথা শুরু হয় 'আমাদের কাছে পৌঁছেছে' দিয়ে। কার কাছে শুনেছেন, তা তিনি বলেন না। স্তম্ভগুলো কিসের তৈরি, তা নিয়ে ইবন কাসীর আরও দুটি ছোট উত্তর আনেন: আতিয়্যা আল-আওফী বলেন লোহার, সুদ্দী বলেন আগুনের। স্তম্ভের কাজ কী, এ দুই উত্তরে তা বলা নেই। তাই তিনটি ব্যাখ্যার যেকোনোটির পাশেই এগুলো বসতে পারে।"
          },
          {
            "en": "At-Tabari prefers this third reading, and al-Qurtubi and Ibn Kathir both record that he chose it. What he writes next deserves as much attention as the choice. Allah knows best, he says, how He punishes them with the columns; no report has come to us that settles the description, and no proof has been set up for us by which we could grasp it, so nothing is to be said about it beyond what he has said. A commentator who has just set out the differing opinions tells his reader where knowledge ends.",
            "bn": "তাবারী এই তৃতীয় ব্যাখ্যাটিই প্রাধান্য দেন। তিনি যে এটি বেছে নিয়েছেন, কুরতুবী ও ইবন কাসীর দুজনেই তা জানান। তবে এরপর তিনি যা লেখেন, তা তাঁর বাছাইয়ের মতোই মনোযোগের দাবি রাখে। তিনি বলেন, আল্লাহ এগুলো দিয়ে তাদের কীভাবে শাস্তি দেন, তা আল্লাহই ভালো জানেন। এর বিবরণ নিয়ে চূড়ান্ত কোনো বর্ণনা আমাদের কাছে আসেনি, এমন কোনো দলিলও রাখা হয়নি, যা দিয়ে আমরা তা বুঝতে পারি। তাই যতটুকু তিনি বললেন, তার বেশি বলার কিছু নেই। এতগুলো মত একত্র করার পর একজন তাফসীরকার পাঠককে দেখিয়ে দিচ্ছেন, জানার সীমা কোথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Long in Measure, or in Time",
          "bn": "দৈর্ঘ্যে লম্বা, নাকি সময়ে"
        },
        "p": [
          {
            "en": "The last word of the surah is mumaddadah, stretched out. Al-Baghawi's commentary takes it as a description of the columns, lengthened, and gives a reason for the detail: a long one is set more firmly than a short one. Al-Qurtubi passes on a similar thought about long chains, tighter and firmer than short ones, with it is said and no name. In the same way he passes on a reading that leaves the columns behind: in a stretched-out age, meaning that it has no end.",
            "bn": "সূরার শেষ শব্দ মুমাদ্দাদাহ, অর্থাৎ টেনে লম্বা করা। বাগাভীর তাফসীরে এটি স্তম্ভের বিশেষণ, মানে দীর্ঘ করে দেওয়া। এ কথা বলার কারণও সেখানে আছে: ছোটটির চেয়ে লম্বাটি বেশি শক্ত হয়ে গেঁথে থাকে। লম্বা শিকল নিয়ে কাছাকাছি একটি কথা কুরতুবীও আনেন, 'বলা হয়েছে' বলে, কারও নাম ছাড়া: খাটো শিকলের চেয়ে তা বেশি আঁটসাঁট, বেশি মজবুত। একইভাবে নাম ছাড়া তিনি আরেকটি ব্যাখ্যাও আনেন। তাতে স্তম্ভের ছবিটাই আর থাকে না: লম্বা করে দেওয়া এক কালে, অর্থাৎ যার শেষ নেই।"
          },
          {
            "en": "The root of this word, m-d-d, meets wealth elsewhere in the Qur'an, and the comparison here is ours. In 74:12 a man is given wealth stretched wide, and the word is mamdud. In 19:77 another man boasts that he will surely be given wealth and children, and 19:79 answers with kalla, as 104:4 does, and says that the punishment will be extended for him. In this surah a man gathers wealth and expects it to make him last. What is described as stretched out at the end is not his money, and not his life.",
            "bn": "এ শব্দের মূল ম-দ-দ কুরআনের অন্য জায়গাতেও সম্পদের কথার সঙ্গে আসে। এই তুলনাটুকু আমাদের নিজেদের। ৭৪:১২ আয়াতে একজনকে দেওয়া হয়েছে ছড়ানো বিপুল সম্পদ, শব্দটি সেখানে মামদূদ। ১৯:৭৭ আয়াতে আরেকজন বড়াই করে বলে, তাকে সম্পদ আর সন্তান দেওয়া হবেই। ১৯:৭৯ তার জবাব দেয় 'কাল্লা' দিয়ে, ঠিক ১০৪:৪ আয়াতের মতো, আর বলে, তার জন্য শাস্তি দীর্ঘ করা হবে। এ সূরার লোকটি সম্পদ জমায় আর আশা করে, সম্পদ তাকে টিকিয়ে রাখবে। শেষে যা লম্বা করে দেওয়ার কথা আসে, তা তার টাকাও নয়, তার জীবনও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What No One May Conclude",
          "bn": "যে সিদ্ধান্ত কারও হাতে নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi also brings a report here from Abu Hurayrah (RA), from the Prophet ﷺ, about the closing of the Fire and its columns. His text names no collection and gives no grading, so only its existence is noted and nothing above rests on it. The other commentaries read here attach no words of the Prophet ﷺ to this verse, and no occasion of revelation. The explanations set out above are those of Companions, early scholars and commentators, and at-Tabari has already said how far they can take us.",
            "bn": "কুরতুবী এখানে আবু হুরায়রা (রাঃ)-এর সূত্রে নবী ﷺ থেকে একটি বর্ণনাও আনেন। এর বিষয় আগুন বন্ধ করা আর তার স্তম্ভ। তাঁর লেখায় কোনো হাদীসগ্রন্থের নাম নেই, মানও উল্লেখ নেই। তাই শুধু এটুকু জানানো হলো যে বর্ণনাটি আছে। উপরের কোনো কথাই এর উপর দাঁড়িয়ে নেই। এখানে পড়া অন্য তাফসীরগুলো এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো কথা জুড়ে দেয়নি, নাযিলের কোনো উপলক্ষও বলেনি। উপরের ব্যাখ্যাগুলো সাহাবি, প্রথম যুগের আলিম ও তাফসীরকারদের। সেগুলো আমাদের কতদূর নিয়ে যেতে পারে, তাবারী তা আগেই বলে দিয়েছেন।"
          },
          {
            "en": "One more thing needs saying plainly. The verse describes what it describes, an end for the conduct drawn in 104:1 to 104:3, and it licenses nothing against any living person or community. It gives nobody the right to decide who will be there, to wish it on a rival, or to frighten a child or a grieving family with pictures of it. The verse itself is three words long. Whoever adds details of their own to it is saying more than it says, and more than at-Tabari was willing to say.",
            "bn": "আরও একটি কথা সোজাসুজি বলা দরকার। আয়াতটি যা বলে, তা-ই বলে: ১০৪:১ থেকে ১০৪:৩ আয়াতে আঁকা আচরণের পরিণতি। এটি জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। কে সেখানে থাকবে, তা ঠিক করার অধিকার এ আয়াত কাউকে দেয় না। প্রতিপক্ষের জন্য এ পরিণতি চাওয়ার অধিকারও দেয় না, এর ছবি এঁকে কোনো শিশু বা শোকার্ত পরিবারকে ভয় দেখানোর অধিকারও না। আয়াতে শব্দ মাত্র তিনটি। এর সঙ্গে যে নিজের থেকে বাড়তি বিবরণ জোড়ে, সে আয়াতের চেয়ে বেশি বলে, তাবারী যতটুকু বলতে রাজি ছিলেন, তার চেয়েও বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Column Worth Leaning On",
          "bn": "ভর দেওয়ার মতো খুঁটি"
        },
        "p": [
          {
            "en": "The word 'amud, met above, also has a gentler home. In a long report in at-Tirmidhi (2616), which he calls hasan sahih, Mu'adh ibn Jabal (RA) asks for a deed that will admit him to Paradise and keep him far from the Fire. The Prophet ﷺ tells him, among other things, that charity puts out sins, that the 'amud of the whole matter is the prayer, and that the tongue must be held back. Parts of its wording are in the reflections on 32:16 and on 23:1 to 23:3. No commentary read here ties it to this surah; the link is ours.",
            "bn": "উপরে আসা 'আমূদ' শব্দটির আরেকটি কোমল ঠিকানা আছে। তিরমিযীর (২৬১৬) একটি দীর্ঘ বর্ণনা, তিনি নিজে একে হাসান সহীহ বলেছেন। তাতে মুআয ইবন জাবাল (রাঃ) এমন আমলের কথা জানতে চান, যা তাঁকে জান্নাতে নেবে আর আগুন থেকে দূরে রাখবে। নবী ﷺ তাঁকে যা যা বলেন, তার মধ্যে আছে: সদকা গুনাহ নিভিয়ে দেয়, পুরো বিষয়টির 'আমূদ' বা খুঁটি হলো নামায, আর জিহ্বাকে সংযত রাখতে হবে। এর কিছু অংশের ভাষা আছে ৩২:১৬ আর ২৩:১ থেকে ২৩:৩ আয়াতের আলোচনায়। এখানে পড়া কোনো তাফসীর একে এ সূরার সঙ্গে জোড়েনি, যোগটা আমাদের।"
          },
          {
            "en": "Set that answer beside the man of this surah and it meets him point by point: a tongue that jabbed, wealth gathered and counted, and nothing firm to stand on. Each has its remedy, and all of them are open today. The servants of the Most Merciful ask in 25:65 for the punishment of Hell to be turned away from them, and 39:53 forbids despair of Allah's mercy. A reader frightened by this verse can do both tonight: ask, and hope. Then, tomorrow, mend one thing the tongue or the hand has done.",
            "bn": "এ জবাবটা সূরার লোকটির পাশে রাখুন, একে একে মিলে যায়: যে জিহ্বা খোঁচা দিত, যে সম্পদ শুধু জমানো আর গোনা হয়েছে, আর দাঁড়ানোর মতো শক্ত কিছু না থাকা। প্রতিটিরই প্রতিকার আছে, আর সব কটিই আজ খোলা। ২৫:৬৫ আয়াতে দয়াময়ের বান্দারা চান, জাহান্নামের শাস্তি যেন তাঁদের থেকে ফিরিয়ে দেওয়া হয়। আর ৩৯:৫৩ আল্লাহর রহমত থেকে নিরাশ হতে নিষেধ করে। এ আয়াত পড়ে যাঁর ভয় লাগছে, তিনি আজ রাতেই দুটো কাজ করতে পারেন: চাওয়া, আর আশা রাখা। তারপর কাল জিহ্বা বা হাতের করা একটা ভুল শুধরে নেওয়া।"
          }
        ]
      }
    ]
  }
});
