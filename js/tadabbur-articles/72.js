/**
 * Tadabbur long-form articles — surah 72.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "72:1": {
    "sections": [
      {
        "h": {
          "en": "A Surah That Opens With Say",
          "bn": "‘বলুন’ দিয়ে যে সূরার শুরু"
        },
        "p": [
          {
            "en": "Qul uhiya ilayya annahu stama'a nafarun mina l-jinni fa-qalu inna sami'na qur'anan 'ajaba: say, it has been revealed to me that a company of the jinn listened, and they said, we have heard a wondrous recitation. Al-Qurtubi notes that the surah is Makkan by everyone's account. It opens with a command to speak. Ibn Kathir reads it as Allah ordering His Messenger to tell his people that the jinn listened to the Qur'an, believed in it, affirmed its truth and yielded to it.",
            "bn": "কুল উহিয়া ইলাইয়া আন্নাহুসতামাআ নাফারুম মিনাল জিন্নি ফাকালূ ইন্না সামি'না কুরআনান আজাবা: বলুন, আমার কাছে ওহী এসেছে যে, জ্বিনদের একটি দল কান পেতে শুনেছে, তারপর বলেছে, আমরা এক আশ্চর্য কুরআন শুনেছি। কুরতুবী জানান, সূরাটি সবার মতেই মক্কী। এর প্রথম শব্দই কথা বলার আদেশ। ইবন কাসীরের ব্যাখ্যায়, আল্লাহ তাঁর রাসূলকে বলছেন নিজের কওমকে জানিয়ে দিতে: জ্বিনেরা কুরআন শুনেছে, তাতে ঈমান এনেছে, একে সত্য বলে মেনেছে, আর এর সামনে মাথা নত করেছে।"
          },
          {
            "en": "As-Sa'di names the audience: say, O Messenger, to the people. What follows the command is not something the Prophet ﷺ had seen for himself. Al-Qurtubi glosses the verb as Allah revealing to him, on the tongue of Jibril, that a company of jinn had listened to him, and adds that he had no knowledge of it before the revelation came; this, he says, is the view of Ibn 'Abbas (RA) and others. The report at-Tabari gives from Ibn 'Abbas on this verse ends with the line: what was revealed to him was the speech of the jinn.",
            "bn": "কাদের বলতে হবে, সা'দী তা স্পষ্ট করে দেন: হে রাসূল, মানুষকে বলুন। আদেশের পরে যে খবর আসে, তা নবী ﷺ নিজের চোখে দেখে বলেননি। কুরতুবী ক্রিয়াটির ব্যাখ্যা দেন এভাবে: আল্লাহ জিবরীলের মুখে তাঁকে জানালেন যে একদল জ্বিন তাঁর তিলাওয়াত শুনেছে। সঙ্গে যোগ করেন, ওহী আসার আগে তিনি এ বিষয়ে কিছুই জানতেন না, আর ইবন আব্বাস (রাঃ) ও অন্যদের মত এটাই। এ আয়াতে তাবারী ইবন আব্বাস থেকে যে বর্ণনা আনেন, তার শেষ কথাটা হলো: তাঁর কাছে ওহী হিসেবে এসেছিল জ্বিনদের কথাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Abi 'Abla's Reading",
          "bn": "ইবন আবী আবলার কিরাআত"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a variant on the first verb. The common reading is uhiya, the passive of awha, to reveal. Ibn Abi 'Abla read it on the older form: Arabic says both awha ilayhi and waha ilayhi, and in the passive of the simpler verb the opening w turns into a hamza. Al-Qurtubi compares wa-idha r-rusulu uqqitat in 77:11, where the same change has happened to a word from waqt, time. The meaning does not move; the reading shows the verb resting on a root that also has a plainer form.",
            "bn": "প্রথম ক্রিয়াটির একটি ভিন্ন পাঠ কুরতুবী উল্লেখ করেন। প্রচলিত পাঠ উহিয়া, আওহা অর্থাৎ ওহী পাঠানো থেকে কর্মবাচ্য। ইবন আবী আবলা পড়েছেন মূল রূপের উপর। আরবীতে আওহা ইলাইহি আর ওয়াহা ইলাইহি দুটোই বলা হয়। সহজ ক্রিয়াটির কর্মবাচ্যে শুরুর ওয়াও হামযায় বদলে যায়। কুরতুবী তুলনা টানেন ৭৭:১১ আয়াতের ওয়া ইযার রুসুলু উক্কিতাত দিয়ে। সেখানে ওয়াক্ত, অর্থাৎ সময় থেকে আসা শব্দে একই বদল ঘটেছে। অর্থ এতে নড়ে না। পাঠটি শুধু দেখায়, ক্রিয়াটির ধাতুর একটি সরল রূপও আছে।"
          },
          {
            "en": "Nafar, Ma'arif al-Qur'an explains, is used for a group of three to ten, and it adds that these jinn are said to have been nine, from a place called Nasibin. At-Tabari supplies the object of the listening: they listened to this Qur'an, then said to their people, once they had heard it, the words that follow. The Muyassar puts the whole clause in the Prophet's own voice: a company of jinn listened to my recitation of the Qur'an. The verse itself names no place, no hour and no number. Those details come from the reports below.",
            "bn": "মাআরিফুল কুরআন জানায়, নাফার শব্দটি তিনজন থেকে দশজনের দলের জন্য ব্যবহৃত হয়। সঙ্গে বলে, এই জ্বিনেরা নাসীবীন নামের জায়গার নয়জন ছিল বলে বর্ণিত আছে। কী শুনেছিল, তাবারী তা জুড়ে দেন: তারা শুনেছিল এই কুরআন, আর শোনার পর নিজেদের লোকদের গিয়ে পরের কথাগুলো বলেছিল। মুয়াসসার পুরো বাক্যটা নবীর নিজের মুখে বসিয়ে দেয়: একদল জ্বিন আমার কুরআন তিলাওয়াত মন দিয়ে শুনেছে। আয়াত নিজে কোনো জায়গা, সময় বা সংখ্যার নাম নেয় না। এসব খুঁটিনাটি আসে নিচের বর্ণনাগুলো থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Known Only Through Revelation",
          "bn": "জানলেন কেবল ওহীর মাধ্যমে"
        },
        "p": [
          {
            "en": "Al-Qurtubi asks the question directly: did the Prophet ﷺ see them or not? The apparent sense of the Qur'an, he says, is that he did not, because of the word istama'a, listened, here, and because of 46:29, where Allah turned a company of jinn towards him to listen to the Qur'an. Ma'arif al-Qur'an draws the same lesson from the opening words: say, it has been revealed to me shows that he did not see the group who heard him recite, and that Allah informed him by revealing this surah.",
            "bn": "কুরতুবী সরাসরি প্রশ্ন তোলেন: নবী ﷺ কি তাদের দেখেছিলেন? তাঁর মতে কুরআনের বাহ্যিক অর্থ বলে, দেখেননি। প্রমাণ এখানকার ইসতামাআ, অর্থাৎ কান পেতে শুনল শব্দটি। আরেক প্রমাণ ৪৬:২৯, যেখানে আল্লাহ একদল জ্বিনকে কুরআন শোনার জন্য তাঁর দিকে ফিরিয়ে দিয়েছিলেন। মাআরিফুল কুরআন সূরার প্রথম কথাগুলো থেকেই একই শিক্ষা নেয়। ‘বলুন, আমার কাছে ওহী এসেছে’ কথাটি দেখায়, যে দলটি তাঁর তিলাওয়াত শুনেছিল তাদের তিনি দেখেননি। আল্লাহ এই সূরা নাযিল করেই তাঁকে খবরটা দিয়েছেন।"
          },
          {
            "en": "Then the report. Sahih Muslim 449 and Jami' at-Tirmidhi 3323, both from Ibn 'Abbas (RA) through Sa'id ibn Jubayr, open with his statement that the Messenger of Allah ﷺ did not recite the Qur'an to the jinn and did not see them. At-Tirmidhi grades his version hasan sahih. These are the two collections al-Qurtubi names, and Ma'arif adds al-Bukhari. Al-Bukhari's versions, 773 and 4921 in the Dar-us-Salam numbering, tell the same journey by the same chain, but the opening sentence about not reciting and not seeing is absent from both.",
            "bn": "এবার বর্ণনা। সহীহ মুসলিম ৪৪৯ আর জামে তিরমিযী ৩৩২৩, দুটোই ইবন আব্বাস (রাঃ) থেকে সাঈদ ইবন জুবাইরের সূত্রে এসেছে। দুটোর শুরুতেই তাঁর কথা: আল্লাহর রাসূল ﷺ জ্বিনদের কুরআন পড়ে শোনাননি, তাদের দেখেনওনি। তিরমিযী তাঁর বর্ণনাকে হাসান সহীহ বলেছেন। কুরতুবী এই দুই সংকলনের নামই নেন, মাআরিফুল কুরআন বুখারীর নামও যোগ করে। দারুস সালাম ক্রমে বুখারীর ৭৭৩ ও ৪৯২১ নম্বরে একই সূত্রে একই সফরের কথা আছে। কিন্তু না পড়ে শোনানো আর না দেখার ওই প্রথম বাক্যটি দুটির কোনোটিতেই নেই।"
          },
          {
            "en": "The narration's story, in brief: the jinn, barred from the news of the sky, searched east and west and came upon him at Nakhla, on the road to the 'Ukaz market, leading his Companions in the dawn prayer. 72:8 quotes al-Bukhari's wording of it in full. At-Tabari adds a report from ad-Dahhak: the Prophet ﷺ did not know of them and did not sense that they had been turned towards him until Allah revealed this verse. That is the commentators' point, and it is no lack in him. 72:26 and 72:27 say Allah shows His unseen to a messenger He chooses.",
            "bn": "বর্ণনার কাহিনি সংক্ষেপে এই: আকাশের খবর থেকে বাধা পেয়ে জ্বিনেরা পূর্ব-পশ্চিম খুঁজে বেড়াল, আর উকায বাজারের পথে নাখলায় তাঁকে পেল, তিনি তখন সাহাবীদের নিয়ে ফজরের নামাজ পড়াচ্ছিলেন। ৭২:৮ আয়াতের লেখায় বুখারীর ভাষ্য পুরোটা উদ্ধৃত আছে। তাবারী দাহহাক থেকে আরেকটি বর্ণনা আনেন: আল্লাহ এ আয়াত নাযিল না করা পর্যন্ত নবী ﷺ তাদের কথা জানতেন না, তাদের যে তাঁর দিকে ফেরানো হয়েছে, তাও টের পাননি। তাফসীরকারদের কথাটা এটাই, আর এতে তাঁর কোনো কমতি নেই। ৭২:২৬ ও ৭২:২৭ বলে, আল্লাহ তাঁর গায়েবের খবর দেন তাঁর বেছে নেওয়া রাসূলকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Report Is Not Like Seeing",
          "bn": "শোনা খবর চোখে দেখার মতো নয়"
        },
        "p": [
          {
            "en": "Ibn Mas'ud (RA) tells of another night. In Sahih Muslim 450, quoted whole under 46:29, he says none of them was with the Prophet ﷺ on the Night of the Jinn: they lost him, searched the valleys, and at dawn he came from the direction of Hira' and told them a caller of the jinn had come, and he had gone and recited the Qur'an to them. Al-Qurtubi gives it through 'Alqama without naming a collection. Under the same number Muslim adds his words: “I was not with the Messenger of Allah (ﷺ) but I wish I were with him.”",
            "bn": "ইবন মাসঊদ (রাঃ) আরেক রাতের কথা বলেন। সহীহ মুসলিম ৪৫০, যা ৪৬:২৯ আয়াতের লেখায় পুরোটা উদ্ধৃত, সেখানে তিনি জানান, জ্বিনের রাতে তাঁদের কেউ নবী ﷺ-এর সঙ্গে ছিলেন না। তাঁরা তাঁকে হারিয়ে ফেলেন, উপত্যকায় উপত্যকায় খোঁজেন। ভোরে তিনি হেরার দিক থেকে এসে বলেন, জ্বিনদের এক আহ্বানকারী এসেছিল, তিনি তার সঙ্গে গিয়ে তাদের কুরআন শুনিয়েছেন। কুরতুবী আলকামার সূত্রে বর্ণনাটি আনেন, সংকলনের নাম বলেন না। একই নম্বরের নিচে মুসলিম তাঁর এ কথাও আনেন: “আমি আল্লাহর রাসূল ﷺ-এর সঙ্গে ছিলাম না, তবে মনে বড় সাধ, যদি থাকতাম।” (আমাদের অনুবাদ)"
          },
          {
            "en": "Al-Qurtubi sets out the views without forcing them together. He records, under the words it has been said, that the Prophet ﷺ did see the jinn on the Night of the Jinn, and the line adds that this is the better established view. He quotes Ibn al-'Arabi preferring Ibn Mas'ud: he knew the matter better than Ibn 'Abbas, because he was present at it while Ibn 'Abbas heard of it, and report is not like seeing. On this side, Ibn Mas'ud's account of the night outweighs Ibn 'Abbas's statement that the Prophet ﷺ neither recited to the jinn nor saw them.",
            "bn": "কুরতুবী মতগুলো পাশাপাশি রাখেন, জোর করে মেলান না। ‘বলা হয়েছে’ কথাটি দিয়ে তিনি আনেন যে জ্বিনের রাতে নবী ﷺ জ্বিনদের দেখেছিলেন, আর বাক্যটি জুড়ে দেয়, এ মতই বেশি প্রতিষ্ঠিত। তারপর ইবনুল আরাবীর কথা উদ্ধৃত করেন, যিনি ইবন মাসঊদকে অগ্রাধিকার দেন। তাঁর যুক্তি, ইবন আব্বাসের চেয়ে ইবন মাসঊদ বিষয়টা ভালো জানতেন, কারণ তিনি ঘটনাস্থলে ছিলেন আর ইবন আব্বাস শুনেছেন। আর শোনা খবর চোখে দেখার মতো নয়। এ পক্ষের কাছে রাতের ঘটনা নিয়ে ইবন মাসঊদের বর্ণনা ভারী, ইবন আব্বাসের ‘না পড়ে শুনিয়েছেন, না দেখেছেন’ কথার চেয়ে।"
          },
          {
            "en": "Others make them two occasions. Al-Qurtubi reports a view that the jinn came twice, once at Makkah, as Ibn Mas'ud told, and once at Nakhla, as Ibn 'Abbas told. Al-Bayhaqi, in al-Qurtubi's quotation, puts it in order: what Ibn 'Abbas related was the first time the jinn heard the Prophet's recitation and learned of his state, and at that time he neither recited to them nor saw them; afterwards the caller of the jinn came to him another time, and he went and recited to them, as Ibn Mas'ud related.",
            "bn": "অন্যরা দুটিকে দুই উপলক্ষ বলে ধরেন। কুরতুবী একটি মত আনেন যে জ্বিনেরা দুবার এসেছিল: একবার মক্কায়, যার কথা ইবন মাসঊদ বলেছেন, আরেকবার নাখলায়, যার কথা ইবন আব্বাস বলেছেন। কুরতুবীর উদ্ধৃতিতে বাইহাকী বিষয়টা ক্রমে সাজান। ইবন আব্বাস যা বলেছেন, তা জ্বিনদের প্রথমবার নবী ﷺ-এর তিলাওয়াত শোনা আর তাঁর অবস্থা জানার ঘটনা। তখন তিনি তাদের পড়েও শোনাননি, দেখেনওনি। পরে আরেকবার জ্বিনদের আহ্বানকারী তাঁর কাছে আসে, তিনি তার সঙ্গে গিয়ে তাদের কুরআন শোনান, যেমনটা ইবন মাসঊদ বলেছেন।"
          },
          {
            "en": "Al-Bayhaqi adds a further remark: the sound hadiths show that Ibn Mas'ud was not with the Prophet ﷺ on the Night of the Jinn, and went with him only when he was taken to see their traces, though it is narrated by other routes that he was with him that night. Ma'arif al-Qur'an takes the reconciling side too. It calls the Night of the Jinn a separate meeting that came after the one in this surah, and cites 'Allama Khafaji that reliable hadiths confirm jinn delegations met the Prophet ﷺ six times. Each position stays with the one who holds it.",
            "bn": "বাইহাকী আরও একটি কথা যোগ করেন। সহীহ হাদীসগুলো দেখায়, জ্বিনের রাতে ইবন মাসঊদ নবী ﷺ-এর সঙ্গে ছিলেন না। তিনি সঙ্গে গিয়েছিলেন কেবল তখন, যখন নবী ﷺ তাঁদের জ্বিনদের চিহ্ন দেখাতে নিয়ে যান। তবে অন্য কয়েকটি সূত্রে বর্ণিত আছে যে সে রাতে তিনি সঙ্গে ছিলেন। মাআরিফুল কুরআনও মেলানোর পক্ষে। তার মতে জ্বিনের রাত আলাদা এক সাক্ষাৎ, যা এ সূরায় বর্ণিত ঘটনার পরে ঘটেছে। আল্লামা খাফাজীর বরাতে সে জানায়, নির্ভরযোগ্য হাদীস অনুযায়ী জ্বিনদের প্রতিনিধিদল ছয়টি উপলক্ষে নবী ﷺ-এর সঙ্গে দেখা করেছে। প্রতিটি মত তার ধারকের কাছেই থাকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Dawn Prayer or Night Vigil",
          "bn": "ফজরের নামাজ, না রাতের তাহাজ্জুদ"
        },
        "p": [
          {
            "en": "The setting is told two ways, and 46:29 sets the placements side by side. In Ibn 'Abbas's report the Prophet ﷺ was at Nakhla with his Companions, heading for the 'Ukaz market and leading the dawn prayer. Ad-Dahhak, in at-Tabari, has the same hour, and says the jinn went back to their people as warners, meaning believers. Ma'arif al-Qur'an retells that account, but its closing note, from Tafsir Mazhari and Ibn Ishaq, places the event at Nakhla on the road back from Ta'if, in tahajjud late at night. The Ta'if supplication and the story of 'Addas belong to that journey.",
            "bn": "ঘটনার পটভূমি দুইভাবে বর্ণিত, আর ৪৬:২৯ আয়াতের লেখায় দুটি অবস্থান পাশাপাশি রাখা আছে। ইবন আব্বাসের বর্ণনায় নবী ﷺ সাহাবীদের নিয়ে উকায বাজারের দিকে যাচ্ছিলেন, নাখলায় ফজরের নামাজ পড়াচ্ছিলেন। তাবারীতে দাহহাকের বর্ণনাতেও একই সময়। তিনি বলেন, জ্বিনেরা সতর্ককারী হয়ে নিজেদের লোকদের কাছে ফিরে গেল, অর্থাৎ ঈমানদার হয়ে। মাআরিফুল কুরআন এ বর্ণনা তুলে ধরে ঠিকই, কিন্তু শেষ মন্তব্যে তাফসীরে মাযহারী আর ইবন ইসহাকের সূত্রে ঘটনাটিকে বসায় তাইফ থেকে ফেরার পথে, নাখলায়, শেষ রাতের তাহাজ্জুদে। তাইফের দুআ আর আদ্দাসের কাহিনি ওই সফরেরই অংশ।"
          },
          {
            "en": "Who they were is told several ways, all attributed. Al-Baghawi says nine of the jinn of Nasibin, or seven. Ad-Dahhak, in at-Tabari, calls them nobles and chiefs of the jinn from Nasibin. Zirr, in al-Qurtubi, gives seven, three from Harran and four from Nasibin, and also names the band of Zawba'a; at-Tabari's version counts nine, Zawba'a among them. Al-Qurtubi notes a view that those who came at Makkah were jinn of Nasibin and those at Nakhla jinn of Ninawa. 'Ikrima, in al-Qurtubi, says the surah being recited was Iqra', 96.",
            "bn": "তারা কারা ছিল, তা নিয়েও কয়েক রকম বর্ণনা, প্রত্যেকটি তার বর্ণনাকারীর নামে। বাগাভী বলেন, নাসীবীনের জ্বিনদের নয়জন, অথবা সাতজন। তাবারীতে দাহহাক তাদের বলেন নাসীবীনের জ্বিনদের সম্ভ্রান্ত আর নেতৃস্থানীয়রা। কুরতুবীতে যির বলেন সাতজন: তিনজন হাররানের, চারজন নাসীবীনের। তিনি যাওবাআর দলের কথাও বলেন। তাবারীর বর্ণনায় তারা নয়জন, যাওবাআ তাদের একজন। কুরতুবী একটি মত আনেন যে মক্কায় যারা এসেছিল তারা নাসীবীনের জ্বিন, আর নাখলায় যারা এসেছিল তারা নীনাওয়ার। কুরতুবীতে ইকরিমা বলেন, তখন যে সূরা পড়া হচ্ছিল তা ইকরা, অর্থাৎ ৯৬ নম্বর সূরা।"
          }
        ]
      },
      {
        "h": {
          "en": "What Made It Wondrous",
          "bn": "কী একে আশ্চর্য করল"
        },
        "p": [
          {
            "en": "Al-Qurtubi lists what the commentators have heard in 'ajab, wonder. A wonder in the eloquence of its speech; or in the eloquence of its admonitions; or in the greatness of its blessing; or a mighty recitation whose like is not found; or, simply, great. Al-Baghawi records Ibn 'Abbas (RA) glossing it as baligh, eloquent and reaching its mark, and then unpacks the word: qur'anan dha 'ajab, a recitation possessing wonder, wondered at for its eloquence.",
            "bn": "আজাব, অর্থাৎ বিস্ময় শব্দে তাফসীরকারেরা কী কী শুনেছেন, কুরতুবী তা সাজিয়ে দেন। কারও মতে এর ভাষার অলংকারে বিস্ময়। কারও মতে এর উপদেশের অলংকারে। কারও মতে এর বরকতের বিশালতায়। কারও মতে এ এমন মহিমাময় কুরআন, যার জুড়ি মেলে না। কেউ বলেন, সোজা কথায় মহান। বাগাভী ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন: বালীগ, অর্থাৎ অলংকারপূর্ণ, যা লক্ষ্যে গিয়ে পৌঁছায়। তারপর বাগাভী শব্দটা খুলে বলেন: কুরআনান যা আজাব, বিস্ময়ে ভরা কুরআন, যার অলংকার দেখে মানুষ বিস্মিত হয়।"
          },
          {
            "en": "The Muyassar widens the list beyond style: a recitation wondrous in its eloquence and clarity, in its wisdom, its rulings and its reports, calling to truth and guidance. As-Sa'di places it among the precious wonders and the lofty aims. None of these glosses contradicts another. Each names a different face of what struck the listeners, and the jinn's own words in 72:2 name one more, that it guides to right conduct. That verse is the next to be read and is left to its own place.",
            "bn": "মুয়াসসার তালিকাটা ভাষার সৌন্দর্যের বাইরে নিয়ে যায়। তার ব্যাখ্যায় এ কুরআন বিস্ময়কর তার অলংকার আর স্পষ্টতায়, তার হিকমত, বিধান আর সংবাদে, আর তা ডাকে সত্য ও হিদায়াতের দিকে। সা'দী একে রাখেন মূল্যবান বিস্ময় আর উঁচু লক্ষ্যের মধ্যে। এসব ব্যাখ্যা একে অন্যের বিরোধী নয়। প্রতিটি শ্রোতাদের মুগ্ধ করা জিনিসের একেকটি দিক দেখায়। ৭২:২ আয়াতে জ্বিনদের নিজেদের কথা আরও একটি দিক জানায়: তা সঠিক পথ দেখায়। সে আয়াত পরের পাঠ, তার আলোচনা তার জায়গাতেই থাকুক।"
          },
          {
            "en": "As-Sa'di also tells how the wonder reached them. Allah turned them towards His Messenger to hear His verses, so that the proof would stand against them, the blessing be completed for them, and they become warners to their people; and He commanded His Messenger to relate their news to the people. When they came near, they said listen in silence, the words of 46:29. When they fell silent, they understood its meanings, and its truths reached their hearts. Only then did they say, we have heard a wondrous recitation.",
            "bn": "বিস্ময়টা তাদের কাছে কীভাবে পৌঁছাল, সা'দী তাও বলেন। আল্লাহ তাদের তাঁর রাসূলের দিকে ফিরিয়ে দিয়েছিলেন তাঁর আয়াত শোনার জন্য, যাতে তাদের উপর দলীল প্রতিষ্ঠিত হয়, তাদের উপর নিয়ামত পূর্ণ হয়, আর তারা নিজেদের কওমের জন্য সতর্ককারী হয়। আর রাসূলকে আদেশ দিলেন মানুষের কাছে তাদের খবর বলতে। কাছে এসে তারা বলল, চুপ করে শোনো, ৪৬:২৯ আয়াতের কথা। চুপ হওয়ার পর তারা এর অর্থ বুঝল, এর সত্যগুলো তাদের অন্তরে পৌঁছাল। তারপরই তারা বলল, আমরা এক আশ্চর্য কুরআন শুনেছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Silence Before the Verdict",
          "bn": "রায়ের আগে নীরবতা"
        },
        "p": [
          {
            "en": "The order in as-Sa'di's account is worth keeping. The jinn did not judge the recitation first and listen afterwards; they fell silent, they understood, and then they spoke. Their report to their people opens with what they heard, not with who they were or where they had been. The surah goes on in their voice: their confession about their Lord in 72:3, their search of the sky in 72:8 and 72:9, their own good and their own failings in 72:11. Later verses, among them 72:13 and 72:19, return to them, each with its own questions.",
            "bn": "সা'দীর বর্ণনায় যে ক্রম, তা মনে রাখার মতো। জ্বিনেরা আগে রায় দিয়ে পরে শোনেনি। তারা চুপ হয়েছে, বুঝেছে, তারপর কথা বলেছে। নিজেদের লোকদের কাছে তাদের খবরের শুরু যা শুনেছে তা দিয়ে, তারা কে বা কোথায় ছিল তা দিয়ে নয়। সূরাটি এরপর তাদের মুখেই এগোয়: ৭২:৩ আয়াতে রবের ব্যাপারে তাদের স্বীকারোক্তি, ৭২:৮ ও ৭২:৯ আয়াতে আকাশ খোঁজার কথা, ৭২:১১ আয়াতে তাদের ভালো আর তাদের ত্রুটি। পরের কিছু আয়াত, যেমন ৭২:১৩ ও ৭২:১৯, আবার তাদের কথায় ফেরে, প্রতিটির নিজস্ব প্রশ্ন নিয়ে।"
          },
          {
            "en": "The verse describes a company of jinn in the unseen, as the Qur'an and the reports above describe them. It licenses nothing against any living person or community, and gives no one warrant to claim dealings with jinn or to brand others as being in league with them. What it leaves the reader is a pattern of listening. Words a person may have heard a thousand times were heard by these listeners once, and they called them a wonder. The question the verse puts is whether we still hear them that way.",
            "bn": "আয়াতটি গায়েবের জগতের একদল জ্বিনের বর্ণনা দেয়, কুরআন আর ওপরের বর্ণনাগুলো যেভাবে দেয়, ঠিক সেভাবে। এতে কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি নেই। জ্বিনদের সঙ্গে লেনদেনের দাবি করার, বা কাউকে তাদের দোসর বলে দাগিয়ে দেওয়ার অধিকারও এ আয়াত কাউকে দেয় না। পাঠকের হাতে এ আয়াত রেখে যায় শোনার একটা ধরন। যে কথা একজন মানুষ হয়তো হাজারবার শুনেছে, এই শ্রোতারা তা একবার শুনেই বিস্ময় বলেছিল। আয়াতটির প্রশ্ন, আমরা কি এখনো সেভাবে শুনি?"
          }
        ]
      }
    ]
  },
  "72:2": {
    "sections": [
      {
        "h": {
          "en": "Nine Words in Three Steps",
          "bn": "নয় শব্দে তিনটি ধাপ"
        },
        "p": [
          {
            "en": "Yahdi ila r-rushdi fa-amanna bihi, wa-lan nushrika bi-rabbina ahada: it guides to the right course, so we have believed in it, and we will never associate anyone with our Lord. The speakers are the company of jinn from 72:1, and this sentence completes what they began to say there, where they called the recitation a wonder. Who they were, where they listened and which reports tell of it belong to the reflection on 72:1. This verse holds what they made of what they heard.",
            "bn": "ইয়াহদী ইলার রুশদি ফাআমান্না বিহী, ওয়ালান নুশরিকা বিরব্বিনা আহাদা: তা সঠিক পথ দেখায়, তাই আমরা তাতে ঈমান এনেছি, আর আমাদের রবের সঙ্গে কখনো কাউকে শরিক করব না। কথাগুলো ৭২:১ আয়াতের সেই জিনদের দলের। সেখানে তারা তিলাওয়াতকে বিস্ময়কর বলেছিল, এখানে সেই বাক্যটাই শেষ করছে। তারা কারা, কোথায় শুনেছিল, কোন কোন বর্ণনায় ঘটনাটি আছে, সেসব ৭২:১ আয়াতের আলোচনায় পাবেন। শোনার পর তারা কী বুঝল আর কী ঠিক করল, এ আয়াত সেটুকুই জানায়।"
          },
          {
            "en": "The Arabic is nine words, and it moves in three steps. First comes a description: the recitation guides. Al-Qurtubi notes that yahdi stands here in the place of an adjective, as if they had said a guiding Qur'an. Then comes a response in the past tense, amanna, we have believed, tied to the description by a fa that marks the cause. Last comes a resolve about what lies ahead: lan nushrika, we will never associate. What the Book does, what they did, what they will not do.",
            "bn": "আরবিতে শব্দ মাত্র নয়টি, আর কথা এগোয় তিনটি ধাপে। প্রথমে পরিচয়: এ তিলাওয়াত পথ দেখায়। কুরতুবী বলেন, ইয়াহদী এখানে বিশেষণের জায়গায় বসেছে, যেন তারা বলছে পথপ্রদর্শক এক কুরআন। তারপর সাড়া, অতীত কালের ক্রিয়ায়: আমান্না, আমরা ঈমান এনেছি। মাঝখানের ফা অক্ষরটি কারণ বোঝায়, অর্থাৎ পথ দেখায় বলেই ঈমান। শেষে সামনের দিনের সংকল্প: লান নুশরিকা, আমরা কখনো শরিক করব না। কিতাব কী করে, তারা কী করল, আর কী তারা করবে না, সবটাই এতে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Rushd Takes In",
          "bn": "রুশদ শব্দের পরিধি"
        },
        "p": [
          {
            "en": "Everything in the sentence leans on rushd, and the commentators explain it in short phrases. At-Tabari treats the jinn's first two sentences together, under 72:1, and explains this sentence as: it points to the truth and to the way of what is right. Al-Baghawi says that it calls to what is right, and names what he has in mind: tawhid, the oneness of Allah, and faith. Ibn Kathir gives two words, soundness and success. Al-Muyassar, summing up 72:1 and 72:2 together, says the truth and guidance.",
            "bn": "পুরো বাক্যের ভর রুশদ শব্দটির উপর। মুফাসসিররা এর অর্থ বলেছেন অল্প কথায়। তাবারী জিনদের প্রথম দুটি বাক্য একসঙ্গে ব্যাখ্যা করেছেন ৭২:১ আয়াতের অধীনে। এ অংশের অর্থ তিনি বলেন: তা হক আর সঠিক পথের সন্ধান দেয়। বাগাভী বলেন, তা সঠিক বিষয়ের দিকে ডাকে, আর সেটা কী তাও বলে দেন: তাওহীদ ও ঈমান। ইবন কাসীর দুটি শব্দ দেন, সঠিকতা আর সফলতা। মুয়াসসার ৭২:১ ও ৭২:২ আয়াতের সারকথা একসঙ্গে বলে, সেখানে শব্দ দুটি হলো হক ও হেদায়েত।"
          },
          {
            "en": "Al-Qurtubi offers two explanations. The first is marashid al-umur, the right courses in affairs. The second, introduced only with the words it is said and given no name, is the knowledge of Allah, Exalted is He. As-Sa'di defines rushd as a name that gathers everything that directs people to what is good for them in their religion and in their worldly life. None of these commentators argues against another's gloss, and they stand here side by side, with none put first.",
            "bn": "কুরতুবী দুটি ব্যাখ্যা দেন। প্রথমটি মারাশিদুল উমূর, অর্থাৎ নানা বিষয়ে সঠিক পথগুলো। দ্বিতীয়টি আনেন শুধু 'বলা হয়েছে' বলে, কারও নাম না নিয়ে: আল্লাহ তাআলাকে চেনা। সা'দীর সংজ্ঞায়, রুশদ এমন এক নাম, যার ভেতরে পড়ে সেই সবকিছু, যা মানুষকে তার দ্বীন ও দুনিয়ার কল্যাণের পথ দেখায়। এই মুফাসসিরদের কেউ অন্যের ব্যাখ্যা খণ্ডন করেননি। এখানেও ব্যাখ্যাগুলো পাশাপাশি রইল, কোনোটিকে এগিয়ে রাখা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Road Heard and Taken",
          "bn": "পথ চিনল, পথ ধরল"
        },
        "p": [
          {
            "en": "In 72:1 the jinn called the recitation 'ajab, a wonder. A wonder can be admired and then left behind. Their next words say what kind of wonder this was: it leads somewhere. They do not describe its sound here, or say how it moved them; they name its direction. When they speak to their people in 46:30 they say something close to this at greater length, that it guides to the truth and to a straight path, and the reflection on that verse takes up those two phrases.",
            "bn": "৭২:১ আয়াতে জিনেরা তিলাওয়াতকে বলেছিল আজাব, বিস্ময়কর। কিন্তু বিস্ময়ের জিনিস দেখে মুগ্ধ হয়েও মানুষ চলে যায়। পরের কথাতেই তারা জানায় এ কেমন বিস্ময়: এ কোথাও নিয়ে যায়। সুর কেমন ছিল বা মনে কেমন লেগেছিল, এখানে তারা সে কথা তোলে না। বলে শুধু গন্তব্যের কথা। ৪৬:৩০ আয়াতে নিজেদের সম্প্রদায়কে তারা কাছাকাছি কথাই আরেকটু খুলে বলে: তা হকের দিকে আর সরল পথের দিকে নিয়ে যায়। ওই দুটি কথার ব্যাখ্যা সেই আয়াতের আলোচনায় আছে।"
          },
          {
            "en": "Two comparisons follow. Both are this article's own, made only from the wording of the verses, and none of the commentaries read here makes them. In 7:146 the same noun is used of those who are arrogant in the land without right: if they see the road of rushd they do not take it as a road, and if they see the road of ghayy, error, they take that. There the right road is seen and left; here it is heard of and taken. In 2:256 the two nouns meet again: rushd has become clear from ghayy.",
            "bn": "এবার দুটি তুলনা। দুটিই এই আলোচনার নিজের, শুধু আয়াতের শব্দ দেখে করা। এখানে পড়া তাফসীরগুলোর কোনোটিতে এ তুলনা নেই। ৭:১৪৬ আয়াতে একই শব্দ এসেছে তাদের প্রসঙ্গে, যারা জমিনে অন্যায়ভাবে অহংকার করে: রুশদের পথ দেখলে তারা সে পথ ধরে না, আর গাই, অর্থাৎ ভ্রান্তির পথ দেখলে সেটাই ধরে। সেখানে সঠিক পথ চোখে দেখেও ছেড়ে দেওয়া হয়। এখানে সে পথের কথা শুনে তা ধরা হয়। ২:২৫৬ আয়াতে শব্দ দুটি আবার পাশাপাশি আসে: গাই থেকে রুশদ স্পষ্ট হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "More Than Saying Yes",
          "bn": "মুখের সম্মতির চেয়ে বেশি"
        },
        "p": [
          {
            "en": "Fa-amanna bihi: so we have believed in it. At-Tabari explains it with one verb, saddaqnahu, we held it true. Al-Qurtubi gives two: we were guided by it, and we held it true that it is from Allah. Al-Muyassar also has two, but its second is different: we held this Qur'an true, and we acted on it. So beside the assent that all three mention, one adds being led by the Book, and another adds doing what it says.",
            "bn": "ফাআমান্না বিহী: তাই আমরা তাতে ঈমান এনেছি। তাবারী এর অর্থ বলেন এক ক্রিয়ায়, সাদ্দাকনাহু: আমরা একে সত্য বলে মেনেছি। কুরতুবী বলেন দুটি কথা: আমরা এর মাধ্যমে হেদায়েত পেয়েছি, আর সত্য বলে মেনেছি যে এ আল্লাহর কাছ থেকে এসেছে। মুয়াসসারেও দুটি কথা, তবে দ্বিতীয়টি আলাদা: আমরা এই কুরআনকে সত্য বলে মেনেছি এবং সে অনুযায়ী আমল করেছি। সত্য বলে মানার কথা তিনজনই বলেন। তার সঙ্গে একজন যোগ করেন কিতাবের দেখানো পথে চলা, আরেকজন কিতাবের কথামতো কাজ করা।"
          },
          {
            "en": "As-Sa'di reaches a similar breadth from the word iman itself. He speaks here of the faith into which all the works of good enter. Read with him, the jinn's short amanna is no small claim. It covers the judgement that the recitation is true, and the deeds that follow from that judgement. The jinn come back to this moment in 72:13, where they say that when they heard the guidance they believed in it, and the reflection on that verse dwells on how closely belief followed hearing.",
            "bn": "সা'দী কাছাকাছি জায়গায় পৌঁছান ঈমান শব্দটি ধরেই। এখানে তিনি এমন ঈমানের কথা বলেন, যার ভেতরে সব নেক আমল পড়ে। তাঁর সঙ্গে পড়লে জিনদের ছোট্ট 'আমান্না' আর ছোট দাবি থাকে না। তিলাওয়াতকে সত্য বলে মানা এর ভেতরে আছে, সেই মানা থেকে যে আমল আসে তাও আছে। ৭২:১৩ আয়াতে জিনেরা এই মুহূর্তের কথায় আবার ফেরে। সেখানে বলে, হেদায়েত শুনেই তারা তাতে ঈমান এনেছে। শোনা আর ঈমান আনার মাঝে ব্যবধান কত কম ছিল, সে কথা ওই আয়াতের আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings of One Vow",
          "bn": "এক অঙ্গীকার, দুই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Wa-lan nushrika bi-rabbina ahada: and we will never associate anyone with our Lord. Al-Qurtubi reports two ways of understanding the promise. The first he states in his own words: we will not go back to Iblis, and we will not obey him. The reason given is that it was Iblis who had sent them to bring him the news, and then the jinn were pelted with flames. The story of the guarded sky is told under 72:8. On this reading the vow breaks an old obedience.",
            "bn": "ওয়ালান নুশরিকা বিরব্বিনা আহাদা: আর আমাদের রবের সঙ্গে কখনো কাউকে শরিক করব না। এই অঙ্গীকার বোঝার দুটি পথ কুরতুবী জানান। প্রথমটি তিনি বলেন নিজের কথায়: আমরা ইবলীসের কাছে আর ফিরব না, তার কথাও মানব না। কারণ হিসেবে বলা হয়, খবর আনতে ইবলীসই তাদের পাঠিয়েছিল, তারপর জিনদের উপর উল্কা ছোড়া হয়। পাহারায় ঘেরা আকাশের সেই ঘটনা ৭২:৮ আয়াতের আলোচনায় আছে। এই ব্যাখ্যায় অঙ্গীকারটি পুরোনো এক আনুগত্য ছিঁড়ে ফেলে।"
          },
          {
            "en": "The second, introduced with it is said, is: we will not take another god along with Allah, because He is alone in lordship. Here the vow is about worship, and its reason lies in who Allah is, not in who had sent them. Al-Qurtubi names no one for either reading and argues for neither, and they are left here as he left them. Al-Muyassar's paraphrase stands nearer to the second: we will never associate anyone, in His worship, with our Lord who created us.",
            "bn": "দ্বিতীয়টি আসে 'বলা হয়েছে' কথাটি দিয়ে: আমরা আল্লাহর সঙ্গে অন্য কোনো ইলাহ গ্রহণ করব না, কেননা রব হিসেবে তিনি একক। এখানে অঙ্গীকারটি ইবাদত নিয়ে। এর কারণ আল্লাহ নিজে কে, সেখানে। কে তাদের পাঠিয়েছিল, সেখানে নয়। দুটি ব্যাখ্যার কোনোটির সঙ্গেই কুরতুবী কারও নাম দেননি, কোনোটির পক্ষে যুক্তিও তোলেননি। এখানেও দুটি সেভাবেই থাকল। মুয়াসসারের কথা দ্বিতীয়টির বেশি কাছে: যে রব আমাদের সৃষ্টি করেছেন, তাঁর ইবাদতে আমরা কখনো কাউকে শরিক করব না।"
          },
          {
            "en": "At-Tabari adds a short phrase after ahada, anyone: of His creation. On that wording no creature is left out, whether loved or feared, and Iblis is among them. The jinn also say our Lord, bi-rabbina: the One beside whom they will set nobody is the One they call their own. Their next sentence, that He has taken no consort and no child, belongs to 72:3.",
            "bn": "আহাদা, অর্থাৎ 'কাউকে', এর পর তাবারী ছোট একটি কথা জোড়েন: তাঁর সৃষ্টির মধ্য থেকে। ভালোবাসার হোক বা ভয়ের, কোনো সৃষ্টিই তাহলে বাদ পড়ে না, ইবলীসও না। জিনেরা আরও বলে বিরব্বিনা, আমাদের রবের সঙ্গে। যাঁর পাশে তারা কাউকে বসাবে না, তাঁকেই তারা নিজেদের রব বলে ডাকছে। তিনি স্ত্রী বা সন্তান গ্রহণ করেননি, তাদের এই পরের কথাটি ৭২:৩ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reason They Gave",
          "bn": "ঈমানের কারণ তারা নিজেরাই বলল"
        },
        "p": [
          {
            "en": "As-Sa'di has the fullest comment on this verse. Once he has defined rushd, he notices a pair. The jinn, he says, joined faith and taqwa, mindfulness of Allah. He does not spell out which words carry which. To hear taqwa in the vow to join no partner is this article's own reading, not his statement. Then he notices the cause. What called them to faith, and to all that follows from it, was what they had learned of the Qur'an's directions, and what it contains of benefits and of keeping away from harms.",
            "bn": "এ আয়াতে সবচেয়ে বিস্তারিত কথা সা'দীর। রুশদের সংজ্ঞা দেওয়ার পর তিনি একটি জোড়া দেখান: জিনেরা ঈমান আর তাকওয়াকে একত্র করেছে। কোন শব্দে কোনটি আছে, তা তিনি আলাদা করে বলেননি। শরিক না করার অঙ্গীকারে তাকওয়ার কথা শোনা এই আলোচনার নিজের পাঠ, তাঁর বলা কথা নয়। এরপর তিনি কারণটা দেখান। ঈমান আর ঈমানের সঙ্গে যা আসে, সেদিকে তাদের কী টানল? কুরআনের দিকনির্দেশনা থেকে তারা যা জেনেছিল, আর তাতে কল্যাণের যে কথা ও ক্ষতি থেকে বাঁচার যে শিক্ষা আছে, সেটাই।"
          },
          {
            "en": "That, he says, is a great sign and a decisive proof for whoever seeks light from it and is guided by its guidance. The argument sits in the order of the verse. The jinn do not say here that they believed because they were afraid, or because the rest of the company did. They say: it guides to the right course, so we have believed in it. The proof they name is the Book's own guidance, and that proof can still be examined by anyone who reads it.",
            "bn": "তাঁর কথায়, এটি বিরাট এক নিদর্শন আর অকাট্য দলিল তার জন্য, যে এর কাছে আলো খোঁজে আর এর দেখানো পথে চলে। আয়াতের কথার ক্রমেই যুক্তিটা আছে। জিনেরা এখানে বলে না যে ভয় পেয়ে ঈমান এনেছে, কিংবা দলের বাকিরা এনেছে বলে এনেছে। তারা বলে: তা সঠিক পথ দেখায়, তাই আমরা তাতে ঈমান এনেছি। যে দলিলের কথা তারা বলছে, তা কিতাবের নিজের হেদায়েত। আজও যে কেউ কিতাব খুলে সে দলিল যাচাই করতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith Examined, Faith Only Inherited",
          "bn": "জেনে মানা, অভ্যাসে মানা"
        },
        "p": [
          {
            "en": "From there as-Sa'di draws a contrast. Faith built on the guidance of the Qur'an is the faith that benefits and that bears the fruit of every good. He sets it against the faith of custom, of upbringing, of familiarity and the like. That, he says, is a faith of imitation, exposed to the danger of doubts and of many things that get in its way. The difference he points to is what the faith stands on, and so how it fares when a hard question comes.",
            "bn": "এখান থেকে সা'দী একটি তুলনা টানেন। কুরআনের হেদায়েতের উপর গড়া ঈমানই উপকারী, সব কল্যাণের ফল ধরে তাতে। এর বিপরীতে তিনি রাখেন প্রথা, বেড়ে ওঠার পরিবেশ আর চেনা অভ্যাস থেকে পাওয়া ঈমানকে। তাঁর ভাষায় সে ঈমান অনুকরণের, নানা সংশয় আর বহু বাধার ঝুঁকিতে থাকে। ফারাকটা তিনি দেখান ভিত্তিতে। ঈমান কিসের উপর দাঁড়িয়ে আছে, কঠিন প্রশ্ন সামনে এলে তার উপরই নির্ভর করে সে ঈমান কেমন থাকবে।"
          },
          {
            "en": "The remark needs careful handling. As-Sa'di describes two footings on which faith can stand. He names no person and no group, and nobody can see from outside which footing another's faith rests on. Nor is a believing home something to regret; for many it is where the Qur'an was first heard. The best use of the remark is private. Someone who was given faith early can go back to the Book and look there, as the jinn did, for the reason behind what they already hold.",
            "bn": "কথাটা সাবধানে নেওয়া দরকার। সা'দী বলছেন ঈমান দাঁড়ানোর দুটি ভিত্তির কথা। কোনো ব্যক্তির নাম নেননি, কোনো দলেরও না। আর অন্যের ঈমান কোন ভিত্তিতে দাঁড়িয়ে, বাইরে থেকে তা কেউ দেখতে পায় না। ঈমানদার ঘরে বড় হওয়াও আফসোসের কিছু নয়, অনেকে তো কুরআন প্রথম শুনেছেন সেখানেই। কথাটা সবচেয়ে কাজে লাগে নিজের বেলায়। যিনি ছোটবেলাতেই ঈমান পেয়েছেন, তিনি আবার কিতাবের কাছে ফিরতে পারেন। যা এতদিন মেনে এসেছেন তার কারণটা, ওই জিনদের মতো, সেখানেই খুঁজতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wonder Al-Qurtubi Points To",
          "bn": "কুরতুবী যেখানে অবাক হতে বলেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi sees one more purpose here. In this, he says, the believers are made to wonder at how the idolaters of Quraysh missed what the jinn grasped by pondering the Qur'an. His word is tadabbur: the jinn reached it by thinking the recitation over. The sharper form of the point, a rebuke, is told under 46:29. It concerns people who turned away from the Messenger ﷺ in his own day, and the verse licenses nothing against any living person or community.",
            "bn": "কুরতুবী এখানে আরও একটি উদ্দেশ্য দেখেন। তাঁর কথায়, এতে মুমিনদের অবাক করা হয়েছে এই ভেবে যে, জিনেরা কুরআন নিয়ে চিন্তা করে যা ধরতে পারল, কুরাইশের মুশরিকদের তা হাতছাড়া হয়ে গেল। তাঁর শব্দটি তাদাব্বুর, অর্থাৎ জিনেরা সেখানে পৌঁছেছিল তিলাওয়াত নিয়ে ভেবে। একই কথার কঠিন রূপ, তিরস্কার, আছে ৪৬:২৯ আয়াতের আলোচনায়। কথাটি তাদের নিয়ে, যারা রাসূল ﷺ-এর নিজের সময়ে তাঁর দিক থেকে মুখ ফিরিয়েছিল। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to the meaning of these nine words in particular. Ibn Kathir likens the passage to 46:29 and says that the hadiths about the event, which he has already set out, need no repeating here. At-Tabari's narrations, placed under 72:1, explain how the jinn came to listen. Those reports, and the differences between them, are in the reflections on 72:1 and 46:29.",
            "bn": "এই নয়টি শব্দের অর্থ বোঝাতে এখানে পড়া তাফসীরগুলোর কোনোটি আলাদা কোনো হাদীস আনেনি। ইবন কাসীর জায়গাটিকে ৪৬:২৯ আয়াতের সঙ্গে মেলান। বলেন, ঘটনাটির হাদীসগুলো তিনি আগেই এনেছেন, তাই এখানে আর বলার দরকার নেই। তাবারীর বর্ণনাগুলো আছে ৭২:১ আয়াতের অধীনে, আর সেগুলো জানায় জিনেরা কীভাবে শুনতে এল। বর্ণনাগুলো আর তাদের মধ্যকার পার্থক্য পাবেন ৭২:১ ও ৪৬:২৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Is It Taking Me?",
          "bn": "এ কিতাব আমাকে কোথায় নিচ্ছে?"
        },
        "p": [
          {
            "en": "What the verse tells of the jinn stops with what they heard, believed and promised. It gives no ground for claims about jinn in anyone's life, and their unseen world is not its lesson. What it hands the reader is an order to follow. Ask first where the recitation leads. Let the answer become belief, and the belief become action. Then say plainly what you will not go back to, and that you will set no one beside your Lord.",
            "bn": "জিনেরা কী শুনল, কী মানল আর কী কথা দিল, আয়াত তাদের সম্পর্কে এটুকু বলেই থামে। কারও জীবনে জিনের প্রভাব নিয়ে দাবি তোলার কোনো ভিত্তি এতে নেই। তাদের অদেখা জগৎও এ আয়াতের শিক্ষা নয়। পাঠকের হাতে এটি তুলে দেয় একটা ক্রম। আগে জিজ্ঞেস করুন, এ তিলাওয়াত কোন দিকে নিচ্ছে। উত্তরটা ঈমান হয়ে উঠুক, ঈমান হয়ে উঠুক আমল। তারপর পরিষ্কার করে বলুন, কোথায় আর ফিরবেন না, আর আপনার রবের পাশে কাউকে বসাবেন না।"
          },
          {
            "en": "Many of us have the first step close at hand and seldom take it. We finish a page and could say how it sounded, but not which way it pointed. One verse, read slowly with that single question, may be enough for a day: what does this direct me to, in my faith or in my ordinary affairs? The jinn's sentence has the shape of an answer. It guides to this; so I believe it; and from now on, not that.",
            "bn": "প্রথম ধাপটা আমাদের অনেকের হাতের কাছেই, তবু নেওয়া হয় কম। এক পাতা পড়ে শেষ করি। কেমন শোনাল বলতে পারি, কোন দিকে নিল বলতে পারি না। এই একটা প্রশ্ন মনে রেখে ধীরে পড়া একটি আয়াতই হয়তো এক দিনের জন্য যথেষ্ট: আমার ঈমানে, কিংবা রোজকার কাজে, এটি আমাকে কোন পথ দেখাচ্ছে? উত্তরের ছাঁচটা জিনদের বাক্যেই আছে। এ আমাকে এই পথ দেখায়, তাই আমি তা মানি, আর আজ থেকে ওই পথে আর নয়।"
          }
        ]
      }
    ]
  },
  "72:3": {
    "sections": [
      {
        "h": {
          "en": "The Jinn Keep Speaking",
          "bn": "জিনদের কথা চলতেই থাকে"
        },
        "p": [
          {
            "en": "Surah al-Jinn opens with a report the Prophet ﷺ is told to pass on: a band of jinn listened, and said that they had heard a wondrous recitation that guides to right conduct, so they believed in it and would never associate anyone with their Lord (72:1 and 72:2). This verse carries their speech on: wa-annahu ta'ala jaddu rabbina, ma ttakhadha sahibatan wa la walada. And that exalted is the jadd of our Lord; He has taken neither a consort nor a child.",
            "bn": "সূরা জিন শুরু হয় এমন এক খবর দিয়ে, যা নবী ﷺ-কে মানুষের কাছে পৌঁছে দিতে বলা হয়েছে। জিনদের একটি দল কুরআন শুনেছিল। তারা বলেছিল, আমরা এক বিস্ময়কর তিলাওয়াত শুনেছি, যা সঠিক পথ দেখায়। তাই আমরা তাতে ঈমান এনেছি, আর রবের সঙ্গে কাউকে কখনো শরিক করব না (৭২:১ ও ৭২:২)। এই আয়াতে তাদের কথা আরও এগোয়: ওয়া আন্নাহু তাআলা জাদ্দু রব্বিনা, মাত্তাখাযা সাহিবাতাও ওয়ালা ওয়ালাদা। আর আমাদের রবের জাদ্দ অতি উচ্চ; তিনি কোনো স্ত্রী গ্রহণ করেননি, কোনো সন্তানও নয়।"
          },
          {
            "en": "Ibn Kathir places the words at the moment of conversion: when the jinn accepted Islam and believed in the Qur'an, they declared the Lord far above taking a consort or children. Ma'arif al-Qur'an frames it as the jinn talking among themselves, and notices a choice of wording. Instead of a pronoun, His jadd, they keep the name rabb, our Lord, which it reads as pointing to His exalted position: the One who cherishes and sustains His creation must stand high. The first thing these new believers say after refusing all partners is what that refusal means.",
            "bn": "ইবন কাসীরের মতে কথাগুলো জিনদের ঈমান আনার মুহূর্তের। জিনেরা যখন ইসলাম গ্রহণ করল আর কুরআনের উপর ঈমান আনল, তখন তারা ঘোষণা দিল, স্ত্রী বা সন্তান গ্রহণ করা থেকে রব বহু ঊর্ধ্বে। মাআরিফুল কুরআন একে দেখে জিনদের নিজেদের মধ্যকার আলাপ হিসেবে, আর শব্দ বাছাইয়ের একটা দিক খেয়াল করে। তারা 'তাঁর জাদ্দ' বলেনি, বলেছে 'আমাদের রবের জাদ্দ'। মাআরিফুলের মতে রব নামটা রেখে দেওয়াই তাঁর উচ্চ মর্যাদার দিকে ইশারা: যিনি সৃষ্টিকে লালন করেন, টিকিয়ে রাখেন, তাঁর স্থান উঁচুতেই হবে। সব শরিক অস্বীকার করার পর এই নতুন মুমিনরা প্রথমেই বলে দেয়, সেই অস্বীকারের মানে কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Command, Power, or Majesty",
          "bn": "আদেশ, ক্ষমতা, না মহিমা"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying the interpreters differed over jadd. One group took it as the command, authority and power of our Lord. He cites Ibn Abbas, through Ali ibn Abi Talha, for His action, command and power, a report Ibn Kathir also carries; another chain from Ibn Abbas gives simply the command of our Lord, and so do Qatada and as-Suddi. Ibn Zayd reads the whole verse as one thought: exalted is His command above taking a consort or a child; that cannot be from Him. Then he recited Surah al-Ikhlas.",
            "bn": "তাবারী শুরুতেই জানান, জাদ্দ শব্দের অর্থে মুফাসসিররা একমত নন। এক দলের মতে এর মানে আমাদের রবের আদেশ, কর্তৃত্ব আর ক্ষমতা। এর পক্ষে তিনি আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: তাঁর কাজ, তাঁর আদেশ, তাঁর ক্ষমতা। ইবন কাসীরও এ বর্ণনা এনেছেন। ইবন আব্বাস (রাঃ) থেকে আরেক সূত্রে শুধু আছে 'আমাদের রবের আদেশ', কাতাদা আর সুদ্দীও তা-ই বলেন। ইবন যায়দ পুরো আয়াতটা পড়েন একটি ভাবনা হিসেবে: স্ত্রী বা সন্তান গ্রহণ করা থেকে তাঁর আদেশ অনেক ঊর্ধ্বে, এমনটা তাঁর পক্ষে হতেই পারে না। তারপর তিনি সূরা ইখলাস তিলাওয়াত করেন।"
          },
          {
            "en": "A second group heard majesty. At-Tabari reports Ikrima and Mujahid saying: the majesty of our Lord. Qatada, in another chain, gathers three words: exalted is His majesty, His greatness and His command. Mujahid is also reported with a different gloss, His mention or remembrance, and Ibn Kathir adds Abu ad-Darda' and Ibn Jurayj to that line. Sa'id ibn Jubayr, as both Ibn Kathir and al-Qurtubi report him, read the phrase as nothing more than exalted is our Lord. The Muyassar keeps to greatness and majesty.",
            "bn": "আরেক দল এখানে শুনেছেন মহিমার কথা। তাবারী বর্ণনা করেন, ইকরিমা ও মুজাহিদ বলেছেন: আমাদের রবের মহিমা। কাতাদা আরেক সূত্রে তিনটি শব্দ একসঙ্গে বলেন: তাঁর মহিমা, তাঁর মহত্ত্ব আর তাঁর আদেশ অতি উচ্চ। মুজাহিদ থেকে ভিন্ন একটি ব্যাখ্যাও আছে: তাঁর জিকির, তাঁর নাম ও স্মরণ। ইবন কাসীর এই মতের সঙ্গে আবুদ দারদা (রাঃ) ও ইবন জুরাইজের নামও যোগ করেন। ইবন কাসীর আর কুরতুবী দুজনেই সাঈদ ইবন জুবাইরের কথা আনেন, তাঁর কাছে বাক্যটির মানে শুধু এটুকু: আমাদের রব অতি উচ্চ। মুয়াসসার থাকে মহত্ত্ব আর মহিমাতেই।"
          },
          {
            "en": "Other glosses widen the circle. Ibn Kathir has Ibn Abbas, through ad-Dahhak, reading jadd as His favours, power and blessing upon His creation; al-Qurtubi and al-Baghawi give the favours to al-Qurazi. Al-Qurtubi reports Abu Ubayda and al-Akhfash for His dominion and authority. He also says that in the language jadd is greatness, citing Anas: when a man had memorised al-Baqarah and Al Imran, he grew great in our eyes. Al-Baghawi quotes the same saying with read in place of memorised.",
            "bn": "আরও কিছু ব্যাখ্যায় অর্থের পরিসর আরও বড় হয়েছে। ইবন কাসীর দাহহাকের সূত্রে ইবন আব্বাস (রাঃ)-এর মত আনেন: জাদ্দ মানে সৃষ্টির প্রতি তাঁর নিয়ামত, ক্ষমতা আর অনুগ্রহ। কুরতুবী ও বাগাভী নিয়ামতের ব্যাখ্যাটা কুরাযীর নামে আনেন। কুরতুবী আবু উবায়দা ও আখফাশের মত দেন: তাঁর রাজত্ব ও কর্তৃত্ব। তিনি আরও বলেন, ভাষায় জাদ্দ মানে মহত্ত্ব। প্রমাণ হিসেবে আনেন আনাস (রাঃ)-এর কথা: কেউ সূরা বাকারা আর আলে ইমরান মুখস্থ করলে আমাদের চোখে সে বড় হয়ে যেত। বাগাভী একই কথা আনেন, তবে সেখানে মুখস্থ করার জায়গায় আছে পড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Wealth That Avails Nothing",
          "bn": "যে সম্পদ কোনো কাজে আসে না"
        },
        "p": [
          {
            "en": "A third gloss is wealth, or self-sufficiency. At-Tabari reports al-Hasan, through three chains, saying: the ghina of our Lord, His freedom from all need. One of those chains names al-Hasan and Ikrima together and only says that one of them said His wealth and the other His greatness. Al-Qurtubi adds Anas ibn Malik and Ikrima to the wealth reading. Both he and al-Baghawi tie it to an everyday use of the word: jadd is a person's luck or share of fortune, and a lucky man is called majdud.",
            "bn": "তৃতীয় ব্যাখ্যা হলো ঐশ্বর্য, অর্থাৎ অমুখাপেক্ষিতা। তাবারী তিনটি সূত্রে হাসান বসরীর কথা আনেন: আমাদের রবের গিনা, মানে সব প্রয়োজন থেকে তাঁর মুক্তি। এর একটি সূত্রে হাসান আর ইকরিমার নাম একসঙ্গে এসেছে, আর সেখানে শুধু এটুকু আছে যে দুজনের একজন বলেছেন তাঁর ঐশ্বর্য, অন্যজন তাঁর মহত্ত্ব। কুরতুবী এই মতের সঙ্গে আনাস ইবন মালিক (রাঃ) ও ইকরিমার নাম যোগ করেন। তিনি ও বাগাভী দুজনেই একে জুড়ে দেন শব্দটির রোজকার ব্যবহারের সঙ্গে: জাদ্দ মানে মানুষের ভাগ্য বা কপাল, আর ভাগ্যবান লোককে বলা হয় মাজদূদ।"
          },
          {
            "en": "Al-Qurtubi points here to a phrase in the hadith, and al-Bukhari records it in his Sahih (no. 844). Warrad, the clerk of al-Mughira ibn Shu'ba, says al-Mughira dictated to him in a letter to Mu'awiya that the Prophet ﷺ used to say after every obligatory prayer: There is no god but Allah, alone, without partner; His is the dominion and His the praise, and He has power over all things. O Allah, none can withhold what You give, none can give what You withhold, and the jadd of the one who has jadd avails him nothing against You.",
            "bn": "কুরতুবী এখানে হাদিসের একটি বাক্যের দিকে ইশারা করেন। বুখারী বাক্যটি তাঁর সহীহ গ্রন্থে এনেছেন (হাদিস ৮৪৪)। মুগীরা ইবন শুবা (রাঃ)-এর কাতিব ওয়াররাদ বলেন, মুগীরা (রাঃ) মুআবিয়া (রাঃ)-কে একটি চিঠি পাঠান। চিঠিটা তিনি ওয়াররাদকে দিয়েই লেখান, আর তাতে ছিল, নবী ﷺ প্রতিটি ফরজ নামাজের পর বলতেন: আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি একা, তাঁর কোনো শরিক নেই। রাজত্ব তাঁরই, প্রশংসাও তাঁরই, আর তিনি সবকিছুর উপর ক্ষমতাবান। হে আল্লাহ, আপনি যা দেন তা কেউ আটকাতে পারে না, আপনি যা আটকে রাখেন তা কেউ দিতে পারে না, আর জাদ্দওয়ালার জাদ্দ আপনার সামনে তার কোনো কাজে আসে না।"
          },
          {
            "en": "In the same entry al-Bukhari adds al-Hasan's note: al-jadd is wealth. Al-Qurtubi gives Abu Ubayda and al-Khalil for the same sense: the rich man's riches do not help him before You; only obedience does. The English rendering in the text we checked translates the phrase differently, as no struggler's effort, so the word is left untranslated above. This narration is not attached to the verse by any of the commentators we read; it shows how the word was used. Read with it, the verse says that whatever greatness creatures hold, His alone is exalted.",
            "bn": "একই বর্ণনার শেষে বুখারী হাসান বসরীর মন্তব্য জুড়ে দিয়েছেন: জাদ্দ মানে ঐশ্বর্য। কুরতুবী একই অর্থ আনেন আবু উবায়দা ও খলীলের নামে: ধনীর ধন আপনার সামনে তার উপকারে আসে না, কাজে আসে শুধু আনুগত্য। আমরা যে পাঠ দেখেছি, সেখানকার ইংরেজি অনুবাদে বাক্যটির অর্থ করা হয়েছে অন্যভাবে, 'কোনো চেষ্টাকারীর চেষ্টা' বলে। তাই উপরে শব্দটির অনুবাদ না করে জাদ্দই রাখা হয়েছে। আমরা যেসব তাফসীর পড়েছি, তার কোনোটিই এই বর্ণনাকে আয়াতের সঙ্গে জুড়ে দেয়নি। বর্ণনাটি শুধু দেখায়, শব্দটা কীভাবে ব্যবহৃত হতো। এর আলোয় আয়াতের কথা দাঁড়ায়: সৃষ্টির হাতে যত বড়ত্বই থাকুক, সত্যিকারের উচ্চতা কেবল তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Chooses His Reading",
          "bn": "তাবারী যে অর্থ বেছে নেন"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the question open. The most correct view, he says, is that the jinn meant: exalted is the greatness of our Lord, His power and His authority. His argument runs through the Arabic. Jadd has two senses. One is a grandfather, the father's father or the mother's father, and these jinn cannot have meant that, because they had just said, we believe in it and will never associate anyone with our Lord. Whoever describes Allah as having a child or a grandfather, he writes, is without doubt among those who associate partners.",
            "bn": "তাবারী প্রশ্নটা খোলা রাখেন না। তাঁর মতে সবচেয়ে সঠিক ব্যাখ্যা হলো, জিনেরা বোঝাতে চেয়েছে: আমাদের রবের মহত্ত্ব, ক্ষমতা আর কর্তৃত্ব অতি উচ্চ। তাঁর যুক্তি আরবি ভাষার উপর দাঁড়ানো। জাদ্দ শব্দের দুটি অর্থ। একটি হলো দাদা বা নানা। এই জিনেরা সে অর্থ বোঝাতে পারে না, কারণ একটু আগেই তারা বলেছে, আমরা এতে ঈমান এনেছি আর রবের সঙ্গে কাউকে কখনো শরিক করব না। তাবারী লেখেন, যে বলে আল্লাহর সন্তান বা দাদা আছে, সে নিঃসন্দেহে মুশরিকদের একজন।"
          },
          {
            "en": "The second sense is hazz, a share of fortune, the word, he notes, that Persian calls bakht. This, God willing, is what the jinn intended: His portion of dominion, authority, power and greatness is high. Then he draws the link to the rest of the verse. A consort belongs to the weak, whom desire compels to take a wife, and a child comes from desire. So the jinn were saying that their Lord's dominion is too high for Him to share the weakness of His creatures. The verse itself, he adds, confirms this reading, because what they clear Him of is exactly a consort and a child.",
            "bn": "দ্বিতীয় অর্থ হলো হাজ্জ, ভাগ্যের অংশ। তাবারী উল্লেখ করেন, ফারসিতে একেই বলে বখত। তাঁর মতে, ইনশাআল্লাহ, জিনেরা এই অর্থই বুঝিয়েছে: রাজত্ব, কর্তৃত্ব, ক্ষমতা আর মহত্ত্বে তাঁর ভাগ সবার ঊর্ধ্বে। এরপর তিনি আয়াতের বাকি অংশের সঙ্গে যোগসূত্রটা দেখান। স্ত্রীর দরকার হয় দুর্বলের, কামনা যাকে স্ত্রী গ্রহণে বাধ্য করে। আর সন্তান আসে কামনা থেকে। তাই জিনেরা বলছিল, তাদের রবের রাজত্ব এত উঁচু যে সৃষ্টির দুর্বলতা তাঁকে ছুঁতে পারে না। তাবারী যোগ করেন, আয়াতটাই এ ব্যাখ্যার সাক্ষী, কারণ জিনেরা তাঁকে পবিত্র ঘোষণা করেছে ঠিক স্ত্রী আর সন্তান থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Grandfather Question",
          "bn": "দাদা অর্থের প্রশ্ন"
        },
        "p": [
          {
            "en": "Some did take jadd here as grandfather, but only as an error in the speakers' mouths. At-Tabari records a group holding that the word meant the father's father and that this was the talk of ignorant jinn, citing a report from Abu Ja'far: it was speech from the ignorant among the jinn. Al-Qurtubi reports it under it is said, and then names Muhammad ibn Ali ibn al-Husayn, his son Ja'far as-Sadiq, and ar-Rabi': Allah has no jadd; the jinn said it out of ignorance and were not held to account for it.",
            "bn": "কেউ কেউ এখানে জাদ্দ মানে দাদাই ধরেছেন, তবে বক্তাদের মুখের ভুল হিসেবে। তাবারী এমন একটি দলের মত উল্লেখ করেন, যাদের কাছে শব্দটির মানে বাবার বাবা, আর এটা ছিল অজ্ঞ জিনদের কথা। এর পক্ষে তিনি আবু জাফরের একটি বর্ণনা আনেন: এটা ছিল জিনদের মধ্যকার অজ্ঞদের কথা। কুরতুবী মতটি আনেন 'বলা হয়' দিয়ে। তারপর তিনি মুহাম্মাদ ইবন আলী ইবনুল হুসাইন, তাঁর পুত্র জাফর সাদিক ও রাবীর নাম নেন: আল্লাহর কোনো জাদ্দ নেই। জিনেরা অজ্ঞতা থেকে কথাটা বলেছিল, আর এর জন্য তাদের পাকড়াও করা হয়নি।"
          },
          {
            "en": "Al-Qurtubi also cites al-Qushayri: using the word jadd of Allah is permissible, for otherwise it would not appear in the Qur'an, but it can suggest a wrong meaning, so avoiding it is better. Ibn Kathir quotes a report through Ibn Abi Hatim from Ibn Abbas: the jadd is a father, and had the jinn known that humans have a jadd, they would not have said this. He calls the chain good, then writes that he does not understand what the statement means; perhaps something has dropped out, and Allah knows best. He leaves the puzzle standing rather than force a meaning onto it.",
            "bn": "কুরতুবী কুশাইরীর মতও আনেন: আল্লাহর ক্ষেত্রে জাদ্দ শব্দ ব্যবহার করা জায়েজ, নইলে তা কুরআনে আসত না। তবে শব্দটা ভুল অর্থের দিকে মন টানতে পারে, তাই এড়িয়ে চলাই উত্তম। ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন: জাদ্দ মানে পিতা। জিনেরা যদি জানত যে মানুষের জাদ্দ আছে, তাহলে তারা এ কথা বলত না। ইবন কাসীর সনদটিকে ভালো বলেন। তারপরই লেখেন, এ কথার মানে তিনি বুঝতে পারছেন না। হয়তো মাঝখান থেকে কিছু বাদ পড়েছে, আল্লাহই ভালো জানেন। জোর করে কোনো অর্থ চাপিয়ে না দিয়ে তিনি ধাঁধাটা যেমন ছিল তেমনই রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wa-Annahu or Wa-Innahu",
          "bn": "ওয়া আন্নাহু, না ওয়া ইন্নাহু"
        },
        "p": [
          {
            "en": "This verse begins a run of sentences opening with the same particle, and the readers differ over its vowel. Al-Qurtubi lists those who read anna, with fatha, in twelve places through the surah, starting here: Alqama, Yahya, al-A'mash, Hamza, al-Kisa'i, Ibn Amir, Khalaf, Hafs and as-Sulami. He gives three grammatical routes for them: joined to it has been revealed to me that in 72:1; joined to the pronoun in we believed in it in 72:2; or an understood verb, we affirmed that. The Arabic text printed here carries the fatha.",
            "bn": "এই আয়াত থেকে পরপর কয়েকটি বাক্য একই অব্যয় দিয়ে শুরু হয়েছে। অব্যয়টির হরকত নিয়ে কারীদের মধ্যে মতভেদ আছে। সূরাজুড়ে বারোটি জায়গায়, এই আয়াত থেকে শুরু করে, যাঁরা যবর দিয়ে আন্না পড়েন, কুরতুবী তাঁদের নাম দেন: আলকামা, ইয়াহইয়া, আমাশ, হামযা, কিসায়ী, ইবন আমির, খালাফ, হাফস ও সুলামী। তাঁদের পক্ষে তিনি ব্যাকরণের তিনটি পথ দেখান। এক, ৭২:১ আয়াতের 'আমার কাছে ওহি এসেছে যে' কথাটির সঙ্গে যুক্ত। দুই, ৭২:২ আয়াতের 'আমরা এতে ঈমান এনেছি' কথার সর্বনামের সঙ্গে যুক্ত। তিন, উহ্য একটি ক্রিয়া, 'আমরা সত্য বলে মেনেছি যে'। এখানে ছাপা আরবি পাঠে যবরই আছে।"
          },
          {
            "en": "The rest, al-Qurtubi says, read inna, with kasra, throughout, and he calls that the correct reading, chosen by Abu Ubayda and Abu Hatim, because it is joined to they said: we have heard, and all of it is the jinn's speech. Abu Ja'far and Shayba opened only this verse and two after it as revelation. Al-Baghawi gives the fatha to the readers of Syria and Kufa, except Abu Bakr from Asim, and his own choice is also kasra throughout, since it is the jinn speaking to their people; those who open it, he says, mean: and we believed in all of that.",
            "bn": "কুরতুবী বলেন, বাকিরা সবখানে যের দিয়ে ইন্না পড়েন, আর তাঁর মতে এটাই সঠিক পাঠ। আবু উবায়দা ও আবু হাতিমও এটাই বেছে নিয়েছেন, কারণ এর সংযোগ 'তারা বলল, আমরা শুনেছি' কথাটির সঙ্গে, আর পুরোটাই জিনদের কথা। আবু জাফর ও শাইবা যবর পড়েছেন শুধু এই আয়াতে আর এর পরের দুটিতে, এগুলোকে ওহি ধরে। বাগাভী যবরের পাঠ দেন শাম ও কুফার কারীদের নামে, আসিম থেকে আবু বকরের বর্ণনা বাদে। তাঁর নিজের পছন্দও সবখানে যের, কারণ এখানে জিনেরা নিজেদের জাতির সঙ্গে কথা বলছে। আর যাঁরা যবর পড়েন, তাঁদের কাছে অর্থ দাঁড়ায়: আমরা এর সবকিছুর উপর ঈমান এনেছি।"
          },
          {
            "en": "At-Tabari's account of the readers differs in places. He reports Asim reading kasra throughout except at 72:18, where al-Qurtubi and al-Baghawi separate Hafs from Abu Bakr. His own preference also differs: fatha where the words are revelation and kasra where they are the jinn's speech, as the most eloquent and clearest in meaning, while granting that the other readings have sound grounds. He does not say on which side this verse falls. So al-Qurtubi and al-Baghawi prefer kasra throughout, at-Tabari prefers the split, and the matter is left here as they left it.",
            "bn": "কারীদের নিয়ে তাবারীর বিবরণ কিছু জায়গায় আলাদা। তাঁর বর্ণনায় আসিম সবখানে যের পড়েন, শুধু ৭২:১৮ আয়াত ছাড়া। অথচ কুরতুবী ও বাগাভী এখানে হাফস আর আবু বকরের পাঠ আলাদা করে দেখান। তাবারীর নিজের পছন্দও ভিন্ন: যেখানে কথাটা ওহি, সেখানে যবর, আর যেখানে জিনদের কথা, সেখানে যের। তাঁর মতে আরবিতে এটাই সবচেয়ে বিশুদ্ধ আর অর্থে সবচেয়ে স্পষ্ট, যদিও অন্য পাঠগুলোরও গ্রহণযোগ্য ভিত্তি আছে বলে তিনি মানেন। এই আয়াত কোন দিকে পড়ে, তা তিনি বলেননি। তাই কুরতুবী ও বাগাভী সবখানে যের পছন্দ করেন, তাবারী পছন্দ করেন ভাগ করে পড়া। বিষয়টা এখানে তাঁরা যেমন রেখেছেন, তেমনই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Clear of Every Need",
          "bn": "সব প্রয়োজন থেকে মুক্ত"
        },
        "p": [
          {
            "en": "At-Tabari glosses sahiba simply as wife. The commentators then read the negation as following from the greatness. Al-Qurtubi: exalted is the majesty of our Lord above taking a consort and a child for company or out of need for them; the Lord is above rivals and peers. As-Sa'di: from His greatness the jinn learned what showed them the falsehood of any claim that He has a consort or a child, since He has perfection in every attribute, and taking these contradicts the perfection of His self-sufficiency.",
            "bn": "তাবারী সাহিবা শব্দের সোজা অর্থ দেন: স্ত্রী। তারপর মুফাসসিররা দেখান, স্ত্রী-সন্তানের এই অস্বীকার আসলে মহত্ত্বেরই ফল। কুরতুবী বলেন, সঙ্গ পাওয়ার জন্য বা প্রয়োজনের তাগিদে স্ত্রী ও সন্তান গ্রহণ করা থেকে আমাদের রবের মহিমা অনেক ঊর্ধ্বে। প্রতিদ্বন্দ্বী ও সমকক্ষ থেকেও রব ঊর্ধ্বে। সা'দী বলেন, তাঁর মহত্ত্ব থেকেই জিনেরা বুঝে নিয়েছিল, তাঁর স্ত্রী বা সন্তান আছে এমন দাবি কতটা মিথ্যা। কারণ প্রতিটি গুণে তিনি পূর্ণ, আর স্ত্রী-সন্তান গ্রহণ তাঁর পরিপূর্ণ অমুখাপেক্ষিতার বিপরীত।"
          },
          {
            "en": "Ibn Zayd, as noted, recited Surah al-Ikhlas over this verse, setting it beside He neither begets nor is begotten (112:3). The verse is a negation about Allah, spoken by believing jinn. It names no human community, and it licenses nothing against any person or people living today; its work is to correct a picture of God, not to issue a verdict on anyone. The next verse turns to what the foolish among the jinn used to say, and that belongs to its own place.",
            "bn": "আগেই বলা হয়েছে, ইবন যায়দ এই আয়াতের ব্যাখ্যায় সূরা ইখলাস তিলাওয়াত করেছিলেন। ফলে আয়াতটি গিয়ে দাঁড়ায় 'তিনি কাউকে জন্ম দেননি, কারও থেকে জন্মও নেননি' কথাটির পাশে (১১২:৩)। আয়াতে আল্লাহ সম্পর্কে কিছু কথা অস্বীকার করা হয়েছে, আর তা এসেছে ঈমান আনা জিনদের মুখে। এখানে কোনো মানবগোষ্ঠীর নাম নেই। আজকের কোনো মানুষ বা জাতির বিরুদ্ধে কিছু বলার অনুমতিও আয়াতটি দেয় না। এর কাজ আল্লাহ সম্পর্কে ভুল ধারণা শুধরে দেওয়া, কারও উপর রায় দেওয়া নয়। পরের আয়াতে আসে জিনদের মধ্যকার নির্বোধেরা আগে কী বলত সে কথা। সে আলোচনা তার নিজের জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Greatness Beyond Our Measure",
          "bn": "আমাদের মাপের বাইরে মহিমা"
        },
        "p": [
          {
            "en": "Set side by side, the glosses share a pattern. Command, power, majesty, mention, favours, dominion, wealth, a share of fortune: each names something creatures also hold in some measure, and each says that His is beyond measure. The jinn's order matters too. They heard, believed, refused every partner, and only then described their Lord. Refusing partners was not left as a bare denial; they said why it must be so, and the reason was His greatness, which leaves no room for need.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে একটা মিল চোখে পড়ে। আদেশ, ক্ষমতা, মহিমা, জিকির, নিয়ামত, রাজত্ব, ঐশ্বর্য, ভাগ্যের অংশ: প্রতিটি এমন জিনিস, যা সৃষ্টির হাতেও কিছু না কিছু থাকে। আর প্রতিটি ব্যাখ্যাই বলে, তাঁরটা সব মাপের বাইরে। জিনদের কথার ক্রমটাও লক্ষ করার মতো। তারা শুনল, ঈমান আনল, সব শরিক অস্বীকার করল, তারপর রবের পরিচয় দিল। শরিক অস্বীকার করাটা শুধু একটা না-বাচক কথা হয়ে থাকেনি। কেন এমনই হতে হবে, তারা তাও বলেছে। কারণটা তাঁর মহত্ত্ব, যেখানে প্রয়োজনের কোনো জায়গা নেই।"
          },
          {
            "en": "The narration in al-Bukhari puts the same word on a believer's tongue after every obligatory prayer: the jadd of the one who has jadd avails him nothing against You. Whatever standing, wealth or luck we carry, we bring it to Him empty-handed. The verse also corrects a quieter mistake: worshipping as if He gained something from it. He took no consort and no child because He needs no one, and that includes our devotion. What we bring to Him is for our own good, and the fitting response is gratitude.",
            "bn": "বুখারীর বর্ণনাটি প্রতিটি ফরজ নামাজের পর মুমিনের মুখে একই শব্দ তুলে দেয়: জাদ্দওয়ালার জাদ্দ আপনার সামনে তার কোনো কাজে আসে না। আমাদের যত পদমর্যাদা, সম্পদ বা সৌভাগ্যই থাকুক, তাঁর সামনে আমরা খালি হাতেই দাঁড়াই। আয়াতটি আরও একটা নীরব ভুল শুধরে দেয়: এমনভাবে ইবাদত করা, যেন এতে তাঁর কিছু লাভ হচ্ছে। তিনি কোনো স্ত্রী বা সন্তান গ্রহণ করেননি, কারণ কারও প্রয়োজন তাঁর নেই, আমাদের ইবাদতেরও না। যা নিয়ে আমরা তাঁর কাছে যাই, তা আমাদেরই কল্যাণের জন্য। তাই এর যথাযথ জবাব হলো শুকরিয়া।"
          }
        ]
      }
    ]
  },
  "72:6": {
    "sections": [
      {
        "h": {
          "en": "An Old Habit Recalled",
          "bn": "পুরোনো এক অভ্যাসের স্মৃতি"
        },
        "p": [
          {
            "en": "Wa-annahu kana rijalun mina l-insi ya'udhuna bi-rijalin mina l-jinni fa-zaduhum rahaqa: and that there were men among humankind who sought refuge with men among the jinn, so they increased them in rahaq. At-Tabari opens the verse as Allah relating what that company of jinn said: men of humankind used to seek the protection of men of the jinn on their journeys, whenever they halted at their stopping places. Ibn Kathir voices it from the jinn's side: we used to think we had some advantage over humans, because they used to seek refuge with us.",
            "bn": "ওয়া আন্নাহু কানা রিজালুম মিনাল ইনসি ইয়াঊযূনা বি-রিজালিম মিনাল জিন্নি ফাযাদূহুম রাহাকা: আর মানুষের মধ্যে কিছু পুরুষ জিনদের মধ্যকার কিছু পুরুষের আশ্রয় নিত, ফলে তারা তাদের রাহাক বাড়িয়ে দিল। তাবারী আয়াতটির সূচনা করেন এভাবে: আল্লাহ এখানে সেই জিনদলের কথাই জানাচ্ছেন। মানুষের কিছু পুরুষ সফরে কোনো মনজিলে থামলে জিনদের কিছু পুরুষের কাছে নিরাপত্তা চাইত। ইবন কাসীর কথাটা বলান জিনদের মুখ দিয়ে: আমরা ভাবতাম, মানুষের উপর আমাদের কিছু শ্রেষ্ঠত্ব আছে, কারণ তারা আমাদের কাছে আশ্রয় চাইত।"
          },
          {
            "en": "Whether the jinn are still the speakers turns on a vowel. Al-Qurtubi notes that whoever reads anna, with fatha, makes the sentence the jinn's own words and joins it back to that a company listened in 72:1, while whoever reads inna, with kasra, makes it a fresh start in Allah's own words. He also records, under it is said, that the jinn's report breaks off here. Who reads which is set out at 72:3.",
            "bn": "কথাগুলো তখনও জিনদের কি না, তা নির্ভর করে একটি স্বরচিহ্নের উপর। কুরতুবী জানান, যিনি যবর দিয়ে আন্না পড়েন, তিনি বাক্যটিকে জিনদের কথা ধরেন এবং ৭২:১-এর 'একদল জিন শুনেছে' কথাটির সঙ্গে জুড়ে দেন। আর যিনি যের দিয়ে ইন্না পড়েন, তাঁর কাছে এখান থেকে আল্লাহর নিজের কথা নতুন করে শুরু। 'বলা হয়' বলে তিনি আরেকটি মতও আনেন: জিনদের বিবরণ এখানেই থেমে গেছে। কারা কোন পাঠ পড়েন, সে আলোচনা ৭২:৩-এ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nightfall in a Lonely Valley",
          "bn": "নির্জন উপত্যকায় রাত নামলে"
        },
        "p": [
          {
            "en": "At-Tabari gathers the early reports on what the words were. Ibn 'Abbas: a man of humankind spending the night in a valley in the Jahiliyya would say, I seek refuge with the Mighty of this valley, and that increased them in sin. Al-Hasan: when a man halted in a valley to pass the night he said, I seek refuge with the Mighty of this valley from the evil of the fools of his people. Mujahid: on going down into a valley they said, we seek refuge with the great ones of this valley.",
            "bn": "কথাগুলো ঠিক কী ছিল, তাবারী সে বিষয়ে প্রথম যুগের বর্ণনাগুলো একত্র করেন। ইবন আব্বাস বলেন, জাহিলিয়াতে মানুষের মধ্যে কেউ কোনো উপত্যকায় রাত কাটালে বলত: এই উপত্যকার প্রতাপশালীর আশ্রয় চাই। আর এতে তাদের গুনাহ বেড়ে গেল। হাসানের বর্ণনায়, কেউ রাত কাটানোর জন্য উপত্যকায় নামলে বলত: এই উপত্যকার প্রতাপশালীর আশ্রয় চাই তার কওমের নির্বোধদের অনিষ্ট থেকে। মুজাহিদ বলেন, কোনো উপত্যকায় নেমে তারা বলত: এই উপত্যকার বড়দের আশ্রয় চাই।"
          },
          {
            "en": "Ibrahim gives the jinn's side of the exchange. Halting in a valley, they would say, we seek refuge with the master of this valley, and the jinn would answer: you seek refuge with us, when we own no harm or benefit even for ourselves. Qatada: this tribe of the Arabs, on halting, said, we seek refuge with the mightiest of the people of this place. Ar-Rabi' ibn Anas: they would say that so-and-so of the jinn was lord of this valley, and whoever entered it sought refuge with that lord instead of Allah.",
            "bn": "ইবরাহীম এই লেনদেনে জিনদের জবাবটাও জানান। উপত্যকায় থামলে তারা বলত: এই উপত্যকার সর্দারের আশ্রয় চাই। তখন জিনেরা বলত: তোমরা আমাদের কাছে আশ্রয় চাইছ, অথচ নিজেদেরও কোনো ক্ষতি বা উপকার করার ক্ষমতা আমাদের নেই! কাতাদা বলেন, আরবের এই গোত্রটি কোথাও থামলে বলত: এই জায়গার বাসিন্দাদের মধ্যে যে সবচেয়ে প্রতাপশালী, তার আশ্রয় চাই। রাবী ইবন আনাসের বর্ণনায় তারা বলত, জিনদের অমুক এই উপত্যকার রব। তাই কেউ উপত্যকায় ঢুকলে আল্লাহকে বাদ দিয়ে সেই রবের আশ্রয় চাইত।"
          },
          {
            "en": "Ibn Zayd: before Islam a man halting in a valley would say, I seek refuge with the elder of this valley; when Islam came, they sought refuge with Allah and left them. Al-Baghawi gives the same formula, with the master of this valley, from an Arab traveller benighted in empty country, who then slept in safety and protection until morning. Ibn Kathir likens it to entering enemy land under a great man's protection and pledge. As-Suddi, in Ibn Kathir, adds family, wealth, children and livestock to what the traveller asked to be kept from harm.",
            "bn": "ইবন যায়দের বর্ণনায়, ইসলামের আগে কেউ উপত্যকায় থামলে বলত: এই উপত্যকার মুরুব্বির আশ্রয় চাই। ইসলাম আসার পর তারা আল্লাহর আশ্রয় চাইতে লাগল, আর ওদের ছেড়ে দিল। বাগাভী একই দোয়া আনেন, সর্দার শব্দ দিয়ে, এক আরব মুসাফিরের মুখে, বিরান প্রান্তরে যার সন্ধ্যা নেমেছে। তারপর সে ভোর পর্যন্ত নিরাপদে, সেই আশ্রয়ের ছায়ায় ঘুমাত। ইবন কাসীর এর তুলনা দেন সেই লোকের সঙ্গে, যে শত্রুর দেশে ঢোকে কোনো বড় মানুষের জিম্মা ও প্রতিশ্রুতির ভরসায়। ইবন কাসীরের উদ্ধৃতিতে সুদ্দী আরও যোগ করেন: মুসাফির নিজের পরিবার, সম্পদ, সন্তান আর পশুর নিরাপত্তাও চাইত।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Custom Spread",
          "bn": "রীতিটা যেভাবে ছড়াল"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays from Muqatil a short history: the first to seek refuge with the jinn were a people from Yemen, then from Banu Hanifa, and then it spread among the Arabs; when Islam came, they sought refuge with Allah and left the jinn. That closing line matches Ibn Zayd's in at-Tabari. As-Sa'di names the act more bluntly: humans used to worship the jinn and seek their refuge in times of fear and alarm. Ma'arif al-Qur'an says the travellers believed the valley's leader would protect them, and that this made the jinn think themselves better than humans.",
            "bn": "কুরতুবী মুকাতিলের কাছ থেকে একটি ছোট ইতিহাস আনেন। জিনের আশ্রয় সবার আগে চেয়েছিল ইয়েমেনের একদল লোক, তারপর বনু হানীফা, তারপর তা গোটা আরবে ছড়িয়ে পড়ে। ইসলাম আসার পর তারা আল্লাহর আশ্রয় চাইতে লাগল, আর জিনদের ছেড়ে দিল। শেষ কথাটি তাবারীতে ইবন যায়দের কথার সঙ্গে মিলে যায়। সা'দী কাজটাকে আরও খোলাখুলি নাম দেন: মানুষ জিনদের ইবাদত করত, আর ভয়-আতঙ্কের সময় তাদের আশ্রয় চাইত। মাআরিফুল কুরআন বলে, মুসাফিরেরা বিশ্বাস করত উপত্যকার সর্দার তাদের রক্ষা করবে। আর এতে জিনেরা নিজেদের মানুষের চেয়ে উত্তম ভাবতে শুরু করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Added to Whom",
          "bn": "কে কার বোঝা বাড়াল"
        },
        "p": [
          {
            "en": "The last three words carry the verse's real dispute. In fa-zaduhum, so they increased them, both the subject and the object are plural pronouns, and either could be the humans or the jinn. At-Tabari says plainly that the people of interpretation differed. His first group: by seeking refuge with the jinn's mighty, the humans made the jinn bolder against them and themselves grew in sin. Ibn 'Abbas: it increased them in sin. Qatada: in sin, and the jinn grew bolder against them by it; in another chain, wrongdoing. Ibrahim: the jinn grew bolder against them.",
            "bn": "আয়াতের আসল মতভেদ শেষ তিনটি শব্দে। ফাযাদূহুম, অর্থাৎ তারা তাদের বাড়িয়ে দিল। এখানে কর্তা আর কর্ম দুটোই বহুবচনের সর্বনাম। যেকোনোটা মানুষ হতে পারে, জিনও হতে পারে। তাবারী খোলাখুলি বলেন, তাফসীরকারেরা এখানে ভিন্নমত পোষণ করেছেন। তাঁর প্রথম দলের মতে, জিনদের প্রতাপশালীর আশ্রয় চেয়ে মানুষ জিনদের দুঃসাহস নিজেদের বিরুদ্ধেই বাড়িয়ে দিল, আর নিজেদের গুনাহ বাড়াল। ইবন আব্বাস বলেন, এতে তাদের গুনাহ বাড়ল। কাতাদা বলেন, গুনাহ বাড়ল, আর এর ফলে জিনেরা তাদের বিরুদ্ধে আরও দুঃসাহসী হলো। আরেক সনদে তাঁর শব্দ: খাতীআ, অর্থাৎ অপরাধ। ইবরাহীম বলেন, জিনেরা তাদের বিরুদ্ধে আরও দুঃসাহসী হলো।"
          },
          {
            "en": "At-Tabari's second group rests on Mujahid: the disbelievers increased in tughyan, transgression. His third reads rahaq as fear. Ar-Rabi' ibn Anas: it increases them in rahaq, and that is faraq, fright. Ibn Zayd: the jinn increased them in fear. So within a single commentary the word has meant sin, boldness, transgression and fright, and the pronouns have pointed in both directions. At-Tabari then states his own choice.",
            "bn": "তাবারীর দ্বিতীয় দলের ভিত্তি মুজাহিদের কথা: কাফিরদের তুগইয়ান, অর্থাৎ সীমালঙ্ঘন বেড়ে গেল। তৃতীয় দল রাহাক শব্দকে ভয় অর্থে নেয়। রাবী ইবন আনাস বলেন, এতে তাদের রাহাক বাড়ে, আর রাহাক মানে ফারাক, আতঙ্ক। ইবন যায়দ বলেন, জিনেরা তাদের ভয় বাড়িয়ে দিল। অর্থাৎ একই তাফসীরের ভেতরে শব্দটির অর্থ হয়েছে গুনাহ, দুঃসাহস, সীমালঙ্ঘন আর আতঙ্ক। সর্বনামগুলোও কখনো এদিকে, কখনো ওদিকে ইঙ্গিত করেছে। এরপর তাবারী নিজের পছন্দ জানান।"
          },
          {
            "en": "His choice: the humans, by that deed of theirs, increased the jinn in sin, that is, they increased them by it in treating as lawful what Allah had made sacred. Rahaq in the speech of the Arabs, he says, is sin and approaching what is forbidden, and he cites al-A'sha: nothing avails me short of seeing her; can a lover be healed who has not attained rahaq? At-Tabari glosses the line as meaning, so long as he has not approached the forbidden. On this reading the humans are the subject of the verb and the jinn its object.",
            "bn": "তাঁর পছন্দ: মানুষ তাদের ওই কাজের মাধ্যমে জিনদের গুনাহ বাড়িয়ে দিল। অর্থাৎ এর ফলে আল্লাহ যা হারাম করেছেন, তা হালাল গণ্য করার প্রবণতা জিনদের মধ্যে বাড়ল। তিনি বলেন, আরবদের ভাষায় রাহাক মানে গুনাহ এবং হারামের কাছে ঘেঁষা। প্রমাণ হিসেবে আনেন আশার কবিতা: তাকে না দেখে কোনো কিছুই আমার কাজে আসে না; রাহাকে না পৌঁছে কোনো প্রেমিকের মন কি জুড়ায়? তাবারী পঙ্‌ক্তিটির ব্যাখ্যা দেন এভাবে: যতক্ষণ না সে হারামের কাছে যায়। এই পাঠে ক্রিয়ার কর্তা মানুষ, আর কর্ম জিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Sin, Fear, Pride, Disbelief",
          "bn": "গুনাহ, ভয়, অহংকার, কুফর"
        },
        "p": [
          {
            "en": "Al-Qurtubi reverses at-Tabari's direction. His lead reading: the jinn increased the humans in rahaq, meaning wrongdoing and sin, which he credits to Ibn 'Abbas, Mujahid and Qatada; the increase is ascribed to the jinn because they were its cause. He then gives Mujahid's other view, that the humans increased the jinn in transgression by this seeking of refuge, until the jinn said, we have become masters of humans and jinn. Qatada again, with Abu l-'Aliya, ar-Rabi' and Ibn Zayd: the humans grew in fright and fear of the jinn. Sa'id ibn Jubayr: in disbelief.",
            "bn": "কুরতুবী তাবারীর দিকটা উল্টে দেন। তাঁর প্রধান পাঠে জিনেরা মানুষের রাহাক বাড়িয়ে দিল, অর্থাৎ অপরাধ ও গুনাহ। এ মত তিনি ইবন আব্বাস, মুজাহিদ ও কাতাদার নামে বলেন। জিনেরা যেহেতু এর কারণ ছিল, তাই বাড়ানোর কাজটা তাদের দিকে সম্বন্ধ করা হয়েছে। এরপর তিনি মুজাহিদের আরেকটি মত আনেন: এই আশ্রয় চাওয়ার ফলে মানুষ জিনদের সীমালঙ্ঘন বাড়িয়ে দিল। শেষে জিনেরা বলতে লাগল, আমরা মানুষ আর জিন দুয়েরই সর্দার হয়ে গেছি। কাতাদার আরেক মত, সঙ্গে আবুল আলিয়া, রাবী ও ইবন যায়দ: জিনদের প্রতি মানুষের ভয় আর আতঙ্ক বেড়ে গেল। সাঈদ ইবন জুবায়র বলেন: কুফর বাড়ল।"
          },
          {
            "en": "Al-Baghawi keeps the humans as subject: by seeking refuge with the jinn's leaders they increased the jinn in rahaq, and he lists the glosses side by side. Ibn 'Abbas: sin. Mujahid: transgression. Muqatil: ghayy, straying. Al-Hasan: evil. Ibrahim: 'azama, self-importance. He explains that the jinn grew in transgression through this, saying, we have become masters of jinn and humans. Ma'arif al-Qur'an, rendering the word as arrogance, likewise says the practice increased the wickedness of the jinn. In these readings it is the jinn, the ones asked for shelter, who grow worse.",
            "bn": "বাগাভী মানুষকেই কর্তা রাখেন। জিনদের নেতাদের আশ্রয় চেয়ে মানুষ জিনদের রাহাক বাড়িয়ে দিল। তারপর তিনি অর্থগুলো পাশাপাশি সাজান। ইবন আব্বাস: গুনাহ। মুজাহিদ: সীমালঙ্ঘন। মুকাতিল: গাই, অর্থাৎ পথভ্রষ্টতা। হাসান: অনিষ্ট। ইবরাহীম: আযামা, অর্থাৎ নিজেকে বড় ভাবা। তিনি ব্যাখ্যা করেন, এর ফলে জিনদের সীমালঙ্ঘন বাড়ল, তারা বলতে লাগল: আমরা জিন আর মানুষের সর্দার হয়ে গেছি। মাআরিফুল কুরআন শব্দটির অনুবাদ করে অহংকার, আর বলে এই রীতি জিনদের দুষ্টতা বাড়িয়ে দিয়েছিল। এসব পাঠে খারাপের দিকে যায় জিনেরাই, যাদের কাছে আশ্রয় চাওয়া হয়েছিল।"
          },
          {
            "en": "Ibn Kathir takes the opposite path. When the jinn saw humans seeking their refuge out of fear of them, they increased them in fear, terror and dread, so that the humans would stay more afraid and seek refuge with them all the more; he cites Abu l-'Aliya, ar-Rabi' and Zayd ibn Aslam for fear. As-Suddi, in his commentary, adds that when a man sought their refuge instead of Allah, the jinn afflicted them with harm. The Muyassar reads the same way: the jinn increased the humans in fear, terror and alarm.",
            "bn": "ইবন কাসীর যান উল্টো পথে। জিনেরা যখন দেখল মানুষ তাদের ভয়েই তাদের আশ্রয় চাইছে, তখন তারা মানুষের ভয়, ত্রাস আর আতঙ্ক বাড়িয়ে দিল। উদ্দেশ্য, মানুষ যেন আরও ভীত থাকে আর আরও বেশি করে তাদের আশ্রয় চায়। ভয় অর্থের পক্ষে তিনি আবুল আলিয়া, রাবী ও যায়দ ইবন আসলামের নাম আনেন। তাঁর তাফসীরে সুদ্দীর কথাও আছে: কেউ আল্লাহকে বাদ দিয়ে জিনদের আশ্রয় চাইলে জিনেরা তখন তাদের কষ্ট দিত। মুয়াসসারও একই পথে: জিনেরা মানুষের ভয়, ত্রাস আর আতঙ্ক বাড়িয়ে দিল।"
          },
          {
            "en": "As-Sa'di holds both directions open. His first reading has the humans increasing the jinn in transgression and arrogance once the jinn saw humans worshipping them and seeking their refuge. Then he allows that the pronoun may go back to the jinn: the jinn increased the humans in alarm and fright, to drive them to seek their refuge. So the commentators split on who did the increasing and on what was increased: sin, boldness, transgression, straying, pride, fear or disbelief. Each reading is named here with its authorities, and none is settled.",
            "bn": "সা'দী দুই দিকই খোলা রাখেন। তাঁর প্রথম পাঠে মানুষ জিনদের সীমালঙ্ঘন আর অহংকার বাড়িয়ে দিল, কারণ জিনেরা দেখল মানুষ তাদের ইবাদত করছে, তাদের আশ্রয় চাইছে। তারপর তিনি সম্ভাবনা রাখেন যে সর্বনামটি জিনদের দিকেও ফিরতে পারে। তখন অর্থ দাঁড়ায়, জিনেরা মানুষের আতঙ্ক আর ভয় বাড়িয়ে দিল, যাতে মানুষ বাধ্য হয়ে তাদেরই আশ্রয় খোঁজে। মোটকথা, তাফসীরকারেরা দুই জায়গায় বিভক্ত: কে বাড়াল, আর কী বাড়ল। গুনাহ, দুঃসাহস, সীমালঙ্ঘন, পথভ্রষ্টতা, অহংকার, ভয়, নাকি কুফর। প্রতিটি মত এখানে তার বর্ণনাকারীদের নামসহ রাখা হলো, কোনোটির পক্ষে রায় দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Can Jinn Be Called Men?",
          "bn": "জিনকেও কি পুরুষ বলা যায়?"
        },
        "p": [
          {
            "en": "The verse uses rijal, men, for both sides. Al-Qurtubi records, under it is said, a view that the word rijal is never applied to jinn. On that view the meaning becomes: men of humankind sought refuge from the evil of the jinn with men of humankind, so that a man would say, for example, I seek refuge with Hudhayfa ibn Badr from the jinn of this valley. He then gives al-Qushayri's reply, that this is arbitrary, since it is not far-fetched to call jinn rijal. Both are left standing here.",
            "bn": "আয়াতে দুই পক্ষের জন্যই রিজাল, অর্থাৎ পুরুষ শব্দটি এসেছে। কুরতুবী 'বলা হয়' বলে একটি মত উল্লেখ করেন: রিজাল শব্দ জিনদের বেলায় ব্যবহার হয় না। সে মতে অর্থ দাঁড়ায়, মানুষের কিছু পুরুষ জিনদের অনিষ্ট থেকে বাঁচতে মানুষেরই কিছু পুরুষের আশ্রয় নিত। যেমন কেউ বলত: এই উপত্যকার জিনদের থেকে হুযায়ফা ইবন বদরের আশ্রয় চাই। এরপর তিনি কুশায়রীর জবাব আনেন: এটা মনগড়া কথা, কারণ জিনদের রিজাল বলা অসম্ভব কিছু নয়। এখানেও দুটো মতই রেখে দেওয়া হলো।"
          },
          {
            "en": "On the word rahaq itself, al-Qurtubi agrees with at-Tabari's dictionary sense: in the speech of the Arabs it is sin and approaching what is forbidden, and a man is called rahiq when he is like that. He adds a Qur'anic use of the same root, wa-tarhaquhum dhilla, and abasement will cover them, from 10:27, and quotes al-A'sha's line as meaning sin. The range of meanings in the commentaries is therefore not loose guessing. It follows a word that can name a wrong committed and, as 10:27 shows, something that comes over a person.",
            "bn": "রাহাক শব্দের আভিধানিক অর্থে কুরতুবী তাবারীর সঙ্গে একমত। আরবদের ভাষায় এর মানে গুনাহ এবং হারামের কাছে যাওয়া। কেউ এমন হলে তাকে বলা হয় রাহিক। তিনি একই ধাতুর একটি কুরআনি ব্যবহারও আনেন: ওয়া তারহাকুহুম যিল্লাহ, আর লাঞ্ছনা তাদের ঢেকে ফেলবে, ১০:২৭ থেকে। আশার পঙ্‌ক্তিটিও তিনি উদ্ধৃত করেন, অর্থ গুনাহ ধরে। তাই তাফসীরগুলোতে অর্থের যে বৈচিত্র্য, তা এলোমেলো আন্দাজ নয়। শব্দটিই এমন, যা করে ফেলা অন্যায়কে বোঝাতে পারে, আবার ১০:২৭ যেমন দেখায়, মানুষকে ছেয়ে ফেলা কোনো কিছুকেও বোঝাতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Stories Told Beside the Verse",
          "bn": "আয়াতের পাশে বলা কাহিনি"
        },
        "p": [
          {
            "en": "Several commentaries carry a report from Kardam ibn Abi s-Sa'ib al-Ansari about a night he and his father spent with a shepherd, a wolf that seized a lamb, and the shepherd's appeal to the dweller of the valley, ending with the statement that this verse was then sent down in Makka. Ibn Kathir relays it from Ibn Abi Hatim, al-Baghawi gives it with a chain through ath-Tha'labi, and al-Qurtubi cites it without one. None of them grades it, and it is not presented here as an established occasion of revelation.",
            "bn": "কয়েকটি তাফসীরে কারদাম ইবন আবিস সাইব আনসারীর একটি বর্ণনা আছে। বাবার সঙ্গে এক রাখালের কাছে কাটানো এক রাত, একটি নেকড়ে যে ভেড়ার বাচ্চা তুলে নেয়, আর উপত্যকার বাসিন্দার কাছে রাখালের ফরিয়াদ নিয়ে বর্ণনাটি। শেষে বলা হয়েছে, তখন মক্কায় এই আয়াত নাযিল হয়। ইবন কাসীর এটি ইবন আবী হাতিম থেকে আনেন, বাগাভী আনেন সা'লাবীর মাধ্যমে নিজ সনদে, আর কুরতুবী সনদ ছাড়াই উল্লেখ করেন। তাঁদের কেউ এর মান নির্ণয় করেননি। তাই এখানে একে আয়াত নাযিলের প্রমাণিত প্রেক্ষাপট হিসেবে পেশ করা হচ্ছে না।"
          },
          {
            "en": "Ibn Kathir also relays from Ibn Abi Hatim a saying of 'Ikrima about how the jinn's fear of humans changed into harm done to them; it is his statement, ungraded, and nothing is built on it here. Ma'arif al-Qur'an, through al-Mazhari and a book on the voices of the jinn, tells at length how Rafi' ibn 'Umayr came to Islam, again tied to this verse; it too is left aside. None of the tafsirs fetched for this verse attaches a sound hadith to it.",
            "bn": "ইবন কাসীর ইবন আবী হাতিম থেকে ইকরিমার একটি উক্তিও আনেন। তাতে আছে, মানুষের প্রতি জিনদের ভয় কীভাবে মানুষের ক্ষতিতে গিয়ে ঠেকল। এটি ইকরিমার নিজের কথা, এর মান নির্ণয় করা হয়নি, এখানে এর উপর কিছু দাঁড় করানো হচ্ছে না। মাআরিফুল কুরআন মাযহারীর সূত্রে, জিনদের আওয়াজ বিষয়ক এক বই থেকে, রাফি ইবন উমায়রের ইসলাম গ্রহণের দীর্ঘ কাহিনি শোনায়, সেটিও এই আয়াতের সঙ্গে যুক্ত করে। সেটিও এখানে বাদ রাখা হলো। এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Shelter Only With Allah",
          "bn": "আশ্রয় কেবল আল্লাহর কাছে"
        },
        "p": [
          {
            "en": "On what the act amounts to, the commentators speak firmly. Al-Qurtubi: there is no hiding that seeking refuge with the jinn instead of seeking refuge with Allah is disbelief and shirk. The Muyassar: this seeking of refuge with other than Allah, which Allah censured in the people of the Jahiliyya, is major shirk, which Allah does not forgive except through sincere repentance from it; and the verse holds a stern warning against resorting to sorcerers, charlatans and their like. Ar-Rabi's report had already named the fault: they sought the valley's lord instead of Allah.",
            "bn": "কাজটির হুকুম নিয়ে তাফসীরকারেরা দৃঢ় ভাষায় কথা বলেন। কুরতুবী বলেন, এ কথা গোপন নয় যে আল্লাহর আশ্রয় না চেয়ে জিনের আশ্রয় চাওয়া কুফর ও শিরক। মুয়াসসার বলে, আল্লাহ ছাড়া অন্যের কাছে এই আশ্রয় চাওয়া, যার জন্য আল্লাহ জাহিলিয়াতের লোকদের নিন্দা করেছেন, বড় শিরক। খাঁটি তওবা ছাড়া আল্লাহ তা মাফ করেন না। আয়াতে জাদুকর, ভণ্ড তান্ত্রিক আর তাদের মতো লোকদের শরণাপন্ন হওয়ার বিরুদ্ধে কঠোর সতর্কবাণীও আছে। রাবীর বর্ণনা দোষটা আগেই চিহ্নিত করেছিল: তারা আল্লাহকে বাদ দিয়ে উপত্যকার রবের আশ্রয় চাইত।"
          },
          {
            "en": "The Prophet ﷺ gave the halting traveller other words. Khaula bint Hakim Sulamiyya reported: I heard Allah's Messenger ﷺ as saying: \"When anyone lands at a place, and then says: 'I seek refuge in the Perfect Word of Allah from the evil of what He has created,' nothing would harm him until he marches from that stopping place.\" Muslim records it in his Sahih (2708). No tafsir fetched here attaches it to this verse; it is set beside the verse only because it answers the same need.",
            "bn": "থেমে যাওয়া মুসাফিরকে নবী ﷺ অন্য কথা শিখিয়েছেন। খাওলা বিনতে হাকীম সুলামিয়্যা (রাঃ) তাঁকে বলতে শুনেছেন: যে কোথাও থামে, তারপর বলে, আঊযু বিকালিমাতিল্লাহিত তাম্মাতি মিন শাররি মা খালাক, অর্থাৎ আল্লাহর পরিপূর্ণ কালিমাসমূহের আশ্রয় চাই তাঁর সৃষ্টির অনিষ্ট থেকে, সেই জায়গা ছেড়ে রওনা হওয়া পর্যন্ত কোনো কিছু তার ক্ষতি করবে না। মুসলিম তাঁর সহীহ গ্রন্থে এটি এনেছেন (২৭০৮)। এখানে দেখা কোনো তাফসীর হাদীসটিকে এই আয়াতের সঙ্গে যুক্ত করেনি। আয়াতের পাশে এটি রাখা হলো শুধু এ কারণে যে, এটি একই প্রয়োজনের জবাব দেয়।"
          },
          {
            "en": "The verse describes men of the Jahiliyya and what their practice earned, and it licenses no verdict against any living person or community. Its lesson is turned inward. Fear will come, on a road at night or in a hospital corridor, and the heart will reach for some shelter. Ibrahim's jinn already said what every such shelter owns: no harm and no benefit, not even for itself. Refuge, then, is sought from the Lord to whom the believing jinn vowed, in 72:2, to join no partner.",
            "bn": "আয়াতটি জাহিলিয়াতের কিছু লোকের কথা বলে, আর তাদের সেই রীতি তাদের কী দিয়েছিল তা জানায়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে রায় দেওয়ার কোনো অনুমতি এ আয়াত দেয় না। এর শিক্ষা নিজের দিকে ফেরানোর। ভয় আসবেই, রাতের পথে কিংবা হাসপাতালের করিডোরে। মন তখন কোনো না কোনো আশ্রয় খুঁজবে। ইবরাহীমের বর্ণনার জিনেরাই বলে দিয়েছে, এমন প্রতিটি আশ্রয়ের হাতে কী আছে: ক্ষতিও নেই, উপকারও নেই, নিজের জন্যও না। তাই আশ্রয় চাইতে হবে সেই রবের কাছে, ৭২:২-এ ঈমান আনা জিনেরা যাঁর সঙ্গে কাউকে শরিক না করার অঙ্গীকার করেছিল।"
          }
        ]
      }
    ]
  },
  "72:8": {
    "sections": [
      {
        "h": {
          "en": "Reaching for the Sky",
          "bn": "আকাশের দিকে হাত বাড়ানো"
        },
        "p": [
          {
            "en": "Wa-anna lamasna as-sama'a fa-wajadnaha muli'at harasan shadidan wa-shuhuba: and we sought the sky, and found it filled with stern guards and flames. The speakers are still the company of jinn whose report opens the surah. In 72:1 and 72:2 they hear a wondrous recitation that guides to right conduct, and they believe. A run of clauses follows, opening with wa-annahu or wa-anna, and that: what they now confess about their Lord, about their own foolish ones, and about what they had wrongly assumed.",
            "bn": "ওয়া আন্না লামাসনাস সামাআ ফাওয়াজাদনাহা মুলিআত হারাসান শাদীদাওঁ ওয়া শুহুবা: আর আমরা আকাশের নাগাল চেয়েছিলাম, কিন্তু দেখলাম তা কঠোর প্রহরী আর জ্বলন্ত উল্কায় ভরা। বক্তা এখনো সেই জ্বিনদলই, যাদের কথা দিয়ে সূরাটি শুরু। ৭২:১ ও ৭২:২ আয়াতে তারা এক বিস্ময়কর তিলাওয়াত শোনে, যা সঠিক পথ দেখায়, আর তারা ঈমান আনে। এরপর একের পর এক বাক্য আসে, প্রায় প্রতিটির শুরু ওয়া আন্নাহু বা ওয়া আন্না দিয়ে। তাতে আছে রব সম্পর্কে তাদের নতুন স্বীকারোক্তি, নিজেদের নির্বোধদের কথা, আর যেসব ধারণা তারা ভুলভাবে পুষে রেখেছিল।"
          },
          {
            "en": "72:7 ends on such an assumption, that Allah would never send anyone. 72:8 turns from what they believed to what they found. 72:9 completes the report, recalling the seats they once took for listening and the flame that now lies in wait. Then 72:10 gives their verdict, which is no verdict: they do not know whether harm is meant for those on earth, or whether their Lord means right guidance for them. The verse stands between an old habit and an open question.",
            "bn": "৭২:৭ আয়াত শেষ হয় এমনই এক ধারণায়: আল্লাহ কাউকে পাঠাবেন না। ৭২:৮ আয়াতে তারা বিশ্বাসের কথা ছেড়ে অভিজ্ঞতার কথায় আসে, যা তারা নিজের চোখে দেখেছে। ৭২:৯ আয়াত সেই বিবরণ পূর্ণ করে। আগে শোনার জন্য তারা যেসব ঘাঁটিতে বসত, সেগুলোর কথা মনে করে, আর বলে এখন সেখানে উল্কা ওত পেতে থাকে। তারপর ৭২:১০ আয়াতে তাদের রায়, যা আসলে কোনো রায় নয়। তারা জানে না পৃথিবীবাসীর অমঙ্গল চাওয়া হয়েছে, নাকি তাদের রব তাদের সঠিক পথ দেখাতে চান। আয়াতটি দাঁড়িয়ে আছে এক পুরোনো অভ্যাস আর এক খোলা প্রশ্নের মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Glosses of Lamasna",
          "bn": "লামাসনার চার ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Lamasna is from the root l-m-s. The English rendering used here says we have sought, with to reach in brackets. The commentators consulted for this verse each give it a sense of reaching for. At-Tabari glosses it as talabna as-sama'a wa-aradnaha: we sought the sky and wanted it. Al-Qurtubi adds the object and the custom: talabna khabaraha kama jarat 'adatuna, we sought its news, as had been our habit. The Muyassar names a purpose: we sought to reach the sky in order to listen to the speech of its inhabitants.",
            "bn": "লামাসনা শব্দটি ল-ম-স ধাতু থেকে। এখানে ব্যবহৃত ইংরেজি অনুবাদে আছে 'আমরা চেয়েছিলাম', আর বন্ধনীতে 'পৌঁছাতে'। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, সবগুলোই শব্দটিকে নাগাল পাওয়ার চেষ্টা অর্থে নিয়েছে। তাবারী লেখেন: তালাবনাস সামাআ ওয়া আরাদনাহা, আমরা আকাশ চেয়েছিলাম, তার ইচ্ছা করেছিলাম। কুরতুবী বিষয় আর অভ্যাস দুটোই যোগ করেন: আমরা আকাশের খবর খুঁজেছিলাম, যেমনটা আমাদের চিরাচরিত অভ্যাস ছিল। মুয়াসসার উদ্দেশ্যটাও বলে দেয়: আকাশবাসীদের কথা শোনার জন্য আমরা আকাশে পৌঁছাতে চেয়েছিলাম।"
          },
          {
            "en": "As-Sa'di gives the verb a different colour: ataynaha wa-khtabarnaha, we came to it and put it to the test. He then states the point in their own terms: this was contrary to our earlier custom, for we used to be able to reach the news of the sky. The glosses do not compete. Seeking, wanting, coming and testing describe one approach from four sides, and all of them end at the same discovery: the sky was full.",
            "bn": "সা'দী ক্রিয়াটির একটু ভিন্ন অর্থ করেন: আতাইনাহা ওয়াখতাবারনাহা, আমরা সেখানে গিয়েছিলাম আর পরখ করে দেখেছিলাম। তারপর তিনি তাদের মুখেই মূল কথাটা বলেন: এটা আমাদের আগের অভ্যাসের উল্টো, কারণ আগে আমরা আকাশের খবর পর্যন্ত পৌঁছাতে পারতাম। ব্যাখ্যাগুলোর মধ্যে কোনো বিরোধ নেই। চাওয়া, ইচ্ছা করা, যাওয়া আর পরখ করা, একই চেষ্টাকে চার দিক থেকে দেখা। আর চারটিই শেষ হয় একই আবিষ্কারে: আকাশ ভরে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sky Packed With Watchmen",
          "bn": "প্রহরীতে ঠাসা আকাশ"
        },
        "p": [
          {
            "en": "Haras, al-Qurtubi notes, is the plural of haris, a guard. At-Tabari glosses it as hafaza, keepers, and al-Qurtubi identifies them as the angels. The Muyassar says the sky was filled with many angels guarding it, and al-Baghawi also has the guards from among the angels, recording from al-Kalbi that the sky meant is the lowest heaven. Al-Qurtubi explains why shadid, stern, is singular beside a plural: it follows the form of the word haras, as people say as-salaf as-salih for the righteous predecessors.",
            "bn": "কুরতুবী জানান, হারাস হলো হারিস বা প্রহরীর বহুবচন। তাবারী এর অর্থ করেন হাফাযা, রক্ষী। কুরতুবী বলেন, এরা ফেরেশতা। মুয়াসসারের ভাষায়, আকাশ ভরে গিয়েছিল অসংখ্য ফেরেশতায়, যারা তা পাহারা দেয়। বাগাভীও বলেন, প্রহরীরা ফেরেশতা। কালবী থেকে তিনি উল্লেখ করেন, এখানে আকাশ মানে সবচেয়ে নিচের আকাশ। বহুবচনের পাশে শাদীদ বা কঠোর শব্দটি একবচন কেন, কুরতুবী তাও ব্যাখ্যা করেন। শব্দটি হারাসের বাহ্যিক রূপ অনুসরণ করেছে, যেমন লোকে সৎ পূর্বসূরিদের বলে আস-সালাফুস সালিহ।"
          },
          {
            "en": "He allows a second parsing: haras may be a verbal noun, so that the sense is that it was guarded with a stern guarding. Shuhub is the plural of shihab. At-Tabari calls them the stars with which the devils used to be pelted. Al-Qurtubi calls them the swooping of burning stars that kept the devils from stealing a hearing, and al-Baghawi says simply, from the stars. Ma'arif al-Qur'an takes a distinct line on the word sama': it can mean cloud as well as sky, and it judges that cloud is meant here, so the eavesdroppers sat at the level of the clouds.",
            "bn": "কুরতুবী আরেকটি ব্যাকরণিক বিশ্লেষণেরও সুযোগ রাখেন: হারাস ক্রিয়াবাচক বিশেষ্যও হতে পারে। তখন অর্থ দাঁড়ায়, আকাশকে কঠোরভাবে পাহারা দেওয়া হয়েছিল। শুহুব হলো শিহাবের বহুবচন। তাবারী বলেন, এগুলো সেই তারকা যা দিয়ে শয়তানদের ঢিল মারা হতো। কুরতুবীর ভাষায়, জ্বলন্ত তারকার ছুটে পড়া, যা শয়তানদের গোপনে কথা শোনা থেকে আটকায়। বাগাভী ছোট করে বলেন, তারকা থেকে। মাআরিফুল কুরআন সামা শব্দ নিয়ে আলাদা পথ ধরে। শব্দটির অর্থ আকাশ যেমন, মেঘও তেমন। তার বিবেচনায় এখানে মেঘ উদ্দেশ্য, অর্থাৎ আড়ি পাতার দল বসত মেঘের স্তরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Guard Around Revelation",
          "bn": "ওহির চারপাশে পাহারা"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his note by placing the verse in time: Allah tells of the jinn when He sent His Messenger Muhammad ﷺ and sent down the Qur'an to him, and part of His guarding it was that the sky was filled with stern guards and protected on all its sides. On the next verse he gives the reason. The devils were driven from their old seats so that they could not steal anything of the Qur'an and cast it onto the tongues of soothsayers, leaving the matter confused, with no way to know who was truthful.",
            "bn": "ইবন কাসীর শুরুতেই জানিয়ে দেন, আয়াতটি কোন সময়ের কথা। আল্লাহ জানাচ্ছেন সেই সময়ের জ্বিনদের কথা, যখন তিনি তাঁর রাসূল মুহাম্মাদ ﷺ-কে পাঠালেন আর তাঁর উপর কুরআন নাজিল করলেন। কুরআন হেফাজতের অংশ হিসেবেই আকাশ কঠোর প্রহরীতে ভরে দেওয়া হলো, চারদিক থেকে ঘিরে রাখা হলো। পরের আয়াতে তিনি কারণটাও বলেন। শয়তানদের তাদের পুরোনো ঘাঁটি থেকে তাড়িয়ে দেওয়া হলো, যাতে তারা কুরআনের কিছুই চুরি করে গণকদের মুখে তুলে দিতে না পারে। তা হলে সব গুলিয়ে যেত, কে সত্যবাদী বোঝার উপায় থাকত না।"
          },
          {
            "en": "He calls this a kindness of Allah to His creation, a mercy to His servants and a protection of His Mighty Book. Ma'arif al-Qur'an makes the same point: at the Prophet's advent there arose the need to protect the heavenly revelation, and the devils' access to the upper region was stopped. At-Tabari, on the next verse, gives a report from Qatada covering this pair: the jinn used to hear what was heard in the sky; when Allah sent His Prophet, the sky was guarded and they were barred, and the jinn noticed the loss among themselves.",
            "bn": "ইবন কাসীর একে বলেন সৃষ্টির প্রতি আল্লাহর অনুগ্রহ, বান্দাদের প্রতি তাঁর রহমত, আর তাঁর মহিমান্বিত কিতাবের হেফাজত। মাআরিফুল কুরআনও একই কথা বলে। নবী ﷺ-এর আগমনের সময় আসমানি ওহি রক্ষার প্রয়োজন দেখা দিল, তাই উপরের স্তরে শয়তানদের যাতায়াত বন্ধ করে দেওয়া হলো। তাবারী পরের আয়াতে কাতাদা থেকে একটি বর্ণনা আনেন, যা এই দুই আয়াত জুড়ে। জ্বিনেরা আকাশের কথাবার্তা শুনতে পেত। আল্লাহ যখন তাঁর নবীকে পাঠালেন, আকাশে পাহারা বসল, তাদের আটকে দেওয়া হলো। জ্বিনেরা নিজেরাই টের পেল, কী যেন হারিয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Begun at the Mission",
          "bn": "নবুওয়াতের সঙ্গে শুরু"
        },
        "p": [
          {
            "en": "Here the early generations disagreed, and al-Qurtubi, on the next verse, sets out the dispute: were the devils pelted before the mission, or did the pelting begin with it? One side held that the sky was not guarded in the five hundred years between 'Isa (AS) and Muhammad ﷺ, and was guarded only because of his sending. Al-Qurtubi gives this as the view of al-Kalbi and of a group, adds that 'Atiyya al-'Awfi narrated it from Ibn 'Abbas (RA) as al-Bayhaqi mentions, and records a saying that the falling of stars came only after the mission, as one of his signs.",
            "bn": "এখানে পূর্বসূরিদের মধ্যে মতভেদ আছে। কুরতুবী পরের আয়াতের আলোচনায় পুরো বিতর্কটা তুলে ধরেন। নবুওয়াতের আগেও কি শয়তানদের উল্কা ছুড়ে মারা হতো, নাকি তা শুরু হয়েছে নবুওয়াতের সঙ্গে? এক পক্ষের মত, ঈসা (আঃ) আর মুহাম্মাদ ﷺ-এর মাঝের পাঁচশো বছর আকাশে পাহারা ছিল না। পাহারা বসেছে কেবল তাঁর আগমনের কারণে। কুরতুবী এ মত কালবী ও একদল আলেমের বলে উল্লেখ করেন। তিনি যোগ করেন, আতিয়্যা আল-আওফী এটি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন, বায়হাকী তা উল্লেখ করেছেন। আরেকটি উক্তিও তিনি আনেন: তারকা খসে পড়া শুরু হয়েছে নবুওয়াতের পরেই, আর তা নবীর নিদর্শনগুলোর একটি।"
          },
          {
            "en": "He lists others on this side. 'Abdullah ibn 'Umar (RA) said that on the day the Prophet ﷺ was given prophethood the devils were barred and pelted with flames. 'Abd al-Malik ibn Sabur said the sky was not guarded in the interval and was guarded once he was sent. Nafi' ibn Jubayr said the devils listened in the interval without being pelted. Ubayy ibn Ka'b (RA) is reported as saying that no star had been thrown since 'Isa (AS) was raised until the Prophet ﷺ was given prophethood. Al-Qurtubi also records al-Jahiz rejecting as forged every poem cited for pelting before the mission.",
            "bn": "এ পক্ষে কুরতুবী আরও কয়েকজনের নাম আনেন। আবদুল্লাহ ইবন উমার (রাঃ) বলেছেন, যেদিন নবী ﷺ নবুওয়াত পেলেন, সেদিন শয়তানদের আটকে দেওয়া হলো, আর উল্কা ছুড়ে মারা হলো। আবদুল মালিক ইবন সাবূর বলেছেন, মাঝের বিরতিকালে আকাশে পাহারা ছিল না, তিনি প্রেরিত হওয়ার পর পাহারা বসল। নাফি ইবন জুবাইরের মতে, বিরতিকালে শয়তানেরা শুনত কিন্তু তাদের ঢিল মারা হতো না। উবাই ইবন কা'ব (রাঃ) থেকে বর্ণিত, ঈসা (আঃ)-কে তুলে নেওয়ার পর থেকে নবী ﷺ নবুওয়াত পাওয়া পর্যন্ত একটি তারকাও ছোড়া হয়নি। কুরতুবী জাহিযের মতও উল্লেখ করেন। নবুওয়াতের আগে উল্কা ছোড়ার প্রমাণ হিসেবে যত কবিতা আনা হয়, জাহিয সবগুলোকে বানোয়াট বলে প্রত্যাখ্যান করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Made Stricter",
          "bn": "নাকি আরও কড়া হলো"
        },
        "p": [
          {
            "en": "The other side held that pelting existed before the mission and was increased at it, as a warning of the Prophet's coming. On this reading muli'at, it was filled, means its guard was added to. Al-Qurtubi cites a line by the pre-Islamic poet Aws ibn Hajar describing a falling star, and calls this the view of the majority. He adds a narration from Ibn 'Abbas (RA): a star was thrown while the Prophet ﷺ sat with companions, and he asked what they used to say of such a thing in the Jahiliyyah.",
            "bn": "অন্য পক্ষের মত, নবুওয়াতের আগেও উল্কা ছোড়া হতো, নবুওয়াতের সময় তা বাড়ানো হয়েছে, নবীর আগমনের সতর্কসংকেত হিসেবে। এ ব্যাখ্যায় মুলিআত, ভরে দেওয়া হয়েছে, মানে পাহারা আরও বাড়ানো হয়েছে। কুরতুবী জাহিলি যুগের কবি আওস ইবন হাজারের একটি পঙ্‌ক্তি উদ্ধৃত করেন, যেখানে খসে পড়া তারার বর্ণনা আছে। তিনি বলেন, এটিই অধিকাংশের মত। সঙ্গে আনেন ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা। নবী ﷺ সাহাবিদের নিয়ে বসে ছিলেন, এমন সময় একটি তারা ছুটে গেল। তিনি জিজ্ঞেস করলেন, জাহিলিয়াতের যুগে এমন কিছু দেখলে তোমরা কী বলতে?"
          },
          {
            "en": "They said a great man dies or is born. He replied that stars are not thrown for anyone's death or life; when Allah decrees a matter, the news passes down through the heavens and the jinn snatch at it. Al-Qurtubi says this shows pelting before the mission, and gives a report from al-Zuhri: asked whether there was pelting in the Jahiliyyah, he said yes; asked about 72:9, he said it was made harsher and stricter when the Prophet ﷺ was sent. Ibn Qutayba held the same: before, they stole a hearing and were pelted at times, and after the mission they were barred altogether.",
            "bn": "তাঁরা বললেন, আমরা বলতাম কোনো বড় মানুষ মারা গেছেন বা জন্মেছেন। তিনি বললেন, কারও মৃত্যু বা জন্মের জন্য তারা ছোড়া হয় না। আল্লাহ যখন কোনো বিষয়ের ফয়সালা করেন, সে খবর আসমান থেকে আসমানে নেমে আসে, আর জ্বিনেরা তা ছোঁ মেরে নিতে চায়। কুরতুবী বলেন, এতে বোঝা যায় নবুওয়াতের আগেও উল্কা ছোড়া হতো। তিনি যুহরীর একটি বর্ণনাও আনেন। তাঁকে জিজ্ঞেস করা হলো, জাহিলিয়াতে কি উল্কা ছোড়া হতো? তিনি বললেন, হ্যাঁ। ৭২:৯ আয়াত সম্পর্কে জিজ্ঞেস করলে বললেন, নবী ﷺ প্রেরিত হওয়ার পর তা আরও কঠিন ও কড়া করা হয়েছে। ইবন কুতাইবারও একই মত। আগে তারা চুরি করে শুনত আর মাঝে মাঝে ঢিল খেত। নবুওয়াতের পর তাদের পুরোপুরি আটকে দেওয়া হয়।"
          },
          {
            "en": "Al-Qurtubi then states a preference, and it is his: the view that pelting existed before is the sounder, because of the words found it filled, which he reads as an increase in the sky's guard. Ibn Kathir writes that shooting stars did occur before, though rarely, and quotes as-Suddi: the sky was never guarded except when there was a prophet on earth or Allah's religion was dominant. Ma'arif al-Qur'an holds that the flames existed from the start but were not used to repel the devils before the Prophet's advent. Each position stays with its holder.",
            "bn": "এরপর কুরতুবী নিজের পছন্দের কথা বলেন, আর সেটা তাঁরই মত। তাঁর বিবেচনায় আগেও উল্কা ছোড়া হতো, এ মতই বেশি সঠিক। দলিল আয়াতের 'ভরা পেলাম' কথাটি, যা তিনি পাহারা বাড়ানোর অর্থে পড়েন। ইবন কাসীর লেখেন, আগেও তারা খসে পড়ার ঘটনা ঘটত, তবে কালেভদ্রে। তিনি সুদ্দীর উক্তি আনেন: পৃথিবীতে কোনো নবী থাকলে, কিংবা আল্লাহর দ্বীন বিজয়ী থাকলে, কেবল তখনই আকাশে পাহারা বসত। মাআরিফুল কুরআনের মত, উল্কা শুরু থেকেই ছিল, কিন্তু নবী ﷺ-এর আগমনের আগে শয়তান তাড়ানোর কাজে তা ব্যবহৃত হয়নি। প্রতিটি মত তার প্রবক্তার নামেই থাকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Back on the 'Ukaz Road",
          "bn": "উকাযের পথে ফিরে আসা"
        },
        "p": [
          {
            "en": "One sound narration ties the guarded sky to the Qur'an's first hearing among the jinn. Sahih al-Bukhari 4921, in the Dar-us-Salam numbering, from Ibn 'Abbas (RA), is quoted here whole: “Allah's Messenger (ﷺ) went out along with a group of his companions towards 'Ukaz Market. At that time something intervened between the devils and the news of the Heaven, and flames were sent down upon them, so the devils returned. Their fellow-devils said, ‘What is wrong with you?’ They said, ‘Something has intervened between us and the news of the Heaven, and fires (flames) have been shot at us.’",
            "bn": "একটি সহীহ বর্ণনা পাহারায় ঘেরা আকাশকে জ্বিনদের প্রথম কুরআন শোনার ঘটনার সঙ্গে জুড়ে দেয়। দারুস সালাম নম্বর অনুযায়ী সহীহ বুখারী ৪৯২১, ইবন আব্বাস (রাঃ) থেকে, এখানে পুরোটাই উদ্ধৃত হলো: “রাসূলুল্লাহ ﷺ তাঁর একদল সাহাবিকে নিয়ে উকায বাজারের উদ্দেশে রওনা হলেন। তখন শয়তানদের আর আকাশের খবরের মাঝে আড়াল পড়ে গিয়েছিল, তাদের দিকে উল্কা পাঠানো হচ্ছিল। শয়তানেরা ফিরে এল। অন্যরা জিজ্ঞেস করল, ‘তোমাদের কী হয়েছে?’ তারা বলল, ‘আমাদের আর আকাশের খবরের মাঝে আড়াল পড়ে গেছে, আমাদের দিকে উল্কা ছোড়া হচ্ছে।’"
          },
          {
            "en": "“Their fellow-devils said, ‘Nothing has intervened between you and the news of the Heaven, but an important event has happened. Therefore, travel all over the world, east and west, and try to find out what has happened.’ And so they set out and travelled all over the world, east and west, looking for that thing which intervened between them and the news of the Heaven.",
            "bn": "“তারা বলল, ‘নিশ্চয়ই নতুন কিছু ঘটেছে, তা ছাড়া আর কিছুই তোমাদের আর আকাশের খবরের মাঝে আড়াল হয়নি। তাই পৃথিবীর পূর্ব থেকে পশ্চিম চষে বেড়াও, দেখো ঘটনাটা কী।’ তারা বেরিয়ে পড়ল। পৃথিবীর পূর্ব-পশ্চিম ঘুরে বেড়াতে লাগল, খুঁজতে লাগল কোন জিনিস তাদের আর আকাশের খবরের মাঝে আড়াল হয়ে দাঁড়িয়েছে।"
          },
          {
            "en": "“Those of the devils who had set out towards Tihama, went to Allah's Messenger (ﷺ) at Nakhla (a place between Mecca and Taif) while he was on his way to 'Ukaz Market. (They met him) while he was offering the Fajr prayer with his companions. When they heard the Holy Qur'an being recited (by Allah's Messenger (ﷺ)), they listened to it and said (to each other), ‘This is the thing which has intervened between you and the news of the Heavens.’",
            "bn": "“যারা তিহামার দিকে গিয়েছিল, তারা নাখলায় রাসূলুল্লাহ ﷺ-এর কাছে এসে পৌঁছল। নাখলা মক্কা আর তায়েফের মাঝের এক জায়গা। তিনি তখন উকায বাজারের পথে, সাহাবিদের নিয়ে ফজরের নামাজ পড়ছিলেন। কুরআনের তিলাওয়াত কানে আসতেই তারা মন দিয়ে শুনল, তারপর একে অন্যকে বলল, ‘এটাই সেই জিনিস, যা তোমাদের আর আকাশের খবরের মাঝে আড়াল হয়ে দাঁড়িয়েছে।’"
          },
          {
            "en": "“Then they returned to their people and said, ‘O our people! We have really heard a wonderful recital (Qur'an). It gives guidance to the right, and we have believed therein. We shall not join in worship, anybody with our Lord.’ Then Allah revealed to His Prophet (Surat al-Jinn): ‘Say: It has been revealed to me that a group of Jinns listened (to the Qur'an).’ The statement of the Jinns was revealed to him.”",
            "bn": "“সেখান থেকে তারা নিজেদের সম্প্রদায়ের কাছে ফিরে গিয়ে বলল, ‘হে আমাদের সম্প্রদায়! আমরা এক বিস্ময়কর কুরআন শুনেছি, যা সঠিক পথ দেখায়। আমরা তাতে ঈমান এনেছি, আমাদের রবের সঙ্গে কাউকে কখনো শরিক করব না।’ তখন আল্লাহ তাঁর নবী ﷺ-এর উপর নাজিল করলেন (সূরা জ্বিন): ‘বলুন, আমার কাছে ওহি এসেছে যে জ্বিনদের একটি দল মনোযোগ দিয়ে শুনেছে।’ তাঁর কাছে আসলে ওহি করা হয়েছিল জ্বিনদের কথাই।”"
          },
          {
            "en": "Al-Bukhari placed it in his Sahih, and that placement is his grading. Its chain runs through Sa'id ibn Jubayr, and at-Tabari, on this very verse, gives a report from Sa'id in the same vein: when the jinn were pelted they said that what had happened in the sky was for something that had happened on earth, and they searched until they saw the Prophet ﷺ leading his companions in the dawn prayer, then went back to their people as warners.",
            "bn": "বুখারী বর্ণনাটিকে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। সেখানে রাখাটাই এর মান সম্পর্কে তাঁর রায়। এর সনদ সাঈদ ইবন জুবাইরের মধ্য দিয়ে এসেছে। তাবারী এই আয়াতেই সাঈদ থেকে একই ধাঁচের একটি বর্ণনা আনেন। উল্কার আঘাত খেয়ে জ্বিনেরা বলল, আকাশে যা ঘটেছে, তা পৃথিবীতে ঘটা কোনো কিছুর কারণে। তারা খুঁজতে খুঁজতে দেখল, নবী ﷺ সাহাবিদের নিয়ে ফজরের নামাজ পড়ছেন। তারপর তারা সতর্ককারী হয়ে নিজেদের সম্প্রদায়ের কাছে ফিরে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Familiar Door Shuts",
          "bn": "চেনা দরজা বন্ধ হলে"
        },
        "p": [
          {
            "en": "Ibn Kathir says that when so many shooting stars appeared, humans and jinn alike were alarmed and thought it the end of the world. In 72:10 Ibn Kathir notices their courtesy: they attributed no evil to anyone, and attributed the good to Allah. The verse makes no claim about the physics of the sky, and neither does this article. It reports what a company of jinn found when an old habit stopped working.",
            "bn": "ইবন কাসীর বলেন, এত উল্কা দেখা দিলে মানুষ আর জ্বিন দুই-ই আতঙ্কিত হয়ে পড়ল, ভাবল দুনিয়া বুঝি শেষ হয়ে যাচ্ছে। ৭২:১০ আয়াতে ইবন কাসীর তাদের আদবও লক্ষ করেন: অমঙ্গলের ইচ্ছা তারা কারও উপর চাপায়নি, কিন্তু মঙ্গলের ইচ্ছা জুড়েছে আল্লাহর সঙ্গে। আকাশের গঠন নিয়ে আয়াতটি কোনো দাবি করে না, এ লেখাও করে না। আয়াতটি শুধু জানায়, পুরোনো অভ্যাস অকেজো হয়ে গেলে একদল জ্বিন কী দেখতে পেয়েছিল।"
          },
          {
            "en": "The verse describes jinn and devils in the unseen. It licenses nothing against any living person or community, and gives nobody warrant to brand others as in league with them. What it leaves the reader is the shape of the story. A door the jinn had always used was shut to guard Allah's word, and their account moves on to guidance heard and believed. A closed way can be the start of a better search.",
            "bn": "আয়াতটি গায়েবের জগতের জ্বিন আর শয়তানদের বর্ণনা দেয়। এতে কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি নেই, কাউকে তাদের দোসর বলে দাগিয়ে দেওয়ার অধিকারও কারও নেই। পাঠকের হাতে থাকে কাহিনিটার ধরনটুকু। যে দরজা জ্বিনেরা বরাবর ব্যবহার করত, আল্লাহর বাণী হেফাজতের জন্য তা বন্ধ হলো। তারপর তাদের কাহিনি এগোল হিদায়াতের দিকে: তারা তা শুনল, তাতে ঈমান আনল। বন্ধ পথ কখনো কখনো আরও ভালো এক খোঁজের শুরু হয়ে দাঁড়ায়।"
          }
        ]
      }
    ]
  },
  "72:9": {
    "sections": [
      {
        "h": {
          "en": "Seats Kept for Listening",
          "bn": "শোনার জন্য পাতা আসন"
        },
        "p": [
          {
            "en": "Wa-anna kunna naq'udu minha maqa'ida lis-sam'i, fa-man yastami'i l-ana yajid lahu shihaban rasada: and we used to sit therein in positions for hearing, but whoever listens now will find a burning flame lying in wait for him. The jinn who open the surah are still giving their report. In 72:8 they said they reached for the sky and found it filled with stern guards and flames. The verse has two halves, an old habit and a present danger, and the word now stands between them.",
            "bn": "ওয়া আন্না কুন্না নাকউদু মিনহা মাকাইদা লিসসাম'ই, ফামাই ইয়াসতামি'ইল আ-না ইয়াজিদ লাহু শিহাবার রাসাদা: আমরা আগে সেখানে শোনার জন্য ঘাঁটিতে বসতাম, কিন্তু এখন যে কান পাতে, সে দেখে এক জ্বলন্ত শিখা তার জন্য ওত পেতে আছে। সূরার শুরুর সেই জ্বিনেরাই এখনো তাদের বিবরণ দিয়ে চলেছে। ৭২:৮ আয়াতে তারা বলেছিল, আকাশের নাগাল চাইতে গিয়ে তারা দেখল তা কঠোর প্রহরী আর উল্কায় ভরা। আয়াতের দুই ভাগ: এক পুরোনো অভ্যাস, আর এক বর্তমান বিপদ। মাঝখানে দাঁড়িয়ে আছে একটি শব্দ, এখন।"
          },
          {
            "en": "Minha, al-Qurtubi says, means from the sky, and maqa'id are places where a listener sits for the news of the sky. At-Tabari puts the gloss in the jinn's own mouth: we, the company of jinn, used to sit in seats in the sky to hear what happens there and what is to come. The Muyassar says they took places in the sky to listen to its news. As-Sa'di adds what they carried off: we would snatch from the news of the sky whatever Allah willed.",
            "bn": "কুরতুবী বলেন, মিনহা মানে আকাশ থেকে। আর মাকাইদ হলো এমন জায়গা, যেখানে বসে আকাশের খবর শোনা হয়। তাবারী ব্যাখ্যাটা জ্বিনদের মুখেই বসিয়ে দেন: আমরা জ্বিনেরা আকাশে ঘাঁটি গেড়ে বসতাম, সেখানে কী ঘটছে আর কী ঘটবে তা শোনার জন্য। মুয়াসসার বলে, আকাশের খবর শুনতে তারা সেখানে কিছু জায়গা বেছে নিয়েছিল। সা'দী জানান তারা কী নিয়ে আসত: আল্লাহ যতটুকু চাইতেন, আকাশের খবরের ততটুকু আমরা ছোঁ মেরে নিতাম।"
          },
          {
            "en": "Al-Qurtubi names who sat there and why. The rebellious ones among the jinn did this, he says, to hear the news of the sky from the angels so that they could cast it to the soothsayers. Then Allah guarded the sky with burning flames when He sent His Messenger, and it was at that time that the jinn said: whoever listens now will find a flame lying in wait for him. The shihab, he explains, is the burning star.",
            "bn": "কারা সেখানে বসত আর কেন, কুরতুবী তা স্পষ্ট করেন। তাঁর ভাষায়, জ্বিনদের মধ্যে যারা উদ্ধত, তারাই এ কাজ করত। ফেরেশতাদের কাছ থেকে আকাশের খবর শুনে তা গণকদের কাছে পৌঁছে দেওয়াই ছিল উদ্দেশ্য। তারপর আল্লাহ যখন তাঁর রাসূলকে পাঠালেন, তখন জ্বলন্ত উল্কা দিয়ে আকাশ পাহারার ব্যবস্থা করলেন। সে সময়ই জ্বিনেরা বলল: এখন যে কান পাতে, সে দেখে এক শিখা তার জন্য ওত পেতে আছে। কুরতুবী বলেন, শিহাব মানে জ্বলন্ত তারা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sky, or the Cloud",
          "bn": "আকাশ, নাকি মেঘ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, commenting on this verse and the one before it, gives a view of its own: the word sama' is used both for the sky and for the cloud, and here it takes the second sense. On this reading the jinn and devils went up as far as the clouds, took their positions there and listened in on the angels. The view is Ma'arif's. At-Tabari and al-Qurtubi both gloss minha plainly as from the sky.",
            "bn": "এ আয়াত ও তার আগের আয়াতের আলোচনায় মাআরিফুল কুরআন নিজস্ব একটি মত দেয়। সামা শব্দটি আকাশ অর্থেও আসে, মেঘ অর্থেও। মাআরিফের মতে এখানে দ্বিতীয় অর্থটিই উদ্দেশ্য। এই পাঠে জ্বিন আর শয়তানেরা মেঘ পর্যন্ত উঠত, সেখানে বসে ফেরেশতাদের কথায় কান পাতত। মতটি মাআরিফের নিজের। তাবারী আর কুরতুবী দুজনেই মিনহার সোজা অর্থ করেছেন আকাশ থেকে।"
          },
          {
            "en": "As its proof Ma'arif cites a narration of 'A'isha (RA) in al-Bukhari. It is Sahih al-Bukhari 3210, in the Dar-us-Salam numbering, quoted here whole: “I heard Allah's Messenger (ﷺ) saying, ‘The angels descend, the clouds and mention this or that matter decreed in the Heaven. The devils listen stealthily to such a matter, come down to inspire the soothsayers with it, and the latter would add to it one-hundred lies of their own.’” The Arabic reads fi l-'anan, wa-huwa s-sahab: in the 'anan, which is the cloud.",
            "bn": "প্রমাণ হিসেবে মাআরিফ বুখারীতে আয়েশা (রাঃ)-এর একটি বর্ণনা উল্লেখ করে। সেটি সহীহ বুখারী ৩২১০, দারুস সালাম নম্বর অনুযায়ী। পুরোটা এখানে দেওয়া হলো: “আমি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছি, ‘ফেরেশতারা আনানে নামেন, আর আনান হলো মেঘ। সেখানে তাঁরা আসমানে ফয়সালা হওয়া কোনো বিষয়ের আলোচনা করেন। শয়তানেরা চুরি করে তা শুনে নেয়, তারপর গণকদের কাছে তা গোপনে পৌঁছে দেয়। গণকেরা তার সঙ্গে নিজেদের পক্ষ থেকে একশো মিথ্যা জুড়ে দেয়।’” (আমাদের অনুবাদ)"
          },
          {
            "en": "Al-Bukhari placed it in his Sahih, and that placement is his grading. He did not attach it to this verse; Ma'arif brings it here. Ma'arif then sets beside it a report in al-Bukhari from Abu Hurayra (RA) and one in Muslim from Ibn 'Abbas (RA), in which the angels discuss Allah's command in the sky, and says there is no conflict: the command may pass down level by level until angels reach the cloud and speak of it there. That reconciling is Ma'arif's, after al-Mazhari. The Abu Hurayra report is discussed at 37:8.",
            "bn": "বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন, আর সেখানে রাখাই তাঁর পক্ষ থেকে মান নির্ধারণ। তিনি একে এ আয়াতের সঙ্গে জোড়েননি, মাআরিফ এটি এখানে এনেছে। এরপর মাআরিফ পাশে রাখে বুখারীতে আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা আর মুসলিমে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা। সেগুলোতে ফেরেশতারা আসমানে আল্লাহর হুকুম নিয়ে আলোচনা করেন। মাআরিফ বলে, এতে বিরোধ নেই। হুকুম স্তরে স্তরে নেমে আসতে পারে, শেষে ফেরেশতারা মেঘে নেমে সে নিয়ে কথা বলেন। এই সমন্বয় মাআরিফের, মাযহারীর অনুসরণে। আবু হুরায়রা (রাঃ)-এর বর্ণনাটির আলোচনা আছে ৩৭:৮ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Meteor in the Night",
          "bn": "রাতের আকাশে ছুটন্ত তারা"
        },
        "p": [
          {
            "en": "The report Ma'arif names from Muslim is Sahih Muslim 2229, from Ibn 'Abbas (RA), who had it from a man of the Ansar. Al-Qurtubi gives it at this verse without naming a collection. It is quoted whole: “A person from the Ansar who was amongst the Companions of Allah's Messenger (ﷺ) reported to me: As we were sitting during the night with Allah's Messenger (ﷺ), a meteor shot gave a dazzling light. Allah's Messenger (ﷺ) said: What did you say in the pre-Islamic days when there was such a shot (of meteor)?",
            "bn": "মাআরিফ মুসলিমের যে বর্ণনার কথা বলে, সেটি সহীহ মুসলিম ২২২৯। ইবন আব্বাস (রাঃ) এটি শুনেছেন আনসারদের এক ব্যক্তির কাছ থেকে। কুরতুবী এটি এখানে এনেছেন, কোনো গ্রন্থের নাম না বলে। পুরোটা এখানে দেওয়া হলো: “আনসারদের মধ্য থেকে নবী ﷺ-এর এক সাহাবি আমাকে জানিয়েছেন: এক রাতে তাঁরা রাসূলুল্লাহ ﷺ-এর সঙ্গে বসে ছিলেন। তখন একটি তারা ছুটে গেল, আর চারদিক আলোকিত হয়ে উঠল। রাসূলুল্লাহ ﷺ তাঁদের বললেন, ‘জাহিলিয়াতের যুগে এমন তারা ছুটলে তোমরা কী বলতে?’"
          },
          {
            "en": "“They said: Allah and His Messenger know best (the actual position), but we, however, used to say that that very night a great man had been born and a great man had died, whereupon Allah's Messenger (ﷺ) said: (These meteors) are shot neither at the death of anyone nor on the birth of anyone. Allah, the Exalted and Glorious, issues Command when He decides to do a thing. Then (the Angels) supporting the Throne sing His glory, then sing the dwellers of heaven who are near to them until this glory of God reaches them who are in the heaven of this world.",
            "bn": "“তাঁরা বললেন, ‘আল্লাহ ও তাঁর রাসূলই ভালো জানেন। আমরা বলতাম, আজ রাতে কোনো মহান ব্যক্তি জন্মেছেন, কোনো মহান ব্যক্তি মারা গেছেন।’ রাসূলুল্লাহ ﷺ বললেন, ‘কারও মৃত্যুর জন্য তা ছোড়া হয় না, কারও জীবনের জন্যও নয়। বরং আমাদের রব, বরকতময় ও সুউচ্চ তাঁর নাম, যখন কোনো বিষয়ের ফয়সালা করেন, তখন আরশ বহনকারীরা তাসবীহ পাঠ করেন। তারপর তাঁদের কাছের আসমানের বাসিন্দারা তাসবীহ পাঠ করেন। এভাবে তাসবীহ পৌঁছে যায় নিকটতম আসমানের বাসিন্দাদের কাছে।"
          },
          {
            "en": "“Then those who are near the supporters of the Throne ask these supporters of the Throne: What your Lord has said? And they accordingly inform them what He says. Then the dwellers of heaven seek information from them until this information reaches the heaven of the world. In this process of transmission (the jinn snatches) what he manages to overhear and he carries it to his friends. And when the Angels see the jinn they attack them with meteors. If they narrate only which they manage to snatch that is correct but they alloy it with lies and make additions to it.”",
            "bn": "“তারপর আরশ বহনকারীদের কাছের ফেরেশতারা তাঁদের জিজ্ঞেস করেন, তোমাদের রব কী বললেন? তাঁরা জানিয়ে দেন তিনি কী বলেছেন। এরপর আসমানের বাসিন্দারা একে অপরের কাছে খবর জানতে চান, শেষে খবরটি নিকটতম আসমানে পৌঁছায়। তখন জ্বিনেরা শোনা কথা ছোঁ মেরে নিয়ে তাদের বন্ধুদের কাছে ছুড়ে দেয়, আর তাদের দিকে উল্কা ছোড়া হয়। হুবহু যা নিয়ে আসে, তা সত্য। কিন্তু তারা তাতে মিথ্যা মেশায় আর বাড়িয়ে বলে।’” (আমাদের অনুবাদ)"
          },
          {
            "en": "Muslim placed it in his Sahih, and that placement is his grading. Like the report of 'A'isha (RA), it is not tied by its collector to this verse. What it adds to the verse is a picture of the seats. The listening was a chain of glorification and question passing down through the heavens, and the jinn's part in it was theft at the lowest step, followed by a flame.",
            "bn": "মুসলিম বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন, আর সেখানে রাখাই তাঁর পক্ষ থেকে মান নির্ধারণ। আয়েশা (রাঃ)-এর বর্ণনার মতো এটিও সংকলক এ আয়াতের সঙ্গে জোড়েননি। তবে আয়াতের সেই ঘাঁটিগুলোর একটা ছবি এখান থেকে পাওয়া যায়। আসমানের পর আসমান বেয়ে তাসবীহ আর প্রশ্নের এক ধারা নিচে নামে। জ্বিনদের ভূমিকা ছিল সবচেয়ে নিচের ধাপে চুরি করা, তারপর তাদের দিকে ধেয়ে আসত উল্কা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight of Al-Ana",
          "bn": "আল-আন শব্দের ভার"
        },
        "p": [
          {
            "en": "The verse itself rests its weight on one word, al-ana, now. Whether pelting existed before the mission and was made stricter, or began with it, is set out from al-Qurtubi at 72:8 and is not retold here. Ibn Kathir glosses the word as today: whoever seeks to steal a hearing today finds a flame lying in wait for him. The Muyassar sets the two times side by side: before that we took places in the sky; whoever tries now finds the flame.",
            "bn": "আয়াতের পুরো ভার একটি শব্দের উপর: আল-আন, এখন। নবী ﷺ প্রেরিত হওয়ার আগেও উল্কা ছোড়া হতো আর তখন তা কঠোর হলো, নাকি তখনই শুরু হলো, সে মতভেদ কুরতুবীর বরাতে ৭২:৮ আয়াতে আলোচিত হয়েছে, এখানে তা আর বলা হচ্ছে না। ইবন কাসীর শব্দটির অর্থ করেন আজ: আজ যে চুরি করে শুনতে চায়, সে দেখে এক শিখা তার জন্য ওত পেতে আছে। মুয়াসসার দুই সময় পাশাপাশি রাখে: এর আগে আমরা আকাশে জায়গা নিতাম, আর এখন যে চেষ্টা করে, সে শিখার মুখোমুখি হয়।"
          },
          {
            "en": "Ibn Kathir goes on to describe the flame: it does not pass over him or go beyond him, but wipes him out and destroys him. The Muyassar says it burns and destroys him. Qatada, in at-Tabari, gives the turn in plain terms: the jinn used to hear what was heard in the sky, and when Allah sent His Prophet the sky was guarded, they were barred from it, and they felt the loss among themselves. As-Sa'di pauses on the change itself and calls it a matter of great import and weighty news.",
            "bn": "ইবন কাসীর শিখাটির বর্ণনাও দেন: তা তাকে পাশ কাটিয়ে যায় না, তাকে ছাড়িয়েও যায় না, বরং তাকে নিশ্চিহ্ন করে ধ্বংস করে দেয়। মুয়াসসার বলে, শিখাটি তাকে পুড়িয়ে ধ্বংস করে। তাবারী কাতাদার যে কথা আনেন, তাতে মোড়টা সোজা ভাষায় ধরা: জ্বিনেরা আসমানের কথা শুনত। আল্লাহ যখন তাঁর নবীকে পাঠালেন, আসমানে পাহারা বসল, তাদের ঠেকিয়ে দেওয়া হলো, আর জ্বিনেরা নিজেদের মধ্যে সেই অভাব টের পেল। সা'দী এই পরিবর্তনের সামনে থেমে বলেন, এ এক বিরাট ব্যাপার, গুরুতর এক খবর।"
          }
        ]
      },
      {
        "h": {
          "en": "Watchers, or the Flame Itself",
          "bn": "প্রহরী, নাকি শিখা নিজেই"
        },
        "p": [
          {
            "en": "Rasad is the verse's last word, and al-Qurtubi records two ways of reading it. On the first, rasad is from among the angels: a flame, and watchers lying in wait. Rasad, he explains, is the guard of a thing, with the plural arsad, and elsewhere the word may itself be a plural, like haras, guards, with the singular rasid. On this reading the flame does not act alone: angels keep watch alongside it.",
            "bn": "আয়াতের শেষ শব্দ রাসাদ, আর কুরতুবী এর দুই রকম পাঠ উল্লেখ করেন। প্রথম পাঠে রাসাদ ফেরেশতাদের মধ্য থেকে: এক শিখা, আর ওত পেতে থাকা প্রহরী। কুরতুবী বলেন, রাসাদ মানে কোনো কিছুর পাহারাদার, এর বহুবচন আরসাদ। অন্য জায়গায় শব্দটি নিজেই বহুবচন হতে পারে, যেমন হারাস মানে প্রহরীরা, আর তার একবচন রাসিদ। এ পাঠে শিখা একা নয়, তার পাশে ফেরেশতারাও পাহারায় থাকেন।"
          },
          {
            "en": "On the second reading, rasad is the flame itself: a flame made ready for him, to be pelted with. The word then has the pattern fa'al in the sense of maf'ul, like khabat and nafad, he says. Al-Qurtubi introduces both with it is said and does not choose. The others consulted here describe the flame alone. At-Tabari: a flame of fire set in wait for him. Al-Baghawi: set in wait for him, to be thrown at him. As-Sa'di: set in wait for him, readied to destroy and burn him. None of them mentions the angels at this word.",
            "bn": "দ্বিতীয় পাঠে রাসাদ শিখা নিজেই: এমন শিখা যা তার জন্য প্রস্তুত রাখা, তাকে ছুড়ে মারার জন্য। তখন শব্দটি ফা'আল ওজনে, কিন্তু অর্থ মাফউলের, যেমন খাবাত আর নাফাদ, কুরতুবী বলেন। দুটি পাঠই তিনি 'বলা হয়' দিয়ে আনেন, কোনোটি বেছে নেন না। এখানে দেখা অন্য তাফসীরগুলো শুধু শিখার কথাই বলে। তাবারী: আগুনের শিখা, যা তার জন্য ওত পেতে রাখা। বাগাভী: তার জন্য ওত পেতে রাখা, তার দিকে ছোড়ার জন্য। সা'দী: তার জন্য ওত পেতে রাখা, তাকে ধ্বংস করে পুড়িয়ে দিতে প্রস্তুত। এই শব্দে তাঁদের কেউ ফেরেশতাদের কথা আনেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why They Keep Climbing",
          "bn": "তবু কেন তারা ওঠে"
        },
        "p": [
          {
            "en": "The flame leaves a question, and al-Qurtubi raises it through a scholar he calls al-Hafiz. If someone asks how the jinn expose themselves to burning once they know what awaits them, the answer is that Allah makes them forget it, so that the trial becomes greater. So too Iblis is made to forget at every moment what awaits him, though Allah told him: and upon you is the curse until the Day of Recompense (15:35). Were it not so, al-Hafiz says, the test of obligation would not be realised.",
            "bn": "শিখাটি একটা প্রশ্ন রেখে যায়, আর কুরতুবী তা তোলেন এক আলেমের বরাতে, যাঁকে তিনি আল-হাফিজ বলেন। কেউ যদি জিজ্ঞেস করে, পরিণাম জানার পরও জ্বিনেরা কেন নিজেদের পুড়ে মরার মুখে ঠেলে দেয়? উত্তর হলো, আল্লাহ তাদের তা ভুলিয়ে দেন, যাতে পরীক্ষা আরও বড় হয়। ইবলীসকেও প্রতি মুহূর্তে ভুলিয়ে রাখা হয় তার জন্য কী অপেক্ষা করছে, অথচ আল্লাহ তাকে বলে দিয়েছেন: কিয়ামত দিবস পর্যন্ত তোমার উপর লানত (১৫:৩৫)। আল-হাফিজ বলেন, এমন না হলে দায়িত্বের পরীক্ষা বাস্তবায়িত হতো না।"
          },
          {
            "en": "The explanation is al-Hafiz's, reported by al-Qurtubi; the verse itself states only the flame. People also return to what they have seen burn others, a habit or a hunger whose end they know and somehow forget at the moment of reaching for it. The jinn of this surah did something different. Faced with a shut door, they asked what had changed, and that question led them to the Qur'an.",
            "bn": "ব্যাখ্যাটি আল-হাফিজের, কুরতুবী তা উদ্ধৃত করেছেন। আয়াত নিজে শুধু শিখার কথা বলে। মানুষও ফিরে যায় এমন জিনিসের কাছে, যা অন্যদের পুড়তে দেখেছে। কোনো অভ্যাস বা লোভ, যার পরিণাম তার জানা, অথচ হাত বাড়ানোর মুহূর্তে কেমন করে যেন ভুলে যায়। এ সূরার জ্বিনেরা অন্য পথ নিয়েছিল। বন্ধ দরজার সামনে তারা খুঁজেছিল কী বদলে গেছে, আর সেই খোঁজ তাদের কুরআনের কাছে নিয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "No Stolen Word in Revelation",
          "bn": "ওহিতে চুরির কথা মেশে না"
        },
        "p": [
          {
            "en": "Ibn Kathir answers on this verse: the devils were driven from their seats so that they could not steal anything of the Qur'an and cast it on the tongues of the soothsayers, confusing the matter until no one knew who was truthful. The Muyassar draws a further point from 72:8 and 72:9 together: in these two verses lies the voiding of the claims of sorcerers and charlatans who claim knowledge of the unseen and deceive the weak-minded with their lies and fabrications.",
            "bn": "ইবন কাসীর এ আয়াতেই উত্তর দেন: শয়তানদের তাদের ঘাঁটি থেকে তাড়িয়ে দেওয়া হয়েছিল, যাতে তারা কুরআনের কিছুই চুরি করে গণকদের মুখে তুলে দিতে না পারে। তাহলে বিষয়টা জট পাকিয়ে যেত, কে সত্যবাদী তা আর বোঝা যেত না। মুয়াসসার ৭২:৮ ও ৭২:৯ মিলিয়ে আরেকটি কথা বলে: এই দুই আয়াতে বাতিল হয়ে যায় সেই জাদুকর আর ভণ্ডদের দাবি, যারা গায়েব জানার দাবি করে, আর মিথ্যা ও বানোয়াট কথা দিয়ে দুর্বল বুদ্ধির মানুষদের ঠকায়।"
          },
          {
            "en": "Two other passages speak of the same guarding. Al-Qurtubi points back to his note on 37:8 and 37:9: they are pelted from every side, driven off, and theirs is a lasting punishment. Ma'arif sends its reader to 15:17 and 15:18. Ma'arif also raises, in its own voice, the question of meteors: they existed from the beginning, it says, and after the Prophet's advent were put to the use of repelling the devils. That remark is Ma'arif's, and this article takes no position on the physics of meteors.",
            "bn": "একই পাহারার কথা আরও দুই জায়গায় এসেছে। কুরতুবী তাঁর ৩৭:৮ ও ৩৭:৯ আয়াতের আলোচনার দিকে ইঙ্গিত করেন: তাদের সব দিক থেকে ছুড়ে মারা হয়, তাড়িয়ে দেওয়া হয়, আর তাদের জন্য আছে স্থায়ী শাস্তি। মাআরিফ পাঠককে পাঠায় ১৫:১৭ ও ১৫:১৮ আয়াতে। উল্কা প্রসঙ্গেও মাআরিফ নিজের কথা বলে: উল্কা শুরু থেকেই ছিল, আর নবী ﷺ-এর আগমনের পর তা শয়তান তাড়ানোর কাজে লাগানো হয়েছে। মন্তব্যটি মাআরিফের। উল্কার পদার্থবিদ্যা নিয়ে এ লেখা কোনো অবস্থান নেয় না।"
          },
          {
            "en": "Ibn Kathir's English abridgement also relays from as-Suddi two stories of the night the pelting began, one set among the people of Ta'if and one about Iblis and the devils. They are mentioned here only, and nothing in this article is built on them. The sound narrations above already say what matters for the verse: the listening was theft, what was stolen came down mixed with lies, and the flame now waits for the thief.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষেপে সুদ্দীর বরাতে যে রাতে উল্কা ছোড়া শুরু হলো, সে রাতের দুটি কাহিনিও আছে। একটি তায়েফের লোকদের নিয়ে, আরেকটি ইবলীস আর শয়তানদের নিয়ে। এখানে শুধু সেগুলোর উল্লেখ করা হলো, এ লেখার কিছুই তার উপর দাঁড়িয়ে নেই। আয়াতের জন্য যা জরুরি, ওপরের সহীহ বর্ণনাগুলোই তা বলে দেয়: সেই শোনা ছিল চুরি, চুরি করা কথা নিচে নামত মিথ্যার সঙ্গে মিশে, আর এখন চোরের জন্য শিখা অপেক্ষা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Listening Through the Open Door",
          "bn": "খোলা দরজায় কান পাতা"
        },
        "p": [
          {
            "en": "The speakers of this verse lost their seats, and their report does not end there. In 72:10 they admit they do not know whether harm or right guidance was meant by the change. In 72:13 they say that when they heard the guidance they believed. Listening did not stop; its object changed. The old listening reached up for scraps of the unseen to pass down to the soothsayers. The new listening was to what Allah had sent down openly, recited aloud by His Messenger ﷺ.",
            "bn": "এ আয়াতের বক্তারা তাদের ঘাঁটি হারাল, কিন্তু তাদের বিবরণ এখানেই থামেনি। ৭২:১০ আয়াতে তারা স্বীকার করে, এই পরিবর্তনে অমঙ্গল চাওয়া হয়েছে নাকি সঠিক পথ, তারা জানে না। ৭২:১৩ আয়াতে তারা বলে, হিদায়াতের বাণী শুনে তারা ঈমান এনেছে। শোনা থামেনি, শুধু শোনার বিষয় বদলেছে। আগের শোনা ছিল গায়েবের টুকরো খবর ধরে এনে গণকদের হাতে তুলে দেওয়ার জন্য। নতুন শোনা হলো আল্লাহ প্রকাশ্যে যা নাজিল করেছেন তার দিকে, যা তাঁর রাসূল ﷺ উচ্চস্বরে তিলাওয়াত করছিলেন।"
          },
          {
            "en": "The verse describes jinn in the unseen. It licenses nothing against any living person or community, and gives nobody warrant to accuse a neighbour of dealings with jinn. Its lesson lies in the reader's own habits. The hadith in Muslim denies that a meteor marks anyone's birth or death, and the report of 'A'isha (RA) says the soothsayers add a hundred lies to whatever they catch. Whoever wants to know what lies ahead has been given a Book that is recited openly.",
            "bn": "আয়াতটি গায়েবের জগতের জ্বিনদের কথা বলে। এতে কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি নেই। প্রতিবেশীকে জ্বিনের সঙ্গে কারবারের অভিযোগে দাগিয়ে দেওয়ার অধিকারও কাউকে দেয় না। শিক্ষাটা পাঠকের নিজের অভ্যাসের জন্য। মুসলিমের হাদীস বলে দেয়, ছুটন্ত তারা কারও জন্ম বা মৃত্যুর চিহ্ন নয়। আয়েশা (রাঃ)-এর বর্ণনা জানায়, গণকেরা যা পায় তার সঙ্গে একশো মিথ্যা জোড়ে। সামনে কী আছে জানতে যে চায়, তার হাতে দেওয়া হয়েছে এমন এক কিতাব, যা প্রকাশ্যে তিলাওয়াত হয়।"
          }
        ]
      }
    ]
  },
  "72:10": {
    "sections": [
      {
        "h": {
          "en": "A Report Ends in a Question",
          "bn": "বিবরণ এসে থামে প্রশ্নে"
        },
        "p": [
          {
            "en": "Wa-anna la nadri a-sharrun urida bi-man fi l-ardi am arada bihim rabbuhum rashada: and we do not know whether evil is intended for those on earth, or whether their Lord intends for them a right course. As the passage runs, the speakers are still the jinn whose report opens the surah. In 72:8 they found the sky packed with guards, and in 72:9 they spoke of the flame that waits for a listener. Those two verses say what they met. Here they say what they could not tell from it.",
            "bn": "ওয়া আন্না লা নাদরী আশাররুন উরীদা বিমান ফিল আরদি আম আরাদা বিহিম রাব্বুহুম রাশাদা: আর আমরা জানি না, পৃথিবীতে যারা আছে তাদের অকল্যাণ চাওয়া হয়েছে, নাকি তাদের রব তাদের জন্য সঠিক পথ চেয়েছেন। যে জিনদের কথা দিয়ে সূরার শুরু, আয়াতের ধারায় এখনো তারাই বলছে। ৭২:৮ আয়াতে তারা আকাশ পেয়েছিল প্রহরীতে ভরা, আর ৭২:৯ আয়াতে বলেছিল সেই শিখার কথা, যা শ্রোতার জন্য ওত পেতে থাকে। ওই দুই আয়াতে আছে তারা কীসের মুখে পড়েছিল। এ আয়াতে আছে, তা থেকে তারা কী বুঝতে পারেনি।"
          },
          {
            "en": "The sentence opens with we do not know, and the rest of it is one question with two branches, joined by am, or. Both branches concern the same people, those on earth. Ibn Kathir fills in what the question is about: we do not know what this matter is that has happened in the sky, whether evil is intended for those on the earth, or whether their Lord intended right guidance for them. The change was overhead. What it meant, as they saw it, had to do with the people below.",
            "bn": "বাক্যের শুরুতেই আছে আমরা জানি না। বাকিটুকু একটাই প্রশ্ন, যার দুটি শাখা জুড়ে দিয়েছে আম, মানে নাকি। দুই শাখাতেই কথা একই মানুষদের নিয়ে, যারা পৃথিবীতে আছে। প্রশ্নটা কী নিয়ে, ইবন কাসীর তা ভরে দেন: আকাশে এই যে ব্যাপারটা ঘটল, আমরা জানি না, পৃথিবীতে যারা আছে তাদের অকল্যাণ চাওয়া হয়েছে, নাকি তাদের রব তাদের জন্য সঠিক পথ চেয়েছেন। বদলটা ঘটেছিল মাথার উপরে। কিন্তু তাদের চোখে এর অর্থ জড়িয়ে ছিল নিচের মানুষদের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sure That Something Was Coming",
          "bn": "কিছু একটা আসছে, এটুকু নিশ্চিত"
        },
        "p": [
          {
            "en": "Not knowing did not mean knowing nothing. As-Sa'di says the jinn were certain that Allah meant to bring about some great event on earth, of good or of evil, and he explains their sentence as: it must be this or that. He also says how they came to be certain. They saw that matters had changed for them in a way they did not recognise, and by their quick understanding they knew that this was something Allah willed and was bringing about on the earth.",
            "bn": "না জানা মানে কিছুই না জানা নয়। সা'দী বলেন, জিনেরা নিশ্চিত ছিল, আল্লাহ পৃথিবীতে বড় কোনো ঘটনা ঘটাতে চান, ভালো অথবা মন্দ। তাদের কথার ব্যাখ্যা তিনি করেন এভাবে: হয় এটা, নয় ওটা, একটা হবেই। এ নিশ্চয়তা এল কোথা থেকে, তাও তিনি বলেন। তারা দেখল, তাদের অবস্থা এমনভাবে বদলে গেছে যা তাদের কাছে একেবারে অচেনা। তীক্ষ্ণ বুদ্ধি দিয়ে তারা ধরে ফেলল, এ কাজ আল্লাহর ইচ্ছায় হচ্ছে, আর পৃথিবীতে তিনিই তা ঘটাচ্ছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an shows why the sign could be read either way. That the jinn were barred from the news of heaven could be a punishment for the inhabitants of the earth. Or, if Allah intended people to be rightly guided, He had barred them so that they would not interfere with divine revelation. The same shut sky fits both. One plain remark from the verse's own words, and it is this page's own: both branches speak of something intended, and what the jinn say they do not know is which of the two it is.",
            "bn": "আলামতটা কেন দুদিকেই পড়া যায়, মাআরিফুল কুরআন তা দেখিয়ে দেয়। জিনদের কাছে আসমানের খবর বন্ধ হওয়াটা পৃথিবীবাসীর জন্য শাস্তি হতে পারত। আবার আল্লাহ যদি মানুষের হেদায়েত চেয়ে থাকেন, তবে তিনি তাদের আটকেছেন যেন তারা ওহির মধ্যে নাক গলাতে না পারে। একই বন্ধ আকাশ দুই অর্থের সঙ্গেই মেলে। আয়াতের শব্দ থেকেই একটা সহজ কথা বলা যায়, আর কথাটা এ লেখার নিজস্ব: দুই শাখাতেই আছে কিছু একটা চাওয়ার কথা, আর জিনেরা যা জানে না বলছে তা হলো, দুটোর কোনটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Accounts of the Speaker",
          "bn": "কথাটা কার, তিন বর্ণনা"
        },
        "p": [
          {
            "en": "Who said this, and when? Al-Qurtubi relays three accounts. In the first, from Ibn Zayd, it is Iblis who says he does not know whether Allah, by this barring, wanted to send down punishment on the people of the earth or to send them a messenger. At-Tabari has Ibn Zayd's account at more length. The jinn return to Iblis and say that hearing has been barred from them, and he answers that the sky was never guarded except for one of two things: a punishment Allah wants to send on the earth's people suddenly, or a prophet who guides and sets right.",
            "bn": "কথাটা কে বলেছিল, আর কখন? কুরতুবী তিনটি বর্ণনা আনেন। প্রথমটি ইবন যায়দের। সেখানে ইবলীস বলছে, সে জানে না আল্লাহ এই বাধা দিয়ে পৃথিবীবাসীর উপর শাস্তি নামাতে চেয়েছেন, নাকি তাদের কাছে একজন রাসূল পাঠাতে চেয়েছেন। ইবন যায়দের এ বর্ণনা তাবারীর কাছে আছে আরেকটু লম্বা করে। জিনেরা ইবলীসের কাছে ফিরে গিয়ে জানায়, তাদের শোনা বন্ধ করে দেওয়া হয়েছে। সে জবাব দেয়, আকাশে পাহারা বসে কেবল দুই কারণের একটিতে: হয় আল্লাহ পৃথিবীবাসীর উপর হঠাৎ কোনো শাস্তি নামাতে চান, নয়তো আসছেন কোনো নবী, যিনি পথ দেখান ও সংশোধন করেন।"
          },
          {
            "en": "In the second, the jinn say it among themselves, before they have heard the Prophet ﷺ recite. In the third, they say it to their own people after going back to them as warners. Al-Qurtubi gives no preference among the three. At-Tabari, explaining the verse in his own words, calls it Allah's report of what this group of jinn said. So the sentence may be a first puzzled reaction, or it may come from jinn who already believe. Each account changes how the question sounds, and the disagreement is left standing here.",
            "bn": "দ্বিতীয় বর্ণনায় জিনেরা কথাটা বলে নিজেদের মধ্যে, নবী ﷺ-এর তিলাওয়াত শোনার আগে। তৃতীয় বর্ণনায় তারা বলে নিজেদের কওমকে, সতর্ককারী হয়ে তাদের কাছে ফিরে যাওয়ার পর। তিনটির কোনোটিকে কুরতুবী এগিয়ে রাখেন না। তাবারী নিজের ভাষায় আয়াতটি ব্যাখ্যা করতে গিয়ে বলেন, এই জিনের দল যা বলেছিল, আল্লাহ এখানে তারই খবর দিচ্ছেন। তাই কথাটা হতে পারে প্রথম ধাক্কার বিস্ময়, আবার হতে পারে ঈমান আনা জিনদের মুখের কথা। বর্ণনা বদলালে প্রশ্নের সুরও বদলায়। মতভেদটা এখানে যেমন আছে তেমনই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Punishment, or Someone to Guide",
          "bn": "শাস্তি, নাকি পথ দেখানোর কেউ"
        },
        "p": [
          {
            "en": "At-Tabari puts a definite meaning on each branch. Evil here is 'adhab, punishment: we do not know whether Allah wanted to send a punishment down on the people of the earth, by keeping us from hearing the sky and pelting those of us who listened. The other branch is al-huda, guidance: or whether their Lord wanted guidance for them, by sending from among them a messenger who would direct them to the truth. He notes that this follows Ibn Zayd's account. On this reading the good that may be coming has a human face. It is someone sent.",
            "bn": "তাবারী দুই শাখারই নির্দিষ্ট অর্থ দেন। অকল্যাণ মানে এখানে আযাব, শাস্তি। আমরা জানি না, আমাদের আকাশের কথা শোনা বন্ধ করে আর যে শুনতে গেছে তাকে শিখা ছুড়ে মেরে আল্লাহ পৃথিবীবাসীর উপর শাস্তি নামাতে চেয়েছেন কি না। অন্য শাখাটি আল-হুদা, হেদায়েত। নাকি তাদের রব তাদের হেদায়েত চেয়েছেন, তাদেরই মধ্য থেকে এমন রাসূল পাঠিয়ে যিনি তাদের সত্যের পথ দেখাবেন। তিনি জানিয়ে দেন, এ ব্যাখ্যা ইবন যায়দের বর্ণনা ধরে। এভাবে পড়লে যে কল্যাণ হয়তো আসছে, তার একটা মানুষের মুখ আছে। তিনি একজন প্রেরিত মানুষ।"
          },
          {
            "en": "Others gloss the words more briefly. Al-Qurtubi explains rashad as khayr, good, and the Muyassar as good and guidance. For what might carry the evil, al-Baghawi writes only: by the throwing of the flames. Al-Qurtubi points to the guard with which the sky was guarded. Both look back to what the jinn had just described. When that guarding began, and whether flames were thrown before it, is a dispute set out in the reflection on 72:8. The jinn's question here does not wait for it to be settled.",
            "bn": "অন্যরা শব্দগুলোর অর্থ করেন আরও সংক্ষেপে। রাশাদ শব্দের ব্যাখ্যায় কুরতুবী বলেন খাইর, কল্যাণ। মুয়াসসার বলে কল্যাণ ও হেদায়েত। অকল্যাণটা আসতে পারে কীসের মাধ্যমে? বাগাভী শুধু লেখেন: শিখা ছুড়ে মারার মাধ্যমে। কুরতুবী দেখান সেই পাহারার দিকে, যা দিয়ে আকাশ ঘিরে রাখা হয়েছিল। জিনেরা একটু আগে যা বলেছে, দুজনেই সেদিকে ফিরে তাকান। সেই পাহারা কবে শুরু, তার আগেও শিখা ছোড়া হতো কি না, এ নিয়ে মতভেদ আছে ৭২:৮ আয়াতের আলোচনায়। জিনদের এ প্রশ্ন সেই মীমাংসার অপেক্ষায় বসে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Answer Lies With People",
          "bn": "উত্তর যদি থাকে মানুষের হাতে"
        },
        "p": [
          {
            "en": "A second way of reading moves the question from the sky to the listeners. At-Tabari records it from al-Kalbi: that they obey this Messenger and so are guided aright, or that they disobey him and so are destroyed. Here the messenger is not one of the two possibilities. He has come, and what is unknown is the response. In the second account al-Qurtubi relays, the evil is likewise that people will deny Muhammad ﷺ and perish by that denial, as earlier nations perished, and the right course is that they believe and are guided.",
            "bn": "আরেকভাবে পড়লে প্রশ্নটা আকাশ থেকে নেমে আসে শ্রোতাদের উপর। তাবারী এটি উল্লেখ করেন কালবী থেকে: তারা এই রাসূলের আনুগত্য করবে, ফলে সঠিক পথ পাবে, নাকি তাঁর অবাধ্য হবে, ফলে ধ্বংস হবে। এখানে রাসূলের আসাটা দুই সম্ভাবনার একটি নয়। তিনি এসে গেছেন, অজানা শুধু মানুষের সাড়া। কুরতুবীর আনা দ্বিতীয় বর্ণনাতেও অকল্যাণ মানে এমনই। মানুষ মুহাম্মাদ ﷺ-কে অস্বীকার করবে, আর আগের জাতিগুলোর মতো সেই অস্বীকারেই ধ্বংস হবে। আর সঠিক পথ মানে তারা ঈমান আনবে ও হেদায়েত পাবে।"
          },
          {
            "en": "So al-Qurtubi says that on this view evil and right guidance mean disbelief and faith. He draws a consequence too: the jinn would then have known already that the Prophet ﷺ was sent, and on hearing him recite they understood that they had been kept from the sky to guard the revelation. The third account has the warmest tone. Having believed, he relays, they were afraid that many of the earth's people would not, and said: we do not know whether they will disbelieve in what we have believed in, or believe. It is worry for somebody else.",
            "bn": "তাই কুরতুবী বলেন, এ মতে অকল্যাণ আর সঠিক পথ মানে কুফর আর ঈমান। এ থেকে আরেকটা কথাও বেরিয়ে আসে বলে তিনি জানান। তাহলে নবী ﷺ যে প্রেরিত হয়েছেন, জিনেরা তা আগেই জানত। আর তাঁর তিলাওয়াত শুনে তারা বুঝেছিল, ওহির পাহারার জন্যই আকাশ থেকে তাদের আটকানো হয়েছে। তৃতীয় বর্ণনার সুর সবচেয়ে কোমল। তাতে আছে, ঈমান আনার পর তাদের আশঙ্কা হলো, পৃথিবীর অনেকেই হয়তো ঈমান আনবে না। তারা বলল: আমরা জানি না, আমরা যাতে ঈমান এনেছি তারা তা অস্বীকার করবে, নাকি ঈমান আনবে। এ দুশ্চিন্তা অন্যের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Why At-Tabari Looked One Verse Back",
          "bn": "তাবারী কেন আগের আয়াতে তাকালেন"
        },
        "p": [
          {
            "en": "At-Tabari does not leave his two readings level. He chooses the first, punishment or a guiding messenger, and his reason is the verse's place. These words come straight after the jinn's saying that they used to sit in positions for hearing. It is therefore fitter, he argues, that they complete the account of what stands next to them and near them than the account of something far away. The seats, the flame and the question belong to one story, and the story tells us what the question is about.",
            "bn": "তাবারী তাঁর দুই ব্যাখ্যাকে সমান রেখে দেন না। তিনি বেছে নেন প্রথমটি: শাস্তি, নাকি পথ দেখানো এক রাসূল। তাঁর যুক্তি আয়াতের অবস্থান। জিনেরা বলেছিল, তারা শোনার জন্য ঘাঁটিতে ঘাঁটিতে বসত, আর তার ঠিক পরেই এসেছে এ কথা। তাই তিনি বলেন, দূরের কোনো প্রসঙ্গের চেয়ে পাশের ও কাছের প্রসঙ্গটাই এ কথা দিয়ে পূর্ণ হচ্ছে, এমন ধরাই বেশি সঙ্গত। ঘাঁটি, শিখা আর প্রশ্ন একই কাহিনির অংশ। প্রশ্নটা কী নিয়ে, সেই কাহিনিই তা বলে দেয়।"
          },
          {
            "en": "He still records al-Kalbi's words with their chain before he sets them second, so the reader can weigh what he weighed. The argument is also one anybody can use with a mushaf open. Before bringing a meaning to a verse from elsewhere, read the line before it and ask what was being spoken of. That does not end the discussion, for al-Qurtubi, as we saw, passes on other accounts without ranking them. It does show that a preference in tafsir can rest on a reason plain enough to check.",
            "bn": "তবু কালবীর কথাটি তিনি সনদসহ লিপিবদ্ধ করেন, তারপর তাকে দ্বিতীয় স্থানে রাখেন। তাই তিনি যা যাচাই করেছেন, পাঠকও তা যাচাই করতে পারেন। মুসহাফ খুলে যে কেউ এ যুক্তি কাজে লাগাতে পারেন। অন্য কোথাও থেকে কোনো অর্থ এনে আয়াতে বসানোর আগে আগের লাইনটা পড়ুন, দেখুন কথা হচ্ছিল কী নিয়ে। আলোচনা তাতে শেষ হয়ে যায় না। আমরা দেখেছি, কুরতুবী অন্য বর্ণনাগুলোও আনেন, কোনোটিকে এগিয়ে না রেখে। তবে এটুকু বোঝা যায়, তাফসীরে একটা মত বেছে নেওয়ার পেছনে এমন সোজা কারণও থাকে, যা নিজে মিলিয়ে দেখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Evil Is Left Without a Name",
          "bn": "অকল্যাণের পাশে কারও নাম নেই"
        },
        "p": [
          {
            "en": "The two branches are not built alike. For evil the verb is urida, is intended, a passive that names nobody. For guidance it is arada bihim rabbuhum, their Lord intended for them, and He is named. Ibn Kathir calls this part of their courtesy in expression: they ascribed the evil to no doer, and the good they attributed to Allah. As-Sa'di says the same, that they attributed the good to Allah and dropped the doer of the evil out of courtesy towards Him.",
            "bn": "দুই শাখার গড়ন এক নয়। অকল্যাণের বেলায় ক্রিয়াটি উরীদা, চাওয়া হয়েছে। কে চেয়েছেন, তা বলা নেই। সঠিক পথের বেলায় আছে আরাদা বিহিম রাব্বুহুম, তাদের রব তাদের জন্য চেয়েছেন। এখানে যিনি চেয়েছেন তাঁর কথা স্পষ্ট করে বলা। ইবন কাসীর একে বলেন কথা বলায় তাদের আদব: অকল্যাণকে তারা কোনো কর্তার সঙ্গে জোড়েনি, আর কল্যাণকে সম্পৃক্ত করেছে আল্লাহর সঙ্গে। সা'দীও তা-ই বলেন। তারা কল্যাণকে আল্লাহর দিকে সম্পৃক্ত করেছে, আর অকল্যাণের কর্তাকে উহ্য রেখেছে আল্লাহর প্রতি আদবে।"
          },
          {
            "en": "Courtesy is not denial. As-Sa'di has just said that the jinn knew the whole matter to be willed by Allah, and when at-Tabari and the Muyassar restate the verse, each supplies Allah's name in the first branch as well. Nothing is being placed outside His will. What the jinn guard is their own manner of speaking about Him. The same care is heard from Ibrahim (AS) when he speaks of his illness in 26:80, and from al-Khidr when he explains his three acts, and the reflections on 26:80 and 18:82 follow those passages.",
            "bn": "আদব মানে অস্বীকার নয়। সা'দী একটু আগেই বলেছেন, পুরো ব্যাপারটা যে আল্লাহর ইচ্ছায়, জিনেরা তা জানত। তাবারী আর মুয়াসসার যখন আয়াতের অর্থ খুলে বলেন, প্রথম শাখাতেও তাঁরা আল্লাহর নাম বসান। কোনো কিছুকেই তাঁর ইচ্ছার বাইরে রাখা হচ্ছে না। জিনেরা আগলে রাখছে তাঁর ব্যাপারে নিজেদের কথা বলার ধরনটুকু। একই যত্ন শোনা যায় ইবরাহীম (আঃ)-এর মুখে, যখন ২৬:৮০ আয়াতে তিনি নিজের অসুখের কথা বলেন। শোনা যায় খিযিরের মুখেও, যখন তিনি নিজের তিনটি কাজের ব্যাখ্যা দেন। ২৬:৮০ ও ১৮:৮২ আয়াতের আলোচনায় সেসব আছে।"
          },
          {
            "en": "Ibn Kathir supports the point with a clause he says is in the Sahih, in which evil is not ascribed to Allah. Muslim records it (771) from 'Ali ibn Abi Talib (RA), inside a long supplication the Prophet ﷺ used in his prayer; its wording is given in the reflection on 38:41. Muslim does not tie it to this verse; Ibn Kathir sets it here. He also recalls the narration of Ibn 'Abbas (RA) about a star thrown while the Companions sat with the Prophet ﷺ, which can be read in the reflection on 72:9.",
            "bn": "ইবন কাসীর এর সমর্থনে একটি বাক্যাংশ আনেন। তিনি বলেন সেটি সহীহতে আছে, আর তাতে অকল্যাণকে আল্লাহর দিকে সম্পৃক্ত করা হয়নি। মুসলিম এটি বর্ণনা করেছেন (৭৭১) আলী ইবন আবী তালিব (রাঃ) থেকে। নবী ﷺ নামাযে যে দীর্ঘ দোয়া পড়তেন, এটি তার ভেতরের কথা। এর শব্দগুলো আছে ৩৮:৪১ আয়াতের আলোচনায়। মুসলিম একে এ আয়াতের সঙ্গে জোড়েননি, এখানে এনেছেন ইবন কাসীর। ইবন আব্বাস (রাঃ)-এর একটি বর্ণনার কথাও তিনি মনে করিয়ে দেন। সাহাবীরা নবী ﷺ-এর সঙ্গে বসা, এমন সময় একটি তারা ছুটে গেল। সেটি পড়া যাবে ৭২:৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "They Called Him Their Lord",
          "bn": "তারা বলল, তাদের রব"
        },
        "p": [
          {
            "en": "One small word remains. The jinn say rabbuhum, their Lord, of the people on earth, and they say it exactly where guidance is mentioned. No commentary read here stops at it, so this is only a reader's remark on the wording. In 72:2 and 72:3 the jinn say rabbina, our Lord. Here the talk is of people, and the same Lord is called theirs. The branch about evil has no such name in it; the branch about right guidance does.",
            "bn": "একটা ছোট শব্দ বাকি রইল। পৃথিবীর মানুষদের কথা বলতে গিয়ে জিনেরা বলে রাব্বুহুম, তাদের রব। আর বলে ঠিক সেখানে, যেখানে সঠিক পথের কথা। এখানে দেখা কোনো তাফসীর এ শব্দে থামেনি, তাই এ শুধু শব্দচয়ন নিয়ে একজন পাঠকের কথা। ৭২:২ ও ৭২:৩ আয়াতে জিনেরা বলে রাব্বিনা, আমাদের রব। এখানে কথা মানুষদের নিয়ে, আর সেই একই রবকে বলা হচ্ছে তাদের রব। অকল্যাণের শাখায় এমন কোনো নাম নেই, সঠিক পথের শাখায় আছে।"
          },
          {
            "en": "The surah does not leave rashad as one half of a question. In 72:2 the recitation they heard guides to rushd, a word from the same root. In 72:13 they say that when they heard the guidance they believed in it. In 72:14 the very form used here, rashada, returns: whoever submits has sought out a right course. What they could not promise the people of the earth is there described as the very thing sought by those who submit. The reflection on 72:21 follows the root through the surah.",
            "bn": "রাশাদ শব্দটিকে সূরা প্রশ্নের অর্ধেক হিসেবে ফেলে রাখে না। ৭২:২ আয়াতে তাদের শোনা তিলাওয়াত পথ দেখায় রুশদের দিকে, শব্দটি একই ধাতুর। ৭২:১৩ আয়াতে তারা বলে, হেদায়েত যখন শুনল, তখন তাতে ঈমান আনল। ৭২:১৪ আয়াতে ফিরে আসে এখানকার হুবহু সেই রূপ, রাশাদা: যে আত্মসমর্পণ করে, সে সঠিক পথের খোঁজ করেছে। পৃথিবীবাসীকে যার কথা তারা দিতে পারেনি, সেখানে আত্মসমর্পণকারীরা ঠিক তারই খোঁজ করেছে। পুরো সূরায় এ ধাতু কীভাবে চলেছে, ৭২:২১ আয়াতের আলোচনায় তা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before Naming What It Means",
          "bn": "মানে কী, তা বলে ফেলার আগে"
        },
        "p": [
          {
            "en": "The verse reports what some jinn said about one event. It licenses nothing against any living person or community, and it gives no one the right to read a neighbour's illness, a flood or a hungry year as evil that Allah intended for those people. The jinn, who had watched the sky itself change, did not claim to know that. Nor is there anything here to make a listener afraid of jinn. In this verse they are creatures who do not know, and who say so.",
            "bn": "একটি ঘটনা নিয়ে কিছু জিন যা বলেছিল, আয়াতটি তারই খবর দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এতে কোনো অনুমতি নেই। প্রতিবেশীর অসুখ, কোথাও বন্যা কিংবা অভাবের বছর দেখে বলে দেওয়ার অধিকারও এতে কেউ পায় না যে, আল্লাহ ওই মানুষদের অকল্যাণ চেয়েছেন। যে জিনেরা খোদ আকাশকে বদলে যেতে দেখেছে, তারাও তা জানে বলে দাবি করেনি। জিনকে ভয় পাওয়ার মতো কিছুও এখানে নেই। এ আয়াতে তারা এমন সৃষ্টি, যারা জানে না আর সে কথা মুখে বলে।"
          },
          {
            "en": "For our own closed doors the sentence offers a pattern of speech. Say what happened. Say that you do not know what it is for, if you do not. Keep your words about your Lord courteous while you wait, and when you speak of good, speak of it as His. Then look for the guidance that may be in it, in the Book the jinn heard. Someone in pain may also need a friend, a doctor or simple company before any explanation, and that is a good place to begin.",
            "bn": "আমাদের নিজেদের বন্ধ দরজার সামনে এ বাক্য কথা বলার একটা ধরন শেখায়। কী ঘটেছে, বলুন। কেন ঘটেছে তা না জানলে বলুন, জানি না। অপেক্ষার দিনগুলোতে রবের ব্যাপারে আদব রেখে কথা বলুন, আর কল্যাণের কথা বলতে গেলে তা তাঁরই দান বলে বলুন। তারপর এর ভেতরে যে হেদায়েত থাকতে পারে তা খুঁজুন সেই কিতাবে, যা জিনেরা শুনেছিল। যে কষ্টে আছে, ব্যাখ্যার আগে তার হয়তো দরকার একজন বন্ধু, একজন ডাক্তার, কিংবা পাশে বসে থাকার মতো কেউ। শুরুটা সেখান থেকেই হোক।"
          }
        ]
      }
    ]
  },
  "72:11": {
    "sections": [
      {
        "h": {
          "en": "Spoken Among Themselves",
          "bn": "নিজেদের মধ্যে বলা কথা"
        },
        "p": [
          {
            "en": "In 72:10 the jinn said what they did not know: whether evil or right guidance was intended for those on earth. Here they turn to something they do know, themselves. Wa-anna minna-s-salihuna wa-minna duna dhalik, kunna tara'iqa qidada: and among us are the righteous, and among us are others, not so; we were ways cut apart. Nine Arabic words hold two groups and one summary. The next two verses, 72:12 and 72:13, move on to Allah's power and to their faith, and have reflections of their own.",
            "bn": "৭২:১০ আয়াতে জিনেরা বলেছিল তারা কী জানে না: পৃথিবীবাসীর জন্য অকল্যাণ চাওয়া হয়েছে, নাকি সঠিক পথ। এবার তারা আসে এমন এক বিষয়ে যা তারা জানে, নিজেদের কথায়। ওয়া আন্না মিন্নাস সালিহূনা ওয়া মিন্না দূনা যালিক, কুন্না তারাইকা কিদাদা: আমাদের মধ্যে আছে নেককার, আবার এমনও আছে যারা তেমন নয়; আমরা ছিলাম কেটে ভাগ হয়ে যাওয়া নানা পথ। আরবিতে নয়টি শব্দ, তাতে দুটি দল আর একটি সারকথা। পরের দুই আয়াত, ৭২:১২ ও ৭২:১৩, যায় আল্লাহর ক্ষমতা আর তাদের ঈমানের কথায়। সেগুলোর আলোচনা আলাদা।"
          },
          {
            "en": "Al-Qurtubi opens by saying whose speech this is. It is the jinn's own, some of them saying it to others, when they called their companions to faith in Muhammad ﷺ. Ibn Kathir likewise says they were giving news of themselves. So this is a confession made in the middle of an invitation. None of the commentaries read here attaches a saying of the Prophet ﷺ to the verse, and none gives an occasion for it, so nothing is borrowed. The sentence has to be heard in its own words.",
            "bn": "কুরতুবী শুরুতেই বলে দেন কথাটা কার। এ জিনদের নিজেদের কথা। সঙ্গীদের মুহাম্মাদ ﷺ-এর উপর ঈমান আনতে ডাকার সময় তারা একে অন্যকে এ কথা বলেছিল। ইবন কাসীরও বলেন, তারা এখানে নিজেদের খবর দিচ্ছে। তাহলে দাওয়াতের মাঝখানেই এই স্বীকারোক্তি। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জোড়ে না, নাযিলের কোনো উপলক্ষও দেয় না। তাই বাইরে থেকে কিছু ধার করা হলো না। বাক্যটিকে শুনতে হবে তার নিজের শব্দেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Righteous, and Short of That",
          "bn": "নেককার, আর যারা তেমন নয়"
        },
        "p": [
          {
            "en": "The first group has a name, as-salihun, the righteous. At-Tabari explains them as the Muslims who act in obedience to Allah. The Muyassar calls them al-abrar al-muttaqun, the good who are mindful of Allah. At-Tabari's short phrase holds submission and practice together, so on his wording righteousness is something done, not a title worn. How many such jinn there were, or who they were, the speakers do not say. They say only that they were to be found, and found minna, among us.",
            "bn": "প্রথম দলের একটা নাম আছে: আস-সালিহূন, নেককাররা। তাবারীর ব্যাখ্যায় তারা সেই মুসলিম, যারা আল্লাহর আনুগত্যে আমল করে। মুয়াসসার বলে আল-আবরার আল-মুত্তাকূন, সৎ ও মুত্তাকী লোকেরা। তাবারীর ছোট কথাটায় আত্মসমর্পণ আর আমল পাশাপাশি আছে। তাই নেককার হওয়া তাঁর ভাষায় করে দেখানোর জিনিস, গায়ে লাগানো উপাধি নয়। এমন জিন কতজন ছিল, কারা ছিল, বক্তারা তা বলে না। শুধু বলে, তারা ছিল, আর ছিল মিন্না, আমাদের মধ্যেই।"
          },
          {
            "en": "The second group is given no name, only duna dhalik, and the commentators do not gloss it alike. For Ibn Kathir it means other than that. At-Tabari and al-Baghawi keep the word duna and only fill in what the phrase points back to: below the righteous. As-Sa'di and the Muyassar say who stands there: as-Sa'di lists the disobedient, the wicked and the disbelievers, and the Muyassar has disbelievers and the disobedient. The glosses are close, yet the picture shifts between a different kind and a lower step.",
            "bn": "দ্বিতীয় দলের কোনো নাম নেই, আছে শুধু দূনা যালিক। তাফসীরকারেরা সবাই একভাবে এর অর্থ করেন না। ইবন কাসীরের কাছে এর অর্থ তা ছাড়া অন্য কিছু। তাবারী ও বাগাভী দূনা শব্দটি রেখেই শুধু বলে দেন যালিক কাদের দিকে ফেরে: নেককারদের নিচে। সেখানে কারা আছে, তা বলে দেন সা'দী ও মুয়াসসার। সা'দীর তালিকায় আছে ফাসিক, পাপাচারী ও কাফির; মুয়াসসারে আছে কাফির ও ফাসিক। কথাগুলো কাছাকাছি, তবু ছবিটা বদলে যায়: একবার আলাদা ধরন, আরেকবার নিচের ধাপ।"
          },
          {
            "en": "The same phrase stands in 7:168, where some of a community are righteous and some are duna dhalik, and the reflection there sets out how it is read in that verse. What the two verses share is a manner of speaking. One side is named by its good; the other is only measured against it. How far below, and through which fault, the jinn leave unsaid. That observation is this page's own, not a commentator's.",
            "bn": "একই কথা আছে ৭:১৬৮ আয়াতে। সেখানেও এক সম্প্রদায়ের কেউ নেককার, কেউ দূনা যালিক। ওই আয়াতে কথাটা কীভাবে পড়া হয়েছে, তা সেখানকার আলোচনায় আছে। দুই আয়াতের মিলটা বলার ধরনে। এক পক্ষের পরিচয় তার ভালো দিয়ে, অন্য পক্ষকে শুধু তার পাশে রেখে মাপা হয়। কতটা নিচে, কোন দোষে, জিনেরা সে কথা তোলে না। এটুকু কোনো তাফসীরকারের কথা নয়, এ লেখার নিজের লক্ষ করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Halves, Three Kinds",
          "bn": "দুই অংশে তিন ধরনের জিন"
        },
        "p": [
          {
            "en": "Al-Qurtubi first paraphrases the sentence in the plainest way: before we listened to the Qur'an, among us were the righteous and among us were the disbelievers. Then he relays another reading. Duna dhalik means below the righteous in righteousness itself, and he calls this likelier, ashbah, than taking the phrase to mean faith against shirk. The second group can then include those who believe and still fall short.",
            "bn": "কুরতুবী প্রথমে বাক্যটি সবচেয়ে সোজা কথায় খুলে বলেন: কুরআন শোনার আগে আমাদের মধ্যে নেককার ছিল, আর ছিল কাফির। তারপর তিনি আরেকটি পাঠ আনেন। দূনা যালিক মানে নেকির দিক থেকেই নেককারদের নিচে। ঈমান আর শিরকের ভাগ ধরার চেয়ে এই অর্থ তাঁর কাছে বেশি মানানসই, আশবাহ। তাহলে যারা ঈমান রাখে অথচ পিছিয়ে আছে, তারাও দ্বিতীয় দলে পড়তে পারে।"
          },
          {
            "en": "He then draws the meaning together. Not all the jinn were disbelievers, he says; they differed. Some were disbelievers, some were believers who were righteous, and some were believers who were not righteous. So the two halves of the verse open out into three kinds. At-Tabari, explaining the closing words, names two: the believer and the disbeliever among us. Both counts stand in the commentaries, and the verse itself gives no number.",
            "bn": "এরপর তিনি অর্থটা গুছিয়ে দেন। সব জিন কাফির ছিল না, তারা ছিল নানা রকম। কেউ কাফির, কেউ নেককার মুমিন, আর কেউ এমন মুমিন যে নেককার নয়। আয়াতের দুটি অংশ থেকে এভাবে তিনটি ধরন বেরিয়ে আসে। তাবারী শেষ কথাগুলোর ব্যাখ্যায় নাম নেন দুই দলের: আমাদের মধ্যকার মুমিন আর কাফির। দুই হিসাবই তাফসীরে আছে, আর আয়াত নিজে কোনো সংখ্যা বলে না।"
          },
          {
            "en": "The third kind may be the hardest for a listener to pass over. If the only line runs between faith and disbelief, a believer can settle on the good side of it and stop asking. Al-Qurtubi's count does not allow that rest: in his third group faith is real, and righteousness is still missing. Nobody is told here who belongs to it, and no one is invited to guess about others. The count helps only when whoever counts turns it on himself.",
            "bn": "তৃতীয় ধরনটাই হয়তো শ্রোতার পক্ষে এড়িয়ে যাওয়া সবচেয়ে কঠিন। দাগটা যদি শুধু ঈমান আর কুফরের মাঝখানে হয়, ঈমানদার মানুষ ভালো দিকটায় বসে নিজেকে প্রশ্ন করা থামিয়ে দিতে পারে। কুরতুবীর হিসাব সেই আরামটুকু দেয় না। তাঁর তৃতীয় দলে ঈমান সত্যি আছে, কিন্তু নেকি এখনো বাকি। কে সেই দলে, এখানে কাউকে তা বলা হয়নি, অন্যদের নিয়ে আন্দাজ করতেও ডাকা হয়নি। যে গুনছে, হিসাবটা তার নিজের দিকে ফেরালে তবেই কাজে লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Qur'an, or After?",
          "bn": "কুরআন শোনার আগে, নাকি পরে?"
        },
        "p": [
          {
            "en": "The last clause is in the past: kunna, we were. Al-Qurtubi relays two views about the time meant. Some held that the jinn speak of themselves after hearing the Qur'an: we differ, believers among us and disbelievers among us. He rewords this as the righteous among us, and believers who have not reached the full measure of righteousness.",
            "bn": "শেষ বাক্যটা অতীতের: কুন্না, আমরা ছিলাম। কোন সময়ের কথা, তা নিয়ে কুরতুবী দুটি মত আনেন। একদল বলেন, জিনেরা কুরআন শোনার পরের অবস্থা বলছে: আমরা ভিন্ন ভিন্ন, আমাদের মধ্যে মুমিনও আছে, কাফিরও আছে। কথাটা তিনি আরেকভাবেও সাজান: আমাদের মধ্যে আছে নেককার, আর আছে এমন মুমিন যারা নেকির পূর্ণতায় পৌঁছায়নি।"
          },
          {
            "en": "He himself prefers the other view, that they mean the time before, and calls it better, ahsan. He gives two reasons. Among the jinn were some who had believed in Musa and 'Isa (AS); he points to their words in 46:30 about a book sent down after Musa, and takes them to show that some had faith in the Torah. And he sees no benefit in their announcing: we are now divided into believer and disbeliever. How others read those words is set out in the reflection on 46:30.",
            "bn": "তিনি নিজে অন্য মতটি পছন্দ করেন: তারা বলছে আগের কথা। একে তিনি বলেন বেশি ভালো, আহসান। কারণ দেন দুটি। জিনদের মধ্যে এমন কেউ কেউ ছিল যারা মূসা ও ঈসা (আঃ)-এর উপর ঈমান এনেছিল। এর পক্ষে তিনি আনেন ৪৬:৩০ আয়াতে তাদের মুখের কথা, মূসার পরে নাযিল হওয়া এক কিতাবের কথা। তাঁর মতে এতে বোঝা যায়, তাদের একদল তাওরাতে ঈমান রাখত। আর আমরা এখন মুমিন ও কাফিরে বিভক্ত, এ কথা জানানোয় তিনি কোনো ফায়দা দেখেন না। ওই কথা অন্যরা কীভাবে পড়েছেন, তা আছে ৪৬:৩০ আয়াতের আলোচনায়।"
          },
          {
            "en": "Read his way, the sentence is a memory put to work. Al-Qurtubi describes it as the jinn going to great lengths in calling those they called to faith. They do not claim that everyone before the Qur'an was lost, nor that everyone was sound. The same verb stands in 72:9, where they say what they used to do and then set it against now. No commentator here argues from that verse, but the echo sits easily beside the view he prefers.",
            "bn": "তাঁর পাঠে বাক্যটি কাজে লাগানো এক স্মৃতি। কুরতুবীর ভাষায়, যাদের তারা ডাকছিল তাদের ঈমানের দিকে আনতে এ ছিল জিনদের প্রাণপণ চেষ্টা। কুরআনের আগে সবাই পথহারা ছিল, এমন দাবি তারা করে না। সবাই ঠিক ছিল, তা-ও বলে না। একই ক্রিয়া আছে ৭২:৯ আয়াতে। সেখানে তারা বলে আগে কী করত, তারপর তার পাশে রাখে এখনকার কথা। এখানে কোনো তাফসীরকার ওই আয়াত থেকে দলিল টানেন না, তবে তাঁর পছন্দের মতের পাশে মিলটা সহজেই বসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tara'iq, a Person's Own Way",
          "bn": "তারাইক, যার যার চলার পথ"
        },
        "p": [
          {
            "en": "Tara'iq is the plural of tariqa. At-Tabari explains that a man's tariqa is his way and the course he holds to, and al-Qurtubi gives the same meaning. He adds that people are called tara'iq when they follow scattered courses. The jinn do not say that they were on different ways. They say kunna tara'iqa, we were ways. To our ear, and no commentator here says it, it is as if each group had become the road it kept walking.",
            "bn": "তারাইক শব্দটি তারীকা শব্দের বহুবচন। তাবারী বলেন, মানুষের তারীকা হলো তার পথ, যে ধারা ধরে সে চলে। কুরতুবীও একই অর্থ দেন। তিনি যোগ করেন, লোকেরা নানা ধারায় ছড়িয়ে গেলে তাদের তারাইক বলা হয়। আমরা নানা পথে ছিলাম, এ কথা জিনেরা বলে না। বলে কুন্না তারাইকা, আমরা ছিলাম নানা পথ। আমাদের কানে শোনায়, যেন প্রতিটি দল যে পথে হেঁটে চলেছে, নিজেই সেই পথ হয়ে গেছে। এ কথা এখানকার কোনো তাফসীরকারের নয়।"
          },
          {
            "en": "Ibn Kathir opens the word out as many differing ways and scattered opinions, so what people think is counted among the things that part them. Five verses later, in 72:16, the same word returns in the singular: at-tariqa, the way. Ibn Kathir reports two readings of which way is meant there, the path of Islam or a path of misguidance. On the first of them, a surah in which many ways were confessed comes to speak of one. Setting the two verses together is this page's own step.",
            "bn": "ইবন কাসীর শব্দটি খুলে বলেন এভাবে: অনেক ভিন্ন ভিন্ন পথ, ছড়ানো নানা মত। মানুষকে যা আলাদা করে, তার মধ্যে চিন্তাও তাহলে পড়ে। পাঁচ আয়াত পরে, ৭২:১৬ আয়াতে, শব্দটি ফিরে আসে একবচনে: আত-তারীকা, সেই পথ। সেখানে কোন পথ বোঝানো হয়েছে, ইবন কাসীর তার দুটি পাঠ জানান: ইসলামের পথ, অথবা ভ্রষ্টতার পথ। প্রথম পাঠ ধরলে, যে সূরায় অনেক পথের স্বীকারোক্তি এসেছে, সেখানেই পরে আসে একটি পথের কথা। দুই আয়াত এভাবে মেলানো এ লেখার নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "Strips Cut From a Hide",
          "bn": "চামড়া থেকে কাটা ফালি"
        },
        "p": [
          {
            "en": "Qidad is the plural of qidda. Al-Baghawi defines it as a piece of a thing, from qadd, cutting, and says people are described as qidad when their conditions differ. Al-Qurtubi traces it to the cutting of straps, and adds that qidd is a strap cut from untanned hide. He cites Labid mourning his brother Arbad: “The eye did not reach all that it craved, on the night the fine horses became like strips” (our translation).",
            "bn": "কিদাদ হলো কিদ্দা শব্দের বহুবচন। বাগাভীর সংজ্ঞায় কিদ্দা মানে কোনো জিনিসের টুকরো, এসেছে কাদ্দ থেকে, যার অর্থ কাটা। তিনি বলেন, মানুষের অবস্থা আলাদা আলাদা হয়ে গেলে বলা হয় তারা কিদাদ হয়ে গেছে। কুরতুবী শব্দটির মূল খোঁজেন চামড়ার ফিতা কাটার মধ্যে। তিনি জানান, কিদ্দ মানে কাঁচা চামড়া থেকে কাটা ফালি। ভাই আরবাদের শোকে লেখা লাবীদের একটি চরণ তিনি আনেন: “চোখ তার সব তৃষ্ণা মেটাতে পারেনি, যে রাতে ভালো জাতের ঘোড়াগুলো হয়ে গেল ফালির মতো” (আমাদের অনুবাদ)।"
          },
          {
            "en": "For al-Qurtubi, then, qidad is close in meaning to tara'iq and is there to stress it. At-Tabari explains it as different sorts and kinds, and al-Baghawi relays a similar gloss, sorts, from Abu 'Ubayda. Al-Qurtubi has another line of verse, from a poet he does not name, about a day when 'Amr's horsemen turned away qidada, in scattered bands (our translation).",
            "bn": "কুরতুবীর কাছে তাই কিদাদ অর্থে তারাইকের কাছাকাছি, এসেছে তাকেই জোর দিতে। তাবারীর ব্যাখ্যায় এর মানে আলাদা আলাদা ধরন ও জাত। বাগাভী আবু উবাইদা থেকে প্রায় একই অর্থ আনেন: নানা শ্রেণি। কুরতুবী আরেকটি চরণও দেন, কবির নাম না বলে। তাতে এমন এক দিনের কথা, যেদিন আমরের ঘোড়সওয়াররা পিঠ ফিরিয়েছিল কিদাদ হয়ে, ছত্রভঙ্গ নানা দলে (আমাদের অনুবাদ)।"
          },
          {
            "en": "In the Qur'an this root is found in only one other place, the story of Yusuf (AS), where a shirt is torn, from 12:25 to 12:28. None of the commentaries read here links the two, and nothing is argued from it. It only helps the ear: the word the jinn choose for their own division belongs to the same family as the word for that torn cloth.",
            "bn": "কুরআনে এই ধাতু আর একটি জায়গাতেই আছে: ইউসুফ (আঃ)-এর কাহিনিতে, ছেঁড়া জামার কথায়, ১২:২৫ থেকে ১২:২৮ আয়াতে। এখানে পড়া কোনো তাফসীর দুটিকে মেলায় না, এ লেখাও তা থেকে কোনো দলিল টানে না। শুধু শোনার সময় মিলটা কানে লাগে: নিজেদের বিভক্তির জন্য জিনেরা যে শব্দ বেছে নেয়, তা ওই ছেঁড়া কাপড়ের শব্দেরই পরিবারের।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Group and Its Desire",
          "bn": "যার যার মনের ঝোঁক"
        },
        "p": [
          {
            "en": "How did the early commentators explain the closing words? Several reach for one term, ahwa', desires. 'Ikrima says differing desires, and Qatada says the people were upon scattered desires, both in at-Tabari. Ibn 'Abbas (RA), also there, joins two ideas: scattered desires, the Muslim among us and the one who associates partners. Mujahid says Muslims and disbelievers. Ad-Dahhak, in al-Qurtubi, says different religions, and Sa'id ibn Jubayr, in al-Baghawi, many colours.",
            "bn": "প্রথম যুগের মুফাসসিররা শেষ কথাগুলো কীভাবে বুঝেছেন? কয়েকজন একটি শব্দই বেছে নেন: আহওয়া, মনের ঝোঁক। তাবারীর বর্ণনায় ইকরিমা বলেন ভিন্ন ভিন্ন ঝোঁক, আর কাতাদা বলেন লোকেরা ছিল ছড়ানো নানা ঝোঁকের উপর। সেখানেই ইবন আব্বাস (রাঃ) দুটি কথা একসঙ্গে আনেন: ছড়ানো নানা ঝোঁক, আমাদের মধ্যে মুসলিমও আছে, মুশরিকও আছে। মুজাহিদ বলেন মুসলিম ও কাফির। কুরতুবীতে দাহহাক বলেন ভিন্ন ভিন্ন দ্বীন, আর বাগাভীতে সাঈদ ইবন জুবাইর বলেন নানা রং।"
          },
          {
            "en": "Al-Baghawi relays from Ibn Kaysan that they were parties and groups, each with a desire of its own, like the desires of people. The jinn's division is not presented as something strange that belongs to another kind of creature; on his words it looks like ours. Al-Qurtubi's evidence, if we set it beside this, points the same way. He quotes a line about a time of strife among people, “when their desires were in pieces” (our translation), and the word there is again qidad.",
            "bn": "বাগাভী ইবন কাইসান থেকে আনেন: তারা ছিল নানা দল ও উপদল, প্রত্যেক দলের নিজের একটা ঝোঁক, মানুষের ঝোঁকের মতোই। জিনদের বিভক্তিকে এখানে অন্য জাতের সৃষ্টির কোনো আজব ব্যাপার বলে দেখানো হয়নি, তাঁর কথায় এ দেখতে আমাদেরটার মতোই। আমরা পাশে রাখলে কুরতুবীর উদ্ধৃতিও একই দিকে যায়। মানুষের ফিতনার সময় নিয়ে এক কবির চরণ তিনি আনেন: “যখন তাদের ঝোঁকগুলো টুকরো টুকরো” (আমাদের অনুবাদ)। শব্দটি সেখানেও কিদাদ।"
          },
          {
            "en": "As-Sa'di ends his comment with a phrase: each party pleased with what it has. Those are the words of 23:53 and 30:32, and the reflections there explain them. Placed here, they suggest why a division lasts. A desire pulls one person away from another, and being pleased with it keeps them apart. No one mends a cut he has come to be proud of. That last step is this page's own, not as-Sa'di's.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন এই কথায়: প্রত্যেক দল নিজের কাছে যা আছে তা নিয়ে খুশি। কথাগুলো ২৩:৫৩ ও ৩০:৩২ আয়াতের, ব্যাখ্যাও সেখানকার আলোচনায় আছে। এখানে বসে কথাটা ইশারা দেয়, বিভক্তি কেন টিকে থাকে। ঝোঁক একজনকে আরেকজনের কাছ থেকে সরিয়ে নেয়, আর তা নিয়ে খুশি থাকা দুজনকে আলাদাই রেখে দেয়। যে কাটা দাগ নিয়ে মানুষ গর্ব করতে শুরু করে, তা আর সে জোড়া দেয় না। শেষের কথাটুকু এ লেখার নিজের, সা'দীর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Among Us, Said Twice",
          "bn": "দুবার বলা, আমাদের মধ্যে"
        },
        "p": [
          {
            "en": "Minna, among us, comes twice in the verse, once for the righteous and once for the rest. The jinn do not say among them. They do not say which group the speaker stood in, do not name anyone who fell short, and offer no excuse for the split. In the setting al-Qurtubi describes, all this was said while inviting others to faith. Their invitation had room for the truth about their own side.",
            "bn": "মিন্না, আমাদের মধ্যে, কথাটা আয়াতে আসে দুবার: একবার নেককারদের জন্য, একবার বাকিদের জন্য। জিনেরা বলে না, ওদের মধ্যে। বক্তা নিজে কোন দলে ছিল, তা জানায় না। কে পিছিয়ে ছিল, তার নাম নেয় না। বিভক্তির কোনো অজুহাতও দেয় না। কুরতুবী যে প্রেক্ষাপট বলেন, তাতে এসব বলা হচ্ছিল অন্যদের ঈমানের দিকে ডাকতে ডাকতে। সে ডাকে নিজেদের ঘরের সত্য কথাটারও জায়গা ছিল।"
          },
          {
            "en": "The verse reports what some jinn said of themselves, and it stops there. No Muslim group, no other community and no person may be pointed to as one of these ways, and the verse licenses nothing against any living person or community. It gives no ground either for tales about jinn or for claims about them in anyone's life. In 72:14 the same speakers divide themselves once more, in other terms, and that verse has its own questions.",
            "bn": "আয়াতটি জানায় কিছু জিন নিজেদের সম্পর্কে কী বলেছিল, এর বেশি নয়। কোনো মুসলিম দল, অন্য কোনো সম্প্রদায় বা কোনো ব্যক্তিকে দেখিয়ে বলা যাবে না, এরা সেই পথগুলোর একটি। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। জিনদের নিয়ে গল্প ফাঁদার, বা কারও জীবনে জিন নিয়ে কোনো দাবি করার ভিত্তিও এতে নেই। ৭২:১৪ আয়াতে একই বক্তারা নিজেদের আবার ভাগ করে, অন্য ভাষায়। সে আয়াতের প্রশ্ন আলাদা।"
          },
          {
            "en": "What remains is a question for the reader, and it has two sides. Where do I stand today, among as-salihun or short of that? And which desire of mine is cutting me off from someone I ought to be walking beside? The jinn could say among us about both the good and the bad in their own kind. To speak of a family or a town that way, without names and without excuses, is already a step back towards each other.",
            "bn": "বাকি থাকে পাঠকের জন্য প্রশ্ন, তার দুটি দিক। আজ আমি কোথায় দাঁড়িয়ে আছি, সালিহূনের মধ্যে, নাকি তার নিচে? আর আমার কোন ঝোঁক আমাকে এমন কারও কাছ থেকে কেটে আলাদা করছে, যার পাশে আমার হাঁটার কথা? নিজেদের ভালো আর মন্দ, দুটো নিয়েই জিনেরা বলতে পেরেছিল, আমাদের মধ্যে। নিজের পরিবার বা এলাকার কথা এভাবে বলা, নাম না নিয়ে আর অজুহাত না দিয়ে, একে অন্যের দিকে ফিরে আসার পথে এক কদম।"
          }
        ]
      }
    ]
  },
  "72:12": {
    "sections": [
      {
        "h": {
          "en": "The Jinn's Own Testimony",
          "bn": "জিনদের নিজেদের সাক্ষ্য"
        },
        "p": [
          {
            "en": "Surah al-Jinn opens with an instruction to the Prophet ﷺ: say, it has been revealed to me that a group of the jinn listened and said, we have heard an amazing Qur'an (72:1). What follows is a chain of their own statements, most of them opening with wa-anna, and that we. They say the recitation guides to the right course and that they have believed in it (72:2). Verse 12 is one link in that chain, spoken by the same group in the first person plural.",
            "bn": "সূরা আল-জিন শুরু হয় নবী ﷺ-এর প্রতি একটি নির্দেশ দিয়ে: বলুন, আমার কাছে ওহি এসেছে যে জিনদের একটি দল মন দিয়ে শুনেছে, তারপর বলেছে, আমরা এক বিস্ময়কর কুরআন শুনেছি (৭২:১)। এরপর আসে তাদের নিজেদের কথার এক লম্বা সারি। বেশিরভাগ কথা শুরু হয় ওয়া আন্না দিয়ে, মানে আর এই যে আমরা। তারা বলে, এই তিলাওয়াত সঠিক পথ দেখায়, আর তারা তাতে ঈমান এনেছে (৭২:২)। ১২ নম্বর আয়াত সেই সারিরই একটি কড়া। বলছে সেই একই দল, বহুবচনে, নিজেদের সম্পর্কে।"
          },
          {
            "en": "The verses around it set the scene without needing to be unpacked here. Just before, the jinn describe the sky as now guarded (72:8 and 72:9), admit that they do not know what is intended for those on earth (72:10), and say that they themselves are of divided ways (72:11). Just after, they say that when they heard the guidance they believed (72:13). Between that confession of division and that declaration of faith sits this sentence about Allah's power, eleven Arabic words in two balanced halves.",
            "bn": "চারপাশের আয়াতগুলো দৃশ্যটা সাজিয়ে দেয়, সেগুলো এখানে খুলে বলার দরকার নেই। ঠিক আগে জিনেরা জানায়, আকাশ এখন পাহারায় ঘেরা (৭২:৮ ও ৭২:৯)। তারা স্বীকার করে, পৃথিবীবাসীর জন্য কী চাওয়া হয়েছে তা তারা জানে না (৭২:১০)। আর বলে, তারা নিজেরাই নানা পথে বিভক্ত (৭২:১১)। ঠিক পরে বলে, হিদায়াতের বাণী শুনেই তারা ঈমান এনেছে (৭২:১৩)। বিভক্তির স্বীকারোক্তি আর ঈমানের ঘোষণার মাঝখানে বসে আছে আল্লাহর ক্ষমতা নিয়ে এই বাক্যটি। আরবিতে ১১টি শব্দ, দুই সমান ভাগে।"
          },
          {
            "en": "The voice shapes how the verse should be heard. These are not words Allah addresses to the jinn as a threat; they are words the jinn speak about themselves, made known to the Prophet ﷺ by revelation and recited ever since. The listener overhears a creature of another kind reach a conclusion about its Creator, and is left to test that conclusion against his or her own life.",
            "bn": "কার মুখের কথা, তা থেকেই বোঝা যায় আয়াতটি কীভাবে শুনতে হবে। এ কথা জিনদের প্রতি আল্লাহর কোনো হুমকি নয়। এ জিনদের নিজেদের সম্পর্কে নিজেদের কথা, যা ওহির মাধ্যমে নবী ﷺ-কে জানানো হয়েছে আর তখন থেকে তিলাওয়াত হয়ে আসছে। শ্রোতা যেন আড়াল থেকে শোনে, অন্য জাতের এক সৃষ্টি তার স্রষ্টা সম্পর্কে এক সিদ্ধান্তে পৌঁছাচ্ছে। তারপর সেই সিদ্ধান্তকে নিজের জীবনের সঙ্গে মিলিয়ে দেখার দায় থেকে যায় শ্রোতার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "When Zanna Means Knew",
          "bn": "যান্না যখন জানা বোঝায়"
        },
        "p": [
          {
            "en": "Wa-anna zanannā: and that we thought. The verb zanna very often means to suppose or to guess. Al-Qurtubi says plainly that here it means knowledge and certainty, al-'ilm wa-l-yaqin. He also draws a contrast inside the surah itself. This zann, he says, is unlike the one in wa-anna zanannā an lan taqula (72:5), where the jinn had assumed that no human or jinn would ever speak a lie about Allah, and unlike wa-annahum zannu (72:7), where the thought was that Allah would never send anyone.",
            "bn": "ওয়া আন্না যানান্না: আর এই যে আমরা ধারণা করেছিলাম। যান্না ক্রিয়াটির সাধারণ অর্থ অনুমান করা বা মনে করা। কুরতুবী পরিষ্কার বলেন, এখানে এর অর্থ জ্ঞান ও নিশ্চয়তা, আল-ইলম ওয়াল-ইয়াকীন। সূরার ভেতরেই তিনি একটা তুলনা টানেন। তাঁর মতে এই যান্ন ৭২:৫ আয়াতের যান্নের মতো নয়, যেখানে জিনেরা ধরে নিয়েছিল যে কোনো মানুষ বা জিন আল্লাহর নামে মিথ্যা বলবে না। ৭২:৭ আয়াতের যান্নের মতোও নয়, যেখানে ধারণা ছিল আল্লাহ কাউকে পাঠাবেন না।"
          },
          {
            "en": "So the same verb, spoken by the same group, carries a false assumption in 72:5 and 72:7 and a settled conclusion in 72:12. The Qur'an uses zann for certainty elsewhere too. In 2:46 it describes those who are certain, yazunnuna, that they will meet their Lord. In 69:20 the words inni zanantu anni mulaqin hisabiyah are rendered, I was certain that I would be meeting my account. The word does not settle its meaning alone; the context does, and al-Qurtubi reads this context as knowing.",
            "bn": "অর্থাৎ একই দলের মুখে একই ক্রিয়া ৭২:৫ ও ৭২:৭ আয়াতে বোঝাচ্ছে ভুল ধারণা, আর ৭২:১২ আয়াতে পাকা সিদ্ধান্ত। কুরআনের অন্য জায়গাতেও যান্ন নিশ্চয়তার অর্থে এসেছে। ২:৪৬ আয়াতে আছে তাদের কথা, যারা নিশ্চিত জানে, ইয়াযুন্নূনা, যে তারা রবের সঙ্গে সাক্ষাৎ করবে। ৬৯:২০ আয়াতে ইন্নী যানান্তু আন্নী মুলাকিন হিসাবিয়াহ কথাটির অর্থ: আমি নিশ্চিত জানতাম, আমাকে আমার হিসাবের মুখোমুখি হতে হবে। শব্দ একা অর্থ ঠিক করে না, ঠিক করে প্রসঙ্গ। আর কুরতুবী এই প্রসঙ্গে অর্থ করেন জানা।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Ways of Saying We Knew",
          "bn": "আমরা জেনেছি, পাঁচ রকম ভাষায়"
        },
        "p": [
          {
            "en": "The other commentators consulted for this verse agree on the sense, each in his own words. At-Tabari glosses it as wa-anna 'alimna, and that we knew. Al-Baghawi doubles the gloss: 'alimna wa-ayqanna, we knew and we were certain. The Muyassar opens with ayqanna, we became certain, and adds what the certainty was about: that Allah has power over us and that we are in His grip and His authority, fi qabdatihi wa-sultanihi. Ibn Kathir uses the present tense, na'lamu, we know that the power of Allah rules over us.",
            "bn": "এ আয়াতের জন্য অন্য যেসব তাফসীর দেখা হয়েছে, অর্থের ব্যাপারে সবাই একমত, শুধু ভাষা যার যার। তাবারী এর অর্থ করেন ওয়া আন্না আলিমনা, আর এই যে আমরা জেনেছি। বাগাভী দুটো শব্দ পাশাপাশি রাখেন: আলিমনা ওয়া আইকান্না, আমরা জেনেছি এবং নিশ্চিত হয়েছি। মুয়াসসার শুরু করে আইকান্না দিয়ে, আমরা নিশ্চিত হয়েছি। তারপর বলে দেয় নিশ্চয়তাটা কী নিয়ে: আল্লাহ আমাদের উপর ক্ষমতাবান, আর আমরা তাঁর মুঠোয়, তাঁর কর্তৃত্বের অধীনে। ইবন কাসীর বর্তমান কাল ব্যবহার করেন, না'লামু: আমরা জানি, আল্লাহর ক্ষমতা আমাদের উপর কার্যকর।"
          },
          {
            "en": "As-Sa'di frames it as something that became clear at a particular moment. In our time now, he has them say, the perfection of Allah's power and the perfection of our own incapacity have become clear to us, and that our forelocks are in Allah's hand. Al-Qurtubi names the route to the knowledge: they knew it bi-l-istidlal wa-l-tafakkur fi ayat Allah, by inference and by reflecting on Allah's signs. Neither of them specifies which signs, and this article does not guess.",
            "bn": "সা'দী একে দেখেন নির্দিষ্ট এক সময়ে স্পষ্ট হয়ে ওঠা সত্য হিসেবে। তাঁর ভাষায় জিনেরা যেন বলছে: এখন, আমাদের এই সময়ে, আল্লাহর ক্ষমতার পূর্ণতা আর আমাদের অক্ষমতার পূর্ণতা দুটোই আমাদের কাছে পরিষ্কার হয়ে গেছে। আমাদের কপালের চুল আল্লাহর হাতে। কুরতুবী জানার পথটার নাম বলেন: দলিল থেকে সিদ্ধান্তে পৌঁছে, আর আল্লাহর নিদর্শন নিয়ে চিন্তা করে তারা এ কথা জেনেছে। কোন নিদর্শন, তা দুজনের কেউ নির্দিষ্ট করেননি। এই লেখাও তা আন্দাজ করবে না।"
          },
          {
            "en": "In al-Qurtubi's and as-Sa'di's wording, then, this is certainty that was reached, not merely received. At-Tabari closes his short comment with a sentence that sums up the whole verse: they described Allah as having power over them wherever they were, haythu kanu. That phrase will return below. None of the commentaries consulted for this verse attaches a hadith to it, so none is cited here, and none of them gives an occasion of revelation for it.",
            "bn": "কুরতুবী আর সা'দীর ভাষা তাই বলে, এই নিশ্চয়তা কারও কাছ থেকে শুধু শুনে পাওয়া নয়, ভেবে পৌঁছানো। তাবারী তাঁর সংক্ষিপ্ত মন্তব্য শেষ করেন এমন এক বাক্যে, যা পুরো আয়াতের সারকথা: তারা আল্লাহকে এমনভাবে বর্ণনা করেছে যে তারা যেখানেই থাকুক, তিনি তাদের উপর ক্ষমতাবান। এই কথাটায় নিচে আবার ফিরব। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হচ্ছে না। নাজিলের কোনো উপলক্ষও তাঁরা উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "To Leave Him Unable",
          "bn": "তাঁকে অপারগ করা"
        },
        "p": [
          {
            "en": "The verb nu'jiza is form IV of the root '-j-z, a root that has to do with incapacity; to a'jaza someone is to leave him unable, or to get beyond his reach. In the verse it stands in the subjunctive after lan, the particle that negates the future: we will never. The commentators unpack it with the idea of slipping away. Al-Baghawi and the Muyassar both write lan nafutahu, we will not get past Him, and at-Tabari ends his gloss with fa-nafutahu, so that we would elude Him.",
            "bn": "নু'জিযা ক্রিয়াটি আইন-জীম-যা ধাতুর চতুর্থ রূপ। এই ধাতুর মূলে আছে অক্ষমতা। কাউকে আ'জাযা করা মানে তাকে অপারগ করে দেওয়া, তার নাগালের বাইরে চলে যাওয়া। আয়াতে ক্রিয়াটি এসেছে লান-এর পরে, যা ভবিষ্যৎকে নাকচ করে: আমরা কখনোই পারব না। তাফসীরকারেরা একে খুলে বলেন ফসকে যাওয়ার ধারণা দিয়ে। বাগাভী ও মুয়াসসার দুজনেই লেখেন লান নাফূতাহু, আমরা তাঁকে এড়িয়ে যেতে পারব না। তাবারীর ব্যাখ্যা শেষ হয় ফানাফূতাহু দিয়ে, যাতে আমরা তাঁকে ফাঁকি দিয়ে সরে যাই।"
          },
          {
            "en": "The same root carries a refrain across the Qur'an, addressed to human beings. You will not cause failure on the earth, wa-ma antum bi-mu'jizina fi al-ard (42:31); and in a fuller form, neither on the earth nor in the heaven (29:22). Of those who disbelieve it says, let them not think they have got ahead; they will not cause failure (8:59). In 72:12 the jinn say about themselves what those verses say to others, and they say it as a confession, not as a warning they were given.",
            "bn": "একই ধাতু কুরআনে মানুষকে উদ্দেশ করে বারবার ফিরে আসে। তোমরা পৃথিবীতে আল্লাহকে অপারগ করতে পারবে না (৪২:৩১)। আরও পূর্ণ রূপে: না পৃথিবীতে, না আকাশে (২৯:২২)। কাফিরদের সম্পর্কে বলা হয়েছে, তারা যেন মনে না করে যে এগিয়ে গেছে, তারা অপারগ করতে পারবে না (৮:৫৯)। ওই আয়াতগুলো অন্যদের যা বলে, ৭২:১২ আয়াতে জিনেরা নিজেদের সম্পর্কে ঠিক তা-ই বলছে। আর বলছে স্বীকারোক্তি হিসেবে, পাওয়া কোনো সতর্কবাণী হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing Still, or Taking Flight",
          "bn": "যেখানে আছি, নাকি পালিয়ে"
        },
        "p": [
          {
            "en": "The verse has two halves: we will never frustrate Allah fi al-ard, on the earth, and we will never frustrate Him haraban, by flight. The commentators do not treat the second half as mere repetition, though they explain the difference in different ways. At-Tabari and al-Baghawi attach a condition to each half. On the earth: if He intends some harm for us, says at-Tabari, or some matter, says al-Baghawi. By flight: in talabana, if He seeks us out, so that we cannot outrun Him.",
            "bn": "আয়াতের দুটি ভাগ। আমরা ফিল আরদ, পৃথিবীতে, আল্লাহকে কখনো অপারগ করতে পারব না। আর হারাবান, পালিয়েও তাঁকে অপারগ করতে পারব না। তাফসীরকারেরা দ্বিতীয় ভাগকে নিছক পুনরাবৃত্তি ধরেন না, যদিও পার্থক্যটা বোঝান ভিন্ন ভিন্নভাবে। তাবারী ও বাগাভী প্রতিটি ভাগের সঙ্গে একটা শর্ত জোড়েন। পৃথিবীতে: যদি তিনি আমাদের কোনো অনিষ্ট চান, বলেন তাবারী। বাগাভী বলেন, যদি তিনি আমাদের ব্যাপারে কিছু চান। পালিয়ে: ইন তালাবানা, যদি তিনি আমাদের খোঁজেন, তাহলে আমরা তাঁকে ছাড়িয়ে যেতে পারব না।"
          },
          {
            "en": "On that reading the first half is the jinn where they stand, and the second is the jinn on the run. The Muyassar draws the line by place instead: we will not get past Him wherever we are, and we will not be able to escape His punishment by fleeing to the sky, haraban ila al-sama', if He intends harm for us. Ibn Kathir reads the second half as an intensification of the first: we cannot frustrate Him on the earth, wa-law am'anna fi al-harab, even if we went to the furthest lengths in flight.",
            "bn": "এভাবে পড়লে প্রথম ভাগে জিনেরা নিজের জায়গায় দাঁড়িয়ে, আর দ্বিতীয় ভাগে তারা পালাচ্ছে। মুয়াসসার পার্থক্যটা করে জায়গা দিয়ে। আমরা যেখানেই থাকি, তাঁকে এড়াতে পারব না। আর তিনি আমাদের অনিষ্ট চাইলে আকাশের দিকে পালিয়েও তাঁর শাস্তি থেকে বাঁচতে পারব না, হারাবান ইলাস সামা। ইবন কাসীর দ্বিতীয় ভাগকে প্রথম ভাগেরই জোরালো রূপ হিসেবে পড়েন: পৃথিবীতে আমরা তাঁকে অপারগ করতে পারব না, ওয়া লাও আম'আন্না ফিল হারাব, পালানোর শেষ সীমা পর্যন্ত গেলেও না।"
          },
          {
            "en": "As-Sa'di takes flight to include every attempt at escape: if we fled and pursued the means of running away and getting out from under His power. Al-Qurtubi's note is grammatical. Haraban is a verbal noun standing in the place of a hal, a circumstantial description, meaning haribin, as fugitives; and he folds both halves into one phrase, we will not get past Him by flight or by anything else. These are differing emphases rather than a dispute, and each is given here as its author gave it.",
            "bn": "সা'দীর কাছে পালানো মানে পালানোর সব চেষ্টা: যদি আমরা পালাই, আর তাঁর ক্ষমতার বাইরে যাওয়ার সব উপায় ধরি। কুরতুবীর মন্তব্য ব্যাকরণের। হারাবান একটি মাসদার, বসেছে হালের জায়গায়, অর্থাৎ অবস্থা বোঝাতে। মানে হারিবীন, পলাতক অবস্থায়। আর দুই ভাগকে তিনি এক কথায় মিলিয়ে দেন: পালিয়ে হোক বা অন্য কোনোভাবে, আমরা তাঁকে এড়াতে পারব না। এগুলো মতবিরোধ নয়, জোরের জায়গার পার্থক্য। প্রত্যেকের কথা এখানে রাখা হলো যেভাবে তিনি বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Creatures That Once Climbed High",
          "bn": "যারা একসময় উঁচুতে উঠত"
        },
        "p": [
          {
            "en": "It matters who is speaking. The jinn are not presented as weak by human standards. In the verses just before, they say they used to take up positions in the sky for listening (72:9). The Muyassar's mention of fleeing to the sky gives the second half of 72:12 a particular edge on their lips, though the link to 72:9 is this article's observation, not the Muyassar's. A creature that has reached further than any human can still finds that further is not out of His reach.",
            "bn": "কে বলছে, সেটা গুরুত্বপূর্ণ। মানুষের মাপে জিনদের দুর্বল হিসেবে দেখানো হয়নি। ঠিক আগের আয়াতে তারা বলে, তারা আকাশে শোনার জন্য নানা ঘাঁটিতে বসত (৭২:৯)। মুয়াসসার যে আকাশের দিকে পালানোর কথা বলে, তাতে ৭২:১২ আয়াতের দ্বিতীয় ভাগ তাদের মুখে আলাদা ধার পায়। তবে ৭২:৯ আয়াতের সঙ্গে এই যোগসূত্র এই লেখার পর্যবেক্ষণ, মুয়াসসারের নয়। যে সৃষ্টি কোনো মানুষের চেয়ে বেশি দূর পৌঁছাতে পারে, সে-ও দেখে, সেই দূরত্বও তাঁর নাগালের বাইরে নয়।"
          },
          {
            "en": "The Qur'an addresses jinn and humans together on this very point: O company of jinn and mankind, if you are able to pass beyond the regions of the heavens and the earth, then pass; you will not pass except by authority (55:33). In 72:12 the jinn have, in effect, already conceded that for themselves. At-Tabari's summary fits both verses: wherever they were, Allah had power over them. The verse treats distance, speed and concealment as no protection at all.",
            "bn": "ঠিক এই প্রশ্নে কুরআন জিন ও মানুষকে একসঙ্গে ডেকে বলে: হে জিন ও মানুষের দল, আকাশ ও পৃথিবীর সীমানা পেরিয়ে যেতে পারলে পেরিয়ে যাও। কিন্তু অনুমতি ও ক্ষমতা ছাড়া তোমরা পেরোতে পারবে না (৫৫:৩৩)। ৭২:১২ আয়াতে জিনেরা কার্যত নিজেদের বেলায় সে কথা আগেই মেনে নিয়েছে। তাবারীর সারকথা দুই আয়াতেই খাটে: তারা যেখানেই থাকুক, আল্লাহ তাদের উপর ক্ষমতাবান। দূরত্ব, গতি বা লুকিয়ে থাকা, আয়াতের চোখে এর কোনোটাই রক্ষা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Refuge But Toward Him",
          "bn": "আশ্রয় কেবল তাঁরই কাছে"
        },
        "p": [
          {
            "en": "As-Sa'di ends his comment with four Arabic words: la malja'a minhu illa ilayh, there is no refuge from Him except in Him. The phrase echoes 9:118, where three men, after the earth closed in on them despite its vastness, were certain, zannu, that there is no refuge from Allah except in Him; then He turned to them so that they might repent. There too zann carries certainty, and there too the certainty of having nowhere to run opens the way back.",
            "bn": "সা'দী তাঁর মন্তব্য শেষ করেন চারটি আরবি শব্দে: লা মালজাআ মিনহু ইল্লা ইলাইহি, তাঁর কাছ থেকে বাঁচার কোনো আশ্রয় নেই, তাঁর কাছে ছাড়া। কথাটা মনে করিয়ে দেয় ৯:১১৮ আয়াত। সেখানে তিনজন মানুষের কাছে পৃথিবী এত বিশাল হয়েও সংকীর্ণ হয়ে এসেছিল। তারা নিশ্চিত বুঝেছিল, যান্নূ, আল্লাহর কাছ থেকে বাঁচার আশ্রয় তাঁর কাছেই। তারপর তিনি তাদের প্রতি ফিরলেন, যাতে তারা তওবা করে। সেখানেও যান্ন মানে নিশ্চয়তা। সেখানেও পালানোর জায়গা নেই, এই নিশ্চয়তাই ফেরার পথ খুলে দেয়।"
          },
          {
            "en": "This is why the jinn's admission does not read as despair. In the verse that follows they speak of hearing the guidance and believing (72:13), and in 72:2 they had already said, we have believed in it. The certainty that one cannot outrun Allah can produce two very different responses: a frantic search for a hiding place, or the decision to stop running from Him and turn towards Him. The verse records the conclusion; what the jinn did with it is told in the verses around it.",
            "bn": "এ কারণেই জিনদের এই স্বীকারোক্তি হতাশার মতো শোনায় না। পরের আয়াতে তারা হিদায়াত শুনে ঈমান আনার কথা বলে (৭২:১৩)। আর ৭২:২ আয়াতে আগেই বলেছিল, আমরা এতে ঈমান এনেছি। আল্লাহকে ছাড়িয়ে পালানো যায় না, এই নিশ্চয়তা থেকে দুই রকম সাড়া আসতে পারে। একটা হলো লুকানোর জায়গা খুঁজে হন্যে হওয়া। অন্যটা হলো তাঁর কাছ থেকে পালানো থামিয়ে তাঁর দিকে ফেরা। আয়াতটি সিদ্ধান্তটুকু লিখে রাখে। জিনেরা সেটা নিয়ে কী করেছে, তা বলে চারপাশের আয়াতগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying the Confession Home",
          "bn": "স্বীকারোক্তিটা ঘরে নিয়ে যাওয়া"
        },
        "p": [
          {
            "en": "The verse is a statement by the jinn about themselves, and it licenses no claim about any particular person, human or jinn. What it offers the reader is a model of honest reasoning about power. Most human flight is quieter than anything the jinn describe: postponing a duty, avoiding a conversation with one's own conscience, arranging life so that the thought of the account never quite arrives. Each of these assumes, without saying so, a place where Allah's knowledge and power grow thin.",
            "bn": "আয়াতটি জিনদের নিজেদের সম্পর্কে নিজেদের কথা। কোনো নির্দিষ্ট মানুষ বা জিন সম্পর্কে কোনো দাবি করার অনুমতি এ থেকে মেলে না। পাঠকের জন্য এখানে আছে ক্ষমতা নিয়ে সৎভাবে ভাবার একটি নমুনা। মানুষের পালানো সাধারণত অনেক নিঃশব্দ। কোনো দায়িত্ব পিছিয়ে দেওয়া, নিজের বিবেকের সঙ্গে কথা বলা এড়িয়ে চলা, জীবনটা এমনভাবে সাজানো যাতে হিসাবের ভাবনা কখনো ঠিক এসে না পৌঁছায়। এর প্রতিটির ভেতরে না-বলা এক ধারণা লুকিয়ে থাকে: কোথাও বুঝি এমন জায়গা আছে, যেখানে আল্লাহর জ্ঞান আর ক্ষমতা পাতলা হয়ে আসে।"
          },
          {
            "en": "The jinn named that assumption and let it go. As al-Qurtubi has it, they reached their knowledge by reflecting on Allah's signs, and that route is open to anyone. One practical test is to notice what one does when cornered by a consequence: look for a way round it, or a way back to Him. As-Sa'di's closing words give the direction. If there is no refuge from Him except in Him, then the only flight that leads anywhere is the flight towards Him.",
            "bn": "জিনেরা সেই ধারণাটা চিনে নিয়ে মুখে স্বীকার করেছে, তারপর ছেড়ে দিয়েছে। কুরতুবীর কথায়, আল্লাহর নিদর্শন নিয়ে ভেবে তারা এই জ্ঞানে পৌঁছেছে। সে পথ সবার জন্য খোলা। নিজেকে যাচাইয়ের একটা সহজ উপায় আছে। কোনো কাজের পরিণাম যখন আপনাকে কোণঠাসা করে, তখন খেয়াল করুন আপনি কী খোঁজেন: পাশ কাটানোর রাস্তা, নাকি তাঁর কাছে ফেরার রাস্তা। সা'দীর শেষ কথাগুলো দিক দেখিয়ে দেয়। তাঁর কাছ থেকে বাঁচার আশ্রয় যদি তাঁর কাছেই হয়, তবে যে পালানো সত্যিই কোথাও পৌঁছায়, তা তাঁর দিকেই পালানো।"
          },
          {
            "en": "There is also relief in the verse. To know that one cannot outrun Allah is to know that one no longer has to keep running. The effort spent on evasion, on keeping a fault out of sight, on staying a step ahead of a reckoning that is coming anyway, can be spent instead on repair: the duty postponed, the apology owed, the tawbah that 9:118 shows being accepted. The jinn's sentence closes one road so that another comes into view.",
            "bn": "আয়াতটিতে একধরনের স্বস্তিও আছে। আল্লাহকে ছাড়িয়ে পালানো যায় না, এ কথা জানা মানে এটাও জানা যে আর দৌড়াতে হবে না। যে শক্তি খরচ হতো এড়িয়ে চলায়, কোনো দোষ চোখের আড়ালে রাখায়, যে হিসাব এমনিতেই আসছে তার থেকে এক পা এগিয়ে থাকায়, সেই শক্তি এবার খরচ হতে পারে মেরামতে। পিছিয়ে রাখা দায়িত্বটা, পাওনা থাকা ক্ষমা চাওয়াটা, আর সেই তওবা, যা কবুল হওয়ার ছবি ৯:১১৮ আয়াতে আছে। জিনদের বাক্যটি একটা রাস্তা বন্ধ করে, যাতে আরেকটা রাস্তা চোখে পড়ে।"
          }
        ]
      }
    ]
  },
  "72:13": {
    "sections": [
      {
        "h": {
          "en": "From Hearing Straight to Faith",
          "bn": "শোনামাত্র ঈমান"
        },
        "p": [
          {
            "en": "The jinn are still speaking. In 72:12 they confessed that they could neither defeat Allah on the earth nor escape Him by flight. Here the account turns from what they could not do to what they did: wa-anna lamma sami'na al-huda amanna bihi, and when we heard the guidance, we believed in it. The particle lamma ties the two acts together. They heard, and they believed, and the verse records no interval between them, no list of objections and no request for more time.",
            "bn": "জিনেরা এখনো কথা বলে চলেছে। ৭২:১২ আয়াতে তারা স্বীকার করেছিল, পৃথিবীতে তারা আল্লাহকে হারাতে পারবে না, পালিয়েও তাঁর নাগাল এড়াতে পারবে না। এখানে কথা ঘুরে যায়। কী তারা পারেনি, তা ছেড়ে এবার বলে কী তারা করেছে: ওয়া আন্না লাম্মা সামি'নাল হুদা আমান্না বিহী, আর আমরা যখন হিদায়াত শুনলাম, তার উপর ঈমান আনলাম। লাম্মা শব্দটি দুটি কাজকে এক সুতোয় বাঁধে। তারা শুনল, তারা ঈমান আনল। মাঝখানে কোনো বিরতির কথা আয়াতে নেই, আপত্তির কোনো তালিকা নেই, বাড়তি সময় চাওয়ার কথাও নেই।"
          },
          {
            "en": "The second half of the verse widens the frame: fa-man yu'min bi-rabbihi fa-la yakhafu bakhsan wa la rahaqa, so whoever believes in his Lord fears neither bakhs nor rahaq. The jinn move from their own story to a rule that holds for anyone. The same two words, fa-amanna bihi, already stood in 72:2, right after they described the recitation they had heard, and 72:1 opens the whole report. Straight after this verse, 72:14 divides them into those who submitted and the qasitun, whose end 72:15 states.",
            "bn": "আয়াতের দ্বিতীয় অর্ধেক পরিসর বড় করে দেয়: ফামাই ইউ'মিম বিরাব্বিহী ফালা ইয়াখাফু বাখসাও ওয়ালা রাহাকা, যে তার রবের উপর ঈমান আনে, তার না বাখসের ভয় আছে, না রাহাকের। জিনেরা নিজেদের কাহিনি থেকে চলে আসে এমন এক নিয়মে, যা সবার জন্য খাটে। ফাআমান্না বিহী, এই দুটি শব্দ আগেই ৭২:২ আয়াতে এসেছে, যে তিলাওয়াত তারা শুনেছিল তার বর্ণনার ঠিক পরে। পুরো বিবরণের শুরু ৭২:১ আয়াতে। আর এ আয়াতের ঠিক পরে ৭২:১৪ আয়াত তাদের ভাগ করে দেয় আত্মসমর্পণকারী আর কাসিতূনে, যাদের পরিণতির কথা ৭২:১৫ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Guidance They Heard",
          "bn": "যে হিদায়াত তারা শুনেছিল"
        },
        "p": [
          {
            "en": "The commentators agree on what al-huda names here. At-Tabari paraphrases the jinn: when we heard the Qur'an, which guides to the straight path, we believed in it. He explains amanna bihi as we held it true, and we affirmed that it is the truth from Allah. The Muyassar says the same in almost the same words. Al-Qurtubi writes simply that al-huda means the Qur'an, and al-Baghawi widens it slightly: the Qur'an and what Muhammad ﷺ brought.",
            "bn": "আল-হুদা বলতে এখানে কী বোঝানো হয়েছে, সে ব্যাপারে তাফসীরকারেরা একমত। তাবারী জিনদের কথা নিজের ভাষায় বলেন: আমরা যখন কুরআন শুনলাম, যা সরল পথের দিশা দেয়, তার উপর ঈমান আনলাম। আমান্না বিহী-র ব্যাখ্যা তাঁর কাছে এই: আমরা একে সত্য বলে মেনেছি, আর স্বীকার করেছি যে এ আল্লাহর পক্ষ থেকে আসা হক। মুয়াসসারও প্রায় একই কথা বলে। কুরতুবী সংক্ষেপে লেখেন, আল-হুদা মানে কুরআন। বাগাভী একটু বিস্তৃত করেন: কুরআন, আর মুহাম্মাদ ﷺ যা নিয়ে এসেছেন।"
          },
          {
            "en": "As-Sa'di adds a step between the hearing and the believing. Al-huda, he says, is the noble Qur'an, guiding to the straight path; the jinn came to know its guidance and its direction, it left its mark on their hearts, and so they believed. The Qur'an is called here by what it does. The jinn do not say we heard a book or we heard words. They say we heard the guidance, as though the hearing already contained the direction they were looking for.",
            "bn": "শোনা আর ঈমান আনার মাঝখানে সা'দী একটি ধাপ যোগ করেন। তাঁর ভাষায়, আল-হুদা হলো মহান কুরআন, যা সরল পথে নিয়ে যায়। জিনেরা এর হিদায়াত আর দিকনির্দেশনা চিনতে পেরেছিল, তা তাদের অন্তরে দাগ কেটেছিল, তাই তারা ঈমান এনেছিল। কুরআনকে এখানে ডাকা হয়েছে তার কাজের নামে। জিনেরা বলে না, আমরা একটি কিতাব শুনেছি, বা কিছু কথা শুনেছি। তারা বলে, আমরা হিদায়াত শুনেছি। যেন শোনার মধ্যেই সেই পথনির্দেশ ছিল, যা তারা খুঁজছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent to Humans and Jinn",
          "bn": "মানুষ ও জিনের কাছে প্রেরিত"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads amanna bihi as faith in the Qur'an and in Allah, and as belief in Muhammad ﷺ in his message, and he states that the Prophet ﷺ was sent to humans and jinn. He then relays al-Hasan: Allah sent Muhammad ﷺ to humans and jinn, and Allah never sent a messenger from the jinn, nor from the people of the desert, nor from women. The report then ties this to the words of 12:109: We sent before you only men to whom We revealed, from the people of the towns.",
            "bn": "কুরতুবীর মতে আমান্না বিহী মানে কুরআন ও আল্লাহর উপর ঈমান, আর মুহাম্মাদ ﷺ-কে তাঁর রিসালাতে সত্য বলে মেনে নেওয়া। তিনি স্পষ্ট বলেন, নবী ﷺ মানুষ ও জিন উভয়ের কাছে প্রেরিত হয়েছিলেন। এরপর তিনি হাসানের কথা আনেন: আল্লাহ মুহাম্মাদ ﷺ-কে মানুষ ও জিনের কাছে পাঠিয়েছেন। আর আল্লাহ কখনো জিনদের মধ্য থেকে কোনো রাসূল পাঠাননি, মরুবাসীদের মধ্য থেকেও না, নারীদের মধ্য থেকেও না। বর্ণনাটি এরপর একে জুড়ে দেয় ১২:১০৯ আয়াতের কথার সঙ্গে: তোমার আগে আমি জনপদবাসীদের মধ্য থেকে কেবল পুরুষদেরই পাঠিয়েছি, যাদের কাছে ওহী করতাম।"
          },
          {
            "en": "Al-Qurtubi then cites, as found in the Sahih, the words and I was sent to the red and the black, and he glosses them: that is, humans and jinn. Muslim records the hadith (521) from Jabir ibn 'Abdullah al-Ansari (RA), who reported that the Messenger of Allah ﷺ said it. Muslim placed it in his Sahih, and no grading beyond that is claimed here. Its wording is given whole in the next paragraph, rendered from Muslim's Arabic, and his wording reads every red and black.",
            "bn": "এরপর কুরতুবী 'সহীহ গ্রন্থে আছে' বলে এই কথাটি আনেন: আর আমাকে লাল ও কালোর কাছে পাঠানো হয়েছে। তাঁর ব্যাখ্যা: অর্থাৎ মানুষ ও জিন। মুসলিম হাদীসটি বর্ণনা করেছেন (৫২১) জাবির ইবন আবদুল্লাহ আনসারী (রাঃ) থেকে, যিনি জানান যে রাসূলুল্লাহ ﷺ এ কথা বলেছেন। মুসলিম এটি তাঁর সহীহ গ্রন্থে রেখেছেন, এর বেশি কোনো মান এখানে দাবি করা হচ্ছে না। পরের অনুচ্ছেদে মুসলিমের আরবি থেকে পুরো ভাষ্যটি দেওয়া হলো। তাঁর শব্দে আছে: প্রত্যেক লাল ও কালো।"
          },
          {
            "en": "\"I have been given five things that were given to no one before me. Every prophet used to be sent to his own people alone, and I have been sent to every red and black. The spoils of war have been made lawful for me, and they were made lawful to no one before me. The earth has been made for me wholesome, pure and a place of prostration, so any man whom the prayer reaches prays wherever he is. I have been helped by awe, a month's journey ahead of me. And I have been given intercession.\" (our translation)",
            "bn": "\"আমাকে পাঁচটি জিনিস দেওয়া হয়েছে, যা আমার আগে কাউকে দেওয়া হয়নি। প্রত্যেক নবীকে পাঠানো হতো কেবল তাঁর নিজের কওমের কাছে, আর আমাকে পাঠানো হয়েছে প্রত্যেক লাল ও কালোর কাছে। গনীমত আমার জন্য হালাল করা হয়েছে, আর আমার আগে তা কারও জন্য হালাল করা হয়নি। আমার জন্য পুরো জমিনকে করা হয়েছে উত্তম, পবিত্র ও সিজদার স্থান। কাজেই যে লোকের কাছে নামাযের সময় এসে যায়, সে যেখানে আছে সেখানেই নামায পড়ে নেয়। এক মাসের পথের দূরত্ব থেকে ভীতি দিয়ে আমাকে সাহায্য করা হয়েছে। আর আমাকে শাফাআত দেওয়া হয়েছে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The hadith itself does not mention this verse, and it does not name the jinn. Reading the red and the black as humans and jinn is al-Qurtubi's gloss, and the link to the jinn's confession is his. Al-Hasan's further statement, that no messenger was ever sent from among the jinn, is reported here as al-Hasan's, in al-Qurtubi's text. The verse does not raise that question, and nothing in this article is built on it. What the verse does show is a group of jinn hearing and believing.",
            "bn": "হাদীসটিতে এ আয়াতের কোনো উল্লেখ নেই, জিনদের নামও নেই। লাল ও কালো মানে মানুষ ও জিন, এ ব্যাখ্যা কুরতুবীর। জিনদের এই স্বীকারোক্তির সঙ্গে হাদীসটির যোগসূত্রও তাঁরই টানা। জিনদের মধ্য থেকে কখনো কোনো রাসূল পাঠানো হয়নি, হাসানের এই বাড়তি কথাটি এখানে হাসানের কথা হিসেবেই রাখা হলো, কুরতুবীর বর্ণনায় যেমন আছে। আয়াত নিজে এ প্রশ্ন তোলে না, আর এ লেখায় এর উপর কিছুই দাঁড় করানো হয়নি। আয়াত যা দেখায় তা হলো, জিনদের একটি দল শুনেছে এবং ঈমান এনেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thing Worth Being Proud Of",
          "bn": "গর্ব করার মতোই বিষয়"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the first half of the verse as a boast, and approves of it. They were proud of this, he says, and it is a thing to be proud of for them, a lofty honour and a fine quality. Al-Qurtubi, near the end of his comment, gives the reason the words were preserved at all: this is a statement Allah relates from the jinn because of the strength of their faith and the soundness of their Islam.",
            "bn": "আয়াতের প্রথম অর্ধেককে ইবন কাসীর পড়েন গর্বের কথা হিসেবে, আর সে গর্বকে তিনি ঠিকই মনে করেন। তাঁর ভাষায়, তারা এ নিয়ে গর্ব করত, আর সত্যিই এটি তাদের জন্য গর্বের বিষয়, উঁচু মর্যাদা আর সুন্দর এক গুণ। কথাগুলো কেন সংরক্ষিত হলো, কুরতুবী তাঁর আলোচনার শেষ দিকে তার কারণ বলেন: এটি এমন কথা যা আল্লাহ জিনদের মুখ থেকে উদ্ধৃত করেছেন, তাদের ঈমানের দৃঢ়তা আর তাদের ইসলামের বিশুদ্ধতার কারণে।"
          },
          {
            "en": "As-Sa'di reads the second half as encouragement. Having told what happened to them, the jinn, he says, mentioned what makes the believer eager: whoever believes in his Lord with a truthful faith. The pride Ibn Kathir describes is not the pride of rank. It is pride in a choice made the moment the truth arrived. Elsewhere the Qur'an shows a group of jinn returning to their people as warners after hearing it (46:29), and urging them to answer Allah's caller and believe (46:31).",
            "bn": "দ্বিতীয় অর্ধেককে সা'দী পড়েন উৎসাহ হিসেবে। তাঁর ব্যাখ্যায়, নিজেদের কী ঘটেছিল তা বলার পর জিনেরা এমন কথা বলল, যা মুমিনকে আগ্রহী করে তোলে: যে তার রবের উপর সত্যিকারের ঈমান আনে। ইবন কাসীর যে গর্বের কথা বলেন, তা পদমর্যাদার অহংকার নয়। সত্য এসে পৌঁছানো মাত্র যে সিদ্ধান্ত তারা নিয়েছিল, গর্ব সেই সিদ্ধান্ত নিয়ে। কুরআনের অন্য জায়গায় দেখা যায়, জিনদের একটি দল কুরআন শুনে সতর্ককারী হয়ে নিজেদের কওমের কাছে ফিরে গেছে (৪৬:২৯), আর তাদের ডেকে বলেছে আল্লাহর আহ্বানকারীর ডাকে সাড়া দিতে ও ঈমান আনতে (৪৬:৩১)।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Docked From the Good",
          "bn": "নেকি থেকে কিছুই কাটা নয়"
        },
        "p": [
          {
            "en": "Bakhs is the first fear the believer is spared. Al-Qurtubi defines it as nuqsan, a lessening, and Ma'arif al-Qur'an as reducing someone's right. Al-Baghawi applies it: a lessening of his deed and of its reward. At-Tabari, in his own words, says the believer does not fear that his good deeds will be reduced so that he goes unrewarded for them. Every gloss puts bakhs on the same side of the account, the good a person brings and the return owed on it.",
            "bn": "মুমিনকে যে প্রথম ভয় থেকে মুক্তি দেওয়া হয়েছে, তা বাখস। কুরতুবী এর সংজ্ঞা দেন নুকসান, অর্থাৎ কমে যাওয়া। মাআরিফুল কুরআনের ভাষায়, কারও হক কমিয়ে দেওয়া। বাগাভী এটা খাটান আমলের উপর: তার আমল আর তার সওয়াব থেকে কমে যাওয়া। তাবারী নিজের ভাষায় বলেন, মুমিনের ভয় নেই যে তার নেক আমল কমিয়ে দেওয়া হবে আর সে তার প্রতিদান পাবে না। প্রতিটি ব্যাখ্যা বাখসকে রাখে হিসাবের একই দিকে: মানুষ যে ভালো নিয়ে আসে, আর তার বিনিময়ে যা তার পাওনা।"
          },
          {
            "en": "At-Tabari gives Ibn 'Abbas (RA) by two chains. In the first, through Abu Salih and Mu'awiya, he says: he does not fear a lessening of his good deeds, nor an increase in his bad deeds. In the second, through Muhammad ibn Sa'd, he says: nor does he fear that anything of his deed will be docked. Ibn Zayd says much the same: he does not fear that anything of his reward will be docked. Al-Qurtubi gives Ibn 'Abbas with the first wording.",
            "bn": "তাবারী ইবন আব্বাস (রাঃ)-এর কথা আনেন দুটি সনদে। প্রথমটিতে, আবু সালিহ ও মুআবিয়ার সূত্রে, তিনি বলেন: তার ভয় নেই যে তার নেকি কমবে, ভয় নেই যে তার গুনাহ বাড়বে। দ্বিতীয়টিতে, মুহাম্মাদ ইবন সা'দের সূত্রে, তিনি বলেন: তার এই ভয়ও নেই যে তার আমল থেকে কিছু কেটে নেওয়া হবে। ইবন যায়দও প্রায় একই কথা বলেন: তার ভয় নেই যে তার প্রতিদান থেকে কিছু কেটে নেওয়া হবে। কুরতুবী ইবন আব্বাসের কথা আনেন প্রথম ভাষ্যে।"
          },
          {
            "en": "Qatada stretches bakhs further. In at-Tabari's report he calls it zulm, wrong: that he be wronged in his good deeds so that some of them are reduced, or that another person's sin be loaded on him. So for Qatada both dangers sit under bakhs, the good taken away and the bad added, and rahaq is left simply as ma'tham, sin. Ibn Kathir sums up from Ibn 'Abbas, Qatada and others: no lessening of his good deeds, and no burden beyond his own bad deeds.",
            "bn": "কাতাদা বাখসের পরিধি আরও বাড়ান। তাবারীর বর্ণনায় তিনি একে বলেন যুলম: নেক আমলে তার উপর অন্যায় করে তা থেকে কিছু কমিয়ে দেওয়া, অথবা অন্যের গুনাহ তার ঘাড়ে চাপিয়ে দেওয়া। অর্থাৎ কাতাদার কাছে দুটো বিপদই বাখসের ভেতরে পড়ে, ভালো কেড়ে নেওয়া আর মন্দ চাপিয়ে দেওয়া। রাহাক থেকে যায় শুধু মা'সাম, মানে গুনাহ। ইবন কাসীর ইবন আব্বাস, কাতাদা ও অন্যদের থেকে সারকথা দেন: তার নেকি কমবে না, আর নিজের গুনাহর বাইরে কোনো বোঝা তার উপর চাপবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reach of Rahaq",
          "bn": "রাহাক শব্দের পরিধি"
        },
        "p": [
          {
            "en": "On rahaq the commentators part more widely. At-Tabari, in his own words, makes it a sin loaded on the believer from the bad deeds of others, or a bad deed he commits himself. Qatada calls it sin. Ibn 'Abbas, in the first chain, speaks of an increase in bad deeds, and the Muyassar of a wrong that reaches him through an increase in his bad deeds. On this line, rahaq is the mirror of bakhs: one takes from the good, the other adds to the bad.",
            "bn": "রাহাক নিয়ে তাফসীরকারদের পথ আরও বেশি আলাদা হয়ে যায়। তাবারী নিজের ভাষায় একে বলেন এমন গুনাহ, যা অন্যের মন্দ আমল থেকে মুমিনের উপর চাপানো হয়, অথবা এমন গুনাহ যা সে নিজে করে। কাতাদা একে বলেন গুনাহ। প্রথম সনদে ইবন আব্বাস বলেন গুনাহ বেড়ে যাওয়ার কথা। মুয়াসসার বলে এমন অন্যায়ের কথা, যা গুনাহ বাড়িয়ে দিয়ে তার উপর এসে পড়ে। এই ধারায় রাহাক বাখসের উল্টো পিঠ। একটি ভালো থেকে কেটে নেয়, অন্যটি মন্দের সঙ্গে যোগ করে।"
          },
          {
            "en": "Others read it differently. Ibn Zayd makes rahaq being wronged and given nothing, so both of his glosses fall on the side of reward. Al-Baghawi gives zulm, wrong, and then, as something said, a hateful thing that overtakes him. Ma'arif al-Qur'an renders rahaq as disgrace, the disgrace of excess in punishment in the Hereafter. As-Sa'di gathers three words: no lessening, no transgression, and no harm that reaches him. The glosses stand side by side in the sources, and none of them rules the others out.",
            "bn": "অন্যেরা পড়েন ভিন্নভাবে। ইবন যায়দের কাছে রাহাক মানে অন্যায়ের শিকার হওয়া আর কিছুই না পাওয়া। ফলে তাঁর দুটি ব্যাখ্যাই পড়ে প্রতিদানের দিকে। বাগাভী বলেন যুলম, তারপর 'বলা হয়' বলে আনেন আরেক অর্থ: অপ্রীতিকর কিছু, যা তাকে ঢেকে ফেলে। মাআরিফুল কুরআন রাহাকের অর্থ করে অপমান, আখিরাতে শাস্তি বাড়িয়ে দেওয়ার অপমান। সা'দী তিনটি শব্দ একসঙ্গে আনেন: কমতি নেই, সীমালঙ্ঘন নেই, তাকে স্পর্শ করার মতো কষ্টও নেই। উৎসগুলোতে ব্যাখ্যাগুলো পাশাপাশি দাঁড়িয়ে আছে, কোনোটি অন্যটিকে বাতিল করে না।"
          },
          {
            "en": "Al-Qurtubi defines rahaq as aggression and falling into what is forbidden, and he cites al-A'sha: \"Nothing avails me short of seeing her; can a lover be healed who has not met with rahaq?\" (our translation). He explains wamiq in the line as a lover. The surah has used the word once already. In 72:6, men who sought refuge with men of the jinn were increased in rahaq. Here, whoever believes in his Lord fears none. The commentaries cited here do not join the two verses; the shared word is the surah's own.",
            "bn": "কুরতুবী রাহাকের সংজ্ঞা দেন সীমালঙ্ঘন আর হারামে জড়িয়ে পড়া। এর সাক্ষ্য হিসেবে আনেন আ'শার কবিতা: \"তাকে দেখা ছাড়া কিছুই আমার কাজে আসে না। রাহাকের মুখোমুখি না হয়ে কোনো প্রেমিক কি আরোগ্য পায়?\" (আমাদের অনুবাদ)। কবিতার ওয়ামিক শব্দের অর্থ তিনি বলেন প্রেমিক। এ সূরায় শব্দটি আগেও একবার এসেছে। ৭২:৬ আয়াতে, মানুষের মধ্যে যারা জিনদের কাছে আশ্রয় চাইত, তাদের রাহাক বেড়ে গিয়েছিল। আর এখানে, যে তার রবের উপর ঈমান আনে, তার কোনো রাহাকের ভয় নেই। এখানে উদ্ধৃত তাফসীরগুলো দুই আয়াতকে মেলায় না। শব্দের এই মিল সূরার নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "Yakhafu, or Yakhaf",
          "bn": "ইয়াখাফু, নাকি ইয়াখাফ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two readings of the verb. The common reading is fa-la yakhafu, with the verb in the indicative, understood as fa-innahu la yakhafu: for he does not fear. Al-A'mash, Yahya and Ibrahim read fa-la yakhaf, in the jussive, as the direct answer to the condition, with the fa' treated as having no effect on the verb. Al-Qurtubi notes the difference in grammar and draws no difference of meaning from it, and nothing more is drawn from it here.",
            "bn": "ক্রিয়াটির দুটি কিরাআত কুরতুবী উল্লেখ করেন। সাধারণ কিরাআত ফালা ইয়াখাফু, ক্রিয়া এখানে মারফূ', যার ভেতরের রূপ ফাইন্নাহু লা ইয়াখাফু: কেননা সে ভয় করে না। আ'মাশ, ইয়াহইয়া ও ইবরাহীম পড়েছেন ফালা ইয়াখাফ, মাজযূম অবস্থায়, শর্তের সরাসরি জবাব হিসেবে, আর ফা অক্ষরটিকে ক্রিয়ার উপর প্রভাবহীন ধরে। কুরতুবী ব্যাকরণের এই পার্থক্যটুকু উল্লেখ করেন, অর্থের কোনো পার্থক্য এ থেকে বের করেন না। এখানেও এ থেকে আর কিছু টানা হচ্ছে না।"
          },
          {
            "en": "Ibn Kathir sets beside the verse 20:112: whoever does righteous deeds while a believer will fear neither zulm nor hadm. The same verb, fa-la yakhafu, opens both promises. As-Sa'di closes his comment with the principle beneath the promise: when the believer is kept safe from evil, good comes to him, for faith is a cause that calls in every good and removes every evil. On most of these readings the two fears named in 72:13 are fears of injustice, and the answer to both is the justice of the Lord believed in.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে রাখেন ২০:১১২: যে মুমিন অবস্থায় সৎকর্ম করে, তার না যুলমের ভয় আছে, না হাযমের। দুটি প্রতিশ্রুতিই শুরু হয় একই ক্রিয়া দিয়ে, ফালা ইয়াখাফু। সা'দী তাঁর আলোচনা শেষ করেন প্রতিশ্রুতির পেছনের মূলনীতি দিয়ে: মুমিন যখন মন্দ থেকে নিরাপদ থাকে, ভালো তার কাছে আসে। কেননা ঈমান এমন এক কারণ, যা সব কল্যাণ ডেকে আনে আর সব অকল্যাণ দূর করে। বেশির ভাগ ব্যাখ্যায় ৭২:১৩ আয়াতে নাম নেওয়া দুটি ভয়ই অন্যায়ের ভয়। আর দুটোরই জবাব সেই রবের ইনসাফ, যাঁর উপর ঈমান আনা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken of Themselves, Not Others",
          "bn": "নিজেদের কথা, অন্যের রায় নয়"
        },
        "p": [
          {
            "en": "The verse reports what a group of jinn said about themselves, and in the very next verse the same speakers divide their own kind into those who submitted and those who swerved. It describes what the text describes. It licenses nothing against any living person or community, gives no one a way to sort the people around them into believing and condemned, and offers no basis for claims about the jinn in anyone's life. Its promise is addressed to whoever believes, and the only person it asks to examine is the reader.",
            "bn": "আয়াতটি জানায় জিনদের একটি দল নিজেদের সম্পর্কে কী বলেছিল। ঠিক পরের আয়াতে একই বক্তারা নিজেদের জাতিকে ভাগ করে আত্মসমর্পণকারী আর পথ থেকে সরে যাওয়াদের মধ্যে। আয়াত যা বর্ণনা করে, কেবল সেটুকুই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। চারপাশের মানুষকে মুমিন আর দণ্ডিত, এই দুই ভাগে বাছাই করার কোনো উপায়ও কাউকে দেয় না। কারও জীবনে জিনের প্রভাব নিয়ে দাবি তোলারও কোনো ভিত্তি দেয় না। এর প্রতিশ্রুতি যে ঈমান আনে তার জন্য, আর এটি যাকে নিজের দিকে তাকাতে বলে, সে পাঠক নিজে।"
          },
          {
            "en": "That examination has two parts, as the verse has. The first is the jinn's speed: they heard, and they believed. Many of us hear the guidance often and keep a list of reasons to wait. The second is the fear that sits behind the waiting, the fear of loss. Will the good I do be noticed, will it count, will I be blamed for what others did? The jinn answer from the other side of the account. With the Lord who is believed in, nothing good is docked and no wrong is added.",
            "bn": "সেই আত্মপরীক্ষার দুটি অংশ, আয়াতেরও যেমন দুটি অংশ। প্রথমটি জিনদের তৎপরতা: তারা শুনেছে, আর ঈমান এনেছে। আমাদের অনেকে হিদায়াত বারবার শুনি, তবু অপেক্ষার অজুহাতের একটা তালিকা হাতে রাখি। দ্বিতীয়টি সেই ভয়, যা এই অপেক্ষার পেছনে বসে থাকে: লোকসানের ভয়। আমার ভালো কাজ কেউ দেখবে তো, এর কোনো দাম থাকবে তো, অন্যের দোষ আমার ঘাড়ে চাপবে না তো? জিনেরা জবাব দেয় হিসাবের অন্য দিক থেকে। যে রবের উপর ঈমান আনা হয়, তাঁর কাছে কোনো ভালো কাটা যায় না, কোনো অন্যায় যোগ হয় না।"
          }
        ]
      }
    ]
  },
  "72:15": {
    "sections": [
      {
        "h": {
          "en": "The Other Half of the Pair",
          "bn": "জোড়ার বাকি অর্ধেক"
        },
        "p": [
          {
            "en": "Wa-amma al-qasituna fa-kanu li-jahannama hataba: and as for the qasitun, they were, for Hell, firewood. Five Arabic words close a sentence that began in 72:14, where the speakers said that among them are those who submit and among them the qasitun, and that whoever submitted had sought out the right course. The particle amma, answered by fa, turns to the second group once the first has been dealt with. Al-Muyassar explains the two verses as one unit, and at-Tabari comments on them under a single heading.",
            "bn": "ওয়া আম্মাল কাসিতূনা ফাকানূ লিজাহান্নামা হাতাবা: আর কাসিতূন যারা, তারা ছিল জাহান্নামের জ্বালানি কাঠ। আরবিতে মাত্র পাঁচটি শব্দ, আর এগুলো দিয়ে শেষ হয় সেই বাক্য, যার শুরু ৭২:১৪ আয়াতে। সেখানে বক্তারা বলেছিল, তাদের মধ্যে কেউ আত্মসমর্পণকারী, কেউ কাসিতূন, আর যে আত্মসমর্পণ করেছে সে সঠিক পথ খুঁজে নিয়েছে। আম্মা শব্দটির জবাবে আসে ফা। প্রথম দলের কথা শেষ হলে এই জোড় দিয়েই দ্বিতীয় দলের কথা ধরা হয়। মুয়াসসার দুটি আয়াতকে এক সঙ্গে ব্যাখ্যা করে, আর তাবারীও দুটির আলোচনা করেন একই শিরোনামের নিচে।"
          },
          {
            "en": "At-Tabari opens that heading by saying that Allah is relating the words of the band of jinn, an-nafar min al-jinn. The voice is still theirs, the same voice that in 72:1 and 72:2 heard a wondrous recitation that guides to right conduct, ar-rushd, and believed in it. The earlier parts of their account, the guarded sky and their certainty that they cannot escape Allah, are taken up at 72:8 and 72:12. This verse carries only the last step of the report: what became of those among them who heard and swerved.",
            "bn": "শিরোনামের শুরুতেই তাবারী বলে দেন, আল্লাহ এখানে জিনদের সেই দলের কথা জানাচ্ছেন, আন-নাফার মিনাল জিন্ন। তাই কণ্ঠটা এখনো তাদেরই। এই কণ্ঠই ৭২:১ ও ৭২:২ আয়াতে বলেছিল, তারা এক বিস্ময়কর তিলাওয়াত শুনেছে, যা আর-রুশদ বা সঠিক পথের দিকে নিয়ে যায়, আর তারা তাতে ঈমান এনেছে। তাদের বিবরণের আগের অংশগুলো, পাহারায় ঘেরা আকাশ আর আল্লাহকে এড়াতে না পারার নিশ্চয়তা, ৭২:৮ ও ৭২:১২ আয়াতের আলোচনায় এসেছে। এই আয়াত শুধু শেষ ধাপটুকু বলে: যারা শুনেও সরে গেল, তাদের কী হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Qasata Set Against Aqsata",
          "bn": "কাসাতা বনাম আকসাতা"
        },
        "p": [
          {
            "en": "Qasitun is the plural participle of qasata, and the commentators pause on it because the same root also gives one of the Qur'an's words for justice. Al-Qurtubi sets the two verbs side by side: qasata means he acted unjustly, jara, and aqsata means he acted justly, 'adala. Al-Baghawi gives the same pair with both participles: aqsata, so he is muqsit; qasata, so he is qasit. Ibn Kathir defines the qasit as the one who deviates unjustly from the truth and veers away from it, unlike the muqsit, who is just.",
            "bn": "কাসিতূন শব্দটি কাসাতা ক্রিয়া থেকে আসা কর্তাবাচক বহুবচন। তাফসীরকারেরা এখানে থামেন, কারণ এই একই ধাতু থেকে কুরআনে ন্যায়ের একটি শব্দও এসেছে। কুরতুবী দুটি ক্রিয়া পাশাপাশি রাখেন: কাসাতা মানে সে অন্যায় করল, জারা। আর আকসাতা মানে সে ন্যায় করল, আদালা। বাগাভীও একই জোড়া দেন, সঙ্গে দুটি কর্তাবাচক রূপ: আকসাতা, তাই সে মুকসিত; কাসাতা, তাই সে কাসিত। ইবন কাসীরের সংজ্ঞায় কাসিত সেই ব্যক্তি, যে অন্যায়ভাবে সত্য থেকে বিচ্যুত হয় আর তা থেকে মুখ ঘুরিয়ে নেয়। মুকসিত তার উল্টো, সে ন্যায়পরায়ণ।"
          },
          {
            "en": "At-Tabari reaches the same contrast through Ibn Zayd, who said: al-muqsit is the just one, and al-qasit is the unjust one. Ibn Zayd supported it with a line of poetry in which the speakers boast, qasatna, of having dealt unjustly with kings in the days of Tubba'. He then likened the pair to tarib and mutrib. In his gloss the tarib is the destitute man, and he recited 90:16, a needy one in misery, dha matraba; the mutrib is the rich man. His comparison points to one root whose two forms carry opposite senses.",
            "bn": "তাবারী একই বৈপরীত্যে পৌঁছান ইবন যায়দের কথার মাধ্যমে। ইবন যায়দ বলেছেন, মুকসিত হলো ন্যায়পরায়ণ, আর কাসিত হলো অন্যায়কারী। প্রমাণ হিসেবে তিনি একটি কবিতার চরণ শোনান, যেখানে বক্তারা গর্ব করে বলে, তুব্বার আমলে তারা রাজাদের উপর অন্যায় করেছিল, কাসাতনা। তারপর তিনি জোড়াটাকে তুলনা করেন তারিব আর মুতরিবের সঙ্গে। তাঁর ব্যাখ্যায় তারিব মানে নিঃস্ব মানুষ, আর এর সমর্থনে তিনি পড়েন ৯০:১৬ আয়াত, যেখানে আছে ধুলোয় মলিন মিসকিন, যা মাতরাবা। আর মুতরিব মানে ধনী। তাঁর তুলনাটা দেখায়, একই ধাতুর দুই রূপ উল্টো দুই অর্থ বহন করতে পারে।"
          },
          {
            "en": "The Qur'an uses the other form in praise. In 49:9, after commanding settlement between two quarrelling groups of believers, it says: and act justly, wa-aqsitu; indeed Allah loves those who act justly, al-muqsitin. So the jinn's name for the condemned is built from the same three letters as a name for those whom Allah loves. The letters do not settle which of the two a person becomes. The form of the verb does, and the form names a way of acting, which is something a person does rather than something he is born with.",
            "bn": "অন্য রূপটি কুরআন ব্যবহার করে প্রশংসায়। ৪৯:৯ আয়াতে মুমিনদের বিবদমান দুই দলের মধ্যে মীমাংসার নির্দেশ দেওয়ার পর বলা হয়েছে: আর ন্যায় করো, ওয়া আকসিতূ; নিশ্চয়ই আল্লাহ ন্যায়পরায়ণদের ভালোবাসেন, আল-মুকসিতীন। অর্থাৎ জিনেরা দণ্ডিতদের যে নামে ডাকছে, সেই নাম গড়া হয়েছে সেই তিনটি অক্ষর দিয়েই, যা দিয়ে গড়া আল্লাহর প্রিয়জনদের একটি নাম। কে কোনটা হবে, অক্ষর তা ঠিক করে না। ঠিক করে ক্রিয়ার রূপ। আর সেই রূপ একটা আচরণের নাম, যা মানুষ করে, জন্মসূত্রে পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Away From, or Towards",
          "bn": "সত্য থেকে, নাকি সত্যের দিকে"
        },
        "p": [
          {
            "en": "Al-Qurtubi explains how one root can hold both meanings. The qasit is unjust, he says, because he turns away from the truth, 'adil 'an al-haqq; and the muqsit is just because he turns towards the truth, 'adil ila al-haqq. The same Arabic word, 'adil, sits in both halves of his sentence. Only the small preposition after it changes, 'an for away from and ila for towards. On his account justice and injustice are not two kinds of creature but two directions, and a person is named for the one he faces.",
            "bn": "একই ধাতুতে দুটি অর্থ কীভাবে ধরে, কুরতুবী তা ব্যাখ্যা করেন। তিনি বলেন, কাসিত অন্যায়কারী, কারণ সে সত্য থেকে মুখ ফিরিয়ে নেয়, আদিলুন আনিল হাক্ক। আর মুকসিত ন্যায়পরায়ণ, কারণ সে সত্যের দিকে মুখ ফেরায়, আদিলুন ইলাল হাক্ক। তাঁর বাক্যের দুই অংশেই একই আরবি শব্দ, আদিল। বদলায় শুধু তার পরের ছোট্ট অব্যয়টি: আন মানে থেকে দূরে, ইলা মানে দিকে। তাঁর ব্যাখ্যায় ন্যায় আর অন্যায় দুই জাতের সৃষ্টি নয়, দুটি দিক। মানুষ যেদিকে মুখ করে থাকে, তার নাম হয় সেই দিক অনুযায়ী।"
          },
          {
            "en": "At-Tabari gathers the early glosses with their chains. From Ibn Abbas (RA): the qasitun are those who turn away from the truth. From Mujahid: the wrongdoers, az-zalimun. From Qatada, by two routes: those who deviate unjustly, al-ja'irun. At-Tabari's own wording joins these: those who deviate unjustly from Islam and from the straight course of the way. As-Sa'di says much the same: they deviate unjustly and turn away from the straight path. Al-Muyassar speaks of those who swerved from the road of truth.",
            "bn": "তাবারী সনদসহ প্রথম যুগের ব্যাখ্যাগুলো একত্র করেন। ইবন আব্বাস (রাঃ) থেকে: কাসিতূন তারা, যারা সত্য থেকে মুখ ফিরিয়ে নেয়। মুজাহিদ থেকে: জালিমরা, আয-যালিমূন। কাতাদা থেকে দুটি সূত্রে: যারা অন্যায়ভাবে বিচ্যুত হয়, আল-জাইরূন। তাবারীর নিজের ভাষায় এসব একসঙ্গে মিলেছে: যারা অন্যায়ভাবে ইসলাম থেকে আর পথের সোজা গতিপথ থেকে বিচ্যুত। সা'দীও প্রায় একই কথা বলেন: তারা অন্যায়ভাবে সরে যায়, সিরাতুল মুস্তাকীম থেকে মুখ ঘুরিয়ে নেয়। মুয়াসসার বলে, তারা সত্যের রাস্তা ছেড়ে অন্যদিকে বেঁকে গেছে।"
          },
          {
            "en": "Al-Baghawi narrows the word. He reports Ibn Abbas (RA) as saying that they are those who set up a rival to Allah, and on 72:15 itself he glosses the qasitun simply as those who disbelieved. Al-Qurtubi frames the pair as what followed the hearing: after listening to the Qur'an we differ, some of us submitted and some disbelieved. Read together, the glosses place the root of this injustice in a turning from Allah's truth, and al-Baghawi's report from Ibn Abbas (RA) names its gravest form, setting up an equal to Him.",
            "bn": "বাগাভী শব্দটির পরিধি সরু করে আনেন। তিনি ইবন আব্বাস (রাঃ)-এর কথা বর্ণনা করেন: এরা তারা, যারা আল্লাহর সমকক্ষ দাঁড় করিয়েছে। আর ৭২:১৫ আয়াতেই তিনি কাসিতূনের অর্থ দেন সোজা কথায়: যারা কুফরি করেছে। কুরতুবী জোড়াটাকে দেখেন শোনার পরের ঘটনা হিসেবে: কুরআন শোনার পর আমরা ভাগ হয়ে গেছি, আমাদের কেউ ইসলাম গ্রহণ করেছে, কেউ কুফরি করেছে। সব ব্যাখ্যা মিলিয়ে পড়লে দেখা যায়, এই অন্যায়ের মূল আল্লাহর সত্য থেকে মুখ ফেরানো। আর বাগাভীর বর্ণনায় ইবন আব্বাস (রাঃ) এর সবচেয়ে গুরুতর রূপটির নাম বলে দেন: আল্লাহর সমকক্ষ দাঁড় করানো।"
          }
        ]
      },
      {
        "h": {
          "en": "What Keeps the Fire Burning",
          "bn": "আগুন যা দিয়ে জ্বলে"
        },
        "p": [
          {
            "en": "Hatab is firewood, and every commentator fetched here glosses it with waqud, fuel. Ibn Kathir: fuel with which it is set blazing, tus'aru bihim. At-Tabari, more briefly: it is kindled by them. Al-Qurtubi and al-Muyassar: fuel for Hell. Al-Baghawi adds the time: they were the fuel of the Fire on the Day of Resurrection. The abridged English of Ibn Kathir renders his line as fuel, for they will be used to kindle it. The picture is not of people merely placed in a fire, but of what the fire feeds upon.",
            "bn": "হাতাব মানে জ্বালানি কাঠ। এখানে যত তাফসীর দেখা হয়েছে, সবাই এর অর্থ করেছেন ওয়াকূদ, অর্থাৎ ইন্ধন। ইবন কাসীর বলেন: এমন ইন্ধন, যা দিয়ে আগুনকে দাউদাউ করে জ্বালানো হয়, তুসআরু বিহিম। তাবারী আরও সংক্ষেপে বলেন: তাদের দিয়ে তা জ্বালানো হয়। কুরতুবী আর মুয়াসসারের ভাষায়: জাহান্নামের ইন্ধন। বাগাভী সময়টাও জুড়ে দেন: কিয়ামতের দিন তারা আগুনের ইন্ধন হয়েছিল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা, আগুন জ্বালাতে তাদের ব্যবহার করা হবে। ছবিটা শুধু আগুনে রাখা মানুষের নয়, ছবিটা আগুনের খোরাকের।"
          },
          {
            "en": "The word the commentators reach for, waqud, is the Qur'an's own word elsewhere. In 2:24 and again in 66:6 it describes a Fire whose fuel is people and stones, and in 3:10 it says of those who disbelieve, whose wealth and children will avail them nothing against Allah, that they are the fuel of the Fire. In 72:15 the jinn use the plainer word hataba, firewood, of the qasitun among their own kind. The verse says this much about them and no more, and the commentators fetched here add nothing beyond the gloss.",
            "bn": "তাফসীরকারেরা যে শব্দে ব্যাখ্যা করেন, সেই ওয়াকূদ কুরআনেরই শব্দ। ২:২৪ আয়াতে, আবার ৬৬:৬ আয়াতে, শব্দটি এমন আগুনের বর্ণনা দেয়, যার ইন্ধন মানুষ আর পাথর। আর ৩:১০ আয়াতে কাফিরদের সম্পর্কে বলা হয়েছে, আল্লাহর মোকাবেলায় তাদের ধনসম্পদ আর সন্তানসন্ততি কোনো কাজে আসবে না, তারাই আগুনের ইন্ধন। ৭২:১৫ আয়াতে জিনেরা নিজেদের জাতের কাসিতূনদের সম্পর্কে আরও সাদামাটা শব্দ ব্যবহার করে, হাতাবা, জ্বালানি কাঠ। আয়াত তাদের সম্পর্কে এটুকুই বলে, এর বেশি নয়। আর এখানে দেখা তাফসীরগুলোও শব্দের ব্যাখ্যার বাইরে কিছু যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Past Tense About the Future",
          "bn": "ভবিষ্যতের কথা অতীত কালে"
        },
        "p": [
          {
            "en": "The verb is past: fa-kanu, they were. Al-Qurtubi explains it in a single clause: fa-kanu, that is, in the knowledge of Allah Most High. On his reading the tense records what was already known to Allah, so the hearers are told the end before it arrives. Al-Baghawi, as noted, places the event on the Day of Resurrection. The two notes answer different questions, one why the tense is past and the other when the burning happens, and they sit side by side without contradiction.",
            "bn": "ক্রিয়াটি অতীত কালের: ফাকানূ, তারা ছিল। কুরতুবী এক বাক্যাংশে এর ব্যাখ্যা দেন: ফাকানূ, অর্থাৎ আল্লাহ তাআলার ইলমে। তাঁর ব্যাখ্যায় এই কাল জানিয়ে দেয়, আল্লাহর কাছে ব্যাপারটা আগে থেকেই জানা। তাই শ্রোতারা পরিণতির খবর পেয়ে যায় পরিণতি আসার আগেই। আর বাগাভী, আগেই যেমন বলা হলো, ঘটনাটাকে রাখেন কিয়ামতের দিনে। দুটি ব্যাখ্যা দুই প্রশ্নের জবাব দেয়। একটি বলে কাল কেন অতীত, অন্যটি বলে জ্বলাটা কখন। দুটিতে কোনো বিরোধ নেই, পাশাপাশিই থাকে।"
          },
          {
            "en": "Yet the next verse speaks of their turning. At-Tabari reads 72:16 as: if these qasitun had stood straight on the way of truth, We would have given them abundant water, that is, made their provision wide. Ibn Kathir's first view says: if the qasitun stood straight on the way of Islam, turned towards it and continued on it. His word for turning towards it, 'adalu ilayha, is al-Qurtubi's word for the just. Ibn Kathir records a second view as well, that the way meant is misguidance, which belongs to the study of that verse.",
            "bn": "তবু ঠিক পরের আয়াতেই তাদের ফিরে আসার কথা আছে। তাবারী ৭২:১৬ আয়াত পড়েন এভাবে: এই কাসিতূনরা যদি সত্যের পথে সোজা থাকত, তাহলে আমি তাদের প্রচুর পানি পান করাতাম, অর্থাৎ তাদের রিজিক প্রশস্ত করে দিতাম। ইবন কাসীরের প্রথম মতটি বলে: কাসিতূনরা যদি ইসলামের পথে সোজা থাকত, তার দিকে ফিরে আসত আর তাতে অবিচল থাকত। তার দিকে ফিরে আসার জন্য তিনি যে শব্দ ব্যবহার করেন, আদালূ ইলাইহা, কুরতুবী ঠিক সেই শব্দেই ন্যায়পরায়ণকে চিনিয়েছেন। ইবন কাসীর দ্বিতীয় একটি মতও উল্লেখ করেন, যে পথের কথা বলা হয়েছে তা গোমরাহির পথ। সেই আলোচনা ওই আয়াতেরই বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Recompense With No Wrong",
          "bn": "প্রতিফল, জুলুম নয়"
        },
        "p": [
          {
            "en": "As-Sa'di adds one sentence to the verse: that is a recompense for their deeds, not a wrong done to them by Allah. The qasitun are named for injustice, and he describes their end as the opposite of injustice. Two verses earlier the jinn had said that whoever believes in his Lord fears neither bakhs nor rahaq. Ibn Kathir reports Ibn Abbas (RA), Qatada and others: he need not fear that the reward of his good deeds will be reduced, or that he will be burdened with anything beyond his own sins. He sets beside it 20:112.",
            "bn": "সা'দী আয়াতটির সঙ্গে একটি বাক্য যোগ করেন: এ তাদের আমলের প্রতিফল, আল্লাহ তাদের উপর কোনো জুলুম করেননি। কাসিতূনদের নাম এসেছে অন্যায় থেকে, আর তিনি তাদের পরিণতিকে বর্ণনা করেন অন্যায়ের ঠিক বিপরীত হিসেবে। দুই আয়াত আগে জিনেরা বলেছিল, যে তার রবের উপর ঈমান আনে, সে বাখস বা রাহাক কোনোটিরই ভয় করে না। ইবন কাসীর ইবন আব্বাস (রাঃ), কাতাদা ও অন্যদের কথা বর্ণনা করেন: তার ভয় নেই যে তার নেক আমলের সওয়াব কমিয়ে দেওয়া হবে, কিংবা নিজের গুনাহের বাইরে কোনো বোঝা তার উপর চাপানো হবে। এর পাশে তিনি রাখেন ২০:১১২ আয়াত।"
          },
          {
            "en": "That verse says that whoever does righteous deeds while a believer will fear neither injustice nor deprivation. Ma'arif al-Qur'an gives the same reading of 72:13: no curtailment in the reward of good deeds, and no disgrace through excess in punishment. Placed beside as-Sa'di's sentence, the jinn's account shows one measure on both sides. Nothing is taken from those who submitted, and the qasitun are given only what their deeds earned. Those who would not deal justly with the truth are dealt with justly in the end.",
            "bn": "সেই আয়াত বলে, মুমিন অবস্থায় যে নেক আমল করে, সে কোনো জুলুম বা প্রাপ্য থেকে বঞ্চনার ভয় করবে না। মাআরিফুল কুরআনও ৭২:১৩ আয়াতের একই ব্যাখ্যা দেয়: নেক আমলের সওয়াবে কোনো কমতি হবে না, আর শাস্তি বাড়িয়ে দিয়ে কোনো লাঞ্ছনাও হবে না। সা'দীর বাক্যের পাশে রাখলে জিনদের বিবরণে দুই দিকেই একই মাপকাঠি চোখে পড়ে। যারা আত্মসমর্পণ করেছে, তাদের কিছুই কেড়ে নেওয়া হবে না। আর কাসিতূনরা পাবে কেবল তা-ই, যা তাদের আমল কামাই করেছে। যারা সত্যের সঙ্গে ইনসাফ করেনি, শেষে তাদের সঙ্গেও ইনসাফই করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Aimed for Rashad",
          "bn": "যারা রাশাদের দিকে তাক করল"
        },
        "p": [
          {
            "en": "The verse makes full sense only against the half it answers: fa-man aslama fa-ula'ika taharraw rashada, whoever submitted, those sought out the right course. Al-Qurtubi says they aimed for the way of truth and pursued it, and that the word is that used in taharri al-qibla, seeking out the direction of prayer. At-Tabari: they deliberately pursued and hoped for right guidance in their religion. Ibn Kathir: they sought salvation for themselves. Al-Muyassar: they strove to choose the way of truth, and Allah guided them to it.",
            "bn": "যে অর্ধেকের জবাবে এই আয়াত, তার পাশে না রাখলে এর পুরো অর্থ খোলে না: ফামান আসলামা ফাউলাইকা তাহাররাও রাশাদা, যে আত্মসমর্পণ করেছে, তারাই সঠিক পথ খুঁজে নিয়েছে। কুরতুবী বলেন, তারা সত্যের পথকে লক্ষ্য করেছে আর সেদিকে এগিয়েছে। শব্দটি সেই শব্দ, যা বলা হয় তাহাররিল কিবলায়, অর্থাৎ নামাজের দিক খুঁজে বের করায়। তাবারী বলেন, তারা নিজেদের দ্বীনে জেনেবুঝে সঠিক পথের সন্ধান করেছে আর তার আশা রেখেছে। ইবন কাসীর বলেন, তারা নিজেদের জন্য মুক্তি চেয়েছে। মুয়াসসার বলে, তারা সত্যের পথ বেছে নিতে চেষ্টা করেছে, আর আল্লাহ তাদের সেই পথ দেখিয়েছেন।"
          },
          {
            "en": "As-Sa'di says they reached the path of right guidance that brings them to the Garden and its bliss. Whether believing jinn are rewarded in the Garden is a question readers often bring to these verses. As-Sa'di's gloss assumes an answer, but none of the commentaries fetched for 72:14 and 72:15 argues the point or records a disagreement over it, so this article goes no further than his sentence. What the pair does make plain is that each outcome follows a choice the speakers describe within their own ranks.",
            "bn": "সা'দী বলেন, তারা সঠিক পথের এমন রাস্তায় পৌঁছেছে, যা তাদের নিয়ে যায় জান্নাত আর তার নিয়ামতের দিকে। মুমিন জিনেরা জান্নাতে প্রতিদান পাবে কি না, এ প্রশ্ন অনেক পাঠকই এই আয়াতগুলোর কাছে নিয়ে আসেন। সা'দীর ব্যাখ্যা একটা উত্তর ধরে নিয়েই এগোয়। কিন্তু ৭২:১৪ ও ৭২:১৫ আয়াতের জন্য যত তাফসীর দেখা হয়েছে, তার কোনোটিই বিষয়টি নিয়ে যুক্তি দেয় না, কোনো মতভেদও উল্লেখ করে না। তাই এই লেখা তাঁর বাক্যটুকুর বেশি এগোবে না। জোড়াটি যা স্পষ্ট করে তা হলো, প্রতিটি পরিণতি এমন এক বেছে নেওয়ার পরে আসে, যার কথা বক্তারা নিজেদের দলের ভেতরেই বলছে।"
          },
          {
            "en": "Set the commentators' words next to each other and they share a vocabulary of direction. Taharri is the effort to face the qibla correctly. The muqsit, in al-Qurtubi's sentence, turns towards the truth, and the qasit turns away from it. The first view Ibn Kathir records on 72:16 speaks of the qasitun turning towards the way of Islam. And al-Qurtubi's gloss of 72:14 places the parting after the hearing: having listened to the same Qur'an, the jinn faced different ways.",
            "bn": "তাফসীরকারদের কথাগুলো পাশাপাশি রাখলে দেখা যায়, সবগুলোতেই দিকের ভাষা। তাহাররি মানে কিবলার দিকে ঠিকঠাক মুখ করার চেষ্টা। কুরতুবীর বাক্যে মুকসিত সত্যের দিকে মুখ ফেরায়, আর কাসিত তা থেকে মুখ ফিরিয়ে নেয়। ৭২:১৬ আয়াতে ইবন কাসীর যে প্রথম মতটি উল্লেখ করেন, তাতে আছে কাসিতূনদের ইসলামের পথের দিকে ফিরে আসার কথা। আর ৭২:১৪ আয়াতের ব্যাখ্যায় কুরতুবী ভাগ হওয়াটাকে রাখেন শোনার পরে: একই কুরআন শোনার পর জিনেরা মুখ ফিরিয়েছে ভিন্ন ভিন্ন দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict on a Neighbour",
          "bn": "কোনো প্রতিবেশীর বিচার নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what a band of jinn said about the qasitun among themselves, and the Qur'an gives it as their speech. It describes what the text describes and licenses nothing against any living person or community. It gives no one the right to call a named Muslim, a non-Muslim neighbour or any group firewood for Hell. Nor does it open a door to tales about jinn beyond these verses. None of the commentaries fetched for this verse attaches a hadith to it, and this article cites none.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায়, জিনদের একটি দল নিজেদের মধ্যকার কাসিতূনদের সম্পর্কে কী বলেছিল, আর কুরআন সেটাকে তাদেরই কথা হিসেবে উদ্ধৃত করেছে। আয়াতের ভাষ্য যা বর্ণনা করে, আয়াত শুধু সেটুকুই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। কোনো নির্দিষ্ট মুসলমান, অমুসলিম প্রতিবেশী বা কোনো গোষ্ঠীকে জাহান্নামের জ্বালানি বলার অধিকার এটি কাউকে দেয় না। জিনদের নিয়ে এই আয়াতগুলোর বাইরের কিসসা-কাহিনির দরজাও এটি খোলে না। এই আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, এই লেখাও কোনো হাদীস উদ্ধৃত করছে না।"
          },
          {
            "en": "The reader's use of the verse is turned inward. The qasitun are not a distant class but a direction, and every hearer of the Qur'an stands at the point where the jinn stood, having heard. The question the pair leaves is not who among others is firewood, but which way one faces when a verse corrects a habit, a judgement or a dealing with others. The same letters that name the condemned in 72:15 name, in 49:9, those whom Allah loves. The difference is the turning, and the turning is each person's own.",
            "bn": "পাঠকের কাছে আয়াতটির কাজ ভেতরের দিকে। কাসিতূন কোনো দূরের শ্রেণি নয়, একটা দিক। কুরআন যে-ই শোনে, সে দাঁড়িয়ে আছে জিনদের সেই জায়গায়, শোনার পরের মুহূর্তে। জোড়াটি যে প্রশ্ন রেখে যায় তা এই নয় যে অন্যদের মধ্যে কে জ্বালানি। প্রশ্নটা হলো, কোনো আয়াত যখন আমার কোনো অভ্যাস, কোনো বিচার বা মানুষের সঙ্গে কোনো লেনদেনের ভুল ধরিয়ে দেয়, তখন আমি কোন দিকে মুখ করি। যে অক্ষরগুলো ৭২:১৫ আয়াতে দণ্ডিতদের নাম দেয়, সেগুলোই ৪৯:৯ আয়াতে আল্লাহর প্রিয়জনদের নাম দেয়। তফাত শুধু মুখ ফেরানোয়, আর সেই ফেরানো প্রত্যেকের নিজের।"
          }
        ]
      }
    ]
  },
  "72:17": {
    "sections": [
      {
        "h": {
          "en": "The Reason Behind the Water",
          "bn": "পানি দেওয়ার কারণ"
        },
        "p": [
          {
            "en": "Li-naftinahum fihi: so that We might test them in it. The verse opens in the middle of a sentence. Its first half is 72:16: and had they stood straight on the way, We would have given them abundant water to drink. Al-Qurtubi notes that this is Allah's own speech, part of what was revealed to the Prophet ﷺ, and so no longer the jinn's report. The promise comes in 72:16 and its purpose here, and few listeners would expect this purpose from a promise of rain.",
            "bn": "লিনাফতিনাহুম ফীহি: যেন আমি তা দিয়ে তাদের পরীক্ষা করি। আয়াতটি শুরু হয়েছে বাক্যের মাঝখান থেকে। প্রথম অর্ধেক আছে ৭২:১৬ আয়াতে: তারা যদি পথের উপর সোজা থাকত, আমি তাদের প্রচুর পানি পান করাতাম। কুরতুবী বলেন, এটি আল্লাহর নিজের কথা, নবী ﷺ-এর কাছে যা ওহী করা হয়েছে তারই অংশ। অর্থাৎ জিনদের বর্ণনা আর চলছে না। প্রতিশ্রুতি এল ৭২:১৬ আয়াতে, আর উদ্দেশ্যটা এখানে। বৃষ্টির প্রতিশ্রুতি শুনে কম মানুষই এমন উদ্দেশ্যের কথা ভাবে।"
          },
          {
            "en": "Who would have been tested? At-Tabari takes them to be the qasitun, the swervers of 72:14 and 72:15. Al-Baghawi says the passage has gone back to the disbelievers of Makkah. Al-Muyassar reads the disbelievers of humankind and jinn together, and al-Qurtubi, after speaking of these disbelievers, adds under it is said that all creation is meant. Then the second half of 72:17 leaves every particular group behind: wa man yu'rid, and whoever turns away. The verse begins with some people and ends with anyone.",
            "bn": "কাদের পরীক্ষা করার কথা? তাবারীর মতে তারা সেই কাসিতূন, ৭২:১৪ ও ৭২:১৫ আয়াতে যাদের সত্য থেকে সরে যাওয়ার কথা এসেছে। বাগাভী বলেন, কথা এখানে মক্কার কাফিরদের দিকে ফিরে গেছে। মুয়াসসার মানুষ ও জিন দুই দলের কাফিরদের একসঙ্গে ধরে। কুরতুবী প্রথমে এই কাফিরদের কথাই বলেন, তারপর 'বলা হয়' বলে যোগ করেন যে এখানে গোটা সৃষ্টি উদ্দেশ্য। এরপর ৭২:১৭ আয়াতের দ্বিতীয় অর্ধেক আর কোনো নির্দিষ্ট দলের কথা বলে না: ওয়া মান ইউ'রিদ, আর যে কেউ মুখ ফিরিয়ে নেয়। আয়াতের শুরু কিছু মানুষকে নিয়ে, শেষ যে কাউকে নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Roads Called the Way",
          "bn": "এক শব্দ, দুই পথ"
        },
        "p": [
          {
            "en": "Which way is at-tariqa? The commentators keep two answers. The first is the way of truth: had they kept to it, provision would have been made wide for them, as a test. Ibn Kathir lists for it Ibn 'Abbas (RA), who read standing straight as obedience; Mujahid, who said Islam, and also the way of truth; then Sa'id ibn Jubayr, Sa'id ibn al-Musayyib, 'Ata', as-Suddi, Muhammad ibn Ka'b al-Qurazi, Qatada and ad-Dahhak. Qatada's words are: if they had all believed, We would have made this world wide for them. Al-Muyassar takes the same side.",
            "bn": "আত-তরীকা বলতে কোন পথ? তাফসীরকারেরা দুটি উত্তর রেখে গেছেন। প্রথমটি সত্যের পথ: তারা সে পথে অটল থাকলে তাদের রিযিক প্রশস্ত করা হতো, পরীক্ষা হিসেবে। এ মতে ইবন কাসীর নাম নেন ইবন আব্বাস (রাঃ)-এর, যিনি সোজা থাকার অর্থ করেছেন আনুগত্য। মুজাহিদ বলেছেন ইসলাম, আবার বলেছেন সত্যের পথ। এরপর আছেন সাঈদ ইবন জুবাইর, সাঈদ ইবনুল মুসাইয়িব, আতা, সুদ্দী, মুহাম্মাদ ইবন কা'ব আল-কুরাযী, কাতাদা ও দাহহাক। কাতাদার কথা হলো: তারা সবাই ঈমান আনলে আমি দুনিয়াটা তাদের জন্য প্রশস্ত করে দিতাম। মুয়াসসারও এই দিকে।"
          },
          {
            "en": "The second answer is the way of misguidance. At-Tabari, whose own gloss is the way of truth, reports it from others: had they stayed on misguidance, We would have given them ample provision, to draw them on by it; and he names Abu Mijlaz for it. Al-Baghawi names ar-Rabi' ibn Anas, Zayd ibn Aslam, al-Kalbi and Ibn Kaysan. Ibn Kathir sets 6:44 and 23:55 to 23:56 beside it, and al-Qurtubi says its holders argued from 6:44 and 43:33. How gifts can draw a people on is told in the reflections on 23:55 and 23:56.",
            "bn": "দ্বিতীয় উত্তর গোমরাহির পথ। তাবারীর নিজের ব্যাখ্যা সত্যের পথ, তবে অন্যদের এ মতটিও তিনি আনেন: তারা গোমরাহির উপর থেকে গেলে আমি তাদের রিযিকে প্রাচুর্য দিতাম, যেন তা দিয়ে তাদের ধাপে ধাপে টেনে নিই। এ মতে তিনি আবু মিজলাযের নাম নেন। বাগাভী নাম নেন রাবী ইবন আনাস, যায়দ ইবন আসলাম, কালবী ও ইবন কায়সানের। ইবন কাসীর এর পাশে রাখেন ৬:৪৪ আর ২৩:৫৫ ও ২৩:৫৬। কুরতুবী জানান, এ মতের লোকেরা দলিল দিয়েছেন ৬:৪৪ ও ৪৩:৩৩ থেকে। নিয়ামত দিয়ে কীভাবে কাউকে টেনে নেওয়া হয়, সে আলোচনা আছে ২৩:৫৫ ও ২৩:৫৬ আয়াতের লেখায়।"
          },
          {
            "en": "Both sides have their reasons. Al-Qurtubi finds the first more fitting: the way carries the definite article, so it ought to be the way of guidance, and standing straight happens only with guidance. Ibn Kathir says the second has a point, and that the words to test them in it support it. The early names do not divide neatly either. Zayd ibn Aslam is listed for the second, yet Ibn Kathir has a gloss of his, through Malik, under the first: to test who goes on upon guidance and who turns back to error. No choice is made here.",
            "bn": "দুই পক্ষেরই যুক্তি আছে। কুরতুবীর কাছে প্রথমটি বেশি মানানসই। তরীকা শব্দটি এসেছে নির্দিষ্ট করে, তাই তা হিদায়াতের পথ হওয়াই উচিত। আর হিদায়াত ছাড়া তো সোজা থাকা হয় না। ইবন কাসীর বলেন, দ্বিতীয় মতেরও ভিত্তি আছে, আর 'যেন তা দিয়ে তাদের পরীক্ষা করি' কথাটি তাকে জোর দেয়। আগের যুগের নামগুলোও পরিষ্কার দুই ভাগে পড়ে না। যায়দ ইবন আসলামের নাম দ্বিতীয় মতের তালিকায়, অথচ মালিকের সূত্রে তাঁর এক ব্যাখ্যা ইবন কাসীর এনেছেন প্রথম মতের অধীনে: কে হিদায়াতে টিকে থাকে আর কে গোমরাহিতে ফিরে যায়, তা পরখ করতে। এ লেখায় কোনো একটিকে বেছে নেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Water Standing for Provision",
          "bn": "পানি যেখানে রিযিকের উপমা"
        },
        "p": [
          {
            "en": "Most of the comments read here hear more than water in the water. Al-Qurtubi explains the promise as We would have made this world wide for them, and says abundant water was struck as a likeness for that, since good and provision all come by rain. Al-Baghawi says much the same under 72:16. In at-Tabari, Mujahid and Sa'id ibn Jubayr gloss it as much wealth. Ad-Dahhak also calls it a likeness, and he compares 5:66 and 7:96, where plenty from the sky and the earth is promised for faith and for upholding what Allah sent down.",
            "bn": "এখানে পড়া বেশির ভাগ ব্যাখ্যায় পানি মানে শুধু পানি নয়। কুরতুবী প্রতিশ্রুতিটির অর্থ করেন: আমি তাদের জন্য দুনিয়া প্রশস্ত করে দিতাম। তিনি বলেন, প্রচুর পানি এখানে তারই উপমা। কারণ কল্যাণ আর রিযিক সবই আসে বৃষ্টির মাধ্যমে। বাগাভীও ৭২:১৬ আয়াতে প্রায় একই কথা বলেন। তাবারীর কিতাবে মুজাহিদ ও সাঈদ ইবন জুবাইর এর অর্থ করেছেন অনেক সম্পদ। দাহহাকও একে উপমা বলেন। তিনি মিলিয়ে দেখান ৫:৬৬ ও ৭:৯৬, যেখানে ঈমান আর আল্লাহর নাযিল করা কিতাব কায়েম রাখার জন্য আসমান ও যমীনের প্রাচুর্যের ওয়াদা আছে।"
          },
          {
            "en": "Some reports also place a real dry spell behind the image. Ibn Kathir quotes Muqatil that the words came down about the disbelievers of Quraysh when they were kept from rain for seven years, and al-Baghawi has him place them after those years. Al-Qurtubi mentions the seven years without naming him. None of them gives a chain, so this stands as Muqatil's word and nothing is built on it. A similar report about Makkah is discussed in the reflection on 42:28.",
            "bn": "কিছু বর্ণনায় এই উপমার পেছনে সত্যিকারের খরার কথাও আছে। ইবন কাসীর মুকাতিলের কথা এনেছেন: কুরাইশের কাফিররা যখন সাতটি বছর বৃষ্টি থেকে বঞ্চিত ছিল, তখন তাদের নিয়েই কথাগুলো নাযিল হয়। বাগাভীর বর্ণনায় মুকাতিল বলেন, এটি তাদের থেকে সাত বছর বৃষ্টি তুলে নেওয়ার পরের কথা। কুরতুবী সাত বছরের উল্লেখ করেন, তবে কারও নাম নেন না। কেউই কোনো সনদ দেননি। তাই এটি মুকাতিলের কথা হিসেবেই জানানো হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না। মক্কা নিয়ে এমন আরেকটি বর্ণনার আলোচনা আছে ৪২:২৮ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Plenty Would Show",
          "bn": "প্রাচুর্যে যা ধরা পড়ে"
        },
        "p": [
          {
            "en": "The verb comes from fitna, and the commentators gloss it here with two plain words, ikhtibar and ibtila', trying and testing. At-Tabari and al-Qurtubi carry a saying of 'Umar (RA) on these verses: \"Wherever there is water there is wealth, and wherever there is wealth there is trial\" (our translation). His sentence follows the order of the verses, from water to wealth to trial. Read beside it, the small word fihi, in it, sets the test inside the gift itself and not somewhere after it.",
            "bn": "ক্রিয়াটি এসেছে ফিতনা থেকে। তাফসীরকারেরা এখানে তার অর্থ করেন দুটি সহজ শব্দে: ইখতিবার ও ইবতিলা, যাচাই করা আর পরীক্ষা করা। এ আয়াতগুলো প্রসঙ্গে তাবারী ও কুরতুবী উমর (রাঃ)-এর একটি কথা এনেছেন: \"যেখানে পানি, সেখানে সম্পদ। আর যেখানে সম্পদ, সেখানে পরীক্ষা\" (আমাদের অনুবাদ)। তাঁর কথাটা আয়াতের ক্রম ধরেই এগোয়, পানি থেকে সম্পদ, সম্পদ থেকে পরীক্ষা। এর পাশে রাখলে ছোট শব্দ ফীহি, অর্থাৎ তার মধ্যে, পরীক্ষাকে বসিয়ে দেয় নিয়ামতের ভেতরেই, তার পরে কোথাও নয়।"
          },
          {
            "en": "What would the test bring out? Al-Qurtubi says: how they give thanks for those blessings. Al-Baghawi says the same of what they had been granted, and gives this view from Sa'id ibn al-Musayyib, 'Ata', ad-Dahhak, Qatada, Muqatil and al-Hasan. Al-Muyassar asks the same. As-Sa'di's answer is different: so that the truthful may be told from the liar. Zayd ibn Aslam's was who stays upon guidance. Thanks, truthfulness and staying are three things that ease can bring to light as surely as hardship does.",
            "bn": "এ পরীক্ষায় কী বেরিয়ে আসবে? কুরতুবী বলেন, ওই নিয়ামতগুলোর শোকর তারা কেমন করে। বাগাভীও বলেন, যা তাদের দেওয়া হয়েছে তার শোকর তারা কেমন করে। এ মত তিনি এনেছেন সাঈদ ইবনুল মুসাইয়িব, আতা, দাহহাক, কাতাদা, মুকাতিল ও হাসান থেকে। মুয়াসসারেরও একই প্রশ্ন: আল্লাহর নিয়ামতের শোকর তারা কীভাবে করে। সা'দীর উত্তর আলাদা: যেন সত্যবাদী আর মিথ্যাবাদী আলাদা হয়ে যায়। যায়দ ইবন আসলামের উত্তর ছিল, কে হিদায়াতে টিকে থাকে। শোকর, সততা আর টিকে থাকা, এই তিনটি কষ্টের দিনে যেমন ধরা পড়ে, সচ্ছলতার দিনেও তেমনি।"
          },
          {
            "en": "On the second reading the same words are darker. Al-Baghawi paraphrases them: We would have given them much wealth, as a punishment for them and a drawing on, until they were tempted by it and We punished them. Yet the trial still runs through the thing given. On one reading plenty would come to people on the right way and ask for their thanks; on the other it would come to people who had left it. On neither does the plenty itself settle where a person stands with Allah.",
            "bn": "দ্বিতীয় মতে একই কথা অনেক ভারী হয়ে ওঠে। বাগাভী তার অর্থ করেন: আমি তাদের অনেক সম্পদ দিতাম, তাদের শাস্তি হিসেবে আর ধাপে ধাপে টেনে নিতে, যতক্ষণ না তারা তাতে মজে যায় আর আমি তাদের শাস্তি দিই। তবু পরীক্ষাটা চলে সেই দেওয়া জিনিসের ভেতর দিয়েই। এক মতে প্রাচুর্য আসত সঠিক পথের মানুষের কাছে, আর তাদের কাছে শোকর চাইত। অন্য মতে আসত তাদের কাছে, যারা সে পথ ছেড়ে গেছে। আল্লাহর কাছে কে কোথায় দাঁড়িয়ে আছে, কোনো মতেই শুধু প্রাচুর্য দেখে তার ফয়সালা হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fear Greater Than Poverty",
          "bn": "অভাবের চেয়ে বড় ভয়"
        },
        "p": [
          {
            "en": "After weighing the two readings, al-Qurtubi sets two sayings of the Prophet ﷺ beside the verse. Neither of them mentions it, so they stand here as general teaching. One is in al-Bukhari's Sahih (4015), from 'Amr ibn 'Awf (RA). Abu 'Ubayda had come back from Bahrain with money, and the Ansar, hearing of it, prayed the dawn prayer with the Prophet ﷺ and then came before him. He smiled when he saw them, and said he thought they had heard that Abu 'Ubayda had brought something. They said they had.",
            "bn": "দুই মত মিলিয়ে দেখার পর কুরতুবী আয়াতের পাশে নবী ﷺ-এর দুটি হাদীস রাখেন। কোনোটিতেই এ আয়াতের উল্লেখ নেই, তাই এখানে এগুলো সাধারণ শিক্ষা হিসেবেই আসছে। একটি আছে সহীহ বুখারীতে (৪০১৫), আমর ইবন আওফ (রাঃ) থেকে। আবু উবায়দা (রাঃ) বাহরাইন থেকে অর্থ নিয়ে ফিরেছেন। খবর শুনে আনসাররা নবী ﷺ-এর সঙ্গে ফজরের নামায পড়লেন, তারপর তাঁর সামনে এসে দাঁড়ালেন। তাঁদের দেখে তিনি মুচকি হাসলেন। বললেন, তাঁর মনে হয় আবু উবায়দা কিছু একটা এনেছেন, সে খবর তাঁরা পেয়েছেন। তাঁরা বললেন, হ্যাঁ।"
          },
          {
            "en": "Then he said: \"Be happy, and hope for what will please you. By Allah, I am not afraid that you will be poor, but I fear that worldly wealth will be bestowed upon you as it was bestowed upon those who lived before you. So you will compete amongst yourselves for it, as they competed for it and it will destroy you as it did them.\" He does not scold them for coming, and the good news is not taken back. The fear is for what may follow it, the competing.",
            "bn": "এরপর তিনি বললেন: \"সুসংবাদ নাও, আর যা তোমাদের খুশি করবে তার আশা রাখো। আল্লাহর কসম, তোমাদের অভাব নিয়ে আমার ভয় নেই। আমার ভয়, তোমাদের জন্য দুনিয়া প্রশস্ত করে দেওয়া হবে, যেমন দেওয়া হয়েছিল তোমাদের আগের লোকদের। তখন তোমরা তা নিয়ে পাল্লা দেবে, যেমন তারা দিয়েছিল। আর তা তোমাদের ধ্বংস করবে, যেমন তাদের করেছিল।\" আসার জন্য তিনি তাঁদের বকেননি, সুসংবাদটাও ফিরিয়ে নেননি। ভয়টা তার পরের ধাপ নিয়ে, পাল্লা দেওয়া নিয়ে।"
          },
          {
            "en": "The other is from Abu Sa'id al-Khudri (RA), in Sahih Muslim (1052), with a like report in al-Bukhari (6427). Al-Qurtubi quotes only its opening, that what the Prophet ﷺ feared most for them was the splendour of this world which Allah would bring out for them. In the full report someone asks whether good can bring evil. He answers that good brings only good, and that wealth taken rightly and spent rightly is a fine help, while whoever takes it wrongly is like one who eats and is never filled.",
            "bn": "অন্যটি আবু সাঈদ খুদরী (রাঃ) থেকে, সহীহ মুসলিমে (১০৫২)। এমন বর্ণনা বুখারীতেও আছে (৬৪২৭)। কুরতুবী এনেছেন শুধু শুরুর অংশ: তাঁদের জন্য নবী ﷺ সবচেয়ে বেশি ভয় করতেন দুনিয়ার সেই জৌলুসকে, যা আল্লাহ তাঁদের জন্য বের করে দেবেন। পুরো বর্ণনায় একজন জিজ্ঞেস করেন, ভালো কি মন্দ নিয়ে আসতে পারে? তিনি জবাব দেন, ভালো থেকে ভালোই আসে। হক পথে নেওয়া আর হক জায়গায় খরচ করা সম্পদ চমৎকার সহায়। আর যে তা না-হকভাবে নেয়, সে ওই লোকের মতো, যে খেয়েই চলে অথচ তার পেট ভরে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning From the Reminder",
          "bn": "উপদেশ থেকে মুখ ফেরানো"
        },
        "p": [
          {
            "en": "Wa man yu'rid 'an dhikri rabbihi: and whoever turns away from the remembrance of his Lord. At-Tabari explains dhikr as the reminder his Lord gave him, which is this Qur'an, and turning away as leaving off listening to it and putting it to use. Al-Qurtubi gives the Qur'an too, from Ibn Zayd. As-Sa'di says it is Allah's Book, which the person did not follow or yield to, but was heedless of and distracted from. Al-Muyassar lists what is turned from: obeying his Lord, and hearing the Qur'an, pondering it and acting on it.",
            "bn": "ওয়া মান ইউ'রিদ আন যিকরি রাব্বিহী: আর যে কেউ তার রবের যিকির থেকে মুখ ফিরিয়ে নেয়। তাবারীর ব্যাখ্যায় যিকির হলো সেই উপদেশ, যা তার রব তাকে দিয়েছেন, আর তা এই কুরআন। মুখ ফেরানো মানে তা শোনা আর কাজে লাগানো ছেড়ে দেওয়া। কুরতুবীও ইবন যায়দ থেকে কুরআনের কথাই এনেছেন। সা'দী বলেন, এ হলো আল্লাহর কিতাব, লোকটি যা অনুসরণ করেনি, মেনে নেয়নি, বরং গাফেল থেকে অন্য কিছুতে মেতে ছিল। কী থেকে মুখ ফেরানো, মুয়াসসার তার তালিকা দেয়: রবের আনুগত্য, আর কুরআন শোনা, তা নিয়ে ভাবা ও সে অনুযায়ী আমল করা।"
          },
          {
            "en": "Al-Qurtubi then separates two kinds of turning. If the words concern disbelievers, it is turning from accepting the Qur'an; if they concern believers, it is turning from acting on it. So his entry leaves room for someone who accepts every verse and leaves it undone. He adds a further sense under it is said: he did not give thanks for his Lord's blessings. Taken that way, the two halves of 72:17 meet. Plenty is given to see how people thank, and the one warned is the one who did not.",
            "bn": "কুরতুবী এরপর দুটি মুখ ফেরানোকে আলাদা করেন। কথাটা কাফিরদের নিয়ে হলে এর মানে কুরআন কবুল না করা। আর মুমিনদের নিয়ে হলে এর মানে কুরআন অনুযায়ী আমল না করা। তাঁর এ ব্যাখ্যায় তাই এমন মানুষের কথাও আসে, যে প্রতিটি আয়াত মানে, কিন্তু আমলে আনে না। 'বলা হয়' বলে তিনি আরও একটি অর্থ যোগ করেন: সে তার রবের নিয়ামতের শোকর করেনি। এভাবে ধরলে ৭২:১৭ আয়াতের দুই অর্ধেক এক জায়গায় এসে মেলে। প্রাচুর্য দেওয়া হয় মানুষ কেমন শোকর করে তা দেখতে, আর সতর্ক করা হয় তাকে, যে শোকর করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Uphill, With No Rest",
          "bn": "বিরামহীন চড়াই"
        },
        "p": [
          {
            "en": "The reciters differ between yasluk-hu, He will make him enter, which at-Tabari refers back to the man's Lord, and nasluk-hu, We will make him enter, which he links to We might test them. What he enters is 'adhaban sa'ada. At-Tabari glosses it as a severe, hard punishment. Ibn 'Abbas (RA) calls it a hardship of punishment in which he climbs, and Qatada a punishment with no rest in it. Al-Baghawi adds Muqatil, that there is no joy in it, and al-Hasan, that it only grows more severe.",
            "bn": "এখানে দুটি কিরাআত আছে। একটি ইয়াসলুকহু, তিনি তাকে প্রবেশ করাবেন। তাবারীর মতে এ কথা ফেরে লোকটির রবের দিকে। অন্যটি নাসলুকহু, আমি তাকে প্রবেশ করাব। তাবারী একে মেলান 'যেন আমি তাদের পরীক্ষা করি' কথার সঙ্গে। সে যেখানে প্রবেশ করবে, তা আযাবান সা'আদা। তাবারী এর অর্থ করেন কঠিন, কষ্টকর আযাব। ইবন আব্বাস (রাঃ) বলেন, আযাবের এমন কষ্ট, যাতে সে চড়তে থাকবে। কাতাদা বলেন, এমন আযাব যাতে কোনো বিরাম নেই। বাগাভী যোগ করেন মুকাতিলের কথা, তাতে কোনো আনন্দ নেই, আর হাসানের কথা, তা শুধু আরও কঠিন হতে থাকে।"
          },
          {
            "en": "Everyday Arabic helps with the word. Al-Qurtubi says a matter climbs on a person when it is hard on him, and quotes 'Umar (RA) as saying that nothing was ever as hard on him as the sermon at a marriage. The punishment, he says, is described with climbing because it rises over the one punished and overpowers him until he cannot bear it. Al-Baghawi traces the word to the plain fact that going uphill is hard.",
            "bn": "রোজকার আরবি ব্যবহার থেকে শব্দটা বোঝা সহজ হয়। কুরতুবী বলেন, কোনো বিষয় কারও জন্য কঠিন হলে আরবরা বলে, বিষয়টা তার উপর চড়ে বসেছে। তিনি উমর (রাঃ)-এর কথা আনেন: বিয়ের খুতবার মতো কঠিন তাঁর কাছে আর কিছু ছিল না। তাঁর মতে আযাবকে চড়ার শব্দে বর্ণনা করা হয়েছে, কারণ তা আযাবে পড়া মানুষটির উপর চেপে বসে, তাকে কাবু করে ফেলে, শেষে সে আর সইতে পারে না। বাগাভী শব্দটির মূল খোঁজেন একটা সহজ কথায়: চড়াই বেয়ে ওঠা কষ্টের।"
          },
          {
            "en": "Others hear the name of a place. 'Ikrima relays from Ibn 'Abbas (RA) that it is a mountain in Hell, so his name stands with both explanations, and Ibn Kathir reports from Sa'id ibn Jubayr that it is a well there. Al-Qurtubi also relays accounts of a smooth rock that must be climbed, which al-Kalbi ties to 74:17; that climb has its own reflection there. None of the commentaries read here traces the mountain or the well back to the Prophet ﷺ in its entry on this verse.",
            "bn": "অন্যরা একে একটা জায়গার নাম হিসেবে শোনেন। ইকরিমা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এটি জাহান্নামের একটি পাহাড়। তাই দুই ব্যাখ্যাতেই তাঁর নাম আছে। ইবন কাসীর সাঈদ ইবন জুবাইর থেকে জানান, এটি সেখানকার একটি কূপ। কুরতুবী এমন এক মসৃণ পাথরের বর্ণনাও আনেন, যা বেয়ে উঠতে হবে। কালবী তাকে মেলান ৭৪:১৭ আয়াতের সঙ্গে। সে চড়াইয়ের আলোচনা ওই আয়াতের লেখায় আছে। এখানে পড়া তাফসীরকারদের কেউই এ আয়াতের আলোচনায় পাহাড় বা কূপের কথাকে নবী ﷺ পর্যন্ত পৌঁছাননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain and Drought Convict No One",
          "bn": "বৃষ্টি বা খরা কারও রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse says why Allah would have given that water, and what awaits whoever turns from His reminder. It describes what the text describes and licenses nothing against any living person or community. No living person's wealth may be read from it as a test set for them or a punishment prepared for them, and no people's drought or flood as a sign of their faith. The commentators differed over which way this plenty belonged to; a guess about a neighbour's has far less to stand on.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আল্লাহ সেই পানি কেন দিতেন, আর যে তাঁর উপদেশ থেকে মুখ ফেরায় তার জন্য কী অপেক্ষা করছে, আয়াতটি তা-ই বলে। আয়াত যা বর্ণনা করে তা-ই বর্ণনা করে, জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুর অনুমতি দেয় না। এ আয়াত দেখিয়ে জীবিত কারও সম্পদকে তার পরীক্ষা বা তার জন্য তৈরি শাস্তি বলা যাবে না। কোনো জনপদের খরা বা বন্যাকেও তাদের ঈমানের আলামত বলা যাবে না। এই প্রাচুর্য কোন পথের, তা নিয়েই তাফসীরকারদের মতভেদ আছে। প্রতিবেশীর প্রাচুর্য নিয়ে আন্দাজের ভিত্তি তো আরও অনেক দুর্বল।"
          },
          {
            "en": "What is left is a use turned inward. A comfortable week can be asked the verse's two questions. Did thanks go with the meal, the wage, the rain on the roof? And was the Qur'an heard in that week as closely as in an anxious one, with one thing from it put to use? Both can begin today: thank Allah for one blessing by name, read a few verses slowly, and act on one of them before the week is out.",
            "bn": "বাকি থাকে নিজের দিকে তাকানো। আরামে কাটা একটা সপ্তাহকে আয়াতের দুটি প্রশ্ন করা যায়। খাবার, বেতন, ছাদে পড়া বৃষ্টি, এসবের সঙ্গে কি শোকর ছিল? আর দুশ্চিন্তার সপ্তাহে কুরআন যত মন দিয়ে শুনি, এ সপ্তাহেও কি ততটা শুনেছি, আর তার অন্তত একটা কথা কাজে লাগিয়েছি? দুটোই আজ শুরু করা যায়। একটা নিয়ামতের নাম নিয়ে আল্লাহর শোকর করুন, কয়েকটি আয়াত ধীরে পড়ুন, আর সপ্তাহ শেষ হওয়ার আগে তার একটির উপর আমল করুন।"
          }
        ]
      }
    ]
  },
  "72:18": {
    "sections": [
      {
        "h": {
          "en": "Where the Sentence Attaches",
          "bn": "বাক্যটি কোথায় জোড়া"
        },
        "p": [
          {
            "en": "Wa anna-l-masajida lillahi fa-la tad'u ma'a-llahi ahada: and that the masajid are Allah's, so do not call on anyone along with Allah. Surah al-Jinn opens at 72:1 with qul uhiya ilayya, say: it has been revealed to me that a company of jinn listened. From there a long run of clauses begins with anna, that. At 72:16 and 72:17 the run brings a promise of abundant water and a warning to whoever turns from his Lord's remembrance, and this verse carries it on.",
            "bn": "ওয়া আন্নাল মাসাজিদা লিল্লাহি ফালা তাদঊ মাআল্লাহি আহাদা: আর মাসজিদগুলো আল্লাহরই, কাজেই আল্লাহর সঙ্গে আর কাউকে ডেকো না। সূরা জিন শুরু হয়েছে ৭২:১ আয়াতে কুল উহিয়া ইলাইয়্যা দিয়ে: বলুন, আমার কাছে ওহি এসেছে যে জিনদের একটি দল মন দিয়ে শুনেছে। সেখান থেকে আন্না, অর্থাৎ ‘যে’ দিয়ে শুরু হওয়া বাক্যের লম্বা সারি চলতে থাকে। ৭২:১৬ ও ৭২:১৭ আয়াতে সেই সারিতেই আসে প্রচুর পানির প্রতিশ্রুতি, আর রবের জিকির থেকে যে মুখ ফেরায় তার জন্য সতর্কবাণী। এই আয়াত সেই সারিকেই এগিয়ে নেয়।"
          },
          {
            "en": "At-Tabari reads the verse as part of what the Prophet ﷺ was told to say, and his paraphrase joins it straight to the opening: say, it has been revealed to me that a company of jinn listened, and that the masajid are Allah's, so do not, O people, call on anyone with Allah. Do not associate anything with Him in them, he goes on, but single Him out in tawhid and make your worship sincere to Him. The people of interpretation, he adds, said much the same.",
            "bn": "তাবারীর পাঠে আয়াতটি নবী ﷺ-কে যা বলতে বলা হয়েছিল তারই অংশ। তাঁর ব্যাখ্যা একে সরাসরি সূরার শুরুর সঙ্গে জুড়ে দেয়: বলুন, আমার কাছে ওহি এসেছে যে জিনদের একটি দল শুনেছে, আর এই যে মাসজিদগুলো আল্লাহর, অতএব হে মানুষ, আল্লাহর সঙ্গে কাউকে ডেকো না। তিনি আরও বলেন, সেখানে তাঁর সঙ্গে কিছুকেই শরিক কোরো না। বরং তাওহীদে তাঁকে একক রাখো, ইবাদত খাঁটি করো শুধু তাঁর জন্য। তাবারী জানান, তাফসীরকারেরাও মোটামুটি এ কথাই বলেছেন।"
          },
          {
            "en": "Al-Qurtubi notes that anna here carries a fatha and gives two ways to take it. On the first, it refers back to qul uhiya ilayya, so the sentence belongs to what was revealed. On the second, which he gives from al-Khalil, the sense is: and because the masajid are Allah's, so the command not to call on another follows as a consequence. Which of the surah's earlier anna clauses carry a fatha is a dispute among the readers, taken up in the reflection on 72:3, and it is not reopened here.",
            "bn": "কুরতুবী লক্ষ করেন, এখানে আন্না শব্দে যবর আছে, আর এর দুটি ব্যাখ্যা তিনি দেন। প্রথমটিতে শব্দটি ফিরে যায় কুল উহিয়া ইলাইয়্যার দিকে, তাহলে বাক্যটি ওহির অংশ। দ্বিতীয়টি তিনি আনেন খলীলের নামে: অর্থাৎ, আর যেহেতু মাসজিদগুলো আল্লাহর। তখন অন্য কাউকে না ডাকার আদেশটা আসে তারই ফল হিসেবে। সূরার আগের কোন কোন আন্না-বাক্যে যবর পড়া হবে, তা নিয়ে কারীদের মতভেদ আছে। ৭২:৩ আয়াতের প্রবন্ধে সে আলোচনা হয়েছে, এখানে তা আবার খোলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Houses Built for His Remembrance",
          "bn": "তাঁর জিকিরের জন্য গড়া ঘর"
        },
        "p": [
          {
            "en": "The plainest reading takes al-masajid as buildings. Al-Baghawi glosses the word as the places built for prayer and the remembrance of Allah, and his entry adds that all mosques are meant. At-Tabari closes his entry with Ikrima: the mosques, all of them. Al-Qurtubi defines them as the houses that the followers of the religions build for worship, and Ma'arif al-Qur'an calls this the word's popular sense. After listing every view, al-Qurtubi judges this the most apparent of them, in sha' Allah, and says it is narrated from Ibn Abbas (RA).",
            "bn": "সবচেয়ে সোজা পাঠে আল-মাসাজিদ মানে ভবন। বাগাভী শব্দটির ব্যাখ্যা দেন: নামাজ আর আল্লাহর জিকিরের জন্য তৈরি জায়গা, আর তাঁর আলোচনায় যোগ হয়েছে যে এখানে সব মাসজিদই উদ্দেশ্য। তাবারী তাঁর আলোচনা শেষ করেন ইকরিমার কথায়: সব মাসজিদ। কুরতুবীর সংজ্ঞায় এগুলো সেই ঘর, যা বিভিন্ন ধর্মের অনুসারীরা ইবাদতের জন্য বানায়। মাআরিফুল কুরআন একে বলে শব্দটির প্রচলিত অর্থ। সব মত গুনে শেষে কুরতুবী রায় দেন, ইনশাআল্লাহ এটিই সবচেয়ে স্পষ্ট অর্থ, আর এটি ইবন আব্বাস (রাঃ) থেকে বর্ণিত।"
          },
          {
            "en": "Al-Qurtubi reads lillah as a possessive of honour and dignity, and notes that among all mosques Allah named the Ancient House when He said wa tahhir bayti, and purify My House, in 22:26. A mosque that is Allah's by ownership and honour may still carry a person's or a clan's name for identification, he adds, and he points to the mosque of Banu Zurayq, named in a hadith he cites. The Muyassar draws a duty from the verse: mosques must be kept clear of whatever clouds sincerity to Allah.",
            "bn": "কুরতুবীর মতে লিল্লাহ শব্দের সম্বন্ধটি সম্মান ও মর্যাদার। তিনি দেখান, সব মাসজিদের মধ্যে আল্লাহ নাম ধরে উল্লেখ করেছেন প্রাচীন ঘরটিকে, ২২:২৬ আয়াতে, যেখানে বলেছেন ওয়া তাহহির বাইতি: আমার ঘরকে পবিত্র রাখো। তিনি আরও বলেন, মালিকানা ও মর্যাদায় যে মাসজিদ আল্লাহর, পরিচয়ের সুবিধার জন্য তাকে কোনো ব্যক্তি বা গোত্রের নামেও ডাকা যায়। উদাহরণ হিসেবে তিনি আনেন বনু যুরাইকের মাসজিদ, যার নাম আছে তাঁর উদ্ধৃত এক হাদীসে। মুয়াসসার আয়াত থেকে একটি দায়িত্ব বের করে: খাঁটি নিয়তকে যা ঘোলা করে, মাসজিদকে তা থেকে মুক্ত রাখা জরুরি।"
          },
          {
            "en": "Ibn Kathir carries, from Ibn Abi Hatim, a report from Ibn Abbas that on the day this verse came down there was no mosque on earth except al-Masjid al-Haram and the mosque of Iliya, Bayt al-Maqdis. His own text shows a chain through a man the transmitter named but whose name is not given, and doubt over whether it reached Ibn Abbas through Abu Malik or Abu Salih. It is reported as he carries it, and nothing is built on it.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন: যেদিন এ আয়াত নাযিল হয়, সেদিন পৃথিবীতে মাসজিদুল হারাম আর ঈলিয়ার মাসজিদ, অর্থাৎ বাইতুল মাকদিস ছাড়া আর কোনো মাসজিদ ছিল না। তবে তাঁর নিজের লেখাতেই দেখা যায়, সনদের মাঝখানে এমন এক ব্যক্তি আছেন যার নাম বর্ণনাকারী বলেছিলেন, কিন্তু নামটি উল্লেখ নেই। ইবন আব্বাস (রাঃ) পর্যন্ত বর্ণনাটি আবু মালিক না আবু সালিহের মাধ্যমে পৌঁছেছে, তা নিয়েও বর্ণনাকারী নিশ্চিত নন। তাই ইবন কাসীর যেভাবে এনেছেন সেভাবেই এটি জানানো হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Patch of Earth, or Makkah",
          "bn": "গোটা জমিন, নাকি মক্কা"
        },
        "p": [
          {
            "en": "Al-Baghawi and al-Qurtubi both report al-Hasan widening the word to every place, because the whole earth was made a mosque for the Prophet ﷺ. Al-Qurtubi gives his words: wherever you are, pray, for wherever you pray is a mosque. He supports it with a line from the Sahih: and the earth was made for me a mosque and a means of purification. Al-Bukhari carries that line (335) inside a longer hadith of Jabir ibn Abdullah listing five things given to the Prophet ﷺ and to no one before him.",
            "bn": "বাগাভী ও কুরতুবী দুজনেই জানান, হাসান শব্দটিকে প্রসারিত করেছেন সব জায়গায়, কারণ নবী ﷺ-এর জন্য গোটা পৃথিবীকেই মাসজিদ বানানো হয়েছে। কুরতুবী তাঁর কথাটা উদ্ধৃত করেন: যেখানেই থাকো, নামাজ পড়ো, কারণ যেখানে নামাজ পড়বে সেটাই মাসজিদ। এর সমর্থনে তিনি সহীহ থেকে একটি বাক্য আনেন: আর আমার জন্য জমিনকে মাসজিদ ও পবিত্রতার উপকরণ বানানো হয়েছে। বুখারী (৩৩৫) বাক্যটি এনেছেন জাবির ইবন আবদুল্লাহ (রাঃ)-এর একটি দীর্ঘ হাদীসের ভেতরে। সেখানে এমন পাঁচটি জিনিসের কথা আছে, যা নবী ﷺ-কে দেওয়া হয়েছে এবং তাঁর আগে কাউকে দেওয়া হয়নি।"
          },
          {
            "en": "That hadith does not mention this verse; the link is al-Qurtubi's, made under al-Hasan's reading. Al-Qurtubi then records from Ibn Abbas a far narrower sense: al-masajid here is Makkah, the qibla, given that name because everyone prostrates towards it. So his text gives Ibn Abbas both this view and the reading of buildings. When he reaches the second half, his first comment is that it rebukes the idolaters for calling on others along with Allah in al-Masjid al-Haram.",
            "bn": "হাদীসটিতে এই আয়াতের উল্লেখ নেই। যোগসূত্রটা কুরতুবীর, হাসানের ব্যাখ্যার অধীনে টানা। এরপর কুরতুবী ইবন আব্বাস (রাঃ) থেকে অনেক সংকীর্ণ একটি অর্থ আনেন: এখানে আল-মাসাজিদ মানে মক্কা, যা কিবলা। নামটা এসেছে এ কারণে যে সবাই সেদিকে ফিরে সিজদা করে। ফলে তাঁর লেখায় ইবন আব্বাস (রাঃ)-এর নামে এ মতও আছে, ভবনের মতটিও আছে। আয়াতের দ্বিতীয় অংশে পৌঁছে তাঁর প্রথম মন্তব্য: এটি মুশরিকদের তিরস্কার, যারা মাসজিদুল হারামে আল্লাহর সঙ্গে অন্যদেরও ডাকত।"
          }
        ]
      },
      {
        "h": {
          "en": "Limbs That Touch the Ground",
          "bn": "মাটি ছোঁয়া অঙ্গগুলো"
        },
        "p": [
          {
            "en": "Another reading leaves buildings behind. Al-Baghawi reports from Sa'id ibn Jubayr that al-masajid are the limbs a person prostrates on, seven of them: the forehead, the two hands, the two knees and the two feet. His gloss: these limbs on which prostration falls are created for Allah, so do not prostrate on them to anyone else. Ibn Kathir gives the same view from Sa'id ibn Jubayr in fewer words: it came down about the limbs of prostration, meaning they are Allah's, so do not prostrate with them to another.",
            "bn": "আরেকটি পাঠ ভবনের কথা ছেড়ে দেয়। বাগাভী সাঈদ ইবন জুবাইর থেকে জানান, আল-মাসাজিদ হলো সেই অঙ্গগুলো যার উপর মানুষ সিজদা করে। সেগুলো সাতটি: কপাল, দুই হাত, দুই হাঁটু আর দুই পা। তাঁর ব্যাখ্যা: যে অঙ্গগুলোর উপর সিজদা পড়ে, সেগুলো আল্লাহরই সৃষ্টি, তাই সেগুলো দিয়ে অন্য কাউকে সিজদা কোরো না। ইবন কাসীরও সাঈদ ইবন জুবাইর থেকে একই মত আনেন আরও সংক্ষেপে: আয়াতটি নাযিল হয়েছে সিজদার অঙ্গগুলো নিয়ে। অর্থাৎ সেগুলো আল্লাহর, অন্য কারও জন্য সেগুলো দিয়ে সিজদা নয়।"
          },
          {
            "en": "Al-Qurtubi gives the reading to other names, Sa'id ibn al-Musayyib and Talq ibn Habib, who list the feet, the knees, the hands and the face. Their gloss turns it towards gratitude: Allah blessed you with these limbs, so do not prostrate with them to other than Him and so deny His blessing. He adds Ata: your masajid are your limbs that you were commanded to prostrate on, so do not abase them before anyone but their Creator. The sources differ on whose reading this is, and each is left with the names it gives.",
            "bn": "কুরতুবী পাঠটি অন্য নামে আনেন: সাঈদ ইবনুল মুসাইয়িব ও তালক ইবন হাবীব। তাঁদের তালিকায় আছে পা, হাঁটু, হাত আর মুখমণ্ডল। তাঁদের ব্যাখ্যায় কথাটা কৃতজ্ঞতার দিকে ঘোরে: এই অঙ্গগুলো আল্লাহর দেওয়া নিয়ামত। সেগুলো দিয়ে তিনি ছাড়া আর কাউকে সিজদা করলে তাঁর নিয়ামতকেই অস্বীকার করা হয়। কুরতুবী আতার কথাও যোগ করেন: তোমার মাসাজিদ তোমার সেই অঙ্গগুলো, যার উপর সিজদা করার আদেশ তোমাকে দেওয়া হয়েছে। স্রষ্টা ছাড়া আর কারও সামনে সেগুলোকে হীন কোরো না। মতটি কার, তা নিয়ে উৎসগুলো একমত নয়। প্রত্যেকটি যে নাম দেয়, তা সেভাবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Bones, in al-Bukhari",
          "bn": "বুখারীতে সাতটি হাড়"
        },
        "p": [
          {
            "en": "Ibn Kathir says that with this reading the commentators mention the sahih hadith narrated by Abdullah ibn Tawus, from his father, from Ibn Abbas (RA). Al-Baghawi quotes it with his own chain through Wuhayb, and al-Qurtubi introduces it as in the Sahih. Al-Bukhari's wording (812), by the same route of Wuhayb from Abdullah ibn Tawus, reads in full: the Prophet ﷺ said, I have been ordered to prostrate on seven bones, i.e. on the forehead along with the tip of the nose, and the Prophet ﷺ pointed towards his nose, both hands, both knees and the toes of both feet, and not to gather the clothes or the hair.",
            "bn": "ইবন কাসীর বলেন, এই পাঠের সঙ্গে তাফসীরকারেরা আবদুল্লাহ ইবন তাউস থেকে, তিনি তাঁর পিতা থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণিত সহীহ হাদীসটি উল্লেখ করেন। বাগাভী এটি এনেছেন উহাইবের মাধ্যমে নিজের সনদে, আর কুরতুবী বলেন, এটি সহীহতে আছে। একই পথে, উহাইব থেকে আবদুল্লাহ ইবন তাউসের সূত্রে, বুখারীর (৮১২) পুরো ভাষ্য এই: নবী ﷺ বলেছেন, আমাকে সাতটি হাড়ের উপর সিজদা করার আদেশ দেওয়া হয়েছে: কপাল, নাকের ডগাসহ, এবং নবী ﷺ হাত দিয়ে নিজের নাকের দিকে ইশারা করলেন, দুই হাত, দুই হাঁটু ও দুই পায়ের আঙুলের মাথা। আর কাপড় বা চুল গুটিয়ে না রাখার আদেশও।"
          },
          {
            "en": "Al-Bukhari placed it in his Sahih, and Ibn Kathir calls it sahih; no grading beyond that is claimed here. It is a hadith about how to prostrate, and its own wording does not mention this verse. The link belongs to the commentators, made under the reading of the limbs. What it adds to that reading is a count and a picture: seven points of the body pressed to the ground, the forehead with the nose, the hands, the knees and the toes, and on that reading every one of them is named in the verse as Allah's.",
            "bn": "বুখারী হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন, আর ইবন কাসীর একে সহীহ বলেছেন। এর বাইরে কোনো মান এখানে দাবি করা হচ্ছে না। হাদীসটি সিজদার পদ্ধতি নিয়ে, এর নিজের ভাষায় এই আয়াতের উল্লেখ নেই। যোগসূত্রটা তাফসীরকারদের, অঙ্গের পাঠের অধীনে টানা। সেই পাঠে হাদীসটি যোগ করে একটি সংখ্যা আর একটি ছবি: শরীরের সাতটি জায়গা মাটিতে লাগানো, নাকসহ কপাল, দুই হাত, দুই হাঁটু আর পায়ের আঙুল। ওই পাঠ অনুযায়ী এর প্রতিটিকেই আয়াত আল্লাহর বলে ঘোষণা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Prostration Itself as Masjid",
          "bn": "সিজদাই যখন মাসজিদ"
        },
        "p": [
          {
            "en": "The grammar follows the meaning. Al-Baghawi and al-Qurtubi both say that if al-masajid are places, the singular is masjid with a kasra on the jim, and if they are limbs, it is masjad with a fatha; al-Qurtubi adds that al-Farra reports the fatha for the place as well. He then records a further view: the word is the plural of masjad in the sense of sujud, prostration, just as the Arabs say sajadtu sujudan wa masjadan. He gives a parallel: daraba fi-l-ard, to travel in search of provision, has both darban and madraban.",
            "bn": "অর্থ বদলালে ব্যাকরণও বদলায়। বাগাভী ও কুরতুবী দুজনেই বলেন, আল-মাসাজিদ যদি জায়গা হয়, তবে একবচন মাসজিদ, জীমে যের দিয়ে। আর যদি অঙ্গ হয়, তবে মাসজাদ, জীমে যবর দিয়ে। কুরতুবী যোগ করেন, ফাররা জায়গার অর্থেও যবরের পাঠ বর্ণনা করেছেন। তারপর তিনি আরেকটি মত আনেন: শব্দটি মাসজাদের বহুবচন, যার অর্থ সুজূদ বা সিজদা, যেমন বলা হয় সাজাদতু সুজূদান ওয়া মাসজাদান। তুলনা হিসেবে তিনি দেখান দারাবা ফিল আরদ, রিযিকের খোঁজে সফর করা। এর ক্রিয়াবিশেষ্য দারবান ও মাদরাবান দুই-ই হয়।"
          },
          {
            "en": "On that footing al-Qurtubi records that al-masajid are the prayers, because prostration is for Allah, and he gives this too to al-Hasan. Ma'arif al-Qur'an reaches the same place by the masdar mimi: masjad as prostration, so that the verse reserves worship for Allah, prostration to anyone else is not permitted, and calling on another for help is as though prostrating to him. So the sources hold five answers: buildings, the whole earth, Makkah, the limbs and the prayers. Al-Qurtubi names the one he prefers; the others list them, and so does this article.",
            "bn": "এই ভিত্তিতে কুরতুবী একটি মত উল্লেখ করেন: আল-মাসাজিদ মানে নামাজ, কারণ সিজদা আল্লাহরই জন্য। এ মতও তিনি হাসানের নামে আনেন। মাআরিফুল কুরআন একই জায়গায় পৌঁছায় মাসদার মীমী ধরে: মাসজাদ মানে সিজদা। তখন আয়াতের অর্থ, ইবাদত শুধু আল্লাহর জন্য, আর কাউকে সিজদা জায়েজ নয়। অন্য কাউকে সাহায্যের জন্য ডাকা যেন তাকেই সিজদা করা। তাহলে উৎসগুলোতে পাঁচটি উত্তর মেলে: ভবন, গোটা পৃথিবী, মক্কা, অঙ্গ আর নামাজ। কুরতুবী এর মধ্যে নিজের পছন্দের মতটি জানিয়ে দেন। বাকিরা শুধু তালিকা দেন, এই প্রবন্ধও তাই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatada, Then the Jinn's Question",
          "bn": "কাতাদা, তারপর জিনদের প্রশ্ন"
        },
        "p": [
          {
            "en": "At-Tabari, Ibn Kathir and al-Baghawi carry from Qatada that the Jews and Christians, when they entered their churches and synagogues, associated others with Allah, so Allah commanded His Prophet to single Him out alone. In at-Tabari's second chain the command is to make the call sincere to Him on entering the mosque; al-Baghawi has it addressed to the believers. Al-Qurtubi gives the same words to Mujahid. That report describes a practice as Qatada knew it; it licenses nothing against any living person or community.",
            "bn": "তাবারী, ইবন কাসীর ও বাগাভী কাতাদা থেকে আনেন: ইহুদি ও খ্রিস্টানরা যখন তাদের গির্জা ও উপাসনালয়ে ঢুকত, আল্লাহর সঙ্গে শরিক করত। তাই আল্লাহ তাঁর নবীকে আদেশ দিলেন তাঁকেই একক বলে মানতে। তাবারীর দ্বিতীয় সনদে আদেশটি হলো, মাসজিদে ঢোকার সময় ডাককে শুধু তাঁর জন্য খাঁটি রাখা। বাগাভীর বর্ণনায় আদেশটি মুমিনদের প্রতি। কুরতুবী একই কথা আনেন মুজাহিদের নামে। বর্ণনাটি কাতাদার জানা একটি প্রথার বিবরণ মাত্র। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "The second report comes from Sa'id ibn Jubayr, in at-Tabari, Ibn Kathir, al-Baghawi and al-Qurtubi: the jinn said to the Prophet ﷺ, how can we come to the mosque and attend the prayer with you while we are far from you? Then the verse came down. Ibn Kathir adds a version from al-A'mash, in which the jinn ask leave to attend the prayers in his mosque. Both reach us as the commentators' reports, and neither is checked here against a separate book of asbab.",
            "bn": "দ্বিতীয় বর্ণনাটি সাঈদ ইবন জুবাইরের, তাবারী, ইবন কাসীর, বাগাভী ও কুরতুবী চারজনের কাছেই আছে। জিনেরা নবী ﷺ-কে বলল, আমরা তো আপনার থেকে অনেক দূরে থাকি, তাহলে কীভাবে মাসজিদে আসব, আপনার সঙ্গে নামাজে শরিক হব? তখন আয়াতটি নাযিল হয়। ইবন কাসীর আ'মাশ থেকে আরেকটি রূপ আনেন, যেখানে জিনেরা তাঁর মাসজিদে নামাজে হাজির হওয়ার অনুমতি চায়। দুটিই আমাদের কাছে এসেছে তাফসীরকারদের বর্ণনা হিসেবে। শানে নুযূলের আলাদা কোনো গ্রন্থের সঙ্গে এখানে মিলিয়ে দেখা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship and Request Alike",
          "bn": "ইবাদতের ডাক, চাওয়ার ডাক"
        },
        "p": [
          {
            "en": "As-Sa'di reads fa-la tad'u at full width: no call of worship and no call of asking. The mosques, he says, are the greatest places of worship, built on sincerity to Allah, submission to His greatness and humility before His might. Ibn Kathir opens the same way: Allah commands His servants to single Him out in worship, that no one be called on with Him and no partner be set beside Him. The Muyassar asks for both kinds together, du'a and worship made sincere to Him inside the mosques.",
            "bn": "সা'দী ফালা তাদঊ-কে পুরো বিস্তারে পড়েন: ইবাদতের ডাকও নয়, চাওয়ার ডাকও নয়। তাঁর কথায়, মাসজিদ হলো ইবাদতের সবচেয়ে বড় জায়গা। এর ভিত্তি আল্লাহর প্রতি ইখলাস, তাঁর মহত্ত্বের সামনে বিনয় আর তাঁর ক্ষমতার সামনে নত হওয়া। ইবন কাসীরও শুরু করেন একইভাবে: আল্লাহ তাঁর বান্দাদের আদেশ দিচ্ছেন ইবাদতে তাঁকে একক রাখতে, তাঁর সঙ্গে কাউকে না ডাকতে, কাউকে শরিক না করতে। মুয়াসসার দুটোই একসঙ্গে চায়: মাসজিদের ভেতরে দুআ ও ইবাদত দুটোই তাঁর জন্য খাঁটি হোক।"
          },
          {
            "en": "Al-Qurtubi records a further sense under it is said: devote the mosques to Allah's remembrance, and do not make them a place of mockery, trade, idle sitting or a shortcut, nor give anything other than Allah a share in them. Yet he also lists what the mosque can hold: wealth divided among people, charity set out for the poor, a debtor detained, sleep, a sick person housed, and poetry free of falsehood. Devotion to Allah, in his account, does not empty the mosque of ordinary life.",
            "bn": "কুরতুবী 'বলা হয়' বলে আরেকটি অর্থ আনেন: মাসজিদকে আল্লাহর জিকিরের জন্য আলাদা রাখো। একে ঠাট্টার জায়গা, ব্যবসার বাজার, আড্ডার আসর বা চলাচলের রাস্তা বানিয়ো না, আর সেখানে আল্লাহ ছাড়া কাউকে অংশ দিয়ো না। আবার তিনিই তালিকা দেন, মাসজিদে কী কী চলে: মানুষের মধ্যে সম্পদ ভাগ করা, গরিবদের জন্য সদকা রেখে দেওয়া, দেনাদারকে আটকে রাখা, ঘুমানো, অসুস্থকে থাকতে দেওয়া, আর বাতিলমুক্ত কবিতা আবৃত্তি। তাঁর বিবরণে আল্লাহর জন্য নিবেদিত হওয়া মানে মাসজিদকে স্বাভাবিক জীবন থেকে খালি করা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "I Call Only on My Lord",
          "bn": "আমি শুধু আমার রবকেই ডাকি"
        },
        "p": [
          {
            "en": "On 72:19, where they almost crowded around the servant of Allah as he stood calling on Him, Ibn Kathir gives three views: jinn pressing close to hear, jinn describing it to their people, or humans and jinn massing against the message. He calls the third most apparent, the view Ibn Jarir preferred, because 72:20 follows: say, I call only on my Lord and associate no one with Him, which he glosses as I worship Him alone and put my trust in Him.",
            "bn": "৭২:১৯ আয়াতে বলা হয়েছে, আল্লাহর বান্দা যখন তাঁকে ডাকতে দাঁড়ালেন, তারা প্রায় তাঁর উপর ভিড় করে ফেলল। ইবন কাসীর এখানে তিনটি মত আনেন: জিনেরা শোনার আগ্রহে কাছে ঘেঁষেছিল, জিনেরা নিজেদের লোকদের কাছে ঘটনাটা বর্ণনা করছিল, অথবা মানুষ ও জিন মিলে বার্তাটির বিরুদ্ধে জোট বেঁধেছিল। তৃতীয়টিকে তিনি সবচেয়ে স্পষ্ট বলেন, ইবন জারীরও এটিই পছন্দ করেছেন। কারণ এর পরেই ৭২:২০: বলুন, আমি শুধু আমার রবকেই ডাকি, তাঁর সঙ্গে কাউকে শরিক করি না। ইবন কাসীরের ব্যাখ্যায়: আমি কেবল তাঁরই ইবাদত করি, তাঁরই উপর ভরসা রাখি।"
          },
          {
            "en": "The neighbours already ship: 72:8 tells of a sky found guarded, 72:12 of a certainty that no one escapes Allah on earth, and 72:26 of an unseen that belongs to Him alone. 17:110 says that whether He is called Allah or ar-Rahman, the beautiful names are His. Beside them, this verse settles where every call goes. Whatever the masajid are, the building, the ground, or the forehead on it, the asking that rises from them has a single address.",
            "bn": "পাশের আয়াতগুলোর প্রবন্ধ আগেই প্রকাশিত। ৭২:৮ বলে সুরক্ষিত আকাশের কথা, ৭২:১২ সেই নিশ্চিত জ্ঞানের কথা যে পৃথিবীতে কেউ আল্লাহকে এড়াতে পারে না, আর ৭২:২৬ সেই গায়েবের কথা যা শুধু তাঁরই। ১৭:১১০ বলে, তাঁকে আল্লাহ বলে ডাকো বা রহমান বলে, সুন্দর নামগুলো সবই তাঁর। এদের পাশে রেখে পড়লে এই আয়াত ঠিক করে দেয়, প্রতিটি ডাক কোথায় যাবে। মাসাজিদ যা-ই হোক, ভবন, জমিন, বা জমিনে রাখা কপাল, সেখান থেকে ওঠা প্রতিটি চাওয়ার ঠিকানা একটিই।"
          }
        ]
      }
    ]
  },
  "72:19": {
    "sections": [
      {
        "h": {
          "en": "Who Is Telling This?",
          "bn": "কথাটা কে বলছে?"
        },
        "p": [
          {
            "en": "Wa-annahu lamma qama 'abdu llahi yad'uhu kadu yakununa 'alayhi libada: and that when the servant of Allah stood calling on Him, they almost became a dense mass upon him. The verse comes straight after 72:18, the masajid belong to Allah, and the next verse turns to the command say. Al-Qurtubi and al-Baghawi both identify the servant of Allah here as Muhammad ﷺ, and both place the moment when he was praying at Batn Nakhla and reciting the Qur'an; al-Qurtubi refers back to the account at the start of the surah.",
            "bn": "ওয়া আন্নাহু লাম্মা কামা আবদুল্লাহি ইয়াদঊহু কাদূ ইয়াকূনূনা আলাইহি লিবাদা: আর এই যে, আল্লাহর বান্দা যখন তাঁকে ডাকতে দাঁড়াল, তারা প্রায় তার উপর জমাট ভিড় হয়ে গেল। আয়াতটি এসেছে ৭২:১৮-এর ঠিক পরে, যেখানে বলা হয়েছে মাসজিদগুলো আল্লাহর। পরের আয়াতেই আসে 'বলুন' আদেশ। কুরতুবী ও বাগাভী দুজনেই বলেন, এখানে আল্লাহর বান্দা মানে মুহাম্মাদ ﷺ। সময়টাও দুজনে একই দেন: তিনি তখন বাতনে নাখলায় নামাজ পড়ছিলেন, কুরআন তিলাওয়াত করছিলেন। কুরতুবী এ জন্য সূরার শুরুর বর্ণনার দিকে ফিরে যেতে বলেন।"
          },
          {
            "en": "Who is speaking depends partly on how the first word is voiced. Al-Baghawi reports that Nafi' and Abu Bakr read wa-innahu, with kasra, and the rest wa-annahu, with fatha. Al-Qurtubi allows both: with fatha the sense is that Allah revealed to him that, and with kasra the sentence is a fresh start. The particle's wider story through the surah is told at 72:3. Here the harder question is the pronoun in kadu, they almost. The verse names no one, and the commentators give three answers, which the sections below take in turn.",
            "bn": "কে বলছে, তা কিছুটা নির্ভর করে প্রথম শব্দের হরকতের উপর। বাগাভী জানান, নাফে' ও আবু বকর যের দিয়ে ওয়া ইন্নাহু পড়েন, বাকিরা যবর দিয়ে ওয়া আন্নাহু। কুরতুবী দুটোকেই বৈধ বলেন। যবর হলে অর্থ দাঁড়ায়, আল্লাহ তাঁর কাছে ওহি পাঠালেন যে। যের হলে বাক্যটি নতুন করে শুরু। গোটা সূরাজুড়ে এই অব্যয়ের আলোচনা আছে ৭২:৩ আয়াতে। এখানে কঠিন প্রশ্নটা অন্য জায়গায়: কাদূ, 'তারা প্রায়', এই 'তারা' কারা? আয়াত কারও নাম নেয় না। তাফসীরকারেরা তিনটি উত্তর দেন, পরের অংশগুলোতে একে একে সেগুলো আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Only as Servant",
          "bn": "শুধু বান্দা নামে"
        },
        "p": [
          {
            "en": "The verse does not say the Prophet or the Messenger here. It says 'abd Allah, the servant of Allah, and it says it at the moment he stands to call on his Lord. At-Tabari glosses the phrase as Muhammad, the Messenger of Allah ﷺ, and the Muyassar simply writes Muhammad ﷺ, so no commentator doubts who is meant. What the wording chooses is the title: a name every worshipper can share with him, given to him in the act of worship.",
            "bn": "আয়াত এখানে 'নবী' বা 'রাসূল' বলে না। বলে আবদুল্লাহ, আল্লাহর বান্দা। আর বলে ঠিক সেই মুহূর্তে, যখন তিনি নিজের রবকে ডাকতে দাঁড়িয়েছেন। তাবারী শব্দটির ব্যাখ্যা দেন মুহাম্মাদ রাসূলুল্লাহ ﷺ বলে, মুয়াসসার সোজা লেখে মুহাম্মাদ ﷺ। কাকে বোঝানো হয়েছে, তা নিয়ে তাই কোনো তাফসীরকারের সংশয় নেই। শব্দচয়নে যা চোখে পড়ে তা হলো উপাধিটা। এ এমন এক নাম, যা প্রত্যেক ইবাদতকারী তাঁর সঙ্গে ভাগ করে নিতে পারে, আর তাঁকে তা দেওয়া হয়েছে ইবাদতরত অবস্থায়।"
          },
          {
            "en": "Yad'uhu, calling on Him, is read in several ways. At-Tabari: calling on Allah, saying there is no god but Allah. Al-Qurtubi: worshipping Him. Al-Baghawi: worshipping Him and reciting the Qur'an. As-Sa'di gathers three: asking Him, worshipping Him and reciting the Qur'an. Al-Qurtubi also relays from Ibn Jurayj another direction: he stood up to them, calling them to Allah Most High. On the first glosses the crowd is drawn by worship; on Ibn Jurayj's, by preaching. Al-Hasan, in at-Tabari, joins the two: saying there is no god but Allah and calling people to their Lord.",
            "bn": "ইয়াদঊহু, 'তাঁকে ডাকছে', এর পাঠ কয়েক রকম। তাবারীর মতে, আল্লাহকে ডাকছেন, বলছেন লা ইলাহা ইল্লাল্লাহ। কুরতুবীর মতে, তাঁর ইবাদত করছেন। বাগাভীর মতে, তাঁর ইবাদত করছেন আর কুরআন পড়ছেন। সা'দী তিনটিকে এক করেন: তাঁর কাছে চাইছেন, তাঁর ইবাদত করছেন, কুরআন পড়ছেন। কুরতুবী ইবন জুরাইজ থেকে আরেক দিক আনেন: তিনি তাদের সামনে দাঁড়ালেন আল্লাহর দিকে দাওয়াত দিতে। প্রথম ব্যাখ্যাগুলোয় ভিড় টানে ইবাদত, ইবন জুরাইজের ব্যাখ্যায় দাওয়াত। তাবারীতে হাসান দুটিকে মিলিয়ে দেন: তিনি লা ইলাহা ইল্লাল্লাহ বলছিলেন আর মানুষকে তাদের রবের দিকে ডাকছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Libad: Packed in Layers",
          "bn": "লিবাদ: স্তরে স্তরে ঠাসা"
        },
        "p": [
          {
            "en": "Libad is a plural. At-Tabari explains it as groups one on top of another, its singular libda, and says the Arabs call a great swarm of locusts that has climbed upon itself lubda. Al-Baghawi gives the root sense the same way: felt spread on the floor is called libd for its packed layers, and hair talabbada when it mats together. The short glosses at-Tabari gathers keep to this picture. Sa'id b. Jubayr: they piled up upon him, and in another chain, one upon another. Mujahid and Ibn Zayd: all together. Ibn 'Abbas, by yet another chain in at-Tabari: a'wanan, helpers.",
            "bn": "লিবাদ বহুবচন। তাবারী এর ব্যাখ্যা দেন: একের উপর আরেক দল, একবচনে লিবদা। তিনি বলেন, পঙ্গপালের বিশাল ঝাঁক যখন একটার উপর আরেকটা চড়ে বসে, আরবরা তাকে বলে লুবদা। বাগাভী মূল অর্থ দেন একইভাবে। মেঝেতে বিছানো পশমি গালিচাকে লিবদ বলা হয় তার ঠাসা স্তরের জন্য, আর চুল জট পাকিয়ে গেলে বলা হয় তালাব্বাদা। তাবারীর সংগ্রহ করা ছোট ছোট ব্যাখ্যাও এই ছবিতেই থাকে। সাঈদ ইবন জুবাইর বলেন, তারা তাঁর উপর গাদাগাদি করে চাপল, অন্য সনদে, একে অন্যের উপর। মুজাহিদ ও ইবন যায়দ বলেন, সবাই একসঙ্গে। তাবারীর আরেক সনদে ইবন আব্বাস (রাঃ) বলেন, আ'ওয়ানা, সাহায্যকারী।"
          },
          {
            "en": "The readers differ over the vowels. Libad, with kasra on the lam, is the reading of the many, al-Qurtubi says, and at-Tabari calls it the reading of the readers of the great cities. Lubad, with damma, al-Baghawi gives to Hisham from Ibn 'Amir; al-Qurtubi gives it to Mujahid, Ibn Muhaysin and Hisham; at-Tabari names only Ibn Muhaysin among the readers. Al-Qurtubi also lists lubud and lubbad from other readers. At-Tabari holds that libad and lubad mean the same, and says the reading of the cities is dearer to him.",
            "bn": "কারীরা হরকত নিয়ে ভিন্ন পড়েন। কুরতুবী বলেন, লাম-এ যের দিয়ে লিবাদ সাধারণ কারীদের পাঠ। তাবারী একে বলেন বড় বড় শহরের কারীদের পাঠ। পেশ দিয়ে লুবাদ পাঠটি বাগাভী দেন ইবন আমির থেকে হিশামের নামে। কুরতুবী দেন মুজাহিদ, ইবন মুহাইসিন ও হিশামের নামে। তাবারী কারীদের মধ্যে কেবল ইবন মুহাইসিনের নাম নেন। কুরতুবী অন্য কারীদের থেকে লুবুদ ও লুব্বাদ পাঠও উল্লেখ করেন। তাবারীর মতে লিবাদ ও লুবাদের অর্থ এক, তবে শহরের কারীদের পাঠই তাঁর কাছে বেশি প্রিয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Jinn Pressing Close to Listen",
          "bn": "শুনতে কাছে ঘেঁষে আসা জিন"
        },
        "p": [
          {
            "en": "The first answer makes the crowd the jinn. At-Tabari and Ibn Kathir relate from Ibn 'Abbas (RA), by the route Ibn Kathir names as al-'Awfi's, that when they heard the Prophet ﷺ reciting the Qur'an they drew near to him, and in Ibn Kathir's wording almost mounted him out of eagerness. He did not know of them until the messenger came to him and began to make him recite: say, it has been revealed to me that a group of jinn listened. Ibn Kathir adds that this view is narrated from az-Zubayr b. al-'Awwam (RA).",
            "bn": "প্রথম উত্তরে ভিড়টা জিনদের। তাবারী ও ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে বর্ণনা আনেন, যার সূত্রকে ইবন কাসীর বলেন আওফীর সূত্র। জিনেরা যখন নবী ﷺ-কে কুরআন তিলাওয়াত করতে শুনল, তাঁর কাছে ঘেঁষে এল। ইবন কাসীরের ভাষায়, আগ্রহের আতিশয্যে প্রায় তাঁর উপর চড়ে বসছিল। তিনি তাদের কথা জানতেন না। পরে বার্তাবাহক এসে তাঁকে পড়াতে শুরু করলেন: বলুন, আমার কাছে ওহি এসেছে যে জিনদের একটি দল মনোযোগ দিয়ে শুনেছে। ইবন কাসীর যোগ করেন, এই মত যুবাইর ইবনুল আওয়াম (রাঃ) থেকেও বর্ণিত।"
          },
          {
            "en": "Ad-Dahhak, in at-Tabari, puts it in a line: they almost mounted him out of eagerness for the Qur'an they heard from him. Al-Baghawi gives the reading to ad-Dahhak and to 'Atiyya's report from Ibn 'Abbas, and pictures them climbing on one another and jostling. Al-Qurtubi relays az-Zubayr: these are the jinn when they listened to the Qur'an from the Prophet ﷺ, almost climbing on one another and falling, in their eagerness to hear. The Muyassar and as-Sa'di both read the verse this way: jinn heaped one upon another, crowding to hear the Qur'an from him, out of eagerness, as-Sa'di adds, for the guidance he brought.",
            "bn": "তাবারীতে দাহহাক একটা বাক্যেই বলেন: তাঁর কাছে যে কুরআন শুনল, তার প্রতি আগ্রহে তারা প্রায় তাঁর উপর চড়ে বসছিল। বাগাভী এই ব্যাখ্যা দেন দাহহাকের নামে আর ইবন আব্বাস থেকে আতিয়্যার বর্ণনায়। তাঁর ছবিতে তারা একে অন্যের উপর চড়ছে, ঠেলাঠেলি করছে। কুরতুবী যুবাইর থেকে আনেন: এরা সেই জিন, যারা নবী ﷺ-এর কাছ থেকে কুরআন শুনেছিল। শোনার আগ্রহে তারা একে অন্যের উপর চড়ে প্রায় পড়ে যাচ্ছিল। মুয়াসসার ও সা'দী দুজনেই আয়াতটি এভাবে পড়েন: তাঁর কাছ থেকে কুরআন শুনতে জিনেরা একের উপর এক ভিড় করছিল। সা'দী যোগ করেন, তাঁর আনা হিদায়াত শোনার আগ্রহে।"
          },
          {
            "en": "At-Tabari draws out what this answer does to the sentence. Whoever holds it, he says, makes and that when the servant of Allah stood part of what was revealed to the Prophet ﷺ: say, it has been revealed to me that a group of jinn listened, and that when the servant of Allah stood calling on Him. The verse then tells him, as revelation, of a crowd he had not known was there. Al-Qurtubi also relays from Makhul a report about a pledge the jinn made that night; it comes with no grading, and nothing here rests on it.",
            "bn": "এই উত্তর বাক্যটির কী রূপ দেয়, তাবারী তা খুলে বলেন। তাঁর কথায়, যাঁরা এ মত রাখেন, তাঁরা 'আর এই যে, আল্লাহর বান্দা যখন দাঁড়াল' অংশটিকে নবী ﷺ-এর কাছে আসা ওহির অংশ ধরেন। অর্থ দাঁড়ায়: বলুন, আমার কাছে ওহি এসেছে যে জিনদের একটি দল শুনেছে, আর এই যে, আল্লাহর বান্দা যখন তাঁকে ডাকতে দাঁড়াল। তাহলে আয়াতটি ওহির মাধ্যমে তাঁকে এমন এক ভিড়ের খবর দিচ্ছে, যার উপস্থিতি তিনি জানতেন না। কুরতুবী মাকহূল থেকে সেই রাতে জিনদের বাইয়াত নিয়ে একটি বর্ণনাও আনেন। এর কোনো মান নির্ণয় নেই, তাই এখানে এর উপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Bowing With His Bowing",
          "bn": "তাঁর রুকুর সঙ্গে রুকু"
        },
        "p": [
          {
            "en": "The second answer keeps the jinn as speakers but changes the crowd. At-Tabari relates from Sa'id b. Jubayr, from Ibn 'Abbas, that these are the jinn's words to their people. When they saw him praying, with his Companions bowing as he bowed and prostrating as he prostrated, they marvelled at how his Companions obeyed him, and told their people: when the servant of Allah stood calling on Him, they almost became a mass upon him. At-Tabari has the same from Sa'id himself by another chain, and Ibn Kathir, al-Baghawi and al-Qurtubi report it too.",
            "bn": "দ্বিতীয় উত্তরে বক্তা এখনো জিনেরা, তবে ভিড়টা বদলে যায়। তাবারী সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস থেকে আনেন: এ হলো জিনদের কথা, তাদের জাতির কাছে। তারা দেখল, তিনি নামাজ পড়ছেন, আর তাঁর সাহাবীরা তাঁর রুকুর সঙ্গে রুকু করছেন, তাঁর সিজদার সঙ্গে সিজদা। সাহাবীদের এমন আনুগত্য দেখে তারা অবাক হলো। ফিরে গিয়ে জাতিকে বলল: আল্লাহর বান্দা যখন তাঁকে ডাকতে দাঁড়াল, তারা প্রায় তার উপর জমাট ভিড় হয়ে গেল। তাবারী অন্য সনদে সাঈদের নিজের কথাতেও এটি আনেন। ইবন কাসীর, বাগাভী ও কুরতুবীও এটি বর্ণনা করেন।"
          },
          {
            "en": "Jami' at-Tirmidhi 3323 carries it through Sa'id b. Jubayr from Ibn 'Abbas: \"The jinns said to their people: When the worshipper stood up invoking Him in prayer, they just made round him a dense crowd as if sticking one over the other.\" He said: \"When they saw him performing Salat, and his Companions were performing Salãt, and they were prostrating along with his prostrations.\" He said: \"They were amazed at how his Companions obeyed him so they said to their people: When the worshipper stood up invoking Him in prayer, they just made round Him a dense crowd as if sticking one over the other.\"",
            "bn": "জামি' তিরমিযী ৩৩২৩ নম্বরে সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস থেকে এটি আছে: জিনেরা তাদের জাতিকে বলেছিল, \"আল্লাহর বান্দা যখন তাঁকে ডাকতে দাঁড়াল, তারা তাকে ঘিরে প্রায় একজনের উপর আরেকজন চেপে জমাট ভিড় করে ফেলল।\" তিনি বলেন: \"তারা দেখল, তিনি নামাজ পড়ছেন, আর তাঁর সাহাবীরা তাঁর নামাজের সঙ্গে নামাজ পড়ছেন, তাঁর সিজদার সঙ্গে সিজদা করছেন।\" তিনি বলেন: \"সাহাবীদের আনুগত্য দেখে তারা অবাক হলো, তাই নিজেদের জাতিকে বলল, আল্লাহর বান্দা যখন তাঁকে ডাকতে দাঁড়াল, তারা প্রায় তার উপর জমাট ভিড় হয়ে গেল।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "At-Tirmidhi grades it himself: this hadith is hasan sahih. It is the closing part of a longer narration about the night at Nakhla, which belongs to 72:1. His wording has the Companions praying with his prayer and prostrating with his prostration, where at-Tabari's has bowing and prostrating. Those who hold this answer, at-Tabari says, read wa-annahu with fatha, joining it to the and that of exalted is the majesty of our Lord in 72:3, though the kasra is open to them as a fresh start.",
            "bn": "তিরমিযী নিজেই এর মান বলেন: হাদীসটি হাসান সহীহ। এটি নাখলার রাত নিয়ে একটি দীর্ঘ বর্ণনার শেষ অংশ, যার জায়গা ৭২:১ আয়াতে। তিরমিযীর ভাষায় সাহাবীরা তাঁর নামাজের সঙ্গে নামাজ পড়ছেন, সিজদার সঙ্গে সিজদা করছেন। তাবারীর ভাষায় আছে রুকু আর সিজদা। তাবারী বলেন, যাঁরা এই উত্তর গ্রহণ করেন, তাঁরা যবর দিয়ে ওয়া আন্নাহু পড়েন। তাঁরা একে যুক্ত করেন ৭২:৩-এর 'আর এই যে, আমাদের রবের মর্যাদা সমুচ্চ' কথার সঙ্গে। তবে নতুন বাক্য ধরে যের পড়ার পথও তাঁদের জন্য খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Banding Together Against the Light",
          "bn": "আলো নেভাতে একজোট"
        },
        "p": [
          {
            "en": "The third answer turns the crowd hostile. Al-Hasan, in at-Tabari and Ibn Kathir: when the Messenger of Allah ﷺ stood saying there is no god but Allah and calling people to their Lord, the Arabs almost came upon him all together. Qatada: humans and jinn banded together over this matter to put it out, but Allah refused anything but to help it, carry it through and make it prevail over whoever opposed it. In a second chain in at-Tabari, Qatada says they were eager to put out this light that Allah had sent down.",
            "bn": "তৃতীয় উত্তরে ভিড়টা শত্রুর। তাবারী ও ইবন কাসীরে হাসান বলেন: রাসূলুল্লাহ ﷺ যখন লা ইলাহা ইল্লাল্লাহ বলে দাঁড়ালেন, মানুষকে তাদের রবের দিকে ডাকলেন, আরবরা প্রায় সবাই একসঙ্গে তাঁর উপর চড়াও হলো। কাতাদা বলেন: মানুষ আর জিন এই দাওয়াত নিভিয়ে দিতে একজোট হয়েছিল। কিন্তু আল্লাহ তা হতে দেননি। তিনি একে সাহায্য করেছেন, এগিয়ে নিয়েছেন, আর যারা এর বিরোধিতা করেছে তাদের উপর একে বিজয়ী করেছেন। তাবারীর আরেক সনদে কাতাদা বলেন, আল্লাহর নাযিল করা এই আলো নিভিয়ে দিতে তারা উঠেপড়ে লেগেছিল।"
          },
          {
            "en": "Ibn Zayd: they backed one another against him, against the Messenger of Allah ﷺ. Al-Baghawi joins al-Hasan, Qatada and Ibn Zayd in one line: humans and jinn massed against him to cancel the truth he brought and put out the light of Allah, and Allah refused anything but to complete His light. Al-Qurtubi adds, under it is said, that the idolaters almost climbed on one another in rage against the Prophet ﷺ. Those who hold this answer, at-Tabari notes, read wa-annahu with fatha.",
            "bn": "ইবন যায়দ বলেন: তারা তাঁর বিরুদ্ধে, রাসূলুল্লাহ ﷺ-এর বিরুদ্ধে, একে অন্যকে মদদ দিয়েছিল। বাগাভী হাসান, কাতাদা ও ইবন যায়দকে একটা বাক্যেই মিলিয়ে দেন: তাঁর আনা সত্যকে বাতিল করতে আর আল্লাহর নূর নিভিয়ে দিতে মানুষ ও জিন তাঁর বিরুদ্ধে জোট বাঁধল। কিন্তু আল্লাহ তাঁর নূর পূর্ণ না করে ছাড়লেন না। কুরতুবী 'বলা হয়' বলে যোগ করেন, মুশরিকরা নবী ﷺ-এর প্রতি ক্রোধে প্রায় একে অন্যের উপর চড়ে বসছিল। তাবারী জানান, এই উত্তরের অনুসারীরাও যবর দিয়ে ওয়া আন্নাহু পড়েন।"
          },
          {
            "en": "This answer describes a coalition, in his own time, against one man calling on his Lord, and Qatada's words already say how the call fared. It names no later people and licenses nothing against any living person or community: no reader may cast a neighbour, a rival group or another nation as those who banded against him. What it asks of a reader is a look inward, at any time one has joined a crowd against something true.",
            "bn": "এই উত্তর বর্ণনা করে তাঁর নিজের যুগের এক জোটের কথা, যা দাঁড়িয়েছিল রবকে ডাকা একজন মানুষের বিরুদ্ধে। সেই দাওয়াতের পরিণতি কী হলো, কাতাদার কথাতেই তা আছে। পরের কোনো জাতির নাম এখানে নেই। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো কিছুর অনুমতি দেয় না। কোনো পাঠক তার প্রতিবেশী, প্রতিপক্ষ দল বা অন্য কোনো জাতিকে 'তাঁর বিরুদ্ধে জোট বাঁধা লোক' বানাতে পারে না। আয়াতটি পাঠকের কাছে চায় নিজের দিকে তাকানো: কখনো কি আমি কোনো সত্যের বিরুদ্ধে ভিড়ে মিশেছি?"
          }
        ]
      },
      {
        "h": {
          "en": "Two Arguments for the Third",
          "bn": "তৃতীয় মতের পক্ষে দুই যুক্তি"
        },
        "p": [
          {
            "en": "At-Tabari judges the third answer the most correct: it is Allah's report that when His Messenger ﷺ stood calling on Him, the Arabs almost came upon him all together to put out the light of Allah. He gives two reasons. The sentence follows and that the masajid belong to Allah, which is Allah's own report, so this sentence is His report as well. And since that verse ends so do not call on anyone with Allah, what follows naturally tells what the Messenger ﷺ, so commanded, met, not how many answered him or how quickly.",
            "bn": "তাবারী তৃতীয় উত্তরকেই সবচেয়ে সঠিক মনে করেন। তাঁর মতে এটি আল্লাহর দেওয়া খবর: তাঁর রাসূল ﷺ যখন তাঁকে ডাকতে দাঁড়ালেন, আল্লাহর নূর নেভাতে আরবরা প্রায় সবাই একসঙ্গে তাঁর উপর চড়াও হলো। তিনি দুটি কারণ দেন। এক, বাক্যটি এসেছে 'আর এই যে, মাসজিদগুলো আল্লাহর' কথার পরে, যা আল্লাহর নিজের খবর। তাই এটিও তাঁরই খবর। দুই, সেই আয়াত শেষ হয়েছে 'কাজেই আল্লাহর সঙ্গে কাউকে ডেকো না' দিয়ে। তাহলে পরের কথা স্বাভাবিকভাবেই জানায়, এই আদেশ পাওয়া রাসূল ﷺ কিসের মুখোমুখি হলেন। কতজন কত তাড়াতাড়ি সাড়া দিল, সে খবর নয়।"
          },
          {
            "en": "Ibn Kathir, in the English abridgment of his tafsir, records the third view also from Ibn 'Abbas, Mujahid, Sa'id b. Jubayr and Ibn Zayd, notes at-Tabari's preference, and calls it the most apparent meaning because of 72:20: say, I only call on my Lord. Yet the other two keep their weight. The first is the reading of the Muyassar and as-Sa'di; the second rests on a chain at-Tirmidhi grades hasan sahih. Al-Qurtubi lists all three and reports at-Tabari's choice without adding his own. The disagreement stands, and this article leaves it standing.",
            "bn": "ইবন কাসীরের তাফসীরের ইংরেজি সংক্ষেপে তৃতীয় মতটি ইবন আব্বাস, মুজাহিদ, সাঈদ ইবন জুবাইর ও ইবন যায়দ থেকেও বর্ণিত বলে উল্লেখ আছে। সেখানে তাবারীর পছন্দের কথাও আছে, আর ৭২:২০ আয়াতের কারণে একে বলা হয়েছে সবচেয়ে স্পষ্ট অর্থ: বলুন, আমি শুধু আমার রবকেই ডাকি। তবু বাকি দুটি মতের ওজন কমে না। প্রথমটি মুয়াসসার ও সা'দীর পাঠ। দ্বিতীয়টির ভিত্তি এমন এক সনদ, যাকে তিরমিযী হাসান সহীহ বলেছেন। কুরতুবী তিনটিই তুলে ধরেন, তাবারীর পছন্দও জানান, নিজের কোনো রায় যোগ করেন না। মতভেদটা তাই মতভেদ হিসেবেই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Servant, Three Crowds",
          "bn": "এক বান্দা, তিন ভিড়"
        },
        "p": [
          {
            "en": "Set the three answers side by side and one thing holds in all of them: a single servant stands to call on his Lord, and others gather thickly around him. In one, they come to listen; in another, they move in rows behind him; in the third, they press against him. His standing is the same in all three. The verses after it, from 72:20, give him the words to speak in reply, and 72:21 and 72:23 have their own articles here.",
            "bn": "তিনটি উত্তর পাশাপাশি রাখলে একটা জিনিস সবখানে একই থাকে। একজন বান্দা তাঁর রবকে ডাকতে দাঁড়িয়েছেন, আর অন্যরা তাঁর চারপাশে ঘন হয়ে জমছে। এক উত্তরে তারা আসে শুনতে। আরেকটিতে তাঁর পেছনে সারি বেঁধে চলে। তৃতীয়টিতে তাঁর বিরুদ্ধে চাপ দেয়। তিনটিতেই তাঁর দাঁড়ানো একই রকম। পরের আয়াতগুলো, ৭২:২০ থেকে, তাঁকে জবাবের ভাষা শিখিয়ে দেয়। ৭২:২১ ও ৭২:২৩ নিয়ে এখানে আলাদা লেখা আছে।"
          },
          {
            "en": "For a reader, the verse invites self-examination rather than a verdict on others. When the Qur'an is recited, do I draw near like those who listened? When I pray in a row, do I move with the imam, as the jinn watched the Companions do? When the call to Allah unsettles something I hold, do I join, even quietly, those who press against it? And the title stays with us: the verse calls him 'abd Allah at the moment of his standing, and every believer who stands to pray is offered that same name.",
            "bn": "পাঠকের জন্য আয়াতটি অন্যের উপর রায় দেওয়ার জায়গা নয়, নিজেকে যাচাইয়ের জায়গা। কুরআন তিলাওয়াত হলে আমি কি তাদের মতো কাছে যাই, যারা শুনতে এসেছিল? জামাতে দাঁড়ালে আমি কি ইমামের সঙ্গে সঙ্গে চলি, যেমনটা জিনেরা সাহাবীদের করতে দেখেছিল? আল্লাহর ডাক যখন আমার কোনো প্রিয় অভ্যাসে নাড়া দেয়, আমি কি চুপিচুপি হলেও তাদের দলে ভিড়ি, যারা এর বিরুদ্ধে চাপ দেয়? আর উপাধিটাও আমাদের সঙ্গে থেকে যায়। দাঁড়ানোর মুহূর্তে আয়াত তাঁকে ডাকে আবদুল্লাহ বলে। নামাজে দাঁড়ানো প্রত্যেক মুমিনের জন্য সেই নামটি খোলা।"
          }
        ]
      }
    ]
  },
  "72:21": {
    "sections": [
      {
        "h": {
          "en": "The Second of Three Commands",
          "bn": "তিন আদেশের দ্বিতীয়টি"
        },
        "p": [
          {
            "en": "Surah al-Jinn opens with what the jinn said when they heard the Qur'an, and much of its first half reports their words. Then the voice changes. Three verses in a row begin with qul, say, and each has the Prophet ﷺ state something about himself. In 72:20 he calls only on his Lord and associates no one with Him. In 72:21, this verse, he does not own for them harm or right guidance. In 72:22 no one can protect him from Allah, and he will find no refuge apart from Him.",
            "bn": "সূরা জিনের শুরুতে আছে কুরআন শুনে জিনেরা কী বলেছিল, আর সূরার প্রথম দিকের বড় অংশ জুড়ে তাদেরই কথা। তারপর কণ্ঠ বদলে যায়। পরপর তিনটি আয়াত শুরু হয় কুল দিয়ে, মানে 'বলুন', আর প্রতিটিতে নবী ﷺ নিজের সম্পর্কে কিছু একটা ঘোষণা করেন। ৭২:২০-এ তিনি কেবল নিজের রবকে ডাকেন, তাঁর সঙ্গে কাউকে শরিক করেন না। ৭২:২১-এ, অর্থাৎ এই আয়াতে, তিনি বলেন: তোমাদের ক্ষতি বা সঠিক পথ, কোনোটারই মালিক আমি নই। ৭২:২২-এ আল্লাহর হাত থেকে কেউ তাঁকে রক্ষা করতে পারবে না, আর তাঁকে ছাড়া কোনো আশ্রয়ও তিনি পাবেন না।"
          },
          {
            "en": "At-Tabari names who is being spoken to. Allah tells His Prophet Muhammad ﷺ: say, O Muhammad, to the polytheists of the Arabs who turned back on you the sincere counsel you brought them. The sentence is spoken, then, into a moment of rejection. The Prophet ﷺ had advised and they had refused, and the reply he is given is not a threat of what he will do to them. It is a plain statement of what he does not own. In Arabic it is eight words: qul inni la amliku lakum darran wa la rashada.",
            "bn": "কাদের উদ্দেশে বলা হচ্ছে, তাবারী তা স্পষ্ট করে দেন। আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন: হে মুহাম্মাদ, আরবের সেই মুশরিকদের বলুন, যারা আপনার আনা আন্তরিক নসিহত আপনাকেই ফিরিয়ে দিয়েছে। কথাটা তাই বলা হচ্ছে প্রত্যাখ্যানের মুহূর্তে। নবী ﷺ উপদেশ দিয়েছিলেন, তারা মানেনি। তবু তাঁকে যে জবাব শেখানো হলো, তাতে তিনি তাদের কী করবেন সেই হুমকি নেই। আছে শুধু এক সোজা ঘোষণা: কোন জিনিসের মালিক তিনি নন। আরবিতে আয়াতটি ৮ শব্দের: কুল ইন্নী লা আমলিকু লাকুম দাররান ওয়া লা রাশাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb of Ownership",
          "bn": "মালিকানার ক্রিয়াপদ"
        },
        "p": [
          {
            "en": "The verb is amliku, I own, from the root m-l-k that also gives mulk, dominion. The Prophet ﷺ is not made to say I will not, but I do not own: the matter is put as a question of possession. At-Tabari draws his reason from the same root. I do not own for you harm or right guidance, he paraphrases, because the One who owns that is Allah, alladhi lahu mulku kulli shay', to whom belongs the dominion of all things. The denial points past the speaker to the Owner.",
            "bn": "ক্রিয়াপদটি আমলিকু, আমি মালিক, এসেছে ম-ল-ক ধাতু থেকে। এই ধাতু থেকেই মুলক, অর্থাৎ রাজত্ব ও কর্তৃত্ব। নবী ﷺ-কে দিয়ে বলানো হয়নি 'আমি করব না'। বলানো হয়েছে 'আমি মালিক নই'। মানে প্রশ্নটা ইচ্ছার নয়, মালিকানার। তাবারী কারণটাও টানেন একই ধাতু থেকে। তাঁর ব্যাখ্যায়: তোমাদের ক্ষতি বা হিদায়াতের মালিক আমি নই, কারণ এর মালিক আল্লাহ, আল্লাযী লাহু মুলকু কুল্লি শাই, সবকিছুর রাজত্ব যাঁর। অস্বীকারটা তাই বক্তাকে ছাড়িয়ে আসল মালিকের দিকে ইশারা করে।"
          },
          {
            "en": "Al-Baghawi closes his short note on the same turn: ya'ni anna Allaha yamlikuhu, meaning that Allah owns it. So two of the commentators read the verse as saying two things at once. The denial is about the Prophet ﷺ, and the ownership it leaves behind belongs to Allah. Al-Qurtubi in his first reading, al-Baghawi and al-Muyassar all explain la amliku with la aqdiru, I am not able. The two senses meet: what a person does not own, he cannot dispose of, however much he may wish to.",
            "bn": "বাগাভীও তাঁর ছোট্ট টীকা শেষ করেন একই কথায়: ইয়া'নী আন্নাল্লাহা ইয়ামলিকুহু, অর্থাৎ এর মালিক আল্লাহ। ফলে দুজন মুফাসসিরের পাঠে আয়াতটি একসঙ্গে দুটি কথা বলে। না-বাচক অংশটা নবী ﷺ-এর সম্পর্কে, আর যে মালিকানা বাকি থাকে তা আল্লাহর। কুরতুবী তাঁর প্রথম ব্যাখ্যায়, আর বাগাভী ও মুয়াসসার, তিনজনই লা আমলিকুর অর্থ করেন লা আকদিরু দিয়ে, মানে 'আমি সক্ষম নই'। দুই অর্থ এখানে মিলে যায়। যার মালিক কেউ নয়, মন যত চাক, তার উপর সে হাত চালাতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Harm Paired With Right Direction",
          "bn": "ক্ষতির পাশে সঠিক পথ"
        },
        "p": [
          {
            "en": "Harm is normally set against benefit, and twice elsewhere the Qur'an does exactly that, as a later section shows. Here harm is paired instead with rashad, right direction, the word for hitting upon the correct course. The commentators fetched for this verse hear that pairing in two ways. Al-Qurtubi's first explanation treats it as harm and its opposite in effect: I am not able to repel harm from you, wa la asuqu lakum khayran, nor to drive any good your way. Rashad, on this reading, is simply good.",
            "bn": "সাধারণত ক্ষতির বিপরীতে রাখা হয় উপকার, আর কুরআনের অন্য দুটি আয়াতে ঠিক তা-ই হয়েছে। সেটা পরের এক অংশে আসছে। এখানে কিন্তু ক্ষতির জোড়া রাশাদ, মানে সঠিক পথ, ঠিক রাস্তাটা খুঁজে পাওয়া। এই জোড়াটাকে মুফাসসিরেরা দুইভাবে শুনেছেন। কুরতুবীর প্রথম ব্যাখ্যায় এটি ক্ষতি আর তার বিপরীত, ফল বিচারে: তোমাদের থেকে ক্ষতি ঠেকানোর সাধ্য আমার নেই, ওয়া লা আসূকু লাকুম খাইরান, তোমাদের দিকে কোনো কল্যাণ টেনে আনারও না। এই পাঠে রাশাদ মানে সোজা কথায় কল্যাণ।"
          },
          {
            "en": "Al-Baghawi says the same in fewer words: wa la rashada, I do not drive right direction to you, meaning good. Al-Muyassar renders the second half with naf', benefit: I am not able to repel harm from you, nor to bring you benefit. For these three readings the pair is harm and its opposite, and rashad is the good one person might hope another could bring him. The verse, heard this way, takes from the Prophet ﷺ any claim to deal out either fortune.",
            "bn": "বাগাভী একই কথা বলেন আরও কম শব্দে: ওয়া লা রাশাদা, তোমাদের দিকে সঠিক পথ টেনে আনতে পারি না, অর্থাৎ কল্যাণ। মুয়াসসার দ্বিতীয় অংশটির অর্থ করে নাফ' দিয়ে, মানে উপকার: তোমাদের থেকে ক্ষতি ঠেকাতে পারি না, তোমাদের উপকারও এনে দিতে পারি না। এই তিনটি পাঠে জোড়াটা ক্ষতি আর তার উল্টো। রাশাদ সেই কল্যাণ, যা মানুষ অন্যের হাত দিয়ে পাওয়ার আশা করে। এভাবে শুনলে আয়াতটি নবী ﷺ-এর দিক থেকে ভালো-মন্দ বণ্টনের যেকোনো দাবি সরিয়ে দেয়।"
          },
          {
            "en": "At-Tabari keeps the word's own sense. I do not own for you harm in your religion or in your world, wa la rashadan urshidukum, nor right guidance by which I would guide you. Harm, for him, spans both faith and worldly life, and the second half is guidance itself. Ibn Kathir also takes the pair as guidance and its loss: nothing of your being guided or your going astray, he says, is in my hands. These are two hearings of the same eight words, and none of the commentators fetched argues the point against the other.",
            "bn": "তাবারী শব্দটির নিজস্ব অর্থ ধরে রাখেন। তাঁর ব্যাখ্যায়: তোমাদের দ্বীনে বা দুনিয়ায় কোনো ক্ষতির মালিক আমি নই, ওয়া লা রাশাদান উরশিদুকুম, এমন হিদায়াতেরও নই যা দিয়ে আমি তোমাদের পথ দেখাব। তাঁর কাছে ক্ষতি দ্বীন আর দুনিয়া দুটোকেই ছুঁয়ে যায়, আর দ্বিতীয় অংশটা খোদ হিদায়াত। ইবন কাসীরও জোড়াটিকে পড়েন হিদায়াত আর পথভ্রষ্টতা হিসেবে: তোমাদের হিদায়াত বা গোমরাহি, এর কিছুই আমার হাতে নেই। একই ৮ শব্দের এ দুই রকম শোনা। যে মুফাসসিরদের লেখা আনা হয়েছে, তাঁদের কেউ অন্য পাঠের বিরুদ্ধে যুক্তি দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qurtubi Lists the Pairings",
          "bn": "কুরতুবীর জোড়ার তালিকা"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets out the options most fully. After his first explanation, repelling harm and driving good, he adds three more, each introduced with qila, it has been said, and none assigned to a named authority. In the second, darr is kufr, disbelief, and rashad is huda, guidance, followed by a short clause: innama 'alayya at-tabligh, mine is only the conveying. In the third, harm is punishment and rashad is bliss. In the fourth, harm is death and rashad is life.",
            "bn": "সম্ভাব্য অর্থগুলো সবচেয়ে বিস্তারিত সাজিয়েছেন কুরতুবী। প্রথম ব্যাখ্যা, অর্থাৎ ক্ষতি ঠেকানো আর কল্যাণ টেনে আনা, তার পরে তিনি আরও তিনটি মত আনেন। প্রতিটির শুরুতে কীলা, মানে 'বলা হয়েছে', আর কোনোটিই কোনো নির্দিষ্ট আলেমের নামে নয়। দ্বিতীয় মতে দার মানে কুফর, আর রাশাদ মানে হুদা বা হিদায়াত। এর পরে ছোট্ট একটি বাক্য: ইন্নামা আলাইয়াত তাবলীগ, আমার দায়িত্ব কেবল পৌঁছে দেওয়া। তৃতীয় মতে ক্ষতি মানে আযাব, আর রাশাদ মানে নিয়ামত। চতুর্থ মতে ক্ষতি মানে মৃত্যু, আর রাশাদ মানে জীবন।"
          },
          {
            "en": "He does not let the third reading stand on its own. Of punishment and bliss he says, wa huwa al-awwalu bi-'aynihi, it is the first itself, harm and good named by their final forms. That leaves three distinct pairings: harm against good, disbelief against guidance, death against life. He records them without choosing between them, and this article follows him in that, naming each side and settling none.",
            "bn": "তৃতীয় মতটিকে তিনি আলাদা দাঁড়াতে দেন না। আযাব আর নিয়ামত সম্পর্কে তিনি বলেন, ওয়া হুয়াল আউওয়ালু বি-আইনিহী, এটা হুবহু প্রথম মতই। ক্ষতি আর কল্যাণকেই এখানে তাদের শেষ পরিণতির নামে ডাকা হয়েছে। তাহলে আলাদা জোড়া থাকে তিনটি: ক্ষতি বনাম কল্যাণ, কুফর বনাম হিদায়াত, মৃত্যু বনাম জীবন। তিনি এগুলো লিখে রাখেন, কোনোটিকে বেছে নেন না। এই লেখাও সেখানে তাঁকেই অনুসরণ করে। প্রতিটি মত উল্লেখ করা হলো, কোনোটির পক্ষে রায় দেওয়া হলো না।"
          },
          {
            "en": "The second pairing sits close to Ibn Kathir's wording, which speaks of guidance and misguidance and refers all of it back to Allah. Its short clause about conveying is the ground of 72:23, which turns the point into a verse of its own, and the article on that verse takes it up. Al-Muyassar, which runs 72:21 to 72:23 together as one gloss, reaches the same place with the same verb: lakin amliku an uballighakum, but what I do own is to convey to you from Allah what He commanded me to convey.",
            "bn": "দ্বিতীয় জোড়াটি ইবন কাসীরের ভাষার কাছাকাছি। তিনিও বলেন হিদায়াত আর গোমরাহির কথা, আর সবটার ফয়সালা ফিরিয়ে দেন আল্লাহর কাছে। পৌঁছে দেওয়ার ছোট্ট বাক্যটি আসলে ৭২:২৩-এর বিষয়। সেখানে কথাটি পুরো এক আয়াত হয়ে এসেছে, আর সেই আয়াতের লেখায় এর আলোচনা আছে। মুয়াসসার ৭২:২১ থেকে ৭২:২৩ একটানা এক ব্যাখ্যায় পড়ে, আর পৌঁছায় একই জায়গায়। সেখানে ক্রিয়াপদও সেই একই: লাকিন আমলিকু আন উবাল্লিগাকুম, তবে আমি যার মালিক তা হলো, আল্লাহ যা পৌঁছাতে আদেশ করেছেন, তাঁর পক্ষ থেকে তা তোমাদের কাছে পৌঁছে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Man Receiving Revelation",
          "bn": "ওহীপ্রাপ্ত এক মানুষ"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as the Prophet's ﷺ description of himself: I am only a man like you, to whom revelation comes, and a servant from among the servants of Allah. Nothing of the matter of your guidance or your misguidance is mine; rather, the return of all of it is to Allah, Mighty and Majestic. The opening of his gloss repeats words the Qur'an itself gives the Prophet ﷺ to say, in 18:110 and again in 41:6: qul innama ana basharun mithlukum yuha ilayya.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন নবী ﷺ-এর নিজের পরিচয় হিসেবে: আমি তো তোমাদের মতোই একজন মানুষ, যার কাছে ওহী আসে, আর আল্লাহর বান্দাদের মধ্যে একজন বান্দা। তোমাদের হিদায়াত বা গোমরাহির কোনো কিছুই আমার এখতিয়ারে নেই। এর সবকিছুর ফয়সালা মহিমাময় আল্লাহর কাছে। তাঁর ব্যাখ্যার শুরুর অংশে আছে সেই কথাগুলো, যা কুরআন নিজেই নবী ﷺ-কে বলতে শিখিয়েছে ১৮:১১০ ও ৪১:৬ আয়াতে: কুল ইন্নামা আনা বাশারুম মিসলুকুম ইউহা ইলাইয়া।"
          },
          {
            "en": "As-Sa'di's note is a single clause: for I am a servant, with nothing of the command and nothing of the disposing. He and Ibn Kathir both use the phrase min al-amri shay', anything of the matter, which is the wording of 3:128, laysa laka min al-amri shay'. Neither says he has that verse in mind, so the echo is offered here as a reader's observation, not as their claim. What the two do say is enough: the speaker is a servant, and the command is his Lord's.",
            "bn": "সা'দীর টীকা মাত্র একটি বাক্য: কেননা আমি একজন বান্দা, হুকুমেও আমার কোনো অংশ নেই, কিছু ঘটানোর এখতিয়ারেও নেই। তিনি আর ইবন কাসীর দুজনেই ব্যবহার করেন মিনাল আমরি শাই কথাটি, মানে 'বিষয়টির কিছুই'। এটা ৩:১২৮ আয়াতের ভাষা: লাইসা লাকা মিনাল আমরি শাই। তবে দুজনের কেউই বলেননি যে ওই আয়াত তাঁদের মাথায় ছিল। তাই মিলটা এখানে পাঠকের চোখে পড়া একটা বিষয় হিসেবেই রইল, তাঁদের দাবি হিসেবে নয়। তাঁরা যা বলেছেন সেটুকুই যথেষ্ট: বক্তা একজন বান্দা, আর হুকুম তাঁর রবের।"
          },
          {
            "en": "None of this is a lack in the Prophet ﷺ. A servant whom Allah chose to carry His message is described by his station: he receives, he conveys, he worships, and the hearts he speaks to are in his Lord's hand. The commentators fetched for this verse stop there, and so does this article. Wider questions about what Allah grants His Messenger ﷺ beyond this, in this world or the next, are not the verse's subject, and nothing written here takes a side on them.",
            "bn": "এর কোনোটাই নবী ﷺ-এর কোনো ঘাটতি নয়। আল্লাহ যে বান্দাকে নিজের বাণী বহনের জন্য বেছে নিয়েছেন, তাঁর পরিচয় তাঁর মর্যাদায়। তিনি ওহী গ্রহণ করেন, পৌঁছে দেন, ইবাদত করেন। আর যাদের তিনি ডাকেন, তাদের হৃদয় থাকে তাঁর রবের হাতে। এই আয়াতের ব্যাখ্যায় মুফাসসিরেরা এখানেই থেমেছেন, এই লেখাও এখানেই থামছে। দুনিয়ায় বা আখিরাতে আল্লাহ তাঁর রাসূল ﷺ-কে এর বাইরে কী দান করেছেন, সেই বড় প্রশ্নগুলো এ আয়াতের বিষয় নয়। এখানে সে বিষয়ে কোনো পক্ষ নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "For Myself, and for You",
          "bn": "নিজের জন্য, তোমাদের জন্য"
        },
        "p": [
          {
            "en": "Twice elsewhere the Qur'an gives the Prophet ﷺ a sentence of the same build. In 7:188: qul la amliku li-nafsi naf'an wa la darran illa ma sha'a Allah, say, I do not own for myself benefit or harm, except what Allah wills. In 10:49 the same words come with harm placed first. In both, the one he owns nothing for is himself, the pair is harm and benefit, and an exception follows for what Allah wills. The three verses share the verb, the denial and the word darr.",
            "bn": "কুরআনের আরও দুই জায়গায় নবী ﷺ-কে একই গড়নের বাক্য বলতে শেখানো হয়েছে। ৭:১৮৮-এ: কুল লা আমলিকু লি-নাফসী নাফআন ওয়া লা দাররান ইল্লা মা শাআল্লাহ, বলুন, আল্লাহ যা চান তা ছাড়া নিজের কোনো উপকার বা ক্ষতিরও মালিক আমি নই। ১০:৪৯-এ একই কথা, শুধু ক্ষতিটা আগে। দুই জায়গাতেই যার জন্য তিনি কিছুর মালিক নন, সে তিনি নিজে। জোড়াটা ক্ষতি আর উপকার, আর সঙ্গে আছে আল্লাহর ইচ্ছার ব্যতিক্রম। তিনটি আয়াতেই একই ক্রিয়াপদ, একই অস্বীকার, একই শব্দ দার।"
          },
          {
            "en": "Set beside them, 72:21 differs in three ways. The object is lakum, for you, not for myself. The partner of harm is rashad, not naf'. And no exception follows inside the verse itself; 72:23, which opens with illa, has its own article. None of the commentaries read here draws the comparison, so these are observations from the text, not a tafsir reading. What they bring out is that the claim here concerns other people: their harm and their guidance, the two things a caller might be tempted to think he controls.",
            "bn": "ওই দুটির পাশে রাখলে ৭২:২১-এ তিনটি পার্থক্য চোখে পড়ে। এখানে বলা হয়েছে লাকুম, তোমাদের জন্য, নিজের জন্য নয়। ক্ষতির জোড়া এখানে রাশাদ, নাফ' নয়। আর আয়াতের ভেতরে কোনো ব্যতিক্রম নেই। ইল্লা দিয়ে শুরু হয়েছে ৭২:২৩, তার আলোচনা সেই আয়াতের লেখায়। এখানে পড়া কোনো তাফসীর এই তুলনা টানেনি। তাই এগুলো মূল পাঠ থেকে করা পর্যবেক্ষণ, তাফসীরের মত নয়। এতে যা ফুটে ওঠে তা হলো, এখানকার কথা অন্য মানুষদের নিয়ে: তাদের ক্ষতি আর তাদের হিদায়াত। দাওয়াত দিতে গিয়ে মানুষ ঠিক এই দুটিকেই নিজের হাতে ভাবার প্রলোভনে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Root Through the Surah",
          "bn": "সূরাজুড়ে এক ধাতু"
        },
        "p": [
          {
            "en": "The root r-sh-d runs through this surah. In 72:2 the jinn say the Qur'an they heard yahdi ila ar-rushd, guides to right direction. In 72:10 they admit they do not know whether sharr, evil, is intended for those on earth, or whether their Lord intends rashad for them. In 72:14, those who submitted taharraw rashada, sought out right direction; the article on 72:15 dwells on that phrase. And here, in 72:21, the Prophet ﷺ says that rashad is not his to give.",
            "bn": "র-শ-দ ধাতুটি এ সূরার ভেতর দিয়ে বারবার এসেছে। ৭২:২-এ জিনেরা বলে, তারা যে কুরআন শুনেছে তা ইয়াহদী ইলার রুশদ, সঠিক পথের দিকে নিয়ে যায়। ৭২:১০-এ তারা স্বীকার করে, তারা জানে না পৃথিবীবাসীর জন্য শার, অর্থাৎ অমঙ্গল চাওয়া হয়েছে, নাকি তাদের রব তাদের জন্য রাশাদ চেয়েছেন। ৭২:১৪-এ যারা ইসলাম গ্রহণ করেছে, তারা তাহাররাও রাশাদা, সঠিক পথ খুঁজে নিয়েছে। ৭২:১৫-এর লেখায় এই কথাটির বিস্তারিত আলোচনা আছে। আর এখানে, ৭২:২১-এ, নবী ﷺ বলেন, রাশাদ দেওয়া তাঁর এখতিয়ারে নেই।"
          },
          {
            "en": "Two of these set rashad beside a word for evil or harm: sharr in 72:10, darr in 72:21. No commentator fetched for this verse makes the link, and it is offered only as a reader's observation. It is a telling one all the same. The jinn did not know which of the two their Lord intended for the people of the earth. The Messenger ﷺ, who recited the Qur'an that guides to rushd, says that neither of the two is his to deal out.",
            "bn": "এর দুটিতে রাশাদের পাশে বসেছে অমঙ্গল বা ক্ষতির শব্দ: ৭২:১০-এ শার, ৭২:২১-এ দার। এ আয়াতের কোনো মুফাসসির এই যোগসূত্র দেখাননি। তাই এটা কেবল পাঠকের একটা পর্যবেক্ষণ। তবু কথাটা ভাবার মতো। পৃথিবীবাসীর জন্য তাদের রব এ দুয়ের কোনটি চেয়েছেন, জিনেরা তা জানত না। আর যে রাসূল ﷺ সেই কুরআন তিলাওয়াত করেছেন, যা রুশদের পথ দেখায়, তিনি বলছেন: এ দুয়ের কোনোটিই বণ্টন করা আমার হাতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling Without Owning Hearts",
          "bn": "হৃদয়ের মালিক না হয়েও ডাকা"
        },
        "p": [
          {
            "en": "No hadith is attached to this verse in the tafsirs fetched for it, and none is brought here. A word, too, on the people addressed. At-Tabari names them as the polytheists of the Arabs who rejected the Prophet's ﷺ counsel. The verse describes what it describes, a reply spoken to them in their moment. It is not a label to fasten on anyone living today, and it licenses nothing against any person or community. Its weight falls on the speaker's station, not on the listeners' fate.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিতে আয়াতটির সঙ্গে যুক্ত কোনো হাদীস নেই, তাই এখানেও কোনো হাদীস আনা হয়নি। যাদের সম্বোধন করা হয়েছে, তাদের নিয়েও একটা কথা। তাবারী বলেন, তারা আরবের সেই মুশরিক, যারা নবী ﷺ-এর নসিহত ফিরিয়ে দিয়েছিল। আয়াত শুধু ততটুকুই বলে: সেই সময়ে তাদের উদ্দেশে দেওয়া একটি জবাব। আজকের কোনো জীবিত মানুষের গায়ে এটা লাগানোর তকমা নয়। কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। এর ভার বক্তার মর্যাদার উপর, শ্রোতাদের পরিণতির উপর নয়।"
          },
          {
            "en": "For anyone who carries the truth to others, the verse lifts a burden that was never theirs. A parent cannot install guidance in a child, nor a teacher in a student, nor a friend in a friend. If the one who received revelation did not own it for those he called, no one else does. What remains is the work itself: to speak clearly and with sincere counsel, the word at-Tabari uses for what the Prophet ﷺ brought, and then to leave the outcome with the One who owns all things.",
            "bn": "যে মানুষ অন্যের কাছে সত্য পৌঁছে দেয়, এ আয়াত তার কাঁধ থেকে এমন এক বোঝা নামিয়ে দেয়, যা কখনো তার ছিলই না। বাবা-মা সন্তানের ভেতরে হিদায়াত বসিয়ে দিতে পারেন না, শিক্ষক ছাত্রের ভেতরে পারেন না, বন্ধু বন্ধুর ভেতরে পারে না। যাঁর কাছে ওহী এসেছে, তিনিই যখন যাদের ডেকেছেন তাদের হিদায়াতের মালিক নন, তখন আর কেউ মালিক নয়। বাকি থাকে কেবল কাজটুকু: পরিষ্কার করে বলা, আন্তরিক নসিহতের সঙ্গে বলা। নবী ﷺ যা এনেছিলেন, তাবারী তাকে এই নসিহত নামেই ডাকেন। তারপর ফলাফল ছেড়ে দেওয়া সেই একজনের হাতে, যিনি সবকিছুর মালিক।"
          },
          {
            "en": "The verse also closes a door. If no human being owns another's rashad, then no one can be handed his own guidance by a person either. A teacher may help and a community may support, but guidance is asked of Allah, and the Qur'an the jinn heard is the guide to it. A sentence that began as a reply to people who refused the message ends, for the one who reads it now, as a reminder of where to turn when one's own direction is in doubt.",
            "bn": "আয়াতটি একটা দরজাও বন্ধ করে দেয়। কোনো মানুষ যখন অন্যের রাশাদের মালিক নয়, তখন কোনো মানুষের হাত থেকে নিজের হিদায়াত বুঝে নেওয়ারও উপায় নেই। শিক্ষক সাহায্য করতে পারেন, সমাজ পাশে দাঁড়াতে পারে। কিন্তু হিদায়াত চাইতে হয় আল্লাহর কাছে, আর জিনেরা যে কুরআন শুনেছিল, সেটাই সেই পথের দিশারি। যে বাক্য শুরু হয়েছিল বার্তা প্রত্যাখ্যানকারীদের প্রতি জবাব হিসেবে, আজকের পাঠকের কাছে তা হয়ে ওঠে এক স্মরণিকা: নিজের পথ নিয়ে যখন সংশয় জাগে, তখন কার দিকে ফিরতে হবে।"
          }
        ]
      }
    ]
  },
  "72:23": {
    "sections": [
      {
        "h": {
          "en": "A Sentence That Opens With Except",
          "bn": "যে বাক্যের শুরু 'ছাড়া' দিয়ে"
        },
        "p": [
          {
            "en": "Three times in a row the Prophet ﷺ is commanded to say something about himself. In 72:20: I call only on my Lord. In 72:21: I do not possess for you harm or right guidance. In 72:22: no one will protect me from Allah, and I will find no refuge apart from Him. Then 72:23 opens with illa, except, and which sentence it completes is not obvious. Except what, and from which of the denials before it? The commentators fetched for this verse give four answers.",
            "bn": "পরপর তিনবার নবী ﷺ-কে নিজের সম্পর্কে কিছু বলার আদেশ দেওয়া হয়। ৭২:২০-এ: আমি কেবল আমার রবকেই ডাকি। ৭২:২১-এ: তোমাদের ক্ষতি বা হিদায়াত, কোনোটারই মালিক আমি নই। ৭২:২২-এ: আল্লাহর হাত থেকে কেউ আমাকে রক্ষা করতে পারবে না, আর তাঁকে ছাড়া কোনো আশ্রয়ও আমি পাব না। এরপর ৭২:২৩ শুরু হয় ইল্লা দিয়ে, মানে 'ছাড়া'। কিন্তু এই 'ছাড়া' কোন বাক্যের সঙ্গে জুড়ছে, তা সহজে ধরা যায় না। কী ছাড়া? আগের কোন অস্বীকৃতি থেকে বাদ দেওয়া হচ্ছে? এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, সেগুলোতে চারটি উত্তর পাওয়া যায়।"
          },
          {
            "en": "At-Tabari frames the whole passage as a command to the Prophet ﷺ to address the idolaters among the Arabs: say to them, I do not possess harm or guidance for you. The second half of the verse then turns from the messenger to his hearers: whoever disobeys Allah and His Messenger, for him is the fire of Jahannam, abiding in it forever. What the commentators say about that sentence, and about the word forever, comes later and stays in their names. First comes the grammar of one small word.",
            "bn": "তাবারী গোটা অংশটাকে দেখেন নবী ﷺ-এর প্রতি এক আদেশ হিসেবে: আরবের মুশরিকদের বলো, তোমাদের ক্ষতি বা হিদায়াত, কোনোটাই আমার হাতে নেই। আয়াতের দ্বিতীয় অংশে কথা রাসূল থেকে সরে যায় শ্রোতাদের দিকে: যে আল্লাহ ও তাঁর রাসূলের অবাধ্য হয়, তার জন্য আছে জাহান্নামের আগুন, তাতে তারা চিরকাল থাকবে। এই বাক্য নিয়ে আর 'চিরকাল' শব্দটা নিয়ে তাফসীরকারেরা কী বলেন, তা আসবে পরে, তাঁদের নিজেদের নামেই। তার আগে একটা ছোট্ট শব্দের ব্যাকরণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Owning Nothing but the Delivery",
          "bn": "হাতে শুধু পৌঁছে দেওয়ার কাজ"
        },
        "p": [
          {
            "en": "The first answer ties the exception to 72:21. At-Tabari reads: I do not possess for you harm or right guidance, except that I convey to you from Allah what He commanded me to convey, and His messages with which He sent me to you. He then gives the reason the exception is so narrow: right guidance and forsaking are in Allah's hand; He alone owns them, guiding whom He wills and forsaking whom He wills. He adds that the people of interpretation said the same, and cites Qatada: that is what I possess, a conveyance from Allah and His messages.",
            "bn": "প্রথম উত্তরে 'ছাড়া'-কে জোড়া হয় ৭২:২১-এর সঙ্গে। তাবারীর পাঠে অর্থ দাঁড়ায়: তোমাদের ক্ষতি বা হিদায়াত আমার হাতে নেই। আছে শুধু এটুকু যে, আল্লাহ যা পৌঁছাতে আদেশ করেছেন তা তোমাদের কাছে পৌঁছে দিই, আর পৌঁছে দিই তাঁর সেই রিসালাত, যা দিয়ে তিনি আমাকে তোমাদের কাছে পাঠিয়েছেন। ব্যতিক্রমটা এত সরু কেন, তার কারণও তিনি বলেন। হিদায়াত দেওয়া আর পথে ছেড়ে দেওয়া, দুটোই আল্লাহর হাতে। তিনিই একমাত্র মালিক। যাকে চান হিদায়াত দেন, যাকে চান ছেড়ে দেন। তাবারী জানান, তাফসীরের আলেমরাও এমনই বলেছেন, আর কাতাদার কথা আনেন: আমার মালিকানায় আছে এটুকুই, আল্লাহর পক্ষ থেকে পৌঁছে দেওয়া আর তাঁর রিসালাত।"
          },
          {
            "en": "Al-Qurtubi gives Qatada's words more fully: a conveyance from Allah is what I possess, by Allah's enabling; as for disbelief and faith, I do not possess them. On this reading, al-Qurtubi says, the exception goes back to I do not possess for you harm or right guidance, meaning I possess nothing for you except to convey. Al-Baghawi has Qatada as well, with the words by Allah's help and enabling. Even the one thing the Prophet ﷺ owns is described as given to him.",
            "bn": "কুরতুবী কাতাদার কথা আরেকটু পূর্ণ আকারে আনেন: আল্লাহর পক্ষ থেকে পৌঁছে দেওয়া, এটুকুই আমার মালিকানায়, তাও আল্লাহর তাওফীকে। কুফর আর ঈমান আমার মালিকানায় নেই। কুরতুবী বলেন, এই পাঠে 'ছাড়া' ফিরে যায় 'তোমাদের ক্ষতি বা হিদায়াতের মালিক আমি নই' কথাটার দিকে। মানে, পৌঁছে দেওয়া ছাড়া তোমাদের জন্য আমার হাতে আর কিছু নেই। বাগাভীও কাতাদাকে আনেন, তবে শব্দ একটু ভিন্ন: আল্লাহর সাহায্য ও তাওফীকে। নবী ﷺ-এর হাতে যে একটিমাত্র জিনিস, সেটাও এখানে আল্লাহর দান হিসেবেই বর্ণিত।"
          },
          {
            "en": "Al-Farra', as al-Qurtubi reports him, keeps the same link but calls the exception munqati', cut off: conveying is not one of the kinds of harm or guidance, so illa works here like lakin, but. I own neither, but I convey what I was sent with. Al-Muyassar's plain paraphrase runs the same way: I cannot avert harm from you or bring you benefit, but I am able to convey to you from Allah what He commanded me to convey. Ibn Kathir mentions this link too, as what some have said.",
            "bn": "কুরতুবীর বর্ণনায় ফাররাও একই সংযোগ মানেন, তবে ব্যতিক্রমটাকে বলেন মুনকাতি', অর্থাৎ বিচ্ছিন্ন। পৌঁছে দেওয়া তো ক্ষতি বা হিদায়াতের কোনো প্রকার নয়। তাই এখানে ইল্লা কাজ করে লাকিন-এর মতো, যার মানে 'তবে'। দুটোর কোনোটাই আমার হাতে নেই, তবে যা দিয়ে আমাকে পাঠানো হয়েছে তা পৌঁছে দিই। মুয়াসসারের সহজ ব্যাখ্যাও এই পথেই চলে: তোমাদের থেকে ক্ষতি ঠেকানো বা তোমাদের উপকার এনে দেওয়ার ক্ষমতা আমার নেই। তবে আল্লাহ যা পৌঁছাতে আদেশ করেছেন, তা তোমাদের কাছে পৌঁছে দিতে পারি। ইবন কাসীরও এই সংযোগের কথা বলেন, 'কেউ কেউ বলেছেন' বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Shelter Found in Delivering",
          "bn": "পৌঁছে দেওয়াতেই আশ্রয়"
        },
        "p": [
          {
            "en": "The second answer ties the exception to 72:22: no one will protect me from Allah. Al-Qurtubi reports al-Hasan: except a conveyance from Allah and His messages, for in it is safety and deliverance. Al-Baghawi gives al-Hasan in almost the same words, adding protection: in it is protection, safety and deliverance. He then cites Muqatil: that is what protects me from Allah's punishment, meaning the conveying. On this reading, the very task the Prophet ﷺ owes is what shelters him.",
            "bn": "দ্বিতীয় উত্তরে 'ছাড়া'-কে জোড়া হয় ৭২:২২-এর সঙ্গে: আল্লাহর হাত থেকে কেউ আমাকে রক্ষা করতে পারবে না। কুরতুবী হাসানের কথা আনেন: আল্লাহর পক্ষ থেকে পৌঁছে দেওয়া আর তাঁর রিসালাত ছাড়া, কেননা নিরাপত্তা আর মুক্তি এর মধ্যেই। বাগাভী হাসানের কথা প্রায় একই শব্দে আনেন, শুধু আশ্রয় শব্দটা যোগ করে: এর মধ্যেই আশ্রয়, নিরাপত্তা আর মুক্তি। এরপর তিনি মুকাতিলের কথা আনেন: এটাই আমাকে আল্লাহর আযাব থেকে রক্ষা করবে, মানে পৌঁছে দেওয়ার কাজ। এই পাঠে নবী ﷺ-এর উপর যে দায়িত্ব, সেটাই তাঁর আশ্রয়।"
          },
          {
            "en": "Ibn Kathir offers this as a possibility, with the word yahtamil, it may be: none protects me from Him and saves me except my conveying the message whose delivery He made binding on me. He pairs it with 5:67: O Messenger, convey what has been sent down to you from your Lord; if you do not, you will not have conveyed His message; and Allah will protect you from the people. In the Arabic this reading comes second, after the first link, as one possibility among two.",
            "bn": "ইবন কাসীর এটাকে একটা সম্ভাবনা হিসেবে আনেন, 'ইয়াহতামিল' মানে 'এমনও হতে পারে' বলে: যে রিসালাত পৌঁছানো তিনি আমার উপর ফরয করেছেন, তা পৌঁছে দেওয়া ছাড়া আর কিছুই আমাকে তাঁর থেকে রক্ষা করবে না, বাঁচাবে না। সঙ্গে তিনি ৫:৬৭ আয়াত আনেন: হে রাসূল, তোমার রবের পক্ষ থেকে তোমার কাছে যা নাযিল হয়েছে তা পৌঁছে দাও। যদি না করো, তবে তুমি তাঁর রিসালাত পৌঁছালে না। আর আল্লাহ তোমাকে মানুষ থেকে রক্ষা করবেন। আরবি তাফসীরে এই পাঠ আসে দ্বিতীয় স্থানে, প্রথম সংযোগের পরে, দুটি সম্ভাবনার একটি হিসেবে।"
          },
          {
            "en": "Az-Zajjaj, in al-Qurtubi, reaches 72:22 by another road. He makes the word an accusative substitute, badal, for multahadan, refuge, at the end of that verse: I will find no refuge besides Him except to convey what comes to me from Allah. Al-Qurtubi gives a second form of the idea: except that I convey from Allah and act on His message, holding myself to what I command others. On that wording, the refuge lies not only in speaking the message but in living under it.",
            "bn": "কুরতুবীর বর্ণনায় যাজ্জাজ ৭২:২২-এ পৌঁছান অন্য পথে। তাঁর মতে শব্দটা ওই আয়াতের শেষ শব্দ মুলতাহাদা, মানে আশ্রয়স্থল, তার বদল বা স্থলাভিষিক্ত হয়ে মানসূব। তখন অর্থ: আল্লাহর কাছ থেকে যা আসে তা পৌঁছে দেওয়া ছাড়া তাঁকে বাদ দিয়ে কোনো আশ্রয় আমি পাব না। কুরতুবী একই ভাবনার আরেকটা রূপও দেন: আল্লাহর পক্ষ থেকে পৌঁছে দেওয়া আর তাঁর রিসালাত অনুযায়ী আমল করা, অন্যকে যা করতে বলি নিজেকেও তাতে বেঁধে রাখা। এই ভাষ্যে আশ্রয় শুধু বাণী মুখে বলায় নয়, বাণীর অধীনে জীবন কাটানোতেও।"
          }
        ]
      },
      {
        "h": {
          "en": "If, Not: Two Particles",
          "bn": "ইন আর লা: দুটি অব্যয়"
        },
        "p": [
          {
            "en": "A third answer reads the letters differently. At-Tabari says the phrase may carry another meaning: illa is two particles, in, if, and la, not. The sense becomes: say, no one will protect me from Allah if I do not convey His messages. The accusative of balagh is then explained by an understood verb in a conditional pattern, like the Arab saying in la qiyaman fa-qu'udan, if not standing, then sitting, or if not a gift, then a gracious refusal.",
            "bn": "তৃতীয় উত্তর অক্ষরগুলোকেই অন্যভাবে পড়ে। তাবারী বলেন, এর আরেকটা অর্থও হতে পারে: ইল্লা আসলে দুটি অব্যয়, ইন মানে 'যদি', আর লা মানে 'না'। তখন অর্থ দাঁড়ায়: বলো, আমি যদি তাঁর রিসালাত না পৌঁছাই, তবে আল্লাহর হাত থেকে কেউ আমাকে রক্ষা করবে না। বালাগ শব্দটা মানসূব কেন, তার ব্যাখ্যা তখন একটা উহ্য ক্রিয়া, শর্তের এক পরিচিত ধাঁচে। আরবরা যেমন বলে: ইন লা কিয়ামান ফা-কু'ঊদান, দাঁড়াতে না পারলে অন্তত বসো। কিংবা দিতে না পারলে অন্তত সুন্দর করে ফিরিয়ে দাও।"
          },
          {
            "en": "Al-Qurtubi records the same reading, introduced with it was said: the word is a verbal noun, la stands for lam, and in is conditional. The meaning, he writes, is: I will find no refuge besides Him if I do not convey my Lord's messages. At-Tabari gives his own reading first and this one only as a possibility. Here, as with al-Hasan, delivering the message is the condition of the Messenger's safety; with Qatada, it is the limit of his power. The commentators fetched here list these side by side.",
            "bn": "কুরতুবীও এই পাঠ আনেন, 'বলা হয়েছে' দিয়ে শুরু করে: শব্দটা মাসদার, লা এখানে লাম-এর অর্থে, আর ইন শর্তবাচক। তিনি লেখেন, অর্থ হলো: আমি যদি আমার রবের রিসালাত না পৌঁছাই, তবে তাঁকে ছাড়া কোনো আশ্রয় পাব না। তাবারী নিজের পাঠটা দেন আগে, আর এটাকে রাখেন কেবল একটা সম্ভাবনা হিসেবে। এখানে, হাসানের পাঠের মতোই, বাণী পৌঁছানো রাসূলের নিরাপত্তার শর্ত। কাতাদার পাঠে সেটা তাঁর ক্ষমতার সীমা। যে তাফসীরগুলো দেখা হয়েছে, সেগুলো এসব পাঠ পাশাপাশি রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "From Allah, and His Messages",
          "bn": "আল্লাহর পক্ষ থেকে, আর তাঁর রিসালাত"
        },
        "p": [
          {
            "en": "The second noun, risalatihi, His messages, raises a small question of its own: what is it joined to? At-Tabari joins it to the conveying: except that I convey what He commanded me, and except His messages with which He sent me to you. Az-Zajjaj, in al-Qurtubi, reads it with from: a conveyance from Allah and from His messages, which He commanded me to deliver. On either reading, the content is not the Messenger's own. He passes on what was passed to him.",
            "bn": "দ্বিতীয় বিশেষ্য রিসালাতিহি, মানে তাঁর রিসালাতসমূহ, নিজেই একটা ছোট প্রশ্ন তোলে: এটা কিসের সঙ্গে জুড়ছে? তাবারী এটাকে জোড়েন পৌঁছে দেওয়ার সঙ্গে: তিনি যা আদেশ করেছেন তা পৌঁছে দেওয়া ছাড়া, আর যে রিসালাত দিয়ে তিনি আমাকে তোমাদের কাছে পাঠিয়েছেন তা ছাড়া। কুরতুবীর বর্ণনায় যাজ্জাজ এটাকে পড়েন 'থেকে' শব্দের সঙ্গে: আল্লাহর পক্ষ থেকে এবং তাঁর সেই রিসালাত থেকে পৌঁছে দেওয়া, যা পৌঁছানোর আদেশ তিনি আমাকে দিয়েছেন। যেভাবেই পড়া হোক, বিষয়বস্তু রাসূলের নিজের নয়। তাঁর হাতে যা দেওয়া হয়েছে, তিনি তা-ই অন্যের হাতে তুলে দেন।"
          },
          {
            "en": "As-Sa'di draws the personal meaning: I have no distinction over people, except that Allah singled me out to convey His messages and to call creation to Allah, and by this the proof is established against people. Read this way, the verse lowers and raises at once. It denies the Messenger ﷺ any power over harm or guidance, and it names the one thing that sets him apart. And once the message has been delivered, the proof stands, and no hearer can later say it never came.",
            "bn": "সা'দী এখান থেকে ব্যক্তিগত অর্থটা বের করেন: মানুষের উপর আমার কোনো বিশেষত্ব নেই, শুধু এটুকু ছাড়া যে আল্লাহ আমাকে তাঁর রিসালাত পৌঁছানো আর সৃষ্টিকে আল্লাহর দিকে ডাকার জন্য বেছে নিয়েছেন। আর এর মাধ্যমেই মানুষের বিরুদ্ধে হুজ্জত বা প্রমাণ কায়েম হয়। এভাবে পড়লে আয়াতটা একসঙ্গে নামায়ও, ওঠায়ও। ক্ষতি বা হিদায়াতের উপর রাসূল ﷺ-এর কোনো ক্ষমতা আয়াত অস্বীকার করে, আবার যে একটা জিনিস তাঁকে আলাদা করে, তার নামও বলে দেয়। বাণী একবার পৌঁছে গেলে প্রমাণ দাঁড়িয়ে যায়। কোনো শ্রোতা পরে বলতে পারবে না যে বাণী তার কাছে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Who Disobeys, Many Who Remain",
          "bn": "অবাধ্য একজন, চিরস্থায়ী অনেকে"
        },
        "p": [
          {
            "en": "The second half changes its subject, and al-Qurtubi notes three points of grammar. Inna after the fa' of the consequence takes kasra, fa-inna, because what follows that fa' is the opening of a new clause. Khalidina, abiding, is accusative as a circumstantial phrase, a hal. And it is plural, though the sentence began with the singular man, whoever, and lahu, for him. A sentence about one person ends with a crowd.",
            "bn": "আয়াতের দ্বিতীয় অংশে কর্তা বদলে যায়, আর কুরতুবী এখানে ব্যাকরণের তিনটি দিক দেখান। শর্তের জবাবের ফা-এর পরে ইন্না পড়া হয় যের দিয়ে, ফা-ইন্না, কারণ ওই ফা-এর পরে নতুন বাক্য শুরু হয়। খালিদীন, মানে চিরস্থায়ী, শব্দটা হাল হিসেবে মানসূব। আর শব্দটা বহুবচন, যদিও বাক্য শুরু হয়েছিল একবচন দিয়ে: মান, মানে যে কেউ, আর লাহু, মানে তার জন্য। একজনকে নিয়ে শুরু হওয়া বাক্য শেষ হয় অনেককে নিয়ে।"
          },
          {
            "en": "His explanation of the plural is that the meaning applies to everyone who does this. The pronoun first follows the singular form of man, then the plural sense it carries. So the verse begins with one person facing a choice and ends with a company sharing an outcome. Ibn Kathir glosses the closing words as no turning away from it and no way out of it; at-Tabari glosses them as remaining in it forever, without end.",
            "bn": "বহুবচনের কারণ হিসেবে কুরতুবী বলেন, অর্থটা খাটে এমন কাজ যে-ই করে তাদের প্রত্যেকের উপর। সর্বনাম প্রথমে মান শব্দের একবচন রূপ অনুসরণ করে, তারপর অনুসরণ করে এর ভেতরে থাকা বহুবচনের অর্থ। ফলে আয়াতের শুরুতে একজন মানুষ, সামনে একটা বাছাই। শেষে একটা দল, যাদের পরিণতি এক। শেষ শব্দগুলোর ব্যাখ্যায় ইবন কাসীর বলেন, সেখান থেকে তাদের সরে যাওয়ার পথ নেই, বেরোনোরও উপায় নেই। তাবারী বলেন, তাতে তারা থাকবে চিরকাল, যার কোনো শেষ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Disobedience Is Meant",
          "bn": "কোন অবাধ্যতার কথা"
        },
        "p": [
          {
            "en": "Who is meant by whoever disobeys Allah and His Messenger? The commentators fetched here read the clause within its setting, an address to people being called away from idols. At-Tabari: whoever disobeys Allah in what He commanded and forbade, and gives the lie to Him and His Messenger, rejecting His messages. Al-Baghawi adds a short clause: and did not believe. Al-Muyassar: whoever disobeys Allah and His Messenger and turns away from Allah's religion. Al-Qurtubi glosses the disobedience as being in tawhid and worship.",
            "bn": "'যে আল্লাহ ও তাঁর রাসূলের অবাধ্য হয়', এখানে কার কথা বলা হচ্ছে? যে তাফসীরগুলো দেখা হয়েছে, সেগুলো বাক্যটা পড়ে তার প্রেক্ষাপটে রেখে। প্রেক্ষাপট হলো মূর্তিপূজা থেকে ফিরে আসার দাওয়াত পাওয়া মানুষদের প্রতি সম্বোধন। তাবারীর ব্যাখ্যা: যে আল্লাহর আদেশ-নিষেধে তাঁর অবাধ্য হয়, তাঁকে ও তাঁর রাসূলকে মিথ্যা বলে, তাঁর রিসালাত অস্বীকার করে। বাগাভী ছোট্ট একটা কথা জুড়ে দেন: আর ঈমান আনেনি। মুয়াসসার বলে: যে আল্লাহ ও তাঁর রাসূলের অবাধ্য হয় আর আল্লাহর দ্বীন থেকে মুখ ফিরিয়ে নেয়। কুরতুবীর মতে অবাধ্যতাটা তাওহীদ আর ইবাদতের ব্যাপারে।"
          },
          {
            "en": "Al-Qurtubi then sets out two readings. In the first, stated in his own voice, the word abadan, forever, is evidence that the disobedience here is shirk. The second he introduces with it was said: the disobedience means sins other than shirk, and abiding forever carries an understood qualification, unless there is pardon or intercession reaches them; and those who leave the world upon faith, it adds, are inevitably reached by pardon. He refers the reader to his fuller treatment in Surat an-Nisa' and elsewhere.",
            "bn": "এরপর কুরতুবী দুটি পাঠ সামনে রাখেন। প্রথমটা তিনি বলেন নিজের ভাষায়: আবাদান, মানে চিরকাল, শব্দটাই প্রমাণ যে এখানে অবাধ্যতা মানে শিরক। দ্বিতীয়টা আনেন 'বলা হয়েছে' দিয়ে: অবাধ্যতা মানে শিরক ছাড়া অন্য গুনাহ। তখন 'চিরকাল থাকবে' কথাটার সঙ্গে একটা উহ্য শর্ত আছে, যদি না ক্ষমা আসে বা শাফাআত তাদের কাছে পৌঁছায়। এই পাঠ আরও বলে, যারা ঈমান নিয়ে দুনিয়া ছাড়ে, ক্ষমা তাদের কাছে পৌঁছাবেই। বিস্তারিত আলোচনার জন্য কুরতুবী পাঠককে সূরা নিসা ও অন্যান্য জায়গার দিকে ফিরিয়ে দেন।"
          },
          {
            "en": "As-Sa'di is direct: what is meant is disobedience that amounts to disbelief, as other decisive texts restrict it; mere disobedience does not require eternity in the Fire, as verses of the Qur'an and hadiths of the Prophet ﷺ show, and on this, he says, the early generations and the imams of this community agreed. Ibn Kathir frames the warning by its order in time: I convey to you Allah's message, so whoever disobeys after that has this recompense.",
            "bn": "সা'দী সরাসরি বলেন: এখানে উদ্দেশ্য সেই অবাধ্যতা যা কুফরের পর্যায়ে পৌঁছায়, অন্যান্য সুস্পষ্ট নস যেভাবে একে সীমিত করেছে। শুধু গুনাহ জাহান্নামে চিরকাল থাকা অনিবার্য করে না। কুরআনের আয়াত আর নবী ﷺ-এর হাদীস তা দেখায়, আর তাঁর কথায়, এ বিষয়ে সালাফ ও এই উম্মতের ইমামরা একমত হয়েছেন। ইবন কাসীর সতর্কবাণীটা দেখেন সময়ের ক্রম ধরে: আমি তোমাদের কাছে আল্লাহর রিসালাত পৌঁছে দিচ্ছি। এরপরও যে অবাধ্য হয়, তার প্রতিদান এটাই।"
          },
          {
            "en": "These are the commentators' readings, given in their names. The verse describes what the text describes, a warning in general terms about whoever disobeys after the message arrives, and it licenses nothing against any living person or community: it names no one, and it gives no reader the right to pass that sentence on a particular individual. In the commentators' framing its address is to whoever hears the message, and the person reading it now is among them.",
            "bn": "এগুলো তাফসীরকারদের পাঠ, তাঁদের নামেই বলা হলো। আয়াতটি শুধু তা-ই বর্ণনা করে যা এর ভাষায় আছে: বাণী পৌঁছানোর পরে যে অবাধ্য হয়, তার ব্যাপারে এক সাধারণ সতর্কবাণী। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। এখানে কারও নাম নেই। নির্দিষ্ট কোনো ব্যক্তির উপর এই রায় ঘোষণা করার অধিকারও কোনো পাঠককে দেওয়া হয়নি। তাফসীরকারদের পাঠে সম্বোধন তাদের প্রতি, যাদের কাছে বাণী পৌঁছেছে। এখন যিনি পড়ছেন, তিনিও তাদেরই একজন।"
          }
        ]
      },
      {
        "h": {
          "en": "Even a Single Verse",
          "bn": "একটি আয়াত হলেও"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it. A narration about conveying in general, not tied to this verse, is in Sahih al-Bukhari (3461), from 'Abdullah ibn 'Amr: The Prophet (ﷺ) said, \"Convey (my teachings) to the people even if it were a single sentence, and tell others the stories of Bani Israel (which have been taught to you), for it is not sinful to do so. And whoever tells a lie on me intentionally, will surely take his place in the (Hell) Fire.\"",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীরে এর সঙ্গে কোনো হাদীস যুক্ত করা হয়নি। সাধারণভাবে পৌঁছে দেওয়া নিয়ে একটি বর্ণনা আছে সহীহ বুখারীতে (৩৪৬১), যা এ আয়াতের সঙ্গে সম্পর্কিত নয়। আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: \"আমার পক্ষ থেকে পৌঁছে দাও, একটি আয়াত হলেও। আর বনী ইসরাঈল থেকে বর্ণনা করো, তাতে দোষ নেই। আর যে ইচ্ছাকৃতভাবে আমার নামে মিথ্যা বলে, সে যেন জাহান্নামে তার ঠিকানা বানিয়ে নেয়।\""
          },
          {
            "en": "The verse and the narration meet at one point. The Messenger's ﷺ duty in the verse is the whole message; the hearer's share in the hadith may be as small as a single verse, yet it must be passed on as it came, since the same narration closes by warning against lying about him. In both, conveying means faithfulness to what was received. Neither the verse nor the hadith makes the one who conveys answerable for what the hearer then decides.",
            "bn": "আয়াত আর হাদীস এক জায়গায় এসে মেলে। আয়াতে রাসূল ﷺ-এর দায়িত্ব পুরো বাণী। হাদীসে শ্রোতার ভাগ একটি আয়াতের মতো ছোটও হতে পারে, কিন্তু তা পৌঁছাতে হবে যেমন এসেছে তেমনই। কারণ একই বর্ণনা শেষ হয় তাঁর নামে মিথ্যা বলার বিরুদ্ধে সতর্ক করে। দুই জায়গাতেই পৌঁছে দেওয়া মানে যা পাওয়া গেছে তার প্রতি বিশ্বস্ততা। শ্রোতা পরে কী সিদ্ধান্ত নেবে, তার দায় যে পৌঁছে দেয় তার উপর আয়াতও চাপায় না, হাদীসও না।"
          },
          {
            "en": "For the reader, the two halves of 72:23 settle two burdens. The first is a burden we try to carry and cannot: the hearts of others, which at-Tabari places wholly in Allah's hand, guiding whom He wills. The second is a burden we try to set down and cannot: our own answer to a message that has already reached us. Delivered words, in as-Sa'di's phrase, establish the proof. Whether they become guidance lies between each hearer and his Lord.",
            "bn": "পাঠকের জন্য ৭২:২৩-এর দুই অংশ দুটি বোঝার হিসাব মিটিয়ে দেয়। প্রথমটা সেই বোঝা, যা আমরা বইতে চাই অথচ পারি না: অন্যের অন্তর। তাবারী তা পুরোপুরি আল্লাহর হাতে রাখেন, তিনি যাকে চান হিদায়াত দেন। দ্বিতীয়টা সেই বোঝা, যা আমরা নামিয়ে রাখতে চাই অথচ পারি না: যে বাণী আমাদের কাছে আগেই পৌঁছে গেছে, তার জবাব। সা'দীর ভাষায়, পৌঁছে দেওয়া কথাই প্রমাণ কায়েম করে। সেই কথা হিদায়াত হয়ে উঠবে কি না, তা প্রত্যেক শ্রোতা আর তার রবের মাঝের ব্যাপার।"
          }
        ]
      }
    ]
  },
  "72:25": {
    "sections": [
      {
        "h": {
          "en": "Asked to Name a Day",
          "bn": "দিন-তারিখের দাবি"
        },
        "p": [
          {
            "en": "Qul: say. The verse puts an answer in the mouth of the Prophet ﷺ, and as-Sa'di supplies the question behind it: say this to them if they ask you, when is this promise? Ma'arif al-Qur'an describes the request more fully. The disbelievers demanded that he show them the exact time and date on which the Resurrection would occur. At-Tabari names the listeners as the idolaters of his own people, and al-Muyassar also has him speak to these idolaters. Ibn Kathir hears a wider audience: Allah commands His Messenger ﷺ to say it to the people.",
            "bn": "কুল: বলুন। আয়াতটি নবী ﷺ-এর মুখে একটা জবাব তুলে দেয়। জবাবের পেছনের প্রশ্নটা ধরিয়ে দেন সা'দী: তারা যদি আপনাকে জিজ্ঞেস করে, এই প্রতিশ্রুতি কবে, তাহলে এ কথা বলুন। মাআরিফুল কুরআনে দাবিটার বিবরণ আরেকটু খোলা। কিয়ামত ঠিক কোন সময়ে, কোন তারিখে হবে, কাফিররা চেয়েছিল তিনি তা দেখিয়ে দিন। তাবারীর মতে শ্রোতা তাঁর নিজের কওমের মুশরিকরা। মুয়াসসারেও কথাটা এই মুশরিকদেরই বলা হচ্ছে। ইবন কাসীর শ্রোতার পরিধি আরও বড় করে দেখেন: আল্লাহ তাঁর রাসূল ﷺ-কে আদেশ করছেন মানুষকে এ কথা জানিয়ে দিতে।"
          },
          {
            "en": "The verse before it ended on a warning: when they see what they are promised, they will know whose helpers are weaker and whose number is smaller (72:24). As-Sa'di explains the seeing there as witnessing it with their own eyes and being certain that it is falling on them. A warning like that invites one question, and 72:25 meets it with eleven Arabic words that contain no date. The reason follows in the next verse, that Allah alone knows the unseen, and the reflection on 72:26 is given to it. This one stays with the answer.",
            "bn": "আগের আয়াতটি শেষ হয়েছিল সতর্কবাণী দিয়ে। যার প্রতিশ্রুতি তাদের দেওয়া হচ্ছে, তা যখন তারা দেখবে, তখন জানতে পারবে কার সাহায্যকারী দুর্বল আর কার সংখ্যা কম (৭২:২৪)। সেখানে 'দেখা' কথাটার ব্যাখ্যায় সা'দী বলেন, তারা তা নিজের চোখে দেখবে আর নিশ্চিত হয়ে যাবে যে তা তাদের উপরেই পড়ছে। এমন সতর্কবাণী শুনলে একটাই প্রশ্ন মাথায় আসে। ৭২:২৫ তার জবাব দেয় ১১টি আরবি শব্দে, আর তাতে কোনো তারিখ নেই। কারণটা আসে পরের আয়াতে: অদৃশ্যের জ্ঞান একমাত্র আল্লাহর। সে আলোচনা আছে ৭২:২৬-এর লেখায়। এই লেখা জবাবটুকু নিয়েই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Words of Not Knowing",
          "bn": "না জানার দুটি শব্দ"
        },
        "p": [
          {
            "en": "In adri. The little word in often means if, and a reader moving fast might hear a condition. Al-Qurtubi says that here it carries the meaning of ma or la, the words of negation, and he glosses the phrase la adri: I do not know. Al-Baghawi writes ma adri, and at-Tabari and al-Muyassar use the same words in their paraphrases. So the sentence opens with a plain denial. A search of the Qur'an finds in adri in only two other verses, 21:109 and 21:111, and there too it is the Prophet ﷺ who is told to speak.",
            "bn": "ইন আদরী। ছোট্ট শব্দ 'ইন' অনেক সময় 'যদি' বোঝায়। তাড়াহুড়া করে পড়লে এখানেও কেউ শর্ত ভেবে বসতে পারে। কুরতুবী বলেন, এখানে এর অর্থ মা অথবা লা, অর্থাৎ না-বাচক শব্দ। গোটা কথাটার অর্থ তিনি করেন লা আদরী: আমি জানি না। বাগাভী লেখেন মা আদরী, আর তাবারী ও মুয়াসসারও ব্যাখ্যায় ঠিক এই শব্দ দুটোই আনেন। বাক্যটা তাই শুরুই হয় সোজাসাপ্টা অস্বীকার দিয়ে। কুরআনে খুঁজলে ইন আদরী পাওয়া যায় আর মাত্র দুটি আয়াতে, ২১:১০৯ ও ২১:১১১। সেখানেও কথাটা বলতে বলা হয়েছে নবী ﷺ-কেই।"
          },
          {
            "en": "Al-Qurtubi then widens the sentence, still in the first person. No one, he writes, knows the time when the punishment comes down or the time when the Hour stands except Allah; it is unseen, and I know nothing of it except what Allah makes known to me. The limit and the gift are stated together. At-Tabari's paraphrase keeps another distinction clear: I do not know whether what your Lord promises you is near. The one who speaks and the one who promises are not the same, and the time belongs with the promise.",
            "bn": "এরপর কুরতুবী বাক্যটা আরও খুলে দেন, বক্তার মুখের ভাষাতেই। তিনি লেখেন, আযাব কখন নামবে আর কিয়ামত কখন কায়েম হবে, আল্লাহ ছাড়া কেউ তা জানে না। এ হলো গায়েব, আর আল্লাহ আমাকে যতটুকু জানান তার বাইরে এর কিছুই আমি জানি না। সীমা আর দান, দুটোর কথাই এক নিশ্বাসে বলা হলো। তাবারীর ব্যাখ্যায় আরেকটা তফাত পরিষ্কার থাকে: তোমাদের রব তোমাদের যার প্রতিশ্রুতি দিচ্ছেন, তা কাছে কি না আমি জানি না। কথা বলছেন একজন, প্রতিশ্রুতি আরেকজনের। আর সময়টা প্রতিশ্রুতি যাঁর, তাঁরই হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Promise Is Meant?",
          "bn": "কোন প্রতিশ্রুতির কথা?"
        },
        "p": [
          {
            "en": "Ma tu'adun, what you are promised, is left without a name, and the commentators fill it differently. At-Tabari puts two things in it together: the punishment and the standing of the Hour. Al-Qurtubi gives the standing of the Hour, then adds, under the words it is said, the punishment of this world. Al-Baghawi has the punishment first and, under it is said, the Resurrection. Al-Muyassar speaks only of the punishment, and Ibn Kathir only of the time of the Hour. None of them argues against the others here, and this reflection does not choose for them.",
            "bn": "মা তূআদূন, যার প্রতিশ্রুতি তোমাদের দেওয়া হচ্ছে। জিনিসটার নাম আয়াতে নেই, তাফসীরকারেরা তা একেকভাবে পূরণ করেন। তাবারী দুটি জিনিস একসঙ্গে রাখেন: আযাব আর কিয়ামত কায়েম হওয়া। কুরতুবী বলেন কিয়ামত কায়েম হওয়া, তারপর 'বলা হয়' কথাটি দিয়ে যোগ করেন দুনিয়ার আযাব। বাগাভী আগে আনেন আযাব, আর 'বলা হয়' দিয়ে আনেন কিয়ামত। মুয়াসসারে আছে শুধু আযাবের কথা, ইবন কাসীরে শুধু কিয়ামতের সময়ের কথা। এখানে কেউ কারও মতের বিরুদ্ধে যুক্তি দেননি, আর এ লেখাও তাঁদের হয়ে কোনোটা বেছে নিচ্ছে না।"
          },
          {
            "en": "On 72:24, which speaks of the same promise in the third person, al-Qurtubi is more exact: the punishment of the Hereafter, or the punishment of this world, which is the killing at Badr. Al-Baghawi and Ibn Kathir, on that verse, both name the Day of Resurrection. The choice changes what near would mean. On one reading the listeners might live to see the day; on the other it is the end of the world itself. The answer given to the Prophet ﷺ fits either one, for al-Qurtubi places the time of both, the punishment and the Hour, with Allah alone.",
            "bn": "৭২:২৪-এ একই প্রতিশ্রুতির কথা এসেছে 'তাদের' বলে। সেখানে কুরতুবী আরও নির্দিষ্ট করে বলেন: আখিরাতের আযাব, অথবা দুনিয়ার আযাব, আর তা হলো বদরে নিহত হওয়া। ওই আয়াতে বাগাভী ও ইবন কাসীর দুজনেই বলেন কিয়ামতের দিনের কথা। কোন অর্থটা নেওয়া হচ্ছে, তার উপর নির্ভর করে 'কাছে' মানে কী। এক অর্থে শ্রোতারা হয়তো বেঁচে থাকতেই দিনটা দেখবে। অন্য অর্থে সেটা খোদ দুনিয়ার শেষ। নবী ﷺ-কে শেখানো জবাব দুটোতেই খাটে। কারণ কুরতুবীর কথায় আযাব আর কিয়ামত, দুটোরই সময় জানেন একমাত্র আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Span That Has a Limit",
          "bn": "যে মেয়াদের সীমা আছে"
        },
        "p": [
          {
            "en": "The other possibility is amad. Al-Qurtubi explains it as an end-point and a fixed term, ghaya and ajal; al-Baghawi has the same two words and adds that its length is drawn out. As-Sa'di says a long ghaya. Ibn Kathir and al-Muyassar say simply a long period. At-Tabari's gloss is the fullest: a known end-point whose span is long. Four of the six keep the word for an end inside their explanation. So even the far side of the question is not never. It is a long wait with a limit already set to it.",
            "bn": "অন্য সম্ভাবনাটার নাম আমাদ। কুরতুবীর ব্যাখ্যায় এর মানে শেষ সীমা ও নির্ধারিত মেয়াদ, গায়াহ আর আজাল। বাগাভীও এই দুটি শব্দই আনেন, সঙ্গে বলেন এর দৈর্ঘ্য লম্বা। সা'দী বলেন লম্বা গায়াহ। ইবন কাসীর ও মুয়াসসার সোজা কথায় বলেন দীর্ঘ সময়। সবচেয়ে ভরাট অর্থ তাবারীর: জানা এক শেষ সীমা, যার সময়কাল দীর্ঘ। এই ৬ জনের মধ্যে ৪ জনই ব্যাখ্যার ভেতরে শেষ সীমার শব্দটা রেখেছেন। তাই প্রশ্নের দূরের দিকটাও 'কখনো না' নয়। সে অপেক্ষা লম্বা, কিন্তু তার সীমা আগেই বাঁধা।"
          },
          {
            "en": "The wording has its own shape. In the twin clause at 21:109 the pair is near or far. Here the first half is near, and the second is a verb with a doer: or my Lord will set a term for it. If there is a delay, someone sets it. And the one who says he does not know calls Him rabbi, my Lord. Al-Qurtubi notes that most reciters read the word with a still ya, while the two reciters of the Haramayn and Abu 'Amr read it with a fatha, rabbiya. He mentions no change of meaning.",
            "bn": "বাক্যের গড়নটাও খেয়াল করার মতো। ২১:১০৯-এ প্রায় একই কথায় জোড়াটা ছিল কাছে অথবা দূরে। এখানে প্রথম অর্ধেক 'কাছে', আর দ্বিতীয় অর্ধেকে আছে একটা কাজ আর তার কর্তা: নাকি আমার রব তার জন্য মেয়াদ ঠিক করবেন। দেরি যদি হয়, তা আপনা-আপনি হয় না, একজন তা ঠিক করেন। আর যিনি বলছেন জানি না, তিনিই তাঁকে ডাকছেন রাব্বী, আমার রব। কুরতুবী জানান, বেশির ভাগ কারী শব্দটি পড়েন সাকিন ইয়া দিয়ে। আর দুই হারামের দুই কারী ও আবু আমর পড়েন যবর দিয়ে, রাব্বিয়া। এতে অর্থ বদলায়, এমন কিছু তিনি বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Date Withheld, Coming Assured",
          "bn": "তারিখ গোপন, আসা নিশ্চিত"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an sums the verse up in one line: it was not for him to say when the threatened punishment would come, \"but come it must.\" The verse itself bears this out by what it leaves open. The question it allows is whether the promise is near or has been given a term. It does not list, as a third possibility, that nothing will come. As-Sa'di ends his short note in the same place, that the knowledge of it is with Allah. An event whose time is known to Him is an event that has a time.",
            "bn": "মাআরিফুল কুরআন আয়াতটির সার বলে এক লাইনে: যে আযাবের হুঁশিয়ারি দেওয়া হয়েছে তা কখন আসবে, সেটা বলা তাঁর কাজ নয়, তবে তা আসবেই। আয়াত কোন প্রশ্নটা খোলা রাখছে, সেদিকে তাকালেও এটা বোঝা যায়। প্রশ্ন শুধু এটুকু: জিনিসটা কাছে, নাকি তাকে মেয়াদ দেওয়া হয়েছে। কিছুই আসবে না, এমন তৃতীয় কোনো সম্ভাবনার নাম সেখানে নেই। সা'দীও তাঁর ছোট্ট টীকা শেষ করেন এ জায়গাতেই: এর জ্ঞান আল্লাহর কাছে। যে ঘটনার সময় তাঁর জানা, সে ঘটনার একটা সময় আছে।"
          },
          {
            "en": "The same words, ma tu'adun, stand in three other verses with an assurance attached. What you are promised is surely coming, says 6:134. It is surely true, says 51:5. It is surely going to happen, says 77:7. The commentaries read here do not bring these verses in; setting the wording side by side is this article's own comparison. Read together, the three speak of whether and 72:25 speaks of when. The Prophet ﷺ is told to give a firm yes to the first and to leave the second with his Lord.",
            "bn": "মা তূআদূন কথাটা আরও তিনটি আয়াতে এসেছে, প্রতিবার নিশ্চয়তা সঙ্গে নিয়ে। ৬:১৩৪ বলছে, তোমাদের যার প্রতিশ্রুতি দেওয়া হচ্ছে তা অবশ্যই আসছে। ৫১:৫ বলছে, তা অবশ্যই সত্য। ৭৭:৭ বলছে, তা অবশ্যই ঘটবে। এখানে পড়া তাফসীরগুলো এই আয়াতগুলো আনেনি। শব্দগুলো পাশাপাশি রেখে তুলনাটা এ লেখার নিজের। একসঙ্গে পড়লে দেখা যায়, ওই তিনটি বলছে হবে কি না, আর ৭২:২৫ বলছে কবে হবে। প্রথমটার জবাবে নবী ﷺ-কে শেখানো হয়েছে দৃঢ় হ্যাঁ। দ্বিতীয়টা তিনি ছেড়ে দেন তাঁর রবের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rumour Tested by a Verse",
          "bn": "আয়াতের কষ্টিপাথরে এক গুজব"
        },
        "p": [
          {
            "en": "Ibn Kathir puts the verse to work. He takes it as evidence against a report, passed around by many who did not know better, that set a limit on the time left, and he calls that report baseless. What he says of it is told in the reflection on 72:26, so it is not repeated here. One point belongs to this verse: the proof he offers is 72:25 itself. A saying that puts a ceiling on the time cannot come from the one told to say that he does not know.",
            "bn": "ইবন কাসীর আয়াতটিকে কাজে লাগান। না-জানা অনেক লোকের মুখে মুখে একটা বর্ণনা ঘুরত, যা বাকি সময়ের একটা সীমা বেঁধে দেয়। এ আয়াতকে তিনি তার বিরুদ্ধে দলিল হিসেবে আনেন, আর বর্ণনাটিকে বলেন ভিত্তিহীন। এ নিয়ে তাঁর কথা আছে ৭২:২৬-এর লেখায়, তাই এখানে আর বলা হলো না। এ আয়াতের ভাগে পড়ে একটা কথাই: তাঁর দলিলটা খোদ ৭২:২৫। যাঁকে বলতে বলা হয়েছে আমি জানি না, সময়ের সীমা বেঁধে দেওয়া কথা তাঁর হতে পারে না।"
          },
          {
            "en": "His method is worth keeping. He asks two things of the report: does it agree with what the Qur'an has the Prophet ﷺ say, and is it found in any of the books? It fails both. Nothing in this needs a specialist's tools to imitate. Whoever receives a message giving the year of the end can put the same two questions to it before sending it on. The verse has already told him what the Prophet ﷺ answered when people wanted exactly that kind of information.",
            "bn": "তাঁর যাচাইয়ের ধরনটা মনে রাখার মতো। বর্ণনাটাকে তিনি দুটো প্রশ্ন করেন। কুরআন নবী ﷺ-কে দিয়ে যা বলিয়েছে, তার সঙ্গে এটা মেলে কি? আর কোনো কিতাবে এটা আছে কি? দুটোতেই এটা আটকে যায়। এভাবে যাচাই করতে বিশেষজ্ঞ হওয়া লাগে না। দুনিয়া কোন সালে শেষ হবে, এমন বার্তা কারও হাতে এলে পাঠানোর আগে সে-ও এই দুই প্রশ্ন করতে পারে। ঠিক এ ধরনের খবরই মানুষ চেয়েছিল, আর নবী ﷺ কী জবাব দিয়েছিলেন, আয়াতটি তা আগেই জানিয়ে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Asked in Return",
          "bn": "পাল্টা যে প্রশ্ন করেছিলেন"
        },
        "p": [
          {
            "en": "Ibn Kathir says the Prophet ﷺ used to be asked about the time of the Hour and would not answer it, and he recalls two occasions. In the first Jibril (AS) came in the form of a bedouin, and the reply was that the one asked knew no more of it than the one asking. The narration is in al-Bukhari (50), and its wording is in the reflection on 41:47. The scene suits this verse closely. An angel puts the question, a messenger receives it, and the answer still comes to this: I do not know.",
            "bn": "ইবন কাসীর বলেন, নবী ﷺ-কে কিয়ামতের সময় নিয়ে জিজ্ঞেস করা হতো, আর তিনি তার জবাব দিতেন না। এরপর তিনি দুটি ঘটনা মনে করিয়ে দেন। প্রথমটিতে জিবরীল (আঃ) এসেছিলেন এক বেদুইনের বেশে। জবাব ছিল, যাঁকে জিজ্ঞেস করা হচ্ছে তিনি এ বিষয়ে প্রশ্নকারীর চেয়ে বেশি জানেন না। বর্ণনাটি বুখারীতে আছে (৫০), পুরো ভাষ্য পাবেন ৪১:৪৭-এর লেখায়। দৃশ্যটা এ আয়াতের সঙ্গে খুব মেলে। প্রশ্ন করছেন একজন ফেরেশতা, শুনছেন একজন রাসূল, তবু জবাবের সারকথা সেই একই: আমি জানি না।"
          },
          {
            "en": "In the second a man asked when the Hour would be, and the question came back to him changed: what had he made ready for it? He had little extra worship to offer, only that he loved Allah and His Messenger, and he was told he would be with those he loved. The wording is in the reflection on 42:17 (al-Bukhari 6171). Ibn Kathir ends the story with Anas (RA) recalling how nothing had gladdened the Muslims as this did, a joy al-Bukhari also records (3688, at 18:18). The man asked for a date and left with something better to hold.",
            "bn": "দ্বিতীয় ঘটনায় এক লোক জানতে চেয়েছিল কিয়ামত কবে। প্রশ্নটা তার কাছেই ফিরে এল অন্য চেহারায়: এর জন্য সে কী তৈরি করেছে? দেখানোর মতো বাড়তি ইবাদত তার তেমন ছিল না, ছিল শুধু আল্লাহ ও তাঁর রাসূলের প্রতি ভালোবাসা। তাকে জানানো হলো, যাদের সে ভালোবাসে, সে তাদের সঙ্গেই থাকবে। পুরো ভাষ্য আছে ৪২:১৭-এর লেখায় (বুখারী ৬১৭১)। ইবন কাসীর ঘটনাটা শেষ করেন আনাস (রাঃ)-এর স্মৃতি দিয়ে: এ কথায় মুসলমানরা যত খুশি হয়েছিল, আর কিছুতে তত হয়নি। এ আনন্দের কথা বুখারীতেও আছে (৩৬৮৮, দেখুন ১৮:১৮)। লোকটা চেয়েছিল তারিখ, ফিরল তার চেয়ে দামি কিছু নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Today, Without a Calendar",
          "bn": "তারিখ না জেনেই পথ চলা"
        },
        "p": [
          {
            "en": "This should be said plainly. In at-Tabari's reading the verse is addressed to the idolaters among the Prophet's ﷺ own people, and it describes the answer he was told to give them. It licenses nothing against any living person or community. No one may take it up to tell a neighbour, a town or a nation that their punishment is close, for that is the very knowledge he was told to say he did not have. The commentaries read here report no particular occasion for its revelation, so none is given.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাবারীর ব্যাখ্যায় আয়াতটি নবী ﷺ-এর নিজের কওমের মুশরিকদের উদ্দেশে, আর তাদের কী জবাব দিতে হবে, এতে তা-ই বলা আছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এটা হাতে নিয়ে কেউ কোনো প্রতিবেশী, শহর বা জাতিকে বলতে পারে না যে তাদের আযাব কাছে এসে গেছে। কারণ ঠিক এই জ্ঞানটাই তাঁর নেই বলে তাঁকে জানাতে বলা হয়েছে। এখানে পড়া তাফসীরগুলোতে নাযিলের বিশেষ কোনো ঘটনার উল্লেখ নেই, তাই এখানেও দেওয়া হলো না।"
          },
          {
            "en": "For the reader the verse leaves two habits. One is of the tongue: to say I do not know when that is the truth, as the best of people was commanded to say it aloud. The other is of the heart: not to let a long term do its slow damage. The word amad returns in 57:16, of people over whom the span grew long until their hearts hardened. Near or distant, the promise asks the same thing of today. What would I put right this evening if I stopped asking how long I have?",
            "bn": "পাঠকের জন্য আয়াতটি দুটি অভ্যাস রেখে যায়। একটা জিহ্বার: সত্যিই না জানলে বলা, আমি জানি না। মানুষের মধ্যে যিনি সেরা, তাঁকেও এ কথা মুখ ফুটে বলতে আদেশ করা হয়েছিল। অন্যটা মনের: লম্বা মেয়াদ যেন ভেতরটা একটু একটু করে নষ্ট না করে। আমাদ শব্দটা আবার আসে ৫৭:১৬-তে, এমন লোকদের কথায় যাদের উপর সময় দীর্ঘ হতে হতে মন শক্ত হয়ে গিয়েছিল। প্রতিশ্রুতি কাছে হোক বা দূরে, আজকের কাছে তার দাবি একটাই। আর কত সময় আছে, এ প্রশ্ন ছেড়ে দিলে আজ সন্ধ্যায় আমি কোন জিনিসটা ঠিক করতাম?"
          }
        ]
      }
    ]
  },
  "72:26": {
    "sections": [
      {
        "h": {
          "en": "An Answer to the Question When",
          "bn": "‘কবে’ প্রশ্নের জবাব"
        },
        "p": [
          {
            "en": "Surah al-Jinn closes with a run of commands, each opening with qul, say. The Prophet ﷺ is to say that he calls on his Lord alone (72:20), that he holds no power to bring them harm or right guidance (72:21), and that his task is only to convey (72:23). Then, after the warning that the deniers will at last see what they are promised (72:24), comes 72:25: say, I do not know whether what you are promised is near, or whether my Lord will set a long term for it.",
            "bn": "সূরা জিনের শেষ অংশে পরপর কয়েকটি আদেশ, প্রতিটির শুরু কুল দিয়ে, মানে বলো। নবী ﷺ বলবেন, তিনি শুধু তাঁর রবকেই ডাকেন (৭২:২০)। তাদের ক্ষতি করার বা সঠিক পথে আনার কোনো ক্ষমতা তাঁর হাতে নেই (৭২:২১)। তাঁর কাজ কেবল পৌঁছে দেওয়া (৭২:২৩)। অস্বীকারকারীরা অবশেষে প্রতিশ্রুত জিনিস নিজের চোখে দেখবে, এই সতর্কবাণীর (৭২:২৪) পর আসে ৭২:২৫: বলো, তোমাদের যার প্রতিশ্রুতি দেওয়া হয়েছে তা কাছে, নাকি আমার রব তার জন্য দীর্ঘ মেয়াদ ঠিক করবেন, আমি জানি না।"
          },
          {
            "en": "Verse 72:26 gives the reason for that admission. Ma'arif al-Qur'an calls it the proof of the preceding verse: the Prophet ﷺ does not know whether the promised day is close because Allah alone is the Knower of the unseen. The Muyassar reads the passage the same way, running 72:25 straight into 72:26. Ibn Kathir, commenting on 72:25, draws a practical point from it: the verse shows that a report circulated among the ignorant, that the Prophet would not remain beneath the earth more than a thousand years, is a baseless lie, one he says he had not seen in any of the books.",
            "bn": "এই স্বীকারোক্তির কারণটাই বলে ৭২:২৬। মাআরিফুল কুরআন একে আগের আয়াতের দলিল বলেছে। প্রতিশ্রুত দিনটি কাছে কি না, নবী ﷺ তা জানেন না, কারণ গায়েবের জ্ঞান কেবল আল্লাহর। মুয়াসসারও অংশটা এভাবেই পড়ে, ৭২:২৫ থেকে সোজা চলে যায় ৭২:২৬-এ। ইবন কাসীর ৭২:২৫-এর আলোচনায় এখান থেকে একটা কাজের কথা বের করেন। অজ্ঞ লোকদের মুখে একটা বর্ণনা ঘোরে যে নবী মাটির নিচে এক হাজার বছরের বেশি থাকবেন না। তাঁর মতে এ আয়াতই প্রমাণ করে, বর্ণনাটি ভিত্তিহীন মিথ্যা। তিনি বলেন, কোনো কিতাবেই তিনি এটা দেখেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Words, One Closed Door",
          "bn": "সাত শব্দে বন্ধ দরজা"
        },
        "p": [
          {
            "en": "The verse is seven Arabic words: 'alimu l-ghaybi fa-la yuzhiru 'ala ghaybihi ahada, Knower of the unseen, and He does not disclose His unseen to anyone. Al-Qurtubi and al-Baghawi both explain why 'alim stands in the nominative. It describes rabbi, my Lord, at the end of 72:25. Or, as a second view that both record with the word qila, it is said, an unstated huwa, He, stands before it, so that the sentence begins afresh: He is the Knower of the unseen.",
            "bn": "আয়াতটি আরবিতে সাতটি শব্দ: আলিমুল গাইবি ফালা ইউযহিরু আলা গাইবিহী আহাদা। অর্থ: তিনি অদৃশ্যের জ্ঞানী, আর নিজের অদৃশ্য তিনি কারও কাছে প্রকাশ করেন না। আলিম শব্দটি কেন পেশযুক্ত, কুরতুবী ও বাগাভী দুজনেই তা ব্যাখ্যা করেছেন। এক ব্যাখ্যায় শব্দটি ৭২:২৫-এর শেষে আসা রাব্বী (আমার রব) শব্দের বিশেষণ। দ্বিতীয় মতটিও দুজনে এনেছেন, তবে 'কীলা' (বলা হয়) শব্দ দিয়ে। সে মতে এর আগে একটা উহ্য হুয়া (তিনি) আছে, ফলে বাক্যটা নতুন করে শুরু হয়: তিনিই অদৃশ্যের জ্ঞানী।"
          },
          {
            "en": "On the word ghayb itself the commentators are brief and agree. At-Tabari explains the Knower of the unseen as the Knower of what is absent from the sight of His creatures, so that they have not seen it. Al-Qurtubi's definition is shorter still: the unseen is what is absent from the servants, and he sends the reader back to his fuller treatment in Surah al-Baqarah. Al-Baghawi glosses the verb yuzhiru with yutli'u: He does not let anyone look upon His unseen.",
            "bn": "গাইব শব্দটি নিয়ে মুফাসসিররা কথা বলেন সংক্ষেপে, আর তাঁরা একমত। তাবারী বলেন, অদৃশ্যের জ্ঞানী মানে তিনি সেসব জানেন, যা তাঁর সৃষ্টির চোখের আড়ালে, যা তারা কখনো দেখেনি। কুরতুবীর সংজ্ঞা আরও ছোট: বান্দাদের কাছ থেকে যা গোপন, তা-ই গাইব। বিস্তারিত আলোচনার জন্য তিনি পাঠককে সূরা বাকারায় ফিরে যেতে বলেন। বাগাভী ইউযহিরু ক্রিয়াটির অর্থ করেন ইউতলিউ দিয়ে। অর্থাৎ নিজের অদৃশ্যে তিনি কাউকে উঁকি দিতে দেন না।"
          },
          {
            "en": "Ma'arif al-Qur'an takes up two finer points. The article in al-ghayb, it says, citing Ruh al-Ma'ani, is the kind that takes in the whole genus: Allah knows every kind of the unseen and all its classes. And in ghaybihi, His unseen, the pronoun returns to Allah and underlines that the unseen is His own. What the verse negates, on this reading, is total knowledge of the unseen for anyone besides Allah, an attribute Ma'arif calls specific to Him alone.",
            "bn": "মাআরিফুল কুরআন আরও দুটি সূক্ষ্ম দিক তুলে ধরে। রুহুল মাআনীর বরাত দিয়ে গ্রন্থটি বলে, আল-গাইব শব্দের আলিফ-লাম পুরো জিনস বা প্রকারকে শামিল করে। মানে অদৃশ্যের সব ধরন, সব শ্রেণি আল্লাহ জানেন। আর গাইবিহী (তাঁর অদৃশ্য) শব্দের সর্বনামটি আল্লাহর দিকে ফেরে, তাতে জোর পড়ে যে অদৃশ্য তাঁরই নিজের। এই ব্যাখ্যায় আয়াতটি আল্লাহ ছাড়া আর কারও পূর্ণ অদৃশ্যজ্ঞান অস্বীকার করে। মাআরিফের ভাষায় এ গুণ কেবল তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "From Ibn 'Abbas to as-Sa'di",
          "bn": "ইবন আব্বাস থেকে সা'দী"
        },
        "p": [
          {
            "en": "At-Tabari paraphrases the verse with its exception attached: He does not disclose His unseen to anyone, so that he would know it or be shown it, except a messenger He approves, for to him He discloses what He wills of it. The people of interpretation, he adds, said the same, and he gives two early authorities. Through a chain reaching Ibn 'Abbas, he records that Allah taught the messengers, out of the unseen, the revelation, and disclosed to them through it His unseen and what He decrees, which none but He knows.",
            "bn": "তাবারী আয়াতটির ব্যাখ্যা করেন ব্যতিক্রমসহ। তিনি নিজের অদৃশ্য কারও কাছে প্রকাশ করেন না, যাতে সে তা জানতে বা দেখতে পায়। ব্যতিক্রম শুধু সেই রাসূল, যাকে তিনি পছন্দ করেন। তাঁর কাছে তিনি এর যতটুকু চান প্রকাশ করেন। তাবারী বলেন, তাফসীরবিদরাও একই কথা বলেছেন। এরপর তিনি প্রথম যুগের দুজন আলিমের বক্তব্য আনেন। ইবন আব্বাস পর্যন্ত পৌঁছানো এক সনদে তিনি বর্ণনা করেন: আল্লাহ রাসূলদের ওহি শিখিয়েছেন, আর ওহি অদৃশ্যেরই অংশ। সেই ওহির মাধ্যমে তাঁদের সামনে খুলে দিয়েছেন নিজের অদৃশ্য আর নিজের ফয়সালা, যা তিনি ছাড়া কেউ জানে না।"
          },
          {
            "en": "From Qatadah, at-Tabari records a single sentence: He chooses them, and lets them see whatever of the unseen He wills. As-Sa'di puts the weight on the first half of the verse. He does not disclose His unseen to anyone of the creation; rather, says as-Sa'di, Allah alone holds knowledge of what lies within hearts, of secrets and of the unseen. On his reading, the hidden intention of a heart belongs to the unseen as surely as anything distant in time or place.",
            "bn": "কাতাদা থেকে তাবারী একটিমাত্র বাক্য আনেন: তিনি তাঁদের বাছাই করেন, আর অদৃশ্যের যতটুকু চান তাঁদের দেখান। সা'দী জোর দেন আয়াতের প্রথম অংশে। সৃষ্টির কারও কাছে তিনি নিজের অদৃশ্য প্রকাশ করেন না। বরং, সা'দী বলেন, অন্তরের ভেতরের কথা, গোপন রহস্য আর অদৃশ্যের জ্ঞান একমাত্র আল্লাহর। তাঁর এই ব্যাখ্যায় মনের লুকানো নিয়তও অদৃশ্যের অংশ। সময় বা স্থানের দিক থেকে দূরের কোনো জিনিস যেমন অদৃশ্য, মানুষের মনের ভেতরটাও তেমনি।"
          },
          {
            "en": "Ibn Kathir reads the verse beside the Throne Verse, where creatures encompass nothing of His knowledge except what He wills (2:255). In the same way, he says, Allah states here that He knows the unseen and the seen, and that none of His creation is given sight of any of His knowledge except what He Himself has shown. The Muyassar's gloss is the plainest of all: He knows what is hidden from sight, and discloses His unseen to none of His creation except those He has chosen for His message.",
            "bn": "ইবন কাসীর আয়াতটি পড়েন আয়াতুল কুরসীর পাশে রেখে, যেখানে বলা হয়েছে, তিনি যা চান তা ছাড়া তাঁর জ্ঞানের কিছুই সৃষ্টি আয়ত্ত করতে পারে না (২:২৫৫)। তিনি বলেন, এখানেও আল্লাহ জানাচ্ছেন যে তিনি দৃশ্য ও অদৃশ্য সবই জানেন। আর তিনি নিজে যা দেখান, তা ছাড়া তাঁর জ্ঞানের কোনো অংশ সৃষ্টির কেউ দেখতে পায় না। মুয়াসসারের ব্যাখ্যা সবচেয়ে সরল। চোখের আড়ালে যা আছে, তিনি তা জানেন। নিজের রিসালাতের জন্য যাদের বেছে নিয়েছেন, তারা ছাড়া সৃষ্টির কারও কাছে তিনি নিজের অদৃশ্য প্রকাশ করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Exception the Next Verse States",
          "bn": "পরের আয়াতের ব্যতিক্রম"
        },
        "p": [
          {
            "en": "The sentence does not stop where the verse ends. The next words, in 72:27, are illa mani rtada min rasul: except a messenger whom He approves. At-Tabari and Ibn Kathir both quote the exception as part of the same sentence, and 72:26 cannot be read rightly without it. What follows in 72:27 and 72:28, the guards set before and behind the messenger and the knowledge that the messages were delivered, belongs to those verses and is not pursued here.",
            "bn": "আয়াত যেখানে শেষ, বাক্য সেখানে থামে না। ৭২:২৭-এর শুরুর কথাগুলো হলো ইল্লা মানির তাদা মির রাসূল: তবে সেই রাসূল ছাড়া, যাকে তিনি পছন্দ করেন। তাবারী ও ইবন কাসীর দুজনেই ব্যতিক্রমটাকে একই বাক্যের অংশ হিসেবে উদ্ধৃত করেন। এটা বাদ দিয়ে ৭২:২৬ ঠিকভাবে বোঝা যায় না। এরপর ৭২:২৭ ও ৭২:২৮-এ আসে রাসূলের সামনে-পেছনে পাহারাদার রাখার কথা, আর বাণী যে ঠিকঠাক পৌঁছেছে তা জানার কথা। সেগুলো ওই আয়াতগুলোরই আলোচনা, এখানে আমরা সেদিকে যাচ্ছি না।"
          },
          {
            "en": "Why make an exception at all? Al-Qurtubi answers that messengers are supported by miracles, and among these is telling of some hidden things, citing the words of 'Isa (AS): I inform you of what you eat and what you store in your houses (3:49). Al-Baghawi gives the same reason: a messenger's prophethood is shown by the miracle of his informing about the unseen. Al-Qurtubi also records, from the scholars, that He entrusted the approved messengers with what He willed of His unseen by way of revelation, as a true sign of their prophethood.",
            "bn": "ব্যতিক্রম রাখা হলো কেন? কুরতুবীর জবাব: আল্লাহ রাসূলদের মুজিযা দিয়ে সাহায্য করেন, আর তার একটা হলো কিছু গোপন বিষয়ের খবর দেওয়া। দলিল হিসেবে তিনি আনেন ঈসা (আঃ)-এর কথা: তোমরা কী খাও আর ঘরে কী জমা রাখো, আমি তা বলে দিই (৩:৪৯)। বাগাভীও একই কারণ দেন। অদৃশ্যের খবর দেওয়ার মুজিযা দিয়েই রাসূলের নবুওয়াত প্রমাণ হয়। কুরতুবী আলিমদের বরাতে আরও বলেন, আল্লাহ যে রাসূলদের পছন্দ করেছেন, ওহির মাধ্যমে তাঁদের কাছে নিজের অদৃশ্যের যতটুকু চেয়েছেন আমানত রেখেছেন। এটা তাঁদের নবুওয়াতের সত্য নিদর্শন।"
          },
          {
            "en": "Ma'arif al-Qur'an sees the exception as closing off a misreading. Someone without understanding might conclude from 72:26 that the Prophet ﷺ had no knowledge of the unseen at all, and then ask how he could be a messenger. Allah reveals to a messenger, it says, thousands of secrets of the unseen, and no one to whom revelation does not come can be a prophet. As-Sa'di, on 72:27, adds a measure to the gift: He tells the messenger what His wisdom requires Him to tell.",
            "bn": "মাআরিফুল কুরআনের মতে ব্যতিক্রমটা একটা ভুল বোঝার পথ বন্ধ করে। বুঝ কম এমন কেউ ৭২:২৬ পড়ে ভাবতে পারত, নবী ﷺ অদৃশ্যের কিছুই জানতেন না। তখন প্রশ্ন উঠত, তাহলে তিনি রাসূল হলেন কী করে? মাআরিফ বলে, আল্লাহ রাসূলকে ওহির মাধ্যমে অদৃশ্যের হাজারো রহস্য জানান। যার কাছে ওহি আসে না, সে নবী হতে পারে না। ৭২:২৭-এর আলোচনায় সা'দী এই দানের একটা মাপও বলে দেন। তাঁর হিকমত যতটুকু জানানো দাবি করে, রাসূলকে তিনি ততটুকুই জানান।"
          }
        ]
      },
      {
        "h": {
          "en": "Shown a Part, Never the Whole",
          "bn": "অংশ দেখান, পুরোটা কখনো নয়"
        },
        "p": [
          {
            "en": "The exception is not a handing over of the whole. At-Tabari and al-Qurtubi both say the messenger is shown ma yasha', what He wills; the Muyassar says He acquaints them with ba'd al-ghayb, some of the unseen. Ma'arif al-Qur'an draws the line in so many words: the verse affirms total knowledge of the unseen for Allah and negates such total knowledge for anyone else. The messenger knows what he is told, when he is told it, and that is why 72:25 could say, I do not know.",
            "bn": "ব্যতিক্রম মানে পুরো জ্ঞান তুলে দেওয়া নয়। তাবারী ও কুরতুবী দুজনেই বলেন, রাসূলকে দেখানো হয় মা ইয়াশা, অর্থাৎ তিনি যতটুকু চান। মুয়াসসার বলে, তিনি তাঁদের জানান বা'দাল গাইব, অদৃশ্যের কিছু অংশ। মাআরিফুল কুরআন সীমাটা স্পষ্ট করেই টানে। আয়াতটি পূর্ণ অদৃশ্যজ্ঞান আল্লাহর জন্য সাব্যস্ত করে, আর অন্য সবার জন্য তা অস্বীকার করে। রাসূল ততটুকুই জানেন, যতটুকু তাঁকে জানানো হয়, যখন জানানো হয়। এ কারণেই ৭২:২৫-এ বলা সম্ভব হয়েছে: আমি জানি না।"
          },
          {
            "en": "Who is the messenger meant? Here the sources part ways. Al-Qurtubi reports from Sa'id ibn Jubayr that the approved messenger is Jibril (AS), then calls this remote, preferring the meaning that Allah discloses His unseen to whomever He has chosen for prophethood, as a proof of that prophethood. Ibn Kathir reads the word more widely: it includes, he says, the angelic messenger and the human messenger. The two readings are set down here side by side, without a verdict between them.",
            "bn": "রাসূল বলতে এখানে কাকে বোঝানো হয়েছে? এ প্রশ্নে সূত্রগুলো আলাদা পথে যায়। কুরতুবী সাঈদ ইবন জুবায়রের মত উল্লেখ করেন যে পছন্দের রাসূল হলেন জিবরীল (আঃ)। তারপর বলেন, মতটি দূরের। তাঁর কাছে বেশি সঙ্গত অর্থ হলো, নবুওয়াতের জন্য যাকে বাছাই করেছেন, আল্লাহ তাঁর কাছে নিজের অদৃশ্য প্রকাশ করেন, যাতে তা নবুওয়াতের দলিল হয়। ইবন কাসীর শব্দটিকে আরও প্রশস্ত অর্থে পড়েন। তাঁর মতে এতে ফেরেশতা রাসূল ও মানুষ রাসূল দুই-ই শামিল। দুটি মত এখানে পাশাপাশি রাখা হলো, কোনোটির পক্ষে রায় না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Keys Kept With Him",
          "bn": "পাঁচ চাবি তাঁরই কাছে"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it. A general narration on the same theme, not linked to 72:26 by these sources, is in Sahih al-Bukhari (4627), from 'Abdullah ibn 'Umar: Allah's Messenger ﷺ said, \"The keys of the Unseen are five: Verily with Allah (Alone) is the knowledge of the Hour. He sends down the rain and knows what is in the wombs. No soul knows what it will earn tomorrow, and no soul knows in what land it will die. Verily, Allah is All-Knower, All-Aware.\"",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জোড়েনি। তবে একই বিষয়ে একটা সাধারণ বর্ণনা আছে সহীহ বুখারীতে (৪৬২৭), আবদুল্লাহ ইবন উমর (রাঃ) থেকে। এই সূত্রগুলো একে ৭২:২৬-এর সঙ্গে যুক্ত করেনি। রাসূলুল্লাহ ﷺ বলেছেন: \"অদৃশ্যের চাবি পাঁচটি: নিশ্চয়ই কিয়ামতের জ্ঞান কেবল আল্লাহর কাছে, তিনিই বৃষ্টি বর্ষণ করেন, আর জানেন গর্ভে কী আছে। কেউ জানে না আগামীকাল সে কী উপার্জন করবে, আর কেউ জানে না কোন মাটিতে তার মৃত্যু হবে। নিশ্চয়ই আল্লাহ সর্বজ্ঞ, সব খবর রাখেন।\""
          },
          {
            "en": "Al-Bukhari includes it in his Sahih, and the five keys are named in the words of 31:34. Ibn Kathir, on 72:25, notes how the Prophet ﷺ himself met the question: when he was asked about the time of the Hour, he would not answer it. The verse and the narration point the same way. The Messenger ﷺ, to whom the revelation came, was also careful to say where his knowledge stopped, and he did not fill the silence with a guess.",
            "bn": "বুখারী হাদিসটি তাঁর সহীহ গ্রন্থে এনেছেন, আর পাঁচটি চাবির নাম এসেছে ৩১:৩৪ আয়াতের ভাষাতেই। ইবন কাসীর ৭২:২৫-এর আলোচনায় দেখান, নবী ﷺ নিজে প্রশ্নটার মুখোমুখি হতেন কীভাবে। কিয়ামতের সময় নিয়ে তাঁকে জিজ্ঞেস করা হলে তিনি তার জবাব দিতেন না। আয়াত আর হাদিস একই দিকে ইশারা করে। যাঁর কাছে ওহি আসত, সেই রাসূল ﷺ নিজের জ্ঞানের সীমা কোথায়, তা বলতেও সাবধান ছিলেন। নীরবতার জায়গাটা তিনি অনুমান দিয়ে ভরাট করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qurtubi on the Star-Readers",
          "bn": "জ্যোতিষী প্রসঙ্গে কুরতুবী"
        },
        "p": [
          {
            "en": "It is on 72:27, with the exception in view, that al-Qurtubi turns the passage against astrology. He reports the scholars' reasoning: since Allah praised Himself for knowing the unseen and kept it to Himself, none besides Him knows it; then He excepted the messengers He approved. The munajjim, the astrologer, and whoever resembles him, casting pebbles, consulting books or reading the flight of birds, is not among those approved messengers. Al-Qurtubi judges such a man a disbeliever in Allah, forging lies against Him by conjecture and guesswork.",
            "bn": "৭২:২৭-এর আলোচনায়, ব্যতিক্রমটা সামনে রেখে, কুরতুবী এই অংশকে জ্যোতিষচর্চার বিরুদ্ধে দলিল হিসেবে আনেন। তিনি আলিমদের যুক্তি তুলে ধরেন। আল্লাহ অদৃশ্যের জ্ঞান দিয়ে নিজের প্রশংসা করেছেন এবং তা নিজের জন্য রেখে দিয়েছেন। তাই তিনি ছাড়া কেউ অদৃশ্য জানে না। তারপর ব্যতিক্রম হিসেবে রেখেছেন শুধু পছন্দের রাসূলদের। মুনাজ্জিম বা জ্যোতিষী, আর তার মতো যারা কাঁকর ছুড়ে, বই ঘেঁটে বা পাখির ওড়া দেখে ভবিষ্যৎ বলে, তারা ওই পছন্দের রাসূলদের দলে নেই। কুরতুবীর রায়ে এমন লোক আল্লাহর সঙ্গে কুফরি করে। আন্দাজ আর অনুমান দিয়ে সে আল্লাহর নামে মিথ্যা বানায়।"
          },
          {
            "en": "He then quotes one scholar's challenge. A ship carries a thousand people of every rank, king and commoner, learned and ignorant, rich and poor, each born under a different star, and all drown in a single hour. If the astrologer blames the hour they embarked, that hour has overruled every birth chart aboard, and the charts were worth nothing. Al-Qurtubi also relates, without a chain, that 'Ali (RA) set out against the Kharijites at an hour an astrologer warned against, saying that Muhammad ﷺ had no astrologer, nor did they after him.",
            "bn": "এরপর তিনি এক আলিমের ছুড়ে দেওয়া একটা প্রশ্ন উদ্ধৃত করেন। একটা জাহাজে হাজারজন মানুষ, নানা স্তরের: রাজা ও সাধারণ লোক, আলিম ও অজ্ঞ, ধনী ও গরিব। প্রত্যেকের জন্ম ভিন্ন ভিন্ন নক্ষত্রের অধীনে। অথচ একই সময়ে সবাই ডুবে গেল। জ্যোতিষী যদি বলে, তারা যে লগ্নে জাহাজে উঠেছিল সেটাই দায়ী, তাহলে সেই লগ্ন জাহাজের সবার জন্মছক বাতিল করে দিল। জন্মছক তবে কোনো কাজেরই নয়। কুরতুবী সনদ ছাড়া আরও বর্ণনা করেন, এক জ্যোতিষী যে সময়ে বের হতে নিষেধ করেছিল, আলী (রাঃ) ঠিক সেই সময়েই খারিজীদের বিরুদ্ধে রওনা হন। তিনি বলেছিলেন, মুহাম্মাদ ﷺ-এর কোনো জ্যোতিষী ছিল না, তাঁর পরে আমাদেরও নেই।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi also explain, on 72:27, that the revelation is guarded so that jinn cannot overhear it and pass it to the kahanah, the soothsayers. These judgments belong to al-Qurtubi and the authorities he cites, and they concern a practice. This article makes no ruling of its own against any living person or group, and the verse licenses nothing against anyone. What it leaves with each reader is a question about where they themselves go looking for the future.",
            "bn": "৭২:২৭-এর আলোচনায় বাগাভী ও কুরতুবী এটাও বলেন যে ওহি পাহারায় রাখা হয়, যাতে জিনেরা তা চুরি করে শুনে কাহিন বা গণকদের কাছে পৌঁছে দিতে না পারে। এই রায়গুলো কুরতুবী ও তাঁর উদ্ধৃত আলিমদের, আর এগুলো একটা প্রথা নিয়ে। এ লেখা নিজের পক্ষ থেকে কোনো জীবিত মানুষ বা দলের বিরুদ্ধে রায় দেয় না, আর আয়াতটিও কারও বিরুদ্ধে কিছুর অনুমতি দেয় না। আয়াতটি বরং প্রত্যেক পাঠকের সামনে একটা প্রশ্ন রেখে যায়: ভবিষ্যৎ জানতে আমি নিজে কোথায় খুঁজে বেড়াই?"
          }
        ]
      },
      {
        "h": {
          "en": "Living Without the Map",
          "bn": "নকশা ছাড়াই পথ চলা"
        },
        "p": [
          {
            "en": "Read in its place, the verse is less a theory of knowledge than a lesson in honesty. The Prophet ﷺ is told to say, I do not know, about the very question his opponents pressed hardest. If he could say it without shame, so can anyone. Much of our worry is an attempt to read a page Allah has kept closed: the result, the diagnosis, the marriage, the year ahead. The verse does not ask for less planning, only for an end to pretending that the page is open.",
            "bn": "প্রসঙ্গসহ পড়লে বোঝা যায়, আয়াতটি জ্ঞানতত্ত্বের পাঠ যতটা, তার চেয়ে অনেক বেশি সততার শিক্ষা। যে প্রশ্ন নিয়ে বিরোধীরা সবচেয়ে বেশি চাপ দিত, ঠিক সে প্রশ্নেই নবী ﷺ-কে বলতে বলা হলো, আমি জানি না। তিনি যদি লজ্জা ছাড়া এ কথা বলতে পারেন, তাহলে অন্য যে কেউও পারে। আমাদের অনেক দুশ্চিন্তা আসলে আল্লাহর বন্ধ করে রাখা পাতা পড়ার চেষ্টা: পরীক্ষার ফল, রোগের খবর, বিয়ে, সামনের বছর। আয়াতটি পরিকল্পনা কমাতে বলে না। শুধু বলে, পাতাটা খোলা, এই ভান ছেড়ে দিন।"
          },
          {
            "en": "It also turns attention around. What has been disclosed, the messages of 72:23 that the Prophet ﷺ was sent to convey, is the part of the unseen that reaches us, and it is enough to act on. To turn from the stars, the palm and the rumour about the hour back to that, and to leave the rest with its Owner, is the verse's quiet discipline. A reader might ask: what am I still waiting to know before I do what I already know I should?",
            "bn": "আয়াতটি মনোযোগও অন্য দিকে ফেরায়। অদৃশ্যের যে অংশ খুলে দেওয়া হয়েছে, তা হলো ৭২:২৩-এর সেই বাণী, যা পৌঁছে দিতে নবী ﷺ-কে পাঠানো হয়েছিল। অদৃশ্যের এটুকুই আমাদের কাছে পৌঁছায়, আর আমল করার জন্য এটুকুই যথেষ্ট। নক্ষত্র, হাতের রেখা আর কিয়ামতের দিনক্ষণ নিয়ে গুজব থেকে মুখ ফিরিয়ে এই বাণীর দিকে ফেরা, আর বাকিটা এর মালিকের হাতে ছেড়ে দেওয়া, এটাই আয়াতের নীরব শিক্ষা। পাঠক নিজেকে জিজ্ঞেস করতে পারেন: যা করা উচিত বলে আমি জানিই, তা করার আগে আর কী জানার অপেক্ষায় বসে আছি?"
          }
        ]
      }
    ]
  },
  "72:27": {
    "sections": [
      {
        "h": {
          "en": "Who Is Let In",
          "bn": "কার জন্য দরজা খোলে"
        },
        "p": [
          {
            "en": "Illa mani rtada min rasulin: except a messenger whom He approves. The thirteen words of this verse finish a sentence that 72:26 began: He is the Knower of the unseen, and He lays His unseen open to no one, except. The reflection on 72:26 stays with the closed door, and with what al-Qurtubi says about those who read the stars. Here we follow what comes after the word except: who is let in, how much he is shown, and why watchers are then set around him.",
            "bn": "ইল্লা মানির তাদা মির রাসূল: তবে সেই রাসূল ছাড়া, যাকে তিনি পছন্দ করেন। ৭২:২৬ আয়াতে যে বাক্যের শুরু, এ আয়াতের তেরোটি শব্দ তা শেষ করে। তিনি অদৃশ্যের জ্ঞানী, নিজের অদৃশ্য তিনি কারও কাছে প্রকাশ করেন না, তবে। ৭২:২৬-এর আলোচনা থেমেছে বন্ধ দরজার কাছে, আর যারা তারা দেখে ভাগ্য বলে তাদের নিয়ে কুরতুবী যা বলেন তার কাছে। এখানে আমরা দেখব ‘তবে’ শব্দটার পরের অংশ: কে ভেতরে ডাক পান, কতটুকু তাঁকে দেখানো হয়, আর তারপর তাঁর চারপাশে পাহারা বসে কেন।"
          },
          {
            "en": "Irtada is the verb of approval, and the commentators explain it as a choosing. Al-Baghawi writes: one whom He selects for His messengership. Al-Qurtubi, giving the meaning he prefers, writes: one whom He selected for prophethood. Al-Muyassar joins two verbs: one whom Allah chose for His message and approved. In each gloss the choosing is Allah's, and it is for a task. None of them speaks of a person who reaches this place by training, by devotion or by skill at reading signs.",
            "bn": "ইরতাদা মানে পছন্দ করা, আর তাফসীরকারেরা একে বুঝিয়েছেন বাছাই করা অর্থে। বাগাভী লেখেন, যাকে তিনি নিজের রিসালাতের জন্য বেছে নেন। কুরতুবী যে অর্থটিকে অগ্রাধিকার দেন তা হলো, যাকে তিনি নবুওয়াতের জন্য বেছে নিয়েছেন। মুয়াসসার দুটি ক্রিয়া একসঙ্গে আনে: যাকে আল্লাহ তাঁর রিসালাতের জন্য নির্বাচন করেছেন ও পছন্দ করেছেন। প্রতিটি ব্যাখ্যায় বাছাইটা আল্লাহর, আর তা একটা দায়িত্বের জন্য। চর্চা করে, সাধনা করে বা আলামত পড়ার দক্ষতা দিয়ে কেউ এ জায়গায় পৌঁছায়, এমন কথা তাঁদের কেউ বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Measure Stays With Him",
          "bn": "কতটুকু, তা তিনিই ঠিক করেন"
        },
        "p": [
          {
            "en": "How much is the messenger shown? Qatada, in at-Tabari, answers in a line: He shows him of the unseen whatever He wills, once He has approved him. Al-Baghawi and al-Qurtubi keep the same limit, what He wills. Al-Muyassar says He acquaints them with some of the unseen. As-Sa'di names what sets the amount: Allah tells him what His wisdom required that he be told. Not one of these sentences lets the messenger draw on the unseen for himself. He receives, and the measure stays with the Giver.",
            "bn": "রাসূলকে কতটুকু দেখানো হয়? তাবারীতে কাতাদার জবাব এক লাইনের: আল্লাহ যখন তাঁকে পছন্দ করেন, তখন অদৃশ্যের যতটুকু চান তাঁকে দেখান। বাগাভী ও কুরতুবীও একই সীমা টানেন: যতটুকু তিনি চান। মুয়াসসার বলে, তিনি তাঁদের অদৃশ্যের কিছু অংশ জানান। পরিমাণটা কীসে ঠিক হয়, সা'দী তা বলে দেন: আল্লাহর হিকমত যতটুকু জানানো দাবি করেছে, ততটুকুই তিনি তাঁকে জানান। রাসূল নিজে থেকে অদৃশ্যের ভাণ্ডার খুলে নেন, এমন কথা এর কোনোটিতেই নেই। তিনি পান, আর কতটুকু পাবেন তা ঠিক করেন দাতা।"
          },
          {
            "en": "Ibn Zayd, also in at-Tabari, gives the most concrete answer. Allah sends down to the prophets whatever He wills of His unseen, he says, and to the Messenger of Allah ﷺ He sent down the unseen, the Qur'an; and in it we were told of the unseen, of what will be on the Day of Resurrection. On this account the unseen that was disclosed is no private secret passed among a few. It is recited in prayer and out of it, and anyone who opens the Book has it in front of them.",
            "bn": "সবচেয়ে স্পষ্ট জবাবটা ইবন যায়দের, সেটিও তাবারীতে। তিনি বলেন, আল্লাহ নবীদের কাছে তাঁর অদৃশ্যের যা চান নাযিল করেন। আর রাসূলুল্লাহ ﷺ-এর কাছে তিনি যে অদৃশ্য নাযিল করেছেন, তা হলো কুরআন। তাতে আমাদের অদৃশ্যের কথা বলা হয়েছে, কিয়ামতের দিন কী ঘটবে সে কথা। এ ব্যাখ্যায় প্রকাশ করা অদৃশ্য অল্প কজনের মধ্যে চালাচালি হওয়া কোনো গোপন কথা নয়। নামাযে ও নামাযের বাইরে তা তিলাওয়াত হয়। যে-ই কিতাবটা খোলে, তার চোখের সামনেই তা থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Informed, Yet Not All-Knowing",
          "bn": "জানানো হয়েছে, তবু সর্বজ্ঞ নন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an looks at the grammar of except. It calls this istithna' munqati', a disconnected exception, where what is excepted differs in kind from what was denied. The sentence before denies total knowledge of the unseen to anyone but Allah, and the exception does not then give that total knowledge to a messenger. It affirms something else: acquaintance with particular reports, sent by revelation and needed for his office. The Qur'an's own name for them, Ma'arif notes, is anba' al-ghayb, reports of the unseen, as in 11:49.",
            "bn": "মাআরিফুল কুরআন ‘তবে’ শব্দটার ব্যাকরণ দেখে। তার মতে এটি ইসতিসনা মুনকাতি, অর্থাৎ বিচ্ছিন্ন ব্যতিক্রম। এতে যা আলাদা করা হয়, তা আগে অস্বীকার করা জিনিসের জাতেরই নয়। আগের বাক্য বলেছে, অদৃশ্যের পূর্ণ জ্ঞান আল্লাহ ছাড়া কারও নেই। ব্যতিক্রমটা এসে সেই পূর্ণ জ্ঞান রাসূলের হাতে তুলে দেয় না। এটি অন্য কিছু সাব্যস্ত করে: নির্দিষ্ট কিছু খবর জানা, যা ওহীর মাধ্যমে আসে আর তাঁর দায়িত্বের জন্য দরকার হয়। মাআরিফ মনে করিয়ে দেয়, কুরআন নিজেই এর নাম দিয়েছে আনবাউল গাইব, অদৃশ্যের খবর, যেমন ১১:৪৯ আয়াতে।"
          },
          {
            "en": "It offers a comparison from ordinary life. If a man tells a friend a secret that nobody else has, the friend is not thereby all-knowing. In the same way Allah gave His prophets thousands of pieces of news from the unseen, and they are still not described as knowing everything. Ma'arif guards the other edge as well: to say the Prophet ﷺ was told nothing of the unseen would bring down the whole structure of prophethood. A messenger is neither a knower of all things nor a man left uninformed. He is someone who has been told.",
            "bn": "মাআরিফ সাধারণ জীবন থেকে একটা তুলনা দেয়। কেউ যদি বন্ধুকে এমন গোপন কথা বলে যা আর কেউ জানে না, তাতে বন্ধুটি সর্বজ্ঞ হয়ে যায় না। আল্লাহও তাঁর নবীদের অদৃশ্যের হাজারো খবর দিয়েছেন, তবু তাঁরা সবকিছু জানেন, এমন বলা হয় না। মাআরিফ অন্য দিকটাও আগলে রাখে। নবী ﷺ-কে অদৃশ্যের কিছুই জানানো হয়নি, এ কথা বললে নবুওয়াতের গোটা ইমারতই ধসে পড়ে। রাসূল তাই সবজান্তা নন, আবার খবরহীনও নন। তিনি সেই মানুষ, যাঁকে জানানো হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rasad on Every Side",
          "bn": "চারপাশ ঘিরে রাসাদ"
        },
        "p": [
          {
            "en": "Fa-innahu yasluku min bayni yadayhi wa-min khalfihi rasada: and He sends watchers before him and behind him. At-Tabari explains: He sends, in front of him and behind him, guards and keepers who protect him. For rasad al-Qurtubi quotes the dictionary as-Sihah: people who keep watch, like a guard, one word for the single and the many, for male and female. The same word closed 72:9, where a flame lay in wait for any jinn who tried to listen. There it was a threat to the thief. Here it is shelter for the messenger.",
            "bn": "ফাইন্নাহূ ইয়াসলুকু মিম বাইনি ইয়াদাইহি ওয়া মিন খালফিহী রাসাদা: তিনি তাঁর সামনে ও পেছনে পাহারাদার পাঠান। তাবারীর ব্যাখ্যা: তিনি তাঁর সামনে ও পেছনে প্রহরী ও হেফাজতকারী পাঠান, যারা তাঁকে রক্ষা করে। রাসাদ শব্দের জন্য কুরতুবী আস-সিহাহ অভিধান উদ্ধৃত করেন: যারা নজর রাখে, প্রহরীদলের মতো। একজন হোক বা অনেক, পুরুষ হোক বা নারী, শব্দটা একই থাকে। ৭২:৯ আয়াতও শেষ হয়েছিল এ শব্দেই। সেখানে কোনো জিন শুনতে গেলে তার জন্য ওঁত পেতে ছিল অগ্নিশিখা। চোরের জন্য সেখানে যা হুমকি, রাসূলের জন্য এখানে তা আশ্রয়।"
          },
          {
            "en": "Only two directions are named. Al-Baghawi says that some of the directions are mentioned to point to all of them, so the messenger is covered on every side. Who are the watchers? Qatada, in at-Tabari, answers simply: the angels. Al-Qurtubi has from Qatada and Sa'id ibn al-Musayyab that they are four; the report of four who come with Jibril (AS) is told in the reflection on 72:28. Ibn Kathir calls them additional mu'aqqibat, angels who guard him by Allah's command and accompany him with the revelation he carries. Mu'aqqibat is also the word of 13:11.",
            "bn": "আয়াতে নাম এসেছে মাত্র দুটি দিকের। বাগাভী বলেন, কয়েকটি দিক উল্লেখ করে সব দিকই বোঝানো হয়েছে। মানে রাসূল চারপাশ থেকেই সুরক্ষিত। এই পাহারাদার কারা? তাবারীতে কাতাদার জবাব সোজা: ফেরেশতারা। কুরতুবী কাতাদা ও সাঈদ ইবনুল মুসাইয়াব থেকে আনেন যে তাঁরা চারজন। জিবরাঈল (আঃ)-এর সঙ্গে আসা চারজনের বর্ণনাটি আছে ৭২:২৮-এর আলোচনায়। ইবন কাসীর তাঁদের বলেন বাড়তি মুআক্কিবাত: এমন ফেরেশতা, যাঁরা আল্লাহর হুকুমে তাঁকে হেফাজত করেন আর তাঁর কাছে থাকা ওহী নিয়ে তাঁর সঙ্গে চলেন। ১৩:১১ আয়াতেও এই মুআক্কিবাত শব্দটিই এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Front, Whose Back",
          "bn": "কার সামনে, কার পেছনে"
        },
        "p": [
          {
            "en": "Before him and behind him: who stands in the middle? Most of the early reports answer, the one who receives. Ibn 'Abbas (RA), in at-Tabari, says these are angels who guard the Prophet ﷺ from Shaytan until what he was sent with is made plain to the people. Ibrahim, an early authority and not the prophet of that name, is quoted once with a plural, they guard them, and twice with a singular, him. Ad-Dahhak speaks of our Prophet ﷺ in at-Tabari, and in al-Qurtubi of every prophet Allah sent.",
            "bn": "তাঁর সামনে ও পেছনে: মাঝখানে তাহলে কে? প্রথম যুগের বেশির ভাগ বর্ণনার জবাব, যিনি ওহী গ্রহণ করেন তিনি। তাবারীতে ইবন আব্বাস (রাঃ) বলেন, এঁরা ফেরেশতা। নবী ﷺ যা নিয়ে প্রেরিত হয়েছেন তা মানুষের কাছে স্পষ্ট হওয়া পর্যন্ত তাঁরা তাঁকে শয়তান থেকে হেফাজত করেন। ইবরাহীম নামে প্রথম যুগের এক আলেম (একই নামের নবী নন) এক বর্ণনায় বহুবচনে বলেন, তাঁরা তাঁদের হেফাজত করেন। আর দুই বর্ণনায় বলেন একবচনে, তাঁকে। দাহহাকের কথা তাবারীতে আমাদের নবী ﷺ-কে নিয়ে, আর কুরতুবীতে আল্লাহর পাঠানো প্রত্যেক নবীকে নিয়ে।"
          },
          {
            "en": "Al-Farra', in al-Qurtubi, puts Jibril (AS) in the middle: when he came down with the message, angels came down with him to guard him. That sits near the view of Sa'id ibn Jubayr that the approved messenger is himself Jibril. Al-Qurtubi finds this remote and prefers the person chosen for prophethood; Ibn Kathir says the word takes in both the angel messenger and the human messenger. As-Suddi looks past the carrier to the load: they are keepers who guard the revelation. The views stand side by side here, with no verdict added.",
            "bn": "কুরতুবীতে ফাররার মত হলো, মাঝখানে আছেন জিবরাঈল (আঃ)। তিনি যখন বাণী নিয়ে নামতেন, তাঁকে পাহারা দিতে সঙ্গে ফেরেশতারাও নামতেন। সাঈদ ইবন জুবাইরের মত এর কাছাকাছি: পছন্দের রাসূল বলতে জিবরাঈলকেই বোঝানো হয়েছে। কুরতুবীর কাছে এ মত দূরবর্তী। তিনি অগ্রাধিকার দেন নবুওয়াতের জন্য বাছাই করা মানুষটিকে। ইবন কাসীর বলেন, শব্দটি ফেরেশতা রাসূল ও মানুষ রাসূল দুজনকেই শামিল করে। সুদ্দীর নজর বাহকের দিকে নয়, বাণীর দিকে: এঁরা এমন হেফাজতকারী, যাঁরা ওহীকে পাহারা দেন। মতগুলো এখানে পাশাপাশি রাখা হলো, কোনো রায় যোগ করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Falsehood in an Angel's Likeness",
          "bn": "ফেরেশতার বেশে মিথ্যা"
        },
        "p": [
          {
            "en": "What were the watchers guarding against? One answer is disguise. Ad-Dahhak, in at-Tabari, says that when the angel was sent to the Prophet ﷺ with revelation, other angels were sent with him, before and behind, lest Shaytan take on the angel's form. In al-Qurtubi his account is fuller. If a devil came in that form they said: this is a devil, so beware of him. If the angel came they said: this is the messenger of your Lord. Al-Baghawi relates much the same from Muqatil and others, and adds that the watchers drove the devils away.",
            "bn": "পাহারাটা কীসের বিরুদ্ধে? একটা জবাব হলো ছদ্মবেশ। তাবারীতে দাহহাক বলেন, নবী ﷺ-এর কাছে যখন ওহী দিয়ে ফেরেশতা পাঠানো হতো, তাঁর সঙ্গে সামনে-পেছনে আরও ফেরেশতা পাঠানো হতো, যাতে শয়তান সেই ফেরেশতার রূপ ধরতে না পারে। কুরতুবীতে তাঁর কথাটা আরও বিস্তারিত। কোনো শয়তান সেই রূপে এলে তাঁরা বলতেন, এ শয়তান, এর থেকে সাবধান। আর ফেরেশতা এলে বলতেন, ইনি আপনার রবের দূত। বাগাভী মুকাতিল ও অন্যদের থেকে প্রায় একই কথা আনেন, আর যোগ করেন যে পাহারাদাররা শয়তানদের তাড়িয়ে দিতেন।"
          },
          {
            "en": "These are explanations from early commentators. None of the commentaries read here raises them to the Prophet ﷺ, and none attaches a hadith of his to this verse. As-Suddi describes a similar sorting: of what came from Allah the keepers said, it is from Allah, and of what Shaytan cast they said, it is from Shaytan. The danger in all three accounts is imitation, a falsehood that borrows the look of truth. And in all three it is named for what it is. The messenger is not left to guess whose voice has reached him.",
            "bn": "এগুলো প্রথম যুগের মুফাসসিরদের ব্যাখ্যা। এখানে দেখা কোনো তাফসীরই কথাগুলোকে নবী ﷺ পর্যন্ত পৌঁছায়নি, আর এ আয়াতের সঙ্গে তাঁর কোনো হাদীসও যুক্ত করেনি। সুদ্দীর বর্ণনাতেও এমন বাছাইয়ের কথা আছে। আল্লাহর কাছ থেকে যা আসত, হেফাজতকারীরা বলতেন, এটা আল্লাহর পক্ষ থেকে। আর শয়তান যা ছুড়ে দিত, তাঁরা বলতেন, এটা শয়তানের পক্ষ থেকে। তিনটি বর্ণনাতেই বিপদটা হলো নকল: এমন মিথ্যা, যা সত্যের চেহারা ধার করে আসে। আর তিনটিতেই তার আসল পরিচয় বলে দেওয়া হয়। কার কথা তাঁর কাছে পৌঁছাল, রাসূলকে তা আন্দাজ করতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Leaked, Nothing Slipped In",
          "bn": "কিছু ফাঁস হয়নি, কিছু মেশেনি"
        },
        "p": [
          {
            "en": "The other answer is theft. Ibrahim, in at-Tabari, says the angels guard him from the jinn. Al-Baghawi spells it out: from devils stealing a hearing, and from jinn listening to the revelation and passing it to the soothsayers. Al-Qurtubi and al-Muyassar say the same, and al-Farra' adds what would follow: the soothsayers would get ahead of the Messenger. One can picture the harm. The words would reach the market first as a fortune-teller's whisper, and the truth would arrive looking like an echo. The jinn's own account of the guarded sky is in 72:8 and 72:9.",
            "bn": "অন্য জবাবটা হলো চুরি। তাবারীতে ইবরাহীম বলেন, ফেরেশতারা তাঁকে জিনদের থেকে হেফাজত করেন। বাগাভী কথাটা খুলে বলেন: শয়তানরা যাতে চুরি করে শুনতে না পারে, আর জিনরা যাতে ওহী শুনে গণকদের কাছে পৌঁছে দিতে না পারে। কুরতুবী ও মুয়াসসারও একই কথা বলেন। তাহলে কী ঘটত, তা যোগ করেন ফাররা: গণকরা রাসূলের আগেই কথাটা বলে ফেলত। ক্ষতিটা কল্পনা করা যায়। কথাগুলো আগে বাজারে পৌঁছাত গণকের ফিসফিসানি হয়ে, আর সত্য যখন আসত, তখন তাকে মনে হতো প্রতিধ্বনি। পাহারা-ঘেরা আকাশ নিয়ে জিনদের নিজেদের কথা আছে ৭২:৮ ও ৭২:৯ আয়াতে।"
          },
          {
            "en": "As-Sa'di looks at what was carried. Messengers are not like others, he says: Allah supported them as He supported no one else in creation, and He preserved what He revealed to them until they delivered it as it truly was, with no devils confusing them and with nothing added or taken away. So the guarding works in both directions. Nothing leaks out early, and nothing foreign slips in. The same pair, before and behind, describes the Book itself in 41:42, where falsehood comes to it from neither side. Setting the two verses together is our own step.",
            "bn": "সা'দী দেখেন কী বহন করা হচ্ছে, সেটা। তিনি বলেন, রাসূলরা অন্যদের মতো নন। আল্লাহ তাঁদের এমন সাহায্য দিয়েছেন, যা সৃষ্টির আর কাউকে দেননি। তাঁদের কাছে পাঠানো ওহী তিনি হেফাজত করেছেন, যতক্ষণ না তাঁরা তা ঠিক যেমন ছিল তেমনই পৌঁছে দেন। শয়তানরা তাঁদের এলোমেলো করতে পারেনি, তাতে কিছু বাড়েনি, কিছু কমেওনি। পাহারাটা তাই দুই দিকেই কাজ করে: আগেভাগে কিছু ফাঁস হয় না, বাইরের কিছু ঢুকেও পড়ে না। সামনে ও পেছনে, এই জোড়া কথাটাই ৪১:৪২ আয়াতে খোদ কিতাবের বেলায় এসেছে: কোনো দিক থেকেই মিথ্যা তার কাছে আসে না। দুটি আয়াত পাশাপাশি রাখার কাজটা আমাদের নিজেদের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Claim Nobody Inherits",
          "bn": "এ দাবির কোনো উত্তরাধিকারী নেই"
        },
        "p": [
          {
            "en": "The exception is for a messenger, and the Qur'an calls Muhammad ﷺ the seal of the prophets (33:40). So the verse gives nobody alive today a ground for claiming a share in the unseen, whatever his title, his following or his reputation, and it puts no listener under a duty to believe him. Al-Qurtubi says of those who divine by stars, pebbles and birds that they are not among the approved messengers; that discussion is set out in the reflection on 72:26 and is not repeated here.",
            "bn": "ব্যতিক্রমটা শুধু রাসূলের জন্য। আর কুরআন মুহাম্মাদ ﷺ-কে বলেছে খাতামুন নাবিয়্যীন, নবীদের শেষজন (৩৩:৪০)। তাই আজ বেঁচে থাকা কেউ এ আয়াত ধরে অদৃশ্যের কোনো ভাগ দাবি করতে পারেন না, তাঁর উপাধি, অনুসারী বা খ্যাতি যা-ই হোক। এমন দাবি বিশ্বাস করার কোনো দায়ও আয়াতটি শ্রোতার উপর চাপায় না। যারা তারা, নুড়ি আর পাখি দেখে ভাগ্য বলে, কুরতুবী তাদের সম্পর্কে বলেন, তারা সেই পছন্দের রাসূলদের কেউ নয়। সে আলোচনা ৭২:২৬-এর লেখায় আছে, এখানে আবার বলা হলো না।"
          },
          {
            "en": "This sets a limit on claims, and it is no weapon against people. The verse describes messengers and the angels around them; the commentators add the devils and the soothsayers of that time. It licenses nothing against any living person or community. It gives no one leave to accuse a neighbour of dealing with jinn, or to shame someone who went to a fortune-teller because a child was ill or a debt was due. Fear sent that person looking for tomorrow. What helps is company, practical aid, and a reminder of what Allah has already told us.",
            "bn": "কথাটা দাবির সীমা টানে, মানুষের বিরুদ্ধে অস্ত্র জোগায় না। আয়াতটি রাসূলদের আর তাঁদের ঘিরে থাকা ফেরেশতাদের কথা বলে। তাফসীরকারেরা যোগ করেন শয়তানদের আর সে যুগের গণকদের কথা। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীকে জিনের সঙ্গে কারবারের অপবাদ দেওয়ার অনুমতি নেই। সন্তানের অসুখে বা ঋণের চাপে যে গণকের কাছে গেছে, তাকে লজ্জা দেওয়ারও অনুমতি নেই। ভয়ই তাকে আগামীকাল খুঁজতে পাঠিয়েছে। তার দরকার পাশে থাকা মানুষ, কাজে লাগে এমন সাহায্য, আর আল্লাহ আমাদের আগেই যা জানিয়েছেন তার কথা মনে করিয়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Opening What Came Under Guard",
          "bn": "পাহারায় আসা বাণী খুলে দেখা"
        },
        "p": [
          {
            "en": "Think of the care the verse describes: watchers ahead, watchers behind, and all of it so that words would reach human beings whole. Ibn Zayd told us what was delivered, the Qur'an, with its news of the Day of Resurrection. That gives a simple practice. Choose one passage about that Day and read it slowly, as a report of something nobody has yet lived through, brought by the road that was watched. Then ask what a person who believed the report would do before tonight.",
            "bn": "আয়াতে যে যত্নের কথা আছে, একবার ভাবুন। সামনে পাহারা, পেছনে পাহারা, আর সবটাই এজন্য যে কথাগুলো যেন মানুষের কাছে অটুট পৌঁছায়। কী পৌঁছাল, ইবন যায়দ তা বলে দিয়েছেন: কুরআন, আর তাতে কিয়ামতের দিনের খবর। এখান থেকে সহজ একটা আমল পাওয়া যায়। সেই দিনটি নিয়ে একটি অংশ বেছে নিন, ধীরে ধীরে পড়ুন। পড়ুন এমন ঘটনার খবর হিসেবে, যার ভেতর দিয়ে এখনো কেউ যায়নি, আর যে খবর এসেছে পাহারা দেওয়া পথ ধরে। তারপর নিজেকে জিজ্ঞেস করুন, এ খবর যে সত্যিই বিশ্বাস করে, আজ রাতের আগে সে কী করত?"
          },
          {
            "en": "A second practice concerns what we pass on. In the commentators' telling, each arrival was identified before it was accepted: this is from your Lord, beware of that. We have no such angels standing over our phones, but we can ask the question they answered. Where did this come from? Who said it, and how would he know? A striking prediction, or a saying with the Prophet's name on it and no source, can wait until someone who knows has checked it. The message was guarded on its way to us. We can at least add nothing to it on its way from us.",
            "bn": "দ্বিতীয় আমলটা আমরা যা ছড়াই তা নিয়ে। মুফাসসিরদের বর্ণনায় কিছু এলে গ্রহণের আগেই তার পরিচয় বলে দেওয়া হতো: এটা আপনার রবের পক্ষ থেকে, ওটা থেকে সাবধান। আমাদের ফোনের উপর তেমন ফেরেশতা দাঁড়িয়ে নেই। তবে যে প্রশ্নের জবাব তাঁরা দিতেন, সেটা আমরা করতে পারি। এটা কোথা থেকে এল? কে বলেছে, আর সে জানল কী করে? চমকে দেওয়া কোনো ভবিষ্যদ্বাণী, কিংবা নবীজি ﷺ-এর নামে সূত্রহীন কোনো কথা, জানেন এমন কেউ যাচাই না করা পর্যন্ত অপেক্ষা করতে পারে। বাণীটা আমাদের কাছে এসেছে পাহারার ভেতর দিয়ে। আমাদের হাত থেকে যাওয়ার সময় তাতে অন্তত কিছু যেন না জুড়ি।"
          }
        ]
      }
    ]
  },
  "72:28": {
    "sections": [
      {
        "h": {
          "en": "Al-Jinn Ends on a Purpose",
          "bn": "সূরা জিনের শেষ বাক্যে উদ্দেশ্য"
        },
        "p": [
          {
            "en": "Li-ya'lama an qad ablaghu risalati rabbihim: so that he may know that they have conveyed the messages of their Lord. This is the last verse of al-Jinn, and it opens with a purpose clause, so it cannot stand alone. The verse before it says that Allah shows His unseen to no one except a messenger He approves, and that He then sends watchers before him and behind him (72:27). The present verse gives the reason for those watchers. The guarding exists so that a certain knowing may take place.",
            "bn": "লিয়া'লামা আন কাদ আবলাগু রিসালাতি রাব্বিহিম: যাতে তিনি জানেন যে তারা তাদের রবের বাণী পৌঁছে দিয়েছে। সূরা জিনের এটিই শেষ আয়াত। শুরু হয়েছে 'যাতে' দিয়ে, তাই একা দাঁড়াতে পারে না। আগের আয়াত বলেছে, আল্লাহ তাঁর অদৃশ্যের জ্ঞান কাউকে দেখান না, শুধু সেই রসূলকে ছাড়া যাকে তিনি পছন্দ করেন। তারপর তিনি সেই রসূলের সামনে ও পেছনে পাহারাদার পাঠান (৭২:২৭)। এ আয়াত সেই পাহারার কারণ জানায়। পাহারা বসানো হয়েছে, যাতে একটা জানা সম্পন্ন হয়।"
          },
          {
            "en": "The verse has three clauses. The first, about knowing that the messages were conveyed, is where the commentators divide, because the Arabic does not name who knows. The second and third, wa-ahata bima ladayhim wa-ahsa kulla shay'in 'adada, speak of Allah: He has encompassed what is with them and counted every thing in number. Earlier, in 72:23, the Prophet ﷺ was told to say that he owns nothing but the delivery from Allah and His messages. The surah now ends on that delivery, guarded on its way and complete.",
            "bn": "আয়াতে তিনটি অংশ। প্রথম অংশে আছে বাণী পৌঁছানোর খবর জানার কথা, আর তাফসীরকারদের মতভেদ এখানেই। কারণ আরবি বাক্যটা বলে দেয় না, জানবেন কে। দ্বিতীয় ও তৃতীয় অংশ, ওয়া আহাতা বিমা লাদাইহিম ওয়া আহসা কুল্লা শাইয়িন আদাদা, আল্লাহর কথা বলে: তাদের কাছে যা আছে তা তিনি ঘিরে রেখেছেন, আর প্রতিটি জিনিস গুনে রেখেছেন। এর আগে ৭২:২৩ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছিল, আল্লাহর পক্ষ থেকে পৌঁছে দেওয়া আর তাঁর বাণী ছাড়া তাঁর হাতে কিছু নেই। সূরাটা শেষ হচ্ছে সেই পৌঁছে দেওয়ার কথাতেই, যা পথে পাহারা পেয়েছে আর পুরোপুরি সম্পন্ন হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatada Names the Prophet",
          "bn": "কাতাদার মতে জানবেন নবী ﷺ"
        },
        "p": [
          {
            "en": "At-Tabari opens with the words: the people of interpretation differed over who is meant by li-ya'lama. Ibn Kathir frames the same question as one of the pronoun, and to whom it returns. The first answer comes from Qatada, through two chains in at-Tabari. In one, the Messenger of Allah ﷺ is to know that the messengers before him conveyed from their Lord and were guarded. In the other, through Ma'mar, he is to know that the messengers conveyed from Allah, and that Allah guarded the message and defended it.",
            "bn": "তাবারী শুরুই করেন এই বলে যে, লিয়া'লামা দিয়ে কাকে বোঝানো হয়েছে, তা নিয়ে তাফসীরবিদরা মতভেদ করেছেন। ইবন কাসীর একই প্রশ্ন তোলেন সর্বনাম ধরে: এটি কার দিকে ফেরে? প্রথম উত্তর কাতাদার, তাবারীতে দুটি সূত্রে। একটিতে আছে, রাসূলুল্লাহ ﷺ জানবেন যে তাঁর আগের রসূলরা তাদের রবের পক্ষ থেকে বাণী পৌঁছে দিয়েছেন এবং তাঁদের হেফাজত করা হয়েছে। মা'মারের মাধ্যমে আসা অন্যটিতে আছে, তিনি জানবেন যে রসূলরা আল্লাহর বাণী পৌঁছে দিয়েছেন, আর আল্লাহ সেই বাণী হেফাজত করেছেন ও তা থেকে আক্রমণ ঠেকিয়েছেন।"
          },
          {
            "en": "Ibn Kathir gives Ma'mar's line through 'Abd ar-Razzaq, and in his copy it is the angels who guarded the message and defended it; he adds that Sa'id ibn Abi 'Aruba reported the same from Qatada. Al-Qurtubi pairs Qatada with Muqatil: Muhammad is to know that the messengers before him conveyed the message as he conveyed it. He supplies an unstated link for the purpose clause: We told him that We guard the revelation, so that he would know the earlier messengers stood where he stood, conveying in truth. Al-Muyassar follows this reading, adding that he was guarded from the jinn as they were.",
            "bn": "ইবন কাসীর মা'মারের বর্ণনাটি আনেন আবদুর রাযযাকের সূত্রে। তাঁর উদ্ধৃতিতে বাণী হেফাজত করেছেন আর তা থেকে আক্রমণ ঠেকিয়েছেন ফেরেশতারা। তিনি যোগ করেন, সাঈদ ইবন আবী আরুবাও কাতাদা থেকে একই কথা বর্ণনা করেছেন। কুরতুবী কাতাদার সঙ্গে মুকাতিলের নাম জুড়ে দেন: মুহাম্মাদ ﷺ জানবেন, তিনি যেভাবে বাণী পৌঁছে দিয়েছেন, তাঁর আগের রসূলরাও সেভাবেই দিয়েছিলেন। 'যাতে'-র সঙ্গে জোড়া লাগানোর জন্য তিনি একটা উহ্য কথা ধরে নেন: আমরা তাঁকে জানিয়েছি যে আমরা ওহী হেফাজত করি, যাতে তিনি বোঝেন সত্য ও সততার সঙ্গে বাণী পৌঁছানোয় আগের রসূলরাও তাঁর মতোই ছিলেন। মুয়াসসারও এ ব্যাখ্যাই নেয়, সঙ্গে যোগ করে: তাঁদের মতো তাঁকেও জিনদের হাত থেকে রক্ষা করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari's Grammatical Reason",
          "bn": "তাবারীর যুক্তি বাক্যের গঠনে"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the question open. After listing the views, he says that the most correct of them, in his judgement, is that the Messenger is to know that the messengers before him conveyed their Lord's messages. His reason is grammatical. Li-ya'lama hangs on the sentence before it, He sends watchers before him and behind him, and that sentence is a report about the messenger. Since the guarding is told about the messenger, the knowing it serves must be his too. Ibn Kathir records that Ibn Jarir chose this view.",
            "bn": "তাবারী প্রশ্নটা খোলা রেখে যান না। মতগুলো সাজিয়ে বলার পর তিনি জানান, তাঁর বিচারে সবচেয়ে সঠিক মত হলো: রসূল জানবেন যে তাঁর আগের রসূলরা তাঁদের রবের বাণী পৌঁছে দিয়েছেন। তাঁর যুক্তি বাক্যের গঠন থেকে। লিয়া'লামা ঝুলে আছে আগের বাক্যের সঙ্গে, যেখানে বলা হয়েছে তিনি রসূলের সামনে-পেছনে পাহারাদার পাঠান। আর সেই বাক্য রসূল সম্পর্কেই খবর। পাহারার কথা যেহেতু রসূলকে নিয়ে, তাই সেই পাহারা যে জানার জন্য, সে জানাও তাঁরই। ইবন কাসীরও উল্লেখ করেন যে ইবন জারীর এ মতই বেছে নিয়েছেন।"
          },
          {
            "en": "Then, in the last lines of his commentary on the surah, at-Tabari adds one more report and leaves it without remark. Through Shu'ba, Sa'id ibn Jubayr is quoted on the passage from except one He approves to counted every thing in number: so that the messengers know that their Lord has encompassed them, and so they convey His messages. Al-Qurtubi gives Ibn Jubayr a similar line on wa-ahata: the messengers are to know that their Lord's knowledge surrounds what is with them, so they deliver. Here the knower is the messenger, but what he learns concerns Allah.",
            "bn": "তারপর সূরার তাফসীরের একেবারে শেষ লাইনগুলোতে তাবারী আরও একটি বর্ণনা আনেন, কোনো মন্তব্য ছাড়াই। শু'বার সূত্রে সাঈদ ইবন জুবাইর 'তবে যাকে তিনি পছন্দ করেন' থেকে 'প্রতিটি জিনিস গুনে রেখেছেন' পর্যন্ত অংশ সম্পর্কে বলেন: যাতে রসূলরা জানেন যে তাঁদের রব তাঁদের ঘিরে রেখেছেন, আর তাই তাঁরা তাঁর বাণী পৌঁছে দেন। কুরতুবীও ওয়া আহাতা প্রসঙ্গে ইবন জুবাইরের প্রায় একই কথা আনেন: রসূলরা জানবেন, তাঁদের কাছে যা আছে তাঁদের রবের জ্ঞান তা ঘিরে আছে, ফলে তাঁরা বাণী পৌঁছে দেবেন। এখানে জ্ঞাতা রসূল নিজেই, কিন্তু তিনি যা জানেন তা আল্লাহ সম্পর্কে।"
          }
        ]
      },
      {
        "h": {
          "en": "Jibril With Four Guardians",
          "bn": "জিবরাঈলের সঙ্গে চার প্রহরী"
        },
        "p": [
          {
            "en": "A second answer makes the conveyors angels. At-Tabari's chain runs through Sa'id ibn Jubayr to Ibn 'Abbas, who said of the watchers in 72:27: four guardians from the angels, with Jibril. So that Muhammad may know, he went on, that they conveyed the messages of their Lord. The same report adds that Jibril never brought down any part of the revelation without four guardians with him. This is Ibn 'Abbas explaining the verse, not a saying of the Prophet ﷺ, and none of the commentaries fetched for this verse attaches a hadith of the Prophet to it.",
            "bn": "দ্বিতীয় উত্তরে বাণী পৌঁছে দেন ফেরেশতারা। তাবারীর সনদ সাঈদ ইবন জুবাইর হয়ে ইবন আব্বাস (রাঃ) পর্যন্ত গেছে। ৭২:২৭ আয়াতের পাহারাদারদের সম্পর্কে তিনি বলেন: জিবরাঈলের সঙ্গে ফেরেশতাদের মধ্য থেকে চারজন প্রহরী। তারপর বলেন, যাতে মুহাম্মাদ ﷺ জানেন যে তাঁরা তাঁদের রবের বাণী পৌঁছে দিয়েছেন। একই বর্ণনায় আছে, জিবরাঈল ওহীর কোনো অংশ নিয়েই চারজন প্রহরী ছাড়া নামেননি। এটি আয়াতের ব্যাপারে ইবন আব্বাসের (রাঃ) ব্যাখ্যা, নবী ﷺ-এর বাণী নয়। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এখানে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "Ibn Kathir quotes the same chain from Ibn Jarir, ending it at Sa'id, notes that Ibn Abi Hatim recorded it from Ya'qub al-Qummi, and adds that ad-Dahhak, as-Suddi and Yazid ibn Abi Habib said the same. Al-Qurtubi gives it as Ibn Jubayr's: Muhammad is to know that Jibril and those with him conveyed his Lord's message to him. Al-Baghawi reads the verse this way outright: the messenger is to know that the angels conveyed. On this view the guarded road runs from heaven to the Prophet ﷺ, and he is assured that it arrived intact.",
            "bn": "ইবন কাসীর ইবন জারীর থেকে একই সনদ উদ্ধৃত করেন, তবে থামেন সাঈদে গিয়ে। তিনি জানান, ইবন আবী হাতিমও ইয়াকুব আল-কুম্মীর সূত্রে এটি বর্ণনা করেছেন, আর দাহহাক, সুদ্দী ও ইয়াযীদ ইবন আবী হাবীবও এমনই বলেছেন। কুরতুবী কথাটা ইবন জুবাইরের নামে আনেন: মুহাম্মাদ ﷺ জানবেন যে জিবরাঈল ও তাঁর সঙ্গীরা তাঁর রবের বাণী তাঁর কাছে পৌঁছে দিয়েছেন। বাগাভী সরাসরি এ অর্থই নেন: রসূল জানবেন যে ফেরেশতারা বাণী পৌঁছে দিয়েছেন। এ মত অনুযায়ী পাহারা-ঘেরা পথটা আসমান থেকে নবী ﷺ পর্যন্ত, আর তিনি নিশ্চিত হন যে বাণী অক্ষত অবস্থায় পৌঁছেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Deniers, Iblis, and Eavesdroppers",
          "bn": "অস্বীকারকারী, ইবলীস ও চোরা শ্রোতা"
        },
        "p": [
          {
            "en": "A third answer turns to the opponents. Mujahid, in at-Tabari and Ibn Kathir: so that whoever belied the messengers may know that they conveyed the messages of their Lord. At-Tabari files it under the view that the idolaters are meant. Ibn Kathir sets beside it a report from al-'Awfi from Ibn 'Abbas: the watchers are angels following one another, guarding the Prophet from Shaytan until what he was sent with is made plain, so that the people of shirk may know. After both, Ibn Kathir remarks: wa fi hadha nazar, this is open to question.",
            "bn": "তৃতীয় উত্তরে আসে বিরোধীদের কথা। তাবারী ও ইবন কাসীরে মুজাহিদের ব্যাখ্যা: যাতে রসূলদের যারা মিথ্যা বলেছে, তারা জানে যে রসূলরা তাদের রবের বাণী পৌঁছে দিয়েছেন। তাবারী এটিকে রাখেন সেই মতের ঘরে, যেখানে মুশরিকদের কথা বোঝানো হয়েছে। ইবন কাসীর এর পাশে আনেন আওফীর সূত্রে ইবন আব্বাসের (রাঃ) একটি বর্ণনা: পাহারাদাররা হলেন একের পর এক আসা ফেরেশতা। নবী ﷺ যা নিয়ে প্রেরিত, তা স্পষ্ট হওয়া পর্যন্ত তাঁরা তাঁকে শয়তান থেকে রক্ষা করেন, যাতে শিরকের লোকেরা জানে। দুটি বর্ণনার পরই ইবন কাসীর মন্তব্য করেন: ওয়া ফী হাযা নাযার, অর্থাৎ এ কথা প্রশ্নসাপেক্ষ।"
          },
          {
            "en": "Al-Qurtubi widens the list with views each introduced by it was said. The messengers are to know that the angels conveyed. Any messenger at all is to know that the other messengers conveyed. Iblis is to know that the messages arrived free of his mixing and of his followers' theft. Ibn Qutayba, named by al-Qurtubi, says the jinn are to know that the messengers conveyed what came down to them, and that the jinn did not convey it by stealing a hearing. These readings speak of the parties the text speaks of, and license nothing against any person or community living today.",
            "bn": "কুরতুবী তালিকাটা আরও বড় করেন, প্রতিটি মত 'বলা হয়েছে' দিয়ে শুরু করে। রসূলরা জানবেন যে ফেরেশতারা বাণী পৌঁছে দিয়েছেন। যেকোনো রসূল জানবেন যে অন্য রসূলরা বাণী পৌঁছে দিয়েছেন। ইবলীস জানবে যে বাণী তার মিশ্রণ আর তার সাঙ্গপাঙ্গদের চুরি থেকে মুক্ত থেকে পৌঁছেছে। কুরতুবী ইবন কুতাইবার নাম নিয়ে বলেন: জিনরা জানবে যে রসূলরা তাঁদের উপর নাজিল হওয়া বাণী পৌঁছে দিয়েছেন, আর জিনরা চুরি করে শুনে তা পৌঁছায়নি। এ ব্যাখ্যাগুলো কেবল সেই পক্ষগুলোর কথাই বলে, যাদের কথা আয়াতে আছে। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো অনুমতি দেয় না।"
          },
          {
            "en": "One reading changes the vowel. Al-Baghawi reports that Ya'qub read li-yu'lama, with the first letter given damma: so that it may be known, meaning that people may know the messengers conveyed. Ibn Kathir relays this through al-Baghawi. Al-Qurtubi names the readers as Ibn 'Abbas, Mujahid, Humayd and Ya'qub, and says the body of readers read li-ya'lama, with the meanings already listed. On Ya'qub's reading the knowing passes to people at large, and the search for one subject falls away.",
            "bn": "একটি কিরাআতে স্বরচিহ্ন বদলে যায়। বাগাভী জানান, ইয়াকুব পড়েছেন লিয়ু'লামা, প্রথম অক্ষরে পেশ দিয়ে: যাতে জানা যায়, অর্থাৎ মানুষ জানতে পারে যে রসূলরা বাণী পৌঁছে দিয়েছেন। ইবন কাসীর কথাটা বাগাভীর সূত্রেই আনেন। কুরতুবী এ কিরাআতের পাঠকদের নাম দেন ইবন আব্বাস (রাঃ), মুজাহিদ, হুমাইদ ও ইয়াকুব। তিনি বলেন, অধিকাংশ কারী পড়েছেন লিয়া'লামা, আর তার অর্থ ওপরে বলা মতগুলোই। ইয়াকুবের কিরাআতে জানার দায়িত্ব চলে যায় সাধারণ মানুষের কাছে। তখন একজন নির্দিষ্ট জ্ঞাতা খোঁজার প্রশ্নই আর থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Allah Is the Knower",
          "bn": "জ্ঞাতা যদি হন আল্লাহ"
        },
        "p": [
          {
            "en": "A last answer makes Allah the subject. Al-Qurtubi quotes az-Zajjaj: so that Allah may know that His messengers conveyed His messages, read with the plain ya'. Az-Zajjaj compares 3:142, where Allah has not yet known those of you who strive and known the patient, and explains: so that Allah knows it with a knowledge of witnessing, as He knew it as unseen. The knowing meant is knowledge of a thing as it actually happens, set beside the knowledge He already had of it before it happened.",
            "bn": "শেষ উত্তরে জ্ঞাতা স্বয়ং আল্লাহ। কুরতুবী যাজ্জাজের কথা উদ্ধৃত করেন: যাতে আল্লাহ জানেন যে তাঁর রসূলরা তাঁর বাণী পৌঁছে দিয়েছেন, ইয়া-তে যবর দিয়ে সাধারণ পাঠে। যাজ্জাজ এর তুলনা দেন ৩:১৪২ আয়াতের সঙ্গে, যেখানে বলা হয়েছে আল্লাহ এখনো জানেননি তোমাদের মধ্যে কারা জিহাদ করেছে আর কারা ধৈর্যশীল। তাঁর ব্যাখ্যা: আল্লাহ বিষয়টি জানবেন প্রত্যক্ষ দেখার জ্ঞানে, যেমন তিনি তা অদৃশ্য অবস্থায় আগে থেকেই জানতেন। অর্থাৎ এখানে কথা হচ্ছে ঘটনাটি বাস্তবে ঘটার জ্ঞান নিয়ে। ঘটার আগে থেকেই তাঁর যে জ্ঞান ছিল, এটি তার পাশে রাখা হয়েছে।"
          },
          {
            "en": "Ibn Kathir calls it possible that the pronoun returns to Allah, and says Ibn al-Jawzi relates this view in Zad al-Masir. The meaning, he explains, is that Allah guards His messengers with His angels so they can deliver, and guards the revelation He sends them, so that He may know they have conveyed. He compares 2:143 and 29:11, then adds a qualifier that must not be lost: Allah knows all things before they come to be, definitely and without doubt. That, he says, is why the verse goes on: and He has encompassed what is with them and counted every thing in number.",
            "bn": "ইবন কাসীর বলেন, সর্বনামটি আল্লাহর দিকে ফেরাও সম্ভব। ইবনুল জাওযী যাদুল মাসীরে এ মত উল্লেখ করেছেন। অর্থটা তিনি এভাবে বোঝান: আল্লাহ ফেরেশতাদের দিয়ে তাঁর রসূলদের হেফাজত করেন, যাতে তাঁরা বাণী পৌঁছাতে পারেন। তাঁদের কাছে পাঠানো ওহীও তিনি হেফাজত করেন, যাতে তিনি জানেন যে তাঁরা পৌঁছে দিয়েছেন। তিনি এর তুলনা দেন ২:১৪৩ ও ২৯:১১ আয়াতের সঙ্গে। তারপর এমন এক শর্ত যোগ করেন, যা কিছুতেই বাদ দেওয়া চলে না: আল্লাহ সবকিছু ঘটার আগেই জানেন, নিশ্চিতভাবে, কোনো সন্দেহ ছাড়া। তাঁর মতে এ কারণেই আয়াত এরপর বলে: তাদের কাছে যা আছে তিনি তা ঘিরে রেখেছেন, আর প্রতিটি জিনিস গুনে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "His Knowledge Around Them",
          "bn": "তাদের ঘিরে তাঁর জ্ঞান"
        },
        "p": [
          {
            "en": "Wa-ahata bima ladayhim. At-Tabari glosses it: He knew all that is with them. Al-Baghawi: Allah knew what is with the messengers, and nothing of it was hidden from Him. Al-Qurtubi widens the them: His knowledge has encompassed what is with the messengers and what is with the angels. As-Sa'di adds what they kept secret and what they made public. Al-Muyassar spells out the contents as laws, rulings and the rest, outward and inward, none of which escapes Him.",
            "bn": "ওয়া আহাতা বিমা লাদাইহিম। তাবারীর ব্যাখ্যা: তাদের কাছে যা কিছু আছে, সবই তিনি জানেন। বাগাভী বলেন: রসূলদের কাছে যা আছে আল্লাহ তা জানেন, এর কিছুই তাঁর কাছে গোপন থাকে না। কুরতুবী 'তাদের' পরিধি বাড়িয়ে দেন: তাঁর জ্ঞান ঘিরে রেখেছে রসূলদের কাছে যা আছে তা-ও, ফেরেশতাদের কাছে যা আছে তা-ও। সা'দী যোগ করেন, তারা যা গোপন রেখেছে আর যা প্রকাশ করেছে। মুয়াসসার জিনিসগুলোর নাম দেয়: শরীয়ত, বিধিবিধান ও অন্য সবকিছু, প্রকাশ্য ও গোপন। এর কোনোটিই তাঁর জ্ঞানের বাইরে যায় না।"
          },
          {
            "en": "As-Sa'di, notably, does not name the knower in li-ya'lama. He glosses it only with the words by that, meaning by the guarding, and adds that they conveyed by the means Allah made for them. Whatever the subject, the clause that follows leaves nothing outside Allah's knowledge, and Ibn Kathir cites it as the sign that Allah knows all things before they come to be. The messengers carried the messages, the angels guarded them, and Allah held both the carriers and what they carried.",
            "bn": "লক্ষ করার মতো ব্যাপার, সা'দী লিয়া'লামা-র জ্ঞাতার নাম বলেন না। তিনি শুধু যোগ করেন 'এর দ্বারা', অর্থাৎ ওই পাহারার দ্বারা। সঙ্গে বলেন, আল্লাহ তাঁদের জন্য যেসব উপায় করে দিয়েছেন, সেগুলোর মাধ্যমেই তাঁরা বাণী পৌঁছে দিয়েছেন। জ্ঞাতা যে-ই হোন, পরের অংশ আল্লাহর জ্ঞানের বাইরে কিছুই রাখে না। ইবন কাসীর এ অংশকেই প্রমাণ হিসেবে দেখান যে আল্লাহ সবকিছু ঘটার আগেই জানেন। রসূলরা বাণী বহন করেছেন, ফেরেশতারা পাহারা দিয়েছেন, আর বাহক ও বাহিত বাণী দুটোই ছিল আল্লাহর জ্ঞানের মুঠোয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Thing Held by Number",
          "bn": "প্রতিটি জিনিস সংখ্যায় গোনা"
        },
        "p": [
          {
            "en": "Wa-ahsa kulla shay'in 'adada. At-Tabari: He knew the number of all things, and none of them was hidden from Him. Al-Baghawi quotes Ibn 'Abbas: He counted what He created and knew its number, and knowledge of nothing escaped Him, even the weights of the tiniest specks and of mustard seeds. Al-Qurtubi and al-Baghawi both parse 'adadan two ways: as a state, He counted every thing in the state of number, or as a verbal noun, He counted every thing with a counting. Al-Qurtubi then calls Him al-Muhsi, al-Muhit, al-'Alim and al-Hafiz of every thing.",
            "bn": "ওয়া আহসা কুল্লা শাইয়িন আদাদা। তাবারীর ব্যাখ্যা: তিনি সব জিনিসের সংখ্যা জানেন, কোনোটিই তাঁর কাছে গোপন নয়। বাগাভী ইবন আব্বাসের (রাঃ) কথা আনেন: তিনি যা সৃষ্টি করেছেন তা গুনে রেখেছেন, তার সংখ্যা জানেন। কোনো কিছুর জ্ঞানই তাঁর হাতছাড়া হয়নি, এমনকি অতি ক্ষুদ্র কণা আর সরিষার দানার ওজনও না। কুরতুবী ও বাগাভী দুজনেই 'আদাদান' শব্দের দুটি ব্যাকরণগত ব্যাখ্যা দেন। হয় এটি অবস্থা বোঝায়: তিনি প্রতিটি জিনিস সংখ্যার অবস্থায় গুনেছেন। নয়তো এটি ক্রিয়াবাচক বিশেষ্য: তিনি প্রতিটি জিনিস গুনে গুনে রেখেছেন। এরপর কুরতুবী তাঁকে বলেন প্রতিটি জিনিসের আল-মুহসী, আল-মুহীত, আল-আলীম ও আল-হাফীয।"
          },
          {
            "en": "Ma'arif al-Qur'an makes the count concrete. Allah, it says, knows the exact number of particles in the mountains, of drops in all the oceans, of drops in every rainfall, and of leaves on all the trees in the world. Its stated aim is that no one should misunderstand the exception clause in the verses just before: the whole of the unseen is reserved for Allah alone. Ma'arif refers the reader to 27:65 for the full discussion, where none in the heavens and the earth knows the unseen except Allah.",
            "bn": "মাআরিফুল কুরআন হিসাবটাকে চোখের সামনে এনে দেয়। সেখানে বলা হয়েছে, পাহাড়গুলোতে কতগুলো কণা আছে, সব সাগরে কত ফোঁটা পানি, প্রতিটি বৃষ্টিতে কত ফোঁটা ঝরে, আর দুনিয়ার সব গাছে কতগুলো পাতা, আল্লাহ তার সঠিক সংখ্যা জানেন। এর ঘোষিত উদ্দেশ্য, ঠিক আগের আয়াতগুলোর ব্যতিক্রমের অংশটা নিয়ে কেউ যেন ভুল না বোঝে: অদৃশ্যের পূর্ণ জ্ঞান একমাত্র আল্লাহর। বিস্তারিত আলোচনার জন্য মাআরিফুল কুরআন পাঠককে পাঠায় ২৭:৬৫ আয়াতে, যেখানে বলা হয়েছে আসমান ও জমিনে আল্লাহ ছাড়া কেউ অদৃশ্যের খবর জানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Al-Jinn Leaves Behind",
          "bn": "সূরা জিন যা রেখে যায়"
        },
        "p": [
          {
            "en": "As-Sa'di closes the surah with a list of its benefits. The jinn exist, and they are responsible beings, commanded and forbidden and repaid for their deeds. The Messenger of Allah ﷺ was sent to the jinn as he was sent to mankind, since Allah turned a group of jinn towards him to listen to what was revealed and carry it to their people. Among the other benefits he counts the jinn's intelligence and courtesy in speech, Allah's care for His Messenger and His guarding of what he brought, and that knowledge of the unseen belongs to Allah alone.",
            "bn": "সূরার শেষে সা'দী এর শিক্ষাগুলোর একটা তালিকা দেন। জিনদের অস্তিত্ব আছে, আর তারা দায়বদ্ধ সৃষ্টি: তাদের আদেশ দেওয়া হয়, নিষেধ করা হয়, আর আমলের প্রতিদান দেওয়া হয়। রাসূলুল্লাহ ﷺ যেমন মানুষের রসূল, তেমনি জিনদেরও রসূল। কারণ আল্লাহ একদল জিনকে তাঁর দিকে ফিরিয়ে দিয়েছিলেন, যাতে তারা তাঁর কাছে নাজিল হওয়া বাণী শোনে আর নিজেদের জাতির কাছে পৌঁছে দেয়। অন্য শিক্ষার মধ্যে তিনি গোনেন জিনদের বুদ্ধি ও কথাবার্তায় শিষ্টাচার, নিজের রসূলের প্রতি আল্লাহর যত্ন, তিনি যা এনেছেন তার হেফাজত, আর এ কথা যে অদৃশ্যের জ্ঞান একমাত্র আল্লাহর।"
          },
          {
            "en": "He also draws out the surah's case against shirk: if the Messenger ﷺ owns no benefit or harm for anyone, not even for himself, then no creature deserves even a speck's weight of worship. The last verse gathers that case together. The messengers delivered, guarded on every side, and He who sent them holds all that they hold and has counted every thing. For a reader the message has arrived whole. What remains is to receive it whole, pass it on with nothing added, and live knowing that nothing done falls outside the count.",
            "bn": "সা'দী সূরাটি থেকে শিরকের বিরুদ্ধে যুক্তিও বের করে আনেন: রাসূলুল্লাহ ﷺ যদি কারও উপকার বা ক্ষতির মালিক না হন, এমনকি নিজেরও না, তাহলে কোনো সৃষ্টি এক কণা পরিমাণ ইবাদতেরও হকদার নয়। শেষ আয়াত সেই যুক্তিকে এক জায়গায় জড়ো করে। রসূলরা বাণী পৌঁছে দিয়েছেন, চারদিক থেকে পাহারায় ঘেরা অবস্থায়। আর যিনি তাঁদের পাঠিয়েছেন, তাঁদের কাছে যা আছে সবই তাঁর জ্ঞানে, প্রতিটি জিনিস তাঁর গোনা। পাঠকের কাছে বাণী পৌঁছেছে পুরোটা। এখন বাকি কাজ হলো পুরোটা গ্রহণ করা, কিছু না জুড়ে অন্যকে পৌঁছে দেওয়া, আর এ কথা মনে রেখে বাঁচা যে কোনো আমলই হিসাবের বাইরে পড়ে না।"
          }
        ]
      }
    ]
  }
});
