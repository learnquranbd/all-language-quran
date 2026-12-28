/**
 * Tadabbur long-form articles — surah 107.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "107:1": {
    "sections": [
      {
        "h": {
          "en": "Have You Seen Him?",
          "bn": "তাকে কি দেখেছ?"
        },
        "p": [
          {
            "en": "Surah al-Ma'un opens with four Arabic words: a-ra'ayta-lladhi yukadhdhibu bid-din, have you seen the one who denies the Recompense? Ibn Kathir, in his Arabic tafsir, names the one addressed: have you seen, O Muhammad, the one who denies. At-Tabari opens his explanation the same way, with have you seen, O Muhammad. The Muyassar keeps the address general and names no one: have you seen the state of that man who denies the Resurrection and the Recompense? Its word for state turns the look from a face to a condition.",
            "bn": "সূরা আল-মাঊন শুরু হয় চারটি আরবি শব্দে: আরাআইতাল্লাযী ইউকাযযিবু বিদ-দীন, তুমি কি তাকে দেখেছ, যে কর্মফলকে অস্বীকার করে? ইবন কাসীর তাঁর আরবি তাফসীরে বলে দেন, কথাটি কাকে বলা হচ্ছে: হে মুহাম্মাদ, তুমি কি দেখেছ সেই লোককে? তাবারীও ব্যাখ্যা শুরু করেন একই ভাবে, হে মুহাম্মাদ সম্বোধন দিয়ে। মুয়াসসার কারও নাম নেয় না, সম্বোধন রাখে খোলা: পুনরুত্থান আর প্রতিদানকে যে অস্বীকার করে, তার হালটা কি তুমি দেখেছ? হাল শব্দটি দৃষ্টিকে একটা চেহারা থেকে সরিয়ে নিয়ে যায় একটা অবস্থার দিকে।"
          },
          {
            "en": "Al-Qurtubi points out that part of the sentence is left unsaid. The full sense, he explains, is this: have you seen the one who denies the Recompense, is he right or is he wrong? The verse lays the man before the listener and stops, leaving the verdict to the one who looks. Nothing has yet been said about what the man does. The surah first asks for attention, and only then, from the next verse on, sets out the evidence.",
            "bn": "কুরতুবী দেখিয়ে দেন, বাক্যের একটা অংশ উহ্য রাখা হয়েছে। তাঁর ব্যাখ্যায় পুরো অর্থ দাঁড়ায়: যে প্রতিদানকে অস্বীকার করে, তাকে কি দেখেছ, সে ঠিক পথে আছে না ভুল পথে? আয়াতটি লোকটিকে শ্রোতার সামনে দাঁড় করিয়ে থেমে যায়। রায় দেওয়ার ভার থাকে যে দেখছে তার ওপর। লোকটি কী করে, সে কথা তখনও আসেনি। সূরাটি আগে মনোযোগ চায়, তারপর পরের আয়াত থেকে প্রমাণ সাজাতে শুরু করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recompense, Reckoning, or Judgment",
          "bn": "প্রতিদান, হিসাব, না আল্লাহর বিধান"
        },
        "p": [
          {
            "en": "What exactly does the man deny? The commentators give ad-din a cluster of close meanings. Ibn Kathir's Arabic tafsir says it is al-ma'ad wal-jaza', the Return and the Recompense; his abridged English tafsir has the Hereafter, the Recompense and the Final Reward. The Muyassar and as-Sa'di both say the Resurrection and the Recompense. Al-Qurtubi and al-Baghawi both say the Recompense and the Reckoning, al-Qurtubi adding in the Hereafter and referring the reader back to his discussion of the word in al-Fatiha.",
            "bn": "লোকটি ঠিক কী অস্বীকার করে? তাফসীরকারেরা 'দীন' শব্দের কয়েকটি কাছাকাছি অর্থ দেন। ইবন কাসীরের আরবি তাফসীরে এর মানে আল-মাআদ ওয়াল-জাযা, অর্থাৎ ফিরে যাওয়া আর প্রতিদান। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীরে আছে আখিরাত, প্রতিদান আর শেষ পুরস্কার। মুয়াসসার আর সা'দী দুজনেই বলেন, পুনরুত্থান ও প্রতিদান। কুরতুবী আর বাগাভীর ভাষায়, প্রতিদান ও হিসাব। কুরতুবী সঙ্গে যোগ করেন, আখিরাতের প্রতিদান, আর পাঠককে ফিরিয়ে নেন সূরা ফাতিহায় এ শব্দ নিয়ে তাঁর আগের আলোচনায়।"
          },
          {
            "en": "At-Tabari words it as Allah's reward and His punishment, and says the people of interpretation said much the same. The two reports he then brings do not say quite the same thing. From Ibn 'Abbas, through a chain he gives in full, he who denies the judgment of Allah. From Ibn Jurayj, the Reckoning. Ma'arif al-Qur'an, in its turn, speaks of those who deny the religion and the Day of Judgment. The meanings lie side by side in the sources, and this article chooses none of them.",
            "bn": "তাবারী বলেন, এর মানে আল্লাহর সওয়াব আর তাঁর শাস্তি। তাঁর দাবি, তাফসীরের আলেমরাও মোটামুটি এ কথাই বলেছেন। তবে এরপর তিনি যে দুটি বর্ণনা আনেন, সেগুলো হুবহু এক কথা বলে না। পূর্ণ সনদসহ ইবন আব্বাস (রাঃ) থেকে: যে আল্লাহর বিধানকে অস্বীকার করে। ইবন জুরাইজ থেকে: হিসাবকে। মাআরিফুল কুরআন আবার বলে, যারা দীন আর বিচার দিবসকে অস্বীকার করে। অর্থগুলো উৎসে পাশাপাশি রয়ে গেছে। এই লেখা তার কোনোটিকেই বেছে নেয় না।"
          },
          {
            "en": "At-Tabari adds a note on the wording. In the reading of 'Abdullah, he reports, the verse runs a-ra'ayta-lladhi yukadhdhibu ad-dina, without the preposition bi before the word. At-Tabari explains that the bi in the common reading is a connective, so that its presence and its absence come to the same meaning. The variant therefore changes nothing in the sense. It does show how closely the early readers weighed four short words before they explained them.",
            "bn": "শব্দের গঠন নিয়েও তাবারী একটি কথা যোগ করেন। তাঁর বর্ণনায়, আবদুল্লাহর কিরাআতে আয়াতটি এসেছে 'ইউকাযযিবুদ-দীনা' রূপে, শব্দের আগে 'বি' অব্যয় ছাড়া। তাবারী বুঝিয়ে দেন, প্রচলিত কিরাআতে এই 'বি' কেবল সংযোগের কাজ করে, থাকলেও যা অর্থ, না থাকলেও তা-ই। তাই এই ভিন্ন পাঠে অর্থ বদলায় না। তবে এতে বোঝা যায়, ব্যাখ্যা দেওয়ার আগে প্রথম যুগের কারীরা চারটি ছোট শব্দকে কত যত্নে ওজন করে দেখতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Denial That Shows in Deeds",
          "bn": "অস্বীকার ধরা পড়ে কাজে"
        },
        "p": [
          {
            "en": "At-Tabari does not stop at the object of the denial. His full gloss reads: he who denies Allah's reward and punishment, and so does not obey Him in His command and His prohibition. The denial is defined together with what follows from it. As-Sa'di opens the surah in a similar spirit. Allah says this, he writes, in censure of him who abandons His rights and the rights of His servants, and the denier is he who does not believe in what the messengers brought.",
            "bn": "অস্বীকারটা কীসের, তাবারী শুধু সেখানে থামেন না। তাঁর পুরো ব্যাখ্যা এমন: যে আল্লাহর সওয়াব ও শাস্তিকে অস্বীকার করে, ফলে তাঁর আদেশ-নিষেধে তাঁর আনুগত্য করে না। অস্বীকারের সংজ্ঞাতেই জুড়ে আছে তার পরিণাম। সা'দীও সূরাটি শুরু করেন কাছাকাছি সুরে। তিনি লেখেন, আল্লাহ এ কথা বলছেন সেই লোকের নিন্দায়, যে আল্লাহর হক আর তাঁর বান্দাদের হক দুটোই ছেড়ে দেয়। আর অস্বীকারকারী সে, যে রাসূলদের আনা কথায় ঈমান আনে না।"
          },
          {
            "en": "Ma'arif al-Qur'an treats the verse as the preamble to everything after it. It makes plain, the commentary says, that the one who does these deeds is a man who denies the Requital, so the surah's warning is aimed at those who deny the religion and the Day of Judgment. It finds a subtle hint here that such sins are hard to imagine from a believer. If a believer does commit them, they remain heinous and gravely sinful, but the threat in this surah does not apply to him.",
            "bn": "মাআরিফুল কুরআন আয়াতটিকে দেখে পরের সব কথার ভূমিকা হিসেবে। এর ব্যাখ্যায়, আয়াতটি পরিষ্কার করে দেয় যে এসব কাজ যে করে, সে কর্মফল অস্বীকারকারী। তাই সূরার হুঁশিয়ারি তাদের জন্য, যারা দীন আর বিচার দিবসকে অস্বীকার করে। এখানে একটি সূক্ষ্ম ইঙ্গিতও তারা দেখে: এমন গুনাহ মুমিনের কাছ থেকে কল্পনা করাই কঠিন। কোনো মুমিন যদি এসব করেও ফেলে, তা জঘন্য আর বড় গুনাহ থেকেই যায়। কিন্তু এ সূরার শাস্তির হুমকি তার ওপর বর্তায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Names Carried by the Reports",
          "bn": "বর্ণনায় যাদের নাম এসেছে"
        },
        "p": [
          {
            "en": "Al-Qurtubi says plainly that there was disagreement over whom the verse came down about. Abu Salih reported from Ibn 'Abbas that it concerned al-'As ibn Wa'il as-Sahmi, and al-Kalbi and Muqatil said the same. Ad-Dahhak reported from Ibn 'Abbas that it concerned a man of the hypocrites. As-Suddi named al-Walid ibn al-Mughira. Others said Abu Jahl. Ad-Dahhak, in his own name, said 'Amr ibn 'A'idh. Al-Qurtubi lists them one after another and settles on none.",
            "bn": "কুরতুবী স্পষ্ট করে বলেন, আয়াতটি কার সম্পর্কে নাযিল হয়েছে, তা নিয়ে মতভেদ আছে। আবূ সালিহ ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এটি আস ইবন ওয়াইল আস-সাহমী সম্পর্কে। কালবী আর মুকাতিলও তা-ই বলেছেন। দাহহাক ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এটি মুনাফিকদের এক লোক সম্পর্কে। সুদ্দী নাম নেন ওয়ালীদ ইবনুল মুগীরার। কেউ কেউ বলেছেন আবূ জাহল। দাহহাক নিজের কথা হিসেবে বলেন আমর ইবন আইয। কুরতুবী নামগুলো একটার পর একটা সাজিয়ে দেন, কোনোটির পক্ষে রায় দেন না।"
          },
          {
            "en": "One report carries a scene. Ibn Jurayj, in al-Qurtubi's text, said it came down about Abu Sufyan, who used to slaughter a camel every week; an orphan asked him for something, and he struck him with his stick, and Allah revealed the surah. Al-Baghawi's list differs in its chains: Muqatil for al-'As ibn Wa'il; as-Suddi, Muqatil ibn Hayyan and Ibn Kaysan for al-Walid; ad-Dahhak for 'Amr ibn 'A'idh al-Makhzumi; and 'Ata' from Ibn 'Abbas for a man of the hypocrites.",
            "bn": "একটি বর্ণনায় পুরো একটা দৃশ্য আছে। কুরতুবীর লেখায় ইবন জুরাইজ বলেন, আয়াতটি নাযিল হয়েছিল আবূ সুফিয়ান সম্পর্কে। তিনি প্রতি সপ্তাহে একটা করে উট জবাই করতেন। এক ইয়াতীম তাঁর কাছে কিছু চাইলে তিনি তাকে লাঠি দিয়ে মারেন, তখন আল্লাহ এ সূরা নাযিল করেন। বাগাভীর তালিকায় বর্ণনাকারীরা আলাদা। আস ইবন ওয়াইলের পক্ষে মুকাতিল। ওয়ালীদের পক্ষে সুদ্দী, মুকাতিল ইবন হাইয়ান আর ইবন কাইসান। আমর ইবন আইয আল-মাখযূমীর পক্ষে দাহহাক। আর মুনাফিকদের এক লোকের পক্ষে আতা, ইবন আব্বাস (রাঃ) থেকে।"
          },
          {
            "en": "These are reports, and the sources leave them side by side; this article picks none. The same is true of the surah's place. Ibn Kathir and al-Baghawi call it Makkan. Al-Qurtubi gives both views: Makkan in the saying of 'Ata', Jabir and one of Ibn 'Abbas's two sayings, Madinan in his other saying, which is also Qatada's. Whoever the reports name, the verse describes what the text describes, and it licenses nothing against any living person or community. None of the commentaries cited here attaches a hadith to 107:1 itself.",
            "bn": "এগুলো বর্ণনা মাত্র। উৎসগুলো এদের পাশাপাশি রেখে দিয়েছে, এই লেখাও কোনোটিকে বেছে নেয় না। সূরাটি কোথায় নাযিল হয়েছে, সে প্রশ্নেও একই অবস্থা। ইবন কাসীর ও বাগাভী একে মাক্কী বলেন। কুরতুবী দুটো মতই আনেন: আতা, জাবির আর ইবন আব্বাস (রাঃ)-এর দুই মতের একটিতে মাক্কী। তাঁর অন্য মতে মাদানী, আর কাতাদাও তা-ই বলেন। বর্ণনায় যার নামই আসুক, আয়াত কেবল সেটুকুই বর্ণনা করে যা পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে সে কিছুরই অনুমতি দেয় না। এখানে উদ্ধৃত তাফসীরগুলোর কোনোটিই ১০৭:১-এর সঙ্গে কোনো হাদীস জোড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Orphan Pushed From the Door",
          "bn": "দরজা থেকে ঠেলে দেওয়া ইয়াতীম"
        },
        "p": [
          {
            "en": "Then the evidence arrives, introduced by fa-dhalika, for that is the man. 107:2 says he yadu'u the orphan, pushes him away. Ibn Kathir explains that he oppresses the orphan and does not give him his due; he neither feeds him nor treats him kindly. 107:3 adds that he does not urge the feeding of the miskin, whom Ibn Kathir describes as the poor man with nothing to sustain him or meet his needs. Ibn Kathir then sets the two verses beside 89:17 and 89:18.",
            "bn": "এরপর আসে প্রমাণ, শুরু হয় 'ফাযালিকা' দিয়ে: সে তো সেই লোক। ১০৭:২ বলছে, সে ইয়াতীমকে ধাক্কা দিয়ে সরিয়ে দেয়। ইবন কাসীরের ব্যাখ্যায়, সে ইয়াতীমের ওপর জুলুম করে, তার হক দেয় না। তাকে খেতেও দেয় না, তার সঙ্গে ভালো ব্যবহারও করে না। ১০৭:৩ যোগ করে, সে মিসকীনকে খাবার দিতে উৎসাহ দেয় না। ইবন কাসীরের ভাষায় মিসকীন সেই গরিব, যার জীবন চালানোর বা প্রয়োজন মেটানোর মতো কিছুই নেই। এরপর ইবন কাসীর এ দুই আয়াতকে পাশে রাখেন ৮৯:১৭ ও ৮৯:১৮-এর।"
          },
          {
            "en": "There the charge is spoken to a whole people: you do not honour the orphan, and you do not urge each other to feed the poor. Ma'arif al-Qur'an counts the deeds this surah condemns as four: oppressing and insulting the orphan; failing, though able, to feed the poor or to urge others to; praying only for show; and failing to pay zakah. These are wrong in themselves, it says, but done on top of disbelief and denial they are graver still, because they bring the lasting ruin the surah calls wayl.",
            "bn": "সেখানে অভিযোগটা গোটা এক জনগোষ্ঠীকে বলা: তোমরা ইয়াতীমকে সম্মান করো না, আর মিসকীনকে খাবার দিতে একে অপরকে উৎসাহ দাও না। মাআরিফুল কুরআন এ সূরায় নিন্দিত কাজগুলোকে চারটি বলে গোনে। ইয়াতীমের ওপর জুলুম ও তাকে অপমান করা। সামর্থ্য থাকা সত্ত্বেও গরিবকে না খাওয়ানো বা অন্যকে উৎসাহ না দেওয়া। শুধু লোক দেখাতে নামায পড়া। আর যাকাত না দেওয়া। তাদের মতে এগুলো নিজেরাই খারাপ কাজ। কিন্তু কুফর আর অস্বীকারের ওপর এগুলো করলে তা আরও ভারী হয়ে যায়, কারণ তা টেনে আনে সেই স্থায়ী ধ্বংস, যাকে সূরাটি বলে 'ওয়াইল'।"
          }
        ]
      },
      {
        "h": {
          "en": "Heedless Prayer, Withheld Help",
          "bn": "উদাসীন নামায, আটকে রাখা সাহায্য"
        },
        "p": [
          {
            "en": "The rest of the surah follows: so woe to those who pray, who are sahun about their prayer, who make a show, and withhold al-ma'un (107:4 to 107:7). Ibn Kathir reports from Ibn 'Abbas and others that these are the hypocrites, who pray in public and not in private. Ma'arif al-Qur'an agrees and stresses the preposition: the verse says 'an salatihim, heedless of their prayer, not fi salatihim, in it. It is not about the unintended slips Muslims make in prayer, which the Prophet ﷺ himself made.",
            "bn": "সূরার বাকি অংশ এর পরে আসে: দুর্ভোগ সেই নামাযিদের, যারা নিজেদের নামায সম্পর্কে উদাসীন, যারা লোক দেখায় আর মাঊন আটকে রাখে (১০৭:৪ থেকে ১০৭:৭)। ইবন কাসীর ইবন আব্বাস (রাঃ) ও অন্যদের সূত্রে বলেন, এরা মুনাফিক, যারা লোকের সামনে নামায পড়ে, আড়ালে পড়ে না। মাআরিফুল কুরআনও তা-ই বলে, আর জোর দেয় অব্যয়টির ওপর। আয়াতে আছে 'আন সালাতিহিম', নামায সম্পর্কে উদাসীন, 'ফী সালাতিহিম', নামাযের ভেতরে নয়। নামাযে মুসলিমদের অনিচ্ছাকৃত ভুলের কথা এখানে নেই। তেমন ভুল নবী ﷺ-এরও হয়েছে।"
          },
          {
            "en": "Ibn Kathir records 'Ata' ibn Dinar's praise of Allah for saying about their prayer and not in their prayer. He then lists what sahun can mean: leaving the prayer altogether, as Ibn 'Abbas said; praying it wholly outside its time, as Masruq and Abu ad-Duha said; always delaying it to the end of its time; not fulfilling its pillars and conditions; or praying without humility and reflection. The wording, he says, takes in all of these. Whoever has one trait has a portion of the verse, and whoever has all has the hypocrisy of action complete.",
            "bn": "ইবন কাসীর আতা ইবন দীনারের একটি কথা উদ্ধৃত করেন। তিনি আল্লাহর প্রশংসা করেছেন এ জন্য যে আল্লাহ বলেছেন নামায সম্পর্কে উদাসীন, নামাযের ভেতরে নয়। এরপর ইবন কাসীর গুনে দেখান 'সাহূন' কী কী বোঝাতে পারে। নামায একেবারে ছেড়ে দেওয়া, যেমন ইবন আব্বাস (রাঃ) বলেছেন। ওয়াক্ত পুরো পার করে পড়া, যেমন মাসরূক ও আবুদ-দুহা বলেছেন। সবসময় শেষ ওয়াক্ত পর্যন্ত দেরি করা। রুকন ও শর্ত পূরণ না করা। কিংবা বিনয় আর চিন্তা ছাড়া পড়া। তাঁর মতে শব্দটি এর সবই ধারণ করে। যার মধ্যে একটি আছে, আয়াতের একাংশ তার ওপর বর্তায়। যার মধ্যে সবগুলো, তার মধ্যে আমলের নিফাক পূর্ণ।"
          },
          {
            "en": "Ibn Kathir attaches a hadith here. Muslim records from Anas ibn Malik that the Messenger of Allah ﷺ said: \"That is the prayer of the hypocrite: he sits watching the sun until, when it is between the two horns of Shaytan, he stands and pecks it four times, remembering Allah in it only a little.\" It sits in Muslim's Sahih. Ibn Kathir joins it to 4:142, where the hypocrites stand for prayer lazily, showing off to people. On 107:6 he adds that a deed done for Allah alone, which people come to know of and the doer is glad, is not showing off.",
            "bn": "এখানে ইবন কাসীর একটি হাদীস জোড়েন। মুসলিম আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"ওটা মুনাফিকের নামায। সে বসে বসে সূর্যের দিকে তাকিয়ে থাকে। যখন সূর্য শয়তানের দুই শিংয়ের মাঝখানে চলে আসে, তখন উঠে দাঁড়িয়ে চারটি ঠোকর দেয়, তাতে আল্লাহকে স্মরণ করে সামান্যই।\" হাদীসটি সহীহ মুসলিমে আছে। ইবন কাসীর একে মিলিয়ে দেন ৪:১৪২-এর সঙ্গে, যেখানে মুনাফিকরা নামাযে দাঁড়ায় অলসভাবে, মানুষকে দেখানোর জন্য। ১০৭:৬ প্রসঙ্গে তিনি যোগ করেন, কেউ কেবল আল্লাহর জন্য আমল করল, পরে মানুষ জেনে গেল আর সে খুশি হলো, এটা লোক দেখানো নয়।"
          },
          {
            "en": "On al-ma'un the sources differ. Ibn Kathir reports that Ibn Mas'ud, asked about it, said it is what people give each other, like an axe, a pot, a bucket and the like; such people will not even lend a thing that comes back intact, and are stingier still with zakah. Ma'arif al-Qur'an grants that the word literally means any small thing and idiomatically the household items neighbours borrow, but takes it here as zakah, the view it gives for 'Ali, Ibn 'Umar, al-Hasan al-Basri, Qatada and ad-Dahhak.",
            "bn": "মাঊন নিয়ে উৎসগুলোর মত আলাদা। ইবন কাসীর বর্ণনা করেন, ইবন মাসঊদ (রাঃ)-কে এ বিষয়ে জিজ্ঞেস করা হলে তিনি বলেন: মানুষ একে অপরকে যা দেয়, যেমন কুড়াল, হাঁড়ি, বালতি ইত্যাদি। ইবন কাসীরের মতে এরা এমন জিনিসও ধার দেয় না, যা অক্ষত অবস্থায় ফিরে আসত, আর যাকাতের বেলায় এরা আরও কৃপণ। মাআরিফুল কুরআন মানে যে শব্দটির আক্ষরিক অর্থ যেকোনো ছোট জিনিস, আর প্রচলিত অর্থে প্রতিবেশীরা যেসব গৃহসামগ্রী ধার নেয়। তবু এখানে তারা একে যাকাত বলে নেয়। এ মত তারা দেয় আলী (রাঃ), ইবন উমার (রাঃ), হাসান বসরী, কাতাদা ও দাহহাকের নামে।"
          },
          {
            "en": "Ma'arif al-Qur'an explains its choice. The threat of wayl, it argues, can only be for failing a legal obligation; lending small things to others is a kindness with great reward in the Hereafter, but not an obligation. The reports about pots and household items, in its reading, show how narrow such people are: a man reluctant to part with a pot will hardly part with his zakah. Ibn Mas'ud's gloss and the zakah view stand side by side in the sources, and this article picks neither.",
            "bn": "মাআরিফুল কুরআন তাদের বেছে নেওয়ার কারণও বলে। তাদের যুক্তি, ওয়াইলের হুমকি কেবল শরীয়তের ফরজ দায় পালন না করার জন্যই হতে পারে। অন্যকে ছোটখাটো জিনিস ধার দেওয়া বড় নেকির কাজ, আখিরাতে এর অনেক সওয়াব, কিন্তু তা ফরজ নয়। তাদের পাঠে হাঁড়ি-পাতিলের বর্ণনাগুলো দেখায়, এমন লোকের মন কত সংকীর্ণ। একটা হাঁড়ি দিতে যার এত আপত্তি, সে যাকাত দেবে কী করে? ইবন মাসঊদ (রাঃ)-এর ব্যাখ্যা আর যাকাতের মত উৎসে পাশাপাশি আছে। এই লেখা কোনোটিকেই বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mirror Rather Than a Finger",
          "bn": "আঙুল তোলা নয়, আয়না দেখা"
        },
        "p": [
          {
            "en": "The commentators are consistent about whom the surah describes. Ma'arif al-Qur'an reads the opening as the mark of the denier, and both it and the report Ibn Kathir gives from Ibn 'Abbas read the heedless worshippers as the hypocrites. Neither makes them the ordinary believer whose mind wanders or who slips in prayer. That shapes how the surah should be used. It describes deniers and hypocrites as the text describes them, and licenses nothing against any living person or community; it gives no reader a way to look into another worshipper's heart and name him.",
            "bn": "সূরাটি কাদের ছবি আঁকে, সে বিষয়ে তাফসীরকারেরা একমত। মাআরিফুল কুরআন শুরুর আয়াতকে পড়ে অস্বীকারকারীর পরিচয় হিসেবে। আর উদাসীন নামাযিদের মুনাফিক বলে তারাও, আবার ইবন কাসীরের আনা ইবন আব্বাস (রাঃ)-এর বর্ণনাও। যে সাধারণ মুমিনের নামাযে মন অন্যদিকে যায় বা ভুল হয়ে যায়, তাকে এঁদের কেউই এর মধ্যে ফেলেন না। সূরাটি কীভাবে কাজে লাগানো হবে, তা এখান থেকেই ঠিক হয়। পাঠে অস্বীকারকারী আর মুনাফিকদের যেমন বর্ণনা আছে, সূরা ঠিক ততটুকুই বলে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে সে কোনো অনুমতি দেয় না। অন্য মুসল্লির অন্তরে উঁকি দিয়ে তাকে কোনো নাম দেওয়ার পথও কোনো পাঠককে সে দেয় না।"
          },
          {
            "en": "So the opening question comes back to the one reading it. Have you seen the one who denies the Recompense? The surah's evidence is never a creed he recites. It is an orphan turned from the door, a word of urging left unsaid, a prayer kept only where it is seen, and a pot not lent. Each of these costs very little to put right. The reader who answers the question honestly about himself has already begun to read the surah as it asks to be read.",
            "bn": "তাই শুরুর প্রশ্নটা ফিরে আসে পাঠকের কাছেই। কর্মফলকে যে অস্বীকার করে, তাকে কি দেখেছ? সূরা প্রমাণ হিসেবে কখনো তার মুখের কোনো আকীদা হাজির করে না। হাজির করে দরজা থেকে ফিরিয়ে দেওয়া এক ইয়াতীম, না-বলা একটি উৎসাহের কথা, শুধু লোকের চোখের সামনে পড়া নামায, আর ধার না দেওয়া একটা হাঁড়ি। এর প্রতিটি শোধরাতে খরচ খুবই সামান্য। যে পাঠক নিজের ব্যাপারে প্রশ্নটার সৎ উত্তর দেয়, সে সূরাটিকে সেভাবেই পড়তে শুরু করেছে, যেভাবে সূরা নিজে পড়তে বলে।"
          }
        ]
      }
    ]
  },
  "107:2": {
    "sections": [
      {
        "h": {
          "en": "Evidence Arrives in Four Words",
          "bn": "চার শব্দে এল প্রমাণ"
        },
        "p": [
          {
            "en": "Fa-dhalika lladhi yadu''u l-yatim: for that is the one who drives away the orphan. Four Arabic words answer the question that opened Surat al-Ma'un. 107:1 asked the listener to look at the one who denies the Recompense, and said nothing yet about him. Now the description comes, and it is not a belief he states or an argument he makes. It is one movement of the hand against a child. The particle fa joins the two verses, and the pointing word dhalika, that one, turns the eye back to the man already set before the listener.",
            "bn": "ফাযালিকাল্লাযী ইয়াদু'উল ইয়াতীম: সে তো সেই লোক, যে ইয়াতীমকে ধাক্কা দিয়ে সরিয়ে দেয়। সূরা আল-মাঊন যে প্রশ্ন দিয়ে শুরু হয়েছিল, তার জবাব দেয় এই চারটি আরবি শব্দ। ১০৭:১ শ্রোতাকে বলেছিল কর্মফল অস্বীকারকারীর দিকে তাকাতে, কিন্তু লোকটি সম্পর্কে তখনও কিছু বলেনি। এবার তার পরিচয় আসে। সেটা তার মুখের কোনো বিশ্বাস নয়, কোনো যুক্তিও নয়। একটি শিশুর বিরুদ্ধে হাতের একটা নড়াচড়া, ব্যস। 'ফা' অব্যয়টি দুই আয়াতকে জুড়ে দেয়। আর ইশারাবাচক 'যালিকা', মানে ওই লোকটি, দৃষ্টিকে ফিরিয়ে নেয় সেই মানুষের দিকে, যাকে আগেই শ্রোতার সামনে দাঁড় করানো হয়েছে।"
          },
          {
            "en": "At-Tabari spells out the link in his opening sentence. So this one who denies the Recompense, he writes, is the one who pushes the orphan away from his right and wrongs him. In his reading the man of the first verse and the man of the second are one person, seen first through what he denies and then through what he does. The surah does not ask the reader to inspect anyone's creed. It hands over a deed, and lets the deed speak for what lies beneath it.",
            "bn": "তাবারী তাঁর প্রথম বাক্যেই সম্পর্কটা খুলে বলেন। তিনি লেখেন, কর্মফল অস্বীকারকারী এই লোকটিই সে, যে ইয়াতীমকে তার হক থেকে ঠেলে সরিয়ে দেয় আর তার ওপর জুলুম করে। তাঁর পাঠে প্রথম আয়াতের মানুষ আর দ্বিতীয় আয়াতের মানুষ একই জন। প্রথমে তাকে দেখা যায় সে কী অস্বীকার করে তা দিয়ে, তারপর সে কী করে তা দিয়ে। সূরাটি পাঠককে কারও আকিদা যাচাই করতে বলে না। হাতে তুলে দেয় একটা কাজ, আর সেই কাজকেই বলতে দেয় ভেতরে কী আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb With a Shove",
          "bn": "যে ক্রিয়ায় ধাক্কা আছে"
        },
        "p": [
          {
            "en": "The verb is da'', with its final consonant doubled. Sufyan, in at-Tabari's report, glosses it with the plainest word: yadfa'uhu, he pushes him. At-Tabari adds how the Arabs used it. A speaker says da'a'tu fulanan 'an haqqihi, fa-ana ad'u'uhu da''an: I pushed so-and-so away from his right, I push him, a pushing. The example he chooses is worth noticing. His specimen sentence is not about a body shoved through a doorway, but about a person shoved away from what is owed to him.",
            "bn": "ক্রিয়াটি দা'', শেষ ব্যঞ্জনটি দ্বিত্ব। তাবারীর আনা বর্ণনায় সুফিয়ান এর অর্থ দেন সবচেয়ে সহজ শব্দে: ইয়াদফা'উহু, সে তাকে ঠেলে দেয়। তাবারী সঙ্গে জুড়ে দেন আরবরা শব্দটি কীভাবে বলত। বলা হয়: দা'আ'তু ফুলানান আন হাক্কিহী, ফা-আনা আদু'উহু দা''আন। অর্থাৎ আমি অমুককে তার হক থেকে ঠেলে সরিয়েছি, আমি তাকে ঠেলি, এক ঠেলা। তাঁর বাছাই করা উদাহরণটা খেয়াল করার মতো। নমুনা বাক্যে দরজা দিয়ে কারও শরীর ঠেলে বের করার কথা নেই। আছে এমন এক মানুষের কথা, যাকে তার পাওনা থেকে ঠেলে সরানো হয়েছে।"
          },
          {
            "en": "Al-Qurtubi gives the same plain sense, yadu'' meaning yadfa', and points to another place where the verb appears: 52:13, the Day they are thrust towards the fire of Hell with a thrust. He notes that he has already discussed the word there. The article on 52:13 follows the verb through that verse, and it need not be repeated here. It is enough to see that the Qur'an uses this one word both for the end of the deniers and for a denier's treatment of an orphan.",
            "bn": "কুরতুবীও একই সরল অর্থ দেন: ইয়াদু'উ মানে ইয়াদফা'উ, ঠেলে দেয়। সঙ্গে দেখিয়ে দেন ক্রিয়াটির আরেকটি জায়গা, ৫২:১৩ আয়াত: যেদিন তাদের ধাক্কাতে ধাক্কাতে জাহান্নামের আগুনের দিকে নেওয়া হবে। তিনি জানিয়ে দেন, শব্দটি নিয়ে সেখানে আগেই আলোচনা হয়েছে। ৫২:১৩ আয়াতের প্রবন্ধে সে আয়াতের ভেতর দিয়ে ক্রিয়াটির পথ ধরা হয়েছে, এখানে তা আর দোহরানোর দরকার নেই। এটুকু দেখাই যথেষ্ট: অস্বীকারকারীদের পরিণাম বোঝাতে আর ইয়াতীমের সঙ্গে এক অস্বীকারকারীর আচরণ বোঝাতে কুরআন একই শব্দ ব্যবহার করেছে।"
          },
          {
            "en": "Other commentators put the force into words. Al-Baghawi defines ad-da'' as pushing with violence and jafwa, a rough harshness. The Muyassar says the man pushes the orphan bi-'unf wa shidda, with violence and severity, and as-Sa'di uses the same pair. None of them pictures a polite refusal or a door gently closed. The verb carries a shove, and the commentators keep the shove in it, so that the reader cannot shrink the deed into a small lapse of manners.",
            "bn": "অন্য তাফসীরকারেরা এই জোরটাকে ভাষায় ধরেন। বাগাভী দা''-এর সংজ্ঞা দেন: সহিংসতা আর জাফওয়া, অর্থাৎ রূঢ় কঠোরতা নিয়ে ঠেলে দেওয়া। মুয়াসসার বলে, লোকটি ইয়াতীমকে ঠেলে বি-উনফ ওয়া শিদ্দাহ, মানে জোর খাটিয়ে আর কঠোরভাবে। সা'দীও এই দুটি শব্দই ব্যবহার করেন। তাঁদের কারও ছবিতে ভদ্রভাবে না বলা নেই, আস্তে করে দরজা বন্ধ করাও নেই। ক্রিয়াটির ভেতরে ধাক্কা আছে, আর তাফসীরকারেরা ধাক্কাটা ধরে রাখেন। ফলে পাঠক কাজটিকে ছোট্ট এক অভদ্রতা বলে হালকা করে দেখতে পারেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pushed Away From His Due",
          "bn": "নিজের পাওনা থেকে হটানো"
        },
        "p": [
          {
            "en": "What exactly is pushed away? At-Tabari brings the early readings with their chains. From Ibn 'Abbas (RA), through a family chain that begins with Muhammad ibn Sa'd, he reports: he pushes away the orphan's right. Al-Qurtubi has ad-Dahhak reporting from Ibn 'Abbas in similar terms: he pushes him away from his right. In this reading the shove is aimed less at the child's body than at what belongs to him, a share or a claim that someone stronger is holding back.",
            "bn": "ঠিক কী ঠেলে সরানো হয়? তাবারী প্রথম যুগের ব্যাখ্যাগুলো সনদসহ আনেন। মুহাম্মাদ ইবন সা'দ থেকে শুরু হওয়া এক পারিবারিক সনদে তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: সে ইয়াতীমের হক ঠেলে সরিয়ে দেয়। কুরতুবীর কাছে দাহহাক ইবন আব্বাস থেকে প্রায় একই কথা বর্ণনা করেন: সে তাকে তার হক থেকে ঠেলে সরায়। এই পাঠে ধাক্কাটা শিশুর শরীরের চেয়ে বেশি পড়ে তার পাওনার ওপর। সেটা হতে পারে কোনো অংশ, কোনো দাবি, যা আরও শক্তিশালী কেউ আটকে রেখেছে।"
          },
          {
            "en": "Mujahid, in two chains that at-Tabari gives through Ibn Abi Najih, says: he pushes the orphan away and does not feed him. Here the right is concrete and daily, a meal. Qatada, also in two chains, says: he subdues him and wrongs him. Ad-Dahhak, speaking in his own name, says only: he subdues him. Sufyan, as already seen, keeps to the bare verb, he pushes him. Each early reader weights the word a little differently, towards the share, the meal or the domination.",
            "bn": "তাবারী ইবন আবী নাজীহের মাধ্যমে দুই সনদে মুজাহিদের কথা আনেন: সে ইয়াতীমকে ঠেলে সরায় আর তাকে খেতে দেয় না। এখানে হকটা একেবারে চোখে দেখা যায়, রোজকার এক বেলার খাবার। কাতাদাও দুই সনদে বলেন: সে তাকে দাবিয়ে রাখে আর তার ওপর জুলুম করে। দাহহাক নিজের পক্ষ থেকে শুধু বলেন: সে তাকে দাবিয়ে রাখে। আর সুফিয়ান, যেমন আগেই দেখা গেল, ক্রিয়াটির মূল অর্থেই থাকেন: সে তাকে ঠেলে দেয়। প্রথম যুগের প্রত্যেকে শব্দটির ভার একটু আলাদা দিকে দেন। কেউ পাওনা অংশের দিকে, কেউ খাবারের দিকে, কেউ দমিয়ে রাখার দিকে।"
          },
          {
            "en": "Al-Qurtubi, after setting the Ibn 'Abbas report beside Qatada's, adds three words: wal-ma'na mutaqarib, the meaning is close. He does not treat the readings as a dispute to be settled, and the reader need not either. At-Tabari folds them into his own gloss, pushes him from his right and wrongs him, and says the people of interpretation spoke along the same lines. The shades complete one another. Whoever holds back an orphan's due has, in these readings, already pushed the orphan.",
            "bn": "ইবন আব্বাসের বর্ণনার পাশে কাতাদার কথা রেখে কুরতুবী তিনটি শব্দের একটা মন্তব্য জোড়েন: ওয়াল মা'না মুতাকারিব, অর্থ কাছাকাছি। তিনি এগুলোকে মীমাংসা করার মতো কোনো মতভেদ হিসেবে দেখেন না, পাঠকেরও তা দেখার দরকার নেই। তাবারী সবগুলোকে নিজের ব্যাখ্যায় গুটিয়ে আনেন: তাকে তার হক থেকে ঠেলে সরায় আর তার ওপর জুলুম করে। তিনি জানান, ব্যাখ্যাকারেরাও এ ধারাতেই কথা বলেছেন। ছায়াগুলো একে অন্যকে পূর্ণ করে। এই পাঠগুলোর আলোয়, যে ইয়াতীমের পাওনা আটকে রাখে, সে আসলে ইয়াতীমকেই ঠেলে সরিয়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Father Died Young",
          "bn": "ছোটবেলায় যার বাবা নেই"
        },
        "p": [
          {
            "en": "The Muyassar defines the word in passing: al-yatim is the one whose father died while he was small. The definition names exactly what the child has lost, the one who would have stood up for him. The verse does not measure the denier by how he treats a rival, a patron or an equal. It picks out the person with the least ability to push back, and lets what is done to him show what the doer believes about the Day of Recompense.",
            "bn": "মুয়াসসার কথার ফাঁকে শব্দটির সংজ্ঞা দিয়ে দেয়: ইয়াতীম সে, যার বাবা মারা গেছে যখন সে ছোট। সংজ্ঞাটি ঠিক সেটাই বলে দেয়, যা শিশুটি হারিয়েছে: তার পক্ষে যে দাঁড়াত, সেই মানুষটিকে। প্রতিদ্বন্দ্বী, পৃষ্ঠপোষক বা সমকক্ষের সঙ্গে আচরণ দিয়ে আয়াতটি অস্বীকারকারীকে মাপে না। সে বেছে নেয় এমন একজনকে, পাল্টা ঠেলা দেওয়ার ক্ষমতা যার সবচেয়ে কম। তার সঙ্গে যা করা হয়, তা-ই দেখিয়ে দেয় প্রতিদান দিবস সম্পর্কে কর্তার ভেতরের বিশ্বাস।"
          },
          {
            "en": "Several glosses use the verb qahara, to subdue or overpower: Qatada's and ad-Dahhak's in at-Tabari, al-Baghawi's, and Ibn Kathir's in his Arabic tafsir, which reads: he subdues the orphan, wrongs him of his right, does not feed him and does not treat him well. The Qur'an uses the same verb in a command at 93:9: as for the orphan, la taqhar, do not subdue him. The commentaries cited here do not draw that line themselves. It is offered as a reader's cross-reference, set beside 107:2 by the shared word alone.",
            "bn": "কয়েকটি ব্যাখ্যায় এসেছে কাহারা ক্রিয়াটি, যার অর্থ দাবিয়ে রাখা বা পরাস্ত করা। তাবারীর কাছে কাতাদা আর দাহহাকের ব্যাখ্যায়, বাগাভীর ব্যাখ্যায়, আর ইবন কাসীরের আরবি তাফসীরে। ইবন কাসীর লেখেন: সে ইয়াতীমকে দাবিয়ে রাখে, তার হক মেরে জুলুম করে, তাকে খেতে দেয় না, তার সঙ্গে ভালো আচরণও করে না। কুরআন এই একই ক্রিয়া এক আদেশে ব্যবহার করেছে ৯৩:৯ আয়াতে: ইয়াতীমের প্রতি, লা তাকহার, কঠোর হয়ো না, তাকে দাবিয়ে রেখো না। এখানে উল্লেখ করা তাফসীরগুলো নিজেরা এই যোগসূত্র টানেনি। পাঠকের জন্য এটা শুধু একটা মিলিয়ে দেখার সূত্র, যা ১০৭:২-এর পাশে রাখা হলো কেবল শব্দটির মিলের কারণে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Heart Expecting No Reckoning",
          "bn": "হিসাবের ভয়হীন কঠিন হৃদয়"
        },
        "p": [
          {
            "en": "Why would a man do this? Two commentators name a cause inside him. The Muyassar ends its gloss with li-qasawati qalbihi, because of the hardness of his heart. As-Sa'di says much the same: he pushes the orphan with violence and severity and shows him no mercy, for the hardness of his heart. Then he adds a second reason that the Muyassar does not give: because he hopes for no reward, and fears no punishment.",
            "bn": "মানুষ এমন করে কেন? দুজন তাফসীরকার কারণটা খুঁজে পান তার ভেতরে। মুয়াসসার ব্যাখ্যা শেষ করে এই কথায়: লি-কাসাওয়াতি কালবিহী, তার অন্তরের কাঠিন্যের কারণে। সা'দীও প্রায় একই কথা বলেন: সে জোর খাটিয়ে কঠোরভাবে ইয়াতীমকে ঠেলে সরায়, তার প্রতি কোনো দয়া দেখায় না, কারণ তার অন্তর কঠিন। তারপর তিনি আরেকটি কারণ যোগ করেন, যা মুয়াসসারে নেই: কারণ সে কোনো সওয়াবের আশা রাখে না, কোনো শাস্তির ভয়ও করে না।"
          },
          {
            "en": "As-Sa'di's second clause ties the verse back to 107:1. The man denies the Recompense, so nothing lies ahead of him that could make kindness worth its cost or cruelty dangerous. An orphan has little to give back, and kindness to him rarely pays in this world. Only someone who expects a reckoning has a reason that reaches that far. In as-Sa'di's reading, the shove is what disbelief in the Recompense looks like when it meets someone weak.",
            "bn": "সা'দীর দ্বিতীয় কথাটি আয়াতকে ফিরিয়ে নিয়ে যায় ১০৭:১-এর কাছে। লোকটি প্রতিদান অস্বীকার করে। তাই সামনে এমন কিছু নেই, যার জন্য দয়ার খরচটা পোষায়, কিংবা নিষ্ঠুরতা বিপজ্জনক মনে হয়। ইয়াতীমের ফিরিয়ে দেওয়ার মতো তেমন কিছু নেই, দুনিয়াতে তার প্রতি দয়ার বিনিময় খুব কমই মেলে। যে হিসাবের দিনে বিশ্বাস রাখে, শুধু তার কাছেই এমন কারণ আছে, যা অত দূর পর্যন্ত পৌঁছায়। সা'দীর পাঠে এই ধাক্কাই প্রতিদান দিবসে অবিশ্বাসের চেহারা, যখন তা কোনো দুর্বলের মুখোমুখি হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on the whole surah, places the threat accordingly. It counts oppressing the orphan among the deeds the surah condemns, and holds that the warning is for those who deny the religion and the Day of Judgment, and for the hypocrites. If a believer does such things, it adds, they remain grave sins, but the surah's threat does not apply to him. The article on 107:1 sets out its argument. Here it is enough that Ma'arif reads the verse as a portrait of denial.",
            "bn": "মাআরিফুল কুরআন পুরো সূরার আলোচনায় সতর্কবাণীর জায়গাটা সেভাবেই ঠিক করে। ইয়াতীমের ওপর জুলুমকে সে গোনে সূরায় নিন্দিত কাজগুলোর মধ্যে। তার মতে সতর্কবাণীটা তাদের জন্য, যারা দ্বীন আর বিচার দিবসকে অস্বীকার করে, আর মুনাফিকদের জন্য। কোনো মুমিন এমন কাজ করলে তা কঠিন গুনাহই থাকে, তবে সূরার এই হুমকি তার ওপর প্রযোজ্য নয়। তার পুরো যুক্তি ১০৭:১ আয়াতের প্রবন্ধে আছে। এখানে এটুকুই যথেষ্ট যে মাআরিফ আয়াতটিকে পড়ে অস্বীকারের এক প্রতিচ্ছবি হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Spear and Sword Inherit",
          "bn": "বর্শা আর তলোয়ারের উত্তরাধিকার"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the verse a setting in the society it first addressed. He refers the reader back to Surat an-Nisa', where, he says, it was shown that they gave no inheritance to women or to the young, saying: only the one who thrusts with the spearhead and strikes with the sword takes the wealth. In his comments on 4:7 he describes the same pre-Islamic custom: no inheritance for women, nor for a minor even if male, and nothing given except to one who fought on horseback, thrust with the lance, struck with the sword and took the spoils.",
            "bn": "কুরতুবী আয়াতটিকে রাখেন সেই সমাজের প্রেক্ষাপটে, যাকে প্রথম সম্বোধন করা হয়েছিল। তিনি পাঠককে ফেরত পাঠান সূরা আন-নিসার আলোচনায়। তিনি বলেন, সেখানে দেখানো হয়েছে, তারা নারী আর ছোটদের মীরাস দিত না। তারা বলত: সম্পদ পায় কেবল সে, যে বর্শার ফলা দিয়ে আঘাত হানে আর তলোয়ার চালায়। ৪:৭ আয়াতের আলোচনায় তিনি একই জাহিলি প্রথার বর্ণনা দেন। নারীরা মীরাস পেত না, নাবালকও পেত না, ছেলে হলেও না। কিছুই দেওয়া হতো না তাকে ছাড়া, যে ঘোড়ার পিঠে লড়েছে, বর্শা হেনেছে, তলোয়ার চালিয়েছে আর গনিমত দখল করেছে।"
          },
          {
            "en": "Read against al-Qurtubi's background, pushing the orphan from his right was not only a private cruelty. It was a rule that gave property to whoever could fight for it, and a fatherless child could not. 4:7 answers that rule in plain words: for men a share of what parents and close relatives leave, and for women a share of what they leave, be it little or much, an obligatory share. In that verse the share is fixed by Allah, not won by the spear.",
            "bn": "কুরতুবীর এই প্রেক্ষাপটে পড়লে বোঝা যায়, ইয়াতীমকে তার হক থেকে ঠেলে সরানো শুধু কারও ব্যক্তিগত নিষ্ঠুরতা ছিল না। এটা ছিল এক নিয়ম, যা সম্পদ দিত লড়তে পারা লোককে। আর বাবাহারা শিশুর লড়ার ক্ষমতা ছিল না। ৪:৭ আয়াত সোজা ভাষায় সেই নিয়মের জবাব দেয়: মা-বাবা আর নিকটাত্মীয়দের রেখে যাওয়া সম্পদে পুরুষদের অংশ আছে, নারীদেরও অংশ আছে, তা অল্প হোক বা বেশি, এক নির্ধারিত অংশ। সে আয়াতে অংশটা ঠিক করে দেন আল্লাহ। বর্শার জোরে তা জিতে নিতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports on Taking In Orphans",
          "bn": "ইয়াতীমকে আপন করে নেওয়ার বর্ণনা"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a sound hadith to 107:2 itself. Al-Qurtubi closes his note with a report he introduces with ruwiya, it is narrated, and raises to the Prophet ﷺ, on the reward for taking an orphan in. He names no collection for it, and this article could not confirm his wording in one, so it is mentioned here and not quoted. At-Tirmidhi records a narration on the same theme and himself says that one of its narrators, Hanash, is weak in the view of the hadith scholars.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ১০৭:২ আয়াতের সঙ্গে সরাসরি কোনো সহীহ হাদিস জোড়েনি। কুরতুবী তাঁর আলোচনা শেষ করেন 'রুউইয়া', অর্থাৎ বর্ণিত আছে, বলে আনা একটি বর্ণনা দিয়ে। বর্ণনাটি নবী ﷺ পর্যন্ত পৌঁছানো, বিষয় ইয়াতীমকে আপন করে নেওয়ার প্রতিদান। তিনি কোনো হাদিসগ্রন্থের নাম দেননি, আর এ প্রবন্ধ তাঁর শব্দগুলো কোনো গ্রন্থে মিলিয়ে নিশ্চিত হতে পারেনি। তাই এখানে কেবল উল্লেখ করা হলো, উদ্ধৃতি দেওয়া হলো না। ইমাম তিরমিযী একই বিষয়ের একটি বর্ণনা এনেছেন, আর তিনি নিজেই বলেছেন, এর বর্ণনাকারী হানাশ হাদিসবিশারদদের কাছে দুর্বল।"
          },
          {
            "en": "A sound narration on orphans does exist, though no commentary here ties it to this verse. Al-Bukhari (5304) records from Sahl ibn Sa'd (RA) that the Prophet ﷺ said that he and the one who looks after an orphan will be in Paradise like this, and he showed his index and middle fingers, held slightly apart. Its wording is given in the article on 6:152. Set beside 107:2 by the reader, it shows the other direction of the same hand: the denier pushes the orphan away, and the one who takes charge of him is brought near.",
            "bn": "ইয়াতীম বিষয়ে একটি সহীহ হাদিস অবশ্য আছে, যদিও এখানকার কোনো তাফসীর সেটাকে এ আয়াতের সঙ্গে জোড়েনি। ইমাম বুখারী (৫৩০৪) সাহল ইবন সা'দ (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন, তিনি আর ইয়াতীমের দেখাশোনাকারী জান্নাতে থাকবেন এভাবে। এ কথা বলে তিনি তর্জনী আর মধ্যমা আঙুল দেখালেন, দুটির মাঝে সামান্য ফাঁক রেখে। এর পুরো ভাষ্য আছে ৬:১৫২ আয়াতের প্রবন্ধে। পাঠক যদি এটাকে ১০৭:২-এর পাশে রাখেন, তবে একই হাতের উল্টো দিকটা দেখা যায়। অস্বীকারকারী ইয়াতীমকে ঠেলে দূরে সরায়, আর যে তার দায়িত্ব নেয়, তাকে কাছে টেনে নেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Shove Within Reach",
          "bn": "নাগালের মধ্যেই সেই ধাক্কা"
        },
        "p": [
          {
            "en": "This verse describes a denier of the Recompense as the text describes him, and it licenses nothing against any living person or community. The reports gathered under 107:1 attach names to the surah, and the commentators leave those names unsettled. No reader gains from 107:2 a right to call a neighbour a denier because of how he treats a child. The verse's own measure, in at-Tabari's words, is pushing the orphan from his right and wronging him, and its first use is on oneself.",
            "bn": "আয়াতটি কর্মফল অস্বীকারকারীর যে বর্ণনা দেয়, তা পাঠে যতটুকু আছে ততটুকুই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। ১০৭:১ আয়াতের অধীনে আসা বর্ণনাগুলো সূরার সঙ্গে কিছু নাম জুড়ে দেয়, আর তাফসীরকারেরা সেই নামগুলো অমীমাংসিতই রেখে দেন। শিশুর সঙ্গে আচরণ দেখে প্রতিবেশীকে অস্বীকারকারী বলে দেওয়ার অধিকার ১০৭:২ কোনো পাঠককে দেয় না। তাবারীর ভাষায় আয়াতটির নিজের মাপকাঠি হলো ইয়াতীমকে তার হক থেকে ঠেলে সরানো আর তার ওপর জুলুম করা। এ মাপকাঠি প্রথম খাটে নিজের ওপর।"
          },
          {
            "en": "The next verse, 107:3, sets a second mark beside the first: he does not urge the feeding of the poor. Before reaching it, the reader can stay a moment with the shove. It need not look like a hand on a shoulder. In the readings gathered here it can be a share kept back, a meal not given, or a weaker person subdued because he cannot answer. Each of these is within reach of anyone who has something an orphan needs. The verse asks the reader where his own hand goes.",
            "bn": "পরের আয়াত, ১০৭:৩, এর পাশে আরেকটি চিহ্ন রাখে: সে মিসকীনকে খাবার দিতে উৎসাহ দেয় না। সেখানে পৌঁছানোর আগে পাঠক একটু থামতে পারেন এই ধাক্কার কাছে। কাঁধে হাত দিয়ে ঠেলা দেওয়ার মতো করেই যে তা দেখাবে, এমন নয়। এখানে জড়ো করা ব্যাখ্যাগুলোর আলোয় সেটা হতে পারে আটকে রাখা কোনো অংশ, না দেওয়া এক বেলার খাবার, কিংবা জবাব দিতে পারে না বলে কোনো দুর্বলকে দাবিয়ে রাখা। ইয়াতীমের দরকারি কিছু যার হাতে আছে, এর প্রতিটিই তার নাগালের মধ্যে। আয়াতটি পাঠকের কাছে জানতে চায়, তার নিজের হাত কোন দিকে যায়।"
          }
        ]
      }
    ]
  },
  "107:4": {
    "sections": [
      {
        "h": {
          "en": "Two Words at the Mosque Door",
          "bn": "মসজিদের দরজায় দুটি শব্দ"
        },
        "p": [
          {
            "en": "In Arabic the verse is two words: fa-waylun lil-musallin, so woe to those who pray. The fa ties it to what came before, the man who denies the Recompense, pushes the orphan away and does not urge the feeding of the poor. The commentators gloss wayl in different registers. At-Tabari makes it the valley that flows with the pus of the people of Hell, set for the hypocrites who pray without seeking Allah by their prayer. Al-Qurtubi says only: punishment for them. Al-Muyassar renders it severe punishment.",
            "bn": "আরবিতে আয়াতটি মাত্র দুটি শব্দ: ফাওয়াইলুল লিল মুসাল্লীন, অতএব দুর্ভোগ নামাযিদের জন্য। শুরুর 'ফা' একে আগের কথার সঙ্গে বেঁধে দেয়। সেখানে ছিল সেই লোক, যে কর্মফলকে অস্বীকার করে, ইয়াতীমকে ধাক্কা দিয়ে সরায়, আর মিসকীনকে খাওয়ানোর কথা মুখেও আনে না। 'ওয়াইল' শব্দের ব্যাখ্যায় তাফসীরকারদের সুর আলাদা। তাবারী একে বলেন সেই উপত্যকা, যেখানে জাহান্নামীদের পুঁজ বয়ে যায়। তাঁর মতে তা সেই মুনাফিকদের জন্য, যারা নামায পড়ে কিন্তু নামাযে আল্লাহকে চায় না। কুরতুবী শুধু বলেন: তাদের জন্য শাস্তি। মুয়াসসার লেখে: কঠিন শাস্তি।"
          },
          {
            "en": "The shock is in the second word. Al-musallin is not a name for unbelievers; it names people who pray. As-Sa'di glosses it as those committed to establishing the prayer, and then, with a single but, runs into the next verse: they are heedless of it. Ibn Kathir agrees: they are people of prayer who have taken it on, yet are heedless of it. Neither lets the verse stand alone. Joined to 107:5, it describes a prayer that is performed, even kept up, and empty inside. The warning stands at the door of the mosque, not outside it.",
            "bn": "ধাক্কাটা আসে দ্বিতীয় শব্দে। 'আল-মুসাল্লীন' কাফিরদের নাম নয়, এ নাম তাদের যারা নামায পড়ে। সা'দী ব্যাখ্যা করেন: যারা নামায কায়েম করার দায় নিজেদের উপর নিয়েছে। তারপর ছোট্ট একটা 'কিন্তু' দিয়ে সোজা পরের আয়াতে চলে যান: তারা নিজেদের নামায সম্পর্কে উদাসীন। ইবন কাসীরও একইভাবে পড়েন: তারা নামাযি লোক, নামাযকে আঁকড়েও ধরেছে, অথচ নামায থেকেই তারা গাফিল। দুজনের কেউই আয়াতটিকে একা দাঁড়াতে দেন না। ১০৭:৫-এর সঙ্গে মেলালে ছবিটা দাঁড়ায় এমন এক নামাযের, যা আদায় হয়, নিয়মিতও হয়, কিন্তু ভেতরটা ফাঁকা। সতর্কবাণীটা তাই মসজিদের বাইরে নয়, দাঁড়িয়ে আছে মসজিদের দরজায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Preposition That Spares",
          "bn": "যে অব্যয় রেহাই দেয়"
        },
        "p": [
          {
            "en": "The definition in 107:5 turns on one small word. They are sahun 'an salatihim, heedless of their prayer, not fi salatihim, heedless in it. 'Ata' ibn Dinar praised Allah for that wording, in the texts of at-Tabari and Ibn Kathir. Al-Qurtubi explains the difference by quoting az-Zamakhshari. Sahw 'an, he says, is the heedlessness of leaving the prayer and paying it little attention, and that is the deed of the hypocrites or of the reckless sinners among the Muslims.",
            "bn": "১০৭:৫-এর সংজ্ঞাটা ঘুরছে একটা ছোট্ট শব্দের উপর। আয়াত বলছে 'আন সালাতিহিম সাহূন', নিজেদের নামায সম্পর্কে উদাসীন। বলেনি 'ফী সালাতিহিম', নামাযের ভেতরে অন্যমনস্ক। আতা ইবন দীনার এই শব্দচয়নের জন্য আল্লাহর প্রশংসা করেছেন, তাবারী ও ইবন কাসীরের তাফসীরে তা আছে। পার্থক্যটা কুরতুবী বোঝান যামাখশারীর কথা তুলে। তাঁর মতে 'আন'-এর উদাসীনতা মানে নামায ছেড়ে দেওয়া, নামাযের দিকে প্রায় ফিরেও না তাকানো। এটা মুনাফিকদের কাজ, অথবা মুসলমানদের মধ্যে যারা বেপরোয়া গুনাহগার, তাদের কাজ।"
          },
          {
            "en": "Sahw fi is the forgetfulness that comes over a person inside the prayer, from the whispering of Shaytan or the talk of the self, and az-Zamakhshari says hardly any Muslim is free of it; that is why the jurists gave the prostration of forgetfulness its own chapter. As-Sa'di draws the same line: heedlessness about the prayer earns blame, while forgetfulness in it happens to everyone, even the Prophet ﷺ. Ibn al-'Arabi, quoted by al-Qurtubi, goes further. The man who never forgets in prayer, he says, does not reflect on what he recites and only counts the units: he eats the husk and throws away the kernel.",
            "bn": "আর 'ফী'-এর ভুল হলো নামাযের ভেতরে মানুষের উপর যে ভুলোমন চেপে বসে, শয়তানের ওয়াসওয়াসা বা মনের কথাবার্তা থেকে। যামাখশারী বলেন, এর হাত থেকে খুব কম মুসলিমই বাঁচে। এ কারণেই ফকীহরা সাহু সিজদার জন্য আলাদা অধ্যায় রেখেছেন। সা'দীও একই রেখা টানেন। নামায সম্পর্কে উদাসীনতাই নিন্দার যোগ্য, আর নামাযের ভেতরে ভুল সবারই হয়, এমনকি নবী ﷺ-এরও। কুরতুবী ইবনুল আরাবীর কথা আনেন, যিনি আরও এক ধাপ এগিয়ে যান। তাঁর মতে, যে লোক নামাযে কখনো ভোলে না, সে আসলে পড়া আয়াত নিয়ে ভাবেই না, শুধু রাকাত গোনে। সে খোসা খায়, শাঁস ফেলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways to Be Heedless",
          "bn": "উদাসীনতার তিন রূপ"
        },
        "p": [
          {
            "en": "What does heedless of their prayer mean in practice? At-Tabari says the people of interpretation differed, and gives three readings with their chains. The first is that they delay the prayer past its time and pray it only after the time has gone. He gives it from Masruq, who called it leaving its time and wasting its appointed hour; from Abu ad-Duha; from Ibn Abza, who said they hold back the obligatory prayer until it leaves its time; and from Mus'ab ibn Sa'd, for whom sahw is leaving it beyond the time.",
            "bn": "নামায সম্পর্কে উদাসীন হওয়া বাস্তবে কেমন? তাবারী বলেন, ব্যাখ্যাকারদের মধ্যে মতভেদ হয়েছে। তিনি সনদসহ তিনটি মত আনেন। প্রথম মত: তারা নামাযকে ওয়াক্ত পার করে পিছিয়ে দেয়, ওয়াক্ত চলে যাওয়ার পরই কেবল পড়ে। এ মত তিনি আনেন মাসরূক থেকে, যিনি একে বলেছেন ওয়াক্ত ছেড়ে দেওয়া, নির্ধারিত সময় নষ্ট করা। আবুদ দুহা থেকেও আনেন। ইবন আবযা থেকে আনেন, যাঁর কথায় তারা ফরয নামাযকে ততক্ষণ আটকে রাখে, যতক্ষণ না ওয়াক্ত বেরিয়ে যায়। আর আনেন মুসআব ইবন সা'দ থেকে, যাঁর মতে সাহু মানে ওয়াক্তের বাইরে ফেলে রাখা।"
          },
          {
            "en": "The second reading is that they abandon it and do not pray it at all; at-Tabari's chain gives this from Mujahid in two words, leaving it. The third is that they treat it lightly, neglect it and are distracted from it. Mujahid, in other chains, says lahun, absorbed in amusement; Qatada says ghafilun, unmindful, and in another chain describes a man who does not care whether he has prayed or not; Ibn Zayd says they pray, though prayer is no concern of theirs.",
            "bn": "দ্বিতীয় মত: তারা নামায ছেড়েই দেয়, একেবারেই পড়ে না। তাবারীর সনদে মুজাহিদ এ কথা বলেছেন মাত্র দুই শব্দে: নামায ছেড়ে দেওয়া। তৃতীয় মত: তারা নামাযকে হালকা করে দেখে, অবহেলা করে, অন্য কিছুতে মজে থাকে। অন্য সনদে মুজাহিদ বলেন 'লাহূন', খেলায় মগ্ন। কাতাদা বলেন 'গাফিলূন', বেখেয়াল। আরেক সনদে কাতাদা এমন লোকের ছবি আঁকেন, নামায পড়ল কি পড়ল না, তাতে যার কিছুই যায় আসে না। ইবন যায়দ বলেন, তারা নামায পড়ে ঠিকই, কিন্তু নামায তাদের কোনো ভাবনার বিষয় নয়।"
          },
          {
            "en": "At-Tabari then gives his own view. The soundest, he says, is that sahun means lahun, distracted from the prayer and busy with other things, and in that distraction lies losing the prayer at times and losing its time at others. So both the delay reading and the abandonment reading are correct, because heedlessness holds both. Al-Muyassar joins two strands: they do not establish it as it should be done, nor perform it in its time. Al-Qurtubi adds Abu al-'Aliya, for whom they neither pray at the set times nor complete the bowing and prostration.",
            "bn": "এরপর তাবারী নিজের মত দেন। তাঁর মতে সবচেয়ে সঠিক কথা হলো, 'সাহূন' মানে 'লাহূন': নামায থেকে মন সরিয়ে অন্য কাজে ব্যস্ত থাকা। এই অন্যমনস্কতার মধ্যেই কখনো নামাযটাই হারিয়ে যায়, কখনো হারায় তার ওয়াক্ত। তাই দেরি করার মত আর ছেড়ে দেওয়ার মত, দুটোই ঠিক, কারণ উদাসীনতা দুটোকেই ধারণ করে। মুয়াসসার দুটি দিক একসঙ্গে বলে: তারা নামায যথাযথভাবে কায়েম করে না, সময়মতো আদায়ও করে না। কুরতুবী যোগ করেন আবুল আলিয়ার কথা: তারা ওয়াক্তমতো নামায পড়ে না, রুকু-সিজদাও পূর্ণ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports and Their Weight",
          "bn": "কোন বর্ণনার ভার কতটা"
        },
        "p": [
          {
            "en": "Among at-Tabari's holders of the delay reading is a Companion: Sa'd ibn Abi Waqqas, asked about the verse by his son Mus'ab, in chains that stop with Sa'd himself. At-Tabari also relays a version from Sa'd raised to the Prophet ﷺ, on this verse and the prayer's time, and al-Baghawi and al-Qurtubi carry it too. None of the three grades it where he cites it. Ibn Kathir weighs the two forms and judges the one stopping at Sa'd to have the sounder chain, so this article does not quote the raised version.",
            "bn": "তাবারী দেরির মতের যাঁদের নাম এনেছেন, তাঁদের একজন সাহাবি: সা'দ ইবন আবী ওয়াক্কাস (রাঃ)। তাঁর ছেলে মুসআব তাঁকে এ আয়াত সম্পর্কে জিজ্ঞেস করেছিলেন, আর এ সনদগুলো সা'দ (রাঃ)-এ গিয়েই থেমেছে। তাবারী সা'দ (রাঃ) থেকে আরেকটি রূপও আনেন, যা নবী ﷺ পর্যন্ত পৌঁছানো, বিষয় এই আয়াত আর নামাযের ওয়াক্ত। বাগাভী ও কুরতুবীও তা এনেছেন। বর্ণনাটি আনার জায়গায় তিনজনের কেউই এর মান বলেননি। ইবন কাসীর দুই রূপ পাশাপাশি রেখে মত দেন, সা'দ (রাঃ)-এ থেমে যাওয়া রূপটির সনদই বেশি মজবুত। তাই নবী ﷺ পর্যন্ত পৌঁছানো রূপটি এ প্রবন্ধে উদ্ধৃত হলো না।"
          },
          {
            "en": "Ibn Kathir relays a second raised report on the verse, from Abu Barza al-Aslami, which at-Tabari cited for his reading, and marks it weak: Jabir al-Ju'fi in its chain is weak, and his informant is unnamed. It is named here only so the reader knows of it. What a sound collection carries is general. Ibn Kathir sets beside the passage Muslim's report from Anas ibn Malik of the hypocrite who watches the sun until it is between the horns of Shaytan, then pecks out four units, remembering Allah only a little (Muslim 622). It pictures such a prayer, but is not reported as an explanation of this verse.",
            "bn": "ইবন কাসীর আয়াতটি নিয়ে নবী ﷺ পর্যন্ত পৌঁছানো আরেকটি বর্ণনা আনেন, আবু বারযা আসলামী (রাঃ) থেকে। তাবারী নিজের মতের পক্ষে এটি এনেছিলেন। ইবন কাসীর একে দুর্বল বলেন: সনদে আছেন জাবির আল-জু'ফী, যিনি দুর্বল, আর তাঁর শায়খের নামই উল্লেখ নেই। পাঠক যেন এর কথা জানেন, শুধু সেজন্য এখানে নামটা আসল। সহীহ সংকলনে যা আছে তা সাধারণ কথা। ইবন কাসীর এ অংশের পাশে রাখেন মুসলিমের বর্ণনা, আনাস ইবন মালিক (রাঃ) থেকে। তাতে সেই মুনাফিকের ছবি, যে সূর্যের দিকে তাকিয়ে বসে থাকে, সূর্য শয়তানের দুই শিংয়ের মাঝে এলে উঠে চারটি রাকাত ঠুকরে নেয়, আল্লাহকে স্মরণ করে সামান্যই (মুসলিম ৬২২)। এমন নামাযের ছবি এতে আছে, কিন্তু একে এ আয়াতের ব্যাখ্যা হিসেবে বর্ণনা করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer Staged for Onlookers",
          "bn": "দর্শকের জন্য সাজানো নামায"
        },
        "p": [
          {
            "en": "107:6 names the second trait: alladhina hum yura'un, those who make a show. At-Tabari explains whom the show is for. They let people see their prayer, because they pray neither in hope of reward nor in fear of punishment, but only so that the believers see them, take them for their own, and so leave their lives and families untouched. These, he says, were the hypocrites of the Prophet's ﷺ time, who hid disbelief and displayed Islam, and he adds that this is what the people of interpretation said.",
            "bn": "১০৭:৬ দ্বিতীয় বৈশিষ্ট্যের নাম দেয়: আল্লাযীনা হুম ইউরাউন, যারা লোক দেখায়। কাকে দেখায়, তাবারী তা খুলে বলেন। তারা মানুষকে নিজেদের নামায দেখায়। সওয়াবের আশায় তারা নামায পড়ে না, শাস্তির ভয়েও না। পড়ে শুধু এজন্য যে মুমিনরা তাদের দেখবে, নিজেদের লোক ভাববে, আর তাদের জান ও পরিবার-পরিজনে হাত দেবে না। তাবারী বলেন, এরা নবী ﷺ-এর যুগের মুনাফিক, যারা ভেতরে কুফর লুকিয়ে রাখত আর বাইরে ইসলাম দেখাত। সঙ্গে তিনি জানিয়ে দেন, ব্যাখ্যাকারেরা এমনটাই বলেছেন।"
          },
          {
            "en": "The chains he gives for this name Mujahid, who said of the heedless, they are the hypocrites, and ad-Dahhak, who said the same of both verses. Al-Qurtubi notes that 107:6 itself points to the hypocrites, and later sets 4:142 beside the passage, where they stand up for prayer lazily, showing off to people. Not every commentator narrows the word. Al-Muyassar keeps it general: they display good deeds to be seen by people. As-Sa'di says Allah described them with showing off, hardness and want of mercy, and glosses yura'un as doing deeds for people to see.",
            "bn": "এ মতের পক্ষে তাবারীর সনদে আছেন মুজাহিদ, যিনি উদাসীনদের সম্পর্কে বলেছেন: এরা মুনাফিক। আছেন দাহহাক, যিনি দুটি আয়াত নিয়েই একই কথা বলেছেন। কুরতুবী দেখান, ১০৭:৬ নিজেই মুনাফিকদের দিকে ইঙ্গিত করে। পরে তিনি এর পাশে রাখেন ৪:১৪২, যেখানে তারা নামাযে দাঁড়ায় অলসভাবে, মানুষকে দেখানোর জন্য। তবে সব তাফসীরকার শব্দটিকে সংকীর্ণ করেন না। মুয়াসসার একে সাধারণ রাখে: তারা মানুষকে দেখাতে ভালো কাজ জাহির করে। সা'দী বলেন, আল্লাহ এদের বর্ণনা দিয়েছেন রিয়া, কঠোরতা আর দয়াহীনতা দিয়ে। 'ইউরাউন'-এর অর্থ তাঁর কাছে মানুষকে দেখানোর জন্য আমল করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen, Yet Not Showing Off",
          "bn": "দেখা গেলেই রিয়া নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi defines the fault with care, in a passage he credits to Ibn al-'Arabi. The reality of riya', it says, is seeking something of this world through worship, and its root is seeking a standing in people's hearts. Then come its forms: polishing one's bearing to win rank and praise; wearing short or rough clothes to look detached from the world; voicing displeasure with worldly people and grief over good that is missed; and displaying prayer and charity, or beautifying prayer, so that people see it. The list ends at the prayer itself.",
            "bn": "কুরতুবী দোষটার সংজ্ঞা দেন সাবধানে, ইবনুল আরাবীর বরাতে। সেখানে বলা হয়েছে, রিয়ার আসল রূপ হলো ইবাদত দিয়ে দুনিয়ার কিছু চাওয়া, আর এর মূলে আছে মানুষের মনে একটা জায়গা পাওয়ার আকাঙ্ক্ষা। তারপর আসে এর কয়েকটি রূপ। মর্যাদা আর প্রশংসা পেতে চালচলন পরিপাটি করা। দুনিয়াবিমুখ দেখাতে খাটো বা মোটা কাপড় পরা। দুনিয়াদারদের প্রতি বিরক্তি আর হাতছাড়া হওয়া নেকির জন্য আফসোস মুখে প্রকাশ করা। আর মানুষ দেখবে বলে নামায ও সদকা জাহির করা, বা নামাযকে সুন্দর করে পড়া। তালিকাটা শেষ হয় নামাযে এসেই।"
          },
          {
            "en": "Then he draws a boundary. A man is not showing off by doing an obligation openly, because obligations are the marks of Islam and the signs of the religion, and one who leaves them deserves blame, so doing them openly removes suspicion. A voluntary deed is better hidden, though showing it so that others follow is good. Showing off is intending that eyes see the deed and praise its doer for righteousness. He tells of someone who saw a man prolong a prostration of thanks in the mosque and said, how good this would be in your house, sensing in it the wish to be seen and heard.",
            "bn": "তারপর তিনি একটা সীমারেখা টানেন। ফরয আমল প্রকাশ্যে করলে কেউ রিয়াকার হয়ে যায় না। ফরয তো ইসলামের নিশানা, দীনের প্রতীক। যে তা ছেড়ে দেয় সে নিন্দার যোগ্য, তাই প্রকাশ্যে আদায় করলে সন্দেহ দূর হয়। নফল আমল গোপন রাখাই ভালো, তবে অন্যরা অনুসরণ করবে এই নিয়তে প্রকাশ করলে তা সুন্দর। রিয়া হলো এই নিয়ত যে চোখগুলো আমলটা দেখুক আর নেককার বলে প্রশংসা করুক। কুরতুবী এক ঘটনাও আনেন। একজন দেখলেন, মসজিদে এক লোক শোকরের সিজদা অনেক লম্বা করছে। তিনি বললেন, এটা ঘরে করলে কতই না ভালো হতো। লোকটির মধ্যে দেখানো আর শোনানোর ঝোঁক টের পেয়েই তিনি এ কথা বলেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bucket, the Pot, the Zakah",
          "bn": "বালতি, হাঁড়ি আর যাকাত"
        },
        "p": [
          {
            "en": "The last trait is wa-yamna'una al-ma'un, and they withhold al-ma'un. At-Tabari starts from the word: the ma'un of anything is its benefit, and rain from the cloud was called ma'un. Al-Baghawi relays Qutrub that the root means littleness, so zakah and charity were called ma'un as a little out of much. Then the readings divide. Al-Baghawi gives zakah from 'Ali (RA), and as the view of Ibn 'Umar (RA), al-Hasan, Qatada and ad-Dahhak; Ibn Kathir adds Muhammad ibn al-Hanafiyya and Sa'id ibn Jubayr, among others.",
            "bn": "শেষ বৈশিষ্ট্য: ওয়া ইয়ামনাউনাল মাউন, আর তারা মাউন আটকে রাখে। তাবারী শুরু করেন শব্দটা থেকে: যে কোনো জিনিসের মাউন হলো তার উপকার। মেঘ থেকে নামা বৃষ্টিকেও মাউন বলা হতো। বাগাভী কুতরুবের কথা আনেন, এর মূল অর্থ স্বল্পতা। তাই যাকাত আর সদকাকে মাউন বলা হয়েছে, কারণ তা অনেকের মধ্য থেকে অল্প একটু। এরপর মতগুলো আলাদা হয়ে যায়। বাগাভী আলী (রাঃ) থেকে আনেন, মাউন মানে যাকাত। ইবন উমর (রাঃ), হাসান, কাতাদা ও দাহহাকের মতও এটাই। ইবন কাসীর এ তালিকায় আরও অনেকের সঙ্গে যোগ করেন মুহাম্মাদ ইবনুল হানাফিয়্যা ও সাঈদ ইবন জুবায়রের নাম।"
          },
          {
            "en": "Against it stands Ibn Mas'ud (RA): in al-Baghawi's words, the axe, the bucket, the pot and the like. Abu Dawud (1657) records it from him: \"We used to count al-ma'un, in the time of the Messenger of Allah ﷺ, as the lending of the bucket and the pot\" (our translation). Abu Dawud gives no grading for it. Muhammad ibn Ka'b and al-Kalbi widen the word to all the ordinary kindness people exchange; Mujahid, in al-Baghawi, says lending; Sa'id ibn al-Musayyib and az-Zuhri say it is wealth, in the tongue of Quraysh. Al-Qurtubi counts twelve sayings in all.",
            "bn": "এর বিপরীতে আছেন ইবন মাসউদ (রাঃ)। বাগাভীর ভাষায় তাঁর মত: কুড়াল, বালতি, হাঁড়ি আর এ ধরনের জিনিস। আবু দাউদ (১৬৫৭) তাঁর থেকে বর্ণনা করেছেন: \"রাসূলুল্লাহ ﷺ-এর যুগে আমরা মাউন বলতে বুঝতাম বালতি আর হাঁড়ি ধার দেওয়া\" (আমাদের অনুবাদ)। আবু দাউদ এর কোনো মান উল্লেখ করেননি। মুহাম্মাদ ইবন কা'ব ও কালবী শব্দটাকে আরও বড় করে দেখেন: মানুষ পরস্পরের সঙ্গে যত সাধারণ সৌজন্য বিনিময় করে, সবই এর ভেতরে। বাগাভীর বর্ণনায় মুজাহিদ বলেন ধার দেওয়া। সাঈদ ইবনুল মুসায়্যিব ও যুহরী বলেন, কুরাইশের ভাষায় এর অর্থ সম্পদ। কুরতুবী সব মিলিয়ে বারোটি মত গুনেছেন।"
          },
          {
            "en": "Some hold the readings together. 'Ikrima, in al-Baghawi's report, said its highest is the known zakah and its lowest the lending of goods, and Ibn Kathir calls his saying good because it gathers all the views into one thing: refusing to help, with wealth or with use. At-Tabari, because Allah spoke of them withholding it in general terms, judges that they withhold both what people lend one another and the rights Allah made due to the needy. As-Sa'di reads it at its smallest, the bowl, the bucket and the axe; Ma'arif al-Qur'an, as the 107:1 article shows, takes it as zakah. The disagreement stands.",
            "bn": "কেউ কেউ মতগুলোকে একসঙ্গে ধরে রাখেন। বাগাভীর বর্ণনায় ইকরিমা বলেছেন, মাউনের সর্বোচ্চ স্তর হলো পরিচিত যাকাত, আর সর্বনিম্ন হলো জিনিসপত্র ধার দেওয়া। ইবন কাসীর এ কথাকে ভালো বলেন, কারণ এতে সব মত একই জায়গায় মেলে: সম্পদ দিয়ে বা জিনিসের ব্যবহার দিয়ে সাহায্য না করা। তাবারীর যুক্তি হলো, আল্লাহ তাদের এ আটকে রাখার কথা বলেছেন কোনো কিছু আলাদা না করে। তাই তারা দুটোই আটকায়: মানুষ পরস্পরকে যা ধার দেয়, আর অভাবীদের জন্য আল্লাহ যে হক ফরয করেছেন। সা'দী শব্দটাকে পড়েন সবচেয়ে ছোট অর্থে: বাটি, বালতি, কুড়াল। মাআরিফুল কুরআন, ১০৭:১-এর প্রবন্ধে যেমন এসেছে, একে যাকাত ধরে। মতভেদটা মতভেদ হিসেবেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "No Name to Pin on Another",
          "bn": "কারও দিকে আঙুল তোলার আয়াত নয়"
        },
        "p": [
          {
            "en": "Read together, the three traits make one portrait, and the commentators handle it with care. Al-Qurtubi reports that 'Ikrima was asked whether a person who withholds some household item earns the woe. No, he said: it is for whoever combines all three, leaving the prayer, showing off and stinginess with al-ma'un. Al-Qurtubi judges that the passage fits the hypocrites best, that all three are unlikely in a true Muslim, and that one in whom some are found takes a part of the rebuke.",
            "bn": "তিনটি বৈশিষ্ট্য একসঙ্গে পড়লে একটা পূর্ণ ছবি দাঁড়ায়, আর তাফসীরকারেরা ছবিটা সামলান সাবধানে। কুরতুবী জানান, ইকরিমাকে জিজ্ঞেস করা হয়েছিল: ঘরের কোনো জিনিস কেউ ধার না দিলে কি সে এই দুর্ভোগের ভাগীদার? তিনি বললেন, না। দুর্ভোগ তার জন্য, যার মধ্যে তিনটিই এক হয়েছে: নামায ছেড়ে দেওয়া, লোক দেখানো, আর মাউন নিয়ে কৃপণতা। কুরতুবীর নিজের মত, অংশটি মুনাফিকদের সঙ্গেই বেশি মেলে। খাঁটি মুসলিমের মধ্যে তিনটি একসঙ্গে পাওয়া কঠিন। আর যার মধ্যে কিছু পাওয়া যায়, তিরস্কারের একটা অংশ তার ভাগেও পড়ে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: a kind of prayer, and the people the commentators read as hypocrites. It licenses nothing against any living person or community. No one may name another person as one of those who pray who are condemned here, or read a neighbour's heart from how quickly or how late he prays. The verse hands that judgement to no reader.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে ঠিক ততটুকুই, যতটুকু পাঠে আছে: এক ধরনের নামায, আর সেই লোকেরা, যাদের তাফসীরকারেরা মুনাফিক হিসেবে পড়েছেন। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এখানে যে নামাযিদের নিন্দা করা হয়েছে, অন্য কাউকে তাদের একজন বলে চিহ্নিত করার অধিকার কারও নেই। কে কত তাড়াতাড়ি বা কত দেরিতে নামায পড়ে, তা দেখে প্রতিবেশীর অন্তর পড়ে ফেলার অধিকারও নেই। সে বিচারের ভার এ আয়াত কোনো পাঠকের হাতে তুলে দেয়নি।"
          },
          {
            "en": "What it hands over is a question, answerable only from within: whether my prayer slips past its time because something else matters more, whether it would look the same unwatched, and whether it ever reaches the bucket and the pot. As-Sa'di closes the surah by naming what it urges: honouring the orphan and the poor, guarding the prayer, sincerity in every deed, and giving the small things. The remedy is short.",
            "bn": "আয়াত যা তুলে দেয় তা একটা প্রশ্ন, যার উত্তর কেবল ভেতর থেকেই দেওয়া যায়। অন্য কিছু বেশি জরুরি মনে হয় বলে কি আমার নামায ওয়াক্ত পেরিয়ে যায়? কেউ না দেখলেও কি নামাযটা একই রকম হতো? আর সে নামায কি কখনো বালতি আর হাঁড়ি পর্যন্ত পৌঁছায়? সা'দী সূরাটি শেষ করেন এর আহ্বানগুলোর নাম দিয়ে: ইয়াতীম ও মিসকীনের সম্মান, নামাযের হেফাজত, প্রতিটি আমলে ইখলাস, আর ছোটখাটো জিনিস দিয়ে দেওয়া। প্রতিকারের তালিকা ছোট।"
          }
        ]
      }
    ]
  },
  "107:7": {
    "sections": [
      {
        "h": {
          "en": "The Word That Names the Surah",
          "bn": "যে শব্দে সূরার নাম"
        },
        "p": [
          {
            "en": "Surat al-Ma'un ends on two Arabic words, and the second gives the surah its name: wa-yamna'una l-ma'un, and they withhold al-ma'un. The people meant are those of the verses just before, who are heedless of their prayer and make a show. The reflections on 107:1, 107:2 and 107:4 follow the denier, the orphan and the prayer. This one stays with the last word, because people asked the Companions what it meant, and did not all receive the same answer.",
            "bn": "সূরা মাউন শেষ হয় দুটি আরবি শব্দে, আর দ্বিতীয়টিই সূরার নাম: ওয়া ইয়ামনাউনাল মাউন, আর তারা মাউন আটকে রাখে। কারা? ঠিক আগের আয়াতগুলোর সেই লোকেরা, যারা নিজেদের নামায সম্পর্কে উদাসীন আর যারা লোক দেখায়। অস্বীকারকারী, ইয়াতীম আর নামাযের কথা এসেছে ১০৭:১, ১০৭:২ ও ১০৭:৪-এর আলোচনায়। এখানে আমরা থাকব শেষ শব্দটির সঙ্গে। কারণ এর অর্থ কী, তা মানুষ সাহাবীদের কাছে জানতে চেয়েছিল, আর সবাই একই জবাব পায়নি।"
          },
          {
            "en": "At-Tabari opens broadly: they withhold from people the benefits of what they have. The Muyassar comes closer to the shelf. They refuse to lend what does no harm to lend, vessels and other things, and so they have neither worshipped their Lord well nor treated His creation well. Ibn Kathir's Arabic tafsir says much the same, and adds the point 107:1 has already told: the thing asked for would stay whole and come back to its owner. Nothing would be lost by saying yes.",
            "bn": "তাবারী শুরু করেন বড় অর্থ দিয়ে: নিজেদের কাছে যা আছে, তার উপকার তারা মানুষকে পেতে দেয় না। মুয়াসসার নেমে আসে ঘরের তাক পর্যন্ত। বাসনকোসন বা এমন যেসব জিনিস ধার দিলে কোনো ক্ষতি নেই, তা-ও তারা ধার দেয় না। তাই রবের ইবাদতও তারা ভালোভাবে করেনি, তাঁর সৃষ্টির সঙ্গেও ভালো আচরণ করেনি। ইবন কাসীর তাঁর আরবি তাফসীরে প্রায় একই কথা বলেন। সঙ্গে যোগ করেন সেই কথা, যা ১০৭:১-এর আলোচনায় এসেছে: জিনিসটা অক্ষত থাকত, মালিকের কাছে ফিরেও আসত। হ্যাঁ বললে কিছুই খোয়া যেত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain, Help, or a Little",
          "bn": "বৃষ্টি, সাহায্য, নাকি অল্প একটু"
        },
        "p": [
          {
            "en": "Where does the word come from? The reflection on 107:4 gives at-Tabari's root sense, benefit, and the rain that was called ma'un. He illustrates it with lines of Arabic poetry. Al-A'sha speaks of generosity with ma'un when the sky brings no cloud. Another poet describes a cloud pouring out ma'un. Then 'Ubayd ar-Ra'i speaks of a people who hold to Islam and have not withheld their ma'un, and there at-Tabari takes the word to mean obedience and zakah. In al-Qurtubi, who gives the lines before it too, the poet's people say they see in their wealth a due of zakah for Allah, and the word is explained as zakah alone.",
            "bn": "শব্দটা এল কোথা থেকে? তাবারীর মতে এর গোড়ার অর্থ উপকার, আর বৃষ্টিকেও মাউন বলা হতো, সে কথা আছে ১০৭:৪-এর আলোচনায়। উদাহরণ হিসেবে তিনি আরবি কবিতার পঙ্‌ক্তি আনেন। আ'শা বলছেন আকাশে যখন মেঘ নেই, তখনও মাউন দিতে উদার থাকার কথা। আরেক কবি আঁকছেন এমন মেঘের ছবি, যা মাউন ঢেলে দেয়। এরপর উবাইদ আর-রাঈ বলছেন এমন এক কওমের কথা, যারা ইসলামের উপর আছে, নিজেদের মাউন আটকে রাখেনি। সেখানে তাবারী শব্দটির অর্থ ধরেন আনুগত্য ও যাকাত। কুরতুবীর তাফসীরে এর আগের পঙ্‌ক্তিগুলোও আছে। সেখানে কবির কওম বলে, নিজেদের সম্পদে তারা আল্লাহর জন্য যাকাতের হক দেখে। আর শব্দটির অর্থ বলা হয়েছে শুধু যাকাত।"
          },
          {
            "en": "Al-Qurtubi gathers other derivations. Qutrub traced the word to littleness, as the reflection on 107:4 notes. Al-Jawhari relays that some people derive it from ma'una, assistance. Ibn al-'Arabi likewise ties it to a'ana, to help, and explains help as supplying the strength, the tools and the means that make a matter easy. So the same word has been heard as benefit, as a little, and as help. Different hands offered these explanations, and al-Qurtubi sets them down without choosing one.",
            "bn": "কুরতুবী শব্দটির আরও কয়েকটি উৎসের কথা জড়ো করেন। কুতরুব একে মিলিয়েছেন স্বল্পতার সঙ্গে, ১০৭:৪-এর আলোচনায় সে কথা এসেছে। জাওহারী জানান, কারও কারও মতে এর মূল মাঊনা, অর্থাৎ সহায়তা। ইবনুল আরাবীও একে জোড়েন আআনা ক্রিয়ার সঙ্গে, যার অর্থ সাহায্য করা। সাহায্য বলতে তিনি বোঝান শক্তি, সরঞ্জাম আর এমন উপায় জোগানো, যাতে কাজ সহজ হয়। তাহলে একই শব্দে কেউ শুনেছেন উপকার, কেউ অল্প একটু, কেউ সাহায্য। ব্যাখ্যাগুলো এসেছে আলাদা আলাদা মানুষের কাছ থেকে, আর কুরতুবী কোনোটিকে বেছে না নিয়ে সবগুলোই লিখে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Said Zakah",
          "bn": "যাঁরা বলেছেন যাকাত"
        },
        "p": [
          {
            "en": "The first reading at-Tabari lists is the obligatory zakah. The reflection on 107:4 names seven who held it, from 'Ali and Ibn 'Umar (RA) to Sa'id ibn Jubayr. At-Tabari's chains bring it from 'Ali many times over, through Mujahid and through Abu Salih: in one wording it is the obligatory charity, in another, they withhold the zakah of their wealth. He also has it from Ibn Zayd and, in one chain, from Mujahid himself. Ibn Kathir's list adds 'Ikrima, 'Ata', 'Atiyya al-'Awfi and az-Zuhri. Al-Qurtubi has ad-Dahhak relate it from Ibn 'Abbas (RA), and says that Malik held it.",
            "bn": "তাবারীর তালিকায় প্রথম মত ফরয যাকাত। এ মতের সাতজনের নাম আছে ১০৭:৪-এর আলোচনায়, আলী (রাঃ) ও ইবন উমর (রাঃ) থেকে সাঈদ ইবন জুবায়র পর্যন্ত। আলী (রাঃ) থেকে তাবারী কথাটা আনেন বহু সনদে, মুজাহিদ ও আবু সালিহের সূত্রে। এক বর্ণনার ভাষা ফরয সদকা, আরেকটির ভাষা: তারা নিজেদের সম্পদের যাকাত আটকে রাখে। একই মত তিনি আনেন ইবন যায়দ থেকে, আর একটি সনদে স্বয়ং মুজাহিদ থেকে। ইবন কাসীরের তালিকায় আরও আছেন ইকরিমা, আতা, আতিয়্যা আল-আওফী ও যুহরী। কুরতুবীর বর্ণনায় দাহহাক কথাটা বলেন ইবন আব্বাস (রাঃ) থেকে। কুরতুবী আরও জানান, মালিকের মতও এটাই।"
          },
          {
            "en": "This reading hears the verse right beside the shown prayer. Al-Hasan, in at-Tabari, describes the hypocrite who withholds the zakah of his wealth: if he prays he shows off, and if the prayer passes him by he does not grieve over it. Zayd ibn Aslam, in Ibn Kathir, explains the pair: the prayer is in the open, so they prayed it; the zakah is out of sight, so they withheld it. In al-Qurtubi's version, had the prayer been as hidden for them as zakah is, they would not have prayed.",
            "bn": "এ মতে আয়াতটি শোনা হয় লোক দেখানো নামাযের একেবারে পাশে রেখে। তাবারীর বর্ণনায় হাসান সেই মুনাফিকের কথা বলেন, যে নিজের সম্পদের যাকাত আটকে রাখে। সে নামায পড়লে লোক দেখায়, আর নামায ছুটে গেলে তার কোনো আফসোস হয় না। ইবন কাসীরের বর্ণনায় যায়দ ইবন আসলাম দুটোর যোগ ধরিয়ে দেন: নামায প্রকাশ্য, তাই তারা তা পড়েছে। যাকাত আড়ালের জিনিস, তাই তা আটকে রেখেছে। কুরতুবীর বর্ণনায় কথাটা এমন: যাকাত যেমন তাদের বেলায় আড়ালে থাকে, নামাযও তেমন আড়ালে থাকলে তারা নামায পড়ত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Axe, Pot and Bucket",
          "bn": "কুড়াল, হাঁড়ি ও বালতি"
        },
        "p": [
          {
            "en": "The second reading is what people pass around among themselves. At-Tabari's chains return often to one questioner, Abu al-'Ubaydayn, a blind man of Banu Tamim who used to put questions to Ibn Mas'ud (RA). He asked what al-ma'un was. The answer, in one telling, was what people hand to one another: the axe, the pot, the bucket and things like them. The transmitters were careful with even this short list. One chain vouches for only two of the three, and Shu'ba adds that about the axe there is no doubt.",
            "bn": "দ্বিতীয় মত: মানুষ নিজেদের মধ্যে যা দেওয়া-নেওয়া করে। তাবারীর সনদগুলো বারবার ফিরে আসে একজন প্রশ্নকর্তার কাছে। তিনি আবুল উবাইদাইন, বনু তামীমের এক দৃষ্টিহীন মানুষ, যিনি ইবন মাসউদ (রাঃ)-কে নানা প্রশ্ন করতেন। তিনি জানতে চাইলেন, মাউন কী? এক বর্ণনায় জবাবটা এমন: মানুষ একে অন্যের হাতে যা তুলে দেয়, কুড়াল, হাঁড়ি, বালতি আর এ ধরনের জিনিস। এই ছোট তালিকা নিয়েও বর্ণনাকারীরা কত সতর্ক! এক সনদে তিনটির মধ্যে মাত্র দুটির নিশ্চয়তা দেওয়া হয়েছে, আর শু'বা বলে দেন, কুড়ালের ব্যাপারে কোনো সন্দেহ নেই।"
          },
          {
            "en": "Ibn Mas'ud did not present it as a private view. In at-Tabari's chains he says that the Companions of Muhammad ﷺ used to say among themselves that al-ma'un is the bucket, the axe and the pot, things one cannot do without. Sa'id ibn 'Iyad relates the same list from the Companions. Abu Dawud (1657) has a shorter report from Ibn Mas'ud, which places this understanding in the lifetime of the Messenger of Allah ﷺ and names the lending of a bucket and a cooking pot. Abu Dawud gives no grading there; the reflection on 107:4 carries the report.",
            "bn": "ইবন মাসউদ (রাঃ) একে নিজের একার মত বলে পেশ করেননি। তাবারীর সনদে তিনি বলেন, মুহাম্মাদ ﷺ-এর সাহাবীরা নিজেদের মধ্যে বলতেন, মাউন হলো বালতি, কুড়াল আর হাঁড়ি, যেগুলো ছাড়া চলে না। সাঈদ ইবন ইয়াদও সাহাবীদের থেকে একই তালিকা বর্ণনা করেন। আবু দাউদে (১৬৫৭) ইবন মাসউদের একটি ছোট বর্ণনা আছে। তাতে এই বুঝটা রাসূলুল্লাহ ﷺ-এর জীবদ্দশার বলে জানানো হয়েছে, আর নাম এসেছে বালতি ও রান্নার হাঁড়ি ধার দেওয়ার। আবু দাউদ সেখানে এর কোনো মান উল্লেখ করেননি। বর্ণনাটি আছে ১০৭:৪-এর আলোচনায়।"
          },
          {
            "en": "The list shifts a little from one report to the next. From Ibn 'Abbas (RA), at-Tabari has the axe and the bucket, the goods of the house, and simply lending. Ibrahim says it is what people lend: the axe, the pot, the bucket and the like. Abu Malik names the same three. Ibn Kathir has a report from 'Abdullah with the pot, the scales and the bucket. Al-Qurtubi, wording this view, adds fire. None of it is treasure. It is what a neighbour may lack on an ordinary day.",
            "bn": "এক বর্ণনা থেকে আরেক বর্ণনায় তালিকাটা একটু একটু বদলায়। ইবন আব্বাস (রাঃ) থেকে তাবারী আনেন কুড়াল ও বালতি, ঘরের জিনিসপত্র, আবার শুধুই ধার দেওয়া। ইবরাহীম বলেন, মানুষ যা ধার দেয়: কুড়াল, হাঁড়ি, বালতি ইত্যাদি। আবু মালিকও ওই তিনটিরই নাম নেন। ইবন কাসীরের আনা আবদুল্লাহর এক বর্ণনায় আছে হাঁড়ি, দাঁড়িপাল্লা ও বালতি। এ মতটি লিখতে গিয়ে কুরতুবী যোগ করেন আগুন। এর কোনোটাই ধনরত্ন নয়। নিতান্ত সাধারণ একটা দিনে প্রতিবেশীর ঘরে যা না-ও থাকতে পারে, এ তা-ই।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn 'Umar Keeps His Answer",
          "bn": "ইবন উমর নিজের জবাবেই থাকেন"
        },
        "p": [
          {
            "en": "At-Tabari preserves an exchange in which the two readings meet. Ibn 'Umar (RA) was asked about al-ma'un, and he described a man who is asked for the due on his wealth and withholds it. He was told that Ibn Mas'ud (RA) says it is the pot, the bucket and the axe. Ibn 'Umar replied: it is what I am telling you. Elsewhere he words it as wealth whose due is not paid, or as being asked for the wealth of Allah and refusing. In another chain he says only that it is withholding what is due, and when he hears of the axe and the bucket he says it again.",
            "bn": "তাবারী একটা কথোপকথন ধরে রেখেছেন, যেখানে মত দুটি মুখোমুখি হয়। ইবন উমর (রাঃ)-কে মাউন সম্পর্কে জিজ্ঞেস করা হলো। জবাবে তিনি এমন লোকের কথা বললেন, যার কাছে তার সম্পদের হক চাওয়া হয়, আর সে তা আটকে রাখে। তাঁকে জানানো হলো, ইবন মাসউদ (রাঃ) বলেন, মাউন হলো হাঁড়ি, বালতি আর কুড়াল। ইবন উমর বললেন, আমি তোমাদের যা বলছি, তা-ই। অন্য বর্ণনায় তাঁর ভাষা: যে সম্পদের হক আদায় করা হয় না, কিংবা যার কাছে আল্লাহর সম্পদ চাওয়া হলে সে দেয় না। আরেক সনদে তাঁর জবাব শুধু এটুকু: হক আটকে রাখা। কুড়াল আর বালতির কথা শুনেও তিনি আবার একই কথা বলেন।"
          },
          {
            "en": "The exchange can be left as it stands: he heard the other answer and kept his own. Nor do the names fall neatly into two camps. 'Ali (RA), the first name given for zakah, is also reported by at-Tabari, through al-Harith, as saying that it is withholding zakah, the axe, the bucket and the pot; Ibn Kathir gives that chain with the axe, the pot and the bucket only. Sa'id ibn Jubayr and Mujahid are each quoted for zakah and for lending. And Ibn 'Abbas (RA) is reported as saying that people differed over it: some said they withhold zakah, some said obedience, and some said lending.",
            "bn": "কথোপকথনটা যেমন আছে তেমনই থাকুক: অন্য জবাবটা তিনি শুনেছেন, নিজের জবাবেই থেকেছেন। নামগুলোও দুই দলে পরিষ্কার ভাগ হয়ে যায় না। যাকাতের পক্ষে প্রথম নাম আলী (রাঃ)। অথচ তাবারীতেই হারিসের সূত্রে তাঁর আরেকটি কথা আছে: মাউন হলো যাকাত, কুড়াল, বালতি আর হাঁড়ি আটকে রাখা। ইবন কাসীর এই সনদেই আনেন শুধু কুড়াল, হাঁড়ি আর বালতির কথা। সাঈদ ইবন জুবায়র ও মুজাহিদ, দুজনের নামেই যাকাতের কথাও আছে, ধার দেওয়ার কথাও আছে। আর এক বর্ণনায় ইবন আব্বাস (রাঃ) নিজেই বলেন, এ নিয়ে মানুষের মতভেদ হয়েছে। কেউ বলেছেন তারা যাকাত আটকে রাখে, কেউ বলেছেন আনুগত্য, কেউ বলেছেন ধার দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Kindness, Wealth, Obedience, Water",
          "bn": "সদাচার, সম্পদ, আনুগত্য, পানি"
        },
        "p": [
          {
            "en": "Muhammad ibn Ka'b answers with one word: al-ma'ruf, kindness. The reflection on 107:4 sets al-Kalbi beside him. Ibn Kathir joins a hadith to Ibn Ka'b's word. Muslim has it from Hudhayfa (RA), that the Prophet ﷺ said: \"Every act of goodness is sadaqa\" (Muslim 1005). It is a general saying, not reported there as an explanation of 107:7. In its Arabic, the word for goodness is ma'ruf, the same word Ibn Ka'b used for al-ma'un.",
            "bn": "মুহাম্মাদ ইবন কা'ব জবাব দেন একটি শব্দে: মা'রূফ, অর্থাৎ সদাচার। তাঁর পাশে কালবীর নামও আছে ১০৭:৪-এর আলোচনায়। ইবন কা'বের কথার সঙ্গে ইবন কাসীর একটি হাদীস জোড়েন। মুসলিমে হুযায়ফা (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: \"প্রতিটি ভালো কাজই সদকা\" (মুসলিম ১০০৫)। কথাটা সাধারণ, সেখানে এটি ১০৭:৭-এর ব্যাখ্যা হিসেবে আসেনি। হাদীসের আরবিতে ভালো কাজের জন্য যে শব্দ, তা মা'রূফ। মাউনের অর্থ বলতে গিয়ে ইবন কা'ব ঠিক এ শব্দটিই ব্যবহার করেছেন।"
          },
          {
            "en": "The two who called it wealth, in the tongue of Quraysh, are named in the reflection on 107:4. For obedience, al-Qurtubi names the scholars of language az-Zajjaj, Abu 'Ubayd and al-Mubarrad: before Islam the word covered everything that held a benefit, little or much, even the axe, the pot and the bucket, and in Islam it came to mean obedience and zakah. He also has al-Akhfash quote an eloquent Bedouin who spoke of a she-camel giving you al-ma'un, that is, yielding to you.",
            "bn": "কুরাইশের ভাষায় মাউন মানে সম্পদ, এ কথা যে দুজন বলেছেন, তাঁদের নাম আছে ১০৭:৪-এর আলোচনায়। আনুগত্যের অর্থে কুরতুবী নাম নেন ভাষাবিদ যাজ্জাজ, আবু উবাইদ ও মুবাররাদের। তাঁদের কথা হলো, ইসলামের আগে শব্দটি বোঝাত উপকারে লাগে এমন সবকিছু, অল্প হোক বা বেশি, এমনকি কুড়াল, হাঁড়ি আর বালতিও। ইসলামে এসে এর অর্থ দাঁড়াল আনুগত্য ও যাকাত। কুরতুবী আখফাশের সূত্রে এক বিশুদ্ধভাষী বেদুইনের কথাও আনেন। তিনি বলেছিলেন উটনীর মাউন দেওয়ার কথা, মানে তার পোষ মানা, বশে আসা।"
          },
          {
            "en": "Al-Qurtubi's twelve views also include water and pasture; water alone, which al-Farra' heard from some Arabs; and whatever it is not lawful to withhold. For that last view he brings a report from 'A'isha (RA), raised to the Prophet ﷺ, which Ibn Majah records (2474), and says himself that there is weakness in its chain, so its words are not given here. Ibn Kathir brings a raised report that defines al-ma'un, and calls it very strange and its attribution to the Prophet ﷺ rejected. The word's meaning is therefore argued here from the Companions, their students and the language.",
            "bn": "কুরতুবীর বারোটি মতের মধ্যে আরও আছে পানি ও ঘাস। আছে শুধু পানি, যা ফাররা কিছু আরবের মুখে শুনেছেন। আর আছে এমন সবকিছু, যা আটকে রাখা হালাল নয়। এই শেষ মতের পক্ষে তিনি আয়েশা (রাঃ)-এর একটি বর্ণনা আনেন, যা নবী ﷺ পর্যন্ত পৌঁছানো, আর যা ইবন মাজাহ সংকলন করেছেন (২৪৭৪)। তিনি নিজেই বলেন, এর সনদে দুর্বলতা আছে। তাই এর কথাগুলো এখানে দেওয়া হলো না। মাউনের অর্থ জানিয়ে নবী ﷺ-এর নামে আসা একটি বর্ণনা ইবন কাসীরও আনেন, আর বলেন সেটি খুবই অদ্ভুত, নবী ﷺ পর্যন্ত এর সম্পর্ক প্রত্যাখ্যাত। তাই এখানে শব্দটির অর্থ খোঁজা হয়েছে সাহাবীদের কথায়, তাঁদের ছাত্রদের কথায়, আর ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Leaves It General",
          "bn": "তাবারী অর্থটা সাধারণই রাখেন"
        },
        "p": [
          {
            "en": "The reflection on 107:4 gives at-Tabari's conclusion: Allah spoke of the withholding in general terms, so it takes in both what people lend and what is due to the needy. He presents this as nearest to what is right in his own judgment, and his way there is worth noticing. In that closing passage he counts no names and weighs no chains. He begins from the sense he gave the word at the start, benefit, and he ends on it: all of this, he says, belongs to the benefits by which people profit from each other. A pot lent and a due paid are, for him, both benefits.",
            "bn": "তাবারীর সিদ্ধান্তটি আছে ১০৭:৪-এর আলোচনায়: আল্লাহ আটকে রাখার কথা বলেছেন সাধারণভাবে, তাই মানুষ পরস্পরকে যা ধার দেয় আর অভাবীদের যা হক, দুটোই এর মধ্যে পড়ে। একে তিনি তাঁর নিজের বিচারে সঠিকের সবচেয়ে কাছের মত বলে পেশ করেন। কোন পথে তিনি সেখানে পৌঁছান, তা খেয়াল করার মতো। শেষের ওই অংশে তিনি নাম গোনেন না, সনদও মাপেন না। শুরু করেন শব্দটির সেই অর্থ দিয়ে, যা তিনি গোড়াতেই বলেছিলেন: উপকার। শেষও করেন সেখানে। তাঁর কথায়, এ সবই সেই উপকার, যা মানুষ একে অন্যের কাছ থেকে পায়। ধার দেওয়া হাঁড়ি আর আদায় করা হক, তাঁর কাছে দুটোই উপকার।"
          },
          {
            "en": "'Ikrima's ranking of the meanings, and Ibn Kathir's praise for it, are told at 107:4. In the wording Ibn Kathir has, the lower end comes down to very small things: the sieve, the bucket and the needle. Ma'arif al-Qur'an keeps the verse to zakah, for a reason the reflection on 107:1 sets out. As-Sa'di speaks of what does no harm to give, whether as a loan or as a gift, the things people customarily give freely. He puts the refusal down to intense greed, and asks: if they withhold these, what of something greater? The positions are the commentators' own, and none is chosen here.",
            "bn": "ইকরিমা অর্থগুলোকে যেভাবে স্তরে সাজান, আর ইবন কাসীর যেভাবে তার প্রশংসা করেন, তা আছে ১০৭:৪-এর আলোচনায়। ইবন কাসীরের আনা ভাষ্যে সবচেয়ে নিচের স্তরটি নেমে আসে খুব ছোট জিনিসে: চালুনি, বালতি ও সুঁই। মাআরিফুল কুরআন আয়াতটিকে যাকাতেই রাখে, তার কারণ আছে ১০৭:১-এর আলোচনায়। সা'দী বলেন এমন জিনিসের কথা, যা দিলে কোনো ক্ষতি নেই, ধার হিসেবে হোক বা উপহার হিসেবে, যা মানুষ সাধারণত খুশিমনে দিয়ে থাকে। না দেওয়ার কারণ হিসেবে তিনি বলেন তাদের তীব্র লোভের কথা। তারপর প্রশ্ন করেন: এগুলোই যদি আটকে রাখে, তবে এর চেয়ে বড় জিনিসের বেলায় কী হবে? মতগুলো তাফসীরকারদের নিজেদের, এখানে কোনোটি বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Closed Hand After Prayer",
          "bn": "নামাযের পরে বন্ধ মুঠি"
        },
        "p": [
          {
            "en": "On any of these readings, the verse sets a closed hand beside a prayer performed for others to see. A prayer on show has its onlookers; a bucket lent over a wall has hardly any. That is a reader's observation, though it stands close to what Zayd ibn Aslam said of zakah. Al-Mawardi, quoted by al-Qurtubi, allows one more possible sense for the word: help that is light to do and that Allah has made weighty. The small favour, on that hearing, is small only in the effort it takes.",
            "bn": "যে মতই নেওয়া হোক, আয়াতটি লোক দেখানো নামাযের পাশে এনে রাখে একটা বন্ধ মুঠি। দেখানো নামাযের দর্শক থাকে। দেয়ালের ওপার থেকে এগিয়ে দেওয়া বালতির দর্শক প্রায় থাকেই না। এ কথা একজন পাঠকের চোখে পড়া কথা, তবে যাকাত নিয়ে যায়দ ইবন আসলাম যা বলেছেন, তার খুব কাছাকাছি। কুরতুবীর উদ্ধৃতিতে মাওয়ারদী শব্দটির আরও একটি সম্ভাব্য অর্থ রাখেন: এমন সাহায্য, যা করতে হালকা, অথচ আল্লাহ যাকে ভারী করেছেন। এ অর্থে ছোট উপকার ছোট কেবল খাটুনির হিসাবে।"
          },
          {
            "en": "The verse describes what the text describes, people whom Ibn Zayd, in at-Tabari, calls the hypocrites, and it licenses nothing against any living person or community. A neighbour who declines to lend has not been named by it, and no one may read the worth of his prayer from his refusal. 107:4 gives 'Ikrima's answer on who earns the woe, and al-Qurtubi's word that some of the rebuke reaches one who has some of the traits. For al-ma'un al-Qurtubi adds a measure: that applies where giving has become a person's duty, while outside a state of need the refusal is ugly as a matter of decency.",
            "bn": "আয়াতটি বর্ণনা করে ঠিক তাদেরই, যাদের কথা পাঠে আছে। তাবারীর বর্ণনায় ইবন যায়দ তাদের বলেন মুনাফিক। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। যে প্রতিবেশী কিছু ধার দিতে রাজি হলো না, আয়াত তার নাম নেয়নি। তার না বলা দেখে তার নামাযের দাম ঠিক করার অধিকারও কারও নেই। দুর্ভোগ কার জন্য, সে ব্যাপারে ইকরিমার জবাব আছে ১০৭:৪-এর আলোচনায়। যার মধ্যে কিছু বৈশিষ্ট্য আছে, তিরস্কারের কিছুটা তার ভাগেও পড়ে, কুরতুবীর এ কথাও সেখানে আছে। মাউনের বেলায় কুরতুবী একটা মাপ যোগ করেন: কথাটা খাটে তখন, যখন দেওয়াটা কারও দায়িত্ব হয়ে দাঁড়ায়। আর ঠেকায় পড়ার অবস্থা না হলে না দেওয়াটা সৌজন্যের বিচারে কুৎসিত।"
          },
          {
            "en": "107:4 tells how as-Sa'di closes the surah with what it urges. When he reaches the small loans, his examples are a vessel, a bucket and a book. The book is not in the older lists quoted above, and it shows how easily such a list can grow in any house. What the verse leaves behind is a modest question, one that can be answered before the day is over: what do I have that would come back to me whole, and who near me needs it and has not liked to ask?",
            "bn": "সা'দী সূরাটি শেষ করেন এর আহ্বানগুলো দিয়ে, সে কথা আছে ১০৭:৪-এর আলোচনায়। ছোটখাটো ধারের প্রসঙ্গে তাঁর উদাহরণ তিনটি: বাসন, বালতি আর বই। উপরের পুরোনো তালিকাগুলোতে বই নেই। এ থেকেই বোঝা যায়, যেকোনো ঘরে তালিকাটা কত সহজে লম্বা হতে পারে। আয়াত শেষে রেখে যায় সাদামাটা একটা প্রশ্ন, যার জবাব আজকের দিন ফুরোনোর আগেই দেওয়া সম্ভব। আমার কাছে এমন কী আছে, যা দিলে অক্ষতই ফিরে আসবে? আর কাছের কার সেটা দরকার, অথচ সংকোচে সে চাইতে পারেনি?"
          }
        ]
      }
    ]
  }
});
