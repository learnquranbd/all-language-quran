/**
 * Tadabbur long-form articles — surah 74.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "74:1": {
    "sections": [
      {
        "h": {
          "en": "The Garment Inside the Name",
          "bn": "নামের ভেতরেই চাদর"
        },
        "p": [
          {
            "en": "Ya ayyuha al-muddaththir: two Arabic words, a call and a description. Ma'arif al-Qur'an derives al-muddaththir from dithar, a thick, warm over-garment such as a cloak or mantle, which a person wears in winter over his other clothes against the cold. Al-Qurtubi explains the form: it means one who has wrapped himself in his clothes, covered himself with them and slept. Its root shape is al-mutadaththir, and the ta merged into the dal because the two letters are close. He adds that Ubayy recited it in that original form.",
            "bn": "ইয়া আইয়ুহাল মুদ্দাসসির: আরবিতে দুটি শব্দ: একটা ডাক, একটা বিশেষণ। মাআরিফুল কুরআন শব্দটির মূল খুঁজে পায় দিসার-এ। দিসার হলো মোটা, গরম উপরের পোশাক, যেমন চাদর বা আলখাল্লা। শীতের দিনে ঠান্ডা ঠেকাতে মানুষ অন্য কাপড়ের উপর এটা জড়িয়ে নেয়। কুরতুবী শব্দের গড়নটা বুঝিয়ে দেন। মুদ্দাসসির সে, যে কাপড়ে নিজেকে জড়িয়েছে, ঢেকে নিয়েছে, তারপর শুয়ে পড়েছে। আসল রূপ ছিল মুতাদাসসির। তা আর দাল হরফ দুটি উচ্চারণে কাছাকাছি, তাই তা হরফটি দালের মধ্যে মিশে গেছে। কুরতুবী আরও জানান, উবাই শব্দটি সেই আসল রূপেই পড়তেন।"
          },
          {
            "en": "At-Tabari's own gloss runs the same way: O you who wrap yourself in your clothes when you sleep. He records that the Prophet ﷺ was addressed so while wrapped in a qatifa, a thick-piled blanket, and cites Ibrahim saying of this verse: he was wrapped in a qatifa. The Muyassar, which explains 74:1 to 74:7 as one passage, renders the call as: O you who are covered with your clothes, rise from your bed. On its surface that is the whole verse: a man, a covering, and a voice that names him by it.",
            "bn": "তাবারীর নিজের ব্যাখ্যাও একই দিকে যায়: হে সেই ব্যক্তি, যে ঘুমানোর সময় কাপড়ে নিজেকে জড়িয়ে নেয়। তিনি উল্লেখ করেন, নবী ﷺ তখন কাতীফা, মানে পুরু রোঁয়াওয়ালা কম্বলে জড়ানো ছিলেন, আর সে অবস্থাতেই তাঁকে এভাবে ডাকা হয়। এ আয়াত প্রসঙ্গে ইবরাহীমের কথাও তিনি আনেন: তিনি কাতীফায় জড়ানো ছিলেন। মুয়াসসার ৭৪:১ থেকে ৭৪:৭ পর্যন্ত এক সঙ্গে ব্যাখ্যা করে, আর ডাকটিকে এভাবে বলে: হে কাপড়ে ঢাকা মানুষ, বিছানা ছেড়ে ওঠো। বাইরে থেকে দেখলে আয়াতে এটুকুই আছে। একজন মানুষ, তাঁর গায়ের আবরণ, আর এক কণ্ঠ, যে তাঁকে সেই আবরণের নামেই ডাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sleeper, Cloak, or Burden",
          "bn": "ঘুমন্ত, চাদরে ঢাকা, নাকি ভারবাহী"
        },
        "p": [
          {
            "en": "At-Tabari states plainly that the people of interpretation differed over what the address means. Some took it at face value. He cites Ibn Abbas, through his chain, glossing it as: O sleeper. He cites Qatada: the one wrapped in his clothes. The two glosses are close, and both stay with the physical picture of a man lying down, covered, whether at rest or in retreat. This is also the line at-Tabari himself takes in his opening gloss, before he lists the views.",
            "bn": "তাবারী সোজাসুজি বলেন, এই সম্বোধনের অর্থ নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ আছে। কেউ কেউ শব্দটিকে বাহ্যিক অর্থেই নিয়েছেন। নিজস্ব সনদে তিনি ইবন আব্বাসের ব্যাখ্যা আনেন: হে ঘুমন্ত ব্যক্তি। কাতাদার ব্যাখ্যা আনেন: যে নিজের কাপড়ে জড়িয়ে আছে। দুটি ব্যাখ্যা কাছাকাছি। দুটিই চোখে দেখা ছবিটার মধ্যে থাকে: একজন মানুষ শুয়ে আছেন, গায়ে আবরণ, তা বিশ্রামেই হোক বা গুটিয়ে থাকাতেই হোক। মতগুলো সাজানোর আগে তাবারী নিজের প্রথম ব্যাখ্যাতেও এই পথই ধরেন।"
          },
          {
            "en": "Others, at-Tabari continues, read it as: O you who are wrapped in prophethood and its burdens. For this he cites Ikrima, through Dawud, who said: you have been wrapped in this matter, so rise with it. On this reading the garment is the mission itself, laid over him like a mantle, and the command that follows is to carry it. Al-Qurtubi reports the same reading from Ikrima in nearly the same words: the one wrapped in prophethood and its weights.",
            "bn": "তাবারী আরও বলেন, অন্যরা অর্থ করেছেন এভাবে: হে নবুওয়াত আর তার ভারে জড়ানো মানুষ। এর পক্ষে তিনি দাউদের সূত্রে ইকরিমার কথা আনেন: এই দায়িত্বে তোমাকে জড়িয়ে দেওয়া হয়েছে, এখন তা নিয়ে ওঠো। এ ব্যাখ্যায় চাদরটা আসলে রিসালাতের দায়িত্ব, যা আলখাল্লার মতো তাঁর গায়ে চাপানো হয়েছে। পরের আদেশ তখন সেই দায়িত্ব বহন করার আদেশ। কুরতুবীও প্রায় একই ভাষায় ইকরিমা থেকে এ ব্যাখ্যা বর্ণনা করেন: নবুওয়াত আর তার বোঝায় জড়ানো মানুষ।"
          },
          {
            "en": "Al-Qurtubi then records an objection from Ibn al-Arabi: this is a far-fetched figure of speech, because he had not yet become a prophet. At-Tabari lays the two views side by side and, in his discussion of this verse, does not rule between them. So the readings stand as they were given. The literal cloak is held by Ibn Abbas and Qatada as at-Tabari reports them; the cloak of the mission is held by Ikrima, with Ibn al-Arabi's objection on record against it.",
            "bn": "এরপর কুরতুবী ইবনুল আরাবীর একটি আপত্তি উল্লেখ করেন। তাঁর মতে এটা দূরকল্পিত রূপক, কারণ তখনো তিনি নবী হননি। তাবারী দুটি মত পাশাপাশি রাখেন। এ আয়াতের আলোচনায় তিনি কোনোটির পক্ষে রায় দেননি। তাই ব্যাখ্যাগুলো যেমন এসেছে তেমনই থাকুক। তাবারীর বর্ণনায় ইবন আব্বাস আর কাতাদা বাহ্যিক চাদরের পক্ষে। রিসালাতের চাদরের পক্ষে ইকরিমা, আর এ মতের বিপক্ষে ইবনুল আরাবীর আপত্তিও লিপিবদ্ধ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Voice From the Sky",
          "bn": "আকাশ থেকে ভেসে আসা ডাক"
        },
        "p": [
          {
            "en": "The occasion comes from the Prophet ﷺ himself, through Jabir bin Abdullah. Al-Bukhari records (Sahih al-Bukhari 4926) that Jabir heard Allah's Messenger ﷺ describing the period of pause of the Divine Inspiration, and in his description he said: \"While I was walking I heard a voice from the sky. I looked up towards the sky, and behold! I saw the same Angel who came to me in the Cave of Hira', sitting on a chair between the sky and the earth. I was so terrified by him that I fell down on the ground.",
            "bn": "আয়াতের প্রেক্ষাপট আমরা পাই নবী ﷺ-এর নিজের মুখে, জাবির ইবন আবদুল্লাহ (রাঃ)-এর সূত্রে। বুখারী বর্ণনা করেন (সহীহ বুখারী ৪৯২৬), জাবির (রাঃ) শুনেছেন, রাসূলুল্লাহ ﷺ ওহি বন্ধ থাকার সময়ের কথা বলছিলেন। সেই বর্ণনায় তিনি বলেন: \"আমি হাঁটছিলাম, হঠাৎ আকাশ থেকে একটি আওয়াজ শুনলাম। আকাশের দিকে চোখ তুলে দেখি, হেরা গুহায় যে ফেরেশতা আমার কাছে এসেছিলেন, তিনিই আকাশ আর পৃথিবীর মাঝখানে একটি কুরসিতে বসে আছেন। তাঁকে দেখে আমি এত ভয় পেলাম যে মাটিতে পড়ে গেলাম।"
          },
          {
            "en": "Then I went to my wife and said, 'Wrap me in garments! Wrap me in garments!' They wrapped me, and then Allah revealed: 'O you, (Muhammad) wrapped-up! Arise and warn...and desert the idols.' (74:1 to 74:5) Abu Salama said....Rujz means idols.\" After that, the Divine Inspiration started coming more frequently and regularly. Al-Bukhari placed the report in his Sahih. Ibn Kathir notes that al-Bukhari and Muslim both recorded it by way of az-Zuhri.",
            "bn": "তারপর ঘরে এসে বললাম, আমাকে কাপড়ে জড়িয়ে দাও, আমাকে কাপড়ে জড়িয়ে দাও। তাঁরা আমাকে জড়িয়ে দিলেন। তখন আল্লাহ নাজিল করলেন: 'হে চাদরে জড়ানো ব্যক্তি, ওঠো, সতর্ক করো... আর মূর্তি বর্জন করো।' (৭৪:১ থেকে ৭৪:৫)\" আবু সালামা বলেন, রুজয মানে মূর্তি। এরপর ওহি ঘন ঘন আর নিয়মিত আসতে লাগল। বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন। ইবন কাসীর জানান, বুখারী ও মুসলিম দুজনেই যুহরীর সূত্রে এটি বর্ণনা করেছেন।"
          },
          {
            "en": "Ibn Kathir calls this context al-mahfuz, the preserved one. Notice how closely the verse fits the moment. The Prophet ﷺ asked to be wrapped, and the first word of the revelation that came to him named him as the one wrapped. Abu Salama's gloss on rujz belongs to 74:5, and the closing line belongs to what came after: revelation, in the Arabic wording, grew warm and came in succession. The verse is the hinge between a silence and that steady flow.",
            "bn": "ইবন কাসীর এই প্রেক্ষাপটকে বলেন মাহফুয, মানে সংরক্ষিত বর্ণনা। মুহূর্তটার সঙ্গে আয়াত কতটা মিলে যায়, খেয়াল করুন। নবী ﷺ চেয়েছিলেন তাঁকে জড়িয়ে দেওয়া হোক। আর তখন যে ওহি এল, তার প্রথম শব্দই তাঁকে ডাকল জড়ানো মানুষ বলে। রুজয নিয়ে আবু সালামার ব্যাখ্যা ৭৪:৫ আয়াতের বিষয়। শেষ বাক্যটি পরের সময়ের কথা। আরবি শব্দে ওহি তখন উষ্ণ হয়ে ওঠে, একটার পর একটা আসতে থাকে। এ আয়াত তাই এক নীরবতা আর সেই অবিরাম ধারার মাঝখানের সেতু।"
          }
        ]
      },
      {
        "h": {
          "en": "Yahya's Question, Jabir's Answer",
          "bn": "ইয়াহইয়ার প্রশ্ন, জাবিরের জবাব"
        },
        "p": [
          {
            "en": "This verse also sits inside a well-known disagreement. Al-Bukhari records (4922) that Yahya bin Abi Kathir asked Abu Salama bin Abdur-Rahman about the first sura revealed of the Qur'an, and he answered: O you, wrapped-up. Yahya said: they say it was Read, in the Name of your Lord who created. Abu Salama replied that he had put the same question to Jabir bin Abdullah, and Jabir had said: I will not tell you except what Allah's Messenger ﷺ told us.",
            "bn": "এ আয়াত একটি পরিচিত মতভেদের কেন্দ্রেও আছে। বুখারী বর্ণনা করেন (৪৯২২), ইয়াহইয়া ইবন আবী কাসীর আবু সালামা ইবন আবদুর রহমানকে জিজ্ঞেস করেছিলেন, কুরআনের কোন সূরা সবার আগে নাজিল হয়েছে। তিনি বললেন: ইয়া আইয়ুহাল মুদ্দাসসির। ইয়াহইয়া বললেন, লোকে তো বলে ইকরা বিসমি রব্বিকাল্লাযী খালাক। আবু সালামা জানালেন, তিনিও ঠিক এই প্রশ্ন জাবির ইবন আবদুল্লাহ (রাঃ)-কে করেছিলেন। জাবির (রাঃ) বলেছিলেন: রাসূলুল্লাহ ﷺ আমাদের যা বলেছেন, তার বাইরে আমি তোমাকে কিছুই বলব না।"
          },
          {
            "en": "Jabir then gives the Prophet's account of coming down from Hira, hearing a call, looking all around and seeing nothing, then looking up. So Jabir's position is that al-Muddaththir came first. Ibn Kathir names the other side: the majority, al-jumhur, differed from Jabir and held that the first of the Qur'an revealed was 96:1. At-Tabari carries az-Zuhri's statement to the same effect. Ma'arif al-Qur'an reports that some scholars counted this surah first, while the well-known authentic narrations put the opening of Iqra' first.",
            "bn": "এরপর জাবির (রাঃ) নবী ﷺ-এর নিজের বর্ণনা শোনান। হেরা থেকে নেমে আসা, একটি ডাক শোনা, চারদিকে তাকিয়ে কিছু না দেখা, তারপর উপরে তাকানো। জাবির (রাঃ)-এর মত তাহলে এই: মুদ্দাসসিরই প্রথম। অন্য পক্ষের কথা বলেন ইবন কাসীর। জুমহুর, মানে অধিকাংশ আলেম, জাবিরের সঙ্গে একমত হননি। তাঁদের মতে কুরআনের প্রথম নাজিল হওয়া আয়াত ৯৬:১। তাবারী একই কথা যুহরীর মুখে বর্ণনা করেন। মাআরিফুল কুরআন জানায়, কিছু আলেম এ সূরাকে প্রথম ধরেছেন। তবে প্রসিদ্ধ সহীহ বর্ণনাগুলো ইকরার শুরুর আয়াতগুলোকেই প্রথমে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "First After the Silence",
          "bn": "নীরবতার পরে প্রথম"
        },
        "p": [
          {
            "en": "Ibn Kathir finds the reconciliation inside Jabir's own report. The preserved wording, he argues, requires that revelation had come before, because the Prophet ﷺ speaks of the angel who came to me at Hira. That angel was Jibril, who had brought 96:1 to 96:5; after that first occasion a period passed, and then the angel came down again. The way to join the reports, Ibn Kathir says, is that the first thing revealed after this pause in revelation was this surah.",
            "bn": "ইবন কাসীর মীমাংসাটা খুঁজে পান জাবির (রাঃ)-এর বর্ণনার ভেতরেই। তাঁর যুক্তি হলো, সংরক্ষিত বর্ণনার ভাষাই বলে দেয় যে এর আগেও ওহি এসেছে। কারণ নবী ﷺ বলছেন, হেরায় যে ফেরেশতা আমার কাছে এসেছিলেন। সেই ফেরেশতা জিবরীল (আঃ), যিনি ৯৬:১ থেকে ৯৬:৫ পর্যন্ত আয়াত নিয়ে এসেছিলেন। প্রথম সেই ঘটনার পর কিছু সময় কেটে যায়, তারপর ফেরেশতা আবার নেমে আসেন। ইবন কাসীর বলেন, বর্ণনাগুলো মেলানোর পথ এই: ওহির এই বিরতির পর প্রথম যা নাজিল হয়েছে, তা এই সূরা।"
          },
          {
            "en": "He supports it with Imam Ahmad's chain from Jabir, in which the Prophet ﷺ begins: then revelation paused for me for a while. Ma'arif al-Qur'an gives the interval its name, fatrat al-wahy, a time after the first verses of Iqra' when revelation stopped, and places this incident towards its end. On this joining, Jabir's report is read as the first word after the silence and the majority's view as the first word of all, though Jabir himself, as Abu Salama relates, named al-Muddaththir first outright. The night in the cave itself is told at 96:1.",
            "bn": "এর সমর্থনে তিনি জাবির (রাঃ) থেকে ইমাম আহমাদের সনদে বর্ণনা আনেন, যেখানে নবী ﷺ শুরু করেন এভাবে: তারপর কিছুদিনের জন্য আমার কাছে ওহি আসা বন্ধ থাকল। মাআরিফুল কুরআন এই বিরতির নাম দেয় ফাতরাতুল ওহি। ইকরার প্রথম আয়াতগুলোর পর কিছুকাল ওহি থেমে ছিল, আর এ ঘটনা ঘটে সেই সময়ের শেষ দিকে। এভাবে মেলালে জাবিরের বর্ণনা বোঝায় নীরবতার পরের প্রথম বাণী, আর জুমহুরের মত বোঝায় সর্বপ্রথম বাণী। তবে আবু সালামার বর্ণনায় জাবির (রাঃ) নিজে কোনো শর্ত ছাড়াই মুদ্দাসসিরকে প্রথম বলেছিলেন। গুহার সেই রাতের কাহিনি আছে ৯৬:১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Reports of the Occasion",
          "bn": "প্রেক্ষাপট নিয়ে অন্য বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir also brings a report from at-Tabarani, from Ibn Abbas. Al-Walid bin al-Mughira prepared food for Quraysh and asked what they said about this man. Some said sorcerer and others denied it; some said soothsayer, some poet, and they settled on magic handed down. When that reached the Prophet ﷺ he grieved, covered his head and wrapped himself, and 74:1 to 74:7 came down. Al-Qurtubi relays similar accounts introduced with it is said, among them one from Abu Nasr al-Qushayri that the Makkans' charge of sorcery grieved him.",
            "bn": "ইবন কাসীর তাবারানী থেকে ইবন আব্বাসের একটি বর্ণনাও আনেন। ওয়ালীদ ইবনুল মুগীরা কুরাইশদের জন্য খাবারের আয়োজন করে জিজ্ঞেস করল, এই লোকটি সম্পর্কে তোমরা কী বলো? কেউ বলল জাদুকর, কেউ তা মানল না। কেউ বলল গণক, কেউ কবি। শেষে সবাই একমত হলো, এ বংশপরম্পরায় চলে আসা জাদু। খবরটা নবী ﷺ-এর কাছে পৌঁছালে তিনি দুঃখ পেলেন, মাথা ঢেকে চাদরে জড়িয়ে নিলেন। তখন ৭৪:১ থেকে ৭৪:৭ পর্যন্ত আয়াত নাজিল হলো। কুরতুবীও 'বলা হয়' কথাটি জুড়ে এমন কিছু বর্ণনা আনেন। তার একটি আবু নাসর কুশাইরীর: মক্কার কাফিররা তাঁকে জাদুকর বলায় তিনি কষ্ট পেয়েছিলেন।"
          },
          {
            "en": "Al-Qurtubi also cites Ibn al-Arabi rejecting outright a report that an incident with Uqba bin Rabi'a sent the Prophet ﷺ home troubled to lie down: this, Ibn al-Arabi says, is false. He records Muqatil's view that most of this surah concerns al-Walid bin al-Mughira. Neither Ibn Kathir nor al-Qurtubi grades the at-Tabarani report in his commentary here, and none of these accounts is the one the two Sahih collections carry. This article therefore takes Jabir's account as the occasion and leaves the others as reports.",
            "bn": "কুরতুবী ইবনুল আরাবীর একটি সরাসরি প্রত্যাখ্যানও উল্লেখ করেন। এক বর্ণনায় আছে, উকবা ইবন রাবীআর সঙ্গে কোনো ঘটনায় নবী ﷺ মন খারাপ করে ঘরে ফিরে শুয়ে পড়েছিলেন। ইবনুল আরাবী বলেন, এ কথা বাতিল। কুরতুবী মুকাতিলের মতও আনেন: এ সূরার বেশির ভাগ অংশ ওয়ালীদ ইবনুল মুগীরাকে নিয়ে। এখানকার আলোচনায় ইবন কাসীর বা কুরতুবী কেউই তাবারানীর বর্ণনার মান নির্ধারণ করেননি। আর এসব বর্ণনার কোনোটিই দুই সহীহ গ্রন্থের বর্ণনা নয়। তাই এ প্রবন্ধ জাবির (রাঃ)-এর বর্ণনাকেই প্রেক্ষাপট হিসেবে নেয়, বাকিগুলোকে কেবল বর্ণনা হিসেবে রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Terror Met With Tenderness",
          "bn": "ভয়ের জবাবে কোমলতা"
        },
        "p": [
          {
            "en": "The reports do not hide the fear, and neither should we. Al-Bukhari's wording has him so terrified that he fell to the ground. At-Tabari's text uses the verb ju'ithtu, which its footnote explains as: I was alarmed and afraid. Al-Qurtubi's version from Muslim says a severe trembling took hold of him. This is how a human being meets the sight of an angel filling the space between sky and earth, and the narrators carry it as part of the account of revelation, never as a lapse.",
            "bn": "বর্ণনাগুলো ভয়ের কথা লুকায় না, আমাদেরও লুকানোর কিছু নেই। বুখারীর ভাষায় তিনি এত ভয় পেয়েছিলেন যে মাটিতে পড়ে যান। তাবারীর বর্ণনায় ক্রিয়াটি জুয়িসতু, আর তার টীকা অর্থ করে: আমি আতঙ্কিত হলাম, ভয় পেলাম। মুসলিম থেকে কুরতুবীর উদ্ধৃত বর্ণনায় আছে, প্রচণ্ড এক কাঁপুনি তাঁকে পেয়ে বসেছিল। আকাশ আর পৃথিবীর মাঝখান জুড়ে বসা ফেরেশতাকে দেখলে মানুষ এভাবেই সাড়া দেয়। বর্ণনাকারীরা একে ওহির কাহিনিরই অংশ হিসেবে বলেছেন, কোনো দুর্বলতা হিসেবে নয়।"
          },
          {
            "en": "And the address that answers the fear is gentle. Al-Qurtubi calls it mulatafa, kindness in speech from the Generous One to the beloved: He called him by his state and described him by his condition, and did not say O Muhammad or O so-and-so, so that he would feel the softness and kindness of his Lord, as explained under al-Muzzammil. He compares the Prophet's own words to Ali, who had fallen asleep in the mosque with his cloak slipped off and dust on him: qum Aba Turab, rise, father of dust, which he cites from Muslim.",
            "bn": "আর ভয়ের জবাবে যে সম্বোধন আসে, তা কোমল। কুরতুবী একে বলেন মুলাতাফা, মানে দয়াময়ের পক্ষ থেকে প্রিয়জনের প্রতি নরম ভাষা। আল্লাহ তাঁকে ডেকেছেন তাঁর অবস্থা ধরে, তাঁর হাল দিয়ে চিনিয়েছেন। হে মুহাম্মাদ বা হে অমুক বলেননি, যাতে তিনি রবের কোমলতা আর মমতা অনুভব করতে পারেন। মুযযাম্মিলের আলোচনাতেও কুরতুবী একই কথা বলেছেন। তিনি তুলনা টানেন আলী (রাঃ)-কে বলা নবী ﷺ-এর কথার সঙ্গে। আলী (রাঃ) মসজিদে ঘুমিয়ে পড়েছিলেন, চাদর সরে গিয়ে গায়ে ধুলো লেগেছিল। নবী ﷺ বললেন, কুম আবা তুরাব, ওঠো হে ধুলোর বাবা। কুরতুবী এটি মুসলিম থেকে উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi adds a second comparison: the Prophet's words to Hudhayfa on the night of the Trench, qum ya Nauman, rise, sleeper. In each case a name is drawn from the person's state and is followed by the word rise. That is the shape of this verse and the next. The name comes from the covering, and 74:2 brings the command to stand and warn. The commands of 74:2 to 74:7 have their own verses; this one holds only the turn, as the wrapped one is called and the call to rise comes after.",
            "bn": "কুরতুবী আরেকটি তুলনা যোগ করেন। খন্দকের রাতে নবী ﷺ হুযাইফা (রাঃ)-কে বলেছিলেন, কুম ইয়া নাওমান, ওঠো হে ঘুমকাতুরে। প্রতিবারই মানুষটির অবস্থা থেকে একটি নাম, আর তার পরেই ওঠার ডাক। এ আয়াত আর পরের আয়াতের গড়নও তাই। নাম আসে চাদর থেকে, আর ৭৪:২ নিয়ে আসে উঠে দাঁড়িয়ে সতর্ক করার আদেশ। ৭৪:২ থেকে ৭৪:৭ পর্যন্ত আদেশগুলোর নিজস্ব আয়াত আছে। এ আয়াতে আছে কেবল মোড় ঘোরার মুহূর্তটুকু: চাদরে জড়ানো মানুষটিকে ডাকা হয়, ওঠার আদেশ আসে তার পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Calls to the Wrapped One",
          "bn": "জড়ানো মানুষকে দুটি ডাক"
        },
        "p": [
          {
            "en": "As-Sa'di says al-muzzammil, the address of 73:1, and al-muddaththir carry one meaning, and that the earlier surah had commanded the Prophet's own acts of worship and patience under his people's harm. Ma'arif al-Qur'an calls the two near-synonyms, reports from Ruh al-Ma'ani a narration from Jabir bin Zayd that al-Muddaththir came after al-Muzzammil, and judges it likely that both came down around the same incident, while saying it is not clear which came first. It draws one difference: al-Muzzammil's opening concerns personal purification, al-Muddaththir's concerns preaching and the reform of people.",
            "bn": "সা'দী বলেন, ৭৩:১ আয়াতের সম্বোধন মুযযাম্মিল আর এখানকার মুদ্দাসসিরের অর্থ একই। তিনি মনে করিয়ে দেন, আগের সূরায় নবী ﷺ-কে তাঁর নিজের ইবাদত আর কওমের দেওয়া কষ্টে সবরের আদেশ দেওয়া হয়েছিল। মাআরিফুল কুরআন দুটিকে প্রায় সমার্থক বলে। রূহুল মাআনী থেকে জাবির ইবন যায়দের একটি বর্ণনা উল্লেখ করে, যাতে আছে মুদ্দাসসির নাজিল হয়েছে মুযযাম্মিলের পরে। তার মতে খুব সম্ভব দুটিই একই ঘটনার আশপাশে নাজিল হয়েছে, তবে কোনটি আগে তা স্পষ্ট নয়। পার্থক্য একটাই দেখায়: মুযযাম্মিলের শুরুর আদেশ নিজের আত্মশুদ্ধি নিয়ে, আর মুদ্দাসসিরের আদেশ দাওয়াত আর মানুষের সংশোধন নিয়ে।"
          },
          {
            "en": "The verse itself is only two words, and it gives no command yet. It holds a man for one moment between the covering and the rising, and the reader is not asked to judge him there. No reader today receives revelation, and no one is called as he was. Still, the order of the scene is worth keeping: fear is not mocked, retreat is met with a name spoken gently, and only then comes the call to stand. Whoever has been shaken can hear that order as a mercy.",
            "bn": "আয়াতটি মাত্র দুই শব্দের, এখনো কোনো আদেশ দেয় না। একজন মানুষকে এক মুহূর্তের জন্য ধরে রাখে চাদর আর উঠে দাঁড়ানোর মাঝখানে। সেখানে তাঁকে বিচার করার দায়িত্ব পাঠকের নয়। আজ কারও কাছে ওহি আসে না, কাউকে তাঁর মতো করে ডাকাও হয় না। তবু দৃশ্যটার ক্রম মনে রাখার মতো। ভয়কে ঠাট্টা করা হয় না। গুটিয়ে থাকা মানুষকে নরম সুরে নাম ধরে ডাকা হয়। তারপরই আসে উঠে দাঁড়ানোর ডাক। যে কখনো কেঁপে উঠেছে, সে এই ক্রমটাকে রহমত হিসেবেই শুনতে পারে।"
          }
        ]
      }
    ]
  },
  "74:3": {
    "sections": [
      {
        "h": {
          "en": "Your Lord, Before the Verb",
          "bn": "ক্রিয়ার আগে তোমার রব"
        },
        "p": [
          {
            "en": "Wa-rabbaka fa-kabbir: and your Lord, magnify. Two Arabic words, the command that follows rise and warn in the run that opens Surat al-Muddaththir. Around it stand the others: rise and warn in 74:2, purify your clothing in 74:4, forsake the rujz in 74:5, do not give in order to gain more in 74:6, and be patient for your Lord in 74:7. How the passage came down is told at 74:1.",
            "bn": "ওয়া রাব্বাকা ফাকাব্বির: আর তোমার রব, তাঁর বড়ত্ব ঘোষণা করো। আরবিতে দুটি শব্দ। সূরা মুদ্দাসসিরের শুরুতে পরপর যে আদেশগুলো এসেছে, ওঠা ও সতর্ক করার ঠিক পরেরটি এই। চারপাশে বাকিগুলো: ৭৪:২-এ ওঠো ও সতর্ক করো, ৭৪:৪-এ পোশাক পবিত্র রাখো, ৭৪:৫-এ রুজয বর্জন করো, ৭৪:৬-এ বেশি পাওয়ার আশায় দান কোরো না, আর ৭৪:৭-এ তোমার রবের জন্য সবর করো। অংশটি কীভাবে নাযিল হয়েছিল, সে কথা ৭৪:১-এ বলা হয়েছে।"
          },
          {
            "en": "Al-Muyassar explains 74:1 to 74:7 as one group, and its gloss reads the commands as a single charge: rise from your bed and warn people of Allah's punishment, single out your Lord alone for exaltation, tawhid and worship, purify your clothes, keep forsaking the idols, do not give a gift to seek more, and for your Lord's pleasure be patient. Ibn Kathir says of the first command that with it the Prophet ﷺ attained messengership, as he had attained prophethood with the first revelation. The very next order concerns Allah Himself.",
            "bn": "মুয়াসসার ৭৪:১ থেকে ৭৪:৭ পর্যন্ত এক দল হিসেবে ব্যাখ্যা করে, আর তার ব্যাখ্যায় আদেশগুলো মিলে একটাই দায়িত্ব। বিছানা ছেড়ে ওঠো, মানুষকে আল্লাহর আযাব সম্পর্কে সতর্ক করো। তোমার রবকে একাই বড়ত্ব, তাওহীদ ও ইবাদতের জন্য নির্দিষ্ট করো। পোশাক পবিত্র রাখো, মূর্তি বর্জন করে যেতেই থাকো, বেশি ফেরত পাওয়ার আশায় উপহার দিয়ো না, আর রবের সন্তুষ্টির জন্য সবর করো। প্রথম আদেশ সম্পর্কে ইবন কাসীর বলেন, প্রথম ওহির মাধ্যমে নবী ﷺ যেমন নবুওয়াত পেয়েছিলেন, এ আদেশের মাধ্যমে তেমনি রিসালাত পেলেন। আর ঠিক পরের আদেশটিই আল্লাহকে নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fa With Two Accounts",
          "bn": "এক ফা, দুই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The small letter fa- before kabbir puzzled the grammarians, and al-Qurtubi records two of them. Az-Zajjaj says the fa- enters with the sense of the answer to a condition, just as it does in fa-andhir. His paraphrase spells it out: rise and warn, and rise and magnify your Lord. On this account the qum of 74:2 is understood again in front of this verse, so the magnifying hangs on the same rising as the warning. One standing up carries both tasks.",
            "bn": "কাব্বিরের আগের ছোট্ট 'ফা' অক্ষরটি নিয়ে ব্যাকরণবিদেরা ভেবেছেন, আর কুরতুবী তাঁদের দুজনের মত লিখে রাখেন। যাজ্জাজ বলেন, এখানে 'ফা' এসেছে শর্তের জবাবের অর্থ নিয়ে, ঠিক যেমন ফাআনযিরে এসেছে। তাঁর ব্যাখ্যায় কথাটা দাঁড়ায় এমন: ওঠো এবং সতর্ক করো, আর ওঠো এবং তোমার রবের বড়ত্ব ঘোষণা করো। এ মতে ৭৪:২-এর 'কুম' (ওঠো) শব্দটি এ আয়াতের আগেও উহ্য ধরা হয়। ফলে বড়ত্ব ঘোষণাও সেই একই ওঠার সঙ্গে বাঁধা, যার সঙ্গে সতর্ক করা বাঁধা। একবার উঠে দাঁড়ানো, আর তাতে দুটো দায়িত্ব।"
          },
          {
            "en": "Ibn Jinni reads it differently. For him it is like saying zaydan fa-drib, which means zaydan idrib, Zayd, strike him: the fa- is za'ida, an extra letter that changes nothing in the sense. On his account nothing needs to be supplied; the sentence is simply the object followed by its command. The two do not differ over what kabbir means. They differ over whether the verse leans back on the word rise. Al-Qurtubi sets both down and chooses neither.",
            "bn": "ইবন জিন্নী অন্যভাবে পড়েন। তাঁর মতে এটা 'যাইদান ফাদরিব' বলার মতো, যার মানে 'যাইদান ইদরিব', অর্থাৎ যায়েদকে মারো। এখানে 'ফা' যায়েদা, বাড়তি একটি অক্ষর, অর্থে কোনো পরিবর্তন আনে না। এ মতে বাইরে থেকে কিছু ধরে নেওয়ার দরকার নেই। বাক্যটি কেবল কর্ম, তারপর তার আদেশ। কাব্বির মানে কী, তা নিয়ে দুজনের মধ্যে মতভেদ নেই। মতভেদ হলো, আয়াতটি পেছনের 'ওঠো' শব্দের উপর ভর দেয় কি না। কুরতুবী দুটো মতই লিখে রাখেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Exalted Above What They Said",
          "bn": "তারা যা বলত তার ঊর্ধ্বে"
        },
        "p": [
          {
            "en": "Kabbir comes from the root k-b-r, greatness. Ibn Kathir uses one word: 'azzim, exalt; the abridged English version renders it as declaring His greatness. Al-Baghawi adds what the exalting is set against: exalt Him above what the worshippers of idols say. Al-Qurtubi begins with the noun: rabbaka is your master, your owner, the one who sets your affairs right. Then he gives the verb its content: describe Him as greater than having a consort or a child.",
            "bn": "কাব্বির এসেছে ক-ব-র ধাতু থেকে, যার মূলে আছে বড়ত্ব। ইবন কাসীর একটি শব্দই বলেন: আযযিম, অর্থাৎ মহিমান্বিত করো। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে: তাঁর বড়ত্ব ঘোষণা করা। বাগাভী জুড়ে দেন, এই বড় করা কিসের বিপরীতে: মূর্তিপূজারীরা যা বলে, তার ঊর্ধ্বে তাঁকে মহিমান্বিত করো। কুরতুবী শুরু করেন বিশেষ্যটি দিয়ে। রাব্বাকা মানে তোমার মনিব, তোমার মালিক, যিনি তোমার সব বিষয় ঠিক করে দেন। তারপর ক্রিয়াটির বিষয়বস্তু বলেন: তাঁকে এমনভাবে বর্ণনা করো যে স্ত্রী বা সন্তান থাকার অনেক ঊর্ধ্বে তিনি।"
          },
          {
            "en": "At-Tabari gives the gloss a practical shape. Allah is saying, in his paraphrase: and your Lord, Muhammad, magnify Him by worshipping Him, and by turning to Him with longing in your needs, rather than to any other of the gods and rivals. Two acts carry the exalting here. One is worship. The other is raghba, the reaching out of desire, directed at Him whenever something is needed. On this reading, exalting is not only a sentence about Allah; it is also where a person carries his needs.",
            "bn": "তাবারী ব্যাখ্যাটিকে বাস্তব রূপ দেন। তাঁর ভাষায় আল্লাহ বলছেন: হে মুহাম্মাদ, তোমার রবকে বড় করো তাঁর ইবাদত করে, আর নিজের প্রয়োজনে আগ্রহ নিয়ে তাঁরই দিকে ফিরে, অন্য কোনো উপাস্য বা অংশীদারের দিকে নয়। এখানে বড়ত্ব প্রকাশ পায় দুটি কাজে। একটি ইবাদত। অন্যটি রাগবা, অর্থাৎ কিছু দরকার হলে আকাঙ্ক্ষা নিয়ে তাঁর দিকেই হাত বাড়ানো। এ ব্যাখ্যায় বড় করা শুধু আল্লাহ সম্পর্কে একটি বাক্য নয়। মানুষ নিজের প্রয়োজন কার কাছে নিয়ে যায়, সেটাও তার অংশ।"
          },
          {
            "en": "Al-Muyassar puts the weight on exclusiveness: single out your Lord alone for exaltation, tawhid and worship. As-Sa'di is briefest of all: exalt Him by tawhid. These are one meaning with different emphases. Ibn Kathir gives the plain sense of the verb. Al-Baghawi and al-Qurtubi name what Allah is exalted above, the idolaters' claims and the ascription of a consort or a child. At-Tabari, al-Muyassar and as-Sa'di name the acts that make the exalting real: worship, need turned to Him, and tawhid.",
            "bn": "মুয়াসসার জোর দেয় একক করার উপর: তোমার রবকে একাই বড়ত্ব, তাওহীদ ও ইবাদতের জন্য নির্দিষ্ট করো। সা'দী সবচেয়ে সংক্ষেপে বলেন: তাওহীদের মাধ্যমে তাঁকে বড় করো। অর্থ একটাই, শুধু জোর পড়েছে ভিন্ন ভিন্ন জায়গায়। ইবন কাসীর দেন ক্রিয়াটির সরল অর্থ। বাগাভী ও কুরতুবী বলেন আল্লাহ কিসের ঊর্ধ্বে: মুশরিকদের দাবি, আর স্ত্রী বা সন্তান আরোপের ঊর্ধ্বে। তাবারী, মুয়াসসার ও সা'দী বলেন কোন কাজে এই বড় করা বাস্তব হয়: ইবাদতে, প্রয়োজনে তাঁর দিকে ফেরায়, আর তাওহীদে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Aim Inside the Warning",
          "bn": "সতর্কবাণীর ভেতরের লক্ষ্য"
        },
        "p": [
          {
            "en": "As-Sa'di adds a second clause that ties this verse to the verse before it. Exalt Him by tawhid, he says, and make your aim in your warning the face of Allah, and that His servants should exalt Him and take up His worship. Read this way, 74:3 tells the warner what his warning is for. It is not for his own standing among people, and not for winning a quarrel. Its end is that the people he warns should come to magnify the Lord he magnifies.",
            "bn": "সা'দী আরেকটি অংশ যোগ করেন, যা এ আয়াতকে আগের আয়াতের সঙ্গে বেঁধে দেয়। তিনি বলেন, তাওহীদের মাধ্যমে তাঁকে বড় করো, আর তোমার সতর্ক করার উদ্দেশ্য বানাও ওয়াজহুল্লাহ, আল্লাহর চেহারা। উদ্দেশ্য হোক এই যে বান্দারা তাঁকে বড় বলে জানবে আর তাঁর ইবাদতে দাঁড়াবে। এভাবে পড়লে ৭৪:৩ সতর্ককারীকে জানিয়ে দেয়, তাঁর সতর্কবাণী কিসের জন্য। মানুষের মধ্যে নিজের মর্যাদা বাড়ানোর জন্য নয়, তর্কে জেতার জন্যও নয়। লক্ষ্য হলো, যাদের তিনি সতর্ক করছেন, তারাও যেন সেই সত্তাকে বড় বলে মানে, যাঁকে তিনি নিজে বড় বলে মানেন।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the command as twofold: proclaim the greatness of your Lord both orally and practically. It also asks why the verse says your Lord and not another name. The attribute rabb, it says, is itself the effective cause of the injunction, since He is the Sustainer, Cherisher and Nourisher of the entire world, and He alone is worthy of kibriya', greatness. Al-Qurtubi's gloss of rabbaka as master, owner and the one who sets your affairs right points the same way: the name already carries the reason.",
            "bn": "মাআরিফুল কুরআনের মতে আদেশটি দুই রকম: মুখে এবং কাজে, দুইভাবেই তোমার রবের বড়ত্ব ঘোষণা করো। আয়াতে অন্য কোনো নাম না এসে কেন 'তোমার রব' এল, সে প্রশ্নও তুলেছে। তার উত্তর হলো, রব গুণটি নিজেই এ আদেশের কারণ। কেননা তিনিই সারা জগতের প্রতিপালক, লালনকারী ও রিজিকদাতা, আর কিবরিয়া বা বড়ত্বের যোগ্য একমাত্র তিনিই। কুরতুবী রাব্বাকার যে অর্থ দেন, মনিব, মালিক আর যিনি সব বিষয় ঠিক করে দেন, তাও একই দিকে ইঙ্গিত করে। নামটির মধ্যেই কারণটা বলা হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Things Denied to Rivals",
          "bn": "প্রতিদ্বন্দ্বীদের চার অস্বীকার"
        },
        "p": [
          {
            "en": "Al-Qurtubi quotes Ibn al-'Arabi at length on what the verse intends. The command, he says, means takbir, taqdis and tanzih: declaring Allah great, holy and free of every flaw, so as to cast off the rivals and idols set up besides Him. Then he lists what that casting off involves. Take no protector other than Him. Worship none but Him. See no act as coming from anyone except as His. And see no blessing except as coming from Him. The list moves from outward allegiance to the way a person reads events.",
            "bn": "আয়াতটির উদ্দেশ্য সম্পর্কে কুরতুবী ইবনুল আরাবীর দীর্ঘ বক্তব্য উদ্ধৃত করেন। তিনি বলেন, আদেশটির অর্থ তাকবীর, তাকদীস ও তানযীহ। অর্থাৎ আল্লাহকে বড়, পবিত্র ও সব ত্রুটিমুক্ত বলে ঘোষণা করা, যাতে তাঁর পাশে দাঁড় করানো সব অংশীদার আর মূর্তি ঝেড়ে ফেলা যায়। তারপর তিনি বলেন, এই ঝেড়ে ফেলার মধ্যে কী কী আছে। তাঁকে ছাড়া কাউকে অভিভাবক বানিয়ো না। তাঁকে ছাড়া কারও ইবাদত কোরো না। কোনো কাজ অন্য কারও থেকে আসছে বলে দেখো না, তাঁরই কাজ বলে দেখো। আর কোনো নিয়ামত তাঁর ছাড়া অন্য কারও থেকে আসছে বলে দেখো না। তালিকাটি বাইরের আনুগত্য থেকে শুরু হয়ে পৌঁছে যায় ঘটনাকে দেখার দৃষ্টিভঙ্গিতে।"
          },
          {
            "en": "The first two denials can be seen by anyone: whom a person takes as protector and whom he worships. The last two happen inside, in how he explains what reaches him. A gift arrives and he sees only its bearer; a harm arrives and he fears only its carrier. Ibn al-'Arabi's reading asks that both be traced back further. That is a demanding sense of a two-word verse, and he gives it as what the command intends.",
            "bn": "প্রথম দুটি অস্বীকার বাইরে থেকে দেখা যায়: মানুষ কাকে অভিভাবক বানায় আর কার ইবাদত করে। শেষ দুটি ঘটে ভেতরে, তার কাছে যা পৌঁছায় তা সে কীভাবে ব্যাখ্যা করে, সেখানে। কোনো উপহার এলে মানুষ শুধু বাহককেই দেখে, কোনো ক্ষতি এলে শুধু যার হাত দিয়ে এল তাকেই ভয় পায়। ইবনুল আরাবীর ব্যাখ্যা চায়, দুটোকেই আরও পেছনে, আসল উৎস পর্যন্ত নিয়ে যাওয়া হোক। দুই শব্দের একটি আয়াতের জন্য এটা অনেক বড় দাবি। তবু তিনি একে আদেশটির উদ্দেশ্য হিসেবেই তুলে ধরেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Opening Takbir, or More",
          "bn": "শুধু শুরুর তাকবীর, নাকি আরও"
        },
        "p": [
          {
            "en": "Does the verse mean the takbir that opens the prayer? Al-Qurtubi mentions, under the word hadith, a report that ties the verse's coming down to a question about how prayer is begun. He names no collection and gives no chain, and no grading for it appears in the text, so it is only mentioned here and nothing rests on it. Ibn al-'Arabi, in the passage al-Qurtubi quotes, grants that the verse by its generality covers the takbir of prayer, while holding that its intent is exaltation.",
            "bn": "আয়াতটি কি নামাজ শুরুর তাকবীর বোঝায়? কুরতুবী 'হাদীস' শব্দ দিয়ে একটি বর্ণনার কথা বলেন, যা আয়াতের নাযিল হওয়াকে নামাজ কীভাবে শুরু করতে হয়, সেই প্রশ্নের সঙ্গে জুড়ে দেয়। তিনি কোনো হাদীসগ্রন্থের নাম বা সনদ দেননি, আর তাঁর লেখায় এর কোনো মান নির্ণয়ও নেই। তাই এখানে শুধু এর উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না। কুরতুবী যে অংশ উদ্ধৃত করেন, সেখানে ইবনুল আরাবী মেনে নেন যে ব্যাপক অর্থের কারণে আয়াতটি নামাজের তাকবীরকেও শামিল করে। তবে তাঁর মতে এর উদ্দেশ্য হলো আল্লাহর বড়ত্ব ঘোষণা।"
          },
          {
            "en": "Ma'arif al-Qur'an takes a middle course in its own words. The word takbir, it says, literally means to say Allahu akbar, and this includes the takbir of tahrimah at the beginning of the prayer and the other takbirs too; takbir is said outside the prayer as well, as in the adhan and the iqamah. Then it draws a limit: there is no indication in the Qur'an that this injunction specifically refers to uttering Allahu akbar to begin the prayer. The opening takbir is inside the command, not its whole.",
            "bn": "মাআরিফুল কুরআন নিজের ভাষায় মাঝামাঝি একটি পথ নেয়। তার মতে তাকবীর শব্দের আক্ষরিক অর্থ আল্লাহু আকবার বলা। নামাজের শুরুর তাকবীরে তাহরীমা এর মধ্যে পড়ে, নামাজের বাকি তাকবীরগুলোও পড়ে। নামাজের বাইরেও তাকবীর বলা হয়, যেমন আযান ও ইকামতে। তারপর সে একটি সীমা টেনে দেয়: এ আদেশ বিশেষভাবে নামাজ শুরুর আল্লাহু আকবারকেই বোঝায়, কুরআনে এমন কোনো ইঙ্গিত নেই। শুরুর তাকবীর আদেশটির ভেতরে আছে, কিন্তু সেটাই পুরো আদেশ নয়।"
          },
          {
            "en": "Al-Qurtubi adds his own note: he had shown at the start of Surat al-Baqara that the wording Allahu akbar is the one used in worship in the prayer, transmitted from the Prophet ﷺ. He also relays from al-Qushayri, with no chain or collection, a report naming Khadija (RA) in connection with this verse's revelation; it is ungraded there and is only mentioned here. So the sides stand: Ibn al-'Arabi, exaltation as the intent with the prayer's takbir covered; Ma'arif, every takbir included, none singled out; the unnamed report, the opening of prayer.",
            "bn": "কুরতুবী নিজের একটি মন্তব্য যোগ করেন। সূরা বাকারার শুরুতে তিনি দেখিয়েছেন, নামাজে ইবাদত হিসেবে যে শব্দ বলা হয় তা হলো আল্লাহু আকবার, যা নবী ﷺ থেকে বর্ণিত। কুশাইরী থেকে তিনি সনদ বা গ্রন্থের নাম ছাড়া একটি বর্ণনাও আনেন, যাতে এ আয়াত নাযিলের প্রসঙ্গে খাদিজা (রাঃ)-এর নাম আছে। সেখানে এর কোনো মান নির্ণয় নেই, এখানেও শুধু উল্লেখ করা হলো। তাহলে মতগুলো দাঁড়ায় এভাবে। ইবনুল আরাবীর মতে উদ্দেশ্য বড়ত্ব ঘোষণা, নামাজের তাকবীরও তার আওতায়। মাআরিফুল কুরআনের মতে সব তাকবীর এর মধ্যে, আলাদা করে কোনোটি নয়। আর নামহীন বর্ণনাটি ইঙ্গিত করে নামাজের শুরুর দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Word Became a Formula",
          "bn": "আদেশ থেকে নির্দিষ্ট বাক্য"
        },
        "p": [
          {
            "en": "Ibn al-'Arabi then traces how command became formula. By the usage of the Shari'a, he says, this word became the takbir of every act of worship, in adhan, prayer and dhikr, in the words Allahu akbar. The Prophet's ﷺ sayings that use the word without qualification were read in that light, among them: its tahrim is the takbir and its tahlil is the taslim. The Shari'a, he says, requires by its customary usage what it requires by its general wording, and this includes the moment of sacrifice.",
            "bn": "আদেশ আর নির্দিষ্ট বাক্যটি কীভাবে এক হলো, ইবনুল আরাবী তারপর তা ব্যাখ্যা করেন। তিনি বলেন, শরীয়তের প্রচলনে এই শব্দটি সব ইবাদতের তাকবীর হয়ে গেছে, আযানে, নামাজে ও জিকিরে, আল্লাহু আকবার বাক্যে। নবী ﷺ-এর যেসব বাণীতে শব্দটি শর্তহীনভাবে এসেছে, সেগুলোকেও এ অর্থেই বোঝা হয়েছে। তার একটি: নামাজের তাহরীম হলো তাকবীর, আর তাহলীল হলো সালাম। তিনি বলেন, শরীয়ত তার ব্যাপক শব্দ দিয়ে যা দাবি করে, তার প্রচলন দিয়েও সেটাই দাবি করে। কুরবানির পশু যবেহের মুহূর্তও এর মধ্যে পড়ে।"
          },
          {
            "en": "On sacrifice he gives three purposes: to make the slaughter purely Allah's, free of shirk, to announce His name in the rite, and to single out what He prescribed of shedding blood as done at His command. Al-Qurtubi names no collection for the tahrim narration. Abu Dawud records it (no. 61) from 'Ali, from the Prophet ﷺ: \"The key to prayer is purification; its beginning is takbir and its end is taslim.\" Abu Dawud's published text carries no grading of his own. It is a general narration about prayer, not attached to this verse.",
            "bn": "যবেহের ব্যাপারে তিনি তিনটি উদ্দেশ্য বলেন: যবেহকে শিরকমুক্ত করে শুধু আল্লাহর জন্য রাখা, ইবাদতের এ আমলে তাঁর নাম প্রকাশ্যে ঘোষণা করা, আর রক্ত প্রবাহিত করার যে বিধান তিনি দিয়েছেন, তা তাঁর আদেশেই করা হচ্ছে বলে আলাদা করে দেওয়া। তাহরীমের বর্ণনাটির জন্য কুরতুবী কোনো হাদীসগ্রন্থের নাম দেননি। আবু দাউদ (৬১) আলী (রাঃ) থেকে নবী ﷺ-এর এ বাণী লিপিবদ্ধ করেছেন: \"নামাজের চাবি হলো পবিত্রতা, এর শুরু তাকবীর আর এর শেষ সালাম।\" এ বর্ণনার ব্যাপারে আবু দাউদের নিজের কোনো মান নির্ণয় সেখানে নেই। এটি নামাজ সম্পর্কে একটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "At-Tirmidhi records the same words from 'Ali (no. 3), and gives his own verdict: \"this hadith is the soundest thing in this chapter and the best\" (our translation). He adds that its narrator 'Abdullah ibn Muhammad ibn 'Aqil is truthful, though some scholars spoke about his memory. What it shows is how the word takbir came to name the opening of every prayer; it does not show that this verse was revealed about that opening.",
            "bn": "তিরমিযী আলী (রাঃ) থেকে একই কথা লিপিবদ্ধ করেছেন (৩), আর নিজের মতও দিয়েছেন: \"এ বিষয়ে এই হাদীসটিই সবচেয়ে বিশুদ্ধ ও সবচেয়ে উত্তম\" (আমাদের অনুবাদ)। তিনি আরও বলেন, এর বর্ণনাকারী আবদুল্লাহ ইবন মুহাম্মাদ ইবন আকীল সত্যবাদী, তবে স্মরণশক্তি নিয়ে কিছু আলেম আপত্তি তুলেছেন। এ বর্ণনা দেখায়, তাকবীর শব্দটি কীভাবে প্রতিটি নামাজের শুরুর নাম হয়ে উঠল। কিন্তু এ আয়াত যে ঠিক সেই শুরুর তাকবীর নিয়েই নাযিল হয়েছে, তা দেখায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hubal Answered at Uhud",
          "bn": "উহুদে হুবালের জবাব"
        },
        "p": [
          {
            "en": "In the same passage al-Qurtubi relays, without naming a collection, that Abu Sufyan called out at Uhud for Hubal to be exalted, and that the Prophet ﷺ told the Muslims what to answer. Al-Bukhari records the scene from al-Bara' ibn 'Azib (no. 3039), in the collection he compiled as sound. Abu Sufyan \"started reciting cheerfully, 'O Hubal, be high!'\" The narration goes on: \"On that the Prophet (ﷺ) said (to his companions), 'Why don't you answer him back?' They said, 'O Allah's Messenger (ﷺ) What shall we say?' He said, 'Say, Allah is Higher and more Sublime.'\"",
            "bn": "একই অংশে কুরতুবী কোনো হাদীসগ্রন্থের নাম না দিয়ে বর্ণনা করেন, উহুদের দিন আবু সুফিয়ান হুবালের উচ্চতা ঘোষণা করে চিৎকার করেছিলেন, আর নবী ﷺ মুসলমানদের বলে দিয়েছিলেন কী জবাব দিতে হবে। বুখারী এ দৃশ্যটি বারা ইবন আযিব (রাঃ) থেকে লিপিবদ্ধ করেছেন (৩০৩৯), যে সংকলনকে তিনি সহীহ বর্ণনার সংকলন হিসেবে তৈরি করেছেন। আবু সুফিয়ান উল্লাসে আবৃত্তি করতে লাগলেন: \"হে হুবাল, উঁচু হও!\" বর্ণনা চলতে থাকে: \"তখন নবী ﷺ (সাহাবীদের) বললেন, 'তোমরা কি তার জবাব দেবে না?' তাঁরা বললেন, 'হে আল্লাহর রাসূল ﷺ, আমরা কী বলব?' তিনি বললেন, 'বলো, আল্লাহই সর্বোচ্চ ও সর্বমহান।'\""
          },
          {
            "en": "This narration is not attached to the verse; Ibn al-'Arabi brings it as an instance of exalting Allah over a rival who has been exalted aloud. The answer taught there was not the formula Allahu akbar but Allahu a'la wa ajall, so the exalting the verse asks for is wider than one fixed phrase. The scene is a moment in one battle, and it licenses nothing against any living person or community. The verse itself is a command about whom the Prophet ﷺ magnifies, not about whom anyone may harm.",
            "bn": "এ বর্ণনাটি আয়াতের সঙ্গে যুক্ত নয়। প্রকাশ্যে কোনো প্রতিদ্বন্দ্বীর বড়ত্ব ঘোষণা হলে তার জবাবে আল্লাহর বড়ত্ব ঘোষণার দৃষ্টান্ত হিসেবে ইবনুল আরাবী এটি আনেন। সেখানে শেখানো জবাবটি আল্লাহু আকবার বাক্য ছিল না, ছিল 'আল্লাহু আ'লা ওয়া আজাল্ল'। তাই আয়াত যে বড়ত্ব ঘোষণা চায়, তা একটি নির্দিষ্ট বাক্যের চেয়ে বিস্তৃত। দৃশ্যটি একটি যুদ্ধের এক মুহূর্তের, আর কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। আয়াতটি নিজেও এক আদেশ: নবী ﷺ কাকে বড় বলে ঘোষণা করবেন। কাকে কষ্ট দেওয়া যাবে, সে বিষয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Greater, Said and Meant",
          "bn": "মুখে বলা, অন্তরে মানা"
        },
        "p": [
          {
            "en": "Read together, the commentaries give the two words three layers. There is a belief: Allah is greater than any consort, child or rival, and above what the idolaters said. There is a practice: worship, need carried to Him, the takbir of the prayer, the adhan, the name spoken over a sacrifice. And there is an aim: that a warning end in people exalting Him. The passage then turns toward the sounding of the Horn in 74:8, and 74:9 calls that a difficult day.",
            "bn": "তাফসীরগুলো একসঙ্গে পড়লে দুই শব্দের এ আয়াতে তিনটি স্তর পাওয়া যায়। একটি বিশ্বাস: আল্লাহ যেকোনো স্ত্রী, সন্তান বা প্রতিদ্বন্দ্বীর চেয়ে বড়, মুশরিকরা যা বলত তার অনেক ঊর্ধ্বে। একটি আমল: ইবাদত, প্রয়োজন তাঁর কাছে নিয়ে যাওয়া, নামাজের তাকবীর, আযান, কুরবানির উপর তাঁর নাম উচ্চারণ। আর একটি লক্ষ্য: সতর্কবাণীর শেষ ফল যেন হয় মানুষের মুখে ও অন্তরে তাঁর বড়ত্ব। এরপর অংশটি ৭৪:৮-এ শিঙ্গায় ফুঁ দেওয়ার দিকে মোড় নেয়, আর ৭৪:৯ সে দিনকে বলে কঠিন দিন।"
          },
          {
            "en": "A believer says Allahu akbar many times a day. At-Tabari's gloss offers a quiet test: to whom do I first carry what I need? As-Sa'di's offers another: when I tell others about Allah, is my aim that He be exalted, or that I be? And Ibn al-'Arabi's last two denials ask how I explain the good and the harm that reach me. Each time the phrase is said, the verse asks that something in the day agree with it.",
            "bn": "একজন মুমিন দিনে বহুবার আল্লাহু আকবার বলেন। তাবারীর ব্যাখ্যা একটি নীরব পরীক্ষা সামনে আনে: নিজের প্রয়োজন আমি প্রথমে কার কাছে নিয়ে যাই? সা'দীর ব্যাখ্যা আনে আরেকটি: অন্যদের কাছে আল্লাহর কথা বলার সময় আমার লক্ষ্য কি তাঁর বড়ত্ব, নাকি আমার নিজের? আর ইবনুল আরাবীর শেষ দুটি অস্বীকার জিজ্ঞেস করে, আমার কাছে যে ভালো আর মন্দ পৌঁছায়, তা আমি কীভাবে ব্যাখ্যা করি। বাক্যটি যতবার বলা হয়, আয়াত চায় দিনের কিছু একটা যেন তার সঙ্গে মিলে যায়।"
          }
        ]
      }
    ]
  },
  "74:4": {
    "sections": [
      {
        "h": {
          "en": "Two Words, Eight Opinions",
          "bn": "দুটি শব্দ, আটটি মত"
        },
        "p": [
          {
            "en": "Wa-thiyabaka fa-tahhir: and your garments, purify. The verse is two words in Arabic, one of the short commands that open Surat al-Muddaththir, after rise and warn in 74:2 and magnify your Lord in 74:3. How these verses came down is told at 74:1, and the word order they share, the thing named first and then the command, is discussed at 74:3 and 74:5. This reflection stays with the two words themselves: what the garments are, and what it means to purify them.",
            "bn": "ওয়া সিয়াবাকা ফা তাহহির: আর তোমার পোশাক পবিত্র করো। আরবিতে মাত্র দুটি শব্দ। সূরা মুদ্দাসসিরের শুরুতে ছোট ছোট আদেশের যে সারি, এটি তারই একটি। এর আগে আছে ওঠো, সতর্ক করো (৭৪:২) আর তোমার রবের মহিমা ঘোষণা করো (৭৪:৩)। আয়াতগুলো কীভাবে নাযিল হলো, সে কথা ৭৪:১ আয়াতের আলোচনায় আছে। আগে জিনিসটার নাম, তারপর আদেশ, এই বাক্যগঠন নিয়ে কথা হয়েছে ৭৪:৩ ও ৭৪:৫ আয়াতে। এখানে আমরা শুধু শব্দ দুটি নিয়েই থাকব: পোশাক বলতে কী, আর তা পবিত্র করা মানে কী।"
          },
          {
            "en": "Thiyab, Ma'arif al-Qur'an notes, is the plural of thawb, and its primary sense is clothes. It adds that the word is also used figuratively for a person's action, heart, soul, character and religion, and that the Qur'an and Arabic idiom bear this out. Al-Qurtubi counts eight opinions on the verse. Deeds, the heart, the self, the body, character and religion are among them, and the eighth is the clothes a person actually wears. The main readings are set side by side below, with no winner declared.",
            "bn": "মাআরিফুল কুরআন জানায়, সিয়াব হলো সাওব শব্দের বহুবচন, আর এর মূল অর্থ কাপড়। রূপক অর্থে শব্দটি মানুষের কাজ, অন্তর, আত্মা, চরিত্র ও দীনের জন্যও আসে। কুরআন আর আরবি বাগধারায় তার সাক্ষ্য আছে। কুরতুবী এ আয়াত নিয়ে আটটি মত গুনেছেন। তার মধ্যে আছে আমল, অন্তর, সত্তা, শরীর, চরিত্র ও দীন। অষ্টমটি হলো গায়ে পরার আসল কাপড়। নিচে প্রধান ব্যাখ্যাগুলো পাশাপাশি রাখা হলো। কোনোটিকে এখানে চূড়ান্ত বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Washed With Water",
          "bn": "পানি দিয়ে ধোয়া"
        },
        "p": [
          {
            "en": "Take the words as they stand, and they are about cloth. At-Tabari records a very short gloss from Muhammad ibn Sirin: wash them with water. Ibn Zayd gives a setting: the idolaters did not purify themselves, so Allah commanded him to purify himself and to purify his garments. Al-Muyassar, which explains 74:1 to 74:7 together, reads it the same way: purify your clothes from impurities. Al-Baghawi has the same sense from Ibn Sirin and Ibn Zayd, and as-Sa'di allows it as one of two possibilities. What the jurists concluded from it about prayer is a question for a trusted scholar, and it is not taken up here.",
            "bn": "শব্দ দুটি যেমন আছে তেমন নিলে কথাটা কাপড় নিয়েই। তাবারী মুহাম্মাদ ইবন সীরীনের খুব ছোট একটি ব্যাখ্যা এনেছেন: পানি দিয়ে তা ধুয়ে নাও। ইবন যায়দ একটা প্রেক্ষাপট বলে দেন। মুশরিকরা পবিত্রতা অর্জন করত না, তাই আল্লাহ তাঁকে আদেশ দিলেন নিজে পবিত্র হতে আর নিজের পোশাক পবিত্র করতে। মুয়াসসার ৭৪:১ থেকে ৭৪:৭ একসঙ্গে ব্যাখ্যা করে, সেখানেও অর্থ একই: তোমার কাপড় নাপাকি থেকে পবিত্র করো। বাগাভীও ইবন সীরীন ও ইবন যায়দ থেকে একই অর্থ এনেছেন, আর সা'দী একে দুটি সম্ভাবনার একটি হিসেবে রেখেছেন। এ থেকে নামাজ নিয়ে ফকীহরা কী সিদ্ধান্তে এসেছেন, তা আস্থাভাজন আলেমকে জিজ্ঞেস করার বিষয়, এখানে সে আলোচনা তোলা হচ্ছে না।"
          },
          {
            "en": "At-Tabari weighs the readings at the end. What Ibn Sirin and Ibn Zayd said, he writes, is the most apparent of its meanings. Then he turns to the other reading, purity from sins, and says that most of the early Muslims held it. He closes with the words: Allah knows best what He meant by it. Ibn Kathir reports that Ibn Jarir, that is at-Tabari, chose the reading about clothes. At-Tabari's own lines are a little more open than that.",
            "bn": "শেষে তাবারী মতগুলো ওজন করেন। তাঁর কথায়, ইবন সীরীন ও ইবন যায়দের ব্যাখ্যাই আয়াতের সবচেয়ে স্পষ্ট অর্থ। তারপর তিনি অন্য ব্যাখ্যাটির কথা তোলেন, গুনাহ থেকে পবিত্রতা, আর বলেন সালাফের বেশির ভাগ এ মতেই ছিলেন। সবশেষে লেখেন, এতে আল্লাহর উদ্দেশ্য কী, তা আল্লাহই ভালো জানেন। ইবন কাসীর জানান, ইবন জারীর, অর্থাৎ তাবারী, কাপড়ের ব্যাখ্যাটিই বেছে নিয়েছেন। তাবারীর নিজের লেখা অবশ্য এর চেয়ে একটু বেশি খোলা।"
          },
          {
            "en": "Two cautions belong here. The command was given to the Prophet ﷺ, and a command does not mean that what it asks for was missing; how the commentators explain this for the next command is told at 74:5. And Ibn Zayd's remark describes what the idolaters of that time did. It licenses nothing against any living person or community, and it gives no one a reason to measure another's faith or worth by clothes, by stains, or by poverty.",
            "bn": "এখানে দুটি কথা মনে রাখা দরকার। আদেশটি নবী ﷺ-কে দেওয়া। আর কোনো আদেশ এলেই বোঝায় না যে সে জিনিসের অভাব ছিল। পরের আদেশটির বেলায় তাফসীরকারেরা এ কথা কীভাবে বুঝিয়েছেন, তা ৭৪:৫ আয়াতের আলোচনায় আছে। দ্বিতীয়ত, ইবন যায়দের কথাটি সেই সময়ের মুশরিকদের আচরণের বর্ণনা। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে তা কোনো কিছুর অনুমতি দেয় না। কাপড়, কাপড়ের দাগ কিংবা দারিদ্র্য দেখে কারও ঈমান বা মর্যাদা মাপার সুযোগও দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Clean of Garments, They Said",
          "bn": "আরবদের মুখে পরিষ্কার পোশাক"
        },
        "p": [
          {
            "en": "Why would a listener hear anything but cloth? Qatadah answers from the speech of the Arabs. In at-Tabari he calls it an expression the Arabs used to say, purify your garments, meaning from sins. In a second report he explains the usage: when a man broke his pledge and did not keep a covenant, they called him soiled of garments, and when he kept it and did right, they called him purified of garments. Al-Baghawi says the same of the Arabs in general: the truthful, loyal man is pure of garments, and the one who betrays is soiled.",
            "bn": "কাপড় ছাড়া অন্য কিছু শ্রোতার মনে আসবে কেন? কাতাদা এর জবাব দেন আরবদের মুখের ভাষা থেকে। তাবারীর বর্ণনায় তিনি বলেন, তোমার পোশাক পবিত্র করো, এটি আরবদের একটি চালু কথা, মানে গুনাহ থেকে। আরেক বর্ণনায় তিনি ব্যবহারটা খুলে বলেন। কেউ অঙ্গীকার ভাঙলে, ওয়াদা না রাখলে আরবরা তাকে বলত ময়লা পোশাকের লোক। আর ওয়াদা রাখলে, ঠিকভাবে চললে বলত পবিত্র পোশাকের লোক। বাগাভীও আরবদের সম্পর্কে একই কথা বলেন: সত্যবাদী, বিশ্বস্ত মানুষ তাদের ভাষায় পবিত্র পোশাকের, আর বিশ্বাসঘাতক ময়লা পোশাকের।"
          },
          {
            "en": "Others heard the idiom stretch over the whole of a person's conduct. Abu Razin says that when a man's deeds were foul, people said so-and-so is foul of garments, and when his deeds were good, they said he is pure of garments. As-Suddi, in al-Baghawi, reports the same two phrases for the righteous man and the wicked one. One report from Ibn 'Abbas (RA) gives only the phrase itself as the explanation: in the speech of the Arabs, clean of garments.",
            "bn": "অন্যরা এই বাগধারায় মানুষের গোটা আচরণ দেখেছেন। আবু রাযীন বলেন, কারও কাজ খারাপ হলে লোকে বলত, অমুকের পোশাক নোংরা। কাজ ভালো হলে বলত, অমুকের পোশাক পবিত্র। বাগাভীর বর্ণনায় সুদ্দীও নেককার আর পাপাচারী মানুষের জন্য একই দুটি কথা জানান। ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনায় ব্যাখ্যা হিসেবে এসেছে শুধু সেই চালু কথাটাই: আরবদের ভাষায়, পরিচ্ছন্ন পোশাকের মানুষ।"
          },
          {
            "en": "Ibn 'Abbas (RA) also had a line of poetry for it. 'Ikrimah relates that a man came to him and asked about this verse. He answered, and then said: have you not heard what Ghaylan ibn Salamah of Thaqif said? In that line the poet praises Allah that he has not put on the garment of a wrongdoer, nor veiled himself in treachery. Betrayal, too, is something a man can put on, and the line gives thanks for never having worn it.",
            "bn": "ইবন আব্বাস (রাঃ)-এর কাছে এর পক্ষে কবিতার একটি লাইনও ছিল। ইকরিমা বর্ণনা করেন, এক লোক তাঁর কাছে এসে এ আয়াত নিয়ে জানতে চাইল। তিনি জবাব দিলেন, তারপর বললেন, সাকীফ গোত্রের গাইলান ইবন সালামার কথাটা কি শোনোনি? সেই লাইনে কবি আল্লাহর প্রশংসা করছেন যে তিনি কখনো পাপাচারীর পোশাক পরেননি, বিশ্বাসঘাতকতায় নিজেকে ঢাকেননি। বিশ্বাসঘাতকতাও মানুষ গায়ে চড়ায়, আর তা কখনো পরেননি বলেই তাঁর এই শুকরিয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Worn Upon Treachery",
          "bn": "গুনাহ গায়ে নিয়ে নয়"
        },
        "p": [
          {
            "en": "The answer Ibn 'Abbas (RA) gave that man was: do not wear them upon disobedience, nor upon treachery. 'Ikrimah and ad-Dahhak are also reported as saying not to wear them upon disobedience. Through 'Ata' comes a shorter answer from Ibn 'Abbas (RA), from sin, and at-Tabari carries similar words from Ibrahim, from 'Ata' himself and from 'Amir ash-Sha'bi, while Qatadah says: purify them from acts of disobedience. This is the reading at-Tabari says most of the early Muslims held, and he sums it up as: your body, purify it from sins.",
            "bn": "সেই লোকটিকে ইবন আব্বাস (রাঃ) জবাব দিয়েছিলেন: নাফরমানির ওপর তা পরো না, বিশ্বাসঘাতকতার ওপরও না। নাফরমানির ওপর না পরার কথাটি ইকরিমা ও দাহহাক থেকেও এসেছে। আতার সূত্রে ইবন আব্বাস (রাঃ)-এর আরও ছোট একটি জবাব আছে: গুনাহ থেকে। ইবরাহীম, আতা নিজে এবং আমির শা'বী থেকেও তাবারী কাছাকাছি কথা এনেছেন। কাতাদা বলেন, নাফরমানি থেকে তা পবিত্র করো। তাবারীর মতে সালাফের বেশির ভাগ এই ব্যাখ্যাই দিয়েছেন। এর সারকথা তিনি লেখেন এভাবে: তোমার শরীরকে গুনাহ থেকে পবিত্র করো।"
          },
          {
            "en": "Two more voices fill out the picture. Al-Baghawi relates from Ubayy ibn Ka'b (RA): do not wear them upon treachery, nor upon wrongdoing, nor sin; wear them while you are upright and pure. Al-Qurtubi relates from Sufyan ibn 'Uyaynah: do not wear your garments upon a lie, nor injustice, nor treachery, nor sin. The clothes may be the same ones as yesterday. What matters in these reports is the state of the person who steps into them.",
            "bn": "আরও দুজনের কথায় ছবিটা পূর্ণ হয়। বাগাভী উবাই ইবন কাব (রাঃ) থেকে আনেন: বিশ্বাসঘাতকতা, জুলুম বা গুনাহের ওপর তা পরো না, তা পরো নেককার ও পবিত্র অবস্থায়। কুরতুবী আনেন সুফিয়ান ইবন উয়াইনার কথা: মিথ্যা, অবিচার, বিশ্বাসঘাতকতা কিংবা গুনাহের ওপর তোমার পোশাক পরো না। কাপড় হয়তো গতকালেরটাই। এসব বর্ণনায় আসল কথা হলো, যে মানুষটা তা পরছে তার অবস্থা কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds, Heart and Character",
          "bn": "আমল, অন্তর ও চরিত্র"
        },
        "p": [
          {
            "en": "Another group says directly what the garments stand for. Mujahid says: your deeds, set them right, and Abu Razin says the same. Sa'id ibn Jubayr says: your heart and your intention, purify. Al-Hasan and Muhammad ibn Ka'b al-Qurazi say: your character, make it good. Al-Qurtubi gives the reasoning for the last: a person's character wraps around all his states as his clothes wrap around him. For the heart he cites a line of Imru' al-Qays in which, he says, garments mean the heart.",
            "bn": "আরেক দল সরাসরি বলে দেন, পোশাক মানে কী। মুজাহিদ বলেন: তোমার আমল, তা শুধরে নাও। আবু রাযীনও তা-ই বলেন। সাঈদ ইবন জুবাইর বলেন: তোমার অন্তর ও নিয়ত পবিত্র করো। হাসান বসরী ও মুহাম্মাদ ইবন কাব কুরাযী বলেন: তোমার চরিত্র সুন্দর করো। শেষ কথাটির যুক্তি দেন কুরতুবী: কাপড় যেমন মানুষকে ঘিরে থাকে, চরিত্রও তেমনি তার সব অবস্থাকে ঘিরে রাখে। অন্তর অর্থের পক্ষে তিনি ইমরুল কায়েসের কবিতার একটি লাইন আনেন, যেখানে তাঁর মতে পোশাক মানে অন্তর।"
          },
          {
            "en": "Mujahid is reported with three answers, and Ibn Kathir keeps them all. One is deeds. Another is blunt: yourself, not his clothes. The third seems to come from elsewhere: you are no soothsayer and no sorcerer, so turn away from what they say. At-Tabari sets that one down as a view of its own and does not explain how it joins the word garments. Read that way, the words steady the Prophet ﷺ against a charge that was never true of him.",
            "bn": "মুজাহিদ থেকে তিনটি জবাব এসেছে, ইবন কাসীর তিনটিই রেখে দিয়েছেন। একটি হলো আমল। আরেকটি একেবারে সোজা: তোমার নিজেকে, তাঁর কাপড়কে নয়। তৃতীয়টি যেন অন্য দিক থেকে আসে: তুমি গণক নও, জাদুকরও নও, তাই তারা যা বলে তা থেকে মুখ ফিরিয়ে নাও। তাবারী এটিকে আলাদা মত হিসেবে রেখেছেন, পোশাক শব্দের সঙ্গে এর যোগ কোথায় তা বলেননি। এভাবে পড়লে কথাটা এমন এক অপবাদের মুখে নবী ﷺ-কে স্থির রাখে, যা তাঁর বেলায় কখনো সত্য ছিল না।"
          },
          {
            "en": "As-Sa'di puts the widest of these senses first. The garments may be all one's deeds, he says, and purifying them means making them sincere, doing them in the fullest way, and clearing them of whatever cancels, spoils or lessens them. Among the things a servant is told to keep out of his worship he names showing off, self-admiration, pride and heedlessness. No one else can see such stains, and a deed can look spotless while carrying them.",
            "bn": "সা'দী এসবের মধ্যে সবচেয়ে প্রশস্ত অর্থটি আগে আনেন। তিনি বলেন, হতে পারে পোশাক মানে সব আমল। তখন তা পবিত্র করা মানে আমলকে খাঁটি করা, সবচেয়ে পূর্ণভাবে আদায় করা, আর যা কিছু আমলকে বাতিল করে, নষ্ট করে বা কমিয়ে দেয় তা থেকে মুক্ত রাখা। ইবাদতে যেসব থেকে বান্দাকে দূরে থাকতে বলা হয়েছে, তার মধ্যে তিনি নাম নেন লোক দেখানো, নিজেকে নিয়ে মুগ্ধতা, অহংকার আর গাফিলতির। এসব দাগ অন্য কেউ দেখতে পায় না। দাগ নিয়েও একটা আমল বাইরে থেকে ঝকঝকে দেখাতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Cloth Came From",
          "bn": "কাপড়টা কেনা কী দিয়ে"
        },
        "p": [
          {
            "en": "One report keeps the garments as garments but asks how they were paid for. Through al-'Awfi, Ibn 'Abbas (RA) is reported to say: do not let the clothes you wear be from earnings that are not good. Al-Qurtubi lists this among the literal readings: wear only what comes from lawful earnings, so that the garments are pure of the unlawful. Ma'arif al-Qur'an allows the same sense.",
            "bn": "একটি বর্ণনায় পোশাক মানে পোশাকই, তবে নজর পড়েছে তা কী দিয়ে কেনা সেদিকে। আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে এসেছে: তোমার পরনের কাপড় যেন এমন উপার্জনের না হয় যা ভালো নয়। কুরতুবী এটিকে আক্ষরিক ব্যাখ্যাগুলোর মধ্যে রেখেছেন: শুধু হালাল উপার্জনের কাপড় পরো, যাতে তা হারাম থেকে পবিত্র থাকে। মাআরিফুল কুরআনেও এ অর্থের জায়গা আছে।"
          },
          {
            "en": "Here cloth and conduct meet. A shirt can be washed white and still have been bought with a wage someone else was never paid, and water does not reach that. Tawus is reported with one more literal reading, to shorten the garments, because that keeps them clean. The water, the money and the hem are different concerns, but each begins with something a person puts on in the morning.",
            "bn": "কাপড় আর আচরণ এখানে এসে মিলে যায়। জামা ধুয়ে ধবধবে করা যায়, অথচ তা হয়তো কেনা হয়েছে কারও না-দেওয়া মজুরির টাকায়। পানি সে দাগে পৌঁছায় না। তাউস থেকে আরও একটি আক্ষরিক ব্যাখ্যা আছে: পোশাক খাটো রাখা, কারণ তাতে তা পরিষ্কার থাকে। পানি, টাকা আর কাপড়ের ঝুল, ভাবনাগুলো আলাদা। তবে প্রতিটির শুরু এমন কিছু দিয়ে, যা মানুষ সকালে উঠে গায়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shirt Seen in a Dream",
          "bn": "স্বপ্নে দেখা জামা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's seventh opinion is religion: your religion, purify. To show that clothing can stand for religion he turns to a dream of the Prophet ﷺ, which he places in the two Sahihs. Muslim has it (2390), and al-Bukhari's wording follows, both from Abu Sa'id al-Khudri (RA). The narration does not mention this verse. It shows what a garment meant when the Prophet ﷺ himself explained one.",
            "bn": "কুরতুবীর গোনা সপ্তম মত হলো দীন: তোমার দীনকে পবিত্র করো। পোশাক দিয়ে যে দীন বোঝানো যায়, তা দেখাতে তিনি নবী ﷺ-এর একটি স্বপ্নের কথা আনেন, আর বলেন এটি দুই সহীহ গ্রন্থেই আছে। মুসলিমে তা আছে (২৩৯০), আর নিচে দেওয়া হলো বুখারীর শব্দ। দুটিই আবু সাঈদ খুদরী (রাঃ) থেকে। বর্ণনায় এ আয়াতের উল্লেখ নেই। নবী ﷺ নিজে যখন একটি পোশাকের ব্যাখ্যা দিয়েছেন, তখন তার অর্থ কী হয়েছে, এতে সেটুকুই দেখা যায়।"
          },
          {
            "en": "Al-Bukhari records in his Sahih (23): 'Narrated Abu Said Al-Khudri: Allah's Messenger (ﷺ) said, \"While I was sleeping I saw (in a dream) some people wearing shirts of which some were reaching up to the breasts only while others were even shorter than that. Umar bin Al-Khattab was shown wearing a shirt that he was dragging.\" The people asked, \"How did you interpret it? (What is its interpretation) O Allah's Messenger (ﷺ)?\" He (the Prophet (ﷺ) ) replied, \"It is the Religion.\"'",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (২৩) বর্ণনা করেন: 'আবু সাঈদ খুদরী (রাঃ) বলেন, আল্লাহর রাসূল ﷺ বলেছেন, \"আমি ঘুমিয়ে ছিলাম, তখন (স্বপ্নে) কিছু মানুষকে দেখলাম, তাদের গায়ে জামা। কারও জামা শুধু বুক পর্যন্ত পৌঁছেছে, কারও তার চেয়েও খাটো। আর উমর ইবনুল খাত্তাবকে দেখানো হলো, তাঁর গায়ে এমন জামা যা তিনি টেনে চলছিলেন।\" লোকেরা জিজ্ঞেস করল, \"হে আল্লাহর রাসূল, আপনি এর কী ব্যাখ্যা করলেন?\" নবী ﷺ বললেন, \"দীন।\"'"
          },
          {
            "en": "This is an image of religion, and nothing is drawn from it here about the length of clothes; the narration on dragging a garment out of pride, in al-Bukhari (5784), is a separate one. Through al-Mawardi, naming no collection, al-Qurtubi also relays a report on the garments people are raised in, read there as deeds. Abu Dawud has one close to it (3114), with no grading given. These are only mentioned here.",
            "bn": "এ হলো দীনের একটি ছবি, কাপড় কত লম্বা হবে তা নিয়ে এখানে এ থেকে কিছু টানা হচ্ছে না। অহংকার করে কাপড় টেনে চলা নিয়ে বুখারীর হাদীসটি (৫৭৮৪) আলাদা। মাওয়ারদীর সূত্রে, কোনো গ্রন্থের নাম ছাড়া, কুরতুবী আরেকটি বর্ণনাও উল্লেখ করেন: মানুষকে যে কাপড়ে তোলা হবে তা নিয়ে, সেখানে কাপড়ের অর্থ ধরা হয়েছে আমল। আবু দাউদে এর কাছাকাছি একটি বর্ণনা আছে (৩১১৪), তিনি তার কোনো মান বলেননি। এগুলো এখানে শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Outside and Inside Together",
          "bn": "ভেতর-বাহির একসঙ্গে"
        },
        "p": [
          {
            "en": "Must one reading push out the rest? Several commentators say no. Ibn Kathir writes that the verse may include all of this, together with purity of the heart. Ibn al-'Arabi, quoted by al-Qurtubi, sees nothing to prevent taking it in its general sense, literal and figurative both. Ma'arif al-Qur'an says the interpretations are not in conflict and enrich the meaning. As-Sa'di and al-Muyassar describe where the two sides meet: outward purity is part of completing inward purity.",
            "bn": "একটি ব্যাখ্যা নিলে কি বাকিগুলো বাদ দিতেই হবে? কয়েকজন তাফসীরকার বলেন, না। ইবন কাসীর লেখেন, আয়াতটি অন্তরের পবিত্রতাসহ এর সবকিছুকেই শামিল করতে পারে। কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবী বলেন, আক্ষরিক ও রূপক দুটো মিলিয়ে ব্যাপক অর্থে আয়াতটি নিতে কোনো বাধা নেই। মাআরিফুল কুরআনের মতে ব্যাখ্যাগুলোর মধ্যে বিরোধ নেই, বরং এগুলো অর্থকে সমৃদ্ধ করে। দুই দিক কোথায় মেলে, তা বলেন সা'দী ও মুয়াসসার: বাইরের পবিত্রতা ভেতরের পবিত্রতাকে পূর্ণ করারই অংশ।"
          },
          {
            "en": "Ma'arif al-Qur'an closes with 2:222, that Allah loves those who keep repenting and those who keep themselves pure, and with a saying that purification is half of faith, which Muslim records (223); its wording is at 76:3. So a day can begin with this verse. There is the shirt, the money that bought it, yesterday's promise, and the temper others will meet. Cloth is washed with water. A broken word needs putting right, a sin needs repentance, and a deed done for show needs its intention mended.",
            "bn": "মাআরিফুল কুরআন শেষ করে ২:২২২ আয়াত দিয়ে: যারা বারবার তওবা করে আর যারা পবিত্র থাকে, আল্লাহ তাদের ভালোবাসেন। সঙ্গে আনে পবিত্রতা ঈমানের অর্ধেক হওয়ার কথাটি, যা মুসলিমে আছে (২২৩); তার পুরো শব্দ আছে ৭৬:৩ আয়াতের আলোচনায়। দিনটা তাই এ আয়াত দিয়ে শুরু হতে পারে। সামনে আছে জামাটা, যে টাকায় তা কেনা, গতকালের দেওয়া কথা, আর যে মেজাজের মুখোমুখি হবে অন্যরা। কাপড় ধোয়া যায় পানিতে। ভাঙা কথা জোড়া দিতে হয়, গুনাহের জন্য লাগে তওবা, আর লোক দেখানো আমলের জন্য নিয়ত ঠিক করা।"
          }
        ]
      }
    ]
  },
  "74:5": {
    "sections": [
      {
        "h": {
          "en": "Named First, Then Left",
          "bn": "আগে নাম, তারপর বর্জন"
        },
        "p": [
          {
            "en": "Wa-r-rujza fa-hjur: and the rujz, forsake it. The verse is two words in Arabic, as is each verse before it, and it shares the shape of 74:3 and 74:4: the thing is named first, then comes fa- and the command. The verb is from hajr, leaving. Al-Qurtubi glosses it with a plainer word, fa-truk, so leave it. Al-Baghawi, reporting the early interpreters, adds a second step: forsake it and do not go near it.",
            "bn": "ওয়ার রুজযা ফাহজুর: আর রুজয, তা বর্জন করো। আগের প্রতিটি আয়াতের মতো এটিও আরবিতে দুই শব্দের। গড়ন ৭৪:৩ ও ৭৪:৪-এর মতো: আগে জিনিসটির নাম, তারপর 'ফা' আর আদেশ। ক্রিয়াটি এসেছে হাজর থেকে, যার মানে ছেড়ে যাওয়া। কুরতুবী একে আরও সহজ শব্দে বোঝান: ফাতরুক, অর্থাৎ ছেড়ে দাও। বাগাভী প্রথম যুগের মুফাসসিরদের কথা তুলে আরেক ধাপ যোগ করেন: তা বর্জন করো এবং তার কাছেও যেয়ো না।"
          },
          {
            "en": "The Muyassar gives the command a length of time. Its gloss is dum 'ala hajr: keep up the forsaking of idols, false gods and every act of shirk, and do not come near them. As-Sa'di, on the idols reading, widens it in another direction: leave them and declare yourself free of them, and of every word and deed ascribed to them. In these commentaries, then, the verb names a distance held, a keeping clear and a disowning.",
            "bn": "মুয়াসসার আদেশটিকে সময়ের দৈর্ঘ্য দেয়। তার ব্যাখ্যা হলো: দুম আলা হাজর, অর্থাৎ মূর্তি, মিথ্যা দেবতা আর শিরকের সব কাজ বর্জন করে যেতেই থাকো, সেগুলোর কাছে যেয়ো না। সা'দী মূর্তি অর্থ ধরে আদেশটিকে আরেক দিকে প্রসারিত করেন। সেগুলো ছেড়ে দাও, সেগুলো থেকে নিজের সম্পর্কহীনতা ঘোষণা করো, আর সেগুলোর নামে চালানো প্রতিটি কথা ও কাজ থেকেও। তাহলে এসব তাফসীরে ক্রিয়াটি বোঝায় দূরত্ব বজায় রাখা, এড়িয়ে চলা আর সম্পর্ক অস্বীকার করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Passage Stopped",
          "bn": "যেখানে এসে থামল অংশটি"
        },
        "p": [
          {
            "en": "The story of how these opening verses came down is told at 74:1. One wording of it, not quoted there, ends exactly on this verse. Al-Bukhari records (Sahih al-Bukhari 4925): Narrated Jabir bin Abdullah: I heard the Prophet ﷺ describing the period of pause of the Divine Inspiration. He said in his talk, \"While I was walking, I heard voices from the sky. I looked up, and behold! I saw the same Angel who came to me in the cave of Hira' sitting on a chair between the sky and the earth.",
            "bn": "সূরার শুরুর এ আয়াতগুলো কীভাবে নাজিল হলো, সে ঘটনা ৭৪:১-এ বলা হয়েছে। তার একটি বর্ণনা সেখানে উদ্ধৃত হয়নি, আর সেটি ঠিক এই আয়াতে এসে শেষ হয়। বুখারী বর্ণনা করেন (সহীহ বুখারী ৪৯২৫): জাবির ইবন আবদুল্লাহ (রাঃ) বলেন, আমি নবী ﷺ-কে ওহি বন্ধ থাকার সময়টির বর্ণনা দিতে শুনেছি। কথার মধ্যে তিনি বললেন: \"আমি হাঁটছিলাম, এমন সময় আকাশ থেকে আওয়াজ শুনলাম। মাথা তুলে তাকালাম, আর দেখি! হেরা গুহায় যে ফেরেশতা আমার কাছে এসেছিলেন, তিনিই আকাশ ও পৃথিবীর মাঝে একটি কুরসিতে বসে আছেন।"
          },
          {
            "en": "I was too much afraid of him (so I returned to my house) and said, 'Fold me up in garments!' They wrapped me up. Then Allah revealed: 'O you wrapped...and desert the idols before the prayer became compulsory.' Rujz means idols.\" Al-Bukhari placed the report in his Sahih. In its Arabic, the quotation runs from 74:1 to 74:5, and two remarks follow it, set off from the verses: before the prayer was made obligatory, and it is the idols.",
            "bn": "তাঁকে দেখে আমি ভীষণ ভয় পেলাম (তাই ঘরে ফিরে গেলাম) এবং বললাম, 'আমাকে কাপড়ে জড়িয়ে দাও!' তারা আমাকে জড়িয়ে দিল। তখন আল্লাহ নাজিল করলেন: 'হে বস্ত্রাবৃত... আর মূর্তি বর্জন করো', নামাজ ফরজ হওয়ার আগে। রুজয মানে মূর্তি।\" বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন। এর আরবি পাঠে উদ্ধৃতি চলে ৭৪:১ থেকে ৭৪:৫ পর্যন্ত। তারপর আয়াতগুলো থেকে আলাদা করে দুটি মন্তব্য আসে: নামাজ ফরজ হওয়ার আগে, আর সেটি হলো মূর্তি।"
          },
          {
            "en": "So in this wording the command to forsake the rujz closes the passage that broke the silence, and it came before the prayer was made obligatory. The wording does not say whose the gloss is; in the wording quoted at 74:1 it is given as Abu Salama's, the narrator from Jabir. Apart from this report on the occasion of the opening verses, none of the commentaries read for this verse attaches a hadith to its meaning.",
            "bn": "তাহলে এ বর্ণনায় রুজয বর্জনের আদেশ দিয়েই শেষ হয় নীরবতা ভাঙা অংশটি, আর তা এসেছিল নামাজ ফরজ হওয়ার আগে। ব্যাখ্যামূলক কথাটি কার, এ বর্ণনা তা বলে না। ৭৪:১-এ উদ্ধৃত বর্ণনায় একে আবু সালামার কথা বলা হয়েছে, যিনি জাবির (রাঃ) থেকে বর্ণনাকারী। শুরুর আয়াতগুলোর প্রেক্ষাপটের এ বর্ণনা ছাড়া, এ আয়াতের জন্য পড়া কোনো তাফসীর এর অর্থের সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Damma or a Kasra",
          "bn": "পেশ, নাকি যের"
        },
        "p": [
          {
            "en": "The first letter of the word is read two ways. At-Tabari reports that some readers of Madina and most readers of Kufa read ar-rijz, with a kasra under the ra', while some readers of Makka and Madina read ar-rujz, with a damma. Al-Baghawi names those who read the damma: Abu Ja'far, Hafs from Asim, and Ya'qub; the others, he says, read the kasra. Al-Qurtubi calls the kasra the reading of the generality, and names al-Hasan, Ikrima, Mujahid, Ibn Muhaysin and Hafs from Asim as reading the damma.",
            "bn": "শব্দটির প্রথম অক্ষর দুইভাবে পড়া হয়। তাবারী জানান, মদীনার কিছু কারী আর কুফার অধিকাংশ কারী পড়েছেন আর-রিজয, রা অক্ষরের নিচে যের দিয়ে। আর মক্কা ও মদীনার কিছু কারী পড়েছেন আর-রুজয, পেশ দিয়ে। বাগাভী পেশের কারীদের নাম বলেন: আবু জাফর, আসিম থেকে হাফস, আর ইয়াকুব। বাকিরা, তাঁর ভাষায়, যের দিয়ে পড়েছেন। কুরতুবীর মতে যেরই সাধারণ কারীদের পাঠ। পেশ দিয়ে পড়েছেন বলে তিনি নাম নেন হাসান, ইকরিমা, মুজাহিদ, ইবন মুহাইসিন আর আসিম থেকে হাফসের।"
          },
          {
            "en": "The Arabic printed with this verse has the damma, ar-rujz, the reading both al-Baghawi and al-Qurtubi assign to Hafs from Asim. Their lists of the other names differ, but on Hafs they agree. Ma'arif al-Qur'an adds: the letters may be read as rujz or rijz, and in either case the word has the same significance. Not everyone the commentators cite agreed with that last point.",
            "bn": "এ আয়াতের সঙ্গে ছাপা আরবি পাঠে আছে পেশ, আর-রুজয। বাগাভী ও কুরতুবী দুজনেই এ পাঠকে আসিম থেকে হাফসের পাঠ বলেছেন। অন্য নামগুলোর তালিকায় তাঁদের মিল নেই, তবে হাফসের ব্যাপারে দুজনেই একমত। মাআরিফুল কুরআন যোগ করে: অক্ষরগুলো রুজয বা রিজয দুইভাবেই পড়া যায়, আর দুই ক্ষেত্রেই শব্দের অর্থ একই। তবে তাফসীরকারেরা যাঁদের কথা উদ্ধৃত করেন, তাঁদের সবাই এই শেষ কথাটির সঙ্গে একমত ছিলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sense or Two",
          "bn": "অর্থ এক, নাকি দুই"
        },
        "p": [
          {
            "en": "At-Tabari gives his own judgement plainly. Both are known readings, and whichever one a reader follows, he is right. The damma and the kasra, he says, are two dialects with one meaning; he found none of the early interpreters drawing a distinction between their senses, and the distinction, as far as it reached him, was made by al-Kisa'i. Al-Baghawi agrees: two dialects, and their meaning is one. Al-Qurtubi says the same and offers a parallel pair of vowelings for comparison, dhikr and dhukr.",
            "bn": "তাবারী নিজের রায় স্পষ্ট করে দেন। দুটিই পরিচিত পাঠ, যে যেটি পড়ুক, ঠিকই পড়ছে। তাঁর মতে পেশ আর যের দুটি আঞ্চলিক রূপ, অর্থ একটাই। প্রথম যুগের মুফাসসিরদের কাউকে তিনি এ দুইয়ের অর্থে পার্থক্য করতে পাননি। তাঁর কাছে যতদূর পৌঁছেছে, পার্থক্যটা করেছেন কিসাঈ। বাগাভীও একমত: দুটি আঞ্চলিক রূপ, অর্থ একই। কুরতুবীও তা-ই বলেন, আর তুলনার জন্য একই রকম আরেক জোড়া উচ্চারণের উদাহরণ দেন: যিকর ও যুকর।"
          },
          {
            "en": "At-Tabari also sets out how those who separated the readings understood them: whoever read the damma took the word to mean the idols, so forsake their worship and leave their service; whoever read the kasra took it to mean punishment, so forsake the deeds that earn you punishment. Al-Qurtubi and al-Baghawi relay from Abu al-Aliya and ar-Rabi' that rujz is the idol and rijz is filth and sin. Al-Qurtubi adds al-Kisa'i to that view, and gives a second statement from him: rujz the idol, rijz the punishment.",
            "bn": "যাঁরা দুই পাঠে পার্থক্য করেছেন, তাঁরা কীভাবে বুঝেছেন, তাবারী তা-ও তুলে ধরেন। পেশ দিয়ে যিনি পড়েছেন, তিনি শব্দটিকে মূর্তি অর্থে নিয়েছেন: মূর্তির উপাসনা বর্জন করো, তাদের সেবা ছেড়ে দাও। যের দিয়ে যিনি পড়েছেন, তিনি একে আজাব অর্থে নিয়েছেন: যেসব কাজ তোমার ওপর আজাব ডেকে আনে, তা বর্জন করো। কুরতুবী ও বাগাভী আবুল আলিয়া ও রাবী থেকে বর্ণনা করেন, রুজয হলো মূর্তি আর রিজয হলো অপবিত্রতা ও গুনাহ। কুরতুবী এ মতের সঙ্গে কিসাঈর নামও যোগ করেন, আর তাঁর আরেকটি কথাও আনেন: রুজয মূর্তি, রিজয আজাব।"
          },
          {
            "en": "Al-Qurtubi also records from as-Suddi a third voweling, ar-rajz with a fatha, glossed as al-wa'id, the threat. So the question is left as the sources leave it. At-Tabari, al-Baghawi, al-Qurtubi and Ma'arif al-Qur'an hold that the two readings share one meaning. Abu al-Aliya, ar-Rabi' and al-Kisa'i, as these commentators report them, gave each reading its own sense. The meanings themselves, idols, sin and punishment, were debated by the early interpreters without tying them to a reading, as the next three sections show.",
            "bn": "কুরতুবী সুদ্দী থেকে তৃতীয় একটি উচ্চারণও উল্লেখ করেন: যবর দিয়ে আর-রাজয, যার ব্যাখ্যা আল-ওয়াঈদ, অর্থাৎ হুমকি। তাহলে উৎসগুলো প্রশ্নটিকে যেভাবে রেখেছে, এখানেও সেভাবেই থাকুক। তাবারী, বাগাভী, কুরতুবী আর মাআরিফুল কুরআনের মতে দুই পাঠের অর্থ একই। আর এ তাফসীরকারদের বর্ণনা অনুযায়ী আবুল আলিয়া, রাবী ও কিসাঈ প্রতিটি পাঠকে আলাদা অর্থ দিয়েছেন। মূর্তি, গুনাহ আর আজাব, এই অর্থগুলো নিয়ে প্রথম যুগের মুফাসসিরদের আলোচনা অবশ্য পাঠের পার্থক্যের ওপর নির্ভর করেনি। পরের তিনটি অংশে তা দেখা যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Stones by the House",
          "bn": "কাবার পাশে দুটি পাথর"
        },
        "p": [
          {
            "en": "The most often cited meaning is the idols. Ibn Kathir opens with Ali bin Abi Talha from Ibn Abbas: ar-rujz is the idols, so forsake them. In at-Tabari's chain through Ali the words are fuller: as-sukht, the displeasure, and it is the idols. Ibn Kathir then lists Mujahid, Ikrima, Qatada, az-Zuhri and Ibn Zayd as saying it is the awthan, the idols. Al-Baghawi repeats the list and adds Abu Salama to it.",
            "bn": "সবচেয়ে বেশি যে অর্থ উদ্ধৃত হয়েছে, তা হলো মূর্তি। ইবন কাসীর শুরু করেন আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা দিয়ে: আর-রুজয মানে মূর্তি, তাই সেগুলো বর্জন করো। তাবারীর সনদে, আলীর মাধ্যমে, কথাটি আরও পূর্ণ: আস-সুখত, অর্থাৎ অসন্তুষ্টি, আর তা হলো মূর্তি। এরপর ইবন কাসীর মুজাহিদ, ইকরিমা, কাতাদা, যুহরী ও ইবন যায়দের নাম নেন। তাঁদের সবার মতে এ হলো আওসান, মানে মূর্তি। বাগাভী একই তালিকা দেন, আর তাতে আবু সালামার নাম যোগ করেন।"
          },
          {
            "en": "Qatada, in at-Tabari, gives the idols names. Ar-rujz, he says, means Isaf and Na'ila, two idols that stood by the House; whoever came upon them would wipe their faces. Allah commanded His Prophet ﷺ to avoid them and keep apart from them. Al-Qurtubi relays the same two names from Qatada. Ibn Zayd's wording is broader: ar-rujz was their gods which they used to worship. The command, in his words, was to forsake them, so that he would not come to them and not draw near them.",
            "bn": "তাবারীর বর্ণনায় কাতাদা মূর্তিগুলোর নাম বলে দেন। তাঁর মতে আর-রুজয হলো ইসাফ ও নাইলা, কাবাঘরের পাশে থাকা দুটি মূর্তি। যে-ই সেখানে আসত, সে তাদের মুখে হাত বুলিয়ে নিত। আল্লাহ তাঁর নবী ﷺ-কে আদেশ করলেন সেগুলো এড়িয়ে চলতে, সেগুলো থেকে আলাদা থাকতে। কুরতুবীও কাতাদা থেকে এই দুটি নামই বর্ণনা করেন। ইবন যায়দের কথা আরও ব্যাপক: আর-রুজয হলো তাদের সেই উপাস্যরা, যাদের তারা পূজা করত। তাঁর ভাষায় আদেশটি ছিল সেগুলো বর্জন করার, যাতে তিনি সেগুলোর কাছে না যান, ধারেকাছেও না ঘেঁষেন।"
          },
          {
            "en": "Two commentators tie this meaning to 22:30, so shun the rijs of idols. Al-Qurtubi gives that verse as the proof for the idols reading. Al-Baghawi records, as something said, that the za' in rujz has replaced a sin, since the Arabs interchange the two letters because their points of articulation are close; on that view rujz and rijs are one word, and 22:30 is the evidence. Al-Baghawi does not name who held it, so it stands here as he gives it, an unnamed view.",
            "bn": "দুজন তাফসীরকার এ অর্থকে ২২:৩০-এর সঙ্গে যুক্ত করেন: সুতরাং মূর্তির অপবিত্রতা (রিজস) থেকে দূরে থাকো। কুরতুবী মূর্তি অর্থের দলিল হিসেবে এ আয়াতটি আনেন। বাগাভী 'বলা হয়েছে' বলে একটি মত উল্লেখ করেন: রুজযের যা অক্ষরটি আসলে সীন অক্ষরের জায়গায় বসেছে। উচ্চারণের জায়গা কাছাকাছি বলে আরবরা এ দুটি অক্ষর একটির বদলে অন্যটি ব্যবহার করে। এ মতে রুজয আর রিজস একই শব্দ, আর ২২:৩০ তার দলিল। মতটি কার, বাগাভী তা বলেননি। তাই এখানেও সেটি তাঁর দেওয়া রূপেই থাকল, নামহীন একটি মত হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sin, Small and Great",
          "bn": "ছোট-বড় সব গুনাহ"
        },
        "p": [
          {
            "en": "A second group read ar-rujz as sin. At-Tabari carries from Ibrahim, whom al-Qurtubi names as an-Nakha'i: it is al-ithm, sin. From ad-Dahhak he carries: forsake disobedience, and Ibn Kathir pairs the two, Ibrahim and ad-Dahhak, under the gloss leave disobedience. Al-Baghawi reports ad-Dahhak differently, as saying it means shirk. Ibn Abbas, too, appears on this side in a second report: al-Qurtubi gives from him and forsake al-ma'tham, the wrongdoing, and al-Baghawi, with the words it is narrated, gives from him: leave the sins.",
            "bn": "আরেক দল আর-রুজয বুঝেছেন গুনাহ অর্থে। তাবারী ইবরাহীম থেকে বর্ণনা করেন, কুরতুবী যাঁকে নাখঈ বলে চিনিয়ে দেন: এ হলো আল-ইসম, গুনাহ। দাহহাক থেকে তাবারী আনেন: নাফরমানি বর্জন করো। ইবন কাসীর ইবরাহীম ও দাহহাক দুজনকে একসঙ্গে রাখেন এই ব্যাখ্যার অধীনে: নাফরমানি ছেড়ে দাও। বাগাভী অবশ্য দাহহাকের কথা ভিন্নভাবে আনেন: এর মানে শিরক। ইবন আব্বাস (রাঃ)-ও আরেক বর্ণনায় এ পক্ষে আছেন। কুরতুবী তাঁর থেকে আনেন: আর আল-মা'সাম, অর্থাৎ অন্যায়, বর্জন করো। বাগাভী 'বর্ণিত আছে' বলে তাঁর থেকে আনেন: গুনাহগুলো ছেড়ে দাও।"
          },
          {
            "en": "As-Sa'di keeps both meanings open with the phrase it is possible. It may mean the idols worshipped alongside Allah, so that the command is to leave them and be free of them. Or it may mean every evil deed and word, so that it is a command to leave sins, small and great, outward and inward, and that takes in shirk and whatever is below it. Ma'arif al-Qur'an likewise pairs them: the verse enjoins giving up idols or sins.",
            "bn": "সা'দী 'হতে পারে' কথাটি দিয়ে শব্দটির দুটি অর্থই খোলা রাখেন। এর মানে হতে পারে আল্লাহর সঙ্গে যাদের পূজা হতো সেই মূর্তি, তখন আদেশ হলো সেগুলো ছেড়ে দেওয়া আর সেগুলো থেকে সম্পর্কহীন থাকা। অথবা এর মানে হতে পারে সব মন্দ কাজ ও মন্দ কথা। তখন আদেশ হলো ছোট-বড়, প্রকাশ্য-গোপন সব গুনাহ ছেড়ে দেওয়া, যার মধ্যে শিরকও আছে, তার চেয়ে ছোট গুনাহও আছে। মাআরিফুল কুরআনও দুটি অর্থ পাশাপাশি রাখে: আয়াতটি মূর্তি অথবা গুনাহ ছেড়ে দেওয়ার আদেশ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Named After Where It Leads",
          "bn": "যেখানে নিয়ে যায়, সে নামেই"
        },
        "p": [
          {
            "en": "A third meaning reads ar-rujz as punishment. Al-Qurtubi gives it as something said, with a word understood before it: the deeds of punishment forsake, that is, whatever leads to punishment. The root sense of rujz, he says, is punishment, and he cites two verses. In 7:134 Pharaoh's people say: if you remove the rijz from us, we will surely believe you. In 7:162 Allah says: so We sent upon them a rijz from the sky. Then he joins the meanings: the idols were called rujz because they lead to punishment.",
            "bn": "তৃতীয় এক অর্থে আর-রুজয হলো আজাব। কুরতুবী এটিকে 'বলা হয়েছে' বলে আনেন, আর ধরে নেন যে আগে একটি শব্দ উহ্য আছে: আজাবের কাজগুলো বর্জন করো, অর্থাৎ যা কিছু আজাবের দিকে নিয়ে যায়। তাঁর মতে রুজয শব্দের মূল অর্থ আজাব, আর এর পক্ষে তিনি দুটি আয়াত আনেন। ৭:১৩৪-এ ফেরাউনের লোকেরা বলে: তুমি যদি আমাদের ওপর থেকে রিজয সরিয়ে দাও, আমরা অবশ্যই তোমার কথা মানব। ৭:১৬২-এ আল্লাহ বলেন: তাই আমি তাদের ওপর আকাশ থেকে রিজয পাঠালাম। তারপর তিনি অর্থগুলো মিলিয়ে দেন: মূর্তিকে রুজয বলা হয়েছে, কারণ তা আজাবের দিকে নিয়ে যায়।"
          },
          {
            "en": "Al-Baghawi names al-Kalbi for this meaning, and spells out how it runs: forsake the deeds that make punishment due to you. At-Tabari, as seen above, gives it as the sense taken by those who separated the kasra reading. On this reading the verse does not name a thing to avoid so much as a direction to avoid: whatever road ends in punishment. The idols and the sins of the other two readings are the clearest such roads, and that is how al-Qurtubi's last line holds the meanings together.",
            "bn": "বাগাভী এ অর্থের জন্য কালবীর নাম নেন, আর অর্থটি কীভাবে দাঁড়ায় তা খুলে বলেন: যেসব কাজ তোমার ওপর আজাব অবধারিত করে, সেগুলো বর্জন করো। আগেই দেখা গেছে, যাঁরা যেরের পাঠকে আলাদা অর্থ দিয়েছেন, তাবারীর বর্ণনায় এটি তাঁদের বোঝা অর্থ। এ ব্যাখ্যায় আয়াতটি কোনো নির্দিষ্ট জিনিসের নাম নেয় না, বরং এড়িয়ে চলার একটা দিক দেখায়: যে পথের শেষে আজাব, সেই পথ। অন্য দুই ব্যাখ্যার মূর্তি আর গুনাহ এমন পথেরই সবচেয়ে স্পষ্ট নমুনা। কুরতুবীর শেষ বাক্যটি এভাবেই অর্থগুলোকে এক সুতোয় বাঁধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said to Him, Meant for Many",
          "bn": "তাঁকে বলা, সবার জন্য"
        },
        "p": [
          {
            "en": "The command is addressed to the Prophet ﷺ, and the commentators are careful about what follows from that. Ibn Kathir says that on every reading of the word it does not follow that he was involved in any of it. He compares two other commands: 33:1, O Prophet, fear Allah and do not obey the disbelievers and the hypocrites; and 7:142, where Musa (AS) tells his brother Harun (AS) to take his place among his people, set things right, and not follow the way of the corrupters.",
            "bn": "আদেশটি নবী ﷺ-কে করা হয়েছে, আর এ থেকে কী বোঝা যায়, সে ব্যাপারে তাফসীরকারেরা সতর্ক। ইবন কাসীর বলেন, শব্দটির যে অর্থই নেওয়া হোক, এ থেকে প্রমাণ হয় না যে তিনি এর কোনোটিতে জড়িত ছিলেন। তুলনার জন্য তিনি আরও দুটি আদেশ আনেন। ৩৩:১-এ বলা হয়েছে: হে নবী, আল্লাহকে ভয় করো, আর কাফির ও মুনাফিকদের কথা মেনো না। আর ৭:১৪২-এ মূসা (আঃ) তাঁর ভাই হারূন (আঃ)-কে বলেন, আমার সম্প্রদায়ের মধ্যে আমার স্থলাভিষিক্ত হও, সংশোধন করো, আর বিপর্যয় সৃষ্টিকারীদের পথ অনুসরণ কোরো না।"
          },
          {
            "en": "Ma'arif al-Qur'an puts it in its own words: the Holy Prophet never indulged in idolatry at any time in his life, and he is commanded, for emphasis, to abstain from it in future as he kept away from it in the past. In actual fact, it adds, the command is directed to the idolaters, so that they may realise how much abstaining from idol-worship matters, since the Prophet ﷺ, sinless as he was, is told to shun all filth, idols and sins alike. So the verse is both a call to hold fast and a message for all who hear it.",
            "bn": "মাআরিফুল কুরআন নিজের ভাষায় একই কথা বলে: জীবনের কোনো সময়েই নবী ﷺ মূর্তিপূজায় লিপ্ত হননি। অতীতে যেমন দূরে ছিলেন, ভবিষ্যতেও যেন দূরে থাকেন, জোর দেওয়ার জন্যই তাঁকে এ আদেশ দেওয়া হয়েছে। সে আরও বলে, প্রকৃতপক্ষে আদেশটি মুশরিকদের উদ্দেশে, যাতে তারা বোঝে মূর্তিপূজা থেকে দূরে থাকা কতটা জরুরি। কারণ নিষ্পাপ হওয়া সত্ত্বেও নবী ﷺ-কে সব অপবিত্রতা, মূর্তি ও গুনাহ দুটোই, বর্জন করতে বলা হচ্ছে। তাহলে আয়াতটি একদিকে অটল থাকার ডাক, অন্যদিকে যে শোনে তার সবার জন্য বার্তা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Leaving That Lasts",
          "bn": "যে বর্জন টিকে থাকে"
        },
        "p": [
          {
            "en": "Qatada names two idols that stood by the House in Makka, and the verse tells the Prophet ﷺ to keep clear of them. That is what the verse describes: a command about what to forsake. It licenses nothing against any living person or community, and gives no one a warrant to harm or despise anyone. Its verb is about what a person leaves, not about whom he attacks. Even as-Sa'di's widest reading turns the command inward, onto the reader's own sins, small and great, outward and inward.",
            "bn": "কাতাদা মক্কায় কাবার পাশে থাকা দুটি মূর্তির নাম বলেন, আর আয়াতটি নবী ﷺ-কে সেগুলো থেকে দূরে থাকতে বলে। আয়াতটি এটুকুই বর্ণনা করে: কী বর্জন করতে হবে, তার আদেশ। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কাউকে কষ্ট দেওয়া বা তুচ্ছ করার অধিকারও কাউকে দেয় না। এর ক্রিয়া হলো মানুষ নিজে কী ছাড়বে, তা নিয়ে, কাকে আক্রমণ করবে তা নিয়ে নয়। সা'দীর সবচেয়ে ব্যাপক ব্যাখ্যাও আদেশটিকে ভেতরের দিকে ফিরিয়ে দেয়, নিজের ছোট-বড়, প্রকাশ্য-গোপন গুনাহর দিকে।"
          },
          {
            "en": "With its commentaries, the verse leaves a reader three questions. What in my life plays the part of an idol, something I return to and expect from? Which sins have I stopped calling sins? Which roads am I on that end in punishment? And the Muyassar's gloss adds a fourth: having left, am I still leaving? In the report from Jabir this command came at the very start, before the prayer was made obligatory. Forsaking, on that account, was among the first things asked.",
            "bn": "তাফসীরের সঙ্গে মিলিয়ে পড়লে আয়াতটি পাঠকের সামনে তিনটি প্রশ্ন রাখে। আমার জীবনে কোন জিনিস মূর্তির জায়গা নিয়েছে, যার কাছে বারবার ফিরে যাই আর আশা করি? কোন গুনাহকে আমি আর গুনাহ বলি না? কোন পথে চলছি, যার শেষে আজাব? মুয়াসসারের ব্যাখ্যা চতুর্থ একটি প্রশ্ন যোগ করে: একবার ছেড়ে এসে আমি কি এখনো ছেড়েই আছি? জাবির (রাঃ)-এর বর্ণনায় এ আদেশ এসেছিল একেবারে শুরুতে, নামাজ ফরজ হওয়ারও আগে। সে হিসাবে বর্জন ছিল প্রথম দিকের চাওয়াগুলোর একটি।"
          }
        ]
      }
    ]
  },
  "74:6": {
    "sections": [
      {
        "h": {
          "en": "One Prohibition Among Commands",
          "bn": "আদেশের সারিতে এক নিষেধ"
        },
        "p": [
          {
            "en": "Wa-la tamnun tastakthir: three words in Arabic, and the only prohibition in the run of short orders near the opening of this surah. Before it the Prophet ﷺ is told to arise and warn, to magnify his Lord, to purify his clothing and to forsake the rujz (74:2 to 74:5). After it he is told to be patient for his Lord (74:7). Among those commands stands one thing he is not to do. What that thing is, the commentators explain in several ways.",
            "bn": "ওয়া লা তামনুন তাসতাকসির। আরবিতে তিনটি শব্দ। সূরার শুরুর দিকে পরপর যে ছোট ছোট আদেশ, তার মধ্যে নিষেধ এই একটিই। এর আগে নবী ﷺ-কে বলা হয়েছে উঠে সতর্ক করতে, রবের বড়ত্ব ঘোষণা করতে, পোশাক পবিত্র রাখতে আর রুজয ছেড়ে দিতে (৭৪:২ থেকে ৭৪:৫)। এর পরে বলা হয়েছে রবের জন্য সবর করতে (৭৪:৭)। এতগুলো করণীয়ের মাঝখানে একটি কাজ বারণ। সেই কাজটা কী, মুফাসসিরগণ তার জবাব দেন কয়েকভাবে।"
          },
          {
            "en": "The variety begins in the words. Al-Qurtubi notes that manantu can simply mean I gave, and that a gift itself may be called a minna. He also allows that mann here may mean counting out favours to the person who received them. Mujahid is reported to have heard weakness in it. The second verb then means either seeking more or counting something as much, depending on the reading. Al-Qurtubi lists 11 interpretations; Ibn Kathir, writing more briefly, brings four and says which seems clearest to him.",
            "bn": "এত ব্যাখ্যার শুরু শব্দ দুটিতেই। কুরতুবী বলেন, মানানতু মানে হতে পারে সোজাসুজি 'আমি দিলাম', আর দানকেও বলা হয় মিন্না। আবার তাঁর মতে এখানে মান্ন মানে উপকার পাওয়া মানুষকে উপকারের ফিরিস্তি শোনানোও হতে পারে। মুজাহিদ শব্দটিতে দুর্বলতার অর্থ শুনেছেন বলে বর্ণনা আছে। ব্যাখ্যা যেমন, দ্বিতীয় ক্রিয়াটির অর্থও তেমন: বেশি পেতে চাওয়া, অথবা কোনো কিছুকে অনেক মনে করা। কুরতুবী মোট ১১টি ব্যাখ্যা গুনে দেন। ইবন কাসীর সংক্ষেপে চারটি আনেন, তারপর বলেন কোনটি তাঁর কাছে বেশি স্পষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Bait in an Open Hand",
          "bn": "খোলা হাতে লুকানো টোপ"
        },
        "p": [
          {
            "en": "The reading with the most names behind it concerns gifts. At-Tabari reports from Ibn 'Abbas (RA): do not give a gift by which you seek something better than it. He brings the same sense from 'Ikrima, Ibrahim, ad-Dahhak, Qatada and Tawus, and Ibn Kathir adds 'Ata' and as-Suddi. Al-Baghawi calls it the view of most commentators, and al-Muyassar gives it as the meaning without mentioning another. What is forbidden on this reading is not generosity. It is a gift that leaves the hand already looking for a larger one.",
            "bn": "সবচেয়ে বেশি নাম যে ব্যাখ্যার পক্ষে, তা উপহার নিয়ে। তাবারী ইবন আব্বাস (রাঃ)-এর কথা আনেন: এমন দান কোরো না, যা দিয়ে তুমি তার চেয়ে ভালো কিছু খুঁজছ। একই অর্থ তিনি আনেন ইকরিমা, ইবরাহীম, দাহহাক, কাতাদা ও তাউসের কাছ থেকে। ইবন কাসীর যোগ করেন আতা ও সুদ্দীর নাম। বাগাভী একে বেশির ভাগ মুফাসসিরের মত বলেন। মুয়াসসার শুধু এ অর্থটিই দেয়, অন্য কোনোটির কথা তোলে না। এ ব্যাখ্যায় উদারতা নিষেধ নয়। নিষেধ সেই উপহার, যা হাত থেকে বেরোনোর সময়ই আরও বড় কিছুর খোঁজে থাকে।"
          },
          {
            "en": "Mujahid, in one of at-Tabari's reports, describes the act: you give wealth by way of musana'a, to win someone over, hoping for a better reward than it in this world. Al-Qurtubi has the same word from al-Qurazi. The gift has become a tool. In al-Baghawi, Qatada says: do not give anything out of greed for a worldly repayment. The explanation that follows turns the sentence the right way up: give for your Lord, and intend Allah by it.",
            "bn": "তাবারীর এক বর্ণনায় মুজাহিদ কাজটার ছবি আঁকেন: তুমি সম্পদ দিচ্ছ মুসানাআ হিসেবে, মানে কারও মন জোগাতে, আর আশা করছ দুনিয়াতেই তার চেয়ে ভালো প্রতিদান। কুরতুবী একই শব্দ আনেন কুরাযীর কাছ থেকে। উপহার তখন আর উপহার থাকে না, হয়ে যায় কাজ হাসিলের হাতিয়ার। বাগাভীর বর্ণনায় কাতাদা বলেন: দুনিয়ার প্রতিদানের লোভে কিছু দিয়ো না। এর পরের ব্যাখ্যাটুকু কথাটাকে সোজা পথে দাঁড় করায়: দাও তোমার রবের জন্য, আর তা দিয়ে আল্লাহকেই চাও।"
          },
          {
            "en": "Al-Qurtubi shows how the grammar carries this sense. In the recitation of the majority the second verb is tastakthiru, and it describes a state, as one says Zayd came running. So the meaning is: do not give a thing while reckoning on taking more than it in exchange. Heard this way, the two verbs belong to one moment. The hope for more is not a second act that follows the giving. It is the condition the giver is in while his hand is still open.",
            "bn": "বাক্যের গড়ন কীভাবে এ অর্থ বহন করে, কুরতুবী তা দেখান। অধিকাংশের কিরাআতে দ্বিতীয় ক্রিয়াটি তাসতাকসিরু, আর তা একটা অবস্থা বোঝায়। যেমন বলা হয়, যায়দ এল দৌড়াতে দৌড়াতে। অর্থ তাহলে এই: বদলে আরও বেশি নেবে, এই হিসাব মনে রেখে কিছু দিয়ো না। এভাবে শুনলে দুটি ক্রিয়া একই মুহূর্তের। আগে দান, পরে লোভ, এমন নয়। হাত যখন খোলা, দাতার মনের অবস্থাটা তখনই এই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Bill Presented to Allah",
          "bn": "আল্লাহর কাছে পাওনা নেই"
        },
        "p": [
          {
            "en": "Al-Hasan hears the verse turned upward. In at-Tabari's reports he says: do not hold your deeds up as a favour, counting them as much before your Lord. Ar-Rabi' ibn Anas says: do not let your deeds be much in your own eye, for beside what Allah has blessed you with and given you they are little. Al-Qurtubi adds Ibn Kaysan's reason: your deed is itself a favour from Allah to you, since He made for you a way to worship Him. Here the word more is about the size a deed takes on in the mind of its doer.",
            "bn": "হাসান বসরী আয়াতটিকে শোনেন উপরের দিকে মুখ করে। তাবারীর বর্ণনায় তিনি বলেন: নিজের আমলকে রবের সামনে অনেক ভেবে অনুগ্রহ হিসেবে তুলে ধোরো না। রাবী ইবন আনাস বলেন: তোমার আমল যেন তোমার নিজের চোখে বেশি না ঠেকে। আল্লাহ তোমাকে যে নেয়ামত দিয়েছেন, তার পাশে তা সামান্যই। কুরতুবী ইবন কায়সানের দেওয়া কারণটাও আনেন: তোমার আমলটাই তো তোমার উপর আল্লাহর অনুগ্রহ, কারণ তাঁর ইবাদতের পথ তিনিই তোমাকে করে দিয়েছেন। এখানে 'বেশি' কথাটা সম্পদ নিয়ে নয়। নিজের কাজ নিজের মনে কত বড় হয়ে ওঠে, কথাটা তা নিয়ে।"
          },
          {
            "en": "At-Tabari chooses this reading, and he argues from the setting. In the verses before it, he says, Allah commands His Prophet ﷺ to strive in calling people to Him and to be patient with the harm he meets, so it is more fitting for this verse to be of the same kind. Al-Qurtubi prefers the reading about gifts, yet calls this reading sound: if a child of Adam obeyed Allah all his life without slackening, he would not reach thanks for even part of His blessings. The reflection on 49:17 follows people who did count their Islam as a favour.",
            "bn": "তাবারী এ ব্যাখ্যাটিই বেছে নেন, আর যুক্তি দেন প্রসঙ্গ থেকে। তিনি বলেন, আগের আয়াতগুলোতে আল্লাহ তাঁর নবী ﷺ-কে আদেশ দিয়েছেন তাঁর দিকে ডাকার কাজে পরিশ্রম করতে আর সে পথে পাওয়া কষ্টে সবর করতে। তাই এ আয়াতও সেই ধরনের কথা হওয়াই বেশি মানানসই। কুরতুবীর পছন্দ উপহারের ব্যাখ্যা, তবু এটিকেও তিনি সঠিক বলেন। আদমসন্তান যদি সারা জীবন একটুও ঢিল না দিয়ে আল্লাহর আনুগত্য করে, তবু তাঁর নেয়ামতের সামান্য শোকরটুকুও আদায় হবে না। নিজেদের ইসলামকে যারা অনুগ্রহ ভেবেছিল, তাদের কথা আছে ৪৯:১৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rope Worn Thin",
          "bn": "ক্ষয়ে যাওয়া দড়ি"
        },
        "p": [
          {
            "en": "Another reading reaches us from Mujahid by way of Khusayf, and it turns the verse around. Do not grow weak in seeking more good, he says, and he explains that tamnun in the speech of the Arabs means you grow weak. At-Tabari connects this with their phrase habl manin, said of a rope when it is weak. The same word returns in the reflection on 95:6, where at-Tabari uses it to explain the reward called ghayru mamnun. The books set this beside Mujahid's words about gifts and do not say how he held the two together.",
            "bn": "মুজাহিদের আরেকটি ব্যাখ্যা আসে খুসাইফের সূত্রে, আর তাতে আয়াতের মুখ ঘুরে যায়। তিনি বলেন: আরও কল্যাণ চাইতে গিয়ে দুর্বল হোয়ো না। বুঝিয়ে দেন, আরবদের ভাষায় তামনুন মানে তুমি দুর্বল হয়ে পড়ো। তাবারী একে মেলান তাদের 'হাবলুন মানীন' কথাটির সঙ্গে, দড়ি দুর্বল হলে যা বলা হয়। একই শব্দ ফিরে আসে ৯৫:৬ আয়াতের আলোচনায়, তাবারী যেখানে তা দিয়ে গাইরু মামনূন পুরস্কারের অর্থ বোঝান। উপহার নিয়ে মুজাহিদের যে কথা, কিতাবগুলো এটিকে তার পাশেই রাখে। দুটিকে তিনি কীভাবে মেলাতেন, তা বলে না।"
          },
          {
            "en": "Set beside the others, this reading praises a wanting that they warn against. There the wish for more is the fault, whether it is more wealth or more credit. Here the wish for more is right, because what is sought is good itself, and the fault is a grip that slackens. One person can live by both. He can want nothing back for what he gave today and still want to give again tomorrow. That pairing is our own reflection; the commentaries list the readings separately and leave them so.",
            "bn": "অন্য ব্যাখ্যাগুলোর পাশে রাখলে একটা তফাত চোখে পড়ে। সেখানে বেশি চাওয়াটাই দোষ, সে বেশি সম্পদ হোক বা বেশি কৃতিত্ব। এখানে বেশি চাওয়াটাই ঠিক, কারণ যা চাওয়া হচ্ছে তা কল্যাণ। দোষ হলো মুঠি ঢিলে হয়ে যাওয়া। একজন মানুষ দুটিই মেনে চলতে পারেন। আজ যা দিলেন তার বদলে কিছু চান না, অথচ কাল আবার দিতে চান। এভাবে মেলানোটা আমাদের নিজেদের ভাবনা। তাফসীরগুলো ব্যাখ্যাগুলোকে আলাদা আলাদাই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Charged for the Message",
          "bn": "বার্তার কোনো দাম ধরা নেই"
        },
        "p": [
          {
            "en": "Ibn Zayd ties the verse to the office of the person it addresses. In at-Tabari's report he says: do not hold over people the prophethood and the Qur'an We sent you with, seeking much from them by it and taking for it a return from this world. On this reading the gift in question is the message itself, and it was to reach people with no price on it. Earlier messengers said so aloud: in 26:109 Nuh (AS) tells his people that he asks them for no payment, and the reflection there takes up his words.",
            "bn": "ইবন যায়দ আয়াতটিকে জুড়ে দেন যাঁকে বলা হচ্ছে তাঁর দায়িত্বের সঙ্গে। তাবারীর বর্ণনায় তাঁর কথা: যে নবুওয়াত আর যে কুরআন দিয়ে আমি তোমাকে পাঠিয়েছি, তা মানুষের উপর অনুগ্রহ হিসেবে চাপিয়ো না। তা দিয়ে তাদের কাছ থেকে বেশি কিছু চেয়ো না, বদলে দুনিয়ার কোনো বিনিময় নিয়ো না। এ ব্যাখ্যায় দানটা হলো খোদ বার্তা, আর তা মানুষের কাছে পৌঁছাবে কোনো দাম ছাড়াই। আগের রাসূলগণও এ কথা মুখে বলেছেন। ২৬:১০৯ আয়াতে নূহ (আঃ) তাঁর জাতিকে জানান, তিনি তাদের কাছে কোনো পারিশ্রমিক চান না। সেখানকার আলোচনায় কথাটা আছে।"
          },
          {
            "en": "As-Sa'di widens the circle to every kindness. Do not remind people of the favours you have done them, in religion or in worldly things, he says, making much of yourself by it. Do good to people as far as you can, forget your good deed, seek its reward only from Allah Most High, and treat those you helped and those you did not as equals. Al-Qurtubi also allows this sense of mann here and supports it with the words on charity undone by reminders and hurt; the reflection on 2:264 takes up that harm in full.",
            "bn": "সা'দী কথাটাকে ছড়িয়ে দেন সব রকম উপকারের উপর। তিনি বলেন, দ্বীনের হোক বা দুনিয়ার, মানুষের যে উপকার করেছ তার খোঁটা দিয়ে নিজেকে বড় কোরো না। যতটা পারো মানুষের ভালো করো, তারপর নিজের করা ভালোটুকু ভুলে যাও। তার প্রতিদান চাও কেবল আল্লাহ তাআলার কাছে। আর যাদের উপকার করেছ আর যাদের করোনি, সবাইকে এক চোখে দেখো। কুরতুবীও এখানে মান্ন শব্দের এ অর্থ মেনে নেন। সমর্থনে আনেন সেই আয়াত, যেখানে খোঁটা আর কষ্ট দিয়ে দান নষ্ট করতে মানা করা হয়েছে। সে ক্ষতির পুরো আলোচনা আছে ২:২৬৪ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "His Alone, or Ours Too?",
          "bn": "শুধু তাঁর, নাকি আমাদেরও?"
        },
        "p": [
          {
            "en": "Was the rule about gifts for the Prophet ﷺ only? Ad-Dahhak says so in at-Tabari: it is for the Prophet ﷺ in particular, while people in general are given room. Al-Baghawi reports the restriction from both ad-Dahhak and Mujahid. Al-Qurtubi records the reason ad-Dahhak gave: Allah forbade it to His Messenger ﷺ because he was commanded to the noblest manners and the highest character, and He allowed it to his community. As-Sa'di draws the same consequence: if the verse is about giving in order to be repaid with more, it would be particular to him.",
            "bn": "উপহারের এ নিয়ম কি শুধু নবী ﷺ-এর জন্য? তাবারীর বর্ণনায় দাহহাক তা-ই বলেন: এটি বিশেষভাবে নবী ﷺ-এর জন্য, আর সাধারণ মানুষের জন্য এতে ছাড় আছে। বাগাভী এ কথা আনেন দাহহাক ও মুজাহিদ দুজনের কাছ থেকেই। দাহহাকের দেওয়া কারণটি আছে কুরতুবীতে: রাসূল ﷺ-কে সবচেয়ে মহৎ আদব আর সবচেয়ে উঁচু চরিত্রের আদেশ দেওয়া হয়েছিল, তাই আল্লাহ তাঁর জন্য এটি হারাম করেছেন, আর তাঁর উম্মতের জন্য বৈধ রেখেছেন। সা'দীও একই সিদ্ধান্ত টানেন: আয়াতটি যদি বেশি ফেরত পাওয়ার আশায় দেওয়া নিয়ে হয়, তবে তা বিশেষভাবে তাঁরই জন্য।"
          },
          {
            "en": "Allowed does not mean admired. Ma'arif al-Qur'an says that another verse seems to permit such giving to common people, yet it calls the practice reprehensible, and for the Prophet ﷺ unlawful. A passage al-Qurtubi opens with Ibn al-'Arabi's name reasons that if he did not give in order to gain more, the wealthy have all the more cause to avoid it, since it is one of the doors to humiliation. The same discussion still counts it lawful for other people. The early opinions on that kind of gift are set out in the reflection on 30:39.",
            "bn": "তবে বৈধ মানেই প্রশংসার কাজ নয়। মাআরিফুল কুরআন বলে, অন্য একটি আয়াত থেকে মনে হয় সাধারণ মানুষের জন্য এমন দেওয়ার অনুমতি আছে। তবু কাজটাকে সে নিন্দনীয় বলে, আর নবী ﷺ-এর জন্য হারাম। কুরতুবী ইবনুল আরাবীর নাম দিয়ে যে আলোচনা শুরু করেন, সেখানে যুক্তিটা এমন: তিনি যখন বেশি পাওয়ার জন্য দিতেন না, তখন ধনীদের তো এ থেকে আরও বেশি দূরে থাকা উচিত, কারণ এ অপমানের দরজাগুলোর একটি। তবে সেই আলোচনাতেই অন্য মানুষের জন্য একে জায়েয ধরা হয়েছে। এমন উপহার নিয়ে প্রথম যুগের আলেমদের মতগুলো আছে ৩০:৩৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Even for a Sheep's Trotter",
          "bn": "পায়ার দাওয়াতও কবুল"
        },
        "p": [
          {
            "en": "Al-Qurtubi pauses to describe how the Prophet ﷺ lived with wealth. He did not gather up this world, he says, and what was left from his family's upkeep was spent on the needs of the Muslims. Charity was forbidden to him and gifts were permitted, so he would accept a gift and give something for it; a report of that habit is quoted at 12:62. The discussion also recalls 20:131, where he is told not to stretch his eyes toward what others have been given to enjoy.",
            "bn": "সম্পদের সঙ্গে নবী ﷺ-এর সম্পর্ক কেমন ছিল, কুরতুবী একটু থেমে তার ছবি আঁকেন। তিনি দুনিয়া জমাতেন না। পরিবারের খরচের পর যা বাঁচত, তা যেত মুসলমানদের প্রয়োজনে। সাদাকা তাঁর জন্য হারাম ছিল, হাদিয়া ছিল হালাল। তাই তিনি হাদিয়া নিতেন, বদলে কিছু দিতেনও। এ অভ্যাসের একটি বর্ণনা ১২:৬২ আয়াতের আলোচনায় উদ্ধৃত আছে। এ প্রসঙ্গে ২০:১৩১ আয়াতের কথাও আসে, যেখানে তাঁকে বলা হয়েছে অন্যদের ভোগের সামগ্রীর দিকে চোখ না বাড়াতে।"
          },
          {
            "en": "Among these lines al-Qurtubi cites a saying without naming a collection. Al-Bukhari records it in his Sahih (2568) from Abu Hurayra (RA): The Prophet (ﷺ) said, \"I shall accept the invitation even if I were invited to a meal of a sheep's trotter, and I shall accept the gift even if it were an arm or a trotter of a sheep.\" It is a general saying about invitations and gifts, not an explanation of this verse, and the commentaries read here bring no saying of his that explains it. What it shows is someone who did not weigh a gift by its size.",
            "bn": "এ কথাগুলোর মাঝেই কুরতুবী একটি হাদীস আনেন, কোন সংকলনের তা বলেন না। বুখারী তাঁর সহীহ গ্রন্থে (২৫৬৮) আবু হুরায়রা (রাঃ) থেকে তা বর্ণনা করেছেন। নবী ﷺ বলেছেন: “আমাকে যদি সামনের রান বা পায়ার দাওয়াতও দেওয়া হয়, আমি তাতে সাড়া দেব। আর আমাকে যদি সামনের রান বা পায়া হাদিয়া দেওয়া হয়, আমি তা কবুল করব।” (আমাদের অনুবাদ) এটি দাওয়াত আর হাদিয়া নিয়ে সাধারণ এক হাদীস, এ আয়াতের ব্যাখ্যা নয়। এখানে পড়া তাফসীরগুলোতে এ আয়াতের ব্যাখ্যায় তাঁর কোনো হাদীস আসেনি। হাদীসটিতে আমরা এমন একজনকে দেখি, যিনি উপহারের ওজন তার আকার দিয়ে মাপতেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Each Commentary Settles",
          "bn": "কোন তাফসীর কোথায় থামে"
        },
        "p": [
          {
            "en": "The commentaries do not all settle in one place. Ibn Kathir calls the reading about gifts the more apparent, and adds that Allah knows best. Al-Qurtubi says the same, while allowing that all the readings may be intended. At-Tabari prefers the one about deeds held up before Allah. As-Sa'di puts first the one about reminding people of favours, and brings the one about gifts after it with the words it has been said. We leave that difference where it stands and do not choose between them.",
            "bn": "তাফসীরগুলো সব এক জায়গায় গিয়ে থামে না। ইবন কাসীর উপহারের ব্যাখ্যাটিকে বেশি স্পষ্ট বলেন, সঙ্গে জুড়ে দেন: আল্লাহই ভালো জানেন। কুরতুবীও তা-ই বলেন, যদিও সবগুলো অর্থই উদ্দেশ্য হতে পারে, সে সুযোগ রাখেন। তাবারীর পছন্দ আল্লাহর সামনে আমল বড় করে দেখানোর ব্যাখ্যা। সা'দী সবার আগে আনেন মানুষকে খোঁটা দেওয়ার অর্থটি, আর উপহারের অর্থটি আনেন তার পরে, 'বলা হয়েছে' কথাটি দিয়ে। এ মতভেদ যেমন আছে তেমনই রাখলাম, কোনো একটিকে বেছে নিলাম না।"
          },
          {
            "en": "Al-Qurtubi's longer list carries the warning further into ordinary life. One entry, given without a name, says: do not say, I prayed and was not answered. Another says: do not do good in order to show it to people. Neither is about money. In the first a person has treated prayer as a payment that should have bought something; in the second the return he wants is to be seen. Two more entries from the same list, on giving for your Lord and waiting for His reward, are told in the reflection on 74:7.",
            "bn": "কুরতুবীর লম্বা তালিকা সতর্কবাণীটিকে আরও নিয়ে আসে রোজকার জীবনে। কারও নাম ছাড়া একটি ব্যাখ্যায় আছে: এ কথা বোলো না যে দোয়া করলাম, কবুল হলো না। আরেকটিতে আছে: মানুষকে দেখানোর জন্য ভালো কাজ কোরো না। কোনোটিই টাকাপয়সা নিয়ে নয়। প্রথমটিতে মানুষ দোয়াকে ভেবেছে দাম, যা দিলে কিছু একটা হাতে আসার কথা। দ্বিতীয়টিতে সে যে বিনিময় চায়, তা হলো লোকে তাকে দেখুক। ওই তালিকার আরও দুটি কথা, রবের জন্য দান করা আর তাঁর প্রতিদানের অপেক্ষায় থাকা, বলা আছে ৭৪:৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "After the Hand Has Closed",
          "bn": "দিয়ে দেওয়ার পরের সময়টা"
        },
        "p": [
          {
            "en": "The verse speaks to the one who gives, about his own giving. It licenses nothing against any living person or community. No one may use it to accuse a neighbour of giving with a motive, or to shame someone who was helped and could not repay. Al-Qurtubi's discussion leaves earning and seeking increase lawful for people. Nor does the verse tell a believer to hope for nothing. As-Sa'di keeps the hope of reward and says where to place it: with Allah alone.",
            "bn": "আয়াতটি কথা বলে দাতার সঙ্গে, তার নিজের দেওয়া নিয়ে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না। প্রতিবেশী মতলব নিয়ে দিয়েছে, এ আয়াত দেখিয়ে এমন অভিযোগ তোলা যায় না। সাহায্য পেয়ে যে ফেরত দিতে পারেনি, তাকে লজ্জা দেওয়াও যায় না। রোজগার করা আর তাতে বৃদ্ধি চাওয়া কুরতুবীর আলোচনায় মানুষের জন্য জায়েযই থাকে। মুমিনকে কিছুই আশা না করতেও বলা হয়নি। সা'দী প্রতিদানের আশা বহাল রাখেন, শুধু বলে দেন আশাটা কোথায় রাখতে হবে: একমাত্র আল্লাহর কাছে।"
          },
          {
            "en": "The rest is our own reflection. Giving without counting can be practised in small ways. Before a gift: would I still send it if I knew nothing would come back? Afterwards: I can leave it unmentioned and stop watching for thanks. When someone I once helped says no to me, the old favour can stay out of the conversation. And when a month of worship begins to feel like credit, I can remember who gave me the strength for it. Then the next command makes sense: for your Lord, be patient.",
            "bn": "বাকিটুকু আমাদের নিজেদের ভাবনা। হিসাব না রেখে দেওয়ার অভ্যাস ছোট ছোট কাজেই গড়া যায়। উপহার পাঠানোর আগে: কিছুই ফিরে আসবে না জানলেও কি এটা পাঠাতাম? পাঠানোর পরে: কথাটা আর না তুললেই হয়, ধন্যবাদের পথ চেয়ে বসে না থাকলেই হয়। একদিন যার উপকার করেছি, সে আজ আমাকে না বলে দিলে পুরোনো উপকারের কথা আলাপে না আনলেও চলে। আর এক মাসের ইবাদত যখন জমা টাকার মতো মনে হতে থাকে, তখন মনে করতে পারি শক্তিটা কে দিয়েছিলেন। এরপর পরের আদেশটা সহজেই বোঝা যায়: তোমার রবের জন্য সবর করো।"
          }
        ]
      }
    ]
  },
  "74:7": {
    "sections": [
      {
        "h": {
          "en": "Two Words to Close the Charge",
          "bn": "দুই শব্দে শেষ আদেশ"
        },
        "p": [
          {
            "en": "Wa-li-rabbika fa-sbir: and for your Lord, be patient. In Arabic the verse is two words long, and it closes the run of short commands that began with arise and warn in 74:2. Those before it told the Prophet ﷺ what to proclaim, what to keep clean, what to leave and how to give. This last command tells him how to endure. After it the commands pause, and 74:8 turns to the sounding of the Horn.",
            "bn": "ওয়া লিরব্বিকা ফাসবির: আর তোমার রবের জন্য সবর করো। আরবিতে আয়াতটি মাত্র দুই শব্দের। ৭৪:২-এর 'ওঠো, সতর্ক করো' দিয়ে যে ছোট ছোট আদেশ শুরু হয়েছিল, এখানে তার শেষ। আগের আদেশগুলো নবী ﷺ-কে জানিয়েছে কী ঘোষণা করতে হবে, কী পবিত্র রাখতে হবে, কী ছাড়তে হবে আর কীভাবে দিতে হবে। এটি জানায় কীভাবে টিকে থাকতে হবে। এরপর আদেশ থামে, আর ৭৪:৮ চলে যায় শিঙ্গা বেজে ওঠার কথায়।"
          },
          {
            "en": "The order of the words is worth hearing. The One for whom it is done comes first, and the act comes second. The same order was heard in 74:3: your Lord, then magnify. Something is also left out. The verse does not say what he is to be patient with. Most of what the commentators write here answers one of two questions: what does for your Lord add to be patient, and patient over what?",
            "bn": "শব্দের ক্রমটা খেয়াল করার মতো। যাঁর জন্য কাজ, তাঁর কথা আগে, কাজটা পরে। ৭৪:৩ আয়াতেও ক্রম এমনই ছিল: আগে তোমার রব, তারপর বড়ত্ব ঘোষণা করো। আবার একটা কথা এখানে বলা হয়নি। কীসের উপর সবর করতে হবে, আয়াত তা জানায় না। তাফসীরকারেরা এখানে যা লেখেন, তার বেশির ভাগই দুটি প্রশ্নের জবাব। 'তোমার রবের জন্য' কথাটি সবরের আদেশে কী যোগ করে? আর সবরটা কীসের উপর?"
          }
        ]
      },
      {
        "h": {
          "en": "On Whose Account He Endures",
          "bn": "কার খাতিরে এই সবর"
        },
        "p": [
          {
            "en": "On the first question, Ibn Kathir relays the answer of Mujahid: make your patience with their harm for the face of your Lord. As-Sa'di puts it as two acts of the heart: ihtasib bi-sabrika, look to Allah for the reward of your patience, and intend by it the face of Allah Most High. Al-Muyassar, which explains 74:1 to 74:7 as one passage, says: for the good pleasure of your Lord. In all three the phrase gives patience an aim.",
            "bn": "প্রথম প্রশ্নে ইবন কাসীর মুজাহিদের জবাব আনেন: তাদের দেওয়া কষ্টে তোমার সবরকে করো তোমার রবের চেহারার উদ্দেশে। সা'দী একে মনের দুটি কাজ হিসেবে দেখান। ইহতাসিব বিসাবরিকা, অর্থাৎ তোমার সবরের প্রতিদান আল্লাহর কাছে আশা করো, আর এর দ্বারা আল্লাহ তাআলার চেহারাই চাও। মুয়াসসার ৭৪:১ থেকে ৭৪:৭ পর্যন্ত একসঙ্গে ব্যাখ্যা করে, সেখানে কথাটি এসেছে এভাবে: তোমার রবের সন্তুষ্টির জন্য। তিনটি ব্যাখ্যাতেই সবর একটা লক্ষ্য পায়।"
          },
          {
            "en": "Al-Baghawi, reporting a view with the words it is said, names the aim as Allah's reward. Al-Qurtubi looks instead at the word rabb. For your Lord means for your Master and your Owner, he says, so be patient in carrying out what He has made obligatory and in worshipping Him. The other glosses look at where patience is heading. This one looks at whom the patient person already belongs to. Heard that way, endurance is not a favour done to Allah; it is what a servant owes.",
            "bn": "বাগাভী 'বলা হয়' কথাটি দিয়ে একটি মত আনেন, সেখানে লক্ষ্য হলো আল্লাহর সওয়াব। কুরতুবী তাকান রব শব্দটির দিকে। তিনি বলেন, তোমার রবের জন্য মানে তোমার মনিব ও মালিকের জন্য; তাই তাঁর ফরজগুলো আদায়ে এবং তাঁর ইবাদতে সবর করো। অন্য ব্যাখ্যাগুলো দেখায় সবর কোন দিকে যাচ্ছে। এটি দেখায়, যে সবর করছে সে আগে থেকেই কার। এভাবে শুনলে টিকে থাকা আল্লাহর প্রতি কোনো অনুগ্রহ নয়, বান্দার কাছে তাঁর পাওনা।"
          },
          {
            "en": "These glosses do not cancel one another. His face, His pleasure, His reward and His ownership all keep the reason for patience with Him, and away from the people who are watching. That matters because much endurance has another reason behind it: pride, habit, or having no way out. As-Sa'di draws that line in his comment on 13:22, where patience is also tied to seeking the face of the Lord, and the reflection on that verse sets it out in full.",
            "bn": "এ ব্যাখ্যাগুলোর একটি আরেকটিকে বাতিল করে না। তাঁর চেহারা, তাঁর সন্তুষ্টি, তাঁর সওয়াব, তাঁর মালিকানা: চারটিই সবরের কারণকে তাঁর কাছে রাখে, যারা তাকিয়ে আছে সেই মানুষদের কাছে নয়। কথাটা জরুরি, কারণ মানুষ অনেক সময় টিকে থাকে অন্য কারণে। কখনো অহংকারে, কখনো অভ্যাসে, কখনো নিরুপায় হয়ে। ১৩:২২ আয়াতেও সবর এসেছে রবের চেহারা চাওয়ার সঙ্গে। সা'দী সেখানে এই পার্থক্য টানেন, আর সে আয়াতের আলোচনায় তা পুরো বলা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Harm Met Along the Way",
          "bn": "পথে নেমে পাওয়া কষ্ট"
        },
        "p": [
          {
            "en": "On the second question, at-Tabari gives his own reading first: for your Lord, be patient over the hateful things you have met with on His account. His comment on 74:6 shows how he hears the whole passage. There he describes these verses as Allah's command to His Prophet ﷺ to strive in calling people to Him and to be patient with the harm he meets in doing so. For at-Tabari, then, patience belongs to the calling from the start, as part of the same work.",
            "bn": "দ্বিতীয় প্রশ্নে তাবারী আগে নিজের ব্যাখ্যা দেন: তাঁর কারণে তুমি অপছন্দের যা কিছুর মুখে পড়েছ, তোমার রবের জন্য তার উপর সবর করো। পুরো অংশটি তিনি কীভাবে শোনেন, তা বোঝা যায় ৭৪:৬-এর আলোচনায়। সেখানে তিনি বলেন, এ আয়াতগুলোতে আল্লাহ তাঁর নবী ﷺ-কে আদেশ দিয়েছেন তাঁর দিকে ডাকার কাজে পরিশ্রম করতে, আর তা করতে গিয়ে যে কষ্ট আসে তাতে সবর করতে। তাবারীর কাছে সবর তাই শুরু থেকেই দাওয়াতের সঙ্গে জড়ানো, একই কাজের অংশ।"
          },
          {
            "en": "Mujahid is the early voice most often named for this reading, though his words do not reach us in one form. In al-Qurtubi and al-Baghawi he says: over the harm that has been done to you. Ibn Kathir reports the same sense, patience with their harm. The text of at-Tabari read here has a different verb: over what you have been given. The books are left as they stand, and nothing here is built on the difference.",
            "bn": "এ অর্থে প্রথম যুগের যাঁর নাম সবচেয়ে বেশি আসে, তিনি মুজাহিদ। তবে তাঁর কথা সব কিতাবে এক রূপে আসেনি। কুরতুবী ও বাগাভীর কিতাবে তিনি বলেন: তোমাকে যে কষ্ট দেওয়া হয়েছে তার উপর। ইবন কাসীরও একই অর্থ আনেন, তাদের দেওয়া কষ্টে সবর। তাবারীর যে পাঠ এখানে পড়া হয়েছে, তাতে ক্রিয়াটি আলাদা: তোমাকে যা দেওয়া হয়েছে তার উপর। কিতাবগুলোতে যেমন আছে তেমনই রাখা হলো, এই পার্থক্যের উপর এখানে কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight Ibn Zayd Heard",
          "bn": "ইবন যায়দের চোখে ভারটা"
        },
        "p": [
          {
            "en": "Ibn Zayd hears something larger than insult or injury. In al-Qurtubi's wording he says: you have been made to carry a tremendous matter, fighting the Arabs and the non-Arabs, so be patient over it for Allah. Al-Baghawi has nearly the same words, and at-Tabari has the two in sequence, the Arabs and then the non-Arabs after them. At-Tabari's own reading looks at the hateful things met on the way; Ibn Zayd looks at the size of the task. The patience he means is that of someone carrying a load.",
            "bn": "ইবন যায়দ এখানে গালমন্দ বা আঘাতের চেয়ে বড় কিছু শোনেন। কুরতুবীর ভাষ্যে তিনি বলেন: তোমার উপর এক বিরাট বিষয়ের ভার দেওয়া হয়েছে, আরব ও অনারবদের সঙ্গে লড়াই; তাই আল্লাহর জন্য তার উপর সবর করো। বাগাভীর কিতাবে কথাটা প্রায় একই। তাবারীর বর্ণনায় দুটি আসে পরপর: আগে আরব, তাদের পরে অনারব। তাবারীর নিজের ব্যাখ্যা তাকায় পথে পাওয়া অপছন্দের বিষয়গুলোর দিকে, আর ইবন যায়দ তাকান কাজটা কত বড় সেদিকে। তাঁর বোঝানো সবর হলো বোঝা বয়ে চলা মানুষের সবর।"
          },
          {
            "en": "This needs saying plainly. Ibn Zayd describes what he understood to have been laid on one Messenger ﷺ. His words license nothing against any living person, people or community, and the verse itself gives a single order, which is to be patient. What a reader can carry away is smaller and closer. Some duties really are heavier than the one who holds them. This verse does not pretend the load is light. It names the One for whom it is carried.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। একজন রাসূল ﷺ-এর উপর কী ভার দেওয়া হয়েছিল, ইবন যায়দ নিজের বুঝ থেকে তার বর্ণনা দিচ্ছেন। তাঁর কথা জীবিত কোনো মানুষ, জাতি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। আর আয়াতটির নিজের আদেশ একটাই: সবর করো। পাঠক এখান থেকে যা নিতে পারেন, তা আরও ছোট, আরও কাছের। কিছু দায়িত্ব সত্যিই মানুষের কাঁধের চেয়ে ভারী। আয়াতটি বোঝাকে হালকা বলে দেখায় না। বোঝাটা কার জন্য বওয়া হচ্ছে, সেটাই জানিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Staying Firm Over a Gift",
          "bn": "দেওয়ার পরেও অবিচল থাকা"
        },
        "p": [
          {
            "en": "Ibrahim an-Nakha'i takes the verse somewhere quieter. At-Tabari sets his view apart under the words others said, and gives it through three chains: be patient over your gift. One of the three adds, for Allah. Ibn Kathir reports the same saying: be patient with your giving for the sake of Allah Most High. On this reading the test does not come from an enemy at all. It comes from the giver's own hand, after it has opened.",
            "bn": "ইবরাহীম নাখঈ আয়াতটিকে নিয়ে যান আরও নিরিবিলি এক জায়গায়। তাবারী তাঁর মতটি আলাদা করে রাখেন 'অন্যরা বলেছেন' শিরোনামে, আর তিনটি সূত্রে তা আনেন: তোমার দানের উপর সবর করো। তিনটির একটিতে বাড়তি আছে: আল্লাহর জন্য। ইবন কাসীরও একই কথা আনেন: আল্লাহ তাআলার জন্য তোমার দানে সবর করো। এ ব্যাখ্যায় পরীক্ষাটা কোনো শত্রুর কাছ থেকে আসে না। আসে দাতার নিজের হাত থেকেই, দান করা হয়ে যাওয়ার পর।"
          },
          {
            "en": "The verse just before makes this easy to follow. On 74:6, at-Tabari reports the same Ibrahim saying: do not give something in order to take more than it. Set side by side, his two comments follow a gift through its life. First it is given without a hook in it, and then the giver is patient over it. Among the readings al-Qurtubi collects on 74:6 is one from Zayd ibn Aslam that sounds close to our verse: when you give a gift, give it for your Lord.",
            "bn": "ঠিক আগের আয়াতটি পাশে রাখলে কথাটা সহজ হয়। ৭৪:৬ আয়াতে তাবারী এই ইবরাহীমেরই কথা আনেন: বেশি ফেরত নেওয়ার জন্য কিছু দিয়ো না। তাঁর দুই ব্যাখ্যা পাশাপাশি রাখলে একটা দানের পুরো পথ দেখা যায়। প্রথমে দান করা হয় ফেরত পাওয়ার ফাঁদ না পেতে, তারপর দাতা তার উপর সবর করেন। ৭৪:৬ আয়াতে কুরতুবী যেসব ব্যাখ্যা জড়ো করেছেন, তার একটি যায়দ ইবন আসলামের। সেটি আমাদের আয়াতের খুব কাছাকাছি শোনায়: যখন কোনো দান করো, তোমার রবের জন্য করো।"
          },
          {
            "en": "Another reading in that same list, given without a name, uses the very word of our verse: do not do an act of obedience and seek its reward, but be patient until Allah Himself rewards you for it. Whoever has given knows why patience is needed there. The gift takes a moment. Then come the days when no thanks arrives, or the person forgets, or does well and never mentions it. Patience over a gift is leaving it where it was placed, with Allah.",
            "bn": "ওই তালিকারই আরেকটি ব্যাখ্যায় কারও নাম নেই, কিন্তু তাতে আছে আমাদের আয়াতের শব্দটিই: নেক কাজ করে তার প্রতিদান খুঁজো না, বরং সবর করো, যতক্ষণ না আল্লাহ নিজেই তোমাকে তার প্রতিদান দেন। যিনি কখনো কাউকে কিছু দিয়েছেন, তিনি জানেন সেখানে সবর কেন লাগে। দিতে লাগে এক মুহূর্ত। তারপর আসে সেই দিনগুলো, যখন ধন্যবাদ আসে না, মানুষটি ভুলে যায়, কিংবা ভালো থেকেও কথাটা আর তোলে না। দানের উপর সবর মানে, যাঁর কাছে তা রাখা হয়েছে, সেই আল্লাহর কাছেই তা থাকতে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Left Open, Then Filled In",
          "bn": "কীসের উপর, তার নানা জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi's comment on this verse is short, yet it holds the widest list. After his own gloss about obligations and worship, and after Mujahid and Ibn Zayd, he adds four more answers, each introduced with it is said and no name. Be patient beneath what the decree brings, for the sake of Allah. Be patient under trial, since He tests His friends and His chosen ones. Be patient over His commands and prohibitions. Be patient over parting from family and homeland.",
            "bn": "এ আয়াতে কুরতুবীর আলোচনা ছোট, অথচ সবচেয়ে লম্বা তালিকাটি তাঁরই। প্রথমে ফরজ ও ইবাদত নিয়ে তাঁর নিজের ব্যাখ্যা, তারপর মুজাহিদ ও ইবন যায়দ। এরপর তিনি আরও চারটি জবাব যোগ করেন, প্রতিটির আগে শুধু 'বলা হয়', কারও নাম নেই। তাকদীর যা নিয়ে আসে, আল্লাহর জন্য তার নিচে সবর করো। পরীক্ষায় সবর করো, কারণ তিনি তাঁর বন্ধু ও বাছাই করা বান্দাদের পরীক্ষা করেন। তাঁর আদেশ ও নিষেধের উপর সবর করো। পরিবার ও স্বদেশ ছেড়ে যাওয়ার কষ্টে সবর করো।"
          },
          {
            "en": "The others choose from the same field. Al-Baghawi opens with obedience, commands and prohibitions, and closes with the decree. Al-Muyassar names only commands and prohibitions. So even the first choices differ: at-Tabari begins with harm, al-Qurtubi with worship. None of them argues the others down, and no single answer is settled on here either. What the list shows is how much a person may have to be patient with: what people do, what Allah decrees, what He asks, and what one has given away.",
            "bn": "অন্যরাও এই একই পরিসর থেকে বেছে নেন। বাগাভী শুরু করেন আনুগত্য, আদেশ ও নিষেধ দিয়ে, শেষ করেন তাকদীর দিয়ে। মুয়াসসার শুধু আদেশ ও নিষেধের কথা বলে। তাই প্রথম পছন্দেই পার্থক্য আছে: তাবারী শুরু করেন কষ্ট দিয়ে, কুরতুবী ইবাদত দিয়ে। কেউ অন্যদের কথা খণ্ডন করেন না, এখানেও কোনো একটি জবাবকে চূড়ান্ত ধরা হচ্ছে না। তালিকাটি দেখায়, মানুষকে কত কিছুর উপর সবর করতে হতে পারে: মানুষের আচরণ, আল্লাহর ফয়সালা, তাঁর আদেশ, আর নিজের দিয়ে দেওয়া জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding Oneself, Not Holding Back",
          "bn": "নিজেকে ধরে রাখা, থেমে যাওয়া নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an explains why a single word can stretch so far. Sabr, it says, literally means to restrain oneself, and in the Qur'an its scope is very wide: binding oneself to Allah's laws, keeping from what He has made unlawful, and holding back, as far as one can, from needless complaint in hardship. The injunction, it concludes, takes in almost the entire religion. As-Sa'di names the same three sides on this verse, and the reflections on 21:85 and 76:12 follow them further.",
            "bn": "একটি শব্দ কীভাবে এত দূর যায়, মাআরিফুল কুরআন তা বুঝিয়ে বলে। সবরের মূল অর্থ নিজেকে সংযত রাখা, আর কুরআনে এর পরিসর খুব বড়। আল্লাহর বিধানে নিজেকে বেঁধে রাখা, তিনি যা হারাম করেছেন তা থেকে নিজেকে ফেরানো, আর বিপদে যতটা সম্ভব অকারণ অভিযোগ ও বিলাপ থেকে বিরত থাকা। তার সিদ্ধান্ত, এই আদেশ প্রায় গোটা দ্বীনকেই ধারণ করে। সা'দীও এ আয়াতে এই তিনটি দিকের কথাই বলেন। ২১:৮৫ ও ৭৬:১২ আয়াতের আলোচনায় তা আরও খুলে বলা আছে।"
          },
          {
            "en": "Notice what the restraint is not. The person told to be patient has just been told to arise and warn, so this patience cannot mean stepping back from the work. Ma'arif ties it to the opposition such a call would bring, a point the reflections on 74:8 and 74:11 take up. One gentle reminder here is this article's own, not taken from the commentaries: the verse is not for silencing someone who is hurt. It asks for patience for the Lord's sake; it does not excuse whoever does the harm, or the neighbour who could help.",
            "bn": "এই সংযম কী নয়, সেটাও দেখার। যাঁকে সবর করতে বলা হচ্ছে, একটু আগেই তাঁকে বলা হয়েছে ওঠো, সতর্ক করো। তাই এ সবরের মানে কাজ থেকে সরে আসা হতে পারে না। এমন ডাক যে বিরোধিতা ডেকে আনে, মাআরিফুল কুরআন সবরকে তার সঙ্গে জোড়ে; ৭৪:৮ ও ৭৪:১১-এর আলোচনায় সে কথা আছে। এখানে একটা কোমল অনুরোধ এই লেখার নিজের, কোনো তাফসীর থেকে নেওয়া নয়: কষ্টে থাকা মানুষকে চুপ করানোর জন্য এ আয়াত নয়। আয়াতটি রবের জন্য সবর চায়। যে কষ্ট দিচ্ছে, তাকে এটি দায়মুক্ত করে না। যে প্রতিবেশী সাহায্য করতে পারত, তাকেও না।"
          }
        ]
      },
      {
        "h": {
          "en": "For Him, and By Him",
          "bn": "তাঁর জন্য, তাঁরই সাহায্যে"
        },
        "p": [
          {
            "en": "The same command returns in other surahs with small changes. In 52:48 and 68:48 the Prophet ﷺ is told to be patient li-hukmi rabbika, for the judgement of your Lord. What that judgement means is explained in more than one way, and the reflections on those two verses set the readings out. For our verse the difference lies in the wording. There, patience is tied to a ruling of the Lord. Here no ruling is named between the command and the Lord Himself: simply, for your Lord.",
            "bn": "একই আদেশ অন্য সূরাতেও ফিরে আসে, সামান্য বদলে। ৫২:৪৮ ও ৬৮:৪৮ আয়াতে নবী ﷺ-কে সবর করতে বলা হয় লিহুকমি রব্বিকা, তোমার রবের ফয়সালার জন্য। সেই ফয়সালা বলতে কী বোঝায়, তার একাধিক ব্যাখ্যা আছে; ওই দুই আয়াতের আলোচনায় সেগুলো বলা হয়েছে। আমাদের আয়াতের পার্থক্যটা শব্দে। সেখানে সবর জড়ানো রবের ফয়সালার সঙ্গে। এখানে আদেশ আর স্বয়ং রবের মাঝখানে কোনো ফয়সালার নাম নেই, সোজা তোমার রবের জন্য।"
          },
          {
            "en": "Then 16:127 says: be patient, and your patience is only by Allah. At-Tabari's gloss, given more fully in the reflection on that verse, is that if you are patient, it is only through Allah's help and His enabling you to it. Placed together, the two verses answer two different needs. This verse tells the patient person for whom, and that verse tells him by whose strength. Someone who has the first without the second will wear himself out trying to be loyal. The strength to endure for Allah is also something to ask Him for.",
            "bn": "তারপর ১৬:১২৭ বলে: সবর করো, আর তোমার সবর তো কেবল আল্লাহরই সাহায্যে। তাবারীর ব্যাখ্যা হলো, তুমি যদি সবর করো, তা কেবল আল্লাহর সাহায্যে, আর তিনি তোমাকে তার তাওফীক দেন বলেই; ওই আয়াতের আলোচনায় কথাটা আরও খুলে বলা আছে। দুটি আয়াত পাশাপাশি রাখলে দুটি আলাদা প্রয়োজনের জবাব মেলে। এ আয়াত জানায় সবর কার জন্য, ওই আয়াত জানায় কার শক্তিতে। যার কাছে শুধু প্রথমটি আছে, দ্বিতীয়টি নেই, আন্তরিক থাকতে গিয়েই সে ক্লান্ত হয়ে পড়বে। আল্লাহর জন্য টিকে থাকার শক্তিটাও তাই তাঁর কাছেই চাইতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Commands Were Lived",
          "bn": "আদেশগুলো যেভাবে পালিত হলো"
        },
        "p": [
          {
            "en": "As-Sa'di uses this last command to look back over them all. The Messenger of Allah ﷺ, he says, carried out his Lord's order and hastened to it. He warned people and made matters clear to them, magnified Allah and called others to magnify Him, purified his deeds, outward and inward, and left the idols and evil. He did people great good without asking them for repayment or thanks. And he was patient for Allah with the most complete patience. The commands are read here as a life already lived.",
            "bn": "এই শেষ আদেশে এসে সা'দী পেছন ফিরে সব কটি আদেশের দিকে তাকান। তিনি বলেন, রাসূলুল্লাহ ﷺ তাঁর রবের আদেশ পালন করেছেন, আর তাতে দেরি করেননি। মানুষকে সতর্ক করেছেন, সব কথা স্পষ্ট করে দিয়েছেন। আল্লাহর বড়ত্ব ঘোষণা করেছেন, অন্যদেরও সেদিকে ডেকেছেন। ভেতরের ও বাইরের আমল পবিত্র রেখেছেন, মূর্তি ও মন্দ ছেড়েছেন। মানুষের বিরাট উপকার করেছেন, বিনিময় বা কৃতজ্ঞতা চাননি। আর আল্লাহর জন্য সবর করেছেন পরিপূর্ণ সবর। এ পাঠে আদেশগুলো এক যাপিত জীবনের ছবি।"
          },
          {
            "en": "In their comments on this verse, the commentaries read here bring no saying of the Prophet ﷺ. What they leave the reader with is the verse's own phrase. They give many answers to what the patience is over: harm, a heavy charge, a gift, a duty, a decree, a parting. To the question of whom it is for, the verse has already given the answer, and gives only one: li-rabbika, for your Lord. The loads differ from person to person. The One they are carried for does not.",
            "bn": "এ আয়াতের আলোচনায় এখানে পড়া তাফসীরগুলো নবী ﷺ-এর কোনো হাদীস আনেনি। পাঠকের হাতে তারা রেখে যায় আয়াতের নিজের কথাটিই। সবরটা কীসের উপর, তার অনেক জবাব তারা দেয়: কষ্ট, ভারী দায়িত্ব, দান, ফরজ, তাকদীর, বিচ্ছেদ। আর সবরটা কার জন্য, সে প্রশ্নের জবাব আয়াত আগেই দিয়ে রেখেছে, এবং তা একটাই: লিরব্বিকা, তোমার রবের জন্য। একেক মানুষের বোঝা একেক রকম। যাঁর জন্য বওয়া, তিনি একজনই।"
          },
          {
            "en": "For the rest of us the verse can be kept as a short question, asked at the moment patience starts to run out: for whom? If the answer is for them, to be seen or repaid, it will end when they disappoint us. If the answer is for my Lord, a hard duty, an unthanked kindness and an undeserved word can all be carried under the same two Arabic words. The verse does not promise that the load will be short. It says for whom it is carried: for your Lord.",
            "bn": "আমাদের জন্য আয়াতটি ছোট একটা প্রশ্ন হয়ে থাকতে পারে, যা করতে হয় ঠিক সবর ফুরিয়ে আসার মুহূর্তে: কার জন্য? জবাব যদি হয় মানুষের জন্য, তাদের চোখে পড়া বা বিনিময় পাওয়ার জন্য, তবে তারা হতাশ করলেই সবর শেষ। আর জবাব যদি হয় আমার রবের জন্য, তবে কঠিন দায়িত্ব, ধন্যবাদহীন উপকার আর অন্যায় কথা, সবই বহন করা যায় আরবির এই দুই শব্দের নিচে। বোঝাটা অল্প দিনের, এমন কথা আয়াত দেয় না। বোঝাটা কার জন্য বওয়া, সেটাই বলে দেয়: তোমার রবের জন্য।"
          }
        ]
      }
    ]
  },
  "74:8": {
    "sections": [
      {
        "h": {
          "en": "After Six Commands, a Sound",
          "bn": "ছয় আদেশের পরে একটি আওয়াজ"
        },
        "p": [
          {
            "en": "Fa-idha nuqira fi an-naqur: and when the Horn is sounded. Four Arabic words, and the surah changes direction. From 74:2 to 74:7 every verse has been a short command to the Prophet ﷺ: arise and warn, glorify your Lord, purify your garments, keep away from filth, do not give in order to gain more, and be patient for your Lord. The last of these is about patience, and the very next words name a Day. The listener is moved from the work of the present to the moment the present ends.",
            "bn": "ফা-ইযা নুকিরা ফিন-নাকূর: আর যখন শিঙ্গায় ফুঁ দেওয়া হবে। আরবিতে মাত্র চারটি শব্দ, অথচ এতেই সূরার গতিপথ ঘুরে যায়। ৭৪:২ থেকে ৭৪:৭ পর্যন্ত প্রতিটি আয়াত নবী ﷺ-এর প্রতি একেকটি ছোট আদেশ। ওঠো আর সতর্ক করো, রবের বড়ত্ব ঘোষণা করো, পোশাক পবিত্র রাখো, নাপাকি থেকে দূরে থাকো, বেশি পাওয়ার আশায় দান করো না, আর রবের জন্য সবর করো। শেষ আদেশটা সবরের, আর ঠিক তার পরের শব্দগুলোই একটি দিনের কথা তোলে। শ্রোতাকে বর্তমানের দায়িত্ব থেকে নিয়ে যাওয়া হয় সেই মুহূর্তে, যখন বর্তমানটাই শেষ হয়ে যাবে।"
          },
          {
            "en": "Ma'arif al-Qur'an, reading 74:7 to 74:11 together, explains the order. The call to patience comes because the Prophet ﷺ, once he invites people to the faith and to leave shirk, will be opposed and persecuted, and must bear it. Having given these injunctions, it says, the verses turn to the Hereafter and its horrors. So the verse sits on a hinge. Behind it is a mission that will cost something; ahead of it is the Day that shows what the mission was for.",
            "bn": "মাআরিফুল কুরআন ৭৪:৭ থেকে ৭৪:১১ একসঙ্গে পড়ে এই ক্রমের ব্যাখ্যা দেয়। নবী ﷺ যখন মানুষকে ঈমানের দিকে ডাকবেন আর শিরক ছাড়তে বলবেন, তখন বিরোধিতা আর নির্যাতন আসবেই। সেটা সহ্য করার জন্যই সবরের আদেশ। মাআরিফের ভাষায়, এই কয়টি নির্দেশ দেওয়ার পর আয়াতগুলো আখিরাত ও তার বিভীষিকার দিকে ফেরে। তাই আয়াতটা দাঁড়িয়ে আছে এক সন্ধিস্থলে। পেছনে এমন এক দাওয়াতের কাজ, যার দাম দিতে হবে। সামনে সেই দিন, যেদিন বোঝা যাবে কাজটা কিসের জন্য ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Naqur, the Thing That Sounds",
          "bn": "নাকূর: যা বাজার জন্যই তৈরি"
        },
        "p": [
          {
            "en": "Al-Qurtubi begins with the word. An-naqur is on the pattern fa'ul, from naqr, as though it were the thing whose nature is to be struck so that it gives out a sound. Naqr in the speech of the Arabs, he says, is sound itself, and he cites a line of Imru' al-Qays as a witness for that sense. He adds a usage: the Arabs say naqara bi-smi r-rajul when someone calls a man by name, singling him out with the call.",
            "bn": "কুরতুবী শুরু করেন শব্দটা দিয়ে। আন-নাকূর ফাঊল ওজনের শব্দ, এসেছে নাকর থেকে। যেন এমন জিনিস, যার স্বভাবই হলো তাতে আঘাত বা ফুঁ পড়লে আওয়াজ বের হয়। তিনি বলেন, আরবদের ভাষায় নাকর মানে আওয়াজ। এ অর্থের সাক্ষী হিসেবে তিনি ইমরুল কায়সের একটি পঙক্তি আনেন। সঙ্গে একটি প্রচলিত ব্যবহারও জানান। কেউ কাউকে নাম ধরে আলাদা করে ডাকলে আরবরা বলে, নাকারা বিসমির-রাজুল।"
          },
          {
            "en": "Ma'arif al-Qur'an gives the same picture in English: naqur means trumpet, and the verb nuqira means to blow into the trumpet so that it makes a loud, high sound. The verse does not use the common word for the Horn. It uses a word whose root is the sound itself, and a passive verb that names no blower. What reaches the listener first is not the instrument or the angel but the noise, sudden and unmistakable, the way a sound arrives before one turns to see where it came from.",
            "bn": "মাআরিফুল কুরআনও একই ছবি দেয়। নাকূর মানে শিঙ্গা, আর নুকিরা ক্রিয়ার অর্থ শিঙ্গায় এমনভাবে ফুঁ দেওয়া, যাতে উঁচু, তীব্র আওয়াজ ওঠে। লক্ষ করুন, আয়াতটি শিঙ্গার প্রচলিত শব্দ ব্যবহার করেনি। বেছে নিয়েছে এমন শব্দ, যার মূলেই আছে আওয়াজ। ক্রিয়াটাও কর্মবাচ্য, কে ফুঁ দেবেন তার নাম নেই। শ্রোতার কাছে আগে পৌঁছায় যন্ত্র বা ফেরেশতা নয়, আওয়াজটা। হঠাৎ আসা, ভুল হওয়ার উপায় নেই এমন আওয়াজ, ঠিক যেমন কোনো শব্দ কানে আসে মাথা ঘুরিয়ে উৎস খোঁজার আগেই।"
          },
          {
            "en": "Al-Qurtubi's second usage gives the word a further edge, though he does not draw it out himself. A call that singles a man out by name is not a general noise somewhere in the distance. For the reader, that is a useful way to hold the verse: not as a sound meant for crowds and other people, but as a call with your own name inside it, which no one can answer on your behalf.",
            "bn": "কুরতুবীর দ্বিতীয় ব্যবহারটি শব্দটাকে আরও ধার দেয়, যদিও তিনি নিজে কথাটা টেনে বড় করেননি। নাম ধরে আলাদা করে ডাকা দূরের কোনো সাধারণ শোরগোল নয়। পাঠকের জন্য আয়াতটা ধরে রাখার এটা ভালো উপায়। একে ভিড়ের জন্য বা অন্যদের জন্য বাজানো আওয়াজ ভাববেন না। ভাবুন এমন এক ডাক, যার ভেতরে আপনার নিজের নাম আছে, আর যার জবাব অন্য কেউ আপনার হয়ে দিতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Early Voices Agree",
          "bn": "দশ পূর্বসূরির এক কথা"
        },
        "p": [
          {
            "en": "On what the naqur is, the early interpreters agree. Ibn Kathir lists them: Ibn 'Abbas (RA), Mujahid, ash-Sha'bi, Zayd ibn Aslam, al-Hasan, Qatada, ad-Dahhak, ar-Rabi' ibn Anas, as-Suddi and Ibn Zayd all said that an-naqur is as-sur, the Horn. At-Tabari gives each chain in turn, adding 'Ikrima, who said: when the Horn is blown into. He closes by saying that the people of interpretation said the same as he did.",
            "bn": "নাকূর কী, এ প্রশ্নে প্রথম যুগের তাফসীরকারেরা এক কথা বলেন। ইবন কাসীর তাঁদের নাম গুনিয়ে দেন: ইবন আব্বাস (রাঃ), মুজাহিদ, শা'বী, যায়দ ইবন আসলাম, হাসান, কাতাদা, দাহহাক, রাবী' ইবন আনাস, সুদ্দী আর ইবন যায়দ। সবাই বলেছেন, আন-নাকূর মানে আস-সূর, অর্থাৎ শিঙ্গা। তাবারী একে একে প্রত্যেকের সনদ উল্লেখ করেন, সঙ্গে যোগ করেন ইকরিমাকে। ইকরিমা বলেছেন: যখন শিঙ্গায় ফুঁ দেওয়া হবে। তাবারী শেষে বলেন, তাফসীরের আলেমগণ এ বিষয়ে তাঁর মতোই বলেছেন।"
          },
          {
            "en": "Mujahid adds a description of its shape, and the sources word it slightly differently. In Ibn Kathir he says it is in the form of a horn, qarn. In at-Tabari's chain from Ibn Abi Najih he says it is something in the form of a buq, a blowing horn or bugle, and al-Qurtubi reports the same from Mujahid and others. Al-Baghawi names the one who blows: it is the horn into which Israfil blows. That name is al-Baghawi's; the verse itself leaves the blower unnamed.",
            "bn": "মুজাহিদ এর আকৃতির একটা বিবরণও দেন, তবে উৎসভেদে কথাটা একটু ভিন্নভাবে এসেছে। ইবন কাসীরের বর্ণনায় তিনি বলেন, এটা কারন অর্থাৎ শিঙের আকৃতির। তাবারীর বর্ণনায়, ইবন আবী নাজীহের সূত্রে, তিনি বলেন এটা বূক অর্থাৎ ফুঁ দিয়ে বাজানো শিঙা বা বিউগলের মতো কিছু। কুরতুবীও মুজাহিদ ও অন্যদের থেকে একই কথা আনেন। যিনি ফুঁ দেবেন, তাঁর নাম বলেন বাগাভী: এটা সেই শিঙ্গা, যাতে ইসরাফীল ফুঁ দেবেন। নামটা বাগাভীর দেওয়া। আয়াত নিজে ফুঁ-দাতার নাম বলেনি।"
          },
          {
            "en": "A line in at-Tabari stands apart. Through Sa'id from Qatada he records: the naqur is the Horn, and the Horn is al-khalq, the creation. At-Tabari sets it down without comment, and none of the other commentators fetched here takes it up, so it is best left as Qatada's words, reported and not explained. What the whole list does settle is the main point. Nobody in these sources reads naqur as anything other than the Horn of the Last Day.",
            "bn": "তাবারীর এক বর্ণনা আলাদা করে চোখে পড়ে। সাঈদের সূত্রে কাতাদা থেকে তিনি আনেন: নাকূর হলো শিঙ্গা, আর শিঙ্গা হলো আল-খালক, অর্থাৎ সৃষ্টি। তাবারী কোনো মন্তব্য ছাড়াই কথাটা রেখে দেন। এখানে দেখা অন্য কোনো তাফসীরও বিষয়টা তোলেনি। তাই একে কাতাদার কথা হিসেবেই রাখা ভালো, বর্ণিত কিন্তু ব্যাখ্যাহীন। তবে পুরো তালিকা থেকে মূল কথাটা নিশ্চিত হয়। এসব উৎসের কেউই নাকূরকে কিয়ামতের শিঙ্গা ছাড়া অন্য কিছু বোঝেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Blowing Opens the Day",
          "bn": "কোন ফুঁ দিয়ে দিনের শুরু"
        },
        "p": [
          {
            "en": "The Qur'an speaks of the Horn being blown more than once. In 39:68 the Horn is blown and whoever is in the heavens and on the earth falls dead, except whom Allah wills; then it is blown again, and at once they stand, looking on. So which blowing is meant here? Al-Baghawi answers directly: it means the second blowing. Al-Qurtubi gives the same, and then records the other view under the words it is said: the first, because it is the beginning of the terrible hardship that falls on everyone.",
            "bn": "কুরআনে শিঙ্গায় ফুঁ দেওয়ার কথা একবারের বেশি এসেছে। ৩৯:৬৮ আয়াতে শিঙ্গায় ফুঁ দেওয়া হয়, আর আকাশ ও পৃথিবীতে যারা আছে সবাই প্রাণহীন হয়ে লুটিয়ে পড়ে, আল্লাহ যাদের চান তারা ছাড়া। তারপর আবার ফুঁ দেওয়া হয়, আর সঙ্গে সঙ্গে তারা উঠে দাঁড়িয়ে তাকিয়ে থাকে। তাহলে এখানে কোন ফুঁ? বাগাভী সোজা উত্তর দেন: দ্বিতীয় ফুঁ। কুরতুবীও তা-ই বলেন। তারপর 'বলা হয়' কথাটি দিয়ে অন্য মতটিও আনেন: এটা প্রথম ফুঁ, কারণ সেটাই সবার উপর নেমে আসা ভয়াবহ কঠিন অবস্থার সূচনা।"
          },
          {
            "en": "The two shorter commentaries lean the same way as al-Baghawi without naming the question. Al-Muyassar calls it the blowing of the raising and the resurrection. As-Sa'di says it is the blowing for rising from the graves and gathering all creation for the resurrection. Al-Qurtubi notes that he has discussed the matter fully under an-Naml and al-An'am, the surahs of 27:87 and 6:73, and in his book at-Tadhkira; that fuller discussion is not among the texts fetched for this verse.",
            "bn": "ছোট দুই তাফসীর প্রশ্নটা না তুলেই বাগাভীর দিকে ঝোঁকে। মুয়াসসার একে বলে পুনরুত্থান ও হাশরের ফুঁ। সা'দী বলেন, এটা কবর থেকে ওঠার এবং পুনরুত্থানের জন্য সব সৃষ্টিকে একত্র করার ফুঁ। কুরতুবী জানান, এ বিষয়ে তিনি বিস্তারিত আলোচনা করেছেন সূরা নামল ও সূরা আনআমে, অর্থাৎ ২৭:৮৭ ও ৬:৭৩ আয়াতের প্রসঙ্গে, আর তাঁর আত-তাযকিরা গ্রন্থে। সেই বিস্তারিত আলোচনা এ আয়াতের জন্য সংগৃহীত লেখাগুলোর মধ্যে নেই।"
          },
          {
            "en": "So the difference stays as the sources leave it. Al-Baghawi and al-Qurtubi hold the second blowing, with al-Muyassar and as-Sa'di reading it as the call to rise; the view al-Qurtubi relays as it is said holds the first. Either way the sentence reaches the same Day. On one reading the Horn opens the terror that ends the world; on the other it raises the dead to the reckoning. The verse does not ask the reader to time the blasts. It asks the reader to be ready for whichever one comes.",
            "bn": "তাই মতভেদটা উৎসগুলো যেভাবে রেখেছে, সেভাবেই থাকে। বাগাভী ও কুরতুবীর মতে দ্বিতীয় ফুঁ, আর মুয়াসসার ও সা'দী একে পড়েন উঠে দাঁড়ানোর ডাক হিসেবে। কুরতুবী 'বলা হয়' দিয়ে যে মত আনেন, তাতে এটা প্রথম ফুঁ। যেভাবেই পড়া হোক, বাক্যটা পৌঁছায় একই দিনে। এক পাঠে শিঙ্গা খুলে দেয় সেই বিভীষিকা, যাতে দুনিয়া শেষ হয়। অন্য পাঠে তা মৃতদের তুলে আনে হিসাবের দিকে। ফুঁয়ের সময় মেপে বের করতে আয়াত বলে না। বলে, যেটাই আসুক, তার জন্য প্রস্তুত থাকতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sentence Finished Two Verses On",
          "bn": "দুই আয়াত পরে বাক্যের শেষ"
        },
        "p": [
          {
            "en": "The verse opens with idha, when, and does not complete itself. The answer comes in 74:9 and 74:10: fa-dhalika yawma'idhin yawmun 'asir, 'ala l-kafirina ghayru yasir, then that, on that Day, will be a hard day, for the disbelievers not easy. Ibn Kathir and al-Muyassar both read the three verses together. The listener hears the condition, waits through the pause at the verse's end, and only then hears what the sound will mean.",
            "bn": "আয়াতটা শুরু হয় ইযা, অর্থাৎ যখন দিয়ে, কিন্তু নিজে বাক্যটা শেষ করে না। জবাব আসে ৭৪:৯ ও ৭৪:১০ আয়াতে: ফা-যালিকা ইয়াওমাইযিন ইয়াওমুন আসীর, আলাল-কাফিরীনা গাইরু ইয়াসীর। সেদিনটি হবে কঠিন দিন, কাফিরদের জন্য মোটেই সহজ নয়। ইবন কাসীর ও মুয়াসসার দুজনেই তিনটি আয়াত একসঙ্গে পড়েন। শ্রোতা আগে শর্তটা শোনে, আয়াতের শেষে একটু থামে, তারপর জানতে পারে আওয়াজটার অর্থ কী।"
          },
          {
            "en": "Ibn Kathir explains 'asir as severe, and ghayru yasir as not easy for them, and he places beside it 54:8, where the disbelievers themselves say: this is a hard day. Al-Muyassar spells out what the hardness is: it is not easy for them to get free of what they are in, the close questioning of the reckoning and the other terrors. The verses name the disbelievers as those for whom the Day is hard. What it will be for anyone else, these three verses do not stop to say.",
            "bn": "ইবন কাসীর আসীর-এর অর্থ করেন কঠিন, আর গাইরু ইয়াসীর মানে তাদের জন্য সহজ নয়। পাশে রাখেন ৫৪:৮ আয়াত, যেখানে কাফিররা নিজেরাই বলবে: এ তো কঠিন দিন। মুয়াসসার খুলে বলে কাঠিন্যটা কী। তারা যে অবস্থায় পড়বে, অর্থাৎ হিসাবের খুঁটিনাটি জেরা আর অন্যান্য বিভীষিকা, তা থেকে ছাড়া পাওয়া তাদের জন্য সহজ হবে না। আয়াতগুলো নাম ধরে বলে, দিনটা কঠিন কাফিরদের জন্য। অন্যদের জন্য দিনটা কেমন হবে, এই তিনটি আয়াত সে কথায় থামে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reliance Taught Against Dread",
          "bn": "ভয়ের সামনে ভরসার শিক্ষা"
        },
        "p": [
          {
            "en": "Ibn Kathir and at-Tabari both attach a narration to this verse from Ibn 'Abbas (RA), through 'Atiyya al-'Awfi. Ibn Kathir gives it from Ibn Abi Hatim and says Imam Ahmad and Ibn Jarir also recorded it; at-Tabari gives it through his own chain. Its topic is the bearer of the Horn standing ready, and words of reliance on Allah the Companions were taught. Neither commentator grades it, and its wording is not confirmed here in any of the six collections, so it is mentioned and not quoted.",
            "bn": "ইবন কাসীর ও তাবারী দুজনেই এ আয়াতের সঙ্গে ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা জুড়ে দেন, আতিয়্যা আল-আওফীর সূত্রে। ইবন কাসীর এটা আনেন ইবন আবী হাতিম থেকে, আর জানান যে ইমাম আহমাদ ও ইবন জারীরও এটা বর্ণনা করেছেন। তাবারী আনেন নিজের সনদে। বিষয়বস্তু হলো শিঙ্গাধারীর প্রস্তুত হয়ে থাকা, আর সাহাবিদের শেখানো আল্লাহর উপর ভরসার কিছু বাক্য। দুজনের কেউই এর মান উল্লেখ করেননি, আর ছয়টি হাদীসগ্রন্থের কোনোটিতে এই শব্দে এটা এখানে যাচাই হয়নি। তাই কেবল উল্লেখ করা হলো, উদ্ধৃতি নয়।"
          },
          {
            "en": "At-Tirmidhi records a narration on the same subject from Abu Sa'id al-Khudri (RA), not attached to this verse by any commentary fetched here. In his wording (2431): the Messenger of Allah ﷺ said, How can I be at ease when the one with the Horn has put the Horn to his mouth and listens for the permission, for when he will be commanded to blow, so that he blows? It was as if that weighed heavily on the Companions, so he said to them: Say, Allah is sufficient for us and the best Guardian; upon Allah we rely. At-Tirmidhi grades it hasan.",
            "bn": "একই বিষয়ে তিরমিযী আবু সাঈদ খুদরী (রাঃ) থেকে একটি বর্ণনা এনেছেন। এখানে দেখা কোনো তাফসীর অবশ্য একে এ আয়াতের সঙ্গে জোড়েনি। তাঁর শব্দে (২৪৩১): রাসূলুল্লাহ ﷺ বললেন, আমি কীভাবে নিশ্চিন্ত থাকি, যখন শিঙ্গাধারী শিঙ্গা মুখে তুলে নিয়েছেন আর অনুমতির অপেক্ষায় কান পেতে আছেন, কখন ফুঁ দেওয়ার আদেশ হবে আর তিনি ফুঁ দেবেন? কথাটা যেন সাহাবিদের উপর ভারী হয়ে চাপল। তখন তিনি তাঁদের বললেন: তোমরা বলো, হাসবুনাল্লাহু ওয়া নি'মাল ওয়াকীল, আলাল্লাহি তাওয়াক্কালনা। আল্লাহই আমাদের জন্য যথেষ্ট, তিনি কত উত্তম অভিভাবক; আল্লাহর উপরই আমরা ভরসা করি। তিরমিযী একে হাসান বলেছেন।"
          },
          {
            "en": "The narration does not soften the verse. It takes the same sound seriously enough that the Prophet ﷺ speaks of it as already near. But it does not leave his Companions alone with the weight either. He gives them words to say, and the words are about Allah, not about the Horn. Fear of that Day is not met by looking away from it, nor by letting it paralyse; it is handed to Him who is sufficient.",
            "bn": "বর্ণনাটা আয়াতকে নরম করে না। নবী ﷺ সেই আওয়াজকে এতটাই গুরুত্ব দেন যে তার কথা বলেন খুব কাছের কিছু হিসেবে। তবে সাহাবিদের তিনি সেই বোঝার সঙ্গে একা ফেলেও রাখেন না। বলার মতো কিছু বাক্য তাঁদের হাতে দেন, আর সে বাক্যগুলো আল্লাহকে নিয়ে, শিঙ্গাকে নিয়ে নয়। সেই দিনের ভয়ের জবাব চোখ ফিরিয়ে নেওয়া নয়, আবার ভয়ে অবশ হয়ে যাওয়াও নয়। ভয়টা তুলে দিতে হয় তাঁর হাতে, যিনি যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "The Judge of Basra at Prayer",
          "bn": "নামাযে বসরার কাজী"
        },
        "p": [
          {
            "en": "Two commentators record what happened to one man who recited this verse. Al-Qurtubi relays it from Abu Hibban: Zurara ibn Awfa led us in prayer, and when he reached fa-idha nuqira fi an-naqur, he fell down dead. Ibn Kathir, in the abridged English edition, gives a fuller form under the words we have reported: Zurara ibn Awfa, the judge of Basra, led the people in the morning prayer and recited this surah; reaching these verses, he made a moaning sound and fell dead. Ibn Kathir adds: may Allah have mercy on him.",
            "bn": "এ আয়াত তিলাওয়াত করতে গিয়ে এক ব্যক্তির কী হয়েছিল, দুই মুফাসসির তা লিখে রেখেছেন। কুরতুবী আবু হিব্বান থেকে আনেন: যুরারা ইবন আওফা আমাদের ইমামতি করছিলেন। যখন তিনি ফা-ইযা নুকিরা ফিন-নাকূর পর্যন্ত পৌঁছালেন, মরে লুটিয়ে পড়লেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে 'আমাদের কাছে বর্ণিত হয়েছে' বলে আরেকটু বিস্তারিত রূপ আছে। বসরার কাজী যুরারা ইবন আওফা ফজরের নামাযে লোকদের ইমামতি করছিলেন, আর এই সূরাটি পড়ছিলেন। এ আয়াতগুলোতে পৌঁছে তিনি একটা কাতর আওয়াজ করলেন, তারপর মরে পড়ে গেলেন। ইবন কাসীর যোগ করেন: আল্লাহ তাঁর উপর রহম করুন।"
          },
          {
            "en": "This is a report about one pious man, not a practice set for others, and neither commentator presents it as one. What it shows is how a person who believed in the Day heard four words about it. The verse asks every reader for something more ordinary and lasting: to let the coming sound shape patience, speech and work now. The aim is a heart that stays alive to the warning, not a body that collapses under it.",
            "bn": "এটা একজন নেককার মানুষের ঘটনা, অন্যদের জন্য অনুসরণীয় কোনো আমল নয়, আর দুই মুফাসসিরের কেউই একে সেভাবে উপস্থাপন করেননি। ঘটনাটা দেখায়, যে মানুষ সেই দিনে সত্যিই বিশ্বাস করত, সে ওই দিনের কথা বলা চারটি শব্দ কীভাবে শুনেছিল। আয়াত প্রত্যেক পাঠকের কাছে চায় আরও সাধারণ, আরও টেকসই কিছু। আসন্ন আওয়াজটা যেন এখনই, সময় থাকতেই, তার সবর, কথা আর কাজকে গড়ে দেয়। লক্ষ্য হলো এমন এক অন্তর, যা সতর্কবাণীর প্রতি জাগ্রত থাকে। এমন শরীর নয়, যা তার ভারে ভেঙে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Measured Against That Day",
          "bn": "সেই দিনের মাপে সবর"
        },
        "p": [
          {
            "en": "Read in its place, the verse gives the command before it a horizon. Be patient for your Lord, says 74:7, and the next words name the Day when the Horn is sounded. Ma'arif al-Qur'an ties that patience to the opposition the Prophet ﷺ would face for his call. Whatever the call costs now is measured against a Day on which every account is opened. Patience that knows where it is going outlasts patience that only waits for things to improve.",
            "bn": "নিজের জায়গায় পড়লে আয়াতটি আগের আদেশকে একটা দিগন্ত দেয়। ৭৪:৭ বলে, রবের জন্য সবর করো, আর পরের শব্দগুলোই সেই দিনের নাম নেয়, যেদিন শিঙ্গায় ফুঁ দেওয়া হবে। মাআরিফুল কুরআন সেই সবরকে জুড়ে দেয় দাওয়াতের কারণে নবী ﷺ যে বিরোধিতার মুখে পড়বেন, তার সঙ্গে। দাওয়াতের দাম আজ যা-ই হোক, তা মাপা হবে সেই দিনের সঙ্গে, যেদিন প্রত্যেক হিসাব খোলা হবে। যে সবর জানে সে কোথায় যাচ্ছে, তা ক্লান্ত হয় দেরিতে। যে সবর শুধু অবস্থা ভালো হওয়ার অপেক্ষায় থাকে, তা ফুরিয়ে যায় তাড়াতাড়ি।"
          },
          {
            "en": "One more thing needs saying plainly. The verses describe what the text describes: a Day that will be hard, not easy, for the disbelievers. They license nothing against any living person or community, and give no one the right to decide who among the living will find that Day hard. The very next verse, 74:11, turns to one man who set himself against the message, and the surah leaves him to Allah: leave Me with the one I created alone. That too is a handing over, not a verdict for others to carry out.",
            "bn": "আরেকটা কথা সোজাসুজি বলা দরকার। আয়াতগুলো তা-ই বর্ণনা করে, যা পাঠে আছে: এমন এক দিন, যা কাফিরদের জন্য কঠিন হবে, সহজ হবে না। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। জীবিতদের মধ্যে কার জন্য দিনটা কঠিন হবে, সে রায় দেওয়ার অধিকারও কাউকে দেয় না। ঠিক পরের আয়াত, ৭৪:১১, ফেরে একজন ব্যক্তির দিকে, যে বাণীর বিরুদ্ধে দাঁড়িয়েছিল। আর সূরা তাকে ছেড়ে দেয় আল্লাহর হাতে: আমাকে ছেড়ে দাও তার সঙ্গে, যাকে আমি একা সৃষ্টি করেছি। সেটাও এক রকম সোপর্দ করা, অন্যদের হাতে কার্যকর করার মতো কোনো রায় নয়।"
          },
          {
            "en": "For the reader, the verse is a sound to prepare for rather than a scene to watch. It names no blower, no date and no place. What it does give is certainty that the sound is coming, and a reason to spend the time before it well. The Prophet's ﷺ answer to the dread was a sentence of trust in Allah. The surah's answer, in the verses around it, is a life of warning, glorifying, purifying and patience.",
            "bn": "পাঠকের কাছে আয়াতটা দেখার মতো দৃশ্য নয়, প্রস্তুতি নেওয়ার মতো একটি আওয়াজ। তাতে ফুঁ-দাতার নাম নেই, তারিখ নেই, জায়গার বিবরণ নেই। যা আছে তা হলো নিশ্চয়তা, আওয়াজটা আসছেই। আর তার আগের সময়টা ভালোভাবে কাটানোর একটা কারণ। ভয়ের জবাবে নবী ﷺ দিয়েছিলেন আল্লাহর উপর ভরসার একটি বাক্য। আর আশপাশের আয়াতে সূরার জবাব হলো এমন এক জীবন, যাতে আছে সতর্ক করা, রবের বড়ত্ব ঘোষণা, পবিত্রতা আর সবর।"
          }
        ]
      }
    ]
  },
  "74:11": {
    "sections": [
      {
        "h": {
          "en": "Four Words Turn to One Man",
          "bn": "চার শব্দে এক মানুষের দিকে"
        },
        "p": [
          {
            "en": "Dharni wa man khalaqtu wahidan: leave Me with the one I created alone. The verse is four Arabic words long. The three before it speak of every disbeliever at once: when the trumpet is blown, that Day will be hard on them, not easy (74:8 to 74:10). This verse narrows the view to a single man, and every verb in it is Allah speaking in the first person singular: leave Me, I created. Ma'arif al-Qur'an marks the same turn: after the horror of that Day for all the disbelievers, one particular arrogant and conceited disbeliever is described.",
            "bn": "যারনী ওয়া মান খালাকতু ওহিদা: ছেড়ে দাও আমাকে তার সঙ্গে, যাকে আমি একা সৃষ্টি করেছি। আরবিতে আয়াতটি মাত্র চারটি শব্দের। আগের তিনটি আয়াত সব কাফিরের কথা একসঙ্গে বলে: শিঙ্গায় ফুঁ দেওয়া হলে সেদিনটি তাদের জন্য হবে কঠিন, মোটেই সহজ নয় (৭৪:৮ থেকে ৭৪:১০)। এ আয়াতে দৃষ্টি গুটিয়ে আসে একজন মানুষের উপর। এর প্রতিটি ক্রিয়ায় আল্লাহ নিজে একবচনে কথা বলছেন: আমাকে ছেড়ে দাও, আমি সৃষ্টি করেছি। মাআরিফুল কুরআনও মোড়টা এভাবেই চিহ্নিত করে। সব কাফিরের জন্য সেদিনের ভয়াবহতার কথা বলার পর এখানে বিশেষ একজন অহংকারী, দাম্ভিক কাফিরের বর্ণনা আসে।"
          },
          {
            "en": "Al-Qurtubi glosses dharni as da'ni, let Me be, and reads man khalaqtu as the one whom I created, with the object pronoun understood rather than spoken. That small gap matters, because the last word, wahidan, alone, is a description of state, and whose state it describes, the created man's or the Creator's, is where the commentators part ways. It also helps to hear the verse in its place. Four verses earlier the Prophet ﷺ was told, wa-li-rabbika fa-sbir, for your Lord be patient (74:7). Here is someone that patience would be needed for.",
            "bn": "কুরতুবী যারনী শব্দের অর্থ করেন দা'নী, আমাকে থাকতে দাও। আর মান খালাকতু মানে, যাকে আমি সৃষ্টি করেছি। এখানে 'তাকে' শব্দটি মুখে বলা হয়নি, উহ্য রয়ে গেছে। এই ছোট ফাঁকটুকুর গুরুত্ব আছে। কারণ শেষ শব্দ ওহিদা, অর্থাৎ একা, একটি অবস্থার বর্ণনা। সে অবস্থা কার, সৃষ্ট মানুষটির নাকি স্রষ্টার, সেখানেই তাফসীরকারদের পথ আলাদা হয়। আয়াতটিকে তার জায়গায় রেখে শোনাও দরকার। চারটি আয়াত আগে নবী ﷺ-কে বলা হয়েছিল, ওয়ালি রাব্বিকা ফাসবির, তোমার রবের জন্য ধৈর্য ধরো (৭৪:৭)। এখানে সেই মানুষটি, যার সামনে ওই ধৈর্যের দরকার পড়বে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Threat, and a Handing Over",
          "bn": "হুমকি, আবার ভার সঁপে দেওয়া"
        },
        "p": [
          {
            "en": "Who is dharni spoken to, and what does it do? Al-Qurtubi calls it a word of wa'id and tahdid, a promise of punishment and a threat. Ibn Kathir opens his comment the same way: Allah speaks here threatening this wicked man, whom He had favoured with the blessings of this world, who was ungrateful for them, met them with denial of His signs and invented lies against those signs. On this reading the sentence faces the man, and its force lies in who has taken up the matter. He will now deal with Allah directly.",
            "bn": "যারনী কাকে বলা হচ্ছে, আর কথাটা কী কাজ করে? কুরতুবী একে বলেন ওয়াঈদ ও তাহদীদের শব্দ, অর্থাৎ শাস্তির ঘোষণা আর হুমকি। ইবন কাসীরও তাঁর ব্যাখ্যা শুরু করেন একইভাবে। আল্লাহ এখানে এই দুরাচারকে হুমকি দিচ্ছেন। তাকে তিনি দুনিয়ার নিয়ামত দিয়েছিলেন, অথচ সে নিয়ামতের নাশুকরি করেছে, তার জবাবে আল্লাহর আয়াত অস্বীকার করেছে, আর সেই আয়াত নিয়ে মিথ্যা রটিয়েছে। এ পাঠে বাক্যটি লোকটির দিকে ফেরানো। এর জোর এখানে: বিষয়টা কে নিজের হাতে নিলেন। এখন থেকে তার মোকাবিলা সরাসরি আল্লাহর সঙ্গে।"
          },
          {
            "en": "At-Tabari hears the same words as addressed to the Prophet ﷺ, and paraphrases them as a handing over: kil, ya Muhammad, entrust to Me, O Muhammad, the affair of the one I created alone in his mother's womb. Al-Muyassar likewise begins, let Me be, O Messenger, with the one I created. Al-Qurtubi records a further reading from a group who take wahidan to refer to Allah, one sense of which is: leave Me alone with him, for I will take vengeance on him for you, sufficing you in place of anyone else who might avenge you.",
            "bn": "তাবারী একই কথা শোনেন নবী ﷺ-এর প্রতি সম্বোধন হিসেবে, আর তার ব্যাখ্যা করেন দায়ভার সঁপে দেওয়ার ভাষায়: কিল ইয়া মুহাম্মাদ, হে মুহাম্মাদ, যাকে আমি মায়ের পেটে একা সৃষ্টি করেছি, তার ব্যাপারটা আমার উপর ছেড়ে দাও। মুয়াসসারও শুরু করে এভাবে: হে রাসূল, আমাকে থাকতে দাও তার সঙ্গে, যাকে আমি সৃষ্টি করেছি। কুরতুবী আরেক দলের পাঠ উল্লেখ করেন, যারা ওহিদা শব্দটিকে আল্লাহর দিকে ফেরান। তার এক অর্থ: তার সঙ্গে আমাকে একা থাকতে দাও। তোমার হয়ে আমিই তার থেকে প্রতিশোধ নেব, আর কোনো প্রতিশোধ নেওয়ার লোকের দরকার তোমার হবে না।"
          },
          {
            "en": "None of the commentaries consulted here sets the two readings against each other, and the sentence can carry both at once: a threat to the man, a release for the Messenger he harmed. Ma'arif al-Qur'an, on 74:7, says the Prophet ﷺ was told to be patient because he would be opposed and persecuted for his call. The Qur'an uses the same form elsewhere: leave Me with the deniers, the people of ease (73:11), and leave Me with whoever denies this discourse (68:44). Each time, it is the denied Messenger who is told to step back.",
            "bn": "যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এই দুই পাঠকে মুখোমুখি দাঁড় করায় না। বাক্যটি দুটো একসঙ্গে বহন করতে পারে। লোকটির জন্য হুমকি, আর যাঁকে সে কষ্ট দিত তাঁর জন্য ভার থেকে মুক্তি। মাআরিফুল কুরআন ৭৪:৭ আয়াতের আলোচনায় বলে, নবী ﷺ-কে ধৈর্যের নির্দেশ দেওয়া হয়েছিল, কারণ দাওয়াতের জন্য তাঁকে বিরোধিতা আর নির্যাতনের মুখে পড়তে হবে। কুরআন অন্যত্রও এই ধরন ব্যবহার করেছে: আমাকে ছেড়ে দাও অস্বীকারকারীদের সঙ্গে, যারা সচ্ছলতায় আছে (৭৩:১১)। আর: যে এই বাণী অস্বীকার করে, তার সঙ্গে আমাকে ছেড়ে দাও (৬৮:৪৪)। প্রতিবারই যাঁকে সরে দাঁড়াতে বলা হয়, তিনিই সেই মানুষ যাঁকে অস্বীকার করা হচ্ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name the Sources Give",
          "bn": "তাফসীরে যে নাম আসে"
        },
        "p": [
          {
            "en": "The verse names no one. Every commentary consulted for it names the same man: al-Walid ibn al-Mughira, whom at-Tabari, al-Qurtubi, al-Baghawi and the English Ibn Kathir all call al-Makhzumi, of the clan of Makhzum. Al-Qurtubi states it as the position of the commentators as a body. As-Sa'di says these verses came down about al-Walid, the opponent of the truth who came out openly in war and hostility against Allah and His Messenger. Al-Muyassar says the one intended by this threat is al-Walid, and the English Ibn Kathir adds that he was one of the chiefs of Quraysh.",
            "bn": "আয়াতে কারও নাম নেই। কিন্তু এ আয়াতের জন্য যত তাফসীর আনা হয়েছে, সবগুলো একই মানুষের নাম বলে: ওয়ালীদ ইবনুল মুগীরা। তাবারী, কুরতুবী, বাগাভী আর ইংরেজি ইবন কাসীর তাকে মাখযূমী বলেন, অর্থাৎ মাখযূম গোত্রের লোক। কুরতুবী এটাকে মুফাসসিরদের সম্মিলিত মত হিসেবে তুলে ধরেন। সা'দী বলেন, এ আয়াতগুলো নাজিল হয়েছে ওয়ালীদ সম্পর্কে, যে ছিল সত্যের বিরোধী, আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে খোলাখুলি যুদ্ধ আর শত্রুতায় নেমেছিল। মুয়াসসার বলে, এই হুমকির লক্ষ্য ওয়ালীদ। ইংরেজি ইবন কাসীর যোগ করেন, সে ছিল কুরাইশের নেতাদের একজন।"
          },
          {
            "en": "At-Tabari introduces the identification with dhukira, it has been mentioned, and then gives his reports. Mujahid, Qatada, Ibn Zayd and ad-Dahhak each name al-Walid, Ibn Zayd for the whole passage from this verse to I will burn him in Saqar (74:26). None of the sources consulted here gives a different name, so there is no rival identification to keep. Al-Qurtubi adds why one man is singled out when all people are created as he was: because he stood apart in denying the favour he received and in harming the Messenger ﷺ.",
            "bn": "তাবারী এই পরিচয় শুরু করেন যুকিরা শব্দে, অর্থাৎ বলা হয়ে থাকে। তারপর বর্ণনাগুলো আনেন। মুজাহিদ, কাতাদা, ইবন যায়দ আর দাহহাক প্রত্যেকে ওয়ালীদের নাম বলেন। ইবন যায়দের মতে এ আয়াত থেকে শুরু করে 'আমি তাকে সাকারে দগ্ধ করব' (৭৪:২৬) পর্যন্ত পুরো অংশটাই তার সম্পর্কে। আনা তাফসীরগুলোর কোনোটিতে অন্য কারও নাম নেই, তাই রেখে দেওয়ার মতো ভিন্ন কোনো পরিচয়ও নেই। কুরতুবী আরেকটি কথা যোগ করেন। সব মানুষই তো তার মতো করে সৃষ্টি হয়েছে, তবু একজনকে আলাদা করে বলা হলো কেন? কারণ পাওয়া নিয়ামতের নাশুকরি আর রাসূল ﷺ-কে কষ্ট দেওয়ায় সে ছিল সবার চেয়ে আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports of the Occasion",
          "bn": "নাজিলের প্রেক্ষাপট: দুটি বর্ণনা"
        },
        "p": [
          {
            "en": "At-Tabari carries a report with its chain written out: Muhammad ibn Ishaq, from Muhammad ibn Abi Muhammad, client of Zayd, from Sa'id ibn Jubayr or 'Ikrima, from Ibn 'Abbas. The or is in the chain itself; the narrator was unsure which of the two he heard it from. The report says Allah revealed concerning al-Walid ibn al-Mughira this verse, and also His words, so by your Lord, We will surely question them all (15:92), to the end of that passage. At-Tabari does not grade the chain, and none of the other commentaries consulted here does either.",
            "bn": "তাবারী একটি বর্ণনা এনেছেন পুরো সনদসহ: মুহাম্মাদ ইবন ইসহাক, তিনি যায়দের মাওলা মুহাম্মাদ ইবন আবী মুহাম্মাদ থেকে, তিনি সাঈদ ইবন জুবাইর অথবা ইকরিমা থেকে, তাঁরা ইবন আব্বাস (রাঃ) থেকে। এই 'অথবা' সনদের ভেতরেই আছে। দুজনের কার কাছ থেকে শুনেছেন, বর্ণনাকারী নিশ্চিত ছিলেন না। বর্ণনায় আছে, ওয়ালীদ ইবনুল মুগীরা সম্পর্কে আল্লাহ এ আয়াত নাজিল করেছেন। সঙ্গে নাজিল করেছেন এই কথাও: তোমার রবের কসম, আমি অবশ্যই তাদের সবাইকে জিজ্ঞাসা করব (১৫:৯২), সে অংশের শেষ পর্যন্ত। তাবারী সনদটির মান নির্ণয় করেননি। আনা অন্য তাফসীরগুলোও করেনি।"
          },
          {
            "en": "The English Ibn Kathir gives a longer story, as one of the narrations, from al-'Awfi from Ibn 'Abbas: al-Walid visited Abu Bakr and asked about the Qur'an, spoke well of it to Quraysh, and was then shamed by Abu Jahl into taking it back. So Allah revealed from this verse to it spares nothing and leaves nothing (74:28). What he said in the end belongs to 74:18 to 74:25. Ibn Kathir does not grade this chain. No commentary consulted here attaches a narration from the hadith collections to this verse, so none is quoted here.",
            "bn": "ইংরেজি ইবন কাসীর কয়েকটি বর্ণনার একটি হিসেবে আরও দীর্ঘ এক কাহিনি আনেন, আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে। ওয়ালীদ আবু বকর (রাঃ)-এর কাছে গিয়ে কুরআন সম্পর্কে জানতে চায়। তারপর কুরাইশের কাছে ফিরে কুরআনের প্রশংসা করে। পরে আবু জাহলের খোঁচায় লজ্জা পেয়ে সে কথা ফিরিয়ে নেয়। তখন আল্লাহ এ আয়াত থেকে 'তা কিছুই বাকি রাখে না, কিছুই ছাড়ে না' (৭৪:২৮) পর্যন্ত নাজিল করেন। শেষে সে কী বলেছিল, সে আলোচনা ৭৪:১৮ থেকে ৭৪:২৫ আয়াতের। ইবন কাসীর এ সনদেরও মান বলেননি। আনা কোনো তাফসীর এ আয়াতের সঙ্গে হাদিসগ্রন্থের কোনো বর্ণনা জোড়েনি, তাই এখানে কোনো হাদিস উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of the Womb Empty-Handed",
          "bn": "মায়ের পেট থেকে খালি হাতে"
        },
        "p": [
          {
            "en": "The reading most of the sources consulted here give first takes wahidan as the man's state at his creation. Mujahid, in at-Tabari: I created him alone, with no wealth and no child with him. Qatada, also in at-Tabari: Allah brought him out of his mother's womb alone, with no wealth and no child, then provided him with wealth and children, riches and increase. At-Tabari's own paraphrase uses the same picture, and al-Qurtubi explains the grammar behind it: wahidan describes the unspoken him, the one created, and he names this first view as Mujahid's.",
            "bn": "আনা তাফসীরগুলোর বেশিরভাগ প্রথমে যে অর্থ দেয়, তাতে ওহিদা হলো সৃষ্টির সময় লোকটির অবস্থা। তাবারীতে মুজাহিদ বলেন: আমি তাকে একা সৃষ্টি করেছি, তার সঙ্গে না ছিল সম্পদ, না সন্তান। তাবারীতেই কাতাদা বলেন: আল্লাহ তাকে মায়ের পেট থেকে বের করেছেন একা, সম্পদ নেই, সন্তান নেই। তারপর তাকে দিয়েছেন ধন আর সন্তান, প্রাচুর্য আর বৃদ্ধি। তাবারীর নিজের ব্যাখ্যাতেও একই ছবি। কুরতুবী এর পেছনের ব্যাকরণ খুলে বলেন। ওহিদা বর্ণনা করছে উহ্য 'তাকে', অর্থাৎ যাকে সৃষ্টি করা হয়েছে। এই প্রথম মতটিকে তিনি মুজাহিদের মত বলে উল্লেখ করেন।"
          },
          {
            "en": "Ibn Kathir frames the verse as Allah counting His favours against the man: he came out of his mother's womb alone, without wealth or child, and then Allah provided for him. Al-Baghawi and al-Muyassar both say wahidan faridan, alone and single, with no wealth and no child. As-Sa'di widens the emptiness: alone, without wealth, without family, without anything else, and then I did not cease to make him grow and to raise him. The gifts themselves, wealth spread wide and sons at his side, are the next three verses (74:12 to 74:14).",
            "bn": "ইবন কাসীর আয়াতটিকে দেখেন এভাবে: আল্লাহ লোকটির সামনে নিজের দেওয়া নিয়ামতগুলো গুনে দেখাচ্ছেন। সে মায়ের পেট থেকে বেরিয়েছিল একা, সম্পদ বা সন্তান ছাড়া, তারপর আল্লাহ তাকে রিজিক দিয়েছেন। বাগাভী আর মুয়াসসার দুজনেই বলেন ওহিদান ফারীদা, একা ও নিঃসঙ্গ, না সম্পদ, না সন্তান। সা'দী শূন্যতার পরিধি আরও বাড়ান: একা, সম্পদ নেই, পরিবার নেই, আর কিছুই নেই। তারপর আমি তাকে ক্রমাগত বাড়িয়ে তুলেছি, লালন করেছি। দানগুলোর কথা আসছে পরের তিনটি আয়াতে (৭৪:১২ থেকে ৭৪:১৪): বিস্তৃত সম্পদ, আর পাশে থাকা ছেলেরা।"
          },
          {
            "en": "One line in at-Tabari keeps this reading from becoming a fact about one man only. Mujahid, in a second report, says the verse came down about al-Walid, and then adds: wa-kadhalika al-khalqu kulluhum, and so are all of creation. Al-Qurtubi makes the same point: people were all created as he was. The description in wahidan fits every reader of the verse. What singles out its subject is what he did with what came after. The verse invites a reader to set his own possessions against the morning he was born and see how much of them is a gift.",
            "bn": "তাবারীর একটি লাইন এই অর্থকে শুধু এক ব্যক্তির ঘটনা হয়ে থাকতে দেয় না। আরেক বর্ণনায় মুজাহিদ বলেন, আয়াতটি ওয়ালীদ সম্পর্কে নাজিল হয়েছে। তারপর যোগ করেন: ওয়া কাযালিকাল খালকু কুল্লুহুম, আর সব সৃষ্টিই এমন। কুরতুবীও একই কথা বলেন: সব মানুষ তার মতো করেই সৃষ্টি হয়েছে। ওহিদা শব্দের এই বর্ণনা আয়াতের প্রত্যেক পাঠকের বেলায় খাটে। আয়াতের লক্ষ্য যে মানুষটি, তাকে আলাদা করেছে পরে পাওয়া জিনিস নিয়ে তার আচরণ। আয়াতটি পাঠককে ডাকে: জন্মের সেই সকালের পাশে নিজের সম্পদ রেখে দেখুন, এর কতটা আসলে দান।"
          }
        ]
      },
      {
        "h": {
          "en": "Alone Belongs to the Creator",
          "bn": "যখন 'একা' স্রষ্টার বিশেষণ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a second grammar, from a group who make wahidan describe the speaker, the I in khalaqtu, rather than the man. He gives two meanings for it. The first: leave Me alone with him, for I will avenge you on him in place of every other avenger. The second: I alone created him, none shared his creation with Me, so I will destroy him and need no helper in destroying him. On this reading the word alone looks away from the man's poverty at birth and towards the Creator who answers for him alone.",
            "bn": "কুরতুবী আরেকটি ব্যাকরণগত পাঠ উল্লেখ করেন। এক দলের মতে ওহিদা বর্ণনা করছে বক্তাকে, খালাকতু শব্দের 'আমি'-কে, লোকটিকে নয়। এর দুটি অর্থ তিনি দেন। প্রথমটি: তার সঙ্গে আমাকে একা থাকতে দাও। অন্য সব প্রতিশোধ নেওয়ার লোকের বদলে আমিই তোমার হয়ে তার থেকে প্রতিশোধ নেব। দ্বিতীয়টি: তাকে আমি একাই সৃষ্টি করেছি, তার সৃষ্টিতে কেউ আমার শরীক ছিল না। তাই তাকে আমিই ধ্বংস করব, এ কাজে কোনো সাহায্যকারীর দরকার আমার নেই। এ পাঠে 'একা' শব্দের দৃষ্টি জন্মের সময় লোকটির নিঃস্বতা থেকে সরে যায় সেই স্রষ্টার দিকে, যিনি একাই তার হিসাব নেবেন।"
          },
          {
            "en": "He then adds a view introduced with qila, it has been said: the word is meant to show the man that he will be raised alone, just as he was created alone. That thought has a plain echo elsewhere in the Qur'an: you have come to Us singly, as We created you the first time, and you have left behind what We bestowed on you (6:94). Al-Qurtubi sets out all these readings without declaring one of them the only correct one, and the texts consulted here give a reader no ground to choose among them.",
            "bn": "তারপর তিনি কীলা, অর্থাৎ 'বলা হয়েছে' শব্দে আরেকটি মত আনেন: শব্দটি লোকটিকে বোঝাতে চায় যে তাকে যেমন একা সৃষ্টি করা হয়েছে, তেমনি একাই আবার ওঠানো হবে। কুরআনের অন্য জায়গায় এ ভাবনার স্পষ্ট প্রতিধ্বনি আছে: তোমরা আমার কাছে এসেছ একা একা, যেভাবে প্রথমবার তোমাদের সৃষ্টি করেছিলাম। আর যা কিছু তোমাদের দিয়েছিলাম, সব পেছনে ফেলে এসেছ (৬:৯৪)। কুরতুবী এই সব পাঠ পাশাপাশি সাজিয়েছেন, কোনোটিকে একমাত্র সঠিক বলে ঘোষণা করেননি। আনা তাফসীরগুলো থেকেও এদের মধ্যে বেছে নেওয়ার কোনো ভিত্তি পাঠক পান না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Title He Gave Himself",
          "bn": "নিজের দেওয়া উপাধি"
        },
        "p": [
          {
            "en": "A third line of explanation reads wahidan as a name the man already carried. Al-Baghawi, right after naming al-Walid, says he was called al-Wahid, the unique one, among his people. Al-Qurtubi says the same and gives a report from Ibn 'Abbas: al-Walid used to say, I am al-Wahid son of al-Wahid; I have no equal among the Arabs, and my father al-Mughira had no equal. Al-Qurtubi then reads the verse with that boast in view: leave Me with the one I created, unique by his own claim. He adds that this does not mean Allah confirmed him as unique; the word repeats the man's claim without endorsing it.",
            "bn": "ব্যাখ্যার তৃতীয় ধারা ওহিদাকে পড়ে এমন এক নাম হিসেবে, যা লোকটি আগে থেকেই বহন করত। বাগাভী ওয়ালীদের নাম বলার পরপরই জানান, নিজের সম্প্রদায়ে সে আল-ওহিদ নামে পরিচিত ছিল, অর্থাৎ অতুলনীয়। কুরতুবীও একই কথা বলেন, আর ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন। ওয়ালীদ বলত: আমি অতুলনীয়, অতুলনীয়ের ছেলে। আরবে আমার কোনো জুড়ি নেই, আমার বাবা মুগীরারও কোনো জুড়ি ছিল না। কুরতুবী তারপর এই অহংকারকে সামনে রেখে আয়াতটি পড়েন: ছেড়ে দাও আমাকে তার সঙ্গে, যাকে আমি সৃষ্টি করেছি, যে নিজের দাবিতে অতুলনীয়। তিনি সাবধানে যোগ করেন, এর মানে এই নয় যে আল্লাহ তাকে অতুলনীয় বলে সত্যায়ন করেছেন। শব্দটি লোকটির দাবিই আওড়াচ্ছে, তাতে সায় দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Conduct, Not a Target List",
          "bn": "নিন্দা আচরণের, তালিকা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes one man of the Prophet's own time, and what the text says of him. It licenses nothing against any living person or community, and it gives no one the right to name a modern al-Walid and pass sentence on him. The verse itself keeps that role for Allah: leave Me with him. A reader who takes up the judgement has stepped into a place that, on at-Tabari's reading, even the Prophet ﷺ was told to leave to Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর সমকালের একজন মানুষের বর্ণনা দেয়, আর তার সম্পর্কে পাঠ্যে যা আছে, শুধু তা-ই বলে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজকের কাউকে ওয়ালীদ বলে চিহ্নিত করে তার উপর রায় দেওয়ার অধিকারও কাউকে দেয় না। সে ভার আয়াত নিজেই আল্লাহর জন্য রেখে দিয়েছে: তাকে আমার হাতে ছেড়ে দাও। যে পাঠক নিজেই বিচারকের আসনে বসে, সে এমন জায়গায় পা রাখে, যা তাবারীর পাঠে স্বয়ং নবী ﷺ-কেও আল্লাহর হাতে ছেড়ে দিতে বলা হয়েছিল।"
          },
          {
            "en": "Where the commentators widen the verse, they widen it to a kind of conduct. As-Sa'di says Allah censured this man as He censured no other, and that this is the recompense of everyone who opposes the truth and casts it aside: disgrace in this world, and the punishment of the Hereafter is more disgraceful still. Al-Muyassar closes with the same sentence. Ma'arif al-Qur'an says the weight of his punishment will match the weight of his sins. Each is a warning about a deed, not a label for a people.",
            "bn": "তাফসীরকারেরা যেখানে আয়াতের পরিধি বাড়ান, বাড়ান এক ধরনের আচরণের দিকে। সা'দী বলেন, আল্লাহ এই লোকটির যে নিন্দা করেছেন, তেমন নিন্দা আর কারও করেননি। আর যে-ই সত্যের বিরোধিতা করে, সত্যকে ছুড়ে ফেলে, তার প্রতিফল এটাই: দুনিয়াতে লাঞ্ছনা, আর আখিরাতের শাস্তি আরও বেশি লাঞ্ছনার। মুয়াসসারও শেষ করে ঠিক এই কথায়। মাআরিফুল কুরআন বলে, তার শাস্তির ভার হবে তার গুনাহের ভারের সমান। প্রতিটি কথাই একটি কাজ সম্পর্কে সতর্কবাণী, কোনো জনগোষ্ঠীর গায়ে লাগানো তকমা নয়।"
          },
          {
            "en": "What remains for the reader comes in two parts. The first fits everyone, as Mujahid said: each of us came out alone, with nothing, and all that followed was given. The second is for anyone opposed for holding to the truth: the matter can be handed over, as at-Tabari reads the Prophet ﷺ being told to hand it over, and patience kept for his Lord. The verses that follow, on what he was given and what he wanted next, and on how he weighed his verdict on the Qur'an, carry this man's story further.",
            "bn": "পাঠকের জন্য যা থাকে, তার দুটি অংশ। প্রথমটি সবার বেলায় খাটে, যেমন মুজাহিদ বলেছেন। আমরা প্রত্যেকে বেরিয়েছি একা, কিছু না নিয়ে, আর পরে যা এসেছে সবই দান। দ্বিতীয়টি তার জন্য, যে সত্য আঁকড়ে থাকার কারণে বিরোধিতার মুখে পড়ে। বিষয়টা আল্লাহর হাতে তুলে দেওয়া যায়, যেমন তাবারীর পাঠে নবী ﷺ-কে তুলে দিতে বলা হয়েছে, আর ধৈর্য ধরা যায় নিজের রবের জন্য। পরের আয়াতগুলো এই মানুষটির কাহিনি আরও এগিয়ে নেয়। সেখানে আসে সে কী পেয়েছিল, আরও কী চাইত, আর কুরআন নিয়ে তার রায় সে কীভাবে মেপে বের করেছিল।"
          }
        ]
      }
    ]
  },
  "74:12": {
    "sections": [
      {
        "h": {
          "en": "The Verb Before the Wealth",
          "bn": "সম্পদের আগে দাতার কথা"
        },
        "p": [
          {
            "en": "Wa ja'altu lahu malan mamdudan: and I made for him wealth stretched wide. The verse is four Arabic words long, and the first word after the and is a verb with Allah as its subject. It continues a sentence that began in 74:11, leave Me with him whom I created alone, and the speaker does not change: khalaqtu, I created, then ja'altu, I made, and in 74:14 mahhadtu, I smoothed. The man is never the subject of these verbs. He appears only as the person for whom, lahu.",
            "bn": "ওয়া জাআলতু লাহু মালাম মামদূদা: আর আমি তার জন্য বানিয়ে দিয়েছি বিস্তৃত সম্পদ। আরবিতে আয়াতটি মাত্র চারটি শব্দের, আর ‘ওয়া’-র পরের প্রথম শব্দটিই এমন ক্রিয়া, যার কর্তা আল্লাহ। কথাটা শুরু হয়েছিল ৭৪:১১ আয়াতে: আমাকে ছেড়ে দাও তার সঙ্গে, যাকে আমি একা সৃষ্টি করেছি। বক্তা বদলায় না। প্রথমে খালাকতু, আমি সৃষ্টি করেছি; তারপর জাআলতু, আমি বানিয়ে দিয়েছি; ৭৪:১৪ আয়াতে মাহহাদতু, আমি সুগম করেছি। লোকটি এসব ক্রিয়ার কোনোটিরই কর্তা নয়। সে আছে শুধু ‘লাহু’ শব্দে, যার জন্য দেওয়া হয়েছে।"
          },
          {
            "en": "Al-Muyassar runs the two verses together in one sentence, and the contrast sits inside its wording. Allah created him in his mother's womb alone, la mala lahu wa la walad, with no wealth of his own and no child, and then made for him wealth spread out and broad. The same small phrase, wealth for him, is first denied and then granted, and both times Allah is the one speaking. Al-Muyassar, Ma'arif al-Qur'an and the English Ibn Kathir name the man as al-Walid ibn al-Mughira; who he was is taken up at 74:11.",
            "bn": "মুয়াসসার দুটি আয়াত একটি বাক্যে জুড়ে পড়ে, আর বৈপরীত্যটা লুকিয়ে আছে তার শব্দেই। আল্লাহ তাকে মায়ের পেটে একা সৃষ্টি করেছেন, ‘লা মালা লাহু ওয়ালা ওয়ালাদ’, তার নিজের কোনো সম্পদ ছিল না, সন্তানও না। তারপর তিনি তার জন্য বানিয়ে দিলেন ছড়ানো, প্রশস্ত সম্পদ। ‘তার সম্পদ’ কথাটা প্রথমে না-বাচক, পরে দেওয়া, আর দুবারই কথা বলছেন আল্লাহ। মুয়াসসার, মাআরিফুল কুরআন আর ইবন কাসীরের ইংরেজি সংক্ষেপ লোকটির নাম বলে ওয়ালীদ ইবন মুগীরা। সে কে ছিল, সে আলোচনা ৭৪:১১ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Conferred, Then Claimed",
          "bn": "দেওয়া জিনিস, নিজের দাবি"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses ja'altu with two verbs: khawwaltuhu wa a'taytuhu, I conferred it on him and gave it to him. The first of these is a Qur'anic word in its own right. In 6:94 those who come back to Allah alone, as He created them the first time, are told that they have left behind them ma khawwalnakum, what We conferred on you. The gloss ties the gift in this verse to the gift in that verse, and the second verse says where every such gift ends up: behind the back of whoever received it.",
            "bn": "কুরতুবী ‘জাআলতু’-র ব্যাখ্যা দেন দুটি ক্রিয়া দিয়ে: খাওয়ালতুহু ওয়া আ'তাইতুহু, আমি তাকে তা অর্পণ করেছি এবং দিয়েছি। প্রথম শব্দটি কুরআনেরই শব্দ। ৬:৯৪ আয়াতে যারা আল্লাহর কাছে একা ফিরে আসে, যেভাবে তিনি প্রথমবার তাদের সৃষ্টি করেছিলেন, তাদের বলা হয়: তোমরা পেছনে ফেলে এসেছ ‘মা খাওয়ালনাকুম’, যা আমি তোমাদের অর্পণ করেছিলাম। কুরতুবীর এই ব্যাখ্যা এ আয়াতের দানকে ওই আয়াতের দানের সঙ্গে বেঁধে দেয়। আর ওই আয়াতই জানিয়ে দেয়, এমন প্রতিটি দান শেষে কোথায় পড়ে থাকে: যে পেয়েছিল, তার পিঠের পেছনে।"
          },
          {
            "en": "The same verb appears twice in surah az-Zumar, each time at the moment a gift arrives. In 39:8, when He confers on man a blessing from Himself, the man forgets the One he had been calling on before. In 39:49, when We confer on him a blessing from Us, he says, I was only given it because of knowledge, and the reply comes: rather, it is a trial. Qarun says nearly the same words of his treasures in 28:78. Each time the gift arrives under Allah's verb and is retold under the receiver's.",
            "bn": "সূরা যুমারে একই ক্রিয়া এসেছে দুবার, দুবারই ঠিক দান আসার মুহূর্তে। ৩৯:৮ আয়াতে আল্লাহ যখন মানুষকে নিজের পক্ষ থেকে নিয়ামত অর্পণ করেন, তখন সে ভুলে যায়, আগে কাকে ডাকছিল। ৩৯:৪৯ আয়াতে নিয়ামত পেয়ে সে বলে, আমাকে তো এটা দেওয়া হয়েছে আমার জ্ঞানের জোরে। জবাব আসে: বরং এটা পরীক্ষা। কারূনও ২৮:৭৮ আয়াতে নিজের ধনভান্ডার নিয়ে প্রায় একই কথা বলে। প্রতিবার দান আসে আল্লাহর ক্রিয়ায়, আর গ্রহীতা গল্পটা আবার বলে নিজের ক্রিয়ায়।"
          },
          {
            "en": "This verse tells the story the other way round before the receiver can retell it. In the reports carried under the later verses, which the English Ibn Kathir and Ma'arif al-Qur'an give and which 74:23 discusses, the man answers a taunt by pointing to how much more wealth he had than his people. Here the Speaker tells that same wealth back in the first person: I made it, for him. Whatever its holder said about it afterwards, the verse has already said who made it his.",
            "bn": "এ আয়াত গ্রহীতার আগেই গল্পটা উল্টো দিক থেকে বলে দেয়। পরের আয়াতগুলোর আলোচনায় ইবন কাসীরের ইংরেজি সংক্ষেপ আর মাআরিফুল কুরআন যে বর্ণনা আনে, আর ৭৪:২৩ আয়াতে যার আলোচনা আছে, তাতে লোকটি এক খোঁটার জবাব দেয় এই বলে যে, তার সম্পদ তার গোত্রের লোকদের চেয়ে অনেক বেশি। এখানে সেই সম্পদের কথাই বক্তা বলছেন নিজের মুখে: আমি বানিয়ে দিয়েছি, তার জন্য। পরে মালিক এ নিয়ে যা-ই বলুক, কে তাকে এর মালিক বানিয়েছেন, আয়াত তা আগেই বলে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Much, Broad, Spread Out",
          "bn": "অনেক, প্রশস্ত, ছড়ানো"
        },
        "p": [
          {
            "en": "What does mamdud add to mal? Most of the commentators answer with a word or two. As-Sa'di and al-Baghawi both say kathiran, much. Ibn Kathir says wasi'an kathiran, broad and much, which his English abridgement renders vast and abundant. Al-Muyassar says mabsutan wasi'an, spread out and broad. The participle comes from madda, to stretch or extend, and these glosses keep its sense of reach: wealth that goes outward and covers ground, not wealth described by a single number.",
            "bn": "‘মাল’ শব্দের সঙ্গে ‘মামদূদ’ কী যোগ করে? বেশির ভাগ তাফসীরকার এর জবাব দেন এক-দুই শব্দে। সা'দী আর বাগাভী দুজনেই বলেন কাসীরান, অনেক। ইবন কাসীর বলেন ওয়াসিআন কাসীরান, প্রশস্ত ও অনেক; তাঁর ইংরেজি সংক্ষেপে এর অনুবাদ বিশাল ও প্রচুর। মুয়াসসার বলে মাবসূতান ওয়াসিআন, ছড়ানো ও প্রশস্ত। শব্দটি এসেছে ‘মাদ্দা’ থেকে, যার অর্থ টেনে লম্বা করা, প্রসারিত করা। এসব ব্যাখ্যায় সেই বিস্তারের ভাবটা রয়ে যায়। এ সম্পদ বাইরের দিকে ছড়িয়ে জায়গা জুড়ে থাকে, কোনো একটা সংখ্যায় তাকে আটকানো যায় না।"
          },
          {
            "en": "At-Tabari gives the fullest account of the word, and he gives it at the end of a long run of reports. Having set out what each earlier authority said the wealth was, he states his own position: the right thing to say about it is what Allah said, and it is al-kathir al-mamdud, the much and the stretched out, 'adaduhu aw misahatuhu, in its count or in its area. On his reading the word can stretch along either line, the number of things owned or the spread of land, and the verse does not need to choose between them.",
            "bn": "শব্দটির সবচেয়ে পূর্ণ ব্যাখ্যা দেন তাবারী, আর তা দেন অনেকগুলো বর্ণনার শেষে। আগের আলেমরা এ সম্পদকে কে কী বলেছেন, তা সাজিয়ে দেওয়ার পর তিনি নিজের মত জানান: এ বিষয়ে সঠিক কথা হলো তা-ই বলা, যা আল্লাহ বলেছেন। তা হলো আল-কাসীর আল-মামদূদ, অনেক ও বিস্তৃত, ‘আদাদুহু আও মিসাহাতুহু’, গুনতিতে অথবা আয়তনে। তাঁর পাঠে শব্দটি দুই দিকেই প্রসারিত হতে পারে: মালিকানার জিনিসের সংখ্যায়, অথবা জমির বিস্তারে। আয়াতের এ দুয়ের মধ্যে কোনো একটা বেছে নেওয়ার দরকার পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Wealth That Keeps Returning",
          "bn": "যে সম্পদ বারবার ফিরে আসে"
        },
        "p": [
          {
            "en": "A second line of explanation hears mamdud as stretched in time rather than in space. Al-Qurtubi quotes al-Qushayri, who calls it al-azhar, the more evident reading: a reference to wealth whose provision does not cut off but comes in succession, like crops, udders and trade. Al-Baghawi gives the same three examples under qila, it has been said: wealth that is extended by growth, like crops, udders and trade. Both name what renews itself, the harvest that returns, the milk that comes each day, the goods that turn over.",
            "bn": "আরেক ধারার ব্যাখ্যা ‘মামদূদ’-কে বোঝে স্থানে নয়, সময়ে প্রসারিত হিসেবে। কুরতুবী উদ্ধৃত করেন কুশাইরীকে, যিনি একে বলেন ‘আল-আযহার’, বেশি স্পষ্ট পাঠ। তাঁর মতে এর ইঙ্গিত এমন সম্পদের দিকে, যার রিজিক থেমে যায় না, একের পর এক আসতেই থাকে, যেমন ফসল, দুধেল পশু আর ব্যবসা। বাগাভী ‘কীলা’, বলা হয়েছে, কথাটি দিয়ে একই তিনটি উদাহরণ দেন: এমন সম্পদ, যা বৃদ্ধির মধ্য দিয়ে বাড়তে থাকে, যেমন ফসল, দুধেল পশু আর ব্যবসা। দুজনেই এমন জিনিসের নাম করেন, যা নিজে নিজে নতুন হয়: যে ফসল ফিরে আসে, যে দুধ রোজ আসে, যে পণ্য হাত বদলে আবার ফেরে।"
          },
          {
            "en": "Several of the reports fit this reading. At-Tabari carries 'Umar (RA), by way of 'Ata', as saying ghallat shahrin bi-shahr, income month after month. He gives it through four chains, and in two of them the narrator from 'Ata' did not say from 'Umar, so in those the words stop at 'Ata'. Al-Qurtubi gives the same words from 'Umar without a chain, and al-Baghawi with only qila. Muqatil's report, in al-Qurtubi, is of a garden whose yield never stopped, winter or summer; al-Baghawi places that garden at Ta'if.",
            "bn": "কয়েকটি বর্ণনা এই পাঠের সঙ্গে মিলে যায়। তাবারী আতার সূত্রে উমর (রাঃ)-এর কথা আনেন: গাল্লাতু শাহরিন বিশাহর, মাসের পর মাস আয়। বর্ণনাটি তিনি দেন চারটি সনদে। তার দুটিতে আতা থেকে যিনি বর্ণনা করেছেন, তিনি ‘উমর থেকে’ কথাটি বলেননি, ফলে সেখানে কথাটা আতাতেই থেমে যায়। কুরতুবী একই কথা উমর (রাঃ)-এর নামে আনেন সনদ ছাড়া, আর বাগাভী আনেন শুধু ‘কীলা’ বলে। কুরতুবীতে মুকাতিলের বর্ণনা এমন এক বাগানের, যার ফলন শীতে বা গ্রীষ্মে কখনো থামত না। বাগাভী সেই বাগানকে রাখেন তাইফে।"
          },
          {
            "en": "Ma'arif al-Qur'an goes further and says it is agreed that his fields and gardens yielded in every season. None of the Arabic commentaries consulted here states such an agreement; al-Qurtubi and al-Baghawi give the year-round garden as Muqatil's report. On either account the picture is of a gift that did not arrive once and stop, but kept arriving, so that each harvest was the verb ja'altu taking effect again.",
            "bn": "মাআরিফুল কুরআন আরও এগিয়ে বলে, এ বিষয়ে সবাই একমত যে তার খেত আর বাগানে সব মৌসুমে ফসল আসত। এখানে দেখা আরবি তাফসীরগুলোর কোনোটিতে এমন ঐকমত্যের কথা নেই। কুরতুবী আর বাগাভী সারা বছরের বাগানের কথা আনেন মুকাতিলের বর্ণনা হিসেবে। যে বর্ণনাই ধরা হোক, ছবিটা একই: দানটা একবার এসে থেমে যায়নি, আসতেই থেকেছে। প্রতিটি ফসল যেন ‘জাআলতু’ ক্রিয়াটিরই নতুন করে কার্যকর হওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thousand, or a Million",
          "bn": "এক হাজার, নাকি দশ লাখ"
        },
        "p": [
          {
            "en": "Then come the figures, and they do not agree. At-Tabari opens by saying that the people of interpretation differed over this wealth, what it was and how much it came to. Mujahid and Sa'id ibn Jubayr, in his reports, say 1,000 dinars. Al-Qurtubi gives Mujahid's figure as an income of 1,000 dinars, and adds that Sa'id ibn Jubayr and Ibn 'Abbas said the same. Sufyan, in at-Tabari, says 4,000 dinars, and prefaces it with balaghani, it has reached me, passing on what he heard rather than claiming to know.",
            "bn": "এরপর আসে সংখ্যার কথা, আর সংখ্যাগুলো মেলে না। তাবারী শুরুতেই বলেন, এ সম্পদ কী ছিল আর তার পরিমাণ কত, তা নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। তাঁর বর্ণনায় মুজাহিদ আর সাঈদ ইবন জুবাইর বলেন, ১,০০০ দীনার। কুরতুবী মুজাহিদের সংখ্যাটা দেন ১,০০০ দীনার আয় হিসেবে, আর যোগ করেন, সাঈদ ইবন জুবাইর ও ইবন আব্বাস (রাঃ)-ও একই কথা বলেছেন। তাবারীতে সুফিয়ান বলেন ৪,০০০ দীনার। তবে শুরুতেই তিনি বলে নেন ‘বালাগানী’, আমার কাছে খবর পৌঁছেছে। অর্থাৎ তিনি শোনা কথা পৌঁছে দিচ্ছেন, নিজে জানার দাবি করছেন না।"
          },
          {
            "en": "Qatada appears with two figures. Al-Qurtubi has him say 6,000 dinars, and then, paired with Sufyan ath-Thawri, 4,000; al-Baghawi gives Qatada 4,000 only. Ath-Thawri is also reported, in both al-Qurtubi and al-Baghawi, as saying alf alf dinar, a thousand thousand, that is, a million dinars. Ma'arif al-Qur'an, in its English text, gives ath-Thawri's figure as a yearly income of ten million dinars. The two Arabic commentaries say a million; the difference cannot be settled from these texts, so both are reported here as each source gives them.",
            "bn": "কাতাদার নামে পাওয়া যায় দুটি সংখ্যা। কুরতুবীতে তিনি বলেন ৬,০০০ দীনার, আবার সুফিয়ান সাওরীর সঙ্গে মিলে বলেন ৪,০০০। বাগাভী কাতাদার নামে দেন শুধু ৪,০০০। কুরতুবী আর বাগাভী দুজনেই সাওরীর আরেকটি কথা আনেন: ‘আলফু আলফি দীনার’, হাজার হাজার, অর্থাৎ দশ লাখ দীনার। মাআরিফুল কুরআনের ইংরেজি পাঠে সাওরীর সংখ্যাটি এসেছে বছরে এক কোটি, অর্থাৎ ১০ মিলিয়ন দীনার আয় হিসেবে। দুই আরবি তাফসীরে আছে দশ লাখ। এই পাঠগুলো থেকে পার্থক্যটার মীমাংসা হয় না, তাই প্রতিটি উৎস যেভাবে দিয়েছে, দুটোই সেভাবে এখানে রাখা হলো।"
          },
          {
            "en": "Al-Baghawi adds a report from Ibn 'Abbas of 9,000 mithqal of silver. Ibn Kathir, in Arabic, lists 1,000 dinars, a hundred thousand dinars and land, each introduced with qila, and then adds that other things were said as well. The spread runs from 1,000 to a million, and one name, Ibn 'Abbas, stands behind three different descriptions across the sources. None of the commentators consulted here ranks these reports by the strength of their chains, and no ranking is attempted here either.",
            "bn": "বাগাভী ইবন আব্বাস (রাঃ)-এর আরেকটি বর্ণনা যোগ করেন: ৯,০০০ মিসকাল রুপা। ইবন কাসীর আরবিতে ‘কীলা’ বলে একে একে আনেন ১,০০০ দীনার, এক লাখ দীনার আর জমির কথা, তারপর বলেন, আরও কথাও বলা হয়েছে। সংখ্যার পরিসর তাই ১,০০০ থেকে দশ লাখ পর্যন্ত। আর একটি নাম, ইবন আব্বাস (রাঃ), বিভিন্ন উৎসে তিনটি ভিন্ন বর্ণনার পেছনে দাঁড়িয়ে আছে। এখানে দেখা তাফসীরকারদের কেউ সনদের জোর দিয়ে এ বর্ণনাগুলোর ক্রম ঠিক করেননি, এখানেও সে চেষ্টা করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Herds and Land Toward Ta'if",
          "bn": "তাইফের পথে পশুপাল আর জমি"
        },
        "p": [
          {
            "en": "Other reports describe the wealth by its kind rather than its sum. Al-Qurtubi gives Ibn 'Abbas as saying it was what al-Walid held between Makkah and Ta'if: camels, mares and livestock, gardens, and male and female slaves. Al-Baghawi has a similar list from 'Ata' from Ibn 'Abbas, between Makkah and Ta'if: camels, horses, livestock and sheep, many caravans, and male and female slaves. On this account the wealth was stretched in the plainest sense, laid out along the road between two towns.",
            "bn": "অন্য কিছু বর্ণনা সম্পদের বিবরণ দেয় মোট অঙ্কে নয়, তার ধরন দিয়ে। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: মক্কা আর তাইফের মাঝে ওয়ালীদের যা ছিল, তা-ই এ সম্পদ। উট, ঘোটকী আর গবাদি পশু, বাগান, দাস আর দাসী। বাগাভী আতার সূত্রে ইবন আব্বাস (রাঃ) থেকে প্রায় একই তালিকা দেন, মক্কা আর তাইফের মাঝে: উট, ঘোড়া, গবাদি পশু আর ছাগল-ভেড়া, অনেক কাফেলা, দাস আর দাসী। এ বর্ণনায় সম্পদ ছিল একেবারে আক্ষরিক অর্থেই প্রসারিত, দুই শহরের মাঝের পথজুড়ে ছড়ানো।"
          },
          {
            "en": "An-Nu'man ibn Salim, in at-Tabari, says simply: the land. Al-Qurtubi gives his words as land that was farmed, and Ibn Kathir has land he drew income from, under qila. Land is the most literal sense of stretched wealth, ground that extends. Yet at-Tabari, after listing dinars, land and monthly income, does not choose among them, and returns to the verse's own words: much and stretched, in count or in area. A reader can take each report as a picture of what mamdud may cover, without being asked to decide which was the fact.",
            "bn": "তাবারীতে নু'মান ইবন সালিম ছোট্ট করে বলেন: জমি। কুরতুবী তাঁর কথা আনেন চাষের জমি হিসেবে, আর ইবন কাসীর ‘কীলা’ বলে আনেন এমন জমির কথা, যা থেকে সে আয় করত। ‘প্রসারিত সম্পদ’-এর সবচেয়ে আক্ষরিক অর্থ জমিই, যে মাটি দূর পর্যন্ত বিছিয়ে থাকে। তবু তাবারী দীনার, জমি আর মাসিক আয়ের বর্ণনা সাজানোর পর এগুলোর কোনোটি বেছে নেন না। তিনি ফিরে যান আয়াতের নিজের শব্দে: অনেক ও বিস্তৃত, গুনতিতে অথবা আয়তনে। পাঠক প্রতিটি বর্ণনাকে নিতে পারেন ‘মামদূদ’ কতটা জুড়ে থাকতে পারে তার একেকটি ছবি হিসেবে। কোনটা আসল ঘটনা ছিল, সে রায় তাঁকে দিতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Does the Extending",
          "bn": "প্রসারিত করেন কে"
        },
        "p": [
          {
            "en": "Mamdud is a passive participle. It names wealth that has been stretched without saying, by itself, who stretched it, and the verb before it gives the answer. The same root, m-d-d, recurs in the Qur'an with Allah as its subject. In 17:20: to each, these and those, We extend, numiddu, from the gift of your Lord, and the gift of your Lord is never withheld. In 26:132 to 26:134, Hud (AS) tells his people to fear the One who extended to them, amaddakum, livestock and sons, gardens and springs.",
            "bn": "‘মামদূদ’ কর্মবাচ্য বিশেষণ। এমন সম্পদের নাম, যাকে প্রসারিত করা হয়েছে, কিন্তু কে করেছেন তা শব্দটি নিজে বলে না। উত্তর দেয় তার আগের ক্রিয়াপদ। একই ধাতু, ম-দ-দ, কুরআনে বারবার এসেছে, আর কর্তা সেখানে আল্লাহ। ১৭:২০ আয়াতে: এদের আর ওদের, সবাইকেই আমি দিয়ে যাই, ‘নুমিদ্দু’, আপনার রবের দান থেকে; আর আপনার রবের দান কখনো আটকে থাকে না। ২৬:১৩২ থেকে ২৬:১৩৪ আয়াতে হূদ (আঃ) তাঁর কওমকে বলেন, তাঁকে ভয় করো, যিনি তোমাদের দিয়েছেন, ‘আমাদ্দাকুম’, গবাদি পশু আর সন্তান, বাগান আর ঝরনা।"
          },
          {
            "en": "In 71:12 Nuh (AS) tells his people that if they seek forgiveness, Allah will extend to them, yumdidkum, wealth and sons, and make for them, yaj'al lakum, gardens and rivers. That verse joins the two verbs of 74:12, extending and making for. And 23:55 and 23:56 ask whether those to whom We extend wealth and sons think that We are hastening good things to them; rather, they do not perceive. In each place it is Allah who extends, and what the verse asks about is what the receiver makes of it.",
            "bn": "৭১:১২ আয়াতে নূহ (আঃ) তাঁর কওমকে বলেন, তোমরা ক্ষমা চাইলে আল্লাহ তোমাদের ধনসম্পদ আর সন্তান দিয়ে বাড়িয়ে দেবেন, ‘ইউমদিদকুম’, আর তোমাদের জন্য বানিয়ে দেবেন, ‘ইয়াজআল লাকুম’, বাগান আর নদী। ৭৪:১২ আয়াতের দুটি ক্রিয়া, প্রসারিত করা আর কারও জন্য বানিয়ে দেওয়া, ওই আয়াতে একসঙ্গে এসেছে। আর ২৩:৫৫ ও ২৩:৫৬ আয়াত প্রশ্ন করে: যাদের আমি ধনসম্পদ আর সন্তান দিয়ে যাচ্ছি, তারা কি ভাবে যে আমি তাদের কল্যাণ তাড়াতাড়ি পৌঁছে দিচ্ছি? বরং তারা বোঝে না। প্রতিটি জায়গায় দাতা আল্লাহ। আয়াতগুলোর প্রশ্ন শুধু এই, গ্রহীতা সেই দান নিয়ে কী করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said of One, Weighed by Each",
          "bn": "কথা একজনের, হিসাব সবার"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes one man of the Prophet's ﷺ time, whom the sources name, and what Allah gave him; the verses after it say what he did with it. It licenses nothing against any living person or community, and it gives no one grounds to point at a wealthy person today and read this verse onto him. The wealth itself is not condemned here; it is the thing Allah says He made. None of the tafsirs consulted for this verse attaches a hadith to it, so none is quoted here.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর যুগের একজন মানুষের কথা বলে, উৎসগুলো যার নাম জানায়, আর বলে আল্লাহ তাকে কী দিয়েছিলেন। সে তা নিয়ে কী করেছিল, তা বলে পরের আয়াতগুলো। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো ধনী মানুষের দিকে আঙুল তুলে তার ওপর এ আয়াত চাপিয়ে দেওয়ার অধিকারও কাউকে দেয় না। এখানে সম্পদকে নিন্দা করা হয়নি; আল্লাহ বলছেন, এ তাঁরই বানিয়ে দেওয়া। এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটি এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না।"
          },
          {
            "en": "What the verse leaves for a reader is a habit of speech. Every account of what a person holds has a grammar, and the grammar of 74:12 puts Allah first: I made, for him. The commentators argued over the sum, a thousand or a million, herds or land, and at-Tabari ended the argument by repeating the verse. A reader can do the same with what he holds: before measuring it, say under whose verb it came, and let the size of the gift matter less than the name of its Giver.",
            "bn": "পাঠকের জন্য আয়াতটি রেখে যায় কথা বলার একটা অভ্যাস। কারও হাতে যা আছে, তার প্রতিটি বিবরণের একটা ব্যাকরণ থাকে। ৭৪:১২ আয়াতের ব্যাকরণে আল্লাহ সবার আগে: আমি বানিয়ে দিয়েছি, তার জন্য। তাফসীরকারেরা অঙ্ক নিয়ে মতভেদ করেছেন, এক হাজার না দশ লাখ, পশুপাল না জমি। আর তাবারী বিতর্কটা শেষ করেছেন আয়াতটি আবার বলে দিয়ে। পাঠকও নিজের সম্পদের বেলায় তা-ই করতে পারেন। মাপার আগে বলুন, এটা কার ক্রিয়ায় এসেছে। তখন দানের পরিমাণের চেয়ে দাতার নামই বড় হয়ে উঠবে।"
          }
        ]
      }
    ]
  },
  "74:13": {
    "sections": [
      {
        "h": {
          "en": "A Phrase Borrowing Its Verb",
          "bn": "ক্রিয়া ধার করা শব্দবন্ধ"
        },
        "p": [
          {
            "en": "Wa banina shuhuda: and sons, present. In Arabic it is two words, and it has no verb of its own. The commentators carry over the verb of 74:12. Ibn Kathir opens his entry with wa ja'ala lahu, and He made for him, and as-Sa'di writes ja'altu lahu, I made for him, into his gloss. At-Tabari's paraphrase does the same: and I made for him sons, shuhud. The sons stand under the same divine verb as the wealth stretched out before them, the second gift in a list that 74:12 opens.",
            "bn": "ওয়া বানীনা শুহূদা: আর ছেলেরা, যারা কাছে থাকে। আরবিতে মাত্র দুটি শব্দ, নিজস্ব কোনো ক্রিয়া নেই। তাফসীরকারেরা ৭৪:১২ আয়াতের ক্রিয়াটাই এখানে টেনে আনেন। ইবন কাসীর শুরু করেন 'ওয়া জাআলা লাহু' দিয়ে, অর্থাৎ আর তিনি তার জন্য বানালেন। সা'দী তাঁর ব্যাখ্যায় বসিয়ে দেন 'জাআলতু লাহু', আমি তার জন্য বানালাম। তাবারীর ভাষ্যও তাই: আর আমি তার জন্য বানালাম শুহূদ ছেলেদের। মানে, আগের আয়াতে বিছিয়ে দেওয়া সম্পদ যে ক্রিয়ার অধীনে, ছেলেরাও সেই একই ক্রিয়ার অধীনে। ৭৪:১২ আয়াতে যে তালিকা শুরু হয়েছে, এরা তার দ্বিতীয় দান।"
          },
          {
            "en": "The list closes in 74:14: and I smoothed things for him, a thorough smoothing. Then 74:15 turns from the gifts to the man's wish for more, and the article on that verse sets all three gifts side by side. This article stays with the two words in the middle. As-Sa'di glosses banin as dhukuran, males, while al-Muyassar renders it awlad, children. Shuhud is the word the sources unpack at length. Al-Qurtubi, Ibn Kathir and al-Muyassar all give it first as hudur, present, but al-Qurtubi goes on to record two further senses.",
            "bn": "তালিকা শেষ হয় ৭৪:১৪ আয়াতে: আর আমি তার জন্য সবকিছু সুগম করে দিয়েছি। তারপর ৭৪:১৫ আয়াত দান থেকে সরে আসে লোকটির আরও পাওয়ার লোভে। সে আয়াতের প্রবন্ধে তিনটি দান পাশাপাশি রাখা হয়েছে। এখানে আমরা থাকব মাঝখানের দুটি শব্দ নিয়ে। সা'দী বানীন শব্দের অর্থ দেন যুকূরান, পুরুষ সন্তান। মুয়াসসার লেখেন আওলাদ, সন্তান। আসল আলোচনা অবশ্য শুহূদ নিয়ে। কুরতুবী, ইবন কাসীর ও মুয়াসসার সবাই প্রথমে এর অর্থ দেন হুদূর, উপস্থিত। তবে কুরতুবী এরপর আরও দুটি অর্থ লিখে রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Never Away on Trade",
          "bn": "বাণিজ্যের সফরে যেত না"
        },
        "p": [
          {
            "en": "The first sense is presence of the body. Ibn Kathir gives Mujahid's two words, la yaghibun, they are not absent, and explains them: the sons did not travel with the trading caravans; their freedmen and hired workers saw to that, while the sons sat with their father. Al-Qurtubi's own gloss is close: present, not absent from him in any business he undertook. He closes his entry by naming this first view as as-Suddi's, in a fuller form: present in Makkah, not setting out from him on trade, and not absent.",
            "bn": "প্রথম অর্থ, শারীরিক উপস্থিতি। ইবন কাসীর মুজাহিদের দুই শব্দ উদ্ধৃত করেন, লা ইয়াগীবূন, তারা অনুপস্থিত থাকে না। তারপর ব্যাখ্যা দেন: ছেলেরা বাণিজ্য কাফেলার সঙ্গে সফরে যেত না। সে কাজ সামলাত তাদের আযাদকৃত গোলাম আর মজুরিতে রাখা লোকেরা। ছেলেরা বসে থাকত বাবার কাছে। কুরতুবীর নিজের ব্যাখ্যাও কাছাকাছি: তারা উপস্থিত থাকত, বাবার কোনো কাজকর্মে অনুপস্থিত থাকত না। আলোচনার শেষে তিনি এই প্রথম মতটিকে সুদ্দীর মত বলে উল্লেখ করেন, আরেকটু বিস্তারে: মক্কায় হাজির থাকত, ব্যবসার জন্য তাকে ছেড়ে কোথাও যেত না, অনুপস্থিত হতো না।"
          },
          {
            "en": "Al-Baghawi and al-Muyassar give the same picture, and both set it in Makkah: present in Makkah, not absent from him, in al-Baghawi; children present with him in Makkah who are not absent from him, in al-Muyassar. Ibn Kathir's explanation sets the two gifts of 74:12 and 74:13 against each other in a quiet way. The wealth was large enough to be run by other hands, and so the sons never had to leave to run it. On this reading the gift is a household that did not scatter.",
            "bn": "বাগাভী ও মুয়াসসারও একই ছবি আঁকেন, আর দুজনেই জায়গাটা বলেন মক্কা। বাগাভীর ভাষায়: মক্কায় উপস্থিত, তার কাছ থেকে অনুপস্থিত নয়। মুয়াসসারের ভাষায়: মক্কায় তার সঙ্গে হাজির সন্তান, যারা তার কাছ থেকে দূরে থাকে না। ইবন কাসীরের ব্যাখ্যায় ৭৪:১২ ও ৭৪:১৩ আয়াতের দুই দান নিঃশব্দে একে অপরের সঙ্গে জুড়ে যায়। সম্পদ এত বেশি ছিল যে অন্যের হাতেই তা চলত। তাই সেটা সামলাতে ছেলেদের কখনো বাড়ি ছাড়তে হয়নি। এ ব্যাখ্যায় নিয়ামতটা হলো এমন এক পরিবার, যা ছড়িয়ে-ছিটিয়ে যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Company, Errands and Backing",
          "bn": "সঙ্গ, কাজ আর পাশে দাঁড়ানো"
        },
        "p": [
          {
            "en": "As-Sa'di keeps to presence and adds what it did for the father. Shuhud, he writes, means always present with him, and then come three verbs: he enjoyed them, he settled his needs through them, and he sought their support, yastansiru bihim. Ibn Kathir's line points the same way with two verbs of his own, yatamatta'u bihim wa yatamalla bihim: he enjoyed them and took his fill of their company. In both, the sons are described from the father's side, by what their nearness gave him.",
            "bn": "সা'দীও উপস্থিতির অর্থেই থাকেন, তবে যোগ করেন বাবার জন্য সে উপস্থিতি কী এনে দিত। তাঁর মতে শুহূদ মানে সবসময় তার কাছে হাজির। এরপর তিনটি ক্রিয়া: সে তাদের নিয়ে আনন্দ পেত, তাদের দিয়ে নিজের প্রয়োজন মেটাত, আর তাদের কাছে সাহায্য চাইত, ইয়াসতানসিরু বিহিম। ইবন কাসীরও একই দিকে ইশারা করেন নিজের দুটি ক্রিয়া দিয়ে, ইয়াতামাত্তাউ বিহিম ওয়া ইয়াতামাল্লা বিহিম: সে তাদের সঙ্গ উপভোগ করত, প্রাণ ভরে তাদের সান্নিধ্য নিত। দুজনের বর্ণনাতেই ছেলেদের দেখা হয়েছে বাবার দিক থেকে, তাদের কাছে থাকা তাকে কী দিত সেই হিসেবে।"
          },
          {
            "en": "That is how the verse lists them, as gifts made to a man, and the commentators follow it. As-Sa'di's third verb matters for what comes next. Sons at hand were strength, a household that could stand behind him. The passage goes on to say what he did with his standing, and 74:16 names it plainly: he was obstinate toward Our signs. The verse does not fault the sons for being present. It counts their presence among what Allah gave, and the fault it goes on to record is the father's.",
            "bn": "আয়াত তাদের তালিকাভুক্ত করেছে একজন মানুষকে দেওয়া দান হিসেবেই, তাফসীরকারেরাও সেই পথে চলেছেন। সা'দীর তৃতীয় ক্রিয়াটি পরের আলোচনার জন্য গুরুত্বপূর্ণ। হাতের কাছে থাকা ছেলেরা মানে শক্তি, এমন এক পরিবার যারা তার পেছনে দাঁড়াতে পারে। এই প্রভাব-প্রতিপত্তি সে কোন কাজে লাগিয়েছিল, পরের আয়াতগুলো তা বলে দেয়। ৭৪:১৬ আয়াত সোজাসুজি বলে: সে আমার নিদর্শনের বিরুদ্ধাচারী ছিল। ছেলেরা কাছে ছিল বলে আয়াত তাদের দোষ দেয় না। তাদের উপস্থিতিকে আল্লাহর দানের মধ্যেই গোনে। যে দোষের কথা এরপর আসে, তা বাবার।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Whenever He Was Named",
          "bn": "বাবার নামের সঙ্গে নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two further senses, each introduced with qila, it has been said. The first he gives from Ibn 'Abbas: shuhud means that when he was mentioned, they were mentioned with him. Presence here is presence in reputation. The sons were known as his sons, and wherever talk turned to the father, they came into it. Nothing in this reading needs them to be in the room or in the town. It needs only that his name and theirs travelled together.",
            "bn": "কুরতুবী আরও দুটি অর্থ লিখে রাখেন, দুটিরই শুরু 'কীলা' দিয়ে, অর্থাৎ বলা হয়েছে। প্রথমটি তিনি আনেন ইবন আব্বাস (রাঃ) থেকে: শুহূদ মানে, যখনই তার কথা উঠত, তাদের কথাও সঙ্গে উঠত। এখানে উপস্থিতি মানে সুনামে উপস্থিতি। ছেলেরা পরিচিত ছিল তার ছেলে হিসেবে। বাবার প্রসঙ্গ যেখানেই আসত, তারাও সেখানে চলে আসত। এ ব্যাখ্যায় তাদের ঘরে বা শহরে হাজির থাকার দরকার পড়ে না। দরকার শুধু এটুকু: বাবার নাম আর তাদের নাম একসঙ্গে চলত।"
          },
          {
            "en": "The second unnamed view goes further: shuhud means they had become like him, attending what he used to attend and taking on what he used to take on. On this reading the sons are present in the father's affairs, grown men who stood where he stood in public life. Al-Qurtubi then comes back to the first sense, present in Makkah and not leaving on trade, names it as as-Suddi's, and ends his entry there. He does not weigh the three, and no ranking is offered here either.",
            "bn": "দ্বিতীয় অর্থটি, যার বক্তার নাম নেই, আরও এক ধাপ এগোয়: শুহূদ মানে তারা বাবার মতোই হয়ে উঠেছিল। বাবা যেসব জায়গায় হাজির হতো, তারাও হতো। বাবা যে দায়িত্ব নিজ হাতে নিত, তারাও নিত। এ ব্যাখ্যায় ছেলেরা বাবার কাজকর্মে উপস্থিত, প্রাপ্তবয়স্ক মানুষ, সমাজে বাবা যেখানে দাঁড়াত সেখানেই দাঁড়াত। এরপর কুরতুবী প্রথম অর্থে ফিরে যান: মক্কায় হাজির, ব্যবসার জন্য বাইরে যায় না। এটাকে সুদ্দীর মত বলে সেখানেই আলোচনা শেষ করেন। তিনটির মধ্যে তিনি কোনোটিকে প্রাধান্য দেননি, এখানেও দেওয়া হচ্ছে না।"
          },
          {
            "en": "Set side by side, the three readings are three kinds of nearness: of the body, of the name, and of the role. The first is what most of the sources consulted here give, among them al-Baghawi, Ibn Kathir, as-Sa'di and al-Muyassar. The second rests on Ibn 'Abbas in al-Qurtubi, and the third has no name attached at all. Each fits the word, and each shows a different part of what a man of standing could count on in his sons.",
            "bn": "তিনটি ব্যাখ্যা পাশাপাশি রাখলে দেখা যায় তিন রকম নৈকট্য: দেহের, নামের আর ভূমিকার। প্রথমটিই এখানে দেখা বেশিরভাগ উৎসের ব্যাখ্যা, বাগাভী, ইবন কাসীর, সা'দী ও মুয়াসসার তাদের মধ্যে। দ্বিতীয়টির ভিত্তি কুরতুবীতে বর্ণিত ইবন আব্বাস (রাঃ)-এর কথা। তৃতীয়টির সঙ্গে কারও নামই জুড়ে নেই। প্রতিটিই শব্দের সঙ্গে খাপ খায়। আর প্রতিটি দেখায়, প্রভাবশালী একজন মানুষ তার ছেলেদের কাছ থেকে কী কী ভরসা পেতে পারত, তার আলাদা আলাদা দিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten, Twelve, Thirteen or Seven",
          "bn": "দশ, বারো, তেরো নাকি সাত"
        },
        "p": [
          {
            "en": "How many sons were there? The sources give four numbers, and they do not agree even on who said which. Ten is the most widely carried. At-Tabari gives it with a chain: Abu Kurayb, from Waki', from Isma'il ibn Ibrahim, from his father, from Mujahid: his sons were ten. He introduces it with dhukira, it has been mentioned, and gives no other figure. Al-Qurtubi and al-Baghawi give ten from Mujahid and Qatada, and Ibn Kathir gives ten from Ibn 'Abbas and Mujahid.",
            "bn": "ছেলে কয়জন ছিল? উৎসগুলোতে চারটি সংখ্যা পাওয়া যায়, আর কোন সংখ্যা কে বলেছেন, তাতেও মিল নেই। সবচেয়ে বেশি এসেছে ১০ জনের কথা। তাবারী সনদসহ এটা আনেন: আবু কুরাইব, ওয়াকী থেকে, তিনি ইসমাঈল ইবন ইবরাহীম থেকে, তিনি তাঁর বাবা থেকে, তিনি মুজাহিদ থেকে: তার ছেলে ছিল ১০ জন। তাবারী কথাটা শুরু করেন 'যুকিরা' দিয়ে, অর্থাৎ উল্লেখ করা হয়েছে। অন্য কোনো সংখ্যা তিনি দেন না। কুরতুবী ও বাগাভী ১০ জনের কথা আনেন মুজাহিদ ও কাতাদা থেকে, আর ইবন কাসীর আনেন ইবন আব্বাস (রাঃ) ও মুজাহিদ থেকে।"
          },
          {
            "en": "Twelve comes from as-Suddi and ad-Dahhak in al-Qurtubi, and ad-Dahhak breaks it down: seven born in Makkah and five born in Ta'if. Thirteen comes from Sa'id ibn Jubayr in al-Qurtubi, while Ibn Kathir gives thirteen from as-Suddi, Abu Malik and 'Asim ibn 'Umar ibn Qatada. So as-Suddi stands behind twelve in al-Qurtubi and thirteen in Ibn Kathir. Seven, all of them men, is Muqatil's figure in al-Qurtubi, and al-Baghawi gives Muqatil's seven by name.",
            "bn": "১২ জনের কথা কুরতুবীতে এসেছে সুদ্দী ও যাহহাক থেকে। যাহহাক ভাগ করেও বলেছেন: ৭ জন জন্মেছে মক্কায়, ৫ জন তায়েফে। ১৩ জনের কথা কুরতুবীতে আছে সাঈদ ইবন জুবাইর থেকে। আবার ইবন কাসীর ১৩ জনের কথা আনেন সুদ্দী, আবু মালিক ও আসিম ইবন উমর ইবন কাতাদা থেকে। অর্থাৎ সুদ্দীর নামে কুরতুবীতে ১২, ইবন কাসীরে ১৩। আর ৭ জন, সবাই পুরুষ, এটা কুরতুবীতে মুকাতিলের সংখ্যা। বাগাভী মুকাতিলের সেই ৭ জনের নামও দিয়েছেন।"
          },
          {
            "en": "Ibn Kathir sets thirteen first and ten after it, and then adds: wa hadha ablagh fi an-ni'ma, and this is the fuller blessing. He does not spell out in that line what this points to, and no reading of it is pressed here. None of these sources ranks the counts by the strength of their chains, and none is ranked here. The verse itself gives no number. It gives shuhud, and every commentary here that glosses the word reads it first as present.",
            "bn": "ইবন কাসীর আগে ১৩ জনের কথা বলেন, পরে ১০ জনের। তারপর যোগ করেন: ওয়া হাযা আবলাগু ফিন নি'মা, আর এটাই পূর্ণতর নিয়ামত। 'এটা' বলতে ঠিক কী বোঝাচ্ছেন, সে বাক্যে তিনি খুলে বলেননি, আর এখানেও কোনো ব্যাখ্যা চাপানো হচ্ছে না। এই উৎসগুলোর কোনোটিই সনদের শক্তি বিচার করে সংখ্যাগুলোর মধ্যে কোনোটিকে এগিয়ে রাখেনি, এখানেও রাখা হচ্ছে না। আয়াত নিজে কোনো সংখ্যা দেয় না। দেয় শুহূদ শব্দটি, আর এখানে যে তাফসীরগুলো শব্দটির ব্যাখ্যা দিয়েছে, সবাই প্রথম অর্থ করেছে উপস্থিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Sons Who Answered",
          "bn": "যে তিন ছেলে সাড়া দিলেন"
        },
        "p": [
          {
            "en": "Muqatil's report adds something the others do not. In al-Qurtubi: they were seven, all men, and three of them accepted Islam, Khalid, Hisham and al-Walid ibn al-Walid. Al-Baghawi gives Muqatil's seven by name, al-Walid ibn al-Walid, Khalid, 'Umara, Hisham, al-'As, Qays and 'Abd Shams, of whom three accepted Islam: Khalid, Hisham and 'Umara. The two agree on Khalid and Hisham and differ on the third, al-Qurtubi naming al-Walid ibn al-Walid and al-Baghawi naming 'Umara. The difference stands as each gives it.",
            "bn": "মুকাতিলের বর্ণনায় এমন একটি কথা আছে, যা অন্যদের কাছে নেই। কুরতুবীতে: তারা ছিল ৭ জন, সবাই পুরুষ, তাদের মধ্যে ৩ জন ইসলাম গ্রহণ করেন: খালিদ, হিশাম ও ওয়ালীদ ইবনুল ওয়ালীদ। বাগাভী মুকাতিলের ৭ জনের নাম দেন: ওয়ালীদ ইবনুল ওয়ালীদ, খালিদ, উমারা, হিশাম, আস, কায়স ও আবদু শামস। তাঁর বর্ণনায় ইসলাম গ্রহণ করেন ৩ জন: খালিদ, হিশাম ও উমারা। খালিদ ও হিশামের ব্যাপারে দুজন একমত, তৃতীয়জনকে নিয়ে মতভেদ। কুরতুবী বলেন ওয়ালীদ ইবনুল ওয়ালীদ, বাগাভী বলেন উমারা। দুজনের কথা যেভাবে এসেছে, সেভাবেই রাখা হলো।"
          },
          {
            "en": "These are men who heard the same call their father turned away from, and answered it. They deserve to be spoken of with respect, as believers in their own right, and not as an ornament of his story. The verse lists the sons among the gifts made to the father; it does not make their faith his, or his refusal theirs. What a son chooses before Allah is his own, whoever his father was, and the same holds in the other direction for every father and every son who reads the verse.",
            "bn": "এঁরা সেই মানুষ, যাঁদের বাবা যে ডাক থেকে মুখ ফিরিয়েছিল, সেই ডাকে এঁরা সাড়া দিয়েছেন। এঁদের কথা বলতে হবে সম্মানের সঙ্গে, নিজ গুণে মুমিন হিসেবে, বাবার কাহিনির অলংকার হিসেবে নয়। আয়াত ছেলেদের গুনেছে বাবাকে দেওয়া দানের মধ্যে। কিন্তু তাঁদের ঈমান বাবার হয়ে যায়নি, বাবার অস্বীকারও তাঁদের ঘাড়ে চাপেনি। আল্লাহর সামনে ছেলে কী বেছে নেয়, তা তার নিজের, বাবা যে-ই হোক। উল্টো দিকেও কথাটা সমান সত্য। এ আয়াত যে বাবা পড়েন, যে ছেলে পড়েন, প্রত্যেকের বেলায়।"
          },
          {
            "en": "A further line from Muqatil appears in al-Qurtubi alone: that after this verse came down, al-Walid's wealth and children kept dwindling until he perished. No other commentary consulted here carries it, and al-Qurtubi gives no chain for it. It is recorded here as Muqatil's report and nothing more. No lesson is drawn from it, and nothing is said about any family, then or now, on its strength.",
            "bn": "মুকাতিলের আরেকটি কথা শুধু কুরতুবীতেই পাওয়া যায়: এ আয়াত নাযিল হওয়ার পর থেকে ওয়ালীদের সম্পদ আর সন্তান কমতেই থাকে, শেষে সে মারা যায়। এখানে দেখা অন্য কোনো তাফসীরে কথাটি নেই, আর কুরতুবী এর কোনো সনদও দেননি। তাই এটা এখানে শুধু মুকাতিলের বর্ণনা হিসেবেই রাখা হলো, এর বেশি কিছু নয়। এ থেকে কোনো শিক্ষা টানা হচ্ছে না। এর জোরে সে যুগের বা এ যুগের কোনো পরিবার সম্পর্কে কিছু বলাও হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Wealth Nor Sons",
          "bn": "না সম্পদ, না সন্তান"
        },
        "p": [
          {
            "en": "The pairing of wealth and sons recurs across the Qur'an, and the other places help a reader hear this verse. 18:46 calls them the adornment of the life of this world, and sets beside them the lasting good deeds, better with your Lord in reward and better in hope. 3:14 lists sons among the desires made attractive to people, with women, heaped-up gold and silver, fine horses, cattle and tilled land, and calls all of it the enjoyment of this world's life.",
            "bn": "কুরআনে সম্পদ আর সন্তান বারবার একসঙ্গে এসেছে, আর অন্য জায়গাগুলো এ আয়াতটিকে বুঝতে সাহায্য করে। ১৮:৪৬ আয়াত এ দুটিকে বলেছে দুনিয়ার জীবনের শোভা। তার পাশেই রেখেছে স্থায়ী নেক আমলকে, যা প্রতিদানে আর আশায় রবের কাছে উত্তম। ৩:১৪ আয়াতে মানুষের কাছে সুশোভিত করে তোলা কামনার তালিকায় ছেলেরা আছে নারী, স্তূপ করা সোনা-রুপা, উৎকৃষ্ট ঘোড়া, গবাদি পশু আর ফসলের খেতের সঙ্গে। আর সবকিছুকে বলা হয়েছে দুনিয়ার জীবনের ভোগের সামগ্রী।"
          },
          {
            "en": "26:88 and 26:89 speak of the Day when neither wealth nor sons will benefit, except whoever comes to Allah with a sound heart. Read beside 74:13, the word shuhud gains an edge. Sons who were always at hand, never away on a journey, will not stand for anyone in the way that helps him then. The support as-Sa'di names was real, and it ended where the next life begins. No commentary consulted here attaches a sound hadith to this verse, and none is given.",
            "bn": "২৬:৮৮ ও ২৬:৮৯ আয়াত সেই দিনের কথা বলে, যেদিন না সম্পদ কাজে আসবে, না ছেলেরা। কাজে আসবে শুধু সে, যে আল্লাহর কাছে আসবে বিশুদ্ধ অন্তর নিয়ে। ৭৪:১৩ আয়াতের পাশে রেখে পড়লে শুহূদ শব্দটা আরও ধারালো হয়ে ওঠে। যে ছেলেরা সবসময় হাতের কাছে ছিল, কখনো সফরে যায়নি, সেদিন তারা কারও পাশে এমনভাবে দাঁড়াতে পারবে না, যাতে তার উপকার হয়। সা'দী যে সাহায্যের কথা বলেন, তা সত্যিই ছিল, আর তা থেমে গেছে আখিরাতের দোরগোড়ায়। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift Named, Not a Verdict",
          "bn": "নিয়ামতের বর্ণনা, রায় নয়"
        },
        "p": [
          {
            "en": "The verse speaks of one man, named by al-Muyassar as al-Walid ibn al-Mughira, and of what Allah had given him. It describes what the text describes and licenses nothing against any living person, family or community. It does not make a large household a sign of Allah's pleasure or a small one a sign of His anger, and it passes no judgement on anyone's children because of their father. The fault the next verses record lies in what the man did with his gifts, not in having them.",
            "bn": "আয়াতটি একজন মানুষের কথা বলে, মুয়াসসার যার নাম দিয়েছেন ওয়ালীদ ইবনুল মুগীরা, আর বলে আল্লাহ তাকে কী দিয়েছিলেন। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। জীবিত কোনো ব্যক্তি, পরিবার বা সম্প্রদায়ের বিরুদ্ধে এটা কোনো কিছুর অনুমতি দেয় না। বড় পরিবারকে আল্লাহর সন্তুষ্টির চিহ্ন বা ছোট পরিবারকে তাঁর অসন্তুষ্টির চিহ্ন বানায় না। বাবার কারণে কারও সন্তান সম্পর্কে কোনো রায়ও দেয় না। পরের আয়াতগুলো যে দোষের কথা বলে, তা লোকটির নিয়ামত পাওয়ায় নয়, নিয়ামত নিয়ে সে যা করেছে তাতে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws a lesson from the phrase: just as the birth of children and their being alive are a blessing from Allah, their staying with their parents is a great blessing too, a coolness of the eyes and a help in the parents' service and work. The verse lets a reader see that nearness as something given, not earned. Parents whose children are close at hand, and children who still sit at their parents' table, hold something the verse counts among Allah's gifts.",
            "bn": "মাআরিফুল কুরআন এ শব্দবন্ধ থেকে একটি শিক্ষা টানে। সন্তানের জন্ম আর বেঁচে থাকা যেমন আল্লাহর নিয়ামত, তেমনি বাবা-মায়ের কাছে তাদের থাকাও বড় নিয়ামত। তাতে চোখ জুড়ায়, মন শান্ত হয়, আর বাবা-মায়ের সেবা ও কাজকর্মে সাহায্য মেলে। আয়াত পাঠককে দেখায়, এই কাছে থাকা অর্জিত কিছু নয়, দেওয়া জিনিস। যে বাবা-মায়ের সন্তান হাতের কাছে আছে, আর যে সন্তান এখনো বাবা-মায়ের দস্তরখানে বসে, তাদের হাতে এমন কিছু আছে, যাকে আয়াত আল্লাহর দানের মধ্যে গুনেছে।"
          },
          {
            "en": "The verse also leaves a question with the one who holds such a gift. Al-Walid's sons sat with him and gave him company and backing, and he used his standing against the truth. Nearness can be leaned on in two directions. The people beside a person can become his reason to feel less need of Allah, or his reason to thank Him more. The verse names the gift and the verses after it record a refusal, and between the two lies the choice each reader still has.",
            "bn": "যার হাতে এমন নিয়ামত আছে, আয়াত তার জন্য একটি প্রশ্নও রেখে যায়। ওয়ালীদের ছেলেরা তার পাশে বসত, তাকে সঙ্গ দিত, পেছনে দাঁড়াত। আর সে নিজের প্রভাব খাটিয়েছিল সত্যের বিরুদ্ধে। কাছের মানুষের উপর ভর দেওয়া যায় দুই দিকে। পাশের মানুষগুলো হয়ে উঠতে পারে আল্লাহর মুখাপেক্ষিতা কম অনুভব করার কারণ, আবার হতে পারে তাঁর আরও বেশি শোকর করার কারণ। আয়াত নিয়ামতের নাম বলে, পরের আয়াতগুলো বলে প্রত্যাখ্যানের কথা। এ দুইয়ের মাঝখানে রয়ে গেছে সেই বাছাই, যা প্রত্যেক পাঠকের সামনে এখনো খোলা।"
          }
        ]
      }
    ]
  },
  "74:15": {
    "sections": [
      {
        "h": {
          "en": "Three Gifts, Then a Wish",
          "bn": "তিন দান, তারপর এক আশা"
        },
        "p": [
          {
            "en": "Thumma yatma'u an azid: then he hopes that I should give more. Four Arabic words close a short inventory that Allah Himself recites. In 74:12 to 74:14 He says: I gave him wealth stretched wide, and sons present, and I smoothed the way for him. Every verb in that list has Allah as its subject, and so does the last word of this verse, azid, I add. The man's first verb in the passage is yatma'u, he hopes. The giving sits entirely on one side, and the expecting entirely on the other.",
            "bn": "সুম্মা ইয়াতমাউ আন আযীদ: এরপরও সে আশা করে, আমি আরও দেব। চারটি শব্দের এই আয়াত একটা ছোট তালিকার শেষ লাইন, আর তালিকাটা আল্লাহ নিজেই শোনাচ্ছেন। ৭৪:১২ থেকে ৭৪:১৪ আয়াতে তিনি বলছেন: আমি তাকে দিয়েছি ছড়ানো সম্পদ, কাছে থাকা ছেলেরা, আর তার পথ করে দিয়েছি মসৃণ। তালিকার প্রতিটি ক্রিয়ার কর্তা আল্লাহ। এ আয়াতের শেষ শব্দ আযীদ, আমি বাড়াব, সেটারও কর্তা তিনি। পুরো অংশে লোকটির নিজের প্রথম ক্রিয়া হলো ইয়াতমাউ, সে আশা করে। দেওয়াটা পুরোপুরি এক দিকে, আর প্রত্যাশাটা পুরোপুরি অন্য দিকে।"
          },
          {
            "en": "The Muyassar reads the passage in a single sweep. Allah gave him wealth spread wide and ample, sons present with him in Makkah who were never away, and eased the paths of living for him. Then, after all this giving, he hopes that I will add to his wealth and his children, while he has disbelieved in Me. The Muyassar, al-Qurtubi, Ibn Kathir and Ma'arif al-Qur'an name him as al-Walid ibn al-Mughira, a chief of Quraysh; who he was belongs to the discussion of 74:11.",
            "bn": "মুয়াসসার পুরো অংশটাকে এক টানে পড়ে। আল্লাহ তাকে দিয়েছিলেন প্রশস্ত, অঢেল সম্পদ। দিয়েছিলেন এমন ছেলে, যারা মক্কায় তার সঙ্গেই থাকত, কখনো দূরে যেত না। আর তার জীবিকার পথ সহজ করে দিয়েছিলেন। এত কিছু দেওয়ার পরও সে আশা করে, আমি তার সম্পদ আর সন্তান আরও বাড়িয়ে দেব, অথচ সে আমাকে অস্বীকার করেছে। মুয়াসসার, কুরতুবী, ইবন কাসীর ও মাআরিফুল কুরআন তাকে কুরাইশের এক নেতা ওয়ালীদ ইবনুল মুগীরা বলে চিহ্নিত করেন। সে কে ছিল, সে আলোচনা ৭৪:১১ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Stretched, Present, Smoothed",
          "bn": "ছড়ানো, কাছে থাকা, মসৃণ"
        },
        "p": [
          {
            "en": "Malan mamdudan, wealth stretched out. Ibn Kathir glosses it as vast and abundant, and the Muyassar as spread wide and ample. Ma'arif al-Qur'an gives the picture a size. It reports from Ibn Abbas that his land, property and gardens stretched from Makkah to Ta'if, and from ath-Thawri that his yearly income was ten million dinars, while noting that some scholars put it lower. What it says is agreed is that his fields and gardens yielded in every season, winter and summer alike.",
            "bn": "মালাম মামদূদা, প্রসারিত সম্পদ। ইবন কাসীরের ব্যাখ্যায় এর অর্থ বিশাল ও প্রচুর, মুয়াসসারের ভাষায় চারদিকে ছড়ানো, প্রশস্ত। মাআরিফুল কুরআন ছবিটাকে একটা মাপ দেয়। ইবন আব্বাস (রাঃ)-এর বরাতে সেখানে আছে, তার জমি, সম্পত্তি আর বাগান মক্কা থেকে তায়েফ পর্যন্ত বিস্তৃত ছিল। সাওরীর বরাতে আছে, তার বার্ষিক আয় ছিল এক কোটি (১০ মিলিয়ন) দিনার, তবে কোনো কোনো আলেম এর চেয়ে কম ধরেছেন। মাআরিফ বলছে, যে কথায় সবাই একমত তা হলো, শীত হোক বা গ্রীষ্ম, তার খেত-খামার আর বাগানে সারা বছরই ফসল আসত।"
          },
          {
            "en": "Wa banina shuhudan, and sons present. Ibn Kathir reports Mujahid's gloss, they are not absent, and explains it: they did not travel for trade, since servants and hired workers did that, so they sat with their father and he delighted in their company. The Muyassar places them with him in Makkah. Ma'arif al-Qur'an draws a lesson from the phrase itself: children staying near their parents is a blessing in its own right, a coolness of the eyes and a help in their work.",
            "bn": "ওয়া বানীনা শুহূদা, আর কাছে থাকা ছেলেরা। ইবন কাসীর মুজাহিদের ব্যাখ্যা আনেন: তারা অনুপস্থিত থাকে না। তারপর খুলে বলেন, ব্যবসার জন্য তাদের সফরে যেতে হতো না, সে কাজ করত চাকর আর মজুরেরা। তাই তারা বাবার কাছেই বসে থাকত, আর তাদের সঙ্গ পেয়ে সে খুশি থাকত। মুয়াসসার তাদের অবস্থান বলে দেয়, মক্কায়, বাবার সঙ্গে। মাআরিফুল কুরআন শব্দটি থেকেই একটা শিক্ষা টানে। সন্তান বাবা-মায়ের কাছে থাকা নিজেই এক বড় নিয়ামত, চোখের শীতলতা, আবার কাজকর্মে সাহায্যও।"
          },
          {
            "en": "Wa mahhadtu lahu tamhida: and I smoothed things for him, a thorough smoothing. The verb is followed by its own verbal noun, which in Arabic presses the meaning home. Ibn Kathir reads it as making it possible for him to amass wealth, luxuries and more; the Muyassar as easing his means of living. Al-Baghawi lists the same three, wealth, children and tamhid, as the things he hoped to see increased. The verse that names the third gift is also the last verse before the hope.",
            "bn": "ওয়া মাহহাদতু লাহু তামহীদা: আর আমি তার জন্য সবকিছু মসৃণ করে দিয়েছি, পুরোপুরি মসৃণ। ক্রিয়ার পরে একই ধাতুর ক্রিয়াবিশেষ্য এসেছে, আরবিতে এভাবে অর্থটায় জোর পড়ে। ইবন কাসীরের ব্যাখ্যায় এর মানে, তার জন্য সম্পদ, বিলাস আর আরও অনেক কিছু জমানো সম্ভব করে দেওয়া। মুয়াসসারের ব্যাখ্যায়, তার জীবিকার উপায় সহজ করে দেওয়া। বাগাভী এই তিনটিই গোনেন: সম্পদ, সন্তান আর তামহীদ। এগুলোই সে আরও বাড়ুক বলে আশা করত। তৃতীয় দানের আয়াতটিই আশার আগের শেষ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Then That Marvels",
          "bn": "বিস্ময়ের এক 'তারপর'"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops on the first word. Thumma here, he says, is not the thumma of sequence but of astonishment. He compares 6:1, where Allah is praised for creating the heavens and the earth and making the darkness and the light, and then come the words thumma alladhina kafaru bi-rabbihim ya'dilun: then those who disbelieve set up equals to their Lord. It is, he says, like saying to someone: I gave to you, then you treat me harshly, in the tone of someone who marvels at it.",
            "bn": "কুরতুবী প্রথম শব্দটিতেই থামেন। তাঁর মতে এখানে সুম্মা ধারাবাহিকতার 'তারপর' নয়, বিস্ময়ের 'তারপর'। তিনি তুলনা টানেন ৬:১ আয়াতের সঙ্গে। সেখানে আল্লাহর প্রশংসা করা হয়েছে আসমান-যমীন সৃষ্টি আর অন্ধকার ও আলো বানানোর জন্য। তারপর আসে: সুম্মাল্লাযীনা কাফারূ বিরাব্বিহিম ইয়া'দিলূন, এরপরও যারা কুফরী করেছে তারা নিজেদের রবের সমকক্ষ দাঁড় করায়। কুরতুবী বলেন, ব্যাপারটা যেন কাউকে অবাক হয়ে বলা: আমি তোমাকে দিলাম, আর তুমি আমার সঙ্গে রূঢ় আচরণ করছ!"
          },
          {
            "en": "As-Sa'di carries the same sense in a short phrase: thumma, with these blessings and provisions. The Muyassar says after this giving, and Ibn Kathir after all that. On this reading the word measures a distance of fittingness more than of time. What ought to follow three gifts of that size is thanks. What follows instead is a further claim. Ibn Kathir names the fault plainly, without dressing it: ingratitude for the blessings after knowing them, met with disbelief and rejection of the signs.",
            "bn": "সা'দী একই ভাব আনেন ছোট্ট এক কথায়: সুম্মা, অর্থাৎ এত নিয়ামত আর সাহায্য পাওয়ার পরও। মুয়াসসার বলে, এত দানের পরে। ইবন কাসীর বলেন, এসব কিছুর পরে। এ পাঠে শব্দটা সময়ের চেয়ে বেশি মাপে দূরত্ব, যা হওয়া উচিত ছিল আর যা হলো তার মাঝখানের দূরত্ব। এত বড় তিনটি দানের পরে আসার কথা ছিল শুকরিয়া। এল তার বদলে আরেকটা দাবি। ইবন কাসীর দোষটাকে কোনো ঢাকনা ছাড়াই নাম ধরে বলেন: নিয়ামত চেনার পরও তার না-শুকরি, আর নিদর্শনের জবাবে কুফরী ও প্রত্যাখ্যান।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb of Hoping",
          "bn": "আশা করার ক্রিয়া"
        },
        "p": [
          {
            "en": "Yatma'u is glossed gently. At-Tabari explains it as ya'mulu wa yarju, he hopes and expects; al-Baghawi with the single word yarju; the Muyassar with ya'mulu. None of them treats the word as a crime in itself. The Qur'an uses the same verb of Ibrahim (AS) in 26:82: and Who, I hope, atma'u, will forgive me my faults on the Day of Recompense. In 7:56 the believers are told to call on Allah in fear and tama', in hope, because His mercy is near to those who do good.",
            "bn": "ইয়াতমাউ শব্দের ব্যাখ্যা তাফসীরকারেরা নরম ভাষায়ই দেন। তাবারীর কাছে এর মানে ইয়া'মুলু ওয়া ইয়ারজূ, সে আশা করে, প্রত্যাশা করে। বাগাভী এক শব্দে বলেন ইয়ারজূ, মুয়াসসার বলে ইয়া'মুলু। শব্দটাকে তাঁরা কেউই নিজে থেকে অপরাধ হিসেবে দেখান না। ইবরাহীম (আঃ)-এর মুখেও কুরআন একই ক্রিয়া এনেছে, ২৬:৮২ আয়াতে: আর যাঁর কাছে আমি আশা করি (আতমাউ), প্রতিদান দিবসে তিনি আমার ভুলত্রুটি মাফ করবেন। ৭:৫৬ আয়াতে মুমিনদের বলা হয়েছে আল্লাহকে ডাকতে ভয় আর তামা' নিয়ে, অর্থাৎ আশা নিয়ে, কারণ তাঁর রহমত সৎকর্মশীলদের কাছেই।"
          },
          {
            "en": "So the fault lies somewhere other than in hoping. The Muyassar places it in a short clause, wa qad kafara bi, while he has disbelieved in Me, and al-Qurtubi in the phrase with his ingratitude for the blessings. Ibrahim's hope rose from a life turned towards his Lord, and the mercy of 7:56 is near to those who do good. This hope rose out of wealth while its owner stood against the signs. The verb is the same; the footing is opposite.",
            "bn": "তাহলে দোষটা আশার মধ্যে নয়, অন্য কোথাও। মুয়াসসার সেটা রাখে এক ছোট বাক্যাংশে: ওয়া কাদ কাফারা বী, অথচ সে আমাকে অস্বীকার করেছে। কুরতুবী রাখেন এই কথায়: নিয়ামতের প্রতি তার না-শুকরির সঙ্গে। ইবরাহীম (আঃ)-এর আশা জন্মেছিল এমন জীবন থেকে, যা রবের দিকে ফেরানো ছিল। ৭:৫৬ আয়াতের রহমতও সৎকর্মশীলদের কাছে। আর এ আশা জন্মেছে সম্পদের ভেতর থেকে, অথচ তার মালিক তখন নিদর্শনের বিরুদ্ধে দাঁড়িয়ে ছিল। ক্রিয়াটা একই, কিন্তু দাঁড়ানোর জায়গা একেবারে উল্টো।"
          }
        ]
      },
      {
        "h": {
          "en": "More of the Same Gifts",
          "bn": "একই দান, আরও বেশি"
        },
        "p": [
          {
            "en": "An azid leaves the object of the increase unspoken, and most of the commentators supply it from the verses just before. At-Tabari: he hopes that I will increase him in wealth and children beyond what I have given him. Al-Baghawi: that I increase him in wealth, children and smoothing. Al-Qurtubi gives this as his first reading: after all this, al-Walid hopes that I will add to his wealth and children. The Muyassar says the same. On this view the hope simply asks for the list to grow.",
            "bn": "আন আযীদ, কী বাড়ানো হবে তা আয়াত বলেনি। বেশির ভাগ তাফসীরকার ঠিক আগের আয়াতগুলো থেকে সেটা পূরণ করেন। তাবারী বলেন: সে আশা করে, যা দিয়েছি তার উপর আমি তার সম্পদ আর সন্তান আরও বাড়াব। বাগাভী বলেন: সম্পদ, সন্তান আর মসৃণতা আরও বাড়াব। কুরতুবীর প্রথম ব্যাখ্যাও এটাই: এত কিছুর পরও ওয়ালীদ আশা করে, আমি তার সম্পদ আর সন্তান আরও বাড়িয়ে দেব। মুয়াসসারও একই কথা বলে। এই পাঠে আশাটা শুধু চায়, তালিকাটা আরও লম্বা হোক।"
          },
          {
            "en": "Al-Qurtubi then records two further readings, each introduced only with it was said. In one, he hoped that I would leave all of this to his descendants. Al-Qurtubi explains that he used to call Muhammad ﷺ abtar, cut off, his memory ending at his death, while he assumed that what he himself had been given would not end with his own. In the other, he hoped that I would support him in his disbelief. Al-Qurtubi names no one behind either reading.",
            "bn": "এরপর কুরতুবী আরও দুটি ব্যাখ্যা উল্লেখ করেন, দুটিরই শুরু শুধু 'বলা হয়েছে' দিয়ে। একটিতে, সে আশা করত আমি এসব তার বংশধরদের হাতে রেখে দেব। কুরতুবী কারণ বলেন: সে মুহাম্মাদ ﷺ-কে আবতার বলত, অর্থাৎ শিকড়কাটা, মৃত্যুর সঙ্গে যাঁর নামও মুছে যাবে। অথচ নিজের বেলায় সে ধরে নিয়েছিল, তাকে যা দেওয়া হয়েছে তা তার মৃত্যুতে শেষ হবে না। অন্যটিতে, সে আশা করত আমি তার কুফরীতে তাকে সাহায্য করব। এ দুটি মত কার, কুরতুবী তা কারও নাম ধরে বলেননি।"
          },
          {
            "en": "Set side by side, the worldly readings share one shape. Wealth, sons, an easy road, and then a hope for more wealth, more sons, a longer road reaching past the grave into his heirs. Nothing in any version asks what the gifts were for, or turns towards the One the list keeps naming as the Giver. The hope looks only at the gifts. That, more than the size of the wish, is what the commentators' paraphrases leave in view.",
            "bn": "দুনিয়াবি ব্যাখ্যাগুলো পাশাপাশি রাখলে একই আকার চোখে পড়ে। সম্পদ, ছেলেরা, সহজ পথ, তারপর আশা: আরও সম্পদ, আরও ছেলে, আরও লম্বা পথ, যা কবর পেরিয়ে উত্তরাধিকারীদের পর্যন্ত গড়াবে। কোনো ব্যাখ্যাতেই সে প্রশ্ন করে না, দানগুলো কিসের জন্য। যাঁকে তালিকা বারবার দাতা বলে চিনিয়ে দিচ্ছে, তাঁর দিকেও সে ফেরে না। আশার চোখ শুধু দানের দিকে। চাওয়ার পরিমাণের চেয়ে এটাই বেশি স্পষ্ট হয়ে থাকে তাফসীরকারদের ব্যাখ্যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Garden Assumed His Own",
          "bn": "যে বাগান সে নিজের ধরে নিল"
        },
        "p": [
          {
            "en": "A different reading points beyond this world. Al-Qurtubi reports from al-Hasan and others: then he hopes that I will admit him to Paradise. He adds that al-Walid used to say, if Muhammad is truthful, then Paradise was created for no one but me, and that Allah's kalla came as a reply to him and a denial. As-Sa'di reads the verse the same way in one line: he hopes to attain the bliss of the hereafter just as he attained the bliss of this world.",
            "bn": "আরেকটি ব্যাখ্যা দুনিয়া ছাড়িয়ে আরও দূরে দেখায়। কুরতুবী হাসান ও অন্যদের বরাতে বলেন: এরপরও সে আশা করে, আমি তাকে জান্নাতে দাখিল করব। তিনি আরও বলেন, ওয়ালীদ বলত: মুহাম্মাদ যদি সত্যবাদী হন, তাহলে জান্নাত আমার জন্য ছাড়া আর কারও জন্য বানানো হয়নি। কুরতুবী বলেন, আল্লাহর কাল্লা এসেছে তার কথার জবাব আর খণ্ডন হিসেবে। সা'দী এক লাইনে একই পাঠ দেন: দুনিয়ার নিয়ামত যেমন পেয়েছে, আখিরাতের নিয়ামতও তেমনি পাবে বলে সে আশা করে।"
          },
          {
            "en": "This is a genuine difference about what azid means, and it is best kept that way. At-Tabari, al-Baghawi and the Muyassar read it as more of this world: wealth, children and an easy life. Al-Hasan, as al-Qurtubi reports him, and as-Sa'di read it as Paradise. Al-Qurtubi records both, the worldly reading first. The verse's own four words name no object for the increase, and the sources fill the space differently. Neither reading is set aside here.",
            "bn": "আযীদ শব্দের অর্থ নিয়ে এ এক প্রকৃত মতভেদ, আর মতভেদ হিসেবেই সেটা রেখে দেওয়া ভালো। তাবারী, বাগাভী ও মুয়াসসার পড়েন দুনিয়ার আরও কিছু হিসেবে: সম্পদ, সন্তান আর আরামের জীবন। কুরতুবীর বর্ণনায় হাসান, আর সা'দী পড়েন জান্নাত হিসেবে। কুরতুবী দুটোই এনেছেন, দুনিয়াবি ব্যাখ্যাটি আগে। আয়াতের চারটি শব্দ বাড়ানোর জিনিসটার নাম বলে না, আর সূত্রগুলো সেই ফাঁকা জায়গা ভিন্ন ভিন্নভাবে পূরণ করে। এখানে কোনো পাঠকেই বাদ দেওয়া হচ্ছে না।"
          },
          {
            "en": "The second reading has company elsewhere in the Qur'an, which voices the same assumption more than once. In 70:38 and 70:39: does every one of them hope, ayatma'u, to be admitted to a garden of bliss? Kalla. In 18:36 the owner of two gardens says that if he is returned to his Lord, he will surely find something better. In 19:77 to 19:79, one who disbelieved in Our signs says he will surely be given wealth and children, and the answer again begins with kalla.",
            "bn": "দ্বিতীয় পাঠটির সঙ্গী কুরআনের অন্য জায়গাতেও আছে। একই ধারণার কথা কুরআন একাধিকবার শুনিয়েছে। ৭০:৩৮ ও ৭০:৩৯ আয়াতে: তাদের প্রত্যেকেই কি আশা করে (আ-ইয়াতমাউ) যে তাকে নিয়ামতে ভরা জান্নাতে দাখিল করা হবে? কাল্লা, কক্ষনো না। ১৮:৩৬ আয়াতে দুই বাগানের মালিক বলে, রবের কাছে ফিরিয়ে নেওয়া হলেও সে নিশ্চয়ই এর চেয়ে ভালো কিছু পাবে। ১৯:৭৭ থেকে ১৯:৭৯ আয়াতে আমার নিদর্শন অস্বীকারকারী এক লোক বলে, তাকে অবশ্যই সম্পদ আর সন্তান দেওয়া হবে। সেখানেও জবাব শুরু হয় কাল্লা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kalla, and Its Reason",
          "bn": "কাল্লা, আর তার কারণ"
        },
        "p": [
          {
            "en": "The reply comes at once in 74:16: kalla, innahu kana li-ayatina 'anida. At-Tabari: it is not as he hopes and expects, that I should increase him in wealth, children and ease in this world. The Muyassar: the matter is not as this sinner claims; I will not add to it. Al-Qurtubi: that will not happen while he disbelieves in the blessings, and he adds that al-Walid went on seeing loss in his wealth and his children until he died. Each commentator's kalla answers his own reading of azid.",
            "bn": "জবাব আসে সঙ্গে সঙ্গে, ৭৪:১৬ আয়াতে: কাল্লা, ইন্নাহূ কানা লিআয়াতিনা আনীদা। তাবারী বলেন: সে যেমন আশা আর প্রত্যাশা করে, তেমন নয়। দুনিয়ায় আমি তার সম্পদ, সন্তান আর সচ্ছলতা বাড়াব না। মুয়াসসার বলে: এই পাপিষ্ঠ যা দাবি করে, ব্যাপার তেমন নয়, আমি তাকে আর বাড়িয়ে দেব না। কুরতুবী বলেন: নিয়ামতের প্রতি কুফরী নিয়ে তা হবে না। সঙ্গে যোগ করেন, মৃত্যু পর্যন্ত ওয়ালীদ নিজের সম্পদ আর সন্তানে কেবল কমতিই দেখে গেছে। প্রত্যেক তাফসীরকারের কাল্লা তাঁর নিজের আযীদ-পাঠেরই জবাব।"
          },
          {
            "en": "The reason is given in the same breath, and it is not wealth. He was 'anid towards Our signs. At-Tabari explains it as resisting the truth and keeping away from it, like the camel called 'anud, which a note in the printed edition, citing Lisan al-Arab, describes as one that grazes apart from the herd. He takes the signs to be Allah's proofs to His creation through books and messengers. Ibn Kathir calls it obstinacy after knowing the blessings. None of the tafsirs consulted on this verse attaches a sound hadith to it, so none is quoted here.",
            "bn": "কারণটাও আসে একই নিঃশ্বাসে, আর সে কারণ সম্পদ নয়। সে ছিল আমার নিদর্শনের প্রতি আনীদ। তাবারীর ব্যাখ্যায় এর মানে সত্যের বিরোধিতা করা আর সত্য থেকে দূরে সরে থাকা, যেমন আনূদ উট। ছাপা সংস্করণের এক টীকা লিসানুল আরবের বরাতে বলে, এ সেই উট যে পাল ছেড়ে আলাদা চরে। নিদর্শন বলতে তিনি বোঝেন কিতাব আর রাসূলদের মাধ্যমে সৃষ্টির প্রতি আল্লাহর প্রমাণসমূহ। ইবন কাসীর একে বলেন নিয়ামত চেনার পরও একগুঁয়েমি। এ আয়াতে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Gifts Stand Acquitted",
          "bn": "দানের কোনো দোষ নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: one man, whom the sources name, who met three great gifts with obstinacy towards the signs and still expected more. It licenses nothing against any living person or community. It gives no warrant to look at the wealthy, the well-placed or the father of many sons today and read this verse onto them. Allah speaks of the wealth, the sons and the ease as His own giving, and Ma'arif al-Qur'an calls sons at hand a blessing.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত শুধু তা-ই বর্ণনা করে, যা তাতে আছে। একজন মানুষ, সূত্রগুলো যার নাম বলে দেয়। তিনটি বড় দানের জবাব সে দিয়েছে নিদর্শনের প্রতি একগুঁয়েমি দিয়ে, তবু আরও আশা করেছে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আজকের কোনো ধনী, প্রভাবশালী বা অনেক ছেলের বাবার দিকে তাকিয়ে এ আয়াত তার গায়ে চাপানোর অধিকারও কাউকে দেয় না। সম্পদ, ছেলেরা আর সচ্ছলতাকে আল্লাহ নিজের দান বলেছেন, আর মাআরিফুল কুরআন কাছে থাকা সন্তানকে নিয়ামতই বলে।"
          },
          {
            "en": "Read that way, the verse becomes a mirror rather than a pointer. Every reader holds some list of what Allah has given, and every reader hopes for more, which 7:56 commands. The question the verse leaves is what the hope stands on. Ibrahim (AS) hoped with his face towards his Lord; this man hoped with his back to the signs. Before asking for more, it is worth counting the list once, naming its Giver, and asking what each gift was for.",
            "bn": "এভাবে পড়লে আয়াতটি আঙুল তোলার জিনিস থাকে না, হয়ে যায় আয়না। প্রত্যেক পাঠকের হাতেই আল্লাহর দেওয়া কিছু না কিছুর তালিকা আছে। প্রত্যেকেই আরও আশা করে, আর ৭:৫৬ আয়াত সে আশারই নির্দেশ দেয়। আয়াত যে প্রশ্নটা রেখে যায় তা হলো, আশাটা দাঁড়িয়ে আছে কিসের উপর। ইবরাহীম (আঃ) আশা করেছিলেন রবের দিকে মুখ করে। এই লোকটি আশা করেছিল নিদর্শনের দিকে পিঠ ফিরিয়ে। আরও চাওয়ার আগে তালিকাটা একবার গুনে দেখা ভালো, দাতার নাম মুখে আনা ভালো, আর জিজ্ঞেস করা ভালো, প্রতিটি দান কিসের জন্য।"
          }
        ]
      }
    ]
  },
  "74:17": {
    "sections": [
      {
        "h": {
          "en": "A Sentence of Two Words",
          "bn": "দুই শব্দের এক বাক্য"
        },
        "p": [
          {
            "en": "In Arabic the verse is two words: sa-urhiquhu sa'uda, I will load him with sa'ud. It comes straight after 74:16, where the man of this passage is told kalla, no, he will not be given more, because he was 'anid, obstinate, towards Our signs. The sa- fixed to the head of the verb points forward: I will. The pronoun hu, him, is the same man the passage has been describing since 74:11, leave Me with the one I created alone. The promise comes first; its reason follows in 74:18, he thought and he measured.",
            "bn": "আরবিতে আয়াতটি মাত্র দুটি শব্দ: সাউরহিকুহু সাঊদা, আমি তাকে চাপিয়ে দেব সাঊদ। ঠিক আগের আয়াত ৭৪:১৬-তে এই অংশের মানুষটিকে বলা হয়েছে কাল্লা, না, তাকে আর বাড়িয়ে দেওয়া হবে না। কারণ সে ছিল আমার নিদর্শনের প্রতি আনীদ, জেদি বিরোধী। ক্রিয়ার শুরুতে জোড়া 'সা' সামনের দিকে ইশারা করে: আমি করব। 'হু', তাকে, সেই একই মানুষ, ৭৪:১১ থেকে যার কথা চলছে: আমাকে ছেড়ে দাও তার সঙ্গে, যাকে আমি একা সৃষ্টি করেছি। প্রতিশ্রুতি আগে এসেছে। তার কারণ আসে পরে, ৭৪:১৮ আয়াতে: সে ভাবল এবং মেপে ঠিক করল।"
          },
          {
            "en": "The commentaries name him. Al-Muyassar closes its comment on 74:12 to 74:17 by saying the one meant is al-Walid ibn al-Mughira, who set himself against the truth. The English Ibn Kathir calls him al-Walid ibn al-Mughira al-Makhzumi, one of the chiefs of Quraysh, and Ma'arif al-Qur'an names him too. The reports of the occasion, of how he spoke of the Qur'an and then retreated under his people's pressure, are told at 74:11 and 74:23 and are not retold here. This verse concerns what was promised him.",
            "bn": "তাফসীরগুলো তার নাম বলে। ৭৪:১২ থেকে ৭৪:১৭ পর্যন্ত আয়াতের ব্যাখ্যা মুয়াসসার শেষ করে এই কথায়: এখানে উদ্দেশ্য ওয়ালীদ ইবনুল মুগীরা, যে সত্যের বিরুদ্ধে দাঁড়িয়েছিল। ইংরেজি ইবন কাসীর তাকে বলেন ওয়ালীদ ইবনুল মুগীরা আল-মাখযূমী, কুরাইশের নেতাদের একজন। মাআরিফুল কুরআনও তার নাম উল্লেখ করে। কুরআন নিয়ে সে কী বলেছিল আর গোত্রের চাপে কীভাবে পিছিয়ে গিয়েছিল, শানে নুযূলের সেই বর্ণনাগুলো ৭৪:১১ ও ৭৪:২৩ আয়াতে বলা হয়েছে, এখানে আবার বলা হলো না। এ আয়াতের বিষয় তাকে দেওয়া প্রতিশ্রুতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Pressed Into It",
          "bn": "জোর করে চাপিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses sa-urhiquhu as sa-ukallifuhu: I will charge him with it, lay it on him as a task. He adds that Ibn 'Abbas used to say sa-ulji'uhu, I will drive him to it, and he defines irhaq in the speech of the Arabs as driving a person to a thing, pressing him into it. At-Tabari, al-Baghawi and al-Muyassar all open with the same verb, sa-ukallifuhu. Al-Muyassar even sets the verse's own noun beside it: a hardship of torment and of irhaq, exhaustion, from which he has no rest.",
            "bn": "কুরতুবী সাউরহিকুহু-র অর্থ করেন সাউকাল্লিফুহু: আমি এটা তার উপর চাপিয়ে দেব, দায় হিসেবে তার ঘাড়ে তুলে দেব। তিনি আরও বলেন, ইবন আব্বাস (রাঃ) বলতেন সাউলজিউহু, আমি তাকে সেদিকে যেতে বাধ্য করব। আরবদের ভাষায় ইরহাক মানে, কুরতুবীর সংজ্ঞায়, কাউকে জোর করে কোনো কিছুর দিকে ঠেলে দেওয়া। তাবারী, বাগাভী আর মুয়াসসার, তিনজনই একই ক্রিয়া দিয়ে শুরু করেন: সাউকাল্লিফুহু। মুয়াসসার আয়াতের নিজের শব্দটাও পাশে বসিয়ে দেয়: আযাবের এমন কষ্ট ও ইরহাক, মানে ক্লান্তি, যা থেকে তার কোনো বিশ্রাম নেই।"
          },
          {
            "en": "Sa'ud is a word of going up, and the commentators' explanations keep returning to verbs of climbing: he is made to climb it, he goes up in it. Al-Qurtubi also notes that this meaning has already come in Surah al-Jinn. The verse there, 72:17, uses the related form sa'ada: whoever turns away from the remembrance of his Lord, He will thread him into a punishment sa'ada, a rising one. So the picture of a punishment that climbs, or must be climbed, appears in two places in the Qur'an, each time tied to a refusal of what was sent.",
            "bn": "সাঊদ শব্দে আছে উপরে ওঠার ভাব। তাফসীরকারদের ব্যাখ্যাও ঘুরেফিরে ওঠার ক্রিয়াতেই ফেরে: তাকে তাতে চড়তে বাধ্য করা হবে, সে তাতে উঠতে থাকবে। কুরতুবী আরও জানান, এ অর্থ সূরা জিনে আগেই এসেছে। সেখানকার আয়াত ৭২:১৭ একই মূলের আরেক রূপ ব্যবহার করে, সাআদা: যে তার রবের স্মরণ থেকে মুখ ফিরিয়ে নেয়, তিনি তাকে প্রবেশ করাবেন এক ক্রমবর্ধমান আযাবে। অর্থাৎ যে আযাব উপরে ওঠে, কিংবা যাতে উঠতে হয়, তার ছবি কুরআনে দুই জায়গায় এসেছে। দুবারই তা জুড়ে আছে পাঠানো সত্যকে প্রত্যাখ্যানের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Toil Without Respite",
          "bn": "বিরামহীন কষ্ট"
        },
        "p": [
          {
            "en": "At-Tabari's own explanation is that Allah says: I will charge him with a hardship of torment from which he has no rest. He then gives the early authorities. Mujahid, by two routes: mashaqqa min al-'adhab, a hardship of torment. Qatada, by one route: a torment from which there is no rest; by another, Mujahid's very words. Ibn Zayd: ta'ab min al-'adhab, a weariness of torment. Ibn Kathir reports Mujahid and Qatada in the same way and adds that Ibn Jarir, at-Tabari, chose this view.",
            "bn": "তাবারীর নিজের ব্যাখ্যা হলো, আল্লাহ বলছেন: আমি তার উপর আযাবের এমন কষ্ট চাপাব, যা থেকে তার কোনো বিশ্রাম নেই। এরপর তিনি পূর্বসূরিদের কথা আনেন। মুজাহিদ, দুটি সূত্রে: মাশাক্কাতুম মিনাল আযাব, আযাবের কষ্ট। কাতাদা, এক সূত্রে: এমন আযাব যাতে কোনো বিরাম নেই। আরেক সূত্রে তিনি মুজাহিদের হুবহু কথাটাই বলেন। ইবন যায়দ বলেন: তাআবুম মিনাল আযাব, আযাবের ক্লান্তি। ইবন কাসীরও মুজাহিদ ও কাতাদার কথা একইভাবে উদ্ধৃত করেন। সঙ্গে জানান, ইবন জারীর তাবারী এই মতটিই গ্রহণ করেছেন।"
          },
          {
            "en": "Al-Qurtubi gives the same meaning from Ibn 'Abbas: I will charge him with a hardship of torment in which there is no rest, and says something similar is reported from al-Hasan and Qatada. Al-Baghawi makes it his opening gloss, and for al-Muyassar it is the whole explanation. On this reading sa'ud names a quality of the punishment rather than a place: hard, uphill, unrelieved. The steepness is the hardship itself, and the man who was given every comfort is promised a load with no level ground under it.",
            "bn": "কুরতুবী একই অর্থ আনেন ইবন আব্বাস (রাঃ) থেকে: আমি তার উপর আযাবের এমন কষ্ট চাপাব, যাতে কোনো বিশ্রাম নেই। তিনি বলেন, হাসান ও কাতাদা থেকেও এমন কথা বর্ণিত। বাগাভী এ দিয়েই ব্যাখ্যা শুরু করেন, আর মুয়াসসারের পুরো ব্যাখ্যাই এটুকু। এই পাঠে সাঊদ কোনো জায়গার নাম নয়, আযাবের ধরন: কঠিন, চড়াই, বিরতিহীন। খাড়া ভাবটাই এখানে কষ্ট। যাকে সব আরাম দেওয়া হয়েছিল, তার জন্য প্রতিশ্রুতি এমন বোঝার, যার নিচে কোনো সমতল জমি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rock Inside the Fire",
          "bn": "আগুনের ভেতরের পাথর"
        },
        "p": [
          {
            "en": "Others take sa'ud as the name of something in Hell. At-Tabari records this as a second view, introduced with qila, it is said: sa'ud is a mountain in the Fire which the people of the Fire are made to climb. Ibn Kathir reports through Qatada from Ibn 'Abbas that sa'ud is a huge rock in Jahannam over which the disbeliever is dragged on his face. As-Suddi, also in Ibn Kathir, says it is a smooth rock in Jahannam which he is made to climb.",
            "bn": "অন্যরা সাঊদকে জাহান্নামের ভেতরের একটি নির্দিষ্ট জিনিসের নাম ধরেন। তাবারী এটাকে দ্বিতীয় মত হিসেবে আনেন, 'কীলা', বলা হয়, শব্দ দিয়ে: সাঊদ আগুনের ভেতর এক পাহাড়, যাতে জাহান্নামীদের চড়তে বাধ্য করা হয়। ইবন কাসীর কাতাদার সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, সাঊদ জাহান্নামের এক বিশাল পাথর। কাফিরকে মুখের উপর ভর দিয়ে তার উপর দিয়ে টেনে নেওয়া হবে। ইবন কাসীরেই আছে সুদ্দীর কথা: এটা জাহান্নামের এক মসৃণ পাথর, যাতে তাকে চড়তে বাধ্য করা হবে।"
          },
          {
            "en": "Al-Baghawi gives al-Kalbi's fuller picture: a smooth rock in the Fire which he is made to climb, not allowed to draw breath as he goes, pulled from in front with chains of iron and beaten from behind with rods of iron. He climbs it in forty years; when he reaches its top he is sent down to its foot, then made to climb again, and that is his lot forever. Al-Qurtubi carries a similar description through 'Atiyya from Abu Sa'id al-Khudri, given there as Abu Sa'id's own words.",
            "bn": "বাগাভী কালবীর আরও বিস্তারিত ছবি তুলে ধরেন। আগুনের ভেতর এক মসৃণ পাথর, যাতে তাকে চড়তে বাধ্য করা হবে। চড়ার সময় শ্বাস নেওয়ার সুযোগ দেওয়া হবে না। সামনে থেকে লোহার শিকল দিয়ে টানা হবে, পেছন থেকে লোহার মুগুর দিয়ে পেটানো হবে। চল্লিশ বছরে সে চূড়ায় পৌঁছবে। চূড়ায় উঠলেই তাকে নিচে নামিয়ে দেওয়া হবে, তারপর আবার চড়তে বাধ্য করা হবে। চিরকাল এটাই তার দশা। কুরতুবীও আতিয়্যার সূত্রে আবু সাঈদ খুদরী (রাঃ) থেকে এমন একটি বর্ণনা আনেন, যা সেখানে আবু সাঈদের নিজের কথা হিসেবে এসেছে।"
          },
          {
            "en": "So the readings differ, and the difference is kept here without a choice between them. At-Tabari, with Mujahid, Qatada and Ibn Zayd, reads a hardship of torment, and Ibn Kathir names this as at-Tabari's choice. Ibn 'Abbas in Qatada's report, as-Suddi and al-Kalbi read a rock to be climbed or dragged across. Ibn 'Abbas stands on both sides, since al-Qurtubi has him give the hardship reading. Al-Qurtubi adds one more view under qila: sa'ud is his breath rising in the throes of death, so he is punished from within his body as from without.",
            "bn": "তাহলে পাঠ দুই রকম, আর এখানে দুটোকেই রাখা হলো, কোনোটি বেছে নেওয়া হলো না। তাবারী, মুজাহিদ, কাতাদা ও ইবন যায়দের সঙ্গে, অর্থ করেন আযাবের কষ্ট। ইবন কাসীর জানান, তাবারী এটাই গ্রহণ করেছেন। কাতাদার বর্ণনায় ইবন আব্বাস (রাঃ), সুদ্দী আর কালবী বোঝেন এমন এক পাথর, যাতে চড়তে হবে বা যার উপর দিয়ে টেনে নেওয়া হবে। ইবন আব্বাস (রাঃ) আছেন দুই দিকেই, কারণ কুরতুবী তাঁর থেকে কষ্টের অর্থটাও আনেন। কুরতুবী 'বলা হয়' দিয়ে আরও একটি মত যোগ করেন: সাঊদ হলো মৃত্যুযন্ত্রণার সময় তার শ্বাসের উপরে উঠে আসা। ফলে শরীরের বাইরে যেমন, ভেতর থেকেও তেমনি তাকে আযাব দেওয়া হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tirmidhi's Own Verdict",
          "bn": "তিরমিযীর নিজের রায়"
        },
        "p": [
          {
            "en": "One report carries the mountain back to the Prophet ﷺ. At-Tirmidhi records it from Abu Sa'id al-Khudri, raised to the Prophet ﷺ: it describes as-sa'ud as a mountain of fire that the disbeliever climbs for seventy autumns and then falls from in the same way. Because of the grading that follows, its wording is not quoted here as the Prophet's ﷺ speech. At-Tirmidhi grades it himself. This hadith is gharib, he says; we know it as the Prophet's ﷺ words only through Ibn Lahi'a, and something of it is reported from 'Atiyya from Abu Sa'id as Abu Sa'id's own saying.",
            "bn": "একটি বর্ণনা পাহাড়ের কথাটিকে নবী ﷺ পর্যন্ত পৌঁছায়। তিরমিযী আবু সাঈদ খুদরী (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন। তাতে সাঊদকে আগুনের এক পাহাড় বলা হয়েছে, যাতে কাফির সত্তর বছর ধরে চড়বে, তারপর একইভাবে তা থেকে পড়বে। পরে আসা মানের কারণে এখানে এর শব্দকে নবী ﷺ-এর বাণী হিসেবে উদ্ধৃত করা হলো না। তিরমিযী নিজেই এর মান জানিয়ে দেন। তাঁর কথায়, এ হাদীস গারীব। নবী ﷺ-এর বাণী হিসেবে আমরা একে চিনি কেবল ইবন লাহীআর সূত্রে। আর আতিয়্যার সূত্রে আবু সাঈদ থেকে এর কিছু অংশ আবু সাঈদের নিজের কথা হিসেবে বর্ণিত হয়েছে।"
          },
          {
            "en": "At-Tirmidhi does not call it sound; his word is gharib, and he ties the Prophetic form to one narrator. Ibn Kathir quotes that remark and answers kadha qal, so he said, because at-Tabari has the same report through a different narrator, 'Amr ibn al-Harith, from Darraj. Of the report Ibn Kathir then says that it contains gharaba wa nakara, strangeness and something objectionable. Al-Qurtubi relays at-Tirmidhi's gharib, and al-Baghawi cites the report as one he has narrated, without a grading of his own.",
            "bn": "তিরমিযী একে সহীহ বলেননি। তাঁর শব্দ গারীব, আর নবীর বাণী হিসেবে বর্ণনাটিকে তিনি একজন বর্ণনাকারীর সঙ্গে বেঁধে দিয়েছেন। ইবন কাসীর তাঁর এ মন্তব্য উদ্ধৃত করে বলেন, কাযা কাল, তিনি এমনই বলেছেন। কারণ তাবারী একই বর্ণনা আনেন অন্য এক বর্ণনাকারী, আমর ইবনুল হারিসের মাধ্যমে, দাররাজ থেকে। এরপর বর্ণনাটি সম্পর্কে ইবন কাসীর বলেন, এতে আছে গারাবা ও নাকারা, অদ্ভুততা ও আপত্তিকর কিছু। কুরতুবী তিরমিযীর গারীব মন্তব্যটি পৌঁছে দেন। আর বাগাভী বর্ণনাটি নিজের বর্ণিত বলে উল্লেখ করেন, নিজস্ব কোনো মান দেন না।"
          },
          {
            "en": "A second report, through 'Atiyya from Abu Sa'id, is carried by at-Tabari, by al-Baghawi and by Ibn Kathir from Ibn Abi Hatim as the Prophet's ﷺ words, with more detail of the climb. At-Tirmidhi's note mentions that something of it comes through 'Atiyya as Abu Sa'id's own words, and its wording is not given here. So no tafsir consulted for this verse attaches a sound hadith to it. The two readings above rest on the verse's words and the early explanations, and neither depends on these reports.",
            "bn": "আতিয়্যার সূত্রে আবু সাঈদ (রাঃ) থেকে দ্বিতীয় একটি বর্ণনা নবী ﷺ-এর বাণী হিসেবে এনেছেন তাবারী, বাগাভী, আর ইবন আবী হাতিমের বরাতে ইবন কাসীর। তাতে চড়ার আরও খুঁটিনাটি আছে। তিরমিযীর মন্তব্যে আছে, আতিয়্যার সূত্রে এর কিছু অংশ আবু সাঈদের নিজের কথা হিসেবে এসেছে। তাই এর শব্দগুলো এখানে দেওয়া হলো না। সোজা কথায়, এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয় না। উপরের দুই পাঠ দাঁড়িয়ে আছে আয়াতের শব্দ আর পূর্বসূরিদের ব্যাখ্যার উপর। কোনোটিই এই বর্ণনাগুলোর উপর নির্ভরশীল নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Smooth Ground, Then a Slope",
          "bn": "সমতল পথের পর খাড়া ঢাল"
        },
        "p": [
          {
            "en": "Read with the verses before it, the word answers what the man had been given. In 74:14 Allah says wa mahhadtu lahu tamhida, and I smoothed the way for him, which al-Muyassar explains as making the means of living easy for him. In 74:15 he still hoped for more. The reply in 74:16 is no, and in 74:17 what is promised is not more of the same but sa'ud, a climb. The contrast between levelled ground and a slope is drawn here from the order of the verses; the commentators consulted do not spell it out.",
            "bn": "আগের আয়াতগুলোর সঙ্গে মিলিয়ে পড়লে দেখা যায়, শব্দটা তাকে দেওয়া নিয়ামতেরই জবাব। ৭৪:১৪ আয়াতে আল্লাহ বলেন, ওয়া মাহহাদতু লাহু তামহীদা, আমি তার পথ মসৃণ করে দিয়েছি। মুয়াসসারের ব্যাখ্যায়, তার জীবিকার পথ সহজ করে দিয়েছি। ৭৪:১৫ আয়াতে তবু সে আরও চাইত। ৭৪:১৬ আয়াতে জবাব: না। আর ৭৪:১৭ আয়াতে যা প্রতিশ্রুত, তা আগের মতো আরও নিয়ামত নয়, বরং সাঊদ, এক চড়াই। সমতল জমি আর খাড়া ঢালের এই বৈপরীত্য এখানে আয়াতের ক্রম থেকে টানা হলো। যে তাফসীরগুলো দেখা হয়েছে, সেগুলো তা আলাদা করে বলে না।"
          },
          {
            "en": "Ibn Kathir's English abridgment draws the link forward instead. He paraphrases Allah's meaning: We only caused him to face the grievous torment of sa'ud, Our bringing him close to the harsh torment, because he was far away from faith; and that was because he thought and plotted, in 74:18. As-Sa'di has no separate comment on this verse in the text consulted, but on 74:16 he says the man knew the signs and then denied them, and was not content to turn away from them: he set about fighting them and trying to undo them.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষেপ সম্পর্কটা টানে সামনের দিকে। তিনি আল্লাহর কথার মর্ম এভাবে বলেন: আমি তাকে সাঊদের কঠিন আযাবের মুখোমুখি করেছি, কঠিন আযাবের কাছে নিয়ে গেছি, কারণ সে ঈমান থেকে বহু দূরে ছিল। আর তা এজন্য যে, ৭৪:১৮ আয়াত অনুযায়ী, সে ভাবল ও ফন্দি আঁটল। দেখা পাঠে সা'দী এ আয়াতের আলাদা ব্যাখ্যা দেননি। তবে ৭৪:১৬ আয়াতে তিনি বলেন, লোকটি নিদর্শনগুলো চিনেছিল, তারপর অস্বীকার করেছিল। শুধু মুখ ফিরিয়ে নিয়েই সে থামেনি, সেগুলোর বিরুদ্ধে লড়তে আর সেগুলো বাতিল করতে উঠেপড়ে লেগেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken of One Man",
          "bn": "একজন মানুষকে নিয়েই কথা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of one man of the past, the man the commentators name as al-Walid ibn al-Mughira, and of what Allah promised him. It describes what the text describes and licenses nothing against any living person or community. No reader is given the right to point at someone today, a critic, a doubter or a wealthy opponent, and announce that sa'ud awaits him. The promise is Allah's, spoken in the first person, sa-urhiquhu, I will; the verdict is His, and it was not handed on.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি অতীতের একজন মানুষের কথা বলে, তাফসীরকারেরা যার নাম বলেন ওয়ালীদ ইবনুল মুগীরা, আর আল্লাহ তাকে কী প্রতিশ্রুতি দিয়েছেন সেটুকু। আয়াত শুধু ততটুকুই বলে যতটুকু তার শব্দে আছে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। কোনো সমালোচক, সন্দেহকারী বা ধনী বিরোধীর দিকে আঙুল তুলে 'সাঊদ তোমার জন্য অপেক্ষা করছে' বলার অধিকার কোনো পাঠকের নেই। প্রতিশ্রুতিটা আল্লাহর, তাঁর নিজের মুখে: সাউরহিকুহু, আমি করব। রায়ও তাঁর, আর তা কারও হাতে তুলে দেওয়া হয়নি।"
          },
          {
            "en": "Al-Muyassar widens the passage only to a kind of conduct: this is the recompense of everyone who sets himself against the truth and casts it aside. That sentence is a warning addressed to a deed, and its first reader is the one reading it. Its right use is a question to oneself: do I resist what I know to be true when accepting it would cost me something? It is not a label to fasten on another person, whose heart and whose end no one knows but Allah.",
            "bn": "মুয়াসসার আয়াতগুলোকে বিস্তৃত করে কেবল একটা আচরণের দিকে: সত্যের বিরুদ্ধে যে দাঁড়ায় আর সত্যকে ছুড়ে ফেলে, এটাই তার প্রতিদান। এ বাক্য একটা কাজের বিরুদ্ধে সতর্কবাণী। এর প্রথম পাঠক যিনি পড়ছেন তিনি নিজে। এর সঠিক ব্যবহার নিজেকে প্রশ্ন করা: সত্য মেনে নিলে কিছু হারাতে হবে বলে আমি কি জেনেশুনে সত্যকে ঠেকিয়ে রাখি? অন্য কারও গায়ে লাগিয়ে দেওয়ার তকমা এটা নয়। কারও অন্তর আর শেষ পরিণতি আল্লাহ ছাড়া কেউ জানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Smaller Climbs Taken Now",
          "bn": "এখনই নেওয়া ছোট চড়াই"
        },
        "p": [
          {
            "en": "What the verse leaves the reader is more than fear. The man in this passage was given ease, was shown the signs, and refused them, and the slope he was promised lies beyond this life. The reader still lives where choices are made. In Surah al-Jinn the rising punishment is tied to its cause, turning away from the remembrance of his Lord, and the same verse names the way out of the warning by naming what was turned from: the remembrance itself, still open to anyone who turns back to it.",
            "bn": "আয়াতটি পাঠকের জন্য শুধু ভয় রেখে যায় না। এই অংশের মানুষটিকে স্বাচ্ছন্দ্য দেওয়া হয়েছিল, নিদর্শন দেখানো হয়েছিল, আর সে তা প্রত্যাখ্যান করেছিল। তার জন্য প্রতিশ্রুত ঢাল এই জীবনের ওপারে। পাঠক কিন্তু এখনো সেখানে বাস করেন, যেখানে সিদ্ধান্ত নেওয়া যায়। সূরা জিনে ক্রমবর্ধমান আযাবের সঙ্গে তার কারণও বলা আছে: রবের স্মরণ থেকে মুখ ফিরিয়ে নেওয়া। যা থেকে মুখ ফেরানো হয়েছিল, তার নাম নিয়েই আয়াতটি বেরোনোর পথও দেখিয়ে দেয়। সেই স্মরণ এখনো খোলা, যে-ই তার দিকে ফিরে আসে তার জন্য।"
          },
          {
            "en": "Every truth that asks something of a person is a small climb: admitting a fault, keeping a prayer on time, giving up a gain that came the wrong way, speaking fairly of someone one dislikes. Each feels steep at the moment and easy to put off. The verse shows where one man's long refusal ended. Taking the smaller climbs now, while the ground is still under one's feet and the choice is still one's own, is the plainest answer a believer can give to these two words.",
            "bn": "যে সত্যই মানুষের কাছে কিছু চায়, তা এক একটা ছোট চড়াই। নিজের ভুল স্বীকার করা, সময়মতো নামায পড়া, অন্যায় পথে আসা লাভ ছেড়ে দেওয়া, অপছন্দের মানুষ সম্পর্কেও ইনসাফের কথা বলা। মুহূর্তে প্রতিটিই খাড়া মনে হয়, পিছিয়ে দেওয়াও সহজ লাগে। আয়াতটি দেখায়, একজন মানুষের দীর্ঘ প্রত্যাখ্যান কোথায় গিয়ে থামল। পায়ের নিচে মাটি থাকতে থাকতে, সিদ্ধান্ত নিজের হাতে থাকতে থাকতে, ছোট চড়াইগুলো এখনই উঠে ফেলা, এই দুই শব্দের সবচেয়ে সরল জবাব এটাই, যা একজন মুমিন দিতে পারেন।"
          },
          {
            "en": "And the ease itself is part of the lesson. Wealth stretched wide, sons at hand and a smoothed path were given to this man before any of his choices, as the passage lists them in 74:12 to 74:14. They were not proof that more was owed, and 74:16 says so. Whatever has been made smooth for a reader today is a trust of the same kind, and the question the verse leaves behind is whether that smooth ground is being used to climb towards the truth or to walk away from it.",
            "bn": "আর স্বাচ্ছন্দ্যটাও এই শিক্ষার অংশ। ৭৪:১২ থেকে ৭৪:১৪ আয়াতে যেমন তালিকা দেওয়া আছে, বিপুল সম্পদ, কাছে থাকা ছেলেরা আর মসৃণ পথ, এসব লোকটি পেয়েছিল তার কোনো সিদ্ধান্তের আগেই। এগুলো প্রমাণ ছিল না যে তার আরও পাওনা আছে, ৭৪:১৬ আয়াত সে কথাই বলে দেয়। আজ পাঠকের জন্য যা কিছু সহজ করে দেওয়া হয়েছে, তাও একই ধরনের আমানত। আয়াত যে প্রশ্নটা রেখে যায় তা হলো: সেই সমতল জমি কি সত্যের দিকে চড়ার কাজে লাগছে, নাকি সত্য থেকে দূরে হেঁটে যাওয়ার কাজে?"
          }
        ]
      }
    ]
  },
  "74:19": {
    "sections": [
      {
        "h": {
          "en": "A Verdict Between Two Verbs",
          "bn": "দুই ক্রিয়ার মাঝে এক রায়"
        },
        "p": [
          {
            "en": "Fa-qutila kayfa qaddar: three Arabic words, and the verse is complete. It answers the verse just before it, innahu fakkara wa-qaddar, he thought and he measured, and it is followed by its own double in 74:20, which repeats the words after thumma. The Muyassar reads the run plainly: he made ready within himself an attack on the Qur'an, so he was cursed and deserved ruin for it; how did he prepare it? A verb of measuring closed the verse before, and the same verb closes this one, so the verdict lands on the very act that was described.",
            "bn": "ফাকুতিলা কাইফা কাদ্দার: আরবিতে তিনটি শব্দ, আর আয়াত শেষ। আগের আয়াতে বলা হয়েছিল, ইন্নাহু ফাক্কারা ওয়া কাদ্দার, সে চিন্তা করল আর মেপে ঠিক করল। এই আয়াত তার জবাব। আর পরের ৭৪:২০ আয়াত সুম্মা দিয়ে শুরু করে একই কথা আবার বলে। মুয়াসসার পুরো ধারাটা সহজ ভাষায় পড়ে: কুরআনের বিরুদ্ধে আঘাত সে মনে মনে প্রস্তুত করেছিল, তাই সে অভিশপ্ত হলো এবং এর ফলে ধ্বংসের যোগ্য হলো। কীভাবে সে তা প্রস্তুত করল! আগের আয়াত শেষ হয়েছিল মাপার ক্রিয়া দিয়ে, এ আয়াতও শেষ হয় সেই একই ক্রিয়ায়। ফলে রায়টা গিয়ে পড়ে ঠিক সেই কাজের উপর, যার বর্ণনা একটু আগে এসেছে।"
          },
          {
            "en": "Whom the passage concerns is not left to guesswork. Ibn Kathir names him as al-Walid ibn al-Mughira al-Makhzumi, one of the chiefs of Quraysh, and at-Tabari relays from Mujahid that the one who thought and measured was al-Walid, on the day of Dar an-Nadwa. The occasion is told at length in the commentaries and is taken up on the pages for 74:11 and 74:23. Here one sentence is enough to place the verse: a man who had heard the Qur'an set about finding the word that would discredit it, and these three words are the response to his search.",
            "bn": "অংশটি কার সম্পর্কে, তা অনুমানের উপর ছাড়া হয়নি। ইবন কাসীর তার নাম বলেন ওয়ালীদ ইবনুল মুগীরা আল-মাখযূমী, কুরাইশের নেতাদের একজন। তাবারী মুজাহিদ থেকে বর্ণনা করেন, যে চিন্তা করেছিল আর মেপে ঠিক করেছিল, সে ওয়ালীদ, আর ঘটনাটা দারুন নাদওয়ার দিনের। প্রেক্ষাপটের বিস্তারিত তাফসীরগুলোতে আছে, আর ৭৪:১১ ও ৭৪:২৩ আয়াতের পাতায় সে আলোচনা এসেছে। এখানে আয়াতটির জায়গা বোঝাতে এক বাক্যই যথেষ্ট। এক লোক কুরআন শুনেছিল, তারপর এমন একটা কথা খুঁজতে লাগল যা দিয়ে একে খাটো করা যায়। এই তিনটি শব্দ তার সেই খোঁজার জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Cursed, Punished, or Overpowered",
          "bn": "অভিশপ্ত, শাস্তিপ্রাপ্ত, না পরাভূত"
        },
        "p": [
          {
            "en": "Qutila is literally he was killed, but no commentator fetched for this verse reads it as a report of a death. Al-Qurtubi's first gloss is a single word: lu'ina, he was cursed. Al-Baghawi opens the same way, and at-Tabari, explaining the run of verses together, glosses it as lu'ina too. The Muyassar keeps the curse and adds its consequence: he was cursed, and by that he deserved ruin. Ma'arif al-Qur'an's translation reaches for an English exclamation of the same kind, Death unto him, which is an outcry rather than an announcement.",
            "bn": "কুতিলা শব্দের আক্ষরিক অর্থ, তাকে হত্যা করা হলো। কিন্তু এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই একে কারও মৃত্যুর খবর হিসেবে পড়ে না। কুরতুবীর প্রথম ব্যাখ্যা এক শব্দের: লুইনা, সে অভিশপ্ত হলো। বাগাভীও শুরু করেন এভাবেই। তাবারী আয়াতগুলো একসঙ্গে ব্যাখ্যা করতে গিয়েও একই অর্থ দেন, লুইনা। মুয়াসসার অভিশাপের সঙ্গে তার পরিণতিও জুড়ে দেয়: সে অভিশপ্ত হলো, আর এর ফলে ধ্বংসের যোগ্য হলো। মাআরিফুল কুরআন অনুবাদে ইংরেজির একটা আক্ষেপসূচক কথা বেছে নেয়, যার মানে দাঁড়ায় মরণ হোক তার। এটা কোনো ঘোষণা নয়, এক ধিক্কার।"
          },
          {
            "en": "Two further glosses stand beside the curse. Az-Zuhri, quoted by both al-Qurtubi and al-Baghawi, says 'udhdhiba: he was punished. Al-Qurtubi then reports that some of the people of interpretation used to say the meaning is that he was overpowered and overcome, since anything brought low and subdued may be called muqattal. He supports this with a line of Imru' al-Qays that speaks of a heart as muqattal. So the one word is read three ways in the sources: cursed, punished, subdued. They are not weighed against one another there, and they are not weighed here either.",
            "bn": "অভিশাপের পাশাপাশি আরও দুটি ব্যাখ্যা আছে। যুহরীর কথা কুরতুবী ও বাগাভী দুজনেই উদ্ধৃত করেন: উযযিবা, তাকে শাস্তি দেওয়া হলো। এরপর কুরতুবী জানান, তাফসীরকারদের কেউ কেউ বলতেন, অর্থ হলো সে পরাভূত হলো, পরাজিত হলো। কারণ যাকেই নত ও বশ করা হয়, তাকে মুকাত্তাল বলা যায়। এর সমর্থনে তিনি ইমরুল কায়সের একটি পঙ্‌ক্তি আনেন, যেখানে একটি হৃদয়কে মুকাত্তাল বলা হয়েছে। তাহলে উৎসগুলোতে একই শব্দের তিনটি পাঠ: অভিশপ্ত, শাস্তিপ্রাপ্ত, পরাভূত। সেখানে এগুলোর কোনোটিকে অন্যটির উপর প্রাধান্য দেওয়া হয়নি, এখানেও দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Worded as a Prayer Against",
          "bn": "বদদোয়ার ভাষায় বলা"
        },
        "p": [
          {
            "en": "What the readings share is the form. Al-Qurtubi, right after az-Zuhri's gloss, says that the phrase belongs to the category of supplication, min bab ad-du'a'. Ibn Kathir, in the Arabic and in the English abridgement alike, says of this verse and of its repeat the same few words: a supplication against him. Whichever sense one gives to qutila, then, the sentence is worded as a pronouncement upon the man and not as a narrative of something that later happened to him. The verse judges what he did with his mind; it does not tell the story of his end.",
            "bn": "পাঠগুলোর মধ্যে মিল তাদের গড়নে। যুহরীর ব্যাখ্যার ঠিক পরেই কুরতুবী বলেন, বাক্যটি দোয়ার শ্রেণির, মিন বাবিদ দুআ। ইবন কাসীর আরবি মূল গ্রন্থে এবং ইংরেজি সংক্ষেপে, দুই জায়গাতেই, এ আয়াত আর এর পুনরাবৃত্তি সম্পর্কে একই ছোট কথা বলেন: এটা তার বিরুদ্ধে বদদোয়া। কাজেই কুতিলা শব্দের যে অর্থই নেওয়া হোক, বাক্যটি লোকটির উপর এক ঘোষিত রায়ের ভাষায় বলা। পরে তার কী ঘটেছিল, তার বিবরণ এটা নয়। আয়াতটি বিচার করে সে নিজের বুদ্ধি দিয়ে কী করেছিল। তার শেষ পরিণতির কাহিনি এটা বলে না।"
          },
          {
            "en": "One commentator adds words of his own. In the English abridgement, Ibn Kathir names al-Walid as one of the chiefs of Quraysh and adds, may Allah curse him. That phrase is his, and the verse does not need a reader to echo it. The verse describes one man and what he did with what he heard, and it pronounces on him alone. It licenses nothing against any living person or community, and it gives no reader the right to aim its words at a neighbour, an opponent, or anyone else whose final end is known only to Allah.",
            "bn": "একজন তাফসীরকার নিজের কিছু কথাও যোগ করেন। ইংরেজি সংক্ষেপে ইবন কাসীর ওয়ালীদকে কুরাইশের নেতাদের একজন বলে উল্লেখ করেন, তারপর বলেন, আল্লাহ তাকে লানত করুন। কথাটা তাঁর নিজের। পাঠককে তা প্রতিধ্বনি করতে হবে, আয়াত এমন কিছু চায় না। আয়াতটি একজন মানুষের বর্ণনা দেয়, আর শোনা কথার সঙ্গে সে কী আচরণ করেছিল তা বলে। রায়ও শুধু তার উপর। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, প্রতিপক্ষ বা অন্য যে কারও দিকে এর শব্দগুলো তাক করার অধিকারও কোনো পাঠকের নেই। কার শেষ কেমন হবে, তা কেবল আল্লাহই জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Kayfa: Marvel or Any Manner",
          "bn": "কাইফা: বিস্ময়, না যেভাবেই হোক"
        },
        "p": [
          {
            "en": "Kayfa qaddar: how he measured! Al-Qurtubi reports that some people took kayfa here as an expression of wonder, ta'jib, the way people say to a man whose doing astonishes them: how did you do this? He compares it with unzur kayfa darabu laka al-amthal, see how they strike likenesses for you, words found at 17:48 and again at 25:9. Al-Baghawi widens the tone: kayfa qaddar is said by way of wonder, of disapproval and of rebuke together. On this reading the question asks for no information. It holds the measuring up to be looked at.",
            "bn": "কাইফা কাদ্দার: কেমন করে সে মেপে ঠিক করল! কুরতুবী জানান, কিছু লোক এখানে কাইফা শব্দকে বিস্ময়ের প্রকাশ হিসেবে নিয়েছেন। কারও কাজ দেখে অবাক হলে যেমন বলা হয়: এটা তুমি কীভাবে করলে? তিনি এর তুলনা দেন উনযুর কাইফা দারাবূ লাকাল আমসাল কথাটির সঙ্গে, দেখো, তারা তোমার জন্য কেমন সব উপমা বানায়। এ কথা আছে ১৭:৪৮ আয়াতে, আবার ২৫:৯ আয়াতে। বাগাভী সুরটাকে আরও চওড়া করেন। তাঁর মতে কাইফা কাদ্দার একসঙ্গে বিস্ময়, অসম্মতি আর তিরস্কারের ভঙ্গিতে বলা। এ পাঠে প্রশ্নটা কোনো তথ্য চায় না। মাপার কাজটাকেই সবার চোখের সামনে তুলে ধরে।"
          },
          {
            "en": "A second reading turns kayfa from an exclamation into a condition. On the repeat in 74:20, al-Qurtubi explains kayfa qaddar as 'ala ayyi halin qaddar: in whatever way he measured. Al-Baghawi reports the same sense under it is said: cursed in whatever way he measured his words, as one says, I shall surely strike him however he acted. On the first reading the verse marvels at the scheme. On the second it declares that no version of the scheme escapes the verdict, whichever shape he gave it. Both are carried in the sources, and the three words bear either.",
            "bn": "দ্বিতীয় এক পাঠ কাইফা শব্দকে বিস্ময়সূচক থেকে শর্তে বদলে দেয়। ৭৪:২০ আয়াতের পুনরাবৃত্তিতে কুরতুবী কাইফা কাদ্দারের ব্যাখ্যা দেন আলা আইয়ি হালিন কাদ্দার: যেভাবেই সে মেপে থাকুক। বাগাভীও 'বলা হয়' কথাটি দিয়ে একই অর্থ আনেন: যেভাবেই সে কথা সাজিয়ে থাকুক, সে অভিশপ্ত। যেমন কেউ বলে, সে যা-ই করুক, আমি তাকে মারবই। প্রথম পাঠে আয়াতটি ফন্দিটা দেখে বিস্ময় প্রকাশ করে। দ্বিতীয় পাঠে ঘোষণা করে, ফন্দিটাকে সে যে চেহারাই দিক, কোনো রূপই রায় থেকে রেহাই পাবে না। দুটি পাঠই উৎসে আছে, আর তিনটি শব্দ দুটোই বহন করতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Qaddara Weighed",
          "bn": "কাদ্দারা কী মাপল"
        },
        "p": [
          {
            "en": "Taqdir is measuring out, fixing the size or shape of a thing. At-Tabari says the man thought about what had been sent down to Muhammad ﷺ of the Qur'an, and measured what he would say about it. Ibn Kathir, on the verse before, says he considered what to say about the Qur'an when he was asked about it, and thought over what speech he could invent, yakhtaliq. The English abridgement renders the verb plotted. The Muyassar's word is a'adda: he made ready within himself the attack he would make on Muhammad ﷺ and on the Qur'an.",
            "bn": "তাকদীর মানে মেপে ঠিক করা, কোনো জিনিসের আকার বা গড়ন নির্ধারণ করা। তাবারী বলেন, মুহাম্মাদ ﷺ-এর উপর কুরআনের যা নাযিল হয়েছিল, লোকটি তা নিয়ে ভাবল, তারপর মেপে ঠিক করল এ সম্পর্কে কী বলবে। ইবন কাসীর আগের আয়াতের আলোচনায় বলেন, কুরআন সম্পর্কে জিজ্ঞেস করা হলে কী বলবে, সে তা ভাবল। ভাবল, কোন কথা বানিয়ে বলা যায়, ইয়াখতালিক। ইংরেজি সংক্ষেপে ক্রিয়াটির অনুবাদ করা হয়েছে ষড়যন্ত্র করা অর্থে। মুয়াসসারের শব্দ আআদ্দা: মুহাম্মাদ ﷺ ও কুরআনের বিরুদ্ধে যে আঘাত সে হানবে, তা মনে মনে তৈরি করে রাখল।"
          },
          {
            "en": "Ma'arif al-Qur'an gives the verb a narrower sense. Qaddara, it says, comes from taqdir and literally denotes to suggest, and its translation reads: how bad is the suggestion he has put forward! Its picture is of a man who pondered carefully and then proposed the label of magic, on the ground that the Qur'an separates father from son and brother from brother. The difference is small but real: the commentators above describe a charge prepared in private, while Ma'arif describes a proposal put to others. On either reading the measuring was aimed at a verdict he could announce.",
            "bn": "মাআরিফুল কুরআন ক্রিয়াটিকে আরও সরু অর্থে নেয়। তার মতে কাদ্দারা এসেছে তাকদীর থেকে, আর এর আক্ষরিক অর্থ প্রস্তাব করা। তার অনুবাদও সে অনুযায়ী: কী জঘন্য প্রস্তাবই না সে সামনে আনল! সেখানে ছবিটা এমন এক লোকের, যে খুব ভেবেচিন্তে জাদুর তকমা লাগানোর প্রস্তাব দিল। যুক্তি ছিল, এই বাণী বাবা আর ছেলেকে, ভাই আর ভাইকে আলাদা করে দেয়। পার্থক্যটা ছোট, তবে আসল। উপরের তাফসীরকারেরা বলেন গোপনে প্রস্তুত করা এক অভিযোগের কথা। মাআরিফ বলে অন্যদের সামনে রাখা এক প্রস্তাবের কথা। দুই পাঠেই মাপজোখের লক্ষ্য ছিল এমন এক রায়, যা সে ঘোষণা করতে পারবে।"
          },
          {
            "en": "As-Sa'di gives the reason for the verdict in a single clause that covers this verse and its repeat together: because he measured out a matter that was not within his range, laysa fi tawrihi, and reached for what neither he nor anyone like him could attain. On this reading the fault is not only bad faith but overreach. A man sized up the speech of Allah as though it were a thing he could take the measure of, and then set a label on it. The verb that described his thinking becomes, in as-Sa'di's hands, the name of his presumption.",
            "bn": "সা'দী রায়ের কারণ বলেন এক বাক্যাংশে, যা এ আয়াত আর এর পুনরাবৃত্তি দুটোকেই জুড়ে নেয়। কারণ সে এমন এক বিষয় মাপতে বসেছিল, যা তার সাধ্যের সীমায় পড়ে না, লাইসা ফী তাওরিহি। হাত বাড়িয়েছিল এমন কিছুর দিকে, যার নাগাল সে নিজে পায় না, তার মতো কেউই পায় না। এ পাঠে দোষ শুধু অসৎ উদ্দেশ্য নয়, সীমা ছাড়িয়ে যাওয়াও। আল্লাহর বাণীকে সে এমনভাবে মাপতে চাইল, যেন এটা তার মাপার মতো কোনো জিনিস। তারপর তার গায়ে একটা তকমা সেঁটে দিল। যে ক্রিয়া তার চিন্তার বর্ণনা দিচ্ছিল, সা'দীর ব্যাখ্যায় সেটাই হয়ে ওঠে তার স্পর্ধার নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Once With Fa, Again With Thumma",
          "bn": "একবার ফা, আবার সুম্মা"
        },
        "p": [
          {
            "en": "The next verse says the same words again, now opened with thumma: then may he be ruined, how he measured. The commentators read the repeat differently. Al-Baghawi says it is repeated for emphasis, li-t-ta'kid. Al-Qurtubi reads it as a curse after a curse, la'nan ba'da la'n, and then reports a second view: that the first qutila is one kind of punishment and the second another kind. The Muyassar renders the pair simply: he was cursed, then he was cursed likewise. Each keeps the doubled verdict; they differ over whether the second adds force or adds content.",
            "bn": "পরের আয়াত একই কথা আবার বলে, এবার শুরুতে সুম্মা: তারপর আবারও ধ্বংস হোক সে, কেমন করে সে মেপে ঠিক করল! এই পুনরাবৃত্তি তাফসীরকারেরা ভিন্ন ভিন্নভাবে পড়েন। বাগাভী বলেন, জোর দেওয়ার জন্য কথাটা দুবার এসেছে, লিত-তাকীদ। কুরতুবী একে পড়েন অভিশাপের পর অভিশাপ হিসেবে, লা'নান বা'দা লা'ন। এরপর তিনি আরেকটি মত জানান: প্রথম কুতিলা এক ধরনের শাস্তি, দ্বিতীয়টি আরেক ধরনের। মুয়াসসার জোড়াটাকে সোজাভাবে বলে: সে অভিশপ্ত হলো, তারপর একইভাবে আবার অভিশপ্ত হলো। সবাই রায়টাকে দ্বিগুণ রাখেন। মতভেদ শুধু এ নিয়ে যে দ্বিতীয়টা জোর বাড়ায়, নাকি নতুন কিছু যোগ করে।"
          },
          {
            "en": "At-Tabari preserves a reading that ties each curse to its own step. Under the verses that follow, he relays from Ibn Zayd an account in which al-Walid weighed the charges in turn and rejected them: it was not poetry, it was not soothsaying. Ibn Zayd then recites the two verses and explains them: cursed, how he measured, when he said it is not poetry; then cursed, how he measured, when he said it is not soothsaying. He does not spell out why the verdict falls on those moments. One way to hear him is that each label he set aside only sent him looking for another.",
            "bn": "তাবারী এমন এক পাঠ সংরক্ষণ করেছেন, যা প্রতিটি অভিশাপকে আলাদা এক ধাপের সঙ্গে বাঁধে। পরের আয়াতগুলোর আলোচনায় তিনি ইবন যায়দ থেকে একটি বিবরণ আনেন। সেখানে ওয়ালীদ অভিযোগগুলো একটা একটা করে ওজন করে বাতিল করে: এটা কবিতা নয়, এটা গণকের কথাও নয়। তারপর ইবন যায়দ আয়াত দুটি পড়ে ব্যাখ্যা দেন। প্রথম অভিশাপ, যখন সে বলল এটা কবিতা নয়। দ্বিতীয় অভিশাপ, যখন সে বলল এটা গণকের কথা নয়। ঠিক ওই মুহূর্তগুলোতেই রায় কেন পড়ল, তা তিনি খুলে বলেননি। একভাবে কথাটা বোঝা যায়: একেকটা তকমা বাদ দিয়ে সে শুধু আরেকটা তকমার খোঁজে নামছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Judged Before He Spoke",
          "bn": "মুখ খোলার আগেই রায়"
        },
        "p": [
          {
            "en": "The Muyassar's running paraphrase shows where the verse sits in the sequence. He thought and prepared his attack, and was cursed for it; then cursed again; then he looked over what he had prepared; then he frowned and scowled, when his stratagems ran thin and he found no fault to strike at; then he turned away, too proud to acknowledge the truth, and only then said it was magic. The verdict of 74:19 falls in the middle of the deliberation, before the word magic is spoken in 74:24. The measuring alone is already judged.",
            "bn": "মুয়াসসারের ধারাবাহিক ব্যাখ্যা দেখায়, ঘটনার ক্রমে আয়াতটির জায়গা কোথায়। সে ভাবল, আঘাতটা তৈরি করল, আর এর জন্য অভিশপ্ত হলো। তারপর আবার অভিশপ্ত হলো। তারপর যা তৈরি করেছিল, তা নিয়ে আবার ভাবল। তারপর কৌশলগুলো যখন ফুরিয়ে আসছিল, আঘাত করার মতো কোনো খুঁত পাচ্ছিল না, তখন ভ্রু কুঁচকাল, মুখ বাঁকাল। তারপর সত্য মেনে নেওয়াকে নিজের মর্যাদার চেয়ে ছোট ভেবে মুখ ফিরিয়ে নিল। কেবল তখনই বলল, এ তো জাদু। ৭৪:২৪ আয়াতে জাদু শব্দটা উচ্চারিত হওয়ার আগেই, ভাবনার মাঝপথে ৭৪:১৯ আয়াতের রায় এসে পড়ে। শুধু মাপজোখটাই বিচারের জন্য যথেষ্ট ছিল।"
          },
          {
            "en": "Several reports attach the passage to al-Walid. At-Tabari and Ibn Kathir both relay from Qatada, introduced with they claim, a report of what he said after hearing the Qur'an, ending with this verse being revealed about him. Ibn Kathir also relays a longer account through al-'Awfi from Ibn 'Abbas, and Ma'arif al-Qur'an a longer one still from al-Qurtubi. Those narratives, and how much weight they carry, are discussed at 74:23 and are not retold here. None of the tafsir fetched for this verse attaches a sound hadith of the Prophet ﷺ to it.",
            "bn": "অংশটিকে ওয়ালীদের সঙ্গে যুক্ত করে কয়েকটি বর্ণনা। তাবারী ও ইবন কাসীর দুজনেই কাতাদা থেকে 'তারা দাবি করে' কথাটি দিয়ে একটি বর্ণনা আনেন। কুরআন শোনার পর সে কী বলেছিল, তা সেখানে আছে, আর শেষে আছে যে তার সম্পর্কেই এ আয়াত নাযিল হয়। ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আরও দীর্ঘ এক বিবরণ আনেন। মাআরিফুল কুরআন কুরতুবী থেকে আনে তার চেয়েও দীর্ঘ একটি। এসব বর্ণনা আর সেগুলোর ওজন কতটা, তা ৭৪:২৩ আয়াতের আলোচনায় এসেছে, এখানে আবার বলা হচ্ছে না। এ আয়াতের জন্য দেখা কোনো তাফসীরে নবী ﷺ-এর কোনো সহীহ হাদীস এর সঙ্গে যুক্ত করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Thinking That Serves a Verdict",
          "bn": "রায়ের সেবায় খাটা চিন্তা"
        },
        "p": [
          {
            "en": "The verse does not condemn thinking. The verse before it uses two verbs of thought, and the Qur'an describes itself in 38:29 as a blessed Book sent down so that people would reflect on its verses. What is condemned is thinking enlisted for a conclusion already chosen. The commentators' words all point there: he measured what he would say, he thought over what speech he could invent, he made ready an attack. The mind was working, and working hard, and the direction of that effort is exactly what the three words judge.",
            "bn": "আয়াতটি চিন্তার নিন্দা করে না। আগের আয়াতেই চিন্তার দুটি ক্রিয়া আছে। আর কুরআন ৩৮:২৯ আয়াতে নিজের পরিচয় দেয় এক বরকতময় কিতাব হিসেবে, যা নাযিল হয়েছে যাতে মানুষ এর আয়াত নিয়ে ভাবে। নিন্দা সেই চিন্তার, যাকে আগেই বেছে রাখা এক সিদ্ধান্তের কাজে লাগানো হয়েছে। তাফসীরকারদের সব কথা সেদিকেই ইঙ্গিত করে। সে মেপে ঠিক করল কী বলবে, ভাবল কোন কথা বানানো যায়, একটা আঘাত তৈরি করে রাখল। মাথা খাটছিল, আর বেশ খাটছিল। সেই খাটুনি কোন দিকে গেল, তিনটি শব্দ ঠিক সেটারই বিচার করে।"
          },
          {
            "en": "That makes the verse a mirror held up to the reader, not a stick for others. Most of us have met a truth that asks something costly and felt the pull to measure it rather than be measured by it. As-Sa'di's phrase is worth keeping in view: a matter beyond one's range. The speech of Allah is not something a listener sizes up and labels. When it reaches you, the honest response is to let it weigh you, and to notice the moment when your deliberating has quietly turned into drafting a defence.",
            "bn": "তাই আয়াতটি পাঠকের সামনে ধরা এক আয়না, অন্যকে পেটানোর লাঠি নয়। আমাদের বেশির ভাগই কখনো না কখনো এমন সত্যের মুখোমুখি হয়েছি, যা চড়া দাম চায়। তখন মন টানে সত্যটাকে মাপতে, নিজে তার মাপে না দাঁড়াতে। সা'দীর কথাটা মনে রাখার মতো: নিজের সাধ্যের বাইরের বিষয়। আল্লাহর বাণী এমন কিছু নয়, যাকে শ্রোতা মেপে নিয়ে একটা তকমা লাগিয়ে দেবে। এ বাণী যখন আপনার কাছে পৌঁছায়, সৎ জবাব হলো তাকে আপনাকে মাপতে দেওয়া। আর খেয়াল রাখা, কখন আপনার ভেবে দেখা চুপিচুপি আত্মপক্ষ সমর্থনের খসড়া লেখায় বদলে গেছে।"
          },
          {
            "en": "The doubled verdict carries a further warning, about persistence. On al-Baghawi's reading the repeat is emphasis; on al-Qurtubi's it is one curse laid upon another. Either way, the scheme was not judged once and then let go. Yet the passage concerns one man, and his case is Allah's to decide, not ours to extend. For the reader it leaves a question that can still be answered while there is time: when I think about what I have heard from the Qur'an, am I looking for its truth, or for my way out of it?",
            "bn": "দ্বিগুণ রায়ের মধ্যে আরেকটা সতর্কবার্তাও আছে, লেগে থাকা নিয়ে। বাগাভীর পাঠে পুনরাবৃত্তি জোর দেওয়ার জন্য, কুরতুবীর পাঠে এক অভিশাপের উপর আরেক অভিশাপ। যেভাবেই পড়া হোক, ফন্দিটার বিচার একবার করে ছেড়ে দেওয়া হয়নি। তবু অংশটি একজন মানুষকে নিয়ে, আর তার ফয়সালা আল্লাহর হাতে। আমাদের কাজ তা অন্যদের উপর টেনে নেওয়া নয়। পাঠকের জন্য আয়াতটি রেখে যায় এমন এক প্রশ্ন, যার জবাব সময় থাকতে এখনো দেওয়া যায়: কুরআন থেকে যা শুনেছি, তা নিয়ে যখন ভাবি, আমি কি তার সত্য খুঁজি, নাকি তা থেকে বেরোনোর পথ খুঁজি?"
          }
        ]
      }
    ]
  },
  "74:23": {
    "sections": [
      {
        "h": {
          "en": "Three Words at the Hinge",
          "bn": "মোড় ঘোরানো তিন শব্দ"
        },
        "p": [
          {
            "en": "Thumma adbara wa-stakbara: then he turned his back, and he was arrogant. The verse is three Arabic words, and it is the last link in a chain of thumma, then, that runs through 74:20, 74:21 and 74:22. He looked, he frowned and scowled, and now he turns and lifts himself up. In 74:24 the word changes. Fa-qala, so he said: the next step is speech, and the speech is the verdict he finally pronounced on the Quran. This verse is the hinge between the face and the tongue.",
            "bn": "সুম্মা আদবারা ওয়াসতাকবারা: তারপর সে পিঠ ফেরাল আর অহংকার করল। আরবিতে মাত্র তিনটি শব্দ। ৭৪:২০, ৭৪:২১ আর ৭৪:২২ আয়াত জুড়ে 'সুম্মা' অর্থাৎ 'তারপর' দিয়ে যে শিকল গাঁথা, এ আয়াত তার শেষ কড়া। সে তাকাল, ভ্রু কুঁচকাল, মুখ কালো করল। এবার সে ঘুরে দাঁড়াল আর নিজেকে উঁচুতে তুলল। ৭৪:২৪ আয়াতে এসে শব্দটা বদলে যায়। 'ফাকালা', অতঃপর সে বলল। পরের ধাপ কথা, আর সেই কথাই কুরআন সম্পর্কে তার শেষ রায়। চেহারা আর জিভের মাঝখানের জোড় এই আয়াত।"
          },
          {
            "en": "The commentators consulted for this passage name the man as al-Walid ibn al-Mughira al-Makhzumi; who he was, and what he was given, belong to 74:11 and the verses after it. This article stays with one moment in his story: the turn. It asks what he turned from, what the arrogance was, how the commentators read the two verbs, and what the reports say happened around them. The verdict of 74:24 and 74:25 appears only as the place the turn led, not as a subject of its own.",
            "bn": "এ অংশের যেসব তাফসীর আমরা খুলে দেখেছি, সেগুলো লোকটির নাম বলে ওয়ালীদ ইবনুল মুগীরা আল-মাখযূমী। সে কে ছিল, তাকে কী দেওয়া হয়েছিল, সে আলোচনা ৭৪:১১ ও তার পরের আয়াতগুলোর। এখানে আমরা তার কাহিনির শুধু একটি মুহূর্ত ধরে থাকব: ফিরে যাওয়ার মুহূর্ত। সে কী থেকে ফিরল, অহংকারটা কিসের, তাফসীরকারেরা ক্রিয়া দুটি কীভাবে পড়েন, আর আশপাশে কী ঘটেছিল বলে বর্ণনা আছে, এগুলোই প্রশ্ন। ৭৪:২৪ ও ৭৪:২৫ আয়াতের রায় আসবে কেবল এই ফেরার গন্তব্য হিসেবে, আলাদা বিষয় হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Back and the Raised Head",
          "bn": "ফেরানো পিঠ, উঁচু মাথা"
        },
        "p": [
          {
            "en": "Adbara is built on the root d-b-r, the root of dubur, the back. To do it is to show someone your back, the opposite of facing them. As-Sa'di glosses it with a single word, tawalla, he turned away. Al-Qurtubi gives it a little more body: walla wa-a'rada, he turned and went aside, and then adds a direction, dhahiban ila ahlihi, going off to his family. The picture is of a man who has heard enough, gets up from the conversation, and leaves it behind him.",
            "bn": "আদবারা শব্দের মূলে আছে দ-ব-র, যেখান থেকে এসেছে 'দুবুর', মানে পিঠ। কাজটার অর্থ কাউকে পিঠ দেখানো, মুখোমুখি হওয়ার উল্টো। সা'দী একটি শব্দেই অর্থ বলে দেন: 'তাওয়াল্লা', সে মুখ ফিরিয়ে নিল। কুরতুবী আরেকটু খুলে বলেন: 'ওয়াল্লা ওয়া আ'রাদা', সে ফিরল ও সরে গেল। তারপর দিকটাও জুড়ে দেন: 'যাহিবান ইলা আহলিহি', নিজের পরিবারের দিকে চলে গেল। ছবিটা এমন এক লোকের, যে যথেষ্ট শুনে ফেলেছে বলে আলোচনা থেকে উঠে পড়ে আর সেটাকে পেছনে ফেলে চলে যায়।"
          },
          {
            "en": "Wa-stakbara comes from k-b-r, the root of greatness. Al-Qurtubi explains it as ta'azzama 'an an yu'mina: he thought himself too great to believe. Al-Baghawi says takabbara hina du'iya ilayhi, he behaved proudly when he was invited to it. The Muyassar puts it as ta'azzama an ya'tarifa bihi, he held himself above admitting it. Each of them makes the arrogance a refusal of something specific. It is not a general mood of haughtiness; it is pride standing in the doorway of faith, keeping a man from walking through.",
            "bn": "ওয়াসতাকবারা এসেছে ক-ব-র ধাতু থেকে, যার মূল অর্থ বড়ত্ব। কুরতুবী এর ব্যাখ্যা দেন 'তা'আযযামা আন আন ইউ'মিনা': ঈমান আনাকে সে নিজের মর্যাদার নিচে মনে করল। বাগাভী বলেন, তাকে যখন ঈমানের দিকে ডাকা হলো, সে বড়াই দেখাল। মুয়াসসারের ভাষায়, সত্যকে স্বীকার করাকে সে নিজের জন্য অপমান ভাবল। তিনজনই অহংকারকে বেঁধে দেন নির্দিষ্ট এক অস্বীকারের সঙ্গে। এ কোনো সাধারণ দেমাকি মেজাজ নয়। এ সেই অহংকার, যে ঈমানের দরজায় দাঁড়িয়ে মানুষকে ভেতরে ঢুকতে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking Backwards From the Truth",
          "bn": "সত্য থেকে উল্টো পায়ে"
        },
        "p": [
          {
            "en": "The verse names no object. It does not say what he turned from or what he was too proud for; the commentators supply it. Ibn Kathir writes that he was turned away from the truth, wa-raja'a al-qahqara, and went back walking backwards, mustakbiran 'an al-inqiyad li-l-Quran, too proud to yield to the Quran. Al-qahqara is retreat without turning round, the face still turned to what is being left. The image fits the verses before it: he had looked straight at the thing, and then gave ground.",
            "bn": "সে কী থেকে ফিরল, কিসের ব্যাপারে অহংকার করল, আয়াত তা বলে না। এই ফাঁকটা পূরণ করেন তাফসীরকারেরা। ইবন কাসীর লেখেন, তাকে সত্য থেকে ফিরিয়ে দেওয়া হলো, আর সে 'রাজা'আল কাহকারা', উল্টো পায়ে পিছিয়ে গেল, কুরআনের কাছে নত হওয়াকে অহংকারে প্রত্যাখ্যান করে। 'কাহকারা' মানে মুখ না ঘুরিয়ে পেছন দিকে হাঁটা। যেটা ছেড়ে যাচ্ছে, মুখ তখনো সেদিকেই। আগের আয়াতগুলোর সঙ্গে ছবিটা মিলে যায়। জিনিসটার দিকে সে সোজাসুজি তাকিয়েছিল, তারপর পিছু হটল।"
          },
          {
            "en": "At-Tabari's comment on the verse, which the edition consulted here carries under 74:24, gives two objects, each verb receiving its own. Thumma walla 'an al-iman wa-t-tasdiq bima anzala Allah min kitabihi: he turned away from faith and from affirming what Allah had sent down of His Book. Wa-stakbara 'an al-iqrar bi-l-haqq: and he was too proud to acknowledge the truth. So the turning is from belief and the pride is against admission. The Muyassar keeps both together: he went back turning away from the truth, and held himself above admitting it.",
            "bn": "এ আয়াতে তাবারীর ব্যাখ্যা আমাদের খোলা সংস্করণে এসেছে ৭৪:২৪ আয়াতের অধীনে। সেখানে তিনি দুই ক্রিয়ার জন্য আলাদা আলাদা লক্ষ্য বলে দেন। প্রথমটি: সে ঈমান থেকে মুখ ফেরাল, আর আল্লাহ তাঁর কিতাবে যা নাজিল করেছেন তাকে সত্য বলে মানা থেকেও। দ্বিতীয়টি: সত্যকে স্বীকার করতে সে অহংকার করল। ফলে ফেরাটা বিশ্বাস থেকে, আর অহংকারটা স্বীকার করার বিরুদ্ধে। মুয়াসসার দুটোকে একসঙ্গে রাখে: সে সত্য থেকে মুখ ঘুরিয়ে ফিরে গেল, আর তা স্বীকার করাকে নিজের মর্যাদার নিচে ভাবল।"
          },
          {
            "en": "Put side by side, the objects differ in wording but point the same way: the truth, in Ibn Kathir and the Muyassar; faith and affirming the revealed Book, in at-Tabari; yielding to the Quran, again in Ibn Kathir. None of them describes an argument he failed to follow. In every gloss he turns from the truth itself, and the Muyassar's phrase, too proud to admit it, speaks of a man who was in a position to admit it. That is why the verse needs no object. The turning is the whole act.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, ভাষা আলাদা হলেও সবার ইশারা একই দিকে। ইবন কাসীর ও মুয়াসসারে সেটা সত্য। তাবারীতে ঈমান আর নাজিল হওয়া কিতাবকে সত্য বলে মানা। ইবন কাসীরে আবার কুরআনের কাছে নত হওয়া। কেউই বলেন না যে কোনো যুক্তি সে বুঝতে পারেনি। প্রতিটি ব্যাখ্যায় সে ফিরছে খোদ সত্য থেকে। আর মুয়াসসারের কথা, স্বীকার করতে অহংকার, এমন লোকের কথা বলে, যার স্বীকার করার মতো অবস্থা ছিল। এ কারণেই সে কী থেকে ফিরল, আয়াতে তা আলাদা করে বলার দরকার পড়ে না। ফিরে যাওয়াটাই পুরো কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving the Room, or Leaving Faith",
          "bn": "মজলিস ছাড়া, না ঈমান ছাড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets out two ways of reading the pair. His first is physical: adbara means he turned and went off to his family, and istakbara means he held himself too great to believe. The back here is a real back, walking out of a real gathering. Then, under the formula wa-qila, it has been said, he gives a second reading: adbara 'an al-iman, he turned his back on faith, wa-stakbara hina du'iya ilayhi, and was proud when he was called to it.",
            "bn": "কুরতুবী ক্রিয়া দুটো পড়ার দুটি পথ দেখান। প্রথমটি শারীরিক। আদবারা মানে সে ঘুরে নিজের পরিবারের দিকে চলে গেল, আর ইসতাকবারা মানে ঈমান আনাকে সে নিজের মর্যাদার নিচে ভাবল। এখানে পিঠটা সত্যিকারের পিঠ, সত্যিকারের এক মজলিস ছেড়ে বেরিয়ে যাওয়া। তারপর 'ওয়া কীলা', অর্থাৎ 'বলা হয়েছে', এই শব্দে তিনি দ্বিতীয় পাঠ আনেন: সে ঈমানের দিক থেকে পিঠ ফেরাল, আর তাকে যখন ঈমানের দিকে ডাকা হলো, সে অহংকার করল।"
          },
          {
            "en": "Al-Baghawi gives only the second: 'an al-iman, from faith, and takabbara hina du'iya ilayhi, he was proud when invited to it. On this reading there may have been no walking away at all, only an inner refusal at the moment of the call. Al-Qurtubi does not choose between his two readings, and neither will this article. The first gives the scene a body, the second gives it a meaning, and nothing in the three words rules either out: a man can turn his back on a room and on a truth at once.",
            "bn": "বাগাভী শুধু দ্বিতীয় পাঠটি দেন: ঈমান থেকে ফিরল, আর ডাকা হলে বড়াই দেখাল। এ পাঠে হয়তো উঠে চলে যাওয়ার কোনো ঘটনাই ছিল না। ছিল ডাক আসার মুহূর্তে ভেতরের একটা অস্বীকার। কুরতুবী তাঁর দুই পাঠের কোনোটিকে বেছে নেন না, এ প্রবন্ধও নেবে না। প্রথমটি দৃশ্যটাকে শরীর দেয়, দ্বিতীয়টি দেয় অর্থ। আর আয়াতের তিনটি শব্দের কোনোটিই এর কোনো একটাকে বাতিল করে না। একজন মানুষ একসঙ্গে একটা ঘর থেকেও পিঠ ফেরাতে পারে, একটা সত্য থেকেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Frown Was Heading",
          "bn": "কোঁচকানো ভ্রুর গন্তব্য"
        },
        "p": [
          {
            "en": "The Muyassar reads 74:20 to 74:25 as one movement. He thought within himself and prepared what he would say to attack Muhammad and the Quran. Then he reflected on what he had prepared. Then he frowned and soured badly, lamma daqat 'alayhi al-hiyal, when his schemes ran short and he found nothing in the Quran to fault. Then he went back turning away from the truth. On this reading the frown of 74:22 is the face of a man who has searched for a flaw and come back empty-handed.",
            "bn": "মুয়াসসার ৭৪:২০ থেকে ৭৪:২৫ আয়াতকে একটানা এক ঘটনা হিসেবে পড়ে। সে মনে মনে ভাবল, আর মুহাম্মাদ ﷺ ও কুরআনের বিরুদ্ধে কী বলবে তা গুছিয়ে নিল। তারপর যা গুছিয়েছিল তা নিয়ে আবার ভাবল। তারপর ভ্রু কুঁচকে মুখ আরও কালো করল, কারণ তার সব কৌশল ফুরিয়ে এসেছিল। কুরআনে আঙুল তোলার মতো কিছুই সে খুঁজে পায়নি। তারপর সত্য থেকে মুখ ফিরিয়ে চলে গেল। এ পাঠে ৭৪:২২ আয়াতের কোঁচকানো ভ্রু হলো খুঁত খুঁজতে গিয়ে খালি হাতে ফেরা এক মানুষের চেহারা।"
          },
          {
            "en": "Ibn Kathir, on 74:18, says what the thinking was for: he deliberated over what to say about the Quran when he was asked about it, fa-fakkara madha yakhtaliqu min al-maqal, considering what statement he might invent. As-Sa'di, on this verse, calls the turning and the pride natijat sa'yihi, the result of his effort in thought, in deed and in word, and the result is that he said what 74:24 records. Read through these two, the long deliberation was never a search for the truth. It was a search for something to say, and the turn is where it stopped.",
            "bn": "ইবন কাসীর ৭৪:১৮ আয়াতে বলেন, চিন্তাটা কিসের জন্য ছিল। তাকে যখন কুরআন সম্পর্কে জিজ্ঞেস করা হলো, সে ভাবল কী বলবে, কোন কথা বানিয়ে বলা যায়। সা'দী এ আয়াতে ফিরে যাওয়া আর অহংকারকে বলেন তার চিন্তা, কাজ আর কথার চেষ্টার ফল। আর সেই ফল হলো ৭৪:২৪ আয়াতে লেখা তার উক্তি। এ দুজনের চোখে দেখলে দীর্ঘ ভাবনাটা কখনোই সত্যের খোঁজ ছিল না। খোঁজ ছিল বলার মতো একটা কিছুর, আর ফিরে যাওয়ার মুহূর্তে সে খোঁজ থামল।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reports Recount",
          "bn": "বর্ণনাগুলো যা শোনায়"
        },
        "p": [
          {
            "en": "Several commentators carry reports of what he said to his people about the Quran. At-Tabari, under 74:18, gives Qatada's, which opens with za'amu, they claim: he is said to have declared that he had looked into what this man says, that it was no poetry, that it had sweetness and grace, that it rose and was not risen over, and that he had no doubt it was magic. In the same place at-Tabari reports Mujahid placing the thinking on the day of Dar an-Nadwa, the council house.",
            "bn": "কুরআন নিয়ে সে নিজের লোকদের কী বলেছিল, সে বিষয়ে কয়েকজন তাফসীরকার বর্ণনা এনেছেন। তাবারী ৭৪:১৮ আয়াতের অধীনে কাতাদার বর্ণনা দেন। শুরুতেই আছে 'যা'আমূ', অর্থাৎ 'লোকে বলে'। সে নাকি বলেছিল: এই লোক যা বলে আমি তা খুঁটিয়ে দেখেছি। এটা কবিতা নয়। এর মধ্যে মিষ্টতা আছে, লাবণ্য আছে। এ উপরে ওঠে, এর উপরে কিছু ওঠে না। আর এটা যে জাদু, তাতে আমার কোনো সন্দেহ নেই। একই জায়গায় তাবারী মুজাহিদের কথা আনেন, যিনি এই ভাবনাকে বসান দারুন নাদওয়ার দিনে, অর্থাৎ পরামর্শসভার দিনে।"
          },
          {
            "en": "At-Tabari, under 74:24, gives a longer account in the words of Ibn Zayd. He told his people he would probe the man for them that night, found the Prophet ﷺ standing in prayer and reciting, and came back saying he had heard speech sweet, fresh and fruitful that takes hold of hearts. They said poetry; he denied it, saying nobody knew poetry better than he did. They said soothsaying; he denied that too. They said ancient magic, copied down. He said: I do not know; if it is anything, perhaps it is magic handed down.",
            "bn": "তাবারী ৭৪:২৪ আয়াতের অধীনে ইবন যায়দের ভাষায় আরও দীর্ঘ এক বর্ণনা দেন। সে লোকদের বলল, আজ রাতে আমি এই লোককে যাচাই করে আসব। গিয়ে দেখল, নবী ﷺ দাঁড়িয়ে নামাজ পড়ছেন আর তিলাওয়াত করছেন। ফিরে এসে বলল, আমি এমন কথা শুনেছি যা মিষ্ট, সতেজ, ফলবান, যা হৃদয়কে আঁকড়ে ধরে। তারা বলল, কবিতা। সে মানল না: কবিতা আমার চেয়ে ভালো কেউ চেনে না। তারা বলল, গণকের কথা। সেটাও মানল না। তারা বলল, পূর্বপুরুষদের জাদু, লিখে নেওয়া। সে বলল, জানি না। যদি কিছু হয়েই থাকে, তবে হয়তো আগে থেকে চলে আসা জাদু।"
          },
          {
            "en": "Al-Qurtubi, under 74:18, tells a fuller story without a chain. When the opening of Surah Ghafir was revealed, he heard it recited and praised it; the Quraysh said he had gone over, and Abu Jahl went to him with a taunt: that he visited the Prophet ﷺ and Abu Bakr for a share of their food. Al-Qurtubi's words are ghadiba wa-takabbar: he grew angry and proud. Then he asked them whether they had ever seen the man mad, a poet, a liar or a soothsayer, and each time they said no. So, they asked, what is he?",
            "bn": "কুরতুবী ৭৪:১৮ আয়াতের অধীনে কোনো সনদ ছাড়াই আরও পূর্ণ একটি কাহিনি বলেন। সূরা গাফিরের শুরুর অংশ নাজিল হলে সে তা তিলাওয়াত হতে শুনে প্রশংসা করেছিল। কুরাইশরা বলল, সে ধর্ম বদলে ফেলেছে। আবু জাহল তার কাছে গিয়ে খোঁটা দিল: সে নাকি নবী ﷺ আর আবু বকর (রাঃ)-এর কাছে যায় তাঁদের খাবারের ভাগ পেতে। কুরতুবীর শব্দ হলো, সে রেগে গেল আর অহংকার করল। তারপর সে তাদের জিজ্ঞেস করল, তোমরা কি কখনো তাঁকে পাগল, কবি, মিথ্যাবাদী বা গণক হতে দেখেছ? প্রতিবার তারা বলল, না। তখন তারা জানতে চাইল, তাহলে তিনি কী?"
          },
          {
            "en": "In al-Qurtubi's account, he thought, then looked, then frowned, and said: nothing but a sorcerer; do you not see that he separates a man from his family, his children and his clients? On 74:22 al-Qurtubi adds that he frowned in the faces of Muslims who invited him to Islam, and, as another view, at the Prophet ﷺ himself. At-Tabari, under 74:22, has ad-Dahhak say that the Prophet ﷺ invited him to Islam and he replied, hatta anzur, until I look into it; then he thought, and ad-Dahhak runs straight on into the frown, the turn and the verdict.",
            "bn": "কুরতুবীর বর্ণনায় সে ভাবল, তারপর তাকাল, তারপর ভ্রু কুঁচকাল, আর বলল: এ তো জাদুকর ছাড়া কিছু নয়। তোমরা কি দেখো না, সে মানুষকে তার পরিবার, সন্তান আর আশ্রিতদের কাছ থেকে আলাদা করে দেয়? ৭৪:২২ আয়াতে কুরতুবী যোগ করেন, যে মুসলমানরা তাকে ইসলামের দাওয়াত দিয়েছিল, তাদের মুখের ওপর সে ভ্রু কুঁচকেছিল। আরেক মতে, খোদ নবী ﷺ-এর দিকে তাকিয়ে। তাবারী ৭৪:২২ আয়াতের ব্যাখ্যায় দাহহাকের কথা আনেন: নবী ﷺ তাকে ইসলামের দাওয়াত দিলে সে বলল, 'হাত্তা আনযুর', আগে ভেবে দেখি। তারপর সে ভাবল। এরপর দাহহাক না থেমেই বলে যান ভ্রু কোঁচকানো, মুখ ফেরানো আর রায় দেওয়ার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "How Much Weight They Bear",
          "bn": "বর্ণনাগুলোর ওজন কতটুকু"
        },
        "p": [
          {
            "en": "These accounts differ in detail: where he heard the recitation, who pressed him, whether his last word was magic or sorcerer. They also reach us in different states. Qatada's opens with they claim. At-Tabari's chain to ad-Dahhak begins huddithtu, I was told, without naming who told him. Al-Qurtubi gives his story with no chain at all. Ibn Zayd's and Mujahid's appear as their own words, with no Companion named in the text consulted. None is graded there, and none is a saying of the Prophet ﷺ.",
            "bn": "খুঁটিনাটিতে বর্ণনাগুলো মেলে না। সে কোথায় তিলাওয়াত শুনেছিল, কে তাকে চাপ দিয়েছিল, তার শেষ শব্দ জাদু ছিল না জাদুকর, এসব নিয়ে পার্থক্য আছে। আমাদের কাছে পৌঁছেছেও ভিন্ন ভিন্ন অবস্থায়। কাতাদার বর্ণনা শুরু হয় 'লোকে বলে' দিয়ে। দাহহাক পর্যন্ত তাবারীর সনদ শুরু হয় 'হুদ্দিসতু', অর্থাৎ 'আমাকে বলা হয়েছে' দিয়ে, কে বলেছে তার নাম নেই। কুরতুবী তাঁর কাহিনি আনেন কোনো সনদ ছাড়াই। ইবন যায়দ আর মুজাহিদের কথা এসেছে তাঁদের নিজেদের কথা হিসেবে। হাতে থাকা পাঠে কোনো সাহাবীর নাম নেই। সেখানে কোনোটিরই মান বলা নেই, আর কোনোটিই নবী ﷺ-এর বাণী নয়।"
          },
          {
            "en": "No tafsir consulted for this verse attaches a sound hadith to it, so this article quotes none. What the reports share is what the verses themselves already say: he thought, he measured, he looked, and he turned. That much needs no report. And the verse speaks only of what it names, one man's refusal and Allah's judgment on it in the verses around it. It licenses nothing against any living person or community, and gives no one a word with which to brand a person who doubts or disagrees.",
            "bn": "এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদিস জুড়ে দেয়নি। তাই এ লেখায় কোনো হাদিস উদ্ধৃত হয়নি। বর্ণনাগুলোর মধ্যে যেটুকু মিল, আয়াতগুলো নিজেরাই তা বলে দেয়: সে ভাবল, মাপল, তাকাল, তারপর ফিরে গেল। এর জন্য বর্ণনার দরকার নেই। আয়াতটি যা বলে, তা এটুকুই: একজন মানুষের অস্বীকার, আর আশপাশের আয়াতে তার ওপর আল্লাহর ফয়সালা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। যে সন্দেহ করে বা দ্বিমত করে, তাকে দাগিয়ে দেওয়ার মতো কোনো শব্দও এ আয়াত কারও হাতে তুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Thinking Ends in Turning",
          "bn": "ভাবনা যখন পিঠ ফেরানোয় থামে"
        },
        "p": [
          {
            "en": "The verse unsettles a comfortable idea, that refusing the truth is a failure of thought. In this passage the thinking is described at length: he thought, he measured, he looked again. Still it ends in a turned back. What decides the matter is the second verb. Istakbara names something that was there before the thinking began, a sense of his own standing that admitting the truth would cost him. In al-Qurtubi's account the word appears even earlier, when the taunt reaches him: he grew angry, and proud.",
            "bn": "আয়াতটি একটা আরামদায়ক ধারণাকে নাড়িয়ে দেয়। আমরা ভাবি, সত্য অস্বীকার করা মানে ঠিকমতো না ভাবা। অথচ এখানে ভাবনার বর্ণনা বেশ লম্বা: সে ভাবল, মাপল, আবার তাকাল। তবু শেষে সে পিঠ ফিরিয়ে নিল। আসল ফয়সালা করে দেয় দ্বিতীয় ক্রিয়াটি। ইসতাকবারা এমন কিছুর নাম, যা ভাবনা শুরুর আগেই ছিল: নিজের মর্যাদার বোধ, সত্য মেনে নিলে যা খোয়াতে হতো। কুরতুবীর বর্ণনায় শব্দটা আরও আগেই আসে, খোঁটা কানে পৌঁছানোর মুহূর্তে: সে রেগে গেল, আর অহংকার করল।"
          },
          {
            "en": "For the reader, the question is not about him. It is about the moment when something true arrives and asks to be acted on: a correction, a reminder, a verse. The face may frown before the mind has finished. The turn can be quiet, a change of subject, a gathering left early, a promise to think about it later with no plan to return. The answer to adbara is to face the thing. The answer to istakbara is to let it be greater than oneself. Then the words that follow are acceptance, not a verdict built to cover a retreat.",
            "bn": "পাঠকের জন্য প্রশ্নটা তাকে নিয়ে নয়। প্রশ্নটা সেই মুহূর্ত নিয়ে, যখন কোনো সত্য এসে সামনে দাঁড়ায় আর আমল চায়। হতে পারে কারও শুধরে দেওয়া, কোনো নসিহত, কোনো আয়াত। মন ভেবে শেষ করার আগেই মুখ কুঁচকে যেতে পারে। মুখ ফেরানোটাও হতে পারে নিঃশব্দে: কথার মোড় ঘুরিয়ে দেওয়া, আগেভাগে মজলিস ছেড়ে ওঠা, 'পরে ভেবে দেখব' বলা, অথচ ফেরার কোনো ইচ্ছা নেই। আদবারার জবাব হলো বিষয়টার মুখোমুখি হওয়া। ইসতাকবারার জবাব হলো সত্যকে নিজের চেয়ে বড় বলে মেনে নেওয়া। তখন মুখ থেকে যা বের হয়, তা হয় মেনে নেওয়ার কথা। পিছু হটা ঢাকতে বানানো কোনো রায় নয়।"
          }
        ]
      }
    ]
  },
  "74:25": {
    "sections": [
      {
        "h": {
          "en": "Nothing But, a Second Time",
          "bn": "দ্বিতীয়বার 'ছাড়া কিছু নয়'"
        },
        "p": [
          {
            "en": "In hadha illa qawlu l-bashar: this is nothing but the word of a human being. The verse is five Arabic words long, and all five are a quotation. At-Tabari introduces them as Allah reporting what the lone man said about the Qur'an, using the word that first marked this man in 74:11, where the question of who he was is taken up. Nobody steps in here to correct him. The sentence is left to be heard as it was spoken, and Allah's answer waits for the next verse, 74:26.",
            "bn": "'ইন হাযা ইল্লা কাওলুল বাশার': এ তো মানুষের কথা ছাড়া কিছু নয়। আরবিতে আয়াতটি পাঁচ শব্দের, আর পাঁচটিই অন্যের মুখের কথা। তাবারী বলেন, কুরআন সম্পর্কে সেই একাকী লোকটি কী বলেছিল, আল্লাহ এখানে তা জানাচ্ছেন। 'ওয়াহীদ' বা একাকী শব্দটি লোকটির পরিচয় হয়ে প্রথম এসেছে ৭৪:১১ আয়াতে, সে কে ছিল সে আলোচনাও সেখানেই। এখানে কেউ তাকে থামিয়ে শুধরে দেয় না। কথাটা যেমন বলা হয়েছিল তেমনই শোনানো হয়। আল্লাহর জবাব আসে ঠিক পরের আয়াতে, ৭৪:২৬-এ।"
          },
          {
            "en": "It is also the second half of a pair. In 74:24 the man says in hadha illa sihrun yu'thar, this is nothing but magic handed down, and our verse opens with the same three words, in hadha illa. Each sentence shuts out every possibility except one. The first says what kind of thing the Qur'an is, the second whose speech it is, and no joining word stands between them. How he measured his verdict belongs to 74:19, and how he turned away to 74:23. What he finally said is the subject here.",
            "bn": "আয়াতটি আবার এক জোড়ার দ্বিতীয় অংশ। ৭৪:২৪ আয়াতে লোকটি বলে, 'ইন হাযা ইল্লা সিহরুন ইউ'সার', এ তো চলে আসা জাদু ছাড়া কিছু নয়। আমাদের আয়াতও শুরু হয় ওই তিনটি শব্দেই: 'ইন হাযা ইল্লা'। দুটি বাক্যই একটি বাদে বাকি সব সম্ভাবনার দরজা বন্ধ করে দেয়। প্রথমটি বলে কুরআন কী জিনিস, দ্বিতীয়টি বলে এ কার কথা। মাঝে কোনো সংযোজক শব্দও নেই। সে কীভাবে রায় মেপেছিল তা ৭৪:১৯ আয়াতের বিষয়, কীভাবে মুখ ফিরিয়েছিল তা ৭৪:২৩ আয়াতের। শেষে সে কী বলল, এখানে কথা সেটুকু নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Magic Passed Through Many Hands",
          "bn": "হাতে হাতে চলে আসা জাদু"
        },
        "p": [
          {
            "en": "The first half needs its word explained, because the second leans on it. Al-Qurtubi, on 74:24, connects yu'thar with athartu al-hadith, said when you relate something from someone other than yourself, and with hadith ma'thur, a report that later people carry from earlier ones. At-Tabari glosses the word as he takes it over from another, and relays from Abu Razin, he takes it from someone else. The same word can serve for honest transmission. The insult lies in the noun beside it, magic.",
            "bn": "প্রথম অংশের শব্দটা আগে বোঝা দরকার, কারণ দ্বিতীয় অংশ তারই উপর ভর করে আছে। ৭৪:২৪ আয়াতে কুরতুবী 'ইউ'সার'-কে মেলান 'আসারতুল হাদীস' কথাটির সঙ্গে। অন্যের কাছ থেকে পাওয়া কথা বর্ণনা করলে আরবরা এভাবে বলে। 'হাদীস মা'সূর'ও এখান থেকেই, মানে যে বর্ণনা পরের লোকেরা আগের লোকদের থেকে বয়ে আনে। তাবারী শব্দটির অর্থ করেন, সে অন্যের থেকে তা নিয়ে বলে। আবু রাযীন থেকেও তিনি আনেন, সে অন্য কারও কাছ থেকে তা নেয়। একই শব্দ সৎ বর্ণনার বেলাতেও চলে। অপমানটা আছে পাশের শব্দে: জাদু।"
          },
          {
            "en": "Who stands at the other end of the handing down? The commentators fill the gap a little differently. Ibn Kathir explains the charge as magic that Muhammad ﷺ carries from others before him and retells from them. Al-Baghawi makes those others the sorcerers. Al-Muyassar says the ancients. Abu Sa'id ad-Darir, whom al-Qurtubi quotes under 74:25, takes yu'thar to mean inherited. As for magic itself, al-Qurtubi defines it as deception, and adds the wording of some: showing what is false in the form of what is true.",
            "bn": "কার কাছ থেকে চলে আসা? এই ফাঁকটা তাফসীরকারেরা একটু ভিন্ন ভিন্নভাবে ভরেন। ইবন কাসীর অভিযোগটি বোঝান এভাবে: এ এমন জাদু, যা মুহাম্মাদ ﷺ তাঁর আগের লোকদের থেকে বয়ে এনে তাদের কথা হিসেবে শোনান। বাগাভীর মতে সেই লোকেরা জাদুকর। মুয়াসসার বলে, আগের যুগের মানুষ। কুরতুবী ৭৪:২৫ আয়াতের নিচে আবু সাঈদ দারীরের কথা আনেন, যিনি 'ইউ'সার'-এর অর্থ করেন উত্তরাধিকার সূত্রে পাওয়া। আর জাদুর সংজ্ঞায় কুরতুবী বলেন ধোঁকা। কারও কারও ভাষাও তিনি জুড়ে দেন: বাতিলকে হকের চেহারায় দেখানো।"
          },
          {
            "en": "Ibn Kathir copies from at-Tabari a report whose chain ends at 'Ikrima. In it the man is pressed to say something against the Qur'an. He answers that none of them knows poetry better than he does, and that what the Prophet ﷺ says resembles none of it. He asks to be left to think, and when he has thought he says: this is magic that he takes over from another. No grading is given with the report.",
            "bn": "ইবন কাসীর তাবারী থেকে একটি বর্ণনা নকল করেন, যার সনদ ইকরিমা পর্যন্ত গিয়ে থামে। সেখানে লোকটিকে চাপ দেওয়া হয়, কুরআনের বিরুদ্ধে কিছু একটা বলতেই হবে। সে জবাব দেয়, তোমাদের মধ্যে আমার চেয়ে কবিতা বেশি বোঝে এমন কেউ নেই, আর নবী ﷺ যা বলেন তার সঙ্গে কবিতার কোনো মিল নেই। এরপর সে ভাবার সময় চায়। ভাবা শেষ হলে বলে, এ হলো জাদু, যা সে অন্যের থেকে নিয়ে বলে। বর্ণনাটির মান সম্পর্কে কিছু বলা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Five Words Deny",
          "bn": "পাঁচ শব্দ যা অস্বীকার করে"
        },
        "p": [
          {
            "en": "At-Tabari glosses the verse in two steps. What Muhammad ﷺ recites, the man claims, is nothing but the speech of a son of Adam; and then, it is not the speech of Allah. The second step is not in the wording of the verse. At-Tabari draws out what the wording is for: to say that only a human being said this is to say that Allah did not. In this sentence the man gives no opinion on whether the words are fine or poor. He speaks about where they come from.",
            "bn": "তাবারী আয়াতটির অর্থ খোলেন দুই ধাপে। লোকটির দাবি, মুহাম্মাদ ﷺ যা তিলাওয়াত করেন তা আদম সন্তানের কথা ছাড়া কিছু নয়। এরপর দ্বিতীয় ধাপ: এ আল্লাহর কালাম নয়। দ্বিতীয় কথাটা আয়াতের শব্দে নেই। শব্দগুলো কী উদ্দেশ্যে বলা, তাবারী সেটাই বের করে দেখান। কেবল মানুষই এ কথা বলেছে, এমন দাবির মানেই হলো আল্লাহ এ কথা বলেননি। কথাগুলো সুন্দর না অসুন্দর, এ বাক্যে লোকটি সে নিয়ে কিছু বলে না। তার কথা উৎস নিয়ে, এ কালাম কোথা থেকে এল তা নিয়ে।"
          },
          {
            "en": "Al-Muyassar spells out what this says about the Messenger ﷺ: it is the speech of created beings, which Muhammad ﷺ learned from them and then claimed to be from Allah. So the charge falls on the Book and on the Messenger ﷺ who brought it. Al-Qurtubi also reads created beings, and adds an effect: hearts are deceived by it as they are deceived by magic. If we set this beside his definition of magic as deception, a step he does not take himself, the two halves join. The words are human, the claim runs, and their hold on the heart is a trick.",
            "bn": "এ কথায় রাসূল ﷺ সম্পর্কে কী বলা হলো, মুয়াসসার তা খুলে লেখে: এ সৃষ্টির কথা, মুহাম্মাদ ﷺ তাদের কাছে শিখেছেন, তারপর দাবি করেছেন এ আল্লাহর কাছ থেকে। অভিযোগটা তাই একসঙ্গে কিতাবের উপরও পড়ে, কিতাব যিনি এনেছেন তাঁর উপরও। কুরতুবীও বলেন সৃষ্টির কথা, সঙ্গে যোগ করেন এর প্রভাব: জাদুতে মন যেমন ধোঁকা খায়, এতেও তেমনি ধোঁকা খায়। তিনি জাদুর সংজ্ঞা দিয়েছিলেন ধোঁকা। দুটো কথা তিনি নিজে মেলান না, আমরা পাশাপাশি রাখছি। তাতে রায়ের দুই অংশ জুড়ে যায়। দাবিটা দাঁড়ায় এমন: কথাগুলো মানুষের, আর মনের উপর এর টান নিছক চাতুরি।"
          },
          {
            "en": "As-Sa'di takes both sentences together and hears the claim sink lower: not the speech of Allah but of human beings, and not of good human beings either, but of the wicked among them, every lying sorcerer. The commentators are explaining the charge here, not sharing it. Their glosses differ in what they bring out. At-Tabari brings out a source denied, al-Muyassar a messenger accused, al-Qurtubi hearts supposedly deceived, and as-Sa'di an insult to whoever the source was meant to be. Setting them side by side is our doing, and the man's two sentences have room for all four.",
            "bn": "সা'দী দুটি বাক্য একসঙ্গে নেন, আর দেখান দাবিটা আরও নিচে নামছে। এ আল্লাহর কালাম নয়, মানুষের কথা। তা-ও ভালো মানুষের নয়, বরং মন্দ লোকদের, প্রতিটি মিথ্যাবাদী জাদুকরের। তাফসীরকারেরা এখানে অভিযোগটা বুঝিয়ে দিচ্ছেন, তাতে সায় দিচ্ছেন না। একেকজনের ব্যাখ্যায় একেকটা দিক সামনে আসে। তাবারীর ব্যাখ্যায় উৎসের অস্বীকার, মুয়াসসারে রাসূল ﷺ-এর উপর অভিযোগ, কুরতুবীতে মন ধোঁকা খাওয়ার দাবি, আর সা'দীতে সেই কথিত উৎসের প্রতি অপমান। এভাবে পাশাপাশি সাজানোটা আমাদের। লোকটির দুই বাক্যে চারটিরই জায়গা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Names Do Not Agree",
          "bn": "নামগুলো মেলে না"
        },
        "p": [
          {
            "en": "If a human being said it, then who? Some commentators hear the word as pointing at someone in particular. As-Suddi, in al-Qurtubi, says they meant Sayyar, a slave of Banu l-Hadrami who used to sit with the Prophet ﷺ, and so they claimed that he had learned it from him. Al-Baghawi hears two people, Yasar and Jabr, and says the charge is that it was taken over from them. His gloss brings back the verb of 74:24, as if the second sentence named the hands which the first had left unnamed.",
            "bn": "মানুষই যদি বলে থাকে, তবে কোন মানুষ? কোনো কোনো তাফসীরকারের মতে শব্দটি নির্দিষ্ট কারও দিকে ইশারা করে। কুরতুবীর বর্ণনায় সুদ্দী বলেন, তারা বোঝাতে চেয়েছিল বনু হাদরামীর গোলাম সাইয়ারকে। সে নবী ﷺ-এর কাছে বসত, আর তাই তারা দাবি করল, তিনি তার কাছেই এ কথা শিখেছেন। বাগাভীর মতে ইশারাটা দুজনের দিকে, ইয়াসার ও জাবর। অভিযোগ হলো, এ কথা তাদের থেকেই নেওয়া। তাঁর ব্যাখ্যায় ৭৪:২৪ আয়াতের ক্রিয়াটিই ফিরে আসে। প্রথম বাক্য যাদের নাম বলেনি, দ্বিতীয় বাক্য যেন তাদের নাম বলে দেয়।"
          },
          {
            "en": "The rest come under the formula qila, it has been said, with no speaker named. Al-Baghawi and al-Qurtubi both record Musaylima, whom al-Baghawi calls the man of al-Yamama. Al-Qurtubi's list also has the people of Babylon, from whom it was supposedly received; 'Adi al-Hadrami, the soothsayer; and those who had laid claim to prophethood earlier, so that the Prophet ﷺ was accused of weaving on their loom. Al-Qurtubi gives none of these a chain, and he does not choose among them.",
            "bn": "বাকি নামগুলো আসে 'কীলা' অর্থাৎ 'বলা হয়েছে' কথাটির আড়ালে, কে বলেছেন তার উল্লেখ নেই। বাগাভী আর কুরতুবী দুজনেই মুসাইলিমার নাম লেখেন, বাগাভী তাকে বলেন ইয়ামামার লোক। কুরতুবীর তালিকায় আরও আছে বাবেলের অধিবাসীরা, যাদের কাছ থেকে নাকি এ কথা পাওয়া। আছে গণক আদী হাদরামী। আর আছে তারা, যারা আগে নবুওয়াতের দাবি করেছিল। অভিযোগটা তখন দাঁড়ায়, নবী ﷺ তাদেরই তাঁতে বুনেছেন। কুরতুবী এগুলোর কোনোটির সনদ দেন না, কোনোটিকে বেছেও নেন না।"
          },
          {
            "en": "These answers do not meet. They are reports about what an accusation meant, and none is offered as the place the Qur'an came from. Their disagreement is worth noticing, though the observation is ours and not theirs. The charge says a human being, and those who explain it do not settle on any single name. The same accusation is met at 16:103, where the Qur'an answers from the tongue of the man they pointed to, and at 25:4, where helpers are alleged.",
            "bn": "এই উত্তরগুলো একটার সঙ্গে আরেকটা মেলে না। এগুলো একটা অভিযোগের অর্থ নিয়ে বর্ণনা। কুরআন সত্যিই এখান থেকে এসেছে, এমন কথা কেউ বলছেন না। তবু এই অমিলটা খেয়াল করার মতো, যদিও কথাটা আমাদের, তাঁদের নয়। অভিযোগ বলে একজন মানুষের কথা, অথচ যাঁরা এর ব্যাখ্যা দেন তাঁরা কোনো একটি নামে এসে থামেন না। একই অভিযোগ আছে ১৬:১০৩ আয়াতে, সেখানে কুরআন জবাব দেয় ইশারা করা লোকটির জবান দিয়েই। আছে ২৫:৪ আয়াতেও, সেখানে দাবি ছিল সাহায্যকারীদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Names for a Man",
          "bn": "মানুষটির জন্য চার নাম"
        },
        "p": [
          {
            "en": "Ibn Kathir closes with a report from as-Suddi, introduced with za'ama, he claimed. Quraysh had gathered in Dar an-Nadwa to agree on one thing to say about the Prophet ﷺ before the Arab delegations arrived for the pilgrimage, so as to turn them away from him. Some said a poet, others a sorcerer, others a soothsayer, others a madman. Here 17:48 is cited: see how they strike comparisons for you and have strayed, and cannot find a way. All that while the man was thinking, and then he spoke the two sentences.",
            "bn": "ইবন কাসীর শেষ করেন সুদ্দীর একটি বর্ণনা দিয়ে, যার শুরুতে আছে 'যাআমা', মানে তিনি দাবি করেছেন। হজের জন্য আরবের প্রতিনিধিদলগুলো আসার আগে কুরাইশ জড়ো হয়েছিল দারুন নাদওয়ায়। উদ্দেশ্য ছিল নবী ﷺ সম্পর্কে সবাই মিলে একটা কথা ঠিক করা, যাতে লোকদের তাঁর কাছ থেকে ফেরানো যায়। কেউ বলল কবি, কেউ জাদুকর, কেউ গণক, কেউ পাগল। এখানে ১৭:৪৮ আয়াতটি আনা হয়েছে: দেখুন, তারা আপনার জন্য কেমন সব উপমা দেয়, ফলে পথ হারিয়েছে, আর পথ খুঁজে পায় না। লোকটি পুরো সময় ভাবছিল, তারপর বলল ওই দুটি বাক্য।"
          },
          {
            "en": "Poet, sorcerer, soothsayer and madman have something in common: each describes a man. The verdict in 74:24 and 74:25 says this, and describes the recitation instead, first as magic and then as a human word. That shift is our own observation on the wording, not something as-Suddi says. A meeting of the same kind is reported at 15:91, and the whispered labels have their place at 17:47. None of the commentaries read here attaches a hadith from the collections to this verse, so none is quoted. The reports above are given as the commentators give them, without a grading.",
            "bn": "কবি, জাদুকর, গণক, পাগল: চারটি নামের একটা মিল আছে, প্রতিটিই একজন মানুষের বর্ণনা। কিন্তু ৭৪:২৪ ও ৭৪:২৫ আয়াতের রায় শুরু হয় 'এ' দিয়ে। বর্ণনাটা তখন তিলাওয়াত করা কথার, প্রথমে জাদু, তারপর মানুষের কথা। এই বদলটা আয়াতের শব্দ দেখে আমাদের চোখে পড়া, সুদ্দী এ কথা বলেননি। এমন এক বৈঠকের বর্ণনা আছে ১৫:৯১ আয়াতের আলোচনায়, আর ফিসফিস করে দেওয়া তকমাগুলোর কথা ১৭:৪৭ আয়াতে। এখানে দেখা তাফসীরগুলোর কোনোটি এ আয়াতের সঙ্গে হাদীসগ্রন্থের কোনো হাদীস যুক্ত করেনি, তাই কোনো হাদীস উদ্ধৃত হলো না। উপরের বর্ণনাগুলো তাফসীরকারেরা যেভাবে এনেছেন সেভাবেই রাখা হলো, মান উল্লেখ ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Could Any Mind Picture It?",
          "bn": "মন কি এমন কথা ভাবতে পারে?"
        },
        "p": [
          {
            "en": "As-Sa'di answers the man with a question. How could it pass through any mind, he asks, or be pictured by any human conscience, that the highest and greatest speech, the speech of the Lord, the Magnificent, the Glorious, the Generous, should resemble the speech of created beings who are poor and lacking? He does not argue here from style. He compares the speakers: the Lord, and people, whom he describes by their need and their shortfall.",
            "bn": "সা'দী লোকটির জবাব দেন প্রশ্ন দিয়ে। সবচেয়ে উঁচু, সবচেয়ে মহান কালাম হলো মহান, মহিমান্বিত, দানশীল রবের কালাম। তা কিনা অভাবী আর অপূর্ণ সৃষ্টির কথার মতো হবে, এ চিন্তা কোনো মাথায় আসে কী করে? কোনো মানুষের বিবেক এমন ছবি আঁকেই বা কীভাবে? এখানে তিনি ভাষার সৌন্দর্য দিয়ে যুক্তি দেন না। তিনি তুলনা করেন বক্তাদের। একদিকে রব। অন্যদিকে মানুষ, যাদের পরিচয় তিনি দেন তাদের অভাব আর ঘাটতি দিয়ে।"
          },
          {
            "en": "As-Sa'di makes a fuller argument of the same kind at 17:88, and it is followed there. By one report the man had first said otherwise: Ibn Kathir relays, through al-'Awfi from Ibn 'Abbas and with no grading, that he called the Qur'an neither poetry nor magic nor raving, and said that the Prophet's ﷺ words were from the speech of Allah. The story behind it is told with 74:11 and 74:23.",
            "bn": "সা'দী একই ধরনের যুক্তি আরও বিস্তারে দেন ১৭:৮৮ আয়াতে, সে আলোচনা সেখানেই। একটি বর্ণনায় অবশ্য লোকটি প্রথমে উল্টো কথাই বলেছিল। ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে তা আনেন, মান উল্লেখ না করে। সেখানে সে বলে, এ কবিতা নয়, জাদু নয়, পাগলের প্রলাপও নয়, নবী ﷺ-এর কথা আল্লাহর কালাম থেকেই। এর পেছনের কাহিনি আছে ৭৪:১১ ও ৭৪:২৩ আয়াতের আলোচনায়।"
          },
          {
            "en": "The Qur'an's own replies stand elsewhere. If a human being could produce this, others could produce its like, and 2:23, 2:24 and 17:88 set that challenge and say that it will not be met. A close counterpart in wording, by our own comparison, is 69:41 to 69:43, where the noun qawl, word, comes back inside a denial: not the word of a poet, nor the word of a soothsayer, but a sending down from the Lord of the worlds. The man's sentence names a human source and stops. Those verses name the source he had shut out.",
            "bn": "কুরআনের নিজের জবাবগুলো আছে অন্য জায়গায়। কোনো মানুষ যদি এ কথা বানাতে পারত, তবে অন্যরাও এর মতো কিছু আনতে পারত। ২:২৩, ২:২৪ ও ১৭:৮৮ আয়াত সেই চ্যালেঞ্জ দেয়, আর জানিয়ে দেয় তা কেউ পারবে না। শব্দের দিক থেকে কাছাকাছি একটি জবাব আছে ৬৯:৪১ থেকে ৬৯:৪৩ আয়াতে, মিলটা আমাদের নিজেদের দেখা। 'কাওল' বা কথা শব্দটি সেখানে ফিরে আসে অস্বীকারের ভেতরে: এ কোনো কবির কথা নয়, কোনো গণকের কথাও নয়, এ বিশ্বজগতের রবের কাছ থেকে নাযিল হওয়া। লোকটির বাক্য মানুষের নাম নিয়েই থেমে যায়। যে উৎসকে সে বাদ দিয়েছিল, ওই আয়াতগুলো তাঁর নামই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "His Verdict and No One Else's",
          "bn": "রায়টি তার, আর কারও নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse quotes one man's verdict on the Qur'an, given in the Prophet's ﷺ own time, and 74:26 is Allah's answer to that man. It describes what the text describes, and it licenses nothing against any living person or community. Nobody today who doubts, criticises or studies the Qur'an is he, and no reader may hand them his sentence. Where anyone will end is not ours to name. Sayyar, Yasar and Jabr deserve the same care: in these lines an accuser points at them, and nothing is said against them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর যুগের একজন লোকের রায় শোনায়, আর ৭৪:২৬ সেই লোকটিকেই দেওয়া আল্লাহর জবাব। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আজ যিনি কুরআন নিয়ে সন্দেহ করেন, সমালোচনা করেন বা গবেষণা করেন, তিনি সেই লোক নন। সেই লোকের শাস্তির কথা তাঁর উপর চাপানোর অধিকার কোনো পাঠকের নেই। কার শেষ কোথায়, তা বলা আমাদের কাজ নয়। সাইয়ার, ইয়াসার ও জাবরের বেলাতেও একই সতর্কতা চাই। এসব বর্ণনায় অভিযোগকারী কেবল তাদের দিকে আঙুল তুলেছে, তাদের বিরুদ্ধে কোনো কথা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Heart Is Moved",
          "bn": "মন যখন নড়ে ওঠে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's gloss leaves something for the reader. As we read his words, the charge does not deny that the Qur'an takes hold of hearts. It only gives that hold a low cause. A listener can do a quieter version of the same. A verse moves us, and we put it down to the reciter's voice, the hour, or the mood we were in, and by morning nothing has changed. The feeling has simply been given a smaller explanation. It would be better to ask what the verse was asking for, while the heart is still soft.",
            "bn": "কুরতুবীর ব্যাখ্যায় পাঠকের জন্যও কিছু আছে। তাঁর কথা আমরা যেভাবে পড়ি, তাতে অভিযোগটা এ কথা অস্বীকার করে না যে এই কালাম মন টেনে নেয়। শুধু সেই টানের একটা নিচু কারণ দেখায়। শ্রোতাও নীরবে এমন কাজ করতে পারেন। একটা আয়াত আমাদের নাড়া দেয়। আমরা ভাবি কারির গলা, রাতের সময় বা মনের অবস্থার কথা, আর সকাল হতে হতে কিছুই বদলায় না। অনুভূতিটার ছোট একটা ব্যাখ্যা দাঁড় করিয়েই আমরা থেমে যাই। তার চেয়ে ভালো হয় মন নরম থাকতেই জিজ্ঞেস করা, আয়াতটি আমার কাছে কী চাইছিল।"
          },
          {
            "en": "As-Sa'di's two adjectives can help, turned towards ourselves. He calls created beings poor and lacking to show that their speech cannot be like their Lord's. The listener is one of those beings. So a recited verse does not arrive as talk among equals. It is the speech of the Lord reaching someone who needs it. That can be carried into the next recitation in a simple way: before weighing what the verse says, remember who is speaking, and then let one thing it asks be done the same day.",
            "bn": "সা'দীর দুটি বিশেষণ এখানে কাজে লাগে, যদি তা নিজের দিকে ফেরাই। তিনি সৃষ্টিকে অভাবী ও অপূর্ণ বলেছেন এটা দেখাতে যে, তাদের কথা কখনো রবের কালামের মতো হতে পারে না। শ্রোতাও সেই সৃষ্টিরই একজন। তাই তিলাওয়াত করা আয়াত সমানে সমানে আলাপ হয়ে আসে না। এ রবের কালাম, পৌঁছেছে এমন একজনের কাছে, যার এটা দরকার। পরের তিলাওয়াতে এ কথাটা সহজেই মনে রাখা যায়। আয়াতের কথা মেপে দেখার আগে একবার মনে করুন কে বলছেন। তারপর আয়াতটি যা চায়, তার অন্তত একটা কাজ সেদিনই করে ফেলুন।"
          }
        ]
      }
    ]
  },
  "74:26": {
    "sections": [
      {
        "h": {
          "en": "Two Words After a Verdict",
          "bn": "রায়ের পরে দুটি শব্দ"
        },
        "p": [
          {
            "en": "Sa-uslihi Saqar: I will make him enter Saqar. In Arabic the verse is two words, and it comes straight after a verdict. In 74:24 and 74:25 a man has said of the Qur'an that it is nothing but magic handed down, nothing but the word of a human being. The verse does not argue with either claim. The speaker changes, from the man to Allah, and the grammar changes with him: the verb is in the first person, I, and its object is a single pronoun, him. Who that man was is discussed with 74:11, and this page does not retell it.",
            "bn": "সাউসলীহি সাকার: শীঘ্রই আমি তাকে সাকারে প্রবেশ করাব। আরবিতে আয়াতটি মাত্র দুটি শব্দ, আর এটি আসে একটি রায়ের ঠিক পরে। ৭৪:২৪ ও ৭৪:২৫ আয়াতে এক লোক কুরআন সম্পর্কে বলেছে, এ তো চলে আসা জাদু ছাড়া কিছু নয়, মানুষের কথা ছাড়া কিছু নয়। আয়াতটি এর কোনো দাবির সঙ্গে তর্কে যায় না। বক্তা বদলে যান, লোকটির জায়গায় এবার আল্লাহ। ভাষাও বদলায়। ক্রিয়ার কর্তা এখন বক্তা নিজেই, 'আমি', আর তার কর্ম একটিমাত্র সর্বনাম: 'তাকে'। লোকটি কে ছিল, সে আলোচনা ৭৪:১১ আয়াতের সঙ্গে আছে। এখানে তা আবার বলা হবে না।"
          },
          {
            "en": "As-Sa'di makes the link explicit. Of the man who said this, he writes, fa-ma haqquhu illa al-'adhab ash-shadid wa-n-nakal: his due is nothing but severe punishment and an exemplary penalty. Then, wa-li-hadha qala: and for this reason Allah said, I will make him enter Saqar. On his reading the verse is a consequence, not a new subject. The verdict of 74:24 and 74:25 is the cause, and these two words are what it earns. The connecting words are as-Sa'di's; the verse simply follows the verdict.",
            "bn": "সা'দী সংযোগটা খোলাখুলি বলে দেন। যে লোক এ কথা বলেছে, তার সম্পর্কে তিনি লেখেন: 'ফামা হাক্কুহু ইল্লাল আযাবুশ শাদীদ ওয়ান নাকাল', কঠিন আযাব আর দৃষ্টান্তমূলক শাস্তি ছাড়া তার আর কিছুই প্রাপ্য নয়। তারপর বলেন, 'ওয়া লিহাযা কালা': এ কারণেই আল্লাহ বললেন, শীঘ্রই আমি তাকে সাকারে প্রবেশ করাব। তাঁর পাঠে আয়াতটি নতুন কোনো প্রসঙ্গ নয়, আগের কথার পরিণতি। ৭৪:২৪ ও ৭৪:২৫ আয়াতের রায় হলো কারণ, আর এই দুটি শব্দ তার প্রাপ্য। 'এ কারণেই' কথাটা সা'দীর নিজের। আয়াত শুধু রায়ের পরে এসে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken In, Roasted, Covered",
          "bn": "প্রবেশ, দহন, চারদিক থেকে ঘেরা"
        },
        "p": [
          {
            "en": "The commentators unpack the verb in different ways. Al-Baghawi gives the plainest gloss in one word: sa-udkhiluhu, I will make him enter. At-Tabari has sa-uriduhu, I will bring him to it. Al-Qurtubi and the Muyassar both keep the entering and add a purpose: sa-udkhiluhu ... kay yasla harraha, I will make him enter it so that he roasts in its heat. The Muyassar then adds a second clause of its own, wa-yahtariqa bi-nariha, and burns in its fire. Each gloss goes a little further into the one verb.",
            "bn": "ক্রিয়াটির ভেতরের অর্থ তাফসীরকারেরা খোলেন ভিন্ন ভিন্নভাবে। বাগাভী এক শব্দে সবচেয়ে সাদামাটা ব্যাখ্যা দেন: 'সাউদখিলুহু', আমি তাকে প্রবেশ করাব। তাবারী বলেন 'সাঊরিদুহু', আমি তাকে সেখানে নিয়ে যাব। কুরতুবী আর মুয়াসসার দুজনেই প্রবেশের অর্থ রাখেন, সঙ্গে জুড়ে দেন উদ্দেশ্য: 'কাই ইয়াসলা হাররাহা', যাতে সে তার উত্তাপে দগ্ধ হয়। মুয়াসসার এরপর নিজের আরেকটি বাক্যাংশ যোগ করে: 'ওয়া ইয়াহতারিকা বিনারিহা', আর তার আগুনে পুড়তে থাকে। প্রতিটি ব্যাখ্যা একটিমাত্র ক্রিয়ার আরেকটু গভীরে নিয়ে যায়।"
          },
          {
            "en": "Ibn Kathir's Arabic commentary on the verse is a single line, and it turns the verb another way: sa-aghmuruhu fiha min jami' jihatihi, I will submerge him in it from every side. Where the others describe a going in and a heat that reaches him, Ibn Kathir describes being covered, with no side of him left outside it. The images do not compete. Read together, they set out three parts of one event: being brought to the Fire, exposed to its heat, and surrounded by it.",
            "bn": "এ আয়াতে ইবন কাসীরের আরবি তাফসীর মাত্র এক লাইনের, আর তা ক্রিয়াটিকে আরেক দিকে ঘোরায়: 'সাআগমুরুহু ফীহা মিন জামীয়ি জিহাতিহি', আমি তাকে চারদিক থেকে তাতে ডুবিয়ে দেব। অন্যরা বলেন ভেতরে ঢোকার কথা, তার গায়ে উত্তাপ লাগার কথা। ইবন কাসীর বলেন ঢেকে যাওয়ার কথা, যেখানে তার কোনো দিকই বাইরে থাকে না। এই ছবিগুলো একে অন্যের বিরোধী নয়। একসঙ্গে পড়লে একই ঘটনার তিনটি দিক সামনে আসে: আগুনের কাছে নিয়ে আসা, তার উত্তাপের মুখে ফেলা, আর চারদিক থেকে ঘিরে ফেলা।"
          },
          {
            "en": "The verb also opens with sa-, which points ahead: the verse announces what has not yet happened, in the voice of the One who will bring it about. The same shape, sa- with a first-person verb and the pronoun him, appears earlier in this passage at 74:17, which has its own page. There is no oath, no qualifier and no reason given inside the verse. The reason has already been spoken, by the man himself, in the two verses before it.",
            "bn": "ক্রিয়াটি শুরু হয় 'সা' দিয়ে, যা সামনের দিকে ইঙ্গিত করে। আয়াতটি এমন কিছুর ঘোষণা দেয় যা এখনো ঘটেনি, আর ঘোষণা দেন তিনি নিজেই, যিনি তা ঘটাবেন। একই গড়ন, অর্থাৎ 'সা', তারপর 'আমি'-র ক্রিয়া আর 'তাকে' সর্বনাম, এই অংশে আগেও এসেছে ৭৪:১৭ আয়াতে। সেটির আলোচনা আলাদা পাতায়। আয়াতের ভেতরে কোনো শপথ নেই, কোনো শর্ত নেই, কোনো কারণও বলা হয়নি। কারণটা আগেই বলা হয়ে গেছে, লোকটি নিজেই বলেছে, ঠিক আগের দুই আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Called by Its Own Name",
          "bn": "নিজের নামে ডাকা"
        },
        "p": [
          {
            "en": "Saqar is a proper name, and two of the commentators show it from the way the word ends. At-Tabari notes, wa-lam yujarra Saqar, Saqar does not take the genitive ending, because it is ism min asma' Jahannam, one of the names of Jahannam. Al-Qurtubi gives the rule in its fuller form: la yansarif li-t-ta'rif wa-t-ta'nith, it is not fully declined, because it is definite and feminine. The two do not disagree; al-Qurtubi simply adds femininity to the reason at-Tabari gives.",
            "bn": "সাকার একটি নাম। দুজন তাফসীরকার শব্দটির শেষাংশ দেখিয়েই তা প্রমাণ করেন। তাবারী লেখেন: 'ওয়া লাম ইউজাররা সাকার', সাকারের শেষে যেরের চিহ্ন আসে না, কারণ এটি 'ইসমুন মিন আসমায়ি জাহান্নাম', জাহান্নামের নামগুলোর একটি। কুরতুবী নিয়মটা আরেকটু পূর্ণ করে বলেন: 'লা ইয়ানসারিফু লিত তা'রীফি ওয়াত তা'নীস', শব্দটি পুরো রূপ নেয় না, কারণ এটি নির্দিষ্ট নাম এবং স্ত্রীলিঙ্গ। দুজনের মধ্যে বিরোধ নেই। তাবারী যে কারণ বলেন, কুরতুবী তার সঙ্গে শুধু স্ত্রীলিঙ্গের কথাটি যোগ করেন।"
          },
          {
            "en": "The rule can be seen in the text. Saqar appears four times in the Qur'an: at 54:48, here at 74:26, at 74:27 and at 74:42. In 74:42 it follows the preposition fi, in, and in 54:48 it closes a possessive phrase, places where most nouns would end in -i; both times it ends in -a. It is never Saqarin or Saqari. Being called by a name matters. The Qur'an does not say only that he will be punished, or that he will meet a fire. It names the place, as one names a person, and then, in the next verse, asks what that name means.",
            "bn": "নিয়মটা কুরআনের পাঠেই দেখা যায়। কুরআনে সাকার শব্দটি এসেছে চারটি আয়াতে: ৫৪:৪৮, এখানে ৭৪:২৬, তারপর ৭৪:২৭ ও ৭৪:৪২ আয়াতে। ৭৪:৪২ আয়াতে এটি বসেছে 'ফী' (মধ্যে) অব্যয়ের পরে, আর ৫৪:৪৮ আয়াতে একটি সম্বন্ধসূচক বাক্যাংশের শেষে। এসব জায়গায় সাধারণ বিশেষ্যের শেষে 'ই' আসার কথা, অথচ দুবারই শব্দটি শেষ হয় 'আ' দিয়ে। কখনো 'সাকারিন' বা 'সাকারি' হয় না। নাম ধরে ডাকার একটা ওজন আছে। কুরআন শুধু বলে না যে তার শাস্তি হবে, কিংবা সে আগুনের মুখোমুখি হবে। জায়গাটার নাম বলে দেয়, যেমন মানুষের নাম বলা হয়। তারপর পরের আয়াতেই প্রশ্ন তোলে, এই নামের মানে কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Gate, Layer, or Whole Fire",
          "bn": "দরজা, স্তর, নাকি পুরো আগুন"
        },
        "p": [
          {
            "en": "What exactly the name refers to is read in more than one way. Al-Baghawi says simply, Saqar ism min asma' Jahannam: Saqar is one of the names of Jahannam. The Muyassar renders the verse as sa-udkhiluhu Jahannam, I will make him enter Jahannam, using the general name in place of the particular one. At-Tabari, in one sentence, does two things. He glosses the verse as sa-uriduhu baban min abwab Jahannam ismuhu Saqar, I will bring him to a gate among the gates of Jahannam whose name is Saqar, and then explains the grammar by calling Saqar one of the names of Jahannam.",
            "bn": "নামটি ঠিক কী বোঝায়, তা নিয়ে একাধিক পাঠ আছে। বাগাভী সোজা বলেন: 'সাকার ইসমুন মিন আসমায়ি জাহান্নাম', সাকার জাহান্নামের নামগুলোর একটি। মুয়াসসার আয়াতের অর্থ করে 'সাউদখিলুহু জাহান্নাম', আমি তাকে জাহান্নামে প্রবেশ করাব। বিশেষ নামের জায়গায় সে ব্যবহার করে সাধারণ নামটি। তাবারী এক বাক্যেই দুটি কাজ করেন। আয়াতের ব্যাখ্যায় তিনি বলেন: 'সাঊরিদুহু বাবান মিন আবওয়াবি জাহান্নাম ইসমুহু সাকার', আমি তাকে জাহান্নামের দরজাগুলোর একটিতে নিয়ে যাব, যার নাম সাকার। তারপর ব্যাকরণ বোঝাতে গিয়ে সাকারকে বলেন জাহান্নামের নামগুলোর একটি।"
          },
          {
            "en": "Al-Qurtubi relays a third reading from Ibn 'Abbas: hiya at-tabaq as-sadis min Jahannam, it is the sixth layer of Jahannam. So the sources fetched for this verse give a name for the whole Fire, a gate that bears this name, and a layer, the sixth. They set these side by side without weighing them against each other, and this page leaves them so. What they share is the point the verse carries. Saqar belongs to Jahannam, and whoever is made to enter it has entered the Fire.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ)-এর সূত্রে তৃতীয় একটি পাঠ উদ্ধৃত করেন: 'হিয়াত তাবাকুস সাদিসু মিন জাহান্নাম', এটি জাহান্নামের ষষ্ঠ স্তর। তাহলে এ আয়াতের জন্য খোলা তাফসীরগুলোতে পাওয়া যায় তিনটি কথা: পুরো আগুনের একটি নাম, এই নাম বহনকারী একটি দরজা, আর একটি স্তর, যা ষষ্ঠ। তাঁরা এগুলো পাশাপাশি রাখেন, একটিকে অন্যটির উপর প্রাধান্য দেন না। এ পাতাও সেভাবেই রেখে দিচ্ছে। সবার মধ্যে মিল সেই কথায়, যা আয়াতটি বহন করে। সাকার জাহান্নামেরই অংশ, আর যাকে সেখানে প্রবেশ করানো হয়, সে আগুনেই প্রবেশ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Face Burned by the Sun",
          "bn": "রোদে পোড়া মুখ"
        },
        "p": [
          {
            "en": "Al-Qurtubi also asks where the name comes from. Innama summiyat Saqar min saqarat-hu ash-shams, it is called Saqar from the expression the sun saqarat him, said idha adhabat-hu wa-lawwahat-hu wa-ahraqat jildata wajhihi: when the sun has melted him, changed him, and burned the skin of his face. On this account the name is drawn from ordinary speech: the word for what a fierce sun does to a person, used as the name of a place in the Fire.",
            "bn": "নামটি কোথা থেকে এল, কুরতুবী সে প্রশ্নও তোলেন। তিনি বলেন: 'ইন্নামা সুম্মিয়াত সাকার মিন সাকারাতহুশ শামস', একে সাকার বলা হয় 'সূর্য তাকে সাকার করেছে' কথাটা থেকে। এ কথা বলা হয় তখন, 'ইযা আযাবাতহু ওয়া লাওওয়াহাতহু ওয়া আহরাকাত জিলদাতা ওয়াজহিহি', যখন রোদ কাউকে গলিয়ে দেয়, তার চেহারা বদলে দেয়, আর তার মুখের চামড়া পুড়িয়ে ফেলে। এ ব্যাখ্যায় নামটি এসেছে মানুষের রোজকার কথা থেকে। প্রখর রোদ মানুষের যা করে, সেই শব্দই হয়ে গেছে আগুনের ভেতরের এক জায়গার নাম।"
          },
          {
            "en": "One verb in that definition, lawwahat-hu, it changed him, shares its root with lawwahah in 74:29, where Saqar is described as lawwahatun lil-bashar. Al-Qurtubi, on that verse, glosses lawwahah as mughayyirah, altering, min lahahu idha ghayyarahu: from lahahu, said of something when it has changed him. So the name given here and the description in 74:29 draw on the same picture: a heat that changes what it touches. Al-Qurtubi does not draw this connection; it comes from setting his wording on the two verses side by side.",
            "bn": "এই সংজ্ঞার একটি ক্রিয়া, 'লাওওয়াহাতহু', তাকে বদলে দিয়েছে, এর ধাতু আর ৭৪:২৯ আয়াতের 'লাওওয়াহাহ' শব্দের ধাতু একই। সেখানে সাকারকে বলা হয়েছে 'লাওওয়াহাতুল লিল বাশার'। কুরতুবী ওই আয়াতে লাওওয়াহাহর অর্থ করেন 'মুগাইয়িরাহ', বদলে দেয় এমন, আর বলেন এটি এসেছে 'লাহাহু' থেকে, যা বলা হয় কোনো কিছু কাউকে বদলে দিলে। তাহলে এখানকার নাম আর ৭৪:২৯ আয়াতের বর্ণনা, দুটোই একই ছবি থেকে আঁকা: এমন উত্তাপ, যা ছোঁয়া সবকিছু বদলে দেয়। এই সংযোগ কুরতুবী নিজে টানেননি। দুই আয়াতে তাঁর নিজের শব্দগুলো পাশাপাশি রেখে সংযোগটা এখানে দেখানো হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question That Follows the Name",
          "bn": "নামের পরে আসা প্রশ্ন"
        },
        "p": [
          {
            "en": "The next verse stops on the name: wa-ma adraka ma Saqar, and what will make you know what Saqar is? Al-Qurtubi calls it mubalagha fi wasfiha, an intensifying of its description, and kalimat ta'zim, a phrase that makes it great. Ibn Kathir says tahwil li-amriha wa-tafkhim, it makes the matter dreadful and grave. At-Tabari reads the question as addressed to the Prophet ﷺ, ya Muhammad, and then says that Allah explained what Saqar is: hiya nar, it is a fire. The name is given in 74:26; the Qur'an pauses over it before it describes.",
            "bn": "পরের আয়াত নামটির উপর এসে থামে: 'ওয়ামা আদরাকা মা সাকার', আর তুমি কি জানো সাকার কী? কুরতুবী একে বলেন 'মুবালাগাতুন ফী ওয়াসফিহা', তার বর্ণনায় জোর বাড়ানো, আর 'কালিমাতু তা'যীম', এমন কথা যা বিষয়টিকে বড় করে তোলে। ইবন কাসীর বলেন 'তাহবীলুন লিআমরিহা ওয়া তাফখীম', এতে বিষয়টিকে ভয়ংকর ও গুরুতর করে দেখানো হয়েছে। তাবারীর মতে প্রশ্নটি করা হয়েছে নবী ﷺ-কে, 'ইয়া মুহাম্মাদ'। তারপর তিনি বলেন, আল্লাহ বুঝিয়ে দিলেন সাকার কী: 'হিয়া নার', তা এক আগুন। নামটি আসে ৭৪:২৬ আয়াতে, আর বর্ণনার আগে কুরআন সেই নামের উপর খানিক থেমে থাকে।"
          },
          {
            "en": "The answer in 74:28 is la tubqi wa-la tadhar, it leaves nothing and spares nothing. At-Tabari reads it as leaving no one in it alive and no one dead, burning them each time their creation is renewed, and reports from Mujahid, la tumitu wa-la tuhyi, it neither kills nor gives life. Al-Qurtubi gives no bone, flesh or blood left unburned. As-Sa'di, who comments on 74:26 to 74:28 together, reads it as no degree of severity it fails to reach, and nothing of the person punished that it does not reach.",
            "bn": "৭৪:২৮ আয়াতে উত্তর আসে: 'লা তুবকী ওয়ালা তাযার', কিছুই বাকি রাখে না, কিছুই ছেড়ে দেয় না। তাবারী এর অর্থ করেন, ভেতরে কাউকে জীবিতও রাখে না, মৃত অবস্থায়ও ছাড়ে না। যতবার তাদের নতুন করে সৃষ্টি করা হয়, ততবার পোড়ায়। মুজাহিদ থেকে তিনি বর্ণনা করেন: 'লা তুমীতু ওয়ালা তুহয়ী', মারেও না, বাঁচিয়েও রাখে না। কুরতুবীর ব্যাখ্যায়, হাড়, মাংস বা রক্ত কিছুই না পুড়িয়ে ছাড়ে না। সা'দী ৭৪:২৬ থেকে ৭৪:২৮ আয়াত একসঙ্গে ব্যাখ্যা করেন। তাঁর মতে কঠোরতার এমন কোনো মাত্রা নেই যেখানে তা পৌঁছায় না, আর শাস্তিপ্রাপ্ত মানুষের এমন কিছুই নেই যাতে তা পৌঁছায় না।"
          },
          {
            "en": "Then 74:29, lawwahatun lil-bashar. Most of the readings at-Tabari and Ibn Kathir report make it the skin: Mujahid says lil-bashar means the skin; Abu Razin, that it blasts the skin once and leaves it blacker than the night; Qatada, burning for the skin; Ibn 'Abbas, it burns a person's skin. Al-Qurtubi records others: from Ibn 'Abbas, that it shows itself to people from a distance of five hundred years' travel; from al-Akhfash, that it parches with thirst. These verses have their own place; they appear here only as the answer to the question the name raises.",
            "bn": "তারপর ৭৪:২৯ আয়াত: 'লাওওয়াহাতুল লিল বাশার'। তাবারী আর ইবন কাসীর যেসব বর্ণনা আনেন, তার বেশিরভাগে কথাটা চামড়া নিয়ে। মুজাহিদ বলেন, 'লিল বাশার' মানে চামড়ার জন্য। আবু রাযীন বলেন, এক ঝাপটায় চামড়া পুড়িয়ে রাতের চেয়েও কালো করে দেয়। কাতাদা বলেন, চামড়া জ্বালিয়ে দেয়। ইবন আব্বাস (রাঃ) বলেন, মানুষের চামড়া পুড়িয়ে ফেলে। কুরতুবী আরও কিছু মত লিখে রাখেন। ইবন আব্বাস (রাঃ) থেকে: পাঁচশো বছরের পথের দূরত্ব থেকে তা মানুষের সামনে দৃশ্যমান হয়। আখফাশ থেকে: তা তীব্র তৃষ্ণায় কাতর করে। এই আয়াতগুলোর আলোচনা আলাদা জায়গায়। এখানে এগুলো এসেছে শুধু নামটির তোলা প্রশ্নের উত্তর হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Human Word Comes Back",
          "bn": "ফিরে আসা 'মানুষ' শব্দ"
        },
        "p": [
          {
            "en": "One word ties the verdict to what follows. The man's last claim, in 74:25, is in hadha illa qawl al-bashar: this is nothing but the word of a human being. In 74:29, Saqar is lawwahatun lil-bashar; and the passage closes, at 74:31, on wa-ma hiya illa dhikra lil-bashar, and it is nothing but a reminder for humankind. The same word, bashar, comes back three times in seven verses. This is an observation on the wording, not a reading any fetched commentator makes.",
            "bn": "একটি শব্দ রায়টিকে পরের আয়াতগুলোর সঙ্গে বেঁধে রাখে। ৭৪:২৫ আয়াতে লোকটির শেষ দাবি ছিল: 'ইন হাযা ইল্লা কাওলুল বাশার', এ তো মানুষের কথা ছাড়া কিছু নয়। ৭৪:২৯ আয়াতে সাকারের বর্ণনা: 'লাওওয়াহাতুল লিল বাশার'। আর ৭৪:৩১ আয়াতে পুরো অংশটি শেষ হয় এই কথায়: 'ওয়ামা হিয়া ইল্লা যিকরা লিল বাশার', এ তো মানুষের জন্য উপদেশ মাত্র। সাতটি আয়াতের মধ্যে 'বাশার' শব্দটি ফিরে আসে তিনবার। এটি কেবল পাঠের শব্দ নিয়ে একটি পর্যবেক্ষণ। এ আয়াতের জন্য খোলা কোনো তাফসীরকার এভাবে পড়েননি।"
          },
          {
            "en": "The repetition is plain to see. The man reduced the Qur'an to the speech of a bashar, something any person might have said. The passage then speaks of bashar twice more: on the reading of al-Akhfash and most others in al-Qurtubi, the people whom the Fire alters; and in 74:31, humankind, for whom it is called a reminder. Mujahid and Qatada, as al-Qurtubi records, take the word in 74:29 as skin instead, so the echo there is one reading's, not every reading's.",
            "bn": "পুনরাবৃত্তিটা সহজেই চোখে পড়ে। লোকটি কুরআনকে নামিয়ে এনেছিল এক 'বাশার'-এর কথায়, এমন কথা যা যে কোনো মানুষ বলতে পারে। এরপর অংশটি আরও দুবার 'বাশার'-এর কথা বলে। কুরতুবীর বর্ণনায় আখফাশ ও অধিকাংশের পাঠ অনুযায়ী, ৭৪:২৯ আয়াতে তারা সেই মানুষ, আগুন যাদের বদলে দেয়। আর ৭৪:৩১ আয়াতে তারা গোটা মানবজাতি, যাদের জন্য একে উপদেশ বলা হয়েছে। তবে কুরতুবী এটাও লিখেছেন যে মুজাহিদ ও কাতাদা ৭৪:২৯ আয়াতের শব্দটিকে চামড়া অর্থে নেন। তাই সেখানে প্রতিধ্বনিটা একটি পাঠ অনুযায়ী, সব পাঠে নয়।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it, so none is quoted here. The verse speaks in its own two words, read with the verses around it and the glosses of those who explained it. A promise from Allah in the first person needs no supporting story to be heard; the reader's task is to hear it rightly, as said of one man and as a warning to all who read it.",
            "bn": "এ আয়াতের জন্য খোলা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। আয়াতটি নিজের দুটি শব্দেই কথা বলে, আশপাশের আয়াত আর ব্যাখ্যাকারদের ব্যাখ্যার সঙ্গে মিলিয়ে পড়লে। আল্লাহ যখন নিজে 'আমি' বলে কোনো কথা দেন, তা শোনার জন্য পাশে কোনো কাহিনির দরকার হয় না। পাঠকের কাজ হলো ঠিকভাবে শোনা: কথাটা একজন লোক সম্পর্কে, আর সতর্কবাণী প্রত্যেক পাঠকের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Said of One, Heard by All",
          "bn": "কথা একজনের, শিক্ষা সবার"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse is Allah's announcement about one man, the man of 74:11 to 74:25, after the verdict he gave on the Qur'an. It describes what the text describes. It licenses nothing against any living person or community. No reader is entitled to name anyone alive, Muslim or not, as bound for Saqar, however harsh that person's words about the Qur'an may be. Allah spoke this sentence in His own voice, and no one may borrow that voice to pass it on someone else.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একজন লোক সম্পর্কে আল্লাহর ঘোষণা। সে ৭৪:১১ থেকে ৭৪:২৫ আয়াতের সেই লোক, যে কুরআন নিয়ে নিজের রায় দিয়েছিল। আয়াত শুধু ততটুকুই বলে, যতটুকু পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। জীবিত কাউকে, সে মুসলিম হোক বা না হোক, সাকারের যাত্রী বলে ঘোষণা করার অধিকার কোনো পাঠকের নেই। কুরআন নিয়ে তার কথা যত কঠোরই হোক। এ বাক্য আল্লাহ বলেছেন নিজের কণ্ঠে, আর সেই কণ্ঠ ধার করে অন্য কারও উপর তা চাপিয়ে দেওয়ার অধিকার কারও নেই।"
          },
          {
            "en": "What the reader can carry away is a look inward. The man's verdict was not a single cry. It came after thinking, weighing, frowning and turning away, and it ended in a sentence that set the Qur'an among the words of men. A heart can reach the same place quietly, without ever saying it aloud: by treating a verse as one opinion among others, to admire or put aside as convenient. As-Sa'di called the punishment the man's due. The verse makes the reader ask what is due from him when the Qur'an is recited to him.",
            "bn": "পাঠক এখান থেকে যা নিতে পারেন, তা হলো নিজের ভেতরে তাকানো। লোকটির রায় হঠাৎ এক চিৎকার ছিল না। তা এসেছিল ভাবনা, মাপজোখ, ভ্রুকুটি আর মুখ ফিরিয়ে নেওয়ার পরে। শেষে সে কুরআনকে মানুষের কথার কাতারে দাঁড় করিয়েছিল। একটা অন্তরও নিঃশব্দে সেখানে পৌঁছে যেতে পারে, মুখে কখনো না বলেও। যেমন কোনো আয়াতকে আর দশটা মতের একটি ভেবে নেওয়া, সুবিধামতো প্রশংসা করা বা সরিয়ে রাখা। সা'দী শাস্তিকে বলেছেন লোকটির প্রাপ্য। আয়াতটি পাঠককে প্রশ্ন করায়: কুরআন যখন আমাকে শোনানো হয়, তখন আমার কাছে কী প্রাপ্য?"
          },
          {
            "en": "The verb looks ahead, and so can the reader. Sa-uslihi speaks of what is coming, and 74:31 closes the passage by calling it a reminder for humankind. A warning given before the event is still a door. The way to stay clear of these two words is the reverse of the man's path: to hear the Qur'an as the word of Allah, not of a bashar, to let it change something before the heat of 74:29 ever could, and to leave every verdict on others to Allah, who pronounced this verdict.",
            "bn": "ক্রিয়াটি সামনের দিকে তাকায়, পাঠকও তাকাতে পারেন। 'সাউসলীহি' আসন্ন কিছুর কথা বলে, আর ৭৪:৩১ আয়াত পুরো অংশটি শেষ করে একে মানুষের জন্য উপদেশ বলে। ঘটনার আগে দেওয়া সতর্কবাণী মানে দরজা এখনো খোলা। এই দুটি শব্দের পরিণতি থেকে বাঁচার পথ লোকটির পথের উল্টো। কুরআনকে শুনতে হবে আল্লাহর কালাম হিসেবে, কোনো মানুষের কথা হিসেবে নয়। ৭৪:২৯ আয়াতের উত্তাপ কোনো কিছু বদলে দেওয়ার আগেই কুরআনকে নিজের ভেতরে কিছু বদলাতে দিতে হবে। আর অন্যদের সম্পর্কে সব ফয়সালা ছেড়ে দিতে হবে আল্লাহর হাতে, যিনি এই ফয়সালাটি দিয়েছেন।"
          }
        ]
      }
    ]
  },
  "74:28": {
    "sections": [
      {
        "h": {
          "en": "Four Words Answer the Question",
          "bn": "প্রশ্নের জবাবে চারটি শব্দ"
        },
        "p": [
          {
            "en": "La tubqi wa-la tadhar: it leaves nothing remaining, and it leaves nothing alone. In Arabic the verse is four words, two negated verbs joined by and, and it comes as the first answer to the question in 74:27, what will make you know what Saqar is? That question, and the name itself, are discussed on the page for 74:26. Al-Qurtubi introduces this verse with one clause, thumma fassara halaha fa-qala: then He explained its condition, and said. The description that began with a name now begins to say what the place does.",
            "bn": "লা তুবকী ওয়ালা তাযার: কিছুই সে বাকি রাখে না, কিছুই ছেড়ে দেয় না। আরবিতে আয়াতটি মাত্র চারটি শব্দ। দুটি না-বাচক ক্রিয়া, মাঝখানে 'ওয়া' দিয়ে জোড়া। ৭৪:২৭ আয়াতে প্রশ্ন ছিল, তুমি কি জানো সাকার কী? এ আয়াত সেই প্রশ্নের প্রথম জবাব। প্রশ্নটি আর নামটি নিয়ে আলোচনা আছে ৭৪:২৬ আয়াতের পাতায়। কুরতুবী এ আয়াতের আগে একটি বাক্য বসান: সুম্মা ফাসসারা হালাহা ফাকালা, তারপর তিনি তার অবস্থা খুলে বললেন। যে বর্ণনা শুরু হয়েছিল একটি নাম দিয়ে, এবার তা বলতে শুরু করে জায়গাটি কী করে।"
          },
          {
            "en": "Before any commentary, the shape of the verse itself can be seen clearly. Each verb is negated with la, and neither has an object: the verse does not say what is not left, or whom it does not let be. The commentators supply what is missing, and the readings below differ chiefly in what they supply. The Muyassar, which explains 74:26 to 74:30 as one passage, runs this verse straight into the next two, so that what the Fire leaves unburned, how it alters the skin and who is set over it read as a single description.",
            "bn": "তাফসীরে যাওয়ার আগে আয়াতের গড়নটা খেয়াল করা যায়। দুটি ক্রিয়াই 'লা' দিয়ে না-বাচক, আর কোনোটারই কর্ম নেই। কী বাকি রাখে না, কাকে ছেড়ে দেয় না, আয়াত তা বলে না। ফাঁকটা পূরণ করেন তাফসীরকারেরা, আর নিচের পাঠগুলোর মূল তফাত ঠিক এখানে: কে কী দিয়ে ফাঁকটা পূরণ করেছেন। মুয়াসসার ৭৪:২৬ থেকে ৭৪:৩০ পর্যন্ত এক টানে ব্যাখ্যা করে। তাই সেখানে এ আয়াত মিশে যায় পরের দুটির সঙ্গে। আগুন কী পোড়াতে বাকি রাখে না, চামড়ার কী দশা করে, আর তার উপর কারা নিয়োজিত, সব মিলে একটিই বর্ণনা হয়ে দাঁড়ায়।"
          },
          {
            "en": "The plainest filling of the gap is al-Baghawi's own, before he relays anyone else: la tubqi wa-la tadharu fiha shay'an illa akalathu wa-ahlakathu, it leaves nothing in it and lets nothing be, but it has consumed it and destroyed it. On his gloss the two verbs share one object, shay', anything at all, and the exception closes every way out. The readings that follow are narrower. Each takes that anything and says what it is: a living person, the parts of a body, a creation made again, or the reach of the punishment itself.",
            "bn": "অন্য কারও কথা আনার আগে বাগাভী নিজে ফাঁকটা পূরণ করেন সবচেয়ে সরলভাবে: লা তুবকী ওয়ালা তাযারু ফীহা শাইআন ইল্লা আকালাতহু ওয়া আহলাকাতহু। এর ভেতরে এমন কিছুই সে রাখে না, এমন কিছুই ছাড়ে না, যা সে খেয়ে ফেলেনি, ধ্বংস করেনি। তাঁর ব্যাখ্যায় দুটি ক্রিয়ার কর্ম একটিই: শাইআন, যেকোনো কিছু। আর 'ইল্লা' দিয়ে আসা ব্যতিক্রম বেরোনোর সব পথ বন্ধ করে দেয়। পরের পাঠগুলো এর চেয়ে সরু। প্রতিটি ওই 'যেকোনো কিছু'-কে একটা নাম দেয়: জীবিত মানুষ, দেহের অংশ, নতুন করে সৃষ্টি হওয়া দেহ, কিংবা শাস্তির নাগাল।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Kept Alive Nor Let Die",
          "bn": "জীবিতও রাখে না, মরতেও দেয় না"
        },
        "p": [
          {
            "en": "At-Tabari gives his own reading first. La tubqi man fiha hayyan, wa-la tadharu man fiha mayyitan: it does not keep alive whoever is in it, and it does not leave whoever is in it dead, wa-lakinnaha tahriquhum kullama juddida khalquhum, but it burns them every time their creation is renewed. He adds that the people of interpretation said the like, and names one: Mujahid, through Ibn Abi Najih by two chains, who said la tumitu wa-la tuhyi, it does not cause death and does not give life.",
            "bn": "তাবারী প্রথমে নিজের পাঠ দেন। লা তুবকী মান ফীহা হাইয়ান, ওয়ালা তাযারু মান ফীহা মাইয়িতান: ভেতরে যে আছে, তাকে সে জীবিত রাখে না, আবার মৃত অবস্থায়ও ছেড়ে দেয় না। ওয়ালাকিন্নাহা তাহরিকুহুম কুল্লামা জুদ্দিদা খালকুহুম: বরং যতবার তাদের নতুন করে সৃষ্টি করা হয়, ততবার সে তাদের পোড়ায়। তিনি বলেন, ব্যাখ্যাকারেরাও এ রকমই বলেছেন, আর নাম নেন একজনের। তিনি মুজাহিদ। ইবন আবী নাজীহের সূত্রে, দুটি সনদে, মুজাহিদ বলেছেন: লা তুমীতু ওয়ালা তুহয়ী, সে মৃত্যুও দেয় না, জীবনও দেয় না।"
          },
          {
            "en": "Al-Baghawi reports the same words from Mujahid and explains them in at-Tabari's terms: it leaves no one in it alive and leaves no one in it dead, kullama ihtaraqu juddidu, each time they are burned they are renewed. Al-Qurtubi relays Mujahid in nearly the same form. Ibn Kathir's Arabic commentary reaches the same point after listing what the Fire consumes: wa-hum fi dhalika la yamutuna wa-la yahyawn, and through all that they neither die nor live. He says this was said by Ibn Burayda, Abu Sinan and others.",
            "bn": "বাগাভীও মুজাহিদের একই কথা উদ্ধৃত করেন, আর তা বুঝিয়ে দেন তাবারীর ভাষাতেই। ভেতরের কাউকে সে জীবিত রাখে না, মৃত অবস্থায়ও ছাড়ে না। কুল্লামাহতারাকু জুদ্দিদু: যতবার তারা পুড়ে যায়, ততবার নতুন করা হয়। কুরতুবীও মুজাহিদের কথা প্রায় একই রূপে এনেছেন। ইবন কাসীরের আরবি তাফসীর আগে গুনে দেখায় আগুন কী কী খেয়ে ফেলে, তারপর একই জায়গায় পৌঁছে: ওয়াহুম ফী যালিকা লা ইয়ামূতূনা ওয়ালা ইয়াহইয়াওন, এত কিছুর মধ্যেও তারা মরেও না, বাঁচেও না। তিনি জানান, এ কথা বলেছেন ইবন বুরাইদা, আবু সিনান ও আরও কেউ কেউ।"
          },
          {
            "en": "On this reading the two verbs close off the two outcomes a person in torment might hope for. Tubqi, from the root of remaining, refuses the state of being kept alive in any ordinary sense; tadhar, to leave or let be, refuses the release of being left dead. Neither the continuance of life nor the rest of death is granted. That is the commentators' reading, set out in their words. The verse itself says only la tubqi wa-la tadhar, and other commentators fill the two verbs differently.",
            "bn": "এ পাঠে দুটি ক্রিয়া শাস্তির মধ্যে থাকা মানুষের দুটি সম্ভাব্য আশাই বন্ধ করে দেয়। তুবকী এসেছে বাকি থাকার ধাতু থেকে। এখানে তা অস্বীকার করে স্বাভাবিক অর্থে বেঁচে থাকা। তাযার মানে ছেড়ে দেওয়া, রেহাই দেওয়া। এখানে তা অস্বীকার করে মৃত হয়ে রেহাই পাওয়া। জীবনের ধারাবাহিকতাও নেই, মৃত্যুর বিশ্রামও নেই। এটা তাফসীরকারদের পাঠ, তাঁদের কথাতেই সাজানো। আয়াত নিজে শুধু বলে লা তুবকী ওয়ালা তাযার, আর অন্য তাফসীরকারেরা ক্রিয়া দুটির ফাঁক পূরণ করেছেন অন্যভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Flesh, Bone and Blood",
          "bn": "মাংস, হাড় আর রক্ত"
        },
        "p": [
          {
            "en": "A second reading takes the missing object to be the body. As-Suddi, as both al-Qurtubi and al-Baghawi report him, said la tubqi lahum lahman wa-la tadharu lahum 'azman: it leaves them no flesh and lets them keep no bone. Here each verb receives its own object, the flesh for the first and the bone for the second. The Muyassar gives the same pair with an exception attached: la tubqi lahman wa-la tatruku 'azman illa ahraqat-hu, it leaves no flesh and spares no bone but it burns it.",
            "bn": "দ্বিতীয় পাঠে না-বলা কর্মটি হলো দেহ। কুরতুবী ও বাগাভী দুজনেই সুদ্দীর কথা এনেছেন: লা তুবকী লাহুম লাহমান ওয়ালা তাযারু লাহুম আযমান, তাদের মাংসও সে রাখে না, হাড়ও ছাড়ে না। এখানে প্রতিটি ক্রিয়া পায় নিজের আলাদা কর্ম। প্রথমটির ভাগে মাংস, দ্বিতীয়টির ভাগে হাড়। মুয়াসসার একই জোড়া আনে, সঙ্গে একটি ব্যতিক্রমের শর্ত জুড়ে: লা তুবকী লাহমান ওয়ালা তাতরুকু আযমান ইল্লা আহরাকাতহু। এমন কোনো মাংস সে রাখে না, এমন কোনো হাড় ছাড়ে না, যা সে পুড়িয়ে না দেয়।"
          },
          {
            "en": "Al-Qurtubi's own first gloss widens the list to three: la tatruku lahum 'azman wa-la lahman wa-la daman illa ahraqat-hu, it leaves them no bone, no flesh and no blood but it burns it. Ibn Kathir's single line goes further into the body: ta'kulu luhumahum wa-'uruqahum wa-'asabahum wa-juludahum, it eats their flesh, their veins, their sinews and their skins. These glosses add to one another rather than disagree. Each names more of what a body is made of, and each says that none of it is spared.",
            "bn": "কুরতুবীর নিজের প্রথম ব্যাখ্যায় তালিকাটা তিনটিতে গিয়ে দাঁড়ায়: লা তাতরুকু লাহুম আযমান ওয়ালা লাহমান ওয়ালা দামান ইল্লা আহরাকাতহু। তাদের হাড়, মাংস, রক্ত, কিছুই সে না পুড়িয়ে ছাড়ে না। ইবন কাসীরের এক লাইনের ব্যাখ্যা দেহের আরও ভেতরে যায়: তা'কুলু লুহূমাহুম ওয়া উরূকাহুম ওয়া আসাবাহুম ওয়া জুলূদাহুম। সে খেয়ে ফেলে তাদের মাংস, শিরা, পেশির বাঁধন আর চামড়া। এই ব্যাখ্যাগুলো একটি আরেকটির বিরোধী নয়, বরং একটির সঙ্গে আরেকটি যোগ হয়। প্রতিটিতেই দেহের আরও কিছু অংশের নাম আসে, আর প্রতিটিই বলে, এর কোনোটাই রেহাই পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Consumed, Then Made Again",
          "bn": "গ্রাস, তারপর নতুন সৃষ্টি"
        },
        "p": [
          {
            "en": "A third reading gives the two verbs two moments in time. At-Tabari reports it from Marthad, through Abu Layla: la tubqi minhum shay'an an ta'kulahum, it leaves nothing of them, consuming them; fa-idha khuliqu laha la tadharuhum hatta ta'khudhahum fa-ta'kulahum, then when they are created for it anew, it does not leave them alone until it seizes them and consumes them. The first verb is the consuming. The second is what happens after renewal, when the Fire does not leave them be.",
            "bn": "তৃতীয় পাঠে ক্রিয়া দুটি পায় সময়ের দুটি আলাদা মুহূর্ত। তাবারী এটি এনেছেন আবু লাইলার সূত্রে, মারসাদ থেকে: লা তুবকী মিনহুম শাইআন আন তা'কুলাহুম, তাদের কিছুই সে বাকি রাখে না, খেয়ে ফেলে। ফাইযা খুলিকূ লাহা লা তাযারুহুম হাত্তা তা'খুযাহুম ফাতা'কুলাহুম: তারপর তাদের যখন আবার এর জন্য সৃষ্টি করা হয়, সে তাদের ছাড়ে না, যতক্ষণ না আবার ধরে খেয়ে ফেলে। প্রথম ক্রিয়াটি তাই গ্রাস করা। দ্বিতীয়টি নতুন সৃষ্টির পরের অবস্থা, যখন আগুন তাদের রেহাই দেয় না।"
          },
          {
            "en": "Al-Baghawi reports the same shape from ad-Dahhak: idha akhadhat fihim lam tubqi minhum shay'an, when it takes hold of them it leaves nothing of them, wa-idha u'idu lam tadharhum hatta tufniyahum, and when they are brought back it does not leave them until it consumes them entirely. Al-Qurtubi records the reading without a name, under wa-qila, it has been said: nothing of them is left, then they are returned as a new creation, fa-la tadharu an tu'awida ihraqahum hakadha abadan, and it does not cease burning them again, like this, forever.",
            "bn": "বাগাভী একই ধাঁচের কথা এনেছেন দাহহাক থেকে: ইযা আখাযাত ফীহিম লাম তুবকি মিনহুম শাইআন, যখন সে তাদের ধরে, তাদের কিছুই বাকি রাখে না। ওয়াইযা উঈদূ লাম তাযারহুম হাত্তা তুফনিয়াহুম: আর যখন তাদের ফিরিয়ে আনা হয়, পুরোপুরি শেষ না করা পর্যন্ত ছাড়ে না। কুরতুবী একই পাঠ এনেছেন কারও নাম ছাড়া, 'ওয়া কীলা', অর্থাৎ 'বলা হয়েছে' বলে। তাদের কিছুই বাকি থাকে না, তারপর নতুন সৃষ্টি হয়ে ফিরে আসে। ফালা তাযারু আন তুআবিদা ইহরাকাহুম হাকাযা আবাদান: এভাবে বারবার তাদের পোড়ানো সে কখনো ছাড়ে না, চিরকাল।"
          },
          {
            "en": "Ad-Dahhak adds a sentence that al-Baghawi keeps: wa-li-kulli shay'in malalatun wa-fatratun illa li-Jahannam, everything has its weariness and its slackening, except Jahannam. In this world a fire dies down when its fuel is spent, and whoever punishes grows tired; the sentence denies both of the Fire in this verse. Ibn Kathir's thumma tubaddalu ghayra dhalik, then these are replaced with others, belongs with this reading too: what is consumed is replaced, and the consuming begins again.",
            "bn": "দাহহাকের একটি বাক্য বাগাভী রেখে দিয়েছেন: ওয়া লিকুল্লি শাইয়িন মালালাতুন ওয়া ফাতরাতুন ইল্লা লিজাহান্নাম। সব কিছুরই ক্লান্তি আছে, ঢিল পড়ার সময় আছে, জাহান্নামের নেই। দুনিয়ার আগুন জ্বালানি ফুরালে নিভে আসে, আর শাস্তি যে দেয় সেও একসময় হাঁপিয়ে ওঠে। এ বাক্য এ আয়াতের আগুন থেকে দুটোই নাকচ করে দেয়। ইবন কাসীরের কথাটিও এ পাঠের সঙ্গেই যায়: সুম্মা তুবাদ্দালু গাইরা যালিক, তারপর সেগুলোর জায়গায় অন্যগুলো আসে। যা খেয়ে ফেলা হয় তার বদলি আসে, আর খাওয়া আবার শুরু হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Twice for Stress",
          "bn": "জোর দিতে দুবার বলা"
        },
        "p": [
          {
            "en": "Are the two verbs saying one thing or two? Al-Qurtubi, right after his first gloss, writes wa-kurrira al-lafz ta'kidan: the wording is repeated for emphasis. On that view la tubqi and la tadhar make one statement, said twice so that it lands harder, much as a speaker might say that it spares nothing and leaves nothing. He then gives, under wa-qila, the reading of the consumed and the re-created, in which each verb has its own moment and its own work.",
            "bn": "ক্রিয়া দুটি কি একই কথা বলছে, নাকি দুটি আলাদা কথা? কুরতুবী তাঁর প্রথম ব্যাখ্যার ঠিক পরেই লেখেন: ওয়া কুররিরাল লাফযু তা'কীদান, জোর দেওয়ার জন্য শব্দ দুবার আনা হয়েছে। এ মতে লা তুবকী আর লা তাযার মিলে একটিই কথা। কথাটা যাতে আরও জোরে বাজে, তাই দুবার বলা। যেমন কেউ বলে, কিছুই রাখে না, কিছুই ছাড়ে না। এরপর তিনি 'ওয়া কীলা' বলে আনেন গ্রাস আর নতুন সৃষ্টির পাঠটি। সেখানে প্রতিটি ক্রিয়ার নিজের মুহূর্ত, নিজের কাজ।"
          },
          {
            "en": "The other readings part the verbs as well. Mujahid's, as at-Tabari words it, gives one verb to life and the other to death; as-Suddi's gives one to the flesh and the other to the bone; Marthad's and ad-Dahhak's give one to the first burning and the other to the burnings after renewal. So the sources fetched for this verse hold two kinds of reading: emphasis, in al-Qurtubi's own clause, and a division of senses, in what he and the others relay. Al-Qurtubi sets them side by side, and this page does not choose between them.",
            "bn": "অন্য পাঠগুলোও ক্রিয়া দুটিকে আলাদা করে। তাবারীর ভাষায় মুজাহিদের পাঠে একটি ক্রিয়া জীবনের, অন্যটি মৃত্যুর। সুদ্দীর পাঠে একটি মাংসের, অন্যটি হাড়ের। মারসাদ ও দাহহাকের পাঠে একটি প্রথমবার পোড়ানোর, অন্যটি নতুন সৃষ্টির পরের পোড়ানোর। তাহলে এ আয়াতের জন্য পড়া সূত্রগুলোতে দুই ধরনের পাঠ পাওয়া যায়। একটি জোর দেওয়ার পাঠ, কুরতুবীর নিজের বাক্যে। অন্যটি দুই অর্থে ভাগ করার পাঠ, যা তিনি ও অন্যরা বর্ণনা করেছেন। কুরতুবী দুটিকে পাশাপাশি রেখেছেন, আর এ লেখাও কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Degree of Severity Withheld",
          "bn": "কঠোরতার কোনো মাত্রা বাকি নেই"
        },
        "p": [
          {
            "en": "As-Sa'di supplies an object of a different kind. La tubqi min ash-shiddati, wa-la 'ala al-mu'adhdhabi shay'an illa wa-balaghat-hu: it leaves nothing of severity, and nothing upon the person being punished, that it has not reached. Where the others ask what the Fire does to a body, he asks how far its intensity goes, and his answer is all the way. No degree of severity is held in reserve, and nothing of the person being punished lies beyond its reach.",
            "bn": "সা'দী ফাঁকটা পূরণ করেন অন্য ধরনের কর্ম দিয়ে। লা তুবকী মিনাশ শিদ্দাতি ওয়ালা আলাল মুআযযাবি শাইআন ইল্লা ওয়া বালাগাতহু: কঠোরতার এমন কিছু সে বাকি রাখে না, শাস্তি পাওয়া মানুষের গায়েও এমন কিছু রাখে না, যেখানে সে পৌঁছায়নি। অন্যরা জিজ্ঞেস করেন, আগুন দেহের কী করে। তিনি জিজ্ঞেস করেন, তার তীব্রতা কত দূর যায়। আর তাঁর জবাব, শেষ সীমা পর্যন্ত। কঠোরতার কোনো মাত্রা জমা রাখা হয় না, আর শাস্তি পাওয়া মানুষের কোনো কিছুই তার নাগালের বাইরে থাকে না।"
          },
          {
            "en": "His reading also differs in what it is tied to. As-Sa'di comments on 74:26 to 74:28 together, and opens with the man whose story fills 74:11 to 74:25, the man who heard the Qur'an, turned away and called it the word of a human being. The intensity he describes is the answer to that verdict. His reading and the others can stand together: a Fire that spares no part of a person and keeps nothing of its severity back.",
            "bn": "তাঁর পাঠ যার সঙ্গে বাঁধা, সেখানেও তফাত আছে। সা'দী ৭৪:২৬ থেকে ৭৪:২৮ এক সঙ্গে ব্যাখ্যা করেন। শুরু করেন সেই লোকটিকে দিয়ে, যার কাহিনি ৭৪:১১ থেকে ৭৪:২৫ জুড়ে। সে কুরআন শুনেছিল, মুখ ফিরিয়ে নিয়েছিল, আর বলেছিল এ তো মানুষের কথা। তিনি যে তীব্রতার কথা বলেন, তা ওই রায়েরই জবাব। তাঁর পাঠ আর অন্যদের পাঠ একসঙ্গে থাকতে পারে। এমন আগুন, যা মানুষের কোনো অংশকে রেহাই দেয় না, আর নিজের কঠোরতার কিছুই আটকে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Described, Not Assigned",
          "bn": "বর্ণনা, কারও নামে বরাদ্দ নয়"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so none is quoted here. What they offer are the words of early interpreters, Mujahid, as-Suddi, Marthad, ad-Dahhak, Ibn Burayda and Abu Sinan, as at-Tabari, al-Qurtubi, al-Baghawi and Ibn Kathir report them, together with the glosses of the Muyassar and as-Sa'di. The description continues in the next two verses, 74:29 on what the Fire does to the skin and 74:30 on the nineteen set over it; they are pointed to here, not explained.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। সেগুলোতে আছে প্রথম যুগের ব্যাখ্যাকারদের কথা: মুজাহিদ, সুদ্দী, মারসাদ, দাহহাক, ইবন বুরাইদা ও আবু সিনান। এঁদের কথা এনেছেন তাবারী, কুরতুবী, বাগাভী ও ইবন কাসীর। সঙ্গে আছে মুয়াসসার ও সা'দীর নিজস্ব ব্যাখ্যা। বর্ণনা চলতে থাকে পরের দুই আয়াতে। ৭৪:২৯ বলে চামড়ার কী দশা হয়, আর ৭৪:৩০ বলে তার উপর নিয়োজিত উনিশ জনের কথা। এখানে শুধু সেদিকে ইশারা করা হলো, ব্যাখ্যা নয়।"
          },
          {
            "en": "This needs saying plainly. The verse describes Saqar as the passage presents it: the answer to one man's verdict on the Qur'an, and a warning to whoever reads it. It describes what the text describes. It licenses nothing against any living person or community, and gives no reader the right to say of anyone alive that this Fire awaits them. The commentators who explained it spoke about the Fire, not about their neighbours, and that is the only use of the verse this page makes.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সাকারের বর্ণনা দেয় ঠিক যেভাবে এ অংশ তা সামনে আনে। কুরআন নিয়ে একজন ব্যক্তির রায়ের জবাব হিসেবে, আর যে পড়ে তার জন্য সতর্কবাণী হিসেবে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। জীবিত কারও সম্পর্কে 'এই আগুন তার অপেক্ষায়' বলার অধিকারও কোনো পাঠকের নেই। যাঁরা এর ব্যাখ্যা করেছেন, তাঁরা কথা বলেছেন আগুন নিয়ে, প্রতিবেশীদের নিয়ে নয়। এ লেখাও আয়াতটিকে শুধু সেভাবেই ব্যবহার করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "While It Is Still a Description",
          "bn": "যতক্ষণ এটা শুধু বর্ণনা"
        },
        "p": [
          {
            "en": "The verse leaves the reader with a picture assembled in the commentators' own words: no one kept alive and no one let go to death, no flesh and no bone left unburned, a consuming renewed each time, a severity held back in no degree, and, from ad-Dahhak, a Fire that does not tire. The Qur'an gives this before the Day, in four words, inside a passage that 74:31 calls a reminder for humankind. A description received in advance is one that can still be acted upon.",
            "bn": "তাফসীরকারদের নিজেদের কথায় গড়া একটি ছবি আয়াতটি পাঠকের সামনে রেখে যায়। কাউকে জীবিত রাখা হয় না, মৃত বলে ছাড়াও হয় না। মাংস বা হাড়, কিছুই না পুড়িয়ে ছাড়ে না। প্রতিবার নতুন করে গ্রাস। কঠোরতার কোনো মাত্রা আটকে রাখা হয় না। আর দাহহাকের কথায়, এ আগুন ক্লান্ত হয় না। কুরআন এ কথা জানিয়ে দিচ্ছে সেই দিনের আগেই, চারটি শব্দে, এমন এক অংশের ভেতরে যাকে ৭৪:৩১ বলে মানুষের জন্য উপদেশ। আগে থেকে জানা বর্ণনা নিয়ে এখনো কাজ করা যায়।"
          },
          {
            "en": "What the reader can take from it is not a guess about others but a measure of oneself. The man in this passage heard the Qur'an, weighed it and set it aside as human speech. The reverse path is open to anyone who reads these four words: to take them as Allah's description, said in earnest, and to let them change something now, in prayer, in speech, in how one meets a verse that is hard to hear. The Fire, ad-Dahhak said, has no slackening. The reader's turning back to Allah need not slacken either.",
            "bn": "পাঠক এখান থেকে যা নিতে পারেন, তা অন্যদের নিয়ে অনুমান নয়, নিজেকে মেপে দেখা। এ অংশের লোকটি কুরআন শুনেছিল, মেপে দেখেছিল, তারপর মানুষের কথা বলে সরিয়ে রেখেছিল। এই চারটি শব্দ যে-ই পড়ুন, উল্টো পথটা তাঁর জন্য খোলা। একে আল্লাহর দেওয়া বর্ণনা হিসেবে নিন, পুরো গুরুত্ব দিয়ে বলা কথা হিসেবে। আর আজই এটাকে কিছু একটা বদলাতে দিন: নামাযে, কথায়, কিংবা শুনতে কঠিন কোনো আয়াতের সামনে নিজের আচরণে। দাহহাক বলেছেন, এ আগুনে ঢিল পড়ে না। আল্লাহর দিকে আপনার ফিরে আসাতেও ঢিল না পড়ুক।"
          }
        ]
      }
    ]
  },
  "74:29": {
    "sections": [
      {
        "h": {
          "en": "Two Words, Three Pictures",
          "bn": "দুই শব্দে তিন ছবি"
        },
        "p": [
          {
            "en": "Lawwahatun lil-bashar. The answer to the question of 74:27, what is Saqar, goes on with two Arabic words. The verse before said what the Fire leaves, which is nothing, and the reflection on 74:28 stays with that. Now comes a word that describes the Fire itself. A word search of the Qur'an finds lawwahah only here. The other five words from its root are all nouns for tablets or planks (7:145, 7:150, 7:154, 54:13, 85:22). That count is this article's own, and none of the commentaries read here builds on it.",
            "bn": "লাওওয়াহাতুল লিল বাশার। ৭৪:২৭ আয়াতে প্রশ্ন ছিল, সাকার কী। তার জবাব এগিয়ে চলেছে আরবি দুটি শব্দে। আগের আয়াত জানিয়েছে আগুন কী বাকি রাখে: কিছুই না। সে কথা আছে ৭৪:২৮ আয়াতের আলোচনায়। এবার এল এমন এক শব্দ, যা খোদ আগুনের বর্ণনা দেয়। কুরআনে খুঁজলে লাওওয়াহাহ শব্দটি কেবল এখানেই মেলে। একই ধাতুর বাকি পাঁচটি শব্দের সব কটিই ফলক বা তক্তার নাম (৭:১৪৫, ৭:১৫০, ৭:১৫৪, ৫৪:১৩, ৮৫:২২)। এ গণনা এই প্রবন্ধের নিজের, এখানে পড়া কোনো তাফসীর এর উপর কিছু দাঁড় করায়নি।"
          },
          {
            "en": "The commentators draw three pictures from the word: a Fire that alters the skin, a Fire that comes into view, and a Fire that parches. On the grammar they differ only a little. At-Tabari, al-Qurtubi and al-Baghawi make the word a description of Saqar. At-Tabari even answers a small puzzle: lawwahah is indefinite while Saqar is a definite name, yet the nominative sits well, he says, because of the sense of praise in it. We take him to mean a description that is being stressed. Ibn 'Ashur counts it as the third thing said about Saqar.",
            "bn": "শব্দটি থেকে তাফসীরকারেরা তিনটি ছবি আঁকেন। এক আগুন, যা চামড়া বদলে দেয়। এক আগুন, যা চোখের সামনে ভেসে ওঠে। এক আগুন, যা পিপাসায় কাতর করে। ব্যাকরণে তাঁদের তফাত সামান্য। তাবারী, কুরতুবী ও বাগাভী শব্দটিকে সাকারের বিশেষণ ধরেন। ছোট একটি ধাঁধারও জবাব দেন তাবারী: লাওওয়াহাহ অনির্দিষ্ট শব্দ, আর সাকার নির্দিষ্ট নাম। তবু এখানে পেশ মানানসই, কারণ এতে 'মাদহ' বা প্রশংসার অর্থ আছে। আমরা বুঝি, তিনি বলতে চান, গুণটি এখানে জোর দিয়ে বলা হচ্ছে। ইবন আশূরের হিসাবে সাকার সম্পর্কে এটি তৃতীয় কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "No Insult to Anyone's Colour",
          "bn": "কারও গায়ের রঙের অপমান নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly, before the readings are set out. Some commentators will speak of blackening. They mean what burning does to skin, any skin, in the Fire. They are not speaking of a complexion. Dark skin is no punishment and no sign of one; it is how Allah made many of His servants, among them people He honoured. The Qur'an counts the difference of human colours among His signs (30:22). Anyone who turns this verse into a taunt about colour has left its meaning behind. The reflection on 80:40 says the same of the darkened faces of that Day.",
            "bn": "পাঠগুলো খুলে বলার আগে একটি বিষয় সোজাসুজি বলা দরকার। কোনো কোনো তাফসীরকার সামনে কালো হওয়ার কথা বলবেন। তাতে তাঁরা বোঝান আগুনে পুড়লে চামড়ার যে দশা হয়, তা সে যে রঙের চামড়াই হোক। তাঁরা কারও গায়ের রঙের কথা বলছেন না। কালো চামড়া কোনো শাস্তি নয়, শাস্তির চিহ্নও নয়। আল্লাহ তাঁর বহু বান্দাকে এ রঙেই গড়েছেন, তাঁদের মধ্যে এমন মানুষও আছেন যাঁদের তিনি সম্মানিত করেছেন। মানুষের রঙের ভিন্নতাকে কুরআন আল্লাহর নিদর্শনের মধ্যে গুনেছে (৩০:২২)। যে এ আয়াতকে গায়ের রং নিয়ে খোঁটা দেওয়ার কাজে লাগায়, সে আয়াতের অর্থ থেকে সরে গেছে। সেদিনের মলিন মুখগুলো নিয়ে ৮০:৪০ আয়াতের আলোচনাও একই কথা বলে।"
          },
          {
            "en": "Nor does the verse point at anybody living. It describes the Fire, in a passage that answers one man's verdict on the Qur'an, and it licenses nothing against any living person or community: no contempt, no cruelty, no announcement of where someone will end. That is known to Allah alone. Burning a human being, or mocking someone scarred by fire, illness or hard labour under the sun, finds no support in it. If your own skin carries such marks, nothing here calls them a punishment. A general teaching in Sahih Muslim (2564), quoted in the reflection on 34:37, says that Allah looks at hearts and deeds and not at faces.",
            "bn": "জীবিত কারও দিকে আয়াতটি আঙুলও তোলে না। এটি আগুনের বর্ণনা, এমন এক অংশে, যা কুরআন সম্পর্কে একজন মানুষের রায়ের জবাব। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না: অবজ্ঞার নয়, নিষ্ঠুরতার নয়, কার ঠিকানা কোথায় তা ঘোষণা করারও নয়। সে কথা একমাত্র আল্লাহই জানেন। মানুষকে পোড়ানো, কিংবা আগুন, অসুখ বা রোদে খাটুনির দাগ নিয়ে কাউকে ঠাট্টা করা এ আয়াতে কোনো সমর্থন পায় না। আপনার নিজের চামড়ায় এমন দাগ থাকলে জানবেন, এখানে কোথাও তাকে শাস্তি বলা হয়নি। সহীহ মুসলিমে (২৫৬৪) একটি সাধারণ শিক্ষা আছে, যা ৩৪:৩৭ আয়াতের আলোচনায় উদ্ধৃত: আল্লাহ দেখেন অন্তর ও আমল, চেহারা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Changed by the Noon Heat",
          "bn": "দুপুরের রোদে বদলে যাওয়া"
        },
        "p": [
          {
            "en": "The first picture begins in ordinary speech. Al-Qurtubi glosses lawwahah as mughayyirah, altering, from lahahu, said of something that has changed a person. The Arabs, he adds, say this of cold, heat, sickness and grief. Ibn 'Ashur defines lawh as a change that comes over a thing itself, from pain and the like. Tantawi notes that the form is intensive, and gives the everyday use: the sun lawwahat-hu, it darkened the outside of a man's body and his limbs. On this reading the verse takes what weather and sorrow do slowly and says it of the Fire.",
            "bn": "প্রথম ছবিটির শুরু রোজকার কথাবার্তায়। কুরতুবী লাওওয়াহাহ শব্দের অর্থ করেন মুগায়্যিরাহ, যা বদলে দেয়। এর মূলে আছে 'লাহাহু', কোনো কিছু যখন মানুষকে বদলে দেয় তখন বলা হয়। তিনি জানান, আরবেরা কথাটি বলে শীত, গরম, অসুখ আর দুঃখের বেলায়। ইবন আশূরের সংজ্ঞায় 'লাওহ' মানে ব্যথা বা তেমন কিছুর কারণে কোনো জিনিসের নিজেরই বদলে যাওয়া। তানতাবী বলেন, শব্দের গড়নটি আধিক্য বোঝায়। রোজকার ব্যবহারও দেখান তিনি: সূর্য তাকে 'লাওওয়াহাতহু', অর্থাৎ তার শরীরের বাইরের দিক আর হাত-পা কালচে করে দিয়েছে। এ পাঠে আবহাওয়া আর শোক যা ধীরে ধীরে করে, আয়াত সেই কথাই বলছে আগুন সম্পর্কে।"
          },
          {
            "en": "To show the word at work, al-Qurtubi quotes old poetry. A woman asks: what has changed you, traveller? He answers: cousin, the midday heats have changed me (our translation). Ibn 'Ashur repeats the line and admits that he could not find who composed it. In a second line a woman named Hind is surprised to see the speaker wan, and the hot winds are blamed. The man is wan there, not dark. Of fire, Ibn 'Atiyya notes, the Arabs use the verb for burning and blackening. So, as this article reads it, the verb itself speaks of being worn and changed, and no single colour belongs to it.",
            "bn": "শব্দটির ব্যবহার দেখাতে কুরতুবী পুরোনো কবিতা আনেন। এক নারী জিজ্ঞেস করে: মুসাফির, কিসে তোমাকে এমন বদলে দিল? সে জবাব দেয়: চাচাতো বোন, দুপুরের খরতাপ আমাকে বদলে দিয়েছে (আমাদের অনুবাদ)। ইবন আশূরও পঙ্‌ক্তিটি আনেন, আর স্বীকার করেন, এটি কার রচনা তা তিনি খুঁজে পাননি। আরেক পঙ্‌ক্তিতে হিন্দ নামের এক নারী বক্তাকে ফ্যাকাশে দেখে অবাক হয়, আর দায় পড়ে গরম হাওয়ার উপর। লোকটি সেখানে ফ্যাকাশে, কালো নয়। ইবন আতিয়্যা জানান, আগুনের বেলায় আরবেরা ক্রিয়াটি বলে পোড়ানো ও কালো করার অর্থে। তাই এ প্রবন্ধের পাঠে ক্রিয়াটি নিজে বলে ধকলে বদলে যাওয়ার কথা, কোনো একটি রং তার নিজস্ব নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Early Voices on the Skin",
          "bn": "চামড়া নিয়ে প্রথম যুগের কথা"
        },
        "p": [
          {
            "en": "At-Tabari gives his own gloss first: altering the skin of its people. Then he brings the early voices. Mujahid explains bashar as the skin. Qatada says the Fire burns the skin, and Ibn 'Abbas (RA) and ad-Dahhak say it burns a human being's skin. Ibn Zayd says it changes and burns the skin and alters their colours. Abu Razin is the most vivid: it scorches the skin once and leaves it blacker than the night. Ibn Kathir, whose comment is a few lines long, passes on only reports that at-Tabari also has.",
            "bn": "তাবারী আগে নিজের ব্যাখ্যা দেন: আগুন তার বাসিন্দাদের চামড়া বদলে দেয়। তারপর আনেন প্রথম যুগের কথাগুলো। মুজাহিদ 'বাশার'-এর অর্থ করেন চামড়া। কাতাদা বলেন, আগুন চামড়া পুড়িয়ে দেয়। ইবন আব্বাস (রাঃ) ও দাহহাক বলেন, তা মানুষের চামড়া পোড়ায়। ইবন যায়দ বলেন, চামড়া বদলে দেয়, পুড়িয়ে দেয়, তাদের রং পাল্টে দেয়। সবচেয়ে জীবন্ত বর্ণনা আবু রাযীনের: চামড়াকে একবার ঝলসে দেয়, আর তা রাতের চেয়েও কালো হয়ে যায়। ইবন কাসীরের আলোচনা কয়েক লাইনের। তিনি যেসব বর্ণনা আনেন, তার সবই তাবারীর কাছেও আছে।"
          },
          {
            "en": "Later commentators weigh this picture, and several lean to it. Ibn 'Atiyya calls it the view of the great majority of people. Ash-Shawkani finds it more likely than the reading in which the Fire appears, and says most commentators went that way. Al-Baghawi opens with it, and so does the Muyassar: altering the skin, blackening it, burning it. Small differences remain inside it. Al-Qurtubi has Abu Razin speak of their faces, where at-Tabari's report has the skin.",
            "bn": "পরের তাফসীরকারেরা এ ছবিটি যাচাই করেন, আর কয়েকজন এর দিকে ঝোঁকেন। ইবন আতিয়্যা একে বলেন অধিকাংশ মানুষের মত। যে পাঠে আগুন সামনে ভেসে ওঠে, শাওকানী তার চেয়ে এটিকে জোরালো মনে করেন, আর বলেন, অধিকাংশ তাফসীরকার এ পথেই গেছেন। বাগাভী এটি দিয়েই শুরু করেন। মুয়াসসারেও তা-ই: চামড়া বদলে দেয়, কালো করে, পুড়িয়ে দেয়। ভেতরে ছোটখাটো তফাত থেকে যায়। কুরতুবীর বর্ণনায় আবু রাযীন বলেন তাদের মুখের কথা, তাবারীর বর্ণনায় চামড়ার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Suspected Slip of the Pen",
          "bn": "কলমের ভুলের সন্দেহ"
        },
        "p": [
          {
            "en": "At-Tabari closes with a report that does not fit the rest. Through 'Ali ibn Abi Talha it has Ibn 'Abbas (RA) explain lawwahah with another word, mu'arridah, roughly exposing in our rendering. At-Tabari does not build on it. I fear, he writes, that this report is a mistake, and that mu'arridah stands where mughayyirah, altering, should be, but that someone misread it. On the page, we may add, the two Arabic words begin and end alike. If he is right, this report too belongs with the first picture.",
            "bn": "তাবারী শেষ করেন এমন এক বর্ণনা দিয়ে, যা বাকিগুলোর সঙ্গে মেলে না। আলী ইবন আবী তালহার সূত্রে সেখানে ইবন আব্বাস (রাঃ) লাওওয়াহাহ শব্দের অর্থ করেন অন্য একটি শব্দে: মুআররিদাহ, আমাদের অনুবাদে মোটামুটি 'যা সামনে মেলে ধরে'। তাবারী এর উপর কিছু দাঁড় করান না। তিনি লেখেন, আমার আশঙ্কা, এ বর্ণনাটি ভুল। যেখানে মুগায়্যিরাহ, অর্থাৎ 'যা বদলে দেয়', থাকার কথা, সেখানে মুআররিদাহ বসে গেছে, কেউ শব্দটি ভুল পড়েছে। আমরা যোগ করতে পারি, লেখার পাতায় আরবি শব্দ দুটির শুরু আর শেষ একই রকম। তাঁর ধারণা ঠিক হলে এ বর্ণনাও প্রথম ছবিরই অংশ।"
          },
          {
            "en": "His way of handling it teaches something too, and this is our own remark. He could have left the odd report out, or smoothed it over. Instead he hands it on with its chain, says what troubles him, and keeps to I fear, because he cannot prove it. It is a fair model for anyone who passes on a saying about the religion today.",
            "bn": "তিনি যেভাবে বর্ণনাটি সামলেছেন, তাতেও শেখার কিছু আছে। এ মন্তব্য আমাদের নিজের। বেমানান বর্ণনাটি তিনি বাদ দিতে পারতেন, কিংবা ঘষেমেজে মিলিয়ে দিতে পারতেন। তা না করে সনদসহ তুলে দিলেন, খটকাটা কোথায় তা বললেন, আর থামলেন 'আমার আশঙ্কা' কথাটিতে, কারণ প্রমাণ তাঁর হাতে নেই। আজ যিনি দীনের কোনো কথা অন্যকে পৌঁছে দেন, তাঁর জন্যও এটি ভালো নমুনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen From Very Far Away",
          "bn": "বহু দূর থেকে দেখা"
        },
        "p": [
          {
            "en": "The second picture takes lawwahah from laha in the sense of appearing. Al-Qurtubi and al-Baghawi report it from al-Hasan and Ibn Kaysan: Jahannam shows itself to them until they see it with their own eyes. Both set 26:91 beside it, where the Blaze is brought out into view. Others point to 79:36, whose own reflection follows that seeing. Ar-Razi compares the verb to a flash, as lightning flashes. Al-Mawardi offers a thought of his own: it appears in its terror so that it is harder for those who go on to it and a greater joy for those kept safe.",
            "bn": "দ্বিতীয় ছবিতে লাওওয়াহাহ এসেছে 'লাহা' থেকে, যার অর্থ প্রকাশ পাওয়া। কুরতুবী ও বাগাভী এটি আনেন আল-হাসান ও ইবন কায়সান থেকে: জাহান্নাম তাদের সামনে ভেসে উঠবে, শেষে তারা নিজের চোখে তা দেখবে। দুজনেই পাশে রাখেন ২৬:৯১ আয়াত, যেখানে জাহান্নামকে সামনে আনা হয়। অন্যেরা দেখান ৭৯:৩৬ আয়াত, সেই দেখার কথা আছে ওই আয়াতের আলোচনায়। রাযী ক্রিয়াটির তুলনা দেন ঝলকের সঙ্গে, বিদ্যুৎ যেমন ঝলকায়। মাওয়ার্দী নিজের একটি ভাবনা যোগ করেন: আগুন তার ভয়াবহতা নিয়ে দেখা দেয়, যাতে যারা তাতে যাবে তাদের জন্য তা আরও কঠিন হয়, আর যারা বেঁচে গেছে তাদের আনন্দ আরও বাড়ে।"
          },
          {
            "en": "A distance often travels with this reading: five hundred years' journey. The commentaries do not agree on who said it. Al-Qurtubi gives it to Ibn 'Abbas (RA), Ibn 'Atiyya to al-Hasan and Ibn Kaysan, and ar-Razi to al-Hasan and al-Asamm. None of them shows a chain for it, and none says the Prophet ﷺ said it. So it stays here as a saying with several names attached. The point it serves does not depend on the figure: on this reading, the Fire is seen long before it is reached.",
            "bn": "এ পাঠের সঙ্গে প্রায়ই একটি দূরত্বের কথা আসে: পাঁচশ বছরের পথ। কথাটা কার, তা নিয়ে তাফসীরগুলো একমত নয়। কুরতুবী বলেন ইবন আব্বাস (রাঃ)-এর। ইবন আতিয়্যা বলেন আল-হাসান ও ইবন কায়সানের। রাযী বলেন আল-হাসান ও আসাম্মের। কেউই এর কোনো সনদ দেখান না, কেউ বলেনও না যে এটি নবী ﷺ-এর কথা। তাই এখানে এটি রইল কয়েকটি নাম জুড়ে থাকা একটি উক্তি হিসেবে। যে কথা বোঝাতে এটি আনা, তা সংখ্যার উপর নির্ভর করে না: এ পাঠে আগুনে পৌঁছানোর অনেক আগেই তা দেখা যায়।"
          },
          {
            "en": "The choice reaches the second word as well. Bashar can be human beings, or the plural of basharah, the outer skin. Al-Qurtubi reasons that if the Fire appears, it must appear to people, for skins do not see; if it alters, either sense is possible. He credits the first meaning to al-Akhfash and most, and the second to Mujahid and Qatada. Ash-Shawkani gives most to the skin instead. So even the count of who stood where is disputed. How the word echoes through this passage is followed in the reflection on 74:26.",
            "bn": "কোন পাঠ নেওয়া হচ্ছে, তার প্রভাব পড়ে দ্বিতীয় শব্দটিতেও। 'বাশার' মানে মানুষ হতে পারে, আবার 'বাশারাহ' অর্থাৎ বাইরের চামড়ার বহুবচনও হতে পারে। কুরতুবীর যুক্তি: আগুন যদি দেখা দেয়, তবে মানুষকেই দেখা দেবে, চামড়া তো দেখে না। আর যদি বদলে দেয়, তবে দুই অর্থই চলে। প্রথম অর্থটি তিনি আখফাশ ও অধিকাংশের বলে জানান, দ্বিতীয়টি মুজাহিদ ও কাতাদার। শাওকানী কিন্তু অধিকাংশকে রাখেন চামড়ার দিকে। কে কোন দিকে ছিলেন, সে হিসাবও তাই এক নয়। এ অংশে শব্দটি কীভাবে ফিরে ফিরে আসে, তা আছে ৭৪:২৬ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thirst, a Bone, a Cold",
          "bn": "পিপাসা, হাড় আর শীত"
        },
        "p": [
          {
            "en": "Less common readings stand beside these two. Al-Akhfash, as al-Qurtubi and al-Mawardi report, takes lawh as severe thirst, so that the Fire parches its people, and he brings a line of verse for it. Al-Mawardi adds 'Atiyya, who says it burns the skin until the bone shows, which joins the burning to the appearing. Zayd ibn Aslam, in at-Tabari, uses the verse's own verb of their bodies upon the Fire and says no more, and al-Baghawi counts him with those who say it burns the skin. As-Sa'di widens the picture: the Fire unsettles them with the severity of its heat and of its cold.",
            "bn": "এ দুটির পাশে কম প্রচলিত কয়েকটি পাঠও আছে। কুরতুবী ও মাওয়ার্দীর বর্ণনায় আখফাশ 'লাওহ'-এর অর্থ করেন তীব্র পিপাসা। তাহলে আগুন তার বাসিন্দাদের পিপাসায় কাতর করে। প্রমাণ হিসেবে তিনি একটি পঙ্‌ক্তিও আনেন। মাওয়ার্দী আতিয়্যার কথাও আনেন: চামড়া এমনভাবে পোড়ায় যে হাড় বেরিয়ে পড়ে। এতে পোড়ানো আর প্রকাশ পাওয়া, দুই অর্থই মিলে যায়। তাবারীর বর্ণনায় যায়দ ইবন আসলাম আগুনের উপর তাদের দেহের কথা বলতে গিয়ে আয়াতের ক্রিয়াটিই ব্যবহার করেন, এর বেশি কিছু বলেন না। বাগাভী তাঁকে রাখেন তাঁদের দলে, যাঁরা বলেন আগুন চামড়া পোড়ায়। সা'দী ছবিটি আরও বড় করেন: আগুন তার প্রচণ্ড গরম আর প্রচণ্ড শীত দিয়ে তাদের অস্থির করে তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Can It Darken What It Destroys?",
          "bn": "পুড়িয়ে শেষ করলে কালো কীভাবে?"
        },
        "p": [
          {
            "en": "The two main pictures did not simply sit side by side. Ar-Razi records an objection from those who held that the Fire appears. The verse before says it leaves nothing and spares nothing. How, they asked, could the same Fire then be described as blackening skin? The thought, as we understand it, is that what has been consumed has no skin left to darken. The objection deserves a hearing, because it reads the two verses together and asks that the second make sense after the first.",
            "bn": "প্রধান দুই ছবি কেবল পাশাপাশি বসে থাকেনি। যাঁরা বলতেন আগুন দেখা দেয়, রাযী তাঁদের একটি আপত্তি তুলে ধরেন। আগের আয়াত বলছে, তা কিছুই বাকি রাখে না, কিছুই ছেড়ে দেয় না। তাহলে সেই আগুনকেই আবার চামড়া কালো করে বলে বর্ণনা করা যায় কীভাবে? আমরা বুঝি, কথাটি এই: যা পুড়ে শেষ, তার তো কালো হওয়ার মতো চামড়াই থাকে না। আপত্তিটি শোনার মতো। এটি দুই আয়াতকে একসঙ্গে পড়ে, আর চায় দ্বিতীয়টি যেন প্রথমটির পরেও অর্থপূর্ণ থাকে।"
          },
          {
            "en": "Al-Alusi gathers answers. The Fire may blacken at the first meeting, then burn and destroy. Or 74:28 may describe those inside it, and this verse those who come near. He sees a weakness in such answers, since the milder thing would then be named last, and adds another: the passage lists dreadful qualities without meaning to climb from one to the next. Ibn 'Ashur, explaining 74:28, points to 4:56, where skins are replaced each time they are burned, a verse with its own reflection. He does not use it for this objection, but it seems to us to ease it.",
            "bn": "আলূসী কয়েকটি জবাব একত্র করেন। হতে পারে, আগুন প্রথম ছোঁয়ায় কালো করে, তারপর পুড়িয়ে ধ্বংস করে। কিংবা ৭৪:২৮ বলছে যারা ভেতরে আছে তাদের কথা, আর এ আয়াত যারা কাছে আসে তাদের কথা। এমন জবাবে তিনি একটি দুর্বলতা দেখেন, কারণ তাতে হালকা কথাটি পরে আসে। তাই আরেকটি জবাব যোগ করেন: এখানে ভয়াবহ গুণগুলো একে একে বলা হচ্ছে, ধাপে ধাপে উপরে ওঠা উদ্দেশ্য নয়। ৭৪:২৮ বোঝাতে গিয়ে ইবন আশূর ৪:৫৬ আয়াত দেখান, যেখানে চামড়া যতবার পোড়ে, ততবার বদলে দেওয়া হয়। সে আয়াতের আলাদা আলোচনা আছে। এ আপত্তির জবাবে তিনি তা আনেননি, তবে আমাদের মনে হয়, এতে আপত্তিটি হালকা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Blackened, Then Growing Again",
          "bn": "কালো হওয়ার পর আবার অঙ্কুর"
        },
        "p": [
          {
            "en": "None of the commentaries read here brings a hadith of the Prophet ﷺ to explain this verse. One general narration, which they do not connect to it, also speaks of people blackened in the Fire, and does not end there. A narration close to it is in Sahih Muslim (185), and part of its wording is in the reflection on 20:74. The one given whole below is in Sahih al-Bukhari (22), where Abu Sa'id al-Khudri (RA) relates it from the Prophet ﷺ.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের ব্যাখ্যায় নবী ﷺ-এর কোনো হাদীস আনে না। তবে একটি সাধারণ হাদীস আছে, যা তাঁরা এর সঙ্গে জোড়েননি। সেখানেও কালো হয়ে যাওয়ার কথা আছে, কিন্তু কথা সেখানে শেষ হয় না। এর কাছাকাছি আরেকটি হাদীস আছে সহীহ মুসলিমে (১৮৫), তার কিছু অংশ আছে ২০:৭৪ আয়াতের আলোচনায়। নিচে পুরোটা দেওয়া হলো সহীহ বুখারীর (২২) হাদীসটি, নবী ﷺ থেকে যা বর্ণনা করেন আবু সাঈদ খুদরী (রাঃ)।"
          },
          {
            "en": "He ﷺ said: \"When the people of Paradise will enter Paradise and the people of Hell will go to Hell, Allah will order those who have had faith equal to the weight of a grain of mustard seed to be taken out from Hell. So they will be taken out but (by then) they will be blackened (charred). Then they will be put in the river of Haya' (rain) or Hayat (life) (the Narrator is in doubt as to which is the right term), and they will revive like a grain that grows near the bank of a flood channel. Don't you see that it comes out yellow and twisted\"",
            "bn": "সহীহ বুখারীর (২২) এই হাদীসে নবী ﷺ বলেছেন: \"জান্নাতীরা জান্নাতে প্রবেশ করবে, আর জাহান্নামীরা জাহান্নামে। তারপর আল্লাহ তাআলা বলবেন: যার অন্তরে সরিষার দানা পরিমাণ ঈমান ছিল, তাকে বের করে আনো। তখন তাদের সেখান থেকে বের করা হবে, ততক্ষণে তারা কালো হয়ে গেছে। এরপর তাদের ফেলা হবে 'হায়া' (বৃষ্টি) বা 'হায়াত' (জীবন) নদীতে (কোন শব্দটি, তা নিয়ে বর্ণনাকারী মালিকের সন্দেহ)। তখন তারা বেড়ে উঠবে, যেমন স্রোতের ধারে বীজ গজিয়ে ওঠে। তুমি কি দেখনি, তা হলদে ও পেঁচানো হয়ে বের হয়?\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Here the blackening is real, and it is not the last word. What outlasts it is faith that no eye on earth could have weighed. That is no reason to be careless, for nobody would choose that road to the river. It is a reason not to despair, and not to write anyone off. If this verse frightens you, 39:53 is also for you: do not despair of Allah's mercy. The traveller in the old line was changed by heat he could not avoid. This warning comes early, while a prayer, an apology or a debt repaid can still change us in the other direction.",
            "bn": "কালো হয়ে যাওয়া এখানে সত্যি, কিন্তু সেটাই শেষ কথা নয়। তার পরেও যা টিকে থাকে, তা হলো ঈমান, দুনিয়ার কোনো চোখ যার ওজন নিতে পারত না। এতে গা-ছাড়া হওয়ার কারণ নেই, কারণ ওই নদীতে পৌঁছাতে কেউ সে পথ বেছে নেবে না। কারণ আছে নিরাশ না হওয়ার, আর কাউকে বাতিল না ভাবার। এ আয়াতে ভয় লাগলে ৩৯:৫৩ আয়াতটিও আপনার জন্য: আল্লাহর রহমত থেকে নিরাশ হবেন না। পুরোনো পঙ্‌ক্তির মুসাফির বদলে গিয়েছিল এমন গরমে, যা এড়ানোর উপায় তার ছিল না। এ সতর্কবাণী এসেছে আগেভাগে, যখন একটি নামায, একবার মাফ চাওয়া কিংবা শোধ করা একটি ঋণ আমাদের এখনো অন্য দিকে বদলে দিতে পারে।"
          }
        ]
      }
    ]
  },
  "74:30": {
    "sections": [
      {
        "h": {
          "en": "The Description Stops on a Number",
          "bn": "বর্ণনা থামে এক সংখ্যায়"
        },
        "p": [
          {
            "en": "'Alayha tis'ata 'ashar: over it are nineteen. The verse is three Arabic words, and it closes the answer to the question asked in 74:27, what will make you know what Saqar is? Verse 74:28 said that it leaves nothing and spares nothing, and 74:29 calls it lawwahatun lil-bashar, rendered here as altering the skins. Then the description stops, not on heat or depth, but on a count. The nearest name the pronoun in 'alayha, over it, can reach back to is Saqar, given in 74:26.",
            "bn": "আলাইহা তিস'আতা আশার: তার উপর আছে ঊনিশ। আয়াতটি আরবি তিনটি শব্দ। ৭৪:২৭ আয়াতে প্রশ্ন ছিল, সাকার কী, তা তোমাকে কিসে জানাবে? এ আয়াত সেই প্রশ্নের জবাবের শেষ কথা। ৭৪:২৮ বলেছে, তা কিছুই বাকি রাখে না, কিছুই রেহাই দেয় না। ৭৪:২৯ তাকে বলে লাওয়াহাতুল লিলবাশার, এখানে যার অনুবাদ চামড়া ঝলসে দেয়। তারপর বর্ণনা থেমে যায়, তাপে বা গভীরতায় নয়, একটি গণনায়। আলাইহা শব্দের সর্বনাম, অর্থাৎ 'তার উপর', সবচেয়ে কাছের যে নামের দিকে ফিরতে পারে, তা সাকার, যার উল্লেখ ৭৪:২৬ আয়াতে।"
          },
          {
            "en": "Two things are missing from the verse. It does not say nineteen of what: the number stands without the noun it counts, and the reader has to be told. Nor does it say what the nineteen do. The commentators supply both, and not in the same words. The next verse, 74:31, names them angels and calls their number a trial; it has its own article, together with the reaction the number drew in Makkah. The question here is narrower: what did the commentators read into these three words?",
            "bn": "আয়াতে দুটি জিনিস অনুপস্থিত। ঊনিশ কী, তা বলা হয়নি: সংখ্যাটি দাঁড়িয়ে আছে যে বস্তু গোনা হচ্ছে তার নাম ছাড়াই, পাঠককে তা জেনে নিতে হয়। ঊনিশজন কী করে, তাও বলা হয়নি। তাফসীরকারেরা দুটোই পূরণ করেন, তবে একই ভাষায় নয়। পরের আয়াত ৭৪:৩১ তাদের ফেরেশতা বলে নাম দেয় আর তাদের সংখ্যাকে বলে পরীক্ষা। সে আয়াতের আলাদা প্রবন্ধ আছে, মক্কায় সংখ্যাটি শুনে লোকেরা কী প্রতিক্রিয়া দেখিয়েছিল তাও সেখানে। এখানে প্রশ্নটা আরও সরু: এই তিনটি শব্দ থেকে তাফসীরকারেরা কী বুঝেছেন?"
          }
        ]
      },
      {
        "h": {
          "en": "Keepers, Zabaniya, Angels",
          "bn": "প্রহরী, যাবানিয়া, ফেরেশতা"
        },
        "p": [
          {
            "en": "At-Tabari supplies the missing noun plainly: 'ala Saqar tis'ata 'ashar min al-khazana, over Saqar are nineteen of the keepers. He then relays Ibn Zayd saying the same in fewer words, khazanatuha tis'ata 'ashar, its keepers are nineteen. Al-Qurtubi's first gloss supplies angels instead and gives them a task: tis'ata 'ashar min al-mala'ika yulquna fiha ahlaha, nineteen of the angels who cast its people into it. So the earliest layer of explanation fills the gap with an office, keeping, and with a kind of being, angels.",
            "bn": "তাবারী অনুপস্থিত শব্দটি সরাসরি পূরণ করেন: আলা সাকারা তিস'আতা আশারা মিনাল খাযানা, সাকারের উপর আছে ঊনিশজন প্রহরী। এরপর তিনি ইবন যায়দের কথা আনেন, যিনি আরও কম কথায় একই কথা বলেন: খাযানাতুহা তিস'আতা আশার, তার প্রহরী ঊনিশজন। কুরতুবীর প্রথম ব্যাখ্যা এখানে ফেরেশতার কথা বলে, সঙ্গে একটি কাজও জুড়ে দেয়: ঊনিশজন ফেরেশতা, যারা তার বাসিন্দাদের তাতে নিক্ষেপ করে। তাহলে ব্যাখ্যার প্রথম স্তরে শূন্যস্থানটা পূরণ হয় একটি দায়িত্ব দিয়ে, অর্থাৎ পাহারা, আর একটি সৃষ্টির পরিচয় দিয়ে, অর্থাৎ ফেরেশতা।"
          },
          {
            "en": "As-Sa'di adds character to the office. Min al-mala'ika, khazanatun laha, ghilazun shidad: of the angels, keepers of it, harsh and severe, who do not disobey Allah in what He commands them and who do what they are commanded. The last clause carries the wording of 66:6. In his reading the nineteen are defined less by their size or number than by their obedience: whatever they are told to do, they do, and nothing in them bends away from the command.",
            "bn": "সা'দী দায়িত্বের সঙ্গে চরিত্রও যোগ করেন। মিনাল মালাইকা, খাযানাতুন লাহা, গিলাযুন শিদাদ: ফেরেশতাদের মধ্য থেকে, তার প্রহরী, রূঢ় ও কঠোর, আল্লাহ তাদের যা আদেশ করেন তাতে তারা অবাধ্য হয় না, আর তাদের যা আদেশ করা হয় তা-ই করে। শেষ অংশটি ৬৬:৬ আয়াতের ভাষা বহন করে। তাঁর পাঠে ঊনিশজনের পরিচয় তাদের আকার বা সংখ্যায় যতটা, তার চেয়ে বেশি তাদের আনুগত্যে। যা করতে বলা হয়, তারা তা-ই করে, আদেশ থেকে তাদের ভেতরের কিছুই সরে যায় না।"
          },
          {
            "en": "The Muyassar and Ibn Kathir both reach for the word zabaniya. The Muyassar: yali amraha wa yatasallatu 'ala ahliha bil-'adhab tis'ata 'ashara malakan min az-zabaniyat al-ashidda', nineteen angels of the stern zabaniya take charge of it and hold power over its people with punishment. Ibn Kathir: min muqaddami az-zabaniya, of the foremost of the zabaniya, huge and harsh in their make. His word muqaddam, foremost, already hints at more behind them, a point al-Qurtubi will make outright.",
            "bn": "মুয়াসসার ও ইবন কাসীর দুজনই যাবানিয়া শব্দটি ব্যবহার করেন। মুয়াসসার বলে: কঠোর যাবানিয়াদের মধ্য থেকে ঊনিশজন ফেরেশতা তার দায়িত্ব নেয় আর শাস্তি দিয়ে তার বাসিন্দাদের উপর কর্তৃত্ব চালায়। ইবন কাসীর বলেন: মিন মুকাদ্দামিয যাবানিয়া, যাবানিয়াদের অগ্রভাগের মধ্য থেকে, গঠনে বিশাল ও রূঢ়। তাঁর মুকাদ্দাম শব্দটি, অর্থাৎ অগ্রভাগ, আগেই ইঙ্গিত দেয় যে তাদের পেছনে আরও আছে। কুরতুবী এ কথাটা পরে খোলাখুলি বলবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Saqar Alone, or the Whole Fire",
          "bn": "শুধু সাকার, নাকি গোটা আগুন"
        },
        "p": [
          {
            "en": "At-Tabari and al-Qurtubi's first line tie the nineteen to Saqar: 'ala Saqar. Al-Qurtubi then reports a wider view, introduced with qila, it has been said: 'ala jumlat an-nar tis'ata 'ashar min al-mala'ika hum khazanatuha, Malik wa-thamaniyata 'ashar malakan, over the Fire as a whole are nineteen angels, its keepers, Malik and eighteen angels. Al-Baghawi does not report this as a view; he gives it as his own reading: over the Fire, nineteen of the angels, and they are its keepers, Malik and with him eighteen.",
            "bn": "তাবারী এবং কুরতুবীর প্রথম কথা ঊনিশজনকে সাকারের সঙ্গে যুক্ত করে: আলা সাকার, সাকারের উপর। এরপর কুরতুবী 'কীলা', অর্থাৎ 'বলা হয়েছে', বলে একটি বিস্তৃত মত আনেন: গোটা আগুনের উপর ঊনিশজন ফেরেশতা, তারাই তার প্রহরী, মালিক ও আরও আঠারোজন ফেরেশতা। বাগাভী এটাকে কারও মত হিসেবে উদ্ধৃত করেন না, নিজের ব্যাখ্যা হিসেবেই দেন: আগুনের উপর ফেরেশতাদের মধ্য থেকে ঊনিশজন, তারাই তার প্রহরী, মালিক আর তাঁর সঙ্গে আঠারোজন।"
          },
          {
            "en": "The difference is real but narrow. If the pronoun points to Saqar, the nineteen are set over what this passage has been describing; if to the Fire as a whole, they are its keepers entire, with Malik named at their head. The Muyassar does not separate the two, since it glosses Saqar as Jahannam from its first line. Whether Saqar is a gate, a layer or the whole Fire is weighed in the article on 74:26. The sources leave this open, and so does this article.",
            "bn": "পার্থক্যটা বাস্তব, তবে সরু। সর্বনাম যদি সাকারকে বোঝায়, তাহলে ঊনিশজন নিযুক্ত সেই জিনিসের উপর, যার বর্ণনা এই অংশে চলছে। যদি গোটা আগুনকে বোঝায়, তাহলে তারাই তার সব প্রহরী, যাদের প্রধান হিসেবে মালিকের নাম আসে। মুয়াসসার এই দুটি মতকে আলাদা করে না, কারণ প্রথম বাক্যেই সে সাকারের ব্যাখ্যা দেয় জাহান্নাম বলে। সাকার জাহান্নামের একটি দরজা, একটি স্তর, নাকি গোটা আগুন, সে আলোচনা ৭৪:২৬ আয়াতের প্রবন্ধে। সূত্রগুলো প্রশ্নটা খোলা রাখে, এই প্রবন্ধও খোলা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Chiefs, or Nineteen in Person",
          "bn": "নেতা, নাকি স্বয়ং ঊনিশজন"
        },
        "p": [
          {
            "en": "Al-Qurtubi then sets out a second pair of readings. Yuhtamal an takuna at-tis'ata 'ashar naqiban: it may be that the nineteen are chiefs, naqib, each a head over others. Wa yuhtamal an yakuna tis'ata 'ashara malakan bi-a'yanihim: or it may be that they are nineteen angels in person, and no more. Of the second he says, wa 'ala hadha akthar al-mufassirin, and this is the view of most of the commentators. The first reading makes nineteen a count of offices, the second a count of beings.",
            "bn": "এরপর কুরতুবী আরেক জোড়া ব্যাখ্যা সাজান। হতে পারে ঊনিশজন নকীব, অর্থাৎ নেতা, প্রত্যেকে অন্যদের প্রধান। আবার হতে পারে তারা স্বয়ং ঊনিশজন ফেরেশতা, এর বেশি নয়। দ্বিতীয়টি সম্পর্কে তিনি বলেন, ওয়া আলা হাযা আকসারুল মুফাসসিরীন, অধিকাংশ তাফসীরকারের মত এটাই। প্রথম ব্যাখ্যায় ঊনিশ হলো পদের সংখ্যা, দ্বিতীয় ব্যাখ্যায় সত্তার সংখ্যা।"
          },
          {
            "en": "Ath-Tha'labi, as al-Qurtubi quotes him, defends the majority reading against the obvious objection that nineteen is too few. La yunkar hadha, this is not to be denied: if a single angel takes the souls of all creatures, it is all the more fitting that nineteen should be over the punishment of some of them. His argument does not shrink the task to fit the number; it compares the number with another task that Allah has given to fewer still.",
            "bn": "কুরতুবীর উদ্ধৃতিতে সা'লাবী অধিকাংশের মতের পক্ষে দাঁড়ান, স্পষ্ট আপত্তিটার বিরুদ্ধে যে ঊনিশ খুবই কম। তিনি বলেন, এটা অস্বীকার করার মতো নয়: একজন ফেরেশতা যদি সমস্ত সৃষ্টির প্রাণ কবজ করেন, তাহলে কিছু সৃষ্টির শাস্তির উপর ঊনিশজন থাকা তো আরও বেশি মানানসই। তাঁর যুক্তি কাজটাকে সংখ্যার মাপে ছোট করে না। বরং সংখ্যাটাকে তুলনা করে এমন আরেক কাজের সঙ্গে, যা আল্লাহ আরও কমজনকে দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi's own preference goes the other way. Qultu: wal-sahih in sha' Allah anna ha'ula'i at-tis'ata 'ashar hum ar-ru'asa' wan-nuqaba', wa amma jumlatuhum fal-'ibaratu ta'jizu 'anha: I say, and what is correct, if Allah wills, is that these nineteen are the heads and chiefs; as for their whole number, words fall short of it. He cites 74:31, and none knows the hosts of your Lord but Him. So the two positions stand with their names: most commentators and ath-Tha'labi hold nineteen in person, al-Qurtubi nineteen heads over a number past telling.",
            "bn": "কুরতুবীর নিজের পছন্দ উল্টো দিকে। তিনি বলেন: আমার মতে সঠিক কথা, ইনশাআল্লাহ, এই ঊনিশজন হলেন প্রধান ও নেতা। আর তাদের মোট সংখ্যা, তা বর্ণনা করতে ভাষা অক্ষম। তিনি প্রমাণ আনেন ৭৪:৩১ আয়াত থেকে, তোমার রবের বাহিনী তিনি ছাড়া আর কেউ জানে না। তাহলে দুটি মত দাঁড়িয়ে থাকে, নিজ নিজ নামে: অধিকাংশ তাফসীরকার ও সা'লাবীর মতে তারা স্বয়ং ঊনিশজন, আর কুরতুবীর মতে ঊনিশজন প্রধান, যাদের অধীনে অগণিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Seventy Thousand to Each Rein",
          "bn": "প্রতি লাগামে সত্তর হাজার"
        },
        "p": [
          {
            "en": "To support his preference al-Qurtubi brings a hadith from 'Abdullah ibn Mas'ud that he says is established in the Sahih. Muslim records it in his Sahih (2842): \"Abdullah b. Mas`ud reported Allah's Messenger (ﷺ) as saying: Hell would be brought on that day (the Day of Judgment) with seventy thousand bridles, and seventy thousand angels dragging each bridle.\" The hadith does not mention this verse or the nineteen. It describes Hell being brought on the Day, and it is attached here by al-Qurtubi's argument, not by its own wording.",
            "bn": "নিজের মতের সমর্থনে কুরতুবী আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে একটি হাদীস আনেন, যা তাঁর ভাষায় সহীহতে প্রমাণিত। ইমাম মুসলিম তাঁর সহীহতে (২৮৪২) এটি বর্ণনা করেছেন: \"সেদিন জাহান্নামকে আনা হবে, তার থাকবে সত্তর হাজার লাগাম, প্রতিটি লাগামের সঙ্গে থাকবে সত্তর হাজার ফেরেশতা, যারা তাকে টেনে আনবে।\" (আমাদের অনুবাদ) হাদীসটিতে এই আয়াত বা ঊনিশজনের উল্লেখ নেই। এটি কিয়ামতের দিন জাহান্নামকে আনার বর্ণনা দেয়। এখানে একে যুক্ত করেছে কুরতুবীর যুক্তি, হাদীসের নিজের শব্দ নয়।"
          },
          {
            "en": "Al-Qurtubi also relays, through Ibn al-Mubarak, an exchange that argues the opposite way. A man of Banu Tamim was with Abu al-'Awwam when he recited this passage and asked: nineteen thousand angels, or nineteen? The man said nineteen, and when asked how he knew, cited 74:31: and We have made their number only a trial for those who disbelieve. Abu al-'Awwam told him he was right. The argument is from the text itself: a number that was made a trial must be the number that was heard.",
            "bn": "কুরতুবী ইবনুল মুবারকের সূত্রে একটি কথোপকথনও আনেন, যার যুক্তি উল্টো দিকে যায়। বনু তামীমের এক ব্যক্তি আবুল আওয়ামের কাছে ছিলেন। আবুল আওয়াম এই অংশটি পড়ে জিজ্ঞেস করলেন: ঊনিশ হাজার ফেরেশতা, নাকি ঊনিশজন? লোকটি বললেন, ঊনিশজন। কীভাবে জানলেন, জিজ্ঞেস করা হলে তিনি ৭৪:৩১ আয়াত পড়লেন: আর তাদের সংখ্যাকে আমি কাফিরদের জন্য শুধু পরীক্ষাই বানিয়েছি। আবুল আওয়াম বললেন, তুমি ঠিক বলেছ। যুক্তিটা পাঠ থেকেই নেওয়া: যে সংখ্যাকে পরীক্ষা বানানো হয়েছে, তা অবশ্যই সেই সংখ্যা, যা শোনা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Mentioned and Set Aside",
          "bn": "যা শুধু উল্লেখ করে রাখা হলো"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Qurtubi both bring a narration from Jabir ibn 'Abdullah that at-Tirmidhi records at this verse (Jami' at-Tirmidhi 3327). Its topic is a question some Jews put to the Companions about the number of Hell's keepers, together with a question about the soil of Paradise. At-Tirmidhi himself says of it, hadha hadithun gharib, and that he knows it only through Mujalid; Ibn Kathir reports al-Bazzar saying the same. Ibn Kathir also gives a version that Ibn Abi Hatim relays from al-Bara'. Its content is not retold here, and nothing is built on it.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনই জাবির ইবন আবদুল্লাহ (রাঃ) থেকে একটি বর্ণনা আনেন, যা ইমাম তিরমিযী এই আয়াতের অধীনে সংকলন করেছেন (জামি' তিরমিযী ৩৩২৭)। এর বিষয়: কিছু ইহুদি সাহাবীদের কাছে জাহান্নামের প্রহরীদের সংখ্যা জানতে চেয়েছিল, সঙ্গে জান্নাতের মাটি নিয়েও প্রশ্ন ছিল। তিরমিযী নিজেই একে বলেছেন হাযা হাদীসুন গরীব, আর তিনি এটি শুধু মুজালিদের সূত্রেই জানেন। ইবন কাসীর জানান, বাযযারও একই কথা বলেছেন। ইবন কাসীর এর আরেকটি রূপও আনেন, যা ইবন আবী হাতিম বারা (রাঃ) থেকে বর্ণনা করেছেন। এর বিষয়বস্তু এখানে পুনরায় বলা হলো না, এর উপর কিছু দাঁড় করানোও হলো না।"
          },
          {
            "en": "The commentaries also carry descriptions of the keepers' size and strength. Al-Qurtubi relays one from Ibn Jurayj, raised to the Prophet ﷺ with no chain shown, and one through Ibn Wahb from 'Abd ar-Rahman ibn Zayd, raised to the Prophet ﷺ with no Companion named. He gives sayings of Ibn 'Abbas and of 'Amr ibn Dinar on what a single keeper can do, and al-Baghawi gives 'Amr's as well, with an athar he introduces only as something that has come down. None is graded in the sources fetched, so each is named and left there.",
            "bn": "তাফসীরগুলোতে প্রহরীদের আকার ও শক্তির কিছু বর্ণনাও আছে। কুরতুবী একটি আনেন ইবন জুরাইজ থেকে, যা নবী ﷺ-এর দিকে সম্পৃক্ত করা হয়েছে, কিন্তু কোনো সনদ দেখানো হয়নি। আরেকটি আনেন ইবন ওয়াহবের সূত্রে আবদুর রহমান ইবন যায়দ থেকে, তাও নবী ﷺ-এর দিকে সম্পৃক্ত, কিন্তু কোনো সাহাবীর নাম নেই। একজন প্রহরী কী করতে পারে, সে বিষয়ে তিনি ইবন আব্বাস (রাঃ) ও আমর ইবন দীনারের কথা আনেন। বাগাভীও আমরের কথা আনেন, সঙ্গে একটি আসার, যার পরিচয় তিনি দেন শুধু 'বর্ণিত আছে' বলে। যে সূত্রগুলো দেখা হয়েছে তার কোনোটিতে এগুলোর মান নির্ণয় নেই, তাই প্রতিটির শুধু নাম নেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Ways to Say Nineteen",
          "bn": "ঊনিশ পড়ার সাত রূপ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records seven readings of tis'ata 'ashar. The common reading is that of the mushaf. Abu Ja'far ibn al-Qa'qa' and Talha ibn Sulayman read the 'ayn of 'ashar without a vowel, which al-Mahdawi explains by the run of successive vowels; Ibn 'Abbas is reported with a damma on the ta' marbuta. Anas is reported with forms that join the two parts of the number with wa, which al-Mahdawi explains as the number before its two parts were fused, and with tis'atu a'shur, which Abu Hatim rejected and al-Mahdawi calls unknown.",
            "bn": "কুরতুবী তিস'আতা আশার শব্দের সাতটি কিরাআত উল্লেখ করেন। প্রচলিত কিরাআত মুসহাফে যা আছে, সেটাই। আবু জা'ফর ইবনুল কা'কা' ও তালহা ইবন সুলাইমান আশার শব্দের আইনকে সাকিন পড়েছেন। মাহদাবী এর কারণ বলেন, পরপর কয়েকটি হরকত চলে আসা। ইবন আব্বাস (রাঃ) থেকে তা মারবূতায় পেশসহ পড়ার বর্ণনা আছে। আনাস (রাঃ) থেকে এমন রূপ বর্ণিত, যেখানে সংখ্যার দুই অংশকে ওয়া দিয়ে জোড়া হয়েছে। মাহদাবীর ব্যাখ্যায় এটি দুই অংশ মিলে এক হওয়ার আগের রূপ। আনাস থেকে তিস'আতু আ'শুর রূপও বর্ণিত, যা আবু হাতিম প্রত্যাখ্যান করেছেন, আর মাহদাবী বলেন এটি অপরিচিত।"
          },
          {
            "en": "These are matters of pronunciation and grammar, and al-Qurtubi treats them as such. None of the commentators fetched for this verse builds anything on the arithmetic of nineteen, and Ibn Kathir's rebuke of those who fitted it to a philosophers' scheme is quoted in the article on 74:31 and 74:32. The verse gives a count. The verse after it says what the count was for: a trial for those who disbelieve, certainty for those given the Scripture, and more faith for those who believe. The number's work is done in hearts, not in sums.",
            "bn": "এগুলো উচ্চারণ ও ব্যাকরণের বিষয়, আর কুরতুবীও এগুলোকে সেভাবেই দেখেন। এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ঊনিশ সংখ্যার অঙ্কের উপর কিছু দাঁড় করায় না। যারা সংখ্যাটাকে দার্শনিকদের এক ছকে বসাতে চেয়েছিল, তাদের প্রতি ইবন কাসীরের তিরস্কার উদ্ধৃত হয়েছে ৭৪:৩১ ও ৭৪:৩২ আয়াতের প্রবন্ধে। এ আয়াত একটি গণনা দেয়। পরের আয়াত বলে, গণনাটা কিসের জন্য: কাফিরদের জন্য পরীক্ষা, কিতাবপ্রাপ্তদের জন্য দৃঢ় বিশ্বাস, আর মুমিনদের জন্য ঈমানের বৃদ্ধি। সংখ্যাটির কাজ হয় অন্তরে, হিসাবের খাতায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Told Plainly, the Rest Withheld",
          "bn": "স্পষ্ট জানানো, বাকিটা গোপন"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: angels set over the Fire, nineteen in number. It names no one who will be in it. It licenses nothing against any living person or community, and it gives no reader leave to place anyone else under those keepers. The passage it ends began with one man's verdict on the Qur'an, but the warning is worded for every reader, and every reader stands on the same side of it.",
            "bn": "কথাটা স্পষ্ট করে বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা তার পাঠ বর্ণনা করে: আগুনের উপর নিযুক্ত ফেরেশতা, সংখ্যায় ঊনিশ। কারা তাতে থাকবে, আয়াত কারও নাম বলে না। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। কোনো পাঠককেও এ অধিকার দেয় না যে সে অন্য কাউকে ওই প্রহরীদের অধীনে বসিয়ে দেবে। এই অংশের শুরু এক ব্যক্তির কুরআন সম্পর্কে রায় দিয়ে, কিন্তু সতর্কবাণীটি প্রত্যেক পাঠকের জন্য বলা, আর প্রত্যেক পাঠক তার একই পাশে দাঁড়িয়ে।"
          },
          {
            "en": "What the sources agree on is short: there are nineteen over it, and, as the next verse says outright, they are angels. What they differ on, Saqar or the whole Fire, chiefs or individuals, they leave as difference, and al-Qurtubi, who states a preference, still says that words fall short of the full number. That is a pattern a reader can keep. A fact from the unseen can be held firmly while admitting where its details stop, without filling the gap from imagination or from arithmetic.",
            "bn": "সূত্রগুলো যে বিষয়ে একমত, তা অল্প কথায় বলা যায়: তার উপর আছে ঊনিশজন, আর পরের আয়াত যেমন খোলাখুলি বলে, তারা ফেরেশতা। যে বিষয়ে তারা ভিন্নমত, সাকার নাকি গোটা আগুন, নেতা নাকি স্বয়ং ঊনিশজন, তা তারা ভিন্নমত হিসেবেই রেখে দেন। কুরতুবী নিজের পছন্দ জানিয়েও বলেন, তাদের মোট সংখ্যা বর্ণনা করতে ভাষা অক্ষম। পাঠক এই ধরনটা ধরে রাখতে পারেন। অদৃশ্যের কোনো খবর দৃঢ়ভাবে ধরে রেখেও স্বীকার করা যায়, তার খুঁটিনাটি কোথায় গিয়ে থামে। কল্পনা বা অঙ্ক দিয়ে সেই ফাঁক ভরানোর দরকার নেই।"
          },
          {
            "en": "The reader's task, then, is neither to test the number against human strength nor to mine it for codes, but to take it as told and let it do its work. A small number about a great matter asks one thing: whether the listener believes the One who gave it. If he does, the warning belongs to today, while deeds can still be changed, and whatever lies beyond what was told is left where the next verse leaves it, with the Lord whose hosts no one else knows.",
            "bn": "তাহলে পাঠকের কাজ সংখ্যাটাকে মানুষের শক্তির সঙ্গে মেপে দেখা নয়, তার ভেতরে গুপ্ত সংকেত খোঁজাও নয়। কাজ হলো, যেমন বলা হয়েছে তেমনই মেনে নেওয়া, আর তাকে নিজের কাজ করতে দেওয়া। বড় এক বিষয়ে ছোট একটি সংখ্যা একটাই জিনিস জানতে চায়: শ্রোতা কি তাঁকে বিশ্বাস করে, যিনি সংখ্যাটি দিয়েছেন? যদি করে, তাহলে সতর্কবাণী আজকের জন্য, যখন আমল এখনো বদলানো যায়। আর যা বলা হয়নি, তা থেকে যায় সেখানেই, যেখানে পরের আয়াত তাকে রাখে: সেই রবের কাছে, যাঁর বাহিনী তিনি ছাড়া আর কেউ জানে না।"
          }
        ]
      }
    ]
  },
  "74:31-32": {
    "sections": [
      {
        "h": {
          "en": "Nineteen, Then the Jeering",
          "bn": "ঊনিশের ঘোষণা, তারপর বিদ্রূপ"
        },
        "p": [
          {
            "en": "Verse 74:30 ends the description of Saqar in three Arabic words: 'alayha tis'ata 'ashar, over it are nineteen. The verses around it are short, two to seven words apiece. Then 74:31 slows down and runs to fifty-seven words. The change of pace tells you something before any word is weighed: a single number provoked a reaction, and the Qur'an pauses to answer it, to say what the number was for, and to close the matter. Verse 74:32 then opens with kalla and an oath by the moon.",
            "bn": "৭৪:৩০ আয়াত সাকারের বর্ণনা শেষ করে আরবি তিনটি শব্দে: আলাইহা তিস'আতা আশার, তার ওপর আছে ঊনিশ। আশপাশের আয়াতগুলো ছোট, প্রতিটিতে দুই থেকে সাতটি শব্দ। তারপর ৭৪:৩১-এ এসে গতি কমে যায়, আয়াতটি লম্বা হয়ে সাতান্ন শব্দে গিয়ে ঠেকে। কোনো শব্দের অর্থ বিচারের আগেই এই গতি বদল কিছু বলে দেয়। একটিমাত্র সংখ্যা শুনে লোকেরা প্রতিক্রিয়া দেখিয়েছিল। কুরআন থেমে সেই প্রতিক্রিয়ার জবাব দেয়, সংখ্যাটা কেন রাখা হলো তা জানায়, আর আলোচনার ইতি টানে। এরপর ৭৪:৩২ শুরু হয় কাল্লা দিয়ে, সঙ্গে চাঁদের কসম।"
          },
          {
            "en": "The commentators record how the number was received in Makkah. At-Tabari, on the first clause, says it answers Abu Jahl, who asked Quraysh whether every ten of them could not overcome one of the keepers. Al-Qurtubi, and al-Baghawi citing Muqatil, give his line as a sneer: has Muhammad only nineteen, soldiers in al-Qurtubi's wording, helpers in al-Baghawi's? Ibn Kathir carries the Abu Jahl report and then, under the words it has been said, a second about Abu al-Ashaddayn, whom he names Kaladah ibn Usayd ibn Khalaf: spare me two of them and I will spare you seventeen.",
            "bn": "মক্কার লোকেরা সংখ্যাটা কীভাবে নিয়েছিল, তাফসীরকারেরা তা লিখে রেখেছেন। তাবারী প্রথম অংশের ব্যাখ্যায় বলেন, এটি আবু জাহলের জবাব। সে কুরাইশকে জিজ্ঞেস করেছিল, তোমাদের প্রতি ১০ জন মিলে কি ওদের একজনকেও কাবু করতে পারবে না? কুরতুবী, আর মুকাতিলের বরাতে বাগাভী, তার কথাটা আনেন ঠাট্টার সুরে: মুহাম্মাদের কি মোটে ঊনিশজনই আছে? কুরতুবীর ভাষায় সৈন্য, বাগাভীর ভাষায় সাহায্যকারী। ইবন কাসীর আবু জাহলের বর্ণনাটি আনেন। তারপর 'বলা হয়' শিরোনামে আরেকটি বর্ণনা দেন আবুল আশাদ্দাইনকে নিয়ে, যার নাম তিনি বলেন কালাদা ইবন উসাইদ ইবন খালাফ। সে বলেছিল: ওদের দুজনকে তোমরা সামলাও, বাকি সতেরোজনকে আমি একাই সামলাব।"
          },
          {
            "en": "At-Tabari gives a version through Mujahid with its chain, naming the boaster Abu al-Ashadd ibn al-Jumahi. Ma'arif al-Qur'an cites al-Bayhaqi from as-Suddi that a Qurashi boasted he would take ten with his right arm and nine with his left, and presents this as the occasion of revelation. None of the commentaries consulted here grades these reports, and they differ over names and words. They are told here as the commentators' accounts of the reaction, not as an established cause of revelation. The verse itself says what the number was for.",
            "bn": "তাবারী মুজাহিদের সূত্রে সনদসহ আরেকটি ভাষ্য দেন। সেখানে দাম্ভিক লোকটির নাম আবুল আশাদ্দ ইবনুল জুমাহী। মাআরিফুল কুরআন বায়হাকীর বরাতে সুদ্দী থেকে আনে, এক কুরাইশি দম্ভ করে বলেছিল, ডান হাতে ১০ জন আর বাঁ হাতে ৯ জনকে সে সামলাবে। মাআরিফুল কুরআন এটাকেই আয়াত নাজিলের উপলক্ষ বলে উল্লেখ করে। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এসব বর্ণনার মান বলে দেয়নি। নাম আর কথার ভাষাতেও এগুলোর মধ্যে অমিল আছে। তাই এখানে এগুলো এসেছে প্রতিক্রিয়া নিয়ে তাফসীরকারদের বর্ণনা হিসেবে, নাজিলের প্রতিষ্ঠিত কারণ হিসেবে নয়। সংখ্যাটা কিসের জন্য, আয়াত নিজেই তা বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Keepers Who Are Not Men",
          "bn": "যে প্রহরীরা মানুষ নন"
        },
        "p": [
          {
            "en": "Wa ma ja'alna ashab an-nari illa mala'ikah: and We have made the companions of the Fire none but angels. At-Tabari, Ibn Kathir and the Muyassar all read ashab an-nar here as its keepers. The first reply is not about the number at all but about the kind of being. Ibn Zayd, quoted by at-Tabari, says: We did not make them men, so that each man could take on a man, as that man claimed. Al-Baghawi turns the question back on the boasters: not human men, so who could overpower angels?",
            "bn": "ওয়া মা জা'আলনা আসহাবান নারি ইল্লা মালাইকা: আর আগুনের সঙ্গী আমি ফেরেশতা ছাড়া আর কাউকে বানাইনি। তাবারী, ইবন কাসীর ও মুয়াসসার, তিনজনই এখানে আসহাবুন নার বলতে বোঝেন জাহান্নামের প্রহরীদের। প্রথম জবাবটা সংখ্যা নিয়ে নয়, তারা কোন জাতের সৃষ্টি তা নিয়ে। তাবারীর উদ্ধৃতিতে ইবন যায়দ বলেন: আমি তাদের পুরুষ মানুষ বানাইনি যে একেকজন মানুষ একেকজনের মোকাবিলা করবে, যেমনটা ওই লোক দাবি করেছিল। বাগাভী প্রশ্নটা দাম্ভিকদের দিকেই ফিরিয়ে দেন: তারা আদম সন্তান নয়, তাহলে ফেরেশতাদের কাবু করবে কে?"
          },
          {
            "en": "As-Sa'di gives the reason in a phrase: because of their severity and their strength. Ibn Kathir calls them stern and harsh, strong in their make, neither to be withstood nor overcome, and the Muyassar likewise speaks of the stern angels. The mockery had assumed a contest on human terms, ten of us against one of them. The opening clause removes the contest before it can begin. The boast was answered not with a bigger number but with a different kind of being.",
            "bn": "সা'দী কারণটা বলেন অল্প কথায়: তাদের কঠোরতা আর শক্তির জন্য। ইবন কাসীর তাদের বলেন রূঢ় ও কঠোর, গঠনে প্রবল, যাদের সামনে দাঁড়ানো যায় না, যাদের হারানোও যায় না। মুয়াসসারও কঠোর ফেরেশতাদের কথা বলে। ঠাট্টাকারীরা ধরে নিয়েছিল লড়াইটা হবে মানুষের নিয়মে, আমাদের ১০ জন বনাম ওদের একজন। আয়াতের প্রথম বাক্যই সেই লড়াই শুরুর আগেই বাতিল করে দেয়। দম্ভের জবাব বড় কোনো সংখ্যা দিয়ে আসেনি, এসেছে সম্পূর্ণ ভিন্ন জাতের সৃষ্টির কথা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Number That Sifts",
          "bn": "যে সংখ্যা মানুষ বাছাই করে"
        },
        "p": [
          {
            "en": "Wa ma ja'alna 'iddatahum illa fitnatan lilladhina kafaru: and We have made their number only a fitna for those who disbelieve. At-Tabari reports Qatada's gloss, illa bala', only a trial, and explains it: the report of the keepers' number became a trial for the disbelievers because they denied it, and because one of them told his fellows he would deal with the keepers for them. Al-Baghawi reads 'iddatahum as their number in its smallness, and fitna here as going astray for them, until they said what they said.",
            "bn": "ওয়া মা জা'আলনা ইদ্দাতাহুম ইল্লা ফিতনাতাল লিল্লাযীনা কাফারু: আর তাদের সংখ্যাকে আমি কাফিরদের জন্য ফিতনা ছাড়া আর কিছু বানাইনি। তাবারী কাতাদার ব্যাখ্যা আনেন: ইল্লা বালা, অর্থাৎ শুধুই পরীক্ষা। তিনি খুলে বলেন, প্রহরীদের সংখ্যার খবর কাফিরদের জন্য পরীক্ষা হয়ে দাঁড়াল, কারণ তারা তা অস্বীকার করল। তাদের একজন সঙ্গীদের বলেও বসল, প্রহরীদের সে একাই সামলে দেবে। বাগাভী ইদ্দাতাহুম বোঝেন সংখ্যার স্বল্পতা অর্থে, আর ফিতনা বোঝেন তাদের পথভ্রষ্টতা অর্থে। সেই বিভ্রান্তিতেই শেষে তারা ওসব কথা বলে বসল।"
          },
          {
            "en": "As-Sa'di keeps two possibilities open. Fitna may mean their punishment in the Hereafter, since punishment is called fitna, as in 51:13, the day they are tried over the Fire. Or it may mean: We told you their number only to make known who affirms and who denies. He notes that the rest of the verse supports the second. Ibn Kathir reads it that way: We mentioned that they are nineteen only as a test from Us for people. The number was not a sum set for solving. It was a line, and each listener stood on one side of it.",
            "bn": "সা'দী দুটি সম্ভাবনাই খোলা রাখেন। ফিতনা মানে হতে পারে আখিরাতে তাদের শাস্তি, কারণ শাস্তিকেও ফিতনা বলা হয়, যেমন ৫১:১৩ আয়াতে: যেদিন তাদের আগুনে দগ্ধ করা হবে। আবার অর্থ হতে পারে: তাদের সংখ্যা তোমাদের জানিয়েছি শুধু এটা দেখাতে যে কে মেনে নেয় আর কে অস্বীকার করে। তিনি বলেন, আয়াতের বাকি অংশ দ্বিতীয় অর্থের পক্ষে। ইবন কাসীরও এভাবেই পড়েন: তারা যে ঊনিশজন, তা আমি উল্লেখ করেছি মানুষের জন্য আমার পক্ষ থেকে পরীক্ষা হিসেবে। সংখ্যাটা সমাধানের জন্য দেওয়া কোনো অঙ্ক ছিল না। ছিল একটা রেখা, আর প্রত্যেক শ্রোতা দাঁড়াল তার কোনো এক পাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Earlier Books Held",
          "bn": "আগের কিতাবে যা লেখা ছিল"
        },
        "p": [
          {
            "en": "Li-yastayqina alladhina utu al-kitab: so that those given the Scripture may be certain. At-Tabari names them the people of the Torah and the Gospel, made certain of what their books said about the number of Hell's keepers, since it agreed with what Allah revealed to Muhammad ﷺ. He carries from Ibn Abbas, with his chain: it is nineteen in the Torah and the Gospel. Mujahid says they find it written with them, Qatada that the Qur'an confirms the books before it, and ad-Dahhak the same. The Muyassar names them the Jews and the Christians.",
            "bn": "লিইয়াসতাইকিনাল্লাযীনা ঊতুল কিতাব: যাতে কিতাবপ্রাপ্তরা দৃঢ় বিশ্বাস পায়। তাবারী বলেন, এরা তাওরাত ও ইনজীলের অনুসারী। জাহান্নামের প্রহরীদের সংখ্যা নিয়ে তাদের কিতাবে যা ছিল, তা মুহাম্মাদ ﷺ-এর উপর আল্লাহর নাজিল করা কথার সঙ্গে মিলে গেল, তাই তারা নিশ্চিত হলো। সনদসহ তিনি ইবন আব্বাস থেকে আনেন: তাওরাত ও ইনজীলে সংখ্যাটা ঊনিশ। মুজাহিদ বলেন, তারা এটা নিজেদের কাছে লেখা পায়। কাতাদা বলেন, কুরআন আগের কিতাবগুলোকে সত্যায়ন করে, আর দাহহাকও একই কথা বলেন। মুয়াসসার তাদের নাম বলে: ইহুদি ও খ্রিস্টান।"
          },
          {
            "en": "Other readings sit beside this. Ibn Zayd, in at-Tabari, takes the certainty to be that you are the Messenger of Allah, and Ibn Kathir joins the two: they know the Messenger is true because he spoke in agreement with the scriptures they held. Al-Qurtubi leaves open whom it means, possibly those of them who believed, such as Abdullah ibn Salam, possibly all of them. These are reports of what the commentators say those books held; the article goes no further and makes no claim about what any text or community holds today.",
            "bn": "এর পাশাপাশি আরও কয়েকটি ব্যাখ্যা আছে। তাবারীর উদ্ধৃতিতে ইবন যায়দ বলেন, দৃঢ় বিশ্বাসটা হলো এই যে আপনি আল্লাহর রাসূল। ইবন কাসীর দুটি কথা মিলিয়ে দেন: তারা বুঝতে পারে রাসূল সত্য, কারণ তাদের হাতে থাকা কিতাবের সঙ্গে মিলিয়েই তিনি কথা বলেছেন। কুরতুবী বিষয়টা খোলা রাখেন। হয়তো উদ্দেশ্য তাদের মধ্যে যারা ঈমান এনেছিল, যেমন আবদুল্লাহ ইবন সালাম (রাঃ), হয়তো সবাই। এগুলো সেই কিতাবগুলোতে কী ছিল সে বিষয়ে তাফসীরকারদের বক্তব্য। এ লেখা এর বাইরে যায় না। আজকের কোনো গ্রন্থে বা কোনো সম্প্রদায়ের কাছে কী আছে, সে বিষয়ে এ লেখা কোনো দাবি করে না।"
          },
          {
            "en": "Then the believers' share: wa yazdada alladhina amanu imana, and those who believe increase in faith. At-Tabari explains it as affirmation added to affirmation, through accepting the number of the keepers; al-Baghawi applies it to those of the People of the Scripture who believed. Then wa la yartaba: neither group is left in doubt. As-Sa'di calls these noble aims that people of understanding attend to: striving for certainty, growing in faith at every time and on every question of the religion, and pushing back the doubts that rise against the truth.",
            "bn": "তারপর মুমিনদের ভাগ: ওয়া ইয়াযদাদাল্লাযীনা আমানূ ঈমানা, আর যারা ঈমান এনেছে তাদের ঈমান বেড়ে যায়। তাবারী বলেন, প্রহরীদের সংখ্যা মেনে নেওয়ার মধ্য দিয়ে তাদের সত্যায়নের উপর আরও সত্যায়ন যোগ হয়। বাগাভী কথাটা প্রয়োগ করেন কিতাবপ্রাপ্তদের মধ্যে যারা ঈমান এনেছিল তাদের বেলায়। তারপর ওয়া লা ইয়ারতাবা: কোনো দলই সন্দেহে পড়ে থাকে না। সা'দী বলেন, এগুলো মহৎ লক্ষ্য, বুদ্ধিমানেরা এগুলোর যত্ন নেয়। দৃঢ় বিশ্বাসের জন্য চেষ্টা করা, প্রতিটি সময়ে আর দ্বীনের প্রতিটি প্রশ্নে ঈমান বাড়ানো, আর সত্যের বিরুদ্ধে যে সংশয় জাগে তা সরিয়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Disease Read Two Ways",
          "bn": "অন্তরের রোগের দুই পাঠ"
        },
        "p": [
          {
            "en": "Wa li-yaqula alladhina fi qulubihim maradun wal-kafirun: and so that those in whose hearts is a disease, and the disbelievers, may say. At-Tabari reads the disease as hypocrisy and the disbelievers as the idolaters of Quraysh, and Ibn Kathir and the Muyassar also say hypocrites. But the surah is Meccan, and al-Qurtubi meets the difficulty head on. Most commentators, he says, take it as the hypocrites of Madinah who would emerge after the Hijrah, since there was no hypocrisy in Makkah; on that view the disbelievers are the Jews and the Christians.",
            "bn": "ওয়া লিইয়াকূলাল্লাযীনা ফী কুলূবিহিম মারাদুন ওয়াল কাফিরূন: আর যেন যাদের অন্তরে রোগ আছে তারা ও কাফিররা বলে ওঠে। তাবারী রোগ বলতে বোঝেন নিফাক, আর কাফির বলতে কুরাইশের মুশরিকদের। ইবন কাসীর ও মুয়াসসারও মুনাফিকদের কথাই বলেন। কিন্তু সূরাটি মক্কী, আর কুরতুবী এই খটকার সরাসরি মোকাবিলা করেন। তিনি বলেন, অধিকাংশ তাফসীরকার এখানে বোঝেন মদীনার সেই মুনাফিকদের, যারা হিজরতের পরে মাথা তুলবে, কারণ মক্কায় নিফাক ছিল না। এই মত অনুযায়ী কাফির মানে ইহুদি ও খ্রিস্টান।"
          },
          {
            "en": "He then gives the other side. Al-Husayn ibn al-Fadl said the surah is Meccan and there was no hypocrisy in Makkah, so the disease here is dissent, and the disbelievers are the Arab idolaters. Al-Qurtubi adds that the disease may be doubt and wavering, since most of the people of Makkah were doubters and some were certain it was a lie. Al-Baghawi says doubt and hypocrisy, with the disbelievers as the idolaters of Makkah, and as-Sa'di says doubt, confusion and hypocrisy. A later Madinan hypocrisy or a present Meccan doubt: the two readings stand.",
            "bn": "এরপর তিনি অন্য পক্ষের কথা আনেন। হুসাইন ইবনুল ফাদল বলেছেন, সূরাটি মক্কী আর মক্কায় নিফাক ছিল না। তাই এখানে রোগ মানে বিরোধিতা, আর কাফির মানে আরবের মুশরিকরা। কুরতুবী যোগ করেন, রোগ মানে সন্দেহ আর দোদুল্যমানতাও হতে পারে। কারণ মক্কার বেশির ভাগ লোক ছিল সন্দেহে, আর কেউ কেউ নিশ্চিত ছিল যে এটা মিথ্যা। বাগাভী বলেন সন্দেহ ও নিফাক, আর কাফির বলতে মক্কার মুশরিকদের বোঝেন। সা'দী বলেন সন্দেহ, বিভ্রান্তি ও নিফাক। পরে মদীনায় দেখা দেওয়া নিফাক, নাকি তখনকার মক্কার সন্দেহ? দুটি ব্যাখ্যাই বহাল থাকে।"
          },
          {
            "en": "Their question is ma dha arada Allahu bi-hadha mathala, what did Allah mean by this as a mathal? Al-Qurtubi cites al-Layth that mathal here means an account, and al-Baghawi says it is the account itself; Ibn Kathir paraphrases: what is the wisdom in mentioning this here? The verse speaks only of what it names, a reaction among those who heard it then. It licenses nothing against any living person or community, whether among the People of the Scripture or anyone else.",
            "bn": "তাদের প্রশ্ন ছিল: মা যা আরাদাল্লাহু বিহাযা মাসালা, এ দিয়ে আল্লাহ কোন মাসাল বোঝাতে চেয়েছেন? কুরতুবী লাইসের বরাতে বলেন, মাসাল এখানে মানে বিবরণ বা খবর। বাগাভী বলেন, মাসাল মানে খোদ খবরটাই। ইবন কাসীর তাদের কথাটা নিজের ভাষায় বলেন: এখানে এ কথা বলার হেকমত কী? আয়াত শুধু তা-ই বর্ণনা করে যা তার ভাষায় আছে, অর্থাৎ সে সময়ের শ্রোতাদের একটি প্রতিক্রিয়া। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, কিতাবপ্রাপ্তদের হোক বা অন্য কারও, এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hosts No One Has Counted",
          "bn": "যে বাহিনী কেউ গুনে শেষ করেনি"
        },
        "p": [
          {
            "en": "Kadhalika yudillu Allahu man yasha'u wa yahdi man yasha': thus Allah sends astray whom He wills and guides whom He wills. At-Tabari explains: just as He left those hypocrites and idolaters astray over the report of the keepers' number, while the believers were guided by it, so He forsakes whom He wills from reaching the truth and grants success to whom He wills. Ibn Kathir says that by this and its like, faith grows firm in some hearts and is shaken in others. As-Sa'di: for the guided, what Allah revealed becomes mercy; for whoever is led astray, more confusion and darkness.",
            "bn": "কাযালিকা ইউদিল্লুল্লাহু মাই ইয়াশাউ ওয়া ইয়াহদী মাই ইয়াশা: এভাবেই আল্লাহ যাকে চান পথভ্রষ্ট করেন, যাকে চান পথ দেখান। তাবারী খুলে বলেন: প্রহরীদের সংখ্যার খবরে তিনি ওই মুনাফিক ও মুশরিকদের পথহারা অবস্থায় ছেড়ে দিলেন, আর সেই খবরেই মুমিনরা পথ পেল। তেমনি যাকে চান, তাকে তিনি সত্যে পৌঁছানোর তাওফীক থেকে বঞ্চিত করেন, আর যাকে চান তাওফীক দেন। ইবন কাসীর বলেন, এমন সব কথায় কারও অন্তরে ঈমান মজবুত হয়, কারও অন্তরে টলে যায়। সা'দী বলেন, যে হিদায়াত পায় তার জন্য আল্লাহর নাজিল করা কথা রহমত। আর যে পথ হারায়, তার জন্য তা আরও বিভ্রান্তি আর অন্ধকার।"
          },
          {
            "en": "Wa ma ya'lamu junuda rabbika illa hu: and none knows the hosts of your Lord except Him. At-Tabari, with Qatada, says none knows their multitude. Ibn Kathir says the clause is there so that nobody imagines they are only nineteen, and he faults those who tried to fit the number onto a philosophers' scheme of ten intellects and nine souls: they took the start of the verse and disbelieved in its end. Al-Baghawi, citing Ata', says the nineteen are the keepers, with helpers among the angels whose number only Allah knows. Ma'arif al-Qur'an calls the nineteen chiefs, with angels beyond count under each.",
            "bn": "ওয়া মা ইয়া'লামু জুনূদা রাব্বিকা ইল্লা হু: আর তোমার রবের বাহিনী তিনি ছাড়া কেউ জানে না। কাতাদার বরাতে তাবারী বলেন, তাদের সংখ্যার বিপুলতা কেউ জানে না। ইবন কাসীর বলেন, এ বাক্য এসেছে যাতে কেউ ধরে না নেয় যে তারা মাত্র ঊনিশজন। যারা সংখ্যাটাকে দার্শনিকদের দশটি বুদ্ধিসত্তা আর নয়টি আত্মার ছকে বসাতে চেয়েছিল, তিনি তাদের ভুল ধরেন। তাঁর ভাষায়, তারা আয়াতের শুরুটা নিল আর শেষটা অস্বীকার করল। আতার বরাতে বাগাভী বলেন, ঊনিশজন হলেন প্রহরী, আর তাদের সাহায্যকারী ফেরেশতা আছে যাদের সংখ্যা আল্লাহ ছাড়া কেউ জানে না। মাআরিফুল কুরআনের মতে ঊনিশজন প্রধান, প্রত্যেকের অধীনে অগণিত ফেরেশতা।"
          },
          {
            "en": "Ibn Kathir attaches here the Night Journey report from the two Sahihs about al-Bayt al-Ma'mur in the seventh heaven. In Sahih al-Bukhari (3207), from Malik ibn Sa'sa'ah, Jibril tells the Prophet ﷺ: \"This is Al-Bait-ul-Ma'mur where 70,000 angels perform prayers daily and when they leave they never return to it.\" As-Sa'di draws the verse's own conclusion: since you do not know His hosts, and the All-Knowing has told you of them, your part is to accept His report without doubt or wavering.",
            "bn": "ইবন কাসীর এখানে দুই সহীহ গ্রন্থের মিরাজের বর্ণনা জুড়ে দেন, সপ্তম আসমানের বায়তুল মা'মূর প্রসঙ্গে। সহীহ বুখারীতে (৩২০৭) মালিক ইবন সা'সা'আ (রাঃ)-এর বর্ণনায় জিবরীল (আঃ) নবী ﷺ-কে বলেন: \"এটি বায়তুল মা'মূর। প্রতিদিন এখানে ৭০,০০০ ফেরেশতা সালাত আদায় করে, বেরিয়ে গেলে তারা আর কখনো এখানে ফেরে না।\" সা'দী আয়াতের নিজের উপসংহারটাই টানেন। তাঁর বাহিনী সম্পর্কে তোমরা জানো না, আর যিনি সব জানেন তিনিই তোমাদের তা জানিয়েছেন। তাই তোমাদের কাজ সন্দেহ ও দ্বিধা ছাড়া তাঁর খবর মেনে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "What Hiya Points To",
          "bn": "হিয়া শব্দের ইঙ্গিত"
        },
        "p": [
          {
            "en": "Wa ma hiya illa dhikra lil-bashar: and it is nothing but a reminder for humankind. What hiya, it, points to is read several ways, and the sources leave them side by side. At-Tabari, with Qatada and Mujahid, says the Fire that was described; Ibn Kathir reports the same from Mujahid and others; al-Baghawi says Saqar, and the Muyassar the Fire. As-Sa'di says this admonition, given not in jest but so that people recall what benefits and harms them. Al-Qurtubi lists the proofs and the Qur'an; Saqar; az-Zajjaj's view that the fire of this world recalls the next; and the number itself, recalling a power that needs no helpers.",
            "bn": "ওয়া মা হিয়া ইল্লা যিকরা লিলবাশার: আর এ তো মানুষের জন্য উপদেশ ছাড়া কিছু নয়। হিয়া, অর্থাৎ 'এ', কোন দিকে ইঙ্গিত করে, তা নিয়ে কয়েকটি পাঠ আছে, আর সূত্রগুলো সেগুলো পাশাপাশি রেখে দেয়। কাতাদা ও মুজাহিদের বরাতে তাবারী বলেন, বর্ণিত সেই আগুন। ইবন কাসীর মুজাহিদ ও আরও অনেকের কাছ থেকে একই কথা আনেন। বাগাভী বলেন সাকার, মুয়াসসার বলে আগুন। সা'দী বলেন, এই উপদেশ। এটা খেলাচ্ছলে দেওয়া হয়নি, দেওয়া হয়েছে যাতে মানুষ মনে রাখে কী তার উপকার করে আর কী ক্ষতি। কুরতুবী তালিকা দেন: দলিল-প্রমাণ ও কুরআন; সাকার; যাজ্জাজের মত, দুনিয়ার আগুন আখিরাতের আগুনের কথা মনে করায়; আর খোদ সংখ্যাটা, যা এমন শক্তির কথা মনে করায় যার কোনো সাহায্যকারীর দরকার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Kalla, Then the Moon",
          "bn": "কাল্লা, তারপর চাঁদের কসম"
        },
        "p": [
          {
            "en": "Kalla wal-qamar: kalla, and by the moon. The word kalla is glossed in several ways. At-Tabari takes it as a rebuttal: it is not as the man says who claimed he would hold off Hell's keepers for his idolater companions. The Muyassar also reads a rejection, of their denial of the Messenger. Al-Qurtubi reports al-Farra' that kalla is joined to the oath, and another view that it means truly; on both there is no pause on kalla, whereas at-Tabari allowed the pause. As-Sa'di gives truly, or the opening particle ala; al-Baghawi calls it an oath meaning truly.",
            "bn": "কাল্লা ওয়াল কামার: কাল্লা, আর চাঁদের কসম। কাল্লা শব্দের ব্যাখ্যা একাধিক। তাবারী একে খণ্ডন হিসেবে নেন: যে লোক দাবি করেছিল, মুশরিক সঙ্গীদের হয়ে সে জাহান্নামের প্রহরীদের ঠেকিয়ে দেবে, ব্যাপারটা তার কথার মতো নয়। মুয়াসসারও এখানে প্রত্যাখ্যান দেখে, রাসূলকে মিথ্যা বলার প্রত্যাখ্যান। কুরতুবী ফাররার মত আনেন যে কাল্লা কসমের সঙ্গে জোড়া। আরেক মতে এর অর্থ নিশ্চয়ই। এই দুই মতে কাল্লার উপর থামা হয় না, তবে তাবারী সেখানে থামার অনুমতি দিয়েছেন। সা'দী অর্থ দেন নিশ্চয়ই, অথবা সূচনাসূচক 'আলা'। বাগাভী বলেন, এটি কসম, অর্থ নিশ্চয়ই।"
          },
          {
            "en": "Then the moon, and the oath runs on into 74:33 and 74:34, by the night as it turns away and by the morning as it brightens, before 74:35 says of the Fire that it is one of the greatest things. Taken together, the two verses trace a whole arc. A number was given; some laughed, some asked, some believed more. The Qur'an answers the laughter, refuses the arithmetic, and swears by the moon. Whatever one makes of nineteen, the verse sorts its listeners by how they receive it, and that is the question it leaves with every reader.",
            "bn": "তারপর চাঁদ। কসম চলতে থাকে ৭৪:৩৩ ও ৭৪:৩৪ আয়াতে: রাতের কসম যখন তা বিদায় নেয়, ভোরের কসম যখন তা আলোকিত হয়। এরপর ৭৪:৩৫ আগুন সম্পর্কে বলে, এটি সবচেয়ে বড় বিষয়গুলোর একটি। দুই আয়াত মিলে একটা পুরো চিত্র আঁকে। একটা সংখ্যা জানানো হলো। কেউ হাসল, কেউ প্রশ্ন তুলল, কারও ঈমান বাড়ল। কুরআন হাসির জবাব দেয়, হিসাব কষার পথ বন্ধ করে, তারপর চাঁদের কসম খায়। ঊনিশ নিয়ে কেউ যা-ই ভাবুক, শ্রোতা খবরটা কীভাবে গ্রহণ করে, আয়াত তা দিয়েই তাকে আলাদা করে। প্রতিটি পাঠকের কাছে আয়াত এই প্রশ্নটাই রেখে যায়।"
          }
        ]
      }
    ]
  },
  "74:34": {
    "sections": [
      {
        "h": {
          "en": "The Third Oath, at Daybreak",
          "bn": "ভোরবেলার তৃতীয় কসম"
        },
        "p": [
          {
            "en": "Wa-s-subhi idha asfara: and by the morning when it brightens. These three Arabic words close a run of three oaths that opened in 74:32 with kalla, and by the moon, and went on in 74:33 with the night as it turns away. The very next verse, 74:35, is where the oaths come to rest: innaha la-ihda al-kubar, it is one of the greatest things. So this verse is a hinge. It finishes the swearing, and a listener held through three oaths is now ready to hear what they were sworn for.",
            "bn": "ওয়াস-সুবহি ইযা আসফারা: আর প্রভাতের কসম, যখন তা উজ্জ্বল হয়ে ওঠে। আরবিতে মাত্র তিনটি শব্দ। এগুলো দিয়েই শেষ হয় তিন কসমের একটি ধারা। ধারাটি শুরু হয়েছিল ৭৪:৩২ আয়াতে, কাল্লা আর চাঁদের কসম দিয়ে। এরপর ৭৪:৩৩ আয়াতে এল রাতের কসম, যখন সে ফিরে যায়। ঠিক পরের আয়াত ৭৪:৩৫-এ কসমগুলো গিয়ে থামে: ইন্নাহা লা-ইহদাল কুবার, নিশ্চয়ই তা ভয়াবহ বিষয়গুলোর একটি। তাই এ আয়াত যেন দরজার কবজা। কসমের পালা এখানে শেষ। তিনটি কসম শুনে শ্রোতা এবার তৈরি, যে কথার জন্য এত কসম তা শোনার জন্য।"
          },
          {
            "en": "What the opening kalla pushes back against is set out in the article on 74:31 and 74:32, so only its outline is needed here. At-Tabari reads it as a rebuttal: it is not as the man said who claimed he could hold off Hell's keepers from his idolater companions. The Muyassar reads a rejection of their denial of the Messenger. Al-Qurtubi relays at-Tabari's rebuttal and adds that Allah then swore upon it by the moon and what follows. As-Sa'di instead glosses kalla as truly, or as the opening particle ala, and al-Baghawi calls it an oath meaning truly.",
            "bn": "শুরুর কাল্লা শব্দটি কোন কথাকে ঠেলে সরায়, তার বিস্তারিত আলোচনা আছে ৭৪:৩১ ও ৭৪:৩২ আয়াতের প্রবন্ধে। এখানে শুধু মোটা দাগটুকু। তাবারীর কাছে এটি খণ্ডন: ব্যাপারটা তেমন নয়, যেমনটা সেই লোক দাবি করেছিল যে মুশরিক সঙ্গীদের হয়ে সে জাহান্নামের রক্ষীদের ঠেকিয়ে দেবে। মুয়াসসার এতে দেখে রাসূলকে মিথ্যা বলার প্রত্যাখ্যান। কুরতুবী তাবারীর এই খণ্ডনের কথা উল্লেখ করে বলেন, এরপর আল্লাহ এর উপর কসম করেছেন চাঁদ ও তার পরের জিনিসগুলোর। অন্যদিকে সা'দী কাল্লার অর্থ করেন 'সত্যিই', অথবা 'আলা', যে শব্দ দিয়ে আরবিতে কথা শুরু করা হয়। বাগাভী বলেন, এটি কসম, অর্থ 'সত্যিই'।"
          }
        ]
      },
      {
        "h": {
          "en": "Shone, Came On, Grew Clear",
          "bn": "আলো ফুটল, সব স্পষ্ট হলো"
        },
        "p": [
          {
            "en": "The commentators gloss asfara with a handful of near words. At-Tabari says it means ada'a, it shone, and gives Qatada's fuller line: when it shone and came on, ada'a wa aqbala. Ibn Kathir's Arabic has ashraqa, it lit up, which the English abridgement renders as when it shines. Al-Baghawi writes ada'a wa tabayyana, it shone and became clear. The Muyassar paraphrases the oath as by the morning when it shone and was uncovered, ada'a wa-nkashafa. Al-Qurtubi opens with a single word, da'a, it gave light.",
            "bn": "আসফারা শব্দের ব্যাখ্যায় মুফাসসিরগণ কাছাকাছি কয়েকটি শব্দ ব্যবহার করেন। তাবারী বলেন, এর অর্থ আদাআ, আলো ছড়াল। সঙ্গে আনেন কাতাদার আরেকটু খোলা কথা: যখন তা আলো ছড়াল আর এগিয়ে এল, আদাআ ওয়া আকবালা। ইবন কাসীরের আরবি তাফসীরে আছে আশরাকা, ঝলমল করে উঠল। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ লিখেছে, যখন তা আলো দেয়। বাগাভী লেখেন আদাআ ওয়া তাবাইয়ানা: আলো ছড়াল আর স্পষ্ট হলো। মুয়াসসার কসমটির ভাবার্থ করে এভাবে: প্রভাতের কসম, যখন তা আলোকিত হলো আর উন্মুক্ত হলো, আদাআ ওয়ানকাশাফা। কুরতুবী শুরু করেন একটিমাত্র শব্দে: দাআ, আলো দিল।"
          },
          {
            "en": "As-Sa'di folds the verse into his paraphrase of all three oaths: and by the day at the time of its isfar, its brightening. None of these glosses contradicts another; each lights a different side of the word. Qatada's aqbala adds arrival, the morning coming forward as the night of 74:33 withdraws. Al-Baghawi's tabayyana adds that things become distinct and can be told apart. The Muyassar's inkashafa adds uncovering, as when a cover is lifted. Together they describe more than an hour of the clock: light arrives, and what was hidden is seen.",
            "bn": "সা'দী তিনটি কসমের ভাবার্থ একসঙ্গে বলেছেন, আর এ আয়াত তার মধ্যেই এসেছে: আর দিনের কসম, তার ইসফারের সময়, অর্থাৎ যখন তা উজ্জ্বল হয়ে ওঠে। এই ব্যাখ্যাগুলোর কোনোটি অন্যটির বিরোধী নয়। প্রতিটি শব্দটির একেকটা দিকে আলো ফেলে। কাতাদার আকবালা যোগ করে আগমনের ভাব: ৭৪:৩৩ আয়াতের রাত সরে যাচ্ছে, আর ভোর সামনে এগিয়ে আসছে। বাগাভীর তাবাইয়ানা বলে, জিনিসগুলো আলাদা করে চেনা যাচ্ছে। মুয়াসসারের ইনকাশাফা যোগ করে উন্মোচন, যেন ঢাকনা তুলে নেওয়া হলো। সব মিলিয়ে কথাটা ঘড়ির একটা সময়ের চেয়ে বেশি কিছু: আলো আসে, আর যা লুকানো ছিল তা দেখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Face Unveiled, a Floor Swept",
          "bn": "খোলা মুখ, ঝাড়ু দেওয়া মেঝে"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the word its widest frame. The common reading is asfara, with an alif; Ibn as-Samayqa' read safara, and al-Qurtubi calls the two dialect forms of one word. One says safara or asfara of a man's face when it shone; asfara wajhuhu husnan means his face lit up with beauty. And safarat al-mar'ah means a woman uncovered her face, so she is called safir. Set beside these uses, the verse's morning reads like the face of the day showing itself, though that image is this article's, drawn from his examples.",
            "bn": "কুরতুবী শব্দটিকে সবচেয়ে বড় পরিসরে দেখান। সাধারণ কিরাআত আলিফসহ আসফারা। ইবনুস সামাইকা' পড়েছেন সাফারা। কুরতুবীর মতে দুটো একই শব্দের দুই আঞ্চলিক রূপ। কারও চেহারা উজ্জ্বল হলে আরবরা বলে সাফারা, আবার বলে আসফারা। আসফারা ওয়াজহুহু হুসনান মানে সৌন্দর্যে তার মুখ ঝলমল করে উঠল। আর সাফারাতিল মারআহ মানে নারী তার মুখের আবরণ সরাল, তাই তাকে বলা হয় সাফির। এসব ব্যবহার পাশাপাশি রাখলে আয়াতের ভোরকে মনে হয় দিনের মুখ, যা নিজেকে মেলে ধরছে। তবে এ ছবিটা এই প্রবন্ধের, কুরতুবীর উদাহরণ থেকে নেওয়া, তাঁর নিজের বলা কথা নয়।"
          },
          {
            "en": "He then allows a second derivation. Asfara may come from safara al-zalam, it swept the darkness away, as a house is swept. From this, he says, comes safir, the leaves that fall from trees and scatter, so named because the wind sweeps them; and misfarah, a broom. On this reading the morning does not only shine; it clears the night out, the way a broom clears a floor. Al-Qurtubi introduces it with yajuzu, it is possible, so it stands beside the first meaning as an allowed reading, not in place of it.",
            "bn": "এরপর তিনি শব্দটির আরেকটি উৎসের সম্ভাবনা রাখেন। আসফারা আসতে পারে সাফারায যালাম থেকে, অর্থাৎ অন্ধকার ঝেড়ে ফেলল, যেমন ঘর ঝাড়ু দেওয়া হয়। তিনি বলেন, এখান থেকেই এসেছে সাফির: গাছ থেকে ঝরে পড়া পাতা, যা ছড়িয়ে যায়। নামটা এমন, কারণ বাতাস সেগুলোকে ঝেঁটিয়ে নেয়। আর মিসফারাহ মানে ঝাড়ু। এ অর্থে ভোর শুধু আলো দেয় না, ঝাড়ু যেমন মেঝে সাফ করে, তেমনি রাতকেও সাফ করে দেয়। কুরতুবী কথাটা শুরু করেন ইয়াজুযু দিয়ে, মানে 'হতে পারে'। তাই এটি প্রথম অর্থের জায়গা নেয় না, তার পাশে একটি অনুমোদিত ব্যাখ্যা হিসেবে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Idh Adbara, or Idha Dabara",
          "bn": "ইয আদবারা, নাকি ইযা দাবারা"
        },
        "p": [
          {
            "en": "The preceding verse, 74:33, is read two ways, and the argument over it turns partly on this verse. At-Tabari reports that most readers of Madinah and Basrah read idh adbara, and some readers of Makkah and Kufah idha dabara. Al-Qurtubi names Nafi', Hamzah and Hafs for idh adbara, the form in the Arabic shown with these verses, and the rest for idha dabara. At-Tabari judges both to be well-known readings, sound in meaning: whichever of them a reciter follows, he is right.",
            "bn": "এর আগের আয়াত ৭৪:৩৩ দুইভাবে পড়া হয়। আর সেই মতভেদের যুক্তি অনেকটা এই আয়াতের উপর এসে দাঁড়ায়। তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী পড়েছেন ইয আদবারা, আর মক্কা ও কূফার কিছু কারী পড়েছেন ইযা দাবারা। কুরতুবী নাম ধরে বলেন, নাফি', হামযা ও হাফস পড়েছেন ইয আদবারা। এখানে আয়াতের যে আরবি পাঠ দেখানো হয়েছে, তা এই রূপেই। বাকিরা পড়েছেন ইযা দাবারা। তাবারীর রায়: দুটোই সুপরিচিত কিরাআত, দুটোর অর্থই সঠিক। কারী যেটাই পড়ুন, তিনি ঠিক পড়েছেন।"
          },
          {
            "en": "On the meaning, at-Tabari holds that dabara and adbara are two forms with one sense. He cites the Arab saying qabbaha Allahu ma qabila minhu wa ma dabara, and notes that the exegetes drew no distinction between the two readings when explaining them. Al-Qurtubi gives the same view from al-Farra' and al-Akhfash. A dissent comes from Qutrub, reported by both al-Qurtubi and al-Baghawi: dabara means came behind, as the Arabs say dabarani fulan, he came after me. Al-Baghawi explains that the night comes behind the day.",
            "bn": "অর্থের দিক থেকে তাবারীর মত, দাবারা আর আদবারা একই অর্থের দুই রূপ। প্রমাণ হিসেবে তিনি আরবদের একটি প্রচলিত কথা আনেন: কাব্বাহাল্লাহু মা কাবিলা মিনহু ওয়া মা দাবারা। সঙ্গে বলেন, তাফসীরকারেরা ব্যাখ্যা করার সময় দুই কিরাআতের মধ্যে কোনো পার্থক্য করেননি। কুরতুবী একই মত আনেন ফাররা' ও আখফাশ থেকে। ভিন্নমত আসে কুতরুব থেকে, যা কুরতুবী ও বাগাভী দুজনেই উল্লেখ করেন। তাঁর মতে দাবারা মানে পেছন পেছন এল। আরবরা বলে দাবারানী ফুলান, অমুক আমার পেছনে এল। বাগাভী বুঝিয়ে বলেন, রাত তো দিনের পেছন পেছনই আসে।"
          },
          {
            "en": "Here 74:34 enters the case. Al-Baghawi says the others read idha dabara because it agrees better with what follows, wa-s-subhi idha asfara, and because beside the oaths of the Qur'an one finds idha, never idh. Al-Qurtubi reports the same reasoning as Abu 'Ubayd's, who chose idha because it fits better with the words that follow. At-Tabari does not raise the parallel at all. He kept both readings as sound, so the morning's idha remains a support for one reading rather than a verdict against the other.",
            "bn": "এখানেই ৭৪:৩৪ আয়াত আলোচনায় ঢুকে পড়ে। বাগাভী বলেন, অন্যরা ইযা দাবারা পড়েছেন, কারণ তা পরের আয়াত ওয়াস-সুবহি ইযা আসফারা-র সঙ্গে বেশি মেলে। আরেকটি কারণ, কুরআনে কসমের পাশে ইযা আসে, ইয কখনো আসে না। কুরতুবী একই যুক্তি উল্লেখ করেন আবু উবাইদের নামে। পরের শব্দগুলোর সঙ্গে বেশি মেলে বলে তিনি ইযা বেছে নিয়েছিলেন। তাবারী কিন্তু এই মিলের প্রসঙ্গই তোলেননি। দুটো কিরাআতকেই তিনি সঠিক রেখেছেন। তাই এ আয়াতের ইযা একটি কিরাআতের পক্ষে সমর্থন মাত্র, অন্যটির বিরুদ্ধে রায় নয়।"
          },
          {
            "en": "The glosses on the night itself differ a little. Qatada, in at-Tabari, says idh adbara means when it turned away, and Ibn Kathir's Arabic says the same in one word, walla. A narration from Ibn 'Abbas in at-Tabari says instead that its dabur is its growing dark. Al-Qurtubi adds a report from Mujahid: he asked Ibn 'Abbas about wal-layli idha dabara, and Ibn 'Abbas kept silent until the night had turned, then said, Mujahid, this is when the night dabara.",
            "bn": "রাতের ব্যাখ্যাতেও সামান্য পার্থক্য আছে। তাবারীর বর্ণনায় কাতাদা বলেন, ইয আদবারা মানে যখন তা মুখ ফিরিয়ে চলে গেল। ইবন কাসীরের আরবি তাফসীর একই কথা বলে এক শব্দে: ওয়াল্লা। অন্যদিকে তাবারীতেই ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আছে, রাতের দুবূর মানে তার অন্ধকার ঘনিয়ে আসা। কুরতুবী মুজাহিদের একটি বর্ণনাও আনেন। তিনি ইবন আব্বাস (রাঃ)-কে ওয়াল-লাইলি ইযা দাবারা সম্পর্কে জিজ্ঞেস করেছিলেন। ইবন আব্বাস চুপ করে রইলেন। রাত যখন পেরিয়ে গেল, তখন বললেন: মুজাহিদ, এটাই সেই সময়, যখন রাত দাবারা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Swearing Secures",
          "bn": "কসমের পরের ঘোষণা"
        },
        "p": [
          {
            "en": "Al-Qurtubi names 74:35 as the answer of the oath, jawab al-qasam: indeed this Fire is one of the kubar, the great calamities. As-Sa'di says the same in his own terms: what is sworn upon is innaha, it, meaning the Fire, one of the momentous things. At-Tabari and the Muyassar also take it to be the Fire, and Ibn Kathir names Ibn 'Abbas, Mujahid, Qatada and ad-Dahhak for that view. Al-Qurtubi also records a report from Ibn 'Abbas that it is their denial of Muhammad ﷺ, and an unattributed view that it is the rising of the Hour.",
            "bn": "কুরতুবী ৭৪:৩৫ আয়াতকে কসমের জবাব বলেছেন, জাওয়াবুল কাসাম: নিশ্চয়ই এই আগুন কুবারের একটি, অর্থাৎ ভয়াবহ বিপদগুলোর একটি। সা'দী নিজের ভাষায় একই কথা বলেন: যার উপর কসম, তা হলো ইন্নাহা। এখানে 'তা' মানে আগুন, যা গুরুতর বিষয়গুলোর একটি। তাবারী ও মুয়াসসারও একে আগুন বলেই ধরেছেন। ইবন কাসীর এ মতের পক্ষে নাম দেন ইবন আব্বাস, মুজাহিদ, কাতাদা ও দাহহাকের। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনাও আনেন: 'তা' মানে মুহাম্মাদ ﷺ-কে তাদের মিথ্যা বলা। আর কারও নাম ছাড়া একটি মত আনেন যে, এর অর্থ কিয়ামতের সংঘটন।"
          },
          {
            "en": "So al-Qurtubi gives two ways of seeing what the morning oath serves. On 74:32 he says that after the rebuttal Allah swore upon it, by the moon and what follows; on 74:35 he calls that verse the answer. The two fit together: the oaths confirm that the boast was empty and that what was warned of is real and great. What the Fire is like belongs to the verses that describe it, not to this one. And this verse answers one boast in its own setting; it licenses nothing against any living person or community.",
            "bn": "তাহলে প্রভাতের কসম কোন কাজে এসেছে, তা দেখার দুটি পথ কুরতুবী দেখিয়েছেন। ৭৪:৩২ আয়াতে তিনি বলেন, খণ্ডনের পর আল্লাহ এর উপর কসম করেছেন চাঁদ ও তার পরের জিনিসগুলোর। আর ৭৪:৩৫ আয়াতে তিনি সেই আয়াতকে বলেন কসমের জবাব। দুটো একসঙ্গেই চলে। কসমগুলো নিশ্চিত করে যে দম্ভটা ছিল ফাঁপা, আর যে বিষয়ে সতর্ক করা হলো তা সত্য ও ভয়াবহ। আগুনের বিবরণ তার নিজের আয়াতগুলোর কাজ, এ আয়াতের নয়। আর এ আয়াত নিজের প্রেক্ষাপটে একজনের দম্ভের জবাব দিয়েছে। আজকের কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs Folded Into an Oath",
          "bn": "কসমের ভাঁজে নিদর্শন"
        },
        "p": [
          {
            "en": "Why swear by these three? Of the commentaries fetched for this verse, only as-Sa'di gives a reason. Allah swore by the moon, by the night as it turns, and by the day as it brightens, he says, because the things named contain great signs of Allah, pointing to the perfection of His power and His wisdom, the breadth of His authority, the reach of His mercy and the compass of His knowledge. On his reading the things sworn by are themselves evidence: they already testify to Him who swears by them.",
            "bn": "এই তিনটির কসম কেন? এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার মধ্যে কারণ বলেছেন শুধু সা'দী। তিনি বলেন, আল্লাহ চাঁদের কসম করেছেন, ফিরে যাওয়া রাতের কসম করেছেন, উজ্জ্বল হয়ে ওঠা দিনের কসম করেছেন, কারণ এগুলোর মধ্যে আল্লাহর বড় বড় নিদর্শন আছে। সেই নিদর্শনগুলো তাঁর পূর্ণ কুদরত ও হিকমতের দিকে ইশারা করে, তাঁর ক্ষমতার বিস্তার, তাঁর রহমতের ব্যাপ্তি আর তাঁর জ্ঞানের সর্বব্যাপিতার দিকে। তাঁর পাঠে যেগুলোর কসম করা হলো, সেগুলো নিজেরাই প্রমাণ। যিনি কসম করছেন, তাঁর পক্ষে ওরা আগে থেকেই সাক্ষী।"
          },
          {
            "en": "As-Sa'di also says why the warning is given. Having named the Fire as one of the momentous things, he goes on: so when We have informed you of it, and you are on clear sight, basirah, about its matter, then whoever wills goes forward. What follows here is this article's own reflection, not a commentator's claim. The glosses above make the morning an hour of shining, uncovering and becoming clear, and the warning sworn by it is meant to leave people seeing clearly. An oath by an uncovering suits a warning meant to uncover.",
            "bn": "সতর্কবাণী কেন দেওয়া হলো, তাও সা'দী বলেন। আগুনকে গুরুতর বিষয়গুলোর একটি বলার পর তিনি লেখেন: আমি যখন তোমাদের তা জানিয়ে দিলাম আর এর ব্যাপারে তোমরা বাসীরাহ বা পরিষ্কার দৃষ্টির উপর আছ, তখন যার ইচ্ছা সে সামনে এগোবে। এরপর যা আসছে, তা এই প্রবন্ধের নিজস্ব ভাবনা, কোনো মুফাসসিরের দাবি নয়। উপরের ব্যাখ্যাগুলোয় ভোর মানে আলো ছড়ানো, ঢাকনা সরে যাওয়া আর সব স্পষ্ট হওয়ার সময়। আর এর কসম খেয়ে যে সতর্কবাণী এল, তার লক্ষ্যও মানুষকে পরিষ্কার দেখানো। উন্মোচনের কসম তাই উন্মোচন করতে আসা সতর্কবাণীর সঙ্গে বেশ মানানসই।"
          }
        ]
      },
      {
        "h": {
          "en": "Isfar in the Dawn Prayer",
          "bn": "ফজরের নামাযে ইসফার"
        },
        "p": [
          {
            "en": "Al-Qurtubi reaches for a further use of the word, and it leads to the dawn prayer: in the hadith, asfiru bil-fajr, fa-innahu a'zamu lil-ajr. At-Tirmidhi records it (154) from Rafi' ibn Khadij, who said: I heard the Messenger of Allah ﷺ saying, Perform Fajr at al-isfar, for indeed its reward is greater. At-Tirmidhi grades it hasan sahih. The hadith is not about this verse, and no tafsir fetched for 74:34 attaches any hadith to the verse itself; al-Qurtubi cites it only to show the word in use.",
            "bn": "শব্দটির আরেকটি ব্যবহার কুরতুবী সামনে আনেন, আর তা নিয়ে যায় ফজরের নামাযে। হাদীসে আছে: আসফিরূ বিল-ফাজরি, ফাইন্নাহু আ'যামু লিল-আজর। তিরমিযী (১৫৪) হাদীসটি বর্ণনা করেছেন রাফি' ইবন খাদীজ (রাঃ) থেকে। তিনি বলেন, আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি: ইসফারের সময় ফজর আদায় করো, কারণ এতে সওয়াব বেশি। তিরমিযী একে হাসান সহীহ বলেছেন। হাদীসটি এ আয়াত নিয়ে নয়। ৭৪:৩৪ আয়াতের জন্য দেখা কোনো তাফসীর আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি। কুরতুবী এটি এনেছেন শুধু শব্দটির ব্যবহার দেখাতে।"
          },
          {
            "en": "What isfar asks of the worshipper is a question at-Tirmidhi himself leaves with two answers. He reports that several of the Companions and their successors held to praying Fajr in the brightening, and that Sufyan ath-Thawri said so; while ash-Shafi'i, Ahmad and Ishaq said that isfar means the dawn has become clear beyond doubt, and did not take it to mean delaying the prayer. Al-Qurtubi likewise gives two glosses: pray Fajr in the brightness, or lengthen it until the brightening. This article takes no side; for practice, follow the scholars you trust.",
            "bn": "ইসফার নামাযীর কাছে কী চায়, এ প্রশ্নে তিরমিযী নিজেই দুটি উত্তর রেখে গেছেন। তিনি জানান, সাহাবী ও তাবিঈদের একাধিক জন আলো ফোটার পর ফজর পড়ার মত রাখতেন, আর সুফইয়ান সাওরীও তা-ই বলতেন। অন্যদিকে শাফিঈ, আহমাদ ও ইসহাক বলেছেন, ইসফার মানে ভোর এমনভাবে স্পষ্ট হওয়া যে তাতে আর সন্দেহ থাকে না। তাঁরা একে নামায পিছিয়ে দেওয়ার অর্থে নেননি। কুরতুবীও দুটি ব্যাখ্যা দেন: আলো ফুটলে ফজর পড়ো, অথবা নামায লম্বা করে ইসফার পর্যন্ত নিয়ে যাও। এ প্রবন্ধ কোনো পক্ষ নিচ্ছে না। আমলের জন্য আপনার আস্থার আলেমদের অনুসরণ করুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Dawn, a Small Reminder",
          "bn": "প্রতিটি ভোর এক ছোট স্মরণ"
        },
        "p": [
          {
            "en": "The verses that follow call the Fire a warning to humankind, for whoever among you wills to go forward or to stay behind. The Muyassar explains going forward as drawing near to the Lord by acts of obedience, and staying behind as lagging through sins. As-Sa'di says going forward is doing what brings a person near to his Lord and His pleasure, and staying behind is turning from what Allah loves to acts of disobedience. The morning oath stands just before that choice: first the night turns and the day grows bright, then the warning, then the open question of which way each person will walk.",
            "bn": "পরের আয়াতগুলো আগুনকে বলে মানুষের জন্য সতর্কবাণী, তোমাদের মধ্যে যে সামনে এগোতে চায় কিংবা পিছিয়ে থাকতে চায়, তার জন্য। মুয়াসসারের ব্যাখ্যায় সামনে এগোনো মানে আনুগত্যের আমল দিয়ে রবের নিকটবর্তী হওয়া, আর পিছিয়ে থাকা মানে গুনাহের কারণে পেছনে পড়ে যাওয়া। সা'দী বলেন, এগোনো মানে এমন আমল করা যা বান্দাকে রবের ও তাঁর সন্তুষ্টির কাছে নিয়ে যায়। আর পিছিয়ে থাকা মানে আল্লাহ যা ভালোবাসেন তা ছেড়ে নাফরমানিতে লেগে যাওয়া। প্রভাতের কসম ঠিক সেই বাছাইয়ের আগে দাঁড়িয়ে। আগে রাত ফিরে যায়, দিন উজ্জ্বল হয়। তারপর সতর্কবাণী। তারপর খোলা প্রশ্ন: কে কোন পথে হাঁটবে।"
          },
          {
            "en": "This article's own closing thought: the morning sworn by here is not rare. It comes every day, to everyone who reads the verse, and whoever rises for Fajr meets it in the hours around that prayer. Each such morning can be heard as a small repetition of the oath: the night does turn, and what it hid is made plain. The question the verse leaves is not whether the light will come. It is what the light will find each of us doing when it does, and which way we will have chosen to walk.",
            "bn": "শেষে এই প্রবন্ধের নিজস্ব একটি ভাবনা। এখানে যে ভোরের কসম, তা দুর্লভ কিছু নয়। আয়াতটি যে পড়ে, তার কাছে রোজই সে আসে। আর যে ফজরের জন্য ওঠে, নামাযের আগে-পরের সময়টায় তার সঙ্গে দেখা হয়ে যায়। এমন প্রতিটি সকালকে কসমের ছোট্ট এক পুনরাবৃত্তি হিসেবে শোনা যায়: রাত সত্যিই ফিরে যায়, আর সে যা ঢেকে রেখেছিল তা স্পষ্ট হয়ে ওঠে। আয়াত যে প্রশ্ন রেখে যায়, তা আলো আসবে কি না, সে প্রশ্ন নয়। প্রশ্ন হলো, আলো এসে আমাদের প্রত্যেককে কী করতে দেখবে, আর আমরা কোন পথ বেছে নিয়েছি।"
          }
        ]
      }
    ]
  },
  "74:36": {
    "sections": [
      {
        "h": {
          "en": "Two Words, No Named Warner",
          "bn": "দুই শব্দ, সতর্ককারীর নাম নেই"
        },
        "p": [
          {
            "en": "Nadhiran lil-bashar: a warning to humankind. The verse is two Arabic words, and it leans on the sentence before it. After the oaths of 74:32 to 74:34, 74:35 states what was sworn to: innaha la-ihda l-kubar, it is one of the greatest things. At-Tabari, commenting on that verse, takes the 'it' as Jahannam and cites Mujahid, Abu Razin, Ibn Zayd, Qatada, ad-Dahhak and Ibn 'Abbas for it, glossing al-kubar as the momentous matters. Then he paraphrases the next two words in one line: the Fire is one of the greatest things, a warning to the children of Adam.",
            "bn": "নাযীরাল লিল-বাশার: মানুষের জন্য সতর্কবাণী। আরবিতে আয়াতটি মাত্র দুই শব্দের, আর তা ভর দিয়ে আছে আগের বাক্যের উপর। ৭৪:৩২ থেকে ৭৪:৩৪ আয়াতের শপথগুলোর পর ৭৪:৩৫ আয়াত বলে দেয় কীসের উপর শপথ: ইন্নাহা লা-ইহদাল কুবার, নিশ্চয়ই তা সবচেয়ে বড় বিষয়গুলোর একটি। তাবারী ওই আয়াতের ব্যাখ্যায় 'তা' বলতে জাহান্নাম বুঝিয়েছেন, আর এর পক্ষে মুজাহিদ, আবূ রাযীন, ইবন যায়দ, কাতাদা, যাহহাক ও ইবন আব্বাসের উক্তি এনেছেন। আল-কুবারের অর্থ করেছেন গুরুতর বিষয়সমূহ। তারপর পরের দুটি শব্দের ভাবার্থ এক লাইনে দিয়েছেন: আগুন সবচেয়ে বড় বিষয়গুলোর একটি, আদমসন্তানদের জন্য সতর্কবাণী।"
          },
          {
            "en": "Yet the two words name no subject. Nadhir, a warner, stands indefinite and in the accusative, and nothing in the verse says who or what the warner is. At-Tabari opens his comment on the verse itself with exactly that question: the people of interpretation differed over its meaning, and over what is being described by it. The answers he and the others give reach back across the passage: to the Fire, to Allah, to the opening command of the surah, and to the Qur'an. This article sets those answers side by side, then follows the warning into 74:37, where it meets a choice.",
            "bn": "অথচ এই দুই শব্দে কর্তার নাম নেই। নাযীর মানে সতর্ককারী। শব্দটি অনির্দিষ্ট, কর্মকারকের রূপে, আর আয়াতে কোথাও বলা নেই সতর্ককারী কে বা কী। তাবারী এ আয়াতের আলোচনা শুরুই করেছেন এই প্রশ্ন দিয়ে: এর অর্থ নিয়ে, আর এখানে কোন জিনিসের বিশেষণ দেওয়া হচ্ছে তা নিয়ে, ব্যাখ্যাকারীরা মতভেদ করেছেন। তাঁর ও অন্যদের দেওয়া উত্তরগুলো পুরো অংশ জুড়ে পেছনে ফিরে যায়। কেউ ফেরেন আগুনের কাছে, কেউ আল্লাহর কাছে, কেউ সূরার শুরুর আদেশে, কেউ কুরআনের কাছে। এ লেখা উত্তরগুলো পাশাপাশি রাখবে, তারপর সতর্কবাণীর পিছু নিয়ে যাবে ৭৪:৩৭ আয়াতে, যেখানে তা গিয়ে মেলে একটি বাছাইয়ের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fire as Its Own Warning",
          "bn": "আগুন নিজেই সতর্কবাণী"
        },
        "p": [
          {
            "en": "The first answer makes the Fire the warner. At-Tabari reports it as the view of those who said the word describes the pronoun in innaha: the Fire is the warning. Al-Baghawi opens with it: the Fire, a warning to humankind. The Muyassar paraphrases the pair of verses in the same direction: the Fire is one of the enormities, as a warning and a frightening for people. Al-Qurtubi gives the reading through az-Zajjaj: this Fire that has been described is a warning to humankind, and the word is a hal, a description of state, attached to the pronoun in innaha.",
            "bn": "প্রথম উত্তরে সতর্ককারী আগুন নিজেই। তাবারী এটিকে তাঁদের মত বলে উল্লেখ করেছেন, যাঁরা বলেন শব্দটি ইন্নাহা-র সর্বনামের বিশেষণ, অর্থাৎ আগুনই সেই সতর্কবাণী। বাগাভী এ মত দিয়েই শুরু করেন: আগুন, মানুষের জন্য সতর্কবাণী। মুয়াসসারও দুই আয়াতের ভাবার্থ একই দিকে নিয়ে যায়: আগুন ভয়াবহ বিষয়গুলোর একটি, মানুষকে সতর্ক করা আর ভয় দেখানোর জন্য। কুরতুবী মতটি এনেছেন যাজ্জাজের সূত্রে: যে আগুনের বর্ণনা দেওয়া হলো, তা মানুষের জন্য সতর্কবাণী। তাঁর মতে শব্দটি হাল, অর্থাৎ অবস্থাবাচক, আর তা যুক্ত ইন্নাহা-র সর্বনামের সঙ্গে।"
          },
          {
            "en": "For this reading at-Tabari brings a line of al-Hasan through Qatada, which al-Qurtubi and al-Baghawi also carry: 'By Allah, people were never warned of anything more calamitous than it.' At-Tabari's report adds a second wording joined by 'or', 'or of a calamity more calamitous than it'. Al-Qurtubi's version has 'creatures' where at-Tabari's has 'people', and al-Baghawi's makes Allah the one who never warned of anything worse. The point survives all three: of everything humankind has been warned about, nothing exceeds this.",
            "bn": "এ মতের পক্ষে তাবারী কাতাদার সূত্রে হাসানের একটি উক্তি এনেছেন, যা কুরতুবী ও বাগাভীতেও আছে: 'আল্লাহর কসম, মানুষকে এর চেয়ে ভয়ংকর কোনো কিছুর ব্যাপারে কখনো সতর্ক করা হয়নি।' তাবারীর বর্ণনায় 'অথবা' দিয়ে আরেকটি শব্দরূপও জুড়ে আছে: 'অথবা এর চেয়ে ভয়ংকর কোনো বিপদের ব্যাপারে।' কুরতুবীর পাঠে 'মানুষ'-এর জায়গায় আছে 'সৃষ্টিজগৎ'। বাগাভীর পাঠে সতর্ককারী স্বয়ং আল্লাহ: এর চেয়ে ভয়ংকর কিছুর ব্যাপারে আল্লাহ কখনো সতর্ক করেননি। তিনটি পাঠেই মূল কথা এক। মানুষকে যত কিছুর ব্যাপারে সাবধান করা হয়েছে, তার কোনোটিই এর চেয়ে বড় নয়।"
          },
          {
            "en": "One paragraph of grammar is needed, because nadhir is masculine and the Fire is feminine. Al-Qurtubi reports al-Khalil: nadhir is a verbal noun like nakir, and so it can describe a feminine. He adds that the masculine fits because the sense is punishment, or because it means 'possessed of warning', as Arabic says imra'atun taliq for a divorced woman. At-Tabari and al-Baghawi explain the accusative: ihda l-kubar is definite and nadhir indefinite, so it is set apart from it, 'ala l-qat'. Al-Qurtubi also records that Ibn Abi 'Abla read nadhirun, in the nominative, with 'it is' understood.",
            "bn": "এখানে ব্যাকরণের একটি অনুচ্ছেদ দরকার, কারণ নাযীর পুংলিঙ্গ শব্দ আর আগুন আরবিতে স্ত্রীলিঙ্গ। কুরতুবী খলীলের মত উল্লেখ করেন: নাযীর হলো নাকীরের মতো একটি মাসদার, তাই তা স্ত্রীলিঙ্গেরও বিশেষণ হতে পারে। তিনি আরও বলেন, পুংলিঙ্গ মানানসই কারণ এর ভেতরের অর্থ শাস্তি। অথবা এর অর্থ 'সতর্কতার অধিকারী', যেমন আরবরা তালাকপ্রাপ্তা নারীকে বলে ইমরাআতুন তালিক। শব্দটি কেন নসব অবস্থায়, তা ব্যাখ্যা করেছেন তাবারী ও বাগাভী: ইহদাল কুবার নির্দিষ্ট, আর নাযীর অনির্দিষ্ট, তাই শব্দটি আগেরটি থেকে আলাদা হয়ে দাঁড়িয়েছে, আলাল কাত'। কুরতুবী আরও জানান, ইবন আবী আবলা পড়েছেন নাযীরুন, রফা অবস্থায়, 'তা' শব্দটি উহ্য ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warner Speaking of Himself",
          "bn": "নিজের কথা বলছেন যে সতর্ককারী"
        },
        "p": [
          {
            "en": "The second answer, in at-Tabari's words, is that this describes Allah: His own report about Himself that He is a warner to His creation. He gives it through Abu Razin, on a chain from Abu as-Sa'ib through Abu Mu'awiya and Isma'il. On innaha la-ihda l-kubar Abu Razin said: Jahannam. On nadhiran lil-bashar he said: Allah is saying, I am a warner to you from it, so fear it. This is Abu Razin's account of what the verse itself means, not a separate report of divine speech. Al-Qurtubi carries the same line through Abu Mu'awiya ad-Darir, and al-Baghawi cites Abu Razin too.",
            "bn": "দ্বিতীয় উত্তর, তাবারীর ভাষায়, এ হলো আল্লাহর বিশেষণ। আল্লাহ নিজের সম্পর্কে খবর দিচ্ছেন যে তিনি তাঁর সৃষ্টির জন্য সতর্ককারী। তাবারী মতটি এনেছেন আবূ রাযীনের সূত্রে, আবুস সায়িব থেকে আবূ মুআবিয়া ও ইসমাঈল হয়ে আসা সনদে। ইন্নাহা লা-ইহদাল কুবার সম্পর্কে আবূ রাযীন বলেছেন: জাহান্নাম। আর নাযীরাল লিল-বাশার সম্পর্কে বলেছেন: আল্লাহ বলছেন, আমি তোমাদেরকে এ থেকে সতর্ক করছি, অতএব এ থেকে বাঁচো। মনে রাখা দরকার, এ আবূ রাযীনের নিজের ব্যাখ্যা, আয়াতটির অর্থ কী তা নিয়ে। আল্লাহর বাণী হিসেবে আলাদা কোনো বর্ণনা নয়। কুরতুবীও একই কথা এনেছেন আবূ মুআবিয়া আদ-দারীরের সূত্রে, আর বাগাভীও আবূ রাযীনের নাম নিয়েছেন।"
          },
          {
            "en": "On this reading the word must attach to something earlier, and the commentators look back past the oaths. At-Tabari reads it with 74:31: We made the keepers of the Fire only angels, as a warning to humankind, meaning indhar, a warning given to them, just as kayfa nadhir in 67:17 means how My warning was. He also allows a second shape: it is one of the greatest things, and We made it so, as a warning. Al-Qurtubi gives the first of these, and adds a view that attaches the word to huwa, He, in the clause of 74:31 that says none knows the hosts of your Lord but He.",
            "bn": "এ পাঠে শব্দটিকে আগের কোনো কিছুর সঙ্গে যুক্ত হতে হয়, তাই তাফসীরকারেরা শপথগুলো পেরিয়ে আরও পেছনে তাকান। তাবারী একে মিলিয়ে পড়েন ৭৪:৩১ আয়াতের সঙ্গে: আমি জাহান্নামের রক্ষী বানিয়েছি কেবল ফেরেশতাদের, মানুষের জন্য সতর্কবাণী হিসেবে। এখানে নাযীর মানে ইনযার, তাদের প্রতি সতর্ক করা। যেমন ৬৭:১৭ আয়াতে কাইফা নাযীর মানে আমার সতর্কবাণী কেমন ছিল। তিনি আরেকটি গঠনও সম্ভব বলেন: তা সবচেয়ে বড় বিষয়গুলোর একটি, আর আমি তাকে এমন বানিয়েছি সতর্কবাণী হিসেবে। কুরতুবী প্রথম গঠনটি এনেছেন। সঙ্গে আরেকটি মত যোগ করেছেন, যাতে শব্দটি যুক্ত হয় ৭৪:৩১ আয়াতের সেই অংশের হুয়া, অর্থাৎ 'তিনি'-র সঙ্গে, যেখানে বলা হয়েছে তোমার রবের বাহিনী তিনি ছাড়া কেউ জানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Back to Arise and Warn",
          "bn": "উঠুন ও সতর্ক করুন-এ ফেরা"
        },
        "p": [
          {
            "en": "The third answer makes the warner the Prophet ﷺ, and ties the verse to the surah's second verse, qum fa-andhir, arise and warn (74:2). At-Tabari states it: the word is a hal from the command qum, and the sense is, arise as a warner to humankind, and warn. He gives it from Ibn Zayd, who said al-bashar means the creation, the children of Adam. Ibn Zayd was then asked: is Muhammad the warner? He answered: yes, he warns them. Al-Baghawi names this as Ibn Zayd's meaning: O you wrapped in your cloak, arise as a warner to humankind.",
            "bn": "তৃতীয় উত্তরে সতর্ককারী নবী ﷺ। এ মত আয়াতটিকে জুড়ে দেয় সূরার দ্বিতীয় আয়াতের সঙ্গে: কুম ফাআনযির, উঠুন আর সতর্ক করুন (৭৪:২)। তাবারী মতটি এভাবে বলেন: শব্দটি কুম আদেশ থেকে হাল, অর্থাৎ উঠুন মানুষের জন্য সতর্ককারী হয়ে, আর সতর্ক করুন। তিনি এটি এনেছেন ইবন যায়দের কাছ থেকে। ইবন যায়দ বলেছেন, আল-বাশার মানে সৃষ্টি, আদমসন্তানেরা। তাঁকে তখন জিজ্ঞেস করা হলো: মুহাম্মাদ কি সেই সতর্ককারী? তিনি বললেন: হ্যাঁ, তিনি তাদের সতর্ক করেন। বাগাভীও এটিকে ইবন যায়দের মত বলে উল্লেখ করেছেন: হে চাদরাবৃত, উঠুন মানুষের জন্য সতর্ককারী হয়ে।"
          },
          {
            "en": "Al-Qurtubi names more voices for it, and some against. Abu 'Ali al-Farisi held it with Ibn Zayd, and it is reported from Ibn 'Abbas. But al-Farra' rejected it, and Ibn al-Anbari, after quoting some commentators who read 'O you wrapped, arise as a warner to humankind', called that ugly, because the speech between the two places has grown long. Al-Qurtubi also reports al-Farra' allowing nadhir to mean indhar, warning, as in 67:17. On that view, al-Qurtubi says, the word still reaches back to the opening of the surah: arise and warn, a warning.",
            "bn": "কুরতুবী এ মতের পক্ষে আরও কয়েকজনের নাম বলেছেন, বিপক্ষেও কয়েকজনের। ইবন যায়দের সঙ্গে আবূ আলী আল-ফারিসীও এ মত রাখতেন, আর ইবন আব্বাস থেকেও তা বর্ণিত আছে। তবে ফাররা এটি প্রত্যাখ্যান করেছেন। ইবনুল আনবারী কিছু তাফসীরকারের পাঠ উদ্ধৃত করেছেন, 'হে চাদরাবৃত, উঠুন মানুষের জন্য সতর্ককারী হয়ে'। তারপর বলেছেন, এ পাঠ কুৎসিত, কারণ দুই জায়গার মাঝে কথা অনেক দীর্ঘ হয়ে গেছে। কুরতুবী আরও জানান, ফাররার মতে নাযীর অর্থ ইনযার, অর্থাৎ সতর্ক করা, যেমন ৬৭:১৭ আয়াতে। কুরতুবী বলেন, এ মতেও শব্দটি গিয়ে মেলে সূরার শুরুর সঙ্গে: উঠুন আর সতর্ক করুন, পূর্ণ সতর্কতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Warners, No Verdict",
          "bn": "চার সতর্ককারী, রায় নেই"
        },
        "p": [
          {
            "en": "A fourth answer, which al-Qurtubi gives under 'it is said', makes the warner the Qur'an, because of the promise and the threat it contains. He also records that some take the word as governed by a verb left unstated. So the commentators offer four warners for two words: the Fire, Allah, the Prophet ﷺ and the Qur'an. At-Tabari sets out three of them with their chains. His own paraphrase under 74:35 runs with the Fire, but on this verse the text fetched lays out the three views and states no preference between them.",
            "bn": "চতুর্থ উত্তর কুরতুবী এনেছেন 'বলা হয়' কথাটি দিয়ে: সতর্ককারী হলো কুরআন, কারণ এতে আছে প্রতিশ্রুতি আর শাস্তির হুঁশিয়ারি। তিনি আরও জানান, কেউ কেউ শব্দটিকে একটি উহ্য ক্রিয়ার কর্ম ধরেছেন। তাহলে দুই শব্দের জন্য তাফসীরকারেরা চারজন সতর্ককারীর কথা বলছেন: আগুন, আল্লাহ, নবী ﷺ আর কুরআন। এর মধ্যে তিনটি মত তাবারী সনদসহ সাজিয়েছেন। ৭৪:৩৫ আয়াতের নিচে তাঁর নিজের ভাবার্থ আগুনের পথ ধরে চলে। তবে এ আয়াতের যে পাঠ হাতে আছে, তাতে তিনি তিনটি মত সাজিয়ে রেখেছেন, কোনোটিকে প্রাধান্য দেননি।"
          },
          {
            "en": "The readings differ over where the warning comes from, not over whether a warning has been given. The commentators tie three of them to wording elsewhere: the Prophet ﷺ is told to warn in 74:2, Allah speaks of nadhir, His warning, in 67:17, and the Fire is called one of the greatest things one verse earlier, in 74:35. Which of these the grammar of 74:36 intends is a question the sources leave open, with named scholars on more than one side, and this article leaves it open with them. What none of them doubts is that the warning has been given.",
            "bn": "মতগুলোর পার্থক্য সতর্কবাণী কোথা থেকে আসছে তা নিয়ে। সতর্কবাণী যে দেওয়া হয়েছে, তা নিয়ে কোনো দ্বিমত নেই। তিনটি মতকে তাফসীরকারেরা কুরআনের অন্য জায়গার শব্দের সঙ্গে মিলিয়েছেন। ৭৪:২ আয়াতে নবী ﷺ-কে সতর্ক করার আদেশ দেওয়া হয়েছে। ৬৭:১৭ আয়াতে আল্লাহ নাযীর বলেছেন নিজের সতর্কবাণী বোঝাতে। আর ঠিক আগের আয়াত, ৭৪:৩৫-এ আগুনকে বলা হয়েছে সবচেয়ে বড় বিষয়গুলোর একটি। ৭৪:৩৬ আয়াতের ব্যাকরণ এর কোনটি বোঝায়, সে প্রশ্ন সূত্রগুলো খোলা রেখেছে, একাধিক পক্ষেই পরিচিত আলিমদের নাম আছে। এ লেখাও প্রশ্নটি খোলাই রাখছে। কারও মনে সংশয় নেই কেবল এক বিষয়ে: সতর্কবাণী দেওয়া হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Child of Adam Addressed",
          "bn": "প্রত্যেক আদমসন্তানকে সম্বোধন"
        },
        "p": [
          {
            "en": "Lil-bashar, to humankind, is the one part of the verse nobody disputes. At-Tabari glosses it as the children of Adam; Ibn Zayd, in his report, as the creation, the children of Adam; the Muyassar simply as people. The same phrase closes 74:31, wa ma hiya illa dhikra lil-bashar, it is nothing but a reminder to humankind, so the passage twice addresses its account of the Fire to all people. No one stands outside the address. The verse names a warning, not a list of the warned, and it licenses no one to point it at anyone but himself.",
            "bn": "লিল-বাশার, মানুষের জন্য: আয়াতের এই অংশ নিয়ে কারও দ্বিমত নেই। তাবারী এর অর্থ করেছেন আদমসন্তানেরা। ইবন যায়দ তাঁর বর্ণনায় বলেছেন সৃষ্টি, আদমসন্তানেরা। মুয়াসসার সোজা বলেছে মানুষ। একই শব্দবন্ধ দিয়ে শেষ হয়েছে ৭৪:৩১ আয়াতও: ওয়া মা হিয়া ইল্লা যিকরা লিল-বাশার, এ তো মানুষের জন্য উপদেশ ছাড়া কিছু নয়। ফলে এ অংশ আগুনের বর্ণনাকে দুবার পাঠিয়েছে সব মানুষের ঠিকানায়। এ সম্বোধনের বাইরে কেউ নেই। আয়াত একটি সতর্কবাণীর কথা বলে, কারা সতর্ক হলো তার তালিকা দেয় না। নিজেকে ছাড়া অন্য কারও দিকে এ সতর্কবাণী তাক করার অনুমতিও কাউকে দেয় না।"
          },
          {
            "en": "The next verse then narrows the warning, not by people but by will: li-man sha'a minkum an yataqaddama aw yata'akhkhar, to whoever among you wills to go forward or to stay behind (74:37). Ibn Kathir carries the warning straight into it: for whoever wills to accept the warning and be guided to the truth, or to hold back from it, turn his back and reject it. As-Sa'di bridges 74:35 and 74:37: once We have told you of it, and you see its matter clearly, whoever wills draws near to his Lord by deeds, or lags behind into sin.",
            "bn": "পরের আয়াত সতর্কবাণীর পরিধি সরু করে আনে, মানুষের দল দিয়ে নয়, ইচ্ছা দিয়ে: লিমান শাআ মিনকুম আন ইয়াতাকাদ্দামা আও ইয়াতাআখখার, তোমাদের মধ্যে যে এগিয়ে যেতে চায় অথবা পেছনে পড়ে থাকতে চায় (৭৪:৩৭)। ইবন কাসীর সতর্কবাণীকে সরাসরি সেখানে নিয়ে যান: যে চায় সতর্কবাণী গ্রহণ করে সত্যের পথ পেতে, অথবা তা থেকে পিছিয়ে থাকতে, মুখ ফিরিয়ে নিতে ও প্রত্যাখ্যান করতে। সা'দী ৭৪:৩৫ আর ৭৪:৩৭ আয়াতকে এক সুতোয় বেঁধেছেন: আমি যখন তোমাদের তা জানিয়ে দিলাম, আর তোমরা তার ব্যাপারে স্পষ্ট দেখতে পাচ্ছ, তখন যে চায় আমলের মাধ্যমে রবের নিকটবর্তী হোক, অথবা গুনাহের দিকে পিছিয়ে পড়ুক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Warner Who Saw It Coming",
          "bn": "বিপদ নিজ চোখে দেখা সতর্ককারী"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and that absence is reported here rather than filled. There is a sound narration about warning in general which none of them ties to 74:36, and it is worth reading beside the verse for its shape: a warner, a danger he has seen, and hearers who divide. It is given as it stands, as the Prophet's ﷺ picture of his own role, not as an explanation of this verse.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। এই না-থাকাটা এখানে সোজাসুজি জানিয়ে দেওয়া হলো, অন্য কিছু দিয়ে ফাঁক ভরানো হলো না। তবে সাধারণভাবে সতর্ক করা নিয়ে একটি সহীহ বর্ণনা আছে, যাকে তাঁদের কেউ ৭৪:৩৬ আয়াতের সঙ্গে জুড়ে দেননি। তবু আয়াতের পাশে রেখে পড়ার মতো, কারণ তার গড়ন একই: একজন সতর্ককারী, যে বিপদ সে দেখেছে, আর শ্রোতারা যারা দুই ভাগ হয়ে যায়। বর্ণনাটি যেমন আছে তেমনই দেওয়া হলো, নিজের দায়িত্ব নিয়ে নবী ﷺ-এর আঁকা ছবি হিসেবে, এ আয়াতের ব্যাখ্যা হিসেবে নয়।"
          },
          {
            "en": "Al-Bukhari (6482) records from Abu Musa that Allah's Messenger ﷺ said: \"My example and the example of the message with which Allah has sent me is like that of a man who came to some people and said, \"I have seen with my own eyes the enemy forces, and I am a naked warner (to you) so save yourself, save yourself! A group of them obeyed him and went out at night, slowly and stealthily and were safe, while another group did not believe him and thus the army took them in the morning and destroyed them.\"",
            "bn": "বুখারী (৬৪৮২) আবু মূসা থেকে বর্ণনা করেছেন, আল্লাহর রাসূল ﷺ বলেছেন: \"আমার দৃষ্টান্ত, আর আল্লাহ আমাকে যা দিয়ে পাঠিয়েছেন তার দৃষ্টান্ত, সেই লোকের মতো যে এক সম্প্রদায়ের কাছে এসে বলল: আমি নিজ চোখে শত্রুবাহিনী দেখেছি, আর আমি খোলাখুলি সতর্ককারী, অতএব বাঁচো, বাঁচো! তাদের একদল তার কথা মানল, রাতের বেলা ধীরে ধীরে চুপিসারে বেরিয়ে গেল এবং বেঁচে গেল। আরেক দল তাকে মিথ্যাবাদী ভাবল, ফলে সকালে বাহিনী এসে তাদের ধরে ফেলল এবং ধ্বংস করে দিল।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The narration is in Sahih al-Bukhari. It sits beside the third reading, where the warner is the Prophet ﷺ, and beside 74:37, where the hearers divide into those who go forward and those who stay behind. In the parable the warning is the same for everyone who hears it. The warner has seen what is coming and says so plainly. What differs is what each group does with his words before the morning comes.",
            "bn": "বর্ণনাটি সহীহ বুখারীতে আছে। তা পাশে দাঁড়ায় তৃতীয় মতের, যেখানে সতর্ককারী নবী ﷺ। আর পাশে দাঁড়ায় ৭৪:৩৭ আয়াতের, যেখানে শ্রোতারা ভাগ হয়ে যায়: কেউ এগিয়ে যায়, কেউ পেছনে পড়ে থাকে। দৃষ্টান্তে যে-ই শুনুক, সতর্কবাণী সবার জন্য একই। সতর্ককারী যা আসছে তা দেখেছে, আর খোলাখুলি বলে দিয়েছে। পার্থক্য কেবল একটাই: সকাল হওয়ার আগে কোন দল তার কথা নিয়ে কী করল।"
          }
        ]
      },
      {
        "h": {
          "en": "Heeded While Still Words",
          "bn": "কথা থাকতেই কান দেওয়া"
        },
        "p": [
          {
            "en": "A warning is an unusual kind of speech: it is only of use before the thing it warns of arrives. The verse places its description of the Fire inside that window. Abu Razin's reading ends on a command, so fear it, and al-Hasan's oath measures the warning by what it warns of: nothing more calamitous was ever named to people. Read with 74:37, the verse does not ask the reader to fear in the abstract. It asks which way the reader is moving: forward toward his Lord, as as-Sa'di and the Muyassar put it, by obedience, or back, by sin.",
            "bn": "সতর্কবাণী এক অদ্ভুত ধরনের কথা। যে বিপদের ব্যাপারে সাবধান করা হয়, তা এসে পড়ার আগ পর্যন্তই এর কাজ। আয়াতটি আগুনের বর্ণনাকে রেখেছে ঠিক সেই সময়ের ভেতরে। আবূ রাযীনের ব্যাখ্যা শেষ হয় একটি আদেশে: অতএব এ থেকে বাঁচো। হাসানের কসম সতর্কবাণীকে মাপে তার বিষয় দিয়ে: মানুষকে এর চেয়ে ভয়ংকর কিছুর কথা কখনো বলা হয়নি। ৭৪:৩৭ আয়াতের সঙ্গে মিলিয়ে পড়লে বোঝা যায়, আয়াতটি পাঠককে কেবল ভয় পেতে বলছে না। জিজ্ঞেস করছে, আপনি কোন দিকে চলছেন? সা'দী ও মুয়াসসারের ভাষায়, আনুগত্যের পথে রবের দিকে সামনে, নাকি গুনাহের পথে পেছনে?"
          },
          {
            "en": "So the two words come home as a question about this week, not a theory about the next world. Whichever warner the grammar intends, the warning has already arrived: in the Qur'an's words, in the Prophet's ﷺ call, and in the description of the Fire set out across these verses. To be one of al-bashar is to have been told. What remains is the will that 74:37 names, to go forward or to stay behind, and the time in which going forward is still possible is the time in which the warning is still only words.",
            "bn": "তাই এই দুই শব্দ শেষে এসে দাঁড়ায় এ সপ্তাহের একটি প্রশ্ন হয়ে, পরকাল নিয়ে কোনো তত্ত্ব হয়ে নয়। ব্যাকরণ যে সতর্ককারীকেই বোঝাক, সতর্কবাণী পৌঁছে গেছে। এসেছে কুরআনের বাণীতে, নবী ﷺ-এর আহ্বানে, আর এ আয়াতগুলো জুড়ে আগুনের যে বর্ণনা, তাতে। মানুষ হওয়া মানেই জানানো হয়ে যাওয়া। বাকি থাকে শুধু ৭৪:৩৭ আয়াতে বলা সেই ইচ্ছা: এগিয়ে যাওয়া, নয়তো পেছনে পড়ে থাকা। আর এগিয়ে যাওয়ার সময় ততদিনই আছে, যতদিন সতর্কবাণী কেবল কথা হয়ে আছে।"
          }
        ]
      }
    ]
  },
  "74:38": {
    "sections": [
      {
        "h": {
          "en": "Five Words After a Choice",
          "bn": "বেছে নেওয়ার পরে পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Kullu nafsin bima kasabat rahinah: every soul, for what it has earned, is held in pledge. The verse stands inside Surah al-Muddaththir's account of Saqar. 74:35 calls the Fire one of the greatest of matters, 74:36 calls it a warning to humankind, and 74:37 narrows the warning to whoever among you wills to go forward or to stay behind. Five Arabic words then follow. They state what that choice costs every soul, with no exception, until 74:39 makes one.",
            "bn": "কুল্লু নাফসিম বিমা কাসাবাত রাহীনাহ: প্রত্যেক প্রাণ নিজের অর্জনের দায়ে বন্ধক হয়ে আছে। আয়াতটি এসেছে সূরা আল-মুদ্দাসসিরে সাকারের বর্ণনার মাঝখানে। ৭৪:৩৫ বলে, এই আগুন বড় বড় বিষয়ের একটি। ৭৪:৩৬ একে বলে মানুষের জন্য সতর্কবাণী। ৭৪:৩৭ সতর্কবাণীটা নির্দিষ্ট করে দেয় তার জন্য, যে এগিয়ে যেতে চায় কিংবা পিছিয়ে থাকতে চায়। তারপর আসে পাঁচটি আরবি শব্দ। সেই বেছে নেওয়ার দাম কী, তা তারা জানিয়ে দেয় প্রত্যেক প্রাণকে, কোনো ব্যতিক্রম ছাড়াই। ব্যতিক্রমটা আসে পরের আয়াতে, ৭৪:৩৯-এ।"
          },
          {
            "en": "At-Tabari reads the two verbs of 74:37 as going forward in obedience to Allah or lagging behind in disobedience to Him. He carries the same sense from Ibn Abbas: whoever wills follows obedience to Allah, and whoever wills falls back from it; Qatadah, in his own chain, says the same. Then at-Tabari paraphrases our verse straight on: every soul, commanded and forbidden, is held in pledge in Jahannam for what it did of disobedience to Allah in the world, except the companions of the right, who are not pledged.",
            "bn": "তাবারীর মতে ৭৪:৩৭-এর দুটি ক্রিয়ার মানে আল্লাহর আনুগত্যে এগিয়ে যাওয়া, অথবা তাঁর নাফরমানিতে পিছিয়ে পড়া। ইবন আব্বাস (রাঃ) থেকেও তিনি একই অর্থ আনেন: যে চায় সে আল্লাহর আনুগত্যের পথ ধরে, আর যে চায় সে তা থেকে পিছিয়ে যায়। কাতাদাও তাঁর নিজের সূত্রে একই কথা বলেন। এরপর তাবারী সরাসরি আমাদের আয়াতের ব্যাখ্যায় চলে যান। প্রত্যেক প্রাণকে আদেশ আর নিষেধ দুটোই দেওয়া হয়েছিল। দুনিয়াতে সে আল্লাহর যত নাফরমানি করেছে, তার দায়ে সে জাহান্নামে বন্ধক থাকবে। শুধু ডান দিকের লোকেরা বন্ধক নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Six Glosses",
          "bn": "এক শব্দের ছয় ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The commentators fetched for this verse gloss rahinah with words that overlap without coinciding. Ibn Kathir says mu'taqalah bi-'amaliha yawm al-qiyamah, detained by its deed on the Day of Resurrection, and adds that Ibn Abbas and others said so. At-Tabari carries Ibn Abbas through another chain with ma'khudhah bi-'amaliha, seized for its deed. Al-Qurtubi joins two glosses, murtahanah bi-kasbiha, pledged for its earning, and ma'khudhah bi-'amaliha, held to its deed, an earning that either frees the soul or ruins it.",
            "bn": "এই আয়াতের জন্য সংগৃহীত তাফসীরগুলো 'রাহীনাহ' শব্দের যে ব্যাখ্যা দেয়, তা একে অপরের কাছাকাছি, তবে হুবহু এক নয়। ইবন কাসীর বলেন 'মু'তাকালাতুন বি-আমালিহা ইয়াওমাল কিয়ামাহ', অর্থাৎ কিয়ামতের দিন নিজের আমলের দায়ে আটক। সঙ্গে জানান, ইবন আব্বাস (রাঃ) ও অন্যরা এ কথা বলেছেন। তাবারী আরেক সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন 'মা'খূযাতুন বি-আমালিহা', নিজের আমলের দায়ে পাকড়াও। কুরতুবী দুটি ব্যাখ্যা একসঙ্গে দেন: নিজের উপার্জনের বিনিময়ে বন্ধক, আর নিজের আমলের দায়ে ধৃত। তাঁর ভাষায়, সেই উপার্জন হয় প্রাণটিকে মুক্ত করে, নয়তো ধ্বংস করে।"
          },
          {
            "en": "Al-Baghawi names the place: murtahanah fi al-nar, pledged in the Fire for its earning, seized for its deed. The Muyassar turns the detention into a debt with terms. Every soul, for the evil and wrong it has earned, is mahbusah marhunah, confined and pledged, and is not released until it pays what it owes of rights and penalties. As-Sa'di gives the most physical picture: muthaqah bi-sa'yiha, bound fast by its striving, the deed fastened to its neck and chained to its throat, and by it the soul has earned the punishment.",
            "bn": "বাগাভী জায়গাটার নাম বলে দেন: আগুনের ভেতরে নিজের উপার্জনের দায়ে বন্ধক, নিজের আমলের দায়ে পাকড়াও। মুয়াসসার এই আটককে শর্তসহ এক দেনার রূপ দেয়। প্রত্যেক প্রাণ নিজের অর্জিত মন্দ আর খারাপ কাজের দায়ে আটক ও বন্ধক। যতক্ষণ না সে নিজের ওপর চেপে থাকা হক আর শাস্তির পাওনা চুকিয়ে দেয়, ততক্ষণ তার মুক্তি নেই। সা'দীর ছবিটা সবচেয়ে বেশি চোখে দেখার মতো। তাঁর ভাষায়, প্রাণটি নিজের চেষ্টার দায়ে শক্ত করে বাঁধা। আমলটা তার ঘাড়ে চাপিয়ে দেওয়া হয়েছে, গলায় শিকল হয়ে ঝুলছে। আর এরই কারণে সে শাস্তির যোগ্য হয়ে গেছে।"
          },
          {
            "en": "Read together, the glosses describe one state from several sides. Detained and confined name what the soul undergoes; seized names that someone holds it; pledged names the reason, a debt still open; and the Muyassar's condition, not released until what is owed is paid, names how such a state could end. Four of them, at-Tabari, al-Baghawi, the Muyassar and as-Sa'di, tie the earning to disobedience, to evil deeds or to the Fire outright. Al-Qurtubi's wording is wider, since an earning that can free a soul includes good deeds too.",
            "bn": "সবগুলো ব্যাখ্যা পাশাপাশি রাখলে একটাই অবস্থা নানা দিক থেকে দেখা যায়। আটক আর বন্দি শব্দ বলে, প্রাণটির ওপর কী ঘটছে। পাকড়াও শব্দ বলে, কেউ তাকে ধরে রেখেছে। বন্ধক শব্দ বলে কারণটা: একটা দেনা এখনো খোলা। আর মুয়াসসারের শর্ত, পাওনা না চুকানো পর্যন্ত মুক্তি নেই, বলে দেয় এ অবস্থা কীভাবে শেষ হতে পারে। এদের চারজন, তাবারী, বাগাভী, মুয়াসসার আর সা'দী, উপার্জনকে সরাসরি জুড়ে দেন নাফরমানি, মন্দ কাজ কিংবা আগুনের সঙ্গে। কুরতুবীর ভাষা আরও প্রশস্ত। যে উপার্জন প্রাণকে মুক্তও করতে পারে, তার মধ্যে নেক আমলও পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pawnbroker's Picture",
          "bn": "বন্ধকি দোকানের ছবি"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an explains rahinah as marhunah, detained, and traces it to rahn: handing something valuable to a pawnbroker as security for a debt. The pawnbroker keeps the thing, but he cannot use it or take advantage of it; it is merely detained. Likewise, Ma'arif says, every person on the Day of Judgment will be detained in lieu of his sins, except those who are given their Book of Deeds in their right hands, which is how it explains the companions of the right.",
            "bn": "মাআরিফুল কুরআন 'রাহীনাহ'-কে ব্যাখ্যা করে 'মারহূনাহ' দিয়ে, মানে আটক। শব্দটির মূল 'রাহন': দেনার জামানত হিসেবে দামি কিছু বন্ধকি কারবারির হাতে তুলে দেওয়া। কারবারি জিনিসটা নিজের কাছে রাখে, কিন্তু তা ব্যবহার করতে পারে না, তা থেকে কোনো সুবিধাও নিতে পারে না। জিনিসটা শুধু আটকে থাকে। মাআরিফ বলে, ঠিক তেমনি বিচারের দিন প্রত্যেক মানুষ নিজের গুনাহের বিনিময়ে আটক থাকবে। ব্যতিক্রম শুধু তারা, যাদের আমলনামা দেওয়া হবে ডান হাতে। ডান দিকের লোকদের এটাই তার ব্যাখ্যা।"
          },
          {
            "en": "Ma'arif then offers two readings of where the detention happens. In the first, a person is held in pledge in Hell against his sins to receive punishment, and the people of the right are those who repaid their debt by fulfilling their obligations to Allah and to other human beings. In the second, every person is held somewhere before the reckoning and may not move until the account is taken. Ma'arif calls the first reading plain, simple and straightforward, and closes by saying it fits the context. And Allah knows best.",
            "bn": "এরপর মাআরিফ দুইভাবে পড়ার কথা বলে, আটক কোথায় হবে তা নিয়ে। প্রথম পাঠে মানুষকে নিজের গুনাহের বিনিময়ে জাহান্নামে বন্ধক রাখা হবে শাস্তি পাওয়ার জন্য। সে পাঠে ডান দিকের লোক তারা, যারা নিজেদের দেনা শোধ করেছে, আল্লাহর হক আর মানুষের হক দুটোই আদায় করে। দ্বিতীয় পাঠে প্রত্যেক মানুষকে হিসাবের আগে কোনো এক জায়গায় আটকে রাখা হবে, হিসাব না নেওয়া পর্যন্ত কেউ সরতে পারবে না। মাআরিফ প্রথম পাঠকে বলে সহজ, সরল আর সোজা। শেষে বলে, প্রসঙ্গের সঙ্গে সেটাই মানানসই। আর আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rahinah Set Beside Rahin",
          "bn": "রাহীনাহ আর রাহীন পাশাপাশি"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops on the form of the word, and he draws the comparison himself. 52:21 says kullu imri'in bima kasaba rahin, every man is pledged for what he earned, with no feminine ending. One might take rahinah here as simply rahin made feminine to agree with nafs, which is a feminine noun. Al-Qurtubi rejects that. A word on the pattern fa'il, the shape of rahin itself, that carries a passive sense, he says, stays the same for masculine and feminine, so had an adjective been meant, the verse would have said rahin here too.",
            "bn": "কুরতুবী শব্দটির গঠন নিয়ে থামেন, আর তুলনাটা তিনি নিজেই টানেন। ৫২:২১ বলে 'কুল্লুম্‌রিইম বিমা কাসাবা রাহীন', প্রত্যেক মানুষ নিজের অর্জনের দায়ে বন্ধক। সেখানে শব্দটির শেষে স্ত্রীবাচক চিহ্ন নেই। কেউ ভাবতে পারেন, আরবিতে 'নাফস' স্ত্রীলিঙ্গ বলে এখানে 'রাহীন'-কেই স্ত্রীলিঙ্গ করে 'রাহীনাহ' বানানো হয়েছে। কুরতুবী এ কথা মানেন না। তাঁর যুক্তি, 'ফাঈল' ছাঁচের যে শব্দ কর্মবাচ্যের অর্থ বহন করে, তা পুরুষ আর নারী দুইয়ের বেলায় একই থাকে। তাই বিশেষণ বোঝানো উদ্দেশ্য হলে এখানেও 'রাহীন'-ই বলা হতো।"
          },
          {
            "en": "Rahinah, he argues, is a noun meaning rahn, a pledge, just as shatimah means shatm, abuse. It is as though the verse said every soul is a pledge for what it earned. He cites a line from the Hamasah anthology about someone lying at the slope of Kuwaykib, rahinata ramsin, the pledge of a grave of earth and stones, and glosses it as rahnu ramsin. His summary of the verse is one sentence: every soul is a pledge for its earning with Allah, ghayra mafkuk, unredeemed.",
            "bn": "তাঁর মতে 'রাহীনাহ' একটি বিশেষ্য, যার অর্থ 'রাহন', মানে বন্ধক। যেমন 'শাতীমাহ' মানে 'শাতম', গালি। আয়াত যেন বলছে, প্রত্যেক প্রাণ নিজের অর্জনের বিনিময়ে এক বন্ধক। এর সমর্থনে তিনি হামাসা সংকলনের একটি পঙ্‌ক্তি আনেন। সেখানে কুওয়াইকিবের ঢালে শুয়ে থাকা এক মানুষকে বলা হয়েছে 'রাহীনাতা রামস', মাটি আর পাথরে ভরা এক কবরের বন্ধক। কুরতুবী এর অর্থ করেন 'রাহনু রামস', কবরের বন্ধক। আয়াতের সারকথা তিনি এক বাক্যে বলেন: প্রত্যেক প্রাণ আল্লাহর কাছে নিজের উপার্জনের বিনিময়ে বন্ধক, যা এখনো ছাড়ানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "All Locked Fast but One Company",
          "bn": "সবাই আটকা, শুধু এক দল ছাড়া"
        },
        "p": [
          {
            "en": "At-Tabari's reports on the verse show how the early commentators heard it. Qatadah said: ghaliqa al-nasu kulluhum, all people were locked fast, except the companions of the right. Ad-Dahhak said that every soul for whom the word of punishment had already gone forth, Allah holds as a pledge in the Fire, and that Allah holds none of the people of Paradise as a pledge. He pointed to the exception itself as proof: they are not pledged; they are in gardens, asking.",
            "bn": "আয়াতটি নিয়ে তাবারীর বর্ণনাগুলো দেখায় প্রথম যুগের তাফসীরকারেরা আয়াতটি কীভাবে বুঝেছিলেন। কাতাদা বলেন: 'গালিকান নাসু কুল্লুহুম', সব মানুষ আটকা পড়ে গেছে, শুধু ডান দিকের লোকেরা ছাড়া। দাহহাক বলেন, যার জন্য আগেই শাস্তির ফয়সালা হয়ে গেছে, আল্লাহ তাকে আগুনে বন্ধক রাখবেন। কিন্তু জান্নাতবাসীদের কাউকেই তিনি বন্ধক রাখবেন না। প্রমাণ হিসেবে তিনি ব্যতিক্রমটাই দেখান: তারা বন্ধক নয়, তারা জান্নাতে বসে পরস্পরকে জিজ্ঞেস করছে।"
          },
          {
            "en": "A report from Ibn Abbas in at-Tabari puts it in other words: if the word of punishment had gone forth for one of them, his dwelling was set in the Fire, where he stays as a pledge, and none of the people of Paradise is pledged. Mujahid's gloss on the exception is shorter still: la yuhasabun, they are not brought to account. Ibn Zayd said the companions of the right are not pledged for their sins. Allah does not take them to task for their bad deeds but forgives them and passes over them, as He promised them.",
            "bn": "তাবারীর কাছে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা একই কথা বলে অন্য ভাষায়। তাদের কারও জন্য শাস্তির ফয়সালা আগেই হয়ে থাকলে তার ঠিকানা করা হয় আগুনে, সেখানে সে বন্ধক হয়ে থাকে। আর জান্নাতবাসীদের কেউ বন্ধক নয়। ব্যতিক্রমের ব্যাখ্যায় মুজাহিদের কথা আরও ছোট: 'লা ইউহাসাবূন', তাদের হিসাব নেওয়া হবে না। ইবন যায়দ বলেন, ডান দিকের লোকেরা নিজেদের গুনাহের দায়ে বন্ধক থাকবে না। আল্লাহ তাদের মন্দ আমলের জন্য তাদের পাকড়াও করবেন না। বরং তা মাফ করে দেবেন, তাদের দোষ এড়িয়ে যাবেন, যেমন তিনি তাদের ওয়াদা দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Children, Angels or Believers",
          "bn": "শিশু, ফেরেশতা, না মুমিন"
        },
        "p": [
          {
            "en": "At-Tabari then records an open disagreement among the people of interpretation over who the companions of the right are in this place. Some said they are the children of the Muslims. Through Zadhan, Ali said they are al-wildan, the children, and in other chains, the children of the Muslims. Others said they are the angels: through Abu Zabyan, Ibn Abbas said they are the angels. At-Tabari sets both views down with their chains, under the heading of a difference among the interpreters.",
            "bn": "এরপর তাবারী তাফসীরকারদের মধ্যে একটি খোলাখুলি মতভেদ লিখে রাখেন: এই জায়গায় ডান দিকের লোক কারা। কেউ বলেছেন, তারা মুসলমানদের শিশু সন্তান। যাযানের সূত্রে আলী (রাঃ) বলেছেন, তারা 'আল-উইলদান', মানে শিশুরা। অন্য কয়েকটি সূত্রে আছে, মুসলমানদের শিশুরা। আবার কেউ বলেছেন, তারা ফেরেশতা। আবু যাবইয়ানের সূত্রে ইবন আব্বাস (রাঃ) বলেছেন, তারা ফেরেশতা। তাবারী দুটি মতই সূত্রসহ লিখে রাখেন, তাফসীরকারদের মতভেদ শিরোনামের নিচে।"
          },
          {
            "en": "At-Tabari explains what the two views share. Those who held either one reasoned that these questioners had no sins. On their reading, people who had committed sins in the world would not need to ask the criminals what put them into Saqar, because every child of Adam who reached the age of accountability, and was bound by command and prohibition, already knew that no one is punished except for disobedience. The question, on this view, only makes sense on the lips of someone who never carried such a debt.",
            "bn": "দুই মতের মিল কোথায়, তাবারী তা খুলে বলেন। যাঁরা এর যেকোনো একটি মত নিয়েছেন, তাঁদের যুক্তি ছিল, এই প্রশ্নকারীদের কোনো গুনাহ ছিল না। তাঁদের মতে, দুনিয়াতে যারা গুনাহ করেছে, তাদের অপরাধীদের জিজ্ঞেস করার দরকার হতো না যে কিসে তোমাদের সাকারে নিয়ে গেল। কারণ আদমসন্তানদের মধ্যে যে-ই দায়িত্ব নেওয়ার বয়সে পৌঁছেছে, যার ওপর আদেশ-নিষেধ বর্তেছে, সে আগে থেকেই জানে যে নাফরমানি ছাড়া কাউকে শাস্তি দেওয়া হয় না। এ মত অনুযায়ী প্রশ্নটা মানায় কেবল তার মুখে, যে কখনো এমন দেনা বয়ে বেড়ায়নি।"
          },
          {
            "en": "Other commentators fetched here take the phrase in a wider sense. The Muyassar names the companions of the right as the sincere Muslims, who freed their necks through obedience. Ma'arif identifies them as those given their Book of Deeds in their right hands, and it also reports, from Ali, that the exception could mean the sinless who are not accountable, such as minors. Ma'arif further mentions an unnamed tradition about a group entering Paradise without reckoning, but it names no collection, and it is not quoted here. The sources hold these views side by side, and this article leaves them there.",
            "bn": "এখানে সংগৃহীত অন্য তাফসীরগুলো শব্দটিকে আরও ব্যাপক অর্থে নেয়। মুয়াসসার বলে, ডান দিকের লোক হলো খাঁটি মুসলমানেরা, যারা আনুগত্য দিয়ে নিজেদের ঘাড় ছাড়িয়ে নিয়েছে। মাআরিফ তাদের চিহ্নিত করে তারা হিসেবে, যাদের আমলনামা দেওয়া হবে ডান হাতে। সঙ্গে আলী (রাঃ) থেকে এটাও আনে যে ব্যতিক্রমটির মানে হতে পারে নিষ্পাপ লোকেরা, যাদের হিসাব নেই, যেমন নাবালক শিশু। মাআরিফ এমন এক বর্ণনারও উল্লেখ করে, যাতে একদল লোক বিনা হিসাবে জান্নাতে যাবে। কিন্তু কোনো হাদীসগ্রন্থের নাম সে দেয় না, তাই এখানে তা উদ্ধৃত করা হলো না। উৎসগুলো এসব মত পাশাপাশি রেখেছে, এ লেখাও সেগুলো সেভাবেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked From the Gardens",
          "bn": "জান্নাত থেকে আসা প্রশ্ন"
        },
        "p": [
          {
            "en": "The exception opens a scene that runs to 74:48. In gardens, the companions of the right ask about the criminals: what put you into Saqar? Ibn Kathir places the questioners in lofty rooms and the criminals in the lowest levels. The answer comes in four parts: we were not of those who prayed, nor did we feed the poor, we used to plunge into falsehood with those who plunged, and we used to deny the Day of Recompense, until the certainty came to us. Ibn Kathir glosses the first pair as not worshipping Allah and not doing good to His creatures, and the certainty as death.",
            "bn": "ব্যতিক্রমটি একটি দৃশ্যের দরজা খুলে দেয়, যা চলে ৭৪:৪৮ পর্যন্ত। জান্নাতে বসে ডান দিকের লোকেরা অপরাধীদের ব্যাপারে জিজ্ঞেস করে: কিসে তোমাদের সাকারে নিয়ে গেল? ইবন কাসীরের বর্ণনায় প্রশ্নকারীরা থাকে উঁচু প্রাসাদে, আর অপরাধীরা জাহান্নামের সবচেয়ে নিচের স্তরে। জবাব আসে চারটি কথায়। আমরা নামাজিদের দলে ছিলাম না, মিসকীনকে খাওয়াতাম না, অনর্থক কথায় যারা ডুবে থাকত তাদের সঙ্গে আমরাও ডুবে থাকতাম, আর প্রতিফল দিবসকে অস্বীকার করতাম, যতক্ষণ না নিশ্চিত বিষয়টি এসে পড়ল। ইবন কাসীর প্রথম দুটির মানে করেন আল্লাহর ইবাদত না করা আর তাঁর সৃষ্টির প্রতি সদাচরণ না করা। আর নিশ্চিত বিষয় মানে মৃত্যু।"
          },
          {
            "en": "On 74:48, the intercession of intercessors will not benefit them, Ibn Kathir says it holds for whoever has these traits, because intercession helps only when its conditions are met, and whoever comes before Allah as a disbeliever has the Fire. The denial in 74:46 has its own article. These verses describe what the text describes, a company it calls criminals, on that Day; they license nothing against any living person or community, and no reader is given the right to name anyone alive as one of them.",
            "bn": "৭৪:৪৮ বলে, সুপারিশকারীদের সুপারিশ তাদের কোনো কাজে আসবে না। ইবন কাসীর বলেন, এ কথা খাটে তাদের সবার বেলায়, যাদের মধ্যে এসব স্বভাব আছে। কারণ সুপারিশ কাজে আসে কেবল তখন, যখন তার শর্ত পূরণ হয়। আর যে কাফির হয়ে আল্লাহর সামনে আসবে, তার জন্য আছে আগুন। ৭৪:৪৬-এর অস্বীকারের কথা নিয়ে আলাদা লেখা আছে। এই আয়াতগুলো কেবল সেটুকুই বর্ণনা করে, যা পাঠ বর্ণনা করে: সেই দিনের এক দল, যাদের সে অপরাধী বলেছে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এগুলো কিছুরই অনুমতি দেয় না। জীবিত কাউকে তাদের একজন বলে দাগিয়ে দেওয়ার অধিকারও কোনো পাঠকের নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Freeing the Neck in Time",
          "bn": "সময় থাকতে ঘাড় ছাড়ানো"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a hadith to it, so none is quoted here. What the commentators supply instead is the shape of a debt. The Muyassar's gloss carries its own remedy: the soul held for its evil deeds is not released until it pays what it owes of rights and penalties, while the companions of the right freed their necks by obedience. Al-Qurtubi's phrase, an earning that either frees a soul or ruins it, puts the same choice into a single clause.",
            "bn": "এই আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। তাফসীরকারেরা বরং দেনার একটা চেহারা তুলে ধরেন। মুয়াসসারের ব্যাখ্যার ভেতরেই প্রতিকারটা আছে। মন্দ আমলের দায়ে আটক প্রাণ ছাড়া পায় না, যতক্ষণ না নিজের ওপর থাকা হক আর শাস্তির পাওনা সে চুকিয়ে দেয়। আর ডান দিকের লোকেরা আনুগত্য দিয়ে নিজেদের ঘাড় ছাড়িয়ে নিয়েছে। কুরতুবীর কথা, উপার্জন হয় প্রাণকে মুক্ত করে নয়তো ধ্বংস করে, একই বেছে নেওয়াকে এক বাক্যে ধরে রাখে।"
          },
          {
            "en": "That brings the reader back to 74:37, where the warning is addressed to whoever wills to go forward or to stay behind. Ma'arif's description of the people of the right, those who fulfilled their obligations towards Allah and towards other human beings, turns the verse from a distant scene into a daily question. Two kinds of debt are named there, and neither can be settled on another's behalf by the wording of the verse itself, which speaks of every soul and of what it, and no one else, has earned.",
            "bn": "এ কথা পাঠককে ফিরিয়ে নিয়ে যায় ৭৪:৩৭-এ, যেখানে সতর্কবাণীটা তাকে উদ্দেশ করে, যে এগিয়ে যেতে চায় কিংবা পিছিয়ে থাকতে চায়। মাআরিফ ডান দিকের লোকদের বর্ণনা দেয় এভাবে: যারা আল্লাহর হক আর মানুষের হক দুটোই আদায় করেছে। এতে আয়াতটা দূরের কোনো দৃশ্য থাকে না, হয়ে যায় রোজকার প্রশ্ন। সেখানে দুই রকম দেনার কথা আছে। আয়াতের নিজের ভাষাতেই কারও দেনা অন্য কেউ শোধ করে দিতে পারে না। কারণ আয়াত কথা বলে প্রত্যেক প্রাণের, আর সেই প্রাণ নিজে যা অর্জন করেছে, শুধু তার।"
          },
          {
            "en": "The scene in Saqar also names, in the mouths of those held there, what was left unpaid: prayer, feeding the poor, keeping the tongue from falsehood, and affirming the Day of Recompense. Each is within reach before what Ibn Kathir calls the certainty arrives. A reader can take the verse as an inventory rather than a dread: which of these is owed today, to Allah or to a neighbour, and can be paid before the account is closed, so that the soul is not left a pledge unredeemed.",
            "bn": "সাকারের দৃশ্যটি সেখানে আটক লোকদের নিজেদের মুখেই বলে দেয়, কী কী শোধ করা বাকি রয়ে গিয়েছিল: নামাজ, মিসকীনকে খাওয়ানো, জিহ্বাকে বাতিল কথা থেকে সামলে রাখা, আর প্রতিফল দিবসকে মেনে নেওয়া। ইবন কাসীর যাকে নিশ্চিত বিষয় বলেন, তা আসার আগে এর প্রতিটিই হাতের নাগালে। পাঠক আয়াতটাকে শুধু ভয়ের কথা হিসেবে না নিয়ে নিজের হিসাবের খাতা হিসেবেও নিতে পারেন। আজ আল্লাহর কাছে বা প্রতিবেশীর কাছে কোন দেনাটা বাকি? হিসাব বন্ধ হওয়ার আগে কোনটা শোধ করা যায়, যাতে প্রাণটা ছাড়ানো-না-হওয়া বন্ধক হয়ে পড়ে না থাকে?"
          }
        ]
      }
    ]
  },
  "74:39": {
    "sections": [
      {
        "h": {
          "en": "Three Words After Every Soul",
          "bn": "প্রত্যেক প্রাণের পরে তিন শব্দ"
        },
        "p": [
          {
            "en": "Illa ashab al-yamin: except the companions of the right. Three Arabic words, and they are the only exception the passage allows. 74:38 had said that every soul, for what it has earned, is held in pledge, and nothing in that sentence leaves anyone out. This verse lifts one company clear, and 74:40 says where they are: in gardens, asking one another. Ibn Kathir reads the verses as one movement: they are in gardens, asking the criminals, while they are in the lofty rooms and the others in the lowest depths.",
            "bn": "ইল্লা আসহাবাল ইয়ামীন: ডান দিকের লোকেরা ছাড়া। আরবিতে মাত্র তিনটি শব্দ, আর পুরো অংশে এটিই একমাত্র ব্যতিক্রম। ৭৪:৩৮ বলেছিল, প্রত্যেক প্রাণ নিজের কামাইয়ের দায়ে বন্ধক। সে বাক্যে কাউকে বাদ রাখা হয়নি। এই আয়াত একটি দলকে সেখান থেকে তুলে আনে, আর ৭৪:৪০ জানিয়ে দেয় তারা কোথায়: জান্নাতে, পরস্পরকে জিজ্ঞেস করছে। ইবন কাসীর আয়াতগুলোকে এক টানে পড়েন। তারা জান্নাতে বসে অপরাধীদের জিজ্ঞেস করে। তারা থাকে উঁচু প্রাসাদে, আর অন্যরা থাকে সবচেয়ে নিচের স্তরে।"
          },
          {
            "en": "Who these people are was taken up under 74:38, where at-Tabari's reports set the children of the Muslims beside the angels and other commentators read the phrase as the believers. This article follows a different thread in the same sources: what it means to be excepted. Does release from the pledge mean that a person carried no debt, that the debt was forgiven, or that no account was taken at all? The commentators answer in different ways, and the answers are worth reading side by side.",
            "bn": "এরা কারা, সে আলোচনা হয়েছে ৭৪:৩৮-এর লেখায়। সেখানে তাবারীর বর্ণনায় মুসলমানদের শিশুদের পাশে ফেরেশতাদের কথা এসেছে, আর অন্য তাফসীরকারেরা শব্দটিকে মুমিনদের অর্থে নিয়েছেন। এ লেখা একই উৎসের ভেতর দিয়ে অন্য একটি সুতো ধরে এগোয়: ব্যতিক্রম হওয়ার মানে কী। বন্ধক থেকে ছাড়া পাওয়া মানে কি তার কোনো দেনাই ছিল না? নাকি দেনা মাফ হয়ে গেছে? নাকি হিসাবই নেওয়া হয়নি? তাফসীরকারেরা এর উত্তর দেন নানাভাবে। উত্তরগুলো পাশাপাশি রেখে পড়লে লাভ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Free, and Glad of It",
          "bn": "ছাড়া পেল, খুশিও হলো"
        },
        "p": [
          {
            "en": "As-Sa'di's gloss is one line long: fa-innahum lam yurtahanu, bal utliqu wa farihu. They were not held in pledge; rather, they were set free, and they rejoiced. The two verbs complete the picture. A pledge, in the verse before, is something kept back against a debt, unable to leave until the debt is settled. Release alone would only mark the end of a constraint. As-Sa'di adds the gladness that comes with it, so the exception reads as relief and joy, not merely as an escape from loss.",
            "bn": "সা'দীর ব্যাখ্যা মাত্র একটি লাইনের: ফা-ইন্নাহুম লাম ইউরতাহানূ, বাল উতলিকূ ওয়া ফারিহূ। তাদের বন্ধক রাখা হয়নি, বরং ছেড়ে দেওয়া হয়েছে, আর তারা আনন্দিত হয়েছে। দুটি ক্রিয়া মিলে ছবিটা পূর্ণ হয়। আগের আয়াতে বন্ধক মানে দেনার বিনিময়ে আটকে রাখা জিনিস। দেনা শোধ না হওয়া পর্যন্ত তা কোথাও যেতে পারে না। শুধু ছাড়া পাওয়া মানে কেবল বাঁধন খুলে যাওয়া। সা'দী এর সঙ্গে খুশিটুকুও জুড়ে দেন। ফলে ব্যতিক্রমটা শুধু ক্ষতি থেকে বেঁচে যাওয়া থাকে না, হয়ে ওঠে স্বস্তি আর আনন্দ।"
          },
          {
            "en": "Al-Baghawi names where the holding would have been. His opening clause reads: they are not held in pledge for their sins in the Fire. He then relays Qatadah's saying in the form 'aliqa al-nasu kulluhum illa ashab al-yamin: all people were caught fast, except the companions of the right. At-Tabari has the same saying from Qatadah with ghaliqa, locked fast, which the article on 74:38 used. The two spellings differ by a single letter; the picture of a whole people caught and unable to slip free is the same.",
            "bn": "আটকে রাখার জায়গাটা কোথায় হতো, বাগাভী তা বলে দেন। তাঁর প্রথম বাক্য: তাদের গুনাহের দায়ে আগুনে বন্ধক রাখা হবে না। এরপর তিনি কাতাদার কথাটি আনেন এই রূপে: 'আলিকান নাসু কুল্লুহুম ইল্লা আসহাবাল ইয়ামীন', সব মানুষ আটকে গেছে, শুধু ডান দিকের লোকেরা ছাড়া। তাবারী কাতাদা থেকে একই কথা এনেছেন 'গালিকা' শব্দে, মানে তালাবদ্ধ হয়ে গেছে। ৭৪:৩৮-এর লেখায় সেই রূপটিই এসেছে। দুই বানানে তফাত মাত্র একটি হরফের। কিন্তু ছবি একই: গোটা মানবজাতি আটকা পড়ে আছে, ছুটে বেরোনোর উপায় নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgiven Rather Than Spotless",
          "bn": "নিষ্পাপ নয়, ক্ষমাপ্রাপ্ত"
        },
        "p": [
          {
            "en": "Al-Baghawi's opening clause has a second half that matters: wa lakin yaghfiruha Allahu lahum, but Allah forgives them. The sentence does not say the companions of the right had no sins. It says the sins were there, and were forgiven. Ibn Zayd's report in at-Tabari, already met under 74:38, has the same structure, and it carries one detail that article did not dwell on. Explaining this verse, Ibn Zayd recited another phrase of the Qur'an: illa 'ibad Allah al-mukhlasin, except the chosen servants of Allah.",
            "bn": "বাগাভীর প্রথম বাক্যের দ্বিতীয় অংশটি গুরুত্বপূর্ণ: ওয়া লাকিন ইয়াগফিরুহাল্লাহু লাহুম, বরং আল্লাহ সেগুলো মাফ করে দেবেন। বাক্যটি বলে না যে ডান দিকের লোকদের কোনো গুনাহ ছিল না। বলে, গুনাহ ছিল, আর তা মাফ হয়ে গেছে। তাবারীর কাছে ইবন যায়দের বর্ণনা, যা ৭৪:৩৮-এর লেখায় এসেছে, একই গড়নের। তবে তাতে এমন একটি খুঁটিনাটি আছে, যা সে লেখায় আলাদা করে দেখা হয়নি। এই আয়াত ব্যাখ্যা করতে গিয়ে ইবন যায়দ কুরআনের আরেকটি বাক্য পড়েছিলেন: ইল্লা ইবাদাল্লাহিল মুখলাসীন, আল্লাহর বাছাই করা বান্দারা ছাড়া।"
          },
          {
            "en": "Those exact words close four verses of Surah as-Saffat: 37:40, 37:74, 37:128 and 37:160. Ibn Zayd did not say which he had in mind. At 37:39 and 37:40 the shape matches this passage closely: you are recompensed only for what you used to do, except the chosen servants of Allah. A general rule about deeds, then one exception. Ibn Zayd's own comment followed: Allah does not take them to task for their bad deeds; He forgives them and passes over them, as He promised them.",
            "bn": "হুবহু এই কথাগুলো সূরা সাফফাতের চারটি আয়াতের শেষে আছে: ৩৭:৪০, ৩৭:৭৪, ৩৭:১২৮ আর ৩৭:১৬০। ইবন যায়দ কোনটির কথা ভেবেছিলেন, তা বলেননি। ৩৭:৩৯ ও ৩৭:৪০-এ গড়নটা এই অংশের সঙ্গে খুব মেলে: তোমরা যা করতে, কেবল তারই প্রতিফল পাবে, আল্লাহর বাছাই করা বান্দারা ছাড়া। আগে আমলের সাধারণ নিয়ম, তারপর একটি ব্যতিক্রম। এরপর ইবন যায়দ নিজে বলেন: আল্লাহ তাদের মন্দ আমলের জন্য পাকড়াও করবেন না। তিনি তা মাফ করে দেবেন, তাদের দোষ এড়িয়ে যাবেন, যেমন তিনি তাদের ওয়াদা দিয়েছেন।"
          },
          {
            "en": "Set this beside the reasoning at-Tabari records for those who said the companions of the right are children or angels: they held that the questioners in 74:40 had no sins at all. The sources therefore hold two pictures of the excepted. In one, they carried no debt to begin with. In the other, they carried debts that Allah forgave. The three words of the verse do not choose between these pictures, the commentators who hold them do not merge them, and this article leaves them as the sources leave them.",
            "bn": "এর পাশে রাখুন তাবারীর লেখা সেই যুক্তি, যা দিয়েছেন তাঁরা, যাঁরা ডান দিকের লোক বলতে শিশু বা ফেরেশতা বুঝেছেন। তাঁদের মতে ৭৪:৪০-এর প্রশ্নকারীদের কোনো গুনাহই ছিল না। তাহলে উৎসগুলোতে ব্যতিক্রমী দলের দুটি ছবি পাওয়া যায়। একটিতে তাদের ঘাড়ে শুরু থেকেই কোনো দেনা ছিল না। অন্যটিতে দেনা ছিল, কিন্তু আল্লাহ তা মাফ করে দিয়েছেন। আয়াতের তিনটি শব্দ এই দুইয়ের মধ্যে কোনোটিকে বেছে নেয় না। যে তাফসীরকারেরা এগুলো বলেছেন, তাঁরাও দুটিকে এক করেননি। এ লেখাও সেগুলো রেখে দিচ্ছে যেমন উৎসে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Account, or No Fire",
          "bn": "হিসাব নেই, নাকি আগুন নেই"
        },
        "p": [
          {
            "en": "A second line of reading takes the pledge to be the reckoning itself. Mujahid's gloss in at-Tabari is two words: la yuhasabun, they are not brought to account. Al-Qurtubi gives a fuller form from Ibn Jurayj: every soul is reckoned by its deed, except the companions of the right, and they are the people of Paradise, for they are not reckoned. Al-Qurtubi sets this beside ad-Dahhak, who said the companions of the right are those for whom al-husna, the best, had already gone forth from Allah.",
            "bn": "আরেক ধারার ব্যাখ্যায় বন্ধক মানে খোদ হিসাব। তাবারীর কাছে মুজাহিদের ব্যাখ্যা দুই শব্দের: লা ইউহাসাবূন, তাদের হিসাব নেওয়া হবে না। কুরতুবী ইবন জুরাইজ থেকে কথাটা আরও খুলে আনেন: প্রত্যেক প্রাণের হিসাব হবে তার আমল দিয়ে, ডান দিকের লোকেরা ছাড়া। তারা জান্নাতবাসী, তাদের হিসাব নেওয়া হবে না। কুরতুবী এর পাশে রাখেন দাহহাকের কথা। তাঁর মতে ডান দিকের লোক তারা, যাদের জন্য আল্লাহর পক্ষ থেকে আগেই 'আল-হুসনা', মানে সর্বোত্তম কল্যাণ, নির্ধারিত হয়ে গেছে।"
          },
          {
            "en": "Ma'arif weighs two possible senses of the detention. In the first, every person is held in pledge in Hell against his sins, to receive punishment, and the companions of the right are free of it because they repaid their debts to Allah and to other people. In the second, every person is held at some place before the account is taken, and no one moves on until it is. On that sense, Ma'arif says, the exception could refer to those who are not accountable, such as minors, as Ali explained.",
            "bn": "মাআরিফ আটকে রাখার দুটি অর্থ পাশাপাশি বিচার করে। প্রথম অর্থে প্রত্যেক মানুষ নিজের গুনাহের দায়ে জাহান্নামে বন্ধক থাকবে, শাস্তি পাওয়ার জন্য। ডান দিকের লোকেরা এ থেকে মুক্ত, কারণ তারা আল্লাহর আর মানুষের দেনা শোধ করে দিয়েছে। দ্বিতীয় অর্থে হিসাব নেওয়ার আগে প্রত্যেককে কোনো এক জায়গায় আটকে রাখা হবে, হিসাব না হওয়া পর্যন্ত কেউ সরতে পারবে না। মাআরিফ বলে, এই অর্থে ব্যতিক্রমটি হতে পারে তাদের জন্য, যাদের হিসাব দিতে হয় না, যেমন নাবালক শিশু, আলী (রাঃ)-এর ব্যাখ্যা অনুযায়ী।"
          },
          {
            "en": "Ma'arif then notes that no express text states that all the companions of the right will be spared accountability, and it judges that the first sense, being held in Hell, fits the context; it closes with: and Allah knows best. So Mujahid and Ibn Jurayj read the exception as release from the reckoning, while Ma'arif prefers to read it as release from detention in the Fire. Both readings stand in the sources fetched for this verse, and neither is settled here.",
            "bn": "এরপর মাআরিফ বলে, ডান দিকের সব লোক হিসাব থেকে রেহাই পাবে, এমন কোনো স্পষ্ট বক্তব্য নেই। তাই প্রথম অর্থটি, মানে জাহান্নামে আটকে থাকা, প্রসঙ্গের সঙ্গে বেশি মানায় বলে সে মত দেয়। শেষে বলে: আল্লাহই ভালো জানেন। তাহলে মুজাহিদ আর ইবন জুরাইজের কাছে ব্যতিক্রম মানে হিসাব থেকে রেহাই। আর মাআরিফের পছন্দ, ব্যতিক্রম মানে আগুনে আটকে থাকা থেকে রেহাই। এই আয়াতের জন্য সংগৃহীত উৎসে দুটি পাঠই আছে। এখানে কোনোটির পক্ষে রায় দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Multitude Without Reckoning",
          "bn": "বিনা হিসাবের এক বিশাল দল"
        },
        "p": [
          {
            "en": "Within its second sense, Ma'arif mentions a tradition that a segment of the Prophet's community will enter Paradise without having to account for their actions, and suggests the verse might refer to them. It names no source, so that mention cannot carry weight on its own. A report in Sahih al-Bukhari (6541) does speak of such a group. No commentary fetched for this verse attaches it to 74:39, so it is given here as a general narration, not as an explanation of the verse.",
            "bn": "দ্বিতীয় অর্থের আলোচনায় মাআরিফ এমন এক বর্ণনার কথা বলে, যাতে আছে নবী ﷺ-এর উম্মতের একটি অংশ আমলের হিসাব না দিয়েই জান্নাতে যাবে। সে ইঙ্গিত দেয়, আয়াতটি হয়তো তাদের কথাই বলছে। কিন্তু কোনো উৎসের নাম সে দেয় না, তাই শুধু এই উল্লেখের ওপর কিছু দাঁড় করানো যায় না। সহীহ বুখারীর একটি বর্ণনায় (৬৫৪১) এমন একটি দলের কথা সত্যিই আছে। তবে এই আয়াতের জন্য সংগৃহীত কোনো তাফসীর সেটিকে ৭৪:৩৯-এর সঙ্গে জুড়ে দেয়নি। তাই এখানে তা আসছে সাধারণ বর্ণনা হিসেবে, আয়াতের ব্যাখ্যা হিসেবে নয়।"
          },
          {
            "en": "Ibn Abbas narrated that the Prophet ﷺ said the nations were displayed to him, and Gabriel showed him a vast multitude, saying: \"Those are your followers, and those are seventy thousand (persons) in front of them who will neither have any reckoning of their accounts nor will receive any punishment.\" Asked why, Gabriel answered: \"For they used not to treat themselves with branding (cauterization) nor with Ruqya (get oneself treated by the recitation of some Verses of the Qur'an) and not to see evil omen in things, and they used to put their trust (only) in their Lord.\" Al-Bukhari includes it in his Sahih.",
            "bn": "ইবন আব্বাস (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন, তাঁর সামনে উম্মতগুলোকে পেশ করা হলো। জিবরাঈল (আঃ) তাঁকে এক বিশাল জনসমুদ্র দেখিয়ে বললেন: \"এরা আপনার উম্মত। আর এদের সামনে আছে সত্তর হাজার, যাদের কোনো হিসাব হবে না, কোনো শাস্তিও হবে না।\" কেন, জিজ্ঞেস করা হলে জিবরাঈল (আঃ) বললেন: \"কারণ তারা দাগ দিয়ে চিকিৎসা নিত না, ঝাড়ফুঁক চাইত না, কোনো কিছুতে অশুভ লক্ষণ দেখত না, আর তারা কেবল তাদের রবের ওপরই ভরসা করত।\" ইমাম বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে এনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaning on Grace, Not Earning",
          "bn": "উপার্জনে নয়, অনুগ্রহে ভর"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a saying from al-Qasim that moves the question from what a person did to what a person leans on. Every soul is taken by its earning, good or bad, except whoever relies on grace and mercy rather than on earning and service. Whoever relies on earning is held in pledge by it, and whoever relies on grace is not taken by it. Al-Baghawi relays the same saying from al-Qasim more briefly, without the words mercy and service.",
            "bn": "কুরতুবী কাসিমের একটি কথা লিখে রাখেন, যা প্রশ্নটাকে সরিয়ে নেয় মানুষ কী করেছে, সেখান থেকে মানুষ কিসের ওপর ভর করে আছে, সেখানে। প্রত্যেক প্রাণকে তার কামাই দিয়ে ধরা হবে, ভালো হোক বা মন্দ। তবে সে ছাড়া, যে নিজের কামাই আর খেদমতের ওপর নয়, আল্লাহর অনুগ্রহ আর রহমতের ওপর ভরসা করে। যে কামাইয়ের ওপর ভরসা করে, সে তারই দায়ে বন্ধক। আর যে অনুগ্রহের ওপর ভরসা করে, তাকে সেই কামাই দিয়ে ধরা হয় না। বাগাভীও কাসিম থেকে একই কথা আনেন, আরও সংক্ষেপে, রহমত আর খেদমত শব্দ দুটি ছাড়া।"
          },
          {
            "en": "Beside it al-Qurtubi places al-Hakam: they are those Allah chose for His service, so they did not enter the pledge, because they are Allah's servants and His chosen ones, and their earning did not harm them. He also gives al-Hasan and Ibn Kaysan together: they are the sincere Muslims, not held in pledge, because they paid what was due from them. Al-Baghawi has al-Hasan's half of this, the sincere Muslims, without the reason.",
            "bn": "এর পাশে কুরতুবী রাখেন হাকামের কথা: আল্লাহ যাদের নিজের খেদমতের জন্য বেছে নিয়েছেন, তারাই ডান দিকের লোক। তাই তারা বন্ধকের আওতায় পড়েনি। কারণ তারা আল্লাহর খাদেম, তাঁর বাছাই করা বান্দা, আর তাদের কামাই তাদের ক্ষতি করেনি। কুরতুবী হাসান আর ইবন কায়সানের কথাও একসঙ্গে আনেন: তারা খাঁটি মুসলমান, তারা বন্ধক নয়, কারণ তাদের ওপর যা পাওনা ছিল তা তারা আদায় করে দিয়েছে। বাগাভী হাসান থেকে শুধু প্রথম অংশটুকু আনেন, খাঁটি মুসলমান, কারণ ছাড়া।"
          },
          {
            "en": "These sayings pull in different directions. Al-Hasan and Ibn Kaysan ground the release in debts paid. Al-Qasim grounds it in relying on grace rather than on one's own earning. Al-Hakam grounds it in being chosen. Al-Qurtubi lists them one after another, with no word of preference, and al-Baghawi does the same with the ones he gives. A reader may feel the pull of each, but the sources leave them side by side and unreconciled, and this article does too.",
            "bn": "এ কথাগুলোর টান ভিন্ন ভিন্ন দিকে। হাসান আর ইবন কায়সানের কাছে মুক্তির ভিত্তি দেনা শোধ করা। কাসিমের কাছে ভিত্তি নিজের কামাই নয়, অনুগ্রহের ওপর ভরসা। হাকামের কাছে ভিত্তি আল্লাহর বাছাই। কুরতুবী একটার পর একটা লিখে গেছেন, কোনোটিকে প্রাধান্য দেননি। বাগাভীও যেগুলো এনেছেন, সেগুলো নিয়ে একই কাজ করেছেন। পাঠকের মনে প্রত্যেকটির টান লাগতে পারে। কিন্তু উৎসগুলো এগুলো পাশাপাশি রেখে দিয়েছে, মিলিয়ে দেয়নি। এ লেখাও তাই করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Foremost Stand",
          "bn": "অগ্রগামীরা কোথায় দাঁড়ান"
        },
        "p": [
          {
            "en": "Ma'arif raises a point about who is not named in the verse. Surah al-Waqi'a, it says, sorts people on the Plain of Gathering into three: the foremost, who are brought near to Allah; the companions of the right; and the companions of the left. That surah opens its sorting at 56:7, and you will be three kinds, and names the companions of the right at 56:27. Here, Ma'arif says, the ones brought near have been merged with the companions of the right, and only the latter are mentioned.",
            "bn": "মাআরিফ একটি বিষয় তোলে: আয়াতে কাদের নাম নেই। তার কথায়, সূরা ওয়াকিআ হাশরের ময়দানে মানুষকে তিনটি ভাগে ভাগ করে: অগ্রগামীরা, যারা আল্লাহর নৈকট্যপ্রাপ্ত; ডান দিকের লোকেরা; আর বাম দিকের লোকেরা। ওই সূরা এই ভাগ শুরু করে ৫৬:৭-এ, তোমরা হবে তিন দল। আর ডান দিকের লোকদের নাম আনে ৫৬:২৭-এ। মাআরিফ বলে, এখানে নৈকট্যপ্রাপ্তদের ডান দিকের লোকদের সঙ্গে মিলিয়ে ধরা হয়েছে, তাই শুধু পরের দলটির নাম এসেছে।"
          },
          {
            "en": "The word yamin itself gathers several pictures in Muqatil's glosses, which al-Baghawi gives one after another. In one, the companions of the right are those who stood on the right of Adam (AS) on the day of the covenant. In another, they are those given their books in their right hands. In a third, they are those who were mayamin 'ala anfusihim, people of good fortune for their own souls. Al-Qurtubi gives the first from Muqatil and the second as an unnamed view. One scene is at the beginning, one at the reckoning, one across a life.",
            "bn": "মুকাতিলের ব্যাখ্যায় 'ইয়ামীন' শব্দটি কয়েকটি ছবি ধরে রাখে, বাগাভী সেগুলো একটার পর একটা এনেছেন। এক ব্যাখ্যায় ডান দিকের লোক তারা, যারা অঙ্গীকারের দিনে আদম (আঃ)-এর ডান পাশে ছিল। আরেক ব্যাখ্যায় তারা, যাদের আমলনামা দেওয়া হবে ডান হাতে। তৃতীয় ব্যাখ্যায় তারা, যারা ছিল 'মায়ামীন আলা আনফুসিহিম', নিজেদের জন্য সৌভাগ্যবান। কুরতুবী প্রথমটি মুকাতিল থেকে আনেন, দ্বিতীয়টি আনেন নাম ছাড়া একটি মত হিসেবে। একটি ছবি শুরুর, একটি হিসাবের দিনের, আর একটি গোটা জীবনের।"
          }
        ]
      },
      {
        "h": {
          "en": "Hoping to Be the Exception",
          "bn": "ব্যতিক্রমের দলে থাকার আশা"
        },
        "p": [
          {
            "en": "The exception opens the scene of 74:40 and 74:41, in which the companions of the right, in gardens, ask about the criminals; the question itself, in 74:42, has its own article. The verse sets one company against another on that Day. It describes what the text describes, a company excepted and a company held, and it licenses nothing against any living person or community; no reader is given the right to place anyone alive in either group. Apart from the general report above, no commentary fetched here attaches a sound hadith to this verse.",
            "bn": "এই ব্যতিক্রম ৭৪:৪০ ও ৭৪:৪১-এর দৃশ্য খুলে দেয়, যেখানে ডান দিকের লোকেরা জান্নাতে বসে অপরাধীদের সম্পর্কে জিজ্ঞেস করে। ৭৪:৪২-এর প্রশ্নটি নিয়ে আলাদা লেখা আছে। আয়াতটি সেই দিনের দুটি দলকে মুখোমুখি দাঁড় করায়। পাঠ যা বর্ণনা করে, আয়াত শুধু তা-ই বর্ণনা করে: একটি দল ছাড়া পেল, আরেকটি দল আটকে রইল। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো অনুমতি দেয় না। জীবিত কাউকে কোনো দলে বসিয়ে দেওয়ার অধিকারও কোনো পাঠকের নেই। ওপরের সাধারণ বর্ণনাটি ছাড়া, এখানে সংগৃহীত কোনো তাফসীর এই আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি।"
          },
          {
            "en": "What the commentators leave the reader is two things to hold at once. The debts are real: al-Hasan and Ibn Kaysan tie release to paying what was due, and Ma'arif names the debts owed to Allah and to other people. Yet al-Qasim warns that leaning on one's own earning is itself a way of being held by it, and Ibn Zayd's reading says the excepted were forgiven, not flawless. Neither half cancels the other in the sources.",
            "bn": "তাফসীরকারেরা পাঠকের হাতে একসঙ্গে দুটি জিনিস তুলে দেন। দেনাগুলো সত্যি: হাসান আর ইবন কায়সান মুক্তিকে বেঁধে দেন পাওনা আদায়ের সঙ্গে, আর মাআরিফ নাম ধরে বলে আল্লাহর দেনা আর মানুষের দেনার কথা। আবার কাসিম সতর্ক করেন, নিজের কামাইয়ের ওপর ভর করাটাই তার দায়ে আটকে পড়ার একটা পথ। আর ইবন যায়দের ব্যাখ্যা বলে, ব্যতিক্রমী দলটি নির্দোষ ছিল না, ক্ষমা পেয়েছিল। উৎসগুলোতে এক দিক অন্য দিককে বাতিল করে না।"
          },
          {
            "en": "A reader can turn that into a daily practice without settling any of the disputes above. Pay today what is owed to Allah and to the people around you, because the companions of the right are described as those who paid. Ask forgiveness for what cannot be repaid, because the excepted are described as forgiven. And let the hope rest on His grace rather than on the size of a personal record, so that the deeds are done in earnest and the release is still asked for as a mercy.",
            "bn": "ওপরের কোনো মতভেদের মীমাংসা না করেও পাঠক একে রোজকার অভ্যাসে নিয়ে আসতে পারেন। আল্লাহর আর আশপাশের মানুষের যা পাওনা, তা আজই আদায় করুন, কারণ ডান দিকের লোকদের বর্ণনা এসেছে দেনা শোধকারী হিসেবে। যা শোধ করা আর সম্ভব নয়, তার জন্য মাফ চান, কারণ ব্যতিক্রমী দলের বর্ণনা এসেছে ক্ষমাপ্রাপ্ত হিসেবে। আর আশা রাখুন তাঁর অনুগ্রহের ওপর, নিজের আমলনামার আকারের ওপর নয়। তাহলে আমল হবে আন্তরিকভাবে, আর মুক্তি চাওয়া হবে রহমত হিসেবেই।"
          }
        ]
      }
    ]
  },
  "74:42": {
    "sections": [
      {
        "h": {
          "en": "What Put You There",
          "bn": "কিসে তোমাদের সেখানে নিল"
        },
        "p": [
          {
            "en": "Ma salakakum fi saqar: what put you into Saqar? Four Arabic words, and all four make a single question. The scene that frames it begins a few verses back. 74:38 says that every soul is held in pledge for what it has earned, and 74:39 excepts the companions of the right. 74:40 places them in gardens, asking, and 74:41 says whom they ask about: al-mujrimin, the criminals. Our verse then gives the question itself, and from 74:43 onward the people of the Fire answer it.",
            "bn": "মা সালাকাকুম ফী সাকার: কিসে তোমাদের সাকারে ঢোকাল? আরবিতে চারটি শব্দ, আর চারটি মিলে একটিমাত্র প্রশ্ন। দৃশ্যটা শুরু হয়েছে কয়েক আয়াত আগে। ৭৪:৩৮ বলে, প্রত্যেক প্রাণ নিজের অর্জনের দায়ে বন্ধক হয়ে আছে। ৭৪:৩৯ সেখান থেকে ডান দিকের লোকদের আলাদা করে নেয়। ৭৪:৪০ তাদের রাখে জান্নাতে, যেখানে তারা জিজ্ঞাসাবাদ করছে। ৭৪:৪১ জানায় কাদের নিয়ে প্রশ্ন: আল-মুজরিমীন, অপরাধীরা। তারপর আমাদের আয়াতে আসে প্রশ্নটা নিজেই, আর ৭৪:৪৩ থেকে জাহান্নামবাসীরা তার জবাব দেয়।"
          },
          {
            "en": "The Muyassar, which treats 74:39 to 74:47 as one passage, paraphrases the question in its own words: what made you enter Jahannam, and made you taste its blaze? It calls the questioners the sincere Muslims who freed their necks through obedience, and those asked about the disbelievers who committed crimes against themselves. Saqar is one of the Qur'an's names for the Fire. The surah has already used it in 74:26 and 74:27, which have their own place, and the Muyassar renders it plainly as Jahannam.",
            "bn": "মুয়াসসার ৭৪:৩৯ থেকে ৭৪:৪৭ পর্যন্ত আয়াতগুলোকে এক টানা অংশ ধরে ব্যাখ্যা করে। প্রশ্নটা সে নিজের ভাষায় বলে: কিসে তোমাদের জাহান্নামে ঢোকাল, আর তার লেলিহান আগুনের স্বাদ নিতে বাধ্য করল? প্রশ্নকারীদের সে বলে খাঁটি মুসলিম, যারা আনুগত্য দিয়ে নিজেদের গর্দান ছাড়িয়ে নিয়েছে। আর যাদের নিয়ে প্রশ্ন, তারা সেই কাফির, যারা নিজেদের উপর অপরাধ করেছে। সাকার কুরআনে জাহান্নামের একটি নাম। এই সূরা আগেই ৭৪:২৬ ও ৭৪:২৭ আয়াতে নামটি এনেছে, সেগুলোর আলোচনা আলাদা। মুয়াসসার এখানে সোজাসুজি একে জাহান্নাম বলে।"
          },
          {
            "en": "This article stays with the question: the verb at its centre, the way it is put, who is doing the asking, and what the commentators drew from its being asked at all. The four answers that follow are context here, not the subject. They are taken together in the article on 74:46, the last of the four, and are only sketched below.",
            "bn": "এই লেখা প্রশ্নটাকে ঘিরেই থাকবে। তার কেন্দ্রের ক্রিয়াপদ, প্রশ্ন করার ধরন, প্রশ্নকারী কারা, আর প্রশ্নটা যে আদৌ করা হলো, তা থেকে তাফসীরকারেরা কী বুঝেছেন। পরের চারটি জবাব এখানে প্রেক্ষাপট মাত্র, মূল বিষয় নয়। চারটির শেষটি ৭৪:৪৬, আর সেখানকার লেখায় চারটি একসঙ্গে আলোচিত হয়েছে। নিচে শুধু তার রেখাচিত্র থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thread Passed Through",
          "bn": "সুতো ঢোকানোর মতো"
        },
        "p": [
          {
            "en": "The verb is salakakum, from the root s-l-k. Al-Qurtubi glosses it with one word, adkhalakum, put you in, and illustrates the usage with an everyday sentence: salaktu al-khayta fi kadha, I threaded the string into such-and-such, meaning I passed it in. Al-Baghawi gives the same one-word gloss, adkhalakum, and adds only that they answered. So the question is not phrased as where are you, nor as who threw you there, but with a verb of passing something into a place.",
            "bn": "ক্রিয়াপদটি সালাকাকুম, স-ল-ক ধাতু থেকে। কুরতুবী এক শব্দে এর অর্থ বলেন: আদখালাকুম, তোমাদের ঢোকাল। ব্যবহারটা বোঝাতে তিনি রোজকার একটি বাক্য আনেন: সালাকতুল খাইতা ফী কাযা, আমি সুতোটা অমুক জিনিসে ঢোকালাম, অর্থাৎ ভেতরে গলিয়ে দিলাম। বাগাভীও একই শব্দে অর্থ দেন, আদখালাকুম, আর শুধু যোগ করেন যে তারা জবাব দিল। তাই প্রশ্নটা 'তোমরা কোথায়' বা 'কে তোমাদের ফেলল' এভাবে আসেনি। এসেছে এমন এক ক্রিয়া দিয়ে, যার মানে কোনো কিছুকে কোনো জায়গার ভেতরে চালিয়ে দেওয়া।"
          },
          {
            "en": "At-Tabari, commenting on the question, quotes 74:40 to 74:42 together. The companions of the right, he says, are in orchards, asking about the criminals who were put into Saqar: ayyu shay'in salakakum fi saqar, what thing put you into Saqar? As-Sa'di asks it in two parts: ayyu shay'in adkhalakum fiha, what thing brought you into it, wa bi-ayyi dhanbin istahaqqatumuha, and by which sin did you come to deserve it?",
            "bn": "প্রশ্নটির আলোচনায় তাবারী ৭৪:৪০ থেকে ৭৪:৪২ একসঙ্গে উদ্ধৃত করেছেন। তিনি বলেন, ডান দিকের লোকেরা বাগানে থেকে সেই অপরাধীদের ব্যাপারে জিজ্ঞেস করছে, যাদের সাকারে ঢোকানো হয়েছে: আইয়ু শাইয়িন সালাকাকুম ফী সাকার, কোন জিনিস তোমাদের সাকারে ঢোকাল? সা'দী প্রশ্নটাকে দুই ভাগে বলেন। আইয়ু শাইয়িন আদখালাকুম ফীহা: কোন জিনিস তোমাদের এতে ঢোকাল? ওয়া বিআইয়ি যানবিন ইসতাহাককতুমূহা: আর কোন গুনাহের কারণে তোমরা এর উপযুক্ত হলে?"
          },
          {
            "en": "Set side by side, the glosses agree on what is being asked. Nobody asks where the criminals are, which the questioners can see. They ask what brought them there. As-Sa'di's second clause adds a word of desert, istahaqqa, to deserve: the question already assumes that the Fire was earned and asks only by what. That sits with 74:38, which says every soul is held for what it has earned.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে বোঝা যায়, প্রশ্নের বিষয় নিয়ে সবাই একমত। অপরাধীরা কোথায় আছে, তা কেউ জিজ্ঞেস করছে না, সেটা তো প্রশ্নকারীরা দেখতেই পাচ্ছে। তারা জানতে চাইছে, কিসে ওদের সেখানে নিয়ে গেল। সা'দীর দ্বিতীয় অংশে আছে প্রাপ্যতার একটি শব্দ, ইসতাহাককা, উপযুক্ত হওয়া। অর্থাৎ প্রশ্নটা আগেই ধরে নিচ্ছে যে আগুন তাদের অর্জিত, জানতে চাইছে শুধু কিসের বিনিময়ে। এটা ৭৪:৩৮-এর সঙ্গে মেলে, যেখানে প্রত্যেক প্রাণ নিজের অর্জনের দায়ে আটক।"
          }
        ]
      },
      {
        "h": {
          "en": "Talk About Them, Then to Them",
          "bn": "ওদের নিয়ে কথা, তারপর ওদের সঙ্গে"
        },
        "p": [
          {
            "en": "74:40 gives the verb yatasa'alun, and the commentators fetched here take it in two ways. The Muyassar reads it as mutual: yas'alu ba'duhum ba'dan, some of them ask others, about the disbelievers. Al-Qurtubi, on 74:40, glosses it simply as yas'alun, they ask. Ibn Kathir, on 74:39 to 74:41, makes the criminals themselves the ones asked: yas'alun al-mujrimin, they ask the criminals, while the askers are in the upper chambers and the others in the lowest depths.",
            "bn": "৭৪:৪০ আয়াতের ক্রিয়াপদ ইয়াতাসাআলূন। এখানে যে তাফসীরগুলো দেখা হয়েছে, সেগুলো একে দুইভাবে বোঝে। মুয়াসসার একে পারস্পরিক অর্থে নেয়: ইয়াসআলু বা'দুহুম বা'দান, তাদের কেউ কেউ অন্যদের জিজ্ঞেস করে, কাফিরদের সম্পর্কে। কুরতুবী ৭৪:৪০-এ শুধু বলেন ইয়াসআলূন, তারা জিজ্ঞেস করে। আর ইবন কাসীর ৭৪:৩৯ থেকে ৭৪:৪১-এর আলোচনায় অপরাধীদেরকেই প্রশ্নের লক্ষ্য বানান: ইয়াসআলূনাল মুজরিমীন, তারা অপরাধীদের জিজ্ঞেস করে। তখন প্রশ্নকারীরা থাকে উঁচু প্রাসাদে, আর ওরা থাকে সবচেয়ে নিচের স্তরে।"
          },
          {
            "en": "The wording of 74:41 and 74:42 holds both readings together. The questioners ask 'an al-mujrimin, about the criminals, which is talk among themselves about others; then the question turns to the second person, what put you into Saqar. The passage moves from speaking of them to speaking to them. At-Tabari's paraphrase keeps that order: asking about the criminals, then the question put to them. Al-Qurtubi and al-Baghawi both gloss al-mujrimin, on 74:41, as al-mushrikin, those who associated partners with Allah.",
            "bn": "৭৪:৪১ ও ৭৪:৪২ আয়াতের শব্দবিন্যাসে দুটি পাঠই একসঙ্গে জায়গা পায়। প্রশ্নকারীরা জিজ্ঞেস করে আনিল মুজরিমীন, অপরাধীদের সম্পর্কে। এটা নিজেদের মধ্যে অন্যদের নিয়ে কথা। তারপর প্রশ্নটা সরাসরি সম্বোধনে চলে যায়: কিসে তোমাদের সাকারে ঢোকাল? অর্থাৎ ওদের নিয়ে কথা বলা থেকে ওদের সঙ্গে কথা বলায় পৌঁছে যাওয়া। তাবারীর ব্যাখ্যাও এই ক্রম ধরে রাখে, আগে অপরাধীদের সম্পর্কে জিজ্ঞাসা, পরে তাদের উদ্দেশে প্রশ্ন। কুরতুবী ও বাগাভী দুজনেই ৭৪:৪১-এ আল-মুজরিমীনের অর্থ বলেন আল-মুশরিকীন, অর্থাৎ যারা আল্লাহর সঙ্গে শরিক করত।"
          }
        ]
      },
      {
        "h": {
          "en": "Ease That Opens Into Talk",
          "bn": "নিশ্চিন্ত মনের আলাপ"
        },
        "p": [
          {
            "en": "As-Sa'di, on 74:40 and 74:41, explains how the question comes to be asked at all. In the gardens, he says, everything they sought has been attained for them, and rest and tranquillity are complete for them, until they turn to asking each other. The conversation carries them on until they ask about the criminals: what state have they reached, and have they found what Allah promised them? On his account the question rises out of ease. Nothing is left for the people of the right to want for themselves.",
            "bn": "প্রশ্নটা আদৌ কেন ওঠে, সা'দী ৭৪:৪০ ও ৭৪:৪১-এর ব্যাখ্যায় তা খুলে বলেন। জান্নাতে তাদের চাওয়া সবকিছু হাসিল হয়ে গেছে, আরাম আর প্রশান্তি পূর্ণ হয়েছে। তখন তারা একে অন্যকে জিজ্ঞেস করতে শুরু করে। আলাপ গড়াতে গড়াতে তারা অপরাধীদের কথা জানতে চায়: ওরা কোন অবস্থায় পৌঁছাল? আল্লাহ ওদের যা বলেছিলেন, ওরা কি তা পেয়েছে? সা'দীর বর্ণনায় প্রশ্নটা জন্মায় নিশ্চিন্ত অবস্থা থেকে। ডান দিকের লোকদের নিজেদের জন্য চাওয়ার আর কিছু বাকি নেই।"
          },
          {
            "en": "As-Sa'di then completes the scene with words from another surah. Some of them say to others: hal antum muttali'un, will you look down? Those are the words of 37:54, in a passage that opens in 37:50 with the same verb, yatasa'alun, and in which a man in Paradise recalls a companion who denied being raised and repaid. They look, as-Sa'di says, and see them in the midst of al-Jahim, being punished, close to the wording of 37:55. He reads the two scenes together, and in his telling the people of the right look before they speak.",
            "bn": "এরপর সা'দী অন্য এক সূরার কথা দিয়ে দৃশ্যটা পূর্ণ করেন। তাদের কেউ কেউ অন্যদের বলে: হাল আনতুম মুত্তালিঊন, তোমরা কি উঁকি দিয়ে দেখবে? কথাটা ৩৭:৫৪ আয়াতের। সেই অংশ শুরু হয় ৩৭:৫০ আয়াতে একই ক্রিয়াপদ ইয়াতাসাআলূন দিয়ে। সেখানে জান্নাতের এক লোক তার এমন এক সঙ্গীর কথা মনে করে, যে পুনরুত্থান আর প্রতিদান অস্বীকার করত। সা'দী বলেন, তারা উঁকি দেয় আর ওদের দেখতে পায় জাহীমের মাঝখানে, শাস্তি ভোগ করছে। কথাটা ৩৭:৫৫-এর শব্দের কাছাকাছি। তিনি দুই দৃশ্যকে একসঙ্গে পড়েন, আর তাঁর বর্ণনায় ডান দিকের লোকেরা কথা বলার আগে চোখে দেখে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "O So-and-So",
          "bn": "হে অমুক"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays from al-Kalbi a detail that makes the scene personal. A man from the people of Paradise, al-Kalbi says, asks a man from the people of the Fire by his name, saying to him: ya fulan, O so-and-so. Al-Qurtubi gives no chain for this; it is al-Kalbi's account of how the asking takes place. The verse itself names no one. On al-Kalbi's reading, though, the question is not called out to a crowd but put by one person to another whom he knows.",
            "bn": "কুরতুবী কালবী থেকে এমন একটি বর্ণনা আনেন, যা দৃশ্যটাকে ব্যক্তিগত করে তোলে। কালবী বলেন, জান্নাতবাসী এক লোক জাহান্নামবাসী এক লোককে তার নাম ধরে জিজ্ঞেস করবে, বলবে: ইয়া ফুলান, হে অমুক। কুরতুবী এর কোনো সনদ দেননি। জিজ্ঞাসাটা কীভাবে ঘটবে, এটা কালবীর দেওয়া বিবরণ। আয়াত নিজে কারও নাম নেয় না। তবে কালবীর পাঠে প্রশ্নটা ভিড়ের উদ্দেশে ছুড়ে দেওয়া হয় না। একজন মানুষ আরেকজনকে করে, যাকে সে চেনে।"
          },
          {
            "en": "Al-Qurtubi then records two readings that carry the call inside the verse. In the reading of Abdullah ibn az-Zubayr: ya fulanu ma salakaka fi saqar, O so-and-so, what put you into Saqar, with a singular you. And from Ibn az-Zubayr again: Umar ibn al-Khattab read, ya fulanu ma salakakum fi saqar. Al-Qurtubi settles the status of both at once. This, he says, is a reading by way of explanation; it is not Qur'an, as some who attacked the Qur'an claimed. He credits that judgement to Abu Bakr ibn al-Anbari.",
            "bn": "এরপর কুরতুবী এমন দুটি পাঠ উল্লেখ করেন, যেখানে এই ডাক আয়াতের ভেতরেই ঢুকে আছে। আবদুল্লাহ ইবনুয যুবাইর (রাঃ)-এর পাঠে: ইয়া ফুলানু মা সালাকাকা ফী সাকার, হে অমুক, কিসে তোমাকে সাকারে ঢোকাল, এখানে 'তোমাকে' একবচন। আবার ইবনুয যুবাইর (রাঃ) থেকেই: উমর ইবনুল খাত্তাব (রাঃ) পড়েছিলেন, ইয়া ফুলানু মা সালাকাকুম ফী সাকার। দুটির মর্যাদা কুরতুবী সঙ্গে সঙ্গেই স্পষ্ট করেন। তিনি বলেন, এটা ব্যাখ্যার উদ্দেশ্যে পড়া। কুরআনের সমালোচকেরা যেমন দাবি করেছে, এটা তেমন কুরআনের অংশ নয়। এই সিদ্ধান্তের কৃতিত্ব তিনি দেন আবু বকর ইবনুল আনবারীকে।"
          },
          {
            "en": "The care in that ruling matters. What is recited is the verse as it stands, four words with a plural you. What al-Qurtubi preserves is that early readers, explaining the verse aloud, voiced the call by name within it, and that this was understood as explanation and not as revealed text. It adds no word to the Qur'an. It does show how those early readers heard the question: as something addressed, face to face, to a person and not to a category.",
            "bn": "সিদ্ধান্তটার এই সতর্কতা গুরুত্বপূর্ণ। তিলাওয়াত হয় আয়াতটি যেমন আছে তেমনই, চারটি শব্দে, বহুবচনের 'তোমাদের' দিয়ে। কুরতুবী যা সংরক্ষণ করেছেন তা হলো, প্রথম যুগের পাঠকেরা আয়াতটি ব্যাখ্যা করতে গিয়ে মুখে নাম ধরে ডাকার কথাটা জুড়ে পড়েছেন, আর সেটাকে ব্যাখ্যা হিসেবেই বোঝা হয়েছে, নাযিল হওয়া পাঠ হিসেবে নয়। এতে কুরআনে কোনো শব্দ যোগ হয় না। তবে বোঝা যায়, সেই পাঠকেরা প্রশ্নটা কীভাবে শুনেছিলেন। কোনো শ্রেণির উদ্দেশে নয়, মুখোমুখি একজন মানুষের উদ্দেশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Could Ask Such a Thing",
          "bn": "এমন প্রশ্ন করবে কে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a further account of the asking, under wa-qila, it was said. The believers ask the angels about their relatives, and the angels ask the idolaters: ma salakakum fi saqar. On this account the question passes through an intermediary. Al-Qurtubi then quotes al-Farra: in this is what strengthens the view that the companions of the right are al-wildan, the children, because they do not know sins. The question, on that reasoning, suits someone who has never carried a sin and does not know what sin leads to.",
            "bn": "জিজ্ঞাসার আরেকটি বিবরণ কুরতুবী আনেন 'ওয়া কীলা', বলা হয়েছে, এই শব্দে। মুমিনরা ফেরেশতাদের কাছে নিজেদের আত্মীয়দের কথা জানতে চাইবে, আর ফেরেশতারা মুশরিকদের জিজ্ঞেস করবে: মা সালাকাকুম ফী সাকার। এই বিবরণে প্রশ্নটা পৌঁছায় মাঝখানের কারও মাধ্যমে। এরপর কুরতুবী ফাররার কথা উদ্ধৃত করেন: এতে সেই মতটি জোরালো হয় যে ডান দিকের লোকেরা হলো আল-উইলদান, শিশুরা, কারণ তারা গুনাহ চেনে না। এই যুক্তিতে প্রশ্নটা তারই মুখে মানায়, যে কখনো গুনাহের বোঝা বয়নি, তাই জানে না গুনাহ কোথায় নিয়ে যায়।"
          },
          {
            "en": "At-Tabari, on 74:39 and 74:40, sets out the disagreement over who the companions of the right are in this place. Through Zadhan, Ali said they are the children of the Muslims, and in other chains al-wildan, the children. Through Abu Zabyan, Ibn Abbas said they are the angels. At-Tabari explains what both views share: these questioners had no sins, for anyone of Adam's children who reached the age of obligation already knew that no one is punished except for disobedience, and so would not need to ask. The chains are given in full in the article on 74:38.",
            "bn": "এই জায়গায় ডান দিকের লোক কারা, সে নিয়ে মতভেদ তাবারী তুলে ধরেন ৭৪:৩৯ ও ৭৪:৪০-এর আলোচনায়। যাযানের সূত্রে আলী (রাঃ) বলেছেন, তারা মুসলিমদের শিশু সন্তান, আর অন্য সনদে, আল-উইলদান, শিশুরা। আবু যাবইয়ানের সূত্রে ইবন আব্বাস (রাঃ) বলেছেন, তারা ফেরেশতা। দুই মতের মিলটাও তাবারী ব্যাখ্যা করেন: এই প্রশ্নকারীদের কোনো গুনাহ ছিল না। কারণ আদম সন্তানদের যে-ই দায়িত্বের বয়সে পৌঁছেছে, সে আগেই জানে যে নাফরমানি ছাড়া কাউকে শাস্তি দেওয়া হয় না। তাই তার এ প্রশ্ন করার দরকার পড়ত না। সনদগুলো পুরোপুরি আছে ৭৪:৩৮-এর লেখায়।"
          },
          {
            "en": "Others take the phrase more widely. Al-Qurtubi, on 74:39, adds that al-Hasan and Ibn Kaysan said they are the sincere Muslims, not pledged because they paid what was owed, and that through Abu Zabyan Ibn Abbas said they are the Muslims; at-Tabari's report through the same narrator says the angels. Al-Baghawi lists, among other views, children, angels and those given their books in their right hands, and the Muyassar calls them the sincere Muslims. The sources keep these views side by side, and this article leaves them there.",
            "bn": "অন্যরা শব্দটাকে আরও বিস্তৃত অর্থে নেন। কুরতুবী ৭৪:৩৯-এ যোগ করেন, হাসান ও ইবন কায়সান বলেছেন, তারা খাঁটি মুসলিম। তারা বন্ধক থাকে না, কারণ নিজেদের দায় তারা শোধ করেছে। তিনি আরও আনেন, আবু যাবইয়ানের সূত্রে ইবন আব্বাস (রাঃ) বলেছেন, তারা মুসলিমরা। অথচ একই বর্ণনাকারীর সূত্রে তাবারীর বর্ণনায় আছে ফেরেশতা। বাগাভী আরও কয়েকটি মতের সঙ্গে উল্লেখ করেন শিশু, ফেরেশতা, আর যাদের আমলনামা ডান হাতে দেওয়া হবে। মুয়াসসার তাদের বলে খাঁটি মুসলিম। উৎসগুলো এই মতগুলোকে পাশাপাশি রেখেছে, এই লেখাও সেভাবেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Clause Begins With We",
          "bn": "প্রতিটি জবাব 'আমরা' দিয়ে"
        },
        "p": [
          {
            "en": "From 74:43 the people of the Fire answer. At-Tabari, on 74:43, names the speakers outright: qala al-mujrimun lahum, the criminals said to them, we were not, in the world, of those who prayed to Allah. Four answers follow: no prayer, no feeding of the poor, plunging into falsehood with those who plunged, and denying the Day of Recompense until the certainty came. Ibn Kathir reads the first two as not worshipping Allah and not doing good to His creatures. The article on 74:46 takes the four together.",
            "bn": "৭৪:৪৩ থেকে জাহান্নামবাসীরা জবাব দেয়। তাবারী ৭৪:৪৩-এ বক্তাদের নাম সরাসরি বলে দেন: কালাল মুজরিমূনা লাহুম, অপরাধীরা তাদের বলল, দুনিয়াতে আমরা আল্লাহর জন্য নামায আদায়কারীদের দলে ছিলাম না। এরপর চারটি জবাব: নামায পড়িনি, মিসকিনকে খাওয়াইনি, বাজে কথায় মগ্ন লোকদের সঙ্গে আমরাও মগ্ন থাকতাম, আর নিশ্চিত বিষয়টি আসা পর্যন্ত প্রতিদান দিবসকে অস্বীকার করতাম। প্রথম দুটির অর্থ ইবন কাসীর বলেন: আমরা আল্লাহর ইবাদত করিনি, তাঁর সৃষ্টির প্রতি সদাচরণও করিনি। চারটি জবাবের একত্র আলোচনা আছে ৭৪:৪৬-এর লেখায়।"
          },
          {
            "en": "One feature of the exchange belongs to this verse. The question asked for a cause, and the answer supplies causes, every one of them the speakers' own. Each clause opens with we: lam naku, we were not; kunna, we used to. Even the plunging is something they did, alongside others. These verses describe what the text describes, a company the Qur'an calls criminals, answering on that Day. They license nothing against any living person or community, and give no reader the right to place anyone alive among those asked.",
            "bn": "এই আদান-প্রদানের একটা দিক এই আয়াতেরই। প্রশ্ন জানতে চেয়েছিল কারণ, আর জবাবে আসে কারণের তালিকা, যার প্রতিটি বক্তাদের নিজেদের কাজ। প্রতিটি জবাব শুরু হয় 'আমরা' দিয়ে: লাম নাকু, আমরা ছিলাম না; কুন্না, আমরা করতাম। অন্যদের সঙ্গে মিলে বাজে কথায় মগ্ন হওয়াটাও তাদের নিজেদেরই কাজ। আয়াতগুলো শুধু সেটুকুই বর্ণনা করে, যা পাঠে আছে: কুরআন যাদের অপরাধী বলেছে, সেই দিনে তাদের জবাবদিহি। এগুলো জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। জীবিত কাউকে প্রশ্নের মুখোমুখি ওই দলে ফেলার অধিকারও কোনো পাঠককে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing the Question Early",
          "bn": "প্রশ্নটা আগেভাগে শোনা"
        },
        "p": [
          {
            "en": "No commentary read here attaches a hadith to this verse, so none is quoted here. The narration Ibn Kathir cites in this passage, about the certainty coming to Uthman ibn Maz'un, belongs to 74:47 and its sense of certainty as death, and it is treated in the article on 74:46. What the commentators give for this verse is the question itself, its verb and its manner.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। এই অংশে ইবন কাসীর উসমান ইবন মাযঊন (রাঃ)-এর কাছে নিশ্চিত বিষয়টি আসার যে বর্ণনা আনেন, তা ৭৪:৪৭-এর সঙ্গে সম্পর্কিত, যেখানে নিশ্চিত বিষয় মানে মৃত্যু। সেটার আলোচনা আছে ৭৪:৪৬-এর লেখায়। এই আয়াতের জন্য তাফসীরকারেরা দিয়েছেন প্রশ্নটাই, তার ক্রিয়াপদ আর প্রশ্নের ধরন।"
          },
          {
            "en": "In the scene, the question comes when nothing can change. The people of the right are already in the gardens, and the answer of the others is a record, not a plan. Yet the surah has framed it with 74:37, a warning to whoever among you wills to go forward or to stay behind. Read in this world, the question has not yet been put to anyone. A reader can put it to himself now: what thing is threading me, step by step, toward where I will end?",
            "bn": "দৃশ্যের ভেতরে প্রশ্নটা আসে এমন সময়ে, যখন আর কিছু বদলানোর উপায় নেই। ডান দিকের লোকেরা ততক্ষণে জান্নাতে, আর অন্যদের জবাব একটা হিসাবের খতিয়ান, ভবিষ্যতের পরিকল্পনা নয়। তবু সূরাটি এর আগে ৭৪:৩৭ রেখেছে: সতর্কবাণী তোমাদের মধ্যে তার জন্য, যে এগিয়ে যেতে চায় বা পিছিয়ে থাকতে চায়। এই দুনিয়ায় বসে পড়লে প্রশ্নটা এখনো কাউকে করা হয়নি। পাঠক এখনই নিজেকে প্রশ্নটা করতে পারেন: কোন জিনিস আমাকে ধাপে ধাপে আমার শেষ ঠিকানার দিকে গলিয়ে নিয়ে যাচ্ছে?"
          },
          {
            "en": "As-Sa'di's second clause sharpens it: by which sin. The four answers that follow are ordinary things, a prayer, a meal, a conversation, a belief, and each is within reach on an ordinary day. The question that the people of the right will ask out of ease can be asked today out of concern, while an answer can still be changed by what a person does next. That is the use of hearing it early: not to picture others below, but to check the thread in one's own hand.",
            "bn": "সা'দীর দ্বিতীয় অংশ প্রশ্নটাকে আরও ধারালো করে: কোন গুনাহের কারণে? পরের চারটি জবাবে আছে খুব সাধারণ জিনিস। একটা নামায, এক বেলার খাবার, একটা আড্ডা, একটা বিশ্বাস। প্রতিটিই সাধারণ যে কোনো দিনে হাতের নাগালে থাকে। ডান দিকের লোকেরা যে প্রশ্ন করবে নিশ্চিন্ত মনে, আজ তা করা যায় দুশ্চিন্তা নিয়ে, যখন মানুষের পরের কাজ দিয়ে জবাবটা এখনো বদলানো সম্ভব। আগেভাগে শোনার লাভ এখানেই। নিচের অন্যদের ছবি আঁকা নয়, নিজের হাতের সুতোটা যাচাই করে দেখা।"
          }
        ]
      }
    ]
  },
  "74:46": {
    "sections": [
      {
        "h": {
          "en": "The Last of Four Answers",
          "bn": "চার জবাবের শেষটি"
        },
        "p": [
          {
            "en": "Wa-kunna nukadhdhibu bi-yawmi al-din: and we used to deny the Day of Recompense. Four Arabic words, and the last of four answers. In 74:40 to 74:42 the people of the right, in gardens, ask about the criminals: what put you into Saqar? The reply begins in 74:43 and runs to this verse. We were not of those who prayed; we did not feed the poor; we used to plunge into idle talk with those who plunged. Then comes the fourth admission, the confession this article stays with.",
            "bn": "ওয়া কুন্না নুকাযযিবু বিইয়াওমিদ্দীন: আর আমরা প্রতিফল দিবসকে অস্বীকার করতাম। আরবিতে চারটি শব্দ, আর চারটি জবাবের এটাই শেষটি। ৭৪:৪০ থেকে ৭৪:৪২ আয়াতে ডান দিকের লোকেরা জান্নাতে বসে অপরাধীদের সম্পর্কে জানতে চায়: কিসে তোমাদের সাকারে নিয়ে গেল? জবাব শুরু হয় ৭৪:৪৩ আয়াতে, চলে এই আয়াত পর্যন্ত। আমরা নামাজিদের দলে ছিলাম না। মিসকীনকে খাওয়াতাম না। যারা বাজে আলাপে ডুবে থাকত, তাদের সঙ্গে আমরাও ডুবে থাকতাম। এরপর আসে চতুর্থ স্বীকারোক্তি। এ লেখা সেটাকে নিয়েই।"
          },
          {
            "en": "Al-Muyassar reads the passage as a whole, from 74:39 to 74:47, and its paraphrase lets the four admissions fall in order before ending on death: we used to deny the Day of Reckoning and Requital, until death came to us while we were still in those errors and wrongs. Verse 74:38, on every soul held in pledge for what it earned, has its own article and is not repeated here. This article asks what kind of denial is being confessed, and what the commentators tie it to.",
            "bn": "মুয়াসসার ৭৪:৩৯ থেকে ৭৪:৪৭ পর্যন্ত পুরো অংশটা একসঙ্গে ব্যাখ্যা করে। তার সরল ভাষ্যে চারটি স্বীকারোক্তি পরপর আসে, আর শেষ হয় মৃত্যুতে গিয়ে: আমরা হিসাব ও প্রতিদানের দিনকে অস্বীকার করতাম, শেষে মৃত্যু এসে গেল, তখনো আমরা সেই গোমরাহি আর মন্দ কাজের মধ্যেই ছিলাম। প্রত্যেক প্রাণ নিজের কামাইয়ের কাছে বন্ধক, ৭৪:৩৮ আয়াতের এই কথা নিয়ে আলাদা লেখা আছে, এখানে তা আর বলা হবে না। এ লেখার প্রশ্ন দুটি। এখানে কোন ধরনের অস্বীকারের কথা স্বীকার করা হচ্ছে? আর তাফসীরকারেরা একে কিসের সঙ্গে জুড়ে দেন?"
          }
        ]
      },
      {
        "h": {
          "en": "From Absence to Habit",
          "bn": "না-থাকা থেকে অভ্যাসে"
        },
        "p": [
          {
            "en": "All four admissions are built on the verb kana, to be. The first two negate it: lam naku min al-musallin, we were not of those who prayed, and wa-lam naku nut'imu al-miskin, nor did we feed the poor. The last two affirm it: kunna nakhudu, we used to plunge, and kunna nukadhdhibu, we used to deny. The confession turns from what was missing in their lives to what was present in them. Paired with a present-tense verb, kunna describes something repeated, which is why the translations say used to.",
            "bn": "চারটি স্বীকারোক্তিই গড়া ‘কানা’ ক্রিয়ার উপর, যার মানে ছিল বা হওয়া। প্রথম দুটিতে ক্রিয়াটা না-বাচক: লাম নাকু মিনাল মুসাল্লীন, আমরা নামাজিদের দলে ছিলাম না, আর ওয়া লাম নাকু নুত‘ইমুল মিসকীন, মিসকীনকেও খাওয়াতাম না। শেষ দুটিতে হ্যাঁ-বাচক: কুন্না নাখূদু, আমরা ডুবে থাকতাম, আর কুন্না নুকাযযিবু, আমরা অস্বীকার করতাম। স্বীকারোক্তির মোড় তাই ঘুরে যায়। প্রথমে আসে জীবনে যা ছিল না, তারপর যা ছিল। বর্তমান কালের ক্রিয়ার সঙ্গে বসলে ‘কুন্না’ বারবার ঘটা কাজের কথা বলে। অনুবাদগুলো তাই লেখে ‘করতাম’।"
          },
          {
            "en": "So the denial confessed here was not one remark made on one bad day. It was a practice. The verb nukadhdhibu, from the root k-dh-b, means to call something false. At-Tabari and al-Qurtubi both explain it through its opposite, tasdiq, affirming as true. At-Tabari has them say: we did not affirm reward, nor punishment, nor reckoning. Al-Qurtubi: we were not affirming the Day of Resurrection. In both readings the denial is a yes that was withheld, again and again, for as long as they lived.",
            "bn": "এখানে যে অস্বীকারের কথা, তা তাই কোনো খারাপ দিনে মুখ ফসকে বলা একটা মন্তব্য নয়। ছিল নিয়মিত চর্চা। নুকাযযিবু এসেছে ক-য-ব ধাতু থেকে, মানে কোনো কিছুকে মিথ্যা বলা। তাবারী ও কুরতুবী দুজনেই শব্দটা বুঝিয়েছেন তার উল্টো শব্দ দিয়ে। সেই শব্দ তাসদীক, অর্থাৎ সত্য বলে মেনে নেওয়া। তাবারীর ভাষ্যে তারা বলছে: আমরা না সওয়াব মানতাম, না শাস্তি, না হিসাব। কুরতুবীর ভাষ্যে: আমরা কিয়ামতের দিনকে সত্য বলে মানতাম না। দুই ব্যাখ্যাতেই অস্বীকার মানে যে ‘হ্যাঁ’ বলার ছিল, তা আটকে রাখা। বারবার, সারা জীবন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day Named by Its Due",
          "bn": "যে দিনের নাম তার প্রাপ্য দিয়ে"
        },
        "p": [
          {
            "en": "English renderings of yawm al-din vary: the translation on this page gives the Day of Recompense, while the English of al-Jalalayn and of Tanwir al-Miqbas gives the Day of Judgement. The commentators unpack the phrase rather than pick one word. At-Tabari: the day of requital, of reward and of punishment. Al-Qurtubi: the Day of Resurrection, the day of requital and judgement. Al-Muyassar: the day of reckoning and requital. Al-Jalalayn: the Day of Resurrection and Requital.",
            "bn": "ইয়াওমুদ্দীনের ইংরেজি অনুবাদ এক রকম নয়। এই পাতার অনুবাদে আছে প্রতিফল দিবস, আর জালালাইন ও তানবীরুল মিকবাসের ইংরেজি অনুবাদে বিচার দিবস। তাফসীরকারেরা কোনো একটা শব্দ বেছে নেন না, বরং কথাটা খুলে বলেন। তাবারী বলেন, সেটা বদলা দেওয়ার দিন, সওয়াব আর শাস্তির দিন। কুরতুবী বলেন, কিয়ামতের দিন, প্রতিদান ও ফয়সালার দিন। মুয়াসসার বলে, হিসাব আর প্রতিদানের দিন। জালালাইন বলে, পুনরুত্থান আর প্রতিদানের দিন।"
          },
          {
            "en": "As-Sa'di's gloss reaches furthest. Yawm al-din, he says, is the place where deeds are requited, and where Allah's dominion and His just judgement become plain to all of creation. Tanwir al-Miqbas puts the denial into their mouths as speech: we used to say that the Day of Reckoning would never happen. Al-Baghawi, for his part, simply restates the verse and adds nothing to it. None of the commentators consulted here treats the phrase as unclear; they differ only in how much of it they spell out.",
            "bn": "সবচেয়ে দূর পর্যন্ত যায় সা'দীর ব্যাখ্যা। তাঁর কথায়, ইয়াওমুদ্দীন হলো সেই জায়গা, যেখানে আমলের প্রতিদান দেওয়া হবে। সেদিন আল্লাহর রাজত্ব আর তাঁর ন্যায়বিচার গোটা সৃষ্টির সামনে খোলাখুলি প্রকাশ পাবে। তানবীরুল মিকবাস অস্বীকারটাকে তাদের মুখের কথা হিসেবে আনে: আমরা বলতাম, হিসাবের দিন কখনো আসবে না। বাগাভী শুধু আয়াতটা আবার উল্লেখ করেন, কিছু যোগ করেন না। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই কথাটাকে অস্পষ্ট মনে করে না। পার্থক্য কেবল কে কতটা খুলে বলেছেন, সেখানে।"
          },
          {
            "en": "What the glosses share is that din here names a day on which deeds receive their due. To deny it is more than doubting an event on some future calendar. At-Tabari spells out the content as three refusals held together: no reward, no punishment, no reckoning. A person who refuses all three has, in effect, decided that nothing he does is carried forward. Seen that way, the fourth admission is less an extra item on the list than a statement about how the whole life was weighed.",
            "bn": "সব ব্যাখ্যায় একটা কথা মেলে। এখানে দ্বীন বলতে বোঝায় সেই দিন, যেদিন প্রতিটি আমল তার প্রাপ্য পাবে। তাই এই দিনকে অস্বীকার করা মানে ভবিষ্যতের কোনো এক তারিখের ঘটনায় শুধু সন্দেহ করা নয়। তাবারী এর ভেতরটা খুলে দেখান তিনটি একসঙ্গে ধরা অস্বীকারে: সওয়াব নেই, শাস্তি নেই, হিসাব নেই। যে এই তিনটিই মানে না, সে আসলে ঠিক করে নিয়েছে, তার কোনো কাজই সামনে বয়ে যাবে না। এভাবে দেখলে চতুর্থ স্বীকারোক্তি তালিকায় বাড়তি একটা দফা নয়। গোটা জীবনটাকে সে কোন পাল্লায় মেপেছিল, এ তারই বিবরণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Talk That Hardens Into Denial",
          "bn": "আড্ডা যখন অস্বীকারে জমাট বাঁধে"
        },
        "p": [
          {
            "en": "As-Sa'di ties this verse to the one before it. Denying the Day, he says, is among the effects of plunging into falsehood, for that plunging is a denial of the truth, and among the truest of truths is the Day of Din. Read his way, the third and fourth admissions are not two separate faults but cause and result. The idle talk of 74:45 came first, and the denial of 74:46 grew out of it. The other commentators consulted here list the two side by side without drawing that line.",
            "bn": "সা'দী এই আয়াতকে আগের আয়াতের সঙ্গে বেঁধে দেন। তাঁর কথায়, বাতিল কথায় ডুবে থাকার একটা ফল হলো এই দিনকে অস্বীকার করা। কারণ ওভাবে ডুবে থাকা মানেই সত্যকে মিথ্যা বলা, আর সবচেয়ে বড় সত্যগুলোর একটি প্রতিদান দিবস। তাঁর পাঠে তৃতীয় আর চতুর্থ স্বীকারোক্তি আলাদা দুটি দোষ নয়। একটি কারণ, অন্যটি তার ফল। ৭৪:৪৫ আয়াতের বাজে আলাপ আগে এসেছে, আর ৭৪:৪৬ আয়াতের অস্বীকার জন্মেছে তা থেকে। এখানে দেখা অন্য তাফসীরগুলো দুটিকে পাশাপাশি রাখে, এমন যোগসূত্র টানে না।"
          },
          {
            "en": "Ibn Kathir explains the plunging of 74:45 as speaking about what they had no knowledge of, and carries from Qatadah: every time someone went astray, we went astray with them. Placed beside as-Sa'di's link, the picture is of a denial that was social before it was settled. It was talked into place, in company, by people echoing one another. That is a reading of how the verses sit together, not a claim any one commentator makes in full, and it is offered here only as that.",
            "bn": "৭৪:৪৫ আয়াতের ডুবে থাকাকে ইবন কাসীর ব্যাখ্যা করেন এভাবে: যে বিষয়ে জ্ঞান নেই, সে বিষয়ে কথা বলা। সঙ্গে কাতাদার কথা আনেন: কেউ পথ হারালেই আমরাও তার সঙ্গে পথ হারাতাম। সা'দীর যোগসূত্রের পাশে রাখলে একটা ছবি ফুটে ওঠে। অস্বীকারটা মনে পাকা হওয়ার আগে ছিল দলবদ্ধ ব্যাপার। আসরে বসে, একে অন্যের কথার প্রতিধ্বনি তুলে, কথায় কথায় তা জায়গা করে নিয়েছিল। এটা আয়াতগুলো পাশাপাশি পড়ে পাওয়া একটা পাঠ। কোনো একজন তাফসীরকার পুরোটা এভাবে বলেননি। এখানে কথাটা সেভাবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Beneath Prayer and Bread",
          "bn": "নামাজ আর খাবারের গভীরে"
        },
        "p": [
          {
            "en": "The first two admissions are context here, not the subject, but the commentators' short glosses on them help place the fourth. Ibn Kathir reads 74:43 and 74:44 as: we did not worship Allah, nor did we do good to His creatures of our own kind. As-Sa'di reads them as: no sincerity towards the One worshipped, and no benefit to creatures in need. In both readings the first two answers cover the two directions of duty, upward to Allah and outward to people.",
            "bn": "প্রথম দুটি স্বীকারোক্তি এখানে আলোচনার বিষয় নয়, প্রেক্ষাপট মাত্র। তবু সেগুলোর উপর তাফসীরকারদের ছোট ব্যাখ্যা চতুর্থটিকে জায়গামতো বসাতে সাহায্য করে। ইবন কাসীর ৭৪:৪৩ ও ৭৪:৪৪ পড়েন এভাবে: আমরা আল্লাহর ইবাদত করিনি, আর আমাদের মতো তাঁর সৃষ্টির প্রতি সদয় আচরণও করিনি। সা'দীর পাঠে: মাবুদের প্রতি ইখলাস ছিল না, আর অভাবী সৃষ্টির কোনো উপকারও ছিল না। দুই পাঠেই প্রথম দুই জবাব দায়িত্বের দুই দিক ঢেকে দেয়। একটি আল্লাহর হক, অন্যটি মানুষের হক।"
          },
          {
            "en": "Ibn Kathir names the root elsewhere in the passage. On 74:53, nay, but they do not fear the Hereafter, he says they were corrupted only by their lack of faith in it and their rejection of its coming. That comment belongs to a later verse about the same people, not to this one, yet it points where 74:46 points. A prayer and a meal given to the poor both pay out mostly beyond this world. The text sets the denial beside their absence and leaves the reader to hear how the four belong together.",
            "bn": "মূলটা কোথায়, ইবন কাসীর তা বলেছেন এই অংশেরই আরেক জায়গায়। ৭৪:৫৩ আয়াতে আছে: না, বরং তারা আখিরাতকে ভয় করে না। সেখানে তিনি বলেন, তাদের নষ্ট করেছে কেবল আখিরাতের প্রতি ঈমানের অভাব আর তা আসবে বলে না মানা। মন্তব্যটা একই লোকদের নিয়ে পরের এক আয়াতের, এই আয়াতের নয়। তবু তা সেদিকেই আঙুল তোলে, যেদিকে ৭৪:৪৬ তোলে। নামাজ আর গরিবের মুখে তুলে দেওয়া খাবার, দুটোরই প্রতিদান মূলত এই দুনিয়ার বাইরে। আয়াত দুটির না-থাকার পাশে অস্বীকারটাকে রেখে দেয়। চারটি কথা কীভাবে এক সুতোয় গাঁথা, তা পাঠকের কানে আপনিই ধরা দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Until the Certain Thing Arrived",
          "bn": "নিশ্চিত বিষয়টি আসা পর্যন্ত"
        },
        "p": [
          {
            "en": "The habit had an end point, and 74:47 names it: hatta atana al-yaqin, until the certainty came to us. At-Tabari glosses it as death, the death that is known for certain. Al-Qurtubi says death came and descended upon us, and cites 15:99, worship your Lord until the certainty comes to you. Ibn Kathir also says death and gives the same cross-reference. As-Sa'di has them say: we persisted in this corrupt way until the certainty, meaning death.",
            "bn": "অভ্যাসটার একটা শেষ বিন্দু ছিল, ৭৪:৪৭ আয়াত তার নাম বলে দেয়: হাত্তা আতানাল ইয়াকীন, শেষে আমাদের কাছে নিশ্চিত বিষয়টি এসে গেল। তাবারী এর ব্যাখ্যা করেন মৃত্যু দিয়ে, সেই মৃত্যু, যার আসা নিয়ে কোনো সন্দেহ নেই। কুরতুবী বলেন, মৃত্যু এসে আমাদের উপর নেমে এল। সঙ্গে আনেন ১৫:৯৯ আয়াত: তোমার রবের ইবাদত করো, যতক্ষণ না নিশ্চিত বিষয়টি তোমার কাছে আসে। ইবন কাসীরও মৃত্যুর কথাই বলেন, একই আয়াতের উল্লেখসহ। সা'দীর ভাষ্যে তারা বলছে: আমরা এই ভ্রান্ত পথেই অটল ছিলাম ইয়াকীন পর্যন্ত, অর্থাৎ মৃত্যু পর্যন্ত।"
          },
          {
            "en": "As-Sa'di then adds what death meant for them: when they died upon disbelief, every means of escape became impossible, and the door of hope was shut in their faces. Al-Muyassar's paraphrase makes the same point by timing: death came while they were still in those errors. Maududi, in Tafhim al-Qur'an, reads the word more widely. The inevitable, he writes, implies death as well as the Hereafter. The other commentators consulted here name death alone; the difference is kept as it stands.",
            "bn": "মৃত্যু তাদের জন্য কী বয়ে এনেছিল, সা'দী তাও বলেন। কুফরের উপর মারা যাওয়ার পর বাঁচার সব কৌশল অসম্ভব হয়ে গেল, আশার দরজা তাদের মুখের উপর বন্ধ হয়ে গেল। মুয়াসসার একই কথা বলে সময়টা ধরিয়ে দিয়ে: মৃত্যু যখন এল, তখনো তারা সেই গোমরাহির মধ্যেই ছিল। তাফহীমুল কুরআনে মওদূদী শব্দটাকে আরও বিস্তৃত অর্থে নেন। তাঁর মতে এখানে অনিবার্য বিষয়টি বলতে মৃত্যু যেমন বোঝায়, আখিরাতও বোঝায়। এখানে দেখা অন্য তাফসীরকারেরা শুধু মৃত্যুর কথা বলেন। মতপার্থক্যটা যেমন আছে, তেমনই রাখা হলো।"
          },
          {
            "en": "There is a turn in the wording that needs no commentator to point it out. The thing they called a lie, over and over, is answered in the next verse by a thing called al-yaqin, the certain. Their doubt did not end because they reasoned their way out of it. It ended because what they had doubted arrived. The confession in 74:46 is spoken from the far side of that arrival, which is why it is so plain, and why it is so late.",
            "bn": "শব্দচয়নে একটা মোড় আছে, যা দেখাতে কোনো তাফসীরকারের দরকার পড়ে না। যে জিনিসকে তারা বারবার মিথ্যা বলেছে, পরের আয়াতে তার জবাব আসে এমন এক জিনিস দিয়ে, যার নাম আল-ইয়াকীন, নিশ্চিত বিষয়। ভেবেচিন্তে তারা সন্দেহ থেকে বেরিয়ে আসেনি। সন্দেহ শেষ হয়েছে, কারণ যে বিষয়ে সন্দেহ ছিল, সেটাই এসে হাজির হয়েছে। ৭৪:৪৬ আয়াতের স্বীকারোক্তি সেই আগমনের ওপার থেকে বলা। তাই কথাটা এত সোজা, আর তাই এত দেরিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shroud in an Ansari Home",
          "bn": "আনসারী ঘরে এক কাফন"
        },
        "p": [
          {
            "en": "To support death as the meaning of al-yaqin, Ibn Kathir cites a word of the Prophet ﷺ about 'Uthman ibn Maz'un. Sahih al-Bukhari (1243) gives it from Umm al-'Ala', an Ansari woman. 'Uthman lodged with her family and fell fatally ill. When he had died and been washed and shrouded, she prayed for Allah's mercy on him, calling him Abu as-Sa'ib, and testified that Allah had honoured him. The Prophet ﷺ asked her how she knew that.",
            "bn": "ইয়াকীন মানে যে মৃত্যু, এর সমর্থনে ইবন কাসীর উসমান ইবন মাযঊন (রাঃ) সম্পর্কে নবী ﷺ-এর একটি কথা আনেন। সহীহ বুখারী (১২৪৩) ঘটনাটি বর্ণনা করে আনসারী নারী উম্মুল আলা (রাঃ)-এর সূত্রে। উসমান (রাঃ) তাঁদের পরিবারে থাকতেন, সেখানেই কঠিন অসুখে পড়ে মারা যান। গোসল ও কাফন শেষ হলে উম্মুল আলা (রাঃ) তাঁকে আবুস সায়িব নামে ডেকে তাঁর জন্য আল্লাহর রহমত চাইলেন, আর সাক্ষ্য দিলেন যে আল্লাহ তাঁকে সম্মানিত করেছেন। নবী ﷺ জানতে চাইলেন, তিনি তা কীভাবে জানলেন।"
          },
          {
            "en": "The Prophet ﷺ then said that death had come to 'Uthman, that he hoped for good for him, and that even as Allah's Messenger he did not know what would be done. Umm al-'Ala' said she never again vouched for anyone's purity. The reflection on 15:99 quotes the whole exchange. For death had come to him the Arabic has ja'ahu al-yaqin, the word of 74:47. The narration explains a word in the next verse. It is not attached to 74:46, and no commentary read here for this verse attaches a hadith to it.",
            "bn": "নবী ﷺ তখন জানালেন, উসমানের কাছে মৃত্যু এসে গেছে, তিনি তাঁর জন্য কল্যাণের আশা রাখেন, আর আল্লাহর রাসূল হয়েও তিনি জানেন না কী করা হবে। উম্মুল আলা (রাঃ) বলেন, এরপর তিনি আর কখনো কারও পবিত্রতার সাক্ষ্য দেননি। পুরো কথোপকথনটি উদ্ধৃত আছে ১৫:৯৯ আয়াতের আলোচনায়। তাঁর কাছে মৃত্যু এসে গেছে, এ কথার আরবি জাআহুল ইয়াকীন, ঠিক ৭৪:৪৭ আয়াতের শব্দ। বর্ণনাটি পরের আয়াতের একটা শব্দ বুঝিয়ে দেয়। এটা ৭৪:৪৬ আয়াতের সঙ্গে যুক্ত নয়। আর এই আয়াতের যেসব তাফসীর এখানে দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the people of Saqar confess about themselves, in their own voice, in the Hereafter; it licenses nothing against any living person or community. Umm al-'Ala's lesson runs in both directions. If she would not vouch for a Companion's honour after his death, no reader may assign anyone, Muslim or not, to Saqar before Allah has judged. The verse hands the reader a mirror to hold up to himself, not a sentence to pass on a neighbour.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা দেয় সাকারের লোকেরা আখিরাতে নিজের মুখে নিজেদের সম্পর্কে কী স্বীকার করে। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। উম্মুল আলা (রাঃ)-এর শিক্ষা দুই দিকেই খাটে। একজন সাহাবীর মৃত্যুর পরও তিনি যদি তাঁর সম্মানের নিশ্চয়তা দিতে রাজি না হন, তবে আল্লাহর ফয়সালার আগে কোনো পাঠক কাউকে, মুসলিম হোক বা না হোক, সাকারের বাসিন্দা বলে দিতে পারে না। আয়াতটি পাঠকের হাতে তুলে দেয় একটা আয়না, নিজের দিকে ধরার জন্য। প্রতিবেশীর ওপর রায় শোনানোর জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Saying Yes While It Still Counts",
          "bn": "‘হ্যাঁ’ যখন এখনো কাজে আসে"
        },
        "p": [
          {
            "en": "The next verse closes the scene: so the intercession of intercessors will not benefit them. Ibn Kathir explains that intercession helps only where its conditions are met, and that whoever comes before Allah as a disbeliever will not escape the Fire. So the confession of 74:46 is true and, for those who speak it, of no use. They have finally said the right thing about the Day, at the very moment when saying it no longer changes where they stand. The verse is heard now, by people who can still answer differently.",
            "bn": "পরের আয়াত দৃশ্যটার ইতি টানে: তখন সুপারিশকারীদের সুপারিশ তাদের কোনো কাজে আসবে না। ইবন কাসীর বুঝিয়ে বলেন, সুপারিশ কাজে আসে কেবল তখনই, যখন তার শর্ত পূরণ হয়। আর যে কাফির অবস্থায় আল্লাহর সামনে হাজির হবে, সে জাহান্নাম থেকে রেহাই পাবে না। ফলে ৭৪:৪৬ আয়াতের স্বীকারোক্তি সত্য, অথচ যারা বলছে তাদের কোনো উপকারে আসে না। প্রতিদান দিবস নিয়ে ঠিক কথাটা তারা শেষমেশ বলল ঠিক সেই মুহূর্তে, যখন বলায় তাদের অবস্থান আর এতটুকুও বদলায় না। আয়াতটি শোনানো হচ্ছে আজ, এমন মানুষদের, যাদের হাতে অন্যভাবে জবাব দেওয়ার সময় এখনো আছে।"
          },
          {
            "en": "The denial they confess was a habit, carried in conversation and in what was left undone. Affirming the Day, read the same way, is also a habit and not only a sentence of creed: a prayer kept on a tiring evening, a poor person fed when no one is watching, a conversation left when it starts to make the Hereafter sound small. A reader who says yes to the Day with his tongue can ask a quieter question of himself: if this week were read out as testimony, which side of these four answers would it support?",
            "bn": "তারা যে অস্বীকারের কথা স্বীকার করছে, তা ছিল এক অভ্যাস। সে অভ্যাস চলত আড্ডার আলাপে, আর না-করা কাজের ভেতর দিয়ে। একইভাবে পড়লে প্রতিদান দিবসকে মেনে নেওয়াও কেবল আকীদার একটা বাক্য নয়, এক অভ্যাস। ক্লান্ত সন্ধ্যাতেও নামাজটা ধরে রাখা। কেউ না দেখলেও কোনো গরিবকে খাওয়ানো। যে আড্ডা আখিরাতকে তুচ্ছ করে তুলতে শুরু করে, সেখান থেকে উঠে আসা। মুখে যে পাঠক সেই দিনকে মানেন, তিনি নিজেকে চুপিচুপি একটা প্রশ্ন করতে পারেন: এই সপ্তাহটা যদি সাক্ষ্য হিসেবে পড়ে শোনানো হয়, তা এই চারটি জবাবের কোন দিকে সায় দেবে?"
          }
        ]
      }
    ]
  },
  "74:48": {
    "sections": [
      {
        "h": {
          "en": "When the Answers Run Out",
          "bn": "জবাব যখন ফুরিয়ে যায়"
        },
        "p": [
          {
            "en": "Fa-ma tanfa'uhum shafa'atu al-shafi'in: so the intercession of the intercessors will not benefit them. Four Arabic words close a scene that began at 74:40, where the people of the right, in gardens, ask about the criminals: what put you into Saqar? The answer came in four parts, no prayer, no feeding of the poor, plunging into falsehood with those who plunged, and denying the Day of Recompense, and 74:47 ended it: until the certainty came to us. Those confessions have their own articles at 74:42 and 74:46 and are not retold here.",
            "bn": "ফামা তানফাউহুম শাফাআতুশ শাফিঈন: তখন সুপারিশকারীদের সুপারিশ তাদের কোনো কাজে আসবে না। আরবিতে চারটি শব্দ, আর এ চার শব্দে শেষ হয় সেই দৃশ্য, যা শুরু হয়েছিল ৭৪:৪০ থেকে। সেখানে জান্নাতের বাগানে ডান হাতের লোকেরা অপরাধীদের জিজ্ঞেস করে: কিসে তোমাদের সাকারে নিয়ে এল? জবাব এসেছিল চার ভাগে। নামায পড়িনি, মিসকীনকে খাওয়াইনি, বাতিল কথায় মেতে থাকা লোকদের সঙ্গে আমরাও মেতে থাকতাম, আর প্রতিফল দিবসকে অস্বীকার করতাম। ৭৪:৪৭ সেই জবাব শেষ করে: যতক্ষণ না নিশ্চিত বিষয়টি আমাদের কাছে এসে গেল। এই স্বীকারোক্তিগুলোর আলোচনা আছে ৭৪:৪২ ও ৭৪:৪৬-এর প্রবন্ধে, এখানে আর পুনরাবৃত্তি নয়।"
          },
          {
            "en": "This verse is the reply to all of it, and it opens with fa, so. The confession is finished, the life it describes is over, and what follows is its consequence. Ma'arif al-Qur'an fixes the pronoun: them in tanfa'uhum refers to the sinners mentioned in the preceding verses, the ones who confessed to the four crimes. Ibn Kathir reads the verse the same way, as a ruling on whoever has traits like these. It is said of a particular company, at the end of a particular exchange.",
            "bn": "আয়াতটি সেই সব কথার জবাব, আর এর শুরু ফা দিয়ে, যার অর্থ: তখন, তাই। স্বীকারোক্তি শেষ, যে জীবনের বর্ণনা তাতে ছিল সেটাও শেষ, এবার আসছে তার ফল। মাআরিফুল কুরআন সর্বনামটা নির্দিষ্ট করে দেয়: তানফাউহুম-এর 'তাদের' বলতে বোঝানো হয়েছে আগের আয়াতগুলোতে উল্লিখিত সেই অপরাধীদের, যারা চারটি অপরাধ স্বীকার করেছে। ইবন কাসীরও আয়াতটি এভাবেই পড়েন, এমন বৈশিষ্ট্যের যে কারও ব্যাপারে এক বিধান হিসেবে। কথাটা বলা হয়েছে নির্দিষ্ট এক দলের ব্যাপারে, নির্দিষ্ট এক কথোপকথনের শেষে।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Intercessors, No Benefit",
          "bn": "অনেক সুপারিশকারী, তবু লাভ নেই"
        },
        "p": [
          {
            "en": "The wording is shafa'atu al-shafi'in, the intercession of the intercessors, with the second word in the plural. Al-Muyassar draws out what the plural covers: the intercession of all the intercessors together, of the angels, the prophets and others, will not benefit them. Ma'arif al-Qur'an gives the same reason for the plural: even if every intercessor joined in, it would not help. The plural widens the circle of those who might speak, and so sharpens the denial.",
            "bn": "শব্দবন্ধটি শাফাআতুশ শাফিঈন, সুপারিশকারীদের সুপারিশ, আর দ্বিতীয় শব্দটি বহুবচন। মুয়াসসার বহুবচনের পরিধি খুলে বলে: ফেরেশতা, নবী এবং অন্য সব সুপারিশকারী মিলেও সুপারিশ করলে তা তাদের কোনো কাজে আসবে না। মাআরিফুল কুরআনও বহুবচনের একই কারণ দেখায়: সব সুপারিশকারী একজোট হলেও লাভ হবে না। বহুবচন সম্ভাব্য সুপারিশকারীদের বৃত্তটা বড় করে, আর তাতে অস্বীকারটা আরও তীক্ষ্ণ হয়।"
          },
          {
            "en": "Notice also what the verb denies. It does not say there will be no intercession, nor that no one will intercede; it says the intercession will not benefit them, la tanfa'. At-Tabari's paraphrase keeps that shape: those whom Allah grants intercession for the people of sins among the people of tawhid do not intercede for them, so that their intercession might benefit them. In his reading the intercessors are there; their work does not reach this company. Elsewhere the people of the Fire say it of themselves in nearly the same words, fa-ma lana min shafi'in, so we have no intercessors (26:100).",
            "bn": "ক্রিয়াটি ঠিক কী অস্বীকার করছে, সেটাও লক্ষ করার মতো। আয়াত বলেনি যে সুপারিশ বলে কিছু থাকবে না, বা কেউ সুপারিশ করবে না। বলেছে, সুপারিশ তাদের উপকারে আসবে না। তাবারীর ব্যাখ্যাও সেই গড়ন ধরে রাখে। আল্লাহ তাওহীদের অনুসারী গুনাহগারদের জন্য যাদের সুপারিশ কবুল করেন, তারা এদের জন্য সুপারিশ করবে না, যাতে সে সুপারিশ এদের কাজে আসতে পারত। তাঁর পাঠে সুপারিশকারীরা আছেন, তাঁদের কাজও চলছে, শুধু এই দল পর্যন্ত তা পৌঁছায় না। কুরআনের আরেক জায়গায় জাহান্নামবাসীরা নিজেরাই প্রায় একই শব্দে বলে: ফামা লানা মিন শাফিঈন, আমাদের কোনো সুপারিশকারী নেই (২৬:১০০)।"
          }
        ]
      },
      {
        "h": {
          "en": "A Denial That Proves a Gift",
          "bn": "যে না-বাচক কথা দানের প্রমাণ"
        },
        "p": [
          {
            "en": "Because the denial is aimed at one company, the commentators read the verse as evidence for what it withholds from them. At-Tabari says it outright: in this verse there is a clear indication that Allah accepts the intercession of some of His creatures for others, and he adds that the people of interpretation said the like. He then cites Qatada through two chains. In one, Qatada says on this verse: know that Allah grants the believers intercession on the Day of Resurrection. In the other: know that Allah lets some of them intercede for others.",
            "bn": "অস্বীকারটা যেহেতু একটি নির্দিষ্ট দলের দিকে তাক করা, তাফসীরকারেরা আয়াতটিকে পড়েছেন সেই জিনিসের প্রমাণ হিসেবে, যা থেকে এদের বঞ্চিত করা হলো। তাবারী সরাসরি বলেন, এই আয়াতে স্পষ্ট ইঙ্গিত আছে যে আল্লাহ তাঁর সৃষ্টির কারও কারও সুপারিশ অন্যদের পক্ষে কবুল করেন। তিনি যোগ করেন, তাফসীরের আলেমরাও এমনই বলেছেন। এরপর দুটি সনদে কাতাদার কথা আনেন। একটিতে কাতাদা এ আয়াত প্রসঙ্গে বলেন: জেনে রাখো, কিয়ামতের দিন আল্লাহ মুমিনদের সুপারিশ কবুল করবেন। অন্যটিতে: জেনে রাখো, আল্লাহ তাদের একজনকে অন্যজনের জন্য সুপারিশ করার সুযোগ দেবেন।"
          },
          {
            "en": "Al-Qurtubi goes a step further and names who benefits. The verse, he says, is proof that intercession for sinners is real: a people of tawhid were punished for their sins, then intercession was made for them, and Allah had mercy on them for their tawhid and for the intercession, and they were brought out of the Fire. The disbelievers, he adds, have no intercessor to plead for them. His reading pairs two things, the tawhid a person brings and the intercession made for him, and the verse shows what is left when the first is missing.",
            "bn": "কুরতুবী আরও এক ধাপ এগিয়ে বলেন, উপকার কারা পাবে। তাঁর মতে আয়াতটি প্রমাণ করে, গুনাহগারদের জন্য সুপারিশ সত্য। তাওহীদের অনুসারী একদল লোক নিজেদের গুনাহের কারণে শাস্তি পেয়েছে, তারপর তাদের জন্য সুপারিশ করা হয়েছে। আল্লাহ তাদের তাওহীদ আর সেই সুপারিশের কারণে তাদের উপর রহম করেছেন, ফলে তাদের জাহান্নাম থেকে বের করা হয়েছে। আর কাফিরদের পক্ষে সুপারিশ করার মতো কেউ নেই। তাঁর পাঠে দুটি জিনিস জোড়া বাঁধা: মানুষ যে তাওহীদ নিয়ে আসে, আর তার জন্য যে সুপারিশ হয়। প্রথমটি না থাকলে কী বাকি থাকে, আয়াত সেটাই দেখায়।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the same inference in its own terms. Apart from those who disbelieve, it says, all Muslims, even sinners among them, will benefit from intercession, and it states that many authentic hadiths bear this out without naming one here. It lists the intercessors as the prophets, Allah's friends and righteous people, and says that ordinary believers too will intercede for one another and be heard. The commentators all read it as a door shut on this company, which tells the reader the door exists.",
            "bn": "মাআরিফুল কুরআন নিজের ভাষায় একই সিদ্ধান্ত টানে। কাফিরদের বাদ দিলে সব মুসলিম, তাদের মধ্যে গুনাহগাররাও, সুপারিশের উপকার পাবে। মাআরিফ বলে, বহু সহীহ হাদীস এর সাক্ষ্য দেয়, যদিও এখানে কোনোটির নাম উল্লেখ করে না। সুপারিশকারী হিসেবে সে গণনা করে নবীগণ, আল্লাহর ওলি ও নেককার লোকদের। সাধারণ মুমিনরাও একে অন্যের জন্য সুপারিশ করবে এবং তা কবুল হবে। তাফসীরকারেরা সবাই একে পড়েন এই দলের মুখের উপর বন্ধ হওয়া দরজা হিসেবে। আর দরজা বন্ধ হলে বোঝা যায়, দরজাটা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Intercession Can Land",
          "bn": "সুপারিশ কোথায় গিয়ে পৌঁছায়"
        },
        "p": [
          {
            "en": "Why does it not benefit them? The commentators give the reason from two sides. Ibn Kathir looks at the person interceded for. Whoever bears traits like these, he says, will not be helped by anyone's intercession on the Day of Resurrection, because intercession only succeeds when the place it falls on is receptive, idha kana al-mahall qabilan. Whoever comes to Allah on that Day a disbeliever has the Fire without doubt, to abide in it. His image is of something offered that needs a ground able to take it, and here there is none.",
            "bn": "কেন তাদের কাজে আসবে না? তাফসীরকারেরা কারণটা দেখান দুই দিক থেকে। ইবন কাসীর তাকান যার জন্য সুপারিশ, তার দিকে। তিনি বলেন, এমন বৈশিষ্ট্যের যে কেউ হোক, কিয়ামতের দিন কারও সুপারিশ তার উপকারে আসবে না। কারণ সুপারিশ সফল হয় কেবল তখনই, যখন যার উপর তা পড়ে সে তা গ্রহণের যোগ্য থাকে: ইযা কানাল মাহাল্লু কাবিলান। আর যে কিয়ামতের দিন কাফির অবস্থায় আল্লাহর সামনে আসে, জাহান্নাম তার জন্য অবধারিত, সেখানে সে চিরকাল থাকবে। তাঁর ছবিটা এমন, যেন কিছু দেওয়া হচ্ছে, আর তা ধরার মতো জমিন লাগে। এখানে সেই জমিনই নেই।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di look at Him who permits. Al-Muyassar says the intercession of all the intercessors will not benefit them, because intercession is only for whoever Allah has approved and for whom He has given the intercessor leave to intercede. As-Sa'di puts it briefly: they intercede only for whom He approves, and Allah does not approve the deeds of these people. Neither commentary cites a verse at this point, but as-Sa'di's words, la yashfa'una illa li-man irtada, are the very wording of 21:28: they do not intercede except for whom He approves.",
            "bn": "মুয়াসসার আর সা'দী তাকান যিনি অনুমতি দেন, তাঁর দিকে। মুয়াসসার বলে, সব সুপারিশকারীর সুপারিশও তাদের কাজে আসবে না, কারণ সুপারিশ কেবল তার জন্য, যার উপর আল্লাহ সন্তুষ্ট এবং যার পক্ষে সুপারিশকারীকে তিনি অনুমতি দিয়েছেন। সা'দী সংক্ষেপে বলেন: তারা কেবল তার জন্যই সুপারিশ করে, যার উপর তিনি সন্তুষ্ট, আর এদের আমলে আল্লাহ সন্তুষ্ট নন। এখানে কোনো তাফসীরই আয়াতের উদ্ধৃতি দেয়নি। তবে সা'দীর শব্দগুলো, লা ইয়াশফাঊনা ইল্লা লিমানিরতাদা, হুবহু ২১:২৮ আয়াতের ভাষা: তারা সুপারিশ করে না, কেবল তার জন্য ছাড়া যার উপর তিনি সন্তুষ্ট।"
          },
          {
            "en": "The Qur'an sets the same two conditions in other places. Who is it that can intercede with Him except by His permission (2:255). On that Day intercession will not benefit, except for him to whom the Most Merciful has given permission and whose word He has approved (20:109). The two angles in the commentaries meet here: permission and approval come from Allah, and the life a person brings decides whether he is approved. Ma'arif's phrase, that intercession is only useful if its conditions are met, holds both sides.",
            "bn": "কুরআন অন্য জায়গাতেও এই দুই শর্ত রেখেছে। কে আছে, যে তাঁর অনুমতি ছাড়া তাঁর কাছে সুপারিশ করবে (২:২৫৫)? সেদিন সুপারিশ কোনো কাজে আসবে না, কেবল তার ছাড়া, যাকে দয়াময় অনুমতি দেন এবং যার কথায় তিনি সন্তুষ্ট হন (২০:১০৯)। তাফসীরের দুই দৃষ্টিকোণ এখানে এসে মেলে। অনুমতি আর সন্তুষ্টি আসে আল্লাহর কাছ থেকে, আর মানুষ সঙ্গে করে যে জীবন নিয়ে আসে, তা-ই ঠিক করে সে সন্তুষ্টির পাত্র কি না। মাআরিফের কথা, শর্ত পূরণ হলেই কেবল সুপারিশ কাজে আসে, দুই দিকই ধরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Companion's Report, Three Ways",
          "bn": "এক সাহাবীর বর্ণনা, তিন রূপে"
        },
        "p": [
          {
            "en": "Three of the commentators bring a report from 'Abdullah ibn Mas'ud on this passage. Its subject is who intercedes on that Day and who is left once they have done so, and in each telling he recites these verses. At-Tabari gives it through Salamah ibn Kuhayl from Abu az-Za'ra' from 'Abdullah, by two chains, and the second wording carries a stated doubt over a single word. Al-Baghawi gives a short form without a chain. Al-Qurtubi gives a longer form naming more ranks of intercessors and says he set out its chain in his other book, at-Tadhkira.",
            "bn": "তিনজন তাফসীরকার এ অংশে আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর একটি বর্ণনা আনেন। বিষয়টি হলো, সেদিন কারা সুপারিশ করবেন আর তাঁদের সুপারিশের পর কারা বাকি থাকবে। প্রতিটি বর্ণনাতেই তিনি এই আয়াতগুলো তিলাওয়াত করেন। তাবারী এটি এনেছেন সালামা ইবন কুহাইল থেকে, তিনি আবুয যা'রা থেকে, তিনি আবদুল্লাহ থেকে, দুটি সনদে। দ্বিতীয় বর্ণনায় একটি শব্দ নিয়ে সন্দেহের কথা স্পষ্ট বলা আছে। বাগাভী সনদ ছাড়া সংক্ষিপ্ত রূপে এনেছেন। কুরতুবী এনেছেন দীর্ঘ রূপে, তাতে সুপারিশকারীদের আরও স্তরের নাম আছে। তিনি বলেন, এর সনদ তিনি দিয়েছেন তাঁর অন্য বই আত-তাযকিরায়।"
          },
          {
            "en": "These are Ibn Mas'ud's own words. None of the fetched texts raises them to the Prophet ﷺ, and none gives them a grading. Their details concern the unseen, so this article reports only that the narration exists, who carries it and what it is about, and builds nothing on them. Al-Baghawi sets beside it a one-line saying of 'Imran ibn Husayn on the same theme, intercession and the company these verses describe, given without a chain and treated here the same way.",
            "bn": "এগুলো ইবন মাসউদ (রাঃ)-এর নিজের কথা। যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই কথাগুলোকে নবী ﷺ পর্যন্ত পৌঁছায়নি, কোনোটিই এর মান নির্ণয় করেনি। এর খুঁটিনাটি গায়েবের বিষয়। তাই এ প্রবন্ধ শুধু এটুকু জানায় যে বর্ণনাটি আছে, কারা তা এনেছেন আর তার বিষয় কী। এর খুঁটিনাটির উপর কিছুই দাঁড় করানো হয়নি। বাগাভী এর পাশে ইমরান ইবন হুসাইন (রাঃ)-এর এক লাইনের একটি কথা রাখেন, একই বিষয়ে: সুপারিশ, আর এ আয়াতগুলো যে দলের বর্ণনা দেয়। সেটিও সনদ ছাড়া এসেছে, তাই এখানে তার সঙ্গেও একই আচরণ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Four Read as One",
          "bn": "চার স্বীকারোক্তি, এক সঙ্গে"
        },
        "p": [
          {
            "en": "A reader may ask whether each of the four answers, taken alone, shuts the door. Ma'arif al-Qur'an raises the question directly. After relaying Ibn Mas'ud's report, it notes that one could infer from it that intercession is refused to anyone who neglects the obligatory prayer, and then gives what it calls the correct view: the verse refers to those who combine the four, one of which is rejecting the Hereafter. Apart from that rejection, it says, those who commit other sins are not necessarily dealt with the same way.",
            "bn": "পাঠকের মনে প্রশ্ন জাগতে পারে, চার জবাবের প্রতিটি কি আলাদাভাবেই দরজা বন্ধ করে দেয়? মাআরিফুল কুরআন প্রশ্নটা সরাসরি তোলে। ইবন মাসউদ (রাঃ)-এর বর্ণনাটি উল্লেখ করে সে বলে, এ থেকে কেউ এমন সিদ্ধান্তও টানতে পারে যে ফরজ নামায ছেড়ে দেওয়া যে কারও জন্যই সুপারিশ প্রত্যাখ্যাত। তারপর যাকে সে সঠিক মত বলে, তা জানায়: আয়াতটি তাদের কথা বলছে, যাদের মধ্যে চারটিই একসঙ্গে আছে, আর তার একটি হলো আখিরাতকে অস্বীকার করা। এই অস্বীকার ছাড়া অন্য গুনাহ যারা করে, তাদের সঙ্গে একই আচরণ হবে, এমন জরুরি নয়।"
          },
          {
            "en": "The other commentators point the same way without posing the question. Ibn Kathir's ruling is for whoever bears traits like these and comes to Allah a disbeliever; al-Qurtubi closes with the disbelievers, who have no intercessor; as-Sa'di speaks of a people whose deeds Allah does not approve. What the verse describes is a company on that Day, called criminals in 74:41, whose life ended in denial. It licenses nothing against any living person or community, and it gives no one a ruling on the end of anyone they know. That judgement belongs to Allah alone.",
            "bn": "বাকি তাফসীরকারেরা প্রশ্নটা না তুলেও একই দিকে ইঙ্গিত করেন। ইবন কাসীরের বিধান তার জন্য, যার মধ্যে এমন বৈশিষ্ট্য আছে এবং যে কাফির অবস্থায় আল্লাহর সামনে আসে। কুরতুবী শেষ করেন কাফিরদের কথা বলে, যাদের কোনো সুপারিশকারী নেই। সা'দী বলেন এমন লোকদের কথা, যাদের আমলে আল্লাহ সন্তুষ্ট নন। আয়াতটি যা বর্ণনা করে, তা সেদিনের এক দল, ৭৪:৪১ যাদের অপরাধী বলেছে, যাদের জীবন শেষ হয়েছে অস্বীকারের মধ্যে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। পরিচিত কারও শেষ পরিণতি নিয়ে রায় দেওয়ার অধিকারও কাউকে দেয় না। সে বিচার কেবল আল্লাহর।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Gathered Under the Verse",
          "bn": "আয়াতের নিচে জড়ো করা বর্ণনা"
        },
        "p": [
          {
            "en": "At-Tabari gathers several short reports under this verse on how widely believers will intercede. Qatada relays one as something that was mentioned to us, without naming a Companion: a saying raised to the Prophet ﷺ about the intercession of one man of his community. Al-Hasan adds a tribal comparison of his own and a saying he says they used to be told, about a martyr's intercession for his household. Abu Qilabah speaks to the same theme in his own name, and Ma'mar relays from an unnamed hearer a saying of Anas on one man interceding for others.",
            "bn": "তাবারী এ আয়াতের নিচে কয়েকটি ছোট বর্ণনা একত্র করেন, মুমিনদের সুপারিশ কত প্রশস্ত হবে সে বিষয়ে। কাতাদা একটি বর্ণনা আনেন 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে, কোনো সাহাবীর নাম না নিয়ে। সেটি নবী ﷺ-এর দিকে সম্পৃক্ত একটি কথা, তাঁর উম্মতের একজন ব্যক্তির সুপারিশ নিয়ে। হাসান বসরী নিজের পক্ষ থেকে গোত্রের একটি তুলনা যোগ করেন। সঙ্গে এমন এক কথার উল্লেখ করেন, যা তাঁদের শোনানো হতো বলে তিনি জানান: পরিবারের লোকদের জন্য শহীদের সুপারিশ। আবু কিলাবা একই বিষয়ে নিজের নামে কথা বলেন। আর মা'মার নাম-না-জানা এক শ্রোতার সূত্রে আনাস (রাঃ)-এর একটি কথা আনেন, একজন ব্যক্তির অন্যদের জন্য সুপারিশ নিয়ে।"
          },
          {
            "en": "Qatada's report has a counterpart with its own chain in a collection. At-Tirmidhi (2438) relates a hadith from 'Abdullah ibn Abi al-Jad'a' on the intercession of a man of this community, grades it hasan sahih gharib, and adds that this one hadith is all that is known from that Companion. Because the collector himself calls it gharib, this article gives only its topic and his grading, and quotes none of its wording. At-Tirmidhi does not attach it to this verse; the link is at-Tabari's, through Qatada.",
            "bn": "কাতাদার বর্ণনার একটি প্রতিরূপ নিজস্ব সনদসহ একটি হাদীস সংকলনে আছে। তিরমিযী (২৪৩৮) আবদুল্লাহ ইবন আবিল জাদআ (রাঃ) থেকে এই উম্মতের একজন ব্যক্তির সুপারিশ বিষয়ে একটি হাদীস বর্ণনা করেন। তিনি একে হাসান সহীহ গরীব বলেছেন, আর জানিয়েছেন যে ওই সাহাবীর সূত্রে কেবল এই একটি হাদীসই জানা যায়। সংকলক নিজেই যেহেতু একে গরীব বলেছেন, এ প্রবন্ধ শুধু এর বিষয় আর তাঁর দেওয়া মান জানায়, এর ভাষা থেকে কিছুই উদ্ধৃত করে না। তিরমিযী হাদীসটিকে এ আয়াতের সঙ্গে যুক্ত করেননি। সংযোগটা তাবারীর, কাতাদার মাধ্যমে।"
          },
          {
            "en": "Al-Baghawi brings a different narration from Anas through his own chain, which runs through Yazid ar-Raqashi, on the people of the Garden interceding for those they once knew. The fetched text gives it no grading, and nothing here is built on it. None of the fetched tafsirs, then, attaches to 74:48 a hadith that can be quoted under this article's rules. What the reports do show is how the commentators heard the verse: beside a wide hope for believers' intercession, which is what gives its denial to this company its weight.",
            "bn": "বাগাভী আনাস (রাঃ) থেকে আলাদা একটি বর্ণনা আনেন নিজের সনদে, যা ইয়াযীদ আর-রাকাশীর মধ্য দিয়ে গেছে। বিষয়: জান্নাতবাসীরা তাদের চেনা লোকদের জন্য সুপারিশ করছে। পড়া পাঠে এর কোনো মান নির্ণয় নেই, আর এখানে এর উপর কিছুই দাঁড় করানো হয়নি। ফলে যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই ৭৪:৪৮-এর সঙ্গে এমন কোনো হাদীস যুক্ত করেনি, যা এ প্রবন্ধের নিয়মে উদ্ধৃত করা যায়। তবে বর্ণনাগুলো দেখায়, তাফসীরকারেরা আয়াতটি কীভাবে শুনেছেন: মুমিনদের সুপারিশ নিয়ে প্রশস্ত এক আশার পাশে রেখে। আর সে কারণেই এই দলের জন্য অস্বীকারটা এত ভারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning to Those Still Here",
          "bn": "যারা এখনো আছে, তাদের দিকে"
        },
        "p": [
          {
            "en": "As-Sa'di marks what happens next. Having shown the end of those who opposed, Allah turns, he says, with reproach and blame to those who are present. From 74:49 the surah asks what is wrong with them that they turn away from the reminder. The scene in the Fire is not told for its own sake. It is told to people who can still pray, still feed the poor, still leave a conversation that mocks the truth, and still affirm the Day, so that the verdict of 74:48 never becomes theirs.",
            "bn": "এরপর কী আসে, সা'দী তা চিহ্নিত করেন। বিরোধীদের শেষ পরিণতি দেখিয়ে আল্লাহ, তাঁর ভাষায়, উপস্থিত লোকদের দিকে ফেরেন তিরস্কার আর ভর্ৎসনা নিয়ে। ৭৪:৪৯ থেকে সূরা জিজ্ঞেস করে, তাদের হলো কী যে উপদেশ থেকে মুখ ফিরিয়ে নিচ্ছে? জাহান্নামের দৃশ্যটি শুধু বর্ণনার জন্য বলা হয়নি। বলা হয়েছে তাদের কাছে, যারা এখনো নামায পড়তে পারে, মিসকীনকে খাওয়াতে পারে, সত্যকে নিয়ে ঠাট্টার আসর ছেড়ে উঠে আসতে পারে, প্রতিফল দিবসকে মেনে নিতে পারে। যাতে ৭৪:৪৮-এর রায় কখনো তাদের রায় না হয়।"
          },
          {
            "en": "The verse also corrects a quiet mistake about hope. Intercession is real, and the commentators read this very verse as proof of it. Yet every one of them ties it to something: Allah's approval, His permission, a person able to receive it, tawhid brought to that Day. Hope for intercession is sound when it shapes a life, and empty when it stands in for one. A believer can pray now to be among those whose intercession is accepted and those for whom it is accepted, and live in a way that makes the prayer sincere.",
            "bn": "আশা নিয়ে এক নীরব ভুলও আয়াতটি শুধরে দেয়। সুপারিশ সত্য, আর তাফসীরকারেরা এই আয়াতকেই তার প্রমাণ হিসেবে পড়েছেন। তবু তাঁদের প্রত্যেকে একে কোনো না কোনো কিছুর সঙ্গে বেঁধেছেন: আল্লাহর সন্তুষ্টি, তাঁর অনুমতি, গ্রহণের যোগ্য একজন মানুষ, সেদিন পর্যন্ত বয়ে আনা তাওহীদ। সুপারিশের আশা খাঁটি, যখন তা জীবনকে গড়ে দেয়। আর তা ফাঁপা, যখন জীবনের জায়গাটাই দখল করে নেয়। একজন মুমিন এখনই দোয়া করতে পারেন, যেন তিনি তাদের একজন হন যাদের সুপারিশ কবুল হয়, এবং যাদের জন্য সুপারিশ কবুল হয়। আর এমনভাবে বাঁচতে পারেন, যাতে সেই দোয়া আন্তরিক হয়।"
          }
        ]
      }
    ]
  },
  "74:50": {
    "sections": [
      {
        "h": {
          "en": "A Picture for an Answer",
          "bn": "প্রশ্নের জবাবে একটি ছবি"
        },
        "p": [
          {
            "en": "Ka-annahum humurun mustanfiratun: as if they were alarmed donkeys. In Arabic the verse is three words, and it comes straight after a question. Al-Muddaththir has let the people of the Fire list what brought them there, and 74:48 has said that the intercession of intercessors will not benefit them. Then 74:49 turns to the idolaters who were hearing the surah, as at-Tabari and al-Muyassar both name them: what is the matter with them, that they turn away from the reminder? The reply gives no reason. It gives a picture.",
            "bn": "কাআন্নাহুম হুমুরুম মুসতানফিরাহ: তারা যেন ভয়ে সন্ত্রস্ত গাধা। আরবিতে আয়াতটি মাত্র তিনটি শব্দের, আর এটি আসে একটা প্রশ্নের ঠিক পরে। সূরা মুদ্দাসসির এর আগে জাহান্নামবাসীদের মুখে শুনিয়েছে, কোন কোন কারণে তারা সেখানে পৌঁছেছে। ৭৪:৪৮ আয়াত জানিয়ে দিয়েছে, সুপারিশকারীদের সুপারিশ তাদের কোনো কাজে আসবে না। এরপর ৭৪:৪৯ আয়াত ফিরে তাকায় সেই মুশরিকদের দিকে, যারা তখন সূরাটি শুনছিল। তাবারী ও মুয়াসসার দুজনেই তাদের এ নামেই চিহ্নিত করেন। প্রশ্ন হলো: তাদের হলো কী, উপদেশ থেকে তারা মুখ ফিরিয়ে নেয় কেন? জবাবে কোনো কারণ বলা হয় না। দেখানো হয় একটা ছবি।"
          },
          {
            "en": "At-Tabari reads the three words as the second half of that question. What is the matter with these idolaters, he paraphrases, that they turn from the reminder, turning their backs on it as the bolting donkeys turn, fleeing from a qaswarah? Al-Muyassar likewise explains 74:49 to 74:51 together in one short passage. So the simile is not an ornament added after the argument. It is the Qur'an's answer to its own question, drawn as a scene the first hearers could see: a herd breaking into a run.",
            "bn": "তাবারী এই তিনটি শব্দকে ওই প্রশ্নেরই দ্বিতীয় অর্ধেক হিসেবে পড়েন। তাঁর ব্যাখ্যায় কথাটা দাঁড়ায় এমন: এই মুশরিকদের হলো কী যে উপদেশ থেকে তারা মুখ ফিরিয়ে নেয়, পিঠ দেখিয়ে সরে যায় ঠিক যেভাবে পলায়নরত গাধার পাল কাসওয়ারা থেকে পালিয়ে পিঠ দেখায়? মুয়াসসারও ৭৪:৪৯ থেকে ৭৪:৫১ আয়াত একসঙ্গে, ছোট্ট এক অনুচ্ছেদে ব্যাখ্যা করেছে। তাই উপমাটা যুক্তির শেষে জুড়ে দেওয়া কোনো অলংকার নয়। নিজের প্রশ্নের জবাব কুরআন নিজেই দিয়েছে, আর দিয়েছে এমন এক দৃশ্য এঁকে যা প্রথম শ্রোতারা চোখের সামনে দেখতে পেত: একটা পাল হঠাৎ ছুট দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Humur, the Wild Kind",
          "bn": "হুমুর: বুনো জাতের গাধা"
        },
        "p": [
          {
            "en": "Humur is a plural, and al-Baghawi notes simply that it is the plural of himar, donkey. Which donkeys? Al-Qurtubi reports Ibn 'Abbas: he meant the wild donkeys. Ibn Kathir says the same in his own words, donkeys from among the wild donkeys, and al-Muyassar calls them wild donkeys that are violently shy. As-Sa'di too speaks of wild donkeys, and Ma'arif al-Qur'an translates the pair of verses as wild donkeys fleeing from a lion. Every source fetched here that names the kind names the wild one.",
            "bn": "হুমুর বহুবচন। বাগাভী শুধু এটুকু বলেন যে শব্দটি হিমার, অর্থাৎ গাধার বহুবচন। কোন গাধা? কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা উদ্ধৃত করেন: এখানে বুনো গাধা বোঝানো হয়েছে। ইবন কাসীরও নিজের ভাষায় একই কথা বলেন, এরা বুনো গাধাদেরই জাতের গাধা। মুয়াসসার বলে, এরা বুনো গাধা, ভীষণ ভীরু, সহজেই চমকে পালায়। সা'দীও বুনো গাধার কথাই বলেন। মাআরিফুল কুরআন দুই আয়াতের অনুবাদ করেছে এভাবে: যেন তারা সিংহের ভয়ে পালানো বুনো গাধা। এখানে পড়া উৎসগুলোর যেটিই গাধার জাত উল্লেখ করেছে, সেটিই বলেছে বুনো জাতের কথা।"
          },
          {
            "en": "The detail shapes the picture. The verse's own word for the herd, mustanfirah, comes from the root n-f-r, which the commentators gloss with shying and running off. Al-Muyassar's phrase shadidat an-nifar, violently shy, is built from it, and so is Ibn Kathir's nifar, their shying from the truth. Read with these glosses, the simile is about flight and nothing else in the animal. The irony sits in the reality behind the picture: the herd runs from a predator, but the people ran from a reminder.",
            "bn": "এই খুঁটিনাটিই ছবিটাকে আকার দেয়। পালটার জন্য আয়াত যে শব্দ বেছে নিয়েছে, মুসতানফিরাহ, তার মূল ন-ফ-র। তাফসীরকারেরা এর অর্থ করেন চমকে ওঠা আর ছুটে পালানো। মুয়াসসারের শাদীদাতুন নিফার, অর্থাৎ ভীষণ ভীরু, এই মূল থেকেই এসেছে। ইবন কাসীর যখন বলেন সত্য থেকে তাদের নিফার, মানে চমকে সরে যাওয়া, সেটাও একই মূলের শব্দ। এসব ব্যাখ্যা সামনে রাখলে বোঝা যায়, উপমাটা প্রাণীটির আর কোনো স্বভাব নিয়ে নয়, শুধু পালানো নিয়ে। পরিহাসটা লুকিয়ে আছে ছবির পেছনের বাস্তবে। পাল পালায় শিকারি জন্তুর ভয়ে, আর এই মানুষেরা পালিয়েছিল একটা উপদেশ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Each One Startling the Next",
          "bn": "একজনের ভয়ে আরেকজন ছোটে"
        },
        "p": [
          {
            "en": "As-Sa'di adds a detail the others leave unspoken. In their intense aversion from the reminder, he says, they are like wild donkeys that took fright and then set one another off, so that their running grew faster. A herd in his picture does not bolt one animal at a time. The first to shy starts the second, the second starts the third, and the speed of the whole is fed by the fear of each. On his gloss the image is collective: a crowd's flight, which grows because it is shared.",
            "bn": "অন্যরা যে খুঁটিনাটি মুখে আনেননি, সা'দী সেটা যোগ করেন। তিনি বলেন, উপদেশের প্রতি তাদের তীব্র বিতৃষ্ণা দেখে মনে হয় তারা সেই বুনো গাধার পাল, যারা ভয় পেয়ে ছুটেছে, তারপর একে অন্যকে আরও ভড়কে দিয়েছে, ফলে তাদের দৌড় আরও বেড়ে গেছে। তাঁর ছবিতে পাল একটা একটা করে পালায় না। প্রথমটা চমকে উঠলে দ্বিতীয়টা ছোটে, দ্বিতীয়টার দেখাদেখি তৃতীয়টা। প্রত্যেকের ভয় মিলে গোটা পালের গতি বাড়ায়। তাঁর ব্যাখ্যায় ছবিটা তাই সমষ্টির: একটা ভিড়ের পলায়ন, যা ভাগাভাগি হয় বলেই বেড়ে চলে।"
          },
          {
            "en": "That is worth sitting with, because turning from guidance is rarely a private decision reached in quiet. People take their cue from those around them. A sneer in a gathering, a joke at the expense of a verse, a friend who walks off when the Qur'an is recited: each can start a run in someone who had not yet decided anything. As-Sa'di's gloss does not say this in so many words. It gives the picture of a herd that frightens itself, and leaves the reader to recognise the crowd.",
            "bn": "কথাটা নিয়ে একটু ভাবা দরকার। হিদায়াত থেকে মুখ ফেরানো খুব কমই নিরিবিলিতে বসে নেওয়া একার সিদ্ধান্ত। মানুষ ইশারা নেয় আশেপাশের লোকদের কাছ থেকে। মজলিসে কারও ঠোঁটের বাঁকা হাসি, কোনো আয়াত নিয়ে একটা ঠাট্টা, কুরআন তিলাওয়াত শুরু হতেই কোনো বন্ধুর উঠে চলে যাওয়া: এর যেকোনোটা এমন কাউকে ছুটিয়ে দিতে পারে, যে তখনো কিছুই ঠিক করেনি। সা'দীর ব্যাখ্যা কথাটা এভাবে সরাসরি বলে না। তিনি শুধু এমন এক পালের ছবি দেন, যা নিজেই নিজেকে ভয় পাইয়ে দেয়। ভিড়টাকে চিনে নেওয়ার ভার থাকে পাঠকের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Running From What, Exactly",
          "bn": "পালানো আসলে কীসের থেকে"
        },
        "p": [
          {
            "en": "The commentators agree on the herd and put the weight in different places when they name what it flees. Ibn Kathir says they are like this in their shying from the truth and their turning away from it. Al-Qurtubi makes the object a person: these disbelievers in their flight from Muhammad ﷺ. At-Tabari keeps to the word of the previous verse, the reminder, and al-Muyassar explains that reminder as the Qur'an and the admonitions it contains. As-Sa'di's pronoun points back to the same reminder.",
            "bn": "পালের ব্যাপারে তাফসীরকারেরা একমত, কিন্তু পাল কীসের থেকে পালাচ্ছে, তা বলতে গিয়ে তাঁরা জোর দেন ভিন্ন ভিন্ন জায়গায়। ইবন কাসীর বলেন, সত্য থেকে চমকে সরে যাওয়ায় আর সত্য থেকে মুখ ফেরানোয় তারা এমনই। কুরতুবী লক্ষ্যটাকে বানান একজন মানুষ: মুহাম্মাদ ﷺ থেকে পালানোয় এই কাফিররা এমন। তাবারী আগের আয়াতের শব্দটাই ধরে রাখেন, অর্থাৎ উপদেশ। মুয়াসসার সেই উপদেশের ব্যাখ্যা দেয় কুরআন আর তার ভেতরের নসিহত বলে। সা'দীর সর্বনামও ফিরে যায় ওই উপদেশের দিকেই।"
          },
          {
            "en": "Ma'arif al-Qur'an also takes the reminder of 74:49 to be the Qur'an, and notes that 74:54 states this outright. It calls these two verses a description of the disbelievers' allergy to the Qur'an, and the English word suggests a reaction of the body more than a reasoned objection. These are not rival readings to choose between. The truth, the Messenger ﷺ who brought it and the Book he recited met these listeners together, and to run from one was to run from all three.",
            "bn": "মাআরিফুল কুরআনও ৭৪:৪৯ আয়াতের উপদেশ বলতে কুরআনকেই বোঝে, আর জানায় যে ৭৪:৫৪ আয়াত কথাটা স্পষ্ট করে দিয়েছে। এ দুই আয়াতকে সে বলে কুরআনের প্রতি কাফিরদের অ্যালার্জির বর্ণনা। ইংরেজি শব্দটা যুক্তিসংগত আপত্তির চেয়ে শরীরের প্রতিক্রিয়ার কথাই বেশি মনে করিয়ে দেয়। এগুলো এমন পরস্পরবিরোধী ব্যাখ্যা নয় যে একটা বেছে নিতে হবে। সত্য, সেই সত্য নিয়ে আসা রাসূল ﷺ, আর তিনি যে কিতাব তিলাওয়াত করতেন, এই তিনটি একসঙ্গেই ওই শ্রোতাদের সামনে এসেছিল। একটা থেকে পালানো মানে ছিল তিনটি থেকেই পালানো।"
          },
          {
            "en": "Still, the emphases are worth keeping apart, since each catches something the others do not. Ibn Kathir's word, the truth, reminds the reader that what is fled can be an idea before it is a person. Al-Qurtubi's flight from Muhammad ﷺ remembers that the Qur'an reached people through a man standing in front of them. At-Tabari and al-Muyassar keep the eye on the text itself: a reminder was recited aloud, its meaning was plain, and the people who heard it turned their backs.",
            "bn": "তবু জোরের এই পার্থক্যগুলো আলাদা করে মনে রাখা ভালো, কারণ প্রত্যেকটা এমন কিছু ধরে যা অন্যগুলো ধরে না। ইবন কাসীরের শব্দ, সত্য, মনে করিয়ে দেয় যে মানুষ কোনো ব্যক্তির আগে একটা কথা থেকেও পালাতে পারে। কুরতুবীর মুহাম্মাদ ﷺ থেকে পালানোর কথা মনে রাখে যে কুরআন মানুষের কাছে পৌঁছেছিল তাদের সামনে দাঁড়ানো একজন মানুষের মুখ দিয়ে। তাবারী ও মুয়াসসার চোখ রাখেন খোদ পাঠের উপর: উপদেশ উচ্চস্বরে পড়ে শোনানো হয়েছিল, তার অর্থ ছিল পরিষ্কার, আর যারা শুনেছিল তারা পিঠ ফিরিয়ে নিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Made to Bolt, or Bolting",
          "bn": "তাড়া খাওয়া, নাকি নিজেই পলাতক"
        },
        "p": [
          {
            "en": "The second word was read two ways, and the difference is a single vowel. Al-Qurtubi reports that Nafi' and Ibn 'Amir read mustanfarah, with fath on the fa', and al-Baghawi credits the same reading to the people of Madinah and Sham. On this reading the word is passive, and both commentators gloss it as munaffarah madh'urah: donkeys that have been driven off and terrified. Al-Qurtubi adds that Abu 'Ubayd and Abu Hatim chose this reading. Something outside the herd has frightened it.",
            "bn": "দ্বিতীয় শব্দটি দুইভাবে পড়া হয়েছে, আর পার্থক্যটা কেবল একটা স্বরচিহ্নের। কুরতুবী জানান, নাফে' ও ইবন আমির পড়েছেন মুসতানফারাহ, ফা অক্ষরে যবর দিয়ে। বাগাভী এই কিরাআতকে মদীনা ও শামের লোকদের কিরাআত বলে উল্লেখ করেন। এ কিরাআতে শব্দটা কর্মবাচ্য। দুজনেই এর অর্থ করেন মুনাফফারাহ মাযউরাহ, অর্থাৎ যাদের তাড়িয়ে দেওয়া হয়েছে আর ভয়ে আতঙ্কিত করা হয়েছে। কুরতুবী আরও বলেন, আবু উবায়দ ও আবু হাতিম এই কিরাআতটাই বেছে নিয়েছিলেন। এখানে পালের বাইরের কিছু একটা পালকে ভয় পাইয়েছে।"
          },
          {
            "en": "The rest read mustanfirah, with kasr on the fa'. Al-Qurtubi and al-Baghawi both gloss it as nafirah, bolting, and at-Tabari names its readers as the general body of the reciters of Kufah and Basrah, along with some of the Makkans. On this reading the word is active. The donkeys are not described as being chased off, only as running, and the fear is their own.",
            "bn": "বাকিরা পড়েছেন মুসতানফিরাহ, ফা অক্ষরে যের দিয়ে। কুরতুবী ও বাগাভী দুজনেই এর অর্থ করেন নাফিরাহ, অর্থাৎ পলায়নরত। তাবারী জানান, এ কিরাআত কূফা ও বসরার সাধারণ কারীদের, আর মক্কার কয়েকজন কারীরও। এ কিরাআতে শব্দটা কর্তৃবাচ্য। গাধাগুলোকে কেউ তাড়া করছে এমন বলা হচ্ছে না, শুধু বলা হচ্ছে তারা ছুটছে। ভয়টা তাদের নিজেদের।"
          },
          {
            "en": "Neither reading changes the outline of the scene: a herd, a fright and a flight. What shifts is the weight. Mustanfarah lets the listener feel the force of whatever drives them off. Mustanfirah keeps the eye on the animals themselves and on the run they make. As-Sa'di's herd that sets itself off sits easily with the active sense, though he names neither reading in the text fetched for this verse, and nothing here should be taken as his choice between them.",
            "bn": "কোনো কিরাআতেই দৃশ্যের রূপরেখা বদলায় না: একটা পাল, একটা আতঙ্ক, একটা পলায়ন। বদলায় শুধু জোরটা। মুসতানফারাহ শ্রোতাকে অনুভব করায়, যা তাদের তাড়িয়ে দিচ্ছে তার শক্তি। মুসতানফিরাহ দৃষ্টি রাখে প্রাণীগুলোর উপর, আর তাদের নিজেদের দৌড়ের উপর। যে পাল নিজেই নিজেকে ছুটিয়ে দেয়, সা'দীর সেই ছবি কর্তৃবাচ্য অর্থের সঙ্গে সহজে মিলে যায়। তবে এ আয়াতে তাঁর যে লেখা পড়া হয়েছে, তাতে তিনি কোনো কিরাআতের নাম নেননি। তাই এখানকার কোনো কথাকেই দুই কিরাআতের মধ্যে তাঁর পছন্দ বলে ধরা যাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Istanfara Said Like Nafara",
          "bn": "ইস্তানফারা আর নাফারা একই কথা"
        },
        "p": [
          {
            "en": "Why does the active reading carry the longer verb form at all, if it only means to bolt? Al-Qurtubi and al-Baghawi answer from usage. The Arabs say nafara and istanfara with one meaning, as they say 'ajiba and ista'jaba, to wonder, and al-Qurtubi adds a third pair, sakhira and istaskhara, to mock. Here, they say, the longer verb carries no extra sense: it means what the short one means. Their point settles the meaning of the kasr reading, and it says nothing about which reading to prefer.",
            "bn": "কর্তৃবাচ্য কিরাআতের অর্থ যদি শুধু ছুটে পালানোই হয়, তবে লম্বা ক্রিয়ারূপটা কেন? কুরতুবী ও বাগাভী জবাব দেন আরবদের ব্যবহার থেকে। আরবরা নাফারা আর ইস্তানফারা একই অর্থে বলে, যেমন বলে আজিবা আর ইস্তা'জাবা, দুটোরই মানে অবাক হওয়া। কুরতুবী আরেকটা জোড়া যোগ করেন: সাখিরা আর ইস্তাসখারা, ঠাট্টা করা। তাঁদের কথা হলো, এখানে লম্বা ক্রিয়াটা বাড়তি কোনো অর্থ বহন করে না, ছোটটার যা মানে, এরও তা-ই। এতে যের দেওয়া কিরাআতের অর্থ পরিষ্কার হয়। কোন কিরাআত অগ্রাধিকার পাবে, সে ব্যাপারে এ কথা কিছুই বলে না।"
          },
          {
            "en": "Al-Qurtubi and at-Tabari then cite a line that al-Farra' recited: amsik himaraka innahu mustanfirun, fi ithri ahmiratin 'amadna..., hold back your donkey, for it is bolting, on the track of other donkeys that have made off ahead (our translation). At-Tabari records al-Farra' as saying that the fath and the kasr are both common in the speech of the Arabs. The poet's donkey is running after others of its kind, which is the herd picture once more, this time from Arabic poetry rather than from scripture.",
            "bn": "এরপর কুরতুবী ও তাবারী ফাররার আবৃত্তি করা একটা কবিতার চরণ উদ্ধৃত করেন: আমসিক হিমারাকা ইন্নাহু মুসতানফিরুন, ফী ইসরি আহমিরাতিন আমাদনা..., তোমার গাধাটাকে সামলাও, ওটা ছুটে পালাচ্ছে, আগে চলে যাওয়া কয়েকটা গাধার পায়ের ছাপ ধরে (আমাদের অনুবাদ)। তাবারী জানান, ফাররার মতে যবর আর যের দুটোই আরবদের কথায় প্রচুর চলে। কবির গাধা ছুটছে নিজের জাতভাইদের পেছনে পেছনে। আবারও সেই পালের ছবি, এবার কুরআন থেকে নয়, আরবি কবিতা থেকে।"
          },
          {
            "en": "At-Tabari's own ruling closes the question for him. They are two well-known readings, he says, both sound in meaning, so whichever one a reader recites, he is right. Al-Qurtubi reports the preference of Abu 'Ubayd and Abu Hatim for the fath and still gives the kasr its meaning beside it. This article settles nothing beyond at-Tabari's words. Both readings are recited, both describe the same flight, and in either one the listener is asked to find himself in the herd while there is time to stop.",
            "bn": "তাবারী নিজের রায় দিয়ে প্রশ্নটার মীমাংসা করেন। তিনি বলেন, দুটিই সুপরিচিত কিরাআত, দুটির অর্থই সঠিক। কাজেই যে কারী যেটা পড়েন, তিনি ঠিকই পড়েন। কুরতুবী যবরের পক্ষে আবু উবায়দ ও আবু হাতিমের পছন্দের কথা জানান, আবার যেরের অর্থও তার পাশে রেখে দেন। এই লেখা তাবারীর কথার বাইরে কোনো মীমাংসা টানে না। দুটো কিরাআতই তিলাওয়াত হয়, দুটোই একই পলায়নের ছবি আঁকে। আর যেটাই পড়া হোক, শ্রোতাকে বলা হয় পালের ভেতরে নিজেকে খুঁজে দেখতে, যতক্ষণ থামার সময় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Simile Pictures",
          "bn": "উপমাটি কাদের ছবি"
        },
        "p": [
          {
            "en": "The verse describes the idolaters who heard this surah and turned from it, the people at-Tabari and al-Muyassar name. The simile is the Qur'an's own, spoken by Allah about a stance those listeners took. It licenses nothing against any living person or community, and it gives no one the right to call people donkeys, or any other animal, because they do not yet accept what he believes. Whoever borrows the picture as an insult has turned a warning meant for his own heart into a weapon for his tongue.",
            "bn": "আয়াতটি বর্ণনা করে সেই মুশরিকদের, যারা এই সূরা শুনে মুখ ফিরিয়ে নিয়েছিল। তাবারী ও মুয়াসসার তাদেরই নাম নেন। উপমাটা কুরআনের নিজের, সেই শ্রোতাদের এক আচরণ নিয়ে আল্লাহর কথা। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কেউ এখনো আমার বিশ্বাস মেনে নেয়নি বলে তাকে গাধা বা অন্য কোনো পশু বলে ডাকার অধিকারও কাউকে দেয় না। যে এই ছবিকে গালি হিসেবে ধার করে, সে নিজের অন্তরের জন্য পাঠানো সতর্কবাণীকে বানিয়ে ফেলে নিজের জিভের অস্ত্র।"
          },
          {
            "en": "Two matters lie outside this verse. What the herd flees from is named in 74:51, qaswarah, and Ma'arif al-Qur'an reports two meanings for it from the Companions, a lion or an archer and hunter; that question belongs to its own verse. And none of the tafsir texts fetched for this verse attaches a hadith to it, so this article quotes none. What remains is enough to work with: three words, a question they answer, and a picture that has lost none of its force.",
            "bn": "দুটি বিষয় এ আয়াতের বাইরে থাকে। পাল যার থেকে পালায়, তার নাম আসে ৭৪:৫১ আয়াতে: কাসওয়ারা। মাআরিফুল কুরআন জানায়, সাহাবিদের থেকে এর দুটো অর্থ বর্ণিত আছে, সিংহ, অথবা তীরন্দাজ ও শিকারি। সে প্রশ্নের জায়গা ওই আয়াতেই। আর এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এই লেখায় কোনো হাদীস উদ্ধৃত হয়নি। যা আছে, কাজের জন্য তা-ই যথেষ্ট: তিনটি শব্দ, তাদের দেওয়া একটা প্রশ্নের জবাব, আর এমন এক ছবি যার জোর একটুও কমেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing Still for the Reminder",
          "bn": "উপদেশের সামনে স্থির দাঁড়ানো"
        },
        "p": [
          {
            "en": "The next verse, 74:52, opens with bal, rather, and turns from the flight to what lay beneath it. Here the reader can stay with the picture itself. A herd runs from a predator because the predator would destroy it. The people in the verse ran from a reminder, which was sent to keep them from destruction. That reversal is the simile's sharpest edge: they treated their rescue as their hunter, and the faster they ran, the further they carried themselves from safety.",
            "bn": "পরের আয়াত, ৭৪:৫২, শুরু হয় বাল দিয়ে, অর্থাৎ বরং, আর পলায়ন থেকে নজর সরিয়ে নেয় তার নিচে লুকানো আসল কারণের দিকে। এখানে পাঠক ছবিটার কাছেই একটু থামতে পারেন। পাল শিকারি জন্তুর থেকে পালায়, কারণ সে তাদের শেষ করে দেবে। আয়াতের মানুষগুলো পালিয়েছিল একটা উপদেশ থেকে, অথচ সেটা পাঠানো হয়েছিল তাদের ধ্বংস থেকে বাঁচাতে। উপমার সবচেয়ে ধারালো দিক এই উল্টো হিসাব। যে তাদের উদ্ধার করতে এসেছিল, তাকে তারা ভাবল শিকারি। আর যত জোরে ছুটল, নিরাপত্তা থেকে তত দূরে সরে গেল।"
          },
          {
            "en": "For a reader today the question is personal. When a verse comes near a habit I would rather keep, do I let it finish, or do I change the subject, close the page, find somewhere else to be? When the people around me shy away from a reminder, do I catch their fright without asking what startled them? The opposite of the herd is not cleverness. It is stillness: to stop, turn round, and hear out the reminder that 74:49 says they turned from.",
            "bn": "আজকের পাঠকের জন্য প্রশ্নটা একান্ত নিজের। যে অভ্যাস আমি ছাড়তে চাই না, কোনো আয়াত যখন তার কাছাকাছি আসে, আমি কি আয়াতটাকে শেষ করতে দিই? নাকি প্রসঙ্গ পাল্টাই, পাতা বন্ধ করি, অন্য কোথাও চলে যাওয়ার অজুহাত খুঁজি? আশেপাশের লোকেরা যখন কোনো উপদেশ দেখে চমকে সরে যায়, তখন কী তাদের ভড়কে দিল তা না জেনেই কি আমিও তাদের ভয়ে ভয় পাই? পালের উল্টোটা চালাকি নয়, স্থিরতা। থামা, ঘুরে দাঁড়ানো, আর সেই উপদেশ শেষ পর্যন্ত শোনা, ৭৪:৪৯ আয়াত যেটা থেকে তাদের মুখ ফিরিয়ে নেওয়ার কথা বলে।"
          }
        ]
      }
    ]
  },
  "74:51": {
    "sections": [
      {
        "h": {
          "en": "What the Herd Ran From",
          "bn": "পালটা কার ভয়ে ছুটল"
        },
        "p": [
          {
            "en": "Farrat min qaswarah: fleeing from a lion, or from whatever else a qaswarah may be. The verse is three words in Arabic, and it completes the sentence begun in 74:50, where those who turn from the reminder are like alarmed donkeys. The reflection on 74:50 has told of the herd, of the question in 74:49 that the picture answers, and of the two readings of the word for bolting. What it left for this verse is the last word. What is a qaswarah, and who said so?",
            "bn": "ফাররাত মিন কাসওয়ারা: তারা পালিয়েছে সিংহ থেকে, কিংবা কাসওয়ারা বলতে আর যা বোঝায় তা থেকে। আরবিতে আয়াতটি তিনটি শব্দের। ৭৪:৫০ আয়াতে যে বাক্যের শুরু, এখানে তার শেষ। সেখানে বলা হয়েছে, উপদেশ থেকে যারা মুখ ফেরায় তারা যেন ভয়ে সন্ত্রস্ত গাধা। পালটার কথা, ৭৪:৪৯ আয়াতের যে প্রশ্নের জবাবে এই ছবি, আর ছুটে পালানোর শব্দটির দুই কিরাআত, এসব ৭৪:৫০ আয়াতের আলোচনায় বলা হয়েছে। এ আয়াতের জন্য বাকি ছিল শেষ শব্দটা। কাসওয়ারা কী, আর কে কী বলেছেন?"
          },
          {
            "en": "The verb is plain. Al-Qurtubi explains farrat with two others, nafarat and harabat: they shied, and they ran away. The noun is not plain. It is found nowhere else in the Qur'an, so no second verse helps to fix its sense, and the commentators turn to the Companions, to the generations after them and to the poets. At-Tabari opens by saying that the people of interpretation differed over the meaning of al-qaswarah. He then sets out one answer after another with their chains, and in the text read here he names no preference.",
            "bn": "ক্রিয়াটা সহজ। কুরতুবী ফাররাত শব্দের অর্থ বোঝান আরও দুটি শব্দ দিয়ে, নাফারাত ও হারাবাত: চমকে উঠল, ছুটে পালাল। কিন্তু বিশেষ্যটা সহজ নয়। কুরআনে আর কোথাও শব্দটা আসেনি, তাই অন্য কোনো আয়াত দেখে এর অর্থ মিলিয়ে নেওয়ার উপায় নেই। তাফসীরকারেরা তাই ফিরে যান সাহাবীদের কাছে, তাঁদের পরের প্রজন্মের কাছে, আর কবিদের কাছে। তাবারী শুরুতেই বলেন, কাসওয়ারার অর্থ নিয়ে ব্যাখ্যাকারেরা একমত হননি। এরপর সনদসহ একটার পর একটা মত তুলে ধরেন। এখানে পড়া পাঠে তিনি নিজের কোনো পছন্দ জানাননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Bows, Arrows and the Chase",
          "bn": "ধনুক, তীর আর শিকারির দল"
        },
        "p": [
          {
            "en": "The answer at-Tabari puts first is archers, ar-rumah. He relays it from Ibn 'Abbas (RA), from Abu Musa (RA), and from Mujahid, 'Ikrima and Qatada. Al-Qurtubi makes it his opening explanation, archers who shoot at them, and al-Baghawi credits it to Mujahid, Qatada and ad-Dahhak. Ibn Kathir calls it the view of the majority, al-jumhur. In this picture the danger is human, and it works from a distance. The herd breaks before anyone has reached it.",
            "bn": "তাবারী সবার আগে যে মত রাখেন তা হলো তীরন্দাজ, আর-রুমাত। তিনি এটি বর্ণনা করেন ইবন আব্বাস (রাঃ) ও আবু মূসা (রাঃ) থেকে, আর মুজাহিদ, ইকরিমা ও কাতাদা থেকে। কুরতুবীও ব্যাখ্যা শুরু করেন এই অর্থ দিয়েই: এমন তীরন্দাজ, যারা ওদের দিকে তীর ছোড়ে। বাগাভী মতটি বলেন মুজাহিদ, কাতাদা ও দাহহাকের নামে। ইবন কাসীরের কথায় এটাই জুমহুর, অর্থাৎ অধিকাংশের মত। এ ছবিতে বিপদটা মানুষ, আর সে আঘাত করে দূর থেকে। কেউ পৌঁছানোর আগেই পাল ভেঙে ছুট দেয়।"
          },
          {
            "en": "Close beside it stands hunters, al-qunnas. That is the word of Sa'id ibn Jubayr in at-Tabari, where Ibn 'Abbas (RA) is also reported, by another chain, as saying men of the hunt. At-Tabari lists this as a separate answer, yet some of his reports join the two. Mujahid speaks of a band of hunters from among the archers, and Qatada says they are the archers, the hunters. In one more report Qatada names not the men but what they shoot: arrows, an-nabl.",
            "bn": "এর একেবারে পাশেই আছে আরেক মত: শিকারি, আল-কুন্নাস। তাবারীতে এ কথা সাঈদ ইবন জুবাইরের। সেখানেই আরেক সনদে ইবন আব্বাস (রাঃ) থেকেও এসেছে, শিকারে বের হওয়া লোকেরা। তাবারী একে আলাদা মত হিসেবে রাখেন, তবে তাঁর কিছু বর্ণনায় দুটি মিলে যায়। মুজাহিদ বলেন তীরন্দাজদের মধ্যকার এক দল শিকারির কথা। কাতাদা বলেন, তারা তীরন্দাজ, শিকারি। আরও একটি বর্ণনায় কাতাদা মানুষের কথা না বলে বলেন তাদের ছোড়া জিনিসের কথা: তীর, আন-নাবল।"
          },
          {
            "en": "The form of the word was discussed as well. Al-Baghawi says that qaswarah in the sense of archers has no singular from its own wording, so the word names the group. Al-Qurtubi reports from some scholars of the language that al-qaswarah is the one who shoots, and that its plural is al-qasawirah. On the first account the herd faces a company of bowmen. On the second, one man is enough to scatter it. Neither commentator stops to rule between the two, and the scene holds either way.",
            "bn": "শব্দটির গঠন নিয়েও কথা হয়েছে। বাগাভী বলেন, তীরন্দাজ অর্থে কাসওয়ারা শব্দের নিজের ভেতর থেকে কোনো একবচন নেই। অর্থাৎ শব্দটা গোটা দলেরই নাম। কুরতুবী কয়েকজন ভাষাবিদের কথা জানান: কাসওয়ারা মানে যে তীর ছোড়ে, আর তার বহুবচন কাসাওয়িরা। প্রথম কথা ধরলে পালের সামনে আছে এক দল ধনুকধারী। দ্বিতীয় কথা ধরলে একজন মানুষই গোটা পালকে ছত্রভঙ্গ করতে যথেষ্ট। দুজনের কেউ এখানে থেমে মীমাংসা করেননি, আর দৃশ্যটা দুভাবেই টিকে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Lion and Its Name",
          "bn": "সিংহ, আর তার এই নাম"
        },
        "p": [
          {
            "en": "The other well-known answer is the lion. At-Tabari relays it from Abu Hurayra (RA), from Zayd ibn Aslam, from Ibn Zayd, and by two chains from Ibn 'Abbas (RA) as well. Al-Baghawi adds 'Ata' and al-Kalbi. Al-Muyassar, explaining 74:49 to 74:51 together, gives this sense alone: wild donkeys, violently shy, that fled from a ferocious lion. Al-Baghawi draws the reason from the animals themselves. When wild donkeys catch sight of the lion, he says, they run away.",
            "bn": "আরেকটি সুপরিচিত মত হলো সিংহ। তাবারী এটি বর্ণনা করেন আবু হুরায়রা (রাঃ), যায়দ ইবন আসলাম ও ইবন যায়দ থেকে, আর দুটি সনদে ইবন আব্বাস (রাঃ) থেকেও। বাগাভী এর সঙ্গে আতা ও কালবীর নাম যোগ করেন। মুয়াসসার ৭৪:৪৯ থেকে ৭৪:৫১ আয়াত একসঙ্গে ব্যাখ্যা করে, আর সেখানে শুধু এই অর্থটাই আছে: ভীষণ ভীরু বুনো গাধা, যারা হিংস্র এক সিংহ থেকে পালিয়েছে। বাগাভী কারণটা বলেন প্রাণীগুলোর স্বভাব থেকেই। বুনো গাধা সিংহ দেখলেই পালায়।"
          },
          {
            "en": "Al-Qurtubi quotes Ibn 'Arafa for why a lion might carry this name. He takes it from qasr in the sense of qahr, overpowering: the lion overpowers the other beasts of prey, and wild donkeys run from beasts of prey. The derivation shows how the word could suit a lion. Al-Qurtubi, who gave the archers first, does not offer it as an argument against them.",
            "bn": "সিংহের এমন নাম কেন হতে পারে, সে কথা কুরতুবী শোনান ইবন আরাফার মুখে। তাঁর মতে নামটা এসেছে কাসর থেকে, যার অর্থ কাহর, মানে পরাভূত করা। সিংহ অন্য হিংস্র জন্তুকেও পরাভূত করে, আর বুনো গাধা পালায় হিংস্র জন্তু দেখে। সিংহের সঙ্গে শব্দটা কীভাবে মানায়, এই ব্যুৎপত্তি তা দেখায়। তবে কুরতুবী আগে তীরন্দাজের কথাই বলেছেন, আর একে সেই মতের বিরুদ্ধে দলিল হিসেবে তোলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Strong Men, or Only Their Voices",
          "bn": "শক্তিমান মানুষ, নাকি শুধু আওয়াজ"
        },
        "p": [
          {
            "en": "A third group of answers keeps people in the scene but takes away the bow. Asked about the word, Ibn 'Abbas (RA) replies in at-Tabari that he does not know it to mean the lion in the language of any of the Arabs; it is bands of men. In another report there he says it is a gathering of men, and he points to a line of pre-Islamic verse in which the word occurs. Al-Qurtubi carries the line too, in somewhat different wording.",
            "bn": "তৃতীয় ধরনের মতগুলোতে দৃশ্যে মানুষ থাকে, কিন্তু ধনুক আর থাকে না। তাবারীর বর্ণনায় শব্দটির কথা জিজ্ঞেস করা হলে ইবন আব্বাস (রাঃ) জবাব দেন, আরবদের কারও ভাষায় এর অর্থ সিংহ বলে তিনি জানেন না, এর অর্থ মানুষের দল। সেখানেই আরেক বর্ণনায় তিনি বলেন, এর অর্থ মানুষের জমায়েত, আর প্রমাণ হিসেবে জাহেলি যুগের একটি কবিতার চরণ শোনান যেখানে শব্দটি আছে। চরণটি কুরতুবীতেও আছে, ভাষা কিছুটা আলাদা।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi relay from Zayd ibn Aslam, whom at-Tabari lists for the lion, that the word means strong men. With it comes a remark on usage. Anything strong, in al-Qurtubi's wording, is called qaswarah or qaswar among the Arabs; in al-Baghawi's wording, anything huge and strong. Al-Qurtubi adds a line by Labid ibn Rabi'a in which men called qasawir come when a shout goes up in the assembly.",
            "bn": "যায়দ ইবন আসলামকে তাবারী রেখেছেন সিংহের মতে। কুরতুবী ও বাগাভী কিন্তু তাঁর থেকেই জানান, শব্দটির অর্থ শক্তিমান মানুষ। এর সঙ্গে আরবদের ব্যবহারের কথাও আসে। কুরতুবীর ভাষায়, শক্তিশালী যেকোনো কিছুকেই আরবরা কাসওয়ারা বা কাসওয়ার বলে। বাগাভীর ভাষায়, বিশাল ও শক্তিশালী যেকোনো কিছুকে। কুরতুবী লাবীদ ইবন রাবীআর একটি চরণও আনেন, যেখানে মজলিসে হাঁক উঠলে কাসাওয়ির নামে ডাকা মানুষেরা এসে হাজির হয়।"
          },
          {
            "en": "Then the figures fade and only a sound is left. In at-Tabari, through 'Ata', Ibn 'Abbas (RA) explains the word as rikz an-nas, the voices of people. Sufyan, who passes the report on, recites 19:98, where Allah asks about generations destroyed before: do you hear from them a rikz, a sound? Al-Baghawi has a similar answer from Abu al-Mutawakkil, the clamour of people and their voices. On this reading nothing has come into view. The herd has heard something, and it is already running.",
            "bn": "এরপর মানুষগুলোও মিলিয়ে যায়, থাকে শুধু আওয়াজ। তাবারীতে আতার সূত্রে ইবন আব্বাস (রাঃ) শব্দটির অর্থ বলেন রিকযুন নাস, মানুষের গলার আওয়াজ। বর্ণনাটি যিনি পৌঁছে দিয়েছেন সেই সুফিয়ান তখন ১৯:৯৮ আয়াত পড়েন। সেখানে আল্লাহ আগের ধ্বংস হওয়া প্রজন্মগুলো নিয়ে জিজ্ঞেস করেন: তুমি কি তাদের কোনো রিকয, কোনো আওয়াজ শুনতে পাও? বাগাভীতে আবুল মুতাওয়াক্কিলের কথাও কাছাকাছি: লোকজনের শোরগোল আর তাদের গলার আওয়াজ। এই অর্থে চোখের সামনে কিছুই আসেনি। পাল শুধু কিছু একটা শুনেছে, আর তাতেই ছুট দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Snares, and the Fall of Night",
          "bn": "ফাঁদের দড়ি, রাতের আঁধার"
        },
        "p": [
          {
            "en": "Two further answers are carried by al-Qurtubi and al-Baghawi. One, from Ibn 'Abbas (RA) and in al-Baghawi through 'Ikrima, is the ropes of the hunters: not the hunter or his bow, but what he has set to catch them. The other is the night. Al-Baghawi has it from 'Ikrima: the darkness of night, since the blackness of its first part is called qaswarah. Al-Qurtubi has it from Ibn al-A'rabi and 'Ikrima, and adds an unnamed remark that the last of the night's blackness is not called by this name.",
            "bn": "কুরতুবী ও বাগাভী আরও দুটি মত শোনান। একটি ইবন আব্বাস (রাঃ) থেকে, বাগাভীতে ইকরিমার সূত্রে: শিকারিদের দড়ি। অর্থাৎ শিকারি বা তার ধনুক নয়, ধরার জন্য সে যা পেতে রেখেছে তা-ই। অন্যটি রাত। বাগাভী এটি বলেন ইকরিমার নামে: রাতের অন্ধকার, কারণ রাতের প্রথম ভাগের কালোকে কাসওয়ারা বলা হয়। কুরতুবী এটি বলেন ইবনুল আ'রাবী ও ইকরিমার নামে। সঙ্গে নাম না বলে আরেকটি কথা যোগ করেন: রাতের শেষ ভাগের কালোকে এ নামে ডাকা হয় না।"
          },
          {
            "en": "At-Tabari's text mentions neither of these. It records 'Ikrima for the archers, in two reports, so the same man appears under more than one answer, as Zayd ibn Aslam does and as Ibn 'Abbas (RA) does most of all. The commentators make no attempt to force the reports into one. They write down what reached them and say whose it is. Where the sources leave a matter open, a reader can leave it open too, without making anyone say more than he said.",
            "bn": "তাবারীর পাঠে এ দুটির কোনোটিই নেই। সেখানে ইকরিমার নামে দুটি বর্ণনায় আছে তীরন্দাজের কথা। তাই একই মানুষকে একাধিক মতের নিচে পাওয়া যায়। যায়দ ইবন আসলামের বেলায়ও তা-ই, আর সবচেয়ে বেশি ইবন আব্বাস (রাঃ)-এর বেলায়। তাফসীরকারেরা জোর করে সব বর্ণনাকে এক করতে যাননি। যা তাঁদের কাছে পৌঁছেছে তা লিখেছেন, আর কথাটা কার তা বলে দিয়েছেন। উৎস যেখানে বিষয়টা খোলা রেখেছে, পাঠকও সেখানে খোলা রাখতে পারেন। কেউ যা বলেননি, তা তাঁর মুখে বসানোর দরকার পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Four Languages",
          "bn": "চার ভাষার কাছে জিজ্ঞাসা"
        },
        "p": [
          {
            "en": "Some reports ask where the word comes from. In at-Tabari, through Yusuf ibn Mihran, Ibn 'Abbas (RA) is asked about the verse and answers with a short list: in Arabic it is al-asad, in Persian shar, in Nabataean arya, and in Abyssinian qaswarah. Ibn Kathir cites the same report with small differences in the foreign names, shir for the Persian and awya for the Nabataean. On this report a qaswarah is a lion, and the name is the Abyssinian one.",
            "bn": "শব্দটা এসেছে কোথা থেকে, কিছু বর্ণনায় সে প্রশ্নও আছে। তাবারীতে ইউসুফ ইবন মিহরানের সূত্রে ইবন আব্বাস (রাঃ)-কে আয়াতটির কথা জিজ্ঞেস করা হলে তিনি ছোট একটা তালিকা দেন: আরবিতে আল-আসাদ, ফারসিতে শার, নাবাতি ভাষায় আরিয়া, আর হাবশি ভাষায় কাসওয়ারা। ইবন কাসীর একই বর্ণনা আনেন, শুধু ভিনদেশি নামে সামান্য তফাত: ফারসিতে শীর, নাবাতিতে আওয়া। এ বর্ণনায় কাসওয়ারা মানে সিংহ, আর নামটা হাবশিদের।"
          },
          {
            "en": "Al-Qurtubi relays a list from Ibn 'Abbas (RA) too, without a chain, and it runs differently. In the tongue of the Arabs qaswarah is the lion, and in the tongue of Abyssinia it is the archers. 'Ikrima, for his part, did not accept the Abyssinian lion. At-Tabari reports that he explained the word as archers, and a man told him that it is the lion in the language of Abyssinia. 'Ikrima answered that the lion's name in the language of Abyssinia is 'anbasah.",
            "bn": "কুরতুবীও ইবন আব্বাস (রাঃ) থেকে একটা তালিকা আনেন, সনদ ছাড়া, কিন্তু সেটা অন্য রকম। আরবদের ভাষায় কাসওয়ারা হলো সিংহ, আর হাবশার ভাষায় তীরন্দাজ। ওদিকে ইকরিমা হাবশি সিংহের কথাটা মেনে নেননি। তাবারী জানান, তিনি শব্দটির অর্থ বলেছিলেন তীরন্দাজ। তখন এক লোক তাঁকে বলল, হাবশার ভাষায় এ তো সিংহ। ইকরিমা জবাব দিলেন, হাবশার ভাষায় সিংহের নাম আনবাসা।"
          },
          {
            "en": "So the reports part on the very point they were asked about. One makes the word Abyssinian for lion, one makes it Arabic for lion, and in a third Ibn 'Abbas (RA) knows of no Arabs who use it so. We repeat them as the commentaries give them and pass no judgement of our own on any of these languages. What they do show is care. The early generations did not hurry past a hard word in a short verse. They asked, compared tongues, quoted poetry, and could say: I do not know it in that sense.",
            "bn": "অর্থাৎ যে প্রশ্ন নিয়ে জিজ্ঞাসা, ঠিক সেখানেই বর্ণনাগুলো আলাদা হয়ে যায়। একটিতে শব্দটা হাবশি, অর্থ সিংহ। আরেকটিতে আরবি, অর্থ সিংহ। তৃতীয়টিতে ইবন আব্বাস (রাঃ) এমন কোনো আরবের কথা জানেন না যারা এ অর্থে শব্দটা বলে। তাফসীরে যেমন আছে আমরা তেমনই তুলে ধরলাম, এসব ভাষা নিয়ে নিজেরা কোনো রায় দিলাম না। তবে একটা জিনিস এখানে চোখে পড়ে, সেটা যত্ন। ছোট এক আয়াতের কঠিন একটা শব্দ প্রথম যুগের মানুষেরা তাড়াহুড়ো করে পেরিয়ে যাননি। জিজ্ঞেস করেছেন, ভাষার সঙ্গে ভাষা মিলিয়েছেন, কবিতা এনেছেন। আবার বলতেও পেরেছেন, এ অর্থে আমি শব্দটা জানি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whoever Means to Catch Them",
          "bn": "যে-ই ওদের ধরতে চায়"
        },
        "p": [
          {
            "en": "How do the later commentators carry so many answers? Ibn Kathir keeps two in his own explanation: the donkeys flee from one who means to hunt them, a lion or an archer. As-Sa'di does the same in fewer words: a hunter and archer who is after them, or a lion and its like. Ma'arif al-Qur'an, commenting on 74:49 to 74:55 together, says that the word has two meanings, a lion, and an archer or hunter, and that both have been reported from the Companions.",
            "bn": "এত মত পরের তাফসীরকারেরা কীভাবে সামলান? ইবন কাসীর নিজের ব্যাখ্যায় দুটো রাখেন: গাধাগুলো পালায় এমন কারও থেকে যে ওদের শিকার করতে চায়, সে সিংহ হোক বা তীরন্দাজ। সা'দী একই কাজ করেন আরও কম কথায়: ওদের পেছনে লাগা কোনো শিকারি ও তীরন্দাজ, অথবা সিংহ বা তেমন কিছু। মাআরিফুল কুরআন ৭৪:৪৯ থেকে ৭৪:৫৫ আয়াত একসঙ্গে ব্যাখ্যা করতে গিয়ে বলে, শব্দটির দুটি অর্থ: সিংহ, আর তীরন্দাজ বা শিকারি। দুটিই সাহাবীদের থেকে বর্ণিত।"
          },
          {
            "en": "Ibn Kathir's phrase is worth keeping, mimman yuridu saydaha, from one who means to hunt them, because it fits so many of the answers at once. Lion, archer, hunter and snare share it. This article prefers none of the readings. Whoever reads lion has Abu Hurayra (RA) before him, whoever reads archers has Abu Musa (RA), and Ibn 'Abbas (RA) is reported for both. The picture the verse needs, a headlong flight, is the same in each.",
            "bn": "ইবন কাসীরের কথাটুকু মনে রাখার মতো: মিম্মান ইউরীদু সাইদাহা, এমন কারও থেকে যে ওদের শিকার করতে চায়। কারণ একসঙ্গে অনেকগুলো মতের সঙ্গেই এটা মেলে। সিংহ, তীরন্দাজ, শিকারি, ফাঁদ, সবার বেলায় কথাটা খাটে। এই লেখা কোনো একটি মতকে এগিয়ে রাখে না। যিনি সিংহ পড়েন তাঁর আগে আছেন আবু হুরায়রা (রাঃ), যিনি তীরন্দাজ পড়েন তাঁর আগে আছেন আবু মূসা (রাঃ), আর ইবন আব্বাস (রাঃ) থেকে দুটোই বর্ণিত। আয়াতের যে ছবিটা দরকার, দিশেহারা এক পলায়ন, তা সব মতেই এক।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody Had Drawn a Bow",
          "bn": "কেউ তো ধনুক তোলেনি"
        },
        "p": [
          {
            "en": "Now the picture is set beside what really happened. Al-Baghawi draws the comparison: wild donkeys run when they see the lion, and in the same way these idolaters, when they heard the Prophet ﷺ reciting the Qur'an, ran from him. No one was hunting them. A man was reciting. As-Sa'di calls this among the greatest forms that shying from the truth can take. Yet with all this turning away, he adds, they make great claims for themselves. What they went on to demand is told in the reflection on 74:52.",
            "bn": "এবার ছবিটাকে রাখা যাক আসল ঘটনার পাশে। তুলনাটা বাগাভীই টানেন: বুনো গাধা সিংহ দেখলে পালায়, ঠিক তেমনি এই মুশরিকরা নবী ﷺ-কে কুরআন তিলাওয়াত করতে শুনলে তাঁর কাছ থেকে পালাত। কেউ তাদের শিকার করছিল না। একজন মানুষ তিলাওয়াত করছিলেন। সা'দী বলেন, সত্য থেকে ছিটকে সরে যাওয়ার যত বড় রূপ হতে পারে, এটা তার একটি। এত মুখ ফেরানো, এত পালানোর পরও, তিনি যোগ করেন, তাদের দাবিগুলো ছিল বড় বড়। এরপর তারা কী চেয়ে বসল, তা আছে ৭৪:৫২ আয়াতের আলোচনায়।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse or gives an occasion for its revelation. A general narration, not told about it, shows something of the one they ran from. Al-Bukhari (6483) relays from Abu Hurayra (RA) that the Prophet ﷺ compared himself to a man trying to keep moths out of a fire, for he was holding people back from the Fire while they pressed on into it. The reflection on 26:3 gives the wording. A hunter closes in to take. He ﷺ was holding on to save.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি, নাযিলের কোনো উপলক্ষও বলেনি। তবে একটি সাধারণ হাদীস আছে, এ আয়াত প্রসঙ্গে বলা নয়, যা থেকে কিছুটা বোঝা যায় তারা কার কাছ থেকে পালাচ্ছিল। বুখারী (৬৪৮৩) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ নিজের তুলনা দিয়েছেন এমন এক লোকের সঙ্গে, যে পতঙ্গকে আগুনে পড়া থেকে ঠেকাতে চাইছে। তিনিও মানুষকে জাহান্নামের আগুন থেকে টেনে ধরছেন, আর তারা তাতেই ঢুকে পড়তে চাইছে। পুরো ভাষ্য আছে ২৬:৩ আয়াতের আলোচনায়। শিকারি কাছে আসে ধরে নিতে। তিনি ﷺ ধরে রেখেছিলেন বাঁচাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Long Enough to See",
          "bn": "চোখ মেলে দেখার অবসর"
        },
        "p": [
          {
            "en": "The simile is Allah's own speech about idolaters who heard the reminder and fled from it. What it describes is their flight. It licenses nothing against any living person or community. No one may take the animal in it as a name for another human being, or laugh at somebody who walks away from a talk or a recitation. We do not know what such a person has heard before, or from whom, or what Allah will open for him tomorrow. The verse was recited so that people would stop running.",
            "bn": "উপমাটি আল্লাহর নিজের কথা, সেই মুশরিকদের নিয়ে যারা উপদেশ শুনে পালিয়েছিল। এতে আঁকা হয়েছে তাদের পালানো। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আয়াতের প্রাণীটির নাম ধরে অন্য মানুষকে ডাকা যাবে না। কেউ কোনো আলোচনা বা তিলাওয়াতের আসর থেকে উঠে গেলে তাকে নিয়ে হাসাও যাবে না। সে আগে কী শুনেছে, কার মুখে শুনেছে, আর আল্লাহ কাল তার জন্য কী খুলে দেবেন, আমরা জানি না। আয়াতটি তিলাওয়াত করা হয়েছিল মানুষ যেন পালানো থামায়।"
          },
          {
            "en": "What is left is for the one reading. On one of the answers above, a sound was enough: the herd never waited to see what made it. I can do the same with a verse, a sermon, or a friend who begins, may I tell you something? The habit breaks in a small way, by staying long enough to find out what is there. In 51:50 the same verb turns round and becomes a command, flee to Allah, and that reflection follows it further. There, at last, the running has somewhere safe to end.",
            "bn": "বাকি থাকে যিনি পড়ছেন তাঁর নিজের হিসাব। ওপরের মতগুলোর একটিতে শুধু আওয়াজই যথেষ্ট ছিল। আওয়াজটা কীসের, পাল তা দেখার জন্য দাঁড়ায়নি। আমিও তো এমন করতে পারি: একটা আয়াত শুনে, একটা খুতবা শুনে, কিংবা কোনো বন্ধু যখন বলে, একটা কথা বলব? অভ্যাসটা ভাঙে খুব ছোট একটা কাজে, সামনে কী আছে তা জানা পর্যন্ত থেকে গেলে। ৫১:৫০ আয়াতে একই ক্রিয়া ঘুরে দাঁড়িয়ে আদেশ হয়ে যায়: আল্লাহর দিকে পালাও। সে আয়াতের আলোচনায় কথাটা আরও এগিয়েছে। সেখানে এসে ছোটার অবশেষে একটা নিরাপদ শেষ মেলে।"
          }
        ]
      }
    ]
  },
  "74:52": {
    "sections": [
      {
        "h": {
          "en": "Bolting Herd, Then Bal",
          "bn": "পালানো পাল, তারপর বাল"
        },
        "p": [
          {
            "en": "The passage just before this verse asks a question and answers it with a picture. What is the matter with them, that they turn away from the reminder (74:49), as if they were alarmed donkeys fleeing from a qaswarah (74:50 and 74:51)? Ma'arif al-Qur'an, commenting on the whole group, says the reminder here is the Qur'an, as 74:54 makes explicit. It adds that qaswarah carries two meanings, a lion or an archer and hunter, and that both are reported from the Companions. Either way, the herd bolts from what it takes for a threat.",
            "bn": "এই আয়াতের ঠিক আগের অংশ একটা প্রশ্ন তোলে, তারপর জবাব দেয় একটা ছবি এঁকে। তাদের হলো কী যে উপদেশ থেকে মুখ ফিরিয়ে নিচ্ছে (৭৪:৪৯)? তারা যেন ভয়ে দিশেহারা গাধার পাল, কাসওয়ারা থেকে পালাচ্ছে (৭৪:৫০ ও ৭৪:৫১)। মাআরিফুল কুরআন পুরো আয়াতগুচ্ছের আলোচনায় বলে, এখানে উপদেশ মানে কুরআন, ৭৪:৫৪ আয়াত নিজেই তা খুলে বলেছে। কাসওয়ারা শব্দের দুটি অর্থ সেখানে উল্লেখ আছে: সিংহ, অথবা তীরন্দাজ ও শিকারি। দুটিই সাহাবিদের থেকে বর্ণিত। যে অর্থই নিন, পালটা ছুটছে এমন কিছু থেকে, যাকে সে বিপদ ভাবছে।"
          },
          {
            "en": "Then comes bal, rather, and the verse turns from how they fled to what they were after. At-Tabari draws the line plainly. What keeps these idolaters turning from this Qur'an, he says, is not that they do not know it comes from Allah. It is that every man among them wants a book from heaven sent down to him. The flight looked like fright. The verse names a demand underneath it, and the demand is personal: not one book for all, but one for each.",
            "bn": "তারপর আসে বাল, অর্থাৎ বরং। এখান থেকে আয়াতটি তাদের পালানোর ধরন ছেড়ে তাদের আসল চাওয়ার দিকে ফেরে। তাবারী রেখাটা স্পষ্ট টেনে দেন। তাঁর ব্যাখ্যায়, এই মুশরিকরা কুরআন থেকে মুখ ফিরিয়ে আছে এ কারণে নয় যে তারা জানে না এটা আল্লাহর কাছ থেকে এসেছে। কারণ হলো, তাদের প্রত্যেকে চায় আসমান থেকে একটা কিতাব তার নিজের উপর নাজিল হোক। পালানোটা দেখাচ্ছিল ভয়ের মতো। আয়াত তার নিচে লুকানো দাবিটা সামনে আনে, আর দাবিটা একান্ত ব্যক্তিগত: সবার জন্য একটি কিতাব নয়, প্রত্যেকের জন্য আলাদা একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Man, His Own Book",
          "bn": "প্রত্যেকের নিজের কিতাব"
        },
        "p": [
          {
            "en": "The wording keeps the demand individual. Kullu imri'in minhum: every single man of them, with a singular noun, so the wish belongs to each person and not only to the crowd. Yu'ta is passive, to be given, and what he wants given is suhufan munashsharah, sheets spread open. Ibn Kathir explains the clause this way: every one of these idolaters wants a book sent down to him, as one was sent down to the Prophet ﷺ. He names Mujahid and others as holding this reading.",
            "bn": "শব্দগুলো দাবিটাকে প্রত্যেকের ব্যক্তিগত করে রাখে। কুল্লু ইমরিইন মিনহুম: তাদের প্রত্যেকটি লোক। বিশেষ্যটি একবচন, তাই চাওয়াটা কেবল ভিড়ের নয়, প্রতিটি মানুষের নিজের। ইউতা কর্মবাচ্য, অর্থাৎ তাকে দেওয়া হোক। আর যা সে পেতে চায় তা হলো সুহুফান মুনাশশারা, খুলে মেলে ধরা পাতা। ইবন কাসীর বাক্যটির ব্যাখ্যা দেন এভাবে: এই মুশরিকদের প্রত্যেকে চায় তার উপর একটা কিতাব নাজিল হোক, যেমন নবী ﷺ-এর উপর নাজিল হয়েছে। এ ব্যাখ্যা তিনি মুজাহিদ ও অন্যদের বলে উল্লেখ করেন।"
          },
          {
            "en": "Ibn Kathir sets the verse beside 6:124: when a sign comes to them, they say, never will we believe until we are given the like of what the messengers of Allah were given. Al-Muyassar uses a sharper verb than want. Yatma'u, it says: each of them covets that Allah send down upon him a book from the sky, spread open, as He sent one down upon Muhammad ﷺ. On this reading the wish is not simply to read a revelation but to be its recipient, standing where the Messenger stands.",
            "bn": "ইবন কাসীর আয়াতটিকে ৬:১২৪-এর পাশে রাখেন। সেখানে বলা হয়েছে, তাদের কাছে কোনো নিদর্শন এলে তারা বলে, আল্লাহর রসূলদের যা দেওয়া হয়েছে তেমনটা আমাদের না দেওয়া পর্যন্ত আমরা কিছুতেই ঈমান আনব না। মুয়াসসার এখানে চাওয়ার চেয়ে কড়া একটা ক্রিয়া বেছে নেয়: ইয়াতমাউ, অর্থাৎ লোভ করে। তাদের প্রত্যেকে লালায়িত, আল্লাহ যেন আসমান থেকে খোলা একটা কিতাব তার উপর নাজিল করেন, যেমন মুহাম্মাদ ﷺ-এর উপর করেছেন। এ ব্যাখ্যায় চাওয়াটা শুধু ওহি পড়ার নয়। চাওয়াটা নিজেই ওহির প্রাপক হওয়ার, রসূল যেখানে দাঁড়িয়ে, ঠিক সেখানে দাঁড়ানোর।"
          }
        ]
      },
      {
        "h": {
          "en": "Spread Like Cloth, Raised Like Dead",
          "bn": "কাপড়ের মতো মেলা, মৃতের মতো জাগা"
        },
        "p": [
          {
            "en": "Al-Baghawi glosses the two key words. Suhuf are books, the plural of sahifah, a written sheet, and munashsharah means manshurah, spread out. Al-Qurtubi gives the same sense in a short phrase: to be given open books. In his comment on the next verse, al-Qurtubi also records a variant: Sa'id ibn Jubayr read the words as suhfan munsharah, with the ha and the nun left without a vowel.",
            "bn": "বাগাভী মূল দুটি শব্দের অর্থ বলে দেন। সুহুফ মানে কিতাব, এটি সহীফার বহুবচন, সহীফা মানে লেখা পাতা। আর মুনাশশারা মানে মানশূরা, অর্থাৎ মেলে ধরা। কুরতুবীও ছোট্ট একটি কথায় একই অর্থ দেন: খোলা কিতাব দেওয়া হোক। পরের আয়াতের আলোচনায় কুরতুবী একটি ভিন্ন পাঠও উল্লেখ করেন। সাঈদ ইবন জুবাইর শব্দ দুটি পড়েছিলেন সুহফান মুনশারা, হা আর নুন দুটিই হরকতহীন।"
          },
          {
            "en": "Quieting the ha, al-Qurtubi says, is only a lightening of the word. The form with the nun is irregular, because Arabic says nashartu, I spread out a cloth, and not anshartu. He then offers a way the form could still stand. The sheet may be likened to a dead thing, lifeless while folded and alive once spread, so the word follows the usage anshara Allahu al-mayyit, Allah raised the dead. The image runs both ways, he notes, since raising the dead is itself likened to spreading a cloth.",
            "bn": "কুরতুবী বলেন, হা-কে হরকতহীন করা শুধু উচ্চারণ হালকা করা। কিন্তু নুনের রূপটি বিরল, কারণ আরবিতে বলা হয় নাশারতুস সাওবা, আমি কাপড় মেলে দিলাম, আনশারতু বলা হয় না। তারপর তিনি দেখান, রূপটি তবু কীভাবে টিকতে পারে। পাতাকে মৃতের সঙ্গে তুলনা করা যায়: ভাঁজ করা অবস্থায় যেন প্রাণহীন, মেলে ধরলে প্রাণ ফিরে পায়। তখন শব্দটি আনশারাল্লাহুল মাইয়িত, আল্লাহ মৃতকে জীবিত করলেন, এই ব্যবহারের পথ ধরে। তুলনাটা দুই দিকেই চলে, কারণ মৃতকে জীবিত করাকেও কাপড় মেলে দেওয়ার সঙ্গে তুলনা করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "To So-and-So, From the Lord",
          "bn": "অমুকের প্রতি, রবের পক্ষ থেকে"
        },
        "p": [
          {
            "en": "What would such a scroll say? The commentators relay several answers, and the first is a letter with a name on it. In at-Tabari, by his chain to Mujahid, the scroll was to read: to so-and-so, from the Lord of the worlds. Al-Qurtubi gives Mujahid's words more fully: they wanted a book sent down to each one of them in which Allah, Mighty and Majestic, had written, to so-and-so son of so-and-so. Each man wanted to be the addressee, not one listener among many.",
            "bn": "এমন লিপিতে কী লেখা থাকত? তাফসীরকারেরা কয়েকটি জবাব বর্ণনা করেন। প্রথম জবাব: নাম লেখা একটা চিঠি। তাবারী নিজের সনদে মুজাহিদ থেকে আনেন, লিপিতে লেখা থাকবে: অমুকের প্রতি, জগতসমূহের রবের পক্ষ থেকে। কুরতুবী মুজাহিদের কথাটা আরেকটু পূর্ণ করে দেন। তারা চেয়েছিল তাদের প্রত্যেকের উপর এমন কিতাব নামুক, যাতে মহান আল্লাহ লিখে দিয়েছেন: অমুকের ছেলে অমুকের প্রতি। প্রত্যেকে চাইছিল চিঠির প্রাপক হতে, অনেক শ্রোতার একজন হয়ে থাকতে নয়।"
          },
          {
            "en": "Qatada, by at-Tabari's chain, puts the demand into their mouths. Some people said, he reports: O Muhammad, if it would please you that we follow you, bring us a writing addressed especially to so-and-so and so-and-so, in which we are commanded to follow you. Al-Qurtubi names the speakers in his own account: Abu Jahl and a group of Quraysh, who said, bring us books from the Lord of the worlds with these words written in them, I have sent Muhammad to you.",
            "bn": "তাবারীর সনদে কাতাদা দাবিটা তাদের নিজেদের ভাষায় তুলে ধরেন। কিছু লোক বলেছিল: হে মুহাম্মাদ, আমরা তোমার অনুসরণ করি, এটা যদি তোমার ভালো লাগে, তবে অমুক আর অমুকের নামে আলাদা করে একটা লিপি এনে দাও, যাতে আমাদের হুকুম দেওয়া থাকবে তোমার অনুসরণ করতে। কুরতুবী নিজের বর্ণনায় বক্তাদের নাম বলেন: আবু জাহল ও কুরাইশের একদল লোক। তারা বলেছিল, জগতসমূহের রবের পক্ষ থেকে আমাদের জন্য এমন কিতাব আনো, যাতে লেখা থাকবে: আমি মুহাম্মাদকে তোমাদের কাছে রসূল করে পাঠিয়েছি।"
          },
          {
            "en": "Al-Baghawi gathers the same account under the words the commentators said: the unbelievers of Quraysh told the Messenger of Allah ﷺ, let there be at the head of each man of us, by morning, a spread-open writing from Allah that you are His messenger, commanding us to follow you. These are reports the commentators relay about what was said. At-Tabari gives chains to Qatada and Mujahid; the others here give none. None of the commentaries fetched for this verse attaches a hadith to it.",
            "bn": "বাগাভী একই ঘটনা আনেন 'তাফসীরকারেরা বলেছেন' কথাটির অধীনে। কুরাইশের কাফিররা রসূলুল্লাহ ﷺ-কে বলেছিল, সকালে উঠে আমাদের প্রত্যেকে যেন মাথার কাছে আল্লাহর পক্ষ থেকে খোলা একটা লিপি পায়, যাতে লেখা থাকবে তুমি তাঁর রসূল, আর আমাদের হুকুম দেওয়া থাকবে তোমার অনুসরণ করতে। এগুলো তাফসীরকারদের বর্ণনা, কী বলা হয়েছিল তার বিবরণ। তাবারী কাতাদা ও মুজাহিদ পর্যন্ত সনদ দেন, এখানকার বাকিরা কোনো সনদ দেন না। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Acquittal With No Deeds",
          "bn": "আমল ছাড়াই মুক্তির সনদ"
        },
        "p": [
          {
            "en": "A second line of reading changes what the scroll would certify, from a mission to an acquittal. Al-Qurtubi cites Ibn Abbas (RA): they used to say that if Muhammad were truthful, let each man of us wake to find beside him a sheet carrying his bara'ah, his release, and his safety from the Fire. On this report the sheet would vouch not for the Prophet ﷺ but for its holder. The proof they asked for was proof that they themselves were safe.",
            "bn": "দ্বিতীয় এক ধারার ব্যাখ্যায় লিপির বিষয়বস্তুই বদলে যায়: রিসালাতের সাক্ষ্য নয়, মুক্তির সনদ। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন: তারা বলত, মুহাম্মাদ যদি সত্যবাদী হয়, তবে সকালে আমাদের প্রত্যেকের কাছে যেন একটা পাতা থাকে, যাতে তার বারাআত, অর্থাৎ দায়মুক্তি, আর জাহান্নাম থেকে নিরাপত্তা লেখা থাকবে। এ বর্ণনায় পাতাটা নবী ﷺ-এর পক্ষে সাক্ষ্য দেয় না, সাক্ষ্য দেয় যে পাতা হাতে পেল তার পক্ষে। তারা যে প্রমাণ চাইছিল, তা ছিল নিজেদের নিরাপদ থাকার প্রমাণ।"
          },
          {
            "en": "Qatada, in a second remark that both at-Tabari and Ibn Kathir carry, says it in a few words: they want to be given an acquittal without deeds, bara'ah bi-ghayri 'amal. Al-Qurtubi quotes Matar al-Warraq to the same effect: they wanted to be given it without deeds. Here the demand turns inward. A release that arrives overnight asks nothing of the one who holds it. It needs no prayer, no repentance and no change of conduct, only a sheet with his name.",
            "bn": "কাতাদার আরেকটি কথা তাবারী ও ইবন কাসীর দুজনেই এনেছেন। অল্প কথায় তিনি বলেন: তারা চায় আমল ছাড়াই দায়মুক্তির সনদ পেতে, বারাআতুন বিগাইরি আমাল। কুরতুবী একই মর্মে মাতার আল-ওয়াররাকের কথা আনেন: তারা চেয়েছিল আমল ছাড়াই তা পেয়ে যেতে। এখানে দাবিটা নিজের দিকে ঘুরে যায়। রাতারাতি পৌঁছে যাওয়া মুক্তিনামা যার হাতে আসে, তার কাছে কিছুই চায় না। নামাজ লাগে না, তওবা লাগে না, চালচলন বদলানোরও দরকার পড়ে না। লাগে শুধু তার নাম লেখা একটা পাতা।"
          },
          {
            "en": "Al-Kalbi, quoted by both al-Qurtubi and al-Baghawi, reports a different pretext. The idolaters said: we have heard that a man of the Children of Israel would wake to find his sin and its expiation written at his head, so bring us the like. That is their claim as al-Kalbi gives it. Al-Qurtubi then adds an unnamed view that reads the scrolls as a figure for good mention, the wish to be spoken of well, and one more saying of theirs: if a person's sins are written against him, why do we not see it?",
            "bn": "কালবীর বর্ণনা কুরতুবী ও বাগাভী দুজনেই এনেছেন, আর তাতে অজুহাতটা ভিন্ন। মুশরিকরা বলেছিল: আমরা শুনেছি, বনী ইসরাঈলের কোনো লোক সকালে উঠে মাথার কাছে তার গুনাহ আর তার কাফফারা লেখা অবস্থায় পেত, আমাদের জন্যও তেমন কিছু আনো। এটা কালবীর ভাষ্যে তাদের নিজেদের দাবি। এরপর কুরতুবী নাম ছাড়া একটি মত আনেন, যাতে লিপিকে রূপক ধরা হয় সুনামের, অর্থাৎ লোকে ভালো বলুক, এই চাওয়ার। সঙ্গে তাদের আরেকটি কথাও আনেন: মানুষের গুনাহ যদি তার নামে লেখা হয়, তবে আমরা তা দেখি না কেন?"
          }
        ]
      },
      {
        "h": {
          "en": "A Demand Heard Before",
          "bn": "আগেও শোনা এক দাবি"
        },
        "p": [
          {
            "en": "The demand was not new to the Qur'an. Al-Qurtubi calls 17:93 its counterpart, where the deniers say: we will not believe in your ascent until you bring down to us a book we can read. The reply given there to the Prophet ﷺ is brief: say, exalted is my Lord, was I ever anything but a human messenger? It does not bargain over the terms they set. It states what he is, and leaves the sending of signs where it belongs.",
            "bn": "দাবিটা কুরআনে নতুন নয়। কুরতুবী ১৭:৯৩ আয়াতকে এর সমতুল্য বলেন। সেখানে অস্বীকারকারীরা বলে: তুমি আসমানে উঠে গেলেও আমরা বিশ্বাস করব না, যতক্ষণ না আমাদের জন্য এমন কিতাব নামিয়ে আনো যা আমরা পড়তে পারি। সেখানে নবী ﷺ-কে যে জবাব শেখানো হয়, তা ছোট্ট: বলো, আমার রব পবিত্র, আমি কি একজন মানুষ রসূল ছাড়া আর কিছু? তাদের বেঁধে দেওয়া শর্ত নিয়ে এ জবাব দরকষাকষি করে না। তিনি কী, শুধু সেটুকু বলে দেয়, আর নিদর্শন পাঠানোর ভার রেখে দেয় যাঁর হাতে তা আছে, তাঁর কাছেই।"
          },
          {
            "en": "The reply in 6:124, the verse Ibn Kathir sets beside ours, meets the other half of the demand, each man's wish to be given what the messengers were given: Allah knows best where to place His message. The two replies leave both the choice of messenger and the form of the message with Allah. Neither answers the demand by meeting it. Both answer it by naming who decides, and the deciding does not rest with those who ask.",
            "bn": "ইবন কাসীর যে ৬:১২৪ আয়াতকে এর পাশে রাখেন, তার জবাব দাবির অন্য অর্ধেকের দিকে যায়। রসূলদের যা দেওয়া হয়েছে, প্রত্যেকে তা নিজে পেতে চেয়েছিল। জবাব হলো: আল্লাহই ভালো জানেন তাঁর রিসালাত কোথায় রাখবেন। দুটি জবাব মিলে রসূল বাছাইয়ের ভার আর বার্তার ধরন বেছে নেওয়ার ভার, দুটিই আল্লাহর হাতে রেখে দেয়। কোনোটিই দাবি পূরণ করে জবাব দেয় না। দুটিই জবাব দেয় সিদ্ধান্ত কার, সেটা জানিয়ে, আর সেই সিদ্ধান্ত দাবিদারের হাতে নয়।"
          },
          {
            "en": "As-Sa'di reads the claim behind the demand and rejects it. Each of them, he says, alleges that he will not yield to the truth except by such a scroll sent down from heaven, and in that they lied: had every sign come to them, they would not have believed until they saw the painful punishment. His phrase about every sign follows the wording of 10:97. Clear signs had already come to them, he adds, showing the truth and making it plain; had there been any good in them, they would have believed.",
            "bn": "সা'দী দাবির পেছনের দাবিটা পড়েন, আর তা নাকচ করেন। তিনি বলেন, তাদের প্রত্যেকে দাবি করে, আসমান থেকে এমন লিপি না নামলে সে সত্যের কাছে মাথা নোয়াবে না। এ কথায় তারা মিথ্যা বলেছে। সব নিদর্শন এসে গেলেও তারা ঈমান আনত না, যতক্ষণ না যন্ত্রণাদায়ক শাস্তি নিজের চোখে দেখত। সব নিদর্শন নিয়ে তাঁর বাক্যটি ১০:৯৭ আয়াতের শব্দ অনুসরণ করে। তিনি আরও বলেন, সত্যকে স্পষ্ট করে দেখানো সুস্পষ্ট নিদর্শন তো তাদের কাছে আগেই এসেছিল। তাদের মধ্যে কোনো কল্যাণ থাকলে তারা ঈমান আনত।"
          }
        ]
      },
      {
        "h": {
          "en": "What Had Spoiled Them",
          "bn": "যা তাদের নষ্ট করেছিল"
        },
        "p": [
          {
            "en": "The next verse cuts the demand off: kalla, no, rather they do not fear the Hereafter (74:53). At-Tabari spells out the refusal. The matter is not as they claim, that if they were given spread-open scrolls they would believe. They do not fear Allah's punishment, and they do not believe in the resurrection, the reward and the penalty. That, he says, is what drove them to turn from Allah's reminder, and made it easy for them to stop listening to His revelation.",
            "bn": "পরের আয়াত দাবিটা সেখানেই থামিয়ে দেয়: কাল্লা, কক্ষনো নয়, বরং তারা আখিরাতকে ভয় করে না (৭৪:৫৩)। তাবারী এই প্রত্যাখ্যান খুলে বলেন। তারা যে দাবি করে, খোলা লিপি পেলে বিশ্বাস করত, ব্যাপারটা তেমন নয়। আসল কথা হলো, আল্লাহর শাস্তিকে তারা ভয় করে না। পুনরুত্থান, পুরস্কার আর শাস্তিতেও তারা বিশ্বাস করে না। তাঁর মতে, এটাই তাদের আল্লাহর উপদেশ থেকে মুখ ফেরাতে টেনে নিয়েছে। আর তাঁর ওহি ও নাজিলকৃত বাণী শোনা ছেড়ে দেওয়া এ কারণেই তাদের কাছে সহজ হয়ে গেছে।"
          },
          {
            "en": "Qatada's line, which at-Tabari carries, names the root with one verb: what spoiled them, afsadahum, was that they did not believe in the Hereafter and did not fear it. Ibn Kathir uses the same verb: what spoiled them was their lack of faith in it and their denial that it will come. As-Sa'di is blunter about the demand itself. They meant by it nothing but ta'jiz, to set a condition that could not be met. Had they feared the Hereafter, what came from them would not have come.",
            "bn": "কাতাদার যে কথা তাবারী এনেছেন, তা একটি ক্রিয়াতেই শিকড়টা দেখিয়ে দেয়: আফসাদাহুম, তাদের নষ্ট করেছে এই যে তারা আখিরাতে বিশ্বাস করত না, তাকে ভয়ও করত না। ইবন কাসীরও একই ক্রিয়া ব্যবহার করেন: তাদের নষ্ট করেছে আখিরাতে ঈমান না থাকা আর তা ঘটবে বলে অস্বীকার করা। দাবিটা নিয়ে সা'দী আরও সোজাসাপ্টা। তাঁর মতে, এর পেছনে তাদের উদ্দেশ্য ছিল শুধু তা'জীয, এমন শর্ত জুড়ে দেওয়া যা পূরণ করা যায় না। আখিরাতের ভয় থাকলে তাদের থেকে যা ঘটেছে, তা ঘটত না।"
          },
          {
            "en": "Al-Qurtubi weighs two senses of kalla, it will not be, or truly, and prefers the first because it rebuts what they said. He then glosses the verse in Allah's voice: I will not give them what they wish for, because they do not fear the Hereafter, deluded by this world. Al-Muyassar, which treats 74:52 and 74:53 together, closes the pair the same way: the matter is not as they claimed; the truth is that they do not fear the Hereafter and do not believe in the raising and the recompense.",
            "bn": "কুরতুবী কাল্লা শব্দের দুটি অর্থ মেপে দেখেন: এমন হবে না, অথবা নিশ্চয়ই। প্রথমটিকেই তিনি ভালো বলেন, কারণ এতে তাদের কথার জবাব হয়। তারপর আয়াতের ব্যাখ্যা দেন আল্লাহর জবানিতে: আমি তাদের মনের চাওয়া পূরণ করব না, কারণ দুনিয়ার ধোঁকায় পড়ে তারা আখিরাতকে ভয় করে না। মুয়াসসার ৭৪:৫২ ও ৭৪:৫৩ একসঙ্গে ব্যাখ্যা করে, আর জোড়াটি শেষ করে একই সুরে: তারা যেমন দাবি করেছে, ব্যাপার তেমন নয়। আসল সত্য হলো, তারা আখিরাতকে ভয় করে না, পুনরুত্থান আর প্রতিফলে বিশ্বাসও করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Record Spread Open Anyway",
          "bn": "খোলা আমলনামা তবু আসবে"
        },
        "p": [
          {
            "en": "Read beside the rest of the Qur'an, the demand meets an answer it did not ask for. Munashsharah comes from the root n-sh-r, to spread. In 17:13 the root returns: on the Day of Resurrection each person will be brought a record which he will meet manshur, spread open, and in 17:14 he is told, read your record. And 81:10 speaks of the time when the suhuf are spread. These links are this article's own reading of the wording, not a claim made by the commentators above.",
            "bn": "কুরআনের বাকি অংশের পাশে রেখে পড়লে দাবিটা এমন এক জবাব পায়, যা তারা চায়নি। মুনাশশারা শব্দের মূল ন-শ-র, অর্থ মেলে ধরা। ১৭:১৩ আয়াতে এই মূল আবার আসে: কিয়ামতের দিন প্রত্যেক মানুষের জন্য একটা কিতাব বের করা হবে, যা সে পাবে মানশূর অবস্থায়, অর্থাৎ খোলা। ১৭:১৪ আয়াতে তাকে বলা হয়: তোমার কিতাব পড়ো। আর ৮১:১০ আয়াত বলে সেই সময়ের কথা, যখন সুহুফ খুলে ধরা হবে। এই সংযোগগুলো এ লেখার নিজের পাঠ, ওপরে যাঁদের নাম এসেছে সেই তাফসীরকারদের দাবি নয়।"
          },
          {
            "en": "The verse records what particular deniers in Makkah demanded, as the commentators name them. It licenses nothing against any living person or community, and it hands no reader a label to fix on anyone. Its use is inward. Each of us can ask what private condition we attach before acting on what we already know, and whether we treat the Qur'an as a notice for others while waiting for something addressed to ourselves. The sheet with my name on it may be the excuse I keep for not starting.",
            "bn": "আয়াতটি বর্ণনা করে মক্কার নির্দিষ্ট কিছু অস্বীকারকারী কী দাবি করেছিল, তাফসীরকারেরা যাদের নামও বলেছেন। বর্তমানের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কারও গায়ে তকমা সেঁটে দেওয়ার কোনো হাতিয়ারও পাঠকের হাতে তুলে দেয় না। এর কাজ ভেতরের দিকে। আমরা প্রত্যেকে নিজেকে জিজ্ঞেস করতে পারি, যা আগেই জানি তার উপর আমল করার আগে কোন গোপন শর্ত জুড়ে রাখি। কুরআনকে কি অন্যদের জন্য টাঙানো নোটিশ ভাবি, আর নিজের নামে আলাদা কিছুর অপেক্ষায় থাকি? নিজের নাম লেখা সেই পাতাটাই হয়তো শুরু না করার অজুহাত।"
          },
          {
            "en": "The surah's answer is already in its closing lines: no, it is a reminder, so whoever wills will remember it (74:54 and 74:55). What came was not a sheet at each man's head but one message spoken to all, and it reaches whoever hears it now. What Qatada named, a release without deeds, is the one thing no scroll could have delivered. The record that will be spread open is written by deeds, and the pages are still being filled while there is time to fill them.",
            "bn": "সূরার জবাব তার শেষ আয়াতগুলোতেই আছে: কক্ষনো নয়, এটা তো উপদেশ, অতএব যে চায় সে তা স্মরণ করবে (৭৪:৫৪ ও ৭৪:৫৫)। যা এসেছে তা প্রত্যেকের মাথার কাছে রাখা আলাদা পাতা নয়, সবার উদ্দেশে বলা একটিই বার্তা। আজ যে তা শোনে, তার কাছেও তা পৌঁছায়। কাতাদা যার নাম দিয়েছিলেন, আমল ছাড়া মুক্তির সনদ, কোনো লিপিই তা এনে দিতে পারত না। যে আমলনামা খুলে ধরা হবে, তা লেখা হয় আমল দিয়েই। আর সময় থাকতে থাকতে তার পাতাগুলো এখনো ভরে উঠছে।"
          }
        ]
      }
    ]
  },
  "74:56": {
    "sections": [
      {
        "h": {
          "en": "Al-Muddaththir's Closing Sentence",
          "bn": "সূরা মুদ্দাসসিরের শেষ বাক্য"
        },
        "p": [
          {
            "en": "This is the last verse of Surat al-Muddaththir. The verses before it picture people turning from the reminder as if they were startled donkeys fleeing a lion (74:50 and 74:51), each of them wanting scrolls spread open for himself (74:52). The answer comes in 74:53: no, they do not fear the Hereafter. Then 74:54 and 74:55: no, it is a reminder, so whoever wills will remember it. Ibn Kathir quotes 74:55 and 74:56 together and sets them beside 76:30, and you do not will unless Allah wills.",
            "bn": "এটি সূরা মুদ্দাসসিরের শেষ আয়াত। আগের আয়াতগুলো একদল মানুষের ছবি আঁকে, যারা উপদেশ থেকে এমনভাবে মুখ ফিরিয়ে নেয় যেন সিংহের ভয়ে ছুটে পালানো ভীত গাধা (৭৪:৫০ ও ৭৪:৫১)। তাদের প্রত্যেকে চায়, তার নামে খোলা চিঠি আসুক (৭৪:৫২)। জবাব আসে ৭৪:৫৩ আয়াতে: কখনো নয়, আসলে তারা আখিরাতকে ভয় করে না। তারপর ৭৪:৫৪ ও ৭৪:৫৫: কখনো নয়, এ তো উপদেশ, যার ইচ্ছা সে তা থেকে শিক্ষা নেবে। ইবন কাসীর ৭৪:৫৫ আর ৭৪:৫৬ একসঙ্গে উদ্ধৃত করেন এবং পাশে রাখেন ৭৬:৩০ আয়াত: আল্লাহ না চাইলে তোমরা কিছুই চাইতে পারো না।"
          },
          {
            "en": "Those verses speak of one group of deniers; they license nothing against any living person or community. The verse itself, eleven Arabic words, has two halves. The first, wa ma yadhkuruna illa an yasha'a Allah, says they will not remember unless Allah wills. The second, huwa ahl al-taqwa wa ahl al-maghfira, names Him as the One worthy of taqwa and worthy of forgiveness. What follows takes each half through the commentators, a reading difference in the verb, and the one narration they attach here.",
            "bn": "ওই আয়াতগুলো একদল অস্বীকারকারীর কথা বলে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি তা দেয় না। ১১টি আরবি শব্দের আমাদের আয়াতটির দুটি অংশ। প্রথম অংশ, ওয়া মা ইয়াযকুরূনা ইল্লা আঁই ইয়াশাআল্লাহ: আল্লাহ না চাইলে তারা উপদেশ গ্রহণ করবে না। দ্বিতীয় অংশ, হুওয়া আহলুত তাকওয়া ওয়া আহলুল মাগফিরাহ: তাকওয়ার যোগ্য তিনিই, মাগফিরাতের যোগ্যও তিনিই। সামনে প্রতিটি অংশ দেখা হবে তাফসীরকারদের চোখে। সঙ্গে থাকবে ক্রিয়াপদটির এক পাঠভেদ, আর এখানে তাঁরা যে একটি বর্ণনা জুড়ে দেন, সেটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembering That Reaches Action",
          "bn": "যে স্মরণ আমলে গড়ায়"
        },
        "p": [
          {
            "en": "At-Tabari glosses the first half: they do not remember this Qur'an, taking admonition from it and putting what is in it to use, unless Allah wills that they remember it. Remembering in his reading is no passing thought. It runs on into conduct, yatta'izuna bihi wa yasta'miluna ma fihi, heeding it and acting on its contents. Al-Qurtubi gives the verb as ma yatta'izun, they do not take admonition, and adds that they are not able to take admonition and remember except by Allah's willing that for them. Knowing the words, on this account, is not yet remembering them.",
            "bn": "প্রথম অংশের ব্যাখ্যায় তাবারী বলেন: তারা এই কুরআনকে স্মরণ করে না, তা থেকে উপদেশ নেয় না, তার ভেতরের কথা কাজে লাগায় না, যতক্ষণ না আল্লাহ চান যে তারা তা স্মরণ করুক। তাঁর পাঠে এই স্মরণ মনের এক ঝলক ভাবনা নয়। তা আচরণ পর্যন্ত গড়ায়: ইয়াত্তাইযূনা বিহী ওয়া ইয়াসতা'মিলূনা মা ফীহি, অর্থাৎ উপদেশ মানা এবং ভেতরের কথা অনুযায়ী আমল করা। কুরতুবী ক্রিয়াটির অর্থ করেন মা ইয়াত্তাইযূন, তারা উপদেশ নেয় না। তিনি যোগ করেন, আল্লাহ তাদের জন্য তা না চাইলে উপদেশ নেওয়ার আর স্মরণ করার সামর্থ্যই তাদের নেই। এই ব্যাখ্যায় শব্দগুলো জানা থাকলেই স্মরণ হয়ে যায় না।"
          },
          {
            "en": "The Muyassar reads the last three verses as one thought. Truly the Qur'an is an eloquent admonition, sufficient for them to take heed; whoever wants to take heed does so and benefits from its guidance; and they do not take heed of it unless Allah wills guidance for them. The object of remembering is the same Qur'an that 74:54 calls a tadhkira. On these readings the trouble in 74:49 to 74:53 is no shortage of reminding. The reminder is complete. What remains open is who will take it.",
            "bn": "মুয়াসসার শেষ তিনটি আয়াতকে একটি ভাবনা হিসেবে পড়ে। সত্যিই কুরআন এক জোরালো উপদেশ, তাদের শিক্ষা নেওয়ার জন্য যথেষ্ট। যে শিক্ষা নিতে চায়, সে নেয় এবং এর হিদায়াত থেকে উপকৃত হয়। আর আল্লাহ তাদের জন্য হিদায়াত না চাইলে তারা এ থেকে শিক্ষা নেয় না। স্মরণের বিষয় সেই কুরআনই, ৭৪:৫৪ আয়াত যাকে তাযকিরা বলেছে। এই ব্যাখ্যাগুলো অনুযায়ী ৭৪:৪৯ থেকে ৭৪:৫৩ পর্যন্ত যে সমস্যা, তা উপদেশের ঘাটতি নয়। উপদেশ পূর্ণ হয়ে গেছে। প্রশ্ন শুধু এটুকু, কে তা গ্রহণ করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "They Remember, or You Remember",
          "bn": "তারা, নাকি তোমরা"
        },
        "p": [
          {
            "en": "Al-Baghawi records a reading difference in the verb. Nafi' and Ya'qub read tadhkuruna, with the letter ta', you will not remember; the others read yadhkuruna, with ya', they will not remember. Al-Qurtubi gives the same split: the reading of the general body of readers is with ya', and Nafi' and Ya'qub read with ta'. He also reports each side's preference. Abu 'Ubayd chose ya' because of the words just before, no, rather they do not fear the Hereafter (74:53). Abu Hatim chose ta' because it is more general.",
            "bn": "ক্রিয়াপদটিতে এক পাঠভেদের কথা লেখেন বাগাভী। নাফি' ও ইয়াকূব পড়েছেন তাযকুরূন, তা অক্ষর দিয়ে: তোমরা উপদেশ গ্রহণ করবে না। বাকিরা পড়েছেন ইয়াযকুরূন, ইয়া অক্ষর দিয়ে: তারা উপদেশ গ্রহণ করবে না। কুরতুবীও একই ভাগ দেখান। সাধারণ কারীদের পাঠ ইয়া দিয়ে, আর নাফি' ও ইয়াকূব পড়েছেন তা দিয়ে। দুই পক্ষের পছন্দও তিনি উল্লেখ করেন। আবূ উবাইদ ইয়া বেছে নিয়েছেন ঠিক আগের কথার কারণে: কখনো নয়, আসলে তারা আখিরাতকে ভয় করে না (৭৪:৫৩)। আবূ হাতিম তা বেছে নিয়েছেন, কারণ তা বেশি ব্যাপক।"
          },
          {
            "en": "Al-Qurtubi adds that the readers agreed on the light form of the verb, so the difference lies in who is spoken of, not in the word itself. Neither source ranks one reading above the other; the preferences belong to Abu 'Ubayd and Abu Hatim, and are reported as theirs. On both readings the claim about will is identical: remembering does not happen unless Allah wills. With ya' the verse speaks about the people of 74:49 to 74:53. With ta' it turns to address its hearers, and the listener is no longer outside the sentence.",
            "bn": "কুরতুবী আরও বলেন, ক্রিয়াটির হালকা রূপ নিয়ে কারীরা একমত। তাই পার্থক্যটা শব্দে নয়, কাদের কথা বলা হচ্ছে তাতে। কোনো সূত্রই একটি পাঠকে অন্যটির উপরে স্থান দেয়নি। পছন্দগুলো আবূ উবাইদ ও আবূ হাতিমের নিজের, আর সেভাবেই তা উদ্ধৃত হয়েছে। ইচ্ছা নিয়ে আয়াতের দাবি দুই পাঠেই এক: আল্লাহ না চাইলে উপদেশ গ্রহণ ঘটে না। ইয়া দিয়ে পড়লে আয়াত ৭৪:৪৯ থেকে ৭৪:৫৩ পর্যন্ত বর্ণিত লোকদের কথা বলে। তা দিয়ে পড়লে আয়াত শ্রোতাদের দিকে মুখ ফেরায়। তখন যে শুনছে, সে আর বাক্যের বাইরে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Will Beneath a Will",
          "bn": "ইচ্ছার উপরে ইচ্ছা"
        },
        "p": [
          {
            "en": "Why should remembering depend on Allah's will? At-Tabari gives the reason in one clause: no one is able to do anything except that Allah wills to make him able to do it and gives him the power for it. Al-Baghawi cites Muqatil for the sense of the exception: unless Allah wills guidance for them. The Muyassar uses the same words, unless Allah wills guidance for them. In these readings the will in question is not a bare permission. It is Allah giving the capacity, and giving the guidance that makes heeding possible.",
            "bn": "উপদেশ গ্রহণ কেন আল্লাহর ইচ্ছার উপর নির্ভর করবে? তাবারী কারণটা বলেন এক বাক্যে: আল্লাহ কাউকে সক্ষম করতে না চাইলে এবং তাকে সামর্থ্য না দিলে কেউ কোনো কিছুই করতে পারে না। ব্যতিক্রমটির অর্থ বোঝাতে বাগাভী মুকাতিলের কথা আনেন: যদি না আল্লাহ তাদের জন্য হিদায়াত চান। মুয়াসসারও একই কথা বলে, আল্লাহ তাদের জন্য হিদায়াত না চাইলে। এসব ব্যাখ্যায় এখানে ইচ্ছা মানে শুধু অনুমতি নয়। আল্লাহ সামর্থ্য দেন, আর সেই হিদায়াত দেন যার ফলে উপদেশ মানা সম্ভব হয়।"
          },
          {
            "en": "As-Sa'di draws the widest conclusion. Allah's will is effective and all-embracing, and no event, small or large, falls outside it. He reads the verse as a reply to two views: one does not place the acts of servants under Allah's will, and the other claims the servant has no real will and no real act and is simply compelled. In as-Sa'di's words, Allah here affirmed for His servants a real will and a real act, and made that will follow His own.",
            "bn": "সবচেয়ে ব্যাপক সিদ্ধান্ত টানেন সা'দী। আল্লাহর ইচ্ছা কার্যকর ও সর্বব্যাপী, ছোট-বড় কোনো ঘটনাই তার বাইরে নয়। তিনি আয়াতটিকে দুটি মতের জবাব হিসেবে পড়েন। একটি মত বান্দার কাজকে আল্লাহর ইচ্ছার অধীনে আনে না। অন্যটির দাবি, বান্দার সত্যিকারের কোনো ইচ্ছা বা কাজ নেই, সে কেবল বাধ্য। সা'দীর ভাষায়, আল্লাহ এখানে বান্দার জন্য সত্যিকারের ইচ্ছা ও সত্যিকারের কাজ সাব্যস্ত করেছেন, আর সেই ইচ্ছাকে করেছেন নিজের ইচ্ছার অনুগামী।"
          },
          {
            "en": "The text itself holds both sentences next to each other, which is how Ibn Kathir quotes them: whoever wills will remember it, and they will not remember unless Allah wills. Nothing in the pair cancels either half. For a reader the practical weight is plain enough. The choice to turn towards the reminder is a person's own, and it counts. The turning is also something to ask for. A person who has found the Qur'an speaking to him has reason both to act on it and to thank Him who willed it.",
            "bn": "আয়াত নিজেই দুটি বাক্য পাশাপাশি রেখেছে, আর ইবন কাসীরও সেভাবেই উদ্ধৃত করেন: যার ইচ্ছা সে তা থেকে শিক্ষা নেবে, আর আল্লাহ না চাইলে তারা শিক্ষা নেবে না। এই জোড়ার কোনো অংশ অন্যটিকে বাতিল করে না। পাঠকের জন্য কাজের কথাটা সহজ। উপদেশের দিকে ফেরার সিদ্ধান্ত নিজের, এবং তার মূল্য আছে। আবার এই ফেরাটা চেয়ে নেওয়ারও বিষয়। কুরআন যার সঙ্গে কথা বলেছে বলে সে টের পেয়েছে, তার দুটো কাজ: সেই কথা অনুযায়ী আমল করা, আর যিনি তা চেয়েছেন তাঁর শুকরিয়া আদায় করা।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Rightly Feared",
          "bn": "ভয়ের যিনি প্রকৃত হকদার"
        },
        "p": [
          {
            "en": "Every source glosses ahl al-taqwa with the same pattern, ahl an, worthy that. Ibn Kathir: He is worthy that He be feared, and he names Qatada as the source of this explanation. At-Tabari gives Qatada's words through two chains. In the first, our Lord is rightfully owed that His prohibitions be guarded against; in the second, worthy that His prohibitions be guarded against. Al-Baghawi has the same: worthy that His prohibitions be guarded against. Here taqwa is pointed at something specific: the things He has forbidden, and keeping oneself clear of them.",
            "bn": "আহলুত তাকওয়ার ব্যাখ্যায় সব সূত্র একই গড়ন ব্যবহার করে: আহলুন আন, অর্থাৎ এর যোগ্য যে। ইবন কাসীর বলেন, তিনি এর যোগ্য যে তাঁকে ভয় করা হবে। ব্যাখ্যাটি যে কাতাদার, সে কথাও তিনি বলেন। তাবারী কাতাদার কথা আনেন দুটি সনদে। প্রথমটিতে: আমাদের রবের হক এই যে তাঁর হারাম করা বিষয়গুলো থেকে বেঁচে থাকা হবে। দ্বিতীয়টিতে: তিনি এর যোগ্য যে তাঁর হারাম থেকে বেঁচে থাকা হবে। বাগাভীও একই কথা বলেন। এখানে তাকওয়ার লক্ষ্য নির্দিষ্ট: তিনি যা নিষেধ করেছেন সেসব, আর সেগুলো থেকে নিজেকে দূরে রাখা।"
          },
          {
            "en": "At-Tabari's own gloss follows taqwa into conduct: Allah is worthy that His servants guard against His punishment for disobeying Him, and so avoid acts of disobedience and hasten to obey Him. As-Sa'di gives the reason behind the worthiness: He is worthy to be feared and worshipped because He is the god for whom alone worship is fitting. The Muyassar says worthy to be feared and obeyed, and Ma'arif al-Qur'an says He alone is worthy to be feared and entitled to be obeyed. None of them leaves taqwa as a mood.",
            "bn": "তাবারীর নিজের ব্যাখ্যা তাকওয়াকে আচরণ পর্যন্ত নিয়ে যায়। আল্লাহ এর যোগ্য যে তাঁর বান্দারা নাফরমানির শাস্তি থেকে বাঁচবে, ফলে গুনাহ এড়িয়ে চলবে আর আনুগত্যের দিকে দ্রুত এগোবে। এই যোগ্যতার কারণ বলেন সা'দী: তাঁকে ভয় করা হবে ও তাঁর ইবাদত করা হবে, কারণ তিনিই সেই ইলাহ, ইবাদত কেবল যাঁর প্রাপ্য। মুয়াসসার বলে, তিনি ভয় ও আনুগত্যের যোগ্য। মাআরিফুল কুরআন বলে, একমাত্র তিনিই ভয়ের যোগ্য আর আনুগত্যের হকদার। এঁদের কেউই তাকওয়াকে নিছক মনের অবস্থা বলে ছেড়ে দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Worthy to Forgive, and Whom",
          "bn": "মাফ করার যোগ্য, আর কাকে"
        },
        "p": [
          {
            "en": "Ahl al-maghfira is glossed as worthy to forgive, and most sources name who is forgiven. Qatada, through at-Tabari: worthy to forgive sins. Ibn Kathir: worthy to forgive the sin of whoever repents to Him and turns back. At-Tabari: worthy to forgive their sins if they do that, meaning avoid sin and hasten to obey, and not to punish them for those sins once they have repented. Al-Baghawi: to forgive whoever fears Him. As-Sa'di: whoever fears Him and follows what pleases Him. The Muyassar: whoever believes in Him and obeys Him.",
            "bn": "আহলুল মাগফিরার অর্থ মাফ করার যোগ্য, আর বেশিরভাগ সূত্র বলে দেয়, কাকে মাফ করা হবে। তাবারীর সূত্রে কাতাদা: গুনাহ মাফ করার যোগ্য। ইবন কাসীর: যে তাঁর কাছে তওবা করে ফিরে আসে, তার গুনাহ মাফ করার যোগ্য। তাবারী: তারা যদি এমন করে, অর্থাৎ গুনাহ এড়ায় আর আনুগত্যে এগিয়ে যায়, তবে তিনি তাদের গুনাহ মাফ করার যোগ্য, আর তওবার পর সেজন্য শাস্তি না দেওয়ার যোগ্য। বাগাভী: যে তাঁকে ভয় করে, তাকে মাফ করার যোগ্য। সা'দী: যে তাঁকে ভয় করে আর তাঁর সন্তুষ্টির পথ ধরে। মুয়াসসার: যে তাঁর উপর ঈমান আনে আর তাঁর আনুগত্য করে।"
          },
          {
            "en": "Al-Qurtubi records two wider glosses. The first, which he introduces only as found in some tafsir, holds that He is worthy to forgive whoever repents of the major sins, and worthy to forgive the minor sins too, through the avoiding of the major ones. The other he credits to Muhammad ibn Nasr, voiced as Allah's own words: I am worthy that My servant fear Me, and if he does not, I am worthy to forgive him and have mercy on him, and I am the Forgiving, the Merciful.",
            "bn": "কুরতুবী আরও দুটি প্রশস্ত ব্যাখ্যা আনেন। প্রথমটি তিনি শুধু কোনো কোনো তাফসীরে আছে বলে উল্লেখ করেন। সে ব্যাখ্যা অনুযায়ী, যে কবীরা গুনাহ থেকে তওবা করে, তিনি তাকে মাফ করার যোগ্য। আর কবীরা গুনাহ এড়িয়ে চললে ছোট গুনাহগুলোও তিনি মাফ করার যোগ্য। দ্বিতীয়টি তিনি মুহাম্মাদ ইবন নাসরের নামে আনেন, আল্লাহর নিজের কথার আকারে: আমি এর যোগ্য যে আমার বান্দা আমাকে ভয় করবে। সে যদি তা না করে, তবু আমি তাকে মাফ করার ও তার উপর রহম করার যোগ্য, আর আমিই ক্ষমাশীল, পরম দয়ালু।"
          },
          {
            "en": "Ma'arif al-Qur'an puts it more broadly still: He alone forgives the sins of even the greatest sinners whenever He so wishes, and no one else has power to do this. So the sources frame the same phrase differently. At-Tabari, Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar tie forgiveness to repentance, fear or faith. The wording al-Qurtubi quotes from Muhammad ibn Nasr holds it out even to one who fell short of fear, and Ma'arif ties it to His wish. Al-Qurtubi sets these down without choosing between them.",
            "bn": "মাআরিফুল কুরআন কথাটা আরও প্রশস্ত করে বলে: চাইলে তিনিই সবচেয়ে বড় গুনাহগারদেরও গুনাহ মাফ করেন, আর এ ক্ষমতা আর কারও নেই। একই বাক্যাংশ তাই সূত্রগুলো ভিন্ন ভিন্ন কাঠামোয় রাখে। তাবারী, ইবন কাসীর, বাগাভী, সা'দী ও মুয়াসসার মাফকে তওবা, ভয় বা ঈমানের সঙ্গে বেঁধে দেন। কুরতুবী মুহাম্মাদ ইবন নাসরের যে কথা উদ্ধৃত করেন, তাতে মাফের আশা খোলা থাকে এমনকি তার জন্যও, যে ভয়ে ঘাটতি রেখেছে। আর মাআরিফ মাফকে বাঁধে তাঁর ইচ্ছার সঙ্গে। কুরতুবী এগুলো পাশাপাশি লিখে রাখেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Narration from Anas",
          "bn": "আনাস (রাঃ)-এর বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir, al-Qurtubi and al-Baghawi all bring a narration from Anas ibn Malik in which the Prophet ﷺ explained this very phrase. In the wording of Jami' at-Tirmidhi (3328), Anas reports that the Messenger of Allah ﷺ said about the verse, huwa ahl al-taqwa wa ahl al-maghfira: \"Allah, Mighty and Majestic, said: I am worthy to be feared; so whoever fears Me and does not set up any god alongside Me, I am worthy to forgive him.\" It is tied to the verse itself, not a general report: in the chain of Ahmad that Ibn Kathir quotes, the Prophet ﷺ recited the verse and then gave these words.",
            "bn": "ইবন কাসীর, কুরতুবী ও বাগাভী তিনজনই আনাস ইবন মালিক (রাঃ)-এর একটি বর্ণনা আনেন, যেখানে নবী ﷺ ঠিক এই বাক্যাংশটির ব্যাখ্যা দিয়েছেন। জামি' আত-তিরমিযীর (৩৩২৮) শব্দে আনাস (রাঃ) বলেন, হুওয়া আহলুত তাকওয়া ওয়া আহলুল মাগফিরাহ আয়াত সম্পর্কে আল্লাহর রাসূল ﷺ বলেছেন: \"মহান ও পরাক্রান্ত আল্লাহ বলেছেন: আমি এর যোগ্য যে আমাকে ভয় করা হবে। সুতরাং যে আমাকে ভয় করে এবং আমার সঙ্গে অন্য কোনো ইলাহ দাঁড় করায় না, আমি তাকে মাফ করার যোগ্য।\" এটি কোনো সাধারণ বর্ণনা নয়, আয়াতের সঙ্গেই যুক্ত। ইবন কাসীর আহমাদের যে সনদ উদ্ধৃত করেন, তাতে নবী ﷺ প্রথমে আয়াতটি তিলাওয়াত করেন, তারপর এ কথাগুলো বলেন।"
          },
          {
            "en": "At-Tirmidhi's own verdict follows it: this hadith is hasan gharib; Suhayl is not strong in hadith, and he is alone in narrating this hadith from Thabit. Ibn Kathir reports the verdict in the same terms and adds that Ahmad, Ibn Majah and an-Nasa'i also transmit it, all through the same Suhayl. Al-Qurtubi quotes at-Tirmidhi's wording and his hasan gharib. The grading is given here as the collector gave it. The meaning it carries, fear joined to tawhid and forgiveness to the one who fears, stands in the tafsirs above independently of it.",
            "bn": "এর পরেই তিরমিযীর নিজের মন্তব্য: হাদিসটি হাসান গারীব। সুহাইল হাদিসে শক্তিশালী নন, আর সাবিত থেকে এ হাদিস বর্ণনায় তিনি একা। ইবন কাসীর একই ভাষায় এই রায় উল্লেখ করেন। তিনি আরও বলেন, আহমাদ, ইবন মাজাহ ও নাসাঈও এটি বর্ণনা করেছেন, সবাই সেই সুহাইলের সূত্রে। কুরতুবী তিরমিযীর শব্দ এবং তাঁর হাসান গারীব মন্তব্য উদ্ধৃত করেন। এখানে মান সংগ্রাহক যেভাবে দিয়েছেন, ঠিক সেভাবেই রাখা হলো। এর ভেতরের অর্থ, তাওহিদের সঙ্গে ভয় আর ভয়কারীর জন্য মাফ, ওপরের তাফসীরগুলোতে এর উপর নির্ভর না করেই দাঁড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear and Hope in One Breath",
          "bn": "এক নিঃশ্বাসে ভয় ও আশা"
        },
        "p": [
          {
            "en": "Ibn Kathir and as-Sa'di both close their commentary on the surah at this verse. The surah opened with O you wrapped in your cloak, rise and warn (74:1 and 74:2), and it ends not on the warned but on Allah, named twice. The pairing matters. Fear alone can harden into despair, and forgiveness alone can soften into carelessness. The verse holds them in a single sentence, and at-Tabari reads the second as following from the first: those who guard against His punishment find Him worthy to forgive.",
            "bn": "ইবন কাসীর ও সা'দী দুজনেই সূরাটির তাফসীর এই আয়াতে এসে শেষ করেন। সূরার শুরু হয়েছিল এই ডাকে: হে চাদরে আবৃত, ওঠো, সতর্ক করো (৭৪:১ ও ৭৪:২)। আর শেষ হয় সতর্ক করা লোকদের দিয়ে নয়, আল্লাহকে দিয়ে, দুটি গুণে তাঁর নাম নিয়ে। এই জোড়ার গুরুত্ব আছে। শুধু ভয় শক্ত হয়ে হতাশায় পরিণত হতে পারে, আর শুধু মাফের ভরসা ঢিলে হয়ে গাফিলতিতে গড়াতে পারে। আয়াতটি দুটোকে এক বাক্যে ধরে রাখে। তাবারী দ্বিতীয়টিকে পড়েন প্রথমটির ফল হিসেবে: যারা তাঁর শাস্তি থেকে বাঁচতে চায়, তাদের মাফ করার যোগ্য তিনিই।"
          },
          {
            "en": "None of the sources consulted for this verse gives an occasion of revelation; it stands as the close of the passage that begins at 74:49. What it leaves the reader is a pair of responses. When the reminder reaches you, act on it as your own real choice, and ask Allah for it, since remembering does not happen unless He wills. Then keep fear and hope together: a fear that holds you back from what He has forbidden, and a hope that brings you back to Him after you fall.",
            "bn": "এ আয়াতের ব্যাপারে আমরা যেসব সূত্র দেখেছি, তার কোনোটিতেই শানে নুযূল পাওয়া যায় না। ৭৪:৪৯ থেকে যে অংশ শুরু হয়েছে, এ আয়াত দিয়েই তা শেষ হয়। পাঠকের কাছে এর দাবি দুটি। উপদেশ যখন আপনার কাছে পৌঁছায়, নিজের সত্যিকারের সিদ্ধান্ত থেকেই তা মেনে আমল করুন, আর আল্লাহর কাছে এর তাওফিকও চান, কারণ তিনি না চাইলে কেউ উপদেশ গ্রহণ করতে পারে না। তারপর ভয় আর আশা একসঙ্গে ধরে রাখুন। ভয় আপনাকে তাঁর নিষেধ করা কাজ থেকে দূরে রাখবে, আর পা পিছলে গেলে আশা আপনাকে আবার তাঁর কাছে ফিরিয়ে আনবে।"
          }
        ]
      }
    ]
  }
});
