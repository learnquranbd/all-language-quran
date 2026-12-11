/**
 * Tadabbur long-form articles — surah 110.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "110:1": {
    "sections": [
      {
        "h": {
          "en": "Help Named for Its Giver",
          "bn": "দাতার নামে চিহ্নিত সাহায্য"
        },
        "p": [
          {
            "en": "Idha ja'a nasru Allahi wal-fath: when the help of Allah has come, and the opening. Five Arabic words open Surat an-Nasr, the surah that takes its name from the word nasr. Two things arrive in the verse. The first is a help that is tied to Allah before anything else is said about it. The second is al-fath, an opening or conquest, given the definite article as something the listener already knows. No army, leader or plan is named. The verse names one Giver and one event, and then leaves its sentence open.",
            "bn": "ইযা জাআ নাসরুল্লাহি ওয়াল ফাতহ: যখন আসবে আল্লাহর সাহায্য, আর বিজয়। আরবিতে পাঁচটি শব্দ দিয়ে শুরু হয় সূরা আন-নাসর, যার নামই এসেছে নাসর শব্দটি থেকে। আয়াতে দুটি জিনিস আসে। প্রথমটি সাহায্য, যার সম্পর্কে আর কিছু বলার আগেই তাকে আল্লাহর সঙ্গে জুড়ে দেওয়া হয়েছে। দ্বিতীয়টি আল-ফাতহ, মানে খুলে যাওয়া বা বিজয়। শব্দটি এসেছে নির্দিষ্ট রূপে, যেন শ্রোতা আগে থেকেই জানে কোন বিজয়ের কথা। কোনো বাহিনী, নেতা বা পরিকল্পনার নাম নেই। আয়াত নাম নেয় একজন দাতার আর একটি ঘটনার, তারপর বাক্যটা খোলা রেখে দেয়।"
          },
          {
            "en": "The sentence is completed by what follows. 110:2 adds a sight, people entering the religion of Allah in crowds, and 110:3 gives the response: glorify your Lord with His praise and seek His forgiveness. That third verse has its own article, which treats the response at length. This one stays with the opening clause: what nasr means and against whom it came, which fath is meant, whether idha speaks of something already past or still to come, and what one commentator reports about how the event came about.",
            "bn": "বাক্যটা পূর্ণ হয় পরের আয়াতগুলোতে। ১১০:২ যোগ করে একটি দৃশ্য: মানুষ দলে দলে আল্লাহর দীনে প্রবেশ করছে। আর ১১০:৩ জানায় তখন কী করতে হবে: প্রতিপালকের প্রশংসাসহ তাঁর পবিত্রতা ঘোষণা করো, তাঁর কাছে ক্ষমা চাও। ওই তৃতীয় আয়াত নিয়ে আলাদা প্রবন্ধ আছে, সেখানে এ জবাবের বিস্তারিত আলোচনা হয়েছে। এ লেখা থাকবে শুরুর বাক্যাংশ নিয়েই। নাসর মানে কী, সাহায্য এসেছিল কার বিরুদ্ধে, কোন ফাতহের কথা হচ্ছে, ইযা শব্দটি অতীতের কথা বলছে নাকি ভবিষ্যতের, আর ঘটনাটা কীভাবে ঘটেছিল সে বিষয়ে একজন তাফসীরকার কী বর্ণনা করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain That Helps the Land",
          "bn": "যে বৃষ্টি মাটিকে সাহায্য করে"
        },
        "p": [
          {
            "en": "Al-Qurtubi defines nasr as 'awn, help, and traces it to an Arab expression: nasara al-ghaythu al-ard, the rain has helped the land, said when rain aids the land's growth out of its drought. He quotes a line of poetry that uses the verb of land, then gives the related forms: nasarahu 'ala 'aduwwihi, he helped him against his enemy; istansarahu, he asked him for help; tanasaru, they helped one another. On that picture, help is something that reaches the ground from outside and lets it grow again after a dry spell.",
            "bn": "কুরতুবী নাসরের অর্থ করেন 'আওন, অর্থাৎ সাহায্য। শব্দটির মূল তিনি খুঁজে পান আরবদের একটি কথায়: নাসারাল গাইসুল আরদ, বৃষ্টি জমিনকে সাহায্য করেছে। খরার পর বৃষ্টি যখন মাটিকে আবার ফসল ফলাতে সাহায্য করে, তখন আরবরা এভাবে বলত। তিনি একটি কবিতার চরণ উদ্ধৃত করেন, যেখানে ক্রিয়াটি জমির বেলায় ব্যবহৃত হয়েছে। তারপর দেন সংশ্লিষ্ট রূপগুলো: নাসারাহু আলা আদুওবিহি, শত্রুর বিরুদ্ধে তাকে সাহায্য করল; ইসতানসারাহু, তার কাছে সাহায্য চাইল; তানাসারূ, তারা একে অপরকে সাহায্য করল। এ ছবিতে সাহায্য এমন জিনিস, যা বাইরে থেকে মাটিতে নামে আর শুকনো দিনের পর তাকে আবার সবুজ করে তোলে।"
          },
          {
            "en": "Help against whom? At-Tabari reads it as Allah's help to Muhammad ﷺ against his own people of Quraysh, and al-Qurtubi names at-Tabari for that view. Al-Baghawi glosses: when the help of Allah comes to you, O Muhammad, against those who opposed you, and they are Quraysh. The Muyassar has: when help against the disbelievers of Quraysh is complete for you, O Messenger. Al-Qurtubi adds a wider view under it is said: help against every disbeliever who fought him, since the final outcome of the help was his.",
            "bn": "সাহায্য কার বিরুদ্ধে? তাবারী একে পড়েন নিজ জাতি কুরাইশের বিরুদ্ধে মুহাম্মাদ ﷺ-এর প্রতি আল্লাহর সাহায্য হিসেবে, আর কুরতুবী এ মতের জন্য তাবারীর নাম উল্লেখ করেন। বাগাভীর ব্যাখ্যা: হে মুহাম্মাদ, যারা তোমার শত্রুতা করেছে তাদের বিরুদ্ধে যখন আল্লাহর সাহায্য তোমার কাছে আসবে, আর তারা হলো কুরাইশ। মুয়াসসার বলে: হে রাসূল, কুরাইশের কাফিরদের বিরুদ্ধে যখন তোমার সাহায্য পূর্ণ হবে। কুরতুবী 'বলা হয়' বলে আরও বিস্তৃত একটি মত যোগ করেন: যে কাফিরই তাঁর বিরুদ্ধে লড়েছে, তাদের সবার বিরুদ্ধে সাহায্য, কারণ সাহায্যের শেষ ফল তাঁরই পক্ষে গিয়েছিল।"
          },
          {
            "en": "At-Tabari also carries a line from Ibn Zayd that joins the verse's two nouns: the help was when Allah gave him the opening and helped him. In that reading the help is dated by the opening: the two arrive together, the help that was given and the door that it opened. The verse itself keeps them side by side with a single wa, and leaves the reader to hold both.",
            "bn": "তাবারী ইবন যায়দের একটি কথাও এনেছেন, যা আয়াতের দুটি শব্দকে এক সুতোয় বাঁধে: সাহায্য তখনই, যখন আল্লাহ তাঁর জন্য বিজয়ের দরজা খুলে দিলেন আর তাঁকে সাহায্য করলেন। এ পাঠে সাহায্যের সময় চেনা যায় বিজয় দিয়ে। দুটি আসে একসঙ্গে: যে সাহায্য এল, আর সে সাহায্যে যে দরজা খুলল। আয়াত নিজে দুটিকে পাশাপাশি রেখেছে একটি মাত্র 'ওয়া' দিয়ে, আর দুটিকেই একসঙ্গে ধরে রাখার ভার পাঠকের উপর ছেড়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Makkah, Cities, or Knowledge",
          "bn": "মক্কা, নগর, নাকি জ্ঞান"
        },
        "p": [
          {
            "en": "Most of the commentators fetched for this verse read al-fath as the conquest of Makkah. Al-Qurtubi reports it from al-Hasan, Mujahid and others. At-Tabari gives it as his own gloss and supports it with a chain to Mujahid. Al-Baghawi, as-Sa'di and the Muyassar say the same. Ma'arif al-Qur'an goes further and calls the reference to the promised conquest of Makkah a matter of complete unanimity, and the abridged English Ibn Kathir says there is only one view concerning it.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার বেশির ভাগ আল-ফাতহ মানে মক্কা বিজয় বলেছে। কুরতুবী এ মত বর্ণনা করেন হাসান, মুজাহিদ ও অন্যদের থেকে। তাবারী নিজের ব্যাখ্যা হিসেবে এ অর্থ দেন, আর মুজাহিদ পর্যন্ত একটি সনদে তার সমর্থন আনেন। বাগাভী, সা'দী ও মুয়াসসারও একই কথা বলেন। মাআরিফুল কুরআন আরও এক ধাপ এগিয়ে বলে, এখানে প্রতিশ্রুত মক্কা বিজয়ের কথা হচ্ছে, আর এ বিষয়ে পূর্ণ ঐকমত্য আছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, এ বিষয়ে মত একটিই।"
          },
          {
            "en": "Al-Qurtubi's own page, though, records more. Ibn 'Abbas and Sa'id ibn Jubayr, he reports, said it is the opening of the cities and the palaces. Under it is said he adds two further views: the opening of all lands, and the knowledge that Allah opened to him. The 110:3 article sets Ibn Kathir's single view against a cities-and-palaces answer in one of at-Tabari's chains. Here the same answer stands under the names of Ibn 'Abbas and Sa'id ibn Jubayr. The claims of a single view and the listed alternatives are left side by side, as the sources give them.",
            "bn": "তবে কুরতুবীর নিজের পাতায় আরও মত আছে। তিনি জানান, ইবন আব্বাস (রাঃ) ও সাঈদ ইবন জুবাইর বলেছেন, এ হলো নগর ও প্রাসাদসমূহ জয়। 'বলা হয়' বলে তিনি আরও দুটি মত যোগ করেন: সব দেশ জয়, আর আল্লাহ তাঁর জন্য যে জ্ঞানের দরজা খুলে দিয়েছিলেন। ১১০:৩-এর প্রবন্ধে ইবন কাসীরের 'একটিই মত'-এর পাশে তাবারীর এক সনদে আসা নগর-প্রাসাদের উত্তরটি রাখা হয়েছে। এখানে সেই একই উত্তর পাওয়া যাচ্ছে ইবন আব্বাস (রাঃ) ও সাঈদ ইবন জুবাইরের নামে। একটিমাত্র মতের দাবি আর বিকল্প মতগুলো, দুটিই পাশাপাশি রাখা হলো, যেভাবে সূত্রে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Has It Come, or Will It?",
          "bn": "এসে গেছে, নাকি আসবে?"
        },
        "p": [
          {
            "en": "The verse begins with idha, which normally means when and looks ahead. Al-Qurtubi offers two readings. In the first, idha here carries the sense of qad: the help of Allah has come, because the surah came down after the conquest. Then he allows a second as possible: its meaning may be when it comes to you. The first hears the verse as news of something done; the second hears a promise still waiting to be kept. He states the first plainly and leaves the second open.",
            "bn": "আয়াত শুরু হয় ইযা দিয়ে। সাধারণত এর মানে 'যখন', আর চোখ থাকে সামনের দিকে। কুরতুবী দুটি পাঠ দেন। প্রথম পাঠে এখানে ইযা মানে কাদ: আল্লাহর সাহায্য এসে গেছে, কারণ সূরাটি নাজিল হয়েছিল বিজয়ের পরে। তারপর দ্বিতীয়টিকে তিনি সম্ভাব্য বলে মেনে নেন: অর্থ হতে পারে, যখন তা তোমার কাছে আসবে। প্রথম পাঠে আয়াতটি ঘটে যাওয়া বিষয়ের খবর। দ্বিতীয় পাঠে এক প্রতিশ্রুতি, যা পূরণের অপেক্ষায়। প্রথমটি তিনি সরাসরি বলেন, দ্বিতীয়টি খোলা রাখেন।"
          },
          {
            "en": "Ma'arif al-Qur'an takes up the same question from the other side. Its English says the scholars disagree whether the surah came down before or after the conquest, and that idha ja'a apparently indicates before. It cites Ruh al-Ma'ani, quoting al-Bahr al-Muhit, for a narration that the surah came down on the return from the Khaybar expedition, which preceded the conquest of Makkah. Reports that place it at the conquest or at the Farewell Pilgrimage, it suggests, may reflect the Prophet ﷺ reciting and proclaiming it on those occasions, so that people took that for its revelation.",
            "bn": "মাআরিফুল কুরআন একই প্রশ্নে উল্টো দিক থেকে কথা বলে। এর ইংরেজি সংস্করণ জানায়, সূরাটি বিজয়ের আগে নাজিল হয়েছিল না পরে, তা নিয়ে আলেমদের মতভেদ আছে, আর ইযা জাআ বাহ্যত আগের দিকেই ইঙ্গিত করে। রূহুল মাআনী আল-বাহরুল মুহীত থেকে একটি বর্ণনা উদ্ধৃত করেছে, মাআরিফ তা উল্লেখ করে: খায়বার অভিযান থেকে ফেরার পথে সূরাটি নাজিল হয়েছিল। আর খায়বার বিজয় হয়েছিল মক্কা বিজয়ের আগে। যেসব বর্ণনা একে মক্কা বিজয় বা বিদায় হজের সময়ের বলে, মাআরিফের মতে সেগুলোর ব্যাখ্যা এমন হতে পারে: নবী ﷺ ওই উপলক্ষগুলোতে সূরাটি তিলাওয়াত করে ঘোষণা দিয়েছিলেন, তাই লোকে ভেবেছিল তখনই তা নাজিল হয়েছে।"
          },
          {
            "en": "Where it came down is reported differently too. Al-Qurtubi calls the surah Madinan by consensus. Ma'arif al-Qur'an says the same, citing the consensus of scholars, and Ibn Kathir's Arabic calls it Madinan. Al-Baghawi's text opens with a single word, makkiyya, Makkan. The fetched sources do not reconcile the two descriptions, and they are recorded here as they stand. The other dating reports, on how long the Prophet ﷺ lived after the surah, are gathered in the 110:3 article and are not repeated.",
            "bn": "সূরাটি কোথায় নাজিল হয়েছিল, সে বর্ণনাও এক নয়। কুরতুবী বলেন, সর্বসম্মতিক্রমে এটি মাদানী। মাআরিফুল কুরআনও আলেমদের ঐকমত্যের কথা বলে একই কথা জানায়, আর ইবন কাসীরের আরবি তাফসীরেও একে মাদানী বলা হয়েছে। অথচ বাগাভীর লেখা শুরু হয় একটিমাত্র শব্দে: মাক্কিয়্যা, মক্কী। যেসব সূত্র দেখা হয়েছে, তারা এ দুই বিবরণের মধ্যে মিল ঘটায়নি। তাই দুটিই এখানে যেমন আছে তেমন রাখা হলো। সূরাটির পর নবী ﷺ কতদিন জীবিত ছিলেন, সে সংক্রান্ত অন্যান্য বর্ণনা ১১০:৩-এর প্রবন্ধে একত্র করা আছে, এখানে আর পুনরাবৃত্তি করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Surah of Leave-Taking",
          "bn": "বিদায় জানানোর সূরা"
        },
        "p": [
          {
            "en": "The surah has a second name. Al-Qurtubi notes that it is called Surat at-Tawdi', and Ma'arif al-Qur'an explains the word: tawdi' means bidding farewell, and since the surah indicates the approach of the Prophet's ﷺ death, it bids him farewell. As-Sa'di holds both sides of the opening together. In this noble surah, he writes, there is good news and a command to His Messenger for when it comes about, and an indication and an alert to what follows from it. The good news, he says, is Allah's help to His Messenger and His opening of Makkah.",
            "bn": "সূরাটির আরেকটি নাম আছে। কুরতুবী জানান, একে সূরা আত-তাওদী'ও বলা হয়। মাআরিফুল কুরআন শব্দটির ব্যাখ্যা দেয়: তাওদী' মানে বিদায় জানানো। সূরাটি যেহেতু নবী ﷺ-এর ইন্তেকাল ঘনিয়ে আসার ইঙ্গিত দেয়, তাই এটি তাঁকে বিদায় জানায়। সা'দী শুরুর আয়াতের দুই দিক একসঙ্গে ধরেন। তিনি লেখেন, এ মহান সূরায় আছে তাঁর রাসূলের জন্য সুসংবাদ, আর তা ঘটলে কী করতে হবে সে আদেশ। আরও আছে এর পরে যা আসবে তার দিকে ইশারা ও সতর্কবার্তা। সুসংবাদটি হলো, তাঁর রাসূলের প্রতি আল্লাহর সাহায্য আর মক্কা বিজয়।"
          },
          {
            "en": "Several reports tie the surah to the news of his death. The sound one attached to it, al-Bukhari's report of Ibn 'Abbas answering 'Umar (RA) among the elders of Badr, is quoted in full in the 110:3 article and is not repeated here. Ibn Kathir's Arabic also relays from al-Bayhaqi a report through Ibn 'Abbas concerning Fatima (RA) at the time the surah came down, and notes that an-Nasa'i carries it without mention of her. No grading for it was confirmed on a page fetched here, so its words are not given.",
            "bn": "কয়েকটি বর্ণনা সূরাটিকে তাঁর ইন্তেকালের খবরের সঙ্গে যুক্ত করে। এর সঙ্গে যুক্ত সহীহ বর্ণনাটি হলো বুখারীর সেই হাদীস, যেখানে বদরের প্রবীণদের মধ্যে ইবন আব্বাস (রাঃ) উমর (রাঃ)-এর প্রশ্নের উত্তর দেন। ১১০:৩-এর প্রবন্ধে তা পুরোটা উদ্ধৃত আছে, এখানে আর আনা হলো না। ইবন কাসীরের আরবি তাফসীর বায়হাকী থেকে ইবন আব্বাস (রাঃ)-এর সূত্রে আরেকটি বর্ণনা আনে। সেটি সূরা নাজিলের সময় ফাতিমা (রাঃ)-কে নিয়ে। ইবন কাসীর জানান, নাসাঈ একই বর্ণনা এনেছেন ফাতিমা (রাঃ)-এর উল্লেখ ছাড়া। এখানে দেখা কোনো পাতায় এর মান নিশ্চিত হয়নি, তাই এর ভাষ্য দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Truce Came Apart",
          "bn": "যেভাবে সন্ধি ভেঙে গেল"
        },
        "p": [
          {
            "en": "Al-Baghawi gives a long account of how the conquest came about, which he reports from Muhammad ibn Ishaq and the historians. In it, the Hudaybiya truce set aside war for ten years and let each tribe join either side: Banu Bakr joined Quraysh, and Khuza'a joined the Prophet ﷺ. A party of Banu Bakr then attacked Khuza'a at a water called al-Watir, with men of Quraysh aiding them, and 'Amr ibn Salim of Khuza'a rode to Madinah to appeal. Abu Sufyan came to renew the pact and returned without it, and in Ramadan of year eight the Prophet ﷺ set out with ten thousand.",
            "bn": "মক্কা বিজয় কীভাবে এল, বাগাভী তার দীর্ঘ বিবরণ দেন মুহাম্মাদ ইবন ইসহাক ও ইতিহাসবিদদের বরাতে। সে বিবরণে হুদাইবিয়ার সন্ধি ১০ বছরের জন্য যুদ্ধ বন্ধ রাখে, আর প্রত্যেক গোত্রকে যে কোনো পক্ষে যোগ দেওয়ার সুযোগ দেয়। বনু বকর যোগ দেয় কুরাইশের সঙ্গে, খুযাআ যোগ দেয় নবী ﷺ-এর সঙ্গে। এরপর বনু বকরের একটি দল আল-ওয়াতীর নামের এক জলাশয়ের কাছে খুযাআর উপর হামলা চালায়, আর কুরাইশের কিছু লোক তাদের সাহায্য করে। খুযাআর আমর ইবন সালিম ফরিয়াদ নিয়ে মদীনায় আসেন। আবু সুফিয়ান চুক্তি নবায়ন করতে এসে খালি হাতে ফিরে যান। তারপর হিজরি ৮ সনের রমযানে নবী ﷺ দশ হাজার সঙ্গী নিয়ে রওনা হন।"
          },
          {
            "en": "In al-Baghawi's telling, al-'Abbas (RA) then brings Abu Sufyan to the Prophet ﷺ at Marr az-Zahran, and that part of the account ends with Abu Sufyan bearing witness to the truth and entering Islam. Earlier in the same account his daughter Umm Habiba (RA), a wife of the Prophet ﷺ, folds away the Prophet's bedding before her father can sit on it. Both are Companions and are named here with that respect. The account also has the safety granted to whoever entered Abu Sufyan's house, which Muslim records in his Sahih within a longer report of the conquest (Muslim 1780).",
            "bn": "বাগাভীর বর্ণনায় এরপর আব্বাস (রাঃ) আবু সুফিয়ানকে মাররুয যাহরানে নবী ﷺ-এর কাছে নিয়ে আসেন। বিবরণের ওই অংশ শেষ হয় আবু সুফিয়ানের সত্যের সাক্ষ্য দিয়ে ইসলাম গ্রহণে। একই বিবরণে আগে আছে, তাঁর কন্যা উম্মে হাবীবা (রাঃ), যিনি নবী ﷺ-এর স্ত্রী, বাবা বসার আগেই নবী ﷺ-এর বিছানা গুটিয়ে নেন। দুজনই সাহাবী, তাই এখানে তাঁদের নাম নেওয়া হলো সেই সম্মানের সঙ্গে। বিবরণে এ কথাও আছে যে আবু সুফিয়ানের ঘরে যে ঢুকবে সে নিরাপদ। মুসলিম তাঁর সহীহ গ্রন্থে মক্কা বিজয়ের এক দীর্ঘ বর্ণনার ভেতরে এ কথা এনেছেন (মুসলিম ১৭৮০)।"
          }
        ]
      },
      {
        "h": {
          "en": "Credited to Him Alone",
          "bn": "কৃতিত্ব কেবল তাঁরই"
        },
        "p": [
          {
            "en": "Beyond the report quoted in the 110:3 article, no fetched commentary attaches a sound hadith to the wording of this verse. A narration from the day of the conquest itself, though, uses the verse's own verb. Abu Dawud records from 'Abdullah ibn 'Amr (Abu Dawud 4547) that on that day the Prophet ﷺ stood to speak, declared Allah's greatness, and praised Allah alone, who had kept His promise and \"helped His servant\". Abu Dawud gives it no grading, and the narration is not attached to the verse. In those three words, nasara 'abdahu, the help is credited to Allah alone.",
            "bn": "১১০:৩-এর প্রবন্ধে উদ্ধৃত বর্ণনাটি ছাড়া, যেসব তাফসীর দেখা হয়েছে তার কোনোটি এ আয়াতের শব্দের সঙ্গে আর কোনো সহীহ হাদীস যুক্ত করেনি। তবে মক্কা বিজয়ের দিনেরই একটি বর্ণনায় আয়াতের ক্রিয়াটি এসেছে। আবু দাউদ আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণনা করেন (আবু দাউদ ৪৫৪৭), সেদিন নবী ﷺ ভাষণ দিতে দাঁড়িয়ে আল্লাহর বড়ত্ব ঘোষণা করেন এবং একমাত্র আল্লাহর প্রশংসা করেন, যিনি তাঁর প্রতিশ্রুতি পূরণ করেছেন এবং \"তাঁর বান্দাকে সাহায্য করেছেন\"। আবু দাউদ এর কোনো মান উল্লেখ করেননি, আর বর্ণনাটি এ আয়াতের সঙ্গে যুক্ত নয়। নাসারা আবদাহু, এই তিনটি শব্দে সাহায্যের কৃতিত্ব যায় কেবল আল্লাহর কাছে।"
          },
          {
            "en": "At-Tabari relays through his own chain a report from Ibn 'Abbas connecting the verse with the coming of the people of Yemen. It was not confirmed on a page fetched here and carries no grading, so its words are not quoted. In a separate narration, not tied to this verse, al-Bukhari records from Abu Hurayra (Bukhari 4388) the Prophet's ﷺ praise of the people of Yemen who had come, as gentle and soft of heart, with faith and wisdom called Yemeni. At-Tabari's gloss on the crowds of 110:2 counts the people of Yemen among the tribes who entered; that verse carries the story on.",
            "bn": "তাবারী নিজের সনদে ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন, যা আয়াতটিকে ইয়ামানবাসীর আগমনের সঙ্গে যুক্ত করে। এখানে দেখা কোনো পাতায় তা নিশ্চিত হয়নি, এর কোনো মানও উল্লেখ নেই, তাই এর ভাষ্য উদ্ধৃত করা হলো না। এ আয়াতের সঙ্গে যুক্ত নয় এমন আলাদা এক বর্ণনায় বুখারী আবু হুরায়রা (রাঃ) থেকে এনেছেন (বুখারী ৪৩৮৮), নবী ﷺ আগত ইয়ামানবাসীর প্রশংসা করেছেন। তারা কোমল ও নরম হৃদয়ের মানুষ, আর ঈমান ও হিকমাকে তিনি বলেছেন ইয়ামানী। ১১০:২-এর দলে দলে প্রবেশকারীদের মধ্যে তাবারী ইয়ামানবাসীকেও গণ্য করেন। গল্পটা সেই আয়াতেই এগিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Victory Bound to Its Day",
          "bn": "নির্দিষ্ট দিনের এক বিজয়"
        },
        "p": [
          {
            "en": "The verse speaks of one help and one opening, in one history: in the commentators it is the Prophet's ﷺ help against Quraysh and, for most of them, the opening of Makkah. It describes what the text describes. It licenses nothing against any living person or community, and gives no present-day group the place of the defeated or the right to claim the victor's. Al-Baghawi's own account shows how many of that day's opponents were met: 'Ikrima ibn Abi Jahl, who had fled, was granted safety at his wife's request and accepted Islam, and Abu Sufyan entered Islam before the army reached Makkah.",
            "bn": "আয়াতটি বলে একটি সাহায্য আর একটি বিজয়ের কথা, একটি নির্দিষ্ট ইতিহাসে। তাফসীরকারদের কাছে তা কুরাইশের বিরুদ্ধে নবী ﷺ-এর প্রতি সাহায্য, আর অধিকাংশের মতে মক্কা বিজয়। আয়াত শুধু তা-ই বর্ণনা করে, যা তাতে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো দলকে পরাজিতের জায়গায় বসানো, বা নিজেকে বিজয়ীর আসনে দাবি করার অধিকারও দেয় না। সেদিনের বিরোধীদের সঙ্গে কেমন আচরণ হয়েছিল, বাগাভীর বিবরণেই তা আছে। পালিয়ে যাওয়া ইকরিমা ইবন আবী জাহল স্ত্রীর অনুরোধে নিরাপত্তা পান এবং ইসলাম গ্রহণ করেন। আর আবু সুফিয়ান ইসলাম গ্রহণ করেন বাহিনী মক্কায় পৌঁছানোর আগেই।"
          },
          {
            "en": "What the verse leaves its reader is the order of its words. Help comes first and is named as Allah's; the opening follows; only then, in the verses after it, come the sight of people entering and the command to glorify and seek forgiveness. Anyone who meets a success, large or small, can begin where the verse begins, by naming whose help it was before saying what was won. The rest of the surah shows the response that such naming is meant to lead to.",
            "bn": "আয়াত তার পাঠকের হাতে রেখে যায় শব্দের ক্রম। আগে আসে সাহায্য, আর তা আল্লাহর বলে চিহ্নিত। তারপর বিজয়। এরপর, পরের আয়াতগুলোতে, মানুষের দলে দলে প্রবেশের দৃশ্য আর তাসবীহ ও ইস্তিগফারের আদেশ। ছোট বা বড় যে কোনো সাফল্যের মুখোমুখি হয়ে যে কেউ শুরু করতে পারেন সেখান থেকে, যেখান থেকে আয়াত শুরু করেছে। কী অর্জিত হলো তা বলার আগে বলুন, সাহায্যটা কার ছিল। সূরার বাকি অংশ দেখায়, এ স্বীকৃতি মানুষকে কোন জবাবের দিকে নিয়ে যাওয়ার কথা।"
          }
        ]
      }
    ]
  },
  "110:3": {
    "sections": [
      {
        "h": {
          "en": "After the Help Has Come",
          "bn": "সাহায্য এসে যাওয়ার পর"
        },
        "p": [
          {
            "en": "Fa-sabbih bi-hamdi rabbika wa-staghfirhu, innahu kana tawwaba: then glorify your Lord with His praise and seek His forgiveness; indeed He is ever turning in acceptance of repentance. Seven Arabic words close Surah an-Nasr. The opening fa- ties them to the two verses before: 110:1, when the help of Allah and the conquest come, and 110:2, and you see the people entering the religion of Allah in crowds. The first two verses describe an arrival. The third says what to do once it has arrived.",
            "bn": "ফাসাব্বিহ বিহামদি রাব্বিকা ওয়াসতাগফিরহু, ইন্নাহু কানা তাওয়াবা: তখন তোমার রবের প্রশংসাসহ তাঁর পবিত্রতা ঘোষণা করো এবং তাঁর কাছে ক্ষমা চাও; নিশ্চয়ই তিনি বারবার তওবা কবুলকারী। সূরা নাসর শেষ হয় এই সাতটি আরবি শব্দে। শুরুর 'ফা' অক্ষরটি এগুলোকে আগের দুই আয়াতের সঙ্গে বেঁধে দেয়। ১১০:১ বলে, যখন আল্লাহর সাহায্য ও বিজয় আসবে; ১১০:২ বলে, আর তুমি দেখবে মানুষ দলে দলে আল্লাহর দীনে প্রবেশ করছে। প্রথম দুই আয়াতে আছে কিছু একটা এসে পৌঁছানোর ছবি। তৃতীয়টি জানায়, পৌঁছে যাওয়ার পর কী করতে হবে।"
          },
          {
            "en": "The verse holds two commands and one reason: glorify with praise, seek forgiveness, for He is tawwab. It names no reward, no warning and no enemy, only a Lord addressed as yours. Al-Muyassar reads the whole as preparation: when that happens, make ready to meet your Lord by glorifying Him much with His praise and seeking His forgiveness much. The commentators fetched for this verse read the command against the moment it names, the hour of victory, and most of their pages turn on what that pairing meant.",
            "bn": "আয়াতে আদেশ দুটি, আর কারণ একটি। প্রশংসাসহ পবিত্রতা ঘোষণা, ক্ষমা প্রার্থনা, কেননা তিনি তাওয়াব। এখানে কোনো পুরস্কারের কথা নেই, সতর্কবাণী নেই, শত্রুর নামও নেই। আছেন শুধু একজন রব, যাঁকে বলা হচ্ছে 'তোমার রব'। মুয়াসসার পুরো আয়াতকে প্রস্তুতির নির্দেশ হিসেবে পড়ে: যখন এসব ঘটবে, তখন বেশি বেশি তাসবীহ ও হামদ আর বেশি বেশি ইস্তিগফারের মাধ্যমে রবের সঙ্গে সাক্ষাতের জন্য তৈরি হও। এ আয়াতের যেসব তাফসীর সামনে আছে, সেগুলো আদেশটিকে পড়ে বিজয়ের মুহূর্তের পাশে রেখে। তাদের আলোচনার বড় অংশই এই প্রশ্ন ঘিরে যে বিজয়ের সঙ্গে এই দুই আদেশের জোড় বাঁধার মানে কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Glory Carried by Praise",
          "bn": "হামদের সঙ্গে তাসবীহ"
        },
        "p": [
          {
            "en": "At-Tabari glosses the first command in a line: glorify your Lord and magnify Him with His praise and thanks, for what He has fulfilled for you of His promise. Then he adds the reason the verse leaves unsaid: for you will then be joining Him, and tasting what the messengers before you tasted of death. He says the people of interpretation said the like. In his reading the praise answers a promise kept, and the same glorifying is a preparation for departure.",
            "bn": "তাবারী প্রথম আদেশের ব্যাখ্যা দেন এক লাইনে: তোমার রবের পবিত্রতা ঘোষণা করো, তাঁর প্রশংসা ও শোকর দিয়ে তাঁর মহিমা বর্ণনা করো, কেননা তিনি তোমাকে দেওয়া ওয়াদা পূরণ করেছেন। তারপর তিনি সেই কারণটি জুড়ে দেন, যা আয়াতে মুখে বলা হয়নি: তখন তুমি তাঁর কাছে চলে যাবে, আর তোমার আগের রাসূলেরা মৃত্যুর যে স্বাদ নিয়েছেন, তুমিও তা নেবে। তিনি বলেন, তাফসীরের আলেমরাও এমনই বলেছেন। তাঁর পাঠে প্রশংসা হলো রক্ষিত ওয়াদার জবাব। আর সেই একই তাসবীহ বিদায়ের প্রস্তুতিও।"
          },
          {
            "en": "Al-Qurtubi gives two readings. In the first, the command means: when you pray, do much of this; and it is said that sabbih here means pray, which he reports from Ibn 'Abbas. Bi-hamdi rabbika then means praising Him for the triumph and the conquest He gave you. In the second, tasbih is tanzih, declaring Him free of whatever is unfitting for Him, joined to your thanks, with istighfar as asking for forgiveness while keeping up remembrance. Al-Qurtubi says the first is the more apparent.",
            "bn": "কুরতুবী দুটি ব্যাখ্যা দেন। প্রথমটিতে আদেশের অর্থ: যখন নামায পড়বে, তখন এটি বেশি বেশি বলবে। বলা হয়েছে, এখানে 'সাব্বিহ' মানে নামায পড়ো, আর এ কথা তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন। সে অনুযায়ী 'বিহামদি রাব্বিকা' মানে, তিনি যে জয় ও বিজয় দিয়েছেন তার জন্য তাঁর প্রশংসা করা। দ্বিতীয়টিতে তাসবীহ মানে তানযীহ: তাঁর জন্য যা শোভা পায় না, তা থেকে তাঁকে পবিত্র ঘোষণা করা, সঙ্গে শোকর। আর ইস্তিগফার হলো জিকির চালু রেখে মাগফিরাত চাওয়া। কুরতুবী বলেন, প্রথম ব্যাখ্যাটিই বেশি স্পষ্ট।"
          },
          {
            "en": "As-Sa'di frames the whole command as thanks: after the help and the conquest, Allah commanded His Messenger to thank his Lord for it, glorify Him with His praise and seek His forgiveness. Thanks carries a promise, and he quotes it, 14:7: if you are grateful, I will surely increase you. He reads in the verse a pointer that help for this religion would continue and grow through such thanks, and says it did, in the time of the rightly guided caliphs and after, until disobedience brought division.",
            "bn": "সা'দী পুরো আদেশটিকে দেখেন শোকর হিসেবে। সাহায্য ও বিজয় আসার পর আল্লাহ তাঁর রাসূলকে আদেশ দিলেন রবের শোকর আদায় করতে, প্রশংসাসহ তাঁর তাসবীহ পড়তে আর তাঁর কাছে ইস্তিগফার করতে। শোকরের সঙ্গে একটি ওয়াদা জড়ানো, আর সা'দী সেটি উদ্ধৃত করেন ১৪:৭ থেকে: তোমরা কৃতজ্ঞ হলে আমি অবশ্যই তোমাদের আরও দেব। তাঁর মতে আয়াতে একটি ইঙ্গিত আছে যে এমন শোকরের ফলে এই দীনের প্রতি সাহায্য অব্যাহত থাকবে ও বাড়বে। তিনি বলেন, তা-ই হয়েছে খুলাফায়ে রাশেদীনের যুগে এবং তার পরেও, যতক্ষণ না নাফরমানি বিভেদ ডেকে আনল।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Conquest Is Meant",
          "bn": "কোন বিজয়ের কথা বলা হলো"
        },
        "p": [
          {
            "en": "Ibn Kathir states that al-fath here is the conquest of Makkah, and calls it a single view. His reason is historical: the Arab tribes were holding back their Islam until Makkah fell, saying that if he prevailed over his own people he was a prophet. When Allah opened Makkah to him they entered the religion in crowds, and within two years the peninsula had gathered in faith. He supports this with al-Bukhari's report from 'Amr ibn Salama (Bukhari 4302) that at the conquest every people hurried to bring their Islam.",
            "bn": "ইবন কাসীর বলেন, এখানে 'আল-ফাতহ' মানে মক্কা বিজয়, আর এ ব্যাপারে মত একটিই। তাঁর কারণটি ইতিহাসের। আরবের গোত্রগুলো মক্কার পতন পর্যন্ত ইসলাম গ্রহণ ঝুলিয়ে রেখেছিল। তারা বলত, নিজের কওমের উপর জয়ী হলে বুঝব তিনি নবী। আল্লাহ যখন মক্কা তাঁর হাতে খুলে দিলেন, তারা দলে দলে দীনে ঢুকল, আর দুই বছর না যেতেই গোটা উপদ্বীপ ঈমানে একত্র হলো। এর সমর্থনে তিনি আমর ইবন সালামা থেকে বুখারীর বর্ণনা আনেন (বুখারী ৪৩০২): বিজয়ের সময় প্রত্যেক কওম ইসলাম নিয়ে ছুটে এসেছিল।"
          },
          {
            "en": "Al-Baghawi likewise glosses al-fath as the conquest of Makkah, and so does the fuller wording of 'A'isha's report in Muslim, discussed below. Yet one of at-Tabari's chains from Ibn 'Abbas records a different answer inside the same story: the men 'Umar questioned said the conquest meant the conquest of cities and palaces. Ibn Kathir's single view and that recorded answer are both kept here as the sources give them. On either reading, the verse ties its command not to a date but to a sign the Prophet ﷺ would see.",
            "bn": "বাগাভীও 'আল-ফাতহ'-এর অর্থ করেন মক্কা বিজয়। মুসলিমে আয়েশা (রাঃ)-এর বর্ণনার পূর্ণাঙ্গ ভাষ্যেও তা-ই আছে, যা সামনে আসছে। তবে ইবন আব্বাস (রাঃ) থেকে তাবারীর এক সনদে একই ঘটনার ভেতরে ভিন্ন একটি উত্তর পাওয়া যায়। উমর (রাঃ) যাঁদের জিজ্ঞেস করেছিলেন, তাঁরা বলেছিলেন, এ বিজয় হলো নগর ও প্রাসাদ জয়। ইবন কাসীরের 'একটিই মত' এবং বর্ণনায় আসা ওই উত্তর, দুটিই এখানে রাখা হলো যেভাবে সূত্রে আছে। যে অর্থই নেওয়া হোক, আয়াত তার আদেশকে কোনো তারিখের সঙ্গে বাঁধেনি। বেঁধেছে এমন এক আলামতের সঙ্গে, যা নবী ﷺ নিজ চোখে দেখবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Young Man Among Elders",
          "bn": "প্রবীণদের মাঝে এক তরুণ"
        },
        "p": [
          {
            "en": "Al-Bukhari records in his Sahih (Bukhari 4970) from Ibn 'Abbas (RA): \"'Umar used to bring me in with the elders of Badr, and it was as if one of them felt something in himself. He said: Why do you bring this one in with us when we have sons like him? 'Umar said: He is from where you know. One day he called them and brought me in with them, and I saw that he had called me that day only to show them.",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (বুখারী ৪৯৭০) ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: \"উমর (রাঃ) আমাকে বদরের প্রবীণদের সঙ্গে বসাতেন। তাঁদের কারও কারও মনে যেন এতে খটকা লাগল। একজন বললেন, একে আমাদের সঙ্গে ঢোকান কেন, আমাদেরও তো এর মতো ছেলে আছে? উমর বললেন, সে কোথা থেকে এসেছে তা তো আপনারা জানেন। একদিন তিনি তাঁদের ডাকলেন এবং আমাকেও তাঁদের সঙ্গে বসালেন। আমি বুঝলাম, সেদিন আমাকে ডেকেছেন শুধু তাঁদের দেখানোর জন্য।"
          },
          {
            "en": "He said: What do you say about the words of Allah the Exalted, idha ja'a nasru Allahi wal-fath? Some of them said: We were commanded to praise Allah and seek His forgiveness when we are helped and given conquest. Others were silent and said nothing. Then he said to me: Is that what you say, Ibn 'Abbas? I said: No. He said: Then what do you say?",
            "bn": "তিনি বললেন, আল্লাহ তাআলার এই বাণী সম্পর্কে আপনারা কী বলেন: ইযা জাআ নাসরুল্লাহি ওয়াল ফাতহ? কেউ কেউ বললেন, আমাদের আদেশ দেওয়া হয়েছে, যখন আমরা সাহায্য পাব আর আমাদের বিজয় দেওয়া হবে, তখন যেন আল্লাহর প্রশংসা করি ও তাঁর কাছে ক্ষমা চাই। অন্যরা চুপ রইলেন, কিছুই বললেন না। তখন তিনি আমাকে বললেন, ইবন আব্বাস, তুমিও কি এ কথাই বলো? আমি বললাম, না। তিনি বললেন, তাহলে তুমি কী বলো?"
          },
          {
            "en": "I said: It is the term of the Messenger of Allah ﷺ, which He made known to him. He said: When the help of Allah and the conquest come, and that is the sign of your term, then glorify with the praise of your Lord and seek His forgiveness; indeed He is ever accepting of repentance. 'Umar said: I know nothing of it but what you say.\" The elders had restated the verse's plain command; Ibn 'Abbas read what the command signalled, and 'Umar agreed.",
            "bn": "আমি বললাম, এ হলো আল্লাহর রাসূল ﷺ-এর আয়ুর শেষ সময়, যা আল্লাহ তাঁকে জানিয়ে দিলেন। তিনি বললেন: যখন আল্লাহর সাহায্য ও বিজয় আসবে, আর সেটিই তোমার আয়ু ফুরানোর আলামত, তখন তোমার রবের প্রশংসাসহ তাসবীহ পড়ো এবং তাঁর কাছে ক্ষমা চাও; নিশ্চয়ই তিনি তওবা কবুলকারী। উমর বললেন, তুমি যা বলছ, এর বাইরে আমি এ সূরা থেকে কিছু জানি না।\" প্রবীণরা আয়াতের বাহ্যিক আদেশটিই আবার বলেছিলেন। ইবন আব্বাস (রাঃ) পড়েছেন আদেশটি কিসের ইঙ্গিত দিচ্ছে, আর উমর (রাঃ) তাতে সায় দিলেন।"
          },
          {
            "en": "Al-Baghawi, al-Qurtubi and Ibn Kathir all carry this report. At-Tabari gathers other chains to the same effect: Ibn 'Abbas reciting the surah up to wa-staghfirhu and saying, you will die; Mujahid on wa-staghfirhu innahu kana tawwaba: know that you will die at that; al-Dahhak calling the surah a sign of the death of the Messenger of Allah ﷺ. In at-Tabari's report through Qatada, Ibn 'Abbas calls the surah a mark and a limit that Allah set for His Prophet ﷺ, announcing his death to him.",
            "bn": "বাগাভী, কুরতুবী ও ইবন কাসীর তিনজনই এ বর্ণনা এনেছেন। তাবারী একই অর্থের আরও কয়েকটি সনদ জড়ো করেন। এক বর্ণনায় ইবন আব্বাস (রাঃ) সূরাটি 'ওয়াসতাগফিরহু' পর্যন্ত পড়ে বলেন, আপনি ইন্তেকাল করবেন। মুজাহিদ 'ওয়াসতাগফিরহু ইন্নাহু কানা তাওয়াবা' সম্পর্কে বলেন, জেনে রাখো, তখনই তোমার মৃত্যু হবে। দাহহাক বলেন, এ সূরা ছিল আল্লাহর রাসূল ﷺ-এর ইন্তেকালের নিদর্শন। কাতাদার সূত্রে তাবারীর বর্ণনায় ইবন আব্বাস বলেন, এ সূরা আল্লাহর ঠিক করে দেওয়া এক চিহ্ন ও সীমারেখা, যা দিয়ে তিনি তাঁর নবী ﷺ-কে তাঁর ইন্তেকালের খবর জানালেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verse Inside the Prayer",
          "bn": "নামাযের ভেতরে আয়াতটি"
        },
        "p": [
          {
            "en": "'A'isha (RA) describes what the Prophet ﷺ did with the verse. Al-Bukhari records (Bukhari 4968): \"The Messenger of Allah ﷺ used to say often in his bowing and his prostration: Subhanaka Allahumma rabbana wa bi-hamdika, Allahumma-ghfir li (Glory be to You, O Allah our Lord, and with Your praise; O Allah, forgive me), interpreting the Qur'an.\" Ibn Kathir, al-Baghawi, at-Tabari and al-Qurtubi all carry it, and as-Sa'di cites it. The abridged English Ibn Kathir explains the last phrase as showing the verse's implementation.",
            "bn": "নবী ﷺ আয়াতটি নিয়ে কী করেছিলেন, তা জানান আয়েশা (রাঃ)। বুখারী বর্ণনা করেন (বুখারী ৪৯৬৮): \"আল্লাহর রাসূল ﷺ তাঁর রুকু ও সিজদায় বেশি বেশি বলতেন: সুবহানাকা আল্লাহুম্মা রাব্বানা ওয়া বিহামদিকা, আল্লাহুম্মাগফির লী (হে আল্লাহ, আমাদের রব, তোমার পবিত্রতা ঘোষণা করি তোমার প্রশংসাসহ; হে আল্লাহ, আমাকে ক্ষমা করো)। এভাবে তিনি কুরআনের তাফসীর করতেন।\" ইবন কাসীর, বাগাভী, তাবারী ও কুরতুবী সবাই হাদীসটি এনেছেন, সা'দীও এর উল্লেখ করেছেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ শেষ কথাটির ব্যাখ্যা দেয় এভাবে: তিনি আয়াতটিকে আমলে রূপ দিয়ে দেখাতেন।"
          },
          {
            "en": "Al-Bukhari also records from her (Bukhari 4967): \"The Prophet ﷺ did not pray any prayer after idha ja'a nasru Allahi wal-fath was revealed to him without saying in it: Subhanaka rabbana wa bi-hamdika, Allahumma-ghfir li.\" Al-Qurtubi cites this wording and notes that it is al-Bukhari's. The verse's two commands, glory with praise and then a plea for forgiveness, became words said inside the prayer itself, in the positions of bowing and prostration.",
            "bn": "বুখারী তাঁর থেকে আরও বর্ণনা করেন (বুখারী ৪৯৬৭): \"ইযা জাআ নাসরুল্লাহি ওয়াল ফাতহ নাযিল হওয়ার পর নবী ﷺ এমন কোনো নামায পড়েননি, যাতে তিনি বলেননি: সুবহানাকা রাব্বানা ওয়া বিহামদিকা, আল্লাহুম্মাগফির লী।\" কুরতুবী এই ভাষ্যটি উদ্ধৃত করে বলেন, শব্দগুলো বুখারীর। আয়াতের দুই আদেশ, প্রশংসাসহ তাসবীহ আর তারপর ক্ষমা প্রার্থনা, এভাবে নামাযের ভেতরেই উচ্চারিত কথায় পরিণত হলো, রুকু আর সিজদার অবস্থায়।"
          },
          {
            "en": "Muslim records in his Sahih (Muslim 484) from 'A'isha: \"The Messenger of Allah ﷺ used to say often before he died: Subhanaka wa bi-hamdika, astaghfiruka wa atubu ilayk. I said: Messenger of Allah, what are these words I see you have begun to say? He said: A sign has been set for me in my community; when I saw it, I said them: idha ja'a nasru Allahi wal-fath, to the end of the surah.\" At-Tabari carries this chain. In a fuller wording, which al-Baghawi and al-Qurtubi cite from Muslim and Ibn Kathir traces to him, his Lord had told him he would see the sign.",
            "bn": "মুসলিম তাঁর সহীহ গ্রন্থে (মুসলিম ৪৮৪) আয়েশা (রাঃ) থেকে বর্ণনা করেন: \"আল্লাহর রাসূল ﷺ ইন্তেকালের আগে বেশি বেশি বলতেন: সুবহানাকা ওয়া বিহামদিকা, আসতাগফিরুকা ওয়া আতূবু ইলাইক। আমি বললাম, হে আল্লাহর রাসূল, এই যে নতুন কথাগুলো আপনাকে বলতে দেখছি, এগুলো কী? তিনি বললেন, আমার উম্মতের মধ্যে আমার জন্য একটি আলামত ঠিক করা হয়েছে। যখন তা দেখেছি, তখন থেকে এগুলো বলছি: ইযা জাআ নাসরুল্লাহি ওয়াল ফাতহ, সূরার শেষ পর্যন্ত।\" তাবারীও এই সনদে হাদীসটি এনেছেন। আরও পূর্ণাঙ্গ একটি ভাষ্য বাগাভী ও কুরতুবী মুসলিম থেকে উদ্ধৃত করেন, আর ইবন কাসীরও তা মুসলিমের বরাতে উল্লেখ করেন। সেখানে আছে, তাঁর রব তাঁকে আগেই জানিয়েছিলেন যে তিনি এ আলামত দেখবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgiveness at the Summit",
          "bn": "সাফল্যের চূড়ায় ইস্তিগফার"
        },
        "p": [
          {
            "en": "Why would the Prophet ﷺ be commanded to seek forgiveness? Al-Qurtubi raises the question himself, and in the same passage calls him ma'sum, protected. His first answer: the Prophet ﷺ held himself short before the greatness of what Allah had blessed him with, and counted against himself any shortfall in giving that favour its due. He offers a second possibility: the command means stay attached to Him, asking, hoping and humble, aware of falling short, so as never to rest on the sight of one's own deeds.",
            "bn": "নবী ﷺ-কে ক্ষমা চাইতে আদেশ দেওয়া হলো কেন? প্রশ্নটি কুরতুবী নিজেই তোলেন, আর একই আলোচনায় তাঁকে বলেন মাসূম, অর্থাৎ সুরক্ষিত। তাঁর প্রথম উত্তর: আল্লাহ তাঁকে যে বিশাল নিয়ামত দিয়েছিলেন, তার সামনে নবী ﷺ নিজেকে ছোট মনে করতেন। সেই নিয়ামতের হক আদায়ে যেটুকু ঘাটতি থাকতে পারে, তা তিনি নিজের বিরুদ্ধেই ধরতেন। দ্বিতীয় একটি সম্ভাবনাও কুরতুবী দেখান। আদেশের অর্থ হতে পারে: তাঁর সঙ্গে লেগে থাকো, চেয়ে, আশা করে, বিনয়ের সঙ্গে, নিজের ঘাটতির কথা মনে রেখে, যাতে নিজের আমলের দিকে তাকিয়ে তৃপ্ত হয়ে না পড়ো।"
          },
          {
            "en": "He then lists further answers, each under it is said, without ranking them: that istighfar is worship owed for its own sake, done as devotion rather than to obtain forgiveness; that it alerts his community, so they never feel secure and abandon seeking forgiveness; and that wa-staghfirhu means seek forgiveness for your community. Al-Qurtubi adds a line of his own: if he, protected as he was, is commanded to seek forgiveness, what then of anyone else?",
            "bn": "এরপর তিনি 'বলা হয়েছে' দিয়ে আরও কয়েকটি উত্তর সাজান, কোনোটিকে কোনোটির উপর প্রাধান্য না দিয়ে। এক, ইস্তিগফার নিজেই এক ইবাদত, যা মাগফিরাত পাওয়ার জন্য নয়, বন্দেগি হিসেবেই আদায় করতে হয়। দুই, এটি তাঁর উম্মতের জন্য সতর্কবার্তা, যাতে তারা নিশ্চিন্ত হয়ে ইস্তিগফার ছেড়ে না দেয়। তিন, 'ওয়াসতাগফিরহু' মানে তোমার উম্মতের জন্য ক্ষমা চাও। কুরতুবী নিজের পক্ষ থেকে একটি কথা যোগ করেন: তিনি সুরক্ষিত হয়েও যদি ইস্তিগফারের আদেশ পান, তাহলে অন্যদের অবস্থা কী হওয়া উচিত?"
          },
          {
            "en": "Two more answers turn on completion. In al-Baghawi, al-Hasan says the Prophet ﷺ was told his term had drawn near, so he was commanded glorification and repentance, that his life be sealed with an increase in righteous deeds. As-Sa'di observes that excellent acts, such as the prayer and the Hajj, are sealed with istighfar; his was an excellent life, so the command signalled its close, to make ready to meet his Lord. The commentators set these answers side by side, and none is chosen here.",
            "bn": "আরও দুটি উত্তর পূর্ণতার সঙ্গে জড়িত। বাগাভীর বর্ণনায় হাসান বসরী বলেন, নবী ﷺ-কে জানানো হয়েছিল যে তাঁর সময় ঘনিয়ে এসেছে। তাই তাঁকে তাসবীহ ও তওবার আদেশ দেওয়া হলো, যাতে নেক আমলের বৃদ্ধি দিয়ে তাঁর জীবনের সমাপ্তি হয়। সা'দী লক্ষ করেন, নামায ও হজের মতো শ্রেষ্ঠ আমলগুলো শেষ হয় ইস্তিগফার দিয়ে। নবী ﷺ-এর জীবন ছিল শ্রেষ্ঠ জীবন। তাই এ আদেশ ইঙ্গিত দিল যে সে জীবন শেষের পথে, এখন রবের সঙ্গে সাক্ষাতের প্রস্তুতি নেওয়ার পালা। তাফসীরকারেরা এসব উত্তর পাশাপাশি রেখেছেন, এখানেও কোনোটি বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "He Is Ever Turning",
          "bn": "তাওয়াব: বারবার ফেরেন যিনি"
        },
        "p": [
          {
            "en": "Innahu kana tawwaba. At-Tabari explains: He is ever turning back to His servant who obeys, toward what He loves; and the pronoun in innahu refers to Allah. Al-Muyassar gives tawwab as much-turning: He turns often toward those who glorify and seek forgiveness, turning to them, having mercy on them and accepting their repentance. Al-Qurtubi gives almost the same sentence. In both readings, the closing description is spoken about exactly the people who do what the verse has just asked.",
            "bn": "ইন্নাহু কানা তাওয়াবা। তাবারী ব্যাখ্যা করেন: তিনি তাঁর অনুগত বান্দার দিকে বারবার ফিরে আসেন, সেদিকে যা তিনি ভালোবাসেন। আর 'ইন্নাহু'-র সর্বনামটি আল্লাহকেই বোঝায়। মুয়াসসার তাওয়াবের অর্থ করে 'বেশি বেশি ফিরে আসেন যিনি'। যারা তাসবীহ পড়ে ও ক্ষমা চায়, তাদের দিকে তিনি বারবার ফেরেন, তাদের উপর রহম করেন, তাদের তওবা কবুল করেন। কুরতুবীর বাক্যও প্রায় হুবহু এক। দুই ব্যাখ্যাতেই শেষ বিশেষণটি ঠিক তাদের কথাই বলে, যারা আয়াতের এইমাত্র দেওয়া আদেশ পালন করে।"
          },
          {
            "en": "The verse asks for istighfar and answers with tawwab, a word from the same root as tawba, turning back in repentance. The Prophet's own words in Muslim's report join the two: astaghfiruka wa atubu ilayk, I seek Your forgiveness and turn to You. Ma'arif al-Qur'an draws the general counsel that when the approach of death is sensed, one should exert oneself greatly in tasbih and istighfar. The request and the welcome sit in one verse, a few words apart.",
            "bn": "আয়াত চায় ইস্তিগফার, আর উত্তরে আনে 'তাওয়াব' শব্দটি, যার মূল আর তওবার মূল একই: অনুতপ্ত হয়ে ফিরে আসা। মুসলিমের বর্ণনায় নবী ﷺ-এর নিজের কথায় দুটি একসঙ্গে এসেছে: আসতাগফিরুকা ওয়া আতূবু ইলাইক, আমি তোমার কাছে ক্ষমা চাই এবং তোমার দিকে ফিরে আসি। মাআরিফুল কুরআন এ থেকে একটি সাধারণ উপদেশ টানে: মৃত্যু কাছে এসেছে বলে অনুভব হলে মানুষের উচিত তাসবীহ ও ইস্তিগফারে খুব বেশি মনোযোগী হওয়া। চাওয়া আর সাদর গ্রহণ, দুটিই একই আয়াতে, কয়েকটি শব্দের ব্যবধানে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Surah Came Down",
          "bn": "সূরাটি কখন নাযিল হলো"
        },
        "p": [
          {
            "en": "The reports on when the surah came down differ, and they are given here as recorded. Ibn Kathir cites an-Nasa'i: Ibn 'Abbas asked 'Ubaydullah ibn 'Abdullah ibn 'Utbah which surah was revealed last; he named this surah, and Ibn 'Abbas said he had spoken truly. At-Tabari records from 'Ata' ibn Yasar that it came down whole in Madinah after the conquest of Makkah. Al-Qurtubi, under it is said, places it at Mina in the Farewell Hajj, and reports from Ibn 'Umar that 5:3 came down after it.",
            "bn": "সূরাটি কখন নাযিল হয়েছিল, সে বিষয়ে বর্ণনাগুলো এক নয়। এখানে সেগুলো রাখা হলো যেভাবে বর্ণিত। ইবন কাসীর নাসাঈর বরাতে আনেন: ইবন আব্বাস (রাঃ) উবায়দুল্লাহ ইবন আবদুল্লাহ ইবন উতবাকে জিজ্ঞেস করলেন, সর্বশেষ নাযিল হওয়া সূরা কোনটি। তিনি এই সূরার নাম বললেন, আর ইবন আব্বাস বললেন, তুমি ঠিক বলেছ। তাবারী আতা ইবন ইয়াসার থেকে বর্ণনা করেন, পুরো সূরাটি মদীনায় নাযিল হয়েছিল মক্কা বিজয়ের পর। কুরতুবী 'বলা হয়েছে' বলে এর স্থান দেন বিদায় হজে মিনায়, আর ইবন উমর (রাঃ) থেকে বর্ণনা করেন যে এরপর নাযিল হয় ৫:৩।"
          },
          {
            "en": "On how long the Prophet ﷺ lived afterwards, Qatada, in at-Tabari and al-Baghawi, says two years; Muqatil, in al-Qurtubi, says sixty days; Ibn 'Umar's report gives eighty days after this surah and 5:3. No fetched commentary attaches a hadith about another name for the surah. Several reports describe his response: Ibn Kathir cites Ibn 'Abbas that he then took up the hardest striving for the Hereafter he had ever shown. The verse meets success with more worship, not less.",
            "bn": "এরপর নবী ﷺ কতদিন জীবিত ছিলেন, তা নিয়েও ভিন্নতা আছে। তাবারী ও বাগাভীতে কাতাদা বলেন দুই বছর। কুরতুবীতে মুকাতিল বলেন ষাট দিন। ইবন উমর (রাঃ)-এর বর্ণনায় এ সূরা ও ৫:৩ নাযিলের পর আশি দিন। সূরার অন্য কোনো নাম নিয়ে কোনো হাদীস সামনে থাকা তাফসীরগুলোর কোনোটি এই আয়াতের সঙ্গে যুক্ত করেনি। তবে তাঁর সাড়া কেমন ছিল, তা একাধিক বর্ণনায় এসেছে। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আনেন, এরপর তিনি আখিরাতের জন্য এত কঠোর সাধনায় লেগে গেলেন, যা আগে কখনো দেখা যায়নি। আয়াতটি সাফল্যের জবাব দেয় কম নয়, আরও বেশি ইবাদত দিয়ে।"
          }
        ]
      }
    ]
  }
});
