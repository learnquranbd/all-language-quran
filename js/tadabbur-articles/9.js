/**
 * Tadabbur long-form articles — surah 9.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "9:3": {
    "sections": [
      {
        "h": {
          "en": "A Notice for the Whole Gathering",
          "bn": "গোটা জমায়েতের জন্য ঘোষণা"
        },
        "p": [
          {
            "en": "Wa-adhanun mina Allahi wa rasulihi ila an-nas: and an announcement from Allah and His Messenger to the people. Al-Baghawi explains adhan as i'lam, making something known, and links it to the call to prayer: you say adhantuhu when you have informed someone, and the root is the ear, udhun, as though the news were set inside the listener's ear. Al-Qurtubi says the word means making known, without any disagreement among the linguists, and that the people here means all of creation.",
            "bn": "ওয়া আযানুম মিনাল্লাহি ওয়া রসূলিহী ইলান নাস: আর আল্লাহ ও তাঁর রসূলের পক্ষ থেকে মানুষের প্রতি ঘোষণা। বাগাভী বলেন, আযান মানে ই'লাম, কোনো কিছু জানিয়ে দেওয়া। নামাযের আযানও এই অর্থেই। কাউকে খবর দিলে আরবিতে বলা হয় আযানতুহু, আর শব্দটির মূল উযুন, অর্থাৎ কান। যেন খবরটা শ্রোতার কানের ভেতরে পৌঁছে দেওয়া হলো। কুরতুবী বলেন, ভাষাবিদদের মধ্যে কোনো মতভেদ ছাড়াই আযানের অর্থ জানিয়ে দেওয়া, আর এখানে 'মানুষ' বলতে সমগ্র সৃষ্টি।"
          },
          {
            "en": "That is a widening from the verse before. 9:1 is addressed to those of the polytheists with whom you had made a treaty; 9:3 turns to an-nas, the people at large. At-Tabari explains the grammar of the opening word: adhan is nominative because it is joined to bara'a in 9:1, as though the sentence ran, this is a disassociation from Allah and His Messenger, and an announcement from Allah.",
            "bn": "আগের আয়াতের তুলনায় এখানে সম্বোধন বড় হয়েছে। ৯:১ আয়াতের কথা ছিল মুশরিকদের সেই লোকদের প্রতি, যাদের সঙ্গে তোমরা চুক্তি করেছিলে। ৯:৩ আয়াত ফিরেছে আন-নাস, অর্থাৎ সাধারণ মানুষের দিকে। প্রথম শব্দটির ব্যাকরণ তাবারী খুলে বলেন: আযান শব্দে পেশ, কারণ তা ৯:১ আয়াতের বারাআ শব্দের সঙ্গে যুক্ত। যেন বাক্যটা এমন: এ হলো আল্লাহ ও তাঁর রসূলের পক্ষ থেকে সম্পর্কচ্ছেদ, আর আল্লাহর পক্ষ থেকে ঘোষণা।"
          }
        ]
      },
      {
        "h": {
          "en": "'Arafa, or the Tenth?",
          "bn": "আরাফা, নাকি দশ তারিখ?"
        },
        "p": [
          {
            "en": "Yawm al-hajj al-akbar, the day of the greater pilgrimage, is where the commentators divide, and at-Tabari opens the clause by saying the people of knowledge differ over it. The first view holds that it is the Day of 'Arafa. Al-Baghawi lists for it 'Umar ibn al-Khattab, Ibn 'Abbas in the report of 'Ikrima, and Ibn az-Zubayr, and names it the view of 'Ata', Tawus, Mujahid and Sa'id ibn al-Musayyib. Al-Qurtubi adds 'Uthman, and calls it the position of Abu Hanifa and of ash-Shafi'i. Ibn Kathir cites 'Umar saying: this is the Day of 'Arafa, the day of the greater pilgrimage, so let no one fast it.",
            "bn": "ইয়াওমুল হাজ্জিল আকবার, অর্থাৎ বড় হজ্জের দিন। এখানে এসে তাফসীরকারেরা ভাগ হয়ে যান, আর তাবারী আলোচনা শুরুই করেন এই বলে যে আলেমদের মধ্যে এ নিয়ে মতভেদ আছে। এক পক্ষের মতে এটি আরাফার দিন। বাগাভী এ পক্ষে উল্লেখ করেন উমর ইবনুল খাত্তাব (রাঃ), ইকরিমার বর্ণনায় ইবন আব্বাস (রাঃ) এবং ইবনুয যুবাইর (রাঃ)-এর নাম, আর বলেন এটি আতা, তাউস, মুজাহিদ ও সাঈদ ইবনুল মুসাইয়্যিবের মত। কুরতুবী এর সঙ্গে উসমান (রাঃ)-এর নাম যোগ করেন এবং বলেন, এটি আবু হানীফা ও শাফেয়ীর মত। ইবন কাসীর উমর (রাঃ)-এর এ কথা উদ্ধৃত করেন: আজ আরাফার দিন, আজ বড় হজ্জের দিন, কাজেই কেউ যেন আজ রোযা না রাখে।"
          },
          {
            "en": "The other side says it is the Day of Sacrifice, yawm an-nahr, the tenth of Dhu'l-Hijja. Al-Qurtubi names for it 'Ali, Ibn 'Abbas in another report, Ibn Mas'ud, Ibn Abi Awfa and al-Mughira ibn Shu'ba, and calls it the position of Malik. Ibn Kathir, as-Sa'di and the Muyassar all gloss the day as the Day of Sacrifice, and Ibn Kathir calls it the best of the days of the rites, the most visible, and the day of the largest gathering. Al-Baghawi tells of a man who seized the bridle of 'Ali's white mule on that day and asked; 'Ali said: it is this day of yours, let her go.",
            "bn": "অন্য পক্ষের মতে এটি কুরবানির দিন, ইয়াওমুন নাহর, যিলহজ্জের দশ তারিখ। কুরতুবী এ পক্ষে উল্লেখ করেন আলী (রাঃ), আরেক বর্ণনায় ইবন আব্বাস (রাঃ), ইবন মাসঊদ (রাঃ), ইবন আবী আওফা (রাঃ) ও মুগীরা ইবন শু'বা (রাঃ)-এর নাম। তিনি বলেন, এটি ইমাম মালিকের মত। ইবন কাসীর, সা'দী ও মুয়াসসার তিনজনই দিনটিকে কুরবানির দিন বলে ব্যাখ্যা করেন। ইবন কাসীরের ভাষায়, হজ্জের দিনগুলোর মধ্যে এটি সবচেয়ে উত্তম, সবচেয়ে প্রকাশ্য, আর এ দিনেই সবচেয়ে বড় জমায়েত হয়। বাগাভী এক ঘটনা বলেন: সেদিন আলী (রাঃ) সাদা খচ্চরে চড়ে যাচ্ছিলেন, এক লোক লাগাম ধরে এ দিনের কথা জিজ্ঞেস করল। তিনি বললেন: তোমার আজকের এই দিনটাই, লাগাম ছেড়ে দাও।"
          },
          {
            "en": "'Ali stands on both sides of the question. At-Tabari and Ibn Kathir carry a report through Abu as-Sahba' al-Bakri in which 'Ali says he was sent with Abu Bakr carrying forty verses of Bara'a; Abu Bakr preached at 'Arafa, then told him to rise and deliver the message, and he read the verses; at Mina he went round the tents reading them to those who had missed it. From that, he says, I think you supposed it was the Day of Sacrifice; no, it is the Day of 'Arafa. A third view, from Mujahid and Sufyan ath-Thawri, takes the day as a span, like the day of Siffin.",
            "bn": "মজার ব্যাপার, আলী (রাঃ)-কে দুই পক্ষেই পাওয়া যায়। তাবারী ও ইবন কাসীর আবুস সাহবা আল-বাকরীর সূত্রে এক বর্ণনা আনেন। সেখানে আলী (রাঃ) বলেন, তাঁকে আবু বকর (রাঃ)-এর সঙ্গে পাঠানো হয়েছিল বারাআর চল্লিশটি আয়াত দিয়ে। আবু বকর (রাঃ) আরাফায় খুতবা দিলেন, তারপর তাঁকে বললেন, উঠে রসূলের বার্তা পৌঁছে দাও। তিনি আয়াতগুলো পড়ে শোনালেন। পরে মিনায় যারা তা শোনেনি, তাঁবুতে তাঁবুতে ঘুরে তাদের পড়ে শোনালেন। তিনি বলেন, আমার ধারণা এ থেকেই তোমরা ভেবেছ এটা কুরবানির দিন; না, এটা আরাফার দিন। তৃতীয় এক মত মুজাহিদ ও সুফিয়ান সাওরীর। তাঁদের কাছে এ 'দিন' মানে একটা সময়কাল, যেমন সিফফীনের দিন বলতে গোটা যুদ্ধকাল বোঝায়।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Reasons From the Rites",
          "bn": "হজ্জের আমল থেকে তাবারীর যুক্তি"
        },
        "p": [
          {
            "en": "At-Tabari gives reasons for his choice. First, the reports from a group of the Companions are consistent that 'Ali proclaimed the message the Prophet ﷺ sent with him, and recited Bara'a to the polytheists, on the Day of Sacrifice. Second, there are reports that the Prophet ﷺ said on that day: do you know what day this is? This is the day of the greater pilgrimage. Third, a day is named after what happens in it: the Day of 'Arafa for the standing at 'Arafa, the Day of Adha for the sacrifice, the Day of Fitr for breaking the fast.",
            "bn": "তাবারী নিজের পছন্দের পক্ষে যুক্তি দেন। প্রথমত, একদল সাহাবীর বর্ণনা একই কথা বলে: নবী ﷺ আলী (রাঃ)-কে যে বার্তা দিয়ে পাঠিয়েছিলেন, তিনি তা কুরবানির দিনেই মুশরিকদের কাছে ঘোষণা করেন এবং বারাআ পড়ে শোনান। দ্বিতীয়ত, বর্ণনায় আছে, নবী ﷺ সেদিন বলেছিলেন: তোমরা কি জানো আজ কোন দিন? আজ বড় হজ্জের দিন। তৃতীয়ত, দিনের নাম হয় সেদিন যা ঘটে তা দিয়ে। আরাফায় অবস্থানের জন্য আরাফার দিন, কুরবানির জন্য আযহার দিন, রোযা ভাঙার জন্য ফিতরের দিন।"
          },
          {
            "en": "So the day of the Hajj is the day on which people complete their pilgrimage, and that, he argues, is the Day of Sacrifice. The standing at 'Arafa can still be made in the night that opens it, until dawn, and in its morning the works of the Hajj are done: the whole Hajj, he writes, is the Day of Sacrifice. Al-Qurtubi gives Malik's reason in the same shape: the standing falls in its night, and the stoning, sacrifice, shaving and circling fall in its morning.",
            "bn": "তাহলে হজ্জের দিন সেটাই, যেদিন মানুষ তাদের হজ্জ সম্পন্ন করে। তাবারীর যুক্তিতে সেটা কুরবানির দিন। কারণ আরাফায় অবস্থানের সুযোগ থাকে কুরবানির দিনের আগের রাতে ফজর পর্যন্ত, আর সকালে হজ্জের আমলগুলো আদায় হয়। তাঁর ভাষায়, গোটা হজ্জই কুরবানির দিন। কুরতুবী ইমাম মালিকের যুক্তিও একইভাবে দেন: অবস্থান পড়ে এর রাতে, আর কংকর মারা, কুরবানি, মাথা মুণ্ডানো ও তাওয়াফ পড়ে এর সকালে।"
          },
          {
            "en": "On Mujahid's span of days, at-Tabari grants that the usage is possible in Arabic but says it is not the best-known sense: a day, to the Arabs, runs from sunset to the next sunset, and the Book is read on the best-known meaning of the language it came down in. The 'Arafa side had its evidence as well. Al-Qurtubi says they argued from a report of Makhrama that the Prophet ﷺ called the Day of 'Arafa the day of the greater pilgrimage, and Ibn Kathir calls a report of this kind, through Muhammad ibn Qays ibn Makhrama, mursal. Both views are kept here as the commentators keep them.",
            "bn": "মুজাহিদের 'দিনের সমষ্টি' ব্যাখ্যা নিয়ে তাবারী মানেন যে আরবিতে এমন ব্যবহার সম্ভব। তবে তাঁর মতে এটা সবচেয়ে পরিচিত অর্থ নয়। আরবদের কাছে দিন মানে এক সূর্যাস্ত থেকে পরের সূর্যাস্ত। আর যে ভাষায় কিতাব নাযিল হয়েছে, তার সবচেয়ে পরিচিত অর্থেই কিতাবের ব্যাখ্যা করতে হয়। আরাফার পক্ষেরও দলিল ছিল। কুরতুবী বলেন, তাঁরা মাখরামার এক বর্ণনা থেকে দলিল নেন, যেখানে নবী ﷺ আরাফার দিনকে বড় হজ্জের দিন বলেছেন। ইবন কাসীর মুহাম্মাদ ইবন কায়স ইবন মাখরামার সূত্রে এ ধরনের এক বর্ণনাকে মুরসাল বলেন। এখানে দুই মতই রাখা হলো, যেভাবে তাফসীরকারেরা রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Greater Than What?",
          "bn": "কার চেয়ে বড়?"
        },
        "p": [
          {
            "en": "A greater pilgrimage implies a lesser one, and here too the commentators differ. At-Tabari's preferred answer is the plainest: the greater pilgrimage is the Hajj, greater than the 'umra because its works are more, while the 'umra is the lesser because its works are fewer. Al-Baghawi gives the same from az-Zuhri, ash-Sha'bi and 'Ata', and at-Tabari records from az-Zuhri that the people of the Jahiliyya called the 'umra the lesser pilgrimage. One report from Mujahid makes the greater one qiran and the lesser one a Hajj on its own; al-Qurtubi says this has nothing to do with the verse.",
            "bn": "বড় হজ্জ বললে ছোট একটা হজ্জের কথাও এসে যায়, আর এখানেও তাফসীরকারদের মত ভিন্ন। তাবারীর পছন্দের উত্তরটাই সবচেয়ে সরল: বড় হজ্জ মানে হজ্জ। উমরার চেয়ে এর আমল বেশি, তাই এটা বড়। আর উমরার আমল কম, তাই সেটা ছোট। বাগাভী যুহরী, শা'বী ও আতা থেকে একই কথা আনেন। তাবারী যুহরী থেকে উল্লেখ করেন, জাহিলিয়্যাতের লোকেরা উমরাকে বলত ছোট হজ্জ। মুজাহিদের এক বর্ণনায় বড় হজ্জ মানে কিরান, আর ছোট হজ্জ মানে শুধু হজ্জ। কুরতুবী সাফ বলেন, এ কথার সঙ্গে আয়াতের কোনো সম্পর্ক নেই।"
          },
          {
            "en": "Others tied the name to that one year. At-Tabari records al-Hasan saying it was called greater because Abu Bakr's pilgrimage gathered Muslims and polytheists together and fell on a festival of the Jews and the Christians; al-Qurtubi quotes Ibn 'Atiyya calling it weak that Allah would name a day greater for that. Al-Baghawi reports from Ibn Sirin that it was the day the Prophet ﷺ performed Hajj, when the Muslims' Hajj fell on the festivals of the Jews, the Christians and the polytheists, as never before or after.",
            "bn": "কেউ কেউ নামটিকে ওই এক বছরের সঙ্গে জুড়েছেন। তাবারী হাসান বসরীর কথা উল্লেখ করেন: একে বড় বলা হয়েছে, কারণ আবু বকর (রাঃ)-এর সে হজ্জে মুসলিম ও মুশরিক একসঙ্গে জমা হয়েছিল, আর দিনটা পড়েছিল ইহুদি ও খ্রিস্টানদের উৎসবের সঙ্গে। কুরতুবী ইবন আতিয়্যার মন্তব্য আনেন: শুধু এই কারণে আল্লাহ তাঁর কিতাবে কোনো দিনকে বড় বলবেন, এ কথা দুর্বল। বাগাভী ইবন সীরীন থেকে আনেন, এটা সেই দিন যেদিন নবী ﷺ হজ্জ করেছিলেন, যখন মুসলিমদের হজ্জ আর ইহুদি, খ্রিস্টান ও মুশরিকদের উৎসব একই দিনে পড়েছিল, যা আগে বা পরে কখনো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Hurayra's Voice at Mina",
          "bn": "মিনায় আবু হুরাইরার ঘোষণা"
        },
        "p": [
          {
            "en": "The clearest account of the day comes from Abu Hurayra (RA), in Sahih al-Bukhari 3177: Abu Bakr sent me among those who made the announcement on the Day of Sacrifice at Mina: no polytheist shall perform Hajj after this year, and no naked person shall circle the House. And the day of the greater pilgrimage is the Day of Sacrifice; it was called the greater only because people speak of the lesser pilgrimage. So Abu Bakr threw back [the pacts] to the people that year, and in the year of the Farewell Hajj, in which the Prophet ﷺ performed Hajj, no polytheist performed Hajj.",
            "bn": "সেদিনের সবচেয়ে স্পষ্ট বিবরণ আবু হুরাইরা (রাঃ)-এর, সহীহ বুখারী ৩১৭৭ নম্বরে: আবু বকর আমাকে তাদের সঙ্গে পাঠালেন, যারা কুরবানির দিন মিনায় ঘোষণা দিচ্ছিল: এ বছরের পর কোনো মুশরিক হজ্জ করবে না, আর কোনো উলঙ্গ ব্যক্তি বাইতুল্লাহর তাওয়াফ করবে না। আর বড় হজ্জের দিন হলো কুরবানির দিন। একে 'বড়' বলা হয়েছে শুধু এজন্য যে লোকে 'ছোট হজ্জ' বলে থাকে। এভাবে আবু বকর সে বছর মানুষের কাছে [চুক্তিগুলো] ফিরিয়ে দিলেন। ফলে বিদায় হজ্জের বছর, যে বছর নবী ﷺ হজ্জ করেন, কোনো মুশরিক হজ্জ করেনি।"
          },
          {
            "en": "The report is in al-Bukhari's Sahih. In another of his chains, 4655, Humayd ibn 'Abd ar-Rahman adds that the Prophet ﷺ then sent 'Ali ibn Abi Talib after Abu Bakr and ordered him to proclaim Bara'a, and Abu Hurayra says: 'Ali proclaimed with us among the people of Mina on the Day of Sacrifice, Bara'a, and that no polytheist should perform Hajj after this year nor any naked person circle the House. As-Sa'di dates it to the year 9: Abu Bakr led the people in Hajj, and the Prophet's cousin 'Ali proclaimed Bara'a on the Day of Sacrifice.",
            "bn": "বর্ণনাটি সহীহ বুখারীতে আছে। বুখারীর আরেক সনদে, ৪৬৫৫ নম্বরে, হুমাইদ ইবন আবদির রহমান যোগ করেন: এরপর নবী ﷺ আবু বকর (রাঃ)-এর পেছনে আলী ইবন আবী তালিব (রাঃ)-কে পাঠান এবং তাঁকে বারাআ ঘোষণা করার নির্দেশ দেন। আবু হুরাইরা (রাঃ) বলেন: কুরবানির দিন আলী আমাদের সঙ্গে মিনাবাসীদের মধ্যে বারাআ ঘোষণা করলেন, আর ঘোষণা করলেন যে এ বছরের পর কোনো মুশরিক হজ্জ করবে না, কোনো উলঙ্গ ব্যক্তি বাইতুল্লাহর তাওয়াফ করবে না। সা'দী ঘটনাটিকে হিজরি ৯ সনের বলে উল্লেখ করেন: সে বছর আবু বকর (রাঃ) হজ্জের নেতৃত্ব দেন, আর নবী ﷺ-এর চাচাতো ভাই আলী (রাঃ) কুরবানির দিনে বারাআ ঘোষণা করেন।"
          },
          {
            "en": "Ibn Kathir also relays a report of Ibn Ishaq from Abu Ja'far Muhammad ibn 'Ali, without grading it, in which 'Ali rode out on the Prophet's camel al-'Adba' and caught up with Abu Bakr on the road. Abu Bakr asked: a commander, or commanded? 'Ali said: commanded. Then the two went on, and Abu Bakr led the people in the Hajj. Where another report has Abu Bakr going back, Ibn Kathir explains that he did not turn back at once but after finishing the rites he had been put in charge of.",
            "bn": "ইবন কাসীর আবু জা'ফর মুহাম্মাদ ইবন আলী থেকে ইবন ইসহাকের এক বর্ণনাও আনেন, কোনো মান উল্লেখ না করে। সেখানে আছে, আলী (রাঃ) নবী ﷺ-এর উটনী আযবায় চড়ে রওনা হন এবং পথে আবু বকর (রাঃ)-কে ধরে ফেলেন। আবু বকর (রাঃ) জিজ্ঞেস করলেন: আমীর হয়ে এসেছ, নাকি আদেশ পালনকারী হয়ে? আলী (রাঃ) বললেন: আদেশ পালনকারী হয়ে। তারপর দুজন একসঙ্গে চললেন, আর আবু বকর (রাঃ) মানুষকে নিয়ে হজ্জ আদায় করলেন। আরেক বর্ণনায় আবু বকর (রাঃ)-এর ফিরে যাওয়ার কথা আছে। ইবন কাসীর ব্যাখ্যা করেন, তিনি সঙ্গে সঙ্গে ফেরেননি, দায়িত্বে থাকা হজ্জের আমল শেষ করেই ফিরেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Vowel on Rasuluhu",
          "bn": "রসূলুহু শব্দের একটি হরকত"
        },
        "p": [
          {
            "en": "The sentence runs: anna Allaha bari'un mina al-mushrikina wa rasuluhu, that Allah is free of the polytheists, and His Messenger. The last word carries a damma, and the case matters. Al-Qurtubi sets out the grammar: bari' is the predicate, and rasuluhu is joined either to the sentence's position or to the pronoun inside bari', both good because the clause has grown long; or it opens a new clause with its predicate understood: and His Messenger is free of them.",
            "bn": "বাক্যটি এমন: আন্নাল্লাহা বারীউম মিনাল মুশরিকীনা ওয়া রসূলুহু, অর্থাৎ আল্লাহ মুশরিকদের থেকে দায়মুক্ত, আর তাঁর রসূলও। শেষ শব্দে পেশ, আর এই হরকতটাই অর্থ ঠিক রাখে। কুরতুবী এর ব্যাকরণ বুঝিয়ে দেন। বারী শব্দটি বিধেয়। রসূলুহু যুক্ত হয়েছে হয় বাক্যের অবস্থানের সঙ্গে, নয়তো বারী শব্দের ভেতরের সর্বনামের সঙ্গে। বাক্য লম্বা হয়েছে বলে দুটোই চলে। অথবা এখান থেকে নতুন বাক্য শুরু, যার বিধেয় উহ্য: আর তাঁর রসূলও তাদের থেকে দায়মুক্ত।"
          },
          {
            "en": "Ya'qub read rasulahu, joined to the name of Allah, al-Baghawi notes. On either reading the Messenger ﷺ stands beside Allah in the disassociation, and at-Tabari puts the meaning plainly: Allah and His Messenger are both free of the covenant of the polytheists, after this Hajj. Al-Qurtubi lists a genitive among the irregular readings, taken as an oath, and refers back to a story of 'Umar told at the start of his book. That story is not in the text fetched for this verse, so it is not retold here.",
            "bn": "বাগাভী উল্লেখ করেন, ইয়া'কূব পড়েছেন রসূলাহু, যবর দিয়ে, আল্লাহর নামের সঙ্গে যুক্ত করে। যেভাবেই পড়া হোক, রসূল ﷺ আল্লাহর পাশেই দাঁড়িয়ে আছেন, দায়মুক্তির ঘোষণাদাতা হিসেবে। তাবারী অর্থটা সোজা কথায় বলেন: এই হজ্জের পর আল্লাহ ও তাঁর রসূল দুজনেই মুশরিকদের চুক্তি থেকে দায়মুক্ত। কুরতুবী অপ্রচলিত কিরাআতের মধ্যে যের দিয়ে পড়ার কথা বলেন, শপথ অর্থে, এবং তাঁর গ্রন্থের শুরুতে বলা উমর (রাঃ)-এর এক ঘটনার দিকে ইঙ্গিত করেন। এ আয়াতের জন্য সংগ্রহ করা লেখায় সে ঘটনা নেই, তাই এখানে তা বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pacts Ended, With Notice",
          "bn": "আগাম জানিয়ে চুক্তির অবসান"
        },
        "p": [
          {
            "en": "What was ended was a set of pacts. At-Tabari glosses the disassociation as freedom from the covenant of the polytheists, and 9:4 at once excepts those who kept their treaty and backed no one against the Muslims. At-Tirmidhi (3092) has 'Ali say: I was sent with four: no one shall circle the House naked; whoever had a treaty with the Prophet ﷺ, it runs to its term, and whoever had none, his term is four months; none enters Paradise but a believing soul; and the polytheists and the Muslims shall not gather after this year of theirs. At-Tirmidhi calls it hasan.",
            "bn": "যা শেষ করা হয়েছিল, তা ছিল কতগুলো চুক্তি। তাবারী এই দায়মুক্তির ব্যাখ্যা করেন মুশরিকদের চুক্তি থেকে মুক্তি বলে। আর ৯:৪ আয়াত সঙ্গে সঙ্গেই তাদের বাদ রাখে, যারা চুক্তি রক্ষা করেছে এবং মুসলিমদের বিরুদ্ধে কাউকে সাহায্য করেনি। তিরমিযীর বর্ণনায় (৩০৯২) আলী (রাঃ) বলেন: আমাকে চারটি কথা দিয়ে পাঠানো হয়েছিল। কেউ উলঙ্গ হয়ে বাইতুল্লাহর তাওয়াফ করবে না। নবী ﷺ-এর সঙ্গে যার চুক্তি আছে, তা তার মেয়াদ পর্যন্ত থাকবে, আর যার চুক্তি নেই, তার মেয়াদ চার মাস। মুমিন প্রাণ ছাড়া কেউ জান্নাতে প্রবেশ করবে না। আর এ বছরের পর মুশরিক ও মুসলিম একত্র হবে না। তিরমিযী একে হাসান বলেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an draws from the passage that a treaty may not be acted against without public notice first, and that a treaty being kept is better left to run its course. That is what this verse is: a notice, given once, in the year 9, about the pacts of that time and place. It describes what the text describes and licenses nothing against any living person or community. Its terms of war belong to 9:5 and are not retold here.",
            "bn": "মাআরিফুল কুরআন এ আয়াতগুলো থেকে শিক্ষা নেয়: আগে প্রকাশ্যে না জানিয়ে কোনো চুক্তির বিরুদ্ধে পদক্ষেপ নেওয়া চলে না, আর যে চুক্তি রক্ষা করা হচ্ছে, তা মেয়াদ পর্যন্ত চলতে দেওয়াই ভালো। এ আয়াত ঠিক তা-ই: একবারের এক ঘোষণা, হিজরি ৯ সনে, সে সময়ের ও সে ভূখণ্ডের চুক্তি নিয়ে। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। যুদ্ধের বিধান ৯:৫ আয়াতের বিষয়, এখানে তা আবার বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Repentance Left on Offer",
          "bn": "খোলা রাখা তওবার সুযোগ"
        },
        "p": [
          {
            "en": "Then the verse turns to its hearers: fa-in tubtum fa-huwa khayrun lakum, so if you repent, that is better for you. At-Tabari explains: if you turn from your disbelief and return to the oneness of Allah, that return is better for you than staying in shirk, in this world and the next. As-Sa'di says Allah here draws them toward repentance and warns them off persisting, and Ma'arif al-Qur'an notes that alongside the proclamation the note of earnest goodwill carries on. And if you turn away, you cannot escape Allah; as-Sa'di says you are in His grasp.",
            "bn": "এরপর আয়াত তার শ্রোতাদের দিকে ফেরে: ফাইন তুবতুম ফাহুয়া খাইরুল লাকুম, যদি তোমরা তওবা কর, তবে তা তোমাদেরই জন্য ভালো। তাবারী ব্যাখ্যা করেন: কুফর থেকে ফিরে আল্লাহর একত্বের দিকে এলে, শিরকে থেকে যাওয়ার চেয়ে এই ফেরা তোমাদের জন্য দুনিয়া ও আখিরাতে উত্তম। সা'দী বলেন, আল্লাহ এখানে তাদের তওবার প্রতি আগ্রহী করছেন আর শিরকে অটল থাকার ব্যাপারে ভয় দেখাচ্ছেন। মাআরিফুল কুরআন লক্ষ করে, ঘোষণার পাশাপাশি আন্তরিক কল্যাণকামনার সুরটাও চলতে থাকে। আর যদি মুখ ফিরিয়ে নাও, আল্লাহকে এড়িয়ে যেতে পারবে না। সা'দীর ভাষায়, তোমরা তাঁর মুঠোর মধ্যেই আছ।"
          },
          {
            "en": "That offer was spoken to people whose treaties were being ended, and it is the clause a reader can take home. Khayrun lakum: the gain of turning back belongs to whoever turns. If the way back stayed open inside a declaration of severance, then no fault a reader carries today has shut it. The question the verse leaves is not about anyone else's standing. It is whether I will walk through a door held open even there.",
            "bn": "এই প্রস্তাব শোনানো হয়েছিল এমন লোকদের, যাদের চুক্তির অবসান ঘোষণা করা হচ্ছিল। পাঠক নিজের জন্য যে কথাটা ঘরে নিয়ে যেতে পারেন, তা এটাই। খাইরুল লাকুম: ফিরে আসার লাভ যে ফেরে, তারই। সম্পর্ক ছিন্ন করার ঘোষণার ভেতরেও যদি ফেরার পথ খোলা থাকে, তবে আজ কোনো পাঠকের কোনো গুনাহ সে পথ বন্ধ করে দেয়নি। আয়াত যে প্রশ্ন রেখে যায়, তা অন্য কারও অবস্থান নিয়ে নয়। প্রশ্নটা হলো, সেখানেও যে দরজা খোলা রাখা হয়েছিল, আমি কি সেটা দিয়ে ঢুকব?"
          }
        ]
      }
    ]
  },
  "9:5": {
    "sections": [
      {
        "h": {
          "en": "The Passage, Not the Line",
          "bn": "এক লাইন নয়, গোটা অংশ"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan and this verse sits inside a single declaration that begins at 9:1. That verse announces a dissociation from Allah and His Messenger ﷺ to those of the idolaters with whom a treaty had been made. 9:2 gives them four months to travel the land freely. 9:3 has the announcement made to the people on the day of the greater pilgrimage, and it includes an offer: so if you repent, that is best for you. Only after all of that does our verse name what follows the four months.",
            "bn": "সূরা তাওবা মাদানী। এ আয়াত একটিমাত্র ঘোষণার অংশ, যার শুরু ৯:১ আয়াতে। সেখানে যেসব মুশরিকের সঙ্গে চুক্তি হয়েছিল, তাদের জানিয়ে দেওয়া হয়: আল্লাহ ও তাঁর রাসূল ﷺ তাদের দায় থেকে মুক্ত। ৯:২ আয়াত তাদের চার মাস সময় দেয়, এ সময় তারা দেশে স্বাধীনভাবে চলাফেরা করতে পারবে। ৯:৩ আয়াতে বড় হজের দিন মানুষের সামনে ঘোষণাটি দেওয়া হয়, আর তাতে একটি প্রস্তাবও থাকে: তোমরা যদি তওবা কর, তবে সেটাই তোমাদের জন্য ভালো। এত কিছুর পরে গিয়ে আমাদের আয়াত বলে, চার মাস শেষ হলে কী হবে।"
          },
          {
            "en": "And the verse immediately before ours is the one most often left out. 9:4 excepts those of the idolaters who had a treaty and had not been deficient toward the Muslims in anything nor supported anyone against them: complete for them their treaty until their term has ended, indeed Allah loves those who fear Him. So before the command comes, a whole category has already been removed from it by name, and the removal is sealed with a statement about what Allah loves.",
            "bn": "আর আমাদের আয়াতের ঠিক আগের আয়াতটিই সবচেয়ে বেশি বাদ পড়ে যায়। ৯:৪ আয়াত মুশরিকদের মধ্যে তাদের আলাদা করে রাখে, যাদের সঙ্গে চুক্তি ছিল, যারা মুসলিমদের ব্যাপারে কোনো কিছুতে ত্রুটি করেনি এবং তাদের বিরুদ্ধে কাউকে সাহায্যও করেনি: তাদের সঙ্গে চুক্তি তার মেয়াদ শেষ হওয়া পর্যন্ত পূর্ণ কর, নিশ্চয়ই আল্লাহ মুত্তাকীদের ভালোবাসেন। অর্থাৎ হুকুম আসার আগেই আয়াতটি একটি গোটা দলকে নাম ধরে তার বাইরে রেখে দিয়েছে, আর সেই ছাড়ে মোহর মেরেছে আল্লাহ কী ভালোবাসেন সে কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Command Names",
          "bn": "হুকুম কাদের নাম নেয়"
        },
        "p": [
          {
            "en": "At-Tabari is explicit about who is left once 9:4 has done its work, and his sentence is the most important one in this article. The meaning, he writes, is: when the three sacred months have passed, concerning those who have no covenant, or those who had a covenant and then broke it by backing the enemies against the Messenger of Allah ﷺ and his companions, or those whose covenant ran to no stated term. Three descriptions, each of them about conduct, and a treaty kept is in none of them.",
            "bn": "৯:৪ আয়াত যাদের বাদ দিল, তারপর কারা বাকি থাকে, তাবারী তা স্পষ্ট করে বলেছেন; আর এ লেখায় তাঁর এ বাক্যটিই সবচেয়ে গুরুত্বপূর্ণ। তিনি লেখেন, অর্থ হলো: তিনটি হারাম মাস পার হয়ে গেলে, তাদের ব্যাপারে, যাদের কোনো চুক্তি নেই; অথবা যাদের চুক্তি ছিল, কিন্তু রাসূলুল্লাহ ﷺ ও তাঁর সাহাবীদের বিরুদ্ধে শত্রুদের মদদ দিয়ে তারা তা ভেঙেছে; অথবা যাদের চুক্তির কোনো মেয়াদ ঠিক করা ছিল না। তিনটি বর্ণনাই আচরণ নিয়ে, আর রক্ষা করা চুক্তির কথা এর কোনোটিতেই নেই।"
          },
          {
            "en": "As-Sa'di reads the opening clause the same way and adds the term. The sacred months here, he says, are the months in which fighting the treatied idolaters was forbidden, the four months of safe passage, and the completion of the term for whoever had a term longer than those. Ibn Kathir names the chain on that point: Mujahid, Amr ibn Shu'ayb, Muhammad ibn Ishaq, Qatadah, as-Suddi and Abd ar-Rahman ibn Zayd ibn Aslam all read the months of this verse as the grace period of 9:2.",
            "bn": "সা'দীও আয়াতের শুরুর অংশটি এভাবেই বোঝেন, আর সঙ্গে মেয়াদের কথাটা যোগ করেন। তিনি বলেন, এখানে হারাম মাস মানে সেই মাসগুলো, যখন চুক্তিবদ্ধ মুশরিকদের সঙ্গে লড়াই নিষিদ্ধ ছিল: নিরাপদে চলাফেরার চার মাস, আর যার চুক্তির মেয়াদ এর চেয়ে লম্বা, তার সেই মেয়াদ পূর্ণ হওয়া। এ বিষয়ে কারা এ মত দিয়েছেন, ইবনু কাসীর নাম ধরে বলেছেন: মুজাহিদ, আমর ইবনু শুআইব, মুহাম্মাদ ইবনু ইসহাক, কাতাদা, সুদ্দী ও আবদুর রহমান ইবনু যায়দ ইবনু আসলাম। তাঁরা সবাই এ আয়াতের মাসগুলোকে ৯:২ আয়াতের সেই অবকাশ বলেই ধরেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Commands, Then a Fifth",
          "bn": "চারটি হুকুম, তারপর পঞ্চমটি"
        },
        "p": [
          {
            "en": "The Arabic carries five imperatives and the fifth undoes the other four. Kill, capture, besiege, sit in wait at every place of watch; then, if they repent and establish the prayer and give the zakah, let them go on their way. At-Tabari glosses the middle three: khudhuhum is take them captive, uhsuruhum is prevent them from moving in the lands of Islam and from entering Makkah, and marsad, from rasada, to watch, means every road and lookout.",
            "bn": "আরবিতে এখানে পাঁচটি আদেশ, আর পঞ্চমটি এসে বাকি চারটিকে উঠিয়ে নেয়। হত্যা কর, পাকড়াও কর, অবরোধ কর, প্রতিটি ঘাঁটিতে ওত পেতে থাক; তারপর তারা যদি তওবা করে, নামাজ কায়েম করে আর যাকাত দেয়, তবে তাদের পথ ছেড়ে দাও। মাঝের তিনটির ব্যাখ্যা তাবারী এভাবে দেন: খুযূহুম মানে তাদের বন্দী কর; উহসুরূহুম মানে ইসলামের এলাকায় তাদের চলাফেরা আর মক্কায় ঢোকা বন্ধ কর; আর মারসাদ শব্দটি এসেছে রাসাদা থেকে, যার অর্থ নজর রাখা, তাই মারসাদ মানে প্রতিটি রাস্তা আর পাহারার জায়গা।"
          },
          {
            "en": "The opening verb is worth a moment too. Insalakha is used of a period coming to its end, and at-Tabari takes it to its root: from salakh, the stripping of a hide, so that a sheep stripped of its skin is maslukhah. A term does not merely lapse in this word; it is peeled away. He also settles a small question: the sacred months named are Dhu'l-Qa'dah, Dhu'l-Hijjah and Muharram, and what is intended here is the passing of Muharram, the three being named together because they run on from one another.",
            "bn": "শুরুর ক্রিয়াটি নিয়েও একটু থামা দরকার। কোনো সময় শেষ হয়ে এলে আরবিতে ইনসালাখা বলা হয়। তাবারী শব্দটিকে নিয়ে যান তার মূলে: সালখ মানে চামড়া ছাড়ানো, তাই চামড়া ছাড়ানো ভেড়াকে বলে মাসলূখা। এ শব্দে সময় শুধু ফুরিয়ে যায় না, চামড়ার মতো ছাড়িয়ে নেওয়া হয়। তিনি একটি ছোট প্রশ্নেরও মীমাংসা করেন: এখানে যে হারাম মাসগুলোর কথা, সেগুলো জিলকদ, জিলহজ আর মুহাররম, আর উদ্দেশ্য হলো মুহাররম শেষ হওয়া; তিনটির নাম একসঙ্গে এসেছে, কারণ মাসগুলো পরপর আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Difference About the Haram",
          "bn": "হারাম এলাকা নিয়ে মতভেদ"
        },
        "p": [
          {
            "en": "Wherever you find them is read two ways and the difference is real. At-Tabari takes it at its widest: wherever you meet them of the land, inside the Haram and outside it, in the sacred months and outside them. Ibn Kathir reads the same clause as meaning the earth in general except for the Sacred Area, and gives his reason from another verse, 2:191, which forbids fighting them at al-Masjid al-Haram unless they fight you there, and then permits it.",
            "bn": "যেখানে তাদের পাও, এ কথাটি দুভাবে বোঝা হয়েছে, আর মতভেদটি সত্যিকারের। তাবারী এর সবচেয়ে ব্যাপক অর্থ নেন: দেশের যেখানেই তাদের পাও, হারামের ভেতরে হোক বা বাইরে, হারাম মাসে হোক বা অন্য সময়ে। ইবনু কাসীর একই কথার অর্থ করেন সাধারণভাবে গোটা পৃথিবী, তবে হারাম এলাকা বাদে। এর কারণ তিনি দেখান আরেকটি আয়াত থেকে, ২:১৯১: সে আয়াত মাসজিদুল হারামের কাছে তাদের সঙ্গে লড়তে নিষেধ করে, যদি না তারা সেখানে তোমাদের সঙ্গে লড়ে; তারা লড়লে তখন অনুমতি দেয়।"
          },
          {
            "en": "Neither man is being careless; they are weighing this verse against a different one, and the difference is worth stating as a difference rather than resolving it here. What both agree on is that the clause is about where a fight may be pressed once it is lawful, not about who may be fought, since that had already been settled two verses earlier. A reader who takes the clause as an instruction to look for people has read it without at-Tabari's sentence about who is meant.",
            "bn": "দুজনের কেউই অসাবধানে কথা বলেননি; তাঁরা এ আয়াতকে আরেকটি আয়াতের সঙ্গে মিলিয়ে দেখছেন। মতভেদটি এখানে মীমাংসা না করে মতভেদ হিসেবেই বলে রাখা ভালো। দুজনেই একমত যে কথাটি লড়াই বৈধ হওয়ার পরে তা কোথায় চালানো যাবে সে বিষয়ে; কার সঙ্গে লড়া যাবে সে বিষয়ে নয়, কারণ সে ফয়সালা দুই আয়াত আগেই হয়ে গেছে। কথাটিকে যিনি মানুষ খুঁজে বেড়ানোর হুকুম বলে ধরেন, তিনি এখানে কাদের কথা বলা হচ্ছে, সে বিষয়ে তাবারীর বাক্যটি না জেনেই পড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Clause That Ends It",
          "bn": "যে কথাটি সব থামিয়ে দেয়"
        },
        "p": [
          {
            "en": "The condition for release is not surrender and not tribute. At-Tabari spells out each part: they repent, meaning they return from the shirk and the denial of the prophethood of Muhammad ﷺ to the oneness of Allah and sincerity of worship; they establish the prayer, meaning they perform what Allah obliged within its limits; they give the zakah that Allah made obligatory in their wealth to those entitled to it. Then let them go on their way.",
            "bn": "ছেড়ে দেওয়ার শর্ত আত্মসমর্পণ নয়, করও নয়। তাবারী প্রতিটি অংশ খুলে বলেছেন: তারা তওবা করে, অর্থাৎ শিরক আর মুহাম্মাদের ﷺ নবুওয়াত অস্বীকার করা ছেড়ে আল্লাহর একত্ব আর খাঁটি ইবাদতের দিকে ফিরে আসে; তারা নামাজ কায়েম করে, অর্থাৎ আল্লাহ যা ফরজ করেছেন তা তার নিয়ম মেনে আদায় করে; আর আল্লাহ তাদের সম্পদে যে যাকাত ফরজ করেছেন, তা হকদারদের দেয়। তখন তাদের পথ ছেড়ে দাও।"
          },
          {
            "en": "As-Sa'di states what the release actually means, and it is more than a ceasefire: leave them, and let them be like you, they have what you have and upon them is what is upon you. The same equality returns six verses later at 9:11, where the identical condition is met with the words then they are your brothers in religion. As-Sa'di also notes, with Ibn Kathir, that Abu Bakr as-Siddiq (RA) used this verse among his proofs on the question of those who withheld the zakah, which is a matter of fiqh belonging to that history and to those who ruled on it.",
            "bn": "ছেড়ে দেওয়ার আসল মানে কী, সা'দী তা বলে দেন, আর সেটা যুদ্ধবিরতির চেয়ে বেশি: তাদের ছেড়ে দাও, তারা তোমাদেরই মতো হয়ে যাক; তোমাদের যা প্রাপ্য, তাদেরও তা প্রাপ্য, তোমাদের উপর যে দায়, তাদের উপরও সেই দায়। এই সমতা ছয় আয়াত পরে ৯:১১ আয়াতে আবার আসে; সেখানে একই শর্ত পূরণ হলে বলা হয়: তবে তারা তোমাদের দীনী ভাই। সা'দী ও ইবনু কাসীর দুজনেই উল্লেখ করেছেন, যারা যাকাত দিতে অস্বীকার করেছিল তাদের প্রশ্নে আবূ বাকর সিদ্দীক (রাঃ) যেসব দলিল দিয়েছিলেন, এ আয়াত তার একটি। তবে সেটি ফিকহের বিষয়; তা ওই ইতিহাসের, আর যাঁরা তখন ফয়সালা দিয়েছিলেন তাঁদের।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Next Verse Orders",
          "bn": "পরের আয়াতের হুকুম"
        },
        "p": [
          {
            "en": "The verse after the command is the one that shows what kind of command it was. 9:6 says that if any one of the idolaters seeks your protection, grant him protection so that he may hear the words of Allah, then deliver him to his place of safety, and it gives the reason: because they are a people who do not know. So in the middle of a declaration of hostilities, an individual who asks is to be given safe conduct, a hearing, and an escort home.",
            "bn": "হুকুমটা কেমন ছিল, তা বোঝা যায় ঠিক পরের আয়াত থেকে। ৯:৬ আয়াত বলে, মুশরিকদের কেউ যদি তোমার কাছে আশ্রয় চায়, তাকে আশ্রয় দাও, যাতে সে আল্লাহর কালাম শুনতে পায়; তারপর তাকে তার নিরাপদ জায়গায় পৌঁছে দাও। কারণও বলে দেয়: তারা এমন লোক, যারা জানে না। অর্থাৎ যুদ্ধ ঘোষণার মাঝখানেও কেউ এসে চাইলে তাকে দিতে হবে নিরাপত্তা, কথা শোনার সুযোগ, আর সঙ্গে লোক দিয়ে ঘরে পৌঁছে দেওয়া।"
          },
          {
            "en": "9:7 closes the frame from the other side, asking how the idolaters could have a treaty in the sight of Allah and with His Messenger ﷺ, then excepting those with whom a treaty was made at al-Masjid al-Haram, and ruling: so as long as they are upright toward you, be upright toward them, indeed Allah loves those who fear Him. The passage thus ends where 9:4 began. A line taken from between them, with both ends cut off, is made to say the opposite of what the ends say.",
            "bn": "অন্য প্রান্তটি বেঁধে দেয় ৯:৭ আয়াত। সে প্রশ্ন করে, আল্লাহ ও তাঁর রাসূলের ﷺ কাছে মুশরিকদের চুক্তি টেকে কীভাবে? তারপর মাসজিদুল হারামের কাছে যাদের সঙ্গে চুক্তি হয়েছিল, তাদের আলাদা করে রেখে বিধান দেয়: যতক্ষণ তারা তোমাদের সঙ্গে ঠিক থাকে, তোমরাও তাদের সঙ্গে ঠিক থাক; নিশ্চয়ই আল্লাহ মুত্তাকীদের ভালোবাসেন। অর্থাৎ ৯:৪ আয়াত যে কথা দিয়ে শুরু করেছিল, অংশটি শেষও হয় সেই কথায়। মাঝখান থেকে একটি লাইন তুলে এনে দুই মাথা কেটে ফেললে, তাকে দিয়ে বলানো হয় ঠিক সেই কথার উল্টো, যা ওই দুই মাথা বলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What It Does Not License",
          "bn": "এ আয়াত যার অনুমতি দেয় না"
        },
        "p": [
          {
            "en": "This has to be said plainly. The verse belongs to one declaration, made once, against named categories of people who had either no treaty or a treaty they had broken by joining an attack, in one peninsula, announced publicly with four months' notice. The commentators consulted here are the ones who put those limits on it: at-Tabari by naming who is meant, as-Sa'di by preserving the longer terms, Ibn Kathir by tying the months to the notice period. None of them hands it forward to any later reader as a general permission.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটিমাত্র ঘোষণার অংশ, যা দেওয়া হয়েছিল একবারই, একটি উপদ্বীপে, প্রকাশ্যে, চার মাস আগে জানিয়ে দিয়ে। আর তা ছিল নাম ধরে বলা কয়েকটি শ্রেণির লোকদের বিরুদ্ধে: যাদের কোনো চুক্তিই ছিল না, অথবা চুক্তি থাকলেও যারা হামলায় যোগ দিয়ে তা ভেঙেছিল। এখানে যেসব মুফাসসিরের কথা নেওয়া হয়েছে, এ সীমাগুলো তাঁরাই টেনেছেন: তাবারী কাদের কথা বলা হচ্ছে তা নির্দিষ্ট করে, সা'দী লম্বা মেয়াদের চুক্তিগুলো বহাল রেখে, আর ইবনু কাসীর মাসগুলোকে নোটিশের সময়ের সঙ্গে বেঁধে দিয়ে। তাঁদের কেউই এটিকে পরের কোনো পাঠকের হাতে ঢালাও অনুমতি হিসেবে তুলে দেননি।"
          },
          {
            "en": "Matters of war belong to the authority the commentators address, and this article makes no application of the verse to any present situation, group or person. What a reader can take from it is a discipline of reading. This is the verse most often quoted with its neighbours removed, and the removal is what does the work. The habit it should teach is the opposite one: when a line about other people is put in front of you, read what stood on either side of it before you accept what it seems to say.",
            "bn": "যুদ্ধের বিষয় সেই কর্তৃপক্ষের হাতে, মুফাসসিরগণ যাঁদের উদ্দেশে কথা বলেছেন। এ লেখা আয়াতটিকে আজকের কোনো পরিস্থিতি, দল বা ব্যক্তির উপর প্রয়োগ করছে না। পাঠক এখান থেকে যা নিতে পারেন, তা হলো পড়ার একটি নিয়ম। আশপাশের আয়াত বাদ দিয়ে সবচেয়ে বেশি উদ্ধৃত হয় এ আয়াতটিই, আর আসল কাজটা করে ওই বাদ দেওয়াটাই। এ থেকে শিখতে হবে উল্টো অভ্যাস: অন্য মানুষদের নিয়ে কোনো লাইন যখন আপনার সামনে আনা হয়, সেটা যা বলছে বলে মনে হয় তা মেনে নেওয়ার আগে দেখে নিন তার আগে-পরে কী ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer From the Next Verse",
          "bn": "পরের আয়াত থেকে এক দোয়া"
        },
        "p": [
          {
            "en": "The verse itself carries no supplication, and the nearest thing to one in the passage is the purpose 9:6 gives for granting protection: so that he may hear the words of Allah. That is a thing to want for people, and it is what the Quran wants for them in the middle of a declared hostility. 9:3's offer runs the same way, so if you repent, that is best for you, spoken to the very people the declaration was against.",
            "bn": "আয়াতটিতে কোনো দোয়া নেই। এ অংশে দোয়ার সবচেয়ে কাছাকাছি যা আছে, তা হলো আশ্রয় দেওয়ার যে উদ্দেশ্য ৯:৬ আয়াত বলে: যাতে সে আল্লাহর কালাম শুনতে পায়। মানুষের জন্য এটা চাওয়ার মতো জিনিস, আর ঘোষিত শত্রুতার মাঝখানেও কুরআন তাদের জন্য এটাই চায়। ৯:৩ আয়াতের প্রস্তাবও একই সুরে: তোমরা যদি তওবা কর, তবে সেটাই তোমাদের জন্য ভালো। আর কথাটা বলা হচ্ছে ঠিক তাদেরই, যাদের বিরুদ্ধে ঘোষণাটি দেওয়া হয়েছিল।"
          },
          {
            "en": "A sentence in the passage's own vocabulary can be said and claimed as no more than that: O Allah, let those who do not know hear Your words, and do not let me be the reason anybody is kept from hearing them. That is assembled from 9:6 and from 9:3, and it is not a Sunnah du'a. What makes it fit this verse is that the passage names ignorance as the condition of the other side, and treats being given a hearing as the remedy for it.",
            "bn": "এ অংশের নিজের শব্দ দিয়ে একটি বাক্য বলা যায়, তবে এর বেশি কিছু দাবি না করে: হে আল্লাহ, যারা জানে না, তাদের আপনার কালাম শোনার সুযোগ দিন, আর আমাকে এমন কারণ বানাবেন না, যার জন্য কেউ তা শোনা থেকে বঞ্চিত হয়। বাক্যটি ৯:৬ আর ৯:৩ আয়াত থেকে নিয়ে সাজানো; এটি সুন্নাহর দোয়া নয়। এ আয়াতের সঙ্গে এটি মানায়, কারণ অংশটি অপর পক্ষের অবস্থাকে বলে না-জানা, আর তার প্রতিকার হিসেবে ধরে শোনার সুযোগ পাওয়াকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About How You Read",
          "bn": "কীভাবে পড়েন তা নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "This is the verse most often handed on without its neighbours. Have I ever accepted a line about somebody's faith or somebody's people without reading what stood on either side of it? The fifth command undoes the other four, so what in my own dealings would stop the moment the other party changed course, and what would carry on out of habit?",
            "bn": "আশপাশের আয়াত ছাড়া সবচেয়ে বেশি হাতে হাতে ঘোরে এ আয়াতটিই। কারও ঈমান বা কারও জাতি নিয়ে কোনো লাইন কি আমি কখনো মেনে নিয়েছি, তার আগে-পরে কী ছিল তা না পড়েই? পঞ্চম হুকুম বাকি চারটিকে উঠিয়ে নেয়। তাহলে আমার নিজের লেনদেনে কোনটা থেমে যেত অন্য পক্ষ পথ বদলানোর সঙ্গে সঙ্গে, আর কোনটা কেবল অভ্যাসের জোরে চলতেই থাকত?"
          },
          {
            "en": "Two more. The next verse orders that a man who asks for protection be given a hearing and then escorted to safety: when somebody on the other side of a quarrel asks me for safe passage, what do I actually do? And the verse of the sword ends on Forgiving and Merciful, so where have I privately decided that a particular person is past the point of being forgiven?",
            "bn": "আরও দুটি। পরের আয়াত হুকুম দেয়, যে আশ্রয় চায় তাকে কথা শোনার সুযোগ দিতে, তারপর নিরাপদ জায়গায় পৌঁছে দিতে: বিবাদের অপর পক্ষের কেউ আমার কাছে নিরাপদে যাওয়ার সুযোগ চাইলে আমি আসলে কী করি? আর তলোয়ারের আয়াত শেষ হয় ক্ষমাশীল, দয়ালু নাম দুটি দিয়ে; তাহলে কোন মানুষটির ব্যাপারে আমি মনে মনে ঠিক করে ফেলেছি যে তার আর মাফ পাওয়ার উপায় নেই?"
          }
        ]
      }
    ]
  },
  "9:7": {
    "sections": [
      {
        "h": {
          "en": "Kayfa Without an Answer",
          "bn": "উত্তর চায় না যে কাইফা"
        },
        "p": [
          {
            "en": "Kayfa yakunu lil-mushrikina 'ahdun 'inda Allahi wa-'inda rasulihi: how can there be, for the idolaters, a treaty in the sight of Allah and with His Messenger? The sentence is shaped as a question, and the commentators agree it is not asking for information. Al-Qurtubi says kayfa here expresses astonishment, and gives an everyday parallel: how could so-and-so get ahead of me, meaning he ought not to. Al-Baghawi says it comes in the manner of wonder and its meaning is denial: they will have no covenant with Allah or with His Messenger while they betray and break covenants.",
            "bn": "কাইফা ইয়াকূনু লিল-মুশরিকীনা আহদুন ইনদাল্লাহি ওয়া ইনদা রসূলিহি: আল্লাহর কাছে ও তাঁর রসূলের কাছে মুশরিকদের চুক্তি থাকবে কী করে? বাক্যটা প্রশ্নের আকারে, তবে তাফসীরকারেরা একমত যে এখানে কিছু জানতে চাওয়া হচ্ছে না। কুরতুবী বলেন, এখানে কাইফা বিস্ময় প্রকাশ করছে। উদাহরণও দেন রোজকার কথা থেকে: অমুক আমাকে টপকে যাবে কী করে? মানে, তার টপকে যাওয়া উচিত নয়। বাগাভীর ব্যাখ্যাও তাই। বিস্ময়ের ঢঙে বলা, কিন্তু অর্থ অস্বীকার। তারা যখন বিশ্বাসঘাতকতা করে আর চুক্তি ভাঙে, তখন আল্লাহ বা তাঁর রসূলের কাছে তাদের কোনো চুক্তি থাকবে না।"
          },
          {
            "en": "At-Tabari opens the question out. In what way, and in what sense, could people who associate partners with their Lord have a covenant and a pledge of protection with Allah and with His Messenger, honoured for them, under which they are left to move about the land in safety? The Muyassar compresses it to one line: it is not fitting that the idolaters should have a covenant with Allah and His Messenger. In all four the question is a way of saying no, and the rest of the verse is about whom that no does not reach.",
            "bn": "তাবারী প্রশ্নটাকে খুলে বলেন। যারা নিজেদের রবের সঙ্গে শরিক করে, তাদের জন্য আল্লাহ ও তাঁর রসূলের কাছে এমন চুক্তি ও নিরাপত্তার অঙ্গীকার কীভাবে, কোন অর্থে থাকতে পারে, যা তাদের জন্য পালন করা হবে আর যার জোরে তারা নিশ্চিন্তে দেশময় চলাফেরা করবে? মুয়াসসার পুরো কথাটা এক লাইনে বলে: আল্লাহ ও তাঁর রসূলের কাছে মুশরিকদের চুক্তি থাকা সমীচীন নয়। চারজনের কাছেই প্রশ্নটা আসলে না বলার একটা ধরন। আর আয়াতের বাকি অংশ জানায়, এই না কাদের পর্যন্ত পৌঁছায় না।"
          },
          {
            "en": "Al-Qurtubi adds two more ways of hearing it. From az-Zajjaj he takes an ellipsis: how can they have a covenant while keeping treachery hidden, the clause left unsaid and understood. And, as something that was said: how could they have a covenant with Allah that keeps them safe from His punishment tomorrow, or one with His Messenger that keeps them safe from punishment in this world?",
            "bn": "কুরতুবী আরও দুইভাবে কথাটা বোঝার উল্লেখ করেন। যাজ্জাজ থেকে নেন একটা উহ্য অংশের কথা: মনে বিশ্বাসঘাতকতা লুকিয়ে রেখে তারা চুক্তি পায় কী করে? অংশটা মুখে বলা হয়নি, বুঝে নিতে হয়। আর 'বলা হয়েছে' কথাটি দিয়ে আনেন আরেকটা পাঠ। আল্লাহর কাছে তাদের এমন চুক্তি থাকবে কী করে, যা তাদের কাল তাঁর শাস্তি থেকে বাঁচাবে? আর রসূলের কাছেই বা এমন চুক্তি থাকবে কী করে, যা দুনিয়ার শাস্তি থেকে বাঁচাবে?"
          }
        ]
      },
      {
        "h": {
          "en": "The Reason Behind the Severance",
          "bn": "সম্পর্কচ্ছেদের পেছনের যুক্তি"
        },
        "p": [
          {
            "en": "As-Sa'di and Ibn Kathir both read the verse as the explanation of what came before it. As-Sa'di calls it a statement of the wisdom that required Allah and His Messenger to disown the idolaters, and he answers the question with questions of his own. Did they fulfil the duty of faith, or leave the Messenger and the believers free of their harm? Did they not fight the truth and support falsehood? Did they not strive in the land to spread corruption? So, he concludes, it is their due that Allah should disown them.",
            "bn": "সা'দী ও ইবন কাসীর দুজনেই আয়াতটাকে আগের আয়াতগুলোর ব্যাখ্যা হিসেবে পড়েন। সা'দীর ভাষায়, আল্লাহ ও তাঁর রসূল কেন মুশরিকদের সঙ্গে সম্পর্ক ছিন্ন করলেন, এখানে তারই হিকমত বলা হচ্ছে। প্রশ্নের জবাব তিনি দেন পাল্টা প্রশ্ন দিয়ে। তারা কি ঈমানের দাবি পূরণ করেছে? নাকি রসূল আর মুমিনদের কষ্ট দেওয়া ছেড়েছে? তারা কি সত্যের বিরুদ্ধে লড়েনি, মিথ্যার পক্ষ নেয়নি? দুনিয়ায় ফাসাদ ছড়াতে ছোটাছুটি করেনি? তাঁর সিদ্ধান্ত: কাজেই আল্লাহ তাদের সঙ্গে সম্পর্ক ছিন্ন করবেন, এটাই তাদের প্রাপ্য।"
          },
          {
            "en": "Ibn Kathir frames it the same way: Allah here makes clear His wisdom in the disavowal and in granting them four months of respite. Read like this, 9:7 is a hinge. Verses 9:1 to 9:6 announced the severance and its terms; this one gives the reason in the form of a question, and 9:8 continues with a second kayfa about what such people do once they gain the upper hand.",
            "bn": "ইবন কাসীরও একইভাবে দেখেন। তাঁর মতে আল্লাহ এখানে সম্পর্কচ্ছেদের হিকমত আর ৪ মাস অবকাশ দেওয়ার কারণ পরিষ্কার করছেন। এভাবে পড়লে ৯:৭ যেন দরজার কব্জা। ৯:১ থেকে ৯:৬ আয়াতে সম্পর্কচ্ছেদ আর তার শর্তগুলো ঘোষিত হয়েছে। এই আয়াত প্রশ্নের আকারে তার কারণ জানায়। আর ৯:৮ আরেকটা কাইফা দিয়ে কথা এগিয়ে নেয়: এরা হাতে ক্ষমতা পেলে কী করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Were the Excepted?",
          "bn": "ব্যতিক্রম পেল কারা"
        },
        "p": [
          {
            "en": "Who were those with whom you made a treaty at al-Masjid al-Haram? At-Tabari says the people of interpretation differed. As-Suddi said they were Banu Jadhima ibn ad-Du'il, and Muhammad ibn 'Abbad ibn Ja'far said Jadhima of Bakr of Kinanah. Ibn Ishaq gave the fullest account: they were the tribes of Banu Bakr who had entered into the pact of Quraysh on the day of al-Hudaybiyah, for the term agreed between the Messenger of Allah ﷺ and Quraysh. Only this clan of Quraysh and Banu ad-Du'il of Bakr broke it, so the order was to complete the term for the Bakr clans who had not.",
            "bn": "মসজিদুল হারামের কাছে যাদের সঙ্গে চুক্তি হয়েছিল, তারা কারা? তাবারী জানান, তাফসীরকারদের মধ্যে এ নিয়ে মতভেদ আছে। সুদ্দীর মতে তারা বনু জাযীমা ইবনুদ দুআইল। মুহাম্মাদ ইবন আব্বাদ ইবন জাফর বলেছেন, কিনানার বকর গোত্রের জাযীমা। সবচেয়ে পূর্ণ বিবরণ দেন ইবন ইসহাক। হুদায়বিয়ার দিন রসূলুল্লাহ ﷺ আর কুরাইশের মধ্যে যে মেয়াদি চুক্তি হয়, বনু বকরের কয়েকটা গোত্র কুরাইশের পক্ষ হয়ে তাতে ঢুকেছিল। চুক্তি ভেঙেছিল কেবল কুরাইশের এই গোষ্ঠী আর বকরের বনুদ দুআইল। তাই বকরের যে গোত্রগুলো ভাঙেনি, তাদের সঙ্গে মেয়াদ পূর্ণ করার হুকুম হলো।"
          },
          {
            "en": "Others said they were Quraysh. At-Tabari gives this from Ibn 'Abbas (RA) through Ibn Jurayj, and through another chain from him as the people of Makkah. Ibn Zayd said these were Quraysh, and that the months set for them superseded this. After the conquest, he says, they were given four months to choose: accept Islam or go to whatever land they wished, and they accepted Islam before the four months were out. Qatadah tied the phrase to the day of al-Hudaybiyah and said they broke the pact by helping Banu Bakr, allies of Quraysh, against Khuza'ah, allies of the Prophet ﷺ.",
            "bn": "আরেক দল বলেছেন, তারা কুরাইশ। তাবারী এ মত আনেন ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ) থেকে। আরেক সূত্রে ইবন আব্বাস (রাঃ) থেকে আসে: মক্কাবাসী। ইবন যায়দ বলেছেন, এরা কুরাইশ। তাদের জন্য যে মাসগুলো বেঁধে দেওয়া হয়েছিল, সেগুলো এই হুকুমকে রহিত করেছে। তাঁর বর্ণনায়, মক্কা বিজয়ের পর তাদের ৪ মাস সময় দেওয়া হয়: হয় ইসলাম গ্রহণ, নয়তো যে দেশে খুশি চলে যাওয়া। সেই সময় ফুরানোর আগেই তারা মুসলমান হয়ে যায়। কাতাদা কথাটা হুদায়বিয়ার দিনের সঙ্গে জোড়েন। তাঁর মতে তারা চুক্তি ভেঙেছিল কুরাইশের মিত্র বনু বকরকে নবী ﷺ-এর মিত্র খুযাআর বিরুদ্ধে সাহায্য করে।"
          },
          {
            "en": "A third view named Khuza'ah: at-Tabari relays from Mujahid, through Ibn Jurayj, that they were the people of the pact from Khuza'ah. So the excepted party is identified as clans of Bakr of Kinanah, as Quraysh or the people of Makkah, and as Khuza'ah. These cannot all be right at once, and the commentators did not leave the question there.",
            "bn": "তৃতীয় মত খুযাআর নাম নেয়। তাবারী ইবন জুরাইজের সূত্রে মুজাহিদ থেকে বর্ণনা করেন, এরা খুযাআর চুক্তিবদ্ধ লোকেরা। তাহলে ব্যতিক্রম পাওয়া পক্ষের পরিচয় মিলছে তিন রকম: কিনানার বকর গোত্রের কয়েকটা শাখা, কুরাইশ বা মক্কাবাসী, আর খুযাআ। সবগুলো একসঙ্গে ঠিক হতে পারে না, আর তাফসীরকারেরাও প্রশ্নটা এখানে ফেলে রাখেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing It by the Year",
          "bn": "সাল দেখে মীমাংসা"
        },
        "p": [
          {
            "en": "At-Tabari's own preference is that they were some of Banu Bakr of Kinanah who stayed by their pact and had no part in breaking the Hudaybiyah agreement, when Quraysh broke it by helping their allies of Banu ad-Du'il against the allies of the Messenger ﷺ from Khuza'ah. His reason is a date. 'Ali (RA) proclaimed these verses in the ninth year of the Hijrah, a year after the conquest, and on that day no unbeliever of Quraysh or Khuza'ah in Makkah held a pact that could be ordered kept. Whoever of them lived there had broken it and been fought before these verses came down.",
            "bn": "তাবারী নিজের পছন্দের মত জানান। তাঁর বিচারে সবচেয়ে সঠিক কথা হলো, এরা কিনানার বনু বকরের কিছু লোক, যারা নিজেদের চুক্তিতে অটল ছিল। কুরাইশ যখন নিজেদের মিত্র বনুদ দুআইলকে রসূল ﷺ-এর মিত্র খুযাআর বিরুদ্ধে সাহায্য করে হুদায়বিয়ার চুক্তি ভাঙল, এরা সেই ভাঙায় শরিক হয়নি। তাঁর যুক্তি একটা তারিখ। এ আয়াতগুলো আলী (রাঃ) ঘোষণা করেছিলেন হিজরতের নবম বছরে, মক্কা বিজয়ের এক বছর পর। সেদিন মক্কায় কুরাইশ বা খুযাআর এমন কোনো কাফির ছিল না, যার চুক্তি তখনো বহাল আর যা রক্ষার হুকুম দেওয়া যায়। মক্কার বাসিন্দাদের মধ্যে যারা চুক্তিতে ছিল, তারা এ আয়াত নাজিলের আগেই তা ভেঙেছিল, আর তাদের সঙ্গে লড়াইও হয়ে গিয়েছিল।"
          },
          {
            "en": "Al-Baghawi reaches the same place. After reporting Ibn 'Abbas (RA) for Quraysh and Qatadah for the Makkans of al-Hudaybiyah, he gives the view of as-Suddi, al-Kalbi and Ibn Ishaq: clans of Bakr, namely Banu Khuzaymah, Banu Mudlij, Banu Damrah and Banu ad-Du'il, who had entered Quraysh's pact. Only Quraysh and Banu ad-Du'il broke it, so the order was for those who had not, Banu Damrah. He calls this nearer the truth: the verses came after the breach and the conquest, so how would they say of something already past, as long as they are upright toward you?",
            "bn": "বাগাভীও একই জায়গায় পৌঁছান। কুরাইশের পক্ষে ইবন আব্বাস (রাঃ) আর হুদায়বিয়ার মক্কাবাসীর পক্ষে কাতাদার মত উল্লেখ করে তিনি আনেন সুদ্দী, কালবী ও ইবন ইসহাকের মত। এরা বকরের কয়েকটা গোত্র: বনু খুযাইমা, বনু মুদলিজ, বনু দামরা আর বনুদ দুআইল, যারা কুরাইশের চুক্তিতে ঢুকেছিল। ভেঙেছিল কেবল কুরাইশ আর বনুদ দুআইল। তাই হুকুম তাদের জন্য, যারা ভাঙেনি, অর্থাৎ বনু দামরা। তাঁর মতে এটাই সঠিকের বেশি কাছাকাছি। আয়াতগুলো তো এসেছে চুক্তিভঙ্গ আর মক্কা বিজয়ের পরে। তাহলে যা আগেই চুকে গেছে, তার ব্যাপারে কেন বলা হবে, যতদিন তারা তোমাদের সঙ্গে সোজা থাকে?"
          },
          {
            "en": "He then ties the exception to 9:4. These are the ones who did not fall short toward you, as Quraysh did, and did not back anyone against you, as Quraysh backed Banu Bakr against Khuza'ah, the allies of the Messenger ﷺ. On this reading the two verses describe one group twice, once by what they did not do and once by where the pact was made.",
            "bn": "এরপর তিনি এই ব্যতিক্রমকে ৯:৪-এর সঙ্গে জুড়ে দেন। এরাই তারা, যারা তোমাদের প্রতি কোনো ত্রুটি করেনি, যেমন কুরাইশ করেছিল। তোমাদের বিরুদ্ধে কাউকে মদদও দেয়নি, যেমন কুরাইশ রসূল ﷺ-এর মিত্র খুযাআর বিরুদ্ধে বনু বকরকে মদদ দিয়েছিল। এই পাঠে দুই আয়াত একই দলকে দুবার চেনায়: একবার তারা কী করেনি তা দিয়ে, আরেকবার চুক্তিটা কোথায় হয়েছিল তা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Kathir Reads al-Hudaybiyah",
          "bn": "ইবন কাসীরের চোখে হুদায়বিয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the phrase differently. Those with whom you made a treaty at al-Masjid al-Haram, he says, means the day of al-Hudaybiyah, and he cites 48:25, which describes those who disbelieved and barred the believers from al-Masjid al-Haram. As long as they are upright toward you means, for him, as long as they hold to what you agreed with them, the abandonment of war between you for ten years. The Messenger of Allah ﷺ and the Muslims did exactly that, he says. The truce with the people of Makkah held from Dhu al-Qa'dah of the sixth year until Quraysh broke it.",
            "bn": "ইবন কাসীর কথাটা অন্যভাবে পড়েন। তাঁর মতে মসজিদুল হারামের কাছে চুক্তির মানে হুদায়বিয়ার দিন। প্রমাণ হিসেবে আনেন ৪৮:২৫, যেখানে বলা হয়েছে, এরাই কুফরি করেছিল আর মুমিনদের মসজিদুল হারাম থেকে আটকে দিয়েছিল। যতদিন তারা সোজা থাকে, এর অর্থ তাঁর কাছে: তোমাদের সঙ্গে যে কথা হয়েছিল, ১০ বছর পরস্পর যুদ্ধ না করার সেই শর্ত তারা যতদিন ধরে রাখে। তিনি বলেন, রসূলুল্লাহ ﷺ আর মুসলমানরা ঠিক তা-ই করেছিলেন। ষষ্ঠ হিজরির জিলকদ মাস থেকে মক্কাবাসীর সঙ্গে সন্ধি বহাল ছিল, যতদিন না কুরাইশ নিজেই তা ভাঙল।"
          },
          {
            "en": "Quraysh, he writes, joined with their allies Banu Bakr against Khuza'ah, the allies of the Messenger ﷺ, and killed them with them, inside the Haram as well. The Messenger ﷺ marched on them in Ramadan of the eighth year and Allah opened the Sacred City to him. Those who accepted Islam after being overcome were set free and were called the tulaqa', close to two thousand. Those who stayed in disbelief and fled were sent a guarantee of safety and leave to travel the land for four months, among them Safwan ibn Umayyah and 'Ikrimah ibn Abi Jahl, and Allah later guided them to Islam.",
            "bn": "তাঁর বর্ণনায়, কুরাইশ নিজেদের মিত্র বনু বকরের সঙ্গে মিলে রসূল ﷺ-এর মিত্র খুযাআর বিরুদ্ধে দাঁড়ায়, আর তাদের সঙ্গে মিলে খুযাআর লোকদের হত্যা করে, এমনকি হারামের ভেতরেও। অষ্টম হিজরির রমজানে রসূল ﷺ তাদের বিরুদ্ধে অভিযানে বের হন, আর আল্লাহ পবিত্র নগরী তাঁর জন্য খুলে দেন। পরাজয়ের পর যারা ইসলাম গ্রহণ করল, তাদের ছেড়ে দেওয়া হলো। তাদের বলা হতো তুলাকা, সংখ্যায় প্রায় দুই হাজার। আর যারা কুফরিতে থেকে পালিয়ে গেল, তাদের কাছে নিরাপত্তার নিশ্চয়তা পাঠানো হলো, সঙ্গে ৪ মাস দেশময় চলাফেরার অনুমতি। তাদের মধ্যে ছিলেন সাফওয়ান ইবন উমাইয়া আর ইকরিমা ইবন আবী জাহল। পরে আল্লাহ তাঁদের ইসলামের পথ দেখান।"
          },
          {
            "en": "So the difference is real, and it is stated here as such. Ibn Kathir reads the verse as an order about the Hudaybiyah truce with Makkah, kept by the Muslims until Quraysh broke it. At-Tabari and al-Baghawi hold that the truce was over by the time the verses were proclaimed, so the order concerns the Bakr clans still keeping faith. Al-Qurtubi relays Ibn Ishaq's Banu Bakr and Ibn Zayd's Quraysh without choosing between them.",
            "bn": "কাজেই মতভেদটা সত্যিকারের, আর এখানে সেটাকে মতভেদ হিসেবেই রাখা হলো। ইবন কাসীর আয়াতটাকে পড়েন মক্কাবাসীর সঙ্গে হুদায়বিয়ার সন্ধি নিয়ে হুকুম হিসেবে, যা মুসলমানরা মেনেছিলেন কুরাইশ ভাঙার আগ পর্যন্ত। তাবারী ও বাগাভীর মতে আয়াতগুলো ঘোষণার সময় সেই সন্ধি আর ছিল না। তাই হুকুমটা বকরের সেই গোত্রগুলোর জন্য, যারা তখনো কথা রাখছিল। কুরতুবী ইবন ইসহাকের বনু বকর আর ইবন যায়দের কুরাইশ, দুটো মতই আনেন, কোনোটা বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "As Long as They Stay True",
          "bn": "যতদিন তারা সোজা থাকে"
        },
        "p": [
          {
            "en": "Fa-ma staqamu lakum fa-staqimu lahum: so as long as they are upright toward you, be upright toward them. Al-Qurtubi and the Muyassar gloss it in the same words: as long as they remain faithful to your pact, remain for them on the like of it. At-Tabari says Allah commanded the believers to fulfil the pact and keep straight with them on it for as long as they kept straight with the believers. The verse uses one verb for both sides, so the believers are measured with the same word as the other party.",
            "bn": "ফামাসতাকামূ লাকুম ফাসতাকীমূ লাহুম: যতদিন তারা তোমাদের সঙ্গে সোজা থাকে, তোমরাও তাদের সঙ্গে সোজা থাকো। কুরতুবী আর মুয়াসসার একই ভাষায় ব্যাখ্যা দেন: তারা যতদিন তোমাদের চুক্তি পালনে অটল থাকে, তোমরাও তাদের জন্য তেমনই অটল থাকো। তাবারী বলেন, আল্লাহ মুমিনদের হুকুম দিয়েছেন চুক্তি পূর্ণ করতে আর তাতে সোজা থাকতে, যতদিন ওরা মুমিনদের সঙ্গে সোজা থাকে। দুই পক্ষের জন্য আয়াত একই ক্রিয়া ব্যবহার করেছে। মুমিনদের মাপা হচ্ছে সেই শব্দেই, যে শব্দে মাপা হচ্ছে অন্য পক্ষকে।"
          },
          {
            "en": "As-Sa'di adds weight from the place: those who made a pact with you at al-Masjid al-Haram hold, in the pact and especially in that excellent place, a sanctity that must be observed. Ma'arif al-Qur'an draws the wider lesson. Most of the Makkans had broken their pledge, it notes, and in such a setting people tend to accuse everyone alike. The Qur'an exempted those who had not, and others' breach of trust should in no case lead Muslims to break the pledge given to these.",
            "bn": "সা'দী জায়গার কথা তুলে গুরুত্ব আরও বাড়ান। মসজিদুল হারামের কাছে যারা তোমাদের সঙ্গে চুক্তি করেছে, সেই চুক্তির একটা মর্যাদা আছে, বিশেষ করে এমন ফজিলতের জায়গায় হওয়ায়। সেই মর্যাদা রক্ষা করা জরুরি। মাআরিফুল কুরআন এখান থেকে বড় শিক্ষা টানে। মক্কাবাসীর বেশির ভাগই কথা ভেঙেছিল। এমন অবস্থায় মানুষ সবাইকে এক পাল্লায় তুলে দোষ দিতে চায়। কুরআন কিন্তু যারা ভাঙেনি তাদের আলাদা করে রেখেছে। অন্যদের বিশ্বাসভঙ্গ যেন কোনোভাবেই মুসলমানদের এদের দেওয়া কথা ভাঙার দিকে না ঠেলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Loved for Keeping One's Word",
          "bn": "কথা রাখলে আল্লাহর ভালোবাসা"
        },
        "p": [
          {
            "en": "Inna Allaha yuhibbu al-muttaqin: indeed Allah loves those who fear Him. The same words close 9:4, the other exception. At-Tabari explains them here: Allah loves whoever fears Him and keeps Him in view in performing what He made obligatory, in fulfilling his pact to whomever he made it with, in avoiding disobedience, and in abandoning treachery toward those he has a pact with. The Muyassar names the muttaqin of this verse simply as those who fulfil their covenants.",
            "bn": "ইন্নাল্লাহা ইউহিব্বুল মুত্তাকীন: নিশ্চয়ই আল্লাহ মুত্তাকীদের ভালোবাসেন। হুবহু এই কথা দিয়েই শেষ হয়েছে ৯:৪, যেখানে প্রথম ব্যতিক্রমটা এসেছে। তাবারী এখানে এর ব্যাখ্যা দেন। আল্লাহ তাকে ভালোবাসেন, যে তাঁকে ভয় করে, ফরজ আদায়ে তাঁকে চোখের সামনে রাখে, যার সঙ্গে চুক্তি করেছে তার সঙ্গে চুক্তি পূর্ণ করে, গুনাহ থেকে দূরে থাকে, আর চুক্তিবদ্ধ পক্ষের সঙ্গে বিশ্বাসঘাতকতা ছেড়ে দেয়। মুয়াসসার আরও সংক্ষেপে বলে: এ আয়াতের মুত্তাকী তারা, যারা নিজেদের অঙ্গীকার পূর্ণ করে।"
          },
          {
            "en": "None of the tafsirs read for this verse attaches a hadith to it. A narration on the subject, not tied to this verse, is in at-Tirmidhi (1580). Mu'awiyah had a treaty with the Byzantines and was moving into their lands to raid them once it expired, when 'Amr ibn 'Abasah (RA) called out, faithfulness, not treachery, and said he heard the Messenger of Allah ﷺ say: Whoever has a treaty between himself and a people, let him not untie a pact nor tighten it until its term has passed, or he throws it back to them on equal terms. Mu'awiyah turned back. At-Tirmidhi grades it hasan sahih.",
            "bn": "এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস জোড়েনি। একই বিষয়ে একটা বর্ণনা আছে তিরমিযীতে (১৫৮০), তবে তা এ আয়াতের সঙ্গে যুক্ত নয়। রোমানদের সঙ্গে মুআবিয়ার চুক্তি ছিল। মেয়াদ ফুরালেই হামলা করবেন, এই ভেবে তিনি তাদের এলাকার দিকে এগোচ্ছিলেন। তখন আমর ইবন আবাসা (রাঃ) আওয়াজ দিলেন: কথা রাখতে হবে, বিশ্বাসঘাতকতা নয়। তিনি জানালেন, রসূলুল্লাহ ﷺ-কে বলতে শুনেছেন: যার সঙ্গে কোনো সম্প্রদায়ের চুক্তি আছে, সে যেন মেয়াদ শেষ না হওয়া পর্যন্ত চুক্তির গিঁট না খোলে, শক্তও না করে, অথবা সমান সমানভাবে জানিয়ে দিয়ে চুক্তি তাদের দিকে ফিরিয়ে দেয়। মুআবিয়া ফিরে গেলেন। তিরমিযী হাদীসটিকে হাসান সহীহ বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Bound to One Year and Place",
          "bn": "এক সময়, এক জায়গার কথা"
        },
        "p": [
          {
            "en": "This must be said firmly. The verse belongs to one declaration in one year, about particular parties to particular pacts, and every commentator read here ties it to al-Hudaybiyah, to the clans of Bakr, to Quraysh or to Khuza'ah. It describes what the text describes. It licenses nothing against any living person or community, and this article draws from it no present-day ruling on war, treaties or anything else.",
            "bn": "কথাটা জোর দিয়ে বলা দরকার। আয়াতটা একটা নির্দিষ্ট বছরের একটা ঘোষণার অংশ, নির্দিষ্ট কিছু চুক্তির নির্দিষ্ট পক্ষদের নিয়ে। এখানে যাঁদের তাফসীর পড়া হলো, তাঁরা প্রত্যেকে একে বেঁধেছেন হুদায়বিয়া, বকরের গোত্রগুলো, কুরাইশ বা খুযাআর সঙ্গে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। যুদ্ধ, চুক্তি বা অন্য কোনো বিষয়ে আজকের দিনের কোনো বিধানও এই লেখা এখান থেকে টানছে না।"
          },
          {
            "en": "What a reader can carry from it is smaller and closer to home. Even in the middle of a severance, the verse does not let the breach of the many dissolve the pledge to the few who kept theirs. A contract with a colleague you distrust, a promise to a relative whose family has wronged you, a deal with someone from a group that has let you down: keep the terms while they keep theirs, and if it must end, end it openly.",
            "bn": "পাঠক এখান থেকে যা নিতে পারেন, তা ছোট আর নিজের জীবনের কাছের। সম্পর্কচ্ছেদের ঘোষণার মাঝখানেও আয়াত অনেকের চুক্তিভঙ্গের দায়ে সেই অল্প কয়জনের সঙ্গে দেওয়া কথা বাতিল হতে দেয়নি, যারা নিজেদের কথা রেখেছিল। অফিসের যে সহকর্মীকে আপনি বিশ্বাস করেন না, তার সঙ্গে চুক্তি। এমন আত্মীয়কে দেওয়া কথা, যার পরিবার আপনার সঙ্গে অন্যায় করেছে। এমন দলের কারও সঙ্গে লেনদেন, যারা আগে আপনাকে ঠকিয়েছে। ওরা যতদিন শর্ত মানে, আপনিও মানুন। শেষ করতেই হলে খোলাখুলি জানিয়ে শেষ করুন।"
          }
        ]
      }
    ]
  },
  "9:11-12": {
    "sections": [
      {
        "h": {
          "en": "Two Doors, One Crowd",
          "bn": "দুই দরজা, একই লোক"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan, and these two verses come at the end of the declaration that opened the surah. 9:8 asks how a treaty could hold with people who observe no tie of kinship and no covenant if they gain the upper hand, who satisfy you with their mouths while their hearts refuse. 9:9 and 9:10 add that they sold the signs of Allah for a small price and observe nothing toward a believer. Then, with those men still in view, 9:11 offers them brotherhood and 9:12 names what would bring fighting instead.",
            "bn": "সূরা তাওবা মাদানী। সূরার শুরুতে যে ঘোষণা, এ দুটি আয়াত তার শেষ অংশে। ৯:৮ আয়াত প্রশ্ন করে, এমন লোকদের সঙ্গে চুক্তি টিকবে কীভাবে, যারা তোমাদের উপর জয়ী হলে আত্মীয়তার কোনো বন্ধন মানে না, কোনো অঙ্গীকারও মানে না; যারা মুখের কথায় তোমাদের খুশি রাখে, অথচ তাদের অন্তর তা মানে না। ৯:৯ আর ৯:১০ আয়াত যোগ করে, তারা আল্লাহর আয়াত সামান্য দামে বেচে দিয়েছে, আর কোনো মু'মিনের ব্যাপারে কিছুই মানে না। এরপর ওই লোকেরা চোখের সামনে থাকতেই ৯:১১ আয়াত তাদের ভাই হওয়ার প্রস্তাব দেয়, আর ৯:১২ আয়াত জানিয়ে দেয়, কী করলে তার বদলে লড়াই আসবে।"
          },
          {
            "en": "As-Sa'di reads the second of the two as following directly from what preceded: after it was said that the treatied idolaters, if they stay straight on their covenant, are to be met with straightness in fulfilling it, the verse turns to what happens if they break it. So the pair is not a threat followed by an afterthought, nor mercy followed by a correction. They are the two outcomes of one situation, laid side by side, and the same people are standing in front of both.",
            "bn": "সা'দী দ্বিতীয় আয়াতটিকে আগের কথারই সরাসরি ধারাবাহিকতা হিসেবে পড়েন। আগে বলা হয়েছে, চুক্তিবদ্ধ মুশরিকরা অঙ্গীকারে ঠিক থাকলে চুক্তি পালনে তাদের সঙ্গেও ঠিক থাকতে হবে; এরপর আয়াত আসে তারা চুক্তি ভাঙলে কী হবে সে প্রসঙ্গে। তাই এ জোড়া হুমকির পরে জুড়ে দেওয়া বাড়তি কথা নয়, রহমতের পরে দেওয়া সংশোধনও নয়। একই পরিস্থিতির দুটি পরিণাম পাশাপাশি রাখা, আর দুটোর সামনেই দাঁড়িয়ে আছে একই লোকেরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Brothers in Religion",
          "bn": "দীনের ভাই"
        },
        "p": [
          {
            "en": "The condition in 9:11 is the same one 9:5 set, word for word: they repent, they establish the prayer, they give the zakah. What changes is the sentence it earns. There it was let them go on their way; here it is then they are your brothers in religion. Nothing is said about a probation, a lesser status, or a memory of what they had just been doing to the people who are now their brothers. The word is ikhwan, and it is put in the religion rather than in blood.",
            "bn": "৯:১১ আয়াতের শর্ত হুবহু সেটাই, যা ৯:৫ আয়াতে ছিল: তারা তওবা করে, নামাজ কায়েম করে, যাকাত দেয়। বদলায় কেবল শর্ত পূরণের ফল। ওখানে ছিল, তাদের পথ ছেড়ে দাও; এখানে, তবে তারা তোমাদের দীনী ভাই। পরীক্ষার কোনো মেয়াদ নেই, নিচু মর্যাদা নেই; যারা এখন তাদের ভাই, এই সেদিনও তাদের সঙ্গে তারা কী করছিল, সেটা মনে রাখার কথাও নেই। শব্দটি ইখওয়ান, আর এ ভ্রাতৃত্ব রক্তের নয়, দীনের।"
          },
          {
            "en": "The verse then closes on a clause about the reader rather than about them: and We detail the verses for a people who know. The detailing is the thing being offered, and the audience is named by a verb. It suggests that the distinctions this passage draws, between a treaty kept and a treaty broken, between what a man was and what he now does, are only usable by someone willing to learn them in detail rather than in outline.",
            "bn": "এরপর আয়াত শেষ হয় এমন একটি কথায়, যা তাদের নিয়ে নয়, পাঠককে নিয়ে: আর আমি আয়াতগুলো বিশদভাবে বর্ণনা করি সেই লোকদের জন্য, যারা জানে। যা দেওয়া হচ্ছে তা এই বিশদ বর্ণনা, আর শ্রোতাদের চেনানো হচ্ছে একটি ক্রিয়া দিয়ে: যারা জানে। এ থেকে বোঝা যায়, এ অংশ যেসব পার্থক্য টানে, রক্ষা করা চুক্তি আর ভাঙা চুক্তির মধ্যে, একজন মানুষ আগে কী ছিল আর এখন কী করে তার মধ্যে, সেগুলো কাজে লাগাতে পারে কেবল সেই লোক, যে মোটা দাগে নয়, খুঁটিয়ে শিখতে রাজি।"
          }
        ]
      },
      {
        "h": {
          "en": "Untying, and Stabbing",
          "bn": "গিঁট খোলা, আর আঘাত"
        },
        "p": [
          {
            "en": "Both verbs in 9:12 are physical before they are moral. Nakathu is the undoing of something that had been tied, the same root 16:92 uses for the woman who unpicks her yarn into ankathan, loose strands, after spinning it strong, so an oath in this vocabulary is a thing spun tight. And ta'anu is to pierce or to stab; at-Tabari renders the clause as meaning they disparaged your religion Islam, so they reviled it and found fault with it, which is what the image becomes when the target is a religion rather than a body.",
            "bn": "৯:১২ আয়াতের দুটি ক্রিয়াই আগে শরীরের কাজ বোঝায়, তারপর নৈতিক অর্থ পায়। নাকাসূ মানে বাঁধা জিনিস খুলে ফেলা; ১৬:৯২ আয়াতও এই মূল থেকে আনকাসান শব্দ এনে সেই নারীর কথা বলে, যে মজবুত করে পাকানো সুতা খুলে আবার আলগা আঁশ করে ফেলে। অর্থাৎ এ ভাষায় শপথ এমন জিনিস, যা শক্ত করে পাকানো। আর তাআনূ মানে বিদ্ধ করা বা খোঁচা মারা। তাবারী কথাটির অর্থ করেন: তারা তোমাদের দীন ইসলামকে হেয় করেছে, গালি দিয়েছে আর তার দোষ খুঁজেছে। লক্ষ্য যখন দেহ নয়, দীন, তখন ছবিটা এ রূপই নেয়।"
          },
          {
            "en": "Then a'immat al-kufr, the leaders of disbelief, where the word for leaders is the plural of imam, the one walked behind. At-Tabari glosses the following clause simply: the chiefs of disbelief have no covenant. As-Sa'di reads the same words as a verdict on their reliability rather than on their theology, that they have no pacts they keep to, but remain treacherous and breaking, not to be trusted. The purpose clause at the end is the one to hold: so that they may cease.",
            "bn": "এরপর আসে আইম্মাতুল কুফর, কুফরের নেতারা। নেতা অর্থের শব্দটি ইমামের বহুবচন, আর ইমাম মানে যার পেছনে মানুষ চলে। তাবারী পরের কথাটির ব্যাখ্যা দেন সোজা ভাষায়: কুফরের সর্দারদের কোনো অঙ্গীকার নেই। সা'দী একই শব্দগুলোকে তাদের আকীদার উপর রায় হিসেবে পড়েন না, পড়েন তাদের বিশ্বস্ততার উপর রায় হিসেবে: তাদের এমন কোনো চুক্তি নেই যা তারা রক্ষা করে; বরং তারা সব সময় খিয়ানত করে, চুক্তি ভাঙে, তাদের বিশ্বাস করা যায় না। শেষে উদ্দেশ্য বোঝানো কথাটাই মনে রাখার মতো: যাতে তারা থেমে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Leaders",
          "bn": "নেতাদেরই কেন"
        },
        "p": [
          {
            "en": "As-Sa'di explains why the verse names the leaders and not the crowd, and gives three reasons: because of the enormity of their offence, because the others follow them, and to show that whoever attacks the religion and sets himself up to refute it is of the leaders of disbelief. The third reason is a definition rather than a headcount, and it moves the category from rank to activity. Ibn Kathir draws the same line from the verse, that one who curses the Messenger ﷺ or attacks the religion by way of criticism is meant by it.",
            "bn": "আয়াত সাধারণ লোকদের নয়, নেতাদের নাম কেন নেয়, সা'দী তার তিনটি কারণ বলেন: তাদের অপরাধ অনেক বড়; বাকিরা তাদেরই অনুসরণ করে; আর এটা বোঝাতে যে, যে-ই দীনের উপর আঘাত করে আর তা খণ্ডন করতে উঠেপড়ে লাগে, সে-ই কুফরের নেতাদের একজন। তৃতীয় কারণটি মাথা গোনা নয়, একটি সংজ্ঞা; এতে শ্রেণিটি আর পদ দিয়ে ঠিক হয় না, ঠিক হয় কাজ দিয়ে। ইবনু কাসীরও আয়াত থেকে একই সিদ্ধান্ত টানেন: যে রাসূলকে ﷺ গালি দেয়, বা সমালোচনার নামে দীনের উপর আঘাত করে, সে এ আয়াতের আওতায় পড়ে।"
          },
          {
            "en": "As-Sa'di also widens the offence itself: all kinds of attack directed at the religion or at the Quran enter into this. But he keeps the aim where the verse puts it. His gloss on the last words is that they may cease from attacking your religion, and then he adds the possibility the verse does not state and he does not withhold: and perhaps they may even enter it. The end being sought is a mouth closed or a heart changed, not a population reduced.",
            "bn": "সা'দী অপরাধের পরিধিও বাড়িয়ে দেন: দীন বা কুরআনের উপর যে কোনো ধরনের আঘাতই এর মধ্যে পড়ে। তবে লক্ষ্যটা তিনি সেখানেই রাখেন, যেখানে আয়াত রেখেছে। শেষ শব্দগুলোর ব্যাখ্যায় তিনি বলেন: যাতে তারা তোমাদের দীনের উপর আঘাত করা থেকে থেমে যায়। তারপর এমন একটি সম্ভাবনা যোগ করেন, যা আয়াতে বলা নেই, কিন্তু তিনি তা চেপেও যাননি: হয়তো তারা এ দীনে ঢুকেও পড়বে। চাওয়া হচ্ছে একটি মুখ বন্ধ হোক বা একটি অন্তর বদলে যাক, মানুষের সংখ্যা কমে যাক তা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who These Leaders Were",
          "bn": "এ নেতারা কারা ছিল"
        },
        "p": [
          {
            "en": "On the identity of the leaders the commentators differ, and the difference is preserved rather than settled. At-Tabari reports that some said they are Abu Jahl ibn Hisham, Utbah ibn Rabi'ah, Abu Sufyan ibn Harb and their like; Ibn Kathir carries a similar list from Qatadah and others, adding Shaybah and Umayyah ibn Khalaf. Ibn Abbas (RA) is reported as reading them as the people of the covenant among the idolaters, whom He named the leaders of disbelief.",
            "bn": "নেতারা কারা, এ নিয়ে মুফাসসিরদের মতভেদ আছে; এখানে মতভেদটি মীমাংসা না করে যেমন আছে তেমনই রাখা হলো। তাবারী জানান, কেউ কেউ বলেছেন তারা আবূ জাহল ইবনু হিশাম, উতবা ইবনু রাবীআ, আবূ সুফিয়ান ইবনু হারব আর তাদের মতো লোকেরা। ইবনু কাসীর কাতাদা ও অন্যদের থেকে প্রায় একই তালিকা এনেছেন, সঙ্গে যোগ করেছেন শাইবা আর উমাইয়া ইবনু খালাফের নাম। ইবনু আব্বাস (রাঃ) থেকে বর্ণিত, তিনি এদের মনে করতেন মুশরিকদের মধ্যে চুক্তিবদ্ধ লোক, আল্লাহ যাদের নাম দিয়েছেন কুফরের নেতা।"
          },
          {
            "en": "Two remarks from Companions are the reason this section exists. At-Tabari records that Hudhayfah (RA) used to say of this verse that its people had not yet come. Ibn Kathir carries, through al-A'mash from Zayd ibn Wahb from Hudhayfah (RA), the statement that the people of this verse were never fought again, and reports the like from Ali ibn Abi Talib (RA). The two reports are not worded the same and are not merged here. Ibn Kathir then gives his own ruling, that the verse is general even though the occasion of its revelation was specific.",
            "bn": "এ অংশটি লেখার কারণ সাহাবীদের দুটি উক্তি। তাবারী উল্লেখ করেছেন, হুযাইফা (রাঃ) এ আয়াত সম্পর্কে বলতেন, এর লোকেরা এখনো আসেনি। ইবনু কাসীর আ'মাশের সূত্রে, যায়দ ইবনু ওয়াহব থেকে, হুযাইফা (রাঃ) থেকে বর্ণনা করেন যে এ আয়াতের লোকদের সঙ্গে এরপর আর কখনো লড়াই হয়নি; একই ধরনের কথা তিনি আলী ইবনু আবী তালিব (রাঃ) থেকেও জানান। দুটি বর্ণনার শব্দ এক নয়, তাই এখানে সেগুলো মিলিয়ে এক করা হয়নি। এরপর ইবনু কাসীর নিজের মত দেন: আয়াতটি নাজিল হওয়ার উপলক্ষ নির্দিষ্ট হলেও এর হুকুম ব্যাপক।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Ruling Belongs",
          "bn": "বিধানটা কার হাতে"
        },
        "p": [
          {
            "en": "This is a verse of war, and everything the surah has already said about that applies. The command is addressed to a community that had made the treaties in question, published a notice, and excepted by name at 9:4 those who had kept faith; 9:7 had just told them to be upright toward whoever was upright toward them. A ruling of this kind is for those who carry that responsibility, and this article makes no application of it to any present situation, group or person, and none to any individual's judgement about anyone.",
            "bn": "এটি যুদ্ধের আয়াত, আর এ বিষয়ে সূরাটি আগে যা বলেছে, তার সবই এখানে প্রযোজ্য। হুকুমটি দেওয়া হয়েছে এমন এক সমাজকে, যারা সংশ্লিষ্ট চুক্তিগুলো করেছিল, প্রকাশ্যে নোটিশ দিয়েছিল, আর ৯:৪ আয়াতে যারা কথা রেখেছিল তাদের নাম ধরে আলাদা করে রেখেছিল; আর ৯:৭ আয়াত এইমাত্র তাদের বলেছে, যারা তোমাদের সঙ্গে ঠিক থাকে, তোমরাও তাদের সঙ্গে ঠিক থাক। এ ধরনের বিধান তাঁদের জন্য, যাঁদের কাঁধে সেই দায়িত্ব। এ লেখা এটিকে আজকের কোনো পরিস্থিতি, দল বা ব্যক্তির উপর প্রয়োগ করছে না; কারও সম্পর্কে কোনো ব্যক্তির নিজস্ব বিচারের ক্ষেত্রেও নয়।"
          },
          {
            "en": "What the passage does put in a reader's hands is the shape of its own reasoning. Both doors are opened by conduct: three acts open the first, two acts open the second, and neither is opened by ancestry or by name. The aim of the harder door is stated in the verse itself, that they may cease. And the softer door is opened all the way, to brotherhood, with no waiting period attached to men who had been described a verse earlier as keeping no covenant toward a believer at all.",
            "bn": "পাঠকের হাতে অংশটি যা তুলে দেয়, তা হলো তার নিজের যুক্তির ধরন। দুটি দরজাই খোলে আচরণে: প্রথমটি খোলে তিনটি কাজে, দ্বিতীয়টি দুটি কাজে; বংশ বা নাম দিয়ে কোনোটিই খোলে না। কঠিন দরজার লক্ষ্য আয়াত নিজেই বলে দেয়: যাতে তারা থেমে যায়। আর সহজ দরজাটি খোলে পুরোপুরি, ভাই হওয়া পর্যন্ত, কোনো অপেক্ষার মেয়াদ ছাড়াই; অথচ ঠিক এক আয়াত আগে এদেরই বলা হয়েছিল এমন লোক, যারা কোনো মু'মিনের ব্যাপারে কোনো অঙ্গীকারই মানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses Either Side",
          "bn": "দুপাশের আয়াত"
        },
        "p": [
          {
            "en": "9:5 sets the identical three conditions and answers them with release rather than brotherhood, so the pair shows the same door opening wider as the surah goes on. 9:7 supplies the rule these two verses hang from, be upright toward them as long as they are upright toward you. 9:8 and 9:10 give the description that makes 9:11's offer startling, men who observe no tie and no covenant toward a believer.",
            "bn": "৯:৫ আয়াত হুবহু এই তিনটি শর্তই রাখে, তবে তার ফল দেয় ছেড়ে দেওয়া, ভাই বানানো নয়। তাই দুটি আয়াত মিলিয়ে দেখলে বোঝা যায়, সূরা যত এগোয়, একই দরজা তত বেশি খুলে যায়। এ দুটি আয়াত যে নিয়মের উপর দাঁড়িয়ে, তা দেয় ৯:৭ আয়াত: তারা যতক্ষণ তোমাদের সঙ্গে ঠিক থাকে, তোমরাও তাদের সঙ্গে ঠিক থাক। আর ৯:৮ ও ৯:১০ আয়াত যে বর্ণনা দেয়, তাতেই ৯:১১ আয়াতের প্রস্তাবটি চমকে দেয়: এরা এমন লোক, যারা কোনো মু'মিনের ব্যাপারে আত্মীয়তার বন্ধনও মানে না, অঙ্গীকারও মানে না।"
          },
          {
            "en": "16:91-92 is the passage behind the image of the untied oath, and 8:58 is where the surah before this one required that a pact be thrown back openly rather than quietly broken. 9:13 continues our second verse by asking whether they would not fight a people who broke their oaths and had begun the attack first. And 60:7 is the verse that keeps the whole subject from hardening: perhaps Allah will put affection between you and those to whom you have been enemies among them.",
            "bn": "খুলে ফেলা শপথের ছবিটির পেছনে আছে ১৬:৯১-৯২ আয়াত; আর ৮:৫৮ আয়াতে আগের সূরা হুকুম দিয়েছিল, চুক্তি গোপনে ভাঙা যাবে না, প্রকাশ্যে ফিরিয়ে দিতে হবে। ৯:১৩ আয়াত আমাদের দ্বিতীয় আয়াতের কথাই এগিয়ে নিয়ে প্রশ্ন করে: তোমরা কি এমন লোকদের সঙ্গে লড়বে না, যারা নিজেদের শপথ ভেঙেছে আর প্রথমে আক্রমণ শুরু করেছে? আর পুরো বিষয়টাকে কঠিন হয়ে জমে যেতে দেয় না ৬০:৭ আয়াত: আশা করা যায়, আল্লাহ তোমাদের মধ্যে আর তাদের মধ্যে যাদের সঙ্গে তোমাদের শত্রুতা, বন্ধুত্ব সৃষ্টি করে দেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer for the Other Side",
          "bn": "অপর পক্ষের জন্য দোয়া"
        },
        "p": [
          {
            "en": "Neither verse is a supplication, but the passage leaves an opening for one, and as-Sa'di is the one who walks through it when he adds that perhaps they may even enter the religion. The Quran's own word of hope for that outcome is 60:7, which does not hold out an enemy's defeat but that Allah may put affection between the two sides, and which closes on the same two names our previous verse closed on, Forgiving and Merciful.",
            "bn": "দুটি আয়াতের কোনোটিই দোয়া নয়, তবে অংশটি দোয়ার জন্য একটি পথ খোলা রাখে, আর সে পথে পা রাখেন সা'দী, যখন তিনি যোগ করেন: হয়তো তারা দীনে ঢুকেও পড়বে। এমন পরিণামের আশা কুরআন নিজেই জাগায় ৬০:৭ আয়াতে। সেখানে শত্রুর পরাজয়ের কথা নেই, আছে এই আশা যে আল্লাহ দুই পক্ষের মধ্যে বন্ধুত্ব তৈরি করে দিতে পারেন। আর আয়াতটি শেষও হয় সেই দুটি নামে, যা দিয়ে আমাদের আগের আয়াত শেষ হয়েছিল: ক্ষমাশীল, দয়ালু।"
          },
          {
            "en": "A sentence in these verses' own vocabulary can be added and claimed as no more than that: O Allah, make those who attack this religion cease, and if You will, make them brothers in it instead. That is assembled from 9:12's closing purpose and 9:11's own word for what repentance makes of a former enemy. It is not a Sunnah du'a. The wording of 60:7 is the safer of the two and asks for the larger thing.",
            "bn": "এ আয়াতগুলোর নিজের শব্দে একটি বাক্য যোগ করা যায়, তবে এর বেশি কিছু দাবি না করে: হে আল্লাহ, যারা এ দীনের উপর আঘাত করে তাদের থামিয়ে দিন, আর আপনি চাইলে তার বদলে তাদের এ দীনের ভাই বানিয়ে দিন। বাক্যটি সাজানো হয়েছে ৯:১২ আয়াতের শেষের উদ্দেশ্য আর ৯:১১ আয়াতের নিজের সেই শব্দ থেকে, তওবার পর আগের শত্রু যা হয়ে যায়: ভাই। এটি সুন্নাহর দোয়া নয়। দুটোর মধ্যে ৬০:৭ আয়াতের ভাষাই বেশি নিরাপদ, আর সেটি চায়ও বড় জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Doors",
          "bn": "নিজের দরজা নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "The first verse makes former enemies brothers with no waiting period named: do I let people cross that quickly, or do I keep them on probation long after they have changed? Both doors turn on conduct, so where have I been sorting people by what they are rather than by what they are doing now? And the stated aim of the harder verse is that they cease, not that they be finished: when I am in a conflict, what am I actually aiming at?",
            "bn": "প্রথম আয়াত আগের শত্রুদের ভাই বানিয়ে দেয়, কোনো অপেক্ষার মেয়াদ বলে না: আমি কি মানুষকে এত তাড়াতাড়ি আপন করে নিই, নাকি তারা বদলে যাওয়ার অনেক পরেও তাদের পরীক্ষায় ঝুলিয়ে রাখি? দুটি দরজাই খোলে আচরণে; তাহলে কোথায় আমি মানুষকে ভাগ করছি তারা কে সেটা দেখে, এখন তারা কী করছে সেটা দেখে নয়? আর কঠিন আয়াতটির ঘোষিত লক্ষ্য হলো তারা থেমে যাক, শেষ হয়ে যাক তা নয়: কোনো বিরোধে জড়ালে আমি আসলে কী চাই?"
          },
          {
            "en": "Two more. Oaths meant nothing to the men described here, so what have I promised recently and then treated as meaning nothing? And the verses are said to be detailed for a people who know: what have I refused to learn properly, because a rough version of it is more useful to the argument I want to win?",
            "bn": "আরও দুটি। এখানে যাদের কথা, তাদের কাছে শপথের কোনো দাম ছিল না; তাহলে সম্প্রতি আমি কোন কথা দিয়েছি, আর পরে সেটাকে মূল্যহীন ধরে নিয়েছি? আর আল্লাহ বলছেন, তিনি আয়াতগুলো বিশদভাবে বর্ণনা করেন তাদের জন্য, যারা জানে: কোন বিষয়টা আমি ঠিকমতো শিখতে চাইনি, কারণ যে তর্কে আমি জিততে চাই, তাতে ভাসাভাসা ধারণাটাই বেশি কাজে আসে?"
          }
        ]
      }
    ]
  },
  "9:14": {
    "sections": [
      {
        "h": {
          "en": "An Answer to Three Questions",
          "bn": "তিন প্রশ্নের পরের জবাব"
        },
        "p": [
          {
            "en": "The verse before this one ends in questions. 9:13 asks whether the believers would not fight a people who broke their oaths, who determined to expel the Messenger, and who began against them the first time. Then it asks, do you fear them? and answers that Allah has more right to be feared, if you are believers. 9:14 opens with no connecting word at all. Qatiluhum, fight them: one imperative, and its pronoun points straight back at the people 9:13 has just described by three deeds.",
            "bn": "আগের আয়াতটি শেষ হয়েছে কয়েকটি প্রশ্নে। ৯:১৩ জানতে চায়, যারা শপথ ভেঙেছে, রসূলকে বের করে দেওয়ার সংকল্প করেছে আর প্রথমবার তোমাদের বিরুদ্ধে তারাই শুরু করেছে, তাদের বিরুদ্ধে কি তোমরা লড়বে না? তারপর প্রশ্ন: তোমরা কি তাদের ভয় পাও? জবাবও সেখানেই আছে: তোমরা মুমিন হলে ভয় পাওয়ার বেশি হকদার আল্লাহ। ৯:১৪ শুরু হয় কোনো সংযোজক শব্দ ছাড়াই। কাতিলূহুম, তাদের বিরুদ্ধে লড়াই করো। একটিমাত্র আদেশ, আর তার সর্বনামটি সোজা ফিরে যায় সেই লোকদের দিকে, ৯:১৩ যাদের পরিচয় দিয়েছে তিনটি কাজ দিয়ে।"
          },
          {
            "en": "Ibn Kathir introduces the verse as a resolve laid upon the believers and an explanation of Allah's wisdom in what He legislated for them, while He was able to destroy the enemies by a command from Himself. At-Tabari names the addressees and the targets together: fight, O you who believe in Allah and His Messenger, these idolaters who broke their oaths, undid the covenants between you and them, and drove the Messenger of Allah ﷺ out from among them. As-Sa'di calls the whole passage a spur and a rousing of the believers.",
            "bn": "ইবন কাসীর আয়াতটির পরিচয় দেন এভাবে: এটি মুমিনদের উপর আরোপিত এক দৃঢ় নির্দেশ, আর তাদের জন্য যে বিধান দেওয়া হয়েছে তাতে আল্লাহর হিকমতের ব্যাখ্যা। অথচ নিজের এক আদেশেই শত্রুদের ধ্বংস করে দেওয়ার ক্ষমতা তাঁর ছিল। কাদের বলা হচ্ছে আর কাদের বিরুদ্ধে, তাবারী তা একসঙ্গেই বলে দেন। হে আল্লাহ ও তাঁর রসূলের প্রতি ঈমান আনা লোকেরা, লড়াই করো এই মুশরিকদের বিরুদ্ধে, যারা শপথ ভেঙেছে, তোমাদের সঙ্গে করা চুক্তি ছিন্ন করেছে আর আল্লাহর রসূল ﷺ-কে নিজেদের মাঝ থেকে বের করে দিয়েছে। সা'দী পুরো অংশটিকে বলেন মুমিনদের প্রতি উৎসাহ আর তাদের জাগিয়ে তোলার আহ্বান।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Results, One Agent",
          "bn": "পাঁচ ফল, একজন কর্তা"
        },
        "p": [
          {
            "en": "Al-Qurtubi parses the sentence. Qatiluhum is a command and yu'adhdhibhum is its answer, in the jussive with the sense of a condition, so the meaning runs: if you fight them, Allah will punish them by your hands, disgrace them, give you victory over them and heal the breasts of a believing people. All of it, he adds, is joined by coordination. The next verse carries the chain one step further with wa-yudhhib, and He will remove. That makes five results, and in every one of them the subject of the verb is Allah.",
            "bn": "কুরতুবী বাক্যটির ব্যাকরণ খুলে দেখান। কাতিলূহুম হলো আদেশ, আর ইউআযযিবহুম তার জবাব। ক্রিয়াটি জযমযুক্ত, অর্থে শর্ত আর তার ফল। মানে দাঁড়ায়: যদি তোমরা তাদের বিরুদ্ধে লড়াই করো, আল্লাহ তোমাদের হাতে তাদের শাস্তি দেবেন, তাদের লাঞ্ছিত করবেন, তাদের বিরুদ্ধে তোমাদের সাহায্য করবেন আর মুমিন সম্প্রদায়ের বুক শীতল করবেন। তিনি যোগ করেন, এর সবই একটির সঙ্গে আরেকটি জোড়া। পরের আয়াত ওয়া ইউযহিব, আর তিনি দূর করবেন, দিয়ে শিকলটা আরও এক ধাপ টেনে নেয়। ফল দাঁড়াল পাঁচটি, আর প্রতিটি ক্রিয়ার কর্তা আল্লাহ।"
          },
          {
            "en": "At-Tabari glosses each result in turn. Yu'adhdhibhum: Allah will kill them by your hands. Yukhzihim: He will humble them by captivity and subjugation. Yansurkum: He will give you triumph and the upper hand over them. Al-Baghawi repeats the first two glosses almost word for word. The Muyassar renders the disgrace as humiliation by defeat, and slips in a phrase of its own, that He will raise His word. As-Sa'di stops at the promise of victory and calls it a promise and glad tidings from Allah which He fulfilled.",
            "bn": "তাবারী একে একে প্রতিটি ফলের ব্যাখ্যা দেন। ইউআযযিবহুম: আল্লাহ তোমাদের হাতে তাদের হত্যা করবেন। ইউখযিহিম: বন্দিত্ব আর পরাভবের মাধ্যমে তাদের অপদস্থ করবেন। ইয়ানসুরকুম: তাদের উপর তোমাদের জয় আর প্রাধান্য দেবেন। বাগাভী প্রথম দুটি ব্যাখ্যা প্রায় হুবহু একই কথায় বলেন। মুয়াসসার লাঞ্ছনার অর্থ করে পরাজয়ের অপমান, আর নিজের দিক থেকে একটি কথা জুড়ে দেয়: তিনি তাঁর বাণীকে সমুন্নত করবেন। সা'দী থামেন বিজয়ের প্রতিশ্রুতিতে। তাঁর ভাষায় এটি আল্লাহর ওয়াদা আর সুসংবাদ, যা তিনি পূরণ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hands, Not the Sky",
          "bn": "আসমান থেকে নয়, হাত দিয়ে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an dwells on bi-aydikum, by your hands. The enemies, it says, had already become deserving of divine punishment because of their evil deeds, but this punishment would not come down on them from the heavens or rise up from beneath the earth; it would come at the believers' hands. Ibn Kathir's framing makes the same point from the other side: Allah was able to destroy them by a command from Himself, and the verse explains why He chose instead to work through people.",
            "bn": "মাআরিফুল কুরআন থামে বিআইদীকুম শব্দে, তোমাদের হাতে। তাদের মন্দ কাজের কারণে শত্রুরা আগেই আল্লাহর শাস্তির উপযুক্ত হয়ে গিয়েছিল। কিন্তু সেই শাস্তি আসমান থেকে নামবে না, মাটির নিচ থেকেও উঠবে না, আসবে মুমিনদের হাত দিয়ে। ইবন কাসীরের ভূমিকাও একই কথা বলে, তবে অন্য দিক থেকে। আল্লাহ চাইলে নিজের এক আদেশেই তাদের ধ্বংস করতে পারতেন। আয়াতটি ব্যাখ্যা করে, তবু কেন তিনি কাজটা করালেন মানুষের হাত দিয়ে।"
          },
          {
            "en": "The grammar holds that line firmly. The one who punishes, disgraces, helps and heals is Allah; the believers fight, and what follows is His. Even the victory is put as something He does for them, yansurkum, He will help you, not something they seize. A reader who keeps the subject of each verb in view will not mistake the hands for the source. They were the means of one judgment, on one people, at one moment of the Prophet's ﷺ mission, and the verse fixes that moment with the pronoun it opens on.",
            "bn": "ব্যাকরণ এই সীমারেখা শক্ত করে ধরে রাখে। শাস্তি দেন, লাঞ্ছিত করেন, সাহায্য করেন আর বুক শীতল করেন আল্লাহ। মুমিনরা লড়াই করে, এরপর যা ঘটে তা তাঁর কাজ। বিজয়টাও বলা হয়েছে তাঁর দান হিসেবে: ইয়ানসুরকুম, তিনি তোমাদের সাহায্য করবেন। এমন নয় যে তারা নিজেরা ছিনিয়ে নেবে। প্রতিটি ক্রিয়ার কর্তার দিকে চোখ রাখলে পাঠক হাতকে উৎস বলে ভুল করবেন না। নবী ﷺ-এর মিশনের এক নির্দিষ্ট মুহূর্তে, এক নির্দিষ্ট সম্প্রদায়ের উপর, একটি ফয়সালার মাধ্যম ছিল সেই হাত। আয়াতের শুরুর সর্বনামটিই সেই মুহূর্তকে বেঁধে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Khuza'a and a Broken Peace",
          "bn": "খুযাআ আর ভাঙা সন্ধি"
        },
        "p": [
          {
            "en": "Who are the believing people whose breasts are healed? At-Tabari's own gloss is broad: a people who believe in Allah and His Messenger, healed by the killing and subduing of these idolaters. Then he records that it was said Allah meant the breasts of Khuza'a, allies of the Messenger of Allah ﷺ, because Quraysh broke the covenant between themselves and the Messenger ﷺ by helping Bakr against them. He gives this through several chains from Mujahid, and from as-Suddi in the words: Khuza'a, He heals their breasts from Banu Bakr.",
            "bn": "কোন মুমিন সম্প্রদায়ের বুক শীতল হবে? তাবারীর নিজের ব্যাখ্যা বিস্তৃত: যারা আল্লাহ ও তাঁর রসূলের প্রতি ঈমান এনেছে, এই মুশরিকদের হত্যা ও পরাভূত করার মাধ্যমে তাদের বুক সুস্থ হবে। এরপর তিনি উল্লেখ করেন, বলা হয়েছে আল্লাহ এখানে খুযাআর বুক বুঝিয়েছেন। তারা ছিল আল্লাহর রসূল ﷺ-এর মিত্র। কারণ কুরাইশ বকরকে তাদের বিরুদ্ধে সাহায্য করে রসূল ﷺ-এর সঙ্গে নিজেদের চুক্তি ভেঙেছিল। এই মত তিনি মুজাহিদ থেকে কয়েকটি সনদে আনেন। সুদ্দী থেকে আনেন এই কথায়: খুযাআ, বনু বকরের ব্যাপারে তিনি তাদের বুক শীতল করবেন।"
          },
          {
            "en": "Ibn Kathir names Mujahid, 'Ikrima and as-Suddi for this reading; al-Baghawi names Mujahid and as-Suddi. Al-Qurtubi tells the incident, without a chain. A man of Banu Bakr recited verses satirising the Messenger ﷺ; a man of Khuza'a threatened to break his mouth if he repeated them, he repeated them, and the threat was carried out. Fighting broke out, Quraysh helped Bakr, and a number of Khuza'a were killed. 'Amr ibn Salim al-Khuza'i came with a group and told the Prophet ﷺ, who ordered preparations to march on Makkah, and the conquest followed.",
            "bn": "ইবন কাসীর এই মতের পক্ষে মুজাহিদ, ইকরিমা ও সুদ্দীর নাম নেন। বাগাভী নেন মুজাহিদ ও সুদ্দীর নাম। কুরতুবী ঘটনাটি বর্ণনা করেন, তবে কোনো সনদ ছাড়া। বনু বকরের এক লোক আল্লাহর রসূল ﷺ-কে নিয়ে ব্যঙ্গ কবিতা আবৃত্তি করল। খুযাআর একজন বলল, আবার বললে তোমার মুখ ভেঙে দেব। সে আবার বলল, আর তার মুখ ভেঙে দেওয়া হলো। লড়াই বেধে গেল, কুরাইশ বকরকে সাহায্য করল, আর খুযাআর বেশ কিছু লোক নিহত হলো। আমর ইবন সালিম আল-খুযাঈ একদল লোক নিয়ে নবী ﷺ-এর কাছে এসে খবর দিলেন। তিনি মক্কা অভিমুখে যাত্রার প্রস্তুতির নির্দেশ দিলেন, আর তার পরেই এল মক্কা বিজয়।"
          },
          {
            "en": "The two readings are not set against each other. Ibn Kathir says the verse covers all the believers, even though Mujahid, 'Ikrima and as-Suddi said it refers to Khuza'a. A related difference touches 9:13. Ibn Kathir reads its they began against you the first time as Badr, where the idolaters marched to protect their caravan and pressed on to fight after it had escaped. He then reports that it was also said these verses refer to the breach of the peace by aiding Banu Bakr against Khuza'a, which is why the Messenger ﷺ marched on Makkah in the year of the conquest.",
            "bn": "দুটি মত একটি আরেকটির বিরোধী নয়। ইবন কাসীর বলেন, আয়াতটি সব মুমিনকেই শামিল করে, যদিও মুজাহিদ, ইকরিমা ও সুদ্দী বলেছেন এর দ্বারা খুযাআ উদ্দেশ্য। এর সঙ্গে জড়িত আরেকটি মতভেদ ৯:১৩ নিয়ে। সেখানে আছে, প্রথমবার তারাই তোমাদের বিরুদ্ধে শুরু করেছে। ইবন কাসীর এর অর্থ করেন বদর। সেখানে মুশরিকরা নিজেদের কাফেলা রক্ষা করতে বেরিয়েছিল, কাফেলা নিরাপদে বেরিয়ে যাওয়ার পরও লড়াইয়ের দিকে এগিয়ে গিয়েছিল। তারপর তিনি উল্লেখ করেন, এটাও বলা হয়েছে যে এই আয়াতগুলোর প্রসঙ্গ খুযাআর বিরুদ্ধে বনু বকরকে সাহায্য করে সন্ধি ভাঙা। এ কারণেই বিজয়ের বছর আল্লাহর রসূল ﷺ মক্কা অভিমুখে যাত্রা করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Grievance Called a Sickness",
          "bn": "ক্ষোভ, যাকে বলা হলো রোগ"
        },
        "p": [
          {
            "en": "Yashfi is the verb used for curing the sick, and at-Tabari reads it that way: He will cure the illness in the breasts of a believing people. He also names the illness. It is al-mawjida, the grievance in their hearts against these people for the harm and the hateful things they had been made to suffer at their hands. Al-Baghawi says the same in fewer words, an illness of the hearts from the harm they used to receive. The Muyassar speaks to the reader directly: by their defeat He will heal your breasts, which grief and distress had long afflicted through the plotting of these idolaters.",
            "bn": "ইয়াশফি শব্দটি রোগীর আরোগ্যের ক্রিয়া, আর তাবারী অর্থও করেন সেভাবে: তিনি মুমিন সম্প্রদায়ের বুকের রোগ সারিয়ে দেবেন। রোগটার নামও তিনি বলে দেন: আল-মাওজিদা। এই লোকদের হাতে যে কষ্ট আর অপছন্দনীয় আচরণ তারা সয়েছিল, তার জন্য অন্তরে জমে থাকা ক্ষোভ। বাগাভী একই কথা বলেন আরও অল্প কথায়: তারা যে কষ্ট পেত, তা থেকে অন্তরের রোগ। মুয়াসসার পাঠককে সরাসরি সম্বোধন করে। তাদের পরাজয়ের মাধ্যমে তিনি তোমাদের বুক শীতল করবেন, এই মুশরিকদের চক্রান্তে যে বুকে বহুদিন ধরে দুঃখ আর মনোবেদনা জমে ছিল।"
          },
          {
            "en": "The next verse names the same thing from inside: wa-yudhhib ghayza qulubihim, and He will remove the rage of their hearts. Al-Qurtubi takes the phrase as evidence that their rage had grown severe. At-Tabari, on 9:15, ties it to the same people again: He will take away the anguish in the hearts of these believers from Khuza'a, and their distress, against those idolaters who broke their oaths by helping Bakr against them. In both verses the one who heals and removes is Allah. The wound is acknowledged, and the wounded are not told to tend it by themselves.",
            "bn": "পরের আয়াত একই জিনিসের নাম দেয় ভেতরের দিক থেকে: ওয়া ইউযহিব গাইযা কুলূবিহিম, আর তিনি তাদের অন্তরের ক্ষোভ দূর করবেন। কুরতুবী এ কথাকে প্রমাণ হিসেবে নেন যে তাদের ক্ষোভ তীব্র হয়ে উঠেছিল। ৯:১৫-এর ব্যাখ্যায় তাবারী আবার একই লোকদের সঙ্গে কথাটা জুড়ে দেন। খুযাআর এই মুমিনদের অন্তরে যে মনোবেদনা আর কষ্ট ছিল, তিনি তা দূর করবেন। সে কষ্ট ছিল সেই মুশরিকদের বিরুদ্ধে, যারা বকরকে তাদের বিরুদ্ধে সাহায্য করে শপথ ভেঙেছিল। দুই আয়াতেই সারিয়ে তোলেন আর দূর করেন আল্লাহ। ক্ষতটাকে স্বীকার করা হয়েছে, কিন্তু আহতকে বলা হয়নি একা একা তার শুশ্রূষা করতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Ending Changes",
          "bn": "যেখানে ক্রিয়ার রূপ বদলায়"
        },
        "p": [
          {
            "en": "Then the endings change. The verbs that answer the command are jussive, and at wa-yatubu Allahu 'ala man yasha', and Allah turns to whom He wills, the verb is indicative. At-Tabari explains why. This is a fresh statement and so it is raised, while the letters before it were made jussive as consequences, because fighting does not bring about repentance from Allah; it brings about punishment, disgrace, the healing of the believers' breasts and the removal of their rage. Al-Qurtubi gives the same reason and adds that repentance can be found without any fighting, for whomever Allah wills, in every state.",
            "bn": "এরপর ক্রিয়ার রূপ বদলে যায়। আদেশের জবাবে যে ক্রিয়াগুলো এসেছে, সবগুলো জযমযুক্ত। কিন্তু ওয়া ইয়াতূবুল্লাহু আলা মান ইয়াশা, আর আল্লাহ যাকে চান তার তওবা কবুল করেন, এখানে ক্রিয়াটি রফাযুক্ত। কেন, তাবারী তা বুঝিয়ে দেন। এটি নতুন করে শুরু হওয়া এক বিবৃতি, তাই রফা পেয়েছে। আগের ক্রিয়াগুলো ফল হিসেবে জযম পেয়েছে। কারণ লড়াই আল্লাহর পক্ষ থেকে তওবা কবুলকে অনিবার্য করে না। লড়াই অনিবার্য করে শাস্তি, লাঞ্ছনা, মুমিনদের বুকের আরোগ্য আর তাদের ক্ষোভ দূর হওয়া। কুরতুবীও একই কারণ দেন। সঙ্গে যোগ করেন, আল্লাহ যার তওবা কবুল করতে চান, কোনো লড়াই ছাড়াই যেকোনো অবস্থায় তা ঘটতে পারে।"
          },
          {
            "en": "At-Tabari's meaning for the clause is that Allah favours whom He wills of His disbelieving servants and brings them to repentance by His enabling. Al-Qurtubi names some to whom Allah turned: Abu Sufyan, 'Ikrima ibn Abi Jahl and Sulaym ibn Abi 'Amr, who accepted Islam. He also reports a reading with the verb in the subjunctive, from Ibn Abi Ishaq and others, under which the repentance joins the chain of results, and he judges the indicative the better reading. The Muyassar ends on whoever repents of these stubborn opponents: Allah knows the truth of the penitent's repentance.",
            "bn": "তাবারীর মতে বাক্যটির অর্থ: আল্লাহ তাঁর কাফির বান্দাদের মধ্যে যাকে চান অনুগ্রহ করেন, নিজের তাওফীক দিয়ে তাকে তওবার দিকে নিয়ে আসেন। কুরতুবী এমন কয়েকজনের নাম বলেন যাদের তওবা আল্লাহ কবুল করেছিলেন: আবু সুফিয়ান, ইকরিমা ইবন আবী জাহল আর সুলাইম ইবন আবী আমর। তাঁরা ইসলাম গ্রহণ করেছিলেন। তিনি ইবন আবী ইসহাক ও আরও কয়েকজনের একটি কিরাআতও উল্লেখ করেন, যেখানে ক্রিয়াটি নসবযুক্ত। সে পাঠে তওবাও ফলের শিকলে ঢুকে যায়। তবে তাঁর বিচারে রফার পাঠই উত্তম। মুয়াসসার শেষ করে এই কথায়: এই হঠকারীদের মধ্যে যে তওবা করে, তার তওবা কতটা খাঁটি, আল্লাহ তা জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Bound to Its Own Hour",
          "bn": "নিজের সময়েই বাঁধা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The command in this verse was addressed to the Prophet's ﷺ community about a particular enemy of that time: people who, in 9:13's own words, had broken their oaths, determined to expel the Messenger and begun against the believers first. The commentators read for it tie that first attack to Badr, or the passage to a broken treaty that the Messenger ﷺ answered by marching on Makkah. The verse describes what that conflict was, and licenses nothing against any person or community living now. None of the commentaries read for it attaches a hadith to it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াতের আদেশ ছিল নবী ﷺ-এর উম্মতের প্রতি, সে যুগের এক নির্দিষ্ট শত্রুর ব্যাপারে। ৯:১৩-এর নিজের ভাষায় তারা শপথ ভেঙেছিল, রসূলকে বের করে দেওয়ার সংকল্প করেছিল, আর মুমিনদের বিরুদ্ধে তারাই আগে শুরু করেছিল। এখানে পড়া তাফসীরগুলো সেই প্রথম আক্রমণকে মেলায় বদরের সঙ্গে, অথবা পুরো অংশটিকে এমন এক সন্ধিভঙ্গের সঙ্গে, যার জবাবে আল্লাহর রসূল ﷺ মক্কা অভিমুখে যাত্রা করেছিলেন। আয়াতটি সেই সংঘাতের বর্ণনা দেয়। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "It gives no mandate for violence by any person or group today, and none for anyone to decide that some other people are this verse's people. The passage bounds its own fighting: 9:12 ends with that they may cease, and 9:15 keeps repentance open to the very people being fought. Ma'arif al-Qur'an draws the inward line from 9:12: believers were told not to fight a people merely to release their anger, but to make correction the aim, and when the intention is cleansed for Allah alone, He removes the anger and sorrow Himself.",
            "bn": "আজ কোনো ব্যক্তি বা দলের সহিংসতার পক্ষে এটি কোনো সনদ নয়। অন্য কোনো লোকদের এই আয়াতের লোক বলে সাব্যস্ত করার অধিকারও এটি কাউকে দেয় না। আয়াতগুচ্ছ নিজেই তার লড়াইকে সীমায় বেঁধে দিয়েছে। ৯:১২ শেষ হয়েছে এই কথায়: যাতে তারা নিবৃত্ত হয়। আর ৯:১৫ তওবার দরজা খোলা রেখেছে ঠিক সেই লোকদের জন্যই, যাদের বিরুদ্ধে লড়াই হচ্ছিল। মাআরিফুল কুরআন ৯:১২ থেকে ভেতরের একটি সীমারেখা টানে। মুমিনদের বলা হয়েছিল, শুধু রাগ মেটানোর জন্য কোনো সম্প্রদায়ের বিরুদ্ধে লড়বে না, সংশোধনকেই লক্ষ্য বানাবে। নিয়ত শুধু আল্লাহর জন্য খাঁটি হলে রাগ আর দুঃখ তিনি নিজেই দূর করে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking a Wound to Allah",
          "bn": "ক্ষত নিয়ে আল্লাহর কাছে"
        },
        "p": [
          {
            "en": "What the verse leaves a reader now is its order of agents. A hurt person wants two things, for the wrong to be answered and for the soreness to stop, and is tempted to get both by his own hand. Here the answering and the healing are both Allah's verbs. The reader's part is to stop treating revenge as the cure. A grievance can be brought to Allah in du'a, pursued only through what is lawful and just, and then set down in trust. Ibn Kathir, closing on 9:15, says that not even the weight of an atom of good or evil is neglected with Him.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি রেখে যায় কর্তাদের ক্রম। আহত মানুষ দুটি জিনিস চায়: অন্যায়ের জবাব হোক, আর ব্যথাটা থামুক। দুটোই নিজের হাতে আদায় করে নেওয়ার লোভ জাগে। এখানে জবাব দেওয়া আর সারিয়ে তোলা, দুটোই আল্লাহর ক্রিয়া। পাঠকের কাজ প্রতিশোধকে ওষুধ ভাবা বন্ধ করা। অভিযোগটা দোয়ায় আল্লাহর কাছে তোলা যায়, কেবল বৈধ ও ন্যায়সংগত পথে তার প্রতিকার চাওয়া যায়, তারপর ভরসা করে নামিয়ে রাখা যায়। ৯:১৫-এর আলোচনা শেষ করতে গিয়ে ইবন কাসীর বলেন, অণু পরিমাণ ভালো বা মন্দও তাঁর কাছে উপেক্ষিত হয় না।"
          },
          {
            "en": "And the verse that removes the rage goes on, in the same breath, to say that Allah turns to whom He wills. The person who wronged you stands inside that sentence too. Al-Qurtubi's short list of men who had been the enemy and later accepted Islam is a reminder that the story did not end where anger wanted it to. A request in the verse's own vocabulary can be made, and claimed as no more than that: O Allah, heal my chest, remove the rage of my heart, and turn to whom You will. It is not a Sunnah du'a.",
            "bn": "যে আয়াত ক্ষোভ দূর করার কথা বলে, সেটাই একই নিঃশ্বাসে বলে, আল্লাহ যাকে চান তার তওবা কবুল করেন। আপনার উপর যে জুলুম করেছে, সেও এই বাক্যের ভেতরে আছে। যারা একসময় শত্রু ছিল আর পরে ইসলাম গ্রহণ করেছিল, কুরতুবীর সেই ছোট তালিকা মনে করিয়ে দেয়, রাগ যেখানে গল্পটা শেষ করতে চেয়েছিল, গল্পটা সেখানে শেষ হয়নি। আয়াতের নিজের শব্দ দিয়ে একটি প্রার্থনা করা যায়, তবে এর বেশি কোনো দাবি নেই: হে আল্লাহ, আমার বুক শীতল করো, আমার অন্তরের ক্ষোভ দূর করো, আর যাকে চাও তার তওবা কবুল করো। এটি সুন্নাহর কোনো দোয়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions for a Sore Chest",
          "bn": "ব্যথিত বুকের জন্য প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse names a grievance as an illness: which grievance in me has gone untreated long enough to become one, and what has it done to how I see the person behind it? The healing is Allah's verb, not mine: where have I tried to cure myself by getting even, in words, in silence, or in how I speak of someone when they are absent? And have I ever asked Allah plainly to heal my chest, rather than asking Him only to deal with the other person?",
            "bn": "আয়াতটি ক্ষোভকে রোগ বলেছে। আমার ভেতরের কোন ক্ষোভ এতদিন চিকিৎসাহীন পড়ে আছে যে রোগে পরিণত হয়েছে? যার কারণে সেই ক্ষোভ, তাকে দেখার চোখ সেটা কতটা বদলে দিয়েছে? সারিয়ে তোলা আল্লাহর কাজ, আমার নয়। তাহলে কোথায় আমি নিজেকে সারাতে চেয়েছি শোধ নিয়ে, কথায়, নীরবতায়, কিংবা কারও অনুপস্থিতিতে তার সম্পর্কে যেভাবে কথা বলি তাতে? আর আমি কি কখনো সোজাসুজি আল্লাহর কাছে চেয়েছি যে তিনি আমার বুক শীতল করুন, শুধু অন্য লোকটার একটা ব্যবস্থা করতে বলার বদলে?"
          },
          {
            "en": "Two more. The next clause leaves room for the wrongdoer to be turned to repentance: if that happened to the person I resent, would I be glad, or would part of me feel robbed of something? And when I meet a verse about fighting, do I first ask to whom it was spoken and against whom, as the commentators do, or do I reach for it because it suits a quarrel of my own that it was never about?",
            "bn": "আরও দুটি প্রশ্ন। পরের বাক্যটি জুলুমকারীর তওবার জন্যও জায়গা রেখেছে। যার উপর আমার ক্ষোভ, তার বেলায় যদি তা-ই ঘটে, আমি কি খুশি হব, নাকি মনের এক কোণে মনে হবে কিছু একটা কেড়ে নেওয়া হলো? আর লড়াইয়ের কোনো আয়াতের সামনে এলে আমি কি তাফসীরকারদের মতো আগে জিজ্ঞেস করি, কাদের বলা হয়েছিল আর কাদের বিরুদ্ধে? নাকি আয়াতটা টেনে আনি, কারণ আমার নিজের এমন এক বিবাদে সেটা কাজে লাগে, যে বিবাদ নিয়ে আয়াতটি কখনো নাযিলই হয়নি?"
          }
        ]
      }
    ]
  },
  "9:17": {
    "sections": [
      {
        "h": {
          "en": "Not Fitting for Them",
          "bn": "তাদের সাজে না"
        },
        "p": [
          {
            "en": "The passage has just told the believers, in 9:16, that they will not be left alone until it is made evident who among them strives and takes no confidant besides Allah, His Messenger and the believers. Ma'arif al-Qur'an reads 9:17 and 9:18 together as instructions to cleanse al-Masjid al-Haram and the other mosques of false modes of worship and put right worship in their place. The idolaters of Makkah, it says, counted their own rites as worship and were proud to be the custodians of the House.",
            "bn": "ঠিক আগের আয়াত, ৯:১৬, মু'মিনদের জানিয়ে দিয়েছে: কে জিহাদ করে আর আল্লাহ, তাঁর রসূল ও মু'মিনদের বাদ দিয়ে কাউকে অন্তরঙ্গ বানায় না, তা প্রকাশ না হওয়া পর্যন্ত তাদের এমনি ছেড়ে দেওয়া হবে না। মাআরিফুল কুরআন ৯:১৭ ও ৯:১৮ একসঙ্গে পড়ে। তার মতে এ দুই আয়াতের নির্দেশ হলো মাসজিদুল হারাম আর অন্য মাসজিদগুলোকে ভ্রান্ত ইবাদতের রীতি থেকে পরিষ্কার করা, আর সেখানে সঠিক ইবাদত বসানো। মাআরিফ বলে, মক্কার মুশরিকরা নিজেদের আচার-অনুষ্ঠানকেই ইবাদত ভাবত, আর কা'বার তত্ত্বাবধায়ক হওয়া নিয়ে তাদের গর্ব ছিল।"
          },
          {
            "en": "Ma kana li-l-mushrikin: it is not for the idolaters. At-Tabari, Ibn Kathir and al-Baghawi all gloss it as ma yanbaghi, it is not fitting; as-Sa'di doubles it, neither fitting nor becoming, and the Muyassar says it is not their affair. At-Tabari gives the reason in a single line: mosques are kept up only for the worship of Allah in them, not for disbelief in Him, so whoever disbelieves in Allah, keeping up His mosques is not his business. Al-Qurtubi adds the grammar: an ya'muru is the subject of kana, and shahidin describes their state.",
            "bn": "মা কানা লিল-মুশরিকীন: মুশরিকদের কাজ এটা নয়। তাবারী, ইবন কাসীর ও বাগাভী তিনজনই এর ব্যাখ্যা দেন মা ইয়ামবাগী দিয়ে, অর্থাৎ তাদের সাজে না। সা'দী কথাটা দুবার বলেন: সাজে না, মানায়ও না। মুয়াসসার বলে, এ তাদের কাজের মধ্যে পড়ে না। কারণটা তাবারী এক বাক্যে দেন। মাসজিদ আবাদ করা হয় কেবল তাতে আল্লাহর ইবাদতের জন্য, তাঁকে অস্বীকার করার জন্য নয়। তাই যে আল্লাহকে অস্বীকার করে, তাঁর মাসজিদ আবাদ করা তার কাজ নয়। কুরতুবী ব্যাকরণটাও দেখিয়ে দেন: আন ইয়া'মুরূ হলো কানা-এর কর্তা, আর শাহিদীন তাদের অবস্থার বিবরণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Building, Sitting, or Serving",
          "bn": "গড়া, বসা, নাকি খেদমত"
        },
        "p": [
          {
            "en": "The verb ya'muru is where the commentators part ways, and 9:18 keeps the same verb, so whatever reading is chosen here travels with it. Al-Baghawi reports that a group took it as 'imara in its familiar sense: building mosques and repairing them when they fall into ruin. On that view the unbeliever is kept from such work, so that even if he left a bequest for it, the bequest would not be carried out. Others, he says, took the word to mean entering the mosque and sitting in it.",
            "bn": "ইয়া'মুরূ ক্রিয়াটিতে এসেই তাফসীরকারদের পথ আলাদা হয়ে যায়। ৯:১৮ আয়াতেও একই ক্রিয়া আছে, তাই এখানে যে অর্থ নেওয়া হয়, তা সেখানেও গিয়ে পৌঁছায়। বাগাভী জানান, একদল আলিম 'ইমারাকে নিয়েছেন তার চেনা অর্থে: মাসজিদ নির্মাণ করা, আর ভেঙে পড়লে মেরামত করা। এ মতে কাফিরকে এ কাজ থেকে বিরত রাখা হবে। এমনকি সে এর জন্য ওসিয়ত করে গেলেও সে ওসিয়ত কার্যকর করা হবে না। বাগাভী আরও বলেন, কেউ কেউ শব্দটির অর্থ ধরেছেন মাসজিদে প্রবেশ করা ও সেখানে বসা।"
          },
          {
            "en": "Al-Hasan, in al-Baghawi's report, put it as a matter of standing: it is not for the idolaters to be left alone and so become the people of al-Masjid al-Haram. Al-Qurtubi's first explanation, introduced with it is said, looks at the House's offices. The verse means they have no hajj once the ban on al-Masjid al-Haram had been proclaimed among them; the affairs of the House, its custodianship, the watering of pilgrims and their provisioning, had been with the idolaters, and the verse showed they were not fit for them. Its rightful people are the believers.",
            "bn": "বাগাভীর বর্ণনায় হাসান কথাটিকে দেখেন অধিকারের প্রশ্ন হিসেবে: মুশরিকদের এমনি ছেড়ে রাখা হবে আর তারা মাসজিদুল হারামের লোক হয়ে বসবে, তা হওয়ার নয়। কুরতুবী প্রথম যে ব্যাখ্যাটি 'বলা হয়' দিয়ে আনেন, তার নজর কা'বার দায়িত্বগুলোর দিকে। মাসজিদুল হারামে তাদের প্রবেশ নিষেধের ঘোষণা হয়ে যাওয়ার পর তাদের আর হজ্জ নেই। কা'বার চাবি রাখা, হাজীদের পানি পান করানো, তাঁদের খাবারের ব্যবস্থা, এসব দায়িত্ব এতদিন মুশরিকদের হাতে ছিল। আয়াত জানিয়ে দিল, তারা এর যোগ্য নয়। এর যোগ্য হলো মু'মিনরা।"
          },
          {
            "en": "As-Sa'di reads the verb as worship: keeping the mosques up with prayer and every other kind of obedience. Ma'arif al-Qur'an declines to narrow it, calling 'imara a word of many facets that covers the building itself, its upkeep down to security, cleaning and supplies, and the believers who present themselves there for worship; the 'umra, it notes, takes its name from the same idea. The shipped reflection on 9:18 follows the verb as keeping a place alive. Al-Qurtubi also records a variant from Ibn as-Samayqa', yu'miru, meaning to make it inhabited or to help in its upkeep.",
            "bn": "সা'দী ক্রিয়াটি পড়েন ইবাদতের অর্থে: নামায আর অন্য সব রকম আনুগত্য দিয়ে মাসজিদ আবাদ রাখা। মাআরিফুল কুরআন অর্থটাকে সংকীর্ণ করতে রাজি নয়। তার মতে 'ইমারা বহুমুখী শব্দ। এতে আছে মূল ভবন, আছে নিরাপত্তা, পরিচ্ছন্নতা ও প্রয়োজনীয় জিনিসের জোগানসহ তার রক্ষণাবেক্ষণ, আর আছে ইবাদতের জন্য সেখানে হাজির হওয়া মু'মিনরা। মাআরিফ এটাও মনে করিয়ে দেয় যে উমরাহ নামটিও এসেছে একই ধারণা থেকে। ৯:১৮ নিয়ে যে আলোচনা আগে প্রকাশিত হয়েছে, তা এ ক্রিয়াকে দেখেছে কোনো জায়গাকে জীবন্ত রাখার অর্থে। কুরতুবী ইবনুস সামাইকা'র একটি ভিন্ন পাঠও উল্লেখ করেন, ইউ'মিরূ। এর অর্থ মাসজিদকে লোকজনে ভরে তোলা, কিংবা তার রক্ষণাবেক্ষণে সাহায্য করা।"
          }
        ]
      },
      {
        "h": {
          "en": "One Mosque, or Every Mosque",
          "bn": "এক মাসজিদ, নাকি সব মাসজিদ"
        },
        "p": [
          {
            "en": "The verse's object has two readings. At-Tabari reports that the general body of readers in Madina and Kufa recited masajid Allah, the mosques of Allah, in the plural, while some Meccans and Basrans recited masjid Allah, in the singular, meaning al-Masjid al-Haram. Al-Qurtubi names those behind the singular: Ibn 'Abbas, Sa'id ibn Jubayr, 'Ata' ibn Abi Rabah, Mujahid, Ibn Kathir, Abu 'Amr, Ibn Muhaysin and Ya'qub. This Ibn Kathir is the Meccan reciter. Ibn Kathir the later commentator says whoever reads the singular means al-Masjid al-Haram, the noblest mosque on earth, founded by Ibrahim (AS) for the worship of Allah alone.",
            "bn": "আয়াতের কর্মপদটি দুইভাবে পড়া হয়েছে। তাবারী জানান, মদীনা ও কূফার সাধারণ কারীরা পড়েছেন মাসাজিদাল্লাহ, বহুবচনে, অর্থাৎ আল্লাহর মাসজিদসমূহ। আর মক্কা ও বসরার কিছু কারী পড়েছেন মাসজিদাল্লাহ, একবচনে, যার অর্থ মাসজিদুল হারাম। একবচনের পাঠকদের নাম কুরতুবী গুনে দেন: ইবন আব্বাস, সাঈদ ইবন জুবাইর, আতা ইবন আবী রাবাহ, মুজাহিদ, ইবন কাসীর, আবূ আমর, ইবন মুহাইসিন ও ইয়া'কূব। এই ইবন কাসীর মক্কার কারী। পরবর্তী কালের তাফসীরকার ইবন কাসীর বলেন, যে একবচনে পড়ে, সে বোঝায় মাসজিদুল হারাম। পৃথিবীর সবচেয়ে সম্মানিত এ মাসজিদের ভিত্তি গেঁথেছিলেন ইবরাহীম (আঃ), শুধু এক আল্লাহর ইবাদতের জন্য।"
          },
          {
            "en": "Al-Baghawi supports the singular from two verses that name the Sacred Mosque outright, the maintenance of al-Masjid al-Haram in 9:19 and let them not approach al-Masjid al-Haram in 9:28, and holds that the plural reading means the same one mosque. Al-Hasan explains why it would be called mosques: because it is the qibla of all mosques, to which al-Qurtubi's version adds, and their imam. Al-Farra', quoted by al-Baghawi, notes that the Arabs may speak of one thing in the plural, as a man who rides a single packhorse says he has taken up riding packhorses.",
            "bn": "একবচনের পক্ষে বাগাভী দুটি আয়াত টানেন, যেখানে মাসজিদুল হারামের নাম সরাসরি এসেছে: ৯:১৯ আয়াতে মাসজিদুল হারাম আবাদ করার কথা, আর ৯:২৮ আয়াতে তারা যেন মাসজিদুল হারামের কাছে না আসে। তাঁর মতে বহুবচনের পাঠেও উদ্দেশ্য সেই একটিই মাসজিদ। একটি মাসজিদকে কেন মাসাজিদ বলা হলো, হাসান তার ব্যাখ্যা দেন: কারণ এটি সব মাসজিদের কিবলা। কুরতুবীর বর্ণনায় এর সঙ্গে যোগ হয়েছে, আর সবার ইমাম। বাগাভী ফাররার কথাও আনেন। আরবরা কখনো একটি জিনিসকে বহুবচনে বলে। একটিমাত্র মালবাহী ঘোড়ায় চড়া লোকও বলে, আমি ঘোড়ায় চড়া ধরেছি।"
          },
          {
            "en": "At-Tabari observes that all the readers agree on the plural in 9:18, because the plural can carry both the one and the many, as the Arabs can describe a single garment with a plural word. Al-Qurtubi relays the same agreement from an-Nahhas, reports that Abu 'Ubayd chose the plural as more general, since the particular falls under the general, and himself judges the plural the more correct reading because it holds both meanings. None of these files rejects the singular as a reading; what they differ over is how wide the verse is drawn.",
            "bn": "তাবারী লক্ষ করেন, ৯:১৮ আয়াতে সব কারীই বহুবচনে পড়েছেন। কারণ বহুবচন এক আর অনেক দুটোই বহন করতে পারে, যেমন আরবরা একটিমাত্র কাপড়ের বর্ণনাও বহুবচনের শব্দে দেয়। কুরতুবী নাহহাস থেকে এই একমত হওয়ার কথা উদ্ধৃত করেন। তিনি জানান, আবূ উবাইদ বহুবচন বেছে নিয়েছিলেন, কারণ তা বেশি ব্যাপক, আর বিশেষটি ব্যাপকের ভেতরেই পড়ে। কুরতুবী নিজেও বহুবচনকে বেশি সঠিক মনে করেন, কেননা তাতে দুটো অর্থই ধরে। এসব তাফসীরের কোনোটিই একবচনের পাঠকে বাতিল বলে না। তাদের মতভেদ শুধু এ নিয়ে, আয়াতের সীমা কতদূর টানা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Witness Without a Confession",
          "bn": "মুখে না বলেও সাক্ষ্য"
        },
        "p": [
          {
            "en": "Shahidina 'ala anfusihim bi-l-kufr: witnessing against themselves with disbelief. Al-Baghawi and al-Qurtubi read it as wa hum shahidun, while they are witnesses, the pronoun dropped and the word put in the accusative. What the witness consists of is the next question. As-Suddi, through two chains in at-Tabari, says: ask the Christian what he is, and he says a Christian; the Jew says a Jew; the Sabian says a Sabian; and the idolater, asked his religion, says an idolater. At-Tabari's first chain adds that none but the Arabs would ever say that last.",
            "bn": "শাহিদীনা আলা আনফুসিহিম বিল-কুফর: নিজেদের বিরুদ্ধে কুফরের সাক্ষ্য দিয়ে। বাগাভী ও কুরতুবী একে পড়েন ওয়া হুম শাহিদূন অর্থে, অর্থাৎ অথচ তারা সাক্ষী। সর্বনামটি বাদ পড়েছে, আর শব্দটি নসবের রূপ নিয়েছে। এরপর প্রশ্ন, সাক্ষ্যটা কী? তাবারী দুটি সনদে সুদ্দীর কথা আনেন। খ্রিস্টানকে জিজ্ঞেস করুন সে কী, সে বলবে খ্রিস্টান। ইহুদি বলবে ইহুদি, সাবি বলবে সাবি। আর মুশরিককে তার দ্বীন জিজ্ঞেস করলে সে বলবে, মুশরিক। তাবারীর প্রথম সনদে এটুকু যোগ আছে: শেষ কথাটি আরবরা ছাড়া আর কেউ মুখে আনত না।"
          },
          {
            "en": "Ibn Kathir and al-Qurtubi both bring as-Suddi's words, and Ibn Kathir frames them: they witness by their state and by their speech. A second reading makes the witness an act. Ad-Dahhak reports from Ibn 'Abbas, in al-Baghawi, that it was their prostration to idols: Quraysh had set their idols outside the House by its foundations, circled the House naked, and bowed to the idols after every circuit, gaining from Allah only more distance. Al-Qurtubi's report from Ibn 'Abbas pairs the prostration with their own admission that the idols were made things.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই সুদ্দীর কথাটি আনেন। ইবন কাসীর তার আগে একটা কাঠামো দিয়ে দেন: তারা সাক্ষ্য দেয় নিজেদের অবস্থা দিয়ে, নিজেদের কথা দিয়েও। দ্বিতীয় ব্যাখ্যায় সাক্ষ্যটা একটা কাজ। বাগাভীর বর্ণনায় দাহহাক ইবন আব্বাস (রাঃ) থেকে জানান, সেটা ছিল মূর্তির সামনে তাদের সিজদা। কুরাইশরা কা'বার বাইরে ভিত্তির কাছে মূর্তি দাঁড় করিয়ে রেখেছিল। তারা উলঙ্গ হয়ে কা'বা তাওয়াফ করত, আর প্রতিটি চক্কর শেষে মূর্তিকে সিজদা দিত। এতে আল্লাহর কাছ থেকে তাদের দূরত্বই শুধু বেড়েছে। কুরতুবী ইবন আব্বাস (রাঃ) থেকে যা আনেন, তাতে সিজদার সঙ্গে আছে তাদের নিজেদের স্বীকারোক্তি যে মূর্তিগুলো সৃষ্ট বস্তু।"
          },
          {
            "en": "Al-Hasan, in al-Baghawi, takes a third line: they never said we are disbelievers, but their own speech testified to disbelief against them. As-Sa'di places the witness deeper, in their state and their natural disposition, adding that many of them knew they stood on disbelief and falsehood. Ma'arif al-Qur'an keeps two meanings open, what they did as idolaters and how they named themselves when asked. Al-Baghawi also relays, through al-Kalbi from Abu Salih from Ibn 'Abbas, a reading that the witness was against their Messenger; he gives it no grading, and nothing here rests on it.",
            "bn": "বাগাভীর বর্ণনায় হাসানের পথ তৃতীয়। তারা কখনো বলেনি, আমরা কাফির। কিন্তু তাদের নিজেদের কথাবার্তাই তাদের বিরুদ্ধে কুফরের সাক্ষী হয়ে আছে। সা'দী সাক্ষ্যটাকে আরও গভীরে খোঁজেন, তাদের অবস্থা আর ফিতরাতে। তিনি যোগ করেন, তাদের অনেকেই জানত যে তারা কুফর ও বাতিলের উপর আছে। মাআরিফুল কুরআন দুটি অর্থই খোলা রাখে: মুশরিক হিসেবে তারা যা করত, আর জিজ্ঞেস করলে নিজেদের যে পরিচয় দিত। বাগাভী কালবী থেকে, তিনি আবূ সালিহ থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে আরেকটি ব্যাখ্যাও আনেন, যাতে সাক্ষ্যটা তাদের রসূলের বিরুদ্ধে। বাগাভী এর কোনো মান উল্লেখ করেননি, আর এখানে এর উপর কিছুই দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Merits Counted After Badr",
          "bn": "বদরের পর গুণের হিসাব"
        },
        "p": [
          {
            "en": "Al-Baghawi gives an occasion, from Ibn 'Abbas with no chain shown. When al-'Abbas was taken captive at Badr, the Muslims reproached him for disbelief and for cutting the ties of kinship, and 'Ali (RA) spoke harshly to him. He answered that they named his side's faults and not its merits: we keep up al-Masjid al-Haram, keep the door of the Ka'ba and water the pilgrims; and the verse came down in reply. Al-Qurtubi tells it under it is said, adding the freeing of captives, and Ma'arif al-Qur'an carries it too. The article on 9:20 has already followed the Badr reports.",
            "bn": "বাগাভী ইবন আব্বাস (রাঃ) থেকে একটি শানে নুযূল আনেন, কোনো সনদ না দেখিয়ে। বদরে আব্বাস বন্দি হলে মুসলমানরা তাঁকে কুফর আর আত্মীয়তার বন্ধন ছিন্ন করার জন্য তিরস্কার করেন, আর আলী (রাঃ) তাঁকে কড়া কথা বলেন। আব্বাস জবাব দেন, তোমরা শুধু আমাদের দোষ গুনছ, গুণের কথা বলছ না। আমরা মাসজিদুল হারাম আবাদ রাখি, কা'বার দরজার পাহারা দিই, হাজীদের পানি পান করাই। তখন জবাব হিসেবে এ আয়াত নাযিল হয়। কুরতুবী ঘটনাটি আনেন 'বলা হয়' দিয়ে, আর তাঁর বর্ণনায় বন্দিমুক্তির কথাও আছে। মাআরিফুল কুরআনেও এটি আছে। বদরের বর্ণনাগুলো নিয়ে ৯:২০-এর আলোচনা আগেই বিস্তারিত বলেছে।"
          },
          {
            "en": "Ma'arif is careful to say this was before al-'Abbas (RA) accepted Islam; the verse answers a claim, and the man who made it later embraced Islam. Al-Baghawi draws a ruling from the verse: it made it binding on the Muslims to keep the idolaters from this work. Al-Qurtubi, right after the report, says that the Muslims must therefore take charge of the mosques' affairs and keep the idolaters from entering them. These are the conclusions of two commentators, each set out in his own commentary on this verse and attributed to him here.",
            "bn": "মাআরিফ সতর্ক হয়ে বলে দেয়, ঘটনাটা আব্বাস (রাঃ)-এর ইসলাম গ্রহণের আগের। আয়াত জবাব দিয়েছে একটা দাবির, আর দাবিটা যিনি করেছিলেন, পরে তিনি নিজেই মুসলমান হয়েছেন। বাগাভী আয়াত থেকে একটি বিধান বের করেন: এ আয়াত মুসলমানদের উপর দায়িত্ব দিয়েছে মুশরিকদের এ কাজ থেকে বিরত রাখার। কুরতুবী ঘটনাটি বলার ঠিক পরেই বলেন, তাই মুসলমানদের কর্তব্য মাসজিদের বিষয়াদির দায়িত্ব নিজেদের হাতে নেওয়া, আর মুশরিকদের সেখানে প্রবেশ করতে না দেওয়া। এগুলো দুই তাফসীরকারের সিদ্ধান্ত, এই আয়াতের তাফসীরে তাঁরা নিজেরাই লিখেছেন, আর এখানে তাঁদের নামেই উদ্ধৃত।"
          },
          {
            "en": "The verse describes the idolaters of Makkah in the Prophet's time ﷺ, their rites at the House and their pride in its offices, and it says what it says about them. It licenses nothing against any living person or community. This article draws no present-day rule from it about who may enter a mosque or give to one; that is a question for qualified scholars working from the whole of the law, not for a reflection on a single verse.",
            "bn": "আয়াতটি নবী ﷺ-এর যুগের মক্কার মুশরিকদের কথা বলছে: কা'বায় তাদের আচার-অনুষ্ঠান, আর কা'বার দায়িত্ব নিয়ে তাদের গর্ব। তাদের সম্পর্কে আয়াত যা বলেছে, তা-ই বলেছে। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কে মাসজিদে প্রবেশ করতে পারবে বা কে মাসজিদে দান করতে পারবে, এ নিয়ে আজকের দিনের কোনো বিধান এই লেখা আয়াত থেকে বের করছে না। সে প্রশ্ন যোগ্য আলিমদের, যাঁরা গোটা শরীয়াহ সামনে রেখে বিচার করেন। একটি আয়াতের উপর লেখা চিন্তাভাবনার কাজ সেটা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds Without a Root",
          "bn": "শিকড় ছাড়া আমল"
        },
        "p": [
          {
            "en": "Ula'ika habitat a'maluhum: those, their deeds have come to nothing. At-Tabari glosses habitat as became void, their rewards gone, because the deeds were not for Allah but for Shaytan. Al-Baghawi gives the shorter reason: because they were for other than Allah, Mighty and Majestic. Ibn Kathir says it was because of their shirk, and the Muyassar places the voiding on the Day of Resurrection. On at-Tabari's gloss, the work at the House is not denied as work, water carried and a building kept; what is gone is its reward.",
            "bn": "উলাইকা হাবিতাত আ'মালুহুম: এদের আমল বরবাদ হয়ে গেছে। তাবারী হাবিতাতের ব্যাখ্যা দেন: বাতিল হয়ে গেছে, তার প্রতিদান হারিয়ে গেছে। কারণ সে আমল আল্লাহর জন্য ছিল না, ছিল শয়তানের জন্য। বাগাভী কারণটা আরও সংক্ষেপে বলেন: কেননা তা ছিল মহিমান্বিত আল্লাহ ছাড়া অন্যের জন্য। ইবন কাসীর বলেন, এর কারণ তাদের শিরক। মুয়াসসার জানায়, আমলগুলো বাতিল হবে কিয়ামতের দিন। তাবারীর ব্যাখ্যা ধরলে কা'বায় তাদের কাজকে কাজ হিসেবে অস্বীকার করা হচ্ছে না। পানি বয়ে আনা হয়েছিল, ভবনের দেখাশোনাও হয়েছিল। যা হারিয়ে গেছে, তা এর প্রতিদান।"
          },
          {
            "en": "As-Sa'di reasons from a condition. Faith is the condition for deeds to be accepted; when the root is missing in them and their deeds are void, how can they claim to be the maintainers of Allah's mosques? Ibn Kathir sets beside the verse 8:34, which says the idolaters are not the guardians of al-Masjid al-Haram, and its guardians are only the God-fearing. Then wa fi n-nari hum khalidun, and in the Fire they abide: at-Tabari glosses it as remaining there forever, neither living nor dead.",
            "bn": "সা'দী যুক্তি দেন একটি শর্ত থেকে। ঈমানই আমল কবুল হওয়ার শর্ত। যাদের মধ্যে মূলটাই নেই, আর আমলও বাতিল, তারা কোন মুখে দাবি করে যে আল্লাহর মাসজিদ তারাই আবাদ করে? ইবন কাসীর আয়াতটির পাশে রাখেন ৮:৩৪, যেখানে বলা হয়েছে মুশরিকরা মাসজিদুল হারামের অভিভাবক নয়, এর অভিভাবক কেবল মুত্তাকীরা। তারপর ওয়া ফিন-নারি হুম খালিদূন, আর আগুনে তারা চিরকাল থাকবে। তাবারী এর ব্যাখ্যা দেন: সেখানে তারা চিরদিন থাকবে, না জীবিত, না মৃত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Run of Verses Here",
          "bn": "আয়াতের এই ধারায়"
        },
        "p": [
          {
            "en": "The verse sits in a run about the Sacred House. 9:18, which follows, names who does maintain the mosques of Allah, and the article on it sets out that list. 9:19 asks whether watering pilgrims and maintaining al-Masjid al-Haram can be made equal to faith and striving. 9:28 bars the idolaters from approaching al-Masjid al-Haram after that year, and 9:23 turns to fathers and brothers who prefer disbelief to faith.",
            "bn": "আয়াতটি কা'বা ঘিরে একটানা কয়েকটি আয়াতের অংশ। পরের আয়াত ৯:১৮ জানিয়ে দেয়, আল্লাহর মাসজিদ আসলে কারা আবাদ করে, আর সে আয়াতের আলোচনায় তালিকাটি খুলে বলা হয়েছে। ৯:১৯ প্রশ্ন তোলে, হাজীদের পানি পান করানো আর মাসজিদুল হারাম আবাদ রাখাকে কি ঈমান ও জিহাদের সমান ধরা যায়? ৯:২৮ সে বছরের পর মুশরিকদের মাসজিদুল হারামের কাছে আসতে নিষেধ করে। আর ৯:২৩ কথা বলে সেই বাবা ও ভাইদের নিয়ে, যারা ঈমানের চেয়ে কুফরকে বেশি ভালোবাসে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none is brought here. The occasion is a report from Ibn 'Abbas without a stated chain, so the article keeps it as background and builds no point on it. What the verse rests on is in its own words: a house built for one purpose, a people whose worship ran against that purpose, and a verdict on what their service was worth.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানেও কোনো হাদীস আনা হয়নি। শানে নুযূলটি ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা, যার সনদ উল্লেখ নেই। তাই লেখাটি একে পটভূমি হিসেবে রেখেছে, এর উপর কোনো কথা দাঁড় করায়নি। আয়াত দাঁড়িয়ে আছে তার নিজের কথার উপর: এক উদ্দেশ্যে গড়া একটি ঘর, এমন এক জাতি যাদের ইবাদত সে উদ্দেশ্যের বিপরীতে চলত, আর তাদের খেদমতের মূল্য নিয়ে একটি রায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Service Stands On",
          "bn": "খেদমত দাঁড়িয়ে কিসের উপর"
        },
        "p": [
          {
            "en": "The idolaters did not lack effort. They carried water, kept the door and knew every corner of the House. The verse asks about what lay underneath the effort, and at-Tabari names it: whether the deeds were for Allah. That question is not only theirs. Anyone who sweeps a mosque, serves on its committee or pays for its carpets does something good, and can still do it for the name it brings, for a family's standing, or for the quiet pleasure of being needed.",
            "bn": "মুশরিকদের পরিশ্রমের কমতি ছিল না। তারা পানি বয়ে আনত, দরজা পাহারা দিত, কা'বার প্রতিটি কোণ চিনত। আয়াতের প্রশ্ন সেই পরিশ্রমের নিচে কী ছিল, তা নিয়ে। তাবারী সেটার নাম বলে দেন: আমলগুলো আল্লাহর জন্য ছিল কি না। এ প্রশ্ন কেবল তাদের নয়। যে মাসজিদ ঝাড়ু দেয়, কমিটিতে বসে, কিংবা কার্পেটের টাকা দেয়, সে ভালো কাজই করে। তবু কাজটা হতে পারে নামের জন্য, পরিবারের সম্মানের জন্য, কিংবা অন্যের কাছে প্রয়োজনীয় হওয়ার চাপা তৃপ্তির জন্য।"
          },
          {
            "en": "As-Sa'di's word for the missing root is faith, and the verse that follows hands believers a list rather than a title. A reader might take from this verse one private habit: before a visible good deed, to ask whom it is for, and after it, not to count it as a merit owed. Al-'Abbas once counted such merits aloud, and later accepted Islam himself; the verse answered his claim and left his door open.",
            "bn": "যে মূলটা হারিয়ে গিয়েছিল, সা'দী তার নাম দেন ঈমান। পরের আয়াত মু'মিনদের হাতে কোনো পদবি দেয় না, দেয় একটা তালিকা। এ আয়াত থেকে পাঠক একটি নিভৃত অভ্যাস নিয়ে যেতে পারেন। চোখে পড়ার মতো কোনো ভালো কাজের আগে নিজেকে জিজ্ঞেস করা, এটা কার জন্য। আর কাজের পরে সেটাকে নিজের পাওনা গুণ বলে না গোনা। আব্বাস একসময় এমন গুণ মুখে গুনে শুনিয়েছিলেন, পরে তিনি নিজেই মুসলমান হয়েছেন। আয়াত তাঁর দাবির জবাব দিয়েছিল, কিন্তু তাঁর জন্য দরজা খোলা রেখেছিল।"
          }
        ]
      }
    ]
  },
  "9:18": {
    "sections": [
      {
        "h": {
          "en": "An Answer to a Boast",
          "bn": "এক বড়াইয়ের জবাব"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan, and this verse answers the one before it. 9:17 says it is not for the idolaters to maintain the mosques of Allah while they witness against themselves with disbelief. Ibn Kathir, commenting there, notes that those who read the phrase as the Masjid of Allah take it of al-Masjid al-Haram, built from the first day for the worship of Allah alone, and he quotes as-Suddi's dry remark that if you ask a man of any religion what he is, he will tell you plainly.",
            "bn": "সূরা তাওবা মাদানী, আর এ আয়াত তার আগের আয়াতের জবাব। ৯:১৭ আয়াত বলে, মুশরিকদের এ অধিকার নেই যে তারা আল্লাহর মাসজিদ আবাদ করবে, যখন তারা নিজেরাই নিজেদের কুফরের সাক্ষ্য দিচ্ছে। ইবনু কাসীর সেখানে লেখেন, যাঁরা এখানে একবচনে আল্লাহর মাসজিদ পড়েন, তাঁরা এর দ্বারা মাসজিদুল হারাম বোঝেন, যা প্রথম দিন থেকেই কেবল আল্লাহর ইবাদতের জন্য বানানো। সঙ্গে তিনি সুদ্দীর একটি শুকনো মন্তব্যও আনেন: যে কোনো ধর্মের লোককে জিজ্ঞেস করলে সে কী, সে সোজাসুজিই বলে দেবে।"
          },
          {
            "en": "At-Tabari preserves what the verse was answering, from Ibn Ishaq: then He mentioned the saying of Quraysh, that we are the people of the Haram, the waterers of the pilgrim, the maintainers of this House, and no one is better than us. So the verse is a reply to a claim of custodianship, and the reply is a list. 9:19 then puts the same claim on scales, asking whether providing water for the pilgrim and maintaining the Sacred Mosque are equal to believing and striving, and answering that they are not equal in the sight of Allah.",
            "bn": "আয়াতটি কোন কথার জবাব দিচ্ছিল, তাবারী তা ইবনু ইসহাকের সূত্রে সংরক্ষণ করেছেন: তারপর আল্লাহ কুরাইশের সেই কথার উল্লেখ করলেন, আমরা হারামের বাসিন্দা, আমরা হাজীদের পানি পান করাই, এ ঘর আবাদ রাখি, আমাদের চেয়ে উত্তম কেউ নেই। অর্থাৎ আয়াতটি দেখাশোনার এক দাবির জবাব, আর জবাবটি একটি তালিকা। এরপর ৯:১৯ আয়াত সেই দাবিকেই পাল্লায় তোলে: হাজীদের পানি পান করানো আর মাসজিদুল হারাম আবাদ রাখা কি ঈমান আনা আর জিহাদ করার সমান? জবাবও দেয়: আল্লাহর কাছে এরা সমান নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ya'muru: To Keep Alive",
          "bn": "ইয়া'মুরু: বাঁচিয়ে রাখা"
        },
        "p": [
          {
            "en": "The verb is ya'muru, from a root that carries building, inhabiting and long life together, and the Bengali translation reaches for abad, the keeping of a place populated and in use. That range matters here, because the boast being answered was about upkeep in the narrowest sense, water carried and a building maintained. The verse does not deny that such work is work. It says who the maintainers are, and it answers with people rather than with services.",
            "bn": "ক্রিয়াটি ইয়া'মুরু। এর মূল ধাতুতে একসঙ্গে আছে নির্মাণ, বসবাস আর দীর্ঘ জীবনের অর্থ; বাংলা অনুবাদ তাই বেছে নিয়েছে আবাদ শব্দটি, অর্থাৎ কোনো জায়গাকে মানুষে ভরা আর সচল রাখা। অর্থের এ বিস্তারটা এখানে গুরুত্বপূর্ণ, কারণ যে বড়াইয়ের জবাব দেওয়া হচ্ছে, তা ছিল একেবারে সংকীর্ণ অর্থের দেখাশোনা নিয়ে: পানি বয়ে আনা আর একটা দালান ঠিকঠাক রাখা। আয়াত অস্বীকার করে না যে এসবও কাজ। আয়াত বলে দেয় আবাদকারী কারা, আর জবাবে সেবার তালিকা নয়, মানুষের পরিচয় দেয়।"
          },
          {
            "en": "Then innama, the particle of restriction, which is why the English reads only to be maintained by. The list it restricts them to has four conditions, the first of them double, and at-Tabari glosses each part: the one who affirms Allah's oneness and is sincere to Him in worship; who affirms that Allah will raise the dead alive from their graves; who performs the obligatory prayer within its limits; who pays the obligatory zakah of his wealth to those Allah appointed it for; and who dreads the punishment of nothing for his disobedience except Allah.",
            "bn": "এরপর আসে ইন্নামা, যা সীমাবদ্ধ করার শব্দ; সে কারণেই ইংরেজি অনুবাদে পড়া হয়: কেবল তারাই আবাদ করবে। যে তালিকার মধ্যে তাদের সীমাবদ্ধ করা হয়েছে, তাতে চারটি শর্ত, আর প্রথমটি জোড়া। তাবারী প্রতিটি অংশের ব্যাখ্যা দেন: যে আল্লাহর একত্ব স্বীকার করে আর ইবাদতে তাঁর প্রতি একনিষ্ঠ; যে বিশ্বাস করে আল্লাহ মৃতদের কবর থেকে জীবিত করে ওঠাবেন; যে ফরজ নামাজ তার নিয়ম মেনে আদায় করে; যে নিজের সম্পদের ফরজ যাকাত আল্লাহর নির্ধারিত হকদারদের দেয়; আর যে নিজের নাফরমানির শাস্তির ব্যাপারে আল্লাহ ছাড়া আর কাউকে ভয় করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Fearing No One Else",
          "bn": "আর কাউকে ভয় না করা"
        },
        "p": [
          {
            "en": "The fourth item is the one that changes the list. As-Sa'di glosses it as a man restricting his fear to his Lord, so that he holds back from what Allah forbade and does not fall short in the rights Allah made obligatory. Read that way it is not an emotional state but a working condition: fear of anyone else is what makes a man cut a corner or stay silent, and the verse puts its absence beside prayer and zakah as though it were the same kind of duty.",
            "bn": "তালিকার চেহারা বদলে দেয় চতুর্থ শর্তটিই। সা'দী এর ব্যাখ্যা দেন এভাবে: মানুষটি তার ভয়কে কেবল নিজের রবের জন্য রাখে, তাই আল্লাহ যা হারাম করেছেন তা থেকে দূরে থাকে, আর আল্লাহ যে হকগুলো ফরজ করেছেন তাতে কোনো ঘাটতি করে না। এভাবে পড়লে এটা মনের কোনো অবস্থা নয়, কাজের শর্ত। অন্য কারও ভয়েই মানুষ কাজে ফাঁকি দেয় বা চুপ করে থাকে; আর আয়াত সেই ভয় না থাকাকে নামাজ আর যাকাতের পাশেই রাখে, যেন এটাও একই ধরনের দায়িত্ব।"
          },
          {
            "en": "As-Sa'di then sums the four as a portrait: He described them with beneficial faith, with the performance of righteous deeds whose mother is the prayer and the zakah, and with the fear of Allah, which is the root of every good. These, he says, are the maintainers of the mosques in reality and its people who are truly its people. And he closes the other side of it without softening: whoever does not believe in Allah or the Last Day and has no fear of Allah is not one of them, even if he claims it and asserts it.",
            "bn": "এরপর সা'দী চারটিকে মিলিয়ে একটি ছবি আঁকেন: আল্লাহ তাঁদের পরিচয় দিয়েছেন উপকারী ঈমান দিয়ে, নেক আমল দিয়ে, যার প্রধান হলো নামাজ আর যাকাত, আর আল্লাহর ভয় দিয়ে, যা সব কল্যাণের মূল। তিনি বলেন, এঁরাই প্রকৃত অর্থে মাসজিদের আবাদকারী, আর এঁরাই সত্যিকারের মাসজিদের লোক। আর উল্টো দিকটাও তিনি কোনো রকম নরম না করেই বলে দেন: যে আল্লাহ ও শেষ দিবসে ঈমান রাখে না, আর যার অন্তরে আল্লাহর ভয় নেই, সে এঁদের কেউ নয়, যতই সে দাবি করুক আর জোর গলায় বলুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Asa Is Binding",
          "bn": "প্রতিটি ‘আসা’ নিশ্চিত"
        },
        "p": [
          {
            "en": "The verse ends on a hope rather than a verdict: it is to be hoped that those will be among the guided. At-Tabari reads the clause as meaning it is fitting for people of that description to be, with Allah, among those He has guided to the truth. But he also records something larger from Ibn Abbas (RA), who read the same words as a certainty: indeed those are the successful, and who supported it by the way the word is used of the Prophet ﷺ in 17:79, that perhaps your Lord will raise you to a praised station.",
            "bn": "আয়াত শেষ হয় রায় দিয়ে নয়, আশা দিয়ে: আশা করা যায়, তারা হিদায়াতপ্রাপ্তদের অন্তর্ভুক্ত হবে। তাবারী কথাটির অর্থ করেন: এমন গুণের লোকদের জন্য এটাই মানানসই যে আল্লাহর কাছে তারা গণ্য হবে সেই লোকদের মধ্যে, যাদের তিনি সত্যের পথ দেখিয়েছেন। তবে তাবারী এর চেয়েও বড় একটি কথা লিখে রেখেছেন: ইবনু আব্বাস (রাঃ) একই শব্দগুলোকে নিশ্চয়তা হিসেবে পড়তেন, নিশ্চয়ই এরাই সফলকাম; আর এর পক্ষে দলিল দিতেন ১৭:৭৯ আয়াত থেকে, যেখানে নবী ﷺ সম্পর্কে শব্দটি এসেছে: আশা করা যায়, তোমার রব তোমাকে প্রশংসিত স্থানে পৌঁছে দেবেন।"
          },
          {
            "en": "Ibn Abbas (RA) draws the rule out plainly, that Allah's words there mean your Lord will surely raise you, and that station is the intercession, and then states it generally: every asa in the Quran is binding. As-Sa'di reaches the same conclusion in four words, that asa from Allah is binding. So the softness of the ending is a courtesy of expression rather than an uncertainty, and the reader who meets the four conditions is being promised guidance in the gentlest available grammar.",
            "bn": "ইবনু আব্বাস (রাঃ) নিয়মটা খোলাখুলি বলে দেন: সেখানে আল্লাহর কথার অর্থ, তোমার রব তোমাকে অবশ্যই পৌঁছে দেবেন, আর সেই স্থান হলো শাফাআত। তারপর তিনি কথাটা সাধারণ নিয়ম হিসেবে বলেন: কুরআনে যেখানেই ‘আসা’ এসেছে, তা নিশ্চিত। সা'দীও ছোট্ট এক বাক্যে একই সিদ্ধান্তে পৌঁছান: আল্লাহর পক্ষ থেকে ‘আসা’ মানে নিশ্চিত। অর্থাৎ আয়াতের শেষের কোমল সুর কোনো অনিশ্চয়তা নয়, বলার ভদ্রতা। যে পাঠক চারটি শর্ত পূরণ করেন, তাঁকে হিদায়াতের ওয়াদা দেওয়া হচ্ছে সবচেয়ে কোমল ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whoever Builds One",
          "bn": "যে মাসজিদ বানায়"
        },
        "p": [
          {
            "en": "The Sunnah puts a reward on the narrow work the verse declined to count as ownership, which is worth noticing. Sahih al-Bukhari 450 preserves, in the report of Ubaydullah al-Khawlani, Uthman ibn Affan (RA) citing the Prophet ﷺ: whoever built a mosque, Allah would build for him a similar place in Paradise. So building is not belittled anywhere in this passage; it is simply not what the verse was asked about. The question was who the mosque belongs to, and a builder who fails the four conditions has still built.",
            "bn": "একটি বিষয় খেয়াল করার মতো: যে সংকীর্ণ কাজটিকে আয়াত মালিকানার দাবি হিসেবে মানেনি, সুন্নাহ সেই কাজের জন্য পুরস্কার রেখেছে। সহীহ বুখারীর ৪৫০ নম্বর হাদিসে উবাইদুল্লাহ আল-খাওলানীর বর্ণনায় আছে, উসমান ইবনু আফফান (রাঃ) নবীর ﷺ কথা উদ্ধৃত করেন: যে মাসজিদ বানায়, আল্লাহ তার জন্য জান্নাতে তেমনই একটি জায়গা বানাবেন। অর্থাৎ এ অংশের কোথাও মাসজিদ বানানোকে ছোট করা হয়নি; আয়াতের প্রশ্নটাই ছিল অন্য। প্রশ্ন ছিল মাসজিদ কার, আর যে নির্মাতা চারটি শর্তে উতরায় না, সে-ও তো মাসজিদ বানিয়েছে।"
          },
          {
            "en": "Ibn Kathir, on the verse before ours, brings 8:34 to the same point: and why should Allah not punish them while they obstruct people from al-Masjid al-Haram and they were not its guardians; its guardians are none but the righteous, but most of them do not know. The last clause is the one that stings, because it says the people making the claim did not know that the claim was empty. A title held in good faith can still be a title nobody granted.",
            "bn": "আমাদের আগের আয়াতের ব্যাখ্যায় ইবনু কাসীর একই কথা বোঝাতে ৮:৩৪ আয়াত আনেন: আল্লাহ তাদের শাস্তি দেবেন না কেন, যখন তারা মানুষকে মাসজিদুল হারামে যেতে বাধা দেয়, অথচ তারা তার অভিভাবক নয়? মুত্তাকীরা ছাড়া কেউ তার অভিভাবক নয়, কিন্তু তাদের বেশির ভাগই তা জানে না। শেষ কথাটাই সবচেয়ে বেশি গায়ে লাগে, কারণ তা বলে দেয়, দাবিদাররা জানতই না যে তাদের দাবি ফাঁকা। সরল বিশ্বাসে ধরে রাখা পদবিও এমন হতে পারে, যা আসলে কেউ কখনো দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses About the Houses",
          "bn": "আল্লাহর ঘর নিয়ে আয়াত"
        },
        "p": [
          {
            "en": "72:18 states the ownership the whole passage rests on in a few words: the masjids are for Allah, so do not invoke anyone with Allah. 2:114 takes the opposite case, asking who is more unjust than one who prevents Allah's name from being mentioned in His mosques and strives toward their ruin. Between them our verse sits as the positive statement, naming who may be said to keep such a place.",
            "bn": "পুরো অংশটি যে মালিকানার উপর দাঁড়িয়ে, ৭২:১৮ আয়াত তা অল্প কথায় বলে দেয়: মাসজিদগুলো আল্লাহরই, কাজেই আল্লাহর সঙ্গে আর কাউকে ডেকো না। ২:১১৪ আয়াত উল্টো দিকটা দেখায়: তার চেয়ে বড় জালিম আর কে, যে আল্লাহর মাসজিদে তাঁর নাম নিতে বাধা দেয় আর সেগুলো ধ্বংসের চেষ্টা করে? এ দুয়ের মাঝে আমাদের আয়াত ইতিবাচক কথাটি বলে: কাদের সম্পর্কে বলা যায় যে তারা এমন জায়গা আবাদ রাখে।"
          },
          {
            "en": "24:36-37 is the closest portrait of the same people: in houses which Allah has ordered to be raised and His name mentioned in them, men whom neither commerce nor sale distracts from the remembrance of Allah and the prayer and the zakah, who fear a Day when hearts and eyes will turn about. The two verses name the same three acts as ours and add the one thing ours implies, that what such men are not distracted by is business. And 9:19 with 9:20 finish the comparison our verse opened.",
            "bn": "এই একই লোকদের সবচেয়ে কাছাকাছি ছবি পাওয়া যায় ২৪:৩৬-৩৭ আয়াতে: সেসব ঘরে, যেগুলোকে উঁচু করতে আর যেগুলোতে তাঁর নাম নিতে আল্লাহ হুকুম দিয়েছেন, এমন লোকেরা আছে, যাদের ব্যবসা-বাণিজ্য আর কেনাবেচা আল্লাহর জিকির, নামাজ আর যাকাত থেকে উদাসীন করে না; তারা ভয় করে সেই দিনকে, যেদিন অন্তর আর চোখ উল্টে যাবে। এ দুই আয়াত আমাদের আয়াতের সেই তিনটি কাজেরই নাম নেয়, আর যোগ করে এমন একটি কথা, যা আমাদের আয়াতে ইশারায় আছে: এমন লোকদের যা উদাসীন করতে পারে না, তা হলো কাজকারবার। আর আমাদের আয়াত যে তুলনা শুরু করেছিল, তা শেষ করে ৯:১৯ ও ৯:২০ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Holds Your Mosque",
          "bn": "আপনার মাসজিদ কাদের হাতে"
        },
        "p": [
          {
            "en": "The verse is unusually practical for a committee-minded reader, because it lists no committee. Whatever is decided about a building, the people who hold it are the ones who believe, pray, pay and fear nobody but Allah. That cuts in two directions at once. It relieves a person with no standing and no money of the idea that the place is not his, and it relieves a person with both of the idea that it is.",
            "bn": "যে পাঠক কমিটির ভাষায় ভাবেন, তাঁর জন্য আয়াতটি আশ্চর্য রকম কাজের, কারণ এতে কোনো কমিটির তালিকা নেই। দালান নিয়ে যে সিদ্ধান্তই হোক, মাসজিদ আসলে তাদের হাতে, যারা ঈমান রাখে, নামাজ পড়ে, যাকাত দেয় আর আল্লাহ ছাড়া কাউকে ভয় করে না। কথাটা দুদিকেই কাটে। যার কোনো পদ নেই, টাকাও নেই, তার মন থেকে এ ধারণা দূর করে যে জায়গাটা তার নয়; আর যার দুটোই আছে, তার মন থেকে দূর করে এ ধারণা যে জায়গাটা তার।"
          },
          {
            "en": "The fourth condition is where most of the work is, because fear of people is the ordinary reason a community's affairs go wrong quietly: the thing nobody says at the meeting, the wrong left standing because of who would be offended. As-Sa'di's gloss makes that measurable — he holds back from what Allah forbade and does not fall short in Allah's obligatory rights — and the honest question it puts is not whether a person is brave in general but whom, in particular, he is presently afraid of.",
            "bn": "সবচেয়ে বেশি কাজ চতুর্থ শর্তেই, কারণ মানুষের ভয়ই সেই সাধারণ কারণ, যার জন্য একটি সমাজের কাজকর্ম নীরবে বিগড়ে যায়: বৈঠকে যে কথাটা কেউ বলে না, কে মনে কষ্ট পাবে সেই ভয়ে যে অন্যায়টা থেকেই যায়। সা'দীর ব্যাখ্যা বিষয়টাকে মাপার মতো করে দেয়: সে আল্লাহর হারাম করা জিনিস থেকে বিরত থাকে, আর আল্লাহর ফরজ করা হকে কোনো ঘাটতি করে না। এ ব্যাখ্যা যে সৎ প্রশ্নটা সামনে আনে, তা এ নয় যে মানুষটি সাধারণভাবে সাহসী কি না; প্রশ্ন হলো, এই মুহূর্তে সে বিশেষ করে কাকে ভয় পাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer to Be Counted",
          "bn": "তাঁদের মধ্যে গণ্য হওয়ার দোয়া"
        },
        "p": [
          {
            "en": "The verse gives no supplication, but it hands a reader the exact thing to ask for, since it ends by hoping such people will be among the guided and Ibn Abbas (RA) reads that hope as a promise. The Quranic prayer nearest to it is the one every believer already says several times a day, guide us to the straight path, which asks for the very thing this verse holds out to those who meet its four conditions.",
            "bn": "আয়াতে কোনো দোয়া নেই, তবে কী চাইতে হবে, তা পাঠকের হাতে ঠিকঠাক তুলে দেয়। কারণ আয়াত শেষ হয় এ আশায় যে এমন লোকেরা হিদায়াতপ্রাপ্তদের মধ্যে থাকবে, আর ইবনু আব্বাস (রাঃ) সেই আশাকে ওয়াদা হিসেবে পড়েন। এর সবচেয়ে কাছের কুরআনী দোয়া সেটাই, যা প্রত্যেক মু'মিন দিনে কয়েকবার পড়েন: আমাদের সরল পথ দেখান। চারটি শর্ত যারা পূরণ করে, তাদের জন্য এ আয়াত যা রেখেছে, এ দোয়া ঠিক সেটাই চায়।"
          },
          {
            "en": "A sentence in this verse's own vocabulary can be added and claimed as no more than that: O Allah, make me one of the people of Your houses by what You listed and not by what I can show, and let me fear nobody in them but You. It is assembled from the verse's four conditions and from as-Sa'di's gloss on the last of them, and it is not a Sunnah du'a. The hadith quoted above is a promise about building rather than a prayer, and should be carried as that.",
            "bn": "এ আয়াতের নিজের শব্দে একটি বাক্য যোগ করা যায়, তবে এর বেশি কিছু দাবি না করে: হে আল্লাহ, আপনি যে গুণগুলোর তালিকা দিয়েছেন, তা দিয়েই আমাকে আপনার ঘরের লোক বানান, আমি যা দেখাতে পারি তা দিয়ে নয়; আর সেখানে আপনাকে ছাড়া আর কাউকে যেন আমি ভয় না করি। বাক্যটি সাজানো হয়েছে আয়াতের চারটি শর্ত আর শেষ শর্তটির উপর সা'দীর ব্যাখ্যা থেকে; এটি সুন্নাহর দোয়া নয়। উপরে যে হাদিস উদ্ধৃত হয়েছে, তা দোয়া নয়, মাসজিদ বানানো নিয়ে একটি ওয়াদা; তাকে সেভাবেই ধরতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About the List",
          "bn": "তালিকাটি নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "There is no donation on this list. If a mosque were held by the four things named here, would my name be among those holding it? Fearing nobody but Allah is set beside prayer and zakah as though it were the same sort of obligation, so whom am I actually afraid of, and what has that fear cost the people around me?",
            "bn": "এ তালিকায় দানের কোনো কথা নেই। এখানে বলা চারটি জিনিস দিয়েই যদি ঠিক হতো মাসজিদ কাদের হাতে, তবে সেই লোকদের মধ্যে কি আমার নাম থাকত? আল্লাহ ছাড়া কাউকে ভয় না করাকে আয়াত নামাজ আর যাকাতের পাশে রেখেছে, যেন সেটাও একই রকম ফরজ; তাহলে আমি আসলে কাকে ভয় পাই, আর সেই ভয়ের দাম আমার আশপাশের মানুষদের কীভাবে দিতে হয়েছে?"
          },
          {
            "en": "Two more. The verse does not declare them guided, only that it is hoped, and even that hope is read as a promise by those who knew the language best: what claim about myself have I been making more confidently than this verse makes about them? And the first three conditions are visible to everyone while the fourth is not, so which of the four is weakest in me when nobody is watching?",
            "bn": "আরও দুটি। আয়াত তাদের হিদায়াতপ্রাপ্ত বলে ঘোষণা করে না, শুধু বলে আশা করা যায়; আর যাঁরা ভাষাটা সবচেয়ে ভালো জানতেন, তাঁরা সেই আশাকেও ওয়াদা হিসেবে পড়েছেন: তাহলে নিজের সম্পর্কে আমি কোন দাবিটা এমন জোর দিয়ে করে চলেছি, যতটা জোর এ আয়াতও তাদের সম্পর্কে দেখায়নি? আর প্রথম তিনটি শর্ত সবার চোখে পড়ে, চতুর্থটি পড়ে না; তাহলে কেউ যখন দেখছে না, তখন এ চারটির কোনটি আমার মধ্যে সবচেয়ে দুর্বল?"
          }
        ]
      }
    ]
  },
  "9:20": {
    "sections": [
      {
        "h": {
          "en": "Where the Scale Comes to Rest",
          "bn": "পাল্লা যেখানে স্থির হয়"
        },
        "p": [
          {
            "en": "This verse finishes a comparison that the verse before it began. 9:19 asks whether giving water to the pilgrim and keeping up al-Masjid al-Haram have been made equal to believing in Allah and the Last Day and striving in His way, and answers that they are not equal in the sight of Allah. It does not say which side is higher. Our verse does. As-Sa'di marks the turn in a few words: then He stated the merit openly.",
            "bn": "আগের আয়াতে যে তুলনা শুরু হয়েছিল, এ আয়াতে তা শেষ হয়। ৯:১৯ প্রশ্ন তোলে: হাজীদের পানি পান করানো আর মাসজিদুল হারামের দেখাশোনাকে কি তোমরা আল্লাহ ও শেষ দিনে ঈমান আর আল্লাহর পথে জিহাদের সমান ধরেছ? উত্তরও সেখানে আছে: আল্লাহর কাছে তারা সমান নয়। কিন্তু কোন দিকটা উঁচু, তা সেখানে বলা হয়নি। এ আয়াত সেটাই বলে দেয়। সা'দী মোড়টা ধরিয়ে দেন ছোট্ট এক বাক্যে: এরপর তিনি শ্রেষ্ঠত্বের কথা খোলাখুলি ঘোষণা করলেন।"
          },
          {
            "en": "Ma'arif al-Qur'an reads it the same way: verse 20 enlarges on the words they are not equal. At-Tabari frames it more sharply. On 9:19 he calls the passage a rebuke to people who boasted of the water-giving and the custodianship of the House. On our verse he calls it a judgement from Allah between the groups of boasters: one boasted of the water, another of the custodianship, and another of faith in Allah and striving in His way.",
            "bn": "মাআরিফুল কুরআনও একই কথা বলে: 'তারা সমান নয়', এ কথাটিকেই ২০ নম্বর আয়াত বিস্তারিত করে। তাবারী আরও স্পষ্ট করে বলেন। ৯:১৯-এর আলোচনায় তিনি অংশটিকে বলেন তাদের প্রতি তিরস্কার, যারা পানি পান করানো আর কাবাঘরের তত্ত্বাবধান নিয়ে গর্ব করত। আর আমাদের আয়াত সম্পর্কে বলেন, গর্বকারী দলগুলোর মধ্যে এটি আল্লাহর ফয়সালা। একজন গর্ব করেছিল পানি নিয়ে, আরেকজন তত্ত্বাবধান নিয়ে, আর অন্যজন আল্লাহর প্রতি ঈমান ও তাঁর পথে জিহাদ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Verbs Before the Rank",
          "bn": "মর্যাদার আগে তিনটি কাজ"
        },
        "p": [
          {
            "en": "The subject is a description built from three verbs, amanu, hajaru and jahadu: they believed, emigrated and strove. At-Tabari glosses each against its setting: they believed in Allah and affirmed His oneness, coming out from among the polytheists; they emigrated from the homes of their own people; they strove against the polytheists in the religion of Allah. Al-Muyassar puts the second plainly: they left the abode of disbelief, making for the abode of Islam.",
            "bn": "বাক্যের কর্তা আসলে তিনটি ক্রিয়ায় গড়া একটি বর্ণনা: আমানু, হাজারু, জাহাদু। অর্থাৎ তারা ঈমান এনেছে, হিজরত করেছে, জিহাদ করেছে। তাবারী প্রতিটি ক্রিয়াকে তার প্রেক্ষাপটে ব্যাখ্যা করেন। মুশরিকদের মধ্য থেকে বেরিয়ে এসে তারা আল্লাহর উপর ঈমান এনেছে, তাঁর একত্বকে সত্য বলে মেনেছে। নিজেদের গোত্রের ঘরবাড়ি ছেড়ে তারা হিজরত করেছে। আল্লাহর দ্বীনের জন্য তারা মুশরিকদের বিরুদ্ধে জিহাদ করেছে। মুয়াসসার সাদামাটা ভাষায় একই কথা বলে: তারা কুফরের দেশ ছেড়ে ইসলামের দেশের দিকে রওনা দিয়েছিল।"
          },
          {
            "en": "Then bi-amwalihim wa-anfusihim, with their wealth and their selves. As-Sa'di separates them: wealth means spending on the campaign and equipping those who go out to fight; selves means going out in person. The two can be given apart. A man can pay for another's journey and stay at home, and a man with nothing can make the journey himself. The verse names both, and al-Muyassar joins them in a single act: they spent wealth and selves to raise high the word of Allah.",
            "bn": "এরপর বি-আমওয়ালিহিম ওয়া আনফুসিহিম: নিজেদের মাল ও জান দিয়ে। সা'দী দুটিকে আলাদা করে দেখান। মাল দিয়ে মানে জিহাদে খরচ করা আর যোদ্ধাদের প্রস্তুত করে দেওয়া। জান দিয়ে মানে নিজে বেরিয়ে পড়া। দুটো আলাদাভাবেও দেওয়া যায়। কেউ অন্যের সফরের খরচ দিয়ে নিজে ঘরে থেকে যেতে পারে, আবার নিঃস্ব কেউ খালি হাতে নিজেই সফরে বেরোতে পারে। আয়াতটি দুটোকে একসঙ্গে উল্লেখ করেছে, আর মুয়াসসার দুটোকে এক কাজে বেঁধে দেয়: আল্লাহর বাণীকে উঁচু করতে তারা মাল ও জান দুটোই ব্যয় করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Greater Than a Claimed Rank",
          "bn": "দাবি করা মর্যাদার চেয়ে বড়"
        },
        "p": [
          {
            "en": "A'zamu darajatan 'inda Allah, greater in rank with Allah, is a comparison, and a comparison needs a second term. At-Tabari supplies it: higher in standing with Him than those who water the pilgrims and keep up al-Masjid al-Haram while associating partners with Allah. Al-Baghawi, glossing darajah as merit, names those who boasted of the water and the upkeep. Al-Qurtubi adds that darajatan is accusative, specifying the respect in which they are greater.",
            "bn": "আ'জামু দারাজাতান ইনদাল্লাহ, আল্লাহর কাছে মর্যাদায় বড়। এটি তুলনা, আর তুলনার জন্য দ্বিতীয় একটি পক্ষ লাগে। তাবারী সেই পক্ষের নাম বলেন: যারা আল্লাহর সঙ্গে শরিক করেও হাজীদের পানি পান করায় আর মাসজিদুল হারাম দেখাশোনা করে, তাদের চেয়ে এরা আল্লাহর কাছে উঁচু স্তরের। বাগাভী দারাজাহ শব্দের অর্থ করেন ফযীলত, আর তুলনা টানেন পানি ও দেখাশোনা নিয়ে গর্বকারীদের সঙ্গে। কুরতুবী যোগ করেন, দারাজাতান শব্দটি যবরযুক্ত, কারণ এটি বুঝিয়ে দেয় কোন দিক থেকে তারা বড়।"
          },
          {
            "en": "Al-Qurtubi then raises the obvious difficulty. The disbelievers have no rank with Allah at all, such that the believer could be called greater in rank than them. His first answer: they had assigned themselves a rank through their upkeep and their water, so the verse addresses them on their own estimate, even though the estimate was mistaken. He sets it beside 25:24 as the same kind of speech: the companions of Paradise, that Day, are better in abode.",
            "bn": "এরপর কুরতুবী স্বাভাবিক প্রশ্নটা তোলেন। কাফিরদের তো আল্লাহর কাছে কোনো মর্যাদাই নেই। তাহলে মু'মিনকে তাদের চেয়ে 'বেশি মর্যাদার' বলা হবে কীভাবে? তাঁর প্রথম জবাব: মাসজিদের দেখাশোনা আর পানি পান করানোর জোরে তারা নিজেরাই নিজেদের একটা মর্যাদা ঠিক করে নিয়েছিল। আয়াতটি তাদের সেই নিজস্ব হিসাব ধরেই কথা বলছে, যদিও হিসাবটা ভুল। তাঁর মতে ২৫:২৪ আয়াতও একই ধরনের কথা: সেদিন জান্নাতবাসীরা বাসস্থানের দিক থেকে উত্তম।"
          },
          {
            "en": "His second answer comes under it has been said: greater in rank than everyone who has any rank, theirs being the distinction and the high station, with no particular rival in view. So the readings differ on what the verse measures against: a boast it is answering, or nothing at all, an absolute standing. Al-Qurtubi records both; at-Tabari and al-Baghawi, by naming the boasters as the second term, read it the first way.",
            "bn": "দ্বিতীয় জবাবটি তিনি আনেন 'বলা হয়েছে' কথাটি দিয়ে: যার যত মর্যাদাই থাক, এরা সবার চেয়ে বড়। বিশেষ মর্যাদা আর উঁচু আসন এদেরই, নির্দিষ্ট কোনো প্রতিদ্বন্দ্বী এখানে উদ্দেশ্য নয়। তাহলে দুই ব্যাখ্যার পার্থক্য হলো, আয়াত কিসের সঙ্গে মাপছে: একটি গর্বের সঙ্গে, যার জবাব দিচ্ছে, নাকি কারও সঙ্গেই নয়, নিঃশর্ত এক মর্যাদা হিসেবে। কুরতুবী দুটোই উল্লেখ করেছেন। তাবারী আর বাগাভী গর্বকারীদের তুলনার দ্বিতীয় পক্ষ বানিয়ে প্রথম পথেই পড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Are the Winners Here",
          "bn": "এখানে সফল কারা"
        },
        "p": [
          {
            "en": "Wa-ula'ika humu l-fa'izun: and it is those who are the winners. The commentators say what is won. At-Tabari: Paradise, and safety from the Fire. Al-Baghawi keeps only the second, those saved from the Fire. Al-Muyassar names another prize, His good pleasure, and al-Qurtubi says only that they are the winners of that, tying it to the clause before. One question, answered from different sides.",
            "bn": "ওয়া উলাইকা হুমুল ফাইযূন: আর তারাই সফল। কী জিতে তারা সফল, তাফসীরকারেরা তা বলে দেন। তাবারীর মতে, জান্নাত লাভ আর জাহান্নাম থেকে মুক্তি। বাগাভী শুধু দ্বিতীয়টি রাখেন: যারা জাহান্নাম থেকে মুক্তি পায়। মুয়াসসার পুরস্কারের নাম দেয় অন্যভাবে: তাঁর সন্তুষ্টি। কুরতুবী শুধু বলেন, তারা 'তা' লাভে সফল, অর্থাৎ কথাটিকে তিনি আগের অংশের সঙ্গে বেঁধে দেন। প্রশ্ন একটাই, প্রত্যেকের জবাব আসে ভিন্ন দিক থেকে।"
          },
          {
            "en": "Two of the commentaries part ways over who else may share it. As-Sa'di reads the clause as exclusive: no one wins what is sought or escapes what is feared except one who has their qualities and takes on their character. Ma'arif al-Qur'an reads it in degrees: the polytheists had no success at all, Muslims in general share in it in essence, but these had more of it, so theirs was complete. For one, success turns on the description; the other ranks the shares.",
            "bn": "আর কে কে এ সফলতায় শরিক হতে পারে, সেখানে দুটি ব্যাখ্যা আলাদা হয়ে যায়। সা'দী অংশটিকে একচেটিয়া অর্থে পড়েন: কাঙ্ক্ষিত জিনিস কেউ পায় না, ভয়ের জিনিস থেকেও কেউ বাঁচে না, তবে সে ছাড়া, যার মধ্যে এদের গুণ আছে আর যে এদের চরিত্র নিজের মধ্যে গড়ে তোলে। মাআরিফুল কুরআন পড়ে স্তর ধরে: মুশরিকদের কোনো সফলতাই ছিল না। সাধারণ মুসলিমরাও মূলত এর অংশীদার, তবে এদের ভাগে তা বেশি, তাই এদের সফলতা পূর্ণাঙ্গ। একজনের কাছে সফলতা নির্ভর করে ওই গুণগুলোর উপর, অন্যজন ভাগগুলোর স্তর সাজান।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised Voices on a Friday",
          "bn": "জুমার দিনে উঁচু গলা"
        },
        "p": [
          {
            "en": "The clearest account of a dispute over these deeds is in Sahih Muslim 1879, from an-Nu'man ibn Bashir (RA): I was by the pulpit of the Messenger of Allah ﷺ, and a man said: I do not mind if I do no deed after Islam except give water to the pilgrims. Another said: I do not mind if I do no deed after Islam except maintain al-Masjid al-Haram. Another said: jihad in the way of Allah is better than what you have said.",
            "bn": "এসব আমল নিয়ে বিতর্কের সবচেয়ে স্পষ্ট বিবরণ আছে সহীহ মুসলিম ১৮৭৯-তে, নু'মান ইবন বাশীর (রাঃ)-এর বর্ণনায়: আমি রাসূলুল্লাহ ﷺ-এর মিম্বারের কাছে ছিলাম। এক ব্যক্তি বলল, ইসলাম গ্রহণের পর হাজীদের পানি পান করানো ছাড়া আর কোনো আমল না করলেও আমার কোনো পরোয়া নেই। আরেকজন বলল, ইসলাম গ্রহণের পর মাসজিদুল হারামের দেখাশোনা ছাড়া আর কোনো আমল না করলেও আমার পরোয়া নেই। আরেকজন বলল, তোমরা যা বললে, তার চেয়ে আল্লাহর পথে জিহাদ উত্তম।"
          },
          {
            "en": "Umar (RA) rebuked them and said: do not raise your voices by the pulpit of the Messenger of Allah ﷺ, and it was a Friday; but when I have prayed the Friday prayer, I will go in and ask him for a ruling on what you have differed over. Then Allah, Mighty and Majestic, sent down: have you made the giving of water to the pilgrim and the maintenance of al-Masjid al-Haram like one who believes in Allah and the Last Day, the verse to its end. Muslim adds a second chain to an-Nu'man with like wording.",
            "bn": "উমর (রাঃ) তাদের ধমক দিয়ে বললেন, রাসূলুল্লাহ ﷺ-এর মিম্বারের কাছে তোমরা গলা উঁচু করো না। দিনটি ছিল জুমার দিন। তিনি বললেন, বরং জুমার নামায পড়ে আমি তাঁর কাছে যাব, আর যে বিষয়ে তোমরা মতভেদ করছ, সে বিষয়ে তাঁর ফয়সালা জিজ্ঞেস করব। তখন মহান আল্লাহ নাযিল করলেন: হাজীদের পানি পান করানো আর মাসজিদুল হারামের দেখাশোনাকে কি তোমরা সেই লোকের মতো ধরেছ, যে আল্লাহ ও শেষ দিনে ঈমান আনে... আয়াতের শেষ পর্যন্ত। মুসলিম নু'মান পর্যন্ত আরেকটি সনদেও একই ধরনের বর্ণনা এনেছেন।"
          },
          {
            "en": "Three things follow. The speakers are believers, talking about deeds after Islam; none of them boasts against faith. The verse named is 9:19, to its end, so the report belongs to the passage our verse completes; the English on quranx labels the quotation 9:20, but the Arabic quotes 9:19. And Ibn Kathir, on 9:19 to 9:22 together, brings it as a hadith of the Prophet ﷺ which, he says, must be mentioned.",
            "bn": "বর্ণনা থেকে তিনটি কথা বেরিয়ে আসে। যারা কথা বলছিলেন, তারা মু'মিন। ইসলামের পর কোন আমল করবেন, তা নিয়েই তাদের কথা, কেউ ঈমানের বিরুদ্ধে গর্ব করছিলেন না। দ্বিতীয়ত, বর্ণনায় যে আয়াতের উল্লেখ, সেটি ৯:১৯, শেষ পর্যন্ত। তাই বর্ণনাটি সেই অংশের, যা আমাদের আয়াতে গিয়ে পূর্ণ হয়। quranx-এর ইংরেজি অনুবাদে উদ্ধৃতিটিকে ৯:২০ বলা হয়েছে, কিন্তু আরবি পাঠে আছে ৯:১৯। তৃতীয়ত, ইবন কাসীর ৯:১৯ থেকে ৯:২২ একসঙ্গে আলোচনা করতে গিয়ে বর্ণনাটি আনেন। তাঁর ভাষায়, ওই আয়াতের তাফসীরে নবী ﷺ থেকে একটি হাদীস এসেছে, যা উল্লেখ না করলেই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Names the Other Reports Give",
          "bn": "অন্য বর্ণনায় যাদের নাম আসে"
        },
        "p": [
          {
            "en": "Other reports, all of them in at-Tabari, put names to the dispute. Ali ibn Abi Talha has from Ibn Abbas (RA) that it came down about al-Abbas ibn Abd al-Muttalib (RA), taken captive at Badr, who said: if you got ahead of us with Islam, emigration and jihad, we used to keep up al-Masjid al-Haram, give water to the pilgrims and free captives. Ibn Abbas's gloss: that was done in shirk. Ad-Dahhak has Muslims reproaching the Badr captives for their shirk, and al-Abbas answering with the same list.",
            "bn": "অন্য বর্ণনাগুলো বিতর্কের সঙ্গে নাম জুড়ে দেয়, আর এর সবই তাবারীতে আছে। আলী ইবন আবী তালহা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আয়াতটি নাযিল হয়েছিল আব্বাস ইবন আবদুল মুত্তালিব (রাঃ)-কে নিয়ে, বদরে বন্দি হওয়ার পর। তিনি বলেছিলেন, ইসলাম, হিজরত আর জিহাদে তোমরা আমাদের আগে চলে গেছ ঠিকই, কিন্তু আমরা তো মাসজিদুল হারামের দেখাশোনা করতাম, হাজীদের পানি পান করাতাম, বন্দিদের মুক্ত করতাম। ইবন আব্বাসের ব্যাখ্যা: এ সবই ছিল শিরকের অবস্থায়। দাহহাকের বর্ণনায়, মুসলমানেরা বদরের বন্দিদের শিরকের জন্য খোঁটা দিচ্ছিলেন, আর আব্বাস জবাবে একই তালিকা শোনান।"
          },
          {
            "en": "Later reporters name other men. Muhammad ibn Ka'b al-Qurazi, through a chain with an unnamed link, has Talha ibn Shayba of Banu Abd ad-Dar, al-Abbas and Ali (RA) boasting: Talha of the key of the House, al-Abbas of the water, and Ali that he had prayed toward the qibla six months before the people and was the man of jihad. As-Suddi names Ali, al-Abbas and Shayba ibn Uthman; in his wording Ali says he emigrated with the Messenger ﷺ and strives beside him, and our verse comes down, through to 9:21.",
            "bn": "পরের যুগের বর্ণনাকারীরা অন্য নাম বলেন। মুহাম্মাদ ইবন কা'ব কুরাযীর বর্ণনা, যার সনদে একজন বর্ণনাকারীর নাম নেই, বলে: বনু আবদুদ দারের তালহা ইবন শাইবা, আব্বাস আর আলী (রাঃ) নিজেদের নিয়ে গর্ব করছিলেন। তালহা গর্ব করলেন কাবাঘরের চাবি নিয়ে, আব্বাস পানি পান করানোর দায়িত্ব নিয়ে। আলী বললেন, মানুষের ৬ মাস আগে থেকে আমি কিবলার দিকে নামায পড়েছি, আর জিহাদের মানুষ আমি। সুদ্দী নাম বলেন আলী, আব্বাস আর শাইবা ইবন উসমানের। তাঁর বর্ণনায় আলী বলেন, তিনি রাসূল ﷺ-এর সঙ্গে হিজরত করেছেন আর তাঁর সঙ্গে জিহাদ করেন, তখন আমাদের আয়াতটি নাযিল হয়, ৯:২১ পর্যন্ত।"
          },
          {
            "en": "Ash-Sha'bi says only that it came down about Ali and al-Abbas, who had spoken of it. Al-Hasan names Ali, al-Abbas, Uthman and Shayba, and his report goes on to a question from al-Abbas about the water and a reply from the Prophet ﷺ, relayed by at-Tabari and Ibn Kathir with no grading and not quoted here. No tafsir grades these reports, and they disagree on the names. Muslim's account, the only one in a Sahih, names nobody.",
            "bn": "শা'বী শুধু বলেন, আয়াতটি আলী আর আব্বাসকে নিয়ে নাযিল হয়েছিল, তারা এ নিয়ে কথা বলেছিলেন। হাসান নাম বলেন আলী, আব্বাস, উসমান আর শাইবার। তাঁর বর্ণনা আরও এগিয়ে যায় পানি পান করানোর দায়িত্ব নিয়ে আব্বাসের একটি প্রশ্ন আর নবী ﷺ-এর একটি জবাব পর্যন্ত। তাবারী আর ইবন কাসীর এটি কোনো মান নির্ণয় ছাড়াই বর্ণনা করেছেন, তাই এখানে তা উদ্ধৃত করা হলো না। কোনো তাফসীর এ বর্ণনাগুলোর মান নির্ধারণ করেনি, আর নামের ব্যাপারেও এগুলো একমত নয়। সহীহ গ্রন্থে থাকা একমাত্র বিবরণ, মুসলিমেরটি, কারও নামই বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent Down Then, or Recited Then",
          "bn": "তখন নাযিল, নাকি তখন তিলাওয়াত"
        },
        "p": [
          {
            "en": "Al-Qurtubi, on 9:19, finds a difficulty in Muslim's report. Its sequence implies the passage came down when Muslims disagreed over the best deed, yet the close of 9:19, Allah does not guide the wrongdoing people, would not fit them; he takes the plain sense to be a refutation of the polytheists' boast. His way out: some narrator was loose in saying so Allah sent down. The Prophet ﷺ recited the verse to Umar when he asked, and the narrator thought it came down then.",
            "bn": "কুরতুবী ৯:১৯-এর আলোচনায় মুসলিমের বর্ণনায় একটা জটিলতা দেখেন। বর্ণনার ধারা থেকে মনে হয়, সবচেয়ে উত্তম আমল নিয়ে মুসলমানদের মতভেদের সময় অংশটি নাযিল হয়েছিল। অথচ ৯:১৯-এর শেষ কথা, আল্লাহ যালিম সম্প্রদায়কে হিদায়াত দেন না, তাদের সঙ্গে খাপ খায় না। তাঁর মতে অংশটির বাহ্যিক অর্থ মুশরিকদের গর্বের খণ্ডন। সমাধান হিসেবে তিনি বলেন, 'তখন আল্লাহ নাযিল করলেন' কথাটায় কোনো বর্ণনাকারী শিথিলতা করেছেন। উমর প্রশ্ন করলে নবী ﷺ তাঁকে আয়াতটি পড়ে শোনান, আর বর্ণনাকারী ভেবেছেন তখনই তা নাযিল হলো।"
          },
          {
            "en": "On that reading the Prophet ﷺ used a verse already revealed to show jihad better than what the other two said. Al-Qurtubi then meets the next objection, that rulings for Muslims are drawn from a verse about disbelievers. That is not far-fetched, he says, citing Umar (RA) declining fine food because of 46:20, you exhausted your good things in your worldly life, with no Companion objecting. At-Tabari and Ibn Kathir carry Muslim's report as the occasion without raising the difficulty. The difference stands.",
            "bn": "এ ব্যাখ্যায় নবী ﷺ আগে নাযিল হওয়া একটি আয়াত দিয়ে দেখিয়ে দেন যে অন্য দুজনের কথার চেয়ে জিহাদ উত্তম। এরপর কুরতুবী পরের আপত্তির জবাব দেন: কাফিরদের নিয়ে নাযিল হওয়া আয়াত থেকে মুসলমানদের জন্য বিধান বের করা হচ্ছে কেন? তাঁর মতে এটা অসম্ভব কিছু নয়। উদাহরণ হিসেবে আনেন উমর (রাঃ)-কে, যিনি ৪৬:২০ আয়াতের কারণে ভালো খাবার থেকে বিরত থাকতেন: তোমরা দুনিয়ার জীবনেই তোমাদের ভালো জিনিসগুলো শেষ করে ফেলেছ। আয়াতটি কাফিরদের সম্পর্কে, তবু কোনো সাহাবী আপত্তি করেননি। তাবারী আর ইবন কাসীর জটিলতার প্রশ্ন না তুলেই মুসলিমের বর্ণনাকে নাযিলের প্রেক্ষাপট হিসেবে এনেছেন। মতপার্থক্যটি রয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Rank Among the Promised",
          "bn": "প্রতিশ্রুতির ভেতরেও স্তর"
        },
        "p": [
          {
            "en": "The sentence runs on. 9:21: their Lord gives them glad tidings of mercy from Him, of approval, and of gardens with lasting bliss; at-Tabari glosses the mercy as His sparing them punishment and the approval as His being pleased with their obedience. 9:22 adds that they abide there forever, and with Allah is a great reward. Then 9:24, which has its own page, turns the ranking inward, to what a person loves more than Allah, His Messenger ﷺ and striving in His way.",
            "bn": "বাক্যটি এখানেই থামে না। ৯:২১ বলে: তাদের রব তাদের সুসংবাদ দেন নিজের রহমতের, সন্তুষ্টির, আর এমন জান্নাতের, যেখানে আছে স্থায়ী নিয়ামত। তাবারীর ব্যাখ্যায় রহমত মানে শাস্তি থেকে রেহাই, আর সন্তুষ্টি মানে তাদের আনুগত্যে তিনি খুশি। ৯:২২ যোগ করে, সেখানে তারা চিরকাল থাকবে, আর আল্লাহর কাছে আছে মহাপুরস্কার। এরপর ৯:২৪, যার আলাদা পাতা আছে, এই স্তরবিন্যাসকে মানুষের ভেতরের দিকে ফেরায়: আল্লাহ, তাঁর রাসূল ﷺ আর তাঁর পথে জিহাদের চেয়ে মানুষ কী বেশি ভালোবাসে।"
          },
          {
            "en": "A'zamu darajatan appears once more in the Qur'an, at 57:10: whoever spent before the conquest and fought is not equal to the rest; those are greater in rank than those who spent afterward and fought, and to each Allah has promised the best. 4:95 likewise ranks those who strive with wealth and lives a degree above believers who stay home without impairment, promising the best to each. Among believers, rank is a ladder, not a door. For the polytheists of 9:19 there was no ladder: Allah, says at-Tabari, accepts no deed without faith in Him and the Last Day.",
            "bn": "আ'জামু দারাজাতান কথাটি কুরআনে আরেকবার এসেছে, ৫৭:১০ আয়াতে: তোমাদের মধ্যে যে বিজয়ের আগে খরচ করেছে আর লড়াই করেছে, সে অন্যদের সমান নয়। যারা পরে খরচ করেছে আর লড়াই করেছে, তাদের চেয়ে ওরা মর্যাদায় বড়, তবে আল্লাহ সবাইকেই কল্যাণের প্রতিশ্রুতি দিয়েছেন। ৪:৯৫ আয়াতও জান-মাল দিয়ে জিহাদকারীদের এক স্তর উপরে রাখে সেই মু'মিনদের চেয়ে, যারা কোনো অক্ষমতা ছাড়াই ঘরে বসে থাকে, আর সেখানেও সবার জন্য কল্যাণের প্রতিশ্রুতি আছে। তাহলে মু'মিনদের মধ্যে মর্যাদা সিঁড়ির মতো, দরজার মতো নয়। কিন্তু ৯:১৯-এর মুশরিকদের বেলায় কোনো সিঁড়িই ছিল না। তাবারী ব্যাখ্যা করেন, আল্লাহ ও শেষ দিনে ঈমান ছাড়া আল্লাহ কোনো আমলই কবুল করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "What I Am Proudest Of",
          "bn": "আমার গর্বের জায়গাটা কোথায়"
        },
        "p": [
          {
            "en": "Read with these reports, the verse is less about who holds the key than about what rank rests on. The custodian, the water-giver and the man of jihad each had something real to point at, and the verse takes the key and the water from nobody. It says the standing that counts with Allah follows faith and what that faith was willing to cost. As-Sa'di leaves the road open: success belongs to whoever has their qualities and takes on their character.",
            "bn": "এ বর্ণনাগুলোর সঙ্গে মিলিয়ে পড়লে বোঝা যায়, চাবি কার হাতে, আয়াতের মূল কথা সেটা নয়। মূল কথা হলো, মর্যাদা কিসের উপর দাঁড়িয়ে। তাবারীর কাঠামোয় তত্ত্বাবধায়ক, পানি পান করানোর লোক আর জিহাদের মানুষ, প্রত্যেকেরই দেখানোর মতো সত্যিকারের কিছু ছিল। আয়াতটি কারও হাত থেকে চাবি বা পানির দায়িত্ব কেড়ে নেয়নি। শুধু বলেছে, আল্লাহর কাছে যে মর্যাদা গণ্য, তা আসে ঈমান থেকে, আর সেই ঈমান কতটা খরচ মেনে নিতে রাজি ছিল তা থেকে। সা'দীর ব্যাখ্যা পথটা খোলাই রাখে: সফলতা তার, যার মধ্যে এদের গুণ আছে আর যে এদের চরিত্র নিজের মধ্যে গড়ে তোলে।"
          },
          {
            "en": "A plain word is needed on what the verse does not do. Its verbs describe what the first believers did in their own hour, as at-Tabari's glosses set it: leaving their people's homes and striving against the polytheists who opposed them. The verse and its reports describe what the text describes. They license nothing against any living person or community, and they make no reader the judge of whose rank is greater; the verse places that ranking 'inda Allah, with Him.",
            "bn": "আয়াতটি কী করে না, সে কথাও সোজাসুজি বলা দরকার। তাবারীর ব্যাখ্যা অনুযায়ী এর ক্রিয়াগুলো প্রথম যুগের মু'মিনদের কাজের বর্ণনা: নিজেদের সময়ে তারা গোত্রের ঘরবাড়ি ছেড়েছিলেন, আর যে মুশরিকরা তাদের বিরোধিতা করেছিল, তাদের বিরুদ্ধে জিহাদ করেছিলেন। আয়াত আর তার আশপাশের বর্ণনাগুলো শুধু সেটুকুই বর্ণনা করে, যা পাঠে আছে। আজকের কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এগুলো কিছুরই অনুমতি দেয় না। কার মর্যাদা বড়, সে বিচারের ভারও কোনো পাঠকের হাতে তুলে দেয় না। আয়াতটি সেই স্তরবিন্যাস রেখেছে ইনদাল্লাহ, আল্লাহর কাছে, আর সেখানেই রেখে দিয়েছে।"
          },
          {
            "en": "What it leaves a reader with is a question about pride. The three men by the pulpit were all believers, each naming the deed he loved best. Which would I have named: the one that cost me most, or the one most easily seen? A sentence in the verse's own words may be asked, claimed as no more and not as a Sunnah du'a: O Allah, make me among those greater in rank with You, and among the winners.",
            "bn": "শেষ পর্যন্ত আয়াতটি পাঠকের হাতে গর্ব নিয়ে একটা প্রশ্ন রেখে যায়। মিম্বারের পাশের তিনজনই ছিলেন মু'মিন, আর প্রত্যেকে নিজের সবচেয়ে প্রিয় আমলের নাম বলেছিলেন। আমি হলে কোন আমলের নাম বলতাম? সেটা কি আমার সবচেয়ে বেশি খরচের আমল, নাকি সবচেয়ে সহজে চোখে পড়ার মতো আমল? আয়াতের নিজের শব্দ দিয়ে একটি বাক্য চাওয়া যায়, তবে এটা সুন্নাহর কোনো দোয়া নয়, এর বেশি কিছু দাবিও নেই: হে আল্লাহ, আমাকে তাদের অন্তর্ভুক্ত করুন, যারা আপনার কাছে মর্যাদায় বড়, আর যারা সফল।"
          }
        ]
      }
    ]
  },
  "9:24": {
    "sections": [
      {
        "h": {
          "en": "Said to Those Who Stayed",
          "bn": "যারা পিছনে রয়ে গেল, তাদের প্রতি"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan, and this verse follows a hard prohibition. 9:23 tells the believers not to take their fathers or brothers as allies if those men preferred disbelief over belief, and calls whoever does so a wrongdoer. Ibn Kathir, on that verse, brings 58:22 alongside it, that you will not find people who believe in Allah and the Last Day having affection for those who oppose Allah and His Messenger ﷺ even if they were their fathers or their sons. Our verse then supplies the reason underneath both.",
            "bn": "সূরা তাওবা মাদানী, আর এ আয়াত আসে একটি কঠিন নিষেধের পরে। ৯:২৩ আয়াত মু'মিনদের বলে, তোমাদের পিতা বা ভাইয়েরা যদি ঈমানের চেয়ে কুফরকে বেশি পছন্দ করে, তবে তাদের বন্ধু হিসেবে গ্রহণ কোরো না; আর যে তা করে, তাকে বলে জালিম। ইবনু কাসীর সেই আয়াতের সঙ্গে ৫৮:২২ আয়াত মিলিয়ে আনেন: তুমি এমন কোনো সম্প্রদায় পাবে না, যারা আল্লাহ ও শেষ দিবসে ঈমান রাখে অথচ আল্লাহ ও তাঁর রাসূলের ﷺ বিরোধীদের ভালোবাসে, তারা তাদের পিতা বা সন্তান হলেও। এরপর আমাদের আয়াত বলে দেয় দুটোর পেছনের কারণ।"
          },
          {
            "en": "At-Tabari reads the address narrowly and it changes the scene. He takes it as spoken to those who had stayed behind from the emigration to the abode of Islam and remained in the abode of shirk: if remaining with your fathers and sons and brothers and wives and kin, and wealth you have earned, and a trade whose decline you fear through leaving your town, and dwellings you are pleased with and so have settled in, is more beloved to you than emigrating to Allah and His Messenger ﷺ. On that reading the eight things are not abstractions. They are the furniture of a life somebody would not leave.",
            "bn": "তাবারী সম্বোধনটিকে সীমিত অর্থে পড়েন, আর তাতে পুরো দৃশ্যটাই বদলে যায়। তাঁর মতে কথাগুলো বলা হয়েছে তাদের, যারা হিজরত করে ইসলামের দেশে না গিয়ে শিরকের দেশেই থেকে গিয়েছিল: পিতা, সন্তান, ভাই, স্ত্রী আর গোষ্ঠীর সঙ্গে থেকে যাওয়া, তোমাদের উপার্জিত সম্পদ, শহর ছেড়ে গেলে যে ব্যবসা মন্দা হওয়ার ভয় কর, আর যে বাড়িঘর তোমাদের পছন্দ বলে সেখানে থিতু হয়েছ, এসব যদি তোমাদের কাছে আল্লাহ ও তাঁর রাসূলের ﷺ দিকে হিজরতের চেয়ে বেশি প্রিয় হয়। এভাবে পড়লে আটটি জিনিস বিমূর্ত কিছু নয়; এগুলো এমন এক জীবনের আসবাবপত্র, যা ছেড়ে কেউ যেতে চায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Eight Against Three",
          "bn": "আটের বিপরীতে তিন"
        },
        "p": [
          {
            "en": "The scale is built plainly. Eight things on one side: fathers, sons, brothers, wives, kin, wealth, trade, dwellings. Three on the other: Allah, His Messenger ﷺ, and striving in His way. Not one of the eight is unlawful, and several are things a man is obliged to provide for and protect, which is what makes the verse difficult. It does not oppose good things to bad ones. It orders good things against better ones and asks what happens when they pull apart.",
            "bn": "পাল্লাটা সাজানো সোজাসাপটা। এক পাশে আটটি জিনিস: পিতা, সন্তান, ভাই, স্ত্রী, গোষ্ঠী, সম্পদ, ব্যবসা, বাড়িঘর। অন্য পাশে তিনটি: আল্লাহ, তাঁর রাসূল ﷺ, আর তাঁর পথে জিহাদ। আটটির একটিও হারাম নয়; বরং কয়েকটির ভরণপোষণ আর হেফাজত মানুষের উপর ফরজ। এ কারণেই আয়াতটি কঠিন। আয়াত ভালোকে মন্দের বিপরীতে রাখে না; ভালো আর আরও ভালোর মধ্যে আগে-পরে ঠিক করে দেয়, তারপর জিজ্ঞেস করে, দুটো যখন দুদিকে টানে তখন কী হয়।"
          },
          {
            "en": "Two of the eight carry their own reasons in their wording. At-Tabari glosses iqtaraftumuha as wealth you have earned, and as-Sa'di draws the point out: He singled it out for mention because such wealth is more desired by its owner, and its owner is more attached to it than one to whom wealth comes without toil or effort. And a trade whose decline you fear names a fear rather than a loss. Nothing has failed yet; it is the possibility that is doing the holding.",
            "bn": "আটটির মধ্যে দুটির শব্দেই তাদের কারণ লুকিয়ে আছে। তাবারী ইকতারাফতুমূহার অর্থ করেন, তোমাদের উপার্জিত সম্পদ; আর সা'দী বিষয়টি খুলে বলেন: আল্লাহ এ সম্পদের কথা আলাদা করে বলেছেন, কারণ এমন সম্পদের প্রতি মালিকের টান বেশি; বিনা খাটুনিতে যার হাতে সম্পদ আসে, তার চেয়ে এ মালিক নিজের সম্পদ বেশি আঁকড়ে ধরে। আর যে ব্যবসা মন্দা হওয়ার ভয় কর, এ কথায় আছে একটি ভয়, কোনো লোকসান নয়। এখনো কিছুই ডোবেনি; মানুষকে আটকে রাখছে কেবল সম্ভাবনাটুকু।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di Widens the List",
          "bn": "সা'দী তালিকাটি বাড়িয়ে দেন"
        },
        "p": [
          {
            "en": "As-Sa'di will not let the eight be read as a closed inventory. Fathers, he notes, and the mothers are like them; brothers in lineage and in company; kin meaning your relatives generally. On the trade he opens it as wide as it will go: this includes all kinds of trades and earnings, goods of trade, prices, vessels, weapons, wares, grains, crops, cattle and other than that. And dwellings you are pleased with, he says, for their beauty and their ornament and their agreeing with your desires.",
            "bn": "সা'দী আটটিকে বন্ধ তালিকা হিসেবে পড়তে দেন না। তিনি বলেন, পিতার কথা এসেছে, আর মায়েরাও তাদের মতোই; ভাই মানে বংশের ভাই, সঙ্গী-সাথি ভাইও; আর গোষ্ঠী মানে সাধারণভাবে সব আত্মীয়স্বজন। ব্যবসার কথাটিকে তিনি যতদূর সম্ভব বিস্তৃত করেন: এর মধ্যে আছে সব ধরনের ব্যবসা ও উপার্জন, ব্যবসার মাল, দাম, পাত্র, অস্ত্র, পণ্যসামগ্রী, শস্য, ফসল, গবাদি পশু, এবং আরও যা আছে। আর যে বাড়িঘর তোমাদের পছন্দ, তিনি বলেন, তা পছন্দের কারণ এর সৌন্দর্য, সাজসজ্জা আর মনের চাহিদার সঙ্গে মিলে যাওয়া।"
          },
          {
            "en": "Then he states the verdict in three words where the verse takes a clause: if these things are more beloved to you than Allah and His Messenger and striving in His way, then you are transgressors, wrongdoers. And he reads the imperative to wait as waiting for something specific, the punishment that will befall you, until Allah brings His command, which has no averting. The closing clause he takes as a definition of the fasiq: those who leave Allah's obedience, who put something of these mentioned things ahead of the love of Allah.",
            "bn": "আয়াত যে কথা একটি বাক্যাংশে বলে, সা'দী সেই রায় দেন অল্প কয়েকটি শব্দে: এসব জিনিস যদি তোমাদের কাছে আল্লাহ, তাঁর রাসূল ﷺ আর তাঁর পথে জিহাদের চেয়ে বেশি প্রিয় হয়, তবে তোমরা ফাসিক, জালিম। অপেক্ষা করার হুকুমটিকে তিনি পড়েন নির্দিষ্ট একটি জিনিসের অপেক্ষা হিসেবে: তোমাদের উপর যে শাস্তি নেমে আসবে, যতক্ষণ না আল্লাহ তাঁর হুকুম নিয়ে আসেন, যা কেউ ফেরাতে পারে না। আর শেষ কথাটিকে তিনি ফাসিকের সংজ্ঞা হিসেবে ধরেন: যারা আল্লাহর আনুগত্য ছেড়ে বেরিয়ে যায়, যারা উল্লেখ করা এসব জিনিসের কোনো একটিকে আল্লাহর ভালোবাসার আগে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Until Allah Brings It",
          "bn": "যতক্ষণ না আল্লাহ তা আনেন"
        },
        "p": [
          {
            "en": "On what the command was, at-Tabari is concrete where as-Sa'di is general. His gloss of wait until Allah brings His command is: until Allah brings the conquest of Makkah, and he carries the same from Mujahid through two chains, the conquest, the conquest of Makkah. So the thing the delayers were told to sit and wait for turned out to be the removal of the very reason they had given for staying: the city they did not want to leave was opened, and the trade they feared for was no longer in enemy hands.",
            "bn": "হুকুমটা কী ছিল, এ ব্যাপারে সা'দী সাধারণ কথা বলেন, তাবারী নির্দিষ্ট করে বলেন। অপেক্ষা কর যতক্ষণ না আল্লাহ তাঁর হুকুম নিয়ে আসেন, এর ব্যাখ্যায় তিনি লেখেন: যতক্ষণ না আল্লাহ মক্কা বিজয় এনে দেন। মুজাহিদ থেকেও তিনি দুটি সূত্রে একই কথা আনেন: বিজয়, অর্থাৎ মক্কা বিজয়। তাহলে পিছিয়ে থাকা লোকদের যে জিনিসের জন্য বসে অপেক্ষা করতে বলা হয়েছিল, শেষে দেখা গেল সেটাই তাদের থেকে যাওয়ার কারণটা দূর করে দিল: যে শহর তারা ছাড়তে চায়নি, সেই শহরই মুসলিমদের হাতে এল, আর যে ব্যবসা নিয়ে তাদের ভয় ছিল, তা আর শত্রুর হাতে রইল না।"
          },
          {
            "en": "At-Tabari's gloss of the last clause keeps it practical rather than metaphysical: Allah does not grant success to good to those who leave His obedience and are in disobedience to Him. The sentence is not about a door being shut on them for ever; it is about what guidance is not given to a man for as long as he is in that state. And the verse's own imperative leaves the state open, because waiting is something a person can stop doing.",
            "bn": "শেষ কথাটির ব্যাখ্যায় তাবারী একে তত্ত্বের দিকে নেন না, রাখেন বাস্তব জীবনের মধ্যে: যারা আল্লাহর আনুগত্য ছেড়ে বেরিয়ে যায় আর তাঁর নাফরমানিতে লেগে থাকে, আল্লাহ তাদের ভালো কাজের তাওফীক দেন না। বাক্যটি বলছে না যে তাদের জন্য দরজা চিরকালের মতো বন্ধ; বলছে, মানুষ যতক্ষণ ওই অবস্থায় থাকে, ততক্ষণ কোন হিদায়াত থেকে সে বঞ্চিত থাকে। আর আয়াতের নিজের হুকুমই বুঝিয়ে দেয়, অবস্থাটা চিরস্থায়ী নয়, কারণ অপেক্ষা করা এমন কাজ, যা মানুষ চাইলে থামাতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Measure in a Hadith",
          "bn": "হাদিসে সেই মাপকাঠি"
        },
        "p": [
          {
            "en": "The Sunnah states the same measure in one line and makes it a condition of faith rather than a counsel of excellence. Sahih al-Bukhari 15 has from Anas (RA) that the Prophet ﷺ said: none of you will have faith until he loves me more than his father, his children and all mankind. Two of the eight items in our verse appear there by name and a third phrase covers everyone else, and the standard is put where the verse puts it, not at the level of feeling but at the level of ranking.",
            "bn": "সুন্নাহ একই মাপকাঠি এক লাইনে বলে দেয়, আর একে শুধু উঁচু স্তরের লোকদের উপদেশ নয়, ঈমানের শর্ত বানায়। সহীহ বুখারীর ১৫ নম্বর হাদিসে আনাস (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: তোমাদের কেউ মু'মিন হবে না, যতক্ষণ না আমি তার কাছে তার পিতা, তার সন্তান আর সব মানুষের চেয়ে বেশি প্রিয় হই। আমাদের আয়াতের আটটি জিনিসের দুটি সেখানে নাম ধরে এসেছে, আর তৃতীয় কথাটি বাকি সবাইকে শামিল করে। মাপকাঠিও রাখা হয়েছে সেখানেই, যেখানে আয়াত রেখেছে: অনুভূতির স্তরে নয়, অগ্রাধিকারের স্তরে।"
          },
          {
            "en": "As-Sa'di draws the conclusion for both texts together, and it is the largest claim he makes anywhere on this verse: this noble verse is the greatest proof of the obligation of loving Allah and His Messenger ﷺ, and of giving that love precedence over the love of everything, and of the severe threat against whoever has any of these mentioned things more beloved to him than Allah and His Messenger and striving in His way. Love, in that reading, is a duty with an order in it and not only a feeling that visits.",
            "bn": "সা'দী দুটি পাঠ মিলিয়ে সিদ্ধান্ত টানেন, আর এ আয়াত নিয়ে তাঁর সবচেয়ে বড় দাবিটাই এটি: এ মহান আয়াত সবচেয়ে বড় দলিল যে আল্লাহ ও তাঁর রাসূলকে ﷺ ভালোবাসা ওয়াজিব, সব কিছুর ভালোবাসার উপরে এ ভালোবাসাকে স্থান দেওয়া ওয়াজিব; আর যার কাছে উল্লেখ করা এসব জিনিসের কোনো একটি আল্লাহ, তাঁর রাসূল ﷺ আর তাঁর পথে জিহাদের চেয়ে বেশি প্রিয়, তার জন্য আছে কঠিন হুঁশিয়ারি। এ পাঠে ভালোবাসা কেবল মাঝে মাঝে জেগে ওঠা অনুভূতি নয়; এটি এমন এক দায়িত্ব, যার ভেতরে আগে-পরের একটা ক্রম আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses on Ranking Love",
          "bn": "ভালোবাসার ক্রম নিয়ে আয়াত"
        },
        "p": [
          {
            "en": "2:165 states the principle the verse is testing: among people are those who take others as equals to Allah and love them as Allah should be loved, but those who believe are stronger in love for Allah. 3:14 lists the same pull with different furniture, women and sons and heaped-up gold and silver and branded horses and cattle and tilled land, and calls it the enjoyment of worldly life. The two together show that the Quran treats this as a matter of degree and direction rather than of permission.",
            "bn": "আয়াত যে নীতির পরীক্ষা নিচ্ছে, তা বলে দেয় ২:১৬৫ আয়াত: মানুষের মধ্যে কেউ কেউ আল্লাহ ছাড়া অন্যদের তাঁর সমকক্ষ বানায়, আর আল্লাহকে যেমন ভালোবাসা উচিত, তেমন করে তাদের ভালোবাসে; কিন্তু যারা ঈমান এনেছে, আল্লাহর প্রতি তাদের ভালোবাসা আরও গভীর। ৩:১৪ আয়াত একই টানের কথা বলে অন্য জিনিসপত্রের তালিকা দিয়ে: নারী, সন্তান, স্তূপ করা সোনা-রুপা, চিহ্নিত ঘোড়া, গবাদি পশু আর খেতখামার; আর এসবকে বলে দুনিয়ার জীবনের ভোগের সামগ্রী। দুটো মিলিয়ে দেখা যায়, কুরআন একে অনুমতির প্রশ্ন হিসেবে দেখে না, দেখে মাত্রা আর অভিমুখের প্রশ্ন হিসেবে।"
          },
          {
            "en": "63:9 turns it into an instruction, that your wealth and your children must not divert you from the remembrance of Allah, and names the ones who let that happen the losers. 64:15 gives the same two items their status, that your wealth and your children are but a trial, with a great reward kept with Allah. And 58:22, which Ibn Kathir brings to the verse before ours, describes the people who passed this test with faith written in their hearts.",
            "bn": "৬৩:৯ আয়াতে এটাই নির্দেশ হয়ে আসে: তোমাদের সম্পদ আর সন্তান যেন তোমাদের আল্লাহর জিকির থেকে উদাসীন না করে; আর যারা এমন হতে দেয়, আয়াত তাদের বলে ক্ষতিগ্রস্ত। ৬৪:১৫ আয়াত এ দুটি জিনিসের আসল অবস্থান বলে দেয়: তোমাদের সম্পদ আর সন্তান তো কেবল পরীক্ষা, আর আল্লাহর কাছে আছে মহা প্রতিদান। আর ৫৮:২২ আয়াত, যা ইবনু কাসীর আমাদের আগের আয়াতের সঙ্গে আনেন, সেই লোকদের বর্ণনা দেয়, যারা এ পরীক্ষায় উতরে গেছে, যাদের অন্তরে আল্লাহ ঈমান লিখে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ordering What You Love",
          "bn": "প্রিয় জিনিসের ক্রম ঠিক করা"
        },
        "p": [
          {
            "en": "The practical force of the verse is that it never asks anyone to love less. It asks for an order, and an order only shows itself when two loves pull in different directions, which is rarely and not on an ordinary day. That is why the honest way to use this verse is not to search one's feelings but to look at decisions already made: the job kept, the move refused, the silence held at a family table, the prayer that lost its slot in a week that had room for everything else.",
            "bn": "কাজের বেলায় আয়াতটির জোর এখানে: কাউকে সে কম ভালোবাসতে বলে না। সে চায় ভালোবাসার একটা সারি, কোনটা আগে আর কোনটা পরে। আর সেই সারি ধরা পড়ে কেবল তখন, যখন দুটি ভালোবাসা দুদিকে টানে; এমনটা ঘটে কালেভদ্রে, সাধারণ দিনে ঘটে না। তাই এ আয়াত কাজে লাগানোর সৎ উপায় নিজের মনের অনুভূতি হাতড়ানো নয়, বরং আগেই নেওয়া সিদ্ধান্তগুলোর দিকে তাকানো: যে চাকরিটা ধরে রেখেছেন, যেখানে চলে যাওয়ার কথা ছিল অথচ যাননি, পরিবারের আসরে যেখানে চুপ করে থেকেছেন, আর যে সপ্তাহে বাকি সবকিছুর জন্য সময় ছিল, সেই সপ্তাহে যে নামাজটা নিজের সময় হারিয়েছে।"
          },
          {
            "en": "The trade clause is the most modern-sounding thing in the list, because it names a fear about the future rather than a present loss. Nothing had gone wrong for the people it describes; they were holding on because something might. Anyone who has stayed in a wrong arrangement because of what leaving might cost has met the verse at exactly that point, and the verse's own answer to it is the one at-Tabari records: what they were told to wait for arrived, and it took their reason away.",
            "bn": "তালিকায় সবচেয়ে আধুনিক শোনায় ব্যবসার কথাটা, কারণ এতে আছে ভবিষ্যতের ভয়, এখনকার কোনো ক্ষতি নয়। যাদের কথা বলা হচ্ছে, তাদের কিছুই তখনো খারাপ হয়নি; তারা আঁকড়ে ধরে ছিল, কারণ খারাপ হতে পারে। ছেড়ে গেলে কী খোয়াতে হবে, সেই ভয়ে যে মানুষ কোনো ভুল ব্যবস্থায় আটকে থেকেছেন, আয়াতের সঙ্গে তাঁর দেখা ঠিক এই জায়গাতেই। আর এ ভয়ের জবাব আয়াতেই আছে, তাবারী যেমনটা লিখে রেখেছেন: যার জন্য তাদের অপেক্ষা করতে বলা হয়েছিল, তা এসে গেল, আর এসে কেড়ে নিল সেই জিনিসটাই, যার জন্য তারা থেকে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for the Right Order",
          "bn": "ঠিক সারিটা চেয়ে নেওয়া"
        },
        "p": [
          {
            "en": "The verse gives no supplication and its imperative is a warning rather than a prayer, so what belongs here is the thing the Quran does put in a believer's mouth about love. 2:165 names the mark of those who pass, stronger in love for Allah, and it is that strength, not the removal of any other affection, that a person would ask for. The eight things on the scale are meant to be kept, provided for and enjoyed; only their order is at issue.",
            "bn": "আয়াতে কোনো দোয়া নেই, আর এর আদেশটাও দোয়া নয়, হুঁশিয়ারি। তাই এখানে মানায় সেই কথা, যা ভালোবাসা নিয়ে কুরআন নিজেই মু'মিনের মুখে তুলে দিয়েছে। ২:১৬৫ আয়াত উতরে যাওয়া লোকদের চিহ্ন বলে দেয়: আল্লাহর প্রতি ভালোবাসায় তারা আরও মজবুত। মানুষ চাইবে এই মজবুতিটাই, অন্য কোনো টান মুছে ফেলা নয়। পাল্লার ওই আটটি জিনিস রেখে দেওয়ার জন্যই; এদের দেখাশোনা করতে হবে, এদের নিয়ে আনন্দও করা যাবে। প্রশ্ন কেবল কোনটা আগে, কোনটা পরে।"
          },
          {
            "en": "A sentence in this verse's own vocabulary can be added and claimed as no more than that: O Allah, make Yourself and Your Messenger ﷺ more beloved to me than the eight things You named, without taking one of them from me. It is assembled from the verse's own scale, and it is not a Sunnah du'a. The hadith quoted above is a statement about faith rather than a prayer, and is to be carried as a measure.",
            "bn": "এ আয়াতের নিজের শব্দ দিয়ে একটা বাক্য যোগ করা যায়, তবে এর বেশি কিছু বলে দাবি করা যাবে না: হে আল্লাহ, আপনি যে আটটি জিনিসের নাম নিয়েছেন, সেগুলোর চেয়ে আপনাকে আর আপনার রাসূলকে ﷺ আমার কাছে বেশি প্রিয় করে দিন, আর ওগুলোর একটিও আমার কাছ থেকে কেড়ে না নিয়েই। বাক্যটি আয়াতের নিজের পাল্লা থেকেই গড়া; এটা সুন্নাহর দোয়া নয়। উপরে যে হাদিসটি এসেছে, সেটা দোয়া নয়, ঈমান নিয়ে একটি কথা; ওটাকে সঙ্গে রাখতে হবে মাপকাঠি হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About the Eight",
          "bn": "আটটি নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Of the eight, which one is mine? Not the one I would defend in an argument, but the one that actually decides how my week is spent. Every item on the list is legitimate, so have I been judging my attachments by whether they are permitted rather than by where they stand in the order? And the verse names a trade whose decline is feared rather than one that failed: what am I afraid of losing, and what is that fear already making me do?",
            "bn": "আটটির মধ্যে আমার কোনটা? তর্কের সময় যেটার পক্ষে দাঁড়াই সেটা নয়; আমার সপ্তাহটা কীভাবে কাটবে, আসলে যেটা তা ঠিক করে দেয়, সেটা। তালিকার প্রতিটি জিনিসই বৈধ। তাহলে কি আমি নিজের টানগুলো বিচার করে এসেছি শুধু জায়েজ কি না তা দেখে, সারিতে কোনটা কোথায় আছে তা দেখে নয়? আর আয়াত এমন ব্যবসার কথা বলে, যার মন্দার ভয় আছে, যে ব্যবসা ডুবে গেছে তার নয়। আমি কী হারানোর ভয় করি, আর সেই ভয় এখনই আমাকে দিয়ে কী করিয়ে নিচ্ছে?"
          },
          {
            "en": "Two more. Those who fail the test are told to wait, and what they were waiting for arrived as the loss of the thing they had stayed for: what am I waiting for, and would I recognise it if it came in that shape? And nothing in the verse asks me to feel less for anyone, so what would change tomorrow if the order were put right and every affection left exactly as it is?",
            "bn": "আরও দুটি প্রশ্ন। যারা পরীক্ষায় ফেল করে, তাদের অপেক্ষা করতে বলা হয়; আর যার অপেক্ষায় তারা ছিল, তা এল ঠিক সেই জিনিস হারানোর রূপে, যার জন্য তারা থেকে গিয়েছিল। আমি কীসের অপেক্ষায় আছি? সেটা যদি ওই রূপে আসে, আমি কি চিনতে পারব? আর আয়াতের কোথাও আমাকে কারও প্রতি টান কমাতে বলা হয়নি। তাহলে প্রতিটি টান যেমন আছে তেমন রেখে শুধু সারিটা ঠিক করে নিলে কাল থেকে কী বদলাত?"
          }
        ]
      }
    ]
  },
  "9:26": {
    "sections": [
      {
        "h": {
          "en": "After the Wide Earth Narrowed",
          "bn": "প্রশস্ত পৃথিবী যখন সংকীর্ণ"
        },
        "p": [
          {
            "en": "Thumma anzala Allahu sakinatahu: then Allah sent down His sakinah. It cannot be read apart from 9:25, where the believers are reminded that Allah had helped them in many places, and on the day of Hunayn, when their great number pleased them and availed them nothing, the earth with all its breadth grew narrow for them and they turned back in retreat. At-Tabari carries that on: then, after the earth had closed in on you and you had turned your backs to the enemy, Allah lifted the trial that had come down on you by sending down the sakinah. Al-Baghawi glosses thumma in two words: after the rout.",
            "bn": "সুম্মা আনযালাল্লাহু সাকীনাতাহু: তারপর আল্লাহ তাঁর সাকীনা নাজিল করলেন। আগের আয়াত বাদ দিয়ে এ আয়াত পড়া যায় না। ৯:২৫ আয়াতে মুমিনদের মনে করিয়ে দেওয়া হয়েছে, আল্লাহ বহু জায়গায় তাদের সাহায্য করেছেন, হুনায়নের দিনেও। সেদিন সংখ্যার আধিক্য তাদের মুগ্ধ করেছিল, অথচ তা কোনো কাজে আসেনি। এত প্রশস্ত পৃথিবী তাদের জন্য সংকীর্ণ হয়ে গিয়েছিল, আর তারা পিঠ ফিরিয়ে পালিয়েছিল। তাবারী সেই কথাটাই টেনে আনেন নিজের ব্যাখ্যায়। পৃথিবী যখন তোমাদের উপর সংকীর্ণ হয়ে এল আর তোমরা শত্রুর দিকে পিঠ ফেরালে, তার পর আল্লাহ সাকীনা নাজিল করে তোমাদের উপর নেমে আসা বিপদ সরিয়ে দিলেন। বাগাভী সুম্মা শব্দের ব্যাখ্যা দেন দুই শব্দে: পরাজয়ের পরে।"
          },
          {
            "en": "Ibn Kathir's account, in the abridged English, sets the scene. The battle came after the conquest of Makkah, in Shawwal of the eighth year of the Hijra, in a valley between Makkah and at-Ta'if. Hawazin had gathered under Malik ibn 'Awf, with Thaqif and other clans, and brought their women, children and herds. The Prophet ﷺ marched out with the 10,000 who had come to take Makkah, joined by 2,000 of the newly freed Makkans. Hawazin lay in ambush, and when the Muslims entered the valley early in the morning, arrows and swords fell on them and they gave way.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য ঘটনার পটভূমি সাজিয়ে দেয়। যুদ্ধটা হয়েছিল মক্কা বিজয়ের পর, হিজরি অষ্টম বছরের শাওয়াল মাসে, মক্কা আর তায়েফের মাঝের এক উপত্যকায়। হাওয়াযিন গোত্র মালিক ইবন আওফের নেতৃত্বে জড়ো হয়েছিল। সঙ্গে ছিল সাকীফ আর আরও কয়েকটি গোত্র। তারা নারী, শিশু আর পশুপাল পর্যন্ত সঙ্গে এনেছিল। নবী ﷺ বের হলেন মক্কা বিজয়ে আসা ১০,০০০ সৈন্য নিয়ে, তাদের সঙ্গে যোগ দিল মক্কার সদ্য মুক্তি পাওয়া ২,০০০ লোক। হাওয়াযিন ওত পেতে ছিল। ভোরবেলা মুসলিমরা উপত্যকায় ঢুকতেই তাদের উপর তীর আর তলোয়ার নেমে এল, আর তারা পিছু হটল।"
          }
        ]
      },
      {
        "h": {
          "en": "A White Mule Facing Forward",
          "bn": "সামনে মুখ করা সাদা খচ্চর"
        },
        "p": [
          {
            "en": "Al-Bukhari records the moment (2864), through Abu Ishaq: Somebody asked Al-Bara' bin 'Azib, 'Did you flee deserting Allah's Messenger ﷺ during the battle of Hunain?' Al-Bara' replied, 'But Allah's Messenger ﷺ did not flee. The people of the Tribe of Hawazin were good archers. When we met them, we attacked them, and they fled. When the Muslims started collecting the war booty, the pagans faced us with arrows, but Allah's Messenger ﷺ did not flee. No doubt, I saw him on his white mule and Abu Sufyan was holding its reins and the Prophet ﷺ was saying, I am the Prophet in truth: I am the son of 'Abdul Muttalib.'",
            "bn": "বুখারী মুহূর্তটি বর্ণনা করেছেন (২৮৬৪), আবু ইসহাকের সূত্রে: এক ব্যক্তি বারা ইবন আযিব (রাঃ)-কে জিজ্ঞেস করল, হুনায়নের যুদ্ধে কি আপনারা আল্লাহর রাসূলকে ছেড়ে পালিয়েছিলেন? বারা বললেন, কিন্তু আল্লাহর রাসূল পালাননি। হাওয়াযিন গোত্রের লোকেরা ছিল দক্ষ তীরন্দাজ। আমরা তাদের মুখোমুখি হয়ে আক্রমণ করলাম, তারা পালাল। মুসলিমরা যখন গনীমত কুড়াতে লাগল, মুশরিকরা তীর নিয়ে আমাদের সামনে এসে দাঁড়াল। কিন্তু আল্লাহর রাসূল পালাননি। আমি নিশ্চিতভাবে তাঁকে দেখেছি তাঁর সাদা খচ্চরের পিঠে, আবু সুফিয়ান তার লাগাম ধরে আছেন, আর নবী ﷺ বলছেন: আমি নবী, এতে মিথ্যা নেই; আমি আবদুল মুত্তালিবের সন্তান।"
          },
          {
            "en": "In the Arabic his words are ana an-nabiyyu la kadhib, ana ibnu 'Abd al-Muttalib. Ibn Kathir, in the abridged English, reads the scene: a mule is slow, no mount for a charge or an escape, yet he urged it toward the enemy and called out who he was, so that anyone who did not know him would. Muslim (1775) gives al-'Abbas's own account: he held the bridle to stop the mule going too fast, was told to call the people of the Samura, and when they heard his voice, he says, they came back as cows return to their calves.",
            "bn": "আরবিতে তাঁর কথাটি: আনান নাবিয়্যু লা কাযিব, আনাবনু আবদিল মুত্তালিব। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য দৃশ্যটির অর্থ খুলে দেয়। খচ্চর ধীরগতির বাহন, তা দিয়ে ঝাঁপিয়ে পড়াও যায় না, পালানোও যায় না। তবু তিনি সেটিকে শত্রুর দিকে হাঁকাচ্ছিলেন আর নিজের পরিচয় ঘোষণা করছিলেন, যাতে যে তাঁকে চেনে না সে-ও চিনে নেয়। মুসলিম (১৭৭৫) আব্বাস (রাঃ)-এর নিজের বর্ণনা এনেছেন। খচ্চর যেন বেশি জোরে না ছোটে, সেজন্য তিনি লাগাম টেনে ধরে ছিলেন। তাঁকে বলা হলো সামুরা গাছের লোকদের ডাকতে। তিনি বলেন, তাঁর আওয়াজ শুনে তারা ফিরে এল, যেভাবে গাভী তার বাছুরের কাছে ফিরে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Stillness That Comes Down",
          "bn": "উপর থেকে নামা স্থিরতা"
        },
        "p": [
          {
            "en": "What is the sakinah? At-Tabari calls it security and calm, al-amana wa-t-tuma'nina, and notes that he has already shown it to be a fa'ila form from sukun, stillness. Al-Baghawi gives the same pair and the same derivation. Ibn Kathir glosses it as His calm and His steadiness, tuma'ninatahu wa-thabatahu. The Muyassar is plainest: Allah sent down calm on His Messenger and on the believers, so they held firm.",
            "bn": "সাকীনা জিনিসটা কী? তাবারী বলেন, নিরাপত্তাবোধ আর প্রশান্তি, আল-আমানা ওয়াত-তুমা'নীনা। তিনি মনে করিয়ে দেন, আগেই দেখিয়েছেন শব্দটি সুকূন, মানে স্থিরতা, থেকে গঠিত ফাঈলা রূপ। বাগাভীও একই দুটি শব্দ আর একই উৎস দেন। ইবন কাসীরের ব্যাখ্যায় এর অর্থ আল্লাহর দেওয়া প্রশান্তি আর দৃঢ়তা, তুমা'নীনাতাহু ওয়া সাবাতাহু। মুয়াসসার সবচেয়ে সোজা করে বলে: আল্লাহ তাঁর রাসূল আর মুমিনদের উপর প্রশান্তি নাজিল করলেন, ফলে তারা অটল হয়ে দাঁড়াল।"
          },
          {
            "en": "Al-Qurtubi describes it by its effect: Allah sent down on them what stilled them and took away their fear, until they found the nerve to fight the idolaters after they had turned away. As-Sa'di widens it beyond the battlefield. The sakinah, he says, is what Allah places in hearts at times of turmoil, upheaval and terrifying events, which steadies them, stills them and sets them at rest, and he counts it among Allah's great blessings on His servants. His three words for the occasion are general ones; they fit the valley at Hunayn, and they fit far more than it.",
            "bn": "কুরতুবী সাকীনাকে চেনান তার ফল দিয়ে। আল্লাহ তাদের উপর এমন কিছু নাজিল করলেন যা তাদের শান্ত করল, ভয় দূর করে দিল। শেষে পিঠ ফেরানোর পরও তারা মুশরিকদের বিরুদ্ধে লড়ার সাহস ফিরে পেল। সা'দী একে যুদ্ধক্ষেত্রের বাইরে নিয়ে যান। তাঁর ভাষায়, অস্থিরতা, কাঁপুনি আর ভয়ংকর ঘটনার সময় আল্লাহ হৃদয়ে যা রেখে দেন, যা হৃদয়কে দৃঢ় করে, শান্ত করে, নিশ্চিন্ত করে, সেটাই সাকীনা। তিনি একে বান্দাদের প্রতি আল্লাহর বড় নিয়ামতগুলোর একটি বলে গণ্য করেন। উপলক্ষ বোঝাতে তাঁর তিনটি শব্দই সাধারণ। হুনায়নের উপত্যকায় যেমন খাটে, তার বাইরেও তেমনি খাটে।"
          },
          {
            "en": "The Qur'an uses the same gift elsewhere. In 9:40, on the night of the cave, the sakinah and soldiers you did not see come together again. In 48:26, at al-Hudaybiya, the wording of this verse returns almost exactly: Allah sent down His sakinah upon His Messenger and upon the believers. And 48:4 says what the sakinah is for: He sent it into the hearts of the believers so that they would increase in faith along with their faith, and to Allah belong the soldiers of the heavens and the earth.",
            "bn": "কুরআন একই দান অন্য জায়গাতেও উল্লেখ করেছে। ৯:৪০ আয়াতে গুহার রাতে সাকীনা আর অদেখা বাহিনী আবার একসঙ্গে আসে। ৪৮:২৬ আয়াতে হুদায়বিয়ার দিনে এ আয়াতের শব্দগুলো প্রায় হুবহু ফিরে আসে: আল্লাহ তাঁর রাসূল আর মুমিনদের উপর তাঁর সাকীনা নাজিল করলেন। আর ৪৮:৪ আয়াত জানিয়ে দেয় সাকীনা কিসের জন্য। তিনি তা মুমিনদের হৃদয়ে নাজিল করেছেন, যাতে তাদের ঈমানের সঙ্গে ঈমান আরও বাড়ে। আর আসমান ও জমিনের সব বাহিনী আল্লাহরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Stood, Those Who Ran",
          "bn": "যারা দাঁড়িয়ে, যারা পালিয়ে"
        },
        "p": [
          {
            "en": "Which believers received it? Ibn Kathir reads wa-'ala al-mu'minin as those who were with him, and the abridged English says, who remained with him. He relays from al-Bayhaqi a report in which Ibn Mas'ud says the people turned away from the Prophet ﷺ at Hunayn and he stayed with him among eighty men of the Muhajirun and the Ansar, who went forward and did not turn their backs, and that these are the ones on whom Allah sent down the sakinah. Ibn Kathir adds that Ahmad has it in his Musnad, and gives no grading.",
            "bn": "সাকীনা কোন মুমিনদের উপর নামল? ইবন কাসীর ওয়া আলাল মু'মিনীন বলতে বোঝেন যারা তাঁর সঙ্গে ছিল। সংক্ষিপ্ত ইংরেজি ভাষ্যে আছে, যারা তাঁর সঙ্গে থেকে গিয়েছিল। তিনি বায়হাকী থেকে একটি বর্ণনা আনেন। তাতে ইবন মাসঊদ (রাঃ) বলেন, হুনায়নের দিন লোকেরা নবী ﷺ-কে ছেড়ে সরে গেল, আর তিনি মুহাজির ও আনসারদের আশিজন লোকের সঙ্গে তাঁর কাছে থেকে গেলেন। তারা সামনে এগিয়েছিল, পিঠ ফেরায়নি। ইবন মাসঊদ বলেন, এরাই সেই লোক যাদের উপর আল্লাহ সাকীনা নাজিল করেছিলেন। ইবন কাসীর জানান, আহমাদও তাঁর মুসনাদে এটি এনেছেন। তিনি কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Others widen it to those who ran. At-Tabari speaks to the people who turned their backs: the sakinah came down upon you, and with it Allah lifted the trial. Al-Qurtubi has it take away their fear until they dared to fight after they had turned. Ma'arif al-Qur'an makes it two kinds. For those who had lost their foothold, it firmed their feet and brought them back; for the Prophet ﷺ and those who stood firm, it meant seeing victory close at hand. It reads the repeated 'ala, upon His Messenger and upon the believers, as marking the two. Both readings are left standing.",
            "bn": "অন্যরা যারা পালিয়েছিল তাদেরও এর মধ্যে ধরেন। তাবারী কথা বলেন পিঠ ফেরানো লোকদের সম্বোধন করেই: সাকীনা নেমেছিল তোমাদের উপর, আর তা দিয়েই আল্লাহ বিপদ সরিয়ে দিয়েছিলেন। কুরতুবীর মতে সাকীনা তাদের ভয় দূর করেছিল, ফলে পিছু হটার পরও তারা লড়ার সাহস পেয়েছিল। মাআরিফুল কুরআন একে দুই ভাগে ভাগ করে। যারা পায়ের তলার মাটি হারিয়েছিল, তাদের পা আবার দৃঢ় হলো, তারা ফিরে এল। আর নবী ﷺ ও যারা অটল ছিল, তারা বিজয় হাতের কাছে দেখতে পেল। রাসূলের উপর আর মুমিনদের উপর, দুবার আলা আসাকে মাআরিফ এ দুই ভাগের ইঙ্গিত মনে করে। দুটি মতই যেমন আছে তেমন রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels Sent, but to Do What?",
          "bn": "ফেরেশতা এলেন, কিন্তু কী করতে?"
        },
        "p": [
          {
            "en": "Wa-anzala junudan lam tarawha: and He sent down soldiers you did not see. Every commentator fetched for this verse says they were angels. At-Tabari points back to the reports he has already given; Ibn Kathir, al-Qurtubi, al-Baghawi and as-Sa'di say it outright. As-Sa'di describes their work: Allah sent them as help for the Muslims on the day of Hunayn, to make them firm and to give them good news of victory.",
            "bn": "ওয়া আনযালা জুনূদান লাম তারাওহা: আর তিনি নাজিল করলেন এমন বাহিনী যা তোমরা দেখোনি। এ আয়াতের যত তাফসীর আনা হয়েছে, সবাই বলেন তারা ফেরেশতা। তাবারী ইঙ্গিত করেন আগেই আনা বর্ণনাগুলোর দিকে। ইবন কাসীর, কুরতুবী, বাগাভী আর সা'দী সরাসরি তা বলেন। তাদের কাজ কী ছিল, সা'দী তা জানান। হুনায়নের দিন আল্লাহ তাদের পাঠিয়েছিলেন মুসলিমদের সাহায্য হিসেবে, যাতে তারা মুমিনদের দৃঢ় রাখে আর বিজয়ের সুসংবাদ দেয়।"
          },
          {
            "en": "Whether they fought is a real difference. Al-Qurtubi says they strengthened the believers through the thoughts and firmness they cast into their hearts, and weakened the disbelievers by making them lose heart, unseen and without fighting, because the angels fought only at Badr. Al-Baghawi gives the same view under qila, it is said: not to fight, but to make the disbelievers cowardly and the Muslims bold, since it is narrated that the angels fought only at Badr. A report Ibn Kathir relays, given below, has the men who met the pursuers drive them off. Neither side is settled here.",
            "bn": "তারা যুদ্ধ করেছিলেন কি না, এ নিয়ে সত্যিকারের মতভেদ আছে। কুরতুবী বলেন, তারা মুমিনদের মনে নানা ভাবনা আর দৃঢ়তা ঢেলে দিয়ে তাদের শক্তি জুগিয়েছিলেন। আর কাফিরদের মনোবল ভেঙে দিয়ে তাদের দুর্বল করেছিলেন, অদৃশ্য থেকে, যুদ্ধ না করেই। কারণ ফেরেশতারা বদর ছাড়া আর কোথাও যুদ্ধ করেননি। বাগাভী একই মত আনেন 'বলা হয়' কথাটি দিয়ে: তারা লড়তে আসেননি, এসেছিলেন কাফিরদের ভীরু আর মুসলিমদের সাহসী করতে, কেননা বর্ণিত আছে ফেরেশতারা শুধু বদরেই যুদ্ধ করেছিলেন। অথচ ইবন কাসীরের আনা একটি বর্ণনায়, যা নিচে আসছে, যারা ধাওয়াকারীদের সামনে দাঁড়িয়েছিল তারাই তাদের হটিয়ে দেয়। কোনো পক্ষেই এখানে রায় দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Told From the Other Ranks",
          "bn": "ওপারের সারি থেকে শোনা"
        },
        "p": [
          {
            "en": "Ibn Kathir relays from at-Tabari the account of a man, not named, who fought on the side of the idolaters at Hunayn. When they met the Companions, he said, these did not stand against them for as long as it takes to milk a sheep. They chased them until they reached the rider of the white mule, the Messenger of Allah ﷺ. There men with white, handsome faces met them and said: disfigured be the faces, go back. So they were routed, and the others rode on their shoulders. Ibn Kathir gives the report no grading.",
            "bn": "ইবন কাসীর তাবারী থেকে এমন এক ব্যক্তির বর্ণনা আনেন, যার নাম জানানো হয়নি। হুনায়নে সে মুশরিকদের পক্ষে লড়েছিল। সে বলে, সাহাবীদের মুখোমুখি হওয়ার পর একটা ছাগল দোহাতে যতক্ষণ লাগে, ততক্ষণও তারা টিকতে পারেনি। তারা তাদের ধাওয়া করে পৌঁছে গেল সাদা খচ্চরের আরোহীর কাছে। তিনি ছিলেন আল্লাহর রাসূল ﷺ। সেখানে সাদা, সুন্দর চেহারার কিছু লোক তাদের সামনে এসে দাঁড়াল আর বলল: চেহারাগুলো বিকৃত হোক, ফিরে যাও। এরপর তারাই পরাজিত হয়ে পালাল, আর অন্যরা তাদের ঘাড়ে চেপে বসল। ইবন কাসীর বর্ণনাটির কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "He adds two more. Jubayr ibn Mut'im, through Ibn Ishaq's father, who heard it from someone not named, says he saw something like a black striped cloak falling from the sky until it landed between them and the enemy, and it was ants spread out, filling the valley; the enemy's rout followed, and we did not doubt, he says, that they were angels. Yazid ibn 'Amir as-Suwa'i, who fought with the idolaters and later became Muslim, would drop a pebble into a basin so that it rang, and say: we felt something like this inside us.",
            "bn": "তিনি আরও দুটি বর্ণনা আনেন। জুবায়র ইবন মুতইম (রাঃ)-এর বর্ণনা আসে ইবন ইসহাকের বাবার মাধ্যমে, যিনি শুনেছিলেন নাম-না-জানা এক ব্যক্তির কাছে। তিনি বলেন, তিনি দেখলেন আকাশ থেকে কালো ডোরাকাটা চাদরের মতো কিছু নেমে এসে তাদের আর শত্রুর মাঝখানে পড়ল। দেখা গেল, সেগুলো ছড়িয়ে থাকা পিঁপড়া, পুরো উপত্যকা ভরে গেছে। এরপরই শত্রুরা পরাজিত হলো। তিনি বলেন, আমাদের কোনো সন্দেহ ছিল না যে ওরা ফেরেশতা। ইয়াযীদ ইবন আমির আস-সুওয়াঈ মুশরিকদের পক্ষে হুনায়নে লড়েছিলেন, পরে মুসলিম হন। তিনি একটা নুড়ি পাথর তশতরিতে ফেলতেন, তাতে ঝনঝন শব্দ হতো। তারপর বলতেন: আমাদের ভেতরে আমরা এমনটাই টের পেতাম।"
          },
          {
            "en": "Ibn Kathir grades neither. Ma'arif al-Qur'an says the people at large did not see them (lam tarawha), and reports that mention seeing are not contrary to that. Al-Qurtubi has a report, under ruwiya and with no chain, of a man of Banu Nasr asking about riders on piebald horses, with an answer attributed to the Prophet ﷺ; it is unconfirmed, and nothing here rests on it. Ibn Kathir then sets beside the verse a general hadith, not about Hunayn, from Muslim (523), in Hammam's wording: I have been helped by terror (in the hearts of enemies) and I have been given words which are concise but comprehensive in meaning.",
            "bn": "ইবন কাসীর এ দুটিরও কোনো মান উল্লেখ করেননি। মাআরিফুল কুরআন বলে, সাধারণ লোকেরা তাদের দেখেনি (লাম তারাওহা)। কিছু বর্ণনায় দেখার কথা আছে বলে তা এর বিপরীত ধরা ঠিক নয়। কুরতুবী 'বর্ণিত আছে' বলে, কোনো সনদ ছাড়া, বনু নাসরের এক ব্যক্তির কথা আনেন, যে সাদা-কালো ছোপের ঘোড়ার আরোহীদের কথা জিজ্ঞেস করেছিল। সেখানে নবী ﷺ-এর নামে একটি জবাবও আছে। তা যাচাই করা যায়নি, তাই এখানে তার উপর কিছু দাঁড় করানো হয়নি। এরপর ইবন কাসীর আয়াতের পাশে রাখেন একটি সাধারণ হাদীস, যা হুনায়ন নিয়ে নয়। মুসলিম (৫২৩) হাম্মামের শব্দে এনেছেন: আমাকে (শত্রুর হৃদয়ে) ভীতি দিয়ে সাহায্য করা হয়েছে, আর আমাকে দেওয়া হয়েছে সংক্ষিপ্ত অথচ ব্যাপক অর্থের বাণী।"
          }
        ]
      },
      {
        "h": {
          "en": "A Requital, Then an Open Door",
          "bn": "প্রতিফল, তারপর খোলা দরজা"
        },
        "p": [
          {
            "en": "Wa-'adhdhaba alladhina kafaru: and He punished those who disbelieved. At-Tabari explains: Allah punished those who denied His oneness and the message of His Messenger with killing, the capture of families and children, the taking of wealth, and humiliation; and that is the recompense of the disbelievers means that what was done to them is the requital of those who deny. Al-Qurtubi says, by your swords. Al-Baghawi lists killing, captivity, the taking of families and the seizing of wealth.",
            "bn": "ওয়া আযযাবাল্লাযীনা কাফারূ: আর তিনি কাফিরদের শাস্তি দিলেন। তাবারীর ব্যাখ্যা: যারা আল্লাহর একত্ব আর তাঁর রাসূলের রিসালাত অস্বীকার করেছিল, আল্লাহ তাদের শাস্তি দিলেন হত্যা, পরিবার ও সন্তানদের বন্দিত্ব, সম্পদ ছিনিয়ে নেওয়া আর অপমান দিয়ে। আর এটাই কাফিরদের প্রতিফল, মানে তাদের সঙ্গে যা করা হলো, অস্বীকারকারীদের প্রাপ্য সেটাই। কুরতুবী বলেন, তোমাদের তলোয়ার দিয়ে। বাগাভী তালিকা দেন: হত্যা, বন্দি করা, পরিবার আটক আর সম্পদ দখল।"
          },
          {
            "en": "As-Sa'di names the rout, the killing and the taking of their women, children and wealth; Allah punishes them in this world, he says, then returns them in the Hereafter to a harsh punishment. Ma'arif al-Qur'an keeps this verse to the worldly part, a defeat seen openly, and says the Hereafter is taken up in 9:27. That verse turns at once: then Allah turns in repentance, after that, to whom He wills. Ibn Kathir's abridged English tells how the rest of Hawazin became Muslim and came to the Prophet ﷺ at al-Ji'rana twenty days after the battle; he released 6,000 captives to them.",
            "bn": "সা'দী উল্লেখ করেন পরাজয়, হত্যা, আর মুসলিমদের হাতে তাদের নারী, সন্তান ও সম্পদ চলে যাওয়া। তিনি বলেন, আল্লাহ তাদের এ দুনিয়ায় শাস্তি দেন, তারপর আখিরাতে ফিরিয়ে দেন কঠিন আজাবের দিকে। মাআরিফুল কুরআন এ আয়াতকে দুনিয়ার অংশেই রাখে, প্রকাশ্যে দেখা এক পরাজয়। আখিরাতের কথা, সে বলে, আসে ৯:২৭ আয়াতে। সেই আয়াত সঙ্গে সঙ্গে মোড় নেয়: এরপরও আল্লাহ যাকে চান তার তওবা কবুল করেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য জানায়, হাওয়াযিনের বাকি লোকেরা মুসলিম হয়ে যুদ্ধের বিশ দিন পর জি'রানায় নবী ﷺ-এর কাছে আসে। তিনি তাদের ৬,০০০ বন্দি ফিরিয়ে দেন।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: one battle, against a force that had gathered to fight the Prophet ﷺ, and a requital that Allah Himself names. It licenses nothing against any living person or community, and it gives no one a warrant to call a neighbour's misfortune a punishment from Allah. The verse after it opens a door to repentance, and in Ibn Kathir's account the rest of the tribe defeated at Hunayn came back as Muslims within weeks.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে কেবল সেটুকুই, যা এর শব্দে আছে। একটি যুদ্ধ, এমন এক বাহিনীর বিরুদ্ধে যারা নবী ﷺ-এর সঙ্গে লড়তে জড়ো হয়েছিল, আর এমন এক প্রতিফল যার নাম আল্লাহ নিজে দিয়েছেন। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীর বিপদকে আল্লাহর শাস্তি বলে ঘোষণা করার অধিকারও কাউকে দেয় না। পরের আয়াতই তওবার দরজা খুলে দেয়। আর ইবন কাসীরের বর্ণনায়, হুনায়নে পরাজিত সেই গোত্রের বাকি লোকেরা কয়েক সপ্তাহের মধ্যেই মুসলিম হয়ে ফিরে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Help No Headcount Supplies",
          "bn": "যে সাহায্য সংখ্যায় মেলে না"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the abridged English, sums up the passage: Allah reminds the believers that victory comes from Him, by His aid and decree, not from their numbers or their supplies, whether the victories are few or many. Read that way, 9:25 and 9:26 sit side by side as a pair. The fall came from leaning on the count; the recovery came down from above, on a Prophet ﷺ who had not moved back and on believers who came back to him at a call.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য পুরো অংশের সারকথা দেয়। আল্লাহ মুমিনদের মনে করিয়ে দেন, বিজয় আসে তাঁর কাছ থেকে, তাঁর সাহায্য আর ফয়সালায়। তাদের সংখ্যা বা রসদের জোরে নয়, বিজয় কম হোক বা বেশি। এভাবে পড়লে ৯:২৫ আর ৯:২৬ পাশাপাশি এক জোড়া। পতন এসেছিল সংখ্যার উপর ভর দেওয়া থেকে। আর ফিরে দাঁড়ানো নেমে এসেছিল উপর থেকে, এমন এক নবী ﷺ-এর উপর যিনি পিছু হটেননি, আর এমন মুমিনদের উপর যারা এক ডাকেই তাঁর কাছে ফিরে এসেছিল।"
          },
          {
            "en": "As-Sa'di's turmoil, upheaval and terrifying events reach most lives sooner or later. The scene suggests three things to do. Notice the count you are leaning on; it is not the help. Turn toward whoever is standing firm, as the Companions turned back toward the white mule. And ask, since the sakinah is sent down, not manufactured. The believers with Talut asked in 2:250: Our Lord, pour upon us patience and plant firmly our feet and give us victory over the disbelieving people.",
            "bn": "সা'দী যে অস্থিরতা, কাঁপুনি আর ভয়ংকর ঘটনার কথা বলেছেন, আগে-পরে তা প্রায় সবার জীবনেই আসে। এ দৃশ্য থেকে করণীয় তিনটি। যে সংখ্যার উপর ভর দিয়ে আছেন, সেটা চিনে নিন। সেটা সাহায্য নয়। যে অটল দাঁড়িয়ে আছে তার দিকে ফিরুন, যেমন সাহাবীরা সাদা খচ্চরের দিকে ফিরে এসেছিলেন। আর চেয়ে নিন, কারণ সাকীনা নাজিল হয়, বানানো যায় না। তালুতের সঙ্গী মুমিনরা ২:২৫০ আয়াতে চেয়েছিলেন: হে আমাদের রব, আমাদের উপর ধৈর্য ঢেলে দিন, আমাদের পা দৃঢ় রাখুন, আর কাফির সম্প্রদায়ের বিরুদ্ধে আমাদের বিজয় দিন।"
          }
        ]
      }
    ]
  },
  "9:28": {
    "sections": [
      {
        "h": {
          "en": "A Charge Laid on the Believers",
          "bn": "দায়িত্বটা মুমিনদের কাঁধে"
        },
        "p": [
          {
            "en": "The verse sits inside a sura that opened with a declaration of release from the treaties of the idolaters, and just after the account of Hunayn in 9:25 to 9:27. Ma'arif al-Qur'an reads it as one of the injunctions that follow that declaration: treaties were to be ended or fulfilled within a year, and after it no idolater was to remain in the Haram. It says the verse does two things at once. It points to the wisdom of the ruling, and it eases the worry some Muslims felt about carrying it out.",
            "bn": "সূরাটি শুরু হয়েছে মুশরিকদের সঙ্গে চুক্তি থেকে সম্পর্কমুক্তির ঘোষণা দিয়ে। আর এ আয়াত এসেছে ৯:২৫ থেকে ৯:২৭ আয়াতে হুনায়নের বিবরণের ঠিক পরে। মাআরিফুল কুরআন একে সেই ঘোষণার পরের বিধানগুলোর একটি হিসেবে পড়ে। চুক্তিগুলো এক বছরের মধ্যে হয় শেষ করতে হবে, নয়তো পূরণ করতে হবে। তারপর হারামের সীমানায় কোনো মুশরিক থাকবে না। মাআরিফের মতে আয়াতটি একসঙ্গে দুটি কাজ করে। বিধানটির পেছনের হিকমত দেখিয়ে দেয়, আবার তা কার্যকর করা নিয়ে কিছু মুসলমানের মনে যে দুশ্চিন্তা ছিল, তাও হালকা করে।"
          },
          {
            "en": "The call goes first to those who believe. At-Tabari restates the opening as a restriction: the idolaters are nothing but najas. Grammatically fa-la yaqrabu forbids the idolaters, and al-Qurtubi notes that the final nun drops because it is a prohibition. Yet at-Tabari turns it towards the believers: do not let them approach the mosque by entering the Haram. The Muyassar does the same: do not enable them to come near the Haram after this ninth year of the Hijrah. The duty falls on those who held the city.",
            "bn": "ডাকটা প্রথমে আসে ঈমানদারদের কাছে। তাবারী শুরুর বাক্যটিকে সীমাবদ্ধতার ভাষায় আবার বলেন: মুশরিকরা নাজাস ছাড়া আর কিছু নয়। ব্যাকরণের দিক থেকে ফালা ইয়াকরাবূ নিষেধটা মুশরিকদের প্রতি। কুরতুবী লক্ষ করেন, নিষেধবাচক বলেই শেষের নূনটি পড়ে গেছে। তবু তাবারী কথাটা ঘুরিয়ে দেন মুমিনদের দিকে: হারামে ঢুকে তাদের মসজিদের কাছে আসতে দিয়ো না। মুয়াসসারও একই কথা বলে: হিজরতের নবম বছরের পর তাদের হারামের কাছে আসার সুযোগ দিয়ো না। দায়িত্বটা তাই তাদের, শহরটা যাদের হাতে ছিল।"
          },
          {
            "en": "As-Sa'di explains why the order came when it did. The idolaters had once been the kings and chiefs of the House. After the conquest of Makkah, authority passed to the Messenger ﷺ and the believers, while the idolaters still lived at the House and in the city. Then this verse came down, and he reads what followed, the order with the Prophet's ﷺ death to move them out of the Hijaz, as distance kept around al-Masjid al-Haram.",
            "bn": "আদেশটা ঠিক তখনই কেন এল, সা'দী তা ব্যাখ্যা করেন। একসময় মুশরিকরাই ছিল বাইতুল্লাহর রাজা আর সর্দার। মক্কা বিজয়ের পর কর্তৃত্ব চলে আসে রাসূল ﷺ ও মুমিনদের হাতে, তবু মুশরিকরা তখনো বাইতুল্লাহর পাশে আর মক্কা শহরে বাস করছিল। এরপর নাযিল হয় এ আয়াত। পরে নবী ﷺ-এর ইন্তেকালের সময় তাদের হিজায থেকে সরিয়ে দেওয়ার যে আদেশ এল, সা'দী সেটাকেও পড়েন মাসজিদুল হারামের চারপাশে দূরত্ব রাখার অংশ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word That Will Not Pluralise",
          "bn": "যে শব্দের বহুবচন নেই"
        },
        "p": [
          {
            "en": "Najas is a verbal noun, and al-Baghawi and al-Qurtubi both note what follows from that: it stays the same for male and female, for two and for many. One says a man najas, a woman najas, men najas. The form najs, with a kasra on the nun and no vowel on the jim, is used only when paired with rijs; standing alone the word is najas or najis. Al-Baghawi reports ad-Dahhak and Abu 'Ubayda glossing it as filthy, and another view that it means foul. The Muyassar glosses it as rijs and khabath.",
            "bn": "নাজাস শব্দটি ক্রিয়াবাচক বিশেষ্য, মাসদার। বাগাভী আর কুরতুবী দুজনেই এর ফল দেখান: পুরুষ বা নারী, দুজন বা অনেকজন, সবার বেলায় শব্দটা একই থাকে। বলা হয় নাজাস পুরুষ, নাজাস নারী, নাজাস পুরুষেরা। নূনে যের আর জীমে সাকিন দিয়ে নাজ্স রূপটা কেবল রিজ্স শব্দের সঙ্গে জোড়া বাঁধলেই বলা হয়। একা এলে শব্দটা নাজাস বা নাজিস। বাগাভী দাহহাক ও আবু উবায়দা থেকে এর অর্থ বর্ণনা করেন নোংরা, আর আরেকটি মতে খবীস, অর্থাৎ কদর্য। মুয়াসসার এর ব্যাখ্যা দেয় রিজ্স ও খাবাস শব্দ দিয়ে।"
          },
          {
            "en": "Al-Baghawi then draws the line the rest of this article turns on. By najas, he writes, Allah meant an impurity of legal status, not of the substance; they were called najas by way of censure. Ma'arif al-Qur'an reaches wider. Citing ar-Raghib al-Isfahani, it counts three kinds: impurity the senses perceive, the legal impurity of janaba that requires a bath, and the impurity of false belief and bad character in the heart. It finds all three among the idolaters addressed here, and leaves the question of whether a disbeliever's body is impure to the books of fiqh.",
            "bn": "এরপর বাগাভী এমন একটা সীমারেখা টানেন, যার উপর এই লেখার বাকিটা দাঁড়িয়ে আছে। তিনি লেখেন, নাজাস বলে আল্লাহ বুঝিয়েছেন হুকুমগত অপবিত্রতা, বস্তুর নিজের অপবিত্রতা নয়। নিন্দা হিসেবেই তাদের নাজাস বলা হয়েছে। মাআরিফুল কুরআন আরও বড় পরিসরে কথা বলে। রাগিব ইসফাহানীর বরাতে সে তিন রকম অপবিত্রতা গোনে: ইন্দ্রিয়ে ধরা পড়া নোংরা, জানাবাতের মতো হুকুমগত অপবিত্রতা যার জন্য গোসল লাগে, আর অন্তরের অপবিত্রতা, অর্থাৎ ভ্রান্ত বিশ্বাস ও মন্দ চরিত্র। মাআরিফের মতে, এখানে যাদের কথা বলা হচ্ছে সেই মুশরিকদের মধ্যে তিনটিই ছিল। তবে অবিশ্বাসীর শরীর নাপাক কি না, সে প্রশ্ন সে ফিকহের কিতাবের হাতে ছেড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Of Creed, or of Skin",
          "bn": "আকীদার, না চামড়ার"
        },
        "p": [
          {
            "en": "At-Tabari says plainly that the people of interpretation differed over what najas means and why the idolaters were given the name. Some said it was because they become junub and do not bathe; he reports this from Qatada, who said najas here is janaba. Others likened them to the filth of a pig or a dog. At-Tabari notes that this was narrated from Ibn 'Abbas by a route he does not commend, and says that for this reason he disliked mentioning it. Al-Qurtubi gives Ibn 'Abbas a different line: it is shirk itself that made them najas.",
            "bn": "তাবারী সোজাসুজি বলেন, নাজাস শব্দের অর্থ নিয়ে এবং মুশরিকদের কেন এ নাম দেওয়া হলো তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। কেউ বলেছেন, কারণ তারা জুনুবী হয় অথচ গোসল করে না। কাতাদা থেকে তিনি এ মত বর্ণনা করেন, যাঁর মতে এখানে নাজাস মানে জানাবাত। আরেক দল তাদের তুলনা করেছেন শূকর বা কুকুরের নাপাকির সঙ্গে। তাবারী জানান, ইবন আব্বাস (রাঃ) থেকে এ কথা এসেছে এমন সূত্রে যা প্রশংসনীয় নয়, আর তাই এর উল্লেখ তিনি অপছন্দ করেছেন। কুরতুবী ইবন আব্বাস (রাঃ)-এর নামে আনেন ভিন্ন কথা: শিরকই তাদের নাজাস বানিয়েছে।"
          },
          {
            "en": "Al-Hasan al-Basri is reported by at-Tabari, al-Qurtubi and Ibn Kathir as saying: do not shake hands with them, and whoever shakes hands with them should make wudu. Ibn Kathir then states where the weight lies. The majority hold that the idolater is not impure in body or in essence, because Allah made the food of the People of the Book lawful; some of the Zahiris held that their bodies are impure. Ibn Kathir himself opens by calling the believers pure in religion and in person, and the idolaters najas in religion.",
            "bn": "তাবারী, কুরতুবী আর ইবন কাসীর তিনজনই হাসান বসরী থেকে বর্ণনা করেন: তাদের সঙ্গে মুসাফাহা কোরো না, আর যে করবে সে যেন অজু করে নেয়। এরপর ইবন কাসীর জানিয়ে দেন পাল্লা কোন দিকে ভারী। অধিকাংশ আলেমের মত, মুশরিক শরীর বা সত্তার দিক থেকে নাপাক নয়, কারণ আল্লাহ আহলে কিতাবের খাবার হালাল করেছেন। জাহিরীদের কেউ কেউ তাদের শরীরকে নাপাক বলেছেন। ইবন কাসীর নিজে শুরুতেই মুমিনদের বলেন দ্বীনে ও সত্তায় পবিত্র, আর মুশরিকদের বলেন দ্বীনের দিক থেকে নাজাস।"
          },
          {
            "en": "As-Sa'di is the most direct. The bodily impurity is not meant here, he writes, for the disbeliever, like anyone else, is pure in body. His evidence is that Allah permitted marriage to a woman of the People of the Book and closeness with her, and gave no order to wash whatever touched her; and Muslims never stopped touching the bodies of disbelievers, with no report that they shrank from them as they shrank from filth. The meaning is an impurity of meaning, through shirk: as tawhid and faith are purity, shirk is impurity.",
            "bn": "সবচেয়ে সরাসরি কথা বলেন সা'দী। তিনি লেখেন, এখানে শরীরের নাপাকি উদ্দেশ্য নয়, কারণ কাফিরও অন্য সবার মতো শরীরে পবিত্র। তাঁর দলিল হলো, আল্লাহ আহলে কিতাবের নারীকে বিয়ে করা ও তার সঙ্গে ঘনিষ্ঠ হওয়া বৈধ করেছেন, অথচ তার ছোঁয়া লাগা জিনিস ধোয়ার আদেশ দেননি। মুসলমানরাও বরাবর কাফিরদের শরীর স্পর্শ করে এসেছেন, আর নাপাক জিনিস থেকে যেভাবে গা বাঁচান সেভাবে তাদের থেকে সরে থাকার কোনো বর্ণনা নেই। উদ্দেশ্য তাই শিরকের কারণে ভেতরের অপবিত্রতা। তাওহীদ আর ঈমান যেমন পবিত্রতা, শিরক তেমনি অপবিত্রতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Subhan Allah, Said to Abu Hurayra",
          "bn": "আবু হুরায়রাকে বলা সুবহানাল্লাহ"
        },
        "p": [
          {
            "en": "Ibn Kathir sets beside the verse a line he says is in the Sahih: the believer does not become impure. Al-Bukhari's wording, hadith 283 in the Dar-us-Salam numbering, from Abu Hurayra: the Prophet ﷺ came across me in one of the streets of Medina and at that time I was junub. So I slipped away from him and went to take a bath. On my return the Prophet ﷺ said, \"O Abu Huraira! Where have you been?\" I replied, \"I was junub, so I disliked to sit in your company.\" The Prophet ﷺ said, \"Subhan Allah! A believer never becomes impure.\"",
            "bn": "ইবন কাসীর আয়াতের পাশে এমন একটি বাক্য রাখেন, যা তাঁর ভাষায় সহীহ গ্রন্থে আছে: মুমিন নাপাক হয় না। দারুস সালাম ক্রমিকে বুখারীর ২৮৩ নম্বর হাদীসে আবু হুরায়রা (রাঃ)-এর ভাষ্য এমন: মদীনার এক রাস্তায় নবী ﷺ-এর সঙ্গে আমার দেখা হলো, তখন আমি জুনুবী ছিলাম। তাই তাঁর কাছ থেকে চুপিসারে সরে গিয়ে গোসল করতে গেলাম। ফিরে আসার পর তিনি বললেন, \"আবু হুরায়রা, কোথায় ছিলে?\" আমি বললাম, \"আমি জুনুবী ছিলাম, তাই আপনার কাছে বসতে অস্বস্তি লাগছিল।\" তিনি বললেন, \"সুবহানাল্লাহ! মুমিন কখনো নাপাক হয় না।\""
          },
          {
            "en": "The narration is about janaba, not about this verse or its occasion; it is a general hadith that Ibn Kathir places beside it. At-Tabari carries a similar story with Hudhayfa, but only as something Ma'mar said had reached him, under Qatada's reading. What the hadith settles is narrow: a believer in a state that calls for a bath is still clean to sit with. None of the commentaries fetched attaches a sound hadith to the revelation of this verse; the reports about its occasion are sayings of Companions and Successors.",
            "bn": "বর্ণনাটি জানাবাত নিয়ে, এ আয়াত বা এর প্রেক্ষাপট নিয়ে নয়। এটি একটি সাধারণ হাদীস, যা ইবন কাসীর আয়াতের পাশে রেখেছেন। তাবারী হুযায়ফা (রাঃ)-কে নিয়ে প্রায় একই রকম ঘটনা আনেন, তবে শুধু মা'মারের এই কথা হিসেবে যে খবরটা তাঁর কাছে পৌঁছেছে, আর তা কাতাদার মতের অধীনে। হাদীসটি যা মীমাংসা করে তা সীমিত: গোসল ফরজ হয়েছে এমন অবস্থায়ও মুমিন নাপাক নয়, তার পাশে বসা যায়। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের নাযিলের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। এর প্রেক্ষাপট নিয়ে যা আছে, তা সাহাবী ও তাবিঈদের বক্তব্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Precinct, Mosque, or Every Mosque",
          "bn": "হারাম, মসজিদ, নাকি সব মসজিদ"
        },
        "p": [
          {
            "en": "Which place is meant? At-Tabari reads al-Masjid al-Haram here as the whole Haram: whoever enters the Haram has come near the mosque. He reports 'Ata saying that the whole Haram is qibla and mosque, and that the verse did not mean the mosque alone but Makkah and the Haram. Al-Baghawi and al-Qurtubi argue from 17:1, where the Night Journey begins from al-Masjid al-Haram although it set out from the house of Umm Hani. Ma'arif adds 9:7, where the treaty made near al-Masjid al-Haram was in fact made at Hudaybiyah.",
            "bn": "কোন জায়গার কথা বলা হচ্ছে? তাবারী এখানে মাসজিদুল হারাম বলতে গোটা হারাম এলাকা বোঝেন: যে হারামে ঢুকল, সে মসজিদের কাছে চলে এল। তিনি আতা থেকে বর্ণনা করেন, পুরো হারামই কিবলা আর মসজিদ, আর আয়াতটি শুধু মসজিদ নয়, মক্কা ও হারাম বুঝিয়েছে। বাগাভী ও কুরতুবী যুক্তি দেন ১৭:১ আয়াত থেকে। সেখানে ইসরার যাত্রা শুরু হয় মাসজিদুল হারাম থেকে, অথচ যাত্রাটি শুরু হয়েছিল উম্মে হানী (রাঃ)-এর ঘর থেকে। মাআরিফ যোগ করে ৯:৭ আয়াত। সেখানে মাসজিদুল হারামের কাছে করা চুক্তিটি আসলে হয়েছিল হুদায়বিয়ায়।"
          },
          {
            "en": "Other mosques are a real disagreement, and al-Qurtubi says it runs to five views. The people of Madinah read the verse as covering all idolaters and all mosques; Ma'arif, citing al-Qurtubi, names Imam Malik among them. 'Umar ibn 'Abd al-'Aziz wrote ordering that Jews and Christians be kept out of the Muslims' mosques, citing this verse, as at-Tabari and Ibn Kathir report. Ash-Shafi'i held it general for all idolaters but particular to al-Masjid al-Haram; al-Qurtubi quotes Ibn al-'Arabi calling that rigid literalism. Abu Hanifa and his companions held that Jews and Christians are kept from neither.",
            "bn": "অন্য মসজিদের প্রশ্নে সত্যিকারের মতভেদ আছে, কুরতুবী জানান মতের সংখ্যা পাঁচ। মদীনার আলেমরা আয়াতটিকে সব মুশরিক আর সব মসজিদের জন্য প্রযোজ্য ধরেন। মাআরিফ কুরতুবীর বরাতে তাঁদের মধ্যে ইমাম মালিকের নাম নেয়। তাবারী ও ইবন কাসীর জানান, উমর ইবন আবদুল আযীয ফরমান লিখেছিলেন যে ইহুদি ও খ্রিস্টানদের মুসলমানদের মসজিদে ঢুকতে দেওয়া হবে না, আর দলিল হিসেবে এ আয়াতই এনেছিলেন। শাফিঈর মতে আয়াতটি সব মুশরিকের বেলায় প্রযোজ্য, তবে শুধু মাসজিদুল হারামের জন্য। কুরতুবী ইবনুল আরাবীর উক্তি আনেন, এটা বাহ্যিক শব্দে আটকে থাকা। আবু হানীফা ও তাঁর সঙ্গীদের মতে ইহুদি-খ্রিস্টানদের কোনো মসজিদেই বাধা নেই।"
          },
          {
            "en": "In Abu Hanifa's view, as al-Qurtubi reports it, only the idolaters and idol-worshippers are barred from al-Masjid al-Haram; al-Qurtubi rejects the view. Ma'arif reads the bar as stopping them from Hajj and 'Umrah in their old manner, in line with the proclamation that no idolater would perform Hajj after that year. Then the exceptions. Jabir is reported saying: unless he is a slave or one of the people of the dhimma. Ibn Kathir notes that Ahmad alone reports a version from the Prophet ﷺ, excepting people of a covenant and their servants, and that the chain stopping at Jabir is sounder.",
            "bn": "কুরতুবীর বর্ণনায় আবু হানীফার মত হলো, মাসজিদুল হারাম থেকে শুধু মুশরিক ও মূর্তিপূজারীরাই নিষিদ্ধ। কুরতুবী এ মত প্রত্যাখ্যান করেন। মাআরিফ এ নিষেধকে পড়ে তাদের পুরোনো রীতিতে হজ ও উমরা বন্ধ করার অর্থে, সেই ঘোষণার সঙ্গে মিলিয়ে যে এ বছরের পর কোনো মুশরিক হজ করবে না। এরপর আসে ব্যতিক্রমের কথা। জাবির (রাঃ) থেকে বর্ণিত: তবে সে যদি দাস হয়, বা যিম্মিদের কেউ হয়। ইবন কাসীর জানান, নবী ﷺ-এর কথা হিসেবে একটি ভাষ্য শুধু আহমাদই এনেছেন, যাতে চুক্তিবদ্ধ লোক ও তাদের সেবকদের ছাড় আছে। তবে জাবির (রাঃ) পর্যন্ত থেমে যাওয়া সনদটিই বেশি মজবুত।"
          },
          {
            "en": "At-Tabari also carries the opposite line from Jabir: neither an idolater nor a dhimmi is to come near al-Masjid al-Haram after that year. Qatada allows only those who pay the jizya, or a slave owned by Muslims. These are questions for the jurists; this article reports them, settles none, and offers nothing here as a ruling for any present state.",
            "bn": "তাবারী জাবির (রাঃ) থেকে উল্টো কথাটাও আনেন: এ বছরের পর কোনো মুশরিক বা যিম্মি মাসজিদুল হারামের কাছে আসবে না। কাতাদা ছাড় দেন শুধু জিযিয়া আদায়কারী অথবা কোনো মুসলমানের দাসকে। এগুলো ফকীহদের প্রশ্ন। এই লেখা কেবল মতগুলো জানিয়ে দেয়, কোনোটির মীমাংসা করে না, আর আজকের কোনো রাষ্ট্রের জন্য এখানে কোনো বিধান দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Year Was Their Last",
          "bn": "কোন বছরটা ছিল শেষ"
        },
        "p": [
          {
            "en": "At-Tabari, al-Baghawi, as-Sa'di and Ibn Kathir all take this year of theirs as 9 AH, when Abu Bakr led the Hajj and 'Ali proclaimed Bara'a: no idolater shall perform Hajj after this year, and none shall circle the House naked. At-Tabari's report from Qatada adds that the Prophet ﷺ made the Farewell Hajj the next year, and no other. Ibn Kathir says Allah completed it and made it binding both in law and in what came to pass.",
            "bn": "তাবারী, বাগাভী, সা'দী ও ইবন কাসীর সবাই 'তাদের এ বছর' বলতে বোঝেন ৯ হিজরী। সে বছর আবু বকর (রাঃ) হজে নেতৃত্ব দেন, আর আলী (রাঃ) বারাআতের ঘোষণা শোনান: এ বছরের পর কোনো মুশরিক হজ করবে না, আর কেউ উলঙ্গ হয়ে বাইতুল্লাহর তাওয়াফ করবে না। তাবারীর আনা কাতাদার বর্ণনা যোগ করে, পরের বছর নবী ﷺ বিদায় হজ করেন, এর আগে-পরে আর কোনো হজ নয়। ইবন কাসীর বলেন, আল্লাহ বিষয়টা পূর্ণ করেছেন এবং শরীয়তেও কার্যকর করেছেন, বাস্তবেও।"
          },
          {
            "en": "Al-Qurtubi records a second view, 10 AH, which he attributes to Qatada, and quotes Ibn al-'Arabi preferring it: if a slave entered his master's house one day and the master said, do not enter this house after your day, the day meant would not be the day he entered. The two reports from Qatada do not agree, and the difference stands. Ma'arif sides with the majority for 9 AH and treats the following year as a year of respite, with the bar in force after it.",
            "bn": "কুরতুবী দ্বিতীয় একটি মতও লেখেন, ১০ হিজরী, যা তিনি কাতাদার বলে উল্লেখ করেন। সঙ্গে ইবনুল আরাবীর উক্তি আনেন, যিনি এ মতকেই ঠিক মনে করেন। তাঁর উদাহরণ: কোনো দাস একদিন মনিবের ঘরে ঢুকল, আর মনিব বলল, তোমার এ দিনের পর এ ঘরে ঢুকবে না। এখানে দাস যেদিন ঢুকেছে, সেদিনটা বোঝানো হয় না। কাতাদা থেকে আসা দুটি বর্ণনা তাই এক নয়, আর মতভেদটা থেকেই যায়। মাআরিফ অধিকাংশের সঙ্গে ৯ হিজরীকেই গ্রহণ করে, পরের বছরকে ধরে অবকাশের বছর, যার পরে নিষেধটা কার্যকর হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Will Bring Us Food Now",
          "bn": "এখন খাবার আনবে কে"
        },
        "p": [
          {
            "en": "The second half answers a fear the reports describe in plain words. At-Tabari carries several. From Ibn 'Abbas: when Allah barred the idolaters, Shaytan cast grief into the believers' hearts: where will you eat, now the caravans are cut off? From 'Ikrima: the idolaters used to come to the House bringing food and trading in it, and the Muslims asked where their food would come from. From Ibn Ishaq: the people said the markets will be cut off and trade will perish. At-Tabari explains 'ayla as want and poverty.",
            "bn": "আয়াতের দ্বিতীয় অংশ এমন এক ভয়ের জবাব দেয়, বর্ণনাগুলো যাকে সাদা ভাষায় তুলে ধরে। তাবারী এমন কয়েকটি বর্ণনা আনেন। ইবন আব্বাস (রাঃ) থেকে: আল্লাহ যখন মুশরিকদের সরিয়ে দিলেন, শয়তান মুমিনদের মনে দুঃখ ঢেলে দিল, এখন খাবে কোথা থেকে, কাফেলা তো বন্ধ হয়ে গেল! ইকরিমা থেকে: মুশরিকরা খাবার নিয়ে বাইতুল্লাহয় আসত আর সেখানে বেচাকেনা করত, তাই মুসলমানরা জিজ্ঞেস করল, আমাদের খাবার আসবে কোথা থেকে? ইবন ইসহাক থেকে: লোকেরা বলল, বাজার বন্ধ হবে, ব্যবসা ধ্বংস হবে। তাবারী আইলা শব্দের অর্থ করেন অভাব ও দারিদ্র্য।"
          },
          {
            "en": "How the promise was kept is reported several ways. 'Ikrima says Allah sent them rain in plenty and their good increased. Muqatil, in al-Baghawi, says the people of Jidda, San'a and Jurash accepted Islam and brought provisions to Makkah. Ad-Dahhak and Qatada name the jizya, which at-Tabari takes as his own reading and which belongs to the next verse, 9:29. As-Sa'di draws the lesson: provision is not confined to one door, and no door closes without Allah opening many others, above all for whoever leaves something for His sake.",
            "bn": "প্রতিশ্রুতিটা কীভাবে পূরণ হলো, তা নিয়ে কয়েক রকম বর্ণনা আছে। ইকরিমা বলেন, আল্লাহ তাদের উপর প্রচুর বৃষ্টি পাঠালেন, তাদের সচ্ছলতা বাড়ল। বাগাভীর আনা মুকাতিলের বর্ণনায়, জিদ্দা, সানআ ও জুরাশের লোকেরা ইসলাম গ্রহণ করে মক্কায় রসদ নিয়ে আসতে লাগল। দাহহাক ও কাতাদা জিযিয়ার কথা বলেন। তাবারী এটাকেই নিজের মত হিসেবে নেন, আর এর বিস্তারিত পরের আয়াত ৯:২৯-এর বিষয়। সা'দী শিক্ষাটা বের করে আনেন: রিযিক এক দরজায় আটকে নেই। একটা দরজা বন্ধ হলে আল্লাহ আরও অনেক দরজা খুলে দেন, বিশেষ করে তার জন্য, যে তাঁর সন্তুষ্টির জন্য কিছু ছেড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Belief Named, Not Bodies",
          "bn": "নাম বিশ্বাসের, শরীরের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes belief and deeds, not human bodies or human worth, and the commentaries fetched say so: as-Sa'di, that the disbeliever is pure in body like anyone else; Ibn Kathir, that the majority deny bodily impurity; al-Baghawi, that najas here is a legal impurity, not one of substance. It gave one command about one sanctuary in 9 AH. It licenses nothing against any living person or community, gives no one leave to call a neighbour filthy or refuse his hand, and sets no ruling for any present state.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বিশ্বাস আর আমলের কথা বলে, মানুষের শরীর বা মানুষের মর্যাদার কথা নয়। যেসব তাফসীর দেখা হয়েছে, সেগুলোও তাই বলে। সা'দী বলেন, কাফিরও অন্য সবার মতো শরীরে পবিত্র। ইবন কাসীর বলেন, অধিকাংশ আলেম শরীরের নাপাকি মানেন না। বাগাভী বলেন, এখানে নাজাস হুকুমগত অপবিত্রতা, বস্তুর নয়। আয়াতটি ৯ হিজরীতে একটি পবিত্র এলাকা নিয়ে একটি আদেশ দিয়েছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশীকে নোংরা বলার বা তার বাড়ানো হাত ফিরিয়ে দেওয়ার অধিকারও কাউকে দেয় না। আজকের কোনো রাষ্ট্রের জন্যও এতে কোনো বিধান নেই।"
          },
          {
            "en": "As-Sa'di explains why the promise hangs on His will. Wealth in this world does not follow from faith and is no sign of Allah's love: He gives the world to those He loves and those He does not, but gives faith only to those He loves. Ma'arif adds that in sha' carries no doubt; when Allah intends a thing, its causes fall into line. The verse ends where the fear began, with Allah knowing, as at-Tabari reads it, what the believers' hearts had told them, and wise in ordering His creation.",
            "bn": "প্রতিশ্রুতিটা কেন আল্লাহর ইচ্ছার সঙ্গে বাঁধা, সা'দী তা ব্যাখ্যা করেন। দুনিয়ার সচ্ছলতা ঈমানের অবধারিত ফল নয়, আল্লাহর ভালোবাসার আলামতও নয়। দুনিয়া তিনি দেন যাকে ভালোবাসেন তাকেও, যাকে ভালোবাসেন না তাকেও। কিন্তু ঈমান আর দ্বীন দেন শুধু যাকে ভালোবাসেন। মাআরিফ যোগ করে, ইন শা-আ কথাটায় কোনো সংশয় নেই। আল্লাহ কিছু চাইলে তার উপকরণগুলো নিজে থেকেই সারিবদ্ধ হয়ে যায়। আয়াতটি শেষ হয় যেখানে ভয়টা শুরু হয়েছিল সেখানেই। তাবারীর পাঠে আল্লাহ জানেন মুমিনদের মন তাদের কী বলেছিল, আর নিজের সৃষ্টির ব্যবস্থাপনায় তিনি প্রজ্ঞাময়।"
          }
        ]
      }
    ]
  },
  "9:31": {
    "sections": [
      {
        "h": {
          "en": "The Charge After the Claim",
          "bn": "দাবির পরে অভিযোগ"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan and this verse follows directly on a quoted claim. 9:30 reports what was said about Uzayr and about the Messiah, calls it their saying with their mouths, and notes that in it they imitate the saying of those who disbelieved before. Ibn Kathir reads that clause as meaning they have no proof for the claim beyond what they have made up. Then our verse moves from a statement they made to a practice they had, and 9:32 and 9:33 close the passage with the light that will not be put out.",
            "bn": "সূরা তাওবা মাদানী। এ আয়াত আসে একটি দাবি উদ্ধৃত হওয়ার ঠিক পরে। ৯:৩০ আয়াত জানায়, উযাইর আর মাসীহ সম্পর্কে কী বলা হয়েছিল; বলে, এটা তাদের মুখের কথা মাত্র, আর এতে তারা আগের কাফিরদের কথারই নকল করছে। ইবনু কাসীর এর অর্থ করেন: নিজেদের বানানো কথা ছাড়া এ দাবির পক্ষে তাদের কোনো দলিল নেই। এরপর আমাদের আয়াত তাদের মুখের একটি কথা ছেড়ে তাদের একটি চালু অভ্যাসের দিকে যায়। আর ৯:৩২ ও ৯:৩৩ আয়াত এ অংশ শেষ করে সেই নূরের কথা বলে, যা নিভিয়ে দেওয়া যাবে না।"
          },
          {
            "en": "The charge in our verse is heavier than the one before it, and stranger. 9:30 reports words; 9:31 reports a relationship, and calls it lordship. What makes it stranger is that nothing in the description looks like worship: no image, no prayer addressed to the men named, no claim that they created anything. As-Sa'di introduces it as the cause underneath the claim, so that the extraordinary thing said in 9:30 became sayable because of the ordinary thing done in 9:31.",
            "bn": "আমাদের আয়াতের অভিযোগ আগেরটার চেয়ে ভারী, আর অদ্ভুতও। ৯:৩০ আয়াত জানায় কিছু কথা; ৯:৩১ আয়াত জানায় একটা সম্পর্ক, আর সেটাকে বলে রব বানানো। অদ্ভুত এ কারণে যে, বর্ণনার কোথাও ইবাদতের চেহারা নেই: কোনো মূর্তি নেই, যাদের নাম এসেছে তাদের কাছে কোনো দোয়া নেই, তারা কিছু সৃষ্টি করেছে এমন দাবিও নেই। সা'দী এটাকে দেখান ওই দাবির গোড়ার কারণ হিসেবে। অর্থাৎ ৯:৩১ আয়াতের সাধারণ কাজটা করা হতো বলেই ৯:৩০ আয়াতের অসাধারণ কথাটা মুখে আনা সম্ভব হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Ahbar, and Ink",
          "bn": "আহবার, আর কালি"
        },
        "p": [
          {
            "en": "At-Tabari begins with the two words for the men. Ahbar he glosses simply as the scholars, and he records a small dispute about how the singular is pronounced: habr with a fatha or hibr with a kasra. Yunus al-Jarmi is reported as saying he had heard only hibr, and arguing from ordinary usage, since people say this is the ink of a hibr meaning the ink of a scholar; al-Farra' said he had heard it both ways. The word for a learned man and the word for ink sit in the same shape.",
            "bn": "তাবারী শুরু করেন ওই লোকদের বোঝাতে আসা দুটি শব্দ দিয়ে। আহবার শব্দের অর্থ তিনি সোজা বলেন: আলিমগণ। এর একবচন কীভাবে উচ্চারিত হবে, তা নিয়ে একটা ছোট মতভেদও লিখে রাখেন: যবর দিয়ে হাবর, নাকি যের দিয়ে হিবর। ইউনুস আল-জারমী থেকে বর্ণিত, তিনি কেবল হিবরই শুনেছেন; আর দলিল দিতেন লোকমুখের ব্যবহার থেকে, কারণ লোকে বলে 'এটা হিবরের কালি', মানে আলিমের কালি। ফাররা বলেছেন, তিনি দুভাবেই শুনেছেন। আলিম আর কালি, দুটোর শব্দ একই ছাঁচের।"
          },
          {
            "en": "Ruhban he glosses as the people of the cells and those among them who strive hard in their religion, and he carries from ad-Dahhak the shorter pairing, their reciters and their scholars. As-Sa'di describes the second group as the devotees given wholly to worship. Neither commentator treats these men as frauds. They are the learned and the ascetic, the two kinds of people a religious community naturally trusts most, which is what makes the verse's charge land where it does.",
            "bn": "রুহবান শব্দের অর্থ তিনি বলেন: কুঠুরিতে থাকা লোকেরা, আর তাদের মধ্যে যারা দীনের পথে কঠোর সাধনা করে। দাহহাক থেকে তিনি আরও ছোট একটা জোড়া আনেন: তাদের কারী আর তাদের আলিম। সা'দী দ্বিতীয় দলটিকে বলেন এমন সাধক, যারা পুরোপুরি ইবাদতে ডুবে থাকে। দুই মুফাসসিরের কেউই এদের ঠগ বলেন না। এরা আলিম আর সাধক, একটা ধর্মীয় সমাজ স্বভাবতই যে দুই ধরনের মানুষকে সবচেয়ে বেশি ভরসা করে। এ কারণেই আয়াতের অভিযোগ গিয়ে লাগে ঠিক ওই জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Lordship Meant Here",
          "bn": "এখানে রব মানে কী"
        },
        "p": [
          {
            "en": "At-Tabari defines the phrase exactly, and the definition is the whole verse: lords for them besides Allah means chiefs whom they obey in disobedience to Allah, so that they make lawful what those men made lawful for them of what Allah had forbidden them, and they forbid what those men forbade them of what Allah had made lawful for them. Lordship, on that reading, is not a title anyone claimed. It is what happens when a verdict of lawful or unlawful is accepted from a man against what Allah had said.",
            "bn": "তাবারী কথাটির নিখুঁত সংজ্ঞা দেন, আর সেই সংজ্ঞাতেই গোটা আয়াত: 'আল্লাহকে বাদ দিয়ে তাদের রব' মানে এমন নেতা, আল্লাহর নাফরমানি করে হলেও যাদের কথা তারা মানে। আল্লাহ যা হারাম করেছেন, ওই লোকেরা তা হালাল করলে তারা হালাল মানে; আর আল্লাহ যা হালাল করেছেন, ওরা তা হারাম করলে তারা হারাম মানে। এ ব্যাখ্যায় রব হওয়া এমন কোনো পদবি নয়, যা কেউ দাবি করেছিল। এটা ঘটে তখনই, যখন আল্লাহর কথার বিপরীতে কোনো মানুষের দেওয়া হালাল-হারামের রায় মেনে নেওয়া হয়।"
          },
          {
            "en": "As-Sa'di gives the same definition and adds a third element to it, that they legislate for them laws and statements contrary to the religion of the messengers, and they follow them in it. He then names a further practice as his own observation of those communities: that they went to excess concerning their shaykhs and devotees and venerated them, and took their graves as idols worshipped besides Allah, sought with sacrifices and supplication and calls for help. The first charge is about rulings; the second is about graves.",
            "bn": "সা'দীও একই সংজ্ঞা দেন, সঙ্গে তৃতীয় একটা দিক যোগ করেন: ওরা তাদের জন্য রাসূলদের দীনের বিপরীত বিধান আর কথা বানায়, আর তারা তাতে ওদের অনুসরণ করে। এরপর তিনি ওই সমাজগুলোতে নিজের দেখা আরেকটি চর্চার কথা বলেন: তারা নিজেদের শাইখ আর সাধকদের নিয়ে বাড়াবাড়ি করত, তাদের অতিভক্তি করত, আর তাদের কবরকে বানিয়ে নিত মূর্তি। আল্লাহকে বাদ দিয়ে সেগুলোর ইবাদত হতো; সেখানে কুরবানি দেওয়া হতো, দোয়া করা হতো, সাহায্য চাওয়া হতো। প্রথম অভিযোগ বিধান নিয়ে, দ্বিতীয়টি কবর নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hadith That Defines It",
          "bn": "যে হাদিস এর মানে ঠিক করে দেয়"
        },
        "p": [
          {
            "en": "The commentators do not leave the definition to themselves. At-Tabari records, with its chain, that Adi ibn Hatim (RA) came to the Prophet ﷺ while he was reciting in Surah Bara'ah the words about taking scholars and monks as lords, and that the Prophet ﷺ said: they did not worship them, but they used to make lawful for them and they would accept it as lawful. The whole difficulty of the verse is answered in that one sentence, and it is answered by lowering the bar, not raising it.",
            "bn": "সংজ্ঞার ভার মুফাসসিরগণ শুধু নিজেদের কাঁধে রাখেন না। তাবারী সনদসহ লিখে রাখেন: আদী ইবনু হাতিম (রাঃ) নবীর ﷺ কাছে এলেন, তখন তিনি সূরা বারাআতে আলিম আর দরবেশদের রব বানানোর আয়াত পড়ছিলেন। নবী ﷺ বললেন: তারা ওদের ইবাদত করত না; তবে ওরা তাদের জন্য কিছু হালাল করে দিলে তারা সেটা হালাল বলে মেনে নিত। আয়াতের পুরো জটিলতার জবাব ওই এক বাক্যেই। আর জবাবটা আসে মাপকাঠি নিচে নামিয়ে, উপরে তুলে নয়।"
          },
          {
            "en": "Ibn Kathir notes that Imam Ahmad, at-Tirmidhi and Ibn Jarir at-Tabari all recorded the hadith. Jami at-Tirmidhi 3095 preserves it from Adi ibn Hatim (RA), where it opens with the Prophet ﷺ telling him to remove the cross he was wearing before explaining the verse to him. The scene matters: a man who had come to the Prophet ﷺ was told first about an object and then about a habit, and it was the habit the verse had called lordship.",
            "bn": "ইবনু কাসীর উল্লেখ করেন, ইমাম আহমাদ, তিরমিযী আর ইবনু জারীর তাবারী সবাই হাদিসটি বর্ণনা করেছেন। জামি আত-তিরমিযীর ৩০৯৫ নম্বরে আদী ইবনু হাতিম (রাঃ) থেকে এটি আছে। সেখানে শুরুতেই নবী ﷺ তাঁকে গলার ক্রুশটা খুলে ফেলতে বলেন, তারপর আয়াতটি বুঝিয়ে দেন। দৃশ্যটা গুরুত্বপূর্ণ: নবীর ﷺ কাছে আসা এক মানুষকে প্রথমে বলা হলো একটা জিনিসের কথা, তারপর একটা অভ্যাসের কথা। আর আয়াত যেটাকে রব বানানো বলেছিল, তা ওই অভ্যাসটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Only One Was Commanded",
          "bn": "হুকুম ছিল কেবল একজনেরই"
        },
        "p": [
          {
            "en": "The verse does not stop at the charge; it states the original instruction against which the charge is measured. They were not commanded except to worship one God, there is no deity except Him. As-Sa'di reads the clause as covering more than ritual: that they devote worship and obedience to Him alone, and single Him out for love and supplication. Obedience and love are placed inside the same command as worship, which is why a transfer of obedience could be called a transfer of lordship.",
            "bn": "আয়াত অভিযোগ করেই থেমে যায় না; যে মূল হুকুমের সঙ্গে মিলিয়ে অভিযোগটা মাপা হচ্ছে, সেটাও বলে দেয়: তাদের তো কেবল এক ইলাহের ইবাদত করার হুকুম দেওয়া হয়েছিল, তিনি ছাড়া কোনো ইলাহ নেই। সা'দীর মতে এ কথা শুধু আনুষ্ঠানিক ইবাদতে সীমিত নয়: ইবাদত আর আনুগত্য হবে খাঁটিভাবে কেবল তাঁর জন্য, ভালোবাসা আর দোয়াও হবে কেবল তাঁরই জন্য। তাহলে আনুগত্য আর ভালোবাসা ইবাদতের একই হুকুমের ভেতরে পড়ে। এ কারণেই আনুগত্য অন্যের হাতে তুলে দেওয়াকে রবের আসন অন্যের হাতে তুলে দেওয়া বলা যায়।"
          },
          {
            "en": "Then the closing formula, exalted is He above whatever they associate with Him. As-Sa'di reads it as a statement about their claim rather than only about His majesty: in that they diminish Him and describe Him with what does not befit His majesty, and Allah is high in His attributes and His acts above everything ascribed to Him that contradicts His holy perfection. The verse ends, that is, by defending Him against a description rather than by threatening them.",
            "bn": "এরপর শেষের বাক্য: তারা যা শরীক করে, তিনি তার বহু ঊর্ধ্বে। সা'দী এটাকে শুধু তাঁর মহিমার কথা হিসেবে পড়েন না, তাদের দাবির জবাব হিসেবেও পড়েন: এ কাজে তারা তাঁকে ছোট করে, তাঁর মহিমার সঙ্গে যা মানায় না তা দিয়ে তাঁর বর্ণনা দেয়; অথচ আল্লাহ তাঁর গুণে ও কাজে সেসব কিছুর অনেক ঊর্ধ্বে, যা তাঁর পবিত্র পূর্ণতার বিপরীত হয়েও তাঁর দিকে জোড়া হয়। অর্থাৎ আয়াত শেষ হয় তাদের হুমকি দিয়ে নয়; তাঁর সম্পর্কে একটা ভুল বর্ণনা খণ্ডন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses on One Authority",
          "bn": "এক কর্তৃত্ব নিয়ে আয়াত"
        },
        "p": [
          {
            "en": "3:64 is the verse that puts our verse's charge into an invitation, calling the People of the Scripture to a word that is equitable between us and you, that we will worship none but Allah, associate nothing with Him, and not take one another as lords instead of Allah. The last clause is the same phrase our verse uses, offered as common ground rather than as an accusation, which tells a reader that the fault named here is one any community can fall into.",
            "bn": "৩:৬৪ আয়াত আমাদের আয়াতের অভিযোগটাকেই দাওয়াতে বদলে দেয়। সেখানে আহলে কিতাবকে ডাকা হয় এমন এক কথার দিকে, যা আমাদের আর তোমাদের মধ্যে সমান: আমরা আল্লাহ ছাড়া কারও ইবাদত করব না, তাঁর সঙ্গে কিছু শরীক করব না, আর আল্লাহকে ছেড়ে একে অন্যকে রব বানাব না। শেষ কথাটা হুবহু আমাদের আয়াতের কথা; তবে সেখানে তা অভিযোগ হিসেবে নয়, সবার মিলিত ভিত্তি হিসেবে রাখা হয়েছে। এ থেকে পাঠক বোঝেন, এখানে যে দোষের কথা বলা হচ্ছে, তাতে যে কোনো সমাজই পড়তে পারে।"
          },
          {
            "en": "42:21 states the same thing as a question: or have they partners who have ordained for them a religion to which Allah has not consented? That is as-Sa'di's third element in the form of a rebuke. 5:77 addresses the excess itself, telling the People of the Scripture not to exceed limits in their religion beyond the truth and not to follow the inclinations of a people who had gone astray before, which is where the practice in our verse comes from.",
            "bn": "৪২:২১ আয়াত একই কথা বলে প্রশ্নের সুরে: তাদের কি এমন শরীক আছে, যারা তাদের জন্য দীনের এমন বিধান দিয়েছে, যার অনুমতি আল্লাহ দেননি? এটাই সা'দীর তৃতীয় দিক, তবে তিরস্কারের রূপে। আর ৫:৭৭ আয়াত সরাসরি বাড়াবাড়িটাকেই ধরে। সেখানে আহলে কিতাবকে বলা হয়, তারা যেন নিজেদের দীনে সত্য ছাড়িয়ে বাড়াবাড়ি না করে, আর আগে পথভ্রষ্ট হওয়া এক জাতির খেয়াল-খুশির অনুসরণ না করে। আমাদের আয়াতের ওই চর্চার শিকড়ও সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Your Verdicts Come From",
          "bn": "আপনার রায় আসে কোথা থেকে"
        },
        "p": [
          {
            "en": "The verse is uncomfortable precisely because the hadith lowers its bar. If lordship required an altar, almost nobody would be at risk. If it requires only accepting a verdict of lawful or unlawful from a man against what Allah has said, then the exposure is ordinary and it belongs to religious people rather than to anyone else, because it is religious people who take such verdicts at all.",
            "bn": "আয়াতটি অস্বস্তিকর ঠিক এ কারণেই যে হাদিস এর মাপ নিচে নামিয়ে দেয়। রব বানানোর জন্য যদি কোনো বেদি লাগত, তবে প্রায় কেউই ঝুঁকিতে থাকত না। আর যদি কেবল এটুকুই লাগে যে আল্লাহ যা বলেছেন তার বিপরীতে কোনো মানুষের কাছ থেকে হালাল বা হারামের রায় মেনে নেওয়া, তবে ঝুঁকিটা একেবারে সাধারণ, আর সেটা অন্য কারও নয়, দীনদার মানুষেরই; কারণ এ ধরনের রায় তো নেয় দীনদার মানুষই।"
          },
          {
            "en": "The useful test is not whether a person follows scholars, which the religion requires of anyone who cannot examine a matter himself, but what happens at the point of conflict: when a ruling he has been given turns out to sit against something the Book or the Sunnah says plainly, does he look again, or does he keep the ruling because of who gave it? At-Tabari's definition turns on exactly that word, in disobedience to Allah, and it is the only part of this that a reader can check in himself.",
            "bn": "আসল যাচাই এই নয় যে কেউ আলিমদের অনুসরণ করে কি না; যে নিজে কোনো বিষয় যাচাই করতে পারে না, দীন তো তাকে সেটাই করতে বলে। যাচাইটা হয় টানাপোড়েনের মুহূর্তে: তাকে বলা কোনো মাসআলা যখন দেখা যায় আল্লাহর কিতাব বা সুন্নাহর স্পষ্ট কথার বিপরীতে যাচ্ছে, তখন সে কি আবার ভেবে দেখে, নাকি কে বলেছেন সেই খাতিরে মাসআলাটা আঁকড়ে থাকে? তাবারীর সংজ্ঞা ঘোরে ঠিক ওই কথাটার ওপর: আল্লাহর নাফরমানিতে। পুরো বিষয়ের মধ্যে কেবল এ অংশটুকুই পাঠক নিজের ভেতরে যাচাই করে দেখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for One Master",
          "bn": "এক মালিক চেয়ে নেওয়া"
        },
        "p": [
          {
            "en": "The verse carries no supplication, and what stands in its place is the sentence it quotes as the original command: to worship one God, there is no deity except Him. That clause is already the shortest prayer in the language of this passage, and a believer who says it is asserting exactly what the verse says was asked of them and of everyone before them.",
            "bn": "আয়াতে কোনো দোয়া নেই। এর জায়গায় আছে সেই বাক্য, যা আয়াত মূল হুকুম হিসেবে উদ্ধৃত করে: এক ইলাহের ইবাদত করা, তিনি ছাড়া কোনো ইলাহ নেই। এ অংশের ভাষায় এটাই সবচেয়ে ছোট দোয়া। যে মু'মিন কথাটা বলেন, তিনি ঠিক সেটাই ঘোষণা করেন, আয়াতের ভাষায় যা তাদের কাছে এবং তাদের আগের সবার কাছে চাওয়া হয়েছিল।"
          },
          {
            "en": "A sentence in the verse's own vocabulary can be added and claimed as no more than that: O Allah, let no one hold over me the right that is Yours alone, to call a thing lawful or unlawful, and keep my respect for the learned from turning into obedience against You. It is assembled from at-Tabari's definition and the verse's closing declaration, and it is not a Sunnah du'a. The hadith of Adi ibn Hatim (RA) quoted above is an explanation rather than a prayer.",
            "bn": "আয়াতের নিজের শব্দ দিয়ে একটা বাক্য যোগ করা যায়, তবে এর বেশি কিছু বলে দাবি করা যাবে না: হে আল্লাহ, যে অধিকার কেবল আপনার, কোনো জিনিসকে হালাল বা হারাম বলার অধিকার, তা আমার ওপর আর কারও হাতে দেবেন না; আর আলিমদের প্রতি আমার শ্রদ্ধা যেন কখনো আপনার বিরুদ্ধে তাঁদের আনুগত্যে বদলে না যায়। বাক্যটি তাবারীর সংজ্ঞা আর আয়াতের শেষ ঘোষণা মিলিয়ে বানানো; এটা সুন্নাহর দোয়া নয়। উপরে আদী ইবনু হাতিমের (রাঃ) যে হাদিস এসেছে, সেটা দোয়া নয়, ব্যাখ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Deference",
          "bn": "মেনে নেওয়া নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Whose permission do I actually wait for before deciding that something is fine? Is there a ruling I follow because of who said it rather than because of what it rests on, and have I ever gone back to check? And the verse says they were commanded only to worship one God: what have I added to that, in practice, which now feels as binding as the thing itself?",
            "bn": "কোনো কিছু ঠিক আছে, এ সিদ্ধান্ত নেওয়ার আগে আমি আসলে কার অনুমতির অপেক্ষায় থাকি? এমন কোনো মাসআলা কি আমি মানি, যা মানি কে বলেছেন সেই খাতিরে, সেটা কীসের ওপর দাঁড়িয়ে আছে তা দেখে নয়? কখনো কি ফিরে গিয়ে যাচাই করেছি? আর আয়াত বলে, তাদের হুকুম দেওয়া হয়েছিল কেবল এক ইলাহের ইবাদতের। বাস্তবে আমি এর সঙ্গে কী জুড়ে নিয়েছি, যা এখন আসল হুকুমের মতোই ফরজ মনে হয়?"
          },
          {
            "en": "Two more. Deference is easy to confuse with respect, so where would disagreeing with somebody I admire cost me something, and does that cost quietly shape what I end up concluding? And if a stranger described my habits without using any religious words at all, would lordship be a fair name for anything in them?",
            "bn": "আরও দুটি প্রশ্ন। মেনে চলাকে সম্মানের সঙ্গে গুলিয়ে ফেলা সহজ। তাহলে যাঁকে আমি শ্রদ্ধা করি, তাঁর সঙ্গে দ্বিমত করলে কোথায় আমাকে মূল্য দিতে হবে? আর সেই মূল্যই কি চুপিচুপি ঠিক করে দেয়, শেষে আমি কোন সিদ্ধান্তে পৌঁছাব? আর কোনো অচেনা মানুষ যদি ধর্মের একটা শব্দও না বলে আমার অভ্যাসগুলোর বর্ণনা দেয়, তাহলে সেগুলোর কোনোটিকে কি ন্যায্যভাবে রব বানানো বলা যাবে?"
          }
        ]
      }
    ]
  },
  "9:34": {
    "sections": [
      {
        "h": {
          "en": "Turned Toward the Believers",
          "bn": "মুমিনদের দিকে ফেরানো কথা"
        },
        "p": [
          {
            "en": "The passage before this verse has been about the People of the Book: the claims of 9:30 and, in 9:31, the charge of taking ahbar and ruhban as lords besides Allah. Our verse keeps the same two groups in view but changes who is spoken to. It opens with ya ayyuha alladhina amanu, O you who have believed. As-Sa'di calls it a warning from Allah to His believing servants about many of the ahbar and ruhban. In Ma'arif al-Qur'an's reading, the conduct described is theirs, and the alertness asked for is the Muslims' own.",
            "bn": "এর আগের অংশটা আহলে কিতাবকে নিয়ে। ৯:৩০ আয়াতে তাদের দাবির কথা, আর ৯:৩১ আয়াতে অভিযোগ যে তারা আল্লাহকে বাদ দিয়ে তাদের আহবার ও রুহবানকে রব বানিয়ে নিয়েছে। আমাদের আয়াতেও সেই দুই দল চোখের সামনে থাকে, কিন্তু সম্বোধন বদলে যায়। শুরু হয় ইয়া আইয়ুহাল্লাযীনা আমানূ দিয়ে: হে মুমিনগণ। সা'দী একে বলেন মুমিন বান্দাদের প্রতি আল্লাহর সতর্কবাণী, আহবার ও রুহবানের অনেকের ব্যাপারে। মাআরিফুল কুরআনও সম্বোধনটা এভাবেই পড়ে। আচরণটা তাদের, কিন্তু সজাগ থাকার দায় মুসলিমদের নিজেদের।"
          },
          {
            "en": "As-Suddi, in at-Tabari's report, says the ahbar are from the Jews and the ruhban from the Christians, and Ibn Kathir agrees. Ibn Kathir then states the purpose: a warning against scholars of evil and devotees of misguidance. None of the commentaries read gives an occasion of revelation. For its setting we have its place: after the charge of lordship, and before 9:35 and its branding.",
            "bn": "তাবারীর বর্ণনায় সুদ্দী বলেন, আহবার ইয়াহুদিদের মধ্য থেকে আর রুহবান খ্রিস্টানদের মধ্য থেকে। ইবন কাসীরও তা-ই বলেন। তারপর তিনি আয়াতের উদ্দেশ্য খুলে বলেন: মন্দ আলিম আর পথভ্রষ্ট আবেদদের ব্যাপারে সতর্ক করা। যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এ আয়াতের শানে নুযূল দেয় না। প্রেক্ষাপট বলতে তাই আয়াতের অবস্থান: রব বানানোর অভিযোগের পরে, আর ৯:৩৫ আয়াতের দাগ দেওয়ার বর্ণনার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Many, a Heap, and Glad Tidings",
          "bn": "অনেকে, স্তূপ, আর সুসংবাদ"
        },
        "p": [
          {
            "en": "The first word to weigh is kathiran, many. The verse does not say the ahbar and ruhban eat people's wealth; it says many of them do. Ma'arif al-Qur'an stops on this. When a practice is widespread in a group, it says, people tend to make a sweeping statement and call everyone bad, and here the Qur'an, by adding kathiran, teaches Muslims to mind their words even about opponents. The verse describes those men as it describes them. It licenses nothing against Jews and Christians today, or against any living clergy or community.",
            "bn": "প্রথম যে শব্দটা ওজন করে দেখার মতো, তা হলো কাসীরান: অনেকে। আয়াত বলে না যে আহবার ও রুহবান মানুষের সম্পদ খায়। বলে, তাদের অনেকে খায়। মাআরিফুল কুরআন এখানে থামে। কোনো দলে একটা অভ্যাস ছড়িয়ে পড়লে মানুষ সাধারণত ঢালাও মন্তব্য করে, সবাইকে খারাপ বলে দেয়। কুরআন এখানে কাসীরান শব্দ জুড়ে দিয়ে মুসলিমদের শেখায়, প্রতিপক্ষের ব্যাপারেও কথা মেপে বলতে হয়। আয়াতটি ওই মানুষদের যেভাবে বর্ণনা করে, সেভাবেই বর্ণনা করে। আজকের ইয়াহুদি ও খ্রিস্টানদের বিরুদ্ধে, কিংবা জীবিত কোনো ধর্মগুরু বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না।"
          },
          {
            "en": "The second is yaknizuna, they hoard. At-Tabari says that kanz in the speech of the Arabs is anything gathered one part onto another, inside the earth or on its surface, and cites a line of old poetry about wheat lying heaped, makkanuz, in a host's store. Al-Qurtubi gives the root sense as joining and gathering, and says gold and silver are named because they can be kept out of sight, unlike other property. Then comes fa-bashshirhum, give them glad tidings, which al-Baghawi glosses simply as warn them: the word for good news is made to carry a painful punishment.",
            "bn": "দ্বিতীয় শব্দ ইয়াকনিযূন: তারা জমা করে রাখে। তাবারী বলেন, আরবদের ভাষায় কানয মানে এমন সবকিছু, যার একটা অংশ আরেকটা অংশের উপর জমানো, মাটির নিচে হোক বা উপরে। প্রমাণ হিসেবে তিনি এক পুরোনো কবিতার পঙ্ক্তি আনেন, যেখানে মেজবানের ঘরে গম স্তূপ করে রাখা (মাকনূয)। কুরতুবী ধাতুর মূল অর্থ বলেন মেলানো ও জড়ো করা। তাঁর মতে সোনা-রুপার নাম আলাদা করে এসেছে, কারণ অন্য সম্পদের মতো নয়, এ দুটি চোখের আড়ালে রাখা যায়। এরপর আসে ফাবাশশিরহুম: তাদের সুসংবাদ দাও। বাগাভী এর সোজা অর্থ করেন, তাদের সতর্ক করো। সুসংবাদের শব্দ দিয়েই এখানে যন্ত্রণাদায়ক শাস্তির খবর দেওয়া হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Religion Made Into a Living",
          "bn": "ধর্মকে রুজির পথ বানানো"
        },
        "p": [
          {
            "en": "What does eating people's wealth bil-batil, unjustly, mean here? At-Tabari answers with a list: they take bribes in their judgments, they alter the Book of Allah, and they write books with their own hands, say this is from Allah, selling them to their lowly followers for a small price. Al-Baghawi repeats the list and adds the earnings they drew from those followers for altering the description of the Prophet ﷺ. Ma'arif al-Qur'an names the core of it as giving rulings against the Torah for money.",
            "bn": "মানুষের সম্পদ বিল-বাতিল, অর্থাৎ অন্যায়ভাবে খাওয়ার মানে এখানে কী? তাবারী একটা তালিকা দেন। তারা বিচারের রায়ে ঘুষ নেয়, আল্লাহর কিতাব বিকৃত করে, নিজের হাতে বই লিখে বলে 'এটা আল্লাহর কাছ থেকে', আর তার বিনিময়ে নিচু স্তরের অনুসারীদের কাছ থেকে সামান্য দাম আদায় করে। বাগাভীও এই তালিকা দেন। সঙ্গে যোগ করেন সেই আয়ের কথা, যা তারা অনুসারীদের কাছ থেকে পেত নবী ﷺ-এর বর্ণনা বদলে দেওয়ার বিনিময়ে। মাআরিফুল কুরআনের মতে এর মূল কথা হলো টাকার বিনিময়ে তাওরাতের বিধানের উল্টো ফতোয়া দেওয়া।"
          },
          {
            "en": "Al-Qurtubi gathers several readings, each introduced with it is said. They took levies from their followers in the name of churches and houses of worship, making them think such spending was required by the Law and brought them near to Allah, while the takers held the money back. They took levies in the name of protecting the religion. They took bribes in judgments, as many governors and judges, he says, do today. Bil-batil, he concludes, gathers it all.",
            "bn": "কুরতুবী কয়েকটি মত জড়ো করেন, প্রতিটির শুরুতে 'বলা হয়'। তারা গির্জা ও উপাসনালয়ের নামে অনুসারীদের কাছ থেকে কর আদায় করত। মানুষকে বোঝাত, এই খরচ শরিয়তের দাবি আর আল্লাহর নৈকট্যের পথ। অথচ আদায়কারীরা নিজেরাই টাকাটা আটকে রাখত। আরেক মত, তারা দ্বীন রক্ষার নামে কর নিত। আরেক মত, তারা রায় দিতে ঘুষ নিত, কুরতুবীর ভাষায় যেমনটা আজও বহু শাসক ও বিচারক করে। তাঁর উপসংহার: বিল-বাতিল শব্দটি এর সবকিছুকে ধারণ করে।"
          },
          {
            "en": "As-Sa'di looks at it from the side of the givers. Stipends and gifts from people's wealth were given to these men for their knowledge and worship, and so that they would guide; taken by men who then turn people from the way of Allah, they become suht and injustice. So does payment to issue a fatwa or a judgment by other than what Allah sent down. Ibn Kathir calls it eating the world by means of religion and rank. Of wa yasudduna, at-Tabari says they kept whoever wanted to enter Islam from entering it.",
            "bn": "সা'দী বিষয়টা দেখেন দাতাদের দিক থেকে। মানুষের সম্পদ থেকে এদের যে ভাতা বা হাদিয়া দেওয়া হতো, তা দেওয়া হতো তাদের জ্ঞান আর ইবাদতের জন্য, যাতে তারা পথ দেখায়। সেই টাকা নিয়ে যারা মানুষকে আল্লাহর পথ থেকেই ফিরিয়ে রাখে, তাদের জন্য তা হয়ে যায় সুহত, হারাম আর জুলুম। আল্লাহর নাযিল করা বিধানের বাইরে ফতোয়া বা রায় দেওয়ার বিনিময়ে টাকা নেওয়াও তা-ই। ইবন কাসীর একে বলেন দ্বীন আর পদমর্যাদা দিয়ে দুনিয়া খাওয়া। ওয়া ইয়াসুদ্দূন সম্পর্কে তাবারী বলেন, কেউ ইসলামে প্রবেশ করতে চাইলে তারা তাকে বাধা দিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Us, or Only Them?",
          "bn": "আমরা, নাকি শুধু তারা?"
        },
        "p": [
          {
            "en": "Who are those who hoard? Al-Qurtubi says the Companions differed. Mu'awiya held that the verse means the People of the Book, because it comes straight after the ahbar and ruhban. Abu Dharr and others held that it means them and the Muslims too, and al-Qurtubi judges this correct on grammar: had only the People of the Book been meant, the verse would have said wa yaknizuna, and they hoard, while walladhina begins a new sentence. As-Suddi, in at-Tabari's report, said it means the people of the qibla. At-Tabari also reports Ibn 'Abbas: it is the People of the Book, and it is specific and general.",
            "bn": "জমা করে রাখে কারা? কুরতুবী বলেন, সাহাবিদের মধ্যে এ নিয়ে মতভেদ ছিল। মুআবিয়া (রাঃ)-এর মত, আয়াতটি আহলে কিতাবের ব্যাপারে, কারণ তা এসেছে আহবার ও রুহবানের কথার ঠিক পরেই। আবু যার (রাঃ) ও আরও কয়েকজনের মত, এতে তারা আর মুসলিমরা দুই দলই আছে। কুরতুবী ব্যাকরণের যুক্তিতে এই মতকে সঠিক বলেন। শুধু আহলে কিতাব উদ্দেশ্য হলে আয়াতে আসত ওয়া ইয়াকনিযূন (আর তারা জমা করে), অথচ ওয়াল্লাযীনা দিয়ে নতুন বাক্য শুরু হয়েছে। তাবারীর বর্ণনায় সুদ্দী বলেন, এরা কিবলার অনুসারী, অর্থাৎ মুসলিম। তাবারী ইবন আব্বাস (রাঃ)-এর কথাও আনেন: এরা আহলে কিতাব, আর আয়াতটি একই সঙ্গে বিশেষ ও সাধারণ।"
          },
          {
            "en": "At-Tabari reads that as specific to Muslims who withhold zakat, and general for the People of the Book. Al-Bukhari records the dispute (4660), from Zayd ibn Wahb: \"I passed by (visited) Abu Dhar at Ar-Rabadha and said to him, 'What has brought you to this land?' He said, 'We were at Sham and I recited the Verse: \"They who hoard up gold and silver and spend them not in the way of Allah; announce to them a painful torment,\" where upon Muawiya said, \"This Verse is not for us, but for the people of the Scripture.\" Then I said, \"But it is both for us (Muslim) and for them.\"'\"",
            "bn": "তাবারীর ব্যাখ্যায়, মুসলিমদের মধ্যে আয়াতটি বিশেষ, যারা যাকাত আটকে রাখে শুধু তাদের জন্য। আর আহলে কিতাবের ক্ষেত্রে তা সাধারণ। বিরোধটি বুখারী এনেছেন (৪৬৬০) যায়দ ইবন ওয়াহবের সূত্রে: \"আমি রাবাযায় আবু যারের কাছে গেলাম এবং তাঁকে বললাম, 'কোন জিনিস আপনাকে এই এলাকায় নিয়ে এল?' তিনি বললেন, 'আমরা শামে ছিলাম। আমি এই আয়াত পড়লাম: \"যারা সোনা ও রুপা জমা করে রাখে আর তা আল্লাহর পথে খরচ করে না, তাদের যন্ত্রণাদায়ক শাস্তির সুসংবাদ দাও।\" তখন মুআবিয়া বললেন, \"এ আয়াত আমাদের ব্যাপারে নয়, এ শুধু আহলে কিতাবের ব্যাপারে।\" আমি বললাম, \"এটা আমাদের (মুসলিমদের) ব্যাপারেও, তাদের ব্যাপারেও।\"'\""
          },
          {
            "en": "Al-Bukhari's longer version (1406) gives the sequel in Abu Dharr's words. The two of them quarrelled, Mu'awiya wrote to 'Uthman complaining of him, and 'Uthman wrote telling him to come to Madina. In Madina people crowded round him as if they had never seen him, and 'Uthman said he could withdraw and live nearby if he wished. That, Abu Dharr says, is what brought him to ar-Rabadha, and even had an Ethiopian been made his ruler, he would have heard and obeyed. Two Companions held two readings, and neither is settled here.",
            "bn": "বুখারীর দীর্ঘতর বর্ণনায় (১৪০৬) এর পরের ঘটনাটা আছে আবু যার (রাঃ)-এর নিজের মুখে। দুজনের মধ্যে কথা কাটাকাটি হলো। মুআবিয়া (রাঃ) উসমান (রাঃ)-এর কাছে তাঁর বিরুদ্ধে অভিযোগ লিখে পাঠালেন। উসমান (রাঃ) তাঁকে মদিনায় চলে আসতে লিখলেন। মদিনায় মানুষ তাঁর চারপাশে এমনভাবে ভিড় করল, যেন আগে কখনো তাঁকে দেখেনি। উসমান (রাঃ) বললেন, চাইলে আপনি সরে গিয়ে কাছাকাছি কোথাও থাকতে পারেন। আবু যার (রাঃ) বলেন, এ কারণেই তিনি রাবাযায়। আর কোনো হাবশিকেও যদি তাঁর উপর শাসক বানানো হতো, তিনি শুনতেন ও মানতেন। দুই সাহাবির দুই রকম পাঠ, এখানে কোনোটির পক্ষে রায় দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Wealth Becomes a Kanz",
          "bn": "সম্পদ কখন কানয হয়"
        },
        "p": [
          {
            "en": "At-Tabari reports that some said the kanz is wealth whose zakat was due and unpaid, and cites Ibn 'Umar by several chains: wealth whose zakat is paid is no kanz even if buried, and wealth whose zakat is unpaid is the kanz Allah mentioned, even if not buried. In a report al-Bukhari opens with \"Ahmad ibn Shabib said\" (1404), Ibn 'Umar answers a bedouin's question on the verse: \"Whoever hoarded them and did not pay the Zakat thereof, then woe to him. But these holy Verses were revealed before the Verses of Zakat. So when the Verses of Zakat were revealed, Allah made Zakat a purifier of the property.\"",
            "bn": "তাবারী জানান, কেউ কেউ বলেছেন, কানয হলো সেই সম্পদ, যার যাকাত ফরজ হয়েছিল কিন্তু দেওয়া হয়নি। এ বিষয়ে তিনি কয়েকটি সনদে ইবন উমর (রাঃ)-এর কথা আনেন: যে সম্পদের যাকাত দেওয়া হয়েছে, তা মাটিতে পুঁতে রাখলেও কানয নয়। আর যার যাকাত দেওয়া হয়নি, পোঁতা না থাকলেও সেটাই আল্লাহর উল্লেখ করা কানয। বুখারীর এক বর্ণনায়, যার শুরু 'আহমাদ ইবন শাবীব বলেছেন' দিয়ে (১৪০৪), এক বেদুইন ইবন উমর (রাঃ)-কে আয়াতটি সম্পর্কে জিজ্ঞেস করে। তিনি জবাব দেন: \"যে তা জমা করে রাখল আর তার যাকাত দিল না, তার জন্য দুর্ভোগ। তবে এ আয়াতগুলো নাযিল হয়েছিল যাকাতের আয়াতের আগে। যাকাতের আয়াত নাযিল হলে আল্লাহ যাকাতকে সম্পদের পবিত্রকারী বানিয়ে দিলেন।\""
          },
          {
            "en": "At-Tabari reports from 'Ali that 4,000 dirhams and less is maintenance and anything above it is a kanz; Ibn Kathir calls this strange, and al-Qurtubi says it is not sound. At-Tabari also lists those who said the kanz is whatever exceeds its owner's need, and al-Qurtubi names this as Abu Dharr's position, among the strict views he alone held. Al-Baghawi places beside it a hadith from Muslim (990): in the shade of the Ka'ba the Prophet ﷺ told Abu Dharr that the ones with the most wealth are the losers, except those who give it out this way and that, and they are few.",
            "bn": "তাবারী আলী (রাঃ) থেকে বর্ণনা করেন, ৪,০০০ দিরহাম বা তার কম হলো খরচের টাকা, তার বেশি হলেই কানয। ইবন কাসীর একে বলেন গরীব, অর্থাৎ বিরল বর্ণনা, আর কুরতুবী বলেন তা সহীহ নয়। তাবারী তাঁদের কথাও আনেন, যাঁরা বলেছেন, মালিকের প্রয়োজনের অতিরিক্ত সবই কানয। কুরতুবী এটিকে আবু যার (রাঃ)-এর মত বলে চিহ্নিত করেন, তাঁর কঠোর মতগুলোর একটি, যাতে তিনি একা ছিলেন। বাগাভী এর পাশে রাখেন মুসলিমের একটি হাদিস (৯৯০)। কাবার ছায়ায় বসে নবী ﷺ আবু যার (রাঃ)-কে বলেছিলেন, যাদের সম্পদ সবচেয়ে বেশি, তারাই ক্ষতিগ্রস্ত। তবে যারা এদিকে-ওদিকে দু'হাতে বিলিয়ে দেয়, তারা বাদে, আর এমন মানুষ অল্পই।"
          },
          {
            "en": "At-Tabari judges Ibn 'Umar's view the soundest. Allah, through His Messenger, set the due on gold and silver at a quarter of a tenth; if keeping what remained still earned the threat, the due would have been the whole of it, as usurped property must be returned whole. Al-Baghawi agrees that the verse is about withholding zakat, not gathering lawful wealth, and Ma'arif al-Qur'an calls this the approach of most jurists. Al-Qurtubi suggests Abu Dharr's view may rest on the verse's coming at a time of severe need among the Muhajirun, before Allah opened wealth to the Muslims.",
            "bn": "তাবারীর বিচারে ইবন উমর (রাঃ)-এর মতই সবচেয়ে সঠিক। রাসূলের মুখে আল্লাহ সোনা-রুপার পাওনা ঠিক করেছেন চল্লিশ ভাগের এক ভাগ। বাকিটা রেখে দিলেও যদি শাস্তির হুমকি থাকত, তাহলে পাওনা হতো পুরোটাই, যেমন জবরদখল করা সম্পদ পুরোটাই মালিককে ফেরত দিতে হয়। বাগাভীও একমত: আয়াতের বিষয় যাকাত আটকে রাখা, হালাল সম্পদ জমানো নয়। মাআরিফুল কুরআন বলে, অধিকাংশ ফকিহ এই পথই নিয়েছেন। কুরতুবীর ধারণা, আবু যার (রাঃ)-এর মতের পেছনে হয়তো এই কথা আছে যে আয়াতটি এসেছিল মুহাজিরদের চরম অভাবের সময়ে, আল্লাহ মুসলিমদের জন্য সম্পদের দরজা খুলে দেওয়ার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses That Stand Alongside",
          "bn": "কানযের আয়াতের সঙ্গী আয়াত"
        },
        "p": [
          {
            "en": "9:35 completes the threat: the hoarded metal heated in the fire of Hell and pressed on foreheads, flanks and backs. 3:180 warns those who withhold what Allah gave them of His bounty that it will be a collar on them. 9:103, take from their wealth a charity to purify them, is the verse that 'Umar ibn 'Abd al-'Aziz and 'Irak ibn Malik, in Ibn Kathir's report, held to have abrogated ours.",
            "bn": "৯:৩৫ আয়াত হুমকিটা পূর্ণ করে: জমানো ধাতু জাহান্নামের আগুনে উত্তপ্ত করে কপাল, পাঁজর আর পিঠে চেপে ধরা হবে। ৩:১৮০ আয়াত সতর্ক করে, আল্লাহ নিজ অনুগ্রহে যা দিয়েছেন, তাতে যারা কৃপণতা করে, সেটাই তাদের গলার বেড়ি হবে। ৯:১০৩ আয়াত বলে, তাদের সম্পদ থেকে সদকা নাও, যা দিয়ে তাদের পবিত্র করবে। ইবন কাসীরের বর্ণনায়, উমর ইবন আবদুল আযীয ও ইরাক ইবন মালিক মনে করতেন, এ আয়াতই আমাদের আয়াতকে রহিত করেছে।"
          },
          {
            "en": "5:63, which Ibn Kathir cites, asks why the rabbis and scholars did not forbid their people from devouring the unlawful. 5:82, also cited by him, says that among the Christians are priests and monks who are not arrogant: the same word ruhban, this time in praise. 2:188 forbids consuming one another's wealth bil-batil, the very phrase of our verse, and sending it to judges as a bribe.",
            "bn": "ইবন কাসীর ৫:৬৩ আয়াত উল্লেখ করেন, যেখানে প্রশ্ন: রব্বানী ও আহবারেরা কেন তাদের লোকদের হারাম খাওয়া থেকে নিষেধ করে না? তার পাশে তিনি আনেন ৫:৮২ আয়াত, যা বলে, খ্রিস্টানদের মধ্যে এমন আলিম ও রুহবান আছে, যারা অহংকার করে না। একই রুহবান শব্দ, এবার প্রশংসায়। ২:১৮৮ আয়াত নিষেধ করে পরস্পরের সম্পদ বিল-বাতিল খেতে, ঠিক আমাদের আয়াতের শব্দে, আর ঘুষ দিয়ে বিচারকের কাছে তা পৌঁছাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Settling What Is Owed",
          "bn": "পাওনা মিটিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir calls the hoarders the third kind of people's heads, after scholars and devotees: people depend on all three, and when they go bad, people go bad. So the verse reaches anyone whom others rely on. In practice, fix one date a year to work out the zakat on gold, silver and savings, rather than guessing, and pay it before the money finds other uses.",
            "bn": "ইবন কাসীর এই জমাকারীদের বলেন সমাজের মাথাদের তৃতীয় শ্রেণি, আলিম আর আবেদদের পরে। মানুষ এই তিনটি দলের উপরই নির্ভর করে। তারা নষ্ট হলে মানুষও নষ্ট হয়। তাই যার উপর অন্যরা ভরসা করে, আয়াত তার কাছেও পৌঁছায়। কাজের কথা হলো: বছরে একটা নির্দিষ্ট দিন ঠিক করুন। সেদিন অনুমানে নয়, হিসাব করে সোনা, রুপা আর সঞ্চয়ের যাকাত বের করুন। টাকাটা অন্য কোথাও খরচ হয়ে যাওয়ার আগেই তা আদায় করে দিন।"
          },
          {
            "en": "As-Sa'di counts the maintenance owed to a wife and relatives among what may not be held back, so holding back what a dependent parent is owed falls under it too. Al-Qurtubi adds that whoever spends wealth in sin is worse off than whoever hoards it. And for anyone paid to teach, preach or judge, as-Sa'di gives the test: the money was given so that you would guide.",
            "bn": "সা'দী স্ত্রী ও আত্মীয়দের প্রাপ্য খরচকেও সেই জিনিসের মধ্যে গোনেন, যা আটকে রাখা যায় না। তাই নির্ভরশীল মা-বাবার প্রাপ্য আটকে রাখাও এর আওতায় পড়ে। কুরতুবী যোগ করেন, যে সম্পদ গুনাহের পথে খরচ করে, তার অবস্থা জমাকারীর চেয়েও খারাপ। আর যারা পড়ানো, ওয়াজ বা বিচারের জন্য টাকা পান, তাদের জন্য সা'দীর কথাই কষ্টিপাথর: টাকাটা দেওয়া হয়েছিল, যাতে আপনি পথ দেখান।"
          }
        ]
      },
      {
        "h": {
          "en": "Words to Hoard Instead",
          "bn": "জমিয়ে রাখার মতো কথা"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment with a report from Ahmad's Musnad in which Shaddad ibn Aws relates that when people hoard gold and silver, these words should be hoarded instead. That link could not be confirmed here on a collection page. An-Nasa'i (1304) records the supplication itself from Shaddad, as something the Prophet ﷺ used to say in his prayer, without the hoarding preface and with no grading given.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন আহমাদের মুসনাদ থেকে একটি বর্ণনা দিয়ে। সেখানে শাদ্দাদ ইবন আওস (রাঃ) জানান, মানুষ যখন সোনা-রুপা জমাবে, তখন তার বদলে এই কথাগুলো জমিয়ে রাখতে হবে। এই যোগসূত্রটি এখানে কোনো হাদিস-সংকলনের পাতায় যাচাই করা যায়নি। দোয়াটি নিজে নাসাঈ (১৩০৪) শাদ্দাদ (রাঃ) থেকে এনেছেন, নবী ﷺ নামাযে যা বলতেন। তবে সেখানে জমানোর ভূমিকাটি নেই, আর হাদিসটির মান সম্পর্কেও সেখানে কিছু বলা নেই।"
          },
          {
            "en": "In an-Nasa'i's wording: \"O Allah, I ask You for steadfastness in all my affairs and determination in following the right path, I ask You to make me thankful for Your blessings and to make me worship You properly. I ask You for a sound heart and a truthful tongue. I ask You for the best of what You know and I seek refuge in You from the worst of what You know and I seek Your forgiveness for what You know.\"",
            "bn": "নাসাঈর ভাষায়: \"হে আল্লাহ, আমি তোমার কাছে চাই সব কাজে অবিচলতা আর সঠিক পথে দৃঢ় সংকল্প। তোমার কাছে চাই তোমার নিয়ামতের শোকর আর তোমার সুন্দর ইবাদত। তোমার কাছে চাই সুস্থ অন্তর আর সত্যবাদী জিহ্বা। তুমি যা জানো তার কল্যাণ তোমার কাছে চাই, তুমি যা জানো তার অনিষ্ট থেকে তোমার আশ্রয় চাই, আর তুমি যা জানো তার জন্য তোমার কাছে ক্ষমা চাই।\""
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Gold",
          "bn": "আপনার সোনা নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "When did I last work out, rather than assume, what is due on what I own? Is there money I keep only because letting it go frightens me, not because I need it? Who depends on me for what I am obliged to give, and am I late with it? If the words of 9:35 were spoken over my savings, what would they find there?",
            "bn": "শেষ কবে আমি অনুমান না করে হিসাব কষে দেখেছি, আমার সম্পদে কী পাওনা হয়েছে? এমন টাকা কি আছে, যা রেখে দিই প্রয়োজনের জন্য নয়, ছেড়ে দিতে ভয় লাগে বলে? যা দেওয়া আমার উপর ফরজ, তার জন্য কারা আমার দিকে তাকিয়ে আছে, আর দিতে কি আমার দেরি হচ্ছে? ৯:৩৫ আয়াতের কথাগুলো যদি আমার সঞ্চয়ের উপর বলা হয়, সেখানে কী পাওয়া যাবে?"
          },
          {
            "en": "Has payment, praise or deference for what I know of the religion ever softened what I should have said plainly? When I speak of another community, do I keep the word many, or let it quietly become all? And when two Companions read one verse two ways, as here, can I hold both readings with respect and still act on what is clearly due?",
            "bn": "দ্বীনের যতটুকু জানি, তার বিনিময়ে পাওয়া টাকা, প্রশংসা বা খাতির কি কখনো আমার সোজা কথাকে নরম করে দিয়েছে? অন্য কোনো সম্প্রদায়ের কথা বলার সময় আমি কি 'অনেকে' শব্দটা ধরে রাখি, নাকি চুপচাপ তা 'সবাই' হয়ে যায়? আর এখানে যেমন দুই সাহাবি একই আয়াত দুইভাবে পড়েছেন, আমি কি দুটি পাঠকেই সম্মান করতে পারি, আর যা স্পষ্টভাবে পাওনা, তা আদায়ও করতে পারি?"
          }
        ]
      }
    ]
  },
  "9:38": {
    "sections": [
      {
        "h": {
          "en": "From the Calendar to the March",
          "bn": "মাসের হিসাব থেকে অভিযানের ডাকে"
        },
        "p": [
          {
            "en": "The verses just before it deal with the reckoning of months. 9:36 fixes the year at twelve, four of them sacred, and 9:37 condemns the practice of shifting a sacred month to suit a season. Then the address changes. Ya ayyuha alladhina amanu, O you who have believed, and what follows is a reproach. Ibn Kathir opens his comment by calling this verse the beginning of a rebuke to those who stayed behind from the Messenger of Allah ﷺ in the campaign of Tabuk.",
            "bn": "ঠিক আগের আয়াতগুলোর বিষয় মাসের হিসাব। ৯:৩৬ বছরের মাস বারোটি বলে স্থির করে, যার চারটি নিষিদ্ধ। ৯:৩৭ মৌসুমের সুবিধামতো নিষিদ্ধ মাস পিছিয়ে দেওয়ার রীতিকে নিন্দা করে। এরপর সম্বোধন বদলে যায়। ইয়া আইয়্যুহাল্লাযীনা আমানূ, হে ঈমানদারগণ, আর তার পরে যা আসে তা ভর্ৎসনা। ইবন কাসীর তাঁর ব্যাখ্যা শুরুই করেন এই বলে যে, তাবুক অভিযানে যারা আল্লাহর রাসূল ﷺ-এর সঙ্গে না গিয়ে পেছনে থেকে গিয়েছিল, তাদের প্রতি তিরস্কারের সূচনা এ আয়াত।"
          },
          {
            "en": "The commentators agree on the occasion. Al-Qurtubi states that there is no disagreement that the verse came down as a reproach over the staying behind at Tabuk, which took place in the ninth year of the Hijra, a year after the conquest of Makkah. At-Tabari describes the verse as Allah urging the believers among the Prophet's Companions toward the campaign against the Byzantines, which was the campaign of Tabuk. As-Sa'di adds that much of this surah came down about Tabuk.",
            "bn": "প্রেক্ষাপট নিয়ে তাফসীরকারেরা একমত। কুরতুবী বলেন, আয়াতটি যে তাবুকে পেছনে থেকে যাওয়া লোকদের তিরস্কার করে নাযিল হয়েছে, এতে কোনো মতভেদ নেই। তাবুক হয়েছিল হিজরতের নবম বছরে, মক্কা বিজয়ের এক বছর পর। তাবারীর ভাষায়, আয়াতটি রাসূলের সাহাবিদের মধ্যে যাঁরা ঈমানদার, তাঁদেরকে রোমানদের বিরুদ্ধে অভিযানে উদ্বুদ্ধ করছে, আর সেই অভিযানই তাবুক। সা'দী যোগ করেন, এ সূরার অনেকখানিই নাযিল হয়েছে তাবুক প্রসঙ্গে।"
          },
          {
            "en": "What made the call heavy is also recorded. At-Tabari relays Mujahid: they were ordered to Tabuk after the conquest, after at-Ta'if and after Hunayn, in the summer, when the dates were being picked, the fruit was ripe, they longed for shade, and setting out was hard on them. Al-Baghawi adds the distance, open deserts and a numerous enemy, and says the Prophet ﷺ, who usually veiled a campaign's destination, made it plain this time so people could prepare. As-Sa'di names the heat, the scant provision and the hard living.",
            "bn": "ডাকটা কেন ভারী লেগেছিল, তারও বিবরণ আছে। তাবারী মুজাহিদের কথা উদ্ধৃত করেন: মক্কা বিজয়, তায়েফ আর হুনাইনের পর তাদেরকে তাবুকে যাওয়ার হুকুম দেওয়া হয় গ্রীষ্মকালে। তখন খেজুর পাড়া চলছে, ফল পেকে উঠেছে, মন চাইছে ছায়া, আর বের হওয়া তাদের জন্য কষ্টকর হয়ে পড়েছিল। বাগাভী যোগ করেন দূরত্ব, বিশাল মরুপ্রান্তর আর শত্রুর সংখ্যার কথা। তিনি বলেন, নবী ﷺ সাধারণত অভিযানের গন্তব্য আড়ালে রাখতেন, কিন্তু এবার তা খোলাখুলি জানিয়ে দেন, যাতে লোকেরা প্রস্তুতি নিতে পারে। সা'দী উল্লেখ করেন প্রচণ্ড গরম, পাথেয়ের স্বল্পতা আর জীবনের টানাটানি।"
          }
        ]
      },
      {
        "h": {
          "en": "Ma Lakum, a Question That Reproves",
          "bn": "মা লাকুম: জবাব চাওয়া প্রশ্ন"
        },
        "p": [
          {
            "en": "Ma lakum: what is the matter with you? Al-Qurtubi explains that ma here is an interrogative whose meaning is taqrir and tawbikh, holding someone to what he has done and reproaching him for it. The implied sense, he says, is: what thing keeps you from this? It is the way Arabs say ma laka 'an fulanin mu'ridan, what is wrong with you, turning away from so-and-so. At-Tabari glosses it as ayyu shay'in amrukum, what is this affair of yours. Neither reads it as a request for information.",
            "bn": "মা লাকুম: তোমাদের হলো কী? কুরতুবী ব্যাখ্যা করেন, এখানে মা প্রশ্নবোধক শব্দ, তবে তার অর্থ তাকরীর ও তাওবীখ। অর্থাৎ যা করা হয়েছে তা স্বীকার করানো এবং তার জন্য তিরস্কার করা। তাঁর মতে ভেতরের অর্থটা হলো: কোন জিনিস তোমাদেরকে এ কাজ থেকে আটকে রাখছে? আরবরা যেমন বলে, মা লাকা আন ফুলানিন মু'রিদা, অমুকের দিক থেকে মুখ ফিরিয়ে আছ, তোমার হলো কী? তাবারী এর ব্যাখ্যা দেন আইয়্যু শাইয়িন আমরুকুম, তোমাদের এ কী অবস্থা। দুজনের কেউই একে তথ্য জানতে চাওয়া প্রশ্ন হিসেবে পড়েন না।"
          },
          {
            "en": "Idha qila lakum: when it is said to you. At-Tabari and al-Baghawi both name the speaker: when the Messenger of Allah ﷺ says to you. And the reproach comes under the name of faith. The Muyassar paraphrases the vocative as you who believed Allah and His Messenger and acted by His law. As-Sa'di hears a reminder inside it: will you not act on what faith requires and what certainty calls for, hastening to Allah's command and to His pleasure? The name they carry becomes the measure the heaviness is judged by.",
            "bn": "ইযা কীলা লাকুম: যখন তোমাদেরকে বলা হয়। কে বলছে, তাবারী আর বাগাভী দুজনেই তা জানিয়ে দেন: যখন আল্লাহর রাসূল ﷺ তোমাদেরকে বলেন। তিরস্কারটা আসছে ঈমানের নাম ধরে ডেকে। মুয়াসসার সম্বোধনটির ব্যাখ্যা দেয় এভাবে: তোমরা যারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছ আর তাঁর শরীয়ত অনুযায়ী আমল করেছ। সা'দী এর ভেতরে একটা স্মরণ করিয়ে দেওয়া শোনেন: ঈমানের দাবি আর ইয়াকীনের ডাক অনুযায়ী তোমরা কি কাজ করবে না, আল্লাহর হুকুমের দিকে আর তাঁর সন্তুষ্টির দিকে ছুটে যাবে না? যে নামে তাদের ডাকা হলো, ভারী হয়ে পড়াটা মাপা হচ্ছে সেই নামের মাপকাঠিতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Nafr, a Departure at Speed",
          "bn": "নাফর: তড়িঘড়ি বেরিয়ে পড়া"
        },
        "p": [
          {
            "en": "Infiru: go forth. At-Tabari gives the root's first sense: nafr is leaving one place for another because of something that has stirred a person to it. From it comes the nufur of a riding animal, its bolting. For going out to fight, he notes, the Arabs say nafara ila thaghri kadha, yanfiru nafran wa-nafiran, and he suspects this is one of the ways they mark a difference in who is being spoken of while the meaning stays the same. His gloss on the command itself is plain: go out from your homes to the place of your campaign.",
            "bn": "ইনফিরূ: বেরিয়ে পড়ো। তাবারী ধাতুটির মূল অর্থ বলেন: কোনো কিছু মানুষকে নাড়া দিলে তার কারণে এক জায়গা ছেড়ে আরেক জায়গায় চলে যাওয়ার নাম নাফর। বাহনের পশু হঠাৎ চমকে ছুটে পালালে তাকে বলে নুফূর, সেটাও এ থেকেই। যুদ্ধে বের হওয়ার বেলায় আরবরা বলে, নাফারা ইলা সাগরি কাযা, ইয়ানফিরু নাফরান ওয়া নাফীরা। তাবারীর ধারণা, কার সম্পর্কে বলা হচ্ছে সেই পার্থক্য বোঝাতে আরবরা এভাবে শব্দ আলাদা করে, যদিও অর্থ একই থাকে। আদেশটির ব্যাখ্যা তিনি সোজাসুজি দেন: নিজেদের ঘর ছেড়ে অভিযানের জায়গার দিকে বেরিয়ে যাও।"
          },
          {
            "en": "Al-Qurtubi's definition adds speed. Nafr, he says, is moving quickly from one place to another because of something that has happened. Of a person one says nafara ila al-amr, he hurried out to the matter; of an animal, nafarat, it bolted; and of pilgrims, nafara al-hajj min Mina, they set off from Mina. The word therefore holds both haste and a cause. The command asked for lightness; the answer from some was its opposite, weight settling toward the ground.",
            "bn": "কুরতুবীর সংজ্ঞায় যোগ হয় দ্রুততা। তিনি বলেন, কিছু একটা ঘটলে তার জন্য দ্রুত এক জায়গা থেকে আরেক জায়গায় সরে যাওয়াই নাফর। মানুষের বেলায় বলা হয় নাফারা ইলাল আমর, সে কাজের দিকে ছুটে বেরোল। পশুর বেলায় নাফারাত, সেটা চমকে পালাল। হাজিদের বেলায় নাফারাল হাজ্জু মিন মিনা, হাজিরা মিনা থেকে রওনা দিল। শব্দটার ভেতরে তাই তাড়া আছে, কারণও আছে। আদেশটা চেয়েছিল হালকা পায়ে সাড়া। কারও কারও জবাব ছিল ঠিক উল্টো: মাটির দিকে ভার ছেড়ে দিয়ে বসে পড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Iththaqaltum, Weight Settling Down",
          "bn": "ইছছাকালতুম: নিচের দিকে ভার"
        },
        "p": [
          {
            "en": "Iththaqaltum ila al-ard: you grew heavy toward the earth. Both at-Tabari and al-Qurtubi explain the form. It comes from thiql, weight, and the base is tathaqaltum; the ta has merged into the tha that follows, and a connecting alif is added so that the word can be pronounced from its start. Each gives a parallel, iddaraku in 7:38, and al-Qurtubi lists others of the same build. He also records, through al-Mahdawi, that al-A'mash recited it in the unmerged form, tathaqaltum.",
            "bn": "ইছছাকালতুম ইলাল আরদ: তোমরা মাটির দিকে ভারী হয়ে পড়লে। শব্দটির গঠন তাবারী আর কুরতুবী দুজনেই ব্যাখ্যা করেন। এর উৎস সিকল, অর্থাৎ ভার, আর মূল রূপ তাছাকালতুম। পরের ছা-এর মধ্যে তা মিশে গেছে, আর শুরু থেকে উচ্চারণ করা যায় সেজন্য সামনে একটি সংযোগের আলিফ যোগ হয়েছে। দুজনেই একই গঠনের উদাহরণ দেন ৭:৩৮ আয়াতের ইদ্দারাকূ, আর কুরতুবী এমন আরও কয়েকটি শব্দের তালিকা দেন। তিনি মাহদাবীর সূত্রে এটাও জানান যে আ'মাশ শব্দটি না মিলিয়ে মূল রূপে তাছাকালতুম পড়তেন।"
          },
          {
            "en": "The meaning is where they differ in emphasis. At-Tabari reads it as weight toward staying put: you were heavy toward keeping to your land and your dwellings and sitting in them. Al-Qurtubi reports two readings from the commentators: heavy toward the comforts of the earth, or toward remaining on the earth. He sets it beside akhlada ila al-ard in 7:176, clinging to the earth, and calls the phrase a rebuke for leaving the campaign and a reproach for holding back from hastening out.",
            "bn": "অর্থের দিক থেকে জোর পড়েছে ভিন্ন ভিন্ন জায়গায়। তাবারী একে পড়েন এক জায়গায় আটকে থাকার ভার হিসেবে: নিজেদের এলাকা আর ঘরবাড়ি আঁকড়ে সেখানে বসে থাকার দিকে তোমরা ভারী হয়ে পড়েছ। কুরতুবী তাফসীরকারদের কাছ থেকে দুটি ব্যাখ্যা আনেন: মাটির আরাম-আয়েশের দিকে ভারী হওয়া, অথবা মাটিতে থেকে যাওয়ার দিকে। তিনি একে ৭:১৭৬ আয়াতের আখলাদা ইলাল আরদ, মাটি আঁকড়ে ধরা, কথাটার পাশে রাখেন। তাঁর ভাষায় কথাটি অভিযান ছেড়ে দেওয়ার জন্য ভর্ৎসনা, আর দ্রুত বেরিয়ে পড়া থেকে পিছিয়ে বসে থাকার জন্য তিরস্কার।"
          },
          {
            "en": "Others join both strands. Ibn Kathir: you became sluggish and inclined toward staying in ease and comfort and pleasant fruit. As-Sa'di: you became sluggish and inclined to the earth, to ease and stillness on it. The Muyassar: you were sluggish and kept to your homes. The heaviness is described from outside and inside: a body that will not rise, and a heart that has found something it would rather keep.",
            "bn": "অন্যরা দুটো দিক একসঙ্গে ধরেন। ইবন কাসীর বলেন, তোমরা অলস হয়ে পড়েছ, আরাম-আয়েশ আর পাকা ফলের মাঝে থেকে যাওয়ার দিকে ঝুঁকেছ। সা'দী বলেন, তোমরা অলস হয়েছ, মাটির দিকে, সেখানকার আরাম আর স্থিরতার দিকে ঝুঁকে পড়েছ। মুয়াসসার বলে, তোমরা আলসেমি করেছ আর ঘরে বসে থেকেছ। ভারটার বর্ণনা তাই বাইরে থেকেও আছে, ভেতর থেকেও। একদিকে শরীর, যা উঠতে চায় না। অন্যদিকে মন, যা এমন কিছু পেয়ে গেছে যা ছাড়তে চায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Min, Meaning In Place Of",
          "bn": "মিন, অর্থাৎ বদলে"
        },
        "p": [
          {
            "en": "A-raditum bil-hayati ad-dunya min al-akhira: are you content with the life of this world rather than the Hereafter? Al-Qurtubi stops on the small word min. Here, he says, it carries the sense of badal, exchange: are you content with the bliss of this world in place of the bliss of the Hereafter? He supports it from 43:60, where Allah says He could have made from among you angels on the earth, meaning in place of you, and from a line of poetry wishing for a cooled drink in place of Zamzam water.",
            "bn": "আরাদীতুম বিল হায়াতিদ দুনইয়া মিনাল আখিরাহ: আখিরাতের বদলে দুনিয়ার জীবন নিয়েই কি তোমরা সন্তুষ্ট? কুরতুবী ছোট্ট শব্দ মিন-এর কাছে থামেন। তিনি বলেন, এখানে মিন বদল অর্থ বহন করে, অর্থাৎ বিনিময়: আখিরাতের নিয়ামতের জায়গায় দুনিয়ার নিয়ামত পেয়েই কি তোমরা খুশি? এর সমর্থনে তিনি আনেন ৪৩:৬০ আয়াত। সেখানে আল্লাহ বলেন, তিনি চাইলে তোমাদের মধ্য থেকে ফেরেশতা বানাতে পারতেন যারা পৃথিবীতে থাকত, অর্থাৎ তোমাদের বদলে। সঙ্গে আনেন এক কবির পঙ্‌ক্তি, যেখানে কবি যমযমের পানির বদলে এক চুমুক ঠান্ডা পানি পাওয়ার আকাঙ্ক্ষা করছেন।"
          },
          {
            "en": "The others describe the same trade. At-Tabari: content with a share of this world and its ease, taken in exchange for the bliss of the Hereafter and what Allah keeps for the God-fearing in His gardens. Ibn Kathir: why have you acted so, out of contentment with this world instead of the Hereafter? As-Sa'di goes furthest: your state is only that of someone content with this world, striving for it and careless of the Hereafter, as though he did not believe in it. He is describing a likeness of their state; the verse itself still calls them those who believed.",
            "bn": "বাকিরাও একই লেনদেনের কথা বলেন। তাবারী বলেন, আখিরাতের নিয়ামত আর আল্লাহ তাঁর জান্নাতে মুত্তাকীদের জন্য যা রেখেছেন, তার বিনিময়ে দুনিয়ার ভাগ আর তার আরামে সন্তুষ্ট হয়ে যাওয়া। ইবন কাসীর বলেন, তোমরা এমন করলে কেন? আখিরাতের বদলে দুনিয়াতে খুশি হয়ে গেছ বলে? সা'দী সবচেয়ে দূর পর্যন্ত যান। তাঁর কথায়, তোমাদের অবস্থা ঠিক সেই লোকের মতো, যে দুনিয়া নিয়ে সন্তুষ্ট, তারই জন্য দৌড়ায়, আখিরাতের পরোয়া করে না, যেন সে আখিরাতে ঈমানই আনেনি। তিনি তাদের অবস্থার একটা উপমা দিচ্ছেন। আয়াত নিজে কিন্তু তখনও তাদের ডাকছে ঈমানদার বলেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Finger in the Sea",
          "bn": "আঙুল আর অথৈ সাগর"
        },
        "p": [
          {
            "en": "Fa-ma mata'u al-hayati ad-dunya fil-akhirati illa qalil: yet the enjoyment of this world's life, in the Hereafter, is only little. At-Tabari glosses qalil as yasir, slight: whatever people enjoy of this world's living and pleasures, set within the bliss of the Hereafter and the honour Allah has prepared for those who obey Him, is small. He draws the instruction out: seek that bliss, then, through obedience to Him and through hastening to answer His command to go out. Ibn Kathir says Allah, having asked, now turns them away from this world and toward desire for the Hereafter.",
            "bn": "ফামা মাতাউল হায়াতিদ দুনইয়া ফিল আখিরাতি ইল্লা কালীল: অথচ আখিরাতের তুলনায় দুনিয়ার জীবনের ভোগ সামান্যই। তাবারী কালীল-এর অর্থ করেন ইয়াসীর, অল্প। দুনিয়ার জীবনযাত্রা আর ভোগবিলাস থেকে মানুষ যা কিছু উপভোগ করে, আখিরাতের নিয়ামত আর আনুগত্যকারীদের জন্য আল্লাহর প্রস্তুত রাখা সম্মানের পাশে রাখলে তা খুবই সামান্য। এখান থেকে তিনি নির্দেশনাও বের করেন: তাহলে সেই নিয়ামত খোঁজো তাঁর আনুগত্যের মাধ্যমে, আর বের হওয়ার যে হুকুম তিনি দিয়েছেন তাতে দ্রুত সাড়া দিয়ে। ইবন কাসীর বলেন, প্রশ্ন করার পর আল্লাহ এবার তাদের মন দুনিয়া থেকে ফিরিয়ে আখিরাতের দিকে আগ্রহী করে তুলছেন।"
          },
          {
            "en": "Ibn Kathir then cites a hadith through Ahmad's chain from al-Mustawrid of Banu Fihr, and notes that Muslim alone recorded it. In Sahih Muslim (2858) al-Mustawrid reports that the Messenger of Allah ﷺ said: \"By Allah, this world compared to the Hereafter is only like what one of you does when he puts this finger of his into the sea: let him look at what it comes back with.\" A narrator, Yahya, pointed with his forefinger as he said it. The hadith is general and not tied to this verse's occasion.",
            "bn": "ইবন কাসীর এরপর আহমাদের সনদে বনু ফিহরের মুসতাওরিদ (রাঃ)-এর একটি হাদীস আনেন, আর জানান যে এটি এককভাবে মুসলিম বর্ণনা করেছেন। সহীহ মুসলিমে (২৮৫৮) মুসতাওরিদ (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"আল্লাহর কসম, আখিরাতের তুলনায় দুনিয়া ঠিক তেমন, যেমন তোমাদের কেউ তার এই আঙুলটি সাগরে ডোবায়। তারপর সে দেখুক, আঙুলটা কী নিয়ে ফেরে।\" বর্ণনাকারী ইয়াহইয়া কথাটা বলার সময় তর্জনী দিয়ে ইশারা করেছিলেন। হাদীসটি সাধারণ, এ আয়াতের নাযিলের প্রেক্ষাপটের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "Ibn Kathir gathers other images. Ath-Thawri reports from al-A'mash on this clause: like a rider's provisions. Ibn Kathir also relays, through Ibn Abi Hatim, a report from Abu Hurayra about how a good deed is multiplied, which ends with this verse being recited; no grading is given, and it is only mentioned here. And he tells of 'Abd al-'Aziz ibn Marwan, who asked on his deathbed to see his shroud, looked at it and said: is this all I have of the great deal I leave behind? Then he turned away weeping.",
            "bn": "ইবন কাসীর আরও কিছু ছবি জড়ো করেন। সাওরী আ'মাশ থেকে এ অংশ সম্পর্কে বর্ণনা করেন: মুসাফিরের পাথেয়র মতো। ইবন কাসীর ইবন আবী হাতিমের সূত্রে আবু হুরায়রা (রাঃ) থেকে নেক আমলের প্রতিদান কয়েক গুণ হওয়া বিষয়ে একটি বর্ণনাও আনেন, যার শেষে এ আয়াত তিলাওয়াত করা হয়েছে। এর কোনো মান নির্ণয় দেওয়া নেই, তাই এখানে শুধু উল্লেখ করা হলো। তিনি আবদুল আযীয ইবন মারওয়ানের কথাও বলেন। মৃত্যুশয্যায় তিনি নিজের কাফন দেখতে চাইলেন। সেটা সামনে রাখা হলে তাকিয়ে বললেন, এত কিছু রেখে যাচ্ছি, তার মধ্যে আমার ভাগে কি শুধু এটুকুই? তারপর মুখ ফিরিয়ে কাঁদতে লাগলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rest That Toil Buys",
          "bn": "পরিশ্রমে কেনা বিশ্রাম"
        },
        "p": [
          {
            "en": "For al-Qurtubi, Tabuk and the call to it came in the full heat of summer, with the fruit ripe and the shade cool, and sluggishness took hold of them, so they held back and grew heavy. Allah rebuked them with this verse and faulted their preferring this world to the Hereafter. Then he states the principle: Allah reproached them for preferring rest in this world to rest in the Hereafter, since the rest of the Hereafter is reached only through the toil of this world.",
            "bn": "কুরতুবীর বর্ণনায়, তাবুক আর তার ডাক এসেছিল ভরা গ্রীষ্মের তাপে, যখন ফল পাকা আর ছায়া শীতল। লোকদের ওপর আলসেমি চেপে বসল, তারা পিছিয়ে বসে রইল, ভারী হয়ে পড়ল। আল্লাহ এ আয়াতে তাদের ভর্ৎসনা করলেন, আর আখিরাতের ওপর দুনিয়াকে প্রাধান্য দেওয়ার দোষ ধরলেন। তারপর কুরতুবী মূল কথাটা বলে দেন: আখিরাতের আরামের চেয়ে দুনিয়ার আরামকে বেছে নেওয়ার জন্যই আল্লাহ তাদের তিরস্কার করেছেন। কারণ আখিরাতের আরাম মেলে কেবল দুনিয়ার পরিশ্রমের পথ ধরেই।"
          },
          {
            "en": "As-Sa'di turns the clause into an argument. Has Allah not given you minds to weigh things with, to see which is more deserving of being preferred? Is not this world, from its first day to its last, without any proportion to the Hereafter? And what is a person's very short lifespan within it, that he should make it the goal beyond which there is none, his effort and care never passing a brief life full of troubles and dangers? He closes with an oath: by Allah, no one in whose heart faith has settled prefers this world to the Hereafter.",
            "bn": "সা'দী এ অংশটিকে একটা যুক্তিতে রূপ দেন। আল্লাহ কি তোমাদের এমন বুদ্ধি দেননি, যা দিয়ে বিষয়গুলো মেপে দেখতে পারো কোনটা অগ্রাধিকারের বেশি হকদার? দুনিয়া, তার শুরু থেকে শেষ পর্যন্ত, আখিরাতের সঙ্গে তুলনারই যোগ্য নয়, তাই না? তাহলে এর ভেতরে মানুষের খুবই ছোট্ট আয়ুর মূল্য কতটুকু, যে সেটাকেই সে চূড়ান্ত লক্ষ্য বানিয়ে নেবে? তার চেষ্টা, খাটুনি আর চিন্তা দুঃখ-কষ্ট আর বিপদে ভরা এই সংক্ষিপ্ত জীবনের সীমা পেরোবে না? শেষে তিনি কসম করে বলেন: আল্লাহর কসম, যার অন্তরে ঈমান স্থির হয়ে বসেছে, সে আখিরাতের ওপর দুনিয়াকে প্রাধান্য দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call Tied to One Day",
          "bn": "নির্দিষ্ট দিনের এক ডাক"
        },
        "p": [
          {
            "en": "The next verse follows at once. 9:39 warns that if they do not go forth, He will punish them and replace them with another people, and they will not harm Him at all. 9:40 then turns to the Prophet ﷺ himself: if you do not help him, Allah has already helped him, in the cave. Mujahid, in at-Tabari, adds that they said the heavy are those with needs, property and work, and Allah sent down 9:41: go forth, light and heavy. The help never hung on those who stayed; the loss would be theirs.",
            "bn": "পরের আয়াত সঙ্গে সঙ্গেই আসে। ৯:৩৯ সতর্ক করে, তোমরা না বের হলে তিনি তোমাদের শাস্তি দেবেন, তোমাদের জায়গায় অন্য জাতি নিয়ে আসবেন, আর তোমরা তাঁর কোনো ক্ষতিই করতে পারবে না। এরপর ৯:৪০ ফিরে তাকায় নবী ﷺ-এর দিকে: তোমরা তাঁকে সাহায্য না করলে কী, আল্লাহ তো গুহায় তাঁকে আগেই সাহায্য করেছেন। তাবারীতে মুজাহিদ যোগ করেন, তারা বলেছিল, ভারী তো সে, যার প্রয়োজন আছে, জমিজমা আছে, কাজ আছে। তখন আল্লাহ নাযিল করেন ৯:৪১: হালকা হও বা ভারী, বেরিয়ে পড়ো। সাহায্য কখনো পেছনে থাকা লোকদের ওপর নির্ভর করেনি। ক্ষতিটা হতো তাদেরই।"
          },
          {
            "en": "Who exactly is being reproached? Ma'arif al-Qur'an sorts those who stayed behind from Tabuk: some had genuine excuses, accepted in 9:91; some stayed from mere inertia without an excuse, and 9:102, 9:106 and 9:118 speak of them and of their repentance being accepted; and there were hypocrites. It says this verse concerns those who held back from inertia, and that the number who stayed was small beside those who went. That fits the verse's own address: believers, rebuked by name, not written off.",
            "bn": "ঠিক কাদের তিরস্কার করা হচ্ছে? মাআরিফুল কুরআন তাবুক থেকে পিছিয়ে থাকা লোকদের কয়েক ভাগে ভাগ করে। কারও ছিল সত্যিকারের ওজর, ৯:৯১ আয়াতে তা কবুল করা হয়েছে। কেউ কোনো ওজর ছাড়াই নিছক আলসেমিতে থেকে গিয়েছিল। ৯:১০২, ৯:১০৬ ও ৯:১১৮ আয়াত তাদের কথা বলে এবং তাদের তওবা কবুলের খবর দেয়। আর ছিল মুনাফিকরা। মাআরিফুল কুরআনের মতে এ আয়াত সেই আলসেমিতে পিছিয়ে থাকা লোকদের সম্পর্কে, আর যারা গিয়েছিল তাদের তুলনায় পেছনে থাকাদের সংখ্যা ছিল অল্প। আয়াতের নিজের সম্বোধনও তাই বলে: ঈমানদারদের নাম ধরে তিরস্কার করা হচ্ছে, বাদ দিয়ে দেওয়া হচ্ছে না।"
          },
          {
            "en": "This needs saying plainly. The verse records one call, made by the Messenger of Allah ﷺ for one campaign in the ninth year of the Hijra, and the reproach of those who did not answer it. This article issues no call to arms, and the verse licenses nothing against any person or community living today. What it hands every reader is its question. When something Allah has asked of me arrives at a hard hour, which way do I lean, and what am I content to take in place of what I leave?",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি ডাকের কথা বলে, যা আল্লাহর রাসূল ﷺ হিজরতের নবম বছরে একটি নির্দিষ্ট অভিযানের জন্য দিয়েছিলেন, আর যারা সে ডাকে সাড়া দেয়নি তাদের তিরস্কারের কথা। এ লেখা কাউকে অস্ত্র ধরার ডাক দেয় না, আর আয়াতটিও আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতি দেয় না। প্রত্যেক পাঠকের হাতে আয়াত তুলে দেয় তার প্রশ্নটা। আল্লাহ আমার কাছে যা চেয়েছেন তা যখন কঠিন সময়ে এসে পৌঁছায়, আমি কোন দিকে ঝুঁকি? আর যা ছেড়ে যাচ্ছি, তার বদলে কী পেয়েই আমি সন্তুষ্ট থাকি?"
          }
        ]
      }
    ]
  },
  "9:40": {
    "sections": [
      {
        "h": {
          "en": "Help Already Given",
          "bn": "সাহায্য তো আগেই এসেছে"
        },
        "p": [
          {
            "en": "The verse is spoken into the reproach over Tabuk. In 9:38 the believers are asked why, when told to go forth in the way of Allah, they cling heavily to the earth, and 9:39 warns that they could be replaced by another people. Al-Qurtubi says illa tansuruhu, if you do not help him, means helping him by marching out with him to Tabuk, and that Allah reproached them after His Prophet ﷺ had returned from it.",
            "bn": "আয়াতটি এসেছে তাবুক অভিযান নিয়ে তিরস্কারের মাঝখানে। ৯:৩৮ আয়াতে আল্লাহ মুমিনদের জিজ্ঞেস করেন, আল্লাহর পথে বের হতে বলা হলে তোমরা মাটি আঁকড়ে ভারী হয়ে পড়ো কেন। ৯:৩৯ আয়াত সতর্ক করে, তাদের জায়গায় অন্য এক জাতিকে আনা হতে পারে। কুরতুবী বলেন, ইল্লা তানসুরূহু, অর্থাৎ যদি তোমরা তাঁকে সাহায্য না করো, এর মানে তাবুকে তাঁর সঙ্গে বেরিয়ে তাঁকে সাহায্য করা। নবী ﷺ সেখান থেকে ফিরে আসার পর আল্লাহ তাদের তিরস্কার করেন।"
          },
          {
            "en": "At-Tabari reads the verse as Allah informing the Companions that He has taken charge of helping His Messenger against the enemies of his religion, whether they helped him or not, and reminding them that He did so when the Prophet ﷺ had few with him and his enemy was many. How then, he asks, now that his numbers are many and the enemy's few? Mujahid, in his report, hears a promise: I will help him as I helped him then. As-Sa'di adds that Allah has no need of them, and helped him at his fewest and weakest.",
            "bn": "তাবারীর পাঠে আয়াতটি সাহাবীদের প্রতি আল্লাহর এক ঘোষণা। রাসূলকে তাঁর দ্বীনের শত্রুদের বিরুদ্ধে সাহায্য করার দায়িত্ব আল্লাহ নিজেই নিয়েছেন, তারা সাহায্য করুক বা না করুক। সঙ্গে একটা কথা মনে করিয়ে দেওয়া হচ্ছে: নবী ﷺ-এর সঙ্গী যখন অল্প আর শত্রু অনেক, তখনই আল্লাহ তাঁকে সাহায্য করেছেন। তাবারী প্রশ্ন রাখেন, তাহলে এখন, যখন তাঁর লোক অনেক আর শত্রু অল্প, তখন কেমন হবে? তাবারীর বর্ণনায় মুজাহিদ এতে একটা প্রতিশ্রুতি শোনেন: তখন যেভাবে সাহায্য করেছি, এখনো সেভাবেই করব। সা'দী যোগ করেন, তাদের প্রতি আল্লাহর কোনো প্রয়োজন নেই। তিনি তাঁকে সাহায্য করেছেন একেবারে অল্প ও দুর্বল অবস্থায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Driven Out, One of Two",
          "bn": "বিতাড়িত, দুজনের একজন"
        },
        "p": [
          {
            "en": "Idh akhrajahu alladhina kafaru: when those who disbelieved drove him out. Ibn Kathir places it in the year of the Hijrah, when the idolaters resolved to kill him, imprison him or banish him, the three choices 8:30 names. At-Tabari says they were of Quraysh and drove him from his homeland and his house. Al-Qurtubi notes that the Prophet ﷺ in fact left of his own accord, in flight, yet the verse ascribes the act to them, because it was their pressure that forced him to it.",
            "bn": "ইয আখরাজাহুল্লাযীনা কাফারূ: যখন কাফিররা তাঁকে বের করে দিয়েছিল। ইবন কাসীর এটিকে হিজরতের বছরের ঘটনা বলেন। মুশরিকরা তখন তাঁকে হত্যা, বন্দি বা নির্বাসনের ফন্দি এঁটেছিল, ঠিক যে তিনটি পথের কথা ৮:৩০ আয়াতে আছে। তাবারী বলেন, এরা কুরাইশের লোক। তারা তাঁকে তাঁর জন্মভূমি ও ঘর থেকে বের করে দিয়েছিল। কুরতুবী একটা সূক্ষ্ম দিক দেখান। নবী ﷺ আসলে নিজেই বের হয়েছিলেন, পালিয়ে। তবু আয়াত কাজটাকে তাদের নামে লিখেছে, কারণ তাদের চাপই তাঁকে এতে বাধ্য করেছিল।"
          },
          {
            "en": "Thaniya ithnayn, the second of two. At-Tabari explains the idiom: the Arabs say huwa thani ithnayn for one of the two, as thalith thalatha is one of three, unlike akhu sitta, said of a brother who stands outside the count he is named by. Al-Qurtubi reads it as a state: they sent him out alone of all people except Abu Bakr. At-Tabari names the pair, the Messenger of Allah ﷺ and Abu Bakr (RA), the two who fled from Quraysh and hid in the cave; al-Baghawi, as-Sa'di and the Muyassar name the same two.",
            "bn": "সানিয়াসনাইন: দুজনের দ্বিতীয়জন। তাবারী বাগধারাটি বুঝিয়ে দেন। আরবরা 'সানিস নাইন' বলে বোঝায় দুজনের একজন, যেমন 'সালিসু সালাসা' মানে তিনজনের একজন। 'আখু সিত্তা', অর্থাৎ ছয়জনের ভাই, এর থেকে আলাদা, কারণ সেখানে ভাই ওই ছয়জনের বাইরের কেউ। কুরতুবী শব্দটিকে অবস্থার বর্ণনা ধরেন: তারা তাঁকে বের করেছিল সব মানুষ থেকে একা করে, শুধু আবু বকর ছাড়া। দুজন কারা, তাবারী তা নাম ধরে বলেন: আল্লাহর রাসূল ﷺ আর আবু বকর (রাঃ)। তাঁরাই কুরাইশের হাত থেকে পালিয়ে গুহায় লুকিয়েছিলেন। বাগাভী, সা'দী ও মুয়াসসারও একই দুজনের নাম বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Nights in Thawr",
          "bn": "সাওরের গুহায় তিন রাত"
        },
        "p": [
          {
            "en": "Idh huma fil-ghar: when the two were in the cave. At-Tabari defines a ghar as a great hollow in a mountain, reports from Qatada that it is a mountain at Makkah called Thawr, and from az-Zuhri that they stayed there three nights. Ibn Kathir gives the purpose: to wait until the search parties turned back. Al-Baghawi quotes, through al-Bukhari's chain, 'Aishah's (RA) account: Asma' cut her waistband to tie their food bag, 'Abdullah ibn Abi Bakr brought them the news of Makkah each night, and 'Amir ibn Fuhayrah grazed sheep near them and brought milk.",
            "bn": "ইয হুমা ফিল গার: যখন তাঁরা দুজন গুহায় ছিলেন। তাবারীর সংজ্ঞায় 'গার' হলো পাহাড়ের বড় গহ্বর। কাতাদা থেকে তিনি বর্ণনা করেন, এটি মক্কার সাওর নামের এক পাহাড়ে। যুহরী থেকে বর্ণনা করেন, তাঁরা সেখানে তিনটি রাত কাটান। উদ্দেশ্য কী ছিল, ইবন কাসীর বলেন: পিছু নেওয়া দলগুলো ফিরে না যাওয়া পর্যন্ত অপেক্ষা। বাগাভী বুখারীর সনদে আয়েশা (রাঃ)-এর বর্ণনা উদ্ধৃত করেন। খাবারের থলের মুখ বাঁধতে আসমা (রাঃ) নিজের কোমরবন্ধ ছিঁড়ে দেন। আবদুল্লাহ ইবন আবি বকর প্রতি রাতে মক্কার খবর নিয়ে আসতেন। আমির ইবন ফুহাইরা কাছেই ছাগল চরাতেন আর তাঁদের দুধ পৌঁছে দিতেন।"
          },
          {
            "en": "Al-Qurtubi draws a lesson from the hiding itself. It shows, he says, that one may flee for one's religion out of fear of an enemy and conceal oneself in caves, rather than hand oneself to the enemy in the name of trusting Allah. Had Allah willed He could have protected His Prophet ﷺ in their midst, but this is His way with prophets and others. Al-Qurtubi calls it the clearest proof against anyone who says that fearing something besides Allah is a flaw in one's reliance on Him.",
            "bn": "লুকিয়ে থাকার ঘটনা থেকেই কুরতুবী একটা শিক্ষা বের করেন। তাঁর মতে এতে প্রমাণ মেলে, শত্রুর ভয়ে দ্বীন নিয়ে পালানো আর গুহায় আত্মগোপন করা জায়েয। আল্লাহর উপর ভরসার নাম করে নিজেকে শত্রুর হাতে তুলে দিতে হবে, এমন নয়। আল্লাহ চাইলে শত্রুদের মাঝখানেই তাঁর নবী ﷺ-কে রক্ষা করতে পারতেন। কিন্তু নবী ও অন্যদের বেলায় এটাই আল্লাহর নিয়ম। কেউ যদি বলে, আল্লাহর পাশাপাশি আর কিছুকে ভয় করা তাওয়াক্কুলের ত্রুটি, কুরতুবীর কাছে এ ঘটনা তার বিরুদ্ধে সবচেয়ে স্পষ্ট দলিল।"
          }
        ]
      },
      {
        "h": {
          "en": "I Am His Companion",
          "bn": "আমিই তাঁর সঙ্গী"
        },
        "p": [
          {
            "en": "Idh yaqulu li-sahibihi: when he said to his companion. Every commentary fetched for this verse names the companion as Abu Bakr (RA); Ibn Kathir calls him the Prophet's ﷺ friend and companion, Abu Bakr ibn Abi Quhafah. As-Sa'di writes that the verse gives Abu Bakr as-Siddiq a merit shared by none other in this community, and that the Muslims agree that he is the person meant. The Muyassar ends its brief gloss on the same note: in this verse is a great virtue of Abu Bakr as-Siddiq (RA).",
            "bn": "ইয ইয়াকূলু লিসাহিবিহী: যখন তিনি তাঁর সঙ্গীকে বলছিলেন। এ আয়াতের যত তাফসীর সামনে আছে, সবগুলোই সঙ্গীর নাম বলে আবু বকর (রাঃ)। ইবন কাসীর তাঁকে বলেন নবী ﷺ-এর বন্ধু ও সাথি, আবু বকর ইবন আবি কুহাফা। সা'দী লেখেন, এ আয়াতে আবু বকর সিদ্দীকের এমন এক মর্যাদা আছে, যা এই উম্মতে আর কারও নেই। তিনি আরও বলেন, আয়াতে যে তিনিই উদ্দেশ্য, এ ব্যাপারে মুসলিমরা একমত। মুয়াসসার তার ছোট ব্যাখ্যা শেষ করে এই কথায়: এ আয়াতে আবু বকর সিদ্দীক (রাঃ)-এর বড় ফজিলত রয়েছে।"
          },
          {
            "en": "At-Tabari preserves how the companion himself heard it. When Abu Bakr gave a sermon he asked who could recite Surat at-Tawbah; a man recited it, and when he reached when he said to his companion, do not grieve, Abu Bakr wept and said: I, by Allah, am his companion. At-Tabari gives it with his chain and no grading. Al-Baghawi reports from ash-Sha'bi that in this verse Allah reproached all the people of the earth except Abu Bakr, and al-Qurtubi cites Sufyan ibn 'Uyaynah that this verse took him out of the reproach.",
            "bn": "সঙ্গী নিজে আয়াতটি কীভাবে শুনেছিলেন, তাবারী তার একটি বর্ণনা রেখে গেছেন। আবু বকর (রাঃ) একবার খুতবায় জিজ্ঞেস করলেন, তোমাদের মধ্যে কে সূরা তাওবা পড়তে পারে? একজন বললেন, আমি। তিনি পড়তে লাগলেন। 'যখন তিনি তাঁর সঙ্গীকে বলছিলেন, দুঃখ করো না' পর্যন্ত পৌঁছাতেই আবু বকর কেঁদে ফেললেন আর বললেন: আল্লাহর কসম, আমিই তাঁর সেই সঙ্গী। তাবারী এটি নিজের সনদে আনেন, কোনো মান উল্লেখ করেন না। বাগাভী শা'বী থেকে বর্ণনা করেন, এ আয়াতে আল্লাহ পৃথিবীর সব মানুষকে তিরস্কার করেছেন, আবু বকর ছাড়া। কুরতুবী সুফিয়ান ইবন উয়াইনার কথা আনেন: এ আয়াত তাঁকে ওই তিরস্কারের বাইরে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Whose Third Is Allah",
          "bn": "দুজন, যাঁদের তৃতীয় আল্লাহ"
        },
        "p": [
          {
            "en": "The scene in the cave is told by Abu Bakr himself in Sahih al-Bukhari 3653, through Anas: I said to the Prophet ﷺ while I was in the Cave, If any of them should look under his feet, he would see us. He said, O Abu Bakr! What do you think of two (persons) the third of whom is Allah? Its standing is that of al-Bukhari's Sahih. Ibn Kathir cites the same narration through Imam Ahmad and says it is recorded in the two Sahihs.",
            "bn": "গুহার দৃশ্যটি আবু বকর (রাঃ) নিজেই বর্ণনা করেছেন, আনাস (রাঃ)-এর মাধ্যমে, সহীহ বুখারী ৩৬৫৩ নম্বরে: আমি গুহায় থাকা অবস্থায় নবী ﷺ-কে বললাম, ওদের কেউ যদি নিজের পায়ের নিচে তাকায়, তাহলেই আমাদের দেখে ফেলবে। তিনি বললেন, হে আবু বকর! সেই দুজন সম্পর্কে তোমার কী ধারণা, যাঁদের তৃতীয়জন আল্লাহ? বর্ণনাটির মান সহীহ বুখারীর মান। ইবন কাসীর এটি ইমাম আহমাদের সূত্রে এনে বলেন, দুই সহীহ গ্রন্থেই এটি আছে।"
          },
          {
            "en": "Inna Allaha ma'ana: Allah is with us. At-Tabari spells out the Prophet's ﷺ meaning: do not grieve, for Allah is with us and Allah is our helper, so the idolaters will not learn of us and will not reach us. Al-Qurtubi glosses the withness as help, care, protection and guarding, and quotes al-Muhasibi on the hadith: Allah was with the two by help and defence, not in the general sense that covers all creatures, as in 58:7, where He is the fourth of any three who confer, hearing and seeing disbeliever and believer alike.",
            "bn": "ইন্নাল্লাহা মাআনা: আল্লাহ আমাদের সঙ্গে আছেন। নবী ﷺ কী বোঝাতে চেয়েছিলেন, তাবারী খুলে বলেন: দুঃখ করো না, আল্লাহ আমাদের সঙ্গে, আল্লাহই আমাদের সাহায্যকারী। মুশরিকরা আমাদের খোঁজ পাবে না, আমাদের কাছে পৌঁছাতেও পারবে না। কুরতুবী এই সঙ্গে থাকার ব্যাখ্যা দেন সাহায্য, তত্ত্বাবধান, হেফাজত ও পাহারা দিয়ে। হাদীসটি নিয়ে তিনি মুহাসিবীর কথা আনেন: আল্লাহ ওই দুজনের সঙ্গে ছিলেন সাহায্য ও রক্ষা নিয়ে। এটা সেই সাধারণ অর্থ নয়, যা সব সৃষ্টিকে ঘিরে রাখে। সেই সাধারণ অর্থ আছে ৫৮:৭ আয়াতে: তিনজন গোপনে কথা বললে চতুর্থজন তিনি, কাফির-মুমিন সবার কথা শোনেন, সবাইকে দেখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fear Felt for Another",
          "bn": "অন্যের জন্য ভয়"
        },
        "p": [
          {
            "en": "Why la tahzan, do not grieve? At-Tabari says Abu Bakr feared the pursuers would learn where they were, and was distressed. Ibn Kathir names the object of the fear: that someone would come upon them and harm would reach the Messenger ﷺ, so the Prophet kept calming him and making him firm. Al-Baghawi says the grief was not cowardice but concern for the Messenger of Allah ﷺ, and reports, with no chain or grading, his words: If I am killed I am one man, but if you are killed the community perishes.",
            "bn": "লা তাহযান, দুঃখ করো না, কেন বলা হলো? তাবারী বলেন, পিছু নেওয়া লোকেরা তাঁদের অবস্থান জেনে যাবে, আবু বকর (রাঃ) এই ভয় পেয়েছিলেন, অস্থির হয়ে উঠেছিলেন। ভয়টা কিসের, ইবন কাসীর তা স্পষ্ট করেন: কেউ তাঁদের দেখে ফেলবে আর রাসূল ﷺ-এর ক্ষতি হবে। তাই নবী ﷺ বারবার তাঁকে শান্ত করছিলেন, দৃঢ় রাখছিলেন। বাগাভী বলেন, এ দুঃখ ভীরুতা থেকে নয়, আল্লাহর রাসূল ﷺ-এর জন্য মমতা থেকে। তিনি সনদ বা মান ছাড়াই আবু বকরের একটি কথা আনেন: আমি নিহত হলে একজন মানুষ মরবে, আর আপনি নিহত হলে গোটা উম্মত ধ্বংস হবে।"
          },
          {
            "en": "As-Sa'di draws two lessons from the exchange. Grief can come upon Allah's closest servants, the truthful ones, he says, yet when it comes the better course is to work at removing it, because it weakens the heart and slackens resolve. And the sakinah that meets it comes in proportion to how well a servant knows his Lord and trusts His true promise, and to his faith and courage. He also ties the calm to the words themselves: when his companion grew anxious, the Prophet ﷺ calmed him and said, do not grieve, Allah is with us.",
            "bn": "এই কথোপকথন থেকে সা'দী দুটি শিক্ষা নেন। আল্লাহর ঘনিষ্ঠ বান্দা, সিদ্দীকদেরও দুঃখ পেয়ে বসতে পারে। তবে দুঃখ এলে ভালো পথ হলো তা দূর করার চেষ্টা করা, কারণ দুঃখ মনকে দুর্বল করে, সংকল্প ঢিলা করে দেয়। আর তার জবাবে যে সাকীনা আসে, তা আসে বান্দা তার রবকে কতটা চেনে আর তাঁর সত্য প্রতিশ্রুতিতে কতটা ভরসা রাখে, সেই অনুপাতে। ঈমান আর সাহসের মাপেও তা কমবেশি হয়। প্রশান্তিকে সা'দী নবী ﷺ-এর কথার সঙ্গেও জুড়ে দেন: সঙ্গী অস্থির হলে তিনি তাঁকে শান্ত করলেন আর বললেন, দুঃখ করো না, আল্লাহ আমাদের সঙ্গে আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Upon Whom It Came Down",
          "bn": "সাকীনা নামল কার উপর"
        },
        "p": [
          {
            "en": "Fa-anzala Allahu sakinatahu 'alayhi: then Allah sent down His sakinah upon him. At-Tabari glosses it as His tranquillity and stillness; as-Sa'di as firmness, reassurance and a calm that steadies the heart. Upon whom is a real difference. At-Tabari says upon His Messenger, then adds: it has also been said, upon Abu Bakr. Ibn Kathir says upon the Messenger, in the better known of the two views, and records the other from Ibn 'Abbas and others, because the Messenger never ceased to have sakinah; he adds that a fresh sakinah for that hour is not ruled out.",
            "bn": "ফাআনযালাল্লাহু সাকীনাতাহু আলাইহি: তখন আল্লাহ তাঁর উপর নিজের সাকীনা নাযিল করলেন। তাবারী এর অর্থ করেন আল্লাহর দেওয়া প্রশান্তি ও স্থিরতা। সা'দীর ভাষায় এ হলো দৃঢ়তা, নিশ্চিন্ততা আর এমন স্থিরতা যা হৃদয়কে অটল রাখে। কার উপর নামল, এ নিয়ে সত্যিকারের মতভেদ আছে। তাবারী বলেন, তাঁর রাসূলের উপর। তারপর যোগ করেন, এ কথাও বলা হয়েছে যে আবু বকরের উপর। ইবন কাসীরের মতে দুই মতের মধ্যে বেশি প্রসিদ্ধটি হলো রাসূলের উপর। অন্য মতটি তিনি ইবন আব্বাস (রাঃ) ও অন্যদের থেকে আনেন, যুক্তি এই যে রাসূলের সঙ্গে সাকীনা তো সবসময়ই ছিল। ইবন কাসীর আরও বলেন, ওই মুহূর্তের জন্য নতুন করে বিশেষ সাকীনা আসায় এর সঙ্গে কোনো বিরোধ নেই।"
          },
          {
            "en": "Al-Baghawi lists the first view with qila, it is said, and gives the second in Ibn 'Abbas's name with the same reason. Al-Qurtubi sets out both and cites Ibn al-'Arabi, that his scholars held the second, upon Abu Bakr, to be the stronger: he was the one afraid for the Prophet ﷺ, and his heart settled when the Prophet ﷺ reassured him. Al-Qurtubi notes that the him of wa-ayyadahu then returns to the Prophet ﷺ, two pronouns pointing to different people, which he says is common in the Qur'an. The Muyassar places the calm in the Messenger's heart.",
            "bn": "বাগাভী প্রথম মতটি আনেন 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে। দ্বিতীয়টি আনেন ইবন আব্বাসের নামে, একই যুক্তিসহ। কুরতুবী দুটি মতই তুলে ধরেন। তিনি ইবন আরাবীর সূত্রে জানান, তাঁর আলেমদের কাছে দ্বিতীয় মত, অর্থাৎ আবু বকরের উপর, বেশি শক্তিশালী। কারণ ভয় তো তিনিই পাচ্ছিলেন নবী ﷺ-কে নিয়ে, আর নবী ﷺ আশ্বাস দেওয়ায় তাঁর মন স্থির হয়েছিল। কুরতুবী দেখান, সে ক্ষেত্রে 'ওয়া আইয়াদাহু'-এর 'তাঁকে' ফিরে যায় নবী ﷺ-এর দিকে। এক বাক্যে দুটি 'তাঁকে' দুজন আলাদা মানুষকে বোঝানো কুরআনে প্রচুর আছে, বলেন তিনি। মুয়াসসার প্রশান্তিকে রাখে রাসূল ﷺ-এর হৃদয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Troops No Eye Caught",
          "bn": "চোখের আড়ালের সৈন্যদল"
        },
        "p": [
          {
            "en": "Wa-ayyadahu bi-junudin lam tarawha: and He supported him with soldiers you did not see. At-Tabari, Ibn Kathir and the Muyassar say angels, and the Muyassar adds that no human saw them; as-Sa'di calls them noble angels set as guards over him. Al-Baghawi gives three accounts of their work: angels who turned the disbelievers' faces and eyes from seeing him; or angels who cast terror into their hearts until they went back; or, from Mujahid and al-Kalbi, the angels at Badr, so the cave's escape and Badr's victory are joined. Ma'arif al-Qur'an adds the forces of the universe.",
            "bn": "ওয়া আইয়াদাহু বিজুনূদিল লাম তারাওহা: আর তিনি তাঁকে এমন বাহিনী দিয়ে শক্তি দিলেন, যা তোমরা দেখোনি। তাবারী, ইবন কাসীর ও মুয়াসসার বলেন, এরা ফেরেশতা। মুয়াসসার যোগ করে, কোনো মানুষ তাদের দেখেনি। সা'দীর ভাষায় সম্মানিত ফেরেশতারা, যাদের আল্লাহ তাঁর পাহারাদার বানিয়েছিলেন। তাদের কাজ নিয়ে বাগাভী তিনটি বর্ণনা দেন। এক, ফেরেশতারা নেমে এসে কাফিরদের মুখ ও দৃষ্টি তাঁর দিক থেকে ফিরিয়ে দিয়েছিল। দুই, তারা কাফিরদের মনে ভয় ঢেলে দিয়েছিল, ফলে তারা ফিরে যায়। তিন, মুজাহিদ ও কালবীর মতে বদরের দিনের ফেরেশতা। তাহলে গুহায় রক্ষা আর বদরের বিজয় এক সূত্রে গাঁথা। মাআরিফুল কুরআন এর সঙ্গে গোটা মহাবিশ্বের শক্তিগুলোকেও যোগ করে।"
          },
          {
            "en": "The spider and the doves come only through some commentators, and ungraded. Al-Qurtubi tells of a tracker who led Quraysh to the cave's mouth and said the trail ended there, and of a web freshly spun across the opening that convinced them no one was inside; he calls the report well known and gives it no grading. A dove laying eggs on the web he gives as narrated from Abu ad-Darda' and Thawban (RA), again ungraded, and al-Baghawi has the doves and spider from az-Zuhri, likewise. Ibn al-'Arabi, in al-Qurtubi, says: how weak these troops to the senses, how strong in meaning.",
            "bn": "মাকড়সা আর কবুতরের কথা আসে কেবল কয়েকজন তাফসীরকারের মাধ্যমে, কোনো মান ছাড়া। কুরতুবী বলেন, পদচিহ্ন চেনায় দক্ষ এক লোক কুরাইশকে গুহার মুখ পর্যন্ত নিয়ে এসে বলল, এখানে এসে চিহ্ন হারিয়ে গেছে। তারা দেখল, গুহার মুখে মাকড়সা সদ্য জাল বুনেছে, তাই নিশ্চিত হলো ভেতরে কেউ নেই। কুরতুবী বর্ণনাটিকে প্রসিদ্ধ বলেন, তবে মান উল্লেখ করেন না। জালের উপর কবুতরের ডিম পাড়ার কথা তিনি আনেন আবুদ দারদা ও সাওবান (রাঃ) থেকে 'বর্ণিত' বলে, এরও কোনো মান নেই। বাগাভী যুহরী থেকে কবুতর-জোড়া ও মাকড়সার কথা আনেন, তিনিও মান দেন না। কুরতুবীতে ইবন আরাবীর মন্তব্য: চোখের সামনে এই বাহিনী কত দুর্বল, অর্থের দিক থেকে কত শক্তিশালী!"
          }
        ]
      },
      {
        "h": {
          "en": "The Lowest and the Highest",
          "bn": "সবচেয়ে নিচু, সবচেয়ে উঁচু"
        },
        "p": [
          {
            "en": "Wa-ja'ala kalimata alladhina kafaru as-sufla: and He made the word of those who disbelieved the lowest. Ibn 'Abbas, in at-Tabari, Ibn Kathir and al-Baghawi, says their word is shirk and the word of Allah is la ilaha illa Allah. At-Tabari explains the lowness: it was overpowered, humbled and brought to nothing, and whatever is overcome sits beneath what overcomes it. Al-Baghawi records a second gloss: their word was the plot they settled on to kill him, and Allah's word His promise to help him; al-Qurtubi also lists the promise of help among the meanings. As-Sa'di includes His decrees and His religious commands.",
            "bn": "ওয়া জাআলা কালিমাতাল্লাযীনা কাফারুস সুফলা: আর তিনি কাফিরদের কথাকে সবচেয়ে নিচু করে দিলেন। তাবারী, ইবন কাসীর ও বাগাভী ইবন আব্বাসের ব্যাখ্যা আনেন: তাদের কথা হলো শিরক, আর আল্লাহর কথা 'লা ইলাহা ইল্লাল্লাহ'। নিচু হওয়ার মানে তাবারী বুঝিয়ে দেন: সে কথা পরাজিত, অপমানিত, আল্লাহ তা বাতিল করে দিয়েছেন। যে পরাজিত হয়, সে বিজয়ীর নিচেই থাকে। বাগাভী আরেকটি ব্যাখ্যা আনেন: তাদের কথা মানে তাঁকে হত্যার যে ফন্দি তারা নিজেদের মধ্যে এঁটেছিল, আর আল্লাহর কথা মানে তাঁকে সাহায্যের প্রতিশ্রুতি। কুরতুবীও আল্লাহর কথার এক অর্থ বলেন সাহায্যের প্রতিশ্রুতি। সা'দীর মতে এর মধ্যে আল্লাহর তাকদীরের ফয়সালা আর দ্বীনের বিধান দুটোই পড়ে।"
          },
          {
            "en": "At-Tabari adds a note on the grammar: wa-kalimatu Allahi hiya al-'ulya is a new sentence, not joined to the verb ja'ala, since joined it would be accusative. Al-Qurtubi records that al-A'mash and Ya'qub did read kalimata, accusative, governed by ja'ala, while the rest read kalimatu, a fresh sentence. Al-Farra' thought the accusative far-fetched, and Abu Hatim said one would then expect kalimatuhu, His word. An-Nahhas answered with a line of verse that repeats its noun, and the skilled grammarians, al-Qurtubi adds, find a sense of exaltation in such repetition.",
            "bn": "তাবারী ব্যাকরণের একটা দিকও দেখান। 'ওয়া কালিমাতুল্লাহি হিয়াল উলইয়া' নতুন বাক্য, 'জাআলা' ক্রিয়ার সঙ্গে যুক্ত নয়। যুক্ত হলে শব্দটিতে যবর হতো। কুরতুবী জানান, আ'মাশ ও ইয়াকুব সত্যিই যবর দিয়ে 'কালিমাতাল্লাহ' পড়েছেন, 'জাআলা'-র অধীনে। বাকিরা পড়েছেন পেশ দিয়ে, 'কালিমাতুল্লাহ', নতুন বাক্য হিসেবে। ফাররা যবরের পাঠকে দূরের মনে করতেন। আবু হাতিমের কথা, তাহলে তো 'কালিমাতুহু', অর্থাৎ তাঁর কথা, বলা উচিত ছিল। নাহহাস জবাবে এমন এক কবিতার চরণ আনেন, যেখানে একই শব্দ ফিরে এসেছে। কুরতুবী যোগ করেন, দক্ষ ব্যাকরণবিদদের মতে এমন পুনরাবৃত্তিতে মহিমার অর্থ থাকে।"
          },
          {
            "en": "The verse describes the disbelievers of Quraysh at the Hijrah as the text describes them: they drove the Prophet ﷺ out and searched for him, and Allah brought their plan to nothing. It describes that episode and licenses nothing against any living person or community. It closes wa-Allahu 'azizun hakim. As-Sa'di: Mighty, none overpowers Him and no fugitive escapes Him; Wise, He sets things in their places, and may delay His party's help to a time His wisdom requires. The next verse, 9:41, turns back to the listeners: go forth, light and heavy.",
            "bn": "হিজরতের সময়ের কুরাইশ কাফিরদের আয়াতটি সেভাবেই বর্ণনা করে, যেভাবে এর ভাষা বলে: তারা নবী ﷺ-কে বের করে দিয়েছিল, তাঁকে খুঁজে ফিরেছিল, আর আল্লাহ তাদের পরিকল্পনা ব্যর্থ করে দিয়েছিলেন। এ ওই একটি ঘটনার বর্ণনা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আয়াত শেষ হয় 'ওয়াল্লাহু আযীযুন হাকীম' দিয়ে। সা'দীর ব্যাখ্যায় তিনি পরাক্রমশালী: কেউ তাঁকে হারাতে পারে না, কোনো পলাতক তাঁর হাত এড়াতে পারে না। তিনি প্রজ্ঞাময়: সবকিছু যথাস্থানে রাখেন, প্রজ্ঞার দাবিতে নিজের দলের সাহায্য পরের কোনো সময় পর্যন্ত পিছিয়েও দেন। পরের আয়াত ৯:৪১ আবার শ্রোতাদের দিকে ফেরে: বেরিয়ে পড়ো, হালকা হও বা ভারী।"
          }
        ]
      }
    ]
  },
  "9:44": {
    "sections": [
      {
        "h": {
          "en": "A Reproach That Opens With Pardon",
          "bn": "যে ভর্ৎসনা শুরু হয় মাফ দিয়ে"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan and this stretch of it examines an expedition nobody wanted to make in the heat. 9:42 says that had it been an easy gain and a short trip they would have followed, but the journey was far for them. 9:43 then turns to the Prophet ﷺ himself with a reproach, and the order of its words is what the commentators notice: may Allah pardon you, why did you give them leave, before it was clear to you who told the truth and you knew the liars.",
            "bn": "সূরা তাওবা মাদানী। এর এই অংশে খতিয়ে দেখা হয়েছে এমন এক অভিযান, প্রচণ্ড গরমে যেটাতে কেউই যেতে চায়নি। ৯:৪২ আয়াত বলে, লাভটা সহজ আর সফরটা ছোট হলে তারা ঠিকই পিছে পিছে যেত, কিন্তু পথটা তাদের কাছে দূরের মনে হলো। এরপর ৯:৪৩ আয়াত ভর্ৎসনা নিয়ে ফেরে স্বয়ং নবী ﷺ-এর দিকে। আর এর শব্দের ক্রমটাই মুফাসসিরদের চোখে পড়ে: আল্লাহ আপনাকে মাফ করুন; আপনি কেন তাদের অনুমতি দিলেন, কারা সত্য বলছে তা আপনার কাছে স্পষ্ট হওয়ার আগে, আর মিথ্যাবাদীদের চেনার আগে?"
          },
          {
            "en": "Ibn Kathir collects what the early commentators made of that order. Awn said: have you heard criticism softer than this, beginning with the pardon before the criticism; Muwarriq al-Ijli and others said the like. Qatadah added the sequel, that Allah criticised him here and later revealed the permission to let them lag behind if he wished, in 24:62; Ata' al-Khurasani said the same. And Mujahid reports that the verse came down about people who had said: ask the Messenger of Allah ﷺ for permission, and whether he agrees or not, stay behind.",
            "bn": "ওই ক্রম নিয়ে প্রথম যুগের মুফাসসিরগণ কী বলেছেন, ইবনু কাসীর তা একত্র করেছেন। আওন বলেছেন: এর চেয়ে কোমল তিরস্কার কি কখনো শুনেছ? তিরস্কারের আগেই শুরু হয়েছে মাফ দিয়ে! মুওয়ার্রিক আল-ইজলী প্রমুখও এমনটাই বলেছেন। কাতাদা এর পরের অংশটুকু যোগ করেন: আল্লাহ এখানে তাঁকে তিরস্কার করলেন, পরে ২৪:৬২ আয়াতে অনুমতি নাজিল করলেন যে তিনি চাইলে তাদের পিছিয়ে থাকতে দিতে পারেন। আতা আল-খুরাসানীও একই কথা বলেছেন। আর মুজাহিদ জানান, আয়াতটি নাজিল হয়েছিল এমন কিছু লোকের ব্যাপারে, যারা বলেছিল: রাসূলুল্লাহর ﷺ কাছে অনুমতি চাও; তিনি অনুমতি দিন বা না দিন, থেকে যাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Described by an Absence",
          "bn": "না-করা দিয়ে বর্ণনা"
        },
        "p": [
          {
            "en": "Our verse then identifies the believers by something they do not do. They do not ask your leave to be excused from striving with their wealth and their lives. It is a negative description, and an unusual test, because it does not look at how a person performs once the work has begun. It looks at who arrives beforehand with a request. The pair of nouns is the one this surah keeps using for what a man can put in, his wealth and his self.",
            "bn": "এরপর আমাদের আয়াত মু'মিনদের পরিচয় দেয় এমন একটা কাজ দিয়ে, যা তারা করে না: নিজেদের মাল আর জান দিয়ে জিহাদ থেকে রেহাই পেতে তারা তোমার কাছে অনুমতি চায় না। বর্ণনাটা না-বাচক, আর পরীক্ষাটাও অন্যরকম। কাজ শুরু হওয়ার পর কে কেমন করে, সেটা এ পরীক্ষা দেখে না; দেখে, কে আগেভাগেই অনুরোধ নিয়ে হাজির হয়। আর শব্দজোড়াটাও সেই একই, যা এ সূরা বারবার আনে মানুষের দেওয়ার মতো সম্বল বোঝাতে: তার মাল আর তার জান।"
          },
          {
            "en": "At-Tabari reads the verse as an act of disclosure: this is Allah informing His prophet ﷺ of the marks of the hypocrites, that among the signs by which they are known is their staying back from striving in the path of Allah by asking the Messenger of Allah ﷺ for leave to stay when the call went out, with lying excuses. He then gives the practical instruction as its consequence, addressed by Allah to the Prophet ﷺ: do not give leave to stay behind to one who asks it without an excuse.",
            "bn": "তাবারী আয়াতটিকে দেখেন মুখোশ খুলে দেওয়া হিসেবে: আল্লাহ এখানে তাঁর নবীকে ﷺ মুনাফিকদের চিহ্ন জানিয়ে দিচ্ছেন। যেসব আলামত দিয়ে তাদের চেনা যায়, তার একটি হলো আল্লাহর পথে জিহাদ থেকে পিছিয়ে থাকা: ডাক এলে মিথ্যা ওজর দেখিয়ে রাসূলুল্লাহর ﷺ কাছে থেকে যাওয়ার অনুমতি চাওয়া। এরপর এরই ফল হিসেবে তিনি নবীর ﷺ প্রতি আল্লাহর নির্দেশটা তুলে ধরেন: যে কোনো ওজর ছাড়াই থেকে যাওয়ার অনুমতি চায়, তাকে অনুমতি দেবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody Had to Push Them",
          "bn": "কাউকে ঠেলতে হয়নি"
        },
        "p": [
          {
            "en": "As-Sa'di explains the absence rather than merely noting it, and his reason is about appetite. The believers do not ask leave to abandon striving with their wealth and their lives, he writes, because what is with them of desire for good and of faith carries them to it without anyone urging them on, let alone that they should ask leave to abandon it without an excuse. So the verse is not describing men who forced themselves. It is describing men for whom the thing had already become wanted.",
            "bn": "সা'দী এই না-চাওয়াটা শুধু খেয়াল করেই থামেন না, এর কারণও বলেন। আর কারণটা মনের টান নিয়ে। তিনি লেখেন, মু'মিনরা মাল আর জান দিয়ে জিহাদ ছেড়ে দেওয়ার অনুমতি চায় না, কারণ তাদের ভেতরের কল্যাণের আকাঙ্ক্ষা আর ঈমানই তাদের সেদিকে টেনে নিয়ে যায়, কাউকে তাগাদা দিতে হয় না। ওজর ছাড়া তা ছেড়ে দেওয়ার অনুমতি চাওয়া তো অনেক দূরের কথা। অর্থাৎ আয়াত এমন লোকদের কথা বলছে না, যারা নিজেদের জোর করে রাজি করিয়েছে। বলছে এমন লোকদের কথা, যাদের কাছে কাজটা ততদিনে মনের চাওয়া হয়ে গেছে।"
          },
          {
            "en": "The closing clause is knowledge and not reward: and Allah is Knowing of those who fear Him. At-Tabari glosses it as knowledge of whoever feared Him and so guarded against Him by discharging His obligations, avoiding His disobedience, and hastening to His obedience. As-Sa'di turns it back on the verse itself, noting that part of His knowing the God-fearing is that He told us one of their signs: they do not ask leave to abandon the striving.",
            "bn": "শেষ বাক্যটি প্রতিদানের কথা নয়, জানার কথা: আর আল্লাহ মুত্তাকীদের ভালো করেই জানেন। তাবারীর ব্যাখ্যায়: তিনি জানেন কে তাঁকে ভয় করেছে, আর সেই ভয়ে তাঁর ফরজগুলো আদায় করে, তাঁর নাফরমানি এড়িয়ে আর তাঁর আনুগত্যে ছুটে গিয়ে নিজেকে বাঁচিয়েছে। সা'দী কথাটাকে আয়াতের দিকেই ফিরিয়ে আনেন। তিনি বলেন, মুত্তাকীদের তিনি যে জানেন, তার একটা দিক হলো তিনি আমাদের তাদের একটি আলামত জানিয়ে দিয়েছেন: তারা জিহাদ ছেড়ে দেওয়ার অনুমতি চায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verse After It",
          "bn": "এর পরের আয়াত"
        },
        "p": [
          {
            "en": "9:45 completes the sentence by naming who does ask: only those ask your leave who do not believe in Allah and the Last Day and whose hearts have doubted, so they waver in their doubt. The two verses together make a pair of descriptions rather than a rule, and the second is careful about the mechanism. It does not say they are cowards or that they love comfort; it says their hearts are in doubt, and that the doubting is what the wavering is made of.",
            "bn": "৯:৪৫ আয়াত বাক্যটা পূর্ণ করে, কারা অনুমতি চায় তাদের পরিচয় দিয়ে: তোমার কাছে অনুমতি চায় কেবল তারাই, যারা আল্লাহ ও শেষ দিনে ঈমান রাখে না, আর যাদের অন্তর সন্দেহে পড়েছে; তাই তারা নিজেদের সন্দেহে দোদুল্যমান। দুটি আয়াত মিলে দুটি বর্ণনার জোড়া তৈরি করে, কোনো বিধান নয়। আর দ্বিতীয় আয়াতটি ব্যাপারটা কীভাবে ঘটে, সে বিষয়ে সতর্ক। সে বলে না তারা ভীরু বা আরামপ্রিয়; বলে, তাদের অন্তরে সন্দেহ, আর ওই সন্দেহ দিয়েই গড়া তাদের দোদুল্যমানতা।"
          },
          {
            "en": "9:46 then gives the evidence, that had they intended to go forth they would have prepared some preparation for it, which is a test anybody can apply to himself: the gap between what a person says he intends and what he has actually got ready. And 9:81 shows the same people afterwards, rejoicing in having stayed behind and saying to each other, do not go forth in the heat.",
            "bn": "এরপর ৯:৪৬ আয়াত প্রমাণ দেয়: বের হওয়ার ইচ্ছা থাকলে তারা অবশ্যই এর জন্য কিছু না কিছু প্রস্তুতি নিত। এ পরীক্ষা যে কেউ নিজের ওপর চালাতে পারেন: মানুষ মুখে যা করার ইচ্ছা জানায়, আর আসলে যা প্রস্তুত করে রেখেছে, দুয়ের মাঝের ফাঁকটুকু দেখা। আর ৯:৮১ আয়াত পরে ওই লোকদেরই দেখায়: পেছনে থেকে যেতে পেরে তারা খুশি, আর একে অন্যকে বলছে, এই গরমে বের হয়ো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where No Blame Lies",
          "bn": "যেখানে কোনো দোষ নেই"
        },
        "p": [
          {
            "en": "A verse that praises people for not asking to be excused could easily be turned into a weapon against the genuinely unable, and the surah itself forbids that. 9:91 states it: there is no discomfort upon the weak, nor upon the ill, nor upon those who find nothing to spend, when they are sincere to Allah and His Messenger ﷺ, and there is no cause for blame against the doers of good. Three categories are named and cleared, and the condition attached to them is sincerity rather than capacity.",
            "bn": "যে আয়াত ছাড় না চাওয়ার জন্য মানুষের প্রশংসা করে, সেটাকে সহজেই সত্যিকারের অক্ষম মানুষদের বিরুদ্ধে অস্ত্র বানানো যায়; আর সূরা নিজেই তা নিষেধ করে। ৯:৯১ আয়াত স্পষ্ট বলে: দুর্বলদের ওপর, অসুস্থদের ওপর, আর যারা খরচ করার মতো কিছুই পায় না তাদের ওপর কোনো দোষ নেই, যদি তারা আল্লাহ ও তাঁর রাসূলের ﷺ প্রতি আন্তরিক থাকে; সৎকর্মশীলদের দোষারোপ করার কোনো পথ নেই। তিন শ্রেণির মানুষের নাম নিয়ে তাদের দায়মুক্ত করা হয়েছে, আর শর্ত রাখা হয়েছে আন্তরিকতা, সামর্থ্য নয়।"
          },
          {
            "en": "Read with 9:91, our verse stops being about ability at all. A weak man who wishes he could go is on the far side of it from a strong man who asks to be let off, and the verse's own test sorts them correctly, because what it examines is where the request comes from. At-Tabari's qualification carries the same weight in the other direction: he restricts the instruction to one who asks without an excuse.",
            "bn": "৯:৯১ আয়াতের সঙ্গে মিলিয়ে পড়লে আমাদের আয়াতে সামর্থ্যের প্রশ্নটাই আর থাকে না। যে দুর্বল লোক মনে মনে চায়, যদি যেতে পারত, আর যে সবল লোক রেহাই চায়, এ আয়াতে তারা দুই বিপরীত প্রান্তে। আয়াতের নিজের পরীক্ষাই তাদের ঠিকঠাক আলাদা করে দেয়, কারণ সে দেখে অনুরোধটা কোথা থেকে আসছে। তাবারীর শর্তটাও উল্টো দিক থেকে একই কাজ করে: নির্দেশটা তিনি কেবল তার বেলায় খাটান, যে কোনো ওজর ছাড়াই অনুমতি চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking to Be Let Off",
          "bn": "ছাড় চাইতে যাওয়া"
        },
        "p": [
          {
            "en": "The verse transfers easily because the situation is universal: a call goes out, and some people arrive with reasons before it has even been organised. The useful version of its test is not whether a person ever seeks exemption, since the Quran itself grants exemptions, but whether the exemptions he has sought this year would together describe somebody who wanted the work or somebody who wanted out of it.",
            "bn": "আয়াতটা সহজেই অন্য যুগেও খাটে, কারণ পরিস্থিতিটা চিরচেনা: একটা ডাক আসে, আর কাজটা গোছানোর আগেই কিছু লোক নানা কারণ দেখিয়ে হাজির হয়। এ পরীক্ষার কাজের রূপটা এই নয় যে কেউ কখনো ছাড় চায় কি না, কারণ কুরআন নিজেই ছাড় দেয়। আসল প্রশ্ন হলো: এ বছর সে যত ছাড় চেয়েছে, সব একসঙ্গে রাখলে কার ছবি ফোটে? এমন কারও, যে কাজটা চেয়েছিল; নাকি এমন কারও, যে কাজটা থেকে পালাতে চেয়েছিল?"
          },
          {
            "en": "As-Sa'di's reason is the part worth working on, because it is the only part a person can change. He locates the difference not in courage but in desire for good, the appetite that carries a man to a thing without being urged. That suggests the repair is upstream of the decision: what a person reads, keeps company with and asks for shapes what he wants, and what he wants decides whether he is the one with the request or the one already getting ready.",
            "bn": "সা'দীর দেওয়া কারণটাই নিয়ে কাজ করার মতো, কারণ কেবল এ অংশটাই মানুষ বদলাতে পারে। তিনি পার্থক্যটা খুঁজে পান সাহসে নয়, কল্যাণের আকাঙ্ক্ষায়; সেই টানে, যা তাগাদা ছাড়াই মানুষকে কোনো কাজের দিকে নিয়ে যায়। এতে বোঝা যায়, মেরামত করতে হবে সিদ্ধান্তের আগের ধাপে। মানুষ কী পড়ে, কাদের সঙ্গে ওঠাবসা করে, কী চেয়ে নেয়, তা-ই গড়ে দেয় সে কী চাইবে। আর সে কী চায়, তা-ই ঠিক করে, সে অনুরোধ হাতে দাঁড়ানো লোক হবে, নাকি আগেই প্রস্তুতি নিতে থাকা লোক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Before the Asking",
          "bn": "চাওয়ার আগের দোয়া"
        },
        "p": [
          {
            "en": "The verse carries no supplication, and what it describes is a state rather than an act, so the thing to ask for is the state. The Quran's nearest wording is in 9:91's condition, that those excused were sincere to Allah and His Messenger ﷺ, since sincerity is what makes an excuse honest and its absence is what the verse is exposing.",
            "bn": "আয়াতে কোনো দোয়া নেই। আর এ আয়াত যা বর্ণনা করে তা কোনো কাজ নয়, একটি অবস্থা; তাই চাইতে হবে ওই অবস্থাটাই। কুরআনে এর সবচেয়ে কাছের শব্দ আছে ৯:৯১ আয়াতের শর্তে: যাদের ছাড় দেওয়া হয়েছিল, তারা আল্লাহ ও তাঁর রাসূলের ﷺ প্রতি আন্তরিক ছিল। কারণ আন্তরিকতাই কোনো ওজরকে সৎ করে, আর আন্তরিকতার অভাবটাই এ আয়াত ফাঁস করে দিচ্ছে।"
          },
          {
            "en": "A sentence in this verse's own vocabulary can be added and claimed as no more than that: O Allah, do not let me be of those who come asking to be excused, and if I have a real excuse, keep me sincere in it. It is assembled from this verse and from 9:91, and it is not a Sunnah du'a. The safer thing to carry is the verse's own closing clause, said as a reminder rather than a request: Allah is Knowing of those who fear Him.",
            "bn": "এ আয়াতের নিজের শব্দ দিয়ে একটা বাক্য যোগ করা যায়, তবে এর বেশি কিছু বলে দাবি করা যাবে না: হে আল্লাহ, যারা ছাড় চাইতে আসে, আমাকে তাদের দলে রাখবেন না; আর আমার সত্যিকারের ওজর থাকলে তাতেও আমাকে আন্তরিক রাখুন। বাক্যটি এ আয়াত আর ৯:৯১ আয়াত মিলিয়ে বানানো; এটা সুন্নাহর দোয়া নয়। সঙ্গে রাখার জন্য বেশি নিরাপদ আয়াতের নিজের শেষ বাক্যটি, যা বলা হবে আবদার হিসেবে নয়, নিজেকে মনে করিয়ে দিতে: আল্লাহ মুত্তাকীদের ভালো করেই জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Excuses",
          "bn": "নিজের ওজর নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "What am I currently trying to get excused from, and whom have I been asking? The verse examines the request rather than the performance, so if somebody listed every exemption I have sought this year, what would the list say about what I wanted? And asking to be let off is not always wrong, since the surah itself clears the weak and the ill and those with nothing to spend: do I actually know which of my requests had reasons of that kind?",
            "bn": "এখন আমি কোন কাজ থেকে রেহাই পেতে চাইছি, আর কার কাছে চাইছি? আয়াত দেখে অনুরোধটা, কাজটা নয়। তাহলে এ বছর আমি যত ছাড় চেয়েছি, কেউ যদি সবগুলোর একটা তালিকা করে, সে তালিকা আমার চাওয়া সম্পর্কে কী বলবে? আর ছাড় চাওয়া সবসময় ভুল নয়; সূরা নিজেই দুর্বল, অসুস্থ আর খরচের সামর্থ্যহীনদের দায়মুক্ত করেছে। আমার কোন অনুরোধগুলোর পেছনে সত্যিই এমন কারণ ছিল, তা কি আমি জানি?"
          },
          {
            "en": "Two more. The mark of these people is that nobody had to urge them, so what good thing do I only ever do after being pushed into it? And the verse ends on Allah knowing the God-fearing rather than on praising them in front of anyone: how much of what I do is arranged so that somebody will notice it?",
            "bn": "আরও দুটি প্রশ্ন। এ লোকদের চিহ্ন হলো, কাউকে তাদের তাগাদা দিতে হয়নি। তাহলে কোন ভালো কাজটা আমি কেবল ঠেলা খেলে তবেই করি? আর আয়াত শেষ হয় কারও সামনে তাদের প্রশংসা দিয়ে নয়, এ কথা দিয়ে যে আল্লাহ মুত্তাকীদের জানেন। আমার আমলের কতখানি এমনভাবে সাজানো, যাতে কারও চোখে পড়ে?"
          }
        ]
      },
      {
        "h": {
          "en": "One Mark Among Many",
          "bn": "অনেক আলামতের একটি"
        },
        "p": [
          {
            "en": "One caution belongs at the end. At-Tabari calls this one of the signs by which the hypocrites of that moment were known, and the verse is describing a specific call to a specific expedition. A sign is not a verdict, and a person who asks to be excused from a task today has not been placed by this verse in the company 9:45 describes. The commentators use it to explain what happened at Tabuk, not to hand anyone a method for reading hearts.",
            "bn": "শেষে একটা সতর্কতা জরুরি। তাবারী এটাকে বলেছেন সেই সময়ের মুনাফিকদের চেনার আলামতগুলোর একটি। আয়াতটি বলছে নির্দিষ্ট একটি অভিযানের নির্দিষ্ট একটি ডাকের কথা। আলামত মানে রায় নয়। আজ কেউ কোনো কাজ থেকে ছাড় চাইলেই এ আয়াত তাকে ৯:৪৫ আয়াতে বর্ণিত দলে ফেলে দেয় না। মুফাসসিরগণ এ আয়াত দিয়ে তাবুকে যা ঘটেছিল তা বোঝান; কারও হাতে মানুষের মন পড়ার কৌশল তুলে দেন না।"
          },
          {
            "en": "The useful direction is inward, which is where the verse's own gentleness points. It begins in a passage where Allah corrects His Prophet ﷺ by pardoning him first, and it ends by saying that Allah knows those who fear Him. Between a reproach that opens with a pardon and a conclusion that rests on His knowledge rather than on anyone's report, there is not much room left for a reader to use this verse on his neighbour.",
            "bn": "কাজে লাগানোর দিকটা নিজের ভেতরের দিকে, আর আয়াতের কোমলতাও সেদিকেই ইশারা করে। আয়াতটির শুরু এমন এক প্রসঙ্গে, যেখানে আল্লাহ তাঁর নবীকে ﷺ শুধরে দেন আগে মাফ করে দিয়ে; আর শেষ হয় এ কথায় যে আল্লাহ মুত্তাকীদের জানেন। যে তিরস্কার শুরু হয় মাফ দিয়ে, আর যে উপসংহার দাঁড়িয়ে থাকে কারও খবরের ওপর নয়, তাঁর জানার ওপর, এ দুয়ের মাঝে পাঠকের হাতে এমন জায়গা বেশি থাকে না, যেখান থেকে তিনি এ আয়াত প্রতিবেশীর ওপর খাটাবেন।"
          }
        ]
      }
    ]
  },
  "9:45": {
    "sections": [
      {
        "h": {
          "en": "Only These Come Asking",
          "bn": "অনুমতি চাইতে আসে কেবল এরাই"
        },
        "p": [
          {
            "en": "The verses around this one belong to a single scene. Ibn Kathir's abridged commentary on 9:42 places it at the expedition of Tabuk, where some hung back and asked the Prophet ﷺ for permission to remain behind, falsely pretending to have legitimate reasons. As-Sa'di on the same verse says the reproach there is for the hypocrites who stayed behind from Tabuk with false excuses. 9:43 then turns to the Prophet ﷺ himself and opens with Allah's pardon. 9:44 gives the mirror image of our verse: the believers, who never ask leave to be excused from striving with their wealth and their lives.",
            "bn": "এই আয়াতের আশপাশের আয়াতগুলো একই ঘটনার ভেতর দিয়ে চলে। ৯:৪২-এর আলোচনায় ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর একে স্থাপন করে তাবুক অভিযানে। কিছু লোক সেখানে পিছিয়ে ছিল, আর বানানো কারণ দেখিয়ে নবী ﷺ-এর কাছে থেকে যাওয়ার অনুমতি চেয়েছিল। একই আয়াতে সা'দী বলেন, সেখানকার তিরস্কার সেই মুনাফিকদের জন্য, যারা মিথ্যা অজুহাত দেখিয়ে তাবুক থেকে পিছিয়ে ছিল। ৯:৪৩ এরপর সরাসরি নবী ﷺ-কে সম্বোধন করে, আর শুরু হয় আল্লাহর ক্ষমার ঘোষণা দিয়ে। ৯:৪৪ দেখায় আমাদের আয়াতের ঠিক উল্টো ছবি: মুমিনরা নিজেদের মাল ও জান দিয়ে জিহাদ থেকে অব্যাহতি চাইতে কখনো আসে না।"
          },
          {
            "en": "Our verse completes the pair with innama, only: only those ask your leave who do not believe in Allah and the Last Day, whose hearts have doubted, so in their doubt they waver. The commentators fill in what the asking was for. At-Tabari: leave to stay behind after you and abandon striving with you, without a clear excuse. Ibn Kathir: leave to sit at home, from someone who has no excuse. Both qualifications matter, because the verse concerns a particular kind of request, made at a particular call, by people with nothing real to plead. The rest of the verse explains where such a request comes from.",
            "bn": "আমাদের আয়াত জোড়াটা পূর্ণ করে ইন্নামা শব্দ দিয়ে, যার অর্থ কেবল। তোমার কাছে অনুমতি চায় কেবল তারাই, যারা আল্লাহ ও শেষ দিবসে ঈমান আনে না, যাদের অন্তর সন্দেহে পড়েছে, ফলে নিজেদের সন্দেহের ভেতরেই তারা দোদুল্যমান। কীসের অনুমতি, তা তাফসীরকারেরা খুলে বলেন। তাবারীর কথায়: তোমাকে ছেড়ে পেছনে থেকে যাওয়ার আর তোমার সঙ্গে জিহাদ ত্যাগ করার অনুমতি, কোনো স্পষ্ট ওজর ছাড়াই। ইবন কাসীরের কথায়: ঘরে বসে থাকার অনুমতি, এমন লোকের পক্ষ থেকে যার কোনো ওজর নেই। দুটি শর্তই গুরুত্বপূর্ণ। আয়াতটি এক ধরনের অনুরোধের কথা বলছে, এক বিশেষ ডাকের সময়ে, এমন লোকদের কাছ থেকে যাদের দেখানোর মতো আসল কোনো কারণ ছিল না। এমন অনুরোধ জন্মায় কোথা থেকে, আয়াতের বাকি অংশ সেটাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Faith, or No Full Faith",
          "bn": "ঈমান নেই, নাকি পূর্ণ ঈমান নেই"
        },
        "p": [
          {
            "en": "The first description is the weightiest: alladhina la yu'minuna billahi wal-yawmi al-akhir, those who do not believe in Allah and the Last Day. At-Tabari reads it at the root of belief: they do not affirm Allah as true and do not acknowledge His oneness. Ibn Kathir reads the second half practically: they do not hope for Allah's reward in the next abode for what they do. The Muyassar joins the two and adds a third, that they do no righteous deeds. Each gloss names a different failure, and each finds something missing long before any request was made.",
            "bn": "প্রথম বর্ণনাটিই সবচেয়ে ভারী: আল্লাযীনা লা ইউমিনূনা বিল্লাহি ওয়াল ইয়াওমিল আখির, যারা আল্লাহ ও শেষ দিবসে ঈমান আনে না। তাবারী একে পড়েন ঈমানের একেবারে গোড়া থেকে: তারা আল্লাহকে সত্য বলে মানে না, তাঁর একত্ব স্বীকার করে না। ইবন কাসীর দ্বিতীয় অংশটা পড়েন বাস্তব জীবনের দিক থেকে: নিজেদের আমলের জন্য পরকালে আল্লাহর কাছে তারা কোনো সওয়াবের আশা রাখে না। মুয়াসসার দুটিকে একসঙ্গে রাখে, সঙ্গে তৃতীয় একটি কথা যোগ করে: তারা নেক আমলও করে না। প্রত্যেক ব্যাখ্যা আলাদা এক ঘাটতির নাম নেয়। আর প্রত্যেকেই দেখায়, অনুমতি চাওয়ার অনেক আগেই ভেতরে কিছু একটা অনুপস্থিত ছিল।"
          },
          {
            "en": "As-Sa'di frames it differently, and the difference is worth keeping. He does not say they had no faith; he says they had no complete faith and no truthful certainty. From that he draws a chain: for that reason their desire for good grew small, they shrank in cowardice from the fighting, and they came to need to ask leave to abandon it. Where at-Tabari describes an absence at the foundation, as-Sa'di describes a deficiency that works outward until it becomes a request. Both are readings of one clause, and neither cancels the other.",
            "bn": "সা'দী বিষয়টা দেখেন অন্যভাবে, আর এই পার্থক্যটা মনে রাখার মতো। তিনি বলেন না যে তাদের ঈমান ছিল না। তিনি বলেন, তাদের পূর্ণ ঈমান ছিল না, সত্যিকারের ইয়াকীনও ছিল না। সেখান থেকে তিনি একটা শৃঙ্খল টানেন। এ কারণেই কল্যাণের প্রতি তাদের আগ্রহ কমে গিয়েছিল, যুদ্ধের সামনে তারা ভীরু হয়ে পড়েছিল, আর যুদ্ধ ছেড়ে থাকার জন্য অনুমতি চাওয়া তাদের দরকার হয়ে পড়েছিল। তাবারী দেখান ভিতের মধ্যেই এক শূন্যতা। সা'দী দেখান এমন এক কমতি, যা ভেতর থেকে ধীরে ধীরে বাইরে আসে, শেষে অনুমতি চাওয়ার রূপ নেয়। একই বাক্যের দুটি পাঠ, কোনোটি অন্যটিকে বাতিল করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Hearts Doubted",
          "bn": "অন্তর সন্দেহ করেছিল কীসে"
        },
        "p": [
          {
            "en": "Wa-rtabat qulubuhum: and their hearts have doubted. The verb shares its root with raybihim, their doubt, later in the verse, so one root is heard twice in a short line. The subject is the hearts, not the tongues. Nothing here says these men voiced their doubt; the Quran places it where no one at the scene could see it. Al-Baghawi glosses the verb with two words, they doubted and they became hypocrites, joining the inner state to what it produced. Al-Qurtubi keeps to one: their hearts doubted in the religion.",
            "bn": "ওয়ারতাবাত কুলূবুহুম: আর তাদের অন্তর সন্দেহে পড়েছে। ক্রিয়াটির ধাতু আর আয়াতের পরের অংশের রাইবিহিম, তাদের সন্দেহ, শব্দটির ধাতু একই। ফলে ছোট্ট একটি আয়াতে একই ধাতু দুবার শোনা যায়। কর্তা এখানে অন্তর, জিহ্বা নয়। আয়াত কোথাও বলে না যে তারা মুখে সন্দেহ প্রকাশ করেছিল। কুরআন সন্দেহটা রেখেছে এমন জায়গায়, যা সেদিন উপস্থিত কেউ দেখতে পায়নি। বাগাভী ক্রিয়াটির ব্যাখ্যা দেন দুই শব্দে: তারা সন্দেহ করেছে এবং মুনাফিক হয়ে গেছে। ভেতরের অবস্থা আর তার ফল তিনি এক সঙ্গে বেঁধে দেন। কুরতুবী থামেন এক কথায়: দ্বীনের ব্যাপারে তাদের অন্তর সন্দেহ করেছে।"
          },
          {
            "en": "The commentators differ on what exactly was doubted. At-Tabari reaches furthest down: their hearts doubted the reality of Allah's oneness, and the reward of those who obey Him and the punishment of those who disobey Him. Ibn Kathir and the Muyassar point at the message: they doubted the soundness of what the Prophet ﷺ had brought them, the Muyassar specifying Islam and its laws. The difference lies in depth, not in direction. A heart unsure of the recompense will soon be unsure of the cost of earning it, and 9:42 has already said the journey was far for them.",
            "bn": "ঠিক কোন বিষয়ে সন্দেহ, তা নিয়ে তাফসীরকারদের কথা এক নয়। তাবারী নামেন সবচেয়ে গভীরে। তাঁর মতে আল্লাহর একত্বের বাস্তবতায় তাদের অন্তর সন্দেহ করেছিল, সন্দেহ করেছিল আনুগত্যকারীদের প্রতিদানে আর নাফরমানদের শাস্তিতেও। ইবন কাসীর ও মুয়াসসার আঙুল তোলেন রিসালাতের দিকে: নবী ﷺ তাদের কাছে যা নিয়ে এসেছিলেন, তার সত্যতায় তারা সন্দেহ করেছিল। মুয়াসসার আরও নির্দিষ্ট করে বলে, ইসলাম ও তার বিধিবিধানে। পার্থক্যটা গভীরতার, দিকের নয়। প্রতিদান নিয়ে যে অন্তর নিশ্চিত নয়, তা অর্জনের দাম দিতেও সে শিগগিরই দ্বিধায় পড়ে। আর ৯:৪২ আগেই বলে দিয়েছে, পথটা তাদের কাছে দীর্ঘ মনে হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Foot Forward, One Back",
          "bn": "এক পা সামনে, এক পা পেছনে"
        },
        "p": [
          {
            "en": "Fa-hum fi raybihim yataraddadun: so in their doubt they waver. The phrasing puts them inside the doubt, and calls the doubt theirs. Ibn Kathir gives the fullest picture of the verb: they are bewildered, putting one foot forward and drawing the other back, with no firm footing in anything, a people perplexed and perishing, neither with these nor with those. That last phrase is the wording of 4:143, where the hypocrites are described as swaying between, belonging neither to these nor to those, and he closes with the end of that same verse: whomever Allah leaves astray, you will not find for him a way.",
            "bn": "ফাহুম ফী রাইবিহিম ইয়াতারাদ্দাদূন: ফলে নিজেদের সন্দেহের ভেতরেই তারা দোদুল্যমান। বাক্যটি তাদের রেখেছে সন্দেহের ভেতরে, আর সন্দেহটাকে বলেছে তাদের নিজের। ক্রিয়াটির সবচেয়ে পূর্ণ ছবি আঁকেন ইবন কাসীর। তারা দিশেহারা, এক পা সামনে বাড়ায় তো আরেক পা পিছিয়ে নেয়। কোনো কিছুতেই তাদের পা স্থির নয়। তারা দিশেহারা, ধ্বংসের পথের লোক, না এদের দিকে, না ওদের দিকে। শেষ কথাটি হুবহু ৪:১৪৩-এর ভাষা, যেখানে মুনাফিকদের বর্ণনা এসেছে দুইয়ের মাঝে দোল খাওয়া লোক হিসেবে, না এদের, না ওদের। আর তিনি শেষ করেন একই আয়াতের শেষাংশ দিয়ে: আল্লাহ যাকে পথভ্রষ্ট করেন, তুমি তার জন্য কোনো পথ পাবে না।"
          },
          {
            "en": "The others confirm the motion and add to it. Al-Qurtubi: in their doubt they go and come back. As-Sa'di: they never cease to be in doubt and bewilderment, which makes the wavering a condition rather than a passing mood. At-Tabari explains why the motion never resolves: in their doubt they are bewildered, wavering in the darkness of bewilderment, not knowing truth from falsehood so that they might act with insight. On his reading the wavering is not indecision about a plan. It is the state of someone who cannot see well enough to choose, and so keeps stepping and retreating in the dark.",
            "bn": "অন্যরাও এই আসা-যাওয়ার কথা বলেন, সঙ্গে কিছু যোগ করেন। কুরতুবীর কথায়: নিজেদের সন্দেহের মধ্যে তারা যায় আর ফিরে আসে। সা'দীর কথায়: সন্দেহ আর দিশেহারা অবস্থা থেকে তারা কখনো বের হয় না। তাহলে এই দোলাচল ক্ষণিকের মেজাজ নয়, স্থায়ী অবস্থা। তাবারী বলেন, দোলাচল কেন কখনো থামে না। সন্দেহের মধ্যে তারা দিশেহারা, বিভ্রান্তির অন্ধকারে ঘুরপাক খায়। সত্য-মিথ্যা চিনতে পারে না যে বুঝেশুনে আমল করবে। তাঁর পাঠে এটা কোনো পরিকল্পনা নিয়ে দ্বিধা নয়। এ এমন মানুষের অবস্থা, যে বেছে নেওয়ার মতো স্পষ্ট দেখতে পায় না। তাই অন্ধকারে সে বারবার এগোয় আর পিছোয়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Doubt to the Request",
          "bn": "সন্দেহ থেকে অনুমতির আবেদন"
        },
        "p": [
          {
            "en": "Read as a whole, the verse runs backward from what was seen to what was hidden. The visible thing is the request for leave. Beneath it the commentators find the wavering; beneath that, the doubting heart; beneath that, a faith in Allah and the Last Day that was absent or, in as-Sa'di's wording, incomplete. The request is the last link of the chain and the only link anyone at the scene could see. That is why 9:44 could mark the believers by its absence: a heart settled on Allah and the Day had nothing to produce it from.",
            "bn": "পুরো আয়াতটা একসঙ্গে পড়লে দেখা যায়, তা চোখে পড়া জিনিস থেকে পেছনের দিকে, লুকানো জিনিসের দিকে এগোয়। চোখে পড়ে শুধু অনুমতি চাওয়াটা। তার নিচে তাফসীরকারেরা পান দোলাচল। তার নিচে সন্দেহে পড়া অন্তর। তারও নিচে আল্লাহ ও শেষ দিবসের প্রতি এমন ঈমান, যা হয় ছিলই না, অথবা সা'দীর ভাষায় অপূর্ণ ছিল। অনুমতির আবেদন এই শৃঙ্খলের শেষ কড়া, আর সেদিন উপস্থিত লোকেরা কেবল এটাই দেখতে পেয়েছিল। এ কারণেই ৯:৪৪ মুমিনদের চিনিয়েছে এর অনুপস্থিতি দিয়ে। যে অন্তর আল্লাহ ও শেষ দিবসে স্থির, তার ভেতরে এমন আবেদন জন্মানোর মতো কিছু নেই।"
          },
          {
            "en": "9:46 supplies the outward evidence: had they meant to go out, they would have made some preparation for it. As-Sa'di uses that verse to define a real excuse. It is the obstacle that stops a servant after he has spent his effort and worked at the means of going out, and then a lawful obstacle holds him back; that, he says, is the person who is excused. The doubter's excuse fails this test because nothing came before it. Nothing was made ready. The wavering never had to end in a decision, because the excuse arrived first.",
            "bn": "বাইরের প্রমাণটা দেয় ৯:৪৬: তারা যদি সত্যিই বের হতে চাইত, তাহলে তার জন্য কিছু না কিছু প্রস্তুতি নিত। এ আয়াত দিয়ে সা'দী আসল ওজরের সংজ্ঞা দেন। ওজর হলো সেই বাধা, যা আসে বান্দা সাধ্যমতো চেষ্টা করার পর, বের হওয়ার উপকরণ জোগাড়ে খাটার পর। তারপর শরীয়তসম্মত কোনো বাধা তাকে আটকে দেয়। তাঁর মতে এমন মানুষই মাজুর। সন্দেহে পড়া লোকের অজুহাত এই পরীক্ষায় টেকে না, কারণ তার আগে কিছুই ছিল না। কোনো প্রস্তুতিই নেওয়া হয়নি। দোলাচলকে কোনো সিদ্ধান্তে পৌঁছাতে হয়নি, কারণ তার আগেই অজুহাত হাজির।"
          }
        ]
      },
      {
        "h": {
          "en": "Lifted by An-Nur, or Not",
          "bn": "সূরা নূর কি বিধানটি তুলে নিল"
        },
        "p": [
          {
            "en": "At-Tabari closes his comment with a report about the ruling. A group of the people of knowledge, he says, held that these two verses, 9:44 and 9:45, were abrogated by a verse in Surah an-Nur. He names two of them through a single chain: 'Ikrimah and al-Hasan al-Basri said that the passage from those who believe in Allah do not ask your leave down to so in their doubt they waver was abrogated by the verse in an-Nur, only those are the believers who believe in Allah, as far as indeed Allah is Forgiving, Merciful, which is 24:62. He argues abrogation elsewhere, not here.",
            "bn": "তাবারী তাঁর আলোচনা শেষ করেন বিধান-সংক্রান্ত এক বর্ণনা দিয়ে। তিনি বলেন, আলেমদের একটি দলের মত ছিল, এ দুটি আয়াত, অর্থাৎ ৯:৪৪ ও ৯:৪৫, সূরা নূরের একটি আয়াত দ্বারা মানসূখ হয়েছে। এক সনদে তিনি তাঁদের দুজনের নাম আনেন। ইকরিমা ও হাসান বসরী বলেছেন: 'যারা আল্লাহতে ঈমান রাখে তারা তোমার কাছে অনুমতি চায় না' থেকে 'ফলে নিজেদের সন্দেহের ভেতরেই তারা দোদুল্যমান' পর্যন্ত অংশটি রহিত করেছে নূরের আয়াত: 'মুমিন তো কেবল তারাই, যারা আল্লাহতে ঈমান আনে', 'নিশ্চয়ই আল্লাহ ক্ষমাশীল, পরম দয়ালু' পর্যন্ত। এটি ২৪:৬২। নাসখ নিয়ে নিজের বিস্তারিত আলোচনার জন্য তিনি পাঠককে অন্য জায়গায় পাঠান, এখানে বিতর্কে যান না।"
          },
          {
            "en": "Al-Qurtubi, on our verse, cites the same view from Ibn 'Abbas (RA) through Abu Dawud, and the report is in Abu Dawud's Sunan (2771): Ibn 'Abbas said \"The verse \"Those who believe in Allaah and the Last Day ask thee for no exemption from fighting with their goods and persons\" was abrogated by the verse \"Only those are believers who believe in Allaah and His Apostle....For Allaah is Oft-Forgiving, Most Merciful.\" His wording names only 9:44. It is Ibn 'Abbas's own statement, not a saying of the Prophet ﷺ, and the copy consulted shows no grading for it. Like at-Tabari's, its chain runs from al-Husayn through Yazid to 'Ikrimah.",
            "bn": "আমাদের আয়াতের আলোচনায় কুরতুবী একই মত উদ্ধৃত করেন ইবন আব্বাস (রাঃ) থেকে, আবু দাউদের সূত্রে। বর্ণনাটি আছে আবু দাউদের সুনানে (২৭৭১): ইবন আব্বাস (রাঃ) বলেন, 'যারা আল্লাহ ও শেষ দিবসে ঈমান রাখে তারা তোমার কাছে অনুমতি চায় না' আয়াতটি রহিত করেছে সূরা নূরের আয়াত: 'মুমিন তো কেবল তারাই, যারা আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান আনে', 'ক্ষমাশীল, পরম দয়ালু' পর্যন্ত। তাঁর কথায় নাম এসেছে শুধু ৯:৪৪-এর। এটি ইবন আব্বাস (রাঃ)-এর নিজের উক্তি, নবী ﷺ-এর বাণী নয়। যে কপি দেখা হয়েছে, তাতে এর কোনো মান উল্লেখ নেই। তাবারীর বর্ণনার মতো এর সনদও হুসাইন থেকে ইয়াযীদ হয়ে ইকরিমা পর্যন্ত গেছে।"
          },
          {
            "en": "Not every report runs the same way. Al-Qurtubi, commenting on 24:62 itself, records Qatadah saying the reverse: that its words, give leave to whom you will of them, were abrogated by 9:43, Allah has pardoned you, why did you give them leave. Ibn Kathir's abridged commentary on 9:43 has Qatadah describing the order the other way round, the reproach first and the permission of an-Nur revealed later. So the texts consulted here carry reports in both directions, with Qatadah named on each side by a different book. The disagreement is recorded here as it stands, and no position is taken on it.",
            "bn": "সব বর্ণনা কিন্তু এক দিকে যায় না। ২৪:৬২-এর আলোচনায় কুরতুবী কাতাদার উল্টো একটি কথা আনেন: সেখানকার 'তাদের মধ্যে যাকে চাও অনুমতি দাও' অংশটি রহিত হয়েছে ৯:৪৩ দিয়ে, 'আল্লাহ তোমাকে ক্ষমা করেছেন, তুমি কেন তাদের অনুমতি দিলে'। আবার ৯:৪৩-এর আলোচনায় ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর কাতাদার মুখেই ক্রমটা উল্টো করে বলে: আগে তিরস্কার, পরে সূরা নূরে অনুমতি নাযিল। তাহলে এখানে যেসব গ্রন্থ দেখা হয়েছে, তাতে দুই দিকেরই বর্ণনা আছে। দুই ভিন্ন গ্রন্থে দুই পক্ষেই কাতাদার নাম। মতভেদটা যেমন আছে তেমনই রাখা হলো, কোনো পক্ষ নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Portrait, Not a Charge",
          "bn": "ছবি আঁকা, কারও বিরুদ্ধে অভিযোগ নয়"
        },
        "p": [
          {
            "en": "At-Tabari's summary is short: this is the description of the hypocrites. He means the men of that moment, who asked to stay behind without an excuse, and the commentators tie the passage to Tabuk and the people around it. The verse describes what it describes. It licenses nothing against any living person or community, and no living person may be called a hypocrite on the strength of this verse. Its own test lies in the heart, in belief and in doubt, and the Quran placed that test where no human eye reaches. A request for leave, seen from outside, proves nothing.",
            "bn": "তাবারীর সারকথা ছোট: এ হলো মুনাফিকদের বৈশিষ্ট্য। তিনি বোঝাচ্ছেন সেই সময়ের লোকদের, যারা কোনো ওজর ছাড়াই পেছনে থেকে যাওয়ার অনুমতি চেয়েছিল। তাফসীরকারেরা অংশটিকে জুড়ে দেন তাবুক আর তার আশপাশের মানুষের সঙ্গে। আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি সে দেয় না। এ আয়াতের জোরে জীবিত কাউকে মুনাফিক বলা যায় না। আয়াতের নিজের মাপকাঠি অন্তরে, ঈমানে আর সন্দেহে। কুরআন সেই মাপকাঠি রেখেছে এমন জায়গায়, যেখানে মানুষের চোখ পৌঁছায় না। বাইরে থেকে দেখা একটা অনুমতি চাওয়া কিছুই প্রমাণ করে না।"
          },
          {
            "en": "The same passage leaves room for those with real reasons. As-Sa'di's definition of an excuse, on 9:46, turns on effort already spent and a lawful obstacle after it, and 9:91 clears the weak, the ill and those who find nothing to spend, when they are sincere to Allah and His Messenger ﷺ. A man who wanted to go and was truly held back stands outside this verse altogether. What it exposes is a request with doubt underneath, and only Allah sees underneath. No tafsir consulted for this verse attaches a hadith of the Prophet ﷺ to it.",
            "bn": "যাদের আসল কারণ আছে, তাদের জন্য এই অংশেই জায়গা রাখা আছে। ৯:৪৬-এর আলোচনায় সা'দীর দেওয়া ওজরের সংজ্ঞা দাঁড়িয়ে আছে আগে করা চেষ্টা আর তারপর আসা শরীয়তসম্মত বাধার উপর। আর ৯:৯১ দুর্বল, অসুস্থ আর খরচ করার মতো কিছু না পাওয়া লোকদের দায়মুক্ত করে, যদি তারা আল্লাহ ও তাঁর রাসূল ﷺ-এর প্রতি আন্তরিক থাকে। যে যেতে চেয়েছিল অথচ সত্যিই আটকে গেছে, সে এ আয়াতের আওতার বাইরে। আয়াত যা খুলে দেখায় তা হলো এমন অনুমতি চাওয়া, যার নিচে সন্দেহ আছে। আর নিচে কী আছে, তা দেখেন কেবল আল্লাহ। এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground That Holds",
          "bn": "পায়ের নিচে শক্ত মাটি"
        },
        "p": [
          {
            "en": "Turned inward, the verse offers an anatomy rather than an accusation. Doubt that is never examined does not stay still. It becomes bewilderment, then the back-and-forth that Ibn Kathir describes, one foot forward and one back, and finally an excuse that ends the discomfort without ending the doubt. At-Tabari's phrase names the alternative: to know truth from falsehood and act with insight. The verse's own order suggests the repair comes earlier than the moment of the call. It begins with clarity about Allah and the Last Day, the kind that makes the call itself unsurprising.",
            "bn": "নিজের দিকে ফেরালে আয়াতটা অভিযোগ নয়, বরং সন্দেহের ভেতরটা কাটাছেঁড়া করে দেখায়। যে সন্দেহ কখনো খতিয়ে দেখা হয় না, তা একই জায়গায় থেমে থাকে না। প্রথমে তা দিশেহারা অবস্থা হয়। তারপর আসে সেই আগুপিছু, যার কথা ইবন কাসীর বলেছেন: এক পা সামনে, এক পা পেছনে। শেষে আসে এমন এক অজুহাত, যা অস্বস্তি থামায়, কিন্তু সন্দেহ থামায় না। তাবারীর কথায় বিকল্পটাও আছে: সত্য-মিথ্যা চিনে বুঝেশুনে আমল করা। আয়াতের নিজের ক্রম বলে দেয়, মেরামতের কাজ শুরু হয় ডাক আসার অনেক আগে। শুরু হয় আল্লাহ ও শেষ দিবস সম্পর্কে এমন স্পষ্টতা দিয়ে, যাতে ডাক এলে তা আর অপ্রত্যাশিত লাগে না।"
          },
          {
            "en": "A practical test comes from 9:46: what have I prepared for the good thing I say I intend? Where the answer is nothing, the verse invites a harder question about what I believe its reward to be. Doubt faced does less harm than doubt lived in, and the picture of people stepping forward and back inside their doubt is what doubt left alone looks like. A prayer can be framed from the verse's own words and claimed as nothing more: O Allah, settle my heart on You and on the Last Day, and do not leave me wavering. It is not a Sunnah du'a.",
            "bn": "৯:৪৬ থেকে একটা বাস্তব পরীক্ষা পাওয়া যায়: যে ভালো কাজটা করব বলে দাবি করি, তার জন্য কী প্রস্তুতি নিয়েছি? উত্তর যদি হয় কিছুই না, তাহলে আয়াতটা আরও কঠিন এক প্রশ্নের দিকে ঠেলে দেয়: ওই কাজের প্রতিদান সম্পর্কে আমি আসলে কী বিশ্বাস করি? যে সন্দেহের মুখোমুখি হওয়া হয়, তার ক্ষতি কম। যে সন্দেহের ভেতরে বাস করা হয়, ক্ষতি তার বেশি। নিজেদের সন্দেহের ভেতরে এগোনো আর পিছোনো লোকদের যে ছবি, সেটাই ফেলে রাখা সন্দেহের চেহারা। আয়াতের শব্দ থেকে একটা দোয়া বানানো যায়, শুধু ততটুকু দাবি নিয়েই: হে আল্লাহ, আমার অন্তরকে তোমার উপর আর শেষ দিবসের উপর স্থির করে দাও, আমাকে দোদুল্যমান রেখো না। এটি সুন্নাহর কোনো দোয়া নয়।"
          }
        ]
      }
    ]
  },
  "9:47": {
    "sections": [
      {
        "h": {
          "en": "Kept Back for a Reason",
          "bn": "পিছিয়ে রাখার পেছনের কারণ"
        },
        "p": [
          {
            "en": "The verse finishes a thought begun in 9:46. Those who asked leave to stay behind would have made some preparation had they really meant to march; but Allah disliked their setting out, held them back, and they were told to sit with those who sit. As-Sa'di opens his comment on it with: then He mentioned the wisdom in that. Ibn Kathir says Allah next explains why He disliked their going out with the believers. 9:44 and 9:45 described who comes asking to be excused; this verse counts what their company would have cost.",
            "bn": "৯:৪৬ আয়াতে যে কথা শুরু হয়েছিল, এ আয়াত তা শেষ করে। যারা পেছনে থাকার অনুমতি চেয়েছিল, সত্যিই বেরোতে চাইলে তারা কিছু না কিছু প্রস্তুতি নিত। কিন্তু তাদের বেরোনো আল্লাহর অপছন্দ ছিল। তিনি তাদের আটকে রাখলেন, আর বলা হলো, বসে থাকা লোকদের সঙ্গে বসে থাকো। সা'দী তাঁর ব্যাখ্যা শুরুই করেন এ কথায়: এরপর আল্লাহ এর হিকমত উল্লেখ করলেন। ইবন কাসীর বলেন, মুমিনদের সঙ্গে তাদের বেরোনো কেন আল্লাহর অপছন্দ ছিল, এখানে তিনি তা খুলে বলছেন। ৯:৪৪ ও ৯:৪৫ জানিয়েছিল কারা ছুটি চাইতে আসে। এ আয়াত হিসাব দেয়, তারা সঙ্গে থাকলে কী দাম দিতে হতো।"
          },
          {
            "en": "Al-Qurtubi reads the verse as consolation for the believers over the hypocrites' staying behind. Ibn Zayd, in at-Tabari, says these are the hypocrites of the Tabuk campaign and that Allah was comforting His Prophet ﷺ and the believers: what is there to grieve you? Al-Baghawi tells a scene without giving a chain. The Prophet ﷺ camped at Thaniyyat al-Wada', Abdullah ibn Ubayy camped below it, and when the march began he stayed behind with the hypocrites and doubters. That is al-Baghawi's account; nothing fetched here confirms it as an established occasion of revelation.",
            "bn": "কুরতুবী আয়াতটিকে দেখেন সান্ত্বনা হিসেবে। মুনাফিকরা পিছিয়ে থাকায় মুমিনদের মনে যে খেদ, তার জবাব। তাবারী একই কথা আনেন ইবন যায়দ থেকে। তাঁর মতে এরা তাবুক অভিযানের মুনাফিক, আর আল্লাহ তাঁর নবী ﷺ ও মুমিনদের সান্ত্বনা দিচ্ছিলেন: তোমাদের দুঃখ কিসের? বাগাভী একটা দৃশ্য বর্ণনা করেন, তবে কোনো সনদ দেন না। নবী ﷺ সানিয়্যাতুল ওয়াদায় তাঁবু ফেললেন। আবদুল্লাহ ইবন উবাই তার নিচে নিজের দল নিয়ে তাঁবু ফেলল। যাত্রা শুরু হলে সে মুনাফিক ও সন্দেহবাদীদের নিয়ে পেছনে থেকে গেল। এটা বাগাভীর বর্ণনা। এখানে পড়া কোনো সূত্রে এটা নুযূলের প্রতিষ্ঠিত প্রেক্ষাপট হিসেবে নিশ্চিত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Khabal, the Only Addition",
          "bn": "খাবাল, একমাত্র সংযোজন"
        },
        "p": [
          {
            "en": "Ma zadukum illa khabalan: they would have increased you in nothing but khabal. At-Tabari glosses it as corruption and harm, and adds, still paraphrasing in Allah's voice: for that reason I held them back from going out with you. Al-Qurtubi gives a fuller list: khabal is corruption, tale-bearing, setting people at odds, and spreading alarming rumours, the arajif. Al-Baghawi defines the corruption meant here as planting cowardice and failure among the believers by making the matter look more terrible than it was. As-Sa'di uses a single word, naqs: loss, a shortfall.",
            "bn": "মা যাদূকুম ইল্লা খাবালা: তারা তোমাদের মধ্যে খাবাল ছাড়া আর কিছুই বাড়াত না। তাবারী এর অর্থ করেন ফাসাদ আর ক্ষতি। তারপর আল্লাহর ভাষায় ব্যাখ্যা চালিয়ে যোগ করেন: এ কারণেই আমি তাদের তোমাদের সঙ্গে বেরোতে দিইনি। কুরতুবীর তালিকা আরও লম্বা। খাবাল মানে ফাসাদ, চোগলখুরি, মানুষে মানুষে বিরোধ বাধানো, আর ভয় জাগানো গুজব ছড়ানো, যাকে বলে আরাজীফ। বাগাভী বলেন, এখানে ফাসাদ বলতে বোঝায় ব্যাপারটাকে আসলের চেয়ে ভয়ংকর করে দেখিয়ে মুমিনদের মধ্যে ভীরুতা আর হিম্মতহারা ভাব ঢুকিয়ে দেওয়া। সা'দী একটি শব্দেই কাজ সারেন: নাকস, অর্থাৎ ঘাটতি।"
          },
          {
            "en": "Al-Qurtubi raises a point of grammar. Read literally, the sentence sounds as if khabal were one more thing they would add, as though the believers already had some of it. He answers by calling the exception munqati', disconnected: they would not have added to your strength, but they would have sought khabal. He then gives a second view, introduced with it was said: they would add nothing, in the opinions they keep wavering over, except khabal, and on that view the exception is connected. On either reading, nothing they brought would have counted as gain.",
            "bn": "কুরতুবী এখানে ব্যাকরণের একটা প্রশ্ন তোলেন। আক্ষরিকভাবে পড়লে মনে হয়, খাবালও যেন তাদের বাড়তি যোগ করা আরেকটা জিনিস, যেন মুমিনদের মধ্যে আগে থেকেই তা কিছুটা ছিল। তিনি জবাব দেন, এখানে ইসতিসনাটি মুনকাতি, অর্থাৎ বিচ্ছিন্ন। মানে, তারা তোমাদের শক্তি একটুও বাড়াত না, বরং খাবাল খুঁজে বেড়াত। তারপর 'বলা হয়েছে' বলে তিনি আরেকটি মত আনেন: যে মতামত নিয়ে তারা দোটানায় ঘোরে, তাতে তারা খাবাল ছাড়া কিছু বাড়াত না। এ মতে ইসতিসনাটি বিচ্ছিন্ন নয়। যেভাবেই পড়া হোক, তাদের আনা কোনো কিছুই লাভের খাতায় উঠত না।"
          },
          {
            "en": "Ibn Kathir gives the cause in two words: because they are cowards and forsaken, jubana' makhdhulun. The Muyassar, written for plain reading, places the damage inside the army: had the hypocrites gone out with you to fight, they would have spread unrest in the ranks, with evil and corruption. The head count would have gone up and the army would have grown weaker, because what these men carried with them was fear and doubt, and both pass easily from person to person.",
            "bn": "ইবন কাসীর কারণটা বলেন দুই শব্দে: জুবানা মাখযূলূন, তারা ভীরু, আর আল্লাহর সাহায্য থেকে বঞ্চিত। সহজ পাঠের জন্য লেখা মুয়াসসার ক্ষতিটা দেখায় বাহিনীর ভেতরেই। মুনাফিকরা যদি তোমাদের সঙ্গে জিহাদে বের হতো, তবে সারিগুলোতে অস্থিরতা ছড়াত, সঙ্গে অনিষ্ট আর ফাসাদ। লোকসংখ্যা বাড়ত ঠিকই, কিন্তু বাহিনী হতো দুর্বল। কারণ এই লোকেরা সঙ্গে আনত ভয় আর সন্দেহ। আর এ দুটো খুব সহজেই এক মানুষ থেকে আরেক মানুষে চলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hurrying Through the Gaps",
          "bn": "ফাঁকে ফাঁকে ছোটাছুটি"
        },
        "p": [
          {
            "en": "Wa-la-awda'u khilalakum: and they would have hurried about in your midst. At-Tabari explains: they would have spurred their mounts along among you. The root is the idah of horses and riding camels, driving them fast. A she-camel that quickens her pace is said to wada'at, and her rider awda'aha when he pressed her on. At-Tabari and al-Qurtubi both cite the same line of rajaz as a witness, a speaker wishing he were young in it, trotting and racing.",
            "bn": "ওয়া লা আওদাঊ খিলালাকুম: আর তারা তোমাদের মাঝে ছুটোছুটি করত। তাবারী ব্যাখ্যা করেন: তারা তোমাদের মাঝ দিয়ে নিজেদের বাহন জোরে হাঁকিয়ে বেড়াত। শব্দের মূল ঘোড়া আর সওয়ারি উটের ঈদা থেকে, মানে দ্রুত চালানো। উটনী চলার গতি বাড়ালে আরবরা বলে ওয়াদাআত, আর সওয়ার তাকে তাড়া দিয়ে জোরে চালালে বলে আওদাআহা। তাবারী ও কুরতুবী দুজনেই সাক্ষী হিসেবে একই রাজায কবিতার পঙ্‌ক্তি আনেন। সেখানে বক্তা আক্ষেপ করে, আহা, এতে যদি তরুণ হতাম, দুলকি চালে ছুটতাম আর দৌড়াতাম।"
          },
          {
            "en": "Khilal comes from khalal, the gaps that open between people, in rows and elsewhere, as at-Tabari puts it; al-Qurtubi says the openings between the ranks. The picture is of riders weaving through the spaces in the line. The commentators then name what they would be carrying. Al-Qurtubi: tale-bearing and the spoiling of relations between people. Al-Baghawi: enmity and hatred planted among you by tale-bearing and moving talk from some to others; he records a second reading too, that they would have hurried into whatever damages you. Ibn Kathir: hurrying among you with tale-bearing, hatred and fitna.",
            "bn": "খিলাল এসেছে খালাল থেকে। তাবারীর ভাষায়, মানুষের মাঝে যে ফাঁক তৈরি হয়, কাতারে বা অন্য কোথাও। কুরতুবী বলেন, সারিগুলোর মাঝখানের ফাঁকা জায়গা। ছবিটা তাই এমন: সওয়াররা লাইনের ফাঁকে ফাঁকে এঁকেবেঁকে ছুটছে। এরপর তাফসীরকারেরা বলে দেন, তারা সঙ্গে কী বয়ে বেড়াত। কুরতুবী বলেন, চোগলখুরি আর মানুষের পারস্পরিক সম্পর্ক নষ্ট করা। বাগাভী বলেন, চোগলখুরি করে আর একজনের কথা আরেকজনের কাছে লাগিয়ে তোমাদের মধ্যে শত্রুতা আর বিদ্বেষ বুনে দেওয়া। তিনি আরেকটি পাঠও রাখেন: যা তোমাদের ক্ষতি করে, তার দিকেই তারা ছুটে যেত। ইবন কাসীরের ভাষায়, চোগলখুরি, বিদ্বেষ আর ফিতনা নিয়ে তোমাদের মাঝে দৌড়ঝাঁপ।"
          },
          {
            "en": "To illustrate khalal, at-Tabari mentions, without a chain, a saying of the Prophet ﷺ about gaps in prayer rows. A narration on that subject is in Abu Dawud (667), from Anas ibn Malik (RA): \"Stand close together in your rows, bring them near one another, and stand neck to neck, for by Him in Whose hand my soul is, I see the devil coming in through openings in the row just like a small black sheep.\" Its word for the openings is khalal. Abu Dawud gives no grading there, and it concerns prayer, not this verse. No tafsir read here attaches a sound hadith to 9:47.",
            "bn": "খালাল শব্দটি বোঝাতে তাবারী নামাযের কাতারের ফাঁক নিয়ে নবী ﷺ-এর একটি কথার উল্লেখ করেন, তবে কোনো সনদ দেন না। এ বিষয়ে একটি বর্ণনা আছে আবূ দাউদে (৬৬৭), আনাস ইবন মালিক (রাঃ) থেকে: \"তোমরা তোমাদের কাতারগুলো মিলিয়ে দাঁড়াও, কাতারগুলোর মাঝে দূরত্ব কমাও, আর ঘাড় বরাবর ঘাড় রাখো। সেই সত্তার কসম, যাঁর হাতে আমার প্রাণ, আমি শয়তানকে কাতারের ফাঁক দিয়ে ঢুকতে দেখি, যেন ছোট কালো ভেড়ার বাচ্চা।\" ফাঁক বোঝাতে এখানেও শব্দটি খালাল। যে পৃষ্ঠা দেখা হয়েছে, তাতে আবূ দাউদের কোনো মান নির্ণয় নেই। বর্ণনাটি নামায নিয়ে, এ আয়াত নিয়ে নয়। এখানে পড়া কোনো তাফসীর ৯:৪৭ আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Fitna Sought for Others",
          "bn": "অন্যের জন্য ফিতনার খোঁজ"
        },
        "p": [
          {
            "en": "Yabghunakum al-fitnata: seeking fitna for you. Al-Qurtubi notes that al-fitna is the verb's second object, and both he and at-Tabari explain the usage: baghaytuhu ash-sharr means I sought evil for him, while abghaytuhu means I helped him seek it. So the hypocrites are not pictured helping the believers look for something; they are out looking for it on the believers' behalf. At-Tabari gives the sense as: they would seek for you what would turn you away from setting out on your campaign, by discouraging you from it.",
            "bn": "ইয়াবগূনাকুমুল ফিতনাহ: তোমাদের জন্য ফিতনা খুঁজে বেড়াত। কুরতুবী জানান, আল-ফিতনা এখানে ক্রিয়ার দ্বিতীয় কর্ম। তিনি আর তাবারী দুজনেই শব্দের ব্যবহারটা বুঝিয়ে দেন। বাগাইতুহুশ শাররা মানে আমি তার জন্য অনিষ্ট খুঁজেছি। আর আবগাইতুহু মানে আমি তাকে খুঁজতে সাহায্য করেছি। অর্থাৎ মুনাফিকরা মুমিনদের কোনো কিছু খুঁজতে সাহায্য করছে, ছবিটা এমন নয়। তারা নিজেরাই মুমিনদের জন্য ফিতনা খুঁজে বেড়াচ্ছে। তাবারী অর্থ করেন এভাবে: তারা তোমাদের জন্য এমন কিছু খুঁজত, যা তোমাদের মন ভাঙিয়ে অভিযানে বেরোনো থেকে ফিরিয়ে রাখে।"
          },
          {
            "en": "What that fitna is, the sources put in several ways. Ibn Zayd, in at-Tabari, supplies the words they would use: a host has been gathered against you, and this and that has been done; they would be deserting you, and the fitna they sought is kufr. Al-Baghawi has close to the same words and adds: you will be routed and your enemy will prevail over you. He records al-Kalbi's gloss, fault-finding and evil, and ad-Dahhak's, shirk. As-Sa'di keeps to the effect: they are eager to put you to trial and to cast enmity among you.",
            "bn": "সেই ফিতনা কী, সূত্রগুলো তা নানাভাবে বলেছে। তাবারীর বর্ণনায় ইবন যায়দ তাদের মুখের কথাটাই তুলে দেন: তোমাদের বিরুদ্ধে বিরাট বাহিনী জড়ো হয়েছে, এই হয়েছে, সেই হয়েছে। এভাবে তারা তোমাদের সঙ্গ ছেড়ে দিত। আর যে ফিতনা তারা চাইত, তা কুফর। বাগাভীর বর্ণনাও প্রায় একই, সঙ্গে যোগ করেন: তোমরা হেরে যাবে, তোমাদের শত্রু তোমাদের উপর জয়ী হবে। কালবীর ব্যাখ্যাও তিনি রাখেন, দোষ ধরা আর অনিষ্ট। দাহহাকের ব্যাখ্যা, শিরক। সা'দী ফলাফলের কথাই বলেন: তারা তোমাদের ফিতনায় ফেলতে আর তোমাদের মধ্যে শত্রুতা ঢুকিয়ে দিতে উদগ্রীব।"
          },
          {
            "en": "Mujahid, in at-Tabari, reads la-awda'u khilalakum yabghunakum al-fitna in a single gloss: they would slow you down. The next verse, 9:48, adds that they had sought fitna before and turned matters over against the Prophet ﷺ until the truth came. So the verse is not guessing about strangers. It describes a habit the believers had already seen at work, and tells them why its absence on this march was a gain rather than a loss.",
            "bn": "তাবারীর বর্ণনায় মুজাহিদ লা আওদাঊ খিলালাকুম ইয়াবগূনাকুমুল ফিতনাহ পুরো অংশটার অর্থ করেন এক কথায়: তারা তোমাদের গতি কমিয়ে দিত। পরের আয়াত ৯:৪৮ জানায়, এর আগেও তারা ফিতনা চেয়েছিল, আর সত্য এসে পৌঁছানো পর্যন্ত নবী ﷺ-এর বিরুদ্ধে নানা কাজ উল্টেপাল্টে দিয়েছিল। তাই আয়াতটি অচেনা কারও সম্পর্কে অনুমান করছে না। মুমিনরা আগেই যে স্বভাব কাজ করতে দেখেছে, তার কথাই বলছে। আর জানাচ্ছে, এ অভিযানে তাদের না থাকাটা ক্ষতি নয়, লাভ।"
          }
        ]
      },
      {
        "h": {
          "en": "Spies, or Willing Listeners",
          "bn": "গুপ্তচর, নাকি অনুগত শ্রোতা"
        },
        "p": [
          {
            "en": "Wa-fikum samma'una lahum: and among you are samma'un for them. At-Tabari says plainly that the people of interpretation differed here. Some read it as spies. Mujahid: they pass on your talk, eyes for them. Ibn Zayd: they listen for what they then deliver to your enemy. Al-Baghawi gives Mujahid's view as people who love them and carry to them what they hear from you, and adds: they are the spies. The Muyassar takes this side too: among you, believers, are eyes for them who hear your news and carry it to them.",
            "bn": "ওয়া ফীকুম সাম্মাঊনা লাহুম: আর তোমাদের মধ্যে তাদের জন্য সাম্মা' আছে। এখানে তাফসীরকারেরা দুই ভাগ হয়ে যান। তাবারী সোজাসুজিই বলেন, ব্যাখ্যাকারেরা এখানে মতভেদ করেছেন। এক পক্ষের মতে এরা গুপ্তচর। মুজাহিদ বলেন, তারা তোমাদের কথা পাচার করে, তারা ওদের চোখ। ইবন যায়দ বলেন, তারা কান পেতে শোনে, তারপর তা তোমাদের শত্রুর কাছে পৌঁছে দেয়। বাগাভী মুজাহিদের মত এভাবে আনেন: এরা ওদের ভালোবাসে, তোমাদের কাছে যা শোনে তা ওদের কাছে পৌঁছে দেয়। তিনি যোগ করেন, এরাই গুপ্তচর। মুয়াসসারও এ পক্ষে: হে মুমিনগণ, তোমাদের মধ্যে ওদের চোখ আছে, যারা তোমাদের খবর শুনে ওদের কাছে নিয়ে যায়।"
          },
          {
            "en": "The other side reads it as listeners who obey. Qatada, in at-Tabari: among you is someone who hears their talk. Al-Baghawi gives Qatada's view as: among you are those who obey them, who hear their words and follow them. As-Sa'di explains the phrase as people of weak judgement, responsive to their call and taken in by them. Ma'arif al-Qur'an says there were simple people among the Muslims who could easily be taken advantage of and might have been affected by their false rumours.",
            "bn": "অন্য পক্ষের মতে এরা এমন শ্রোতা, যারা শুনে মেনেও নেয়। তাবারীর বর্ণনায় কাতাদা বলেন, তোমাদের মধ্যে এমন লোক আছে, যে ওদের কথা শোনে। বাগাভী কাতাদার মত আনেন এভাবে: তোমাদের মধ্যে এমন লোক আছে, যারা ওদের কথা শোনে আর ওদের আনুগত্য করে। সা'দীর ব্যাখ্যায় এরা দুর্বল বুদ্ধির লোক, ওদের ডাকে সাড়া দেয়, ওদের দেখে ধোঁকা খায়। মাআরিফুল কুরআন বলে, মুসলমানদের মধ্যে কিছু সরল লোকও ছিল। তাদের সহজেই কাজে লাগানো যেত, আর ওদের মিথ্যা গুজবে তারা প্রভাবিত হয়ে পড়তে পারত।"
          },
          {
            "en": "Each side has a defender. At-Tabari prefers the spies reading, because in Arabic samma', the intensive form, usually describes someone as a listener to speech, as in samma'una lil-kadhib, listeners to lies, in 5:41; a man who hears another's orders and accepts them is called his sami' and obedient, hardly his samma'. Al-Qurtubi relays an-Nahhas making the same argument. Ibn Kathir prefers the obedient-listeners reading: spying, he says, has no special tie to their going out with the army and holds in every situation, so the other meaning fits the context better; Qatada and others held it. Both readings are kept here.",
            "bn": "দুই পক্ষেরই যুক্তিসহ সমর্থক আছেন। তাবারী গুপ্তচরের ব্যাখ্যাকে বেশি সঠিক মনে করেন। তাঁর যুক্তি, আরবিতে সাম্মা' শব্দের এই জোরালো রূপ সাধারণত বোঝায় কথা শোনার লোক। যেমন ৫:৪১ আয়াতে সাম্মাঊনা লিল কাযিব, মিথ্যা কথা শোনার লোক। কেউ কারও আদেশ শুনে মেনে নিলে আরবরা তাকে বলে সামি' ও অনুগত, সাম্মা' প্রায় বলেই না। কুরতুবী নাহহাস থেকে একই যুক্তি আনেন। ইবন কাসীর অনুগত শ্রোতার ব্যাখ্যাকে বেশি পছন্দ করেন। তাঁর কথা, গুপ্তচরবৃত্তির সঙ্গে বাহিনীর সঙ্গে ওদের বেরোনোর বিশেষ কোনো সম্পর্ক নেই, তা সব অবস্থাতেই চলে। তাই প্রসঙ্গের সঙ্গে অন্য অর্থটাই বেশি মেলে, আর কাতাদা ও অন্য কয়েকজন তাফসীরকার সে মতই নিয়েছেন। এখানে দুটো ব্যাখ্যাই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Men of Rank and Their Hearers",
          "bn": "মর্যাদাবান লোক ও তাদের শ্রোতা"
        },
        "p": [
          {
            "en": "Ibn Ishaq's account, given by at-Tabari and Ibn Kathir, opens with as it reached me. Among those who asked leave were men of rank in their tribes, Abdullah ibn Ubayy ibn Salul and al-Jadd ibn Qays. Allah, knowing them, held them back from going out and spoiling his army for him. In that army were people who loved them and would obey them in what they called to, because of their standing. So He said: and among you are samma'un for them.",
            "bn": "ইবন ইসহাকের বর্ণনা, যা তাবারী ও ইবন কাসীর এনেছেন, শুরু হয় এ কথায়: আমার কাছে যতটুকু পৌঁছেছে। যারা অনুমতি চেয়েছিল, তাদের মধ্যে ছিল নিজ নিজ গোত্রের কিছু মর্যাদাবান লোক, আবদুল্লাহ ইবন উবাই ইবন সালূল আর জাদ্দ ইবন কাইস। আল্লাহ তাদের চিনতেন, তাই তাদের আটকে রাখলেন, যাতে তারা বেরিয়ে নবীর বাহিনীকে নষ্ট করতে না পারে। সেই বাহিনীতে এমন লোকও ছিল, যারা ওদের ভালোবাসত। ওদের মর্যাদার কারণে ওরা যেদিকে ডাকত, সেদিকে যেতেও রাজি ছিল। তাই আল্লাহ বললেন: আর তোমাদের মধ্যে তাদের কথা শোনার লোক আছে।"
          },
          {
            "en": "At-Tabari spells out this reading: among you are people who listen and obey, and had these men come with you, they would have turned them against you by discouraging them from marching with you. Ibn Kathir describes such listeners as admiring their talk and seeking their counsel without knowing their true state, which would bring evil and great corruption among the believers. On this reading, the danger lies in trust given for rank.",
            "bn": "তাবারী এ ব্যাখ্যাটা খুলে বলেন। তোমাদের মধ্যে এমন লোক আছে, যারা শোনে আর মানে। ওই লোকেরা তোমাদের সঙ্গে গেলে তাদের মন ভাঙিয়ে অভিযান থেকে পিছিয়ে দিত, আর তোমাদের বিরুদ্ধে দাঁড় করিয়ে দিত। ইবন কাসীর এমন শ্রোতাদের বর্ণনা দেন এভাবে: তারা ওদের কথাবার্তা পছন্দ করে, ওদের কাছে পরামর্শ চায়, অথচ ওদের আসল অবস্থা জানে না। এর ফলে মুমিনদের মধ্যে অনিষ্ট আর বড় ফাসাদ দেখা দিত। এ ব্যাখ্যায় বিপদটা লুকিয়ে আছে পদমর্যাদা দেখে আস্থা রাখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing What Never Happened",
          "bn": "যা ঘটেনি, তারও জ্ঞান"
        },
        "p": [
          {
            "en": "Wallahu 'alimun biz-zalimin: and Allah knows the wrongdoers well. Ibn Kathir draws out how far this reaches. Allah knows what was, what will be, and what was not, and had it been, how it would have been. The verse shows it on its own terms: had they gone out, this is what they would have done, though in fact they never went. He sets it beside 6:28, 8:23 and 4:66, verses that likewise tell what people would do in a case that never came.",
            "bn": "ওয়াল্লাহু আলীমুম বিয্‌যালিমীন: আর আল্লাহ যালিমদের ভালো করেই জানেন। ইবন কাসীর দেখান, এ জ্ঞান কতদূর বিস্তৃত। যা ঘটেছে, যা ঘটবে, আর যা ঘটেনি, তা ঘটলে কেমন হতো, সবই আল্লাহ জানেন। আয়াত নিজেই তার প্রমাণ। তারা বেরোলে কী করত, আয়াত তা জানিয়ে দিচ্ছে, অথচ তারা বেরোয়ইনি। এর পাশে তিনি রাখেন ৬:২৮, ৮:২৩ ও ৪:৬৬ আয়াত। সেগুলোও জানায়, যে অবস্থা কখনো আসেনি, তাতে মানুষ কী করত।"
          },
          {
            "en": "At-Tabari defines the wrongdoer as whoever puts his acts where they do not belong. Allah's knowledge, he says, tells apart whoever asked the Messenger ﷺ for leave with a real excuse from whoever asked out of doubt and hypocrisy, and whoever hears the believers' talk to report it to the hypocrites from whoever hears it to share their joy and grief. As-Sa'di adds that Allah teaches His servants how to be wary of such people, and that holding them back was a mercy to the believers.",
            "bn": "তাবারী যালিমের সংজ্ঞা দেন এভাবে: যে নিজের কাজকে তার আসল জায়গা থেকে সরিয়ে অন্যখানে রাখে। তিনি বলেন, আল্লাহর জ্ঞান আলাদা করে চেনে কে সত্যিকার ওজর নিয়ে রাসূল ﷺ-এর কাছে অনুমতি চেয়েছে, আর কে চেয়েছে সন্দেহ আর নিফাক থেকে। কে মুমিনদের কথা শোনে মুনাফিকদের কাছে খবর পৌঁছাতে, আর কে শোনে তাদের আনন্দে আনন্দিত আর তাদের দুঃখে দুঃখিত হতে। সা'দী যোগ করেন, এভাবে আল্লাহ তাঁর বান্দাদের শেখান এমন লোকদের থেকে কীভাবে সাবধান থাকতে হয়। আর তাদের পিছিয়ে রাখাটা ছিল মুমিনদের প্রতি রহমত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ear Inside the Ranks",
          "bn": "সারির ভেতরের কান"
        },
        "p": [
          {
            "en": "This verse describes what its text describes: men who stayed behind from one campaign, what their company would have done, and listeners inside the army. The names come from Ibn Ishaq's report on his own time. Nothing here licenses calling any living person or community a hypocrite or a spy. Allah knew these men's inner state, as the closing clause says; no reader today has that knowledge of anyone, and the verse grants none.",
            "bn": "আয়াতটি ঠিক ততটুকুই বলে, যতটুকু এর শব্দে আছে। একটি অভিযান থেকে পিছিয়ে থাকা কিছু লোক, তারা সঙ্গে গেলে কী করত, আর বাহিনীর ভেতরের কিছু শ্রোতা। নামগুলো এসেছে ইবন ইসহাকের বর্ণনা থেকে, তাঁর নিজের সময়ের খবর হিসেবে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়কে মুনাফিক বা গুপ্তচর বলার কোনো অনুমতি এখানে নেই। ওই লোকদের ভেতরের অবস্থা আল্লাহ জানতেন, আয়াতের শেষ বাক্য সে কথাই বলে। আজকের কোনো পাঠকের কারও সম্পর্কে সে জ্ঞান নেই, আর আয়াতও তা দেয় না।"
          },
          {
            "en": "What the verse offers instead is a mirror with two faces. The first asks what I add to a shared effort: steadiness, or fear dressed up as realism and talk carried from one person to the next. The second is the listener's face, on either reading. A rumour that finds no ear goes nowhere, and a discourager needs someone who takes him for an adviser. The ranks hold when their own people refuse to be the gap.",
            "bn": "আয়াতটি বরং একটা আয়না দেয়, যার দুটি দিক। প্রথম দিকটা জিজ্ঞেস করে, মিলেমিশে করা কোনো কাজে আমি কী যোগ করি। স্থিরতা, নাকি বাস্তববাদের পোশাক পরা ভয়, আর একজনের কথা আরেকজনের কানে লাগানো? দ্বিতীয় দিকটা শ্রোতার, যে ব্যাখ্যাই নেওয়া হোক। যে গুজব কোনো কান পায় না, তা কোথাও পৌঁছায় না। যে মন ভাঙায়, তারও দরকার এমন কাউকে, যে তাকে হিতাকাঙ্ক্ষী ভাবে। সারি তখনই অটুট থাকে, যখন তার নিজের লোকেরা ফাঁক হতে রাজি হয় না।"
          }
        ]
      }
    ]
  },
  "9:51": {
    "sections": [
      {
        "h": {
          "en": "Spoken Back to the Gloaters",
          "bn": "উল্লসিতদের মুখের ওপর জবাব"
        },
        "p": [
          {
            "en": "The sentence is a reply, and the verse before it records what it answers: if good befalls you, it distresses them, and if a calamity strikes you, they say, we took our matter in hand before, and they turn away rejoicing (9:50). At-Tabari places this in the Tabuk campaign. The good is joy at Allah opening the land of the Romans in this expedition, the calamity a rout of the army, and the distressed and delighted are al-Jadd ibn Qays, his like and their followers among the hypocrites. He carries a report from Ibn 'Abbas, through Ibn Jurayj, naming the same expedition and al-Jadd and his companions.",
            "bn": "আয়াতটি আসলে একটি জবাব। কীসের জবাব, তা লেখা আছে আগের আয়াতে: তোমার মঙ্গল হলে তাদের কষ্ট হয়, আর বিপদ এলে তারা বলে, আমরা তো আগেই নিজেদের ব্যাপার সামলে নিয়েছি, তারপর খুশিমনে সরে পড়ে (৯:৫০)। তাবারী একে তাবুক অভিযানের প্রেক্ষাপটে রাখেন। তাঁর ব্যাখ্যায় মঙ্গল মানে এ অভিযানে আল্লাহ রোমানদের ভূমি খুলে দিলে যে আনন্দ, আর বিপদ মানে বাহিনীর পরাজয়। যারা কষ্ট পায় আর খুশি হয়, তারা জাদ্দ ইবন কায়স, তার মতো লোকজন ও মুনাফিকদের মধ্যে তাদের অনুসারীরা। ইবন জুরাইজের সূত্রে ইবন আব্বাস থেকেও তিনি একটি বর্ণনা আনেন, যাতে এই অভিযান আর জাদ্দ ও তার সঙ্গীদের নামই আছে।"
          },
          {
            "en": "The other commentators gloss the two words in the same spirit. For Ibn Kathir the good is conquest, victory and triumph over enemies, which pleases the Prophet ﷺ and his Companions; al-Qurtubi makes it spoils and victory and the calamity defeat; al-Baghawi has help and spoils against killing and defeat. Their boast, we took our matter, is simply our precaution in Mujahid's gloss, which at-Tabari cites. Ibn Kathir: we guarded ourselves against following him. As-Sa'di hears them say it while boasting of their safety from being present. At-Tabari reads the turning away as turning back from Muhammad; al-Qurtubi, as turning from faith.",
            "bn": "অন্য তাফসীরকারেরাও শব্দ দুটির ব্যাখ্যা দেন একই সুরে। ইবন কাসীরের কাছে মঙ্গল হলো বিজয়, সাহায্য আর শত্রুর ওপর জয়, যাতে নবী ﷺ ও তাঁর সাহাবীরা খুশি হন। কুরতুবী মঙ্গল বলতে গনীমত ও বিজয় আর বিপদ বলতে পরাজয় বোঝান। বাগাভী এক দিকে রাখেন সাহায্য ও গনীমত, অন্য দিকে নিহত হওয়া ও পরাজয়। তাদের বড়াই, আমরা নিজেদের ব্যাপার সামলে নিয়েছি, মুজাহিদের ব্যাখ্যায় স্রেফ সাবধানতা; তাবারী এ ব্যাখ্যা উদ্ধৃত করেন। ইবন কাসীরের ভাষায়: তাঁর অনুসরণ থেকে আমরা আগেই নিজেদের বাঁচিয়ে রেখেছি। সা'দীর মতে তারা কথাটা বলে অভিযানে হাজির না থেকে বেঁচে যাওয়ার গর্বে। সরে পড়া কথাটিকে তাবারী পড়েন মুহাম্মাদ ﷺ থেকে মুখ ফিরিয়ে নেওয়া হিসেবে, আর কুরতুবী পড়েন ঈমান থেকে মুখ ফেরানো হিসেবে।"
          },
          {
            "en": "These glosses describe what the commentators say particular men did in one campaign, and at-Tabari names them. The verse describes what the text describes. It licenses nothing against any living person or community, and gives no reader a warrant to call a neighbour, a rival or any group of today hypocrites because they seemed pleased at someone's loss. What the passage hands the believers is not a label for others but a sentence to say about themselves, and that sentence is 9:51.",
            "bn": "এসব ব্যাখ্যা বলছে, এক অভিযানে নির্দিষ্ট কিছু লোক কী করেছিল বলে তাফসীরকারেরা জানান, আর তাবারী তাদের নামও বলেন। আয়াত ঠিক ততটুকুই বর্ণনা করে, যতটুকু তার ভাষায় আছে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। কেউ অন্যের ক্ষতিতে খুশি হয়েছে বলে মনে হলেই প্রতিবেশী, প্রতিপক্ষ বা আজকের কোনো দলকে মুনাফিক বলার অধিকারও কাউকে দেয় না। এ অংশ মুমিনদের হাতে অন্যের গায়ে লাগানোর তকমা তুলে দেয় না। তুলে দেয় নিজেদের সম্পর্কে বলার একটি বাক্য, আর সেই বাক্যই ৯:৫১।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reply Given to Say",
          "bn": "মুখে বলার জন্য দেওয়া জবাব"
        },
        "p": [
          {
            "en": "Qul, say, opens the verse, and the commentators agree on where it points. Ibn Kathir: Allah guided His Messenger to the answer to their complete enmity. At-Tabari reads the command as Allah teaching His Prophet how to respond, mu'addiban: say, O Muhammad, to these hypocrites who stayed behind from you. Inside his gloss he names the addressees again, as al-murtabun, those in doubt about their religion. The Muyassar says the words are spoken to those who held back, as a rebuke and a reproof, and as-Sa'di calls the verse Allah's answer to them.",
            "bn": "আয়াত শুরু হয় কুল দিয়ে: বলে দাও। এর লক্ষ্য কারা, তাতে তাফসীরকারেরা একমত। ইবন কাসীর বলেন, তাদের পূর্ণ শত্রুতার জবাব কী হবে, আল্লাহ তা তাঁর রাসূলকে শিখিয়ে দিলেন। তাবারী আদেশটিকে দেখেন নবীকে আদব শেখানো হিসেবে, মুআদ্দিবান: হে মুহাম্মাদ, যে মুনাফিকরা তোমার সঙ্গে না গিয়ে পেছনে থেকে গেছে, তাদের বলো। নিজের ব্যাখ্যার ভেতরেই তিনি শ্রোতাদের আবার চিনিয়ে দেন: আল-মুরতাবূন, যারা নিজেদের দ্বীন নিয়ে সন্দেহে আছে। মুয়াসসার বলে, যারা পিছিয়ে ছিল তাদের ধমক ও ভর্ৎসনা হিসেবে কথাটা বলা হয়েছে। সা'দী আয়াতটিকে বলেন তাদের প্রতি আল্লাহর জবাব।"
          },
          {
            "en": "Ma'arif al-Qur'an widens the instruction to the Prophet ﷺ and the Muslims together: they should not let themselves be affected by what the hypocrites said, and should keep reality as it is before their eyes. The wording supports that breadth. The command is singular, say, but what is to be said is plural: never will we be struck, what Allah has written for us, He is our Protector. And the verse closes in the third person, upon Allah let the believers rely, so the reply given to one man becomes a sentence the whole company of believers can speak.",
            "bn": "মাআরিফুল কুরআন নির্দেশটিকে নবী ﷺ ও মুসলিমদের সবার জন্য প্রসারিত করে: মুনাফিকদের কথায় তারা যেন প্রভাবিত না হন, আর বাস্তবতা যেমন, তেমনভাবেই যেন চোখের সামনে রাখেন। আয়াতের ভাষাও এই প্রসারকে সমর্থন করে। আদেশটি একবচনে: বলো। কিন্তু যা বলতে হবে তা বহুবচনে: আমাদের কিছুই ঘটবে না, যা আল্লাহ আমাদের জন্য লিখেছেন, তিনিই আমাদের মাওলা। শেষে এসে আর 'আমরা' নেই: আল্লাহর ওপরই মুমিনরা ভরসা করুক। ফলে একজনকে দেওয়া জবাব হয়ে ওঠে মুমিনদের গোটা দলের মুখের বাক্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Lan, and a Doubled Nun",
          "bn": "লান, আর দ্বিগুণ নূন"
        },
        "p": [
          {
            "en": "Al-Qurtubi records how the opening was read. The majority read lan yusibana, the verb in the subjunctive governed by lan, and Abu 'Ubaydah reported that some Arabs put the verb after lan in the jussive. Two individual readings follow. Talhah ibn Musarrif read the verse with hal, the question word, in place of lan, turning the denial into a question. And A'yan, the qadi of Rayy, is reported to have read lan yusibanna, with the emphatic nun doubled for added force.",
            "bn": "শুরুর অংশটি কীভাবে পড়া হয়েছে, কুরতুবী তা লিখে রাখেন। অধিকাংশ কারী পড়েন লান ইউসীবানা, যেখানে লান ক্রিয়াটিকে নসব দেয়। আবু উবাইদা জানান, আরবদের কেউ কেউ লানের পরের ক্রিয়াকে জযমও দেয়। এরপর দুটি একক পাঠ। তালহা ইবন মুসাররিফ লানের জায়গায় প্রশ্নবোধক হাল পড়েছেন, তাতে অস্বীকার হয়ে যায় প্রশ্ন। আর রায়-এর কাযী আ'য়ান সম্পর্কে বর্ণিত, তিনি পড়েছেন লান ইউসীবান্না, বাড়তি জোরের জন্য নূন দ্বিগুণ করে।"
          },
          {
            "en": "Al-Qurtubi rejects the last. He calls it lahn, an error, because the emphatic nun is not used to strengthen what is a khabar, a plain statement of fact. Had the doubled nun come in Talhah's reading, with hal, it would have been allowed, and he cites 22:15 for that pattern: hal yudhhibanna kayduhu ma yaghiz, will his scheme remove what enrages him. On his account, then, the verse as read by the majority is a report of how things stand, not a question and not an emphasised statement.",
            "bn": "শেষ পাঠটি কুরতুবী নাকচ করে দেন। তিনি একে বলেন লাহন, অর্থাৎ ভুল। কারণ, যা খবর, মানে ঘটনার সরল বিবরণ, তাকে জোরালো করতে জোরের নূন ব্যবহার হয় না। তালহার পাঠে, হাল-এর সঙ্গে, দ্বিগুণ নূন এলে তা চলত। এ ধরনের নজির হিসেবে তিনি ২২:১৫ উদ্ধৃত করেন: হাল ইউযহিবান্না কাইদুহু মা ইয়াগীয, তার কৌশল কি তার ক্ষোভ দূর করবে? তাঁর বিশ্লেষণে তাই অধিকাংশের পাঠে আয়াতটি বাস্তব অবস্থার বিবরণ। এটি প্রশ্নও নয়, বাড়তি জোরের বাক্যও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings of Kataba Lana",
          "bn": "কাতাবা লানা: দুই পাঠ"
        },
        "p": [
          {
            "en": "What has Allah written? Most of the commentators answer: what is in al-Lawh al-Mahfuz, the Preserved Tablet. At-Tabari: what Allah wrote for us in the Preserved Tablet and decreed upon us. Al-Baghawi: upon us, in the Preserved Tablet. The Muyassar: what Allah measured out upon us and wrote there. As-Sa'di: what He measured out and set running in the Preserved Tablet. The Jalalayn: what God has decreed for us, that we be afflicted by it. Al-Qurtubi gives the Tablet as the first of two views.",
            "bn": "আল্লাহ কী লিখেছেন? বেশির ভাগ তাফসীরকারের উত্তর: লাওহে মাহফুজে যা আছে, সেই সংরক্ষিত ফলকে। তাবারী বলেন, লাওহে মাহফুজে আল্লাহ আমাদের জন্য যা লিখেছেন এবং আমাদের ওপর যা ফয়সালা করেছেন। বাগাভীর ভাষায়: আমাদের ওপর, লাওহে মাহফুজে। মুয়াসসার বলে, আল্লাহ আমাদের ওপর যা নির্ধারণ করে সেখানে লিখে রেখেছেন। সা'দী বলেন, যা তিনি নির্ধারণ করেছেন এবং লাওহে মাহফুজে চালু করে দিয়েছেন। জালালাইনের ব্যাখ্যা: আল্লাহ আমাদের জন্য যা নির্ধারণ করেছেন যে তা আমাদের ঘটবে। কুরতুবী দুই মতের প্রথমটি হিসেবে এই ফলকের কথা বলেন।"
          },
          {
            "en": "His second view reads the writing as a promise in the Qur'an itself: what He told us in His Book, that either we prevail, and victory is a husna, a good, for us, or we are killed, and martyrdom is the greatest husna for us. On this reading what is written lana is written in the speakers' favour. Whatever reaches them is one of two outcomes the Book has already called good, so the hypocrites' calamity is, in the believers' own sentence, a thing set down for their benefit.",
            "bn": "তাঁর দ্বিতীয় মতে লেখাটি কুরআনেরই এক প্রতিশ্রুতি: আল্লাহ তাঁর কিতাবে আমাদের যা জানিয়েছেন। হয় আমরা জয়ী হব, আর জয় আমাদের জন্য হুসনা, এক কল্যাণ। নয়তো আমরা নিহত হব, আর শাহাদাত আমাদের জন্য সবচেয়ে বড় হুসনা। এই পাঠে লানা মানে বক্তাদের পক্ষে লেখা। তাদের যা-ই ঘটুক, তা সেই দুই পরিণতির একটি, যাকে কিতাব আগেই কল্যাণ বলে দিয়েছে। তাই মুনাফিকরা যাকে বিপদ বলে, মুমিনদের নিজেদের বাক্যে তা তাদের উপকারের জন্যই লেখা।"
          },
          {
            "en": "The word in the verse is lana, for us. Al-Baghawi and the Muyassar gloss it with 'alayna, upon us, and at-Tabari sets decreed upon us beside it. Al-Qurtubi's second view keeps the sense of for our good. He introduces both views with qila, it was said, and does not choose between them, and nothing in the other texts fetched for this verse settles it. The two readings stand side by side here as he left them.",
            "bn": "আয়াতের শব্দ লানা, আমাদের জন্য। কিন্তু বাগাভী আর মুয়াসসার এর ব্যাখ্যায় বলেন আলাইনা, আমাদের ওপর। তাবারীও এর পাশে যোগ করেন, আমাদের ওপর ফয়সালা করেছেন। কুরতুবীর দ্বিতীয় মত ধরে রাখে আমাদের কল্যাণের অর্থ। দুটি মতই তিনি আনেন কীলা দিয়ে, মানে বলা হয়েছে, আর কোনোটিকে বেছে নেন না। এ আয়াতের জন্য সংগৃহীত অন্য কোনো তাফসীরও বিষয়টির নিষ্পত্তি করে না। তাই দুই পাঠ এখানে পাশাপাশি থাকছে, তিনি যেভাবে রেখে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge, Decree, the Book",
          "bn": "জ্ঞান, তাকদীর আর কিতাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi then sums the clause up: the meaning is that everything is by qada' and qadar, decree and measure. He refers back to his commentary on al-A'raf, where he set out that knowledge, decree and the writing are one and the same. Ibn Kathir's gloss is a single line: we are under Allah's will and His decree. As-Sa'di draws an obligation from it, joined to the next clause: it is upon us to be content with His decrees, and nothing of the matter is in our hands.",
            "bn": "এরপর কুরতুবী অংশটির সারকথা বলেন: অর্থ হলো, সব কিছু ঘটে কাযা ও কদর অনুযায়ী, আল্লাহর ফয়সালা ও পরিমাপে। তিনি আল-আ'রাফের তাফসীরে নিজের আগের আলোচনার দিকে ফিরিয়ে দেন, যেখানে বলেছেন জ্ঞান, তাকদীর আর লেখা একই কথা। ইবন কাসীরের ব্যাখ্যা এক লাইনের: আমরা আল্লাহর ইচ্ছা ও তাঁর তাকদীরের অধীন। সা'দী পরের অংশের সঙ্গে মিলিয়ে এখান থেকে একটি দায়িত্ব বের করেন: তাঁর ফয়সালায় সন্তুষ্ট থাকা আমাদের কর্তব্য, আর বিষয়টির কোনো কিছুই আমাদের হাতে নেই।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the verse against the hypocrites' outlook. The Prophet ﷺ is told to tell those who worship material causes that they are badly deceived. Such causes are no more than a curtain; the power that moves inside them belongs to none but Allah, and whatever happens to us is exactly what Allah has written for us. Believers, it concludes, should see causes as effective agents and signs, never as the real dispensers of any good or evil.",
            "bn": "মাআরিফুল কুরআন আয়াতটি পড়ে মুনাফিকদের দৃষ্টিভঙ্গির বিপরীতে রেখে। নবী ﷺ-কে বলা হচ্ছে, যারা বস্তুগত উপায়-উপকরণের পূজা করে, তাদের জানিয়ে দিন যে তারা বড় ধোঁকায় আছে। এসব উপকরণ পর্দা ছাড়া কিছু নয়। এদের ভেতরে যে শক্তি কাজ করে, তা আল্লাহ ছাড়া আর কারও নয়। আমাদের যা কিছু ঘটে, তা ঠিক তা-ই, যা আল্লাহ আমাদের জন্য লিখেছেন। তাই মাআরিফের উপসংহার, উপকরণকে কার্যকর মাধ্যম ও নিদর্শন হিসেবে দেখতে হবে। ভালো বা মন্দের আসল দাতা হিসেবে কখনো নয়।"
          },
          {
            "en": "Maududi, in Tafhim al-Qur'an on 9:50 and 9:51, draws the line between a man of the world and a man of God. The first exults when his ends are met, is crushed when they fail, and leans entirely on his resources. The second is neither exultant at success nor broken by failure, believing both are from Allah and a trial, and measures himself by whether he did his duty. He paraphrases the reply: we believe both the good and the bad are from Allah, and we depend on Him while you depend on material resources.",
            "bn": "মওদূদী তাফহীমুল কুরআনে ৯:৫০ ও ৯:৫১-এর আলোচনায় দুনিয়াদার মানুষ আর আল্লাহর বান্দার মধ্যে সীমারেখা টানেন। প্রথমজন লক্ষ্য পূরণ হলে উল্লাসে মাতে, ব্যর্থ হলে ভেঙে পড়ে, আর পুরোপুরি নিজের উপকরণের ওপর নির্ভর করে। দ্বিতীয়জন সাফল্যে উল্লসিত হন না, ব্যর্থতায় হতাশও হন না। কারণ তিনি বিশ্বাস করেন, দুটোই আল্লাহর পক্ষ থেকে এবং দুটোই পরীক্ষা। নিজের বিচার তিনি করেন দায়িত্ব পালন করেছেন কি না, তা দিয়ে। জবাবটি তিনি নিজের ভাষায় এভাবে বলেন: আমরা বিশ্বাস করি ভালো-মন্দ দুটোই আল্লাহর পক্ষ থেকে। আমরা ভরসা করি তাঁর ওপর, আর তোমরা ভরসা করো বস্তুগত উপকরণের ওপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Master, Helper, Refuge",
          "bn": "মনিব, সাহায্যকারী, আশ্রয়"
        },
        "p": [
          {
            "en": "Huwa mawlana, He is our Mawla, draws a cluster of glosses. Ibn Kathir: our master and our refuge, sayyiduna wa malja'una. At-Tabari: our helper against His enemies. The Muyassar says nearly the same with one pronoun changed: our helper against our enemies. Al-Baghawi: our helper and our guardian. Ma'arif al-Qur'an gives three English words, Master, Guardian and Helper. The Jalalayn joins two senses: our Helper, and the One in charge of our affairs.",
            "bn": "হুয়া মাওলানা, তিনিই আমাদের মাওলা। এ কথার ব্যাখ্যা এসেছে কয়েক রকম। ইবন কাসীর বলেন, আমাদের মনিব ও আমাদের আশ্রয়, সাইয়্যিদুনা ওয়া মালজাউনা। তাবারী বলেন, তাঁর শত্রুদের বিরুদ্ধে আমাদের সাহায্যকারী। মুয়াসসার প্রায় একই কথা বলে, শুধু একটি সর্বনাম বদলে: আমাদের শত্রুদের বিরুদ্ধে আমাদের সাহায্যকারী। বাগাভী বলেন, আমাদের সাহায্যকারী ও রক্ষাকারী। মাআরিফুল কুরআন তিনটি শব্দ ব্যবহার করে: মনিব, অভিভাবক আর সাহায্যকারী। জালালাইন দুই অর্থ একসঙ্গে রাখে: আমাদের সাহায্যকারী এবং আমাদের সব বিষয়ের দায়িত্বশীল।"
          },
          {
            "en": "Two glosses go further. Al-Baghawi reports al-Kalbi: He is more entitled to us than we are to ourselves, in death and in life. The Tanwir al-Miqbas has: He has the better right to protect us. As-Sa'di glosses Mawla as mutawalli umurina: He takes charge of our affairs, religious and worldly, and it is from this that he draws the duty of contentment noted above. The clause stands in the verse between what is written and the command to rely, and his gloss reads it as the link between the two.",
            "bn": "দুটি ব্যাখ্যা আরও এগিয়ে যায়। বাগাভী কালবীর কথা আনেন: মৃত্যু ও জীবন, দুই অবস্থাতেই আমাদের ওপর আমাদের নিজেদের চেয়ে তাঁর অধিকার বেশি। তানভীরুল মিকবাসে আছে: আমাদের রক্ষা করার অধিকার তাঁরই বেশি। সা'দী মাওলাকে বলেন সেই সত্তা, যিনি আমাদের দ্বীনি ও দুনিয়াবি সব বিষয়ের দায়িত্ব নেন। ওপরে যে সন্তুষ্টির কর্তব্যের কথা এসেছে, তা তিনি এখান থেকেই বের করেন। আয়াতে এ অংশটি বসেছে লেখা আর ভরসার আদেশের মাঝখানে। সা'দীর ব্যাখ্যা একে পড়ে দুটির সংযোগ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Relying on No One Else",
          "bn": "আর কারও ওপর নয়"
        },
        "p": [
          {
            "en": "At-Tabari glosses the last clause with a condition and a promise. Let the believers rely upon Allah, for if they rely on Him, and do not hope for help from anyone but Him, and fear nothing but Him, He will suffice them in their affairs and help them against whoever wronged them and plotted against them. The reliance he describes has three parts, trust placed in Him, hope withheld from others and fear withheld from others, and the sufficiency follows from all three.",
            "bn": "শেষ অংশের ব্যাখ্যায় তাবারী একটি শর্ত আর একটি প্রতিশ্রুতি রাখেন। মুমিনরা আল্লাহর ওপর ভরসা করুক। কারণ তারা যদি তাঁর ওপর ভরসা করে, তিনি ছাড়া আর কারও কাছে সাহায্যের আশা না রাখে, আর তিনি ছাড়া কাউকে ভয় না করে, তবে তিনি তাদের সব কাজে যথেষ্ট হবেন। যারা তাদের ওপর জুলুম করেছে আর তাদের বিরুদ্ধে চক্রান্ত করেছে, তাদের বিরুদ্ধে তিনি তাদের সাহায্য করবেন। তাঁর বর্ণনায় ভরসার তিনটি অংশ: তাঁর ওপর আস্থা রাখা, অন্যের কাছে আশা না রাখা, অন্যকে ভয় না করা। আর যথেষ্ট হওয়ার প্রতিশ্রুতি আসে এই তিনটির পরেই।"
          },
          {
            "en": "As-Sa'di and the Muyassar both insert wahdahu, alone, after the name. As-Sa'di spells the reliance out: depending on Him to bring about their good and turn harm away, and trusting Him to obtain what they seek. Whoever relies on Him is never disappointed, he says, and whoever relies on another is forsaken and does not reach what he hoped. Ibn Kathir turns the command into the speakers' own words, and we rely on Him, and closes with He is sufficient for us, and what an excellent guardian, close to the words of 3:173.",
            "bn": "সা'দী আর মুয়াসসার দুজনেই আল্লাহর নামের পরে যোগ করেন ওয়াহদাহু, একমাত্র তাঁরই ওপর। সা'দী ভরসাকে খুলে বলেন: নিজেদের কল্যাণ আনা আর ক্ষতি ঠেকানোর জন্য তাঁর ওপর নির্ভর করা, এবং কাঙ্ক্ষিত জিনিস পাওয়ার ব্যাপারে তাঁর ওপর আস্থা রাখা। তিনি বলেন, যে তাঁর ওপর ভরসা করে, সে কখনো ব্যর্থ হয় না। আর যে অন্যের ওপর ভরসা করে, সে অসহায় হয়ে পড়ে, আশা পূরণ হয় না। ইবন কাসীর আদেশটিকে বক্তাদের নিজেদের কথায় রূপ দেন: আর আমরা তাঁরই ওপর ভরসা করি। শেষ করেন এই বলে: তিনিই আমাদের জন্য যথেষ্ট, আর তিনি কত উত্তম কার্যনির্বাহক। কথাটি ৩:১৭৩-এর ভাষার খুব কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Trust That Ties the Camel",
          "bn": "ভরসা, উট বেঁধে রেখে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an gives this verse a heading of its own: belief in destiny includes the management of affairs, and calling inaction or mismanagement trust is wrong. The outcome of believing in taqdir and tawakkul, it says, should never be that one sits at home doing nothing and says what will be will be. One should put full energy and courage into arranging whatever lawful means lie within one's control, and only then resign the matter to destiny and trust, with one's sight kept on Allah alone.",
            "bn": "মাআরিফুল কুরআন এ আয়াতের জন্য আলাদা একটি শিরোনাম রাখে: তাকদীরে বিশ্বাসের মধ্যে কাজের ব্যবস্থাপনাও আছে, আর নিষ্ক্রিয়তা বা অব্যবস্থাপনাকে তাওয়াক্কুল নাম দেওয়া ভুল। এর বক্তব্য, তাকদীর ও তাওয়াক্কুলে বিশ্বাসের ফল কখনো এমন হবে না যে মানুষ ঘরে বসে থাকবে, কিছুই করবে না, আর বলবে যা হওয়ার তা-ই হবে। নিজের সাধ্যের ভেতরে যত বৈধ উপকরণ জোগাড় করা যায়, তাতে পূর্ণ শক্তি ও সাহস লাগাতে হবে। তারপরই বিষয়টি তাকদীর ও ভরসার হাতে ছেড়ে দিতে হবে, আর দৃষ্টি রাখতে হবে শুধু আল্লাহর দিকে।"
          },
          {
            "en": "It names two errors on either side: people who recognise nothing beyond material means and make them their deity, and people who turn destiny and trust into a pretext for sloth. The Prophet ﷺ, it says, made full preparation for jihad, and this verse then ended that cycle of excess and deficiency. It quotes a Persian saying, not a hadith: with trust, do tie the camel's knees. Means within reach are blessings from Allah, and leaving them unused is ingratitude, but they must not be given a status they do not have.",
            "bn": "মাআরিফ দুই দিকের দুটি ভুলের কথা বলে। একদল বস্তুগত উপকরণের বাইরে কিছুই মানে না, উপকরণকেই উপাস্য বানিয়ে নেয়। আরেক দল তাকদীর আর ভরসাকে অলসতার অজুহাত বানায়। এর বক্তব্য, নবী ﷺ জিহাদের পূর্ণ প্রস্তুতি নিয়েছিলেন, তারপর এ আয়াত বাড়াবাড়ি আর কমতির সেই চক্রের অবসান ঘটায়। এখানে একটি ফারসি প্রবাদ উদ্ধৃত হয়েছে, এটি হাদীস নয়: ভরসা রাখো, তবে উটের হাঁটু বেঁধে নাও। হাতের কাছের উপকরণ আল্লাহর নিয়ামত। এগুলো কাজে না লাগানো অকৃতজ্ঞতা। তবে উপকরণকে এমন মর্যাদা দেওয়া যাবে না, যা তার নেই।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so none is quoted here. Reliance has its own deep treatment at 3:160, and the prior writing of affliction and its effect on the heart are read at 57:22 and 57:23, and at 64:11. The next verse turns the reply outward: do you await for us anything but one of the two best things (9:52), in the dual of husna, the very word al-Qurtubi's second reading used for victory and martyrdom.",
            "bn": "এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। তাওয়াক্কুলের বিস্তারিত আলোচনা আছে ৩:১৬০-এ। বিপদ আগেই লিখে রাখা আর অন্তরে তার প্রভাবের কথা পড়ুন ৫৭:২২ ও ৫৭:২৩ এবং ৬৪:১১ আয়াতে। পরের আয়াত জবাবটিকে মুনাফিকদের দিকে ঘুরিয়ে দেয়: তোমরা কি আমাদের জন্য দুই কল্যাণের একটি ছাড়া আর কিছুর অপেক্ষা করছ (৯:৫২)? এখানে আছে হুসনা শব্দের দ্বিবচন। কুরতুবীর দ্বিতীয় পাঠ জয় আর শাহাদাতকে ঠিক এই শব্দেই ডেকেছিল।"
          }
        ]
      }
    ]
  },
  "9:52": {
    "sections": [
      {
        "h": {
          "en": "A Question Sent Back to Them",
          "bn": "প্রশ্নটা ফিরল তাদেরই কাছে"
        },
        "p": [
          {
            "en": "Qul hal tarabbasuna bina illa ihda al-husnayayn: say, are you waiting for anything to befall us but one of the two best things? This is the second reply in a row that the Prophet ﷺ is told to give. Two verses earlier, 9:50 portrays people who are pained when good reaches him and who turn away glad when a setback does, saying they had taken their precautions beforehand. 9:51 has already answered them with decree and trust. This verse answers the same people from another side: it looks at what they are actually waiting for.",
            "bn": "কুল হাল তারাব্বাসূনা বিনা ইল্লা ইহদাল হুসনায়াইন: বলো, তোমরা কি আমাদের ব্যাপারে দুটো সেরা জিনিসের একটি ছাড়া আর কিছুর অপেক্ষা করছ? পরপর দুটি জবাব নবী ﷺ-কে দিতে বলা হয়েছে, এটি তার দ্বিতীয়টি। দুই আয়াত আগে ৯:৫০ এমন লোকদের ছবি আঁকে, যারা তাঁর ভালো কিছু হলে কষ্ট পায়, আর বিপদ এলে খুশিমনে সরে পড়ে, বলে যে তারা আগেই সাবধান হয়ে গিয়েছিল। ৯:৫১ তাদের জবাব দিয়েছে তাকদীর আর তাওয়াক্কুলের কথা বলে। এ আয়াত একই লোকদের জবাব দেয় অন্য দিক থেকে। তারা আসলে কিসের অপেক্ষায় বসে আছে, আয়াত সেদিকে চোখ ফেরায়।"
          },
          {
            "en": "At-Tabari names the addressees: these hypocrites whose description and whose affair Allah had just set out for His Prophet ﷺ. As-Sa'di describes them as the hypocrites who wait for turns of fortune to go against the believers. Al-Qurtubi makes a point about the form of the sentence: the wording is a question, but the meaning is rebuke. Nobody is being asked for information. The question lays out what their waiting can possibly produce, and lets the listeners see that what they hoped for holds nothing they could enjoy.",
            "bn": "কাদের উদ্দেশে বলা, তাবারী তা জানিয়ে দেন: সেই মুনাফিকরা, যাদের স্বভাব আর কর্মকাণ্ড আল্লাহ এইমাত্র তাঁর নবী ﷺ-এর সামনে খুলে বলেছেন। সা'দী তাদের পরিচয় দেন এভাবে: যারা মুমিনদের উপর দুর্দিন নেমে আসার অপেক্ষায় থাকে। বাক্যের গড়ন নিয়ে কুরতুবী একটি কথা বলেন। শব্দে এটি প্রশ্ন, কিন্তু অর্থে ভর্ৎসনা। কেউ কোনো তথ্য জানতে চাইছে না। প্রশ্নটা কেবল সাজিয়ে দেখায়, তাদের অপেক্ষা থেকে কী কী ফল বেরোতে পারে। শ্রোতা নিজেই বুঝে নেয়, যা তারা আশা করছিল তাতে তাদের খুশি হওয়ার মতো কিছুই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Grain Held for a Price",
          "bn": "দাম চড়ার আশায় আটকে রাখা শস্য"
        },
        "p": [
          {
            "en": "Tarabbus is waiting, and al-Qurtubi defines it in one word: intizar. He then gives an everyday usage that shows the verb's colour: tarabbasa bil-ta'am, he held the grain back, waiting with it until a time of high prices. The waiting in this verb is not idle. It has an object and an expected payoff. Ibn Kathir, at-Tabari and the Muyassar all gloss the verb with the same plain word, tantazirun, you are waiting, and the verse uses it four times, twice for each side.",
            "bn": "তারাব্বুস মানে অপেক্ষা। কুরতুবী একটি শব্দেই এর ব্যাখ্যা দেন: ইনতিযার। তারপর রোজকার ব্যবহারের একটি উদাহরণ আনেন, যাতে ক্রিয়াটির রং বোঝা যায়: তারাব্বাসা বিত-তাআম, সে শস্য আটকে রাখল, দাম চড়ার সময়ের অপেক্ষায়। এ অপেক্ষা অলস বসে থাকা নয়। এর একটা লক্ষ্য আছে, একটা প্রত্যাশিত লাভ আছে। ইবন কাসীর, তাবারী আর মুয়াসসার তিনজনই ক্রিয়াটির অর্থ দেন একই সহজ শব্দে: তানতাযিরূন, তোমরা অপেক্ষা করছ। আয়াতে শব্দটি এসেছে চারটি জায়গায়, দুই পক্ষের জন্য দুবার করে।"
          },
          {
            "en": "Al-husnayayn is a dual. Al-Qurtubi explains that al-husna is the feminine of al-ahsan, the better or the best, so the pair are two best things; he adds that the word is only used with the definite article, so one does not say ra'aytu imra'atan husna. He also records a point of recitation: the Kufans merge the lam of hal into the ta of tarabbasuna. He explains why the same merging is not allowed in qul ta'alaw: qul is already a weakened form, he says, and two weakenings are not laid on one word.",
            "bn": "আল-হুসনায়াইন শব্দটি দ্বিবচন। কুরতুবী বুঝিয়ে বলেন, আল-হুসনা হলো আল-আহসানের স্ত্রীলিঙ্গ, যার মানে উত্তম বা সর্বোত্তম। কাজেই জোড়াটি মানে দুটি সর্বোত্তম জিনিস। তিনি আরও বলেন, শব্দটি নির্দিষ্টবাচক আলিফ-লাম ছাড়া ব্যবহার হয় না, তাই রাআইতু ইমরাআতান হুসনা বলা চলে না। তিলাওয়াতের একটি দিকও তিনি উল্লেখ করেন। কুফার কারীরা হাল-এর লামকে তারাব্বাসূনার তা-এর সঙ্গে মিলিয়ে পড়েন। কুল তাআলাও-তে একই রকম মেলানো কেন চলে না, তারও কারণ দেন: তাঁর ভাষায়, কুল নিজেই একটি দুর্বল রূপ, আর এক শব্দের উপর দুটি দুর্বলতা চাপানো হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Victory, or Killed in His Way",
          "bn": "বিজয়, নয়তো তাঁর পথে শহীদ"
        },
        "p": [
          {
            "en": "Which two goods are meant? Ibn Kathir answers: martyrdom, or victory over you, and he gives this as what Ibn Abbas, Mujahid, Qatada and others said. At-Tabari lists the reports one by one. In one report, Ibn Abbas says conquest or martyrdom, and on another occasion the same report has him say the killing, which is martyrdom, life and provision. Mujahid, by several routes: being killed in the way of Allah, and prevailing over His enemies. Qatada: conquest, or being killed in the way of Allah.",
            "bn": "দুটি কল্যাণ বলতে কী বোঝানো হয়েছে? ইবন কাসীর জবাব দেন: শাহাদাত, অথবা তোমাদের উপর বিজয়। তিনি জানান, ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও আরও কয়েকজন এ কথাই বলেছেন। তাবারী বর্ণনাগুলো একটি একটি করে সাজান। এক বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: বিজয় অথবা শাহাদাত। একই বর্ণনায় আরেকবার তিনি বলেন: নিহত হওয়া, আর তাতেই আছে শাহাদাত, জীবন আর রিযক। মুজাহিদ থেকে কয়েকটি সূত্রে আসে: আল্লাহর পথে নিহত হওয়া, আর তাঁর শত্রুদের উপর বিজয়ী হওয়া। কাতাদা বলেন: বিজয়, অথবা আল্লাহর পথে নিহত হওয়া।"
          },
          {
            "en": "A second report from Ibn Abbas, which at-Tabari also records, frames the pair as being killed, in which there is life and provision, or prevailing, after which Allah gives a great reward. It links the verse to 4:74: whoever fights in the way of Allah and is killed or prevails, We will give him a great reward. Al-Qurtubi words the pair differently, as booty and martyrdom, and cites Ibn Abbas, Mujahid and others for it. Al-Baghawi joins both wordings: victory and booty, or martyrdom and forgiveness.",
            "bn": "ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনাও তাবারী এনেছেন। সেখানে জোড়াটি এভাবে আসে: নিহত হওয়া, যাতে আছে জীবন ও রিযক, অথবা জয়ী হওয়া, যার পর আল্লাহ মহা প্রতিদান দেন। এ বর্ণনা আয়াতটিকে ৪:৭৪-এর সঙ্গে জুড়ে দেয়: যে আল্লাহর পথে লড়াই করে, তারপর নিহত হয় অথবা জয়ী হয়, আমি তাকে মহা প্রতিদান দেব। কুরতুবী জোড়াটি বলেন অন্য শব্দে: গনীমত আর শাহাদাত। এর পক্ষে তিনিও ইবন আব্বাস (রাঃ), মুজাহিদ ও অন্যদের নাম নেন। বাগাভী দুই রকম ভাষ্যকে একসঙ্গে আনেন: বিজয় ও গনীমত, অথবা শাহাদাত ও মাগফিরাত।"
          }
        ]
      },
      {
        "h": {
          "en": "Loved Either Way",
          "bn": "যেদিকেই যাক, প্রিয়"
        },
        "p": [
          {
            "en": "At-Tabari explains why each outcome deserves the name best. If the believers overcome the enemy, there is reward in it, and booty, and safety. If the enemy kills them, there is martyrdom in it, the winning of Paradise and rescue from the Fire. Then he adds the sentence the verse turns on: both of them are among what we love and do not dislike. The hypocrites were waiting for something they thought would hurt. In at-Tabari's reading, whatever came, the believers would not count it as harm.",
            "bn": "দুটি ফলাফলের প্রতিটিকে কেন সর্বোত্তম বলা হলো, তাবারী তা ব্যাখ্যা করেন। মুমিনরা শত্রুকে পরাস্ত করলে তাতে আছে সওয়াব, গনীমত আর নিরাপত্তা। শত্রু তাদের হত্যা করলে তাতে আছে শাহাদাত, জান্নাত লাভ আর জাহান্নাম থেকে মুক্তি। তারপর তিনি সেই বাক্যটি যোগ করেন, যার উপর গোটা আয়াত দাঁড়িয়ে: দুটোই আমাদের পছন্দের, কোনোটাই অপছন্দের নয়। মুনাফিকরা অপেক্ষা করছিল এমন কিছুর জন্য, যা তাদের ধারণায় মুমিনদের আঘাত করবে। তাবারীর পাঠে, যা-ই আসুক, মুমিনরা তাকে ক্ষতি বলে গুনত না।"
          },
          {
            "en": "As-Sa'di says the same with a sharper edge: you are waiting for nothing but something in which lies the utmost benefit for us. He describes victory over the enemy as bringing reward in this world and the next, and martyrdom as among the highest ranks of creation and the loftiest stations with Allah. The Muyassar keeps it to the bare pair: martyrdom, or victory over you. Read together, the commentators agree on the shape of the answer even where they word the two goods differently.",
            "bn": "সা'দী একই কথা বলেন আরও ধারালো ভাষায়: তোমরা আমাদের জন্য যার অপেক্ষা করছ, তাতে আমাদের চূড়ান্ত লাভ ছাড়া আর কিছু নেই। তাঁর বর্ণনায় শত্রুর উপর বিজয় আনে দুনিয়া ও আখিরাত দুই জায়গার প্রতিদান। আর শাহাদাত হলো সৃষ্টির সর্বোচ্চ মর্যাদাগুলোর একটি, আল্লাহর কাছে সবচেয়ে উঁচু স্থানগুলোর একটি। মুয়াসসার শুধু জোড়াটুকুই রাখে: শাহাদাত, অথবা তোমাদের উপর বিজয়। একসঙ্গে পড়লে দেখা যায়, দুটি কল্যাণের শব্দ আলাদা হলেও জবাবের কাঠামো নিয়ে তাফসীরকারেরা একমত।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the inward lesson. What the hypocrites take for suffering, and are glad about, is not suffering for a person of true faith but another form of success, because he becomes deserving of lasting reward even when his firm resolve fails of its aim. In its words, he succeeds even in failure and gains even in loss. That is a claim about faith and intention, not a promise that every plan will work. The reports at-Tabari gathers set the goods in the way of Allah.",
            "bn": "মাআরিফুল কুরআন এখান থেকে ভেতরের শিক্ষাটা বের করে আনে। মুনাফিকরা যাকে মুমিনের কষ্ট ভাবে আর তাতে খুশি হয়, খাঁটি ঈমানদারের জন্য তা কষ্টই নয়। সেটা বরং সাফল্যের আরেক রূপ। কারণ দৃঢ় সংকল্প লক্ষ্যে না পৌঁছালেও সে স্থায়ী প্রতিদানের যোগ্য হয়ে যায়। মাআরিফের ভাষায়, ব্যর্থতার মধ্যেও সে সফল, ক্ষতির মধ্যেও সে লাভবান। কথাটা ঈমান আর নিয়তের, প্রতিটি পরিকল্পনা সফল হওয়ার নিশ্চয়তা নয়। তাবারীর সংগৃহীত বর্ণনাগুলো কল্যাণ দুটিকে রাখে আল্লাহর পথের ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Guarantee Al-Baghawi Recalls",
          "bn": "বাগাভীর স্মরণ করা এক জিম্মাদারি"
        },
        "p": [
          {
            "en": "Al-Baghawi brings a hadith of Abu Hurayra under this verse. Muslim records it in his Sahih (1876), from Abu Hurayra, from the Prophet ﷺ, in this wording: Allah has taken it upon Himself, for one who strives in His way, whom nothing brings out of his house but striving in His way and belief in His word, that He will admit him to Paradise, or return him to the dwelling he set out from, with whatever reward or booty he gained. Its two outcomes line up with the verse's two goods.",
            "bn": "এ আয়াতের আলোচনায় বাগাভী আবু হুরায়রা (রাঃ)-এর একটি হাদীস আনেন। মুসলিম তাঁর সহীহ গ্রন্থে (১৮৭৬) হাদীসটি আবু হুরায়রা (রাঃ) থেকে, তিনি নবী ﷺ থেকে বর্ণনা করেছেন এই ভাষায়: যে আল্লাহর পথে জিহাদ করে, যাকে তাঁর পথে জিহাদ আর তাঁর বাণীর প্রতি বিশ্বাস ছাড়া আর কিছুই ঘর থেকে বের করেনি, আল্লাহ তার দায়িত্ব নিয়েছেন: তিনি তাকে জান্নাতে প্রবেশ করাবেন, অথবা যে ঘর থেকে সে বেরিয়েছিল সেখানে ফিরিয়ে আনবেন, যা সওয়াব বা গনীমত সে পেয়েছে তা সহ। হাদীসের দুটি পরিণতি আয়াতের দুটি কল্যাণের সঙ্গে মিলে যায়।"
          },
          {
            "en": "This hadith is not attached to the verse. It is a general narration about those who go out in Allah's way, and al-Baghawi places it here because its two outcomes match the verse's. None of the tafsirs consulted gives an occasion of revelation for 9:52, and none attaches a hadith to it directly. The narration's conditions matter as much as its promise: nothing brings the man out but striving in Allah's way and belief in His word. The guarantee is tied to that intention, and to nothing less.",
            "bn": "হাদীসটি এ আয়াতের সঙ্গে সরাসরি যুক্ত নয়। আল্লাহর পথে যারা বের হয়, তাদের সম্পর্কে এটি একটি সাধারণ বর্ণনা। এর দুটি পরিণতি আয়াতের সঙ্গে মেলে বলে বাগাভী এটিকে এখানে এনেছেন। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ৯:৫২-এর নাযিলের কোনো প্রেক্ষাপট দেয় না, কোনোটিই সরাসরি এ আয়াতের সঙ্গে কোনো হাদীস জোড়ে না। বর্ণনাটির শর্ত তার প্রতিশ্রুতির মতোই গুরুত্বপূর্ণ: তাকে ঘর থেকে বের করেছে কেবল আল্লাহর পথে জিহাদ আর তাঁর বাণীর প্রতি বিশ্বাস। জিম্মাদারিটা সেই নিয়তের সঙ্গেই বাঁধা, তার চেয়ে কমে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Him, or at Our Hands",
          "bn": "তাঁর কাছ থেকে, নয়তো আমাদের হাতে"
        },
        "p": [
          {
            "en": "The second half turns the waiting around: and we are waiting, for you, that Allah strike you with a punishment from Himself or at our hands. Al-Baghawi names the symmetry outright: the believers await for them one of the two evils. On the punishment from Him, the readings differ. At-Tabari and the Muyassar explain it as a swift punishment from Allah that destroys them. Al-Qurtubi and al-Baghawi liken it to what destroyed the nations who came before. Ibn Kathir calls it a qari'a from Him, a striking calamity.",
            "bn": "আয়াতের দ্বিতীয় অর্ধেক অপেক্ষাটাকে উল্টো দিকে ঘুরিয়ে দেয়: আর আমরা তোমাদের ব্যাপারে অপেক্ষা করছি, আল্লাহ তোমাদের শাস্তি দেবেন তাঁর নিজের পক্ষ থেকে, অথবা আমাদের হাত দিয়ে। বাগাভী এই প্রতিসাম্যটা সোজাসুজি বলে দেন: মুমিনরা তাদের জন্য দুটি মন্দের একটির অপেক্ষায় আছে। তাঁর পক্ষ থেকে আসা শাস্তির ব্যাখ্যায় মত ভিন্ন। তাবারী আর মুয়াসসার বলেন, এ হলো আল্লাহর পক্ষ থেকে দ্রুত আসা শাস্তি, যা তাদের ধ্বংস করে দেবে। কুরতুবী আর বাগাভী একে তুলনা করেন আগের জাতিগুলোর উপর নেমে আসা ধ্বংসের সঙ্গে। ইবন কাসীর একে বলেন তাঁর পক্ষ থেকে আসা কারিআ, অর্থাৎ আছড়ে পড়া বিপর্যয়।"
          },
          {
            "en": "Two readings take the phrase in other directions. At-Tabari records, through Ibn Jurayj, that Ibn Abbas said by a punishment from Him means by death. As-Sa'di stresses who acts: a punishment from Him, in which the believers have no part. Ma'arif al-Qur'an reads the pair against the Hereafter: whatever reaches them in this world, if they somehow escape it, there is no escape from the punishment of the next. The sources set these readings side by side, and this article keeps them that way.",
            "bn": "আরও দুটি ব্যাখ্যা শব্দগুলোকে অন্য দিকে নিয়ে যায়। তাবারী ইবন জুরাইজের সূত্রে বর্ণনা করেন, ইবন আব্বাস (রাঃ) বলেছেন: তাঁর পক্ষ থেকে শাস্তি মানে মৃত্যু। সা'দী জোর দেন কাজটা কার, তার উপর: শাস্তি আসবে তাঁর কাছ থেকে, তাতে মুমিনদের কোনো ভূমিকা থাকবে না। মাআরিফুল কুরআন জোড়াটি পড়ে আখিরাতের আলোয়। দুনিয়াতে তাদের উপর যা-ই আসুক, কোনোভাবে তা এড়িয়ে গেলেও পরকালের শাস্তি থেকে রেহাই নেই। সূত্রগুলো এই ব্যাখ্যাগুলো পাশাপাশি রেখেছে, এ লেখাও সেভাবেই রাখল।"
          },
          {
            "en": "At our hands is read with care. At-Tabari and the Muyassar gloss it as: we kill you. Ibn Kathir: by capture or by killing. Al-Qurtubi qualifies it: that is, permission is given to us to fight you. Al-Baghawi adds a condition: at the hands of the believers, if you bring into the open what is in your hearts. As-Sa'di frames it as Allah giving the believers power over them. Read together, al-Qurtubi's permission and al-Baghawi's condition leave the hands no will of their own.",
            "bn": "আমাদের হাতে কথাটি তাফসীরকারেরা সাবধানে পড়েন। তাবারী আর মুয়াসসারের ব্যাখ্যা: আমরা তোমাদের হত্যা করব। ইবন কাসীর বলেন: বন্দি করে, অথবা হত্যা করে। কুরতুবী একটা শর্ত জুড়ে দেন: অর্থাৎ তোমাদের সঙ্গে লড়াইয়ের অনুমতি আমাদের দেওয়া হবে। বাগাভীর শর্ত আরেকটি: মুমিনদের হাতে, যদি তোমরা মনের ভেতরের কথা প্রকাশ্যে নিয়ে আসো। সা'দী বলেন, আল্লাহ মুমিনদের তাদের উপর ক্ষমতা দেবেন। কুরতুবীর অনুমতি আর বাগাভীর শর্ত একসঙ্গে পড়লে বোঝা যায়, এ হাতের নিজের খেয়ালে চলার কোনো সুযোগ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Parties, Both Waiting",
          "bn": "দুই দল, দুই অপেক্ষা"
        },
        "p": [
          {
            "en": "Fa-tarabbasu inna ma'akum mutarabbisun: so wait; we are waiting with you. Al-Qurtubi calls it a threat and a warning, and explains it as: wait for the promises of Satan; we are waiting for the promises of Allah. Al-Baghawi gives the same contrast in the name of al-Hasan and spells out what Allah's promises are: making His religion prevail and uprooting whoever opposes it. As-Sa'di sets the two waits running in opposite directions: you wait, regarding us, for what is good, and we wait, regarding you, for what is bad.",
            "bn": "ফাতারাব্বাসূ ইন্না মাআকুম মুতারাব্বিসূন: তাহলে অপেক্ষা করো, আমরাও তোমাদের সঙ্গে অপেক্ষায় আছি। কুরতুবী একে বলেন হুমকি ও সতর্কবাণী। তাঁর ব্যাখ্যা: তোমরা শয়তানের ওয়াদার অপেক্ষা করো, আমরা অপেক্ষা করছি আল্লাহর ওয়াদার। বাগাভী একই তুলনা আনেন হাসানের নামে, আর আল্লাহর ওয়াদা কী, তা খুলে বলেন: তাঁর দীনকে বিজয়ী করা আর এর বিরোধীদের মূলোৎপাটন। সা'দীর ব্যাখ্যায় দুই অপেক্ষা চলে দুই উল্টো দিকে। আমাদের ব্যাপারে তোমরা অপেক্ষা করছ এমন কিছুর, যা আসলে ভালো। আর তোমাদের ব্যাপারে আমরা অপেক্ষা করছি এমন কিছুর, যা মন্দ।"
          },
          {
            "en": "At-Tabari's gloss is the quietest. Wait, then; we are waiting with you for what Allah will do with us, and for where the affair of each party, ours and yours, will end. Both sides wait under the same Lord, and in his reading the end belongs to Him. The believers are not told to bring the outcome about; they are told to wait. The word ma'akum, with you, sets the two waits side by side, and the verse closes without naming which of them will be answered first.",
            "bn": "তাবারীর ব্যাখ্যা সবচেয়ে শান্ত। তাহলে অপেক্ষা করো। আল্লাহ আমাদের নিয়ে কী করবেন, আর আমাদের ও তোমাদের প্রত্যেক দলের পরিণাম কোথায় গিয়ে দাঁড়াবে, আমরাও তোমাদের সঙ্গে তার অপেক্ষায় আছি। দুই পক্ষই অপেক্ষা করছে একই রবের অধীনে, আর তাবারীর পাঠে শেষ ফয়সালা তাঁরই হাতে। মুমিনদের বলা হয়নি ফলাফল নিজেরা ঘটিয়ে আনতে, বলা হয়েছে অপেক্ষা করতে। মাআকুম, তোমাদের সঙ্গে, শব্দটি দুই অপেক্ষাকে পাশাপাশি দাঁড় করায়। কোনটির জবাব আগে আসবে, আয়াত তা না বলেই শেষ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Reply, Not a Warrant",
          "bn": "একটি জবাব, কোনো ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse records one reply, given in the Prophet's ﷺ lifetime to a group the surrounding verses had just described. It describes what the text describes and licenses nothing against any living person or community. It gives no reader the right to name anyone a hypocrite, to wish for anyone's ruin, or to harm anyone in any way. Even within the readings above, the hands act only by permission given, as al-Qurtubi puts it, and only against hostility brought into the open, as al-Baghawi conditions it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি জবাবের বর্ণনা, যা নবী ﷺ-এর জীবদ্দশায় দেওয়া হয়েছিল এমন এক দলকে, যাদের কথা আশপাশের আয়াতগুলো এইমাত্র বলেছে। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ থেকে কোনো অনুমতি মেলে না। কাউকে মুনাফিক বলে দাগানোর, কারও সর্বনাশ কামনা করার বা কোনোভাবে কারও ক্ষতি করার অধিকার কোনো পাঠককে এ আয়াত দেয় না। উপরের ব্যাখ্যাগুলোর ভেতরেও হাত চলে কেবল দেওয়া অনুমতিতে, যেমন কুরতুবী বলেন, আর কেবল প্রকাশ্য শত্রুতার বেলায়, যেমন বাগাভী শর্ত দেন।"
          },
          {
            "en": "The verse names nobody, and no reader can see into another's heart. What the hypocrites are blamed for here is a posture: watching someone else's road, hoping for the stumble. That posture is not confined to one group in one century, and the place to look for it is one's own heart, not a neighbour's. The waiting the verse hands the believers, in at-Tabari's reading, is a wait on what Allah will do. It answered people who gloated; it trains no one to gloat.",
            "bn": "আয়াত কারও নাম নেয় না, আর অন্যের মনের ভেতরে কোনো পাঠক দেখতে পায় না। এখানে মুনাফিকদের যে দোষ ধরা হয়েছে, তা একটা মনোভাব: অন্যের পথের দিকে তাকিয়ে থাকা, কখন সে হোঁচট খায়। এ মনোভাব কোনো এক যুগের এক দলের মধ্যে আটকে নেই। একে খুঁজতে হবে নিজের মনে, প্রতিবেশীর মনে নয়। তাবারীর পাঠে মুমিনদের হাতে আয়াত যে অপেক্ষা তুলে দেয়, তা আল্লাহ কী করেন তার অপেক্ষা। এ জবাব দেওয়া হয়েছিল অন্যের বিপদে খুশি হওয়া লোকদের। কাউকে সে খুশি হওয়া শেখানোর জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Waiting With Nothing to Lose",
          "bn": "যে অপেক্ষায় হারানোর কিছু নেই"
        },
        "p": [
          {
            "en": "Few readers now stand where the first listeners stood, but the frame of the reply still travels. A believer who does a thing for Allah's sake has, in at-Tabari's words, two outcomes that are both loved and neither disliked. A plan that succeeds and a plan that falls through can both be carried to Allah, because the reward the commentators describe rests on the striving and the intention. The question for a reader is how much of what he dreads would still count as loss if it were done for Him.",
            "bn": "প্রথম শ্রোতারা যেখানে দাঁড়িয়ে ছিলেন, আজকের খুব কম পাঠকই সেখানে দাঁড়িয়ে। তবু জবাবের দেখার ভঙ্গিটা সময় পেরিয়ে আসে। তাবারীর ভাষায়, যে মুমিন আল্লাহর জন্য কোনো কাজ করে, তার সামনে দুটি পরিণতি, দুটোই প্রিয়, কোনোটাই অপছন্দের নয়। যে পরিকল্পনা সফল হয় আর যেটা ভেস্তে যায়, দুটোই আল্লাহর কাছে নিয়ে যাওয়া যায়। কারণ তাফসীরকারেরা যে প্রতিদানের কথা বলেন, তা দাঁড়িয়ে আছে চেষ্টা আর নিয়তের উপর। পাঠকের জন্য প্রশ্ন: যে জিনিসের ভয় পাচ্ছি, তা আল্লাহর জন্য করা হলে তার কতটুকু আর ক্ষতি বলে গণ্য হতো?"
          },
          {
            "en": "The verse also asks something from the other side. Its first listeners were people glad at someone else's setback and waiting for it to come. A reader may find a small version of that in himself: a colleague whose failure would feel pleasant, a relative whose plan one quietly hopes will fail. Ask Allah for a heart busy with its own two goods, so taken up with doing its part for Him that it has no time left to stand at the roadside and watch for anyone's fall.",
            "bn": "আয়াত অন্য দিক থেকেও কিছু জিজ্ঞেস করে। এর প্রথম শ্রোতারা ছিল এমন লোক, যারা অন্যের বিপদে খুশি হতো আর সেই বিপদের অপেক্ষায় বসে থাকত। পাঠক নিজের মধ্যেও এর ছোট একটা রূপ খুঁজে পেতে পারেন: কোনো সহকর্মী, যার ব্যর্থতা শুনলে মনে একটু আরাম লাগবে, কোনো আত্মীয়, যার পরিকল্পনা ভেস্তে যাক বলে মনে মনে চাওয়া হয়। আল্লাহর কাছে এমন একটা মন চান, যা নিজের দুই কল্যাণ নিয়েই ব্যস্ত। তাঁর জন্য নিজের ভাগের কাজে এতটাই মগ্ন, যে পথের ধারে দাঁড়িয়ে কারও পতন দেখার সময় তার নেই।"
          }
        ]
      }
    ]
  },
  "9:55": {
    "sections": [
      {
        "h": {
          "en": "After the Refused Charity",
          "bn": "ফিরিয়ে দেওয়া দানের পরে"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan and this verse comes after a refusal. 9:53 tells them to spend willingly or unwillingly, it will never be accepted from them; 9:54 gives the reasons, that they disbelieved in Allah and His Messenger ﷺ, that they come to prayer only lazily, and that they spend only unwillingly. Then our verse turns from their money to the Prophet's ﷺ eye, and 9:56 shows them swearing they are of you while they are not, a people afraid.",
            "bn": "সূরা তাওবা মাদানী, আর এ আয়াত আসে একটা প্রত্যাখ্যানের পরে। ৯:৫৩ আয়াত তাদের বলে: খুশিমনে খরচ করো বা অনিচ্ছায়, তোমাদের কাছ থেকে তা কখনো কবুল হবে না। ৯:৫৪ আয়াত এর কারণ বলে দেয়: তারা আল্লাহ ও তাঁর রাসূলকে ﷺ অস্বীকার করেছে, নামাজে আসে অলসভাবে, আর খরচ করে অনিচ্ছা নিয়ে। এরপর আমাদের আয়াত তাদের টাকার প্রসঙ্গ ছেড়ে নবীর ﷺ চোখের দিকে ফেরে। আর ৯:৫৬ আয়াত দেখায়, তারা কসম খেয়ে বলে তারা তোমাদেরই লোক, অথচ তারা তা নয়; আসলে তারা ভয়ে কাঁপা এক দল।"
          },
          {
            "en": "The instruction itself is about looking rather than about them. Let not their wealth or their children impress you: an imperative addressed to the observer. Ibn Kathir reads it alongside two verses that do the same work, 20:131, do not extend your eyes toward what We have given various groups for enjoyment, the splendour of worldly life by which We test them; and 23:55-56, do they think that what We extend to them of wealth and children is because We hasten good things for them, rather they do not perceive.",
            "bn": "নির্দেশটা আসলে তাদের নিয়ে নয়, তাকানো নিয়ে। তাদের ধন-সম্পদ আর সন্তান তোমার চোখ ধাঁধিয়ে না দিক: আদেশটা যিনি দেখছেন তাঁর উদ্দেশে। ইবনু কাসীর এটিকে পড়েন একই কাজ করা আরও দুটি আয়াতের পাশে রেখে। ২০:১৩১: আমি তাদের বিভিন্ন দলকে ভোগের জন্য দুনিয়ার জীবনের যে চাকচিক্য দিয়েছি, যা দিয়ে তাদের পরীক্ষা করি, সেদিকে তুমি চোখ তুলে তাকিয়ো না। আর ২৩:৫৫-৫৬: তারা কি ভাবে, আমি যে তাদের ধন-সম্পদ আর সন্তান দিয়ে বাড়িয়ে চলেছি, তা দিয়ে তাদের জন্য কল্যাণ ত্বরান্বিত করছি? না, তারা বোঝে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Readings of One Clause",
          "bn": "এক কথার তিন পাঠ"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying plainly that the exegetes differed about the interpretation, and the difference is about when the punishment happens. On the first reading the clause in the life of this world belongs earlier in the sentence and the punishment is in the hereafter: let not their wealth or their children impress you in the life of this world, for Allah only intends to punish them with it in the hereafter. Qatadah calls it one of the transpositions of speech, and Ibn Abbas (RA) is reported to the same effect.",
            "bn": "তাবারী শুরুতেই সোজাসুজি বলেন, এর ব্যাখ্যা নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে, আর মতভেদটা শাস্তি কখন হবে তা নিয়ে। প্রথম ব্যাখ্যায় 'দুনিয়ার জীবনে' কথাটা আসলে বাক্যের আগের অংশের, আর শাস্তি হবে আখিরাতে: দুনিয়ার জীবনে তাদের ধন-সম্পদ আর সন্তান তোমার চোখ ধাঁধিয়ে না দিক; আল্লাহ তো কেবল চান আখিরাতে এগুলো দিয়ে তাদের শাস্তি দিতে। কাতাদা একে বলেন কথার আগে-পিছে বসানোর একটি দৃষ্টান্ত, আর ইবনু আব্বাস (রাঃ) থেকেও এ অর্থে বর্ণনা আছে।"
          },
          {
            "en": "On the second reading the punishment is here, and it comes through the obligations. Al-Hasan is reported as glossing it: by the taking of the zakah and the expenditure in the path of Allah. Ibn Kathir gives the same meaning and attributes it to al-Hasan al-Basri. On that reading what looks like a tax to them is the punishment itself, because they part with what their hearts are attached to and get no reward for the parting.",
            "bn": "দ্বিতীয় পাঠে শাস্তি এই দুনিয়াতেই, আর তা আসে ফরজ দায়িত্বের পথ ধরে। হাসান থেকে বর্ণিত, তিনি এর ব্যাখ্যা করেছেন এভাবে: যাকাত আদায় আর আল্লাহর পথে খরচের মাধ্যমে। ইবনু কাসীরও একই অর্থ করেন, আর কথাটি হাসান বসরীর বলে উল্লেখ করেন। এ পাঠে তারা যেটাকে কর ভাবে, সেটাই আসলে শাস্তি। যে সম্পদে তাদের মন বাঁধা, তা হাতছাড়া করতে হয়, অথচ বিনিময়ে কোনো সওয়াব মেলে না।"
          },
          {
            "en": "The third reading is Ibn Zayd's, and at-Tabari records it in one line that changes the subject: by the calamities in it, which are punishment for them and, for the believers, reward. The same event, the same loss, sorted by whose it is. None of the three readings is dismissed by at-Tabari, and a reader who holds all three at once has the verse's range: a settlement that may fall due later, or already be running through what is owed, or already be arriving as trouble.",
            "bn": "তৃতীয় পাঠটি ইবনু যায়দের। তাবারী তা এক লাইনে লিখে রাখেন, আর সেই এক লাইনেই প্রসঙ্গ বদলে যায়: দুনিয়ার বিপদ-আপদ দিয়ে, যা তাদের জন্য শাস্তি আর মু'মিনদের জন্য প্রতিদান। একই ঘটনা, একই ক্ষতি; কার ভাগে পড়ল, তা দিয়েই ঠিক হয় সেটা কী। তাবারী তিনটি পাঠের কোনোটিই বাদ দেন না। যে পাঠক তিনটিকে একসঙ্গে মনে রাখেন, তিনি আয়াতের পুরো পরিসর দেখতে পান: এ এমন হিসাব, যা পরে চুকাতে হতে পারে, কিংবা এখনই চলছে ফরজ আদায়ের ভেতর দিয়ে, কিংবা এখনই আসছে বিপদের চেহারায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What It Cost to Get",
          "bn": "পেতে গিয়ে কী খরচ হলো"
        },
        "p": [
          {
            "en": "As-Sa'di supplies a fourth account of the punishment, and it is the one a modern reader will recognise fastest. What is meant by the punishment here, he writes, is what reaches them of hardship in acquiring it and the intense striving for that, and the heart's preoccupation with it, and the body's fatigue. Then he weighs it: if you set their pleasures in it against their hardships in it, there would be no comparison between them.",
            "bn": "শাস্তির চতুর্থ একটি ব্যাখ্যা দেন সা'দী, আর আজকের পাঠক এটিকেই সবচেয়ে তাড়াতাড়ি চিনবেন। তিনি লেখেন, এখানে শাস্তি মানে এসব জোগাড় করতে গিয়ে তাদের যে কষ্ট, তার পেছনে যে প্রাণপণ ছোটাছুটি, তা নিয়ে মনের যে দুশ্চিন্তা আর শরীরের যে ক্লান্তি। তারপর তিনি দুটোকে মেপে দেখান: এতে তাদের যত সুখ আর যত কষ্ট, পাশাপাশি রাখলে দুটোর কোনো তুলনাই চলে না।"
          },
          {
            "en": "His conclusion follows from the arithmetic rather than from the threat: since it distracted them from Allah and His remembrance, it became a bane upon them even in this world. And the greatest of its banes, he says, is that their hearts become attached to it and their will does not travel beyond it, so it becomes the end of what they seek and the limit of what they want, and no share for the hereafter is left in their hearts. The verse's last clause is then not a separate punishment but the destination of that attachment.",
            "bn": "তাঁর উপসংহার হুমকি থেকে আসে না, আসে ওই হিসাব থেকেই: এসব যেহেতু তাদের আল্লাহ আর তাঁর জিকির থেকে ভুলিয়ে রেখেছে, তাই দুনিয়াতেই এগুলো তাদের জন্য বিপদ হয়ে দাঁড়িয়েছে। তিনি বলেন, সবচেয়ে বড় বিপদ হলো, তাদের মন এতেই বাঁধা পড়ে যায়, আর তাদের ইচ্ছা এর বাইরে আর কোথাও যায় না। ফলে এটাই হয়ে ওঠে তাদের চাওয়ার শেষ আর আকাঙ্ক্ষার সীমা; আখিরাতের জন্য মনে আর কোনো জায়গাই থাকে না। তাহলে আয়াতের শেষ কথাটি আলাদা কোনো শাস্তি নয়; এভাবে বাঁধা পড়া মন শেষে যেখানে গিয়ে পৌঁছায়, এ সেই জায়গা।"
          }
        ]
      },
      {
        "h": {
          "en": "Souls That Depart Refusing",
          "bn": "অস্বীকার নিয়েই বেরিয়ে যাওয়া প্রাণ"
        },
        "p": [
          {
            "en": "The verb in the closing clause is tazhaq, used of a soul going out under pressure, and the state named with it is unbelief. As-Sa'di ends his entry on it with a question rather than a statement: what punishment is greater than this one, which entails lasting wretchedness and a clinging regret? The wealth and children of the opening are not mentioned again, which is the point. They have done their work by then and the verse has followed them to where they led.",
            "bn": "শেষ কথাটিতে যে ক্রিয়া এসেছে, তা তাযহাক; চাপের মুখে প্রাণ বেরিয়ে যাওয়া বোঝাতে এ শব্দ ব্যবহার হয়, আর এর সঙ্গে যে অবস্থার কথা আসে তা কুফর। সা'দী এ নিয়ে নিজের আলোচনা শেষ করেন কোনো ঘোষণা দিয়ে নয়, একটি প্রশ্ন দিয়ে: এর চেয়ে বড় শাস্তি আর কী হতে পারে, যার পরিণাম চিরস্থায়ী দুর্ভাগ্য আর পিছু না ছাড়া আফসোস? শুরুতে যে ধন-সম্পদ আর সন্তানের কথা ছিল, সেগুলোর কথা আর একবারও আসে না, আর আসল কথা ওটাই। ততক্ষণে ওরা নিজেদের কাজ সেরে ফেলেছে; আর আয়াত ওদের পিছু পিছু গিয়ে থেমেছে ঠিক সেখানে, যেখানে ওরা মানুষকে নিয়ে গেছে।"
          },
          {
            "en": "The whole sentence is repeated almost exactly at 9:85, thirty verses later, which is worth noticing for what it says about the surah's method rather than about the verse. A warning about admiring the comfortable is issued twice in one surah, in two different contexts, in nearly identical words. Whatever else it is, the repetition is a measure of how easily the mistake is made.",
            "bn": "গোটা বাক্যটি প্রায় হুবহু আবার এসেছে ৯:৮৫ আয়াতে, ত্রিশ আয়াত পরে। এটা খেয়াল করার মতো, তবে আয়াতটি সম্পর্কে যতটা না, তার চেয়ে বেশি সূরার ধরন সম্পর্কে। আরামে থাকা লোকদের দেখে মুগ্ধ হওয়ার ব্যাপারে আল্লাহ একই সূরায় দুবার সতর্ক করেছেন, দুই আলাদা প্রসঙ্গে, প্রায় একই শব্দে। আর কিছু না হোক, এ পুনরাবৃত্তি অন্তত বুঝিয়ে দেয়, ভুলটা কত সহজে হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses About Being Given",
          "bn": "দান পাওয়া নিয়ে আয়াত"
        },
        "p": [
          {
            "en": "3:178 states the principle underneath all of this: let not those who disbelieve think that Our extending their time is better for them; We extend it only that they may increase in sin. That is the same structure as our verse, a gift read as favour and functioning as something else. 23:55-56 puts it as a question about perception, and ends by saying they do not perceive it, which is the detail that should make a reader cautious about his own case.",
            "bn": "এ সবকিছুর পেছনের নীতিটি বলে দেয় ৩:১৭৮ আয়াত: কাফিররা যেন না ভাবে, আমি তাদের যে অবকাশ দিচ্ছি তা তাদের জন্য ভালো; আমি তো অবকাশ দিই কেবল এজন্য, যাতে তাদের গুনাহ আরও বাড়ে। আমাদের আয়াতের গড়নও ঠিক এরকম: দানকে মনে করা হচ্ছে অনুগ্রহ, অথচ সেটা কাজ করছে অন্য কিছু হয়ে। ২৩:৫৫-৫৬ আয়াত কথাটা তোলে বোঝার ভুল নিয়ে একটি প্রশ্ন হিসেবে, আর শেষ করে এ কথা বলে যে তারা টেরই পায় না। পাঠককে নিজের ব্যাপারে সাবধান করতে এ খুঁটিনাটিটুকুই যথেষ্ট হওয়া উচিত।"
          },
          {
            "en": "20:131 gives the instruction in its gentlest form, addressed to the Prophet ﷺ himself, and adds the comparison our verse leaves out: the provision of your Lord is better and more enduring. And 8:28 with 64:15 give the same two nouns, wealth and children, their settled status in this vocabulary, that they are a trial, with a great reward kept elsewhere.",
            "bn": "নির্দেশটির সবচেয়ে কোমল রূপ এসেছে ২০:১৩১ আয়াতে, যেখানে আল্লাহ স্বয়ং নবীকে ﷺ বলছেন। সেখানে আরেকটি তুলনাও আছে, যা আমাদের আয়াতে নেই: তোমার রবের দেওয়া রিযক উত্তম ও অধিক স্থায়ী। আর ৮:২৮ ও ৬৪:১৫ আয়াত সেই একই দুটি জিনিস, সম্পদ আর সন্তান, সম্পর্কে কুরআনের স্থির কথাটি জানিয়ে দেয়: এগুলো পরীক্ষা, আর মহা প্রতিদান রাখা আছে অন্য জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading Other People's Lives",
          "bn": "অন্যের জীবন বাইরে থেকে দেখা"
        },
        "p": [
          {
            "en": "The verse corrects the observer, which is the only person a reader can do anything about. It does not say the comfortable are hated or that comfort is a sign of anything; it forbids being impressed, and it gives a reason that has nothing to do with envy: the thing being admired is doing work its owner cannot see. Whether that work is the hardship of acquiring it, or the obligations it brings, or trouble that arrives as trouble, the mistake is the same mistake, reading a life from outside and calling it a verdict.",
            "bn": "আয়াত শুধরে দেয় যে দেখছে তাকে, আর পাঠক কেবল ওই একজনকে নিয়েই কিছু করতে পারেন। আয়াত বলে না যে আরামে থাকা লোকেরা ঘৃণার পাত্র, বা আরাম কোনো কিছুর আলামত। সে কেবল মুগ্ধ হতে নিষেধ করে, আর এমন একটা কারণ দেয় যার সঙ্গে হিংসার কোনো সম্পর্ক নেই: যে জিনিস দেখে মানুষ মুগ্ধ হয়, সেটা ভেতরে ভেতরে এমন কাজ করে চলেছে, যা তার মালিক দেখতে পায় না। সে কাজ জোগাড়ের কষ্ট হোক, সঙ্গে আসা দায়িত্ব হোক, বা সরাসরি বিপদ হয়ে আসুক, ভুলটা একই: বাইরে থেকে একটা জীবন দেখে সেটাকেই রায় বলে ধরে নেওয়া।"
          },
          {
            "en": "Turned inward it is sharper. As-Sa'di's arithmetic can be run on one's own year: set what a pursuit has given against what it has taken in sleep, temper, attention and time that was owed elsewhere. And his warning about the will that does not travel beyond the thing is testable too, because a person can ask what he would still want if this one matter were settled tomorrow, and notice how little comes to mind.",
            "bn": "নিজের দিকে ফেরালে কথাটা আরও ধারালো হয়। সা'দীর সেই হিসাব নিজের এক বছরের উপরেই কষে দেখা যায়। কোনো কিছুর পেছনে ছুটে যা পেয়েছেন, তার পাশে রাখুন যা হারিয়েছেন, অর্থাৎ ঘুম, মেজাজ, মনোযোগ আর এমন সময়, যা অন্য কোথাও দেওয়ার কথা ছিল। ইচ্ছা যে ওই জিনিসের বাইরে আর কোথাও যায় না, তাঁর এ সতর্কবাণীও যাচাই করা যায়। নিজেকে জিজ্ঞেস করুন: এ একটা বিষয় যদি কালই মিটে যায়, তারপর আর কী চাওয়ার থাকবে? খেয়াল করবেন, মনে আসে খুব অল্পই।"
          },
          {
            "en": "Ibn Zayd's reading has the most immediate use of the three, because it applies to a day rather than to a life. The same loss, he says, is punishment for one man and reward for another, which means the event itself settles nothing and the sorting happens in how it is received. That is worth remembering in both directions: a hard week is not evidence of anyone's standing, mine or my neighbour's, and the only part of it I can affect is which of the two things it turns into in my hands.",
            "bn": "তিনটির মধ্যে ইবনু যায়দের পাঠটিই সবচেয়ে সরাসরি কাজে লাগে, কারণ তা খাটে গোটা জীবনের উপর নয়, একটা দিনের উপর। তিনি বলেন, একই ক্ষতি একজনের জন্য শাস্তি, আরেকজনের জন্য প্রতিদান। অর্থাৎ ঘটনা নিজে কিছুই ঠিক করে না; ভাগটা হয় মানুষ সেটা কীভাবে গ্রহণ করে তা দিয়ে। কথাটা দুদিক থেকেই মনে রাখার মতো। কঠিন একটা সপ্তাহ কারও মর্যাদার প্রমাণ নয়, না আমার, না আমার প্রতিবেশীর। আর এর যে অংশে আমার হাত আছে, তা কেবল এটুকু: আমার হাতে পড়ে এটা ওই দুটোর কোনটা হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer About Your Eyes",
          "bn": "নিজের চোখ নিয়ে দোয়া"
        },
        "p": [
          {
            "en": "The verse gives no supplication, and the nearest thing the Quran puts beside it is the sentence 20:131 adds after the same instruction: the provision of your Lord is better and more enduring. Said as a reminder rather than a request, it is the exact counterweight to being impressed, because it does not deny that what the other man has is good; it says only that something else is better and lasts longer.",
            "bn": "আয়াতে কোনো দোয়া নেই। কুরআনে এর সবচেয়ে কাছের কথা হলো ২০:১৩১ আয়াতে একই নির্দেশের পর যোগ হওয়া বাক্যটি: তোমার রবের দেওয়া রিযক উত্তম ও অধিক স্থায়ী। চাওয়া হিসেবে নয়, নিজেকে মনে করিয়ে দেওয়ার জন্য বললে এটাই মুগ্ধ হওয়ার ঠিক পাল্টা ওজন। কারণ এ বাক্য অস্বীকার করে না যে অন্য লোকটির যা আছে তা ভালো; শুধু বলে, অন্য একটা জিনিস তার চেয়ে ভালো, আর বেশি দিন টেকে।"
          },
          {
            "en": "A sentence in this verse's own vocabulary can be added and claimed as no more than that: O Allah, do not let my eyes settle on what You have given somebody else, and do not let what You have given me become the thing I am punished by. It is assembled from the verse's opening imperative and as-Sa'di's gloss on its middle clause, and it is not a Sunnah du'a. The wording of 20:131 is the safer of the two to carry.",
            "bn": "এ আয়াতেরই শব্দ দিয়ে একটি বাক্য যোগ করা যায়, তবে এর বেশি কোনো দাবি ছাড়া: হে আল্লাহ, আপনি অন্য কাউকে যা দিয়েছেন, তার উপর আমার চোখ আটকে যেতে দেবেন না; আর আমাকে যা দিয়েছেন, তা যেন আমার শাস্তির কারণ হয়ে না দাঁড়ায়। বাক্যটি আয়াতের শুরুর হুকুম আর মাঝের কথাটির উপর সা'দীর ব্যাখ্যা মিলিয়ে বানানো; এটি সুন্নাহর দোয়া নয়। দুটোর মধ্যে ২০:১৩১ আয়াতের শব্দগুলো মুখে রাখাই বেশি নিরাপদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About What Impresses You",
          "bn": "যা আপনাকে মুগ্ধ করে, তা নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Whose life impresses me at the moment, and what exactly is it that impresses me about it? The verse corrects the admiration rather than the other person's situation, so what would change in a week if I stopped ranking people by their circumstances? And something I am chasing may already be charging me: what has this year's pursuit taken from my sleep, my temper and my attention?",
            "bn": "এ মুহূর্তে কার জীবন আমাকে মুগ্ধ করে, আর ঠিক কোন জিনিসটা দেখে মুগ্ধ হই? আয়াত শুধরে দেয় আমার মুগ্ধতাকে, অন্য লোকের অবস্থাকে নয়। তাহলে মানুষকে তার অবস্থা দেখে উঁচু-নিচু করা ছেড়ে দিলে এক সপ্তাহে কী বদলাত? আর যে জিনিসের পেছনে ছুটছি, সেটা হয়তো এখনই আমার কাছ থেকে দাম আদায় করছে: এ বছরের ছোটাছুটি আমার ঘুম, মেজাজ আর মনোযোগ থেকে কী কেড়ে নিয়েছে?"
          },
          {
            "en": "Two more. The end the verse names is a soul departing while still refusing, so what in my life is pleasant enough that I would rather not examine where it is taking me? And the people described cannot see this while they are holding it: who is close enough to me to say something like it about my own hands, and would I actually listen if they did?",
            "bn": "আরও দুটি। আয়াত যে পরিণতির কথা বলে, তা হলো অস্বীকারের অবস্থাতেই প্রাণ বেরিয়ে যাওয়া। তাহলে আমার জীবনে এমন কী আছে, যা এত আরামের যে সেটা আমাকে কোথায় নিয়ে যাচ্ছে, তা আমি খতিয়ে দেখতেই চাই না? আর আয়াত যাদের কথা বলছে, জিনিসটা হাতে থাকা অবস্থায় তারা এটা দেখতে পায় না: আমার হাতে যা আছে, তা নিয়ে এমন কথা বলার মতো কাছের মানুষ কে আছেন, আর তিনি বললে আমি কি সত্যিই কান দেব?"
          }
        ]
      }
    ]
  },
  "9:60": {
    "sections": [
      {
        "h": {
          "en": "An Answer to a Complaint",
          "bn": "এক অভিযোগের জবাব"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan and this verse answers a grievance recorded two verses earlier. 9:58 says that among them are some who criticise you concerning the charities: if they are given from them they approve, and if they are not given from them they are angry at once. 9:59 answers with what they should have said instead, that Allah is sufficient for us and He will give us of His bounty. Then our verse settles the matter by publishing the list, and 9:61 moves on to those who abuse the Prophet ﷺ.",
            "bn": "সূরা তাওবা মাদানী। এ আয়াত জবাব দিচ্ছে দুই আয়াত আগে উল্লেখ করা একটি অভিযোগের। ৯:৫৮ আয়াত বলে, তাদের মধ্যে কেউ কেউ সদকা বণ্টন নিয়ে তোমাকে দোষারোপ করে: তা থেকে তাদের দেওয়া হলে তারা খুশি, আর না দেওয়া হলে সঙ্গে সঙ্গে রেগে যায়। ৯:৫৯ আয়াত বলে দেয়, এর বদলে তাদের কী বলা উচিত ছিল: আল্লাহই আমাদের জন্য যথেষ্ট, তিনি নিজের অনুগ্রহ থেকে আমাদের দেবেন। তারপর আমাদের আয়াত পুরো তালিকাটি প্রকাশ করে দিয়ে বিষয়টির ফয়সালা করে দেয়, আর ৯:৬১ আয়াত চলে যায় তাদের প্রসঙ্গে, যারা নবীকে ﷺ কষ্ট দেয়।"
          },
          {
            "en": "Ibn Kathir states the logic of that sequence in a sentence: after Allah mentioned the protest the hypocrites made to the Prophet ﷺ about the distribution of the alms, He stated that it is He who divided them, explained their rulings and decided their division, and did not delegate this to anyone else. So the answer to a complaint about who decides is not an argument but a schedule, and the schedule comes with a stamp at the end of it, an obligation from Allah.",
            "bn": "এ ধারাবাহিকতার যুক্তিটা ইবনু কাসীর এক বাক্যেই বলে দেন: সদকা বণ্টন নিয়ে মুনাফিকরা নবীর ﷺ কাছে যে আপত্তি তুলেছিল, তা উল্লেখ করার পর আল্লাহ জানিয়ে দিলেন, এ বণ্টন তিনি নিজেই করেছেন, এর বিধান বলে দিয়েছেন, কে কতটা পাবে তার ফয়সালাও করেছেন; এ দায়িত্ব আর কারও হাতে ছেড়ে দেননি। অর্থাৎ কে ঠিক করবে, এ অভিযোগের জবাব কোনো তর্ক নয়, একটি তালিকা। আর তালিকার শেষে আছে একটি সিলমোহর: আল্লাহর পক্ষ থেকে নির্ধারিত ফরজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Eight Shares, and No More",
          "bn": "আটটি ভাগ, বেশি নয়"
        },
        "p": [
          {
            "en": "As-Sa'di begins by narrowing the word itself: the charities here mean the obligatory zakah, and his evidence is that voluntary charity is for anyone and nobody is singled out for it. Then the restriction: the alms are for these mentioned and no others, because He confined them to them, and they are eight kinds. The particle at the head of the verse does that work, and the closing clause seals it as an obligation He apportioned, following His knowledge and His wisdom.",
            "bn": "সা'দী শুরুতেই শব্দটির পরিধি ছোট করে আনেন: এখানে সদকা মানে ফরজ যাকাত। তাঁর দলিল হলো, নফল সদকা যে কাউকে দেওয়া যায়, তার জন্য কাউকে আলাদা করে নির্দিষ্ট করা হয় না। এরপর সীমা টেনে দেন: যাকাত কেবল এ উল্লেখিত লোকদের জন্য, অন্য কারও জন্য নয়, কারণ আল্লাহ একে এদের মধ্যেই সীমাবদ্ধ করেছেন; আর এরা আট শ্রেণি। আয়াতের শুরুর শব্দটিই এ সীমা টানার কাজ করে, আর শেষ কথাটি তাতে সিলমোহর মেরে দেয়: এ এমন ফরজ, যা তিনি নিজের ইলম আর হিকমত অনুযায়ী ভাগ করে দিয়েছেন।"
          },
          {
            "en": "The eight, in the order the verse gives them: the poor, the needy, those employed to collect it, those whose hearts are to be won, the freeing of necks, the debtors, the path of Allah, and the traveller cut off from home. Two are named for what they lack, one for work done, one for a diplomatic purpose, one for a legal status, one for a liability, one for a cause, one for a circumstance. Only the first two are what most readers picture when they hear the word.",
            "bn": "আয়াতে যে ক্রমে এসেছে, সেই ক্রমে আটটি হলো: ফকীর, মিসকীন, যাকাত আদায়ের কাজে নিযুক্ত কর্মী, যাদের অন্তর জয় করা দরকার, গর্দান মুক্ত করা, ঋণগ্রস্ত, আল্লাহর পথ, আর ঘর থেকে বিচ্ছিন্ন মুসাফির। এর দুটির নাম এসেছে তাদের অভাবের কারণে, একটির করা কাজের জন্য, একটির কূটনৈতিক উদ্দেশ্যে, একটির আইনি অবস্থার কারণে, একটির দায়ের কারণে, একটির কোনো লক্ষ্যের জন্য, আর একটির পরিস্থিতির কারণে। শব্দটা শুনলে বেশিরভাগ পাঠকের চোখে কেবল প্রথম দুটিই ভাসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Faqir, and Miskin",
          "bn": "ফকীর আর মিসকীন"
        },
        "p": [
          {
            "en": "At-Tabari reports that the exegetes differed over how the first two differ, and the reports he gathers turn on asking. Some said the faqir is the needy man who restrains himself from asking and the miskin is the needy man who asks. Al-Hasan drew it physically: the faqir is the one sitting in his house, the miskin the one who goes about. Ibn Abbas (RA) is reported saying the masakin are those who go around and the fuqara' are the poor of the Muslims, and Jabir ibn Zayd and az-Zuhri are carried to similar effect.",
            "bn": "তাবারী জানান, প্রথম দুটির পার্থক্য নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে, আর তিনি যেসব বর্ণনা এনেছেন তার মূল কথা চাওয়া না-চাওয়া। কেউ বলেছেন, ফকীর সেই অভাবী, যে কারও কাছে হাত পাতে না; আর মিসকীন সেই অভাবী, যে হাত পাতে। হাসান পার্থক্যটা দেখিয়েছেন চলাফেরা দিয়ে: ফকীর নিজের ঘরে বসে থাকে, মিসকীন ঘুরে বেড়ায়। ইবনু আব্বাস (রাঃ) থেকে বর্ণিত, মিসকীন তারা, যারা ঘুরে বেড়ায়, আর ফকীর হলো মুসলিমদের মধ্যকার গরিবরা। জাবির ইবনু যায়দ ও যুহরী থেকেও একই ধরনের কথা বর্ণিত আছে।"
          },
          {
            "en": "Ibn Kathir lists the same division and names Ibn Abbas (RA), Mujahid, al-Hasan al-Basri and Ibn Zayd for it, that the faqir is graceful and does not ask while the miskin follows after people begging, and he adds Qatadah's different cut, that the faqir is the ill person and the miskin the physically fit. As-Sa'di replaces the whole question with a measure: the faqir finds nothing, or finds part of his sufficiency short of half of it; the miskin finds half or more but not the whole of it, since if he found it he would be rich.",
            "bn": "ইবনু কাসীরও একই ভাগ উল্লেখ করেন এবং এর পক্ষে ইবনু আব্বাস (রাঃ), মুজাহিদ, হাসান বসরী ও ইবনু যায়দের নাম নেন: ফকীর আত্মসম্মান নিয়ে চলে, কারও কাছে চায় না; আর মিসকীন মানুষের পেছনে পেছনে ঘুরে চেয়ে বেড়ায়। সঙ্গে তিনি কাতাদার ভিন্ন একটি ভাগও যোগ করেন: ফকীর হলো অসুস্থ মানুষ, আর মিসকীন সুস্থ-সবল। সা'দী পুরো প্রশ্নটাই বদলে দেন একটা মাপকাঠি দিয়ে: ফকীর কিছুই পায় না, কিংবা প্রয়োজনের অর্ধেকেরও কম পায়; মিসকীন অর্ধেক বা তার বেশি পায়, কিন্তু পুরোটা পায় না, কারণ পুরোটা পেলে তো সে ধনীই হয়ে যেত।"
          },
          {
            "en": "As-Sa'di also explains why the poor come first, and the reason is a rule about lists: Allah began with them, and one begins only with the most important. Both are to be given, he says, what removes their poverty and their neediness. A hadith belongs here too, brought by Ibn Kathir among those for this category. Jami at-Tirmidhi 652 preserves from Abdullah ibn Amr (RA) that charity is not lawful for the rich nor for one who is physically fit, and at-Tirmidhi's grading of it is hasan.",
            "bn": "ফকীরদের কথা কেন আগে এসেছে, সা'দী তাও বুঝিয়ে দেন, আর কারণটা তালিকা সাজানোর একটা নিয়ম: আল্লাহ তাদের দিয়েই শুরু করেছেন, আর শুরু তো করা হয় সবচেয়ে জরুরিটা দিয়েই। তিনি বলেন, দুজনকেই এতটা দিতে হবে, যাতে তাদের অভাব আর দারিদ্র্য দূর হয়। এখানে একটি হাদিসও প্রাসঙ্গিক; ইবনু কাসীর এ শ্রেণির আলোচনায় যে হাদিসগুলো এনেছেন, এটি সেগুলোর একটি। জামি আত-তিরমিযীর ৬৫২ নম্বর হাদিসে আবদুল্লাহ ইবনু আমর (রাঃ) থেকে বর্ণিত: ধনীর জন্য সদকা হালাল নয়, সুস্থ-সবল মানুষের জন্যও নয়। তিরমিযী এ হাদিসকে হাসান বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wages, and Hearts",
          "bn": "মজুরি আর অন্তর"
        },
        "p": [
          {
            "en": "The third share is not charity at all. As-Sa'di defines the workers on the zakah as everyone who has work and occupation in it, a keeper of it, a collector from those who owe it, a herdsman, a carrier, a scribe or the like, and he is careful about what they receive: they are given for their labour, and it is a wage for their work in it. A man may therefore take from the zakah without being poor, because what he is being paid for is the administering of it.",
            "bn": "তৃতীয় ভাগটি আসলে দানই নয়। সা'দী যাকাতের কর্মীর সংজ্ঞা দেন এভাবে: যাকাতের কাজে যারই কোনো দায়িত্ব বা ব্যস্ততা আছে, সে-ই এর মধ্যে পড়ে; যেমন যাকাতের মালের রক্ষক, যাদের উপর যাকাত পাওনা তাদের থেকে আদায়কারী, রাখাল, বাহক, লেখক বা এ ধরনের কেউ। তারা কী পাবে, সে ব্যাপারে তিনি সতর্ক: তাদের দেওয়া হয় শ্রমের বিনিময়ে, আর তা এ কাজের মজুরি। তাই কেউ ফকীর না হয়েও যাকাত থেকে নিতে পারে, কারণ তাকে পারিশ্রমিক দেওয়া হচ্ছে যাকাত পরিচালনার কাজের জন্য।"
          },
          {
            "en": "The fourth is stranger to modern ears and as-Sa'di spells out its cases. Those whose hearts are to be won, he writes, is the chief obeyed among his people: one whose Islam is hoped for, or whose harm is feared, or whose faith is hoped to be strengthened by the gift, or through whom the Islam of his like is hoped for, or through whom the zakah may be collected from one who withholds it. He is given what achieves the winning over and the benefit. The share exists, that is, for a public purpose rather than for a private need.",
            "bn": "চতুর্থটি আজকের কানে আরও অচেনা শোনায়, তাই সা'দী এর ক্ষেত্রগুলো খুলে বলেন। তিনি লেখেন, যাদের অন্তর জয় করা দরকার, তারা হলো নিজের গোত্রে মান্যগণ্য নেতা: যার ইসলাম গ্রহণের আশা আছে, কিংবা যার ক্ষতির আশঙ্কা আছে, কিংবা এ দানে যার ঈমান মজবুত হবে বলে আশা করা যায়, কিংবা যার মাধ্যমে তার মতো অন্যরা ইসলাম গ্রহণ করবে বলে আশা করা যায়, কিংবা যার মাধ্যমে যাকাত দিতে অস্বীকারকারীর কাছ থেকে যাকাত আদায় করা যায়। তাকে ততটুকু দেওয়া হয়, যতটুকুতে মন জয় করা আর কল্যাণটা অর্জিত হয়। অর্থাৎ এ ভাগ ব্যক্তিগত অভাব মেটানোর জন্য নয়, সমাজের বৃহত্তর স্বার্থে।"
          }
        ]
      },
      {
        "h": {
          "en": "Necks, and Debts",
          "bn": "গর্দান আর ঋণ"
        },
        "p": [
          {
            "en": "The fifth share is the freeing of necks. As-Sa'di reads it first of the mukatabun, those who have contracted to buy themselves from their masters and are striving to obtain what frees their necks, so they are helped with it from the zakah. Then he widens it twice: the ransoming of a Muslim captive held by disbelievers enters into this, indeed with more right, and it is permissible to free slaves from it outright, since that too falls under the words in the freeing of necks.",
            "bn": "পঞ্চম ভাগ হলো গর্দান মুক্ত করা। সা'দী প্রথমে এটিকে মুকাতাবদের ব্যাপারে ধরেন। মুকাতাব তারা, যারা মালিকের সঙ্গে নিজেকে কিনে নেওয়ার চুক্তি করেছে আর মুক্তির অর্থ জোগাড়ের চেষ্টা করছে; যাকাত থেকে তাদের এ কাজে সাহায্য করা হয়। তারপর তিনি পরিধিটা দুবার বাড়ান। কাফিরদের হাতে বন্দী মুসলিমকে মুক্তিপণ দিয়ে ছাড়িয়ে আনাও এর মধ্যে পড়ে, বরং তার হক আরও বেশি। আর যাকাতের অর্থে সরাসরি দাস মুক্ত করাও জায়েজ, কারণ তাও গর্দান মুক্ত করা কথাটির আওতায় পড়ে।"
          },
          {
            "en": "The sixth he divides in two, and the first half is easy to miss. One kind of debtor is the man indebted for reconciling between people: when there is strife and discord between two groups and a man steps in between them with wealth he pays out to one side or to all of them, a share of the zakah is made his, so that he may be more energetic and firmer in his resolve — and, as-Sa'di says, he is given even if he is rich. The second kind borrowed for himself and then became unable to pay, and he is given what discharges his debt.",
            "bn": "ষষ্ঠটিকে তিনি দুই ভাগে ভাগ করেন, আর প্রথম ভাগটি সহজেই চোখ এড়িয়ে যায়। এক ধরনের ঋণগ্রস্ত হলো সেই ব্যক্তি, যে মানুষের মধ্যে মীমাংসা করতে গিয়ে ঋণী হয়েছে। দুই দলের মধ্যে ঝগড়া-বিবাদ বাধলে কেউ যদি মাঝখানে দাঁড়িয়ে নিজের সম্পদ থেকে এক পক্ষকে বা সব পক্ষকে কিছু দিয়ে মিটমাট করে, তবে যাকাতে তার একটা ভাগ রাখা হয়, যাতে সে আরও উৎসাহ পায় আর তার সংকল্প আরও দৃঢ় হয়। সা'দী বলেন, সে ধনী হলেও তাকে দেওয়া হবে। দ্বিতীয় ধরন হলো যে নিজের প্রয়োজনে ঋণ নিয়েছিল, পরে আর শোধ করতে পারছে না; তাকে ততটুকু দেওয়া হয়, যাতে তার ঋণ শোধ হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Path, and the Road",
          "bn": "পথ আর রাস্তা"
        },
        "p": [
          {
            "en": "The seventh, in as-Sa'di's reading, is the volunteer: the fighters in the path of Allah who have no register and no stipend, given from the zakah what helps them, the price of a weapon or a mount, or provision for himself and his dependants, so that he may devote himself to the striving and his heart be at rest. The last clause is the reason the share exists at all, since a man worrying about his family at home is not free for anything.",
            "bn": "সা'দীর পাঠে সপ্তম ভাগটি স্বেচ্ছাসেবীদের: আল্লাহর পথের সেই যোদ্ধারা, যাদের নাম কোনো তালিকায় নেই, যারা কোনো ভাতাও পায় না। যাকাত থেকে তাদের এমন কিছু দেওয়া হয়, যা তাদের কাজে লাগে: অস্ত্র বা বাহনের দাম, কিংবা নিজের আর পরিবারের খরচ, যাতে সে মন দিয়ে জিহাদে লেগে থাকতে পারে আর তার মন নিশ্চিন্ত থাকে। শেষ কথাটিই এ ভাগ থাকার আসল কারণ, কারণ ঘরে রেখে আসা পরিবারের চিন্তায় যে অস্থির, সে আর কোনো কাজে মন দিতে পারে না।"
          },
          {
            "en": "He then reports a wider application from the jurists and marks his own hesitation about one of them. Many of the jurists said that if a man able to earn devotes himself to seeking knowledge he is given from the zakah, because knowledge enters into striving in the path of Allah. They also said that a poor man may be given from it for his obligatory hajj, and as-Sa'di adds a bracketed reservation of his own about that second case. The eighth is the simplest: the stranger cut off in a land not his own, given what brings him to his town.",
            "bn": "এরপর তিনি ফকীহদের কাছ থেকে এর আরও বিস্তৃত প্রয়োগের কথা জানান, আর তার একটি নিয়ে নিজের দ্বিধাও লিখে রাখেন। অনেক ফকীহ বলেছেন, উপার্জনে সক্ষম কেউ যদি ইলম অর্জনে নিজেকে নিয়োজিত রাখে, তবে তাকে যাকাত থেকে দেওয়া যাবে, কারণ ইলমও আল্লাহর পথে জিহাদের অন্তর্ভুক্ত। তাঁরা আরও বলেছেন, ফরজ হজের জন্যও কোনো গরিবকে যাকাত থেকে দেওয়া যায়; দ্বিতীয় এ কথাটির ব্যাপারে সা'দী বন্ধনীর ভেতরে নিজের সংশয়ের কথা যোগ করেছেন। অষ্টমটি সবচেয়ে সহজ: নিজের দেশ ছেড়ে পরদেশে আটকে পড়া মুসাফির, যাকে এতটা দেওয়া হয়, যাতে সে নিজের শহরে ফিরে যেতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reasons Behind Eight",
          "bn": "আটটির পেছনে দুই কারণ"
        },
        "p": [
          {
            "en": "As-Sa'di closes with the structure under the list, and it is the most useful thing in his entry. Know, he writes, that these eight kinds come back to two matters: one is whoever is given for his own need and benefit, like the poor and the needy and their like; the other is whoever is given because of the need for him and the benefit Islam takes through him. Read that way the workers, the hearts to be won, the mediator and the fighter all belong to one column and the poor to the other.",
            "bn": "সা'দী শেষ করেন তালিকার ভেতরের কাঠামোটা দেখিয়ে, আর তাঁর পুরো আলোচনায় এটাই সবচেয়ে কাজের কথা। তিনি লেখেন, জেনে রাখুন, এ আট শ্রেণি মূলত দুই ভাগে ফিরে আসে। এক, যাকে দেওয়া হয় তার নিজের প্রয়োজন আর উপকারের জন্য, যেমন ফকীর, মিসকীন ও তাদের মতো লোকেরা। দুই, যাকে দেওয়া হয় কারণ তাকে প্রয়োজন, আর তার মাধ্যমে ইসলামের উপকার হয়। এভাবে দেখলে কর্মী, যাদের অন্তর জয় করা দরকার, মীমাংসাকারী আর যোদ্ধা সবাই পড়ে এক কলামে, আর ফকীররা অন্য কলামে।"
          },
          {
            "en": "Then his claim about what the system would do if it ran: Allah made this share obligatory in the wealth of the rich to close the particular and the general needs of Islam and the Muslims, and if the rich paid the zakah of their wealth in the lawful manner, no poor Muslim would remain, and there would be from the wealth what guards the frontiers and by which all the religious interests are achieved. It is stated as a consequence of the design rather than as a hope.",
            "bn": "তারপর তাঁর দাবি, এ ব্যবস্থা ঠিকমতো চালু থাকলে কী হতো: আল্লাহ ধনীদের সম্পদে এ ভাগ ফরজ করেছেন, যাতে ইসলাম ও মুসলিমদের বিশেষ আর সাধারণ সব প্রয়োজন মেটে। ধনীরা যদি শরীয়তসম্মত উপায়ে নিজেদের সম্পদের যাকাত দিত, তবে মুসলিমদের মধ্যে একজন ফকীরও থাকত না; আর সেই সম্পদ থেকেই সীমান্ত পাহারার ব্যবস্থা হতো, দীনের সব কল্যাণও অর্জিত হতো। কথাটা তিনি আশা হিসেবে বলছেন না, বলছেন এ ব্যবস্থার স্বাভাবিক ফল হিসেবে।"
          },
          {
            "en": "Beside the verse stand others that fill in its first column. 2:273 describes those to be given as poor restricted for the cause of Allah, unable to move about, whom an ignorant person would think self-sufficient because of their restraint. 51:19 puts a right in the wealth of the righteous for the petitioner and the deprived. 59:7 lists shares of a different kind of wealth so that it would not circulate only among the rich. And 2:177 places giving wealth, in spite of love for it, inside the definition of righteousness itself.",
            "bn": "আরও কিছু আয়াত এ আয়াতের পাশে দাঁড়িয়ে এর প্রথম কলামটি পূর্ণ করে। ২:২৭৩ আয়াত বলে, দিতে হবে সেই অভাবীদের, যারা আল্লাহর পথে আটকে আছে, চলাফেরা করতে পারে না; আত্মসংযমের কারণে না-জানা লোক তাদের সচ্ছল ভাবে। ৫১:১৯ আয়াত নেককারদের সম্পদে প্রার্থী ও বঞ্চিতের হক রেখেছে। ৫৯:৭ আয়াত অন্য এক ধরনের সম্পদের ভাগগুলো উল্লেখ করে, যাতে সম্পদ কেবল ধনীদের মধ্যেই ঘুরপাক না খায়। আর ২:১৭৭ আয়াত সম্পদের প্রতি ভালোবাসা থাকা সত্ত্বেও তা দান করাকে নেকির সংজ্ঞার ভেতরেই রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Over the Share",
          "bn": "ভাগ নিয়ে একটি দোয়া"
        },
        "p": [
          {
            "en": "The verse gives no supplication; it gives a schedule and a stamp. What the Quran puts next to it is 9:59, the sentence the complainers should have said and did not: sufficient for us is Allah, Allah will give us of His bounty, and so will His Messenger ﷺ, indeed we are desirous toward Allah. It is the prayer of someone who has just been left out of a distribution, which is exactly the situation this passage was addressing.",
            "bn": "আয়াতে কোনো দোয়া নেই; আছে একটি তালিকা আর একটি সিলমোহর। কুরআন এর পাশে রেখেছে ৯:৫৯ আয়াত, অর্থাৎ সেই কথা, যা অভিযোগকারীদের বলা উচিত ছিল, কিন্তু তারা বলেনি: আমাদের জন্য আল্লাহই যথেষ্ট, আল্লাহ নিজের অনুগ্রহ থেকে আমাদের দেবেন, তাঁর রাসূলও ﷺ দেবেন; আমরা তো আল্লাহরই দিকে আশা করে আছি। এ হলো এমন কারও দোয়া, যাকে সদ্য কোনো বণ্টন থেকে বাদ দেওয়া হয়েছে; আর এ আয়াতগুলো ঠিক সেই পরিস্থিতির কথাই বলছিল।"
          },
          {
            "en": "A sentence in this verse's own vocabulary can be added and claimed as no more than that: O Allah, put my wealth where You named and not where I would have chosen, and keep me from resenting a share You gave to somebody else. It is assembled from the verse's list and from 9:58's complaint, and it is not a Sunnah du'a. The wording of 9:59 is the safer of the two and was supplied for precisely this use.",
            "bn": "এ আয়াতেরই শব্দ দিয়ে একটি বাক্য যোগ করা যায়, তবে এর বেশি কোনো দাবি ছাড়া: হে আল্লাহ, আমার সম্পদ সেখানেই পৌঁছে দিন, যেখানকার কথা আপনি বলেছেন, আমি নিজে যেখানে বেছে নিতাম সেখানে নয়; আর অন্য কাউকে আপনি যে ভাগ দিয়েছেন, তা নিয়ে আমার মনে ক্ষোভ জন্মাতে দেবেন না। বাক্যটি আয়াতের তালিকা আর ৯:৫৮ আয়াতের অভিযোগ মিলিয়ে বানানো; এটি সুন্নাহর দোয়া নয়। দুটোর মধ্যে ৯:৫৯ আয়াতের শব্দগুলোই বেশি নিরাপদ, আর ঠিক এ কাজের জন্যই সেগুলো দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Eight Doors",
          "bn": "আট দরজা নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Eight doors are named and most of us know one. Which of the eight have I actually thought about since the last time I paid? One share is a wage for administering it and one is for a mediator's debt, so does my idea of charity have room for anything that is not simply feeding a hungry person? And the list is closed by the word it opens with: have I ever sent zakah somewhere because it felt worthy rather than because it was named?",
            "bn": "আটটি দরজার নাম এসেছে, অথচ আমরা বেশিরভাগই চিনি একটিকে। শেষবার যাকাত দেওয়ার পর থেকে এ আটটির কোনগুলো নিয়ে আমি সত্যিই ভেবেছি? একটি ভাগ যাকাত পরিচালনার মজুরি, আরেকটি মীমাংসাকারীর ঋণের জন্য; তাহলে দান নিয়ে আমার ধারণায় ক্ষুধার্তকে খাওয়ানো ছাড়া আর কিছুর জায়গা আছে কি? আর যে শব্দ দিয়ে তালিকা শুরু, সেটাই তালিকাকে বেঁধে দেয়: আমি কি কখনো কোথাও যাকাত পাঠিয়েছি এজন্য যে জায়গাটা যোগ্য মনে হয়েছে, আয়াতে তার নাম আছে বলে নয়?"
          },
          {
            "en": "Two more. The verse ends on His knowledge and His wisdom rather than on anyone's satisfaction, so what in the distribution of resources around me am I quietly certain I could arrange better? And the complaint that occasioned all of this came from men who wanted a share: when I object to how something has been divided, what am I actually objecting to?",
            "bn": "আরও দুটি। আয়াত শেষ হয় কারও সন্তুষ্টির কথায় নয়, আল্লাহর ইলম আর হিকমতের কথায়। তাহলে আমার আশপাশে সম্পদ বণ্টনের কোন ব্যাপারটা নিয়ে আমি মনে মনে নিশ্চিত যে আমি আরও ভালো সাজাতে পারতাম? আর এ সবকিছুর শুরু যে অভিযোগ থেকে, তা এসেছিল এমন লোকদের কাছ থেকে, যারা নিজেরা ভাগ চাইছিল: কোনো কিছুর ভাগাভাগি নিয়ে যখন আমি আপত্তি তুলি, তখন আসলে আমার আপত্তিটা কীসে?"
          }
        ]
      }
    ]
  },
  "9:61": {
    "sections": [
      {
        "h": {
          "en": "Another Group Among Them",
          "bn": "ওদের মধ্যে আরেক দল"
        },
        "p": [
          {
            "en": "Wa minhum, and among them. The same two words opened 9:58, where some of the hypocrites found fault with the Prophet ﷺ over the charities, and 9:60 then set out where the charities go. Now a second group is brought forward with the same phrase. At-Tabari reads it as a party of these hypocrites who harm the Messenger of Allah ﷺ and find fault with him. The Muyassar and Ibn Kathir name the means in one word: they harmed him bi-l-kalam, with speech.",
            "bn": "ওয়া মিনহুম, আর তাদের মধ্যে। ঠিক এই দুই শব্দেই ৯:৫৮ শুরু হয়েছিল। সেখানে মুনাফিকদের কেউ কেউ সদাকা বণ্টন নিয়ে নবী ﷺ-এর দোষ ধরত, আর ৯:৬০ এরপর ঠিক করে দেয় সদাকা কোথায় যাবে। এবার একই কথায় সামনে আসে আরেক দল। তাবারী বলেন, এরা ঐ মুনাফিকদেরই একটা অংশ, যারা আল্লাহর রসূল ﷺ-কে কষ্ট দিত আর তাঁর খুঁত ধরত। কষ্টটা কী দিয়ে, মুয়াসসার আর ইবন কাসীর এক শব্দে বলে দেন: বিল-কালাম, কথা দিয়ে।"
          },
          {
            "en": "As-Sa'di widens the picture: they harmed him with base words and with fault-finding aimed at him and at his religion. Then comes the phrase that gives the verse its subject, wa yaquluna huwa udhun, and they say: he is an ear. As-Sa'di explains why they were so careless about what they said. They told one another that if any of it reached him, they would come and apologise, and he would accept it, because he takes whatever he is told and cannot tell the truthful from the liar.",
            "bn": "সা'দী ছবিটা আরও বড় করেন। তারা নোংরা কথা বলে তাঁকে কষ্ট দিত, আর তাঁর ও তাঁর দ্বীনের খুঁত ধরত। এরপর আসে সেই বাক্য, যা আয়াতের মূল বিষয়: ওয়া ইয়াকূলূনা হুওয়া উযুন, আর তারা বলে, তিনি তো একটা কান। কথাবার্তায় তারা এত বেপরোয়া ছিল কেন, সা'দী তার কারণও বলেন। নিজেদের মধ্যে তারা বলাবলি করত, এর কিছু তাঁর কানে গেলে আমরা গিয়ে ওজর পেশ করব, তিনি মেনে নেবেন। কারণ তাঁকে যা বলা হয় তিনি সবই গ্রহণ করেন, সত্যবাদী আর মিথ্যাবাদীর তফাত ধরতে পারেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Huwa Udhun Meant",
          "bn": "'তিনি কান' কথাটির মানে"
        },
        "p": [
          {
            "en": "Udhun is the ordinary word for the ear, here used for a whole person. Al-Qurtubi cites al-Jawhari: a man is called udhun when he listens to what everyone says, and the word stays the same for one or many. Al-Baghawi says it is used of someone who hears all that is said to him and accepts it, and traces it to adhina ya'dhanu, to listen. Al-Qurtubi adds that the word was read both with the dhal voweled and with it silent, udhun and udhn.",
            "bn": "উযুন সাধারণ অর্থে কান, এখানে পুরো একজন মানুষকে বোঝাতে ব্যবহৃত। কুরতুবী জাওহারীর কথা আনেন: যে সবার সব কথা শোনে, তাকে বলা হয় রাজুলুন উযুন। শব্দটা একজন বা বহুজন, সবার বেলায় একই থাকে। বাগাভী বলেন, যাকে যা বলা হয় সবই শোনে আর মেনে নেয়, তার জন্য শব্দটা বলা হয়। মূল তিনি খুঁজে পান আযিনা ইয়া'যানু থেকে, যার মানে কান পেতে শোনা। কুরতুবী আরও জানান, শব্দটা দুইভাবে পড়া হয়েছে: যালে পেশ দিয়ে উযুন, আর যাল সাকিন করে উয্ন।"
          },
          {
            "en": "The early explanations agree on the sense. 'Ali ibn Abi Talha reports from Ibn Abbas (RA), in al-Qurtubi, that huwa udhun means a listener who accepts; at-Tabari's line through the same chain has 'he hears from everyone.' Qatada, in at-Tabari, gives their words as 'nothing is reported to him about us but he is an ear that hears what is said to him.' Mujahid supplies the plan behind the jibe: 'We say what we like, then swear to him, and he believes us.' Ibn Kathir says this meaning is reported from all three.",
            "bn": "প্রথম যুগের ব্যাখ্যাগুলো অর্থের ব্যাপারে একমত। কুরতুবীতে আলী ইবন আবী তালহা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, হুওয়া উযুন মানে এমন শ্রোতা যে মেনে নেয়। একই সূত্রে তাবারীর বর্ণনায় আছে: সে সবার কাছ থেকে শোনে। তাবারীতে কাতাদা তাদের কথাটা এভাবে দেন: আমাদের সম্পর্কে তাঁকে যা-ই বলা হোক, তিনি তো এক কান, যা বলা হয় তা-ই শোনেন। খোঁচার পেছনের ফন্দিটা খুলে দেন মুজাহিদ: আমরা যা খুশি বলব, তারপর তাঁর সামনে কসম খাব, আর তিনি আমাদের বিশ্বাস করবেন। ইবন কাসীর বলেন, এই অর্থ তিনজনের কাছ থেকেই বর্ণিত।"
          },
          {
            "en": "At-Tabari supports the root with a saying of the Prophet ﷺ, cited without a chain, on how Allah adhina, listens. His editor traces it to Sahih Muslim from Abu Hurayrah (RA). In Muslim's collection, 792, the English rendering reads: 'God has not listened to anything as He listens to a Prophet reciting the Qur'an in a sweet voice.' It is cited only for the meaning of the verb and is not about this verse. No tafsir read here attaches a sound hadith to 9:61 itself.",
            "bn": "শব্দমূলের পক্ষে তাবারী নবী ﷺ-এর একটা বাণী আনেন, সনদ ছাড়া, যেখানে আছে আল্লাহ কীভাবে আযিনা, অর্থাৎ কান পেতে শোনেন। তাঁর সম্পাদক দেখিয়েছেন, হাদীসটি সহীহ মুসলিমে আবু হুরায়রা (রাঃ) থেকে বর্ণিত। মুসলিমের ৭৯২ নম্বরের ইংরেজি অনুবাদে আছে: সুমধুর কণ্ঠে কুরআন পাঠরত নবীকে আল্লাহ যেভাবে শোনেন, আর কোনো কিছুকে তিনি সেভাবে শোনেননি। হাদীসটি এখানে শুধু ক্রিয়াপদের অর্থ বোঝাতে এসেছে, এই আয়াত নিয়ে নয়। এখানে পড়া কোনো তাফসীর ৯:৬১ আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Names, None Settled",
          "bn": "তিনটি নাম, মীমাংসা হয়নি কোনোটির"
        },
        "p": [
          {
            "en": "Who said it? At-Tabari says only that it is mentioned that the verse came down about Nabtal ibn al-Harith, then gives the report of Ibn Ishaq, whose own words are: the one who said that, as it reached me, was Nabtal ibn al-Harith, of Banu 'Amr ibn 'Awf. His saying, in that report, was: Muhammad is an ear; whoever tells him something, he believes it. 'As it reached me' is Ibn Ishaq's own signal that he gives no chain for it.",
            "bn": "কথাটা বলেছিল কে? তাবারী শুধু এটুকু বলেন যে, উল্লেখ আছে আয়াতটি নাবতাল ইবনুল হারিস সম্পর্কে নাযিল হয়েছে। এরপর তিনি আনেন ইবন ইসহাকের বর্ণনা। ইবন ইসহাকের নিজের ভাষায়: আমার কাছে যতটুকু পৌঁছেছে, যে ঐ কথা বলত সে নাবতাল ইবনুল হারিস, বনু আমর ইবন আওফের লোক। ঐ বর্ণনায় তার কথাটা ছিল: মুহাম্মাদ তো একটা কান, কেউ তাঁকে কিছু বললেই তিনি বিশ্বাস করেন। 'আমার কাছে যতটুকু পৌঁছেছে' কথাটা দিয়ে ইবন ইসহাক নিজেই জানিয়ে দেন যে এর কোনো সনদ তিনি দিচ্ছেন না।"
          },
          {
            "en": "Al-Qurtubi names someone else first, and gives no source: the verse came down about 'Attab ibn Qushayr, who said that Muhammad is an ear that accepts everything said to him. Then, under 'it is said,' he gives Nabtal, attributing that to Ibn Ishaq. Al-Baghawi, also without a chain, describes a group of hypocrites, one of whom warned the rest that word might reach him. Al-Julas ibn Suwayd answered that they would say what they liked, then go to him, deny it and swear, and be believed. He then adds Ibn Ishaq's report on Nabtal.",
            "bn": "কুরতুবী প্রথমে অন্য একজনের নাম আনেন, কোনো সূত্র ছাড়াই। তাঁর ভাষ্যে আয়াতটি নাযিল হয়েছে আত্তাব ইবন কুশাইর সম্পর্কে, যে বলেছিল, মুহাম্মাদ তো কান, তাঁকে যা বলা হয় সবই মেনে নেন। এরপর 'বলা হয়' বলে তিনি নাবতালের নাম দেন, ইবন ইসহাকের বরাতে। বাগাভীও সনদ ছাড়া মুনাফিকদের একটা দলের কথা বলেন। তাদের একজন বাকিদের সাবধান করেছিল, কথা তাঁর কানে পৌঁছে যেতে পারে। জুলাস ইবন সুওয়াইদ জবাব দিল: আমরা যা খুশি বলব, তারপর তাঁর কাছে গিয়ে অস্বীকার করব, কসম খাব, তিনি বিশ্বাস করবেন। এরপর বাগাভী নাবতাল সম্পর্কে ইবন ইসহাকের বর্ণনাও যোগ করেন।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi both add a description of Nabtal's appearance and a saying ascribed to the Prophet ﷺ about him, with no chain given; it is not repeated here. So the fetched texts give three names: one through Ibn Ishaq's 'as it reached me,' two with no source at all. The verse itself names no one. None of the three is established as the occasion, and this article treats none as settled.",
            "bn": "বাগাভী ও কুরতুবী দুজনেই নাবতালের চেহারার একটা বর্ণনা আর তার সম্পর্কে নবী ﷺ-এর নামে একটা কথা জুড়ে দেন, কোনো সনদ ছাড়া। সেটা এখানে আনা হলো না। তাহলে পাওয়া তাফসীরগুলোতে নাম তিনটি। একটা এসেছে ইবন ইসহাকের 'আমার কাছে যতটুকু পৌঁছেছে' পথে, বাকি দুটির কোনো সূত্রই নেই। আয়াত নিজে কারও নাম নেয় না। তিনজনের কারও ব্যাপারেই প্রমাণিত নয় যে নাযিলের উপলক্ষ সে-ই, আর এই লেখাও কোনোটিকে চূড়ান্ত ধরে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Udhunu Khayrin, or Udhunun Khayrun",
          "bn": "উযুনু খাইরিন, নাকি উযুনুন খাইরুন"
        },
        "p": [
          {
            "en": "Qul udhunu khayrin lakum: say, an ear of good for you. In this reading the two words are joined, ear belonging to good. At-Tabari calls it the reading of the generality of the readers of the cities, and glosses it: say to them, Muhammad, he is an ear of good, not an ear of evil. Al-Baghawi, who calls it the reading of the majority, explains it as one who listens to good and right for you, not to evil and corruption. Al-Qurtubi gives the same contrast: he hears good and does not hear evil.",
            "bn": "কুল উযুনু খাইরিল লাকুম: বলো, তোমাদের জন্য কল্যাণের কান। এই পাঠে দুই শব্দ জোড়া লাগানো, কান সম্পর্কিত কল্যাণের সঙ্গে। তাবারী একে বলেন নগরগুলোর অধিকাংশ কারীর পাঠ। তাঁর ব্যাখ্যা: হে মুহাম্মাদ, ওদের বলো, তিনি কল্যাণের কান, অকল্যাণের কান নন। বাগাভীও একে সংখ্যাগরিষ্ঠের পাঠ বলেন। তাঁর ব্যাখ্যায় মানে দাঁড়ায়: তিনি তোমাদের জন্য ভালো ও সঠিক কথা শোনেন, মন্দ আর ফাসাদের কথা নয়। কুরতুবীও একই তফাত টানেন: তিনি ভালোটা শোনেন, মন্দটা শোনেন না।"
          },
          {
            "en": "A second reading gives both words tanwin, udhunun khayrun lakum, so that khayr becomes the predicate: an ear is better for you. The three who report it name its readers differently. At-Tabari says it is mentioned from al-Hasan al-Basri. Al-Qurtubi names al-Hasan, and 'Asim in the transmission of Abu Bakr. Al-Baghawi names al-A'mash, and al-Burjumi from Abu Bakr. At-Tabari and al-Baghawi give it one sense: if he is as you describe, his hearing you and believing you is better for you than his calling you liars.",
            "bn": "আরেক পাঠে দুই শব্দেই তানবীন, উযুনুন খাইরুল লাকুম। তখন খাইর হয়ে যায় বিধেয়: কান হওয়াটাই তোমাদের জন্য ভালো। যে তিনজন এই পাঠের কথা জানান, পাঠকদের নাম তাঁরা ভিন্ন ভিন্ন দেন। তাবারী বলেন, এটা হাসান বসরী থেকে উল্লেখ আছে। কুরতুবী নাম দেন হাসানের, আর আবু বকরের বর্ণনায় আসিমের। বাগাভী নাম দেন আ'মাশের, আর আবু বকর থেকে বুরজুমীর। তাবারী ও বাগাভী এর অর্থ একইভাবে দেন। তিনি যদি তেমনই হন যেমন তোমরা বলছ, তবে তোমাদের কথা শুনে বিশ্বাস করাটাই তোমাদের জন্য ভালো, তোমাদের মিথ্যাবাদী বলার চেয়ে।"
          },
          {
            "en": "On that reading, at-Tabari adds, Allah then gives them the lie in what follows: he accepts only from the believers. Al-Baghawi reads the same turn, 'no, rather, he believes in Allah.' At-Tabari himself prefers the joined reading. A smaller split runs through wa rahmatun. Most read it in the nominative, and he is a mercy. Hamza, in al-Baghawi and al-Qurtubi, and some of the Kufans in at-Tabari, read wa rahmatin, an ear of good and of mercy. At-Tabari prefers the nominative, and an-Nahhas, in al-Qurtubi, says the grammarians of Arabic find the other far-fetched, the two nouns lying so far apart.",
            "bn": "তাবারী যোগ করেন, এই পাঠ ধরলে পরের কথাতেই আল্লাহ ওদের মিথ্যা ধরিয়ে দেন: তিনি শুধু মুমিনদের কথাই গ্রহণ করেন। বাগাভীও মোড়টা এভাবে পড়েন: না, বরং তিনি আল্লাহর উপর ঈমান রাখেন। তাবারী নিজে জোড়া পাঠটাই পছন্দ করেন। ওয়া রাহমাতুন শব্দেও ছোট একটা মতভেদ আছে। বেশিরভাগ পড়েন পেশ দিয়ে, অর্থাৎ তিনি রহমত। বাগাভী ও কুরতুবীর বর্ণনায় হামযা, আর তাবারীর বর্ণনায় কিছু কুফী কারী, পড়েন ওয়া রাহমাতিন: কল্যাণের কান, রহমতেরও কান। তাবারী পেশের পাঠ পছন্দ করেন। কুরতুবীতে নাহহাস বলেন, আরবি ব্যাকরণবিদদের চোখে দ্বিতীয় পাঠটা দূরবর্তী, কারণ দুই বিশেষ্যের মাঝে ফারাক অনেক।"
          }
        ]
      },
      {
        "h": {
          "en": "Bi for Allah, Li for Believers",
          "bn": "আল্লাহর বেলায় বি, মুমিনের বেলায় লি"
        },
        "p": [
          {
            "en": "Yu'minu bi-llahi wa yu'minu li-l-mu'minin: the same verb twice, with two different prepositions. At-Tabari glosses the first as he affirms Allah alone, without partner, and the second as he affirms the believers, not the disbelievers and not the hypocrites. He calls the clause Allah's giving the lie to those who said Muhammad is an ear: he is a listener to good, who believes in Allah and what came to him from Him.",
            "bn": "ইউ'মিনু বিল্লাহি ওয়া ইউ'মিনু লিল-মু'মিনীন: একই ক্রিয়া দুবার, দুই আলাদা অব্যয় নিয়ে। তাবারী প্রথমটার ব্যাখ্যা দেন, তিনি এক আল্লাহকে সত্য বলে মানেন, যাঁর কোনো শরীক নেই। দ্বিতীয়টার ব্যাখ্যা, তিনি মুমিনদের কথা সত্য বলে মানেন, কাফির বা মুনাফিকদের কথা নয়। তাবারীর মতে এই অংশে আল্লাহ তাদের মিথ্যা ধরিয়ে দিচ্ছেন, যারা বলেছিল মুহাম্মাদ তো কান। তিনি কল্যাণের শ্রোতা। আল্লাহর উপর আর আল্লাহর কাছ থেকে তাঁর কাছে যা এসেছে তার উপর তাঁর ঈমান।"
          },
          {
            "en": "With bi the verb is faith in Allah; with li it is crediting what a person reports. At-Tabari explains that the Arabs, as reported to him, say amantu lahu and amantuhu alike, meaning I believed him, and compares radifa lakum in 27:72 and li-rabbihim yarhabun in 7:154, where the lam changes nothing in the meaning. Al-Baghawi states the same usage. 'Ali ibn Abi Talha's line from Ibn Abbas (RA), in at-Tabari, says it in one breath: he believes in Allah, and he believes the believers.",
            "bn": "বি দিয়ে ক্রিয়াটার মানে আল্লাহর উপর ঈমান। লি দিয়ে মানে কারও দেওয়া খবর সত্য বলে মেনে নেওয়া। তাবারী বলেন, আরবদের সম্পর্কে তাঁকে যা জানানো হয়েছে, তারা আমানতু লাহু আর আমানতুহু দুটোই বলে, মানে আমি তাকে বিশ্বাস করলাম। তুলনা হিসেবে তিনি আনেন ২৭:৭২ আয়াতের রাদিফা লাকুম আর ৭:১৫৪ আয়াতের লিরাব্বিহিম ইয়ারহাবূন, যেখানে লাম অর্থে কিছু বদলায় না। বাগাভীও একই ব্যবহারের কথা বলেন। তাবারীতে আলী ইবন আবী তালহা সূত্রে ইবন আব্বাস (রাঃ) এক নিঃশ্বাসে বলে দেন: তিনি আল্লাহর উপর ঈমান রাখেন, আর মুমিনদের কথা সত্য বলে মানেন।"
          },
          {
            "en": "Al-Qurtubi sets out the grammarians' accounts of that lam. For the Kufans it is extra. Al-Mubarrad attaches it to an implied noun: his believing is for the believers, his crediting them and not the disbelievers. Or the verb is carried on its meaning: yu'minu here means yusaddiqu, to credit, so it takes lam as musaddiqan lima bayna yadayhi does. Ibn Kathir and as-Sa'di then draw the conclusion the hypocrites missed. He knows the truthful from the liar, and as-Sa'di adds, he often turns away from those whose lies he knows.",
            "bn": "ঐ লাম নিয়ে ব্যাকরণবিদদের ব্যাখ্যাগুলো কুরতুবী সাজিয়ে দেন। কুফীদের মতে লামটা অতিরিক্ত। মুবাররাদ একে জুড়ে দেন একটা উহ্য বিশেষ্যের সঙ্গে: তাঁর ঈমান মুমিনদের জন্য, অর্থাৎ তিনি মুমিনদের সত্য বলে মানেন, কাফিরদের নয়। আরেক ব্যাখ্যায় ক্রিয়াটা অর্থের দিকে বহন করা হয়েছে। এখানে ইউ'মিনু মানে ইউসাদ্দিকু, সত্য বলে মানা। তাই এর সঙ্গে লাম আসে, যেমন আসে মুসাদ্দিকাল লিমা বাইনা ইয়াদাইহি কথায়। মুনাফিকরা যা ধরতে পারেনি, ইবন কাসীর আর সা'দী সেই সিদ্ধান্ত টানেন: কে সত্যবাদী আর কে মিথ্যাবাদী, তিনি জানেন। সা'দী যোগ করেন, যাদের মিথ্যা তিনি জানতেন, তাদের থেকে প্রায়ই মুখ ফিরিয়ে নিতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Gentleness Read as Gullibility",
          "bn": "কোমলতাকে সরলতা ভাবা"
        },
        "p": [
          {
            "en": "As-Sa'di counts the wrong in their remark in layers. The worst was harming the Prophet ﷺ who came to guide them out of misery into guidance. Then came their not caring that they did it. Then their slight on his intelligence, as though he could not tell the truthful from the liar, when he was the most complete of creation in intellect and the most penetrating in judgement. That is why, he says, Allah answered: say, an ear of good for you, an ear that accepts whoever tells him good and truth.",
            "bn": "ওদের কথায় কত দিক দিয়ে অন্যায় ছিল, সা'দী তা স্তরে স্তরে গোনেন। সবচেয়ে বড়টা হলো সেই নবী ﷺ-কে কষ্ট দেওয়া, যিনি এসেছিলেন তাদের দুর্ভাগ্য থেকে বের করে হিদায়াতে পৌঁছে দিতে। এরপর আছে কষ্ট দিয়েও তাদের কোনো পরোয়া না থাকা। এরপর তাঁর বুদ্ধি নিয়ে খোঁটা, যেন সত্যবাদী আর মিথ্যাবাদীর তফাত তিনি বোঝেন না। অথচ সৃষ্টির মধ্যে বুদ্ধিতে তিনিই সবচেয়ে পূর্ণ, বিচারে সবচেয়ে তীক্ষ্ণ। সা'দী বলেন, এ কারণেই আল্লাহ জবাব দিলেন: বলো, তোমাদের জন্য কল্যাণের কান। যে তাঁকে ভালো ও সত্য কথা বলে, তিনি তার কথাই গ্রহণ করেন।"
          },
          {
            "en": "Why, then, did he let so many false excuses pass? As-Sa'di answers that his turning away from many of the hypocrites who apologised with lies came from the breadth of his character, his lack of concern with their affair, and his obedience to Allah's command in 9:95: they will swear by Allah to you when you return to them, so that you leave them be; so leave them be, they are filth. Ma'arif al-Qur'an says the same: he did not believe what they said, but out of gentleness avoided refuting them to their faces.",
            "bn": "তাহলে এত মিথ্যা ওজর তিনি চলে যেতে দিতেন কেন? সা'দীর জবাব: মিথ্যা অজুহাত নিয়ে আসা বহু মুনাফিক থেকে তাঁর মুখ ফিরিয়ে নেওয়ার পেছনে ছিল তিনটি কারণ। তাঁর চরিত্রের উদারতা, ওদের ব্যাপারে তাঁর মাথা না ঘামানো, আর ৯:৯৫ আয়াতে আল্লাহর হুকুম মানা: তোমরা ফিরে গেলে তারা তোমাদের সামনে আল্লাহর কসম খাবে, যাতে তোমরা তাদের এড়িয়ে যাও। তাই তাদের এড়িয়ে চলো, তারা অপবিত্র। মাআরিফুল কুরআনও একই কথা বলে। তারা যা বলত তিনি বিশ্বাস করতেন না, তবে স্বভাবের কোমলতায় মুখের উপর তাদের খণ্ডন করতেন না।"
          },
          {
            "en": "Then wa rahmatun li-lladhina amanu minkum: and a mercy to those of you who believe. At-Tabari says Allah made him a mercy for whoever followed him and accepted what he brought from his Lord, because through him Allah rescued them from misguidance. Al-Baghawi says he was the cause of the believers' faith. As-Sa'di adds that they are guided by him and imitate his character, while those who did not believe would not accept this mercy and turned it away, and so lost their world and their hereafter.",
            "bn": "এরপর ওয়া রাহমাতুল লিল্লাযীনা আমানূ মিনকুম: আর তোমাদের মধ্যে যারা ঈমান এনেছে, তাদের জন্য রহমত। তাবারী বলেন, যে তাঁর অনুসরণ করেছে আর রবের কাছ থেকে তিনি যা এনেছেন তা মেনে নিয়েছে, আল্লাহ তাঁকে তার জন্য রহমত বানিয়েছেন, কারণ তাঁর মাধ্যমেই আল্লাহ তাদের গোমরাহি থেকে উদ্ধার করেছেন। বাগাভী বলেন, মুমিনদের ঈমানের উপলক্ষই ছিলেন তিনি। সা'দী যোগ করেন, তাঁর মাধ্যমেই তারা হিদায়াত পায় আর তাঁর চরিত্রের অনুসরণ করে। আর যারা ঈমান আনেনি, তারা এই রহমত গ্রহণ না করে ফিরিয়ে দিয়েছে, ফলে দুনিয়া আর আখিরাত দুটোই হারিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Harm Aimed at the Messenger",
          "bn": "রসূলকে কষ্ট দেওয়ার পরিণাম"
        },
        "p": [
          {
            "en": "The verse closes where it began, with harm: and those who harm the Messenger of Allah, for them is a painful punishment. At-Tabari applies it to these hypocrites who fault him and say he is an ear, and to others like them who deny him and say obscene and false things about him: a punishment from Allah that pains them in the fire of Jahannam. The Muyassar widens the harm to any kind, and as-Sa'di to word or deed, with the punishment in this world and the next. Ibn Kathir joins the halves: the Prophet ﷺ is a proof against the disbelievers, and so the closing sentence follows.",
            "bn": "আয়াত যেখানে শুরু হয়েছিল, শেষও হয় সেখানে, কষ্ট দেওয়ার কথায়: আর যারা আল্লাহর রসূলকে কষ্ট দেয়, তাদের জন্য যন্ত্রণাদায়ক শাস্তি। তাবারী এটা প্রয়োগ করেন সেই মুনাফিকদের উপর, যারা তাঁর খুঁত ধরত আর বলত তিনি কান। আরও প্রয়োগ করেন তাদের মতো অন্যদের উপর, যারা তাঁকে অস্বীকার করে আর তাঁর সম্পর্কে অশ্লীল ও বাতিল কথা বলে। তাদের জন্য আল্লাহর পক্ষ থেকে জাহান্নামের আগুনে কষ্টদায়ক শাস্তি। মুয়াসসার কষ্টকে যেকোনো ধরনের কষ্ট পর্যন্ত বিস্তৃত করেন, সা'দী কথা ও কাজ দুটোতেই, আর শাস্তির কথা বলেন দুনিয়া ও আখিরাত দুই জায়গাতেই। ইবন কাসীর দুই অংশ জুড়ে দেন: নবী ﷺ কাফিরদের বিরুদ্ধে দলিল, তাই শেষ বাক্যটি আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Becoming an Ear of Good",
          "bn": "কল্যাণের কান হয়ে ওঠা"
        },
        "p": [
          {
            "en": "This verse is about particular men in Madinah whose inner state Allah disclosed by revelation. It describes what it describes and licenses nothing against any living person. No reader holds that knowledge of anyone's heart, and nobody may brand a living Muslim a hypocrite on the strength of it. Its use is as a mirror. The plan it exposes is ordinary: speak freely behind someone's back, keep an oath or an apology ready, and count on their gentleness to swallow it. That plan can take root in anyone.",
            "bn": "আয়াতটি মদীনার নির্দিষ্ট কিছু লোকের কথা বলে, যাদের ভেতরের অবস্থা আল্লাহ ওহীর মাধ্যমে প্রকাশ করে দিয়েছিলেন। আয়াত যা বর্ণনা করে তা-ই বর্ণনা করে। জীবিত কোনো মানুষের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কারও অন্তরের এমন জ্ঞান কোনো পাঠকের কাছে নেই। এ আয়াতের জোরে জীবিত কোনো মুসলিমকে মুনাফিক বলে দাগানোর অধিকারও কারও নেই। এর কাজ আয়নার মতো। যে ফন্দি এ আয়াত ফাঁস করে, তা খুব সাধারণ: কারও অগোচরে যা খুশি বলো, কসম বা ওজর তৈরি রাখো, আর ভরসা রাখো তার কোমলতা সব হজম করে নেবে। এই ফন্দি যে কারও মনে শিকড় গাড়তে পারে।"
          },
          {
            "en": "The verse also gives a model for listening. An ear of good hears a great deal, but it gives its trust to the truthful, keeps its judgement over the rest, and can leave a lie unanswered without being taken in by it. As-Sa'di's point holds for anyone who mistakes kindness for weakness: a person may stay silent out of character, not ignorance. Before taking someone's patience as proof that you got away with something, ask whether you were believed, or only spared.",
            "bn": "শোনার একটা আদর্শও আয়াতটি দেয়। কল্যাণের কান অনেক কিছুই শোনে, তবে আস্থা রাখে সত্যবাদীর উপর, বাকিদের বেলায় নিজের বিচার ধরে রাখে, আর কোনো মিথ্যার জবাব না দিয়েও তাতে ঠকে না। কোমলতাকে যে দুর্বলতা ভাবে, তার জন্য সা'দীর কথাটা খাটে: মানুষ চুপ থাকতে পারে চরিত্রের গুণে, না জানার কারণে নয়। কারও ধৈর্যকে নিজের পার পেয়ে যাওয়ার প্রমাণ ধরার আগে নিজেকে জিজ্ঞেস করুন: আমাকে কি বিশ্বাস করা হয়েছে, নাকি শুধু রেহাই দেওয়া হয়েছে?"
          }
        ]
      }
    ]
  },
  "9:64": {
    "sections": [
      {
        "h": {
          "en": "A Hope Whispered in Private",
          "bn": "গোপনে বলা এক আশা"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan, and this verse sits inside a run of portraits of the hypocrites, several of them opening with and of them: some found fault with the Prophet ﷺ over the charities (9:58), some harmed him and called him an ear (9:61), and some swore by Allah to please the believers (9:62). Verse 9:63 then asks whether they do not know that whoever opposes Allah and His Messenger has the Fire. Verse 9:64 follows, and it describes not something they did but something they feared.",
            "bn": "সূরা তাওবা মাদানী। এ আয়াত দাঁড়িয়ে আছে মুনাফিকদের নিয়ে একটানা কয়েকটি চিত্রের মাঝখানে, যার কয়েকটি শুরু হয় 'আর তাদের মধ্যে' কথাটি দিয়ে। কেউ সদাকা বণ্টন নিয়ে নবী ﷺ-এর দোষ ধরত (৯:৫৮), কেউ তাঁকে কষ্ট দিত আর বলত তিনি তো কান-সর্বস্ব (৯:৬১), কেউ মুমিনদের খুশি করতে আল্লাহর নামে কসম খেত (৯:৬২)। তারপর ৯:৬৩ আয়াত প্রশ্ন তোলে: তারা কি জানে না, আল্লাহ ও তাঁর রাসূলের বিরোধিতা যে করে তার জন্য আছে জাহান্নাম? এরপরই ৯:৬৪। এখানে তাদের কোনো কাজের কথা নেই, আছে তাদের একটা ভয়ের কথা।"
          },
          {
            "en": "What they feared is recorded by at-Tabari, with his chain, from Mujahid: they would say something among themselves, and then say, perhaps Allah will not let this secret of ours out. Ibn Kathir relays the same words from Mujahid. At-Tabari also gives an account of the circumstance, introduced with it is said: whenever the hypocrites found fault with the Messenger ﷺ, or spoke of his affairs and those of the Muslims, they would add, perhaps Allah will not disclose our secret. On that account, the verse was sent down as the answer to that hope.",
            "bn": "ভয়টা কী ছিল, তাবারী নিজের সনদে মুজাহিদ থেকে তা বর্ণনা করেছেন। তারা নিজেদের মধ্যে কোনো কথা বলত, তারপর বলত: আল্লাহ হয়তো আমাদের এই গোপন কথা ফাঁস করবেন না। ইবন কাসীরও মুজাহিদ থেকে একই কথা এনেছেন। তাবারী 'বলা হয়' কথাটি দিয়ে আরেকটি বিবরণও দেন। মুনাফিকরা যখনই রাসূল ﷺ-এর দোষ ধরত, কিংবা তাঁর আর মুসলিমদের কোনো ব্যাপার নিয়ে কথা বলত, শেষে জুড়ে দিত: আল্লাহ হয়তো আমাদের গোপন কথা প্রকাশ করবেন না। এই বিবরণ অনুযায়ী আয়াতটি নাযিল হয়েছিল ঠিক ওই আশার জবাব হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Reported, or Commanded",
          "bn": "খবর, নাকি হুকুম"
        },
        "p": [
          {
            "en": "Yahdharu al-munafiqun: the hypocrites are wary. Al-Qurtubi glosses the verb as yataharraz, to keep on guard, and states that it is a report, not a command. His evidence is the clause that follows, Allah will bring out what you are wary of, which only fits people who really were afraid; they disbelieved, he says, out of obstinacy. He then records the other view, from the grammarian az-Zajjaj: its meaning is let them beware, so it is a command, phrased in the form of a report, as Arabic sometimes does.",
            "bn": "ইয়াহযারুল মুনাফিকূন: মুনাফিকরা সতর্ক থাকে, ভয় পায়। কুরতুবী ক্রিয়াটির অর্থ করেন ইয়াতাহাররায, অর্থাৎ নিজেকে সামলে চলা। তাঁর মতে এটি খবর, আদেশ নয়। প্রমাণ হিসেবে তিনি পরের অংশটি দেখান: তোমরা যা ভয় করো, আল্লাহ তা বের করে আনবেন। কথাটা কেবল তাদের বেলায় খাটে, যারা সত্যিই ভয় পেত। তিনি বলেন, তাদের কুফর ছিল জেদ থেকে। এরপর তিনি অন্য মতটিও আনেন, ব্যাকরণবিদ যাজ্জাজের মত। তাঁর মতে এর অর্থ 'তারা যেন সাবধান হয়', অর্থাৎ এটি আদেশ, তবে আরবিতে যেমন মাঝে মাঝে হয়, খবরের আকারে বলা।"
          },
          {
            "en": "A second question sits in the word alayhim, upon them. A surah comes down upon a prophet, not upon hypocrites, so on whom? Al-Qurtubi and al-Baghawi both answer that the pronoun points to the believers: a surah sent down to the believers concerning the hypocrites. At-Tabari paraphrases the phrase as tunazzal fihim, sent down about them, and reaches the same sense by another route. Al-Qurtubi also records a grammarians' discussion of how the clause is governed, Sibawayh allowing a construction that al-Mubarrad would not, but nothing in it changes the meaning.",
            "bn": "দ্বিতীয় প্রশ্নটা 'আলাইহিম' শব্দে, অর্থাৎ তাদের উপর। সূরা তো নাযিল হয় নবীর উপর, মুনাফিকদের উপর নয়। তাহলে কার উপর? কুরতুবী আর বাগাভী দুজনেই বলেন, সর্বনামটি মুমিনদের দিকে ইঙ্গিত করছে। অর্থাৎ মুনাফিকদের ব্যাপারে মুমিনদের উপর নাযিল হওয়া সূরা। তাবারী বাক্যাংশটির ব্যাখ্যা করেন 'তুনাযযালু ফীহিম' দিয়ে, মানে তাদের সম্পর্কে নাযিল হওয়া। ভিন্ন পথে তিনিও একই অর্থে পৌঁছান। কুরতুবী বাক্যটির গঠন নিয়ে ব্যাকরণবিদদের একটি আলোচনাও উল্লেখ করেন। সিবাওয়াইহ যে গঠন বৈধ বলেছেন, মুবাররিদ তা মানেননি। তবে এতে অর্থে কোনো পরিবর্তন আসে না।"
          },
          {
            "en": "The commentators also differ on who is being told in tunabbi'uhum, informing them. Al-Muyassar reads it plainly: a surah informing the hypocrites of the disbelief they conceal in their hearts. As-Sa'di reads it as informing and exposing them, laying their secrets open until they are public to Allah's servants and a lesson to whoever takes heed. At-Tabari glosses it differently: it makes the believers aware of what is in the hypocrites' hearts. On his reading the news is for the community, not for the hypocrites, who already knew what they were hiding.",
            "bn": "'তুনাব্বিউহুম', অর্থাৎ তাদের জানিয়ে দেবে। কিন্তু জানানো হচ্ছে কাকে, এ নিয়েও তাফসীরকারদের মধ্যে পার্থক্য আছে। মুয়াসসার সোজা অর্থ করে: এমন সূরা, যা মুনাফিকদের জানিয়ে দেবে তারা মনে কোন কুফর লুকিয়ে রেখেছে। সা'দীর ব্যাখ্যায় সূরাটি তাদের জানায় এবং লাঞ্ছিতও করে। তাদের গোপন কথা খুলে দেয়, যাতে আল্লাহর বান্দাদের সামনে তা প্রকাশ্য হয়ে যায় আর শিক্ষা নিতে চাওয়া মানুষের জন্য তারা দৃষ্টান্ত হয়। তাবারীর ব্যাখ্যা ভিন্ন। তাঁর মতে সূরাটি মুমিনদের জানিয়ে দেয় মুনাফিকদের অন্তরে কী আছে। এ পাঠে খবরটা উম্মাহর জন্য। মুনাফিকরা তো আগে থেকেই জানত তারা কী লুকাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Deniers Feared Revelation",
          "bn": "অস্বীকারকারীর ওহির ভয়"
        },
        "p": [
          {
            "en": "The verse raises an obvious puzzle. If the hypocrites did not believe the Prophet ﷺ was receiving revelation, why fear what a surah might say? Al-Qurtubi's short answer, given while arguing that the verb is a report, is that they disbelieved out of obstinacy, which leaves room for a fear their words denied. At the end of his discussion he sorts them more finely: some of the hypocrites wavered, settling neither on calling Muhammad ﷺ a liar nor on believing him, and some among them knew he was truthful and resisted him anyway.",
            "bn": "আয়াতটি একটা স্পষ্ট ধাঁধা তৈরি করে। মুনাফিকরা যদি বিশ্বাসই না করত যে নবী ﷺ-এর কাছে ওহি আসে, তবে কোনো সূরা কী বলবে তা নিয়ে ভয় কেন? ক্রিয়াটিকে খবর প্রমাণ করতে গিয়ে কুরতুবী সংক্ষেপে উত্তর দেন: তাদের কুফর ছিল জেদ থেকে। তাহলে মুখে যা অস্বীকার করত, মনে তারই ভয় থাকার সুযোগ থেকে যায়। আলোচনার শেষে তিনি তাদের আরও সূক্ষ্মভাবে ভাগ করেন। কিছু মুনাফিক দোদুল্যমান ছিল। মুহাম্মাদ ﷺ-কে মিথ্যাবাদী বলেও নিশ্চিত হয়নি, সত্যবাদী বলেও মানেনি। আর তাদের কেউ কেউ জানত তিনি সত্যবাদী, তবুও বিরোধিতা করত।"
          },
          {
            "en": "Ibn Kathir sets the verse beside 58:8, which describes people who greet the Prophet ﷺ with a greeting Allah never gave him and say within themselves, why does Allah not punish us for what we say? Ibn Kathir calls the two verses similar, and the likeness is in the habit they share. In 58:8 the speakers took Allah's delay as proof that nothing would follow; in 9:64 they lived in the hope that their talk would stay private. Both wagers rested on silence from heaven, and in both cases a verse came down naming the wager.",
            "bn": "ইবন কাসীর আয়াতটিকে রাখেন ৫৮:৮ আয়াতের পাশে। সেখানে এমন লোকদের কথা আছে, যারা নবী ﷺ-কে এমন সালাম দেয় যা আল্লাহ তাঁকে দেননি, আর মনে মনে বলে: আমরা যা বলি তার জন্য আল্লাহ আমাদের শাস্তি দেন না কেন? ইবন কাসীর দুটি আয়াতকে একই রকম বলেছেন, আর মিলটা তাদের অভ্যাসে। ৫৮:৮ আয়াতে বক্তারা আল্লাহর দেরিকে ধরে নিয়েছিল প্রমাণ হিসেবে যে কিছুই ঘটবে না। ৯:৬৪ আয়াতে তারা আশায় বেঁচে ছিল, তাদের কথা গোপনেই থেকে যাবে। দুটো বাজিই ধরা হয়েছিল আসমানের নীরবতার উপর। আর দুই ক্ষেত্রেই আয়াত নাযিল হয়ে সেই বাজির কথা খুলে বলে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mock On, Then",
          "bn": "তবে ঠাট্টা করতে থাকো"
        },
        "p": [
          {
            "en": "Qul istahzi'u: say, mock. The form is a command, but none of the commentators reads it as permission. Al-Qurtubi calls it a command of warning and threat. At-Tabari says Allah told His Prophet ﷺ to say it to them as one threatening them and warning them of what was coming. Al-Muyassar and as-Sa'di gloss it in nearly the same words: carry on with the mockery and ridicule you are already in. On every reading the mockery does not protect them, and the next clause tells them what it will meet.",
            "bn": "কুল ইসতাহযিঊ: বলো, ঠাট্টা করো। গঠনে এটি আদেশ, কিন্তু কোনো তাফসীরকারই একে অনুমতি হিসেবে পড়েননি। কুরতুবী একে বলেন সতর্কবাণী আর হুমকির আদেশ। তাবারী বলেন, আল্লাহ তাঁর নবী ﷺ-কে কথাটা তাদের বলতে বলেছেন হুমকি আর আগাম সতর্কতা হিসেবে। মুয়াসসার আর সা'দী প্রায় একই ভাষায় এর ব্যাখ্যা করেন: যে ঠাট্টা-বিদ্রূপে আছ, তাতেই লেগে থাকো। যেভাবেই পড়া হোক, ঠাট্টা তাদের রক্ষা করবে না। আর পরের অংশই জানিয়ে দেয়, সেই ঠাট্টার পরিণতি কী।"
          },
          {
            "en": "Inna Allaha mukhrijun ma tahdharun: Allah will bring out what you are wary of. Al-Qurtubi and al-Baghawi both gloss mukhrij as muzhir, one who makes manifest, and at-Tabari spells it out as Allah disclosing against them what they were wary of having disclosed. Ibn Kathir quotes 47:29 here, where those with sickness in their hearts reckon Allah will never bring out their hidden rancour, and the verb there is from the same root. The next verse, 9:65, records their excuse when questioned, that they were only talking and playing; it has its own setting.",
            "bn": "ইন্নাল্লাহা মুখরিজুম মা তাহযারূন: তোমরা যা ভয় করো, আল্লাহ তা বের করে আনবেন। কুরতুবী আর বাগাভী দুজনেই 'মুখরিজ' শব্দের অর্থ করেন 'মুযহির', অর্থাৎ যিনি প্রকাশ করে দেন। তাবারী খুলে বলেন: যা প্রকাশ হয়ে যাওয়ার ভয় তারা করত, আল্লাহ তাদের বিরুদ্ধে সেটাই প্রকাশ করে দেবেন। ইবন কাসীর এখানে ৪৭:২৯ আয়াত উদ্ধৃত করেন। সেখানে যাদের অন্তরে রোগ, তারা ভাবে আল্লাহ কখনো তাদের লুকানো বিদ্বেষ বের করে আনবেন না। সেখানকার ক্রিয়াটিও একই ধাতু থেকে। পরের আয়াত ৯:৬৫ জানায়, জিজ্ঞেস করা হলে তারা অজুহাত দেবে যে তারা শুধু গল্পগুজব আর খেলাধুলা করছিল। সে আয়াতের প্রেক্ষাপট আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Surah Called the Exposer",
          "bn": "যে সূরার নাম ফাদিহা"
        },
        "p": [
          {
            "en": "At-Tabari closes his comment by saying that Allah did disclose it and exposed them, so that this surah used to be called al-Fadihah, the Exposer. He gives the report with his chain from Qatadah: this surah used to be called al-Fadihah, the exposer of the hypocrites. Ibn Kathir relays the same from Qatadah. Al-Baghawi, also from Qatadah, adds two more names, al-Mub'athirah and al-Muthirah, the one that turns things over and the one that stirs them up, because it stirred up their disgraces and failings. Al-Qurtubi lists all three.",
            "bn": "তাবারী তাঁর ব্যাখ্যা শেষ করেন এই কথায়: আল্লাহ সত্যিই তা প্রকাশ করে দিয়েছেন এবং তাদের লাঞ্ছিত করেছেন, ফলে এ সূরাকে বলা হতো আল-ফাদিহা, অর্থাৎ যে মুখোশ খুলে দেয়। নিজের সনদে তিনি কাতাদা থেকে বর্ণনা করেন: এ সূরাকে বলা হতো আল-ফাদিহা, মুনাফিকদের মুখোশ খুলে দেওয়া সূরা। ইবন কাসীরও কাতাদা থেকে একই কথা এনেছেন। বাগাভী কাতাদা থেকেই আরও দুটি নাম যোগ করেন: আল-মুবা'সিরা আর আল-মুসীরা। প্রথমটির অর্থ যা সব উল্টেপাল্টে দেয়, দ্বিতীয়টির অর্থ যা নাড়া দিয়ে তুলে আনে। কারণ সূরাটি তাদের লজ্জার কাজ আর দোষগুলো নাড়া দিয়ে বের করে এনেছিল। কুরতুবী তিনটি নামই উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi adds one more name from al-Hasan: the Muslims used to call this surah al-Haffarah, the Digger, because it dug out what was in the hypocrites' hearts and brought it into view. None of these names is a formal title. Each is a description of how the surah felt to the people who first heard it recited, and each catches the same experience from a different side: being shamed, being turned over, being stirred up, being dug out.",
            "bn": "কুরতুবী হাসান থেকে আরও একটি নাম আনেন। মুসলিমরা এ সূরাকে বলত আল-হাফফারা, অর্থাৎ খননকারী। কারণ মুনাফিকদের অন্তরে যা ছিল, সূরাটি তা খুঁড়ে বের করে সবার সামনে এনে দিয়েছিল। এই নামগুলোর কোনোটিই আনুষ্ঠানিক উপাধি নয়। প্রথম যারা সূরাটির তিলাওয়াত শুনেছিল, তাদের কাছে এটি কেমন লেগেছিল, প্রতিটি নাম তারই বর্ণনা। একই অভিজ্ঞতাকে প্রতিটি নাম ধরেছে ভিন্ন দিক থেকে: লাঞ্ছিত হওয়া, উল্টে যাওয়া, নাড়া খাওয়া, খুঁড়ে বের হওয়া।"
          },
          {
            "en": "The best attested of these descriptions is in Sahih al-Bukhari (4882). Sa'id ibn Jubayr asked Ibn Abbas about Surat at-Tawbah, and he replied: 'At-Tawbah is al-Fadihah. It kept coming down, and of them, and of them, until they thought it would leave none of them unmentioned in it.' These are Ibn Abbas's words about the surah, not words of the Prophet ﷺ. As-Sa'di says the same in his own voice: Allah kept saying and of them, and of them, describing their traits, and so He kept the promise made in this verse.",
            "bn": "এই বর্ণনাগুলোর মধ্যে সবচেয়ে মজবুত সূত্রেরটি সহীহ বুখারীতে (৪৮৮২)। সাঈদ ইবন জুবাইর ইবন আব্বাস (রাঃ)-কে সূরা তাওবা সম্পর্কে জিজ্ঞেস করেছিলেন। তিনি বলেন: 'তাওবা হলো আল-ফাদিহা। এটি নাযিল হতেই থাকল, আর তাদের মধ্যে, আর তাদের মধ্যে, শেষে তারা ভাবতে লাগল, তাদের কাউকেই এতে উল্লেখ না করে ছাড়বে না।' এটি সূরাটি সম্পর্কে ইবন আব্বাস (রাঃ)-এর নিজের কথা, নবী ﷺ-এর বাণী নয়। সা'দীও নিজের ভাষায় একই কথা বলেন। আল্লাহ বারবার বলেছেন, আর তাদের মধ্যে, আর তাদের মধ্যে, আর তাদের স্বভাবের বর্ণনা দিয়ে গেছেন। এভাবেই তিনি এ আয়াতে দেওয়া প্রতিশ্রুতি পূরণ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Promise Was Kept",
          "bn": "প্রতিশ্রুতি পূরণ হলো কীভাবে"
        },
        "p": [
          {
            "en": "How exactly was the promise kept? Al-Qurtubi and al-Baghawi both relay from Ibn Abbas, without a chain, a report that the names of some seventy hypocrites were once sent down and later removed, out of mercy, so that their Muslim children would not be taunted. Neither commentator grades it, and nothing in this article rests on it. Ma'arif al-Qur'an, citing al-Mazhari, gives a different version from Ibn Abbas: that Allah told the Prophet ﷺ the names of seventy hypocrites, and he did not disclose them to his people.",
            "bn": "প্রতিশ্রুতিটি ঠিক কীভাবে পূরণ হলো? কুরতুবী আর বাগাভী দুজনেই সনদ ছাড়া ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন। তাতে আছে, প্রায় সত্তরজন মুনাফিকের নাম একসময় নাযিল হয়েছিল, পরে দয়াবশত তা তুলে নেওয়া হয়, যাতে তাদের মুসলিম সন্তানদের খোঁটা শুনতে না হয়। দুজনের কেউই বর্ণনাটির মান যাচাই করেননি, আর এ প্রবন্ধের কোনো কথা এর উপর দাঁড়িয়ে নেই। মাআরিফুল কুরআন মাযহারীর বরাতে ইবন আব্বাস (রাঃ) থেকে ভিন্ন একটি রূপ আনে: আল্লাহ নবী ﷺ-কে সত্তরজন মুনাফিকের নাম জানিয়েছিলেন, কিন্তু তিনি তা নিজের লোকদের কাছে প্রকাশ করেননি।"
          },
          {
            "en": "Al-Qurtubi then records a second view, introduced with it is said: that the bringing out meant Allah made the hypocrites' states and names known to His Prophet ﷺ, without their being revealed in the Qur'an. He cites 47:30, you will surely know them by the tone of their speech, and calls this a kind of inspiration. As-Sa'di takes a third line: the surah exposed them by describing them again and again, as the next section sets out. These are different accounts of the same fulfilment, and this article does not choose between them.",
            "bn": "কুরতুবী এরপর 'বলা হয়' দিয়ে দ্বিতীয় একটি মত আনেন। এ মতে বের করে আনার অর্থ হলো, আল্লাহ তাঁর নবী ﷺ-কে মুনাফিকদের অবস্থা আর নাম জানিয়ে দিয়েছিলেন, কুরআনে তা নাযিল না করেই। তিনি ৪৭:৩০ আয়াত উদ্ধৃত করেন: কথার ভঙ্গিতেই তুমি অবশ্যই তাদের চিনে নেবে। একে তিনি বলেন এক ধরনের ইলহাম। সা'দী তৃতীয় পথ ধরেন। তাঁর মতে সূরাটি বারবার তাদের বর্ণনা দিয়েই তাদের মুখোশ খুলে দিয়েছে, পরের অংশে যার বিস্তারিত আছে। একই প্রতিশ্রুতি পূরণের এগুলো ভিন্ন ভিন্ন বিবরণ। এ প্রবন্ধ এদের কোনোটিকে বেছে নেয় না।"
          },
          {
            "en": "Two occasion reports appear in the fetched commentaries, and neither is established. Al-Qurtubi relays from as-Suddi that a hypocrite said he would rather be flogged a hundred lashes than have something revealed about them that would expose them, and that the verse then came down. Al-Baghawi relays from Ibn Kisan that it concerned the men who lay in wait for the Prophet ﷺ at a mountain pass on the return from Tabuk, a plot Ma'arif al-Qur'an also mentions. Neither is graded, and nothing here is built on either; the pass at al-Aqabah comes up under 9:74.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তাতে নাযিলের প্রেক্ষাপট নিয়ে দুটি বর্ণনা আছে, কিন্তু কোনোটিই প্রতিষ্ঠিত নয়। কুরতুবী সুদ্দী থেকে আনেন, এক মুনাফিক বলেছিল, তাদের লাঞ্ছিত করার মতো কিছু নাযিল হওয়ার চেয়ে একশো বেত্রাঘাত খাওয়াও তার কাছে ভালো। এরপরই নাকি আয়াতটি নাযিল হয়। বাগাভী ইবন কাইসান থেকে আনেন, তাবুক থেকে ফেরার পথে যারা এক গিরিপথে নবী ﷺ-এর জন্য ওত পেতে ছিল, আয়াতটি তাদের নিয়ে। মাআরিফুল কুরআনও সেই ষড়যন্ত্রের কথা বলে। কোনোটির মান যাচাই হয়নি, আর এখানে কোনোটির উপর কিছু দাঁড় করানো হয়নি। আকাবার গিরিপথের প্রসঙ্গ এসেছে ৯:৭৪ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Traits Described, Names Withheld",
          "bn": "স্বভাবের ছবি, নাম অনুচ্চারিত"
        },
        "p": [
          {
            "en": "As-Sa'di makes an observation about the whole surah that governs how this verse is read. The surah described the hypocrites' traits again and again, and yet it did not single out individuals, for two benefits. The first is that Allah is sittir, the One who covers, and loves to cover His servants. The second is that the blame then falls on whoever bears that description, among the hypocrites addressed at the time and others after them until the Day of Resurrection, so naming the trait was more general and more fitting than naming the men.",
            "bn": "সা'দী গোটা সূরা সম্পর্কে একটি কথা বলেন, যা এ আয়াত পড়ার ধরন ঠিক করে দেয়। সূরাটি বারবার মুনাফিকদের স্বভাবের বর্ণনা দিয়েছে, তবু কোনো ব্যক্তিকে নির্দিষ্ট করে চিহ্নিত করেনি। এর পেছনে তিনি দুটি উপকার দেখান। প্রথমত, আল্লাহ সিত্তীর, যিনি ঢেকে রাখেন, আর বান্দাদের দোষ ঢেকে রাখতে তিনি ভালোবাসেন। দ্বিতীয়ত, এতে নিন্দাটা পড়ে তাদের সবার উপর, যাদের মধ্যে ওই স্বভাব আছে। সেকালে যেসব মুনাফিককে সম্বোধন করা হয়েছিল তারা, আর কিয়ামত পর্যন্ত তাদের পরে আসা অন্যরাও। তাই মানুষের নাম নেওয়ার চেয়ে স্বভাবের নাম নেওয়াই ছিল ব্যাপক এবং বেশি মানানসই।"
          },
          {
            "en": "That is also the limit on any reader. The verse describes what the text describes: people in Madinah whose hearts held what their tongues concealed, and whose secret Allah promised to bring out. It licenses nothing against any living person or community, and this article labels no living person a hypocrite. Who was a hypocrite was known through revelation, and revelation has ended. What remains for a reader is the description, and the one heart a reader is in a position to search with it is their own.",
            "bn": "পাঠকের সীমাও এখানেই। আয়াতটি তা-ই বর্ণনা করে, যা এর ভাষ্যে আছে: মদিনার এমন কিছু মানুষ, যাদের অন্তরে ছিল এমন কথা যা তাদের জিহ্বা লুকিয়ে রাখত, আর যাদের গোপন কথা বের করে আনার প্রতিশ্রুতি আল্লাহ দিয়েছিলেন। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এ প্রবন্ধও কোনো জীবিত মানুষকে মুনাফিক বলে চিহ্নিত করে না। কে মুনাফিক ছিল, তা জানা যেত ওহির মাধ্যমে, আর ওহি শেষ হয়ে গেছে। পাঠকের হাতে থাকে শুধু বর্ণনাটুকু। আর সেই বর্ণনা দিয়ে খোঁজার অধিকার তার আছে কেবল একটি অন্তরে, নিজের অন্তরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before Anything Is Brought Out",
          "bn": "কিছু প্রকাশ পাওয়ার আগেই"
        },
        "p": [
          {
            "en": "Read from the inside, the verse names a particular kind of fear: the dread of being found out, held alongside no intention of changing. The speakers in Mujahid's report did not stop the conversation; they finished it and then hoped heaven would stay quiet. Their fear looked toward people, the believers who might learn, while the One who already knew was treated as a risk to be managed. A believer can slip into that posture without sharing their unbelief, whenever the worry about a sin is only about who might see it.",
            "bn": "ভেতর থেকে পড়লে আয়াতটি এক বিশেষ ধরনের ভয়ের নাম বলে দেয়: ধরা পড়ার আতঙ্ক, অথচ বদলানোর কোনো ইচ্ছা নেই। মুজাহিদের বর্ণনার লোকেরা কথা থামায়নি। কথা শেষ করেছে, তারপর আশা করেছে আসমান চুপ থাকবে। তাদের ভয়ের মুখ ছিল মানুষের দিকে, যে মুমিনরা জেনে ফেলতে পারে তাদের দিকে। আর যিনি আগে থেকেই জানতেন, তাঁকে তারা গণ্য করেছে সামলে নেওয়ার মতো এক ঝুঁকি হিসেবে। তাদের কুফর ছাড়াও একজন মুমিন এই ভঙ্গিতে ঢুকে পড়তে পারেন। যখনই কোনো গুনাহ নিয়ে দুশ্চিন্তা শুধু এটুকু হয় যে কে দেখে ফেলবে।"
          },
          {
            "en": "As-Sa'di's word sittir points the other way. If Allah loves to cover His servants, then a fault still hidden is not safety won by cleverness but a covering given, and time in which to put it right. A few questions follow from that. What do I say in private that I would not want recited back to me? When I worry about a fault, is the worry about Allah or about my name? And is there a joke about faith I make only because I am sure no surah is coming?",
            "bn": "সা'দীর 'সিত্তীর' শব্দটি উল্টো দিকে ইশারা করে। আল্লাহ যদি বান্দাদের ঢেকে রাখতে ভালোবাসেন, তবে যে দোষ এখনো লুকানো, তা চালাকির জোরে পাওয়া নিরাপত্তা নয়। তা দেওয়া একটা আবরণ, শুধরে নেওয়ার জন্য পাওয়া সময়। এখান থেকে কয়েকটি প্রশ্ন আসে। গোপনে আমি এমন কী বলি, যা আমাকে পড়ে শোনানো হোক তা চাই না? কোনো দোষ নিয়ে যখন দুশ্চিন্তা করি, তা কি আল্লাহকে নিয়ে, নাকি আমার সুনাম নিয়ে? আর দ্বীন নিয়ে এমন কোনো ঠাট্টা কি করি, যা করি শুধু এই ভরসায় যে কোনো সূরা তো আর নাযিল হবে না?"
          }
        ]
      }
    ]
  },
  "9:68": {
    "sections": [
      {
        "h": {
          "en": "Between Forgetting and Precedent",
          "bn": "ভুলে যাওয়া আর পূর্বসূরিদের মাঝে"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan, and this verse stands inside a long passage about the hypocrites, running from their fear in 9:64 that a surah would expose what was in their hearts, through their excuses in 9:65 and 9:66. 9:67 then draws their portrait: the hypocrite men and the hypocrite women belong with each other, they enjoin what is wrong, forbid what is right and close their hands, they forgot Allah so He forgot them. Our verse is the verdict on that portrait, and 9:69 turns at once to precedent: you are like those before you.",
            "bn": "আত-তাওবা মাদানী সূরা। এ আয়াত মুনাফিকদের নিয়ে এক দীর্ঘ আলোচনার ভেতরে দাঁড়িয়ে। ৯:৬৪ আয়াতে তাদের ভয় ছিল, এমন কোনো সূরা নাজিল হবে যা তাদের মনের কথা ফাঁস করে দেবে। ৯:৬৫ ও ৯:৬৬ আয়াতে আসে তাদের অজুহাত। তারপর ৯:৬৭ আয়াত তাদের ছবি আঁকে: মুনাফিক পুরুষ আর মুনাফিক নারী একে অপরের মতোই, তারা অন্যায়ের হুকুম দেয়, ন্যায় থেকে বাধা দেয়, হাত গুটিয়ে রাখে, আল্লাহকে ভুলে গেছে, তাই তিনিও তাদের ভুলে গেছেন। আমাদের আয়াত সেই ছবির ওপর রায়। আর ৯:৬৯ আয়াত সঙ্গে সঙ্গে নজির টানে: তোমরা তোমাদের আগের লোকদের মতোই।"
          },
          {
            "en": "The forgetting in 9:67 needs one note, because the verdict rests on it. Ma'arif al-Qur'an says Allah is free of forgetfulness, so the sense is that they abandoned His commandments as if they had forgotten them, and He in turn abandoned their prospects in the Hereafter, until no trace of good or reward remained in their name. Ibn Kathir's abridged commentary reads it as their forgetting His remembrance and His treating them as though He had forgotten them, and cites 45:34: today We will forget you as you forgot the meeting of this Day of yours.",
            "bn": "৯:৬৭ আয়াতের ভুলে যাওয়া নিয়ে একটা কথা বলে রাখা দরকার, কারণ রায়টা এর ওপরই দাঁড়িয়ে। মাআরিফুল কুরআন বলে, আল্লাহ ভুলে যাওয়া থেকে পবিত্র। তাই অর্থ হলো, তারা আল্লাহর হুকুম এমনভাবে ছেড়ে দিয়েছিল যেন ভুলেই গেছে। বিনিময়ে আল্লাহও আখেরাতে তাদের ভালোর সম্ভাবনা ছেড়ে দিলেন, এমনভাবে যে তাদের নামে কোনো কল্যাণ বা সওয়াবের চিহ্নও রইল না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর বলে, তারা আল্লাহর জিকির ভুলে গিয়েছিল, আর আল্লাহ তাদের সঙ্গে এমন আচরণ করলেন যেন তাদের ভুলে গেছেন। সেখানে ৪৫:৩৪ আয়াত উদ্ধৃত হয়েছে: আজ আমি তোমাদের ভুলে যাব, যেমন তোমরা এ দিনের সাক্ষাৎকে ভুলে গিয়েছিলে।"
          },
          {
            "en": "Four verses on, the same structure is turned the other way. 9:71 portrays the believing men and the believing women, and 9:72 opens with the same two words, Allah has promised, before naming the gardens. That verse has its own reflection and is not retold here. For reading ours it is enough to know that the parallel lies in the wording itself, and that the verdict on the hypocrites comes first.",
            "bn": "চারটি আয়াত পরে একই গড়ন উল্টো দিক থেকে আসে। ৯:৭১ আয়াত মু’মিন পুরুষ আর মু’মিন নারীর ছবি আঁকে, আর ৯:৭২ আয়াত জান্নাতের কথা বলার আগে শুরু হয় ঠিক এই দুই শব্দে: আল্লাহ ওয়াদা করেছেন। সে আয়াতের আলাদা আলোচনা আছে, এখানে তা আর বলা হচ্ছে না। আমাদের আয়াত বোঝার জন্য এটুকু জানাই যথেষ্ট যে মিলটা শব্দের মধ্যেই আছে, আর মুনাফিকদের রায়টা আসে আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Whose Object Is Fire",
          "bn": "যে ওয়াদার বিষয় আগুন"
        },
        "p": [
          {
            "en": "The verse opens wa'ada Allah, Allah has promised, and a reader may stop at the word: a promise of Hell? Al-Qurtubi meets the question in his first line on the verse. It is said, he writes, wa'ada Allah bil-khayr wa'dan, and wa'ada bil-sharr wa'idan. The verb is one and serves for good and for evil alike; what changes is the noun drawn from it, wa'd for a promise of good and wa'id for a threat. Here the object is the fire of Hell, so what the verse announces is a wa'id.",
            "bn": "আয়াত শুরু হয় ওয়াআদাল্লাহ দিয়ে: আল্লাহ ওয়াদা করেছেন। পাঠক এখানে থমকে যেতে পারেন। জাহান্নামের ওয়াদা? কুরতুবী আয়াতের প্রথম লাইনেই এ প্রশ্নের জবাব দেন। তিনি লেখেন, বলা হয় ওয়াআদাল্লাহু বিল-খাইরি ওয়া‘দান, আর ওয়াআদা বিশ-শাররি ওয়া‘ঈদান। ক্রিয়া একটাই, ভালো ও মন্দ দুয়ের বেলাতেই চলে। বদলায় কেবল তা থেকে তৈরি বিশেষ্য। ভালোর ওয়াদা হলে ওয়া‘দ, আর হুমকি হলে ওয়া‘ঈদ। এখানে বিষয়টা জাহান্নামের আগুন, তাই আয়াত যা ঘোষণা করছে তা ওয়া‘ঈদ।"
          },
          {
            "en": "Ibn Kathir ties the threat to what came before it. His gloss on the opening is a single phrase: that is, on account of this conduct which has been mentioned of them. The abridged English edition keeps the link, on account of their evildoing mentioned here. So the Fire in this verse is not announced into empty air. It answers a list, and the list in 9:67 is of things people do: what they order, what they forbid, what they do with their hands, and what they forget.",
            "bn": "ইবন কাসীর হুমকিটাকে আগের আয়াতের সঙ্গে জুড়ে দেন। শুরুর অংশের ব্যাখ্যায় তাঁর কথা একটাই: অর্থাৎ তাদের সম্পর্কে যে কাজকর্মের কথা বলা হলো, তার কারণে। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণেও একই যোগসূত্র আছে: এখানে বর্ণিত তাদের মন্দ কাজের কারণে। কাজেই এ আয়াতের আগুন শূন্য থেকে আসা ঘোষণা নয়। এটা একটা তালিকার জবাব। আর ৯:৬৭ আয়াতের তালিকাটা মানুষের করা কাজের: তারা কিসের হুকুম দেয়, কিসে বাধা দেয়, হাত দিয়ে কী করে, আর কী ভুলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Ahead of the Disbelievers",
          "bn": "কাফিরদের আগে যাদের নাম"
        },
        "p": [
          {
            "en": "The verse lists three: the hypocrite men, the hypocrite women, and the disbelievers. None of the commentaries fetched for this verse remarks on the order, and it would be wrong to put a reason in their mouths. What the text itself shows is that the passage has been about the hypocrites since 9:64, so they remain the subject of the sentence and the disbelievers are added to them. 9:73, five verses on, names the same two groups the other way round: fight against the disbelievers and the hypocrites.",
            "bn": "আয়াতে তিনটি দলের নাম: মুনাফিক পুরুষ, মুনাফিক নারী, আর কাফির। এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এই ক্রম নিয়ে কিছু বলে না। তাই তাঁদের মুখে কোনো কারণ বসিয়ে দেওয়া অন্যায় হবে। আয়াতের পাঠ থেকে এটুকু দেখা যায় যে ৯:৬৪ থেকে আলোচনা চলছে মুনাফিকদের নিয়েই। ফলে বাক্যের মূল বিষয় তারাই থাকে, কাফিরদের তাদের সঙ্গে যোগ করা হয়। পাঁচ আয়াত পরে ৯:৭৩ আয়াতে একই দুই দলের নাম আসে উল্টো ক্রমে: কাফির ও মুনাফিকদের বিরুদ্ধে যুদ্ধ কর।"
          },
          {
            "en": "What the commentators do explain is why the two are joined at all. As-Sa'di says Allah gathered the hypocrites and the disbelievers in the Fire, and in the curse and the eternity, because they had gathered together in this world on disbelief, on enmity to Allah and His Messenger ﷺ, and on disbelief in His signs. Ibn Kathir makes the same pairing in a few words when he glosses abiding in it: they and the disbelievers. As-Sa'di's reason looks at what the two shared, not at how differently they appeared.",
            "bn": "দুই দলকে একসঙ্গে কেন রাখা হলো, তাফসীরকারেরা সেটা ব্যাখ্যা করেন। সা'দী বলেন, আল্লাহ মুনাফিক আর কাফিরদের আগুনে, লা‘নতে আর চিরস্থায়িত্বে একত্র করেছেন। কারণ দুনিয়াতে তারা একত্র হয়েছিল কুফরের ওপর, আল্লাহ ও তাঁর রসূল ﷺ-এর সঙ্গে শত্রুতার ওপর, আর তাঁর আয়াতকে অস্বীকারের ওপর। ইবন কাসীরও ‘তাতে চিরকাল থাকবে’ অংশের ব্যাখ্যায় অল্প কথায় একই জুটি বাঁধেন: তারা এবং কাফিররা। সা'দীর কারণটা তাকায় দুই দলের ভেতরের মিলের দিকে, বাইরে তারা কত আলাদা দেখাত সেদিকে নয়।"
          },
          {
            "en": "The verse also names the hypocrite women separately, as 9:67 did, and as 9:71 and 9:72 do for the believing women. The fetched commentaries do not stop on this either. Its plain effect is that no one in the passage is reached only through somebody else. Each person, man or woman, stands in the verse on their own account, answerable for what they themselves did, which is the same footing on which the believers' promise is made.",
            "bn": "আয়াতে মুনাফিক নারীদের নামও আলাদা করে এসেছে, যেমন এসেছিল ৯:৬৭ আয়াতে, আর যেমন ৯:৭১ ও ৯:৭২ আয়াতে মু’মিন নারীদের নাম আসে। দেখা তাফসীরগুলো এখানেও থামে না। তবে এর সোজা ফল হলো, এ আলোচনায় কেউ অন্যের মাধ্যমে আসে না। পুরুষ হোক বা নারী, প্রত্যেকে আয়াতে দাঁড়িয়ে আছে নিজের হিসাবে, নিজের কাজের জবাবদিহি নিয়ে। মু’মিনদের ওয়াদাও দেওয়া হয়েছে ঠিক এই ভিত্তিতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough, With Nothing Owed",
          "bn": "যথেষ্ট, পাওনা বাকি নেই"
        },
        "p": [
          {
            "en": "Khalidina fiha, abiding in it, is glossed by at-Tabari as remaining in it for ever, and he adds a phrase that closes off any other kind of ending: they neither live in it nor die. Al-Qurtubi notes the grammar. Khalidin is a circumstantial accusative whose governing verb is left unsaid, so the sense runs: they will burn in it, abiding. Ibn Kathir has remaining in it and made to abide, and the Muyassar says their destination is the fire of Hell, abiding in it for ever.",
            "bn": "খালিদীনা ফীহা, তাতে চিরকাল থাকবে। তাবারী এর ব্যাখ্যা দেন, তারা সেখানে চিরদিন অবস্থান করবে। সঙ্গে এমন একটা কথা জুড়ে দেন যা অন্য যেকোনো রকম সমাপ্তির পথ বন্ধ করে দেয়: সেখানে তারা বাঁচবেও না, মরবেও না। কুরতুবী ব্যাকরণের দিকটা দেখান। খালিদীন শব্দটি হাল হিসেবে মানসূব, আর যে ক্রিয়া একে নিয়ন্ত্রণ করে তা উহ্য। অর্থ দাঁড়ায়: তারা তাতে দগ্ধ হবে, চিরকাল থেকে। ইবন কাসীর বলেন, তাতে অবস্থানকারী, চিরকালের জন্য রাখা। মুয়াসসার বলে, তাদের গন্তব্য জাহান্নামের আগুন, সেখানে তারা চিরদিন থাকবে।"
          },
          {
            "en": "Then the shortest clause in the verse, hiya hasbuhum, it is sufficient for them. At-Tabari reads it as: it is enough for them as punishment and as recompense for their disbelief in Allah. Al-Baghawi says the same in fewer words, enough for them as a requital for their disbelief, and Ibn Kathir has their sufficiency in punishment. Al-Qurtubi parses the clause as subject and predicate and gives it a word the others do not use: it is sufficiency, and wafa', full payment, of the recompense of their deeds.",
            "bn": "তারপর আয়াতের সবচেয়ে ছোট বাক্য, হিয়া হাসবুহুম: তা-ই তাদের জন্য যথেষ্ট। তাবারীর ব্যাখ্যায়, আল্লাহকে অস্বীকার করার শাস্তি ও প্রতিফল হিসেবে এটাই তাদের জন্য যথেষ্ট। বাগাভী আরও কম কথায় একই কথা বলেন: তাদের কুফরের বদলা হিসেবে যথেষ্ট। ইবন কাসীর বলেন, আযাবের ক্ষেত্রে এটাই তাদের জন্য যথেষ্ট। কুরতুবী বাক্যটিকে উদ্দেশ্য ও বিধেয় হিসেবে বিশ্লেষণ করেন এবং এমন একটি শব্দ আনেন যা অন্যরা আনেননি। তিনি বলেন, এটা তাদের আমলের প্রতিদানের জন্য যথেষ্ট, আর তার পূর্ণ পরিশোধ, যাকে তিনি বলেন ওয়াফা।"
          },
          {
            "en": "The word full payment is worth holding on to. A sufficiency that is also full payment leaves no remainder in the account; what was owed for the deeds has been met. At-Tabari's pairing of punishment with recompense points the same way, since recompense is what answers a deed. The verse calls the Fire enough, and al-Qurtubi's word makes that enough a matter of what the deeds themselves had earned.",
            "bn": "পূর্ণ পরিশোধ কথাটা মনে রাখার মতো। যা যথেষ্ট এবং পূর্ণ পরিশোধও, তাতে হিসাবে আর কিছু বাকি থাকে না। আমলের জন্য যা পাওনা ছিল, তা মিটে গেছে। তাবারী যে শাস্তির সঙ্গে প্রতিফল শব্দটা জুড়েছেন, সেটাও একই দিকে ইশারা করে, কারণ প্রতিফল আসে কাজের জবাবে। আয়াত আগুনকে বলে যথেষ্ট। আর কুরতুবীর শব্দটা সেই যথেষ্টকে বেঁধে দেয় তাদের নিজেদের আমলের অর্জনের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Put Far From Mercy",
          "bn": "রহমত থেকে দূরে ঠেলে দেওয়া"
        },
        "p": [
          {
            "en": "Wa-la'anahum Allah, and Allah has cursed them. Every commentary fetched defines the curse in the same terms, as being put far from mercy. At-Tabari uses two verbs: Allah removed them far and cast them away from His mercy. Ibn Kathir: He drove them off and removed them far. Al-Qurtubi: la'n is distance, that is, from the mercy of Allah, and he notes he has explained it earlier. Al-Baghawi and the Muyassar both specify the same thing, far from His mercy.",
            "bn": "ওয়া লাআনাহুমুল্লাহ: আর আল্লাহ তাদের লা‘নত করেছেন। যত তাফসীর দেখা হয়েছে, সবাই লা‘নতের অর্থ করেন একইভাবে: রহমত থেকে দূরে সরিয়ে দেওয়া। তাবারী দুটি ক্রিয়া ব্যবহার করেন। আল্লাহ তাদের নিজের রহমত থেকে দূর করেছেন, ছুড়ে ফেলেছেন। ইবন কাসীর বলেন, তিনি তাদের তাড়িয়ে দিয়েছেন, দূরে সরিয়েছেন। কুরতুবীর কথায়, লা‘ন মানে দূরত্ব, অর্থাৎ আল্লাহর রহমত থেকে। তিনি জানান, এর ব্যাখ্যা আগেই দিয়েছেন। বাগাভী ও মুয়াসসার দুজনেই নির্দিষ্ট করে বলেন: তাঁর রহমত থেকে দূরে।"
          },
          {
            "en": "The last words, wa-lahum 'adhabun muqim, and for them is an enduring punishment, get a full sentence from at-Tabari. For both groups together, he says, the people of hypocrisy and of disbelief, there is with Allah a punishment that is permanent, that does not cease and does not perish. Al-Qurtubi gives two adjectives, wasib and da'im, constant and lasting, and al-Baghawi and the Muyassar give one, lasting. Read beside 9:67, the curse answers the forgetting: those who turned from His remembrance are put far from His mercy. That pairing is a reading of the two verses, not a commentator's sentence.",
            "bn": "শেষ কথাগুলো, ওয়া লাহুম আযাবুম মুকীম, আর তাদের জন্য আছে স্থায়ী আযাব। তাবারী এর জন্য পুরো একটা বাক্য খরচ করেন। তিনি বলেন, দুই দলের জন্যই, অর্থাৎ নিফাক ও কুফরের লোকদের জন্য, আল্লাহর কাছে আছে এমন আযাব যা চিরস্থায়ী, যা থামে না, শেষও হয় না। কুরতুবী দুটি বিশেষণ দেন, ওয়াসিব ও দাইম, অবিরাম ও স্থায়ী। বাগাভী ও মুয়াসসার দেন একটি, স্থায়ী। ৯:৬৭ আয়াতের পাশে রেখে পড়লে লা‘নত যেন ভুলে যাওয়ার জবাব। যারা আল্লাহর জিকির থেকে মুখ ফিরিয়েছিল, তাদের তাঁর রহমত থেকে দূরে সরানো হলো। এ জুটি দুই আয়াত পাশাপাশি পড়ার ফল, কোনো তাফসীরকারের বাক্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Name Written Here",
          "bn": "এখানে কারও নাম লেখা নেই"
        },
        "p": [
          {
            "en": "This needs saying without softening. The verse describes the end of the hypocrites and the disbelievers as the text describes it, and it licenses nothing against any living person or community. No living man or woman may be called a hypocrite, cursed, or consigned to Hell on the strength of this verse. Hypocrisy, in 9:64, is something in the heart that the hypocrites feared a surah would expose, and it was Allah who could expose it. The verse hands that knowledge to no reader.",
            "bn": "কথাটা নরম না করেই বলা দরকার। আয়াতটি মুনাফিক আর কাফিরদের পরিণতির যে বর্ণনা দেয়, তা শুধু সেটুকুই, যতটুকু আয়াতে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। এ আয়াতের জোরে কোনো জীবিত পুরুষ বা নারীকে মুনাফিক বলা, অভিশপ্ত বলা বা জাহান্নামি সাব্যস্ত করা যায় না। ৯:৬৪ আয়াতে নিফাক হলো অন্তরের এমন জিনিস, যা কোনো সূরা ফাঁস করে দেবে বলে মুনাফিকরা ভয় পেত। আর তা ফাঁস করার ক্ষমতা ছিল আল্লাহর। সেই জ্ঞান এ আয়াত কোনো পাঠকের হাতে তুলে দেয় না।"
          },
          {
            "en": "As-Sa'di's reason for the verdict points the same way. What joined the two groups was disbelief, enmity to Allah and His Messenger ﷺ, and disbelief in His signs: matters of the heart and of a whole life, which no onlooker sees in full. And 4:146, after placing the hypocrites in the lowest depth of the Fire in 4:145, makes an exception for those who repent, correct themselves, hold fast to Allah and make their religion sincere for Him. While a person lives, that door has not been shut.",
            "bn": "সা'দী রায়ের যে কারণ বলেছেন, তাও একই দিকে ইশারা করে। দুই দলকে যা এক করেছিল তা হলো কুফর, আল্লাহ ও তাঁর রসূল ﷺ-এর সঙ্গে শত্রুতা, আর তাঁর আয়াত অস্বীকার। এগুলো অন্তরের ব্যাপার, গোটা জীবনের ব্যাপার, বাইরে থেকে কেউ এর পুরোটা দেখতে পায় না। আর ৪:১৪৫ আয়াত মুনাফিকদের জাহান্নামের সর্বনিম্ন স্তরে রাখার পর ৪:১৪৬ আয়াতে ব্যতিক্রম রাখে তাদের জন্য, যারা তওবা করে, নিজেদের শুধরে নেয়, আল্লাহকে আঁকড়ে ধরে আর দ্বীনকে তাঁর জন্য খাঁটি করে। মানুষ যতক্ষণ বেঁচে আছে, সে দরজা বন্ধ হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Trait Until It Is Left",
          "bn": "যতক্ষণ না স্বভাবটা ছাড়ে"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so the narration below is a general one on hypocrisy, not as an explanation of this verse. Sahih al-Bukhari 34 records from Abdullah ibn Amr (RA) that the Prophet ﷺ said: whoever has the following four will be a pure hypocrite, and whoever has one of the following four will have one characteristic of hypocrisy unless and until he gives it up. Whenever he is entrusted, he betrays. Whenever he speaks, he tells a lie. Whenever he makes a covenant, he proves treacherous. Whenever he quarrels, he behaves in a very imprudent, evil and insulting manner.",
            "bn": "এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস জোড়ে না। তাই নিচের বর্ণনাটি মুনাফিকি নিয়ে একটি সাধারণ হাদীস হিসেবে আনা হলো, এ আয়াতের ব্যাখ্যা হিসেবে নয়। সহীহ বুখারী ৩৪-এ আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: চারটি স্বভাব যার মধ্যে থাকবে, সে খাঁটি মুনাফিক। আর যার মধ্যে এর একটি থাকবে, তার মধ্যে মুনাফিকির একটি স্বভাব থেকে যাবে, যতক্ষণ না সে তা ছেড়ে দেয়। তার কাছে আমানত রাখা হলে খেয়ানত করে। কথা বললে মিথ্যা বলে। চুক্তি করলে তা ভঙ্গ করে। আর ঝগড়া করলে অশ্লীল গালাগালি করে সীমা ছাড়িয়ে যায়।"
          },
          {
            "en": "Two things in the wording turn the reading inward. The first is one characteristic of hypocrisy: the hadith speaks of a trait that can sit in someone who is not a hypocrite in full, which makes it a question to ask of oneself rather than a test to apply to others. The second is unless and until he gives it up. A trait is something a person can leave. The four occasions are all ordinary, a trust, a conversation, an agreement, a quarrel, and each of them comes round again every day.",
            "bn": "হাদীসের শব্দের দুটি জায়গা পড়াটাকে নিজের দিকে ফিরিয়ে দেয়। প্রথমটি হলো মুনাফিকির একটি স্বভাব। হাদীস এমন এক স্বভাবের কথা বলছে, যা পুরোপুরি মুনাফিক নয় এমন মানুষের মধ্যেও থাকতে পারে। ফলে এটা অন্যকে মাপার পরীক্ষা নয়, নিজেকে করার প্রশ্ন। দ্বিতীয়টি হলো, যতক্ষণ না সে তা ছেড়ে দেয়। স্বভাব এমন জিনিস যা ছাড়া যায়। চারটি উপলক্ষই খুব সাধারণ: আমানত, কথাবার্তা, চুক্তি, ঝগড়া। আর এর প্রতিটি রোজ ফিরে ফিরে আসে।"
          },
          {
            "en": "The Qur'an itself turns the forgetting of 9:67 into a warning addressed to believers. 59:19 says: and be not like those who forgot Allah, so He made them forget themselves; those are the defiantly disobedient. The last word there, al-fasiqun, is the word with which 9:67 closed its description of the hypocrites. The verdict in our verse is not given so that a reader can find the people it fits. As 59:19 shows, it is given so that he does not become one of them.",
            "bn": "৯:৬৭ আয়াতের ভুলে যাওয়াকে কুরআন নিজেই মু’মিনদের জন্য সতর্কবাণী বানিয়ে দিয়েছে। ৫৯:১৯ আয়াত বলে: তোমরা তাদের মতো হয়ো না, যারা আল্লাহকে ভুলে গেছে, ফলে তিনি তাদের আত্মভোলা করে দিয়েছেন। তারাই ফাসিক। সেখানকার শেষ শব্দ আল-ফাসিকূন, আর ৯:৬৭ আয়াতও মুনাফিকদের বর্ণনা শেষ করেছিল এই শব্দেই। আমাদের আয়াতের রায় এজন্য আসেনি যে পাঠক খুঁজে বের করবেন এটা কার গায়ে লাগে। ৫৯:১৯ আয়াত দেখিয়ে দেয়, রায়টা এসেছে যাতে তিনি নিজে ওদের একজন না হয়ে যান।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions Turned on Oneself",
          "bn": "নিজের দিকে ফেরানো প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse is a verdict, not a supplication, and the Qur'an supplies a prayer that fits it in its own words. 3:8: our Lord, let not our hearts deviate after You have guided us, and grant us from Yourself mercy; indeed, You are the Bestower. It asks for the two things whose loss this verse describes: a heart kept straight after guidance, and mercy from Him, the mercy from which, in every commentary above, the cursed are put far.",
            "bn": "আয়াতটি রায়, দোয়া নয়। তবে এর সঙ্গে মানানসই দোয়া কুরআন নিজের ভাষাতেই দিয়েছে। ৩:৮ আয়াত: হে আমাদের রব, হেদায়াত দেওয়ার পর আমাদের অন্তরগুলোকে বাঁকা করে দিও না, আর তোমার কাছ থেকে আমাদের রহমত দাও। নিশ্চয়ই তুমি মহান দাতা। এ আয়াত যে দুটি জিনিস হারানোর কথা বলে, দোয়াটি ঠিক সেই দুটিই চায়। হেদায়াতের পর সোজা থাকা অন্তর, আর তাঁর রহমত। উপরের প্রতিটি তাফসীর বলেছে, লা‘নতপ্রাপ্তদের দূরে সরানো হয় এই রহমত থেকেই।"
          },
          {
            "en": "When I read this verse, did I think first of someone else? Of the four traits in the hadith, which did I meet in myself this week: a trust handled loosely, a word that was not true, an agreement I bent, a quarrel in which I went too far? And 9:67 says they forgot Allah. Which part of my remembrance has thinned without my ever deciding to let it go, and when did I last notice it was gone?",
            "bn": "এ আয়াত পড়ার সময় আমার মনে কি প্রথমে অন্য কারও কথা এসেছিল? হাদীসের চারটি স্বভাবের কোনটি এ সপ্তাহে নিজের মধ্যে দেখেছি? আলগাভাবে সামলানো কোনো আমানত, সত্য নয় এমন কোনো কথা, বাঁকিয়ে ফেলা কোনো চুক্তি, নাকি এমন ঝগড়া যেখানে সীমা ছাড়িয়েছি? ৯:৬৭ আয়াত বলে, তারা আল্লাহকে ভুলে গেছে। আমার জিকিরের কোন অংশটা ছাড়ব বলে ঠিক না করেই পাতলা হয়ে গেছে? আর শেষ কবে খেয়াল করেছি যে সেটা আর নেই?"
          },
          {
            "en": "Two more. The verse names men and women each on their own account, so am I leaning on someone else's religion to carry mine? And the hadith says a trait stays until it is given up: which am I still keeping, and what is the first step to giving it up today, while the door that 4:146 describes is still open?",
            "bn": "আরও দুটি প্রশ্ন। আয়াত পুরুষ ও নারীকে আলাদা করে, প্রত্যেককে নিজের হিসাবে নাম ধরে ডেকেছে। তাহলে আমি কি নিজের দ্বীনের ভার অন্য কারও দ্বীনের ওপর চাপিয়ে রেখেছি? আর হাদীস বলে, স্বভাব থেকে যায় যতক্ষণ না তা ছাড়া হয়। কোন স্বভাবটা আমি এখনো ধরে রেখেছি? ৪:১৪৬ আয়াত যে দরজার কথা বলে তা খোলা থাকতে থাকতেই আজ সেটা ছাড়ার প্রথম ধাপ কী হবে?"
          }
        ]
      }
    ]
  },
  "9:70": {
    "sections": [
      {
        "h": {
          "en": "A Question, Not a Story",
          "bn": "প্রশ্ন, গল্প নয়"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan and this verse is put as a question to people who already have the answer. At-Tabari names them: has there not come to these hypocrites, who conceal disbelief in Allah and forbid faith in Him and in His Messenger ﷺ, the news of the nations before them, when they disobeyed Our messengers and opposed Our command, and what befell them of Our punishment? 9:69 has just told them their own conduct resembles the conduct of those people, and 9:71 will turn to the believers instead.",
            "bn": "সূরা তাওবা মাদানী। এ আয়াত একটি প্রশ্ন, আর তা করা হচ্ছে এমন লোকদের, যাদের জবাব আগে থেকেই জানা। তাবারী তাদের পরিচয় বলে দেন: এ মুনাফিকদের কাছে কি তাদের আগের জাতিগুলোর খবর পৌঁছায়নি? এরা তো আল্লাহর প্রতি কুফর গোপন রাখে, আর আল্লাহ ও তাঁর রাসূলের ﷺ প্রতি ঈমান আনতে নিষেধ করে। সেই জাতিগুলো যখন আমার রাসূলদের অবাধ্য হলো আর আমার হুকুমের বিরোধিতা করল, তখন আমার কোন শাস্তি তাদের উপর নেমে এসেছিল? ৯:৬৯ আয়াত এইমাত্র তাদের বলেছে, তাদের আচরণ ঠিক ওই লোকদেরই মতো; আর ৯:৭১ আয়াত মুখ ফেরাবে মু'মিনদের দিকে।"
          },
          {
            "en": "At-Tabari then reads the list as Allah's own rhetorical questions, supplying for each people the punishment the Quran records elsewhere. The people of Nuh, when they belied My messenger and opposed My command, did I not drown them in the flood? And Ad, when they disobeyed My messenger Hud, did I not destroy them with a furious howling wind? And Thamud, when they disobeyed My messenger Salih, did I not destroy them with the earthquake and leave them lifeless in their courtyards? And the people of Ibrahim, did I not strip them of the blessing and destroy their king?",
            "bn": "এরপর তাবারী তালিকাটিকে আল্লাহর নিজের প্রশ্ন হিসেবে পড়েন, আর প্রতিটি জাতির সঙ্গে জুড়ে দেন সেই শাস্তি, যার কথা কুরআন অন্য জায়গায় বলেছে। নূহের জাতি যখন আমার রাসূলকে মিথ্যাবাদী বলল আর আমার হুকুমের বিরোধিতা করল, আমি কি তাদের প্লাবনে ডুবিয়ে দিইনি? আদ যখন আমার রাসূল হূদের অবাধ্য হলো, আমি কি তাদের প্রচণ্ড গর্জনের ঝড়ে ধ্বংস করিনি? সামূদ যখন আমার রাসূল সালিহের অবাধ্য হলো, আমি কি তাদের ভূমিকম্পে ধ্বংস করে নিজেদের আঙিনায় নিথর ফেলে রাখিনি? আর ইবরাহীমের জাতি, আমি কি তাদের নিয়ামত কেড়ে নিইনি, তাদের রাজাকে ধ্বংস করিনি?"
          }
        ]
      },
      {
        "h": {
          "en": "Six Peoples, One Charge",
          "bn": "ছয় জাতি, এক অভিযোগ"
        },
        "p": [
          {
            "en": "The six are the people of Nuh (AS), Ad, Thamud, the people of Ibrahim (AS), the dwellers of Madyan and the overturned towns, which as-Sa'di identifies as the towns of the people of Lut (AS). Ibn Kathir goes through the same list with the same events, adding that Ad perished with the barren wind when they rejected Hud (AS), that Thamud were overtaken when they denied Salih (AS) and killed the camel, and that the dwellers of Madyan were the people of Shu'ayb (AS).",
            "bn": "ছয়টি জাতি হলো: নূহের (আঃ) জাতি, আদ, সামূদ, ইবরাহীমের (আঃ) জাতি, মাদয়্যানের অধিবাসী আর উল্টে দেওয়া জনপদগুলো; সা'দী শেষেরটিকে লূতের (আঃ) জাতির জনপদ বলে চিহ্নিত করেন। ইবনু কাসীরও একই তালিকা ধরে একই ঘটনাগুলো বলেন, সঙ্গে যোগ করেন: আদ হূদকে (আঃ) প্রত্যাখ্যান করলে বন্ধ্যা বাতাসে ধ্বংস হয়; সামূদ সালিহকে (আঃ) মিথ্যাবাদী বলে উটনীটিকে মেরে ফেললে শাস্তি তাদের পাকড়াও করে; আর মাদয়্যানের অধিবাসীরা ছিল শুআইবের (আঃ) জাতি।"
          },
          {
            "en": "A small difference of wording sits inside that agreement. At-Tabari names the earthquake for Thamud, which is what 7:78 records, while Ibn Kathir names the cry, which is what 11:67 records of the same people. Both words are in the Quran of them, so neither commentator has strayed; each has reached for a different verse. The article notes it rather than resolving it, because the difference is a reminder that these accounts are distributed across surahs and are meant to be read together.",
            "bn": "এ ঐকমত্যের ভেতরেও শব্দের একটা ছোট পার্থক্য আছে। তাবারী সামূদের শাস্তি হিসেবে ভূমিকম্পের কথা বলেন, যা ৭:৭৮ আয়াতে আছে; আর ইবনু কাসীর বলেন বিকট আওয়াজের কথা, যা একই জাতি সম্পর্কে ১১:৬৭ আয়াতে আছে। কুরআনে তাদের ব্যাপারে দুটি শব্দই এসেছে, তাই কোনো মুফাসসিরই ভুল করেননি; দুজন শুধু দুটি আলাদা আয়াতের দিকে হাত বাড়িয়েছেন। এ লেখা পার্থক্যটা মেটাতে যায়নি, শুধু খেয়াল করিয়ে দিচ্ছে। কারণ এ পার্থক্য মনে করিয়ে দেয়, এসব বিবরণ নানা সূরায় ছড়িয়ে আছে, আর সেগুলো মিলিয়ে পড়ার জন্যই।"
          },
          {
            "en": "Then one clause covers all six: their messengers came to them with clear proofs. As-Sa'di glosses the proofs as the truth made plain and evident, clarifying the realities of things, and says simply that they denied them, so what Allah has related to us came upon them. The indictment is not that nobody told them. It is that the telling arrived, with evidence attached, and was refused, and the punishment followed the refusal rather than the ignorance.",
            "bn": "তারপর একটি কথাতেই ছয়টি জাতি এসে যায়: তাদের রাসূলগণ তাদের কাছে স্পষ্ট প্রমাণ নিয়ে এসেছিলেন। সা'দী এ প্রমাণের ব্যাখ্যা দেন খোলাখুলি, সুস্পষ্ট সত্য হিসেবে, যা সব কিছুর আসল রূপ পরিষ্কার করে দেয়। তিনি সোজা বলেন, তারা তা মিথ্যা বলে উড়িয়ে দিল, তাই আল্লাহ আমাদের যা জানিয়েছেন, তা-ই তাদের উপর নেমে এল। অভিযোগ এটা নয় যে কেউ তাদের জানায়নি। অভিযোগ হলো, খবর পৌঁছেছিল, সঙ্গে প্রমাণও ছিল, তবু তারা তা প্রত্যাখ্যান করেছে। আর শাস্তি এসেছে না জানার কারণে নয়, এই প্রত্যাখ্যানের কারণে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enjoyment, and Plunging",
          "bn": "ভোগ আর ডুবে থাকা"
        },
        "p": [
          {
            "en": "As-Sa'di treats 9:69 and our verse as one unit and reads the resemblance in detail. Your deeds resemble their deeds, he writes: you enjoyed your portion of the world, taking it by way of pleasure and appetite while turning away from what was intended by it, and you used it to help you to disobey Allah, and your aspiration and your will did not travel beyond the blessings you were given. Then the second half of the resemblance: and you plunged into falsehood and argued with falsehood in order to refute the truth with it.",
            "bn": "সা'দী ৯:৬৯ আর আমাদের আয়াতকে একসঙ্গে ধরেন, আর মিলটা খুঁটিয়ে দেখান। তিনি লেখেন, তোমাদের কাজ তাদের কাজেরই মতো: তোমরা দুনিয়ায় নিজেদের ভাগ ভোগ করেছ, নিয়েছ শুধু মজা আর প্রবৃত্তির টানে, অথচ এ দিয়ে আসলে যা উদ্দেশ্য ছিল, তা থেকে মুখ ফিরিয়ে রেখেছ। তোমরা এগুলো কাজে লাগিয়েছ আল্লাহর নাফরমানিতে, আর যে নিয়ামত পেয়েছ, তোমাদের আকাঙ্ক্ষা ও ইচ্ছা তার বাইরে আর কোথাও যায়নি। এরপর মিলের দ্বিতীয় অর্ধেক: তোমরা বাতিলে ডুবে থেকেছ, আর বাতিল দিয়ে তর্ক করেছ, যাতে সত্যকে নাকচ করা যায়।"
          },
          {
            "en": "He sums those two into a description of a whole civilisation: so these are their deeds and their knowledge, enjoyment of a portion and plunging into falsehood. Then he draws the believers' version of both, which is the useful half. They too enjoy their portion of what they were given, but by way of using it to help them to Allah's obedience; and their knowledge is the knowledge of the messengers, which is arriving at certainty in the high objectives, and arguing with the truth in order to refute falsehood.",
            "bn": "এ দুটি মিলিয়ে তিনি গোটা একটা সভ্যতার ছবি আঁকেন: এই হলো তাদের আমল আর তাদের ইলম, নিজেদের ভাগ ভোগ করা আর বাতিলে ডুবে থাকা। তারপর তিনি দুটোরই মু'মিন-রূপটা দেখান, আর কাজের অর্ধেক এটাই। মু'মিনরাও তাদের যা দেওয়া হয়েছে, তার ভাগ ভোগ করে, তবে তা কাজে লাগায় আল্লাহর আনুগত্যে। আর তাদের ইলম হলো রাসূলদের ইলম: মহান লক্ষ্যগুলো সম্পর্কে নিশ্চিত বিশ্বাসে পৌঁছানো, আর সত্য দিয়ে তর্ক করা, যাতে বাতিল নাকচ হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Wronged Whom",
          "bn": "কে কার উপর যুলম করল"
        },
        "p": [
          {
            "en": "The last clause closes the only exit left, and it closes it from the wrong side. Allah would never have wronged them, but they were wronging themselves. As-Sa'di ties the first half to the punishment: it was not injustice when He brought upon them what He brought. The sentence does not soften the destruction; it reassigns the authorship of it, and it does so in the imperfect tense, so that the wronging of themselves is described as something they kept doing rather than something they did once.",
            "bn": "শেষ কথাটি বেরোনোর শেষ পথটাও বন্ধ করে দেয়, আর বন্ধ করে উল্টো দিক থেকে। আল্লাহ তাদের প্রতি যুলম করার নন, বরং তারাই নিজেদের প্রতি যুলম করছিল। সা'দী প্রথম অংশটি শাস্তির সঙ্গে জুড়ে দেন: তিনি তাদের উপর যা নামিয়েছেন, তা অন্যায় ছিল না। বাক্যটি ধ্বংসকে নরম করে না; শুধু এর দায় কার, তা নতুন করে ঠিক করে দেয়। আর তা বলে মুদারি, অর্থাৎ চলমান কালে, যাতে বোঝা যায়, নিজেদের উপর যুলম তারা একবার করেনি, করেই চলছিল।"
          },
          {
            "en": "10:44 states the same principle without a single name attached to it: indeed Allah does not wrong the people at all, but it is the people who are wronging themselves. Putting the general rule beside the roll-call is what makes the verse usable, because the six were not chosen for being worse than everyone. They were chosen for being known. 30:9 makes the same move with travel instead of news, telling them to go and look at how the end of those before them was.",
            "bn": "১০:৪৪ আয়াত একই নীতি বলে, কোনো জাতির নাম না নিয়েই: নিশ্চয়ই আল্লাহ মানুষের প্রতি বিন্দুমাত্র যুলম করেন না, বরং মানুষই নিজেদের প্রতি যুলম করে। সাধারণ নিয়মটি নামের তালিকার পাশে রাখলেই আয়াতটি কাজে লাগানোর মতো হয়ে ওঠে। কারণ ওই ছয় জাতিকে বাছা হয়নি তারা সবার চেয়ে খারাপ ছিল বলে; বাছা হয়েছে তারা পরিচিত ছিল বলে। ৩০:৯ আয়াতও একই কাজ করে, তবে খবরের বদলে ভ্রমণ দিয়ে: তাদের বলে গিয়ে দেখে আসতে, তাদের আগের লোকদের পরিণাম কেমন হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Module's Own Index",
          "bn": "এ মডিউলেরই সূচিপত্র"
        },
        "p": [
          {
            "en": "Three of the six peoples have their own entries in this module, and the verse works as an index to them. Hud (AS) addressing Ad stands at 7:65; Salih (AS) addressing Thamud at 7:73 and 7:74, with his parting words at 7:79; Shu'ayb (AS) sent to Madyan at 7:85, and the earthquake that seized his people at 7:91. Read in that order, our verse is a list of chapter headings for accounts a reader of this module has already been given in full.",
            "bn": "ছয় জাতির তিনটির আলাদা আলোচনা এ মডিউলেই আছে, আর আয়াতটি যেন সেগুলোর সূচিপত্র। আদের উদ্দেশে হূদের (আঃ) কথা আছে ৭:৬৫ আয়াতে; সামূদের উদ্দেশে সালিহের (আঃ) কথা ৭:৭৩ আর ৭:৭৪ আয়াতে, আর তাঁর বিদায়ী কথা ৭:৭৯ আয়াতে; মাদয়্যানে শুআইবকে (আঃ) পাঠানোর কথা ৭:৮৫ আয়াতে, আর যে ভূমিকম্প তাঁর জাতিকে পাকড়াও করল তার কথা ৭:৯১ আয়াতে। এ ক্রমে পড়লে আমাদের আয়াত হয়ে দাঁড়ায় কয়েকটি অধ্যায়ের শিরোনাম, যেগুলোর পুরো বিবরণ এ মডিউলের পাঠক আগেই পেয়ে গেছেন।"
          },
          {
            "en": "That is not a coincidence of arrangement but the verse's own method. It does not retell any of the six stories; it assumes them and asks a question about what was done with them. A reader who has the accounts and draws nothing from them is in exactly the position the verse describes, which is a more uncomfortable place to stand than ignorance would be. The hypocrites of Madinah were not short of information either, and that is what the question at the head of the verse is for.",
            "bn": "এটা সাজানোর কোনো কাকতালীয় ব্যাপার নয়, এটাই আয়াতের নিজস্ব ধরন। আয়াত ছয়টি কাহিনির একটিও নতুন করে বলে না; ধরে নেয় সেগুলো জানা, আর প্রশ্ন তোলে: সেগুলো জেনে কী করা হলো? যে পাঠকের কাছে বিবরণগুলো আছে, অথচ তা থেকে কিছুই নেন না, তিনি ঠিক সেই অবস্থায় আছেন, যার কথা আয়াত বলছে। আর এ অবস্থা না জানার চেয়েও বেশি অস্বস্তির। মাদীনার মুনাফিকদেরও খবরের অভাব ছিল না; আয়াতের শুরুর প্রশ্নটা ঠিক এজন্যই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading Ruins Properly",
          "bn": "ধ্বংসের কাহিনি ঠিকভাবে পড়া"
        },
        "p": [
          {
            "en": "The practical use of a verse like this is narrow and it is not the obvious one. It is not an invitation to identify which modern people resemble Ad or Thamud; the verse is addressed to men who were being warned, not equipped to warn others, and its final clause puts the wronging inside the people themselves rather than in a category anybody can assign from outside.",
            "bn": "এ ধরনের আয়াতের ব্যবহারিক শিক্ষা সীমিত, আর তা প্রথমেই যা মনে আসে, সেটা নয়। আয়াতটি এই আমন্ত্রণ নয় যে আজকের কোন জাতি আদ বা সামূদের মতো, তা খুঁজে বের করতে হবে। আয়াত বলা হয়েছিল এমন লোকদের, যাদের সতর্ক করা হচ্ছিল; অন্যদের সতর্ক করার অস্ত্র তাদের হাতে তুলে দেওয়া হচ্ছিল না। আর এর শেষ কথাটি যুলমকে রাখে মানুষের নিজের ভেতরেই, এমন কোনো শ্রেণিতে নয়, যাতে বাইরে থেকে যে কেউ কাউকে বসিয়ে দিতে পারে।"
          },
          {
            "en": "What it does hand over is a test for reading. As-Sa'di's two columns, enjoyment of a portion and plunging into falsehood against using a portion for obedience and arguing with the truth, can be applied to a week without naming a nation. And the question the verse actually asks is answerable: what have I been told clearly enough that not knowing is no longer available to me, and what have I done since I was told?",
            "bn": "আয়াত যা হাতে তুলে দেয়, তা হলো পড়ার একটা কষ্টিপাথর। সা'দীর সেই দুই কলাম, একদিকে নিজের ভাগ ভোগ করা আর বাতিলে ডুবে থাকা, অন্যদিকে ভাগটা আনুগত্যে লাগানো আর সত্য দিয়ে তর্ক করা, কোনো জাতির নাম না নিয়েই নিজের এক সপ্তাহের উপর মিলিয়ে দেখা যায়। আর আয়াত আসলে যে প্রশ্ন করে, তার জবাব দেওয়া যায়: কোন কথা আমাকে এত স্পষ্ট করে বলা হয়েছে যে না জানার অজুহাত আর আমার নেই? আর জানার পর থেকে আমি কী করেছি?"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Against Repeating It",
          "bn": "একই ভুল না করার দোয়া"
        },
        "p": [
          {
            "en": "The verse carries no supplication and its closing clause is a verdict, so what belongs here is the thing the verse leaves a reader wanting: not to be among those who had the news. The Quran's nearest wording for that is in the general rule at 10:44, said as a reminder rather than a request, that Allah does not wrong people at all, which turns every complaint about one's own situation back to its source.",
            "bn": "আয়াতে কোনো দোয়া নেই, আর এর শেষ কথাটি একটি রায়। তাই এখানে মানায় সেই চাওয়া, যা আয়াত পাঠকের মনে জাগিয়ে রেখে যায়: যাদের কাছে খবর পৌঁছেছিল, তাদের দলে না পড়া। কুরআনে এর সবচেয়ে কাছের শব্দ ১০:৪৪ আয়াতের সাধারণ নিয়মটিতে: আল্লাহ মানুষের প্রতি কোনো যুলমই করেন না। এটা বলা হবে চাওয়া হিসেবে নয়, নিজেকে মনে করিয়ে দেওয়ার জন্য; আর এ কথা নিজের অবস্থা নিয়ে প্রতিটি অভিযোগকে তার আসল উৎসের দিকে ফিরিয়ে দেয়।"
          },
          {
            "en": "A sentence in this verse's own vocabulary can be added and claimed as no more than that: O Allah, You sent their messengers with clear proofs and the news reached me too, so do not let me be counted among those who had it and did nothing. It is assembled from the verse's middle clause and its closing one, and it is not a Sunnah du'a. The wording of 10:44 is the safer of the two and shorter to keep.",
            "bn": "এ আয়াতেরই শব্দ দিয়ে একটি বাক্য যোগ করা যায়, তবে এর বেশি কোনো দাবি ছাড়া: হে আল্লাহ, আপনি তাদের রাসূলদের স্পষ্ট প্রমাণ দিয়ে পাঠিয়েছিলেন, আর সেই খবর আমার কাছেও পৌঁছেছে; তাই আমাকে তাদের দলে গণ্য করবেন না, যাদের কাছে খবর ছিল অথচ তারা কিছুই করেনি। বাক্যটি আয়াতের মাঝের কথা আর শেষের কথা মিলিয়ে বানানো; এটি সুন্নাহর দোয়া নয়। দুটোর মধ্যে ১০:৪৪ আয়াতের শব্দগুলোই বেশি নিরাপদ, আর ছোট বলে মনে রাখাও সহজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About the News",
          "bn": "খবরটি নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "The charge here is not ignorance but refusal after evidence, so what have I been told clearly enough that not knowing is no longer available to me? Six histories are listed as though reading them were the point: which account of somebody else's ruin have I read and filed away without applying a single thing from it? And the verse says Allah did not wrong them, so when something goes badly for me, where does my mind go first to place the blame?",
            "bn": "এখানে অভিযোগ না জানার নয়, প্রমাণ পাওয়ার পরও প্রত্যাখ্যানের। তাহলে কোন কথা আমাকে এত স্পষ্ট করে বলা হয়েছে যে না জানার অজুহাত আর আমার নেই? ছয়টি ইতিহাস তালিকা করে দেওয়া হয়েছে, যেন পড়াটাই আসল কাজ: অন্যের ধ্বংসের কোন বিবরণ আমি পড়ে তুলে রেখেছি, অথচ তা থেকে একটা জিনিসও কাজে লাগাইনি? আর আয়াত বলে, আল্লাহ তাদের প্রতি যুলম করেননি। তাহলে আমার কিছু খারাপ হলে দোষ চাপাতে আমার মন প্রথমে কোন দিকে যায়?"
          },
          {
            "en": "Two more. The six were stronger and wealthier than the people being warned with their story, so what am I counting on that they had more of? And these were people who had the news in their hands: what do I already know about the end of a road I am still walking along, and what would it take for me to treat that knowledge as news rather than as history?",
            "bn": "আরও দুটি। যাদের এ কাহিনি শুনিয়ে সতর্ক করা হচ্ছিল, ওই ছয় জাতি তাদের চেয়ে বেশি শক্তিশালী আর বেশি ধনী ছিল। তাহলে আমি কীসের ভরসায় আছি, যা তাদের আরও বেশি ছিল? আর এরা ছিল এমন লোক, যাদের হাতে খবর ছিল: যে পথে আমি এখনো হাঁটছি, তার শেষে কী আছে, তা আমি আগে থেকেই কতটা জানি? আর সেই জানাকে ইতিহাস হিসেবে নয়, নিজের জন্য খবর হিসেবে নিতে আমার কী লাগবে?"
          }
        ]
      }
    ]
  },
  "9:72": {
    "sections": [
      {
        "h": {
          "en": "The Promise After the Portrait",
          "bn": "ছবির পরে ওয়াদা"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan, and this verse pays out what the verse before it described. 9:71 had named the believing men and the believing women as allies of one another and listed what they do: enjoin right, forbid wrong, establish the prayer, give the zakah, obey Allah and His Messenger ﷺ, and it closed by saying Allah will have mercy upon them. Our verse then states what the mercy consists of, and 9:73 turns away to a different address altogether.",
            "bn": "সূরা তাওবা মাদানী। আগের আয়াত যাদের বর্ণনা দিয়েছিল, এ আয়াত তাদের প্রাপ্যটা বুঝিয়ে দেয়। ৯:৭১ আয়াত মু'মিন পুরুষ আর মু'মিন নারীদের একে অন্যের বন্ধু বলেছিল, আর তারা কী করে তার তালিকা দিয়েছিল: ভালো কাজের আদেশ দেয়, মন্দ কাজে নিষেধ করে, নামাজ কায়েম করে, যাকাত দেয়, আল্লাহ ও তাঁর রাসূলের ﷺ আনুগত্য করে। শেষে বলেছিল, আল্লাহ তাদের প্রতি রহমত করবেন। আমাদের আয়াত বলে দেয়, সেই রহমত কী কী নিয়ে; আর ৯:৭৩ আয়াত সম্পূর্ণ ভিন্ন এক সম্বোধনে চলে যায়।"
          },
          {
            "en": "Both verses name the two groups separately, so within two verses the believing men and the believing women are addressed twice by name, once for what they do and once for what they are promised. At-Tabari glosses the opening without drawing attention to it, that Allah promised those who affirmed Allah and His Messenger ﷺ and acknowledged Him and what came with him, of the men and the women. Nothing in the reward is differentiated between them, and no separate promise is made to either, which is worth noticing in a surah otherwise busy with distinguishing one group of people from another.",
            "bn": "দুটি আয়াতেই দুই দলের নাম আলাদা করে এসেছে। ফলে দুই আয়াতের মধ্যে মু'মিন পুরুষ আর মু'মিন নারীদের নাম ধরে দুবার ডাকা হয়েছে: একবার তারা কী করে সে কথায়, আরেকবার তাদের কী ওয়াদা দেওয়া হয়েছে সে কথায়। তাবারী শুরুর অংশের ব্যাখ্যা দেন বিষয়টির দিকে আলাদা করে দৃষ্টি না টেনেই: আল্লাহ ওয়াদা দিয়েছেন পুরুষ ও নারীদের মধ্যে তাদের, যারা আল্লাহ ও তাঁর রাসূলকে ﷺ সত্য বলে মেনেছে, আর তাঁকে ও তাঁর আনা বিষয়কে স্বীকার করেছে। পুরস্কারে তাদের মধ্যে কোনো পার্থক্য করা হয়নি, কারও জন্য আলাদা ওয়াদাও নেই। এমন এক সূরায় এটা খেয়াল করার মতো, যে সূরা বাকি সব জায়গায় এক দলকে আরেক দল থেকে আলাদা করতেই ব্যস্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivers, Dwellings, and Adn",
          "bn": "নদী, বাসগৃহ আর আদন"
        },
        "p": [
          {
            "en": "At-Tabari takes the three promises in order. Gardens beneath which rivers flow he renders as orchards with the rivers running beneath their trees. Abiding therein he glosses as remaining in them for ever, settled, their bliss neither departing from them nor perishing. And good dwellings he reads plainly as houses which they inhabit, good ones. The adjective is the one worth noticing, since the verse does not say large or many.",
            "bn": "তাবারী তিনটি ওয়াদা ক্রমানুসারে ব্যাখ্যা করেন। যার নিচ দিয়ে নদী বয়ে যায় এমন জান্নাত, এর অর্থ তিনি করেন: এমন বাগান, যার গাছের নিচ দিয়ে নদী বয়ে চলে। সেখানে চিরকাল থাকবে, এর ব্যাখ্যায় বলেন: তারা সেখানে চিরদিন থিতু হয়ে থাকবে; সেখানকার নিয়ামত তাদের ছেড়ে যাবে না, ফুরিয়েও যাবে না। আর উত্তম বাসগৃহের অর্থ তিনি সরলভাবেই করেন: এমন ঘর, যেখানে তারা বাস করবে, উত্তম ঘর। বিশেষণটাই খেয়াল করার মতো, কারণ আয়াত বড় বা অনেক বলেনি।"
          },
          {
            "en": "As-Sa'di supplies what the goodness consists of, and his description is of an interior rather than a landscape: they have been adorned and beautified and prepared for Allah's God-fearing servants, their sight is good and their lodging and resting place are good, and they gather what no wisher could wish beyond. He adds that Allah has prepared chambers of the utmost purity and beauty, whose outside is seen from within and whose inside is seen from without, and then names the effect: dwellings such that souls settle to them, hearts incline to them and spirits long for them.",
            "bn": "এ উত্তমতা কীসে, তা বলে দেন সা'দী; আর তাঁর বর্ণনা কোনো প্রাকৃতিক দৃশ্যের নয়, ঘরের ভেতরের। সেগুলো আল্লাহর মুত্তাকী বান্দাদের জন্য সাজানো, সুন্দর করে তৈরি। দেখতে সুন্দর, থাকার আর বিশ্রামের জায়গা হিসেবেও উত্তম; সেখানে এমন সব কিছু জমা আছে, যার চেয়ে বেশি কেউ চাইতেও পারে না। তিনি আরও বলেন, আল্লাহ সেখানে চূড়ান্ত স্বচ্ছ আর সুন্দর কামরা তৈরি করে রেখেছেন, যার বাইরেটা ভেতর থেকে দেখা যায়, আর ভেতরটা বাইরে থেকে। তারপর তিনি এর প্রভাবের কথা বলেন: এমন বাসগৃহ, যেখানে প্রাণ শান্তি পায়, অন্তর ঝুঁকে পড়ে, রুহ ব্যাকুল হয়ে থাকে।"
          },
          {
            "en": "The last phrase of the promise is a place-name that is also a condition. Gardens of Adn, as-Sa'di says, means a residence they do not depart from and do not move away from. Set beside the abiding already promised earlier in the verse, the repetition is doing something: first the people are said not to leave, then the place is described as one nobody leaves. The permanence is stated from both ends.",
            "bn": "ওয়াদার শেষ শব্দটি একটি জায়গার নাম, আবার একই সঙ্গে একটি অবস্থার বর্ণনাও। সা'দী বলেন, জান্নাতু আদন মানে এমন আবাস, যেখান থেকে তারা বের হবে না, অন্য কোথাও সরেও যাবে না। আয়াতের শুরুতে চিরকাল থাকার যে ওয়াদা এসেছে, তার পাশে রাখলে এ পুনরাবৃত্তির একটা অর্থ দাঁড়ায়: প্রথমে বলা হলো, মানুষগুলো সেখান থেকে যাবে না; তারপর জায়গাটিকেই বলা হলো এমন জায়গা, যেখান থেকে কেউ যায় না। স্থায়িত্বের কথা বলা হয়েছে দুই দিক থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two of Silver, Two of Gold",
          "bn": "দুটি রুপার, দুটি সোনার"
        },
        "p": [
          {
            "en": "Ibn Kathir brings the Sahih material for the dwellings, and the hadith he chooses ends where this verse ends. Sahih al-Bukhari 4878 preserves from Abdullah ibn Qays (RA) that the Prophet ﷺ said: two gardens whose utensils and contents are of silver, and two other gardens whose utensils and contents are of gold. The narration then adds that nothing stands between the people and looking at their Lord except the curtain of Majesty over His Face, in the garden of Adn, which is the place our verse has just named.",
            "bn": "বাসগৃহের ব্যাপারে ইবনু কাসীর সহীহ বর্ণনা আনেন, আর তাঁর বেছে নেওয়া হাদিসটি শেষ হয় ঠিক সেখানে, যেখানে এ আয়াত শেষ হয়। সহীহ বুখারীর ৪৮৭৮ নম্বর হাদিসে আবদুল্লাহ ইবনু কায়স (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: দুটি জান্নাত, যার পাত্র ও ভেতরের সব কিছু রুপার; আর অন্য দুটি জান্নাত, যার পাত্র ও ভেতরের সব কিছু সোনার। বর্ণনাটিতে এরপর আছে, আদন জান্নাতে জান্নাতিদের আর তাদের রবের দর্শনের মাঝে তাঁর চেহারার উপর মহিমার পর্দা ছাড়া আর কিছুই থাকবে না। আর এ জায়গাটির নামই আমাদের আয়াত এইমাত্র নিয়েছে।"
          },
          {
            "en": "Ibn Kathir also narrates from the same Companion a description of a tent of one hollowed pearl, and that material is left here as his citation without a number, since it was not checked. At-Tabari carries a longer description of the dwellings too, from al-Hasan from Imran ibn Husayn (RA) and Abu Hurayrah (RA), but its chain runs through Jasr, and since its grading could not be confirmed it is left aside rather than passed on. The Sahih wording says enough on its own, and it says it in the direction the verse is already going, which the longer descriptions do not.",
            "bn": "একই সাহাবী থেকে ইবনু কাসীর ভেতর-ফাঁপা একটি মুক্তার তাঁবুর বর্ণনাও আনেন। সে বর্ণনা এখানে শুধু তাঁর উদ্ধৃতি হিসেবেই রইল, কোনো নম্বর ছাড়া, কারণ তা যাচাই করা হয়নি। তাবারীও বাসগৃহের আরও লম্বা একটি বর্ণনা আনেন, হাসান থেকে, ইমরান ইবনু হুসাইন (রাঃ) ও আবূ হুরাইরা (রাঃ) সূত্রে। কিন্তু এর সনদ জাসরের মধ্য দিয়ে গেছে, আর এর মান নিশ্চিত করা যায়নি বলে তা এখানে আনা হলো না। সহীহ বর্ণনাটুকুই যথেষ্ট, আর আয়াত যেদিকে এগোচ্ছে, সেটাও সেদিকেই কথা বলে; লম্বা বর্ণনাগুলো তা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Greater Than All of It",
          "bn": "এ সবের চেয়ে বড়"
        },
        "p": [
          {
            "en": "The clause that reorders the verse is four words long: and approval from Allah is greater. As-Sa'di reads greater as greater than the delight they are already in, and gives two reasons for it. The first is that their delight itself is not made sweet except by the sight of their Lord and His approval upon them. The second is that this was the goal the worshippers were aiming at all along and the end toward which those who loved Him were travelling.",
            "bn": "যে কথাটি আয়াতের পুরো ক্রম বদলে দেয়, তা মাত্র চার শব্দের: আর আল্লাহর সন্তুষ্টি এ সবের চেয়ে বড়। সা'দী বড় মানে বোঝেন, তারা যে নিয়ামতের মধ্যে আছে তার চেয়েও বড়; আর এর দুটি কারণ দেন। এক, তাদের সেই নিয়ামতই মধুর হয় না, যতক্ষণ না তারা নিজেদের রবকে দেখে আর তাঁর সন্তুষ্টি তাদের উপর নেমে আসে। দুই, ইবাদতকারীরা শুরু থেকে এ লক্ষ্যই সামনে রেখেছিল, আর যারা তাঁকে ভালোবাসত, তারা এ গন্তব্যের দিকেই পথ চলছিল।"
          },
          {
            "en": "His conclusion is put as a comparison of two things that are not usually compared: so the good pleasure of the Lord of the earth and the heavens is greater than the delight of the Gardens. And the verse's own last words agree, calling that, and not the gardens listed before it, the great attainment. As-Sa'di explains the phrase as their having obtained every sought thing and had every feared thing removed from them, so that all their affairs turned out good.",
            "bn": "তাঁর উপসংহারটি এমন দুটি জিনিসের তুলনা, যাদের সাধারণত পাশাপাশি রাখা হয় না: জমিন ও আসমানের রবের সন্তুষ্টি জান্নাতের নিয়ামতের চেয়েও বড়। আয়াতের নিজের শেষ কথাও তাই বলে: আগে যে জান্নাতগুলোর কথা এসেছে সেগুলোকে নয়, এ সন্তুষ্টিকেই মহাসফলতা বলে। সা'দী এর ব্যাখ্যায় বলেন, তারা চাওয়ার সব কিছু পেয়ে গেছে, ভয়ের সব কিছু তাদের থেকে দূর করে দেওয়া হয়েছে, তাই তাদের সব বিষয়ই সুন্দর হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses With the Same Promise",
          "bn": "একই ওয়াদার আয়াত"
        },
        "p": [
          {
            "en": "61:12 carries almost this verse's own words, forgiveness and gardens beneath which rivers flow and pleasant dwellings in gardens of perpetual residence, and ends on the same phrase, that is the great attainment. What it does not carry is the clause about approval, which is what makes our verse the fuller of the two. 98:8 supplies the other half from the other side: Allah being pleased with them and they with Him, so that the approval is described as mutual.",
            "bn": "৬১:১২ আয়াতে প্রায় এ আয়াতেরই শব্দগুলো আছে: মাগফিরাত, এমন জান্নাত যার নিচ দিয়ে নদী বয়ে যায়, আর চিরস্থায়ী জান্নাতে উত্তম বাসগৃহ। শেষও হয়েছে একই কথায়, এটাই মহাসফলতা। তবে সেখানে সন্তুষ্টির কথাটি নেই, আর এ কারণেই দুটির মধ্যে আমাদের আয়াত বেশি পূর্ণ। ৯৮:৮ আয়াত অন্য দিক থেকে বাকি অর্ধেকটা জুড়ে দেয়: আল্লাহ তাদের প্রতি সন্তুষ্ট, তারাও তাঁর প্রতি সন্তুষ্ট; অর্থাৎ সন্তুষ্টি দুই দিক থেকেই।"
          },
          {
            "en": "5:119 says the same of the truthful on the Day when their truthfulness benefits them, and 57:12 shows the believing men and the believing women again, their light going before them, being given the good tidings of gardens in which they abide. Read across the four, the promise is always the same two things in the same order: a place described in detail, and then a relationship named as the greater part of it.",
            "bn": "৫:১১৯ আয়াত একই কথা বলে সত্যবাদীদের সম্পর্কে, সেই দিনের কথা, যেদিন তাদের সত্যবাদিতা তাদের উপকারে আসবে। আর ৫৭:১২ আয়াতে আবার মু'মিন পুরুষ আর মু'মিন নারীদের দেখা যায়: তাদের নূর তাদের সামনে সামনে চলছে, আর তাদের এমন জান্নাতের সুসংবাদ দেওয়া হচ্ছে, যেখানে তারা চিরকাল থাকবে। চারটি আয়াত মিলিয়ে পড়লে দেখা যায়, ওয়াদায় সবসময় একই দুটি জিনিস, একই ক্রমে: আগে একটি জায়গার খুঁটিনাটি বর্ণনা, তারপর একটি সম্পর্কের কথা, যাকে বলা হয় এর বড় অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "How You Picture Reward",
          "bn": "পুরস্কারকে আপনি কীভাবে কল্পনা করেন"
        },
        "p": [
          {
            "en": "The practical work of this verse is on the imagination rather than on the behaviour, because what a person is working toward shapes how he works. If the picture is only a place, then obedience becomes a price paid for an amenity, and the verse says plainly that the best of what is promised is not an amenity. As-Sa'di's reason is the useful one: the delight itself is not made sweet except by the sight of the Lord and His approval, so approval is not an extra on top of the gardens but the thing that makes them worth having.",
            "bn": "এ আয়াতের ব্যবহারিক কাজ আচরণের চেয়ে কল্পনার উপরেই বেশি, কারণ মানুষ কীসের জন্য খাটছে, সেটাই ঠিক করে দেয় সে কীভাবে খাটবে। ছবিটা যদি কেবল একটা জায়গার হয়, তবে আনুগত্য হয়ে দাঁড়ায় আরাম-আয়েশ কেনার দাম। অথচ আয়াত পরিষ্কার বলে দেয়, যা ওয়াদা করা হয়েছে তার সবচেয়ে ভালো অংশটি কোনো আরাম-আয়েশ নয়। সা'দীর কারণটাই এখানে কাজের: সেই নিয়ামতই মধুর হয় না, যতক্ষণ না রবের দর্শন মেলে আর তাঁর সন্তুষ্টি নামে। অর্থাৎ সন্তুষ্টি জান্নাতের উপর বাড়তি কিছু নয়; ওটাই জান্নাতকে পাওয়ার মতো করে তোলে।"
          },
          {
            "en": "The other thing to take is who is being promised. The believing men and the believing women are named separately in 9:71 and again in our verse, and nothing in the reward is divided between them; 57:12 does the same. It is worth noticing whom a reader leaves out when he pictures the people this promise is for, because the verse itself has already refused to leave anybody out.",
            "bn": "আরেকটি শিক্ষা হলো, ওয়াদা কাদের দেওয়া হচ্ছে। ৯:৭১ আয়াতে মু'মিন পুরুষ আর মু'মিন নারীদের নাম আলাদা করে এসেছে, আমাদের আয়াতেও আবার এসেছে, আর পুরস্কারের কিছুই তাদের মধ্যে ভাগ করা হয়নি; ৫৭:১২ আয়াতও তাই করে। এ ওয়াদা যাদের জন্য, তাদের ছবি মনে আঁকতে গিয়ে পাঠক কাদের বাদ দিয়ে ফেলেন, সেটা খেয়াল করার মতো। কারণ আয়াত নিজেই কাউকে বাদ দিতে রাজি হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for the Greater Part",
          "bn": "বড় অংশটাই চেয়ে নেওয়া"
        },
        "p": [
          {
            "en": "The verse is a promise rather than a supplication, and the prayer that fits it is one that asks for the part the verse calls greater. 98:8 gives the wording of that outcome, Allah being pleased with them and they with Him, and it attaches it to whoever feared his Lord. A believer who wants this verse's best gift is asking to be among the people that sentence describes, which is a different request from asking to be admitted.",
            "bn": "আয়াতটি দোয়া নয়, ওয়াদা। তাই এর সঙ্গে মানানসই দোয়া সেটিই, যা আয়াতের বড় বলা অংশটি চায়। সেই পরিণতির শব্দগুলো পাওয়া যায় ৯৮:৮ আয়াতে: আল্লাহ তাদের প্রতি সন্তুষ্ট, তারাও তাঁর প্রতি সন্তুষ্ট; আর আয়াত এ পরিণতি জুড়ে দেয় তার সঙ্গে, যে নিজের রবকে ভয় করে। যে মু'মিন এ আয়াতের সবচেয়ে ভালো দানটি চান, তিনি আসলে চাইছেন ওই বাক্যে যাদের কথা আছে তাদের একজন হতে; আর তা শুধু ভেতরে ঢুকতে চাওয়ার চেয়ে আলাদা এক চাওয়া।"
          },
          {
            "en": "A sentence in this verse's own vocabulary can be added and claimed as no more than that: O Allah, give me the gardens if You will, but give me Your approval, which You called greater. It is assembled from the verse's list and its own comparison, and it is not a Sunnah du'a. The wording of 98:8 is the safer of the two to carry, and it has the advantage of naming both sides of the pleasure rather than only the one being asked for.",
            "bn": "এ আয়াতেরই শব্দ দিয়ে একটি বাক্য যোগ করা যায়, তবে এর বেশি কোনো দাবি ছাড়া: হে আল্লাহ, আপনি চাইলে আমাকে জান্নাত দিন, তবে আমাকে আপনার সন্তুষ্টি দিন, যাকে আপনি বড় বলেছেন। বাক্যটি আয়াতের তালিকা আর আয়াতের নিজের তুলনা মিলিয়ে বানানো; এটি সুন্নাহর দোয়া নয়। দুটোর মধ্যে ৯৮:৮ আয়াতের শব্দগুলো মুখে রাখাই বেশি নিরাপদ। তার আরেকটা সুবিধা: সেখানে সন্তুষ্টির শুধু চাওয়া দিকটা নয়, দুই দিকেরই উল্লেখ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About the Greater",
          "bn": "বড় জিনিসটি নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "If I am honest, which part of this promise actually moves me, and which part does the verse call greater? The dwellings are described as good rather than as large, so what do I picture when I imagine being rewarded, and where did that picture come from? And approval is a relationship rather than a place: do I want Allah to be pleased with me, or do I mainly want to be let in?",
            "bn": "সত্যি করে বললে, এ ওয়াদার কোন অংশটা আমাকে আসলে টানে, আর আয়াত কোনটাকে বড় বলে? বাসগৃহগুলোকে বলা হয়েছে উত্তম, বড় নয়; তাহলে পুরস্কারের কথা ভাবলে আমার চোখে কী ভাসে, আর সে ছবি এল কোথা থেকে? আর সন্তুষ্টি কোনো জায়গা নয়, একটা সম্পর্ক: আমি কি চাই আল্লাহ আমার প্রতি সন্তুষ্ট হোন, নাকি মূলত শুধু ভেতরে ঢোকার অনুমতি চাই?"
          },
          {
            "en": "Two more. Both believing men and believing women are named, twice across two verses, with nothing in the reward divided between them: whom do I quietly leave out when I picture the people this promise is for? And the verse calls this the great attainment, so what am I currently calling success, and what would happen if I set my list beside this one?",
            "bn": "আরও দুটি। মু'মিন পুরুষ আর মু'মিন নারী দুজনেরই নাম এসেছে, দুই আয়াতে দুবার, আর পুরস্কারের কিছুই তাদের মধ্যে ভাগ করা হয়নি: এ ওয়াদা যাদের জন্য, তাদের কথা ভাবতে গিয়ে আমি চুপচাপ কাদের বাদ দিয়ে ফেলি? আর আয়াত একে বলে মহাসফলতা; তাহলে আমি এখন কাকে সফলতা বলি, আর নিজের তালিকাটা এর পাশে রাখলে কী দাঁড়াবে?"
          }
        ]
      }
    ]
  },
  "9:74": {
    "sections": [
      {
        "h": {
          "en": "An Oath Met With a Fact",
          "bn": "কসমের জবাবে একটি তথ্য"
        },
        "p": [
          {
            "en": "Yahlifuna billahi ma qalu: they swear by Allah that they did not say it. The verse opens on a scene that repeats itself. Something is said, someone carries it to the Prophet ﷺ, and the speaker arrives swearing that it never happened. The Qur'an does not argue with the oath. It answers with the fact: wa-laqad qalu kalimat al-kufr, and they certainly did say the word of disbelief. Then the charge widens: they disbelieved after their Islam, and they set out after something they never reached.",
            "bn": "ইয়াহলিফূনা বিল্লাহি মা কালূ: তারা আল্লাহর নামে কসম খায় যে তারা বলেনি। আয়াতটি শুরু হয় এমন এক দৃশ্যে, যা বারবার ঘটে। কেউ একটা কথা বলে, আরেকজন তা নবী ﷺ-এর কাছে পৌঁছে দেয়, আর বক্তা এসে কসম খেয়ে বলে, এমন কিছুই ঘটেনি। কুরআন কসমের সঙ্গে তর্কে যায় না। জবাব দেয় তথ্য দিয়ে: ওয়া লাকাদ কালূ কালিমাতাল কুফর, তারা অবশ্যই কুফরের কথা বলেছে। তারপর অভিযোগ আরও বড় হয়। ইসলামের পরে তারা কুফরি করেছে, আর এমন কিছুর পেছনে নেমেছে, যার নাগাল পায়নি।"
          },
          {
            "en": "As-Sa'di describes the pattern: they would say something like the words reported in 63:8, or mock the religion and the Messenger one after another, and on hearing that it had reached the Prophet ﷺ they came swearing they had said nothing. At-Tabari sums it up: the hypocrites swear falsely by Allah that they never spoke a word of disbelief which they did speak.",
            "bn": "এ দৃশ্যের পেছনের অভ্যাসটা সা'দী খুলে বলেন। তারা ৬৩:৮ আয়াতে বর্ণিত কথার মতো কিছু বলত, কিংবা একজনের পর আরেকজন দীন আর রাসূলকে নিয়ে ঠাট্টা করত। তারপর যখন শুনত কথাটা নবী ﷺ-এর কানে পৌঁছে গেছে, এসে কসম খেত যে তারা কিছুই বলেনি। তাবারী সারকথা দেন এভাবে: যে কুফরি কথা মুনাফিকরা নিজের মুখে বলেছে, সেটা না বলার মিথ্যা কসম তারা আল্লাহর নামে খায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Oath Was It",
          "bn": "কসমটা কার ছিল"
        },
        "p": [
          {
            "en": "The reports name more than one man. At-Tabari gives, from Hisham ibn 'Urwa from his father 'Urwa, that the verse came down about al-Julas ibn Suwayd ibn as-Samit. Riding back from Quba' with his wife's son Mus'ab, he said: if what Muhammad brought is true, we are worse than these donkeys we are riding. Mus'ab went to the Prophet ﷺ, afraid, he said, that Qur'an would come down about him, or a calamity strike him, or that he be counted in the man's sin. Al-Julas was summoned, asked, and swore.",
            "bn": "বর্ণনাগুলো একজনের বেশি মানুষের নাম নেয়। তাবারী হিশাম ইবন উরওয়া থেকে, তিনি তাঁর বাবা উরওয়া থেকে বর্ণনা করেন, আয়াতটি নাযিল হয়েছিল আল-জুলাস ইবন সুওয়াইদ ইবনুস সামিতের ব্যাপারে। কুবা থেকে স্ত্রীর ছেলে মুসআবের সঙ্গে ফেরার পথে সে বলেছিল: মুহাম্মাদ যা এনেছেন তা যদি সত্য হয়, তবে আমরা যে গাধার পিঠে চড়ে আছি, আমরা তার চেয়েও অধম। মুসআব নবী ﷺ-এর কাছে গেলেন। তাঁর ভয় ছিল, তাঁকে নিয়ে কুরআন নাযিল হবে, নয়তো কোনো বিপদ নেমে আসবে, কিংবা ওই লোকের গুনাহে তিনিও জড়িয়ে যাবেন। জুলাসকে ডাকা হলো, জিজ্ঞেস করা হলো, আর সে কসম খেল।"
          },
          {
            "en": "Ibn Ishaq tells it under the words fima balaghani, as it reached me, and calls the boy in al-Julas's care 'Umayr. In the longer version Ibn Kathir quotes through al-Umawi, 'Umayr ibn Sa'd says: you are the dearest of people to me, but you have said a thing that will shame you if I tell it and ruin me if I hide it, and one is lighter on me than the other. Al-Baghawi, from al-Kalbi, sets the words at Tabuk and names the hearer 'Amir ibn Qays.",
            "bn": "ইবন ইসহাক ঘটনাটি বলেন 'ফীমা বালাগানী', অর্থাৎ 'আমার কাছে যেমন পৌঁছেছে' কথাটি জুড়ে দিয়ে। জুলাসের তত্ত্বাবধানে থাকা ছেলেটির নাম তিনি বলেন উমাইর। ইবন কাসীর উমাবীর সূত্রে যে দীর্ঘ বর্ণনা আনেন, সেখানে উমাইর ইবন সা'দ (রাঃ) বলেন: আপনি আমার কাছে সবচেয়ে প্রিয় মানুষ। কিন্তু আপনি এমন কথা বলেছেন, যা জানিয়ে দিলে আপনার বেইজ্জতি হবে, আর চেপে গেলে আমি ধ্বংস হব। দুটোর একটা আমার কাছে অন্যটার চেয়ে হালকা। বাগাভী কালবী থেকে ঘটনাটিকে তাবুকে স্থাপন করেন, আর যিনি শুনেছিলেন তাঁর নাম বলেন আমির ইবন কায়স।"
          },
          {
            "en": "In al-Kalbi's account both men swore beside the pulpit, and 'Amir then prayed: O Allah, send down to Your Prophet the proof of whichever of us is truthful. A second line of reports names 'Abd Allah ibn Ubayy. Qatada, in at-Tabari, Ibn Kathir and al-Qurtubi, says that when a man of Juhayna and a man of Ghifar came to blows, Ibn Ubayy said: fatten your dog and it will eat you, and: if we return to Madina, the more honoured will drive out the more humble.",
            "bn": "কালবীর বর্ণনায় দুজনেই মিম্বারের পাশে দাঁড়িয়ে কসম খেয়েছিলেন। তারপর আমির দুআ করলেন: হে আল্লাহ, আমাদের দুজনের মধ্যে যে সত্যবাদী, তার প্রমাণ তোমার নবীর উপর নাযিল কর। বর্ণনার আরেকটি ধারা নাম নেয় আবদুল্লাহ ইবন উবাইয়ের। তাবারী, ইবন কাসীর ও কুরতুবীতে কাতাদা বলেন, জুহাইনার এক লোক আর গিফারের এক লোকের মধ্যে মারামারি বাধলে ইবন উবাই বলেছিল: কুকুরকে খাইয়ে মোটা কর, সে তোমাকেই খাবে। আরও বলেছিল: মদীনায় ফিরলে সম্মানিতরা হীনদের বের করে দেবে।"
          },
          {
            "en": "At-Tabari adds a third report, from Ibn 'Abbas: a man the Prophet ﷺ had said would look at them with the eyes of a devil was asked why he and his companions reviled him, and they all swore they had not. Al-Qurtubi records al-Hasan's view that the words belong to all the hypocrites, which Ibn al-'Arabi calls correct, the wording being general. At-Tabari's own verdict: either man may be meant, and we do not know which, since no report establishes proof; so we say what Allah said.",
            "bn": "তাবারী তৃতীয় একটি বর্ণনাও আনেন ইবন আব্বাস (রাঃ) থেকে। নবী ﷺ আগেই বলেছিলেন, এক লোক আসবে যে শয়তানের চোখে তাকাবে। লোকটি এলে তিনি জিজ্ঞেস করলেন, তুমি আর তোমার সঙ্গীরা আমাকে গালি দাও কেন? তারা সবাই কসম খেল যে দেয়নি। কুরতুবী হাসানের মত উল্লেখ করেন: কথাটা সব মুনাফিকের। ইবনুল আরাবী এই মতকেই সঠিক বলেন, কারণ আয়াতের ভাষা ব্যাপক। তাবারীর নিজের রায়: দুজনের যে কেউ উদ্দেশ্য হতে পারে, কোনজন তা আমরা জানি না, কারণ কোনো বর্ণনাই প্রমাণ হিসেবে দাঁড়ায় না। তাই আল্লাহ যা বলেছেন, আমরা ততটুকুই বলি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plan That Fell Short",
          "bn": "যে পরিকল্পনা নাগাল পায়নি"
        },
        "p": [
          {
            "en": "Wa-hammu bi-ma lam yanalu: and they resolved on what they did not attain. At-Tabari says the commentators differed over who resolved and on what. Mujahid says the hypocrite meant to kill the believer who had answered him, you are worse than a donkey, so that he would not spread the word; al-Qurtubi names al-Julas as that man and adds that he did not do it, being unable. Another report from Mujahid, in at-Tabari, speaks of a man of Quraysh called al-Aswad who resolved to kill the Messenger ﷺ.",
            "bn": "ওয়া হাম্মূ বিমা লাম ইয়ানালূ: আর তারা এমন কিছুর সংকল্প করেছিল, যা তারা পায়নি। তাবারী বলেন, কে সংকল্প করেছিল আর কিসের, তা নিয়ে মুফাসসিরদের মতভেদ আছে। মুজাহিদ বলেন, যে মুমিন তাকে জবাব দিয়েছিলেন 'তুমি গাধার চেয়েও অধম', মুনাফিকটি তাঁকে হত্যা করতে চেয়েছিল, যাতে কথাটা ছড়িয়ে না পড়ে। কুরতুবী ওই লোককে জুলাস বলে চিহ্নিত করেন এবং যোগ করেন, সে তা করতে পারেনি, অক্ষম ছিল। তাবারীতে মুজাহিদের আরেকটি বর্ণনায় আছে কুরাইশের আসওয়াদ নামের এক লোকের কথা, যে রাসূল ﷺ-কে হত্যার সংকল্প করেছিল।"
          },
          {
            "en": "Qatada, in at-Tabari, makes the unreached aim Ibn Ubayy's words that the more honoured would drive the more humble out of Madina. As-Suddi, in al-Baghawi and Ibn Kathir's English abridgement, says they planned to crown Ibn Ubayy in Madina and never attained it. Al-Qurtubi ties the phrase to the hypocrites' resolve to kill the Prophet ﷺ on the night of the 'Aqaba, the mountain pass, during the Tabuk campaign, and says they were twelve men. As-Sa'di reads it the same way: Allah told him their story and he sent someone to turn them back.",
            "bn": "তাবারীতে কাতাদার মতে যে লক্ষ্য তারা পায়নি, তা হলো ইবন উবাইয়ের সেই কথা: সম্মানিতরা হীনদের মদীনা থেকে বের করে দেবে। বাগাভী আর ইবন কাসীরের ইংরেজি সংক্ষেপে সুদ্দী বলেন, তারা মদীনায় ইবন উবাইয়ের মাথায় মুকুট পরাতে চেয়েছিল, কিন্তু তা আর হয়ে ওঠেনি। কুরতুবী কথাটিকে যুক্ত করেন তাবুক অভিযানে আকাবা অর্থাৎ পাহাড়ি গিরিপথের রাতে নবী ﷺ-কে হত্যার জন্য মুনাফিকদের সংকল্পের সঙ্গে, আর বলেন তারা ছিল ১২ জন। সা'দীও একই অর্থ নেন: আল্লাহ তাঁকে তাদের খবর জানিয়ে দেন, আর তিনি এমন লোক পাঠান যে তাদের ফিরিয়ে দেয়।"
          },
          {
            "en": "Al-Baghawi gives the 'Aqaba reading with qila, it is said: twelve hypocrites waited at the pass on the Tabuk road, and Hudhayfa was sent to strike the faces of their mounts. Ibn Kathir's abridgement credits ad-Dahhak with saying the verse came down about them. Ma'arif al-Qur'an sees no contradiction in all these events being meant. The Muyassar keeps to the plain line: they tried to harm the Messenger of Allah ﷺ, and Allah did not let them.",
            "bn": "বাগাভী আকাবার ব্যাখ্যাটি আনেন 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে: তাবুকের পথে ১২ জন মুনাফিক গিরিপথে ওত পেতে ছিল, আর হুযাইফা (রাঃ)-কে পাঠানো হয় তাদের সওয়ারির মুখে আঘাত করতে। ইবন কাসীরের সংক্ষেপে দাহহাকের কথা আছে: আয়াতটি তাদের ব্যাপারেই নাযিল হয়েছে। মাআরিফুল কুরআন মনে করে, এসব ঘটনার সবগুলোই উদ্দেশ্য হতে পারে, এতে কোনো বিরোধ নেই। মুয়াসসার সাদা কথায় থামে: তারা আল্লাহর রাসূল ﷺ-এর ক্ষতি করতে চেয়েছিল, আল্লাহ তাদের সে সুযোগ দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Fourteen, or Fifteen",
          "bn": "চৌদ্দজন, নাকি পনেরোজন"
        },
        "p": [
          {
            "en": "Ibn Kathir gathers longer accounts of the night at the pass from other books, then says the story's soundness is attested by a report in Muslim's Sahih, confirmed at number 2779. It neither mentions this verse nor quotes its words; the link to 9:74 is the commentators', not the narration's. Muslim's grading is his choice to include it in his Sahih.",
            "bn": "গিরিপথের সেই রাত নিয়ে ইবন কাসীর অন্যান্য কিতাব থেকে দীর্ঘ বর্ণনা জড়ো করেন। তারপর বলেন, ঘটনাটি যে সঠিক, তার সাক্ষী মুসলিমের সহীহ গ্রন্থের একটি বর্ণনা, যা ২৭৭৯ নম্বরে পাওয়া গেছে। তাতে এই আয়াতের উল্লেখ নেই, আয়াতের কোনো শব্দও নেই। ৯:৭৪-এর সঙ্গে একে জুড়েছেন মুফাসসিরেরা, বর্ণনাটি নিজে নয়। মুসলিমের মূল্যায়ন এটুকুই যে তিনি একে নিজের সহীহ গ্রন্থে স্থান দিয়েছেন।"
          },
          {
            "en": "Abu at-Tufayl said: Between a man of the people of the 'Aqaba and Hudhayfa there was something of what happens between people. He said: I adjure you by Allah, how many were the people of the 'Aqaba? The people said to him: tell him, since he has asked you. He said: we used to be told they were fourteen; if you were one of them, then the group was fifteen. And I bear witness by Allah that twelve of them are at war with Allah and His Messenger in the life of this world and on the Day the witnesses stand.",
            "bn": "আবুত তুফাইল বলেন: আকাবার লোকদের একজন আর হুযাইফা (রাঃ)-এর মধ্যে মানুষে মানুষে যেমন হয়, তেমন কিছু একটা ঘটেছিল। লোকটি বলল: আল্লাহর কসম দিয়ে জিজ্ঞেস করছি, আকাবার লোকেরা কতজন ছিল? উপস্থিত লোকেরা হুযাইফাকে বলল: সে যখন জিজ্ঞেস করেছে, তাকে বলে দিন। তিনি বললেন: আমাদের জানানো হতো, তারা চৌদ্দজন। তুমি যদি তাদের একজন হও, তবে দলটা ছিল পনেরোজনের। আর আমি আল্লাহর নামে সাক্ষ্য দিচ্ছি, তাদের ১২ জন দুনিয়ার জীবনে এবং যেদিন সাক্ষীরা দাঁড়াবে সেদিন আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে যুদ্ধরত।"
          },
          {
            "en": "The report continues: And he excused three, who said: we did not hear the caller of the Messenger of Allah ﷺ, and we did not know what the group intended. He had been on stony ground, and he walked, and said: the water is little, so let no one get to it before me. Then he found that some people had got there before him, and he cursed them that day.",
            "bn": "বর্ণনাটি এগিয়ে চলে: আর তিনজনকে তিনি অব্যাহতি দিলেন, যারা বলেছিল: আমরা আল্লাহর রাসূল ﷺ-এর ঘোষকের ডাক শুনিনি, আর দলটার উদ্দেশ্যও জানতাম না। তিনি ছিলেন পাথুরে এক জায়গায়। তিনি হেঁটে চললেন আর বললেন: পানি অল্প, কেউ যেন আমার আগে সেখানে না পৌঁছায়। তারপর দেখলেন, কিছু লোক তাঁর আগেই পৌঁছে গেছে। সেদিন তিনি তাদের লানত করলেন।"
          },
          {
            "en": "Ibn Kathir also cites, from Anas and Zayd ibn Arqam, a report in which a hypocrite said, if this man is truthful we are worse than donkeys, and the verse came down confirming Zayd. He notes that al-Bukhari recorded it only as far as this is the one whose hearing Allah confirmed, and that the known setting is Banu al-Mustaliq, so a narrator may have named the wrong verse. Al-Bukhari's text at 4906 does end there. No confirmed report ties this verse to one occasion by its wording.",
            "bn": "ইবন কাসীর আনাস (রাঃ) ও যায়দ ইবন আরকাম (রাঃ) থেকে আরেকটি বর্ণনা আনেন। তাতে এক মুনাফিক বলেছিল, এই লোক সত্যবাদী হলে আমরা গাধার চেয়েও অধম, আর যায়দের কথার সত্যতা জানিয়ে আয়াতটি নাযিল হয়। ইবন কাসীর জানান, বুখারী এটিকে কেবল 'ইনিই সেই লোক, যার কানের সাক্ষ্য আল্লাহ সত্য বলে দিয়েছেন' পর্যন্ত এনেছেন। আর ঘটনাটি প্রসিদ্ধভাবে বনুল মুসতালিকের, তাই হয়তো কোনো বর্ণনাকারী ভুল আয়াতের নাম নিয়েছেন। বুখারীর ৪৯০৬ নম্বরের ভাষ্য সত্যিই সেখানেই থামে। যাচাই করা কোনো বর্ণনাই নিজের ভাষায় এই আয়াতকে একটিমাত্র ঘটনার সঙ্গে বাঁধে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Resenting the Hand That Gave",
          "bn": "দাতার হাতের উপরই ক্ষোভ"
        },
        "p": [
          {
            "en": "Wa ma naqamu illa an aghnahumu Allahu wa rasuluhu min fadlihi: and they resented nothing except that Allah and His Messenger had enriched them from His bounty. At-Tabari says the hypocrite who spoke had been poor until a client of his was killed and the Messenger ﷺ gave him the blood-money; 'Urwa, in at-Tabari, names that client as al-Julas's. 'Ikrima says the clause came down when the Prophet ﷺ set at twelve thousand the blood-money for an Ansari killed by a client of Banu 'Adi ibn Ka'b. Qatada says the payment was owed to Ibn Ubayy.",
            "bn": "ওয়া মা নাকামূ ইল্লা আন আগনাহুমুল্লাহু ওয়া রাসূলুহু মিন ফাদলিহ: তাদের ক্ষোভের আর কোনো কারণ ছিল না, শুধু এই যে আল্লাহ ও তাঁর রাসূল নিজ অনুগ্রহে তাদের সচ্ছল করেছেন। তাবারী বলেন, যে মুনাফিক কথাটা বলেছিল, সে গরিব ছিল। তার এক মাওলা নিহত হলে রাসূল ﷺ তাকে রক্তপণ দেন, আর সে সচ্ছল হয়। তাবারীতে উরওয়া বলেন, সেই মাওলা ছিল জুলাসের। ইকরিমা বলেন, বনু আদী ইবন কা'বের এক মাওলার হাতে নিহত এক আনসারীর রক্তপণ নবী ﷺ ১২ হাজার ধার্য করলে বাক্যটি নাযিল হয়। কাতাদার মতে রক্তপণটা পাওনা ছিল ইবন উবাইয়ের।"
          },
          {
            "en": "Al-Baghawi puts the sum for al-Julas's client at twelve thousand dirhams. Al-Kalbi, in al-Baghawi and al-Qurtubi, widens it: before the Prophet ﷺ came they lived in hardship, and after he came they grew rich on the spoils. Ibn Kathir reads the clause as saying the Messenger had no fault in their eyes except that Allah had enriched them through his blessing. He adds that this form of words is used where there is no fault at all, as in 85:8: they resented nothing in them except that they believed in Allah.",
            "bn": "বাগাভী জুলাসের মাওলার রক্তপণের পরিমাণ বলেন ১২ হাজার দিরহাম। কুরতুবী ও বাগাভীতে কালবী কথাটা আরও বিস্তৃত করেন: নবী ﷺ আসার আগে তারা অভাবে দিন কাটাত, তিনি আসার পর গনীমতের মাল পেয়ে তারা সচ্ছল হয়। ইবন কাসীর বাক্যটির অর্থ করেন এভাবে: তাদের চোখে রাসূলের আর কোনো দোষ ছিল না, শুধু এই যে তাঁর বরকতে আল্লাহ তাদের সচ্ছল করেছেন। তিনি আরও বলেন, যেখানে আদৌ কোনো দোষ নেই, সেখানেই এ ধরনের বাক্য বলা হয়। যেমন ৮৫:৮ আয়াতে: তারা তাদের উপর ক্ষুব্ধ ছিল শুধু এ কারণে যে তারা আল্লাহর উপর ঈমান এনেছিল।"
          },
          {
            "en": "Al-Qurtubi quotes an-Nabigha to show the device: there is no fault in them, except that their swords are notched from striking the ranks. The only charge is a merit. He then gives the proverb, beware the harm of the one you have been good to, and al-Qushayri's report that al-Bajali, asked whether it was in the Book of Allah, pointed to this verse. As-Sa'di calls it one of the strangest things: to belittle the one who brought them from darkness into light and made them rich after poverty, when his due was honour.",
            "bn": "কৌশলটা বোঝাতে কুরতুবী নাবিগার কবিতা আনেন: তাদের কোনো দোষ নেই, শুধু এই যে শত্রুসারিতে আঘাত করতে করতে তাদের তরবারির ধার ক্ষয়ে গেছে। একমাত্র অভিযোগটাই আসলে গুণ। তারপর তিনি প্রবাদটি আনেন: যার উপকার করেছ, তার অনিষ্ট থেকে সাবধান থাকো। কুশাইরীর বর্ণনায় বাজালীকে জিজ্ঞেস করা হয়েছিল, এ কথা কি আল্লাহর কিতাবে আছে? তিনি এই আয়াত দেখিয়ে দেন। সা'দী একে বলেন সবচেয়ে আশ্চর্য ব্যাপারগুলোর একটি। যিনি তাদের অন্ধকার থেকে আলোয় এনেছেন, অভাবের পর সচ্ছল করেছেন, তাঁকেই তারা তুচ্ছ করে। অথচ তাঁর হক ছিল সম্মান।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted Muslim, Then Undone",
          "bn": "গণ্য হয়েও যা ভেঙে গেল"
        },
        "p": [
          {
            "en": "What was the word of disbelief? Al-Qurtubi lists the readings: al-Naqqash says it was their denial of the victory Allah had promised; others name the words of al-Julas or of Ibn Ubayy; al-Qushayri says it was reviling the Prophet ﷺ and attacking Islam. Wa-kafaru ba'da islamihim he explains as after they had been judged Muslims, and al-Baghawi as showing disbelief after showing faith. As-Sa'di puts it most exactly: their earlier Islam, though outwardly it took them out of disbelief, was undone by their later words.",
            "bn": "কুফরের কথাটা কী ছিল? কুরতুবী মতগুলো একে একে আনেন। নাক্কাশ বলেন, আল্লাহ যে বিজয়ের ওয়াদা দিয়েছিলেন, তা অস্বীকার করা। অন্যরা জুলাস বা ইবন উবাইয়ের কথার নাম নেন। কুশাইরী বলেন, নবী ﷺ-কে গালি দেওয়া আর ইসলামের নিন্দা করা। ওয়া কাফারূ বা'দা ইসলামিহিম অংশের ব্যাখ্যায় কুরতুবী বলেন, তাদের মুসলিম বলে গণ্য করার পর। বাগাভী বলেন, ঈমান প্রকাশের পর কুফর প্রকাশ করা। সা'দী কথাটা সবচেয়ে নিখুঁতভাবে বলেন: বাহ্যত তাদের আগের ইসলাম তাদের কুফরের গণ্ডি থেকে বের করেছিল, কিন্তু পরের কথাবার্তা সেই ইসলাম ভেঙে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Door Inside the Charge",
          "bn": "অভিযোগের ভেতরেই দরজা"
        },
        "p": [
          {
            "en": "Fa-in yatubu yaku khayran lahum: so if they repent, it is better for them. At-Tabari says that if those who spoke the word turn back from it, that return is better for them than hypocrisy; if they turn their backs on repentance, Allah will punish them in this world, by killing or swift disgrace, and in the next by the Fire. As-Sa'di calls repentance the root of happiness in both worlds. At-Tabari adds that their clans had protected them, but would not shield them from Allah.",
            "bn": "ফাইন ইয়াতূবূ ইয়াকু খাইরাল লাহুম: তারা যদি তওবা করে, তবে তা তাদের জন্যই ভালো। তাবারী বলেন, যারা কথাটা বলেছিল তারা যদি তা থেকে ফিরে আসে, তবে মুনাফিকির চেয়ে এই ফিরে আসাই তাদের জন্য ভালো। আর যদি তওবা থেকে মুখ ফিরিয়ে নেয়, তবে আল্লাহ দুনিয়াতে তাদের শাস্তি দেবেন হত্যা অথবা তাৎক্ষণিক লাঞ্ছনা দিয়ে, আর আখিরাতে আগুন দিয়ে। সা'দী তওবাকে বলেন দুনিয়া ও আখিরাতের সৌভাগ্যের মূল। তাবারী আরও বলেন, তাদের গোত্র এতদিন তাদের আগলে রেখেছিল, কিন্তু আল্লাহর হাত থেকে রক্ষা করবে না।"
          },
          {
            "en": "Several reports say the man the verse was about took the offer. 'Urwa, in at-Tabari, has al-Julas say: Allah has left repentance open for me, so I repent, and the Prophet ﷺ accepted it from him. Ibn Ishaq says he repented and repented well, as it reached me; where the same sentence appears inside the report from Ka'b ibn Malik, Ibn Kathir thinks it is Ibn Ishaq's own addition, not Ka'b's. In al-Kalbi's account, in al-Baghawi, al-Julas stood, said 'Amir had told the truth, and asked forgiveness.",
            "bn": "কয়েকটি বর্ণনা বলে, আয়াতটি যাকে নিয়ে, সে এই সুযোগ নিয়েছিল। তাবারীতে উরওয়ার বর্ণনায় জুলাস বলে: আল্লাহ আমার জন্য তওবার সুযোগ রেখে দিয়েছেন, তাই আমি তওবা করছি। নবী ﷺ তার তওবা কবুল করেন। ইবন ইসহাক বলেন, সে তওবা করেছিল এবং তার তওবা ভালো ছিল, 'আমার কাছে যেমন পৌঁছেছে'। কা'ব ইবন মালিক (রাঃ)-এর বর্ণনার ভেতরেও একই বাক্য আছে। ইবন কাসীরের ধারণা, সেটা কা'বের নয়, ইবন ইসহাকের নিজের সংযোজন। বাগাভীতে কালবীর বর্ণনায় জুলাস উঠে দাঁড়িয়ে বলে, আমির সত্য বলেছেন, তারপর সে ইস্তিগফার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict to Pass On",
          "bn": "অন্যের উপর রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of particular people in the Prophet's ﷺ lifetime, whose words revelation itself confirmed over their oaths. It gives nobody today licence to call any living person a hypocrite or an apostate, and no licence to treat a reported remark or a quarrel as proof of disbelief. It is not a ruling on takfir and must not be used as one. Even the report in Muslim names no one, and leaves three excused.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর জীবদ্দশার নির্দিষ্ট কিছু মানুষের কথা বলে, যাদের কসমের উপরে ওহি নিজেই তাদের কথার সত্যতা জানিয়ে দিয়েছে। আজ কাউকে কোনো জীবিত মানুষকে মুনাফিক বা মুরতাদ বলার অনুমতি এ আয়াত দেয় না। কারও মুখের কথা কানে আসা, কিংবা কোনো ঝগড়াকে কুফরের প্রমাণ ধরে নেওয়ারও অনুমতি দেয় না। এটা তাকফীরের কোনো ফয়সালা নয়, সে কাজে একে ব্যবহারও করা যাবে না। মুসলিমের বর্ণনাটিও একজনেরও নাম নেয় না, আর তিনজনকে অব্যাহতি দিয়ে রাখে।"
          },
          {
            "en": "What the verse asks of a reader concerns the reader. What do I say when I think the person I am speaking about will never hear it? What do I swear to when it is carried back? Is there someone I resent for no reason except that they did me good? And the door it holds open in the middle of its charge is open to me too, for as long as I am alive to walk through it.",
            "bn": "আয়াতটি পাঠকের কাছে যা চায়, তা পাঠকেরই ব্যাপার। যার সম্পর্কে বলছি, সে কখনো শুনবে না ভেবে আমি কী বলি? কথাটা ঘুরে আমার কাছে ফিরে এলে আমি কিসের কসম খাই? এমন কেউ কি আছে, যার উপর আমার ক্ষোভের কারণ শুধু এই যে সে আমার উপকার করেছে? অভিযোগের মাঝখানে আয়াতটি যে দরজা খোলা রেখেছে, তা আমার জন্যও খোলা, যতদিন বেঁচে আছি আর সে দরজা দিয়ে ঢোকার সময় আছে।"
          }
        ]
      }
    ]
  },
  "9:76": {
    "sections": [
      {
        "h": {
          "en": "Nine Words After the Pledge",
          "bn": "ওয়াদার পরের নয় শব্দ"
        },
        "p": [
          {
            "en": "Fa-lamma atahum min fadlihi bakhilu bihi wa-tawallaw wa-hum mu'ridun: but when He gave them from His bounty, they were stingy with it and turned away while they refused. The verse answers 9:75 clause by clause. There, some among them pledged to Allah: if He gives us from His bounty, we will surely give in charity and surely be among the righteous. Here He gives, and both halves of the pledge fail. Al-Qurtubi glosses atahum simply as He gave them; at-Tabari reads it as Allah provided for them and gave them of His bounty.",
            "bn": "ফালাম্মা আতাহুম মিন ফাদলিহী বাখিলূ বিহী ওয়া তাওয়াল্লাও ওয়া হুম মু'রিদূন: অতঃপর তিনি যখন তাদেরকে নিজ অনুগ্রহ থেকে দিলেন, তারা তাতে কৃপণতা করল, মুখ ফিরিয়ে নিল, আর তারা বিমুখই রইল। আয়াতটি ৯:৭৫-এর প্রতিটি কথার জবাব। সেখানে তাদের কিছু লোক আল্লাহর সঙ্গে অঙ্গীকার করেছিল: তিনি যদি তাঁর অনুগ্রহ থেকে আমাদের দেন, আমরা অবশ্যই সদকা করব, অবশ্যই নেককারদের দলে থাকব। এখানে তিনি দিলেন, আর অঙ্গীকারের দুটো অংশই ভেঙে পড়ল। কুরতুবী আতাহুম শব্দের সোজা অর্থ করেন: তিনি তাদের দিলেন। তাবারীর ভাষায়: আল্লাহ তাদের রিজিক দিলেন, নিজ অনুগ্রহ থেকে দান করলেন।"
          },
          {
            "en": "Min fadlihi, from His bounty, is the phrase the passage keeps returning to. In 9:74 they resented nothing except that Allah and His Messenger had enriched them min fadlihi; in 9:75 it is the condition of the pledge; in 9:76 it is what arrives. Al-Qurtubi, on 9:75, says the pledge has the force of an oath in meaning, because it carries two lam particles, the first of the oath and the second of its answer, both for emphasis. Some read both as lams of oath; he finds the first view more apparent. All the emphasis went into the promising.",
            "bn": "মিন ফাদলিহী, তাঁর অনুগ্রহ থেকে। এই কথাটা গোটা অংশে বারবার ফিরে আসে। ৯:৭৪ আয়াতে তাদের ক্ষোভের একমাত্র কারণ ছিল, আল্লাহ ও তাঁর রসূল মিন ফাদলিহী তাদের সচ্ছল করেছেন। ৯:৭৫ আয়াতে এটা অঙ্গীকারের শর্ত, আর ৯:৭৬ আয়াতে এটাই সেই জিনিস যা হাতে এল। কুরতুবী ৯:৭৫-এর আলোচনায় বলেন, অর্থের দিক থেকে অঙ্গীকারটি কসমের মতোই। কারণ এতে দুটি লাম আছে: প্রথমটি কসমের, দ্বিতীয়টি তার জবাবের, আর দুটোই জোর দেওয়ার জন্য। কেউ কেউ দুটোকেই কসমের লাম বলেছেন, তবে তাঁর কাছে প্রথম মতটাই বেশি স্পষ্ট। সব জোর খরচ হয়েছিল ওয়াদা করতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Tight Hand Kept",
          "bn": "গুটানো হাত যা আটকে রাখল"
        },
        "p": [
          {
            "en": "Bakhilu bihi: they were stingy with it. At-Tabari spells out what the stinginess consisted of. With the bounty Allah had given them, they gave no charity from it, joined no ties of kinship with it, and spent nothing of it in the right of Allah. Al-Qurtubi has them stingy with giving charity and spending wealth in good, and adds a third thing: with keeping what they had guaranteed and bound themselves to. The Muyassar keeps to the first two, giving charity and spending wealth in good.",
            "bn": "বাখিলূ বিহী: তারা তাতে কৃপণতা করল। কৃপণতাটা কী ছিল, তাবারী খুলে বলেন। আল্লাহ যে অনুগ্রহ দিয়েছিলেন, তা থেকে তারা সদকা করেনি, আত্মীয়তার হক আদায় করেনি, আল্লাহর হকের পথে কিছুই খরচ করেনি। কুরতুবীর মতে তারা কৃপণ ছিল সদকা দিতে আর ভালো কাজে সম্পদ খরচ করতে। তিনি আরেকটি জিনিস যোগ করেন: যে দায়িত্ব তারা নিজেরা কাঁধে নিয়েছিল, যার জামিন হয়েছিল, তা পূরণ করতেও তারা কৃপণতা করেছে। মুয়াসসার প্রথম দুটিতেই থামে: সদকা দেওয়া আর ভালো কাজে সম্পদ ব্যয় করা।"
          },
          {
            "en": "As-Sa'di, on 9:75, lets the pledgers describe what being among the righteous would have meant: we will join our kin, host the guest, help with the calamities that truly call for help, and do good and righteous deeds. Read beside that list, bakhilu bihi is not a vague meanness. It is the failure of a programme they had drafted themselves, in their own words, while they still had nothing. Ma'arif al-Qur'an says that once Allah blessed them with wealth, they became misers overnight.",
            "bn": "সা'দী ৯:৭৫-এর ব্যাখ্যায় অঙ্গীকারকারীদের মুখেই বলিয়ে দেন, নেককারদের দলে থাকা বলতে তারা কী বুঝিয়েছিল: আমরা আত্মীয়তার সম্পর্ক রক্ষা করব, মেহমানদারি করব, সত্যিকারের বিপদে মানুষের পাশে দাঁড়াব, ভালো ও নেক কাজ করব। এই তালিকার পাশে রাখলে বাখিলূ বিহী কোনো অস্পষ্ট কৃপণতা থাকে না। এটা এমন এক কর্মসূচির ব্যর্থতা, যা তারা নিজেরাই নিজেদের ভাষায় সাজিয়েছিল, হাতে যখন কিছুই ছিল না। মাআরিফুল কুরআনের ভাষায়, আল্লাহ যখন সম্পদ দিয়ে ধন্য করলেন, রাতারাতি তারা কৃপণ হয়ে গেল।"
          },
          {
            "en": "Ibn Kathir names two failures in the same scene: he did not keep what he had said, and he was not truthful in what he had claimed. One is a failure of keeping, the other of truth. The two match the causes 9:77 gives for what followed: because they failed Allah in what they promised Him, and because they used to lie. So the verse treats the withholding less as a matter of money than as a word given to Allah and then left unkept.",
            "bn": "ইবন কাসীর একই ঘটনায় দুটি ব্যর্থতার কথা বলেন। যা বলেছিল তা সে রক্ষা করেনি, আর যা দাবি করেছিল তাতে সে সত্যবাদী ছিল না। একটি কথা রাখার ব্যর্থতা, অন্যটি সত্যের। এ দুটি হুবহু মিলে যায় ৯:৭৭ আয়াতের দেওয়া দুই কারণের সঙ্গে: আল্লাহকে দেওয়া ওয়াদা তারা ভঙ্গ করেছিল, আর তারা মিথ্যা বলত। তাই আয়াতের চোখে এই আটকে রাখা যতটা টাকার ব্যাপার, তার চেয়ে বেশি আল্লাহকে দেওয়া এক কথার ব্যাপার, যা দিয়ে আর রাখা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Away From What",
          "bn": "মুখ ফেরানো কিসের থেকে"
        },
        "p": [
          {
            "en": "Wa-tawallaw: and they turned away. At-Tabari reads it as turning their backs on the covenant they had made with Allah. Al-Qurtubi says they turned from obedience to Allah, and as-Sa'di from obedience and compliance. Ma'arif al-Qur'an combines them: they turned away from their pledge of obedience to Allah and His Messenger. The readings name different things, but each makes it a turning from something owed, not a change of mood.",
            "bn": "ওয়া তাওয়াল্লাও: আর তারা মুখ ফিরিয়ে নিল। তাবারীর ব্যাখ্যায়, আল্লাহর সঙ্গে যে অঙ্গীকার করেছিল, তারা তার দিকে পিঠ ফিরিয়ে দিল। কুরতুবী বলেন, তারা আল্লাহর আনুগত্য থেকে মুখ ফিরিয়েছিল। সা'দী বলেন, আনুগত্য আর বশ্যতা থেকে। মাআরিফুল কুরআন এগুলো মিলিয়ে বলে: আল্লাহ ও তাঁর রসূলের আনুগত্যের যে অঙ্গীকার, তা থেকে তারা সরে গেল। কেউ অঙ্গীকারের নাম নেন, কেউ আনুগত্যের। তবে প্রত্যেকের ব্যাখ্যায় এটা মেজাজ বদল নয়, পাওনা দায় থেকে মুখ ফেরানো।"
          },
          {
            "en": "The last clause, wa-hum mu'ridun, is a nominal sentence: while they were people turning aside. It describes a state that held while the turning happened, and the commentators supply different objects for it. At-Tabari: turning aside from the covenant. Al-Qurtubi and the Muyassar: from Islam, and al-Qurtubi adds that they showed this aversion openly. As-Sa'di: paying no attention to the good. The verse names no object, so each reading stays a reading.",
            "bn": "শেষ অংশ ওয়া হুম মু'রিদূন একটি নামবাচক বাক্য: আর তারা ছিল বিমুখ। মুখ ফেরানোর সময় তারা কোন অবস্থায় ছিল, বাক্যটি তা জানায়। কিসের থেকে বিমুখ, সে ব্যাপারে মুফাসসিরদের ব্যাখ্যা আলাদা। তাবারী বলেন, অঙ্গীকার থেকে। কুরতুবী ও মুয়াসসার বলেন, ইসলাম থেকে, আর কুরতুবী যোগ করেন যে এই বিমুখতা তারা প্রকাশ্যেই দেখাত। সা'দীর মতে, তারা ভালো কাজের দিকে ফিরেও তাকাত না। আয়াত নিজে কোনো বস্তুর নাম বলেনি, তাই প্রতিটি ব্যাখ্যা ব্যাখ্যাই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pledged With the Tongue Alone?",
          "bn": "শুধু মুখের অঙ্গীকার?"
        },
        "p": [
          {
            "en": "Al-Qurtubi, discussing the pledge in 9:75 that this verse sees broken, says the words made a covenant with Allah allow two possibilities. The man may have pledged with his tongue without holding it in his heart. Or he may have pledged with both, and then an evil ending overtook him, for deeds are judged by their endings and days by their outcomes. The second is the harder warning: it reaches even a person whose pledge was sincere when made.",
            "bn": "৯:৭৫ আয়াতের যে অঙ্গীকার এ আয়াতে ভেঙে যেতে দেখা যায়, তার আলোচনায় কুরতুবী বলেন, আল্লাহর সঙ্গে অঙ্গীকার করল কথাটিতে দুটি সম্ভাবনা আছে। হতে পারে লোকটি মুখে অঙ্গীকার করেছিল, অন্তরে তা বিশ্বাস করেনি। আবার হতে পারে মুখ ও অন্তর দুটো দিয়েই করেছিল, তারপর মন্দ পরিণতি তাকে পেয়ে বসেছে। কারণ আমলের বিচার হয় শেষ দিয়ে, আর দিনের বিচার পরিণাম দিয়ে। দ্বিতীয়টাই কঠিনতর সতর্কবাণী। কারণ তা এমন মানুষের কাছেও পৌঁছে যায়, অঙ্গীকারের দিন যার নিয়ত খাঁটিই ছিল।"
          },
          {
            "en": "He then asks what kind of pledge it was. If it was a vow, keeping it is obligatory without disagreement and leaving it is a sin; if it was an oath, keeping it is not obligatory, by agreement. But he moves the weight elsewhere. A poor man owes no zakat. This man asked Allah for wealth on which zakat would fall due, and when it came he abandoned what the religion would have required of him even had he never pledged anything. The pledge added nothing to the duty; it only made the failure louder.",
            "bn": "এরপর তিনি প্রশ্ন তোলেন, অঙ্গীকারটা কোন ধরনের ছিল। মানত হলে তা পূরণ করা ওয়াজিব, এতে কোনো মতভেদ নেই, আর তা ছেড়ে দেওয়া গুনাহ। কসম হলে তা রক্ষা করা ওয়াজিব নয়, এ ব্যাপারে সবাই একমত। তবে কুরতুবী মূল ভারটা অন্য জায়গায় রাখেন। গরিবের উপর যাকাত ফরজ নয়। এই লোক আল্লাহর কাছে এমন সম্পদ চেয়েছিল, যাতে যাকাত ফরজ হয়। সম্পদ আসার পর সে সেটাও ছেড়ে দিল, যা কোনো অঙ্গীকার না করলেও দ্বীন তার উপর চাপিয়ে দিত। অঙ্গীকার দায়িত্বে কিছু যোগ করেনি, শুধু ব্যর্থতাটাকে আরও প্রকট করেছে।"
          },
          {
            "en": "What entangled him, al-Qurtubi says, was asking for wealth in order to pay rights, when the asking was not made with a sincere intention. He then records a disagreement among the jurists. Whoever says, if I come to own such a thing it is charity, is bound by it according to Abu Hanifa and not bound according to ash-Shafi'i; Ahmad held it binding for freeing a slave but not for divorce. Ash-Shafi'i argued from a narration in Abu Dawud and at-Tirmidhi about pledges over what one does not yet own; al-Qurtubi takes the verse itself as evidence that such a pledge binds.",
            "bn": "কুরতুবী বলেন, লোকটিকে যা ফাঁসিয়েছিল তা হল হক আদায়ের কথা বলে সম্পদ চাওয়া, অথচ সেই চাওয়ায় নিয়ত খাঁটি ছিল না। এরপর তিনি ফকিহদের একটি মতভেদ উল্লেখ করেন। কেউ যদি বলে, অমুক জিনিসের মালিক হলে তা সদকা, তবে আবু হানীফার মতে এ কথা তার উপর বাধ্যতামূলক হয়, শাফেয়ীর মতে হয় না। আহমাদের মতে দাসমুক্তির বেলায় তা বাধ্যতামূলক, তালাকের বেলায় নয়। শাফেয়ী দলিল দিয়েছেন আবু দাউদ ও তিরমিযীর একটি বর্ণনা থেকে, যার বিষয় এখনো মালিকানায় আসেনি এমন জিনিসের অঙ্গীকার। আর কুরতুবী আয়াতটিকেই প্রমাণ ধরেন যে এমন অঙ্গীকার বাধ্যতামূলক।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man, Two, or Three",
          "bn": "একজন, দুজন, না তিনজন"
        },
        "p": [
          {
            "en": "The verse says only wa-minhum, and among them, and names no one. At-Tabari reports that the people of interpretation differed over whom it meant. From Ibn 'Abbas he gives a report that a man of the Ansar called Tha'labah ibn Hatib came to a gathering, took them as witnesses and said that if Allah gave him of His bounty he would give every holder of a right his right, give charity and join his kin; Allah tested him with wealth and he broke his word. From Qatada: a man of the Ansar, at a gathering of the Ansar.",
            "bn": "আয়াতে শুধু আছে ওয়া মিনহুম, আর তাদের মধ্যে কেউ কেউ। কারও নাম নেই। তাবারী জানান, আয়াতটি কাকে উদ্দেশ করে, তা নিয়ে তাফসীরবিদদের মধ্যে মতভেদ হয়েছে। ইবন আব্বাস (রাঃ) থেকে তিনি একটি বর্ণনা আনেন: সা'লাবা ইবন হাতিব নামে আনসারের এক লোক একটি মজলিসে এসে উপস্থিতদের সাক্ষী রেখে বলেছিল, আল্লাহ যদি আমাকে তাঁর অনুগ্রহ থেকে দেন, আমি প্রত্যেক হকদারকে তার হক দেব, সদকা করব, আত্মীয়তার হক আদায় করব। আল্লাহ সম্পদ দিয়ে তাকে পরীক্ষা করলেন, আর সে ওয়াদা ভঙ্গ করল। কাতাদা থেকে: আনসারের এক লোক, আনসারেরই এক মজলিসে।"
          },
          {
            "en": "Others counted more. At-Tabari gives from al-Hasan that the two who made the pledge were Tha'labah ibn Hatib and Mu'attib ibn Qushayr, both of Banu 'Amr ibn 'Awf, and from Mujahid that two men went out to a seated company and swore by Allah that if He provided for them they would give charity. Al-Qurtubi relays from ad-Dahhak that it came down about men of the hypocrites, naming Nabtal ibn al-Harith, Jadd ibn Qays and Mu'attib ibn Qushayr, and says this is the likelier account. He also relays a report from Ibn 'Abbas naming a different man.",
            "bn": "অন্যরা সংখ্যা আরও বাড়িয়েছেন। তাবারী হাসান বসরী থেকে আনেন, অঙ্গীকারকারী ছিল দুজন: সা'লাবা ইবন হাতিব আর মু'আত্তিব ইবন কুশাইর, দুজনেই বনু আমর ইবন আওফের লোক। মুজাহিদ থেকে আনেন, দুজন লোক এক বসা জমায়েতের সামনে গিয়ে আল্লাহর কসম খেয়ে বলেছিল, তিনি রিজিক দিলে তারা সদকা করবে। কুরতুবী দাহহাক থেকে বর্ণনা করেন, আয়াতটি নাযিল হয়েছিল মুনাফিকদের কয়েকজন সম্পর্কে। তিনি নাম বলেন নাবতাল ইবনুল হারিস, জাদ্দ ইবন কাইস আর মু'আত্তিব ইবন কুশাইরের, এবং বলেন এ বর্ণনাই বেশি সংগত। ইবন আব্বাস (রাঃ) থেকে তিনি আরেকটি বর্ণনাও আনেন, যাতে ভিন্ন এক লোকের নাম আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Well-Known Story, Weighed",
          "bn": "প্রসিদ্ধ কাহিনি, পাল্লায় মেপে"
        },
        "p": [
          {
            "en": "The longest account comes through Abu Umamah al-Bahili. At-Tabari gives it with its chain, Ibn Kathir gives it from Ibn Jarir and Ibn Abi Hatim, al-Qurtubi calls it well known, and Ma'arif al-Qur'an adds Ibn Marduwayh, at-Tabarani and al-Bayhaqi among its reporters. In outline it tells of a man whose flocks grew until he drifted from the congregation and then from the Friday prayer, who called the zakat a sister of the jizya when the collectors came, and whose later offers to pay were not accepted.",
            "bn": "সবচেয়ে দীর্ঘ বর্ণনাটি এসেছে আবু উমামা আল-বাহিলী (রাঃ)-এর সূত্রে। তাবারী সনদসহ তা উল্লেখ করেছেন, ইবন কাসীর এনেছেন ইবন জারীর ও ইবন আবী হাতিম থেকে, কুরতুবী একে প্রসিদ্ধ বলেছেন। মাআরিফুল কুরআন বর্ণনাকারীদের তালিকায় ইবন মারদুওয়াই, তাবারানী ও বায়হাকীর নামও যোগ করেছে। মোটা দাগে কাহিনিটা এক লোকের। তার পশুপাল বাড়তে বাড়তে সে প্রথমে জামাত থেকে, পরে জুমআ থেকেও দূরে সরে যায়। যাকাত আদায়কারীরা এলে সে যাকাতকে বলে জিজিয়ার বোন। পরে সে দিতে চাইলেও তার দান আর গ্রহণ করা হয়নি।"
          },
          {
            "en": "The words this account gives to the Prophet ﷺ are not quoted here. In the text fetched for this verse, Ibn Kathir and Ma'arif al-Qur'an relay it without grading it. Al-Qurtubi weighs it and rejects it. Tha'labah, he writes, was an Ansari who fought at Badr, one of those whose faith Allah and His Messenger attested, so what is narrated about him is not sound. He quotes Abu 'Umar ibn 'Abd al-Barr: perhaps the claim that Tha'labah was the refuser of zakat about whom the verse came down is not sound, and Allah knows best.",
            "bn": "এই বর্ণনায় নবী ﷺ-এর মুখে যেসব কথা দেওয়া হয়েছে, সেগুলো এখানে উদ্ধৃত করা হচ্ছে না। এ আয়াতের জন্য যে পাঠ সংগ্রহ করা হয়েছে, তাতে ইবন কাসীর ও মাআরিফুল কুরআন বর্ণনাটির মান যাচাই না করেই তা উল্লেখ করেছেন। কুরতুবী একে যাচাই করে প্রত্যাখ্যান করেছেন। তিনি লেখেন, সা'লাবা ছিলেন বদরে অংশ নেওয়া একজন আনসারী, যাঁদের ঈমানের সাক্ষ্য আল্লাহ ও তাঁর রসূল দিয়েছেন। তাই তাঁর সম্পর্কে যা বর্ণিত হয়েছে তা সহীহ নয়। তিনি আবু উমার ইবন আব্দিল বার্রের কথাও আনেন: সা'লাবাই সেই যাকাত অস্বীকারকারী যার ব্যাপারে আয়াত নাযিল হয়েছে, এ দাবি সম্ভবত সহীহ নয়, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Al-Qurtubi also cites Ibn 'Abd al-Barr on why the identification is hard: what is reported of the people of Badr does not sit with the verse's next words, so He made hypocrisy follow in their hearts. So this article holds the story at a distance. It names no one a hypocrite in its own voice and builds nothing on the narration. The verse does not need the name. What it describes is a sequence, a promise made in need, a gift given in full, and a hand that closed, and that sequence can be recognised without knowing whose it was.",
            "bn": "কুরতুবী ইবন আব্দিল বার্রের আরেকটি কথা আনেন, যাতে বোঝা যায় এই শনাক্তকরণ কেন কঠিন: বদরীদের সম্পর্কে যা বর্ণিত আছে, তা আয়াতের পরের কথার সঙ্গে মেলে না, ফলে তিনি তাদের অন্তরে মুনাফিকী বসিয়ে দিলেন। তাই এ লেখা কাহিনিটিকে দূরেই রাখছে। নিজের ভাষায় কাউকে মুনাফিক বলছে না, আর ওই বর্ণনার উপর কিছুই দাঁড় করাচ্ছে না। আয়াতেরও নামের দরকার নেই। আয়াত দেখায় একটা ধারা: অভাবের দিনে করা ওয়াদা, পুরোপুরি দেওয়া অনুগ্রহ, আর গুটিয়ে যাওয়া একটা হাত। কার ঘটনা না জেনেও এ ধারা চিনে নেওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hypocrisy as the Sequel",
          "bn": "পরিণামে মুনাফিকী"
        },
        "p": [
          {
            "en": "The next verse gives the outcome: so He made hypocrisy follow in their hearts until the Day they meet Him. Ibn Kathir reads it as this deed leaving hypocrisy settled in their hearts until the day they meet Allah, the Day of Resurrection, and he seeks refuge with Allah from such an end. At-Tabari reads the same phrase as the day of their death and their leaving the world, and draws a hard conclusion from it: He denied them repentance, since He set their hypocrisy to last until then.",
            "bn": "পরের আয়াত পরিণাম জানায়: ফলে তিনি তাদের অন্তরে মুনাফিকী বসিয়ে দিলেন, সেই দিন পর্যন্ত যেদিন তারা তাঁর সঙ্গে সাক্ষাৎ করবে। ইবন কাসীরের ব্যাখ্যায়, এই কাজের ফলে মুনাফিকী তাদের অন্তরে স্থায়ী হয়ে বসল, আল্লাহর সঙ্গে সাক্ষাতের দিন পর্যন্ত, অর্থাৎ কিয়ামতের দিন পর্যন্ত। এমন পরিণতি থেকে তিনি আল্লাহর আশ্রয় চান। তাবারী একই কথাকে বোঝেন মৃত্যুর দিন, দুনিয়া ছেড়ে যাওয়ার দিন হিসেবে। সেখান থেকে তিনি কঠিন এক সিদ্ধান্তে পৌঁছান: আল্লাহ তাদের তওবা থেকে বঞ্চিত করলেন, কারণ তিনিই তাদের মুনাফিকী সেই দিন পর্যন্ত স্থির করে দিয়েছেন।"
          },
          {
            "en": "So the one phrase is read two ways, as the Day of Resurrection and as the day of death. Al-Qurtubi raises a further point. The verb a'qabahum, He made it follow, suggests that whoever made the pledge was not a hypocrite before it, unless it means He increased them in hypocrisy and they held to it until death. At-Tabari names what brought the sequel on: their stinginess with the right of Allah in what He had given them, their breaking of the promise, and their breaking of His covenant.",
            "bn": "অর্থাৎ একই কথার দুই পাঠ: কিয়ামতের দিন, আর মৃত্যুর দিন। কুরতুবী আরেকটি প্রশ্ন তোলেন। আ'কাবাহুম ক্রিয়ার অর্থ, তিনি পেছনে লাগিয়ে দিলেন। এতে মনে হয়, যে অঙ্গীকার করেছিল সে আগে মুনাফিক ছিল না। তবে অর্থ এমনও হতে পারে যে আল্লাহ তাদের মুনাফিকী আরও বাড়িয়ে দিলেন, আর মৃত্যু পর্যন্ত তারা তাতেই অটল থাকল। এই পরিণামের কারণ তাবারী নিজেই গুনে দেন: আল্লাহ যা দিয়েছিলেন তাতে তাঁর হক আদায়ে কৃপণতা, ওয়াদা ভঙ্গ, আর তাঁর সঙ্গে করা অঙ্গীকার ভেঙে ফেলা।"
          },
          {
            "en": "Ibn Kathir, on these verses, cites the Two Sahihs. In al-Bukhari's Sahih (no. 33), Abu Hurayrah reports that the Prophet ﷺ said: \"The sign of the hypocrite is three: when he speaks, he lies; when he promises, he breaks it; and when he is trusted, he betrays.\" The verse names two of the three, the broken promise and the habit of lying. A reader can use it as a list to check against oneself, not a tool for sorting others.",
            "bn": "ইবন কাসীর এ আয়াতগুলোর আলোচনায় বুখারী ও মুসলিমের হাদীস আনেন। সহীহ বুখারীতে (নং ৩৩) আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"মুনাফিকের আলামত তিনটি: যখন কথা বলে, মিথ্যা বলে; যখন ওয়াদা করে, ভঙ্গ করে; আর যখন তার কাছে আমানত রাখা হয়, খেয়ানত করে।\" আয়াতটি তিনটির দুটির নাম নেয়: ভাঙা ওয়াদা আর মিথ্যার অভ্যাস। পাঠক একে কাজে লাগাতে পারেন নিজেকে মিলিয়ে দেখার তালিকা হিসেবে, অন্যদের ভাগ করার যন্ত্র হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Left for the Reader",
          "bn": "পাঠকের জন্য যা থাকে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: particular people in the Prophet's ﷺ time whose inner state Allah knew and revealed. It licenses nothing against any living person or community. No reader may call a neighbour, a relative or a struggling donor a hypocrite because a promise of charity went unkept. The very next verse, 9:78, reminds that Allah knows their secrets and their private talk, and Ibn Kathir comments that He knows them better than they know themselves. That knowledge is His, not ours.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: নবী ﷺ-এর যুগের নির্দিষ্ট কিছু মানুষ, যাদের অন্তরের অবস্থা আল্লাহ জানতেন এবং প্রকাশ করে দিয়েছেন। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো অনুমতি দেয় না। দানের ওয়াদা রক্ষা হয়নি বলে প্রতিবেশী, আত্মীয় বা টানাটানিতে থাকা কোনো দাতাকে মুনাফিক বলার অধিকার কোনো পাঠকের নেই। ঠিক পরের আয়াত ৯:৭৮ মনে করিয়ে দেয়, আল্লাহ তাদের গোপন কথা আর গোপন পরামর্শ জানেন। ইবন কাসীর বলেন, তারা নিজেদের যতটা চেনে, আল্লাহ তাদের তার চেয়ে ভালো চেনেন। এ জ্ঞান তাঁর, আমাদের নয়।"
          },
          {
            "en": "What is left for the reader is the mirror. Qatada, as al-Qurtubi gives it, closes the man's story with a warning: beware of lying, for it leads to wickedness. The pledge when I have more is easy to make and easy to believe, and the verse opens with fa-lamma, when, as if no gap separated the gift from the test. A reader who has made such a promise can begin keeping it today, from what is already in hand.",
            "bn": "পাঠকের জন্য বাকি থাকে আয়না। কুরতুবীর উদ্ধৃতিতে কাতাদা লোকটির ঘটনা শেষ করেন এক সতর্কবাণী দিয়ে: মিথ্যা থেকে সাবধান থাকো, কারণ মিথ্যা পাপাচারের দিকে নিয়ে যায়। বেশি পেলে দেব, এমন ওয়াদা করা সহজ, নিজে বিশ্বাস করাও সহজ। আর আয়াত শুরুই হয় ফালাম্মা দিয়ে, যখনই, যেন দান আর পরীক্ষার মাঝে কোনো ফাঁক নেই। যে পাঠক এমন ওয়াদা করে রেখেছেন, তিনি হাতে যা আছে তা থেকেই আজ তা রক্ষা করা শুরু করতে পারেন।"
          }
        ]
      }
    ]
  },
  "9:79": {
    "sections": [
      {
        "h": {
          "en": "Both Givers, Both Mocked",
          "bn": "দুই দাতা, দুজনেই বিদ্রূপের শিকার"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan and this verse names a habit rather than an incident. 9:78 has just asked whether they did not know that Allah knows their secrets and their private conversations, and 9:80 will tell the Prophet ﷺ that asking forgiveness for them seventy times would change nothing. Between those two our verse records what they had been saying about other people's charity, and it records both halves of it, because the same mouths objected to generosity and to poverty.",
            "bn": "সূরা তাওবা মাদানী। এ আয়াত কোনো একটি ঘটনার কথা বলে না, বলে একটা অভ্যাসের কথা। ঠিক আগে ৯:৭৮ আয়াত প্রশ্ন করেছে, তারা কি জানে না যে আল্লাহ তাদের গোপন কথা আর কানাকানি সবই জানেন? আর পরে ৯:৮০ আয়াত নবীকে ﷺ বলবে, তাদের জন্য সত্তরবার ক্ষমা চাইলেও কিছুই বদলাবে না। এ দুইয়ের মাঝখানে আমাদের আয়াত তুলে রাখে, অন্যদের দান নিয়ে তারা কী বলে বেড়াত। আর দুই দিকের কথাই তুলে রাখে, কারণ একই মুখে তারা বেশি দান নিয়েও আপত্তি তুলত, গরিবের দান নিয়েও।"
          },
          {
            "en": "At-Tabari sets out the two objections in their own words. Of the volunteers who gave to the poor and needy beyond what Allah had made obligatory in their wealth, they said: they only gave it for show and reputation, and did not intend the Face of Allah. And of those who found nothing to give except their effort, which at-Tabari glosses as their capacity, they belittled them and said: Allah was not in need of these people's charity. Two sentences, and between them no amount is left that would have passed.",
            "bn": "তাবারী দুটি আপত্তিই তাদের নিজেদের ভাষায় তুলে ধরেন। যারা নিজের ইচ্ছায়, সম্পদে আল্লাহর ফরজ করা অংশের চেয়েও বেশি, অভাবী আর মিসকীনদের দান করেছিল, তাদের সম্পর্কে তারা বলত: এরা শুধু লোক দেখাতে আর নাম কিনতে দিয়েছে, আল্লাহর সন্তুষ্টি চায়নি। আর যাদের দেওয়ার মতো নিজের পরিশ্রম ছাড়া কিছুই ছিল না (তাবারীর ব্যাখ্যায়, নিজের সামর্থ্যটুকু), তাদের তারা তুচ্ছ করত আর বলত: এদের দানের আল্লাহর কোনো দরকার ছিল না। মাত্র দুটি বাক্য, অথচ এর মাঝে এমন কোনো পরিমাণ বাকি থাকে না যা তাদের চোখে পার পেত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Scene in Bukhari",
          "bn": "বুখারীতে সেই দৃশ্য"
        },
        "p": [
          {
            "en": "Ibn Kathir brings the occasion from the Sahih and it is the whole verse in miniature. Sahih al-Bukhari 1415 preserves from Abu Mas'ud (RA): when the verses of charity were revealed, we used to work as porters. A man came and distributed charity in abundance, and they said, he is showing off. Another man came and gave a sa', a small measure of grain, and they said, Allah is not in need of this small amount of charity. Then the verse was revealed. Ibn Kathir notes that Muslim collected it too.",
            "bn": "ইবনু কাসীর শানে নুযূলটি আনেন সহীহ হাদিস থেকে, আর সেটা যেন গোটা আয়াতেরই ছোট্ট একটা ছবি। সহীহ বুখারীর ১৪১৫ নম্বরে আবূ মাসঊদ (রাঃ) থেকে বর্ণিত: যখন সদকার আয়াত নাজিল হলো, আমরা তখন মুটের কাজ করতাম। একজন এসে অনেক দান করল, তারা বলল, লোকটা লোক দেখাচ্ছে। আরেকজন এসে দিল এক সা', অর্থাৎ শস্যের ছোট একটা মাপ; তারা বলল, এই সামান্য দানের আল্লাহর কোনো দরকার নেই। তখন আয়াতটি নাজিল হলো। ইবনু কাসীর জানান, মুসলিমও হাদিসটি বর্ণনা করেছেন।"
          },
          {
            "en": "The detail that carries the most weight is the one the narrator gives about himself, not about the mockers: we used to work as porters. The man who gave a single measure of grain had carried loads to get it, and the narration is told by one of those carriers. What the objection called negligible had been earned on somebody's back, which is also what at-Tabari's gloss of effort means when he renders it as capacity.",
            "bn": "সবচেয়ে ভারী কথাটা বর্ণনাকারী বলেন নিজের সম্পর্কে, বিদ্রূপকারীদের সম্পর্কে নয়: আমরা তখন মুটের কাজ করতাম। যে লোক এক মাপ শস্য দিয়েছিল, সেটুকু পেতে তাকে বোঝা বইতে হয়েছিল; আর হাদিসটি শোনাচ্ছেন সেই বোঝা-বওয়া লোকদেরই একজন। আপত্তিকারীরা যে দানকে তুচ্ছ বলল, তা কেউ নিজের পিঠে বোঝা বয়ে কামিয়েছিল। তাবারী যখন পরিশ্রমের ব্যাখ্যায় সামর্থ্য বলেন, তাঁর কথার মানেও এটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Names in the Reports",
          "bn": "বর্ণনায় আসা নামগুলো"
        },
        "p": [
          {
            "en": "At-Tabari carries reports naming the people on the other side of the mockery. The volunteers are said to be Abd ar-Rahman ibn Awf (RA) and Asim ibn Adi al-Ansari (RA), and the one who found nothing but his effort is named as Abu Aqil al-Arashi, of the brothers of Banu Unayf. The chain for it runs from Ibn Abbas (RA) through Ali and Mu'awiyah, and it begins with Abd ar-Rahman ibn Awf (RA) coming to the Prophet ﷺ with forty uqiyah of gold.",
            "bn": "তাবারী কিছু বর্ণনা আনেন, যেগুলোতে বিদ্রূপের শিকার মানুষগুলোর নাম আছে। বলা হয়, স্বেচ্ছায় দান করেছিলেন আবদুর রহমান ইবনু আউফ (রাঃ) আর আসিম ইবনু আদী আল-আনসারী (রাঃ)। আর যার নিজের পরিশ্রম ছাড়া দেওয়ার মতো কিছুই ছিল না, তার নাম আবূ আকীল আল-আরাশী, বানূ উনাইফের ভাইদের একজন। এ বর্ণনার সনদ ইবনু আব্বাস (রাঃ) থেকে আলী ও মুআবিয়ার মাধ্যমে এসেছে, আর এর শুরুতেই আছে, আবদুর রহমান ইবনু আউফ (রাঃ) চল্লিশ উকিয়া সোনা নিয়ে নবীর ﷺ কাছে এলেন।"
          },
          {
            "en": "The names are worth having for one reason: they make the mockery concrete. It was not a general suspicion about anonymous donors but a remark made about identifiable men, one of them among the wealthiest Companions and one of them a man with nothing to bring but a day's carrying. A verse came down about it, which is the measure of how seriously the matter was taken.",
            "bn": "নামগুলো জানার একটাই লাভ: এতে বিদ্রূপটা চোখের সামনে স্পষ্ট হয়ে ওঠে। ব্যাপারটা অচেনা দাতাদের নিয়ে কোনো আবছা সন্দেহ ছিল না। কথাটা বলা হয়েছিল চেনা মানুষদের নিয়ে: একজন সাহাবীদের মধ্যে অন্যতম ধনী, আরেকজনের আনার মতো কিছুই ছিল না, ছিল শুধু এক দিনের বোঝা বওয়া। এ নিয়ে একটা আয়াত নাজিল হয়েছিল, আর বিষয়টাকে কত গুরুত্ব দেওয়া হয়েছিল তা এ থেকেই বোঝা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Gathered in One Remark",
          "bn": "এক কথায় তারা যা জমা করল"
        },
        "p": [
          {
            "en": "As-Sa'di frames it as one of the disgraces of the hypocrites and describes the pattern without softening it: when Allah and His Messenger ﷺ urged charity, the Muslims hastened to it and gave of their wealth each according to his state, some much and some little; so they found fault with the one who gave much, saying his aim was display, and said to the poor man who gave little that Allah had no need of his charity. Then he says Allah met them for their deed, which is how he reads the clause about mockery.",
            "bn": "সা'দী একে মুনাফিকদের কলঙ্কগুলোর একটি বলে ধরেন, আর ধরনটা নরম না করেই খুলে বলেন। আল্লাহ ও তাঁর রাসূল ﷺ যখন দানের জন্য উৎসাহ দিলেন, মুসলিমরা ছুটে এল, আর যার যেমন অবস্থা সে তেমন দিল, কেউ বেশি, কেউ কম। তখন মুনাফিকরা যে বেশি দিল তার দোষ ধরল, বলল তার উদ্দেশ্য লোক দেখানো। আর যে গরিব লোকটি কম দিল, তাকে বলল, তার দানের আল্লাহর কোনো দরকার নেই। এরপর সা'দী বলেন, আল্লাহ তাদের কাজের উপযুক্ত প্রতিফল দিলেন; বিদ্রূপের কথাটিকে তিনি এভাবেই পড়েন।"
          },
          {
            "en": "He then itemises what a single remark of that kind contains. It involves following up the states of the believers and being eager to find something to say about them, and for that he cites 24:19, that those who love immorality to be spread among the believers will have a painful punishment. It involves impugning believers on account of their faith, which he calls disbelief and hatred of the religion. And it involves lamz, fault-finding, which he says is among the major sins in worldly matters and is fouler still when the thing being mocked is an act of obedience.",
            "bn": "এরপর তিনি গুনে দেখান, এমন একটি মন্তব্যের ভেতরে কী কী থাকে। প্রথমত, মু'মিনদের পেছনে লেগে থাকা আর তাদের নিয়ে কিছু একটা বলার সুযোগ খোঁজা। এর দলিল হিসেবে তিনি আনেন ২৪:১৯ আয়াত: যারা চায় মু'মিনদের মধ্যে অশ্লীলতা ছড়াক, তাদের জন্য আছে যন্ত্রণাদায়ক শাস্তি। দ্বিতীয়ত, ঈমানের কারণেই মু'মিনদের খোঁটা দেওয়া; একে তিনি বলেন কুফরী আর দীনের প্রতি বিদ্বেষ। তৃতীয়ত, লাময, অর্থাৎ দোষ ধরা। তিনি বলেন, দুনিয়ার ব্যাপারেও এটা কবীরা গুনাহগুলোর একটি, আর যা নিয়ে বিদ্রূপ চলছে তা যদি আল্লাহর আনুগত্যের কোনো আমল হয়, তবে তো আরও জঘন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Mocked in Kind",
          "bn": "যেমন বিদ্রূপ, তেমন জবাব"
        },
        "p": [
          {
            "en": "The verse's answer uses their own verb: so they ridicule them, Allah ridicules them. At-Tabari notes that he has explained elsewhere the manner in which Allah mocks those of His creation who mock, and does not repeat it here, which is a discipline worth copying. The clause is not elaborated, and the verse moves straight to consequence: and for them is a painful punishment, which at-Tabari glosses as a punishment from Allah on the Day of Resurrection, aching and painful.",
            "bn": "আয়াতের জবাবে তাদেরই ক্রিয়াটি ফিরে আসে: তারা তাদের বিদ্রূপ করে, আল্লাহও তাদের বিদ্রূপ করেন। তাবারী জানান, সৃষ্টির মধ্যে যারা বিদ্রূপ করে তাদের সঙ্গে আল্লাহর বিদ্রূপ কেমন, তা তিনি অন্য জায়গায় ব্যাখ্যা করেছেন, এখানে আর দোহরাচ্ছেন না। এই সংযমটুকু শেখার মতো। আয়াতও কথাটা নিয়ে আর বাড়িয়ে বলে না, সোজা পরিণামে চলে যায়: আর তাদের জন্য আছে যন্ত্রণাদায়ক শাস্তি। তাবারীর ব্যাখ্যায়, কিয়ামতের দিন আল্লাহর পক্ষ থেকে কষ্টদায়ক, যন্ত্রণাময় শাস্তি।"
          },
          {
            "en": "What the verse does not do is defend the givers by proving their sincerity. It does not say the generous man was not showing off, and it does not say the poor man's measure of grain was needed. It moves the question away from the gift altogether and puts it on the people who were watching, which is the only place where anything could be established.",
            "bn": "আয়াত দাতাদের নিয়ত খাঁটি প্রমাণ করে তাদের পক্ষ নেয় না। বলে না যে উদার লোকটি লোক দেখাচ্ছিল না, এও বলে না যে গরিব লোকটির দেওয়া এক মাপ শস্যের দরকার ছিল। প্রশ্নটাকে আয়াত দান থেকেই সরিয়ে নেয়, আর তুলে দেয় যারা তাকিয়ে দেখছিল তাদের ঘাড়ে। কিছু প্রমাণ করা যদি কোথাও সম্ভব হয়, তবে কেবল সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses on Ridicule",
          "bn": "বিদ্রূপ নিয়ে আয়াত"
        },
        "p": [
          {
            "en": "49:11 states the general prohibition and gives the reason inside it: let not a people ridicule another people, perhaps they may be better than them, nor let women ridicule other women, perhaps they may be better than them. The clause about perhaps is the answer to the mockery in our verse, since neither objection could have been made by anyone who took seriously that the person being mocked might be the better of the two.",
            "bn": "৪৯:১১ আয়াত সাধারণ নিষেধটা দেয়, আর কারণটাও তার ভেতরেই বলে দেয়: কোনো সম্প্রদায় যেন অন্য সম্প্রদায়কে ঠাট্টা না করে, হতে পারে তারা এদের চেয়ে উত্তম; আর নারীরাও যেন অন্য নারীদের ঠাট্টা না করে, হতে পারে তারা এদের চেয়ে উত্তম। এই হতে পারে কথাটাই আমাদের আয়াতের বিদ্রূপের জবাব। যাকে ঠাট্টা করা হচ্ছে সে-ই হয়তো দুজনের মধ্যে ভালো, এ কথা যে সত্যিই মনে রাখে, সে এ দুটি আপত্তির একটিও তুলতে পারত না।"
          },
          {
            "en": "9:58 shows the same people complaining about the distribution of the charities rather than about the giving, so the surah has them on both ends of the same transaction. 2:271 answers the first objection from another direction, that disclosing charity is good and concealing it is better, which grants that visibility carries a risk without granting that it settles a motive. And 24:19 is the verse as-Sa'di brought against the eagerness to find something to say.",
            "bn": "৯:৫৮ আয়াতে দেখা যায়, একই লোকেরা দান করা নিয়ে নয়, সদকা বণ্টন নিয়ে অভিযোগ করছে। অর্থাৎ সূরাটি তাদের একই লেনদেনের দুই মাথাতেই দাঁড় করায়। ২:২৭১ আয়াত প্রথম আপত্তির জবাব দেয় অন্য দিক থেকে: দান প্রকাশ্যে করা ভালো, গোপনে করা আরও ভালো। আয়াতটি মেনে নেয় যে প্রকাশ্যে দেওয়ায় ঝুঁকি আছে, কিন্তু এ কথা মানে না যে তা দেখেই নিয়তের বিচার হয়ে যায়। আর ২৪:১৯ সেই আয়াত, যা সা'দী এনেছিলেন অন্যকে নিয়ে বলার সুযোগ খোঁজার বিরুদ্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Auditing Other People's Deeds",
          "bn": "অন্যের আমল যাচাই করা"
        },
        "p": [
          {
            "en": "The verse is practical in a narrow and uncomfortable way, because the behaviour it describes requires attention. Someone had to be watching who put what in, and comparing, and then explaining other people's motives from outside. As-Sa'di names that as the first item in the list: following up the states of the believers and being eager to find something to say. It is a use of attention rather than a slip of the tongue, and it can be measured by how much of a person's noticing goes that way.",
            "bn": "আয়াতটির শিক্ষা কাজের, তবে তা খুব নির্দিষ্ট আর অস্বস্তিকর। কারণ যে আচরণের কথা এখানে, তাতে মনোযোগ লাগে। কাউকে খেয়াল রাখতে হয়েছে কে কী দিল, তুলনা করতে হয়েছে, তারপর বাইরে থেকে অন্যের নিয়ত ব্যাখ্যা করতে হয়েছে। সা'দীর তালিকায় প্রথমেই এটা: মু'মিনদের পেছনে লেগে থাকা আর তাদের নিয়ে কিছু বলার সুযোগ খোঁজা। এটা মুখ ফসকে বলা কথা নয়, মনোযোগ খরচের একটা ধরন। আর এর মাপ হলো, একজন মানুষের খেয়ালের কতটা ওই দিকে যায়।"
          },
          {
            "en": "The second use is for the person being watched. The verse defends two givers without establishing anything about either of their intentions, which means a giver has no obligation to prove his sincerity to the people commenting on it. And the man with a single measure of grain is defended in the same sentence as the man with forty uqiyah of gold, so the smallness of what somebody can manage is not a reason to keep it at home.",
            "bn": "দ্বিতীয় শিক্ষা তার জন্য, যার দিকে তাকিয়ে থাকা হচ্ছে। আয়াত দুই দাতারই পক্ষ নেয়, অথচ কারও নিয়ত সম্পর্কে কিছুই প্রমাণ করে না। অর্থাৎ যারা মন্তব্য করছে, তাদের কাছে নিজের ইখলাস প্রমাণ করার কোনো দায় দাতার নেই। আর চল্লিশ উকিয়া সোনার মালিকের পক্ষ যে বাক্যে নেওয়া হয়েছে, এক মাপ শস্যের লোকটির পক্ষও নেওয়া হয়েছে সেই একই বাক্যে। কাজেই কেউ যতটুকু পারে, তা সামান্য বলে ঘরে রেখে দেওয়ার কোনো কারণ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Before You Comment",
          "bn": "মন্তব্য করার আগে এক দোয়া"
        },
        "p": [
          {
            "en": "The verse gives no supplication; it gives a warning to onlookers. The nearest thing the Quran puts beside it is the clause in 49:11, perhaps they may be better than them, which is not a prayer either but functions as one if a person says it before speaking. Held in mind it removes the ground the two objections in this verse were standing on.",
            "bn": "আয়াতে কোনো দোয়া নেই; আছে যারা পাশে দাঁড়িয়ে দেখে তাদের জন্য একটা সতর্কবাণী। কুরআনে এর সবচেয়ে কাছের কথা ৪৯:১১ আয়াতের সেই অংশ: হতে পারে তারা এদের চেয়ে উত্তম। এটাও দোয়া নয়, কিন্তু মুখ খোলার আগে কেউ কথাটা বলে নিলে দোয়ার কাজই করে। কথাটা মনে থাকলে এ আয়াতের দুটি আপত্তি যে মাটিতে দাঁড়িয়ে ছিল, সেই মাটিটাই সরে যায়।"
          },
          {
            "en": "A sentence in this verse's own vocabulary can be added and claimed as no more than that: O Allah, do not let me find fault with anyone for what he gave You, whether it was much or all he had. It is assembled from the verse's two objections, and it is not a Sunnah du'a. The wording of 49:11 is the safer of the two to carry, and it has the advantage of being a command, which does not need to be believed in order to be obeyed.",
            "bn": "এ আয়াতের নিজের শব্দ থেকে একটা বাক্য যোগ করা যায়, তবে এর বেশি কিছু দাবি না করে: হে আল্লাহ, কেউ আপনাকে যা দিয়েছে, তা অনেক হোক বা তার সর্বস্ব হোক, তা নিয়ে আমাকে কারও দোষ ধরতে দেবেন না। বাক্যটি আয়াতের দুটি আপত্তি থেকে গড়া, এটা সুন্নাহর কোনো দোয়া নয়। দুটোর মধ্যে ৪৯:১১ আয়াতের শব্দই মনে রাখার জন্য বেশি নিরাপদ। তার আরেকটা সুবিধা হলো, সেটা একটা হুকুম; আর হুকুম মানতে হলে আগে তা বিশ্বাস করার দরকার পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Commentary",
          "bn": "নিজের মন্তব্য নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Have I ever explained somebody else's good deed by a motive I had no way of knowing? No amount escaped the objection in this verse, so when I find fault with how somebody gives, is the amount really what I am reacting to? And the small giver was told his gift was not needed: have I ever made a person feel that what they could manage was not worth bringing?",
            "bn": "যে নিয়ত জানার কোনো উপায় আমার ছিল না, তা দিয়ে কি কখনো অন্যের ভালো কাজের ব্যাখ্যা দিয়েছি? এ আয়াতে কোনো পরিমাণই আপত্তি থেকে রেহাই পায়নি; তাহলে কারও দান করার ধরনে আমি যখন দোষ ধরি, আমার আপত্তি কি আসলে পরিমাণ নিয়েই? আর ছোট দাতাকে বলা হয়েছিল তার দানের দরকার নেই: আমার আচরণে কি কখনো কারও মনে হয়েছে যে সে যতটুকু পারে তা আনার মতোই নয়?"
          },
          {
            "en": "Two more. The mockery took attention to keep up, since somebody had to notice who gave what: how much of my noticing goes to auditing what other people do for Allah? And the verse takes the side of people who had already handed over what they had: what would I have to give away before this verse was on my side rather than describing me?",
            "bn": "আরও দুটি প্রশ্ন। এ বিদ্রূপ চালাতে মনোযোগ লাগত, কারণ কাউকে খেয়াল রাখতে হতো কে কী দিল: আল্লাহর জন্য অন্যরা কী করছে তার হিসাব নিতে আমার মনোযোগের কতটা খরচ হয়? আর আয়াত পক্ষ নেয় তাদের, যারা নিজেদের যা ছিল তা আগেই দিয়ে দিয়েছিল: এ আয়াত আমাকে বর্ণনা না করে আমার পক্ষে দাঁড়াবে, তার জন্য আমাকে কী দিয়ে দিতে হতো?"
          }
        ]
      }
    ]
  },
  "9:82": {
    "sections": [
      {
        "h": {
          "en": "Spoken Right After the Heat",
          "bn": "গরমের কথার ঠিক পরে"
        },
        "p": [
          {
            "en": "The verse opens with fa, so, and the so points back to 9:81. There the ones left behind rejoiced at sitting at home after the Messenger of Allah ﷺ had set out, disliked striving with their wealth and their lives, and told each other not to march in the heat. The reply was that the fire of Hell is fiercer in heat. Ibn Kathir's abridged English places this at Tabuk, when the heat was intense and the fruit and the shade had become pleasant.",
            "bn": "আয়াতের শুরু ফা দিয়ে, অর্থাৎ কাজেই। এই কাজেই আমাদের ফিরিয়ে নেয় ৯:৮১ আয়াতে। সেখানে পিছনে থেকে যাওয়া লোকেরা আল্লাহর রাসূল ﷺ রওনা হয়ে যাওয়ার পর ঘরে বসে থাকতে পেরে খুশি হয়েছিল। মাল আর জান দিয়ে জিহাদ করা তাদের অপছন্দ ছিল, আর তারা একে অপরকে বলেছিল, গরমের মধ্যে বেরিয়ো না। জবাব এসেছিল: জাহান্নামের আগুনের তাপ আরও প্রচণ্ড। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ঘটনাটিকে তাবুকের সময়ে রাখে। তখন গরম ছিল তীব্র, আর ফল পেকেছিল, ছায়াও হয়ে উঠেছিল আরামের।"
          },
          {
            "en": "At-Tabari joins the two verses in a single sentence. These men rejoiced at sitting behind the Messenger of Allah, so let them laugh, rejoicing, a little in this passing world over their sitting behind and their distraction from obeying their Lord, for they will weep long in Hell in place of that brief laughter. The Muyassar names them as the hypocrites who stayed behind from the Messenger in the expedition of Tabuk, and Ibn Kathir introduces the verse as a threat to these hypocrites for what they had done.",
            "bn": "তাবারী দুই আয়াতকে জুড়ে দেন এক বাক্যে। এরা আল্লাহর রাসূলের পেছনে বসে থাকতে পেরে খুশি হয়েছিল। কাজেই এই নশ্বর দুনিয়ায় তারা একটু হেসে নিক, নিজেদের বসে থাকা আর রবের আনুগত্য ভুলে খেলায় মেতে থাকা নিয়ে আনন্দ করুক। কারণ দুনিয়ার সেই অল্প হাসির জায়গায় জাহান্নামে তারা কাঁদবে দীর্ঘ সময়। মুয়াসসার তাদের পরিচয় দেয় সেই মুনাফিক হিসেবে, যারা তাবুক অভিযানে রাসূলের সঙ্গে না গিয়ে পিছনে রয়ে গিয়েছিল। ইবন কাসীর আয়াতটি শুরু করেন এই মুনাফিকদের কাজের জন্য তাদের প্রতি এক হুমকি হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Order That Carries a Warning",
          "bn": "আদেশের রূপে হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "Fal-yadhaku qalilan wal-yabku kathiran: let them laugh a little and let them weep much. Both verbs are commands in the third person, and al-Qurtubi opens his first issue on the verse by settling what kind of command this is. It is an imperative, he writes, whose meaning is that of a threat; it is not a command to laugh. He adds a point of form: the lam of the command was originally voweled with a kasra, which was dropped because it was heavy on the tongue.",
            "bn": "ফালইয়াদহাকূ কালীলান ওয়ালইয়াবকূ কাসীরা: তারা একটু হেসে নিক, আর কাঁদুক অনেক। দুটি ক্রিয়াই তৃতীয় পক্ষের প্রতি আদেশ। কুরতুবী এ আয়াতের প্রথম মাসআলাতেই ঠিক করে নেন, এটা কেমন আদেশ। তিনি লেখেন, রূপে এটা আদেশ, কিন্তু অর্থে হুমকি। হাসার কোনো হুকুম এখানে নেই। সঙ্গে তিনি গঠনের একটি কথাও জানান। আদেশের লামে আসলে যের ছিল, উচ্চারণে ভারী লাগে বলে তা ফেলে দেওয়া হয়েছে।"
          },
          {
            "en": "He then records a second reading under qila, it was said: a command in the sense of a statement, meaning that they will laugh a little and weep much. Ma'arif al-Qur'an takes this line. The imperative form is there, it says, but commentators interpret it in the sense of a predicate, a plain report, and the wisdom of putting the report in the form of a command is that it is categorical and certain: this is going to happen as a matter of certainty.",
            "bn": "এরপর কুরতুবী 'বলা হয়েছে' বলে দ্বিতীয় একটি ব্যাখ্যা উল্লেখ করেন। এখানে আদেশটা আসলে সংবাদ: তারা অল্প হাসবে আর অনেক কাঁদবে। মাআরিফুল কুরআন এই পথ ধরে। সেখানে বলা হয়েছে, শব্দটা আদেশের রূপে এলেও তাফসীরকারেরা একে খবর বা বিধেয় অর্থে নেন। খবরকে আদেশের রূপ দেওয়ার হিকমত হলো, এতে কথাটা হয়ে যায় চূড়ান্ত ও নিশ্চিত। অর্থাৎ এমনটা ঘটবেই, এতে কোনো সন্দেহ নেই।"
          },
          {
            "en": "Al-Baghawi spells out the hidden structure in one phrase: its sense is, let them laugh a little, for they will weep much. As-Sa'di reads it the same way: let them enjoy themselves in this abode that is passing away, take pleasure in its delights and amuse themselves with its games, for they will weep much in a painful punishment. Al-Qurtubi gives both readings, threat and report, without choosing between them. Either way, the weeping is not left open.",
            "bn": "বাগাভী এক বাক্যে আয়াতের ভেতরের গঠন খুলে দেন: তারা একটু হেসে নিক, কেননা তারা অনেক কাঁদবে। সা'দীও একইভাবে পড়েন। তাঁর ভাষায়, এই ফুরিয়ে যাওয়া ঘরে তারা মজা লুটে নিক, এর স্বাদে আনন্দ করুক, এর খেলায় মেতে থাকুক। কারণ যন্ত্রণাদায়ক শাস্তিতে তারা কাঁদবে অনেক। কুরতুবী হুমকি আর সংবাদ, দুটি ব্যাখ্যাই দেন, কোনোটিকে বেছে নেন না। যেভাবেই পড়া হোক, কান্নার ব্যাপারটা অনিশ্চিত রাখা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The World Is the Little",
          "bn": "দুনিয়াটাই সেই অল্প"
        },
        "p": [
          {
            "en": "What are the little and the much? Ibn Kathir answers through Ibn Abi Talha from Ibn 'Abbas: the world is little, so let them laugh in it as much as they wish; when the world has ended and they have come to Allah, they will begin a weeping that never ends. He adds that Abu Razin, al-Hasan, Qatada, ar-Rabi' ibn Khuthaym, 'Awn al-'Uqayli and Zayd ibn Aslam said the same. Ma'arif al-Qur'an cites the same words from Ibn 'Abbas through Ibn Abi Hatim.",
            "bn": "অল্প কী, আর অনেক কী? ইবন কাসীর উত্তর দেন ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে: দুনিয়া অল্প, তাই এতে তারা যত খুশি হেসে নিক। দুনিয়া শেষ হয়ে গেলে, তারা আল্লাহর কাছে ফিরে গেলে, শুরু হবে এমন কান্না যা কখনো থামবে না। তিনি জানান, আবূ রাযীন, হাসান, কাতাদা, রাবী ইবন খুসাইম, আওন আল-উকাইলী আর যায়দ ইবন আসলামও একই কথা বলেছেন। মাআরিফুল কুরআন ইবন আবী হাতিমের সূত্রে ইবন আব্বাস (রাঃ)-এর এই কথাই উদ্ধৃত করে।"
          },
          {
            "en": "At-Tabari's chains show how widely the reading was held. In one of them Abu Razin puts it in the voice of Allah: the world is little, let them laugh in it as they please, and when they reach the Hereafter they will weep a weeping that does not stop, and that is the much. Ar-Rabi' ibn Khuthaym, al-Hasan, Qatada and Ibn Zayd each reduce it to two glosses: a little, in this world; much, in the Hereafter or in the Fire. At-Tabari says the people of interpretation held what he held.",
            "bn": "তাবারীর সনদগুলো দেখায়, এই ব্যাখ্যা কত ব্যাপকভাবে প্রচলিত ছিল। একটি বর্ণনায় আবূ রাযীন কথাটা বলেন আল্লাহর জবানিতে: দুনিয়া অল্প, এতে তারা যত ইচ্ছা হেসে নিক। আখিরাতে পৌঁছালে তারা এমন কান্না কাঁদবে যা থামবে না, সেটাই অনেক। রাবী ইবন খুসাইম, হাসান, কাতাদা আর ইবন যায়দ কথাটা নামিয়ে আনেন দুটি ছোট ব্যাখ্যায়: অল্প হলো দুনিয়ায়, অনেক হলো আখিরাতে বা জাহান্নামে। তাবারী জানান, তাফসীরের আলেমরাও তাঁর মতোই বলেছেন।"
          },
          {
            "en": "Two reports add a detail. In at-Tabari's chain from 'Ali from Ibn 'Abbas, the people meant are the hypocrites and the disbelievers who took their religion as mockery and play. And Abu Razin, in another report, sets beside this verse a phrase from 33:16, then you would be given enjoyment only a little, and glosses the little there as until their appointed terms. On this reading the little is a lifespan. It is measured not in hours of laughter but by where the life ends.",
            "bn": "দুটি বর্ণনা আরেকটু যোগ করে। আলীর সূত্রে ইবন আব্বাস (রাঃ) থেকে তাবারীর বর্ণনায় বলা হয়েছে, এরা সেই মুনাফিক ও কাফির, যারা নিজেদের দীনকে ঠাট্টা আর খেলার বস্তু বানিয়েছিল। আর আবূ রাযীন আরেক বর্ণনায় এ আয়াতের পাশে রাখেন ৩৩:১৬ আয়াতের একটি অংশ: তখন তোমাদের অল্পই ভোগ করতে দেওয়া হবে। সেখানকার অল্পের ব্যাখ্যা তিনি দেন, তাদের নির্ধারিত মেয়াদ পর্যন্ত। এই পাঠে অল্প মানে একটা জীবনকাল। একে মাপা হয় না হাসির ঘণ্টা দিয়ে, মাপা হয় জীবনটা কোথায় গিয়ে শেষ হলো তা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Earned First, Then Repaid",
          "bn": "আগে কামাই, পরে প্রতিদান"
        },
        "p": [
          {
            "en": "The verse closes with jaza'an bima kanu yaksibun, as a recompense for what they used to earn. At-Tabari glosses jaza' as a requital from Us to them for their disobedience: they did not march when they were called out against their enemy, and they sat in their homes behind the Messenger of Allah. Yaksibun, he says, means the sins they used to commit. Al-Qurtubi parses jaza'an as an object of purpose, for the sake of the recompense, and the Muyassar names what they earned as hypocrisy and disbelief.",
            "bn": "আয়াত শেষ হয় জাযাআম বিমা কানূ ইয়াকসিবূন দিয়ে: তারা যা কামাই করত তার প্রতিফল হিসেবে। তাবারী জাযার ব্যাখ্যা দেন এভাবে: তাদের নাফরমানির বদলে আমার পক্ষ থেকে তাদের প্রাপ্য। শত্রুর বিরুদ্ধে বের হওয়ার ডাক এলে তারা বের হয়নি, আল্লাহর রাসূলের পেছনে ঘরে বসে ছিল। ইয়াকসিবূন মানে, তাঁর ভাষায়, যে গুনাহ তারা করত। কুরতুবী ব্যাকরণে জাযাআনকে উদ্দেশ্যবাচক কর্ম ধরেন, অর্থাৎ প্রতিফলের জন্যই। আর মুয়াসসার তাদের কামাইয়ের নাম দেয় নিফাক ও কুফর।"
          },
          {
            "en": "As-Sa'di widens the list: their disbelief, their hypocrisy, and their failure to submit to the commands of their Lord. Ibn Zayd, in at-Tabari, reaches for 83:29 to 83:36, where the criminals used to laugh at those who believed, and the scene closes with the believers laughing at the disbelievers and the question: have the disbelievers been repaid for what they used to do? The pairing is his. In both places laughter spent at the wrong time, on the wrong thing, comes back as its opposite.",
            "bn": "সা'দী তালিকাটা আরেকটু বড় করেন: তাদের কুফর, তাদের নিফাক, আর রবের হুকুমের সামনে মাথা নত না করা। তাবারীর বর্ণনায় ইবন যায়দ টেনে আনেন ৮৩:২৯ থেকে ৮৩:৩৬ আয়াত। সেখানে অপরাধীরা ঈমানদারদের নিয়ে হাসত। দৃশ্যটা শেষ হয় এভাবে: সেদিন ঈমানদাররা কাফিরদের নিয়ে হাসবে, আর প্রশ্ন আসবে, কাফিররা যা করত তার প্রতিফল কি তারা পেল? দুই জায়গাকে পাশাপাশি রাখা ইবন যায়দের কাজ। দুই জায়গাতেই ভুল সময়ে, ভুল জিনিসে খরচ করা হাসি ফিরে আসে তার উল্টো রূপে।"
          }
        ]
      },
      {
        "h": {
          "en": "If You Knew What I Know",
          "bn": "আমি যা জানি, তা যদি জানতে"
        },
        "p": [
          {
            "en": "Three commentators bring a hadith under this verse. In at-Tabari, Qatada, after glossing the little and the much, adds: it was mentioned to us that the Prophet of Allah ﷺ said, by the One in whose hand my soul is, if you knew what I know you would laugh little and weep much. Al-Baghawi gives it with his own chain through Shu'ba, from Musa ibn Anas, from Anas. Al-Qurtubi cites a longer wording, which he credits to at-Tirmidhi.",
            "bn": "তিনজন তাফসীরকার এ আয়াতের নিচে একটি হাদীস আনেন। তাবারীর বর্ণনায় কাতাদা অল্প আর অনেকের ব্যাখ্যা দেওয়ার পর যোগ করেন: আমাদের জানানো হয়েছে, আল্লাহর নবী ﷺ বলেছেন, যাঁর হাতে আমার প্রাণ তাঁর কসম, আমি যা জানি তা যদি তোমরা জানতে, তবে অল্প হাসতে আর অনেক কাঁদতে। বাগাভী হাদীসটি আনেন নিজের সনদে, শু'বা থেকে, মূসা ইবন আনাস থেকে, আনাস (রাঃ) থেকে। কুরতুবী আরও দীর্ঘ একটি পাঠ উল্লেখ করেন এবং বলেন, তিরমিযী তা বর্ণনা করেছেন।"
          },
          {
            "en": "Al-Bukhari (6486) narrates it through the same line al-Baghawi uses, Shu'ba from Musa ibn Anas from Anas (RA): The Prophet (ﷺ) said, \"If you knew that which I know, you would laugh little and weep much.\" It is in his Sahih, and he also gives it from Abu Hurayrah (RA). The hadith does not mention this verse. It speaks to believers about what knowledge of the unseen would do to them, and it is general, not a report about 9:82; its placement here rests on the shared words.",
            "bn": "বুখারী (৬৪৮৬) হাদীসটি বর্ণনা করেন সেই একই সূত্রে, যা বাগাভী ব্যবহার করেছেন: শু'বা থেকে, মূসা ইবন আনাস থেকে, আনাস (রাঃ) থেকে। নবী ﷺ বলেছেন: \"আমি যা জানি, তোমরা যদি তা জানতে, তবে অল্প হাসতে আর অনেক কাঁদতে।\" হাদীসটি তাঁর সহীহ গ্রন্থে আছে, আর তিনি আবূ হুরায়রা (রাঃ) থেকেও এটি এনেছেন। হাদীসে এ আয়াতের উল্লেখ নেই। এতে মুমিনদের বলা হচ্ছে, গায়েবের জ্ঞান পেলে তাদের অবস্থা কেমন হতো। তাই এটি সাধারণ বর্ণনা, ৯:৮২ আয়াত সম্পর্কে কোনো খবর নয়। এখানে একে আনার ভিত্তি দুই জায়গার অভিন্ন শব্দগুলো।"
          },
          {
            "en": "Qatada's report in at-Tabari has a sequel, also introduced only with it was mentioned to us: that the Prophet ﷺ was then called to, or told, do not make My servants despair. No chain for it appears in the text read, so it stands here as Qatada's report and no more. A second narration, weep, and if you do not weep then make yourselves weep, appears in Ibn Kathir, al-Qurtubi and al-Baghawi; the chains they show run through Yazid ar-Raqashi, and it is not quoted here because no grading for it appears in the texts read.",
            "bn": "তাবারীতে কাতাদার বর্ণনার একটা পরের অংশও আছে, সেটাও শুধু 'আমাদের জানানো হয়েছে' বলে শুরু: তখন নবী ﷺ-কে ডেকে বলা হলো, কিংবা তাঁকে বলা হলো, আমার বান্দাদের নিরাশ করো না। পড়া লেখায় এর কোনো সনদ নেই, তাই এখানে একে কাতাদার বর্ণনা হিসেবেই রাখা হলো, এর বেশি কিছু নয়। আরেকটি বর্ণনা আছে ইবন কাসীর, কুরতুবী ও বাগাভীতে: কাঁদো, কাঁদতে না পারলে কান্নার চেষ্টা করো। তাঁদের দেখানো সনদগুলো ইয়াযীদ আর-রাকাশীর মধ্য দিয়ে গেছে। পড়া লেখাগুলোতে এর কোনো মান নির্ণয় না থাকায় এখানে তা উদ্ধৃত করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Laughter Weighed, Not Banned",
          "bn": "হাসি মাপা হয়, নিষেধ নয়"
        },
        "p": [
          {
            "en": "None of this makes laughter itself a fault, and al-Qurtubi gives his second issue on the verse to that question. Some people, he writes, would not laugh at all, out of concern for themselves and fear for their state, even when they were righteous servants. Al-Hasan al-Basri was one whom grief had overcome, so that he did not laugh. Ibn Sirin did laugh, and argued against al-Hasan with the words of 53:43: it is He who makes laugh and makes weep.",
            "bn": "এসব থেকে হাসি নিজেই দোষ হয়ে যায় না। কুরতুবী এ আয়াতের দ্বিতীয় মাসআলা রেখেছেন ঠিক এই প্রশ্নের জন্য। তিনি লেখেন, কেউ কেউ একেবারেই হাসতেন না। নিজের ব্যাপারে চিন্তা আর নিজের অবস্থা নিয়ে তীব্র ভয় তাঁদের হাসতে দিত না, যদিও তাঁরা ছিলেন নেককার বান্দা। হাসান বাসরী ছিলেন তাঁদের একজন, দুঃখ তাঁকে এমনভাবে ঘিরে রেখেছিল যে তিনি হাসতেন না। ইবন সীরীন হাসতেন, আর হাসানের বিপক্ষে যুক্তি দিতেন ৫৩:৪৩ আয়াত দিয়ে: তিনিই হাসান, তিনিই কাঁদান।"
          },
          {
            "en": "Al-Qurtubi's own conclusion is measured. The Companions laughed, he says; what is blameworthy and forbidden is too much of it, keeping at it until it takes over a person, which he calls the conduct of fools and of idleness. He cites a report, without naming its source, that much laughter deadens the heart. Weeping out of fear of Allah, of His punishment and the severity of His penalty, he calls praiseworthy. Read this way, the verse warns those it names; it is not a ruling against a cheerful face.",
            "bn": "কুরতুবীর নিজের সিদ্ধান্ত ভারসাম্যপূর্ণ। তিনি বলেন, সাহাবীরা হাসতেন। নিন্দনীয় ও নিষিদ্ধ হলো অতিরিক্ত হাসি, এমনভাবে লেগে থাকা যে হাসিই মানুষটার উপর চেপে বসে। একে তিনি বলেন নির্বোধ আর অকর্মাদের কাজ। উৎসের নাম না দিয়ে তিনি একটি বর্ণনা আনেন যে, বেশি হাসি অন্তরকে মেরে ফেলে। আর আল্লাহর ভয়ে, তাঁর আযাব আর কঠিন শাস্তির ভয়ে কান্নাকে তিনি বলেন প্রশংসনীয়। এভাবে পড়লে আয়াতটি যাদের কথা বলছে তাদেরই সতর্ক করে। হাসিখুশি চেহারার বিরুদ্ধে এটা কোনো ফয়সালা নয়।"
          },
          {
            "en": "A general narration fills in the picture of the Prophet ﷺ himself. Al-Bukhari (6092) narrates from 'A'ishah (RA): \"I never saw the Prophet (ﷺ) laughing to an extent that one could see his palate, but he always used to smile only.\" It is in his Sahih, and no tafsir read here links it to this verse. Beside the verse, it shows that the measure is not laughing against never laughing. The laughter of 9:82 is what at-Tabari described: delight at sitting behind, and distraction from obeying their Lord.",
            "bn": "নবী ﷺ নিজে কেমন ছিলেন, একটি সাধারণ বর্ণনা সে ছবি পূর্ণ করে। বুখারী (৬০৯২) আয়েশা (রাঃ) থেকে বর্ণনা করেন: \"আমি নবী ﷺ-কে কখনো এমনভাবে হাসতে দেখিনি যে তাঁর আলজিভ দেখা যায়। তিনি শুধু মুচকি হাসতেন।\" বর্ণনাটি বুখারীর সহীহ গ্রন্থে আছে, তবে এখানে পড়া কোনো তাফসীর একে এ আয়াতের সঙ্গে যুক্ত করেনি। আয়াতের পাশে রাখলে বোঝা যায়, মাপকাঠিটা হাসা আর কখনো না হাসার মধ্যে নয়। ৯:৮২ আয়াতের হাসি সেটাই, যার বর্ণনা তাবারী দিয়েছেন: পেছনে বসে থাকতে পারার আনন্দ, আর রবের আনুগত্য ভুলে মেতে থাকা।"
          }
        ]
      },
      {
        "h": {
          "en": "No Living Name on the List",
          "bn": "এ তালিকায় জীবিত কারও নাম নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what its passage describes: a group who stayed behind from the Tabuk expedition, whom the Muyassar calls hypocrites and the report from Ibn 'Abbas in at-Tabari calls hypocrites and disbelievers. It licenses nothing against any living person or community. No one alive may be named among those who stayed behind, and no one may say of another believer that his laughter is the laughter of 9:82. The surah itself, in 9:91, lifts the blame from the weak, the sick and those who find nothing to spend.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু সেটুকুই বর্ণনা করে, যা তার প্রসঙ্গ বর্ণনা করে: তাবুক অভিযান থেকে পিছনে থেকে যাওয়া একটি দল। মুয়াসসার তাদের বলে মুনাফিক, আর তাবারীতে ইবন আব্বাস (রাঃ)-এর বর্ণনা বলে মুনাফিক ও কাফির। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। বেঁচে থাকা কারও নাম ওই পিছনে থাকা লোকদের মধ্যে বসানো যাবে না। কোনো মুমিনের হাসি দেখে কেউ বলতে পারে না, এ তো ৯:৮২ আয়াতের হাসি। সূরাটি নিজেই ৯:৯১ আয়াতে দুর্বল, অসুস্থ আর খরচ করার মতো কিছু না পাওয়া লোকদের থেকে দোষ তুলে নিয়েছে।"
          },
          {
            "en": "What the verse leaves the reader is a question about relief. The men of 9:81 had not laughed at a joke; they were glad to have escaped a hard march, and the verse weighs that gladness against what it cost. A reader can ask the same of his own relief. When a duty is put off, a promise quietly dropped, a hard good thing avoided, is the ease that follows worth what comes after it? The verse's own sum is short: a little here, much there, and the exchange called a recompense.",
            "bn": "পাঠকের জন্য আয়াতটি রেখে যায় স্বস্তি নিয়ে একটি প্রশ্ন। ৯:৮১ আয়াতের লোকেরা কোনো কৌতুক শুনে হাসেনি। কঠিন এক সফর এড়াতে পেরে তারা খুশি হয়েছিল, আর আয়াত সেই খুশিকে মেপেছে তার দামের সঙ্গে। নিজের স্বস্তি নিয়েও একই প্রশ্ন করা যায়। কোনো দায়িত্ব পিছিয়ে দিলে, কোনো ওয়াদা চুপচাপ ভেঙে ফেললে, কঠিন কোনো ভালো কাজ এড়িয়ে গেলে যে আরাম আসে, তার পরে যা আসবে তার তুলনায় কি সেটা পোষায়? আয়াতের নিজের হিসাব ছোট: এখানে অল্প, সেখানে অনেক, আর এই বদলের নাম প্রতিফল।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking to Weep in Time",
          "bn": "সময় থাকতে কাঁদার প্রার্থনা"
        },
        "p": [
          {
            "en": "A short supplication in this verse's own vocabulary, offered as a personal prayer, not a narrated one: O Allah, do not make my laughter the laughter of one glad to have escaped what You asked. Give me tears out of fear of You while tears still benefit, and let my little in this world end in what is not taken away. Make me glad at what pleases You and grieved at what I have neglected, before the account is closed and the weeping can no longer change anything.",
            "bn": "এ আয়াতের নিজের শব্দ দিয়ে ছোট একটি দোয়া। এটি কোনো বর্ণিত দোয়া নয়, নিজের পক্ষ থেকে করা প্রার্থনা: হে আল্লাহ, আমার হাসিকে এমন মানুষের হাসি বানাবেন না, যে আপনার চাওয়া কাজ এড়াতে পেরে খুশি। যখনো চোখের পানি কাজে আসে, তখনই আমাকে আপনার ভয়ে কাঁদার তাওফীক দিন। দুনিয়ায় আমার এই অল্পটুকু যেন এমন কিছুতে গিয়ে শেষ হয়, যা কেড়ে নেওয়া হয় না। হিসাব বন্ধ হওয়ার আগেই, কান্না যখনো কিছু বদলাতে পারে, আপনার পছন্দের কাজে আমাকে খুশি করুন আর আমার অবহেলায় আমাকে ব্যথিত করুন।"
          },
          {
            "en": "Questions to sit with. What was I last relieved to have avoided, and had Allah asked it of me? When I laugh, at what or at whom am I laughing? Which comfort am I buying now on credit, and how long will the repayment run? When did the thought of the Hereafter last bring me to tears? And do I judge a smiling believer as careless, when 'A'ishah (RA) describes the laughter of the Prophet ﷺ as a smile?",
            "bn": "কিছু প্রশ্ন, নিজেকে করার জন্য। শেষবার কোন জিনিস এড়াতে পেরে আমি হাঁফ ছেড়েছি, আর আল্লাহ কি সেটা আমার কাছে চেয়েছিলেন? আমি যখন হাসি, কী নিয়ে বা কাকে নিয়ে হাসি? কোন আরামটা আমি এখন বাকিতে কিনছি, আর তার দেনা শোধ চলবে কত দিন? শেষ কবে আখিরাতের কথা ভেবে আমার চোখে পানি এসেছিল? আর হাসিমুখ কোনো মুমিনকে দেখে কি আমি তাকে উদাসীন ভেবে বসি? অথচ আয়েশা (রাঃ) নবী ﷺ-এর হাসির বর্ণনা দিয়েছেন মুচকি হাসি বলে।"
          }
        ]
      }
    ]
  },
  "9:85": {
    "sections": [
      {
        "h": {
          "en": "Said Beside a Grave",
          "bn": "কবরের পাশে বলা"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan and this verse takes its force from the one immediately before it. 9:84 forbids the Prophet ﷺ to pray over any of them who dies, ever, or to stand at his grave, giving the reason that they disbelieved and died defiantly disobedient. Our verse then removes the motive that might still have pulled at someone standing there, and 9:86 shows the same men asking to be left behind when a surah came down enjoining faith and fighting.",
            "bn": "সূরা তাওবা মাদানী। এ আয়াতের জোর আসে ঠিক আগের আয়াত থেকে। ৯:৮৪ আয়াত নবীকে ﷺ নিষেধ করে, তাদের কেউ মারা গেলে কখনো তার জানাযার নামাজ পড়বেন না, তার কবরের পাশেও দাঁড়াবেন না; কারণ তারা কুফরী করেছে আর নাফরমান অবস্থায় মরেছে। এরপর আমাদের আয়াত সেই টানটাই সরিয়ে দেয়, যা সেখানে দাঁড়ানো কারও মনে তখনো কাজ করতে পারত। আর ৯:৮৬ আয়াতে দেখা যায়, ঈমান আর জিহাদের হুকুম নিয়ে সূরা নাজিল হলে এই লোকেরাই পেছনে থেকে যাওয়ার অনুমতি চায়।"
          },
          {
            "en": "At-Tabari joins the two verses explicitly, and his paraphrase is the key to why this sentence stands here at all: do not let the wealth of these hypocrites and their children impress you, O Muhammad ﷺ, so that you pray over one of them when he dies and stand at his grave on account of the abundance of his wealth and his children. The impression is not being warned against in the abstract. It is being warned against at the one place where an estate speaks loudest.",
            "bn": "তাবারী দুই আয়াতকে স্পষ্টভাবে জুড়ে দেন, আর এ বাক্যটি কেন ঠিক এখানে, তার চাবি তাঁর ভাষ্যেই: হে মুহাম্মাদ ﷺ, এ মুনাফিকদের সম্পদ আর সন্তান যেন তোমাকে মুগ্ধ না করে, যার ফলে তাদের কেউ মারা গেলে তার সম্পদ আর সন্তানের প্রাচুর্যের কারণে তুমি তার জানাযার নামাজ পড়বে আর তার কবরের পাশে দাঁড়াবে। এ সতর্কবাণী কোনো তাত্ত্বিক কথা নয়। এটা আসছে ঠিক সেই জায়গায়, যেখানে মৃতের রেখে যাওয়া সম্পদ সবচেয়ে জোরে কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sentence Said Twice",
          "bn": "দুবার বলা বাক্য"
        },
        "p": [
          {
            "en": "This is almost word for word what 9:55 said thirty verses earlier, and the repetition is not an accident of compilation. There the sentence followed the refusal of their charity, so the warning was about admiring the wealth of men whose spending had just been declined. Here it follows a prohibition on funeral prayer, so the warning is about a graveside. One sentence, two situations, and in both of them the same mistake was available.",
            "bn": "ত্রিশ আয়াত আগে ৯:৫৫ আয়াত প্রায় হুবহু এ কথাই বলেছিল, আর এ পুনরাবৃত্তি সংকলনের কোনো দুর্ঘটনা নয়। সেখানে বাক্যটি এসেছিল তাদের দান ফিরিয়ে দেওয়ার পরে; তাই সতর্কবাণীটা ছিল এমন লোকদের সম্পদ দেখে মুগ্ধ হওয়া নিয়ে, যাদের খরচ সবে নাকচ হয়েছে। এখানে বাক্যটি আসে জানাযার নামাজের নিষেধের পরে; তাই সতর্কবাণীটা কবরের পাশ নিয়ে। বাক্য একটাই, পরিস্থিতি দুটো, আর দুই জায়গাতেই একই ভুল করার সুযোগ ছিল।"
          },
          {
            "en": "The wording differs in one small place. At 9:55 the clause reads that Allah intends to punish them with it in the life of this world, and at-Tabari records a disagreement there about whether the phrase belongs earlier in the sentence and the punishment is in the hereafter. Here the phrase is simply in this world, with no room left for the transposition, and as-Suddi is carried in at-Tabari's entry glossing the departing of their souls as being in the life of this world. The second telling settles what the first left open.",
            "bn": "শব্দে একটা ছোট ফারাক আছে। ৯:৫৫ আয়াতে কথাটা এমন: আল্লাহ চান দুনিয়ার জীবনে এগুলো দিয়েই তাদের শাস্তি দিতে। সেখানে তাবারী একটা মতভেদ উল্লেখ করেন: কথাটা কি আসলে বাক্যের আগের অংশের সঙ্গে যুক্ত, আর শাস্তিটা কি আখিরাতে? এখানে কথাটা শুধু দুনিয়াতে, ফলে স্থান বদলের কোনো সুযোগই থাকে না। তাবারীর আলোচনায় সুদ্দীর ব্যাখ্যাও আছে: তাদের প্রাণ বের হওয়াটাও দুনিয়ার জীবনেই। প্রথমবার যা খোলা ছিল, দ্বিতীয়বারের কথা তার ফয়সালা করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Honour but Humiliation",
          "bn": "সম্মান নয়, অপমান"
        },
        "p": [
          {
            "en": "As-Sa'di opens with the inference the verse exists to block: do not be deceived by what Allah gave them in this world of wealth and children, for that is not because of their honour with Him. Then the reversal, stated flatly: rather it is a humiliation from Him toward them. That is a harder claim than saying the wealth is neutral or that it is a test. It reads the giving itself as a move against them, and the rest of his entry explains how a gift can work that way.",
            "bn": "সা'দী শুরুতেই সেই সিদ্ধান্তটা আটকে দেন, যা আটকানোর জন্যই আয়াতটি এসেছে: আল্লাহ দুনিয়াতে তাদের যে সম্পদ আর সন্তান দিয়েছেন, তা দেখে ধোঁকা খাবেন না; এটা তাঁর কাছে তাদের সম্মানের কারণে নয়। তারপর সোজাসুজি উল্টো কথাটা: বরং এটা তাদের প্রতি তাঁর পক্ষ থেকে অপমান। সম্পদ ভালোও না মন্দও না, কিংবা সম্পদ একটা পরীক্ষা, এ কথা বলার চেয়ে এ দাবি অনেক কঠিন। এখানে দেওয়াটাকেই তাদের বিরুদ্ধে একটা চাল হিসেবে পড়া হচ্ছে। দান কীভাবে এভাবে কাজ করে, সা'দীর বাকি আলোচনা তা-ই বুঝিয়ে দেয়।"
          },
          {
            "en": "His mechanism has four moving parts and they run in sequence: they toil in obtaining it, they fear its loss, they are not at ease with it, and they keep meeting hardships and difficulties in it. Then the part that matters most, that it distracts them from Allah and the abode of the hereafter until they depart from this world. The punishment, on this reading, is not an event scheduled later. It is the shape of the whole arrangement while it lasts.",
            "bn": "তাঁর ব্যাখ্যায় চারটি অংশ, চলে একটার পর একটা: সম্পদ জোগাড় করতে তারা খাটে, তা হারানোর ভয়ে থাকে, তা নিয়ে কখনো নিশ্চিন্ত হতে পারে না, আর তার পেছনে বারবার কষ্ট আর ঝামেলায় পড়ে। তারপর সবচেয়ে বড় কথা: এ সম্পদ তাদের আল্লাহ আর আখিরাতের ঘর থেকে গাফেল করে রাখে, যতক্ষণ না তারা দুনিয়া ছেড়ে চলে যায়। এভাবে পড়লে শাস্তি পরে কোনো নির্ধারিত সময়ে ঘটবে এমন ঘটনা নয়। যতদিন এ ব্যবস্থা চলে, পুরো সময়টার চেহারাই শাস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways It Charges",
          "bn": "তিন পথে দাম নেওয়া"
        },
        "p": [
          {
            "en": "At-Tabari puts the mechanism in one long clause, and it names three different charges rather than one. I only gave him what I gave, he has Allah say, in order to punish him with it in this world: with griefs and anxieties; by what I obliged him in it of costs and expenditures and zakah; and by what befalls him in it of losses and calamities. So the same wealth bills him three times over, in worry, in obligation and in accident.",
            "bn": "তাবারী পুরো ব্যাখ্যাটা একটি লম্বা বাক্যে রাখেন, আর তাতে একটি নয়, তিনটি আলাদা দামের কথা আছে। তিনি আল্লাহর কথা হিসেবে বলেন: আমি তাকে যা দিয়েছি, দিয়েছি কেবল এ জন্য যে দুনিয়াতে এ দিয়েই তাকে শাস্তি দেব; দুঃখ আর দুশ্চিন্তা দিয়ে, এতে খরচ, ব্যয় আর যাকাতের যে দায় তার উপর ফরজ করেছি তা দিয়ে, আর এতে তার যে ক্ষতি ও বিপদ ঘটে তা দিয়ে। অর্থাৎ একই সম্পদ তার কাছ থেকে তিনবার দাম আদায় করে: দুশ্চিন্তায়, দায়ে আর দুর্ঘটনায়।"
          },
          {
            "en": "His reading of the closing clause then ties the whole thing to the grave the previous verse had forbidden standing at. And that he should die, so his soul leaves his body, and he parts from what I gave him of wealth and children, so that becomes a regret for him at his death, and a bane upon him then, and a bane upon him in the hereafter, by his dying while denying the oneness of Allah and the prophethood of His prophet ﷺ. The estate and the man separate at exactly the place where an onlooker was most likely to be impressed.",
            "bn": "এরপর আয়াতের শেষ কথাটির তাঁর ব্যাখ্যা পুরো ব্যাপারটাকে বেঁধে দেয় সেই কবরের সঙ্গে, যার পাশে দাঁড়াতে আগের আয়াত নিষেধ করেছিল। তিনি বলেন: আর সে মারা যাবে, তার প্রাণ দেহ ছেড়ে বেরিয়ে যাবে, আর আমি তাকে যে সম্পদ ও সন্তান দিয়েছিলাম তা থেকে সে বিচ্ছিন্ন হবে। ফলে মৃত্যুর সময় সেগুলো তার জন্য আফসোস হয়ে দাঁড়াবে, তখনও তার জন্য বিপদ, আখিরাতেও বিপদ, কারণ সে মরেছে আল্লাহর একত্ব আর তাঁর নবীর ﷺ নবুওয়াত অস্বীকার করা অবস্থায়। সম্পদ আর মানুষটা আলাদা হয় ঠিক সেই জায়গায়, যেখানে দর্শকের মুগ্ধ হওয়ার সম্ভাবনা সবচেয়ে বেশি ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts Still Attached",
          "bn": "অন্তর তখনো জড়ানো"
        },
        "p": [
          {
            "en": "As-Sa'di's closing sentence is the most vivid thing either commentator says here: the love of it had stripped them of everything, so they died with their hearts attached to it and their hearts burning over it. The verb for the departing of the soul is the same one 9:55 used, of a soul going out under pressure, and he puts the pressure inside the man rather than around him. What is being described is not a deathbed scene but a final state of attachment.",
            "bn": "এখানে দুই মুফাসসিরের কথার মধ্যে সবচেয়ে জীবন্ত হলো সা'দীর শেষ বাক্যটি: সম্পদের ভালোবাসা তাদের সবকিছু কেড়ে নিয়েছিল, তাই তারা মরেছে অন্তর সম্পদে জড়ানো অবস্থায়, অন্তর তার জন্য পুড়তে পুড়তে। প্রাণ বের হওয়া বোঝাতে এখানে সেই ক্রিয়াই এসেছে যা ৯:৫৫ আয়াতে ছিল; তা বোঝায় চাপের মুখে প্রাণ বেরিয়ে যাওয়া। সা'দী সেই চাপটা রাখেন মানুষটার চারপাশে নয়, তার ভেতরে। এটা মৃত্যুশয্যার কোনো দৃশ্য নয়; এটা আসক্তির শেষ অবস্থা।"
          },
          {
            "en": "Read beside 9:84 the sequence is complete: a man is buried, the prayer is withheld, the estate is standing there in plain view, and the verse says what the estate had been doing to him all along. Nothing is said about what the mourners owed him or about how the wealth should now be divided. The verse is interested only in correcting what the living are about to conclude from what they can see.",
            "bn": "৯:৮৪ আয়াতের পাশে রেখে পড়লে পুরো ছবিটা মেলে: একজনকে দাফন করা হচ্ছে, তার জানাযার নামাজ পড়া হচ্ছে না, রেখে যাওয়া সম্পদ সবার চোখের সামনে, আর আয়াত জানিয়ে দেয় এতদিন সেই সম্পদ তার সঙ্গে কী করছিল। শোক করতে আসা লোকদের তার প্রতি কী দায় ছিল, বা সম্পদ এখন কীভাবে ভাগ হবে, এ নিয়ে আয়াত কিছুই বলে না। আয়াতের আগ্রহ শুধু একটাই: জীবিতরা চোখের সামনে যা দেখছে, তা থেকে যে সিদ্ধান্তে তারা পৌঁছাতে যাচ্ছে, সেটা শুধরে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses on the Same Reading",
          "bn": "একই পাঠের আয়াত"
        },
        "p": [
          {
            "en": "9:55 is the twin and the article on it carries the fuller discussion of the readings, including at-Tabari's three and as-Sa'di's account of the hardship of acquiring. 9:69 sets the same men beside the nations before them, who were stronger in power and more abundant in wealth and children, and had their portion. 3:178 states the general rule in the same shape, that the extension of time is not better for them.",
            "bn": "৯:৫৫ আয়াত এর জোড়া, আর সেটির প্রবন্ধেই পাঠগুলোর পূর্ণ আলোচনা আছে, তাবারীর তিনটি আর উপার্জনের কষ্ট নিয়ে সা'দীর বিবরণসহ। ৯:৬৯ আয়াত এ লোকদের দাঁড় করায় তাদের পূর্ববর্তী জাতিগুলোর পাশে, যারা শক্তিতে ছিল আরও প্রবল, সম্পদ আর সন্তানেও ছিল বেশি, আর নিজেদের ভাগ ভোগ করে গেছে। ৩:১৭৮ আয়াত একই ছাঁচে সাধারণ নিয়মটি বলে দেয়: অবকাশ পাওয়া তাদের জন্য ভালো নয়।"
          },
          {
            "en": "8:28 and 63:9 supply the believer's version of the same two nouns. The first names wealth and children as a trial with a great reward kept with Allah; the second warns the believers themselves not to let wealth and children divert them from the remembrance of Allah, and calls those who allow it the losers. The same two things, then, are a trial for one man and a punishment for another, and what decides which is not the amount but the attachment.",
            "bn": "৮:২৮ আর ৬৩:৯ আয়াতে একই দুটি শব্দ আসে মু'মিনদের প্রসঙ্গে। প্রথমটি সম্পদ আর সন্তানকে বলে পরীক্ষা, আর জানায় আল্লাহর কাছে আছে মহা প্রতিদান। দ্বিতীয়টি খোদ মু'মিনদেরই সতর্ক করে, সম্পদ আর সন্তান যেন তাদের আল্লাহর জিকির থেকে গাফেল না করে; আর যারা তা হতে দেয়, তাদের বলে ক্ষতিগ্রস্ত। তাহলে একই দুটি জিনিস একজনের জন্য পরীক্ষা, আরেকজনের জন্য শাস্তি। কোনটা হবে তা ঠিক করে পরিমাণ নয়, অন্তর কতটা জড়িয়ে আছে তা।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Funeral Tells You",
          "bn": "জানাযা আপনাকে কী বলে"
        },
        "p": [
          {
            "en": "The practical setting of this verse is worth keeping, because it is the setting where the mistake is hardest to resist. At a graveside the estate is visible, the standing of the family is visible, and a verdict about a life is being formed quickly by everyone present. At-Tabari's paraphrase says the danger plainly, that the abundance of a man's wealth and children could move even the Prophet ﷺ to stand there, and the verse was sent to remove that pull rather than to reproach anyone for feeling it.",
            "bn": "এ আয়াতের বাস্তব প্রেক্ষাপটটা মনে রাখার মতো, কারণ এখানেই ভুলটা এড়ানো সবচেয়ে কঠিন। কবরের পাশে রেখে যাওয়া সম্পদ চোখে পড়ে, পরিবারের মান-মর্যাদাও চোখে পড়ে, আর উপস্থিত সবাই দ্রুত একটা জীবন নিয়ে রায় দিয়ে ফেলে। তাবারীর ভাষ্য বিপদটা খোলাখুলি বলে: কারও সম্পদ আর সন্তানের প্রাচুর্য এমনকি নবীকেও ﷺ সেখানে দাঁড়াতে টানতে পারত। আয়াত নাজিল হয়েছিল সেই টান সরিয়ে দিতে, টান অনুভব করার জন্য কাউকে তিরস্কার করতে নয়।"
          },
          {
            "en": "Turned toward the reader it produces one plain question with an answer he can check. If somebody's standing in my eyes rises with what he leaves behind, then I am doing at a distance what this verse was sent to stop at a graveside. And as-Sa'di's four parts are a test that runs the other way too: whatever I am holding, do I toil for it, fear losing it, fail to rest in it, and find that it keeps arranging my attention away from Allah?",
            "bn": "পাঠকের দিকে ফেরালে এ থেকে একটা সোজা প্রশ্ন দাঁড়ায়, যার জবাব তিনি নিজেই মিলিয়ে দেখতে পারেন। কেউ কী রেখে গেল তা দেখে যদি আমার চোখে তার মর্যাদা বাড়ে, তাহলে কবরের পাশে যা থামাতে আয়াতটি নাজিল হয়েছিল, দূরে বসে আমি সেটাই করছি। আর সা'দীর চারটি অংশ দিয়ে উল্টো দিক থেকেও নিজেকে যাচাই করা যায়: যা আমি আঁকড়ে আছি, তার জন্য কি খাটছি, তা হারানোর ভয়ে থাকি, তাতে স্বস্তি পাই না, আর দেখি সেটা বারবার আমার মনোযোগ আল্লাহ থেকে সরিয়ে নিচ্ছে?"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer at a Burial",
          "bn": "দাফনের সময় এক দোয়া"
        },
        "p": [
          {
            "en": "The verse carries no supplication, and the passage around it is about a prayer being withheld rather than offered, so nothing here can be turned into a form of words for a funeral. What it does leave a believer wanting is the opposite of the state it describes: not to die with the heart attached to what is being left behind. 63:9's warning is the nearest thing to a prayer in the same vocabulary, said as a reminder rather than a request.",
            "bn": "আয়াতে কোনো দোয়া নেই। আশপাশের আয়াতগুলোও জানাযার নামাজ পড়া নিয়ে নয়, তা বন্ধ রাখা নিয়ে; তাই এখান থেকে জানাযার জন্য কোনো দোয়ার বাক্য বানানো যায় না। তবে আয়াত যে অবস্থার বর্ণনা দেয়, মু'মিনের মনে তার উল্টোটা পাওয়ার আকাঙ্ক্ষা জাগে: রেখে যাওয়া জিনিসে অন্তর জড়ানো অবস্থায় যেন মরতে না হয়। একই শব্দে দোয়ার সবচেয়ে কাছের জিনিস ৬৩:৯ আয়াতের সতর্কবাণী, যা বলা হবে চাওয়া হিসেবে নয়, নিজেকে মনে করিয়ে দেওয়া হিসেবে।"
          },
          {
            "en": "A sentence in this verse's own vocabulary can be added and claimed as no more than that: O Allah, when my soul goes out, do not let it go out attached to what I am leaving, and do not let what You gave me be what You punish me with. It is assembled from the verse's closing clause and from as-Sa'di's last sentence on it, and it is not a Sunnah du'a.",
            "bn": "এ আয়াতের নিজের শব্দ থেকে একটা বাক্য যোগ করা যায়, তবে এর বেশি কিছু দাবি না করে: হে আল্লাহ, আমার প্রাণ যখন বের হবে, তখন যা রেখে যাচ্ছি তাতে জড়ানো অবস্থায় যেন বের না হয়; আর আপনি আমাকে যা দিয়েছেন, তা দিয়েই আমাকে শাস্তি দেবেন না। বাক্যটি আয়াতের শেষ কথা আর সে বিষয়ে সা'দীর শেষ বাক্য থেকে গড়া, এটা সুন্নাহর কোনো দোয়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions Beside a Grave",
          "bn": "কবরের পাশে প্রশ্ন"
        },
        "p": [
          {
            "en": "A graveside is where wealth speaks loudest, so have I ever adjusted my respect for a man according to what he left behind? The verse says the giving was never a mark of honour with Allah, so where have I read somebody's comfort as a sign that Allah approves of him? And the sentence is repeated thirty verses after the first time: what is it about this particular mistake that needs telling twice?",
            "bn": "কবরের পাশেই সম্পদ সবচেয়ে জোরে কথা বলে; তাহলে কেউ কী রেখে গেল, তা দেখে কি কখনো তার প্রতি আমার শ্রদ্ধা কমেছে বা বেড়েছে? আয়াত বলছে, ওই দেওয়াটা কখনোই আল্লাহর কাছে সম্মানের চিহ্ন ছিল না; তাহলে কোথায় আমি কারও সচ্ছলতাকে ধরে নিয়েছি আল্লাহর সন্তুষ্টির নিদর্শন হিসেবে? আর প্রথমবারের ত্রিশ আয়াত পরে বাক্যটি আবার এসেছে: এই বিশেষ ভুলটার মধ্যে এমন কী আছে যে তা দুবার বলতে হয়?"
          },
          {
            "en": "Two more. The punishment described includes the anxiety of holding on, the obligations that come attached, and the accidents that arrive anyway: what am I holding that is charging me in all three currencies at once? And the verse ends where the man ends, so if my own account closed this year, what would the last state of my heart have been attached to?",
            "bn": "আরও দুটি প্রশ্ন। আয়াতের শাস্তির মধ্যে আছে আঁকড়ে ধরে রাখার দুশ্চিন্তা, সঙ্গে চাপানো দায়দায়িত্ব, আর যা কিছুতেই ঠেকানো যায় না সেই দুর্ঘটনা: আমার কাছে এমন কী আছে, যা একসঙ্গে এই তিন মুদ্রাতেই আমার কাছ থেকে দাম আদায় করছে? আর লোকটি যেখানে শেষ, আয়াতও সেখানে শেষ। তাহলে এ বছরই যদি আমার হিসাবের খাতা বন্ধ হয়ে যেত, আমার অন্তরের শেষ অবস্থা কীসে জড়িয়ে থাকত?"
          }
        ]
      }
    ]
  },
  "9:88": {
    "sections": [
      {
        "h": {
          "en": "One Word Turns the Page",
          "bn": "একটি শব্দে পাতা ওল্টায়"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan and this verse is a hinge. For many verses the surah has been describing men who asked to be excused, were satisfied to sit with those who stay behind, and had their hearts sealed over, which is where 9:87 leaves them. Then comes lakin, but, and the sentence turns to the Messenger ﷺ and those who believed with him. 9:89 completes the turn with what Allah has prepared for them, gardens beneath which rivers flow.",
            "bn": "সূরা তাওবা মাদানী, আর এ আয়াতটি একটা মোড়। অনেক আয়াত ধরে সূরাটি বলে আসছে এমন লোকদের কথা, যারা অব্যাহতি চেয়েছে, পেছনে পড়ে থাকা লোকদের সঙ্গে বসে থাকাতেই খুশি হয়েছে, আর যাদের অন্তরে মোহর মেরে দেওয়া হয়েছে; ৯:৮৭ আয়াত তাদের সেখানেই রেখে যায়। এরপর আসে লাকিন, অর্থাৎ কিন্তু; আর বাক্যটি ঘুরে যায় রাসূল ﷺ আর তাঁর সঙ্গে যারা ঈমান এনেছেন তাঁদের দিকে। ৯:৮৯ আয়াত মোড় ঘোরাটা পূর্ণ করে, আল্লাহ তাঁদের জন্য কী তৈরি রেখেছেন তা জানিয়ে: জান্নাত, যার তলদেশ দিয়ে নদী বয়ে চলে।"
          },
          {
            "en": "At-Tabari makes the contrast explicit rather than leaving it to the particle. These hypocrites whose stories I have related, he writes, did not fight the idolaters; but the Messenger Muhammad ﷺ and those who affirmed Allah and His Messenger with him, they are the ones who fought the idolaters with their wealth and their selves, so they spent their wealth in their striving and wearied their selves in their fighting and gave them up. Two verbs are supplied where the verse has one: they spent, and they wearied.",
            "bn": "তাবারী তুলনাটা শুধু শব্দকণার উপর ছেড়ে না দিয়ে খুলে বলেন। তিনি লেখেন: এই মুনাফিকরা, যাদের কাহিনি আমি বলেছি, মুশরিকদের বিরুদ্ধে লড়েনি; কিন্তু রাসূল মুহাম্মাদ ﷺ আর তাঁর সঙ্গে যারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছেন, তাঁরাই মুশরিকদের বিরুদ্ধে লড়েছেন নিজেদের মাল আর জান দিয়ে। তাঁরা জিহাদে নিজেদের মাল খরচ করেছেন, লড়াইয়ে নিজেদের জানকে ক্লান্ত করেছেন, আর সেগুলো উৎসর্গ করেছেন। আয়াতে ক্রিয়া একটি, তাবারী সেখানে দুটি দেন: তাঁরা খরচ করেছেন, আর তাঁরা ক্লান্ত করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wealth and Selves Again",
          "bn": "আবার মাল আর জান"
        },
        "p": [
          {
            "en": "The pair of nouns in this verse has been running through the surah from early on. 9:20 says those who believed and emigrated and strove with their wealth and their lives are greater in rank; 9:41 commands, go forth light or heavy and strive with your wealth and your lives; 9:44 says believers do not ask to be excused from striving with their wealth and their lives; 9:81 describes the ones who stayed disliking to strive with their wealth and their lives. The same two things are asked of everybody in the surah.",
            "bn": "এ আয়াতের শব্দজোড়াটি সূরার শুরুর দিক থেকেই বারবার আসছে। ৯:২০ আয়াত বলে, যারা ঈমান এনেছে, হিজরত করেছে আর নিজেদের মাল ও জান দিয়ে জিহাদ করেছে, মর্যাদায় তারাই বড়। ৯:৪১ আয়াত হুকুম দেয়: হালকা হও বা ভারী, বেরিয়ে পড়ো, আর নিজেদের মাল ও জান দিয়ে জিহাদ করো। ৯:৪৪ আয়াত বলে, মু'মিনরা মাল ও জান দিয়ে জিহাদ করা থেকে অব্যাহতি চায় না। ৯:৮১ আয়াতে আছে সেই লোকদের কথা, যারা পেছনে থেকে গিয়েছিল আর মাল ও জান দিয়ে জিহাদ করা অপছন্দ করেছিল। সূরাজুড়ে সবার কাছে চাওয়া হয় একই দুটি জিনিস।"
          },
          {
            "en": "That repetition is what makes the contrast in our verse land. The two groups were not distinguished by what they had at their disposal; several of the men who asked to stay were the ones with means, as 9:86 says of those of wealth among them. They were distinguished by what the same two things were used for. And 9:111 later states the transaction outright, that Allah has purchased from the believers their lives and their properties, with Paradise as the price.",
            "bn": "এই পুনরাবৃত্তির কারণেই আমাদের আয়াতের তুলনাটা মনে গেঁথে যায়। দুই দলের পার্থক্য তাদের হাতে কী ছিল তা নিয়ে নয়; যারা থেকে যেতে চেয়েছিল, তাদের কয়েকজন ছিল সামর্থ্যবান, ৯:৮৬ আয়াত যেমন তাদের মধ্যকার সম্পদশালীদের কথা বলে। পার্থক্য ছিল একই দুটি জিনিস কোন কাজে লাগানো হলো, তাতে। পরে ৯:১১১ আয়াত লেনদেনটা সরাসরি বলে দেয়: আল্লাহ মু'মিনদের কাছ থেকে তাদের জান আর মাল কিনে নিয়েছেন, বিনিময়ে জান্নাত।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Sluggish, but Glad",
          "bn": "গড়িমসি নয়, খুশি"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as an answer to a worry the previous verses could raise, namely what happens to the work when the unwilling stay home. If these hypocrites stay back from the striving, he writes, Allah will do without them, and Allah has servants and select ones among His creation whom He singled out with His favour, who undertake this matter. The verse's own subject is then named as the answer: the Messenger ﷺ and those who believed with him.",
            "bn": "সা'দী আয়াতটিকে পড়েন এমন এক দুশ্চিন্তার জবাব হিসেবে, যা আগের আয়াতগুলো পড়ে মনে জাগতে পারে: অনিচ্ছুকরা ঘরে বসে থাকলে কাজটার কী হবে? তিনি লেখেন, এই মুনাফিকরা যদি জিহাদ থেকে পিছিয়ে থাকে, আল্লাহ তাদের ছাড়াই কাজ চালিয়ে নেবেন। আল্লাহর এমন বান্দা আছে, সৃষ্টির মধ্যে এমন বাছাই করা মানুষ আছে, যাদের তিনি নিজের অনুগ্রহে বেছে নিয়েছেন, আর তারাই এ দায়িত্ব কাঁধে নেয়। তারপর তিনি জবাব হিসেবে আয়াতের নিজের বিষয়টির নাম নেন: রাসূল ﷺ আর তাঁর সঙ্গে যারা ঈমান এনেছেন।"
          },
          {
            "en": "Then he adds the manner, which the verse itself does not state: they fought with their wealth and their selves, not sluggish and not lazy, but rather joyful and glad. That is the sharpest difference he draws between the two groups, and it is not about output. Both a reluctant man and a glad man may carry a load; as-Sa'di is pointing at what the carrying felt like from inside, and the surah has already shown the other side of that in men who called it a burden.",
            "bn": "তারপর তিনি যোগ করেন, তাঁরা কেমন মনে লড়েছেন, যা আয়াতে সরাসরি নেই: তাঁরা নিজেদের মাল আর জান দিয়ে লড়েছেন, গড়িমসি করে নয়, অলসভাবে নয়, বরং আনন্দ আর খুশিমনে। দুই দলের মধ্যে তিনি যত পার্থক্য দেখান, এটাই সবচেয়ে তীক্ষ্ণ, আর এর সম্পর্ক কাজের পরিমাণের সঙ্গে নয়। অনিচ্ছুক লোকও বোঝা বইতে পারে, খুশি লোকও পারে। সা'দী দেখাচ্ছেন, ভেতর থেকে সেই বোঝা বওয়া কেমন লাগত। আর এর উল্টো দিকটা সূরা আগেই দেখিয়েছে সেই লোকদের মধ্যে, যারা একে বোঝা বলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Good Things, Unlisted",
          "bn": "যাবতীয় কল্যাণ, তালিকা ছাড়া"
        },
        "p": [
          {
            "en": "The first of the two promises is a plural with no inventory attached: for them are the khayrat, the good things. At-Tabari reads them as the good things of the hereafter and names three, its women, its gardens and its bliss, then notes the singular khayrah and glosses it as the excellent one of anything. Ibn Kathir puts them in the hereafter too, in the gardens of al-Firdaws and the high grades.",
            "bn": "দুটি ওয়াদার প্রথমটি একটি বহুবচন শব্দ, সঙ্গে কোনো তালিকা নেই: তাঁদের জন্য আছে খায়রাত, অর্থাৎ যাবতীয় কল্যাণ। তাবারী এগুলোকে আখিরাতের কল্যাণ বলে ধরেন এবং তিনটির নাম করেন: সেখানকার নারী, সেখানকার বাগান আর সেখানকার নিয়ামত। তারপর একবচন খায়রা শব্দটির কথা তুলে বলেন, এর মানে যেকোনো জিনিসের সেরাটা। ইবনু কাসীরও এগুলোকে আখিরাতেই রাখেন: জান্নাতুল ফিরদাউসে আর উঁচু মর্যাদার স্তরে।"
          },
          {
            "en": "As-Sa'di widens it in the other direction: the many good things in this world and the hereafter. Reading the two together, the plural is left open on purpose, and a reader is not being handed a catalogue to compare with what he wanted. The second promise is the one that carries the judgement. They are the muflihun, which at-Tabari glosses as those who abide for ever in the gardens, remaining in them, winning them, and as-Sa'di as those who triumphed with the highest objects of desire and the most complete of wishes.",
            "bn": "সা'দী এর পরিধি বাড়ান অন্য দিকে: দুনিয়া ও আখিরাতের অনেক কল্যাণ। দুজনের কথা একসঙ্গে পড়লে বোঝা যায়, বহুবচনটি ইচ্ছে করেই খোলা রাখা হয়েছে; পাঠকের হাতে এমন কোনো ফর্দ ধরিয়ে দেওয়া হচ্ছে না, যা তিনি নিজের চাওয়ার সঙ্গে মিলিয়ে দেখবেন। রায়টা আসে দ্বিতীয় ওয়াদায়: তাঁরাই মুফলিহূন। তাবারীর ব্যাখ্যায়, যাঁরা জান্নাতে চিরকাল থাকবেন, সেখানেই থেকে যাবেন, তা জয় করে নেবেন; আর সা'দীর ব্যাখ্যায়, যাঁরা পেয়েছেন সবচেয়ে উঁচু কাম্য বস্তু আর সবচেয়ে পূর্ণ আকাঙ্ক্ষা।"
          },
          {
            "en": "9:89 then itemises what was left unlisted, and it does so in the words this surah has used before: Allah has prepared for them gardens beneath which rivers flow, wherein they abide eternally, and that is the great attainment. The last phrase is the one 9:72 also ends on, and there it came after a clause saying that approval from Allah is greater than the gardens themselves. Read together, the two verses give the same reward twice, once itemised and once ranked.",
            "bn": "এরপর ৯:৮৯ আয়াত না-গোনা জিনিসগুলো গুনিয়ে দেয়, আর তা করে এ সূরায় আগে ব্যবহৃত শব্দেই: আল্লাহ তাঁদের জন্য তৈরি রেখেছেন জান্নাত, যার তলদেশ দিয়ে নদী বয়ে চলে, সেখানে তাঁরা চিরকাল থাকবেন, আর এটাই মহাসফলতা। এই শেষ কথাটি দিয়েই ৯:৭২ আয়াতও শেষ হয়েছে, আর সেখানে এর আগে বলা হয়েছিল, আল্লাহর সন্তুষ্টি জান্নাতের চেয়েও বড়। দুই আয়াত মিলিয়ে পড়লে একই পুরস্কার দুবার পাওয়া যায়: একবার তালিকা ধরে, একবার মর্যাদার ক্রমে।"
          }
        ]
      },
      {
        "h": {
          "en": "Named With the Messenger",
          "bn": "রাসূলের ﷺ সঙ্গে নাম"
        },
        "p": [
          {
            "en": "The subject of the verse is not the believers alone. It is the Messenger ﷺ and those who believed with him, in that order, and the two promises are made to the pair of them together. Nothing is divided out: the good things and the success are stated for the whole company. In a surah that has spent dozens of verses separating one group from another, this sentence puts a set of ordinary people in the same clause as the Prophet ﷺ.",
            "bn": "আয়াতের বিষয় কেবল মু'মিনরা নন। বিষয় হলেন রাসূল ﷺ আর তাঁর সঙ্গে যারা ঈমান এনেছেন, এই ক্রমে; আর দুটি ওয়াদাই করা হয়েছে দুজনকে একসঙ্গে। কিছুই ভাগাভাগি করা হয়নি: কল্যাণ আর সফলতা পুরো দলের জন্যই। যে সূরা ডজন ডজন আয়াত খরচ করেছে এক দলকে আরেক দল থেকে আলাদা করতে, তার এই বাক্যটি সাধারণ কিছু মানুষকে নবীর ﷺ সঙ্গে একই বাক্যাংশে বসিয়ে দেয়।"
          },
          {
            "en": "That is worth noticing for what it says about company. The men described are not solitary strivers; they are those who believed with him and fought with him, and the verse's grammar keeps them attached to the person they followed. Set against 9:87, where the other group is satisfied to sit with those who stay behind, the surah has put the same structure on both sides: in each case people ended up doing what the company they chose was doing.",
            "bn": "সঙ্গ সম্পর্কে এ থেকে একটা কথা পাওয়া যায়, তাই বিষয়টা খেয়াল করার মতো। যাঁদের কথা বলা হচ্ছে, তাঁরা একা একা সংগ্রাম করা মানুষ নন; তাঁরা সেই লোক, যাঁরা তাঁর সঙ্গে ঈমান এনেছেন আর তাঁর সঙ্গে লড়েছেন। আয়াতের বাক্যগঠন তাঁদের জুড়ে রাখে তাঁদের অনুসরণ করা মানুষটির সঙ্গেই। ৯:৮৭ আয়াতের সঙ্গে মিলিয়ে দেখুন, যেখানে অন্য দলটি পেছনে পড়ে থাকা লোকদের সঙ্গে বসে থাকাতেই খুশি। সূরা দুই দিকেই একই গড়ন রেখেছে: দুই ক্ষেত্রেই মানুষ শেষে তা-ই করেছে, যা তাদের বেছে নেওয়া সঙ্গীরা করছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Which One You Give",
          "bn": "দুটোর কোনটা আপনি দেন"
        },
        "p": [
          {
            "en": "The practical question the verse puts is simple and it is answerable. Of the two things named, wealth and self, which does a person find easier to give? Money without time, or time without money, is the ordinary compromise, and the surah keeps naming both together so that neither can stand in for the other. At-Tabari's two verbs are the test taken together, and neither of them settles for the other: they spent their wealth, and they wearied their selves.",
            "bn": "আয়াত যে বাস্তব প্রশ্নটা সামনে আনে, তা সহজ, আর তার উত্তরও দেওয়া যায়। যে দুটি জিনিসের নাম এসেছে, মাল আর জান, এর কোনটা দিতে মানুষের সহজ লাগে? সময় না দিয়ে টাকা দেওয়া, কিংবা টাকা না দিয়ে সময় দেওয়া, এটাই সাধারণ আপস। আর সূরা দুটোর নাম বারবার একসঙ্গে নেয়, যাতে একটা দিয়ে অন্যটার কাজ চালানো না যায়। তাবারীর দুটি ক্রিয়া মিলেই এই পরীক্ষা, কোনোটাই অন্যটার বদলে চলে না: তাঁরা নিজেদের মাল খরচ করেছেন, আর নিজেদের জান ক্লান্ত করেছেন।"
          },
          {
            "en": "As-Sa'di's addition gives the harder half of the test. If the work is being done sluggishly and unwillingly, it is still being done, and the verse would still count the output; but his description of the same people as joyful and glad marks a difference a person can feel in himself long before anybody else could see it. And his opening remark removes the last excuse: if the unwilling stay home, Allah will do without them, so nobody is indispensable except to his own account.",
            "bn": "পরীক্ষার কঠিন অর্ধেকটা আসে সা'দীর সংযোজন থেকে। কাজটা গড়িমসি করে, অনিচ্ছায় হলেও তো হচ্ছে, আর আয়াত সেই কাজও হিসাবে ধরত। কিন্তু একই লোকদের তিনি যে আনন্দিত আর খুশি বলেছেন, তা এমন এক পার্থক্য দেখায় যা অন্য কারও চোখে পড়ার অনেক আগেই মানুষ নিজের ভেতরে টের পায়। আর তাঁর শুরুর কথাটি শেষ অজুহাতটাও কেড়ে নেয়: অনিচ্ছুকরা ঘরে বসে থাকলে আল্লাহ তাদের ছাড়াই কাজ চালিয়ে নেবেন। কাজেই কেউ অপরিহার্য নয়, শুধু নিজের হিসাবের বেলায় ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer to Be Counted In",
          "bn": "তাঁদের দলে শামিল হওয়ার দোয়া"
        },
        "p": [
          {
            "en": "The verse is a description and a promise rather than a supplication, and what a reader is left wanting is to be inside its subject: among those who believed with him and gave both things. The Quran's nearest wording for that wish is 9:111, which states the exchange as already transacted, that Allah has purchased from the believers their lives and their properties, with Paradise as the price, and calls it a true promise binding upon Him.",
            "bn": "আয়াতটি দোয়া নয়, একটি বর্ণনা আর একটি ওয়াদা। পাঠকের মনে যে চাওয়া থেকে যায় তা হলো এর বিষয়ের ভেতরে জায়গা পাওয়া: তাঁর সঙ্গে যারা ঈমান এনেছেন আর দুটো জিনিসই দিয়েছেন, তাঁদের মধ্যে থাকা। এ চাওয়ার সবচেয়ে কাছের কুরআনী শব্দ ৯:১১১ আয়াত। আয়াতটি লেনদেনটাকে আগেই সম্পন্ন বলে জানায়: আল্লাহ মু'মিনদের কাছ থেকে তাদের জান আর মাল কিনে নিয়েছেন, বিনিময়ে জান্নাত। আর একে বলে তাঁর দায়িত্বে থাকা সত্য ওয়াদা।"
          },
          {
            "en": "A sentence in this verse's own vocabulary can be added and claimed as no more than that: O Allah, count me among those who believed with him, and take from my wealth and from my self before You have to ask. It is assembled from the verse's subject and its pair of nouns, and it is not a Sunnah du'a. The wording of 9:111 is the safer of the two and has the advantage of being a statement, which needs no sincerity to be true.",
            "bn": "এ আয়াতের নিজের শব্দ থেকে একটা বাক্য যোগ করা যায়, তবে এর বেশি কিছু দাবি না করে: হে আল্লাহ, আমাকে তাঁদের মধ্যে গণ্য করুন, যারা তাঁর সঙ্গে ঈমান এনেছেন; আর আপনার চাওয়ার আগেই আমার মাল থেকে আর আমার জান থেকে নিয়ে নিন। বাক্যটি আয়াতের বিষয় আর তার শব্দজোড়া থেকে গড়া, এটা সুন্নাহর কোনো দোয়া নয়। দুটোর মধ্যে ৯:১১১ আয়াতের শব্দই বেশি নিরাপদ। তার আরেকটা সুবিধা হলো, সেটা একটা বিবৃতি; সত্য হওয়ার জন্য তার কারও ইখলাসের প্রয়োজন হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About the Pair",
          "bn": "সেই জোড়া নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "The same two things were asked of both groups, so of my wealth and my self, which do I find easier to give, and what does that answer expose? The verse promises the good things without listing them: what would I put on that list, and how much of my version is about this world? And the contrast is drawn with a single word, but: who is on the other side of that word in my own life?",
            "bn": "একই দুটি জিনিস চাওয়া হয়েছিল দুই দলের কাছেই; তাহলে আমার মাল আর আমার জান, এর কোনটা দিতে আমার সহজ লাগে, আর সেই উত্তর আমার সম্পর্কে কী ফাঁস করে দেয়? আয়াত কল্যাণের ওয়াদা করে, কিন্তু তালিকা দেয় না: সেই তালিকায় আমি কী রাখতাম, আর আমার তালিকার কতটা এই দুনিয়ার জিনিস? আর তুলনাটা টানা হয়েছে মাত্র একটি শব্দে, কিন্তু: আমার নিজের জীবনে ওই শব্দের ওপারে কে দাঁড়িয়ে আছে?"
          },
          {
            "en": "Two more. They are called the successful for what they spent rather than for what they got: what would my own definition of a successful year be, and whose definition is it? And the verse keeps them attached to the person they followed, while the other group was satisfied to sit with those who sat: am I trying to do good near people who are doing it, or alone and at a distance from anyone who would notice either way?",
            "bn": "আরও দুটি প্রশ্ন। তাঁদের সফলকাম বলা হয়েছে তাঁরা যা খরচ করেছেন তার জন্য, যা পেয়েছেন তার জন্য নয়: আমার কাছে সফল একটা বছরের সংজ্ঞা কী, আর সেই সংজ্ঞাটা আসলে কার? আর আয়াত তাঁদের জুড়ে রাখে তাঁদের অনুসরণ করা মানুষটির সঙ্গে, অথচ অন্য দলটি বসে থাকা লোকদের সঙ্গে বসে থাকাতেই খুশি ছিল: আমি কি ভালো কাজ করার চেষ্টা করছি এমন লোকদের কাছাকাছি থেকে, যারা নিজেরাও তা করছে? নাকি একা, এমন সবার থেকে দূরে, যারা আমি করি বা না করি কোনোটাই খেয়াল করত?"
          }
        ]
      }
    ]
  },
  "9:91": {
    "sections": [
      {
        "h": {
          "en": "Three Who Stayed Unblamed",
          "bn": "দোষমুক্ত তিন দল"
        },
        "p": [
          {
            "en": "The verses before this one are hard on people who stayed at home. In 9:86 men of means asked leave to sit with those who sit. In 9:90 excuse-makers came from among the bedouins, and those who had lied to Allah and His Messenger sat at home. As-Sa'di opens his comment by sorting them: the excuse-makers were of two kinds, one excused in the Shari'a and one not. This verse names the first kind, and it opens with a negation: laysa 'ala, there is not upon them.",
            "bn": "এ আয়াতের আগের আয়াতগুলো ঘরে বসে থাকা লোকদের ব্যাপারে কঠোর। ৯:৮৬ আয়াতে সামর্থ্যবান লোকেরা অনুমতি চেয়েছিল, যারা বসে থাকে তাদের সঙ্গে থেকে যাবে বলে। ৯:৯০ আয়াতে বেদুইনদের মধ্য থেকে ওজর পেশকারীরা এল, আর যারা আল্লাহ ও তাঁর রসূলের কাছে মিথ্যা বলেছিল, তারা ঘরেই বসে রইল। সা'দী তাঁর ব্যাখ্যা শুরু করেন এদের ভাগ করে। ওজর পেশকারীরা ছিল দুই রকম: একদলের ওজর শরীয়তে গ্রহণযোগ্য, অন্যদলের নয়। এ আয়াত প্রথম দলের কথা বলে, আর শুরু হয় একটি না-বাচক কথায়: লাইসা 'আলা, তাদের উপর নেই।"
          },
          {
            "en": "Three groups follow in one breath: ad-du'afa', the weak; al-marda, the sick; and alladhina la yajiduna ma yunfiqun, those who find nothing to spend. Only after all three are named does the verdict come: haraj, blame. Then the verse sets a condition, idha nasahu lillahi wa rasulih, when they are sincere to Allah and His Messenger, and closes on a principle and two names of Allah. Two verses later, 9:93 answers it with the same word: the road of blame, as-sabil, runs only against those who ask leave while they are rich.",
            "bn": "এরপর এক নিঃশ্বাসে তিনটি দলের নাম: আদ-দু'আফা, দুর্বলেরা; আল-মারদা, অসুস্থরা; আর আল্লাযীনা লা ইয়াজিদূনা মা ইউনফিকূন, যারা খরচ করার মতো কিছু পায় না। তিনটি নাম শেষ হলে তবেই রায়টি আসে: হারাজ, দোষ। তারপর আয়াতে একটি শর্ত, ইযা নাসাহূ লিল্লাহি ওয়া রসূলিহ, যদি তারা আল্লাহ ও তাঁর রসূলের প্রতি আন্তরিক থাকে। শেষে আসে একটি মূলনীতি আর আল্লাহর দুটি নাম। দুই আয়াত পরে ৯:৯৩ একই শব্দ দিয়ে এর জবাব দেয়: দোষারোপের পথ, আস-সাবীল, শুধু তাদের বিরুদ্ধে, যারা ধনী হয়েও অব্যাহতি চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Weak, Sick, Empty-Handed",
          "bn": "দুর্বল, পীড়িত, নিঃস্ব"
        },
        "p": [
          {
            "en": "At-Tabari glosses the weak as ahl az-zamana, people with a lasting disability, and those unable to travel and campaign; then the sick; then whoever has no provision to carry him to the place of the campaign. Haraj, he says, is ithm, sin: no sin is on them. Al-Baghawi reports Ibn 'Abbas taking the weak to mean the chronically disabled, the elderly and the infirm, and adds two other views with \"it was said\": children, and women. For haraj he gives sin, and a second sense, constriction in staying back.",
            "bn": "তাবারীর ব্যাখ্যায় দুর্বল মানে আহলুয যামানা, অর্থাৎ যাদের স্থায়ী অক্ষমতা আছে, আর যারা সফর ও যুদ্ধে যেতে অপারগ। তারপর অসুস্থরা। তারপর সেই ব্যক্তি, যার কাছে যুদ্ধক্ষেত্র পর্যন্ত পৌঁছানোর মতো পাথেয় নেই। তাঁর মতে হারাজ মানে ইসম, গুনাহ। অর্থাৎ তাদের কোনো গুনাহ নেই। বাগাভী ইবন আব্বাসের মত উল্লেখ করেন: দুর্বল বলতে স্থায়ী অক্ষম, বৃদ্ধ আর অশক্ত লোকেরা। 'বলা হয়' কথাটি দিয়ে তিনি আরও দুটি মত আনেন: শিশুরা, আর নারীরা। হারাজের অর্থ তিনি দেন গুনাহ, আর দ্বিতীয় একটি অর্থও দেন: পেছনে থেকে যাওয়ার সংকীর্ণতা।"
          },
          {
            "en": "Ibn Kathir reads an order in the list. First comes what is bound to a person and never leaves him, a weakness in the body's make-up that rules out fighting, such as blindness and lameness, and that, he says, is why the verse begins with it. Then comes what is passing: an illness that befell the body, or poverty that leaves one unable to equip. As-Sa'di makes the sick a wide word, every illness that keeps a person from going out, and names lameness, blindness, fever, pleurisy and paralysis.",
            "bn": "ইবন কাসীর তালিকাটির মধ্যে একটা ক্রম দেখেন। প্রথমে সেই অক্ষমতা, যা মানুষের সঙ্গে লেগে থাকে, কখনো ছাড়ে না: শরীরের গঠনগত দুর্বলতা, যার কারণে লড়াই করা সম্ভব নয়, যেমন অন্ধত্ব আর খোঁড়া হওয়া। তাঁর মতে এ কারণেই আয়াতটি এটা দিয়ে শুরু হয়েছে। এরপর আসে সাময়িক অক্ষমতা: শরীরে দেখা দেওয়া কোনো অসুখ, অথবা এমন দারিদ্র্য যে যুদ্ধের সরঞ্জাম জোগাড় করা যায় না। সা'দী অসুস্থ শব্দটিকে বড় করে দেখেন। যে অসুখ মানুষকে বের হতে দেয় না, সবই এর ভেতরে। তিনি নাম করেন খোঁড়া হওয়া, অন্ধত্ব, জ্বর, প্লুরিসি আর পক্ষাঘাতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Sincerity Without Admixture",
          "bn": "খাদহীন আন্তরিকতা"
        },
        "p": [
          {
            "en": "Al-Qurtubi defines the word at the centre of the condition: an-nush is ikhlas al-'amal min al-ghish, freeing a deed from whatever adulterates it. From the same root, he notes, comes at-tawba an-nasuh, sincere repentance. He cites the grammarian Niftawayh: nasaha ash-shay' is said of a thing when it has become pure, and nasaha lahu al-qawl means he made his word pure for him. The condition, then, is not a feeling of loyalty. It is a heart with nothing else mixed into it.",
            "bn": "শর্তটির কেন্দ্রে যে শব্দ, কুরতুবী তার সংজ্ঞা দেন: আন-নুসহ হলো ইখলাসুল আমাল মিনাল গিশ, অর্থাৎ আমলকে সব রকম ভেজাল থেকে মুক্ত করা। তিনি দেখান, একই ধাতু থেকে এসেছে আত-তাওবাতুন নাসূহ, খাঁটি তওবা। ব্যাকরণবিদ নিফতাওয়াইহের কথাও তিনি আনেন: কোনো জিনিস খাঁটি হয়ে গেলে বলা হয় নাসাহাশ শাই', আর নাসাহা লাহুল কাওল মানে সে তার জন্য নিজের কথাকে খাঁটি করল। তাহলে শর্তটা কেবল আনুগত্যের অনুভূতি নয়। শর্ত হলো এমন একটা মন, যার ভেতরে আর কিছু মিশে নেই।"
          },
          {
            "en": "To explain the word, al-Qurtubi cites Sahih Muslim, from Tamim ad-Dari, that the Prophet ﷺ said: \"The Religion is sincerity.\" We said, \"To whom?\" He said \"To Allah, to His Book, To His Messenger, and to the leaders of the Muslims and their masses.\" That is Muslim's wording, hadith 55, and Muslim placed it in his Sahih. It is a general teaching and is not reported as the occasion of this verse; al-Qurtubi brings it because it opens up the same word, nasiha, that the verse uses.",
            "bn": "শব্দটি বোঝাতে কুরতুবী সহীহ মুসলিম থেকে তামীম দারী (রাঃ)-এর বর্ণনা আনেন। নবী ﷺ বলেছেন: \"দ্বীন হলো নসীহত (আন্তরিকতা)।\" আমরা বললাম, \"কার জন্য?\" তিনি বললেন, \"আল্লাহর জন্য, তাঁর কিতাবের জন্য, তাঁর রসূলের জন্য, মুসলিমদের নেতাদের জন্য এবং তাদের সাধারণ মানুষের জন্য।\" এটি মুসলিমের ভাষ্য, হাদীস ৫৫, আর মুসলিম এটিকে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। এটি একটি সাধারণ শিক্ষা। এ আয়াত নাজিলের উপলক্ষ হিসেবে এটি বর্ণিত হয়নি। কুরতুবী এটি আনেন, কারণ আয়াতে যে নসীহত শব্দ, হাদীসটি সেই শব্দকেই খুলে বলে।"
          },
          {
            "en": "Al-Qurtubi then gives what the scholars said the word contains. Sincerity to Allah is a pure belief in His oneness, describing Him with the attributes of divinity, declaring Him free of every deficiency, desiring what He loves and keeping far from what angers Him. Sincerity to His Messenger is affirming his prophethood, holding to his command and prohibition, revering and loving him, and after his death keeping his Sunnah alive by seeking it out, understanding it, defending and spreading it. Very little of this needs a mount or a road.",
            "bn": "এরপর কুরতুবী জানান, আলিমদের মতে এ শব্দের ভেতরে কী কী আছে। আল্লাহর প্রতি আন্তরিকতা মানে তাঁর একত্বে খাঁটি বিশ্বাস, তাঁকে উলূহিয়্যাতের গুণাবলিতে গুণান্বিত করা, সব ত্রুটি থেকে তাঁকে পবিত্র ঘোষণা করা, তিনি যা ভালোবাসেন তার প্রতি আগ্রহ আর যাতে তিনি অসন্তুষ্ট হন তা থেকে দূরে থাকা। রসূলের প্রতি আন্তরিকতা মানে তাঁর নবুওয়াতকে সত্য বলে মানা, তাঁর আদেশ-নিষেধ আঁকড়ে থাকা, তাঁকে সম্মান করা ও ভালোবাসা। আর তাঁর ইন্তিকালের পর সুন্নাহকে জীবিত রাখা: খুঁজে বের করা, বোঝা, রক্ষা করা আর ছড়িয়ে দেওয়া। এর প্রায় কিছুই বাহন বা পথের উপর নির্ভর করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sincere From Behind",
          "bn": "পেছনে থেকেও আন্তরিক"
        },
        "p": [
          {
            "en": "Ibn Kathir spells out what the condition looks like for someone left at home. There is no blame on them if they stay and are sincere while staying: they do not spread alarm among the people and do not hold them back, and they are doers of good in this state of theirs. That, he says, is why the verse continues with the doers of good. At-Tabari and al-Baghawi both place the sincerity in their absence. Al-Baghawi adds that they made faith and deed pure for Allah and pledged to the Messenger.",
            "bn": "ঘরে রয়ে যাওয়া মানুষের বেলায় শর্তটা দেখতে কেমন, ইবন কাসীর তা খুলে বলেন। তারা যদি থেকে যায় আর থাকার সময়টায় আন্তরিক থাকে, তবে তাদের কোনো দোষ নেই। আন্তরিক থাকা মানে লোকদের মধ্যে আতঙ্ক না ছড়ানো, তাদের পিছু টেনে না ধরা। এ অবস্থায় তারা সৎকর্মশীল। তাঁর মতে এজন্যই আয়াতটি এরপর সৎকর্মশীলদের কথায় যায়। তাবারী ও বাগাভী দুজনেই আন্তরিকতাকে স্থাপন করেন তাদের অনুপস্থিতির সময়ে। বাগাভী যোগ করেন: তারা ঈমান ও আমলকে আল্লাহর জন্য খাঁটি করেছে, আর রসূলের কাছে বায়আত দিয়েছে।"
          },
          {
            "en": "As-Sa'di sets the condition out as three things. They are truthful in their faith; their intention and resolve are that, if they were able, they would go; and they do what they can by urging, encouraging and heartening others to go. The Muyassar says they were sincere and acted by His law. Al-Qurtubi gives a shorter line: they know the truth, love His friends and oppose His enemies. Taken together, the commentators describe sincerity at home as something active: a wish that does not fade, a tongue that strengthens others, and silence where doubt might have been spread.",
            "bn": "সা'দী শর্তটিকে তিনটি বিষয়ে সাজান। প্রথমত, তাদের ঈমান সত্য। দ্বিতীয়ত, তাদের নিয়ত আর সংকল্প এই যে সামর্থ্য থাকলে তারা অবশ্যই যেত। তৃতীয়ত, যতটুকু পারে ততটুকু তারা করে: অন্যদের যেতে উৎসাহ দেয়, আগ্রহ জাগায়, সাহস জোগায়। মুয়াসসার বলে, তারা আন্তরিক ছিল আর আল্লাহর শরীয়ত মেনে চলেছে। কুরতুবী আরও ছোট করে বলেন: তারা সত্যকে চেনে, আল্লাহর বন্ধুদের ভালোবাসে আর তাঁর শত্রুদের বিরোধিতা করে। সব মিলিয়ে তাফসীরকারদের চোখে ঘরে থাকা মানুষের আন্তরিকতা নিষ্ক্রিয় কিছু নয়। এ এমন আকাঙ্ক্ষা, যা মরে যায় না; এমন মুখ, যা অন্যকে শক্তি দেয়; আর যেখানে সন্দেহ ছড়ানো যেত, সেখানে চুপ থাকা।"
          }
        ]
      },
      {
        "h": {
          "en": "No Road Against Them",
          "bn": "তাদের বিরুদ্ধে কোনো পথ নেই"
        },
        "p": [
          {
            "en": "Ma 'ala al-muhsinina min sabil: there is no road against the doers of good. Notice the change of name. The verse began with the weak, the sick and the poor; now it calls them muhsinin. Al-Qurtubi reads sabil as the subject of the negation, a road to punishment. At-Tabari explains it as no path that leads against the one who did good and was sincere in staying back for a real excuse, so that he would be punished from that side. Al-Baghawi says the same more briefly: no road with punishment.",
            "bn": "মা 'আলাল মুহসিনীনা মিন সাবীল: সৎকর্মশীলদের বিরুদ্ধে কোনো পথ নেই। নামটা কীভাবে বদলে গেল, খেয়াল করুন। আয়াত শুরু হয়েছিল দুর্বল, অসুস্থ আর গরিবদের কথা দিয়ে। এখন তাদেরই বলা হচ্ছে মুহসিন। কুরতুবী সাবীলকে না-বাচক বাক্যটির মূল বিষয় হিসেবে পড়েন, যার অর্থ শাস্তির দিকে কোনো পথ। তাবারীর ব্যাখ্যা: যে সত্যিকার ওজরের কারণে পেছনে থেকে গিয়েও আন্তরিক ছিল আর ভালো কাজ করেছে, তার বিরুদ্ধে এমন কোনো পথ নেই, যে দিক দিয়ে তাকে শাস্তি দেওয়া যায়। বাগাভী একই কথা অল্পে বলেন: শাস্তির কোনো পথ নেই।"
          },
          {
            "en": "As-Sa'di explains why the road is closed. By doing well in what they owed, the rights of Allah and the rights of His servants, they removed any blame that could be turned on them; and when a servant does well in what he can do, what he cannot do falls away from him. On the closing names, at-Tabari says Allah covers the sins of the doers of good and pardons them, and is merciful in not punishing them. As-Sa'di goes further: from His forgiveness and mercy He pardoned the unable and, for their firm intention, gave them the reward of those who could and did.",
            "bn": "পথটা কেন বন্ধ, সা'দী তা বুঝিয়ে দেন। তাদের উপর যা প্রাপ্য ছিল, আল্লাহর হক আর বান্দার হক, তা তারা সুন্দরভাবে আদায় করেছে। এভাবে তাদের দিকে তাক করা যেকোনো দোষারোপ তারা নিজেরাই সরিয়ে দিয়েছে। বান্দা যা পারে তাতে যখন সে ইহসান করে, তখন যা পারে না তা তার উপর থেকে উঠে যায়। শেষের দুটি নাম সম্পর্কে তাবারী বলেন, আল্লাহ সৎকর্মশীলদের গুনাহ ঢেকে দেন, মাফ করে দেন, আর শাস্তি না দিয়ে তাদের উপর রহম করেন। সা'দী আরও এগিয়ে যান: নিজের মাগফিরাত ও রহমতের কারণে আল্লাহ অক্ষমদের মাফ করেছেন, আর তাদের দৃঢ় নিয়তের জন্য তাদের দিয়েছেন সেই সক্ষমদের সওয়াব, যারা কাজটা করেছে।"
          },
          {
            "en": "Ibn Kathir records a scene that shows how the phrase stayed alive in people's mouths. Al-Awza'i said that the people went out to pray for rain and Bilal ibn Sa'd stood among them. He praised Allah and asked: do you not admit that you have done wrong? They said yes. He said: O Allah, we hear You say there is no road against the doers of good, and we have admitted our wrong, so forgive us, have mercy on us and give us rain. He raised his hands, they raised theirs, and rain came.",
            "bn": "বাক্যটি মানুষের মুখে কীভাবে বেঁচে ছিল, তার একটি দৃশ্য ইবন কাসীর লিখে রেখেছেন। আওযাঈ বলেছেন, লোকেরা বৃষ্টির জন্য নামাজ পড়তে বের হল। বিলাল ইবন সা'দ তাদের মধ্যে দাঁড়ালেন। আল্লাহর প্রশংসা করে তিনি জিজ্ঞেস করলেন: তোমরা কি স্বীকার করো না যে তোমরা অন্যায় করেছ? তারা বলল, হ্যাঁ। তিনি বললেন: হে আল্লাহ, আমরা শুনি তুমি বলছ, সৎকর্মশীলদের বিরুদ্ধে কোনো পথ নেই। আমরা আমাদের অন্যায় স্বীকার করেছি। তাই আমাদের মাফ করো, রহম করো, আমাদের বৃষ্টি দাও। তিনি হাত তুললেন, তারাও তুলল, আর বৃষ্টি নামল।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Jurists Built",
          "bn": "ফকীহদের গড়া নীতি"
        },
        "p": [
          {
            "en": "Al-Qurtubi calls the verse an asl, a foundation, for lifting obligation from whoever is unable. Whoever cannot do a thing is released from it, sometimes to a substitute that is an act and sometimes to a substitute that is a payment, and he says inability of strength and inability of wealth are the same here. He pairs it with \"Allah does not charge a soul except with its capacity\", 2:286, and with \"there is no blame on the blind, nor on the lame, nor on the sick\", words found in 48:17 and 24:61.",
            "bn": "কুরতুবী আয়াতটিকে বলেন আসল, অর্থাৎ ভিত্তি: যে অক্ষম, তার উপর থেকে দায়িত্ব উঠে যাওয়ার ভিত্তি। যে কোনো কাজ করতে পারে না, সে কাজ তার উপর থেকে সরে যায়। কখনো তার জায়গায় আসে অন্য কোনো আমল, কখনো আসে আর্থিক দায়। তাঁর মতে শক্তির অক্ষমতা আর সম্পদের অক্ষমতা এখানে এক। তিনি এর সঙ্গে মিলিয়ে দেখান ২:২৮৬ আয়াত, \"আল্লাহ কাউকে তার সাধ্যের বাইরে দায়িত্ব দেন না\", আর সেই বাক্য, \"অন্ধের উপর দোষ নেই, খোঁড়ার উপর দোষ নেই, অসুস্থের উপর দোষ নেই\", যা আছে ৪৮:১৭ ও ২৪:৬১ আয়াতে।"
          },
          {
            "en": "He then calls the phrase about the doers of good a foundation for lifting penalty from every doer of good, and shows the jurists disagreeing over it. His own school held that a man who takes lawful retaliation from the man who cut off his hand owes no blood-money if the wound spreads and the offender dies, since he did right in taking his due; Abu Hanifa held that blood-money is owed. A man who kills a stud animal that attacks him, in self-defence, owes nothing, as ash-Shafi'i also held; Abu Hanifa said he owes its owner its value.",
            "bn": "এরপর তিনি সৎকর্মশীলদের সম্পর্কে বাক্যটিকে বলেন প্রত্যেক সৎকর্মশীলের উপর থেকে শাস্তি উঠে যাওয়ার ভিত্তি। এ নিয়ে ফকীহদের মতভেদও তিনি দেখান। তাঁর নিজের মাযহাবের মত: যার হাত কেটে দেওয়া হয়েছে, সে যদি বৈধভাবে কিসাস নেয়, আর সেই ক্ষত ছড়িয়ে অপরাধী মারা যায়, তবে তাকে দিয়াত দিতে হবে না, কারণ নিজের হক নিয়ে সে ঠিক কাজই করেছে। আবূ হানীফার মতে দিয়াত দিতে হবে। আবার কোনো মদ্দা পশু কারও উপর হামলা করলে আর সে আত্মরক্ষায় সেটাকে মেরে ফেললে তার কোনো দায় নেই, শাফিঈরও এই মত। আবূ হানীফা বলেন, মালিককে তার দাম দিতে হবে।"
          },
          {
            "en": "Al-Qurtubi closes the point with Ibn al-'Arabi: the same holds across the questions of the Shari'a. As-Sa'di states the rule in its widest form. Whoever does good to another, in person or in property, and some loss or damage follows from that good, is not liable, because he is a doer of good and there is no road against the doers of good. The verse also shows, he adds, that one who is not a doer of good, the wrongdoer such as the negligent, is liable. A phrase spoken about the weak and the sick became a protection for everyone who acts in good faith.",
            "bn": "কুরতুবী প্রসঙ্গটি শেষ করেন ইবনুল আরাবীর কথা দিয়ে: শরীয়তের সব মাসআলাতেই একই কথা খাটে। সা'দী নীতিটিকে সবচেয়ে বিস্তৃতভাবে বলেন। কেউ যদি কারও জান বা মালের ক্ষেত্রে উপকার করে, আর সেই উপকার থেকে কোনো ক্ষতি বা নষ্ট হওয়া ঘটে যায়, তবে তার উপর ক্ষতিপূরণের দায় নেই। কারণ সে সৎকর্মশীল, আর সৎকর্মশীলদের বিরুদ্ধে কোনো পথ নেই। তিনি যোগ করেন, আয়াতটি এটাও দেখায় যে যে সৎকর্মশীল নয়, যেমন অবহেলাকারী অন্যায়কারী, তাকে দায় নিতে হবে। দুর্বল আর অসুস্থদের নিয়ে বলা একটি বাক্য এভাবে সরল বিশ্বাসে কাজ করা সবার রক্ষাকবচ হয়ে উঠল।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom It Came Down For",
          "bn": "কাদের উপলক্ষে নাজিল"
        },
        "p": [
          {
            "en": "The reports name different people. At-Tabari records from Qatada that the verse came down about 'A'idh ibn 'Amr al-Muzani, and notes that others said 'Abd Allah ibn Mughaffal. Al-Baghawi has Qatada naming 'A'idh ibn 'Amr and his companions, and ad-Dahhak naming 'Abd Allah ibn Umm Maktum, who was blind. Ibn Kathir carries, through Ibn Abi Hatim, a report from Zayd ibn Thabit: he was writing Bara'a for the Messenger ﷺ, pen on his ear, when the command to fight came, and a blind man asked, \"How is it for me, when I am blind?\" Then the verse came down.",
            "bn": "বর্ণনাগুলো ভিন্ন ভিন্ন মানুষের নাম করে। তাবারী কাতাদা থেকে উল্লেখ করেন, আয়াতটি নাজিল হয়েছিল আয়িয ইবন আমর মুযানী (রাঃ)-কে উপলক্ষ করে। তিনি এটাও জানান যে কেউ কেউ বলেছেন আবদুল্লাহ ইবন মুগাফফাল (রাঃ)-এর কথা। বাগাভীর বর্ণনায় কাতাদা বলেন আয়িয ইবন আমর ও তাঁর সঙ্গীদের কথা, আর দাহহাক বলেন আবদুল্লাহ ইবন উম্মে মাকতূম (রাঃ)-এর কথা, যিনি ছিলেন অন্ধ। ইবন কাসীর ইবন আবী হাতিমের সূত্রে যায়দ ইবন সাবিত (রাঃ)-এর একটি বর্ণনা আনেন। তিনি রসূল ﷺ-এর জন্য সূরা বারাআত লিখছিলেন, কলম ছিল কানে গোঁজা, তখন যুদ্ধের আদেশ এল। এক অন্ধ ব্যক্তি এসে বললেন, \"আমি তো অন্ধ, আমার কী হবে?\" তখন আয়াতটি নাজিল হল।"
          },
          {
            "en": "At-Tabari and Ibn Kathir also carry a report from Ibn 'Abbas. A band of Companions, 'Abd Allah ibn Mughaffal al-Muzani among them, asked to be given mounts; the Prophet ﷺ said he had nothing to carry them on, and they turned away weeping, grieved to sit out with neither provision nor mount. When Allah saw their eagerness, He sent down their excuse, from this verse to 9:93. Their tears belong to 9:92, the next verse. The tafsirs grade none of these reports, and the names differ, so no single occasion is established. All of them describe people who wanted to go.",
            "bn": "তাবারী ও ইবন কাসীর ইবন আব্বাস (রাঃ)-এর একটি বর্ণনাও আনেন। সাহাবীদের একটি দল, যাদের মধ্যে ছিলেন আবদুল্লাহ ইবন মুগাফফাল মুযানী (রাঃ), বাহন চাইতে এলেন। নবী ﷺ বললেন, তাদের বহন করার মতো কিছু তাঁর কাছে নেই। তারা কাঁদতে কাঁদতে ফিরে গেলেন। পাথেয় নেই, বাহন নেই, যুদ্ধ থেকে বসে থাকতে হবে, এ দুঃখ তাদের কাছে ছিল অসহ্য। আল্লাহ তাদের এই আগ্রহ দেখে কিতাবে তাদের ওজর নাজিল করলেন, এ আয়াত থেকে ৯:৯৩ পর্যন্ত। তাদের কান্নার দৃশ্য অবশ্য পরের আয়াত ৯:৯২-এর। তাফসীরগুলো এসব বর্ণনার কোনোটির মান নির্ণয় করেনি, আর নামগুলোও আলাদা। তাই নির্দিষ্ট কোনো উপলক্ষ প্রতিষ্ঠিত নয়। তবে সবগুলো বর্ণনাই এমন মানুষের কথা বলে, যারা যেতে চেয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Present in Every Valley",
          "bn": "প্রতিটি উপত্যকায় সঙ্গী"
        },
        "p": [
          {
            "en": "A sound hadith speaks to the people this verse excuses, though it is not reported as the verse's occasion. Al-Bukhari records from Anas ibn Malik that the Messenger of Allah ﷺ, returning from Tabuk, drew near Medina and said: \"In Medina there are people who were with you on every stretch you travelled and every valley you crossed.\" They said, \"O Messenger of Allah, while they are in Medina?\" He said, \"While they are in Medina. The excuse held them back.\" That is al-Bukhari's wording, hadith 4423, in his Sahih. Al-Qurtubi cites Abu Dawud's version under this verse.",
            "bn": "একটি সহীহ হাদীস ঠিক সেই মানুষদের কথা বলে, যাদের এ আয়াত দায়মুক্ত করে, যদিও এটি আয়াত নাজিলের উপলক্ষ হিসেবে বর্ণিত নয়। বুখারী আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন: তাবূক থেকে ফেরার পথে রসূলুল্লাহ ﷺ মদীনার কাছে এসে বললেন, \"মদীনায় এমন কিছু লোক আছে, তোমরা যত পথ চলেছ আর যত উপত্যকা পার হয়েছ, তারা তোমাদের সঙ্গেই ছিল।\" সাহাবীরা বললেন, \"হে আল্লাহর রসূল, মদীনায় থেকেও?\" তিনি বললেন, \"মদীনায় থেকেও। ওজর তাদের আটকে রেখেছিল।\" এটি বুখারীর ভাষ্য, হাদীস ৪৪২৩, তাঁর সহীহ গ্রন্থে। কুরতুবী এ আয়াতের আলোচনায় আবূ দাউদের বর্ণনাটি আনেন।"
          },
          {
            "en": "Al-Qurtubi also shows what some excused hearts did. 'Amr ibn al-Jamuh, one of the leaders of the Ansar, was lame and stood at the front of the army. The Messenger ﷺ told him that Allah had excused him, and he answered: by Allah, I will tread with this limp of mine in Paradise. Quoting the scholars, al-Qurtubi says Allah excused them, but their hearts would not stay behind; such, he says, was their resolve. Neither stands lower. The one who went had resolve, and the one who stayed sincerely was, in the Prophet's ﷺ words, with them.",
            "bn": "কিছু ওজরওয়ালা মানুষের মন কী করেছিল, কুরতুবী তাও দেখান। আমর ইবনুল জামূহ (রাঃ) ছিলেন আনসারদের নাকীবদের একজন। তিনি খোঁড়া ছিলেন, তবু দাঁড়াতেন বাহিনীর একেবারে সামনে। রসূল ﷺ তাঁকে বললেন, আল্লাহ তোমাকে ওজর দিয়েছেন। তিনি জবাব দিলেন: আল্লাহর কসম, আমার এই খোঁড়া পা নিয়েই আমি জান্নাতে পা ফেলব। কুরতুবী আলিমদের কথা উদ্ধৃত করে বলেন, আল্লাহ তাদের ওজর মেনে নিয়েছিলেন, কিন্তু তাদের মন পেছনে পড়ে থাকতে রাজি হয়নি। তাঁর ভাষায়, এই ছিল তাদের দৃঢ় সংকল্প। দুজনের কেউ কারও চেয়ে ছোট নন। যিনি গেলেন, তাঁর ছিল সংকল্প। আর যিনি আন্তরিকভাবে থেকে গেলেন, নবী ﷺ-এর ভাষায় তিনি তাদের সঙ্গেই ছিলেন।"
          }
        ]
      }
    ]
  },
  "9:95": {
    "sections": [
      {
        "h": {
          "en": "Oaths Ready Before the Return",
          "bn": "ফেরার আগেই কসম তৈরি"
        },
        "p": [
          {
            "en": "Sa-yahlifuna billahi lakum idha inqalabtum ilayhim: they will swear by Allah to you when you return to them. The verse before it had already said that they would make excuses when the believers came back, and had told the Prophet ﷺ to answer that no excuse of theirs would be believed. Here the excuse hardens into an oath. The verb carries the future particle sa-, so the oaths are announced before they are sworn. Al-Qurtubi says the return meant is the return from Tabuk.",
            "bn": "সায়াহলিফূনা বিল্লাহি লাকুম ইযান কালাবতুম ইলাইহিম: তোমরা তাদের কাছে ফিরে গেলে তারা তোমাদের সামনে আল্লাহর নামে কসম খাবে। আগের আয়াতেই বলা হয়েছিল, মুমিনরা ফিরলে এরা ওজর নিয়ে আসবে। নবী ﷺ-কে সেখানে জবাবও শিখিয়ে দেওয়া হয়েছিল: তোমাদের কোনো ওজর আমরা বিশ্বাস করব না। এবার সেই ওজর শক্ত হয়ে কসমে পরিণত হলো। ক্রিয়ার শুরুতে ভবিষ্যৎকালের 'সা' আছে। অর্থাৎ কসম খাওয়ার আগেই তার খবর দিয়ে দেওয়া হচ্ছে। কুরতুবী বলেন, এখানে ফেরা মানে তাবুক থেকে ফেরা।"
          },
          {
            "en": "Al-Qurtubi also notes that what they swear to is left unsaid, and he supplies it: they will swear that they were not able to go out. At-Tabari names the swearers as the hypocrites who rejoiced in sitting behind against the Messenger of Allah, taking up the wording of 9:81, and he glosses the return as turning back to them from your campaign; al-Baghawi gives the same gloss. The Muyassar adds the two descriptions the verse leaves the reader to infer: they swear lying, and they swear to excuse themselves.",
            "bn": "কুরতুবী আরও খেয়াল করেন, তারা কী নিয়ে কসম খাবে, আয়াতে তা উহ্য রাখা হয়েছে। তিনি সেটা পূরণ করে দেন: তারা কসম খাবে যে বের হওয়ার সামর্থ্য তাদের ছিল না। তাবারী বলেন, এরা সেই মুনাফিক, যারা আল্লাহর রসূলের পেছনে বসে থাকতে পেরে খুশি হয়েছিল। কথাটা তিনি নিয়েছেন ৯:৮১ আয়াতের ভাষা থেকে। ফেরার ব্যাখ্যা তিনি দেন এভাবে: যুদ্ধ থেকে তাদের কাছে ফিরে আসা। বাগাভীর ব্যাখ্যাও একই। মুয়াসসার দুটি বিশেষণ জুড়ে দেয়, যা আয়াত পাঠকের বোঝার উপর ছেড়ে রেখেছে: তারা কসম খাবে মিথ্যা বলে, আর কসম খাবে ওজর দেখাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Very Word They Wanted",
          "bn": "তারা যে শব্দটা চেয়েছিল"
        },
        "p": [
          {
            "en": "Li-tu'ridu 'anhum: so that you would turn away from them. This is the purpose of the oath, and the commentators agree on what it means. At-Tabari: so that you do not reproach them. Al-Baghawi: so that you pass over them and do not reproach them. Al-Qurtubi: so that you let their blame go. Ma'arif al-Qur'an puts it as ignoring their absence from the campaign and sparing them the reproach due for it. The oath was not sworn to be believed so much as to be left in peace.",
            "bn": "লিতু'রিদূ আনহুম: যাতে তোমরা তাদের থেকে মুখ ফিরিয়ে নাও। কসমের উদ্দেশ্য এটাই, আর এর অর্থ নিয়ে তাফসীরকারেরা একমত। তাবারী বলেন: যাতে তোমরা তাদের ভর্ৎসনা না করো। বাগাভী বলেন: যাতে তোমরা তাদের ব্যাপারটা পাশ কাটিয়ে যাও, তিরস্কার না করো। কুরতুবীর ভাষায়: যাতে তাদের দোষারোপ করা ছেড়ে দাও। মাআরিফুল কুরআন বলে, তারা চেয়েছিল যুদ্ধে তাদের অনুপস্থিতি উপেক্ষা করা হোক, এর জন্য প্রাপ্য তিরস্কার থেকে তারা রেহাই পাক। কসমটা বিশ্বাস পাওয়ার জন্য যতটা, তার চেয়ে বেশি রেহাই পাওয়ার জন্য।"
          },
          {
            "en": "Then fa-a'ridu 'anhum: so turn away from them. The same verb comes back, now as a command, and its meaning has changed hands. At-Tabari has Allah tell the believers to leave off reproaching them and to leave them with what they had chosen for themselves of disbelief and hypocrisy. Al-Baghawi says nearly the same: let them be, with the hypocrisy they chose. They asked for the silence of an accepted excuse. They were given the silence of people whose excuse was not taken up at all.",
            "bn": "তারপর ফাআ'রিদূ আনহুম: তবে তোমরা তাদের থেকে মুখ ফিরিয়ে নাও। একই ক্রিয়া ফিরে এল, এবার আদেশ হয়ে, আর তার অর্থটা গেল অন্য হাতে। তাবারীর ব্যাখ্যায় আল্লাহ মুমিনদের বলছেন: তাদের ভর্ৎসনা করা ছেড়ে দাও, আর কুফর ও নিফাকের যে পথ তারা নিজেরা বেছে নিয়েছে, তার সঙ্গেই তাদের ছেড়ে দাও। বাগাভীও প্রায় একই কথা বলেন: তাদের বেছে নেওয়া নিফাক নিয়েই তাদের থাকতে দাও। তারা চেয়েছিল এমন নীরবতা, যা ওজর কবুল হলে আসে। পেল এমন নীরবতা, যেখানে ওজরটা ধরেই দেখা হয়নি।"
          },
          {
            "en": "The commentators also give the tone of the command. Ibn Kathir says turn away from them in contempt of them, and the Muyassar says avoid them and turn away from them in contempt. Al-Qurtubi reports that Ibn Abbas said it means do not speak to them, and adds that a report has the Prophet ﷺ say, on coming back from Tabuk, do not sit with them and do not speak to them. Ma'arif al-Qur'an sums it up: neither reproach and admonish them, nor deal with them pleasantly.",
            "bn": "আদেশটার সুর কেমন, তাও তাফসীরকারেরা বলে দেন। ইবন কাসীর বলেন, তাদের তুচ্ছ জ্ঞান করে মুখ ফিরিয়ে নাও। মুয়াসসারও বলে, তাদের তুচ্ছ জ্ঞান করে এড়িয়ে চলো, মুখ ফিরিয়ে নাও। কুরতুবী জানান, ইবন আব্বাস (রাঃ) এর অর্থ বলেছেন: তাদের সঙ্গে কথা বলো না। তিনি আরও জানান, এক বর্ণনায় আছে, তাবুক থেকে ফিরে নবী ﷺ বলেছিলেন: তাদের সঙ্গে বসো না, তাদের সঙ্গে কথা বলো না। মাআরিফুল কুরআন পুরো কথাটা এক জায়গায় আনে: তাদের তিরস্কার বা উপদেশও নয়, আবার তাদের সঙ্গে সৌহার্দ্যও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di's Three Possible Responses",
          "bn": "সা'দীর হিসাবে তিন পথ"
        },
        "p": [
          {
            "en": "As-Sa'di frames the command with a general rule. A wrongdoer who has sinned, he says, can be met in one of three ways. His word and his excuse may be accepted outwardly and inwardly, and he is pardoned as though he had not sinned. He may be punished with an actual penalty for his sin. Or he may be turned away from, and not met with any actual punishment for what he did. The first, as-Sa'di says, is ruled out here: their excuse is not accepted, and their foul states are already established.",
            "bn": "আদেশটাকে সা'দী একটা সাধারণ নিয়মের ভেতরে রেখে দেখেন। তিনি বলেন, গুনাহ করে ফেলা অপরাধীর সঙ্গে তিনটি পথের যেকোনো একটিতে আচরণ করা যায়। হয়তো তার কথা ও ওজর ভেতরে-বাইরে দুদিক থেকেই কবুল করা হবে, আর তাকে এমনভাবে মাফ করা হবে যেন সে গুনাহই করেনি। হয়তো তার গুনাহর জন্য তাকে বাস্তব শাস্তি দেওয়া হবে। নয়তো তাকে এড়িয়ে যাওয়া হবে, তার কাজের বদলে কোনো বাস্তব শাস্তি দেওয়া হবে না। সা'দী বলেন, প্রথম পথটা এখানে বন্ধ। তাদের ওজর কবুল নয়, তাদের মন্দ অবস্থা আগেই প্রমাণিত।"
          },
          {
            "en": "The third is the one commanded, and as-Sa'di spells it out: do not rebuke them, and do not flog them or kill them. Then he gives the reason. They are not people worth taking notice of, and rebuke and punishment would do them no good; the punishment of Hell is enough for them. Ma'arif al-Qur'an reaches the same point by another road. Reproach usually brings no good, it says, and when they have no faith in their hearts and do not want any, what would come of reproaching them?",
            "bn": "আদেশ এসেছে তৃতীয় পথের, আর সা'দী তা খুলে বলেন: তাদের ভর্ৎসনা করো না, তাদের বেত্রাঘাত করো না, হত্যাও করো না। তারপর তিনি কারণ জানান। তারা এমন লোক নয় যাদের নিয়ে মাথা ঘামাতে হবে, আর ভর্ৎসনা বা শাস্তি তাদের কোনো উপকারে আসবে না। জাহান্নামের শাস্তিই তাদের জন্য যথেষ্ট। মাআরিফুল কুরআন অন্য পথ ধরে একই জায়গায় পৌঁছায়। সেখানে বলা হয়েছে, তিরস্কারে সাধারণত কোনো লাভ হয় না। যাদের অন্তরে ঈমান নেই, আর তারা ঈমান চায়ও না, তাদের তিরস্কার করে কী-ই বা পাওয়া যাবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Filth in Deed or Within",
          "bn": "অপবিত্রতা কাজে, না অন্তরে"
        },
        "p": [
          {
            "en": "Innahum rijs: indeed they are filth. At-Tabari glosses rijs with a single word, najas, impure. Al-Qurtubi is more careful with the grammar. He reads it as their deed is rijs, and supplies the missing word: they are possessors of rijs, that is, their deed is foul. Al-Baghawi does the same, impure, meaning their deed is foul. On this reading the word describes what the men did and carried, and the supplied word keeps the description from falling on their bodies.",
            "bn": "ইন্নাহুম রিজস: নিশ্চয়ই তারা অপবিত্র। তাবারী রিজসের অর্থ দেন এক শব্দে, নাজাস, অর্থাৎ নাপাক। কুরতুবী ব্যাকরণের দিকে আরও সতর্ক। তিনি পড়েন: তাদের কাজ রিজস। উহ্য শব্দটাও তিনি পূরণ করে দেন: তারা রিজসের অধিকারী, অর্থাৎ তাদের কাজ জঘন্য। বাগাভীও একই কথা বলেন: নাপাক, মানে তাদের কাজ জঘন্য। এই পাঠে শব্দটা বলছে লোকগুলো কী করেছে আর কী বহন করছে। উহ্য শব্দটা পূরণ করায় বর্ণনাটা তাদের শরীরের উপর গিয়ে পড়ে না।"
          },
          {
            "en": "Ibn Kathir places the impurity further in. He says they are foul, their inner selves and their beliefs impure, and the abridged English Ibn Kathir renders it as impure inwardly and in their creed. The Muyassar has them foul in their inner selves. As-Sa'di calls them filth and foul, not people worth caring about. So some explanations locate rijs in the deed, and others in the inner self and the belief behind it. The texts do not argue with each other; they stress different places.",
            "bn": "ইবন কাসীর অপবিত্রতাকে আরও ভেতরে নিয়ে যান। তিনি বলেন, তারা খবিস, তাদের অন্তর আর তাদের আকীদা নাপাক। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও আছে: ভেতর থেকে আর বিশ্বাসে অপবিত্র। মুয়াসসারের ভাষায় তারা ভেতরে খবিস। সা'দী তাদের বলেন ময়লা ও খবিস, এমন লোক যাদের নিয়ে মাথা ঘামানোর কিছু নেই। ফলে কিছু ব্যাখ্যা রিজসকে দেখে কাজের মধ্যে, অন্যগুলো দেখে অন্তরে আর তার পেছনের বিশ্বাসে। তাফসীরগুলো একে অন্যের বিরুদ্ধে যুক্তি দেয় না। তারা জোর দেয় ভিন্ন ভিন্ন জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shelter Named Jahannam",
          "bn": "আশ্রয়ের নাম জাহান্নাম"
        },
        "p": [
          {
            "en": "Wa-ma'wahum jahannam: and their shelter is Jahannam. Al-Qurtubi explains ma'wa as their dwelling and their place, and quotes the lexicographer al-Jawhari: a ma'wa is any place that something goes to for refuge, by night or by day. He illustrates the verb with the words of the son of Nuh (AS) in 11:43, I will take refuge on a mountain that will protect me from the water. At-Tabari says their destination is Jahannam, the dwelling they take shelter in in the Hereafter. A word for refuge is given to the fire.",
            "bn": "ওয়া মা'ওয়াহুম জাহান্নাম: আর তাদের আশ্রয়স্থল জাহান্নাম। কুরতুবী মা'ওয়ার অর্থ দেন তাদের বাসস্থান, তাদের ঠিকানা। তিনি অভিধানবিদ জাওহারীর কথা উদ্ধৃত করেন: মা'ওয়া হলো এমন যেকোনো জায়গা, যেখানে কোনো কিছু রাতে বা দিনে আশ্রয় নিতে যায়। ক্রিয়াটির উদাহরণ তিনি দেন ১১:৪৩ আয়াত থেকে, যেখানে নূহ (আঃ)-এর ছেলে বলেছিল: আমি এমন এক পাহাড়ে আশ্রয় নেব, যা আমাকে পানি থেকে বাঁচাবে। তাবারী বলেন, তাদের শেষ গন্তব্য জাহান্নাম, আখিরাতে সেটাই তাদের আশ্রয় নেওয়ার বাসস্থান। আশ্রয়ের শব্দটা দেওয়া হলো আগুনকে।"
          },
          {
            "en": "Jaza'an bima kanu yaksibun: a recompense for what they used to earn. At-Tabari reads it as a return for the deeds they used to do in the world, of disobedience to Allah; Ibn Kathir and the Muyassar specify sins and wrongs. The verb is kanu yaksibun, they used to earn, a past that was a habit rather than a slip. This is where the oath at the gate meets its limit. It could buy a few days of quiet in Madinah. It could not change a single line of what had already been earned.",
            "bn": "জাযাআম বিমা কানূ ইয়াকসিবূন: তারা যা অর্জন করত, তার প্রতিফল। তাবারী এর অর্থ করেন, দুনিয়ায় তারা আল্লাহর নাফরমানির যেসব আমল করত, তার বিনিময়। ইবন কাসীর আর মুয়াসসার নির্দিষ্ট করে বলেন: গুনাহ আর অন্যায়। ক্রিয়ার রূপ কানূ ইয়াকসিবূন, তারা অর্জন করত। এ এক অভ্যাসের অতীত, হঠাৎ পা পিছলে যাওয়া নয়। দরজায় খাওয়া কসমের সীমা এখানেই। মদীনায় কিছুদিনের নীরবতা হয়তো সে কিনতে পারত। কিন্তু যা আগেই অর্জিত হয়ে গেছে, তার হিসাবের এক লাইনও সে বদলাতে পারত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Something Over Eighty Men",
          "bn": "আশির কিছু বেশি লোক"
        },
        "p": [
          {
            "en": "The scene the verse foretells is described in Ka'b ibn Malik's long account of Tabuk, which al-Bukhari includes in his Sahih (4418). The Prophet ﷺ had returned, prayed in the mosque and sat for the people: \"So when he had done all that (this time), those who had failed to join the battle (of Tabuk) came and started offering (false) excuses and taking oaths before him. They were something over eighty men; Allah's Messenger (ﷺ) accepted the excuses they had expressed, took their pledge of allegiance asked for Allah's Forgiveness for them, and left the secrets of their hearts for Allah to judge.\"",
            "bn": "আয়াতটি যে দৃশ্যের আগাম খবর দেয়, তার বর্ণনা আছে তাবুক নিয়ে কা'ব ইবন মালিক (রাঃ)-এর দীর্ঘ বিবরণে। ইমাম বুখারী তা তাঁর সহীহ গ্রন্থে এনেছেন (৪৪১৮)। নবী ﷺ ফিরে এসে মসজিদে নামায পড়েছেন, তারপর লোকদের জন্য বসেছেন: \"তিনি যখন তা করলেন, তখন পেছনে রয়ে যাওয়া লোকেরা তাঁর কাছে এল। তারা ওজর পেশ করতে লাগল আর তাঁর সামনে কসম খেতে লাগল। তারা ছিল আশির কিছু বেশি লোক। আল্লাহর রসূল ﷺ তাদের বাইরের কথা মেনে নিলেন, তাদের বাইআত নিলেন, তাদের জন্য ইস্তিগফার করলেন, আর তাদের অন্তরের গোপন বিষয় আল্লাহর হাতে সোপর্দ করলেন।\""
          },
          {
            "en": "The Arabic of that last line is precise: he accepted from them their 'alaniya, what they showed openly, and entrusted their sara'ir, what they hid, to Allah. That is the turning away of the verse in practice. There was no questioning of their stories, no penalty, and no probing of their hearts. At the close of the same narration Ka'b recites 9:95 and 9:96 and says that Allah described those who lied with the worst description He ever gave anyone. At-Tabari carries both parts in a shorter form, through Ibn Shihab.",
            "bn": "শেষ বাক্যের আরবিটা খুব নিখুঁত। তিনি তাদের কাছ থেকে গ্রহণ করলেন তাদের আলানিয়া, অর্থাৎ যা তারা প্রকাশ্যে দেখাল। আর তাদের সারাইর, অর্থাৎ যা তারা লুকিয়ে রাখল, তা সোপর্দ করলেন আল্লাহর কাছে। আয়াতের মুখ ফিরিয়ে নেওয়া বাস্তবে এমনই ছিল। তাদের গল্প নিয়ে কোনো জেরা হয়নি, কোনো শাস্তি হয়নি, কারও অন্তরে খোঁড়াখুঁড়িও হয়নি। একই বর্ণনার শেষে কা'ব (রাঃ) ৯:৯৫ ও ৯:৯৬ আয়াত তিলাওয়াত করেন। তিনি বলেন, মিথ্যা বলা লোকদের আল্লাহ এমন নিকৃষ্ট ভাষায় বর্ণনা করেছেন, যা তিনি আর কারও বেলায় করেননি। তাবারীও ইবন শিহাবের সূত্রে দুটি অংশই সংক্ষেপে এনেছেন।"
          },
          {
            "en": "Two things in that account should be kept apart. The verdict of the verse came by revelation. The Prophet's ﷺ own conduct towards these men was to take their outward word and leave the rest to Allah, so the verdict on their hearts came from revelation and not from him. The account's real subject, Ka'b's own refusal to lie and what followed it, belongs to 9:118, the verse on the three whose case was deferred; it is not this verse's subject. Here the eighty and more stand at the mosque, and the oaths are sworn.",
            "bn": "এই বিবরণে দুটি জিনিস আলাদা রাখা দরকার। আয়াতের রায় এসেছে ওহির মাধ্যমে। আর এই লোকদের সঙ্গে নবী ﷺ-এর নিজের আচরণ ছিল তাদের বাইরের কথা মেনে নিয়ে বাকিটা আল্লাহর উপর ছেড়ে দেওয়া। তাই তাদের অন্তরের রায় এসেছে ওহি থেকে, তাঁর নিজের কাছ থেকে নয়। বিবরণের আসল বিষয়, কা'ব (রাঃ)-এর মিথ্যা বলতে অস্বীকার আর তার পরে যা ঘটেছিল, তা ৯:১১৮ আয়াতের আলোচনা, যে আয়াত সেই তিনজনকে নিয়ে, যাদের বিষয়ের ফয়সালা পিছিয়ে রাখা হয়েছিল। এ আয়াতের বিষয় তা নয়। এখানে মসজিদে দাঁড়িয়ে আছে আশির বেশি সেই লোক, আর কসম খাওয়া হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Swore, by the Reports",
          "bn": "বর্ণনায় কসমকারীদের পরিচয়"
        },
        "p": [
          {
            "en": "Who were these men? The reports the commentators carry differ. Al-Baghawi cites Ibn Abbas: the verse came down about al-Jadd ibn Qays and Mu'attib ibn Qushayr and their companions, eighty men of the hypocrites, and on reaching Madinah the Prophet ﷺ said, do not sit with them and do not speak to them. He then cites Muqatil, for whom it came down about Abdullah ibn Ubayy, who swore to the Prophet ﷺ by Allah, besides whom there is no god, that he would never stay behind again, and asked him to be pleased with him; 9:96 came down with it.",
            "bn": "এই লোকগুলো কারা ছিল? তাফসীরকারদের আনা বর্ণনাগুলো এক কথা বলে না। বাগাভী ইবন আব্বাস (রাঃ)-এর বক্তব্য আনেন: আয়াতটি নাযিল হয়েছিল জাদ্দ ইবন কায়স, মুআত্তিব ইবন কুশাইর আর তাদের সঙ্গীদের ব্যাপারে, যারা ছিল মুনাফিকদের আশিজন লোক। মদীনায় পৌঁছে নবী ﷺ বলেছিলেন: তাদের সঙ্গে বসো না, তাদের সঙ্গে কথা বলো না। এরপর বাগাভী মুকাতিলের মত আনেন। তাঁর মতে আয়াতটি নাযিল হয়েছিল আবদুল্লাহ ইবন উবাইকে নিয়ে। সে নবী ﷺ-এর সামনে সেই আল্লাহর কসম খেয়েছিল, যিনি ছাড়া কোনো ইলাহ নেই, যে আর কখনো পেছনে থাকবে না। সে নবী ﷺ-এর সন্তুষ্টিও চেয়েছিল। তখন এর সঙ্গে ৯:৯৬ আয়াতও নাযিল হয়।"
          },
          {
            "en": "At-Tabari says it is mentioned that the verse came down about two men of the hypocrites, and gives a report with its chain to Ibn Abbas. In it the Prophet ﷺ is urged to campaign against the Banu al-Asfar, whom the edition's note identifies as the Romans, and two men ask leave to stay behind, saying that women are a trial; he gives it. On the road 9:42 to 9:44 are revealed, and with them innahum rijs. A man named Makhshi, hearing of it, swears he would rather be flogged a hundred lashes than be with them, and goes to the Prophet ﷺ.",
            "bn": "তাবারী বলেন, উল্লেখ আছে যে আয়াতটি নাযিল হয়েছিল মুনাফিকদের দুজন লোককে নিয়ে। এ বিষয়ে তিনি ইবন আব্বাস (রাঃ) পর্যন্ত সনদসহ একটি বর্ণনা আনেন। তাতে আছে, নবী ﷺ-কে বনু আসফারের বিরুদ্ধে অভিযানে যেতে উৎসাহ দেওয়া হচ্ছিল। গ্রন্থের টীকা জানায়, বনু আসফার মানে রোমানরা। তখন দুজন লোক পেছনে থাকার অনুমতি চায়, এই বলে যে নারীরা ফিতনা। তিনি অনুমতি দেন। পথে নাযিল হয় ৯:৪২ থেকে ৯:৪৪, আর সেগুলোর সঙ্গে ইন্নাহুম রিজস। মাখশী নামের এক লোক তা শুনে কসম খেয়ে বলে, তোমাদের সঙ্গে থাকার চেয়ে একশো বেত্রাঘাত খাওয়াও আমার কাছে ভালো। তারপর সে নবী ﷺ-এর কাছে চলে যায়।"
          },
          {
            "en": "None of the texts fetched for this verse grades these reports. Al-Baghawi gives his two without chains, and at-Tabari gives his with a chain but passes no judgement on it. They also differ on who is meant: two unnamed men who asked leave, al-Jadd and Mu'attib with eighty companions, or Abdullah ibn Ubayy. This article takes no side among them. What they share with Ka'b's account in al-Bukhari is the scene itself: men who stayed behind from Tabuk and then, when the army came home, swore.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এই বর্ণনাগুলোর মান নির্ধারণ করেনি। বাগাভী তাঁর দুটি বর্ণনা এনেছেন সনদ ছাড়া। তাবারী সনদসহ এনেছেন, কিন্তু সনদ নিয়ে কোনো মন্তব্য করেননি। কাকে বোঝানো হয়েছে, তা নিয়েও বর্ণনাগুলো ভিন্ন। কোথাও অনুমতি চাওয়া নামহীন দুজন, কোথাও জাদ্দ আর মুআত্তিব ও তাদের আশিজন সঙ্গী, কোথাও আবদুল্লাহ ইবন উবাই। এ লেখা এদের কোনো পক্ষ নেয় না। বুখারীতে কা'ব (রাঃ)-এর বিবরণের সঙ্গে এদের মিল কেবল দৃশ্যটায়: কিছু লোক তাবুকে না গিয়ে পেছনে রয়ে গেল, তারপর বাহিনী ঘরে ফিরলে কসম খেতে লাগল।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Label for Anyone Living",
          "bn": "জীবিত কারও গায়ে এ তকমা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse calls particular men rijs, men whose inner state Allah had disclosed to His Messenger ﷺ, as 9:94 says: Allah has already informed us of your news. No one now receives such news. No living person may be called rijs or a hypocrite on the strength of this verse, however weak his excuse sounds or however often he swears. The verse describes what it describes, and licenses nothing against any living person or community. Even the Prophet ﷺ, in Ka'b's account, took the outward word and left the hidden to Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নির্দিষ্ট কিছু লোককে রিজস বলেছে, যাদের অন্তরের অবস্থা আল্লাহ তাঁর রসূল ﷺ-কে জানিয়ে দিয়েছিলেন। ৯:৯৪ আয়াতেই আছে: আল্লাহ আমাদের তোমাদের খবর জানিয়ে দিয়েছেন। এমন খবর এখন আর কারও কাছে আসে না। তাই এ আয়াতের জোরে জীবিত কোনো মানুষকে রিজস বা মুনাফিক বলা যাবে না, তার ওজর যত দুর্বলই শোনাক, সে যত কসমই খাক। আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না। কা'ব (রাঃ)-এর বিবরণে স্বয়ং নবী ﷺ বাইরের কথা মেনে নিয়েছিলেন, আর গোপন বিষয় ছেড়ে দিয়েছিলেন আল্লাহর কাছে।"
          },
          {
            "en": "What the verse does leave is a question for the reader. The oath in it was a tool for closing a conversation, sworn so that the asking would stop. Most people have done something like it: a promise made, or Allah's name invoked, less to tell what happened than to end the questions. Being left alone can feel like relief. The verse shows that it can also be the verdict. The way back from a failing runs through the truth, told to the one who was failed.",
            "bn": "আয়াতটি পাঠকের জন্য রেখে যায় একটা প্রশ্ন। এখানে কসম ছিল আলাপ বন্ধ করার হাতিয়ার, খাওয়া হয়েছিল যাতে প্রশ্ন থেমে যায়। আমাদের অনেকেই এমন কিছু করেছি। কখনো ওয়াদা করেছি, কখনো আল্লাহর নাম নিয়েছি, যা ঘটেছে তা বলার জন্য যতটা না, প্রশ্নগুলো থামানোর জন্য তার চেয়ে বেশি। কেউ আর কিছু না বললে স্বস্তি লাগতে পারে। আয়াতটি দেখিয়ে দেয়, এই চুপ থাকাটাই রায় হতে পারে। ব্যর্থতা থেকে ফেরার পথ যায় সত্যের ভেতর দিয়ে, যে মানুষটার প্রতি দায় ছিল, তাকে সত্য বলার ভেতর দিয়ে।"
          }
        ]
      }
    ]
  },
  "9:99": {
    "sections": [
      {
        "h": {
          "en": "The Exception After the Verdict",
          "bn": "রায়ের পরে ব্যতিক্রম"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan, and this stretch belongs to the aftermath of the expedition to Tabuk. 9:97 states a general verdict on the desert Arabs: stronger in disbelief and hypocrisy, and likelier not to know the limits of what Allah has revealed to His Messenger. 9:98 gives one kind among them, men who count what they spend a loss and wait for misfortunes to strike the believers. Our verse gives the other kind. Then 9:100 leaves the bedouins for the forerunners among the Muhajireen and the Ansar, and 9:101 returns to name hypocrites around Madinah and inside it.",
            "bn": "সূরা তাওবা মাদীনায় নামা সূরা, আর এই অংশটা তাবুক অভিযানের পরের কথা। ৯:৯৭ আয়াতে মরুবাসী আরবদের নিয়ে একটা সাধারণ রায় এসেছে। তারা কুফুরি আর মুনাফিকিতে কঠোরতর, আর আল্লাহ তাঁর রাসূলের প্রতি যা নামিয়েছেন তার সীমারেখা না জানার ব্যাপারে তারাই বেশি উপযুক্ত। ৯:৯৮ আয়াতে তাদের এক দলের ছবি, যারা খরচকে জরিমানা গোনে আর মু'মিনদের উপর বিপদের চাকা ঘুরে আসার অপেক্ষা করে। আমাদের আয়াত আনে অন্য দলটিকে। এরপর ৯:১০০ আয়াত বেদুঈনদের ছেড়ে মুহাজির ও আনসারদের অগ্রগামীদের দিকে যায়, আর ৯:১০১ আয়াত ফিরে এসে বলে, মাদীনার চারপাশে এবং মাদীনার ভেতরেও মুনাফিক আছে।"
          },
          {
            "en": "At-Tabari preserves the shape of the sequence in Ibn Jurayj's words. The statement that the bedouins are stronger in disbelief and hypocrisy was made, he says, and then Allah made an exception and said, and among the bedouins are some who believe in Allah and the Last Day. Qatada's comment, also in at-Tabari, calls the verse Allah's exception from among the bedouins. So the earlier verdict is not withdrawn. A group is lifted out of it, and the reader is told plainly that both sentences are true at once, and that neither is a verdict on any people alive now.",
            "bn": "ইবনু জুরাইজের ভাষায় এই ধারাটাই তাবারী ধরে রেখেছেন। তিনি বলছেন, প্রথমে বলা হল বেদুঈনরা কুফুরি আর মুনাফিকিতে কঠোরতর, তারপর আল্লাহ ব্যতিক্রম করলেন এবং বললেন, বেদুঈনদের মধ্যে এমনও আছে যে আল্লাহ ও শেষ দিনে ঈমান রাখে। তাবারীর বর্ণনায় কাতাদার মন্তব্যও আছে, তিনি এই আয়াতকে বলছেন বেদুঈনদের মধ্য থেকে আল্লাহর ব্যতিক্রম। মানে আগের রায় তুলে নেওয়া হয়নি। সেই রায় থেকে একটা দলকে আলাদা করে নেওয়া হয়েছে, আর পাঠককে জানিয়ে দেওয়া হচ্ছে যে দুই কথাই একসাথে সত্য। এর কোনোটিই আজকের কোনো জনগোষ্ঠীর উপর রায় নয়।"
          },
          {
            "en": "As-Sa'di draws the conclusion out. Not all the bedouins are blameworthy, he writes; the verse is proof that they are like the settled people, among them the praised and among them the blamed, and that Allah did not blame them for their desert life as such but for leaving His commands and for being the sort who are likely to. He adds that disbelief and hypocrisy grow and shrink, thicken and thin, with circumstances. 49:14 keeps the same honesty from the other side, where bedouins who said they believed were told to say instead that they had submitted.",
            "bn": "সা'দী কথাটা খুলে বলেন। সব বেদুঈন নিন্দিত নয়, তিনি লিখছেন। এই আয়াতই দলিল যে তারা শহরবাসীর মতোই, তাদের ভেতরে প্রশংসিত লোকও আছে, নিন্দিতও আছে। আল্লাহ তাদের মরুজীবনের জন্য দোষ দেননি, দোষ দিয়েছেন তাঁর হুকুম ছেড়ে দেওয়ার জন্য আর সেই ছেড়ে দেওয়ার ঝুঁকিতে থাকার জন্য। তিনি আরও বলেন, অবস্থার সঙ্গে সঙ্গে কুফুরি আর মুনাফিকি বাড়ে কমে, ঘন হয় পাতলা হয়। ৪৯:১৪ আয়াত উল্টো দিক থেকে একই সততা রাখে, যেখানে ঈমানের দাবি করা বেদুঈনদের বলা হল, বলো যে আমরা আনুগত্য মেনে নিয়েছি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb, Two Objects",
          "bn": "একই ক্রিয়া, দুই হিসাব"
        },
        "p": [
          {
            "en": "9:98 and 9:99 open on the same three Arabic words, wa min al-A'rabi man, and among the bedouins is one who. Both then reach for the same verb, yattakhidhu, he takes this to be that, a verb which needs two objects and reports a man's own reckoning rather than an event. The first object is the same in both: ma yunfiqu, what he spends. Only the second object changes. In 9:98 it is maghraman, from the root gh-r-m, a fine or an indemnity, money handed over under compulsion for nothing in return.",
            "bn": "৯:৯৮ আর ৯:৯৯ আয়াত শুরু হয় হুবহু একই ৩ শব্দে, ওয়া মিনাল আ'রাবি মান, বেদুঈনদের মধ্যে এমনও আছে যে। তারপর দুই জায়গাতেই আসে একই ক্রিয়া, ইয়াত্তাখিযু, সে এটাকে ওটা বলে ধরে নেয়। এই ক্রিয়ার ২ কর্ম লাগে, আর তা দুনিয়ার কোনো ঘটনা নয়, মানুষের নিজের হিসাবটাই জানায়। প্রথম কর্ম দুই জায়গায় এক, মা ইউনফিকু, সে যা খরচ করে। বদলায় শুধু দ্বিতীয়টি। ৯:৯৮ আয়াতে তা মাগরামান, গ-র-ম মূল থেকে, অর্থ জরিমানা বা খেসারত, বিনিময়হীন বাধ্য হয়ে দেওয়া টাকা।"
          },
          {
            "en": "In our verse the second object is qurubat. At-Tabari glosses it as the plural of qurbah, and qurbah as whatever brings a man near to the pleasure of Allah and His love. He reads the spending concretely, as what a man lays out in striving against the idolaters and on his journey with the Messenger of Allah ﷺ, and says the verse is about his intention. The hand does the same thing in both verses. Ibn Kathir names the second group directly as the praiseworthy type of bedouins, who give in Allah's cause seeking nearness to Allah and the Messenger's invocation for their benefit.",
            "bn": "আমাদের আয়াতে দ্বিতীয় কর্ম কুরুবাত। তাবারী বলছেন, এটি কুরবার বহুবচন, আর কুরবা হল যা মানুষকে আল্লাহর সন্তুষ্টি ও তাঁর ভালোবাসার কাছে নিয়ে আসে। খরচটাকে তিনি খুব বাস্তব অর্থে পড়েন, মুশরিকদের বিরুদ্ধে জিহাদে আর আল্লাহর রাসূল ﷺ এর সঙ্গে সফরে যা একজন খরচ করে। তাঁর মতে আয়াতের আলোচনা লোকটির নিয়ত নিয়ে। দুই আয়াতেই হাত একই কাজ করছে। ইবনু কাসীর দ্বিতীয় দলটিকে সরাসরি প্রশংসিত ধরনের বেদুঈন বলে চিহ্নিত করেন, যারা আল্লাহর পথে দেয় আল্লাহর নৈকট্য আর নিজেদের জন্য রাসূলের দু'আ চেয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qurubat and the Waterskin",
          "bn": "কুরবাত আর কিরবার তফাত"
        },
        "p": [
          {
            "en": "Al-Qurtubi works the word out. Qurubat is the plural of qurbah, what a person draws near to Allah with, and on al-Jawhari's authority he notes that every noun of its shape allows the same vowellings in the plural. Then he separates two words that share the same three consonants: qurbah, with a damma on the qaf, is the nearness, while qirbah, with a kasra, is the skin you carry water in. He also records that Nafi', in Warsh's riwayah, reads qurbatun with a damma on the ra' where the rest read a sukun, and that nobody disagrees over qurubat itself.",
            "bn": "কুরতুবী শব্দটা খুলে দেখেন। কুরুবাত হল কুরবার বহুবচন, অর্থাৎ যা দিয়ে বান্দা আল্লাহর নৈকট্যে যায়। জাওহারীর সূত্রে তিনি বলেন, এই কাঠামোর প্রতিটি শব্দ বহুবচনে একই রকম হরকত নেয়। তারপর তিনি এমন ২টি শব্দ আলাদা করে দেন যেগুলোর একই ৩ বর্ণ। কাফের উপর পেশ দিয়ে কুরবা মানে নৈকট্য, আর যের দিয়ে কিরবা মানে পানি বহনের চামড়ার মশক। তিনি এটাও তুলে রাখেন যে ওয়ারশের রেওয়ায়াতে নাফি পড়েছেন রা-এর উপর পেশ দিয়ে কুরবাতুন, বাকিরা পড়েছেন সাকিন দিয়ে, আর কুরুবাত নিয়ে কারও দ্বিমত নেই।"
          },
          {
            "en": "On salawat ar-Rasul he separates the senses of salah as well. From Allah it is mercy, good and blessing, and he cites 33:43, that it is He who confers blessing upon you; from the angels it is supplication, and so it is from the Prophet ﷺ too, as 9:103 says, invoke blessings upon them, for your invocations are reassurance for them. At-Tabari reports Ibn Abbas glossing the Messenger's salawat here as the Prophet's istighfar for him, and Qatada as the Messenger's du'a. Al-Baghawi gives both, and relays from Ata that they wanted the du'a of the Prophet.",
            "bn": "সালাওয়াতুর রাসূল নিয়েও তিনি সালাতের অর্থগুলো আলাদা করেন। আল্লাহর পক্ষ থেকে সালাত মানে রহমত, কল্যাণ ও বরকত, আর এর দলিলে তিনি আনেন ৩৩:৪৩ আয়াত, তিনিই তোমাদের প্রতি অনুগ্রহ বর্ষণ করেন। ফেরেশতাদের পক্ষ থেকে সালাত মানে দু'আ, আর নবীর ﷺ পক্ষ থেকেও তাই, যেমন ৯:১০৩ আয়াত বলছে, তুমি তাদের জন্য দু'আ করো, তোমার দু'আ তাদের জন্য স্বস্তি। তাবারী ইবনু আব্বাসের ব্যাখ্যা আনেন, এখানে রাসূলের সালাওয়াত মানে নবীর ﷺ তার জন্য ইস্তিগফার করা, আর কাতাদার ব্যাখ্যায় তা রাসূলের দু'আ। বাগাভী দুটোই বলেন, তাঁর দু'আ আর তাঁর ইস্তিগফার, এবং আতা থেকে আনেন যে তারা নবীর ﷺ দু'আ পেতে চাইত।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Pronoun Refers To",
          "bn": "সর্বনামটি কার দিকে ফেরে"
        },
        "p": [
          {
            "en": "The number of the word shifts inside the verse. What they reckon their spending to be is plural, qurubat, approaches; what Allah then affirms is singular, unquestionably it is a qurbah for them. The affirmation opens on ala, the particle that makes a listener look up, then inna. The verse is not politely agreeing with their accounting; it announces a verdict on it. But the pronoun in innaha has to refer to something. At-Tabari reads it first as the Messenger's invocations being a nearness for them from Allah, then says it may mean the expenditure itself is such a nearness.",
            "bn": "আয়াতের ভেতরে শব্দের বচন বদলে যায়। খরচকে তারা যা মনে করছে তা বহুবচন, কুরুবাত, অর্থাৎ কাছে যাওয়ার নানা পথ। আর আল্লাহ যা নিশ্চিত করেন তা একবচন, সত্যিই তা তাদের জন্য কুরবা। এই নিশ্চয়তা শুরু হয় আলা দিয়ে, যে কণাটি শ্রোতাকে মুখ তুলে তাকাতে বাধ্য করে, তারপর আসে ইন্না। আয়াতটি ভদ্রতা করে তাদের হিসাবে সায় দিচ্ছে না, হিসাবটার উপর রায় ঘোষণা করছে। তবে ইন্নাহা-র সর্বনামটি কোনো না কোনো কিছুর দিকে ফিরবেই। তাবারী প্রথমে পড়েন, রাসূলের দু'আই আল্লাহর পক্ষ থেকে তাদের নৈকট্য, তারপর বলেন, এমনও হতে পারে যে খরচটাই আল্লাহর কাছে তাদের নৈকট্য।"
          },
          {
            "en": "Al-Qurtubi decides where at-Tabari leaves it open. On the same clause he writes that it brings them near to the mercy of Allah, and then names the referent: he means their expenditures. The difference is real and both state their reading plainly, though neither changes what the giver must do. As-Sa'di ties the halves together instead. The man reckons his spending, intends by it the face of Allah and nearness to Him, and makes it a means to the invocations of the Messenger ﷺ; then Allah explains what those invocations do, bringing them near, growing their wealth and settling blessing in it.",
            "bn": "তাবারী যেখানে দুই সম্ভাবনা খোলা রাখেন, কুরতুবী সেখানে সিদ্ধান্ত নেন। একই বাক্যাংশের ব্যাখ্যায় তিনি লিখছেন, তা তাদের আল্লাহর রহমতের কাছে নিয়ে আসে, আর সর্বনামের লক্ষ্যটাও বলে দেন, তিনি বোঝাচ্ছেন তাদের খরচগুলোকে। দ্বিমতটা আসল, দুজনই নিজের পাঠ খোলাখুলি বলেছেন, যদিও দাতার করণীয় কোনো পাঠেই বদলায় না। সা'দী বরং দুই দিককে একসূত্রে বাঁধেন। লোকটি খরচের হিসাব রাখে, তা দিয়ে আল্লাহর সন্তুষ্টি আর তাঁর নৈকট্য চায়, আর সেটাকেই বানায় রাসূল ﷺ এর দু'আ পাওয়ার উপায়। তারপর আল্লাহ জানিয়ে দেন সেই দু'আ কী করে, তা তাদের কাছে নিয়ে আসে, তাদের মাল বাড়ায় আর তাতে বরকত বসায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Aslam, Ghifar and Muzaynah",
          "bn": "আসলাম, গিফার আর মুযায়না"
        },
        "p": [
          {
            "en": "Who were they? At-Tabari transmits from Mujahid that they are Banu Muqarrin, of Muzaynah, and that they are the very people of 9:92, who came asking to be carried, were told nothing could be found to carry them on, and turned back with their eyes overflowing with tears. He also transmits Abd ar-Rahman ibn Maqil saying, we were ten sons of Muqarrin, and this was revealed about us. Al-Baghawi carries Mujahid's identification too and adds al-Kalbi's, that the verse means Aslam, Ghifar and Juhaynah. None of this is a settled occasion of revelation, and the verse stands without it.",
            "bn": "এরা কারা ছিল? তাবারী মুজাহিদ থেকে আনেন যে এরা মুযায়নার বনু মুকাররিন, আর এরাই ৯:৯২ আয়াতের সেই লোক, যারা বাহন চাইতে এসেছিল, শুনল যে বাহন মেলেনি, আর চোখ থেকে পানি ঝরতে ঝরতে ফিরে গেল। তিনি আব্দুর রহমান ইবনু মাকিলের কথাও আনেন, আমরা ছিলাম মুকাররিনের ১০ ছেলে, আর আমাদের নিয়েই এটি নেমেছে। বাগাভীও মুজাহিদের এই পরিচয় দেন, সঙ্গে কালবীর কথা যোগ করেন, আয়াতটি আসলাম, গিফার আর জুহাইনাকে বোঝাচ্ছে। এর কোনোটিই শানে নুযুল হিসেবে চূড়ান্ত নয়, আর এসব ছাড়াও আয়াত নিজের পায়ে দাঁড়ায়।"
          },
          {
            "en": "Al-Baghawi then brings a narration al-Bukhari records by the same line, his own chain running through Ayyub from Ibn Sirin from Abu Hurayrah (RA). The wording quoted is al-Bukhari's alone: the Prophet ﷺ said, (The people of) Aslam, Ghifar and some people of Muzaina and Juhaina or said (some people of Juhaina or Muzaina) are better with Allah or said (on the Day of resurrection) than the tribe of Asad, Tamim, Hawazin and Ghatafan. That is Sahih al-Bukhari 3523 in the Dar-us-Salam numbering, with the narrator's own hesitations left inside it. Sahih Muslim carries it with other tribes named, and those wordings are not mixed in.",
            "bn": "এরপর বাগাভী নিজের সনদে, আইয়ুব থেকে ইবনু সীরীন থেকে আবু হুরাইরা (রাঃ) সূত্রে একটি হাদিস আনেন, যা বুখারীও ঠিক এই সূত্রেই এনেছেন। এখানে যে শব্দগুলো তুলে দেওয়া হল সেগুলো কেবল বুখারীর, নবী ﷺ বলেছেন, আসলাম, গিফার আর মুযায়না ও জুহাইনার কিছু লোক, কিংবা তিনি বলেছেন জুহাইনা বা মুযায়নার কিছু লোক, আসাদ, তামীম, হাওয়াযিন আর গাতাফানের চেয়ে আল্লাহর কাছে উত্তম, কিংবা তিনি বলেছেন কিয়ামতের দিনে উত্তম। এটি দারুসসালাম সংখ্যায় সহীহ বুখারী ৩৫২৩, আর বর্ণনাকারীর নিজের সংশয়টুকু গুছিয়ে সরিয়ে দেওয়া হয়নি, ভেতরেই রাখা হয়েছে। সহীহ মুসলিমে অন্য গোত্রের নামসহ বর্ণনাটি আছে, সেই শব্দগুলো এখানে মেশানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses on the Same Reckoning",
          "bn": "একই হিসাবের অন্য আয়াত"
        },
        "p": [
          {
            "en": "9:103 is where the Messenger's invocations come from, a few verses later: take from their wealth a charity by which you purify them and cause them increase, and invoke blessings upon them, for your invocations are reassurance for them. 9:104 then puts the receiving end of a charity exactly where our verse puts the nearness, asking whether they do not know that it is Allah who accepts repentance from His servants and who receives the charities, and that He is the Accepting of Repentance, the Merciful. The gift does not stop at the collector.",
            "bn": "রাসূলের দু'আর কথা আসে ৯:১০৩ আয়াত থেকে, যা আমাদের আয়াতের অল্প কয়েক আয়াত পরেই। তাদের সম্পদ থেকে সদাকা নাও, তা দিয়ে তাদের পবিত্র করো ও বাড়িয়ে দাও, আর তাদের জন্য দু'আ করো, তোমার দু'আ তাদের জন্য স্বস্তি। এরপর ৯:১০৪ আয়াত সদাকা গ্রহণের জায়গাটা ঠিক সেখানেই রাখে যেখানে আমাদের আয়াত নৈকট্য রাখে। আয়াতটি জিজ্ঞেস করে, তারা কি জানে না যে আল্লাহই বান্দাদের তওবা কবুল করেন আর সদাকা গ্রহণ করেন, আর তিনিই তওবা কবুলকারী, পরম দয়ালু। দান তাই আদায়কারীর হাতে এসে থামে না।"
          },
          {
            "en": "2:265 gives the same reckoning as a picture: those who spend their wealth seeking means to the approval of Allah and assuring reward for themselves are like a garden on high ground, doubling its fruit when the downpour hits it and served by a drizzle when it does not. 2:262 closes the other way of losing the deed, promising reward to those who spend and then do not follow it with reminders or injury. And 9:121 registers the small amounts, saying that no expenditure, little or large, and no valley crossed, goes unwritten for them.",
            "bn": "২:২৬৫ আয়াত একই হিসাবকে ছবিতে দেখায়। যারা আল্লাহর সন্তুষ্টি খুঁজতে আর নিজেদের মনে জোর আনতে সম্পদ খরচ করে, তারা উঁচু জমির বাগানের মতো। মুষলধারে বৃষ্টি পড়লে সে বাগান দ্বিগুণ ফল দেয়, বৃষ্টি না পড়লে শিশিরেই তার কাজ চলে। ২:২৬২ আয়াত আমল হারানোর অন্য পথটা বন্ধ করে, যারা খরচ করে এবং পরে দানের কথা তুলে খোঁটা দেয় না বা কষ্ট দেয় না, তাদের প্রতিদান তাদের রবের কাছে। আর ৯:১২১ আয়াত ছোট অঙ্কগুলোও খাতায় তোলে, কম বা বেশি কোনো খরচ আর পার হওয়া কোনো উপত্যকা তাদের নামে না লিখে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning a Fine Into Nearness",
          "bn": "জরিমানাকে নৈকট্যে বদলানো"
        },
        "p": [
          {
            "en": "The test the verse sets is not the amount. As-Sa'di puts the practical conclusion plainly: the believer should discharge the dues that are upon him with an open chest and a settled soul, and should be eager that it be a gain for him and not a fine. The obligation itself does not move with the mood. What moves is whether the transfer feels like an approach or a deduction, and that is the part a person can work on before the money goes.",
            "bn": "আয়াত যে পরীক্ষা সামনে রাখে, তা পরিমাণের পরীক্ষা নয়। সা'দী কাজের কথাটা সোজা বলে দেন। মু'মিনের উপর যে হক আছে তা সে আদায় করবে খোলা মনে আর শান্ত অন্তরে, আর চাইবে যেন তা তার জন্য লাভ হয়, জরিমানা না হয়। হুকুম নিজে মনের অবস্থার সঙ্গে বদলায় না। বদলায় এটাই, হাত থেকে জিনিসটা যাওয়াকে এগিয়ে যাওয়া মনে হচ্ছে নাকি কেটে নেওয়া মনে হচ্ছে। টাকা বেরোনোর আগে মানুষ এই জায়গাটাতেই কাজ করতে পারে।"
          },
          {
            "en": "Two things in the verse move it. Belief in Allah and the Last Day is named before the reckoning of the spending, so a man who cannot feel his giving as nearness is usually short on the hereafter rather than on generosity. And these men wanted somebody's du'a over what they handed over. Naming the amount before the month begins rather than at the end, giving part of it where nobody whose opinion matters will hear, and then refusing to revisit the figure, are the ordinary forms of the same reckoning.",
            "bn": "আয়াতের দুটি কথা এই হিসাবকে নাড়া দেয়। খরচের হিসাবের আগেই আয়াত আল্লাহ ও শেষ দিনের উপর ঈমানের কথা বলেছে। তাই কেউ যদি নিজের দানকে আল্লাহর নৈকট্য হিসেবে অনুভব করতে না পারে, তার ঘাটতি সাধারণত দানশীলতায় নয়, আখিরাতের বিশ্বাসে। আর এই লোকেরা চেয়েছিল, তাদের দেওয়া জিনিসের উপর কেউ দু'আ করুক। মাস শেষে নয়, মাস শুরুর আগেই অঙ্কটা ঠিক করে ফেলা; তার কিছু অংশ এমনভাবে দেওয়া, যাতে যাদের মতামত আপনার কাছে দামি তাদের কেউ টের না পায়; আর দেওয়ার পর অঙ্কটা নিয়ে আর ফিরে না ভাবা: এগুলোই এই একই হিসাবের রোজকার চেহারা।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Him to Confirm It",
          "bn": "কবুলের জন্য তাঁর কাছে চাওয়া"
        },
        "p": [
          {
            "en": "The verse is a statement rather than a supplication, but what it confirms is exactly what a giver wants confirmed, and the Quran supplies the asking. 2:127 has Ibrahim (AS) and Ismail (AS) raising the foundations of the House and saying, our Lord, accept from us, indeed You are the Hearing, the Knowing. It is the shortest request a person can make over work his own hands have already finished, and it asks for the one thing no amount of effort can secure by itself.",
            "bn": "আয়াতটি দু'আ নয়, ঘোষণা। তবু আয়াত যে কথাটা নিশ্চিত করে দেয়, একজন দাতা ঠিক সেটাই নিশ্চিত হতে চান। আর চাওয়ার ভাষাটা কুরআনই শিখিয়ে দিয়েছে। ২:১২৭ আয়াতে ইবরাহীম (আঃ) আর ইসমাঈল (আঃ) কাবার ভিত তুলছেন আর বলছেন: হে আমাদের রব, আমাদের পক্ষ থেকে কবুল করুন, নিশ্চয়ই আপনি সব শোনেন, সব জানেন। নিজের হাতে শেষ করা কাজের উপর মানুষ এর চেয়ে ছোট আবেদন করতে পারে না। আর এতে চাওয়া হয় সেই একটি জিনিস, যা শুধু খেটে কেউ নিশ্চিত করতে পারে না।"
          },
          {
            "en": "A supplication in the verse's own words can be added, claiming no more than that: O Allah, make what leaves my hand a nearness to You and not a loss against me, and admit me into Your mercy. It is assembled from qurubat, from the fine of the verse before, and from this verse's closing clause, and it is not a Sunnah du'a. The invocations these men wanted came from the Prophet ﷺ himself, and 9:103 names who was commanded to give them; a reader's part is to ask upright people to pray for him.",
            "bn": "আয়াতের নিজের শব্দ দিয়ে একটা দু'আ বানিয়ে নেওয়া যায়, তবে এর বেশি কোনো দাবি তার নেই: হে আল্লাহ, আমার হাত থেকে যা যায় তাকে আপনার নৈকট্যের উপায় বানিয়ে দিন, আমার বিরুদ্ধে জরিমানা বানাবেন না, আর আমাকে আপনার রহমতের ভেতরে প্রবেশ করান। শব্দগুলো নেওয়া হয়েছে কুরুবাত থেকে, আগের আয়াতের জরিমানা থেকে আর এই আয়াতের শেষ বাক্য থেকে। এটি সুন্নাহর কোনো দু'আ নয়। এই লোকেরা যে দু'আ চেয়েছিল, তা করতেন নবী ﷺ নিজে; আর সেই দু'আ করার হুকুম কাকে দেওয়া হয়েছিল, ৯:১০৩ আয়াত তা বলে দিয়েছে। পাঠকের কাজ হলো নেককার মানুষদের কাছে নিজের জন্য দু'আ চাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Reckoning",
          "bn": "নিজের হিসাব নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "When something leaves my hand this week, which of the two verses is describing me, and could I tell the difference from the inside? The verse names belief in the Last Day before it names the spending, so how much of my own giving is arranged so that somebody in this world will notice it? And these men wanted a du'a said over what they gave: whose du'a would I want, and have I ever actually asked for it?",
            "bn": "এই সপ্তাহে যখন আমার হাত থেকে কিছু যাবে, দুই আয়াতের কোনটা তখন আমার কথা বলবে? আর ভেতর থেকে আমি কি তফাতটা টের পাব? আয়াত খরচের কথার আগে শেষ দিনের উপর ঈমানের কথা বলেছে। তাহলে আমার দানের কতটা এমনভাবে সাজানো, যাতে দুনিয়ার কারও চোখে পড়ে? আর এই লোকেরা নিজেদের দানের উপর দু'আ চেয়েছিল। আমি কার দু'আ চাইতাম, আর সত্যিই কি কখনো চেয়েছি?"
          },
          {
            "en": "Two more. Allah confirmed their accounting out loud instead of leaving it to them, so which part of my own accounting am I quietly hoping He will confirm, and what part would I rather He did not look at? And the blame in the verses just before fell on leaving His commands rather than on where anybody happened to live: what am I putting down to my circumstances that really belongs to my own choices?",
            "bn": "আরও দুটি প্রশ্ন। আল্লাহ তাদের হিসাবটা তাদের উপর ছেড়ে দেননি, নিজেই প্রকাশ্যে কবুলের কথা জানিয়ে দিয়েছেন। তাহলে আমার হিসাবের কোন অংশটা তিনি কবুল করবেন বলে আমি মনে মনে আশা করি, আর কোন অংশের দিকে তিনি না তাকালেই আমি খুশি হতাম? আর ঠিক আগের আয়াতগুলোতে দোষ পড়েছিল আল্লাহর হুকুম ছেড়ে দেওয়ার উপর, কে কোথায় থাকে তার উপর নয়। আমি কোন জিনিসটা পরিস্থিতির ঘাড়ে চাপাই, যা আসলে আমার নিজেরই বাছাই?"
          }
        ]
      }
    ]
  },
  "9:100": {
    "sections": [
      {
        "h": {
          "en": "Named Right After the Bedouins",
          "bn": "বেদুঈনদের পরেই যাদের নাম"
        },
        "p": [
          {
            "en": "The passage has been sorting the Bedouin Arabs: those harder in disbelief and hypocrisy, those who count their spending a fine, and, in 9:99, those who count it a means of nearness to Allah. Al-Qurtubi marks the turn: having named the kinds of Bedouins, Allah names the Muhajirun and the Ansar, forerunners and followers, and praises them. Ma'arif al-Qur'an sees the same step, from the sincere Bedouins to all sincere believers, by degrees of excellence.",
            "bn": "এ অংশটি বেদুঈন আরবদের আলাদা আলাদা দলে ভাগ করে দেখাচ্ছিল। কেউ কুফর আর মুনাফিকিতে বেশি কঠোর, কেউ নিজের খরচকে জরিমানা মনে করে, আর ৯:৯৯ আয়াতে এমন লোকও আছে যারা সেই খরচকে আল্লাহর নৈকট্যের উপায় মনে করে। কুরতুবী এখানে মোড়টা ধরিয়ে দেন। বেদুঈনদের রকমফের বলার পর আল্লাহ মুহাজির ও আনসারদের কথা তোলেন, আর তাদের অগ্রণী ও অনুসারী সবার প্রশংসা করেন। মাআরিফুল কুরআনও একই ধাপ দেখে: খাঁটি বেদুঈনদের পর এবার সব খাঁটি মুমিনের কথা, মর্যাদার স্তরভেদসহ।"
          },
          {
            "en": "At-Tabari and the Muyassar define the two names almost alike. The Muhajirun left their people and kin and parted from their homes and lands. The Ansar supported the Messenger ﷺ against his enemies. Al-Qurtubi adds that Ansar is an Islamic name: asked whether people had called them that before Islam, Anas ibn Malik answered that it was a name Allah gave them in the Qur'an. The very next verse, 9:101, turns back to hypocrites around Madinah whom the Prophet ﷺ did not know.",
            "bn": "নাম দুটির সংজ্ঞা তাবারী আর মুয়াসসার প্রায় একইভাবে দেন। মুহাজিররা নিজের গোত্র ও আত্মীয়দের ছেড়ে এসেছিলেন, ঘরবাড়ি আর জন্মভূমি থেকে বিচ্ছিন্ন হয়েছিলেন। আনসাররা শত্রুর বিরুদ্ধে রসূল ﷺ-এর পাশে দাঁড়িয়েছিলেন। কুরতুবী জানান, আনসার নামটা ইসলামেরই দেওয়া। আনাস ইবন মালিক (রাঃ)-কে জিজ্ঞেস করা হয়েছিল, জাহিলি যুগেও কি লোকে তাদের এ নামে ডাকত? তিনি বলেন, না, এ নাম আল্লাহ কুরআনে আমাদের দিয়েছেন। ঠিক পরের আয়াত ৯:১০১ আবার ফিরে যায় মদীনার আশপাশের সেই মুনাফিকদের দিকে, যাদের নবী ﷺ চিনতেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the First Ones End",
          "bn": "অগ্রণীদের সীমারেখা কোথায়"
        },
        "p": [
          {
            "en": "Who exactly are the first forerunners? At-Tabari says the people of interpretation differed, and gives two answers with their chains. Ash-Sha'bi said they are those who took the Pledge of Ridwan, or lived to reach it. In another of his reports, whoever came before the pledge, up to the pledge itself, is among the first Muhajirun, and whoever came after it is not. Ash-Sha'bi also called that pledge, the pledge of Hudaybiyah, the dividing line between the two hijrahs.",
            "bn": "প্রথম অগ্রণী বলতে ঠিক কারা? তাবারী বলেন, ব্যাখ্যাকারেরা এ নিয়ে একমত হননি। তিনি সনদসহ দুই রকম জবাব আনেন। শা'বী বলেছেন, তারা হলেন যারা বাইয়াতুর রিদওয়ানে শরিক হয়েছেন, কিংবা অন্তত সে সময় পর্যন্ত পৌঁছেছেন। শা'বীর আরেক বর্ণনায় আছে: বাইয়াতের আগে থেকে বাইয়াত পর্যন্ত যারা এসেছেন, তারা প্রথম মুহাজির। বাইয়াতের পরে যারা এসেছেন, তারা এর মধ্যে পড়েন না। শা'বী এ-ও বলেছেন যে হুদায়বিয়ার এই বাইয়াতই দুই হিজরতের মাঝখানের সীমারেখা।"
          },
          {
            "en": "The second answer is those who prayed towards both qiblahs with the Prophet ﷺ. At-Tabari gives it from Abu Musa al-Ash'ari, Sa'id ibn al-Musayyib, Muhammad ibn Sirin and Qatadah; Ibn Kathir adds al-Hasan to the same list. Al-Baghawi and Ma'arif al-Qur'an bring a third: the people of Badr. Al-Baghawi gives that view to 'Ata' ibn Abi Rabah, while al-Qurtubi gives it to Muhammad ibn Ka'b and 'Ata' ibn Yasar. Al-Qurtubi also credits the Hudaybiyah view to the companions of ash-Shafi'i.",
            "bn": "দ্বিতীয় জবাব: যারা নবী ﷺ-এর সাথে দুই কিবলার দিকেই নামায পড়েছেন। তাবারী এ মত আনেন আবু মূসা আশআরী (রাঃ), সাঈদ ইবনুল মুসাইয়্যিব, মুহাম্মাদ ইবন সীরীন ও কাতাদা থেকে। ইবন কাসীর একই তালিকায় হাসানের নামও যোগ করেন। বাগাভী আর মাআরিফুল কুরআন আনে তৃতীয় এক মত: তারা বদরের যোদ্ধারা। বাগাভী এ মত দেন আতা ইবন আবী রাবাহের নামে, আর কুরতুবী দেন মুহাম্মাদ ইবন কা'ব ও আতা ইবন ইয়াসারের নামে। কুরতুবী হুদায়বিয়ার মতটি শাফেয়ীর অনুসারী আলেমদের নামেও উল্লেখ করেন।"
          },
          {
            "en": "The views share more ground than they seem to. Al-Qurtubi records an agreement beneath the difference: whoever emigrated before the qiblah was changed is among the first Muhajirun, with no disagreement among them. The difference is over how far the line runs after that, to Badr or to Hudaybiyah. He also relays from Abu Mansur al-Baghdadi an order of merit among the Companions: the four caliphs, then the rest of the ten, then the people of Badr, then of Uhud, then of the Pledge of Ridwan.",
            "bn": "মতগুলোর মধ্যে যতটা দূরত্ব মনে হয়, আসলে ততটা নেই। কুরতুবী এই মতভেদের নিচে একটা ঐকমত্যের কথা লেখেন: কিবলা বদলের আগে যিনি হিজরত করেছেন, তিনি প্রথম মুহাজিরদের একজন, এতে তাদের কারও দ্বিমত নেই। দ্বিমত শুধু এর পরে রেখাটা কতদূর টানা হবে, বদর পর্যন্ত নাকি হুদায়বিয়া পর্যন্ত। আবু মানসূর বাগদাদী থেকে তিনি সাহাবীদের মর্যাদার একটা ক্রমও তুলে দেন: প্রথমে চারজন খলীফা, তারপর ১০ জনের বাকিরা, তারপর বদরের যোদ্ধারা, তারপর উহুদের, তারপর বাইয়াতুর রিদওয়ানের সাহাবীরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Some of Them, or All",
          "bn": "তাদের একাংশ, নাকি সবাই"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an notes that most commentators take min here as partitive: out of the Muhajirun and Ansar, the first forerunners. That makes two tiers of Companions, and the difference above concerns only where the first tier ends. At-Tabari reads it this way too: the forerunners came from both parties, and the statement concerns them, not all of the two. Ma'arif then reports from Tafsir Mazhari a reading in which min explains rather than divides, making every Muhajir and every Ansari is a forerunner beside the rest of the ummah.",
            "bn": "মাআরিফুল কুরআন জানায়, বেশির ভাগ তাফসীরকার এখানে মিন অব্যয়কে অংশ বোঝাতে নিয়েছেন: মুহাজির ও আনসারদের মধ্য থেকে যারা প্রথম অগ্রণী। এতে সাহাবীরা দুই স্তরে ভাগ হন, আর আগের মতভেদ কেবল প্রথম স্তরটা কোথায় শেষ, তা নিয়ে। তাবারীও এভাবেই পড়েন। তাঁর ভাষায়, অগ্রণীরা দুই দল থেকেই এসেছিলেন, আর কথাটা দুই দলের অগ্রণীদের নিয়ে, সবাইকে নিয়ে নয়। এরপর মাআরিফ তাফসীরে মাযহারী থেকে আরেকটা পাঠ আনে। সেখানে মিন ভাগ করে না, ব্যাখ্যা করে। তাহলে উম্মতের বাকিদের তুলনায় প্রত্যেক মুহাজির আর প্রত্যেক আনসারই অগ্রণী।"
          },
          {
            "en": "Al-Baghawi turns to who believed first. All agree that Khadijah was first; they differed over who came next. Some said 'Ali ibn Abi Talib, the view of Jabir, Mujahid and Ibn Ishaq; some said Abu Bakr, the view of Ibn 'Abbas, an-Nakha'i and ash-Sha'bi; some said Zayd ibn Harithah, from az-Zuhri and 'Urwah. Ishaq ibn Rahwayh joined them: among men Abu Bakr, among women Khadijah, among boys 'Ali, among slaves Zayd. Of the Ansar, al-Baghawi names those who pledged at 'Aqabah, six at the first pledge and seventy at the second.",
            "bn": "বাগাভী এরপর প্রশ্ন তোলেন, সবার আগে কে ঈমান এনেছিলেন। খাদীজা (রাঃ) যে প্রথম, এ নিয়ে সবাই একমত। তাঁর পরে কে, তা নিয়েই দ্বিমত। কেউ বলেন আলী ইবন আবী তালিব (রাঃ), এটা জাবির, মুজাহিদ ও ইবন ইসহাকের মত। কেউ বলেন আবু বকর (রাঃ), এটা ইবন আব্বাস, নাখাঈ ও শা'বীর মত। কেউ বলেন যায়দ ইবন হারিসা (রাঃ), যুহরী ও উরওয়া থেকে। ইসহাক ইবন রাহুয়াহ সব মত মিলিয়ে দেন: পুরুষদের মধ্যে আবু বকর, নারীদের মধ্যে খাদীজা, বালকদের মধ্যে আলী, দাসদের মধ্যে যায়দ। আনসারদের অগ্রণী হিসেবে বাগাভী আকাবার বাইয়াতকারীদের নাম নেন: প্রথম বাইয়াতে ৬ জন, দ্বিতীয়টিতে ৭০ জন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Waw 'Umar Asked About",
          "bn": "যে ওয়াও নিয়ে উমরের প্রশ্ন"
        },
        "p": [
          {
            "en": "At-Tabari reports from Muhammad ibn Ka'b al-Qurazi that 'Umar ibn al-Khattab passed a man reciting this verse, took him by the hand and asked who had taught it to him. Ubayy ibn Ka'b, the man said. 'Umar would not let him go until they reached Ubayy, then asked whether he had taught it so, and whether he had heard it from the Messenger ﷺ. Ubayy said yes. 'Umar said: I used to think we had been raised to a rank that no one after us would reach.",
            "bn": "তাবারী মুহাম্মাদ ইবন কা'ব কুরাযী থেকে বর্ণনা করেন: উমর ইবনুল খাত্তাব (রাঃ) এক লোকের পাশ দিয়ে যাচ্ছিলেন, লোকটি এই আয়াত তিলাওয়াত করছিল। উমর তার হাত ধরে জিজ্ঞেস করলেন, তোমাকে এটা কে পড়িয়েছে? সে বলল, উবাই ইবন কা'ব (রাঃ)। উমর বললেন, তাঁর কাছে না নিয়ে যাওয়া পর্যন্ত তুমি আমাকে ছেড়ে যাবে না। উবাইয়ের কাছে পৌঁছে তিনি জানতে চাইলেন, আপনি কি এভাবে পড়িয়েছেন? রসূল ﷺ-এর কাছে কি এভাবেই শুনেছেন? উবাই বললেন, হ্যাঁ। উমর বললেন, আমি ভাবতাম, আমাদের এমন উচ্চতায় তোলা হয়েছে যেখানে আমাদের পরে আর কেউ পৌঁছাতে পারবে না।"
          },
          {
            "en": "Ubayy answered from the Qur'an itself. The confirmation is at the opening of al-Jumu'ah, and others of them who have not yet joined them (62:3); in al-Hashr, those who came after them saying, our Lord, forgive us and our brothers who preceded us in faith (59:10); and at the end of al-Anfal, those who believed afterwards, emigrated and strove with you, they are of you (8:75). At-Tabari's next report shows the issue: 'Umar had read al-Ansaru in the nominative, with no waw before alladhina, making the followers a description of the Ansar.",
            "bn": "উবাই জবাব দিলেন কুরআন থেকেই। তিনি বললেন, এর সমর্থন আছে সূরা জুমুআর শুরুতে: আর তাদের মধ্যে আরও কিছু লোক, যারা এখনো তাদের সাথে মিলিত হয়নি (৬২:৩)। আছে সূরা হাশরে: যারা তাদের পরে এসেছে, তারা বলে, হে আমাদের রব, আমাদের এবং ঈমানে আমাদের অগ্রবর্তী ভাইদের ক্ষমা করুন (৫৯:১০)। আর আছে সূরা আনফালের শেষে: যারা পরে ঈমান এনেছে, হিজরত করেছে আর তোমাদের সাথে জিহাদ করেছে, তারা তোমাদেরই অন্তর্ভুক্ত (৮:৭৫)। তাবারীর পরের বর্ণনায় বোঝা যায় আসল প্রশ্নটা কী ছিল। উমর পড়েছিলেন আল-আনসারু, পেশ দিয়ে, আর আল্লাযীনা-র আগে ওয়াও ছাড়া। তাতে অনুসারীরা হয়ে যায় আনসারদেরই বিশেষণ।"
          },
          {
            "en": "In that report Zayd ibn Thabit corrected him, 'Umar sent for Ubayy, Ubayy recited it with the waw, and 'Umar said: then we follow Ubayy. At-Tabari allows no reading but the genitive al-Ansari with the waw, because the authoritative reciters agree on it and it stands so in every copy the Muslims hold. The followers are therefore a group other than the Muhajirun and the Ansar. At-Tabari and Ibn Kathir mention that al-Hasan al-Basri read the nominative; al-Baghawi attributes that reading to Ya'qub.",
            "bn": "সেই বর্ণনায় যায়দ ইবন সাবিত (রাঃ) তাঁকে শুধরে দেন। উমর উবাইকে ডেকে পাঠান, উবাই ওয়াওসহ পড়ে শোনান, আর উমর বলেন, তাহলে আমরা উবাইকেই অনুসরণ করব। তাবারী আল-আনসারি, যের দিয়ে ও ওয়াওসহ পড়া ছাড়া অন্য কোনো পাঠ গ্রহণযোগ্য মনে করেন না। কারণ নির্ভরযোগ্য কারীগণ এতে একমত, আর মুসলিমদের সব মুসহাফে এভাবেই লেখা। ফলে অনুসারীরা মুহাজির ও আনসার থেকে আলাদা একটা দল। তাবারী ও ইবন কাসীর জানান, হাসান বসরী পেশ দিয়ে পড়তেন। বাগাভী এ পাঠ ইয়াকূবের নামে উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Condition on the Followers",
          "bn": "অনুসারীদের জন্য শর্ত"
        },
        "p": [
          {
            "en": "Who are the followers? For at-Tabari, those who took the forerunners' path in faith, in emigrating to the abode of Islam seeking Allah's pleasure, and in support and good works. Al-Baghawi lists three views: the remaining Muhajirun and Ansar other than the first forerunners; those who take their path in faith, hijrah or support until the Day of Resurrection; and, from 'Ata', those who remember the Muhajirun and Ansar with prayers for mercy.",
            "bn": "অনুসারী কারা? তাবারীর মতে, যারা ঈমানে, আল্লাহর সন্তুষ্টির খোঁজে ইসলামের ভূমিতে হিজরতে, আর সাহায্য ও নেক আমলে অগ্রণীদের পথ ধরেছে। বাগাভী তিনটি মত আনেন। প্রথম অগ্রণীরা ছাড়া বাকি মুহাজির ও আনসাররা। কিয়ামত পর্যন্ত যারা ঈমান, হিজরত বা সাহায্যে তাদের পথে চলবে। আর আতার মত: যারা মুহাজির ও আনসারদের কথা রহমতের দোয়াসহ স্মরণ করে।"
          },
          {
            "en": "Bi-ihsan is what sets the limit. As-Sa'di and the Muyassar spell it out as following them in beliefs, words and deeds. Al-Qurtubi says it marks what they are followed in, their deeds and their words, and not the lapses and slips that came from them, since they were not protected from error. Al-Baghawi tells of Abu Sakhr Humayd ibn Ziyad, who asked Muhammad ibn Ka'b al-Qurazi about the Companions. All of them are in Paradise, he answered, the doers of good among them and the wrongdoers alike, and he pointed Abu Sakhr to this verse.",
            "bn": "বি-ইহসান শব্দটাই সীমা টেনে দেয়। সা'দী আর মুয়াসসার এর ব্যাখ্যা দেন: বিশ্বাসে, কথায় ও কাজে তাদের অনুসরণ। কুরতুবী বলেন, শব্দটা জানিয়ে দেয় কোন জিনিসে তাদের অনুসরণ হবে। তাদের কাজ আর কথায়, তাদের থেকে যে ভুলত্রুটি আর পদস্খলন ঘটেছে তাতে নয়, কারণ তারা নিষ্পাপ ছিলেন না। বাগাভী আবু সাখর হুমাইদ ইবন যিয়াদের ঘটনা শোনান। তিনি মুহাম্মাদ ইবন কা'ব কুরাযীকে সাহাবীদের ব্যাপারে জিজ্ঞেস করেছিলেন। জবাব এল, তাদের সবাই জান্নাতে, যিনি ভালো করেছেন তিনিও, যিনি ভুল করেছেন তিনিও। তারপর তিনি আবু সাখরকে এই আয়াতটি দেখিয়ে দেন।"
          },
          {
            "en": "His reasoning was that the pleasure is stated for the forerunners without a condition, while the followers carry one: that they follow them in their good deeds and not in their bad ones. Abu Sakhr said it was as if he had never read the verse before. Ma'arif al-Qur'an relays the same exchange, then places the Tabi'in, the generation after the Companions, first among the followers, and after them every Muslim until the Last Day who follows the Companions in purity of faith and in righteous deeds.",
            "bn": "তাঁর যুক্তি ছিল এই: অগ্রণীদের জন্য সন্তুষ্টির কথা বলা হয়েছে কোনো শর্ত ছাড়া, কিন্তু অনুসারীদের বেলায় শর্ত আছে। তাদের অনুসরণ করতে হবে তাদের ভালো কাজে, মন্দ কাজে নয়। আবু সাখর বলেন, মনে হলো এ আয়াত আমি আগে কখনো পড়িনি। মাআরিফুল কুরআনও একই কথোপকথন উদ্ধৃত করে। তারপর অনুসারীদের প্রথম সারিতে রাখে তাবেয়ীদের, অর্থাৎ সাহাবীদের পরের প্রজন্মকে। তাদের পরে কিয়ামত পর্যন্ত সেই প্রত্যেক মুসলিম, যে ঈমানের বিশুদ্ধতায় আর নেক আমলে সাহাবীদের অনুসরণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleased, and Pleased With Him",
          "bn": "তিনি সন্তুষ্ট, তারাও সন্তুষ্ট"
        },
        "p": [
          {
            "en": "At-Tabari takes the two halves of the pleasure separately. Allah is pleased with all of them because they obeyed Him and answered His Prophet in what he called them to, of command and prohibition. They are pleased with Him because of the abundant reward He gave them for their obedience and their faith. As-Sa'di adds a weighing of his own: Allah's pleasure is greater than the bliss of the Garden.",
            "bn": "সন্তুষ্টির দুই দিক তাবারী আলাদা করে ব্যাখ্যা করেন। আল্লাহ তাদের সবার প্রতি সন্তুষ্ট, কারণ তারা তাঁর আনুগত্য করেছে, আর তাঁর নবী যে আদেশ-নিষেধের দিকে ডেকেছেন তাতে সাড়া দিয়েছে। তারাও তাঁর প্রতি সন্তুষ্ট, কারণ আনুগত্য আর ঈমানের বিনিময়ে তিনি তাদের অঢেল প্রতিদান দিয়েছেন। সা'দী এখানে নিজের একটা তুলনা যোগ করেন: আল্লাহর সন্তুষ্টি জান্নাতের নিয়ামতের চেয়েও বড়।"
          },
          {
            "en": "The Garden is described in the familiar words, with a difference of reading: al-Baghawi notes that the Qur'an reader Ibn Kathir read min tahtiha, from beneath it, as in the copies of the people of Makkah. On khalidina fiha abadan, at-Tabari says they will neither die there nor leave it; as-Sa'di says they want no move from it and seek nothing in its place, because whatever they wish for they reach. The great attainment, in his words, gathers everything the soul loves and removes everything it fears.",
            "bn": "জান্নাতের বর্ণনা পরিচিত শব্দেই, তবে এক জায়গায় পাঠের পার্থক্য আছে। বাগাভী জানান, কারী ইবন কাসীর পড়তেন মিন তাহতিহা, অর্থাৎ তার নিচ থেকে, আর মক্কাবাসীদের মুসহাফেও এভাবে লেখা। খালিদীনা ফীহা আবাদা সম্পর্কে তাবারী বলেন, সেখানে তারা মরবেও না, বেরও হবে না। সা'দী বলেন, তারা সেখান থেকে কোথাও যেতে চাইবে না, বদলে অন্য কিছুও চাইবে না, কারণ যা চাইবে তা-ই পাবে। আর মহাসাফল্য তাঁর ভাষায় এমন জিনিস, যাতে মনের প্রিয় সবকিছু মেলে আর ভয়ের সবকিছু দূর হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Standing It Gives Them",
          "bn": "আয়াত তাদের যে মর্যাদা দেয়"
        },
        "p": [
          {
            "en": "For the Muyassar the verse is a commendation of the Companions, a declaration of their integrity and a praise of them, and for that reason honouring them belongs to the foundations of faith. Ibn Kathir draws a warning from it. Since Allah has told us He is pleased with them, woe to whoever hates or reviles them, or any of them, above all Abu Bakr, whom he calls the best of them after the Messenger ﷺ. The people of the Sunnah, he says, are pleased with those whom Allah is pleased with.",
            "bn": "মুয়াসসারের মতে আয়াতটি সাহাবীদের পরিশুদ্ধতার সাক্ষ্য, তাদের ন্যায়পরায়ণতার ঘোষণা আর তাদের প্রশংসা। এ কারণেই তাদের সম্মান করা ঈমানের মূলনীতির অংশ। ইবন কাসীর আয়াত থেকে একটা সতর্কবাণী বের করেন। আল্লাহ যখন জানিয়েই দিয়েছেন যে তিনি তাদের প্রতি সন্তুষ্ট, তখন যে তাদের বা তাদের কাউকে ঘৃণা করে বা গালি দেয়, তার জন্য দুর্ভোগ। বিশেষ করে আবু বকর (রাঃ)-এর ব্যাপারে, রসূল ﷺ-এর পরে যাঁকে তিনি তাদের মধ্যে শ্রেষ্ঠ বলেন। তাঁর ভাষায়, আহলুস সুন্নাহ তাদের প্রতি সন্তুষ্ট, যাদের প্রতি আল্লাহ সন্তুষ্ট।"
          },
          {
            "en": "No tafsir fetched here gives a cause of revelation for this verse, and the hadiths the commentators cite are general ones. Al-Baghawi cites this one, in Sahih al-Bukhari (3673), from Abu Sa'id al-Khudri: \"Do not revile my Companions, for if any of you spent gold the like of Uhud, it would not reach the mudd of one of them, nor half of it.\" Also in al-Bukhari (2652), from 'Abdullah: \"The best of people are my generation, then those who follow them, then those who follow them; then there will come peoples whose testimony runs ahead of their oath, and their oath ahead of their testimony.\"",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর নাযিলের কোনো কারণ উল্লেখ করেনি। তাফসীরকারেরা যে হাদীসগুলো আনেন, সেগুলো সাধারণ, এ আয়াতের সাথে যুক্ত নয়। বাগাভী এটি আনেন, যা সহীহ বুখারীতে আছে (৩৬৭৩), আবু সাঈদ খুদরী (রাঃ) থেকে: \"আমার সাহাবীদের গালি দিয়ো না। তোমাদের কেউ যদি উহুদ পাহাড় পরিমাণ সোনাও খরচ করে, তবু তা তাদের একজনের এক মুদ, এমনকি তার অর্ধেকের সমানও হবে না।\" বুখারীতে আরও আছে (২৬৫২), আবদুল্লাহ (রাঃ) থেকে: \"সর্বোত্তম মানুষ আমার যুগের মানুষ, তারপর যারা তাদের পরে আসবে, তারপর যারা তাদের পরে আসবে। এরপর এমন সব লোক আসবে, যাদের সাক্ষ্য তাদের কসমের আগে চলে যাবে, আর কসম চলে যাবে সাক্ষ্যের আগে।\""
          },
          {
            "en": "Precedence also carried practical weight. Al-Qurtubi relays from Ibn Khuwayzmandad that the verse implies preferring those first to every merit of the religion, and records that Abu Bakr and 'Umar differed over whether precedence should raise a stipend. Abu Bakr preferred no one for it: they had worked for Allah, and their reward was with Him. 'Umar asked whether he would treat a person with precedence like one without, and preferred them in his caliphate; near his death he said that if he lived another day he would raise the lowest to the highest.",
            "bn": "অগ্রগামিতার একটা ব্যবহারিক ওজনও ছিল। কুরতুবী ইবন খুওয়াইযমিনদাদ থেকে উদ্ধৃত করেন যে আয়াতটি দ্বীনের প্রতিটি মর্যাদায় যারা আগে এসেছেন, তাদের অগ্রাধিকারের ইঙ্গিত দেয়। তিনি আবু বকর ও উমর (রাঃ)-এর একটি মতপার্থক্যও উল্লেখ করেন: আগে আসার কারণে কারও ভাতা বাড়বে কি না। আবু বকর এ কারণে কাউকে বেশি দিতেন না। তাঁর কথা ছিল, তারা কাজ করেছেন আল্লাহর জন্য, প্রতিদানও তাঁরই কাছে। উমর প্রশ্ন করতেন, যিনি আগে এসেছেন তাঁকে কি পরে আসা লোকের সমান ধরবেন? নিজের খিলাফতে তিনি অগ্রগামীদের বেশি দিতেন। মৃত্যুর আগে তিনি বলেন, আর একটা দিন বাঁচলে আমি সবচেয়ে নিচের জনকে সবচেয়ে উপরের জনের সমান করে দেব।"
          }
        ]
      },
      {
        "h": {
          "en": "Brothers Who Had Not Yet Come",
          "bn": "যে ভাইয়েরা তখনো আসেনি"
        },
        "p": [
          {
            "en": "Al-Qurtubi closes his long discussion on a narration that widens the circle, though it too is not attached to this verse. In Sahih Muslim (249), from Abu Hurayrah, the Messenger ﷺ came to the graveyard and said: \"Peace be upon you, abode of a believing people; and we, if Allah wills, will be joining you. I wished that we had seen our brothers.\" They said: Are we not your brothers, O Messenger of Allah? He said: \"You are my Companions; our brothers are those who have not yet come.\" The narration continues beyond these lines.",
            "bn": "কুরতুবী তাঁর দীর্ঘ আলোচনা শেষ করেন একটি বর্ণনা দিয়ে, যা বৃত্তটাকে আরও বড় করে দেয়, যদিও এটিও এই আয়াতের সাথে যুক্ত নয়। সহীহ মুসলিমে (২৪৯) আবু হুরায়রা (রাঃ) থেকে আছে: রসূল ﷺ কবরস্থানে এসে বললেন, \"তোমাদের উপর সালাম, হে মুমিনদের আবাস। ইনশাআল্লাহ আমরাও তোমাদের সাথে মিলিত হব। আমার মন চায়, আমরা যদি আমাদের ভাইদের দেখতে পেতাম!\" সাহাবীরা বললেন, হে আল্লাহর রসূল, আমরা কি আপনার ভাই নই? তিনি বললেন, \"তোমরা আমার সাহাবী। আমাদের ভাই তারা, যারা এখনো আসেনি।\" বর্ণনাটি এর পরেও চলেছে।"
          },
          {
            "en": "So the verse leaves a place for later readers, with its condition attached. Ubayy pointed to 59:10, where those who came after pray for the brothers who preceded them in faith, and 'Ata', in al-Baghawi, counted remembering the first believers with prayers for mercy as part of following them. That is where following starts: a prayer for those who went first, a steady effort to take their faith and good deeds, and no appetite for their slips. The pleasure the verse promises runs in both directions, and the side that belongs to us can begin in this life.",
            "bn": "তাহলে আয়াতটি পরের পাঠকদের জন্যও জায়গা রেখে দেয়, শর্তসহ। উবাই দেখিয়েছিলেন ৫৯:১০ আয়াত, যেখানে পরে আসা লোকেরা ঈমানে অগ্রবর্তী ভাইদের জন্য দোয়া করে। আর বাগাভীর বর্ণনায় আতা প্রথম মুমিনদের রহমতের দোয়াসহ স্মরণ করাকে অনুসরণেরই অংশ ধরেছেন। অনুসরণ শুরু হয় এখান থেকেই। যারা আগে গেছেন তাদের জন্য দোয়া, তাদের ঈমান আর নেক আমল নেওয়ার নিরন্তর চেষ্টা, আর তাদের পদস্খলন খুঁজে বেড়ানোর কোনো আগ্রহ না রাখা। আয়াতের প্রতিশ্রুত সন্তুষ্টি দুই দিকেই চলে। যে দিকটা আমাদের হাতে, তা এই দুনিয়াতেই শুরু হতে পারে।"
          }
        ]
      }
    ]
  },
  "9:103": {
    "sections": [
      {
        "h": {
          "en": "Their Wealth Brought Forward",
          "bn": "সম্পদ নিয়ে হাজির যারা"
        },
        "p": [
          {
            "en": "Khudh min amwalihim sadaqatan: take from their wealth a charity. The verse follows directly on 9:102, about others who acknowledged their sins, and at-Tabari reads the pronoun in their wealth as those very people: take, O Muhammad, from the wealth of these who acknowledged their sins and repented of them. He then gathers reports, from Ibn Abbas, Zayd ibn Aslam, Sa'id ibn Jubayr and ad-Dahhak, that name Abu Lubabah and the men who had tied themselves to the pillars and were then released.",
            "bn": "খুয মিন আমওয়ালিহিম সাদাকাতান: তাদের সম্পদ থেকে সদকা গ্রহণ করুন। আয়াতটি এসেছে ঠিক ৯:১০২-এর পরে, যেখানে বলা হয়েছে আরেক দল মানুষের কথা, যারা নিজেদের গুনাহ স্বীকার করেছে। তাবারীর মতে 'তাদের সম্পদ' বলতে ঠিক ওই লোকদেরই বোঝানো হয়েছে: হে মুহাম্মাদ, যারা গুনাহ স্বীকার করে তওবা করেছে, তাদের সম্পদ থেকে নিন। এরপর তিনি ইবন আব্বাস (রাঃ), যায়দ ইবন আসলাম, সাঈদ ইবন জুবায়র ও দাহহাক থেকে কয়েকটি বর্ণনা আনেন। সেগুলোতে নাম এসেছে আবু লুবাবা (রাঃ)-এর, আর সেই লোকদের, যারা নিজেদের খুঁটির সঙ্গে বেঁধে রেখেছিলেন, পরে যাঁদের বাঁধন খুলে দেওয়া হয়।"
          },
          {
            "en": "In those reports the men came with their wealth and said: Messenger of Allah, here is our wealth; give it in charity on our behalf and ask forgiveness for us. He answered, in one report from Ibn Abbas, that he had not been commanded to take anything of their wealth. Then the verse came down. In another report through Ibn Abbas he then took a part of their wealth and gave it away for them; al-Qurtubi and Ma'arif al-Qur'an put that part at a third.",
            "bn": "বর্ণনাগুলোতে আছে, তাঁরা সম্পদ নিয়ে এসে বললেন: হে আল্লাহর রাসূল, এই আমাদের সম্পদ। আমাদের পক্ষ থেকে এগুলো সদকা করে দিন, আর আমাদের জন্য ইস্তিগফার করুন। ইবন আব্বাস (রাঃ)-এর একটি বর্ণনায় তিনি জবাব দিলেন, তোমাদের সম্পদ থেকে কিছু নেওয়ার আদেশ আমাকে দেওয়া হয়নি। তারপর আয়াতটি নাযিল হলো। ইবন আব্বাস (রাঃ)-এর সূত্রে আরেক বর্ণনায় আছে, এরপর তিনি তাঁদের সম্পদের একটি অংশ নিয়ে তাঁদের পক্ষ থেকে সদকা করে দিলেন। কুরতুবী ও মাআরিফুল কুরআন সেই অংশের পরিমাণ বলেছেন এক-তৃতীয়াংশ।"
          },
          {
            "en": "Qatada, in at-Tabari, names four: Jadd ibn Qays, Abu Lubabah, Haram and Aws, men who had promised to spend, to strive and to give. Ibn Zayd identifies them differently, as hypocrites among those who stayed behind from Tabuk, who confessed their doubt and offered a new repentance and a charity from their wealth. At-Tabari cites these reports without grading their chains, and the repentance itself belongs to 9:102. What this verse adds is the answer to their offer.",
            "bn": "তাবারীর গ্রন্থে কাতাদা চারজনের নাম বলেন: জাদ্দ ইবন কায়স, আবু লুবাবা, হারাম ও আওস। তাঁরা নিজেরাই কথা দিয়েছিলেন যে খরচ করবেন, জিহাদ করবেন, সদকা দেবেন। ইবন যায়দ তাঁদের চিনিয়েছেন অন্যভাবে। তাঁর মতে এরা তাবুক অভিযান থেকে পিছিয়ে থাকা মুনাফিকদের একদল, যারা নিজেদের সন্দেহের কথা স্বীকার করে নতুন তওবা আর সম্পদ থেকে সদকা নিয়ে এসেছিল। তাবারী এ বর্ণনাগুলো আনেন, তবে সনদের মান যাচাই করেন না। আর তওবার কাহিনিটা ৯:১০২-এর বিষয়। এ আয়াত যোগ করে তাঁদের প্রস্তাবের জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "One Offering or Every Zakah",
          "bn": "একটি দান, নাকি সব যাকাত"
        },
        "p": [
          {
            "en": "Which charity is meant? The commentators differ, and al-Qurtubi sets out both answers. On the first view it is the obligatory charity, which he reports from Ibn Abbas through Juwaybir and from Ikrimah. On the other it is particular to those about whom it came down: the Prophet ﷺ took a third of their wealth, which is nothing of the obligatory zakah. Hence, he adds, Malik held that when a man gives his whole wealth in charity, giving out a third suffices him.",
            "bn": "এখানে কোন সদকার কথা বলা হচ্ছে? তাফসীরকারেরা একমত নন, আর কুরতুবী দুটি জবাবই সাজিয়ে দেন। প্রথম মতে এটা ফরয সদকা। এ মত তিনি জুওয়াইবিরের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন, আর ইকরিমা থেকেও। অন্য মতে এটা শুধু তাঁদের জন্য, যাঁদের ব্যাপারে আয়াতটি নাযিল হয়েছে। নবী ﷺ তাঁদের সম্পদের এক-তৃতীয়াংশ নিয়েছিলেন, আর ফরয যাকাতের সঙ্গে এর কোনো সম্পর্ক নেই। এ কারণেই, তিনি যোগ করেন, ইমাম মালিক বলেছেন: কেউ তার সমস্ত সম্পদ সদকা করে দিলে এক-তৃতীয়াংশ বের করাই তার জন্য যথেষ্ট।"
          },
          {
            "en": "Al-Baghawi carries the same split in two named voices: Ibn Kaysan said this is not about the obligatory charity, and Ikrimah said it is the obligatory charity. As-Sa'di states plainly that it is the obligatory zakah, and draws from the verse that zakah is due on wealth that grows. At-Tabari and the Muyassar read the command as addressed to the repentant men of 9:102. Ibn Kathir takes it as general, while noting that some returned the pronoun to those who confessed.",
            "bn": "বাগাভীর কাছেও একই বিভাজন, দুজনের নাম ধরে। ইবন কায়সান বলেছেন, এটা ফরয সদকার ব্যাপারে নয়। ইকরিমা বলেছেন, এটা ফরয সদকাই। সা'দী সোজাসুজি বলেন, এ হলো ফরয যাকাত। আয়াত থেকে তিনি এটাও বের করেন যে যাকাত ওয়াজিব হয় সেই সম্পদে, যা বাড়ে। তাবারী ও মুয়াসসার আদেশটিকে পড়েন ৯:১০২-এর তওবাকারীদের উদ্দেশে বলা কথা হিসেবে। ইবন কাসীর একে ব্যাপক ধরেন। সঙ্গে উল্লেখ করেন, কেউ কেউ 'তাদের' সর্বনামটিকে স্বীকারকারীদের দিকেই ফিরিয়েছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Qurtubi and al-Jassas, holds that whatever the background, the words are general and the ruling stands until the Last Day. The disagreement is kept here as it stands, with no side taken. Whichever charity it was, a single offering or every zakah, the verse names what it does to whoever gives it, and that is where this article stays.",
            "bn": "মাআরিফুল কুরআন কুরতুবী ও জাসসাসের বরাতে বলে, প্রেক্ষাপট যা-ই হোক, শব্দগুলো ব্যাপক, আর বিধানটি কিয়ামত পর্যন্ত বহাল। মতভেদটা এখানে যেমন আছে তেমনই রাখা হলো, কোনো পক্ষ নেওয়া হলো না। সদকাটা একবারের দান হোক কিংবা প্রতিটি যাকাত, যে দেয় তার ভেতরে এটা কী করে, আয়াতটি সে কথা বলে দিয়েছে। এ লেখা সেখানেই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Washed, Then Made to Grow",
          "bn": "আগে ধোয়া, পরে বাড়ানো"
        },
        "p": [
          {
            "en": "Tutahhiruhum wa tuzakkihim biha: by which you purify them and cause them increase. At-Tabari gives the two verbs two different subjects. Tutahhiruhum describes the charity, he says, because the reciters agree on its indicative ending, and that marks it as part of the charity's description: a charity that purifies them. Wa tuzakkihim biha he takes as a fresh statement, meaning and you, by means of it, make them grow. The charity washes; the Messenger ﷺ, by taking it, raises.",
            "bn": "তুতাহহিরুহুম ওয়া তুযাক্কীহিম বিহা: যা দিয়ে আপনি তাদের পবিত্র করবেন আর বৃদ্ধি দেবেন। তাবারী দুটি ক্রিয়ার দুই রকম কর্তা ধরেন। তাঁর মতে প্রথম ক্রিয়া তুতাহহিরুহুম সদকারই বিশেষণ, অর্থাৎ এমন সদকা, যা তাদের পবিত্র করে। কারণ হিসেবে তিনি বলেন, কারীরা সবাই এ ক্রিয়ার শেষ অক্ষরে পেশ পড়েন, আর সেটাই ইঙ্গিত দেয় যে এটা সদকার বর্ণনার অংশ। দ্বিতীয় অংশ ওয়া তুযাক্কীহিম বিহা তাঁর মতে নতুন বাক্য, মানে: আর আপনি এর মাধ্যমে তাদের বাড়িয়ে তোলেন। ধোয়ার কাজ করে সদকা, আর তা গ্রহণ করে উপরে তোলেন রাসূল ﷺ।"
          },
          {
            "en": "What is washed out? At-Tabari says the filth of their sins, and as-Sa'di widens it to sins and base traits of character. For tuzakkihim at-Tabari gives growth, and a raising from the lowly ranks of the hypocrites to the ranks of the sincere; the Muyassar and al-Baghawi have that raising too, and al-Baghawi adds another view, that it makes their wealth grow. As-Sa'di gathers growth in good character, in righteous deeds, in reward in this world and the next, and in the wealth itself.",
            "bn": "কী ধুয়ে যায়? তাবারী বলেন, তাদের গুনাহের ময়লা। সা'দী পরিসরটা বাড়িয়ে দেন: গুনাহ আর নিচু স্বভাব, দুটোই। তুযাক্কীহিম শব্দের অর্থে তাবারী বলেন বৃদ্ধি, আর মুনাফিকদের হীন স্তর থেকে তুলে মুখলিসদের স্তরে পৌঁছে দেওয়া। মুয়াসসার আর বাগাভীতেও এই উত্তোলনের কথা আছে। বাগাভী আরেকটি মতও আনেন: এটা তাদের সম্পদ বাড়িয়ে দেয়। সা'দী সব একসঙ্গে জড়ো করেন। উত্তম চরিত্রে বৃদ্ধি, নেক আমলে বৃদ্ধি, দুনিয়া ও আখিরাতের সওয়াবে বৃদ্ধি, আর খোদ সম্পদেও বৃদ্ধি।"
          },
          {
            "en": "Ma'arif al-Qur'an raises the obvious question. If their repentance had already been accepted, their sins were forgiven, so what was left to purify? Its answer is that the sin was forgiven, but it may have left traces behind that could lead back into sin, and the charity removes those and completes the purification. As-Sa'di puts it more broadly: a servant cannot be purified and made to grow until he pays the zakah of his wealth.",
            "bn": "মাআরিফুল কুরআন স্বাভাবিক প্রশ্নটা তোলে। তাঁদের তওবা তো আগেই কবুল হয়েছে, গুনাহ মাফ হয়ে গেছে। তাহলে আর পবিত্র করার কী বাকি ছিল? জবাবে বলা হয়েছে, গুনাহ ঠিকই মাফ হয়েছে। কিন্তু হয়তো তার কিছু ছাপ রয়ে গেছে, যা আবার গুনাহের দিকে টেনে নিতে পারে। সদকা সেই ছাপ মুছে দেয়, পবিত্রতাকে পূর্ণ করে। সা'দী কথাটা আরও ব্যাপকভাবে বলেন: সম্পদের যাকাত না দেওয়া পর্যন্ত বান্দা পবিত্র হতে পারে না, বেড়েও উঠতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Drawn From Sidq",
          "bn": "সিদক থেকে আসা শব্দ"
        },
        "p": [
          {
            "en": "Al-Qurtubi derives the word sadaqah from sidq, truthfulness. The charity, he says, is evidence that a person's faith is sound and that his inside agrees with his outside, and that he is not among the hypocrites who find fault with the believers who give freely, the people described in 9:79. Here, in a passage about staying behind, what the men brought in their hands is allowed to speak for them.",
            "bn": "কুরতুবী সাদাকা শব্দটিকে সিদক থেকে নেওয়া বলে উল্লেখ করেন, যার অর্থ সত্যবাদিতা। তাঁর ভাষায়, সদকা প্রমাণ দেয় যে মানুষটির ঈমান খাঁটি, তার ভেতর আর বাইরে একই রকম। আরও প্রমাণ দেয় যে সে সেই মুনাফিকদের দলে নয়, যারা খুশিমনে দানকারী মুমিনদের খোঁটা দেয়। ৯:৭৯ আয়াতে এদেরই বর্ণনা এসেছে। পিছিয়ে থাকার আলোচনার মাঝখানে এখানে লোকগুলো হাতে করে যা এনেছেন, সেটাই তাঁদের হয়ে কথা বলছে।"
          },
          {
            "en": "Ma'arif al-Qur'an finds a hint in the verse's order: take from their wealth is followed at once by a charity that purifies them. Zakah and sadaqah, it says, are therefore not like a tax that a government collects to run its affairs. Their first purpose is to cleanse the owner of wealth, from sin and from the moral sickness that greed breeds. Support for the weak follows from that, and the verse here names only the first benefit.",
            "bn": "মাআরিফুল কুরআন আয়াতের বিন্যাসে একটা ইঙ্গিত খুঁজে পায়। 'তাদের সম্পদ থেকে নিন' কথাটির পরপরই আসে 'এমন সদকা, যা তাদের পবিত্র করে'। মাআরিফের মতে তাই যাকাত ও সদকা সেই করের মতো নয়, যা সরকার নিজের কাজ চালাতে আদায় করে। এর প্রথম উদ্দেশ্য সম্পদের মালিককে পরিষ্কার করা, গুনাহ থেকে এবং লোভ থেকে জন্মানো চরিত্রের রোগ থেকে। দুর্বলদের সহায়তা আসে এরই ফল হিসেবে। আর এখানে আয়াতটি শুধু প্রথম উপকারের কথাই বলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pray Over the One Giving",
          "bn": "দাতার জন্য দোয়ার আদেশ"
        },
        "p": [
          {
            "en": "Wa salli 'alayhim: and pray over them. At-Tabari explains it as: pray for them that their sins be forgiven, and ask forgiveness for them. Al-Baghawi notes that in the language salah means du'a, and gives another view, that it is the collector's word to the person paying: may Allah reward you for what you have given, and bless you in what you have kept. As-Sa'di reads it as du'a for the believers in general, and especially when they bring their zakah.",
            "bn": "ওয়া সাল্লি আলাইহিম: আর তাদের জন্য দোয়া করুন। তাবারীর ব্যাখ্যা: তাদের গুনাহ মাফের জন্য দোয়া করুন, তাদের জন্য ইস্তিগফার করুন। বাগাভী মনে করিয়ে দেন, ভাষার দিক থেকে সালাত মানে দোয়া। তিনি আরেকটি মতও আনেন: এটা হলো যাকাত আদায়কারীর মুখের কথা, দাতাকে উদ্দেশ করে, 'তুমি যা দিলে আল্লাহ তার প্রতিদান দিন, আর যা রেখে দিলে তাতে বরকত দিন।' সা'দীর মতে এটা সাধারণভাবে সব মুমিনের জন্য দোয়া, বিশেষ করে যখন তারা যাকাত নিয়ে আসে।"
          },
          {
            "en": "The Prophet ﷺ did exactly this. Al-Bukhari records in his Sahih, hadith 1497, from 'Abdullah ibn Abi Awfa: Whenever a person came to the Prophet ﷺ with his alms, the Prophet ﷺ would say, O Allah! Send your blessings upon so and so. My father went to the Prophet ﷺ with his alms and the Prophet ﷺ said, O Allah! Send your blessings upon the offspring of Abu Aufa. Ibn Kathir and al-Qurtubi both cite this narration on the verse from Sahih Muslim.",
            "bn": "নবী ﷺ ঠিক এটাই করতেন। ইমাম বুখারী তাঁর সহীহ গ্রন্থে (হাদীস ১৪৯৭) আবদুল্লাহ ইবন আবী আওফা (রাঃ) থেকে বর্ণনা করেছেন: কেউ যখন নিজের সদকা নিয়ে নবী ﷺ-এর কাছে আসত, তিনি বলতেন, 'হে আল্লাহ, অমুকের উপর রহমত বর্ষণ করুন।' আমার পিতা তাঁর সদকা নিয়ে নবী ﷺ-এর কাছে গেলেন। তখন নবী ﷺ বললেন, 'হে আল্লাহ, আবু আওফার বংশধরদের উপর রহমত বর্ষণ করুন।' ইবন কাসীর ও কুরতুবী দুজনেই এ আয়াতের আলোচনায় বর্ণনাটি সহীহ মুসলিম থেকে আনেন।"
          },
          {
            "en": "Is the prayer a duty on whoever receives? Al-Baghawi records four positions: that it is obligatory; that it is recommended; that it is obligatory with the obligatory charity and recommended with the voluntary; and that it is obligatory on the ruler, while it is recommended for a poor recipient to pray for the giver. Al-Qurtubi reports a view that the practice was abrogated by 9:84, leaving salah for no one but the Prophet ﷺ, and judges the first view more correct, since the address is not confined to him.",
            "bn": "যে গ্রহণ করে, দোয়া করা কি তার উপর ফরয? বাগাভী চারটি মত উল্লেখ করেন। এক, এটা ওয়াজিব। দুই, এটা মুস্তাহাব। তিন, ফরয সদকার বেলায় ওয়াজিব, নফল সদকার বেলায় মুস্তাহাব। চার, শাসকের উপর ওয়াজিব, আর দরিদ্র গ্রহীতার জন্য দাতার পক্ষে দোয়া করা মুস্তাহাব। কুরতুবী একটি মতের কথা জানান, যাতে বলা হয়েছে এ আমল ৯:৮৪ আয়াত দিয়ে রহিত হয়ে গেছে, ফলে নবী ﷺ ছাড়া আর কারও উপর সালাত পড়া চলে না। কুরতুবী অবশ্য প্রথম মতটিকেই বেশি সঠিক বলেন, কারণ এ সম্বোধন শুধু নবী ﷺ-এর মধ্যে সীমাবদ্ধ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Sakan Gives the Heart",
          "bn": "সাকান অন্তরকে যা দেয়"
        },
        "p": [
          {
            "en": "Inna salataka sakanun lahum: your prayer is a calm for them. At-Tabari records two glosses, a mercy for them from Ibn Abbas and a dignity, waqar, from Qatada. His own explanation is a reassurance to them that Allah has pardoned them and accepted their repentance. Al-Baghawi adds from Abu 'Ubaydah a firming of their hearts. Al-Qurtubi defines sakan as whatever souls settle by and hearts are reassured by, and says the prayer settled their hearts and made them glad.",
            "bn": "ইন্না সালাতাকা সাকানুল লাহুম: আপনার দোয়া তাদের জন্য প্রশান্তি। তাবারী দুটি ব্যাখ্যা উল্লেখ করেন। ইবন আব্বাস (রাঃ) বলেছেন, তাদের জন্য রহমত। কাতাদা বলেছেন, তাদের জন্য মর্যাদা ও স্থিরতা, আরবিতে ওয়াকার। তাবারীর নিজের ব্যাখ্যা: এ দোয়া তাদের মনে নিশ্চয়তা আনে যে আল্লাহ তাদের মাফ করেছেন, তওবা কবুল করেছেন। বাগাভী আবু উবায়দা থেকে যোগ করেন: তাদের অন্তরকে দৃঢ় করা। কুরতুবীর সংজ্ঞায় সাকান হলো সেই জিনিস, যাতে প্রাণ থিতু হয়, অন্তর নিশ্চিন্ত হয়। তাঁর ভাষায়, এ দোয়ায় তাদের অন্তর শান্ত হতো, তারা খুশি হতো।"
          },
          {
            "en": "The reciters differ on one word. At-Tabari reports that the readers of Madinah read salawatika, your prayers, in the plural, and those of Iraq and some of Makkah read salataka, in the singular, as do Hafs, Hamza and al-Kisa'i, according to al-Qurtubi. At-Tabari prefers the singular, since the verse reports that the prayer was a calm for them, not how many prayers there were. Then the close: Hearing, says at-Tabari, of your prayer; Knowing, says Ibn Kathir, of who deserves it from you.",
            "bn": "একটি শব্দের পাঠে কারীদের মধ্যে ভিন্নতা আছে। তাবারী জানান, মদীনার কারীরা পড়েছেন সালাওয়াতিকা, বহুবচনে, অর্থাৎ আপনার দোয়াসমূহ। আর ইরাক ও মক্কার কিছু কারী পড়েছেন সালাতাকা, একবচনে। কুরতুবীর বর্ণনায় হাফস, হামযা ও কিসাঈর পাঠও একবচন। তাবারী একবচনকেই অগ্রাধিকার দেন, কারণ আয়াতটি জানাচ্ছে যে দোয়াটা তাদের জন্য প্রশান্তি, দোয়া কতবার হলো সেটা নয়। তারপর আয়াতের শেষ অংশ। তাবারী বলেন, আল্লাহ সামী', আপনার দোয়া তিনি শোনেন। ইবন কাসীর বলেন, তিনি আলীম, আপনার দোয়া পাওয়ার যোগ্য কে, তা তিনি জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Read as Meant for Him Alone",
          "bn": "শুধু তাঁর জন্য বলে পড়া"
        },
        "p": [
          {
            "en": "After the Prophet's death ﷺ, the command take became an argument. Ibn Kathir reports that some Arab tribes who withheld zakah believed it was not to be paid to the ruler, that this had been particular to the Messenger ﷺ, and cited this verse for it. Al-Qurtubi gives their reasoning in their own terms: he used to give us in return purification, growth and his prayer over us, and we have lost those from anyone else. Abu Bakr and the rest of the Companions, Ibn Kathir says, rejected this reading and fought them until they paid zakah to the caliph.",
            "bn": "'নিন' আদেশটি নবী ﷺ-কে সম্বোধন করে বলা। তাঁর ইন্তেকালের পর এ শব্দটাই হয়ে উঠল এক যুক্তি। ইবন কাসীর জানান, আরবের কিছু গোত্র যাকাত দেওয়া বন্ধ করে দিয়েছিল। তাদের ধারণা ছিল, শাসকের হাতে যাকাত দিতে হয় না, এটা কেবল রাসূল ﷺ-এর জন্য নির্দিষ্ট ছিল। নিজেদের পক্ষে তারা এ আয়াতই পেশ করত। কুরতুবী তাদের যুক্তি তাদের ভাষাতেই তুলে ধরেন: তিনি এর বিনিময়ে আমাদের দিতেন পবিত্রতা, বৃদ্ধি আর আমাদের জন্য দোয়া। আর কারও কাছ থেকে তো সেসব আমরা পাই না। ইবন কাসীর বলেন, আবু বকর (রাঃ) ও বাকি সাহাবীরা এ ব্যাখ্যা প্রত্যাখ্যান করলেন, আর তাদের বিরুদ্ধে লড়লেন, যতক্ষণ না তারা খলীফার কাছে যাকাত দিল।"
          },
          {
            "en": "Ibn Kathir quotes Abu Bakr: by Allah, if they withheld from me a hobbling cord, or in another narration a young goat, that they used to pay to the Messenger ﷺ, I would fight them over it. Al-Qurtubi then quotes Ibn al-'Arabi: some commands are for the whole community, some are the Prophet's alone, such as the night prayer in 17:79, and some are addressed to him in wording while the community shares them in meaning, such as the prayer at the decline of the sun in 17:78. This verse, he says, is of the third kind.",
            "bn": "ইবন কাসীর আবু বকর (রাঃ)-এর কথা উদ্ধৃত করেন: আল্লাহর কসম, রাসূল ﷺ-কে তারা যা দিত, তার মধ্য থেকে উট বাঁধার একটা রশি, আরেক বর্ণনায় একটা ছাগলছানা, যদি আমাকে না দেয়, তার জন্যও আমি তাদের সঙ্গে লড়ব। এরপর কুরতুবী ইবনুল আরাবীর কথা আনেন। কিছু আদেশ গোটা উম্মাহর জন্য। কিছু কেবল নবী ﷺ-এর, যেমন ১৭:৭৯ আয়াতে তাহাজ্জুদ। আর কিছু আদেশ শব্দে তাঁকে বলা, কিন্তু অর্থে গোটা উম্মাহ তাতে শরিক, যেমন ১৭:৭৮ আয়াতে সূর্য হেলে পড়লে নামায কায়েমের আদেশ। তাঁর মতে এ আয়াত তৃতীয় ধরনের।"
          },
          {
            "en": "This is history, reported about one dispute early in the caliphate of Abu Bakr, and it is kept here as history. Like the reports of hypocrites in the first section, it describes what those books describe and licenses nothing against any living person or community. Nor does it settle any present question about rulers or the collection of zakah today; that belongs to qualified scholars.",
            "bn": "এ হলো ইতিহাস, আবু বকর (রাঃ)-এর খিলাফতের শুরুর দিকের একটি বিরোধের বর্ণনা, আর এখানে একে ইতিহাস হিসেবেই রাখা হলো। প্রথম অংশে মুনাফিকদের যে বর্ণনা এসেছে, সেটার মতোই এটাও কেবল তা-ই বর্ণনা করে, যা ওই গ্রন্থগুলো বর্ণনা করে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এর কোনোটিই কোনো অনুমতি দেয় না। শাসক বা আজকের দিনে যাকাত আদায় নিয়ে বর্তমানের কোনো প্রশ্নেরও মীমাংসা এটা করে না। সেটা যোগ্য আলেমদের কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Giving and Receiving With Du'a",
          "bn": "দোয়াসহ দেওয়া, দোয়াসহ নেওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di draws practical lessons from the closing commands. The prayer over whoever paid should be said aloud, so that the giver hears it and is put at rest by it. More broadly, he says, a believer should be given joy with gentle words, with du'a and with whatever settles his heart, and anyone who has spent or done a good deed should be encouraged with du'a and with praise. A reader can carry that well past the collector of zakah, to anyone at all who receives.",
            "bn": "শেষ আদেশগুলো থেকে সা'দী কিছু ব্যবহারিক শিক্ষা বের করেন। যে যাকাত দিল, তার জন্য দোয়া করতে হবে জোরে, যাতে দাতা নিজে শুনতে পায় আর তাতে তার মন শান্ত হয়। আরও বড় পরিসরে তিনি বলেন, নরম কথা, দোয়া আর যা কিছুতে অন্তর থিতু হয়, তা দিয়ে মুমিনের মনে আনন্দ পৌঁছে দেওয়া উচিত। আর কেউ কিছু খরচ করলে বা কোনো নেক কাজ করলে দোয়া ও প্রশংসা দিয়ে তাকে উৎসাহ দেওয়া উচিত। পাঠক কথাটা যাকাত আদায়কারীর গণ্ডি ছাড়িয়ে যে কোনো গ্রহীতার বেলায় নিয়ে যেতে পারেন।"
          },
          {
            "en": "For the giver, the verse moves the attention from the purse to the heart. If what leaves the hand is a washing and a growth, then the question before giving is not only how much will remain, but what in me needs washing. The formula al-Baghawi reports for the collector holds both halves together: may Allah reward you for what you have given and bless you in what you have kept. Whoever gives can hope for both. Whoever receives can say both aloud.",
            "bn": "দাতার জন্য আয়াতটি মনোযোগ সরিয়ে আনে থলে থেকে অন্তরে। হাত থেকে যা বেরিয়ে যায়, তা যদি ধোয়া আর বৃদ্ধি হয়, তবে দেওয়ার আগে প্রশ্ন শুধু এটা নয় যে কতটুকু বাকি থাকবে। প্রশ্ন এটাও যে আমার ভেতরের কোন জিনিসটা ধোয়া দরকার। আদায়কারীর মুখে বাগাভী যে বাক্যটি উল্লেখ করেন, তাতে দুটো দিকই একসঙ্গে আছে: যা দিলে আল্লাহ তার প্রতিদান দিন, আর যা রেখে দিলে তাতে বরকত দিন। যে দেয়, সে দুটোরই আশা রাখতে পারে। আর যে নেয়, সে দুটো কথাই মুখ ফুটে বলতে পারে।"
          },
          {
            "en": "A supplication can be drawn from the verse's own words, claiming no more than that; it is not a Sunnah du'a. O Allah, make what I give a purification for me and a growth, accept it from me, and let the prayers of those I give to be a calm for my heart. As-Sa'di reads Knowing as His knowledge of His servants' intentions, and He knows the intention with which the charity left the hand.",
            "bn": "আয়াতের নিজের শব্দ থেকে একটা দোয়া সাজানো যায়, তবে এর বেশি কিছু দাবি না করে। এটা সুন্নাহর কোনো দোয়া নয়। হে আল্লাহ, আমি যা দিই, তা আমার জন্য পবিত্রতা আর বৃদ্ধি বানিয়ে দিন, আমার কাছ থেকে কবুল করুন, আর যাদের দিই তাদের দোয়াকে আমার অন্তরের প্রশান্তি বানিয়ে দিন। সা'দী আলীম নামের ব্যাখ্যায় বলেন, আল্লাহ বান্দাদের নিয়ত জানেন। সদকাটা কোন নিয়তে হাত থেকে বেরিয়েছে, তিনি তা জানেন।"
          }
        ]
      }
    ]
  },
  "9:105": {
    "sections": [
      {
        "h": {
          "en": "Spoken After the Untying",
          "bn": "বাঁধন খোলার পরের কথা"
        },
        "p": [
          {
            "en": "Wa quli i'malu: and say, work. The command comes fourth in a short run of verses about people who stayed behind from the Tabuk campaign. In 9:102 others acknowledge their sins, having mixed a righteous deed with a bad one. Ibn Kathir, in his abridged English text on that verse, reports from Ibn 'Abbas that this means Abu Lubabah and some of his friends, five, seven or nine with him, who tied themselves to the pillars of the Masjid until the Messenger ﷺ, once the verse came down, untied them and pardoned them. He gives no grading for the report.",
            "bn": "ওয়া কুলি'মালু: আর বলো, আমল করো। তাবুক অভিযানে যারা পেছনে থেকে গিয়েছিল, তাদের নিয়ে ছোট এক ধারার আয়াত। এ আদেশ তার চতুর্থটি। ৯:১০২ আয়াতে আরেক দল নিজেদের গুনাহ স্বীকার করে। তারা একটি নেক আমলের সাথে একটি মন্দ আমল মিশিয়ে ফেলেছিল। ইবন কাসীর সেই আয়াতের সংক্ষিপ্ত ইংরেজি তাফসীরে ইবন আব্বাস থেকে বর্ণনা করেন, এরা আবু লুবাবা ও তাঁর কয়েকজন সঙ্গী, সংখ্যায় ৫, ৭ বা ৯ জন। তাঁরা নিজেদের মসজিদের খুঁটির সাথে বেঁধে রেখেছিলেন। আয়াত নাজিল হলে রসূল ﷺ তাঁদের বাঁধন খুলে দেন এবং ক্ষমা করেন। বর্ণনাটির কোনো মান তিনি উল্লেখ করেননি।"
          },
          {
            "en": "Ma'arif al-Qur'an, in notes grouped across 9:103 to 9:105, carries the account on. Once released, they offered their entire wealth in gratitude; the Prophet ﷺ said he had no authority to take it; then 9:103 came down, take from their wealth a charity, and he took a third of it. Ma'arif names no source and no grading for this, and the rulings it draws on zakah are left to that book. Then 9:104 reminds them that Allah accepts repentance and receives charities, and this verse follows. At-Tabari reads it as still speaking to that same group.",
            "bn": "মাআরিফুল কুরআন ৯:১০৩ থেকে ৯:১০৫ পর্যন্ত একসাথে আলোচনা করে, আর ঘটনার বাকিটা সেখানে আছে। মুক্তি পাওয়ার পর কৃতজ্ঞতায় তাঁরা নিজেদের সব সম্পদ পেশ করলেন। নবী ﷺ বললেন, তা নেওয়ার অধিকার তাঁর নেই। তখন ৯:১০৩ নাজিল হলো, তাদের সম্পদ থেকে সদাকাহ গ্রহণ করো। তিনি এক-তৃতীয়াংশ নিলেন। এর কোনো সূত্র বা মান মাআরিফ উল্লেখ করেনি। জাকাত নিয়ে সে গ্রন্থ যেসব বিধান টেনেছে, সেগুলো তার কাছেই থাকুক। এরপর ৯:১০৪ মনে করিয়ে দেয়, আল্লাহই তওবা কবুল করেন আর সদাকাহ গ্রহণ করেন। তারপর আসে এই আয়াত। তাবারীর পাঠে আয়াতটি তখনও ওই দলকেই সম্বোধন করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Answers to Whom",
          "bn": "কাকে বলা, চার রকম জবাব"
        },
        "p": [
          {
            "en": "Who is told to work? At-Tabari answers directly: Allah tells His Prophet ﷺ to say it to those who confessed their sins to him, from among those who stayed behind from jihad with him. The Muyassar keeps the address with those who stayed behind from jihad, without narrowing it to the ones who confessed. On both readings the verse speaks to people already inside the passage on repentance, and the next thing it gives them is work.",
            "bn": "আমল করতে বলা হচ্ছে কাকে? তাবারীর জবাব সরাসরি। আল্লাহ তাঁর নবী ﷺ-কে বলছেন, কথাটা তাদের বলো যারা তোমার কাছে নিজেদের গুনাহ স্বীকার করেছে, তোমার সাথে জিহাদে না গিয়ে যারা পেছনে থেকে গিয়েছিল তাদের মধ্য থেকে। মুয়াসসারও সম্বোধনটা রাখে জিহাদ থেকে পিছিয়ে থাকা লোকদের দিকে, তবে শুধু স্বীকারকারীদের মধ্যে সীমিত করে না। দুই পাঠেই আয়াতটি কথা বলছে তওবার আলোচনার ভেতরে থাকা মানুষদের সাথে। আর তাদের হাতে পরের যে জিনিসটা তুলে দিচ্ছে, তা হলো আমল।"
          },
          {
            "en": "As-Sa'di places the address elsewhere: say to these hypocrites, work whatever deeds you see fit and carry on with your falsehood, and do not reckon that it will stay hidden. Al-Qurtubi gives a third answer in two words, khitab li-l-jami': an address to everyone. These are real differences and the fetched texts do not settle them; at-Tabari, the Muyassar, as-Sa'di and al-Qurtubi each stand where they stand. As-Sa'di also offers a second possibility, taken up below, which widens the verse to any deed, good or evil.",
            "bn": "সা'দী সম্বোধনটা রাখেন অন্য জায়গায়। তাঁর ব্যাখ্যায় কথাটা এই মুনাফিকদের জন্য: যে আমল ভালো মনে করো করতে থাকো, নিজেদের বাতিলের ওপর অটল থাকো, তবে ভেবো না তা গোপন থাকবে। কুরতুবী দুই শব্দে তৃতীয় জবাব দেন, খিতাবুন লিল-জামী', অর্থাৎ সবার প্রতি সম্বোধন। মতভেদগুলো সত্যিকারের, আর এখানে আনা তাফসীরগুলো এর মীমাংসা করে না। তাবারী, মুয়াসসার, সা'দী ও কুরতুবী যে যার জায়গায় আছেন। সা'দী আরেকটি সম্ভাবনাও দেখান, যা নিচে আসছে। তাতে আয়াতটি ভালো-মন্দ যেকোনো আমলের দিকে প্রসারিত হয়।"
          },
          {
            "en": "One thing follows from as-Sa'di's reading and needs saying plainly. Where the verse speaks of hypocrites, it describes people of that time whom, as 9:101 says, the Prophet ﷺ did not know and Allah did. It licenses nothing against any living person or community, and gives no one leave to label a neighbour a hypocrite from what he appears to do. The seeing it promises belongs first to Allah, and on several of the readings below, what reaches the Messenger ﷺ and the believers reaches them because He informs them.",
            "bn": "সা'দীর পাঠ থেকে একটা কথা আসে, যা সোজাসুজি বলা দরকার। আয়াতটি যেখানে মুনাফিকদের কথা বলে, সেখানে সে যুগের এমন লোকদের বর্ণনা দেয়, যাদের ৯:১০১ আয়াতের ভাষায় নবী ﷺ চিনতেন না, আল্লাহ চিনতেন। এ আয়াত কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। কারও বাহ্যিক কাজ দেখে প্রতিবেশীকে মুনাফিক বলে দাগানোর অধিকারও কাউকে দেয় না। আয়াতে যে দেখার প্রতিশ্রুতি, তা প্রথমে আল্লাহর। আর নিচের কয়েকটি ব্যাখ্যায় রসূল ﷺ ও মু'মিনদের কাছে যা পৌঁছায়, তা পৌঁছায় তিনি জানিয়ে দেন বলেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Obey, or Carry On",
          "bn": "আনুগত্য, নাকি যা খুশি"
        },
        "p": [
          {
            "en": "The single imperative, i'malu, carries opposite tones in the commentaries. At-Tabari fills it in as: work for Allah with what pleases Him, by obeying Him and performing His obligations. The Muyassar uses nearly the same words and adds the avoidance of sins. Read this way, the verb is an instruction: do the work the confession has opened the way to. As-Sa'di reads it the other way, as a permission that warns: do what you will, carry on with your falsehood, and know it will not stay hidden.",
            "bn": "একটিমাত্র আদেশসূচক শব্দ, ই'মালু, অথচ তাফসীরে তার সুর দুই রকম। তাবারী এর ব্যাখ্যা দেন এভাবে: আল্লাহর জন্য সেই আমল করো যাতে তিনি সন্তুষ্ট, তাঁর আনুগত্য করে আর তাঁর ফরজগুলো আদায় করে। মুয়াসসার প্রায় একই কথা বলে, সাথে যোগ করে গুনাহ থেকে বেঁচে থাকা। এ পাঠে শব্দটি নির্দেশ। স্বীকারোক্তি যে পথ খুলে দিয়েছে, সে পথে আমল করো। সা'দী পড়েন উল্টো দিক থেকে। তাঁর কাছে এ এক সতর্ক করা অনুমতি: যা খুশি করো, বাতিলের ওপর চলতে থাকো, তবে জেনে রাখো তা লুকানো থাকবে না।"
          },
          {
            "en": "Between these sits Mujahid's one-line comment, hadha wa'id: this is a threat. At-Tabari gives it with its chain, through Sufyan from a man from Mujahid; al-Baghawi quotes it as a threat to them; Ibn Kathir expands it into a threat from Allah to those who go against His commands, that their deeds will be presented to Him, to the Messenger and to the believers. The Muyassar and as-Sa'di both close on a similar warning to whoever persists in his falsehood and transgression. Even the Muyassar, which reads the command as obedience, ends on that edge.",
            "bn": "এ দুইয়ের মাঝে আছে মুজাহিদের এক লাইনের মন্তব্য, হাযা ওয়া'ঈদ: এটি হুমকি। তাবারী এটি সনদসহ আনেন, সুফিয়ান থেকে, তিনি এক ব্যক্তি থেকে, তিনি মুজাহিদ থেকে। বাগাভী উদ্ধৃত করেন, এটি তাদের প্রতি হুমকি। ইবন কাসীর একে বিস্তৃত করেন: যারা আল্লাহর আদেশের বিরোধিতা করে, তাদের প্রতি তাঁর হুমকি যে, তাদের আমল পেশ করা হবে তাঁর সামনে, রসূলের সামনে আর মু'মিনদের সামনে। মুয়াসসার ও সা'দী দুজনই শেষ করেন একই রকম সতর্কবাণীতে, যে বাতিল ও সীমালঙ্ঘনে অটল থাকে তার জন্য। মুয়াসসার আদেশটিকে আনুগত্য হিসেবে পড়ে, তবু তার শেষেও এই ধার রয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen Here, or Shown There",
          "bn": "এখানে দেখা, নাকি সেখানে দেখানো"
        },
        "p": [
          {
            "en": "Fa-sa-yara Allahu 'amalakum wa rasuluhu wa-l-mu'minun: Allah will see your work, and His Messenger and the believers. How do the second and the third see it? At-Tabari places it in this world: Allah will see your work if you do it, and His Messenger and the believers will see it, fi ad-dunya. As-Sa'di frames it as disclosure: your work must become clear and evident. The Muyassar has a similar phrase of its own, and your matter will become plain.",
            "bn": "ফাসাইয়ারাল্লাহু 'আমালাকুম ওয়া রাসূলুহূ ওয়াল-মু'মিনূন: আল্লাহ তোমাদের আমল দেখবেন, আর তাঁর রসূল ও মু'মিনরাও। দ্বিতীয় ও তৃতীয় জন দেখবেন কীভাবে? তাবারী একে রাখেন এই দুনিয়ায়। তোমরা আমল করলে আল্লাহ তা দেখবেন, আর তাঁর রসূল ও মু'মিনরাও তা দেখবে, ফিদ-দুনইয়া, দুনিয়াতেই। সা'দীর কাছে বিষয়টা প্রকাশ হয়ে পড়ার: তোমাদের আমল স্পষ্ট ও পরিষ্কার হয়ে যাবেই। মুয়াসসারের ভাষাও কাছাকাছি: তোমাদের ব্যাপারটা খোলাসা হয়ে যাবে।"
          },
          {
            "en": "Al-Qurtubi names the means: they see it because He makes them aware of your deeds. Al-Baghawi, after Mujahid, reports under qila, it is said, a two-part account: the Prophet's ﷺ seeing is by Allah informing him, and the believers' seeing is by Allah placing in their hearts love for the people of righteousness and aversion to the people of corruption. As-Sa'di's second possibility runs close to al-Qurtubi: whatever you do of good or evil, Allah is aware of you, and He will make His Messenger and His believing servants aware of your deeds, even hidden ones.",
            "bn": "কুরতুবী মাধ্যমটির নাম বলেন: তারা দেখবে, কারণ আল্লাহ তোমাদের আমল সম্পর্কে তাদের অবহিত করবেন। বাগাভী মুজাহিদের কথার পর 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে দুই অংশের একটি ব্যাখ্যা আনেন। নবী ﷺ দেখেন আল্লাহ তাঁকে জানিয়ে দেন বলে। আর মু'মিনরা দেখে এভাবে যে, আল্লাহ তাদের অন্তরে নেককারদের প্রতি ভালোবাসা আর ফাসাদকারীদের প্রতি বিরাগ ঢেলে দেন। সা'দীর দ্বিতীয় সম্ভাবনাটি কুরতুবীর কাছাকাছি। তোমরা ভালো-মন্দ যা-ই করো, আল্লাহ তোমাদের দেখছেন। আর তোমাদের আমল গোপন হলেও তিনি তাঁর রসূল ও মু'মিন বান্দাদের তা জানিয়ে দেবেন।"
          },
          {
            "en": "Ibn Kathir moves the main scene to the next world. The deeds will be presented to Allah, to the Messenger and to the believers, and that, he says, will certainly happen on the Day of Resurrection. He cites 69:18, that Day you will be presented and no secret of yours will stay hidden; 86:9, the Day secrets are put to the test; and 100:10, and what is in the breasts is brought out. Then he adds that it may also become apparent to people in this world. The two settings are his, set side by side.",
            "bn": "ইবন কাসীর মূল দৃশ্যটা নিয়ে যান আখিরাতে। আমলগুলো পেশ করা হবে আল্লাহর সামনে, রসূলের সামনে আর মু'মিনদের সামনে, আর তাঁর ভাষায় কিয়ামতের দিন এটা ঘটবেই। তিনি দলিল আনেন ৬৯:১৮ থেকে: সেদিন তোমাদের পেশ করা হবে, তোমাদের কোনো গোপন কথাই গোপন থাকবে না। ৮৬:৯ থেকে: যেদিন গোপন বিষয়গুলো যাচাই করা হবে। আর ১০০:১০ থেকে: অন্তরে যা আছে তা বের করে আনা হবে। তারপর তিনি যোগ করেন, দুনিয়াতেও কখনো তা মানুষের সামনে প্রকাশ পেতে পারে। দুটি ক্ষেত্রই তাঁর, পাশাপাশি রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rock With No Door",
          "bn": "দরজাহীন পাথরের ভেতরে"
        },
        "p": [
          {
            "en": "For the appearing in this world, Ibn Kathir cites Imam Ahmad's narration from Abu Sa'id, from the Messenger ﷺ: were one of you to work inside a solid rock with no door and no opening, Allah would bring his work out to people, whatever it is. Ibn Kathir states no grading for it. Al-Qurtubi has the same image under fi al-khabar, in the report, naming no narrator and no collection and giving no grading. The article reports it as these two give it and adds no grading of its own.",
            "bn": "দুনিয়াতে প্রকাশ পাওয়ার কথায় ইবন কাসীর ইমাম আহমাদের একটি বর্ণনা আনেন, আবু সাঈদ থেকে, তিনি রসূল ﷺ থেকে: তোমাদের কেউ যদি এমন নিরেট পাথরের ভেতরে আমল করে, যার কোনো দরজা নেই, কোনো ফোকরও নেই, তবু আল্লাহ তার আমল মানুষের সামনে বের করে আনবেন, তা যা-ই হোক। ইবন কাসীর এর কোনো মান উল্লেখ করেননি। কুরতুবীও একই ছবি আনেন 'ফিল-খাবার', অর্থাৎ 'বর্ণনায় আছে' বলে। তিনি কোনো বর্ণনাকারী বা গ্রন্থের নাম দেননি, মানও বলেননি। এখানে বর্ণনাটি সেভাবেই রাখা হলো যেভাবে তাঁরা দুজন এনেছেন, নিজের পক্ষ থেকে কোনো মান যোগ না করে।"
          },
          {
            "en": "Ibn Kathir then opens a separate matter with wa qad warada, it has been reported: that the deeds of the living are shown to their dead relatives and kin in the barzakh. He cites Abu Dawud at-Tayalisi, from Jabir ibn 'Abd Allah: your deeds are shown to your relatives and kin in their graves; if they are good, they rejoice at them, and if otherwise they say, O Allah, inspire them to act in obedience to You. He adds Imam Ahmad's version from Anas, which ends: O Allah, do not let them die until You guide them as You guided us.",
            "bn": "এরপর ইবন কাসীর 'ওয়া কাদ ওয়ারাদা', অর্থাৎ 'বর্ণিত হয়েছে' বলে আলাদা একটি প্রসঙ্গ তোলেন: জীবিতদের আমল বারযাখে তাদের মৃত আত্মীয়স্বজন ও গোত্রের লোকদের সামনে পেশ করা হয়। তিনি আবু দাউদ তায়ালিসি থেকে জাবির ইবন আবদুল্লাহর বর্ণনা আনেন: তোমাদের আমল কবরে থাকা তোমাদের আত্মীয়স্বজন ও গোত্রের সামনে পেশ করা হয়। ভালো হলে তারা খুশি হয়। অন্য রকম হলে বলে, হে আল্লাহ, তাদের মনে তোমার আনুগত্যের আমলের প্রেরণা দাও। তিনি আনাস থেকে ইমাম আহমাদের একটি রূপও আনেন, যার শেষে আছে: হে আল্লাহ, আমাদের যেমন হিদায়াত দিয়েছ, তাদেরও হিদায়াত না দেওয়া পর্যন্ত তাদের মৃত্যু দিয়ো না।"
          },
          {
            "en": "These reports reach this article only through Ibn Kathir, who cites them from at-Tayalisi and Ahmad and grades neither, so they stay ungraded here, and the showing of deeds to the dead is not presented as established. None of the fetched commentaries on this verse speaks of deeds being shown to the Prophet ﷺ in his grave; the presenting to the Messenger in Ibn Kathir's comment belongs to the Day of Resurrection. No hadith from the six collections is attached to this verse in the commentaries fetched for it.",
            "bn": "এ বর্ণনাগুলো এখানে এসেছে কেবল ইবন কাসীরের মাধ্যমে। তিনি এগুলো তায়ালিসি ও আহমাদ থেকে এনেছেন, কোনোটির মান বলেননি। তাই এখানেও এগুলো মান ছাড়াই রইল, আর মৃতদের সামনে আমল পেশ হওয়ার কথাটিকে প্রতিষ্ঠিত বিষয় হিসেবে উপস্থাপন করা হচ্ছে না। এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই কবরে নবী ﷺ-এর সামনে আমল পেশ হওয়ার কথা বলে না। ইবন কাসীরের মন্তব্যে রসূলের সামনে পেশ হওয়ার যে কথা, তা কিয়ামতের দিনের। এ আয়াতের তাফসীরগুলোতে ৬টি হাদিসগ্রন্থের কোনো হাদিস যুক্ত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Before You Admire a Deed",
          "bn": "কারও আমলে মুগ্ধ হওয়ার আগে"
        },
        "p": [
          {
            "en": "Ibn Kathir then quotes al-Bukhari for a saying of 'A'ishah (RA): if the excellence of a person's work pleases you, then say, i'malu fa-sa-yara Allahu 'amalakum wa rasuluhu wa-l-mu'minun. It is her word, not a saying of the Prophet ﷺ, and Ibn Kathir gives no number for it. Used this way, the verse speaks less to the worker than to the onlooker. Praise is held back and handed over to the verse: let the work go on before the One who sees it.",
            "bn": "এরপর ইবন কাসীর বুখারীর বরাতে আয়েশা (রাঃ)-এর একটি কথা আনেন: কারও আমলের সৌন্দর্য যদি তোমাকে মুগ্ধ করে, তবে বলো, ই'মালূ ফাসাইয়ারাল্লাহু 'আমালাকুম ওয়া রাসূলুহূ ওয়াল-মু'মিনূন। কথাটি তাঁর নিজের, নবী ﷺ-এর বাণী নয়, আর ইবন কাসীর এর কোনো নম্বর দেননি। এভাবে পড়লে আয়াতটি যে আমল করছে তার চেয়ে বেশি কথা বলে যে দেখছে তার সাথে। প্রশংসা থামিয়ে রাখা হয়, ভার দেওয়া হয় আয়াতের হাতে। আমল চলুক তাঁর সামনে, যিনি তা দেখছেন।"
          },
          {
            "en": "As a hadith of similar meaning, Ibn Kathir cites Imam Ahmad from Anas, that the Messenger ﷺ said: do not be impressed by anyone until you see how his life is sealed. A worker may do good for a stretch, so that dying then he would enter Paradise, then change and do evil; a servant may do evil for a stretch, then change and do good. When Allah wills good for a servant, He employs him before his death. Asked how, he said: He enables him to a righteous deed, then takes him upon it. Ibn Kathir notes only that Ahmad alone has it by this route.",
            "bn": "ইবন কাসীর বলেন, এর কাছাকাছি অর্থের একটি হাদিস এসেছে। তিনি আনাস থেকে ইমাম আহমাদের বর্ণনা আনেন, রসূল ﷺ বলেছেন: কারও শেষটা কেমন হয় তা না দেখা পর্যন্ত তাকে নিয়ে মুগ্ধ হয়ো না। কেউ জীবনের এক পর্ব এমন নেক আমল করে যে, তখন মারা গেলে জান্নাতে যেত। তারপর সে বদলে গিয়ে মন্দ কাজ করে। আবার কোনো বান্দা জীবনের এক পর্ব মন্দ কাজ করে, তখন মারা গেলে জাহান্নামে যেত। তারপর বদলে গিয়ে নেক আমল করে। আল্লাহ কোনো বান্দার কল্যাণ চাইলে মৃত্যুর আগে তাকে কাজে লাগান। জিজ্ঞেস করা হলো, কীভাবে? তিনি বললেন, তাকে নেক আমলের তাওফিক দেন, তারপর সে অবস্থায় তার রূহ কবজ করেন। ইবন কাসীর শুধু এটুকু বলেন যে, এই সূত্রে কেবল আহমাদই এটি বর্ণনা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Secret and Open Alike",
          "bn": "গোপন আর প্রকাশ্য সমান"
        },
        "p": [
          {
            "en": "Wa sa-turadduna ila 'alimi al-ghaybi wa-sh-shahadah: and you will be returned to the Knower of the unseen and the witnessed. At-Tabari places the return on the Day of Resurrection and glosses the name as the One who knows your secrets and your open acts, so that nothing of the inward or the outward of your affairs is hidden from Him. The Muyassar gives the same pair in plainer words: the One who knows what you keep secret and what you do openly. Ibn Kathir's three verses on hidden things brought out describe the same exposure.",
            "bn": "ওয়া সাতুরাদ্দূনা ইলা 'আলিমিল গাইবি ওয়াশ-শাহাদাহ: আর তোমাদের ফিরিয়ে নেওয়া হবে অদৃশ্য ও দৃশ্যের জ্ঞাতার কাছে। তাবারী এই ফিরে যাওয়াকে রাখেন কিয়ামতের দিনে। নামটির ব্যাখ্যা দেন এভাবে: যিনি তোমাদের গোপন ও প্রকাশ্য সবই জানেন, তোমাদের বিষয়ের ভেতর-বাইরের কিছুই তাঁর কাছে লুকানো নয়। মুয়াসসার একই জোড়া বলে আরও সহজ ভাষায়: যিনি তোমাদের গোপন কথা আর খোলা কথা দুটোই জানেন। লুকানো জিনিস বের করে আনার যে তিনটি আয়াত ইবন কাসীর উদ্ধৃত করেছেন, সেগুলোও এই উন্মোচনেরই ছবি।"
          },
          {
            "en": "Fa-yunabbi'ukum bima kuntum ta'malun: and He will inform you of what you used to do. At-Tabari makes the informing a sorting. He will tell you what you did, and of it what was sincere and what was for show, what was obedience and what was disobedience to Allah, and then repay you for all of it, the doer of good for his good and the doer of evil for his evil. As-Sa'di adds that the informing covers good and evil both, and reads the clause as a severe threat to whoever persists in falsehood.",
            "bn": "ফাইউনাব্বি'উকুম বিমা কুনতুম তা'মালূন: তখন তিনি তোমাদের জানিয়ে দেবেন তোমরা কী আমল করতে। তাবারীর কাছে এই জানানো মানে বাছাই। তোমরা কী করেছিলে তিনি তা বলবেন। তার কোনটা খাঁটি ছিল আর কোনটা লোক দেখানো, কোনটা আনুগত্য আর কোনটা আল্লাহর নাফরমানি, সেটাও বলবেন। তারপর সব কিছুর প্রতিদান দেবেন: নেককারকে তার নেকির, মন্দকারীকে তার মন্দের। সা'দী যোগ করেন, এই জানানোয় ভালো ও মন্দ দুটোই আছে। আর বাতিলে অটল থাকা লোকের জন্য অংশটিকে তিনি কঠিন হুমকি হিসেবে পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "Working While the Verdict Waits",
          "bn": "রায় ঝুলে থাকার সময়ের আমল"
        },
        "p": [
          {
            "en": "The next verse, 9:106, names yet another group: others deferred to Allah's command, whether He punishes them or turns to them, and Allah is Knowing and Wise. So this verse sits between people whose confession has been received and people whose case is still open. Between a door already opened and a door not yet opened, the passage sets down a single verb, and a reminder that what is done under it is seen.",
            "bn": "পরের আয়াত, ৯:১০৬, আরও এক দলের কথা বলে: কিছু লোককে আল্লাহর আদেশের অপেক্ষায় রাখা হলো, তিনি তাদের শাস্তি দেবেন অথবা তাদের তওবা কবুল করবেন, আর আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময়। ফলে এ আয়াতের অবস্থান দুই দলের মাঝখানে। একদিকে যাদের স্বীকারোক্তি কবুল হয়েছে, অন্যদিকে যাদের বিষয় এখনও খোলা। খুলে যাওয়া দরজা আর এখনও বন্ধ দরজার মাঝে আয়াতের ধারা রেখে দেয় একটিমাত্র ক্রিয়া। সাথে মনে করিয়ে দেয়, এর অধীনে যা করা হয় তা দেখা হচ্ছে।"
          },
          {
            "en": "For a reader today, the single command holds several readings, and none needs settling before it is felt. If you have confessed something and been forgiven, at-Tabari's reading makes the verse a way forward: work for Allah with what pleases Him. If you are carrying on with something you would rather nobody saw, Mujahid's word is a threat, and the image of the doorless rock says that hiding is not a plan. And when someone else's good work dazzles you, 'A'ishah's use of the verse asks you to wait, keep working, and leave the verdict with the Knower of the unseen and the witnessed.",
            "bn": "আজকের পাঠকের জন্য এক আদেশে কয়েকটি পাঠ আছে, আর অনুভব করার আগে সেগুলোর মীমাংসা করতে হয় না। আপনি যদি কোনো গুনাহ স্বীকার করে ক্ষমা পেয়ে থাকেন, তাবারীর পাঠে আয়াতটি সামনে এগোনোর পথ: আল্লাহর জন্য সেই আমল করুন যাতে তিনি সন্তুষ্ট। আর যদি এমন কিছু চালিয়ে যেতে থাকেন যা কেউ না দেখুক বলে চান, তবে মুজাহিদের কথায় এটি হুমকি। দরজাহীন পাথরের ছবিটাও বলে দেয়, লুকিয়ে রাখা কোনো উপায় নয়। আবার অন্য কারও নেক আমল যখন আপনাকে মুগ্ধ করে, আয়েশা (রাঃ) যেভাবে আয়াতটি ব্যবহার করেছেন, তা বলে অপেক্ষা করুন, নিজে আমল চালিয়ে যান। রায়টা ছেড়ে দিন অদৃশ্য ও দৃশ্যের জ্ঞাতার হাতে।"
          }
        ]
      }
    ]
  },
  "9:107": {
    "sections": [
      {
        "h": {
          "en": "A Group Named by Its Building",
          "bn": "যাদের পরিচয় তাদের গড়া ঘরে"
        },
        "p": [
          {
            "en": "Wa-lladhina ttakhadhu masjidan diraran: and those who took a mosque for harm. The verse closes a run of groups among the people of Madinah and the Bedouin around it: hypocrites hardened in hypocrisy in 9:101, those who confessed their sins in 9:102, those deferred to Allah's command in 9:106. The earlier groups were named by their state; this one is named by something it built. Al-Qurtubi reads the opening as joined to what went before: and among them are those who took a mosque.",
            "bn": "ওয়াল্লাযীনাত্তাখাযূ মাসজিদান দিরারান: আর যারা ক্ষতি করার জন্য একটি মাসজিদ বানিয়ে নিয়েছে। এর আগে কয়েকটি আয়াত জুড়ে মাদীনাবাসী ও আশপাশের বেদুঈনদের কয়েকটি দলের কথা এসেছে। ৯:১০১ আয়াতে মুনাফিকিতে অনড় লোকেরা, ৯:১০২ আয়াতে যারা নিজেদের গুনাহ স্বীকার করেছে, ৯:১০৬ আয়াতে যাদের বিষয় আল্লাহর ফায়সালার অপেক্ষায় রাখা হয়েছে। আগের দলগুলো চেনা গেছে তাদের অবস্থা দিয়ে, আর এ দলকে চেনানো হচ্ছে তাদের গড়া একটি ঘর দিয়ে। কুরতুবী শুরুর অংশটিকে আগের কথার সঙ্গে যুক্ত ধরে পড়েন। অর্থ দাঁড়ায়: আর তাদের মধ্যে আছে তারাও, যারা একটি মাসজিদ বানিয়ে নিয়েছে।"
          },
          {
            "en": "He allows a second reading: the phrase is a subject whose predicate is left unsaid, something like they will be punished. Al-Baghawi notes that the people of Madinah and Syria read alladhina without the opening and, as their copies of the mushaf have it, while the others read it with the and. On the reading without it, al-Qurtubi reports al-Kisa'i taking the predicate to be the next verse, do not stand in it ever, and an-Nahhas taking it to be 9:110.",
            "bn": "তিনি আরেকটি পাঠও সম্ভব মনে করেন। সে অনুযায়ী অংশটি একটি উদ্দেশ্য, যার বিধেয় উহ্য রাখা হয়েছে, যেমন: তাদের শাস্তি দেওয়া হবে। বাগাভী জানান, মাদীনা ও শামের লোকেরা শুরুর 'ওয়া' ছাড়া শুধু 'আল্লাযীনা' পড়েন, তাঁদের মুসহাফেও এভাবেই লেখা। বাকিরা পড়েন 'ওয়া' সহ। 'ওয়া' ছাড়া পাঠে বিধেয় কোনটি, সে বিষয়ে কুরতুবী দুটি মত আনেন। কিসাঈর মতে বিধেয় হলো পরের আয়াতের কথা: সেখানে কখনো দাঁড়াবেন না। আর নাহহাসের মতে বিধেয় রয়েছে ৯:১১০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Purposes Under One Roof",
          "bn": "এক ছাদের নিচে চার মতলব"
        },
        "p": [
          {
            "en": "Al-Qurtubi parses the four words alike: diraran is a verbal noun of purpose, and the other three are joined to it. On dirar he passes on a remark from the commentators worth keeping: harm by means of the mosque, though no harm reaches a mosque; it reaches the mosque's people. The building was a tool, and the people praying elsewhere were its target. As-Sa'di reads it the same way: harm to the believers and to the mosque in which they gather.",
            "bn": "কুরতুবী চারটি শব্দকে একই ছাঁচে বিশ্লেষণ করেন। দিরারান একটি ক্রিয়াবাচক বিশেষ্য, যা কাজের উদ্দেশ্য জানায়, আর বাকি তিনটি তার সঙ্গেই জোড়া। দিরার প্রসঙ্গে তিনি তাফসীরকারদের একটি কথা আনেন, যা মনে রাখার মতো। ক্ষতিটা মাসজিদ দিয়ে, অথচ মাসজিদের তো কোনো ক্ষতি হয় না, ক্ষতি হয় মাসজিদের মানুষগুলোর। ঘরটা ছিল হাতিয়ার, আর নিশানা ছিল অন্য জায়গায় নামায পড়া মানুষেরা। সা'দীও এভাবেই পড়েন: মু'মিনদের ক্ষতি, আর তারা যে মাসজিদে একত্র হয়, সেই মাসজিদের ক্ষতি।"
          },
          {
            "en": "Some scholars, in al-Qurtubi, separate two forms of the word. Darar is harm in which you gain something while your neighbour bears the loss; dirar is harm in which you gain nothing and your neighbour loses all the same. Others, he adds, take the two as one meaning, said together for emphasis. Ma'arif al-Qur'an adopts the first distinction and draws its point: the word dirar suits this building, because its founders were to gain nothing from it.",
            "bn": "কুরতুবী কিছু আলেমের মত আনেন, যাঁরা শব্দটির দুই রূপের মধ্যে ফারাক করেন। দারার হলো এমন ক্ষতি, যাতে আপনার কিছু লাভ হয় আর লোকসান গুনতে হয় প্রতিবেশীকে। দিরার হলো এমন ক্ষতি, যাতে আপনার কোনো লাভই নেই, তবু প্রতিবেশীর লোকসান হয়। আবার কেউ কেউ বলেন, দুটির অর্থ একই, জোর দেওয়ার জন্য একসঙ্গে বলা হয়েছে। মাআরিফুল কুরআন প্রথম ফারাকটিই গ্রহণ করে এবং তা থেকে কথা টানে: এ ঘরের বেলায় দিরার শব্দটাই খাটে, কারণ এর প্রতিষ্ঠাতারা এ থেকে কিছুই পাওয়ার ছিল না।"
          },
          {
            "en": "On kufr al-Qurtubi gives two readings: Ibn al-'Arabi takes it as their belief that neither the mosque of Quba' nor the Prophet's mosque had any sanctity, and al-Qushayri as disbelief in the Prophet ﷺ and what he brought. As-Sa'di puts it starkly: their aim in the place was disbelief, while others aimed at faith. On division, al-Qurtubi draws a wider lesson: the congregation's greatest aim is to bind hearts together in obedience, so that closeness grows from mixing and hearts are cleared of the grime of grudges.",
            "bn": "কুফর শব্দের দুটি ব্যাখ্যা দেন কুরতুবী। ইবনুল আরাবীর মতে এর মানে তাদের এই বিশ্বাস যে কুবার মাসজিদ বা নবী ﷺ-এর মাসজিদ, কোনোটিরই কোনো মর্যাদা নেই। কুশাইরীর মতে এর মানে নবী ﷺ ও তাঁর আনা দীনকে অস্বীকার। সা'দী কথাটা বলেন কঠিন ভাষায়: অন্যরা যখন ঈমানের নিয়তে আসছে, তখন এ জায়গায় তাদের নিয়ত ছিল কুফর। বিভেদ প্রসঙ্গে কুরতুবী বড় একটা শিক্ষা টানেন। জামাআতের সবচেয়ে বড় উদ্দেশ্য হলো আনুগত্যের উপর অন্তরগুলোকে এক করা, যাতে মেলামেশা থেকে আপনজনের টান জন্মায় আর অন্তর থেকে বিদ্বেষের ময়লা ধুয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Mosque Was Being Undercut",
          "bn": "কোন মাসজিদের ক্ষতি চাওয়া হলো"
        },
        "p": [
          {
            "en": "At-Tabari reads the harm as aimed at the mosque of the Messenger of Allah ﷺ: some would pray in the new building instead of his mosque, others in his mosque, and the believers would fall out over it. Al-Baghawi says they built it to rival the mosque of Quba', where they had all been praying together; al-Muyassar, as-Sa'di and Ibn Kathir set it beside Quba' too, as does Ibn Zayd in at-Tabari.",
            "bn": "তাবারীর পাঠে ক্ষতির লক্ষ্য ছিল রাসূলুল্লাহ ﷺ-এর মাসজিদ। কেউ কেউ তাঁর মাসজিদ ছেড়ে নতুন ঘরে নামায পড়বে, কেউ কেউ তাঁর মাসজিদেই থাকবে, আর এ নিয়ে মু'মিনরা ভাগ হয়ে যাবে। বাগাভী বলেন, তারা কুবার মাসজিদের প্রতিদ্বন্দ্বী হিসেবে এটা বানিয়েছিল, কারণ সবাই আগে সেখানে একসঙ্গে নামায পড়ত। মুয়াসসার, সা'দী ও ইবন কাসীরও একে কুবার পাশেই রাখেন, তাবারীর আনা বর্ণনায় ইবন যায়দও তাই।"
          },
          {
            "en": "Al-Qurtubi, relaying the people of tafsir, adds a rivalry between clans. The Banu 'Amr ibn 'Awf had built the mosque of Quba' and invited the Prophet ﷺ, who came and prayed in it. Their brothers the Banu Ghanm ibn 'Awf envied them, and resolved to build their own, invite him likewise, and have Abu 'Amir pray in it when he came back from Syria. Sa'id ibn Jubayr, in at-Tabari, names the builders as the Banu Ghanm. Both readings of the injured mosque stay here as the commentators left them.",
            "bn": "কুরতুবী তাফসীরকারদের সূত্রে দুই গোত্রের রেষারেষির কথা যোগ করেন। বনূ আমর ইবন আওফ কুবার মাসজিদ বানিয়ে নবী ﷺ-কে দাওয়াত দিয়েছিল, তিনি এসে সেখানে নামায পড়েছিলেন। তাদের ভাই-গোত্র বনূ গানম ইবন আওফ এতে ঈর্ষা করল। তারা ঠিক করল, নিজেরাও একটা মাসজিদ বানাবে, একইভাবে তাঁকে দাওয়াত দেবে, আর আবূ আমির শাম থেকে ফিরলে সে-ও সেখানে নামায পড়বে। তাবারীর বর্ণনায় সাঈদ ইবন জুবায়র নির্মাতাদের পরিচয় দেন বনূ গানম বলে। কোন মাসজিদের ক্ষতি চাওয়া হয়েছিল, এ নিয়ে দুই মত তাফসীরকারেরা যেভাবে রেখেছেন, এখানেও সেভাবেই রইল।"
          },
          {
            "en": "The next verse sets this building beside a mosque founded on taqwa from the first day, and the commentators differ over which mosque that is. Ibn Kathir names Quba'. Muslim records in his Sahih (1398) that Abu Sa'id al-Khudri asked the Messenger of Allah ﷺ which of the two mosques was founded on piety; he took a handful of pebbles, struck the ground with them, and said: \"It is this mosque of yours\", meaning the mosque of Madinah. That question belongs to 9:108.",
            "bn": "পরের আয়াত এ ঘরের পাশে রাখে এমন এক মাসজিদকে, যার ভিত্তি প্রথম দিন থেকেই তাকওয়ার উপর। সেটা কোন মাসজিদ, তা নিয়েও তাফসীরকারদের মতভেদ আছে। ইবন কাসীর বলেন কুবা। ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (১৩৯৮) বর্ণনা করেন, আবূ সাঈদ খুদরী (রাঃ) রাসূলুল্লাহ ﷺ-কে জিজ্ঞেস করেছিলেন, দুই মাসজিদের কোনটির ভিত্তি তাকওয়ার উপর। তিনি এক মুঠো কাঁকর নিয়ে মাটিতে ছুড়ে মারলেন, তারপর বললেন: \"সেটা তোমাদের এই মাসজিদ।\" অর্থাৎ মাদীনার মাসজিদ। এ প্রশ্নের আসল জায়গা ৯:১০৮।"
          }
        ]
      },
      {
        "h": {
          "en": "A Seat Kept for the Monk",
          "bn": "পাদ্রির জন্য রাখা আসন"
        },
        "p": [
          {
            "en": "Irsad, al-Qurtubi explains, is waiting: you say arsadtu a thing when you have made it ready while watching for someone. He cites Abu Zayd, for whom rasadtu and arsadtu are both said of good while arsadtu lahu is the form for evil, and Ibn al-A'rabi, who allows only arsadtu. Al-Baghawi joins waiting and preparation; as-Sa'di calls it readiness, a fortress kept for those who had fought Allah and His Messenger. Min qabl means before the mosque was built, say at-Tabari, al-Qurtubi and al-Baghawi.",
            "bn": "কুরতুবী বলেন, ইরসাদ মানে অপেক্ষা। কারও আসার পথ চেয়ে কিছু প্রস্তুত করে রাখলে আরবিতে বলা হয় আরসাদতু। তিনি ভাষাবিদ আবূ যায়দের মত উল্লেখ করেন: ভালো অর্থে রাসাদতু ও আরসাদতু দুটোই চলে, আর মন্দ অর্থে বলা হয় আরসাদতু লাহু। ইবনুল আ'রাবীর মতে শুধু আরসাদতুই বলা হয়। বাগাভী অপেক্ষা আর প্রস্তুতি, দুটো অর্থই একসঙ্গে নেন। সা'দী একে বলেন প্রস্তুতি: আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে যারা লড়েছে, তাদের জন্য একটা দুর্গ। আর মিন কাবল মানে মাসজিদটা বানানোর আগে। তাবারী, কুরতুবী ও বাগাভী তিনজনই এ কথা বলেন।"
          },
          {
            "en": "The man who had warred before is Abu 'Amir, called ar-Rahib, the monk, in reports at-Tabari gathers from Ibn 'Abbas, Mujahid, Qatada and ad-Dahhak. In a report through 'Urwa, 'A'isha says Abu 'Amir went to Syria, and the builders said they had built it only so that he might pray in it. Ibn Kathir describes a man of the Khazraj who had become a Christian before Islam, read the learning of the People of the Book, and had high standing among his people. After Badr he declared his enmity and went to stir Quraysh to war.",
            "bn": "আগে থেকে যে লড়ে আসছিল, সে আবূ আমির, যাকে বলা হতো আর-রাহিব, অর্থাৎ পাদ্রি। ইবন আব্বাস, মুজাহিদ, কাতাদা ও দাহহাক থেকে তাবারীর সংকলিত বর্ণনাগুলো এ কথাই বলে। উরওয়ার সূত্রে আসা বর্ণনায় আয়েশা (রাঃ) বলেন, আবূ আমির শামে চলে গিয়েছিল। আর মাসজিদের নির্মাতারা বলেছিল, তারা এটা বানিয়েছে শুধু এজন্য, যাতে সে এসে এখানে নামায পড়তে পারে। ইবন কাসীরের বর্ণনায় সে খাযরাজ গোত্রের লোক। ইসলামের আগেই সে খ্রিস্টান হয়েছিল, আহলে কিতাবের বিদ্যা পড়েছিল, নিজের গোত্রে তার মর্যাদাও ছিল অনেক। বদরের পর সে শত্রুতা ঘোষণা করে এবং কুরাইশকে যুদ্ধে উসকে দিতে চলে যায়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi say he fought the Muslims until Hunayn, then left for Syria when Hawazin were routed. In a report Ibn Kathir carries from Ibn 'Abbas, he told the builders to prepare what strength and weapons they could, for he was going to Caesar to bring an army and drive out Muhammad and his Companions. Al-Qurtubi and al-Baghawi add a quiet detail: this man was the father of Hanzala, the one washed by the angels. The father's road, which this verse names, did not become the son's.",
            "bn": "কুরতুবী ও বাগাভী বলেন, হুনাইন পর্যন্ত সে মুসলিমদের বিরুদ্ধে লড়ে গেছে। হাওয়াযিন হেরে যাওয়ার পর সে শামের পথ ধরে। ইবন আব্বাস থেকে ইবন কাসীর যে বর্ণনা আনেন, তাতে সে নির্মাতাদের বলে দিয়েছিল: যতটা পারো শক্তি আর অস্ত্র জোগাড় করে রাখো, আমি রোমের সম্রাট কায়সারের কাছে যাচ্ছি, সেখান থেকে সৈন্য এনে মুহাম্মাদ আর তাঁর সঙ্গীদের বের করে দেব। কুরতুবী ও বাগাভী নিঃশব্দে একটা তথ্যও যোগ করেন। এই লোকটিই ছিল হানযালা (রাঃ)-এর বাবা, যাঁকে ফেরেশতারা গোসল দিয়েছিলেন। বাবা যে পথে হেঁটেছে, আয়াত সে পথের কথা বলে, কিন্তু ছেলের পথ সেটা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Blessing They Hoped to Borrow",
          "bn": "ধার করা বরকতের আশা"
        },
        "p": [
          {
            "en": "Most of the commentators carry an account from Ibn Ishaq, through az-Zuhri, Yazid ibn Ruman and others, found in at-Tabari and Ibn Kathir. The builders came while the Prophet ﷺ was preparing for Tabuk, saying they had built a mosque for the sick and the needy, the rainy night and the winter night, and asking him to pray in it for them. His reply in the report is not quoted here, since it reaches us only through this sira chain. Ibn Kathir comments that Allah protected him from praying in it.",
            "bn": "বেশির ভাগ তাফসীরকার যে কাহিনি আনেন, তা ইবন ইসহাকের, যুহরী, ইয়াযীদ ইবন রূমান ও অন্যদের সূত্রে। তাবারী ও ইবন কাসীর দুজনেই এটা এনেছেন। নবী ﷺ তখন তাবুকের প্রস্তুতি নিচ্ছিলেন। নির্মাতারা এসে বলল, অসুস্থ আর অভাবী মানুষের জন্য, বৃষ্টির রাত আর শীতের রাতের জন্য তারা একটা মাসজিদ বানিয়েছে। তারা চাইল, তিনি এসে সেখানে তাদের নিয়ে নামায পড়ুন। বর্ণনায় তাঁর জবাবও আছে, তবে তা এখানে উদ্ধৃত করা হলো না, কারণ কথাটা আমাদের কাছে এসেছে শুধু এই সীরাত-সূত্রে। ইবন কাসীর মন্তব্য করেন, আল্লাহ তাঁকে সেখানে নামায পড়া থেকে রক্ষা করেছিলেন।"
          },
          {
            "en": "In a report from Ibn 'Abbas that at-Tabari and Ibn Kathir both carry, they say their mosque is finished and ask him to pray in it and to call down blessing on them. Ibn Kathir names the motive: his prayer there would be their proof that he had approved and confirmed it. The building needed a borrowed blessing, and the borrowing was part of the plan.",
            "bn": "ইবন আব্বাসের একটি বর্ণনা তাবারী ও ইবন কাসীর দুজনেই আনেন। তাতে তারা বলে, আমাদের মাসজিদের কাজ শেষ, আমরা চাই আপনি এতে নামায পড়ুন আর আমাদের জন্য বরকতের দু'আ করুন। ইবন কাসীর আসল উদ্দেশ্যটা খুলে বলেন। তাঁর নামাযকেই তারা প্রমাণ হিসেবে দাঁড় করাতে চেয়েছিল যে তিনি ঘরটাকে মেনে নিয়েছেন, স্বীকৃতি দিয়েছেন। ঘরটার দরকার ছিল ধার করা বরকত। আর সেই ধার নেওয়াটাই ছিল পরিকল্পনার অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Palm Fronds Lit at Dhu Awan",
          "bn": "যূ আওয়ানে জ্বলল খেজুরপাতা"
        },
        "p": [
          {
            "en": "On the way back from Tabuk, the same Ibn Ishaq report says, he stopped at Dhu Awan, an hour of daylight from Madinah, and news of the mosque reached him there. Qatada, in at-Tabari, adds that he had called for his shirt to go to them when Allah informed him. As-Sa'di says in his own words that the Prophet ﷺ sent someone to demolish and burn it, and it was demolished and burned. None of the commentaries fetched here attaches a sound hadith to this verse itself; the account rests on these reports.",
            "bn": "একই ইবন ইসহাক-বর্ণনা বলে, তাবুক থেকে ফেরার পথে তিনি যূ আওয়ানে থামলেন, জায়গাটা মাদীনা থেকে দিনের আলোয় ঘণ্টাখানেকের পথ। সেখানেই মাসজিদের খবর তাঁর কাছে পৌঁছাল। তাবারীর বর্ণনায় কাতাদা যোগ করেন, তাদের কাছে যাওয়ার জন্য তিনি জামা চেয়ে পাঠিয়েছিলেন, এমন সময় আল্লাহ তাঁকে বিষয়টা জানিয়ে দিলেন। সা'দী নিজের ভাষায় বলেন, নবী ﷺ লোক পাঠালেন ঘরটা ভেঙে পুড়িয়ে দিতে, আর তা ভেঙে পুড়িয়ে দেওয়া হলো। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে সরাসরি কোনো সহীহ হাদীস যুক্ত করেনি। পুরো কাহিনি দাঁড়িয়ে আছে এসব বর্ণনার উপর।"
          },
          {
            "en": "Ibn Ishaq names the two men sent as Malik ibn ad-Dukhshum and Ma'n ibn 'Adi, or Ma'n's brother; al-Qurtubi and al-Baghawi add 'Amir ibn as-Sakan and Wahshi, who had killed Hamza. Malik lit a bundle of palm fronds at his family's house, and they ran to the mosque with its people inside, burned it and brought it down, and its people scattered. As-Sa'di says the place became a rubbish heap; Ibn Zayd, in at-Tabari, says it collapsed and people threw straw and refuse onto it.",
            "bn": "ইবন ইসহাক যে দুজনকে পাঠানোর কথা বলেন, তাঁরা মালিক ইবনুদ দুখশুম আর মা'ন ইবন আদী, কিংবা মা'নের ভাই। কুরতুবী ও বাগাভী আরও দুজনের নাম যোগ করেন: আমির ইবনুস সাকান, আর হামযা (রাঃ)-এর হত্যাকারী ওয়াহশী। মালিক নিজের বাড়িতে এক আঁটি খেজুরপাতায় আগুন ধরালেন। তারপর তাঁরা দৌড়ে গিয়ে মাসজিদে ঢুকলেন, ভেতরে তখন তার লোকজন। ঘরটা পুড়িয়ে ভেঙে ফেলা হলো, লোকজন যে যার মতো সরে গেল। সা'দী বলেন, পরে জায়গাটা আবর্জনার স্তূপ হয়ে যায়। তাবারীর বর্ণনায় ইবন যায়দ বলেন, ঘরটা ধসে পড়েছিল, আর লোকেরা তার উপর খড় ও ময়লা ফেলত।"
          },
          {
            "en": "Not everyone tied to the building was judged alike. At-Tabari counts the builders as twelve men; their names are not repeated here, and the lists disagree. Al-Qurtubi and al-Baghawi relay that under 'Umar's caliphate the Banu 'Amr ibn 'Awf asked him to let Mujammi' ibn Jariya lead them in prayer, and 'Umar refused: was he not the imam of Masjid ad-Dirar? Mujammi' said he had been a young reciter leading old men who could not read the Qur'an, unaware of what they concealed. 'Umar excused him and believed him.",
            "bn": "ঘরটার সঙ্গে যাদের নাম জড়িয়েছিল, তাদের সবার বিচার এক রকম হয়নি। তাবারী নির্মাতাদের সংখ্যা বলেন ১২ জন। তাদের নাম এখানে আর তোলা হলো না, তালিকাগুলোও পরস্পর মেলে না। কুরতুবী ও বাগাভী বর্ণনা করেন, উমর (রাঃ)-এর খিলাফতকালে বনূ আমর ইবন আওফ তাঁর কাছে অনুমতি চাইল, মুজাম্মি' ইবন জারিয়া যেন তাদের নামায পড়ান। উমর রাজি হলেন না: সে কি মাসজিদে দিরারের ইমাম ছিল না? মুজাম্মি' জবাব দিলেন, তিনি তখন কুরআন জানা এক তরুণ, আর যাদের নামায পড়াতেন তারা কুরআন পড়তে না-জানা বুড়ো মানুষ। তাদের মনে কী লুকানো ছিল, তিনি জানতেন না। উমর তাঁর ওজর মেনে নিলেন, তাঁর কথা বিশ্বাস করলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath Answered by a Witness",
          "bn": "কসমের জবাবে সাক্ষ্য"
        },
        "p": [
          {
            "en": "Wa-la-yahlifunna in aradna illa l-husna: and they will surely swear, we intended nothing but the best. The oath is foretold before it is sworn. At-Tabari spells out the claim: kindness to the Muslims, and room for the weak, the sick and whoever could not reach the Prophet's mosque to pray, which, he says, is the good deed. Then: Allah testifies that they are liars. They built it, at-Tabari says, wanting as-su'a, the evil, the very opposite of the husna they swore to.",
            "bn": "ওয়া লাইয়াহলিফুন্না ইন আরাদনা ইল্লাল হুসনা: আর তারা অবশ্যই কসম খেয়ে বলবে, আমরা ভালো ছাড়া আর কিছু চাইনি। কসম খাওয়ার আগেই আয়াত তা জানিয়ে দিচ্ছে। তারা কী দাবি করবে, তাবারী তা খুলে বলেন: মুসলিমদের প্রতি সদয় আচরণ, আর দুর্বল, অসুস্থ ও নবী ﷺ-এর মাসজিদ পর্যন্ত যেতে অক্ষম মানুষের জন্য সুবিধা। তাঁর ভাষায় এটাই সেই ভালো কাজ। তারপর আসে: আল্লাহ সাক্ষ্য দিচ্ছেন, তারা মিথ্যাবাদী। তাবারী বলেন, তারা ঘরটা বানিয়েছিল আস-সূআ, অর্থাৎ মন্দের উদ্দেশ্যে, যে হুসনার কসম তারা খেয়েছিল, ঠিক তার উল্টো।"
          },
          {
            "en": "As-Sa'di reads their claimed good as kindness to the weak, the incapable and the blind, and closes in one short sentence: Allah's testimony against them is truer than their oath. Al-Qurtubi draws a principle: deeds differ according to what is aimed at and intended by them. The stated need was real. Rain, sickness and distance are genuine burdens, which is why the cover worked, and why only the Knower of hearts could lift it.",
            "bn": "সা'দী তাদের দাবি করা ভালোটাকে পড়েন দুর্বল, অক্ষম আর অন্ধদের প্রতি দয়া হিসেবে। তারপর ছোট্ট এক বাক্যে শেষ করেন: তাদের কসমের চেয়ে তাদের বিরুদ্ধে আল্লাহর সাক্ষ্য বেশি সত্য। কুরতুবী এ অংশ থেকে একটা মূলনীতি বের করেন: উদ্দেশ্য আর নিয়তের ফারাকে আমলও আলাদা হয়ে যায়। যে প্রয়োজনের কথা তারা বলেছিল, সেটা সত্যিকারের প্রয়োজন। বৃষ্টি, অসুখ আর দূরত্ব সত্যিই কষ্টের। এ কারণেই আড়ালটা কাজ করেছিল, আর এ কারণেই অন্তরের খবর যিনি জানেন, শুধু তিনিই সে পর্দা সরাতে পারতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rulings Drawn, and Their Limit",
          "bn": "টানা বিধান, আর তার সীমা"
        },
        "p": [
          {
            "en": "Al-Qurtubi cites those he calls our scholars: a mosque may not be built beside another so as to empty the first, unless the quarter is too large for one mosque. At-Tabari records that Shaqiq, having missed the prayer at one mosque, declined to pray at another, saying it had been built for harm, and that every mosque built for harm, show or reputation traces its root to the mosque built for harm.",
            "bn": "কুরতুবী তাঁর মাযহাবের আলেমদের রায় উল্লেখ করেন: আগের মাসজিদকে খালি করে দেওয়ার উদ্দেশ্যে তার পাশে আরেকটি মাসজিদ বানানো জায়েয নয়। তবে মহল্লা এত বড় হলে যে একটি মাসজিদে সবার জায়গা হয় না, তখন আলাদা কথা। তাবারী বর্ণনা করেন, শাকীক এক মাসজিদে জামাআত ধরতে পারেননি, তবু আরেকটিতে যেতে রাজি হলেন না। বললেন, ওটা ক্ষতির উদ্দেশ্যে বানানো, আর ক্ষতি, লোকদেখানো বা নামডাকের জন্য বানানো প্রতিটি মাসজিদের শিকড় গিয়ে ঠেকে সেই ক্ষতির মাসজিদে।"
          },
          {
            "en": "Al-Qurtubi also refuses an extension. An-Naqqash argued that by this logic one should not pray in a church; al-Qurtubi answers that a church was not built to harm anyone, and that scholars agree a prayer on a clean spot in one stands. Ma'arif al-Qur'an sets a firmer limit. A mosque built today out of rivalry earns its builder a sin, yet it remains a mosque in law, prayer in it is valid, and demolishing or burning it is not permissible. Nor may it be called Masjid Dirar; at most, it says, one may call it like it.",
            "bn": "কুরতুবী আবার বিধানটাকে অযথা টেনে লম্বা করতেও রাজি নন। নাক্কাশ যুক্তি দিয়েছিলেন, এ হিসাবে তো গির্জায়ও নামায পড়া চলে না। কুরতুবীর জবাব: গির্জা কারও ক্ষতি করার জন্য বানানো হয়নি, আর আলেমরা একমত যে সেখানে পবিত্র জায়গায় কেউ নামায পড়লে তা আদায় হয়ে যায়। মাআরিফুল কুরআন আরও শক্ত একটা সীমা টানে। আজ কেউ প্রতিদ্বন্দ্বিতা করে মাসজিদ বানালে নির্মাতা গুনাহগার হবে। তবু শরীআতে সেটা মাসজিদই থাকবে, সেখানে নামায আদায় হবে, আর তা ভাঙা বা পোড়ানো জায়েয নয়। সেটাকে মাসজিদে দিরার বলাও চলবে না। বড়জোর বলা যায়, ওটা তার মতো।"
          },
          {
            "en": "So this needs saying plainly. The verse describes one building in Madinah, a group whose purpose revelation itself exposed, and a demolition carried out on the return from Tabuk. It licenses no act against any mosque, congregation or community today, and this article gives no present-day mosque its name. No revelation now testifies to what is in another person's heart, and without that testimony its verdict falls on no one living. What it can still do is turn the eye inward: before I build, I ask what else the building is for.",
            "bn": "তাই কথাটা সোজাসুজি বলা দরকার। আয়াতটি মাদীনার একটিমাত্র ঘরের কথা বলে, এমন এক দলের কথা, যাদের উদ্দেশ্য স্বয়ং ওহি ফাঁস করে দিয়েছিল, আর তাবুক থেকে ফেরার পথে কার্যকর হওয়া একটি ভাঙার কথা। আজকের কোনো মাসজিদ, জামাআত বা জনগোষ্ঠীর বিরুদ্ধে কোনো পদক্ষেপের অনুমতি এ আয়াত দেয় না। এ লেখাও বর্তমান কালের কোনো মাসজিদকে ওই নাম দিচ্ছে না। কারও অন্তরে কী আছে, সে বিষয়ে আজ কোনো ওহি সাক্ষ্য দেয় না। সেই সাক্ষ্য ছাড়া এ রায় কোনো জীবিত মানুষের উপর পড়ে না। আয়াতটি এখনো যা পারে, তা হলো চোখ ভেতরের দিকে ফেরানো: কিছু গড়ার আগে নিজেকে জিজ্ঞেস করি, এটা আর কী কাজে লাগানোর জন্য গড়ছি?"
          }
        ]
      }
    ]
  },
  "9:111-112": {
    "sections": [
      {
        "h": {
          "en": "After the Crumbling Edge",
          "bn": "ধসের কিনারার পরে"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan, and the verses standing just before these two are about a building. 9:107 describes a mosque taken up for harm, for disbelief, and for division among the believers; 9:108 forbids the Prophet ﷺ to stand in it ever; 9:109 asks which is better, a man who laid his foundation on righteousness and the seeking of Allah's approval, or a man who built on the edge of a bank about to collapse; and 9:110 says the thing they built will keep breeding doubt in their hearts. Then 9:111 opens with a purchase.",
            "bn": "সূরা তাওবা মাদীনায় নাজিল, আর এই দুই আয়াতের ঠিক আগের আয়াতগুলোতে কথা চলছে ইমারত নিয়ে। ৯:১০৭ বলছে, ক্ষতি, কুফরি আর মু'মিনদের মধ্যে বিভেদের উদ্দেশ্যেই সেই মাসজিদ গড়া হয়েছিল। ৯:১০৮ নবী ﷺ-কে নিষেধ করছে, তিনি যেন সেখানে কখনো না দাঁড়ান। ৯:১০৯ প্রশ্ন তোলে, কে ভালো, যে তাকওয়া আর আল্লাহর সন্তুষ্টির উপর ভিত গেড়েছে সে, না যে ধসে পড়ার মুখে থাকা কিনারায় ভিত গেড়েছে সে। ৯:১১০ বলে, তাদের গড়া ঘরটি তাদের অন্তরে সন্দেহ জাগিয়ে যেতেই থাকবে। এরপর ৯:১১১ শুরু হয় এক ক্রয়ের কথা দিয়ে।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both carry a report from Muhammad ibn Ka'b al-Qurazi that the words came down after a pledge at al-Aqabah, where Abdullah ibn Rawahah (RA) asked the Messenger ﷺ to stipulate for his Lord and for himself whatever he wished. The terms given were that they worship Allah and associate nothing with Him, and that they protect him ﷺ as they protect their own selves and their wealth; the return was Paradise; and the Ansar answered that the sale was profitable and they would not rescind it. The chain does not reach the Prophet ﷺ, so the placement is the safer ground here.",
            "bn": "আত-তাবারী আর আল-কুরতুবী দুজনেই মুহাম্মাদ ইবনু কা'ব আল-কুরাযী থেকে একটি বর্ণনা এনেছেন, যাতে বলা হয়েছে আয়াতটি নেমেছিল আকাবার বাই'আতের পর। আবদুল্লাহ ইবনু রাওয়াহা (রাঃ) রাসূল ﷺ-কে বলেছিলেন, আপনার রবের জন্য আর নিজের জন্য যা শর্ত চান রাখুন। শর্ত দাঁড়াল, তাঁরা আল্লাহর ইবাদত করবেন, তাঁর সঙ্গে কাউকে শরিক করবেন না, আর নিজেদের জান-মাল যেভাবে বাঁচান সেভাবেই তাঁকে ﷺ বাঁচাবেন। বিনিময় জান্নাত। আনসারদের জবাব ছিল, লাভজনক সওদা, আমরা এ সওদা ফিরিয়ে দেব না। বর্ণনার সনদ নবী ﷺ পর্যন্ত পৌঁছায় না, তাই এখানে আয়াতের অবস্থানই বেশি নিরাপদ ভরসা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sale in Past Tense",
          "bn": "কেনা হয়ে গেছে, অতীত কালে"
        },
        "p": [
          {
            "en": "The verb is ishtara, the eighth form of the root sh-r-y, and it is perfect tense: has purchased, not will purchase. At-Tabari glosses it without ornament, that Allah bought from the believers their selves and their wealth for Paradise, and promised them that in His revealed Books whenever they kept their side of it. Al-Qurtubi calls the whole sentence a figure, and sets it beside 2:16, where deniers purchased error in exchange for guidance and their transaction brought no profit. The same commercial vocabulary runs both ways in the Quran; what differs is what a person carried to the counter.",
            "bn": "ক্রিয়াটি ইশতারা, শ-র-য় ধাতুর অষ্টম বাবের, আর তা অতীত কালের। কিনে নিয়েছেন, কিনবেন নয়। আত-তাবারী কোনো অলংকার ছাড়াই অর্থ করেন, আল্লাহ মু'মিনদের কাছ থেকে তাদের জান আর মাল জান্নাতের বিনিময়ে কিনে নিয়েছেন, আর নিজের নাজিলকৃত কিতাবগুলোতে সে ওয়াদা করেছেন, যদি তারা নিজেদের দিকটা রাখে। আল-কুরতুবী গোটা বাক্যটিকে বলেন উপমা, আর পাশে রাখেন ২:১৬, যেখানে অস্বীকারকারীরা হিদায়াতের বিনিময়ে গোমরাহি কিনেছে আর তাদের ব্যবসায় কোনো লাভ হয়নি। কুরআনে ব্যবসার এই শব্দভাণ্ডার দুদিকেই চলে। তফাত শুধু এই, মানুষ কী নিয়ে দাঁড়িয়েছে সওদার সামনে।"
          },
          {
            "en": "The middle of the verse shows the transaction being carried out: they fight in the cause of Allah, so they kill and are killed. Ibn Kathir reads that clause as covering every outcome, saying that whether they are killed, or kill the enemy, or both, Paradise will be theirs. Al-Qurtubi records a reading that puts the passive verb first, so that they are killed and they kill, and names an-Nakha'i, al-A'mash, Hamzah, al-Kisa'i and Khalaf for it, while the remaining readers keep the active verb first; al-Baghawi names Hamzah and al-Kisa'i for the same reading.",
            "bn": "আয়াতের মাঝখানে সওদাটা কাজে পরিণত হতে দেখা যায়, তারা আল্লাহর পথে যুদ্ধ করে, অতঃপর হত্যা করে আর নিহত হয়। ইবনু কাসীর এই অংশকে পড়েন সব পরিণতি ঢেকে নেওয়া কথা হিসেবে। তারা নিহত হোক, শত্রুকে হত্যা করুক, কিংবা দুটোই ঘটুক, জান্নাত তাদেরই। আল-কুরতুবী এমন এক কিরাআত তুলে ধরেন যেখানে কর্মবাচ্যের ক্রিয়াটি আগে আসে, অর্থাৎ তারা নিহত হয় আর হত্যা করে, আর এ পাঠের জন্য নাম নেন আন-নাখাঈ, আল-আমাশ, হামযা, আল-কিসাঈ ও খালাফের। বাকি কারীরা কর্তৃবাচ্যের ক্রিয়াই আগে রাখেন। আল-বাগাভী এই একই পাঠের জন্য হামযা ও আল-কিসাঈর নাম দেন।"
          },
          {
            "en": "The closing command turns the word over again. Rejoice in your bay', your sale, which you contracted, bayya'tum, in the third form of the root b-y-', the form of a dealing struck between parties, and the form behind the noun bay'ah, a pledge. Al-Qurtubi reads wa'dan and haqqan as verbal nouns set there for emphasis, a promise binding upon Him, truly; and he glosses istabshiru from bisharah, which is joy showing in the bashrah, the skin. Then 9:112 ends on bashshir, the same root in the second form, ordered to the Prophet ﷺ while the earlier command was to the believers together.",
            "bn": "শেষ আদেশে শব্দটি আবার ঘুরে যায়। তোমাদের সম্পন্ন করা বাই', অর্থাৎ সওদা, নিয়ে খুশি হও; আর সম্পন্ন করার ক্রিয়াটি বায়া'তুম, ব-য়-' ধাতুর তৃতীয় বাব, যে বাব দুই পক্ষের মধ্যে চুক্তি বোঝায়, আর যা থেকেই আসে বাই'আত শব্দটি। আল-কুরতুবী ওয়া'দান ও হাক্কান দুটিকে পড়েন জোর দেওয়ার জন্য বসানো মাসদার হিসেবে, তাঁর উপর অবশ্যপালনীয় সত্য ওয়াদা। আর ইসতাবশিরুর ব্যাখ্যায় তিনি বলেন, বিশারাহ মানে আনন্দ যা বাশরাহ অর্থাৎ চামড়ায় ফুটে ওঠে। এরপর ৯:১১২ শেষ হয় বাশশির দিয়ে, একই ধাতুর দ্বিতীয় বাব, যার আদেশ নবী ﷺ-কে, আগের আদেশটি ছিল সব মু'মিনকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nine Names and a Waw",
          "bn": "নয়টি নাম, একটি ওয়াও"
        },
        "p": [
          {
            "en": "9:112 gives nine descriptions, and they are carried in fourteen Arabic words before the closing command: at-ta'ibun, al-'abidun, al-hamidun, as-sa'ihun, ar-raki'un, as-sajidun, al-amirun bil-ma'ruf, an-nahun 'an al-munkar, al-hafizun li-hudud Allah. Each is a definite plural participle, a name and not a verb, so the verse is not issuing orders here; it is reading out a roll. Because the seventh and eighth stand as the settled pair of enjoining right and forbidding wrong, a reader who takes that pair as a single item counts eight.",
            "bn": "৯:১১২ নয়টি পরিচয় দেয়, আর শেষ আদেশের আগে সেগুলো ধরা আছে চৌদ্দটি আরবি শব্দে: আত-তাইবূন, আল-আবিদূন, আল-হামিদূন, আস-সাইহূন, আর-রাকিঊন, আস-সাজিদূন, আল-আমিরূন বিল-মা'রূফ, আন-নাহূন আনিল-মুনকার, আল-হাফিযূন লিহুদূদিল্লাহ। প্রতিটিই নির্দিষ্ট বহুবচন কর্তৃবাচক বিশেষ্য, নাম, ক্রিয়া নয়। তাই আয়াত এখানে হুকুম দিচ্ছে না, নাম ডাকছে। সপ্তম আর অষ্টম পরিচয় দুটি সৎকাজের আদেশ আর মন্দ থেকে নিষেধের বাঁধা জোড়া, তাই যে পাঠক ওই জোড়াকে একটি বিষয় ধরেন তিনি আটটি গোনেন।"
          },
          {
            "en": "Something happens to the conjunction partway down. The first seven names run on with no waw at all; it appears at the eighth, an-nahun, and again at the ninth. Al-Qurtubi gathers the explanations offered for that. Arabic simply does this, as in the Arabic of 40:3, where the second of the divine names carries a waw and the others do not. The forbidder of wrong is almost never named apart from the enjoiner of right, so the bound pair pulls the conjunction in. And this is the waw of the eighth, seven being a complete number among the Arabs, which al-Qurtubi calls the dialect of Quraysh.",
            "bn": "তালিকার মাঝপথে সংযোজকটি নিয়ে একটা ঘটনা ঘটে। প্রথম সাতটি নাম চলে যায় কোনো ওয়াও ছাড়াই। ওয়াও আসে অষ্টমটিতে, আন-নাহূন-এ, তারপর আবার নবমটিতে। আল-কুরতুবী এ নিয়ে দেওয়া ব্যাখ্যাগুলো একত্র করেন। এক, আরবি ভাষায় এমন হয়েই থাকে, যেমন ৪০:৩ আয়াতের আরবিতে আল্লাহর গুণগুলোর মধ্যে কেবল দ্বিতীয়টিতে ওয়াও আছে, বাকিগুলোতে নেই। দুই, মন্দ থেকে নিষেধকারীর নাম সৎকাজের আদেশকারী থেকে আলাদা করে প্রায় বলাই হয় না, তাই বাঁধা জোড়াটিই সংযোজক টেনে আনে। আর তিন, এটি অষ্টমের ওয়াও, কারণ আরবদের কাছে সাতটি সংখ্যাই পূর্ণ; আল-কুরতুবী এটিকে বলেন কুরাইশের ভাষা।"
          },
          {
            "en": "As-sa'ihun is the name that divided the commentators. At-Tabari settles on the fasting ones and fills his page with reports to that effect, from Ibn Mas'ud (RA), Ibn Abbas (RA), Mujahid, al-Hasan and ad-Dahhak, and from A'ishah (RA), whose words he gives with a chain: the siyahah of this ummah is fasting. Ibn Kathir reads it the same way, calling fasting among the best of actions because it abstains from the delights of food, drink and intercourse, and pointing to 66:5, where the same participle stands among the qualities named there. Sufyan ibn 'Uyaynah, quoted by al-Qurtubi and al-Baghawi, gives that very reason for the name.",
            "bn": "আস-সাইহূন নামটিই তাফসীরকারদের ভাগ করে দিয়েছে। আত-তাবারী রোজাদারদের কথাতেই স্থির হন, আর নিজের পাতা ভরে ফেলেন সেই মর্মের বর্ণনায়, যেগুলো এসেছে ইবনু মাসঊদ (রাঃ), ইবনু আব্বাস (রাঃ), মুজাহিদ, আল-হাসান ও আদ-দাহহাক থেকে, আর আয়িশা (রাঃ) থেকে, যাঁর কথাটি তিনি সনদসহ দেন, এই উম্মতের সিয়াহা হলো রোজা। ইবনু কাসীরও একই পাঠ নেন; তিনি বলেন রোজা সর্বোত্তম আমলগুলোর একটি, কারণ এতে খাদ্য, পানীয় আর সহবাসের স্বাদ ছেড়ে থাকা হয়। তিনি ইঙ্গিত করেন ৬৬:৫ আয়াতের দিকে, যেখানে একই শব্দটি সেখানকার গুণাবলির মধ্যেই আছে। সুফিয়ান ইবনু উয়াইনা, যাঁকে আল-কুরতুবী ও আল-বাগাভী উদ্ধৃত করেন, নামটির এই কারণই দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where As-Sa'di Parts",
          "bn": "সা'দী যেখানে আলাদা হন"
        },
        "p": [
          {
            "en": "As-Sa'di does not take the fasting reading and he says so outright. Siyahah has been interpreted as fasting, he writes, or as travelling in search of knowledge, and it has been interpreted as the journeying of the heart in knowing Allah and loving Him and turning to Him always. Then comes his own verdict, that the correct view is that what is meant by siyahah is travel in acts of nearness, such as hajj, umrah, striving, seeking knowledge, joining ties with relatives and the like.",
            "bn": "সা'দী রোজার পাঠটি নেন না, আর সেটা তিনি সোজাসুজিই বলেন। তিনি লেখেন, সিয়াহার ব্যাখ্যা করা হয়েছে রোজা হিসেবে, কিংবা ইলম অন্বেষণে সফর হিসেবে; আর ব্যাখ্যা করা হয়েছে আল্লাহকে জানা, তাঁকে ভালোবাসা আর সর্বদা তাঁর দিকে ফিরে থাকায় অন্তরের সফর হিসেবেও। এরপর আসে তাঁর নিজের রায়, সহীহ কথা হলো সিয়াহা মানে নৈকট্যের কাজে সফর, যেমন হজ, উমরা, জিহাদ, ইলম অন্বেষণ, আত্মীয়দের সঙ্গে সম্পর্ক রাখা আর এ ধরনের কাজ।"
          },
          {
            "en": "On the ninth name as-Sa'di asks more than the translation suggests. Those who observe the limits of Allah do it, he says, by learning the limits of what Allah sent down upon His Messenger ﷺ, and what falls inside the commands and the prohibitions. Observing a boundary, on that reading, begins as study rather than as restraint, because nobody keeps inside a line whose position he has never troubled to find out.",
            "bn": "নবম নামটির ব্যাপারে সা'দী অনুবাদ যা বোঝায় তার চেয়ে বেশি চান। তিনি বলেন, আল্লাহর সীমা রক্ষাকারীরা সেটা করে আল্লাহ তাঁর রাসূলের ﷺ উপর যা নামিয়েছেন তার সীমা শিখে নিয়ে, আর আদেশ-নিষেধের ভেতরে কী কী পড়ে তা জেনে নিয়ে। এ পাঠে সীমা রক্ষা করা শুরু হয় নিজেকে সামলানো দিয়ে নয়, পড়াশোনা দিয়ে; কারণ যে দাগের জায়গাটা কোথায় তা জানার কষ্টই কেউ কখনো করেনি, সে ওই দাগের ভেতরে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "He Bought What He Owns",
          "bn": "তিনি কিনলেন নিজেরই জিনিস"
        },
        "p": [
          {
            "en": "Ibn Kathir names the strangest feature of the transaction and does not soften it. This demonstrates Allah's favour, generosity and bounty, he writes, for He has accepted the good that He already owns and bestowed, as a price from His faithful servants. The seller hands the buyer back the buyer's own property, and the buyer sets the price. Al-Hasan al-Basri and Qatadah are quoted on what that does to the seller: by Allah, Allah has purchased them and raised their worth.",
            "bn": "এ লেনদেনের সবচেয়ে অন্যরকম দিকটার নাম নেন ইবনু কাসীর, আর সেটা তিনি নরম করেন না। তিনি লেখেন, এতে প্রকাশ পায় আল্লাহর অনুগ্রহ, উদারতা আর দান; কারণ যা তাঁরই মালিকানার আর তাঁরই দেওয়া, সেই ভালো জিনিসটাকেই তিনি নিজের বিশ্বস্ত বান্দাদের কাছ থেকে দাম হিসেবে কবুল করেছেন। বিক্রেতা ক্রেতার হাতে ফিরিয়ে দেয় ক্রেতার নিজেরই সম্পত্তি, আর দাম ঠিক করেন ক্রেতাই। বিক্রেতার উপর এর কী প্রভাব পড়ে, সে ব্যাপারে হাসান বসরী আর কাতাদা থেকে উদ্ধৃত হয়: আল্লাহর কসম, আল্লাহ তাদের কিনে নিয়েছেন আর তাদের দাম বাড়িয়ে দিয়েছেন।"
          },
          {
            "en": "Ibn Kathir then carries a line from Shimr ibn Atiyyah that turns the verse from a description of fighters into a statement about everybody. There is not a Muslim, he said, but has upon his neck a sale that he must conduct with Allah; he either fulfils its terms or dies without doing so, and he recited this verse after saying it. On that reading the contract is not being offered to volunteers. It is already on the neck, and the only open question is whether it gets discharged.",
            "bn": "এরপর ইবনু কাসীর আনেন শিমর ইবনু আতিয়্যার একটি কথা, যা আয়াতটিকে যোদ্ধাদের বর্ণনা থেকে বদলে দেয় সবার সম্পর্কে একটি বক্তব্যে। তিনি বলেছেন, এমন কোনো মুসলিম নেই যার গর্দানে আল্লাহর সঙ্গে সম্পন্ন করার মতো একটি সওদা নেই; সে হয় তার শর্ত পূরণ করে, নয় সেটা না করেই মরে যায়; আর কথাটা বলার পর তিনি এ আয়াতটিই তিলাওয়াত করেছিলেন। এ পাঠে চুক্তিটি স্বেচ্ছাসেবীদের কাছে প্রস্তাব করা হচ্ছে না। সেটা গর্দানে আগেই আছে, আর খোলা প্রশ্ন কেবল একটাই, সেটা শোধ হচ্ছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Undertaking in Bukhari",
          "bn": "বুখারীতে সেই জিম্মাদারি"
        },
        "p": [
          {
            "en": "The hadith the commentators attach here answers the question a buyer's promise raises, which is what happens if the seller lives. Sahih al-Bukhari 36 has from Abu Hurayrah (RA) that Allah has undertaken for whoever goes out in His path, nothing making him go out but striving in His cause and belief in His messengers, that He will admit him to Paradise if He takes his soul, or return him to the home he left with a reward or with booty. Ibn Kathir cites it as standing in the Two Sahihs.",
            "bn": "মুফাসসিরগণ এখানে যে হাদিসটি জোড়েন, সেটি জবাব দেয় ক্রেতার ওয়াদা থেকে যে প্রশ্ন ওঠে তার, অর্থাৎ বিক্রেতা বেঁচে গেলে কী হবে। সহীহ বুখারীর ৩৬ নম্বরে আবূ হুরাইরা (রাঃ) থেকে আছে, আল্লাহ জিম্মাদারি নিয়েছেন তার, যে তাঁর পথে বেরিয়েছে আর যাকে বের করেছে কেবল তাঁর পথে জিহাদ আর তাঁর রাসূলদের প্রতি বিশ্বাস; তিনি তার জান নিয়ে নিলে তাকে জান্নাতে ঢোকাবেন, নয়তো যে ঘর থেকে সে বেরিয়েছিল সেখানেই তাকে ফিরিয়ে দেবেন প্রতিদান নিয়ে বা গনীমত নিয়ে। ইবনু কাসীর এটিকে উদ্ধৃত করেন দুই সহীহতে থাকা হাদিস হিসেবে।"
          },
          {
            "en": "The narration matters for the shape of the deal rather than the size of the reward. A sale paid only at death would leave a survivor holding nothing; the hadith says he is sent home with something in hand either way. And it states the condition the verse leaves implicit, that nothing drove him out except the striving and the belief, which puts the motive inside the contract rather than alongside it.",
            "bn": "বর্ণনাটির দাম পুরস্কারের আকারের জন্য নয়, চুক্তির আকারের জন্য। কেবল মরণের সময় দাম মেলে এমন সওদায় বেঁচে যাওয়া লোকের হাতে কিছুই থাকত না; হাদিস বলে, দুই অবস্থাতেই তাকে হাতে কিছু নিয়েই ঘরে পাঠানো হয়। আর সেটি সেই শর্তটিও বলে দেয় যা আয়াত না বলেই রাখে, তাকে বের করেছে কেবল ওই জিহাদ আর ওই বিশ্বাস; আর এতে নিয়তটা চুক্তির পাশে নয়, চুক্তির ভেতরেই বসে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Books, One Promise",
          "bn": "তিন কিতাব, এক ওয়াদা"
        },
        "p": [
          {
            "en": "The verse does not leave its promise resting on one revelation. It is a promise binding upon Him, truly, in the Torah and the Gospel and the Quran. As-Sa'di reads that list as an argument rather than as decoration: these are the noblest of the Books that have come to the world, and the most complete of the messengers brought them, those of firm resolve, and all of them agreed upon this truthful promise. The point being made is corroboration.",
            "bn": "আয়াত নিজের ওয়াদাকে একটিমাত্র ওহির উপর দাঁড়িয়ে থাকতে দেয় না। এটি তাঁর উপর বর্তানো সত্য ওয়াদা, তাওরাতে, ইনজীলে আর কুরআনে। সা'দী ওই তালিকাটিকে পড়েন সাজসজ্জা হিসেবে নয়, একটি দলিল হিসেবে: এগুলোই দুনিয়ায় আসা কিতাবগুলোর মধ্যে সবচেয়ে সম্মানিত; আর এগুলো এনেছেন রাসূলদের মধ্যে সবচেয়ে পূর্ণ যাঁরা, দৃঢ় সংকল্পের অধিকারীরা; আর সবগুলোই এ সত্য ওয়াদার উপর একমত হয়েছে। যে কথাটা এখানে বলা হচ্ছে তা হলো সাক্ষ্যের মিল।"
          },
          {
            "en": "Then the question that follows it: and who is truer to his covenant than Allah. As-Sa'di reads the command after it as addressed to people already holding up their end, so rejoice, O believers who are keeping to the terms on which Allah made you His promise, in your sale that you contracted. And he draws a second purpose out of the wording, that you rejoice at it and that some of you give the good tidings to others and urge one another on. The gladness is meant to travel.",
            "bn": "এরপর আসে প্রশ্ন: আর আল্লাহর চেয়ে বেশি অঙ্গীকার রক্ষাকারী কে? সা'দী এর পরের হুকুমটিকে পড়েন তাদের উদ্দেশে বলা কথা হিসেবে, যারা ইতিমধ্যেই নিজেদের দিকটা পালন করছে: কাজেই হে মু'মিনগণ, আল্লাহ যে শর্তে তোমাদের ওয়াদা দিয়েছেন, সে শর্ত যারা পালন করছ, তোমরা যে সওদা করেছ তা নিয়ে আনন্দিত হও। আর তিনি শব্দগুলো থেকে দ্বিতীয় একটি উদ্দেশ্যও বের করেন: তোমরা যেন এতে খুশি হও, আর একে অন্যকে সুসংবাদ দাও, একে অন্যকে উৎসাহ দাও। এ আনন্দ ছড়িয়ে দেওয়ার জন্যই।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses on the Same Sale",
          "bn": "একই সওদা নিয়ে আয়াত"
        },
        "p": [
          {
            "en": "61:10-11 puts the identical transaction as a question and then answers it in terms anybody can act on: shall I guide you to a trade that will save you from a painful punishment — that you believe in Allah and His Messenger ﷺ and strive in the cause of Allah with your wealth and your lives. The same two goods are named, the same word for trade is used, and the price there is rescue rather than a garden. 48:10 gives the pledge from the other end, that those who pledge to him are pledging to Allah.",
            "bn": "৬১:১০-১১ আয়াত এই একই লেনদেনকে রাখে প্রশ্ন হিসেবে, তারপর জবাব দেয় এমন কথায় যা নিয়ে যে কেউ কাজ করতে পারে: আমি কি তোমাদের এমন এক ব্যবসার সন্ধান দেব যা তোমাদের যন্ত্রণাদায়ক শাস্তি থেকে বাঁচাবে; তা এই যে তোমরা আল্লাহ আর তাঁর রাসূলের ﷺ প্রতি ঈমান আনবে আর নিজেদের মাল আর জান দিয়ে আল্লাহর পথে জিহাদ করবে। একই দুটি পণ্যের নাম আসে, ব্যবসার একই শব্দ ব্যবহার হয়, আর ওখানে দামটা কোনো জান্নাত নয়, বাঁচানো। ৪৮:১০ আয়াত অঙ্গীকারটা দেয় অন্য প্রান্ত থেকে, যারা তাঁর কাছে বাইআত করে তারা আসলে আল্লাহর কাছেই বাইআত করে।"
          },
          {
            "en": "66:5 carries the same participle the third section weighed, listed among the qualities of women better than the ones being addressed, which is where Ibn Kathir goes for his reading of it. And 9:100 stands earlier in this same surah, promising the forerunners of the Muhajireen and the Ansar gardens beneath which rivers flow and calling that the great attainment, the very phrase 9:111 ends on. The surah pays the same wage twice, once to the first-comers and once to anyone who closes this sale.",
            "bn": "তৃতীয় অংশে যে শব্দটি নিয়ে আলোচনা হয়েছে, সেটিই আছে ৬৬:৫ আয়াতে, যাদের সম্বোধন করা হচ্ছে তাদের চেয়ে উত্তম নারীদের গুণের তালিকায়; ইবনু কাসীর এই শব্দের ব্যাখ্যায় সেখানেই যান। আর এই সূরারই আগের দিকে ৯:১০০ আয়াত মুহাজির ও আনসারদের অগ্রগামীদের এমন জান্নাতের ওয়াদা দেয়, যার নিচ দিয়ে নদী বয়ে যায়, আর একে বলে মহাসাফল্য। ৯:১১১ আয়াতও ঠিক এই কথাতেই শেষ হয়। সূরা একই মজুরি দুবার দেয়: একবার প্রথম দিকের লোকদের, আর একবার যে-ই এ সওদা সম্পন্ন করে তাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Paying in Instalments",
          "bn": "কিস্তিতে দাম শোধ"
        },
        "p": [
          {
            "en": "The practical force of the pair is in the order the two verses come in. A reader who meets 9:111 alone is left with a transaction he may feel he has no way of entering, since the middle of the verse is about killing and being killed. Then 9:112 names the sellers, and not one of the nine names is a battlefield. Repenting, worshipping, praising, journeying for a good purpose, bowing, prostrating, calling to good, warning against wrong, and keeping inside what Allah drew.",
            "bn": "এ জোড়াটির কাজের জোর দুটি আয়াত যে ক্রমে আসে তার ভেতরেই। যে পাঠক ৯:১১১ আয়াতকে একা পান, তাঁর হাতে থাকে এমন এক লেনদেন যেখানে ঢোকার পথ তিনি নিজের জন্য দেখতে না-ও পারেন, কারণ আয়াতের মাঝখানটা হত্যা করা আর নিহত হওয়া নিয়ে। এরপর ৯:১১২ আয়াত বিক্রেতাদের নাম বলে দেয়, আর নয়টি নামের একটিও যুদ্ধের মাঠ নয়। তওবা করা, ইবাদত করা, প্রশংসা করা, ভালো উদ্দেশ্যে সফর করা, রুকু করা, সিজদা করা, ভালোর দিকে ডাকা, মন্দ থেকে সাবধান করা, আর আল্লাহ যে দাগ টেনেছেন তার ভেতরে থাকা।"
          },
          {
            "en": "Shimr ibn Atiyyah's line is the one to carry away, because it removes the option of treating this as somebody else's contract. The sale is already on the neck; what the second verse supplies is the schedule of payments. And as-Sa'di's gloss of the first name keeps the schedule open at every point, since the repentant are those who cling to repentance at all times and from all evil deeds, which is a description of a person who keeps returning rather than one who never left.",
            "bn": "সঙ্গে নেওয়ার মতো কথাটি শিমর ইবনু আতিয়্যারই, কারণ সেটি এ চুক্তিকে অন্য কারও চুক্তি ভেবে সরিয়ে রাখার সুযোগটা কেড়ে নেয়। সওদা গর্দানে আগেই আছে; দ্বিতীয় আয়াত যা দেয় তা হলো কিস্তির তালিকা। আর প্রথম নামটির উপর সা'দীর ব্যাখ্যা সেই তালিকাটা প্রতিটি জায়গায় খোলা রেখে দেয়, কারণ তওবাকারীরা তারাই যারা সব সময়েই আর সব গুনাহ থেকেই তওবা আঁকড়ে থাকে; আর এ বর্ণনা এমন লোকের, যে বারবার ফিরে আসে, এমন লোকের নয় যে কখনো সরেই যায়নি।"
          }
        ]
      }
    ]
  },
  "9:113": {
    "sections": [
      {
        "h": {
          "en": "A Limit After the Sale",
          "bn": "বেচাকেনার পরে এক সীমারেখা"
        },
        "p": [
          {
            "en": "Ma kana lin-nabiyyi wa-alladhina amanu an yastaghfiru lil-mushrikin: it is not for the Prophet ﷺ and those who believe to ask forgiveness for the idolaters. The verse follows the sale of 9:111 and the nine qualities of 9:112, the last of which is guarding the limits of Allah. Here a limit of that kind is named, and it falls in the most tender place: wa-law kanu uli qurba, even if they were near of kin. Ma'arif al-Qur'an notes that the surah's earlier commands of withdrawal concern this world, while this command concerns the next, much as 9:84 had barred the funeral prayer over the hypocrites.",
            "bn": "মা কানা লিন-নাবিয়্যি ওয়াল্লাযীনা আমানূ আঁই ইয়াসতাগফিরূ লিল-মুশরিকীন: নবী ﷺ ও মুমিনদের জন্য মুশরিকদের মাগফিরাত চাওয়া শোভা পায় না। আয়াতটি এসেছে ৯:১১১-এর বেচাকেনা আর ৯:১১২-এর নয়টি গুণের ঠিক পরে। সেই গুণগুলোর শেষটি হলো আল্লাহর সীমারেখা রক্ষা করা। এখানে তেমনই এক সীমার নাম এল, আর তা পড়ল সবচেয়ে কোমল জায়গায়: ওয়া লাও কানূ উলী কুরবা, তারা নিকটাত্মীয় হলেও। মাআরিফুল কুরআন বলে, সূরার আগের সম্পর্কচ্ছেদের হুকুমগুলো দুনিয়ার জীবন নিয়ে। এ হুকুম আখিরাত নিয়ে, যেমন ৯:৮৪ মুনাফিকদের জানাযা পড়তে নিষেধ করেছিল।"
          },
          {
            "en": "Al-Qurtubi reports that the scholars of meaning find ma kana used in the Qur'an in two ways. One is plain negation, as in 27:60, it was not for you to make its trees grow, and 3:145, no soul may die except by Allah's leave. The other carries the sense of prohibition, as in 33:53, it is not for you to harm the Messenger of Allah, and he places this verse in that second group. At-Tabari glosses it as ma kana yanbaghi, it was not proper, and as-Sa'di as ma yaliqu wa-la yahsunu, it neither befits nor becomes them.",
            "bn": "কুরতুবী অর্থবিদ আলেমদের সূত্রে জানান, কুরআনে মা কানা দুইভাবে আসে। একটি সাধারণ না-বাচক, যেমন ২৭:৬০: তার গাছ জন্মানো তোমাদের সাধ্যে ছিল না। কিংবা ৩:১৪৫: আল্লাহর অনুমতি ছাড়া কোনো প্রাণের মৃত্যু হয় না। অন্যটির ভেতরে থাকে নিষেধের অর্থ, যেমন ৩৩:৫৩: আল্লাহর রাসূলকে কষ্ট দেওয়া তোমাদের জন্য সংগত নয়। এ আয়াতকে তিনি দ্বিতীয় দলে রাখেন। তাবারী এর ব্যাখ্যা দেন মা কানা ইয়ামবাগী দিয়ে, অর্থাৎ উচিত ছিল না। আর সা'দী বলেন মা ইয়ালীকু ওয়া লা ইয়াহসুনু: তাদের সাজে না, তাদের জন্য ভালোও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for What Will Not Be",
          "bn": "যা হবে না, তা চাওয়া"
        },
        "p": [
          {
            "en": "At-Tabari takes the words one at a time. An yastaghfiru means to call for forgiveness; uli qurba means those bound to them by kinship. Then he reads the condition, min ba'di ma tabayyana lahum annahum ashab al-jahim, as after they had died on their shirk and the worship of idols, so that it had become clear they were people of the Fire. His reason is short: Allah has decreed that He will not forgive an idolater, so the believers ought not to ask their Lord to do what they already know He will not do.",
            "bn": "তাবারী শব্দগুলো একটা একটা করে খোলেন। আঁই ইয়াসতাগফিরূ মানে মাগফিরাতের জন্য দোয়া করা, আর উলী কুরবা মানে যাদের সঙ্গে আত্মীয়তার বাঁধন আছে। তারপর শর্তটা, মিম বা'দি মা তাবাইয়ানা লাহুম আন্নাহুম আসহাবুল জাহীম। তাঁর ব্যাখ্যায় এর মানে, শিরক আর মূর্তিপূজার উপর তাদের মৃত্যু হয়ে যাওয়ার পর, যখন স্পষ্ট হয়ে গেছে তারা জাহান্নামী। কারণটাও তিনি অল্প কথায় দেন। আল্লাহ ফয়সালা করে রেখেছেন, কোনো মুশরিককে তিনি ক্ষমা করবেন না। তাই যা তিনি করবেন না বলে মুমিনরা জানে, তা রবের কাছে চাওয়া তাদের উচিত নয়।"
          },
          {
            "en": "The Muyassar keeps the same line, after they died on their shirk, and adds two verses as its ground: inna Allaha la yaghfiru an yushraka bihi, Allah does not forgive that partners be associated with Him (4:48), and whoever associates partners with Allah, Allah has forbidden Paradise to him (5:72). As-Sa'di widens the condition slightly: when they died on shirk, or it was known that they would die on it. Then, he says, the word of punishment is due on them, and neither the intercession of intercessors nor the forgiveness-seeking of those who seek it will benefit them.",
            "bn": "মুয়াসসারও একই পথে চলে: শিরকের উপর তাদের মৃত্যুর পর। সঙ্গে দলিল হিসেবে আনে দুটি আয়াত। একটি ইন্নাল্লাহা লা ইয়াগফিরু আঁই ইউশরাকা বিহী, আল্লাহ তাঁর সঙ্গে শরিক করার গুনাহ ক্ষমা করেন না (৪:৪৮)। অন্যটি, যে আল্লাহর সঙ্গে শরিক করে, আল্লাহ তার জন্য জান্নাত হারাম করে দিয়েছেন (৫:৭২)। সা'দী শর্তটা একটু বিস্তৃত করেন: যখন তারা শিরকের উপর মারা গেছে, কিংবা জানা গেছে যে তারা শিরকের উপরই মারা যাবে। তাঁর ভাষায়, তখন তাদের উপর আযাবের ফয়সালা অবধারিত হয়ে যায়। সুপারিশকারীর সুপারিশ বা ইস্তিগফারকারীর ইস্তিগফার, কোনোটাই আর তাদের কাজে আসে না।"
          },
          {
            "en": "As-Sa'di then gives a second reason, which looks at the one asking rather than the one asked for. The Prophet ﷺ and the believers with him are to agree with their Lord in what pleases Him and what angers Him, to befriend whom Allah befriends and oppose whom He opposes. Asking forgiveness for someone it has become clear is of the people of the Fire runs against that agreement. His two reasons thus look in two directions: at the dead, whom such a prayer no longer benefits, and at the believer, whose heart is to stay with its Lord's judgment.",
            "bn": "এরপর সা'দী দ্বিতীয় একটি কারণ দেন। এবার তাঁর নজর যার জন্য চাওয়া হচ্ছে তার দিকে নয়, যে চাইছে তার দিকে। নবী ﷺ ও তাঁর সঙ্গের মুমিনদের কর্তব্য রবের সন্তুষ্টি আর অসন্তুষ্টিতে তাঁর সঙ্গে একমত থাকা। আল্লাহ যাকে বন্ধু বানান তাকে বন্ধু ভাবা, আর যার বিরোধিতা করেন তার বিরোধিতা করা। যে জাহান্নামী বলে স্পষ্ট হয়ে গেছে, তার জন্য ইস্তিগফার এই একমত থাকার বিপরীত। তাঁর দুই কারণ তাই দুই দিকে তাকায়। একদিকে মৃত ব্যক্তি, যার কাছে এমন দোয়া আর কোনো উপকার পৌঁছায় না। অন্যদিকে মুমিন নিজে, যার হৃদয়কে রবের ফয়সালার সঙ্গেই থাকতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "At an Uncle's Deathbed",
          "bn": "চাচার শেষ শয্যার পাশে"
        },
        "p": [
          {
            "en": "The occasion is disputed, and at-Tabari opens it that way: the people of interpretation differed over the cause for which this verse came down. Some said it concerned Abu Talib, the Prophet's uncle, because the Prophet ﷺ wished to ask forgiveness for him after his death and Allah forbade it. At-Tabari, al-Qurtubi, al-Baghawi and Ibn Kathir all bring the same report for this view, from Sa'id ibn al-Musayyab from his father, and Ibn Kathir notes that both Sahihs record it. Al-Bukhari's wording (4675) is the one given here.",
            "bn": "নাযিলের উপলক্ষ নিয়ে মতভেদ আছে, তাবারী শুরুতেই তা জানিয়ে দেন: কোন কারণে আয়াতটি নাযিল হয়েছে, সে বিষয়ে তাফসীরকারেরা ভিন্ন মত দিয়েছেন। কেউ বলেছেন, এটি নবী ﷺ-এর চাচা আবু তালিব প্রসঙ্গে। নবী ﷺ তাঁর মৃত্যুর পর তাঁর জন্য মাগফিরাত চাইতে চেয়েছিলেন, আর আল্লাহ তা নিষেধ করলেন। এ মতের পক্ষে তাবারী, কুরতুবী, বাগাভী ও ইবন কাসীর সবাই একই বর্ণনা আনেন, সাঈদ ইবনুল মুসাইয়্যিব তাঁর পিতার সূত্রে। ইবন কাসীর জানান, দুই সহীহ গ্রন্থেই এটি আছে। এখানে বুখারীর (৪৬৭৫) শব্দগুলো দেওয়া হলো।"
          },
          {
            "en": "Al-Musayyab narrated: When Abu Talib's death approached, the Prophet ﷺ went to him while Abu Jahl and 'Abdullah ibn Abi Umayya were present with him. The Prophet ﷺ said, \"O uncle, say: None has the right to be worshipped except Allah, so that I may argue for your case with it before Allah.\" Abu Jahl and 'Abdullah ibn Abi Umayya said, \"O Abu Talib! Do you want to renounce 'Abd al-Muttalib's religion?\" Then the Prophet ﷺ said, \"I will keep on asking forgiveness for you unless I am forbidden to do so.\" Then this verse, 9:113, was revealed.",
            "bn": "মুসাইয়্যিব বর্ণনা করেন: আবু তালিবের মৃত্যু যখন ঘনিয়ে এল, নবী ﷺ তাঁর কাছে গেলেন। তখন সেখানে আবু জাহল ও আবদুল্লাহ ইবন আবী উমাইয়া উপস্থিত ছিল। নবী ﷺ বললেন, \"চাচা, বলুন: আল্লাহ ছাড়া ইবাদতের যোগ্য কেউ নেই। এ কথা দিয়ে আমি আল্লাহর কাছে আপনার পক্ষে যুক্তি দেখাব।\" আবু জাহল ও আবদুল্লাহ ইবন আবী উমাইয়া বলল, \"আবু তালিব, আপনি কি আবদুল মুত্তালিবের ধর্ম ছেড়ে দিতে চান?\" তখন নবী ﷺ বললেন, \"যতক্ষণ আমাকে নিষেধ করা না হয়, আমি আপনার জন্য মাগফিরাত চাইতেই থাকব।\" তারপর নাযিল হলো এই আয়াত, ৯:১১৩।"
          },
          {
            "en": "Several of the tafsirs' versions carry more than al-Bukhari's lines here: the Prophet ﷺ kept repeating the offer, and at-Tabari's, al-Qurtubi's and Ibn Kathir's versions add that 28:56, you do not guide whom you love, came down about Abu Talib. Ma'arif al-Qur'an recalls that he supported and protected his nephew all his life and would not heed his clan against him. What the reports set down is care kept up to the last breath and an oath to keep asking. This page adds nothing to them about any person's end.",
            "bn": "তাফসীরগুলোর কয়েকটি বর্ণনায় বুখারীর এই লাইনগুলোর চেয়ে বেশি কথা আছে। নবী ﷺ বারবার প্রস্তাবটা দিয়ে যাচ্ছিলেন। তাবারী, কুরতুবী ও ইবন কাসীরের বর্ণনায় আরও আছে, আবু তালিবের ব্যাপারে নাযিল হয়েছিল ২৮:৫৬: আপনি যাকে ভালোবাসেন তাকে হিদায়াত দিতে পারেন না। মাআরিফুল কুরআন স্মরণ করিয়ে দেয়, তিনি সারা জীবন ভাতিজাকে সমর্থন ও রক্ষা করেছেন, তাঁর বিরুদ্ধে নিজ গোত্রের কথা শোনেননি। বর্ণনাগুলো যা লিখে রেখেছে, তা শেষ নিঃশ্বাস পর্যন্ত টিকে থাকা মমতা আর চাইতে থাকার এক কসম। কারও পরিণাম নিয়ে এ লেখা তার সঙ্গে কিছুই যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Late Surah, an Early Death",
          "bn": "শেষের সূরা, আগের মৃত্যু"
        },
        "p": [
          {
            "en": "Al-Qurtubi quotes the same report through Muslim and draws its consequence: on this reading the verse abrogates the Prophet's asking forgiveness for his uncle, for he asked it for him after his death, according to what is narrated outside the Sahih. Then he sets an objection beside it from al-Husayn ibn al-Fadl, who calls this reading far-fetched. The surah, he says, is among the last of the Qur'an to come down, while Abu Talib died in the early vigour of Islam, when the Prophet ﷺ was still in Makkah.",
            "bn": "কুরতুবী একই বর্ণনা মুসলিমের সূত্রে উদ্ধৃত করেন এবং তার ফল টানেন। এই পাঠ অনুযায়ী আয়াতটি চাচার জন্য নবী ﷺ-এর মাগফিরাত চাওয়াকে রহিত করেছে। কারণ সহীহ গ্রন্থের বাইরের বর্ণনা অনুযায়ী, তাঁর মৃত্যুর পরও তিনি তাঁর জন্য মাগফিরাত চেয়েছিলেন। এর পাশেই কুরতুবী রাখেন হুসাইন ইবনুল ফাদলের আপত্তি। তাঁর মতে এ পাঠ দূরবর্তী। তিনি বলেন, সূরাটি কুরআনের সবশেষে নাযিল হওয়া অংশগুলোর একটি। অথচ আবু তালিব মারা গেছেন ইসলামের শুরুর জোয়ারের দিনে, নবী ﷺ তখনো মক্কায়।"
          },
          {
            "en": "Al-Qurtubi does not settle the question in this passage; he records the objection and moves to his next matter. Ibn Kathir and Ma'arif al-Qur'an, for their part, present the deathbed report as the verse's background without raising the gap in years. The article keeps both as they stand: a report in the Sahih that links the verse to Abu Talib, and a named scholar who found the link hard to fit with the surah's late date. The tafsirs bring two other occasions as well, and they come next.",
            "bn": "কুরতুবী এই অংশে প্রশ্নটার মীমাংসা করেন না। আপত্তিটা লিখে রেখে তিনি পরের মাসআলায় চলে যান। ইবন কাসীর ও মাআরিফুল কুরআন আবার মৃত্যুশয্যার বর্ণনাটিকেই আয়াতের পটভূমি হিসেবে পেশ করে, বছরের ব্যবধানের প্রশ্ন তোলে না। এ লেখা দুটোকেই যেমন আছে তেমন রাখছে। একদিকে সহীহ গ্রন্থের এক বর্ণনা, যা আয়াতকে আবু তালিবের সঙ্গে যুক্ত করে। অন্যদিকে নাম-উল্লেখিত এক আলেম, যিনি সূরার শেষ দিকের সময়ের সঙ্গে এই যোগসূত্র মেলাতে কষ্ট পেয়েছেন। তাফসীরগুলো আরও দুটি উপলক্ষের কথা আনে, সেগুলো এর পরে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Permission Asked at a Grave",
          "bn": "কবরের পাশে অনুমতি চাওয়া"
        },
        "p": [
          {
            "en": "A second occasion concerns the Prophet's mother, Amina. Al-Baghawi reports, from Abu Hurayra and Burayda, that when the Prophet ﷺ came to Makkah he went to her grave and stood at it until the sun grew hot, hoping to be given leave to ask forgiveness for her, and the verse came down. Al-Baghawi gives that without a chain of narrators, and then brings a report from Muslim.",
            "bn": "দ্বিতীয় উপলক্ষ নবী ﷺ-এর মা আমিনাকে ঘিরে। বাগাভী আবু হুরায়রা ও বুরাইদার সূত্রে জানান, নবী ﷺ মক্কায় এসে মায়ের কবরের কাছে গেলেন। মাগফিরাত চাওয়ার অনুমতি পাওয়ার আশায় সেখানে দাঁড়িয়ে রইলেন, রোদ তেতে ওঠা পর্যন্ত। তখন আয়াতটি নাযিল হলো। বাগাভী এটি সনদ ছাড়া উল্লেখ করেন, তারপর মুসলিম থেকে একটি বর্ণনা আনেন।"
          },
          {
            "en": "Muslim (976) has it from Abu Hurayra: \"The Prophet ﷺ visited the grave of his mother and he wept, and moved those around him to tears, and said: I sought permission from my Lord to ask forgiveness for her, but it was not granted to me; and I sought permission to visit her grave, and it was granted to me. So visit the graves, for they remind you of death.\"",
            "bn": "মুসলিম (৯৭৬) এটি আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন: \"নবী ﷺ তাঁর মায়ের কবর যিয়ারত করলেন। তিনি কাঁদলেন, আশপাশের সবাইকেও কাঁদালেন। তারপর বললেন: আমি আমার রবের কাছে তাঁর জন্য মাগফিরাত চাওয়ার অনুমতি চেয়েছিলাম, আমাকে অনুমতি দেওয়া হয়নি। তাঁর কবর যিয়ারতের অনুমতি চেয়েছিলাম, তা দেওয়া হয়েছে। অতএব তোমরা কবর যিয়ারত করো, কারণ কবর মৃত্যুর কথা মনে করিয়ে দেয়।\""
          },
          {
            "en": "Muslim's wording does not name this verse. The link to 9:113 comes from narrations in the tafsirs. Ibn Kathir brings one through Ibn Abi Hatim, from Ibn Mas'ud, in which the Prophet ﷺ says he asked leave to pray for her, was refused, and the verse was sent down to him. Another, through at-Tabarani, sets the scene on the return from Tabuk and has Jibril bring 9:114; Ibn Kathir himself calls it a strange report. What the sound text gives is a son's tears, a request declined and a visit allowed, and an instruction drawn from it for everyone: go to the graves, for they remind you of death.",
            "bn": "মুসলিমের শব্দে এ আয়াতের নাম নেই। ৯:১১৩-এর সঙ্গে যোগসূত্রটা এসেছে তাফসীরের বর্ণনাগুলো থেকে। ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন মাসঊদ (রাঃ) থেকে একটি বর্ণনা আনেন। তাতে নবী ﷺ বলেন, তিনি মায়ের জন্য দোয়ার অনুমতি চেয়েছিলেন, পাননি, আর তাঁর উপর আয়াতটি নাযিল হয়েছিল। তাবারানীর সূত্রে আরেকটি বর্ণনা ঘটনাটিকে তাবুক থেকে ফেরার পথে বসায়, সেখানে জিবরীল (আঃ) নিয়ে আসেন ৯:১১৪। ইবন কাসীর নিজেই সেটিকে গরীব, অর্থাৎ অদ্ভুত বর্ণনা বলেছেন। সহীহ বর্ণনা যা দেয় তা হলো এক সন্তানের চোখের পানি, ফিরিয়ে দেওয়া একটি অনুমতি আর মঞ্জুর হওয়া একটি যিয়ারত। আর তা থেকে সবার জন্য একটি নির্দেশ: কবর যিয়ারত করো, কারণ তা মৃত্যুর কথা মনে করিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Did Ibrahim Not Ask?",
          "bn": "ইবরাহীম কি চাননি?"
        },
        "p": [
          {
            "en": "The third occasion has no prophet's household in it, only an ordinary man. At-Tirmidhi (3101) records from 'Ali: \"I heard a man seeking forgiveness for his parents who were idolaters, so I said to him: You seek forgiveness for your parents while they are idolaters? He said: Did Ibrahim not seek forgiveness for his father, and he was an idolater? So I mentioned that to the Prophet ﷺ, and there came down: It is not for the Prophet and those who believe that they should seek forgiveness for the idolaters.\" At-Tirmidhi says: this hadith is hasan.",
            "bn": "তৃতীয় উপলক্ষে কোনো নবী-পরিবার নেই, আছেন একজন সাধারণ মানুষ। তিরমিযী (৩১০১) আলী (রাঃ) থেকে বর্ণনা করেন: \"আমি এক ব্যক্তিকে তার মা-বাবার জন্য মাগফিরাত চাইতে শুনলাম, অথচ তারা ছিল মুশরিক। আমি তাকে বললাম: তোমার মা-বাবা মুশরিক, তবু তুমি তাদের জন্য মাগফিরাত চাইছ? সে বলল: ইবরাহীম কি তাঁর পিতার জন্য মাগফিরাত চাননি, অথচ তাঁর পিতা মুশরিক ছিল? আমি বিষয়টি নবী ﷺ-কে জানালাম। তখন নাযিল হলো: নবী ও মুমিনদের জন্য মুশরিকদের মাগফিরাত চাওয়া সংগত নয়।\" তিরমিযী বলেন: হাদীসটি হাসান।"
          },
          {
            "en": "The same report from 'Ali ends differently elsewhere. An-Nasa'i (2036) closes it with the next verse, 9:114, and al-Baghawi's version closes it with 60:4, the example of Ibrahim except for his word to his father. Ibn Kathir has it through Ahmad, running from this verse to the clause of 9:114 about Ibrahim's dissociation. The man's question is exactly what the next verse takes up: the asking of Ibrahim (AS) was only because of a promise he had made his father, and when it became clear to him that his father was an enemy of Allah, he dissociated himself from him. That verse is its own subject.",
            "bn": "আলী (রাঃ)-এর একই বর্ণনা অন্য জায়গায় ভিন্নভাবে শেষ হয়। নাসাঈ (২০৩৬) এর শেষে আনেন পরের আয়াত ৯:১১৪। বাগাভীর বর্ণনা শেষ হয় ৬০:৪ দিয়ে, যেখানে ইবরাহীম (আঃ)-এর আদর্শের কথা, কেবল পিতার প্রতি তাঁর কথাটি বাদে। ইবন কাসীর এটি আহমাদের সূত্রে আনেন। সেখানে নাযিলের কথা এ আয়াত থেকে শুরু হয়ে চলে ৯:১১৪-এর সেই অংশ পর্যন্ত, যেখানে ইবরাহীম পিতার থেকে সম্পর্ক ছিন্ন করেন। লোকটির প্রশ্নটাই পরের আয়াতের বিষয়। ইবরাহীম (আঃ) মাগফিরাত চেয়েছিলেন কেবল পিতাকে দেওয়া এক প্রতিশ্রুতির কারণে। যখন তাঁর কাছে স্পষ্ট হলো যে পিতা আল্লাহর শত্রু, তিনি তার থেকে সম্পর্ক ছিন্ন করলেন। সে আয়াতের আলোচনা তার নিজের জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "While a Relative Still Lives",
          "bn": "আত্মীয় যতদিন বেঁচে আছেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi raises a question against the verse: at Uhud, with his tooth broken and his face wounded, the Prophet ﷺ is reported to have said, O Allah, forgive my people, for they do not know. His first answer is that the Prophet ﷺ was relating the words of an earlier prophet, and he cites al-Bukhari, who records (3477) from 'Abdullah: \"As if I saw the Prophet ﷺ talking about one of the prophets whose nation had beaten him and caused him to bleed, while he was cleaning the blood off his face and saying: O Allah! Forgive my nation, for they have no knowledge.\"",
            "bn": "কুরতুবী আয়াতের বিপরীতে একটি প্রশ্ন তোলেন। উহুদে যখন নবী ﷺ-এর দাঁত ভেঙে গেল, মুখ আহত হলো, তখন তিনি বলেছিলেন বলে বর্ণিত: হে আল্লাহ, আমার কওমকে ক্ষমা করুন, কারণ তারা জানে না। তাঁর প্রথম জবাব, নবী ﷺ এখানে পূর্ববর্তী এক নবীর কথা বর্ণনা করছিলেন। দলিল হিসেবে তিনি বুখারীর উল্লেখ করেন। বুখারী (৩৪৭৭) আবদুল্লাহ (রাঃ) থেকে বর্ণনা করেন: \"আমি যেন এখনো নবী ﷺ-কে দেখছি, তিনি নবীদের মধ্যে একজনের কথা বলছেন। তাঁর কওম তাঁকে মেরে রক্তাক্ত করেছিল। তিনি মুখ থেকে রক্ত মুছছিলেন আর বলছিলেন: হে আল্লাহ, আমার কওমকে ক্ষমা করুন, কারণ তারা জানে না।\""
          },
          {
            "en": "He gives two more answers. 'Ata' ibn Abi Rabah held that asking forgiveness here means the funeral prayer, which Allah withheld only from the idolaters. The third answer is that asking forgiveness for the living is permitted, because their faith is still hoped for and they can be won with kind words. Many scholars, al-Qurtubi adds, saw no harm in a man praying for his disbelieving parents and asking forgiveness for them while they live. He and Ibn Kathir both carry Ibn 'Abbas: the believers held back from asking for their dead, but were not forbidden to ask for the living until they die.",
            "bn": "কুরতুবী আরও দুটি জবাব দেন। আতা ইবন আবী রাবাহর মতে, এখানে মাগফিরাত চাওয়া মানে জানাযার নামায, যা আল্লাহ কেবল মুশরিকদের থেকে বিরত রেখেছেন। তৃতীয় জবাব হলো, জীবিতদের জন্য মাগফিরাত চাওয়া জায়েয। কারণ তাদের ঈমান আনার আশা এখনো আছে, আর সুন্দর কথায় তাদের মন জয় করা যায়। কুরতুবী আরও জানান, বহু আলেম বলেছেন, কেউ যদি তার কাফির মা-বাবার জন্য তাঁরা বেঁচে থাকতে দোয়া ও ইস্তিগফার করে, তাতে কোনো দোষ নেই। কুরতুবী ও ইবন কাসীর দুজনেই ইবন আব্বাস (রাঃ)-এর কথা আনেন: মুমিনরা তাদের মৃতদের জন্য চাওয়া থেকে বিরত হলো, তবে জীবিতদের জন্য মৃত্যু পর্যন্ত চাইতে তাদের নিষেধ করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict on Anyone's Family",
          "bn": "কারও পরিবারের উপর রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of the Prophet ﷺ and the believers, and of idolaters whose end had become clear; at-Tabari and the Muyassar tie that clarity to their having died on shirk. It describes what it describes and licenses nothing against any living person or community. It gives no one the right to announce the final end of anyone's parents, relatives or neighbours, and no ground for coldness toward a relative of another faith. The reports above concern the people named in them, and this page carries them no further.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ ও মুমিনদের কথা বলে, আর বলে এমন মুশরিকদের কথা, যাদের পরিণাম স্পষ্ট হয়ে গিয়েছিল। তাবারী ও মুয়াসসার সেই স্পষ্টতাকে বেঁধে দেন শিরকের উপর তাদের মৃত্যুর সঙ্গে। আয়াত যা বর্ণনা করে তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। কারও মা-বাবা, আত্মীয় বা প্রতিবেশীর শেষ পরিণাম ঘোষণা করার অধিকার এটি কাউকে দেয় না। ভিন্ন ধর্মের আত্মীয়ের প্রতি রূঢ় হওয়ার কোনো ভিত্তিও দেয় না। ওপরের বর্ণনাগুলো যাদের নাম নিয়েছে, তাদের নিয়েই। এ লেখা সেগুলোকে তার বাইরে টেনে নেয় না।"
          },
          {
            "en": "What the verse leaves open is wide. Ibn Kathir records that when a Jewish man died and his Muslim son did not go out with the bier, Ibn 'Abbas was told and said the son should have walked with him and buried him, and prayed for his good while he lived; once he died, he would leave him to his affair. For the reader the order is clear: company, kindness and prayer for guidance belong to the living, and the end belongs to Allah, who alone knows it.",
            "bn": "আয়াত যা খোলা রাখে, তার পরিসর অনেক বড়। ইবন কাসীর বর্ণনা করেন, এক ইহুদি মারা গেল, তার মুসলিম ছেলে লাশের সঙ্গে বের হলো না। ইবন আব্বাস (রাঃ)-কে জানানো হলে তিনি বললেন, ছেলেটির উচিত ছিল বাবার সঙ্গে হেঁটে যাওয়া, তাকে দাফন করা। আর বাবা যতদিন বেঁচে ছিল, তার কল্যাণের জন্য দোয়া করা। মারা যাওয়ার পর তাকে তার বিষয়ের উপর ছেড়ে দেওয়া। পাঠকের জন্য ক্রমটা তাই পরিষ্কার। সঙ্গ দেওয়া, সদয় আচরণ আর হিদায়াতের দোয়া জীবিতদের প্রাপ্য। আর শেষ পরিণাম আল্লাহর হাতে, তিনিই একমাত্র তা জানেন।"
          }
        ]
      }
    ]
  },
  "9:115": {
    "sections": [
      {
        "h": {
          "en": "A Question the Ban Left",
          "bn": "নিষেধের পর জেগে ওঠা প্রশ্ন"
        },
        "p": [
          {
            "en": "Wa ma kana Allahu li-yudilla qawman ba'da idh hadahum hatta yubayyina lahum ma yattaqun: and Allah would not let a people go astray after He has guided them until He makes clear to them what they should guard against. The verse follows the prohibition of 9:113 on asking forgiveness for the idolaters, and 9:114, which explains why Ibrahim (AS) once asked it for his father and why he stopped. That verse is its own subject. This verse turns to the believers who were listening, and to a question the prohibition had left open.",
            "bn": "ওয়ামা কানাল্লাহু লিইউদিল্লা কাওমান বা'দা ইয হাদাহুম হাত্তা ইউবাইয়িনা লাহুম মা ইয়াত্তাকূন: আল্লাহ কোনো জাতিকে হিদায়াত দেওয়ার পর পথভ্রষ্ট করেন না, যতক্ষণ না তিনি তাদের কাছে স্পষ্ট করে দেন কী থেকে তাদের বেঁচে থাকতে হবে। আয়াতটি এসেছে ৯:১১৩ আয়াতের পরে, যেখানে মুশরিকদের জন্য ইস্তিগফার নিষেধ করা হয়েছে। তার পরেই ৯:১১৪, যা বলে ইবরাহীম (আঃ) কেন একসময় পিতার জন্য ক্ষমা চেয়েছিলেন আর কেন থেমে গেলেন। সে আয়াতের আলোচনা আলাদা। এ আয়াত ফিরে তাকায় শ্রোতা মুমিনদের দিকে, আর সেই প্রশ্নের দিকে, যা নিষেধটি আসার পর তাদের মনে রয়ে গিয়েছিল।"
          },
          {
            "en": "At-Tabari names that question. He reads the verse as spoken to the believers about the forgiveness they had asked for their dead who were idolaters: Allah would not decree misguidance against you for it, after He had provided you with guidance and granted you faith in Him and His Messenger, until He had come forward to you with the prohibition and you had then failed to stop. Before He made His dislike of it clear by forbidding it, He does not judge you astray. Ibn Kathir quotes this passage from him almost word for word.",
            "bn": "প্রশ্নটা কী ছিল, তাবারী তা খুলে বলেন। তাঁর পাঠে আয়াতের সম্বোধন মুমিনদের প্রতি, যারা তাদের মৃত মুশরিক আত্মীয়দের জন্য ক্ষমা চেয়েছিল। আল্লাহ তোমাদের হিদায়াত দিয়েছেন, তাঁর ও তাঁর রাসূলের প্রতি ঈমানের তাওফীক দিয়েছেন। এরপর সে কাজের জন্য তিনি তোমাদের বিরুদ্ধে গোমরাহির ফয়সালা করবেন না, যতক্ষণ না আগে নিষেধ জানিয়ে দেন আর তোমরা তারপরও বিরত না হও। নিষেধ করে নিজের অপছন্দ স্পষ্ট করার আগে তিনি তোমাদের পথভ্রষ্ট বলে রায় দেন না। ইবন কাসীর তাবারীর এ অংশটি প্রায় হুবহু উদ্ধৃত করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict Before a Command",
          "bn": "আদেশের আগে রায় নেই"
        },
        "p": [
          {
            "en": "At-Tabari's reading turns on the verb. Li-yudilla, to send astray, he glosses as li-yaqdiya 'alaykum bi-d-dalal, to pass a judgment of misguidance against you. Al-Baghawi does the same: Allah would not rule you astray for leaving His commands by asking forgiveness for the idolaters, until He had come forward to you with the prohibition. On this reading the verse concerns a verdict, and the moment at which a verdict becomes possible. The root b-y-n also runs through the passage: tabayyana in 9:113, tabayyana again in 9:114, and here yubayyina.",
            "bn": "তাবারীর ব্যাখ্যার ভর ক্রিয়াপদটির উপর। লিইউদিল্লা, অর্থাৎ পথভ্রষ্ট করা, তিনি বোঝান লিইয়াকদিয়া আলাইকুম বিদ্দালাল দিয়ে: তোমাদের বিরুদ্ধে গোমরাহির রায় দেওয়া। বাগাভীও একই পথে যান। তাঁর ভাষায়, মুশরিকদের জন্য ক্ষমা চেয়ে আদেশ ছেড়ে দেওয়ার কারণে আল্লাহ তোমাদের পথভ্রষ্ট সাব্যস্ত করবেন না, যতক্ষণ না আগে নিষেধ জানিয়ে দেন। এ পাঠে আয়াতের বিষয় একটি রায়, আর সেই রায় কখন দেওয়া যায় সেই মুহূর্ত। ব-ই-ন ধাতুটিও পুরো অংশ জুড়ে আছে: ৯:১১৩ আয়াতে তাবাইয়ানা, ৯:১১৪ আয়াতে আবার তাবাইয়ানা, আর এখানে ইউবাইয়িনা।"
          },
          {
            "en": "At-Tabari states the reason as a principle that reaches beyond this occasion: obedience and disobedience come only from one who has been commanded and forbidden. Whoever was neither commanded nor forbidden in a matter is neither obedient nor disobedient in it. Al-Baghawi then states the other half bluntly: when it has been made clear and you do not take it, at that point you deserve misguidance. The excuse covers the time before clarity, and only that time. The verse that consoled the believers about the past binds them from then on.",
            "bn": "কারণটা তাবারী বলেন একটি মূলনীতি আকারে, যা এই এক ঘটনার চেয়ে অনেক দূর পর্যন্ত যায়। আনুগত্য আর নাফরমানি কেবল তার পক্ষেই সম্ভব, যাকে আদেশ ও নিষেধ করা হয়েছে। যে বিষয়ে কাউকে আদেশও করা হয়নি, নিষেধও করা হয়নি, সে বিষয়ে সে অনুগতও নয়, নাফরমানও নয়। বাগাভী এরপর বাকি অর্ধেকটা খোলাখুলি বলে দেন: বিষয়টি স্পষ্ট হওয়ার পরও যদি তোমরা তা গ্রহণ না করো, তখনই তোমরা গোমরাহির উপযুক্ত হবে। ওজর তাই কেবল স্পষ্ট হওয়ার আগের সময়টুকুর জন্য। যে আয়াত অতীত নিয়ে মুমিনদের সান্ত্বনা দিল, সেটাই সামনের দিনের জন্য তাদের বেঁধে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Message Reaches First",
          "bn": "আগে পৌঁছায় বার্তা"
        },
        "p": [
          {
            "en": "Ibn Kathir opens on a wider frame. Allah, he says, is telling of His noble Self and His just judgment: He does not lead a people astray after the message has been conveyed to them, until the proof has been established against them. His witness is 41:17: as for Thamud, We guided them, but they preferred blindness to guidance. The abridged English Ibn Kathir renders that guidance as We showed and made clear to them the path of truth. The guidance came first, and the blindness was something they preferred over it.",
            "bn": "ইবন কাসীর শুরু করেন আরও বড় পরিসর থেকে। তাঁর ভাষায়, আল্লাহ এখানে নিজের মহান সত্তা ও ন্যায়বিচারের কথা জানাচ্ছেন। কোনো জাতির কাছে বার্তা পৌঁছে যাওয়ার পর তিনি তাদের পথভ্রষ্ট করেন না, যতক্ষণ না তাদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হয়। সাক্ষী হিসেবে তিনি আনেন ৪১:১৭ আয়াত: আর সামূদ, আমি তাদের পথ দেখিয়েছিলাম, কিন্তু তারা হিদায়াতের চেয়ে অন্ধত্বকেই বেশি ভালোবাসল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই হিদায়াতের অর্থ করে: আমি তাদের সত্যের পথ দেখিয়েছিলাম ও স্পষ্ট করেছিলাম। হিদায়াত এসেছিল আগে। অন্ধত্ব ছিল তাদের নিজেদের বেছে নেওয়া।"
          },
          {
            "en": "Al-Qurtubi records a linguist's gloss. Abu 'Amr ibn al-'Ala' said hatta yubayyina lahum means until He establishes the argument against them by His command, and cited 17:16: when We intend to destroy a town, We command its affluent ones and they transgress in it. Al-Baghawi brings ad-Dahhak in the same order: Allah would not punish a people until He makes clear to them what they should do and what they should leave. Thamud and that town are the commentators' illustrations; the verses describe what they describe and license nothing against any living person or community.",
            "bn": "কুরতুবী একজন ভাষাবিদের ব্যাখ্যা উল্লেখ করেন। আবু আমর ইবনুল আলা বলেছেন, হাত্তা ইউবাইয়িনা লাহুম মানে যতক্ষণ না তিনি নিজের আদেশ দিয়ে তাদের বিরুদ্ধে যুক্তি প্রতিষ্ঠা করেন। তিনি দলিল দেন ১৭:১৬ আয়াত দিয়ে: যখন আমি কোনো জনপদ ধ্বংস করতে চাই, তখন তার বিত্তশালীদের আদেশ দিই, আর তারা সেখানে অবাধ্যতা করে। বাগাভী একই ক্রমে আনেন দাহহাকের কথা: আল্লাহ কোনো জাতিকে শাস্তি দেন না, যতক্ষণ না তাদের কাছে স্পষ্ট করেন কী করবে আর কী ছাড়বে। সামূদ আর সেই জনপদ তাফসীরকারদের দেওয়া উদাহরণ। আয়াতগুলো যা বর্ণনা করে তা-ই বর্ণনা করে, আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid's Two Widths",
          "bn": "মুজাহিদের দুই পরিসর"
        },
        "p": [
          {
            "en": "The voice these tafsirs quote most on this verse is Mujahid's, and at-Tabari brings his words through four chains, three through Ibn Abi Najih and one through Ibn Jurayj. In its fullest form: Allah's making clear to the believers that they should not ask forgiveness for the idolaters, in particular, and in His making clear His obedience and His disobedience, in general; so do, or leave. Al-Baghawi and Ibn Kathir carry the same saying, and al-Qurtubi gives it with the matter of Ibrahim named as the particular case.",
            "bn": "এই তাফসীরগুলো আয়াতটি নিয়ে সবচেয়ে বেশি উদ্ধৃত করেছে মুজাহিদের কথা। তাবারী তাঁর কথা এনেছেন চারটি সনদে: তিনটি ইবন আবী নাজীহের মাধ্যমে, একটি ইবন জুরাইজের মাধ্যমে। পূর্ণতম রূপে কথাটা এমন: মুমিনদের কাছে আল্লাহর স্পষ্ট করে দেওয়া, বিশেষভাবে এই যে তারা মুশরিকদের জন্য ক্ষমা চাইবে না, আর সাধারণভাবে তাঁর আনুগত্য কী আর নাফরমানি কী, তা স্পষ্ট করে দেওয়া। কাজেই করো, অথবা ছাড়ো। বাগাভী আর ইবন কাসীরও একই কথা এনেছেন। কুরতুবী এনেছেন ইবরাহীমের বিষয়টিকে বিশেষ উদাহরণ হিসেবে উল্লেখ করে।"
          },
          {
            "en": "Mujahid holds the verse at two widths at once. Its occasion is narrow: one prohibition, about one kind of prayer, which the believers had not known before. Its reach is as wide as the religion: every command and prohibition that Allah makes clear falls under the same rule. Read beside at-Tabari's principle, the time before the making clear carries no disobedience, and the time after it is decided by Mujahid's last two verbs, fa-f'alu aw dharu. The abridged English Ibn Kathir renders them more loosely, as either do or suffer.",
            "bn": "মুজাহিদ আয়াতটিকে একসঙ্গে দুই পরিসরে দেখেন। এর উপলক্ষ সংকীর্ণ: একটিমাত্র নিষেধ, একটি নির্দিষ্ট দোয়া নিয়ে, যা মুমিনরা আগে জানত না। কিন্তু এর ব্যাপ্তি গোটা দ্বীনের সমান। আল্লাহ যে আদেশ বা নিষেধই স্পষ্ট করেন, তা একই নিয়মের অধীন। তাবারীর মূলনীতির পাশে রাখলে দাঁড়ায়: স্পষ্ট হওয়ার আগের সময়ে কোনো নাফরমানি নেই। আর পরের সময়ের ফয়সালা মুজাহিদের শেষ দুটি ক্রিয়ায়, ফাফআলূ আও যারূ, করো অথবা ছাড়ো। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কথাটা আরও খোলামেলা অনুবাদ করেছে: হয় করো, নয় ফল ভোগ করো।"
          }
        ]
      },
      {
        "h": {
          "en": "Wine, the Qiblah, the Absent",
          "bn": "মদ, কিবলা আর অনুপস্থিতরা"
        },
        "p": [
          {
            "en": "Two commentators set the verse in a different scene. Al-Qurtubi writes, in the passive form it is narrated and without a chain, that when the prohibition of wine came down and was made strict, people asked the Prophet ﷺ about those who had died while still drinking it, and this verse came down. Al-Baghawi relays a fuller story from Muqatil and al-Kalbi, who say it concerns the abrogated: people who had acted on a ruling that was later replaced. A group came to the Prophet ﷺ and accepted Islam when wine was not yet forbidden and the qiblah had not yet been turned, then went home.",
            "bn": "দুজন তাফসীরকার আয়াতটিকে অন্য এক পটভূমিতে রাখেন। কুরতুবী 'বর্ণিত আছে' বলে, কোনো সনদ ছাড়া, লিখেছেন: মদ হারামের বিধান নাজিল হয়ে যখন কঠোর হলো, তখন লোকেরা নবী ﷺ-কে জিজ্ঞেস করল, যারা মদ পান করা অবস্থায় মারা গেছে তাদের কী হবে। তখন এ আয়াত নাজিল হয়। বাগাভী মুকাতিল ও কালবী থেকে আরও বিস্তারিত একটি কাহিনি আনেন। তাঁদের মতে আয়াতটি রহিত বিধান প্রসঙ্গে, অর্থাৎ যারা এমন বিধানের উপর আমল করেছিল যা পরে বদলে গেছে। একদল লোক নবী ﷺ-এর কাছে এসে ইসলাম গ্রহণ করে। তখনো মদ হারাম হয়নি, কিবলাও কাবার দিকে ফেরানো হয়নি। এরপর তারা নিজেদের লোকদের কাছে ফিরে যায়।"
          },
          {
            "en": "Then wine was forbidden and the qiblah changed, with no news reaching them. Returning to Madinah, they found both changes in place and asked whether, having followed something else, they were now astray. The verse came down, and al-Baghawi glosses it on this reading: Allah would not render void the deeds of a people who had acted on the abrogated ruling until the abrogating ruling had been made clear to them. Neither al-Qurtubi nor al-Baghawi gives a chain for these reports, and neither grades them, so they stay reports about the verse.",
            "bn": "এরপর মদ হারাম হলো, কিবলাও বদলে গেল, কিন্তু খবর তাদের কাছে পৌঁছাল না। পরে মদীনায় ফিরে তারা দেখল দুটো পরিবর্তনই হয়ে গেছে। তারা জানতে চাইল, অন্য কিছু মেনে চলার কারণে তারা কি এখন পথভ্রষ্ট? তখন আয়াতটি নাজিল হয়। এ পাঠে বাগাভীর ব্যাখ্যা: যারা রহিত বিধানের উপর আমল করেছে, রহিতকারী বিধান তাদের কাছে স্পষ্ট হওয়ার আগে আল্লাহ তাদের আমল বাতিল করেন না। কুরতুবী বা বাগাভী কেউই এসব বর্ণনার সনদ দেননি, মানও যাচাই করেননি। তাই এগুলো আয়াত সম্পর্কে বর্ণনা হিসেবেই থাকে, প্রতিষ্ঠিত শানে নুযূল হিসেবে নয়।"
          },
          {
            "en": "None of these tafsirs attaches a sound hadith to this verse. Two reports in al-Bukhari, not linked to it, show the same worry answered elsewhere. Al-Bukhari (40) records from al-Bara' (RA) that some Muslims had died or been killed before the qiblah was changed and they did not know what to say about them, until Allah revealed 2:143: He would never let their faith be lost. Al-Bukhari (4620) records from Anas (RA) that when wine was forbidden, some said men had been killed with it in their stomachs, and 5:93 came down: on those who believe and do good deeds there is no blame for what they ate.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই একে কোনো সহীহ হাদীসের সঙ্গে যুক্ত করেনি। বুখারীর দুটি বর্ণনায় একই দুশ্চিন্তার জবাব এসেছে অন্য আয়াতে, যদিও এই তাফসীরকারদের কেউ সেগুলোকে এ আয়াতের সঙ্গে জোড়েননি। বুখারী (৪০) বারা (রাঃ) থেকে বর্ণনা করেন: কিবলা বদলের আগে কিছু মুসলমান মারা গিয়েছিলেন বা নিহত হয়েছিলেন, তাঁদের ব্যাপারে কী বলা হবে তা কেউ জানত না। তখন আল্লাহ ২:১৪৩ নাজিল করেন, তিনি তোমাদের ঈমান কখনো নষ্ট করবেন না। বুখারী (৪৬২০) আনাস (রাঃ) থেকে বর্ণনা করেন: মদ হারাম হলে কেউ কেউ বলল, অনেকে তো পেটে মদ নিয়েই নিহত হয়েছে। তখন ৫:৯৩ নাজিল হয়: যারা ঈমান এনেছে ও সৎকাজ করেছে, তারা যা খেয়েছে তার জন্য তাদের কোনো দোষ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Completed Gift or a Penalty",
          "bn": "পূর্ণ দান, নাকি শাস্তি"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse first as a promise. When Allah favours a people with guidance and commands them to walk the straight path, He completes His kindness to them and makes clear all that they need and that their necessity calls for, and does not leave them astray, ignorant of the matters of their religion. In this, he says, is proof of the perfection of His mercy, and that His law is sufficient for all that the servants need in the religion's foundations and its branches. The Muyassar says much the same, naming the foundations and the branches.",
            "bn": "সা'দী আয়াতটিকে প্রথমে পড়েন একটি প্রতিশ্রুতি হিসেবে। আল্লাহ যখন কোনো জাতিকে হিদায়াত দিয়ে অনুগ্রহ করেন এবং সরল পথে চলার আদেশ দেন, তখন তিনি তাদের প্রতি নিজের দয়া পূর্ণ করেন। তাদের যা প্রয়োজন, যা না হলে চলে না, সবই স্পষ্ট করে দেন। দ্বীনের বিষয়ে অজ্ঞ করে, পথহারা অবস্থায় তাদের ফেলে রাখেন না। সা'দীর মতে এতে প্রমাণ আছে যে তাঁর রহমত পরিপূর্ণ, আর তাঁর শরীয়ত দ্বীনের মূল ও শাখা, দুই ক্ষেত্রেই বান্দার সব প্রয়োজন মেটায়। মুয়াসসারও প্রায় একই কথা বলে, মূল ও শাখার উল্লেখসহ।"
          },
          {
            "en": "He then gives a second possibility: once Allah has made clear what they should guard against and they do not yield to it, He punishes them with misguidance, in recompense for rejecting the plain truth. This is close to al-Qurtubi's reading: Allah would not place misguidance in their hearts after guidance until He makes clear what they should avoid and they do not avoid it; at that point they deserve to be sent astray. As-Sa'di then closes the question in three words, wa-l-awwal awla: the first is more fitting.",
            "bn": "এরপর সা'দী দ্বিতীয় একটি সম্ভাবনার কথা বলেন। কী থেকে বাঁচতে হবে তা আল্লাহ স্পষ্ট করে দেওয়ার পরও যদি তারা তা না মানে, তবে সুস্পষ্ট সত্য প্রত্যাখ্যানের প্রতিফল হিসেবে তিনি তাদের গোমরাহিতে ফেলে শাস্তি দেন। কুরতুবীর ব্যাখ্যা এর কাছাকাছি। আল্লাহ হিদায়াতের পর কারও অন্তরে গোমরাহি ঢেলে দেন না, যতক্ষণ না স্পষ্ট করেন কী থেকে বাঁচতে হবে। এরপর তারা যদি না বাঁচে, তখনই তারা পথভ্রষ্ট হওয়ার উপযুক্ত হয়। সা'দী শেষে তিনটি শব্দে নিজের মত জানান, ওয়াল আউওয়ালু আওলা: প্রথম অর্থটিই অধিকতর উপযুক্ত।"
          },
          {
            "en": "The difference is real, and it is kept here as the commentators leave it. On as-Sa'di's preferred reading the verse speaks of a gift: a law that leaves no one without what they need. On the second, which al-Qurtubi gives without mentioning the first, it speaks of what follows when the clear word is refused. At-Tabari's and al-Baghawi's reading, a verdict withheld until the prohibition comes, looks at the verse from a third side. All three readings rest on the same two words, hatta yubayyina: nothing happens to the people until the making clear.",
            "bn": "মতভেদটা সত্যিকারের, আর তাফসীরকারেরা যেভাবে রেখেছেন, এখানেও সেভাবেই রইল। সা'দীর পছন্দের পাঠে আয়াতটি এক দানের কথা বলে: এমন শরীয়ত, যা কাউকে প্রয়োজন থেকে বঞ্চিত রাখে না। দ্বিতীয় পাঠে, যা কুরতুবী প্রথমটির উল্লেখ না করেই দিয়েছেন, আয়াতটি বলে স্পষ্ট কথা প্রত্যাখ্যানের পরিণতির কথা। তাবারী ও বাগাভীর পাঠ, অর্থাৎ নিষেধ আসা পর্যন্ত রায় স্থগিত, আয়াতটিকে দেখে তৃতীয় একটি দিক থেকে। তিনটি পাঠেরই ভিত্তি একই দুটি শব্দ, হাত্তা ইউবাইয়িনা। স্পষ্ট করে দেওয়ার আগে জাতির উপর কিছুই নেমে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Veil Is Torn",
          "bn": "যখন পর্দা ছিঁড়ে যায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a warning from his reading, in his own voice: here is the clearest proof that sins, once committed and their veil torn, become a cause leading to misguidance and ruin, and a ladder to abandoning right conduct and guidance. He follows it with a prayer: we ask Allah for soundness, success and right guidance, by His favour. He applies it to no person and no group. He describes a path that begins with a known command set aside, and he meets it by asking Allah for help, not by pointing at anyone.",
            "bn": "কুরতুবী নিজের ব্যাখ্যা থেকে নিজের ভাষায় একটি সতর্কবাণী টানেন। এতে সবচেয়ে স্পষ্ট প্রমাণ আছে যে গুনাহ যখন করা হয় আর তার পর্দা ছিঁড়ে ফেলা হয়, তখন তা গোমরাহি ও ধ্বংসের কারণ হয়ে দাঁড়ায়। সৎপথ আর হিদায়াত ছেড়ে যাওয়ার সিঁড়ি হয়ে যায়। এরপর তিনি দোয়া করেন: আমরা আল্লাহর কাছে তাঁর অনুগ্রহে সঠিকতা, তাওফীক আর সৎপথ চাই। কথাটা তিনি কোনো ব্যক্তি বা দলের উপর চাপাননি। তিনি এমন এক পথের বর্ণনা দেন, যার শুরু জানা আদেশ ফেলে রাখা দিয়ে। আর তার মোকাবিলা করেন কারও দিকে আঙুল তুলে নয়, আল্লাহর সাহায্য চেয়ে।"
          },
          {
            "en": "He adds that the verse answers a group of theologians and others who held that people create their own guidance and faith, and he refers back to what he had said on the matter earlier. The verse speaks of Allah guiding a people and of Allah sending a people astray, and al-Qurtubi reads that wording against their claim. For the reader, what stays from his passage is the order it describes: guidance given, a command made clear, then a choice, and a prayer that the choice be right.",
            "bn": "তিনি আরও বলেন, একদল কালামশাস্ত্রবিদ ও অন্যরা মনে করতেন, মানুষ নিজেই নিজের হিদায়াত ও ঈমান সৃষ্টি করে। এ আয়াত তাদের জবাব। এ বিষয়ে আগে যা বলেছেন, সেদিকেও তিনি ইঙ্গিত করেন। আয়াতে হিদায়াত দেওয়ার কাজটিও আল্লাহর, পথভ্রষ্ট করার কাজটিও আল্লাহর। কুরতুবী এই শব্দচয়নকেই তাদের দাবির বিপক্ষে পড়েন। পাঠকের জন্য তাঁর আলোচনা থেকে যে ক্রমটি থেকে যায় তা এই: আগে হিদায়াত, তারপর আদেশ স্পষ্ট করা, তারপর বান্দার বেছে নেওয়া। আর সঙ্গে দোয়া, যেন বেছে নেওয়াটা সঠিক হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing What Weighed on Them",
          "bn": "যে ভার তাদের বুকে ছিল"
        },
        "p": [
          {
            "en": "The verse ends inna Allaha bi-kulli shay'in 'alim, Allah knows all things, and at-Tabari gives the close a tender reading. Allah knows, he says, what entered your souls when He forbade you to ask forgiveness for your dead idolaters: distress over the asking you had already done for them before He came forward with the prohibition, along with all else in your hidden and open affairs. So He made His forbearance in that clear to you, to lift from you the weight of grief over it.",
            "bn": "আয়াতের শেষ কথা ইন্নাল্লাহা বিকুল্লি শাইয়িন আলীম: আল্লাহ সবকিছু জানেন। তাবারী এর একটি কোমল ব্যাখ্যা দেন। তাঁর ভাষায়, মৃত মুশরিক আত্মীয়দের জন্য ক্ষমা চাইতে যখন আল্লাহ তোমাদের নিষেধ করলেন, তখন তোমাদের মনে কী জেগেছিল তা তিনি জানেন। নিষেধ আসার আগেই যে ক্ষমা চেয়ে ফেলেছিলে, তা নিয়ে অস্থিরতা জেগেছিল। তোমাদের গোপন ও প্রকাশ্য সব ব্যাপারও তিনি জানেন। তাই এ বিষয়ে নিজের সহনশীলতা তিনি তোমাদের সামনে স্পষ্ট করে দিলেন, যেন সেই দুঃখের ভার তোমাদের উপর থেকে নেমে যায়।"
          },
          {
            "en": "As-Sa'di and the Muyassar read the same close as the ground of the making clear. Because His knowledge is complete and all-embracing, as-Sa'di says, He taught you what you did not know and made clear to you what benefits you. The Muyassar uses nearly the same words and adds that He established the proof against you by conveying His message to you. One reading looks at the believers' hearts, the other at their schooling; both find knowledge behind the verse's patience with them.",
            "bn": "সা'দী ও মুয়াসসার একই সমাপ্তিকে দেখেন স্পষ্ট করে দেওয়ার ভিত্তি হিসেবে। সা'দী বলেন, তাঁর জ্ঞান পরিপূর্ণ ও সর্বব্যাপী, তাই তিনি তোমাদের শিখিয়েছেন যা তোমরা জানতে না, আর স্পষ্ট করেছেন কিসে তোমাদের উপকার। মুয়াসসার প্রায় একই শব্দ ব্যবহার করে, সঙ্গে যোগ করে: নিজের বার্তা পৌঁছে দিয়ে তিনি তোমাদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠা করেছেন। একটি পাঠের দৃষ্টি মুমিনদের অন্তরের দিকে, অন্যটির দৃষ্টি তাদের শেখার দিকে। দুটিই আয়াতের এই ধৈর্যের পেছনে আল্লাহর জ্ঞানকে দেখতে পায়।"
          },
          {
            "en": "For the reader the verse draws a line in time. What was done before a ruling was known, these commentators do not count as disobedience, and at-Tabari's reading of the close shows Allah lifting even the grief of it. The same line makes the time after knowing heavier: al-Baghawi's at that point you deserve misguidance falls there. Mujahid's two verbs, do or leave, are then the whole question, and the next verse, 9:116, reminds the listener that besides Allah there is no protector and no helper.",
            "bn": "পাঠকের জন্য আয়াতটি সময়ের মাঝে একটা রেখা টেনে দেয়। কোনো বিধান জানার আগে যা করা হয়েছে, এই তাফসীরকারেরা তাকে নাফরমানি গণ্য করেন না। আর তাবারীর ব্যাখ্যায় দেখা যায়, আল্লাহ সে কাজের দুঃখটুকুও হালকা করে দেন। কিন্তু একই রেখা জানার পরের সময়টাকে ভারী করে তোলে। বাগাভীর কথা, তখনই তোমরা গোমরাহির উপযুক্ত হবে, খাটে ঠিক সেখানে। তখন মুজাহিদের দুটি ক্রিয়াই পুরো প্রশ্ন: করো, অথবা ছাড়ো। আর পরের আয়াত, ৯:১১৬, শ্রোতাকে মনে করিয়ে দেয় যে আল্লাহ ছাড়া কোনো অভিভাবক নেই, কোনো সাহায্যকারী নেই।"
          }
        ]
      }
    ]
  },
  "9:119": {
    "sections": [
      {
        "h": {
          "en": "One Line After the Storm",
          "bn": "ঝড়ের পরে এক লাইন"
        },
        "p": [
          {
            "en": "Ya ayyuha alladhina amanu ittaqu Allaha wa kunu ma'a as-sadiqin: O you who believe, fear Allah and be with the truthful. The command takes eight Arabic words. In 9:117 Allah announces that He has turned in forgiveness to the Prophet ﷺ, the Muhajirun and the Ansar who followed him in the hour of hardship. In 9:118 He turns to the three who were left behind, until the earth closed in on them for all its breadth. The verse announces their forgiveness, and then this line follows.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানুত্তাকুল্লাহা ওয়া কূনূ মাআস সাদিকীন: হে মুমিনগণ, আল্লাহকে ভয় করো এবং সত্যবাদীদের সঙ্গে থাকো। আদেশটি আরবিতে মাত্র আটটি শব্দের। ৯:১১৭ আয়াতে আল্লাহ ঘোষণা করেন, তিনি নবী ﷺ-এর প্রতি এবং কঠিন সময়ে যে মুহাজির ও আনসাররা তাঁর অনুসরণ করেছিলেন তাঁদের প্রতি ক্ষমা নিয়ে ফিরেছেন। ৯:১১৮ আয়াতে তিনি ফেরেন পেছনে থেকে যাওয়া সেই তিনজনের দিকে, যাঁদের জন্য এত বড় পৃথিবীও সংকীর্ণ হয়ে গিয়েছিল। আয়াতটি তাঁদের ক্ষমার ঘোষণা দেয়। তারপরই আসে এই এক লাইন।"
          },
          {
            "en": "Al-Qurtubi opens his comment with the placement: this command to be with the people of truthfulness comes fittingly after the story of the three, when truthfulness benefited them and took them away from where the hypocrites stood. Ibn Kathir's abridged English text, on 9:118 and 9:119 together, draws the same line: the consequence of being truthful was better for them, for they gained forgiveness, and hence Allah's statement next. In its place, the verse is the lesson of that story, given to every believer.",
            "bn": "কুরতুবী তাঁর আলোচনা শুরু করেন আয়াতের অবস্থান দিয়ে। তাঁর মতে সত্যবাদীদের সঙ্গে থাকার এই আদেশ সেই তিনজনের কাহিনির পরে খুবই মানানসই। সত্য তখন তাঁদের কাজে এসেছিল, আর মুনাফিকদের কাতার থেকে তাঁদের সরিয়ে এনেছিল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৯:১১৮ ও ৯:১১৯ একসাথে ধরে, আর সেখানেও একই সূত্র টানা হয়েছে: সত্য বলার পরিণাম তাঁদের জন্য ভালোই হয়েছিল, কারণ তাঁরা ক্ষমা পেয়েছিলেন। এ কারণেই পরের আয়াতে আল্লাহর এই বাণী। নিজের জায়গায় আয়াতটি সেই কাহিনিরই শিক্ষা, যা প্রত্যেক মুমিনকে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "What Ka'b Would Not Say",
          "bn": "যে কথা কা'ব বলেননি"
        },
        "p": [
          {
            "en": "The fullest account of that story is Ka'b ibn Malik's (RA) own, a long hadith in Sahih al-Bukhari (4418) and Sahih Muslim (2769). Ibn Kathir calls it authentic and agreed upon by the two Sahihs. Ka'b had stayed behind with no excuse. When the Prophet ﷺ returned, something over eighty men came with excuses and oaths; he accepted what they showed him and left their secrets to Allah. Then Ka'b sat before him and said, in al-Bukhari's wording:",
            "bn": "এই কাহিনির সবচেয়ে পূর্ণ বিবরণ কা'ব ইবন মালিক (রাঃ)-এর নিজের মুখের। সহীহ বুখারী (৪৪১৮) ও সহীহ মুসলিমে (২৭৬৯) এটি একটি দীর্ঘ হাদীস। ইবন কাসীর একে সহীহ বলেছেন এবং বলেছেন, দুই সহীহ গ্রন্থই এটি এনেছে। কা'ব কোনো ওজর ছাড়াই পেছনে থেকে গিয়েছিলেন। নবী ﷺ ফিরে এলে আশির কিছু বেশি লোক এসে ওজর পেশ করল, কসম খেল। তিনি তাদের বাইরের কথা মেনে নিলেন, ভেতরের খবর আল্লাহর হাতে ছেড়ে দিলেন। তারপর কা'ব তাঁর সামনে বসলেন। বুখারীর ভাষায় তিনি বললেন:"
          },
          {
            "en": "\"By Allah, if I were sitting before any person from among the people of the world other than you, I would have avoided his anger with an excuse. By Allah, I have been bestowed with the power of speaking fluently and eloquently, but by Allah, I knew well that if today I tell you a lie to seek your favor, Allah would surely make you angry with me in the near future, but if I tell you the truth, though you will get angry because of it, I hope for Allah's Forgiveness.\" The Prophet ﷺ answered: \"As regards this man, he has surely told the truth.\"",
            "bn": "\"আল্লাহর কসম, আপনি ছাড়া দুনিয়ার অন্য কারও সামনে বসলে আমি কোনো ওজর দেখিয়ে তার রাগ থেকে বেরিয়ে আসতাম। আল্লাহর কসম, তর্ক করার ক্ষমতা আমাকে দেওয়া হয়েছে। কিন্তু আল্লাহর কসম, আমি ভালো করেই জানি, আজ যদি আপনাকে খুশি করতে মিথ্যা বলি, তবে অচিরেই আল্লাহ আপনাকে আমার ওপর নারাজ করে দেবেন। আর যদি সত্য বলি, তাতে আপনি রাগ করলেও, আমি সে সত্যের ভেতরে আল্লাহর ক্ষমার আশা রাখি।\" নবী ﷺ বললেন: \"এই লোকটি অবশ্যই সত্য বলেছে।\""
          },
          {
            "en": "What followed is the subject of 9:118: fifty nights in which the Muslims were told not to speak to the three. In Ka'b's telling, after their repentance was accepted, he said: \"O Allah's Messenger! Allah has saved me for telling the truth; so it is a part of my repentance not to tell but the truth as long as I am alive.\" He records that Allah revealed 9:117 up to the words and be with the truthful. Apart from guiding him to Islam, Ka'b says, Allah never gave him a greater blessing than that he did not lie to the Messenger and perish as the liars perished.",
            "bn": "এরপর যা ঘটল, তা-ই ৯:১১৮ আয়াতের বিষয়: পঞ্চাশ রাত, যখন মুসলমানদের বলে দেওয়া হয়েছিল ওই তিনজনের সাথে কথা না বলতে। কা'বের বর্ণনায়, তওবা কবুল হওয়ার পর তিনি বলেছিলেন: \"হে আল্লাহর রাসূল, আল্লাহ আমাকে বাঁচিয়েছেন সত্যের কারণে। তাই আমার তওবার অংশ এই যে, যতদিন বেঁচে থাকব, সত্য ছাড়া কিছু বলব না।\" একই জায়গায় তিনি জানান, আল্লাহ ৯:১১৭ থেকে 'সত্যবাদীদের সঙ্গে থাকো' পর্যন্ত নাযিল করেছিলেন। কা'ব বলেন, ইসলামের পথ দেখানোর পর আল্লাহ তাঁকে এর চেয়ে বড় নিয়ামত দেননি যে তিনি রাসূলের কাছে মিথ্যা বলেননি। বললে মিথ্যুকরা যেভাবে ধ্বংস হয়েছে, তিনিও সেভাবে ধ্বংস হতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Taqwa Before Company",
          "bn": "সঙ্গের আগে তাকওয়া"
        },
        "p": [
          {
            "en": "The verse gives two commands, and the first is ittaqu Allah, fear Allah. At-Tabari glosses it: watch Him, by carrying out what He has made obligatory and keeping away from His limits. As-Sa'di makes taqwa what faith requires of those addressed: avoiding what Allah has forbidden and keeping far from it. The Muyassar joins the two halves: carry out Allah's commands and avoid His prohibitions in everything you do and everything you leave. Al-Qurtubi, under the view that all believers are addressed, glosses it as: fear going against Allah's command.",
            "bn": "আয়াতে দুটি আদেশ। প্রথম আদেশ ইত্তাকুল্লাহ, আল্লাহকে ভয় করো। তাবারীর ব্যাখ্যায় এর মানে: তাঁর ফরজগুলো আদায় করে আর তাঁর সীমারেখা থেকে দূরে থেকে তাঁকে সামনে রেখে চলো। সা'দীর কাছে তাকওয়া হলো ঈমানের দাবি: আল্লাহ যা নিষেধ করেছেন তা বর্জন করা, তা থেকে দূরে থাকা। মুয়াসসার দুটো দিক একসাথে বলে: যা করো আর যা ছাড়ো, সবকিছুতে আল্লাহর আদেশ মানো, তাঁর নিষেধ এড়িয়ে চলো। কুরতুবী যে মতে সব মুমিনই সম্বোধিত, সেখানে এর অর্থ দেন: আল্লাহর আদেশের বিরোধিতাকে ভয় করো।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the two commands as one instruction. The final acceptance of the three men's repentance, it says, was the result of their taqwa, the fear of Allah and the sense of being answerable to Him; so the great mass of Muslims is told to make taqwa a constant feature of their lives. Then be with the truthful hints that the way to reach taqwa is to keep the company of those who are good in deed and true in word, and to bring one's own conduct close to theirs.",
            "bn": "মাআরিফুল কুরআন দুটি আদেশকে একটিই নির্দেশ হিসেবে পড়ে। সেখানে বলা হয়েছে, ওই তিনজনের তওবা শেষ পর্যন্ত কবুল হওয়া ছিল তাঁদের তাকওয়ার ফল, অর্থাৎ আল্লাহর ভয় আর তাঁর কাছে জবাবদিহির অনুভূতির। তাই সাধারণ মুসলমানদের বলা হয়েছে, তাকওয়াকে জীবনের স্থায়ী অংশ বানাও। এরপর 'সত্যবাদীদের সঙ্গে থাকো' কথাটি ইঙ্গিত দেয়, তাকওয়ায় পৌঁছানোর পথ হলো যাদের আমল ভালো আর কথা সত্য, তাদের সঙ্গ নেওয়া এবং নিজের চালচলনকে তাদের কাছাকাছি নিয়ে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Names Given for the Truthful",
          "bn": "সত্যবাদীদের নাম ধরে"
        },
        "p": [
          {
            "en": "Who are the truthful? The early answers name people. At-Tabari reports from Nafi' that they are the Prophet ﷺ and his Companions, and in a second report from him that the verse was said to the three who were left behind: be with Muhammad and his Companions. Ibn Kathir gives the same from 'Abdullah ibn 'Umar. Ad-Dahhak, in both at-Tabari and Ibn Kathir, says Abu Bakr and 'Umar and their companions; Sa'id ibn Jubayr, in at-Tabari and al-Baghawi, says Abu Bakr and 'Umar.",
            "bn": "সত্যবাদী কারা? প্রথম যুগের উত্তরগুলো মানুষের নাম ধরে। তাবারী নাফি' থেকে বর্ণনা করেন, তাঁরা নবী ﷺ ও তাঁর সাহাবিগণ। নাফি' থেকেই আরেক বর্ণনায় আছে, পেছনে থেকে যাওয়া সেই তিনজনকে এ আয়াত শোনানো হয়েছিল: মুহাম্মাদ ﷺ ও তাঁর সাহাবিদের সঙ্গে থাকো। ইবন কাসীর একই কথা আনেন আবদুল্লাহ ইবন উমার (রাঃ) থেকে। দাহহাকের কথা তাবারী ও ইবন কাসীর দুজনেই এনেছেন: আবু বকর, উমার ও তাঁদের সঙ্গীরা। সাঈদ ইবন জুবাইরের কথা তাবারী ও বাগাভীতে: আবু বকর ও উমার।"
          },
          {
            "en": "Ibn Jurayj says the Muhajirun, and al-Baghawi gives his reason: in 59:8 Allah describes the poor emigrants and ends, those are the truthful. Al-Qurtubi traces the same view to Abu Bakr (RA) on the day of the Saqifah: Allah named us the truthful, in the verse on the poor emigrants, and named you the successful, in the verse on those who settled the land and faith before them, 59:9. Al-Baghawi also reports from Ibn 'Abbas: those whose intentions were true and whose hearts and deeds were upright, who went out with the Messenger ﷺ to Tabuk with sincere intention.",
            "bn": "ইবন জুরাইজ বলেন, মুহাজিরগণ। বাগাভী তাঁর যুক্তিও দেন: ৫৯:৮ আয়াতে আল্লাহ দরিদ্র মুহাজিরদের বর্ণনা দিয়ে শেষে বলেন, এরাই সত্যবাদী। কুরতুবী এই মত আবু বকর (রাঃ) পর্যন্ত নিয়ে যান, সাকীফার দিনের কথায়। তিনি বলেছিলেন, আল্লাহ দরিদ্র মুহাজিরদের আয়াতে আমাদের নাম দিয়েছেন সত্যবাদী। আর যারা আগে থেকেই এই ভূমিতে ও ঈমানে ঠাঁই নিয়েছিল, তাদের আয়াতে (৫৯:৯) আপনাদের নাম দিয়েছেন সফলকাম। বাগাভী ইবন আব্বাস (রাঃ) থেকেও আনেন: যাদের নিয়ত ছিল সত্য, অন্তর ও আমল ছিল সোজা, আর যারা খাঁটি নিয়তে রাসূল ﷺ-এর সাথে তাবুকে বেরিয়েছিল।"
          },
          {
            "en": "Al-Qurtubi gathers further views without naming who held them: the prophets, to be with them in Paradise through righteous deeds; those described in 2:177, which ends those are the ones who have been true; those who were true to their covenant, from 33:23; and those whose outward and inward are the same. He quotes Ibn al-'Arabi that this last is the reality and the goal, and the passage adds that Abu Bakr's explanation takes in all the views, since all these qualities are found in the emigrants. Al-Baghawi adds, under it is said: those truthful in confessing their sin, who offered no false excuses.",
            "bn": "কুরতুবী আরও কয়েকটি মত জড়ো করেন, কারা বলেছেন তা উল্লেখ না করে। এক মতে তাঁরা নবীগণ, অর্থাৎ নেক আমলের মাধ্যমে জান্নাতে তাঁদের সঙ্গী হও। আরেক মতে ২:১৭৭ আয়াতে যাদের বর্ণনা, যার শেষে আছে: এরাই সত্য প্রমাণ করেছে। আরেক মতে যারা আল্লাহর সাথে করা অঙ্গীকার পূরণ করেছে, ৩৩:২৩ আয়াত থেকে। আরেক মতে যাদের বাইরে আর ভেতর এক। কুরতুবী ইবনুল আরাবীর কথা আনেন, শেষ মতটিই আসল কথা ও চূড়ান্ত লক্ষ্য। সেখানে আরও বলা হয়, আবু বকরের ব্যাখ্যা সব মতকে ধারণ করে, কারণ এসব গুণ মুহাজিরদের মধ্যে আছে। বাগাভী 'বলা হয়' বলে যোগ করেন: যারা গুনাহ স্বীকারে সত্য ছিল, মিথ্যা ওজর দেখায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "With Them in the Garden",
          "bn": "জান্নাতে তাঁদের সঙ্গে"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse as Allah showing the believers the way of escape from His punishment. Fear Allah, and be in this world among the people of His friendship and obedience; then you will be in the Hereafter with the truthful, in Paradise. The truthful, for him, are those who were true to Allah in their faith and made their word real by their deed, not the hypocrites, whose deeds give the lie to their words. He sets 4:69 beside it: whoever obeys Allah and the Messenger will be with those Allah has blessed, among them the siddiqin.",
            "bn": "তাবারীর পাঠে আল্লাহ এখানে মুমিনদের তাঁর শাস্তি থেকে বাঁচার পথ চিনিয়ে দিচ্ছেন। আল্লাহকে ভয় করো, আর দুনিয়ায় তাঁর বন্ধুত্ব ও আনুগত্যের লোকদের দলে থাকো। তাহলে আখিরাতে জান্নাতে সত্যবাদীদের সঙ্গে থাকবে। তাঁর কাছে সত্যবাদী তারাই, যারা ঈমানে আল্লাহর সাথে সত্য ছিল, নিজের কথাকে কাজ দিয়ে সত্য প্রমাণ করেছে। তারা মুনাফিক নয়, যাদের কাজ তাদের কথাকে মিথ্যা প্রমাণ করে। তিনি পাশে রাখেন ৪:৬৯ আয়াত: যে আল্লাহ ও রাসূলের আনুগত্য করে, সে থাকবে আল্লাহর অনুগ্রহপ্রাপ্তদের সঙ্গে, যাদের মধ্যে আছেন সিদ্দীকগণ।"
          },
          {
            "en": "His reason is pointed. A hypocrite's being with the believers, in whatever sense he is with them, does not benefit him unless he does what they do; and once he does what they do, he is one of them. So the with of this verse is not standing in a crowd. Ibn Kathir frames it as a promise: be truthful and hold fast to truthfulness, and you will be with its people, be saved from ruin, and Allah will make for you relief and a way out of your affairs.",
            "bn": "তাঁর যুক্তিটা তীক্ষ্ণ। মুনাফিক যেভাবেই মুমিনদের সঙ্গে থাকুক, তাদের মতো আমল না করলে সেই থাকায় তার কোনো লাভ নেই। আর যখন সে তাদের মতো আমল করে, তখন সে তাদেরই একজন। কাজেই এ আয়াতের 'সঙ্গে থাকা' মানে ভিড়ের মধ্যে দাঁড়িয়ে থাকা নয়। ইবন কাসীর একে প্রতিশ্রুতির রূপ দেন: সত্য বলো, সত্যকে আঁকড়ে ধরো, তাহলে সত্যের লোকদের সঙ্গী হবে, ধ্বংস থেকে বাঁচবে, আর আল্লাহ তোমার কাজে স্বস্তি ও বের হওয়ার পথ করে দেবেন।"
          },
          {
            "en": "Others widen what sidq covers. As-Sa'di: be with those truthful in their words, deeds and states, free of laziness and slackness, safe from bad aims, holding sincerity and good intention; he closes with 5:119, the Day their truthfulness benefits the truthful. The Muyassar names their oaths, their covenants and all their affairs. Ma'arif al-Qur'an notes that the verse did not say the learned or the righteous here but the truthful, and so told us who those really are: a person whose outside and inside are the same, true in intention, word and deed.",
            "bn": "অন্যরা সিদকের পরিধি আরও বাড়ান। সা'দী বলেন, তাদের সঙ্গে থাকো যারা কথায়, কাজে ও অবস্থায় সত্য। তাদের আমলে অলসতা ও ঢিলেমি নেই, মন্দ উদ্দেশ্য নেই, আছে ইখলাস ও নেক নিয়ত। শেষে তিনি আনেন ৫:১১৯: এ সেই দিন, যেদিন সত্যবাদীদের সত্য তাদের কাজে আসবে। মুয়াসসার উল্লেখ করে তাদের কসম, অঙ্গীকার আর সব ব্যাপার। মাআরিফুল কুরআন লক্ষ করে, আয়াতটি এখানে আলেম বা নেককার বলেনি, বলেছে সত্যবাদী। এভাবে জানিয়ে দিয়েছে, আসল আলেম ও নেককার কে: যার বাইরে-ভেতর এক, যে নিয়তে, কথায় ও কাজে সত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Mas'ud Reads Min",
          "bn": "ইবন মাসউদের 'মিন' পাঠ"
        },
        "p": [
          {
            "en": "At-Tabari reports that Ibn Mas'ud (RA) read the verse wa kunu min as-sadiqin, be among the truthful, and took it as Allah forbidding lies. In the report through his son Abu 'Ubaydah, he said: lying is not permitted, neither in earnest nor in jest; recite, if you wish, and then the verse in his reading; do you see any concession for lying? Ibn Kathir gives the same saying and notes that this is how he read it. In another of at-Tabari's chains the narrator does not know whether Ibn Mas'ud said min or ma'a, and his own copy has ma'a.",
            "bn": "তাবারী বর্ণনা করেন, ইবন মাসউদ (রাঃ) আয়াতটি পড়তেন 'ওয়া কূনূ মিনাস সাদিকীন', অর্থাৎ সত্যবাদীদের অন্তর্ভুক্ত হও। আর তিনি এর অর্থ নিতেন, আল্লাহ মিথ্যা নিষেধ করছেন। তাঁর ছেলে আবু উবাইদার সূত্রের বর্ণনায় তিনি বলেন: মিথ্যা বৈধ নয়, না সিরিয়াসভাবে, না ঠাট্টায়। চাইলে পড়ে দেখো। তারপর নিজের পাঠে আয়াতটি তিলাওয়াত করে বলেন: মিথ্যার কোনো ছাড় কি দেখছ? ইবন কাসীরও একই কথা আনেন এবং উল্লেখ করেন, তিনি এভাবেই পড়তেন। তাবারীর আরেক সনদে বর্ণনাকারী নিশ্চিত নন ইবন মাসউদ 'মিন' বলেছিলেন না 'মাআ'। তাঁর নিজের লিখিত কপিতে আছে 'মাআ'।"
          },
          {
            "en": "At-Tabari then judges between them. The correct interpretation is that which he reported from Nafi' and ad-Dahhak, because the written text of all the masahif agrees on ma'a, and that is the reading he will allow no one to read against. Of 'Abdullah he says that his interpretation, on his own reading, is sound, but the reading is otherwise. Al-Qurtubi and al-Baghawi both carry the saying on lying with an extra line: nor that any of you promises something, to his child in al-Baghawi, and then does not keep it.",
            "bn": "এরপর তাবারী রায় দেন। সঠিক ব্যাখ্যা সেটিই, যা তিনি নাফি' ও দাহহাক থেকে এনেছেন। কারণ সব মুসহাফের লিখিত রূপ 'মাআস সাদিকীন'-এ একমত, আর এর বিপরীত পাঠ তিনি কাউকে পড়তে দিতে রাজি নন। আবদুল্লাহ (রাঃ) সম্পর্কে তিনি বলেন, তাঁর নিজের পাঠ অনুযায়ী তাঁর ব্যাখ্যা ঠিকই আছে, কিন্তু পাঠটি প্রচলিত পাঠের বিপরীত। কুরতুবী ও বাগাভী দুজনেই মিথ্যা নিয়ে কথাটি আনেন বাড়তি এক লাইনসহ: তোমাদের কেউ কোনো কিছুর ওয়াদা করে তা পূরণ করবে না, এটাও চলে না। বাগাভীর বর্ণনায় ওয়াদাটা নিজের শিশুর সাথে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Truthfulness Leads",
          "bn": "সত্য যেখানে নিয়ে যায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi's second point on the verse is a duty: whoever has understood from Allah must hold to truthfulness in words, sincerity in deeds and purity in states. He brings a hadith for it, and says Muslim recorded it. Ibn Kathir brings the same hadith on this verse from Imam Ahmad and says the two Sahihs record it, and as-Sa'di echoes its opening line. In Sahih Muslim (2607), from 'Abdullah ibn Mas'ud (RA), in the wording both of them cite:",
            "bn": "আয়াত নিয়ে কুরতুবীর দ্বিতীয় কথাটি একটি দায়িত্ব। আল্লাহর কথা যে বুঝেছে, তার উচিত কথায় সত্য, আমলে ইখলাস আর অবস্থায় স্বচ্ছতা আঁকড়ে থাকা। এর পক্ষে তিনি একটি হাদীস আনেন এবং বলেন, মুসলিম এটি বর্ণনা করেছেন। ইবন কাসীরও এই আয়াতে একই হাদীস আনেন ইমাম আহমাদ থেকে, আর বলেন দুই সহীহ গ্রন্থে এটি আছে। সা'দীর কথায়ও এর প্রথম বাক্যের প্রতিধ্বনি। সহীহ মুসলিমে (২৬০৭) আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে, দুজনে যে শব্দে এনেছেন সে শব্দে:"
          },
          {
            "en": "The Messenger of Allah ﷺ said: \"It is obligatory for you to tell the truth, for truth leads to virtue and virtue leads to Paradise, and the man who continues to speak the truth and endeavours to tell the truth is eventually recorded as truthful with Allah, and beware of telling of a lie for telling of a lie leads to obscenity and obscenity leads to Hell-Fire, and the person who keeps telling lies and endeavours to tell a lie is recorded as a liar with Allah.\" Muslim includes it in his Sahih, which is his grading of it.",
            "bn": "আল্লাহর রাসূল ﷺ বলেছেন: \"তোমরা সত্যকে আঁকড়ে ধরো। কারণ সত্য নেকির পথ দেখায়, আর নেকি জান্নাতের পথ দেখায়। মানুষ সত্য বলতে থাকে, সত্যের খোঁজে থাকে, শেষে আল্লাহর কাছে তাকে সিদ্দীক বলে লেখা হয়। আর মিথ্যা থেকে বেঁচে থাকো। কারণ মিথ্যা পাপাচারের পথ দেখায়, আর পাপাচার জাহান্নামের পথ দেখায়। মানুষ মিথ্যা বলতে থাকে, মিথ্যার খোঁজে থাকে, শেষে আল্লাহর কাছে তাকে মহামিথ্যুক বলে লেখা হয়।\" মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন। এটাই তাঁর পক্ষ থেকে এর মান নির্ধারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing the Truthful Company",
          "bn": "সত্যবাদীদের সঙ্গ বেছে নেওয়া"
        },
        "p": [
          {
            "en": "For a reader now, the verse sets two tasks in its own order. Taqwa comes first, as the commentators define it: doing what Allah has made obligatory and leaving what He has forbidden. Then comes a deliberate choice of company, people whose deeds bear out their words. Ka'b's story shows what that choice is weighed against: a fluent man who knew he could talk his way out, and told the truth instead. The verses on those who swore false excuses describe men of that day, and license no one to call any living person a hypocrite.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি দুটি কাজ দেয়, নিজের ক্রমে। আগে তাকওয়া, তাফসীরকারেরা যেভাবে বুঝিয়েছেন: আল্লাহ যা ফরজ করেছেন তা পালন, যা নিষেধ করেছেন তা বর্জন। তারপর ভেবেচিন্তে সঙ্গ বেছে নেওয়া, এমন মানুষ যাদের কাজ তাদের কথার সাক্ষী। কা'বের কাহিনি দেখায়, এই বাছাইয়ের বিপরীতে কী ছিল। একজন বাকপটু মানুষ জানতেন, কথা দিয়ে তিনি বেরিয়ে যেতে পারেন, তবু সত্য বললেন। মিথ্যা ওজরের কসম যারা খেয়েছিল, তাদের নিয়ে আয়াতগুলো সেই দিনের মানুষের বর্ণনা। এগুলো কাউকে কোনো জীবিত মানুষকে মুনাফিক বলার অনুমতি দেয় না।"
          },
          {
            "en": "Al-Hasan al-Basri, in Ibn Kathir, offers a short test: if you want to be with the truthful, then hold to detachment from this world and to restraint toward the people of the faith. Before joining a circle, ask whether honesty there is easy or costly. The surah then returns to the campaign itself: in 9:120, it was not for the people of Madinah and the bedouins around them to stay behind the Messenger of Allah ﷺ.",
            "bn": "ইবন কাসীর হাসান বসরীর একটি ছোট মাপকাঠি আনেন: সত্যবাদীদের সঙ্গে থাকতে চাইলে দুনিয়ার প্রতি অনাসক্তি আর দ্বীনের লোকদের প্রতি সংযম আঁকড়ে ধরো। কোনো মজলিসে যোগ দেওয়ার আগে নিজেকে জিজ্ঞেস করুন, সেখানে সত্য বলা সহজ, না তার দাম দিতে হয়? এরপর সূরা অভিযানের প্রসঙ্গে ফিরে যায়। ৯:১২০ আয়াত বলে, মদীনাবাসী ও তাদের আশপাশের বেদুইনদের জন্য আল্লাহর রাসূল ﷺ-কে ছেড়ে পেছনে থেকে যাওয়া সংগত ছিল না।"
          }
        ]
      }
    ]
  },
  "9:122": {
    "sections": [
      {
        "h": {
          "en": "Not Everyone at Once",
          "bn": "সবাই একসঙ্গে নয়"
        },
        "p": [
          {
            "en": "Wa ma kana al-mu'minuna li-yanfiru kaffatan: it is not for the believers to go forth all together. The verse comes straight after 9:120 and 9:121, which said it was not fitting for the people of Madinah and the bedouin around them to stay behind the Messenger of Allah ﷺ, and promised that every thirst, every step and every coin spent on that road is written down. Read on their own, those verses could suggest that every believer must leave on every campaign. This verse draws the limit.",
            "bn": "ওয়া মা কানাল মু'মিনূনা লিয়ানফিরূ কাফফাহ: মু'মিনদের জন্য ঠিক নয় সবাই একসঙ্গে বেরিয়ে পড়া। আয়াতটি এসেছে ৯:১২০ ও ৯:১২১-এর ঠিক পরে। সেখানে বলা হয়েছিল, মদীনাবাসী আর আশপাশের বেদুঈনদের পক্ষে আল্লাহর রাসূল ﷺ-কে ছেড়ে পেছনে থেকে যাওয়া শোভা পায় না। সঙ্গে প্রতিশ্রুতি ছিল, সে পথে প্রতিটি পিপাসা, প্রতিটি পদক্ষেপ, প্রতিটি খরচ লিখে রাখা হয়। শুধু ওই আয়াতগুলো পড়লে মনে হতে পারে, প্রত্যেক মু'মিনকেই প্রতিটি অভিযানে বের হতে হবে। এ আয়াত সেখানে একটা সীমা টেনে দেয়।"
          },
          {
            "en": "Al-Baghawi reads the opening as a negation that carries the force of a prohibition. The Muyassar gives the plain sense in two halves: it is not right for all the believers to go out together against their enemy, just as it is not right for all of them to sit at home. Then comes fa-lawla, which al-Qurtubi, quoting al-Akhfash, glosses as fa-halla: why then did not? Why did not a party go forth from every group, enough to meet the need, so that understanding is gained and carried back?",
            "bn": "বাগাভী শুরুর বাক্যটিকে পড়েন এমন না-বাচক কথা হিসেবে, যার আসল কাজ নিষেধ করা। মুয়াসসার সহজ অর্থটা দুই ভাগে সাজায়। সব মু'মিনের একসঙ্গে শত্রুর বিরুদ্ধে বেরিয়ে পড়া ঠিক নয়, যেমন ঠিক নয় সবার একসঙ্গে ঘরে বসে থাকা। তারপর আসে ফালাওলা। কুরতুবী আখফাশের বরাতে এর অর্থ করেন ফাহাল্লা, অর্থাৎ তবে কেন নয়? প্রত্যেক দল থেকে প্রয়োজন মেটানোর মতো একটি অংশ কেন বের হলো না, যাতে দ্বীনের বুঝ অর্জিত হয় আর ফিরিয়ে আনা যায়?"
          },
          {
            "en": "Two of the commentators name what would be lost if everyone went. As-Sa'di says that marching out all together would bring hardship upon the believers and cause many other interests to be missed. Al-Qurtubi points to those left behind: if all went out, the households behind them would be left unprotected. So one party goes, and another stays to guard the families and gain understanding of the religion. When the travellers come home, those who stayed teach them what was revealed in their absence.",
            "bn": "সবাই চলে গেলে কী হারিয়ে যেত, দুজন তাফসীরকার তা বলে দেন। সা'দী বলেন, সবাই একসঙ্গে বেরিয়ে পড়লে মু'মিনদের উপর কষ্ট চাপবে, আর আরও অনেক কল্যাণের কাজ হাতছাড়া হবে। কুরতুবীর নজর পেছনে থাকা মানুষগুলোর দিকে। সবাই বেরিয়ে গেলে পেছনের পরিবার-পরিজন অরক্ষিত পড়ে থাকবে। তাই একটি অংশ যাবে, আরেকটি অংশ থেকে যাবে পরিবারগুলোর পাহারায় আর দ্বীনের বুঝ অর্জনে। মুসাফিররা ঘরে ফিরলে যারা ছিল তারা তাদের অনুপস্থিতিতে যা নাযিল হয়েছে তা শিখিয়ে দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Abrogation or Explanation",
          "bn": "রহিত, নাকি ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Did this verse cancel the earlier summons? Al-Qurtubi records that it abrogates illa tanfiru, if you do not go forth He will punish you (9:39), together with the verse just before it, and he gives this as the view of Mujahid and Ibn Zayd. Ibn Kathir reports the position more broadly: a group of the early generations held that every Muslim had to march whenever the Messenger ﷺ went out, citing 9:41 and 9:120, and said that this verse then abrogated that ruling.",
            "bn": "এ আয়াত কি আগের ডাকটাকে বাতিল করে দিল? কুরতুবী লিখেছেন, এ আয়াত ইল্লা তানফিরূ, অর্থাৎ তোমরা বের না হলে তিনি তোমাদের শাস্তি দেবেন (৯:৩৯), আর এর ঠিক আগের আয়াতটিকে রহিত করেছে। মতটি তিনি মুজাহিদ ও ইবন যায়দের বলে উল্লেখ করেন। ইবন কাসীর কথাটা আরও বিস্তৃত করে বলেন। পূর্বসূরিদের একটি দলের মত ছিল, রাসূল ﷺ যখনই বের হতেন, প্রত্যেক মুসলিমের জন্য সঙ্গে যাওয়া ফরজ ছিল। প্রমাণ হিসেবে তাঁরা ৯:৪১ ও ৯:১২০ আনতেন, আর বলতেন, এ আয়াত এসে সেই বিধান রহিত করেছে।"
          },
          {
            "en": "Ibn Kathir then offers another way, introduced with it may be said: the verse explains what Allah wanted from the clans, that all of them march, or a band from each clan if they do not all go. Those who go with the Messenger ﷺ learn the revelation that comes down to him and, on their return, warn their people about the enemy, After his time, he says, the party that goes out from a clan goes either to learn or to fight, since that is a communal obligation on the clans.",
            "bn": "এরপর ইবন কাসীর আরেকটি পথ দেখান, 'বলা যেতে পারে' কথাটি দিয়ে শুরু করে। আয়াতটি গোত্রগুলোর কাছে আল্লাহ কী চান তার ব্যাখ্যা। হয় সবাই বের হবে, আর সবাই না গেলে প্রতিটি গোত্র থেকে একটি দল। যারা রাসূল ﷺ-এর সঙ্গে যায়, তাঁর উপর যে ওহী নাযিল হয় তা তারা শিখে নেয়। ফিরে এসে নিজেদের লোকদের শত্রুর ব্যাপারে সতর্ক করে। তাঁর ইন্তেকালের পর, ইবন কাসীর বলেন, গোত্র থেকে যে দল বের হয়, সে যায় হয় শিখতে, নয়তো লড়তে। কারণ এটা গোত্রগুলোর উপর ফরজে কিফায়া।"
          },
          {
            "en": "At-Tabari reaches agreement between the verses without speaking of abrogation. In his reading, 9:120 forbade staying behind without an excuse when the Messenger ﷺ himself went out to fight; 9:122 then teaches what is due when he stays in Madinah and sends others. A report from ad-Dahhak, carried by both at-Tabari and Ibn Kathir, draws the same line: when he went out in person, no one could stay except those with an excuse; when he stayed, expeditions left only with his permission.",
            "bn": "তাবারী রহিত হওয়ার কথা না তুলেই আয়াতগুলোর মধ্যে মিল খুঁজে পান। তাঁর পাঠে ৯:১২০ নিষেধ করেছে ওজর ছাড়া পেছনে থেকে যাওয়া, যখন রাসূল ﷺ নিজে যুদ্ধে বের হন। আর ৯:১২২ শেখায়, তিনি যখন মদীনায় থেকে অন্যদের পাঠান, তখন কী করণীয়। দাহহাকের একটি বর্ণনা তাবারী ও ইবন কাসীর দুজনেই এনেছেন, তাতেও একই ভাগ। তিনি নিজে বের হলে ওজরওয়ালা ছাড়া কারও থেকে যাওয়ার অনুমতি ছিল না। আর তিনি থেকে গেলে অভিযান বের হতো কেবল তাঁর অনুমতি নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Does the Learning",
          "bn": "শিখবে কোন দল"
        },
        "p": [
          {
            "en": "The verse has two purpose clauses: li-yatafaqqahu fi ad-din, that they may gain understanding of the religion, and wa-li-yundhiru qawmahum, that they may warn their people. Whose understanding, and who warns whom? Al-Qurtubi sets out the two answers by name. Qatada and Mujahid hold that the pronoun refers to those who stayed with the Prophet ﷺ; al-Hasan holds that it refers to the party that went out, and at-Tabari chose al-Hasan's view. Al-Qurtubi himself judges the view of Mujahid and Qatada the clearer of the two.",
            "bn": "আয়াতে উদ্দেশ্য বোঝানো দুটি অংশ আছে। লিয়াতাফাক্কাহূ ফিদ্দীন, যাতে তারা দ্বীনের বুঝ অর্জন করে। ওয়া লিয়ুনযিরূ কাওমাহুম, যাতে তারা নিজেদের লোকদের সতর্ক করে। কাদের বুঝ, আর কে কাকে সতর্ক করবে? কুরতুবী দুটি উত্তরই নাম ধরে সাজিয়েছেন। কাতাদা ও মুজাহিদের মতে সর্বনামটি তাদের দিকে ফেরে, যারা নবী ﷺ-এর কাছে থেকে গিয়েছিল। হাসানের মতে তা ফেরে বেরিয়ে যাওয়া দলের দিকে, আর তাবারী হাসানের মতটিই বেছে নিয়েছেন। কুরতুবী নিজে মুজাহিদ ও কাতাদার মতকে বেশি স্পষ্ট মনে করেন।"
          },
          {
            "en": "Qatada's wording, as at-Tabari carries it, is direct: let those who sat with the Prophet of Allah gain understanding, and let them warn those who went out when they return. A report from Ibn Abbas through Ali ibn Abi Talha fills in the scene. When the expeditions came back, those who had stayed told them that Qur'an had come down after they left and that they had learned it; the returning party then stayed to learn it while other expeditions were sent. Al-Baghawi, as-Sa'di and the Muyassar also take the staying party as the learners.",
            "bn": "তাবারীর বর্ণনায় কাতাদার কথা সোজাসাপটা। যারা আল্লাহর নবীর কাছে বসে ছিল তারা দ্বীনের বুঝ অর্জন করুক, আর যারা বেরিয়ে গিয়েছিল তারা ফিরলে তাদের সতর্ক করুক। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা দৃশ্যটা পূর্ণ করে। অভিযান ফিরে এলে যারা থেকে গিয়েছিল তারা বলত, তোমরা চলে যাওয়ার পর কুরআন নাযিল হয়েছে, আমরা তা শিখে নিয়েছি। তখন ফিরে আসা দলটি থেকে গিয়ে তা শিখত, আর অন্য অভিযান পাঠানো হতো। বাগাভী, সা'দী আর মুয়াসসারও থেকে যাওয়া দলটিকেই শিক্ষার্থী ধরেন।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari's Case for the Marchers",
          "bn": "অভিযাত্রীদের পক্ষে তাবারীর যুক্তি"
        },
        "p": [
          {
            "en": "Al-Hasan al-Basri's reading, in at-Tabari's chain, runs: let those who went out gain understanding through what Allah shows them of victory over the idolaters and of His help, and let them warn their people when they return. At-Tabari calls this the most correct reading. His first reason is language: nafr, used on its own with nothing attached, is most often used by the Arabs for going out to fight. The purpose clause li-yatafaqqahu follows that verb directly, so it names the aim of the going, not of the staying.",
            "bn": "তাবারীর সনদে হাসান বসরীর ব্যাখ্যা এরকম। যারা বেরিয়েছিল, মুশরিকদের উপর বিজয় আর আল্লাহর সাহায্যের যে দৃশ্য তিনি তাদের দেখান, তা দিয়ে তারা দ্বীনের বুঝ অর্জন করুক। আর ফিরে গিয়ে নিজেদের লোকদের সতর্ক করুক। তাবারী এটাকেই সবচেয়ে সঠিক ব্যাখ্যা বলেন। তাঁর প্রথম কারণ ভাষাগত। নাফর শব্দটি অন্য কিছুর সঙ্গে না জুড়ে একা এলে আরবরা বেশির ভাগ সময় তা দিয়ে যুদ্ধে বের হওয়াই বোঝায়। লিয়াতাফাক্কাহূ অংশটি সরাসরি সেই ক্রিয়ার পরে বসেছে। তাই এটি যাওয়ার উদ্দেশ্য বলছে, থেকে যাওয়ার নয়।"
          },
          {
            "en": "He then answers an objection. If one party's leaving were the cause of the other's understanding, their staying together would have to cause ignorance, and it plainly would not. On the warning, he argues that the marchers set out only because Allah's warning had already reached them, and both parties knew it equally. If either could warn the other, the marchers have the better claim, having seen His power and His help. So for at-Tabari 'their people' are the unbelievers of the marchers' own clan, warned of what befell the defeated. For Qatada they are the returning fighters.",
            "bn": "এরপর তিনি একটি আপত্তির জবাব দেন। এক দলের চলে যাওয়াই যদি অন্য দলের বুঝের কারণ হয়, তবে সবাই একসঙ্গে থাকলে তা হতো অজ্ঞতার কারণ। অথচ স্পষ্টতই তা হতো না। সতর্ক করার ব্যাপারে তাঁর যুক্তি হলো, অভিযাত্রীরা বেরিয়েছিলই এ কারণে যে আল্লাহর সতর্কবাণী আগেই তাদের কাছে পৌঁছেছিল। সে সতর্কবাণী দুই দলই সমানভাবে জানত। কেউ যদি অপরকে সতর্ক করার যোগ্য হয়, তবে অভিযাত্রীরাই বেশি যোগ্য, কারণ তারা আল্লাহর শক্তি আর সাহায্য নিজের চোখে দেখেছে। তাই তাবারীর কাছে 'তাদের লোক' মানে অভিযাত্রীদের নিজ গোত্রের অবিশ্বাসীরা। পরাজিতদের পরিণতি যেন তাদের উপরও না নামে, সে জন্য তাদের সতর্ক করা। কাতাদার কাছে 'তাদের লোক' মানে ফিরে আসা যোদ্ধারা।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings the Reports Preserve",
          "bn": "বর্ণনায় সংরক্ষিত আরও পাঠ"
        },
        "p": [
          {
            "en": "At-Tabari begins by noting that the commentators differed over what this verse means. One line, from Mujahid, concerns companions sent into the desert to teach people Islam. They met kindness there and called people to guidance, but were told: we see you have left your companions and come to us. When 9:120 came down, at-Tabari explains, they feared being counted among those who stay behind, and all of them came back. On this reading the verse excused them, and disliked that every one of them should leave.",
            "bn": "তাবারী শুরুতেই বলেন, এ আয়াতের অর্থ নিয়ে তাফসীরকারদের মতভেদ আছে। মুজাহিদের একটি বর্ণনা এমন কয়েকজন সাহাবীকে নিয়ে, যাদের মরু অঞ্চলে পাঠানো হয়েছিল মানুষকে ইসলাম শেখাতে। সেখানে তারা আন্তরিকতা পেয়েছিলেন, মানুষকে হিদায়াতের দিকে ডেকেছিলেন। কিন্তু লোকেরা বলল, দেখছি তোমরা নিজেদের সঙ্গীদের ছেড়ে আমাদের কাছে চলে এসেছ। তাবারী ব্যাখ্যা করেন, ৯:১২০ নাযিল হলে তারা ভয় পেলেন, পেছনে থেকে যাওয়াদের মধ্যে গণ্য হয়ে যান কি না। তাই সবাই ফিরে এলেন। এ পাঠে আয়াতটি তাদের ওজর কবুল করেছে, আর সবার একসঙ্গে চলে আসা অপছন্দ করেছে।"
          },
          {
            "en": "A report from Ibn Abbas through al-Awfi reads the going forth as travel in order to learn: a band from each Arab clan would come to the Prophet ﷺ, ask about their religion, and he would send them home with prayer and zakah to call their people to Islam. Ikrima ties the verse to the hypocrites, who said after 9:39 and 9:120 that the desert people who had not marched were ruined, although some companions had gone out to their own people to teach them. None of these is a confirmed occasion of revelation; at-Tabari lists them as competing readings.",
            "bn": "আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা বের হওয়াকে পড়ে শেখার উদ্দেশ্যে সফর হিসেবে। প্রতিটি আরব গোত্র থেকে একটি দল নবী ﷺ-এর কাছে আসত। দ্বীন সম্পর্কে প্রশ্ন করত, তিনি তাদের নামাজ ও যাকাতের কথা দিয়ে ফেরত পাঠাতেন, যাতে তারা নিজের লোকদের ইসলামের দিকে ডাকে। ইকরিমা আয়াতটিকে জোড়েন মুনাফিকদের সঙ্গে। ৯:৩৯ ও ৯:১২০ নাযিলের পর তারা বলেছিল, যে মরুবাসীরা অভিযানে বের হয়নি তারা ধ্বংস হয়ে গেছে। অথচ কয়েকজন সাহাবী নিজ নিজ লোকদের কাছে গিয়েছিলেন তাদের দ্বীন শেখাতে। এগুলোর কোনোটিই নাযিলের প্রমাণিত প্রেক্ষাপট নয়। তাবারী এগুলোকে পরস্পর ভিন্ন ব্যাখ্যা হিসেবেই সাজিয়েছেন।"
          },
          {
            "en": "A second report from Ibn Abbas, through Ali ibn Abi Talha, says the verse is not about jihad at all. When the lands of Mudar were struck by drought, whole clans came to Madinah out of hardship, claiming Islam falsely; in this report the verse told the Messenger ﷺ that they were not believers, and he sent them back to their clans. The report, like the verse, describes particular people as the text describes them. It licenses no suspicion of any person or community living today, and no verdict on anyone's faith.",
            "bn": "আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর আরেকটি বর্ণনা বলে, আয়াতটি জিহাদ নিয়েই নয়। মুদার গোত্রের এলাকায় খরা নামলে পুরো পুরো গোত্র কষ্টে পড়ে মদীনায় চলে আসত। মুখে ইসলামের দাবি করত, অথচ তা ছিল মিথ্যা। এ বর্ণনামতে আয়াতটি রাসূল ﷺ-কে জানিয়ে দেয় যে তারা মু'মিন নয়, আর তিনি তাদের নিজ নিজ গোত্রে ফেরত পাঠান। বর্ণনাটি, আয়াতের মতোই, নির্দিষ্ট কিছু মানুষের কথা বলে, ঠিক যেভাবে পাঠে আছে। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়কে সন্দেহ করার অনুমতি এতে নেই। কারও ঈমান নিয়ে রায় দেওয়ার অনুমতিও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Party, and a Harder Verb",
          "bn": "একটি দল, আর এক কঠিন ক্রিয়া"
        },
        "p": [
          {
            "en": "Ta'ifah, a party, raises its own question. Al-Qurtubi says the word means a group, though it can fall to two and even to one; here it must mean a group, since knowledge is rarely gained by one person alone and the verbs that follow are plural. He quotes Ibn al-Arabi reporting that Qadi Abu Bakr and Shaykh Abu al-Hasan took it as one man, to argue for acting on a single person's report; Ibn al-Arabi accepts that conclusion but not the route. At-Tabari defines the party as anything from one upwards. The disagreement stands.",
            "bn": "তায়িফা, অর্থাৎ একটি দল, শব্দটি নিজেই একটা প্রশ্ন তোলে। কুরতুবী বলেন, শব্দটির অর্থ একদল মানুষ, তবে দুজন এমনকি একজনের উপরও তা বসতে পারে। এখানে অবশ্য দলই বোঝাতে হবে। কারণ একজন মানুষ একা সাধারণত জ্ঞান অর্জন করে উঠতে পারে না, আর পরের ক্রিয়াগুলো বহুবচনে। তিনি ইবনুল আরাবীর বরাতে জানান, কাযী আবু বকর ও শায়খ আবুল হাসান এখানে দল বলতে একজন মানুষ ধরেছিলেন, একজনের বর্ণনা অনুযায়ী আমল করার পক্ষে যুক্তি হিসেবে। ইবনুল আরাবী সিদ্ধান্তটা মানেন, কিন্তু পথটা মানেন না। তাবারীর সংজ্ঞায় দল মানে একজন থেকে শুরু করে যত জনই হোক। মতভেদটা তাই রয়েই যায়।"
          },
          {
            "en": "The verb is li-yatafaqqahu, not a word for plain learning. Ma'arif al-Qur'an notes that the verse could have said ta'allum, learning, and chose tafaqquh, understanding, in a form that carries the sense of effort and striving over time. Reading the books of religion is not enough, it says, since many outside the faith have read them too. It quotes Abu Hanifah's definition of fiqh: that a person understands what he must do and what he must avoid.",
            "bn": "ক্রিয়াটি লিয়াতাফাক্কাহূ, নিছক শেখার কোনো শব্দ নয়। মাআরিফুল কুরআন খেয়াল করিয়ে দেয়, আয়াতে তাআল্লুম, মানে শেখা, বলা যেত। কিন্তু বেছে নেওয়া হয়েছে তাফাক্কুহ, মানে গভীর বুঝ। শব্দটির গঠনেই আছে পরিশ্রম আর দীর্ঘ সময় ধরে চেষ্টার ইঙ্গিত। শুধু দ্বীনের বই পড়ে ফেলা যথেষ্ট নয়, কারণ দ্বীনের বাইরের অনেকেও সেগুলো পড়েছে। এখানে আবু হানীফার দেওয়া ফিকহের সংজ্ঞা উদ্ধৃত হয়েছে: মানুষ বুঝবে কী তাকে করতেই হবে, আর কী থেকে তাকে বিরত থাকতেই হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Comprehension as Allah's Gift",
          "bn": "বুঝ আল্লাহর দান"
        },
        "p": [
          {
            "en": "No sound hadith in the fetched tafsirs is attached to this verse; the nearest saying is a general one. Al-Bukhari records (71) from Mu'awiyah that the Messenger of Allah ﷺ said: \"If Allah wants to do good to a person, He makes him comprehend the religion. I am just a distributor, but the grant is from Allah. (And remember) that this nation (true Muslims) will keep on following Allah's teachings strictly and they will not be harmed by any one going on a different path till Allah's order (Day of Judgment) is established.\"",
            "bn": "সংগৃহীত তাফসীরগুলোতে এমন কোনো সহীহ হাদীস নেই, যা এ আয়াতের সঙ্গে যুক্ত। সবচেয়ে কাছের হাদীসটি সাধারণ, আয়াতের সঙ্গে বাঁধা নয়। বুখারী (৭১) মুআবিয়া (রাঃ)-এর সূত্রে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"আল্লাহ যার কল্যাণ চান, তাকে দ্বীনের বুঝ দান করেন। আমি কেবল বণ্টনকারী, আর দান করেন আল্লাহ। এ উম্মত আল্লাহর বিধানের উপর অটল থাকবে। ভিন্ন পথে চলা কেউ একজনও আল্লাহর ফয়সালা আসা পর্যন্ত তাদের কোনো ক্ষতি করতে পারবে না।\""
          },
          {
            "en": "Its first verb, yufaqqihhu, comes from the same root as the verse's tafaqquh. Al-Baghawi brings that opening line with his own chain from Ibn Abbas, and al-Qurtubi points to it in Sahih Muslim. Al-Baghawi then divides fiqh in two. Knowing purity, prayer and fasting is owed by every accountable person, zakah by whoever has wealth, hajj by whoever must perform it. Study to the rank of ijtihad and fatwa is a communal duty: if a whole town neglects it, all of them sin; if one from each town takes it up, the duty falls from the rest.",
            "bn": "হাদীসের প্রথম ক্রিয়া ইউফাক্কিহহু এসেছে আয়াতের তাফাক্কুহ শব্দের একই ধাতু থেকে। বাগাভী নিজের সনদে ইবন আব্বাস (রাঃ)-এর সূত্রে শুরুর বাক্যটি এনেছেন, আর কুরতুবী সহীহ মুসলিমে এর উপস্থিতির কথা বলেছেন। এরপর বাগাভী ফিকহকে দুই ভাগে ভাগ করেন। পবিত্রতা, নামাজ আর রোজার জ্ঞান প্রত্যেক দায়িত্বপ্রাপ্ত মানুষের উপর ফরজ। যাকাতের জ্ঞান যার সম্পদ আছে তার উপর, হজের জ্ঞান যার উপর হজ ফরজ তার উপর। আর ইজতিহাদ ও ফতোয়ার স্তর পর্যন্ত পড়াশোনা ফরজে কিফায়া। গোটা শহর তা অবহেলা করলে সবাই গুনাহগার। প্রতিটি শহর থেকে একজন তা আঁকড়ে ধরলে বাকিদের দায় নেমে যায়।"
          },
          {
            "en": "Al-Qurtubi calls the verse a root for the obligation of seeking knowledge, and says that obligation is collective, not owed by every individual. Yet he also quotes Ibn al-Arabi, who says the verse itself only urges and encourages the seeking of knowledge, since obligation is not in the force of its words, and that the duty rests on other evidence. Both statements sit side by side in his commentary.",
            "bn": "কুরতুবী আয়াতটিকে জ্ঞান অন্বেষণ ফরজ হওয়ার একটি মূল দলীল বলেন। তাঁর মতে সে ফরজ সম্মিলিত, প্রত্যেকের উপর আলাদা করে নয়। আবার তিনি ইবনুল আরাবীর কথাও আনেন। ইবনুল আরাবী বলেন, আয়াতটি নিজে শুধু জ্ঞান অন্বেষণে উৎসাহ দেয়, কারণ বাধ্যবাধকতা এর শব্দের জোরে নেই। ফরজ হওয়াটা দাঁড়িয়ে আছে অন্য দলীলের উপর। কুরতুবীর তাফসীরে দুটি কথাই পাশাপাশি রয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying Understanding Home",
          "bn": "বুঝ নিয়ে ঘরে ফেরা"
        },
        "p": [
          {
            "en": "As-Sa'di draws two lessons. The first is the merit of knowledge, and of understanding the religion above all: whoever learns must spread it among people and give them sincere counsel in it, for that spreading is part of its blessing and its reward. A scholar who keeps it to himself, he says, dies and his knowledge dies with him. The second is a principle for every shared need: Muslims should appoint for each public interest people who give it their time and effort, so that the paths differ while the aim stays one.",
            "bn": "সা'দী এখান থেকে দুটি শিক্ষা নেন। প্রথমটি জ্ঞানের মর্যাদা, বিশেষ করে দ্বীনের বুঝের। যে কিছু শিখল, তার দায়িত্ব তা মানুষের মধ্যে ছড়িয়ে দেওয়া আর সে বিষয়ে তাদের আন্তরিক নসীহত করা। এই ছড়িয়ে দেওয়াটাই জ্ঞানের বরকত আর সওয়াবের অংশ। যে আলেম জ্ঞান নিজের মধ্যে আটকে রাখে, তিনি বলেন, সে মারা যায়, আর তার জ্ঞানও তার সঙ্গে মরে যায়। দ্বিতীয়টি প্রতিটি সম্মিলিত প্রয়োজনের জন্য একটি নীতি। প্রতিটি জনকল্যাণের কাজে মুসলিমদের উচিত এমন লোক ঠিক করা, যারা তাতে নিজের সময় আর শ্রম ঢালবে। পথ আলাদা হবে, লক্ষ্য থাকবে এক।"
          },
          {
            "en": "Ma'arif al-Qur'an reads indhar as the warning of a parent who keeps a child from fire, given out of love, and says preaching fails when it sounds like scorn. La'allahum yahdharun, that they may be cautious, tells the one who warns to watch for the effect and try again. The going forth in this verse was a campaign under the Messenger's ﷺ own command; nothing here calls any reader to take up arms today, and the verse licenses nothing against any living person or community.",
            "bn": "মাআরিফুল কুরআন ইনযার শব্দটি পড়ে এমন সতর্কবাণী হিসেবে, যেমন মা-বাবা ভালোবাসা থেকে সন্তানকে আগুন থেকে সরিয়ে রাখেন। সেখানে বলা হয়েছে, ওয়াজ-নসীহত যখন তাচ্ছিল্যের মতো শোনায়, তখন তা কাজে আসে না। লাআল্লাহুম ইয়াহযারূন, যাতে তারা সাবধান হয়। এ কথা বুঝিয়ে দেয়, সতর্ককারীর কাজ ফল কী হলো তা খেয়াল রাখা, আর দরকার হলে আবার চেষ্টা করা। এ আয়াতে যে বের হওয়ার কথা, তা ছিল রাসূল ﷺ-এর নিজের নেতৃত্বে একটি অভিযান। আজকের কোনো পাঠককে অস্ত্র হাতে নেওয়ার ডাক এখানে নেই। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      }
    ]
  },
  "9:124": {
    "sections": [
      {
        "h": {
          "en": "After the Command to Fight",
          "bn": "যুদ্ধের হুকুমের পরে"
        },
        "p": [
          {
            "en": "At-Tawbah is Madinan, and this verse belongs to the surah's closing stretch. 9:122 has just said that the believers should not all march out together, so that a group from every division can stay behind to gain understanding in the religion and warn their people on returning. 9:123 then orders them to fight the disbelievers nearest to them and to let those find harshness in them. Our verse drops marching altogether and moves to a quieter scene: a surah is coming down, and two kinds of listener stand in the same place.",
            "bn": "সূরা তাওবা মাদীনায় নামা সূরা, আর এই আয়াত সূরার শেষ অংশের। ৯:১২২ আয়াতে সদ্য বলা হয়েছে, মু'মিনদের সবার একসঙ্গে যুদ্ধে বেরিয়ে পড়া ঠিক নয়। প্রত্যেক দল থেকে কিছু লোক থেকে যাবে দ্বীনের জ্ঞান অর্জনের জন্য, আর ফিরে গিয়ে নিজের লোকদের সতর্ক করার জন্য। ৯:১২৩ আয়াতে এরপর হুকুম আসে, নিকটবর্তী কাফিরদের বিরুদ্ধে লড়, আর তারা যেন তোমাদের মধ্যে দৃঢ়তা দেখতে পায়। আমাদের আয়াত অভিযানের কথা একেবারে ছেড়ে দিয়ে অনেক শান্ত একটা দৃশ্যে চলে আসে। সূরা নামছে, আর একই জায়গায় দাঁড়িয়ে আছে দুই ধরনের শ্রোতা।"
          },
          {
            "en": "9:125 completes the sentence our verse begins, and 9:126 asks whether they do not see that they are tried each year and still neither repent nor take heed, while 9:127 shows them glancing at each other whenever a surah is revealed and then slipping away. No established occasion of revelation is reported for this verse in the commentaries consulted, so its placement is what there is to read it by. And the verse describes the people it describes; it licenses no verdict about any living person or community.",
            "bn": "আমাদের আয়াত যে বাক্য শুরু করে, ৯:১২৫ আয়াত সেটি শেষ করে। ৯:১২৬ আয়াত জিজ্ঞেস করে, তারা কি দেখে না যে প্রতি বছর তাদের পরীক্ষায় ফেলা হয়, তবু তারা তওবাও করে না, শিক্ষাও নেয় না। ৯:১২৭ আয়াতে দেখা যায়, সূরা নামলেই তারা একে অন্যের দিকে চোখ চাওয়াচাওয়ি করে, তারপর চুপচাপ সরে পড়ে। যে তাফসীরগুলো দেখা হয়েছে, তাতে এই আয়াতের কোনো প্রতিষ্ঠিত নাজিলের ঘটনা নেই। তাই সূরার ভেতরে এর অবস্থানটাই পড়ার সূত্র। আর আয়াতটি যাদের কথা বলছে তাদেরই কথা বলছে; জীবিত কোনো মানুষ বা কোনো সমাজের উপর রায় দেওয়ার অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Eighteen Words, One Verb",
          "bn": "আঠারো শব্দ, একটি ক্রিয়া"
        },
        "p": [
          {
            "en": "Eighteen words, as the mushaf writes them. The verse opens with idha ma, and al-Qurtubi notes that the ma here is sila, a particle that adds no meaning of its own, so the sense is simply whenever. Surah is left indefinite: not a named surah but any surah, on every occasion of its coming down. Then fa-minhum man yaqulu, and among them is he who says, which names nobody. It leaves the speaker inside a group the surah has been describing for many verses already.",
            "bn": "মুসহাফে যেভাবে লেখা, তাতে আয়াতটি ১৮টি শব্দের। শুরু হয় ইযা মা দিয়ে। কুরতুবী বলছেন, এখানকার মা হল সিলা, নিজের আলাদা কোনো অর্থ যোগ করে না, তাই কথাটার মানে দাঁড়ায় শুধু যখনই। সূরা শব্দটি অনির্দিষ্ট রাখা হয়েছে, নাম ধরে কোনো সূরা নয়, যে কোনো সূরা, যতবার নামে ততবার। এরপর ফা-মিনহুম মান ইয়াকূল, তাদের মধ্যে এমনও আছে যে বলে। কারো নাম এখানে আসে না। বক্তাকে রেখে দেওয়া হয় সেই দলটির ভেতরেই, যাদের কথা সূরা বহু আয়াত ধরে বলে আসছে।"
          },
          {
            "en": "The verb is the same in both halves. Zadat-hu, it increased him, in the mocking question; fa-zadat-hum imanan, so it increased them in faith, in the answer. The subject in both is the surah itself, feminine in Arabic, so the grammar holds the actor steady and changes only who receives the action. Ayyukum, which of you, is an interrogative built to be answered with nobody. And imanan is left indefinite as well, an increase in faith with no quantity attached, which leaves room for every size of increase.",
            "bn": "দুই অংশেই ক্রিয়াটা এক। ঠাট্টার প্রশ্নে যাদাতহু, তা তার ঈমান বাড়াল। জবাবে ফাযাদাতহুম ঈমানা, তা তাদের ঈমান বাড়িয়ে দিল। দুই জায়গাতেই কর্তা সেই সূরাটিই, আরবিতে স্ত্রীবাচক। ফলে ব্যাকরণ কর্তাকে অটুট রাখে, বদলায় শুধু কে তা পাচ্ছে। আইয়ুকুম, তোমাদের কে, এমন প্রশ্ন যার আশা করা জবাব হল কেউ না। আর ঈমানা শব্দটিও অনির্দিষ্ট, বৃদ্ধির কোনো পরিমাণ বেঁধে দেওয়া নেই। তাই ছোট বড় সব মাপের বৃদ্ধির জায়গা এতে থাকে।"
          },
          {
            "en": "Fa-amma opens a construction of detailing that cannot stand alone, and 9:125 completes it with wa-amma: but as for those in whose hearts is disease. So the sneering question receives a two-part answer, and only the first part sits in our verse. The closing word is yastabshirun, an istif'al form of the root b-sh-r, the root of bushra, glad tidings. As-Sa'di reads it as the believers carrying the good news to each other; at-Tabari and al-Baghawi render it as plain rejoicing. Either way the gladness is audible.",
            "bn": "ফা-আম্মা এমন এক তাফসীলি গঠন খোলে যা একা দাঁড়াতে পারে না, আর ৯:১২৫ আয়াত ওয়া-আম্মা দিয়ে সেটি পূরণ করে, আর যাদের অন্তরে ব্যাধি আছে। মানে ঠাট্টার প্রশ্নটি দুই ভাগে জবাব পায়, আর তার প্রথম ভাগটাই আমাদের আয়াতে। শেষ শব্দ ইয়াসতাবশিরূন, বা-শীন-রা মূলের ইসতিফআল রূপ, যে মূল থেকে বুশরা, সুসংবাদ। সা'দী এটি পড়েন মু'মিনরা একে অন্যকে সুসংবাদ পৌঁছে দিচ্ছেন বলে। তাবারী ও বাগাভী এর অর্থ দেন সরল আনন্দ। যেভাবেই ধরুন, খুশিটা মুখে প্রকাশ পাওয়া খুশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Question Was For",
          "bn": "প্রশ্নটা কার উদ্দেশে"
        },
        "p": [
          {
            "en": "At-Tabari fills in the scene like this. The speaker is one of the hypocrites whom this surah has been naming, and he addresses the people at large: O people, which of you has this surah increased in faith? At-Tabari then reads the answer as concerning those who believed from among the ones who were asked, which makes the believers the audience of the taunt. Ibn Kathir fills the same gap differently: they say it to each other, hypocrite to hypocrite, and the believers are not addressed at all.",
            "bn": "তাবারী দৃশ্যটা এভাবে ভরে দেন। বক্তা এই সূরা যাদের কথা বলে আসছে সেই মুনাফিকদের একজন, আর সে কথা বলছে সাধারণ লোকদের উদ্দেশে, ওহে লোকসকল, এই সূরা তোমাদের কার ঈমান বাড়াল? তারপর তাবারী জবাবটা পড়েন এভাবে, যাদের এই প্রশ্ন করা হয়েছিল তাদের মধ্যে যারা ঈমান এনেছে তাদের কথাই বলা হচ্ছে। অর্থাৎ খোঁচাটা এসে পড়েছিল মু'মিনদের গায়ে। ইবনু কাসীর একই ফাঁকটা অন্যভাবে ভরেন, তারা কথাটা বলে একে অন্যকে, মুনাফিক থেকে মুনাফিককে, মু'মিনদের কিছু বলাই হচ্ছে না।"
          },
          {
            "en": "Neither reading softens the tone. Al-Baghawi says plainly that the hypocrites used to say this in istihza', mockery, and al-Muyassar glosses the question as spoken in inkar and istihza', denial and derision. So the disagreement is only about where the sneer was aimed, and it should stay a disagreement: at-Tabari has it thrown at the believers, Ibn Kathir has it passed between the mockers. Both readings agree that the question really was asked, and that Allah answered it Himself rather than leaving the believers to defend their own state.",
            "bn": "কোনো পড়াই সুরটা নরম করে না। বাগাভী সোজা বলছেন, মুনাফিকরা কথাটা বলত ইসতিহযা করে, ঠাট্টা করে। মুয়াসসারও প্রশ্নটার অর্থ দেন ইনকার ও ইসতিহযার সঙ্গে বলা কথা, অস্বীকার আর বিদ্রূপ। তাহলে মতভেদটা শুধু এইখানে, খোঁচাটা কার দিকে ছোঁড়া হয়েছিল। আর সেটাকে মতভেদ হিসেবেই রেখে দেওয়া উচিত। তাবারীর কাছে তা মু'মিনদের দিকে, ইবনু কাসীরের কাছে তা ঠাট্টাকারীদের নিজেদের মধ্যে চালাচালি। দুই পড়াই একটা জায়গায় মিলে যায়, প্রশ্নটা সত্যিই করা হয়েছিল, আর মু'মিনদের নিজেদের অবস্থার পক্ষে সাফাই গাইতে না দিয়ে আল্লাহ নিজেই তার জবাব দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith That Rises and Falls",
          "bn": "ঈমান বাড়ে ও কমে"
        },
        "p": [
          {
            "en": "At-Tabari raises an objection against himself. If iman in the speech of the Arabs means affirmation and acknowledgement, how can a surah increase a man's affirmation? His answer is legal rather than emotional. Before the surah came down they were not bound to acknowledge that particular surah or act on it, only by the general faith that whatever the Prophet ﷺ brought from Allah is true. Once it came down, acknowledging this surah by name became obligatory, and so did acting on the rulings and limits inside it. That new obligation, accepted, is the increase.",
            "bn": "তাবারী নিজের বিরুদ্ধেই একটা আপত্তি তোলেন। আরবদের ভাষায় ঈমান মানে যদি সত্য মানা আর স্বীকার করা হয়, তবে একটা সূরা কী করে কারো স্বীকৃতি বাড়ায়? তাঁর জবাব অনুভূতির নয়, হুকুমের। সূরাটি নামার আগে ওই নির্দিষ্ট সূরাকে স্বীকার করা বা তার উপর আমল করা তাদের উপর ফরজ ছিল না। ফরজ ছিল কেবল এই সাধারণ ঈমান, নবী ﷺ আল্লাহর কাছ থেকে যা এনেছেন সবই সত্য। সূরাটি নামার পর এই সূরাকে নাম ধরে স্বীকার করা ফরজ হয়ে গেল, আর ফরজ হল তার ভেতরের হুকুম ও সীমারেখা মেনে চলা। সেই নতুন ফরজটি মেনে নেওয়াই হল বৃদ্ধি।"
          },
          {
            "en": "Ibn Kathir treats the verse as doctrine. It is among the mightiest proofs that faith increases and decreases, which he calls the position of most of the salaf and of the later scholars, and he adds that consensus on it has been reported. He says he set it out at length at the start of his commentary on Sahih al-Bukhari. Al-Qurtubi does not rehearse the argument here, telling his reader he has already given it in Surah Al-Imran, and he brings instead the words of others who had settled it.",
            "bn": "ইবনু কাসীর আয়াতটিকে আকীদার দলিল হিসেবে নেন। ঈমান বাড়ে আর কমে, এই কথার সবচেয়ে বড় দলিলগুলোর একটি এই আয়াত। তিনি বলছেন, এটাই অধিকাংশ সালাফ আর পরের যুগের আলিমদের মত, আর এ নিয়ে ইজমা বর্ণিত হয়েছে বলেও তিনি জানান। সহীহ বুখারীর ব্যাখ্যার শুরুতে তিনি বিষয়টি বিস্তারিত আলোচনা করেছেন বলে উল্লেখ করেন। কুরতুবী এখানে যুক্তিটা আর নতুন করে সাজান না, পাঠককে বলেন সূরা আলে ইমরানে তিনি তা আগেই দিয়েছেন। বদলে তিনি আনেন তাঁদের কথা, যাঁরা প্রশ্নটা আগেই মিটিয়ে রেখেছিলেন।"
          },
          {
            "en": "The first is al-Hasan, who wrote to Umar ibn Abd al-Aziz that faith has sunan and obligations, and whoever completes them has completed his faith while whoever does not has not; al-Qurtubi adds that al-Bukhari mentioned this. Umar's reply stands in the same passage: if I live I will explain them to you, and if I die I am not eager for your company. The second is Ibn al-Mubarak, who said he found no way open but to hold that faith increases, or else he would be rejecting the Qur'an.",
            "bn": "প্রথমজন হাসান, যিনি উমার ইবনু আবদুল আযীযকে লিখেছিলেন, ঈমানের সুনান আছে, ফরজ আছে; যে সেগুলো পূর্ণ করল তার ঈমান পূর্ণ হল, আর যে পূর্ণ করল না তার ঈমান পূর্ণ হল না। কুরতুবী যোগ করেন, বুখারী কথাটা উল্লেখ করেছেন। একই জায়গায় উমারের জবাবও আছে, বেঁচে থাকলে আমি তোমাদের কাছে সেগুলো খুলে বলব, আর মরে গেলে তোমাদের সঙ্গ পাওয়ার লোভ আমার নেই। দ্বিতীয়জন ইবনুল মুবারক, তিনি বলেছিলেন, ঈমান বাড়ে এই কথা ধরা ছাড়া তাঁর সামনে আর কোনো পথ খোলা ছিল না, নইলে তাঁকে কুরআনকেই অস্বীকার করতে হত।"
          }
        ]
      },
      {
        "h": {
          "en": "No Narration Sits Here",
          "bn": "এখানে কোনো হাদিস নেই"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a prophetic narration to it. At-Tabari, al-Qurtubi, as-Sa'di, Ibn Kathir, al-Baghawi, Ma'arif al-Qur'an and al-Muyassar all comment on it without bringing a hadith of the Prophet ﷺ, and that is better said plainly than covered with a weak report. What the tafsir carries here is the speech of the generations who read it. At-Tabari transmits Ibn Abbas (RA): when a surah came down they believed in it, so Allah increased them in faith and affirmation, and they used to rejoice.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এখানে নবী ﷺ এর কোনো হাদিস জুড়ে দেয়নি। তাবারী, কুরতুবী, সা'দী, ইবনু কাসীর, বাগাভী, মাআরিফুল কুরআন এবং মুয়াসসার সবাই আয়াতটির ব্যাখ্যা দিয়েছেন কোনো মারফূ হাদিস না এনে। দুর্বল কোনো বর্ণনা দিয়ে জায়গাটা ভরে দেওয়ার চেয়ে কথাটা সোজা বলে দেওয়াই ভালো। তাফসীর এখানে যা বহন করে তা হল আয়াতটি যাঁরা পড়েছেন সেই প্রজন্মগুলোর কথা। তাবারী ইবনু আব্বাস (রাঃ) থেকে আনেন, সূরা নামলে তাঁরা তার উপর ঈমান আনতেন, তাতে আল্লাহ তাঁদের ঈমান ও সত্য মানা বাড়িয়ে দিতেন, আর তাঁরা খুশিতে ভরে উঠতেন।"
          },
          {
            "en": "At-Tabari also records ar-Rabi' glossing so it increased them in faith with a single word: khashyah, awe. Ma'arif al-Qur'an relays from al-Mazhari a saying of Ali (RA) that faith enters the heart as a point of light, and as it grows the light spreads until the whole heart is lit, while disbelief and hypocrisy begin as a black spot that widens with every sin. That is a picture of how faith moves, offered here as exactly that, not as a narration this verse carries.",
            "bn": "তাবারী রাবী'র মন্তব্যও রাখেন। তা তাদের ঈমান বাড়িয়ে দিল, এর ব্যাখ্যায় তিনি বলেছেন মাত্র একটি শব্দ, খাশইয়াত, ভয়মিশ্রিত সম্ভ্রম। মাআরিফুল কুরআন মাযহারী থেকে আলী (রাঃ)-এর কথা তুলে আনে, ঈমান দিলে ঢোকে আলোর বিন্দু হয়ে, আর যত বাড়ে আলো তত ছড়ায়, শেষে গোটা দিল আলোয় ভরে যায়; আর কুফুরি আর মুনাফিকি শুরু হয় কালো একটা দাগ হয়ে, প্রতিটি গুনাহে সেই দাগ বড় হতে থাকে। এটি ঈমানের চলাফেরার একটা ছবি, এখানে ঠিক সেভাবেই আনা হল, এই আয়াতের নিজের বহন করা বর্ণনা হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses Where Faith Grew",
          "bn": "যেখানে ঈমান বেড়েছিল"
        },
        "p": [
          {
            "en": "8:2 makes the second half of our verse part of the definition of a believer: when Allah's verses are recited to them, it increases them in faith, and upon their Lord they rely. 48:4 shows the same growth from the giving side, saying that He sent down tranquility into the hearts of the believers so that they would increase in faith along with their faith. Between the two, the recitation is the occasion and Allah is the giver of whatever gets added.",
            "bn": "৮:২ আয়াত আমাদের আয়াতের দ্বিতীয় ভাগটিকে মু'মিনের পরিচয়ের অংশ বানিয়ে দেয়, তাদের কাছে আল্লাহর আয়াত পড়া হলে তা তাদের ঈমান বাড়ায়, আর তারা তাদের রবের উপরই ভরসা করে। ৪৮:৪ আয়াত একই বৃদ্ধিকে দেখায় দেওয়ার দিক থেকে, তিনিই মু'মিনদের দিলে প্রশান্তি নামিয়ে দেন যাতে তারা নিজেদের ঈমানের সঙ্গে আরও ঈমান বাড়িয়ে নেয়। দুই আয়াত মিলিয়ে দাঁড়ায়, তিলাওয়াত হল উপলক্ষ, আর যা যোগ হয় তার দাতা আল্লাহ।"
          },
          {
            "en": "Ibn Kathir brings 17:82 to the verse immediately after ours: We send down of the Qur'an what is healing and mercy for the believers, but it increases the wrongdoers only in loss. 2:10 turns the same verb the other way near the opening of the Qur'an, where there is disease in their hearts and Allah has increased their disease. So zada by itself promises no direction. It records what a heart did with what came down.",
            "bn": "আমাদের আয়াতের ঠিক পরের আয়াতটির সঙ্গে ইবনু কাসীর মিলিয়ে দেন ১৭:৮২, আমি কুরআন থেকে তা নামাই যা মু'মিনদের জন্য আরোগ্য ও রহমত, কিন্তু জালিমদের তা ক্ষতিই বাড়ায়। ২:১০ আয়াতে কুরআনের শুরুর দিকেই একই ক্রিয়া উল্টোমুখে ঘোরে, তাদের অন্তরে ব্যাধি, আর আল্লাহ তাদের ব্যাধি বাড়িয়ে দিয়েছেন। মানে যাদা শব্দটি নিজে কোনো দিক ঠিক করে দেয় না। যা নেমেছে তা নিয়ে দিলটা কী করল, সেটাই সে লিখে রাখে।"
          },
          {
            "en": "10:58 gives the last word of our verse the force of a command: say, in the bounty of Allah and in His mercy, in that let them rejoice, it is better than what they accumulate. The believers of 9:124 are already doing what 10:58 orders, and doing it about the same thing, what has just been sent down. Their gladness is not a temperament. It is obedience aimed at the right object, while the people beside them find nothing in the arrival worth a second glance.",
            "bn": "১০:৫৮ আয়াত আমাদের আয়াতের শেষ শব্দটিকে হুকুমের জোর দেয়, বল, আল্লাহর অনুগ্রহ ও রহমতে, তাতেই তারা আনন্দিত হোক, তারা যা জমা করছে তার চেয়ে তা উত্তম। ৯:১২৪ আয়াতের মু'মিনরা ১০:৫৮ যা হুকুম দেয় তা আগেই করছেন, আর করছেন একই জিনিস নিয়ে, সদ্য যা নেমেছে তা নিয়ে। তাঁদের খুশিটা স্বভাবের ব্যাপার নয়। ওটা সঠিক জিনিসের দিকে তাক করা আমল। আর পাশের লোকেরা সেই নামাটার মধ্যে দ্বিতীয়বার তাকানোর মতো কিছুই পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Surah Comes Down Today",
          "bn": "আজও সূরা নেমে আসে"
        },
        "p": [
          {
            "en": "Revelation has ended; the arriving has not. Every time a passage is recited to you, or read in a translation you can follow, you are standing where the two groups in this verse stood. Ma'arif al-Qur'an draws the practical line: reciting the verses, pondering them, and acting on what they say is what carries a person forward in faith. That makes the increase measurable in ordinary units, a page read slowly instead of quickly, and one ruling inside it actually obeyed this week.",
            "bn": "ওহি নামা শেষ হয়েছে, পৌঁছানো শেষ হয়নি। যখনই কোনো অংশ আপনার সামনে তিলাওয়াত হয়, বা আপনি বোঝেন এমন কোনো অনুবাদে পড়া হয়, আপনি ঠিক সেই জায়গায় দাঁড়িয়ে যেখানে এই আয়াতের দুই দল দাঁড়িয়ে ছিল। মাআরিফুল কুরআন কাজের কথাটা টেনে দেয়, আয়াত তিলাওয়াত করা, তা নিয়ে ভাবা আর সেই অনুযায়ী আমল করাই মানুষকে ঈমানে এগিয়ে নেয়। এতে বৃদ্ধিটা সাধারণ মাপে ধরা পড়ে, তাড়াহুড়োর বদলে ধীরে পড়া একটা পৃষ্ঠা, আর তার ভেতরের একটা হুকুম এই সপ্তাহে সত্যিই মেনে চলা।"
          },
          {
            "en": "As-Sa'di lists what the increase is made of, every item something a person can do: knowing the surah, understanding it, holding it as belief, acting on it, wanting good, and holding back from evil. He reads the closing word as the believers passing the good news to each other, which he says shows breasts opened to Allah's verses, hearts at rest, and quick compliance with what the verses urge. Ma'arif reports the Companions' habit in the same spirit: sit together a while and remind each other, so that faith increases.",
            "bn": "সা'দী লিখে দেন বৃদ্ধিটা কী কী দিয়ে গড়া, আর প্রতিটি জিনিসই মানুষের করার মতো, সূরাটি জানা, তা বোঝা, তা বিশ্বাস হিসেবে ধরা, তার উপর আমল করা, ভালো কাজের আগ্রহ, আর খারাপ কাজ থেকে হাত গুটিয়ে নেওয়া। শেষ শব্দটিকে তিনি পড়েন মু'মিনরা একে অন্যকে সুসংবাদ পৌঁছে দিচ্ছেন বলে, আর বলেন, এতে বোঝা যায় আল্লাহর আয়াতের জন্য তাঁদের বুক খুলে গেছে, দিল শান্ত হয়েছে, আর আয়াত যেদিকে ডাকে সেদিকে তাঁরা দ্রুত সাড়া দেন। মাআরিফুল কুরআন সেই সুরেই সাহাবীদের অভ্যাসের কথা বলে, চলো কিছুক্ষণ বসি আর একে অন্যকে মনে করিয়ে দিই, যাতে ঈমান বাড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for the Increase",
          "bn": "বৃদ্ধিটাই চেয়ে নেওয়া"
        },
        "p": [
          {
            "en": "The verse is a statement, not a supplication, so what follows is composed here in its own vocabulary and not narrated, and it is offered as exactly that: O Allah, increase us in faith by what You have sent down, and make us among those who rejoice at it. Every word in it is taken from 9:124, and it asks for what the verse says Allah actually does for those who believe.",
            "bn": "আয়াতটি সংবাদ, দু'আ নয়। তাই নিচের দু'আটি আয়াতের নিজের শব্দ থেকে এখানেই গড়া, বর্ণিত কোনো দু'আ নয়, আর ঠিক সেভাবেই দেওয়া হচ্ছে। হে আল্লাহ, আপনি যা নামিয়েছেন তা দিয়ে আমাদের ঈমান বাড়িয়ে দিন, আর আমাদের তাদের অন্তর্ভুক্ত করুন যারা তাতে আনন্দিত হয়। এর প্রতিটি শব্দ ৯:১২৪ আয়াত থেকে নেওয়া, আর যা চাওয়া হচ্ছে তা সেটাই, আয়াত বলছে যারা ঈমান আনে তাদের জন্য আল্লাহ যা সত্যিই করেন।"
          },
          {
            "en": "There is also a Qur'anic supplication built on the very same verb, and it belongs beside the words above: 20:114 teaches rabbi zidni ilman, my Lord, increase me in knowledge. Put the two requests together and the order of this verse is kept, since as-Sa'di placed knowing the surah first among the things the increase is made of. Ask for the knowledge and for the faith, and ask while you are reading, because reading is the moment the verse is describing.",
            "bn": "একই ক্রিয়ার উপর গড়া কুরআনের একটা দু'আও আছে, আর উপরের কথাগুলোর পাশেই তার জায়গা। ২০:১১৪ আয়াত শেখায় রাব্বি যিদনী ইলমা, হে আমার রব, আমার জ্ঞান বাড়িয়ে দিন। দুই চাওয়া পাশাপাশি রাখলে এই আয়াতের ক্রমটাই রক্ষা পায়, কারণ সা'দী বৃদ্ধির উপকরণগুলোর মধ্যে সূরাটি জানাকেই আগে রেখেছেন। জ্ঞানও চান, ঈমানও চান, আর চান পড়ার সময়েই; কারণ পড়াটাই সেই মুহূর্ত যার কথা আয়াতটি বলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions From the Two Halves",
          "bn": "দুই ভাগ থেকে প্রশ্ন"
        },
        "p": [
          {
            "en": "Three to sit with. When a passage of the Qur'an reaches me this week, what is different in the hour after it, and if nothing is, what is that telling me? The mockers asked which of you this increased; put honestly rather than as a sneer, what would I have to answer about the last surah I heard? And as-Sa'di's list runs from knowing through understanding to acting: at which of those steps does my own reading usually come to a stop?",
            "bn": "৩টি প্রশ্ন নিয়ে বসুন। এই সপ্তাহে কুরআনের কোনো অংশ আমার কাছে পৌঁছালে তার পরের ঘণ্টায় কী বদলায়, আর কিছুই না বদলালে সেটা আমাকে কী বলছে? ঠাট্টাকারীরা জিজ্ঞেস করেছিল, এতে তোমাদের কার ঈমান বাড়ল; খোঁচা নয়, সোজাসুজি প্রশ্ন হিসেবে এলে শেষ যে সূরা শুনেছি তার ব্যাপারে আমার কী জবাব থাকত? আর সা'দীর তালিকা জানা থেকে বোঝা হয়ে আমলে গিয়ে ঠেকে; আমার পড়া সাধারণত এর কোন ধাপে এসে থেমে যায়?"
          },
          {
            "en": "Two more. The believers here were glad out loud and carried the news to each other, so when did I last say anything to another person about something in the Qur'an that had just moved me? And at-Tabari made the increase the fresh obligation that a revealed surah lays on a person: what has the Qur'an obliged me to that I have known about for years and have still not begun?",
            "bn": "আরও দুটি প্রশ্ন। এখানকার মু'মিনরা খুশিটা চেপে রাখেননি, মুখে প্রকাশ করেছেন, খবরটা একে অন্যকে জানিয়েছেন। কুরআনের কোনো কথা সবে মন ছুঁয়ে গেছে আর আমি সেটা অন্য কাউকে বলেছি, এমন শেষ কবে হয়েছে? আর তাবারীর কাছে এই বৃদ্ধি মানে নতুন ফরজ, যা নাজিল হওয়া সূরা মানুষের কাঁধে চাপিয়ে দেয়। কুরআনের কোন ফরজটা আমি বছরের পর বছর ধরে জানি, অথচ আজও শুরুই করিনি?"
          }
        ]
      }
    ]
  },
  "9:126": {
    "sections": [
      {
        "h": {
          "en": "Between Two Arrivals of a Surah",
          "bn": "দুই সূরা নাযিলের মাঝখানে"
        },
        "p": [
          {
            "en": "At-Tawbah is closing, and its last passages keep returning to one scene: a surah comes down, and the hypocrites react. 9:124 and 9:125 have just set out the two effects, faith added to the believers and filth added to the filth of the diseased; that pair is treated at 9:124 and is not retold here. 9:127 will show the hypocrites glancing at each other whenever a surah arrives, and slipping away. Our verse stands between those two scenes and looks across a whole year.",
            "bn": "সূরা তাওবা শেষের দিকে, আর এর শেষ অংশগুলো বারবার একটা দৃশ্যে ফিরে আসে। একটা সূরা নাযিল হয়, আর মুনাফিকরা তাতে সাড়া দেয় নিজেদের মতো করে। ৯:১২৪ ও ৯:১২৫ এইমাত্র দুই রকম ফল দেখিয়েছে: মু’মিনদের ঈমান বাড়ে, আর রোগা অন্তরের নাপাকির উপর নাপাকি জমে। সে জোড়ার আলোচনা ৯:১২৪-এ হয়ে গেছে, এখানে আর ফিরে বলা হবে না। ৯:১২৭ দেখাবে, সূরা নাযিল হলেই তারা একে অন্যের দিকে তাকায়, তারপর চুপিসারে সরে পড়ে। আমাদের আয়াত এ দুই দৃশ্যের মাঝখানে দাঁড়িয়ে, তবে চোখ রাখে গোটা বছরের উপর।"
          },
          {
            "en": "None of the commentaries fetched for this verse gives an occasion of revelation for it, so it is read in its place, and the place fixes its subject. Ibn Kathir opens with these hypocrites, at-Tabari with those in whose hearts is the disease of hypocrisy, and al-Muyassar with the hypocrites, while as-Sa'di says the verse rebukes them for persisting in their disbelief and hypocrisy. 9:125 ended with them dying as disbelievers. This verse shows the road to that end: trial after trial, each passed by.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর শানে নুযূল দেয় না। তাই আয়াতটি পড়তে হয় তার জায়গায় রেখে, আর জায়গাই ঠিক করে দেয় কাদের কথা হচ্ছে। ইবন কাসীর শুরু করেন এই মুনাফিকদের কথা বলে, তাবারী বলেন যাদের অন্তরে নিফাকের রোগ, মুয়াসসারও বলে মুনাফিকদের কথা। আর সা'দী বলেন, কুফর ও নিফাকে অটল থাকার জন্য আয়াতটি তাদের ধমক দিচ্ছে। ৯:১২৫ শেষ হয়েছে কাফির অবস্থায় তাদের মৃত্যুর কথায়। এ আয়াত দেখায় সেই শেষে পৌঁছানোর পথ: একটার পর একটা পরীক্ষা, আর প্রতিটিকে পাশ কাটিয়ে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reproach Inside a Question",
          "bn": "না-বোধক প্রশ্নে তিরস্কার"
        },
        "p": [
          {
            "en": "Awa la yarawna: do they not see? The question is negative, and a negative question of this kind is a reproach, not a request for information. At-Tabari reads it as tawbikh, a rebuke from Allah to them, and as-Sa'di's first word on the verse is muwabbikhan, rebuking. Then yuftanuna, they are tried. Ibn Kathir glosses it as yukhtabaruna, they are tested, and al-Baghawi as yubtaluna, they are afflicted.",
            "bn": "আওয়ালা ইয়ারাওনা: তারা কি দেখে না? প্রশ্নটা না-বোধক, আর এমন প্রশ্ন কিছু জানতে চায় না, তিরস্কার করে। তাবারী একে পড়েন তাওবীখ হিসেবে, অর্থাৎ তাদের প্রতি আল্লাহর ভর্ৎসনা। সা'দীও আয়াতের আলোচনা শুরু করেন মুওয়াব্বিখান শব্দে, মানে ধমক দিয়ে। এরপর ইউফতানূনা, তাদের ফিতনায় ফেলা হয়। ইবন কাসীর এর অর্থ করেন ইউখতাবারূনা, তাদের যাচাই করা হয়। বাগাভী বলেন ইউবতালূনা, তাদের বিপদে ফেলা হয়।"
          },
          {
            "en": "Fi kulli 'amin marratan aw marratayn: in every year once or twice. At-Tabari takes the count at face value and spreads it over time: in some years He tests them once, and in some years twice. Ma'arif al-Qur'an reads it the other way, saying the count does not signify the numbers as such; its purpose is to stress that the chain of action and reaction keeps moving and they take no lesson from it. The two readings differ on the arithmetic and agree that the trials kept coming.",
            "bn": "ফী কুল্লি ‘আমিন মাররাতান আও মাররাতাইন: প্রতি বছর একবার বা দুবার। তাবারী সংখ্যাটা আক্ষরিক অর্থেই নেন এবং সময়ের উপর ভাগ করে দেন। কোনো বছর আল্লাহ তাদের একবার পরীক্ষা করেন, কোনো বছর দুবার। মাআরিফুল কুরআন পড়ে উল্টো দিক থেকে। তার মতে এখানে সংখ্যা দিয়ে গোনা উদ্দেশ্য নয়। উদ্দেশ্য এ কথায় জোর দেওয়া যে কাজ আর তার ফলের ধারা থামে না, অথচ তারা তা থেকে কোনো শিক্ষা নেয় না। দুই পাঠের অমিল হিসাবের জায়গায়, আর মিল এখানে যে পরীক্ষা আসতেই থাকত।"
          },
          {
            "en": "Thumma la yatubuna wa la hum yadhdhakkaruna: then they do not repent, nor do they take heed. At-Tabari paraphrases the then with care: then they, along with the affliction that comes down on them from Allah and the test that confronts them, do not turn back. He glosses the last word as yatadhakkaruna, the same verb in its fuller form. The verse names how often it came and leaves open what it was, and the commentators divided exactly there.",
            "bn": "সুম্মা লা ইয়াতূবূনা ওয়া লা হুম ইয়াযযাক্কারূন: তবু তারা তওবা করে না, উপদেশও নেয় না। ‘সুম্মা’ বা ‘তবু’ শব্দটি তাবারী খুলে বলেন যত্ন নিয়ে: আল্লাহর পক্ষ থেকে বিপদ নেমে আসে, পরীক্ষা সামনে এসে দাঁড়ায়, এর পরেও তারা ফিরে আসে না। শেষ শব্দটির অর্থ তিনি করেন ইয়াতাযাক্কারূন দিয়ে, একই ক্রিয়ার পূর্ণ রূপ। কতবার এসেছে আয়াত তা জানায়, কী এসেছে তা খোলা রাখে। আর তাফসীরকারদের মত ভাগ হয়েছে ঠিক এখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Hamza Reads It With Ta'",
          "bn": "হামযার পাঠে তা হরফ"
        },
        "p": [
          {
            "en": "The opening word has a reading difference, and three of the commentaries record it. At-Tabari says the general body of readers in the cities read yarawna, with ya', meaning: do these people, in whose hearts is the disease of hypocrisy, not see? Hamza read tarawna, with ta', meaning: do you not see, O believers, that they are tried? At-Tabari's choice is the ya', taken as a rebuke from Allah to them, because the authoritative readers of the cities agree on it and its meaning is sound.",
            "bn": "আয়াতের প্রথম শব্দে কিরাআতের ভিন্নতা আছে, আর তিনটি তাফসীর তা উল্লেখ করেছে। তাবারী বলেন, বিভিন্ন শহরের অধিকাংশ কারী পড়েছেন ‘ইয়ারাওনা’, ইয়া হরফ দিয়ে। অর্থ দাঁড়ায়: যাদের অন্তরে নিফাকের রোগ, তারা কি দেখে না? হামযা পড়েছেন ‘তারাওনা’, তা হরফ দিয়ে। তখন অর্থ: হে মু’মিনগণ, তোমরা কি দেখো না যে তাদের পরীক্ষায় ফেলা হয়? তাবারী বেছে নেন ইয়া, আল্লাহর পক্ষ থেকে তাদের প্রতি ধমক হিসেবে। কারণ, শহরগুলোর নির্ভরযোগ্য কারীরা এ পাঠে একমত, আর এর অর্থও সঠিক।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both add Ya'qub to Hamza for the ta', and they describe its addressee a little differently: al-Qurtubi calls it a report about the hypocrites addressed to the believers, al-Baghawi the Prophet ﷺ addressing the believers. Al-Qurtubi alone records two more readings. Al-A'mash read awa lam yaraw, and Talha ibn Musarrif read awa la tara, which al-Qurtubi says is the reading of Ibn Mas'ud (RA), addressed to the Prophet ﷺ. On every reading the hypocrites are the ones being tried; only the onlooker changes.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই তা-এর পাঠে হামযার সঙ্গে ইয়াকুবের নামও যোগ করেন। তবে কাকে সম্বোধন করা হচ্ছে, তা তাঁরা একটু ভিন্নভাবে বলেন। কুরতুবীর মতে এটি মুনাফিকদের সম্পর্কে খবর, যা মু’মিনদের শোনানো হচ্ছে। বাগাভীর মতে নবী ﷺ মু’মিনদের সম্বোধন করছেন। আরও দুটি পাঠ শুধু কুরতুবী উল্লেখ করেন। আ'মাশ পড়েছেন ‘আওয়ালাম ইয়ারাও’। আর তালহা ইবন মুসাররিফ পড়েছেন ‘আওয়ালা তারা’, যা কুরতুবীর ভাষায় ইবন মাসউদ (রাঃ)-এর পাঠ, আর এতে সম্বোধন নবী ﷺ-কে। যে পাঠই ধরুন, পরীক্ষায় পড়ছে মুনাফিকরাই। বদলায় শুধু কে তাকিয়ে দেখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hunger, Campaigns and Lies",
          "bn": "ক্ষুধা, অভিযান আর মিথ্যা"
        },
        "p": [
          {
            "en": "At-Tabari records that the people of interpretation differed over what the trial was. The first answer is Mujahid's: bis-sanati wal-ju', by the year of drought and by hunger. At-Tabari carries it through four chains, and in one of them Mujahid says instead that they are afflicted with punishment every year once or twice. Ibn Kathir reports Mujahid's drought and hunger, while al-Qurtubi and al-Baghawi give his words as drought and hardship.",
            "bn": "পরীক্ষাটা কী ছিল, তা নিয়ে তাফসীরবিদদের মতভেদ তাবারী উল্লেখ করেছেন। প্রথম উত্তর মুজাহিদের: বিস-সানাতি ওয়াল-জূ‘, অর্থাৎ খরার বছর আর ক্ষুধা দিয়ে। তাবারী এটি এনেছেন চারটি সনদে। তার একটিতে মুজাহিদ অবশ্য বলেছেন, প্রতি বছর একবার বা দুবার তাদের আযাব দিয়ে পরীক্ষা করা হয়। ইবন কাসীরও মুজাহিদের খরা আর ক্ষুধার কথাই বর্ণনা করেন। আর কুরতুবী ও বাগাভী তাঁর কথা উদ্ধৃত করেন দুর্ভিক্ষ আর কষ্টের শব্দে।"
          },
          {
            "en": "The second answer is Qatada's: they are tried by going out on campaign once or twice a year, and at-Tabari records the same from al-Hasan. Al-Qurtubi lists Qatada, al-Hasan and Mujahid together for campaigns and jihad with the Prophet ﷺ, adding that they see the victory Allah promised and still do not repent. The third is from Hudhayfa (RA): we used to hear every year a lie or two, and large crowds of people went astray by it. At-Tabari files it under lies the idolaters spread about the Messenger ﷺ and his Companions.",
            "bn": "দ্বিতীয় উত্তর কাতাদার: অভিযানে বের হওয়ার ডাক দিয়ে বছরে একবার বা দুবার তাদের পরীক্ষা করা হয়। তাবারী একই কথা হাসান থেকেও বর্ণনা করেন। কুরতুবী কাতাদা, হাসান ও মুজাহিদকে এক সঙ্গে উল্লেখ করেন নবী ﷺ-এর সঙ্গে অভিযান ও জিহাদের মতের পক্ষে। তিনি যোগ করেন, আল্লাহ যে বিজয়ের ওয়াদা দিয়েছিলেন তারা তা চোখে দেখে, তবুও তওবা করে না। তৃতীয় উত্তর হুযাইফা (রাঃ)-এর: আমরা প্রতি বছর একটি বা দুটি মিথ্যা শুনতাম, আর তাতে বহু মানুষ পথ হারাত। তাবারী এটি রেখেছেন সেই মতের অধীনে, যেখানে মুশরিকরা রাসূল ﷺ ও তাঁর সাহাবিদের নিয়ে মিথ্যা ছড়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Sickness, Exposure, Broken Pledges",
          "bn": "অসুখ, মুখোশ খোলা, ভাঙা অঙ্গীকার"
        },
        "p": [
          {
            "en": "Other names bring other trials. Al-Qurtubi gives 'Atiyya: by illnesses and pains, and the same line calls them rawa'id al-mawt, the forerunners of death. Al-Baghawi's own gloss is illnesses and hardships, and he then reports three more views. Muqatil ibn Hayyan: they are disgraced by their hypocrisy being brought into the open. 'Ikrima: they play the hypocrite, then believe, then play the hypocrite again. Yaman: they break their covenant once or twice a year.",
            "bn": "অন্য নামের সঙ্গে আসে অন্য পরীক্ষার কথা। কুরতুবী আতিয়্যার মত দেন: রোগ আর যন্ত্রণা দিয়ে। সেই বাক্যেই এগুলোকে বলা হয়েছে রাওয়াইদুল মাওত, মৃত্যুর আগাম দূত। বাগাভীর নিজের ব্যাখ্যা: রোগব্যাধি আর কষ্ট দিয়ে। এরপর তিনি আরও তিনটি মত আনেন। মুকাতিল ইবন হাইয়ান বলেন, তাদের নিফাক প্রকাশ করে দিয়ে লাঞ্ছিত করা হয়। ইকরিমা বলেন, তারা মুনাফিকি করে, তারপর ঈমান আনে, তারপর আবার মুনাফিকি করে। ইয়ামান বলেন, বছরে একবার বা দুবার তারা অঙ্গীকার ভাঙে।"
          },
          {
            "en": "The later commentaries combine. Al-Muyassar names drought and hardship together with the exposure of the hypocrisy they conceal. As-Sa'di names the afflictions and illnesses that strike them and the divine commands meant to test them. Allah tests them, he says, as is His way with all nations, with ease and adversity, with commands and prohibitions, so that they return to Him. Ma'arif al-Qur'an points to events. They saw their allies, the disbelievers of Makkah, defeated, and they faced disgrace when their hypocrisy was exposed.",
            "bn": "পরের যুগের তাফসীরগুলো কয়েকটি মত মিলিয়ে নেয়। মুয়াসসার খরা আর কষ্টের সঙ্গে যোগ করে তাদের লুকানো নিফাক ফাঁস হয়ে যাওয়ার কথা। সা'দী বলেন, তাদের উপর যে বিপদ আর অসুখ আসে, আর যে ঐশী হুকুম তাদের যাচাই করার জন্য দেওয়া হয়, সবই এই পরীক্ষা। সব জাতির বেলায় আল্লাহর যে রীতি, সেভাবেই তিনি তাদের পরীক্ষা করেন সচ্ছলতা আর দুর্দশা দিয়ে, আদেশ আর নিষেধ দিয়ে, যাতে তারা তাঁর দিকে ফিরে আসে। মাআরিফুল কুরআন দেখায় ঘটনার দিকে। মক্কার কাফিররা ছিল তাদের মিত্র, তারা তাদের পরাজয় দেখেছে। আর নিফাক ফাঁস হলে নিজেরাও অপমানিত হয়েছে।"
          },
          {
            "en": "At-Tabari does not choose. The likeliest thing to say, he writes, is that Allah made His believing servants marvel at these hypocrites and rebuked them for how little they took heed. The admonitions could be the hardships of hunger and drought; they could be the help He showed His Messenger against those who disbelieved; they could be what the Muslims saw of their hypocrisy as they leaned towards the idolaters' rumours. No report settles one over the others, so he keeps to the plain wording: they are tested each year by what should restrain them, and are not restrained.",
            "bn": "তাবারী কোনো একটি মত বেছে নেন না। তিনি লেখেন, সবচেয়ে সঠিক কথা হলো, আল্লাহ তাঁর মু’মিন বান্দাদের এই মুনাফিকদের অবস্থা দেখে অবাক হতে বলেছেন, আর মুনাফিকদের ধমক দিয়েছেন উপদেশ গ্রহণে তাদের গাফিলতির জন্য। সেই উপদেশ হতে পারে ক্ষুধা আর দুর্ভিক্ষের কষ্ট। হতে পারে কাফিরদের বিরুদ্ধে তাঁর রাসূলকে দেওয়া সাহায্য। আবার হতে পারে মুশরিকদের গুজবের দিকে ঝুঁকে পড়ায় মুসলিমদের সামনে তাদের যে নিফাক ধরা পড়ত, সেটাও। কোনো বর্ণনা একটিকে অন্যগুলোর উপর প্রাধান্য দেয় না। তাই তিনি আয়াতের বাহ্যিক অর্থেই থামেন: প্রতি বছর এমন কিছু দিয়ে তাদের পরীক্ষা হয়, যা তাদের থামানোর কথা, অথচ তারা থামে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Things Left Undone",
          "bn": "যে দুটি কাজ বাকি রইল"
        },
        "p": [
          {
            "en": "The verse charges them with two failures, and Ibn Kathir divides them by time. La yatubuna: they do not repent of their past sins. Wa la hum yadhdhakkaruna: nor do they take heed in what is coming of their affairs. Repentance looks back over what has been done, and taking heed looks ahead to what will be done. A trial invites both, and they gave it neither. At-Tabari says it in his own terms: they do not turn back from their hypocrisy or repent of their disbelief, but persist in it.",
            "bn": "আয়াতটি তাদের বিরুদ্ধে দুটি ব্যর্থতার অভিযোগ আনে, আর ইবন কাসীর দুটিকে ভাগ করেন সময় দিয়ে। লা ইয়াতূবূনা: অতীতের গুনাহ থেকে তারা তওবা করে না। ওয়া লা হুম ইয়াযযাক্কারূন: সামনে তাদের জীবনে যা আসছে, সে বিষয়েও তারা সতর্ক হয় না। তওবার চোখ পেছনে, যা করা হয়ে গেছে তার দিকে। উপদেশ নেওয়ার চোখ সামনে, যা করা হবে তার দিকে। পরীক্ষা দুটোরই ডাক দেয়, আর তারা কোনোটিতেই সাড়া দেয়নি। তাবারী একই কথা বলেন নিজের ভাষায়: তারা নিফাক থেকে ফেরে না, কুফর থেকে তওবা করে না, বরং তাতেই অটল থাকে।"
          },
          {
            "en": "The others fill in what the heeding would have looked like. At-Tabari: taking admonition from the proofs of Allah they see and the signs they witness. As-Sa'di: remembering what benefits them so that they do it, and what harms them so that they leave it. Al-Baghawi ties the repentance to the broken covenant, and the heeding to watching Allah's promise of help and victory to the Muslims come true. Al-Muyassar keeps both together: they neither repent nor take admonition, despite the signs of Allah they see with their own eyes.",
            "bn": "উপদেশ নেওয়াটা কেমন হতো, অন্যরা তা খুলে বলেন। তাবারীর মতে, আল্লাহর যে দলিল তারা দেখে আর যে নিদর্শন চোখের সামনে ঘটে, তা থেকে শিক্ষা নেওয়া। সা'দীর মতে, যা তাদের উপকার করে তা মনে রেখে করে ফেলা, আর যা ক্ষতি করে তা মনে রেখে ছেড়ে দেওয়া। বাগাভী তওবাকে জুড়ে দেন ভাঙা অঙ্গীকারের সঙ্গে। আর উপদেশ নেওয়াকে জুড়ে দেন মুসলিমদের সাহায্য ও বিজয়ের যে ওয়াদা আল্লাহ দিয়েছিলেন, তা সত্য হতে দেখার সঙ্গে। মুয়াসসার দুটোকে এক সঙ্গে রাখে: আল্লাহর নিদর্শন নিজের চোখে দেখেও তারা না তওবা করে, না উপদেশ নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Anas Told the Complainers",
          "bn": "অভিযোগকারীদের প্রতি আনাসের কথা"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a prophetic hadith to its meaning. Ibn Kathir closes his comment with a narration from Anas (RA) about each year being followed by a worse one, which Anas says he heard from the Prophet ﷺ. Ibn Kathir introduces it only with the words in the hadith and names neither a collection nor a grading, and his wording could not be confirmed from what was fetched, so it is not quoted here. A related narration from Anas is in Sahih al-Bukhari.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীরই এর অর্থের সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয় না। ইবন কাসীর তাঁর আলোচনা শেষ করেন আনাস (রাঃ)-এর একটি বর্ণনা দিয়ে। তাতে আছে, প্রতিটি বছরের পরের বছর আগেরটার চেয়ে খারাপ হবে, আর আনাস (রাঃ) বলেন তিনি এ কথা নবী ﷺ-এর কাছে শুনেছেন। ইবন কাসীর শুধু ‘হাদীসে আছে’ বলে এটি আনেন, কোনো গ্রন্থ বা মান উল্লেখ করেন না। তাঁর দেওয়া শব্দগুলো যাচাই করা যায়নি, তাই এখানে তা উদ্ধৃত হলো না। আনাস (রাঃ) থেকে কাছাকাছি একটি বর্ণনা সহীহ বুখারীতে আছে।"
          },
          {
            "en": "Al-Bukhari (7068) records az-Zubayr ibn 'Adi: we came to Anas ibn Malik and complained to him of what we were suffering from al-Hajjaj. He said: Be patient, for no time will come upon you but that the one after it is worse than it, until you meet your Lord. I heard it from your Prophet ﷺ. The narration is general and does not explain this verse. It sits beside it only as a reminder that the years do not grow easier for those who wait, and that the counsel Anas gave for them was patience.",
            "bn": "বুখারী (৭০৬৮) যুবাইর ইবন আদীর বর্ণনা এনেছেন: আমরা আনাস ইবন মালিকের কাছে গেলাম এবং হাজ্জাজের হাতে যে কষ্ট পাচ্ছিলাম তার অভিযোগ করলাম। তিনি বললেন: সবর করো। কারণ তোমাদের উপর এমন কোনো সময় আসবে না, যার পরের সময় তার চেয়ে খারাপ নয়, যতক্ষণ না তোমরা তোমাদের রবের সঙ্গে সাক্ষাৎ করো। এ কথা আমি তোমাদের নবী ﷺ-এর কাছে শুনেছি। এটি একটি সাধারণ বর্ণনা, এ আয়াতের ব্যাখ্যা নয়। আয়াতের পাশে এর জায়গা কেবল এটুকু: অপেক্ষা করে থাকলে বছরগুলো সহজ হয়ে আসে না, আর সে বছরগুলোর জন্য আনাস (রাঃ) যে উপদেশ দিয়েছিলেন, তা হলো সবর।"
          }
        ]
      },
      {
        "h": {
          "en": "Seized With Years of Want",
          "bn": "অভাবের বছর দিয়ে পাকড়াও"
        },
        "p": [
          {
            "en": "The Qur'an uses this pattern elsewhere, and its own verses sit close to Mujahid's reading. 7:130 says Allah seized the people of Pharaoh with years of famine and a shortage of fruits, la'allahum yadhdhakkarun, so that they might take heed: the very thing our verse says the hypocrites would not do. 6:42 and 6:43 describe nations seized with poverty and hardship so that they might humble themselves, then ask why, when the hardship reached them, they did not humble themselves, and answer that their hearts had hardened.",
            "bn": "কুরআনের অন্য জায়গাতেও এই ধারা আছে, আর সে আয়াতগুলো মুজাহিদের ব্যাখ্যার খুব কাছাকাছি। ৭:১৩০ বলে, আল্লাহ ফিরআউনের লোকদের পাকড়াও করেছিলেন দুর্ভিক্ষের বছর আর ফলের ঘাটতি দিয়ে, লা‘আল্লাহুম ইয়াযযাক্কারূন, যাতে তারা উপদেশ নেয়। আমাদের আয়াত বলছে, মুনাফিকরা ঠিক এ কাজটাই করেনি। ৬:৪২ ও ৬:৪৩ বলে, আগের জাতিগুলোকে অভাব আর কষ্ট দিয়ে ধরা হয়েছিল, যাতে তারা বিনীত হয়। তারপর প্রশ্ন আসে, কষ্ট যখন এল, তখন তারা কেন বিনীত হলো না? উত্তরও দেওয়া হয়: তাদের অন্তর কঠিন হয়ে গিয়েছিল।"
          },
          {
            "en": "32:21 states the purpose outright: We will make them taste the nearer punishment before the greater punishment, so that perhaps they will return. And 29:2 uses our verse's own verb: do people think they will be left alone because they say we believe, and they will not be tried, wa hum la yuftanun? Ibn Kathir sets 61:5 beside the very next verse: when they swerved, Allah made their hearts swerve.",
            "bn": "৩২:২১ উদ্দেশ্যটা সরাসরি বলে দেয়: বড় শাস্তির আগে আমি তাদের ছোট শাস্তির স্বাদ দেব, যাতে তারা ফিরে আসে। আর ২৯:২ আমাদের আয়াতের ক্রিয়াটিই ব্যবহার করে: মানুষ কি ভেবেছে, ‘ঈমান এনেছি’ বললেই তাদের ছেড়ে দেওয়া হবে, আর তাদের পরীক্ষা করা হবে না, ওয়া হুম লা ইউফতানূন? পরের আয়াতের পাশে ইবন কাসীর রাখেন ৬১:৫: তারা যখন বাঁকা পথ ধরল, আল্লাহ তাদের অন্তর বাঁকিয়ে দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading Your Own Calendar",
          "bn": "নিজের বছরের হিসাব"
        },
        "p": [
          {
            "en": "One thing first, and plainly. The verse describes the hypocrites of Madinah as the text describes them, and it licenses nothing against any living person or community. No living person may be named a hypocrite on the strength of this verse, whether because hardship keeps finding them or because they did not seem to change after it. Allah knew what was in those hearts and named it; the reader does not know what is in anyone's heart.",
            "bn": "শুরুতেই একটা কথা সোজাসুজি বলা দরকার। আয়াতটি মদীনার মুনাফিকদের বর্ণনা দেয় ঠিক ততটুকু, যতটুকু পাঠে আছে। কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। এ আয়াতের জোরে কোনো জীবিত মানুষকে মুনাফিক বলা যাবে না। তার উপর বারবার বিপদ আসে বলে নয়, বিপদের পরে তাকে বদলাতে দেখা যায়নি বলেও নয়। ওই অন্তরগুলোতে কী ছিল, আল্লাহ জানতেন এবং তিনিই তা প্রকাশ করেছেন। পাঠক কারও অন্তরের খবর জানে না।"
          },
          {
            "en": "The safer reading turns the question inward. As-Sa'di says Allah tests with ease and adversity so that people return to Him, and he draws from these verses that a believer should inspect his faith and tend it, renewing it and making it grow so that it is always rising. So ask it of yourself: do I not see that I am tried every year, once or twice? A diagnosis, a debt, a death in the family, a frightening piece of news: each is an invitation to the two things the hypocrites refused.",
            "bn": "নিরাপদ পড়া হলো প্রশ্নটা নিজের দিকে ঘোরানো। সা'দী বলেন, আল্লাহ সচ্ছলতা আর দুর্দশা দিয়ে পরীক্ষা করেন, যাতে মানুষ তাঁর দিকে ফিরে আসে। এ আয়াতগুলো থেকে তিনি এ শিক্ষাও টানেন যে মু’মিনের উচিত নিজের ঈমানের খোঁজ রাখা, তার যত্ন নেওয়া, তাকে নতুন করে তোলা আর বাড়িয়ে চলা, যাতে তা সবসময় উপরের দিকে ওঠে। তাই নিজেকেই জিজ্ঞেস করুন: আমি কি দেখি না, প্রতি বছর একবার বা দুবার আমাকে পরীক্ষা করা হয়? কোনো রোগ ধরা পড়া, ঋণ, পরিবারে কারও মৃত্যু, ভয়ের কোনো খবর, প্রতিটিই সেই দুই কাজের ডাক, যা মুনাফিকরা ফিরিয়ে দিয়েছিল।"
          },
          {
            "en": "Those two things are small enough to do this week. Repentance for what is behind: name a specific sin to Allah, ask His forgiveness for it and leave it. Heed for what is ahead: before the hardship lifts, ask what it is reminding you of, and change one thing because of it. Keep in view the phrase al-Qurtubi records from 'Atiyya, illness as the forerunner of death. A trial answered that way has done what as-Sa'di says such trials are for: it has brought someone back to Him.",
            "bn": "ওই দুই কাজ এ সপ্তাহেই করে ফেলার মতো ছোট। পেছনের জন্য তওবা: নির্দিষ্ট একটা গুনাহের নাম নিয়ে আল্লাহর কাছে মাফ চান, আর সেটা ছেড়ে দিন। সামনের জন্য উপদেশ: কষ্টটা সরে যাওয়ার আগেই নিজেকে জিজ্ঞেস করুন, এটা আমাকে কী মনে করিয়ে দিচ্ছে, আর তার জন্য অন্তত একটা জিনিস বদলান। কুরতুবী আতিয়্যা থেকে যে কথাটা এনেছেন, সেটা মনে রাখুন: অসুখ মৃত্যুর আগাম দূত। এভাবে সাড়া দেওয়া পরীক্ষা সেই কাজটা করে ফেলে, যার জন্য সা'দী বলেন পরীক্ষা আসে। একজন মানুষকে তা আল্লাহর কাছে ফিরিয়ে আনে।"
          }
        ]
      }
    ]
  },
  "9:128": {
    "sections": [
      {
        "h": {
          "en": "Where the Surah Turns Its Face",
          "bn": "সূরা যেখানে মুখ ফেরায়"
        },
        "p": [
          {
            "en": "The verses just before this belong to the hypocrites. Whenever a surah comes down, some of them ask whose faith it has increased (9:124); others glance at each other, ask whether anyone can see them, and slip away, and Allah has turned their hearts aside (9:127). Then the verse opens with laqad, there has certainly come to you, and the address changes. Those verses describe people of that time and license no charge against anyone living today. Now the surah describes the Messenger who brought the message.",
            "bn": "এর ঠিক আগের আয়াতগুলো মুনাফিকদের নিয়ে। কোনো সূরা নাযিল হলে তাদের কেউ জিজ্ঞেস করে, এতে কার ঈমান বাড়ল (৯:১২৪)। কেউ আবার একে অপরের দিকে তাকায়, দেখে নেয় কেউ দেখছে কি না, তারপর সরে পড়ে। আল্লাহ তাদের অন্তর ফিরিয়ে দিয়েছেন (৯:১২৭)। এরপর আয়াত শুরু হয় লাকাদ দিয়ে: নিশ্চয়ই তোমাদের কাছে এসেছেন। সঙ্গে সঙ্গে সম্বোধনের সুর বদলে যায়। ওই আয়াতগুলো সে সময়ের কিছু মানুষের বর্ণনা। আজকের কোনো জীবিত মানুষের বিরুদ্ধে অভিযোগ তোলার অনুমতি তা দেয় না। এবার সূরা কথা বলে বাণীর বাহক রাসূলকে নিয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an finds the placement fitting. The surah, it notes, has been full of the declaration of withdrawal from the disbelievers, the final severance of ties with them and fighting against them, which it calls the last resort of the call to Allah. The basic function of the prophets, it continues, is to invite people to Allah's way with love, affection, sympathy and an earnest desire for their well-being. The next verse, 9:129, completes the close: if they turn away, say, Allah suffices me.",
            "bn": "মাআরিফুল কুরআনের মতে এ জায়গায় আয়াতটি খুব মানানসই। এ সূরায় এসেছে কাফিরদের সঙ্গে সম্পর্কচ্ছেদের ঘোষণা, তাদের সঙ্গে চূড়ান্ত বিচ্ছেদ, তারপর তাদের বিরুদ্ধে যুদ্ধ। মাআরিফ এটাকে বলে আল্লাহর পথে দাওয়াতের শেষ উপায়। নবীদের আসল কাজ, মাআরিফ বলে, মানুষকে আল্লাহর পথে ডাকা ভালোবাসা, স্নেহ আর সহানুভূতি দিয়ে, তাদের কল্যাণের আন্তরিক কামনা নিয়ে। পরের আয়াত ৯:১২৯ সমাপ্তিটা পূর্ণ করে: তারা মুখ ফিরিয়ে নিলে বলো, আল্লাহই আমার জন্য যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "A Man Whose Life You Knew",
          "bn": "যাঁর জীবন তোমাদের চেনা"
        },
        "p": [
          {
            "en": "At-Tabari hears Allah speaking to the Arabs: there has come to you, O people, Allah's Messenger, min anfusikum, one you know and not one from outside, whom you might suspect in his sincere counsel to you. He cites Qatada for a second reason: Allah made him one of them so that they would not envy him the prophethood and honour Allah gave him. As-Sa'di draws out what such nearness allows: they know his condition, can take knowledge from him, and do not disdain to follow him.",
            "bn": "তাবারী এখানে শোনেন আরবদের প্রতি আল্লাহর সম্বোধন: হে লোকসকল, তোমাদের কাছে আল্লাহর রাসূল এসেছেন মিন আনফুসিকুম, তোমাদেরই একজন। তাঁকে তোমরা চেনো, তিনি বাইরের কেউ নন যে তোমাদের প্রতি তাঁর আন্তরিক উপদেশে তোমরা সন্দেহ করবে। কাতাদা থেকে তিনি আরেকটি কারণ আনেন। আল্লাহ তাঁকে তাদেরই একজন বানিয়েছেন, যাতে নবুওয়াত আর সম্মান নিয়ে তারা তাঁকে হিংসা না করে। সা'দী দেখান এই নৈকট্যের ফল। তারা তাঁর অবস্থা জানে, তাঁর কাছ থেকে শিখতে পারে, তাঁকে মানতে তাদের অহংকারে বাধে না।"
          },
          {
            "en": "Al-Qurtubi records a difference over who is addressed. Most, he says, take it as the Arabs, the verse counting out a favour to them: he came in their tongue and with what they understood, and they were honoured by him for all time. Az-Zajjaj took it as addressed to the whole world, meaning a messenger from among human beings. Al-Qurtubi calls the first more correct, yet says the second makes the argument firmer: he is a human like you, so that you may understand from him and follow him.",
            "bn": "কাকে সম্বোধন করা হয়েছে, এ নিয়ে কুরতুবী মতভেদ উল্লেখ করেন। অধিকাংশের মতে সম্বোধন আরবদের প্রতি। আয়াতটি তাদের উপর একটি অনুগ্রহের কথা মনে করিয়ে দেয়: তিনি এসেছেন তাদের ভাষায়, তারা যা বোঝে তা নিয়ে, আর তাঁর কারণে তারা চিরকালের মর্যাদা পেয়েছে। যাজ্জাজের মতে সম্বোধন গোটা জগতের প্রতি, অর্থাৎ মানুষের মধ্য থেকেই একজন রাসূল। কুরতুবী প্রথম মতকে বেশি সঠিক বলেন। তবু তিনি মানেন, দ্বিতীয় মতে যুক্তিটা আরও মজবুত হয়: তিনি তোমাদের মতোই মানুষ, যাতে তাঁর কথা তোমরা বুঝতে পারো আর তাঁকে অনুসরণ করতে পারো।"
          },
          {
            "en": "Ibn Kathir reads the verse as a favour Allah reminds the believers of: a messenger of their own kind and language. He sets beside it the prayer of Ibrahim (AS) in 2:129, send among them a messenger from among them, and 3:164, Allah conferred a favour on the believers when He sent among them a messenger from themselves. He adds that Ja'far ibn Abi Talib said as much to the Negus, and al-Mughira ibn Shu'ba to the envoy of Chosroes: Allah sent among us a messenger from us whose lineage, truthfulness and trustworthiness we knew.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন মু'মিনদের প্রতি আল্লাহর অনুগ্রহের স্মরণ হিসেবে: তাদেরই জাতির, তাদেরই ভাষার একজন রাসূল। এর পাশে তিনি রাখেন ২:১২৯ আয়াতে ইবরাহীম (আঃ)-এর দোয়া, তাদের মধ্যে তাদেরই একজনকে রাসূল করে পাঠাও। আরও রাখেন ৩:১৬৪: আল্লাহ মু'মিনদের উপর অনুগ্রহ করেছেন, যখন তাদের মধ্যে তাদেরই একজনকে রাসূল করে পাঠিয়েছেন। তিনি জানান, জা'ফর ইবন আবী তালিব (রাঃ) নাজাশীর সামনে আর মুগীরা ইবন শু'বা (রাঃ) কিসরার দূতের সামনে একই কথা বলেছিলেন। আল্লাহ আমাদের মধ্যে আমাদেরই একজনকে রাসূল করে পাঠিয়েছেন, যাঁর বংশ, সততা আর আমানতদারি আমাদের জানা।"
          }
        ]
      },
      {
        "h": {
          "en": "Lineage and a Fatha Reading",
          "bn": "বংশধারা আর যবরের কিরাআত"
        },
        "p": [
          {
            "en": "Al-Qurtubi finds in min anfusikum praise of the Prophet's lineage: he came from the very core of the Arabs. In support he cites Sahih Muslim (2276), from Wathila ibn al-Asqa', who heard the Messenger ﷺ say: \"Allah chose Kinana from the descendants of Isma'il, chose Quraysh from Kinana, chose Banu Hashim from Quraysh, and chose me from Banu Hashim.\" Muslim includes it in his Sahih. It speaks of his descent in general; al-Qurtubi brings it here, but it is not a report about this verse.",
            "bn": "মিন আনফুসিকুম কথাটিতে কুরতুবী নবী ﷺ-এর বংশের প্রশংসা দেখেন: তিনি আরবদের একেবারে খাঁটি মূল থেকে এসেছেন। প্রমাণ হিসেবে তিনি আনেন সহীহ মুসলিমের (২২৭৬) বর্ণনা। ওয়াসিলা ইবনুল আসকা' (রাঃ) রাসূলুল্লাহ ﷺ-কে বলতে শুনেছেন: \"আল্লাহ ইসমাঈলের বংশধরদের মধ্য থেকে কিনানাকে বেছে নিয়েছেন, কিনানা থেকে কুরাইশকে, কুরাইশ থেকে বনু হাশিমকে, আর বনু হাশিম থেকে আমাকে।\" মুসলিম এটি তাঁর সহীহ গ্রন্থে এনেছেন। হাদীসটি তাঁর বংশ নিয়ে সাধারণ কথা। কুরতুবী একে এখানে এনেছেন, তবে এটি এ আয়াত সম্পর্কিত কোনো বর্ণনা নয়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both relay from Ibn 'Abbas that there is no tribe of the Arabs which did not bear the Prophet ﷺ, so that he has kinship in every one. At-Tabari and al-Baghawi relay from Ja'far ibn Muhammad that nothing of the births of the Jahiliyya touched him. Under this clause at-Tabari, Ibn Kathir, al-Qurtubi and al-Baghawi also bring a saying attributed to the Prophet ﷺ on the marriages in his ancestry. None of them grades it, it is not in a collection fetched for this verse, and it is not quoted here.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: আরবের এমন কোনো গোত্র নেই যারা নবী ﷺ-এর জন্মে অংশ নেয়নি। ফলে প্রতিটি গোত্রে তাঁর আত্মীয়তা আছে। তাবারী ও বাগাভী জা'ফর ইবন মুহাম্মাদ থেকে বর্ণনা করেন, জাহিলিয়াতের জন্মের কোনো কিছু তাঁকে স্পর্শ করেনি। এ অংশের আলোচনায় তাবারী, ইবন কাসীর, কুরতুবী ও বাগাভী নবী ﷺ-এর নামে প্রচলিত একটি কথাও আনেন, তাঁর পূর্বপুরুষদের বিবাহ নিয়ে। তাঁদের কেউ এর মান নির্ণয় করেননি। এ আয়াতের জন্য যে হাদীসগ্রন্থগুলো দেখা হয়েছে তাতেও এটি নেই। তাই এখানে কথাটি উদ্ধৃত করা হলো না।"
          },
          {
            "en": "A second reading changes one vowel. Al-Baghawi reports that Ibn 'Abbas, az-Zuhri and Ibn Muhaysin read min anfasikum, with fatha on the fa', meaning from the noblest and best of you. Al-Qurtubi gives the same reading from 'Abdullah ibn Qusayt al-Makki and explains it from nafasa, preciousness: a thing is called nafis when it is sought after. He adds a further gloss, introduced with it is said: the most obedient of you. The received text reads anfusikum, from yourselves; the other reading is reported beside it.",
            "bn": "আরেকটি কিরাআতে বদলে যায় শুধু একটি হরকত। বাগাভী জানান, ইবন আব্বাস (রাঃ), যুহরী ও ইবন মুহাইসিন পড়েছেন মিন আনফাসিকুম, ফা অক্ষরে যবর দিয়ে। অর্থ দাঁড়ায়: তোমাদের মধ্যে যিনি সবচেয়ে সম্ভ্রান্ত ও শ্রেষ্ঠ। কুরতুবী একই কিরাআত আনেন আবদুল্লাহ ইবন কুসাইত আল-মাক্কী থেকে, আর ব্যাখ্যা করেন নাফাসাহ শব্দ দিয়ে, যার মানে মূল্যবান হওয়া। কোনো জিনিসকে নাফীস বলা হয় যখন মানুষ তা পেতে চায়। 'বলা হয়' বলে তিনি আরেকটি অর্থও আনেন: তোমাদের মধ্যে সবচেয়ে অনুগত। প্রচলিত পাঠ আনফুসিকুম, তোমাদের নিজেদের মধ্য থেকে। অন্য কিরাআতটি তার পাশে বর্ণিত হয়েছে মাত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Hardship, Heavy on Him",
          "bn": "তোমাদের কষ্ট, তাঁর কাছে ভারী"
        },
        "p": [
          {
            "en": "'Azizun 'alayhi ma 'anittum. Al-Qurtubi glosses it as: your hardship is heavy on him. 'Anat is hardship, from the Arabs' name for a hill that is hard and ruinous to climb. He quotes Ibn al-Anbari that the root of the word is pressing hard: one who does this to another holds him to what is difficult for him to carry out. The ma, he says, turns the verb into a noun, your suffering. At-Tabari reads it the same way and defines 'anat as hardship, harm and what is hateful coming upon them.",
            "bn": "আযীযুন আলাইহি মা আনিত্তুম। কুরতুবী এর অর্থ করেন: তোমাদের কষ্ট তাঁর কাছে ভারী। আনাত মানে কষ্ট। আরবরা যে টিলায় চড়া কঠিন আর প্রাণঘাতী, তাকে এই শব্দমূল থেকে নাম দেয়। ইবনুল আম্বারী থেকে তিনি উদ্ধৃত করেন, শব্দটির মূল অর্থ কড়াকড়ি করা। কেউ কারও সঙ্গে এমন করলে তাকে এমন কাজে বাধ্য করে, যা পালন করা তার পক্ষে কঠিন। কুরতুবীর মতে এখানে মা ক্রিয়াটিকে বিশেষ্যে পরিণত করে: তোমাদের কষ্ট পাওয়া। তাবারীও একইভাবে পড়েন। তাঁর ব্যাখ্যায় আনাত হলো তাদের উপর নেমে আসা কষ্ট, অপছন্দনীয় বিষয় আর যন্ত্রণা।"
          },
          {
            "en": "Whose hardship is meant? At-Tabari cites Ibn 'Abbas: ma dalaltum, your going astray. He cites Qatada: the hardship of their believers. At-Tabari prefers Ibn 'Abbas, because Allah made the statement general and did not confine it to the believers. He then raises an objection: how could the hardship of all of them grieve him, when he fought those who disbelieved? His answer: their Islam, had they accepted it, was dearer to him than their remaining in denial. What weighed on him was that they should go astray and so bring hardship on themselves.",
            "bn": "কার কষ্টের কথা বলা হচ্ছে? তাবারী ইবন আব্বাস (রাঃ)-এর কথা আনেন: মা দালালতুম, তোমাদের পথভ্রষ্ট হওয়া। কাতাদার কথাও আনেন: তাদের মু'মিনদের কষ্ট। তাবারী ইবন আব্বাসের মতকেই অগ্রাধিকার দেন। কারণ আল্লাহ কথাটি সবার জন্য সাধারণভাবে বলেছেন, শুধু মু'মিনদের সঙ্গে বেঁধে দেননি। এরপর তিনি নিজেই একটা আপত্তি তোলেন। তিনি তো কাফিরদের বিরুদ্ধে যুদ্ধ করেছেন, তাহলে সবার কষ্ট তাঁকে ব্যথা দেয় কীভাবে? তাবারীর জবাব: তারা ইসলাম গ্রহণ করলে সেটাই তাঁর কাছে বেশি প্রিয় হতো, অস্বীকারে অটল থাকার চেয়ে। তাঁর কাছে ভারী ছিল এটাই যে তারা পথ হারাবে, আর নিজেরাই নিজেদের উপর কষ্ট ডেকে আনবে।"
          },
          {
            "en": "Ibn Kathir turns the clause toward the law: whatever burdens his community and weighs on it is hard on him, which is why the whole of his sharia is easy and lenient. He points to the Sahih for the saying that the religion is ease. Al-Bukhari's wording (39), from Abu Hurayra, is general and not tied to this verse: \"The religion is ease, and no one makes the religion hard for himself but it overpowers him. So keep to what is right, come close to it, receive glad tidings, and seek help in the morning, the evening and part of the night.\"",
            "bn": "ইবন কাসীর অংশটিকে শরীআতের দিকে ঘোরান। উম্মতের উপর যা বোঝা হয়ে চাপে, তা তাঁর কাছে কঠিন। এ কারণেই তাঁর গোটা শরীআত সহজ ও উদার। দ্বীন সহজ, এ কথার জন্য তিনি সহীহের উল্লেখ করেন। বুখারীর বর্ণনা (৩৯), আবূ হুরায়রা (রাঃ) থেকে, সাধারণ কথা, এ আয়াতের সঙ্গে বাঁধা নয়: \"দ্বীন সহজ। যে কেউ দ্বীনকে নিজের উপর কঠিন করে তুলবে, দ্বীন তাকে হারিয়ে দেবে। তাই সঠিক পথে থাকো, তার কাছাকাছি থাকো, সুসংবাদ গ্রহণ করো, আর সকালে, বিকেলে ও রাতের কিছু অংশে সাহায্য নাও।\""
          }
        ]
      },
      {
        "h": {
          "en": "Loath to See You Lost",
          "bn": "হারিয়ে যেতে দিতে নারাজ"
        },
        "p": [
          {
            "en": "Harisun 'alaykum: eager over you. At-Tabari: eager for the guidance of those of you who are astray, for their repentance and their return to the truth. He quotes Qatada twice: eager that Allah should guide whoever has strayed, and eager that whoever has not yet accepted Islam should accept it. Ibn Kathir widens the object: eager for your guidance and for benefit to reach you in this world and the next. The Muyassar: eager for your faith and for your affairs to be set right.",
            "bn": "হারীসুন আলাইকুম: তোমাদের জন্য ব্যাকুল। তাবারীর ব্যাখ্যায়, তোমাদের মধ্যে যারা পথ হারিয়েছে তাদের হিদায়াত, তাদের তওবা আর সত্যে ফিরে আসার জন্য তিনি ব্যাকুল। কাতাদা থেকে তিনি দুটি কথা আনেন। এক, যে পথ হারিয়েছে আল্লাহ যেন তাকে হিদায়াত দেন, এর জন্য তিনি ব্যাকুল। দুই, যে এখনো ইসলাম গ্রহণ করেনি সে যেন গ্রহণ করে। ইবন কাসীর পরিসর আরও বাড়ান: তোমাদের হিদায়াতের জন্য, আর দুনিয়া ও আখিরাতের কল্যাণ তোমাদের কাছে পৌঁছানোর জন্য ব্যাকুল। মুয়াসসার বলে: তোমাদের ঈমান আর তোমাদের অবস্থা ঠিক হয়ে যাওয়ার জন্য ব্যাকুল।"
          },
          {
            "en": "As-Sa'di describes the eagerness as two movements. He loves good for you and strives with all his effort to bring it to you, keen to guide you to faith; and he hates evil for you and strives with all his effort to turn you away from it. Al-Qurtubi gives the sense of the word through al-Farra': hirs over a thing is to be loath to let it be lost and ruined. So al-Farra' glosses the phrase with shahih, a word for holding on tight: he is unwilling to let you go into the Fire.",
            "bn": "সা'দী এই ব্যাকুলতাকে দুই দিকের চেষ্টা হিসেবে দেখান। তিনি তোমাদের জন্য কল্যাণ ভালোবাসেন, সর্বশক্তি দিয়ে তা তোমাদের কাছে পৌঁছাতে চেষ্টা করেন, তোমাদের ঈমানের পথে আনতে উদগ্রীব থাকেন। আবার তোমাদের জন্য অকল্যাণ অপছন্দ করেন, সর্বশক্তি দিয়ে তোমাদের তা থেকে দূরে সরাতে চেষ্টা করেন। কুরতুবী শব্দটির অর্থ দেন ফাররার সূত্রে: কোনো জিনিসের প্রতি হিরস মানে তা নষ্ট হয়ে হারিয়ে যেতে দিতে মন না চাওয়া। তাই ফাররা কথাটির ব্যাখ্যায় আনেন শাহীহ শব্দ, যে শক্ত করে আঁকড়ে রাখে। তোমাদের জাহান্নামে যেতে দিতে তিনি নারাজ।"
          },
          {
            "en": "Al-Qurtubi also quotes an-Nahhas, who calls this the best that has been said in keeping with Arabic usage: 'Abdullah ibn Dawud al-Khuraybi read the two clauses as a pair. Grievous to him is that you should enter the Fire; eager for you is that you should enter the Garden. Ibn Kathir illustrates the eagerness with narrations he relays from Ahmad and at-Tabarani on the Prophet's ﷺ warnings and parables; he gives them no grading here, and they are not used.",
            "bn": "কুরতুবী নাহহাসের কথাও উদ্ধৃত করেন। নাহহাসের মতে আরবি ভাষার রীতির সঙ্গে সবচেয়ে মানানসই ব্যাখ্যা আবদুল্লাহ ইবন দাউদ আল-খুরাইবীর। তিনি দুটি অংশকে জোড়া হিসেবে পড়েছেন। তোমরা জাহান্নামে যাবে, এটা তাঁর কাছে অসহ্য। তোমরা জান্নাতে যাবে, এর জন্য তিনি ব্যাকুল। ইবন কাসীর এই ব্যাকুলতা বোঝাতে আহমাদ ও তাবারানী থেকে কিছু বর্ণনা আনেন, নবী ﷺ-এর সতর্কবাণী আর উপমা নিয়ে। সেগুলোর মান তিনি এখানে উল্লেখ করেননি, তাই এ লেখায় সেগুলো নেওয়া হয়নি।"
          },
          {
            "en": "A narration with a related image stands in al-Bukhari's Sahih (6483), from Abu Hurayra; it is general and not tied to this verse. The Messenger ﷺ said: \"My example and the example of people is that of a man who kindled a fire, and when it lit up what was around it, moths and these creatures that fall into fire began falling into it. He began pulling them out, and they overpowered him and plunged into it. So I take hold of your waist-knots to keep you from the Fire, and you plunge into it.\"",
            "bn": "কাছাকাছি একটি ছবি আছে বুখারীর সহীহ গ্রন্থের এক বর্ণনায় (৬৪৮৩), আবূ হুরায়রা (রাঃ) থেকে। বর্ণনাটি সাধারণ, এ আয়াতের সঙ্গে বাঁধা নয়। রাসূলুল্লাহ ﷺ বলেছেন: \"আমার আর মানুষের দৃষ্টান্ত সেই লোকের মতো, যে আগুন জ্বালাল। আগুন যখন চারপাশ আলোকিত করল, তখন পতঙ্গ আর আগুনে ঝাঁপ দেওয়া এসব প্রাণী তাতে পড়তে লাগল। সে তাদের টেনে সরাতে লাগল, কিন্তু তারা তাকে হারিয়ে দিয়ে আগুনে ঝাঁপিয়ে পড়তে থাকল। আমিও তোমাদের কোমর ধরে আগুন থেকে টেনে রাখছি, আর তোমরা তাতে ঝাঁপিয়ে পড়ছ।\""
          }
        ]
      },
      {
        "h": {
          "en": "Gentle and Merciful to Believers",
          "bn": "মু'মিনদের প্রতি কোমল ও দয়ালু"
        },
        "p": [
          {
            "en": "Bil-mu'minina ra'ufun rahim: to the believers, gentle and merciful. At-Tabari glosses ra'uf with a single word, rafiq, gentle. Al-Qurtubi: one who goes to the utmost in tenderness and compassion. As-Sa'di: intense in tenderness and mercy toward them, more merciful to them than their own parents, which is why his right comes before the rights of all other creatures. Al-Baghawi records a distinction, introduced with it is said: gentle with the obedient, merciful with the sinners.",
            "bn": "বিল মু'মিনীনা রাঊফুর রাহীম: মু'মিনদের প্রতি তিনি কোমল, দয়ালু। তাবারী রাঊফের অর্থ দেন একটিমাত্র শব্দে: রাফীক, নরম মনের। কুরতুবীর মতে রাঊফ সেই, যার মমতা আর স্নেহ শেষ সীমায় পৌঁছায়। সা'দী বলেন, তাদের প্রতি তাঁর মমতা আর দয়া গভীর, তাদের নিজেদের মা-বাবার চেয়েও তিনি তাদের প্রতি বেশি দয়ালু। এ কারণেই অন্য সব সৃষ্টির হকের আগে তাঁর হক। বাগাভী 'বলা হয়' বলে একটি পার্থক্য উল্লেখ করেন: অনুগতদের প্রতি কোমল, গুনাহগারদের প্রতি দয়ালু।"
          },
          {
            "en": "Al-Qurtubi quotes al-Husayn ibn al-Fadl: Allah did not join two of His own names for any of the prophets except the Prophet Muhammad ﷺ. Of him He said, to the believers gentle and merciful; and of Himself, Allah is, to the people, gentle and merciful (2:143). Ibn Kathir sets the phrase beside 26:215 to 26:217: lower your wing to the believers who follow you; if they disobey you, say, I am free of what you do; and rely on the Mighty, the Merciful. So, he says, Allah commanded him.",
            "bn": "কুরতুবী হুসাইন ইবনুল ফাদলের কথা উদ্ধৃত করেন: নবীদের মধ্যে আল্লাহ নিজের দুটি নাম একসঙ্গে আর কাউকে দেননি, শুধু নবী মুহাম্মাদ ﷺ-কে দিয়েছেন। তাঁর সম্পর্কে বলেছেন, মু'মিনদের প্রতি কোমল ও দয়ালু। আর নিজের সম্পর্কে বলেছেন, আল্লাহ মানুষের প্রতি কোমল ও দয়ালু (২:১৪৩)। ইবন কাসীর এর পাশে রাখেন ২৬:২১৫ থেকে ২৬:২১৭: যে মু'মিনরা তোমার অনুসরণ করে তাদের প্রতি তোমার ডানা নামিয়ে দাও। তারা অবাধ্য হলে বলো, তোমরা যা করো তার দায় থেকে আমি মুক্ত। আর ভরসা করো মহাপরাক্রমশালী, পরম দয়ালুর উপর। ইবন কাসীর বলেন, আল্লাহ তাঁকে এভাবেই নির্দেশ দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Verses With Abu Khuzayma",
          "bn": "আবূ খুযাইমার কাছে দুটি আয়াত"
        },
        "p": [
          {
            "en": "Al-Bukhari names this verse in the account of the Qur'an's collection under Abu Bakr. In the longer report (4679), Zayd ibn Thabit, who used to write down the revelation, gathers the Qur'an from parchments, shoulder blades, palm stalks and the memories of men, until he finds two verses of Surat at-Tawba with Khuzayma al-Ansari that he had not found with anyone else: this verse, to the end of the pair. Al-Bukhari himself notes that some transmitters name him Abu Khuzayma, and another says Khuzayma or Abu Khuzayma.",
            "bn": "আবূ বকর (রাঃ)-এর সময়ে কুরআন সংকলনের বিবরণে বুখারী এ আয়াতের উল্লেখ করেন। দীর্ঘ বর্ণনায় (৪৬৭৯) যায়দ ইবন সাবিত (রাঃ), যিনি ওহী লিখতেন, কুরআন জড়ো করেন চামড়ার টুকরা, কাঁধের হাড়, খেজুরের ডাল আর মানুষের স্মৃতি থেকে। শেষে সূরা তাওবার দুটি আয়াত তিনি পান খুযাইমা আল-আনসারীর কাছে, যা আর কারও কাছে পাননি: এই আয়াত থেকে জোড়ার শেষ পর্যন্ত। বুখারী নিজেই উল্লেখ করেন, কোনো কোনো বর্ণনাকারী নামটি বলেছেন আবূ খুযাইমা, আর একজন বলেছেন খুযাইমা অথবা আবূ খুযাইমা।"
          },
          {
            "en": "In the shorter report (4989) Zayd says: \"Abu Bakr sent for me and said, You used to write the revelation for the Messenger of Allah ﷺ, so search out the Qur'an. I searched until I found the last two verses of Surat at-Tawba with Abu Khuzayma al-Ansari; I did not find them with anyone other than him: There has certainly come to you a Messenger from among yourselves, grievous to him is what you suffer, to its end.\" Al-Qurtubi relays Ubayy ibn Ka'b's view that these two were the last revealed, and Sa'id ibn Jubayr's that 2:281 was.",
            "bn": "সংক্ষিপ্ত বর্ণনায় (৪৯৮৯) যায়দ বলেন: \"আবূ বকর আমাকে ডেকে পাঠালেন। বললেন, তুমি তো রাসূলুল্লাহ ﷺ-এর জন্য ওহী লিখতে, এবার কুরআন খুঁজে বের করো। আমি খুঁজতে থাকলাম, শেষে সূরা তাওবার শেষ দুটি আয়াত পেলাম আবূ খুযাইমা আল-আনসারীর কাছে। তাঁকে ছাড়া আর কারও কাছে সে দুটি পাইনি: নিশ্চয়ই তোমাদের কাছে তোমাদের মধ্য থেকেই একজন রাসূল এসেছেন, তোমাদের কষ্ট তাঁর কাছে ভারী, শেষ পর্যন্ত।\" কুরতুবী উবাই ইবন কা'ব (রাঃ)-এর মত জানান, এ দুটিই সবশেষে নাযিল হয়েছে। আর সাঈদ ইবন জুবাইরের মত, সবশেষে নাযিল হয়েছে ২:২৮১।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering a Care Already Given",
          "bn": "আগে পাওয়া দরদের জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi ends with 'Abd al-'Aziz ibn Yahya's reading of the verse: grievous to him is what distresses you, and nothing concerns him but your affairs; he it is who will stand to intercede for you, so do not be anxious over what distresses you while you keep to his Sunnah, for nothing pleases him but your entering the Garden. Read so, following him is an answer to care already given. And for those who turn away, the next verse gives him his reply: Allah suffices me.",
            "bn": "কুরতুবী শেষ করেন আবদুল আযীয ইবন ইয়াহইয়ার ব্যাখ্যা দিয়ে। তোমাদের যা কষ্ট দেয় তা তাঁর কাছে ভারী, তোমাদের বিষয় ছাড়া আর কিছু তাঁকে ভাবায় না। তিনিই তোমাদের জন্য সুপারিশে দাঁড়াবেন। তাই যতক্ষণ তাঁর সুন্নাহর উপর আছ, কষ্ট নিয়ে দুশ্চিন্তা কোরো না। তোমরা জান্নাতে যাবে, এ ছাড়া আর কিছুতে তিনি খুশি হন না। এভাবে পড়লে তাঁকে অনুসরণ করা হয়ে যায় আগে থেকে পাওয়া দরদের জবাব। আর যারা মুখ ফিরিয়ে নেয়, তাদের জন্য পরের আয়াত তাঁকে জবাব শিখিয়ে দেয়: আল্লাহই আমার জন্য যথেষ্ট।"
          }
        ]
      }
    ]
  }
});
