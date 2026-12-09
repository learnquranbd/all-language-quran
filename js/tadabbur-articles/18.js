/**
 * Tadabbur long-form articles — surah 18.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "18:2": {
    "sections": [
      {
        "h": {
          "en": "The Word That Answers",
          "bn": "যে শব্দ জবাব দেয়"
        },
        "p": [
          {
            "en": "Read this verse without the one before it, and its first word floats free. Qayyiman, straight, has nothing to describe. Read the two together and it locks into place. The verse before praised Allah for sending the Book down upon His Servant and putting no crookedness in it. This word completes that sentence. Having said what the Book is not, the Qur'an now says plainly what it is. At-Tabari joins the two as one statement: He sent the Book down upright and straight, with no crookedness in it.",
            "bn": "আগের আয়াতটি বাদ দিয়ে এ আয়াত পড়লে এর প্রথম শব্দটি শূন্যে ভাসে। কায়্যিমান, অর্থাৎ সোজা, তখন কিছুরই বর্ণনা দেয় না। দুটি আয়াত একসঙ্গে পড়ুন, শব্দটি জায়গামতো বসে যায়। আগের আয়াতে আল্লাহর প্রশংসা এসেছে, যিনি তাঁর বান্দার প্রতি কিতাব নাজিল করেছেন আর তাতে কোনো বক্রতা রাখেননি। এই শব্দ সেই বাক্যটি পূর্ণ করে। কিতাব কী নয় তা বলার পর কুরআন এবার স্পষ্ট করে বলে কিতাব কী। তাবারী দুই অংশকে একটি বাক্য হিসেবে জোড়েন: তিনি কিতাব নাজিল করেছেন সোজা ও খাঁটি করে, তাতে কোনো বক্রতা নেই।"
          },
          {
            "en": "The placement matters. Before the surah turns to its warning and its stories, it settles the standing of the Book that carries them. What comes in these opening verses is a warning and a good tiding, and after them the surah moves to correct a grave claim made about Allah. All of it rests on this: the Book that delivers the message is itself without flaw. A crooked measure cannot straighten anything. So the Qur'an fixes the measure first, and only then puts it to use.",
            "bn": "শব্দটা কোথায় বসেছে, সেটাও গুরুত্বপূর্ণ। সতর্কবাণী আর কাহিনিগুলোতে যাওয়ার আগে সূরাটি ঠিক করে দেয়, এসব যে কিতাবে আসছে তার মর্যাদা কী। শুরুর এই আয়াতগুলোতে আছে সতর্কবাণী আর সুসংবাদ। এরপর সূরাটি আল্লাহ সম্পর্কে করা এক গুরুতর দাবি শুধরে দিতে এগোয়। সবকিছুর ভিত্তি একটাই: যে কিতাব বার্তাটা পৌঁছে দিচ্ছে, তা নিজেই নিখুঁত। বাঁকা মাপকাঠি দিয়ে কিছু সোজা করা যায় না। তাই কুরআন আগে মাপকাঠিটা ঠিক করে নেয়, তারপর সেটা কাজে লাগায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Merely Free of Crookedness",
          "bn": "শুধু বক্রতামুক্ত নয়"
        },
        "p": [
          {
            "en": "What does qayyim add, once crookedness has already been denied? The commentators read it as the positive twin of that denial. Ibn Kathir glosses it simply as mustaqim, straight. Al-Baghawi agrees, and adds Ibn Abbas's reading that it means balanced and just. Al-Muyassar spells the same idea out as a Book with no discrepancy and no contradiction in it. To call a thing straight says more than that it is not bent; it says the thing holds a true line of its own.",
            "bn": "বক্রতা তো আগেই নাকচ করা হয়েছে, তাহলে কায়্যিম শব্দটি নতুন কী যোগ করে? তাফসীরকারদের মতে, 'বক্রতা নেই' কথাটার যে ইতিবাচক রূপ, এই শব্দ সেটাই। ইবন কাসীর সোজাসুজি অর্থ করেন মুসতাকীম, অর্থাৎ সোজা। বাগভীও তা-ই বলেন, সঙ্গে ইবন আব্বাসের ব্যাখ্যা আনেন: এর মানে ভারসাম্যপূর্ণ ও ন্যায়নিষ্ঠ। মুয়াসসার একই কথা খুলে বলে: এমন কিতাব, যাতে কোনো গরমিল নেই, কোনো স্ববিরোধ নেই। কোনো কিছুকে সোজা বললে শুধু এটুকু বোঝায় না যে তা বাঁকা নয়। বোঝায়, তার নিজেরই একটা সঠিক রেখা আছে, আর সে তা ধরে আছে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the structure out. The earlier phrase ruled out crookedness in a negative, eliminating form; qayyim then fortifies that same meaning positively, for what is straight can carry no tilt to any side. Al-Qurtubi records ad-Dahhak's fine reading that straight here means straight in wisdom, with no error, no corruption, and no contradiction anywhere in it. The negation cleared the ground; this word builds on it. The Book is not merely innocent of distortion. It is actively, deliberately upright.",
            "bn": "মাআরিফুল কুরআন এই গঠনটা খুলে দেখায়। আগের বাক্যাংশ বক্রতাকে বাদ দিয়েছিল 'না' বলে। কায়্যিম সেই একই অর্থ পাকা করে 'হ্যাঁ' বলে, কারণ যা সোজা, তা কোনো দিকে হেলে থাকতে পারে না। কুরতুবী দাহহাকের একটি সুন্দর ব্যাখ্যা আনেন: এখানে সোজা মানে হিকমতে সোজা, যাতে কোথাও কোনো ভুল নেই, বিকৃতি নেই, স্ববিরোধ নেই। নাকচের কথাটা জমি পরিষ্কার করেছিল, এই শব্দ সেখানে ঘর তোলে। কিতাব শুধু বিকৃতি থেকে মুক্তই নয়। আল্লাহ একে জেনে-বুঝে, ইচ্ছা করেই সোজা করে বানিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Straight, and Steadying Others",
          "bn": "নিজে সোজা, অন্যকেও সোজা রাখে"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes the grammar: qayyiman stands in the accusative as a circumstantial state, describing the Book that was sent down. He cites Qatada that the words run in their plain order, with nothing brought forward or held back, so the sense is: He put no crookedness in it, rather He made it straight. Al-Baghawi carries the same from Qatada and ties it to 4:82: had the Book been from other than Allah, they would have found in it much discrepancy.",
            "bn": "কুরতুবী ব্যাকরণের দিকটা দেখান: কায়্যিমান শব্দটি মানসুব, 'হাল' হিসেবে এসেছে। অর্থাৎ নাজিল হওয়া কিতাব কেমন, সেটা বলছে। তিনি কাতাদার কথা আনেন: শব্দগুলো স্বাভাবিক ক্রমেই আছে, কোনোটা আগে-পিছে সরানো হয়নি। তাই অর্থ দাঁড়ায়: তিনি তাতে কোনো বক্রতা রাখেননি, বরং একে সোজা করেছেন। বাগভীও কাতাদা থেকে একই কথা আনেন এবং একে ৪:৮২ আয়াতের সঙ্গে মেলান: কিতাবটি আল্লাহ ছাড়া অন্য কারও কাছ থেকে এলে তারা এতে অনেক গরমিল পেত।"
          },
          {
            "en": "Two further readings widen the word. Al-Qurtubi and al-Baghawi both report, from al-Farra, that qayyim can mean standing guard over the earlier scriptures and confirming them. And Ma'arif al-Qur'an notes the second sense the root allows: qayyim also names a caretaker or guardian who keeps others upright. On that reading the Book is not only straight in itself; it steadies the people who hold to it, keeping them firm and guarding what is good for them. A straight edge is also a tool for straightening.",
            "bn": "আরও দুটি পাঠ শব্দটির পরিসর বাড়িয়ে দেয়। কুরতুবী ও বাগভী উভয়েই ফাররা থেকে বর্ণনা করেন যে কায়্যিম মানে হতে পারে আগের কিতাবগুলোর উপর পাহারাদার হয়ে দাঁড়ানো ও সেগুলোকে সত্যায়ন করা। আর মাআরিফুল কুরআন ধাতুটির আরেকটি অর্থ ধরিয়ে দেয়: কায়্যিম মানে তত্ত্বাবধায়ক বা অভিভাবকও, যে অন্যদের সোজা রাখে। এই পাঠে কিতাব শুধু নিজে সোজা নয়; যারা একে ধরে থাকে তাদেরও এটি দাঁড় করিয়ে রাখে, তাদের অটল রাখে আর তাদের কল্যাণ হেফাজত করে। সোজা মাপকাঠি নিজেই আবার সোজা করার হাতিয়ার।"
          }
        ]
      },
      {
        "h": {
          "en": "The Warning It Carries",
          "bn": "কিতাবের সতর্কবাণী"
        },
        "p": [
          {
            "en": "Now the verse states the Book's first task: to warn of a severe punishment. At-Tabari explains that the object of the verb is left unspoken and understood, as if it read, to warn you of a punishment; he likens it to 3:175, where Satan frightens you with his allies, the you again left unspoken. Ibn Kathir names who is warned: those who oppose the Messenger, deny him, and refuse to believe. The threat is not vague menace. It is directed, aimed at a settled choice to turn away.",
            "bn": "এবার আয়াত কিতাবের প্রথম কাজের কথা বলে: কঠিন শাস্তির ব্যাপারে সতর্ক করা। তাবারী বলেন, কাকে সতর্ক করা হবে, সেটা এখানে বলা নেই; বোঝা যায় বলেই উহ্য রাখা হয়েছে। কথাটা যেন এমন: তোমাদের শাস্তির ব্যাপারে সতর্ক করার জন্য। তিনি এর তুলনা দেন ৩:১৭৫ আয়াতের সঙ্গে, যেখানে শয়তান তার বন্ধুদের দিয়ে তোমাদের ভয় দেখায়, আর সেখানেও 'তোমাদের' শব্দটি উহ্য। ইবন কাসীর বলে দেন কাদের সতর্ক করা হচ্ছে: যারা রাসূলের বিরোধিতা করে, তাঁকে মিথ্যাবাদী বলে, আর ঈমান আনতে রাজি হয় না। এই হুমকি ঝাপসা ভয় দেখানো নয়। এর নিশানা স্পষ্ট: মুখ ফিরিয়ে নেওয়ার পাকা সিদ্ধান্ত।"
          },
          {
            "en": "At-Tabari gathers the words the early authorities used for this punishment: present chastisement, ruin at hand, overpowering force. Ibn Kathir divides it in time, a punishment hastened in this world and held over for the next. As-Sa'di reads it as covering both, the reckoning of this life and the reckoning of the Hereafter. The Book does not merely mention that danger exists. It sounds the alarm, so that whoever hears has been told before the day the warning speaks of arrives.",
            "bn": "এই শাস্তি বোঝাতে পূর্বসূরিরা যেসব শব্দ ব্যবহার করেছেন, তাবারী সেগুলো একসঙ্গে এনেছেন: নগদ আজাব, সামনে দাঁড়ানো ধ্বংস, দমিয়ে দেওয়া শক্তি। ইবন কাসীর একে সময় দিয়ে ভাগ করেন: কিছু শাস্তি দুনিয়াতেই আগাম আসে, কিছু তোলা থাকে আখিরাতের জন্য। সা'দীর মতে দুটোই এর মধ্যে আছে: এ জীবনের হিসাব, আখিরাতের হিসাবও। কিতাব শুধু জানিয়ে দেয় না যে বিপদ আছে। রীতিমতো বিপদের ঘণ্টা বাজায়, যাতে সতর্কবাণীর সেই দিন আসার আগেই শ্রোতা খবরটা পেয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Punishment from Him",
          "bn": "তাঁরই কাছ থেকে শাস্তি"
        },
        "p": [
          {
            "en": "The verse locates the punishment precisely: from Him, min ladunhu. At-Tabari and al-Qurtubi both gloss the phrase as from Allah, from His very presence. Ibn Kathir draws out why the words matter: none punishes as Allah punishes, and none binds as firmly as He binds. A threat weighs only as much as the one who makes it. To say the punishment comes from Him is to say there is no appeal above Him, no power that can shelter the one He calls to account, and no measure by which His grasp is resisted.",
            "bn": "শাস্তি কোথা থেকে আসবে, আয়াত তা ঠিক করে বলে দেয়: তাঁর কাছ থেকে, মিন লাদুনহু। তাবারী ও কুরতুবী দুজনেই এর অর্থ করেন: আল্লাহর কাছ থেকে, সরাসরি তাঁর পক্ষ থেকে। ইবন কাসীর বুঝিয়ে দেন কথাটা কেন এত ভারী: আল্লাহ যেভাবে শাস্তি দেন, কেউ সেভাবে দিতে পারে না; তিনি যেভাবে বাঁধেন, কেউ সেভাবে বাঁধতে পারে না। হুমকির ওজন নির্ভর করে, হুমকিটা কে দিচ্ছে তার উপর। শাস্তি তাঁর কাছ থেকে আসবে, মানে তাঁর উপরে নালিশ জানানোর কোনো জায়গা নেই। তিনি যাকে জবাবদিহিতে ডাকেন, তাকে আড়াল করার মতো কোনো শক্তি নেই। তাঁর পাকড়াও ঠেকানোর কোনো উপায়ও নেই।"
          },
          {
            "en": "As-Sa'di turns the warning over and finds mercy in it. That Allah frightens His servants away from what would harm and destroy them is itself a kindness. Sa'di reads it beside 39:16, where Allah says of the Fire that by it He frightens His servants, and then calls, O My servants, so fear Me. Setting a heavy penalty on defiance, naming it, and marking the roads that lead to it: this is how a guardian warns those in his care. The alarm is not cruelty; it is being told in time.",
            "bn": "সা'দী সতর্কবাণীটাকে অন্য দিক থেকে দেখেন, আর তার ভেতরে রহমত খুঁজে পান। যা বান্দাদের ক্ষতি করবে, ধ্বংস করবে, তা থেকে আল্লাহ তাদের ভয় দেখিয়ে দূরে রাখেন। এটাই তো দয়া। সা'দী একে ৩৯:১৬ আয়াতের পাশে রেখে পড়েন। সেখানে আল্লাহ জাহান্নামের কথা বলে জানান, এ দিয়ে তিনি তাঁর বান্দাদের ভয় দেখান। তারপর ডাক দেন: হে আমার বান্দারা, আমাকে ভয় করো। নাফরমানির জন্য কঠিন সাজা ঠিক করে রাখা, সাজার কথা খোলাখুলি বলে দেওয়া, আর কোন কোন পথ সেদিকে যায় তা চিনিয়ে দেওয়া: অভিভাবক তাঁর দায়িত্বে থাকা মানুষদের এভাবেই সাবধান করেন। এই সতর্কসংকেত নিষ্ঠুরতা নয়। এ হলো সময় থাকতে জানিয়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Good News for the Faithful",
          "bn": "মু'মিনদের জন্য সুসংবাদ"
        },
        "p": [
          {
            "en": "The verse's second task balances the first: to give good news to the believers who do righteous deeds. At-Tabari reads the believers as those who affirm Allah and His Messenger, and reads their righteous deeds as doing what He commanded and leaving what He forbade. The good news is not offered to belief that stays in the chest alone. Faith is named, and then at once the deed that proves it. Ibn Kathir puts it the same way: those who believe in this Qur'an and confirm their faith with righteous action.",
            "bn": "আয়াতের দ্বিতীয় কাজটি প্রথমটির ভারসাম্য রাখে: যে মু'মিনরা নেক আমল করে তাদের সুসংবাদ দেওয়া। তাবারী মু'মিন বলতে বোঝেন তাদের, যারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মানে, আর তাদের নেক আমল বলতে বোঝেন আল্লাহ যা আদেশ করেছেন তা করা আর যা নিষেধ করেছেন তা ছাড়া। সুসংবাদ সেই ঈমানকে দেওয়া হয় না যা শুধু বুকের ভেতরে থেকে যায়। ঈমানের নাম আসে, আর সঙ্গে সঙ্গে আসে সেই আমল যা তা প্রমাণ করে। ইবন কাসীরও একইভাবে বলেন: যারা এই কুরআনে বিশ্বাস করে আর নেক আমল দিয়ে তাদের ঈমান দৃঢ় করে।"
          },
          {
            "en": "As-Sa'di reads the description closely. The believers here, he says, are those whose faith in Allah, His messengers, and His books has reached completeness, so that it obliges righteous works in them. Those works are the deeds, both obligatory and recommended, that join two things: sincerity toward Allah and following the Messenger. Good news is not, then, a blanket comfort for anyone who calls himself a believer. It is spoken to a faith that has gone to work, and to work done in the way the Book itself lays down.",
            "bn": "সা'দী বর্ণনাটা খুঁটিয়ে পড়েন। তাঁর মতে এখানে মু'মিন তারা, আল্লাহ, তাঁর রাসূলগণ ও তাঁর কিতাবসমূহের উপর যাদের ঈমান পূর্ণতায় পৌঁছেছে, ফলে সেই ঈমান তাদের কাছে নেক আমল দাবি করে। সেই আমল ফরজও হতে পারে, মুস্তাহাবও, তবে তাতে দুটি জিনিস থাকতে হয়: আল্লাহর জন্য ইখলাস আর রাসূলের অনুসরণ। কাজেই নিজেকে মু'মিন বলে দাবি করলেই কেউ এই সুসংবাদের ভাগীদার হয়ে যায় না। সুসংবাদ সেই ঈমানের জন্য, যা আমলে নেমেছে, আর সেই আমলের জন্য, যা কিতাবের দেখানো পথে করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Fair Reward Means",
          "bn": "উত্তম প্রতিফল মানে কী"
        },
        "p": [
          {
            "en": "What is the good reward the believers are promised? The commentators agree: it is Paradise. At-Tabari calls it an abundant recompense, the Garden promised to the God-fearing. Al-Qurtubi and al-Baghawi both name it plainly as the Garden, al-Qurtubi adding that the fair reward is the great recompense that leads there. Ibn Kathir calls it a beautiful reward with Allah. The word rendered fair or good is doing real work here; the promise is not bare survival but a reward described as lovely in itself.",
            "bn": "মু'মিনদের যে উত্তম প্রতিফলের ওয়াদা দেওয়া হয়েছে, তা কী? তাফসীরকারেরা একমত: জান্নাত। তাবারী একে বলেন প্রচুর প্রতিদান, অর্থাৎ মুত্তাকীদের জন্য ওয়াদা করা জান্নাত। কুরতুবী ও বাগভী দুজনেই সোজাসুজি জান্নাতের নাম নেন। কুরতুবী আরও বলেন, উত্তম প্রতিফল হলো সেই মহা প্রতিদান, যা জান্নাতে পৌঁছে দেয়। ইবন কাসীরের ভাষায়, আল্লাহর কাছে এক সুন্দর প্রতিদান। 'উত্তম' শব্দটি এখানে খুব অর্থবহ। ওয়াদাটা শুধু কোনোমতে বেঁচে যাওয়ার নয়; এমন প্রতিদানের, যা নিজেই সুন্দর।"
          },
          {
            "en": "As-Sa'di lingers on that word, hasan, good. To describe the reward as good, he says, shows that nothing in it is spoiled or clouded in any way; were there any flaw or grief mixed into it, its goodness would not be complete. He sets its summit at winning Allah's pleasure and entering the Garden, in which is what no eye has seen, no ear has heard, and no heart has imagined. The reward answers the punishment: the threat is severe without relief, and the promise is good without a shadow.",
            "bn": "সা'দী এই শব্দটিতে একটু থামেন: হাসান, অর্থাৎ উত্তম। তিনি বলেন, প্রতিদানকে উত্তম বলার মানে, এতে কোনোভাবেই কোনো খুঁত বা মলিনতা নেই। সামান্য ত্রুটি বা দুঃখ মিশে থাকলে এর উত্তমতা পূর্ণ হতো না। এর সর্বোচ্চ রূপ তিনি দেখান আল্লাহর সন্তুষ্টি পাওয়া আর জান্নাতে প্রবেশ করায়, যেখানে আছে এমন কিছু, যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো অন্তর কল্পনাও করেনি। প্রতিদান আর শাস্তি মুখোমুখি দাঁড়ায়: হুমকি কঠিন, তাতে কোনো ছাড় নেই; ওয়াদা উত্তম, তাতে কোনো ছায়া নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Halves, One Reader",
          "bn": "দুই দিক, এক পাঠক"
        },
        "p": [
          {
            "en": "Set the two tasks side by side and the shape of the verse appears. The same straight Book warns and cheers, and it speaks both to the same listener. It does not sort the world in advance into those it only frightens and those it only comforts; it lays the severe punishment and the fair reward before every reader and lets each choose which half he is walking toward. As-Sa'di's point returns here: even the warning is an act of care, because it is offered while there is still time to heed it.",
            "bn": "দুটি কাজ পাশাপাশি রাখলেই আয়াতের গড়নটা চোখে পড়ে। একই সোজা কিতাব ভয়ও দেখায়, সুখবরও দেয়, আর দুটোই বলে একই শ্রোতাকে। কিতাব আগে থেকে মানুষকে দুই ভাগ করে রাখে না যে একদলকে শুধু ভয় দেখাবে, আরেক দলকে শুধু সান্ত্বনা দেবে। কঠিন শাস্তি আর উত্তম প্রতিফল, দুটোই সে প্রত্যেক পাঠকের সামনে রাখে। তারপর প্রত্যেকে নিজেই ঠিক করে, সে কোন দিকে হাঁটছে। সা'দীর কথাটা এখানে আবার মনে পড়ে: সতর্কবাণীও যত্নেরই অংশ, কারণ তা আসে এমন সময়ে, যখন শোনার সময় এখনো আছে।"
          },
          {
            "en": "No sound hadith comes down expounding this verse in particular; the commentators read it by its wording and its neighbours, not by a narration. What the collections do preserve, at the surah's head, is the reported virtue of its opening. Muslim records from Abu ad-Darda that the Prophet ﷺ said whoever memorises the first ten verses of Surat al-Kahf will be protected from the Dajjal. That is a merit of the opening ten as a body, of which this verse is one, not a comment on its meaning; it is sound, and it is reported as a virtue rather than as tafsir.",
            "bn": "এই আয়াতটির বিশেষ ব্যাখ্যায় কোনো সহীহ হাদিস বর্ণিত হয়নি। তাফসীরকারেরা আয়াতটি বুঝেছেন এর শব্দ আর আশপাশের আয়াত দেখে, কোনো বর্ণনার ভিত্তিতে নয়। তবে হাদিসের কিতাবগুলোতে সূরার শুরুর অংশের ফজিলতের কথা আছে। মুসলিম আবু দারদা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: যে সূরা কাহাফের প্রথম দশ আয়াত মুখস্থ করবে, সে দাজ্জাল থেকে রক্ষা পাবে। এটা পুরো প্রথম দশ আয়াতের ফজিলত, যার একটি এই আয়াত; এর অর্থের ব্যাখ্যা নয়। হাদিসটি সহীহ, তবে এসেছে ফজিলত হিসেবে, তাফসীর হিসেবে নয়।"
          },
          {
            "en": "So the verse leaves the reader with a straight edge in hand. A true measure is useful only to someone willing to be measured by it. The Book has been made upright on purpose, and one of its offices, on Ma'arif al-Qur'an's reading, is to keep upright those who hold to it. The honest question is not whether the Qur'an is straight but whether I will let it straighten me, or quietly bend its plain warning and its plain promise until they fit the life I had already decided to live.",
            "bn": "তাই আয়াতটি পাঠকের হাতে একটি সোজা মাপকাঠি তুলে দিয়ে যায়। সঠিক মাপকাঠি কাজে লাগে শুধু তারই, যে নিজেকে তা দিয়ে মাপতে রাজি। আল্লাহ কিতাবটিকে জেনে-বুঝেই সোজা করে বানিয়েছেন। আর মাআরিফুল কুরআনের ব্যাখ্যায়, এর একটি কাজ হলো যারা একে আঁকড়ে ধরে, তাদের সোজা রাখা। তাই আসল প্রশ্নটা এ নয় যে কুরআন সোজা কি না। প্রশ্ন হলো, আমি কি কুরআনকে আমাকে সোজা করতে দেব? নাকি এর স্পষ্ট সতর্কবাণী আর স্পষ্ট ওয়াদাকে চুপচাপ বাঁকিয়ে নেব, যতক্ষণ না তা আমার আগে থেকে বেছে রাখা জীবনের সঙ্গে খাপ খায়?"
          }
        ]
      }
    ]
  },
  "18:4": {
    "sections": [
      {
        "h": {
          "en": "A Verb Carried Over",
          "bn": "আগের আয়াতের ক্রিয়া ফিরে এল"
        },
        "p": [
          {
            "en": "Six words make up this verse: wa-yundhira lladhina qalu ttakhadha llahu waladan, and to warn those who said, Allah has taken a son. It does not stand alone, and is not meant to. The and at its head reaches back to 18:2, where the same verb first appeared: li-yundhira ba'san shadidan min ladunhu, to warn of a severe punishment from Him. Between the two come the good news for believers who do righteous deeds and the promise of 18:3 that they will remain in their reward forever. Then the sentence returns to warning, and narrows it.",
            "bn": "আয়াতটি মাত্র ছয়টি শব্দের: ওয়া ইউনযিরাল্লাযীনা কালুত্তাখাযাল্লাহু ওয়ালাদা, আর তাদের সতর্ক করার জন্য যারা বলেছে, আল্লাহ সন্তান গ্রহণ করেছেন। আয়াতটি একা দাঁড়ায় না, দাঁড়ানোর কথাও নয়। শুরুর 'ওয়া', অর্থাৎ 'আর', পাঠককে ফিরিয়ে নেয় ১৮:২ আয়াতে। সেখানেই এই ক্রিয়া প্রথম এসেছিল: লি-ইউনযিরা বা'সান শাদীদাম মিল্লাদুনহু, তাঁর পক্ষ থেকে কঠিন শাস্তি সম্পর্কে সতর্ক করার জন্য। দুই আয়াতের মাঝখানে আছে সৎকর্মশীল মু'মিনদের জন্য সুসংবাদ, আর ১৮:৩ আয়াতের প্রতিশ্রুতি যে তারা সে প্রতিদানে চিরকাল থাকবে। তারপর বাক্যটি আবার সতর্কবাণীতে ফেরে, এবার পরিসর ছোট করে।"
          },
          {
            "en": "Set the two warnings side by side and each supplies what the other leaves out. The first names what is coming, a severe punishment from Allah, but does not say whom it is meant for. The second names the people, those who said Allah has taken a son, but does not name the punishment a second time. A reader who has followed from the surah's first verse already holds both halves. The warning of 18:4 is the warning of 18:2, now given an address.",
            "bn": "দুটি সতর্কবাণী পাশাপাশি রাখলে দেখা যায়, একটিতে যা বাদ আছে, অন্যটি তা পূরণ করে দেয়। প্রথমটি বলে কী আসছে: আল্লাহর পক্ষ থেকে কঠিন শাস্তি। কিন্তু কার জন্য, তা বলে না। দ্বিতীয়টি মানুষগুলোর পরিচয় দেয়, যারা বলেছে আল্লাহ সন্তান গ্রহণ করেছেন। কিন্তু শাস্তির কথা আর দ্বিতীয়বার তোলে না। সূরার প্রথম আয়াত থেকে যিনি মন দিয়ে পড়ে এসেছেন, দুটো অংশই তাঁর হাতে আছে। ১৮:৪ আয়াতের সতর্কবাণী আসলে ১৮:২ আয়াতেরই সতর্কবাণী, এবার তাতে ঠিকানা লেখা হলো।"
          },
          {
            "en": "The claim had been answered just before. Surat al-Isra' closes at 17:111 with the command to praise Allah, who has not taken a son, in the same verb and the same noun: lam yattakhidh waladan. Al-Kahf then opens with praise as well, and within four verses names those who said the opposite. None of the commentaries fetched for this verse draws that link. It is simply the order of the mushaf, offered here as an aid to reading, not as any commentator's claim.",
            "bn": "এই দাবির জবাব এসেছিল ঠিক আগেই। সূরা ইসরা শেষ হয় ১৭:১১১ আয়াতে, যেখানে আদেশ আছে সেই আল্লাহর প্রশংসা করার, যিনি সন্তান গ্রহণ করেননি। সেখানে একই ক্রিয়া, একই বিশেষ্য: লাম ইয়াত্তাখিয ওয়ালাদা। তারপর সূরা কাহফও শুরু হয় প্রশংসা দিয়ে, আর চারটি আয়াতের মধ্যেই সে লোকদের কথা তোলে, যারা উল্টোটা বলেছে। এই আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এ সংযোগ দেখায়নি। এটা কেবল মুসহাফের বিন্যাস। পড়ার সুবিধার জন্য এখানে উল্লেখ করা হলো, কোনো মুফাসসিরের মত হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Open to the Named",
          "bn": "খোলা সতর্কবাণী থেকে নাম ধরে"
        },
        "p": [
          {
            "en": "Al-Qurtubi names the move in one sentence. After listing those who made the claim, he writes: fa-l-indharu fi awwali s-surati 'amm, wa hadha khass fi man qala li-llahi walad. The warning at the opening of the surah is general, and this one is specific to whoever said that Allah has a child. The warning of 18:2 sets no limit on who is meant to hear it. This one lifts a single group out of that open field and identifies it by what it said.",
            "bn": "কুরতুবী এক বাক্যেই ব্যাপারটা ধরিয়ে দেন। দাবিটি কারা করেছিল তা গুনে বলার পর তিনি লেখেন: ফাল-ইনযারু ফী আওয়ালিস সূরাতি 'আম্ম, ওয়া হাযা খাস ফী মান কালা লিল্লাহি ওয়ালাদ। অর্থাৎ সূরার শুরুর সতর্কবাণী সবার জন্য, আর এটি নির্দিষ্ট তাদের জন্য, যারা বলেছে আল্লাহর সন্তান আছে। ১৮:২ আয়াতের সতর্কবাণী কারা শুনবে তার কোনো সীমা টানেনি। এই আয়াত সেই খোলা মাঠ থেকে একটি দলকে আলাদা করে তুলে আনে, আর তাদের চেনায় তাদেরই বলা কথা দিয়ে।"
          },
          {
            "en": "Al-Qurtubi says no more than that, and what follows is a reader's reflection, not his. A general warning is easy to hear as meant for somebody else; a named one is not. Those who said Allah has a child were already inside the first warning, since it left no one out. Now they are addressed a second time, singled out by the very words they used. Of all the matters the surah could have raised at its threshold, the one it chose to name is a sentence about Allah.",
            "bn": "কুরতুবী এর বেশি কিছু বলেন না। এরপর যা বলা হচ্ছে, তা পাঠকের ভাবনা, তাঁর কথা নয়। সবার জন্য দেওয়া সতর্কবাণী শুনে সহজেই মনে হয়, এটা অন্য কারও জন্য। নাম ধরে দেওয়া সতর্কবাণীতে সে সুযোগ থাকে না। যারা বলেছে আল্লাহর সন্তান আছে, তারা প্রথম সতর্কবাণীর ভেতরেই ছিল, কারণ সেটা কাউকে বাদ দেয়নি। এখন তাদের দ্বিতীয়বার ডাকা হলো, আর আলাদা করা হলো তাদের নিজেদের মুখের কথা দিয়েই। সূরার দোরগোড়ায় কত বিষয়ই তোলা যেত। কিন্তু নাম ধরে যেটা তোলা হলো, সেটা আল্লাহ সম্পর্কে একটা বাক্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Sounds the Alarm",
          "bn": "সতর্ক করার দায়িত্ব কার"
        },
        "p": [
          {
            "en": "The verse leaves the one who warns unstated, and two commentators fill the gap in different ways. At-Tabari reads: yuhadhdhiru aydan Muhammadun al-qawma, Muhammad also warns the people who said Allah has taken a child. The word also ties this verse to the warning before it, and the warner is the Messenger ﷺ. Al-Muyassar instead writes wa-yundhira bihi l-mushrikin, and to warn by means of it the polytheists, where it points back to the Book of 18:1. One names the Messenger who speaks; the other, the Book through which the warning comes.",
            "bn": "কে সতর্ক করছেন, আয়াত তা বলে না। দুজন মুফাসসির এই ফাঁকটা দুইভাবে পূরণ করেন। তাবারী পড়েন: ইউহাযযিরু আইদান মুহাম্মাদুনিল কাওমা, অর্থাৎ যারা বলেছে আল্লাহ সন্তান গ্রহণ করেছেন, মুহাম্মাদ ﷺ সেই লোকদেরও সতর্ক করেন। 'আইদান', মানে 'এদেরও', শব্দটি আয়াতটিকে আগের সতর্কবাণীর সঙ্গে বেঁধে দেয়। তাঁর পাঠে সতর্ককারী স্বয়ং রাসূল ﷺ। মুয়াসসার লেখেন অন্যভাবে: ওয়া ইউনযিরা বিহিল মুশরিকীন, আর এর মাধ্যমে মুশরিকদের সতর্ক করার জন্য। এখানে 'এর' বলতে ১৮:১ আয়াতের কিতাব। একজন নাম নেন সেই রাসূলের, যিনি কথা বলেন। অন্যজন নাম নেন সেই কিতাবের, যার মধ্য দিয়ে সতর্কবাণী আসে।"
          },
          {
            "en": "The two readings do not compete. The Book is what is delivered and the Messenger delivers it, and neither commentator denies the other. At-Tabari then supplies what the warning is of, since 18:4 does not repeat it: ba'sa llahi wa 'ajila niqmatihi wa ajila 'adhabihi, Allah's might, His vengeance that comes soon and His punishment that is deferred. His first word, ba's, is the very noun of 18:2, ba'san shadidan. His also and his ba's both bind this verse to the verse that opened the warning.",
            "bn": "দুটি পাঠ পরস্পরের প্রতিদ্বন্দ্বী নয়। কিতাব হলো যা পৌঁছানো হয়, আর রাসূল ﷺ তিনি, যিনি তা পৌঁছে দেন। কোনো মুফাসসির অন্যজনের কথা নাকচ করেননি। এরপর তাবারী জানিয়ে দেন সতর্কবাণীটা কিসের, কারণ ১৮:৪ আয়াত তা আর বলেনি: বা'সাল্লাহি ওয়া 'আজিলা নিকমাতিহী ওয়া আজিলা 'আযাবিহী। অর্থাৎ আল্লাহর পাকড়াও, তাঁর শিগগির আসা প্রতিশোধ, আর পরে আসা শাস্তি। তাঁর প্রথম শব্দ 'বা'স' হুবহু ১৮:২ আয়াতের 'বা'সান শাদীদা'-র বিশেষ্য। 'আইদান' আর 'বা'স', দুটো শব্দই এ আয়াতকে বেঁধে দেয় সেই আয়াতের সঙ্গে, যেখান থেকে সতর্কবাণীর শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "Warned for a Sentence",
          "bn": "একটি বাক্যের জন্য সতর্কবাণী"
        },
        "p": [
          {
            "en": "What is the warning for? At-Tabari's answer is three words long: 'ala qilihim dhalik, for their saying that. The punishment he has just described is tied not to a ritual, nor to some act done against another person, but to a sentence. The verse itself is built the same way. Those warned are identified by a relative clause, alladhina qalu, those who said, and not by a name, a tribe or a place. The only mark the text puts on them is a thing they said.",
            "bn": "সতর্কবাণীটা কিসের জন্য? তাবারীর জবাব তিনটি শব্দের: 'আলা কীলিহিম যালিক, তাদের সেই কথার কারণে। যে শাস্তির বর্ণনা তিনি এইমাত্র দিলেন, তা কোনো আচার-অনুষ্ঠানের সঙ্গে বাঁধা নয়। কারও বিরুদ্ধে করা কোনো কাজের সঙ্গেও নয়। বাঁধা একটা বাক্যের সঙ্গে। আয়াতের গঠনও ঠিক তেমন। যাদের সতর্ক করা হচ্ছে, তাদের চেনানো হয়েছে একটা সম্বন্ধসূচক বাক্যাংশ দিয়ে: আল্লাযীনা কালূ, যারা বলেছে। কোনো নাম, গোত্র বা জায়গা দিয়ে নয়। আয়াত তাদের গায়ে একটাই চিহ্ন দিয়েছে, আর তা হলো তাদের মুখের একটা কথা।"
          },
          {
            "en": "As-Sa'di gives the saying a verdict before he moves on: hadhihi l-maqala sh-shani'a, this hideous saying. He then names what is wrong at its root: lam yaquluha 'an 'ilmin wa la yaqin, they did not say it from knowledge, nor from certainty. That clause leads straight into 18:5, which makes the same charge in the Qur'an's own words and is treated in its own place. Here it is enough to see that as-Sa'di, like at-Tabari, places the offence in what was said, and in its having been said without any ground beneath it.",
            "bn": "সা'দী সামনে এগোনোর আগে কথাটার উপর রায় দিয়ে দেন: হাযিহিল মাকালাতুশ শানী'আহ, এই জঘন্য কথা। তারপর জানান গোড়ায় গলদটা কোথায়: লাম ইয়াকূলূহা 'আন 'ইলমিন ওয়ালা ইয়াকীন, তারা এ কথা বলেনি জ্ঞান থেকে, বলেনি দৃঢ় বিশ্বাস থেকেও। এই বাক্যাংশ সরাসরি নিয়ে যায় ১৮:৫ আয়াতে। সেখানে কুরআন নিজের ভাষায় একই অভিযোগ তোলে, আর তার আলোচনা সেখানেই। এখানে এটুকু দেখাই যথেষ্ট যে, তাবারীর মতো সা'দীও দোষটা খুঁজে পান বলা কথার মধ্যে। আর খুঁজে পান এই ব্যাপারে যে, কথাটার নিচে কোনো ভিত্তিই ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Ishaq Points to Quraysh",
          "bn": "ইবন ইসহাকের ইঙ্গিত কুরাইশের দিকে"
        },
        "p": [
          {
            "en": "Who said it? The earliest answer in these files comes from Ibn Ishaq. At-Tabari carries it with his chain, from Ibn Humayd, from Salamah, from Ibn Ishaq: ya'ni Qurayshan fi qawlihim, innama na'budu l-mala'ikata, wa hunna banatu llah. He means Quraysh, in their saying: we worship only the angels, and they are the daughters of Allah. Ibn Kathir cites Ibn Ishaq for the same point in slightly different words: they are the polytheists of the Arabs, in their saying, we worship the angels, and they are the daughters of Allah.",
            "bn": "কথাটা কারা বলেছিল? এই ফাইলগুলোতে সবচেয়ে পুরোনো জবাব আসে ইবন ইসহাকের কাছ থেকে। তাবারী তা আনেন নিজের সনদে: ইবন হুমাইদ, তিনি সালামা থেকে, তিনি ইবন ইসহাক থেকে। ইবন ইসহাক বলেন: ইয়া'নী কুরাইশান ফী কাওলিহিম, ইন্নামা না'বুদুল মালাইকাতা ওয়া হুন্না বানাতুল্লাহ। অর্থাৎ এখানে কুরাইশের কথা বলা হচ্ছে, তাদের এই উক্তির কারণে: আমরা তো কেবল ফেরেশতাদের ইবাদত করি, আর তারা আল্লাহর কন্যা। ইবন কাসীরও একই কথা ইবন ইসহাকের সূত্রে আনেন, শব্দ একটু আলাদা: এরা আরবের মুশরিকরা, যারা বলত, আমরা ফেরেশতাদের ইবাদত করি, আর তারা আল্লাহর কন্যা।"
          },
          {
            "en": "Two things stand out in this report. The first is the shift between its two wordings: at-Tabari's line from Ibn Ishaq says Quraysh, while Ibn Kathir's says the polytheists of the Arabs, a wider name. The second is what the claim stood beside. In both wordings the saying about daughters comes in one breath with an act of worship: we worship the angels. On this report the claim was not idle talk about God; it was spoken together with the worship it accompanied. 17:40 rebukes the same assigning of daughters among the angels and calls it a grave saying.",
            "bn": "এই বর্ণনায় দুটি বিষয় চোখে পড়ে। প্রথমটি দুই ভাষ্যের পার্থক্য। তাবারীর সনদে ইবন ইসহাকের কথায় আছে কুরাইশ। ইবন কাসীরের ভাষ্যে আছে আরবের মুশরিকরা, যা আরও বড় পরিসরের নাম। দ্বিতীয়টি হলো, দাবিটা কিসের পাশে দাঁড়িয়ে ছিল। দুই ভাষ্যেই কন্যার কথাটা এসেছে ইবাদতের কথার সঙ্গে এক নিঃশ্বাসে: আমরা ফেরেশতাদের ইবাদত করি। এই বর্ণনা অনুযায়ী দাবিটা আল্লাহকে নিয়ে নিছক অলস কথা ছিল না। যে ইবাদত তারা করত, তার সঙ্গেই কথাটা উচ্চারিত হতো। ১৭:৪০ আয়াত ফেরেশতাদের মধ্যে কন্যা সাব্যস্ত করার এই একই দাবির নিন্দা করে, আর একে বলে ভয়ানক কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Claims, One Clause",
          "bn": "তিন দাবি, এক বাক্যাংশ"
        },
        "p": [
          {
            "en": "Other commentators draw the circle wider. At-Tabari's own gloss, before he quotes Ibn Ishaq, already reaches past Quraysh: min mushriki qawmihi wa ghayrihim, from the polytheists of his people and others, without naming the others. Al-Muyassar keeps to one word, al-mushrikin, the polytheists. Al-Qurtubi names three groups: the Jews, who said 'Uzayr is the son of Allah; the Christians, who said the Messiah is the son of Allah; and Quraysh, who said the angels are the daughters of Allah. As-Sa'di likewise names the Jews, the Christians and the polytheists.",
            "bn": "অন্য মুফাসসিররা পরিসরটা আরও বড় করে আঁকেন। ইবন ইসহাকের কথা আনার আগে তাবারীর নিজের ব্যাখ্যাই কুরাইশ ছাড়িয়ে যায়: মিন মুশরিকী কাওমিহী ওয়া গাইরিহিম, তাঁর কওমের মুশরিকরা এবং অন্যরা। এই অন্যরা কারা, তা তিনি বলেন না। মুয়াসসার একটি শব্দেই থামেন: আল-মুশরিকীন, মুশরিকরা। কুরতুবী তিনটি দলের নাম নেন। ইহুদিরা, যারা বলেছিল উযাইর আল্লাহর পুত্র। খ্রিস্টানরা, যারা বলেছিল মাসীহ আল্লাহর পুত্র। আর কুরাইশ, যারা বলেছিল ফেরেশতারা আল্লাহর কন্যা। সা'দীও একইভাবে ইহুদি, খ্রিস্টান ও মুশরিকদের নাম নেন।"
          },
          {
            "en": "So the sources hold two lines. Ibn Ishaq's report, as at-Tabari and Ibn Kathir carry it, points to the Arab polytheists, Quraysh in at-Tabari's line, and to their claim about the angels. Al-Qurtubi and as-Sa'di read the verse as reaching three communities and three claims. Neither side argues against the other in these files, and nothing here settles between them. The verse's wording allows both, because it defines the people warned by a saying, and a saying can be found on more than one tongue.",
            "bn": "তাহলে উৎসগুলোতে দুটি ধারা পাওয়া যায়। তাবারী ও ইবন কাসীর যেভাবে ইবন ইসহাকের বর্ণনা আনেন, তা ইঙ্গিত করে আরবের মুশরিকদের দিকে, তাবারীর ভাষ্যে কুরাইশের দিকে, আর ফেরেশতাদের নিয়ে তাদের দাবির দিকে। কুরতুবী ও সা'দী আয়াতটিকে পড়েন তিনটি সম্প্রদায় আর তিনটি দাবি পর্যন্ত বিস্তৃত করে। এই ফাইলগুলোতে কোনো পক্ষই অন্য পক্ষের বিরুদ্ধে যুক্তি দেয়নি। এখানেও কোনো মীমাংসা টানা হচ্ছে না। আয়াতের শব্দচয়ন দুটোরই সুযোগ রাখে। কারণ আয়াত সতর্ক করা মানুষদের চেনায় একটা কথা দিয়ে, আর একই কথা একাধিক মুখে পাওয়া যেতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Son or Daughter, One Noun",
          "bn": "পুত্র হোক বা কন্যা, শব্দ একটাই"
        },
        "p": [
          {
            "en": "The noun in the verse is walad. The translation printed with this verse renders it a son, and Ibn Kathir's English abridgement renders it a child. The commentators' own usage shows why the second rendering also fits. Ibn Ishaq applies the verse to people who spoke of daughters. Al-Qurtubi, in a single sentence, applies it both to those who spoke of a son, 'Uzayr or the Messiah, and to those who spoke of daughters. Whatever the offspring claimed, son or daughter, the commentators place it under the single word walad.",
            "bn": "আয়াতের বিশেষ্যটি হলো ওয়ালাদ। এ আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদে এর অর্থ পুত্র, আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে সন্তান। দ্বিতীয় অর্থটাও যে খাটে, তা মুফাসসিরদের নিজেদের প্রয়োগেই দেখা যায়। ইবন ইসহাক আয়াতটিকে প্রয়োগ করেন তাদের উপর, যারা কন্যার কথা বলত। কুরতুবী এক বাক্যেই একে প্রয়োগ করেন দুই পক্ষের উপর: যারা পুত্রের কথা বলেছিল, উযাইর বা মাসীহ, আর যারা কন্যার কথা বলেছিল। দাবি করা সন্তান পুত্র হোক বা কন্যা, মুফাসসিররা সবটাই রাখেন ওয়ালাদ শব্দটির নিচে।"
          },
          {
            "en": "The same claim is answered elsewhere at greater length. In 19:88 to 19:92, those who say the Most Merciful has taken a son are told they have brought forth an atrocious thing, one at which the heavens almost rupture, and that it is not fitting for the Most Merciful to take a son. Those verses are cited here only for their parallel wording; their own commentary belongs to them. Al-Kahf, by contrast, gives the claim six words and a warning, and then lets 18:5 answer it.",
            "bn": "অন্য জায়গায় একই দাবির জবাব এসেছে আরও বিস্তারে। ১৯:৮৮ থেকে ১৯:৯২ আয়াতে যারা বলে দয়াময় সন্তান গ্রহণ করেছেন, তাদের বলা হয়েছে, তোমরা এক ভয়ানক বিষয়ের অবতারণা করেছ, যাতে আকাশ ফেটে পড়ার উপক্রম হয়। সেখানে এ কথাও আছে যে, সন্তান গ্রহণ করা দয়াময়ের মর্যাদার সঙ্গে মানায় না। আয়াতগুলো এখানে আনা হলো শুধু শব্দের মিলের জন্য। ওগুলোর ব্যাখ্যা ওগুলোর নিজের জায়গায়। সূরা কাহফ, তার বিপরীতে, দাবিটাকে দেয় ছয়টি শব্দ আর একটি সতর্কবাণী। জবাবের ভার ছেড়ে দেয় ১৮:৫ আয়াতের হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Hadith Here, No Licence",
          "bn": "কোনো বর্ণনা নেই, অনুমতিও নেই"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. The reports in the grouped English files, on the virtues of the surah's opening and on the questions Quraysh put to the Prophet ﷺ before it came down, concern the surah as a whole and are taken up at 18:5 and at 18:23 and 18:24. Al-Baghawi's entry here gives the words of the verse and nothing more. This verse is read from its wording, from its neighbours, and from the brief glosses gathered above.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি। দলবদ্ধ ইংরেজি ফাইলগুলোতে যেসব বর্ণনা আছে, তা সূরার শুরুর অংশের ফযীলত নিয়ে, আর সূরাটি নাযিলের আগে কুরাইশ নবী ﷺ-কে যেসব প্রশ্ন করেছিল তা নিয়ে। সেগুলো পুরো সূরা সম্পর্কে, আর তার আলোচনা আছে ১৮:৫ আয়াতে এবং ১৮:২৩ ও ১৮:২৪ আয়াতে। বাগাভী এখানে আয়াতের শব্দগুলো উল্লেখ করেই থেমে গেছেন। তাই এ আয়াত পড়তে হয় তার শব্দ দিয়ে, তার পাশের আয়াতগুলো দিয়ে, আর ওপরে জড়ো করা সংক্ষিপ্ত ব্যাখ্যাগুলো দিয়ে।"
          },
          {
            "en": "This needs saying plainly. The verse warns those who said that Allah has taken a son, and the commentators name the speakers: Quraysh, and in al-Qurtubi and as-Sa'di also Jews and Christians. The verse condemns a saying. It labels no living person or community, and gives no licence to insult, harm or wrong anyone, Jewish, Christian or of any other faith, on its basis. What it carries is a warning, delivered by the Messenger ﷺ in at-Tabari's reading and by means of the Book in al-Muyassar's. A warning is speech addressed to someone, not a hand raised against him.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সতর্ক করে তাদের, যারা বলেছে আল্লাহ সন্তান গ্রহণ করেছেন। মুফাসসিররা বক্তাদের নামও নেন: কুরাইশ, আর কুরতুবী ও সা'দীর কাছে ইহুদি ও খ্রিস্টানরাও। আয়াতটি নিন্দা করে একটি কথার। আজকের কোনো মানুষ বা সম্প্রদায়ের গায়ে এটি কোনো তকমা লাগায় না। ইহুদি, খ্রিস্টান বা অন্য যেকোনো ধর্মের কাউকে এর ভিত্তিতে অপমান করা, ক্ষতি করা বা তার প্রতি অন্যায় করার কোনো অনুমতি এ আয়াত দেয় না। এর ভেতরে আছে শুধু সতর্কবাণী। তাবারীর পাঠে তা পৌঁছে দেন রাসূল ﷺ, মুয়াসসারের পাঠে তা আসে কিতাবের মাধ্যমে। সতর্কবাণী হলো কাউকে উদ্দেশ করে বলা কথা, কারও দিকে তোলা হাত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Before Speaking of Him",
          "bn": "তাঁর সম্পর্কে বলার আগে"
        },
        "p": [
          {
            "en": "The surah could have opened its particular warnings with a crime of the hand. It opens instead with a sentence. Those warned in 18:4 are known only by what they said about Allah, and the commentators, whatever else they differ on, all identify them by that saying. At-Tabari ties the punishment to it; as-Sa'di calls it hideous and groundless; al-Qurtubi calls this warning the particular one after the general. Words about God are not small talk. They are the first thing this surah names and holds to account.",
            "bn": "সূরাটি চাইলে তার নির্দিষ্ট সতর্কবাণী শুরু করতে পারত হাতের কোনো অপরাধ দিয়ে। শুরু করল একটা বাক্য দিয়ে। ১৮:৪ আয়াতে যাদের সতর্ক করা হলো, তাদের চেনা যায় শুধু আল্লাহ সম্পর্কে তাদের কথা দিয়ে। মুফাসসিররা অন্য বিষয়ে যত মতভেদই করুন, তাদের সবাই এদের চেনান ওই কথা দিয়েই। তাবারী শাস্তিকে বাঁধেন সেই কথার সঙ্গে। সা'দী একে বলেন জঘন্য আর ভিত্তিহীন। কুরতুবী বলেন, সাধারণ সতর্কবাণীর পর এটিই নির্দিষ্টটি। আল্লাহ সম্পর্কে কথা হালকা আলাপ নয়। এ সূরা সবার আগে নাম ধরে যার হিসাব নেয়, তা এই কথাই।"
          },
          {
            "en": "The lesson for a believer does not stop at other people's claims. Every believer speaks about Allah: about what He wants, what He would never do, whom He favours. A warning that singles out one false sentence about Him should make every sentence about Him slower and more careful, checked against what He has said of Himself. And a warning, by its nature, comes first. It reaches the speaker while the words can still be taken back, and that timing is part of its mercy.",
            "bn": "মু'মিনের শিক্ষা অন্যদের দাবিতে গিয়েই থেমে যায় না। প্রত্যেক মু'মিনই আল্লাহকে নিয়ে কথা বলেন। তিনি কী চান, কী কখনো করবেন না, কাকে বেশি ভালোবাসেন। যে সতর্কবাণী তাঁর সম্পর্কে একটি মিথ্যা বাক্যকে আলাদা করে ধরে, তা আমাদের প্রতিটি বাক্যকেই ধীর আর সাবধানী করে দেওয়ার কথা। প্রতিটি কথা মিলিয়ে নেওয়ার কথা তিনি নিজের সম্পর্কে যা বলেছেন তার সঙ্গে। আর সতর্কবাণীর স্বভাবই হলো আগে আসা। কথা ফিরিয়ে নেওয়ার সময় থাকতেই তা বক্তার কাছে পৌঁছে যায়। সময়ের এই হিসাবটুকুও তার রহমতের অংশ।"
          }
        ]
      }
    ]
  },
  "18:5": {
    "sections": [
      {
        "h": {
          "en": "The Claim Answered at Once",
          "bn": "দাবির জবাব সঙ্গে সঙ্গে"
        },
        "p": [
          {
            "en": "Surat al-Kahf opens with praise for the Book sent down without crookedness, to warn of a severe punishment and to give good news to the believers (18:1 to 18:3). Then 18:4 names one group to be warned in particular: those who said, Allah has taken a son. Al-Qurtubi draws the line between the two: the warning at the start of the surah is general, and this one is specific to whoever said that Allah has a child. Verse 18:5 follows without a pause and answers what they said.",
            "bn": "সূরা কাহফ শুরু হয় সেই কিতাবের প্রশংসা দিয়ে, যাতে কোনো বক্রতা রাখা হয়নি। উদ্দেশ্য কঠিন শাস্তির ব্যাপারে সতর্ক করা আর মু'মিনদের সুসংবাদ দেওয়া (১৮:১ থেকে ১৮:৩)। এরপর ১৮:৪ আয়াত আলাদা করে একটি দলের নাম নেয়, যাদের সতর্ক করতে হবে: যারা বলে, আল্লাহ পুত্র গ্রহণ করেছেন। কুরতুবী দুইয়ের পার্থক্য দেখান। সূরার শুরুর সতর্কবাণী সবার জন্য, আর এটি কেবল তাদের জন্য, যারা বলে আল্লাহর সন্তান আছে। ১৮:৫ আয়াত কোনো বিরতি ছাড়াই এসে তাদের কথার জবাব দেয়।"
          },
          {
            "en": "Ma lahum bihi min 'ilmin wa la li-aba'ihim: they have no knowledge of it, nor had their fathers. Kaburat kalimatan takhruju min afwahihim: grave is the word that comes out of their mouths. In yaquluna illa kadhiba: they say nothing but a lie. Each of the three clauses takes something more away from the claim. The next verse, 18:6, turns to the Prophet ﷺ, who might destroy himself with grief over them if they do not believe.",
            "bn": "মা লাহুম বিহি মিন ইলমিন ওয়া লা লি-আবাইহিম: এ বিষয়ে তাদের কোনো জ্ঞান নেই, তাদের পিতৃপুরুষদেরও ছিল না। কাবুরাত কালিমাতান তাখরুজু মিন আফওয়াহিহিম: তাদের মুখ থেকে যে কথা বের হয়, তা বড় সাংঘাতিক। ইন ইয়াকূলূনা ইল্লা কাযিবা: তারা মিথ্যা ছাড়া কিছুই বলে না। তিনটি বাক্যাংশের প্রতিটি দাবিটা থেকে আরও কিছু কেড়ে নেয়। পরের আয়াত ১৮:৬ ফিরে তাকায় নবী ﷺ-এর দিকে। তারা ঈমান না আনলে দুঃখে তিনি যেন নিজেকে শেষ করে দেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Of the Saying, or of Him",
          "bn": "কথাটির জ্ঞান, নাকি তাঁর"
        },
        "p": [
          {
            "en": "The first clause turns on one small pronoun: bihi, of it. At-Tabari takes it to refer to Allah. The ha in bihi, he says, comes from the mention of Allah, and the sense is that those who say this have no knowledge of Allah, no knowledge that it cannot be that He has a child. Their ignorance of Allah and of His greatness is what led them to say it. On this reading the fault lies in the speakers' ignorance of the One they speak about.",
            "bn": "প্রথম বাক্যাংশটি ঘুরছে ছোট্ট একটি সর্বনামকে ঘিরে: বিহি, এ বিষয়ে। তাবারী এটিকে আল্লাহর দিকে ফেরান। তাঁর কথায়, বিহি-র 'হা' এসেছে আল্লাহর উল্লেখ থেকে। অর্থ দাঁড়ায়: যারা এ কথা বলে, আল্লাহ সম্পর্কে তাদের কোনো জ্ঞান নেই। তাঁর যে সন্তান থাকতে পারে না, সেটুকুও তারা জানে না। আল্লাহ ও তাঁর মহত্ত্ব সম্পর্কে অজ্ঞতাই তাদের দিয়ে কথাটা বলিয়েছে। এ পাঠে দোষটা হলো, যাঁর সম্পর্কে তারা কথা বলছে, তাঁকেই তারা চেনে না।"
          },
          {
            "en": "Others take the pronoun to refer to the claim. Ibn Kathir glosses it as this saying which they fabricated and invented. Al-Qurtubi reads: they have no knowledge of that saying, because they are imitators who said it without evidence, and he notes that the min before 'ilm is a connective particle. The Muyassar puts it as nothing of knowledge behind what they claim for Allah, the taking of a child. Al-Baghawi, without naming the referent, says only that they said it out of ignorance, not out of knowledge.",
            "bn": "অন্যরা সর্বনামটিকে দাবির দিকে ফেরান। ইবন কাসীরের ব্যাখ্যায় অর্থ হলো: তাদের বানানো ও রটানো এই কথা সম্পর্কে। কুরতুবী পড়েন: সেই কথা সম্পর্কে তাদের কোনো জ্ঞান নেই, কারণ তারা অন্ধ অনুসারী, প্রমাণ ছাড়াই কথাটা বলেছে। তিনি এটাও জানান, 'ইলম'-এর আগের 'মিন' একটি সংযোজক অব্যয়। মুয়াসসারের ভাষায়, আল্লাহর সন্তান গ্রহণের যে দাবি তারা করে, তার পেছনে জ্ঞানের কিছুই নেই। বাগাভী সর্বনামটি কার দিকে, তা বলেন না। তিনি শুধু বলেন, কথাটা তারা বলেছে অজ্ঞতা থেকে, জ্ঞান থেকে নয়।"
          },
          {
            "en": "The two readings reach the same conclusion, that the claim rests on no knowledge, but they place the gap differently. For at-Tabari it is ignorance of who Allah is, of a greatness that leaves no room for a child. For Ibn Kathir and al-Qurtubi it is a statement made without evidence. Neither argues against the other here, and a reader can hold both together.",
            "bn": "দুই পাঠ একই সিদ্ধান্তে পৌঁছায়: দাবিটির পেছনে কোনো জ্ঞান নেই। তবে ফাঁকটা তারা দেখান দুই জায়গায়। তাবারীর কাছে এটা আল্লাহকে না চেনার অজ্ঞতা, এমন মহত্ত্বকে না জানা, যেখানে সন্তানের কোনো জায়গা নেই। ইবন কাসীর ও কুরতুবীর কাছে এটা প্রমাণ ছাড়া বলা একটি কথা। এখানে কেউ অন্যজনের বিরুদ্ধে যুক্তি দেননি, আর পাঠক দুটো পাঠই একসঙ্গে মনে রাখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Inherited, Never Known",
          "bn": "উত্তরাধিকার, জ্ঞান নয়"
        },
        "p": [
          {
            "en": "Wa la li-aba'ihim: nor their fathers. Ibn Kathir and al-Qurtubi both gloss the fathers as their aslaf, the forebears who went before. At-Tabari keeps to his reading of the pronoun: their forebears, who passed away before them on the same way they follow today, had no knowledge of Allah and His greatness either. The Muyassar and as-Sa'di add one word that explains why the fathers are mentioned at all. They are the forebears whom these people imitated, and as-Sa'di adds, whom they followed.",
            "bn": "ওয়া লা লি-আবাইহিম: তাদের পিতৃপুরুষদেরও না। ইবন কাসীর ও কুরতুবী দুজনেই পিতৃপুরুষ বলতে বোঝান আসলাফ, অর্থাৎ যারা আগে চলে গেছে। তাবারী সর্বনামের ব্যাপারে নিজের পাঠেই থাকেন। আজ এরা যে পথে আছে, সেই একই পথে থেকে যে পূর্বপুরুষেরা এদের আগে মারা গেছে, আল্লাহ ও তাঁর মহত্ত্ব সম্পর্কে তাদেরও কোনো জ্ঞান ছিল না। পিতৃপুরুষের কথা আদৌ কেন এল, মুয়াসসার ও সা'দী একটি শব্দে তা বুঝিয়ে দেন। এরা সেই পূর্বপুরুষদের অন্ধ অনুকরণ করেছে। সা'দী যোগ করেন, তাদের পেছনে পেছনে চলেছে।"
          },
          {
            "en": "As-Sa'di then says what such a chain does rest on: they follow nothing but conjecture and what the souls desire. Those words are the wording of 53:23, a verse that also speaks of names coined by you and your fathers. Al-Qurtubi's term for the speakers is muqallida, imitators who said it without evidence. A claim repeated for generations is still only as strong as its first speaker's knowledge, and here, the verse says, that knowledge was nothing.",
            "bn": "এমন ধারাবাহিকতা আসলে কিসের উপর দাঁড়িয়ে, সা'দী তা-ও বলে দেন: তারা অনুমান আর মনের খেয়ালখুশি ছাড়া কিছুরই অনুসরণ করে না। কথাগুলো হুবহু ৫৩:২৩ আয়াতের ভাষা, আর সেখানেও আছে এমন কিছু নামের কথা, যা তোমরা ও তোমাদের বাপ-দাদারা রেখেছ। কুরতুবী বক্তাদের বলেন মুকাল্লিদা, অর্থাৎ অন্ধ অনুসারী, যারা প্রমাণ ছাড়াই কথাটা বলেছে। প্রজন্মের পর প্রজন্ম কোনো দাবি চলে এলেও তার জোর ততটুকুই, প্রথম বক্তার জ্ঞান যতটুকু ছিল। আর আয়াত বলছে, এখানে সে জ্ঞান ছিল শূন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "The Speakers, Narrow and Wide",
          "bn": "দাবিদার কারা: সংকীর্ণ ও বিস্তৃত পাঠ"
        },
        "p": [
          {
            "en": "The verse itself names no one. The commentators do, mostly on 18:4. Ibn Ishaq, whom at-Tabari quotes with his chain and Ibn Kathir also cites, says these were Quraysh, in Ibn Kathir's wording the polytheists of the Arabs, who said: we worship the angels, and they are the daughters of Allah. At-Tabari, on 18:5, glosses the grave word the same way. On 18:4 he puts it a little wider: the polytheists of the Prophet's own people and others.",
            "bn": "আয়াত নিজে কারও নাম নেয় না, নাম নেন তাফসীরকারেরা, বেশিরভাগই ১৮:৪ আয়াতের আলোচনায়। ইবন ইসহাকের কথা তাবারী নিজের সনদে আনেন, ইবন কাসীরও উল্লেখ করেন। তাঁর মতে এরা কুরাইশ, ইবন কাসীরের ভাষায় আরবের মুশরিকরা। তারা বলত: আমরা ফেরেশতাদের ইবাদত করি, আর তারা আল্লাহর কন্যা। ১৮:৫ আয়াতে তাবারী সেই সাংঘাতিক কথার ব্যাখ্যা দেন একইভাবে। ১৮:৪ আয়াতে তিনি পরিধিটা একটু বাড়ান: নবী ﷺ-এর নিজের কওমের মুশরিকরা এবং অন্যরাও।"
          },
          {
            "en": "Al-Qurtubi names three groups: the Jews, who said 'Uzayr is the son of Allah; the Christians, who said the Messiah is the son of Allah; and Quraysh, who said the angels are the daughters of Allah. As-Sa'di likewise names the Jews, the Christians and the polytheists, none of whom, he says, said it from knowledge or certainty. The report from Ibn Ishaq points to the Prophet's own people; al-Qurtubi and as-Sa'di read the warning more widely. Both lines stand in the sources.",
            "bn": "কুরতুবী তিনটি দলের নাম নেন। ইহুদিরা, যারা বলেছিল উযাইর আল্লাহর পুত্র। খ্রিস্টানরা, যারা বলেছিল মাসীহ আল্লাহর পুত্র। আর কুরাইশ, যারা বলেছিল ফেরেশতারা আল্লাহর কন্যা। সা'দীও একইভাবে ইহুদি, খ্রিস্টান ও মুশরিকদের নাম নেন। তাঁর কথায়, তাদের কেউই কথাটা জ্ঞান বা দৃঢ় বিশ্বাস থেকে বলেনি। ইবন ইসহাকের বর্ণনা ইঙ্গিত করে নবী ﷺ-এর নিজের কওমের দিকে, আর কুরতুবী ও সা'দী সতর্কবাণীটিকে পড়েন আরও বিস্তৃতভাবে। দুটো ধারাই উৎসে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Kalimatan Is Parsed",
          "bn": "কালিমাতান শব্দের ব্যাকরণ"
        },
        "p": [
          {
            "en": "Kaburat means it grew great; al-Qurtubi notes that kabura is said of a thing when it becomes great, and al-Baghawi and the Muyassar gloss it as 'azumat, it grew grave. The puzzle is the accusative kalimatan. Ibn Kathir and al-Baghawi call it tamyiz, a specification, and Ibn Kathir supplies the implied sense: this word of theirs is grave as a word. At-Tabari explains the same reading with ni'ma rajulan 'Amr, how fine a man is 'Amr. Al-Qurtubi calls it bayan, clarification. Al-Baghawi also reports a view that a min was dropped: grave, as a word.",
            "bn": "কাবুরাত মানে বড় হয়ে গেল। কুরতুবী জানান, কোনো কিছু বিরাট হয়ে উঠলে বলা হয় কাবুরা। বাগাভী ও মুয়াসসার অর্থ করেন 'আযুমাত, অর্থাৎ গুরুতর হলো। জটিলতা যবর-যুক্ত কালিমাতান শব্দে। ইবন কাসীর ও বাগাভী একে বলেন তাময়ীয, অর্থাৎ নির্দিষ্টকারী। ইবন কাসীর ভেতরের অর্থটাও খুলে দেন: তাদের এই কথাটি কথা হিসেবে বড় সাংঘাতিক। তাবারী একই পাঠ বোঝান 'নি'মা রাজুলান আমর' দিয়ে, যার অর্থ আমর কত চমৎকার মানুষ। কুরতুবী একে বলেন বায়ান, অর্থাৎ ব্যাখ্যা। বাগাভী এমন একটি মতও আনেন যে, এখানে একটি 'মিন' উহ্য আছে।"
          },
          {
            "en": "A second view treats the phrase as an exclamation. Ibn Kathir attributes it to some of the Basrans: how grave a word is their word, as one says akrim bi-Zaydin rajulan, how noble a man is Zayd! At-Tabari reports a Basran grammarian who read it as akbir biha kalimatan, how great a word it is, comparing wa sa'at murtafaqa, how evil a resting place, at the close of 18:29. Either way, the word is held up for the listener to see how grave it is.",
            "bn": "দ্বিতীয় একটি মত বাক্যাংশটিকে বিস্ময়সূচক ধরে। ইবন কাসীর মতটি বসরার কিছু ব্যাকরণবিদের বলে উল্লেখ করেন: তাদের কথাটা কথা হিসেবে কী সাংঘাতিক! যেমন বলা হয় 'আকরিম বি-যাইদিন রাজুলা', যায়দ মানুষ হিসেবে কত মহৎ! তাবারী বসরার এক ব্যাকরণবিদের কথা আনেন, যিনি পড়েছেন 'আকবির বিহা কালিমাতান', কত বড় এক কথা! তিনি তুলনা টানেন ১৮:২৯ আয়াতের শেষের 'ওয়া সাআত মুরতাফাকা' দিয়ে, কত নিকৃষ্ট বিশ্রামস্থল। যে ব্যাখ্যাই ধরা হোক, কথাটাকে শ্রোতার সামনে তুলে ধরা হচ্ছে, যেন সে দেখে কত সাংঘাতিক।"
          },
          {
            "en": "There is also a reading in the nominative, kaburat kalimatun: a word has grown great. Al-Qurtubi names its readers as al-Hasan, Mujahid, Yahya ibn Ya'mar and Ibn Abi Ishaq; at-Tabari and Ibn Kathir attribute it only to some readers of Makkah. On this reading, al-Qurtubi and at-Tabari note, nothing is implied: the word itself is the subject. At-Tabari holds that the correct reading is the accusative, because the authoritative readers agree on it. Ibn Kathir says the meaning on the majority reading is clearer, since it is a condemnation of their saying and a magnifying of their slander.",
            "bn": "পেশ-যুক্ত একটি পাঠও আছে: কাবুরাত কালিমাতুন, একটি কথা বড় হয়ে উঠেছে। কুরতুবী এর পাঠকারীদের নাম দেন হাসান, মুজাহিদ, ইয়াহইয়া ইবন ইয়া'মার ও ইবন আবী ইসহাক। তাবারী ও ইবন কাসীর এটি শুধু মক্কার কিছু ক্বারীর বলে উল্লেখ করেন। কুরতুবী ও তাবারী বলেন, এ পাঠে কিছুই উহ্য নেই, কথাটি নিজেই কর্তা। তাবারীর মতে সঠিক পাঠ যবর-যুক্তটি, কারণ নির্ভরযোগ্য ক্বারীরা এতে একমত। ইবন কাসীর বলেন, অধিকাংশের পাঠে অর্থ বেশি স্পষ্ট। কারণ এখানে তাদের কথাকে জঘন্য বলে দেখানো হচ্ছে, তাদের মিথ্যা অপবাদের গুরুত্ব তুলে ধরা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Behind It but Mouths",
          "bn": "পেছনে শুধু মুখ"
        },
        "p": [
          {
            "en": "Takhruju min afwahihim: that comes out of their mouths. Al-Qurtubi notes only that the clause describes the word, and al-Baghawi glosses it as what appears from their mouths. Ibn Kathir draws out why the mouths are mentioned. The word has no support other than their saying it, and they have no evidence for it except their own lying and fabrication. A claim usually points to something beyond the speaker: a text, a witness, a proof. This one points back to the mouth that spoke it, and nowhere else.",
            "bn": "তাখরুজু মিন আফওয়াহিহিম: যা তাদের মুখ থেকে বের হয়। কুরতুবী শুধু এটুকু জানান যে বাক্যাংশটি কথাটির বিশেষণ। বাগাভী অর্থ করেন, যা তাদের মুখ থেকে প্রকাশ পায়। মুখের উল্লেখ কেন, ইবন কাসীর তা খুলে বলেন। কথাটির পেছনে তাদের মুখে বলা ছাড়া আর কোনো ভিত্তি নেই। নিজেদের মিথ্যা আর বানোয়াট ছাড়া এর পক্ষে কোনো দলিলও তাদের হাতে নেই। সাধারণত একটি দাবি বক্তার বাইরের কিছুর দিকে ইঙ্গিত করে: কোনো লেখা, কোনো সাক্ষী, কোনো প্রমাণ। এ দাবি ইঙ্গিত করে শুধু সেই মুখের দিকে, যেখান থেকে তা বের হয়েছে।"
          },
          {
            "en": "As-Sa'di explains kaburat as more than size: its ugliness grew great and its punishment grew severe. Then he asks what could be uglier than describing Allah as taking a child, a claim that implies a deficiency in Him and others sharing in what belongs to lordship and divinity alone, and that is a lie against Him. On his reading the claim is grave for what it says about Allah, not only for the lack of proof behind it. The warning in 18:4 and the gravity in 18:5 are two sides of one judgement.",
            "bn": "সা'দীর কাছে কাবুরাত শুধু আকারের কথা নয়। এর জঘন্যতা বিরাট হয়েছে, আর এর শাস্তিও কঠিন হয়েছে। তারপর তিনি প্রশ্ন রাখেন: আল্লাহ সন্তান গ্রহণ করেছেন বলার চেয়ে জঘন্য আর কী হতে পারে? এ দাবি তাঁর মধ্যে ঘাটতি থাকার কথা বোঝায়। বোঝায় যে রুবুবিয়্যাত ও উলুহিয়্যাতের একান্ত বৈশিষ্ট্যে অন্যরাও তাঁর শরিক। আর এটা তাঁর নামে মিথ্যা। সা'দীর পাঠে দাবিটি গুরুতর শুধু প্রমাণের অভাবে নয়, বরং আল্লাহ সম্পর্কে যা বলে, সে কারণেও। ১৮:৪ আয়াতের সতর্কবাণী আর ১৮:৫ আয়াতের গুরুত্ব একই রায়ের দুই দিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Steps, Each Lower",
          "bn": "তিন ধাপ, প্রতিটি আরও নিচে"
        },
        "p": [
          {
            "en": "In yaquluna illa kadhiba: they say nothing but a lie. At-Tabari spells it out: in that saying of theirs they say nothing but a lie and a fabrication they invented against Allah. As-Sa'di calls it a pure lie with nothing of truth in it, and quotes fa-man azlamu mimmani ftara 'ala llahi kadhiba, then who is more unjust than whoever invents a lie against Allah? The youths of the cave will say exactly that about their own people in 18:15.",
            "bn": "ইন ইয়াকূলূনা ইল্লা কাযিবা: তারা মিথ্যা ছাড়া কিছুই বলে না। তাবারী খুলে বলেন: তাদের এ কথায় আছে শুধু মিথ্যা, আর আল্লাহর নামে বানানো অপবাদ। সা'দী একে বলেন নিখাদ মিথ্যা, যাতে সত্যের লেশমাত্র নেই। তিনি উদ্ধৃত করেন 'ফা-মান আযলামু মিম্মানিফতারা আলাল্লাহি কাযিবা': যে আল্লাহর নামে মিথ্যা বানায়, তার চেয়ে বড় জালিম আর কে? গুহার যুবকেরা ১৮:১৫ আয়াতে নিজেদের কওম সম্পর্কে ঠিক এ কথাই বলবে।"
          },
          {
            "en": "As-Sa'di then asks the reader to notice the order of the verse. It refutes the saying by degrees, each step more false than the last. First it reports that they have no knowledge of it, nor had their fathers, and speaking about Allah without knowledge is, he says, beyond doubt forbidden and void. Second, it calls the saying ugly and repugnant: grave is the word that comes out of their mouths. Third, it names the saying's rank in ugliness: a lie, the opposite of truth.",
            "bn": "এরপর সা'দী পাঠককে আয়াতের ক্রমটা খেয়াল করতে বলেন। আয়াতটি কথাটাকে ধাপে ধাপে বাতিল করে, এক জিনিস থেকে আরও বেশি বাতিল জিনিসের দিকে যায়। প্রথমে জানায়, এ বিষয়ে তাদের কোনো জ্ঞান নেই, তাদের বাপ-দাদারও ছিল না। তাঁর কথায়, জ্ঞান ছাড়া আল্লাহ সম্পর্কে কিছু বলা নিঃসন্দেহে নিষিদ্ধ ও বাতিল। দ্বিতীয় ধাপে কথাটিকে বলে কুৎসিত ও জঘন্য: তাদের মুখ থেকে বের হওয়া কথাটি বড় সাংঘাতিক। তৃতীয় ধাপে জানায় জঘন্যতায় এর স্থান কোথায়: এটি মিথ্যা, সত্যের ঠিক উল্টো।"
          },
          {
            "en": "Read this way, the verse shows how the Qur'an meets a false claim about God. It does not open with the punishment, which 18:4 has already announced. It asks for knowledge, weighs the word, then names it. A reader can put the same three questions to any sentence about Allah, his own included. Is there knowledge behind it? What does it say about Him? Is it true?",
            "bn": "এভাবে পড়লে দেখা যায়, আল্লাহ সম্পর্কে মিথ্যা দাবির মুখোমুখি কুরআন কীভাবে হয়। শুরুটা শাস্তি দিয়ে নয়, সেটা ১৮:৪ আয়াত আগেই ঘোষণা করেছে। আগে চায় জ্ঞান, তারপর কথাটা ওজন করে, তারপর তার আসল নাম বলে দেয়। আল্লাহ সম্পর্কে যে কোনো বাক্যের বেলায়, নিজের বাক্যসহ, পাঠকও এই তিনটি প্রশ্ন করতে পারেন। এর পেছনে কি জ্ঞান আছে? এটা তাঁর সম্পর্কে কী বলে? এটা কি সত্য?"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Near the Surah's Opening",
          "bn": "সূরার শুরু ঘিরে বর্ণনা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it. A general narration covers the passage it belongs to, and it is not about this verse's content. Muslim records from Abu ad-Darda' that the Messenger of Allah ﷺ said: \"If anyone learns by heart the first ten verses of the Surah al-Kahf, he will be protected from the Dajjal\" (Sahih Muslim 809). Verse 18:5 is among those ten. Muslim also notes that in Shu'ba's transmission the words are from the end of al-Kahf.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীরই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। আয়াতটি যে অংশের ভেতরে, সেই অংশ নিয়ে একটি সাধারণ বর্ণনা আছে, তবে তা এ আয়াতের বিষয়বস্তু নিয়ে নয়। মুসলিম আবুদ দারদা (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"যে সূরা কাহফের প্রথম দশ আয়াত মুখস্থ করবে, সে দাজ্জাল থেকে রক্ষা পাবে\" (সহীহ মুসলিম ৮০৯)। ১৮:৫ আয়াত সেই দশটির একটি। মুসলিম এটাও জানান, শু'বার বর্ণনায় কথাটি এসেছে সূরা কাহফের শেষ অংশ সম্পর্কে।"
          },
          {
            "en": "Ibn Kathir, on this verse, relays from Muhammad ibn Ishaq a report on why the surah as a whole was sent down, concerning questions Quraysh put to the Prophet ﷺ. Ibn Ishaq heard it from an unnamed shaykh of Egypt, and no grading of it appears in what was fetched. It is mentioned here and nothing is built on it. It concerns the surah, not this verse, and belongs with 18:23 and 18:24.",
            "bn": "ইবন কাসীর এ আয়াতের আলোচনায় মুহাম্মাদ ইবন ইসহাক থেকে একটি বর্ণনা আনেন, গোটা সূরা কেন নাযিল হয়েছিল তা নিয়ে। বিষয়বস্তু কুরাইশের পক্ষ থেকে নবী ﷺ-কে করা কিছু প্রশ্ন। ইবন ইসহাক বর্ণনাটি শুনেছেন মিসরের এক শায়খের কাছে, যাঁর নাম উল্লেখ নেই। সংগৃহীত লেখায় এর কোনো মান নির্ণয় পাওয়া যায় না। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হয়নি। বর্ণনাটি গোটা সূরা নিয়ে, এ আয়াত নিয়ে নয়। এর জায়গা ১৮:২৩ ও ১৮:২৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Claim Refuted, No One Wronged",
          "bn": "দাবি খণ্ডিত, কারও প্রতি অন্যায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse answers a claim about Allah, and the commentators name who made it: Quraysh in the Prophet's time, and in al-Qurtubi and as-Sa'di also Jews and Christians. The verse judges a saying. It gives no licence to insult, mock or wrong any living person or community, Jewish, Christian or any other, and no one is to be harmed or treated unjustly on its basis. Its own method is argument: it asks for knowledge, weighs the word and names it a lie. It does not reach for the speaker.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি আল্লাহ সম্পর্কে একটি দাবির জবাব দেয়। তাফসীরকারেরা দাবিদারদের নাম নেন: নবী ﷺ-এর যুগের কুরাইশ, আর কুরতুবী ও সা'দীর কাছে ইহুদি ও খ্রিস্টানরাও। আয়াতটি রায় দেয় একটি কথার উপর। আজকের কোনো মানুষ বা সম্প্রদায়কে, ইহুদি হোক, খ্রিস্টান হোক বা অন্য কেউ, অপমান, উপহাস বা অন্যায় করার কোনো অনুমতি এ আয়াত দেয় না। এর ভিত্তিতে কারও ক্ষতি করা বা কারও প্রতি অবিচার করা যাবে না। আয়াতের নিজের পথ যুক্তির পথ। এটি জ্ঞান চায়, কথাটা ওজন করে, আর একে মিথ্যা বলে চিহ্নিত করে। বক্তার গায়ে হাত তোলে না।"
          },
          {
            "en": "The very next verse shows the heart behind the message. In 18:6 the Prophet ﷺ is told he might almost destroy himself with grief over these same people if they do not believe. He carried this rebuke grieving for them, not raging at them. A reader who takes 18:5 to heart weighs every sentence about Allah, above all his own. A reader who takes 18:6 with it holds that standard with sorrow, not contempt, for those who miss it.",
            "bn": "ঠিক পরের আয়াতেই দেখা যায় বাণীর পেছনের হৃদয়টা কেমন। ১৮:৬ আয়াতে নবী ﷺ-কে বলা হয়, এই লোকেরা ঈমান না আনলে দুঃখে তিনি যেন নিজেকে প্রায় শেষ করে দেবেন। এই ভর্ৎসনা তিনি বহন করেছেন তাদের জন্য কষ্ট পেয়ে, তাদের উপর রাগে ফুঁসে নয়। যে পাঠক ১৮:৫ আয়াত মনে নেন, তিনি আল্লাহ সম্পর্কে প্রতিটি বাক্য ওজন করেন, সবার আগে নিজের বাক্য। আর যিনি এর সঙ্গে ১৮:৬ আয়াতও নেন, তিনি এই মাপকাঠি ধরে রাখেন দুঃখ নিয়ে, যারা তা থেকে সরে যায় তাদের প্রতি তাচ্ছিল্য নিয়ে নয়।"
          }
        ]
      }
    ]
  },
  "18:7": {
    "sections": [
      {
        "h": {
          "en": "An Answer to Grief",
          "bn": "দুঃখের জবাবে আসা আয়াত"
        },
        "p": [
          {
            "en": "This verse arrives straight after a scene of sorrow. In 18:6 the Prophet ﷺ is pictured as close to destroying himself with grief because his people would not believe in this message. Ibn Kathir reads 18:6 as Allah consoling His Messenger, and sets beside it three verses that carry the same comfort: 35:8, so do not let yourself perish in regret over them; 16:127, and do not grieve over them; and 26:3, perhaps you will kill yourself because they do not become believers.",
            "bn": "আয়াতটি এসেছে এক গভীর দুঃখের দৃশ্যের ঠিক পরে। ১৮:৬ আয়াতে নবী ﷺ-কে দেখা যায় প্রায় নিজেকে শেষ করে ফেলার মতো শোকে, কারণ তাঁর কওম এই বাণীতে ঈমান আনছে না। ইবন কাসীর ১৮:৬ আয়াতকে পড়েন রাসূলের প্রতি আল্লাহর সান্ত্বনা হিসেবে। পাশে রাখেন একই সান্ত্বনার আরও তিনটি আয়াত। ৩৫:৮ বলে, তাদের জন্য আফসোস করে নিজেকে শেষ করে দিও না। ১৬:১২৭ বলে, তাদের জন্য দুঃখ কোরো না। ২৬:৩ বলে, তারা মু'মিন হচ্ছে না বলে হয়তো তুমি নিজেকেই ধ্বংস করে ফেলবে।"
          },
          {
            "en": "Al-Qurtubi makes the link to our verse explicit. He calls 18:7 an extension of that consolation, as if it said: do not be troubled, Muhammad, over the world and its people, for We made all of it only a trial and a test for those who live in it. Some of them reflect and believe, some disbelieve, and the Day of Resurrection lies ahead of them; so let their disbelief not weigh heavily on you, for We will repay them. Read this way, the verse is less a remark about scenery than an explanation offered to a grieving heart.",
            "bn": "কুরতুবী আমাদের আয়াতের সঙ্গে যোগটা স্পষ্ট করে দেন। তাঁর মতে ১৮:৭ সেই সান্ত্বনারই বিস্তার। যেন বলা হচ্ছে: হে মুহাম্মাদ, দুনিয়া আর দুনিয়ার মানুষ নিয়ে অস্থির হয়ো না। এসব আমি বানিয়েছি কেবল এর বাসিন্দাদের পরীক্ষা আর যাচাইয়ের জন্য। তাদের কেউ ভেবে দেখে ঈমান আনবে, কেউ কুফরি করবে, আর কিয়ামতের দিন তাদের সামনেই অপেক্ষা করছে। কাজেই তাদের কুফরি যেন তোমার কাছে ভারী হয়ে না ওঠে, প্রতিদান আমিই দেব। এভাবে পড়লে আয়াতটা প্রকৃতির শোভার বর্ণনা যতটা, তার চেয়ে বেশি এক শোকার্ত হৃদয়কে বুঝিয়ে বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Whatever Rests on the Earth",
          "bn": "যমীনের উপর যা কিছু আছে"
        },
        "p": [
          {
            "en": "Inna ja'alna ma 'ala-l-ardi zinatan laha: We have made what is on the earth an adornment for it. Al-Qurtubi notes the grammar first: ma and zinatan are the two objects of the verb ja'alna, made. At-Tabari glosses laha plainly as for the earth, and his first report, from Mujahid through Ibn Abi Najih, takes the phrase at its widest: whatever is on it, of anything at all. The Muyassar says the same in its own words: the creatures on the face of the earth are made a beauty for it and a benefit for its people.",
            "bn": "ইন্না জাআলনা মা আলাল আরদি যীনাতাল লাহা: যমীনের উপর যা আছে, আমি তাকে যমীনের শোভা বানিয়েছি। কুরতুবী আগে ব্যাকরণটা দেখিয়ে দেন। মা আর যীনাতান, দুটি শব্দই জাআলনা ক্রিয়ার কর্ম। তাবারী লাহা শব্দের সোজা অর্থ করেন: যমীনের জন্য। ইবন আবী নাজীহের সূত্রে মুজাহিদ থেকে তাঁর প্রথম বর্ণনা বাক্যটাকে সবচেয়ে প্রশস্ত অর্থে নেয়: যমীনের উপর যা কিছুই আছে। মুয়াসসারও নিজের ভাষায় একই কথা বলে। ভূপৃষ্ঠের সব সৃষ্টিকে বানানো হয়েছে যমীনের সৌন্দর্য, আর তার বাসিন্দাদের জন্য উপকার।"
          },
          {
            "en": "As-Sa'di spells that generality out as a catalogue: delicious foods and drinks, good dwellings, trees, rivers, crops and fruits, delightful views and elegant gardens, moving voices and beautiful forms, gold and silver, horses, camels and the like. All of it, he says, Allah made the adornment of this abode, as a trial and a test. Al-Qurtubi, after weighing the narrower readings below, also judges the general reading the better one: everything on the earth holds adornment from the side of its creation, its making and its precision, because it points to its Maker.",
            "bn": "সা'দী এই ব্যাপকতাকে একটা লম্বা তালিকায় খুলে দেখান। সুস্বাদু খাবার ও পানীয়, ভালো বাসস্থান, গাছপালা, নদী, ফসল আর ফল, মনোরম দৃশ্য আর সাজানো বাগান, মন ছোঁয়া কণ্ঠ আর সুন্দর চেহারা, সোনা-রুপা, ঘোড়া, উট, এমন আরও কত কী। তাঁর কথায়, এর সবকিছুকে আল্লাহ এই ঘরের শোভা বানিয়েছেন ফিতনা ও পরীক্ষা হিসেবে। কুরতুবীও সংকীর্ণ ব্যাখ্যাগুলো যাচাই করে শেষে ব্যাপক অর্থটাকেই উত্তম বলেন। যমীনের উপর সবকিছুর মধ্যেই শোভা আছে, তার সৃষ্টি, গঠন আর নিখুঁত কারিগরির দিক থেকে। কারণ প্রতিটি জিনিস তার স্রষ্টার দিকে ইশারা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Men, Scholars or Rulers",
          "bn": "পুরুষ, আলেম, না শাসক"
        },
        "p": [
          {
            "en": "Al-Qurtubi also records narrower readings, each carried by a different report. Sa'id ibn Jubayr relates from Ibn Abbas (RA) that the adornment meant is men, and al-Qurtubi adds that Mujahid said so too. Ikrimah relates from Ibn Abbas that it is the caliphs and the rulers. Ibn Abi Najih relates from Mujahid, from Ibn Abbas, that the scholars are the adornment of the earth. These reports do not agree with each other, and al-Qurtubi sets them side by side before giving his own preference for the general meaning.",
            "bn": "কুরতুবী কয়েকটি সংকীর্ণ ব্যাখ্যাও লিখে রাখেন, প্রতিটি আলাদা বর্ণনার সূত্রে। সাঈদ ইবন জুবাইর ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন যে এখানে শোভা মানে পুরুষেরা। কুরতুবী যোগ করেন, মুজাহিদও তাই বলেছেন। ইকরিমা ইবন আব্বাস থেকে বর্ণনা করেন, শোভা হলো খলীফা ও শাসকেরা। ইবন আবী নাজীহ মুজাহিদের মাধ্যমে ইবন আব্বাস থেকে বর্ণনা করেন, আলেমরাই যমীনের শোভা। বর্ণনাগুলো একে অপরের সঙ্গে মেলে না। কুরতুবী সেগুলো পাশাপাশি রাখেন, তারপর নিজের পছন্দ জানান ব্যাপক অর্থের পক্ষে।"
          },
          {
            "en": "Al-Baghawi carries a similar range. He quotes Mujahid as saying that men specifically are meant, and that they are the adornment of the earth; then, under the words it is said, the scholars and the righteous; then the view that the adornment is plants, trees and rivers, which he supports with 10:24: until, when the earth has taken on its ornament and is adorned. The reports from Mujahid differ: at-Tabari's has him say whatever is on it, while al-Baghawi's has him say men. The texts give both.",
            "bn": "বাগাভীর কাছেও প্রায় একই রকম বিস্তার। তিনি মুজাহিদের কথা আনেন যে এখানে বিশেষ করে পুরুষদের বোঝানো হয়েছে, তারাই যমীনের শোভা। তারপর 'বলা হয়' কথাটি জুড়ে আনেন আলেম ও নেককারদের কথা। এরপর আরেক মত: শোভা মানে উদ্ভিদ, গাছ আর নদী। এর পক্ষে তিনি ১০:২৪ আয়াত উদ্ধৃত করেন, যেখানে যমীন তার সাজ পরে নেয় আর সুশোভিত হয়ে ওঠে। মুজাহিদের বর্ণনা দুই জায়গায় দুই রকম। তাবারীর বর্ণনায় তিনি বলেন যমীনের উপর যা কিছু আছে, বাগাভীর বর্ণনায় বলেন পুরুষেরা। গ্রন্থে দুটোই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Snakes, Scorpions and Beauty",
          "bn": "সাপ-বিচ্ছুতেও শোভা?"
        },
        "p": [
          {
            "en": "A natural objection follows, and al-Baghawi raises it himself: what adornment is there in snakes, scorpions and devils? His answer is that they hold adornment in the sense that they point to the oneness of Allah. Al-Qurtubi records a group who handled the problem the other way, by narrowing the word: adornment means blessings, clothing, fruits, greenery, waters and things like these, leaving out the solid, hard mountains and whatever holds no adornment, such as snakes and scorpions. He prefers the general reading over theirs.",
            "bn": "এখানে একটা স্বাভাবিক আপত্তি ওঠে, আর বাগাভী নিজেই তা তোলেন: সাপ, বিচ্ছু আর শয়তানের মধ্যে আবার কিসের শোভা? তাঁর জবাব, এগুলোর মধ্যেও শোভা আছে এই অর্থে যে এরা আল্লাহর একত্বের প্রমাণ বহন করে। কুরতুবী এক দলের কথা লেখেন, যারা সমস্যাটা মিটিয়েছেন উল্টো পথে, শব্দটার অর্থ ছোট করে এনে। তাদের মতে শোভা মানে নিয়ামত, পোশাক, ফল, সবুজ আর পানি, এ ধরনের জিনিস। এর বাইরে থাকে রুক্ষ কঠিন পাহাড় আর যার মধ্যে কোনো শোভা নেই, যেমন সাপ-বিচ্ছু। কুরতুবী তাদের মতের চেয়ে ব্যাপক অর্থকেই অগ্রাধিকার দেন।"
          },
          {
            "en": "Ma'arif al-Qur'an meets the same doubt head on. It counts all living forms, vegetation, mountains, minerals and everything else on the earth as its embellishment, and answers that a thing harmful or fatal may be so in a restricted sense, while in the totality of creation nothing is bad, since Allah has placed many benefits in each thing on other counts. Its example is the medical use of poisonous creatures for human benefit. On this reading the verse does not ask anyone to find every creature pretty, only to see that nothing on the earth stands there without purpose.",
            "bn": "মাআরিফুল কুরআন একই সংশয়ের মুখোমুখি হয় সরাসরি। প্রাণী, উদ্ভিদ, পাহাড়, খনিজ, যমীনের উপর সবকিছুকেই সে তার সাজ বলে গণ্য করে। তার জবাব হলো, কোনো জিনিস ক্ষতিকর বা প্রাণঘাতী হতে পারে একটা সীমিত অর্থে। কিন্তু গোটা সৃষ্টির হিসাবে কিছুই মন্দ নয়, কারণ আল্লাহ প্রতিটি জিনিসে অন্য দিক থেকে বহু উপকার রেখেছেন। উদাহরণ হিসেবে সে আনে মানুষের কল্যাণে বিষাক্ত প্রাণীর চিকিৎসায় ব্যবহারের কথা। এভাবে পড়লে আয়াত কাউকে বলে না প্রতিটি প্রাণীকে সুন্দর ভাবতে। শুধু দেখাতে চায়, যমীনের উপর কিছুই উদ্দেশ্যহীন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A House of Trial",
          "bn": "পরীক্ষার ঘর, থাকার ঘর নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir frames the verse in a single sentence: Allah tells that He made this world a passing abode, adorned with an adornment that fades, and made it a house of trial and not a house of settling. That pair, dar ikhtibar la dar qarar, is the hinge of his reading. The beauty is real, but it is held on a lease, and the lease serves a purpose named in the verse itself: li-nabluwahum, so that We may test them. On his reading the adornment is the setting of an exam, not its prize.",
            "bn": "ইবন কাসীর এক বাক্যে আয়াতটির কাঠামো দাঁড় করান। আল্লাহ জানাচ্ছেন, তিনি দুনিয়াকে বানিয়েছেন নশ্বর ঘর, সাজিয়েছেন এমন সাজে যা মুছে যায়। আর একে বানিয়েছেন পরীক্ষার ঘর, স্থায়ী বসবাসের ঘর নয়। দারু ইখতিবার, লা দারু কারার: এই জোড়া কথাটাই তাঁর ব্যাখ্যার কেন্দ্র। সৌন্দর্য সত্যি, তবে তা মেয়াদি ধার। আর মেয়াদের উদ্দেশ্য আয়াত নিজেই বলে দিয়েছে: লিনাবলুওয়াহুম, যাতে আমি তাদের পরীক্ষা করি। তাঁর ব্যাখ্যায় শোভা হলো পরীক্ষার হলঘর, পুরস্কার নয়।"
          },
          {
            "en": "Ibn Kathir then cites a hadith from Abu Sa'id through Abu Nadrah, and at-Tabari and al-Qurtubi bring the same saying under this verse. Sahih Muslim (2742) records it from Abu Sa'id al-Khudri (RA), that the Prophet ﷺ said: \"The world is sweet and green, and Allah is placing you as successors in it, and He will see how you act. So beware of the world, and beware of women, for the first trial of the Children of Israel was over women.\" Muslim placed it in his Sahih, the collection he restricted to reports he held sound.",
            "bn": "এরপর ইবন কাসীর আবু নাদরার সূত্রে আবু সাঈদ থেকে একটি হাদীস আনেন। তাবারী ও কুরতুবীও একই বাণী এই আয়াতের আলোচনায় এনেছেন। সহীহ মুসলিম (২৭৪২) আবু সাঈদ খুদরী (রাঃ) থেকে বর্ণনা করেছে, নবী ﷺ বলেছেন: \"দুনিয়া মিষ্টি ও সবুজ। আল্লাহ তোমাদের সেখানে প্রতিনিধি বানাচ্ছেন, আর তিনি দেখবেন তোমরা কেমন আমল করো। কাজেই দুনিয়া থেকে সাবধান থাকো, নারীদের ব্যাপারেও সাবধান থাকো। কারণ বনী ইসরাঈলের প্রথম ফিতনা ছিল নারীদের নিয়ে।\" ইমাম মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন, যে গ্রন্থে তিনি কেবল নিজের বিচারে সহীহ বর্ণনাই নিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi draws out the picture: the world is pleasant to taste and pleasing to the eye, like a sweet fruit that delights whoever sees it, and with it Allah tries His servants to see which of them is best in deed. He adds that no servant can resist what Allah has adorned unless Allah helps him. So, he says, Umar (RA) used to pray, in a report he credits to al-Bukhari: O Allah, we cannot help rejoicing in what You have adorned for us; O Allah, I ask You that I spend it where it is due. The prayer asks for help, not for escape.",
            "bn": "কুরতুবী ছবিটা আরও খুলে দেখান। দুনিয়া স্বাদে মধুর, দেখতে মনোহর, ঠিক যেমন মিষ্টি ফল যে দেখে তাকেই মুগ্ধ করে। এ দিয়েই আল্লাহ তাঁর বান্দাদের পরীক্ষা করেন, কে আমলে সবচেয়ে উত্তম তা দেখতে। তিনি যোগ করেন, আল্লাহ যা সাজিয়েছেন, তাঁর সাহায্য ছাড়া কোনো বান্দা তার টান ঠেকাতে পারে না। তাই, তাঁর বর্ণনায়, উমর (রাঃ) দোয়া করতেন, যা বুখারী উল্লেখ করেছেন বলে কুরতুবী জানান: হে আল্লাহ, তুমি আমাদের জন্য যা সাজিয়েছ, তাতে খুশি না হয়ে আমরা পারি না। হে আল্লাহ, তোমার কাছে চাই, আমি যেন তা তার হক জায়গায় খরচ করি। দোয়াটা পালানোর জন্য নয়, সাহায্যের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Which of Them Is Best",
          "bn": "সবচেয়ে বেশি নয়, সবচেয়ে উত্তম"
        },
        "p": [
          {
            "en": "Then the test itself: ayyuhum ahsanu 'amala, which of them is best in deed. The word is ahsan, best, a superlative of quality; the verse does not say akthar, most. At-Tabari's gloss: so that We may test Our servants as to which of them leaves it most, follows Our command and prohibition most, and acts in it most in obedience to Us. He says the people of interpretation said the like, and gives two reports: Abu 'Asim al-'Asqalani said simply, whoever leaves it most; Ibn Ishaq said, a test of which of them follows My command most and acts most in obedience to Me.",
            "bn": "এবার পরীক্ষাটা নিজেই: আইয়ুহুম আহসানু আমালা, তাদের মধ্যে আমলে কে সবচেয়ে উত্তম। শব্দটা আহসান, উত্তম, গুণের মাপে শ্রেষ্ঠত্ব। আয়াত আকসার বলেনি, যার মানে সবচেয়ে বেশি। তাবারীর ব্যাখ্যা: যাতে আমি বান্দাদের যাচাই করি, তাদের কে দুনিয়াকে বেশি ছাড়তে পারে, আমার আদেশ-নিষেধ বেশি মানে, আর দুনিয়ায় থেকে আমার আনুগত্যে বেশি আমল করে। তিনি বলেন, ব্যাখ্যাকারেরাও এমনই বলেছেন, আর দুটি বর্ণনা আনেন। আবু আসিম আসকালানী ছোট্ট করে বলেছেন: যে দুনিয়াকে বেশি ছাড়ে। ইবন ইসহাক বলেছেন: পরীক্ষা এই যে কে আমার হুকুম বেশি মানে আর আমার আনুগত্যে বেশি আমল করে।"
          },
          {
            "en": "Al-Baghawi glosses ahsanu 'amala as aslahu 'amala, the most righteous in deed, and adds, under the words it is said, whoever leaves the world most. The Muyassar gives the test both of its sides: which of them is best in deed through obedience to Us, and which is worst in deed through sins, and We repay each as he deserves. The Muyassar thus states what the word test already carries: a test can be failed as well as passed.",
            "bn": "বাগাভী আহসানু আমালার অর্থ করেন আসলাহু আমালা, আমলে সবচেয়ে নেক। সঙ্গে 'বলা হয়' কথাটি দিয়ে যোগ করেন: যে দুনিয়াকে সবচেয়ে বেশি ছাড়ে। মুয়াসসার পরীক্ষার দুই দিকই সামনে আনে। কে আমাদের আনুগত্যে আমলে সবচেয়ে ভালো, আর কে গুনাহে জড়িয়ে আমলে সবচেয়ে মন্দ, তারপর প্রত্যেককে তার প্রাপ্য প্রতিদান দেওয়া হবে। পরীক্ষা শব্দের ভেতরেই যা লুকিয়ে আছে, মুয়াসসার তা খুলে বলে। পরীক্ষায় পাস করা যায়, ফেলও করা যায়।"
          },
          {
            "en": "As-Sa'di compresses the standard into two words: akhlasuhu wa aswabuhu, the most sincere of it and the most correct. Sincerity looks at whom a deed is done for, correctness at whether it is done as it should be, and neither word counts anything. A small deed can be both, and a crowded record can be neither. Here the person with little to offer stands level with the person who has much, because the measure is not quantity.",
            "bn": "সা'দী মাপকাঠিটা দুই শব্দে গুটিয়ে আনেন: আখলাসুহু ওয়া আসওয়াবুহু, সবচেয়ে খাঁটি আর সবচেয়ে সঠিক। খাঁটি হওয়ার প্রশ্ন হলো আমলটা কার জন্য। সঠিক হওয়ার প্রশ্ন হলো আমলটা যেভাবে হওয়ার কথা সেভাবে হলো কি না। দুই শব্দের কোনোটাই গোনাগুনতির কথা বলে না। ছোট্ট একটা আমলও দুটোই হতে পারে, আবার ঠাসা আমলনামাও কোনোটাই না হতে পারে। এখানে যার দেওয়ার মতো সামান্যই আছে, সে দাঁড়ায় অনেক যার আছে তার পাশাপাশি, কারণ মাপটা সংখ্যার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Abstinence and Uprightness",
          "bn": "দুনিয়াবিমুখতা ও অবিচলতা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives best in deed a particular edge: the one most abstinent in the world and the one who leaves it most. He reports Sufyan ath-Thawri as saying that best in deed means the most abstinent of them in it, and Abu 'Asim al-'Asqalani as saying the one who leaves it most. Beside these he places a fuller definition, from Ibn Atiyyah, who related that his father used to say: the best deed is taking by right and spending by right, together with faith, performing the obligations, avoiding the forbidden and doing much of what is recommended.",
            "bn": "কুরতুবী আমলে উত্তম কথাটাকে একটা বিশেষ ধার দেন: দুনিয়ার প্রতি যে সবচেয়ে বেশি অনাসক্ত, আর যে তাকে সবচেয়ে বেশি ছাড়ে। তিনি সুফিয়ান সাওরীর কথা আনেন: আমলে উত্তম মানে তাদের মধ্যে দুনিয়ায় সবচেয়ে বেশি যুহদ যার। আবু আসিম আসকালানীর কথাও আনেন: যে দুনিয়াকে বেশি ছাড়ে। পাশে রাখেন আরও পূর্ণ এক সংজ্ঞা। ইবন আতিয়্যা জানান, তাঁর পিতা বলতেন: উত্তম আমল হলো হক পথে নেওয়া আর হক পথে খরচ করা। সঙ্গে থাকবে ঈমান, ফরজ আদায়, হারাম থেকে বেঁচে থাকা, আর মুস্তাহাব কাজ বেশি বেশি করা।"
          },
          {
            "en": "Al-Qurtubi calls that a fine saying, brief in words and eloquent in meaning, and says the Prophet ﷺ gathered it into a single phrase. He points to a hadith that is general and not attached to this verse. Sahih Muslim (38) records from Sufyan ibn Abdullah ath-Thaqafi: \"I said: Messenger of Allah, tell me something about Islam that I will not need to ask anyone about after you\" (in Abu Usamah's narration, \"other than you\"). \"He said: Say, I believe in Allah, then be upright.\" Muslim placed it in his Sahih.",
            "bn": "কুরতুবী একে বলেন সুন্দর কথা, শব্দে সংক্ষিপ্ত আর অর্থে গভীর। তাঁর মতে নবী ﷺ এ কথা এক বাক্যে গুছিয়ে দিয়েছেন। এখানে তিনি যে হাদীসের দিকে ইশারা করেন, তা সাধারণ নির্দেশনা, এ আয়াতের সঙ্গে সরাসরি যুক্ত নয়। সহীহ মুসলিম (৩৮) সুফিয়ান ইবন আবদুল্লাহ সাকাফী থেকে বর্ণনা করেছে: \"আমি বললাম, হে আল্লাহর রাসূল, ইসলাম সম্পর্কে আমাকে এমন একটা কথা বলুন, যা নিয়ে আপনার পরে আর কাউকে জিজ্ঞেস করতে হবে না\" (আবু উসামার বর্ণনায়: আপনি ছাড়া আর কাউকে)। \"তিনি বললেন: বলো, আমি আল্লাহর প্রতি ঈমান আনলাম, তারপর অবিচল থাকো।\" ইমাম মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন।"
          },
          {
            "en": "Al-Qurtubi then records how the scholars worded zuhd, abstinence, differently. Sufyan ath-Thawri: short hope, not eating coarse food or wearing a rough cloak. Fudayl: leaving the world entirely, whether a person likes leaving it or not; and also, the sign of abstinence in the world is abstinence in people. Ibrahim ibn Adham: no one is abstinent until leaving the world is dearer to him than taking it. Ibn al-Mubarak: abstaining from the world with your heart. Al-Qurtubi judges the first, short hope, the best, since its meaning takes in all the others.",
            "bn": "এরপর কুরতুবী লেখেন, আলেমরা যুহদ বা দুনিয়াবিমুখতাকে কত ভিন্ন ভাষায় বলেছেন। সুফিয়ান সাওরী: আশা ছোট রাখা, মোটা খাবার খাওয়া বা মোটা চাদর গায়ে দেওয়া নয়। ফুদাইল: পুরো দুনিয়া ছেড়ে দেওয়া, ছাড়তে ভালো লাগুক বা না লাগুক। তাঁর আরেক কথা, দুনিয়ার প্রতি যুহদের আলামত হলো মানুষের প্রতি যুহদ। ইবরাহীম ইবন আদহাম: দুনিয়া নেওয়ার চেয়ে ছাড়াটা যতক্ষণ বেশি প্রিয় না হয়, ততক্ষণ কেউ যাহিদ নয়। ইবনুল মুবারক: অন্তর দিয়ে দুনিয়া থেকে বিমুখ হওয়া। কুরতুবী প্রথম কথাটিকে, আশা ছোট রাখাকে, সবচেয়ে উত্তম বলেন, কারণ তার অর্থ বাকি সবগুলোকে ধারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Earth, Laid Bare",
          "bn": "একই যমীন, একদিন শূন্য"
        },
        "p": [
          {
            "en": "The next verse finishes the thought: wa inna la-ja'iluna ma 'alayha sa'idan juruza, and We will surely make what is upon it a barren plain. Ibn Kathir explains: after adorning it, We will destroy it and make everything on it bare and dry, with no vegetation and no other benefit. He reports from Ibn Abbas, through al-'Awfi, that everything on it will be wiped out and destroyed; Mujahid says a dry, barren plain; Qatadah, a plain with no trees or plants on it. The adornment of 18:7 and the bareness of 18:8 belong to one earth, before and after.",
            "bn": "পরের আয়াত কথাটা শেষ করে: ওয়া ইন্না লাজাইলূনা মা আলাইহা সাঈদান জুরুযা, আর তার উপর যা আছে তাকে আমি অবশ্যই বানিয়ে দেব উদ্ভিদহীন শুকনো মাটি। ইবন কাসীর ব্যাখ্যা করেন: সাজিয়ে তোলার পর আমি তা ধ্বংস করব, তার উপর সবকিছুকে করে দেব খালি আর শুকনো, না থাকবে গাছপালা, না অন্য কোনো উপকার। আওফীর সূত্রে ইবন আব্বাস থেকে তিনি বর্ণনা করেন, তার উপর যা আছে সব মুছে যাবে, ধ্বংস হবে। মুজাহিদ বলেন, শুকনো অনুর্বর প্রান্তর। কাতাদা বলেন, এমন প্রান্তর যেখানে গাছ নেই, ঘাস নেই। ১৮:৭ আয়াতের শোভা আর ১৮:৮ আয়াতের শূন্যতা একই যমীনের, আগে আর পরে।"
          },
          {
            "en": "Then 18:9 opens the story of the companions of the cave and the inscription. What 18:7 hands the reader before that story begins is a way of looking at everything around them. The beauty is real, and Allah placed it there on purpose. It will be taken away. And the question asked through it concerns the quality of a person's deeds, not their number. One practical start: take one deed you already do, and ask whether it is more sincere and more correct than it was last month.",
            "bn": "এরপর ১৮:৯ আয়াত থেকে শুরু হয় গুহা ও রাকীমের অধিবাসীদের কাহিনি। সেই কাহিনি শুরুর আগে ১৮:৭ আয়াত পাঠকের হাতে তুলে দেয় চারপাশটা দেখার একটা দৃষ্টি। সৌন্দর্য সত্যি, আর আল্লাহই তা জেনেবুঝে সেখানে রেখেছেন। একদিন তা তুলে নেওয়া হবে। আর এর ভেতর দিয়ে যে প্রশ্ন করা হচ্ছে, তা আমলের মান নিয়ে, সংখ্যা নিয়ে নয়। কাজের একটা শুরু হতে পারে এমন: যে আমল আপনি এখনই করেন, তার একটা বেছে নিন। তারপর নিজেকে জিজ্ঞেস করুন, গত মাসের চেয়ে তা কি আরও খাঁটি, আরও সঠিক হয়েছে?"
          }
        ]
      }
    ]
  },
  "18:10": {
    "sections": [
      {
        "h": {
          "en": "Into a Hollow of the Mountain",
          "bn": "পাহাড়ের কোটরে আশ্রয়"
        },
        "p": [
          {
            "en": "Idh awa al-fityatu ila al-kahf: when the youths took refuge in the cave. As-Sa'di notes that 18:9 gave the story in brief and that its detail now follows. At-Tabari ties this verse to the question just asked, whether the people of the Cave were a wonder among Allah's signs: that was when the youths took shelter in the mountain's cave, fleeing with their religion to Allah. Al-Baghawi explains the verb: you say awa so-and-so to a place when he takes it as his dwelling.",
            "bn": "ইয আওয়াল ফিতয়াতু ইলাল কাহফ: যখন যুবকেরা গুহায় আশ্রয় নিল। সা'দী লক্ষ করেন, ১৮:৯ আয়াতে কাহিনিটা এসেছে সংক্ষেপে, এবার আসছে তার বিস্তার। তাবারী আয়াতটিকে জুড়ে দেন ঠিক আগের প্রশ্নের সঙ্গে: গুহাবাসীরা কি আল্লাহর নিদর্শনের মধ্যে বিস্ময়কর ছিল? সেটা সেই সময়ের কথা, যখন যুবকেরা নিজেদের দ্বীন নিয়ে আল্লাহর দিকে পালিয়ে পাহাড়ের গুহায় ঠাঁই নিয়েছিল। বাগাভী ক্রিয়াটির অর্থ বুঝিয়ে দেন: কেউ কোনো জায়গাকে নিজের আবাস বানিয়ে নিলে বলা হয়, সে সেখানে আওয়া করেছে।"
          },
          {
            "en": "Fitya, Ma'arif al-Qur'an notes, is the plural of fata, a young man, and as-Sa'di glosses it simply as the young. Kahf, Ma'arif adds, is a large mountain cave; a small cave is a ghar. As for why they went, Ibn Kathir says they fled with their religion from their people lest they be turned away from it, and sought a cave in a mountain to hide. The Muyassar names the fear: their people's pressure and being forced to worship idols. As-Sa'di says they meant by it to fortify and guard themselves against that trial.",
            "bn": "মাআরিফুল কুরআন জানায়, ফিতয়া শব্দটি ফাতা-র বহুবচন, অর্থ তরুণ। সা'দী সোজা অর্থ করেন: যুবকেরা। মাআরিফ আরও বলে, কাহফ হলো পাহাড়ের বড় গুহা, ছোট হলে তাকে বলে গার। কেন তারা গেল? ইবন কাসীর বলেন, নিজেদের দ্বীন বাঁচাতে তারা জাতির কাছ থেকে পালিয়েছিল, যাতে জাতি তাদের দ্বীন থেকে সরিয়ে দিতে না পারে। লুকানোর জন্য খুঁজে নিয়েছিল পাহাড়ের এক গুহা। মুয়াসসার ভয়টার নাম বলে দেয়: জাতির চাপ, আর জোর করে মূর্তিপূজা করানো। সা'দী বলেন, গুহায় গিয়ে তারা সেই ফিতনা থেকে নিজেদের দুর্গের মতো আগলে রাখতে চেয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Asked From His Presence",
          "bn": "তাঁর নিজের কাছের রহমত"
        },
        "p": [
          {
            "en": "Then the words they said on entering. Rabbana atina min ladunka rahmatan: our Lord, give us from Yourself mercy. The commentators gloss min ladunka with min 'indika, from Your own side. At-Tabari reads the request as the youths' longing that their Lord grant them mercy from Himself. Ibn Kathir has them say: bestow on us mercy from You, and he describes them as asking Allah for His mercy and His gentleness towards them. The Muyassar uses the same gloss. The prayer names the source of the mercy before its content.",
            "bn": "তারপর গুহায় ঢুকে তারা যে কথা বলেছিল: রাব্বানা আতিনা মিল লাদুনকা রাহমাহ, হে আমাদের রব, তোমার নিজের কাছ থেকে আমাদের রহমত দাও। তাফসীরকারেরা মিল লাদুনকা-র অর্থ করেন মিন ইনদিকা দিয়ে, অর্থাৎ তোমার নিজের পক্ষ থেকে। তাবারীর ব্যাখ্যায় এ হলো রবের প্রতি যুবকদের আকুতি, যেন তিনি নিজের কাছ থেকে তাদের রহমত দান করেন। ইবন কাসীরের ভাষায় তারা বলছে: তোমার কাছ থেকে আমাদের রহমত দান করো। তিনি বলেন, তারা আল্লাহর কাছে চাইছিল তাঁর রহমত আর তাদের প্রতি তাঁর কোমল যত্ন। মুয়াসসারও একই অর্থ করে। দোয়াটা কী চাইছে, তার আগে বলে দেয় কার কাছ থেকে চাইছে।"
          },
          {
            "en": "What the mercy consists of, the commentators read differently. Ibn Kathir: a mercy by which You have mercy on us and keep us hidden from our people. The Muyassar and as-Sa'di: a mercy by which You make us firm and guard us from evil, as-Sa'di adding, and grant us success in good. Al-Qurtubi says it means forgiveness and provision. Al-Baghawi gives the meaning as guidance in religion, and relays provision as another view. The article sets these readings side by side and chooses none.",
            "bn": "রহমত বলতে এখানে ঠিক কী, তা নিয়ে তাফসীরকারদের পাঠ আলাদা। ইবন কাসীর বলেন: এমন রহমত, যা দিয়ে তুমি আমাদের উপর দয়া করবে আর জাতির চোখ থেকে আমাদের আড়াল করে রাখবে। মুয়াসসার ও সা'দীর মতে: এমন রহমত, যা দিয়ে তুমি আমাদের অটল রাখবে আর অনিষ্ট থেকে বাঁচাবে। সা'দী সঙ্গে যোগ করেন: আর আমাদের ভালো কাজের তাওফীক দাও। কুরতুবীর মতে এর অর্থ মাগফিরাত ও রিযিক। বাগাভী অর্থ করেন দ্বীনের হিদায়াত, আর ভিন্ন মত হিসেবে রিযিকের কথাও আনেন। এ লেখা মতগুলো পাশাপাশি রাখে, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Rashad in a Tangled Affair",
          "bn": "জট-লাগা ব্যাপারে রাশাদ"
        },
        "p": [
          {
            "en": "Wa hayyi' lana min amrina rashada: and make ready for us, out of our affair, right guidance. At-Tabari glosses the verb as make easy: ease for us what we seek and strive for, Your good pleasure and flight from disbelief in You and from the idol worship our people call us to. Rashad, he says, means sadad, a soundness that leads to doing what You love. Al-Baghawi likewise reads hayyi' as yassir, make easy, and rashad as what is sought of Your pleasure and what holds our right guidance.",
            "bn": "ওয়া হাইয়ি' লানা মিন আমরিনা রাশাদা: আর আমাদের ব্যাপারটা থেকে আমাদের জন্য সঠিক পথ প্রস্তুত করে দাও। তাবারী ক্রিয়াটির অর্থ করেন সহজ করে দেওয়া। আমরা যা খুঁজছি, যার জন্য চেষ্টা করছি, তা আমাদের জন্য সহজ করো: তোমার সন্তুষ্টি, তোমার সঙ্গে কুফরি থেকে পালানো, আর জাতি আমাদের যে মূর্তিপূজার দিকে ডাকছে তা থেকে বাঁচা। তাঁর ব্যাখ্যায় রাশাদ মানে সাদাদ, এমন সঠিকতা যা তুমি যা ভালোবাসো সেই আমলের দিকে নিয়ে যায়। বাগাভীও হাইয়ি' পড়েন ইয়াসসির অর্থে, অর্থাৎ সহজ করো। আর রাশাদ তাঁর মতে তোমার সন্তুষ্টির যা কাম্য এবং যাতে আমাদের হিদায়াত আছে।"
          },
          {
            "en": "Ibn Kathir reads it as a request about the outcome: decree for us in this affair of ours rashad, that is, make our end one of rashad. He links it to a supplication introduced with the words as came in the hadith: whatever You decree for us, make its outcome right. He adds from the Musnad, through Busr ibn Abi Arta'a, that the Prophet ﷺ used to pray: O Allah, make good our outcome in all affairs, and shield us from the disgrace of this world and the punishment of the next. Ibn Kathir grades neither, and nor does this article.",
            "bn": "ইবন কাসীর একে পড়েন পরিণতির প্রার্থনা হিসেবে: আমাদের এ ব্যাপারে আমাদের জন্য রাশাদ নির্ধারণ করো, অর্থাৎ আমাদের শেষটা সঠিক করে দাও। এর সঙ্গে তিনি জুড়ে দেন একটি দোয়া, যার আগে লেখেন 'যেমন হাদীসে এসেছে': তুমি আমাদের জন্য যা ফয়সালা করো, তার পরিণতি সঠিক করে দাও। তিনি মুসনাদ থেকে বুসর ইবন আবী আরতাআর সূত্রে আরও আনেন, নবী ﷺ দোয়া করতেন: হে আল্লাহ, সব বিষয়ে আমাদের পরিণতি সুন্দর করো, আর দুনিয়ার লাঞ্ছনা ও আখিরাতের আযাব থেকে আমাদের রক্ষা করো। ইবন কাসীর কোনোটিরই মান উল্লেখ করেননি, এ লেখাও কোনো মান দিচ্ছে না।"
          },
          {
            "en": "Others narrow or widen the word. Al-Qurtubi gives tawfiq, granted success towards right guidance, and adds that it was said: correctness. Al-Qurtubi and al-Baghawi both relay from Ibn 'Abbas a concrete reading: a way out of the cave in safety. As-Sa'di goes the other way: make easy for us every means that leads to rashad, and set right for us the affairs of our religion and our world. The article leaves that difference standing.",
            "bn": "কেউ শব্দটির পরিধি ছোট করেন, কেউ বড়। কুরতুবী অর্থ করেন তাওফীক, অর্থাৎ হিদায়াতের পথে চলার সামর্থ্য। সঙ্গে যোগ করেন, বলা হয়েছে এর অর্থ সঠিক কাজ। কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ) থেকে একটা বাস্তব অর্থ আনেন: নিরাপদে গুহা থেকে বেরোনোর পথ। সা'দী যান উল্টো দিকে: যত উপায় রাশাদের দিকে নিয়ে যায়, সব আমাদের জন্য সহজ করো, আর আমাদের দ্বীন ও দুনিয়ার ব্যাপার ঠিক করে দাও। এ লেখা ভিন্নতাটুকু যেমন আছে তেমনই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "First the Feet, Then the Hands",
          "bn": "আগে পা, তারপর হাত তোলা"
        },
        "p": [
          {
            "en": "As-Sa'di draws out the order of what they did. The youths, he says, joined two things: effort, in fleeing from the trial to a place where hiding was possible, and humble pleading with Allah to make their affairs easy, without relying on themselves or on other people. For that reason, he concludes, Allah answered their prayer. The next verse opens with the answer's first part: so We cast a cover over their ears in the cave for a number of years.",
            "bn": "যুবকেরা কোন কাজ আগে আর কোনটা পরে করেছিল, সা'দী তা খুলে দেখান। তিনি বলেন, তারা দুটি জিনিস একসঙ্গে করেছে। একটি হলো চেষ্টা: ফিতনা থেকে পালিয়ে এমন জায়গায় যাওয়া, যেখানে লুকিয়ে থাকা যায়। অন্যটি বিনয়ের সঙ্গে আল্লাহর কাছে কাকুতি, যেন তিনি তাদের কাজ সহজ করে দেন। ভরসা তারা নিজেদের উপরও করেনি, মানুষের উপরও না। সা'দীর উপসংহার: এ কারণেই আল্লাহ তাদের দোয়া কবুল করেছেন। পরের আয়াতই শুরু হয় সেই জবাবের প্রথম অংশ দিয়ে: তারপর আমি গুহায় কয়েক বছরের জন্য তাদের কানের উপর পর্দা ফেলে দিলাম।"
          },
          {
            "en": "Al-Qurtubi sees the same sequence. When they had fled from those hunting them, he writes, they busied themselves with supplication and took refuge in Allah. And of this meaning, he adds, is that the Prophet ﷺ, when a matter weighed on him, would hasten to prayer. Abu Dawud records the narration (1319) from Hudhayfah in these words: when a matter distressed the Prophet ﷺ, he prayed. The page fetched shows no grading from Abu Dawud, and the narration is general, not a comment on this verse.",
            "bn": "কুরতুবীও একই ক্রম দেখেন। তিনি লেখেন, যারা তাদের খুঁজছিল তাদের হাত থেকে পালিয়ে যাওয়ার পর তারা দোয়ায় মগ্ন হলো, আশ্রয় নিল আল্লাহর কাছে। তিনি আরও বলেন, এই অর্থেরই অংশ হলো নবী ﷺ-এর অভ্যাস: কোনো বিষয় তাঁকে ভারাক্রান্ত করলে তিনি দ্রুত সালাতের দিকে ছুটে যেতেন। আবু দাউদ (১৩১৯) হুযাইফা (রাঃ) থেকে বর্ণনাটি এ শব্দে এনেছেন: কোনো বিষয় নবী ﷺ-কে পেরেশান করলে তিনি সালাত আদায় করতেন। যে পৃষ্ঠা দেখা হয়েছে, তাতে আবু দাউদের নিজের কোনো মান উল্লেখ নেই। বর্ণনাটি সাধারণ, এ আয়াতের ব্যাখ্যা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving Home to Keep Faith",
          "bn": "ঈমান বাঁচাতে ঘর ছাড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi's second point is a ruling. The verse, he says, is explicit on fleeing with one's religion, and on leaving family, children, relatives, friends, homeland and wealth for fear of being tried and of the ordeal a person may meet. The Prophet ﷺ, he recalls, went out fleeing with his religion, as did his Companions, and sat in the cave. Living in mountains and caves, withdrawing to be alone with the Creator, and the permission to flee the oppressor are, in his words, the way of the prophets and the friends of Allah.",
            "bn": "কুরতুবীর দ্বিতীয় আলোচনা একটি বিধান নিয়ে। তিনি বলেন, দ্বীন নিয়ে পালিয়ে যাওয়ার ব্যাপারে আয়াতটি স্পষ্ট। ফিতনার ভয়ে আর মানুষের সামনে যে কঠিন পরীক্ষা আসতে পারে তার ভয়ে পরিবার, সন্তান, আত্মীয়, বন্ধু, জন্মভূমি ও সম্পদ ছেড়ে যাওয়ার কথাও এতে আছে। তিনি মনে করিয়ে দেন, নবী ﷺ নিজের দ্বীন নিয়ে পালিয়ে বেরিয়েছিলেন, সাহাবিরাও তাই করেছিলেন, আর তিনি গুহায় অবস্থান করেছিলেন। কুরতুবীর ভাষায় পাহাড়ে ও গুহায় বাস করা, সরে গিয়ে স্রষ্টার সঙ্গে একান্ত হওয়া আর জালিমের কাছ থেকে পালানোর অনুমতি, এ সবই নবীদের ও আল্লাহর ওলিদের পথ।"
          },
          {
            "en": "For the ruling he cites al-Bukhari's hadith of the sheep followed to the mountain tops, which the article on 18:15 quotes whole. He ends the discussion with another narration, which he says an-Nasa'i records. Its wording there (666), from 'Uqbah ibn 'Amir, reads in full: your Lord wonders at a shepherd on a mountain crag who calls the adhan for the prayer and prays. Allah says: look at this servant of Mine, he calls the adhan and establishes the prayer, fearing Me; I have forgiven My servant and admitted him to Paradise. The page shows no grading from an-Nasa'i, and neither narration speaks of the youths.",
            "bn": "বিধানটির পক্ষে তিনি বুখারীর সেই হাদীস আনেন, যেখানে ছাগল-ভেড়া নিয়ে পাহাড়ের চূড়ায় চলে যাওয়ার কথা আছে। ১৮:১৫ আয়াতের লেখায় হাদীসটি পুরো উদ্ধৃত হয়েছে। আলোচনার শেষে তিনি আরেকটি বর্ণনা আনেন, যা তাঁর ভাষায় নাসাঈ বর্ণনা করেছেন। নাসাঈর (৬৬৬) শব্দে উকবা ইবন আমির (রাঃ) থেকে পুরো বর্ণনাটি এই: পাহাড়ের চূড়ায় থাকা যে রাখাল সালাতের আযান দেয় আর সালাত আদায় করে, তোমার রব তাকে দেখে বিস্ময় প্রকাশ করেন। আল্লাহ বলেন: আমার এই বান্দাকে দেখো, সে আযান দেয়, সালাত কায়েম করে, আমাকে ভয় করে। আমি আমার বান্দাকে মাফ করে দিলাম আর জান্নাতে দাখিল করলাম। পৃষ্ঠায় নাসাঈর নিজের কোনো মান উল্লেখ নেই। দুটি বর্ণনার কোনোটিতেই যুবকদের কথা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Measures of Withdrawal",
          "bn": "সরে থাকার তিন মাপ"
        },
        "p": [
          {
            "en": "Then al-Qurtubi tempers the ruling: people's states in this matter differ. A man may have the strength to live in caves and mountain hollows, and that, he says, is the highest state, the state Allah chose for His Prophet ﷺ at the start of his mission and recorded of the youths in 18:16. For another, seclusion in his own house is lighter and easier; men of Badr, he notes, kept to their houses after 'Uthman was killed. A third stands between: strong enough to bear mixing with people and their harm, with them outwardly and apart from them inwardly.",
            "bn": "এরপর কুরতুবী বিধানটিকে মাপমতো করেন: এ ব্যাপারে মানুষের অবস্থা এক রকম নয়। কারও গুহায় আর পাহাড়ের কোটরে থাকার শক্তি আছে। তাঁর মতে সেটাই সবচেয়ে উঁচু অবস্থা, যা আল্লাহ নবী ﷺ-এর জন্য তাঁর দাওয়াতের শুরুতে বেছে নিয়েছিলেন, আর ১৮:১৬ আয়াতে যুবকদের কথায় তা উল্লেখ করেছেন। কারও জন্য নিজের ঘরে নির্জন থাকা হালকা ও সহজ। তিনি জানান, উসমান (রাঃ) নিহত হওয়ার পর বদরের কয়েকজন সাহাবি ঘরেই থেকে গিয়েছিলেন। আর কেউ মাঝামাঝি: মানুষের সঙ্গে মেশা আর তাদের দেওয়া কষ্ট সইবার শক্তি তার আছে। বাইরে সে তাদের সঙ্গে, ভেতরে তাদের থেকে আলাদা।"
          },
          {
            "en": "He gathers definitions that keep withdrawal from becoming mere absence. Some scholars, he says, made 'uzla a withdrawal from evil and its people with your heart and your deeds, if you live among them. Ibn al-Mubarak explained it: be with the people, and when they plunge into the remembrance of Allah, plunge in with them; when they plunge into anything else, keep silent. And Wahb ibn Munabbih told a man who wanted to stop mixing with people: do not, for you cannot do without them nor they without you; be among them deaf yet hearing, blind yet seeing, silent yet speaking.",
            "bn": "সরে থাকা যেন শুধু অনুপস্থিতিতে পরিণত না হয়, সে জন্য কুরতুবী কয়েকটি সংজ্ঞা একত্র করেন। তিনি বলেন, একদল আলেম উযলার অর্থ করেছেন: মানুষের মাঝে থাকলেও অন্তর আর আমল দিয়ে মন্দ ও মন্দ লোকদের থেকে আলাদা থাকা। ইবনুল মুবারকের ব্যাখ্যা: মানুষের সঙ্গে থাকুন। তারা আল্লাহর জিকিরে মগ্ন হলে আপনিও তাদের সঙ্গে মগ্ন হোন, অন্য কিছুতে মগ্ন হলে চুপ থাকুন। আর এক লোক মানুষের সঙ্গে মেলামেশা ছেড়ে দিতে চাইলে ওয়াহব ইবন মুনাব্বিহ তাকে বললেন: এমন করো না। তোমার মানুষের দরকার, মানুষেরও তোমার দরকার। তাদের মাঝে থাকো বধির অথচ শোনে এমন, অন্ধ অথচ দেখে এমন, চুপ অথচ কথা বলে এমন হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Names the Verse Leaves Out",
          "bn": "যে নাম আয়াত বলে না"
        },
        "p": [
          {
            "en": "The verse names no king, city or era; the commentaries fill that silence. Al-Qurtubi relays that the youths were sons of the nobles of the city of an unbelieving king, Daqyus, by another spelling Daqyanus; that they were of the Rum and followed the religion of 'Isa (AS); and, under it was said, that they lived before him, closing with Allah knows best. He reports from Ibn 'Abbas that a king named Daqyanus took control of a Roman city called Afsus, or by another report Tarsus, after the time of 'Isa (AS), and that seven young men there worshipped Allah in secret.",
            "bn": "আয়াতে কোনো রাজা, শহর বা যুগের নাম নেই। তাফসীরগুলো এই নীরবতা ভরিয়েছে বর্ণনা দিয়ে। কুরতুবী জানান, বর্ণিত আছে যে যুবকেরা ছিল দাকইয়ুস নামের এক কাফের রাজার শহরের অভিজাতদের সন্তান, অন্য বানানে দাকইয়ানুস। তারা ছিল রোমের লোক, ঈসা (আঃ)-এর দ্বীনের অনুসারী। 'বলা হয়' বলে তিনি আরও আনেন যে তারা ছিল ঈসা (আঃ)-এর আগের যুগের, আর যোগ করেন: আল্লাহই ভালো জানেন। ইবন আব্বাস (রাঃ) থেকে তিনি বর্ণনা করেন, দাকইয়ানুস নামের এক রাজা ঈসা (আঃ)-এর পরের যুগে আফসুস নামের এক রোমান শহর দখল করেছিল, অন্য বর্ণনায় শহরটি তারসুস। সেখানে ৭ জন তরুণ গোপনে আল্লাহর ইবাদত করত।"
          },
          {
            "en": "At-Tabari says the scholars differed over why the youths went to the cave. Some said they were Muslims on the religion of 'Isa (AS), fleeing an idol-worshipping king lest he turn them from their religion or kill them. Ibn Ishaq's long account, which at-Tabari and al-Baghawi both carry, calls the king Daqyanus, makes the youths eight and gives their names. Others, through Wahb ibn Munabbih, said they fled a ruler who was hunting them over a crime charged against a companion of theirs. Even the count differs: seven in the Ibn 'Abbas report, eight in Ibn Ishaq's.",
            "bn": "তাবারী বলেন, যুবকেরা কেন গুহায় গিয়েছিল, তা নিয়ে আলেমদের মত ভিন্ন। কারও মতে তারা ছিল ঈসা (আঃ)-এর দ্বীনের উপর থাকা মুসলিম। এক মূর্তিপূজারী রাজা তাদের দ্বীন থেকে সরিয়ে দেবে বা হত্যা করবে, এই ভয়ে তারা পালিয়েছিল। ইবন ইসহাকের দীর্ঘ বর্ণনা তাবারী ও বাগাভী দুজনেই এনেছেন। তাতে রাজার নাম দাকইয়ানুস, যুবকেরা ৮ জন, তাদের নামও দেওয়া আছে। অন্যরা ওয়াহব ইবন মুনাব্বিহের সূত্রে বলেছেন, তাদের এক সঙ্গীর বিরুদ্ধে একটা অপরাধের অভিযোগ ছিল, সে কারণে এক শাসক তাদের খুঁজছিল, আর তারা তার হাত থেকে পালিয়েছিল। সংখ্যাতেও মিল নেই: ইবন আব্বাস (রাঃ)-এর বর্ণনায় ৭, ইবন ইসহাকের বর্ণনায় ৮।"
          },
          {
            "en": "Those who record these reports also weigh them. Al-Qurtubi says the names are non-Arabic and the chain for knowing them is weak. Ma'arif al-Qur'an says the Qur'an tells only the parts of the story that serve its purpose, which it describes as an answer to a question the Jews had asked and guidance for Muslims; the questions themselves belong to 18:23 and 18:24. It quotes the early rule: leave vague what Allah has left vague. 18:22 leaves the number disputed. These reports describe a king and a city in their own past and license nothing against any living person or community, Jews and Christians included.",
            "bn": "যে আলেমেরা এসব বর্ণনা লিখে রেখেছেন, তাঁরাই সেগুলো যাচাইও করেছেন। কুরতুবী বলেন, নামগুলো অনারবি, আর সেগুলো জানার সূত্র দুর্বল। মাআরিফুল কুরআন বলে, কুরআন কাহিনির শুধু সেটুকুই বলেছে, যা তার উদ্দেশ্যের কাজে আসে। সেই উদ্দেশ্য হলো ইহুদিদের এক প্রশ্নের জবাব আর মুসলিমদের জন্য দিকনির্দেশনা। প্রশ্নগুলোর আলোচনা ১৮:২৩ ও ১৮:২৪ আয়াতের। মাআরিফ পূর্বসূরিদের এক নীতিও উদ্ধৃত করে: আল্লাহ যা অস্পষ্ট রেখেছেন, তোমরাও তা অস্পষ্ট রাখো। ১৮:২২ আয়াত তাদের সংখ্যা বিতর্কিতই রেখে দিয়েছে। এসব বর্ণনা তাদের নিজেদের অতীতের এক রাজা আর এক শহরের কথা বলে, এর ভিত্তিতে আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতি মেলে না, ইহুদি ও খ্রিস্টানদের বিরুদ্ধেও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer for Unmapped Roads",
          "bn": "অচেনা পথের দোয়া"
        },
        "p": [
          {
            "en": "The prayer is short enough to carry anywhere. It names its Lord first, then asks for mercy from His own presence, with every other refuge left behind in the city. And it asks not for a named result but for rashad in their affair: soundness, a right end, or, in Ibn 'Abbas's reading, a safe way out. In 18:16 the youths' own words return to both requests: your Lord will spread out for you of His mercy and make ready for you, out of your affair, ease.",
            "bn": "দোয়াটা এত ছোট যে যেকোনো জায়গায় সঙ্গে রাখা যায়। শুরুতেই রবের নাম, তারপর তাঁর নিজের কাছ থেকে রহমত চাওয়া। আর সব আশ্রয় তখন শহরে ফেলে আসা। আর কোনো নির্দিষ্ট ফলাফল নয়, চাওয়া হয়েছে নিজেদের ব্যাপারে রাশাদ: সঠিকতা, ভালো পরিণতি, কিংবা ইবন আব্বাস (রাঃ)-এর ব্যাখ্যায় নিরাপদে বেরোনোর পথ। ১৮:১৬ আয়াতে যুবকদের নিজেদের কথায় এই দুই চাওয়াই আবার ফিরে আসে: তোমাদের রব তোমাদের জন্য তাঁর রহমত ছড়িয়ে দেবেন, আর তোমাদের ব্যাপারটা থেকে তোমাদের জন্য সহজ ব্যবস্থা করে দেবেন।"
          },
          {
            "en": "The verse also sits among the surah's opening verses, which a hadith in Muslim's Sahih singles out. Muslim records (809) from Abu ad-Darda that the Prophet ﷺ said: whoever memorises ten verses from the beginning of Surat al-Kahf will be protected from the Dajjal. Muslim adds that in Shu'ba's transmission the words are from the end of al-Kahf, while Hammam said from the beginning. The article on 18:2 treats this virtue. No fetched tafsir attaches a hadith to this verse's meaning, and the narration names a merit of the opening verses, not the meaning of this prayer.",
            "bn": "আয়াতটি সূরার শুরুর আয়াতগুলোর একটি, আর সহীহ মুসলিমের একটি হাদীস এই আয়াতগুলোকে আলাদা মর্যাদা দিয়েছে। মুসলিম (৮০৯) আবুদ দারদা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: যে সূরা কাহফের শুরুর ১০টি আয়াত মুখস্থ করবে, সে দাজ্জাল থেকে রক্ষা পাবে। মুসলিম আরও জানান, শু'বার বর্ণনায় শব্দটি কাহফের শেষ থেকে, আর হাম্মাম বলেছেন শুরু থেকে। এ ফযিলতের আলোচনা আছে ১৮:২ আয়াতের লেখায়। দেখা কোনো তাফসীর এ আয়াতের অর্থের সঙ্গে কোনো হাদীস জোড়েনি। বর্ণনাটি শুরুর আয়াতগুলোর ফযিলত বলে, এই দোয়ার অর্থ নয়।"
          },
          {
            "en": "For a reader whose surroundings press on their faith, the verse suggests an order. Step back as far as you truly can, by whichever of al-Qurtubi's measures fits your strength: a real departure, a quieter home, or a heart kept apart while you stay. Then ask. Ask for mercy from Him rather than from the people you are stepping away from, and ask for rashad in your affair rather than for the outcome you have already planned. The youths could not have named what was coming. They asked well, and left the preparing to the One they asked.",
            "bn": "চারপাশের পরিবেশ যাঁর ঈমানের উপর চাপ দিচ্ছে, তাঁর জন্য আয়াতটি একটা ক্রম দেখায়। প্রথমে যতটা সত্যিই পারেন, সরে আসুন। কুরতুবীর মাপগুলোর মধ্যে যেটা আপনার শক্তির সঙ্গে মেলে: সত্যিকার স্থান ত্যাগ, নিরিবিলি ঘর, কিংবা মানুষের মাঝে থেকেও অন্তরকে আলাদা রাখা। তারপর চান। যাদের কাছ থেকে সরে আসছেন, তাদের কাছে নয়, রহমত চান তাঁর কাছে। আর আগে থেকে ঠিক করে রাখা ফলাফল নয়, চান নিজের ব্যাপারে রাশাদ। সামনে কী আসছে, যুবকেরা তার নাম জানত না। তারা ঠিকভাবে চেয়েছিল, আর ব্যবস্থা করার ভার ছেড়ে দিয়েছিল যাঁর কাছে চেয়েছিল তাঁর হাতে।"
          }
        ]
      }
    ]
  },
  "18:11": {
    "sections": [
      {
        "h": {
          "en": "Seven Words of Answer",
          "bn": "সাত শব্দের জবাব"
        },
        "p": [
          {
            "en": "Fa-darabna 'ala adhanihim fi l-kahfi sinina 'adada: so We struck upon their ears in the cave for a number of years. The verse is seven Arabic words, and it opens with fa, the particle of sequence. The youths' prayer for mercy and right guidance stands in 18:10; this verse reports what came after it, in Allah's own voice and in the plural of majesty. No act of theirs is narrated between the prayer and the sleep.",
            "bn": "ফাদারাবনা 'আলা আযানিহিম ফিল কাহফি সিনীনা 'আদাদা: অতঃপর আমি গুহায় তাদের কানের উপর আঘাত করলাম, গোনা কয়েক বছর। আরবিতে আয়াতটি মাত্র সাতটি শব্দের। শুরু হয়েছে 'ফা' দিয়ে, যা একটার পর আরেকটা ঘটার কথা বোঝায়। রহমত আর সঠিক পথের জন্য যুবকদের দোয়া আছে ১৮:১০ আয়াতে। এ আয়াত জানায় তার পরে কী হলো। বলছেন আল্লাহ নিজে, মর্যাদার বহুবচনে। দোয়া আর ঘুমের মাঝখানে যুবকদের নিজেদের কোনো কাজের কথা বলা হয়নি।"
          },
          {
            "en": "Ibn Kathir's abridged commentary reads 18:9 to 18:12 as one unit: Allah first tells the story of the people of the cave in brief and general terms, and then explains it in more detail. Ma'arif al-Qur'an closes its long note on 18:11 and 18:12 the same way, saying that up to this point the Qur'an had mentioned the story in brief, and the details follow. In that outline this verse is the whole sleep told in one line, and 18:12 is the waking.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত তাফসীর ১৮:৯ থেকে ১৮:১২ পর্যন্ত আয়াতগুলোকে এক সঙ্গে পড়ে। তাঁর ভাষায়, আল্লাহ আগে গুহাবাসীদের কাহিনি সংক্ষেপে মোটা দাগে বলেছেন, তারপর বিস্তারিত ব্যাখ্যা করেছেন। মাআরিফুল কুরআনও ১৮:১১ ও ১৮:১২ আয়াতের দীর্ঘ আলোচনা একইভাবে শেষ করে: এ পর্যন্ত কুরআন কাহিনিটি সংক্ষেপে বলেছে, বিস্তারিত আসছে পরে। এই কাঠামোয় পুরো ঘুমটাই এ আয়াতের এক লাইনে বলা হয়ে গেছে। আর জেগে ওঠার কথা ১৮:১২ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sleep Cast Over Them",
          "bn": "তাদের উপর নামানো ঘুম"
        },
        "p": [
          {
            "en": "Most of the commentators read the phrase simply as sleep. At-Tabari glosses it: We struck upon their ears with sleep in the cave, that is, We cast sleep upon them. He explains the verb by an ordinary turn of speech, as when one man says to another, Allah has struck you with palsy, meaning Allah has afflicted him with it and sent it upon him. Struck, on this reading, is not a blow. It is something sent down upon a person and laid over him.",
            "bn": "বেশির ভাগ তাফসীরকার বাক্যটিকে সোজাসুজি ঘুম অর্থে পড়েন। তাবারীর ব্যাখ্যা: আমি গুহায় ঘুম দিয়ে তাদের কানের উপর আঘাত করলাম, মানে তাদের উপর ঘুম ঢেলে দিলাম। ক্রিয়াটি বোঝাতে তিনি লোকমুখের একটা কথা আনেন। কেউ কাউকে বলে, আল্লাহ তোমাকে পক্ষাঘাত দিয়ে আঘাত করেছেন। অর্থাৎ আল্লাহ তাকে এতে আক্রান্ত করেছেন, তার উপর এটা পাঠিয়েছেন। এই পাঠে 'আঘাত' মানে মার নয়। মানে উপর থেকে কিছু পাঠিয়ে কারও উপর বিছিয়ে দেওয়া।"
          },
          {
            "en": "The others say much the same in fewer words. Ibn Kathir writes that Allah cast sleep upon them when they entered the cave, and they slept for many years. The Muyassar adds one adjective: We cast deep sleep upon them, and they remained in the cave many years. As-Sa'di says only, We made them sleep, and al-Baghawi joins both phrasings as his first explanation: We made them sleep and cast sleep upon them. On this first reading five commentaries agree.",
            "bn": "অন্যরাও প্রায় একই কথা বলেন, আরও কম শব্দে। ইবন কাসীর লেখেন, তারা গুহায় ঢোকার সময় আল্লাহ তাদের উপর ঘুম ঢেলে দিলেন, আর তারা বহু বছর ঘুমিয়ে থাকল। মুয়াসসার একটি বিশেষণ যোগ করে: আমি তাদের উপর গভীর ঘুম ঢেলে দিলাম, ফলে তারা বহু বছর গুহায় রইল। সা'দী শুধু বলেন, আমি তাদের ঘুম পাড়িয়ে দিলাম। বাগাভী তাঁর প্রথম ব্যাখ্যায় দুটো কথাই এক করেন: আমি তাদের ঘুম পাড়ালাম, তাদের উপর ঘুম ঢেলে দিলাম। এই প্রথম পাঠে পাঁচটি তাফসীর একমত।"
          },
          {
            "en": "Ibn Kathir's wording carries a detail worth noticing: the sleep came when they entered the cave. The verse itself places it fi l-kahf, in the cave, the same cave named in 18:10. None of these glosses describes the youths lying down or choosing to rest. The sleep is described from Allah's side only, as something He did to them, and that is how the verse frames it as well, with its first word after fa: We struck.",
            "bn": "ইবন কাসীরের কথায় একটা খুঁটিনাটি চোখে পড়ার মতো: ঘুম এসেছিল গুহায় ঢোকার সময়েই। আয়াত নিজেও ঘুমের জায়গা বলে 'ফিল কাহফ', গুহার ভেতরে, ১৮:১০ আয়াতে যে গুহার নাম এসেছে সেখানেই। এসব ব্যাখ্যার কোনোটিতেই যুবকদের শুয়ে পড়া বা বিশ্রাম নেওয়ার সিদ্ধান্তের কথা নেই। ঘুমের বর্ণনা কেবল আল্লাহর দিক থেকে, তিনি তাদের সঙ্গে যা করেছেন সেভাবে। আয়াতের গড়নও তাই। 'ফা'-র পরের প্রথম শব্দই হলো: আমি আঘাত করলাম।"
          }
        ]
      },
      {
        "h": {
          "en": "No Sound Getting Through",
          "bn": "কোনো আওয়াজ পৌঁছাল না"
        },
        "p": [
          {
            "en": "A second reading stays closer to the word ears. Al-Qurtubi reports az-Zajjaj: We prevented them from hearing, because a sleeper who hears wakes up. He reports Ibn 'Abbas: We struck upon their ears with sleep, that is, We blocked their ears so that sounds could not pass into them. Al-Baghawi gives the same view under it was said: We stopped sounds from reaching their hearing, for a sleeper who hears a sound wakes. On this reading the striking is a seal over the ears, and the sleep lasts because nothing reaches them.",
            "bn": "দ্বিতীয় পাঠটি 'কান' শব্দের আরও কাছাকাছি থাকে। কুরতুবী যাজ্জাজের কথা আনেন: আমি তাদের শোনা থেকে আটকে দিলাম, কারণ ঘুমন্ত মানুষ কিছু শুনলে জেগে যায়। ইবন আব্বাস (রাঃ)-এর কথাও আনেন: আমি ঘুম দিয়ে তাদের কানের উপর আঘাত করলাম, মানে তাদের কান বন্ধ করে দিলাম, যাতে কোনো আওয়াজ ভেতরে ঢুকতে না পারে। বাগাভী 'বলা হয়' বলে একই মত আনেন: আমি তাদের শ্রবণে আওয়াজ পৌঁছানো বন্ধ করলাম, কারণ ঘুমন্ত মানুষ আওয়াজ শুনলে জেগে ওঠে। এই পাঠে আঘাত মানে কানের উপর সিলমোহর। কিছুই পৌঁছায় না বলেই ঘুম টিকে থাকে।"
          },
          {
            "en": "Al-Qurtubi records a third reading, also under it was said: We answered their prayer, turned the harm of their people away from them, and put them to sleep. That reading hears the whole verse as the reply to 18:10. He then sets the three side by side and gives his judgement briefly: the meaning, all of it, is close. He does not choose between them, and neither does this article. Sleep sent down, hearing sealed and a prayer answered can all be true of the same event.",
            "bn": "কুরতুবী তৃতীয় একটি পাঠও আনেন, সেটাও 'বলা হয়' বলে: আমি তাদের দোয়া কবুল করলাম, তাদের জাতির অনিষ্ট তাদের থেকে সরিয়ে দিলাম, আর তাদের ঘুম পাড়িয়ে দিলাম। এই পাঠ গোটা আয়াতকে ১৮:১০ আয়াতের দোয়ার জবাব হিসেবে শোনে। তারপর তিনি তিনটি মত পাশাপাশি রেখে ছোট্ট একটা রায় দেন: সব অর্থই কাছাকাছি। তিনি কোনোটিকে বেছে নেননি, এ লেখাও নেবে না। উপর থেকে নামানো ঘুম, বন্ধ করা শ্রবণ আর কবুল হওয়া দোয়া, তিনটিই একই ঘটনার সত্য হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Struck on the Hand",
          "bn": "হাত আটকে দেওয়ার ভাষা"
        },
        "p": [
          {
            "en": "Why struck? Al-Qurtubi relays Qutrub, who hears the phrase as an idiom of the Arabs. They say the emir struck on the hand of his subjects, when he restrained them from corruption, and the master struck on the hand of his slave who had been permitted to trade, when he stopped him from dealing. To strike on something, in this usage, is to stop it from acting. Struck on their ears would then mean that their hearing was stopped, and the sleep and the seal meet in a single image.",
            "bn": "'আঘাত' শব্দটাই কেন? কুরতুবী কুতরুবের ব্যাখ্যা আনেন। তাঁর মতে এটা আরবদের প্রচলিত বাগধারা। আমীর যখন প্রজাদের বিশৃঙ্খলা থেকে ঠেকিয়ে রাখেন, আরবরা বলে, আমীর প্রজাদের হাতের উপর আঘাত করেছেন। যে গোলামকে ব্যবসার অনুমতি দেওয়া ছিল, মালিক যখন তাকে লেনদেন থেকে থামিয়ে দেয়, তখনও বলে, মালিক তার হাতের উপর আঘাত করেছে। এই ব্যবহারে কোনো কিছুর উপর আঘাত মানে তাকে কাজ থেকে থামিয়ে দেওয়া। তাহলে কানের উপর আঘাত মানে শোনা থামিয়ে দেওয়া। এখানে ঘুম আর সিলমোহর, দুটো ছবি একই ছবিতে মিলে যায়।"
          },
          {
            "en": "Qutrub supports it with a line by al-Aswad ibn Ya'fur, who, al-Qurtubi notes, was blind: among the calamities, may you have no father, is that the earth has been struck shut upon me with barriers (our translation). A blind poet speaks of the world closed to him with the same verb. Al-Qurtubi counts the phrase among the eloquent expressions of the Qur'an that the Arabs admitted they could not match. One concrete verb carries what an explanation would need a sentence to say.",
            "bn": "কুতরুব এর পক্ষে আসওয়াদ ইবন ইয়া'ফুরের একটি পঙ্‌ক্তি আনেন। কুরতুবী জানান, এই কবি ছিলেন অন্ধ। পঙ্‌ক্তিটি এরকম: দুর্ঘটনাগুলোর মধ্যে, তোমার বাপ না থাকুক, এও এক যে, পৃথিবী আমার উপর বাধার দেয়াল দিয়ে আঘাত হেনে বন্ধ হয়ে গেছে (আমাদের অনুবাদ)। দৃষ্টিহীন কবি নিজের কাছে বন্ধ হয়ে যাওয়া দুনিয়ার কথা বলছেন সেই একই ক্রিয়া দিয়ে। কুরতুবী বাক্যটিকে কুরআনের সেই অলংকারপূর্ণ প্রকাশভঙ্গির মধ্যে গণ্য করেন, যার সমকক্ষ কিছু আনতে আরবরা নিজেদের অক্ষমতা স্বীকার করেছিল। একটি মাত্র মূর্ত ক্রিয়া সেই কথা বলে দেয়, যা ব্যাখ্যা করতে গোটা একটা বাক্য লাগত।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Ears Are Named",
          "bn": "কেন কানের কথা এল"
        },
        "p": [
          {
            "en": "Why name the ears at all? Al-Qurtubi answers from common experience. The ear, he says, is the organ from which the greatest spoiling of sleep comes; seldom is a sleeper's sleep broken except from the side of his ear, and sleep only becomes firm when hearing has stopped working. To keep sleepers asleep for years, the ear is the gate that has to be closed. What their eyes looked like through that sleep is the subject of 18:18, not of this verse.",
            "bn": "কানের কথাই আলাদা করে কেন? কুরতুবী উত্তর দেন রোজকার অভিজ্ঞতা থেকে। তাঁর ভাষায়, কান সেই অঙ্গ, যেদিক থেকে ঘুম সবচেয়ে বেশি নষ্ট হয়। ঘুমন্ত মানুষের ঘুম কান ছাড়া অন্য দিক থেকে কমই ভাঙে। আর শোনা বন্ধ না হলে ঘুম গাঢ় হয় না। তাই কাউকে বছরের পর বছর ঘুম পাড়িয়ে রাখতে হলে কানের দরজাটাই বন্ধ করতে হয়। সেই ঘুমের মধ্যে তাদের চোখ দেখতে কেমন ছিল, তা ১৮:১৮ আয়াতের বিষয়, এ আয়াতের নয়।"
          },
          {
            "en": "He then gives another place where the ear and sleep meet: the Prophet's saying, that is a man in whose ear Shaytan urinated, which he says the Sahih records, pointing to a man who sleeps long and does not stand at night. Sahih al-Bukhari 3270 gives it from 'Abdullah: It was mentioned before the Prophet (ﷺ) that there was a man who slept the night till morning (after sunrise). The Prophet (ﷺ) said, \"He is a man in whose ears (or ear) Satan had urinated.\"",
            "bn": "তারপর তিনি আরেকটি জায়গা দেখান, যেখানে কান আর ঘুম একসঙ্গে এসেছে। নবী ﷺ-এর কথা: সে এমন লোক, যার কানে শয়তান প্রস্রাব করেছে। কুরতুবী বলেন, সহীহ গ্রন্থে এটি আছে, আর এতে ইঙ্গিত সেই লোকের দিকে, যে লম্বা ঘুম দেয়, রাতে নামাজে দাঁড়ায় না। সহীহ বুখারী ৩২৭০-এ আবদুল্লাহ (রাঃ) থেকে বর্ণনাটি এরকম: নবী ﷺ-এর সামনে এক লোকের কথা উঠল, যে সারা রাত ঘুমিয়ে সকাল করে ফেলেছে। তিনি বললেন: \"সে এমন লোক, যার দুই কানে, অথবা বললেন, যার কানে শয়তান প্রস্রাব করেছে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The report is in Sahih al-Bukhari, and Sahih Muslim 774 carries the same report from 'Abdullah. It is a general narration and is not attached to this verse; al-Qurtubi brings it only as a parallel use of the ear. No commentary fetched for 18:11 attaches a sound hadith to the verse itself. The parallel also marks a contrast. One sleep is blamed because it swallowed the time of prayer; the other was sent by Allah as shelter. What separates them is whose doing the sleep was.",
            "bn": "বর্ণনাটি সহীহ বুখারীতে আছে, আর সহীহ মুসলিম ৭৭৪-এও আবদুল্লাহ (রাঃ) থেকে একই বর্ণনা এসেছে। এটি সাধারণ একটি হাদীস, এ আয়াতের সঙ্গে যুক্ত নয়। কুরতুবী এনেছেন কেবল কানের আরেকটি ব্যবহার দেখাতে। ১৮:১১ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তুলনাটা একটা পার্থক্যও ধরিয়ে দেয়। এক ঘুম নিন্দিত, কারণ তা নামাজের সময় গিলে খেয়েছে। অন্য ঘুম আল্লাহ পাঠিয়েছেন আশ্রয় হিসেবে। তফাতটা এখানে: ঘুমটা কার কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted, and So Many",
          "bn": "গোনা বছর, অনেক বছর"
        },
        "p": [
          {
            "en": "Sinina 'adada: years, a number. At-Tabari reads 'adada as counted years, and parses it as an accusative governed by the verb darabna, We struck. Al-Qurtubi makes it an adjective of the years, meaning counted, and draws a sense from the choice: the purpose is to express a great many, because a small number does not need counting, since it is already known. He adds that al-'add is the verbal noun, while al-'adad is the name of the thing counted.",
            "bn": "সিনীনা 'আদাদা: বছর, এক সংখ্যা। তাবারী 'আদাদা' পড়েন গোনা বছর অর্থে। ব্যাকরণে তাঁর মতে শব্দটি যবরযুক্ত হয়েছে 'দারাবনা', আমি আঘাত করলাম, ক্রিয়াটির কারণে। কুরতুবী একে বছরের বিশেষণ ধরেন, অর্থাৎ গোনা বছর। আর এই শব্দ বাছাই থেকে একটা অর্থও বের করেন: উদ্দেশ্য অনেক বোঝানো। কারণ অল্প জিনিস গুনতে হয় না, সেটা এমনিতেই জানা। তিনি আরও বলেন, 'আদ্দ' হলো ক্রিয়াবাচক বিশেষ্য, আর 'আদাদ' হলো যা গোনা হয় তার নাম।"
          },
          {
            "en": "Others parse it differently. Al-Qurtubi relays Abu 'Ubayda, for whom 'adada is in the accusative as a verbal noun. Al-Baghawi gives two explanations without choosing: the number is mentioned for emphasis, or, as it was said, its mention points to many, since a few are not usually counted. Ibn Kathir and the Muyassar simply write many years. The grammarians differ on how the word stands in the sentence, while several of the glosses land on the same sense: a long stretch, long enough to be counted.",
            "bn": "অন্যরা ব্যাকরণ ভিন্নভাবে করেন। কুরতুবী আবু উবাইদার মত আনেন: তাঁর কাছে 'আদাদা' ক্রিয়াবাচক বিশেষ্য হিসেবে যবরযুক্ত। বাগাভী দুটো ব্যাখ্যা দেন, কোনোটি বেছে না নিয়ে। এক, সংখ্যার কথা এসেছে জোর দেওয়ার জন্য। দুই, 'বলা হয়', সংখ্যার উল্লেখ অনেক বোঝায়, কারণ সাধারণত অল্প জিনিস কেউ গোনে না। ইবন কাসীর আর মুয়াসসার সোজা লেখেন, বহু বছর। শব্দটি বাক্যে কীভাবে বসেছে, তা নিয়ে ব্যাকরণবিদদের মতভেদ আছে। তবে কয়েকটি ব্যাখ্যা একই অর্থে গিয়ে থামে: লম্বা এক সময়, যা গুনে রাখার মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sleep That Sheltered",
          "bn": "আশ্রয় হয়ে আসা ঘুম"
        },
        "p": [
          {
            "en": "How many years? As-Sa'di answers directly: 309 years. Al-Qurtubi reports that a group said Allah made the number of those years clear afterwards, when He said: and they remained in their cave 300 years and exceeded by nine. That is 18:25, which this article only points to. Here the verse says no more than that the years were counted, and leaves the figure for later in the surah.",
            "bn": "কত বছর? সা'দী সরাসরি উত্তর দেন: ৩০৯ বছর। কুরতুবী জানান, একদল বলেছেন, আল্লাহ পরে এই বছরগুলোর সংখ্যা স্পষ্ট করে দিয়েছেন, যখন তিনি বললেন: আর তারা তাদের গুহায় ছিল ৩০০ বছর, আর তার সঙ্গে আরও ৯ বছর। সেটা ১৮:২৫ আয়াত, এ লেখা শুধু সেদিকে ইশারা করে রাখছে। এখানে আয়াত এটুকুই বলে যে বছরগুলো গোনা ছিল। আসল সংখ্যাটা রেখে দেয় সূরার পরের অংশের জন্য।"
          },
          {
            "en": "As-Sa'di also asks what the sleep was for, and he names three things. In that sleep, he says, was protection for their hearts from agitation and fear, protection for them from their people, and a purpose: that it might be a clear sign. The first is inward, a calm for hearts that had reason to be afraid. The second is outward, a shelter from those they had withdrawn from. The third looks past the youths to everyone who would later hear their story.",
            "bn": "ঘুমটা কেন, এ প্রশ্নও তুলেছেন সা'দী। তিনি তিনটি কথা বলেন। তাঁর মতে, সেই ঘুমে ছিল তাদের অন্তরের হেফাজত, অস্থিরতা আর ভয় থেকে। ছিল তাদের জাতির হাত থেকে তাদের হেফাজত। আর উদ্দেশ্য ছিল, যেন এটা এক স্পষ্ট নিদর্শন হয়। প্রথমটা ভেতরের: ভয় পাওয়ার কারণ ছিল যে অন্তরের, তার জন্য প্রশান্তি। দ্বিতীয়টা বাইরের: যাদের ছেড়ে এসেছিল, তাদের থেকে আড়াল। তৃতীয়টা যুবকদের ছাড়িয়ে যায়, পৌঁছায় তাদের সবার কাছে, যারা পরে এ কাহিনি শুনবে।"
          },
          {
            "en": "His three reasons meet the third reading al-Qurtubi recorded, in which the striking is itself the answer to their prayer and the turning away of their people's harm. Whether the words mean sleep, a seal on the ears or an answered prayer, the commentators describe one mercy from different sides. Why they were raised again, and what the waking was meant to show, is the subject of 18:12, which comes straight after and is left to its place.",
            "bn": "সা'দীর তিনটি কারণ গিয়ে মেলে কুরতুবীর আনা তৃতীয় পাঠের সঙ্গে। সেখানে আঘাতটাই ছিল তাদের দোয়ার জবাব, তাদের জাতির অনিষ্ট দূর করে দেওয়া। শব্দগুলোর মানে ঘুম হোক, কানের সিলমোহর হোক, বা কবুল হওয়া দোয়া, তাফসীরকারেরা একই রহমত দেখছেন ভিন্ন ভিন্ন দিক থেকে। তাদের আবার কেন জাগানো হলো, জাগরণ দিয়ে কী দেখানো উদ্দেশ্য ছিল, সেটা ঠিক পরের আয়াত ১৮:১২-এর বিষয়। সে কথা সেখানেই থাক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cave Without an Address",
          "bn": "ঠিকানাহীন এক গুহা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an fills its note on these verses with reports of where the cave was and when the youths lived, and then gives its own verdict on that material: the understanding of no verse of the Qur'an depends on it, the reports differ so much that no categorical decision is possible, and there is no need to fix an exact location. It quotes Ibn Kathir: Allah told us of the cave and wanted us to understand it and reflect on it, and did not tell us where on earth it lies, because there is no benefit for us in that and no religious purpose.",
            "bn": "মাআরিফুল কুরআন এ আয়াতগুলোর আলোচনা ভরিয়ে তোলে গুহাটা কোথায় ছিল আর যুবকেরা কোন যুগে ছিল, সেসব বর্ণনা দিয়ে। তারপর ওই সব তথ্য নিয়ে নিজের রায় দেয়। কুরআনের কোনো আয়াতের অর্থ এর উপর নির্ভর করে না। বর্ণনাগুলোর মধ্যে এত অমিল যে নিশ্চিত কোনো সিদ্ধান্তে পৌঁছানো সম্ভব নয়। আর সঠিক জায়গা ঠিক করার কোনো প্রয়োজনও নেই। এরপর ইবন কাসীরের কথা উদ্ধৃত করে: আল্লাহ আমাদের গুহার কথা জানিয়েছেন, চেয়েছেন আমরা তা বুঝি আর তা নিয়ে ভাবি। পৃথিবীর কোন দেশে গুহাটা, তা জানাননি, কারণ এতে আমাদের কোনো উপকার নেই, কোনো দ্বীনি উদ্দেশ্যও নেই।"
          },
          {
            "en": "It also quotes Abu Hayyan: the narrators differ in their stories, and how the youths gathered and set out is described neither in an authentic hadith nor in the Qur'an. Ma'arif relays as well, from Ibn Kathir through Qatadah, a report in which Ibn 'Abbas speaks of bones seen in a cave in Byzantine lands; it is mentioned here and nothing is built on it. The verse itself says fi l-kahf, in the cave, and goes no further.",
            "bn": "আবু হাইয়ানের কথাও উদ্ধৃত হয়েছে: বর্ণনাকারীরা তাদের কাহিনি নিয়ে নানা কথা বলেন। কিন্তু তারা কীভাবে একত্র হলো, কীভাবে বের হলো, তা কোনো সহীহ হাদীসেও নেই, কুরআনেও নেই। মাআরিফ ইবন কাসীর থেকে কাতাদার সূত্রে একটি বর্ণনাও আনে, যেখানে ইবন আব্বাস (রাঃ) রোমান এলাকার এক গুহায় দেখা হাড়গোড় নিয়ে কথা বলেন। এখানে বর্ণনাটির শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না। আয়াত নিজে বলে 'ফিল কাহফ', গুহার ভেতরে, আর এর বেশি যায় না।"
          },
          {
            "en": "That restraint is itself a lesson in reading. The verse gives what the reader needs: that Allah acted, what He did, where, and for how long in the one sense that matters, a long count. The youths are praised, and the verse keeps its attention on them and on their Lord. A believer who has done what he can and called on Allah may be answered with a stillness he did not plan, and the years of it, counted by Allah, are not lost.",
            "bn": "এই সংযমটাই পড়ার একটা শিক্ষা। পাঠকের যা দরকার, আয়াত তা দিয়ে দেয়: আল্লাহ কাজটা করেছেন, কী করেছেন, কোথায় করেছেন, আর কতদিন, সেই একমাত্র অর্থে যা গুরুত্বপূর্ণ: লম্বা এক গোনা সময়। যুবকেরা প্রশংসিত, আয়াতের মনোযোগ তাদের উপর আর তাদের রবের উপর। যে মুমিন সাধ্যমতো চেষ্টা করে আল্লাহকে ডেকেছে, তার জবাব হয়তো আসবে এমন এক স্থিরতা হয়ে, যা সে পরিকল্পনা করেনি। আর আল্লাহর গুনে রাখা সেই বছরগুলো বৃথা যায় না।"
          }
        ]
      }
    ]
  },
  "18:13": {
    "sections": [
      {
        "h": {
          "en": "Told to You With the Truth",
          "bn": "সত্যসহ আপনাকে শোনানো কাহিনি"
        },
        "p": [
          {
            "en": "Nahnu naqussu 'alayka naba'ahum bil-haqq: It is We who relate to you their story in truth. Ibn Kathir and as-Sa'di both mark this verse as the point where the account turns to detail; Ibn Kathir's words are that from here Allah began to unfold the story and explain it. At-Tabari paraphrases it as Allah addressing His Prophet ﷺ: We relate to you, Muhammad, the report of these youths who took shelter in the cave, bil-haqq, which he glosses as with truthfulness and a certainty in which there is no doubt.",
            "bn": "নাহনু নাকুসসু আলাইকা নাবাআহুম বিলহাক্ক: আমিই আপনার কাছে তাদের বৃত্তান্ত সত্যসহ বর্ণনা করছি। ইবন কাসীর ও সা'দী দুজনেই বলেন, এই আয়াত থেকে কাহিনি বিস্তারিত বর্ণনার দিকে মোড় নেয়। ইবন কাসীরের ভাষায়, এখান থেকে আল্লাহ কাহিনিটি খুলে বলতে ও ব্যাখ্যা করতে শুরু করলেন। তাবারী আয়াতটিকে নবী ﷺ-এর প্রতি আল্লাহর সম্বোধন হিসেবে ব্যাখ্যা করেন: হে মুহাম্মাদ, গুহায় আশ্রয় নেওয়া এই যুবকদের খবর আমি আপনাকে শোনাচ্ছি বিলহাক্ক। এর অর্থ তিনি করেন সত্যতা আর এমন নিশ্চিত জ্ঞানের সঙ্গে, যাতে কোনো সন্দেহ নেই।"
          },
          {
            "en": "Al-Baghawi glosses naqussu as we recite to you, naba'ahum as the report of the Companions of the Cave, and bil-haqq as with truthfulness; as-Sa'di adds that there is no doubt or ambiguity in it from any angle. Al-Qurtubi explains why the assurance comes here. The previous verse, 18:12, spoke of which of the two parties best reckoned how long they stayed, which implied that people had differed over the youths' span of time. So Allah follows it, he says, with the statement that He knows the truth of what actually happened to them.",
            "bn": "বাগাভী নাকুসসু-র অর্থ করেন আমি আপনাকে পড়ে শোনাই, নাবাআহুম মানে গুহাবাসীদের খবর, আর বিলহাক্ক মানে সত্যতার সঙ্গে। সা'দী যোগ করেন, এতে কোনো দিক থেকেই সন্দেহ বা অস্পষ্টতা নেই। এই নিশ্চয়তা ঠিক এখানে কেন এল, কুরতুবী তা বুঝিয়ে দেন। আগের আয়াত ১৮:১২ বলেছিল, দুই দলের মধ্যে কারা তাদের অবস্থানকাল ঠিকঠাক হিসাব করতে পেরেছিল। এতে বোঝা যায়, যুবকদের কত সময় কেটেছে তা নিয়ে মানুষের মধ্যে মতভেদ হয়েছিল। তাই তাঁর মতে আল্লাহ এর পরেই জানিয়ে দিলেন, তাদের ব্যাপারে আসলে কী ঘটেছিল, তার সত্য তিনিই জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Fityah, a Small Band",
          "bn": "ফিতইয়াহ, ছোট্ট একটি দল"
        },
        "p": [
          {
            "en": "Innahum fityatun amanu bi-rabbihim: they were youths who believed in their Lord. Al-Baghawi and the Muyassar both render fityah as shubban, young men, and al-Qurtubi as young men and youths. Ma'arif al-Qur'an explains it as the plural of fata, someone young. At-Tabari keeps the Qur'an's word and identifies whom it means: the youths who took shelter in the cave, the ones about whom the leading men among the Prophet's own polytheist people had asked him. The verse, then, answers a question that had been put in Makkah.",
            "bn": "ইন্নাহুম ফিতইয়াতুন আমানূ বিরাব্বিহিম: তারা ছিল কয়েকজন যুবক, যারা নিজেদের রবের উপর ঈমান এনেছিল। বাগাভী ও মুয়াসসার দুজনেই ফিতইয়াহ শব্দের অর্থ করেন শুব্বান, অর্থাৎ তরুণ। কুরতুবী বলেন তরুণ ও কমবয়সী। মাআরিফুল কুরআন জানায়, শব্দটি ফাতা-র বহুবচন, যার মানে অল্পবয়সী কেউ। তাবারী কুরআনের শব্দটাই রেখে দেন, তবে কাদের কথা বলা হচ্ছে তা চিনিয়ে দেন: গুহায় আশ্রয় নেওয়া সেই যুবকেরা, যাদের ব্যাপারে নবী ﷺ-এর নিজের মুশরিক জাতির নেতারা তাঁকে প্রশ্ন করেছিল। অর্থাৎ আয়াতটি মক্কায় করা এক প্রশ্নের জবাব।"
          },
          {
            "en": "As-Sa'di draws a point from the form of the word. Fityah, he notes, is one of the plurals of paucity, and that indicates they were fewer than ten. The verse itself gives no number, and 18:22 sets out the guesses people would make and then says that their Lord knows their number best and only a few know them. His remark sets only an upper limit from grammar; the count itself the Qur'an leaves with Allah.",
            "bn": "সা'দী শব্দের গঠন থেকে একটা কথা বের করেন। তিনি বলেন, ফিতইয়াহ হলো স্বল্পসংখ্যা বোঝানো বহুবচনগুলোর একটি, আর এতে বোঝা যায় তারা দশজনের কম ছিল। আয়াত নিজে কোনো সংখ্যা বলে না। ১৮:২২ আয়াত মানুষের অনুমানগুলো তুলে ধরে, তারপর জানায় যে তাদের সংখ্যা তাদের রবই সবচেয়ে ভালো জানেন, আর অল্প কয়েকজন ছাড়া কেউ তাদের জানে না। সা'দীর কথাটা ব্যাকরণ থেকে শুধু একটা ঊর্ধ্বসীমা টানে। আসল সংখ্যাটা কুরআন আল্লাহর জ্ঞানের উপরই ছেড়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Young Answered First",
          "bn": "তরুণরাই কেন আগে সাড়া দিল"
        },
        "p": [
          {
            "en": "Ibn Kathir reads a pattern into the word. Youths, he says, are more ready to accept the truth and better guided to the path than the elders, who have grown obstinate and hardened in a false religion. That, he continues, is why most of those who answered Allah and His Messenger ﷺ were young, while the elders of Quraysh for the most part stayed on their religion and only a few of them became Muslims. In the same way, he concludes, Allah tells us that the Companions of the Cave were young men.",
            "bn": "ইবন কাসীর শব্দটির মধ্যে একটা ধারা দেখতে পান। তিনি বলেন, যুবকেরা সত্য গ্রহণে বেশি প্রস্তুত, পথের দিশাও তারা বেশি পায়। বয়স্কদের অবস্থা আলাদা, বাতিল দ্বীনের উপর থেকে থেকে তারা একগুঁয়ে আর কঠিন হয়ে গেছে। তাঁর মতে এ কারণেই আল্লাহ ও তাঁর রাসূল ﷺ-এর ডাকে যারা সাড়া দিয়েছিল তাদের বেশির ভাগ ছিল তরুণ। কুরাইশের বয়স্করা অধিকাংশই নিজেদের ধর্মে থেকে গিয়েছিল, তাদের অল্প কয়েকজনই ইসলাম গ্রহণ করেছিল। তিনি উপসংহার টানেন, ঠিক তেমনি আল্লাহ জানাচ্ছেন যে গুহাবাসীরা ছিল তরুণ।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Ibn Kathir and Abu Hayyan, turns the observation into counsel. The time ripe for correcting deeds and character, and for taking in guidance and righteousness, it says, is when a person is young. In old age, deeds and habits acquired earlier are so deeply rooted that, however plain the truth against them becomes, breaking loose from their shackles is very hard. It repeats Ibn Kathir's evidence: those Companions who answered the Prophet's call were, after all, mostly young people.",
            "bn": "মাআরিফুল কুরআন ইবন কাসীর ও আবু হাইয়ানের বরাতে এই পর্যবেক্ষণকে উপদেশে পরিণত করে। তার বক্তব্য, আমল আর চরিত্র শুধরে নেওয়ার, হিদায়াত ও নেক পথ আঁকড়ে ধরার আসল সময় যৌবন। বুড়ো বয়সে আগের অর্জিত আমল আর অভ্যাস এত গভীরে শিকড় গেড়ে বসে যে তার বিরুদ্ধে সত্য যত স্পষ্টই হোক, সেই শিকল ভেঙে বের হওয়া খুব কঠিন হয়ে পড়ে। প্রমাণ হিসেবে সে ইবন কাসীরের কথাটাই আবার আনে: নবী ﷺ-এর ডাকে যে সাহাবিরা সাড়া দিয়েছিলেন, তাঁদের বেশির ভাগই ছিলেন তরুণ।"
          },
          {
            "en": "Read closely, neither commentator faults age as such. Ibn Kathir's contrast is with elders who had hardened in falsehood, and his own words, only a few of them, mean that some did turn. What he describes is a tendency of the heart, not a closed door. Nor does the remark license contempt for the old, or flattery of the young; the verse praises these youths for what they believed, not for their years, and 18:14 shows the steadiness that faith still needed from Allah.",
            "bn": "খেয়াল করে পড়লে দেখা যায়, দুজনের কেউই শুধু বয়সকে দোষ দেন না। ইবন কাসীরের তুলনা সেই বয়স্কদের সঙ্গে, যারা বাতিলের উপর শক্ত হয়ে গিয়েছিল। তাঁর নিজের কথা, তাদের অল্প কয়েকজন, মানেই কেউ কেউ ফিরে এসেছিল। তিনি মনের একটা প্রবণতার কথা বলছেন, বন্ধ দরজার কথা নয়। এ কথা বয়স্কদের তুচ্ছ করারও অনুমতি দেয় না, তরুণদের তোষামোদেরও না। আয়াত এই যুবকদের প্রশংসা করছে তাদের ঈমানের জন্য, বয়সের জন্য নয়। আর ১৮:১৪ দেখায়, সেই ঈমানেরও আল্লাহর দেওয়া দৃঢ়তা দরকার ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Futuwwa Begins",
          "bn": "ফুতুওয়ার শুরু যেখানে"
        },
        "p": [
          {
            "en": "Al-Qurtubi hears more than age in the word. The verse, he says, judged them to have futuwwa, the quality of the true fata, when they believed without any intermediary. On that basis, he reports, the people of the language said: the head of futuwwa is faith. The noun that would normally describe youth here names a virtue, and the verse fixes where that virtue starts: not in courage or generosity first, but in belief in their Lord that no one handed them.",
            "bn": "কুরতুবী শব্দটিতে বয়সের চেয়ে বেশি কিছু শোনেন। তিনি বলেন, তারা যখন কোনো মাধ্যম ছাড়াই ঈমান আনল, তখন আয়াত তাদের ফুতুওয়ার রায় দিল। ফুতুওয়া হলো খাঁটি ফাতা-র গুণ। এই ভিত্তিতেই, তিনি জানান, ভাষাবিদেরা বলেছেন: ফুতুওয়ার মাথা হলো ঈমান। যে শব্দ সাধারণত যৌবন বোঝায়, এখানে তা একটি গুণের নাম হয়ে দাঁড়ায়। আর আয়াত ঠিক করে দেয় সেই গুণ কোথা থেকে শুরু: আগে সাহস বা দানশীলতা থেকে নয়, বরং রবের উপর এমন ঈমান থেকে, যা কেউ তাদের হাতে তুলে দেয়নি।"
          },
          {
            "en": "He then gathers definitions. Al-Junayd said futuwwa is giving freely, holding back harm and leaving off complaint. Others said it is avoiding what is forbidden and hastening to noble deeds, and still other things were said. He closes the list with a judgement: this saying is very good, because in meaning it takes in everything that has been said about futuwwa. His text does not make plain which definition he means, so the article leaves the judgement where he placed it, after the final definition.",
            "bn": "এরপর তিনি কয়েকটি সংজ্ঞা একত্র করেন। জুনায়দ বলেছেন, ফুতুওয়া হলো উদার হাতে দান করা, কষ্ট দেওয়া থেকে বিরত থাকা আর অভিযোগ ছেড়ে দেওয়া। অন্যরা বলেছেন, হারাম থেকে দূরে থাকা আর মহৎ কাজের দিকে দ্রুত এগিয়ে যাওয়া। আরও নানা কথাও বলা হয়েছে। তালিকা শেষ করে তিনি রায় দেন: এই কথাটি খুবই সুন্দর, কারণ ফুতুওয়া নিয়ে যা কিছু বলা হয়েছে, অর্থের দিক থেকে এটি সবকিছুকে ধারণ করে। কোন সংজ্ঞাটির কথা তিনি বলছেন, তাঁর লেখায় তা স্পষ্ট নয়। তাই এই লেখা রায়টিকে সেখানেই রাখছে, যেখানে তিনি রেখেছেন: সর্বশেষ উদ্ধৃত সংজ্ঞার পরে।"
          },
          {
            "en": "Ibn Kathir relays a small detail that shows where they started. Mujahid said, in a report he introduces with it has reached me, that some of them wore earrings in their ears, and that Allah then inspired them with their right guidance and gave them their piety. Mujahid names no source, so nothing is built on it beyond its plain hint: faith reached them as young men of their people's world, ornaments and all.",
            "bn": "ইবন কাসীর একটা ছোট খুঁটিনাটি আনেন, যা দেখায় তারা কোথা থেকে শুরু করেছিল। মুজাহিদ বলেছেন, আর কথাটা তিনি শুরু করেছেন 'আমার কাছে পৌঁছেছে' বলে, যে তাদের কারও কারও কানে দুল ছিল, তারপর আল্লাহ তাদের অন্তরে সঠিক পথের বোধ জাগিয়ে দিলেন আর তাদের তাকওয়া দান করলেন। মুজাহিদ কোনো উৎস বলেননি, তাই এর সোজা ইঙ্গিতটুকু ছাড়া এর উপর কিছু দাঁড় করানো হচ্ছে না: ঈমান যখন তাদের কাছে পৌঁছাল, তারা ছিল নিজের জাতির জগতেরই তরুণ, সাজসজ্জাসহ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Faith Their People Lacked",
          "bn": "জাতির কাছে যে ঈমান ছিল না"
        },
        "p": [
          {
            "en": "Amanu bi-rabbihim: they believed in their Lord. Ibn Kathir explains the belief as acknowledging His oneness and bearing witness that there is no god but He. As-Sa'di specifies it as belief in Allah alone, with no partner, apart from their people; their faith was not inherited from the community around them but held against it. The Muyassar pairs two verbs: they affirmed the truth of their Lord and carried out His command. Belief, on that reading, already includes obedience before the verse speaks of any increase.",
            "bn": "আমানূ বিরাব্বিহিম: তারা নিজেদের রবের উপর ঈমান এনেছিল। ইবন কাসীর এই ঈমানের ব্যাখ্যা দেন এভাবে: তারা তাঁর একত্ব স্বীকার করেছিল আর সাক্ষ্য দিয়েছিল যে তিনি ছাড়া কোনো ইলাহ নেই। সা'দী আরও নির্দিষ্ট করে বলেন, তারা ঈমান এনেছিল এক আল্লাহর উপর, যাঁর কোনো শরিক নেই, আর তা নিজেদের জাতিকে বাদ দিয়ে। অর্থাৎ এ ঈমান চারপাশের সমাজ থেকে উত্তরাধিকারসূত্রে পাওয়া নয়, বরং সেই সমাজের বিপরীতে দাঁড়িয়ে ধরে রাখা। মুয়াসসার দুটি ক্রিয়া পাশাপাশি রাখে: তারা রবকে সত্য বলে মেনেছিল আর তাঁর আদেশ পালন করেছিল। এ পাঠে বৃদ্ধির কথা আসার আগেই ঈমানের ভেতরে আনুগত্য ঢুকে আছে।"
          },
          {
            "en": "The next verse, 18:14, adds a further act of Allah and then lets the youths speak: wa-rabatna 'ala qulubihim, and We bound their hearts, when they stood and said that their Lord is the Lord of the heavens and the earth. Ibn Kathir, on that verse, says Allah gave them the patience to oppose their people and their city and to leave behind the comfortable life they had known. Where and before whom they stood is discussed in the article on 18:15 and is not repeated here.",
            "bn": "পরের আয়াত ১৮:১৪ আল্লাহর আরেকটি কাজের কথা জুড়ে দেয়, তারপর যুবকদের মুখে কথা তুলে দেয়: ওয়া রাবাতনা আলা কুলূবিহিম, আর আমি তাদের অন্তর বেঁধে দিলাম, যখন তারা দাঁড়িয়ে বলল যে তাদের রব আসমান ও যমীনের রব। ইবন কাসীর সেই আয়াতের আলোচনায় বলেন, আল্লাহ তাদের ধৈর্য দিয়েছিলেন, যাতে তারা নিজেদের জাতি আর শহরের বিরুদ্ধে দাঁড়াতে পারে এবং অভ্যস্ত আরামের জীবন পেছনে ফেলে আসতে পারে। তারা কোথায় আর কার সামনে দাঁড়িয়েছিল, তা ১৮:১৫ আয়াতের লেখায় আলোচিত হয়েছে, এখানে আর বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Increase Brought",
          "bn": "বাড়তি হিদায়াত যা এনে দিল"
        },
        "p": [
          {
            "en": "Wa-zidnahum huda: and We increased them in guidance. At-Tabari reads it as faith added to their faith in their Lord, and insight into their religion, and he names what that increase made possible. It carried them, he says, until they could bear to abandon their people's homes, to flee from among them with their religion to Allah, and to part with the ease and softness of the life they had for the roughness of staying in a mountain cave. For him the added guidance is measured by what it let them give up.",
            "bn": "ওয়া যিদনাহুম হুদা: আর আমি তাদের হিদায়াত বাড়িয়ে দিলাম। তাবারী এর অর্থ করেন, রবের প্রতি তাদের ঈমানের সঙ্গে আরও ঈমান যোগ হলো, আর দ্বীনের ব্যাপারে এল গভীর অন্তর্দৃষ্টি। এই বৃদ্ধি কী সম্ভব করেছিল, তাও তিনি বলে দেন। এর জোরেই তারা জাতির ঘরবাড়ি ছেড়ে যাওয়ার কষ্ট সইতে পেরেছিল, দ্বীন নিয়ে তাদের মাঝখান থেকে আল্লাহর দিকে পালাতে পেরেছিল। আরামের নরম জীবন ছেড়ে পাহাড়ের গুহায় থাকার কঠোরতা মেনে নিতে পেরেছিল। তাবারীর কাছে বাড়তি হিদায়াতের মাপ হলো, তা তাদের কতটা ছেড়ে দিতে সক্ষম করেছিল।"
          },
          {
            "en": "Al-Qurtubi locates the increase in action. Allah, he says, made righteous deeds easy for them: devoting themselves wholly to Allah, keeping their distance from people, and doing without the world; and this, he adds, is an increase beyond faith. As-Sa'di explains the causal link. Allah appreciated their faith, he writes, and because of their first being guided to faith He increased them in guidance, which he defines as beneficial knowledge and righteous action. He supports it with 19:76: and Allah increases in guidance those who are guided.",
            "bn": "কুরতুবী বৃদ্ধিটা খুঁজে পান আমলের মধ্যে। তিনি বলেন, আল্লাহ তাদের জন্য নেক আমল সহজ করে দিয়েছিলেন: পুরোপুরি আল্লাহর দিকে মনোনিবেশ, মানুষ থেকে দূরে থাকা আর দুনিয়ার প্রতি অনাসক্তি। তিনি যোগ করেন, এটা ঈমানের উপর বাড়তি কিছু। সা'দী কার্যকারণের সম্পর্কটা খুলে বলেন। তাঁর ভাষায়, আল্লাহ তাদের ঈমানের কদর করলেন। প্রথমে তারা ঈমানের পথ পেয়েছিল, আর সেই কারণেই আল্লাহ তাদের হিদায়াত বাড়িয়ে দিলেন। সেই হিদায়াতের সংজ্ঞা তিনি দেন উপকারী জ্ঞান আর নেক আমল। প্রমাণ হিসেবে আনেন ১৯:৭৬: যারা সৎপথে চলে, আল্লাহ তাদের হিদায়াত বাড়িয়ে দেন।"
          },
          {
            "en": "The shorter commentaries agree in substance. Al-Baghawi glosses the guidance as faith and insight; the Muyassar as guidance and steadfastness upon the truth. So the commentators lean in different directions, towards insight, deeds, knowledge or firmness, without contradicting each other. Al-Qurtubi also relays from as-Suddi a story about a shepherd's dog through which, as-Suddi says, their guidance was increased. He gives it no chain, the dog belongs to 18:18, and the article does not build on it.",
            "bn": "ছোট তাফসীরগুলোও মূল কথায় একমত। বাগাভী হিদায়াতের অর্থ করেন ঈমান ও অন্তর্দৃষ্টি, আর মুয়াসসার করে হিদায়াত এবং সত্যের উপর অবিচল থাকা। অর্থাৎ কেউ ঝোঁকেন অন্তর্দৃষ্টির দিকে, কেউ আমলের দিকে, কেউ জ্ঞানের দিকে, কেউ দৃঢ়তার দিকে, কিন্তু কেউ কারও বিরোধিতা করেন না। কুরতুবী সুদ্দীর বরাতে এক রাখালের কুকুরের একটি গল্পও আনেন, যার মাধ্যমে সুদ্দীর মতে তাদের হিদায়াত বেড়েছিল। তিনি এর কোনো সনদ দেননি, কুকুরের প্রসঙ্গ ১৮:১৮ আয়াতের, আর এই লেখা এর উপর কিছু দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith Has Degrees",
          "bn": "ঈমানেরও স্তর আছে"
        },
        "p": [
          {
            "en": "Ibn Kathir draws a doctrinal point from the phrase. More than one of the imams, he says, among them al-Bukhari, took this verse and others like it as evidence that faith increases, that people differ in their degrees of it, and that it grows and diminishes. He sets beside it 47:17, and those who are guided, He increases them in guidance and gives them their piety; 9:124, as for those who believe, it increased them in faith; and 48:4, that they might grow in faith along with their faith.",
            "bn": "ইবন কাসীর বাক্যটি থেকে আকীদার একটি কথা বের করেন। তিনি বলেন, একাধিক ইমাম, যাঁদের মধ্যে বুখারীও আছেন, এই আয়াত আর এর মতো অন্য আয়াতগুলোকে প্রমাণ হিসেবে নিয়েছেন যে ঈমান বাড়ে, ঈমানের স্তরে মানুষে মানুষে পার্থক্য হয়, আর ঈমান বাড়ে ও কমে। এর পাশে তিনি রাখেন ৪৭:১৭: যারা হিদায়াতের পথে চলে, তিনি তাদের হিদায়াত বাড়িয়ে দেন আর তাদের তাকওয়া দান করেন। রাখেন ৯:১২৪: যারা ঈমান এনেছে, এটি তাদের ঈমান বাড়িয়ে দিয়েছে। আর ৪৮:৪: যাতে তাদের ঈমানের সঙ্গে আরও ঈমান যুক্ত হয়।"
          },
          {
            "en": "The point is not abstract for the reader. If guidance can be added to, it can also be thinned. None of the commentaries fetched for this verse attaches a hadith to its words. The narrations Ibn Kathir brings in the same passage belong to the verses after it, about the youths meeting, fleeing and taking shelter; the one on fleeing with one's religion is quoted in the article on 18:15.",
            "bn": "পাঠকের জন্য কথাটা নিছক তত্ত্ব নয়। হিদায়াত যদি বাড়তে পারে, তবে ফিকেও হতে পারে। এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর শব্দের সঙ্গে কোনো হাদীস যুক্ত করেনি। একই আলোচনায় ইবন কাসীর যেসব বর্ণনা আনেন, সেগুলো পরের আয়াতগুলোর, যেখানে যুবকদের একত্র হওয়া, পালানো আর আশ্রয় নেওয়ার কথা। দ্বীন নিয়ে পালানোর হাদীসটি ১৮:১৫ আয়াতের লেখায় উদ্ধৃত হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before 'Isa (AS), or After",
          "bn": "ঈসা (আঃ)-এর আগে, নাকি পরে"
        },
        "p": [
          {
            "en": "When the youths lived is not settled. Ibn Kathir records that it has been mentioned they followed the religion of 'Isa ibn Maryam (AS), and adds, Allah knows best. His own view is that they apparently lived before Christianity altogether. Had they been Christians, he reasons, the Jewish rabbis would not have cared to preserve their story, given the divergence between the two. He links this to a report from Ibn 'Abbas he gave earlier in his commentary, which the article does not rest on, that the rabbis suggested the youths as one of the questions for the Prophet ﷺ.",
            "bn": "যুবকেরা কোন যুগের মানুষ, তা মীমাংসিত নয়। ইবন কাসীর উল্লেখ করেন, বলা হয়ে থাকে তারা ঈসা ইবন মারইয়াম (আঃ)-এর দ্বীনের অনুসারী ছিল, আর সঙ্গে যোগ করেন, আল্লাহই ভালো জানেন। তাঁর নিজের মত হলো, বাহ্যত তারা খ্রিস্টধর্মের সম্পূর্ণ আগের মানুষ। তাঁর যুক্তি, তারা খ্রিস্টান হলে দুই ধর্মের মধ্যে যে ব্যবধান, তার কারণে ইহুদি পণ্ডিতেরা তাদের কাহিনি সংরক্ষণে মাথা ঘামাত না। তিনি এর সঙ্গে তাফসীরের আগের অংশে আনা ইবন আব্বাসের একটি বর্ণনা জুড়ে দেন, যাতে আছে ইহুদি পণ্ডিতেরা নবী ﷺ-কে করার মতো প্রশ্নের মধ্যে এই যুবকদের কথাও বলেছিল। এই লেখা সেই বর্ণনার উপর ভর করে না।"
          },
          {
            "en": "Both positions are left standing; Ibn Kathir himself closes with Allah knows best, and the questions put to the Prophet ﷺ are taken up on 18:23 and 18:24. The names, the king and the city that the reports supply are set out, with their weaknesses, in the article on 18:10. Whatever era they belonged to, the verse describes these youths and the people they left, and licenses nothing against any living person or community, Jews and Christians included, and nothing against the old.",
            "bn": "দুটি মতই যেমন আছে তেমন রাখা হলো। ইবন কাসীর নিজেও শেষ করেন 'আল্লাহই ভালো জানেন' বলে। নবী ﷺ-কে করা প্রশ্নগুলোর আলোচনা আছে ১৮:২৩ ও ১৮:২৪ আয়াতে। বর্ণনাগুলো যেসব নাম, রাজা আর শহরের কথা জোগায়, সেগুলো তাদের দুর্বলতাসহ ১৮:১০ আয়াতের লেখায় তুলে ধরা হয়েছে। তারা যে যুগেরই হোক, আয়াত এই যুবকদের আর তাদের ছেড়ে আসা জাতির কথা বলছে। ইহুদি ও খ্রিস্টানসহ কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না, বয়স্কদের বিরুদ্ধেও না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Step Met With More",
          "bn": "এক পা এগোলে আরও পাওয়া"
        },
        "p": [
          {
            "en": "The verse is short, and its order carries its lesson. Belief is ascribed to the youths: amanu, they believed. The increase is ascribed to Allah: zidnahum, We increased them. As-Sa'di makes the link explicit, that the increase came because of their first guidance, and at-Tabari shows what it was worth: enough to trade a soft life for a cave. 18:14 then adds the binding of their hearts before they spoke. At each stage what they did was met with more than they had brought.",
            "bn": "আয়াতটি ছোট, আর এর ক্রমের মধ্যেই শিক্ষা। ঈমান আনার কাজটা যুবকদের: আমানূ, তারা ঈমান আনল। বাড়িয়ে দেওয়ার কাজটা আল্লাহর: যিদনাহুম, আমি তাদের বাড়িয়ে দিলাম। সা'দী সম্পর্কটা স্পষ্ট করে দেন, বৃদ্ধি এসেছিল তাদের প্রথম হিদায়াতের কারণে। আর তাবারী দেখান তার মূল্য কত ছিল: নরম জীবনের বদলে একটা গুহা বেছে নেওয়ার মতো যথেষ্ট। এরপর ১৮:১৪ আয়াত জানায়, কথা বলার আগে তাদের অন্তর বেঁধে দেওয়া হয়েছিল। প্রতিটি ধাপে তারা যা করেছিল, তার জবাবে তারা পেয়েছিল নিজেদের আনা পুঁজির চেয়ে বেশি।"
          },
          {
            "en": "That makes the verse a question to the reader rather than only a report about the past. What it describes is how guidance grows in anyone: through acting on what one already believes. The young reader is met by youths who did not wait to be older. The older reader is met by the elders of Quraysh who, in Ibn Kathir's words, were few but did become Muslims. The door the verse describes is the same for both.",
            "bn": "তাই আয়াতটি শুধু অতীতের খবর নয়, পাঠকের সামনে একটা প্রশ্নও। এতে যা বর্ণিত, তা যে কারও মধ্যে হিদায়াত বাড়ার পথ: যা বিশ্বাস করি, সে অনুযায়ী আমল করা। তরুণ পাঠক এখানে দেখা পান এমন যুবকদের, যারা বয়স বাড়ার অপেক্ষায় বসে থাকেনি। বয়স্ক পাঠক দেখা পান কুরাইশের সেই বয়স্কদের, ইবন কাসীরের ভাষায় যারা সংখ্যায় অল্প, তবু ইসলাম গ্রহণ করেছিলেন। আয়াত যে দরজার কথা বলে, তা দুজনের জন্যই একই।"
          }
        ]
      }
    ]
  },
  "18:15": {
    "sections": [
      {
        "h": {
          "en": "Hearts Tied Before Speaking",
          "bn": "মুখ খোলার আগে বাঁধা হৃদয়"
        },
        "p": [
          {
            "en": "This verse is the second half of a speech that begins in 18:14, which opens with what made it possible: wa-rabatna 'ala qulubihim, and We bound their hearts. At-Tabari explains it as: We inspired them with patience and strengthened their hearts with the light of faith, until their souls turned away from the easy living they had known. He cites Qatada: bound them with faith. As-Sa'di reads it as Allah making them patient and steady and setting their hearts at rest in that alarming situation, which he counts among His kindnesses to them.",
            "bn": "এ আয়াত একটি বক্তব্যের দ্বিতীয় অংশ। বক্তব্য শুরু হয়েছে ১৮:১৪ আয়াতে, আর সে আয়াতের শুরুতেই আছে সেই জিনিস, যা এ কথা বলা সম্ভব করেছিল: ওয়া রাবাতনা আলা কুলূবিহিম, আর আমি তাদের হৃদয় বেঁধে দিলাম। তাবারীর ব্যাখ্যায়, আল্লাহ তাদের অন্তরে ধৈর্য ঢেলে দিলেন, ঈমানের নূরে তাদের হৃদয় শক্ত করলেন। ফলে যে আরামের জীবনে তারা অভ্যস্ত ছিল, তা থেকে তাদের মন উঠে গেল। তিনি কাতাদার কথা আনেন: ঈমান দিয়ে বেঁধে দিলেন। সা'দীর মতে আল্লাহ তাদের ধৈর্য আর দৃঢ়তা দিলেন, সেই ভয়ংকর মুহূর্তে তাদের অন্তরে প্রশান্তি দিলেন। তাঁর কাছে এটা তাদের প্রতি আল্লাহর অনুগ্রহেরই অংশ।"
          },
          {
            "en": "Al-Qurtubi explains the image. Fear and a failing spirit resemble a coming undone, so firmness of soul and strength of resolve are fittingly likened to tying; hence a man who does not fall apart in fright or in war is called rabit al-ja'sh, tied of heart. He links the phrase to the binding of the heart of the mother of Musa (AS), in 28:10, and to 8:11: that He might bind your hearts and plant your feet firm. The order is worth noticing. The hearts are tied first, and only then does the tongue say what 18:14 and this verse say.",
            "bn": "ছবিটা কুরতুবী খুলে বলেন। ভয় আর মনোবল ভেঙে পড়া অনেকটা বাঁধন খুলে যাওয়ার মতো। তাই মনের দৃঢ়তা আর সংকল্পের জোরকে বাঁধার সঙ্গে তুলনা করা মানানসই। এ থেকেই বলা হয় রাবিতুল জা'শ, অর্থাৎ এমন মানুষ, যে ভয়ে বা যুদ্ধে ভেঙে পড়ে না। তিনি কথাটা মিলিয়ে দেখান মূসা (আঃ)-এর মায়ের হৃদয় বেঁধে দেওয়ার সঙ্গে, ২৮:১০ আয়াতে, আর ৮:১১ আয়াতের সঙ্গে: যাতে তিনি তোমাদের হৃদয় বেঁধে দেন আর পা দৃঢ় রাখেন। ক্রমটা খেয়াল করার মতো। আগে হৃদয় বাঁধা হলো, তারপর জবান থেকে বেরোল ১৮:১৪ আর এ আয়াতের কথাগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the King, or Apart",
          "bn": "রাজার সামনে, নাকি নিজেদের মাঝে"
        },
        "p": [
          {
            "en": "Idh qamu: when they stood. Where they stood is not settled. At-Tabari says it was when they stood before the tyrant king, who reproached them for abandoning the worship of his gods. Their reply, in his paraphrase, was that their Lord is the King of the heavens and the earth, that the king's gods are themselves lorded over, and that they may not leave the worship of the Lord to worship what is lorded. Ibn Kathir has the same scene: their people informed on them, the king summoned them, and they answered with the truth and called him to Allah.",
            "bn": "ইয কামূ: যখন তারা দাঁড়াল। কোথায় দাঁড়াল, তা নিয়ে একমত নেই। তাবারী বলেন, এ সেই সময়, যখন তারা জালিম রাজার সামনে দাঁড়িয়েছিল। রাজা তাদের তিরস্কার করছিল তার দেবতাদের ইবাদত ছেড়ে দেওয়ার জন্য। তাবারীর ভাষ্যে তাদের জবাব ছিল এমন: আমাদের রব আসমান-জমিনের মালিক। তোমার দেবতারা নিজেরাই প্রতিপালিত। রবের ইবাদত ছেড়ে যে প্রতিপালিত, তার ইবাদত করা আমাদের জন্য জায়েয নয়। ইবন কাসীরের বর্ণনাতেও একই দৃশ্য। তাদের জাতির লোকেরা রাজার কাছে তাদের কথা লাগিয়ে দেয়। রাজা তাদের ডেকে পাঠায়, আর তারা সত্য কথাই বলে এবং রাজাকে আল্লাহর দিকে ডাকে।"
          },
          {
            "en": "Al-Qurtubi gives the phrase three possible meanings. It may describe their standing before the disbelieving king, a place that needed a tied heart because they defied his religion and set aside their fear of him for Allah's sake. It may be, as some said, that they were sons of the city's notables who gathered outside it without having arranged to, and then stood up together and declared it. Or the standing may express their rising with resolve to flee to Allah and break with people, as a man is said to rise to a matter he takes up in earnest. He leaves the three side by side.",
            "bn": "কুরতুবী কথাটার তিনটি সম্ভাব্য অর্থ দেন। এক, এটা কাফির রাজার সামনে তাদের দাঁড়ানোর বর্ণনা। সে জায়গায় হৃদয় বাঁধা থাকা দরকার ছিল, কারণ তারা রাজার ধর্মের বিরোধিতা করেছিল আর আল্লাহর জন্য রাজার ভয় ঝেড়ে ফেলেছিল। দুই, কেউ কেউ বলেছেন, তারা ছিল ওই শহরের গণ্যমান্য লোকদের সন্তান। কোনো পূর্বপরিকল্পনা ছাড়াই শহরের বাইরে তারা একত্র হয়, তারপর সবাই মিলে দাঁড়িয়ে কথাটা ঘোষণা করে। তিন, দাঁড়ানো এখানে সংকল্পের প্রকাশ: আল্লাহর দিকে পালিয়ে যাওয়ার আর মানুষের সঙ্গ ছাড়ার দৃঢ় ইচ্ছা। যেমন বলা হয়, অমুক লোক কাজটার জন্য উঠে দাঁড়াল, অর্থাৎ পুরো উদ্যমে লেগে গেল। তিনটি অর্থই তিনি পাশাপাশি রেখে দেন।"
          },
          {
            "en": "To whom 18:15 was spoken is a further question. Al-Qurtubi and the Muyassar both introduce it with the same words: some of them said to others. At-Tabari says only that Allah is reporting the youths' words. Ma'arif al-Qur'an follows Ibn Kathir's scene for 18:14 and places it in the court of a cruel, idol-worshipping king, a matter of life and death, where love and awe of Allah prevailed over their hearts. Whether the words were said to the king or among themselves, the claim they make and the question they ask are the same.",
            "bn": "১৮:১৫ আয়াতের কথাগুলো কাকে বলা হয়েছিল, সেটা আলাদা প্রশ্ন। কুরতুবী আর মুয়াসসার দুজনেই আয়াতটির শুরুতে একই কথা জুড়ে দেন: তাদের কেউ কেউ অন্যদের বলল। তাবারী শুধু এটুকু বলেন যে আল্লাহ যুবকদের কথা জানাচ্ছেন। মাআরিফুল কুরআন ১৮:১৪ আয়াতের বেলায় ইবন কাসীরের দৃশ্যটাই নেয়। তার বর্ণনায় এক নিষ্ঠুর, মূর্তিপূজারি রাজার দরবার, যেখানে জীবন-মরণের প্রশ্ন। সেখানে আল্লাহর ভালোবাসা আর ভয় তাদের হৃদয়ে প্রবল হয়ে ওঠে। কথাগুলো রাজাকে বলা হোক বা নিজেদের মধ্যে, দাবিটা আর প্রশ্নটা একই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Our People, Our Own Town",
          "bn": "আমাদেরই জাতি, আমাদেরই শহর"
        },
        "p": [
          {
            "en": "Ha'ula'i qawmuna: these, our people. Al-Qurtubi glosses qawmuna as the people of our age and our land, and al-Baghawi as the people of their town. The youths do not disown the word. They name these people as their own, and then say what those people have done: ittakhadhu min dunihi aliha, they have taken gods besides Him. Al-Baghawi says the gods are the idols they worship, and al-Qurtubi adds the charge: they worshipped the idols out of imitation, taqlidan, without any proof.",
            "bn": "হা-উলা-ই কাওমুনা: এরা, আমাদের জাতি। কুরতুবী কাওমুনার ব্যাখ্যা দেন আমাদের যুগের আর আমাদের দেশের মানুষ, আর বাগাভী বলেন তাদের শহরের লোক। যুবকেরা শব্দটা থেকে নিজেদের আলাদা করে নেয় না। এদের তারা নিজেদের লোক বলেই ডাকে, তারপর বলে এরা কী করেছে: ইত্তাখাযূ মিন দূনিহী আলিহা, তাঁকে ছেড়ে এরা অনেক ইলাহ বানিয়ে নিয়েছে। বাগাভী বলেন, এই ইলাহ মানে সেসব মূর্তি, যাদের তারা পূজা করে। কুরতুবী অভিযোগটাও যোগ করেন: তারা মূর্তিপূজা করত তাকলীদ করে, অর্থাৎ দেখাদেখি, কোনো প্রমাণ ছাড়া।"
          },
          {
            "en": "The wording sets the two verses against each other. In 18:14 the youths said lan nad'uwa min dunihi ilahan, never will we call on any god besides Him, with ilah in the singular; here their people have taken aliha, gods in the plural, and the same min dunihi, besides Him, stands in both. As-Sa'di describes the turn. Having spoken of the faith and guidance Allah had favoured them with, they looked at what their people were upon and detested it, and made clear that their people were not on certainty in their affair but in the depths of ignorance and error.",
            "bn": "শব্দের গাঁথুনিতে দুই আয়াত মুখোমুখি দাঁড়িয়ে যায়। ১৮:১৪ আয়াতে যুবকেরা বলেছিল, লান নাদউওয়া মিন দূনিহী ইলাহা: তাঁকে ছেড়ে আমরা কখনো কোনো ইলাহকে ডাকব না। সেখানে ইলাহ একবচন। এখানে তাদের জাতি বানিয়েছে আলিহা, বহুবচন। আর মিন দূনিহী, তাঁকে ছেড়ে, কথাটা দুই জায়গাতেই আছে। সা'দী এই মোড়টা বর্ণনা করেন। আল্লাহ তাদের যে ঈমান আর হেদায়েত দিয়ে অনুগ্রহ করেছিলেন, সে কথা বলার পর তারা তাকাল নিজেদের জাতির অবস্থার দিকে। তা দেখে তাদের মনে ঘৃণা জাগল। তারা পরিষ্কার করে দিল, তাদের জাতি নিজেদের বিষয়ে কোনো নিশ্চিত জ্ঞানের ওপর নেই, বরং চরম অজ্ঞতা আর গোমরাহিতে ডুবে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof for What, Exactly",
          "bn": "প্রমাণ আসলে কিসের"
        },
        "p": [
          {
            "en": "Lawla ya'tuna 'alayhim bi-sultanin bayyin: why do they not bring for them a clear sultan? At-Tabari notices a difficulty in 'alayhim, for them. The pronoun refers to the gods, yet gods are not something a proof is brought for or asked about; what is asked of the worshippers is a proof for their worship. So, he says, something is left unsaid and understood from what is said, and the meaning is: why do they not bring a clear proof for their worshipping them and their taking them as gods besides Allah?",
            "bn": "লাওলা ইয়া'তূনা আলাইহিম বিসুলতানিম বাইয়িন: এদের পক্ষে তারা স্পষ্ট কোনো সুলতান আনে না কেন? আলাইহিম, অর্থাৎ এদের পক্ষে, শব্দটায় তাবারী একটা জটিলতা লক্ষ করেন। সর্বনামটা ফিরেছে দেবতাদের দিকে। অথচ দেবতাদের পক্ষে প্রমাণ আনা হয় না, তাদের কাছে প্রমাণ চাওয়াও হয় না। প্রমাণ চাওয়া হয় পূজারিদের কাছে, তাদের পূজার পক্ষে। তাই তাবারী বলেন, এখানে কিছু কথা উহ্য আছে, যা বলা কথা থেকেই বোঝা যায়। পুরো অর্থ দাঁড়ায়: আল্লাহকে ছেড়ে এদের পূজা করা আর এদের ইলাহ বানানোর পক্ষে তারা স্পষ্ট প্রমাণ আনে না কেন?"
          },
          {
            "en": "Al-Qurtubi records both directions. His main gloss is a proof for their worship of the idol. He then gives, introduced as qila, it has been said, the reading that 'alayhim returns to the gods themselves: why have they not set up clear evidence about the idols, that they really are gods? Al-Baghawi and the Muyassar both take it as a proof for their worship. They differ over what the proof would concern, the worship or the worshipped, but both leave the burden on the claimants.",
            "bn": "কুরতুবী দুই দিকই উল্লেখ করেন। তাঁর মূল ব্যাখ্যা হলো, মূর্তিপূজার পক্ষে প্রমাণ। তারপর কীলা, অর্থাৎ বলা হয়েছে, এই শব্দে তিনি আরেকটি পাঠ আনেন: আলাইহিম ফিরেছে খোদ দেবতাদের দিকে। তখন অর্থ হয়, মূর্তিগুলো যে সত্যিই ইলাহ, তার পক্ষে তারা কোনো স্পষ্ট দলিল দাঁড় করায় না কেন? বাগাভী আর মুয়াসসার দুজনেই প্রথম অর্থটা নেন, পূজার পক্ষে প্রমাণ। দুই পাঠের তফাত প্রমাণের বিষয় নিয়ে: পূজা, নাকি যার পূজা হয়। কিন্তু দুই পাঠেই দায়টা দাবিদারদের কাঁধে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Demand Left Unanswered",
          "bn": "যে দাবির জবাব আসেনি"
        },
        "p": [
          {
            "en": "Lawla here means halla, why not: al-Qurtubi, al-Baghawi and Ibn Kathir all gloss it so. Al-Qurtubi adds that it is an urging meant as ta'jiz, a showing of inability, and draws the consequence: since they could not produce such a proof, their claim did not need to be attended to. As-Sa'di agrees: they have no way to a proof for the falsehood they are upon, and what they hold is only a fabrication against Allah. Ibn Kathir paraphrases the question: why have they not established a clear, sound evidence that the way they took is right?",
            "bn": "লাওলা এখানে হাল্লা অর্থে, মানে কেন নয়। কুরতুবী, বাগাভী আর ইবন কাসীর তিনজনেই এভাবে ব্যাখ্যা করেন। কুরতুবী যোগ করেন, এটা তাগিদ, তবে উদ্দেশ্য তা'জীয, অক্ষমতা প্রকাশ করে দেওয়া। এর ফলও তিনি টেনে আনেন: তারা যখন এমন প্রমাণ হাজির করতে পারল না, তখন তাদের দাবিতে কান দেওয়ার দরকার রইল না। সা'দীও একমত। যে বাতিলের ওপর তারা আছে, তার পক্ষে প্রমাণে পৌঁছানোর কোনো পথ তাদের নেই। তাদের বিশ্বাস আল্লাহর নামে বানানো কথা ছাড়া কিছু নয়। ইবন কাসীর প্রশ্নটাকে এভাবে বলেন: তারা যে পথ ধরেছে তা যে ঠিক, তার পক্ষে স্পষ্ট ও সঠিক দলিল তারা দাঁড় করাল না কেন?"
          },
          {
            "en": "What is a sultan? At-Tabari glosses it as a clear proof, hujja bayyina, and says the people of interpretation said the like; then he cites Qatada, who said: a clear excuse. The Qur'an uses the word this way more than once against the worship of other gods. In 12:40 Yusuf (AS) tells his fellow prisoners that what they worship besides Him are only names they and their fathers have named, for which Allah has sent down no sultan; 7:71 and 53:23 carry the same phrase. And 37:156 asks: or do you have a clear sultan?",
            "bn": "সুলতান কী? তাবারী এর ব্যাখ্যা দেন হুজ্জাতুন বাইয়িনা, অর্থাৎ স্পষ্ট প্রমাণ। তিনি বলেন, তাফসীরকারেরাও এমনই বলেছেন। তারপর কাতাদার কথা আনেন: স্পষ্ট ওজর। অন্য ইলাহের পূজার বিরুদ্ধে কুরআন শব্দটা এই অর্থে একাধিকবার ব্যবহার করেছে। ১২:৪০ আয়াতে ইউসুফ (আঃ) কারাগারের দুই সঙ্গীকে বলেন, আল্লাহকে ছেড়ে তোমরা যাদের পূজা কর, তারা কিছু নাম মাত্র, যা তোমরা আর তোমাদের বাপদাদারা রেখেছ। এগুলোর পক্ষে আল্লাহ কোনো সুলতান নাজিল করেননি। ৭:৭১ আর ৫৩:২৩ আয়াতেও একই কথা আছে। আর ৩৭:১৫৬ আয়াত প্রশ্ন করে: নাকি তোমাদের কাছে কোনো স্পষ্ট সুলতান আছে?"
          },
          {
            "en": "Another point comes from the speech itself. The youths do not only ask for proof; in 18:14 they gave their own first. As-Sa'di says they reasoned from His lordship to His sole right to worship: He who created them, provided for them and raised them is the Creator of the heavens and the earth, alone in creating them, not idols that create nothing, provide nothing and own neither harm nor benefit. The demand for a clear proof comes from people who had already stated theirs.",
            "bn": "বক্তব্য থেকেই আরেকটা কথা বেরিয়ে আসে। যুবকেরা শুধু প্রমাণ চায়নি, ১৮:১৪ আয়াতে আগে নিজেদের প্রমাণ পেশ করেছে। সা'দী বলেন, তারা তাঁর রুবূবিয়্যাত থেকে দলিল টেনেছে তাঁর একক ইবাদতের হকের পক্ষে। যিনি আমাদের সৃষ্টি করেছেন, রিজিক দিয়েছেন, লালনপালন করেছেন, তিনিই আসমান-জমিনের স্রষ্টা। এসব বিশাল সৃষ্টি তিনি একাই করেছেন। মূর্তিরা কিছু সৃষ্টি করে না, রিজিক দেয় না, কোনো ক্ষতি বা উপকারের মালিকও নয়। তাই স্পষ্ট প্রমাণের দাবি এসেছে এমন মানুষদের মুখ থেকে, যারা নিজেদের প্রমাণ আগেই বলে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Partner Invented for Him",
          "bn": "তাঁর নামে বানানো শরিক"
        },
        "p": [
          {
            "en": "Fa-man azlamu mimmani ftara 'ala llahi kadhiba: and who is more unjust than whoever invents a lie about Allah? At-Tabari explains it as: who is more given to transgression and to associating others with Allah than whoever fabricated and conjectured a lie about Allah, and set up a partner with Allah in His authority, fi sultanihi, worshipping it besides Him and taking it as a god. The word sultan, which the youths asked their people for, returns in his gloss as the authority their people had falsely shared out.",
            "bn": "ফামান আযলামু মিম্মানিফতারা আলাল্লাহি কাযিবা: আল্লাহর নামে যে মিথ্যা রচনা করে, তার চেয়ে বড় জালিম আর কে? তাবারীর ব্যাখ্যায়: তার চেয়ে বেশি সীমালঙ্ঘনকারী আর আল্লাহর সঙ্গে বেশি শরিককারী কে, যে আল্লাহর নামে মিথ্যা বানিয়েছে, অনুমানে কথা গড়েছে, আর আল্লাহর সঙ্গে তাঁর কর্তৃত্বে, ফী সুলতানিহী, শরিক দাঁড় করিয়েছে? সে তাঁকে ছেড়ে ওই শরিকের পূজা করে, তাকে ইলাহ বানায়। যুবকেরা তাদের জাতির কাছে যে সুলতান চেয়েছিল, তাবারীর ব্যাখ্যায় সেই শব্দটাই ফিরে আসে। এবার তা আল্লাহর সেই কর্তৃত্ব, যার ভাগ ওই লোকেরা মিথ্যা করে অন্যকে দিয়েছিল।"
          },
          {
            "en": "The others name the lie. The Muyassar: there is none more unjust than whoever fabricates the lie against Allah by ascribing a partner to Him in His worship. Al-Baghawi: and claimed that He has a partner and a son. As-Sa'di calls this the greatest of wrongs, and Ibn Kathir gives the youths' meaning as: no, they are wrongdoers and liars in saying that. The question man azlamu, who is more unjust, recurs across the Qur'an in several forms. The article on 10:17 traces those forms, so they are not surveyed again here.",
            "bn": "অন্যরা মিথ্যাটার নাম বলে দেন। মুয়াসসার বলে, ইবাদতে আল্লাহর শরিক আছে বলে যে তাঁর নামে মিথ্যা বানায়, তার চেয়ে বড় জালিম কেউ নেই। বাগাভী বলেন, আর যে দাবি করে তাঁর শরিক আছে, সন্তান আছে। সা'দী একে সবচেয়ে বড় জুলুম বলেন। ইবন কাসীরের ভাষ্যে যুবকদের কথার মর্ম: বরং তারাই জালিম, এ কথা বলে তারা মিথ্যা বলছে। মান আযলামু, অর্থাৎ কে বেশি জালিম, প্রশ্নটা কুরআনে নানা রূপে বারবার এসেছে। সেই রূপগুলোর খোঁজ নেওয়া হয়েছে ১০:১৭ আয়াতের প্রবন্ধে, তাই এখানে আবার সে তালিকা দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Respite That Became Escape",
          "bn": "অবকাশ হলো পালানোর পথ"
        },
        "p": [
          {
            "en": "Ibn Kathir continues with a report he introduces as fa-yuqal, it is said. When they called their king to faith in Allah, he refused them, threatened them, ordered that the adornment of their people be stripped from them, and gave them time to reconsider, hoping they would return to the religion they had been on. He reads that delay as a kindness from Allah to them, because in that respite they found their way to flee from him, escaping with their religion from the trial. It is a report, marked as one, and the verse itself does not narrate it.",
            "bn": "ইবন কাসীর এরপর একটি বর্ণনা আনেন, শুরু করেন ফায়ুকাল, অর্থাৎ বলা হয়, এই শব্দে। তারা যখন রাজাকে আল্লাহর প্রতি ঈমানের দাওয়াত দিল, রাজা তা ফিরিয়ে দিল। তাদের হুমকি দিল, ভয় দেখাল। তাদের গা থেকে তাদের জাতির সাজসজ্জার পোশাক খুলে নেওয়ার হুকুম দিল। তারপর ভেবে দেখার জন্য সময় দিল, এই আশায় যে তারা আগের ধর্মে ফিরে আসবে। ইবন কাসীর এই অবকাশকে দেখেন তাদের প্রতি আল্লাহর মেহেরবানি হিসেবে। কারণ ওই সময়ের মধ্যেই তারা রাজার কাছ থেকে পালানোর পথ পেয়ে যায়, ফিতনা থেকে নিজেদের দ্বীন নিয়ে সরে পড়ে। এটা একটি বর্ণনা, সেভাবেই চিহ্নিত, আয়াত নিজে এ ঘটনা বলে না।"
          },
          {
            "en": "From it he draws a ruling: this is what is prescribed when trials befall people, that a servant flees from them fearing for his religion. He supports it with a hadith, without naming its collector. It is in al-Bukhari's Sahih, number 19, and in the quranx English reads: \"Narrated Abu Said Al-Khudri: Allah's Messenger (ﷺ) said, 'A time will soon come when the best property of a Muslim will be sheep which he will take on the top of mountains and the places of rainfall (valleys) so as to flee with his religion from afflictions.'\" It is a general narration, not one attached to this verse.",
            "bn": "এ থেকে তিনি একটি বিধান টানেন: মানুষের মধ্যে ফিতনা দেখা দিলে শরিয়তের পথ এটাই যে বান্দা নিজের দ্বীনের ভয়ে তাদের কাছ থেকে পালিয়ে যাবে। এর সমর্থনে তিনি একটি হাদীস আনেন, তবে সংকলকের নাম বলেন না। হাদীসটি সহীহ বুখারীতে আছে, নম্বর ১৯। কুরানএক্সের ইংরেজির অনুবাদ: আবু সাঈদ খুদরী (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন, 'শীঘ্রই এমন সময় আসবে, যখন মুসলিমের সবচেয়ে ভালো সম্পদ হবে কিছু ভেড়া, যা নিয়ে সে পাহাড়ের চূড়ায় আর বৃষ্টির জায়গায় (উপত্যকায়) চলে যাবে, ফিতনা থেকে নিজের দ্বীন নিয়ে পালাতে।' এটা একটা সাধারণ বর্ণনা, এ আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "Ibn Kathir then fences the ruling. In such a state withdrawal from people is prescribed, and it is not prescribed in any other, because of what it loses: the congregations and the Friday prayer. None of the tafsirs read for this verse attaches a sound hadith to the verse itself. The youths' actual withdrawal to the cave is the subject of 18:16, the verse that follows.",
            "bn": "তারপর ইবন কাসীর বিধানটার সীমা টেনে দেন। এমন অবস্থায় মানুষের সঙ্গ ছেড়ে নির্জনে চলে যাওয়া শরিয়তসম্মত। অন্য কোনো অবস্থায় নয়, কারণ তাতে হাতছাড়া হয় জামাআত আর জুমআ। এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। আর যুবকদের গুহায় সরে যাওয়ার কথা আছে পরের আয়াতে, ১৮:১৬।"
          }
        ]
      },
      {
        "h": {
          "en": "A Past People, Not a Label",
          "bn": "অতীতের জাতি, কারও তকমা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The people the youths describe are a past people, in a story the Qur'an tells about them, and the verse reports what the youths said about their own town in their own time. It licenses nothing against any living person or community. No one today may be called an idolater, or treated as one, on the strength of this verse. What it hands on is not a label for others but a question, and the question was asked by a few young people of their own families and neighbours.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। যুবকেরা যে জাতির কথা বলছে, তারা অতীতের এক জাতি। কুরআন তাদের নিয়ে একটি কাহিনি বলছে, আর আয়াতটি জানাচ্ছে যুবকেরা নিজেদের সময়ে নিজেদের শহর সম্পর্কে কী বলেছিল। বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। এ আয়াতের জোরে আজ কাউকে মূর্তিপূজারি বলা যাবে না, তার সঙ্গে সেভাবে আচরণও করা যাবে না। আয়াতটি যা পৌঁছে দেয়, তা অন্যের গায়ে লাগানোর তকমা নয়, একটা প্রশ্ন। আর প্রশ্নটা করেছিল কয়েকজন তরুণ, নিজেদের পরিবার আর প্রতিবেশীদের কাছে।"
          },
          {
            "en": "The question can be turned inward without accusing anyone. Al-Qurtubi names what the youths' people had in place of proof: imitation. At-Tabari's gloss on the forger joins fabrication to conjecture, a lie made up and a guess passed off as knowledge. Both can live in a believer's speech about Allah: what He loves, what He has decreed, why something happened. Say about Allah only what has a clear sultan behind it, and where there is none, say less.",
            "bn": "কাউকে অভিযুক্ত না করেও প্রশ্নটা নিজের দিকে ফেরানো যায়। প্রমাণের জায়গায় যুবকদের জাতির কাছে কী ছিল, কুরতুবী তার নাম বলে দেন: দেখাদেখি অনুকরণ। মিথ্যা রচনাকারীর ব্যাখ্যায় তাবারী বানানো কথার সঙ্গে অনুমানকে জুড়ে দেন। অর্থাৎ মনগড়া মিথ্যা, আর জ্ঞানের নামে চালানো আন্দাজ। আল্লাহ সম্পর্কে একজন মুমিনের কথাতেও এ দুটো ঢুকে পড়তে পারে: তিনি কী ভালোবাসেন, কী নির্ধারণ করেছেন, কোনো ঘটনা কেন ঘটল। আল্লাহ সম্পর্কে শুধু সেটুকুই বলুন, যার পেছনে স্পষ্ট সুলতান আছে। যেখানে তা নেই, সেখানে কম বলুন।"
          }
        ]
      }
    ]
  },
  "18:18": {
    "sections": [
      {
        "h": {
          "en": "Eyes Open in Deep Sleep",
          "bn": "খোলা চোখে গভীর ঘুম"
        },
        "p": [
          {
            "en": "Wa tahsabuhum ayqazan wa hum ruqud: and you would think them awake, while they were asleep. At-Tabari glosses ayqaz as the plural of yaqiz, the alert, and ruqud as the plural of raqid, a sleeper. The verse before kept the sun off the cave; this verse takes the reader inside it. Why they looked awake, the verse does not say. Al-Qurtubi reports the commentators as saying their eyes were open while they slept, and records a second view: they turned so often that they seemed like a restless man lying awake.",
            "bn": "ওয়া তাহসাবুহুম আইকাযান ওয়া হুম রুকূদ: তুমি তাদের জাগ্রত ভাবতে, অথচ তারা ঘুমিয়ে ছিল। তাবারী বলেন, আইকায শব্দটি ইয়াকিযের বহুবচন, অর্থাৎ সজাগ। আর রুকূদ হলো রাকিদের বহুবচন, মানে ঘুমন্ত। আগের আয়াত সূর্যকে গুহা থেকে সরিয়ে রেখেছিল, এ আয়াত পাঠককে নিয়ে যায় গুহার ভেতরে। তাদের কেন জাগ্রত মনে হতো, আয়াত নিজে তা বলেনি। কুরতুবী তাফসীরকারদের কথা আনেন: ঘুমের মধ্যেও তাদের চোখ খোলা ছিল। সঙ্গে আরেকটি মতও রাখেন। তারা এত ঘন ঘন পাশ ফিরত যে বিছানায় ছটফট করা জেগে থাকা মানুষের মতো দেখাত।"
          },
          {
            "en": "Al-Baghawi traces the likeness to open eyes and breathing without speech. As-Sa'di, citing the commentators, gives the reason: the eyes were left open so that they would not spoil. Ibn Kathir reports from some scholars that the eyelids did not close so that decay would not hasten to the eyes, which last longer open to the air, and he mentions the wolf, said to sleep with one eye shut and one open. Ma'arif al-Qur'an adds that their bodies showed none of the slackness or slowed breathing of sleep, and calls it a karamah that kept attackers and thieves away.",
            "bn": "বাগাভীর মতে এ সাদৃশ্যের কারণ খোলা চোখ, আর কথা ছাড়াই শ্বাস চলতে থাকা। সা'দী তাফসীরকারদের বরাতে কারণটা বলেন: চোখ খোলা রাখা হয়েছিল, যাতে তা নষ্ট না হয়। ইবন কাসীর কিছু আলেমের কথা আনেন: চোখের পাতা বন্ধ হয়নি, যাতে চোখে দ্রুত পচন না ধরে। বাতাসের সংস্পর্শে খোলা থাকলে চোখ বেশি দিন টেকে। তিনি নেকড়ের কথাও তোলেন, যে নাকি একটা চোখ বন্ধ আর একটা খোলা রেখে ঘুমায়। মাআরিফুল কুরআন যোগ করে, তাদের শরীরে ঘুমের ঢিলেঢালা ভাব বা শ্বাসের ধীর গতি কিছুই ছিল না। একে সে কারামত বলে, যা হামলাকারী আর চোরকে দূরে রাখত।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Over by His Care",
          "bn": "তাঁর যত্নে পাশ বদল"
        },
        "p": [
          {
            "en": "Wa nuqallibuhum dhat al-yamini wa dhat ash-shimal: and We turned them to the right and to the left. At-Tabari explains it as turning the youths in their sleep, once onto the right side and once onto the left. For the reason, at-Tabari and Ibn Kathir both carry the word of Ibn Abbas: had they not been turned, the earth would have consumed them. How often is left to reports that differ: twice a year from Abu Hurayrah in al-Qurtubi and al-Baghawi, once a year from Ibn Abbas in al-Baghawi, once every seven years from Mujahid in al-Qurtubi. The verse fixes none of them.",
            "bn": "ওয়া নুকাল্লিবুহুম যাতাল ইয়ামীনি ওয়া যাতাশ শিমাল: আর আমি তাদের ডানে ও বামে পাশ ফেরাতাম। তাবারীর ব্যাখ্যায়, ঘুমের মধ্যে যুবকদের একবার ডান কাতে, একবার বাম কাতে ফেরানো হতো। কেন, তার জবাবে তাবারী ও ইবন কাসীর দুজনেই ইবন আব্বাসের কথা আনেন: পাশ ফেরানো না হলে মাটি তাদের খেয়ে ফেলত। কত দিন পরপর, সে বিষয়ে বর্ণনাগুলো মেলে না। কুরতুবী ও বাগাভীতে আবূ হুরায়রা থেকে আছে বছরে দুবার। বাগাভীতে ইবন আব্বাস থেকে বছরে একবার। কুরতুবীতে মুজাহিদ থেকে প্রতি ৭ বছরে একবার। আয়াত এর কোনোটিই নির্দিষ্ট করেনি।"
          },
          {
            "en": "Al-Qurtubi notes that the plain sense of the commentators makes the turning Allah's own act, while allowing that an angel may have done it at His command, the act then being ascribed to Him. As-Sa'di draws the finer point. The earth by its nature eats the bodies that lie against it, so Allah turned them just enough to keep them whole. He could have kept them without any turning at all, as-Sa'di says, but He is wise, and willed that His way in creation run on, with causes tied to their effects. The Muyassar gathers it in one phrase: We tended them with care.",
            "bn": "কুরতুবী লক্ষ করেন, তাফসীরকারদের কথার বাহ্যিক অর্থে পাশ ফেরানো ছিল আল্লাহর নিজের কাজ। তবে তিনি এও মানেন যে তাঁর হুকুমে কোনো ফেরেশতা কাজটা করে থাকতে পারেন, আর তখন কাজটা আল্লাহর দিকেই সম্পর্কিত হয়। সা'দী আরও সূক্ষ্ম কথাটা বলেন। মাটির স্বভাবই হলো গায়ে লেগে থাকা দেহকে খেয়ে ফেলা। তাই আল্লাহ তাদের ঠিক ততটুকু ফিরিয়েছেন, যতটুকুতে দেহ অক্ষত থাকে। সা'দী বলেন, পাশ না ফিরিয়েও তিনি তাদের রক্ষা করতে পারতেন। কিন্তু তিনি হাকীম। তিনি চেয়েছেন সৃষ্টিজগতে তাঁর নিয়ম চালু থাকুক, কারণের সঙ্গে ফল বাঁধা থাকুক। মুয়াসসার একটা কথায় পুরোটা ধরে: আমি যত্নের সঙ্গে তাদের দেখাশোনা করতাম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Dog Across the Entrance",
          "bn": "গুহামুখে শুয়ে থাকা কুকুর"
        },
        "p": [
          {
            "en": "Wa kalbuhum basitun dhira'ayhi bil-wasid: and their dog stretched its forelegs at the wasid. What the wasid is, the early authorities differ. At-Tabari lists three views: the open ground before the cave, from Ibn Abbas, Sa'id ibn Jubayr, Mujahid, Qatadah and ad-Dahhak; the bare earth, from Sa'id ibn Jubayr and others; and the door, through Ikrimah from Ibn Abbas. Al-Qurtubi adds the view of Ata: the threshold. He also notes that basit describes the past scene as though present, not a deed the dog was doing.",
            "bn": "ওয়া কালবুহুম বাসিতুন যিরাআইহি বিল-ওয়াসীদ: আর তাদের কুকুরটি ওয়াসীদে সামনের পা দুটো মেলে ছিল। ওয়াসীদ কী, তা নিয়ে পূর্বসূরিদের মতভেদ আছে। তাবারী তিনটি মত আনেন। এক, গুহার সামনের খোলা জায়গা, এ কথা ইবন আব্বাস, সাঈদ ইবন জুবাইর, মুজাহিদ, কাতাদা ও দাহহাকের। দুই, খালি মাটি, সাঈদ ইবন জুবাইর ও আরও কয়েকজন থেকে। তিন, দরজা, ইকরিমার সূত্রে ইবন আব্বাস থেকে। কুরতুবী আতার মতও যোগ করেন: দরজার চৌকাঠ। তিনি আরও দেখান, বাসিত শব্দটি অতীতের দৃশ্যকে বর্তমানের মতো তুলে ধরে। কুকুরটি তখন কী করছিল, তার খবর দেওয়া এর উদ্দেশ্য নয়।"
          },
          {
            "en": "At-Tabari prefers the door, or the space before it where it shuts, since a door is closed, yusad, as in innaha alayhim mu'sadah in 104:8. Ibn Kathir calls this view correct and cites the same verse. Al-Baghawi answers an objection, that a cave has no door, by taking it as the place where a door would stand. Ibn Jurayj, in at-Tabari and Ibn Kathir, says the dog was keeping the door for them, and Ibn Kathir calls that a dog's nature. As-Sa'di adds that sleep took the dog too, while it stood guard, its forelegs still stretched at the entrance.",
            "bn": "তাবারী দরজার মতটাকেই প্রাধান্য দেন, কিংবা দরজার সামনের সেই জায়গা যেখানে দরজা বন্ধ হয়। কারণ দরজা বন্ধ করা হয়, আরবিতে ইউসাদ, যেমন ১০৪:৮ আয়াতে আছে: ইন্নাহা আলাইহিম মু'সাদাহ। ইবন কাসীরও এ মতকে সঠিক বলেন এবং একই আয়াত আনেন। বাগাভী একটা আপত্তির জবাব দেন: গুহার তো দরজা থাকে না। তাঁর উত্তর, এখানে দরজার জায়গাটাই বোঝানো হয়েছে। তাবারী ও ইবন কাসীরে ইবন জুরাইজ বলেন, কুকুরটি তাদের দরজা আগলে রাখছিল। ইবন কাসীরের মতে এটাই কুকুরের স্বভাব। সা'দী যোগ করেন, পাহারা দিতে দিতে কুকুরটিকেও ঘুম পেয়ে বসে, আর তার সামনের পা দুটো প্রবেশপথে মেলাই থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Names No One Needs",
          "bn": "যে নাম জানার দরকার নেই"
        },
        "p": [
          {
            "en": "Here the commentaries fill with details the verse does not give, and they are reports, not facts. Al-Baghawi and al-Qurtubi list names for the dog attributed to early figures: Qitmir to Ibn Abbas, Rayyan to Ali, and others to al-Awza'i, Ka'b and more. For its colour al-Baghawi gives yellow from Muqatil, a yellow verging on red from al-Qurazi, and the colour of stone from others. Al-Qurtubi relays Ka'b's tale that the dog spoke to the youths. Such material is of the kind called Isra'iliyyat, and the Qur'an gives none of it.",
            "bn": "এখানে এসে তাফসীরের পাতায় এমন সব খুঁটিনাটি ঢুকে পড়ে, যা আয়াতে নেই। এগুলো বর্ণনা মাত্র, প্রতিষ্ঠিত তথ্য নয়। বাগাভী ও কুরতুবী কুকুরটির কয়েকটি নাম তুলে ধরেন, প্রতিটি কোনো না কোনো পূর্বসূরির নামে: ইবন আব্বাসের নামে কিতমীর, আলীর নামে রাইয়ান, আর আওযাঈ, কা'ব প্রমুখের নামে আরও কয়েকটি। রং নিয়ে বাগাভী আনেন মুকাতিলের মতে হলুদ, কুরাযীর মতে লালচে হলুদ, আর অন্যদের মতে পাথরের রং। কুরতুবী কা'বের সেই কাহিনিও বলেন, যেখানে কুকুরটি যুবকদের সঙ্গে কথা বলেছিল। এ ধরনের বর্ণনাকে ইসরাঈলিয়্যাত বলা হয়। কুরআন এর কিছুই জানায়নি।"
          },
          {
            "en": "The scholars who record these reports also weigh them. Al-Qurtubi, summing up the colours gathered by ath-Tha'labi, says that whatever colour you name, you will have hit on someone's view. Ibn Kathir is sharper: the views on its colour have no substance, no use, no evidence and no need, and are among what is forbidden, because they rest on guessing at the unseen, rajm bil-ghayb. That is the very phrase the Qur'an uses in 18:22 for those who guess at the sleepers' number, and the number belongs to that verse, not to this.",
            "bn": "যে আলেমরা এসব বর্ণনা লিখে রেখেছেন, তাঁরাই এগুলোর ওজনও মেপেছেন। সা'লাবীর সংগ্রহ করা রঙের তালিকার সারকথা কুরতুবী বলেন এভাবে: যে রঙের নামই বলুন, কারও না কারও মতের সঙ্গে মিলে যাবে। ইবন কাসীর আরও কড়া। তাঁর ভাষায়, কুকুরের রং নিয়ে এসব মতের কোনো সারবস্তু নেই, কোনো উপকার নেই, কোনো দলীল নেই, কোনো প্রয়োজনও নেই। বরং এগুলো নিষিদ্ধ জিনিসের মধ্যে পড়ে, কারণ এর ভিত্তি অদৃশ্য নিয়ে আন্দাজ, রাজমুম বিল-গাইব। ঠিক এই কথাটাই কুরআন ১৮:২২ আয়াতে ব্যবহার করেছে, যারা ঘুমন্তদের সংখ্যা আন্দাজ করে তাদের বেলায়। সংখ্যার প্রশ্ন সেই আয়াতের, এ আয়াতের নয়।"
          },
          {
            "en": "A few denied it was a dog at all. At-Tabari reports some who took it for a man, a cook who followed them; al-Qurtubi, a group who made it one of the youths keeping lookout; al-Baghawi, Ibn Jurayj saying it was a lion. Al-Baghawi calls a real dog the sounder view. Ibn Atiyyah, in al-Qurtubi, answers that stretched forearms are a dog's posture, citing the Prophet's words, which Bukhari 822 gives from Anas ibn Malik (RA): Be straight in the prostrations and none of you should put his forearms on the ground (in the prostration) like a dog.",
            "bn": "কেউ কেউ এটাকে কুকুরই মানেননি। তাবারী বর্ণনা করেন, কারও মতে সে ছিল একজন মানুষ, এক বাবুর্চি, যে তাদের পিছু নিয়েছিল। কুরতুবী একদলের কথা লেখেন, যাদের মতে সে যুবকদেরই একজন, গুহার মুখে বসে পাহারা দিচ্ছিল। আর বাগাভীতে ইবন জুরাইজ বলেন, সেটা ছিল সিংহ। বাগাভী প্রথম মতটিকে, অর্থাৎ সত্যিকারের কুকুর, বেশি সঠিক বলেন। কুরতুবীর উদ্ধৃতিতে ইবন আতিয়্যা জবাব দেন, সামনের পা মেলে দেওয়া তো কুকুরেরই ভঙ্গি। প্রমাণ হিসেবে আসে নবী ﷺ-এর বাণী, যা বুখারীর ৮২২ নম্বর হাদিসে আনাস ইবন মালিক (রাঃ) থেকে এসেছে: সিজদায় সোজা হয়ে থাকো, আর তোমাদের কেউ যেন (সিজদায়) কুকুরের মতো বাহু মাটিতে বিছিয়ে না দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why It Lay Outside",
          "bn": "কুকুরটি কেন বাইরে"
        },
        "p": [
          {
            "en": "Ibn Kathir adds a detail tied to the law. The dog sat outside the door, he says, because the angels do not enter a house in which there is a dog, as is reported in the Sahih. The narration he points to is Bukhari 3225, from Abu Talhah (RA): I heard Allah's Messenger ﷺ saying: Angels (of Mercy) do not enter a house wherein there is a dog or a picture of a living creature (a human being or an animal). The bracketed words are the English translator's. Linking the hadith to where this dog lay is Ibn Kathir's reasoning; the verse says only that it lay at the entrance.",
            "bn": "ইবন কাসীর এখানে শরীয়তের সঙ্গে যুক্ত একটা কথা যোগ করেন। তাঁর মতে কুকুরটি দরজার বাইরে বসে ছিল, কারণ সহীহ বর্ণনায় এসেছে, যে ঘরে কুকুর থাকে সেখানে ফেরেশতা প্রবেশ করেন না। তিনি যে হাদিসের দিকে ইঙ্গিত করেন, তা বুখারীর ৩২২৫ নম্বর হাদিস, আবূ তালহা (রাঃ) থেকে: আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি, যে ঘরে কুকুর বা কোনো প্রাণীর ছবি থাকে, সেখানে (রহমতের) ফেরেশতা প্রবেশ করেন না। বন্ধনীর কথাটা ইংরেজি অনুবাদকের সংযোজন। হাদিসটিকে কুকুরের শোয়ার জায়গার সঙ্গে মেলানো ইবন কাসীরের নিজের যুক্তি। আয়াত শুধু এটুকুই বলে যে সে প্রবেশপথে শুয়ে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Lifted by Its Company",
          "bn": "সঙ্গের বরকতে উঁচু মর্যাদা"
        },
        "p": [
          {
            "en": "Ibn Kathir then draws the lesson that has made this dog famous. Their blessing, he writes, took in their dog as well, so that what befell them befell it: the same sleep, in the same state. This, he says, is the benefit of keeping the company of good people, since this dog came to have a mention, a story and a standing. Nothing in the animal changed. What changed was whom it stayed beside, and that was enough for it to be named in the Book of Allah.",
            "bn": "এরপর ইবন কাসীর সেই শিক্ষাটা বের করে আনেন, যার কারণে এ কুকুর এত পরিচিত। তিনি লেখেন, যুবকদের বরকত তাদের কুকুরকেও ঘিরে নিয়েছিল। তাদের যা হয়েছিল, কুকুরেরও তা-ই হয়েছে: একই ঘুম, একই অবস্থায়। তাঁর ভাষায়, এটাই নেককারদের সঙ্গে থাকার উপকার। এ কারণেই কুকুরটির চর্চা হয়, তার কাহিনি আছে, তার একটা মর্যাদা আছে। প্রাণীটির নিজের মধ্যে কিছুই বদলায়নি। বদলেছে শুধু সে কাদের পাশে ছিল। আর আল্লাহর কিতাবে তার উল্লেখ আসার জন্য সেটুকুই যথেষ্ট ছিল।"
          },
          {
            "en": "Al-Qurtubi carries the thought through a chain of preachers. Ibn Atiyyah reports from his father that he heard Abu al-Fadl al-Jawhari say from the pulpit in Egypt, in the year 469: whoever loves the people of good gains from their blessing; a dog loved people of virtue and kept their company, and Allah mentioned it in His Book. Al-Qurtubi comments: if a dog reached that rank by the company of the righteous, what then of believers who affirm Allah's oneness and love His friends? He then brings a narration that does not mention the cave, as comfort for those who fall short in deeds.",
            "bn": "কুরতুবী একই ভাবনা আনেন কয়েকজন বক্তার পরম্পরায়। ইবন আতিয়্যা তাঁর পিতা থেকে বর্ণনা করেন, তিনি ৪৬৯ হিজরিতে মিসরে মিম্বরে দাঁড়িয়ে আবুল ফাদল জাওহারীকে বলতে শুনেছেন: যে নেককারদের ভালোবাসে, সে তাদের বরকতের ভাগ পায়। একটা কুকুর মর্যাদাবান মানুষদের ভালোবেসে তাদের সঙ্গ নিয়েছিল, আর আল্লাহ তাঁর কিতাবে তার কথা বলেছেন। কুরতুবীর মন্তব্য: নেককারদের সঙ্গের গুণে একটা কুকুর যদি এমন মর্যাদায় পৌঁছায়, তবে যে মুমিন তাওহিদে বিশ্বাসী আর আল্লাহর বন্ধুদের ভালোবাসে, তার অবস্থা কী হবে? এরপর তিনি একটি হাদিস আনেন, যাতে গুহার কোনো উল্লেখ নেই। আমলে পিছিয়ে থাকা মানুষের সান্ত্বনা হিসেবেই তিনি এটা এখানে রাখেন।"
          },
          {
            "en": "Bukhari 3688, from Anas (RA), translator's glosses left out: A man asked the Prophet ﷺ about the Hour saying, When will the Hour be? The Prophet ﷺ said, What have you prepared for it? The man said, Nothing, except that I love Allah and His Apostle. The Prophet ﷺ said, You will be with those whom you love. We had never been so glad as we were on hearing that saying of the Prophet Therefore, I love the Prophet, Abu Bakr and Umar, and I hope that I will be with them because of my love for them though my deeds are not similar to theirs.",
            "bn": "বুখারীর ৩৬৮৮ নম্বর হাদিস, আনাস (রাঃ) থেকে: এক ব্যক্তি নবী ﷺ-কে কিয়ামত সম্পর্কে জিজ্ঞেস করল, কিয়ামত কবে হবে? নবী ﷺ বললেন, তুমি এর জন্য কী প্রস্তুতি নিয়েছ? লোকটি বলল, কিছুই না, শুধু এটুকু যে আমি আল্লাহ ও তাঁর রাসূলকে ভালোবাসি। নবী ﷺ বললেন, তুমি যাদের ভালোবাস, তাদের সঙ্গেই থাকবে। আনাস বলেন, নবীর এ কথা শুনে আমরা যত খুশি হয়েছিলাম, তত খুশি আর কখনো হইনি। তাই আমি নবী ﷺ, আবূ বকর ও উমরকে ভালোবাসি। আশা রাখি, তাঁদের প্রতি এ ভালোবাসার কারণে আমি তাঁদের সঙ্গেই থাকব, যদিও আমার আমল তাঁদের আমলের মতো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Awe That Stood Guard",
          "bn": "পাহারায় দাঁড়ানো ভীতি"
        },
        "p": [
          {
            "en": "Law ittala'ta alayhim la-wallayta minhum firaran wa la-muli'ta minhum ru'ba: had you looked in on them, you would have turned from them in flight and been filled with terror of them. At-Tabari explains the terror by the awe, haybah, that Allah had clothed them in, so that no one would reach them and no hand touch them until the decree reached its term and His power woke them, a sign that His promise is true, as 18:21 goes on to say. Ibn Kathir says much the same. As-Sa'di calls it their protection from people, as the turning was their protection from the earth.",
            "bn": "লাউ ইত্তালা'তা আলাইহিম লাওয়াল্লাইতা মিনহুম ফিরারান ওয়া লামুলি'তা মিনহুম রু'বা: তুমি উঁকি দিয়ে তাদের দেখলে পেছন ফিরে পালাতে, আর তাদের ভয়ে তোমার মন আতঙ্কে ভরে যেত। তাবারীর ব্যাখ্যায় এ আতঙ্কের কারণ সেই গাম্ভীর্য, হাইবাহ, যা আল্লাহ তাদের গায়ে পরিয়ে দিয়েছিলেন। উদ্দেশ্য ছিল, কেউ যেন তাদের কাছে পৌঁছাতে না পারে, কোনো হাত যেন তাদের ছুঁতে না পারে, যতক্ষণ না নির্ধারিত সময় পূর্ণ হয় আর তাঁর কুদরত তাদের জাগিয়ে তোলে। এটা হবে এ কথার নিদর্শন যে তাঁর ওয়াদা সত্য, যা ১৮:২১ আয়াতে সামনে আসছে। ইবন কাসীরও প্রায় একই কথা বলেন। সা'দীর মতে পাশ ফেরানো ছিল মাটি থেকে তাদের রক্ষা, আর এই ভীতি মানুষ থেকে রক্ষা।"
          },
          {
            "en": "Others looked for the cause in what an onlooker would see, and al-Baghawi lists the views as a disagreement: the wildness of the place; their open eyes, in al-Kalbi's words like a waking man about to speak; their long hair and nails; or a terror by which Allah simply kept them from sight. Al-Qurtubi calls the hair and nails view far-fetched, since on waking they guessed they had stayed a day or part of a day, in 18:19. Ma'arif al-Qur'an adds that neither the Qur'an nor the hadith fixes the cause, so arguing over it with conjecture is futile.",
            "bn": "অন্যরা কারণ খুঁজেছেন দর্শকের চোখে যা পড়ত তার মধ্যে। বাগাভী মতগুলো মতভেদ হিসেবেই সাজান। কারও মতে জায়গাটার নির্জন ভয়াল পরিবেশ। কালবীর মতে তাদের খোলা চোখ, যেন জেগে থাকা কেউ এখনই কথা বলে উঠবে। কারও মতে লম্বা চুল আর নখ। আবার কারও মতে এমন এক ভীতি, যা দিয়ে আল্লাহ তাদের মানুষের চোখ থেকে আড়াল করে রেখেছিলেন। চুল আর নখের মতটিকে কুরতুবী দূরের কথা বলেন। কারণ ১৮:১৯ আয়াতে জেগে উঠে তারা ভেবেছিল, একদিন বা দিনের কিছু অংশ ঘুমিয়েছে। মাআরিফুল কুরআন যোগ করে, কুরআন বা হাদিস কোনোটিই কারণ নির্দিষ্ট করেনি, তাই আন্দাজ দিয়ে এ নিয়ে তর্ক অর্থহীন।"
          },
          {
            "en": "Who is the you of the verse? At-Tabari and al-Baghawi read it as the Prophet ﷺ; the Muyassar and as-Sa'di as any onlooker; Ma'arif al-Qur'an as people at large. The sources keep both readings. Al-Baghawi and Ma'arif al-Qur'an also carry a report that Ibn Abbas, on a campaign with Mu'awiyah towards the Byzantines, advised against looking into the cave, reciting this verse and saying that one better than Mu'awiyah had been kept from it. Neither source grades the report, and nothing in it is taken here to fix where the cave lies.",
            "bn": "আয়াতের তুমি আসলে কে? তাবারী ও বাগাভীর মতে নবী ﷺ। মুয়াসসার ও সা'দীর মতে যে কোনো দর্শক। মাআরিফুল কুরআনের মতে সাধারণ মানুষ। সূত্রগুলো দুটি পাঠই রেখে দিয়েছে। বাগাভী ও মাআরিফুল কুরআন একটি বর্ণনাও আনে। মুআবিয়ার সঙ্গে রোমানদের দিকে এক অভিযানে ইবন আব্বাস ছিলেন। মুআবিয়া গুহার ভেতরে তাকাতে চাইলে তিনি নিষেধ করেন, এই আয়াত তিলাওয়াত করেন, আর বলেন, মুআবিয়ার চেয়ে উত্তম একজনকে তা দেখা থেকে বিরত রাখা হয়েছিল। কোনো সূত্রই বর্ণনাটির মান যাচাই করে বলেনি। গুহা কোথায়, তা এ বর্ণনা থেকে এখানে নির্ধারণ করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept by an Unseen Hand",
          "bn": "অদেখা হাতের হেফাজত"
        },
        "p": [
          {
            "en": "Step back and the verse is a portrait of protection. The youths did one thing: they left their people and took refuge in the cave, trusting their Lord to spread His mercy over them, as 18:16 has them say. Everything after that was His. Their eyes were kept, their bodies turned, a dog lay at the door, and awe stood guard over all of it. They slept through every part of it and knew none of it. Much of the care that keeps a believer is like that: real, constant and unseen.",
            "bn": "একটু দূরে দাঁড়িয়ে দেখলে পুরো আয়াতটাই হেফাজতের ছবি। যুবকেরা করেছিল একটা কাজ: নিজের জাতিকে ছেড়ে গুহায় আশ্রয় নিয়েছিল, এই ভরসায় যে তাদের রব তাদের উপর রহমত ছড়িয়ে দেবেন, যেমন ১৮:১৬ আয়াতে তারা বলেছিল। এরপরের সবটুকু ছিল আল্লাহর। তাদের চোখ রক্ষা পেল, দেহ পাশ ফিরল, দরজায় কুকুর শুয়ে রইল, আর সবকিছুর উপর ভীতি পাহারা দিল। তারা এর পুরোটা ঘুমিয়ে কাটাল, কিছুই টের পেল না। মুমিনকে যে যত্ন আগলে রাখে, তার অনেকটাই এমন: সত্যি, সারাক্ষণের, আর চোখের আড়ালে।"
          },
          {
            "en": "And the dog is the verse's quiet lesson in company. It did nothing a dog does not do; it stayed near people who had given themselves to Allah, and the commentators saw it honoured for that. The question turns back on the reader. Whose door do I lie beside, and whose blessing might reach me there? Who is better, or worse, for lying beside mine? The verse does not ask me to guess at names or numbers. It asks me to trust the Guardian, and to choose my company well.",
            "bn": "আর কুকুরটি এ আয়াতে সঙ্গ নিয়ে এক নীরব শিক্ষা। কুকুর যা করে, তার বাইরে সে কিছুই করেনি। শুধু আল্লাহর কাছে নিজেদের সঁপে দেওয়া মানুষগুলোর কাছাকাছি থেকেছে, আর তাফসীরকারেরা দেখেছেন, এর জন্যই সে সম্মান পেয়েছে। প্রশ্নটা এবার পাঠকের দিকে ফেরে। আমি কার দরজার পাশে শুয়ে আছি, আর সেখানে কার বরকত আমার কাছে পৌঁছাতে পারে? আমার দরজার পাশে থেকে কে ভালো হচ্ছে, কে খারাপ? নাম বা সংখ্যা আন্দাজ করতে আয়াত আমাকে ডাকে না। ডাকে রক্ষাকারীর উপর ভরসা রাখতে, আর সঙ্গী বেছে নিতে সাবধানে।"
          }
        ]
      }
    ]
  },
  "18:19": {
    "sections": [
      {
        "h": {
          "en": "Woken in the State They Slept",
          "bn": "যে অবস্থায় ঘুম, সে অবস্থায় জাগা"
        },
        "p": [
          {
            "en": "Wa-kadhalika ba'athnahum: and in the same way We raised them. The verse ties the waking to the sleep the surah has just described. Al-Baghawi spells out the comparison: as We put them to sleep in the cave and kept their bodies from decay over the long years, so We raised them from a sleep that resembles death. Al-Qurtubi defines ba'th as stirring something out of stillness, and says they woke in the very state they had slept in, their clothes and condition unchanged.",
            "bn": "ওয়া কাযালিকা বাআসনাহুম: আর এভাবেই আমি তাদের জাগিয়ে তুললাম। সূরা এইমাত্র যে ঘুমের কথা বলেছে, আয়াতটি জাগরণকে সেই ঘুমের সঙ্গে জুড়ে দেয়। বাগাভী তুলনাটা খুলে বলেন: যেভাবে আমি তাদের গুহায় ঘুম পাড়িয়েছিলাম আর দীর্ঘ যুগ ধরে তাদের দেহ পচন থেকে রক্ষা করেছিলাম, সেভাবেই মৃত্যুর মতো সেই ঘুম থেকে তাদের জাগালাম। কুরতুবীর সংজ্ঞায় বাআস মানে স্থির কিছুকে নাড়া দিয়ে তোলা। তিনি বলেন, পোশাক আর হালচাল নিয়ে যে অবস্থায় তারা ঘুমিয়েছিল, ঠিক সেই অবস্থাতেই জেগে উঠল।"
          },
          {
            "en": "Ibn Kathir puts it in terms of the body: they rose with bodies, hair and skin sound, having lost nothing of their state or appearance, and this after 309 years, the figure the surah itself gives in 18:25. At-Tabari lists what had been guarded: their bodies from decay over the length of time, their clothes from rotting as the days passed, and the youths themselves from anyone reaching them or any eye looking in.",
            "bn": "ইবন কাসীর কথাটা বলেন দেহের দিক থেকে। তারা উঠল সুস্থ দেহ, চুল আর চামড়া নিয়ে, নিজেদের অবস্থা বা চেহারার কিছুই হারায়নি। অথচ ততদিনে পেরিয়ে গেছে ৩০৯ বছর, যে হিসাব সূরা নিজেই দিয়েছে ১৮:২৫ আয়াতে। কী কী রক্ষা পেয়েছিল, তাবারী তার তালিকা দেন। দীর্ঘ সময়েও দেহ ক্ষয় থেকে, দিনের পর দিন পেরোলেও পোশাক পচন থেকে, আর যুবকেরা নিজেরা কারও কাছে পৌঁছে যাওয়া বা কোনো চোখের উঁকি থেকে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads kadhalika as a comparison between two events that are alike in being signs of Allah's power. Their sleep was unlike the ordinary sleep of people, and their rising, healthy and fit after so long without nourishment, lay just as far outside natural habit. The word that links them asks the reader to see the waking as no less a sign than the sleep.",
            "bn": "মাআরিফুল কুরআন কাযালিকা শব্দটিকে দুটি ঘটনার তুলনা হিসেবে পড়ে, যে দুটিই আল্লাহর কুদরতের নিদর্শন। তাদের ঘুম মানুষের সাধারণ ঘুমের মতো ছিল না। আবার এত দীর্ঘ সময় কোনো খাবার ছাড়া কাটিয়ে সুস্থ সবল হয়ে জেগে ওঠাও তেমনি স্বাভাবিক নিয়মের বাইরে। দুটিকে জুড়ে দেওয়া শব্দটি পাঠককে বলে, জাগরণকেও ঘুমের চেয়ে কম নিদর্শন ভাববেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Outcome, Not an Aim",
          "bn": "লক্ষ্য নয়, পরিণতি"
        },
        "p": [
          {
            "en": "Li-yatasa'alu baynahum: that they might question one another. The small particle li-, normally 'so that', carries a real disagreement. Al-Qurtubi calls it the lam of outcome, lam as-sayrura or lam al-'aqiba, and compares it with 28:8, where Pharaoh's household picked up the infant Musa (AS) only for him to become an enemy and a grief to them. So, he concludes, their raising was not for the sake of their asking. Al-Baghawi says the same: they were not raised for the question.",
            "bn": "লিয়াতাসাআলূ বাইনাহুম: যাতে তারা পরস্পরকে জিজ্ঞেস করে। ছোট্ট অব্যয় 'লি' সাধারণত বোঝায় 'যাতে', কিন্তু এখানে তা নিয়ে সত্যিকারের মতভেদ আছে। কুরতুবী একে বলেন পরিণতির লাম, লামুস সাইরূরা বা লামুল আকিবা। তুলনা টানেন ২৮:৮ আয়াতের সঙ্গে, যেখানে ফিরআউনের পরিবার শিশু মূসা (আঃ)-কে তুলে নিল, আর শেষে তিনিই হলেন তাদের শত্রু ও দুঃখের কারণ। তাই তাঁর সিদ্ধান্ত, তাদের জাগানো প্রশ্ন করানোর জন্য ছিল না। বাগাভীও একই কথা বলেন: প্রশ্নের জন্য তাদের জাগানো হয়নি।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Abu Hayyan and al-Qurtubi, explains that the asking is not the reason for the raising but what naturally follows it: people who wake from a long sleep ask how long it lasted. It adds that Allah also intended the youths themselves to come to know how long they had slept, and that this knowing began with their questions to each other and ended with what 18:21 relates, when the people of the city came to know of them.",
            "bn": "মাআরিফুল কুরআন আবু হাইয়ান ও কুরতুবীর বরাতে বুঝিয়ে দেয়, প্রশ্ন করাটা জাগানোর কারণ নয়, বরং তার স্বাভাবিক ফল। দীর্ঘ ঘুম থেকে উঠলে মানুষ জানতে চায় কতক্ষণ ঘুমিয়েছে। সেখানে আরও আছে, আল্লাহ এটাও চেয়েছিলেন যে যুবকেরা নিজেরাই জানুক তারা কত দীর্ঘ সময় ঘুমিয়েছে। সেই জানার শুরু তাদের পরস্পরের প্রশ্ন দিয়ে, আর শেষ ১৮:২১ আয়াতের ঘটনায়, যখন নগরবাসী তাদের কথা জেনে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Woken in Order to Ask",
          "bn": "নাকি প্রশ্নের জন্যই জাগা"
        },
        "p": [
          {
            "en": "Others read the lam as purpose. As-Sa'di explains: Allah raised them so that they would search the matter together and arrive at the truth of how long they had stayed. He then draws an inference and marks it as his own with 'perhaps': that Allah afterwards let them know the length for certain. His grounds are that Allah raised them to ask and does nothing in vain, and that 18:21 makes them a proof, which they could not have been had their state stayed unknown.",
            "bn": "অন্যরা লামটিকে উদ্দেশ্য হিসেবে পড়েন। সা'দীর ব্যাখ্যা: আল্লাহ তাদের জাগালেন যেন তারা মিলে বিষয়টা খতিয়ে দেখে আর কতকাল ছিল তার সত্যে পৌঁছায়। তারপর তিনি একটি অনুমান টানেন, আর 'হয়তো' শব্দ দিয়ে বুঝিয়ে দেন এটা তাঁর নিজের অনুমান: পরে আল্লাহ তাদের নিশ্চিতভাবে সময়টা জানিয়ে দিয়েছিলেন। তাঁর যুক্তি হলো, আল্লাহ তাদের জাগিয়েছিলেন প্রশ্ন করার জন্য, আর তিনি অনর্থক কিছু করেন না। তা ছাড়া ১৮:২১ আয়াত তাদের প্রমাণ বানিয়েছে। তাদের অবস্থা অজানা থাকলে তারা প্রমাণ হতে পারত না।"
          },
          {
            "en": "At-Tabari does not discuss the particle, but he states Allah's side of the waking: to make them know the greatness of His authority and the wonder of His work in creation, and to deepen their insight into what they stood for, their freedom from the worship of other gods and their devotion to Allah alone. He relays reports, one from 'Ikrimah, that tie the waking to a dispute in the town over whether the body is raised with the spirit. His own preference takes the words as they stand: Allah raised them to ask one another.",
            "bn": "তাবারী এই অব্যয় নিয়ে আলোচনায় যান না, তবে জাগরণের পেছনে আল্লাহর উদ্দেশ্যটা বলেন। যেন তারা তাঁর রাজত্বের বিশালতা আর সৃষ্টির মাঝে তাঁর বিস্ময়কর কাজ চিনতে পারে। আর যে পথে তারা দাঁড়িয়েছিল, অন্য ইলাহদের ইবাদত থেকে মুক্ত থাকা ও এক আল্লাহর ইবাদতে একনিষ্ঠ হওয়া, তাতে তাদের অন্তর্দৃষ্টি যেন আরও গভীর হয়। তিনি কিছু বর্ণনা আনেন, তার একটি ইকরিমা থেকে, যা জাগরণকে জুড়ে দেয় শহরের এক বিতর্কের সঙ্গে: দেহও কি রূহের সঙ্গে পুনরুত্থিত হবে? তবে তাঁর নিজের পছন্দ শব্দগুলোকে যেমন আছে তেমনই নেওয়া: আল্লাহ তাদের জাগিয়েছেন যেন তারা পরস্পরকে জিজ্ঞেস করে।"
          },
          {
            "en": "Then, at-Tabari adds, Allah let the townspeople come upon them, so that, seeing youths who had neither greyed nor aged through all those years, they would be certain of His power to raise the dead from their graves for the Day of Resurrection, as 18:21 says. Two readings of one letter stand side by side. One hears an outcome that followed the waking, the other a purpose for which it came; neither denies that the waking was a sign.",
            "bn": "তাবারী আরও বলেন, এরপর আল্লাহ নগরবাসীকে তাদের সন্ধান পাইয়ে দিলেন। এত যুগ পরেও যুবকদের চুল পাকেনি, তারা বুড়ো হয়নি। তা দেখে মানুষ যেন নিশ্চিত হয় যে মৃতকে কবর থেকে তুলে কিয়ামতের দিনে হাজির করার ক্ষমতা আল্লাহর আছে। ১৮:২১ আয়াত ঠিক এ কথাই বলে। এক হরফের দুই পাঠ এখানে পাশাপাশি থাকে। একটি শোনে জাগরণের পরে আসা পরিণতি, অন্যটি শোনে জাগরণের উদ্দেশ্য। কোনোটিই অস্বীকার করে না যে জাগরণ ছিল একটি নিদর্শন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day, or Part of One",
          "bn": "একদিন, নাকি তারও কম"
        },
        "p": [
          {
            "en": "Qala qa'ilun minhum kam labithtum: a speaker among them said, how long have you stayed? At-Tabari says the length of their sleep struck them as strange, and the others answered, a day or part of a day, supposing it to be so. Ibn Kathir, al-Qurtubi and Ma'arif al-Qur'an give the reason for that guess: they had entered the cave early in the day and woke at its end, so the whole sleep seemed to fit inside a single day.",
            "bn": "কালা কাইলুম মিনহুম কাম লাবিসতুম: তাদের একজন বলল, তোমরা কতক্ষণ ছিলে? তাবারী বলেন, এত লম্বা ঘুম তাদের নিজেদের কাছেই অদ্ভুত ঠেকেছিল। বাকিরা ধারণা করে জবাব দিল, একদিন বা দিনের কিছু অংশ। এই আন্দাজের কারণ বলেন ইবন কাসীর, কুরতুবী আর মাআরিফুল কুরআন। তারা গুহায় ঢুকেছিল দিনের শুরুতে, আর জাগল দিনের শেষে। তাই পুরো ঘুমটা তাদের কাছে একটা দিনের ভেতরেই আঁটা মনে হয়েছিল।"
          },
          {
            "en": "Al-Baghawi lets the answer correct itself in stages. Waking in the evening, they said, a day; then they saw some of the sun still left and added, or part of a day; then, looking at the length of their hair and nails, they knew they had stayed longer than a day. As-Sa'di notes that the answer rested on the speaker's supposition, and that a doubt had entered them about how long they had been there.",
            "bn": "বাগাভীর বর্ণনায় জবাবটা ধাপে ধাপে নিজেকে শুধরে নেয়। বিকেলে জেগে তারা বলল, একদিন। তারপর দেখল সূর্য তখনো কিছুটা বাকি, তাই জুড়ে দিল, বা দিনের কিছু অংশ। এরপর নিজেদের লম্বা চুল আর নখের দিকে তাকিয়ে বুঝল, একদিনের বেশি সময় কেটে গেছে। সা'দী লক্ষ করেন, জবাবটা ছিল বক্তার ধারণানির্ভর। কতকাল ছিল তা নিয়ে তাদের মনে সংশয় ঢুকে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Handing the Count Back",
          "bn": "হিসাবটা তাঁর কাছেই ফেরত"
        },
        "p": [
          {
            "en": "Qalu rabbukum a'lamu bima labithtum: they said, your Lord knows best how long you stayed. At-Tabari: they handed the knowledge over to Allah. The Muyassar has those to whom the matter was unclear say, entrust the knowledge of it to Allah. Ibn Kathir sees some hesitation in them over how long they had slept, and then a turn to what mattered most at that moment, their need for food and drink. Ma'arif al-Qur'an says they set the debate aside as unnecessary and attended to the need of the hour.",
            "bn": "কালূ রাব্বুকুম আ'লামু বিমা লাবিসতুম: তারা বলল, তোমরা কতকাল ছিলে তা তোমাদের রবই ভালো জানেন। তাবারীর ভাষায়, তারা জ্ঞানটা আল্লাহর হাতে সঁপে দিল। মুয়াসসারে আছে, যাদের কাছে ব্যাপারটা ঘোলাটে ঠেকেছিল তারা বলল, এর জ্ঞান আল্লাহর উপর ছেড়ে দাও। ইবন কাসীর এখানে দেখেন কতটা ঘুমিয়েছে তা নিয়ে খানিক দ্বিধা। তারপর তারা মন দিল সে মুহূর্তের সবচেয়ে জরুরি বিষয়ে, খাবার আর পানীয়ের প্রয়োজনে। মাআরিফুল কুরআন বলে, অদরকারি তর্ক সরিয়ে রেখে তারা সময়ের চাহিদার দিকে নজর দিল।"
          },
          {
            "en": "Among the lessons as-Sa'di draws, two belong here. Allah raised them to inquire, so the verse urges seeking knowledge and discussing it together. And whoever finds a matter unclear should return it to the One who knows it and stop at the limit of what he knows. The verse names no one: a speaker asks, and 'they' close the debate. Al-Qurtubi and al-Baghawi give the leader a name taken from later reports. The phrase they settled on returns in 18:22, where the Prophet ﷺ is told to say of their number: my Lord knows best.",
            "bn": "সা'দী এখান থেকে কয়েকটি শিক্ষা বের করেন, তার দুটি এখানে প্রাসঙ্গিক। আল্লাহ তাদের জাগিয়েছিলেন খোঁজ নিতে, তাই আয়াতটি জ্ঞান অর্জন আর তা নিয়ে মিলে আলোচনার প্রেরণা দেয়। আর কোনো বিষয় যার কাছে অস্পষ্ট, সে যেন তা যিনি জানেন তাঁর কাছে ফিরিয়ে দেয়, নিজের সীমায় থেমে যায়। আয়াত কারও নাম বলে না। একজন বক্তা প্রশ্ন করে, আর 'তারা' তর্কের ইতি টানে। কুরতুবী ও বাগাভী পরবর্তী কালের বর্ণনা থেকে তাদের নেতার একটি নাম দেন। যে কথায় তারা থামল, সেই কথাই ফিরে আসে ১৮:২২ আয়াতে। সেখানে নবী ﷺ-কে তাদের সংখ্যা সম্পর্কে বলতে বলা হয়েছে: আমার রবই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Silver Carried From Home",
          "bn": "ঘর থেকে আনা রুপা"
        },
        "p": [
          {
            "en": "Fab'athu ahadakum bi-wariqikum hadhihi ila al-madina: so send one of you with this silver of yours to the city. Al-Qurtubi records two readings: wariq, with the ra voweled, from the Meccan reader Ibn Kathir, Nafi', Ibn 'Amir, al-Kisa'i and Hafs from 'Asim; and warq, with the ra silent, from Abu 'Amr, Hamzah and Abu Bakr from 'Asim, who dropped the vowel for lightness, both being dialects. Al-Baghawi gives the same split and says the meaning is one: silver, minted or not.",
            "bn": "ফাবআসূ আহাদাকুম বিওয়ারিকিকুম হাযিহী ইলাল মাদীনা: তোমাদের একজনকে তোমাদের এই রুপার মুদ্রা দিয়ে শহরে পাঠাও। কুরতুবী দুটি কিরাআত উল্লেখ করেন। 'রা' হরফে যের দিয়ে ওয়ারিক পড়েছেন মক্কার কারী ইবন কাসীর, নাফি', ইবন আমির, কিসাঈ আর আসিম থেকে হাফস। 'রা' সাকিন করে ওয়ারক পড়েছেন আবু আমর, হামযা আর আসিম থেকে আবু বকর। ভারী লাগায় তাঁরা যেরটি বাদ দিয়েছেন, আর দুটিই আরবদের প্রচলিত উচ্চারণ। বাগাভীও একই ভাগ দেখান এবং বলেন অর্থ একই: রুপা, ছাপ দেওয়া মুদ্রা হোক বা না হোক।"
          },
          {
            "en": "At-Tabari calls all the readings known dialects of Arabic with the same meaning. He prefers wariq as the original form, the others having come from a wish to lighten it, without denying that they are sound. Ibn Kathir the commentator says they had brought dirhams from their homes for their needs, had given some away in charity and kept the rest. Ma'arif al-Qur'an, citing al-Bahr al-Muhit, draws from the coins that providing for life's necessary expenses is not contrary to zuhd or tawakkul.",
            "bn": "তাবারীর মতে সব কিরাআতের অর্থ এক, আর সবই আরবি ভাষার পরিচিত রূপ। তবে মূল রূপ হিসেবে তিনি ওয়ারিক পড়াই বেশি পছন্দ করেন, বাকিগুলো এসেছে উচ্চারণ হালকা করার তাগিদে। সঙ্গে স্পষ্ট করেন, অন্যগুলোর বিশুদ্ধতা তিনি অস্বীকার করছেন না। মুফাসসির ইবন কাসীর বলেন, প্রয়োজনের জন্য তারা ঘর থেকে দিরহাম এনেছিল, কিছু সদকা করেছিল আর বাকিটা রেখে দিয়েছিল। মাআরিফুল কুরআন আল-বাহরুল মুহীতের বরাতে বলে, জীবনের জরুরি খরচের ব্যবস্থা রাখা যুহদ বা তাওয়াক্কুলের পরিপন্থী নয়।"
          },
          {
            "en": "As-Sa'di finds in the sending of one man with the group's money the validity of agency, wakala, in buying and selling, and of partnership in it. Ibn Kathir notes the definite article in al-madina: it is the known city, the one they had left. At-Tabari names it Afsus; al-Qurtubi and al-Baghawi add that it was later called Tarsus. These are the commentators' identifications. The verse itself says only 'the city'.",
            "bn": "দলের টাকা দিয়ে একজনকে পাঠানো থেকে সা'দী বের করেন, কেনাবেচায় ওয়াকালা, অর্থাৎ প্রতিনিধি নিয়োগ বৈধ, আর তাতে শরিকানাও বৈধ। ইবন কাসীর লক্ষ করেন আল-মাদীনা শব্দের নির্দিষ্টবাচক 'আল': এ সেই চেনা শহর, যেখান থেকে তারা বেরিয়ে এসেছিল। তাবারী শহরটির নাম বলেন আফসূস। কুরতুবী ও বাগাভী যোগ করেন, পরে এর নাম হয় তারসূস। এগুলো তাফসীরকারদের শনাক্তকরণ। আয়াত নিজে শুধু 'শহর' বলেই থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Purest Food in Town",
          "bn": "শহরের সবচেয়ে পবিত্র খাবার"
        },
        "p": [
          {
            "en": "Fal-yanzur ayyuha azka ta'aman: and let him see which of its people has the azka food. At-Tabari reports three explanations of azka: 'Ikrimah said the most plentiful; Sa'id ibn Jubayr, by two chains, the most lawful; Qatadah, the best. Al-Baghawi adds ad-Dahhak's 'the most wholesome' and Muqatil ibn Hayyan's 'the finest'. Two more views come as things said: the cheapest, in al-Baghawi and al-Qurtubi, and the most blessed, in al-Qurtubi. Ma'arif al-Qur'an follows Sa'id ibn Jubayr: azka here denotes halal food.",
            "bn": "ফালইয়ানযুর আইয়ুহা আযকা তাআমা: সে যেন দেখে নগরবাসীর মধ্যে কার খাবার সবচেয়ে আযকা। আযকা শব্দের তিনটি ব্যাখ্যা তাবারী উল্লেখ করেন। ইকরিমার মতে সবচেয়ে বেশি পরিমাণ। সাঈদ ইবন জুবাইরের মতে, যা দুটি সনদে বর্ণিত, সবচেয়ে হালাল। আর কাতাদার মতে সবচেয়ে উত্তম। বাগাভী যোগ করেন দাহহাকের মত, সবচেয়ে তাইয়্যিব, আর মুকাতিল ইবন হাইয়ানের মত, সবচেয়ে উৎকৃষ্ট। 'বলা হয়' হিসেবে আরও দুটি মত আসে: সবচেয়ে সস্তা, বাগাভী ও কুরতুবীতে, আর সবচেয়ে বরকতময়, কুরতুবীতে। মাআরিফুল কুরআন সাঈদ ইবন জুবাইরের মত নেয়: এখানে আযকা মানে হালাল খাবার।"
          },
          {
            "en": "Ibn Kathir glosses azka as the most wholesome, citing 24:21 and 87:14 for the root's sense of purity, and notes that zakah takes its name from it because it makes wealth good and pure. He mentions 'the most plentiful' and answers that the first view is correct, since what they sought was good, lawful food, little or much. At-Tabari prefers 'the most lawful and pure', and ends his argument with a line worth keeping: the good lawful thing, even if little, is more than the foul unlawful thing, even if much.",
            "bn": "ইবন কাসীর আযকার অর্থ করেন সবচেয়ে তাইয়্যিব। শব্দমূলে যে পবিত্রতার অর্থ আছে, তা দেখাতে তিনি আনেন ২৪:২১ ও ৮৭:১৪। তিনি বলেন, যাকাত নামও এখান থেকেই, কারণ তা সম্পদকে ভালো ও পবিত্র করে। 'সবচেয়ে বেশি' মতটি উল্লেখ করে তাঁর জবাব, প্রথম মতটিই সঠিক। কারণ তাদের লক্ষ্য ছিল ভালো হালাল খাবার, অল্প হোক বা বেশি। তাবারীর পছন্দ 'সবচেয়ে হালাল ও পবিত্র'। যুক্তির শেষে তিনি এমন এক কথা বলেন যা মনে রাখার মতো: ভালো হালাল জিনিস অল্প হলেও মন্দ হারামের চেয়ে বেশি, সে হারাম যত বেশিই হোক।"
          },
          {
            "en": "Why would lawfulness be in doubt? At-Tabari allows that they meant the most lawful because they had left a people of idols and would not eat what they slaughtered. Al-Qurtubi relays from Ibn 'Abbas (RA): the most lawful slaughter, since the townsfolk slaughtered in the idol's name, though some among them hid their faith. Al-Baghawi reads it as food not gained by usurpation or any unlawful means. As-Sa'di reads it as the tastiest, permitting good food short of extravagance. Ma'arif al-Qur'an rules that where most food on sale is haram, eating it without first inquiring is not permitted.",
            "bn": "হালাল হওয়া নিয়ে সন্দেহই বা উঠবে কেন? তাবারী সম্ভাবনা হিসেবে বলেন, তারা মূর্তিপূজারি জাতিকে ছেড়ে এসেছিল, তাই সে জাতির জবাই করা পশু খাওয়া বৈধ মনে করত না। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন: সবচেয়ে হালাল জবাই, কারণ শহরের লোকেরা মূর্তির নামে জবাই করত, যদিও কিছু লোক ঈমান গোপন রাখত। বাগাভীর ব্যাখ্যায়, এমন খাবার যা জবরদখল বা অন্য কোনো হারাম পথে আসেনি। সা'দীর ব্যাখ্যায় অর্থ সবচেয়ে সুস্বাদু, আর তাতে অপচয়ের সীমা না ছাড়িয়ে ভালো খাবারের অনুমতি। মাআরিফুল কুরআনের বিধান: যেখানে বিক্রি হওয়া বেশিরভাগ খাবার হারাম, সেখানে আগে খোঁজ না নিয়ে খাওয়া জায়েয নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Soft Steps, Sealed Lips",
          "bn": "নরম পা, বন্ধ মুখ"
        },
        "p": [
          {
            "en": "Wal-yatalattaf: and let him be gentle and careful. At-Tabari: gentle in what he buys, on the road and in entering the city. Ibn Kathir: in his going out and on his way, in his buying and in his return, hiding himself as much as he can. Al-Baghawi: gentle on the road and in the city, staying covered and quiet. The Muyassar places the care in the bargaining itself, gentle with the seller so that they are not exposed. As-Sa'di adds that he should keep his brothers' state hidden.",
            "bn": "ওয়ালইয়াতালাত্তাফ: সে যেন কোমলভাবে, সাবধানে চলে। তাবারীর ব্যাখ্যায়, কেনাকাটায়, রাস্তায় আর শহরে ঢোকার সময় নরম ও সতর্ক থাকবে। ইবন কাসীর বলেন, বের হওয়া আর যাওয়ার পথে, কেনার সময় আর ফেরার পথে, যতটা পারে নিজেকে আড়ালে রাখবে। বাগাভীর ভাষায়, রাস্তায় ও শহরে নম্র থাকবে, চলবে আড়ালে, চুপচাপ। মুয়াসসার সতর্কতাটা রাখে দরদামের মধ্যেই: বিক্রেতার সঙ্গে নরমভাবে কেনাবেচা করবে, যেন তারা ধরা না পড়ে। সা'দী যোগ করেন, সে তার ভাইদের অবস্থাও গোপন রাখবে।"
          },
          {
            "en": "Wa-la yush'iranna bikum ahada: and let him make no one aware of you. Al-Qurtubi records, as something said, a further sense: if he himself is discovered, let him not drag his brothers into what has befallen him. The reason follows in 18:20, which Ibn Kathir and as-Sa'di read with this verse: if their people found them, they would stone them or force them back into their religion. That threat came from a particular people of the past, the idol-worshippers they had fled. The verse describes them and licenses nothing against any living person or community.",
            "bn": "ওয়ালা ইউশইরান্না বিকুম আহাদা: আর কাউকে যেন তোমাদের কথা জানতে না দেয়। কুরতুবী 'বলা হয়' হিসেবে আরেকটি অর্থ আনেন: সে নিজে ধরা পড়লেও যেন ভাইদের নিজের বিপদে জড়িয়ে না ফেলে। কারণটা আসে ১৮:২০ আয়াতে, ইবন কাসীর আর সা'দী যা এই আয়াতের সঙ্গে মিলিয়ে পড়েন: তাদের জাতি খোঁজ পেলে পাথর মেরে হত্যা করবে, নয়তো জোর করে নিজেদের ধর্মে ফিরিয়ে নেবে। এই হুমকি এসেছিল অতীতের এক নির্দিষ্ট জাতির কাছ থেকে, যে মূর্তিপূজারিদের ছেড়ে তারা পালিয়েছিল। আয়াত তাদের বর্ণনা দেয় মাত্র। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          },
          {
            "en": "Around this verse the commentaries carry long stories. At-Tabari relays them from Wahb ibn Munabbih, Ibn Ishaq and 'Ikrimah, with names for kings and for the youth who was sent. Al-Qurtubi relays from Ibn 'Abbas (RA), through an-Nahhas, that their coins were like the hoofs of young camels. These are reports, not the Qur'an's own telling, and none of the commentaries consulted attaches a hadith to this verse. What the verse keeps is enough: young believers who woke unsure, said so, and then did with care what was theirs to do.",
            "bn": "এই আয়াত ঘিরে তাফসীরগুলোতে লম্বা লম্বা কাহিনি আছে। তাবারী সেগুলো আনেন ওয়াহব ইবন মুনাব্বিহ, ইবন ইসহাক ও ইকরিমা থেকে, তাতে রাজাদের আর যাকে পাঠানো হয়েছিল তার নামও আছে। কুরতুবী নাহহাসের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন, তাদের মুদ্রা ছিল উটের বাচ্চার খুরের মতো। এগুলো বর্ণনা, কুরআনের নিজের বয়ান নয়। আর যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করে না। আয়াত নিজে যা ধরে রাখে তা-ই যথেষ্ট: কয়েকজন তরুণ মুমিন জেগে উঠে নিশ্চিত হতে পারল না, সে কথা মুখে স্বীকার করল, তারপর যে কাজ তাদের নিজেদের, তা যত্নের সঙ্গে করল।"
          }
        ]
      }
    ]
  },
  "18:23-24": {
    "sections": [
      {
        "h": {
          "en": "Between Two Disputed Numbers",
          "bn": "সংখ্যার দুই বিতর্কের মাঝে"
        },
        "p": [
          {
            "en": "Wa la taqulanna li-shay'in inni fa'ilun dhalika ghadan, illa an yasha'a-llah: never say of anything, I will do that tomorrow, without adding, if Allah wills. The two verses sit inside the story of the youths of the Cave. Just before them, 18:22 lists the guesses about how many the sleepers were and tells the Prophet ﷺ to say that his Lord knows their number best. Just after them, 18:25 gives their stay as 309 years, and 18:26 replies that Allah knows best how long they stayed.",
            "bn": "ওয়ালা তাকূলান্না লিশাইয়িন ইন্নী ফাইলুন যালিকা গাদান, ইল্লা আঁই ইয়াশাআল্লাহ: কোনো কাজের ব্যাপারে কখনো বলবেন না যে আমি ওটা আগামীকাল করব, 'আল্লাহ চাইলে' কথাটি না জুড়ে। আয়াত দুটি গুহাবাসী যুবকদের কাহিনির ভেতরেই। ঠিক আগে ১৮:২২ আয়াতে আছে ঘুমন্তদের সংখ্যা নিয়ে মানুষের নানা আন্দাজ, আর নবী ﷺ-কে বলতে বলা হয়েছে: তাদের সংখ্যা আমার রবই ভালো জানেন। ঠিক পরে ১৮:২৫ আয়াত জানায়, তারা গুহায় ছিল ৩০৯ বছর। আর ১৮:২৬ আয়াত বলে, তারা কতকাল ছিল তা আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Ma'arif al-Qur'an reads these as the story's last four verses: the first two teach the Prophet ﷺ and his Ummah to say insha'Allah with any promise about the future, and the third settles how long the sleepers stayed. As-Sa'di adds that the prohibition, though it came for a particular cause and was addressed to the Messenger, speaks to everyone who is accountable. Al-Qurtubi agrees: the verse addresses the Prophet ﷺ and then covers his whole Ummah, because the matter recurs so often among people.",
            "bn": "মাআরিফুল কুরআনের মতে এই চারটি আয়াতেই কাহিনির সমাপ্তি। প্রথম দুটি আয়াত নবী ﷺ ও তাঁর উম্মতকে শেখায়, ভবিষ্যতের কোনো ওয়াদা করলে সঙ্গে ইনশাআল্লাহ বলতে হবে। তৃতীয়টি মীমাংসা করে, ঘুমন্তরা গুহায় কতকাল ছিল। সা'দী যোগ করেন, নিষেধটি এসেছে বিশেষ এক উপলক্ষে, রাসূল ﷺ-কে উদ্দেশ করে, তবু এর সম্বোধন দায়িত্বপ্রাপ্ত প্রত্যেক মানুষের প্রতি। কুরতুবীও তাই বলেন: আয়াতটি নবী ﷺ-কে সম্বোধন করে, তারপর তাঁর গোটা উম্মতকে শামিল করে, কারণ এমন ঘটনা মানুষের জীবনে বারবার ঘটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Questions, Fifteen Days",
          "bn": "তিন প্রশ্ন, পনেরো দিনের অপেক্ষা"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens with what he says the scholars hold. The unbelievers asked the Prophet ﷺ about the spirit, the youths and Dhul-Qarnayn, and he said, tomorrow I will tell you the answer to your questions, without making the exception. The revelation was held back for fifteen days, until it weighed on him and the unbelievers spread rumours, and then the surah came down bringing relief. Al-Baghawi names the people of Makka and the same three questions, but says only that the revelation tarried some days.",
            "bn": "কুরতুবী শুরু করেন আলেমদের বক্তব্য দিয়ে। কাফেররা নবী ﷺ-কে রূহ, সেই যুবকদল আর যুলকারনাইন সম্পর্কে প্রশ্ন করেছিল। তিনি বলেছিলেন, তোমাদের প্রশ্নের উত্তর আগামীকাল জানাব, কিন্তু ইনশাআল্লাহ বলেননি। এরপর পনেরো দিন ওহি বন্ধ থাকে। ব্যাপারটা তাঁর জন্য কষ্টকর হয়ে ওঠে, আর কাফেররা তাঁকে নিয়ে নানা গুজব ছড়ায়। তারপর স্বস্তির বার্তা নিয়ে সূরাটি নাযিল হয়। বাগাভীও মক্কাবাসীর সেই তিনটি প্রশ্নের কথা বলেন, তবে তাঁর বর্ণনায় শুধু এটুকু আছে যে ওহি কিছুদিন থেমে ছিল।"
          },
          {
            "en": "At-Tabari carries the report with care: this was said to the Prophet ﷺ as it has reached us, he writes, and the revelation was withheld fifteen days, as it is said. His questioners asked about three matters, one of them the youths of the Cave, and were promised an answer the next day. The delay grieved the Prophet ﷺ until Allah sent down the answers and taught him what to say in his promises. Ibn Kathir refers to his fuller account at the start of the surah and repeats only its outline.",
            "bn": "তাবারী বর্ণনাটি আনেন সাবধানে। তিনি লেখেন, আমাদের কাছে যা পৌঁছেছে সে অনুযায়ী নবী ﷺ-কে এ কথা বলা হয়েছিল, আর বলা হয়ে থাকে যে ওহি পনেরো দিন থেমে ছিল। তাঁর বর্ণনায় প্রশ্নকারীরা তিনটি বিষয় জানতে চেয়েছিল, যার একটি গুহার যুবকদের কথা, আর পরদিন উত্তর দেওয়ার কথা দেওয়া হয়। বিলম্ব নবী ﷺ-কে ব্যথিত করে। তারপর আল্লাহ উত্তরগুলো নাযিল করেন এবং ওয়াদা করার সময় কী বলতে হয় তা শিখিয়ে দেন। ইবন কাসীর সূরার শুরুতে দেওয়া তাঁর বিস্তারিত বিবরণের কথা বলে এখানে শুধু রূপরেখাটুকু দেন।"
          },
          {
            "en": "Ma'arif al-Qur'an traces the report, through the book Lubab, to Ibn 'Abbas, and says the Makkans asked as the Jews had coached them. Each commentator also names what the verse does: at-Tabari calls it ta'dib, a schooling in manners from Allah to His Prophet ﷺ; Ibn Kathir, guidance to the right etiquette; al-Qurtubi relays the scholars' word 'itab, an admonition. The questioners appear only as these reports describe them, at one moment in Makka, and nothing here licenses anything against any living person or community, the Jews included.",
            "bn": "মাআরিফুল কুরআন 'লুবাব' গ্রন্থের মাধ্যমে বর্ণনাটির সূত্র ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছে দেয় এবং বলে, মক্কাবাসীরা প্রশ্নগুলো করেছিল ইহুদিদের শিখিয়ে দেওয়া মতো। আয়াতটি কী করছে, প্রত্যেক মুফাসসির তারও নাম দেন। তাবারী একে বলেন তা'দীব, অর্থাৎ আল্লাহর পক্ষ থেকে তাঁর নবী ﷺ-কে আদব শেখানো। ইবন কাসীরের ভাষায় এটি সঠিক আদবের দিকে পথনির্দেশ। কুরতুবী তুলে ধরেন আলেমদের শব্দ ইতাব, অর্থাৎ সতর্ক করে দেওয়া। প্রশ্নকারীরা এখানে আছে কেবল এই বর্ণনাগুলোর ভাষায়, মক্কার একটি মুহূর্তে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এখানে কোনো কিছুরই অনুমতি নেই, ইহুদিদের বিরুদ্ধেও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Clause Belongs There",
          "bn": "শর্তটুকু কেন জরুরি"
        },
        "p": [
          {
            "en": "Al-Qurtubi explains the command through truthful speech. A plan for tomorrow is to be tied to Allah's will so that it is not stated as a settled fact: whoever says, I will surely do it, and then does not, has spoken falsely, while whoever adds, if Allah wills, has stepped outside asserting it as certain. Ibn Kathir grounds it in knowledge: the plan is referred to Allah, the Knower of the unseen, who knows what was, what will be, and how what was not would have been.",
            "bn": "কুরতুবী নির্দেশটি ব্যাখ্যা করেন সত্য কথার দিক থেকে। আগামীকালের পরিকল্পনাকে আল্লাহর ইচ্ছার সঙ্গে জুড়ে দিতে হবে, যাতে তা নিশ্চিত তথ্য হিসেবে ঘোষিত না হয়। কেউ যদি বলে 'আমি অবশ্যই করব' আর পরে না করে, তবে সে মিথ্যা বলল। আর যে সঙ্গে 'ইনশাআল্লাহ' জুড়ে দেয়, সে নিশ্চিত দাবির সীমা থেকে বেরিয়ে আসে। ইবন কাসীর এর ভিত্তি খোঁজেন জ্ঞানে: পরিকল্পনা সঁপে দিতে হবে গায়েবের জ্ঞানী আল্লাহর কাছে, যিনি জানেন যা হয়েছে, যা হবে, আর যা হয়নি তা হলে কেমন হতো।"
          },
          {
            "en": "As-Sa'di names what goes wrong without the phrase and what comes with it. Without it a person speaks about the unseen future, not knowing whether he will do the thing or whether it will happen, and hands the act to his own will alone, though all will belongs to Allah; he cites 81:29, you do not will unless Allah wills, the Lord of the worlds. With it come ease, blessing, and the servant's seeking of his Lord's help.",
            "bn": "কথাটি না বললে কী বিপদ আর বললে কী লাভ, সা'দী দুটোই দেখান। না বললে মানুষ অজানা ভবিষ্যৎ নিয়ে কথা বলে, অথচ সে জানে না কাজটি করতে পারবে কি না, কিংবা আদৌ ঘটবে কি না। তা ছাড়া সে কাজটিকে শুধু নিজের ইচ্ছার হাতে তুলে দেয়, অথচ সব ইচ্ছা আল্লাহর। তিনি ৮১:২৯ আয়াত উদ্ধৃত করেন: তোমরা ইচ্ছা করতে পারো না, যদি না জগৎসমূহের রব আল্লাহ ইচ্ছা করেন। আর বললে আসে সহজতা, বরকত, আর রবের কাছে বান্দার সাহায্য চাওয়া।"
          },
          {
            "en": "The phrase illa an yasha'a-llah, literally except that Allah wills, needs a word supplied. At-Tabari reads it as except that you say with it, if Allah wills, the verb say being left out because the speech points to it. Al-Qurtubi quotes Ibn 'Atiyya to the same effect and names it the view of al-Kisa'i, al-Farra' and al-Akhfash; the Basrans read it as by the will of Allah. A reading that tied the exception to do not say itself, at-Tabari calls far from the plain sense, and Ibn 'Atiyya says it should never have been reported.",
            "bn": "ইল্লা আঁই ইয়াশাআল্লাহ, শব্দে শব্দে 'যদি না আল্লাহ চান'। এখানে একটি শব্দ উহ্য ধরে নিতে হয়। তাবারী অর্থ করেন: যদি না সঙ্গে বলো 'ইনশাআল্লাহ'। 'বলো' ক্রিয়াটি বাদ পড়েছে, কারণ বাক্যই তা বুঝিয়ে দেয়। কুরতুবী একই অর্থে ইবন আতিয়্যার উদ্ধৃতি দেন এবং জানান, এটি কিসাঈ, ফাররা ও আখফাশের মত। বসরার ব্যাকরণবিদেরা অর্থ করেন 'আল্লাহর ইচ্ছায়'। আরেকটি পাঠ ব্যতিক্রমকে সরাসরি 'বলো না'-র সঙ্গে জুড়েছিল। তাবারী বলেন, তা বাহ্যিক অর্থ থেকে অনেক দূরে। আর ইবন আতিয়্যার মতে তা উল্লেখ করারই যোগ্য ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sulayman (AS) in the Sahihs",
          "bn": "সহীহ গ্রন্থে সুলাইমান (আঃ)"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches a hadith here, saying it is established in the two Sahihs from Abu Hurayrah, with reports differing on the number of wives. Al-Bukhari's wording (6720), rendered from his Arabic, reads in full: Sulayman (AS) said, Tonight I will go round ninety women, each of whom will bear a boy who will fight in the way of Allah. His companion, Sufyan said meaning the angel, said to him: Say, if Allah wills. But he forgot. He went round them, and none of them brought a child except one, with half a boy.",
            "bn": "ইবন কাসীর এখানে একটি হাদীস যুক্ত করেন এবং বলেন, তা দুই সহীহ গ্রন্থে আবু হুরায়রা (রাঃ) থেকে প্রমাণিত, যদিও স্ত্রীদের সংখ্যা নিয়ে বর্ণনাগুলো ভিন্ন। বুখারীর ভাষ্য (৬৭২০), তাঁর আরবি থেকে অনুবাদ করে, পুরোটা এই: সুলাইমান (আঃ) বললেন, আজ রাতে আমি নব্বই জন স্ত্রীর কাছে যাব, তাদের প্রত্যেকে এমন পুত্র জন্ম দেবে যে আল্লাহর পথে লড়াই করবে। তাঁর সঙ্গী, সুফিয়ান বলেন অর্থাৎ ফেরেশতা, তাঁকে বললেন: বলুন, ইনশাআল্লাহ। কিন্তু তিনি ভুলে গেলেন। তিনি সবার কাছে গেলেন, অথচ তাদের একজন ছাড়া কেউ সন্তান জন্ম দিল না, আর সে-ও দিল অর্ধেক শিশু।"
          },
          {
            "en": "Abu Hurayrah, narrating it, said: Had he said, if Allah wills, he would not have failed, and it would have been the attainment of his need. And once he said: the Messenger of Allah ﷺ said, Had he made the exception. Al-Bukhari placed it in his Sahih, and Muslim records it too (1654), with sixty, seventy and ninety wives across its versions. Ibn Kathir's English renders lam yahnath as he would not have broken his oath.",
            "bn": "আবু হুরায়রা (রাঃ) বর্ণনা করতে গিয়ে বলেন: তিনি যদি ইনশাআল্লাহ বলতেন, তবে ব্যর্থ হতেন না, আর তাঁর প্রয়োজনও পূরণ হতো। আরেকবার তিনি বলেন: আল্লাহর রাসূল ﷺ বলেছেন, যদি তিনি ব্যতিক্রম জুড়ে দিতেন। বুখারী হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন, আর মুসলিমও এটি বর্ণনা করেছেন (১৬৫৪), যার বিভিন্ন বর্ণনায় স্ত্রীর সংখ্যা ষাট, সত্তর ও নব্বই। ইবন কাসীরের ইংরেজি অনুবাদে লাম ইয়াহনাস কথাটির অর্থ করা হয়েছে: তিনি কসম ভঙ্গকারী হতেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembering After Forgetting",
          "bn": "ভুলে যাওয়ার পর স্মরণ"
        },
        "p": [
          {
            "en": "Wadhkur rabbaka idha nasita: and remember your Lord when you forget. At-Tabari says the interpreters differed, and the fetched commentaries give three readings. First: if you forgot the exception, make it when you remember. Ibn Kathir gives this from Abu al-'Aliya and al-Hasan al-Basri, as at-Tabari does with chains, and al-Baghawi names Ibn 'Abbas, Mujahid and al-Hasan. The Muyassar glosses it as saying in sha' Allah, and as-Sa'di reasons that a human servant is bound to slip, so he is told to add it once he remembers.",
            "bn": "ওয়াযকুর রাব্বাকা ইযা নাসীতা: আর যখন ভুলে যাও, তোমার রবকে স্মরণ করো। তাবারী বলেন, তাফসীরকারেরা এর অর্থে মতভেদ করেছেন। সংগৃহীত তাফসীরগুলোতে তিনটি পাঠ পাওয়া যায়। প্রথম পাঠ: ব্যতিক্রম বলতে ভুলে গেলে যখন মনে পড়ে তখন বলে নাও। ইবন কাসীর এটি আনেন আবুল আলিয়া ও হাসান বসরী থেকে, তাবারীও সনদসহ তাঁদের কথা এনেছেন। বাগাভী নাম করেন ইবন আব্বাস (রাঃ), মুজাহিদ ও হাসানের। মুয়াসসারের ব্যাখ্যা: ইনশাআল্লাহ বলে রবকে স্মরণ করো। সা'দীর যুক্তি, বান্দা মানুষ, ভুল তার হবেই, তাই মনে পড়লেই কথাটি জুড়ে দেওয়ার হুকুম।"
          },
          {
            "en": "Second: remember Allah whenever you forget anything. Ibn Kathir offers it as another possible aspect of the verse: forgetting arises from Shaytan, as Musa's young companion says in 18:63, and the remembrance of Allah drives Shaytan away, so remembering Him becomes a cause of recall. The Muyassar and as-Sa'di both say that remembering Allah removes forgetting. Al-Qurtubi lists it among other sayings: if you forget something, remember Him and He will remind you; remember Him when you forget all else, or forget yourself, and that is the reality of remembrance.",
            "bn": "দ্বিতীয় পাঠ: যা-ই ভুলে যান, আল্লাহকে স্মরণ করুন। ইবন কাসীর এটিকে আয়াতের আরেকটি সম্ভাব্য দিক হিসেবে পেশ করেন। ভুলে যাওয়ার উৎস শয়তান, যেমন মূসা (আঃ)-এর তরুণ সঙ্গী ১৮:৬৩ আয়াতে বলেছিলেন। আর আল্লাহর জিকির শয়তানকে তাড়িয়ে দেয়, ফলে তাঁর স্মরণই হয়ে ওঠে মনে পড়ার উপায়। মুয়াসসার ও সা'দী দুজনেই বলেন, আল্লাহর জিকির ভুলে যাওয়া দূর করে। কুরতুবী অন্য কয়েকটি উক্তির সঙ্গে এটিও আনেন: কিছু ভুলে গেলে তাঁকে স্মরণ করো, তিনি মনে করিয়ে দেবেন। আর অন্য সবকিছু ভুলে গেলে, এমনকি নিজেকে ভুলে গেলেও তাঁকে স্মরণ করো, সেটাই জিকিরের প্রকৃত রূপ।"
          }
        ]
      },
      {
        "h": {
          "en": "Repentance, Anger, a Missed Prayer",
          "bn": "তওবা, রাগ আর ছুটে যাওয়া নামাজ"
        },
        "p": [
          {
            "en": "The third reading makes the verse's last clause the remedy. A Kufan named Muhammad, who used to explain the Qur'an, said that whoever forgets to say in sha' Allah makes his repentance, or its expiation, by saying: perhaps my Lord will guide me nearer than this to right guidance. At-Tabari carries this with its chain and al-Baghawi under some said; al-Qurtubi calls him Muhammad al-Kufi the exegete, and adds that the majority hold it to be a commanded supplication without that restriction. The article names all three readings and chooses none.",
            "bn": "তৃতীয় পাঠে আয়াতের শেষ বাক্যটিই প্রতিকার। কুফার মুহাম্মাদ নামে এক ব্যক্তি, যিনি কুরআনের তাফসীর করতেন, বলেছেন: কেউ ইনশাআল্লাহ বলতে ভুলে গেলে তার তওবা, কিংবা তার কাফফারা, হলো এ কথা বলা: আশা করি আমার রব আমাকে এর চেয়েও সঠিক পথের নিকটে পৌঁছে দেবেন। তাবারী এটি সনদসহ আনেন, বাগাভী আনেন 'কেউ কেউ বলেছেন' বলে। কুরতুবী তাঁকে চেনান মুহাম্মাদ আল-কূফী আল-মুফাসসির নামে, আর যোগ করেন, অধিকাংশ আলেমের মতে এটি নির্দেশিত দোয়া, এমন কোনো বিশেষ শর্ত ছাড়াই। তিনটি পাঠের কোনোটিকেই এখানে বেছে নেওয়া হচ্ছে না।"
          },
          {
            "en": "Other readings stand beside these. Ibn Kathir and al-Baghawi give 'Ikrima as saying, remember your Lord when you are angry, and Ibn Kathir calls that an explanation by consequence; at-Tabari's chains from 'Ikrima have, when you disobey. Weighing the exception reading against 'Ikrima's, at-Tabari prefers: remember your Lord when you have left off His remembrance, since forgetting, in the speech of the Arabs, can mean leaving a thing.",
            "bn": "এগুলোর পাশে আরও পাঠ আছে। ইবন কাসীর ও বাগাভী ইকরিমার উক্তি আনেন: রাগ হলে তোমার রবকে স্মরণ করো। ইবন কাসীর বলেন, এটি পরিণতির দিক থেকে করা ব্যাখ্যা। তাবারীর সনদগুলোতে ইকরিমার কথা: যখন নাফরমানি করো। ব্যতিক্রমের পাঠ আর ইকরিমার পাঠ মিলিয়ে দেখে তাবারী অগ্রাধিকার দেন এ অর্থকে: যখন তাঁর জিকির ছেড়ে দাও, তখন তোমার রবকে স্মরণ করো। কারণ আরবদের ভাষায় ভুলে যাওয়ার এক অর্থ ছেড়ে দেওয়া।"
          },
          {
            "en": "Al-Baghawi also reports from ad-Dahhak and as-Suddi that the clause concerns prayer. Al-Baghawi supports this, through his own chain to Anas, with a narration that Muslim records in his Sahih (684), whose wording reads in full: whoever forgets a prayer, let him pray it when he remembers it; there is no expiation for it except that. Qatada then recited, and establish prayer for My remembrance (20:14). It is cited for this reading, not reported as the occasion of the verse.",
            "bn": "বাগাভী আরও জানান, দাহহাক ও সুদ্দীর মতে কথাটি নামাজ নিয়ে। বাগাভী নিজের সনদে আনাস (রাঃ) পর্যন্ত পৌঁছে একটি হাদীস দিয়ে এ পাঠকে সমর্থন করেন। মুসলিম তাঁর সহীহ গ্রন্থে (৬৮৪) হাদীসটি এনেছেন, পুরো ভাষ্য এই: যে নামাজ ভুলে যায়, মনে পড়লে সে যেন তা আদায় করে, এ ছাড়া এর কোনো কাফফারা নেই। এরপর কাতাদা পাঠ করেন: আর আমার স্মরণে নামাজ কায়েম করো (২০:১৪)। হাদীসটি এ পাঠের সমর্থনে উদ্ধৃত, আয়াত নাযিলের উপলক্ষ হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Saying It a Year Later",
          "bn": "এক বছর পরে বললেও"
        },
        "p": [
          {
            "en": "The first reading opens a question of law. At-Tabari and Ibn Kathir record from Ibn 'Abbas, through Hushaym, al-A'mash and Mujahid, that a man who swears an oath may make the exception even up to a year later, and that he read this clause that way; both add that al-A'mash, asked if he heard it from Mujahid, named Layth ibn Abi Sulaym. Al-Qurtubi has Ibn 'Abbas holding that whoever remembers, even after a year, has not broken his oath, with Mujahid agreeing, and al-Hasan allowing it while still in the same sitting.",
            "bn": "প্রথম পাঠ থেকে ফিকহের একটি প্রশ্ন ওঠে। তাবারী ও ইবন কাসীর হুশাইম, আ'মাশ ও মুজাহিদের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: কসমকারী এক বছর পর পর্যন্তও ব্যতিক্রম জুড়ে দিতে পারে, আর তিনি এ বাক্যটি এভাবেই বুঝতেন। দুজনেই যোগ করেন, আ'মাশকে জিজ্ঞেস করা হয়েছিল তিনি কি এটা মুজাহিদের কাছে শুনেছেন। তিনি জানান, তাঁকে শুনিয়েছেন লাইস ইবন আবী সুলাইম। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ)-এর মত: এক বছর পরেও মনে পড়ে বললে কসম ভঙ্গ হয় না, মুজাহিদও তাই বলেন। আর হাসানের মতে এর অনুমতি ততক্ষণ, যতক্ষণ সে একই মজলিসে আছে।"
          },
          {
            "en": "Al-Baghawi says some allowed it if little time had passed, and a group allowed none unless joined to the speech. Al-Qurtubi relays from al-Ghaznawi a report of two years from Ibn 'Abbas, read as making up the blessing of the phrase to be free of sin, since an exception with legal effect is valid only when connected. At-Tabari says to add it even after breaking the oath, to lift the blame, but the expiation stands unless the exception was joined to the oath. Ibn Kathir calls this correct and the fittest reading of Ibn 'Abbas.",
            "bn": "বাগাভী জানান, কারও মতে সময় অল্প গেলে চলে, আর একদল আলেম বাক্যের সঙ্গে যুক্ত না হলে ব্যতিক্রম মানেনই না। কুরতুবী গাযনাবীর সূত্রে ইবন আব্বাস (রাঃ) থেকে দুই বছরের একটি বর্ণনা আনেন। গাযনাবী এর অর্থ করেন, গুনাহ থেকে বাঁচতে কথাটির বরকত পুষিয়ে নেওয়া, কারণ আইনি প্রভাব রাখে এমন ব্যতিক্রম কেবল যুক্ত অবস্থায়ই শুদ্ধ। তাবারী বলেন, কসম ভাঙার পরেও তা বলে নেবে, যাতে দোষ দূর হয়। তবে ব্যতিক্রম কসমের সঙ্গে যুক্ত না থাকলে কাফফারা থেকেই যায়। ইবন কাসীর একে সঠিক এবং ইবন আব্বাস (রাঃ)-এর কথার সবচেয়ে মানানসই ব্যাখ্যা বলেন।"
          },
          {
            "en": "Two further views narrow the clause itself. Ibn Kathir cites at-Tabarani's report from Ibn 'Abbas that the late exception was particular to the Messenger ﷺ, and that anyone else may make it only when joined to the oath, with the note that al-Walid alone narrates it. Ibn 'Atiyya, quoted by al-Qurtubi, says the verse is not about oaths but about the sunna of the exception outside them. Ma'arif al-Qur'an calls the phrase recommended, says a late saying is for blessing and confessing servitude, not for making a statement conditional, and leaves contracts to the jurists, who differ.",
            "bn": "আরও দুটি মত আয়াতের পরিধিই ছোট করে আনে। ইবন কাসীর তাবারানীর একটি বর্ণনা উদ্ধৃত করেন, ইবন আব্বাস (রাঃ) থেকে: পরে ব্যতিক্রম জুড়ে দেওয়ার সুযোগ ছিল কেবল রাসূল ﷺ-এর জন্য, অন্য কেউ তা করতে পারে শুধু কসমের সঙ্গে যুক্ত করে। সঙ্গে মন্তব্য আছে, এটি ওয়ালীদ একাই বর্ণনা করেছেন। কুরতুবীর উদ্ধৃতিতে ইবন আতিয়্যা বলেন, আয়াতটি কসম নিয়ে নয়, কসমের বাইরে ইনশাআল্লাহ বলার সুন্নাত নিয়ে। মাআরিফুল কুরআন কথাটিকে মুস্তাহাব বলে। পরে বলাটা বরকত আর বন্দেগির স্বীকৃতির জন্য, বক্তব্যকে শর্তযুক্ত করার জন্য নয়। চুক্তির প্রশ্নটি সে ফকীহদের হাতে ছেড়ে দেয়, যাঁদের মধ্যে মতভেদ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nearer Than This to Right",
          "bn": "এর চেয়ে নিকটতর সঠিক পথ"
        },
        "p": [
          {
            "en": "Wa qul 'asa an yahdiyani rabbi li-aqraba min hadha rashada: and say, perhaps my Lord will guide me to what is nearer than this in right guidance. At-Tabari glosses it: perhaps Allah will guide me and set me on something more correct than what I promised you, if He wills. Ibn Kathir: when asked about something you do not know, ask Allah and turn to Him to grant you what is right. Al-Baghawi offers more: keep me firm on a path nearer to Him and more rightly guided; or guide me to what is better than recalling what I forgot.",
            "bn": "ওয়া কুল আসা আঁই ইয়াহদিয়ানি রাব্বী লিআকরাবা মিন হাযা রাশাদা: আর বলো, আশা করি আমার রব আমাকে এর চেয়েও সঠিক পথের নিকটে পৌঁছে দেবেন। তাবারীর ব্যাখ্যা: হয়তো আল্লাহ আমাকে পথ দেখাবেন, আর তোমাদের যা ওয়াদা দিয়েছিলাম তার চেয়েও সঠিক কিছুতে আমাকে স্থির রাখবেন, যদি তিনি চান। ইবন কাসীরের ব্যাখ্যা: অজানা কোনো বিষয়ে প্রশ্ন এলে আল্লাহর কাছে চাও, তাঁর দিকে ফেরো, যেন তিনি সঠিকটির তাওফীক দেন। বাগাভী আরও অর্থ দেন। আমাকে এমন পথে অবিচল রাখুন যা তাঁর আরও নিকটে ও আরও সঠিক। অথবা, যা ভুলে গেছি তা মনে পড়ার চেয়েও উত্তম কিছুর দিকে আমাকে পথ দেখান।"
          },
          {
            "en": "Al-Baghawi's third gloss, under it is said, ties the clause to the questioners: since they asked about the Cave in obstinacy, he was told to say that Allah would give him proofs of his prophethood more telling than that story, and He did, giving him knowledge of the hidden histories of the messengers that was clearer still. The Muyassar and as-Sa'di read it as the nearest of the roads that lead to guidance, and as-Sa'di adds that whoever prays this and then strives is worthy of help in all his affairs.",
            "bn": "বাগাভীর তৃতীয় ব্যাখ্যা, 'বলা হয়' কথাটি দিয়ে, বাক্যটিকে প্রশ্নকারীদের সঙ্গে যুক্ত করে। তারা জেদের বশে গুহার কাহিনি জিজ্ঞেস করেছিল। তাই তাঁকে বলতে বলা হলো, আল্লাহ তাঁকে নবুওয়াতের এমন প্রমাণ দেবেন যা ওই কাহিনির চেয়েও জোরালো। আল্লাহ তা দিয়েছেনও: নবী-রাসূলদের অদৃশ্য ইতিহাসের জ্ঞান, যা প্রমাণ হিসেবে আরও পরিষ্কার। মুয়াসসার ও সা'দী এর অর্থ করেন হিদায়াতের দিকে নিয়ে যাওয়া পথগুলোর মধ্যে নিকটতমটি। সা'দী যোগ করেন, যে এভাবে দোয়া করে তারপর চেষ্টায় লেগে থাকে, সব কাজে সে আল্লাহর সাহায্য পাওয়ার যোগ্য।"
          }
        ]
      }
    ]
  },
  "18:26": {
    "sections": [
      {
        "h": {
          "en": "Right After the Number",
          "bn": "সংখ্যার ঠিক পরেই"
        },
        "p": [
          {
            "en": "Qul Allahu a'lamu bima labithu: say, Allah knows best how long they stayed. The verse follows 18:25, which gives the figure of 300 years and nine more. In twenty-three Arabic words it makes five moves: a command to say, a statement that the unseen of the heavens and the earth is His, an exclamation at how He sees and hears, a denial that they have any guardian besides Him, and a statement that He shares His rule with no one. Nearly each clause has drawn more than a single reading.",
            "bn": "কুলিল্লাহু আ'লামু বিমা লাবিসু: বলো, তারা কত কাল ছিল আল্লাহই ভালো জানেন। আয়াতটি আসে ১৮:২৫-এর পরে, যেখানে ৩০০ বছর আর তার সাথে আরও ৯ বছরের হিসাব দেওয়া হয়েছে। আরবিতে মাত্র তেইশটি শব্দ, অথচ তাতে পাঁচটি কথা। প্রথমে বলার আদেশ। তারপর ঘোষণা, আসমান ও যমীনের অদৃশ্য তাঁরই। তারপর তাঁর দেখা ও শোনার উপর বিস্ময়। এরপর বলা হয়, তিনি ছাড়া তাদের কোনো অভিভাবক নেই। শেষে, নিজের কর্তৃত্বে তিনি কাউকে শরীক করেন না। প্রায় প্রতিটি অংশের একাধিক ব্যাখ্যা পাওয়া যায়।"
          },
          {
            "en": "Ibn Kathir reads the first clause as a rule of conduct for the Prophet ﷺ. If you are asked how long they stayed, and you have no knowledge of it and no instruction from Allah, put nothing forward; in such a case say, Allah knows best. Al-Muyassar gives the same gloss in almost the same words. The passage is already crowded with figures. 18:22 called the guesses about how many the youths were a stab at the unseen, and 18:23 and 18:24 told the Prophet ﷺ to tie his plans to Allah's will. Here the count turns from people to years.",
            "bn": "ইবন কাসীর প্রথম অংশটিকে নবী ﷺ-এর জন্য আচরণের নিয়ম হিসেবে পড়েন। কেউ যদি জিজ্ঞেস করে তারা কত কাল ছিল, আর এ বিষয়ে আপনার কাছে কোনো জ্ঞান বা আল্লাহর পক্ষ থেকে কোনো নির্দেশনা না থাকে, তবে নিজে থেকে কিছু বলবেন না। এমন ক্ষেত্রে বলুন, আল্লাহই ভালো জানেন। মুয়াসসারও প্রায় একই ভাষায় একই ব্যাখ্যা দেয়। এ অংশে সংখ্যার ভিড় আগে থেকেই আছে। ১৮:২২ যুবকদের সংখ্যা নিয়ে লোকের আন্দাজকে বলেছে অদৃশ্যের দিকে ঢিল ছোড়া। ১৮:২৩ ও ১৮:২৪ নবী ﷺ-কে বলেছে, প্রতিটি পরিকল্পনা আল্লাহর ইচ্ছার সাথে জুড়ে দিতে। এবার গণনা মানুষ থেকে সরে আসে বছরের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "His Statement, or Theirs?",
          "bn": "আল্লাহর ঘোষণা, নাকি লোকের দাবি?"
        },
        "p": [
          {
            "en": "What the command answers depends on how 18:25 is read, and here the commentators divide. Ibn Kathir holds that the 309 years are Allah's own statement, and that this verse tells the Prophet ﷺ to leave any further dispute to Him: no one knows the matter except Allah, or whoever among His creatures He informs. He names Mujahid for this view, along with several scholars of the earlier and later generations, and says it is also the choice of Ibn Jarir at-Tabari.",
            "bn": "আদেশটি কিসের জবাব, তা নির্ভর করে ১৮:২৫ কীভাবে পড়া হচ্ছে তার উপর। এখানে তাফসীরকারেরা দুই ভাগ। ইবন কাসীরের মতে ৩০৯ বছর আল্লাহর নিজের ঘোষণা। আর এ আয়াত নবী ﷺ-কে বলছে, এরপর আর কোনো বিতর্ক থাকলে তা আল্লাহর উপর ছেড়ে দিতে। বিষয়টা আল্লাহ ছাড়া কেউ জানে না, কিংবা জানে তাঁর সৃষ্টির মধ্যে যাকে তিনি জানান। এ মতের পক্ষে তিনি মুজাহিদের নাম নেন, সাথে আগের ও পরের যুগের একাধিক আলিমের কথা বলেন। তিনি আরও বলেন, ইবন জারীর তাবারীরও পছন্দ এটাই।"
          },
          {
            "en": "Qatadah read it the other way. Ibn Kathir relays him saying that the 300 years and nine were the saying of the People of the Book, and that Allah answered it with: say, Allah knows best how long they stayed. Qatadah pointed to the reading of 'Abdullah ibn Mas'ud, which runs 'and they said: and they stayed', so that the figure becomes a quotation of what people said. Ibn Kathir adds that Mutarrif ibn 'Abdullah held the same as Qatadah.",
            "bn": "কাতাদা পড়েছেন উল্টো দিক থেকে। ইবন কাসীর তাঁর কথা উদ্ধৃত করেন: ৩০০ বছর আর ৯ বছর ছিল আহলে কিতাবের কথা, আর আল্লাহ তার জবাব দিয়েছেন এই বলে, বলো, তারা কত কাল ছিল আল্লাহই ভালো জানেন। কাতাদা প্রমাণ হিসেবে আনেন আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর কিরাআত। সেখানে আছে, 'আর তারা বলল: আর তারা ছিল'। তাতে সংখ্যাটা হয়ে দাঁড়ায় লোকের মুখের কথার উদ্ধৃতি। ইবন কাসীর জানান, মুতাররিফ ইবন আবদুল্লাহর মতও কাতাদার মতোই।"
          },
          {
            "en": "Ibn Kathir then states his objection, and it is his, not the verse's. What the People of the Book hold, he says, is 300 years without the nine, counted in solar years; had Allah been relating their words, He would not have said 'and added nine'. The apparent sense, in his words, is a report from Allah, not a relating of what they said. He also judges Qatadah's transmission of Ibn Mas'ud's reading to be broken in its chain, and irregular beside the reading of the majority, so not a proof. Both positions stand in the sources, and the article leaves them both standing.",
            "bn": "এরপর ইবন কাসীর নিজের আপত্তি জানান। আপত্তিটা তাঁর, আয়াতের নয়। তিনি বলেন, আহলে কিতাবের কাছে যা আছে তা ৯ বছর বাদে ৩০০ বছর, আর সেটা সৌর বছরের হিসাব। আল্লাহ যদি তাদের কথাই উদ্ধৃত করতেন, তবে 'আরও ৯ বছর বাড়িয়েছিল' বলতেন না। তাঁর ভাষায়, আয়াতের বাহ্যিক অর্থ হলো আল্লাহর দেওয়া সংবাদ, লোকের কথার বর্ণনা নয়। ইবন মাসউদ (রাঃ)-এর কিরাআত কাতাদা যেভাবে বর্ণনা করেছেন, ইবন কাসীরের বিচারে তার সূত্র বিচ্ছিন্ন। তা ছাড়া অধিকাংশের কিরাআতের তুলনায় তা বিরল, তাই প্রমাণ হিসেবে চলে না। দুটি মতই সূত্রে আছে, আর এ লেখা দুটিকেই যার যার জায়গায় রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted From When, To When",
          "bn": "কবে থেকে কবে পর্যন্ত গোনা"
        },
        "p": [
          {
            "en": "A second question is what span the verb labithu, they stayed, measures. Al-Qurtubi lists the views. On Mujahid's, it is the time after their death until the Qur'an came down about them; on ad-Dahhak's, the time until they died; on another, the time until their bodies were changed by decay. It is also said to mean their stay in the cave, the period Allah mentioned with reference to the Jews, though they gave figures above and below it. Whichever is meant, he says, no one knows it except Allah or whomever He teaches it.",
            "bn": "দ্বিতীয় প্রশ্ন, লাবিসু, অর্থাৎ 'তারা ছিল', কোন সময়টাকে মাপছে। কুরতুবী মতগুলো তুলে ধরেন। মুজাহিদের মতে এটা তাদের মৃত্যুর পর থেকে তাদের ব্যাপারে কুরআন নাযিল হওয়া পর্যন্ত সময়। দাহহাকের মতে, তাদের মৃত্যু পর্যন্ত। আরেক মতে, ক্ষয়ে গিয়ে দেহ বদলে যাওয়া পর্যন্ত। এও বলা হয়েছে যে এর মানে গুহায় তাদের অবস্থান, অর্থাৎ ইহুদিদের প্রসঙ্গে আল্লাহ যে সময়ের কথা বলেছেন, যদিও তারা নিজেরা কেউ বেশি কেউ কম বলত। তিনি বলেন, যেটাই উদ্দেশ্য হোক, আল্লাহ বা তিনি যাকে শিখিয়েছেন সে ছাড়া কেউ তা জানে না।"
          },
          {
            "en": "At-Tabari's gloss reaches into the listener's present: submit to Him the knowledge of how long the youths stayed in the cave up to this day of yours, for none knows it but the One who knows the unseen of the heavens and the earth. Al-Baghawi relays, under the word ruwiya, 'it is reported', that 'Ali said the People of the Book counted 300 solar years while Allah gave 300 lunar ones, the gap being 3 years in every 100, hence the added nine. The abridged English Ibn Kathir gives the same arithmetic on 18:25 without naming anyone. It remains a reported explanation.",
            "bn": "তাবারীর ব্যাখ্যা শ্রোতার বর্তমান পর্যন্ত পৌঁছে যায়। যুবকেরা গুহায় তোমাদের আজকের দিন পর্যন্ত কত কাল কাটাল, সে জ্ঞান তাঁর হাতে সঁপে দাও। কারণ আসমান ও যমীনের অদৃশ্য যিনি জানেন, তিনি ছাড়া কেউ তা জানে না। বাগাভী 'রুউইয়া', অর্থাৎ 'বর্ণিত আছে', শব্দ দিয়ে আলী (রাঃ)-এর একটি কথা আনেন। আহলে কিতাব গুনেছিল ৩০০ সৌর বছর, আর আল্লাহ বলেছেন ৩০০ চান্দ্র বছর। প্রতি ১০০ বছরে দুই হিসাবের ফারাক ৩ বছর, তাই যোগ হয়েছে ৯। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১৮:২৫-এ কারও নাম না নিয়ে একই হিসাব দেয়। এটা একটা বর্ণিত ব্যাখ্যা হিসেবেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hidden Whole Is His",
          "bn": "গোটা অদৃশ্যই তাঁর"
        },
        "p": [
          {
            "en": "Lahu ghaybu as-samawati wal-ard: His is the unseen of the heavens and the earth. The clause gives the ground for the first. At-Tabari explains it as the knowledge of that unseen belonging to Allah: knowledge of nothing in it escapes Him, and nothing in it is hidden from Him. Al-Baghawi defines the unseen as whatever is absent from perception, and adds that nothing is absent from Allah's perception. The length of one stay in one cave is a small piece of a hidden whole that He holds entire.",
            "bn": "লাহু গাইবুস সামাওয়াতি ওয়াল আরদ: আসমান ও যমীনের অদৃশ্য তাঁরই। প্রথম অংশের ভিত্তি এখানেই। তাবারীর ব্যাখ্যায়, সেই অদৃশ্যের জ্ঞান আল্লাহর। তার কোনো কিছুর জ্ঞান তাঁর কাছ থেকে হারিয়ে যায় না, কোনো কিছু তাঁর কাছে গোপন থাকে না। বাগাভী অদৃশ্যের সংজ্ঞা দেন: যা উপলব্ধির আড়ালে থাকে। সাথে যোগ করেন, আল্লাহর উপলব্ধির আড়ালে কিছুই থাকে না। একটি গুহায় একদল যুবকের অবস্থানের মেয়াদ সেই বিশাল অদৃশ্যের ছোট্ট একটা অংশ, আর পুরোটাই তাঁর হাতে।"
          },
          {
            "en": "Ibn Kathir and al-Qurtubi both leave an opening in the clause: no one knows it except Allah, or whomever He informs or teaches. As-Sa'di draws the consequence. Since the unseen of the heavens and the earth is His, no creature has a road to it except the road by which He tells His servants, and the Qur'an, he notes, contains a great many matters of the unseen. The copy of his commentary read for this article breaks off at that point, so where he takes the thought next is not reported here.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই এখানে একটা দরজা খোলা রাখেন: আল্লাহ ছাড়া কেউ জানে না, অথবা জানে সে, যাকে তিনি জানান বা শেখান। সা'দী এর ফল টেনে বের করেন। আসমান ও যমীনের অদৃশ্য যেহেতু তাঁর, তাই কোনো সৃষ্টির সেখানে যাওয়ার পথ নেই। পথ একটাই, যে পথে তিনি নিজে বান্দাদের জানান। আর কুরআনে, তিনি বলেন, অদৃশ্যের বহু বিষয় আছে। এ লেখার জন্য তাঁর তাফসীরের যে কপি পড়া হয়েছে, তা ঠিক এখানে এসে থেমে গেছে। তাই চিন্তাটা তিনি এরপর কোথায় নিয়ে গেছেন, তা এখানে বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Wonder in Two Imperatives",
          "bn": "দুই আদেশসূচক শব্দে বিস্ময়"
        },
        "p": [
          {
            "en": "Absir bihi wa asmi': in form two imperatives, see by Him and hear, which the commentators take as an expression of wonder. At-Tabari explains it as praise carried to its limit, as though it were said: how well He sees, and how well He hears! The meaning, he says, is how Allah sees everything that exists and hears everything that can be heard, with nothing of it hidden from Him. Ibn Kathir quotes him, and al-Baghawi gives the same paraphrase. Al-Muyassar and as-Sa'di call it ta'ajjub, wonder at the perfection of His sight and hearing.",
            "bn": "আবসির বিহী ওয়া আসমি': গঠনে দুটি আদেশসূচক শব্দ, 'তাঁকে দিয়ে দেখো আর শোনো'। তাফসীরকারেরা এগুলোকে বিস্ময়ের প্রকাশ হিসেবে পড়েন। তাবারী বলেন, এ হলো প্রশংসার চূড়ান্ত রূপ, যেন বলা হচ্ছে: কী দেখেন তিনি, কী শোনেন! তাঁর ব্যাখ্যায় অর্থ দাঁড়ায়, যা কিছু আছে আল্লাহ তার সবই দেখেন, যা কিছু শোনা যায় তার সবই শোনেন। তার কিছুই তাঁর কাছে গোপন নয়। ইবন কাসীর তাঁকেই উদ্ধৃত করেন, বাগাভীও একই ব্যাখ্যা দেন। মুয়াসসার ও সা'দী একে বলেন তাআজ্জুব, তাঁর দেখা ও শোনার পূর্ণতায় বিস্ময়।"
          },
          {
            "en": "Two early comments sharpen it in different directions. Qatadah, in at-Tabari's chain: no one sees more than Allah, and no one hears more. Ibn Zayd ties it to the people of the story: He sees their deeds and hears that from them, hearing and seeing. As-Sa'di notices the order of the verse. It has just said that His knowledge takes in all that can be known; now it says that His hearing and sight take in all that can be heard and seen. Al-Qurtubi calls both words expressions for perception.",
            "bn": "প্রথম যুগের দুটি মন্তব্য কথাটাকে দুই দিকে ধার দেয়। তাবারীর সনদে কাতাদা বলেন: আল্লাহর চেয়ে বেশি কেউ দেখে না, তাঁর চেয়ে বেশি কেউ শোনে না। ইবন যায়দ কথাটাকে কাহিনির মানুষদের সাথে জুড়ে দেন: তিনি তাদের কাজকর্ম দেখেন, তাদের কাছ থেকে তা শোনেন, তিনি সর্বশ্রোতা, সর্বদ্রষ্টা। সা'দী আয়াতের ক্রমটা লক্ষ করেন। এইমাত্র বলা হয়েছে, জানার মতো সবকিছু তাঁর জ্ঞানের ভেতরে। এবার বলা হচ্ছে, শোনার ও দেখার মতো সবকিছু তাঁর শোনা ও দেখার ভেতরে। কুরতুবী দুটি শব্দকেই বলেন উপলব্ধির প্রকাশ।"
          },
          {
            "en": "Al-Qurtubi also sets out readings that drop the wonder. The words may be two commands to the Prophet ﷺ: by His revelation and guidance, see your own right path, your proofs and the truth of things, and by it make the world hear. Under the words it is said, he gives a third: make them see and hear what Allah has said about them. He offers these as possibilities, while the other commentaries read for this verse keep to the exclamation. The difference stays open here.",
            "bn": "কুরতুবী এমন ব্যাখ্যাও আনেন, যেখানে বিস্ময়ের অর্থ নেই। শব্দ দুটি হতে পারে নবী ﷺ-এর প্রতি দুটি আদেশ। তাঁর ওহী ও নির্দেশনার আলোয় নিজের সঠিক পথ, নিজের দলিল আর বিষয়ের সত্যটা দেখুন, আর সেই ওহী দিয়ে জগৎকে শোনান। 'বলা হয়েছে' বলে তিনি তৃতীয় একটি অর্থও দেন: আল্লাহ তাদের সম্পর্কে যা বলেছেন, তা তাদের দেখান ও শোনান। এগুলো তিনি সম্ভাবনা হিসেবে রাখেন। এ আয়াতের জন্য পড়া অন্য তাফসীরগুলো বিস্ময়ের অর্থেই থাকে। মতভেদটা এখানে খোলাই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Are 'They' Here?",
          "bn": "এখানে 'তারা' কারা?"
        },
        "p": [
          {
            "en": "Ma lahum min dunihi min waliyy: they have no guardian apart from Him. The pronoun has been referred to different people. Al-Qurtubi's first reading is the People of the Cave: they had no guardian to take charge of protecting them except Allah. As-Sa'di reads it the same way and fills it out: Allah took charge of the companions of the cave by His kindness and generosity, and left them to none of His creation. Just before, he names two kinds of guardianship: a general one over the whole universe, and a particular one over the believers, whom He brings out of darkness into light.",
            "bn": "মা লাহুম মিন দূনিহী মিন ওয়ালিয়্যিন: তিনি ছাড়া তাদের কোনো অভিভাবক নেই। এই 'তাদের' কারা, তা নিয়ে ভিন্ন ভিন্ন মত আছে। কুরতুবীর প্রথম ব্যাখ্যায় তারা গুহাবাসী: তাদের হেফাজতের দায়িত্ব নেওয়ার মতো আল্লাহ ছাড়া আর কোনো অভিভাবক ছিল না। সা'দীও তা-ই পড়েন, আরও খুলে বলেন। আল্লাহ নিজের দয়া ও অনুগ্রহে গুহাবাসীদের দায়িত্ব নিয়েছিলেন, তাঁর সৃষ্টির কারও হাতে তাদের ছেড়ে দেননি। এর ঠিক আগে সা'দী আল্লাহর অভিভাবকত্বকে দুই অর্থে বলেন। একটা সাধারণ, যাতে তিনি গোটা সৃষ্টিজগৎ পরিচালনা করেন। আরেকটা বিশেষ, মুমিন বান্দাদের উপর, যাদের তিনি অন্ধকার থেকে আলোর দিকে বের করে আনেন।"
          },
          {
            "en": "Al-Qurtubi gives a second possibility, marked with yahtamil, 'it may be': the disbelievers among the Prophet's ﷺ contemporaries who differed over the length of the stay. They have no guardian besides Allah to manage their affair, so how could they know better than He, or learn anything without His telling them? Al-Baghawi widens it to the people of the heavens and the earth, and glosses waliyy as a helper. At-Tabari speaks of His creation as a whole: they have no guardian apart from the Lord who created them, to manage their affairs and turn them in what they are turned to.",
            "bn": "কুরতুবী 'ইয়াহতামিল', অর্থাৎ 'হতে পারে', বলে আরেকটি সম্ভাবনা দেন। তারা নবী ﷺ-এর সমকালের সেই কাফিরেরা, যারা অবস্থানের মেয়াদ নিয়ে মতভেদ করছিল। আল্লাহ ছাড়া তাদের কোনো অভিভাবক নেই যে তাদের বিষয় সামলাবে। তাহলে তারা তাঁর চেয়ে বেশি জানবে কীভাবে, আর তিনি না জানালে শিখবেই বা কোথা থেকে? বাগাভী পরিসরটা বাড়িয়ে আসমান ও যমীনের সবাইকে ধরেন, আর ওয়ালীর অর্থ করেন সাহায্যকারী। তাবারী বলেন গোটা সৃষ্টির কথা। যে রব তাদের সৃষ্টি করেছেন, তিনি ছাড়া তাদের কোনো অভিভাবক নেই, যে তাদের বিষয় পরিচালনা করবে আর তাদের যেদিকে ফেরানো হয় সেদিকে ফেরাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report, or a Prohibition",
          "bn": "খবর দেওয়া, নাকি নিষেধ করা"
        },
        "p": [
          {
            "en": "Wa la yushriku fi hukmihi ahada: and He shares His rule with no one. All but two readers, al-Baghawi says, have the verb in the third person, a report about Allah. Ibn 'Amir and Ya'qub, he records, read wa la tushrik, an address and a prohibition: do not give anyone a share in His rule. Al-Qurtubi names Ibn 'Amir, al-Hasan, Abu Raja', Qatadah and al-Jahdari for that reading, and says that on it the clause joins the commands absir bihi wa asmi'. He also reports a jussive yushrik from Mujahid, and relays Ya'qub saying he did not know its grounds.",
            "bn": "ওয়া লা ইউশরিকু ফী হুকমিহী আহাদা: নিজের কর্তৃত্বে তিনি কাউকে শরীক করেন না। বাগাভী বলেন, দুজন ছাড়া বাকি সব কারী এখানে আল্লাহর সম্পর্কে খবর হিসেবে পড়েছেন। তবে ইবন আমির ও ইয়াকুব পড়েছেন 'ওয়া লা তুশরিক', সরাসরি সম্বোধন আর নিষেধ হিসেবে: তাঁর কর্তৃত্বে কাউকে শরীক কোরো না। কুরতুবী এ কিরাআতের জন্য ইবন আমির, হাসান, আবু রাজা, কাতাদা ও জাহদারীর নাম নেন। তিনি বলেন, এ পাঠে বাক্যটি 'আবসির বিহী ওয়া আসমি'-এর আদেশের সাথে যুক্ত হয়। মুজাহিদ থেকে তিনি 'ইউশরিক' সাকিন দিয়ে পড়ার কথাও আনেন, আর ইয়াকুবের মন্তব্য উদ্ধৃত করেন: এর ভিত্তি আমি জানি না।"
          },
          {
            "en": "What hukm covers is read in layers. At-Tabari: Allah makes no one a partner with Him in His decree and His judgement over His creation; He alone judges and decrees among them, manages them and turns them as He wills and loves. Al-Muyassar names three things together: His judgement, His decree and His legislation, tashri'. As-Sa'di says the clause takes in both kinds of judgement: that of creation and decree, and that of law and religion. He rules His creation by decree, creating and managing, and rules them by His command and prohibition, His reward and punishment.",
            "bn": "হুকম শব্দ কতদূর ছড়ায়, তা পড়া হয় স্তরে স্তরে। তাবারী বলেন, নিজের ফয়সালায় আর সৃষ্টির উপর নিজের বিচারে আল্লাহ কাউকে অংশীদার করেন না। তাদের মধ্যে বিচার ও ফয়সালা একা তিনিই করেন, তিনিই তাদের পরিচালনা করেন, নিজের ইচ্ছা ও পছন্দমতো ফেরান। মুয়াসসার তিনটি জিনিস একসাথে বলে: তাঁর বিচার, তাঁর ফয়সালা আর তাঁর বিধান দেওয়া, তাশরী'। সা'দীর মতে বাক্যটি দুই রকম হুকমকেই ধরে। একটা সৃষ্টি ও তাকদীরের হুকম, আরেকটা শরীয়ত ও দ্বীনের হুকম। তাকদীরে তিনি সৃষ্টির উপর হুকম চালান, সৃষ্টি ও পরিচালনার মাধ্যমে। আর আদেশ-নিষেধ, পুরস্কার ও শাস্তি দিয়েও হুকম তাঁরই।"
          },
          {
            "en": "Ibn Kathir reads it as the creation and the command both belonging to Him: none can overturn His judgement, and He has no minister, helper, partner or counsellor. Al-Baghawi adds, under qila, 'it is said', a narrower reading: hukm here is the knowledge of the unseen, which He shares with no one. That reading ties the end of the verse back to its start. All of these describe Allah's own rule as the commentators explain it, and this article draws from them no verdict on any present-day state, institution or person.",
            "bn": "ইবন কাসীরের পাঠে সৃষ্টি আর আদেশ দুটিই তাঁর। তাঁর ফয়সালা কেউ উল্টাতে পারে না, তাঁর কোনো মন্ত্রী, সাহায্যকারী, শরীক বা পরামর্শদাতা নেই। বাগাভী 'কীলা', অর্থাৎ 'বলা হয়েছে', বলে আরও সরু একটি অর্থ যোগ করেন: এখানে হুকম মানে অদৃশ্যের জ্ঞান, যাতে তিনি কাউকে শরীক করেন না। এ অর্থ আয়াতের শেষটাকে শুরুর সাথে বেঁধে দেয়। এসব কথা তাফসীরকারদের ব্যাখ্যায় আল্লাহর নিজের কর্তৃত্বের বর্ণনা। বর্তমান যুগের কোনো রাষ্ট্র, প্রতিষ্ঠান বা ব্যক্তির ব্যাপারে এ লেখা এগুলো থেকে কোনো রায় টানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Question Comes to Rest",
          "bn": "প্রশ্ন যেখানে এসে থামে"
        },
        "p": [
          {
            "en": "None of the commentaries read for this verse attaches a graded hadith to its words. Al-Qurtubi closes with a question of his own, whether the youths died or still sleep, and relays reports on both sides without chains or gradings; they are left aside here. Qatadah's view names the People of the Book of that time as the source of a figure. That is a report of what some people then said. It describes no community living now and licenses nothing against anyone.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর এর শব্দের সাথে মান নির্ণীত কোনো হাদীস যুক্ত করেনি। কুরতুবী শেষে নিজের একটি প্রশ্ন তোলেন: যুবকেরা কি মারা গেছে, নাকি এখনো ঘুমিয়ে আছে? দুই পক্ষেই তিনি কিছু বর্ণনা আনেন, কিন্তু সনদ বা মান উল্লেখ নেই। তাই সেগুলো এখানে বাদ রাখা হলো। কাতাদার মতে সংখ্যাটা এসেছিল সেকালের আহলে কিতাবের মুখ থেকে। এটা সেই সময়ের কিছু লোকের কথার বিবরণ মাত্র। আজকের কোনো সম্প্রদায়ের বর্ণনা এতে নেই, আর কারও বিরুদ্ধে কোনো কিছুর অনুমতিও এ থেকে মেলে না।"
          },
          {
            "en": "The verse leaves the reader a habit as much as a doctrine. 18:25 states a figure, however that figure is read, and the arguments around it were still not worth winning. Where knowledge has come from Allah, it is received; where it has not, the honest sentence is the one the Prophet ﷺ was told to say. The next verse, 18:27, turns at once to reciting what has been revealed, and 18:28 to the company of those who call on their Lord. The gaze moves from counting years to using them.",
            "bn": "আয়াতটি পাঠকের হাতে একটা বিশ্বাসের পাশাপাশি একটা অভ্যাসও তুলে দেয়। ১৮:২৫ একটা সংখ্যা বলেছে, সেটা যেভাবেই পড়া হোক। তবু তাকে ঘিরে তর্কে জেতার কোনো মূল্য ছিল না। যেখানে জ্ঞান আল্লাহর কাছ থেকে এসেছে, তা গ্রহণ করা হয়। যেখানে আসেনি, সেখানে সৎ কথা সেটাই, যা নবী ﷺ-কে বলতে বলা হয়েছিল। পরের আয়াত ১৮:২৭ সাথে সাথে চলে যায় নাযিল হওয়া কিতাব তিলাওয়াতের দিকে, আর ১৮:২৮ যায় তাদের সঙ্গের দিকে, যারা নিজের রবকে ডাকে। মনোযোগ সরে আসে বছর গোনা থেকে, সেই বছরগুলো দিয়ে কী করা যায় তার দিকে।"
          }
        ]
      }
    ]
  },
  "18:29": {
    "sections": [
      {
        "h": {
          "en": "Spoken to the Heedless",
          "bn": "উদাসীনদের উদ্দেশে বলা"
        },
        "p": [
          {
            "en": "Wa-quli l-haqqu min rabbikum: and say, the truth is from your Lord. The verse opens with and, because it picks up a conversation already under way. In 18:27 the Prophet ﷺ is told to recite what has been revealed to him, since nobody can change His words. In 18:28 he is told to keep himself patient with those who call on their Lord morning and evening, and not to obey the man whose heart has been made heedless of remembrance. This verse is what he is then told to say.",
            "bn": "ওয়া কুলিল হাক্কু মির রাব্বিকুম: আর বলে দাও, সত্য তোমাদের রবের কাছ থেকে। আয়াতের শুরু 'আর' দিয়ে, কারণ আলাপটা আগেই শুরু হয়ে গেছে। ১৮:২৭ আয়াতে নবী ﷺ-কে বলা হয়েছে, তাঁর কাছে যা ওহি করা হয়েছে তা পড়ে শোনাতে, কেননা আল্লাহর কথা কেউ বদলাতে পারে না। ১৮:২৮ আয়াতে বলা হয়েছে, যারা সকাল-সন্ধ্যা তাদের রবকে ডাকে, ধৈর্য ধরে তাদের সঙ্গে থাকতে, আর যার অন্তর জিকির থেকে গাফিল করে দেওয়া হয়েছে তার কথা না মানতে। তারপর তাঁকে যা বলতে বলা হচ্ছে, সেটাই এই আয়াত।"
          },
          {
            "en": "At-Tabari reads the verse as addressed to exactly those people. His paraphrase runs: say, O Muhammad, to those whose hearts We have made heedless of Our remembrance and who followed their desires, the truth is from your Lord; enabling and forsaking are His, guidance and misguidance are in His hand, nothing of that is mine, and I will not drive away, to suit your desires, anyone who follows the truth. Al-Baghawi and al-Qurtubi give the same reading, down to the words: I will not drive away the believers for your whims.",
            "bn": "তাবারীর পাঠে আয়াতটি ঠিক ওই লোকদের উদ্দেশেই বলা। তাঁর ব্যাখ্যা এরকম: হে মুহাম্মাদ, যাদের অন্তর আমি আমার জিকির থেকে গাফিল করে দিয়েছি আর যারা নিজেদের খেয়ালখুশির পেছনে চলেছে, তাদের বলো, সত্য তোমাদের রবের কাছ থেকে। তাওফিক দেওয়া আর সাহায্য তুলে নেওয়া তাঁরই কাজ, হিদায়াত আর গোমরাহি তাঁর হাতে, এর কিছুই আমার হাতে নেই। তোমাদের মন রাখতে যে সত্যের অনুসারী, তাকে আমি তাড়িয়ে দেব না। বাগাভী আর কুরতুবীও একই কথা বলেন, প্রায় হুবহু: তোমাদের খেয়ালের জন্য আমি মুমিনদের তাড়িয়ে দেব না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Road Made Clear First",
          "bn": "আগে পথ পরিষ্কার করা"
        },
        "p": [
          {
            "en": "As-Sa'di reads the opening clause as a statement that the matter has already been settled in the open. Guidance has been distinguished from error, right conduct from waywardness, and the marks of the people of happiness from those of the people of misery, all through what Allah made clear on the tongue of His Messenger. Once that is plain and no ambiguity remains, he says, nothing is left except to walk one of the two roads, according to whether the servant is granted success or not.",
            "bn": "সা'দীর মতে আয়াতের প্রথম বাক্যটি জানিয়ে দেয় যে বিষয়টি আগেই খোলাখুলি মীমাংসা হয়ে গেছে। হিদায়াতকে গোমরাহি থেকে আলাদা করা হয়েছে, সঠিক পথকে ভুল পথ থেকে। সৌভাগ্যবানদের লক্ষণ আর হতভাগাদের লক্ষণও বলে দেওয়া হয়েছে। এসবই আল্লাহ স্পষ্ট করেছেন তাঁর রাসূলের মুখে। তিনি বলেন, যখন সব পরিষ্কার হয়ে যায় আর কোনো সংশয় বাকি থাকে না, তখন দুই পথের যেকোনো একটি ধরা ছাড়া আর কিছু থাকে না। কে কোনটা ধরবে, তা নির্ভর করে বান্দা তাওফিক পায় কি পায় না তার উপর।"
          },
          {
            "en": "He then states both sides of human agency together. Allah has given the servant a will by which he is able to believe or disbelieve, to do good or evil. Whoever believes has been guided to what is right; whoever disbelieves has had the proof established against him, and he is not compelled to faith. Here as-Sa'di cites 2:256: there is no compulsion in religion; right conduct has been made distinct from error. The order of the verse fits his reading. The truth is declared first, and the choice is named after it.",
            "bn": "এরপর তিনি মানুষের ইচ্ছার দুটি দিক একসঙ্গে বলেন। আল্লাহ বান্দাকে এমন ইচ্ছাশক্তি দিয়েছেন, যা দিয়ে সে ঈমান আনতেও পারে, কুফরিও করতে পারে, ভালোও করতে পারে, মন্দও। যে ঈমান আনে, সে সঠিক পথের তাওফিক পেয়েছে। যে কুফরি করে, তার বিরুদ্ধে প্রমাণ দাঁড়িয়ে গেছে, আর তাকে জোর করে ঈমানে আনা হচ্ছে না। এখানে সা'দী ২:২৫৬ আয়াত উদ্ধৃত করেন: দ্বীনের ব্যাপারে কোনো জবরদস্তি নেই, সঠিক পথ ভুল পথ থেকে আলাদা হয়ে গেছে। আয়াতের সাজানোও তাঁর পাঠের সঙ্গে মেলে। আগে সত্যের ঘোষণা, তারপর বেছে নেওয়ার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command That Carries Warning",
          "bn": "আদেশের ভেতরে হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "Fa-man sha'a fa-l-yu'min wa-man sha'a fa-l-yakfur: so whoever wills, let him believe, and whoever wills, let him disbelieve. Ibn Kathir names what kind of speech this is: it belongs to threat and severe warning, which is why Allah follows it at once with We have prepared. At-Tabari says the same in stronger terms. This is not Allah releasing disbelief to whoever wills it and faith to whoever wants it; it is only threat and warning, and the proof is what comes next, We have prepared for the wrongdoers a fire.",
            "bn": "ফামান শা-আ ফালইউ'মিন, ওয়া মান শা-আ ফালইয়াকফুর: কাজেই যার ইচ্ছা ঈমান আনুক, আর যার ইচ্ছা কুফরি করুক। এটা কোন ধরনের কথা, ইবন কাসীর তা নাম ধরে বলেন: এটা হুমকি আর কঠোর সতর্কবাণীর অন্তর্ভুক্ত। সেজন্যই আল্লাহ সঙ্গে সঙ্গে বলেন, আমি প্রস্তুত করে রেখেছি। তাবারী একই কথা বলেন আরও জোর দিয়ে। এর অর্থ এই নয় যে আল্লাহ যে চায় তার জন্য কুফরি আর যে চায় তার জন্য ঈমান খোলা ছেড়ে দিয়েছেন। এটা শুধুই হুমকি ও সতর্কবাণী, আর তার প্রমাণ পরের কথাটাই: আমি জালিমদের জন্য আগুন প্রস্তুত করে রেখেছি।"
          },
          {
            "en": "At-Tabari brings two early voices in support. Mujahid calls the clause a warning from Allah, adding in Allah's voice that such a person does not escape Him. Ibn Zayd sets it beside do what you will in 41:40 and says of both: all of this is warning; it is not humouring, not coaxing, and not handing the matter over. Al-Baghawi draws the same comparison with 41:40. Al-Qurtubi is just as direct: this is no concession and no free option between faith and disbelief, only a threat.",
            "bn": "তাবারী এর পক্ষে প্রথম যুগের দুজনের কথা আনেন। মুজাহিদ বাক্যটিকে বলেন আল্লাহর পক্ষ থেকে সতর্কবাণী, আর আল্লাহর জবানে যোগ করেন, এমন লোক তাঁর হাত থেকে পালাতে পারবে না। ইবন যায়দ এ বাক্যকে ৪১:৪০ আয়াতের 'যা ইচ্ছা করো' কথাটির পাশে রেখে দুটো সম্পর্কেই বলেন: এসবই সতর্কবাণী। এতে মন রাখা নেই, তোষামোদ নেই, বিষয়টা মানুষের হাতে ছেড়ে দেওয়াও নেই। বাগাভীও ৪১:৪০ আয়াতের সঙ্গে একই তুলনা টানেন। কুরতুবীর কথাও সরাসরি: এটা কোনো ছাড় নয়, ঈমান আর কুফরির মধ্যে যেকোনোটা বেছে নেওয়ার খোলা অনুমতিও নয়, এটা কেবল হুমকি।"
          },
          {
            "en": "Al-Qurtubi then spells the threat out as a pair: if you disbelieve, the Fire has been prepared for you, and if you believe, Paradise is yours. As-Sa'di, who had just said that nobody is compelled to faith, adds that the clause contains no permission for both courses; it is a threat and warning to whoever chooses disbelief after the full explanation. So the commentators hold two things at once. There is no coercion, and there is no endorsement.",
            "bn": "এরপর কুরতুবী হুমকিটা জোড়া কথায় খুলে বলেন: কুফরি করলে তোমাদের জন্য আগুন প্রস্তুত, আর ঈমান আনলে তোমাদের জন্য জান্নাত। সা'দী একটু আগেই বলেছেন, কাউকে জোর করে ঈমানে আনা হয় না। তিনিও যোগ করেন, এ বাক্যে দুই পথের কোনোটারই অনুমতি দেওয়া হয়নি। পূর্ণ ব্যাখ্যার পরেও যে কুফরি বেছে নেয়, এটা তার জন্য হুমকি ও সতর্কবাণী। তাফসীরকারেরা তাই দুটো কথা একসঙ্গে ধরে রাখেন। জবরদস্তি নেই, আবার সমর্থনও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Will Held Within His",
          "bn": "তাঁর ইচ্ছার ভেতরে বান্দার ইচ্ছা"
        },
        "p": [
          {
            "en": "At-Tabari and al-Baghawi both record a different line from Ibn Abbas: whoever Allah willed faith for believed, and whoever Allah willed disbelief for disbelieved; and that, he says, is the meaning of you do not will unless Allah wills, which al-Baghawi locates at 76:30. At-Tabari and al-Qurtubi paraphrase the same way: Allah guides whom He wills and he believes, and leaves astray whom He wills. Al-Qurtubi adds that Allah grants the truth to whom He wills even if he is weak, and withholds it from whom He wills even if he is strong and rich.",
            "bn": "তাবারী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ) থেকে ভিন্ন দিকের একটি ব্যাখ্যা বর্ণনা করেন: আল্লাহ যার জন্য ঈমান চেয়েছেন সে ঈমান এনেছে, আর যার জন্য কুফরি চেয়েছেন সে কুফরি করেছে। তাঁর মতে এটাই 'আল্লাহ না চাইলে তোমরা কিছুই চাইতে পারো না' কথাটির অর্থ, বাগাভী যার উৎস দেখান ৭৬:৩০ আয়াত। তাবারী ও কুরতুবীর নিজেদের ব্যাখ্যাও এদিকেই যায়: আল্লাহ যাকে চান হিদায়াত দেন, ফলে সে ঈমান আনে, আর যাকে চান পথভ্রষ্ট হতে দেন। কুরতুবী যোগ করেন, আল্লাহ যাকে চান সত্য দান করেন, সে দুর্বল হলেও। আর যাকে চান তা থেকে বঞ্চিত করেন, সে শক্তিশালী ও ধনী হলেও।"
          },
          {
            "en": "These do not read as rival positions. As-Sa'di holds both at once: the servant walks his road according to whether he is granted success, and he has been given a will by which he is able to believe or not. At-Tabari follows the Ibn Abbas report at once with his statement that the clause is a threat, so the report does not empty the choice of meaning. The choice is real enough to be warned about, and guidance remains something to ask for.",
            "bn": "এ ব্যাখ্যাগুলো পরস্পরবিরোধী নয়। সা'দী দুটো কথা একসঙ্গে ধরে রাখেন: বান্দা তার পথে চলে সে তাওফিক পায় কি না তার উপর, আবার তাকে এমন ইচ্ছাশক্তিও দেওয়া হয়েছে যা দিয়ে সে ঈমান আনতে পারে, না-ও আনতে পারে। তাবারী ইবন আব্বাস (রাঃ)-এর বর্ণনার ঠিক পরেই বলেন, বাক্যটি হুমকি। কাজেই ওই বর্ণনা বেছে নেওয়াকে অর্থহীন করে না। বেছে নেওয়ার ব্যাপারটা এতটাই সত্যি যে তার জন্য সতর্ক করা হয়, আর হিদায়াত এমন জিনিস যা তবুও চেয়ে নিতে হয়।"
          },
          {
            "en": "Al-Qurtubi's line about the weak and the strong faces back to 18:28. Ma'arif al-Qur'an, whose commentary groups 18:28 to 18:30, spends it on the background of that verse: men of standing asked for the poor believers to be moved out of the gathering. It does not treat the clauses of this verse separately. The question of compulsion is taken up in the article on 10:99, would you then compel people until they become believers, and is not repeated here.",
            "bn": "দুর্বল আর শক্তিশালী নিয়ে কুরতুবীর কথাটি ফিরে তাকায় ১৮:২৮ আয়াতের দিকে। মাআরিফুল কুরআন ১৮:২৮ থেকে ১৮:৩০ পর্যন্ত আয়াতগুলো একসঙ্গে আলোচনা করেছে, আর সেখানে পুরো আলোচনা ওই আয়াতের পটভূমি নিয়ে: প্রভাবশালী লোকেরা চেয়েছিল গরিব মুমিনদের মজলিস থেকে সরিয়ে দেওয়া হোক। এই আয়াতের বাক্যগুলো সেখানে আলাদা করে আলোচিত হয়নি। জবরদস্তির প্রশ্নটি এসেছে ১০:৯৯ আয়াতের আলোচনায়: তুমি কি মানুষকে জোর করবে যাতে তারা মুমিন হয়ে যায়? তাই এখানে তা আর দোহরানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Walls With No Way Out",
          "bn": "যে দেয়ালে বেরোনোর পথ নেই"
        },
        "p": [
          {
            "en": "Inna a'tadna li-z-zalimina naran: We have prepared for the wrongdoers a fire. At-Tabari glosses a'tadna as a'dadna, We have made ready, and Ibn Kathir as arsadna, We have held in readiness. Who are the wrongdoers here? At-Tabari says those who disbelieved in their Lord, and cites Ibn Zayd: the disbelievers. Ibn Kathir: those who disbelieve in Allah, His Messenger and His Book. Al-Baghawi and al-Qurtubi also gloss it as the disbelievers. As-Sa'di reads it wider, as wrongdoing through disbelief, sinfulness and disobedience. The others tie the word here to disbelief.",
            "bn": "ইন্না আ'তাদনা লিযযালিমীনা নারান: আমি জালিমদের জন্য আগুন প্রস্তুত করে রেখেছি। তাবারী আ'তাদনা-র অর্থ করেন আ'দাদনা, অর্থাৎ তৈরি করে রেখেছি। ইবন কাসীর বলেন আরসাদনা, অর্থাৎ অপেক্ষায় রেখে দিয়েছি। এখানে জালিম কারা? তাবারী বলেন, যারা তাদের রবকে অস্বীকার করেছে, আর ইবন যায়দের কথা আনেন: কাফিররা। ইবন কাসীরের মতে, যারা আল্লাহ, তাঁর রাসূল ও তাঁর কিতাবকে অস্বীকার করে। বাগাভী ও কুরতুবীও অর্থ করেন কাফিররা। সা'দী অর্থটা বড় করে পড়েন: কুফরি, পাপাচার আর নাফরমানি দিয়ে যারা যুলম করে। বাকিরা এখানে শব্দটিকে কুফরির সঙ্গেই বেঁধে রাখেন।"
          },
          {
            "en": "Ahata bihim suradiquha: its suradiq encloses them. At-Tabari explains the word from ordinary life. A suradiq is the screen that goes round a pavilion, and the Fire's, as it has been said, is a wall of fire circling them like a tent's enclosure. From Ibn Abbas, in at-Tabari and Ibn Kathir: a wall of fire. Ibn Kathir, the Muyassar and as-Sa'di all gloss it as the Fire's wall, and as-Sa'di draws the consequence: there is no opening, no path and no escape from it. Al-Qurtubi gives the same gloss from Ibn al-A'rabi.",
            "bn": "আহাতা বিহিম সুরাদিকুহা: তার সুরাদিক তাদের ঘিরে রাখবে। তাবারী শব্দটা বোঝান দৈনন্দিন জীবন থেকে। সুরাদিক হলো তাঁবুর চারপাশ ঘিরে থাকা পর্দা। আর আগুনের সুরাদিক সম্পর্কে বলা হয়েছে, তা আগুনের এক দেয়াল, যা তাঁবুর বেষ্টনীর মতো তাদের ঘিরে থাকে। তাবারী ও ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আনেন: আগুনের দেয়াল। ইবন কাসীর, মুয়াসসার ও সা'দী সবাই এর অর্থ করেন আগুনের প্রাচীর। সা'দী এর ফলটাও বলে দেন: সেখান থেকে বেরোনোর কোনো ফাঁক নেই, রাস্তা নেই, রেহাই নেই। কুরতুবীও ইবনুল আ'রাবী থেকে একই অর্থ আনেন।"
          },
          {
            "en": "Al-Kalbi, in al-Baghawi and al-Qurtubi, describes a neck that comes out of the Fire and closes round the disbelievers like a pen. Another, reported in at-Tabari from Ma'mar and in al-Qurtubi from Qatada, makes it smoke that surrounds the disbelievers on the Day of Resurrection, the shade of three columns in 77:30. Al-Qurtubi concludes that the suradiq is what rises over the disbelievers, whether smoke or fire. The readings differ in the picture, and agree on the point: what surrounds them leaves no way out.",
            "bn": "বাগাভী ও কুরতুবী কালবী থেকে আনেন, আগুন থেকে একটা গলার মতো অংশ বেরিয়ে এসে খোঁয়াড়ের মতো কাফিরদের ঘিরে ফেলবে। আরেকটি ব্যাখ্যা তাবারী আনেন মা'মার থেকে, আর কুরতুবী কাতাদা থেকে: কিয়ামতের দিন কাফিরদের ঘিরে থাকা ধোঁয়া, ৭৭:৩০ আয়াতে বলা তিনটি শাখাওয়ালা ছায়া। কুরতুবীর সিদ্ধান্ত, সুরাদিক হলো কাফিরদের উপর ছেয়ে থাকা ধোঁয়া বা আগুন। ছবিটা ব্যাখ্যাভেদে আলাদা, কিন্তু মূল কথায় সবাই এক: যা তাদের ঘিরে রাখবে, তা থেকে বেরোনোর পথ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cry for Water Answered",
          "bn": "পানির ফরিয়াদের জবাব"
        },
        "p": [
          {
            "en": "Wa-in yastaghithu yughathu bi-ma'in ka-l-muhl: and if they cry for relief, they are relieved with water like al-muhl. At-Tabari says they ask for water out of the severity of their thirst. On al-muhl he records a disagreement: whatever is melted until it runs, from Qatada's report that Ibn Mas'ud melted gold and silver and said nothing in this world is nearer to it; pus and black blood, from Mujahid; thick water like the dregs of oil, from Ibn Abbas; and what has reached the limit of its heat, from Sa'id ibn Jubayr.",
            "bn": "ওয়া ইন ইয়াসতাগীসূ ইউগাসূ বিমা-ইন কালমুহল: আর তারা ফরিয়াদ করলে তাদের ফরিয়াদের জবাব দেওয়া হবে মুহলের মতো পানি দিয়ে। তাবারী বলেন, প্রচণ্ড পিপাসায় তারা পানি চাইবে। মুহল কী, তা নিয়ে তিনি মতভেদ উল্লেখ করেন। কাতাদার বর্ণনায় আছে, ইবন মাসউদ (রাঃ) সোনা-রুপা গলিয়ে বলেছিলেন, দুনিয়ায় মুহলের সবচেয়ে কাছাকাছি জিনিস এটাই। সে হিসেবে মুহল হলো যা গলে তরল হয়ে যায়। মুজাহিদের মতে পুঁজ আর কালো রক্ত। ইবন আব্বাস (রাঃ)-এর মতে তেলের তলানির মতো ঘন পানি। আর সাঈদ ইবন জুবাইরের মতে যার উত্তাপ চরমে পৌঁছেছে।"
          },
          {
            "en": "At-Tabari judges that these differ in wording but are close in meaning, since whatever has been melted has reached its utmost heat. Ibn Kathir says none of them rules out another, and al-Qurtubi calls them close. Yashwi l-wujuh, it scorches the faces: from its heat, says al-Baghawi. Then the bitter turn. The Muyassar says this drink does not quench their thirst but increases it, and as-Sa'di says that what was sought to put out the thirst and lift some of the punishment becomes an addition to it.",
            "bn": "তাবারীর বিচারে কথাগুলোর শব্দ আলাদা, অর্থ কাছাকাছি, কারণ যা গলানো হয়েছে তার উত্তাপ চূড়ান্তে পৌঁছেছে। ইবন কাসীর বলেন, কোনোটাই অন্যটাকে বাতিল করে না, আর কুরতুবী এগুলোকে কাছাকাছি অর্থের বলেন। ইয়াশউইল উজূহ, তা মুখমণ্ডল ঝলসে দেবে: বাগাভীর ব্যাখ্যায়, তার উত্তাপের কারণে। তারপর তিক্ত মোড়টা। মুয়াসসার বলে, এ পানীয় তাদের পিপাসা মেটায় না, বরং বাড়িয়ে দেয়। সা'দী বলেন, যা চাওয়া হয়েছিল পিপাসা নেভাতে আর শাস্তি কিছুটা হালকা করতে, সেটাই শাস্তিকে আরও বাড়িয়ে তোলে।"
          },
          {
            "en": "Ibn Kathir, at-Tabari, al-Baghawi and al-Qurtubi attach a narration from Abu Sa'id al-Khudri on al-muhl. At-Tirmidhi records it at 2581 and says he knows it only through Rishdin ibn Sa'd, whose memory was criticised; the narration giving the suradiq four walls sits in the same chain, under the same remark, at 2584. None of the commentaries consulted here attaches to this verse a hadith that its collector graded sound, and this reading rests on none.",
            "bn": "ইবন কাসীর, তাবারী, বাগাভী ও কুরতুবী মুহল প্রসঙ্গে আবু সাঈদ খুদরী (রাঃ) থেকে একটি বর্ণনা আনেন। তিরমিযী ২৫৮১ নম্বরে তা বর্ণনা করে বলেন, রিশদীন ইবন সা'দ ছাড়া অন্য কোনো সূত্রে তিনি এটি জানেন না, আর স্মৃতিশক্তির কারণে রিশদীনের সমালোচনা করা হয়েছে। সুরাদিকের চারটি দেয়াল থাকার বর্ণনাও একই সনদে, একই মন্তব্যসহ, ২৫৮৪ নম্বরে আছে। সংগৃহীত তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে এমন কোনো হাদিস যুক্ত করেনি যাকে সংকলক সহীহ বলেছেন। এ লেখাও তেমন কোনো বর্ণনার উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "An Evil Place to Lean",
          "bn": "হেলান দেওয়ার নিকৃষ্ট জায়গা"
        },
        "p": [
          {
            "en": "Bi'sa sh-sharabu wa-sa'at murtafaqa: wretched is the drink, and evil is the resting place. At-Tabari explains murtafaq from Arabic usage as a muttaka', a place to lean, from resting on the elbow, the mirfaq. Mujahid took it as a place of gathering, and at-Tabari answers him directly: I do not know irtifaq in the sense of gathering in the speech of the Arabs. Al-Baghawi and al-Qurtubi list further glosses: a dwelling from Ibn Abbas, an abode from Ata, a sitting place from al-Qutabi. As-Sa'di: there is no ease in it at all.",
            "bn": "বি'সাশ শারাবু ওয়া সা-আত মুরতাফাকা: কত নিকৃষ্ট পানীয়, আর কত মন্দ বিশ্রামের জায়গা! তাবারী আরবদের ভাষা থেকে মুরতাফাক বোঝান: মুত্তাকা, অর্থাৎ হেলান দেওয়ার জায়গা, কনুইয়ের উপর ভর দেওয়া থেকে, আরবিতে যাকে বলে মিরফাক। মুজাহিদ এর অর্থ করেছিলেন একত্র হওয়ার জায়গা। তাবারী সরাসরি তার জবাব দেন: আরবদের কথায় ইরতিফাক শব্দ একত্র হওয়া অর্থে ব্যবহৃত হয় বলে আমার জানা নেই। বাগাভী ও কুরতুবী আরও কয়েকটি অর্থ উল্লেখ করেন: ইবন আব্বাস (রাঃ)-এর মতে বাসস্থান, আতার মতে থাকার জায়গা, কুতাবীর মতে বসার জায়গা। সা'দীর কথায়, সেখানে কোনো আরামই নেই।"
          },
          {
            "en": "The word returns two verses later. 18:31 closes its description of the believers' gardens with ni'ma th-thawabu wa-hasunat murtafaqa: excellent is the reward, and good is the resting place. The same noun ends both descriptions, and the verdict is reversed. Between them, 18:30 promises that Allah does not let the reward of anyone who did good work be lost. Al-Qurtubi's pair, the Fire if you disbelieve and Paradise if you believe, is laid out by the verses themselves, side by side.",
            "bn": "শব্দটি ফিরে আসে দুই আয়াত পরে। ১৮:৩১ আয়াত মুমিনদের জান্নাতের বর্ণনা শেষ করে এভাবে: নি'মাস সাওয়াবু ওয়া হাসুনাত মুরতাফাকা, কত উত্তম প্রতিদান, আর কত সুন্দর বিশ্রামের জায়গা! দুই বর্ণনার শেষে একই শব্দ, রায় শুধু উল্টো। মাঝখানে ১৮:৩০ আয়াত কথা দেয়, যে ভালোভাবে আমল করে, আল্লাহ তার প্রতিদান নষ্ট করেন না। কুফরি করলে আগুন, ঈমান আনলে জান্নাত: কুরতুবী যে জোড়া কথা বলেছিলেন, আয়াতগুলো নিজেরাই তা পাশাপাশি সাজিয়ে দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Answer Left With You",
          "bn": "জবাবের ভার আপনার হাতে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a fire prepared for the wrongdoers, whom the commentators here gloss as the disbelievers, and a drink that brings no relief. It is a warning from Allah about the Hereafter. It licenses nothing against any living person or community. Nobody is appointed by it to name who belongs to the Fire, and it gives no warrant for harming anybody. Its own grammar leaves the answer with each hearer, and that is where the reader should leave it too.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু পাঠে আছে: জালিমদের জন্য প্রস্তুত আগুন, এখানে তাফসীরকারেরা যাদের অর্থ করেছেন কাফির, আর এমন পানীয় যাতে কোনো স্বস্তি নেই। এটা আখিরাত সম্পর্কে আল্লাহর সতর্কবাণী। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কে জাহান্নামি, তা ঠিক করে দেওয়ার দায়িত্ব এ আয়াত কাউকে দেয়নি, কাউকে কষ্ট দেওয়ার কোনো ছাড়ও দেয়নি। আয়াতের নিজের ভাষাই জবাবের ভার প্রত্যেক শ্রোতার হাতে রেখে দেয়। পাঠকেরও উচিত সেখানেই রেখে দেওয়া।"
          },
          {
            "en": "What remains is the turn on the reader. The truth was offered without coercion: said, set out plainly, and left. That is a kind of respect, and it is also a weight, because nobody else will carry the answer. The Prophet ﷺ was told not to trade his poor companions for the approval of the powerful, and to say the truth and leave the answer with the hearers. The reader is told something harder: that the absence of pressure is not the absence of consequence, and that the choice is being made every day.",
            "bn": "বাকি থাকে পাঠকের দিকে ফিরে তাকানো। সত্যটা সামনে রাখা হয়েছে জবরদস্তি ছাড়া: বলা হয়েছে, খুলে বোঝানো হয়েছে, তারপর ছেড়ে দেওয়া হয়েছে। এতে সম্মান আছে, আবার ভারও আছে, কেননা জবাবের বোঝা অন্য কেউ বইবে না। নবী ﷺ-কে বলা হয়েছিল, ক্ষমতাবানদের খুশি করতে গরিব সাথিদের ছেড়ে দেবেন না, বরং সত্যটা বলে দিয়ে জবাবের ভার শ্রোতাদের উপর ছেড়ে দেবেন। পাঠককে বলা হচ্ছে আরও কঠিন কথা: চাপ নেই মানে পরিণাম নেই, এমন নয়। আর বেছে নেওয়ার কাজটা চলছে প্রতিদিন।"
          }
        ]
      }
    ]
  },
  "18:31": {
    "sections": [
      {
        "h": {
          "en": "Named After the Punishment",
          "bn": "শাস্তির পিঠেই এই নাম"
        },
        "p": [
          {
            "en": "Ulaika lahum jannatu adn: those will have gardens of perpetual residence. At-Tabari reads jannat adn as gardens of lasting stay in the next life, and al-Qurtubi adds that adn means to settle and stay put, from a root used of a camel that will not leave good pasture; the same root names a mine, where people stay through summer and winter. Al-Qurtubi even calls this garden the heart of Paradise, with the rest of the gardens ringed around it. The word 'those' points straight back to the believers of the verse before, whose reward Allah promised not to waste.",
            "bn": "উলাইকা লাহুম জান্নাতু আদন: তাদের জন্য আছে স্থায়ী জান্নাত। তাবারীর মতে জান্নাতু আদন হলো আখিরাতে চিরকাল থাকার বাগান। কুরতুবী যোগ করেন, আদন মানে থিতু হয়ে থাকা, না নড়া। এই ধাতু ব্যবহার হয় সেই উটের বেলায়, যে ভালো চারণভূমি ছেড়ে কোথাও যায় না। একই ধাতু থেকে এসেছে খনির নাম, কারণ খনিতে মানুষ গ্রীষ্ম-শীত পড়ে থাকে। কুরতুবী তো একে জান্নাতের কেন্দ্রই বলেন, বাকি বাগানগুলো এর চারপাশ ঘিরে। 'তাদের' শব্দটা সোজা আগের আয়াতের মুমিনদের দিকে ইশারা করে, যাদের প্রতিদান নষ্ট না করার কথা আল্লাহ দিয়েছেন।"
          },
          {
            "en": "Tajri min tahtihimu al-anhar: rivers flow beneath them. Ibn Kathir and the Muyassar both gloss the phrase as flowing beneath their chambers and dwellings, not merely somewhere below. Ibn Kathir sets it against Pharaoh's boast in 43:51, that the rivers of Egypt ran beneath him; the believer is given for keeps what the tyrant claimed for a season. As-Sa'di pictures trees so many they shade whoever is under them, and rivers so many they run beneath those trees and lofty houses. The scene is not a distant view but a place you live inside.",
            "bn": "তাজরি মিন তাহতিহিমুল আনহার: তাদের নিচ দিয়ে বয়ে চলে নহর। ইবন কাসীর আর মুয়াসসার দুজনেই বলেন, নহর বইবে তাদের কক্ষ আর ঘরবাড়ির নিচ দিয়ে, শুধু নিচে কোথাও নয়। ইবন কাসীর এর পাশে রাখেন ৪৩:৫১ আয়াতে ফেরাউনের অহংকারী দাবি: মিসরের নদীগুলো তার নিচ দিয়ে বয়ে যায়। জালিম যা কিছুদিনের জন্য নিজের বলে দাবি করেছিল, মুমিন তা পায় চিরকালের জন্য। সাদির ছবিতে গাছ এত ঘন যে নিচে যে-ই থাকে, ছায়া পায়; আর নহর এত বেশি যে সেই গাছ আর উঁচু ঘরগুলোর নিচ দিয়ে বয়ে চলে। এ দূর থেকে দেখার দৃশ্য নয়, এ এমন জায়গা যার ভেতরে আপনি থাকবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Gold on the Wrists",
          "bn": "কব্জিতে সোনার কংকণ"
        },
        "p": [
          {
            "en": "Yuhallawna fiha min asawira min dhahab: they will be adorned therein with bracelets of gold. At-Tabari notes that asawir is the plural of iswar, and that the verb is that of adorning, of being decked out. Al-Qurtubi points out that the Qur'an distributes the detail across places: here the bracelets are of gold, in 22:23 and 35:33 gold and pearl are named together, and in 76:21 the bracelets are of silver. He reports the mufassirun saying that since kings of this world wore bracelets and crowns, Allah made the like of it the wear of the people of the Garden.",
            "bn": "ইউহাল্লাওনা ফিহা মিন আসাবিরা মিন যাহাব: সেখানে তাদের অলংকৃত করা হবে সোনার কংকণে। তাবারী বলেন, আসাবির হলো ইসওয়ার শব্দের বহুবচন, আর ক্রিয়াটি সাজিয়ে দেওয়ার, অলংকৃত করার। কুরতুবী ধরিয়ে দেন, কুরআন এই বিবরণ ছড়িয়ে দিয়েছে নানা জায়গায়। এখানে কংকণ সোনার, ২২:২৩ ও ৩৫:৩৩ আয়াতে সোনা আর মুক্তা একসঙ্গে এসেছে, আর ৭৬:২১ আয়াতে কংকণ রুপার। তিনি তাফসীরকারদের বরাতে বলেন, দুনিয়ার বাদশাহরা যেহেতু কংকণ আর মুকুট পরত, আল্লাহ তেমনটাই বানিয়ে দিলেন জান্নাতবাসীদের পরিধান।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi both carry a report from Saeed ibn Jubayr that each of them is adorned with three bracelets: one of gold, one of silver, and one of pearl and ruby. This is offered as a scholar's reading, not as the plain words of the verse, which name only gold; al-Qurtubi treats the several metals as the Qur'an's own distribution across its verses rather than a single wrist bearing all three at once. As-Sa'di draws a quiet conclusion from the open verb yuhallawna: because it is left unrestricted, this adorning is for the believing men and women alike, as the sound reports confirm.",
            "bn": "বাগাভী আর কুরতুবী দুজনেই সাঈদ ইবন জুবায়রের একটি বর্ণনা আনেন, যেখানে বলা হয় প্রত্যেককে অলংকৃত করা হবে তিনটি কংকণে: একটি সোনার, একটি রুপার, আর একটি মুক্তা ও ইয়াকুতের। এটা একজন আলিমের পাঠ হিসেবে পেশ করা, আয়াতের সোজা শব্দ হিসেবে নয়, কারণ আয়াত কেবল সোনার কথাই বলে। কুরতুবী এই কয়েক ধাতুকে ধরেন কুরআনের নিজের নানা আয়াতে ছড়ানো বিবরণ হিসেবে, একই কব্জিতে একসঙ্গে তিনটি নয়। সাদি ইউহাল্লাওনা ক্রিয়াটির খোলা রূপ থেকে চুপচাপ একটা সিদ্ধান্ত টানেন। যেহেতু এতে কোনো শর্ত জোড়া হয়নি, এই অলংকরণ মুমিন নারী-পুরুষ উভয়ের জন্যই, সহীহ বর্ণনাগুলোও যা নিশ্চিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fine Silk and Heavy Brocade",
          "bn": "সূক্ষ্ম রেশম আর মোটা দিবাজ"
        },
        "p": [
          {
            "en": "Wa yalbasuna thiyaban khudran min sundusin wa istabraq: and they will wear green garments of sundus and istabraq. The commentators agree on the pairing. Ibn Kathir says sundus is a fine, thin cloth, like a shirt and its kind, while istabraq is thick brocade with a sheen on it. At-Tabari has sundus as the thin of the dibaj and istabraq as what is thick and heavy of it; al-Qurtubi, citing al-Kisai, calls sundus the delicate and slender, and istabraq, on Ikrima's word, the thickened. The one heavy word and the one fine word together cover the whole range of silk.",
            "bn": "ওয়া ইয়ালবাসুনা সিয়াবান খুদরান মিন সুনদুসিন ওয়া ইসতাবরাক: তারা পরবে সুনদুস আর ইসতাবরাকের সবুজ পোশাক। এই জোড়ার ব্যাখ্যায় তাফসীরকারেরা একমত। ইবন কাসীর বলেন, সুনদুস হলো সূক্ষ্ম পাতলা কাপড়, জামা ও তার মতো জিনিস; আর ইসতাবরাক হলো চকচকে মোটা দিবাজ। তাবারীর কাছে সুনদুস দিবাজের পাতলা অংশ, আর ইসতাবরাক তার মোটা ও ভারী অংশ। কুরতুবী কিসাঈর বরাতে সুনদুসকে বলেন সূক্ষ্ম ও পাতলা, আর ইকরিমার কথায় ইসতাবরাককে মোটা। একটা ভারী শব্দ আর একটা সূক্ষ্ম শব্দ মিলে রেশমের গোটা পরিসরকেই ধরে ফেলে।"
          },
          {
            "en": "Al-Baghawi adds a point worth holding onto. When he calls istabraq the thick of the brocade, he explains that thickness in the garments of Paradise means their firmness and perfection, not the coarseness that thick cloth carries here. Al-Qurtubi asks why green alone is named among colours and answers that green agrees with the eye: white scatters and strains the sight, black is disliked, and green sits between them and gathers the light. So the one colour, the fine weave and the heavy weave are not idle detail; each is chosen for how it meets the one who wears and sees it.",
            "bn": "বাগাভী একটা কথা যোগ করেন যা মনে রাখার মতো। ইসতাবরাককে দিবাজের মোটা অংশ বলার সময় তিনি বুঝিয়ে দেন, জান্নাতের পোশাকে মোটা হওয়ার মানে তার মজবুতি আর পূর্ণতা, দুনিয়ার মোটা কাপড়ের খসখসে ভাব নয়। কুরতুবী জিজ্ঞেস করেন, রঙের মধ্যে কেন কেবল সবুজের কথা এল, আর জবাব দেন যে সবুজ চোখের সঙ্গে মেলে। সাদা দৃষ্টি ছড়িয়ে দেয় আর কষ্ট দেয়, কালো অপছন্দের, আর সবুজ এ দুইয়ের মাঝখানে থেকে আলোকে জড়ো করে। তাই এই একটি রঙ, সূক্ষ্ম বুনন আর মোটা বুনন কোনো অকারণ বিবরণ নয়। প্রতিটি বাছা হয়েছে পরিধানকারী ও দর্শকের কথা ভেবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reclining, Not Restless",
          "bn": "হেলান দিয়ে নিশ্চিন্ত"
        },
        "p": [
          {
            "en": "Muttakiina fiha ala al-araik: reclining therein on couches. Ibn Kathir says the word muttakiin carries two readings, lying down or sitting with the legs folded, and he judges the second closer to what is meant here. The araik, he explains, are the plural of arika, a bed set under a canopy; at-Tabari and al-Qurtubi give the same, a couch within curtained drapes, and al-Qurtubi cites Ibn Abbas that they are beds of gold studded with pearl and ruby with the canopy over them. Qatada, through Abd al-Razzaq, reads the very word araik as those canopies.",
            "bn": "মুত্তাকিইনা ফিহা আলাল আরাইক: সেখানে তারা আসনে হেলান দিয়ে থাকবে। ইবন কাসীর বলেন, মুত্তাকিইন শব্দের দুটি ব্যাখ্যা আছে: শুয়ে থাকা, অথবা পা গুটিয়ে বসা। তাঁর মতে এখানে দ্বিতীয়টিই বেশি খাটে। তিনি বুঝিয়ে দেন, আরাইক হলো আরিকা শব্দের বহুবচন, মানে ছাউনির নিচে পাতা আসন। তাবারী আর কুরতুবীও একই কথা বলেন: পর্দাঘেরা জায়গায় রাখা আসন। কুরতুবী ইবন আব্বাসের বরাতে বলেন, এগুলো সোনার আসন, মুক্তা আর ইয়াকুতে খচিত, মাথার উপর ছাউনি টানানো। আর আবদুর রাযযাকের সূত্রে কাতাদা বলেন, আরাইক শব্দের মানেই ওই ছাউনিগুলো।"
          },
          {
            "en": "As-Sa'di reads the posture, not just the furniture. A couch, he says, is not even called an arika until it is dressed and made fine, and to lean upon it points to complete rest, the passing of fatigue, and servants moving about with whatever the soul desires. To sit propped and at ease is the body of someone who has arrived and has nothing left to guard against. That is the note the verse strikes here: not the striving of the earlier verses, where the Prophet is told to hold himself patient with the poor who call on their Lord, but the settled ease that the striving was for.",
            "bn": "সাদি কেবল আসবাব নয়, বসার ভঙ্গিটাও পড়েন। তিনি বলেন, আসন সাজিয়ে-গুছিয়ে সুন্দর না করা পর্যন্ত তাকে আরিকা বলাই হয় না। আর তাতে হেলান দেওয়া মানে পুরো আরাম, ক্লান্তি আর অবসাদ দূর হয়ে যাওয়া, আর মন যা চায় তা নিয়ে খাদিমদের আসা-যাওয়া। এভাবে ঠেস দিয়ে নিশ্চিন্তে বসে সেই মানুষ, যে পৌঁছে গেছে, যার আর কোনো কিছু থেকে সতর্ক থাকার দরকার নেই। এখানে আয়াতের সুর এটাই। আগের আয়াতগুলোর সেই সাধনা নয়, যেখানে নবী ﷺ-কে বলা হয়েছিল রবকে ডাকা গরিবদের সঙ্গে ধৈর্য ধরে থাকতে। বরং সেই থিতু প্রশান্তি, যার জন্যই ছিল এত সাধনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Water Reached",
          "bn": "যেখানে পানি পৌঁছেছিল"
        },
        "p": [
          {
            "en": "Under the word yuhallawna, al-Qurtubi reaches for a sound report about that same adorning. Muslim records, in his Sahih (hadith 250), that Abu Hazim stood behind Abu Huraira as he made ablution and saw him extend the washing of his arm up to the armpit. Asked about it, Abu Huraira said he had heard his beloved Prophet say, 'In the believer, the adornment will reach as far as the ablution reaches.' Being in Sahih Muslim, the report is graded sound; its wording is his and is quoted here whole.",
            "bn": "ইউহাল্লাওনা শব্দের ব্যাখ্যায় কুরতুবী ঠিক এই অলংকার নিয়ে একটি সহীহ বর্ণনা আনেন। ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (হাদিস ২৫০) বর্ণনা করেন: আবু হুরায়রা (রাঃ) অজু করছিলেন, আবু হাযিম তাঁর পেছনে দাঁড়িয়ে। তিনি দেখলেন, আবু হুরায়রা হাত ধোয়া টেনে নিচ্ছেন বগল পর্যন্ত। জিজ্ঞেস করা হলে আবু হুরায়রা (রাঃ) বললেন, তিনি তাঁর প্রিয় নবী ﷺ-কে বলতে শুনেছেন, 'মুমিনের অলংকার সেখানেই পৌঁছবে যেখানে অজুর পানি পৌঁছয়।' সহীহ মুসলিমে থাকায় বর্ণনাটি সহীহ বলে গণ্য। শব্দগুলো তাঁরই, এখানে পুরোটা তুলে দেওয়া হলো।"
          },
          {
            "en": "The report ties the gold of the verse to a wet act done before dawn. The bracelets of 18:31 are not won by wishing for them; a companion lengthened his wudu because he had heard where the ornament would one day sit. It also fits what as-Sa'di drew from the open verb: the adornment is promised to believing men and women alike, though gold and silk are held back from men in this life. The wrist that will wear gold is the wrist that is washed for prayer now.",
            "bn": "বর্ণনাটি আয়াতের সোনাকে জুড়ে দেয় ভোর হওয়ার আগে পানিতে ভেজা একটা আমলের সঙ্গে। ১৮:৩১ আয়াতের কংকণ শুধু মনে মনে চাইলেই মেলে না। একজন সাহাবি অজু লম্বা করেছিলেন, কারণ তিনি শুনেছিলেন অলংকার একদিন কোথায় গিয়ে বসবে। খোলা ক্রিয়াটি থেকে সাদি যে কথা বের করেছিলেন, তার সঙ্গেও এটা মেলে: এই অলংকারের ওয়াদা মুমিন নারী-পুরুষ সবার জন্য, যদিও দুনিয়ায় পুরুষের জন্য সোনা আর রেশম নিষেধ। যে কব্জি একদিন সোনা পরবে, সেই কব্জিই আজ নামাজের জন্য ধোয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Universe With Other Rules",
          "bn": "আলাদা নিয়মের এক জগৎ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an meets an honest objection head on. Ornaments and gold do not suit men here, and the law of this world forbids a man even a gold ring or a gold watch-chain, and forbids him silk clothing too. So why are the men of the Garden decked in bracelets and silk? Its answer is that what counts as beauty is set by custom, and custom differs from land to land and age to age: what one place prizes another finds ugly, and what one century admires the next may scorn. Beauty is not a fixed law of matter.",
            "bn": "মাআরিফুল কুরআন একটা ন্যায্য আপত্তির সরাসরি মোকাবিলা করে। অলংকার আর সোনা এ দুনিয়ায় পুরুষকে মানায় না। দুনিয়ার বিধান পুরুষের জন্য সোনার আংটি, এমনকি সোনার ঘড়ির চেইনও নিষেধ করেছে, রেশমি পোশাকও। তাহলে জান্নাতের পুরুষদের কেন কংকণ আর রেশমে সাজানো হবে? জবাব হলো, কোনটা সুন্দর, তা ঠিক করে প্রচলন; আর প্রচলন দেশে দেশে, যুগে যুগে আলাদা। এক দেশ যা দামি মনে করে, আরেক দেশ তাকে কুৎসিত ভাবে; এক শতক যা পছন্দ করে, পরের শতক হয়তো তাকে তুচ্ছ করে। সৌন্দর্য বস্তুর কোনো বাঁধাধরা নিয়ম নয়।"
          },
          {
            "en": "The deeper answer, Ma'arif says, is that the next life is a separate order of existence altogether, not to be measured by the rules and analogies of the world we know. In Paradise, ornament and silk are established as beauty for men, and nobody there finds it strange. The prohibition that binds a man now is a law of this world, not a verdict on the thing itself. This keeps the reward from being pulled down to the level of a luxury catalogue: it is not this world's finery scaled up, but a different world's ordinary.",
            "bn": "মাআরিফের মতে আরও গভীর জবাব হলো, আখিরাত পুরোপুরি আলাদা এক জগৎ। আমাদের চেনা দুনিয়ার নিয়ম আর উপমা দিয়ে তাকে মাপা যায় না। জান্নাতে অলংকার আর রেশমই পুরুষের সৌন্দর্য, সেখানে কারও কাছে তা অদ্ভুত লাগে না। যে নিষেধ আজ পুরুষকে বেঁধে রাখে, তা এ দুনিয়ার বিধান, জিনিসটা নিজে খারাপ বলে কোনো রায় নয়। এতে পুরস্কারটা বিলাসী পণ্যের তালিকার স্তরে নেমে আসে না। এ দুনিয়ার জৌলুসেরই বড় সংস্করণ নয়, এ আরেক জগতের সাধারণ জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word That Answers Back",
          "bn": "যে শব্দ পাল্টা জবাব দেয়"
        },
        "p": [
          {
            "en": "Nima al-thawabu wa hasunat murtafaqa: excellent is the reward, and good is the resting place. Ibn Kathir reads this as the deliberate answer to the fire two verses back, where the same closing shape ran bisa al-sharabu wa saat murtafaqa, wretched is the drink and evil is the resting place. The one word murtafaqa, the place where one settles and takes ease, is set down twice: once evil, once good. Ibn Kathir points to the same paired contrast of Paradise and Hell in 25:66 and 25:76 of Surat al-Furqan, where each is closed with its own verdict on the place of rest.",
            "bn": "নিমাস সাওয়াবু ওয়া হাসুনাত মুরতাফাকা: কতই না উত্তম পুরস্কার, আর কতই না উত্তম ঠাঁই। ইবন কাসীর একে পড়েন দুই আয়াত আগের আগুনের জবাব হিসেবে। সেখানেও ঠিক এই গড়নে শেষ হয়েছিল: বিসাশ শারাবু ওয়া সাআত মুরতাফাকা, কতই না নিকৃষ্ট পানীয়, আর কতই না খারাপ ঠাঁই। মুরতাফাকা মানে যেখানে মানুষ থিতু হয়, আরাম করে। এই একটা শব্দই বসানো হয়েছে দুবার: একবার মন্দ, একবার ভালো। ইবন কাসীর একই রকম জোড়া বৈপরীত্য দেখান সূরা ফুরকানের ২৫:৬৬ ও ২৫:৭৬ আয়াতে। সেখানেও জাহান্নাম আর জান্নাত, দুটোর বর্ণনাই শেষ হয় থাকার জায়গা নিয়ে নিজ নিজ রায়ে।"
          },
          {
            "en": "At-Tabari notices the grammar. The verb hasunat is feminine because it points to the araik, the couches just named. He adds that nima and bisa are placed in speech to carry praise or blame, not to report an action, which is why Arabic keeps them the same with a feminine subject or a plural one. The point is not a technicality: the fire's verse and the garden's verse are built as mirror images, syllable for syllable, so that the ear hears the choice of 18:29, believe or disbelieve, resolve into two facing ends.",
            "bn": "তাবারী ব্যাকরণটা খেয়াল করেন। হাসুনাত ক্রিয়াটি স্ত্রীলিঙ্গ, কারণ তা ইশারা করে আরাইকের দিকে, মানে এইমাত্র যে আসনগুলোর কথা এল। তিনি যোগ করেন, নিমা আর বিসা কথায় আসে প্রশংসা বা নিন্দা বোঝাতে, কোনো কাজের খবর দিতে নয়। এ জন্যই কর্তা স্ত্রীলিঙ্গ হোক বা বহুবচন, আরবিতে এ শব্দ দুটো বদলায় না। এটা নিছক ব্যাকরণের খুঁটিনাটি নয়। আগুনের আয়াত আর জান্নাতের আয়াত গড়া হয়েছে একে অপরের আয়নার মতো, ধ্বনিতে ধ্বনিতে মিলিয়ে, যাতে কানে ধরা পড়ে: ১৮:২৯ আয়াতের বাছাই, ঈমান না কুফর, গিয়ে ঠেকছে মুখোমুখি দুই পরিণতিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Adornment That Does Not Fade",
          "bn": "যে শোভা মলিন হয় না"
        },
        "p": [
          {
            "en": "It is worth keeping this reward apart from the adornment named elsewhere in the surah. In 18:46, wealth and children are called the adornment of the worldly life, and in 18:45 that life is likened to green growth the wind soon scatters. The green silk here is the opposite case. It is not the zina of a life that fades but the reward of the next, and as-Sa'di dwells on this: the least of Paradise's people would travel his kingdom two thousand years and never reach the end of what he was given, and even then the bliss keeps increasing in its beauty and never settles into sameness.",
            "bn": "এই পুরস্কারকে সূরার অন্য জায়গায় বলা শোভা থেকে আলাদা করে দেখা দরকার। ১৮:৪৬ আয়াতে সম্পদ আর সন্তানকে বলা হয়েছে দুনিয়ার জীবনের শোভা, আর ১৮:৪৫ আয়াতে সেই জীবনকে তুলনা করা হয়েছে সবুজ গাছপালার সঙ্গে, বাতাস যাকে অল্প দিনেই উড়িয়ে নেয়। এখানকার সবুজ রেশম ঠিক উল্টো। এ ক্ষণস্থায়ী জীবনের শোভা নয়, আখিরাতের পুরস্কার। সাদি এ কথাটা বিস্তারিত বলেন: জান্নাতের সবচেয়ে নিচের স্তরের মানুষটিও নিজের রাজত্বে দুই হাজার বছর ঘুরে বেড়াবে, তবু যা পেয়েছে তার শেষ খুঁজে পাবে না। তারপরও সেই নিয়ামতের সৌন্দর্য বেড়েই চলবে, কখনো একঘেয়ে হয়ে থেমে যাবে না।"
          },
          {
            "en": "The verse ends on the couch and the settled ease, and then the surah turns. The next verse opens a parable of two men, one given two gardens of grapevines and the other not, and that story belongs to itself. Here the reward has been laid out in full: the residence, the rivers, the gold, the silk, the couch, and the one word that answers the fire. The invitation of these verses is not to admire the furniture but to read the closing line as a question. Two verses end with the same music and opposite meaning, and each reader is spending today writing toward one of them.",
            "bn": "আয়াত শেষ হয় আসন আর থিতু প্রশান্তিতে, তারপর সূরা মোড় নেয়। পরের আয়াতে শুরু হয় দুই ব্যক্তির উপমা: একজনকে দেওয়া হয়েছিল আঙুরের দুটি বাগান, অন্যজনকে নয়। সে কাহিনি আলাদা, তার কথা তার জায়গায়। এখানে পুরস্কারের পুরো ছবিটা মেলে ধরা হয়েছে: স্থায়ী নিবাস, নহর, সোনা, রেশম, আসন, আর সেই একটি শব্দ, যা আগুনের জবাব দেয়। এই আয়াতগুলো আসবাব দেখে মুগ্ধ হতে ডাকে না, ডাকে শেষ লাইনটাকে একটা প্রশ্ন হিসেবে পড়তে। দুটি আয়াত শেষ হয় একই সুরে, অথচ উল্টো অর্থে। আর প্রত্যেক পাঠক আজকের দিনটা দিয়ে এ দুটির কোনো একটির দিকেই নিজের গল্প লিখে চলেছেন।"
          }
        ]
      }
    ]
  },
  "18:32": {
    "sections": [
      {
        "h": {
          "en": "Struck for the Proud Ones",
          "bn": "অহংকারীদের সামনে দৃষ্টান্ত"
        },
        "p": [
          {
            "en": "Wa-drib lahum mathalan: and strike for them a likeness. At-Tabari names the them precisely. Allah tells His Prophet ﷺ: strike, O Muhammad, for these people who associate partners with Allah, the ones who asked you to drive away those who call on their Lord morning and evening seeking His face, the likeness of two men. That request is the one 18:28 answers, where the Prophet ﷺ is told to keep himself patiently with those very callers.",
            "bn": "ওয়াদরিব লাহুম মাছালান: আর তাদের সামনে একটি দৃষ্টান্ত তুলে ধরো। এই 'তাদের' কারা, তাবারী তা নির্দিষ্ট করে বলেন। আল্লাহ তাঁর নবী ﷺ-কে বলছেন: হে মুহাম্মাদ, আল্লাহর সঙ্গে শরীককারী এই লোকদের সামনে দুই ব্যক্তির দৃষ্টান্ত পেশ করো। এরাই তোমার কাছে দাবি তুলেছিল, যারা সকাল-সন্ধ্যা রবের সন্তুষ্টি চেয়ে তাঁকে ডাকে, তাদের তাড়িয়ে দাও। সেই দাবির জবাব এসেছে ১৮:২৮ আয়াতে। সেখানে নবী ﷺ-কে বলা হয়েছে, ঠিক ওই ডাকনেওয়ালাদের সঙ্গেই ধৈর্য ধরে থাকতে।"
          },
          {
            "en": "Ibn Kathir places the verse at the same point. Allah says this, he writes, after mentioning the idolaters who were too proud to sit with the weak and poor among the Muslims, and who boasted over them with their wealth and their lineage; so He struck for them a likeness of two men. Al-Qurtubi gives it a wider address: a likeness for anyone who takes pride in the world and disdains sitting with the believers. He ties it explicitly to wa-sbir nafsak, keep yourself patient, in 18:28.",
            "bn": "ইবন কাসীরও আয়াতটিকে একই জায়গায় বসান। তাঁর ভাষায়, আল্লাহ এ কথা বলছেন সেই মুশরিকদের কথা বলার পর, যারা দুর্বল ও গরিব মুসলমানদের সঙ্গে বসাকে নিজেদের মর্যাদার নিচে ভাবত। সম্পদ আর বংশ নিয়ে তারা ওদের ওপর বড়াই করত। তাই আল্লাহ তাদের জন্য দুই ব্যক্তির দৃষ্টান্ত দিলেন। কুরতুবী সম্বোধনটা আরেকটু বড় করে দেখেন। তাঁর মতে, যে-ই দুনিয়া নিয়ে গর্ব করে আর মুমিনদের মজলিসে বসতে নাক সিঁটকায়, দৃষ্টান্তটা তারই জন্য। তিনি এটিকে সরাসরি ১৮:২৮ আয়াতের ওয়াসবির নাফসাকা, নিজেকে ধৈর্যের সঙ্গে ধরে রাখো, কথাটির সঙ্গে জুড়ে দেন।"
          },
          {
            "en": "The Muyassar reads lahum as the disbelievers of your people, the Prophet's own community. As-Sa'di draws the circle widest: strike for people the likeness of these two men, so that they take a lesson from their condition and are admonished by what befell them. The readings differ in how wide the circle is, not in its centre. At the centre stand people who measured worth by wealth, and who wanted the poor believers moved out of sight before they would sit and listen.",
            "bn": "মুয়াসসার লাহুম-এর অর্থ করে: তোমার কওমের কাফেররা, অর্থাৎ নবী ﷺ-এর নিজের সমাজের লোকেরা। সা'দী বৃত্তটা সবচেয়ে বড় করে টানেন। তাঁর ভাষায়, মানুষের সামনে এই দুই ব্যক্তির দৃষ্টান্ত তুলে ধরো, যাতে তাদের অবস্থা থেকে তারা শিক্ষা নেয় আর তাদের পরিণতি দেখে উপদেশ গ্রহণ করে। ব্যাখ্যাগুলোর পার্থক্য বৃত্তের আকারে, কেন্দ্রে নয়। কেন্দ্রে আছে সেই লোকেরা, যারা মানুষের দাম মাপত টাকা দিয়ে। আর বসে কথা শোনার আগে যারা চাইত, গরিব মুমিনদের চোখের সামনে থেকে সরিয়ে দেওয়া হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Men, Known by Their Answer",
          "bn": "দুজন মানুষ, চেনা যায় জবাবে"
        },
        "p": [
          {
            "en": "Al-Baghawi glosses the command in plain words: mention to them the report of two men. The Muyassar says what kind of men: two men from the nations before, one a believer and the other a disbeliever, and it was to the disbeliever, it says, that the two gardens were given. The verse itself gives neither man a name, a town or a century. It calls them only rajulayn, two men, and then hands one of them everything the rest of the verse describes.",
            "bn": "বাগাভী আদেশটির ব্যাখ্যা দেন সাদা কথায়: তাদের কাছে দুই ব্যক্তির খবর বলো। লোক দুজন কেমন ছিল, মুয়াসসার তা জানায়। আগের জাতিগুলোর দুজন মানুষ, একজন মুমিন, অন্যজন কাফের। মুয়াসসারের কথায়, বাগান দুটি দেওয়া হয়েছিল কাফের লোকটিকেই। আয়াত নিজে কারও নাম বলে না, শহর বা যুগের কথাও বলে না। শুধু বলে রাজুলাইন, দুজন পুরুষ। তারপর আয়াতের বাকি অংশে যা কিছুর বর্ণনা, তার সবটাই তুলে দেয় একজনের হাতে।"
          },
          {
            "en": "As-Sa'di identifies the two by what they did with a gift rather than by who they were: the one grateful for Allah's blessing and the one ungrateful for it. The likeness, he says, sets out what came from each of them in word and deed, and what followed from that, the punishment in this world and the next, and the reward. On his reading the gardens are where the story starts, and the two responses to them are what it is about.",
            "bn": "সা'দী দুজনকে চেনান তাদের পরিচয় দিয়ে নয়, দান পেয়ে তারা কী করল তা দিয়ে। একজন আল্লাহর নিয়ামতের শোকরগুজার, অন্যজন সেই নিয়ামতের নাশোকর। তাঁর মতে দৃষ্টান্তটি দেখায়, দুজনের কাছ থেকে কথায় ও কাজে কী বেরিয়ে এল, আর তার ফলে কী ঘটল। দুনিয়ায় ও আখিরাতে শাস্তি এল একজনের, প্রতিদান অন্যজনের। এই পাঠে বাগান হলো গল্পের শুরুর জায়গা। আর গল্পের আসল বিষয় সেই বাগানের সামনে দুজনের দুই রকম জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Brothers of Makhzum",
          "bn": "মাখযূম গোত্রের দুই ভাই"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his discussion of the men with a plain statement: their names and identities were disputed. The first report he gives is al-Kalbi's, that the verse came down about two brothers of Makkah from the clan of Makhzum. The believer was Abu Salama 'Abdullah ibn 'Abd al-Asad, husband of Umm Salama before the Prophet ﷺ; the disbeliever was al-Aswad ibn 'Abd al-Asad. Each inherited four thousand dinars, the report adds; one spent his in the path of Allah, then asked his brother for something, and received the answer he received.",
            "bn": "লোক দুজনের আলোচনা কুরতুবী শুরু করেন সোজা একটা কথা দিয়ে: তাদের নাম ও পরিচয় নিয়ে মতভেদ আছে। প্রথম যে বর্ণনা তিনি আনেন তা কালবীর। আয়াতটি নাকি নাযিল হয়েছিল মক্কার মাখযূম গোত্রের দুই ভাইকে নিয়ে। মুমিন ভাই আবু সালামা আব্দুল্লাহ ইবন আব্দিল আসাদ, নবী ﷺ-এর আগে যিনি ছিলেন উম্মে সালামা (রাঃ)-এর স্বামী। কাফের ভাই আসওয়াদ ইবন আব্দিল আসাদ। বর্ণনায় আরও আছে, দুজনেই ৪ হাজার দিনার করে উত্তরাধিকার পেয়েছিল। একজন নিজের ভাগ আল্লাহর পথে খরচ করে ফেলল। পরে ভাইয়ের কাছে কিছু চাইতে গেলে যে জবাব পাওয়ার, তা-ই পেল।"
          },
          {
            "en": "Al-Qurtubi says ath-Tha'labi and al-Qushayri mention this, and he gives it no chain and no verdict. Al-Baghawi has the same identification but opens it with qila, it was said, the commentators' mark for a reported view rather than an established one. In al-Qurtubi's text al-Kalbi's report also makes these brothers the two companions of Surah as-Saffat, where a man in Paradise recalls: I had a companion (37:51). Neither commentator treats it as settled, and al-Qurtubi moves straight on to rival identifications.",
            "bn": "কুরতুবী জানান, সা'লাবী ও কুশাইরী এ বর্ণনা উল্লেখ করেছেন। তিনি এর কোনো সনদ দেন না, এর ব্যাপারে কোনো রায়ও দেন না। বাগাভী একই পরিচয় আনেন, তবে শুরু করেন কীলা দিয়ে, অর্থাৎ বলা হয়েছে। তাফসীরকারেরা এ শব্দ ব্যবহার করেন প্রতিষ্ঠিত মত নয়, বর্ণিত একটি মত বোঝাতে। কুরতুবীর উদ্ধৃত কালবীর বর্ণনা দুই ভাইকে সূরা আস-সাফফাতের সেই দুই সঙ্গী বলেও ধরে, যেখানে জান্নাতের একজন মনে করে বলে: আমার এক সঙ্গী ছিল (৩৭:৫১)। দুই তাফসীরকারের কেউই একে চূড়ান্ত ধরেন না। কুরতুবী সঙ্গে সঙ্গে অন্য পরিচয়গুলোর দিকে চলে যান।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Pairs the Reports Name",
          "bn": "বর্ণনায় আরও যে জোড়ার নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi then lists the alternatives, each under qila. It came down about the Prophet ﷺ and the people of Makkah. It is a likeness for everyone who believed in Allah and everyone who disbelieved. Or it is a likeness for 'Uyayna ibn Hisn and his companions set against Salman, Suhayb and their companions, whom Allah likened to two brothers of the Children of Israel. Al-Baghawi gives this last view too, with Salman and his companions. The Israelite brothers then acquire names of their own.",
            "bn": "এরপর কুরতুবী বিকল্প মতগুলো একে একে আনেন, প্রতিটির শুরুতে কীলা। এক মতে আয়াত নাযিল হয়েছে নবী ﷺ ও মক্কাবাসীদের নিয়ে। আরেক মতে এ দৃষ্টান্ত আল্লাহর প্রতি ঈমান আনা সব মানুষ আর কুফরি করা সব মানুষের জন্য। আরেক মতে এটি উয়াইনা ইবন হিসন ও তার সঙ্গীদের বিপরীতে সালমান, সুহাইব ও তাঁদের সঙ্গীদের দৃষ্টান্ত। আল্লাহ তাদের তুলনা দিয়েছেন বনী ইসরাঈলের দুই ভাইয়ের সঙ্গে। বাগাভীও শেষ মতটি আনেন, সালমান ও তাঁর সঙ্গীদের নাম দিয়ে। এরপর ইসরাঈলী দুই ভাইয়েরও আলাদা নাম জুটে যায়।"
          },
          {
            "en": "For the believing brother al-Qurtubi gives Yahudha on Ibn 'Abbas's word and Tamlikha on Muqatil's; al-Baghawi spells Muqatil's name Yamlikha. For the other, al-Qurtubi has Qurtush, while al-Baghawi has Qutrus and adds Qitfir from Wahb. Al-Qurtubi also relays from Ibn 'Atiyya a writer's claim, in a book on the wonders of lands, that the lake of Tinnis had been these two gardens, drowned by Allah in a single night. The spellings shift from one commentary to the next, and neither author chooses among them.",
            "bn": "মুমিন ভাইয়ের নাম হিসেবে কুরতুবী আনেন ইবন আব্বাসের বরাতে ইয়াহূযা, আর মুকাতিলের বরাতে তামলীখা। বাগাভী মুকাতিলের দেওয়া নামটি লেখেন ইয়ামলীখা। অন্য ভাইয়ের নাম কুরতুবীর কাছে কুরতূশ, বাগাভীর কাছে কুতরূস, সঙ্গে ওয়াহবের বরাতে কিতফীর। কুরতুবী ইবন আতিয়্যার সূত্রে আরও একটি দাবি আনেন। দেশ-দেশান্তরের আজব কথা নিয়ে লেখা এক বইয়ের লেখক বলেছেন, তিন্নীসের হ্রদটাই নাকি ছিল এই দুই বাগান, আল্লাহ এক রাতে যা ডুবিয়ে দেন। এক তাফসীর থেকে আরেক তাফসীরে নামের বানান বদলে যায়। আর দুই লেখকের কেউই এগুলোর মধ্যে কোনোটি বেছে নেন না।"
          },
          {
            "en": "Names need a word of care. Abu Salama (RA), Salman (RA) and Suhayb (RA) are Companions, and al-Aswad and 'Uyayna appear only because a report sets them in the ungrateful man's place. Every identification here is a report the commentators relay without confirming. The verse describes what it describes, a man ungrateful for his gardens, and it licenses nothing against any living person, any family or clan, or any community today. Its subject is a disposition that can take root in any heart with money in its keeping.",
            "bn": "নামের ব্যাপারে একটু সাবধান থাকা দরকার। আবু সালামা (রাঃ), সালমান (রাঃ) ও সুহাইব (রাঃ) সাহাবী। আসওয়াদ ও উয়াইনার নাম এখানে এসেছে শুধু এই কারণে যে কোনো বর্ণনা তাদের নাশোকর লোকটির জায়গায় বসিয়েছে। এখানকার প্রতিটি পরিচয়ই এমন বর্ণনা, যা তাফসীরকারেরা উদ্ধৃত করেন কিন্তু নিশ্চিত করেন না। আয়াত যা বলে তা-ই বলে: বাগান পেয়ে নাশোকর হওয়া এক মানুষের কথা। আজকের কোনো জীবিত মানুষ, কোনো পরিবার বা গোত্র, কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। এর বিষয় একটা মনোভাব, যার হাতে টাকা আছে এমন যে-কোনো হৃদয়ে যা শিকড় গাড়তে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thousand Dinars at a Time",
          "bn": "হাজার দিনার করে দান"
        },
        "p": [
          {
            "en": "Behind several of these identifications sits a story. Al-Baghawi relays it through 'Abdullah ibn al-Mubarak from Ma'mar from 'Ata' al-Khurasani, and al-Qurtubi from 'Ata' through ath-Tha'labi. Two partners, or two brothers who had inherited from their father, held eight thousand dinars and divided it. One bought land for a thousand dinars. The other prayed: O Allah, so-and-so has bought land for a thousand dinars, and I buy from You land in Paradise for a thousand. Then he gave that sum away in charity.",
            "bn": "এসব পরিচয়ের কয়েকটির পেছনে একটা গল্প আছে। বাগাভী তা আনেন আব্দুল্লাহ ইবনুল মুবারক থেকে, তিনি মা'মার থেকে, তিনি আতা আল-খুরাসানী থেকে। কুরতুবীও আতার বরাতে আনেন, সা'লাবীর মাধ্যমে। দুজন অংশীদার ছিল, কারও মতে পিতার উত্তরাধিকার পাওয়া দুই ভাই। তাদের ৮ হাজার দিনার ছিল, সেটা তারা ভাগ করে নিল। একজন এক হাজার দিনারে জমি কিনল। অন্যজন দোয়া করল: হে আল্লাহ, অমুক এক হাজার দিনারে জমি কিনেছে। আমি তোমার কাছ থেকে এক হাজারে জান্নাতের জমি কিনছি। তারপর সে ওই অর্থ সদকা করে দিল।"
          },
          {
            "en": "The pattern repeats. His partner built a house for a thousand, and he bought a house in Paradise with a thousand given away. His partner married and spent a thousand on his bride, and he asked Allah for a wife from the women of Paradise for a thousand. His partner bought servants and goods for a thousand, and he bought their like in Paradise. Then severe need struck him. He waited by his old partner's road, hoping for some kindness, and told him where his share had gone.",
            "bn": "একই ঘটনা বারবার ঘটতে থাকল। অংশীদার এক হাজারে বাড়ি বানাল, আর সে এক হাজার দান করে জান্নাতের বাড়ি কিনল। অংশীদার বিয়ে করে স্ত্রীর পেছনে এক হাজার খরচ করল, আর সে এক হাজারের বিনিময়ে আল্লাহর কাছে জান্নাতের নারীদের মধ্য থেকে স্ত্রী চাইল। অংশীদার এক হাজারে চাকর-বাকর আর আসবাব কিনল, আর সে জান্নাতে তার সমতুল্য কিনে নিল। তারপর তার ওপর কঠিন অভাব নেমে এল। কিছু সাহায্যের আশায় সে পুরোনো অংশীদারের চলার পথে বসে রইল। দেখা হলে জানাল, নিজের ভাগের টাকা কোথায় গেছে।"
          },
          {
            "en": "The answer, in al-Baghawi's wording, was: are you really one of those who believe in this? Go, I will give you nothing; and he drove him away. Both died, and the report says these verses of as-Saffat came down about them: then they will turn to one another, asking; one of them will say, I had a companion (37:50 and 37:51). Al-Qurtubi draws the frame: this surah shows the two brothers in this world, and as-Saffat shows them in the next. Neither commentator grades the story.",
            "bn": "বাগাভীর ভাষায় জবাব এল: তুমি কি সত্যিই এসব বিশ্বাস করো? যাও, তোমাকে আমি কিছুই দেব না। এই বলে সে তাকে তাড়িয়ে দিল। পরে দুজনেরই মৃত্যু হলো। বর্ণনা বলে, তাদের নিয়েই সূরা আস-সাফফাতের এ আয়াতগুলো নাযিল হয়: তারপর তারা একে অপরের দিকে ফিরে জিজ্ঞাসাবাদ করবে; তাদের একজন বলবে, আমার এক সঙ্গী ছিল (৩৭:৫০ ও ৩৭:৫১)। কুরতুবী পুরো ছবিটা এভাবে সাজান: এ সূরা দেখায় দুই ভাইয়ের দুনিয়ার অবস্থা, আর আস-সাফফাত দেখায় আখিরাতের অবস্থা। দুই তাফসীরকারের কেউই গল্পটির মান নির্ণয় করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Account or a Pure Likeness",
          "bn": "ঘটে যাওয়া কাহিনি, নাকি নিছক উপমা"
        },
        "p": [
          {
            "en": "Was there ever such a pair? Al-Qurtubi records a view he credits to al-Mawardi: that this is a likeness Allah struck for this community, not a report of something that happened before, meant to make people do without the world and long for the next, and set as a rebuke and a warning. He answers it in a single line: the context of the verse points the other way, and Allah knows best. He does not spell out which part of the context he means.",
            "bn": "এমন দুজন মানুষ কি সত্যিই ছিল? কুরতুবী একটি মত উল্লেখ করেন, যা তিনি মাওয়ারদীর বলে জানান। সে মতে এটি এই উম্মতের জন্য আল্লাহর দেওয়া এক দৃষ্টান্ত, অতীতে ঘটে যাওয়া কোনো ঘটনার খবর নয়। উদ্দেশ্য, মানুষ যেন দুনিয়ার প্রতি অনাসক্ত হয় আর আখিরাতের প্রতি আগ্রহী হয়। আল্লাহ একে ধমক ও সতর্কবাণী হিসেবে রেখেছেন। কুরতুবী এর জবাব দেন এক বাক্যে: আয়াতের প্রসঙ্গ এর উল্টো দিকেই ইঙ্গিত করে, আর আল্লাহই ভালো জানেন। প্রসঙ্গের ঠিক কোন অংশের কথা বলছেন, তা তিনি খুলে বলেন না।"
          },
          {
            "en": "As-Sa'di sets the question aside rather than answering it. Knowing who the two men were, he writes, and in what time or place they lived, brings no benefit and no result; the result comes from their story alone, and going into anything beyond it is takalluf, a needless straining. So the disagreement stays open: al-Qurtubi reading an account of real men, al-Mawardi a likeness only, and as-Sa'di judging the question not worth the effort.",
            "bn": "সা'দী প্রশ্নটার জবাব দেন না, বরং একে পাশে সরিয়ে রাখেন। তাঁর কথা, লোক দুজন কে ছিল, কোন যুগে বা কোন জায়গায় ছিল, তা জেনে কোনো লাভ নেই, কোনো ফলও নেই। ফল যা পাওয়ার, তা তাদের কাহিনি থেকেই পাওয়া যায়। এর বাইরের বিষয়ে ঢোকা তাকাল্লুফ, অর্থাৎ অনর্থক টানাহেঁচড়া। মতভেদটা তাই খোলাই থাকে। কুরতুবী একে বাস্তব মানুষের কাহিনি হিসেবে পড়েন। মাওয়ারদী একে কেবল উপমা মনে করেন। আর সা'দীর বিচারে প্রশ্নটা এত খাটুনির যোগ্যই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Vines Inside a Ring of Palms",
          "bn": "খেজুরের বেষ্টনীতে আঙুরলতা"
        },
        "p": [
          {
            "en": "Now the gardens themselves. Jannatayni min a'nab: at-Tabari renders it two orchards of vines, and Ibn Kathir two orchards of grapes. Then wa-hafafnahuma bi-nakhl, which at-Tabari glosses: We made palms go round these two orchards. Al-Baghawi and al-Qurtubi explain the root: al-hifaf is the side, its plural ahiffa, and Arabs say the people haffu bi-fulan when they go round someone on every side. Al-Qurtubi adds the root's use in the Qur'an itself, the angels haffina min hawl al-'arsh, surrounding the Throne (39:75).",
            "bn": "এবার বাগানগুলোর কথা। জান্নাতাইনি মিন আ'নাব: তাবারী এর অর্থ করেন আঙুরলতার দুটি বাগিচা, ইবন কাসীর বলেন আঙুরের দুটি বাগিচা। তারপর ওয়া হাফাফনাহুমা বিনাখল। তাবারীর ব্যাখ্যায়: এই দুই বাগিচার চারদিক আমি খেজুরগাছ দিয়ে ঘিরে দিয়েছিলাম। বাগাভী ও কুরতুবী ধাতুটা খুলে বলেন। হিফাফ মানে পাশ, এর বহুবচন আহিফফা। কোনো লোককে সবদিক থেকে ঘিরে ধরলে আরবরা বলে, হাফফাল কওমু বিফুলান। কুরতুবী কুরআনেই এ ধাতুর ব্যবহার দেখান: ফেরেশতারা হাফফীনা মিন হাওলিল আরশ, আরশের চারপাশ ঘিরে আছেন (৩৯:৭৫)।"
          },
          {
            "en": "As-Sa'di explains why the arrangement matters. The gardens held every kind of fruit, he says, and above all the two noblest trees, the vine and the palm: the vines in the middle, the palms ringed round them. That gave the gardens a fine look, and it set the trees and palms out to the sun and the winds by which fruit is completed, ripens and reaches its best quality. Ibn Kathir pictures the palms standing close along the gardens' sides, every tree and crop bearing fruit at the height of excellence.",
            "bn": "এই বিন্যাসের গুরুত্ব কোথায়, সা'দী তা বুঝিয়ে দেন। তাঁর মতে বাগান দুটিতে সব রকম ফল ছিল, বিশেষ করে সবচেয়ে সম্মানিত দুই গাছ, আঙুর আর খেজুর। মাঝখানে আঙুর, চারপাশে খেজুরের বেড়। এতে বাগানের চেহারা হয়েছিল মনোরম। আবার গাছ ও খেজুর খোলা পেয়েছিল রোদ আর বাতাস, যার ছোঁয়ায় ফল পূর্ণতা পায়, পাকে, আর সেরা মানে পৌঁছায়। ইবন কাসীরের ছবিতে খেজুরগাছগুলো বাগানের পাশগুলো ঘেঁষে দাঁড়িয়ে। প্রতিটি গাছ, প্রতিটি ফসল চরম উৎকর্ষে ফল দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Ground Left Waste",
          "bn": "এক চিলতে জমিও পড়ে নেই"
        },
        "p": [
          {
            "en": "Wa-ja'alna baynahuma zar'a: and We placed crops between them. The commentators read baynahuma, between the two, in two ways. At-Tabari puts the crops in the middle of the two orchards, and al-Baghawi and al-Qurtubi say: palms round the vines, crops in the middle of the vines. Al-Baghawi then gives a second reading with qila: between the two gardens lay crops, meaning there was no spot between them lying in ruin. Either way the land is used to its edges.",
            "bn": "ওয়া জাআলনা বাইনাহুমা যার'আ: আর দুটির মাঝে আমি ফসল রেখেছিলাম। বাইনাহুমা, অর্থাৎ দুটির মাঝে, কথাটি তাফসীরকারেরা দুইভাবে পড়েন। তাবারীর মতে ফসল ছিল দুই বাগিচার মাঝখানে। বাগাভী ও কুরতুবী বলেন: আঙুরের চারপাশে খেজুর, আর আঙুরের মাঝখানে ফসল। তারপর বাগাভী কীলা দিয়ে দ্বিতীয় একটি পাঠ আনেন: দুই বাগানের মাঝের জমিতে ফসল ছিল। মানে, দুই বাগানের মধ্যে এক টুকরো জায়গাও পতিত পড়ে ছিল না। যেভাবেই পড়ুন, জমির শেষ কিনারা পর্যন্ত কাজে লাগানো।"
          },
          {
            "en": "The Muyassar calls the crops varied and beneficial, and as-Sa'di notes that, with all the rest, crops were set between the trees. The picture is of an estate with three layers working at once: a ring of palms, a body of vines, and field crops in the gaps, so that it gave fruit from the trees and grain from the ground. The next verse completes the scene, each garden yielding its produce without falling short and a river made to gush between them (18:33).",
            "bn": "মুয়াসসার ফসলগুলোকে বলে নানা রকম ও উপকারী। সা'দী লক্ষ করেন, এত কিছুর পরও গাছগুলোর ফাঁকে ফসল বসানো হয়েছিল। ছবিটা এমন এক খামারের, যার তিনটি স্তর একসঙ্গে কাজ করছে। বাইরে খেজুরের বেষ্টনী, ভেতরে আঙুরলতা, ফাঁকে ফাঁকে খেতের ফসল। গাছ থেকে ফল আসে, মাটি থেকে শস্য। পরের আয়াত দৃশ্যটা পূর্ণ করে। প্রতিটি বাগান কোনো কমতি ছাড়াই ফল দিত, আর দুটির মাঝ দিয়ে একটি নহর বইয়ে দেওয়া হয়েছিল (১৮:৩৩)।"
          }
        ]
      },
      {
        "h": {
          "en": "Placed in His Hands",
          "bn": "তার হাতে তুলে দেওয়া"
        },
        "p": [
          {
            "en": "Every gift in this verse arrives with a verb whose subject is Allah: ja'alna, We made, then hafafnahuma, We bordered them, then ja'alna again, We placed. As-Sa'di's paraphrase keeps that subject: Allah made for him two gardens. Two verses later the owner tells his companion, I am greater than you in wealth (18:34), and the gift has turned into a credential. The parable's opening has already answered him. What a person holds was put there, and what was put there can be asked about.",
            "bn": "এ আয়াতের প্রতিটি দানের সঙ্গে এমন ক্রিয়া, যার কর্তা আল্লাহ। জাআলনা, আমি দিয়েছিলাম। তারপর হাফাফনাহুমা, আমি ঘিরে দিয়েছিলাম। তারপর আবার জাআলনা, আমি রেখেছিলাম। সা'দীর ব্যাখ্যাতেও কর্তা বদলায় না: আল্লাহ তার জন্য দুটি বাগান বানিয়েছিলেন। দুই আয়াত পরেই মালিক তার সঙ্গীকে বলে, সম্পদে আমি তোমার চেয়ে বেশি (১৮:৩৪)। দান তখন হয়ে গেছে বড়াইয়ের সনদ। অথচ দৃষ্টান্তের শুরুতেই তার জবাব দেওয়া হয়ে গেছে। মানুষের হাতে যা আছে, তা কেউ তুলে দিয়েছেন। আর যা তুলে দেওয়া, তার হিসাবও চাওয়া হতে পারে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. The practical lesson stays close to the occasion at-Tabari and Ibn Kathir describe, where wealth had become a reason to keep certain believers out of the room. The likeness asks a reader to hold property as a trust, to be the grateful man of as-Sa'di's reading, and to check, in any gathering, whether money is deciding who sits nearest. It does not condemn owning gardens. It warns against what owning them can lead a person to think.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। বাস্তব শিক্ষাটা তাই তাবারী ও ইবন কাসীরের বলা প্রেক্ষাপটের কাছাকাছিই থাকে। সেখানে সম্পদ হয়ে উঠেছিল কিছু মুমিনকে মজলিস থেকে দূরে রাখার অজুহাত। দৃষ্টান্তটি পাঠকের কাছে চায়, সম্পদকে আমানত হিসেবে ধরতে, সা'দীর ব্যাখ্যার সেই শোকরগুজার মানুষটি হতে। আর যে-কোনো মজলিসে নিজেকে যাচাই করতে, কে কার কাছে বসবে তা কি টাকা ঠিক করে দিচ্ছে? বাগানের মালিক হওয়াকে আয়াত দোষ দেয় না। সতর্ক করে সেই ভাবনা থেকে, মালিকানা যা মানুষের মাথায় ঢুকিয়ে দিতে পারে।"
          }
        ]
      }
    ]
  },
  "18:33": {
    "sections": [
      {
        "h": {
          "en": "Each Garden on Its Own",
          "bn": "প্রতিটি বাগান আলাদা করে"
        },
        "p": [
          {
            "en": "Kilta al-jannatayni atat ukulaha wa lam tazlim minhu shay'a, wa fajjarna khilalahuma nahara: each of the two gardens brought forth its produce and fell short of it in nothing, and We made a river gush forth between them. The previous verse described the estate, vines ringed with palms and crops between (18:32). This one tells how it performed. Its eleven Arabic words answer two questions any farmer would ask: did the land bear, and was there water enough?",
            "bn": "কিলতাল জান্নাতাইনি আতাত উকুলাহা ওয়া লাম তাজলিম মিনহু শাইআ, ওয়া ফাজ্জারনা খিলালাহুমা নাহারা: দুটো বাগানের প্রতিটিই নিজের ফল দিয়েছে, তাতে এতটুকু কমতি করেনি, আর আমি দুইয়ের মাঝখান দিয়ে একটি নহর প্রবাহিত করেছি। আগের আয়াতে বাগানের নকশা এসেছে: আঙুরলতা, চারপাশে খেজুরগাছের বেষ্টনী, মাঝে শস্যখেত (১৮:৩২)। এ আয়াত বলে, সেই বাগান ফলন দিল কেমন। আরবিতে মাত্র ১১টি শব্দ। তাতেই যেকোনো কৃষকের দুটি প্রশ্নের জবাব মেলে: জমি কি ফল দিয়েছে, আর পানি কি যথেষ্ট ছিল?"
          },
          {
            "en": "The commentators start with the first word. Al-Qurtubi glosses kilta al-jannatayni as each one of the two gardens, and al-Baghawi says the same: each of the two gave its fruit in full. At-Tabari paraphrases with a plainer word, kila al-bustanayn, both orchards, each feeding out its fruit. The point of the construction is that neither garden carried the other. Each was complete taken alone, so the owner had two harvests, not one shared between two plots.",
            "bn": "তাফসীরকারেরা শুরু করেন প্রথম শব্দ থেকে। কুরতুবী কিলতাল জান্নাতাইনের অর্থ করেন দুই বাগানের প্রত্যেকটি। বাগাভীও একই কথা বলেন: দুটোর প্রতিটি নিজের ফল পুরোপুরি দিয়েছে। তাবারী আরও সহজ শব্দে বলেন কিলাল বুস্তানাইন, দুটো বাগানই নিজ নিজ ফল খাইয়েছে। গঠনটার উদ্দেশ্য হল, এক বাগান আরেকটির ভার বয়নি। আলাদা করে ধরলেও প্রতিটি ছিল পূর্ণ। ফলে মালিক পেয়েছিল দুটি আলাদা ফসল, দুই টুকরো জমিতে ভাগ করা একটি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Singular Verb for Two",
          "bn": "দুইয়ের জন্য একবচন ক্রিয়া"
        },
        "p": [
          {
            "en": "Two gardens, yet the verb is atat, she brought forth, not the dual atata. Al-Qurtubi notices it at once: the gardens gave their produce in full, and that is why the verse did not say atata. At-Tabari explains the agreement: kilta has no singular of its own, its root is kull, and when kilta, kila or kull is joined to a definite noun, the verb after it may be singular or plural. He cites a rajaz line in which a poet even says kilt for kilta, using the shortened word with a dual sense.",
            "bn": "বাগান দুটি, অথচ ক্রিয়া আতাত, একবচন। দ্বিবচন আতাতা নয়। কুরতুবী সঙ্গে সঙ্গে বিষয়টা ধরেন: বাগান দুটি ফল দিয়েছে পুরোপুরি, এ জন্যই আয়াত আতাতা বলেনি। তাবারী এই মিলের ব্যাখ্যা দেন। কিলতা শব্দের নিজস্ব কোনো একবচন রূপ নেই, এর মূল কুল্ল। কিলতা, কিলা বা কুল্ল কোনো নির্দিষ্ট বিশেষ্যের সঙ্গে জুড়লে পরের ক্রিয়া একবচনেও আসতে পারে, বহুবচনেও। তিনি রজয ছন্দের একটি পঙক্তি আনেন, যেখানে কবি কিলতার বদলে ছোট করে কিলত বলেছেন, অর্থ রেখেছেন দ্বিবচনের।"
          },
          {
            "en": "Al-Qurtubi turns this into a recorded disagreement among the grammarians. The people of Basra held that kila and kilta are singular in form, like kull, though made to point to two, much as nahnu is one word that points to two or more; so the verse gives a singular verb. Al-Farra' held that they are true duals, taken from kull with the lam lightened and an alif added for the dual, and he used the same rajaz line as evidence. Al-Qurtubi reports that the Basrans judged this weak.",
            "bn": "কুরতুবী এখানে ব্যাকরণবিদদের একটি মতভেদ লিপিবদ্ধ করেন। বসরার আলেমদের মতে কিলা ও কিলতা রূপে একবচন, যেমন কুল্ল, যদিও তাদের কাজ দুইকে বোঝানো। যেমন নাহনু একটি শব্দ, অথচ বোঝায় দুই বা তার বেশি। তাই আয়াতে ক্রিয়া একবচন। অন্যদিকে ফাররা বলেন, শব্দ দুটি আসল দ্বিবচন। কুল্ল থেকে নেওয়া, লাম হালকা করে দ্বিবচনের আলিফ যোগ করা হয়েছে। প্রমাণ হিসেবে তিনিও সেই রজয পঙক্তিই আনেন। কুরতুবী জানান, বসরার আলেমরা এ মতকে দুর্বল মনে করতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ukul, the Yield Itself",
          "bn": "উকুল, খোদ ফলন"
        },
        "p": [
          {
            "en": "Atat ukulaha: it brought forth its ukul. Al-Qurtubi defines the word: ukul, with a damma on the hamza, is the fruit of palms and trees, and everything eaten is ukul. He points to its use elsewhere in the Qur'an, ukuluha da'im, its fruit is lasting (13:35), said of Paradise. Ibn Kathir's gloss is the shortest: it put out its fruit. The Muyassar says each of the two orchards bore its fruit. Al-Baghawi reads the verb as a'tat, it gave, and the object as its fruit, complete.",
            "bn": "আতাত উকুলাহা: সে তার উকুল দিয়েছে। কুরতুবী শব্দটির সংজ্ঞা দেন: হামযায় পেশ দিয়ে উকুল মানে খেজুরগাছ ও অন্যান্য গাছের ফল। যা কিছু খাওয়া হয়, সবই উকুল। তিনি কুরআনের আরেক জায়গার প্রয়োগ দেখান, উকুলুহা দাইম, তার ফল চিরস্থায়ী (১৩:৩৫), যা জান্নাতের বর্ণনা। ইবন কাসীরের ব্যাখ্যা সবচেয়ে ছোট: সে তার ফল বের করেছে। মুয়াসসার বলে, দুই বাগানের প্রতিটি নিজের ফল দিয়েছে। বাগাভী ক্রিয়াটির অর্থ করেন আতাত মানে দিল, আর তার কর্ম পূর্ণ ফল।"
          },
          {
            "en": "At-Tabari widens what counts as yield. Each orchard, he writes, fed out its fruit and what it held of plantings: the palms, the vines and the kinds of crops. So the ukul here is the whole estate's produce, dates from the ring of palms, grapes from the vines and grain from the fields between. As-Sa'di goes further, saying the gardens gave their fruit and their crops di'fayn, doubled, multiplied. Either way, the estate returned more than any owner could reasonably ask of it.",
            "bn": "ফলন বলতে কী বোঝায়, তাবারী তার পরিধি বাড়িয়ে দেন। তিনি লেখেন, প্রতিটি বাগান নিজের ফল খাইয়েছে, আর তাতে যত গাছপালা ছিল সেগুলোরও: খেজুর, আঙুর আর নানা জাতের শস্য। তাই এখানে উকুল মানে গোটা বাগানের উৎপাদন। চারপাশের খেজুরগাছ থেকে খেজুর, লতা থেকে আঙুর, মাঝের খেত থেকে শস্য। সা'দী আরও এগিয়ে বলেন, বাগান দুটি তাদের ফল ও ফসল দিয়েছে দ্বিগুণ করে, বহুগুণ বাড়িয়ে। যেভাবেই পড়ি, কোনো মালিক ন্যায্যভাবে যতটা আশা করতে পারে, তার চেয়ে বেশিই ফিরিয়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wronging Here Means Withholding",
          "bn": "জুলুম মানে এখানে কম দেওয়া"
        },
        "p": [
          {
            "en": "Wa lam tazlim minhu shay'a: literally, and it did not wrong of it anything. Every commentator fetched here reads the verb the same way. At-Tabari: it did not diminish the produce at all, but gave it whole and complete. Ibn Kathir, al-Qurtubi, al-Baghawi and the Muyassar all give lam tanqus, it did not reduce. As-Sa'di sharpens it: it did not reduce its yield by the slightest thing. There is no disagreement to report on this phrase. The interest lies in why the Qur'an chose this verb.",
            "bn": "ওয়া লাম তাজলিম মিনহু শাইআ: শাব্দিক অর্থে, আর সে তা থেকে কোনো কিছুতে জুলুম করেনি। এখানে যত তাফসীর দেখা হয়েছে, সবাই ক্রিয়াটি একইভাবে পড়েন। তাবারী বলেন, ফলনের কিছুই কমায়নি, বরং পুরো ও পূর্ণাঙ্গ দিয়েছে। ইবন কাসীর, কুরতুবী, বাগাভী আর মুয়াসসার সবাই বলেন লাম তানকুস, কমায়নি। সা'দী কথাটা আরও ধারালো করেন: ফলন থেকে সামান্যতম কিছুও কমায়নি। এই অংশে বর্ণনা করার মতো কোনো মতভেদ নেই। প্রশ্নটা অন্যখানে: কুরআন ঠিক এই ক্রিয়াটিই বেছে নিল কেন?"
          },
          {
            "en": "At-Tabari supplies the usage behind it. Arabs say zalama fulanun fulanan haqqahu, so-and-so wronged someone of his due, when he short-changed him and cut it down. He quotes a poet complaining that someone had wronged him of his property and twisted his hand. He then gives the early reading with its chain, through Bishr, Yazid and Sa'id, from Qatada: lam tazlim minhu shay'a means it did not diminish any of it. Zulm, in this sense, is withholding part of what is owed.",
            "bn": "এর পেছনের আরবি প্রয়োগ দেখান তাবারী। আরবরা বলে, জালামা ফুলানুন ফুলানান হাক্কাহু, অমুক অমুকের হকে জুলুম করেছে। অর্থাৎ তাকে পাওনা থেকে কম দিয়েছে, কেটে ছোট করেছে। তিনি এক কবির পঙক্তি আনেন, যে অভিযোগ করছে কেউ তার সম্পদে জুলুম করেছে, তার হাত মুচড়ে দিয়েছে। তারপর সনদসহ পূর্বসূরিদের ব্যাখ্যা দেন, বিশর, ইয়াযীদ ও সাঈদের সূত্রে কাতাদা থেকে: লাম তাজলিম মিনহু শাইআ মানে তা থেকে কিছুই কমায়নি। এই অর্থে জুলুম মানে পাওনার একটা অংশ আটকে রাখা।"
          },
          {
            "en": "Read that way, the verse speaks of the gardens almost as parties to an agreement. The land owed its owner a harvest, and it paid in full, without holding any part back. A farmer knows how rare that is: no frost on the blossom, no pest in the vines. As-Sa'di names it: no blight and no deficiency touched the two gardens. The gift had no gap in it anywhere.",
            "bn": "এভাবে পড়লে মনে হয়, আয়াতটি বাগান দুটির কথা বলছে প্রায় চুক্তির এক পক্ষের মতো। জমির কাছে মালিকের পাওনা ছিল ফসল, আর জমি তা পুরোটা শোধ করেছে, কিছুই আটকে রাখেনি। কৃষক জানেন এটা কত বিরল: ফুলে তুষার পড়েনি, লতায় পোকা ধরেনি। সা'দী কথাটা স্পষ্ট বলেন: বাগান দুটিকে কোনো আপদ বা ঘাটতি স্পর্শ করেনি। দানটির কোথাও কোনো ফাঁক ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Split Open Between Them",
          "bn": "দুই বাগানের মাঝে চিরে দেওয়া"
        },
        "p": [
          {
            "en": "Wa fajjarna khilalahuma nahara: and We made a river burst forth between them. At-Tabari glosses fajjarna as sayyalna, We made flow, and places it between the two orchards and between their trees. Al-Qurtubi has We made run and We split, through the middle of the two gardens, with a river. Al-Baghawi likewise: We split and brought out a river in their midst. The Muyassar adds its purpose, to water them with ease. The gift that answers the second question, water, is placed inside the estate, not at a distance.",
            "bn": "ওয়া ফাজ্জারনা খিলালাহুমা নাহারা: আর আমি দুইয়ের মাঝ দিয়ে একটি নহর ফুটিয়ে বইয়ে দিয়েছি। তাবারী ফাজ্জারনার অর্থ করেন সাইয়্যালনা, আমি প্রবাহিত করেছি। তাঁর মতে নহরটি দুই বাগানের মাঝে এবং তাদের গাছের ফাঁকে ফাঁকে। কুরতুবী বলেন, আমি দুই বাগানের ঠিক মাঝখান দিয়ে নহর চালিয়েছি, জমি চিরে দিয়েছি। বাগাভীও তাই: আমি তাদের মাঝখানে চিরে নহর বের করেছি। মুয়াসসার এর উদ্দেশ্যও বলে দেয়, যাতে সহজে সেচ দেওয়া যায়। দ্বিতীয় প্রশ্ন ছিল পানি নিয়ে। তার জবাব রাখা হয়েছে বাগানের ভেতরেই, দূরে কোথাও নয়।"
          },
          {
            "en": "The form of the verb drew comment. Al-Baghawi records that the general body of readers recite fajjarna with the jim doubled, and that Ya'qub read it light, fajarna. At-Tabari explains the doubled form: the bursting covers the whole length of the river, because the water swells and part of it pushes the rest along. The river is not a spring that wells up at a single point. It is split open and pushed through the estate end to end.",
            "bn": "ক্রিয়ার রূপটা নিয়েও আলোচনা হয়েছে। বাগাভী জানান, অধিকাংশ কারী ফাজ্জারনা পড়েন জীমে তাশদীদ দিয়ে, আর ইয়াকূব পড়েছেন হালকা করে, ফাজারনা। তাশদীদওয়ালা রূপের ব্যাখ্যা দেন তাবারী। তাঁর মতে ফেটে বেরোনোটা ঘটে নহরের পুরো দৈর্ঘ্য জুড়ে, কারণ পানি ফুলে ওঠে আর তার এক অংশ বাকি অংশকে ঠেলে নিয়ে যায়। নহরটা এমন ঝরনা নয় যা এক জায়গায় উথলে ওঠে। জমি চিরে তাকে বাগানের এক মাথা থেকে আরেক মাথা পর্যন্ত চালিয়ে দেওয়া হয়েছে।"
          },
          {
            "en": "The commentators differ slightly on the number. The verse says nahar, a single river. Ibn Kathir paraphrases with the plural: rivers breaking through the gardens here and there. As-Sa'di also speaks of rivers along their sides, flowing, many and abundant. The Muyassar, al-Qurtubi and al-Baghawi keep to a single river, set between the two or through their middle. The two pictures need not clash. One reads the word as a channel in the centre; the other reads it as water reaching every corner of both gardens.",
            "bn": "নহরের সংখ্যা নিয়ে তাফসীরকারদের মধ্যে সামান্য পার্থক্য আছে। আয়াতে আছে নাহার, একটি নহর। ইবন কাসীর ব্যাখ্যা করেন বহুবচনে: নহরগুলো বাগানের এদিক-ওদিক চিরে বয়ে যাচ্ছে। সা'দীও বলেন বাগানের পাশ দিয়ে বয়ে চলা অনেক নহরের কথা, প্রচুর পানিতে ভরা। মুয়াসসার, কুরতুবী আর বাগাভী থাকেন একটি নহরেই, যা দুই বাগানের মাঝে বা ঠিক মাঝখান দিয়ে বয়ে যায়। দুই ছবির মধ্যে বিরোধ থাকার দরকার নেই। একদল শব্দটাকে পড়েন মাঝখানের একটি ধারা হিসেবে। অন্যরা পড়েন এমন পানি হিসেবে, যা দুই বাগানের প্রতিটি কোণে পৌঁছে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Left to Ask",
          "bn": "জিজ্ঞেস করার আর কিছু নেই"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as the answer to a reader's unspoken questions. Once the gardens have been described, he says, nothing remains but to ask: how is the fruit of these two gardens, and do they have water enough for them? So Allah told us that each gave its fruit, that it fell short in nothing, and that, with all this, rivers ran along their sides. Then, on wa kana lahu thamar in the next verse, he adds that the gardens had come to full fruit and their trees hung heavy.",
            "bn": "সা'দী আয়াতটিকে পড়েন পাঠকের মনের না-বলা প্রশ্নের জবাব হিসেবে। তিনি বলেন, বাগানের বর্ণনা শেষ হওয়ার পর শুধু এটুকু জিজ্ঞেস করাই বাকি থাকে: এই দুই বাগানের ফল কেমন? আর তাদের জন্য যথেষ্ট পানি আছে কি? তাই আল্লাহ জানিয়ে দিলেন, প্রতিটি বাগান নিজের ফল দিয়েছে, কিছুতেই কমতি করেনি, তার উপর পাশ দিয়ে নহরও বয়ে চলেছে। তারপর পরের আয়াতের ওয়া কানা লাহু সামার প্রসঙ্গে তিনি যোগ করেন, বাগান দুটির ফল পূর্ণ হয়ে গিয়েছিল আর গাছগুলো ফলের ভারে নুয়ে পড়েছিল।"
          },
          {
            "en": "Then comes the sentence that turns the description into a warning. This, as-Sa'di writes, is the utmost limit of the world's adornment in tillage, and that is why the man was deluded by the two gardens, swaggered and boasted, and forgot his Hereafter. The perfection of the gift is not a detail on the way to the story. In his reading it is the cause of the man's fall. Because nothing was lacking, he began to think nothing could be taken away.",
            "bn": "এরপর আসে সেই বাক্য, যা বর্ণনাকে সতর্কবার্তায় পরিণত করে। সা'দী লেখেন, চাষাবাদে দুনিয়ার শোভার এটাই চূড়ান্ত সীমা। আর এ জন্যই লোকটি বাগান দুটি নিয়ে ধোঁকায় পড়ল, অহংকার আর বড়াই করল, নিজের আখিরাত ভুলে গেল। তাঁর পাঠে নিয়ামতের পূর্ণতা কাহিনির পথে কোনো ছোট খুঁটিনাটি নয়। এটাই লোকটির পতনের কারণ। কোনো কিছুর কমতি ছিল না বলেই সে ভাবতে শুরু করল, কিছুই কেড়ে নেওয়া যাবে না।"
          },
          {
            "en": "Ibn Kathir, in the English abridgement covering 18:32 to 18:36, draws the same line from the other end. When the man says he does not think this will ever perish (18:35), Ibn Kathir explains that he was deceived by what he saw: the plants, the fruit, the trees and the rivers flowing through the different parts of his gardens. He thought it could never end. Every item in that list comes from 18:32 and 18:33. The verse that perfects the gift also supplies the inventory of his delusion.",
            "bn": "১৮:৩২ থেকে ১৮:৩৬ নিয়ে ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে তিনি একই রেখা টানেন উল্টো দিক থেকে। লোকটি যখন বলে, আমি মনে করি না এ কখনো ধ্বংস হবে (১৮:৩৫), ইবন কাসীর ব্যাখ্যা করেন, সে নিজের চোখে যা দেখছিল তাতেই প্রতারিত হয়েছিল: গাছপালা, ফল, বৃক্ষ আর বাগানের নানা অংশে বয়ে চলা নহর। সে ভেবেছিল এর কোনো শেষ নেই। তালিকার প্রতিটি জিনিস এসেছে ১৮:৩২ ও ১৮:৩৩ থেকে। যে আয়াত নিয়ামতকে পূর্ণ করে, সেটিই তার ধোঁকার ফর্দও জোগায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Garden Kept Faith",
          "bn": "বাগান তার কথা রেখেছিল"
        },
        "p": [
          {
            "en": "A reader of the Arabic will notice the root z-l-m twice in three verses. Here the garden lam tazlim, did not wrong its owner of anything. Two verses on, the owner enters his garden wa huwa zalimun li-nafsihi, while he was wronging himself (18:35). None of the commentaries fetched for this verse draws the link, so it is offered only as a reading of the text. The land paid its owner his due in full. The owner, standing in the middle of that full payment, failed to pay what he owed.",
            "bn": "আরবি যিনি পড়েন, তিনি খেয়াল করবেন তিনটি আয়াতের মধ্যে জ-ল-ম ধাতু এসেছে দুবার। এখানে বাগান লাম তাজলিম, মালিকের প্রতি কিছুতেই জুলুম করেনি। দুই আয়াত পরে মালিক নিজের বাগানে ঢোকে ওয়া হুয়া জালিমুন লিনাফসিহী, নিজের উপর জুলুম করা অবস্থায় (১৮:৩৫)। এই আয়াতের জন্য যত তাফসীর দেখা হয়েছে, কোনোটিই এ যোগসূত্র টানেনি। তাই কথাটা এখানে রাখা হল কেবল আয়াতের পাঠ থেকে একটা পর্যবেক্ষণ হিসেবে। জমি মালিককে তার পাওনা পুরোটাই দিয়েছে। আর সেই পূর্ণ প্রাপ্তির মাঝখানে দাঁড়িয়ে মালিক নিজের দেনা শোধ করতে পারেনি।"
          },
          {
            "en": "Ibn Kathir's gloss on 18:36 shows what that unpaid debt looked like. The man said that even if he were returned to his Lord he would find something better, reasoning, in Ibn Kathir's words, that if he were not dear to Allah, Allah would not have given him all this. A complete harvest had become, in his mind, a certificate of standing. The verse gives the harvest with the verb fajjarna, We made it gush, keeping Allah as the doer. The man kept the harvest and dropped the subject of the verb.",
            "bn": "লোকটির সেই অপরিশোধিত দেনার চেহারা দেখা যায় ১৮:৩৬ আয়াতের উপর ইবন কাসীরের ব্যাখ্যায়। লোকটি বলেছিল, রবের কাছে ফিরিয়ে নেওয়া হলেও সে এর চেয়ে ভালো কিছুই পাবে। ইবন কাসীরের ভাষায় তার যুক্তি ছিল: আমি যদি আল্লাহর প্রিয় না হতাম, তিনি আমাকে এত কিছু দিতেন না। ভরা ফসল তার মনে হয়ে উঠল মর্যাদার সনদ। আয়াত ফসলের কথা বলে ফাজ্জারনা ক্রিয়া দিয়ে, আমি বইয়ে দিয়েছি, যেখানে কর্তা আল্লাহ। লোকটি ফসলটা রেখে দিল, আর ক্রিয়ার কর্তাকে বাদ দিল।"
          },
          {
            "en": "The parable then takes back exactly what this verse gave. The believing companion warns that the water may sink into the ground beyond reach (18:41), the river of 18:33 reversed; the article on 18:40 traces that warning. In 18:42 the fruit is encompassed and the garden lies fallen on its trellises, the yield of this verse undone. Here it is enough to see that the river and the harvest are described in full, and that the loss is measured against them.",
            "bn": "এরপর দৃষ্টান্তটি ঠিক সেটাই ফিরিয়ে নেয়, যা এ আয়াত দিয়েছিল। মুমিন সাথী সতর্ক করে, পানি মাটির এত গভীরে নেমে যেতে পারে যে আর নাগাল পাওয়া যাবে না (১৮:৪১)। এ যেন ১৮:৩৩-এর নহরের উল্টো ছবি। ১৮:৪০ আয়াতের প্রবন্ধে সেই সতর্কবাণীর আলোচনা আছে। ১৮:৪২ আয়াতে ফল ঘেরাও হয়ে যায়, বাগান মাচাসহ মুখ থুবড়ে পড়ে, আর এ আয়াতের ফলন মুছে যায়। এখানে এটুকু দেখাই যথেষ্ট: নহর আর ফসলের পুরো বিবরণ এখানেই দেওয়া হয়েছে, আর পরের ক্ষতি মাপা হয় সেই বিবরণের মাপেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Harvest Without a Verdict",
          "bn": "রায়বিহীন এক ফসল"
        },
        "p": [
          {
            "en": "Who the two men were, and whether they ever lived, is taken up at 18:32. Al-Qurtubi, on that verse, relays named pairs, among them al-Kalbi's two brothers of Makhzum and two Israelite brothers, without confirming any; he records al-Mawardi's view that the story is a likeness for this community rather than a report of past events, and answers that the context points the other way. As-Sa'di holds that knowing who they were brings no benefit. The disagreement stays open, and nothing in 18:33 settles it.",
            "bn": "দুই ব্যক্তি কারা ছিল, আদৌ তারা ছিল কি না, এ আলোচনা ১৮:৩২ আয়াতের। কুরতুবী সেই আয়াতে কয়েক জোড়া নাম বর্ণনা করেন, যেমন কালবীর বর্ণিত মাখযূম গোত্রের দুই ভাই আর বনী ইসরাঈলের দুই ভাই। কোনোটিকেই তিনি নিশ্চিত করেন না। তিনি মাওয়ারদীর এ মতও উল্লেখ করেন যে কাহিনিটি এই উম্মতের জন্য একটি দৃষ্টান্ত মাত্র, অতীতের কোনো ঘটনার খবর নয়। জবাবে বলেন, আয়াতের প্রসঙ্গ এর বিপরীত দিকে ইঙ্গিত করে। সা'দীর মতে তারা কে ছিল তা জেনে কোনো লাভ নেই। মতভেদটা খোলাই থাকে, আর ১৮:৩৩ এর কোনো মীমাংসা করে না।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. This needs saying plainly too: the verse describes what the text describes, a man in a parable whose gardens lacked nothing and who forgot their Giver. It licenses nothing against any living person, family or community, and gives no one leave to read a neighbour's full harvest as pride or a poor season as punishment. Wealth is not condemned here. The two gardens are a gift, and the verse praises them before anything goes wrong.",
            "bn": "এই আয়াতের জন্য যত তাফসীর দেখা হয়েছে, কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। এ কথাটাও সোজাসুজি বলা দরকার: আয়াতটি কেবল তা-ই বর্ণনা করে যা তাতে আছে। এক দৃষ্টান্তের একজন মানুষ, যার বাগানে কিছুরই অভাব ছিল না, অথচ সে দাতাকে ভুলে গিয়েছিল। জীবিত কোনো মানুষ, পরিবার বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশীর ভরা ফসলকে অহংকার, কিংবা খারাপ মৌসুমকে শাস্তি বলে রায় দেওয়ার সুযোগও কাউকে দেয় না। এখানে সম্পদের নিন্দা নেই। বাগান দুটি নিয়ামত, আর কিছু বিগড়ানোর আগে আয়াত সেগুলোর প্রশংসাই করে।"
          },
          {
            "en": "The mirror turns on the reader instead. Most people have some part of life that, for a season, gives its fruit and falls short in nothing: a sound body, a steady wage, a household at peace. The verse asks of that part: who made this river run through it? As-Sa'di's warning is that the fullest gifts are the most dangerous to a forgetful heart. The remedy the parable offers comes in 18:39, in the words the owner never said at his garden gate.",
            "bn": "আয়নাটা বরং ঘোরে পাঠকের দিকে। প্রায় সবার জীবনেই কোনো একটা দিক থাকে, যা কিছুদিনের জন্য পুরো ফল দেয়, কিছুতেই কমতি করে না: সুস্থ শরীর, নিয়মিত রোজগার, শান্তিতে থাকা সংসার। আয়াতটি সে দিক নিয়ে প্রশ্ন তোলে: এর ভেতর দিয়ে এই নহর কে বইয়ে দিয়েছেন? সা'দীর সতর্কবাণী হল, যে অন্তর ভুলে যায় তার জন্য সবচেয়ে পূর্ণ নিয়ামতই সবচেয়ে বিপজ্জনক। দৃষ্টান্তটি যে প্রতিকার দেয়, তা আসে ১৮:৩৯ আয়াতে, সেই কথায় যা মালিক বাগানের দরজায় কখনো বলেনি।"
          }
        ]
      }
    ]
  },
  "18:35": {
    "sections": [
      {
        "h": {
          "en": "Through the Gate, Already Wronged",
          "bn": "ঢোকার মুহূর্তেই জুলুম"
        },
        "p": [
          {
            "en": "Wa dakhala jannatahu wa huwa zalimun li-nafsihi: and he entered his garden while wronging himself. The verse follows straight on from the boast of 18:34, where the owner told his companion that he had more wealth and mightier men. Who the two men were, and why the parable was struck, is taken up at 18:32. Here the scene moves from talk to a walk. At-Tabari names the subject plainly, this man to whom We gave two gardens of grapevines, and glosses the garden as his bustan, his orchard.",
            "bn": "ওয়া দাখালা জান্নাতাহু ওয়া হুয়া যালিমুল লিনাফসিহী: আর সে নিজের উপর জুলুম করা অবস্থায় তার বাগানে ঢুকল। আয়াতটি এসেছে ১৮:৩৪-এর বড়াইয়ের ঠিক পরে। সেখানে মালিক তার সঙ্গীকে বলেছিল, ধনে সে বেশি, লোকবলেও বেশি শক্তিশালী। দুজন কারা ছিল, আর দৃষ্টান্তটি কেন দেওয়া হল, সে আলোচনা ১৮:৩২-এ। এখানে দৃশ্য কথা থেকে হাঁটায় গিয়ে পৌঁছায়। তাবারী কর্তাকে সোজাসুজি চিনিয়ে দেন: যাকে আমি আঙুরের দুটি বাগান দিয়েছিলাম, এই সেই লোক। আর বাগান শব্দের অর্থ দেন বুস্তান, অর্থাৎ ফলের বাগান।"
          },
          {
            "en": "The Muyassar says the same with another word, hadiqa, a walled garden. One detail deserves notice. In 18:32 and 18:33 there are two gardens, jannatayn, and here the noun is singular: jannatahu, his garden. None of the commentaries fetched for this verse remarks on the change, so this article offers no reason for it. The owner went into what was his, and what he said there is the real subject.",
            "bn": "মুয়াসসার একই কথা বলে অন্য শব্দে: হাদীকা, ঘেরা বাগান। একটা খুঁটিনাটি চোখে পড়ার মতো। ১৮:৩২ ও ১৮:৩৩ আয়াতে বাগান দুটি, জান্নাতাইন। আর এখানে শব্দটি একবচন: জান্নাতাহু, তার বাগান। এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এই বদল নিয়ে কিছু বলে না। তাই এ লেখাও এর কোনো কারণ দাঁড় করাবে না। মালিক নিজের সম্পত্তির ভেতরে ঢুকেছিল, আর সেখানে সে কী বলল, আয়াতের আসল বিষয় সেটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Led Round by the Hand",
          "bn": "হাত ধরে ঘুরিয়ে দেখানো"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his comment on dakhala jannatahu with a report he introduces as qila, it is said: the owner took his believing brother by the hand, walking him round inside it and showing it to him. Al-Baghawi gives the same picture as his own gloss: the disbeliever took his Muslim brother by the hand, went round the garden with him and showed him its fruits. Neither names a source, and al-Qurtubi's qila marks it as a report rather than something the verse itself states.",
            "bn": "দাখালা জান্নাতাহু-র আলোচনা কুরতুবী শুরু করেন একটি বর্ণনা দিয়ে, আর সেটির আগে বসান 'কীলা', অর্থাৎ বলা হয়। বর্ণনাটি এই: মালিক তার মুমিন ভাইয়ের হাত ধরে বাগানের ভেতরে ঘুরিয়ে ঘুরিয়ে তাকে সব দেখাচ্ছিল। বাগাভী একই ছবি দেন নিজের ব্যাখ্যা হিসেবে। কাফির লোকটি তার মুসলিম ভাইয়ের হাত ধরে বাগানে ঘুরল আর তাকে ফলগুলো দেখাল। খুঁটিনাটিটা কোথা থেকে এল, দুজনের কেউই তা বলেননি। আর কুরতুবীর 'কীলা' শব্দটি জানিয়ে দেয়, এটা একটা বর্ণনা, আয়াত নিজে এ কথা বলেনি।"
          },
          {
            "en": "If the detail holds, the walk was itself part of the boast: he had just claimed more wealth, and now he showed it row by row. The verse records one line from that walk, and it concerns time, not fruit. His companion's answer begins at 18:37 and is treated there, but one phrase of it reaches straight back to this moment. In 18:39 he asks why, when you entered your garden, dakhalta jannataka, you did not say ma sha' Allah. The Qur'an sets two possible sentences at one gate. This verse lets us hear the one he chose.",
            "bn": "বর্ণনাটি ঠিক হলে হাঁটাটাই ছিল বড়াইয়ের অংশ। একটু আগে সে দাবি করেছে তার ধন বেশি, এখন সারি ধরে ধরে তা দেখিয়ে দিচ্ছে। সেই ঘোরাঘুরি থেকে আয়াত মাত্র একটি বাক্য তুলে রেখেছে, আর সেটা ফল নিয়ে নয়, সময় নিয়ে। সঙ্গীর জবাব শুরু হয় ১৮:৩৭-এ, আলোচনাও সেখানে। তবে সেই জবাবের একটি কথা সোজা এই মুহূর্তে ফিরে আসে। ১৮:৩৯-এ সঙ্গী জিজ্ঞেস করে: দাখালতা জান্নাতাকা, যখন তুমি তোমার বাগানে ঢুকলে, তখন কেন মা শা আল্লাহ বললে না? একই দরজায় দাঁড়িয়ে দুটি বাক্য বলা যেত। কোনটা সে বেছে নিল, এ আয়াত আমাদের তা শোনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Injury Turned Inward",
          "bn": "আঘাতটা নিজের দিকেই"
        },
        "p": [
          {
            "en": "What was his wrong? The commentators largely agree. At-Tabari: his wronging himself was his disbelief in the resurrection, his doubt that the Hour would come, and his forgetting the return to Allah, and by that he made Allah's displeasure and painful punishment due upon himself. The Muyassar names the same two things, disbelief in the resurrection and doubt about the Hour. Al-Baghawi says only: by his kufr. Ibn Kathir widens the list: his disbelief, his rebellion, his arrogance, his high-handedness and his denial of the Return.",
            "bn": "তার জুলুমটা কী ছিল? তাফসীরকারেরা প্রায় এক সুরে উত্তর দেন। তাবারীর ভাষায়, নিজের উপর তার জুলুম হল পুনরুত্থানে অবিশ্বাস, কিয়ামত আসবে কি না তা নিয়ে সন্দেহ, আর আল্লাহর কাছে ফিরে যাওয়ার কথা ভুলে থাকা। এর দ্বারা সে নিজের উপর আল্লাহর অসন্তুষ্টি ও যন্ত্রণাদায়ক শাস্তি অবধারিত করে নিল। মুয়াসসারও একই দুটি কথা বলে: পুনরুত্থানে অবিশ্বাস আর কিয়ামত নিয়ে সন্দেহ। বাগাভী শুধু বলেন, তার কুফরের কারণে। ইবন কাসীর তালিকাটা বড় করেন: তার কুফর, অবাধ্যতা, অহংকার, দাপট আর আখিরাতে ফেরাকে অস্বীকার।"
          },
          {
            "en": "Al-Qurtubi also says the wrong was his kufr, and then gives a sentence that explains the phrase li-nafsihi, to himself: whoever brings himself into the Fire by his kufr is wronging himself. The man thought he had won the conversation. The verse calls him the loser before he says a word, and names the one who carries the loss. On this reading his thought did not harm the garden, and it did not harm his companion. The one it injured was the man himself.",
            "bn": "কুরতুবীও বলেন, জুলুমটা ছিল তার কুফর। তারপর এমন একটি বাক্য যোগ করেন, যাতে লিনাফসিহী, নিজের উপর, কথাটার মানে খুলে যায়: যে নিজের কুফরের দ্বারা নিজেকে আগুনে ঢোকায়, সে নিজের উপরই জুলুম করে। লোকটা ভেবেছিল তর্কে সে জিতে গেছে। অথচ মুখ খোলার আগেই আয়াত তাকে হেরে যাওয়া মানুষ বলে চিনিয়ে দেয়, আর ক্ষতিটা কার ঘাড়ে পড়ছে তাও বলে দেয়। এই পাঠ অনুযায়ী তার ধারণায় বাগানের কোনো ক্ষতি হয়নি, সঙ্গীরও না। ক্ষতি হয়েছে কেবল তার নিজের।"
          },
          {
            "en": "These readings do not compete. At-Tabari and the Muyassar fix on what he believed about the Hour, al-Baghawi on unbelief as a whole, Ibn Kathir on the temper that went with it. All of them place the wrong in the man's heart and on his tongue, not in the orchard. Nothing here faults the vines or the river. The gardens were given by Allah, as 18:32 says in its own words: We made for one of them two gardens.",
            "bn": "এই ব্যাখ্যাগুলোর মধ্যে কোনো বিরোধ নেই। তাবারী আর মুয়াসসারের নজর কিয়ামত নিয়ে তার বিশ্বাসের দিকে। বাগাভীর নজর সামগ্রিক কুফরের দিকে, আর ইবন কাসীরের নজর সেই কুফরের সঙ্গে আসা মেজাজের দিকে। সবাই দোষটা খুঁজে পান লোকটার অন্তরে আর জবানে, বাগানে নয়। আঙুরলতা বা নহরের কোনো দোষ এখানে ধরা হয়নি। বাগান দুটি আল্লাহরই দেওয়া। ১৮:৩২ নিজেই বলে: তাদের একজনকে আমি দিয়েছিলাম দুটি বাগান।"
          }
        ]
      },
      {
        "h": {
          "en": "A State, Not a Sequel",
          "bn": "পরের ঘটনা নয়, তখনকার অবস্থা"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a point of grammar: wa huwa zalimun li-nafsihi is a clause standing in the position of a hal, a circumstantial clause. It describes the man's condition at the moment he entered, not something he became afterwards. The verse does not say he went in and then wronged himself; he went in already in that state, and the sentence he spoke inside came out of it.",
            "bn": "কুরতুবী একটা ব্যাকরণগত কথা যোগ করেন। ওয়া হুয়া যালিমুল লিনাফসিহী বাক্যাংশটি হাল-এর জায়গায় বসেছে, অর্থাৎ অবস্থা বোঝানো বাক্য। ঢোকার মুহূর্তে লোকটা কেমন ছিল, তা এতে বলা হচ্ছে। পরে সে কী হয়ে গেল, তা নয়। আয়াত বলছে না যে সে ঢুকল, তারপর নিজের উপর জুলুম করল। সে ঢুকেছিলই ওই অবস্থায়, আর ভেতরে গিয়ে যে কথা বলল, তা সেই অবস্থা থেকেই বেরিয়ে এসেছে।"
          },
          {
            "en": "As-Sa'di builds a larger argument on the same placement. Reading 18:34 to 18:36 together, he says the man's later claim, that he would find something better with his Lord, can only be one of two things. Either he knew the reality of the matter and spoke in mockery and ridicule, which would add kufr to his kufr. Or this truly was what he thought, and then he was among the most ignorant of people and the poorest in understanding.",
            "bn": "একই জায়গা থেকে সা'দী আরও বড় একটা যুক্তি দাঁড় করান। ১৮:৩৪ থেকে ১৮:৩৬ পর্যন্ত একসঙ্গে পড়ে তিনি বলেন, রবের কাছে গেলে এর চেয়ে ভালো কিছু পাবে, লোকটার এই পরের দাবির দুটি ছাড়া আর কোনো অর্থ হতে পারে না। হয় সে আসল ব্যাপারটা জানত, আর ঠাট্টা-বিদ্রূপ করে কথাটা বলেছে। তাহলে তার কুফরের উপর আরও কুফর যোগ হল। নয়তো সত্যিই সে এমনটা ভাবত। তাহলে সে মানুষের মধ্যে সবচেয়ে অজ্ঞদের একজন, বুদ্ধিতে সবচেয়ে দেউলিয়া।"
          },
          {
            "en": "Which was it? As-Sa'di says the apparent sense, al-zahir, is that he knew and spoke in mockery. His evidence is this verse: that his description as a wrongdoer is fixed at the moment of entering, the moment from which those words came, shows his defiance and stubbornness. That is as-Sa'di's inference from the wording. The others fetched here describe a man deceived and doubting, and do not take up the question. Both pictures stand in the commentaries, and the verse is not made to choose between them here.",
            "bn": "তাহলে কোনটা? সা'দী বলেন, বাহ্যিক অর্থ, আয-যাহির, হল সে জানত, আর বিদ্রূপ করেই বলেছে। প্রমাণ হিসেবে তিনি এই আয়াতটাই আনেন। ঢোকার মুহূর্তেই তাকে জালিম বলা হয়েছে, আর সেই মুহূর্ত থেকেই কথাগুলো বেরিয়েছে। এতে তার ঔদ্ধত্য আর জেদ ধরা পড়ে। এটা আয়াতের শব্দ থেকে সা'দীর নিজের সিদ্ধান্ত। এখানে আনা বাকি তাফসীরগুলো লোকটাকে দেখায় প্রতারিত আর সন্দেহগ্রস্ত হিসেবে, প্রশ্নটা তারা তোলেনইনি। দুটো ছবিই তাফসীরে আছে, আর এ লেখা কোনো একটাকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Kind of Ending Refused",
          "bn": "সব রকম শেষকে অস্বীকার"
        },
        "p": [
          {
            "en": "Ma azunnu an tabida hadhihi abadan: I do not think this will ever perish. Al-Baghawi glosses tabida with a single word, tahlika, be destroyed. As-Sa'di gives two: be cut off and dwindle away. At-Tabari draws the sentence out: I do not think this garden will ever perish, nor pass away, nor fall into ruin. Ibn Kathir has the man thinking that it would not pass away, would not run empty, would not be destroyed and would not go to waste.",
            "bn": "মা আযুন্নু আন তাবীদা হাযিহী আবাদা: আমার মনে হয় না এটা কখনো ধ্বংস হবে। তাবীদা শব্দের অর্থ বাগাভী দেন এক শব্দে, তাহলিকা, ধ্বংস হবে। সা'দী দেন দুই শব্দে: ছিন্ন হবে, মিলিয়ে যাবে। তাবারী বাক্যটাকে খুলে বলেন: আমার মনে হয় না এ বাগান কখনো ধ্বংস হবে, ফুরিয়ে যাবে বা উজাড় হবে। ইবন কাসীরের বর্ণনায় লোকটা ভেবেছিল, এ বাগান শেষ হবে না, খালি হবে না, ধ্বংস হবে না, নষ্টও হবে না।"
          },
          {
            "en": "The verbs widen the claim. The man spoke as though no kind of ending could reach the garden at all: not decay, not emptiness, not ruin. The Muyassar renders his words with ma a'taqidu, I do not believe, and gives abadan as mada l-hayat, for as long as life lasts. On that wording the boast covers the span of his own life. The other glosses leave abadan, ever, without any limit.",
            "bn": "ক্রিয়াগুলো দাবিটাকে আরও চওড়া করে দেয়। লোকটা এমনভাবে কথা বলেছিল, যেন কোনো রকম শেষই বাগানটাকে ছুঁতে পারবে না: না পচন, না শূন্যতা, না উজাড় হওয়া। মুয়াসসার তার কথাকে প্রকাশ করে মা আ'তাকিদু দিয়ে, আমি বিশ্বাস করি না। আর আবাদা-র অর্থ দেয় মাদাল হায়াত, যতদিন জীবন আছে। এই শব্দ ধরলে বড়াইটা তার নিজের জীবদ্দশা জুড়ে। বাকি ব্যাখ্যাগুলো আবাদা, কখনো, শব্দটিকে কোনো সীমা ছাড়াই রেখে দেয়।"
          },
          {
            "en": "At-Tabari adds how the sentence was said. The man spoke, he writes, doubting the return to Allah, and the wish that follows in 18:36 he calls a wish made in doubt, from a man not certain that he would be returned. A whole future was closed off by a man who, in at-Tabari's reading, was not sure of it either way.",
            "bn": "বাক্যটা কোন মনে বলা হয়েছিল, তাবারী সেটাও জানান। তিনি লেখেন, লোকটা কথাটা বলেছিল আল্লাহর কাছে ফেরা নিয়ে সন্দেহ নিয়ে। ১৮:৩৬-এ তার পরের আশাটাকে তিনি বলেন সন্দেহ থেকে করা আশা, এমন মানুষের আশা যে নিশ্চিত নয় তাকে ফিরিয়ে নেওয়া হবে কি না। তাবারীর পাঠে, যে মানুষ নিজেই কোনো দিকে নিশ্চিত ছিল না, সে-ই গোটা ভবিষ্যৎকে এক কথায় বন্ধ করে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Orchard to the Hour",
          "bn": "বাগান থেকে কিয়ামতের প্রশ্নে"
        },
        "p": [
          {
            "en": "What did the sentence really deny? On its surface it concerns one garden, but the commentators hear more. At-Tabari, in the same breath, adds the man's next thought: nor do I think the Hour, in which Allah promised His creation the gathering, will come. Al-Baghawi ends his gloss with: and he denied the resurrection. The Muyassar runs the two verses together in one paraphrase. Al-Qurtubi puts it most sharply: ankara fana' ad-dar, he denied that the abode would pass away.",
            "bn": "বাক্যটা আসলে কী অস্বীকার করছিল? বাইরে থেকে দেখলে কথা একটা বাগান নিয়ে। কিন্তু তাফসীরকারেরা এর ভেতরে আরও কিছু শোনেন। তাবারী এক নিঃশ্বাসে লোকটার পরের ভাবনাটাও জুড়ে দেন: আমার মনে হয় না সেই কিয়ামত আসবে, যেদিন সবাইকে একত্র করার ওয়াদা আল্লাহ তাঁর সৃষ্টিকে দিয়েছেন। বাগাভী তাঁর ব্যাখ্যা শেষ করেন এভাবে: আর সে পুনরুত্থান অস্বীকার করল। মুয়াসসার দুই আয়াতকে এক ব্যাখ্যায় জুড়ে দেয়। কুরতুবী বলেন সবচেয়ে ধারালো ভাষায়: আনকারা ফানাআদ দার, সে অস্বীকার করল যে এই আবাস একদিন বিলীন হবে।"
          },
          {
            "en": "As-Sa'di describes the same slide as a settling of the heart: he grew at ease with this world, content with it, and denied the resurrection. A garden that can never end needs no Hereafter to follow it. That is why the next verse, 18:36, moves at once from this will never perish to I do not think the Hour will come. That verse has its own place; his second sentence grows out of his first.",
            "bn": "সা'দী একই পিছলে পড়াকে দেখান অন্তরের থিতিয়ে যাওয়া হিসেবে। সে দুনিয়াতে নিশ্চিন্ত হয়ে বসল, দুনিয়া নিয়েই সন্তুষ্ট হল, আর পুনরুত্থান অস্বীকার করল। যে বাগান কখনো শেষ হবে না, তার পরে আখিরাতের দরকার পড়ে না। এ কারণেই পরের আয়াত ১৮:৩৬ এক লাফে চলে যায় 'এটা কখনো ধ্বংস হবে না' থেকে 'আমার মনে হয় না কিয়ামত আসবে'-তে। সে আয়াতের আলোচনা তার নিজের জায়গায়। তার দ্বিতীয় কথাটা প্রথম কথা থেকেই জন্ম নিয়েছে।"
          },
          {
            "en": "Ibn Kathir, in the abridged English on 18:32 to 18:36, sets the man beside two other speakers in the Qur'an. One says in 41:50 that if he is returned to his Lord, the best awaits him there. The other, in 19:77, disbelieved in Allah's signs and said he would surely be given wealth and children. The cause of revelation he then mentions belongs to 19:77, not to this verse.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ১৮:৩২ থেকে ১৮:৩৬-এর আলোচনায় এই লোকটাকে কুরআনের আরও দুজন বক্তার পাশে রাখা হয়েছে। একজন ৪১:৫০-এ বলে, রবের কাছে ফিরিয়ে নেওয়া হলে সেখানে তার জন্য সবচেয়ে ভালোটাই থাকবে। অন্যজন ১৯:৭৭-এ আল্লাহর আয়াতকে অস্বীকার করে বলেছিল, তাকে অবশ্যই ধন আর সন্তান দেওয়া হবে। এরপর তিনি যে শানে নুযূলের কথা বলেন, তা ১৯:৭৭-এর, এ আয়াতের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Deceived by What Was Real",
          "bn": "সত্যিকারের সৌন্দর্যেই ধোঁকা"
        },
        "p": [
          {
            "en": "Why would a man think such a thing? Ibn Kathir calls it ightirar, being taken in. When he saw the crops, the fruit and the trees, and the rivers running along its sides and corners, he thought it would never end. Then Ibn Kathir names the causes: the smallness of his intelligence, the weakness of his certainty in Allah, his infatuation with the life of this world and its adornment, and his disbelief in the Hereafter.",
            "bn": "মানুষ এমন কথা ভাবে কেন? ইবন কাসীর এর নাম দেন ইগতিরার, অর্থাৎ ধোঁকায় পড়া। ফসল, ফল আর গাছপালা দেখে, বাগানের কিনারে কিনারে বয়ে চলা নহর দেখে লোকটা ভেবেছিল এর কোনো শেষ নেই। তারপর ইবন কাসীর কারণগুলো গুনে দেন: তার বুদ্ধির স্বল্পতা, আল্লাহর প্রতি তার ইয়াকীনের দুর্বলতা, দুনিয়ার জীবন আর তার সাজসজ্জায় মুগ্ধ হয়ে থাকা, আর আখিরাতকে অস্বীকার।"
          },
          {
            "en": "Al-Baghawi relays the explanation of ahl al-ma'ani, the scholars of meaning: its beauty delighted him and its bloom deceived him, so he imagined it would never pass away. The Muyassar is shorter still: its fruits pleased him. At-Tabari places the sentence at the moment he set eyes on his garden and saw the trees, fruits, crops and flowing rivers within it. Each of them ties the words to something seen.",
            "bn": "বাগাভী আহলুল মাআনী, অর্থাৎ অর্থবিশারদ আলেমদের ব্যাখ্যা তুলে দেন। বাগানের সৌন্দর্য তাকে মুগ্ধ করেছিল, তার চাকচিক্য তাকে ধোঁকা দিয়েছিল, তাই সে কল্পনা করে নিয়েছিল এ কখনো ফুরাবে না। মুয়াসসার আরও সংক্ষেপে বলে: বাগানের ফল তার ভালো লেগেছিল। তাবারী বাক্যটাকে বসান সেই মুহূর্তে, যখন সে নিজের বাগান চোখে দেখল, ভেতরের গাছ, ফল, ফসল আর বয়ে চলা নহর দেখল। প্রত্যেকেই কথাটাকে বাঁধেন একটা দৃশ্যের সঙ্গে।"
          },
          {
            "en": "What deceived him was real. The fruit was no mirage, and the river did run. The commentators do not blame the beauty. Ibn Kathir finds the failure in the eye that looked at it: weak certainty and a heart infatuated with the world. The same sight that could have drawn ma sha' Allah from him drew a claim of permanence instead. As these glosses read it, the difference lay in the man looking, not in what he saw.",
            "bn": "যা তাকে ধোঁকা দিয়েছিল, তা সত্যিই ছিল। ফলগুলো মরীচিকা ছিল না, নহরও সত্যি বইছিল। তাফসীরকারেরা সৌন্দর্যকে দোষ দেন না। ইবন কাসীর ত্রুটি খুঁজে পান সেই চোখে, যা তাকিয়ে ছিল: দুর্বল ইয়াকীন আর দুনিয়ার মোহে মুগ্ধ মন। যে দৃশ্য তার মুখ থেকে মা শা আল্লাহ বের করে আনতে পারত, তা-ই বের করে আনল চিরস্থায়িত্বের দাবি। এই ব্যাখ্যাগুলোর আলোকে পার্থক্যটা ছিল দর্শকের মধ্যে, দৃশ্যের মধ্যে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Plenty Is Not Approval",
          "bn": "প্রাচুর্য সন্তুষ্টির সনদ নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, on 18:34 to 18:39, gives Maulana Ashraf Ali Thanavi's summary: the rich man held that if Allah were not pleased with him, he would not have so much. Worldly goods, Thanavi answers, reach disbelievers and sinners, even snakes, scorpions and beasts. Neither one man's wealth proves approval nor another's want proves disapproval; that turns on faith and deeds alone. As-Sa'di, on 18:34 to 18:36, adds that there is no necessary link between what is given here and what is given hereafter.",
            "bn": "মাআরিফুল কুরআন ১৮:৩৪ থেকে ১৮:৩৯-এর আলোচনায় মাওলানা আশরাফ আলী থানভীর সারকথা তুলে ধরে। ধনী লোকটার যুক্তি ছিল, আল্লাহ খুশি না থাকলে তাকে এত কিছু দিতেন না। থানভীর জবাব: দুনিয়ার সম্পদ কাফির আর গুনাহগারও পায়, এমনকি সাপ, বিছা আর বন্য প্রাণীও পায়। তাই একজনের ধন আল্লাহর সন্তুষ্টির প্রমাণ নয়, আরেকজনের অভাবও অসন্তুষ্টির প্রমাণ নয়। সেটা নির্ভর করে কেবল ঈমান আর আমলের উপর। সা'দী ১৮:৩৪ থেকে ১৮:৩৬-এর আলোচনায় যোগ করেন, দুনিয়াতে যা দেওয়া হয় আর আখিরাতে যা দেওয়া হবে, এ দুইয়ের মধ্যে কোনো অনিবার্য সম্পর্ক নেই।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. This needs saying plainly too. The proud owner is a figure in a parable that Allah struck, and the verse describes what the text describes: one man's state as he entered one garden. It licenses nothing against any living person, family or community, and it does not make the wealthy as a class its target. What it warns against is a thought, and that thought can live in any heart.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। আরেকটা কথাও সোজাসুজি বলা দরকার। অহংকারী মালিক আল্লাহর দেওয়া এক দৃষ্টান্তের চরিত্র। আয়াত কেবল তা-ই বলে যা আয়াতে আছে: একটা বাগানে ঢোকার সময় একজন মানুষের অবস্থা। জীবিত কোনো মানুষ, পরিবার বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। ধনীদেরকে একটা শ্রেণি হিসেবে নিশানা বানায় না। আয়াত সাবধান করছে একটা ভাবনা থেকে, আর সে ভাবনা যে কারও অন্তরে বাসা বাঁধতে পারে।"
          },
          {
            "en": "So the verse turns back on its reader. Few people ever say this will never perish. They simply plan as though it were true, of their health, their work, their home and their years. The man in the garden said aloud what others only assume. Before the next blessing is admired, the verse leaves a quieter question than his: not whether it will last for ever, but who gave it, and to whom we are returning.",
            "bn": "তাই আয়াতটা ঘুরে পাঠকের দিকেই তাকায়। 'এটা কখনো ধ্বংস হবে না', এমন কথা খুব কম মানুষই মুখে বলে। তবে অনেকেই এমনভাবে পরিকল্পনা করে যেন কথাটা সত্যি: নিজের স্বাস্থ্য, কাজ, ঘর আর জীবনের বছরগুলো নিয়ে। বাগানের লোকটা জোরে বলে ফেলেছিল, যা অন্যরা কেবল মনে মনে ধরে নেয়। পরের নিয়ামতটা দেখে মুগ্ধ হওয়ার আগে আয়াত তার প্রশ্নের চেয়ে শান্ত একটা প্রশ্ন রেখে যায়। এটা চিরকাল থাকবে কি না, সে প্রশ্ন নয়। প্রশ্ন হল, কে এটা দিয়েছেন, আর আমরা কার কাছে ফিরে যাচ্ছি।"
          }
        ]
      }
    ]
  },
  "18:37": {
    "sections": [
      {
        "h": {
          "en": "Two Men in a Parable",
          "bn": "উপমার দুই মানুষ"
        },
        "p": [
          {
            "en": "Allah tells His Prophet ﷺ to set before the people the example of two men (18:32). To one He gave two gardens of grapevines ringed with palms and sown with crops between them; each garden yielded its fruit in full and a river ran through them (18:33). The man had abundance, and abundance did the quiet work it so often does. This is a mathal, a coined example, and its two figures are not real neighbours to be named and judged; they are types the listener is meant to weigh himself against.",
            "bn": "আল্লাহ তাঁর নবী ﷺ-কে বলছেন মানুষের সামনে দুই ব্যক্তির উপমা তুলে ধরতে (১৮:৩২)। একজনকে তিনি দিয়েছিলেন আঙুরের দুটি বাগান, চারপাশ খেজুরগাছে ঘেরা, মাঝখানে শস্যখেত। দুই বাগানই পুরো ফল দিত, আর মাঝ দিয়ে বয়ে যেত একটি নহর (১৮:৩৩)। লোকটির ছিল প্রাচুর্য, আর প্রাচুর্য প্রায়ই চুপচাপ যা করে, তা-ই করল। এ এক মাসাল, মানে গড়ে তোলা দৃষ্টান্ত। এর দুই চরিত্র বাস্তবের কোনো প্রতিবেশী নয় যে নাম ধরে তাদের বিচার করতে হবে; এরা দুই ধরনের মানুষ, যাদের সঙ্গে শ্রোতা নিজেকে মিলিয়ে দেখবে।"
          },
          {
            "en": "So he said to his companion, in the middle of talking with him, 'I am greater than you in wealth and mightier in men' (18:34). He entered his garden wronging his own soul and said he did not think it would ever perish (18:35). Then he went further: 'I do not think the Hour will come, and even if I am returned to my Lord I will surely find something better than this' (18:36). Wealth had grown into a settled certainty that nothing would end and no reckoning waited.",
            "bn": "তাই সে কথার মাঝেই তার সাথীকে বলল, ‘আমি ধনে তোমার চেয়ে বড়, জনবলে তোমার চেয়ে শক্তিশালী’ (১৮:৩৪)। নিজের উপর জুলুম করা অবস্থায় সে বাগানে ঢুকল আর বলল, এটা কোনোদিন ধ্বংস হবে বলে সে মনে করে না (১৮:৩৫)। এরপর সে আরও এক ধাপ গেল: ‘আমি মনে করি না কিয়ামাত আসবে, আর যদি রবের কাছে ফেরানোও হই, তবু এর চেয়ে ভালো কিছুই পাব’ (১৮:৩৬)। সম্পদ ততক্ষণে তার মনে পাকা এক বিশ্বাসে দাঁড়িয়ে গেছে, কিছুই শেষ হবে না, কোনো হিসাবও অপেক্ষা করছে না।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the exchange as an argument. The rich man's case was that his fortune proved God's favour, and that if there were any life to come it would only hand him more. The poorer man's whole reply, running through the verses that follow, dismantles that case. Our verse is where it begins, and it begins not with the man's wealth but with his body: with the plain fact of where he came from, which he had somehow managed to forget while counting his vines.",
            "bn": "মাআরিফুল কুরআন এই কথোপকথনকে একটি তর্ক হিসেবে পড়ে। ধনী লোকটির যুক্তি ছিল, তার সম্পদই প্রমাণ করে আল্লাহ তার প্রতি সন্তুষ্ট, আর পরকাল বলে কিছু থাকলে সেখানে তাকে আরও বেশিই দেওয়া হবে। গরিব সাথীর গোটা জবাব, যা পরের আয়াতগুলো জুড়ে চলে, এই যুক্তিটাকেই ভেঙে দেয়। আমাদের আয়াত সেই জবাবের শুরু। আর শুরুটা লোকটির সম্পদ দিয়ে নয়, তার শরীর দিয়ে; সে কোথা থেকে এসেছে সেই সাদামাটা সত্যটা দিয়ে, আঙুর গুনতে গুনতে যা সে কোনোভাবে ভুলে বসেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Poorer Man Answers",
          "bn": "গরিব সাথীর জবাব"
        },
        "p": [
          {
            "en": "'His companion said to him, while he was conversing with him' (18:37). At-Tabari identifies this speaker as the companion who was less than the rich man in wealth and children, the same believer of 18:34, and glosses 'while conversing with him' simply as addressing and speaking to him. The reply is not shouted across a distance; it is one side of a conversation already under way, an answer given face to face to a man who has just declared himself untouchable.",
            "bn": "‘তার সাথী তাকে বলল, কথা চালিয়ে যেতে যেতেই’ (১৮:৩৭)। তাবারী জানান, এই বক্তা সেই সাথী, ধনে-সন্তানে যে ধনী লোকটির চেয়ে কম ছিল, ১৮:৩৪-এর সেই মুমিনই। আর ‘কথা চালিয়ে যেতে যেতে’ কথাটার মানে তিনি সোজাসুজি বলেন: তাকে উদ্দেশ করে, তার সঙ্গে কথা বলতে বলতে। এ জবাব দূর থেকে চেঁচিয়ে বলা নয়। চলতি আলাপেই এক পক্ষের কথা, মুখোমুখি দেওয়া উত্তর, এমন লোককে, যে এইমাত্র ঘোষণা দিয়েছে তাকে কিছুই ছুঁতে পারবে না।"
          },
          {
            "en": "Al-Qurtubi notes that the commentators disputed the believer's name, some saying Yahudha and some Tamlikha, and he does not settle it. The Qur'an itself leaves him unnamed, and that is fitting: the point is not who he was but what he said. What matters is that a man with less in his hands saw more clearly, and that the poorer in vines was still able to remember how a person is made.",
            "bn": "কুরতুবী জানান, বিশ্বাসী লোকটির নাম নিয়ে তাফসীরকারদের মতভেদ আছে; কেউ বলেন ইয়াহূযা, কেউ তামলীখা, আর তিনি বিষয়টা মীমাংসা করেন না। কুরআন নিজে তাকে নামহীন রেখে দিয়েছে, আর সেটাই মানানসই: কথা তো এই নয় যে সে কে ছিল, কথা হলো সে কী বলল। আসল ব্যাপার হলো, হাতে কম থাকা মানুষটাই বেশি পরিষ্কার দেখল, আর আঙুরে যে গরিব সেই-ই মনে রাখতে পারল, মানুষ আসলে কীভাবে তৈরি হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question That Rebukes",
          "bn": "যে প্রশ্ন ধমক দেয়"
        },
        "p": [
          {
            "en": "The reply opens as a question that is really a charge: 'Have you disbelieved in Him who created you...?' (18:37). Ibn Kathir calls this a denunciation, and reads the believer as admonishing and rebuking his companion for the disbelief he had fallen into and the conceit that had deceived him. The Arabic verb akfarta is not a neutral 'do you doubt'; it names what the man's easy certainty amounts to when it is followed all the way to its end.",
            "bn": "জবাবটা শুরু হয় একটা প্রশ্ন দিয়ে, যা আসলে অভিযোগ: ‘তুমি কি তাঁকে অস্বীকার করছ, যিনি তোমাকে সৃষ্টি করেছেন...?’ (১৮:৩৭)। ইবন কাসীর একে বলেন ধিক্কার। তাঁর পাঠে মুমিন সাথী লোকটিকে উপদেশ দিচ্ছেন, ধমকও দিচ্ছেন, কারণ সে কুফরে পড়ে গেছে আর দম্ভ তাকে ধোঁকা দিয়েছে। আরবি ক্রিয়া ‘আকাফারতা’ নিরীহ কোনো ‘তুমি কি সন্দেহ করছ’ নয়। লোকটির সহজ নিশ্চয়তাকে শেষ পর্যন্ত টেনে নিলে যা দাঁড়ায়, শব্দটা সোজা তারই নাম ধরে।"
          },
          {
            "en": "What exactly had he denied? Ibn Kathir frames it as juhud, an outright denial of the very Lord who created him. At-Tabari and al-Muyassar tie it more narrowly to the man's words in 18:36: he doubted the Hour and doubted he would be raised, so the rebuke is aimed at that denial of being brought back as a new creation after he has become dust and bone. As-Sa'di gathers both, calling it a denial of God's blessing joined to a claim that no resurrection waits.",
            "bn": "সে ঠিক কী অস্বীকার করেছিল? ইবন কাসীর একে বলেন জুহূদ: যে রব তাকে সৃষ্টি করেছেন, সরাসরি তাঁকেই অস্বীকার। তাবারী আর মুয়াসসার একে আরও নির্দিষ্ট করে জুড়ে দেন ১৮:৩৬-এ বলা লোকটির কথার সঙ্গে। সে কিয়ামত নিয়ে সন্দেহ করেছিল, সন্দেহ করেছিল তাকে আবার ওঠানো হবে কি না। তাই ধমকের নিশানা ঠিক এই অস্বীকার: মাটি আর হাড় হয়ে যাওয়ার পর নতুন করে সৃষ্টি হয়ে ফিরে আসাকে অস্বীকার। সাদী দুটোকেই একসঙ্গে ধরেন: আল্লাহর নিয়ামত অস্বীকার, তার সঙ্গে এই দাবি যে কোনো পুনরুত্থান নেই।"
          },
          {
            "en": "So the charge has two faces the commentators keep together. One is ingratitude: as-Sa'di stresses that this is a man denying the very blessing that made him. The other is denial of the Hour, which is where 18:36 had left him. The believer does not separate the two, because in the man they are one movement: a heart so full of what it owns that it forgets the Giver and doubts it will ever answer for anything. That is the disbelief the question names.",
            "bn": "তাই অভিযোগের দুটি দিক, তাফসীরকারেরা যা একসঙ্গেই রাখেন। একটি অকৃতজ্ঞতা: সাদী জোর দিয়ে বলেন, যে নিয়ামত তাকে গড়েছে, লোকটি সেই নিয়ামতকেই অস্বীকার করছে। অন্যটি কিয়ামতের অস্বীকার, ১৮:৩৬ আয়াত তাকে যেখানে রেখে গিয়েছিল। মুমিন সাথী দুটোকে আলাদা করেন না, কারণ লোকটির ভেতরে এ দুটো একই টান। নিজের মালিকানায় মন এত ভরে গেছে যে দাতাকেই ভুলে গেছে, আর সন্দেহ করছে, কোনোদিন কোনো কিছুর জবাব দিতে হবে কি না। প্রশ্নটা এই কুফরেরই নাম ধরে ডাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Made First From Dust",
          "bn": "প্রথমে মাটি থেকে"
        },
        "p": [
          {
            "en": "'...who created you from dust' (18:37). At-Tabari, Ibn Kathir and al-Baghawi all read this first stage as the creation of Adam (AS): God made your origin, your father, from dust. Ibn Kathir spells it out: He began the creation of man from clay, meaning Adam (AS), and then made his offspring from an extract of lowly water. The 'you' addressed here reaches back past the man's own beginning to the beginning of his whole kind, drawn up out of the ground.",
            "bn": "‘...যিনি তোমাকে মাটি থেকে সৃষ্টি করেছেন’ (১৮:৩৭)। তাবারী, ইবন কাসীর ও বাগাভী সবাই এই প্রথম ধাপটাকে পড়েন আদম (আঃ)-এর সৃষ্টি হিসেবে: আল্লাহ তোমার মূল, তোমার পিতাকে মাটি থেকে বানিয়েছেন। ইবন কাসীর তা খুলে বলেন, তিনি মানুষের সৃষ্টি শুরু করেছেন কাদামাটি থেকে, অর্থাৎ আদম (আঃ)-কে, তারপর তাঁর বংশধরদের বানিয়েছেন এক তুচ্ছ পানির নির্যাস থেকে। এখানে যে ‘তুমি’-কে সম্বোধন, তা লোকটির নিজের শুরু ছাড়িয়ে পিছিয়ে যায় তার গোটা জাতের শুরুতে, মাটি থেকে তুলে আনা।"
          },
          {
            "en": "The choice of turab, plain dust, is part of the rebuke. A man boasting of gardens and men is reminded that the soil beneath his roots and the substance he is made from are one and the same. Ibn Kathir's point is that this is knowledge no one can honestly refuse: every creature knows within itself that it once was nothing and then came to be, and that its coming-to-be was owed not to itself but to its Creator. To grant that origin and still be arrogant is incoherent.",
            "bn": "তুরাব, নিছক মাটি, এই শব্দটাও ধমকের অংশ। বাগান আর জনবল নিয়ে গর্ব করা লোকটিকে মনে করিয়ে দেওয়া হচ্ছে, তার শিকড়ের নিচের মাটি আর যে উপাদানে সে নিজে গড়া, দুটোই একই মাটি। ইবন কাসীরের কথা হলো, এ এমন জ্ঞান যা সৎভাবে কেউ অস্বীকার করতে পারে না: প্রতিটি সৃষ্টিই নিজের ভেতরে জানে যে একদিন সে কিছুই ছিল না, তারপর হয়েছে; আর এই হওয়া তার নিজের হাতে নয়, তার স্রষ্টার হাতে। এই শুরুটা মেনে নিয়েও অহংকার করা অসংগত।"
          }
        ]
      },
      {
        "h": {
          "en": "Then a Lowly Drop",
          "bn": "তারপর এক তুচ্ছ ফোঁটা"
        },
        "p": [
          {
            "en": "'...then from a sperm-drop' (18:37). At-Tabari reads this as the second stage in the individual man: after Adam (AS) from dust, God originated you from the nutfa of the man and the woman. Al-Muyassar says the same, the drop of the two parents. Ibn Kathir's phrase for it is starker still, an extract of despised water. The verse moves from the dust of the species to the fluid of one person's own conception, and neither material is anything a man would choose to boast from.",
            "bn": "‘...তারপর এক শুক্রবিন্দু থেকে’ (১৮:৩৭)। তাবারী একে পড়েন প্রত্যেক মানুষের নিজের দ্বিতীয় ধাপ হিসেবে: মাটি থেকে আদম (আঃ)-এর সৃষ্টির পর আল্লাহ তোমাকে বানিয়েছেন নারী-পুরুষের শুক্রবিন্দু থেকে। মুয়াসসারও একই কথা বলেন: মা-বাবা দুজনের ফোঁটা। ইবন কাসীরের ভাষা আরও কড়া: তুচ্ছ পানির নির্যাস। আয়াত এগোয় গোটা মানবজাতির মাটি থেকে মায়ের গর্ভে একজন মানুষের শুরুর সেই তরলে। এর কোনো উপাদান নিয়েই কেউ গর্ব করতে চাইবে না।"
          },
          {
            "en": "There is a deliberate descent in the two words. Dust and a drop are both humble, and set beside two rivered gardens they are almost nothing. Ma'arif al-Qur'an keeps the reader on this ground: worldly wealth is handed out by God to believer and disbeliever alike, even to snakes and scorpions and beasts, so it never marks a man as favoured. The drop he came from tells the truer story of his standing than the fruit he now counts ever could.",
            "bn": "শব্দ দুটো জেনেবুঝেই নিচের দিকে নামে। মাটি আর ফোঁটা, দুটোই সামান্য; নহর-বওয়া দুই বাগানের পাশে রাখলে প্রায় কিছুই না। মাআরিফুল কুরআন পাঠককে এই মাটিতেই দাঁড় করিয়ে রাখে: দুনিয়ার সম্পদ আল্লাহ মুমিন-কাফির সবাইকে দেন, এমনকি সাপ-বিছা আর পশুকেও; তাই সম্পদ কখনো কাউকে আল্লাহর প্রিয় বলে চিহ্নিত করে না। আজ যে ফল সে গুনছে, তার চেয়ে অনেক সত্যি করে তার আসল অবস্থান বলে দেয় সেই ফোঁটা, যা থেকে সে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Shaped Into a Man",
          "bn": "মানুষ করে গড়া"
        },
        "p": [
          {
            "en": "'...then proportioned you a man' (18:37). At-Tabari and al-Baghawi read sawwaka rajulan as God balancing you into a sound, upright human being, a male and not a female. Al-Qurtubi adds the same sense: made you even in stature and form, whole in your limbs. What began as dust and a drop is now a person who can walk into a garden, look about him, and imagine he owns the world.",
            "bn": "‘...তারপর তোমাকে মানুষ করে ঠিকঠাক গড়েছেন’ (১৮:৩৭)। তাবারী ও বাগাভীর মতে ‘সাওওয়াকা রাজুলা’ মানে, আল্লাহ তোমাকে মাপমতো গড়ে সুস্থ, সোজা মানুষ বানিয়েছেন, নারী নয়, পুরুষ করে। কুরতুবীও একই অর্থ বলেন: গড়নে-চেহারায় সুঠাম, অঙ্গপ্রত্যঙ্গে পূর্ণ করে বানিয়েছেন। যার শুরু মাটি আর এক ফোঁটা থেকে, সে এখন এমন এক মানুষ, যে বাগানে ঢুকে চারপাশে চোখ বুলিয়ে ভাবতে পারে গোটা দুনিয়াই তার।"
          },
          {
            "en": "As-Sa'di draws the argument out furthest. He reads the whole sequence as God moving the man from stage to stage: the favour of being brought into existence, then of being kept in it, blessing upon blessing, until He proportioned him a man complete in body and mind. And, as-Sa'di adds, it was by this same grace that the means of the man's wealth were made easy for him. His gardens did not come by his own strength; they came, like his very self, as a gift.",
            "bn": "সাদী যুক্তিটাকে সবচেয়ে দূর পর্যন্ত টানেন। তিনি গোটা ধারাটাকে পড়েন আল্লাহর হাতে ধাপে ধাপে মানুষটিকে এগিয়ে নেওয়া হিসেবে: প্রথমে অস্তিত্বে আনার নিয়ামত, তারপর সেই অস্তিত্বে ধরে রাখা, নিয়ামতের পর নিয়ামত, যতক্ষণ না তাকে দেহে-মনে পূর্ণ এক মানুষ করে গড়া হলো। আর সাদী যোগ করেন, এই একই অনুগ্রহেই লোকটির সম্পদের উপায়গুলো তার জন্য সহজ করা হয়েছিল। তার বাগান নিজের জোরে আসেনি; তার নিজের সত্তার মতোই, এসেছে দান হিসেবে।"
          },
          {
            "en": "This is why the origin is the answer to the boast. The man had said he was greater in wealth and mightier in men, as if he had built himself. The verse walks him back through the only true account of his making, in which he supplied nothing. As-Sa'di's conclusion is blunt: after all this, it does not befit you to disbelieve in the One who made you, to deny His gift, and to claim there is no resurrection to come.",
            "bn": "এ কারণেই তার শুরুটাই তার গর্বের জবাব। লোকটা বলেছিল সে ধনে বড়, জনবলে শক্তিশালী, যেন নিজেকে সে নিজেই বানিয়েছে। আয়াত তাকে ধাপে ধাপে ফিরিয়ে নিয়ে যায় তার সৃষ্টির একমাত্র সত্য বিবরণে, যেখানে তার নিজের কোনো অবদান নেই। সাদীর সিদ্ধান্ত সাফ: এত কিছুর পর যিনি তোমাকে গড়েছেন তাঁকে অস্বীকার করা, তাঁর দান অস্বীকার করা, আর পুনরুত্থান বলে কিছু নেই বলে দাবি করা তোমাকে মানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Harder Than Bringing Back",
          "bn": "ফিরিয়ে আনা সহজতর"
        },
        "p": [
          {
            "en": "The creation sequence is also an argument about the Hour the man had doubted. Al-Qurtubi puts it sharply: what the man readily admits, that he was made from dust and a drop, is a more wondrous thing than the resurrection he denies. Al-Muyassar draws the same lesson from the exchange, that the One who was able to begin the creation is able to bring it back. At-Tabari reads the whole question as aimed at exactly this: can you deny that He who made you will remake you after you decay?",
            "bn": "সৃষ্টির এই ধাপগুলো সেই কিয়ামত নিয়েও একটা যুক্তি, যাতে লোকটা সন্দেহ করেছিল। কুরতুবী কথাটা ধারালোভাবে বলেন: মাটি আর ফোঁটা থেকে নিজের তৈরি হওয়াটা লোকটা সহজেই মেনে নেয়, অথচ এটা সেই পুনরুত্থানের চেয়েও বেশি বিস্ময়কর, যা সে অস্বীকার করছে। মুয়াসসারও এই কথোপকথন থেকে একই শিক্ষা নেন: যিনি প্রথমবার সৃষ্টি করতে পেরেছেন, তিনি আবারও তা ফিরিয়ে আনতে পারেন। তাবারীর মতে গোটা প্রশ্নটার নিশানাই এটা: যিনি তোমাকে বানিয়েছেন, পচে-গলে যাওয়ার পর তিনি তোমাকে আবার বানাবেন, তুমি কি তা অস্বীকার করতে পারো?"
          },
          {
            "en": "The logic is quiet but complete. A man who accepts the harder act has no ground to deny the easier one. He has watched a species raised from soil and a person assembled from a drop; a second making, on this reasoning, asks less, not more. This is why the believer answers a boast about wealth with a lesson about wombs and dust. The doubt of the Hour and the pride in the gardens share one root, and a single fact pulls up both.",
            "bn": "যুক্তিটা নীরব, তবু পূর্ণ। যে কঠিন কাজটা মেনে নেয়, সহজটাকে অস্বীকার করার কোনো ভিত্তি তার থাকে না। সে তো দেখেছে মাটি থেকে গোটা মানবজাতিকে দাঁড় করানো, এক ফোঁটা থেকে একজন মানুষকে গড়ে তোলা। এই যুক্তিতে দ্বিতীয়বার গড়া বেশি কিছু চায় না, বরং কম চায়। এ জন্যই মুমিন সাথী সম্পদের গর্বের জবাব দেন মাতৃগর্ভ আর মাটির কথা দিয়ে। কিয়ামতে সন্দেহ আর বাগানের অহংকার, দুটোর শিকড় এক, আর একটা সত্যই দুটোকে উপড়ে ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Wealth Never Proves",
          "bn": "সম্পদ যা কখনো প্রমাণ করে না"
        },
        "p": [
          {
            "en": "Underneath the man's certainty lay a simple error, and Ma'arif al-Qur'an names it. The rich man reasoned that his fortune must mean God was pleased with him, and that any life to come would only add to it. The believer's reply cuts the tie between wealth and favour. Worldly benefit reaches the sinful and the disbelieving as readily as the righteous; it is no certificate of approval. Standing before God turns on faith and deeds, not on the size of a man's harvest.",
            "bn": "লোকটির নিশ্চয়তার তলায় ছিল একটা সরল ভুল, আর মাআরিফুল কুরআন সেটা ধরিয়ে দেয়। ধনী লোকটা ভেবেছিল, তার সম্পদ মানেই আল্লাহ তার প্রতি খুশি, আর পরকাল বলে কিছু থাকলে সেখানে কেবল আরও যোগ হবে। মুমিন সাথীর জবাব সম্পদ আর আল্লাহর সন্তুষ্টির মাঝের সুতোটাই কেটে দেয়। দুনিয়ার সুযোগ-সুবিধা গুনাহগার আর কাফিরের কাছেও নেককারের মতোই পৌঁছায়; এটা আল্লাহর খুশির কোনো সনদ নয়। আল্লাহর কাছে কার কী মর্যাদা, তা নির্ভর করে ঈমান আর আমলের ওপর, কার ফসল কত বেশি তার ওপর নয়।"
          },
          {
            "en": "It is worth saying plainly what this parable is and is not. It describes a coined example, a type of the proud and heedless heart, set down so that the listener can search for that heart in himself. It passes no verdict on any living person and licenses nothing against anyone rich, nor against any real neighbour or community. The arrogant man of the story is a mirror to look into, not a label to pin on someone else. That is the only use the verse invites.",
            "bn": "এই উপমা কী আর কী নয়, তা সোজাসুজি বলা দরকার। এটা এক গড়ে তোলা দৃষ্টান্ত, অহংকারী আর গাফেল মনের একটা নমুনা। রাখা হয়েছে, যাতে শ্রোতা সেই মনটাকে নিজের ভেতরে খুঁজে দেখে। এটা কোনো জীবিত মানুষের ওপর রায় দেয় না। কোনো ধনী মানুষ, কোনো বাস্তব প্রতিবেশী বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতিও দেয় না। কাহিনির অহংকারী লোকটা একটা আয়না, যাতে নিজের মুখ দেখতে হয়; অন্যের গায়ে সাঁটার লেবেল নয়। আয়াত এর এই একটাই ব্যবহার চায়।"
          },
          {
            "en": "No sound hadith attaches directly to this verse. The narrations the commentators cite here, the treasure of Paradise in 'no power except with Allah' and the counsel to say 'what Allah wills', belong to the phrases of 18:39 and are best left to their own place. What 18:37 leaves the reader is smaller and harder: a memory. Before the gardens, before the wealth and the men, there was dust and a drop, and Someone who shaped them into you. Hold that, and arrogance has nowhere left to stand.",
            "bn": "এই আয়াতের সঙ্গে সরাসরি জোড়া কোনো সহীহ হাদিস নেই। তাফসীরকারেরা এখানে দুটি বর্ণনা আনেন: ‘আল্লাহ ছাড়া কোনো শক্তি নেই’ বাক্যটি জান্নাতের গুপ্তধন, আর ‘আল্লাহ যা চেয়েছেন’ বলার উপদেশ। দুটোই ১৮:৩৯ আয়াতের বাক্যের সঙ্গে জড়িত, তাই সেগুলো সেখানেই থাক। ১৮:৩৭ পাঠকের হাতে যা রেখে যায়, তা ছোট, কিন্তু কঠিন: একটা স্মৃতি। বাগানের আগে, সম্পদ আর জনবলের আগে ছিল মাটি আর এক ফোঁটা, আর ছিলেন এমন একজন, যিনি সেগুলো দিয়ে আপনাকে গড়েছেন। এ কথা মনে ধরে রাখুন, অহংকার আর দাঁড়ানোর জায়গা পাবে না।"
          }
        ]
      }
    ]
  },
  "18:40": {
    "sections": [
      {
        "h": {
          "en": "The Answer to a Condition",
          "bn": "এক শর্তের জবাব"
        },
        "p": [
          {
            "en": "Fa-'asa rabbi an yu'tiyani khayran min jannatika wa yursila 'alayha husbanan mina s-sama'i fa-tusbiha sa'idan zalaqa: perhaps my Lord will give me something better than your garden, and send upon it a husban from the sky, so that it becomes bare, slippery ground. The sentence begins in the verse before. Al-Qurtubi reads in tarani ana aqalla minka malan wa waladan, if you see me as less than you in wealth and children (18:39), as a condition, and names fa-'asa rabbi as its answer. At-Tabari's paraphrase joins the two verses in the same way.",
            "bn": "ফাআসা রাব্বী আন ইউতিয়ানি খাইরান মিন জান্নাতিকা ওয়া ইউরসিলা আলাইহা হুসবানান মিনাস সামায়ি ফাতুসবিহা সাঈদান যালাকা: হয়তো আমার রব আমাকে তোমার বাগানের চেয়ে উত্তম কিছু দেবেন, আর তোমার বাগানের উপর আকাশ থেকে হুসবান পাঠাবেন, ফলে তা হয়ে যাবে খালি, পিচ্ছিল মাটি। বাক্যটার শুরু আসলে আগের আয়াতে। ইন তারানি আনা আকাল্লা মিনকা মালান ওয়া ওয়ালাদা, অর্থাৎ যদি তুমি আমাকে ধনে ও সন্তানে তোমার চেয়ে কম দেখ (১৮:৩৯)। কুরতুবী এ অংশকে শর্ত হিসেবে পড়েন, আর বলেন ফাআসা রাব্বী তারই জবাব। তাবারীর ব্যাখ্যাও দুই আয়াতকে ঠিক এভাবেই জুড়ে দেয়।"
          },
          {
            "en": "At-Tabari introduces the speaker as the believer who is certain of his return to Allah, speaking to the disbeliever who doubts that the Hour will come. Both halves of the verse answer something the rich man had said. He had entered his garden and said he did not think it would ever perish (18:35); Ibn Kathir glosses 'upon it' as upon your garden in this world, which you thought would never come to an end. He had also claimed he would find something better if returned to his Lord (18:36). Now khayr, better, returns, from a man who expects that return.",
            "bn": "তাবারী বক্তার পরিচয় দেন এভাবে: আল্লাহর কাছে ফিরে যাওয়ায় দৃঢ় বিশ্বাসী মুমিন, যিনি কথা বলছেন এমন এক কাফিরের সঙ্গে, কিয়ামত আদৌ হবে কি না তা নিয়েই যার সন্দেহ। আয়াতের দুই অংশই ধনী লোকটির কোনো না কোনো কথার জবাব। সে বাগানে ঢুকে বলেছিল, এটা কোনোদিন ধ্বংস হবে বলে সে মনে করে না (১৮:৩৫)। ইবন কাসীর 'তার উপর' কথাটির ব্যাখ্যা দেন: দুনিয়ার তোমার সেই বাগান, যা কখনো শেষ হবে না বলে তুমি ভেবেছিলে। সে আরও দাবি করেছিল, রবের কাছে ফিরলে এর চেয়ে ভালো কিছু পাবে (১৮:৩৬)। এখন খাইর, মানে উত্তম, শব্দটা আবার ফিরে আসে, এমন একজনের মুখে যিনি সেই ফেরার অপেক্ষায় আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Words at the Garden Gate",
          "bn": "বাগানের দরজায় যে কথা"
        },
        "p": [
          {
            "en": "The counsel this verse completes has a practice attached to it, and the commentators spell it out. Ibn Kathir calls 18:39 an urging and an encouragement: why, when your garden pleased you as you entered it and looked at it, did you not praise Allah for what He had given you and say ma sha'a llah, la quwwata illa billah? He then reports that one of the early generations said that whoever is pleased by something in his circumstances, his wealth or his children should say these words, and that this is taken from this verse.",
            "bn": "এ আয়াত যে উপদেশটি পূর্ণ করে, তার সঙ্গে একটি আমল জুড়ে আছে, আর তাফসীরকারেরা তা খুলে বলেছেন। ইবন কাসীর ১৮:৩৯-কে বলেন তাগিদ ও উৎসাহ: বাগানে ঢুকে যখন তা দেখে তোমার ভালো লাগল, তখন আল্লাহ তোমাকে যা দিয়েছেন তার জন্য কেন তাঁর প্রশংসা করলে না, কেন বললে না মা শা আল্লাহ, লা কুওয়াতা ইল্লা বিল্লাহ? এরপর তিনি পূর্বসূরিদের একজনের কথা আনেন: নিজের অবস্থা, সম্পদ বা সন্তানের কোনো কিছু যাকে মুগ্ধ করে, সে যেন এ কথাটি বলে। ইবন কাসীর জানান, এ শিক্ষা এই আয়াত থেকেই নেওয়া।"
          },
          {
            "en": "Al-Qurtubi records the practice in further voices. Ashhab reports that Malik said everyone who enters his home ought to say this, and Ibn Wahb reports from Hafs ibn Maysara that he saw ma sha'a llah, la quwwata illa billah written on the door of Wahb ibn Munabbih. Al-Baghawi adds that 'Urwa, by the report of his son Hisham, would say it whenever he saw something of his wealth that pleased him, or entered any of his walled gardens.",
            "bn": "কুরতুবী আরও কয়েকজনের মুখে এই আমলের কথা আনেন। আশহাব বর্ণনা করেন, ইমাম মালিক বলেছেন, যে-ই নিজের ঘরে ঢোকে, তার এ কথা বলা উচিত। ইবন ওয়াহব বর্ণনা করেন হাফস ইবন মাইসারা থেকে: তিনি ওয়াহব ইবন মুনাব্বিহের দরজায় লেখা দেখেছেন, মা শা আল্লাহ, লা কুওয়াতা ইল্লা বিল্লাহ। বাগাভী যোগ করেন, উরওয়ার ছেলে হিশামের বর্ণনামতে উরওয়া নিজের সম্পদের কোনো কিছু দেখে মুগ্ধ হলে, কিংবা নিজের কোনো প্রাচীরঘেরা বাগানে ঢুকলে, এ কথাটি বলতেন।"
          },
          {
            "en": "The glosses give the two phrases their weight. At-Tabari reads ma sha'a llah as a clause whose answer is left unsaid: what Allah willed came to be. Al-Baghawi puts 'the matter is what Allah wills' first and records that reading second. Al-Qurtubi adds that the words are meant with the heart. For la quwwata illa billah, at-Tabari has no strength for the obedience we attempt except through Him; al-Baghawi, I cannot guard my wealth or repel anything from it except by Allah's leave; al-Qurtubi, what you gathered came by Allah's power, not yours, and had He willed He would have withdrawn its blessing.",
            "bn": "ব্যাখ্যাগুলো দুটি বাক্যের ওজন বুঝিয়ে দেয়। তাবারী মা শা আল্লাহ-কে পড়েন এমন বাক্য হিসেবে, যার জবাবটা উহ্য: আল্লাহ যা চেয়েছেন, তা-ই হয়েছে। বাগাভী প্রথমে আনেন 'বিষয়টা আল্লাহ যা চান তা-ই', আর এই পাঠটি আনেন দ্বিতীয় মত হিসেবে। কুরতুবী যোগ করেন, কথাটা বলতে হয় অন্তর দিয়ে। লা কুওয়াতা ইল্লা বিল্লাহ প্রসঙ্গে তাবারী বলেন, আমরা যে আনুগত্যের চেষ্টা করি, তাঁর সাহায্য ছাড়া তার শক্তি নেই। বাগাভীর ভাষায়: আল্লাহর অনুমতি ছাড়া আমি নিজের সম্পদ রক্ষা করতে পারি না, তা থেকে কোনো বিপদও ঠেকাতে পারি না। কুরতুবীর ভাষায়: তোমার যা জমেছে তা আল্লাহর ক্ষমতায় জমেছে, তোমার ক্ষমতায় নয়। তিনি চাইলে এর বরকত তুলে নিতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Treasure of Paradise",
          "bn": "জান্নাতের ভাণ্ডার থেকে"
        },
        "p": [
          {
            "en": "Two of the commentators bring a sound narration to 18:39, for the phrase it shares. Ibn Kathir says it is established in the Sahih from Abu Musa that the Prophet ﷺ pointed him to a treasure of Paradise, la hawla wa la quwwata illa billah, and al-Qurtubi notes that Muslim records it from Abu Musa. The wording given below is Bukhari's, taken from his own collection.",
            "bn": "১৮:৩৯-এর আলোচনায় দুজন তাফসীরকার একটি সহীহ বর্ণনা আনেন, কারণ বাক্যটি দুই জায়গাতেই আছে। ইবন কাসীর বলেন, সহীহ গ্রন্থে আবু মূসা (রাঃ) থেকে প্রমাণিত যে নবী ﷺ তাঁকে জান্নাতের এক ভাণ্ডারের সন্ধান দিয়েছিলেন: লা হাওলা ওয়া লা কুওয়াতা ইল্লা বিল্লাহ। কুরতুবী জানান, মুসলিম এটি আবু মূসা থেকে বর্ণনা করেছেন। নিচের ভাষ্যটি বুখারীর, তাঁর নিজের সংকলন থেকে নেওয়া।"
          },
          {
            "en": "Bukhari's wording (6409), rendered from his Arabic, reads in full: Abu Musa al-Ash'ari (RA) said, the Prophet ﷺ took a mountain road, or he said a pass, and when a man reached its top he called out, raising his voice, there is no god but Allah, and Allah is greatest. He said, and the Messenger of Allah ﷺ was on his mule: 'For you are not calling upon one who is deaf or absent.' Then he said: 'O Abu Musa, or O 'Abdullah, shall I not direct you to a word from the treasure of Paradise?' I said: Certainly. He said: 'La hawla wa la quwwata illa billah.'",
            "bn": "বুখারীর ভাষ্য (৬৪০৯), তাঁর আরবি থেকে অনুবাদ করে, পুরোটা এই: আবু মূসা আশআরী (রাঃ) বলেন, নবী ﷺ একটি পাহাড়ি পথ ধরলেন, কিংবা তিনি বলেছেন একটি গিরিপথ। একজন লোক তার চূড়ায় উঠে উঁচু গলায় ডাক দিল: লা ইলাহা ইল্লাল্লাহু ওয়াল্লাহু আকবার। তিনি বলেন, রাসূলুল্লাহ ﷺ তখন তাঁর খচ্চরের পিঠে। তিনি বললেন, 'তোমরা তো কোনো বধির বা অনুপস্থিতকে ডাকছ না।' তারপর বললেন, 'হে আবু মূসা, অথবা হে আবদুল্লাহ, আমি কি তোমাকে জান্নাতের ভাণ্ডারের একটি বাক্যের সন্ধান দেব না?' আমি বললাম, অবশ্যই। তিনি বললেন, 'লা হাওলা ওয়া লা কুওয়াতা ইল্লা বিল্লাহ।'"
          },
          {
            "en": "Bukhari placed it in his Sahih, the collection he restricted to reports he held sound. It is a general narration, not attached to this verse or to the parable, and its wording is not the verse's: the verse has la quwwata illa billah alone, while the hadith adds la hawla before it. None of the tafsirs fetched for 18:40 itself attaches a sound hadith to this verse.",
            "bn": "বুখারী এটি তাঁর সহীহ গ্রন্থে রেখেছেন, যে সংকলনে তিনি কেবল সেসব বর্ণনাই নিয়েছেন যেগুলো তাঁর বিচারে বিশুদ্ধ। এটি সাধারণ বর্ণনা, এ আয়াত বা এই উপমার সঙ্গে যুক্ত নয়। শব্দও আয়াতের হুবহু নয়: আয়াতে শুধু লা কুওয়াতা ইল্লা বিল্লাহ, হাদীসে তার আগে লা হাওলা যোগ হয়েছে। ১৮:৪০-এর জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Perhaps, and Better Where",
          "bn": "হয়তো, তবে উত্তম কোথায়"
        },
        "p": [
          {
            "en": "Fa-'asa rabbi: al-Qurtubi and al-Baghawi both gloss 'asa as la'alla, perhaps. The believer passes no sentence on the garden and claims no knowledge of what his Lord will do; he speaks in hope, and names no resource but rabbi, my Lord. Better than your garden, but where? Ibn Kathir and al-Baghawi place it in the Hereafter. Al-Qurtubi gives that reading first and then records a second, introduced with 'it was said': in this world. He does not choose between them. At-Tabari and al-Muyassar leave the word unplaced.",
            "bn": "ফাআসা রাব্বী: কুরতুবী ও বাগাভী দুজনেই আসা-র অর্থ করেন লা'আল্লা, অর্থাৎ হয়তো। মুমিন লোকটি বাগানের উপর কোনো রায় ঘোষণা করেন না, তাঁর রব কী করবেন তা জানার দাবিও করেন না। তিনি কথা বলেন আশার ভাষায়, আর ভরসা হিসেবে একটাই নাম নেন: রাব্বী, আমার রব। কিন্তু তোমার বাগানের চেয়ে উত্তম, সেটা কোথায়? ইবন কাসীর ও বাগাভী বলেন, আখিরাতে। কুরতুবী প্রথমে এই মতটিই আনেন, তারপর 'বলা হয়েছে' দিয়ে দ্বিতীয় একটি মত উল্লেখ করেন: দুনিয়াতেই। তিনি কোনোটিকে বেছে নেন না। তাবারী ও মুয়াসসার জায়গাটা নির্দিষ্ট করেন না।"
          },
          {
            "en": "As-Sa'di, on 18:39, draws out the conviction under the hope. Even if you boast over me of your many possessions and children, the believer tells his friend, and see me with less, what is with Allah is better and more lasting, and the good and kindness hoped for from Him are better than the whole of the world over which its rivals compete. The poorer man is not consoling himself with the dream of a richer orchard. He is setting the thing he can see beside its Giver.",
            "bn": "সা'দী ১৮:৩৯-এর ব্যাখ্যায় এই আশার নিচের বিশ্বাসটা বের করে আনেন। মুমিন বন্ধুকে বলছেন: তুমি সম্পদ আর সন্তানের প্রাচুর্য নিয়ে আমার উপর গর্ব করলেও, আমাকে কম দেখলেও, আল্লাহর কাছে যা আছে তা-ই উত্তম ও বেশি স্থায়ী। তাঁর কাছ থেকে যে কল্যাণ আর অনুগ্রহের আশা করা যায়, তা গোটা দুনিয়ার চেয়ে ভালো, যে দুনিয়া নিয়ে প্রতিযোগীরা কাড়াকাড়ি করে। গরিব লোকটি আরও সমৃদ্ধ কোনো বাগানের স্বপ্ন দেখে নিজেকে সান্ত্বনা দিচ্ছেন না। চোখে দেখা জিনিসটাকে তিনি পাশে রাখছেন সেই সত্তার, যিনি তা দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Husban From the Sky",
          "bn": "আকাশ থেকে হুসবান"
        },
        "p": [
          {
            "en": "Husbanan mina s-sama': no word in the verse draws more readings. The broadest is simply punishment. At-Tabari reports it with chains from Qatada, ad-Dahhak and Ibn 'Abbas (RA); Ibn Kathir names Ibn 'Abbas, ad-Dahhak and Qatada, and adds Malik's report from az-Zuhri. Ibn Zayd, in at-Tabari, calls a husban a decree that Allah decrees, and al-Jawhari, in al-Qurtubi, defines husban as punishment.",
            "bn": "হুসবানান মিনাস সামা: আয়াতের আর কোনো শব্দ এত রকম ব্যাখ্যা টানেনি। সবচেয়ে ব্যাপক অর্থটি সোজা: শাস্তি। তাবারী এ অর্থ সনদসহ আনেন কাতাদা, দাহহাক ও ইবন আব্বাস (রাঃ) থেকে। ইবন কাসীরও ইবন আব্বাস, দাহহাক ও কাতাদার নাম নেন, সঙ্গে যোগ করেন যুহরী থেকে ইমাম মালিকের বর্ণনা। তাবারীর উদ্ধৃতিতে ইবন যায়দ বলেন, হুসবান হলো আল্লাহর এক ফয়সালা, যা তিনি কার্যকর করেন। আর কুরতুবীর উদ্ধৃতিতে জাওহারী হুসবানের অর্থ বলেন শাস্তি।"
          },
          {
            "en": "Others give the word a shape. At-Tabari explains it as a punishment hurled from the sky, the plural of husbana, meaning missiles; al-Qurtubi gives the same from al-Akhfash, al-Qutaybi and Abu 'Ubayda, and mentions short arrows loosed in a single volley. Al-Baghawi records al-Qutaybi's 'missiles' and glosses them as something like a thunderbolt, or anything that destroys the garden. Ibn al-A'rabi, in al-Qurtubi, counts the cloud and the thunderbolt among the senses of husbana, and Abu Ziyad al-Kilabi uses the word for locusts striking the land.",
            "bn": "অন্যরা শব্দটিকে একটা আকার দেন। তাবারী একে বলেন আকাশ থেকে ছুড়ে মারা শাস্তি। তাঁর মতে হুসবান শব্দটি হুসবানার বহুবচন, যার অর্থ নিক্ষেপের বস্তু। কুরতুবী একই কথা আনেন আখফাশ, কুতাইবী ও আবু উবাইদা থেকে, আর উল্লেখ করেন এক ঝাঁকে ছোড়া ছোট ছোট তীরের কথা। বাগাভী কুতাইবীর 'নিক্ষেপের বস্তু' ব্যাখ্যাটি এনে বলেন, তা বজ্রপাতের মতো কিছু, কিংবা এমন যেকোনো কিছু যা বাগান ধ্বংস করে। কুরতুবীর উদ্ধৃতিতে ইবনুল আ'রাবী হুসবানার অর্থের মধ্যে মেঘ ও বজ্রপাতও গোনেন। আর আবু যিয়াদ কিলাবী শব্দটি ব্যবহার করেন জমিতে পঙ্গপাল হানা দেওয়া বোঝাতে।"
          },
          {
            "en": "The reports from Ibn 'Abbas (RA) do not agree. At-Tabari and Ibn Kathir carry 'punishment' from him; al-Baghawi and Ma'arif al-Qur'an carry 'fire'. Ma'arif leans towards fire, observing that the Qur'an names no particular calamity, and closes with 'Allah knows best'. Ibn Kathir holds that the apparent sense is a mighty, violent rain that uproots crops and trees; as-Sa'di says a punishment, by great rain or something else. Al-Qurtubi also records az-Zajjaj's reading from hisab, reckoning, as in 55:5: the punishment of reckoning, for what your own hands have earned.",
            "bn": "ইবন আব্বাস (রাঃ) থেকে আসা বর্ণনাগুলো এক রকম নয়। তাবারী ও ইবন কাসীর তাঁর থেকে আনেন 'শাস্তি', আর বাগাভী ও মাআরিফুল কুরআন আনেন 'আগুন'। মাআরিফ আগুনের দিকেই ঝোঁকে। সেখানে বলা হয়, কুরআন নির্দিষ্ট কোনো বিপদের নাম নেয়নি, আর শেষে বলা হয়: আল্লাহই ভালো জানেন। ইবন কাসীরের মতে বাহ্যিক অর্থ হলো প্রচণ্ড, তছনছ করা বৃষ্টি, যা ফসল আর গাছ উপড়ে ফেলে। সা'দী বলেন, শাস্তি, প্রবল বৃষ্টির মাধ্যমে কিংবা অন্য কিছুর মাধ্যমে। কুরতুবী যাজ্জাজের একটি পাঠও আনেন, যা এসেছে হিসাব শব্দ থেকে, যেমন ৫৫:৫-এ: হিসাবের শাস্তি, তোমার নিজের হাতের কামাইয়ের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground Where No Foot Holds",
          "bn": "যেখানে পা টেকে না"
        },
        "p": [
          {
            "en": "Fa-tusbiha sa'idan zalaqa: and it becomes sa'id, bare earth, that is zalaq. At-Tabari describes smooth land with nothing on it, every planting and growth gone, a ruin on which no foot can stand, because it is so smooth and all that grew there has been wiped away. Ibn Kathir has an empty waste of smooth dust where no foot stays firm; al-Muyassar joins the two strands, no foot holds on it and no plant grows. Al-Qurtubi notes the reversal: the most harmful of lands, after it had been the most useful.",
            "bn": "ফাতুসবিহা সাঈদান যালাকা: ফলে তা হয়ে যাবে সাঈদ, অর্থাৎ খালি মাটি, যা যালাক। তাবারী বর্ণনা করেন এমন মসৃণ জমির কথা, যাতে কিছুই নেই। সব চারা আর গাছপালা উধাও, পড়ে আছে কেবল ধ্বংসস্তূপ। এত মসৃণ, আর যা কিছু জন্মেছিল সব এমনভাবে মুছে গেছে যে তাতে পা টেকে না। ইবন কাসীরের ভাষায়: মসৃণ ধুলোর শূন্য প্রান্তর, যেখানে পা স্থির থাকে না। মুয়াসসার দুটি দিক একসঙ্গে বলে: পা-ও টেকে না, গাছও গজায় না। কুরতুবী উল্টে যাওয়াটা লক্ষ করেন: সবচেয়ে উপকারী জমি হয়ে গেল সবচেয়ে ক্ষতিকর জমি।"
          },
          {
            "en": "Is zalaq about slipping or about bareness? Al-Qurtubi reads it as strengthening sa'id, ground from which feet slide for its smoothness, and al-Baghawi records, as 'it was said', that feet slip on it. But al-Qurtubi also cites al-Jawhari that zalaq can mean shaving, and records al-Qushayri's view: the point is not slipperiness but that no plant is left, as no hair is left on a shaven head. Ibn 'Abbas (RA) likens it to juruz, ground that grows nothing; Ibn Zayd says sa'id zalaq and sa'id juruz are one and the same; al-Baghawi adds Mujahid's reading, a great expanse of sand.",
            "bn": "যালাক কি পিছলে যাওয়ার কথা, নাকি শূন্যতার? কুরতুবী একে সাঈদ শব্দের জোরদার বিশেষণ হিসেবে পড়েন: এমন মাটি, যার মসৃণতায় পা পিছলে যায়। বাগাভীও 'বলা হয়েছে' দিয়ে আনেন যে তাতে পা পিছলায়। কিন্তু কুরতুবী জাওহারী থেকে এটাও আনেন যে যালাক মানে মুণ্ডন করাও হয়। তারপর কুশাইরীর মত উল্লেখ করেন: উদ্দেশ্য পিছলানো নয়, উদ্দেশ্য হলো তাতে কোনো গাছ থাকবে না, যেমন মাথা মুড়ালে কোনো চুল থাকে না। ইবন আব্বাস (রাঃ) একে তুলনা করেন জুরুযের সঙ্গে, যে জমিতে কিছু জন্মায় না। ইবন যায়দ বলেন, সাঈদ যালাক আর সাঈদ জুরুয একই জিনিস। বাগাভী আনেন মুজাহিদের পাঠ: বিশাল বালুর প্রান্তর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Against the Garden",
          "bn": "বাগানের বিরুদ্ধে দোয়া"
        },
        "p": [
          {
            "en": "Was the believer wishing harm on his companion? The commentators read his words with care. As-Sa'di, at the close of the speech in 18:41, says that the believer prayed against his friend's garden out of anger for his Lord's sake, because it had deluded him and made him transgress and he had come to rest in it, and that he did so in the hope that the man might turn back, recover his judgement, and see his own situation clearly. The object of the prayer is the garden; its purpose is the man.",
            "bn": "মুমিন লোকটি কি বন্ধুর অমঙ্গল কামনা করছিলেন? তাফসীরকারেরা তাঁর কথা সাবধানে পড়েন। সা'দী ১৮:৪১-এ, বক্তব্যের একেবারে শেষে, বলেন: মুমিন বন্ধুর বাগানের বিরুদ্ধে দোয়া করেছিলেন রবের জন্য রাগ থেকে। কারণ বাগানটি তাকে ধোঁকায় ফেলেছিল, সীমালঙ্ঘনে ঠেলে দিয়েছিল, আর সে এর উপরই নিশ্চিন্ত হয়ে বসেছিল। আর এ দোয়া তিনি করেছিলেন এই আশায় যে লোকটি হয়তো ফিরে আসবে, সুবুদ্ধি ফিরে পাবে, নিজের অবস্থাটা পরিষ্কার দেখবে। দোয়ার নিশানা বাগান, উদ্দেশ্য মানুষটি।"
          },
          {
            "en": "Al-Qurtubi frames the exchange in other words. He calls the believer's speech in 18:39 a rebuke and a counsel, an answer to the claim that the garden would never perish, and at the end of 18:41 he marks where the debate and the warning of the rich man's brother, as he calls the believer, came to a close. Al-Muyassar names the cause in the paraphrase itself: perhaps my Lord will strip you of the blessing because of your disbelief. None of them reads the words as spite, and as-Sa'di names their aim outright.",
            "bn": "কুরতুবী কথোপকথনটিকে অন্যভাবে চিহ্নিত করেন। ১৮:৩৯-এ মুমিনের কথাকে তিনি বলেন তিরস্কার ও উপদেশ, বাগান কখনো ধ্বংস হবে না, এই দাবির জবাব। আর ১৮:৪১-এর শেষে তিনি লেখেন, ধনী লোকটির ভাইয়ের বিতর্ক আর সতর্কবাণী এখানেই শেষ হলো। মুমিনকে তিনি ভাই বলেই উল্লেখ করেন। মুয়াসসার কারণটি ব্যাখ্যার মধ্যেই বলে দেয়: হয়তো আমার রব তোমার কুফরের কারণে তোমার কাছ থেকে নিয়ামত কেড়ে নেবেন। কেউই এ কথাকে বিদ্বেষ হিসেবে পড়েননি, আর সা'দী তো এর লক্ষ্য সরাসরি বলে দিয়েছেন।"
          },
          {
            "en": "This article does not take the believer's words as a model for calling down loss on anyone's home, wealth or family. They belong to a coined example, spoken by a man of faith to one who had denied the Hour, and the commentators read them as warning and as hope for his return. What the reader is given to carry is the self-examination of 18:39: to notice what pleases him in his own garden, and to say, with the heart, ma sha'a llah, la quwwata illa billah.",
            "bn": "এ লেখা মুমিনের কথাগুলোকে কারও ঘরবাড়ি, সম্পদ বা পরিবারের উপর ক্ষতি ডেকে আনার নমুনা হিসেবে নেয় না। কথাগুলো একটি উপমার অংশ। একজন ঈমানদার তা বলেছিলেন এমন একজনকে, যে কিয়ামত অস্বীকার করেছিল। তাফসীরকারেরা এগুলো পড়েন সতর্কবাণী হিসেবে, তার ফিরে আসার আশা হিসেবে। পাঠকের জন্য যা নিয়ে যাওয়ার, তা ১৮:৩৯-এর আত্মজিজ্ঞাসা: নিজের বাগানে কী তাকে মুগ্ধ করে তা খেয়াল করা, আর অন্তর থেকে বলা, মা শা আল্লাহ, লা কুওয়াতা ইল্লা বিল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Then the Water Sank",
          "bn": "তারপর পানি তলিয়ে গেল"
        },
        "p": [
          {
            "en": "The believer adds a second possibility in 18:41: or its water may sink into the ground, so that you can never seek it out. Ibn Kathir explains ghawr as water going down, the opposite of a spring that seeks the surface; al-Qurtubi again marks the reversal, the driest of lands after the best watered; as-Sa'di adds that no pick could reach it. The next verse (18:42) gives the outcome without naming its means: the fruit was encompassed, the garden lay fallen on its trellises, and the man wrung his hands, wishing he had associated no one with his Lord.",
            "bn": "১৮:৪১-এ মুমিন আরেকটি সম্ভাবনার কথা যোগ করেন: অথবা তার পানি মাটির গভীরে তলিয়ে যাবে, তুমি আর কখনো তা খুঁজে পাবে না। ইবন কাসীর গাওরের ব্যাখ্যা দেন নিচে নেমে যাওয়া পানি হিসেবে, ঝরনার উল্টো, যা উপরে ওঠার পথ খোঁজে। কুরতুবী আবার উল্টে যাওয়াটা দেখান: সবচেয়ে পানিসমৃদ্ধ জমি হয়ে গেল সবচেয়ে পানিহীন। সা'দী যোগ করেন, কোদাল-শাবলেও তার নাগাল মিলবে না। পরের আয়াত (১৮:৪২) পরিণতি জানায়, মাধ্যমের নাম না নিয়েই: ফল ধ্বংসে ঘেরাও হলো, বাগান মাচাসহ ভেঙে পড়ল, আর লোকটি হাত কচলে বলল, হায়, যদি রবের সঙ্গে কাউকে শরীক না করতাম!"
          },
          {
            "en": "It needs saying plainly. This is a coined example, and the verse describes what the text describes: one man's warning inside a parable, and one garden's end. It licenses nothing against any living person, rich or poor, nor against any neighbour or community, and gives no one leave to read another person's loss as a verdict on him. Its mirror is turned on the reader. The garden the reader admires today is held by Allah's will alone, and the right words for it are the ones the proud man never said.",
            "bn": "সোজা কথায় বলা দরকার। এটি একটি উপমা, আর আয়াতটি কেবল ততটুকুই বর্ণনা করে যতটুকু আয়াতে আছে: একটি গল্পের ভেতরে একজনের সতর্কবাণী, আর একটি বাগানের পরিণতি। কোনো জীবিত মানুষ, ধনী হোক বা গরিব, কিংবা কোনো প্রতিবেশী বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। অন্যের ক্ষতিকে তার উপর আল্লাহর রায় বলে পড়ার অধিকারও কাউকে দেয় না। এর আয়না পাঠকের নিজের দিকে ঘোরানো। আজ যে বাগান দেখে আপনি মুগ্ধ, তা টিকে আছে শুধু আল্লাহর ইচ্ছায়। আর তার জন্য সঠিক কথাগুলো সেগুলোই, যা অহংকারী লোকটি কখনো বলেনি।"
          }
        ]
      }
    ]
  },
  "18:42": {
    "sections": [
      {
        "h": {
          "en": "Ringed Round by Ruin",
          "bn": "চারদিক থেকে ঘেরা ধ্বংস"
        },
        "p": [
          {
            "en": "Wa-uhita bi-thamarihi: and his fruit was encompassed. The verb is passive and names no agent. Al-Qurtubi, on the grammar, takes the implied verbal noun, the encompassing itself, as its subject. It follows straight on from 18:40 and 18:41, where the believing companion said his Lord might send a reckoning from the sky or let the water sink. There it was a warning; here it is fact.",
            "bn": "ওয়া উহীতা বিসামারিহী: আর তার ফল-ফসল ঘিরে ফেলা হলো। ক্রিয়াটি কর্মবাচ্য, কে ঘিরল তার নাম নেই। কুরতুবী ব্যাকরণের দিক থেকে বলেন, এখানে উহ্য কর্তা হলো ক্রিয়াবাচক বিশেষ্যটি, অর্থাৎ ঘিরে ফেলাটাই। ১৮:৪০ ও ১৮:৪১ আয়াতে মুমিন সঙ্গী বলেছিল, তার রব হয়তো আকাশ থেকে বিপদ পাঠাবেন, কিংবা পানি মাটির নিচে চলে যাবে। সেখানে ছিল সতর্কবাণী, এখানে তা বাস্তব।"
          },
          {
            "en": "What was encompassed? Ibn Kathir gives two opinions: his wealth, or, on the other view, his fruits. At-Tabari takes thamar as the kinds of fruit his garden bore, the garden of which he had said, I do not think this will ever perish, and glosses the verb as destruction and blights closing round it. As-Sa'di draws out what the word implies: for ruin to encompass the fruit, every tree, every crop and every fruit had to go, so that nothing of it remained.",
            "bn": "কী ঘেরাও হলো? ইবন কাসীর দুটি মত দেন: তার ধনসম্পদ, অথবা অন্য মতে, তার ফলমূল। তাবারী সামার বলতে বোঝেন বাগানের নানা জাতের ফল। এই সেই বাগান, যার ব্যাপারে লোকটি বলেছিল, আমার মনে হয় না এটা কখনো ধ্বংস হবে। তাবারীর ব্যাখ্যায় ধ্বংস আর দুর্যোগ এসে ফলগুলোকে চারদিক থেকে ঘিরে ধরে। সা'দী শব্দটির ভেতরের কথাটা খুলে দেখান। ফল যদি পুরোপুরি ঘেরাও হয়, তবে প্রতিটি গাছ, প্রতিটি ফসল, প্রতিটি ফল নষ্ট হতে হয়। কিছুই আর বাকি থাকে না।"
          },
          {
            "en": "Al-Qurtubi reads it as the whole of his wealth destroyed, and adds that this was the first way in which Allah made his brother's warning come true. What the ruin was, the verse leaves unsaid. Ma'arif al-Qur'an notes that the Qur'an names no particular calamity, and inclines, with Allah knowing best, to fire from the sky. Al-Baghawi says Allah sent a fire upon it and its water sank. The word husban behind these readings belongs to 18:40.",
            "bn": "কুরতুবীর মতে এর অর্থ, তার সব সম্পদ ধ্বংস হয়ে গেল। তিনি যোগ করেন, ভাইয়ের সতর্কবাণী আল্লাহ সত্য করে দেখালেন, আর এটাই ছিল তার প্রথম রূপ। ধ্বংসটা ঠিক কী ছিল, আয়াত তা বলে না। মাআরিফুল কুরআন লক্ষ করে, কুরআন কোনো নির্দিষ্ট দুর্যোগের নাম নেয়নি। তবে আল্লাহই ভালো জানেন বলে সেখানে আকাশ থেকে আগুন নামার দিকে ঝোঁক দেখানো হয়েছে। বাগাভী বলেন, আল্লাহ বাগানের উপর আগুন পাঠালেন আর তার পানি মাটিতে নেমে গেল। এসব ব্যাখ্যার পেছনের শব্দ হুসবানের আলোচনা ১৮:৪০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gone by Morning",
          "bn": "সকাল হতেই সব শেষ"
        },
        "p": [
          {
            "en": "Fa-asbaha: and he came to be, or, keeping the root, he rose in the morning to find. Al-Qurtubi takes the verb at that root meaning and says it shows the destruction happened during the night. He sets it beside another ruined garden, in 68:19 and 68:20: a visitation from your Lord went round it while they slept, and by morning it was like a field already reaped. In both, the ruin comes while no one is watching, and the morning only reveals it.",
            "bn": "ফা আসবাহা: আর সে হয়ে গেল। মূল ধাতুর অর্থ ধরলে, সকালে উঠে সে দেখল। কুরতুবী ক্রিয়াটিকে এই সকাল অর্থেই নেন। তাঁর মতে এ থেকে বোঝা যায়, ধ্বংস ঘটেছিল রাতের বেলা। তিনি এর পাশে রাখেন আরেকটি ধ্বংস হওয়া বাগানের কথা, ৬৮:১৯ ও ৬৮:২০ আয়াতে। মালিকেরা যখন ঘুমিয়ে ছিল, তোমার রবের পক্ষ থেকে এক বিপদ বাগানটিকে ঘিরে গেল, আর সকালে তা হয়ে গেল কেটে নেওয়া ক্ষেতের মতো। দুই জায়গাতেই ধ্বংস আসে কেউ পাহারায় না থাকার সময়। সকাল শুধু সেটা চোখের সামনে খুলে দেয়।"
          },
          {
            "en": "The timing sharpens the irony. In 18:35 he had entered his garden wronging himself and said, I do not think this will ever perish. At-Tabari quotes that sentence back in his comment on this verse, so that the reader sees the ruin land exactly on the boast. As al-Qurtubi reads the verb, there was no slow decline to watch. The ending came in the dark and was found at dawn.",
            "bn": "সময়টাই ব্যাপারটাকে আরও তীক্ষ্ণ করে। ১৮:৩৫ আয়াতে সে নিজের উপর জুলুম করতে করতে বাগানে ঢুকেছিল আর বলেছিল, আমার মনে হয় না এটা কখনো ধ্বংস হবে। এ আয়াতের ব্যাখ্যায় তাবারী ঠিক সেই কথাটাই আবার তুলে আনেন। পাঠক তাই দেখতে পায়, ধ্বংস এসে পড়েছে ঠিক তার অহংকারের কথার উপর। কুরতুবী ক্রিয়াটি যেভাবে পড়েন, তাতে ধীরে ধীরে ক্ষয় হতে দেখার কোনো সুযোগ ছিল না। শেষটা এল অন্ধকারে, ধরা পড়ল ভোরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Palms Turned Over",
          "bn": "উল্টে-পাল্টে দেখা দুই হাত"
        },
        "p": [
          {
            "en": "Yuqallibu kaffayhi: he turns his two palms over. At-Tabari explains it as turning them back to front, zahran li-batn, out of longing and grief at the loss of what he had spent. He then gives the report through Bishr from Qatada that it means he claps his palms, yusaffiqu, in anguish over what had slipped from him. Ibn Kathir carries the same words of Qatada: he struck his palms together in regret and sorrow over the wealth that had gone.",
            "bn": "ইউকাল্লিবু কাফফাইহি: সে তার দুই হাতের তালু উল্টাতে-পাল্টাতে লাগল। তাবারী ব্যাখ্যা করেন, হাতের পিঠ একবার উপরে, একবার নিচে, যা খরচ করেছিল তা হারিয়ে যাওয়ার আফসোস আর কষ্টে। এরপর তিনি বিশরের সূত্রে কাতাদার বর্ণনা আনেন, এর মানে সে হাতে হাত মারছিল। যা তার হাতছাড়া হয়ে গেছে, তার জন্য সে ছটফট করছিল। ইবন কাসীরও কাতাদার একই কথা উদ্ধৃত করেন: চলে যাওয়া সম্পদের জন্য আফসোস আর দুঃখে সে দুই হাতের তালু একসাথে ঠুকছিল।"
          },
          {
            "en": "Al-Baghawi joins the two pictures: he strikes one hand on the other and turns his palms back to front, in sorrow and longing. Al-Qurtubi describes it as striking one hand against the other in remorse, because that is what a regretful person does. Al-Jalalayn speaks of wringing the hands out of regret and anguish. The Qur'an uses a related picture of the hands elsewhere: in 25:27 the wrongdoer bites on his hands and says, would that I had taken a path with the Messenger.",
            "bn": "বাগাভী দুটি ছবি একসাথে জুড়ে দেন। সে এক হাত দিয়ে আরেক হাতে মারছিল, আবার হাতের তালু উল্টে-পাল্টে দেখছিল, দুঃখ আর আফসোসে। কুরতুবীর বর্ণনায় সে অনুতাপে এক হাত আরেক হাতে মারছিল, কারণ অনুতপ্ত মানুষ এমনটাই করে। জালালাইন বলে, আফসোস আর যন্ত্রণায় সে হাত কচলাচ্ছিল। হাতের কাছাকাছি এক ছবি কুরআনের অন্য জায়গাতেও আছে। ২৫:২৭ আয়াতে জালিম নিজের দুই হাত কামড়ায় আর বলে, হায়, আমি যদি রাসূলের সাথে একই পথ ধরতাম!"
          },
          {
            "en": "Al-Qurtubi records a second reading, introduced with qila, it is said: that he was turning over his property and finding nothing in it to make up for what he had spent. The hand, he explains, can stand for ownership, as when Arabs say there is wealth in his hand, meaning in his possession. On that reading the palms are his holdings, searched over and over for anything left. Either way the verse leaves a man staring at his own hands, empty.",
            "bn": "কুরতুবী 'কীলা', অর্থাৎ বলা হয়, কথাটি দিয়ে দ্বিতীয় এক ব্যাখ্যাও আনেন। সে নাকি নিজের মালিকানার সবকিছু উল্টে-পাল্টে দেখছিল, অথচ যা খরচ করেছে তার বদলে কিছুই খুঁজে পাচ্ছিল না। তিনি বুঝিয়ে দেন, হাত দিয়ে মালিকানাও বোঝানো হয়। আরবরা বলে, তার হাতে সম্পদ আছে, মানে তার মালিকানায় আছে। এ ব্যাখ্যায় হাতের তালু মানে তার সহায়-সম্পত্তি, যা সে বারবার হাতড়ে দেখছিল কিছু বাকি আছে কি না। যেভাবেই পড়া হোক, আয়াত আমাদের দেখায় একজন মানুষকে, যে নিজের খালি হাতের দিকে তাকিয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sum He Had Spent",
          "bn": "খরচের হিসাবটুকু"
        },
        "p": [
          {
            "en": "Notice what the verse says he was grieving: 'ala ma anfaqa fiha, over what he had spent on it. Not first the fruit, nor the beauty of the place, but the outlay. As-Sa'di reads it as the many worldly expenditures he had made on the garden, which had dwindled and vanished with nothing left in return. Al-Qurtubi adds a note on the wording: one says both anfaqtu fi hadhihi d-dar and anfaqtu 'alayha, I spent in this house and I spent on it.",
            "bn": "আয়াত খেয়াল করে দেখুন, সে কিসের জন্য শোক করছিল: 'আলা মা আনফাকা ফীহা, বাগানে যা খরচ করেছিল তার জন্য। প্রথমে ফলের জন্য নয়, জায়গাটার সৌন্দর্যের জন্যও নয়, ঢেলে দেওয়া টাকার জন্য। সা'দী এর অর্থ করেন, বাগানের পেছনে দুনিয়াবি যত খরচ সে করেছিল, সব মিলিয়ে গেল, বিনিময়ে কিছুই রইল না। কুরতুবী শব্দের ব্যবহার নিয়ে একটি কথা যোগ করেন। আরবিতে দুভাবেই বলা চলে: আনফাকতু ফী হাযিহিদ দার, আর আনফাকতু 'আলাইহা। অর্থাৎ এই ঘরে খরচ করেছি, এই ঘরের জন্য খরচ করেছি।"
          },
          {
            "en": "The detail shows what had held the man's heart. The garden described from 18:32 on had been an investment as much as a gift, and its owner had measured himself by it, telling his companion in 18:34 that he had more wealth than him and a mightier following. When the garden fell, the measure fell with it. The verse does not mock his grief. It reports it plainly, and lets the reader notice that the first thing he reached for was the account.",
            "bn": "ছোট্ট এই খুঁটিনাটি দেখিয়ে দেয়, লোকটার মন কিসে আটকে ছিল। ১৮:৩২ থেকে যে বাগানের বর্ণনা, তা তার কাছে যতটা দান, ততটাই পুঁজি। নিজেকে সে মাপত ওই বাগান দিয়েই। ১৮:৩৪ আয়াতে সঙ্গীকে সে বলেছিল, তোমার চেয়ে আমার সম্পদ বেশি, আমার লোকবলও বেশি। বাগান ভেঙে পড়ল, সঙ্গে ভেঙে পড়ল তার নিজেকে মাপার মানদণ্ডও। আয়াত তার শোক নিয়ে ঠাট্টা করে না। সোজাসুজি জানিয়ে দেয়। পাঠক নিজেই লক্ষ করে, সবার আগে তার মনে এসেছিল টাকার হিসাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Fallen on Its Trellises",
          "bn": "মাচার উপরেই ধসে পড়া"
        },
        "p": [
          {
            "en": "Wa-hiya khawiyatun 'ala 'urushiha: while it lay fallen in upon its trellises. At-Tabari glosses it as empty, standing over its plants and its structures. Al-Qurtubi gives two senses together, empty and collapsed one part upon another, and traces the word: khawat an-nujum is said of stars that set without bringing their expected rain, and khawat ad-dar of a house left empty, as in 27:52: those are their houses, empty, because of the wrong they did.",
            "bn": "ওয়া হিয়া খাবিয়াতুন 'আলা 'উরূশিহা: আর তা নিজের মাচাগুলোর উপর ধসে পড়ে ছিল। তাবারী বলেন, এর মানে বাগানটি খালি হয়ে গেল, পড়ে রইল নিজের গাছপালা আর কাঠামোর উপর। কুরতুবী দুটি অর্থ একসাথে দেন: খালি, আর একটার উপর আরেকটা ভেঙে পড়া। শব্দটার উৎসও তিনি দেখান। যে তারা অস্ত যায় অথচ আশা করা বৃষ্টি আনে না, তাকে বলা হয় খাওয়াতিন নুজূম। আর ঘর জনশূন্য হলে বলা হয় খাওয়াতিদ দার। যেমন ২৭:৫২ আয়াতে: ওই তো তাদের ঘরবাড়ি, তাদের জুলুমের কারণে খালি পড়ে আছে।"
          },
          {
            "en": "Al-Baghawi says khawiya means fallen and takes 'urush as roofs. Al-Jalalayn gives the order of the fall: the trellises that held up the vines collapsed first, and the vines came down after them. The Muyassar puts it plainly: it lay empty, part of it fallen upon part. What had lifted the vines now lay beneath them. Al-Qurtubi calls this ruin of fruit and root together among the greatest of blights, a requital for his transgression.",
            "bn": "বাগাভী বলেন, খাবিয়া মানে ভেঙে পড়া, আর 'উরূশ মানে ছাদ। জালালাইন পতনের ক্রমটাও বলে দেয়। আঙুরলতা যে মাচায় ভর দিয়ে ছিল, আগে সেগুলো ভাঙল, তারপর লতাগুলো তার উপর পড়ল। মুয়াসসার সাদা কথায় বলে: বাগান খালি পড়ে রইল, এক অংশ আরেক অংশের উপর পড়ে। যে খুঁটি লতাকে তুলে ধরেছিল, সেটাই এখন লতার নিচে চাপা। কুরতুবী বলেন, এখানে ফল আর গোড়া দুটোই একসাথে ধ্বংস হলো। তাঁর মতে এ সবচেয়ে বড় দুর্যোগগুলোর একটি, তার সীমালঙ্ঘনের বদলা।"
          },
          {
            "en": "The same phrase, khawiyatun 'ala 'urushiha, occurs twice more in the Qur'an. In 2:259 it describes a town that a man passed by, and he wondered how Allah would give it life after its death. In 22:45 it describes towns destroyed while they were doing wrong, leaving an idle well and a lofty palace. Here the words for a ruined township are spent on one man's private garden.",
            "bn": "খাবিয়াতুন 'আলা 'উরূশিহা কথাটি কুরআনে আরও দুবার এসেছে। ২:২৫৯ আয়াতে এক জনপদের বর্ণনায়, যার পাশ দিয়ে একজন যাচ্ছিল আর ভাবছিল, মরে যাওয়ার পর আল্লাহ একে কীভাবে জীবিত করবেন। ২২:৪৫ আয়াতে সেসব জনপদের বর্ণনায়, যেগুলো জুলুমে লিপ্ত থাকা অবস্থায় ধ্বংস করা হয়েছিল, পড়ে ছিল অকেজো কূপ আর সুউচ্চ প্রাসাদ। আর এখানে ধ্বংস হওয়া জনপদের সেই ভাষাই ব্যবহার হয়েছে একজন মানুষের নিজের বাগানের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "His Friend's Words, Borrowed",
          "bn": "বন্ধুর কথাই তার মুখে"
        },
        "p": [
          {
            "en": "Then he says: ya laytani lam ushrik bi-rabbi ahada, would that I had not associated anyone with my Lord. These are his believing companion's words from 18:38, wa la ushriku bi-rabbi ahada, I do not associate anyone with my Lord, returned almost word for word and turned into a wish about the past. The man who had argued against the creed now recites it. The Qur'an lets the two sentences echo across four verses, one spoken in time and one too late.",
            "bn": "এরপর সে বলে: ইয়া লাইতানী লাম উশরিক বিরাব্বী আহাদা, হায়, আমি যদি আমার রবের সাথে কাউকে শরীক না করতাম! ১৮:৩৮ আয়াতে তার মুমিন সঙ্গী বলেছিল, ওয়া লা উশরিকু বিরাব্বী আহাদা, আমি আমার রবের সাথে কাউকে শরীক করি না। প্রায় হুবহু সেই কথাই ফিরে এসেছে, শুধু অতীত নিয়ে এক আফসোসের রূপে। যে লোক এই আকীদার বিরুদ্ধে তর্ক করেছিল, এখন সে নিজেই তা মুখে আনছে। চারটি আয়াতের ব্যবধানে কুরআন দুটি বাক্যকে পাশাপাশি বাজিয়ে দেয়। একটি বলা হয়েছিল সময় থাকতে, অন্যটি সময় পেরিয়ে যাওয়ার পর।"
          },
          {
            "en": "What had his shirk been? Nowhere in these verses does he say he worshipped an idol; in 18:36 he even speaks of being returned to my Lord. Maududi, in Tafhim al-Qur'an as given on quranx, writes that unbelief is not confined to denying God's existence. Arrogance, pride and denial of the Hereafter are kufr too. Whoever takes his wealth as the fruit of his own power, lasting and unaccountable, acknowledges Allah as a Being, not as his Master.",
            "bn": "তার শিরকটা আসলে কী ছিল? এই আয়াতগুলোর কোথাও সে বলেনি যে মূর্তিপূজা করত। ১৮:৩৬ আয়াতে বরং সে বলে, যদি আমাকে আমার রবের কাছে ফিরিয়ে নেওয়া হয়। কুরআনএক্স-এ দেওয়া তাফহীমুল কুরআনে মওদূদী লেখেন, কুফর শুধু আল্লাহর অস্তিত্ব অস্বীকারে সীমাবদ্ধ নয়। অহংকার, দম্ভ আর আখিরাত অস্বীকারও কুফর। যে নিজের সম্পদকে ভাবে নিজের ক্ষমতার ফল, চিরস্থায়ী, কারও কাছে জবাবদিহি নেই, সে আল্লাহকে সত্তা হিসেবে মানে, নিজের মালিক হিসেবে মানে না।"
          },
          {
            "en": "The Muyassar and al-Qurtubi both gloss the wish in that direction. In al-Qurtubi's words: would that I had recognised Allah's blessings upon me, and known that they came by Allah's power, and had not disbelieved in Him. On this reading the fault lay in crediting the garden to himself and his means rather than to its Giver. His companion had urged the cure in 18:39: on entering the garden, to say ma sha' Allah.",
            "bn": "মুয়াসসার আর কুরতুবী দুজনেই আফসোসের কথাটা এ দিকেই ব্যাখ্যা করেন। কুরতুবীর ভাষায়: হায়, আমি যদি আমার উপর আল্লাহর নিয়ামতগুলো চিনতাম, জানতাম যে সেগুলো আল্লাহর কুদরতেই এসেছে, আর তাঁর সাথে কুফরি না করতাম! এ ব্যাখ্যায় দোষটা ছিল বাগানকে দাতার দান না ভেবে নিজের আর নিজের উপায়-উপকরণের কৃতিত্ব মনে করায়। ১৮:৩৯ আয়াতে সঙ্গী এর প্রতিকারও বলে দিয়েছিল: বাগানে ঢোকার সময় বলো, মা শা আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Repentance, or Grief at Loss?",
          "bn": "তওবা, নাকি শুধু ক্ষতির শোক?"
        },
        "p": [
          {
            "en": "Was this regret a repentance that availed him, or only grief at what was gone? The texts fetched for this verse lean in the same direction, while differing on what the regret was for and when it was voiced. The Muyassar, after describing him turning his palms in sorrow and remorse, ends: this is regret from him at a time when regret does not benefit him. Al-Qurtubi closes his comment on the verse with the same sentence, word for word.",
            "bn": "এই আফসোস কি এমন তওবা ছিল যা তার কাজে এসেছিল, নাকি শুধু হারানো জিনিসের শোক? এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো একই দিকে ঝোঁকে। তবে আফসোসটা কিসের জন্য, আর কখন বলা, তা নিয়ে তাদের মধ্যে ভিন্নতা আছে। মুয়াসসার প্রথমে বলে, দুঃখ আর অনুতাপে সে হাত উল্টাচ্ছিল। তারপর শেষ করে এই কথায়: এ তার এমন সময়ের আফসোস, যখন আফসোস আর কোনো কাজে আসে না। কুরতুবীও এ আয়াতের আলোচনা শেষ করেন হুবহু এই বাক্য দিয়ে।"
          },
          {
            "en": "As-Sa'di draws a distinction. He says the man regretted his worldly spending, which had vanished with nothing in return, and that he also regretted his shirk and his evil, which is why he said, would that I had not associated anyone with my Lord. On his reading the regret reached the root, not only the loss. In the text fetched he does not say whether that regret was accepted, and the article does not supply an answer he did not give.",
            "bn": "সা'দী এখানে একটি পার্থক্য দেখান। তাঁর মতে লোকটি আফসোস করেছিল দুনিয়ার সেই খরচের জন্য, যা বিনিময়ে কিছু না রেখেই মিলিয়ে গেল। আবার আফসোস করেছিল নিজের শিরক আর মন্দ কাজের জন্যও। এজন্যই সে বলেছিল, হায়, আমি যদি আমার রবের সাথে কাউকে শরীক না করতাম! সা'দীর পাঠে আফসোস শুধু ক্ষতিতে থামেনি, গোড়া পর্যন্ত পৌঁছেছিল। তবে সংগ্রহ করা লেখায় তিনি বলেননি সেই আফসোস কবুল হয়েছিল কি না। তিনি যে উত্তর দেননি, এ লেখাও তা বানিয়ে দেবে না।"
          },
          {
            "en": "At-Tabari reads the wish further ahead. He calls it the wish of this disbeliever after his garden was struck, then says it means that when he perishes, his world gone and he left alone with his deeds, he would wish he had never disbelieved. Tanwir al-Miqbas, the commentary attributed to Ibn Abbas, places the saying on the Day of Judgement. None of the commentators fetched says the regret saved him, and 18:43 goes on to state that no party helped him, nor could he help himself.",
            "bn": "তাবারী আফসোসটাকে আরও সামনের দিকে নিয়ে পড়েন। তিনি বলেন, বাগানে বিপদ আসার পর এ ছিল ওই কাফিরের কামনা। তারপর যোগ করেন, এর মানে হলো: যখন সে মারা যাবে, তার দুনিয়া চলে যাবে, আর সে একা থাকবে শুধু নিজের আমল নিয়ে, তখন সে চাইবে, যদি কখনো কুফরি না করত! ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাস কথাটিকে কিয়ামতের দিনের বলে উল্লেখ করে। সংগ্রহ করা কোনো তাফসীরই বলেনি যে এই আফসোস তাকে বাঁচিয়েছিল। আর ১৮:৪৩ আয়াত জানিয়ে দেয়, কোনো দল তাকে সাহায্য করেনি, সে নিজেও নিজেকে রক্ষা করতে পারেনি।"
          },
          {
            "en": "Ibn Kathir, reaching 18:44 in the same passage, explains one reading of al-walayah as everyone, believer or disbeliever, turning to Allah in submission when the punishment comes. Beside it he sets 40:84, where people who saw Our might said, we believe in Allah alone, and Pharaoh's words at drowning in 10:90 and 10:91. The next verse, 40:85, says their belief did not benefit them once they had seen it.",
            "bn": "একই আলোচনায় ১৮:৪৪ আয়াতে পৌঁছে ইবন কাসীর আল-ওয়ালায়া শব্দের এক কিরাআতের ব্যাখ্যা দেন। শাস্তি যখন এসে পড়ে, তখন মুমিন হোক বা কাফির, সবাই আনুগত্য নিয়ে আল্লাহর দিকে ফেরে। এর পাশে তিনি রাখেন ৪০:৮৪ আয়াত, যেখানে আমার শাস্তি দেখে লোকেরা বলেছিল, আমরা এক আল্লাহর উপর ঈমান আনলাম। সাথে রাখেন ডুবে যাওয়ার মুহূর্তে ফিরআউনের কথা, ১০:৯০ ও ১০:৯১ আয়াতে। পরের আয়াত ৪০:৮৫ বলে, শাস্তি দেখে ফেলার পর তাদের ঈমান তাদের কোনো কাজে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Regret While It Still Counts",
          "bn": "যে আফসোস এখনো কাজে লাগে"
        },
        "p": [
          {
            "en": "None of the tafsir texts fetched for this verse attaches a hadith to it. A general narration, not attached to this verse, sets the other side of regret beside it. Ibn Majah (4252) records from Ibn Ma'qil: I entered with my father upon 'Abdullah, and I heard him say: The Messenger of Allah ﷺ said, Regret is repentance. My father said: Did you hear the Prophet ﷺ say, Regret is repentance? He said: Yes. Ibn Majah gives no grading.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সাথে কোনো হাদীস যুক্ত করেনি। এ আয়াতের সাথে যুক্ত নয়, এমন একটি সাধারণ বর্ণনা আফসোসের অন্য দিকটা সামনে আনে। ইবন মাজাহ (৪২৫২) ইবন মা'কিল থেকে বর্ণনা করেন: আমি আমার বাবার সাথে আবদুল্লাহ (রাঃ)-এর কাছে গেলাম, আর তাঁকে বলতে শুনলাম, রাসূলুল্লাহ ﷺ বলেছেন, অনুতাপই তওবা। আমার বাবা তাঁকে জিজ্ঞেস করলেন, আপনি কি নবী ﷺ-কে বলতে শুনেছেন, অনুতাপই তওবা? তিনি বললেন, হ্যাঁ। ইবন মাজাহ এর কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Set beside the verse, the narration does not change the parable's ending. It shows why the timing in 40:85 matters. The feeling the garden's owner reached too late is, in the narration's words, repentance itself. His companion had offered him the right words while the vines still stood, and he waved them away. A reader whose garden still stands can say those words now.",
            "bn": "আয়াতের পাশে রাখলেও বর্ণনাটি উপমার শেষটা বদলায় না। বরং বোঝায়, ৪০:৮৫ আয়াতে সময়ের কথাটা কেন এত গুরুত্বপূর্ণ। বাগানের মালিক যে অনুভূতিতে পৌঁছেছিল দেরিতে, বর্ণনার ভাষায় সেটাই তওবা। লতাগুলো যখনো দাঁড়িয়ে, তখনই সঙ্গী তাকে সঠিক কথাটা দিয়েছিল, আর সে তা উড়িয়ে দিয়েছিল। যার বাগান এখনো দাঁড়িয়ে আছে, সে কথাটা এখনই বলতে পারে।"
          },
          {
            "en": "This needs saying plainly. The owner of the two gardens is a parable struck in 18:32, and this verse describes what befell him within it. It names no one living and licenses nothing against any person or community today. Nor does it let anyone point at a neighbour's failed harvest or lost business and call it a punishment; why a loss comes is known to Allah. The verse is a mirror, held up to the reader's own garden and the reader's own heart.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। দুই বাগানের মালিক ১৮:৩২ আয়াতে বলা এক উপমা। এ আয়াত বর্ণনা করে সেই উপমার ভেতরে তার কী হয়েছিল, এর বেশি কিছু নয়। আজকের কোনো জীবিত মানুষের নাম এতে নেই। কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতিও এ আয়াত দেয় না। প্রতিবেশীর ফসল নষ্ট হলে বা ব্যবসা ডুবলে আঙুল তুলে সেটাকে শাস্তি বলার অধিকারও এ থেকে মেলে না। কোনো ক্ষতি কেন আসে, তা আল্লাহই জানেন। আয়াতটি এক আয়না, পাঠকের নিজের বাগান আর নিজের মনের সামনে ধরা।"
          }
        ]
      }
    ]
  },
  "18:43": {
    "sections": [
      {
        "h": {
          "en": "No Band Came Running",
          "bn": "কোনো দল ছুটে এল না"
        },
        "p": [
          {
            "en": "Wa lam takun lahu fi'atun yansurunahu min duni Llahi wa ma kana muntasira: and there was for him no party to help him besides Allah, nor could he help himself. Eleven Arabic words, and they come straight after the ruin of the garden and the owner's wish in 18:42, which this article does not retell. The parable, struck in 18:32, has moved from the vines to the man, and now from the man to the people around him. The verse records what they did when the blow fell, which was nothing.",
            "bn": "ওয়া লাম তাকুন লাহু ফিআতুন ইয়ানসুরূনাহু মিন দূনিল্লাহি ওয়া মা কানা মুনতাসিরা: আল্লাহ ছাড়া তাকে সাহায্য করার কোনো দল ছিল না, আর সে নিজেও নিজেকে রক্ষা করতে পারল না। আরবিতে মোট ১১টি শব্দ। এগুলো আসে বাগান ধ্বংস হওয়া আর ১৮:৪২ আয়াতে মালিকের আফসোসের ঠিক পরে। সে কাহিনি এখানে আর বলা হবে না। ১৮:৩২ আয়াতে যে দৃষ্টান্তের শুরু, তার নজর আঙুরলতা থেকে সরে এসেছিল মানুষটির দিকে। এখন সরে যায় তার চারপাশের লোকজনের দিকে। আঘাত যখন এল, তারা কী করল, আয়াত তা লিখে রাখে। উত্তর হল, কিছুই না।"
          },
          {
            "en": "The sentence has two halves, and each closes a door. The first says that no group came to his aid from outside. The second says that he had no strength of his own to fall back on. Between them they cover every helper a person might picture, and the phrase min duni Llah, besides Allah, marks the one it sets apart. The commentators spend their words on three questions: who the fi'ah was, what help against Allah could mean, and what the word muntasir describes.",
            "bn": "বাক্যটির দুটি ভাগ, আর প্রতিটি ভাগ একটি করে দরজা বন্ধ করে। প্রথম ভাগ বলে, বাইরে থেকে কোনো দল তার সাহায্যে আসেনি। দ্বিতীয় ভাগ বলে, ভর দেওয়ার মতো নিজের কোনো শক্তিও তার ছিল না। মানুষ যত রকম সাহায্যকারীর কথা ভাবতে পারে, দুই ভাগ মিলে সবগুলোকেই ঢেকে ফেলে। আর মিন দূনিল্লাহ, আল্লাহ ছাড়া, কথাটি আলাদা করে রাখে একজনকে। তাফসীরকারদের আলোচনা ঘোরে তিনটি প্রশ্ন ঘিরে: ফিআহ কারা ছিল, আল্লাহর বিরুদ্ধে সাহায্য বলতে কী বোঝায়, আর মুনতাসির শব্দটি কোন অবস্থার নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "The Men He Had Counted",
          "bn": "যাদের সে গুনে রেখেছিল"
        },
        "p": [
          {
            "en": "The verse looks back to a boast. In 18:34 the owner told his companion, ana aktharu minka malan wa a'azzu nafara, I have more wealth than you and am mightier in men. In 18:39 the companion granted that the owner saw him as less in wealth and children. The commentators read 18:43 as the answer to that boast. Ibn Kathir explains the fi'ah as a clan or children, as he had boasted of them and sought might through them. The Muyassar says: no group of those he had boasted of, to shield him from Allah's punishment that came down on him.",
            "bn": "আয়াতটি পেছনে ফিরে তাকায় একটি অহংকারের দিকে। ১৮:৩৪ আয়াতে মালিক তার সাথীকে বলেছিল, আনা আকসারু মিনকা মালাও ওয়া আআয্যু নাফারা: ধনে আমি তোমার চেয়ে বেশি, লোকবলেও বেশি শক্তিশালী। ১৮:৩৯ আয়াতে সাথী মেনে নেন, মালিক তাঁকে ধনে আর সন্তানে নিজের চেয়ে কম দেখে। তাফসীরকারেরা ১৮:৪৩ আয়াতকে পড়েন সেই অহংকারের জবাব হিসেবে। ইবন কাসীরের ব্যাখ্যায় ফিআহ মানে গোষ্ঠী বা সন্তান, যাদের নিয়ে সে গর্ব করত আর যাদের দিয়ে নিজের দাপট খুঁজত। মুয়াসসার বলে: যাদের নিয়ে সে গর্ব করত, তাদের এমন কোনো দল ছিল না যারা তার উপর নেমে আসা আল্লাহর শাস্তি ঠেকাবে।"
          },
          {
            "en": "As-Sa'di quotes the boast itself. When the punishment came down on his garden, he writes, all that he used to boast of went from him, in his words to his companion, I have more wealth than you and am mightier in men. They repelled nothing of the punishment from him, at the very time he needed them most. Al-Qurtubi names who they were. There was no clan to shield him from Allah's punishment, he says, and those he had boasted of, the servants and the children, strayed from him.",
            "bn": "সা'দী সরাসরি সেই অহংকারের কথাটাই উদ্ধৃত করেন। তিনি লেখেন, বাগানে শাস্তি নেমে আসতেই সে যা নিয়ে গর্ব করত, সব তার কাছ থেকে চলে গেল। সাথীকে বলা তার সেই কথা: ধনে আমি তোমার চেয়ে বেশি, লোকবলেও বেশি শক্তিশালী। যখন তাদের সবচেয়ে বেশি দরকার, ঠিক তখনই তারা শাস্তির কিছুই তার উপর থেকে সরাতে পারেনি। কুরতুবী জানিয়ে দেন তারা কারা। তাঁর কথায়, আল্লাহর শাস্তি থেকে তাকে বাঁচানোর মতো কোনো গোষ্ঠী ছিল না। আর যে চাকর-বাকর আর সন্তানদের নিয়ে সে গর্ব করত, তারা তার কাছ থেকে হারিয়ে গেল।"
          },
          {
            "en": "The two halves of the boast fall in turn. The wealth was struck in 18:42; here the men drop out of the account. The verse does not say they died, only that none of them came. Al-Qurtubi's verb dalla, strayed or went missing, and as-Sa'di's dhahaba, went, describe their absence at the hour of need. They say nothing about what became of them afterwards, and neither does the Qur'an.",
            "bn": "অহংকারের দুই অংশ একে একে ভেঙে পড়ে। ধন ধ্বংস হয়েছিল ১৮:৪২ আয়াতে, আর এখানে লোকবল হিসাব থেকে বাদ পড়ে যায়। আয়াত বলে না যে তারা মারা গিয়েছিল। শুধু বলে, তাদের কেউ আসেনি। কুরতুবীর ক্রিয়াপদ দাল্লা, অর্থাৎ হারিয়ে যাওয়া বা পথ ভুলে সরে পড়া, আর সা'দীর যাহাবা, অর্থাৎ চলে যাওয়া, দুটোই দরকারের মুহূর্তে তাদের না-থাকার বর্ণনা। পরে তাদের কী হল, এ দুই শব্দ সে কথা বলে না। কুরআনও বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fi'ah and Its Plural Verb",
          "bn": "ফিআহ আর তার বহুবচন ক্রিয়া"
        },
        "p": [
          {
            "en": "At-Tabari glosses fi'ah as jama'ah, a group, and supports it with a half-line of the poet al-'Ajjaj. He then gives those who read it more narrowly. Mujahid, by two chains, one through Ibn Abi Najih and one through Ibn Jurayj, said: his clan. Qatada said: troops who would help him. At-Tabari adds that the people of interpretation say what he says, and where some of them word it differently, their meaning matches his. Al-Baghawi's gloss is the same single word, jama'ah.",
            "bn": "তাবারী ফিআহ শব্দের অর্থ করেন জামাআহ, অর্থাৎ দল। সমর্থনে আনেন কবি আজ্জাজের একটি পঙ্‌ক্তির অর্ধেক। এরপর উল্লেখ করেন তাঁদের কথা, যাঁরা শব্দটিকে আরও সরু অর্থে পড়েছেন। মুজাহিদ দুটি সনদে, একটি ইবন আবী নাজীহের মাধ্যমে আর একটি ইবন জুরাইজের মাধ্যমে, বলেছেন: তার গোষ্ঠী। কাতাদা বলেছেন: সৈন্যদল, যারা তাকে সাহায্য করত। তাবারী যোগ করেন, তাফসীরবিদেরা তাঁর মতোই বলেন। কেউ কেউ ভিন্ন ভাষায় বললেও তাঁদের অর্থ তাঁর অর্থেরই মতো। বাগাভীর ব্যাখ্যাও সেই একই শব্দ: জামাআহ।"
          },
          {
            "en": "Al-Qurtubi describes the fi'ah as a party and a group that a man takes refuge with. He derives the word from the verb fa'a, its final ha' standing in for a letter lost from the middle, and gives its plurals as fi'un and fi'at, on the pattern of shiyat, lidat and mi'at. He also notes that the verb is plural, yansurunahu, they help him, where a singular tansuruhu would have followed the word; it follows the meaning, since a fi'ah is a number of people. He records, too, Sibawayh's preferred parsing of the clause, which Abu l-'Abbas disputed, citing 112:4.",
            "bn": "কুরতুবীর বর্ণনায় ফিআহ হল এমন দল ও জামাআত, মানুষ যাদের কাছে আশ্রয় নেয়। তিনি শব্দটিকে ফা-আ ক্রিয়া থেকে উদ্ভূত বলেন। শেষের হা এসেছে মাঝখান থেকে ঝরে পড়া একটি হরফের বদলে। বহুবচন হিসেবে দেন ফিউন আর ফিআত, শিয়াত, লিদাত ও মিআতের ধাঁচে। তিনি আরও দেখান, ক্রিয়াটি বহুবচন: ইয়ানসুরূনাহু, তারা তাকে সাহায্য করে। শব্দের রূপ ধরলে একবচন তানসুরুহু হত। কিন্তু ক্রিয়াটি অর্থ ধরে চলেছে, কারণ ফিআহ মানে কয়েকজন মানুষ। বাক্যটির গঠন নিয়ে সীবাওয়াইহের পছন্দের বিশ্লেষণও তিনি উল্লেখ করেন, যার সঙ্গে আবুল আব্বাস দ্বিমত করেছেন ১১২:৪ আয়াতের দলিলে।"
          },
          {
            "en": "For the reader the plural is the part that stays. A fi'ah is not an abstraction but a number of people, each of whom might have stepped forward. The verb counts them as many, and the sentence still says that none of them helped. A boast built on numbers is answered by a verb that keeps the numbers in view while it records that they came to nothing.",
            "bn": "পাঠকের মনে যেটা থেকে যায়, তা এই বহুবচন। ফিআহ কোনো বিমূর্ত ধারণা নয়। কয়েকজন রক্তমাংসের মানুষ, যাদের প্রত্যেকেই এগিয়ে আসতে পারত। ক্রিয়াপদ তাদের গোনে অনেক বলে, তবু বাক্য জানায়, তাদের কেউ সাহায্য করেনি। সংখ্যার উপর দাঁড়ানো অহংকারের জবাব দেয় এমন এক ক্রিয়া, যা সংখ্যাটাকে চোখের সামনে রেখেই লিখে দেয় যে সে সংখ্যা কোনো কাজে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Shielded From Whose Punishment?",
          "bn": "কার শাস্তি থেকে আড়াল?"
        },
        "p": [
          {
            "en": "What kind of help did he lack? At-Tabari explains yansurunahu min duni Llah as: they would hold him safe from Allah's penalty and Allah's punishment, when He penalised and punished him. Al-Baghawi says the same in fewer words: they would hold him safe from Allah's punishment. The Muyassar speaks of Allah's punishment that came down on him. In all three, the help in question is not help in some quarrel with neighbours. It is protection against what Allah Himself had sent.",
            "bn": "কোন ধরনের সাহায্য তার ছিল না? তাবারী ইয়ানসুরূনাহু মিন দূনিল্লাহ কথাটির ব্যাখ্যা দেন এভাবে: আল্লাহ যখন তাকে শাস্তি দেবেন, তখন তারা তাকে আল্লাহর দণ্ড আর আযাব থেকে আগলে রাখবে। বাগাভী একই কথা বলেন আরও কম শব্দে: তারা তাকে আল্লাহর আযাব থেকে আগলে রাখবে। মুয়াসসার বলে, তার উপর নেমে আসা আল্লাহর শাস্তির কথা। তিনজনের কারও ব্যাখ্যাতেই এটা প্রতিবেশীর সঙ্গে কোনো ঝগড়ায় সাহায্যের প্রসঙ্গ নয়। প্রসঙ্গ হল, আল্লাহ নিজে যা পাঠিয়েছেন, তার হাত থেকে রক্ষা।"
          },
          {
            "en": "Nothing in the verse blames the clan or the servants for staying away. Its point is not that his people were disloyal. It is that the help he needed was help against Allah's punishment, and no clan, troop or household can give that, however loyal it is. The phrase min duni Llah, besides Allah, measures every helper the commentators name against Him. Placed beside His decree they did not stand, and the boast of 18:34 had assumed that they would.",
            "bn": "গোষ্ঠী বা চাকর-বাকর দূরে সরে ছিল বলে আয়াত তাদের দোষ দেয় না। তার লোকজন বিশ্বাসঘাতকতা করেছিল, এটা আয়াতের কথা নয়। কথা হল, তার দরকার ছিল আল্লাহর শাস্তির বিরুদ্ধে সাহায্য। আর সে সাহায্য কোনো গোষ্ঠী, সৈন্যদল বা পরিবার দিতে পারে না, তারা যত অনুগতই হোক। মিন দূনিল্লাহ, আল্লাহ ছাড়া, কথাটি তাফসীরকারদের নাম নেওয়া প্রত্যেক সাহায্যকারীকে মাপে তাঁর পাশে রেখে। তাঁর ফয়সালার সামনে তারা টিকল না। অথচ ১৮:৩৪ আয়াতের অহংকার ধরে নিয়েছিল, তারা টিকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Muntasir: Holding Off or Winning Back",
          "bn": "মুনতাসির: ঠেকানো, না ফিরে পাওয়া"
        },
        "p": [
          {
            "en": "The second half, wa ma kana muntasira, turns from the others to the man himself. Qatada, by at-Tabari's chain and again in al-Qurtubi, glosses muntasir in one word: mumtani', able to hold himself safe. At-Tabari spells it out: he was not able to hold himself safe from Allah's punishment when Allah punished him. The Muyassar adds the means he might have used: he could not hold himself safe by himself and his own strength.",
            "bn": "দ্বিতীয় ভাগ, ওয়া মা কানা মুনতাসিরা, অন্যদের ছেড়ে এবার মানুষটির নিজের দিকে ফেরে। তাবারীর সনদে কাতাদা, আর কুরতুবীতেও কাতাদা, মুনতাসির শব্দের অর্থ দেন একটিমাত্র শব্দে: মুমতানি, অর্থাৎ নিজেকে নিরাপদে আগলে রাখতে সক্ষম। তাবারী খুলে বলেন: আল্লাহ যখন তাকে শাস্তি দিলেন, তখন সে নিজেকে আল্লাহর আযাব থেকে বাঁচিয়ে রাখতে পারেনি। মুয়াসসার জুড়ে দেয়, কী দিয়ে সে চেষ্টা করতে পারত: নিজের সত্তা আর নিজের শক্তি দিয়েও সে নিজেকে রক্ষা করতে পারেনি।"
          },
          {
            "en": "Al-Baghawi gives two words, mumtani'an muntaqiman, holding himself safe and taking redress, and explains: he was not able to help himself. Then he records, under qila, it is said, a second reading: he was not able to bring back what had gone from him. Al-Qurtubi records the same second view, also as qila: retrieving a replacement for what had gone. So two senses travel side by side, holding off the blow and winning back what it took, and neither commentator strikes either out.",
            "bn": "বাগাভী দুটি শব্দ দেন, মুমতানিআন মুনতাকিমান: নিজেকে রক্ষা করতে পারা আর প্রতিশোধ নিতে পারা। ব্যাখ্যায় বলেন, সে নিজের পক্ষে দাঁড়াতে পারেনি। তারপর কীলা, অর্থাৎ বলা হয়, শব্দ দিয়ে দ্বিতীয় একটি মত আনেন: যা তার হাত থেকে চলে গেছে, তা ফিরিয়ে আনার সামর্থ্য তার ছিল না। কুরতুবীও এই দ্বিতীয় মত আনেন, তিনিও কীলা দিয়ে: যা গেছে, তার বদলে কিছু ফিরিয়ে নেওয়া। ফলে দুটি অর্থ পাশাপাশি চলে। একটি হল আঘাত ঠেকানো, অন্যটি আঘাতে যা গেছে তা ফেরত পাওয়া। দুই তাফসীরকারের কেউই কোনোটি বাতিল করেন না।"
          },
          {
            "en": "As-Sa'di reads the phrase as a question that answers itself. Nor could he help himself, he writes, and how could he, that is, have helpers against Allah's decree and measure, which, once He carries it out and ordains it, the people of heaven and earth could not remove any part of, were they all to gather for it? On his reading there is nothing to add. What Allah has decreed, no gathering of creatures undoes.",
            "bn": "সা'দী কথাটিকে এমন এক প্রশ্ন হিসেবে পড়েন, যার উত্তর প্রশ্নের ভেতরেই। তিনি লেখেন, সে নিজেকেও রক্ষা করতে পারেনি। পারবেই বা কী করে? অর্থাৎ আল্লাহর ফয়সালা আর তাকদীরের বিরুদ্ধে সাহায্যকারী সে পাবে কোথায়? আল্লাহ যখন তা কার্যকর করেন আর নির্ধারণ করেন, তখন আসমান আর যমীনের সবাই মিলে একজোট হলেও তার এতটুকু সরাতে পারে না। তাঁর পাঠে এরপর আর কিছু বলার থাকে না। আল্লাহ যা ফয়সালা করেছেন, সৃষ্টির কোনো জমায়েত তা উল্টাতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Reciter Pauses",
          "bn": "কারী কোথায় থামবেন"
        },
        "p": [
          {
            "en": "Ibn Kathir records that the reciters differ over where to stop. Some pause on wa ma kana muntasira and begin the next verse with hunalika, there. Others carry hunalika back into this verse and pause after it: nor could he help himself there, that is, at the time when Allah sends the punishment upon him, there was no one to save him. The second pause gives 18:43 a moment. The help failed not in general but at one hour, the hour it was needed.",
            "bn": "ইবন কাসীর জানান, কোথায় থামতে হবে তা নিয়ে কারীদের মধ্যে মতভেদ আছে। কেউ থামেন ওয়া মা কানা মুনতাসিরা-য়, আর পরের আয়াত শুরু করেন হুনালিকা, সেখানে, শব্দ দিয়ে। আবার কেউ হুনালিকা-কে টেনে আনেন এ আয়াতের ভেতরে, থামেন তার পরে। তখন অর্থ দাঁড়ায়: সেখানে সে নিজেকে রক্ষা করতে পারল না। অর্থাৎ আল্লাহ যখন তার উপর শাস্তি পাঠালেন, সেই সময় তাকে বাঁচানোর কেউ ছিল না। এই দ্বিতীয় থামা ১৮:৪৩ আয়াতকে একটি নির্দিষ্ট মুহূর্তে বেঁধে দেয়। সাহায্য ব্যর্থ হয়েছিল সাধারণভাবে নয়, এক বিশেষ সময়ে, যখন তার দরকার ছিল।"
          },
          {
            "en": "Ibn Kathir goes on to the readings of al-walayah and al-haqq in 18:44, with the verses he sets beside them. Those belong to the next verse and are not taken up here. What matters for 18:43 is that both pauses keep its sense. On either reading, when the punishment came, no clan, no troops and no strength of his own stood between the owner of the garden and what had been sent.",
            "bn": "এরপর ইবন কাসীর ১৮:৪৪ আয়াতের আল-ওয়ালায়াহ আর আল-হাক্ক শব্দের বিভিন্ন কিরাআত নিয়ে আলোচনা করেন, পাশে রাখেন আরও কয়েকটি আয়াত। সেগুলো পরের আয়াতের প্রসঙ্গ, এখানে তোলা হচ্ছে না। ১৮:৪৩ আয়াতের জন্য জরুরি কথা হল, দুই রকম থামাতেই অর্থ অটুট থাকে। যেভাবেই পড়া হোক, শাস্তি যখন এল, বাগানের মালিক আর যা পাঠানো হয়েছিল তার মাঝখানে কোনো গোষ্ঠী, কোনো সৈন্যদল, নিজের কোনো শক্তি দাঁড়ায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Door As-Sa'di Leaves Open",
          "bn": "সা'দী যে দরজা খোলা রাখেন"
        },
        "p": [
          {
            "en": "As-Sa'di ends his comment on this verse with a hope rather than a verdict. It is not far from Allah's mercy and kindness, he writes, that the owner of this ruined garden found his state improved: that Allah granted him a turning back to Him, that he recovered his right mind, and that his rebellion and transgression left him. His evidence is that the man showed regret over his shirk against his Lord. Allah, as-Sa'di reasons, took away what had made him transgress and punished him in this world.",
            "bn": "এ আয়াতের আলোচনা সা'দী শেষ করেন রায় দিয়ে নয়, আশা দিয়ে। তিনি লেখেন, আল্লাহর রহমত আর দয়ার কাছে এটা দূরের কিছু নয় যে ধ্বংস হওয়া এই বাগানের মালিকের অবস্থা ভালো হয়েছিল। আল্লাহ হয়তো তাকে তাঁর দিকে ফেরার তাওফীক দিয়েছিলেন, সে সঠিক বুঝ ফিরে পেয়েছিল, আর তার অবাধ্যতা ও সীমালঙ্ঘন দূর হয়ে গিয়েছিল। এর দলিল হিসেবে তিনি দেখান, লোকটি তার রবের সঙ্গে শিরক করার জন্য অনুতাপ প্রকাশ করেছিল। সা'দীর যুক্তিতে, আল্লাহ তার কাছ থেকে সরিয়ে নিয়েছিলেন সেই জিনিস, যা তাকে সীমালঙ্ঘনে ঠেলে দিত, আর শাস্তি দিয়েছিলেন এই দুনিয়াতেই।"
          },
          {
            "en": "He follows this with a line on the topic of Allah hastening a servant's punishment in this world, and gives no source for it. A narration on that topic from Anas is in at-Tirmidhi (2396), who himself grades it hasan gharib from this route; its words are therefore not quoted here, and nothing is built on it. As-Sa'di's own closing words stand by themselves: Allah's favour is beyond what imaginings and minds can take in, and only a wrongdoer, an ignorant one, denies it.",
            "bn": "এরপর তিনি একটি বাক্য আনেন, যার বিষয় দুনিয়াতেই বান্দার শাস্তি আল্লাহর এগিয়ে আনা। এর কোনো সূত্র তিনি উল্লেখ করেননি। এ বিষয়ে আনাস (রাঃ)-এর একটি বর্ণনা তিরমিযীতে আছে (২৩৯৬), আর তিরমিযী নিজেই এই সূত্রে তাকে হাসান গরীব বলেছেন। তাই এখানে তার শব্দ উদ্ধৃত করা হয়নি, তার উপর কিছু দাঁড় করানোও হয়নি। সা'দীর নিজের শেষ কথাগুলো আলাদাভাবেই দাঁড়িয়ে থাকে: আল্লাহর অনুগ্রহ কল্পনা আর বুদ্ধির নাগালের বাইরে, আর তা অস্বীকার করে কেবল জালিম, অজ্ঞ মানুষ।"
          },
          {
            "en": "This is as-Sa'di's view, and it sits beside others. The reflection on 18:42, published separately, gathers commentators who say the owner's regret came when regret no longer helped him; as-Sa'di, on this verse, leaves room for mercy. The verses themselves do not say what became of the man. This article does not settle which reading is right. Both agree that the garden and the men were gone.",
            "bn": "এটা সা'দীর মত, আর এর পাশে অন্য মতও আছে। আলাদাভাবে প্রকাশিত ১৮:৪২ আয়াতের আলোচনায় এমন তাফসীরকারদের কথা আছে, যাঁরা বলেন, মালিকের অনুতাপ এসেছিল এমন সময়ে, যখন অনুতাপে আর লাভ ছিল না। আর সা'দী এ আয়াতে রহমতের জন্য জায়গা খোলা রাখেন। লোকটির শেষ পর্যন্ত কী হয়েছিল, আয়াতগুলো তা বলে না। কোন পাঠ ঠিক, এই লেখা তার মীমাংসা করে না। তবে দুই পক্ষই একমত যে বাগানও গেছে, লোকবলও গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The List Each Reader Keeps",
          "bn": "প্রত্যেক পাঠকের নিজের তালিকা"
        },
        "p": [
          {
            "en": "None of the tafsir texts fetched for this verse attaches a hadith to it, and none is imported here. This also needs saying plainly. The owner of the two gardens is a figure in a parable struck in 18:32, and this verse describes what befell him within it. It names no one living and licenses nothing against any present person, family or community. Nor does it let anyone look at a neighbour whose relatives failed him, or whose business collapsed, and call that a judgement; why a loss comes is known to Allah.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, এখানেও বাইরে থেকে কিছু আনা হয়নি। আরেকটি কথা সোজাসুজি বলা দরকার। দুই বাগানের মালিক ১৮:৩২ আয়াতে বলা এক দৃষ্টান্তের চরিত্র। এ আয়াত বর্ণনা করে, সেই দৃষ্টান্তের ভেতরে তার কী হয়েছিল, এর বেশি কিছু নয়। আজকের কোনো জীবিত মানুষের নাম এতে নেই। বর্তমানের কোনো ব্যক্তি, পরিবার বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এটি দেয় না। আত্মীয়রা যাকে ফেলে গেছে বা যার ব্যবসা ডুবে গেছে, এমন প্রতিবেশীর দিকে আঙুল তুলে একে শাস্তি বলার অধিকারও কারও নেই। ক্ষতি কেন আসে, তা আল্লাহই জানেন।"
          },
          {
            "en": "What the verse offers instead is a mirror. Most people keep a private list of what would hold them up if things went wrong: family, colleagues, savings, a name that opens doors. The verse does not ask anyone to tear up that list. It asks what the list is for. The man in the parable had used his as a boast against someone poorer, and as a guarantee against what Allah might decree. It failed him as a guarantee, and the boast left him with nothing to say.",
            "bn": "এর বদলে আয়াতটি সামনে ধরে একটি আয়না। বিপদ এলে কারা আর কী কী তাকে সামলে রাখবে, এমন একটা গোপন তালিকা বেশির ভাগ মানুষের মনে থাকে: পরিবার, সহকর্মী, জমানো টাকা, এমন পরিচিতি যা দরজা খুলে দেয়। আয়াত সে তালিকা ছিঁড়ে ফেলতে বলে না। জানতে চায়, তালিকাটা কীসের জন্য। দৃষ্টান্তের লোকটি নিজের তালিকা দিয়ে এক গরিব মানুষের সামনে গর্ব করেছিল, আর ধরে নিয়েছিল আল্লাহর ফয়সালার বিরুদ্ধে এটাই তার রক্ষাকবচ। রক্ষাকবচ হিসেবে তালিকা ব্যর্থ হল, আর অহংকারের পর তার মুখে বলার মতো কিছুই রইল না।"
          },
          {
            "en": "The companion in 18:39 had already given the corrective, in words anyone can say: ma sha' Allah, la quwwata illa billah, what Allah wills; there is no power except in Allah. Said while the garden stood, it puts every helper in its place, beneath Allah and dependent on Him. It stays true after a ruin, but by then it is learned the hard way. A reader whose people are still around them can say it today.",
            "bn": "১৮:৩৯ আয়াতে সাথী আগেই প্রতিকার বলে দিয়েছিলেন, এমন কথায় যা যে কেউ বলতে পারে: মা শাআল্লাহ, লা কুওয়াতা ইল্লা বিল্লাহ, আল্লাহ যা চান তা-ই হয়, আল্লাহ ছাড়া কারও কোনো শক্তি নেই। বাগান দাঁড়িয়ে থাকতে কথাটি বললে প্রত্যেক সাহায্যকারী নিজের জায়গায় থাকে, আল্লাহর নিচে, তাঁর উপর নির্ভরশীল হয়ে। ধ্বংসের পরেও কথাটি সত্য থাকে, তবে তখন তা শিখতে হয় কঠিন পথে। যাঁর লোকজন এখনো পাশে আছে, সেই পাঠক কথাটি আজই বলতে পারেন।"
          }
        ]
      }
    ]
  },
  "18:45": {
    "sections": [
      {
        "h": {
          "en": "After the Ruined Garden",
          "bn": "উজাড় বাগানের পরে"
        },
        "p": [
          {
            "en": "Wadrib lahum mathala-l-hayati-d-dunya: and strike for them the likeness of the life of this world. The verse comes straight after a story that has just ended in ruin. In 18:32 to 18:44 a man walked through his two gardens and said, in 18:35 and 18:36, that he did not think they would ever perish, nor that the Hour would ever come. His fruit was then encompassed, and 18:44 closed on the verdict that authority there belongs to Allah, the Truth. Ma'arif al-Qur'an notes that the Qur'an names no particular calamity for that ruin.",
            "bn": "ওয়াদরিব লাহুম মাসালাল হায়াতিদ দুনয়া: আর তাদের জন্য দুনিয়ার জীবনের একটি দৃষ্টান্ত পেশ করুন। আয়াতটি এসেছে ঠিক এমন এক কাহিনির পরে, যা সবে ধ্বংসে শেষ হয়েছে। ১৮:৩২ থেকে ১৮:৪৪ আয়াতে এক লোক তার দুই বাগানে হেঁটে বেড়িয়েছে। ১৮:৩৫ ও ১৮:৩৬ আয়াতে সে বলেছে, তার মনে হয় না এ বাগান কোনোদিন ধ্বংস হবে, কিয়ামতও কোনোদিন আসবে বলে মনে হয় না। তারপর তার ফল-ফসল ধ্বংসে ঘেরাও হলো, আর ১৮:৪৪ আয়াত রায় দিয়ে থামল: সেখানে কর্তৃত্ব কেবল সত্য আল্লাহর। মাআরিফুল কুরআন লক্ষ করে, সেই ধ্বংস কোন বিপদে এসেছিল, কুরআন তার নাম বলেনি।"
          },
          {
            "en": "At-Tabari draws the thread through to this verse's last clause. He reads wa kana-llahu 'ala kulli shay'in muqtadira first as: Allah is able to lay waste the garden of the man who entered it saying that it would never perish and the Hour would never come. So the likeness widens one ruined estate into the whole of worldly life. Then 18:46 names wealth and children as that life's adornment, and is taken up in its own article. The subject here is the likeness itself, in twenty-three Arabic words: water, plants, dry stalks and wind.",
            "bn": "তাবারী এই সুতো টেনে আনেন আয়াতের শেষ বাক্য পর্যন্ত। ওয়া কানাল্লাহু আলা কুল্লি শাইইম মুকতাদিরা, এর প্রথম অর্থ তিনি করেন এভাবে: যে লোক বাগানে ঢুকে বলেছিল এটা কখনো ধ্বংস হবে না, কিয়ামতও আসবে না, তার বাগান উজাড় করে দিতে আল্লাহ সক্ষম। দৃষ্টান্তটি তাই একটি ধ্বংস হওয়া বাগানকে ছড়িয়ে দেয় গোটা দুনিয়ার জীবনে। এর পরে ১৮:৪৬ আয়াত ধন-সম্পদ আর সন্তানকে বলে সেই জীবনের শোভা, সে আলোচনা তার নিজের প্রবন্ধে। এখানে বিষয় কেবল দৃষ্টান্তটি, তেইশটি আরবি শব্দে: পানি, গাছপালা, শুকনো খড়কুটো আর বাতাস।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Likeness Is For",
          "bn": "দৃষ্টান্তটা কাদের জন্য"
        },
        "p": [
          {
            "en": "The commentators name the audience of lahum, for them, in two ways. At-Tabari says the Prophet ﷺ is told to strike it for the life of these arrogant men who had said to him: drive away those who call on their Lord morning and evening, when we come to you. Al-Qurtubi says the same: describe to these arrogant ones, who asked you to drive off the poor believers, the likeness of worldly life. Both gloss mathal as shabah, a resemblance. The Muyassar widens it to people, especially the arrogant among them.",
            "bn": "লাহুম, অর্থাৎ তাদের জন্য: এই শ্রোতা কারা, তাফসীরকারেরা তা দুইভাবে বলেন। তাবারী বলেন, নবী ﷺ-কে বলা হচ্ছে দৃষ্টান্তটি পেশ করতে সেই অহংকারীদের জীবনের জন্য, যারা তাঁকে বলেছিল: আমরা এলে সকাল-সন্ধ্যা যারা রবকে ডাকে তাদের সরিয়ে দিন। কুরতুবীও একই কথা বলেন: যে অহংকারীরা গরিব মুমিনদের তাড়িয়ে দিতে বলেছিল, তাদের কাছে দুনিয়ার জীবনের দৃষ্টান্ত তুলে ধরুন। দুজনেই মাসাল শব্দের অর্থ করেন শাবাহ, অর্থাৎ সাদৃশ্য। মুয়াসসার পরিসরটা বাড়িয়ে দেয়: মানুষের জন্য, বিশেষ করে তাদের মধ্যে যারা অহংকারী।"
          },
          {
            "en": "Al-Baghawi has it as your people, and Ibn Kathir as the people, with the likeness showing how this world passes, perishes and runs out. As-Sa'di frames the command as given to the Prophet ﷺ first, and to whoever takes up his inheritance after him as followers. He also states its purpose: that people picture this world as it truly is, know its outside and its inside, measure it against the abode that lasts, and choose whichever is more worthy of being chosen. The readings differ in how wide the audience is, not in what it is told.",
            "bn": "বাগাভীর কাছে শ্রোতা আপনার কওম, আর ইবন কাসীরের কাছে মানুষ। তাঁর মতে দৃষ্টান্তটি দেখায় দুনিয়া কীভাবে সরে যায়, ফুরিয়ে যায়, শেষ হয়ে যায়। সা'দী বলেন, আদেশটা মূলত নবী ﷺ-এর প্রতি, আর তাঁর পরে যারা তাঁর উত্তরাধিকার বহন করে, অনুসারী হিসেবে তাদের প্রতিও। উদ্দেশ্যও তিনি বলে দেন: মানুষ যেন দুনিয়ার আসল ছবিটা মনে আঁকতে পারে, তার বাইরেটা আর ভেতরটা চিনতে পারে। তারপর চিরস্থায়ী আবাসের সঙ্গে তাকে মেপে দেখে, আর দুটোর মধ্যে যেটা বেছে নেওয়ার বেশি যোগ্য সেটাই বেছে নেয়। মতগুলোর পার্থক্য শ্রোতার পরিসরে, বার্তায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain, and What It Raised",
          "bn": "বৃষ্টি আর তার জাগানো সবুজ"
        },
        "p": [
          {
            "en": "Ka-ma'in anzalnahu mina-s-sama'i: like water which We sent down from the sky. At-Tabari and al-Baghawi both take the water to be rain. Then fa-khtalata bihi nabatu-l-ard, and the plants of the earth mingled with it. At-Tabari reads the phrase at its plainest: the plants of the earth mingled with the water. Al-Qurtubi gives that reading first, adding that they mingled with it until the growth stood complete. He then records a second view, introduced as it is said: the plants mingled with each other once the water came down on them.",
            "bn": "কামাইন আনযালনাহু মিনাস সামা: সেই পানির মতো, যা আমি আকাশ থেকে নামিয়েছি। তাবারী আর বাগাভী দুজনেই এ পানিকে বৃষ্টি বলেন। তারপর ফাখতালাতা বিহী নাবাতুল আরদ: তাতে যমীনের গাছপালা মিশে গেল। তাবারী কথাটার সবচেয়ে সরল অর্থ নেন: যমীনের উদ্ভিদ পানির সঙ্গে মিশে গেল। কুরতুবীও প্রথমে এই অর্থ দেন, সঙ্গে যোগ করেন যে চারাগুলো পূর্ণ হয়ে দাঁড়ানো পর্যন্ত পানির সঙ্গে মিশে ছিল। তারপর 'বলা হয়' কথাটি দিয়ে আরেকটি মত আনেন: পানি নামার পর গাছপালা একে অপরের সঙ্গে জড়িয়ে গেল।"
          },
          {
            "en": "Al-Qurtubi gives the reason for that second view: plants only intertwine and grow abundant through rain. He adds that he set the meaning out fully under the parallel verse in Surah Yunus. Ibn Kathir explains the mingling through the seed in the ground, which sprang up and grew fine, with blossom, brightness and freshness rising over it. Al-Baghawi says every colour and flower came out of it. As-Sa'di has the plants intertwine and grow in every delightful pair, and the Muyassar says the plants came out by His leave and turned green.",
            "bn": "দ্বিতীয় মতের কারণও কুরতুবী বলে দেন: বৃষ্টি ছাড়া উদ্ভিদ ঘন হয়ে জড়ায় না, বাড়েও না। তিনি জানান, সূরা ইউনুসের অনুরূপ আয়াতে অর্থটা তিনি বিস্তারিত বলেছেন। ইবন কাসীর মিশে যাওয়াকে বোঝান মাটির ভেতরের বীজ দিয়ে। বীজ অঙ্কুরিত হয়ে সুন্দর হয়ে উঠল, আর তার উপর ফুটে উঠল ফুল, ঔজ্জ্বল্য আর সতেজতা। বাগাভী বলেন, তা থেকে সব রঙ আর সব ফুল বেরিয়ে এল। সা'দীর বর্ণনায় গাছপালা জড়াজড়ি করে প্রতিটি মনোহর জোড়ায় গজিয়ে ওঠে। মুয়াসসার বলে, তাঁর অনুমতিতে উদ্ভিদ বেরিয়ে এল আর সবুজ হয়ে উঠল।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Water, of All Things",
          "bn": "উপমা কেন পানিরই"
        },
        "p": [
          {
            "en": "Al-Qurtubi then reports what the sages said about the choice of water. Allah likened this world to water, they said, because water does not settle in any place, and this world does not stay with anyone. Water does not hold to a single state, and neither does this world. Water does not remain but runs off, and this world passes away. And nobody can enter water without getting wet, just as nobody who enters this world comes out safe from its trials and its harms.",
            "bn": "তারপর কুরতুবী জানান, পানিকেই কেন বেছে নেওয়া হলো, সে বিষয়ে প্রাজ্ঞজনেরা কী বলেছেন। তাঁদের কথা: আল্লাহ দুনিয়াকে পানির সঙ্গে তুলনা করেছেন, কারণ পানি এক জায়গায় থিতু হয় না, দুনিয়াও কারও কাছে টিকে থাকে না। পানি এক অবস্থায় থাকে না, দুনিয়াও না। পানি থাকে না, বয়ে চলে যায়, দুনিয়াও তেমনি ফুরিয়ে যায়। আর কেউ পানিতে নামলে না ভিজে পারে না। ঠিক তেমনি দুনিয়ায় যে প্রবেশ করে, তার ফিতনা আর বিপদ থেকে সে নিরাপদে বেরোতে পারে না।"
          },
          {
            "en": "The sages' last point turns on measure. Water in due measure is useful and makes things grow; past that measure it does harm and destroys. So too with this world: what suffices of it benefits, and its surplus harms. Al-Qurtubi closes the point with a narration he cites from Sahih Muslim, which reads there, from 'Abdullah ibn 'Amr ibn al-'As (RA), that the Messenger of Allah ﷺ said: \"He has succeeded who has accepted Islam, has been given provision that suffices, and whom Allah has made content with what He gave him\" (Muslim 1054).",
            "bn": "প্রাজ্ঞজনদের শেষ কথাটা পরিমাণ নিয়ে। পানি পরিমাণমতো হলে উপকারী, ফসল ফলায়। পরিমাণ ছাড়ালে ক্ষতি করে, ধ্বংস ডেকে আনে। দুনিয়াও তেমন: যতটুকু প্রয়োজন মেটায় ততটুকু উপকার দেয়, বাড়তিটুকু ক্ষতি করে। কুরতুবী কথাটা শেষ করেন সহীহ মুসলিম থেকে উদ্ধৃত একটি বর্ণনা দিয়ে। সেখানে আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন: \"সে সফল হয়েছে, যে ইসলাম গ্রহণ করেছে, যাকে প্রয়োজন পরিমাণ রিযিক দেওয়া হয়েছে, আর আল্লাহ তাকে যা দিয়েছেন তাতে তাকে তুষ্ট করেছেন\" (মুসলিম ১০৫৪)।"
          }
        ]
      },
      {
        "h": {
          "en": "Stalks Broken Small",
          "bn": "ভেঙে গুঁড়ো হওয়া ডাঁটা"
        },
        "p": [
          {
            "en": "Fa-asbaha hashiman: then it became hashim. Ibn Kathir glosses the word simply as dry. At-Tabari has the plants of the earth turn dry and crumbled. Al-Baghawi reports two short glosses, dry from Ibn 'Abbas (RA) and broken from ad-Dahhak, and defines hashim as whatever of the plants has dried and crumbled. The Muyassar joins the two, dry and broken. Al-Qurtubi gives the root: al-hashm is the breaking of something dry, and hashim is withered, broken plant matter, a worn-out tree that the wood-gatherer takes however he likes.",
            "bn": "ফাআসবাহা হাশীমা: তারপর তা হয়ে গেল হাশীম। ইবন কাসীর শব্দটির অর্থ করেন শুধু শুকনো। তাবারীর ব্যাখ্যায় যমীনের উদ্ভিদ শুকিয়ে টুকরো টুকরো হয়ে যায়। বাগাভী দুটি ছোট ব্যাখ্যা আনেন: ইবন আব্বাস (রাঃ) বলেন শুকনো, দাহহাক বলেন ভাঙা। আর হাশীমের সংজ্ঞা দেন এভাবে: গাছপালার যা শুকিয়ে ঝুরঝুরে হয়ে গেছে। মুয়াসসার দুটোকে একসঙ্গে বলে: শুকনো, ভাঙাচোরা। কুরতুবী ধাতুটা দেখান: আল-হাশম মানে শুকনো জিনিস ভাঙা। হাশীম হলো শুকিয়ে ভেঙে যাওয়া উদ্ভিদ, এমন জীর্ণ গাছ, যা কাঠকুড়ানি যেমন খুশি তুলে নেয়।"
          },
          {
            "en": "Al-Qurtubi also names what the verse leaves unsaid. The plants broke from dryness because the water was cut off from them, and the Qur'an omits that for concision, since the context points to it. At-Tabari's paraphrase makes the same step: no sooner was the water cut off than the growth reached its end. The speed is in the commentaries too: al-Baghawi reads fa-asbaha as it soon became, and the Muyassar says it was only a short while before the green turned dry and broken.",
            "bn": "আয়াত যা মুখে বলেনি, কুরতুবী সেটাও ধরিয়ে দেন। পানি বন্ধ হয়ে যাওয়ায় গাছপালা শুকিয়ে ভেঙেছিল। প্রসঙ্গ থেকেই তা বোঝা যায়, তাই সংক্ষেপের জন্য কুরআন কথাটা বাদ দিয়েছে। তাবারীর ব্যাখ্যাতেও একই ধাপ আছে: পানি বন্ধ হতে না হতেই সবুজের মেয়াদ ফুরিয়ে গেল। গতিটাও তাফসীরে ধরা আছে। বাগাভী ফাআসবাহার অর্থ করেন: অল্প পরেই তা হয়ে গেল। মুয়াসসার বলে, খুব অল্প সময়ের মধ্যেই সবুজ উদ্ভিদ শুকিয়ে ভেঙে গেল।"
          },
          {
            "en": "From the same root al-Qurtubi traces a name. Hashim ibn 'Abd Manaf, whose own name was 'Amr, was called Hashim after a year of drought had taken the wealth of Quraysh. He went to Syria, had a great deal of bread baked, carried it to Makkah on camels, broke it up into tharid, slaughtered the camels and fed the people of Makkah until they were full. Hashm, breaking bread, gave him his name. The same root that names a generous act also names the stalks the wind carries off.",
            "bn": "একই ধাতু থেকে কুরতুবী একটি নামের উৎসও দেখান। হাশিম ইবন আবদ মানাফের আসল নাম ছিল আমর। এক বছর খরা কুরাইশের ধন-সম্পদ শেষ করে দিয়েছিল। তিনি শামে গিয়ে প্রচুর রুটি বানালেন, উটের পিঠে বস্তায় ভরে মক্কায় আনলেন। রুটি ভেঙে সারীদ বানালেন, উটগুলো জবাই করলেন, আর মক্কাবাসীকে পেট ভরে খাওয়ালেন। রুটি ভাঙা, অর্থাৎ হাশম থেকেই তাঁর নাম হলো হাশিম। যে ধাতু এক উদার কাজের নাম দেয়, সেই ধাতুই নাম দেয় বাতাসে উড়ে যাওয়া খড়কুটোর।"
          }
        ]
      },
      {
        "h": {
          "en": "Lifted and Scattered",
          "bn": "উড়িয়ে নেওয়া, ছড়িয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Tadhruhu-r-riyah: the winds scatter it. Ibn Kathir has the winds disperse it and fling it right and left. At-Tabari has them make it fly and scatter it. Al-Qurtubi lists four glosses: Abu 'Ubayda, they scatter it; Ibn Qutayba, they blow it away; Ibn Kaysan, they carry it off and bring it back; Ibn 'Abbas (RA), they turn it about. He judges the meanings close. Al-Baghawi has Abu 'Ubayda and Ibn Qutayba in the same words, but reports from Ibn 'Abbas (RA) a different verb: the winds stir it up.",
            "bn": "তাযরূহুর রিয়াহ: বাতাস তা উড়িয়ে নেয়। ইবন কাসীরের ব্যাখ্যায় বাতাস তা ছড়িয়ে দেয়, ডানে-বাঁয়ে ছুড়ে ফেলে। তাবারীর ব্যাখ্যায় বাতাস তা উড়িয়ে নেয় আর ছড়িয়ে দেয়। কুরতুবী চারটি ব্যাখ্যা আনেন। আবু উবাইদা বলেন, ছড়িয়ে দেয়। ইবন কুতাইবা বলেন, উড়িয়ে সাফ করে দেয়। ইবন কাইসান বলেন, নিয়ে যায় আবার ফিরিয়ে আনে। ইবন আব্বাস (রাঃ) বলেন, ঘুরিয়ে বেড়ায়। কুরতুবীর মতে অর্থগুলো কাছাকাছি। বাগাভী আবু উবাইদা আর ইবন কুতাইবার কথা একই শব্দে আনেন, কিন্তু ইবন আব্বাস (রাঃ) থেকে অন্য একটি ক্রিয়া বর্ণনা করেন: বাতাস তা উসকে তোলে।"
          },
          {
            "en": "At-Tabari sets out the verb's forms: dharathu-r-rih, tadhruhu dharwan, and also dharyan, and adhrathu, tudhrihi idhra'an. He cites a line of verse, which the edition's note gives to Imru' al-Qays, warning a rider that a horse pushed too hard will throw him from its rear, and notes that one says adhraytu the man from his mount when one throws him off. Al-Qurtubi records a variant reading: Talha ibn Musarrif read tudhrihi-r-rih, with the wind singular, and al-Kisa'i reports tudhrihi in the reading of 'Abdullah. The image stays the same: what the rain raised is thrown down.",
            "bn": "তাবারী ক্রিয়াটির রূপগুলো সাজিয়ে দেন: যারাতহুর রীহ, তাযরূহু যারওয়ান, যারইয়ানও বলা হয়, আবার আযরাতহু তুযরীহি ইযরাআন। তিনি একটি কবিতার পঙক্তি উদ্ধৃত করেন, সংস্করণের টীকা যাকে ইমরুল কায়সের বলে জানায়। সেখানে এক আরোহীকে সাবধান করা হয়েছে, ঘোড়াকে বেশি জোরে ছোটালে সে তার পিঠের পেছন দিক থেকে তাকে ফেলে দেবে। তাবারী জানান, কাউকে বাহন থেকে ছুড়ে ফেললে বলা হয় আযরাইতুহু। কুরতুবী একটি ভিন্ন কিরাআতের কথাও লেখেন: তালহা ইবন মুসাররিফ পড়েছেন তুযরীহির রীহ, বাতাস শব্দটি একবচনে। আর কিসাঈ জানান, আবদুল্লাহর কিরাআতে আছে তুযরীহি। ছবিটা একই থাকে: বৃষ্টি যা জাগিয়েছিল, বাতাস তা ছুড়ে ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Able Over This and That",
          "bn": "এ অবস্থায়ও সক্ষম, ও অবস্থায়ও"
        },
        "p": [
          {
            "en": "Wa kana-llahu 'ala kulli shay'in muqtadira: and Allah is, over all things, fully able. Al-Baghawi glosses muqtadir with the plainer qadir, able, and the Muyassar as possessing great power over all things. Ibn Kathir ties the name to the parable itself: He is able over this state and over that state. In the parable, those two states are the green and the chaff. Al-Qurtubi spells out what the power covers: bringing into being, causing to perish, and giving life. Neither half of the parable happens without Him.",
            "bn": "ওয়া কানাল্লাহু আলা কুল্লি শাইইম মুকতাদিরা: আর আল্লাহ সব কিছুর উপর পূর্ণ ক্ষমতাবান। বাগাভী মুকতাদিরের অর্থ করেন সহজতর শব্দে, কাদির, অর্থাৎ সক্ষম। মুয়াসসার বলে, সব কিছুর উপর বিপুল ক্ষমতার অধিকারী। ইবন কাসীর নামটিকে দৃষ্টান্তের সঙ্গেই বেঁধে দেন: তিনি এই অবস্থার উপরও সক্ষম, ওই অবস্থার উপরও। দৃষ্টান্তে সেই দুই অবস্থা হলো সবুজ আর খড়কুটো। কুরতুবী খুলে বলেন, এ ক্ষমতা কী কী জুড়ে আছে: সৃষ্টি করা, বিলীন করা আর জীবন দেওয়া। দৃষ্টান্তের কোনো অর্ধেকই তাঁকে ছাড়া ঘটে না।"
          },
          {
            "en": "At-Tabari gives the widest list. After the ruined garden, he says Allah is able to destroy the wealth of those rich in it who withhold it from its dues, to strip this world from those who disbelieve in Him, and to do whatever else He wills; nothing He wills defeats Him, and nothing He intends wearies Him. Then he draws the lesson: let no owner of wealth boast of its abundance or carry himself above others by it, and let no one of this world be deceived by his share of it.",
            "bn": "সবচেয়ে বড় তালিকা দেন তাবারী। উজাড় বাগানের পরে তিনি বলেন, আল্লাহ সক্ষম সেই ধনীদের সম্পদ ধ্বংস করতে, যারা সম্পদের হক আদায়ে কৃপণতা করে। সক্ষম তাঁকে অস্বীকারকারীদের হাত থেকে দুনিয়া কেড়ে নিতে। আর তিনি যা চান, তার সবই করতে সক্ষম। তিনি যা চান, কিছুই তাঁকে অক্ষম করে না, কোনো কাজ তাঁকে ক্লান্ত করে না। তারপর তিনি শিক্ষাটা টানেন: সম্পদশালী যেন সম্পদের প্রাচুর্য নিয়ে গর্ব না করে, তা দিয়ে অন্যের উপর বড়াই না করে। আর দুনিয়াদার যেন নিজের দুনিয়া নিয়ে ধোঁকায় না পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Likeness Struck Often",
          "bn": "বারবার দেওয়া এক উপমা"
        },
        "p": [
          {
            "en": "Ibn Kathir observes that Allah often strikes the likeness of worldly life with this very image, and quotes three places. 10:24 opens with almost the same words, water sent down and the plants of the earth mingling with it, and that verse has its own article. 39:21 has the water threaded into springs in the earth, crops of varied colours brought out, then withering, turning yellow and becoming debris. 57:20 calls this world play, diversion, adornment, boasting and rivalry in wealth and children, like rain whose growth delights the tillers before it too yellows and becomes debris.",
            "bn": "ইবন কাসীর লক্ষ করেন, দুনিয়ার জীবনের দৃষ্টান্ত আল্লাহ প্রায়ই ঠিক এই ছবি দিয়েই দেন, আর তিনটি জায়গা উদ্ধৃত করেন। ১০:২৪ আয়াত শুরু হয় প্রায় একই শব্দে: আকাশ থেকে পানি নামে, তাতে যমীনের গাছপালা মিশে যায়। সে আয়াতের নিজস্ব প্রবন্ধ আছে। ৩৯:২১ আয়াতে পানি যমীনে ঝরনা হয়ে প্রবাহিত হয়, নানা রঙের ফসল বেরোয়, তারপর তা শুকিয়ে হলুদ হয়, শেষে খড়কুটো হয়ে যায়। ৫৭:২০ আয়াত দুনিয়াকে বলে খেলা, তামাশা, সাজসজ্জা, পরস্পর গর্ব আর ধন-সম্পদ ও সন্তানে প্রতিযোগিতা। তা সেই বৃষ্টির মতো, যার ফসল চাষিদের মুগ্ধ করে, তারপর তা-ও হলুদ হয়ে খড়কুটো হয়ে যায়।"
          },
          {
            "en": "He then adds, as the sound hadith, the words: this world is sweet and green. The narration is in Sahih Muslim, from Abu Sa'id al-Khudri (RA), that the Prophet ﷺ said: \"This world is sweet and green, and Allah is placing you as successors in it, and He will see how you act. So beware of this world, and beware of women, for the first trial of the Children of Israel was over women.\" In the version from Ibn Bashshar the words are: \"so that He may see how you act\" (Muslim 2742). The green is real; the test is in what a person does with it.",
            "bn": "তারপর তিনি সহীহ হাদীস হিসেবে এই কথাটুকু যোগ করেন: দুনিয়া মিষ্টি ও সবুজ। বর্ণনাটি সহীহ মুসলিমে আছে, আবু সাঈদ খুদরী (রাঃ) থেকে, নবী ﷺ বলেছেন: \"দুনিয়া মিষ্টি ও সবুজ। আল্লাহ তোমাদের তাতে প্রতিনিধি বানাচ্ছেন, আর তিনি দেখবেন তোমরা কেমন কাজ কর। কাজেই দুনিয়া থেকে সাবধান থাক, নারীদের ব্যাপারেও সাবধান থাক, কারণ বনী ইসরাঈলের প্রথম ফিতনা ছিল নারীদের নিয়ে।\" ইবন বাশশারের বর্ণনায় শব্দগুলো এমন: \"যাতে তিনি দেখেন তোমরা কেমন কাজ কর\" (মুসলিম ২৭৪২)। সবুজটা সত্যি, পরীক্ষা হলো তা নিয়ে মানুষ কী করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Suppose You Had Already Died",
          "bn": "ধরে নিন, মৃত্যু এসে গেছে"
        },
        "p": [
          {
            "en": "As-Sa'di reads the parable onto a human life. While its blossom delights the onlookers and catches the eyes of the heedless, it becomes dry stalks, and the earth turns to grey dust from which the gaze turns away. So with a man proud of his youth, ahead of his peers, holding his dirhams and dinars, sure he will stay: death reaches him, or his wealth is ruined. He is left alone with his good or bad deeds, and wishes to return, not to finish his pleasures but to make up his neglect through repentance and good deeds.",
            "bn": "সা'দী দৃষ্টান্তটিকে মানুষের জীবনের উপর রেখে পড়েন। ফুলের শোভা যখন দর্শকদের আনন্দ দিচ্ছে, উদাসীনদের চোখ কেড়ে নিচ্ছে, ঠিক তখনই তা শুকনো খড়কুটো হয়ে যায়। মাটি হয়ে যায় ধূসর ধুলো, চোখ তা থেকে ফিরে যায়। মানুষও তেমন। যৌবন নিয়ে সে গর্বিত, সমবয়সীদের ছাড়িয়ে গেছে, দিরহাম-দীনার হাতে, ভাবে চিরকাল এভাবেই থাকবে। তখনই মৃত্যু আসে, কিংবা সম্পদ ধ্বংস হয়। ভালো-মন্দ আমল নিয়ে সে একা পড়ে থাকে। ফিরে যেতে চায়, ভোগ পূর্ণ করতে নয়, তওবা আর নেক আমল দিয়ে গাফিলতির ক্ষতি পূরণ করতে।"
          },
          {
            "en": "His counsel is an exercise. The sensible person puts this scene to himself and says to his own soul: suppose you have died, and die you must; which of the two states will you choose, being deceived by the glitter of this abode and enjoying it as grazing cattle do, or working for an abode whose fruit and shade endure? By this, he says, a servant's success is told from his abandonment. At-Tabari closes on the same turn: let a person work for what remains and does not perish.",
            "bn": "তাঁর পরামর্শ একটি অনুশীলন। বুদ্ধিমান মানুষ দৃশ্যটি নিজের সামনে তুলে ধরে নিজের মনকে বলে: ধরে নাও তুমি মারা গেছ, আর মরতে তো হবেই। এখন দুই অবস্থার কোনটা বেছে নেবে? এই ঘরের চাকচিক্যে ধোঁকা খেয়ে চরে বেড়ানো পশুর মতো ভোগ করা, নাকি সেই ঘরের জন্য কাজ করা, যার ফল আর ছায়া চিরস্থায়ী? সা'দী বলেন, এ দিয়েই বোঝা যায় বান্দা তাওফীক পেয়েছে নাকি সাহায্য থেকে বঞ্চিত হয়েছে। তাবারীও একই মোড়ে থামেন: মানুষ যেন কাজ করে সেই জিনিসের জন্য, যা টিকে থাকে, ফুরায় না।"
          }
        ]
      }
    ]
  },
  "18:46": {
    "sections": [
      {
        "h": {
          "en": "Two Lists in One Verse",
          "bn": "এক আয়াতে দুই তালিকা"
        },
        "p": [
          {
            "en": "Al-malu wal-banuna zinatu-l-hayati-d-dunya: wealth and sons are the adornment of the life of this world. Al-Muyassar glosses al-banun with the wider word for children. Then the second half sets something against them: wal-baqiyatu-s-salihatu khayrun 'inda rabbika thawaban wa khayrun amala, and the enduring good deeds are better with your Lord in reward and better in hope. Thirteen Arabic words hold two lists, one that people can see and count and one that the Lord keeps, and one word, khayr, set down twice to weigh them.",
            "bn": "আলমালু ওয়াল বানূনা যীনাতুল হায়াতিদ দুনইয়া: ধন-সম্পদ আর পুত্রসন্তান দুনিয়ার জীবনের শোভা। মুয়াসসার বানূন শব্দটিকে আরও ব্যাপক অর্থে সন্তানাদি বলে ব্যাখ্যা করেছে। তারপর আয়াতের দ্বিতীয় অর্ধেক এদের মুখোমুখি দাঁড় করায় আরেক জিনিস: ওয়াল বাকিয়াতুস সালিহাতু খাইরুন ইনদা রাব্বিকা সাওয়াবান ওয়া খাইরুন আমালা। অর্থাৎ স্থায়ী নেক আমল আপনার রবের কাছে প্রতিদানে উত্তম, আশার দিক থেকেও উত্তম। মাত্র তেরোটি আরবি শব্দে দুটি তালিকা। একটা মানুষ চোখে দেখে, গুনে রাখে। অন্যটা জমা থাকে রবের কাছে। আর মাপার জন্য একটিই শব্দ, খাইর, দুবার বসানো।"
          },
          {
            "en": "The verse follows the parable of 18:45, rain that greens the earth before its plants turn to chaff for the wind. As-Sa'di links the two: having struck that likeness of this world and its fading, Allah named the two kinds of thing in it. The first is an adornment enjoyed a little and then gone, with no benefit to its owner and perhaps harm: wealth and sons. The second stays and benefits its owner always: the enduring good deeds. In 18:7 the surah called everything on earth an adornment and a test; here it narrows to what a person holds closest.",
            "bn": "আয়াতটি এসেছে ১৮:৪৫-এর উপমার পরে, যেখানে বৃষ্টির পানিতে মাটি সবুজ হয়, তারপর সেই গাছপালা খড়কুটো হয়ে বাতাসে উড়ে যায়। দুই আয়াতের যোগসূত্র সা'দী দেখিয়ে দেন। তাঁর ভাষায়, আল্লাহ যখন দুনিয়া আর তার মিলিয়ে যাওয়ার উপমা দিলেন, তখন জানিয়ে দিলেন এর ভেতরে দুই রকম জিনিস আছে। প্রথমটি শোভা, অল্প কিছুদিন ভোগ করা যায়, তারপর চলে যায়। মালিকের কোনো লাভ তাতে ফেরে না, বরং কখনো ক্ষতিই পিছু নেয়। সেটা হলো ধন-সম্পদ আর সন্তান। দ্বিতীয়টি টিকে থাকে আর মালিককে সবসময় উপকার দেয়, সেটা স্থায়ী নেক আমল। সূরাটি ১৮:৭ আয়াতেই পৃথিবীর সবকিছুকে শোভা ও পরীক্ষা বলেছিল। এখানে সেই শোভা এসে ঠেকেছে মানুষের সবচেয়ে কাছের দুটি জিনিসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Adornment and Nothing Behind It",
          "bn": "শোভা, এর পেছনে আর কিছু নেই"
        },
        "p": [
          {
            "en": "At-Tabari reads zina as a statement of where these things belong. Wealth and sons, he says, are among the things a person adorns himself with in the life of this world, and they are not counted among the things of the Hereafter. Al-Baghawi says the same in fewer words: they are not of the provision for the Hereafter. Al-Muyassar keeps closest to the verse's own register: wealth and children are beauty and strength in this passing world. None of the three calls them evil.",
            "bn": "তাবারী যীনা শব্দটিকে পড়েন এগুলোর ঠিকানা বলে দেওয়া হিসেবে। তাঁর কথায়, ধন-সম্পদ আর পুত্রসন্তান সেসব জিনিসের অন্তর্ভুক্ত, যা দিয়ে মানুষ দুনিয়ার জীবনে নিজেকে সাজায়। আখিরাতের হিসাবে এগুলো গণ্য নয়। বাগাভী আরও সংক্ষেপে একই কথা বলেন: এগুলো আখিরাতের পাথেয় নয়। মুয়াসসার আয়াতের সুরের সবচেয়ে কাছে থাকে: সম্পদ আর সন্তান এই নশ্বর দুনিয়ায় সৌন্দর্য ও শক্তি। তিনজনের কেউই এগুলোকে মন্দ বলেননি।"
          },
          {
            "en": "Al-Qurtubi asks why these two in particular. Wealth holds beauty and benefit, he answers, and sons hold strength and the power to defend, so together they became the adornment of worldly life. His tone is sterner than al-Muyassar's. The meaning, he writes, is the adornment of this lowly life, so do not let your souls run after it; whatever belongs to that adornment is a deception that passes and does not stay, like chaff once the wind has scattered it. Only what is provision for the grave and equipment for the Hereafter remains.",
            "bn": "কুরতুবী প্রশ্ন তোলেন, বিশেষ করে এই দুটি কেন? তাঁর উত্তর: সম্পদে আছে সৌন্দর্য আর উপকার, পুত্রসন্তানে আছে শক্তি আর রক্ষা করার সামর্থ্য। তাই দুটো মিলে দুনিয়ার জীবনের শোভা। তবে তাঁর সুর মুয়াসসারের চেয়ে কড়া। তাঁর মতে অর্থ হলো, এ তুচ্ছ জীবনের শোভা, কাজেই মনকে এর পেছনে ছুটতে দিয়ো না। এ শোভার যা কিছু, সবই ধোঁকা। চলে যায়, থাকে না, যেমন বাতাসে উড়ে যাওয়া খড়কুটো। টিকে থাকে কেবল কবরের পাথেয় আর আখিরাতের প্রস্তুতি।"
          },
          {
            "en": "As-Sa'di's gloss is the starkest of all: the adornment of worldly life, meaning there is nothing behind it. Yet al-Baghawi and al-Qurtubi also pass on a saying of 'Ali ibn Abi Talib (RA) that keeps the adornment in its place without despising it. Wealth and sons are the tillage of this world, he said, and righteous deeds the tillage of the Hereafter, and Allah sometimes gathers both for a people. The image grants each field its crop and asks only which one the heart is farming for.",
            "bn": "সা'দীর ব্যাখ্যা সবচেয়ে কাটছাঁট করা: দুনিয়ার জীবনের শোভা, মানে এর পেছনে আর কিছু নেই। তবু বাগাভী ও কুরতুবী আলী ইবন আবী তালিব (রাঃ)-এর একটি কথা উদ্ধৃত করেন, যা শোভাকে তুচ্ছ না করেই তার জায়গায় রাখে। তিনি বলেছেন, সম্পদ আর সন্তান দুনিয়ার ফসল, নেক আমল আখিরাতের ফসল। আর আল্লাহ কোনো কোনো মানুষের জন্য দুটোই একসঙ্গে জুটিয়ে দেন। এই ছবিতে দুই খেতই ফসল দেয়। প্রশ্ন শুধু একটাই: মন আসলে কোন খেতের জন্য চাষ করছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Verse Answered",
          "bn": "আয়াতটি কার জবাবে"
        },
        "p": [
          {
            "en": "At-Tabari hears the verse as an answer inside a quarrel. The wealth and sons in question, he says, are those that 'Uyayna and al-Aqra' boasted of and held over Salman, Khabbab and Suhayb. The enduring good deeds are what those three did in obedience to Allah, calling on their Lord morning and evening and seeking His face. And what Salman, Suhayb and Khabbab hope for from that, he concludes, is better than what 'Uyayna and al-Aqra' hope for from their wealth and their children.",
            "bn": "তাবারী আয়াতটিকে শোনেন এক বিবাদের ভেতরের জবাব হিসেবে। তাঁর মতে এখানে যে সম্পদ আর সন্তানের কথা, তা উয়াইনা ও আকরার, যা নিয়ে তারা গর্ব করত আর সালমান, খাব্বাব ও সুহাইবের উপর বড়াই দেখাত। আর স্থায়ী নেক আমল হলো ওই তিনজন আল্লাহর আনুগত্যে যা করতেন: সকাল-সন্ধ্যা রবকে ডাকা, তাঁর সন্তুষ্টি চাওয়া। শেষে তাবারী বলেন, এসব থেকে সালমান, সুহাইব ও খাব্বাব যা আশা করেন, তা উয়াইনা ও আকরা নিজেদের ধন-সম্পদ ও সন্তান থেকে যা আশা করে, তার চেয়ে উত্তম।"
          },
          {
            "en": "He introduces the occasion with a careful word, dhukira, it was mentioned, and gives a chain to Khabbab tying the passage from 18:27 to here to those two men. Al-Qurtubi likewise reads the verse as a reply to 'Uyayna ibn Hisn and his like, who boasted of riches and rank; al-Baghawi names 'Utba and his wealthy companions. With the names differing and at-Tabari's wording guarded, this is how they heard the address, not a settled occasion of revelation.",
            "bn": "প্রেক্ষাপটটি তাবারী শুরু করেন একটি সতর্ক শব্দে, যুকিরা, অর্থাৎ উল্লেখ করা হয়েছে। খাব্বাব পর্যন্ত একটি সনদ দিয়ে তিনি ১৮:২৭ থেকে এ আয়াত পর্যন্ত অংশকে ওই দুজনের সঙ্গে যুক্ত করেন। কুরতুবীও আয়াতটিকে পড়েন উয়াইনা ইবন হিসন ও তার মতো লোকদের জবাব হিসেবে, যারা ধনদৌলত আর বংশমর্যাদা নিয়ে গর্ব করত। বাগাভী আবার নাম নেন উতবা ও তার ধনী সঙ্গীদের। নাম মেলে না, তাবারীর নিজের ভাষাও সাবধানী। তাই একে নিশ্চিত শানে নুযূল না ধরে এই মুফাসসিররা সম্বোধনটা কীভাবে শুনেছেন, সেভাবেই ধরা ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Prayers or Five Phrases",
          "bn": "পাঁচ ওয়াক্ত, নাকি পাঁচটি কালিমা"
        },
        "p": [
          {
            "en": "What are al-baqiyat as-salihat? At-Tabari says the interpreters differed over them just as they differed over the calling on their Lord described in 18:28, and he sorts their answers into four. Some said the five prayers. Some said remembrance of Allah by glorifying, sanctifying and declaring His oneness. Some said acting in obedience to Allah. And some said good speech. The first two are the readings most often met, and the sources give each of them a long line of early names.",
            "bn": "আলবাকিয়াতুস সালিহাত আসলে কী? তাবারী বলেন, ১৮:২৮ আয়াতে রবকে ডাকার যে বর্ণনা, তার অর্থ নিয়ে যেমন মতভেদ হয়েছে, এ নিয়েও ঠিক তেমনি হয়েছে। উত্তরগুলো তিনি চারটি ভাগে সাজান। কেউ বলেছেন, পাঁচ ওয়াক্ত নামায। কেউ বলেছেন, তাসবীহ, তাকদীস আর তাহলীলের মাধ্যমে আল্লাহর জিকির। কেউ বলেছেন, আল্লাহর আনুগত্যে আমল করা। আর কেউ বলেছেন, উত্তম কথা। প্রথম দুটি মতই বেশি শোনা যায়, আর সূত্রগুলো দুটির পক্ষেই পূর্বসূরিদের লম্বা তালিকা দেয়।"
          },
          {
            "en": "For the five prayers at-Tabari gives Ibn Abbas (RA) through two chains, Sa'id ibn Jubayr, Ibrahim and Abu Maysara, and 'Amr ibn Shurahbil, who said the prescribed prayers. Ibn Kathir opens his discussion with this view, from Ibn Abbas, Sa'id ibn Jubayr and several of the early generations; al-Baghawi names Sa'id ibn Jubayr, Masruq and Ibrahim, and adds that it is narrated from Ibn Abbas. Read this way, what outlasts wealth and sons is five daily appointments with the Lord.",
            "bn": "পাঁচ ওয়াক্ত নামাযের পক্ষে তাবারী আনেন দুটি সনদে ইবন আব্বাস (রাঃ)-কে, তারপর সাঈদ ইবন জুবাইর, ইবরাহীম, আবু মাইসারা আর আমর ইবন শুরাহবীলকে। আমর বলেছেন, ফরয নামাযসমূহ। ইবন কাসীর এ মত দিয়েই আলোচনা শুরু করেন: ইবন আব্বাস, সাঈদ ইবন জুবাইর আর পূর্বসূরিদের একাধিক জন। বাগাভী নাম নেন সাঈদ ইবন জুবাইর, মাসরূক ও ইবরাহীমের, আর যোগ করেন যে ইবন আব্বাস থেকেও এটি বর্ণিত। এভাবে পড়লে সম্পদ ও সন্তানের চেয়ে বেশি দিন টেকে রবের সঙ্গে প্রতিদিনের পাঁচটি নির্ধারিত সাক্ষাৎ।"
          },
          {
            "en": "For the phrases of remembrance the list is longer. 'Uthman (RA), asked what they are, named five: la ilaha illallah, subhanallah, alhamdulillah, Allahu akbar, and la hawla wa la quwwata illa billah. Ibn Abbas, through Sa'id ibn Jubayr and 'Ata', and Mujahid gave the first four; Ibn 'Umar and Muhammad ibn Ka'b al-Qurazi kept la hawla among them. Al-Qurtubi calls this the view of the majority. At-Tabari and Ibn Kathir tell how Sa'id ibn al-Musayyib asked 'Umara: prayer and fasting, said 'Umara. You have missed it. Zakat and Hajj. You have missed it; they are the five words.",
            "bn": "জিকিরের কালিমাগুলোর পক্ষে তালিকা আরও লম্বা। উসমান (রাঃ)-কে জিজ্ঞেস করা হলে তিনি পাঁচটির নাম বলেন: লা ইলাহা ইল্লাল্লাহ, সুবহানাল্লাহ, আলহামদুলিল্লাহ, আল্লাহু আকবার আর লা হাওলা ওয়ালা কুওয়াতা ইল্লা বিল্লাহ। সাঈদ ইবন জুবাইর ও আতার সূত্রে ইবন আব্বাস, আর মুজাহিদ, প্রথম চারটি বলেছেন। ইবন উমার ও মুহাম্মাদ ইবন কা'ব কুরাযী লা হাওলাকেও এর মধ্যে রেখেছেন। কুরতুবী এটিকে অধিকাংশের মত বলেন। তাবারী ও ইবন কাসীর একটি ঘটনা বলেন। সাঈদ ইবনুল মুসাইয়িব উমারাকে প্রশ্ন করলেন। উমারা বললেন, নামায আর রোযা। তিনি বললেন, হলো না। উমারা বললেন, যাকাত আর হজ্জ। তিনি বললেন, হলো না। এগুলো হলো সেই পাঁচটি কালিমা।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Reading Widens",
          "bn": "যেখানে অর্থ প্রশস্ত হয়"
        },
        "p": [
          {
            "en": "The widest reading also runs back to Ibn Abbas (RA). Through 'Ali ibn Abi Talha he is reported to have said that they are the remembrance of Allah, la ilaha illallah, Allahu akbar, subhanallah, alhamdulillah, tabarak Allah, la hawla, astaghfirullah and blessings on the Messenger, together with fasting, prayer, Hajj, charity, freeing slaves, jihad, keeping ties of kinship and all good deeds. These, he said, remain for their people in Paradise as long as the heavens and the earth endure. Ibn Zayd said simply: righteous deeds.",
            "bn": "সবচেয়ে প্রশস্ত পাঠটিও ফিরে যায় ইবন আব্বাস (রাঃ)-এর কাছে। আলী ইবন আবী তালহার সূত্রে তাঁর কথা বর্ণিত: এগুলো হলো আল্লাহর জিকির। লা ইলাহা ইল্লাল্লাহ, আল্লাহু আকবার, সুবহানাল্লাহ, আলহামদুলিল্লাহ, তাবারাকাল্লাহ, লা হাওলা, আসতাগফিরুল্লাহ আর রাসূলের উপর দরূদ। সঙ্গে রোযা, নামায, হজ্জ, সাদাকা, দাস মুক্ত করা, জিহাদ, আত্মীয়তার বন্ধন রক্ষা আর সব রকম নেক কাজ। তিনি বলেছেন, এগুলোই স্থায়ী নেক আমল, আসমান-যমীন যতদিন থাকবে, জান্নাতে এগুলো তাদের আমলকারীদের জন্য থেকে যাবে। ইবন যায়দ সংক্ষেপে বলেছেন: নেক আমল।"
          },
          {
            "en": "At-Tabari judges this the most correct: all deeds of good, because every one of them remains for its doer in the Hereafter and is rewarded there, and Allah singled out none of them, in His Book or by a report from the Messenger. He found in his notes a narration from Abu Hurayra (RA) that the four phrases are among al-baqiyat as-salihat; among, he points out, not all of them. Al-Qurtubi calls the general reading correct, if Allah wills, since anything whose reward endures may bear the name. Ibn Kathir records it as Ibn Zayd's view and notes that Ibn Jarir chose it.",
            "bn": "তাবারী এ মতকেই সবচেয়ে সঠিক বলেন: সব রকম ভালো কাজ। কারণ প্রতিটি কাজই আখিরাতে তার কর্তার জন্য থেকে যায়, তার প্রতিদানও সেখানে মেলে। আর আল্লাহ তাঁর কিতাবে বা রাসূলের কোনো বর্ণনায় এর কোনোটিকে আলাদা করে নির্দিষ্ট করেননি। নিজের লিখিত সংগ্রহে তিনি আবু হুরাইরা (রাঃ) থেকে একটি বর্ণনা পেয়েছেন, চারটি কালিমা স্থায়ী নেক আমলের অন্তর্ভুক্ত। তিনি দেখিয়ে দেন, বলা হয়েছে অন্তর্ভুক্ত, পুরোটা নয়। কুরতুবীও ব্যাপক অর্থটিকে সঠিক বলেন, ইনশাআল্লাহ, কারণ যার সওয়াব টিকে থাকে তাকেই এ নাম দেওয়া যায়। ইবন কাসীর মতটি ইবন যায়দের বলে উল্লেখ করেন এবং জানান যে ইবন জারীর এটিই গ্রহণ করেছেন।"
          },
          {
            "en": "As-Sa'di reads it the same broad way and fills the class: every obligatory and recommended act of obedience, in the rights of Allah and of His servants, from prayer, zakat, Hajj and glorifying Him to seeking useful knowledge, keeping ties of kinship, honouring parents, and meeting the rights of wives, of those in one's charge and even of animals. Al-Muyassar joins the two leading readings: righteous deeds, and especially the four phrases. Narrower answers remain: good speech, from Ibn Abbas through al-'Awfi; intentions and resolves, from al-Hasan, as al-Qurtubi reports, because by them deeds are accepted and raised.",
            "bn": "সা'দীও একই ব্যাপক অর্থে পড়েন, আর শ্রেণিটি ভরিয়ে দেন উদাহরণে। আল্লাহর হক ও বান্দার হক মিলিয়ে সব ফরয ও মুস্তাহাব আনুগত্য এর মধ্যে পড়ে: নামায, যাকাত, হজ্জ, তাসবীহ থেকে শুরু করে উপকারী ইলম অর্জন, আত্মীয়তা রক্ষা, বাবা-মায়ের সেবা, স্ত্রীদের হক আদায়, অধীনস্থদের হক, এমনকি পশুর হকও। মুয়াসসার প্রধান দুই পাঠকে মিলিয়ে দেয়: নেক আমল, বিশেষ করে চারটি কালিমা। সংকীর্ণ উত্তরগুলোও রেকর্ডে থেকে গেছে। আওফীর সূত্রে ইবন আব্বাস থেকে: উত্তম কথা। কুরতুবীর বর্ণনায় হাসান বসরী থেকে: নিয়ত আর সংকল্প, কারণ এগুলোর মাধ্যমেই আমল কবুল হয়, উপরে ওঠে।"
          },
          {
            "en": "One reading turns the verse back on its first words. 'Ubayd ibn 'Umayr, as al-Qurtubi and Ma'arif report, said they are righteous daughters, set against al-banun: better with Allah in reward for their fathers, and in hope for whoever treated them well. Some names stand on more than one side: at-Tabari gives Qatada with al-Hasan for the four phrases, al-Baghawi gives him for righteous deeds in general, and Ibn Abbas is reported for every main answer. The sources keep the question open, and so does this page.",
            "bn": "একটি পাঠ আয়াতটিকে তার প্রথম শব্দগুলোর দিকে ফিরিয়ে দেয়। কুরতুবী ও মাআরিফুল কুরআনের বর্ণনায় উবাইদ ইবন উমাইর বলেছেন, এগুলো হলো নেককার কন্যাসন্তান, শুরুর বানূন বা পুত্রদের বিপরীতে। পিতাদের জন্য আল্লাহর কাছে তারা প্রতিদানে উত্তম, আর যে তাদের সঙ্গে সদ্ব্যবহার করেছে তার আশার দিক থেকেও উত্তম। কিছু নাম একাধিক পক্ষে দেখা যায়। তাবারী কাতাদাকে হাসানের সঙ্গে চারটি কালিমার পক্ষে রাখেন, বাগাভী রাখেন সাধারণ নেক আমলের পক্ষে। আর ইবন আব্বাস থেকে প্রধান প্রতিটি উত্তরই বর্ণিত। সূত্রগুলো প্রশ্নটা খোলা রেখেছে, এই লেখাও খোলা রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dearer Than the Sunrise",
          "bn": "সূর্যোদয়ের চেয়েও প্রিয়"
        },
        "p": [
          {
            "en": "Al-Baghawi, with his own chain, and Ma'arif both bring a hadith that Muslim records in his Sahih (2695) from Abu Hurayra (RA), that Allah's Messenger ﷺ said: \"The uttering of (these words): 'Exalted is Allah (He is free from imperfection), all praise is due to Allah, there is no god but Allah, and Allah is the Greatest,' is dearer to me than anything over which the sun rises.\" Muslim placed it in his Sahih, the collection he restricted to reports he held sound. The hadith praises the four phrases without naming the verse; the link is the commentators'.",
            "bn": "বাগাভী নিজের সনদে, আর মাআরিফুল কুরআনও, একটি হাদীস আনেন, যা সহীহ মুসলিম (২৬৯৫) আবু হুরাইরা (রাঃ) থেকে বর্ণনা করেছে। আল্লাহর রাসূল ﷺ বলেছেন: \"সুবহানাল্লাহ (আল্লাহ সব অপূর্ণতা থেকে পবিত্র), আলহামদুলিল্লাহ, লা ইলাহা ইল্লাল্লাহ ও আল্লাহু আকবার, এ কথাগুলো বলা আমার কাছে সূর্য যা কিছুর উপর উদিত হয় তার চেয়েও প্রিয়।\" মুসলিম এটিকে তাঁর সহীহ গ্রন্থে রেখেছেন, যে গ্রন্থে তিনি কেবল নিজের বিচারে বিশুদ্ধ বর্ণনাই নিয়েছেন। হাদীসটি চারটি কালিমার প্রশংসা করে, তবে আয়াতের নাম নেয় না। আয়াতের সঙ্গে যোগসূত্রটা মুফাসসিরদের।"
          },
          {
            "en": "Several of them also cite a narration from Abu Sa'id al-Khudri (RA) in which the Prophet ﷺ tells his Companions to do much of al-baqiyat as-salihat and, asked what they are, names takbir, tahlil, tasbih, praise and la hawla. At-Tabari and al-Baghawi give it with chains, and Ibn Kathir notes that Ahmad has it. Al-Qurtubi says an-Nasa'i transmitted it and 'Abd al-Haqq judged it sound; Ma'arif reports that al-Hakim called it sahih. It could not be checked here in a collection, so it stands as their citation, not graded on this page.",
            "bn": "তাঁদের কয়েকজন আবু সাঈদ খুদরী (রাঃ) থেকে আরেকটি বর্ণনাও আনেন। তাতে নবী ﷺ সাহাবীদের বলেন স্থায়ী নেক আমল বেশি বেশি করতে। সেগুলো কী, জিজ্ঞেস করা হলে তিনি বলেন তাকবীর, তাহলীল, তাসবীহ, আলহামদুলিল্লাহ আর লা হাওলার কথা। তাবারী ও বাগাভী সনদসহ এটি এনেছেন, আর ইবন কাসীর জানান যে আহমাদও এটি বর্ণনা করেছেন। কুরতুবী বলেন, নাসাঈ এটি সনদসহ এনেছেন আর আবদুল হক একে সহীহ বলেছেন। মাআরিফুল কুরআন জানায়, হাকিম একে সহীহ বলেছেন। এখানে কোনো হাদীসগ্রন্থে এটি যাচাই করা যায়নি। তাই এটি তাঁদের উদ্ধৃতি হিসেবেই থাকল, এ লেখা এর মান নির্ধারণ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Better Where Nothing Competes",
          "bn": "যেখানে প্রতিযোগিতাই নেই"
        },
        "p": [
          {
            "en": "Al-Baghawi glosses the last words briefly: thawab is recompense, and amal is what a person hopes for. At-Tabari spells out the comparison: better with your Lord than the wealth and sons that perish and do not remain for their owners. As-Sa'di: the reward of these deeds remains and is multiplied through the ages, and their reward, good and benefit are hoped for at the hour of need. These, he adds, are what those who compete should compete in.",
            "bn": "বাগাভী শেষ শব্দগুলোর সংক্ষিপ্ত ব্যাখ্যা দেন: সাওয়াব মানে প্রতিদান, আর আমাল মানে মানুষ যা আশা করে। তাবারী তুলনাটা খুলে বলেন: যে সম্পদ ও সন্তান ধ্বংস হয়ে যায়, মালিকের জন্য থাকে না, তার চেয়ে এগুলো আপনার রবের কাছে উত্তম। সা'দীর ব্যাখ্যায়, এসব আমলের সওয়াব টিকে থাকে, যুগ যুগ ধরে বাড়তেই থাকে। আর প্রয়োজনের মুহূর্তে এগুলোর প্রতিদান, কল্যাণ ও উপকারের আশা করা যায়। তিনি যোগ করেন, প্রতিযোগীরা প্রতিযোগিতা করুক এগুলো নিয়েই।"
          },
          {
            "en": "Al-Qurtubi notices a difficulty in the word better. There is no good in the world's adornment, he says, yet the phrase follows the pattern of 25:24, the companions of Paradise that Day are better in their dwelling, where the other side has no share in the good at all. He records another view: better in truth than what the ignorant suppose to be good. Al-Muyassar turns the hope towards its fulfilment: these deeds are the best a person can hope for from his Lord, and by them he reaches in the Hereafter what he hoped for in this world.",
            "bn": "উত্তম শব্দটিতে কুরতুবী একটা জটিলতা লক্ষ করেন। তাঁর কথায়, দুনিয়ার শোভায় কোনো কল্যাণ নেই, তবু বাক্যটি এসেছে ২৫:২৪ আয়াতের ধাঁচে: সেদিন জান্নাতবাসীরা আবাসে উত্তম। সেখানেও অপর পক্ষের কল্যাণে কোনো ভাগই নেই। তিনি আরেকটি মতও উল্লেখ করেন: অজ্ঞরা যাকে ভালো মনে করে, প্রকৃত অর্থে এগুলো তার চেয়ে উত্তম। মুয়াসসার আশাকে নিয়ে যায় তার পূরণের দিকে। এসব আমলই রবের কাছে মানুষের সবচেয়ে বড় আশার জিনিস। এগুলোর মাধ্যমেই দুনিয়ায় সে যা আশা করত, আখিরাতে তা পেয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Without Leaning",
          "bn": "হাতে রাখা, ভর না দেওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the verse beside 3:14, where the love of women, sons and heaped-up gold is made attractive to people, and 64:15, your wealth and your children are only a trial, and with Allah is a great reward. Turning to Allah and giving oneself to His worship, he explains, is better for you than being busied with them, gathering for them and pitying them beyond measure. Then the passage moves on: 18:47 to 18:49 bring the mountains set moving and the record that leaves nothing small or great.",
            "bn": "ইবন কাসীর আয়াতটিকে রাখেন ৩:১৪ আয়াতের পাশে, যেখানে নারী, পুত্রসন্তান আর স্তূপীকৃত সোনার মোহকে মানুষের চোখে আকর্ষণীয় করা হয়েছে। আর ৬৪:১৫ আয়াতের পাশে: তোমাদের সম্পদ ও সন্তান তো কেবল পরীক্ষা, আর আল্লাহর কাছে আছে মহাপুরস্কার। তাঁর ব্যাখ্যা: আল্লাহর দিকে মনোযোগ দেওয়া, তাঁর ইবাদতে নিজেকে নিবেদিত রাখা তোমাদের জন্য উত্তম, এদের নিয়ে ব্যস্ত থাকা, এদের জন্য জমানো আর এদের প্রতি মাত্রাছাড়া মমতার চেয়ে। তারপর ১৮:৪৭ থেকে ১৮:৪৯ আয়াত সামনে আনে চলমান পাহাড় আর সেই আমলনামা, যা ছোট-বড় কিছুই বাদ দেয় না।"
          },
          {
            "en": "Ibn Kathir's gloss locates the danger in measure: being busied, gathering, pitying beyond bounds. As-Sa'di's list shows how the two lists can meet, since zakat and charity are wealth given, and meeting the rights of wives and dependants is family tended, and both are counted among the enduring deeds. The verse does not ask anyone to empty the house of its adornment. It asks that hope be set on what will still be standing when the wind has passed over the field.",
            "bn": "ইবন কাসীরের ব্যাখ্যা বিপদটা দেখায় মাত্রায়: ব্যস্ত হয়ে পড়া, জমানো, সীমা ছাড়িয়ে মমতা। সা'দীর তালিকা দেখায়, দুই তালিকা কোথায় এসে মেলে। যাকাত আর সাদাকা তো সম্পদই, যা দান করা হলো। স্ত্রী ও অধীনস্থদের হক আদায় তো পরিবারেরই যত্ন। আর দুটোকেই তিনি স্থায়ী নেক আমলের মধ্যে গুনেছেন। আয়াতটি ঘরকে শোভাশূন্য করতে বলে না। বলে, আশা রাখুন সেই জিনিসের উপর, খেতের উপর দিয়ে বাতাস বয়ে যাওয়ার পরও যা দাঁড়িয়ে থাকবে।"
          }
        ]
      }
    ]
  },
  "18:47": {
    "sections": [
      {
        "h": {
          "en": "A Day Hung on Which Word",
          "bn": "দিনটি কোন কথায় বাঁধা"
        },
        "p": [
          {
            "en": "Two likenesses have just been struck. In 18:45 the rain's green harvest dries into chaff that the winds carry off, and in 18:46 wealth and sons are weighed against the good deeds that endure. Now the passage turns to a Day. Wa yawma nusayyiru l-jibal: and the Day We set the mountains moving. Ibn Kathir opens by saying that Allah is telling of the terrors of the Day of Resurrection and the immense things that happen in it. As-Sa'di frames it almost the same way: a Day of terrors that unsettle and hardships that alarm.",
            "bn": "এর আগেই দুটি উপমা দেওয়া হয়েছে। ১৮:৪৫ আয়াতে বৃষ্টিতে গজানো সবুজ ফসল শুকিয়ে খড়কুটো হয়, বাতাস তা উড়িয়ে নেয়। ১৮:৪৬ আয়াতে ধনসম্পদ আর সন্তানকে মাপা হয় স্থায়ী নেক আমলের পাশে রেখে। এবার আলোচনা এক দিনের দিকে ফেরে। ওয়া ইয়াওমা নুসাইয়িরুল জিবাল: আর যেদিন আমি পাহাড়গুলোকে চালিয়ে দেব। ইবন কাসীর শুরুতেই বলেন, আল্লাহ এখানে কিয়ামত দিবসের ভয়াবহতা আর সেদিনের বিরাট বিরাট ঘটনার খবর দিচ্ছেন। সা'দীর কথাও প্রায় একই রকম: সেদিনের আতঙ্ক মানুষকে অস্থির করে, আর তার কাঠিন্য ভয়ে কাঁপিয়ে দেয়।"
          },
          {
            "en": "What does the opening and attach to? Al-Qurtubi reports that some grammarians joined it to the verse before, reading it as: the enduring good deeds are better with your Lord on the Day We set the mountains moving. He then quotes an-Nahhas: this is a mistake, because of the waw. The other view he gives supplies a verb, and remember the Day, and the Muyassar writes that verb into its gloss: mention to them the Day We remove the mountains from their places. Read this way, the verse is a scene set before its hearers, as the likeness in 18:45 was struck for them.",
            "bn": "শুরুর 'ওয়া' (আর) শব্দটি কিসের সঙ্গে যুক্ত? কুরতুবী জানান, কোনো কোনো ব্যাকরণবিদ একে আগের আয়াতের সঙ্গে জুড়ে পড়েছেন। তাঁদের পাঠে অর্থ দাঁড়ায়: যেদিন আমি পাহাড় চালিয়ে দেব, সেদিন স্থায়ী নেক আমলই তোমার রবের কাছে উত্তম। এরপর তিনি নাহহাসের কথা আনেন: এ পাঠ ভুল, কারণ মাঝে 'ওয়া' আছে। কুরতুবীর দেওয়া অন্য মতে এখানে একটি ক্রিয়া উহ্য: আর সেই দিনকে স্মরণ কর। মুয়াসসার সেই ক্রিয়াটিই ব্যাখ্যায় লিখে দেয়: তাদের কাছে সেই দিনের কথা বল, যেদিন আমি পাহাড়গুলোকে নিজ নিজ জায়গা থেকে সরিয়ে দেব। এভাবে পড়লে আয়াতটি শ্রোতাদের সামনে মেলে ধরা এক দৃশ্য, যেমন ১৮:৪৫ আয়াতের উপমাটি তাদের জন্যই দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways to Recite Nusayyiru",
          "bn": "নুসাইয়িরু পড়ার তিন ধারা"
        },
        "p": [
          {
            "en": "The first verb is recited in more than one way. Al-Baghawi reports that Ibn Kathir, Abu 'Amr and Ibn 'Amir read tusayyaru, passive, with the mountains as its subject: the Day the mountains are set moving. The Ibn Kathir here is the Qur'an reader of that name, not the commentator quoted elsewhere in this article. Al-Baghawi gives this reading's evidence as 81:3, wa idha l-jibalu suyyirat, and when the mountains are set moving. The rest, he says, read nusayyiru with the first-person nun, so that Allah names Himself as the one who moves them, and the mountains are its object.",
            "bn": "আয়াতের প্রথম ক্রিয়াটি একাধিকভাবে পড়া হয়েছে। বাগাভী জানান, ইবন কাসীর, আবু আমর ও ইবন আমির পড়েছেন 'তুসাইয়ারু', যেখানে কে চালাবেন তা বলা হয়নি, শুধু পাহাড়ের কথা: যেদিন পাহাড়গুলোকে চালানো হবে। এখানকার ইবন কাসীর কুরআনের একজন কারী, এ লেখায় অন্যত্র যাঁর তাফসীর উদ্ধৃত হয়েছে সেই মুফাসসির নন। বাগাভী এ পাঠের দলিল দেন ৮১:৩ আয়াত থেকে: ওয়া ইযাল জিবালু সুইয়িরাত, আর যখন পাহাড়গুলোকে চালানো হবে। বাকিরা, তাঁর ভাষায়, পড়েছেন 'নুসাইয়িরু', 'নূন' দিয়ে, অর্থাৎ 'আমি চালাব'। এ পাঠে আল্লাহ নিজেই বলছেন, পাহাড়গুলোকে তিনি চালাবেন।"
          },
          {
            "en": "Al-Qurtubi gives the same passive reading and adds al-Hasan to those who recited it. He then records a third: Ibn Muhaysin and Mujahid read tasiru l-jibalu, from the simple verb sara, the mountains travel. For that reading he points to 52:10, wa tasiru l-jibalu sayra, and the mountains travel on. Al-Qurtubi also reports a choice. Abu 'Ubayd preferred the first reading, nusayyiru with the nun, because of the next clause, wa hasharnahum, and We gathered them, which speaks in the same first person. Al-Qurtubi records the choice and does not argue the other readings down.",
            "bn": "কুরতুবীও 'তুসাইয়ারু' পাঠটি উল্লেখ করেন এবং এর পাঠকদের মধ্যে আল-হাসানের নাম যোগ করেন। তারপর তিনি তৃতীয় একটি পাঠ জানান। ইবন মুহাইসিন ও মুজাহিদ পড়েছেন 'তাসীরুল জিবালু', সাধারণ ক্রিয়া 'সারা' থেকে, অর্থাৎ পাহাড়গুলো চলবে। এ পাঠের সমর্থনে তিনি ৫২:১০ আয়াত দেখান: ওয়া তাসীরুল জিবালু সাইরা, আর পাহাড়গুলো চলতে থাকবে। কুরতুবী একটি পছন্দের কথাও জানান। আবু উবাইদ প্রথম পাঠ, 'নূন'-যুক্ত 'নুসাইয়িরু', বেছে নিয়েছিলেন। কারণ পরের বাক্যাংশ 'ওয়া হাশারনাহুম', আর আমি তাদের একত্র করলাম, সেখানেও আল্লাহ 'আমি' বলেই কথা বলছেন। কুরতুবী পছন্দটি লিখে রাখেন, অন্য পাঠগুলোকে খণ্ডন করেন না।"
          },
          {
            "en": "So three pictures sit inside one word, each with its own echo elsewhere in the Qur'an. In one, Allah says We move them, and the next clause continues in that voice. In another, the mountains are moved and the mover goes unnamed, as in 81:3. In the third, the mountains themselves travel, as in 52:10. None of the commentators quoted here treats one as cancelling the others. Whichever is recited, the mountains do not stay where they stand, and the verse moves straight from them to the ground they leave behind.",
            "bn": "এক শব্দের ভেতরে তাই তিনটি ছবি, আর প্রতিটির প্রতিধ্বনি কুরআনের অন্য কোথাও আছে। এক পাঠে আল্লাহ বলেন, আমি সেগুলোকে চালাব, আর পরের বাক্যও সেই সুরেই এগোয়। আরেক পাঠে পাহাড়কে চালানো হয়, চালনাকারীর নাম উহ্য থাকে, যেমন ৮১:৩ আয়াতে। তৃতীয় পাঠে পাহাড় নিজেই চলে, যেমন ৫২:১০ আয়াতে। এখানে উদ্ধৃত তাফসীরগুলোর কোনোটিই একটি পাঠ দিয়ে অন্যটিকে বাতিল করেনি। যে পাঠেই তিলাওয়াত হোক, পাহাড় নিজের জায়গায় থাকে না। আর আয়াত সেখান থেকে সোজা চলে যায় পাহাড়ের ছেড়ে যাওয়া জমিনের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Like Clouds, Wool, Then Dust",
          "bn": "মেঘের মতো, পশমের মতো, শেষে ধুলো"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the moving mountains through other verses. In 52:9 and 52:10 the sky sways and the mountains travel, which he glosses as leaving their places and passing away. In 27:88 you see them and think them fixed, while they pass as clouds pass. In 101:5 they become like carded wool. Then 20:105 to 20:107: My Lord will blast them away, and leave the ground a level plain, with no crookedness and no rise in it. He reads that as the mountains going, the ground levelling out, and the earth left a single smooth surface, with neither valley nor mountain.",
            "bn": "পাহাড় চলার কথা ইবন কাসীর ব্যাখ্যা করেন কুরআনের অন্য আয়াত দিয়ে। ৫২:৯ ও ৫২:১০ আয়াতে আকাশ দুলবে আর পাহাড় চলবে। তাঁর ব্যাখ্যায় এর মানে, পাহাড় নিজের জায়গা ছেড়ে চলে যাবে, মিলিয়ে যাবে। ২৭:৮৮ আয়াতে আপনি পাহাড় দেখে ভাববেন সেগুলো স্থির, অথচ সেগুলো মেঘের মতো ভেসে চলছে। ১০১:৫ আয়াতে পাহাড় হবে ধুনা পশমের মতো। তারপর ২০:১০৫ থেকে ২০:১০৭: আমার রব সেগুলোকে চূর্ণ করে উড়িয়ে দেবেন, জমিনকে করে রাখবেন সমতল ময়দান, যেখানে কোনো বাঁক বা উঁচু-নিচু দেখা যাবে না। ইবন কাসীর বলেন, পাহাড় চলে যাবে, ভূমি সমান হয়ে যাবে, পৃথিবী থাকবে এক মসৃণ সমতল, না উপত্যকা, না পাহাড়।"
          },
          {
            "en": "At-Tabari puts it in three verbs: We move the mountains off the earth, crumble them, and make them haba'an munbaththa, scattered dust. Al-Qurtubi gives two stages. First Allah removes them from their places on the face of the earth and drives them as clouds are driven, citing 27:88. Then they are broken and fall back to the earth, as 56:5 and 56:6 say: the mountains crumbled to powder and became scattered dust. Al-Baghawi defines the verb itself plainly: tasyir of the mountains is moving them from place to place.",
            "bn": "তাবারী কথাটি বলেন তিনটি ক্রিয়ায়: আমি পাহাড়গুলোকে জমিন থেকে সরিয়ে নেব, গুঁড়িয়ে দেব, আর বানিয়ে দেব 'হাবাআন মুমবাসসা', বিক্ষিপ্ত ধুলো। কুরতুবী দুটি ধাপ দেখান। প্রথমে আল্লাহ পাহাড়গুলোকে পৃথিবীর বুকে তাদের জায়গা থেকে সরিয়ে দেবেন, মেঘ যেমন চালানো হয় তেমনি চালাবেন। এখানে তিনি ২৭:৮৮ আয়াত উদ্ধৃত করেন। তারপর সেগুলো ভেঙে আবার জমিনে ঝরে পড়বে, যেমন ৫৬:৫ ও ৫৬:৬ আয়াতে আছে: পাহাড় চূর্ণবিচূর্ণ হয়ে বিক্ষিপ্ত ধুলোয় পরিণত হবে। বাগাভী ক্রিয়াটির সোজা সংজ্ঞা দেন: পাহাড়ের 'তাসয়ীর' মানে সেগুলোকে এক জায়গা থেকে আরেক জায়গায় সরিয়ে নেওয়া।"
          },
          {
            "en": "As-Sa'di lays the stages out in order. Allah removes the mountains from their places and makes them heaps of sand, then like carded wool, then they dwindle and fade away and become scattered dust. The earth then stands out and becomes a level plain with no crookedness and no rise in it, the wording of 20:106 and 20:107. The commentators order the images differently, but all end in the same place: the most fixed thing on earth is gone, and the ground lies flat.",
            "bn": "সা'দী ধাপগুলো সাজিয়ে দেন ক্রমানুসারে। আল্লাহ পাহাড়গুলোকে তাদের জায়গা থেকে সরিয়ে বালির স্তূপ বানাবেন। তারপর সেগুলো হবে ধুনা পশমের মতো। তারপর ক্ষয়ে ক্ষয়ে মিলিয়ে যাবে, হয়ে যাবে বিক্ষিপ্ত ধুলো। এরপর জমিন বেরিয়ে আসবে এক সমতল ময়দান হয়ে, যেখানে কোনো বাঁক নেই, উঁচু-নিচু নেই। এ শব্দগুলো ২০:১০৬ ও ২০:১০৭ আয়াতের। তাফসীরকারেরা ছবিগুলো সাজিয়েছেন ভিন্ন ভিন্নভাবে। তবু সবগুলো গিয়ে থামে একই জায়গায়: পৃথিবীর সবচেয়ে অটল জিনিসটি আর নেই, জমিন পড়ে আছে সমান হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Cover, No Hollow",
          "bn": "না আড়াল, না গর্ত"
        },
        "p": [
          {
            "en": "Wa tara l-arda barizah: and you see the earth barizah. At-Tabari defines it as visible, and explains: its appearing to the eyes of those who look, with nothing to screen it, no mountain and no tree, is its buruz. He says a group of the people of interpretation said much the same. From Mujahid, by two routes, he gives: no cover on it and no hollow, no building and no stone. From Qatadah: there is no building on it and no tree. Ibn Kathir gives no cover and no hollow from both men, and no building and no tree from Qatadah.",
            "bn": "ওয়া তারাল আরদা বারিযাহ: আর তুমি জমিনকে দেখবে 'বারিযাহ'। তাবারী এর অর্থ করেন দৃশ্যমান, আর ব্যাখ্যা দেন: যারা তাকায় তাদের চোখের সামনে জমিন খোলা পড়ে থাকবে, পাহাড় বা গাছ, কিছুই তাকে আড়াল করবে না। এটাই তার 'বুরূয'। তিনি বলেন, তাফসীরকারদের একটি দল প্রায় একই কথা বলেছেন। মুজাহিদ থেকে দুটি সূত্রে তিনি আনেন: তাতে কোনো আড়াল নেই, কোনো গর্ত নেই, কোনো দালান নেই, কোনো পাথর নেই। কাতাদা থেকে আনেন: তার উপর না কোনো দালান থাকবে, না গাছ। ইবন কাসীর 'আড়াল নেই, গর্ত নেই' কথাটি আনেন দুজনের নামেই, আর 'দালান নেই, গাছ নেই' কাতাদার নামে।"
          },
          {
            "en": "Al-Qurtubi gives the same meaning and says why: its fruits have been uprooted, its mountains torn out and its buildings pulled down, so it lies exposed. He adds that this is the position of the people of tafsir. Al-Baghawi lists what is missing as tree, mountain and plant, and points to 20:107, where no crookedness or rise is seen. The Muyassar names the missing cover differently: nothing remains on the earth to screen it of the created things that used to stand on it. Each list is short, and each ends with the same open ground.",
            "bn": "কুরতুবীও একই অর্থ দেন, সঙ্গে কারণটাও বলেন: জমিনের ফলমূল উপড়ে ফেলা হয়েছে, পাহাড় তুলে নেওয়া হয়েছে, দালানকোঠা ভেঙে ফেলা হয়েছে, তাই তা খোলা পড়ে আছে। তিনি যোগ করেন, তাফসীরকারদের মত এটাই। বাগাভী যা নেই তার তালিকা দেন: গাছ, পাহাড় আর উদ্ভিদ। সঙ্গে দেখান ২০:১০৭ আয়াত, যেখানে কোনো বাঁক বা উঁচু-নিচু চোখে পড়বে না। মুয়াসসার আড়ালের কথাটা বলে অন্যভাবে: জমিনের উপর যেসব সৃষ্টি দাঁড়িয়ে ছিল, তার কিছুই আর তাকে ঢেকে রাখবে না। প্রতিটি তালিকা ছোট, আর প্রতিটি শেষ হয় একই খোলা মাঠে।"
          },
          {
            "en": "Ibn Kathir turns from the ground to the people on it. Barizah, he says, means plain and open, with no landmark for anyone and no place to hide anyone. Rather, all of creation stands out in the open before their Lord, and nothing of them is hidden from Him. With mountains, trees and walls gone, there is no direction to run in and no place out of view.",
            "bn": "ইবন কাসীর জমিন থেকে দৃষ্টি ফেরান তার উপরের মানুষের দিকে। তাঁর ব্যাখ্যায় 'বারিযাহ' মানে খোলা ও প্রকাশ্য। সেখানে কারও জন্য কোনো চিহ্ন নেই, কাউকে আড়াল করার কোনো জায়গা নেই। বরং গোটা সৃষ্টি তাদের রবের সামনে খোলা ময়দানে দাঁড়িয়ে, তাদের কিছুই তাঁর কাছে গোপন নয়। পাহাড়, গাছ, দেয়াল যখন নেই, তখন পালানোর কোনো দিক থাকে না, লুকানোর কোনো জায়গাও না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Inside Brought Out",
          "bn": "ভেতরের সব বাইরে"
        },
        "p": [
          {
            "en": "A second reading of barizah looks below the surface rather than across it. Al-Qurtubi gives it with the words it is said: what is in the earth comes out, its treasures and its dead, as in 84:4, and it casts out what is within it and is emptied, and 99:2, and the earth brings out its burdens. He names this as the view of 'Ata'. Al-Baghawi reports 'Ata' too: it is the coming out of what lies inside the earth, the dead and others, so that you see its inside on its outside.",
            "bn": "'বারিযাহ'র দ্বিতীয় একটি ব্যাখ্যা জমিনের উপরিভাগ নয়, তার ভেতরের দিকে তাকায়। কুরতুবী 'বলা হয়' বলে এটি উল্লেখ করেন: জমিনের ভেতরে যা আছে তা বেরিয়ে আসবে, তার গুপ্তধন আর তার মৃতেরা। এর পক্ষে তিনি দেখান ৮৪:৪ আয়াত, আর জমিন তার ভেতরের সবকিছু বাইরে ফেলে দিয়ে খালি হয়ে যাবে, এবং ৯৯:২ আয়াত, আর জমিন তার ভার বের করে দেবে। তিনি জানান, এটি আতার মত। বাগাভীও আতার কথা আনেন: এ হলো জমিনের ভেতরে থাকা মৃত ও অন্য সবকিছুর বেরিয়ে আসা, ফলে তুমি জমিনের ভেতরটা তার বাইরে দেখতে পাবে।"
          },
          {
            "en": "At-Tabari has a related report, also introduced with it is said: the earth is barizah in that its people, who were in its belly, are now exposed on its back. So the commentators keep two meanings. The first, which al-Qurtubi calls the position of the people of tafsir, is a surface stripped of everything that screened it. The second, from 'Ata' and the report in at-Tabari, is a depth that gives back what it held. None of the commentators quoted here argues against either meaning, and this article leaves both standing.",
            "bn": "তাবারীতেও কাছাকাছি একটি বর্ণনা আছে, সেটিও 'বলা হয়' দিয়ে শুরু: জমিন 'বারিযাহ' এই অর্থে যে তার অধিবাসীরা, যারা তার পেটের ভেতরে ছিল, এখন তার পিঠের উপর খোলা পড়ে আছে। তাফসীরকারেরা তাই দুটি অর্থই রাখেন। প্রথমটিকে কুরতুবী তাফসীরকারদের মত বলেছেন: জমিনের উপরিভাগ, যা থেকে সব আড়াল সরিয়ে নেওয়া হয়েছে। দ্বিতীয়টি আতার এবং তাবারীর ওই বর্ণনার: জমিনের গভীর, যা নিজের ভেতরে রাখা সবকিছু ফিরিয়ে দেয়। এখানে উদ্ধৃত তাফসীরগুলোর কোনোটিই কোনো অর্থের বিরুদ্ধে যুক্তি দেয়নি, এ লেখাও দুটিকেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered From Deserts and Seabeds",
          "bn": "মরুভূমি ও সাগরতল থেকে একত্র"
        },
        "p": [
          {
            "en": "Wa hasharnahum: and We gathered them. At-Tabari says: We gathered them to the place where the reckoning is held. Al-Qurtubi says to the standing-place, al-Baghawi to the standing-place and the reckoning, all together, and the Muyassar, the first and the last, for the standing of the reckoning. Ibn Kathir names the range: the first of them and the last, with none left, young or old. He sets beside it 56:49 and 56:50, and 11:103, a Day for which mankind is gathered.",
            "bn": "ওয়া হাশারনাহুম: আর আমি তাদের একত্র করলাম। তাবারী বলেন: আমি তাদের জড়ো করলাম সেই জায়গায়, যেখানে হিসাব হবে। কুরতুবী বলেন, দাঁড়ানোর ময়দানে। বাগাভী বলেন, সবাইকে একসঙ্গে দাঁড়ানোর ময়দানে ও হিসাবের জন্য। মুয়াসসার বলে, আগের ও পরের সবাইকে, হিসাবের জন্য দাঁড়ানোর ময়দানে। ইবন কাসীর জানান কারা: তাদের প্রথম জন থেকে শেষ জন পর্যন্ত, ছোট বা বড় কেউ বাদ যাবে না। এর পাশে তিনি রাখেন ৫৬:৪৯ ও ৫৬:৫০ আয়াত, আর ১১:১০৩ আয়াত, যেদিনের জন্য সব মানুষকে একত্র করা হবে।"
          },
          {
            "en": "Al-Qurtubi widens the circle: their righteous and their wicked, their jinn and their humans. As-Sa'di describes where they come from. Allah gathers all of creation on that levelled earth, leaving none of them, the first and the last, from the depths of the open deserts and the beds of the seas. He gathers them after they had been scattered and restores them, after they had been torn apart, as a new creation. At-Tabari puts the same in a single clause: We left none of them beneath the earth. Whatever had become of a body, no one is left out.",
            "bn": "কুরতুবী পরিধিটা আরও বড় করেন: তাদের নেককার ও বদকার, তাদের জিন ও মানুষ, সবাই। সা'দী বলেন, তারা আসবে কোথা থেকে। আল্লাহ সেই সমতল জমিনে গোটা সৃষ্টিকে একত্র করবেন, কাউকে বাদ দেবেন না। আগের ও পরের সবাইকে আনবেন বিস্তীর্ণ মরুভূমির গভীর থেকে, সাগরের তলদেশ থেকে। ছড়িয়ে-ছিটিয়ে যাওয়ার পর তিনি তাদের জড়ো করবেন। ছিন্নভিন্ন হয়ে যাওয়ার পর তাদের ফিরিয়ে আনবেন নতুন সৃষ্টি হিসেবে। তাবারী একই কথা বলেন এক বাক্যে: তাদের কাউকে আমি মাটির নিচে রেখে দিইনি। শরীরের যা-ই হয়ে থাকুক, কেউ বাদ পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pools, Braids and Broken Faith",
          "bn": "জলাশয়, বেণি আর ভাঙা কথা"
        },
        "p": [
          {
            "en": "Fa-lam nughadir minhum ahada: and We did not leave out a single one of them. At-Tabari glosses nughadir as we did not leave, we did not keep back. He notes that Arabs say both ma ghadartu min al-qawmi ahadan and ma aghdartu, I left none of the people behind, and cites a line of rajaz verse that uses the second form. Al-Qurtubi gives the same sense, ghadartu kadha, I left it, and supports it with a line of 'Antara's poetry in which a fallen fighter is left lying in the dust.",
            "bn": "ফালাম নুগাদির মিনহুম আহাদা: আর তাদের একজনকেও আমি বাদ রাখিনি। তাবারী 'নুগাদির'-এর অর্থ করেন: আমি ছেড়ে দিইনি, কাউকে রেখে দিইনি। তিনি জানান, আরবরা দুভাবেই বলে, 'মা গাদারতু মিনাল কাওমি আহাদান' আর 'মা আগদারতু', অর্থাৎ দলের কাউকে আমি পেছনে ফেলে আসিনি। দ্বিতীয় রূপের প্রমাণে তিনি রাজায ছন্দের একটি পঙক্তি উদ্ধৃত করেন। কুরতুবীও একই অর্থ দেন, 'গাদারতু কাযা', আমি এটা ছেড়ে এসেছি। সমর্থনে আনেন আনতারার কবিতার একটি পঙক্তি, যেখানে এক পড়ে যাওয়া যোদ্ধাকে ধুলোয় পড়ে থাকা অবস্থায় ফেলে আসা হয়।"
          },
          {
            "en": "Then al-Qurtubi traces the root through ordinary words. Mughadarah is leaving. Ghadr, treachery, comes from it, because it leaves off keeping faith. A ghadir, a pool of water, is so called because the water went on and left it behind. A woman's ghada'ir, her braids, take the name because she places them behind her. Each pictures something left behind; on that Day, no one is. The same verb returns two verses later, in 18:49, where the record leaves nothing small or great.",
            "bn": "এরপর কুরতুবী ধাতুটিকে অনুসরণ করেন রোজকার কয়েকটি শব্দের ভেতর দিয়ে। 'মুগাদারা' মানে ছেড়ে যাওয়া। 'গাদর', অর্থাৎ বিশ্বাসঘাতকতা, এসেছে এখান থেকেই, কারণ তা কথা রাখা ছেড়ে দেয়। পানির জলাশয়কে 'গাদীর' বলা হয়, কারণ পানি চলে গিয়ে তাকে পেছনে ফেলে গেছে। নারীর বেণিকে বলা হয় 'গাদাইর', কারণ সে তা পেছনে রাখে। প্রতিটি শব্দে পেছনে কিছু ফেলে যাওয়ার ছবি। অথচ সেদিন কেউ পেছনে পড়ে থাকবে না। একই ক্রিয়া দুই আয়াত পরে, ১৮:৪৯ আয়াতে, আবার আসে, যেখানে আমলনামা ছোট-বড় কিছুই বাদ রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Open Ground Before the Rows",
          "bn": "সারির আগে খোলা মাঠ"
        },
        "p": [
          {
            "en": "The verse is the first step of a scene that the next ones complete. In 18:48 the gathered are set before their Lord in rows, and in 18:49 the record is laid down; each is a verse of its own and is only pointed to here. None of the tafsir texts consulted for this verse attaches a hadith to it, so it is read through the Qur'an's own parallels, as Ibn Kathir reads it. It describes all of creation, the first and the last, and singles out no people or place in this world.",
            "bn": "আয়াতটি একটি দৃশ্যের প্রথম ধাপ, পরের আয়াতগুলো দৃশ্যটি পূর্ণ করে। ১৮:৪৮ আয়াতে একত্র করা মানুষদের সারি বেঁধে তাদের রবের সামনে হাজির করা হয়। ১৮:৪৯ আয়াতে আমলনামা সামনে রাখা হয়। দুটিই আলাদা আয়াত, এখানে কেবল সেদিকে ইশারা করা হলো। এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই একে পড়তে হয় কুরআনের নিজের সমান্তরাল আয়াতগুলো দিয়ে, যেভাবে ইবন কাসীর পড়েছেন। আয়াতটি আগের ও পরের সমগ্র সৃষ্টির কথা বলে, এ দুনিয়ার কোনো জাতি বা জায়গাকে আলাদা করে চিহ্নিত করে না।"
          },
          {
            "en": "Read in its place in the sura, the verse finishes what the parables began. The proud man's garden fell on its trellises, the rain's harvest became chaff, and here the mountains themselves move and the ground lies bare. Much of what a person leans on in this life works like a mountain: something tall to shelter behind, a fixed point to steer by, a place to stay out of sight. The verse takes all of it away and leaves people standing in the open before their Lord, every one of them present.",
            "bn": "সূরার ভেতরে নিজের জায়গায় রেখে পড়লে দেখা যায়, উপমাগুলো যা শুরু করেছিল, এ আয়াত তা শেষ করে। অহংকারী লোকটির বাগান মাচানসহ ভেঙে পড়েছিল, বৃষ্টির ফসল হয়েছিল খড়কুটো, আর এখানে পাহাড়ই সরে যায়, জমিন পড়ে থাকে খালি। এ জীবনে মানুষ যার উপর ভর দেয়, তার অনেকটাই পাহাড়ের মতো: আড়াল নেওয়ার মতো উঁচু কিছু, পথ চেনার মতো স্থির কোনো চিহ্ন, চোখের আড়ালে থাকার মতো কোনো জায়গা। আয়াত সব সরিয়ে নেয়। মানুষকে দাঁড় করায় খোলা ময়দানে, তাদের রবের সামনে, একজনও অনুপস্থিত নয়।"
          }
        ]
      }
    ]
  },
  "18:50": {
    "sections": [
      {
        "h": {
          "en": "Told Again, Aimed Anew",
          "bn": "আবার বলা, নতুন লক্ষ্য"
        },
        "p": [
          {
            "en": "The prostration to Adam is told across several surahs, and by al-Kahf its outline is already familiar. At-Tabari opens the verse not as fresh narration but as a reminder aimed at the idolaters: it recalls how Iblis envied their father and grew proud when told to bow, and it warns that he carries the same enmity toward them. So the surah's weight here does not fall on the old scene. It falls on the question that the scene is dragged forward to ask a living listener.",
            "bn": "আদমকে সিজদার ঘটনা কুরআনের কয়েকটি সূরায় এসেছে, তাই কাহফে পৌঁছে এর রূপরেখা আগে থেকেই চেনা। তাবারী এই আয়াতকে নতুন কোনো কাহিনি হিসেবে শুরু করেন না, বরং মুশরিকদের উদ্দেশে এক স্মরণ হিসেবে। এতে মনে করিয়ে দেওয়া হয়, সিজদার হুকুম পেয়ে ইবলিস কীভাবে তাদের পিতাকে হিংসা করেছিল আর অহংকারে ফুলে উঠেছিল, আর সতর্ক করা হয় যে তাদের প্রতিও তার সেই একই শত্রুতা। তাই সূরার ভার এখানে পুরোনো দৃশ্যের ওপর পড়ে না। পড়ে সেই প্রশ্নের ওপর, যে প্রশ্ন করার জন্যই দৃশ্যটাকে টেনে আনা হয়েছে জীবিত এক শ্রোতার সামনে।"
          },
          {
            "en": "Ibn Kathir reads the whole verse as a rebuke. God warns the children of Adam of the enmity of Iblis toward them and toward their father before them, and reproaches those who follow him against the very Creator who made them from nothing and sustains them by His kindness. The bow the angels made, Ibn Kathir adds, was a prostration of honour and respect, not of worship. What al-Kahf then presses is why a creature would honour Iblis and defy the One so owed.",
            "bn": "ইবন কাসীর গোটা আয়াতটিকেই এক ভর্ৎসনা হিসেবে পড়েন। আল্লাহ আদম-সন্তানদের সতর্ক করছেন, ইবলিস তাদের শত্রু, যেমন শত্রু ছিল তাদের আগে তাদের পিতার। আর তিরস্কার করছেন তাদের, যারা নিজের স্রষ্টার বিরুদ্ধে গিয়ে ইবলিসের অনুসরণ করে, অথচ সেই স্রষ্টা তাদের শূন্য থেকে গড়েছেন আর দয়া করে টিকিয়ে রেখেছেন। ইবন কাসীর যোগ করেন, ফেরেশতাদের সিজদা ছিল সম্মান ও মর্যাদার, ইবাদতের নয়। কাহফ এরপর যে প্রশ্নটা চেপে ধরে তা হলো: যাঁর কাছে সে এত ঋণী, তাঁকে অমান্য করে কোনো সৃষ্টি কেন ইবলিসকে সম্মান দেবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Was He of the Jinn?",
          "bn": "সে কি জ্বীনদের একজন?"
        },
        "p": [
          {
            "en": "The clause 'he was of the jinn' split the commentators, and the split is worth keeping open. Al-Hasan al-Basri held that Iblis was never an angel, not for the blink of an eye, but was the origin of the jinn just as Adam is the origin of mankind. Ibn Kathir reports this from al-Hasan through Ibn Jarir with a sound chain, and both at-Tabari and al-Baghawi carry the same saying. On this reading, the exception in 'they prostrated, except Iblis' marks out a being of a different make from the very start.",
            "bn": "'সে ছিল জ্বীনদের অন্তর্ভুক্ত।' এই টুকরোটি নিয়ে তাফসিরকারদের মত ভাগ হয়ে গেছে, আর সেই ভাগটা খোলা রাখাই ঠিক। হাসান বসরি বলেন, ইবলিস চোখের পলকের জন্যও কখনো ফেরেশতা ছিল না; বরং আদম যেমন মানবজাতির মূল, তেমনি সে জ্বীনদের মূল। ইবন কাসীর এ কথা হাসান থেকে ইবন জারিরের সূত্রে সহিহ সনদে বর্ণনা করেন, আর তাবারী ও বাগভী দুজনেও একই বক্তব্য আনেন। এই পাঠে ব্যতিক্রমটি, অর্থাৎ 'তারা সিজদা করল, ইবলিস ছাড়া', এমন এক সত্তাকে আলাদা করে দেখায় যে গোড়া থেকেই ভিন্ন গড়নের।"
          },
          {
            "en": "The other side runs through Ibn Abbas. In reports he transmits, Iblis belonged to a clan of angels called 'the jinn,' created from the fire of the scorching wind among the angels, and he was a keeper of the Garden; Ibn Abbas even argues that had he not been of the angels, he would not have been included in the command to prostrate. At-Tabari gathers a further gloss: some said he was called 'of the jinn' because such beings conceal themselves from human sight, and some because he guarded the Garden and was named after it.",
            "bn": "অন্য মতটি এসেছে ইবন আব্বাসের সূত্রে। তাঁর বর্ণনায়, ইবলিস ছিল ফেরেশতাদের এমন এক গোত্রের, যাদের বলা হতো 'জ্বীন'; ফেরেশতাদের মধ্যে তারা সৃষ্টি হয়েছিল প্রখর লু-হাওয়ার আগুন থেকে, আর সে ছিল জান্নাতের এক রক্ষক। ইবন আব্বাস তো যুক্তি দেন, সে ফেরেশতাদের একজন না হলে সিজদার হুকুমের ভেতর তাকে ধরাই হতো না। তাবারী আরও একটি ব্যাখ্যা আনেন: কেউ বলেন, তাকে 'জ্বীন' বলা হয়েছে, কারণ এ ধরনের সত্তা মানুষের চোখ থেকে আড়ালে থাকে; আর কেউ বলেন, সে জান্নাতের পাহারাদার ছিল, তাই জান্নাতের নামেই তার এই নাম।"
          },
          {
            "en": "At-Tabari lines these views up without ruling between them, and Ibn Kathir sounds a caution: many of the fuller stories, that Iblis was a noble angel named Azazil, or that he ruled the lowest heaven, come from Israelite lore passed on only to be examined, and the Qur'an stands in no need of them. So the honest report is a disagreement left standing. What the verse fixes is not his species but his choice.",
            "bn": "তাবারী মতগুলো পাশাপাশি সাজিয়ে দেন, কোনটি ঠিক তা বলে দেন না। আর ইবন কাসীর সতর্ক করেন: বড় বড় কাহিনির অনেকগুলো, যেমন ইবলিস ছিল আজাজিল নামের এক সম্মানিত ফেরেশতা, কিংবা সে সবচেয়ে নিচের আসমান শাসন করত, এসেছে ইসরাইলি বর্ণনা থেকে। এসব কেবল যাচাই করে দেখার জন্য বলা হয়, আর কুরআনের এগুলোর কোনো প্রয়োজন নেই। তাই সৎভাবে বলতে গেলে, মতভেদটা মতভেদ হিসেবেই থেকে যায়। আয়াত তার জাত নিশ্চিত করে না, নিশ্চিত করে তার বেছে নেওয়া পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "Departing the Command",
          "bn": "হুকুম থেকে বেরিয়ে যাওয়া"
        },
        "p": [
          {
            "en": "Then 'he departed from the command of his Lord.' At-Tabari takes the verb fasaqa in its plain Arabic weight: he went out, swerved and turned aside from what he was ordered. He reaches for ordinary speech to show it, the way Arabs say a ripe date has fasaqa when it slips from its skin, or a mouse has fasaqa when it bolts from its hole to do damage. Ibn Kathir gives the same sense: fisq is a stepping outside, a walking clear of the bounds of obedience.",
            "bn": "তারপর 'সে তার রবের হুকুম থেকে বেরিয়ে গেল।' তাবারী 'ফাসাকা' শব্দটিকে আরবি ভাষার সাধারণ অর্থেই নেন: সে বেরিয়ে গেল, যা আদেশ করা হয়েছিল তা থেকে সরে গেল, পাশ কাটিয়ে গেল। কথাটা বোঝাতে তিনি আরবদের রোজকার কথা টেনে আনেন। পাকা খেজুর খোসা ছেড়ে বেরিয়ে এলে আরবরা বলে খেজুরটি 'ফাসাকা' করেছে; ইঁদুর গর্ত থেকে বেরিয়ে ক্ষতি করতে ছুটলে বলে ইঁদুরটি 'ফাসাকা' করেছে। ইবন কাসীরও একই অর্থ দেন: ফিসক মানে বাইরে পা রাখা, আনুগত্যের সীমা ছেড়ে বেরিয়ে যাওয়া।"
          },
          {
            "en": "What he stepped out of was obedience, and its root was pride. At-Tabari's own opening names the sin as arrogance and as envy of Adam, and al-Muyassar says flatly that Iblis did not bow out of pride and jealousy. Mujahid, quoted by at-Tabari, pins the departure to the exact moment: he disobeyed in the matter of prostrating to Adam. As-Sa'di lets Iblis convict himself with words the Qur'an records elsewhere, 'Shall I bow to one You made from clay?' and 'I am better than he.'",
            "bn": "সে বেরিয়ে গিয়েছিল আনুগত্য থেকে, আর এর মূলে ছিল অহংকার। তাবারী শুরুতেই এই গুনাহের নাম বলে দেন: অহংকার আর আদমের প্রতি হিংসা। মুয়াসসারও সাফ বলে, ইবলিস অহংকার আর হিংসার কারণেই সিজদা করেনি। তাবারী মুজাহিদের যে কথা এনেছেন, তাতে বেরিয়ে যাওয়ার মুহূর্তটা একেবারে নির্দিষ্ট: আদমকে সিজদা করার ব্যাপারেই সে নাফরমানি করেছিল। আর সাদী ইবলিসকে তার নিজের মুখের কথাতেই দোষী করেন, যে কথা কুরআন অন্য জায়গায় উল্লেখ করেছে: 'যাকে তুমি মাটি দিয়ে গড়েছ, তাকে কি আমি সিজদা করব?' আর 'আমি তার চেয়ে উত্তম।'"
          }
        ]
      },
      {
        "h": {
          "en": "Light and Smokeless Fire",
          "bn": "আলো ও ধোঁয়াহীন আগুন"
        },
        "p": [
          {
            "en": "The origin behind the refusal is set down in a sound hadith. In Sahih Muslim, Aisha (may Allah be pleased with her) reports that the Prophet, peace be upon him, said: 'The angels were created from light, the jinn were created from a smokeless flame of fire, and Adam was created from what has been described to you.' The report stands in Muslim's Sahih, so its soundness is settled. It names the raw stuff of each kind of creature.",
            "bn": "অস্বীকারের পেছনে যে উৎস কাজ করেছে, তার কথা এসেছে এক সহিহ হাদিসে। সহিহ মুসলিমে আয়িশা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: 'ফেরেশতাদের সৃষ্টি করা হয়েছে আলো থেকে, জ্বীনদের সৃষ্টি করা হয়েছে ধোঁয়াহীন আগুনের শিখা থেকে, আর আদমকে সৃষ্টি করা হয়েছে সেই জিনিস থেকে, যার বর্ণনা তোমাদের দেওয়া হয়েছে।' হাদিসটি সহিহ মুসলিমে আছে, তাই এটি সহিহ কি না, সে প্রশ্ন আর ওঠে না। কোন ধরনের সৃষ্টি কী দিয়ে তৈরি, হাদিসটি তা বলে দেয়।"
          },
          {
            "en": "Ibn Kathir cites this very hadith at 'he was of the jinn': Iblis was made from a smokeless flame while the angels were made from light, and 'when the need comes, every vessel spills what it holds.' His nature, kept hidden while he worshipped among the angels, betrayed him at the test. Yet notice what the hadith settles and what it does not. It fixes the material of each creation; it does not by itself decide the older dispute over whether Iblis was angel or jinn, which is why the commentators still weigh the clause so carefully.",
            "bn": "'সে ছিল জ্বীনদের একজন' কথাটির ব্যাখ্যায় ইবন কাসীর ঠিক এই হাদিসটিই আনেন: ইবলিসকে বানানো হয়েছিল ধোঁয়াহীন আগুনের শিখা থেকে, আর ফেরেশতাদের আলো থেকে; আর 'দরকারের সময় প্রতিটি পাত্র থেকে তা-ই উপচে পড়ে, যা তার ভেতরে আছে।' ফেরেশতাদের সঙ্গে ইবাদত করার দিনগুলোতে তার আসল স্বভাব ঢাকা ছিল; পরীক্ষা আসতেই সেই স্বভাবই তাকে ধরিয়ে দিল। তবে খেয়াল করুন, হাদিসটি কোন প্রশ্নের মীমাংসা করে আর কোনটির করে না। কে কী দিয়ে তৈরি, তা হাদিসটি ঠিক করে দেয়। কিন্তু ইবলিস ফেরেশতা ছিল না জ্বীন, সেই পুরোনো বিতর্ক হাদিসটি নিজে থেকে মেটায় না। এ কারণেই তাফসিরকারেরা আজও এই অংশটুকু এত সাবধানে বিচার করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Did Iblis Have Offspring?",
          "bn": "ইবলিসের কি বংশধর ছিল?"
        },
        "p": [
          {
            "en": "'And his offspring,' the verse adds. Ma'arif al-Quran reads the word to show that Iblis has descendants and a host of followers, and notes that some commentators take 'progeny' here to mean his accomplices, so offspring from his loins is not strictly required. At-Tabari carries both readings side by side: Qatada says they breed as the children of Adam breed, while Ibn Zayd calls Iblis the father of the jinn as Adam is the father of mankind, with a devil paired to every human born.",
            "bn": "আয়াত এরপর যোগ করে: 'আর তার বংশধরকে'। মাআরিফুল কুরআন এ শব্দ থেকে বোঝে, ইবলিসের বংশধর আছে, আছে অনুসারীদের বিরাট বাহিনী। সেই সঙ্গে জানায়, কোনো কোনো তাফসিরকার এখানে 'বংশধর' বলতে তার সহযোগীদের বোঝেন; তাই তার ঔরসজাত সন্তানই হতে হবে, এমন নয়। তাবারী দুই মতই পাশাপাশি রাখেন। কাতাদা বলেন, আদম-সন্তানদের মতোই তাদের বংশবৃদ্ধি হয়। আর ইবন যায়দ বলেন, আদম যেমন মানুষের পিতা, ইবলিস তেমনি জ্বীনদের পিতা; যত মানুষ জন্মায়, প্রত্যেকের সঙ্গে জোড়া বাঁধা থাকে একটি শয়তান।"
          },
          {
            "en": "Al-Qurtubi lays the debate out frankly. Some hold that Iblis has children from his loins; others say he has none, and that 'his offspring' are simply his helpers among the devils. Ibn Atiyya reads the plain sense as the whispering devils who push people toward wrong. Al-Qushayri draws it together: God has told us Iblis has followers and offspring who whisper to the children of Adam and are their enemies, but the manner of their reproduction is not fixed for us and waits upon a sound transmission.",
            "bn": "কুরতুবী বিতর্কটা খোলাখুলি তুলে ধরেন। কেউ বলেন, ইবলিসের ঔরসজাত সন্তান আছে; কেউ বলেন, নেই, 'তার বংশধর' মানে কেবল শয়তানদের মধ্যে তার সাহায্যকারীরা। ইবন আতিয়্যার মতে আয়াতের সোজা অর্থ হলো সেই শয়তানেরা, যারা কুমন্ত্রণা দিয়ে মানুষকে অন্যায়ের দিকে ঠেলে দেয়। কুশায়রি সব কথা এক জায়গায় আনেন: আল্লাহ আমাদের জানিয়েছেন, ইবলিসের অনুসারী ও বংশধর আছে, তারা আদম-সন্তানদের কুমন্ত্রণা দেয় এবং তাদের শত্রু। কিন্তু তাদের বংশবৃদ্ধি কীভাবে হয়, তা আমাদের নির্দিষ্ট করে জানানো হয়নি; এ বিষয়ে জানতে হলে সহিহ বর্ণনা লাগবে।"
          },
          {
            "en": "What is sound, al-Qurtubi and Ma'arif agree, is a hadith that Humaidi placed in his Combination of the Two Sahihs, from Salman: the Prophet, peace be upon him, told him not to be the first to enter the market or the last to leave it, for there the devil lays his eggs and hatches his brood. As for the named devils that some lists supply, Ibn Atiyya notes that they rest on chains that are not sound, except that Muslim records a devil of the prayer called Khinzab, and at-Tirmidhi mentions one of the ablution called al-Walahan.",
            "bn": "কুরতুবী আর মাআরিফ একমত যে এ বিষয়ে সহিহ হলো একটি হাদিস, যা হুমাইদি তাঁর 'দুই সহিহের সংকলন'-এ সালমান থেকে এনেছেন। নবী ﷺ তাঁকে বলেছিলেন, তিনি যেন বাজারে সবার আগে না ঢোকেন, আবার সবার শেষে না বেরোন; কারণ সেখানেই শয়তান ডিম পাড়ে আর বাচ্চা ফোটায়। আর কিছু তালিকায় শয়তানদের যে নামগুলো পাওয়া যায়, ইবন আতিয়্যা বলেন, সেগুলোর সনদ সহিহ নয়। ব্যতিক্রম কেবল দুটি: মুসলিম নামাজের এক শয়তানের কথা এনেছেন, যার নাম খিনজাব; আর তিরমিযী ওজুর এক শয়তানের কথা বলেছেন, যার নাম আল-ওয়ালাহান।"
          }
        ]
      },
      {
        "h": {
          "en": "An Enemy Taken as Guardian",
          "bn": "শত্রুকেই অভিভাবক বানানো"
        },
        "p": [
          {
            "en": "Now the verse wheels on its listener. Al-Qurtubi says God halts the disbelievers by way of reproach with the words 'will you then take him?' At-Tabari expands the charge: will you, children of Adam, befriend and obey the very one who scorned your father, envied him, and coaxed him out of the Garden into a narrow life on earth, while you turn from the Lord who honoured you, who had His angels bow to your father and poured on you gifts beyond counting? The question answers itself.",
            "bn": "এবার আয়াত সরাসরি শ্রোতার দিকে ফেরে। কুরতুবী বলেন, 'তবু কি তোমরা তাকে গ্রহণ করবে?' কথাটি দিয়ে আল্লাহ কাফিরদের ভর্ৎসনা করে থামিয়ে দেন। তাবারী অভিযোগটা খুলে বলেন: হে আদম-সন্তান, যে তোমাদের পিতাকে তুচ্ছ করেছে, তাঁকে হিংসা করেছে, ফুসলিয়ে জান্নাত থেকে বের করে দুনিয়ার কষ্টের জীবনে নামিয়ে এনেছে, তোমরা কি তাকেই বন্ধু বানাবে, তার কথা মানবে? আর মুখ ফিরিয়ে নেবে সেই রব থেকে, যিনি তোমাদের সম্মান দিয়েছেন, ফেরেশতাদের দিয়ে তোমাদের পিতাকে সিজদা করিয়েছেন, আর তোমাদের ওপর অগণিত নিয়ামত ঢেলে দিয়েছেন? প্রশ্নের মধ্যেই জবাব রয়ে গেছে।"
          },
          {
            "en": "As-Sa'di frames it as a choice between two guardianships. On one side stands Iblis, who commands nothing but indecency and wrong; on the other stands the Most Merciful, in whose guardianship lies every happiness, success and joy. The verse, he says, is itself a push to take Satan as an enemy, since no one but a wrongdoer would take his true enemy as a friend. He seals it with God's own word: 'Allah is the ally of those who believe; He brings them out of the darknesses into the light' (2:257).",
            "bn": "সাদীর কাছে এটা দুই অভিভাবকের মধ্যে একজনকে বেছে নেওয়ার প্রশ্ন। একদিকে ইবলিস, যে অশ্লীলতা আর অন্যায় ছাড়া আর কিছুর হুকুম দেয় না; অন্যদিকে পরম দয়াময়, যাঁর অভিভাবকত্বেই আছে সব সুখ, সফলতা আর আনন্দ। তিনি বলেন, আয়াতটি নিজেই শয়তানকে শত্রু হিসেবে গ্রহণ করার তাগিদ দেয়; কারণ জালিম ছাড়া কেউ নিজের আসল শত্রুকে বন্ধু বানায় না। শেষে তিনি আল্লাহর বাণী দিয়ে কথাটা পাকা করেন: 'আল্লাহ মুমিনদের অভিভাবক; তিনি তাদের অন্ধকার থেকে আলোর দিকে বের করে আনেন' (২:২৫৭)।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wretched Exchange",
          "bn": "নিকৃষ্ট বিনিময়"
        },
        "p": [
          {
            "en": "'Wretched, for the wrongdoers, as an exchange.' Qatada, quoted by both at-Tabari and al-Baghawi, reads it as the ruin of a trade: wretched is what they took in exchange when they obeyed Iblis in place of worshipping their Lord. Al-Qurtubi glosses it the same way, wretched is the worship of Satan set in the place of the worship of God. As-Sa'di drives the point home: no injustice is greater than a man who takes his real enemy for a guardian and abandons the praiseworthy Protector.",
            "bn": "'জালিমদের জন্য এ বিনিময় কতই না নিকৃষ্ট!' কাতাদার কথা তাবারী ও বাগভী দুজনেই এনেছেন; তিনি এখানে দেখেন একটা লোকসানের কারবার: রবের ইবাদত ছেড়ে ইবলিসের হুকুম মেনে তারা যা বদলে নিল, তা কতই না নিকৃষ্ট। কুরতুবীর ব্যাখ্যাও একই: আল্লাহর ইবাদতের জায়গায় শয়তানের ইবাদত বসানো কত নিকৃষ্ট! সাদী কথাটা আরও স্পষ্ট করে দেন: যে মানুষ নিজের আসল শত্রুকে অভিভাবক বানায় আর প্রশংসিত রক্ষককে ছেড়ে দেয়, তার চেয়ে বড় জুলুম আর নেই।"
          },
          {
            "en": "This needs saying plainly. The verse condemns a choice, not a class of living people. It describes the wrongdoers' exchange, the trading of the worship of God for obedience to His enemy, and it licenses nothing against any living person or community. Its summons is turned inward, on the reader's own loyalty; it is an invitation to see a bad bargain for what it is and to undo it while there is still time, not a warrant to judge anyone else's heart.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত নিন্দা করছে একটা বেছে নেওয়াকে, জীবিত কোনো মানুষের দলকে নয়। এখানে বলা হচ্ছে জালিমদের সেই বিনিময়ের কথা, যেখানে আল্লাহর ইবাদতের বদলে তাঁর শত্রুর আনুগত্য কেনা হয়। জীবিত কোনো ব্যক্তি বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। এর ডাক ভেতরের দিকে, পাঠকের নিজের আনুগত্যের দিকে। আয়াতটি ডাকে লোকসানের কারবারটাকে চিনে নিতে, আর সময় থাকতেই তা থেকে ফিরে আসতে; অন্য কারও অন্তরের বিচার করার সনদ এটি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Choice Left Open",
          "bn": "সিদ্ধান্ত আপনার হাতে"
        },
        "p": [
          {
            "en": "Al-Kahf keeps to one edge of the old story here. Not the drama of the fall but the choice of a master is what it sets before you: Iblis and his kind offered as protectors 'apart from Me,' with the decision left on your side of the line. As-Sa'di's reading holds the whole of it. Every happiness lies in the guardianship you were offered, and every loss in the one you were warned against, so the enemy named here is an enemy worth naming twice.",
            "bn": "পুরোনো কাহিনির পুরোটা নয়, সূরা কাহফ এখানে কেবল একটা দিক ধরে থাকে। পতনের নাটক নয়, বরং কাকে প্রভু বানাবেন, সেই প্রশ্নটাই আপনার সামনে রাখে: ইবলিস আর তার দলবলকে 'আমাকে বাদ দিয়ে' অভিভাবক বানানোর কথা তোলা হয়, আর সিদ্ধান্তটা ছেড়ে দেওয়া হয় আপনার ওপর। সাদীর ব্যাখ্যায় পুরো কথাটা ধরা আছে। যে অভিভাবকত্ব আপনাকে দেওয়া হয়েছিল, তাতেই সব সুখ; আর যার ব্যাপারে আপনাকে সাবধান করা হয়েছিল, তাতেই সব লোকসান। তাই এখানে যে শত্রুর নাম নেওয়া হলো, তার নাম বারবার নেওয়ার মতোই।"
          },
          {
            "en": "So the verse asks a plain thing. The enemy is named, the trade is priced, and the turning is left in your hands. It does not stop here to answer every claim Satan makes for himself; that comes in what follows. What it presses now is loyalty. You were made and are kept alive by One who honoured you, and you are courted by another who was your enemy from the first day and wishes only your ruin, and between those two the verse asks whom you will call your guardian.",
            "bn": "তাই আয়াতের দাবি খুব সোজা। শত্রুর নাম বলে দেওয়া হয়েছে, কারবারের দামও জানিয়ে দেওয়া হয়েছে, আর ফিরে আসার ভার রাখা হয়েছে আপনার হাতে। শয়তান নিজের পক্ষে যত দাবি করে, তার প্রতিটির জবাব দিতে আয়াত এখানে থামে না; সেটা আসবে পরের আয়াতগুলোতে। এখন আয়াতের জোর আনুগত্যের ওপর। একজন আপনাকে সৃষ্টি করেছেন, বাঁচিয়ে রাখছেন, সম্মান দিয়েছেন। আরেকজন আপনাকে টানছে, যে প্রথম দিন থেকেই আপনার শত্রু আর কেবল আপনার সর্বনাশ চায়। এই দুজনের মধ্যে কাকে আপনি অভিভাবক বলবেন, আয়াত সেটাই জিজ্ঞেস করে।"
          }
        ]
      }
    ]
  },
  "18:51": {
    "sections": [
      {
        "h": {
          "en": "Witnesses Who Were Never There",
          "bn": "যারা সেদিন ছিলই না"
        },
        "p": [
          {
            "en": "Ma ashhadtuhum khalqa as-samawati wal-ardi wa la khalqa anfusihim: I did not make them witness the creation of the heavens and the earth, nor the creation of themselves. Wa ma kuntu muttakhidha al-mudillina 'adudan: nor would I take the misleaders as helpers. The verse is thirteen Arabic words in three clauses, and it follows straight on from the question of 18:50, which asked whether people would take Iblis and his offspring as allies in place of their Lord. That verse named the choice; this verse strips away its grounds.",
            "bn": "মা আশহাদতুহুম খালকাস সামাওয়াতি ওয়াল আরদি ওয়ালা খালকা আনফুসিহিম: আসমান ও যমীনের সৃষ্টি আমি তাদের দেখাইনি, তাদের নিজেদের সৃষ্টিও না। ওয়ামা কুনতু মুত্তাখিযাল মুদিল্লীনা আদুদা: আর পথভ্রষ্টকারীদের আমি সাহায্যকারী বানানোর নই। আরবিতে আয়াতটি মাত্র ১৩টি শব্দের, তাতে তিনটি অংশ। এর ঠিক আগে ১৮:৫০ আয়াত প্রশ্ন রেখেছিল: তোমরা কি রবকে ছেড়ে ইবলিস আর তার বংশধরদের অভিভাবক বানাবে? সেখানে সিদ্ধান্তটা সামনে আনা হয়েছিল। এখানে সেই সিদ্ধান্তের পায়ের নিচের মাটিটুকুই সরিয়ে নেওয়া হলো।"
          },
          {
            "en": "At-Tabari reads the verse as the answer to that question. God did not bring Iblis and his offspring to the making of the heavens and the earth so as to seek their help in it; He was alone in creating all of it, without helper or backer. So how, at-Tabari asks, did people take their enemy as allies apart from Him, when those allies are creatures like themselves, and abandon the worship of Him who favoured them and their forebears, and who created both them and whomever they befriend?",
            "bn": "তাবারী আয়াতটিকে সেই প্রশ্নেরই জবাব হিসেবে পড়েন। আসমান-যমীন গড়ার সময় আল্লাহ ইবলিস ও তার বংশধরদের হাজির করেননি যে তাদের কাছে সাহায্য নেবেন। সবকিছু তিনি একাই সৃষ্টি করেছেন, কোনো সাহায্যকারী বা পৃষ্ঠপোষক ছাড়া। তাহলে মানুষ কীভাবে তাঁকে ছেড়ে নিজেদের শত্রুকে অভিভাবক বানাল, তাবারী জানতে চান। অথচ সেই অভিভাবকেরাও তাদের মতোই সৃষ্টি। আর তারা ছেড়ে দিল তাঁর ইবাদত, যিনি তাদের ও তাদের পূর্বপুরুষদের নিয়ামত দিয়েছেন, যিনি তাদেরকেও বানিয়েছেন, যাদের তারা বন্ধু বানায় তাদেরকেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Pronoun Points To",
          "bn": "তাদের বলতে কারা"
        },
        "p": [
          {
            "en": "The first question is the pronoun: who are 'them'? At-Tabari answers without hesitation that they are Iblis and his offspring, and al-Muyassar agrees, adding 'whom you obeyed'. Al-Baghawi gives the same as his main reading, then records two others: the disbelievers, introduced with 'it is said', and the angels, from al-Kalbi. As-Sa'di names the devils and, in a bracketed phrase, 'these misleaders', which leaves room for human ones as well. Ibn Kathir speaks of those whom people took as allies apart from God.",
            "bn": "প্রথম প্রশ্ন সর্বনামটি নিয়ে: 'তাদের' বলতে কারা? তাবারী দ্বিধা ছাড়াই বলেন, ইবলিস ও তার বংশধরেরা। মুয়াসসারও তা-ই বলে, সঙ্গে যোগ করে: 'যাদের তোমরা আনুগত্য করেছ'। বাগাভীর মূল ব্যাখ্যাও এটাই। তবে তিনি আরও দুটি মত লিখে রাখেন। 'বলা হয়' বলে একটি মত আনেন, তারা হলো কাফিররা। আর কালবী থেকে আনেন, তারা হলো ফেরেশতারা। সা'দী শয়তানদের নাম নেন, আর বন্ধনীর ভেতরে লেখেন 'এই পথভ্রষ্টকারীরা', তাতে মানুষের মধ্যকার পথভ্রষ্টকারীরাও এর আওতায় আসার সুযোগ থাকে। ইবন কাসীর বলেন তাদের কথা, আল্লাহকে ছেড়ে মানুষ যাদের অভিভাবক বানিয়েছে।"
          },
          {
            "en": "Al-Qurtubi sets out three readings side by side. On the first, the pronoun returns to Iblis and his offspring: God did not consult them about creating the heavens, the earth or their own selves, but created them as He willed. On the second, it is still Iblis and his offspring who were not made witnesses, but 'themselves' means the polytheists. On the third, the pronoun returns to the polytheists, and to people at large. He reports these as readings and does not settle between them in this passage.",
            "bn": "কুরতুবী তিনটি ব্যাখ্যা পাশাপাশি রাখেন। প্রথমটিতে সর্বনাম ফিরে যায় ইবলিস ও তার বংশধরদের দিকে। আসমান, যমীন বা তাদের নিজেদের সৃষ্টি নিয়ে আল্লাহ তাদের সঙ্গে পরামর্শ করেননি, বরং যেভাবে চেয়েছেন সেভাবেই তাদের বানিয়েছেন। দ্বিতীয়টিতে সাক্ষী না রাখার কথা ইবলিস ও তার বংশধরদের নিয়েই, তবে 'তাদের নিজেদের' মানে মুশরিকরা। তৃতীয়টিতে সর্বনাম ফিরে যায় মুশরিকদের দিকে, আর সাধারণভাবে গোটা মানুষের দিকে। এ জায়গায় তিনি মতগুলো উল্লেখ করেন, কোনোটির পক্ষে রায় দেন না।"
          },
          {
            "en": "The readings point the same way. If 'them' is Iblis and his line, the verse tells people that the ones they obey had no hand in making anything. If 'them' is the disbelievers, it reminds them that they saw nothing of creation either, so they have no ground for setting up partners beside its Maker. Ibn Kathir's wording fits both: those you took as allies apart from Me are servants like you, who own nothing, and they did not even exist when the heavens and the earth were made.",
            "bn": "মতগুলো একই দিকে ইঙ্গিত করে। 'তাদের' যদি হয় ইবলিস আর তার বংশধর, তবে আয়াত মানুষকে জানাচ্ছে: যাদের তোমরা মানছ, কোনো কিছু বানানোয় তাদের হাত ছিল না। আর 'তাদের' যদি হয় কাফিররা, তবে আয়াত মনে করিয়ে দিচ্ছে যে তারাও সৃষ্টির কিছুই দেখেনি। কাজেই স্রষ্টার পাশে শরীক দাঁড় করানোর কোনো ভিত্তি তাদের নেই। ইবন কাসীরের কথা দুই ব্যাখ্যার সঙ্গেই খাপ খায়। আমাকে ছেড়ে যাদের তোমরা অভিভাবক বানিয়েছ, তারা তোমাদেরই মতো বান্দা, কোনো কিছুর মালিক নয়। আসমান-যমীন যখন সৃষ্টি হয়, তখন তাদের অস্তিত্বই ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Absent Even From Themselves",
          "bn": "নিজেদের সৃষ্টিতেও অনুপস্থিত"
        },
        "p": [
          {
            "en": "Wa la khalqa anfusihim, nor the creation of themselves, presses the point a step further. To be absent from the shaping of the sky is one thing; to be absent from one's own shaping is another. At-Tabari reads it as: nor did I make some of them witness the creation of others, so as to seek help from one in making another. Al-Muyassar says the same in nearly the same words. On this reading, no member of that line stood by while another was made, let alone lent a hand.",
            "bn": "ওয়ালা খালকা আনফুসিহিম, তাদের নিজেদের সৃষ্টিও না। কথাটা এখানে আরও এক ধাপ এগোয়। আকাশ গড়ার সময় হাজির না থাকা এক ব্যাপার, নিজের গড়ে ওঠার সময়ই হাজির না থাকা আরেক ব্যাপার। তাবারীর ব্যাখ্যা হলো: তাদের একজনের সৃষ্টি আমি আরেকজনকে দেখাইনি, যাতে একজনকে বানাতে আরেকজনের সাহায্য নিতে হয়। মুয়াসসারও প্রায় একই ভাষায় একই কথা বলে। এ ব্যাখ্যায় ওই বংশের কেউ অন্য কারও সৃষ্টির সময় পাশে দাঁড়িয়েও দেখেনি, হাত লাগানো তো দূরের কথা।"
          },
          {
            "en": "Ibn Kathir puts it in terms of time: they did not witness the creation of the heavens and the earth because they did not yet exist. As-Sa'di turns it into a question. Since God did not bring them to it or consult them about it, how could they be creators of any part of it? He then asks how partners could be made for God from among the devils, befriended and obeyed as God is obeyed, when they neither created, nor witnessed any creating, nor helped Him in it.",
            "bn": "ইবন কাসীর বিষয়টা দেখান সময়ের হিসাবে: আসমান-যমীনের সৃষ্টি তারা দেখেনি, কারণ তখনো তাদের অস্তিত্বই ছিল না। সা'দী একে প্রশ্নের রূপ দেন। আল্লাহ যখন তাদের সেখানে হাজিরও করেননি, পরামর্শও নেননি, তখন এর কোনো অংশের স্রষ্টা তারা হয় কী করে? তারপর তিনি জিজ্ঞেস করেন, শয়তানদের মধ্য থেকে আল্লাহর শরীক বানানো হয় কীভাবে, যাদের সঙ্গে বন্ধুত্ব রাখা হয়, আল্লাহর মতো যাদের আনুগত্য করা হয়? অথচ তারা কিছু সৃষ্টি করেনি, সৃষ্টি হতে দেখেওনি, আর এ কাজে আল্লাহকে কোনো সাহায্যও করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Minister, No Counsellor",
          "bn": "উজির নেই, পরামর্শদাতাও নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir draws out what the absence means. In his paraphrase God says: I alone create all things, govern them and set their measure; there is no partner with Me in that, no minister, no counsellor and no peer. The words come from the language of a royal court. Human rulers keep ministers and advisers because they cannot see or do everything themselves, and a king's counsellors share in his decisions. The verse leaves no such office standing anywhere around the Creator.",
            "bn": "এই অনুপস্থিতির মানে কী, ইবন কাসীর তা খুলে বলেন। তাঁর ভাষ্যে আল্লাহ বলছেন: সবকিছু আমি একাই সৃষ্টি করি, আমিই তা পরিচালনা করি, আমিই তার পরিমাণ ঠিক করি। এ কাজে আমার কোনো শরীক নেই, কোনো উজির নেই, কোনো পরামর্শদাতা নেই, কোনো সমকক্ষও নেই। শব্দগুলো যেন রাজদরবারের ভাষা থেকে নেওয়া। মানুষের রাজা উজির আর উপদেষ্টা রাখেন, কারণ সবকিছু নিজে দেখা বা নিজে করা তাঁর সাধ্যে কুলায় না, আর রাজার সিদ্ধান্তে উপদেষ্টাদেরও ভাগ থাকে। স্রষ্টার চারপাশে এমন কোনো পদের অস্তিত্বই আয়াতটি রাখে না।"
          },
          {
            "en": "He supports it with 34:22 and 34:23, which tell people to call on those they claim besides God: they do not own the weight of a speck in the heavens or on the earth, they have no share in either, God has no backer among them, and intercession with Him profits only the one He permits. At-Tabari's phrase for the same truth is 'without helper and without backer', and al-Qurtubi's first reading puts it as consultation: God did not seek their counsel.",
            "bn": "এর সমর্থনে তিনি আনেন ৩৪:২২ ও ৩৪:২৩ আয়াত। সেখানে বলা হয়েছে, আল্লাহকে ছেড়ে যাদের তোমরা দাবি করো, তাদের ডাকো। আসমান বা যমীনে অণু পরিমাণ জিনিসেরও তারা মালিক নয়, দুটোর কোনোটিতেই তাদের ভাগ নেই, তাদের মধ্যে আল্লাহর কোনো সহযোগীও নেই। আর তিনি যাকে অনুমতি দেন, সে ছাড়া কারও জন্য তাঁর কাছে সুপারিশ কাজে আসে না। একই সত্যকে তাবারী বলেন 'কোনো সাহায্যকারী ও পৃষ্ঠপোষক ছাড়া'। আর কুরতুবীর প্রথম ব্যাখ্যা একে দেখে পরামর্শের দিক থেকে: আল্লাহ তাদের কাছে পরামর্শ চাননি।"
          },
          {
            "en": "As-Sa'di sets governing beside creating. Alone in creating and in managing, in wisdom and in decree, is God, the creator of all things, who disposes of them by His wisdom. That pairing matters, because people seldom claim that a devil made the sky. They are more likely to act as if other powers steer what happens now. The verse answers both at once: He who made the world without help also runs it without help, and nobody else holds a share.",
            "bn": "সা'দী সৃষ্টির পাশে পরিচালনার কথাও রাখেন। সৃষ্টি আর পরিচালনা, হিকমত আর তাকদীর, সবকিছুতে একক সত্তা আল্লাহ। তিনিই সবকিছুর স্রষ্টা, নিজের হিকমত দিয়ে সবকিছু চালান। দুটো কথা একসঙ্গে রাখার গুরুত্ব আছে। কোনো শয়তান আকাশ বানিয়েছে, এমন দাবি মানুষ খুব কমই করে। বরং আচরণে মনে হয়, এখনকার ঘটনাগুলো অন্য কোনো শক্তি চালাচ্ছে। আয়াতটি দুটোরই জবাব দেয় একসঙ্গে। যিনি কারও সাহায্য ছাড়া জগৎ বানিয়েছেন, তিনিই কারও সাহায্য ছাড়া তা চালান, আর অন্য কারও তাতে কোনো ভাগ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength Drawn From the Arm",
          "bn": "বাহু থেকে আসা শক্তি"
        },
        "p": [
          {
            "en": "The last clause turns on 'adud. Ibn Kathir reports that Malik glossed it as helpers, and at-Tabari gives the same gloss from Qatada through two chains. At-Tabari explains the word from ordinary speech: people say that so-and-so ya'dudu so-and-so when he strengthens and helps him. The misleaders, in his words, are those who do not guide to the truth but lead astray, so that whoever follows them is turned aside from the straight course. He adds that they may also be those who follow in misguidance.",
            "bn": "শেষ অংশের মূল শব্দ আদুদ। ইবন কাসীর জানান, মালিক এর অর্থ করেছেন সাহায্যকারী। তাবারীও দুটি সনদে কাতাদা থেকে একই অর্থ আনেন। শব্দটি তাবারী বোঝান রোজকার কথাবার্তা দিয়ে: কেউ কাউকে শক্তি জোগালে আর সাহায্য করলে আরবরা বলে, অমুক অমুককে ইয়াদুদু করছে। তাঁর ভাষায় পথভ্রষ্টকারী তারা, যারা সত্যের দিকে পথ দেখায় না, বরং পথ ভোলায়। ফলে যে তাদের অনুসরণ করে, সে সোজা রাস্তা থেকে ছিটকে পড়ে। তিনি আরও বলেন, এরা গোমরাহিতে চলা অনুসারীরাও হতে পারে।"
          },
          {
            "en": "Al-Qurtubi traces the image to the body. I'tadadtu bi-fulan means I sought someone's help and was strengthened by him. The root is the 'adud of the arm, the upper arm, and the word came to stand for help because the hand draws its strength from the upper arm. He cites the promise to Musa (AS) in 28:35, sanashuddu 'adudaka bi-akhika, We will strengthen your arm through your brother, and reads it as: We will help you through your brother.",
            "bn": "কুরতুবী ছবিটাকে শরীর পর্যন্ত নিয়ে যান। ই'তাদাদতু বি-ফুলান মানে, আমি অমুকের সাহায্য নিলাম আর তার দ্বারা শক্তি পেলাম। শব্দের মূল হলো হাতের আদুদ, অর্থাৎ বাহুর উপরের অংশ। সাহায্য অর্থে শব্দটা এল কারণ হাতের জোর আসে ওই বাহু থেকেই। তিনি উদ্ধৃত করেন ২৮:৩৫ আয়াতে মূসা (আঃ)-কে দেওয়া প্রতিশ্রুতি: সানাশুদ্দু আদুদাকা বি-আখীকা, তোমার ভাইকে দিয়ে আমি তোমার বাহু শক্ত করব। এর অর্থ তিনি করেন: তোমার ভাইয়ের মাধ্যমে আমি তোমাকে সাহায্য করব।"
          },
          {
            "en": "Al-Qurtubi then guards the image: the word is used as a likeness, and God needs no one's help. Why name the misleaders in particular? He says it was for added censure and rebuke. As-Sa'di explains what would be unfitting in it. It does not befit God to give them any share in managing His affairs, because they strive to mislead His creatures and are hostile to their Lord. What befits Him, he says, is to keep them far and not bring them near.",
            "bn": "এরপর কুরতুবী সাবধান করে দেন: শব্দটা এসেছে উপমা হিসেবে, আল্লাহর কারও সাহায্যের দরকার নেই। তাহলে আলাদা করে পথভ্রষ্টকারীদের কথা কেন? তিনি বলেন, তাদের আরও বেশি নিন্দা আর ভর্ৎসনা করার জন্য। এতে বেমানান কী, সা'দী তা বুঝিয়ে দেন। নিজের কাজকর্ম পরিচালনায় তাদের কোনো ভাগ দেওয়া আল্লাহর শানে মানায় না। কারণ তারা তাঁর সৃষ্টিকে পথভ্রষ্ট করার চেষ্টায় থাকে, আর নিজেদের রবের সঙ্গে শত্রুতা করে। তাঁর বক্তব্য, আল্লাহর শানে যা মানায় তা হলো তাদের দূরে রাখা, কাছে না টানা।"
          }
        ]
      },
      {
        "h": {
          "en": "We, I and You in Recitation",
          "bn": "তিলাওয়াতে আমি, আমরা, তুমি"
        },
        "p": [
          {
            "en": "The verse also carries variant readings, which al-Qurtubi and al-Baghawi report. Both say that Abu Ja'far read ma ashhadnahum, We did not make them witness, with the plural of majesty, while the rest read ma ashhadtuhum, in the singular. Al-Qurtubi also records a reading credited in his text to al-Jahdari, wa ma kunta, with the second-person ending: you, Muhammad, would not take the misleaders as helpers. On that reading the last clause addresses the Messenger ﷺ instead of speaking of God.",
            "bn": "আয়াতটির কয়েকটি ভিন্ন পাঠও আছে, কুরতুবী ও বাগাভী তা উল্লেখ করেন। দুজনেই বলেন, আবু জাফর পড়েছেন মা আশহাদনাহুম, অর্থাৎ 'আমরা তাদের দেখাইনি', সম্মানসূচক বহুবচনে। বাকিরা পড়েছেন একবচনে, মা আশহাদতুহুম। কুরতুবী আরও একটি পাঠ উল্লেখ করেন, তাঁর লেখায় যা জাহদারীর নামে এসেছে: ওয়ামা কুনতা, মধ্যম পুরুষের রূপে। তখন অর্থ দাঁড়ায়, হে মুহাম্মাদ, তুমি পথভ্রষ্টকারীদের সাহায্যকারী বানাবে না। এ পাঠে শেষ অংশটি আল্লাহর কথা বলার বদলে রাসূল ﷺ-কে সম্বোধন করে।"
          },
          {
            "en": "On the word 'adud itself al-Qurtubi counts eight forms. The majority read 'adudan, with a on the first letter and u on the second, and he calls it the most eloquent. He then lists a form with the middle letter unvowelled, the dialect of Banu Tamim; one with u on both letters, the reading of Abu Amr and al-Hasan; and further forms from Ikrima, ad-Dahhak, Isa ibn Umar and Harun the reciter. He presents all eight as forms of one word, not as different words with different meanings.",
            "bn": "আদুদ শব্দটিরই আটটি রূপ কুরতুবী গুনে দেখান। অধিকাংশ কারী পড়েছেন আদুদা, প্রথম অক্ষরে যবর আর দ্বিতীয়টিতে পেশ দিয়ে। তাঁর মতে এটাই সবচেয়ে বিশুদ্ধ। তারপর তিনি একে একে আনেন মাঝের অক্ষরে সাকিন দেওয়া রূপ, যা বনু তামীমের ভাষা। দুই অক্ষরেই পেশ দেওয়া রূপ, যা আবু আমর ও হাসানের পাঠ। আর আরও কয়েকটি রূপ, ইকরিমা, দাহহাক, ঈসা ইবন উমর ও কারী হারূন থেকে। আটটিকেই তিনি একই শব্দের নানা রূপ হিসেবে দেখান, ভিন্ন অর্থের আলাদা শব্দ হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Stars, Natures and the Valley",
          "bn": "তারা, প্রকৃতি আর উপত্যকা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's third reading opens the verse outward. If 'them' includes people at large, the verse answers groups who claim inside knowledge of how things are made and moved: astrologers, those who hold that natural properties act by themselves, and physicians who overreach in their pronouncements. Ibn Atiyya, he reports, heard this interpretation through his father and a jurist of al-Mahdiyya from Abd al-Haqq as-Siqilli. Through ath-Tha'labi he adds that 'nor the creation of themselves' was taken as a reply to those who say natures are what act in souls.",
            "bn": "কুরতুবীর তৃতীয় ব্যাখ্যা আয়াতটিকে আরও প্রশস্ত করে। 'তাদের' মধ্যে যদি সাধারণভাবে সব মানুষ থাকে, তবে আয়াতটি সেই দলগুলোর জবাব, যারা দাবি করে জিনিস কীভাবে সৃষ্টি হয় আর চলে, তার ভেতরের খবর তারা জানে। যেমন জ্যোতিষীরা, যারা বলে প্রাকৃতিক গুণ নিজে নিজেই কাজ করে তারা, আর সীমা ছাড়িয়ে রায় দেওয়া চিকিৎসকেরা। তিনি জানান, ইবন আতিয়্যা এ ব্যাখ্যা শুনেছেন তাঁর পিতা আর মাহদিয়ার এক ফকীহের সূত্রে, আবদুল হক সিকিল্লী থেকে। সা'লাবীর সূত্রে তিনি আরও আনেন, 'তাদের নিজেদের সৃষ্টিও না' অংশটিকে ধরা হয়েছে তাদের জবাব হিসেবে, যারা বলে প্রাণের ভেতরে আসলে প্রকৃতিই কাজ করে।"
          },
          {
            "en": "Ibn Atiyya, quoted by al-Qurtubi, keeps the order clear. The first target of the verse is Iblis and his offspring, and it is through them that the reply reaches those groups, and also the soothsayers and the Arabs who honoured the jinn, saying 'I seek refuge with the mighty lord of this valley'. All of these attach themselves to Iblis and his line, who misled them all. So Iblis and his line are the first meaning of 'the misleaders', and the others fall within that meaning.",
            "bn": "কুরতুবীর উদ্ধৃতিতে ইবন আতিয়্যা ক্রমটা পরিষ্কার রাখেন। আয়াতের প্রথম লক্ষ্য ইবলিস ও তার বংশধরেরা। তাদের মাধ্যমেই জবাবটা পৌঁছায় ওই দলগুলোর কাছে। পৌঁছায় গণকদের কাছেও, আর সেই আরবদের কাছে, যারা জিনদের সম্মান করত আর বলত, 'এ উপত্যকার প্রতাপশালীর কাছে আশ্রয় চাই'। এরা সবাই ইবলিস আর তার বংশের সঙ্গে জুড়ে আছে, আর তারাই এদের সবাইকে পথভ্রষ্ট করেছে। কাজেই 'পথভ্রষ্টকারী' বলতে প্রথমে তারাই, আর বাকিরা সেই অর্থের ভেতরেই পড়ে।"
          },
          {
            "en": "None of the commentaries read for this verse attaches a sound hadith to it, and none gives an occasion of revelation. One thing needs saying plainly. The verse describes Iblis, his offspring and the misleaders, and it licenses nothing against any living person or community. Al-Qurtubi's list aims at a claim, that stars or natures share in creating, and not at people who study the sky or practise medicine; his own wording limits it to physicians who overreach. The verse asks the reader where power lies, not whom to condemn.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, নাযিলের কোনো প্রেক্ষাপটও দেয়নি। একটা কথা সোজাসুজি বলা দরকার। আয়াতটি ইবলিস, তার বংশধর আর পথভ্রষ্টকারীদের কথা বলে, জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। কুরতুবীর তালিকার লক্ষ্য একটা দাবি, যে তারা বা প্রকৃতি সৃষ্টিতে ভাগীদার। আকাশ নিয়ে যারা গবেষণা করে বা চিকিৎসা করে, তারা লক্ষ্য নয়। তাঁর নিজের ভাষাই একে সীমা ছাড়ানো চিকিৎসকদের মধ্যে আটকে রাখে। আয়াত পাঠককে জিজ্ঞেস করে ক্ষমতা কার হাতে, কাকে দোষী বানাতে হবে তা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call With No Reply",
          "bn": "যে ডাকে সাড়া মেলে না"
        },
        "p": [
          {
            "en": "The next verse, 18:52, shows where this line of thought ends. On the Day, God will say: call My 'partners' whom you claimed. They will call, and there will be no response. Those who were not present at the making of anything, and were never taken as helpers, prove unable to help on the day help is most needed. This verse gives the reason in advance: a helper who never had a part in the work has nothing to bring to it at the end.",
            "bn": "পরের আয়াত, ১৮:৫২, দেখিয়ে দেয় এ চিন্তার শেষ কোথায়। সেদিন আল্লাহ বলবেন, যাদের তোমরা আমার শরীক বলে দাবি করতে, তাদের ডাকো। তারা ডাকবে, কিন্তু কোনো সাড়া আসবে না। কোনো কিছুর সৃষ্টিতে যারা হাজির ছিল না, যাদের কখনো সাহায্যকারী বানানো হয়নি, সাহায্যের সবচেয়ে বড় দরকারের দিনে তারা কোনো সাহায্যই করতে পারবে না। কারণটা এ আয়াত আগেই বলে রেখেছে। কাজের মধ্যে যার কখনো কোনো ভূমিকা ছিল না, শেষ বেলায় দেওয়ার মতো কিছুই তার হাতে নেই।"
          },
          {
            "en": "The verse also asks something of the reader now. Many voices speak with confidence about how a life should go: the whisper toward a wrong, the pull of a crowd, the forecast that claims to read what is coming. Each can be put to the verse's quiet test. Were you there when the heavens and the earth were made, or when I was made? None of them was. He who made everything alone, needing no helper, is He whose guidance is owed obedience, and the first to whom need should turn.",
            "bn": "আয়াতটি আজকের পাঠকের কাছেও কিছু চায়। জীবন কীভাবে চলা উচিত, তা নিয়ে অনেক কণ্ঠ জোর দিয়ে কথা বলে। গুনাহর দিকে টানা কুমন্ত্রণা, ভিড়ের টান, ভবিষ্যৎ পড়ে ফেলার দাবি করা গণনা। প্রত্যেকটিকে এ আয়াতের নীরব পরীক্ষায় ফেলা যায়। আসমান-যমীন যখন সৃষ্টি হলো, কিংবা আমাকে যখন বানানো হলো, তুমি কি তখন ছিলে? কেউই ছিল না। যিনি একাই সবকিছু বানিয়েছেন, কোনো সাহায্যকারীর দরকার যাঁর হয়নি, আনুগত্য পাওনা তাঁর পথনির্দেশেরই। আর প্রয়োজনে মানুষ প্রথমে ফিরবে তাঁরই দিকে।"
          }
        ]
      }
    ]
  },
  "18:55": {
    "sections": [
      {
        "h": {
          "en": "What Is Left to Wait For",
          "bn": "অপেক্ষার আর কী বাকি"
        },
        "p": [
          {
            "en": "The verse before this one closes a thought: in this Qur'an every kind of example has been set out for people, and man, more than anything, is given to argument. If the examples have been given and the arguing goes on, what is holding people back? Wa-ma mana'a al-nasa an yu'minu idh ja'ahumu al-huda wa-yastaghfiru rabbahum: and nothing kept the people from believing, when the guidance came to them, and from asking their Lord's forgiveness, except two things the verse then names.",
            "bn": "আগের আয়াতটি একটি কথা শেষ করে: এই কুরআনে মানুষের জন্য সব ধরনের দৃষ্টান্ত তুলে ধরা হয়েছে, আর মানুষ সবকিছুর চেয়ে বেশি তর্কপ্রিয়। দৃষ্টান্ত যদি দেওয়াই হয়ে থাকে আর তর্ক তবু চলতে থাকে, তাহলে মানুষকে আটকে রাখছে কী? ওয়ামা মানাআন নাসা আঁই ইউ'মিনূ ইয জাআহুমুল হুদা ওয়া ইয়াসতাগফিরূ রাব্বাহুম: যখন হিদায়াত তাদের কাছে এল, তখন ঈমান আনতে আর রবের কাছে ক্ষমা চাইতে মানুষকে কিছুই বাধা দেয়নি। বাধা শুধু দুটি জিনিস, যা আয়াত এরপর নিজেই বলে দেয়।"
          },
          {
            "en": "At-Tabari makes the speaker's aim and the people specific. He reads the verse as addressed to the Prophet (ﷺ): what kept these idolaters, O Muhammad, from faith in Allah when the guidance came to them, which is Allah's clear statement, and when they had come to know the soundness and the truth of what you were calling them to? On his reading the answer is not ignorance. They knew. The verse names what they were left waiting for.",
            "bn": "তাবারী কথাটা কাকে বলা হচ্ছে আর কাদের নিয়ে, দুটোই নির্দিষ্ট করে দেন। তাঁর মতে আয়াতে নবী ﷺ-কে সম্বোধন করা হয়েছে: হে মুহাম্মাদ, হিদায়াত, অর্থাৎ আল্লাহর সুস্পষ্ট বর্ণনা যখন এই মুশরিকদের কাছে এল, আর তুমি যেদিকে ডাকছ তার সত্যতা ও যথার্থতা যখন তারা জেনেই ফেলল, তখন আল্লাহর প্রতি ঈমান আনতে তাদের বাধা দিল কী? তাঁর ব্যাখ্যায় উত্তরটা অজ্ঞতা নয়। তারা জানত। আয়াত বলে দেয় তারা কিসের অপেক্ষায় পড়ে রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Guidance Already in Hand",
          "bn": "হিদায়াত তো হাতেই ছিল"
        },
        "p": [
          {
            "en": "Idh ja'ahumu al-huda: when the guidance came to them. The commentators name what came in slightly different lists. Al-Qurtubi says it is the Qur'an, Islam and Muhammad (ﷺ). Al-Baghawi gives the Qur'an, Islam and the clear statement from Allah, and adds, with it was said, that it is the Messenger (ﷺ). The Muyassar puts it as a scene: when the Messenger Muhammad (ﷺ) came to them, and the Qur'an with him. However the list is drawn, the guidance is something that arrived, at a time, among people who saw it.",
            "bn": "ইয জাআহুমুল হুদা: যখন হিদায়াত তাদের কাছে এল। কী এসেছিল, তাফসীরকারেরা তার তালিকা দেন একটু ভিন্ন ভিন্নভাবে। কুরতুবী বলেন, তা হলো কুরআন, ইসলাম আর মুহাম্মাদ ﷺ। বাগাভী বলেন কুরআন, ইসলাম আর আল্লাহর পক্ষ থেকে সুস্পষ্ট বর্ণনা। তারপর 'বলা হয়' কথাটি জুড়ে যোগ করেন, এর অর্থ রাসূল ﷺ। মুয়াসসার পুরো দৃশ্যটা এঁকে দেয়: যখন রাসূল মুহাম্মাদ ﷺ তাদের কাছে এলেন, সঙ্গে কুরআন নিয়ে। তালিকা যেভাবেই সাজানো হোক, হিদায়াত এমন জিনিস যা একটা নির্দিষ্ট সময়ে এসে পৌঁছেছিল, এমন মানুষের মাঝে যারা নিজের চোখে তা দেখেছিল।"
          },
          {
            "en": "As-Sa'di draws the consequence. The guidance had reached them, he says, the guidance by which the line is drawn between right guidance and error, between truth and falsehood, and Allah's proof stood established against them. So it was not a lack of clear explanation that kept them back. What kept them from faith was wrongdoing and hostility, al-zulm wa-l-'udwan. On this reading the barrier sits in the will and not in the information.",
            "bn": "সা'দী এ থেকে ফলাফলটা টেনে আনেন। তিনি বলেন, হিদায়াত তাদের কাছে পৌঁছে গিয়েছিল। এ সেই হিদায়াত, যা দিয়ে সঠিক পথ আর গোমরাহি, হক আর বাতিলের মধ্যে সীমারেখা টানা হয়। আর আল্লাহর হুজ্জত তাদের বিরুদ্ধে প্রতিষ্ঠিত হয়ে গিয়েছিল। কাজেই সুস্পষ্ট বর্ণনার অভাব তাদের আটকায়নি। ঈমান থেকে তাদের আটকেছিল যুলম আর সীমালঙ্ঘন। এ ব্যাখ্যায় বাধাটা তথ্যের ঘাটতিতে নয়, ইচ্ছার ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Belief Paired With Istighfar",
          "bn": "ঈমানের পাশে ইস্তিগফার"
        },
        "p": [
          {
            "en": "The verse does not stop at belief. It joins a second act to it: wa-yastaghfiru rabbahum, and that they ask their Lord's forgiveness. At-Tabari spells out what the forgiveness would be for: asking pardon for what they were persisting in, their associating partners with Allah. The Muyassar says the same in softer words, asking forgiveness of their Lord and seeking His pardon for them. On both readings istighfar here is no extra added after faith. It is the turning away from what one was on.",
            "bn": "আয়াত শুধু ঈমানে থেমে যায় না। তার সঙ্গে আরেকটি কাজ জুড়ে দেয়: ওয়া ইয়াসতাগফিরূ রাব্বাহুম, আর তারা যেন রবের কাছে ক্ষমা চায়। কিসের জন্য ক্ষমা, তাবারী তা খুলে বলেন: তারা যে শিরকে অটল হয়ে ছিল, তার জন্য ক্ষমা চাওয়া। মুয়াসসার একই কথা বলে নরম ভাষায়: রবের কাছে ইস্তিগফার করা, তাঁর মাফ চেয়ে। দুই ব্যাখ্যাতেই এখানে ইস্তিগফার ঈমানের পরে জোড়া কোনো বাড়তি জিনিস নয়। যে অবস্থায় মানুষ ছিল, তা থেকে মুখ ফিরিয়ে নেওয়াই এখানে ইস্তিগফার।"
          },
          {
            "en": "As-Sa'di ends his note on the verse by turning it into an instruction: let them fear that, and let them repent of their disbelief, before the punishment comes that cannot be turned back. The practical weight is in the word before. Belief and asking forgiveness are offered while the guidance is present and the choice is still free. The verse sets them against what comes after: a fate or a punishment that leaves nothing to choose.",
            "bn": "সা'দী আয়াতটির আলোচনা শেষ করেন একটি নির্দেশ দিয়ে: তারা যেন এর ভয় করে, আর যে আযাব ফেরানো যায় না তা আসার আগেই যেন কুফর থেকে তওবা করে। কাজের কথাটা লুকিয়ে আছে 'আগেই' শব্দে। হিদায়াত যতক্ষণ সামনে, আর বেছে নেওয়ার স্বাধীনতা যতক্ষণ আছে, ততক্ষণ ঈমান আর ইস্তিগফারের দরজা খোলা। আয়াত এ দুটিকে দাঁড় করায় পরে যা আসে তার বিপরীতে: এমন এক পরিণতি বা আযাব, যার পর বেছে নেওয়ার আর কিছু থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Custom Kept With Earlier Nations",
          "bn": "আগের উম্মতদের সঙ্গে আচরণের ধারা"
        },
        "p": [
          {
            "en": "Illa an ta'tiyahum sunnatu al-awwalin: except that the way of the former peoples should come upon them. At-Tabari reads it as Our way with their like among the nations who denied their messengers before them. Al-Qurtubi calls it Our way in destroying them, the custom of the former peoples in the punishment of uprooting. Ibn Kathir describes it as the punishment covering them and seizing them to the last of them. As-Sa'di frames it as Allah's way and His custom with the earlier peoples: when they did not believe, the punishment was hastened upon them.",
            "bn": "ইল্লা আন তা'তিয়াহুম সুন্নাতুল আওওয়ালীন: তবে এটুকুই যে পূর্ববর্তীদের রীতি তাদের উপরও এসে পড়ুক। তাবারী এর অর্থ করেন: তাদের আগে যেসব জাতি রাসূলদের মিথ্যা বলেছিল, তাদের মতো লোকদের সঙ্গে আমার যে রীতি। কুরতুবী বলেন, এ হলো তাদের ধ্বংস করার ব্যাপারে আমার রীতি, অর্থাৎ সমূলে উৎখাতের আযাবে পূর্ববর্তীদের বেলায় যা ঘটেছিল। ইবন কাসীরের বর্ণনায় এর মানে আযাব তাদের ঢেকে ফেলা আর একেবারে শেষজন পর্যন্ত সবাইকে পাকড়াও করা। সা'দী একে বলেন আগের জাতিগুলোর বেলায় আল্লাহর রীতি ও অভ্যাস: তারা ঈমান না আনলে তাদের উপর দ্রুত আযাব নেমে আসত।"
          },
          {
            "en": "How can a coming fate be what prevented belief? Al-Qurtubi records two answers. On the first, the sentence means that nothing kept them from faith except My judgement against them; had I judged faith for them, they would have believed. On the second, introduced with it was said, a word has been dropped from the sentence: nothing kept them from faith except their demand that the way of the former peoples should come upon them. The way of the former peoples, on this reading, is seeing the punishment.",
            "bn": "সামনে আসা কোনো পরিণতি কীভাবে ঈমানে বাধা হতে পারে? কুরতুবী দুটি উত্তর উল্লেখ করেন। প্রথম ব্যাখ্যায় বাক্যের অর্থ: তাদের ব্যাপারে আমার ফয়সালা ছাড়া আর কিছুই তাদের ঈমান থেকে আটকায়নি। আমি যদি তাদের জন্য ঈমানের ফয়সালা করতাম, তারা ঈমান আনত। দ্বিতীয় ব্যাখ্যাটি তিনি আনেন 'বলা হয়' বলে। এ মতে বাক্য থেকে একটি শব্দ উহ্য রাখা হয়েছে: পূর্ববর্তীদের রীতি তাদের উপর আসুক, এই দাবি ছাড়া আর কিছুই তাদের ঈমান থেকে আটকায়নি। এ ব্যাখ্যায় পূর্ববর্তীদের রীতি মানে আযাব চোখে দেখা।"
          },
          {
            "en": "The other commentators line up along these two. Ibn Kathir takes the demand reading as the plain sense: nothing kept them from following the truth except their demand to see with their own eyes the punishment they had been promised. The Muyassar names their challenge to the Messenger (ﷺ) and their demand that Allah's way of destroying those before them should strike them. Al-Baghawi gives Our way in destroying them if they do not believe first, and then, with it was said, the demand. Both readings are left standing here.",
            "bn": "বাকি তাফসীরকারেরা এই দুই ব্যাখ্যার আশপাশেই থাকেন। ইবন কাসীর দাবির ব্যাখ্যাটিকেই সরল অর্থ হিসেবে নেন: যে আযাবের ওয়াদা তাদের দেওয়া হয়েছিল, তা নিজের চোখে দেখার দাবি ছাড়া আর কিছুই তাদের হকের অনুসরণ থেকে আটকায়নি। মুয়াসসার বলে রাসূল ﷺ-কে তাদের চ্যালেঞ্জ দেওয়ার কথা, আর তাদের আগের লোকদের ধ্বংস করার যে রীতি আল্লাহর, তা তাদের উপরও আসুক, এই দাবির কথা। বাগাভী আগে আনেন এই অর্থ: ঈমান না আনলে তাদের ধ্বংস করার ব্যাপারে আমার রীতি। তারপর 'বলা হয়' বলে আনেন দাবির ব্যাখ্যা। দুটি ব্যাখ্যাই এখানে পাশাপাশি থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Daring the Sky to Fall",
          "bn": "আকাশ ভেঙে পড়ার চ্যালেঞ্জ"
        },
        "p": [
          {
            "en": "Ibn Kathir opens with the larger picture: the deniers' defiance in ancient times and recent ones, rejecting the plain truth while they watched signs and clear proofs. Then he lists what they asked for. One people said to their prophet, so make fragments of the sky fall on us, if you are of the truthful, in 26:187. Others said, bring us Allah's punishment, if you are of the truthful, in 29:29. And some asked, in 15:6 and 15:7, why the angels were not brought to them.",
            "bn": "ইবন কাসীর শুরু করেন বড় ছবিটা দিয়ে: পুরোনো ও নতুন সব কালের অস্বীকারকারীদের অবাধ্যতা। নিদর্শন আর সুস্পষ্ট প্রমাণ চোখের সামনে দেখেও তারা স্পষ্ট সত্যকে মিথ্যা বলেছিল। তারপর তিনি তুলে ধরেন তারা কী কী চেয়েছিল। এক জাতি তাদের নবীকে বলেছিল, তুমি সত্যবাদী হলে আকাশের একটা টুকরো আমাদের উপর ফেলে দাও (২৬:১৮৭)। আরেক দল বলেছিল, তুমি সত্যবাদী হলে আমাদের উপর আল্লাহর আযাব নিয়ে এসো (২৯:২৯)। আর কেউ কেউ জানতে চেয়েছিল, ফেরেশতাদের কেন তাদের সামনে আনা হয় না (১৫:৬ ও ১৫:৭)।"
          },
          {
            "en": "He also cites the words of Quraysh in 8:32: O Allah, if this is indeed the truth from You, then rain stones down on us from the sky, or bring us a painful punishment. Al-Qurtubi and al-Baghawi both quote the same verse under the demand reading. The plea sounds like a condition for belief, yet what it asks for is exactly the thing the verse warns of, the moment the custom with earlier nations arrives. A person can phrase his refusal as a request for proof.",
            "bn": "তিনি ৮:৩২ আয়াতে কুরাইশের কথাটাও উল্লেখ করেন: হে আল্লাহ, এটা যদি সত্যিই তোমার পক্ষ থেকে আসা হক হয়, তবে আকাশ থেকে আমাদের উপর পাথর বর্ষণ করো, নয়তো আমাদের উপর যন্ত্রণাদায়ক আযাব আনো। কুরতুবী আর বাগাভী দুজনেই দাবির ব্যাখ্যার নিচে এই আয়াতই উদ্ধৃত করেন। কথাটা শুনতে মনে হয় ঈমানের শর্ত, অথচ যা চাওয়া হচ্ছে, তা ঠিক সেই জিনিস যার ব্যাপারে আয়াত সতর্ক করছে: আগের জাতিগুলোর সঙ্গে আচরণের ধারা এসে পড়ার মুহূর্ত। মানুষ নিজের অস্বীকারকে প্রমাণের দাবির পোশাক পরিয়েও বলতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Suddenly, or Before Their Eyes",
          "bn": "আচমকা, নাকি চোখের সামনে"
        },
        "p": [
          {
            "en": "The second thing awaited is aw ya'tiyahumu al-'adhabu qubula: or that the punishment should come upon them qubulan. At-Tabari reports that the people of interpretation differed over the word. Some said it means suddenly, and he gives this from Mujahid through two chains. Others said it means openly seen, and he gives Ibn Zayd: qubulan is seeing it face to face. Al-Baghawi records the same pair, Ibn 'Abbas for openly, from facing, and Mujahid for suddenly.",
            "bn": "অপেক্ষার দ্বিতীয় জিনিস: আও ইয়া'তিয়াহুমুল আযাবু কুবুলা, অথবা আযাব তাদের উপর কুবুলান আসুক। তাবারী জানান, শব্দটির ব্যাখ্যায় তাফসীরবিদদের মধ্যে মতভেদ আছে। কেউ বলেছেন এর অর্থ আচমকা, আর এ মত তিনি মুজাহিদ থেকে দুটি সনদে আনেন। অন্যরা বলেছেন এর অর্থ প্রকাশ্যে চোখের সামনে। এ মতে তিনি আনেন ইবন যায়দকে: কুবুলান মানে মুখোমুখি তা দেখতে পাওয়া। বাগাভী একই জোড়া উল্লেখ করেন: ইবন আব্বাস (রাঃ) বলেন প্রকাশ্যে, মুখোমুখি হওয়া থেকে, আর মুজাহিদ বলেন আচমকা।"
          },
          {
            "en": "Al-Qurtubi widens the list. He gives Ibn 'Abbas for openly, al-Kalbi for the sword on the day of Badr, and Muqatil for suddenly. Ibn Kathir keeps to one sense: they see it with their own eyes, meeting it and facing it. As-Sa'di pictures it advancing: or they see the punishment approaching them, and see it facing them and before their eyes. Sudden or face to face, both pictures describe a moment with no room left to weigh anything.",
            "bn": "কুরতুবী তালিকাটা আরও বড় করেন। ইবন আব্বাস (রাঃ)-এর মত, প্রকাশ্যে। কালবীর মত, বদরের দিনের তরবারি। আর মুকাতিলের মত, আচমকা। ইবন কাসীর একটি অর্থেই থাকেন: তারা নিজের চোখে তা দেখবে, তার মুখোমুখি দাঁড়িয়ে। সা'দী ছবিটা আঁকেন এগিয়ে আসা অবস্থায়: অথবা তারা দেখবে আযাব তাদের দিকে এগিয়ে আসছে, আর চোখের সামনে মুখোমুখি তা দেখবে। আচমকা হোক বা মুখোমুখি, দুই ছবিতেই এমন এক মুহূর্ত, যখন কিছু বিবেচনা করার আর অবকাশ থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Qubulan and Qibalan",
          "bn": "কুবুলান আর কিবালান"
        },
        "p": [
          {
            "en": "At-Tabari then turns to the readers, who differed over the vowels. A large group read qubulan, with damma on both the qaf and the ba', meaning that the punishment comes to them in colours and kinds. They took qubul as the plural of qabil, as qatil gives qutul and jadid gives judud. Another group read qibalan, with kasra on the qaf and fatha on the ba', meaning openly, from the expression kallamtuhu qibalan, I spoke to him face to face.",
            "bn": "এরপর তাবারী যান কারীদের কথায়, যাঁরা হরকতে ভিন্ন ভিন্নভাবে পড়েছেন। বড় এক দল পড়েছেন কুবুলান, কাফ আর বা দুটিতেই পেশ দিয়ে। এর অর্থ, আযাব তাদের কাছে আসবে নানা রঙে, নানা ধরনে। তাঁরা কুবুলকে ধরেছেন কাবীলের বহুবচন, যেমন কাতীল থেকে কুতুল, জাদীদ থেকে জুদুদ। আরেক দল পড়েছেন কিবালান, কাফে যের আর বায়ে যবর দিয়ে। এর অর্থ প্রকাশ্যে, এসেছে 'কাল্লামতুহু কিবালান' কথাটি থেকে, অর্থাৎ আমি তার সঙ্গে মুখোমুখি কথা বলেছি।"
          },
          {
            "en": "Al-Qurtubi names the readers of the two-damma form: Abu Ja'far, 'Asim, al-A'mash, Hamza, Yahya and al-Kisa'i, who meant by it every kind of punishment, qubul as the plural of qabil like subul from sabil. He relays from an-Nahhas that al-Farra' took it as that plural, meaning scattered, one part following another, while allowing that it may also mean openly. Al-Baghawi says Abu Ja'far and the people of Kufa read qubulan, plural of qabil: kinds of punishment, one kind after another. The text printed above reads qubulan.",
            "bn": "দুই পেশের রূপটি যাঁরা পড়েছেন, কুরতুবী তাঁদের নাম দেন: আবু জা'ফর, আসিম, আ'মাশ, হামযা, ইয়াহইয়া আর কিসাঈ। তাঁরা এর দ্বারা সব ধরনের আযাব বুঝিয়েছেন। সাবীল থেকে যেমন সুবুল, তেমনি কাবীল থেকে কুবুল। তিনি নাহহাসের সূত্রে জানান, ফাররা একে সেই বহুবচনই ধরেছেন, অর্থাৎ বিক্ষিপ্তভাবে, একটার পর একটা। তবে তাঁর মতে এর অর্থ প্রকাশ্যে হওয়াও সম্ভব। বাগাভী বলেন, আবু জা'ফর আর কুফার কারীরা পড়েছেন কুবুলান, কাবীলের বহুবচন: আযাবের নানা ধরন, একটার পর আরেকটা। উপরে ছাপা আয়াতের পাঠ কুবুলান।"
          },
          {
            "en": "Al-Bukhari, in the glosses on Surat al-Kahf printed with narration 4724 of his Sahih, sets three forms side by side, qibalan, qubulan and qabalan, and explains them with a single word, isti'nafan, a word for something begun afresh. The readings do not pull the verse in opposite directions. One vowelling shows the punishment standing face to face with those who asked for it; the other shows it arriving in kinds, one after another. Either way, it is the end the deniers were left waiting for.",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে ৪৭২৪ নম্বর বর্ণনার সঙ্গে ছাপা সূরা কাহফের শব্দ-ব্যাখ্যায় তিনটি রূপ পাশাপাশি রাখেন: কিবালান, কুবুলান আর কাবালান। তিনটির ব্যাখ্যা দেন একটিমাত্র শব্দে, ইসতি'নাফান, যার অর্থ নতুন করে শুরু হওয়া কিছু। এই পাঠগুলো আয়াতকে দুই বিপরীত দিকে টানে না। এক উচ্চারণে আযাব মুখোমুখি দাঁড়ায় তাদের সামনে, যারা তা চেয়েছিল। অন্য উচ্চারণে তা আসে নানা ধরনে, একটার পর আরেকটা। যেভাবেই পড়া হোক, অস্বীকারকারীরা এই পরিণতিরই অপেক্ষায় বসে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Knock at Night",
          "bn": "রাতের দরজায় কড়া"
        },
        "p": [
          {
            "en": "None of the commentators fetched for this verse attaches a sound hadith to 18:55 itself. The best-known narration on this stretch belongs to the verse before it, 18:54, and the line it quotes is that verse's closing words about man's love of argument. It is given here, marked as attached to 18:54, because that verse is the doorway into this one, and its scene has the same shape on a small scale.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ১৮:৫৫-এর সঙ্গে নির্দিষ্ট কোনো সহীহ হাদীস যুক্ত করেনি। এ অংশের সবচেয়ে পরিচিত বর্ণনাটি আগের আয়াত ১৮:৫৪-এর, আর তাতে যে বাক্য উদ্ধৃত হয়েছে, তা সেই আয়াতেরই শেষ কথা: মানুষের তর্কপ্রিয়তা। এখানে বর্ণনাটি আনা হলো ১৮:৫৪-এর সঙ্গে যুক্ত বলে চিহ্নিত করেই। কারণ সেই আয়াত এ আয়াতে ঢোকার দরজা, আর বর্ণনার দৃশ্যটির গড়নও ছোট আকারে একই রকম।"
          },
          {
            "en": "Al-Bukhari records it in his Sahih (1127) from 'Ali ibn Abi Talib (RA): \"One night Allah's Messenger (ﷺ) came to me and Fatima, the daughter of the Prophet (ﷺ) and asked, 'Won't you pray (at night)?' I said, 'O Allah's Messenger (ﷺ)! Our souls are in the hands of Allah and if He wants us to get up He will make us get up.' When I said that, he left us without saying anything and I heard that he was hitting his thigh and saying, 'But man is more quarrelsome than anything.'\"",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (১১২৭) আলী ইবন আবী তালিব (রাঃ) থেকে একটি বর্ণনা এনেছেন। তিনি বলেন: এক রাতে আল্লাহর রাসূল ﷺ আমার আর নবী ﷺ-এর কন্যা ফাতিমার কাছে এলেন এবং বললেন, 'তোমরা কি (রাতে) নামায পড়বে না?' আমি বললাম, 'হে আল্লাহর রাসূল ﷺ! আমাদের প্রাণ তো আল্লাহর হাতে। তিনি যখন আমাদের জাগাতে চাইবেন, জাগিয়ে দেবেন।' আমি এ কথা বলার পর তিনি আমাদের কিছু না বলে ফিরে গেলেন। আর আমি শুনলাম, তিনি নিজের ঊরুতে হাত চাপড়াচ্ছেন আর বলছেন, 'মানুষ সবকিছুর চেয়ে বেশি তর্কপ্রিয়।'"
          },
          {
            "en": "The Prophet (ﷺ) did not open a debate. He left without a reply and recited a verse. What 'Ali said is true in itself, that souls are in Allah's hand, and the narration shows how even a true sentence can be set in the place of an act. Verse 18:55 describes the same turn at a far graver scale, among people who had the guidance and answered it with a demand. The reader may test himself on both scales.",
            "bn": "নবী ﷺ তর্কে নামেননি। কোনো জবাব না দিয়ে ফিরে গেছেন, আর একটি আয়াত তিলাওয়াত করেছেন। আলী (রাঃ) যা বলেছিলেন, তা নিজে সত্য কথা: প্রাণ আল্লাহরই হাতে। বর্ণনাটি দেখায়, একটি সত্য বাক্যও কীভাবে কাজের জায়গা দখল করে বসতে পারে। ১৮:৫৫ আয়াত একই মোড় দেখায় অনেক গুরুতর মাপে, এমন লোকদের মধ্যে যাদের কাছে হিদায়াত এসেছিল আর তারা তার জবাব দিয়েছিল একটা দাবি দিয়ে। পাঠক দুই মাপেই নিজেকে যাচাই করে দেখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Back Before the Showing",
          "bn": "দেখানোর আগেই ফিরে আসা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: people who had the guidance before them, the fate that came on earlier nations who denied their messengers, and, in the commentators' account, deniers who asked for the punishment outright. It licenses nothing against any living person or community. It gives no one the right to say who among the living is waiting for punishment, to wish it on anyone, or to read a disaster that strikes a people as a verdict on them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত ঠিক ততটুকুই বর্ণনা করে, যতটুকু তার ভাষায় আছে: এমন লোক, যাদের সামনে হিদায়াত ছিল; আগের যেসব জাতি রাসূলদের মিথ্যা বলেছিল, তাদের পরিণতি; আর তাফসীরকারদের বর্ণনায়, এমন অস্বীকারকারী যারা সরাসরি আযাব চেয়ে বসেছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। জীবিতদের মধ্যে কে আযাবের অপেক্ষায় আছে, তা বলার অধিকার এ আয়াত কাউকে দেয় না। কারও জন্য আযাব কামনা করার, কিংবা কোনো জাতির উপর নেমে আসা বিপদকে তাদের বিরুদ্ধে রায় বলে পড়ার অধিকারও দেয় না।"
          },
          {
            "en": "What the verse leaves the reader is a question turned inward. The waiting is usually quiet: I know, and I will, later, once something makes it necessary. As-Sa'di's closing words answer that delay directly: fear it, and repent before the punishment comes that cannot be turned back. The guidance has already come. The two acts the verse names, believing and asking one's Lord for forgiveness, need nothing further to be shown first.",
            "bn": "আয়াত পাঠকের হাতে যা রেখে যায়, তা ভেতরের দিকে ফেরানো একটি প্রশ্ন। এমন অপেক্ষা সাধারণত চুপচাপ: জানি, করব, পরে, যখন কিছু একটা এসে বাধ্য করবে। সা'দীর শেষ কথাগুলো এই গড়িমসির সরাসরি জবাব: এর ভয় করো, আর যে আযাব ফেরানো যায় না তা আসার আগেই তওবা করো। হিদায়াত তো এসেই গেছে। আয়াত যে দুটি কাজের কথা বলে, ঈমান আনা আর রবের কাছে ক্ষমা চাওয়া, তার জন্য আগে আর কিছু দেখানোর দরকার নেই।"
          }
        ]
      }
    ]
  },
  "18:57": {
    "sections": [
      {
        "h": {
          "en": "The Question With No Answer",
          "bn": "যে প্রশ্নের জবাব নেই"
        },
        "p": [
          {
            "en": "Wa-man aẓlam mimman dhukkira bi-āyāti rabbihi fa-aʿraḍa ʿanhā: and who is more unjust than a person reminded of his Lord's signs who then turns away from them. At-Tabari opens by unfolding the rhetorical question: which of people is more given to turning aside, out of its place, than someone shown his Lord's proofs and arguments, guided by them to the road of rescue, who then turns from the very signs whose lesson leads to escape from ruin. The form is a question, but it functions as a verdict.",
            "bn": "ওয়া মান আযলামু মিম্মান যুক্কিরা বিআয়াতি রাব্বিহি ফাআরাদা আনহা: তার চেয়ে বড় জালিম আর কে, যাকে তার রবের আয়াত স্মরণ করিয়ে দেওয়া হলে সে তা থেকে মুখ ফিরিয়ে নেয়? তাবারী শুরুতেই এই আলংকারিক প্রশ্নটা খুলে বলেন। মানুষের মধ্যে এর চেয়ে বেশি অন্যায়ভাবে, বেঠিক জায়গায় মুখ ফেরায় কে? রব তাকে নিজের প্রমাণ ও দলিল দেখালেন, সেগুলো দিয়ে মুক্তির পথ চিনিয়ে দিলেন; অথচ সে মুখ ফিরিয়ে নিল ঠিক সেই আয়াতগুলো থেকে, যেগুলোর শিক্ষা মানুষকে ধ্বংস থেকে বাঁচায়। দেখতে প্রশ্ন, আসলে রায়।"
          },
          {
            "en": "As-Sa'di states the same judgement in the fullest terms. There is no greater wrong, he says, and no larger crime, than a servant reminded of Allah's signs, for whom truth was set apart from falsehood and guidance from misguidance, who was warned and made afraid and also drawn with hope, and who after all this turned away, took no lesson from what he was reminded of, and did not come back from the road he was on. The one described here is not the careless bystander; he is the one who was reached, and refused.",
            "bn": "সাদী একই রায় দেন আরও পূর্ণ ভাষায়। তিনি বলেন, এর চেয়ে বড় যুলুম নেই, বড় অপরাধও নেই: এক বান্দাকে আল্লাহর আয়াত স্মরণ করিয়ে দেওয়া হলো, তার সামনে সত্য আর মিথ্যা, হেদায়েত আর গোমরাহি আলাদা করে দেখানো হলো, তাকে ভয় দেখানো হলো, আশাও দেওয়া হলো। এত কিছুর পরও সে মুখ ফিরিয়ে নিল, যা মনে করিয়ে দেওয়া হলো তা থেকে কোনো শিক্ষা নিল না, যে পথে ছিল সে পথ থেকে ফিরেও এল না। এখানে যার কথা বলা হচ্ছে, সে পাশ দিয়ে চলে যাওয়া কোনো উদাসীন লোক নয়। ডাক তার কাছে পৌঁছেছিল, আর সে তা ফিরিয়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reminded, Then Turning Aside",
          "bn": "মনে করিয়ে দেওয়ার পরও মুখ ফেরানো"
        },
        "p": [
          {
            "en": "Ibn Kathir reads fa-aʿraḍa ʿanhā closely: he made himself forget the signs and turned from them, neither lending them an ear nor giving them a thought. Al-Baghawi glosses the reminding, dhukkira, as being admonished, waʿiẓa, and the turning as leaving the signs and not believing in them. Al-Muyassar keeps the plain line: he was admonished with his Lord's clear signs, and swung away from them toward his own falsehood. The wrong is not ignorance; it is a warned man walking off from what he was warned by.",
            "bn": "ইবন কাসীর ফাআরাদা আনহা কথাটা খুঁটিয়ে পড়েন: সে ইচ্ছে করে আয়াতগুলো ভুলে থাকল, সেগুলো থেকে সরে গেল; কান পেতে শুনল না, মনেও ঠাঁই দিল না। বাগাভী যুক্কিরা শব্দের অর্থ করেন উপদেশ দেওয়া, ওয়ুইযা; আর মুখ ফেরানোর অর্থ করেন আয়াত ছেড়ে দেওয়া, তাতে ঈমান না আনা। মুয়াসসার সোজা কথাতেই থাকে: রবের সুস্পষ্ট আয়াত দিয়ে তাকে উপদেশ দেওয়া হলো, আর সে সেগুলো থেকে ঘুরে নিজের বাতিলের দিকে চলে গেল। দোষটা অজ্ঞতা নয়। সাবধান করার পরও মানুষটা সেই সাবধানবাণী পেছনে ফেলে হেঁটে চলে যায়, যুলুম এটাই।"
          },
          {
            "en": "As-Sa'di draws the sharp edge out of this. Such a man, he says, is greater in wrong than the man who turned away without the signs ever reaching him. That second person is a wrongdoer too, yet his wrong is lighter, because a person who disobeys upon clear sight and knowledge is worse than a person who does not. The reminder does not lessen the guilt of turning away; it raises it. What was offered as mercy, once refused, becomes the weight of the account.",
            "bn": "সাদী এখান থেকে কথাটার ধার বের করে আনেন। তিনি বলেন, এমন মানুষ তার চেয়েও বড় জালিম, যে মুখ ফিরিয়েছে অথচ আয়াত তার কাছে কখনো পৌঁছায়নি। সেই দ্বিতীয়জনও জালিম, তবে তার যুলুম হালকা। কারণ যে স্পষ্ট দেখে, জেনেবুঝে নাফরমানি করে, সে না-জেনে নাফরমানি করা লোকের চেয়ে খারাপ। নসিহত মুখ ফেরানোর গুনাহ কমায় না, বরং বাড়িয়ে দেয়। যা রহমত হয়ে এসেছিল, ফিরিয়ে দিলে সেটাই হিসাবের পাল্লায় বোঝা হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What His Hands Sent Forth",
          "bn": "তার হাত যা আগে পাঠিয়েছে"
        },
        "p": [
          {
            "en": "Wa-nasiya mā qaddamat yadāh: and he forgot what his hands sent forth. Ibn Kathir, al-Baghawi and al-Muyassar all take this as the evil deeds and ugly acts he had done before. At-Tabari, citing Qatada, reads it the same way and adds the fatal clause: he forgot the destroying sins he had sent ahead, so he did not repent and did not turn back. The image is of a person's own record travelling in front of him, already written, while he behaves as though nothing awaits.",
            "bn": "ওয়া নাসিয়া মা কাদ্দামাত ইয়াদাহ: আর সে ভুলে গেল তার হাত যা আগে পাঠিয়েছে। ইবন কাসীর, বাগাভী আর মুয়াসসার সবাই একে ধরেন তার আগে করা মন্দ আমল আর কুৎসিত কাজ হিসেবে। তাবারী কাতাদার সূত্রে একই অর্থ করেন আর জুড়ে দেন মারাত্মক কথাটি: সে যে ধ্বংসকারী গুনাহগুলো আগে পাঠিয়েছিল তা ভুলে গেল, তাই তওবা করল না, ফিরেও এল না। ছবিটা এমন, মানুষের নিজের আমলনামা তার সামনে সামনে চলছে, আগেই লেখা হয়ে গেছে, অথচ সে এমনভাবে চলছে যেন সামনে কিছুই অপেক্ষা করছে না।"
          },
          {
            "en": "Al-Qurtubi records more than one reading and lets them stand together. On the first, nisyān here means abandonment, tark: he left his disbelief and his sins where they lay and did not repent from them, so forgetting is treating them as done with. On the second, the meaning is that he forgot what he had stored up for himself, the punishment he would meet. Al-Qurtubi does not choose between them; he says the two senses are close. Both keep the deed and its owner tied together, whether the man forgets the sin or forgets its price.",
            "bn": "কুরতুবী এখানে একাধিক ব্যাখ্যা উল্লেখ করেন এবং সবগুলোকেই থাকতে দেন। প্রথম ব্যাখ্যায় নিসইয়ান মানে ছেড়ে রাখা, তারক: সে নিজের কুফর আর গুনাহগুলো ফেলে রাখল, সেগুলো থেকে তওবা করল না। অর্থাৎ ভুলে যাওয়া মানে সেগুলোকে চুকে-বুকে যাওয়া বলে ধরে নেওয়া। দ্বিতীয় ব্যাখ্যায় অর্থ হলো, নিজের জন্য সে যা জমিয়ে রেখেছিল, যে শাস্তির মুখোমুখি তাকে হতে হবে, তা সে ভুলে গেল। কুরতুবী কোনোটাকে বেছে নেন না; বলেন, দুই অর্থ কাছাকাছি। মানুষ গুনাহই ভুলুক বা তার দাম, দুই ব্যাখ্যাতেই কাজ আর কাজের মালিক এক সুতোয় বাঁধা থাকে।"
          },
          {
            "en": "No sound narration is fixed by the commentators to this verse itself. The nearest one belongs to the neighbouring āyah: Ma'arif al-Qur'an, on 18:54, cites a report it traces to Sahih Muslim from Anas (raḍiyallāhu ʿanhu), of a denier on the Day of Rising whose own limbs are made to testify against him once his mouth is sealed. It sits on the word about mankind's quarrelling in the earlier verse, not on 18:57, and is offered here only as it lights up the phrase about the record the hands send ahead.",
            "bn": "তাফসীরকারেরা সরাসরি এই আয়াতের সঙ্গে কোনো সহিহ বর্ণনা যুক্ত করেননি। সবচেয়ে কাছের বর্ণনাটি পাশের আয়াতের। মাআরিফুল কুরআন ১৮:৫৪ আয়াতের আলোচনায় আনাস (রাঃ)-এর একটি বর্ণনা আনে, যার সূত্র সহিহ মুসলিম পর্যন্ত পৌঁছায়: কিয়ামতের দিন এক অস্বীকারকারীর মুখে সিল মেরে দেওয়া হবে, তারপর তার নিজের অঙ্গপ্রত্যঙ্গই তার বিরুদ্ধে সাক্ষ্য দেবে। বর্ণনাটি এসেছে আগের আয়াতে মানুষের তর্ক করার স্বভাব নিয়ে যে কথা আছে তার ব্যাখ্যায়, ১৮:৫৭-এর ব্যাখ্যায় নয়। এখানে এটি আনা হলো কেবল এজন্য যে, হাত যা আগে পাঠায়, সেই কথাটা এতে আরও পরিষ্কার হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Coverings and a Heaviness",
          "bn": "অন্তরে আবরণ, কানে ভার"
        },
        "p": [
          {
            "en": "Innā jaʿalnā ʿalā qulūbihim akinnatan an yafqahūhu wa-fī ādhānihim waqrā: We placed over their hearts coverings, lest they understand it, and in their ears a heaviness. Ibn Kathir glosses akinnah as coverings and a veil, so that they will not grasp this Qur'an and its clear statement, and reads the waqr in the ears as a deafness of meaning, an abstract deafness to right guidance rather than a loss of hearing. At-Tabari matches this: a covering lest they understand what they are reminded of, and a heaviness in the ears lest they hear it.",
            "bn": "ইন্না জাআলনা আলা কুলুবিহিম আকিন্নাতান আন ইয়াফকাহুহু ওয়া ফি আযানিহিম ওয়াকরা: আমি তাদের অন্তরের ওপর আবরণ দিয়ে দিয়েছি, যাতে তারা তা বুঝতে না পারে, আর তাদের কানে দিয়েছি ভার। ইবন কাসীর আকিন্নার অর্থ করেন আবরণ ও পর্দা, যাতে তারা এই কুরআন আর তার সুস্পষ্ট বক্তব্য ধরতে না পারে। আর কানের ওয়াকরকে তিনি বোঝেন অর্থের ব্যাপারে বধিরতা হিসেবে: হেদায়েতের কথায় এক ভেতরের বধিরতা, কানে শুনতে না পাওয়া নয়। তাবারীর কথাও একই: অন্তরে আবরণ, যাতে যে উপদেশ দেওয়া হলো তা তারা না বোঝে; আর কানে ভার, যাতে তা না শোনে।"
          },
          {
            "en": "The other commentators keep the same sense. Al-Baghawi reads akinnah as coverings and the waqr as a deafness and a weight, and al-Muyassar spells out the effect: We placed coverings over their hearts so they did not understand the Qur'an nor perceive the good in it, and set in their ears something like deafness so they neither heard it nor were helped by it. What is being described is a shut door, working from the inside out: the message reaches the ear and the words are audible, but nothing of them passes through to the heart that could act on them.",
            "bn": "বাকি তাফসীরকারেরাও একই অর্থ ধরে রাখেন। বাগাভী আকিন্নার অর্থ করেন আবরণ, আর ওয়াকরের অর্থ বধিরতা ও ভার। মুয়াসসার এর ফলটা খুলে বলে: আমি তাদের অন্তরের ওপর আবরণ দিলাম, ফলে তারা কুরআন বুঝল না, তার কল্যাণও টের পেল না; আর তাদের কানে বধিরতার মতো কিছু রাখলাম, ফলে তারা তা শুনল না, তা থেকে উপকারও পেল না। এ যেন এক বন্ধ দরজা, যা বন্ধ হয়েছে ভেতর থেকে। বার্তা কানে পৌঁছায়, কথাগুলো শোনাও যায়, কিন্তু তার কিছুই অন্তর পর্যন্ত পৌঁছায় না, যে অন্তর তা নিয়ে আমল করতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "Sealed After the Turning",
          "bn": "মুখ ফেরানোর পর সিল"
        },
        "p": [
          {
            "en": "The commentators do not read the coverings as arriving out of nowhere. As-Sa'di lays the order out: because of the man's turning from the signs, his forgetting of his sins, and his contentment with the state of evil while he knew it, Allah punished him by closing upon him the doors of guidance, setting over his heart firm coverings that stop it understanding the signs even when it hears them. The sealing, in his telling, is a consequence and a penalty for a turning the man did first, of his own will.",
            "bn": "তাফসীরকারেরা বলেন না যে আবরণ হঠাৎ কোথা থেকে এসে পড়েছে। সাদী ধাপগুলো সাজিয়ে দেন: মানুষটি আয়াত থেকে মুখ ফিরিয়েছে, নিজের গুনাহ ভুলে গেছে, আর জেনেবুঝেও মন্দ অবস্থায় সন্তুষ্ট থেকেছে। এ কারণেই আল্লাহ তাকে শাস্তি দিলেন: তার জন্য হেদায়েতের দরজাগুলো বন্ধ করে দিলেন, তার অন্তরের ওপর এমন মজবুত আবরণ দিলেন যে আয়াত শুনলেও সে বুঝতে পারে না। সাদীর ব্যাখ্যায় এই সিল একটা পরিণতি, একটা শাস্তি; আর তা এমন মুখ ফেরানোর জন্য, যা মানুষটি নিজের ইচ্ছায় আগেই করেছে।"
          },
          {
            "en": "The wording elsewhere carries the same causal weight. At-Tabari ends the verse by saying they will never hold to the truth, because Allah has set a seal, ṭabaʿa, upon their hearts and their hearing and their sight. Al-Qurtubi ties the coverings to the ears bi-sababi kufrihim, on account of their disbelief, and states it as We prevented faith from entering their hearts and their hearing. The classical reading keeps both truths in one frame: the sealing is Allah's act, and it answers a refusal that was the person's own. The verse holds that tension; it does not dissolve it, and neither should the reader.",
            "bn": "অন্য তাফসীরের ভাষাতেও একই কার্যকারণ স্পষ্ট। তাবারী আয়াতের ব্যাখ্যা শেষ করেন এই বলে যে, তারা কখনো সত্যকে আঁকড়ে ধরবে না, কারণ আল্লাহ তাদের অন্তর, কান আর চোখে সিল মেরে দিয়েছেন, তবাআ। কুরতুবী আবরণ আর কানের ভারকে জুড়ে দেন বিসাবাবি কুফরিহিম কথার সঙ্গে, অর্থাৎ তাদের কুফরের কারণে; আর বলেন, আমি তাদের অন্তর ও কানে ঈমান ঢুকতে দিইনি। প্রাচীন তাফসীর দুটো সত্যকেই একসঙ্গে ধরে রাখে: সিল মারা আল্লাহরই কাজ, আর তা মানুষটির নিজের প্রত্যাখ্যানের জবাব। আয়াত এই টানাপোড়েন রেখে দেয়, মিটিয়ে ফেলে না; পাঠকেরও তা মিটিয়ে ফেলা উচিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "About Whom It Was Said",
          "bn": "কাদের ব্যাপারে বলা হলো"
        },
        "p": [
          {
            "en": "Wa-in tadʿuhum ilā al-hudā fa-lan yahtadū idhan abadā: and if you call them to guidance, they will never be guided, then, ever. Two of the commentators narrow whom this describes. Al-Qurtubi says outright that it came down about particular, named people, qawm muʿayyanūn, and that the verse tells against the Qadariyya and their position. Al-Baghawi reads it the same way: this is about peoples of whom Allah knew that they would not believe. On these readings the finality is spoken over a known, hardened set, not turned into a rule that everyone who ever turns away is past reach.",
            "bn": "ওয়া ইন তাদউহুম ইলাল হুদা ফালান ইয়াহতাদু ইযান আবাদা: তুমি তাদের হেদায়েতের দিকে ডাকলেও তারা কক্ষনো হেদায়েত পাবে না, কখনোই না। এ কথা কাদের সম্পর্কে, দুজন তাফসীরকার তার পরিসর সীমিত করে দেন। কুরতুবী স্পষ্ট বলেন, আয়াতটি নাজিল হয়েছে নির্দিষ্ট, চিহ্নিত কিছু মানুষের ব্যাপারে, কাওমুন মুআইয়ানুন; আর এ আয়াত কাদারিয়া সম্প্রদায় ও তাদের মতের বিপক্ষে দলিল। বাগাভীও একইভাবে পড়েন: এ কথা সেই সব সম্প্রদায় সম্পর্কে, যাদের ব্যাপারে আল্লাহ জানতেন যে তারা ঈমান আনবে না। এই ব্যাখ্যায় চূড়ান্ত রায়টা দেওয়া হচ্ছে জানা, কঠিন হয়ে যাওয়া একটা দলের ওপর। কেউ একবার মুখ ফেরালেই চিরতরে নাগালের বাইরে চলে যায়, এমন কোনো সাধারণ নিয়ম এখানে বানানো হচ্ছে না।"
          },
          {
            "en": "As-Sa'di describes that hardened set from the inside. The person who might be hoped to answer the caller to guidance, he says, is someone who does not yet know; but these are people who saw and then went blind, who looked on the road of truth and left it and walked the road of misguidance, whom Allah requited by locking their hearts and sealing them. For their guidance there is no device and no path. The blindness the verse names is not the state of a man who has never been shown; it is the state of someone shown the road, who closed his eyes.",
            "bn": "সাদী সেই কঠিন হয়ে যাওয়া দলের ভেতরের অবস্থাটা দেখান। তিনি বলেন, হেদায়েতের দিকে ডাকলে সাড়া দেবে বলে আশা করা যায় তার কাছ থেকে, যে এখনো জানে না। কিন্তু এরা দেখেছিল, তারপর অন্ধ হয়ে গেছে। সত্যের পথ চোখের সামনে দেখেও তা ছেড়ে গোমরাহির পথে হেঁটেছে। তাই আল্লাহ তাদের অন্তরে তালা লাগিয়ে, সিল মেরে এর প্রতিফল দিয়েছেন। এদের হেদায়েতের কোনো কৌশল নেই, কোনো পথও নেই। আয়াত যে অন্ধত্বের কথা বলছে, তা কখনো পথ দেখেনি এমন মানুষের অবস্থা নয়; তা সেই মানুষের অবস্থা, যাকে পথ দেখানো হয়েছিল আর সে চোখ বন্ধ করে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word to the Caller",
          "bn": "দাওয়াতদাতার প্রতি"
        },
        "p": [
          {
            "en": "At-Tabari hears the last clause as speech aimed at the Prophet himself, upon whom be peace. If you, Muhammad, call these people who turn from Allah's signs when reminded of them to stand firm on the way of truth and to believe in Allah and in what you brought them from your Lord, they will never hold to it, and will never believe in what you call them to. The line is set as consolation: the caller who is refused has not failed at his errand, for the refusal is the hearers' hardness, not a fault in the call.",
            "bn": "তাবারীর মতে শেষ বাক্যটি সরাসরি নবী ﷺ-কে উদ্দেশ করে বলা। হে মুহাম্মদ, যারা আল্লাহর আয়াত দিয়ে উপদেশ পেলে মুখ ফিরিয়ে নেয়, তাদের তুমি যদি সত্যের পথে অটল থাকতে, আল্লাহর ওপর আর তোমার রবের কাছ থেকে তুমি যা এনেছ তার ওপর ঈমান আনতে ডাকো, তবু তারা তা আঁকড়ে ধরবে না, তুমি যেদিকে ডাকছ তাতে কখনো ঈমান আনবে না। কথাটা এসেছে সান্ত্বনা হিসেবে: যার ডাক ফিরিয়ে দেওয়া হলো, সে তার দায়িত্বে ব্যর্থ হয়নি; প্রত্যাখ্যানটা শ্রোতাদের অন্তরের কাঠিন্য, ডাকের কোনো ত্রুটি নয়।"
          },
          {
            "en": "As-Sa'di reads the whole verse, finally, as a warning turned toward the living. In it, he says, is a frightening of the one who leaves the truth after knowing it, that he may be shut off from it and left unable to reach it afterward, and this is among the strongest of deterrents and rebukes against such a thing. So the verse is not handed to the reader as a lens for sorting other people into the sealed and the saved. It is placed in front of him as a fear for his own turning, while turning is still a thing he can stop.",
            "bn": "শেষমেশ সাদী গোটা আয়াতটাকে পড়েন জীবিতদের জন্য সতর্কবাণী হিসেবে। তিনি বলেন, যে জেনেবুঝে সত্য ছেড়ে দেয়, এ আয়াত তাকে ভয় দেখায়: হয়তো তাকে সত্য থেকে আটকে দেওয়া হবে, পরে আর চাইলেও সে সেখানে পৌঁছাতে পারবে না। এমন কাজ থেকে ফেরানোর জন্য এটি সবচেয়ে কড়া হুঁশিয়ারি ও ধমকগুলোর একটি। তাই আয়াতটি পাঠকের হাতে এমন চশমা হিসেবে দেওয়া হয়নি, যা দিয়ে সে অন্যদের ভাগ করবে, কে সিলমারা আর কে নাজাতপ্রাপ্ত। আয়াতটি তার সামনে রাখা হয়েছে তার নিজের মুখ ফেরানোর ভয় হিসেবে, যতক্ষণ সেই মুখ ফেরানো থামানো তার সাধ্যে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Warning, Not a Warrant",
          "bn": "সতর্কবাণী, পরোয়ানা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a class, the most unjust, marked by an inward act: being reminded of Allah's signs and turning away, and the sealing that follows. It speaks of that class alone and licenses nothing against any living person or community. No reader is given a way to look at another and pronounce his heart covered or his ears sealed; that judgement belongs to the One who seals, and the commentators name it as His act, not as a warrant handed to men. Whoever uses the verse to write someone else off has taken a warning meant for himself and aimed it outward.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত একটা শ্রেণির বর্ণনা দেয়, সবচেয়ে বড় জালিমদের; তাদের চেনা যায় একটা ভেতরের কাজ দিয়ে: আল্লাহর আয়াত দিয়ে উপদেশ পেয়েও মুখ ফেরানো, আর তার পরে আসা সিল। আয়াত কেবল সেই শ্রেণির কথাই বলে; জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। কোনো পাঠককে এমন অধিকার দেওয়া হয়নি যে সে অন্যের দিকে তাকিয়ে বলবে, তার অন্তর ঢাকা পড়েছে বা কানে সিল পড়েছে। সেই রায় তাঁর, যিনি সিল মারেন; তাফসীরকারেরাও একে তাঁর কাজ বলেছেন, মানুষের হাতে দেওয়া পরোয়ানা বলেননি। যে এই আয়াত দিয়ে অন্য কাউকে বাতিলের খাতায় ফেলে দেয়, সে নিজের জন্য আসা সতর্কবাণী অন্যের দিকে তাক করেছে।"
          },
          {
            "en": "It also matters where the passage is standing. This is an āyah of judgement, and the sūra does not leave it there. The very next verse opens with your Lord, the Forgiving, the Owner of mercy, and turns the account toward a respite that has its own reflection to give; it is not for this page to spend. Ibn Kathir reads the two together, moving from the sealed hearts here to the forgiveness there. The reader made afraid by this verse is meant to carry that fear straight into the door the next verse opens, not to sit down inside the fear.",
            "bn": "এই অংশটি কোথায় দাঁড়িয়ে আছে, সেটাও গুরুত্বপূর্ণ। এটি বিচারের আয়াত, কিন্তু সূরা কথাটা এখানেই শেষ করে না। ঠিক পরের আয়াত শুরু হয় 'তোমার রব ক্ষমাশীল, দয়ার মালিক' দিয়ে, আর হিসাবের কথাকে নিয়ে যায় অবকাশের দিকে। সে আয়াতের নিজস্ব শিক্ষা আছে, এই পৃষ্ঠায় তা খরচ করার নয়। ইবন কাসীর দুই আয়াত একসঙ্গে পড়েন: এখানকার সিল মারা অন্তর থেকে সেখানকার ক্ষমায় চলে যান। এই আয়াত পড়ে যে পাঠক ভয় পেলেন, তাঁর কাজ সেই ভয় নিয়ে বসে থাকা নয়; সেই ভয় নিয়েই সোজা পরের আয়াতের খুলে দেওয়া দরজায় ঢুকে পড়া।"
          }
        ]
      }
    ]
  },
  "18:60": {
    "sections": [
      {
        "h": {
          "en": "A Story Opens on a Vow",
          "bn": "একটি প্রতিজ্ঞায় কাহিনির শুরু"
        },
        "p": [
          {
            "en": "Wa-idh qala Musa li-fatahu: and when Musa said to his young man. At-Tabari reads the opening as a word to the Prophet ﷺ: remember, O Muhammad, when Musa ibn 'Imran said to his young man Yusha'. With that line the surah begins a new story, and it opens on a sentence of resolve: I will not cease until I reach the meeting of the two seas, or I go on for a huqub, a long age.",
            "bn": "ওয়া ইয কালা মূসা লিফাতাহু: আর যখন মূসা তাঁর তরুণ সঙ্গীকে বললেন। তাবারী শুরুর কথাটিকে পড়েন নবী ﷺ-এর প্রতি এক নির্দেশ হিসেবে: হে মুহাম্মাদ, স্মরণ করুন, যখন মূসা ইবন ইমরান তাঁর তরুণ সঙ্গী ইউশাকে বলেছিলেন। এই বাক্য দিয়ে সূরায় নতুন এক কাহিনি শুরু হয়, আর তার প্রথম কথাই এক দৃঢ় সংকল্প: দুই সমুদ্রের মিলনস্থলে না পৌঁছা পর্যন্ত আমি থামব না, অথবা আমি চলতেই থাকব এক 'হুকুব', দীর্ঘ এক যুগ।"
          },
          {
            "en": "Which Musa is this? Al-Qurtubi reports that the majority of scholars and historians hold him to be Musa ibn 'Imran, the Musa named in the Qur'an, since it names no other. A group, Nawf al-Bikali among them, said he was Musa ibn Mansha ibn Yusuf ibn Ya'qub, a prophet before Musa ibn 'Imran. Al-Qurtubi adds that Ibn 'Abbas rejected that view, as recorded in Sahih al-Bukhari and elsewhere. Al-Baghawi records the same two positions and calls the first the sounder one.",
            "bn": "এই মূসা কে? কুরতুবী জানান, অধিকাংশ আলেম ও ইতিহাসবিদের মতে তিনি মূসা ইবন ইমরান (আঃ), কুরআনে যাঁর নাম এসেছে। কুরআনে অন্য কোনো মূসার উল্লেখ নেই। নাওফ আল-বিকালীসহ একটি দল বলেছিল, তিনি মূসা ইবন মানশা ইবন ইউসুফ ইবন ইয়াকুব, মূসা ইবন ইমরানের আগের এক নবী। কুরতুবী যোগ করেন, সহীহ বুখারী ও অন্যান্য গ্রন্থে আছে যে ইবন আব্বাস (রাঃ) এ মত প্রত্যাখ্যান করেছেন। বাগাভীও এই দুই মত উল্লেখ করেন এবং প্রথমটিকে বেশি সঠিক বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked Before the Gathering",
          "bn": "সমাবেশে করা এক প্রশ্ন"
        },
        "p": [
          {
            "en": "The backbone of the story is a long narration. Sa'id ibn Jubayr told Ibn 'Abbas that Nawf al-Bikali claimed the Musa who accompanied al-Khidr was not the Musa of the Children of Israel. Ibn 'Abbas answered sharply that the enemy of Allah had told a lie, and then narrated from Ubayy ibn Ka'b what he had heard the Messenger of Allah ﷺ say. So the question of which Musa is settled inside the hadith itself, by a Companion who carried the report.",
            "bn": "কাহিনির মেরুদণ্ড একটি দীর্ঘ বর্ণনা। সাঈদ ইবন জুবাইর ইবন আব্বাস (রাঃ)-কে জানালেন, নাওফ আল-বিকালী দাবি করে যে খিযিরের সঙ্গী মূসা বনী ইসরাঈলের মূসা নন। ইবন আব্বাস (রাঃ) কড়া ভাষায় উত্তর দিলেন: আল্লাহর শত্রু মিথ্যা বলেছে। তারপর তিনি উবাই ইবন কা'ব (রাঃ)-এর সূত্রে বর্ণনা করলেন, রাসূলুল্লাহ ﷺ-কে তিনি কী বলতে শুনেছেন। কোন মূসা, সে প্রশ্নের মীমাংসা তাই হাদীসের ভেতরেই হয়ে যায়, এমন এক সাহাবীর মুখে যিনি নিজে বর্ণনাটি বহন করেছেন।"
          },
          {
            "en": "In al-Bukhari's wording (4725), the Prophet ﷺ said: \"Moses got up to deliver a speech before the children of Israel and he was asked, 'Who is the most learned person among the people?' Moses replied, 'I (am the most learned).' Allah admonished him for he did not ascribe knowledge to Allah alone. So Allah revealed to him: 'At the junction of the two seas there is a slave of Ours who is more learned than you.'\"",
            "bn": "বুখারীর ভাষ্যে (৪৭২৫) নবী ﷺ বলেছেন: \"মূসা বনী ইসরাঈলের সামনে ভাষণ দিতে দাঁড়ালেন। তাঁকে জিজ্ঞেস করা হলো, মানুষের মধ্যে সবচেয়ে বড় জ্ঞানী কে? তিনি বললেন, আমি। আল্লাহ তাঁকে তিরস্কার করলেন, কারণ তিনি জ্ঞানকে আল্লাহর দিকে ফিরিয়ে দেননি। তখন আল্লাহ তাঁর কাছে ওয়াহী পাঠালেন: দুই সমুদ্রের মিলনস্থলে আমার এক বান্দা আছে, সে তোমার চেয়ে বেশি জ্ঞানী।\""
          },
          {
            "en": "That is only the opening of a much longer report, whose later parts the following verses track. Al-Bukhari recorded it in his Sahih in several chapters (122, 3401 and 4725), and Muslim recorded it in his Sahih (2380). Al-Qurtubi names this same hadith as the cause of the story and gives al-Bukhari's wording. The line about the rebuke is the hadith's own sentence. It is reported here as the hadith says it, and nothing is built on it.",
            "bn": "এটুকু এক দীর্ঘ বর্ণনার শুরুমাত্র। এর পরের অংশগুলো ধরে ধরে এগোয় পরের আয়াতগুলো। বুখারী তাঁর সহীহ গ্রন্থের কয়েকটি অধ্যায়ে এটি এনেছেন (১২২, ৩৪০১ ও ৪৭২৫), মুসলিমও তাঁর সহীহ গ্রন্থে এনেছেন (২৩৮০)। কুরতুবী এই হাদীসকেই কাহিনির পটভূমি বলে উল্লেখ করেন এবং বুখারীর শব্দ উদ্ধৃত করেন। তিরস্কারের বাক্যটি হাদীসেরই নিজের কথা। এখানে তা হাদীস যেভাবে বলেছে সেভাবেই রাখা হলো, এর উপর বাড়তি কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "More Learned in Which Matters",
          "bn": "কোন বিষয়ে বেশি জ্ঞানী"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays from those he calls our scholars how the words more learned than you should be read. They mean more learned in the rulings of particular events and specific happenings, not more learned without qualification. The proof is al-Khidr's own statement that each of the two held knowledge from Allah that the other did not. So each was more learned than the other in what he alone had been given.",
            "bn": "'তোমার চেয়ে বেশি জ্ঞানী' কথাটি কীভাবে বুঝতে হবে, কুরতুবী তা উদ্ধৃত করেন তাঁর ভাষায় 'আমাদের আলেমদের' কাছ থেকে। এর অর্থ নির্দিষ্ট কিছু ঘটনা ও বিশেষ পরিস্থিতির বিধানে বেশি জ্ঞানী, সব বিষয়ে নয়। প্রমাণ হলো খিযিরের নিজের কথা: দুজনের প্রত্যেকের কাছে আল্লাহর দেওয়া এমন জ্ঞান আছে, যা অন্যজনের কাছে নেই। ফলে নিজের পাওয়া জ্ঞানের ক্ষেত্রে প্রত্যেকেই অন্যজনের চেয়ে বেশি জ্ঞানী।"
          },
          {
            "en": "What moved Musa (AS) to travel, in al-Qurtubi's telling, was longing. When he heard this, his noble soul and high aspiration yearned to gain the knowledge he did not have and to meet the servant of whom it was said, he is more learned than you. He resolved, asked humbly how the way might be found, was told to set out whatever the conditions, and left with his young man, saying the words of this verse.",
            "bn": "কুরতুবীর বর্ণনায় মূসা (আঃ)-কে পথে নামিয়েছিল এক তীব্র আকাঙ্ক্ষা। কথাটি শোনার পর তাঁর মহৎ মন আর উঁচু হিম্মত ব্যাকুল হলো অজানা জ্ঞান অর্জনের জন্য, আর সেই মানুষটির সাক্ষাতের জন্য, যাঁর সম্পর্কে বলা হয়েছে, তিনি তোমার চেয়ে বেশি জ্ঞানী। তিনি সংকল্প করলেন, বিনয়ের সঙ্গে জানতে চাইলেন পথ কোথায়। নির্দেশ এল, যে অবস্থাতেই হোক রওনা হও। তিনি তরুণ সঙ্গীকে নিয়ে বেরিয়ে পড়লেন, মুখে এই আয়াতের কথা।"
          },
          {
            "en": "Ibn Kathir says Musa (AS) was told of a servant at the meeting of the two seas who had knowledge Musa had not encompassed, and he loved to go to him. As-Sa'di opens on the verse as Allah's report of His prophet's intense desire for good and for seeking knowledge. The Muyassar says he would keep travelling to reach the righteous servant and learn from him what he did not yet have.",
            "bn": "ইবন কাসীর বলেন, মূসা (আঃ)-কে জানানো হয়েছিল, দুই সমুদ্রের মিলনস্থলে এক বান্দার কাছে এমন জ্ঞান আছে যা মূসার আয়ত্তে নেই। তাই তাঁর কাছে যেতে তাঁর মন চাইল। সা'দী আয়াতটি শুরু করেন এভাবে: আল্লাহ এখানে জানাচ্ছেন কল্যাণ আর জ্ঞান অন্বেষণের প্রতি তাঁর নবীর গভীর আগ্রহের কথা। মুয়াসসার বলে, সেই নেক বান্দার কাছে পৌঁছে নিজের অজানা জ্ঞান শেখার জন্যই তিনি চলতে থাকবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "I Will Not Cease",
          "bn": "আমি থামব না"
        },
        "p": [
          {
            "en": "La abrahu. At-Tabari glosses it as la azalu asir, I will keep on travelling, and gives Ibn Zayd's shorter gloss through his chain: la antahi, I will not stop. He also notes that some scholars of Arabic read it as la azulu, citing a line of al-Farazdaq in which fa-ma barihu is glossed ma zalu, they kept on. Ibn Kathir quotes the same line.",
            "bn": "লা আবরাহু। তাবারী এর ব্যাখ্যা দেন 'লা আযালু আসীর', অর্থাৎ আমি চলতেই থাকব। নিজের সনদে তিনি ইবন যায়দের আরও ছোট ব্যাখ্যা আনেন: 'লা আনতাহী', আমি থামব না। তিনি এটাও জানান, আরবি ভাষার কোনো কোনো পণ্ডিত একে পড়েছেন 'লা আযূলু' অর্থে। প্রমাণ হিসেবে তাঁরা এনেছেন ফারাযদাকের এক পঙক্তি, যেখানে 'ফামা বারিহু'-র ব্যাখ্যা 'মা যালু', অর্থাৎ তারা লেগেই রইল। ইবন কাসীরও একই পঙক্তি উদ্ধৃত করেন।"
          },
          {
            "en": "Al-Qurtubi gives the same core sense, I will keep on travelling, with a line of verse of his own, and then a second reading introduced with it is said: la abrahu, I will not part from you. As-Sa'di fills out the first sense. I will keep journeying, he paraphrases, even if the distance grows long and hardship overtakes me, until I reach the meeting of the two seas. He calls it a firm resolve, which is why Musa (AS) carried it through.",
            "bn": "কুরতুবীও মূল অর্থ ধরেন একই, আমি চলতেই থাকব, আর এর সমর্থনে আনেন অন্য এক কবিতার পঙক্তি। তারপর 'বলা হয়' কথাটি জুড়ে দিয়ে দ্বিতীয় এক অর্থ আনেন: লা আবরাহু, আমি তোমাকে ছেড়ে যাব না। সা'দী প্রথম অর্থটিকে আরও খুলে বলেন। তাঁর ভাষ্যে মূসা (আঃ)-এর কথার মানে: দূরত্ব যত বাড়ুক, কষ্ট যত আসুক, দুই সমুদ্রের মিলনস্থলে না পৌঁছা পর্যন্ত আমি সফর চালিয়ে যাব। সা'দী একে বলেন অটল সংকল্প, আর সে কারণেই মূসা (আঃ) তা শেষ পর্যন্ত পূর্ণ করেছিলেন।"
          },
          {
            "en": "Ma'arif al-Qur'an calls the sentence a model of the high determination prophets show when they are ready to obey their Lord. Musa (AS) had to reach a particular place, it says, and he was resolved to keep going until he reached it, however long the journey took. The resolve is spoken aloud before a single step is described. The verse records the promise first, and the road only afterwards.",
            "bn": "মাআরিফুল কুরআন এই বাক্যকে বলে নবীদের উঁচু হিম্মতের এক নমুনা, রবের হুকুম পালনে প্রস্তুত হলে যা তাঁদের মধ্যে দেখা যায়। তাফসীরটির কথায়, মূসা (আঃ)-কে এক নির্দিষ্ট জায়গায় পৌঁছাতে হতো, আর সফর যত লম্বাই হোক, সেখানে না পৌঁছা পর্যন্ত চলার সংকল্প তিনি করে নিয়েছিলেন। পথের একটি কদমের বর্ণনা আসার আগেই সংকল্পটি মুখে উচ্চারিত হয়। আয়াত আগে প্রতিজ্ঞাটা লিখে রাখে, পথের কথা আসে পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Two Waters Meet",
          "bn": "যেখানে দুই পানি মেলে"
        },
        "p": [
          {
            "en": "Majma' al-bahrayn, the meeting place of the two seas. At-Tabari explains majma' as a verbal noun from jama'a, to bring together. Which two seas? He gives Qatada, through two chains, as saying the sea of Persia and the sea of Rum, the Roman sea lying toward the west and the Persian toward the east, and Mujahid as saying the same. Ibn Kathir reports this view from Qatada and more than one other authority.",
            "bn": "মাজমাউল বাহরাইন, দুই সমুদ্রের মিলনস্থল। তাবারী বলেন, 'মাজমা' শব্দটি 'জামাআ' অর্থাৎ একত্র করা থেকে আসা ক্রিয়াবাচক বিশেষ্য। কোন দুই সমুদ্র? তাবারী দুটি সনদে কাতাদার মত আনেন: পারস্য সাগর ও রোম সাগর। রোম সাগর পশ্চিম দিকে, পারস্য সাগর পূর্ব দিকে। মুজাহিদও একই কথা বলেন। ইবন কাসীর এ মত কাতাদা ও আরও একাধিক জনের কাছ থেকে বর্ণনা করেন।"
          },
          {
            "en": "Other places are named too. Muhammad ibn Ka'b al-Qurazi said Tangier. Al-Qurtubi gathers more: Ibn 'Atiyya's arm of the encircling ocean in Persia beyond Azerbaijan; the sea of Jordan and the sea of al-Qulzum, introduced with it is said; Ifriqiya, in a report from Ubayy ibn Ka'b; the Kurr and the Rass in Armenia, from as-Suddi; and the sea of al-Andalus at the ocean, which an-Naqqash relays from some scholars. Ibn Kathir closes the list with Allah knows best.",
            "bn": "আরও কিছু জায়গার নাম এসেছে। মুহাম্মাদ ইবন কা'ব আল-কুরাযী বলেছেন তানজা। কুরতুবী আরও কয়েকটি মত জড়ো করেন। ইবন আতিয়্যার মতে আযারবাইজানের ওপারে পারস্যের ভূমিতে মহাসাগর থেকে বেরিয়ে আসা একটি শাখা। 'বলা হয়' কথাটি দিয়ে আনেন জর্দান সাগর ও কুলযুম সাগরের কথা। উবাই ইবন কা'ব (রাঃ) থেকে বর্ণিত এক মতে ইফরীকিয়া। সুদ্দীর মতে আর্মেনিয়ার কুর ও রাস। নাক্কাশ কিছু আলেমের সূত্রে বলেন, মহাসাগরের কাছে আন্দালুসের সাগর। ইবন কাসীর তালিকা শেষ করেন এই বলে: আল্লাহই ভালো জানেন।"
          },
          {
            "en": "One reading al-Qurtubi rejects outright. A group said the two seas were Musa and al-Khidr themselves. He calls this a weak view, notes that it is reported from Ibn 'Abbas but is not authentic from him, and says the hadiths make plain that what was marked out for Musa (AS) was a sea of water. Ma'arif al-Qur'an sums up the rest: neither the Qur'an nor the hadith pins the place down, so the commentators differ. Allah had shown Musa (AS) where to go; this article leaves the map open.",
            "bn": "একটি ব্যাখ্যা কুরতুবী সরাসরি নাকচ করেন। একদল বলেছিল, দুই সমুদ্র মানে মূসা ও খিযির নিজেরাই। কুরতুবী একে দুর্বল মত বলেন। তিনি জানান, ইবন আব্বাস (রাঃ)-এর নামে এটি বর্ণিত হলেও তাঁর কাছ থেকে তা প্রমাণিত নয়। তাঁর কথায়, হাদীসগুলো থেকে স্পষ্ট যে মূসা (আঃ)-কে যে চিহ্ন দেওয়া হয়েছিল, তা পানির সমুদ্র। বাকিটা মাআরিফুল কুরআন সংক্ষেপে বলে: কুরআন বা হাদীস জায়গাটি নির্দিষ্ট করে দেয়নি, তাই তাফসীরকারদের মতে ভিন্নতা আছে। কোথায় যেতে হবে, আল্লাহ তা মূসা (আঃ)-কে জানিয়েছিলেন। এ লেখা মানচিত্রে কোনো একটি জায়গা চিহ্নিত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "How Long Is a Huqub",
          "bn": "হুকুব কত দীর্ঘ"
        },
        "p": [
          {
            "en": "Aw amdiya huquba: or I go on for a huqub. At-Tabari glosses it as or I travel a time, an age. The word is singular, he says, and the Arabs gather it as ahqab; they also say I stayed with him a huqba of time. He records that some scholars of Arab speech said that in the dialect of Qays a huqub is a year. Then he notes that the people of interpretation differed over it, and lists what they said.",
            "bn": "আও আমদিয়া হুকুবা: অথবা আমি চলতে থাকব এক হুকুব। তাবারী এর ব্যাখ্যা দেন: অথবা আমি এক কাল, এক যুগ ধরে চলব। তিনি বলেন, শব্দটি একবচন, আরবরা এর বহুবচন করে 'আহকাব'। তারা এভাবেও বলে: আমি তার কাছে কালের এক 'হুকবা' কাটিয়েছি। তাবারী জানান, আরবদের ভাষা নিয়ে কাজ করা কিছু আলেম বলেছেন, কায়স গোত্রের ভাষায় হুকুব মানে এক বছর। তারপর তিনি বলেন, তাফসীরকারেরা এ নিয়ে মতভেদ করেছেন, এবং তাঁদের মতগুলো একে একে উল্লেখ করেন।"
          },
          {
            "en": "In at-Tabari's list, 'Abdullah ibn 'Amr said a huqub is eighty years; al-Qurtubi and al-Baghawi give the same figure under the name 'Abdullah ibn 'Umar. Mujahid said seventy autumns, that is, seventy years. Ibn 'Abbas, in the report of 'Ali ibn Abi Talha, said dahr, an age; Qatada and Ibn Zayd said zaman, a span of time. At-Tabari puts this last group with his own reading, a time and an age.",
            "bn": "তাবারীর তালিকায় আবদুল্লাহ ইবন আমর (রাঃ) বলেছেন, হুকুব হলো আশি বছর। কুরতুবী ও বাগাভী একই সংখ্যা আনেন আবদুল্লাহ ইবন উমর (রাঃ)-এর নামে। মুজাহিদ বলেছেন সত্তর 'খারীফ', অর্থাৎ সত্তর বছর। আলী ইবন আবী তালহার বর্ণনায় ইবন আব্বাস (রাঃ) বলেছেন 'দাহর', এক যুগ। কাতাদা ও ইবন যায়দ বলেছেন 'যামান', এক কাল। এই শেষ দলটিকে তাবারী রাখেন নিজের ব্যাখ্যার সঙ্গে, অর্থাৎ এক কাল, এক যুগ।"
          },
          {
            "en": "Al-Qurtubi adds an-Nahhas: what the people of language know is that huqub and huqba mean an indefinite stretch of time, without a fixed limit, just as raht and qawm name a group without a number. Ma'arif al-Qur'an reaches the same place, that the word refers to a long period with no set limit. As-Sa'di reads it as distance, a long way, and the Muyassar as a long time. On every reading the word measures Musa's willingness, not a calendar.",
            "bn": "কুরতুবী নাহহাসের কথা আনেন: ভাষাবিদদের জানা অর্থে হুকুব ও হুকবা মানে কালের এক অনির্দিষ্ট বিস্তার, যার কোনো বাঁধা সীমা নেই। যেমন 'রাহত' ও 'কাওম' শব্দ দল বোঝায়, কিন্তু সংখ্যা বলে না। মাআরিফুল কুরআনও একই সিদ্ধান্তে পৌঁছায়: শব্দটি দীর্ঘ সময় বোঝায়, এর নির্দিষ্ট কোনো সীমা নেই। সা'দী একে পড়েন দূরত্ব হিসেবে, দীর্ঘ পথ। মুয়াসসার পড়ে দীর্ঘ সময় হিসেবে। যেভাবেই পড়া হোক, শব্দটি মাপে মূসা (আঃ)-এর মনের প্রস্তুতি, ক্যালেন্ডারের হিসাব নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Young Man at His Side",
          "bn": "পাশে থাকা তরুণটি"
        },
        "p": [
          {
            "en": "The verse does not name the fata, but the hadith does: Yusha' ibn Nun. The Muyassar calls him Musa's servant Yusha' ibn Nun, and as-Sa'di describes him as the attendant who kept with Musa (AS) at home and on journeys, adding that Allah made him a prophet afterwards. Al-Qurtubi gives his lineage back to Yusuf (AS) and a report that he was Musa's sister's son.",
            "bn": "আয়াতে 'ফাতা' বা তরুণ সঙ্গীর নাম নেই, কিন্তু হাদীসে আছে: ইউশা ইবন নূন। মুয়াসসার তাঁকে বলে মূসার খাদেম ইউশা ইবন নূন। সা'দী তাঁর পরিচয় দেন এমন খাদেম হিসেবে, যিনি ঘরে-সফরে সব সময় মূসা (আঃ)-এর সঙ্গে থাকতেন, এবং যোগ করেন যে পরে আল্লাহ তাঁকে নবুওয়াত দান করেন। কুরতুবী তাঁর বংশধারা ইউসুফ (আঃ) পর্যন্ত টেনে নেন, আর এক বর্ণনা আনেন যে তিনি ছিলেন মূসার বোনের ছেলে।"
          },
          {
            "en": "How firm are these details? Here two sources differ. Ibn al-'Arabi, quoted by al-Qurtubi, says the outward wording of the Qur'an suggests a slave, the hadith says Yusha' ibn Nun, and the tafsir says Musa's nephew; none of it, he says, can be stated with certainty, and holding back is safer. Ma'arif al-Qur'an, drawing on al-Qurtubi, says the name Yusha' ibn Nun at least stands on sound narrations, while the rest of the lineage has no proof.",
            "bn": "এসব খুঁটিনাটি কতটা দৃঢ়? এখানে দুই সূত্রের মধ্যে পার্থক্য আছে। কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবী বলেন, কুরআনের বাহ্যিক শব্দ ইঙ্গিত দেয় তিনি ছিলেন গোলাম, হাদীস বলে ইউশা ইবন নূন, আর তাফসীর বলে মূসার ভাগ্নে। তাঁর মতে এর কোনোটিই নিশ্চিতভাবে বলা যায় না, চুপ থাকাই নিরাপদ। মাআরিফুল কুরআন কুরতুবীর সূত্র ধরেই বলে, অন্তত ইউশা ইবন নূন নামটি সহীহ বর্ণনার উপর দাঁড়িয়ে আছে। বংশধারার বাকিটার কোনো প্রমাণ নেই।"
          },
          {
            "en": "Why fata at all? Al-Qurtubi explains that in Arab speech a fata is a young man; because servants were mostly young, a servant was called fata out of good manners. He links this to the Prophet's ﷺ instruction that one should not say my slave but my fata, which al-Bukhari records (2552); it is a general narration, not attached to this verse. Ma'arif al-Qur'an adds that Musa (AS) told his attendant the direction and goal of the journey, a courtesy proud people do not extend.",
            "bn": "'ফাতা' শব্দই কেন? কুরতুবী বলেন, আরবদের ভাষায় ফাতা মানে তরুণ। খাদেমরা বেশির ভাগ তরুণ হতো বলে ভদ্রতার খাতিরে খাদেমকে ফাতা বলা হতো। তিনি এর সঙ্গে জুড়ে দেন নবী ﷺ-এর নির্দেশ: কেউ যেন 'আমার গোলাম' না বলে, বরং বলে 'আমার ফাতা'। বুখারী এটি বর্ণনা করেছেন (২৫৫২)। এটি একটি সাধারণ হাদীস, এই আয়াতের সঙ্গে যুক্ত নয়। মাআরিফুল কুরআন যোগ করে, মূসা (আঃ) তাঁর খাদেমকে সফরের দিক ও লক্ষ্য জানিয়ে দিয়েছিলেন। অহংকারী মানুষ খাদেমের প্রতি এই সৌজন্য দেখায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving Home to Learn",
          "bn": "শেখার জন্য ঘর ছাড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a ruling of conduct from the verse. In it, he says, is the scholar's journey in search of more knowledge, the use of a servant and a companion to help in that, and the seizing of every chance to meet the learned and the virtuous, however distant their lands. That, he says, was the habit of the righteous early generations. He recalls from al-Bukhari that Jabir ibn 'Abdullah travelled a month's journey to 'Abdullah ibn Unays for a single hadith.",
            "bn": "কুরতুবী আয়াতটি থেকে আচরণের একটি শিক্ষা বের করেন। তাঁর কথায়, এতে আছে আলেমের আরও জ্ঞানের খোঁজে সফর, সে কাজে খাদেম ও সঙ্গীর সাহায্য নেওয়া, আর জ্ঞানী ও গুণী মানুষের সাক্ষাতের সুযোগ কাজে লাগানো, তাঁদের দেশ যত দূরেই হোক। তিনি বলেন, সালাফে সালেহীনের রীতি এমনই ছিল। বুখারীর সূত্রে তিনি স্মরণ করান, জাবির ইবন আবদুল্লাহ (রাঃ) একটিমাত্র হাদীসের জন্য এক মাসের পথ পাড়ি দিয়ে আবদুল্লাহ ইবন উনাইস (রাঃ)-এর কাছে গিয়েছিলেন।"
          },
          {
            "en": "Notice who it is that sets out. He is a prophet to whom Allah spoke, who had just stood to address his people, and on being told that a servant of Allah knows what he does not, he does not debate the claim or send for the man. He packs a basket and walks. The verse records only a promise to keep going, made before the journey shows how long it will be.",
            "bn": "খেয়াল করুন, কে বেরিয়ে পড়ছেন। তিনি একজন নবী, আল্লাহ যাঁর সঙ্গে কথা বলেছেন, এইমাত্র যিনি নিজের জাতির সামনে ভাষণ দিতে দাঁড়িয়েছিলেন। তাঁকে যখন জানানো হলো, আল্লাহর এক বান্দা এমন কিছু জানেন যা তিনি জানেন না, তিনি দাবিটা নিয়ে তর্ক করলেন না, মানুষটিকে ডেকেও পাঠালেন না। থলে গুছিয়ে হাঁটা শুরু করলেন। আয়াতে আছে শুধু চলতে থাকার এক প্রতিশ্রুতি, যা দেওয়া হয়েছে পথের দৈর্ঘ্য জানার আগেই।"
          },
          {
            "en": "Who that servant was, and what he was, belongs to the verses that follow; this verse does not ask the question, and neither does this article. Knowledge is never finished, and some of what we lack sits far from where we are comfortable. When we learn that it is there, the verse shows one answer: tell those who walk with you where you are going, and go.",
            "bn": "সেই বান্দা কে ছিলেন, তাঁর পরিচয় ও মর্যাদা কী, সে আলোচনা পরের আয়াতগুলোর। এ আয়াত সে প্রশ্ন তোলে না, এ লেখাও তোলে না। জ্ঞান কখনো শেষ হয় না। আমাদের অজানা অনেক কিছু থাকে স্বস্তির জায়গা থেকে অনেক দূরে। সেটা কোথায় আছে জানতে পারলে আয়াতটি একটি উত্তর দেখায়: যারা আপনার সঙ্গে হাঁটে তাদের জানিয়ে দিন কোথায় যাচ্ছেন, তারপর রওনা হয়ে যান।"
          }
        ]
      }
    ]
  },
  "18:63": {
    "sections": [
      {
        "h": {
          "en": "At the Rock, a Fish Forgotten",
          "bn": "শিলার পাশে হারানো মাছ"
        },
        "p": [
          {
            "en": "The verse is spoken not by Musa (AS) but by his young companion, and it looks back at a place the two have already left behind. At-Tabari opens by naming the speaker plainly: the servant of Musa said to him, when Musa asked for their morning meal, do you recall the time we took shelter beside the rock? There, he admits, I forgot the fish. Al-Baghawi places that rock on the travelled road, which the early reports set below a named river, the very place the two had been journeying toward.",
            "bn": "এ আয়াতের কথাগুলো মূসা (আঃ)-এর নয়, তাঁর তরুণ সঙ্গীর। কথাটা ফিরে তাকায় এমন এক জায়গার দিকে, যা দুজন আগেই পেছনে ফেলে এসেছেন। তাবারী শুরুতেই বক্তাকে স্পষ্ট চিনিয়ে দেন: মূসা যখন সকালের খাবার চাইলেন, তখন তাঁর খাদেম বলল, আপনার কি মনে আছে, আমরা যখন ওই শিলার পাশে আশ্রয় নিয়েছিলাম? সেখানেই আমি মাছের কথা ভুলে গিয়েছিলাম, এই তার স্বীকারোক্তি। বাগভী সেই শিলাকে রাখেন তাঁদের চলার পথে; আদি বর্ণনায় জায়গাটা একটি নির্দিষ্ট নদীর নিচের দিকে, ঠিক সেখানে, যেদিকে দুজন যাচ্ছিলেন।"
          },
          {
            "en": "To feel the weight of the confession we must step back to the two verses before it. When the pair reached the junction of the two seas, they forgot their fish, and it slipped into the water and was gone (18:61). They pressed on, and only the following day did fatigue make Musa (AS) call for food (18:62). The fish had never been ordinary provision. It was the marker of a meeting Musa (AS) had set out to find, the sign that where the fish left them, there the servant of God would be waiting.",
            "bn": "স্বীকারোক্তির ভার বুঝতে হলে আমাদের ফিরতে হবে তার আগের দুই আয়াতে। দুজন যখন দুই সমুদ্রের মিলনস্থলে পৌঁছল, তারা তাদের মাছের কথা ভুলে গেল, আর সেটি পানিতে পিছলে হারিয়ে গেল (১৮:৬১)। তারা এগিয়ে চলল, আর পরের দিন ক্লান্তি এলে তবেই মূসা (আঃ) খাবার চাইলেন (১৮:৬২)। মাছটি কখনোই সাধারণ রসদ ছিল না। ছিল সেই সাক্ষাতের চিহ্ন, যা খুঁজতে মূসা (আঃ) বেরিয়েছিলেন। ইশারা এই যে, মাছ যেখানে তাদের ছেড়ে যাবে, সেখানেই অপেক্ষায় থাকবেন আল্লাহর সেই বান্দা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Marker They Carried",
          "bn": "সঙ্গে বয়ে নেওয়া নিশানা"
        },
        "p": [
          {
            "en": "Al-Muyassar tells the moment in its plainest form. The servant reminds Musa of the rock where they had rested, and confesses that he forgot to report what became of the fish: the dead fish had stirred with life, leapt into the sea and made itself a path in it, and its whole affair was a thing to marvel at. As-Sadi says the same of the ending, that once the fish slipped into the water and entered it, the event stood among the wonders. What they had carried as a lifeless, salted thing had moved on its own and vanished into the deep.",
            "bn": "মুয়াসসার মুহূর্তটাকে বলে একেবারে সাদামাটা ভাষায়। খাদেম মূসাকে সেই শিলার কথা মনে করিয়ে দেয় যেখানে তারা বিশ্রাম নিয়েছিল, আর স্বীকার করে যে মাছের কী হলো তা জানাতে সে ভুলে গেছে: মরা মাছটির ভেতরে প্রাণ ফিরে এসেছিল, সেটি সমুদ্রে লাফিয়ে পড়ে নিজের একটা পথ করে নিয়েছিল, আর তার গোটা ব্যাপারটাই ছিল বিস্ময়ের। সাদী শেষটা নিয়ে একই কথা বলেন, মাছ যখন পানিতে পিছলে ঢুকে গেল, ঘটনাটা তখন আশ্চর্যের কাতারে দাঁড়াল। প্রাণহীন লবণাক্ত যে জিনিস তারা বহন করছিল, তা নিজে থেকে নড়ে উঠে গভীর পানিতে মিলিয়ে গেল।"
          },
          {
            "en": "As-Sadi makes the purpose of the fish explicit. Musa (AS) had been given a promise from his Lord that the loss of the fish would mark the place he was seeking. So the fish in the basket was never food to lean on; it was a compass. As long as it lay dead and still, the road went on. The instant life returned to it and it took to the water, the appointed spot had been reached. The traveller was told to watch not a map but a sign, and to read his arrival in the disappearance of what he carried.",
            "bn": "সাদী মাছের উদ্দেশ্যটা খোলাসা করে দেন। মূসা (আঃ)-কে তাঁর রব কথা দিয়েছিলেন, যেখানে মাছটি হারাবে, সেটাই হবে তাঁর খোঁজা জায়গা। তাই ঝুড়ির মাছটি ভরসা করার মতো খাবার কখনোই ছিল না; সেটা ছিল কম্পাস। যতক্ষণ মাছটি মরা, নিশ্চল পড়ে ছিল, ততক্ষণ পথ চলা বাকি। যেই তাতে প্রাণ ফিরল আর সেটি পানিতে নেমে গেল, বোঝা গেল নির্ধারিত জায়গায় পৌঁছে গেছেন। মুসাফিরকে মানচিত্র দেখতে বলা হয়নি, বলা হয়েছিল একটা নিশানার দিকে নজর রাখতে। সঙ্গে বয়ে আনা জিনিসটি যেখানে হারিয়ে যাবে, সেখানেই তিনি বুঝবেন, পৌঁছে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Narration From Bukhari",
          "bn": "বুখারির একটি বর্ণনা"
        },
        "p": [
          {
            "en": "The whole episode rests on a sound narration. Said ibn Jubayr asked Ibn Abbas about the claim of Nawf al-Bikali that the Musa of this story was not the Musa of the Children of Israel. Ibn Abbas called the claim a lie and narrated, from Ubayy ibn Kab, that the Prophet (peace be upon him) told the account. Al-Bukhari recorded it in his Sahih, so it carries the collection's soundest grade. It is the primary source behind everything the commentators say about the fish, the rock and the meeting to come.",
            "bn": "গোটা ঘটনাটি দাঁড়িয়ে আছে একটি সহীহ বর্ণনার ওপর। নাওফ আল-বিকালী দাবি করেছিলেন, এ কাহিনির মূসা বনী ইসরাঈলের মূসা নন। সাঈদ ইবন জুবায়র এ দাবির ব্যাপারে ইবন আব্বাসকে জিজ্ঞেস করলেন। ইবন আব্বাস বললেন, এ দাবি মিথ্যা, তারপর উবাই ইবন কাব থেকে বর্ণনা করলেন যে নবী ﷺ নিজে ঘটনাটি বলেছেন। বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন, তাই এর মান সেই সংকলনের সর্বোচ্চ স্তরের। মাছ, শিলা আর সামনের সাক্ষাৎ নিয়ে তাফসীরকারেরা যা কিছু বলেন, তার মূল উৎস এই বর্ণনাই।"
          },
          {
            "en": "The words that bear on the sign run so. Allah told Musa to take a fish and put it in a basket; where he lost the fish, there the servant would be. Musa set out with his boy Yusha ibn Nun until they reached the rock, where they laid down their heads and slept. The fish stirred, left the basket, and fell into the sea, taking its way through it as in a tunnel; Allah held back the flow of the water over it until it stood like an arch. That is the portion of the hadith touching the fish and its path.",
            "bn": "হাদিসের যে অংশ এই নিশানার সঙ্গে জড়িত, তা এরকম। আল্লাহ মূসাকে বললেন একটি মাছ নিয়ে ঝুড়িতে রাখতে; যেখানে মাছটি হারাবে, সেখানেই পাওয়া যাবে সেই বান্দাকে। মূসা তাঁর খাদেম ইউশা ইবন নূনকে নিয়ে রওনা হলেন। শিলার কাছে পৌঁছে তাঁরা মাথা রেখে ঘুমিয়ে পড়লেন। মাছটি নড়ে উঠল, ঝুড়ি থেকে বেরিয়ে সমুদ্রে পড়ল, আর সুড়ঙ্গের মতো করে পানির ভেতর দিয়ে পথ করে নিল; আল্লাহ তার ওপর পানির স্রোত থামিয়ে রাখলেন, ফলে পানি খিলানের মতো দাঁড়িয়ে রইল। মাছ আর তার পথের কথা হাদিসের এটুকুতেই আছে।"
          },
          {
            "en": "The narration also settles who the unnamed companion was. It names him Yusha ibn Nun, the boy who travelled with Musa (AS), and this is the sound basis on which the commentators identify the servant of the verse. The same hadith shows that Musa (AS) was asleep when the fish went, so the departure into the sea was witnessed by the young man alone. That detail will matter for the next question the commentators raise: who exactly forgot, and what.",
            "bn": "আয়াতে যাঁর নাম নেই, সেই সঙ্গীটি কে ছিলেন, বর্ণনাটি সে প্রশ্নেরও মীমাংসা করে দেয়। এতে তাঁর নাম বলা হয়েছে ইউশা ইবন নূন, সেই তরুণ, যিনি মূসা (আঃ)-এর সঙ্গে সফর করছিলেন। এই সহীহ ভিত্তির ওপর দাঁড়িয়েই তাফসীরকারেরা আয়াতের খাদেমকে চিহ্নিত করেন। একই হাদিস থেকে জানা যায়, মাছটি যখন চলে যায়, তখন মূসা (আঃ) ঘুমিয়ে ছিলেন; তাই মাছের সমুদ্রে নেমে যাওয়া দেখেছিলেন কেবল ওই তরুণ। তাফসীরকারেরা পরে যে প্রশ্ন তোলেন, তাতে এই খুঁটিনাটিটা কাজে লাগবে: ঠিক কে ভুলেছিলেন, আর কী ভুলেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Spring at the Rock",
          "bn": "শিলার পাশে জীবনের ঝর্ণা"
        },
        "p": [
          {
            "en": "Ibn Kathir supplies the cause the bare verse leaves out. At the junction of the two seas, he reports, there was a spring called Ayn al-Hayat, the Spring of Life. The travellers slept beside it, and the fish felt the drops of that water and came back to life; it jumped from its vessel into the sea and swam off, leaving a track behind it. In another wording he records, the spring lay at the base of the rock itself, and its water touched nothing without giving it life.",
            "bn": "আয়াত শুধু ঘটনাটুকু বলে, কারণটা বলে না; ইবন কাসীর সেটা জুগিয়ে দেন। তিনি জানান, দুই সমুদ্রের মিলনস্থলে একটা ঝর্ণা ছিল, নাম আইনুল হায়াত, অর্থাৎ জীবনের ঝর্ণা। মুসাফির দুজন তার পাশে ঘুমিয়েছিলেন। সেই পানির ছিটে মাছের গায়ে লাগতেই সেটি প্রাণ ফিরে পেল, পাত্র থেকে লাফিয়ে সমুদ্রে পড়ে সাঁতরে চলে গেল, পেছনে রেখে গেল একটা রেখা। তাঁর আনা আরেক বর্ণনায় আছে, ঝর্ণাটি ছিল ঠিক শিলার গোড়ায়, আর তার পানি যা-ই ছুঁত, তাতেই প্রাণ এসে যেত।"
          },
          {
            "en": "Al-Qurtubi carries the same tradition, tracing it through a report in al-Bukhari from Ibn Abbas: the fish revived because the water of that spring reached it, water that never touched a thing without its coming alive. He cites at-Tirmidhi as well, where Sufyan noted that people say the rock has beside it the spring of life. A further account has Musa (AS) making ablution from the spring, so that a drop from his beard fell on the fish and it revived. Al-Qurtubi reports each strand and closes, as such reports deserve, with and God knows best.",
            "bn": "কুরতুবীও একই বর্ণনা এনেছেন, বুখারীতে ইবন আব্বাস থেকে আসা এক বর্ণনার সূত্র ধরে: সেই ঝর্ণার পানি গায়ে লাগায় মাছটি প্রাণ ফিরে পেয়েছিল; সে পানি যা-ই ছুঁত, তা-ই জীবিত হয়ে উঠত। তিনি তিরমিযীর কথাও আনেন, যেখানে সুফিয়ান বলেছেন, লোকে বলে ওই শিলার পাশেই জীবনের ঝর্ণা। আরেক বর্ণনায় আছে, মূসা (আঃ) সেই ঝর্ণার পানিতে অজু করছিলেন, তাঁর দাড়ি থেকে এক ফোঁটা পানি মাছের ওপর পড়ল, আর মাছটি বেঁচে উঠল। কুরতুবী প্রতিটি বর্ণনা উল্লেখ করেন, তারপর এমন বর্ণনার বেলায় যেমন বলা উচিত, শেষ করেন 'আল্লাহই ভালো জানেন' বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Forgetting Was It",
          "bn": "ভুলটা আসলে কার"
        },
        "p": [
          {
            "en": "The earlier verse says they forgot their fish (18:61), a plural that seems to lay the lapse on both men. The commentators read it more finely. Al-Baghawi explains that it was the servant who forgot, and forgot a specific thing: to tell Musa what had happened. When Yusha saw the fish take to the water, he rose meaning to catch up and report it, then it slipped his mind, and the two walked on until they had prayed the noon prayer of the following day. The forgetting was his, and its object was the telling.",
            "bn": "আগের আয়াত বলে তারা তাদের মাছের কথা ভুলে গেল (১৮:৬১), এমন এক বহুবচন যা যেন দোষটা দুজনের ঘাড়েই রাখে। তাফসীরকারেরা তা আরও সূক্ষ্মভাবে পড়েন। বাগভী বলেন, খাদেমই ভুলেছিল, আর ভুলেছিল একটা নির্দিষ্ট জিনিস: মূসাকে জানানো যে কী ঘটেছে। ইউশা যখন দেখল মাছ পানিতে নেমে গেল, সে উঠল মূসার নাগাল পেয়ে খবরটা দিতে, তারপর সেটা তার মন থেকে ফসকে গেল, আর দুজন এগিয়ে চলল পরের দিনের যোহরের নামাজ পড়া পর্যন্ত। ভুলটা ছিল তার, আর তার বিষয় ছিল জানানোটা।"
          },
          {
            "en": "Ibn Kathir and the Maarif al-Quran reconcile the plural with a familiar habit of speech. The forgetting is ascribed to both men though only the servant actually forgot, just as the Quran says pearl and coral come out of both seas (55:22) when, by one reading, they are drawn from only one of them. A thing shared by a pair can be spoken of as theirs even when it belongs to one. The verse does not fault Musa (AS); it uses the ordinary reach of language, and the tafsir keeps the distinction clear.",
            "bn": "ইবন কাসীর আর মাআরিফুল কুরআন বহুবচনটার ব্যাখ্যা দেন কথা বলার এক চেনা রীতি দিয়ে। আসলে ভুলেছিল কেবল খাদেম, তবু ভুলটা দুজনের নামে বলা হয়েছে। ঠিক যেমন কুরআন বলে, দুই সমুদ্র থেকেই মুক্তা আর প্রবাল বের হয় (৫৫:২২), অথচ এক ব্যাখ্যা অনুযায়ী তা তোলা হয় কেবল একটি থেকে। জোড়ার সঙ্গে জড়িত কোনো কিছু একজনের হলেও দুজনের বলে উল্লেখ করা যায়। আয়াত এখানে মূসা (আঃ)-এর দোষ ধরছে না; ভাষার স্বাভাবিক রীতিতেই কথা বলছে, আর তাফসীর পার্থক্যটা পরিষ্কার রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Only Satan Made Me Forget",
          "bn": "শয়তানই আমাকে ভুলিয়ে দিয়েছিল"
        },
        "p": [
          {
            "en": "The servant does not pass the lapse off lightly. He says none made me forget it but Satan, that I should mention it. At-Tabari works out the grammar: the clause that I should mention it is the object of the forgetting, so the sense is Satan made me forget to mention the fish. He notes that the reading of Ibn Masud sets the words in a slightly different order to the same effect. The confession is exact. The servant does not deny the failure; he traces it to its real source.",
            "bn": "খাদেম ভুলটাকে হালকা করে উড়িয়ে দেয় না। সে বলে: শয়তানই আমাকে ভুলিয়ে দিয়েছে, যে আমি এর কথা বলব। তাবারী ব্যাকরণটা খুলে দেখান: 'যে আমি এর কথা বলব', এই অংশটাই ভুলে যাওয়ার বিষয়; তাই অর্থ দাঁড়ায়, শয়তান আমাকে মাছের কথা বলতে ভুলিয়ে দিয়েছে। তিনি জানান, ইবন মাসউদের কিরাআতে শব্দগুলোর ক্রম একটু আলাদা, কিন্তু অর্থ একই। স্বীকারোক্তিটা একেবারে নিখুঁত। খাদেম ব্যর্থতা অস্বীকার করে না; তার আসল উৎসটা চিনিয়ে দেয়।"
          },
          {
            "en": "Al-Qurtubi frames the whole sentence as the servant's apology to Musa for not reporting the matter sooner. As-Sadi reads it plainly too: Satan was the cause of the forgetting, and so he is named. There is an adab here worth pausing on. To name Satan is not to shrug the failure onto someone else and walk away; it is to recognise the enemy who works precisely through distraction and delay. The servant owns the forgetting as his own and, in the same breath, marks where the heedlessness came from.",
            "bn": "কুরতুবীর মতে গোটা বাক্যটা খাদেমের মাফ চাওয়া: বিষয়টা আগেই জানায়নি বলে সে মূসার কাছে ওজর পেশ করছে। সাদীও সোজাভাবে পড়েন: ভুলের কারণ ছিল শয়তান, তাই তার নাম নেওয়া হলো। এখানে একটু থেমে দেখার মতো একটা আদব আছে। শয়তানের নাম নেওয়া মানে দোষটা অন্যের ঘাড়ে চাপিয়ে সরে পড়া নয়; এর মানে সেই শত্রুকে চিনে নেওয়া, যে কাজ করে ঠিক অন্যমনস্কতা আর গড়িমসির ভেতর দিয়ে। খাদেম ভুলটাকে নিজের বলেই মেনে নেয়, আর একই নিঃশ্বাসে দেখিয়ে দেয় গাফিলতিটা কোথা থেকে এসেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Many Readings of Wonder",
          "bn": "বিস্ময় নিয়ে নানা পাঠ"
        },
        "p": [
          {
            "en": "And it took its course into the sea, ajaban, amazingly. Al-Qurtubi lays out several ways to read the last word. It may still be the servant speaking, saying the fish took its path as a wonder to the people who heard of it. Or the report ends at it took its path in the sea, and a fresh exclamation follows, how amazing this whole affair is. Or the words are God's own telling, either of Musa's amazement or of the fish. The point of wonder, he adds, is that a dead and half-eaten fish had come alive.",
            "bn": "আর সে বিস্ময়করভাবে সমুদ্রে নিজের পথ করে নিল, আজাবান। শেষ শব্দটা কয়েকভাবে পড়া যায়, কুরতুবী তা দেখিয়ে দেন। হতে পারে এটাও খাদেমের কথা: মাছটি এমনভাবে পথ করে নিল যে যারা শুনবে তারা অবাক হবে। কিংবা খাদেমের কথা শেষ হয়েছে 'সে সমুদ্রে নিজের পথ করে নিল' পর্যন্ত, তারপর নতুন করে বিস্ময়: কী আশ্চর্য এই গোটা ব্যাপার! অথবা কথাগুলো আল্লাহর নিজের বর্ণনা, হয় মূসার বিস্ময়ের, নয়তো মাছের। তিনি যোগ করেন, বিস্ময়টা এখানেই যে মরা, অর্ধেক খাওয়া একটা মাছ প্রাণ ফিরে পেয়েছিল।"
          },
          {
            "en": "At-Tabari gathers the same sense from the early authorities. Mujahid says Musa marvelled at the trace of the fish in the sea and the eddies where it vanished. Ibn Abbas says the fish's passage through the water was, to Musa, a wonder. Ibn Zayd asks what could be stranger than a fish long eaten from, then brought alive. Across these reports the amazement is fixed on Musa (AS) and his companion, while the path itself is the fish's; the wonder is in the eye that watched, not only in the swimmer.",
            "bn": "তাবারী প্রথম যুগের আলেমদের কথা থেকে একই অর্থ জড়ো করেন। মুজাহিদ বলেন, সমুদ্রে মাছের রেখা আর যে ঘূর্ণিতে সে মিলিয়ে গেল, তা দেখে মূসা অবাক হয়েছিলেন। ইবন আব্বাস বলেন, পানির ভেতর দিয়ে মাছের চলে যাওয়া মূসার কাছে ছিল এক বিস্ময়। ইবন যায়দ প্রশ্ন করেন, যে মাছ থেকে এতদিন ধরে খাওয়া হলো, সেটা জীবিত হয়ে ওঠার চেয়ে আশ্চর্য আর কী হতে পারে? এসব বর্ণনায় বিস্ময়টা মূসা (আঃ) আর তাঁর সঙ্গীর, আর পথটা মাছের। অর্থাৎ বিস্ময় কেবল সাঁতরে যাওয়া মাছে নয়, যে চোখ তা দেখেছে তাতেও।"
          },
          {
            "en": "Al-Baghawi records both attributions without settling between them. The words may be the servant's amazement at the fish leaping into the sea, or they may be Musa's own, ajaban read as if to say I marvel greatly at this. The commentators do not force a single answer, and neither should we. Whose wonder the verse voices, the servant's or the prophet's, is left open, and holding it open is truer to the text than tidying it into one speaker. What both agree on is that the sight was extraordinary.",
            "bn": "বাগভী দুটো মতই উল্লেখ করেন, কোনোটার পক্ষে রায় দেন না। কথাগুলো হতে পারে মাছকে সমুদ্রে লাফিয়ে পড়তে দেখে খাদেমের বিস্ময়; আবার হতে পারে মূসার নিজের কথা, যেন তিনি বলছেন, এতে আমি ভীষণ অবাক হয়েছি। তাফসীরকারেরা একটিমাত্র জবাব চাপিয়ে দেন না, আমাদেরও দেওয়া উচিত নয়। আয়াত কার বিস্ময়ের কথা বলছে, খাদেমের না নবীর, প্রশ্নটা খোলা রাখা হয়েছে। একজন বক্তার ঘাড়ে চাপিয়ে গুছিয়ে ফেলার চেয়ে প্রশ্নটা খোলা রাখাই আয়াতের প্রতি বেশি বিশ্বস্ত থাকা। দুই মতই যে বিষয়ে একমত, তা হলো দৃশ্যটা ছিল অসাধারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tunnel and a Wonder",
          "bn": "সুড়ঙ্গ আর বিস্ময়"
        },
        "p": [
          {
            "en": "The two words for the fish's path, saraban in the earlier verse (18:61) and ajaban here, do not pull against each other. The Maarif al-Quran explains that a sarab is a tunnel bored through a mountain or under a city; the water did not close over the fish but stayed open, like a passage held apart. The hadith in al-Bukhari shows the very same thing, the flow of the water held back until it stood over the fish like an arch. One image describes the path, the other the astonishment of seeing it.",
            "bn": "মাছের পথ বোঝাতে দুটি শব্দ এসেছে: আগের আয়াতে সারাবান (১৮:৬১), আর এখানে আজাবান। দুটোর মধ্যে কোনো বিরোধ নেই। মাআরিফুল কুরআন বোঝায়, সারাব মানে পাহাড় ফুঁড়ে বা শহরের নিচ দিয়ে খোঁড়া সুড়ঙ্গ; পানি মাছের ওপর বুজে যায়নি, খোলা থেকে গিয়েছিল, যেন দুপাশে সরিয়ে রাখা একটা পথ। বুখারীর হাদিসেও ঠিক এটাই আছে: পানির স্রোত থামিয়ে রাখা হলো, শেষে মাছের ওপর তা খিলানের মতো দাঁড়িয়ে গেল। একটা শব্দ পথটার বর্ণনা দেয়, অন্যটা সেই পথ দেখার বিস্ময়ের।"
          },
          {
            "en": "An early report gathers both words in a single line: for the fish it was a tunnel, and for Musa (AS) and his servant a wonder. The single event wore two faces. On one side lay the plain path of a swimming thing through the water; on the other stood a sign, that a lifeless fish had returned to life at the exact place where the meeting had been promised. The tunnel and the wonder are not rival descriptions but the same moment seen from below the surface and from the shore above it.",
            "bn": "প্রথম যুগের এক বর্ণনা দুটি শব্দকে এক বাক্যেই মিলিয়ে দেয়: মাছের জন্য তা ছিল সুড়ঙ্গ, আর মূসা (আঃ) ও তাঁর খাদেমের জন্য বিস্ময়। একই ঘটনার দুটি দিক। একদিকে পানির ভেতর দিয়ে সাঁতরে যাওয়া এক প্রাণীর সাধারণ পথ; অন্যদিকে এক নিদর্শন: প্রাণহীন মাছ প্রাণ ফিরে পেল ঠিক সেই জায়গায়, যেখানে সাক্ষাতের ওয়াদা ছিল। সুড়ঙ্গ আর বিস্ময় তাই পরস্পরবিরোধী বর্ণনা নয়; একই মুহূর্ত, একবার পানির নিচ থেকে দেখা, আরেকবার ওপরের তীর থেকে।"
          },
          {
            "en": "The lesson sits in the timing. The sign came while the two rested, and they walked a day beyond it before hunger turned them back. What a person is sent to find can arrive at the very hour he is least watchful, and leave no mark he notices until much later. The servant's honesty is the way out of that: he named the lapse plainly, I forgot, and here is where and why, and only then could they retrace their steps. To go back to the place where attention failed is the first move of every return.",
            "bn": "শিক্ষাটা লুকিয়ে আছে সময়ের মধ্যে। নিশানাটা এসেছিল যখন দুজন বিশ্রাম নিচ্ছিলেন, আর তাঁরা সেটা পেরিয়ে এক দিন হেঁটে চলে গেলেন; তারপর ক্ষুধা তাঁদের ফিরিয়ে আনল। মানুষ যা খুঁজতে বেরিয়েছে, তা আসতে পারে ঠিক সেই মুহূর্তে, যখন সে সবচেয়ে অসতর্ক; আর অনেক পরে না হওয়া পর্যন্ত সে তা টেরই পায় না। এ থেকে বেরোনোর পথ খাদেমের সততা: সে ভুলটা সোজাসুজি স্বীকার করল, আমি ভুলে গিয়েছিলাম, এই হলো কোথায় আর কেন। তবেই তাঁরা পায়ের চিহ্ন ধরে ফিরে যেতে পারলেন। যেখানে মনোযোগ ছুটে গিয়েছিল, সেখানে ফিরে যাওয়াই প্রতিটি ফেরার প্রথম ধাপ।"
          }
        ]
      }
    ]
  },
  "18:68": {
    "sections": [
      {
        "h": {
          "en": "Two Sentences, One Warning",
          "bn": "দুই বাক্য, এক সতর্কতা"
        },
        "p": [
          {
            "en": "Al-Khiḍr answers Mūsā's request to follow him with two sentences that belong together. The first is a verdict: innaka lan tastaṭīʿa maʿiya ṣabrā — indeed, you will never be able to be patient with me. The second, our verse, gives its reason: wa-kayfa taṣbiru ʿalā mā lam tuḥiṭ bihi khubrā — and how can you be patient over what you do not encompass in knowledge? The forecast comes first, then the ground beneath it. Read together, they state a principle before a single deed is done.",
            "bn": "মূসা (আঃ) অনুসরণের অনুমতি চাইলে খিযির (আঃ) এমন দুই বাক্যে জবাব দেন যা একসঙ্গে বোঝা দরকার। প্রথমটি রায়: ইন্নাকা লান তাসতাতীআ মাঈয়া সাবরা, অর্থাৎ আপনি কিছুতেই আমার সাথে ধৈর্য ধরতে পারবেন না। দ্বিতীয়টি, আমাদের এই আয়াত, তার কারণ দেয়: ওয়া কাইফা তাসবিরু আলা মা লাম তুহিত বিহি খুবরা, যে বিষয়ে আপনার জ্ঞান পৌঁছায়নি তার উপর ধৈর্য ধরবেন কীভাবে? আগে ভবিষ্যদ্বাণী, তারপর তার নিচের ভিত্তি। একটি কাজও শুরু হওয়ার আগেই দুই বাক্য মিলে একটা নীতি বলে দেয়।"
          },
          {
            "en": "As-Saʿdī draws the principle out plainly. How, he asks in gloss, can you be patient over a matter whose inside and outside you have not encompassed, whose intent and whose outcome you do not know? Patience, on this reading, is not simply a strength of temper that some have and others lack. It is tied to knowledge. Where the reason for a thing stays hidden, the will to bear it has nothing to grip, and even the most resolved person will give way.",
            "bn": "সাদী নীতিটা খোলাসা করে দেন। ব্যাখ্যায় তিনি প্রশ্ন করেন, যে বিষয়ের ভেতর-বাহির আপনি পুরো জানেন না, যার উদ্দেশ্য আর পরিণতি আপনার অজানা, তার ওপর ধৈর্য ধরবেন কীভাবে? এই ব্যাখ্যায় ধৈর্য কেবল মেজাজের জোর নয়, যা কারও থাকে আর কারও থাকে না। ধৈর্য জ্ঞানের সঙ্গে বাঁধা। কোনো কিছুর কারণ যখন আড়ালে থাকে, তখন তা সয়ে যাওয়ার মতো কোনো অবলম্বন মন খুঁজে পায় না। তখন সবচেয়ে দৃঢ় মানুষটিও ভেঙে পড়ে।"
          },
          {
            "en": "Notice what al-Khiḍr does not say. He does not call Mūsā weak, nor doubt his sincerity. He names a condition. The gap is not in Mūsā's resolve but in his information, and a resolve set over missing information is a bridge with no far bank. This is why the warning lands as kindness rather than insult. Al-Khiḍr is telling his companion, in advance and to his face, exactly where the coming days are going to test him.",
            "bn": "খেয়াল করুন, খিযির (আঃ) কী বলেন না। তিনি মূসা (আঃ)-কে দুর্বল বলেন না, তাঁর আন্তরিকতা নিয়েও সন্দেহ করেন না। তিনি কেবল একটা অবস্থার কথা বলেন। ঘাটতিটা মূসা (আঃ)-এর সংকল্পে নয়, তাঁর জানায়। আর না-জানার ওপর দাঁড় করানো সংকল্প এমন সেতুর মতো, যার ওপারে কোনো পাড় নেই। তাই সতর্কবাণীটা অপমান হয়ে নয়, দয়া হয়ে পৌঁছায়। খিযির (আঃ) সঙ্গীকে আগেভাগেই, মুখের ওপর বলে দিচ্ছেন, সামনের দিনগুলো ঠিক কোথায় তাঁকে পরীক্ষায় ফেলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Khubr Means",
          "bn": "খুবর শব্দের মানে"
        },
        "p": [
          {
            "en": "The verse turns on two words. Khubran, al-Baghawī and aṭ-Ṭabarī both gloss simply as ʿilman, knowledge. But the verb paired with it is tuḥiṭ, from iḥāṭa, to encircle a thing completely, to surround it on every side. Mūsā is not told that he knows nothing; he is told he has not encompassed this. A person can know a great deal about an event and still stand outside it, holding an edge and not the whole. That outside knowledge is exactly what will not carry him through what is coming.",
            "bn": "আয়াতটি ঘোরে দুটি শব্দের উপর। খুবরা শব্দের অর্থ বাগাভী ও তাবারী দুজনেই সোজা করে দেন ইলমান, অর্থাৎ জ্ঞান। কিন্তু এর সঙ্গী ক্রিয়া তুহিত, এসেছে ইহাতা থেকে, যার মানে কোনো কিছুকে পুরোপুরি ঘিরে ফেলা, চারদিক থেকে ঘেরা। মূসা (আঃ)-কে বলা হয়নি যে তিনি কিছুই জানেন না। বলা হয়েছে, তিনি এটিকে ঘিরে ধরতে পারেননি। কোনো ঘটনা সম্পর্কে অনেক কিছু জেনেও একজন তার বাইরে দাঁড়িয়ে থাকতে পারে, প্রান্ত ধরে, পুরোটা নয়। সেই বাইরের জ্ঞানই সামনের ধকল পার করাতে পারবে না।"
          },
          {
            "en": "Al-Qurṭubī sharpens the sense. The khabīr, he says, is the one who knows the hidden dimensions of matters, what is drawn out of them only by close testing. Khubr, then, is not passing acquaintance with a thing's face but inner knowledge of its reality — the kind that comes from having gone into it. As-Saʿdī had listed the same layers: the inward and the outward of a matter, its purpose, and where it will end. Mūsā carried none of these for al-Khiḍr's acts, and knew that he did not.",
            "bn": "কুরতুবী মানেটা আরও ধারালো করেন। তিনি বলেন, খাবীর সেই ব্যক্তি যে বিষয়গুলোর গোপন দিকগুলো জানে, যা কেবল খুঁটিয়ে পরখ করলেই বেরিয়ে আসে। তাহলে খুবর মানে কোনো জিনিসের চেহারার সঙ্গে ভাসা-ভাসা পরিচয় নয়, বরং তার আসল রূপের ভেতরের জ্ঞান, যা ভেতরে ঢুকলেই মেলে। সাদীও একই স্তরগুলো সাজিয়েছিলেন: বিষয়ের ভেতর ও বাহির, তার উদ্দেশ্য, আর কোথায় গিয়ে শেষ হবে। খিযির (আঃ)-এর কাজের বেলায় এর একটিও মূসা (আঃ)-এর কাছে ছিল না, আর তা যে নেই সেটাও তিনি জানতেন।"
          },
          {
            "en": "The distinction is not between ignorance and knowledge but between two reaches of knowledge. Mūsā held the ẓāhir, the face a thing turns to the world; al-Khiḍr had been shown the bāṭin, the reason folded inside it. A judge who sees only the face can be perfectly right about the face and perfectly wrong about the thing. That is the exact predicament the verse names, and it is the plight of anyone who looks at a purpose whose hidden half has not been shown to them.",
            "bn": "পার্থক্যটা অজ্ঞতা আর জ্ঞানের মধ্যে নয়; জ্ঞানের দুই রকম নাগালের মধ্যে। মূসা (আঃ)-এর কাছে ছিল জাহির, অর্থাৎ বাইরে থেকে যা দেখা যায়। খিযির (আঃ)-কে দেখানো হয়েছিল বাতিন, ভেতরে লুকানো কারণটা। যে বিচারক কেবল বাইরের চেহারা দেখেন, তিনি সেই চেহারা নিয়ে পুরোপুরি সঠিক হয়েও আসল ব্যাপারে পুরোপুরি ভুল হতে পারেন। আয়াত ঠিক এই সংকটটাই ধরিয়ে দেয়। কোনো কাজের উদ্দেশ্যের লুকানো অর্ধেকটা যাকে দেখানো হয়নি, সে-ই এই সংকটে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Gifts of Knowing",
          "bn": "জানার দুই দান"
        },
        "p": [
          {
            "en": "The abridged tafsīr of Ibn Kathīr frames the whole meeting on this point. Al-Khiḍr, it says, had been given knowledge that Allah had not given Mūsā, just as Mūsā had been given knowledge that Allah had not given al-Khiḍr. The scene is not a lesser man standing before a greater one. It is two servants, each handed a portion the other was not, meeting where those portions would rub against each other. What looks to Mūsā like a wrong is, to al-Khiḍr, a thing he alone has been shown.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত তাফসীর গোটা সাক্ষাৎটাকে এই কথার ওপরই দাঁড় করায়। সেখানে বলা হয়েছে, খিযির (আঃ)-কে আল্লাহ এমন জ্ঞান দিয়েছিলেন যা মূসা (আঃ)-কে দেননি, আবার মূসা (আঃ)-কে এমন জ্ঞান দিয়েছিলেন যা খিযির (আঃ)-কে দেননি। এখানে ছোট কেউ বড় কারও সামনে দাঁড়িয়ে নেই। এ দুই বান্দার সাক্ষাৎ, যাঁদের প্রত্যেকের হাতে এমন এক ভাগ, যা অন্যজন পাননি; আর এখানে এসে দুই ভাগে ঠোকাঠুকি লাগবে। মূসা (আঃ)-এর চোখে যা অন্যায়, খিযির (আঃ)-এর কাছে তা এমন কিছু, যা কেবল তাঁকেই দেখানো হয়েছে।"
          },
          {
            "en": "This is how al-Khiḍr himself put it, in the long narration Ubayy ibn Kaʿb reported from the Prophet ﷺ, recorded by al-Bukhārī. When Mūsā reached him, al-Khiḍr said: \"O Mūsā, I have some of the knowledge of Allah which Allah has taught me and which you do not know, and you have some of the knowledge of Allah which Allah has taught you and which I do not know.\" Then Mūsā asked to follow, and he answered with the two verses. The report is in Ṣaḥīḥ al-Bukhārī, sound; we take from it only these words, which bear directly on this verse.",
            "bn": "খিযির (আঃ) নিজেই কথাটা এভাবে বলেছিলেন। উবাই ইবন কাব (রাঃ) নবী ﷺ থেকে যে দীর্ঘ বর্ণনা এনেছেন, আর বুখারী যা সংকলন করেছেন, তাতে আছে: মূসা (আঃ) তাঁর কাছে পৌঁছালে খিযির (আঃ) বললেন, ‘হে মূসা, আল্লাহর জ্ঞানের এমন কিছু আমার কাছে আছে, যা আল্লাহ আমাকে শিখিয়েছেন, আপনি তা জানেন না; আর আল্লাহর জ্ঞানের এমন কিছু আপনার কাছে আছে, যা আল্লাহ আপনাকে শিখিয়েছেন, আমি তা জানি না।’ এরপর মূসা (আঃ) সঙ্গে থাকার অনুমতি চাইলেন, আর খিযির (আঃ) ওই দুই আয়াত দিয়ে জবাব দিলেন। বর্ণনাটি সহীহ বুখারীর, তাই সহীহ। আমরা এখান থেকে শুধু এই কথাগুলো নিচ্ছি, কারণ এগুলো সরাসরি এই আয়াতের সঙ্গে জড়িত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Surface and the Cause",
          "bn": "বাইরের চেহারা, ভেতরের কারণ"
        },
        "p": [
          {
            "en": "Aṭ-Ṭabarī explains why the outward look will keep failing Mūsā. You judge, he has al-Khiḍr say, the rightness of the right-doer and the error of the wrong-doer by the outward that is before you, and by the reach of your own knowledge. But my acts fall without any outward proof, visible to your eye, of their rightness. The problem is not that Mūsā judges badly. He judges correctly by what he can see. The trouble is that what he can see is only the surface, and the surface here does not carry the reason.",
            "bn": "তাবারী বুঝিয়ে দেন কেন উপরের চেহারা মূসা (আঃ)-কে বারবার ধোঁকা দেবে। তিনি খিযির (আঃ)-এর মুখে বলান, আপনি সঠিক লোকের সঠিকতা আর ভুল লোকের ভুল বিচার করেন আপনার সামনের বাহ্যিক দিক দেখে, আর নিজের জ্ঞানের নাগাল দিয়ে। কিন্তু আমার কাজগুলো ঘটে এমনভাবে যে সেগুলোর সঠিকতার কোনো বাহ্যিক প্রমাণ আপনার চোখে ধরা পড়ে না। সমস্যাটা এই নয় যে মূসা (আঃ) খারাপ বিচার করেন। তিনি যা দেখতে পান তা দিয়ে সঠিক বিচারই করেন। মুশকিল হলো, তিনি যা দেখেন তা কেবল উপরের চেহারা, আর এখানে সেই চেহারা কারণটা বহন করে না।"
          },
          {
            "en": "And the reason lies out of reach in time. These acts, aṭ-Ṭabarī continues, begin for causes whose fruit comes later and not at once, and you have no knowledge of what will come of them, because it is unseen — and none encompasses the knowledge of the unseen. Here the two words of the verse close together: what Mūsā has not encompassed is precisely the hidden end of a present act. As-Saʿdī had said the same in fewer words: he does not know the matter's intent, nor where it will land.",
            "bn": "তার ওপর কারণটা সময়েরও নাগালের বাইরে। তাবারী বলে চলেন, এই কাজগুলো এমন কারণে শুরু হয়, যার ফল আসে পরে, সঙ্গে সঙ্গে নয়; আর সেগুলো থেকে কী হবে, আপনি জানেন না, কারণ তা গায়েব। আর গায়েবের জ্ঞান কেউ ঘিরে ধরতে পারে না। এখানে এসে আয়াতের দুই শব্দ এক হয়ে যায়: মূসা (আঃ) যা ঘিরে ধরতে পারেননি, তা হলো বর্তমান কাজের লুকানো পরিণতি। সাদী এ কথাই বলেছিলেন আরও অল্প কথায়: তিনি বিষয়ের উদ্দেশ্য জানেন না, শেষ পর্যন্ত তা কোথায় গিয়ে দাঁড়াবে তাও জানেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Silence Was Not Open",
          "bn": "চুপ থাকার পথ কেন ছিল না"
        },
        "p": [
          {
            "en": "Al-Qurṭubī adds a reason that runs the other way, and it matters. Prophets, he says, do not acquiesce to a thing that appears wrong, nor is it open to them to stay silent before it; you cannot, he has al-Khiḍr mean, hold your tongue in your usual way and by your usual judgment. So Mūsā's coming objection will not be a failure of composure. It will be the outward law itself, alive in a prophet, refusing to watch what looks like a wrong and say nothing. The patience breaks on a virtue, not a vice.",
            "bn": "কুরতুবী উল্টো দিক থেকে আরেকটা কারণ যোগ করেন, আর সেটা গুরুত্বপূর্ণ। তিনি বলেন, অন্যায় মনে হয় এমন কিছু নবীরা মেনে নেন না, তার সামনে চুপ থাকার সুযোগও তাঁদের নেই। খিযির (আঃ)-এর কথার মানে: আপনার চিরাচরিত অভ্যাস আর বিচারবোধ নিয়ে আপনি মুখ বন্ধ রাখতে পারবেন না। তাই মূসা (আঃ) সামনে যে আপত্তি তুলবেন, তা ধৈর্য হারানো নয়। তা হবে স্বয়ং বাহ্যিক শরিয়তের আওয়াজ, যা এক নবীর ভেতরে জীবন্ত, আর অন্যায়ের মতো দেখায় এমন কিছু দেখে চুপ থাকতে রাজি নয়। ধৈর্যটা ভাঙে একটা গুণের কারণে, কোনো দোষের কারণে নয়।"
          },
          {
            "en": "Maʿārif al-Qurʾān reads it the same way. The objections Mūsā would raise, it says, were triggered by the dictates of his mission as a prophet, whose charge is the outward law. It notes that to promise patience over what appears contrary to the sacred law would not normally be open to any scholar of the religion. Mūsā could give that promise only because Allah Himself had sent him to learn here, trusting that nothing truly counter to the law was afoot, even where he could not yet see how it was so.",
            "bn": "মাআরিফুল কুরআনের ব্যাখ্যাও একই। সেখানে বলা হয়েছে, মূসা (আঃ) যেসব আপত্তি তুলতেন, তার পেছনে ছিল নবী হিসেবে তাঁর দায়িত্বের দাবি, আর সেই দায়িত্ব হলো বাহ্যিক শরিয়ত। মাআরিফ এও বলে, শরিয়তবিরোধী মনে হয় এমন কিছুর ব্যাপারে ধৈর্য ধরার ওয়াদা দেওয়া সাধারণত দ্বীনের কোনো আলিমের জন্য জায়েজ নয়। মূসা (আঃ) সেই ওয়াদা দিতে পেরেছিলেন কেবল এজন্য যে আল্লাহ নিজেই তাঁকে এখানে শিখতে পাঠিয়েছিলেন। তাই তাঁর ভরসা ছিল, সত্যিকার শরিয়তবিরোধী কিছু এখানে ঘটছে না, যদিও কীভাবে, তা তখনো তিনি বুঝে উঠতে পারেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Law and the Hidden Errand",
          "bn": "শরিয়ত আর গোপন কাজ"
        },
        "p": [
          {
            "en": "What, then, were the two knowledges? Maʿārif al-Qurʾān quotes Abū Ḥayyān's al-Baḥr al-Muḥīṭ: the majority hold that al-Khiḍr's knowledge was a knowing of inner realities disclosed to him, while Mūsā's knowledge was of the rulings and verdicts that judge by the apparent. One knowledge reads the visible act against the fixed law; the other was shown the hidden errand a particular act was carrying. Both, the tafsīr insists, came from Allah alone — which is why their clash is only apparent, and not a real contradiction in what He teaches.",
            "bn": "তাহলে সেই দুই জ্ঞান কী ছিল? মাআরিফুল কুরআন আবু হাইয়ানের আল-বাহরুল মুহীত থেকে উদ্ধৃত করে: অধিকাংশ আলিমের মত, খিযির (আঃ)-এর জ্ঞান ছিল তাঁর সামনে খুলে দেওয়া ভেতরের বাস্তবতার জ্ঞান, আর মূসা (আঃ)-এর জ্ঞান ছিল বিধান ও ফয়সালার জ্ঞান, যা বাহ্যিক অবস্থা দেখে বিচার করে। এক জ্ঞান চোখে দেখা কাজকে মাপে অটল শরিয়তের মাপকাঠিতে; অন্য জ্ঞানের অধিকারীকে দেখানো হয়েছিল, নির্দিষ্ট একটি কাজের ভেতরে কোন গোপন উদ্দেশ্য লুকিয়ে আছে। তাফসীর জোর দিয়ে বলে, দুটোই এসেছে একমাত্র আল্লাহর কাছ থেকে। তাই এদের সংঘাত কেবল বাইরে থেকে দেখা সংঘাত; তিনি যা শেখান, তাতে সত্যিকারের কোনো বিরোধ নেই।"
          },
          {
            "en": "Qāḍī Thanāʾullāh, in Tafsīr Maẓharī, draws the line the tafsīr found most convincing. Some of what happens belongs not to the law given for people but to takwīn, the carrying out of Allah's decree in His creation — that this one be spared, that one taken. A rare servant may be appointed to such an errand, and a single act within it exempted, for him, from the general ruling. The scholars of the outward law, not shown the exemption, are right to keep calling the act unlawful. The two verdicts stand at different levels and do not meet.",
            "bn": "কাজি সানাউল্লাহ তাফসীরে মাযহারীতে যে সীমারেখা টানেন, তাফসীরটির কাছে সেটাই সবচেয়ে যুক্তিযুক্ত মনে হয়েছে। যা কিছু ঘটে, তার কিছু মানুষের জন্য দেওয়া শরিয়তের অংশ নয়, বরং তাকভীনের অংশ, অর্থাৎ সৃষ্টিজগতে আল্লাহর ফয়সালা কার্যকর হওয়া: এ বেঁচে যাক, ওকে তুলে নেওয়া হোক। বিরল কোনো বান্দাকে এমন কাজে নিযুক্ত করা হতে পারে, আর সেই কাজের ভেতরের কোনো একটি আমল কেবল তার জন্য সাধারণ বিধানের বাইরে রাখা হতে পারে। বাহ্যিক শরিয়তের আলিমদের এই ছাড় দেখানো হয়নি; তাই কাজটিকে তাঁরা নাজায়েজ বলে গেলে ঠিকই করেন। দুই রায় দুই আলাদা স্তরে দাঁড়িয়ে, একটি অন্যটির সঙ্গে সংঘাতে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Door That Closed",
          "bn": "যে দরজা বন্ধ হয়ে গেল"
        },
        "p": [
          {
            "en": "The tafsīr is careful to bolt a door here, and the care is deliberate. Because the exemption al-Khiḍr acted under could come only through revelation given to a prophet, Maʿārif al-Qurʾān warns that no later person may reason from his story to loosen the law. To take some non-prophet's inspiration or vision, set it beside al-Khiḍr's example, and on that basis call an unlawful thing lawful is, in the tafsīr's blunt words, a rebellion against the religion. The story explains a unique case; it licenses nothing for anyone who comes after.",
            "bn": "তাফসীরটি এখানে যত্ন করে একটা দরজা বন্ধ করে দেয়, আর এই যত্ন ইচ্ছাকৃত। খিযির (আঃ) যে ছাড়ের অধীনে কাজ করেছিলেন তা আসতে পারত কেবল নবীকে দেওয়া ওহির মধ্য দিয়ে। তাই মাআরিফুল কুরআন সতর্ক করে, পরবর্তী কোনো মানুষ যেন তাঁর কাহিনি থেকে যুক্তি টেনে শরিয়তকে ঢিলা না করে। কোনো অ-নবীর ইলহাম বা কাশফ নিয়ে তা খিযির (আঃ)-এর দৃষ্টান্তের পাশে রেখে সেই ভিত্তিতে নাজায়েজ জিনিসকে জায়েজ বলা, তাফসীরের সোজা কথায়, দ্বীনের বিরুদ্ধে বিদ্রোহ। কাহিনি এক ব্যতিক্রমী ঘটনা বোঝায়। পরে আসা কারও জন্য এটি কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "Maʿārif grounds the warning in an exchange it reports from Ibn Abī Shayba. Najda al-Ḥarūrī wrote to Ibn ʿAbbās asking how al-Khiḍr could kill a boy when the Prophet ﷺ forbade killing children. Ibn ʿAbbās answered that if Najda had received the very knowledge al-Khiḍr received, the killing would have become lawful for him too — but that knowledge came only through a revelation given to a prophet, and no prophet comes after Muḥammad ﷺ. The door al-Khiḍr walked through was shut behind him, and this is the tafsīr's own reading of who may invoke him and who may not.",
            "bn": "মাআরিফ এই সতর্কবাণীর ভিত্তি হিসেবে ইবন আবি শাইবা থেকে বর্ণিত একটি চিঠি-চালাচালির কথা আনে। নাজদা আল-হারূরী ইবন আব্বাস (রাঃ)-কে লিখে জানতে চান, নবী ﷺ যখন শিশু হত্যা নিষেধ করেছেন, তখন খিযির (আঃ) কীভাবে এক বালককে হত্যা করলেন? ইবন আব্বাস (রাঃ) জবাব দেন, খিযির (আঃ) যে জ্ঞান পেয়েছিলেন, ঠিক সেই জ্ঞান যদি নাজদাও পেত, তবে হত্যাটা তার জন্যও জায়েজ হয়ে যেত। কিন্তু সেই জ্ঞান আসত কেবল নবীকে দেওয়া ওহির মাধ্যমে, আর মুহাম্মদ ﷺ-এর পরে আর কোনো নবী আসবেন না। খিযির (আঃ) যে দরজা দিয়ে গেছেন, তা তাঁর পেছনে বন্ধ হয়ে গেছে। কে খিযির (আঃ)-এর দৃষ্টান্ত দলিল হিসেবে টানতে পারে আর কে পারে না, এ বিষয়ে এটাই তাফসীরের নিজের ব্যাখ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "Patient Over the Unseen",
          "bn": "গায়েবের সামনে ধৈর্য"
        },
        "p": [
          {
            "en": "Set the prophets aside for a moment and the principle is a mirror. Almost everything that tries a person has this shape: an event whose surface we can read and whose end is sealed from us. The illness, the closed door, the loss that seems senseless — we meet each the way Mūsā met al-Khiḍr's first act, judging by the only thing shown us and finding it wrong. Our objection, like his, is honest and even principled. It is simply outrun by a knowledge we were not given.",
            "bn": "নবীদের কথা এক মুহূর্তের জন্য সরিয়ে রাখুন, তখন দেখবেন নীতিটা আমাদেরই আয়না। মানুষকে যা কিছু পরীক্ষায় ফেলে, তার প্রায় সবকিছুর গড়ন এমন: ঘটনার বাইরের চেহারাটা আমরা পড়তে পারি, কিন্তু তার শেষটা আমাদের কাছে বন্ধ। অসুখ, বন্ধ হয়ে যাওয়া দরজা, অর্থহীন মনে হওয়া কোনো ক্ষতি; এসবের মুখোমুখি আমরা হই ঠিক যেভাবে মূসা (আঃ) খিযির (আঃ)-এর প্রথম কাজের মুখোমুখি হয়েছিলেন। যা দেখানো হয়েছে কেবল তা দিয়েই বিচার করি, আর তা অন্যায় মনে হয়। আমাদের আপত্তিও তাঁর মতোই সৎ, এমনকি নীতির ওপর দাঁড়ানো। শুধু এমন এক জ্ঞান তাকে ছাড়িয়ে যায়, যা আমাদের দেওয়া হয়নি।"
          },
          {
            "en": "What the verse asks is not that we pretend to see the reason, but that we grant it is there, held in a knowledge fuller than our own, and wait for it. Ibn Kathīr says al-Khiḍr knew the wisdom and the hidden benefit that Mūsā did not yet know. That is the whole distance patience is asked to cross: the gap between the surface we hold and the reality we do not. To bear that gap without demanding to close it first is where patience and trust become a single act.",
            "bn": "আয়াত চায় না যে আমরা কারণটা দেখতে পাওয়ার ভান করি। আয়াত চায়, আমরা মেনে নিই যে কারণটা আছে, আমাদের চেয়ে পূর্ণ এক জ্ঞানের কাছে রাখা আছে, আর তার জন্য অপেক্ষা করি। ইবন কাসীর বলেন, খিযির (আঃ) সেই হিকমত আর গোপন কল্যাণ জানতেন, যা মূসা (আঃ) তখনো জানতেন না। ধৈর্যকে ঠিক এই দূরত্বটুকুই পার হতে হয়: আমাদের হাতে থাকা বাইরের চেহারা আর হাতে না থাকা আসল বাস্তবতার মাঝের ফাঁক। আগে ফাঁকটা বুজিয়ে দেওয়ার দাবি না তুলে তা সয়ে যাওয়া, এখানেই ধৈর্য আর ভরসা এক হয়ে যায়।"
          },
          {
            "en": "None of this makes the waiting easy, and the verse does not pretend that it does; it opens with a question, not a command. But it moves the weight. The thing to settle is no longer whether I can explain what I am carrying, but whether I trust the Lord who assigned it. Patience, on the verse's own terms, is not the denial of my not-knowing. It is the decision to keep walking while the reason stays out of sight, on the strength of who holds it.",
            "bn": "এতে অপেক্ষা সহজ হয়ে যায় না, আয়াতও সহজ হওয়ার ভান করে না; আয়াত শুরুই হয় প্রশ্ন দিয়ে, হুকুম দিয়ে নয়। কিন্তু আয়াত ভারের জায়গাটা বদলে দেয়। প্রশ্ন আর এটা থাকে না যে আমি যা বইছি, তার ব্যাখ্যা দিতে পারি কি না; প্রশ্ন হয়, যে রব এই বোঝা দিয়েছেন, তাঁর ওপর ভরসা রাখি কি না। আয়াতের নিজের কথায়, ধৈর্য মানে আমার না-জানাকে অস্বীকার করা নয়। ধৈর্য মানে কারণটা চোখের আড়ালে থাকতেও হেঁটে চলার সিদ্ধান্ত, কারণ জানি সেই কারণ কার কাছে আছে।"
          }
        ]
      }
    ]
  },
  "18:69": {
    "sections": [
      {
        "h": {
          "en": "Ten Words at the Threshold",
          "bn": "যাত্রার মুখে দশটি শব্দ"
        },
        "p": [
          {
            "en": "Qala satajiduni in sha' Allahu sabiran wa la a'si laka amra: he said, you will find me, if Allah wills, patient, and I will not disobey you in any command. In the Arabic it is ten words, and it is the whole of Musa's (AS) answer to the double warning al-Khidr had just given him in 18:67 and 18:68: you will never manage patience with me, and how could you, over what your knowledge does not encompass? Musa does not dispute the forecast. He answers it with a promise in two parts.",
            "bn": "কালা সাতাজিদুনী ইন শা-আল্লাহু সাবিরান ওয়া লা আ'সী লাকা আমরা: তিনি বললেন, আল্লাহ চাইলে আপনি আমাকে ধৈর্যশীল পাবেন, আর আমি আপনার কোনো নির্দেশ অমান্য করব না। আরবিতে মাত্র দশটি শব্দ। ১৮:৬৭ ও ১৮:৬৮ আয়াতে খিযির দুই দফা সতর্ক করেছিলেন: আমার সঙ্গে আপনি কিছুতেই ধৈর্য রাখতে পারবেন না, আর যে বিষয় আপনার জ্ঞানের আয়ত্তে নেই, তাতে ধৈর্য রাখবেনই বা কীভাবে? মূসা (আঃ)-এর পুরো জবাব এই দশটি শব্দ। ভবিষ্যদ্বাণী নিয়ে তিনি তর্কে যাননি। জবাব দিয়েছেন দুই অংশের এক ওয়াদায়।"
          },
          {
            "en": "Al-Qurtubi glosses each part in a single phrase. The first means: I will be patient by the will of Allah. The second means: I have bound myself to obey you. The Muyassar joins them in a single plain sentence: you will find me patient over what I see from you, and I will not go against any command you give me. Set between al-Khidr's warning and the condition he lays down in 18:70, the verse is the answer on which the whole journey opens.",
            "bn": "কুরতুবী দুই অংশের প্রতিটি ব্যাখ্যা করেন এক বাক্যে। প্রথমটির মানে: আল্লাহর ইচ্ছায় আমি ধৈর্য ধরব। দ্বিতীয়টির মানে: আপনার আনুগত্য আমি নিজের উপর বাধ্যতামূলক করে নিয়েছি। মুয়াসসার দুটোকে জুড়ে দেয় সাদামাটা এক বাক্যে: আপনার কাছ থেকে যা দেখব তাতে আমাকে ধৈর্যশীল পাবেন, আর আপনি যে নির্দেশ দেবেন তার বিরুদ্ধে যাব না। একদিকে খিযিরের সতর্কবাণী, অন্যদিকে ১৮:৭০ আয়াতে তাঁর বেঁধে দেওয়া শর্ত। মাঝখানের এই জবাবের উপর দাঁড়িয়েই পুরো যাত্রা শুরু হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bearing What Looks Wrong",
          "bn": "ভুল মনে হলেও সয়ে যাওয়া"
        },
        "p": [
          {
            "en": "At-Tabari's gloss makes the promise heavier than it first sounds. You will find me patient, he has Musa mean, over what I see from you, even if it is contrary to what I hold to be right. And I will not disobey you: I will stop at what you command me, even if it does not agree with my own wish. On this reading Musa is not promising to agree with al-Khidr. He is promising, in advance, to bear what his own judgement may reject, and to hold back where his inclination pulls.",
            "bn": "তাবারীর ব্যাখ্যায় ওয়াদাটা প্রথম শোনার চেয়ে অনেক ভারী হয়ে ওঠে। তাঁর মতে মূসার কথার অর্থ: আপনার কাছ থেকে যা দেখব, তা আমার কাছে সঠিক মনে হওয়া বিষয়ের বিপরীত হলেও আমাকে ধৈর্যশীল পাবেন। আর অমান্য করব না মানে: আপনি যা বলবেন, তা আমার মনের চাওয়ার সঙ্গে না মিললেও সেখানেই থেমে যাব। এ ব্যাখ্যায় মূসা খিযিরের সঙ্গে একমত হওয়ার কথা দিচ্ছেন না। কথা দিচ্ছেন, নিজের বিচারবুদ্ধি যা মেনে নেবে না তাও সইবেন, আর মন যেদিকে টানে সেখানে নিজেকে সামলাবেন।"
          },
          {
            "en": "Ibn Kathir reads the two clauses the same way and adds what followed. You will find me patient, with whatever I see of your affairs; and I will not disobey you means, I will not go against you in anything. At that point, he says, al-Khidr set a condition. In his ordering the promise draws the condition out. Musa offered obedience in general terms, and al-Khidr named the one form it would have to take on this road: ask me about nothing until I speak of it first (18:70).",
            "bn": "ইবন কাসীরও দুই অংশ একইভাবে পড়েন, আর জুড়ে দেন পরে কী হলো। আপনার যেকোনো কাজ দেখে আমাকে ধৈর্যশীল পাবেন। আর অমান্য করব না মানে, কোনো কিছুতেই আপনার বিরোধিতা করব না। তিনি বলেন, ঠিক তখনই খিযির শর্ত জুড়ে দিলেন। তাঁর সাজানো ক্রমে ওয়াদাটাই শর্তকে টেনে আনে। মূসা আনুগত্যের কথা দিয়েছিলেন সাধারণভাবে। খিযির বলে দিলেন এই পথে সেই আনুগত্য কোন রূপ নেবে: আমি নিজে না বলা পর্যন্ত আমাকে কিছু জিজ্ঞেস করবেন না (১৮:৭০)।"
          },
          {
            "en": "Two kinds of patience meet in these glosses. One is the patience everyone knows: bearing loss, pain or delay. The other is rarer, patience with what one's own conscience reads as wrong. At-Tabari's wording puts Musa's promise in the second kind, and the reflection on 18:68 has already shown why that would weigh on a prophet sent with the law. What this verse adds is where the exception stands. In sha' Allah is attached to exactly the patience that would cost him most.",
            "bn": "এই ব্যাখ্যাগুলোতে দুই রকম ধৈর্য মুখোমুখি হয়। এক রকম ধৈর্য সবার চেনা: ক্ষতি, কষ্ট বা দেরি সয়ে যাওয়া। অন্যটা বিরল। নিজের বিবেক যাকে অন্যায় বলে পড়ছে, তার সামনে ধৈর্য রাখা। তাবারীর ভাষায় মূসার ওয়াদা এই দ্বিতীয় রকমের। শরীয়ত নিয়ে প্রেরিত একজন নবীর উপর তা কেন এত ভারী, ১৮:৬৮ আয়াতের আলোচনায় তা আগেই এসেছে। এ আয়াত যোগ করে ইনশাআল্লাহর অবস্থান। যে ধৈর্যের দাম তাঁকে সবচেয়ে বেশি দিতে হবে, ঠিক তার সঙ্গেই কথাটা জোড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reply in the Prophet's Telling",
          "bn": "নবী ﷺ-এর বর্ণনায় এই জবাব"
        },
        "p": [
          {
            "en": "The Prophet ﷺ narrated this meeting himself, and the verse's words sit inside his telling. In Sahih al-Bukhari (122), Ubayy ibn Ka'b reports it: after al-Khidr's warning, and his words about the two shares of knowledge quoted under 18:68, Musa answers, \"Allah willing, you will find me patient and I will disobey no order of yours.\" The narration moves straight on: \"So both of them set out walking along the seashore, as they did not have a boat.\" Al-Bukhari placed it in his Sahih.",
            "bn": "এই সাক্ষাতের কাহিনি নবী ﷺ নিজে বর্ণনা করেছেন, আর আয়াতের কথাগুলো তাঁর বর্ণনার ভেতরেই আছে। সহীহ বুখারীতে (১২২) উবাই ইবন কা'ব (রাঃ) এটি বর্ণনা করেন। খিযিরের সতর্কবাণী আর দুই রকম জ্ঞানের ভাগ নিয়ে তাঁর কথার পর (যা ১৮:৬৮ আয়াতের আলোচনায় উদ্ধৃত), মূসা জবাব দেন: \"আল্লাহ চাইলে আপনি আমাকে ধৈর্যশীল পাবেন, আর আমি আপনার কোনো নির্দেশ অমান্য করব না।\" বর্ণনা তারপর সোজা এগিয়ে যায়: \"তারপর দুজনে সাগরের তীর ধরে হাঁটতে লাগলেন, কারণ তাঁদের কোনো নৌকা ছিল না।\" বুখারী এটি তাঁর সহীহ গ্রন্থে রেখেছেন।"
          },
          {
            "en": "The same collection carries the story again in its chapter on this surah (4725), and there al-Khidr's condition of 18:70 comes between the promise and the walk along the shore, as it does in the Qur'an. Beyond these tellings of the whole story, none of the fetched commentaries attaches a hadith to this verse's words in particular. The narration's later lines, that Musa's first objection was forgetfulness and the Prophet's ﷺ wish that he had been more patient, belong to 18:74 and 18:77.",
            "bn": "একই সংকলনে এই সূরার অধ্যায়ে (৪৭২৫) কাহিনিটি আবার এসেছে। সেখানে ওয়াদা আর তীর ধরে হাঁটার মাঝখানে আসে ১৮:৭০ আয়াতে খিযিরের শর্ত, কুরআনে যেমন আছে। পুরো কাহিনির এই বর্ণনাগুলো ছাড়া সংগৃহীত তাফসীরগুলোর কোনোটিই বিশেষভাবে এ আয়াতের কথার সঙ্গে কোনো হাদীস যুক্ত করেনি। বর্ণনার পরের অংশ, অর্থাৎ মূসার প্রথম আপত্তি ছিল ভুলে যাওয়া, আর নবী ﷺ-এর আকাঙ্ক্ষা যে তিনি যদি আরও ধৈর্য ধরতেন, তার আলোচনা ১৮:৭৪ ও ১৮:৭৭ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far the Exception Reaches",
          "bn": "ইনশাআল্লাহ কতদূর ছড়ায়"
        },
        "p": [
          {
            "en": "In sha' Allah stands after the first clause, between you will find me and patient. Does it also govern the second, and I will not disobey you? Al-Qurtubi records that this was disputed. One view says it does, and compares 33:35: wa-dh-dhakirina-llaha kathiran wa-dh-dhakirat, the men who remember Allah much and the women who remember. There the object, Allah much, is said once and serves both. So here, on this view, the one exception said once stands over both halves of the promise.",
            "bn": "ইন শা-আল্লাহ বসেছে প্রথম অংশের ভেতরে, আপনি আমাকে পাবেন আর ধৈর্যশীল, এ দুয়ের মাঝখানে। দ্বিতীয় অংশ, আমি আপনার কোনো নির্দেশ অমান্য করব না, সেটাও কি এর আওতায়? কুরতুবী জানান, এ নিয়ে মতভেদ আছে। একটা মত বলে, হ্যাঁ, আওতায় আছে। তুলনা হিসেবে আনা হয় ৩৩:৩৫: ওয়াযযাকিরীনাল্লাহা কাসীরান ওয়াযযাকিরাত, আল্লাহকে বেশি বেশি স্মরণকারী পুরুষ ও স্মরণকারী নারী। সেখানে আল্লাহকে বেশি বেশি কথাটা একবারই এসেছে, কিন্তু দুই দিকেই খাটে। এই মতে এখানেও একবার বলা ইনশাআল্লাহ ওয়াদার দুই অংশেই খাটে।"
          },
          {
            "en": "The other view, as al-Qurtubi relays it, says he made the exception in patience, and was patient; he did not make it in I will not disobey you, and so he objected and asked. On this reading the questions that follow on the ship, at the boy and at the wall fall under the clause he left without an exception, not under the clause he tied to Allah's will. Al-Qurtubi sets the two views side by side, and the second needs explaining, which is where he turns next.",
            "bn": "কুরতুবীর বর্ণনায় অন্য মতটি বলে: তিনি ধৈর্যের বেলায় ইনশাআল্লাহ বলেছিলেন, আর ধৈর্য ধরেছিলেনও। অমান্য করব না, এ কথার বেলায় ইনশাআল্লাহ বলেননি, তাই আপত্তি তুলেছেন, প্রশ্ন করেছেন। এ ব্যাখ্যায় নৌকায়, বালকের সামনে আর দেয়ালের পাশে পরের প্রশ্নগুলো পড়ে সেই অংশে, যেখানে কোনো ইনশাআল্লাহ ছিল না। আল্লাহর ইচ্ছার সঙ্গে বাঁধা অংশে নয়। কুরতুবী দুই মত পাশাপাশি রাখেন। দ্বিতীয় মতের পেছনের যুক্তিটা ব্যাখ্যা দাবি করে, আর তিনি এরপর সেদিকেই যান।"
          }
        ]
      },
      {
        "h": {
          "en": "Resolve Now, Patience Ahead",
          "bn": "আজকের সংকল্প, কালকের ধৈর্য"
        },
        "p": [
          {
            "en": "Why would anyone attach the exception to one promise and not the other? Al-Qurtubi gives the answer of those he calls our scholars. Patience is a matter of the future, and a person does not know what his state will be when it comes. Not disobeying, by contrast, is something resolved upon and present now. To add an exception to it would undercut the resolve itself, as though one said, I am determined, unless I am not. The first promise looks ahead; the second is made in the present.",
            "bn": "একটি অঙ্গীকারে ইনশাআল্লাহ জুড়ে অন্যটিতে না জোড়ার কারণ কী? কুরতুবী যাঁদের বলেন আমাদের আলিমগণ, তাঁদের জবাব আনেন। ধৈর্য ভবিষ্যতের বিষয়। সময় এলে মানুষের অবস্থা কেমন হবে, সে জানে না। অমান্য না করার ব্যাপারটা আলাদা। এর সংকল্প এখনই করা হয়ে গেছে, এখনই হাজির। এতে ইনশাআল্লাহ জুড়ে দিলে সংকল্পটাই নড়বড়ে হয়ে যায়, যেন কেউ বলছে, আমি দৃঢ়প্রতিজ্ঞ, যদি না হই। প্রথম অঙ্গীকার সামনের দিকে তাকিয়ে, দ্বিতীয়টি বর্তমানে দাঁড়িয়ে।"
          },
          {
            "en": "He then offers a second way to tell the two apart. Patience is not something we acquire by our own doing, whereas committing disobedience and leaving it are both within what we acquire. One reason turns on time, the other on what lies in a person's power, and he closes, Allah knows best. Neither reason settles the first disagreement. Both are offered for the second view, and the first, that one exception covers both clauses as in 33:35, stands beside it in his commentary unrefuted.",
            "bn": "এরপর দুটোকে আলাদা করার আরেকটা পথ তিনি দেখান। ধৈর্য এমন কিছু নয় যা আমরা নিজেদের চেষ্টায় অর্জন করি। কিন্তু নাফরমানি করা বা তা ছেড়ে দেওয়া, দুটোই আমাদের অর্জনের আওতায়। একটি যুক্তি দাঁড়িয়ে আছে সময়ের উপর, অন্যটি মানুষের সাধ্যের উপর। শেষে তিনি বলেন, আল্লাহই ভালো জানেন। কোনো যুক্তিই প্রথম মতভেদের মীমাংসা করে না। দুটোই দ্বিতীয় মতের পক্ষে আনা। আর প্রথম মত, অর্থাৎ ৩৩:৩৫ আয়াতের মতো একবারের ইনশাআল্লাহ দুই অংশেই খাটে, তাঁর তাফসীরে খণ্ডন ছাড়াই পাশে দাঁড়িয়ে থাকে।"
          },
          {
            "en": "Without choosing between the views, a reader can still keep the distinction al-Qurtubi draws. Some things are in reach today: a decision not to disobey, not to cheat, not to walk away. Others come as states we cannot order up in advance, like composure on the day a shock arrives. Whatever view a reader takes of the exception, these are not alike. A decision can be made now and held firmly; a state can only be hoped for, and asked of Allah, who gives it when the day comes.",
            "bn": "কোন মত ঠিক, তা না বেছেও কুরতুবীর টানা পার্থক্যটা পাঠক মনে রাখতে পারেন। কিছু জিনিস আজই হাতের নাগালে: নাফরমানি না করার, প্রতারণা না করার, পালিয়ে না যাওয়ার সিদ্ধান্ত। আর কিছু জিনিস আসে এমন অবস্থা হয়ে, যা আগে থেকে হুকুম দিয়ে আনা যায় না। যেমন আঘাত আসার দিনে মনের স্থিরতা। ইনশাআল্লাহর আওতা নিয়ে যে মতই হোক, দুটো এক জিনিস নয়। সিদ্ধান্ত এখনই নেওয়া যায়, শক্ত করে ধরে রাখা যায়। অবস্থার জন্য কেবল আশা করা যায়, আর আল্লাহর কাছে চাওয়া যায়। সেদিন এলে তিনিই তা দান করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Vouching for Himself",
          "bn": "নিজের জিম্মাদার না হওয়া"
        },
        "p": [
          {
            "en": "Al-Baghawi gives the reason for the exception in one line: he made it because he did not trust himself with patience. That is no confession of weak sincerity. It is a man who has just been told twice what lies ahead declining to vouch for a state he has not yet met. The surah had already taught the same courtesy to the Prophet ﷺ in 18:23 and 18:24: never say of anything, I will do that tomorrow, without adding, if Allah wills. Musa's (AS) answer shows that teaching on a prophet's lips.",
            "bn": "বাগাভী ইনশাআল্লাহ বলার কারণ জানান এক বাক্যে: তিনি নিজের ধৈর্যের উপর ভরসা পাননি, তাই বলেছেন। এটা আন্তরিকতার দুর্বলতার স্বীকারোক্তি নয়। সামনে কী আছে, তা একজন মানুষকে মাত্র দুবার শোনানো হয়েছে। যে অবস্থার মুখোমুখি তিনি এখনো হননি, তার জিম্মাদারি নিতে তিনি রাজি নন। এই সূরা আগেই ১৮:২৩ ও ১৮:২৪ আয়াতে নবী ﷺ-কে একই আদব শিখিয়েছে: কোনো কাজ সম্পর্কে কখনো বলবেন না, আমি কাল এটা করব, ইনশাআল্লাহ না বলে। মূসা (আঃ)-এর জবাবে সেই শিক্ষাই দেখা যায় এক নবীর মুখে।"
          },
          {
            "en": "As-Sa'di separates two things the verse holds together. This, he says, was a resolve from Musa, made before the thing he would be tested with had come into being; and resolve is one thing, while the existence of patience is another. That is why, in as-Sa'di's words, Musa (AS) did not remain patient when the matter occurred. He is not calling the promise hollow. He is marking the distance between deciding today to be patient and finding patience present on the day.",
            "bn": "আয়াত যে দুটো জিনিস একসঙ্গে ধরে রেখেছে, সা'দী সেগুলো আলাদা করে দেখান। তিনি বলেন, এটি ছিল মূসার সংকল্প, আর তা করা হয়েছিল যে বিষয় দিয়ে তাঁকে পরীক্ষা করা হবে তা ঘটার আগেই। সংকল্প একটা জিনিস, আর ধৈর্যের বাস্তবে থাকা আরেকটা জিনিস। সা'দীর ভাষায়, এ কারণেই ঘটনা যখন ঘটল, মূসা (আঃ) ধৈর্য ধরে থাকেননি। তিনি ওয়াদাকে ফাঁপা বলছেন না। দেখাচ্ছেন দুইয়ের মাঝের দূরত্ব: আজ ধৈর্য ধরার সিদ্ধান্ত নেওয়া, আর সেদিন ধৈর্যকে হাতের কাছে পাওয়া।"
          },
          {
            "en": "Al-Qurtubi's first gloss, I will be patient by the will of Allah, sits on the same line. Read together, the three commentators describe a promise that knows its limits. Musa (AS) gave everything that was his to give at that moment: a resolve, an open admission that patience was not in his keeping, and a request, folded into in sha' Allah, that Allah grant it. What the coming days would bring was left where his own words had placed it, with Allah.",
            "bn": "কুরতুবীর প্রথম ব্যাখ্যা, আল্লাহর ইচ্ছায় আমি ধৈর্য ধরব, একই সুরে বাঁধা। তিনজন তাফসীরকারকে একসঙ্গে পড়লে এমন এক ওয়াদা চোখে পড়ে, যা নিজের সীমা জানে। সেই মুহূর্তে মূসা (আঃ)-এর হাতে যা ছিল, সবটাই তিনি দিয়েছেন। দিয়েছেন সংকল্প। খোলাখুলি মেনে নিয়েছেন যে ধৈর্য তাঁর নিজের জিম্মায় নেই। আর ইনশাআল্লাহর ভেতরে রেখে দিয়েছেন এক প্রার্থনা, আল্লাহ যেন তা দান করেন। সামনের দিনগুলো কী আনবে, তা রইল সেখানেই, যেখানে তাঁর নিজের কথা রেখে গিয়েছিল: আল্লাহর হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Made Under Orders",
          "bn": "আদেশে আসা মানুষের ওয়াদা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an explains how such a promise could be given at all. Musa (AS) had been sent to al-Khidr by none but Allah, so he was at first at peace, hoping that nothing al-Khidr did would truly run against the Shari'ah, even if he could not understand it outwardly. So he promised patience. Otherwise, the tafsir adds, such a promise is not permissible for any scholar of the religion; the reflection on 18:68 takes up that point. Here what matters is where the promise drew its confidence from.",
            "bn": "এমন ওয়াদা আদৌ কীভাবে দেওয়া গেল, মাআরিফুল কুরআন তা ব্যাখ্যা করে। মূসা (আঃ)-কে খিযিরের কাছে পাঠিয়েছিলেন আল্লাহ নিজে। তাই শুরুতে তাঁর মন ছিল নিশ্চিন্ত। আশা ছিল, খিযির যা করবেন তা বাইরে থেকে বোঝা না গেলেও আসলে শরীয়তের বিরুদ্ধে যাবে না। তাই তিনি ধৈর্যের কথা দিলেন। তাফসীরটি যোগ করে, অন্যথায় দ্বীনের কোনো আলিমের জন্য এমন ওয়াদা জায়েয নয়। সে প্রসঙ্গ ১৮:৬৮ আয়াতের আলোচনায় এসেছে। এখানে দেখার বিষয়, ওয়াদাটি ভরসা পেয়েছিল কোথা থেকে।"
          },
          {
            "en": "It drew it from Him who sent him. Musa's (AS) patience was promised not on the strength of his temper but on trust in the errand Allah had given him. Then, Ma'arif continues, overtaken by his strong sense of honour for the Shari'ah, he later forgot the promise. It adds that the first event was not really that serious, since the loss to the boat's people and the risk of sinking stayed an impending danger, removed afterwards. The objections, it says earlier, came from the dictates of his mission as a prophet.",
            "bn": "ভরসা এসেছিল যিনি পাঠিয়েছেন, তাঁর কাছ থেকে। মূসা (আঃ) ধৈর্যের কথা দিয়েছিলেন নিজের মেজাজের জোরে নয়, আল্লাহর দেওয়া দায়িত্বের উপর আস্থা রেখে। মাআরিফ এরপর বলে, শরীয়তের প্রতি তাঁর গভীর মর্যাদাবোধ তাঁকে পেয়ে বসেছিল, ফলে পরে তিনি ওয়াদার কথা ভুলে যান। সঙ্গে জানায়, প্রথম ঘটনাটা আসলে তেমন গুরুতর ছিল না। নৌকার লোকদের আর্থিক ক্ষতি বা ডুবে যাওয়ার আশঙ্কা ছিল কেবল আসন্ন বিপদ, যা পরে কেটে যায়। আর তাফসীরটি আগেই বলেছে, তাঁর আপত্তিগুলো এসেছিল নবী হিসেবে তাঁর দায়িত্বের তাগিদ থেকে।"
          },
          {
            "en": "So the commentators name what followed in their own terms, and none of them calls the promise insincere. As-Sa'di says he did not remain patient once the matter came; Ma'arif says zeal for the law made him forget; on the second view al-Qurtubi relays, he kept the patience he tied to Allah's will and objected under the clause he had not. Musa's (AS) own words in 18:73 ask not to be taken to task for what he forgot. The later objections belong to 18:74 and 18:76.",
            "bn": "পরে যা ঘটল, তাফসীরকারেরা নিজ নিজ ভাষায় তার নাম দিয়েছেন, তবে কেউই ওয়াদাকে অন্তরহীন বলেননি। সা'দী বলেন, ঘটনা আসার পর তিনি ধৈর্য ধরে থাকেননি। মাআরিফ বলে, শরীয়তের জন্য তাঁর আবেগ তাঁকে ভুলিয়ে দিয়েছিল। আর কুরতুবীর উদ্ধৃত দ্বিতীয় মতে, আল্লাহর ইচ্ছার সঙ্গে বাঁধা ধৈর্য তিনি রক্ষা করেছেন, আপত্তি তুলেছেন সেই অংশে, যেখানে ইনশাআল্লাহ ছিল না। ১৮:৭৩ আয়াতে মূসা (আঃ)-এর নিজের কথা: যা ভুলে গেছি তার জন্য আমাকে পাকড়াও করবেন না। পরের আপত্তিগুলোর আলোচনা ১৮:৭৪ ও ১৮:৭৬ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Promising Inside His Will",
          "bn": "তাঁর ইচ্ছার ভেতরে ওয়াদা"
        },
        "p": [
          {
            "en": "Ma'arif calls this a unique situation, with prophets on both sides, and says that whatever al-Khidr did, he did only by revelation. That shapes the second half of the promise. I will not disobey you was said by one prophet to a servant Allah Himself had sent him to, on an errand Allah had set. It gives no teacher, guide or leader today a claim to obedience that overrides the law, and no follower a reason to silence his conscience before what is plainly wrong. The verse records one promise, not a rule of command.",
            "bn": "মাআরিফ একে বলে এক অনন্য পরিস্থিতি, যেখানে দুই দিকেই ছিলেন নবী। আরও বলে, খিযির যা করেছেন, কেবল ওহীর নির্দেশেই করেছেন। ওয়াদার দ্বিতীয় অংশ বুঝতে এ কথা জরুরি। আমি আপনার কোনো নির্দেশ অমান্য করব না, কথাটা একজন নবী বলেছিলেন এমন এক বান্দাকে, যাঁর কাছে আল্লাহ নিজে তাঁকে পাঠিয়েছিলেন, আল্লাহরই ঠিক করা এক কাজে। আজকের কোনো উস্তাদ, পীর বা নেতাকে এ আয়াত শরীয়তের উপরে আনুগত্য দাবির অধিকার দেয় না। কোনো অনুসারীকেও স্পষ্ট অন্যায়ের সামনে বিবেক চুপ করিয়ে রাখার অজুহাত দেয় না। আয়াতে আছে একটি ওয়াদার বিবরণ, হুকুম চালানোর কোনো নিয়ম নয়।"
          },
          {
            "en": "What the verse does give every reader is a way to promise. Musa (AS) did not meet the warning with bravado, and he did not turn back from the road because it would be hard. He took on the commitment, at-Tabari's even if it differs from what I hold right included, and handed its keeping to Allah in two words. That is how a believer can promise what he cannot yet see: resolving fully, and confessing just as fully that the strength to keep it will come from Him.",
            "bn": "তবে প্রত্যেক পাঠকের হাতে আয়াতটি তুলে দেয় ওয়াদা করার একটা ধরন। মূসা (আঃ) সতর্কবাণীর জবাবে বড়াই করেননি। পথ কঠিন হবে বলে ফিরেও যাননি। তাবারীর ভাষায়, আমার কাছে যা সঠিক তার বিপরীত হলেও, সেই শর্তসহ পুরো দায়িত্ব কাঁধে নিয়েছেন। তারপর ইন শা-আল্লাহ, এই দুই শব্দে তা রক্ষার ভার তুলে দিয়েছেন আল্লাহর হাতে। যা এখনো চোখে দেখেনি, তার ওয়াদা একজন মুমিন এভাবেই করতে পারে। সংকল্প করবে পুরোপুরি, আর ততটাই খোলাখুলি স্বীকার করবে যে তা রক্ষার শক্তি আসবে তাঁর কাছ থেকে।"
          }
        ]
      }
    ]
  },
  "18:71": {
    "sections": [
      {
        "h": {
          "en": "Out Into Deep Water",
          "bn": "গভীর পানিতে পৌঁছে"
        },
        "p": [
          {
            "en": "Fa-ntalaqa hatta idha rakiba fi as-safinati kharaqaha: so the two of them set out until, when they had boarded the ship, he holed it. The verbs are dual until the last, which belongs to al-Khidr alone. At-Tabari fills in the opening: Musa and the learned man went on, looking for a ship to ride, and when they found one they boarded it; once aboard, the learned man holed it. The Muyassar sets the walk on the shore: a ship passed them, and they asked its people to take them on.",
            "bn": "ফানতালাকা হাত্তা ইযা রাকিবা ফিস সাফীনাতি খারাকাহা: তারপর দুজনে চলল, অবশেষে যখন নৌকায় উঠল, তখন সে তাতে ছিদ্র করে দিল। শেষ ক্রিয়াটি ছাড়া বাকিগুলো দ্বিবচনে, দুজনের। শেষটি একা খিযিরের। তাবারী শুরুটা খুলে বলেন: মূসা আর সেই জ্ঞানী মানুষটি চড়ার মতো একটা নৌকা খুঁজতে খুঁজতে চললেন। পেয়ে গেলে তাতে উঠলেন। ওঠার পর জ্ঞানী মানুষটি নৌকায় ছিদ্র করলেন। মুয়াসসার হাঁটার পথটা দেখায় সাগরের তীর ধরে। একটা নৌকা তাদের পাশ দিয়ে যাচ্ছিল, তারা তার লোকদের কাছে উঠতে দেওয়ার অনুরোধ করলেন।"
          },
          {
            "en": "The verse sets boarding and holing side by side, but the commentators put a stretch of sea between them. At-Tabari has Musa ask it after we had gone out into deep water, and Ibn Kathir says the same: when the ship had carried them off and entered the deep, al-Khidr stood up and holed it, drawing out one of its planks and then patching the place again. As-Sa'di adds that al-Khidr had a purpose in it which he would later make plain.",
            "bn": "আয়াতে নৌকায় ওঠা আর ছিদ্র করা পাশাপাশি বসানো, মাঝে কোনো বিরতি নেই। তাফসীরকারেরা কিন্তু এর ফাঁকে খানিকটা সাগর রাখেন। তাবারীর বর্ণনায় মূসা প্রশ্নটা করেন গভীর সাগরে ঢোকার পর। ইবন কাসীরও একই কথা বলেন: নৌকা তাদের নিয়ে তীর ছেড়ে গভীরে পৌঁছালে খিযির উঠে দাঁড়ান, একটা তক্তা টেনে বের করেন, তারপর জায়গাটা আবার জোড়া দেন। সা'দী যোগ করেন, এর পেছনে খিযিরের একটা উদ্দেশ্য ছিল, যা তিনি পরে খুলে বলবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken Aboard for Nothing",
          "bn": "বিনা ভাড়ায় নৌকায়"
        },
        "p": [
          {
            "en": "The Prophet's ﷺ own telling shows how they came aboard. In Sahih al-Bukhari (122), from Ubayy ibn Ka'b: \"In the meantime a boat passed by them and they requested the crew of the boat to take them on board. The crew recognized Al-Khadir and took them on board without fare. Then a sparrow came and stood on the edge of the boat and dipped its beak once or twice in the sea. Al-Khadir said: 'O Moses! My knowledge and your knowledge have not decreased Allah's knowledge except as much as this sparrow has decreased the water of the sea with its beak.'\"",
            "bn": "কীভাবে তারা নৌকায় উঠলেন, আয়াত তা বলে না। বলে দেয় নবী ﷺ-এর নিজের বর্ণনা। সহীহ বুখারীতে (১২২) উবাই ইবন কা'ব (রাঃ) থেকে বর্ণিত সেই হাদীসে নৌকার দৃশ্য শুরু হয় এভাবে: \"এর মধ্যে একটা নৌকা তাদের পাশ দিয়ে যাচ্ছিল। তারা নৌকার লোকদের সঙ্গে কথা বলল, যেন তাদের তুলে নেয়। লোকেরা খিযিরকে চিনে ফেলল এবং বিনা ভাড়ায় তাদের তুলে নিল। তারপর একটা চড়ুই এসে নৌকার কিনারায় বসল এবং সাগরে একবার বা দুবার ঠোঁট ডোবাল। খিযির বললেন: হে মূসা, আল্লাহর জ্ঞান থেকে আমার জ্ঞান আর আপনার জ্ঞান ততটুকুই কমিয়েছে, যতটুকু এই চড়ুই তার ঠোঁটে সাগরের পানি কমিয়েছে।\""
          },
          {
            "en": "In that telling the bird comes before the plank. In the same collection's chapter on this surah (4725), also through Sufyan, the order turns: al-Khidr pulls out a plank with an adze first, Musa protests, and only after the line about forgetting does the sparrow land on the ship's edge. Al-Qurtubi quotes this second order, citing both Sahihs. What stays constant across them is the fare that was waived, the adze, the plank and Musa's protest: these people carried us for nothing, and you have holed their ship.",
            "bn": "এই বর্ণনায় চড়ুই আসে তক্তা খোলার আগে। একই সংকলনের এই সূরার তাফসীর অধ্যায়ে (৪৭২৫), সেটিও সুফইয়ানের সূত্রে, ক্রম উল্টে যায়। সেখানে খিযির আগে বাটালি দিয়ে তক্তা খোলেন, মূসা আপত্তি করেন, আর ভুলে যাওয়ার কথাটি আসার পরেই চড়ুই নৌকার কিনারায় নামে। কুরতুবী এই দ্বিতীয় ক্রমটিই উদ্ধৃত করেন, দুই সহীহের নাম নিয়ে। সব বর্ণনায় যা বদলায় না তা হলো মাফ করে দেওয়া ভাড়া, বাটালি, তক্তা আর মূসার আপত্তি: এরা বিনা ভাড়ায় আমাদের তুলেছে, আর আপনি তাদের নৌকা ফুটো করে দিলেন।"
          },
          {
            "en": "Al-Qurtubi is careful with the sparrow's words. The comparison is a likeness, he says: what you and I know leaves no mark on what Allah knows, as the sparrow's sip leaves none on the sea. The word decreased is a figure used to make the point understood, since nothing is lessened in Allah's knowledge and what He knows has no end. Al-Baghawi brings the same scene through Ubayy, and before it sets a detail with no chain: the passengers took the two for thieves, until the ship's owner said, I see the faces of prophets.",
            "bn": "চড়ুইয়ের কথাটা নিয়ে কুরতুবী সাবধানী। তাঁর মতে কথাটা একটা উপমা। আপনার আর আমার জানা আল্লাহর জানার উপর কোনো দাগ ফেলে না, যেমন চড়ুইয়ের এক চুমুক সাগরে কোনো দাগ ফেলে না। কমিয়েছে শব্দটি শুধু বোঝানোর জন্য রূপক হিসেবে এসেছে। আল্লাহর জ্ঞানে কিছুই কমে না, তাঁর জানার কোনো শেষ নেই। বাগাভীও উবাইয়ের সূত্রে একই দৃশ্য আনেন। তার আগে সনদ ছাড়া একটা খুঁটিনাটি জুড়ে দেন: যাত্রীরা দুজনকে চোর ভেবেছিল, শেষে নৌকার মালিক বলল, আমি তো এদের চেহারায় নবীদের চেহারা দেখছি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Became of the Hull",
          "bn": "নৌকার খোলের কী হলো"
        },
        "p": [
          {
            "en": "Did the ship take on water? The verse is silent, and the commentators do not all tell it alike. Ibn Kathir has al-Khidr draw out the plank and then patch the place. Al-Baghawi gathers three reports, each opened with it is reported and none given a chain: that when al-Khidr holed the ship no water came into it; that Musa, seeing the hole, took his garment and stuffed it into the breach; and that al-Khidr took a vessel of glass and patched the hole with it.",
            "bn": "নৌকায় কি পানি ঢুকেছিল? আয়াত চুপ, আর তাফসীরকারেরাও সবাই এক রকম বলেন না। ইবন কাসীরের বর্ণনায় খিযির তক্তা টেনে বের করেন, তারপর জায়গাটা জোড়া দেন। বাগাভী তিনটি বর্ণনা জড়ো করেন। প্রতিটির শুরু 'বর্ণিত আছে' দিয়ে, কোনোটির সনদ নেই। এক, খিযির ছিদ্র করার পরও নৌকায় পানি ঢোকেনি। দুই, ছিদ্র দেখে মূসা নিজের কাপড় নিয়ে ফাঁকটায় গুঁজে দেন। তিন, খিযির কাচের একটা পাত্র নিয়ে তা দিয়ে ছিদ্রটা বন্ধ করেন।"
          },
          {
            "en": "Ma'arif al-Qur'an weighs these. The Sahihs, it says, show that the plank was knocked out with an axe, so that water could have filled the boat and sunk it, and that is why Musa objected. Historical reports say no water came in, either because al-Khidr repaired it soon afterwards, as in al-Baghawi's report of the glass, or because the water was held back as a miracle. It adds that the Qur'an's own context shows the boat did not sink, and that this supports those reports. What became of the ship afterwards is for 18:79.",
            "bn": "মাআরিফুল কুরআন এগুলো ওজন করে দেখে। তার কথা হলো, দুই সহীহ থেকে জানা যায় কুড়াল দিয়ে তক্তাটা খুলে ফেলা হয়েছিল। ফলে পানি ঢুকে নৌকা ডুবে যাওয়ার আশঙ্কা ছিল, আর এ কারণেই মূসা আপত্তি করেন। ঐতিহাসিক বর্ণনা বলে পানি ঢোকেনি। হয়তো খিযির অল্প পরেই নিজে মেরামত করেছিলেন, যেমন বাগাভীর কাচের বর্ণনায় আছে, নয়তো মুজিযা হিসেবে পানি আটকে ছিল। মাআরিফুল কুরআন আরও বলে, কুরআনের প্রসঙ্গ থেকেই বোঝা যায় নৌকা ডোবেনি, আর এটা ওই বর্ণনাগুলোকে সমর্থন করে। নৌকার পরের পরিণতি ১৮:৭৯ আয়াতের বিষয়।"
          },
          {
            "en": "Al-Qurtubi adds two pictures of how the deed went unchecked. From Abu al-'Aliya: no one saw al-Khidr hole the ship except Musa, for he was a servant whom only the eye Allah chose to show him could see, and had the crew seen him they would have stopped him. Then, opened with it is said: the people of the ship had gone out onto an island, and al-Khidr stayed behind and holed it. Both are reports about the scene, and the verse needs neither.",
            "bn": "কাজটা কেন কেউ ঠেকাল না, তার দুটি ছবি কুরতুবী যোগ করেন। আবুল আলিয়া থেকে: নৌকা ফুটো করার সময় মূসা ছাড়া আর কেউ খিযিরকে দেখেনি। তিনি ছিলেন এমন এক বান্দা, আল্লাহ যাকে দেখাতে চান কেবল তার চোখেই তিনি ধরা দেন। লোকেরা দেখলে তাঁকে বাধা দিত। তারপর 'বলা হয়' দিয়ে আরেকটি কথা: নৌকার লোকেরা একটা দ্বীপে নেমে গিয়েছিল, খিযির পেছনে থেকে নৌকা ফুটো করেন। দুটোই দৃশ্য সম্পর্কে বর্ণনা। আয়াতের কোনোটিরই দরকার পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Its People, Not Himself",
          "bn": "নিজের নয়, আরোহীদের ভয়"
        },
        "p": [
          {
            "en": "A-kharaqtaha li-tughriqa ahlaha: have you holed it to drown its people? Musa was on board too, and the water that took the crew would have taken him. Al-Qurtubi notices what the question leaves out. He did not say to drown me, because what had taken hold of him in that moment was an overflowing tenderness for them and regard for their right. With the sea coming through a hole in the hull, Musa (AS) thought first of the people who had carried him.",
            "bn": "আখারাকতাহা লিতুগরিকা আহলাহা: আপনি কি এর আরোহীদের ডুবিয়ে দিতে এতে ছিদ্র করলেন? মূসাও তো নৌকায় ছিলেন। যে পানি মাঝিমাল্লাদের ডোবাত, তা তাঁকেও ডোবাত। প্রশ্নটা থেকে কী বাদ পড়েছে, কুরতুবী সেদিকে চোখ রাখেন। তিনি বলেননি, আমাকে ডোবাতে। কারণ সেই মুহূর্তে তাঁর মন জুড়ে ছিল ওদের প্রতি উপচে পড়া মমতা আর ওদের হকের খেয়াল। খোলের ছিদ্র দিয়ে সাগর ঢুকে পড়ার মুখে মূসা (আঃ) সবার আগে ভাবলেন সেই লোকদের কথা, যারা তাঁকে তুলে নিয়েছিল।"
          },
          {
            "en": "In the Muyassar's paraphrase his words run: have you holed the ship to drown its people, when they carried us without a fare? Qatadah, in at-Tabari, hears the same urgency from inside the ship: a people who had taken their vessel into deep water, and you holed it, just when we were most in need of it. The complaint is not only that a thing was broken. It is that people who had shown kindness were the ones put in danger, and Musa spoke for them, not for himself.",
            "bn": "মুয়াসসারের ভাষায় তাঁর কথা দাঁড়ায় এমন: আপনি কি আরোহীদের ডোবাতে নৌকা ফুটো করলেন, অথচ তারা আমাদের বিনা ভাড়ায় তুলেছে? তাবারীতে কাতাদা নৌকার ভেতর থেকেই সেই তাড়না শোনেন: একদল লোক নৌকা নিয়ে গভীর সাগরে পৌঁছেছে, আর আপনি তা ফুটো করে দিলেন, ঠিক যখন আমাদের এর সবচেয়ে বেশি দরকার। আপত্তিটা শুধু একটা জিনিস ভাঙার নয়। যারা দয়া দেখিয়েছিল, বিপদে পড়ল তারাই। মূসা কথা বললেন তাদের হয়ে, নিজের হয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "To Drown, or That They Drown",
          "bn": "ডোবানো, নাকি ডুবে যাওয়া"
        },
        "p": [
          {
            "en": "The verb comes in two readings. At-Tabari reports that most readers of Madina and Basra, and some of Kufa, read li-tughriqa ahlaha, for you to drown its people, laying the act on al-Khidr; most readers of Kufa read li-yaghraqa ahluha, so that its people drown. Al-Qurtubi and al-Baghawi name Hamza and al-Kisa'i for the second. At-Tabari's own judgement is that both are well-known readings, current in the cities, alike in meaning though different in wording, so that whoever reads either reads correctly.",
            "bn": "ক্রিয়াটির দুটি কিরাআত আছে। তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী এবং কূফার কয়েকজন পড়েন লিতুগরিকা আহলাহা, অর্থাৎ যেন আপনি এর আরোহীদের ডুবিয়ে দেন। এতে কাজটা খিযিরের উপর পড়ে। কূফার অধিকাংশ কারী পড়েন লিয়াগরাকা আহলুহা, অর্থাৎ যেন এর আরোহীরা ডুবে যায়। দ্বিতীয় কিরাআতটি হামযা ও কিসাঈর, কুরতুবী আর বাগাভী তাঁদের নাম নেন। তাবারীর নিজের রায় হলো, দুটোই সুপরিচিত কিরাআত, বিভিন্ন শহরে প্রচলিত। শব্দ আলাদা হলেও অর্থ এক, তাই যে-কোনোটি যে পড়ে, সে ঠিকই পড়ে।"
          },
          {
            "en": "Musa objected, he says, because he held the hole to be a cause of the people drowning, and read either way that meaning stands. Ibn Kathir adds a point of grammar that guards Musa's words from a harsh reading: the li of li-tughriqa is the lam of outcome, not of purpose, as in the poet's line, give birth for death and build for ruin. On this reading Musa was naming where the act would lead, not charging al-Khidr with wanting to kill. Al-Qurtubi agrees for the majority reading, comparing 28:8, and on Hamza's reading calls it the lam of purpose.",
            "bn": "তাঁর যুক্তি হলো, মূসা আপত্তি করেছিলেন কারণ তাঁর কাছে ছিদ্রটা ছিল আরোহীদের ডুবে যাওয়ার কারণ। যেভাবেই পড়ুন, এই অর্থ বহাল থাকে। ইবন কাসীর ব্যাকরণের একটা কথা যোগ করেন, যা মূসার কথাকে কড়া অর্থ থেকে বাঁচায়। লিতুগরিকা-র 'লি' পরিণতির লাম, উদ্দেশ্যের নয়। যেমন কবি বলেছেন, মৃত্যুর জন্য জন্ম দাও, ধ্বংসের জন্য গড়ো। এভাবে পড়লে মূসা খিযিরের উপর হত্যার ইচ্ছা চাপাচ্ছিলেন না। কাজটা কোথায় গিয়ে ঠেকবে, সেটাই বলছিলেন। কুরতুবী অধিকাংশের কিরাআতে একমত, ২৮:৮ আয়াতের সঙ্গে তুলনা করেন। হামযার কিরাআতে তিনি একে উদ্দেশ্যের লাম বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight of Imr",
          "bn": "ইমর শব্দের ভার"
        },
        "p": [
          {
            "en": "La-qad ji'ta shay'an imra: you have done a grave thing. At-Tabari glosses it twice over: you have brought something enormous and done a deed that is munkar, not recognised as right. Mujahid, through several chains in at-Tabari, says munkar. Qatadah is reported both ways, wonder in one chain and nukr, reprehensible, in Ma'mar's. As-Sa'di has enormous and hideous. Al-Qurtubi adds al-Qutabi, who read it as wonder, and the Muyassar settles on a reprehensible matter.",
            "bn": "লাকাদ জি'তা শাইআন ইমরা: আপনি তো এক গুরুতর কাজ করে বসলেন। তাবারী দুই দিক থেকে ব্যাখ্যা দেন: আপনি বিরাট কিছু ঘটিয়েছেন, এমন কাজ করেছেন যা মুনকার, ভালো বলে স্বীকৃত নয়। তাবারীতে একাধিক সনদে মুজাহিদ বলেন, মুনকার। কাতাদা থেকে দুই রকম এসেছে: একটি সনদে আশ্চর্য, মা'মারের সনদে নুকর, অর্থাৎ ঘৃণ্য। সা'দী বলেন, বিরাট ও জঘন্য। কুরতুবী কুতাবীর মত যোগ করেন, যিনি একে আশ্চর্য অর্থে নেন। মুয়াসসার থামে 'গর্হিত কাজ' কথাটায়।"
          },
          {
            "en": "The language scholars press the word further. At-Tabari says imr in the speech of the Arabs is a calamity, and cites a rajaz line where it stands beside dahiya and idd. Some experts in Arabic, he reports, traced it to whatever is intense and abundant: a people are said to have amiru when they grew many and their affair grew severe. Al-Baghawi repeats that root, and al-Qurtubi gives the same line through Abu 'Ubayda and the verb through al-Akhfash: amira, it grew intense. Whether nukr at the boy weighs more, the commentators debate under 18:74.",
            "bn": "ভাষাবিদেরা শব্দটার আরও গভীরে যান। তাবারী বলেন, আরবদের কথায় ইমর মানে মহাবিপদ। সঙ্গে রজয ছন্দের একটা পঙক্তি আনেন, যেখানে শব্দটি দাহিয়া আর ইদ্দ-এর পাশে বসেছে। আরবি ভাষার কয়েকজন বিশেষজ্ঞ, তাঁর বর্ণনায়, এর মূল খুঁজেছেন তীব্র ও প্রচুর যা-কিছু তার মধ্যে। কোনো দল সংখ্যায় বেড়ে গেলে আর তাদের অবস্থা কঠিন হয়ে উঠলে বলা হয়, তারা আমিরূ। বাগাভীও এই মূলের কথা বলেন। কুরতুবী একই পঙক্তি আনেন আবু উবাইদার সূত্রে, আর ক্রিয়াটি আখফাশের সূত্রে: আমিরা, অর্থাৎ তীব্র হলো। বালকের বেলায় বলা নুকর এর চেয়ে ভারী কি না, সে বিতর্ক ১৮:৭৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why He Could Not Hold Back",
          "bn": "কেন চুপ থাকতে পারলেন না"
        },
        "p": [
          {
            "en": "Two verses earlier Musa (AS) had said, you will find me patient, if Allah wills, and I will not disobey you in anything (18:69), and al-Khidr had set the condition: ask me about nothing until I mention it to you (18:70). Ibn Kathir opens this verse by recalling that condition, then says Musa could not hold himself back from objecting. As-Sa'di finds the reason in the deed itself: its outward face was munkar, since it damaged the ship and was a cause of drowning its people. He calls the protest a sign that patience did not hold.",
            "bn": "দুই আয়াত আগে মূসা (আঃ) বলেছিলেন, আল্লাহ চাইলে আপনি আমাকে ধৈর্যশীল পাবেন, আমি আপনার কোনো নির্দেশ অমান্য করব না (১৮:৬৯)। খিযির শর্ত দিয়েছিলেন: আমি নিজে না বলা পর্যন্ত আমাকে কিছু জিজ্ঞেস করবেন না (১৮:৭০)। ইবন কাসীর এ আয়াতের শুরুতে সেই শর্তের কথা মনে করিয়ে দেন, তারপর বলেন, মূসা আপত্তি না করে নিজেকে সামলাতে পারেননি। সা'দী কারণটা খোঁজেন কাজটার মধ্যেই। বাইরে থেকে তা ছিল মুনকার, কারণ এতে নৌকার ক্ষতি হয় আর আরোহীদের ডুবে যাওয়ার পথ খোলে। তাঁর মতে আপত্তিটা ধৈর্য টিকে না থাকারই চিহ্ন।"
          },
          {
            "en": "The Prophet ﷺ gives the moment another name. In Bukhari's telling, after Musa asks not to be blamed for what he forgot, the narration adds that the first, from Musa, was forgetfulness; Ibn Kathir cites the same line, and 18:73 carries Musa's own plea. The contrast with the second objection belongs to 18:74. The promise of 18:69 did not give way to defiance. A man who judged by what was in front of him saw people about to drown, spoke, and the promise slipped from his mind.",
            "bn": "নবী ﷺ মুহূর্তটার আরেকটা নাম দেন। বুখারীর বর্ণনায়, যা ভুলে গেছি তার জন্য আমাকে দায়ী করবেন না, মূসার এই অনুরোধের পর আসে: প্রথমবার মূসার কাছ থেকে যা হয়েছিল তা ছিল ভুলে যাওয়া। ইবন কাসীরও এই বাক্য উদ্ধৃত করেন, আর মূসার নিজের অনুরোধটি আছে ১৮:৭৩ আয়াতে। দ্বিতীয় আপত্তির সঙ্গে তুলনা ১৮:৭৪ আয়াতের বিষয়। ১৮:৬৯ আয়াতের অঙ্গীকার অবাধ্যতার কাছে হার মানেনি। যিনি চোখের সামনের ঘটনা দিয়ে বিচার করছিলেন, তিনি মানুষকে ডুবতে বসা দেখলেন, মুখ খুললেন, আর অঙ্গীকারের কথা মন থেকে সরে গেল।"
          },
          {
            "en": "Qatadah, in at-Tabari, holds both men in view at once. Al-Khidr, he says, knew of this what the prophet of Allah Musa did not know, from the knowledge of Allah that had been given to him, and he had already told Musa: if you follow me, ask me about nothing until I mention it to you. Neither man is blamed in that sentence. One acted on a knowledge he had been given; the other objected to what anyone standing on that deck would have seen as harm.",
            "bn": "তাবারীতে কাতাদা দুজনকে একসঙ্গে দেখেন। তিনি বলেন, খিযির এ বিষয়ে এমন কিছু জানতেন যা আল্লাহর নবী মূসা জানতেন না। আল্লাহ তাঁকে যে জ্ঞান দিয়েছিলেন, তা থেকেই জানতেন। আর তিনি আগেই মূসাকে বলে রেখেছিলেন, আপনি আমার অনুসরণ করলে, আমি নিজে না বলা পর্যন্ত আমাকে কিছু জিজ্ঞেস করবেন না। কাতাদার এই বাক্যে কাউকেই দোষ দেওয়া হয়নি। একজন কাজ করেছেন তাঁকে দেওয়া জ্ঞানের ভিত্তিতে। অন্যজন আপত্তি করেছেন এমন জিনিসে, যা নৌকার পাটাতনে দাঁড়ানো যে-কারও চোখে ক্ষতিই দেখাত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plank, Not a Precedent",
          "bn": "এক তক্তা, কোনো নজির নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a ruling from the holed ship: a guardian may diminish an orphan's property when he sees it to be for its good, as when he fears a tyrant will seize its yield and so spoils part of it. He adds Abu Yusuf's view that a guardian may buy off the ruler with part of an orphan's wealth to keep the rest. The ruling concerns a guardian's judgement of real benefit for those in his charge, with a small loss accepted to save the whole.",
            "bn": "নৌকা ফুটো করার ঘটনা থেকে কুরতুবী একটা মাসআলা বের করেন। এতিমের অভিভাবক যদি কল্যাণ দেখেন, তবে এতিমের সম্পদ কিছুটা কমাতে পারেন। যেমন কোনো জালিম তার আয় কেড়ে নেবে এই ভয়ে তিনি সম্পদের একাংশ নষ্ট করে দিলেন। সঙ্গে আবু ইউসুফের মত আনেন: অভিভাবক এতিমের সম্পদের একাংশ দিয়ে শাসককে খুশি রেখে বাকিটা বাঁচাতে পারেন। মাসআলাটা অভিভাবকের দায়িত্বের ভেতরের বিষয়। যারা তাঁর তত্ত্বাবধানে, তাদের সত্যিকারের কল্যাণ বিচার করে পুরোটা বাঁচাতে সামান্য ক্ষতি মেনে নেওয়া।"
          },
          {
            "en": "That is as far as the verse reaches. No one may hole a ship, spoil another's goods or put anyone in danger and then claim a hidden reason like al-Khidr's. Qatadah ties his act to knowledge Allah gave him, and as-Sa'di calls the deed's outward face munkar; by that outward face the rest of us are judged. The verse describes what one servant did by Allah's teaching, and it licenses nothing against any living person's property or safety.",
            "bn": "আয়াতের নাগাল এটুকুই। কেউ নৌকা ফুটো করে, অন্যের মাল নষ্ট করে বা কাউকে বিপদে ফেলে পরে খিযিরের মতো গোপন কারণের দাবি করতে পারে না। কাতাদা খিযিরের কাজকে বেঁধেছেন আল্লাহর দেওয়া জ্ঞানের সঙ্গে, আর সা'দী কাজটার বাইরের চেহারাকে বলেছেন মুনকার। আমাদের বাকি সবার বিচার হয় ওই বাইরের চেহারা দিয়েই। আয়াতটি বলছে আল্লাহর শেখানো জ্ঞানে একজন বান্দা কী করেছিলেন। কোনো জীবিত মানুষের সম্পদ বা নিরাপত্তার বিরুদ্ধে এটি কোনো অনুমতি দেয় না।"
          },
          {
            "en": "What the verse gives instead is a place to stop. It ends on a hole in a hull, a man's protest and no explanation. Al-Khidr's reply in 18:72 is only a reminder of his warning, and the reason itself waits for 18:79. Until then the reader rides that ship with Musa (AS), learning to object honestly to what looks wrong while the knowledge that would settle it is still out of sight. The sparrow on the ship's edge, in either order of the telling, had already shown how small any one person's share of knowing is.",
            "bn": "এর বদলে আয়াতটি দেয় থেমে দাঁড়ানোর একটা জায়গা। শেষ হয় খোলের একটা ছিদ্র, একজন মানুষের আপত্তি আর কোনো ব্যাখ্যা ছাড়াই। ১৮:৭২ আয়াতে খিযিরের জবাব শুধু তাঁর আগের সতর্কবাণী মনে করিয়ে দেওয়া। আসল কারণ অপেক্ষা করছে ১৮:৭৯ আয়াতের জন্য। ততক্ষণ পাঠক মূসা (আঃ)-এর সঙ্গে ওই নৌকাতেই চড়ে থাকেন। শেখেন, যা অন্যায় দেখায় তাতে সৎভাবে আপত্তি জানাতে, যখন যে জ্ঞান বিষয়টার মীমাংসা করত তা এখনো চোখের আড়ালে। বর্ণনার ক্রম যেটাই হোক, নৌকার কিনারার সেই চড়ুই আগেই দেখিয়ে দিয়েছে, কারও একার জানার ভাগ কত সামান্য।"
          }
        ]
      }
    ]
  },
  "18:74": {
    "sections": [
      {
        "h": {
          "en": "Ashore, and a Second Road",
          "bn": "তীরে নেমে দ্বিতীয় পথ"
        },
        "p": [
          {
            "en": "Fa-ntalaqa: so the two of them set out. The same verb opened the ship scene in 18:71 and will open the town scene in 18:77, and each time it marks a fresh trial. Ibn Kathir reads it simply as after that. The Muyassar fills the gap between the scenes: al-Khidr accepted the excuse of Musa (AS), the two left the ship, and as they walked along the shore they saw a boy playing with other boys, and al-Khidr killed him. As-Sa'di glosses ghulam with one word: young.",
            "bn": "ফানতালাকা: অতঃপর তারা দুজন চলতে লাগলেন। এই একই ক্রিয়া দিয়ে ১৮:৭১ আয়াতে নৌকার দৃশ্য শুরু হয়েছিল, আর ১৮:৭৭ আয়াতে জনপদের দৃশ্যও শুরু হবে এ দিয়েই। প্রতিবারই এটি নতুন এক পরীক্ষার সূচনা। ইবন কাসীর সোজাসুজি এর মানে করেন: এরপর। দুই দৃশ্যের মাঝখানের ফাঁকটুকু মুয়াসসার ভরে দেয়। খিযির মূসা (আঃ)-এর ওজর মেনে নিলেন, দুজন নৌকা থেকে নামলেন। সাগরতীর ধরে হাঁটতে হাঁটতে তারা দেখলেন এক বালক অন্য বালকদের সঙ্গে খেলছে। খিযির তাকে হত্যা করলেন। গুলাম শব্দের ব্যাখ্যায় সাদী একটি শব্দই বলেন: ছোট।"
          },
          {
            "en": "The commentators relay differing reports of how the boy was killed. Al-Qurtubi sets them side by side, suggests they need not conflict, and closes: Allah knows best what took place, and what came in the sound narration is enough for you. This article stops where he points. He also keeps a remark of Abu al-Aliya: none saw it but Musa (AS), and had the others seen it they would have stood between al-Khidr and the boy. The names given for the boy differ from report to report, and the verse rests on none of them.",
            "bn": "বালকটিকে কীভাবে হত্যা করা হয়েছিল, সে নিয়ে তাফসীরকারেরা ভিন্ন ভিন্ন বর্ণনা আনেন। কুরতুবী সেগুলো পাশাপাশি রাখেন, বলেন এগুলোর মধ্যে বিরোধ না থাকারও সম্ভাবনা আছে। তারপর থামেন এ কথায়: কী ঘটেছিল আল্লাহই ভালো জানেন, আর সহীহ বর্ণনায় যা এসেছে তা-ই আপনার জন্য যথেষ্ট। এ লেখাও সেখানেই থামছে। কুরতুবী আবুল আলিয়ার একটি মন্তব্যও রেখেছেন: মূসা (আঃ) ছাড়া আর কেউ তা দেখেনি। অন্যরা দেখলে খিযির আর বালকের মাঝে বাধা হয়ে দাঁড়াত। বালকের নাম নিয়েও বর্ণনাগুলো একেক রকম, আর আয়াতের কোনো কথা সেসব নামের উপর নির্ভর করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Child, or a Grown Youth?",
          "bn": "শিশু, নাকি সাবালক যুবক?"
        },
        "p": [
          {
            "en": "Was the boy a child at all? Al-Qurtubi says plainly that the scholars differed over whether he had reached maturity. The majority, he reports, held that he had not, which is why Musa (AS) called him a soul that had never sinned; and this is what the word ghulam requires, since among males it is said of a boy not yet mature. Al-Baghawi reports Ibn Abbas: he was a boy who had not reached the age of responsibility, and this, he adds, is the view of most.",
            "bn": "বালকটি কি আদৌ শিশু ছিল? কুরতুবী স্পষ্ট বলেন, সে সাবালক হয়েছিল কি না, এ নিয়ে আলেমদের মতভেদ আছে। তাঁর বর্ণনায় অধিকাংশের মত হলো, সে সাবালক হয়নি। এ কারণেই মূসা (আঃ) তাকে এমন প্রাণ বলেছিলেন যে কখনো গুনাহ করেনি। গুলাম শব্দটিও এ অর্থই দাবি করে, কারণ পুরুষদের মধ্যে যে এখনো সাবালক হয়নি তাকেই গুলাম বলা হয়। বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: সে এমন বালক ছিল যে তখনো দায়িত্বের বয়সে পৌঁছায়নি। বাগাভী যোগ করেন, অধিকাংশ আলেমের মতও এটাই।"
          },
          {
            "en": "Al-Baghawi also has Ibn Abbas reason from Musa's own words: the prophet of Allah would only say have you killed a pure soul of a boy not yet grown. Ma'arif al-Qur'an follows the same line. Ghulam in Arabic usage means a minor, it says, Ibn Abbas and most commentators confirm it, and zakiyya, free of sin, fits either a prophet or a child for whom nothing is yet written against him. The Muyassar paraphrases him as a pure soul who had not reached the age of obligation.",
            "bn": "বাগাভী ইবন আব্বাস (রাঃ)-এর আরেকটি যুক্তিও আনেন, মূসা (আঃ)-এর নিজের কথা থেকে: আল্লাহর নবী 'আপনি কি এক নিষ্পাপ প্রাণকে হত্যা করলেন' কথাটি কেবল তখনই বলতে পারেন, যখন সে অপ্রাপ্তবয়স্ক বালক। মাআরিফুল কুরআনও একই পথে চলে। তার কথায়, আরবি ব্যবহারে গুলাম মানে নাবালক, ইবন আব্বাস ও অধিকাংশ মুফাসসির এর সমর্থন করেন। আর যাকিয়্যাহ মানে গুনাহমুক্ত, যা হয় নবীর গুণ, নয়তো এমন শিশুর, যার আমলনামায় এখনো কোনো গুনাহ লেখা হয় না। মুয়াসসারও তাকে বলে এমন পবিত্র প্রাণ, যে শরীয়তের দায়িত্বের বয়সে পৌঁছায়নি।"
          },
          {
            "en": "Others held the reverse. Al-Baghawi reports al-Hasan saying he was a man, and al-Kalbi describing a youth who robbed and then took shelter with his parents. Al-Qurtubi relays a report from Ibn Abbas, too, that he was a young man who waylaid travellers, so Ibn Abbas is quoted on both sides. This group argued that the Arabs keep the name ghulam for a young man, and that not in return for a soul implies a grown man, since a boy who has not reached puberty is not put to death for a life. Al-Qurtubi records both views.",
            "bn": "অন্যরা উল্টো মত দিয়েছেন। বাগাভীর বর্ণনায় হাসান বলেন, সে ছিল প্রাপ্তবয়স্ক পুরুষ। আর কালবী বলেন, সে ছিল এক যুবক, যে ডাকাতি করত, তারপর গিয়ে মা-বাবার কাছে আশ্রয় নিত। কুরতুবী ইবন আব্বাস (রাঃ) থেকেও এক বর্ণনা আনেন যে সে ছিল পথে ডাকাতি করা এক যুবক। ফলে দুই মতের পক্ষেই ইবন আব্বাসের নাম আসে। এই দলের যুক্তি দুটি। আরবরা যুবককেও গুলাম বলে থাকে। আর 'প্রাণের বদলে নয়' কথাটি বোঝায় সে প্রাপ্তবয়স্ক, কারণ নাবালককে কারও প্রাণের বদলে মৃত্যুদণ্ড দেওয়া হয় না। কুরতুবী দুটি মতই লিপিবদ্ধ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Zakiya and Zakiyya",
          "bn": "যাকিয়াহ ও যাকিয়্যাহ"
        },
        "p": [
          {
            "en": "The word for pure comes in two readings. At-Tabari reports that most readers of the Hijaz and Basra read zakiya, with a long a, explaining it as a purified soul that has no sin and never sinned because of its youth, while most readers of Kufa read zakiyya, which they took as a repentant soul whose sins are forgiven. Al-Baghawi names the readers: Ibn Kathir the Makkan reader, Nafi', Abu Ja'far and Abu Amr read zakiya, and the rest zakiyya. Al-Qurtubi gives zakiyya to the Kufans and Ibn Amir.",
            "bn": "পবিত্র অর্থের শব্দটি দুইভাবে পড়া হয়। তাবারী জানান, হিজায ও বসরার অধিকাংশ কারী পড়েছেন যাকিয়াহ, দীর্ঘ আ-সহ। তাঁদের ব্যাখ্যায় এর মানে এমন পবিত্র প্রাণ, যার কোনো গুনাহ নেই, অল্প বয়সের কারণে যে কখনো গুনাহই করেনি। কুফার অধিকাংশ কারী পড়েছেন যাকিয়্যাহ। তাঁরা এর মানে নিয়েছেন তওবাকারী প্রাণ, যার গুনাহ মাফ হয়ে গেছে। বাগাভী কারীদের নাম বলেন: মক্কার কারী ইবন কাসীর, নাফি, আবু জাফর ও আবু আমর পড়েছেন যাকিয়াহ, বাকিরা যাকিয়্যাহ। কুরতুবী যাকিয়্যাহ পাঠটি কুফাবাসী ও ইবন আমিরের বলে উল্লেখ করেন।"
          },
          {
            "en": "At-Tabari lists those who glossed the word as repentant: Ibn Abbas, Qatadah, al-Hasan and ad-Dahhak, each saying ta'iba. He then opens a second heading, for those who took it as a Muslim soul without sin, under which a report glosses it simply as muslima. Abu Amr ibn al-Ala', in both al-Baghawi and al-Qurtubi, drew a line between the two forms: zakiya is the one that never sinned, and zakiyya the one that sinned and then repented. Tha'lab, in al-Qurtubi, held zakiyya to be the more intense of the two.",
            "bn": "যাঁরা শব্দটির মানে করেছেন তওবাকারী, তাবারী তাঁদের নাম দেন: ইবন আব্বাস, কাতাদা, হাসান ও দাহহাক। প্রত্যেকেই বলেছেন তাইবাহ। এরপর তিনি আলাদা শিরোনামে আনেন তাঁদের কথা, যাঁরা এর মানে নিয়েছেন গুনাহহীন মুসলিম প্রাণ। সেখানে একটি বর্ণনায় শব্দটির ব্যাখ্যা শুধু মুসলিমাহ। বাগাভী ও কুরতুবী দুজনেই আবু আমর ইবনুল আলার একটি পার্থক্য উদ্ধৃত করেন। যাকিয়াহ সেই প্রাণ, যে কখনো গুনাহ করেনি। আর যাকিয়্যাহ সেই প্রাণ, যে গুনাহ করে তারপর তওবা করেছে। কুরতুবীর বর্ণনায় সালাব মনে করতেন, দুটির মধ্যে যাকিয়্যাহ অর্থের দিক থেকে বেশি জোরালো।"
          },
          {
            "en": "At-Tabari weighs it and settles on one meaning. He reports a Kufan scholar of Arabic who held zakiyya and zakiya to be the same, like qasiya and qasiyya, a soul that has committed no wrong, and he calls this correct in his view, since he found no difference between them anywhere in the speech of the Arabs. Both readings, he concludes, are widely transmitted with one meaning, so whichever a reader follows, he is right. Al-Kisa'i and al-Farra', in al-Baghawi, say the meaning is one.",
            "bn": "তাবারী বিষয়টি ওজন করে একটি অর্থেই স্থির হন। তিনি কুফার এক আরবিভাষাবিদের মত আনেন, যাঁর কাছে যাকিয়্যাহ আর যাকিয়াহ একই, যেমন কাসিয়াহ আর কাসিয়্যাহ। দুটোরই মানে এমন প্রাণ, যে কোনো অপরাধ করেনি। তাবারী বলেন, তাঁর কাছে এটাই সঠিক, কারণ আরবদের ভাষায় কোথাও তিনি দুটির মধ্যে কোনো পার্থক্য পাননি। তাঁর সিদ্ধান্ত: দুটি পাঠই বিভিন্ন অঞ্চলে ব্যাপকভাবে প্রচলিত, অর্থও এক। তাই কারী যেটাই পড়ুন, ঠিকই পড়েছেন। বাগাভীর বর্ণনায় কিসাঈ ও ফাররাও বলেন, দুটির অর্থ এক।"
          }
        ]
      },
      {
        "h": {
          "en": "No Life Owed for a Life",
          "bn": "প্রাণের বদলে প্রাণের দায় নেই"
        },
        "p": [
          {
            "en": "Bi-ghayri nafsin: not in return for a soul. At-Tabari explains it as without retaliation for a soul it had killed, such that death became due upon it in requital. Al-Baghawi: it had not killed a soul by which death became due on it. Ibn Kathir: with no basis for killing him. In two words Musa (AS) names the ground on which the law he carried allowed a life to be taken in requital, and finds it absent. The same two words stand in 5:32, where whoever kills a soul, not in return for a soul or for corruption in the land, is as if he had killed all people.",
            "bn": "বিগাইরি নাফস: কোনো প্রাণের বদলে নয়। তাবারীর ব্যাখ্যা, কেউ যদি কাউকে হত্যা করে, তবে কিসাস হিসেবে তার উপর মৃত্যুদণ্ড ওয়াজিব হয়। এখানে এমন কোনো কিসাস ছিল না। বাগাভী বলেন, সে এমন কোনো প্রাণ হত্যা করেনি যার কারণে তার মৃত্যুদণ্ড ওয়াজিব হতো। ইবন কাসীরের ভাষায়, তাকে হত্যা করার কোনো ভিত্তিই ছিল না। মূসা (আঃ) যে শরীয়ত বহন করতেন, তাতে কিসাস হিসেবে প্রাণ নেওয়ার যে ভিত্তি ছিল, দুটি শব্দে তিনি সেটার উল্লেখ করে দেখালেন যে তা এখানে নেই। এই দুটি শব্দই এসেছে ৫:৩২ আয়াতে। সেখানে বলা হয়েছে, কেউ যদি কোনো প্রাণের বদলে কিংবা দুনিয়ায় ফাসাদ ছড়ানোর কারণ ছাড়া কাউকে হত্যা করে, সে যেন সব মানুষকেই হত্যা করল।"
          },
          {
            "en": "As-Sa'di, gathering lessons at the story's close on 18:82, draws two from this verse. Killing is among the greatest of sins, he says, because of what Musa (AS) said of the boy's killing, you have done a terrible thing. And killing in lawful retaliation is not condemned, because of the words not in return for a soul. The objection, then, is not to every taking of life but to taking a life the law has not judged. Musa speaks here as the outward law speaks, and the verse records his words as they were said.",
            "bn": "কাহিনির শেষে ১৮:৮২ আয়াতের আলোচনায় সাদী যে শিক্ষাগুলো একত্র করেন, তার দুটি এই আয়াত থেকে নেওয়া। তিনি বলেন, হত্যা সবচেয়ে বড় গুনাহগুলোর একটি। কারণ বালকটির হত্যা নিয়ে মূসা (আঃ) বলেছিলেন, আপনি তো ভয়ংকর এক কাজ করলেন। আবার ন্যায়সংগত কিসাসে প্রাণদণ্ড নিন্দনীয় নয়, কারণ তিনি বলেছিলেন, প্রাণের বদলে নয়। আপত্তিটা তাই সব প্রাণদণ্ডের বিরুদ্ধে নয়। আপত্তি সেই প্রাণ নেওয়ার বিরুদ্ধে, যার বিচার শরীয়ত করেনি। মূসা (আঃ) এখানে বাহ্যিক শরীয়তের ভাষাতেই কথা বলছেন, আর আয়াত তাঁর কথাগুলো ঠিক যেমন বলা হয়েছিল তেমনই রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavier Than the Holed Ship",
          "bn": "ছিদ্র করা নৌকার চেয়েও ভারী"
        },
        "p": [
          {
            "en": "La-qad ji'ta shay'an nukran: you have done a terrible thing. At-Tabari glosses it as something munkar, a deed not recognised as right. Ibn Kathir: plainly reprehensible. The Muyassar: a gravely reprehensible thing. At the ship, in 18:71, Musa (AS) had used another word, imr. At-Tabari closes on Qatadah's line that nukr is more severe than imr, and Ibn Kathir notes that Musa objected this time more strongly than the first, and spoke at once.",
            "bn": "লাকাদ জি'তা শাইআন নুকরা: আপনি তো ভয়ংকর এক কাজ করলেন। তাবারী এর ব্যাখ্যা করেন মুনকার দিয়ে, অর্থাৎ এমন কাজ যাকে ভালো বলে চেনা যায় না। ইবন কাসীরের ভাষায়, যার মন্দ হওয়া স্পষ্ট। মুয়াসসার বলে, গুরুতর এক মন্দ কাজ। নৌকার ঘটনায়, ১৮:৭১ আয়াতে, মূসা (আঃ) অন্য একটি শব্দ বলেছিলেন: ইমর। তাবারী শেষ করেন কাতাদার এ কথায় যে নুকর ইমরের চেয়ে কঠিন। ইবন কাসীরও লক্ষ করেন, এবার মূসা (আঃ) প্রথমবারের চেয়ে বেশি জোর দিয়ে আপত্তি করেছিলেন, আর বলেছিলেন সঙ্গে সঙ্গেই।"
          },
          {
            "en": "Why more severe? Al-Baghawi gives Qatadah's reason: here the destruction was real, while at the ship there was only the fear of it. He then reports the reverse view, that imr was the greater because the ship threatened to drown many. Al-Qurtubi sets out the same two camps and adds Ibn Atiyya, who held that the words carry two different meanings: imr is the more dreadful as a great thing still awaited, while nukr is plain in its wrong because the harm has already fallen.",
            "bn": "কেন বেশি কঠিন? বাগাভী কাতাদার কারণটা জানান। এখানে প্রাণনাশ সত্যিই ঘটেছে, আর নৌকায় ছিল কেবল প্রাণনাশের আশঙ্কা। এরপর তিনি উল্টো মতও আনেন: ইমরই বড়, কারণ নৌকায় অনেক মানুষের ডুবে মরার আশঙ্কা ছিল। কুরতুবীও এই দুই পক্ষের কথা তুলে ধরেন, সঙ্গে আনেন ইবন আতিয়্যার মত। তাঁর মতে শব্দ দুটির অর্থই আলাদা। ইমর বেশি ভয়ংকর, কারণ তা আসন্ন এক বড় বিপদ। আর নুকরের অন্যায় স্পষ্ট, কারণ ক্ষতিটা এরই মধ্যে ঘটে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Forgetfulness This Time",
          "bn": "এবার আর ভুলে যাওয়া নয়"
        },
        "p": [
          {
            "en": "As-Sa'di reads the moment through Musa's (AS) own state. When al-Khidr killed a young boy who had not sinned, he writes, anger rose strongly in Musa and religious zeal took hold of him, and he said: what reprehensible thing is like killing a child who carries no sin and has killed no one? Then as-Sa'di draws the contrast with the ship. The first, from Musa, was forgetfulness; this time it was not forgetfulness but a lack of patience. That is as-Sa'di's reading, and it is given here as his.",
            "bn": "সাদী মুহূর্তটি পড়েন মূসা (আঃ)-এর মনের অবস্থা দিয়ে। তিনি লেখেন, খিযির যখন গুনাহহীন এক ছোট বালককে হত্যা করলেন, তখন মূসা (আঃ)-এর ভেতরে প্রবল রাগ জেগে উঠল, দ্বীনি আত্মমর্যাদা তাঁকে পেয়ে বসল। তিনি বললেন: যে শিশুর কোনো গুনাহ নেই, যে কাউকে হত্যা করেনি, তাকে হত্যা করার মতো মন্দ কাজ আর কী হতে পারে? এরপর সাদী নৌকার ঘটনার সঙ্গে তুলনা টানেন। প্রথমবার মূসা (আঃ)-এর দিক থেকে ছিল ভুলে যাওয়া। এবার তা ভুলে যাওয়া নয়, বরং ধৈর্য রাখতে না পারা। এটি সাদীর পাঠ, আর এখানে তাঁর পাঠ হিসেবেই তা রাখা হলো।"
          },
          {
            "en": "The word forgetfulness for the ship has its source in the Prophet's ﷺ own telling. In the long narration of the journey in Sahih al-Bukhari (122), from Ubayy ibn Ka'b, after Musa says do not blame me for what I forgot, the text runs: so the first, from Musa, was forgetfulness. It then brings the two to the boy among his playmates and gives Musa's words, have you killed a pure soul, not in return for a soul? At al-Khidr's reply, Sufyan ibn Uyayna, a narrator in its chain, remarks that this was more emphatic, a point that belongs to the next verse.",
            "bn": "নৌকার ঘটনায় ভুলে যাওয়ার কথাটির উৎস নবী ﷺ-এর নিজের বর্ণনা। সফরের দীর্ঘ বর্ণনাটি সহীহ বুখারীতে (১২২) আছে, উবাই ইবন কাব (রাঃ) থেকে। সেখানে মূসা (আঃ) যখন বলেন, আমি যা ভুলে গেছি তার জন্য আমাকে পাকড়াও করবেন না, তার পরেই আছে: প্রথমটি মূসার দিক থেকে ছিল ভুলে যাওয়া। এরপর বর্ণনাটি দুজনকে নিয়ে যায় সঙ্গীদের সঙ্গে খেলতে থাকা বালকটির কাছে, আর তুলে ধরে মূসা (আঃ)-এর কথা: আপনি কি এক নিষ্পাপ প্রাণকে হত্যা করলেন, কোনো প্রাণের বদলে নয়? খিযিরের জবাবের জায়গায় বর্ণনাকারী সুফিয়ান ইবন উয়াইনা মন্তব্য করেন, এটি আগেরটির চেয়ে বেশি জোরালো। সে কথা পরের আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge No One Inherits",
          "bn": "যে জ্ঞানের উত্তরাধিকারী কেউ নেই"
        },
        "p": [
          {
            "en": "The commentators are plain about this. Al-Khidr did not act on a suspicion, nor on any right of his own. Al-Qurtubi writes that he killed the boy for what he knew of his hidden state, that the boy had been stamped a disbeliever as the sound hadith says, and that the killing of a child is not impossible if Allah permits it. On 18:80, on the view that the words we feared are al-Khidr's own, he adds that Allah had permitted him to use his judgement in taking a life in this way. As-Sa'di, there, has al-Khidr say he killed him because he had been shown it.",
            "bn": "এ বিষয়ে তাফসীরকারেরা স্পষ্ট। খিযির কোনো সন্দেহের বশে বা নিজের কোনো অধিকারে কাজটি করেননি। কুরতুবী লেখেন, বালকটির ভেতরের গোপন অবস্থা তিনি জানতেন বলেই তাকে হত্যা করেছিলেন। সহীহ হাদীসের ভাষায়, তাকে কাফির হিসেবেই গড়া হয়েছিল। কুরতুবী আরও বলেন, আল্লাহ অনুমতি দিলে শিশুকে হত্যা করা অসম্ভব কিছু নয়। ১৮:৮০ আয়াতে 'আমরা আশঙ্কা করলাম' কথাটি খিযিরের নিজের, এই মত ধরে কুরতুবী যোগ করেন: এভাবে প্রাণ নেওয়ার ব্যাপারে নিজের বিবেচনা খাটানোর অনুমতি আল্লাহ খিযিরকেই দিয়েছিলেন। সাদীও সেই আয়াতে খিযিরের মুখে বলান: আমাকে তা জানিয়ে দেওয়া হয়েছিল বলেই আমি তাকে হত্যা করেছি।"
          },
          {
            "en": "Closing the story, as-Sa'di calls these acts pure decree, which Allah carried out by the hand of this righteous servant, and from the same story he draws the rule for everyone else: rulings run on what is outward, and the judgements of this world in wealth and in blood attach to it. That is why Musa (AS) objected. Al-Khidr himself says in 18:82 that he did none of it of his own accord, and the article on that verse sets out why no one may claim his exemption for himself.",
            "bn": "কাহিনির শেষে সাদী এই কাজগুলোকে বলেন নিরেট তাকদীর, যা আল্লাহ তাঁর এই নেক বান্দার হাত দিয়ে ঘটিয়েছেন। আর একই কাহিনি থেকে বাকি সবার জন্য তিনি নিয়ম টানেন: বিধান চলে বাহ্যিক অবস্থার উপর। সম্পদ আর রক্তের বিষয়ে দুনিয়ার সব ফয়সালা বাহ্যিক অবস্থা দেখেই হয়। এ কারণেই মূসা (আঃ) আপত্তি করেছিলেন। খিযির নিজেও ১৮:৮২ আয়াতে বলেন, এর কোনোটাই তিনি নিজের ইচ্ছায় করেননি। কেউ কেন তাঁর এই ব্যতিক্রম নিজের জন্য দাবি করতে পারে না, সে কথা ওই আয়াতের প্রবন্ধে বিস্তারিত আছে।"
          },
          {
            "en": "So let it be said without any qualification: this story licenses nothing for any human being. No one may harm anyone on the strength of it, still less kill a child or an adult, and no one may claim to know, as al-Khidr was told, what another person will become. Ibn Abbas was asked in a letter about the killing of children, and Sahih Muslim (1812) records his reply: the Messenger of Allah did not kill them, so do not kill them, unless you know of them what the companion of Musa knew of the boy he killed. That knowledge came from Allah alone, so the door is shut.",
            "bn": "তাই কোনো শর্ত ছাড়াই বলে রাখা দরকার: এ কাহিনি কোনো মানুষকে কোনো কিছুর অনুমতি দেয় না। এর জোরে কেউ কারও ক্ষতি করতে পারে না, শিশু বা প্রাপ্তবয়স্ক কাউকে হত্যা করা তো দূরের কথা। খিযিরকে যেমন জানানো হয়েছিল, তেমন করে অন্য কেউ ভবিষ্যতে কী হবে তা জানার দাবিও কেউ করতে পারে না। ইবন আব্বাস (রাঃ)-কে চিঠিতে শিশুদের হত্যা করার বিষয়ে জিজ্ঞেস করা হয়েছিল। সহীহ মুসলিম (১৮১২) তাঁর জবাব লিপিবদ্ধ করেছে: আল্লাহর রাসূল ﷺ তাদের হত্যা করেননি, তুমিও তাদের হত্যা করবে না, যদি না তুমি তাদের সম্পর্কে তা জানো, যা মূসার সঙ্গী জানতেন সেই বালক সম্পর্কে, যাকে তিনি হত্যা করেছিলেন। সে জ্ঞান এসেছিল কেবল আল্লাহর কাছ থেকে। তাই এ দরজা চিরতরে বন্ধ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reason Held in Reserve",
          "bn": "যে কারণ তোলা রইল পরে"
        },
        "p": [
          {
            "en": "The verse itself gives no reason. Musa (AS) objects, and the answer waits until al-Khidr gives it in 18:80 and 18:81: the boy's parents were believers, we feared, he says, that the boy would burden them with transgression and disbelief, and we intended that their Lord give them in his place one better in purity and nearer in mercy. The word for purity there, zakah, is from the same root as the zakiyya Musa spoke here. Sahih Muslim (2662) records the Prophet ﷺ saying: the young man whom al-Khidr killed was stamped a disbeliever, and had he lived he would have burdened his parents with transgression and disbelief.",
            "bn": "আয়াতটি নিজে কোনো কারণ বলে না। মূসা (আঃ) আপত্তি করেন, আর জবাবের জন্য অপেক্ষা করতে হয় ১৮:৮০ ও ১৮:৮১ আয়াত পর্যন্ত, যেখানে খিযির তা খুলে বলেন। বালকের মা-বাবা ছিলেন মুমিন। খিযির বলেন, আমরা আশঙ্কা করলাম, সে বিদ্রোহ আর কুফর দিয়ে তাঁদের কষ্টে ফেলবে। তাই আমরা চাইলাম, তাঁদের রব তার বদলে তাঁদের এমন একজন সন্তান দিন, যে পবিত্রতায় উত্তম, মমতায় আরও কাছের। সেখানে পবিত্রতার শব্দ যাকাহ, মূসা (আঃ) এখানে যে যাকিয়্যাহ বলেছেন তারই ধাতু থেকে। সহীহ মুসলিম (২৬৬২) নবী ﷺ-এর এ বাণী লিপিবদ্ধ করেছে: খিযির যে বালককে হত্যা করেছিলেন, তাকে কাফির হিসেবেই গড়া হয়েছিল। সে বেঁচে থাকলে মা-বাবাকে বিদ্রোহ ও কুফরে জড়িয়ে ফেলত।"
          },
          {
            "en": "What the verse leaves the reader holding is the space between an act and its reason. Ibn Kathir, on 18:80, relays Qatadah: the boy's parents rejoiced at his birth and grieved when he was killed, and had he remained he would have been their ruin, so let a person be content with Allah's decree, for what Allah decrees for a believer in what he dislikes is better for him than what He decrees in what he loves. That consolation is for those who suffer a loss they cannot explain. It is never a reason to cause such a loss.",
            "bn": "আয়াতটি পাঠকের হাতে রেখে যায় কাজ আর তার কারণের মাঝখানের ফাঁকটুকু। ১৮:৮০ আয়াতের আলোচনায় ইবন কাসীর কাতাদার কথা আনেন। বালকটি জন্মালে তার মা-বাবা খুশি হয়েছিলেন, তাকে হত্যা করা হলে শোক করেছিলেন। অথচ সে বেঁচে থাকলে তাদের ধ্বংসের কারণ হতো। তাই মানুষ যেন আল্লাহর ফয়সালায় সন্তুষ্ট থাকে। কারণ অপছন্দের বিষয়ে মুমিনের জন্য আল্লাহর ফয়সালা তার পছন্দের বিষয়ের ফয়সালার চেয়েও ভালো। এ সান্ত্বনা তাদের জন্য, যারা এমন ক্ষতির শিকার যার ব্যাখ্যা তারা জানে না। কারও ক্ষতি ঘটানোর অজুহাত এটা কখনোই নয়।"
          }
        ]
      }
    ]
  },
  "18:76": {
    "sections": [
      {
        "h": {
          "en": "Terms He Set for Himself",
          "bn": "নিজের জন্য নিজেই শর্ত"
        },
        "p": [
          {
            "en": "Two objections have now been made and two reminders given. After the ship, Musa (AS) asked not to be blamed for what he forgot (18:73); after the boy, al-Khidr repeated his warning, this time adding the pointed word laka, to you (18:75). This verse is Musa's answer: in sa'altuka 'an shay'in ba'daha fa-la tusahibni, qad balaghta min ladunni 'udhra, if I ask you about anything after this, then do not keep me as a companion; you have reached from my side an excuse. He asks for no fresh start on open terms. He writes the penalty himself.",
            "bn": "দুটি আপত্তি হয়ে গেছে, দুটি স্মরণও করিয়ে দেওয়া হয়েছে। নৌকার পর মূসা (আঃ) অনুরোধ করেছিলেন, ভুলে যাওয়ার জন্য যেন তাঁকে পাকড়াও করা না হয় (১৮:৭৩)। বালকের ঘটনার পর খিযির আবার সতর্ক করলেন, এবার বাড়তি একটি শব্দ জুড়ে: লাকা, আপনাকেই (১৮:৭৫)। এ আয়াত মূসার জবাব: ইন সাআলতুকা আন শাইইন বা'দাহা ফালা তুসাহিবনী, কাদ বালাগতা মিন লাদুন্নী উযরা। এরপর যদি কোনো বিষয়ে আপনাকে জিজ্ঞেস করি, তবে আমাকে আর সঙ্গী রাখবেন না; আমার দিক থেকে আপনি ওজরের শেষ সীমায় পৌঁছে গেছেন। খোলা শর্তে নতুন করে শুরুর কোনো আবদার নেই। শাস্তিটা তিনি নিজের হাতেই লিখে দেন।"
          },
          {
            "en": "At-Tabari glosses each part. Ba'daha means after this time, and fa-la tusahibni he explains as part from me, do not be a companion to me. Al-Baghawi likewise adds wa fariqni, and leave me. Ibn Kathir, in the Arabic, gives the asking its real content: if I object to you about anything after this time. On that reading the condition is about protest rather than a pupil's curiosity. The questions Musa (AS) had asked so far were objections to what he saw, and the limit he now sets is drawn around exactly that.",
            "bn": "তাবারী প্রতিটি অংশের ব্যাখ্যা দেন। বা'দাহা মানে এবারের পর। ফালা তুসাহিবনীর অর্থ তাঁর ভাষায়: আমাকে ছেড়ে দিন, আমার সঙ্গী হয়ে থাকবেন না। বাগাভীও যোগ করেন ওয়া ফারিকনী, আমার থেকে আলাদা হয়ে যান। ইবন কাসীর আরবিতে প্রশ্নটার আসল চেহারা দেখিয়ে দেন: এবারের পর যদি আপনার কোনো কাজে আপত্তি তুলি। এই পাঠে শর্তটা ছাত্রের কৌতূহল নিয়ে নয়, প্রতিবাদ নিয়ে। মূসা (আঃ) এ পর্যন্ত যা জিজ্ঞেস করেছেন, সবই ছিল চোখের সামনে ঘটা কাজের বিরুদ্ধে আপত্তি। এখন যে সীমা টানছেন, তা ঠিক সেটাকে ঘিরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reaching the Limit of Excuse",
          "bn": "ওজরের শেষ সীমায়"
        },
        "p": [
          {
            "en": "The closing clause carries the verse's weight. At-Tabari puts it simply: you have reached the excuse in my regard. To reach it, on this gloss, is to have done everything fairness asks, so that nothing remains to reproach. The Muyassar says how the teacher reached it: you have reached the excuse in my regard and did not fall short, since you told me that I would not be able to have patience with you. The warning al-Khidr gave before the journey began has done its work, and Musa (AS) says so.",
            "bn": "আয়াতের ভার শেষ বাক্যটিতে। তাবারী সোজা কথায় বলেন: আমার ব্যাপারে আপনি ওজরের শেষ সীমায় পৌঁছেছেন। এই ব্যাখ্যায় সেখানে পৌঁছানো মানে, ন্যায্যতা যা দাবি করে তার সবটুকু করা হয়ে গেছে, তিরস্কারের আর কিছু বাকি নেই। শিক্ষক কীভাবে সেখানে পৌঁছালেন, মুয়াসসার তা খুলে বলে: আমার ব্যাপারে আপনি ওজর পূর্ণ করেছেন, কোনো ত্রুটি রাখেননি, কারণ আপনি আগেই বলে দিয়েছিলেন যে আমি আপনার সঙ্গে ধৈর্য ধরতে পারব না। যাত্রা শুরুর আগে খিযির যে সতর্কবাণী দিয়েছিলেন, তা কাজ করেছে। মূসা (আঃ) নিজের মুখে সেটা স্বীকার করছেন।"
          },
          {
            "en": "As-Sa'di reads it the same way: you have been fully excused by me and have not fallen short. He carries the thought back into the middle clause as well. Fa-la tusahibni, he explains, means that you are then excused in that, and in leaving my company. The excuse, in all three readings, belongs to al-Khidr. If the two part, the fault will not be laid at the teacher's door. Musa (AS) speaks as a man clearing his companion in advance of a parting that has not yet come.",
            "bn": "সা'দীর পাঠও একই রকম: আমার দিক থেকে আপনি পুরো ওজর পেয়ে গেছেন, কোনো ঘাটতি রাখেননি। মাঝের বাক্যেও তিনি একই ভাবনা টেনে আনেন। ফালা তুসাহিবনীর ব্যাখ্যায় বলেন, তখন সে ব্যাপারে আপনি ওজরপ্রাপ্ত, আমার সঙ্গ ছেড়ে দেওয়ার ব্যাপারেও। তিনটি ব্যাখ্যাতেই ওজরটা খিযিরের। দুজন আলাদা হলে দোষ শিক্ষকের ঘাড়ে পড়বে না। যে বিচ্ছেদ এখনো আসেনি, তার আগেই মূসা (আঃ) সঙ্গীকে দায়মুক্ত করে দিচ্ছেন।"
          },
          {
            "en": "Notice what Musa (AS) does not say. He does not say that the teacher has been too hard on him, or that the next act had better be explained first. The condition of 18:70 was plain: ask about nothing until I mention it to you. Musa keeps to what was agreed and takes the cost of it on himself. The verse records a man who, having twice spoken out, chooses honesty about his own limit over a request for endless room.",
            "bn": "মূসা (আঃ) কী বলেননি, সেটাও লক্ষ করার মতো। তিনি বলেননি যে শিক্ষক তাঁর সঙ্গে বেশি কড়াকড়ি করছেন। এ কথাও বলেননি যে পরের কাজের ব্যাখ্যা আগে দিতে হবে। ১৮:৭০ আয়াতের শর্ত ছিল পরিষ্কার: আমি নিজে না বলা পর্যন্ত কোনো বিষয়ে প্রশ্ন করবেন না। যা ঠিক হয়েছিল মূসা তাতেই অটল থাকেন, আর তার দায় নিজের কাঁধে নেন। দুবার মুখ খোলার পর সীমাহীন ছাড় না চেয়ে তিনি নিজের সীমা নিয়ে সৎ থাকাকেই বেছে নেন। আয়াত সেই মানুষটির ছবিই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Excused Time After Time",
          "bn": "একবার নয়, বারবার"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic gloss adds a count: you have excused yourself to me time after time. Two warnings, two chances, and the second excuse completes the first. The abridged English edition of Ibn Kathir words the clause differently, as you have accepted my apology twice, which turns the excuse toward Musa's apologies rather than al-Khidr's warnings. Both keep the count at two, and both make this the moment at which the account between them is closed.",
            "bn": "ইবন কাসীরের আরবি ব্যাখ্যায় একটা গণনা যোগ হয়: আপনি আমার কাছে বারবার ওজর পেশ করেছেন। দুটি সতর্কবাণী, দুটি সুযোগ। দ্বিতীয় ওজর প্রথমটিকে পূর্ণ করেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বাক্যটি অন্যভাবে বলে: আপনি দুবার আমার মাফ চাওয়া মেনে নিয়েছেন। সেখানে ওজরের ভার খিযিরের সতর্কবাণী থেকে সরে মূসার ক্ষমা চাওয়ার দিকে যায়। তবে দুই ভাষ্যেই সংখ্যাটা দুই, আর দুটিতেই এই মুহূর্তে এসে দুজনের হিসাব মিটে যায়।"
          },
          {
            "en": "Al-Baghawi lists three readings. From Ibn 'Abbas: you have given full excuse in what is between me and you. It is said: you warned me that I would not be able to have patience with you. And it is said: the excuse for parting from me has become clear to you. Al-Qurtubi gives a fourth phrasing: you have reached a point at which you are excused in leaving my company. Read together, these agree more than they differ. Each places the excuse with al-Khidr, and each makes the parting, when it comes, his clean right.",
            "bn": "বাগাভী তিনটি ব্যাখ্যা উল্লেখ করেন। ইবন আব্বাস (রাঃ) থেকে: আমার আর আপনার মধ্যে যা আছে, তাতে আপনি ওজর পূর্ণ করেছেন। কারও মতে: আপনি আমাকে সতর্ক করেছিলেন যে আমি আপনার সঙ্গে ধৈর্য রাখতে পারব না। আবার কারও মতে: আমাকে ছেড়ে যাওয়ার ওজর আপনার কাছে স্পষ্ট হয়ে গেছে। কুরতুবী আরেকভাবে বলেন: আপনি এমন জায়গায় পৌঁছেছেন যেখানে আমার সঙ্গ ছাড়লে আপনাকে ওজরপ্রাপ্ত ধরা হবে। পাশাপাশি রাখলে এগুলোর মিলই বেশি। প্রতিটিতে ওজর খিযিরের, আর বিচ্ছেদ এলে সেটা তাঁর পরিষ্কার অধিকার।"
          }
        ]
      },
      {
        "h": {
          "en": "Ladunni, From My Side",
          "bn": "লাদুন্নী: আমার দিক থেকে"
        },
        "p": [
          {
            "en": "Min ladunni means from my side, from me, and at-Tabari's gloss turns it into in my regard. Al-Qurtubi explains the form: it is ladun with the speaker's ya joined to it, the same ya as in ghulami, my boy, and farasi, my horse, with the letter before it taking a kasra. On this wording the excuse comes from Musa's side. He grants it himself, and before anyone has asked.",
            "bn": "মিন লাদুন্নী মানে আমার দিক থেকে, আমার কাছ থেকে। তাবারী একে বলেন আমার ব্যাপারে। কুরতুবী শব্দের গঠন বুঝিয়ে দেন: এটি লাদুন, তার সঙ্গে বক্তার নিজের ইয়া যুক্ত হয়েছে। গুলামী (আমার বালক) বা ফারাসী (আমার ঘোড়া) শব্দে যে ইয়া থাকে, এটিও সেই ইয়া, আর তার আগের অক্ষরে কাসরা বসে। এই শব্দচয়নে ওজর আসছে মূসার দিক থেকে। তিনিই তা দিচ্ছেন, আর কেউ চাওয়ার আগেই দিচ্ছেন।"
          },
          {
            "en": "At-Tabari reports that most Madinan reciters read ladunī with a light nun, most of Kufa and Basra with it doubled, and some Kufans with a trace of u on the lam and a silent dal. He holds both main readings sound, but prefers the doubled nun as the better known usage and because of a report he narrates through Ubayy ibn Ka'b that the Prophet ﷺ recited it doubled. Al-Baghawi names Abu Ja'far, Nafi' and Abu Bakr among those who read it light. For tusahibni, al-Baghawi and al-Qurtubi note Ya'qub's reading without the long a, tushibni in al-Qurtubi's vowelling, which al-Kisa'i explains as do not let me accompany you.",
            "bn": "শব্দটির পাঠ নিয়ে কারীদের মধ্যে ভিন্নতা আছে। তাবারী জানান, মদীনার অধিকাংশ কারী নূন হালকা করে লাদুনী পড়েন, কুফা ও বসরার অধিকাংশ পড়েন নূনে তাশদীদ দিয়ে, আর কুফার কেউ কেউ লামে পেশের আভাস রেখে ও দাল সাকিন করে। তাঁর মতে প্রধান দুটি পাঠই বিশুদ্ধ। তবু তিনি তাশদীদওয়ালা পাঠকে বেশি পছন্দ করেন, কারণ সেটাই বেশি প্রচলিত, আর উবাই ইবন কা'ব (রাঃ) সূত্রে তাঁর বর্ণিত এক রেওয়ায়েতে আছে যে নবী ﷺ এটি তাশদীদ দিয়ে পড়েছেন। বাগাভী হালকা পাঠের কারীদের মধ্যে আবু জা'ফর, নাফি' ও আবু বকরের নাম করেন। তুসাহিবনী শব্দে বাগাভী ও কুরতুবী ইয়াকুবের আলিফবিহীন পাঠ উল্লেখ করেন, কুরতুবীর হরকতে যা তুসহিবনী। কিসাঈ এর অর্থ করেন: আমাকে আপনার সঙ্গে থাকতে দেবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy on Us, Then on Musa",
          "bn": "আগে আমাদের উপর রহমত"
        },
        "p": [
          {
            "en": "A narration speaks to this very moment. Al-Baghawi relates it with his own chain running through Muslim, and al-Qurtubi quotes it as the wording in Sahih Muslim. It stands in Sahih Muslim 2380, in Ubayy ibn Ka'b's long account of the journey. After the boy's killing the text says: 'Thereupon Allah's Messenger (ﷺ) said: May Allah have mercy upon us and Moses. Had he shown patience he would have seen wonderful things, but fear of blame, with respect to his companion, seized him and he said: If I ask anything after this, keep not company with me.'",
            "bn": "ঠিক এই মুহূর্ত নিয়ে একটি রেওয়ায়েত আছে। বাগাভী নিজের সনদে মুসলিমের সূত্র ধরে তা বর্ণনা করেন, আর কুরতুবী একে সহীহ মুসলিমের ভাষ্য বলে উদ্ধৃত করেন। সহীহ মুসলিমের ২৩৮০ নম্বরে, উবাই ইবন কা'ব (রাঃ)-এর বর্ণিত সফরের দীর্ঘ বিবরণে এটি আছে। বালকটিকে হত্যার পর সেখানে বলা হয়েছে: 'তখন রাসূলুল্লাহ ﷺ বললেন: আল্লাহর রহমত আমাদের উপর এবং মূসার উপর। তিনি তাড়াহুড়ো না করলে বিস্ময়কর জিনিস দেখতেন। কিন্তু সঙ্গীর সামনে এক লজ্জা তাঁকে পেয়ে বসল, তাই বললেন: এরপর যদি কোনো বিষয়ে আপনাকে জিজ্ঞেস করি, তবে আমাকে আর সঙ্গী রাখবেন না।' (আমাদের অনুবাদ)"
          },
          {
            "en": "The quotation continues without a break: 'You will then have a valid excuse in my case, and had he (Moses) shown patience he would have seen many wonderful things. He (the narrator) said: Whenever he (the Holy Prophet) made mention of any Prophet, he always said: May there be mercy of Allah upon us and upon my brother so and so.' Muslim places the report in his Sahih. In the Arabic the remark opens with lawla annahu 'ajjala, had he not been in a hurry (our translation), and the word the English gives as fear of blame is dhamama.",
            "bn": "উদ্ধৃতিটি সেখান থেকেই চলতে থাকে: 'আমার ব্যাপারে আপনি ওজরের শেষ সীমায় পৌঁছে গেছেন। আর তিনি ধৈর্য ধরলে বিস্ময়কর জিনিস দেখতেন। বর্ণনাকারী বলেন: নবীদের কারও কথা উল্লেখ করলে তিনি নিজেকে দিয়ে শুরু করতেন: আল্লাহর রহমত আমাদের উপর এবং আমার অমুক ভাইয়ের উপর, আল্লাহর রহমত আমাদের উপর।' (আমাদের অনুবাদ) মুসলিম রেওয়ায়েতটি তাঁর সহীহ গ্রন্থে রেখেছেন। আরবিতে কথাটি শুরু হয় লাওলা আন্নাহু আজ্জালা দিয়ে, অর্থাৎ তিনি তাড়াহুড়ো না করলে। আর সঙ্গীর সামনে যে লজ্জার কথা এসেছে, আরবিতে সে শব্দ যামামা।"
          },
          {
            "en": "The order of the Prophet's ﷺ words matters as much as their content. Before he speaks of what Musa (AS) missed, he asks mercy for himself and only then for Musa, and the narrator adds that this was his habit whenever he mentioned a prophet. The wish for wonders unseen is set inside a prayer. Whatever the reader takes from the narration, it is offered from beside Musa, never from above him, and the first person it is applied to is the speaker himself.",
            "bn": "নবী ﷺ-এর কথার ক্রমটাও তার বিষয়বস্তুর মতোই গুরুত্বপূর্ণ। মূসা (আঃ) কী দেখা থেকে বঞ্চিত হলেন, সে কথা বলার আগে তিনি রহমত চান নিজের জন্য, তারপর মূসার জন্য। বর্ণনাকারী জানান, কোনো নবীর কথা উল্লেখ করলে এটাই ছিল তাঁর অভ্যাস। না-দেখা বিস্ময়ের আকাঙ্ক্ষাটা তাই রাখা আছে এক দোয়ার ভেতরে। পাঠক এ রেওয়ায়েত থেকে যা-ই নিন, তা নিতে হবে মূসার পাশে দাঁড়িয়ে, তাঁর উপরে দাঁড়িয়ে কখনো নয়। আর কথাটা প্রথম যাঁর উপর প্রযোজ্য, তিনি বক্তা নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shame Before a Companion",
          "bn": "সঙ্গীর সামনে লজ্জা"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops on the word dhamama. It has the same sense, he says, as madhamma, and it means tenderness and shame arising from the respect owed in a bond; the Arabs say, a madhamma took hold of me on your account. Then he gives its sense here: it is as if Musa (AS) felt ashamed of repeating his opposition, and of the sharpness with which his objection had come out. On this gloss the condition in the verse grows not from weariness with the teacher but from regard for him.",
            "bn": "কুরতুবী যামামা শব্দে এসে থামেন। তাঁর মতে এর অর্থ মাযাম্মার মতোই: কোনো সম্পর্কের মর্যাদা থেকে জন্মানো কোমলতা ও লজ্জা। আরবরা বলে, তোমার কারণে আমাকে মাযাম্মা পেয়ে বসেছে। এখানে এর অর্থ তিনি এভাবে দেন: মূসা (আঃ) যেন বারবার বিরোধিতা করায় লজ্জা পেলেন, আর আপত্তিটা যে কড়া ভাষায় বেরিয়ে এসেছিল, তাতেও। এই ব্যাখ্যায় আয়াতের শর্তটি শিক্ষকের প্রতি বিরক্তি থেকে আসেনি, এসেছে তাঁর প্রতি শ্রদ্ধা থেকে।"
          },
          {
            "en": "That is how this article reads Musa's words: as honesty about his own limit and as shame before a companion he respected. He had promised patience. He knew he had twice spoken against what he saw. Rather than ask to be borne with indefinitely, he named a limit and gave his companion the right to act on it. The Prophet ﷺ framed the moment with mercy for both, himself first, and nothing in the verse or the narration invites a reader to stand over Musa (AS) as his judge.",
            "bn": "এই লেখায় মূসার কথাগুলো পড়া হচ্ছে সেভাবেই: নিজের সীমা নিয়ে সততা, আর শ্রদ্ধেয় সঙ্গীর সামনে লজ্জা। তিনি ধৈর্যের কথা দিয়েছিলেন। জানতেন, দুবার চোখের দেখা নিয়ে মুখ খুলেছেন। অনির্দিষ্টকাল সহ্য করে যাওয়ার অনুরোধ না করে তিনি একটা সীমা ঠিক করলেন, আর সঙ্গীর হাতে দিলেন তা কার্যকর করার অধিকার। নবী ﷺ মুহূর্তটিকে বেঁধেছেন দুজনের জন্য রহমতের দোয়ায়, আগে নিজের জন্য। মূসা (আঃ)-এর বিচারক হয়ে দাঁড়ানোর কোনো আমন্ত্রণ আয়াতে নেই, রেওয়ায়েতেও নেই।"
          },
          {
            "en": "Two further reports circulate at this verse and are only noted here. At-Tabari, and Ibn Kathir after him, carry a shorter wording of the mercy remark through a chain that includes Hamza az-Zayyat. At-Tabari also relays, through two chains, a brief saying about what Musa (AS) felt at this point; one of the two ends with a Dawud who names no Companion. Neither is graded in the texts fetched for this verse, and nothing in this article rests on them. The wording quoted above is Muslim's.",
            "bn": "এ আয়াত প্রসঙ্গে আরও দুটি বর্ণনা পাওয়া যায়, এখানে শুধু তাদের উল্লেখ রইল। তাবারী, এবং তাঁর সূত্রে ইবন কাসীর, রহমতের ওই উক্তির একটি সংক্ষিপ্ত ভাষ্য এনেছেন এমন সনদে, যাতে হামযা আয-যাইয়াত আছেন। তাবারী আরও দুটি সনদে এ মুহূর্তে মূসা (আঃ)-এর মনের অবস্থা নিয়ে একটি ছোট উক্তি বর্ণনা করেন। তার একটি শেষ হয়েছে দাউদ নামের এক বর্ণনাকারীতে, যিনি কোনো সাহাবীর নাম নেননি। এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোতে এর কোনোটির মান উল্লেখ নেই, আর এই লেখার কিছুই এগুলোর উপর দাঁড়িয়ে নেই। উপরে উদ্ধৃত ভাষ্যটি মুসলিমের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hinge Between Two Tests",
          "bn": "দুই পরীক্ষার মাঝের কবজা"
        },
        "p": [
          {
            "en": "This verse sits between the second incident and the third. It looks back to the first promise of patience in 18:69 and to the plea not to be blamed in 18:73. It looks forward to the wall in 18:77, where the article on that verse reads the remark about a wage as the after-this that Musa (AS) speaks of here. The parting itself comes in 18:78, together with al-Khidr's promise to explain. Those belong to their own verses; here the terms of the parting are fixed in advance.",
            "bn": "আয়াতটি দ্বিতীয় আর তৃতীয় ঘটনার মাঝখানে দাঁড়িয়ে। পেছনে তাকালে দেখা যায় ১৮:৬৯ আয়াতে ধৈর্যের প্রথম প্রতিশ্রুতি, আর ১৮:৭৩ আয়াতে পাকড়াও না করার অনুরোধ। সামনে আছে ১৮:৭৭ আয়াতের দেয়াল। সে আয়াতের প্রবন্ধে পারিশ্রমিকের কথাটিকেই পড়া হয়েছে সেই 'এরপর' হিসেবে, যার কথা মূসা (আঃ) এখানে বলছেন। বিচ্ছেদ নিজে আসে ১৮:৭৮ আয়াতে, সঙ্গে খিযিরের ব্যাখ্যা দেওয়ার প্রতিশ্রুতি। সেগুলো নিজ নিজ আয়াতের আলোচ্য। এ আয়াত শুধু ঠিক করে দেয়, বিচ্ছেদ কোন শর্তে আসবে।"
          },
          {
            "en": "Al-Qurtubi also cites the shorter narration in al-Bukhari in which the Prophet ﷺ wishes that Musa had been patient so that more of their story might have been told; it is discussed at 18:77 and not repeated here. What this verse adds is the condition itself, spoken before the third test. Musa (AS) does not discover his limit after crossing it. He names it in advance, in words his companion can hold him to, and the verses that follow show the terms being kept.",
            "bn": "কুরতুবী বুখারীর ছোট রেওয়ায়েতটিও উল্লেখ করেন, যেখানে নবী ﷺ আকাঙ্ক্ষা করেছেন, মূসা যদি ধৈর্য ধরতেন, তবে তাঁদের কাহিনির আরও অনেক কিছু আমাদের শোনানো হতো। ১৮:৭৭ আয়াতের আলোচনায় সেটি এসেছে, এখানে আবার আনা হলো না। এ আয়াত যা যোগ করে, তা হলো শর্তটি নিজে, যা উচ্চারিত হয়েছে তৃতীয় পরীক্ষার আগেই। মূসা (আঃ) সীমা পেরিয়ে তবে নিজের সীমা আবিষ্কার করেননি। আগেই তা ঘোষণা করেছেন, এমন ভাষায় যা দিয়ে সঙ্গী তাঁকে ধরতে পারেন। পরের আয়াতগুলোতে দেখা যায়, শর্তটি রক্ষা করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Honest About One's Own Limit",
          "bn": "নিজের সীমা নিয়ে সৎ থাকা"
        },
        "p": [
          {
            "en": "The verse is short, and its lesson is practical. Musa (AS) had asked to learn, accepted conditions, and found them harder to keep than he expected. He did not renegotiate the terms in his own favour or argue that the teacher was being unreasonable. He set a limit on himself, clear enough that both could see when it had been reached, and he cleared his companion in advance of any blame for parting. That is a form of respect: the other person is not left to carry the awkwardness of ending things.",
            "bn": "আয়াতটি ছোট, শিক্ষাটা হাতে-কলমে। মূসা (আঃ) শিখতে চেয়েছিলেন, শর্ত মেনে নিয়েছিলেন, আর দেখলেন শর্তগুলো রাখা যতটা ভেবেছিলেন তার চেয়ে কঠিন। তিনি নিজের সুবিধামতো শর্ত বদলাতে চাননি, শিক্ষক অযৌক্তিক আচরণ করছেন এমন তর্কও তোলেননি। নিজের উপর একটা সীমা বেঁধে দিলেন, এতটা স্পষ্ট যে কখন তা পূর্ণ হলো দুজনেই দেখতে পাবেন। আর বিচ্ছেদের যেকোনো দোষ থেকে সঙ্গীকে আগেভাগেই মুক্ত করে দিলেন। এটাও এক ধরনের শ্রদ্ধা। সম্পর্ক শেষ করার অস্বস্তির বোঝা অন্যজনের কাঁধে চাপানো হয় না।"
          },
          {
            "en": "Everyone who sets out to learn, or to keep company with someone wiser, meets the moment when patience runs thin. The verse shows one way to meet it: admit the limit, name the terms honestly, and accept what follows without resentment. The narration places the reader beside Musa (AS), under the same prayer for mercy, rather than above him. The wish for what might have been seen is the Prophet's ﷺ; the honesty, and the shame that kept it clean, are Musa's.",
            "bn": "যে-ই শিখতে বের হন, কিংবা নিজের চেয়ে জ্ঞানী কারও সঙ্গ নেন, একসময় দেখেন ধৈর্য ফুরিয়ে আসছে। সে মুহূর্তের মোকাবিলার একটা পথ এ আয়াত দেখায়: সীমা স্বীকার করুন, শর্ত সৎভাবে বলে দিন, আর পরিণাম বিনা ক্ষোভে মেনে নিন। রেওয়ায়েতটি পাঠককে মূসা (আঃ)-এর উপরে নয়, তাঁর পাশে দাঁড় করায়, একই রহমতের দোয়ার নিচে। কী দেখা যেত, সে আকাঙ্ক্ষা নবী ﷺ-এর। আর সততা, সঙ্গে যে লজ্জা সেই সততাকে নির্মল রেখেছিল, তা মূসার।"
          }
        ]
      }
    ]
  },
  "18:77": {
    "sections": [
      {
        "h": {
          "en": "The Town That Refused",
          "bn": "যে জনপদ ফিরিয়ে দিল"
        },
        "p": [
          {
            "en": "After two trials at sea and on the road, the pair set out again, until they came to the people of a town and asked its people for food (18:77). At-Tabari reads istaṭʿamā plainly: they asked the townsfolk for food and to be taken in as guests, and were given neither. As-Sa'di glosses the same words as a request for hospitality that met with refusal. The Muyassar keeps to the surface: they sought food by way of a guest's welcome, and the town declined. Two prophets, worn from travel, are turned from the door.",
            "bn": "সমুদ্রে আর পথে দুটি পরীক্ষার পর দুজন আবার চলতে লাগলেন। চলতে চলতে এক জনপদে পৌঁছে তাঁরা সেখানকার লোকদের কাছে খাবার চাইলেন (১৮:৭৭)। তাবারী ইসতাত'আমা শব্দের সোজা অর্থ করেন: তাঁরা লোকদের কাছে খাবার চাইলেন, মেহমান হিসেবে থাকার জায়গাও চাইলেন, কিন্তু কোনোটাই পেলেন না। সা'দী একই শব্দের ব্যাখ্যা করেন মেহমানদারির আবেদন হিসেবে, যার জবাব এল প্রত্যাখ্যান। মুয়াসসার বাইরের অর্থেই থাকে: তাঁরা মেহমান হিসেবে খাবার চাইলেন, আর জনপদের লোকেরা দিতে অস্বীকার করল। পথের ক্লান্তিতে অবসন্ন দুজন নবীকে দরজা থেকে ফিরিয়ে দেওয়া হলো।"
          },
          {
            "en": "Where was this town? The commentators do not agree, and they say so openly. Al-Baghawi collects the names: Ibn Abbas said Antioch, Ibn Sirin said al-Ubulla, and it was reported from Abu Hurayra that it was a town in al-Andalus. Ma'arif al-Qur'an lists the same three reports and closes with, Allah knows best. At-Tabari, for his part, names al-Ayla. The disagreement is left standing, because nothing in the verse rests on the place. What the verse fixes is not the map but the conduct: a town that would not feed a stranger.",
            "bn": "এই জনপদ কোথায় ছিল? তাফসীরকারেরা একমত নন, আর সে কথা তাঁরা খোলাখুলিই বলেন। বাগভী নামগুলো একসঙ্গে এনেছেন: ইবন আব্বাস বলেছেন আন্তাকিয়া, ইবন সিরীন বলেছেন উবুল্লা, আর আবু হুরায়রা (রাঃ) থেকে বর্ণিত, সেটা ছিল আন্দালুসের এক জনপদ। মাআরিফুল কুরআনও এই তিনটি বর্ণনা এনে শেষে বলে, আল্লাহই ভালো জানেন। তাবারী আবার বলেন আইলা। মতভেদটা মেটানো হয়নি, কারণ আয়াতের কোনো কথাই জায়গাটার ওপর নির্ভর করে না। আয়াত মানচিত্র ঠিক করে দেয় না, ঠিক করে দেয় আচরণ: এমন এক জনপদ, যারা অচেনা মুসাফিরকে খেতে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Meanness the Prophet Named",
          "bn": "নবীর মুখে কৃপণ জনপদ"
        },
        "p": [
          {
            "en": "The refusal is not a small thing. Qatada, cited by al-Baghawi and al-Qurtubi, said the worst of towns are those that will not host a guest nor grant the traveler his right. Al-Qurtubi draws an inference: that hospitality here was a duty owed, and that Moses and al-Khiḍr asked only for what was theirs to ask. In the narration preserved from Ubayy ibn Ka'b, the town is described with a single hard word — li'ām, mean and miserly. The verse does not soften it; it lets the meanness stand named.",
            "bn": "খাবার না দেওয়াটা ছোট ব্যাপার নয়। বাগভী ও কুরতুবী কাতাদার কথা এনেছেন: সবচেয়ে নিকৃষ্ট জনপদ সেটাই, যারা মেহমানকে আশ্রয় দেয় না, মুসাফিরের হকও দেয় না। কুরতুবী এ থেকে বের করেন, এখানে মেহমানদারি ছিল তাদের ওপর পাওনা এক দায়িত্ব, আর মূসা (আঃ) ও খিদর কেবল নিজেদের প্রাপ্যটুকুই চেয়েছিলেন। উবাই ইবন কা'ব থেকে আসা বর্ণনায় জনপদটির জন্য একটাই কড়া শব্দ: লিআম, অর্থাৎ কৃপণ ও হীন। আয়াত কথাটা নরম করে না; কৃপণতাকে তার নাম ধরেই রেখে দেয়।"
          },
          {
            "en": "This needs saying plainly, in both directions. The verse describes what one town did on one day, and its stinginess earns the Qur'an's plain report. It licenses nothing against any living town, people or place — no reader may take al-Ubulla or al-Ayla, or any modern city, as a people to think ill of. The mirror turns the other way instead. It asks whether my own door opens to the traveler and the stranger, or whether I too would let a guest pass hungry and call it prudence.",
            "bn": "কথাটা দুই দিক থেকেই সোজাসুজি বলা দরকার। আয়াত বলছে একটি জনপদ এক দিনে কী করেছিল, আর তাদের কৃপণতার কথা কুরআন খোলাখুলিই জানিয়ে দেয়। কিন্তু এ থেকে আজকের কোনো জনপদ, জাতি বা জায়গার বিরুদ্ধে কিছু বলার অনুমতি মেলে না। উবুল্লা বা আইলা, কিংবা আধুনিক কোনো শহরের মানুষকে খারাপ ভাবার অধিকার কোনো পাঠকের নেই। আয়নাটা বরং ঘুরে যায় নিজের দিকে। প্রশ্ন জাগে, আমার দরজা কি মুসাফির আর অচেনা মানুষের জন্য খোলে? নাকি আমিও মেহমানকে ক্ষুধার্ত ফিরিয়ে দিয়ে সেটাকে বিচক্ষণতা বলে চালাই?"
          }
        ]
      },
      {
        "h": {
          "en": "A Wall About to Fall",
          "bn": "পড়ো পড়ো এক দেয়াল"
        },
        "p": [
          {
            "en": "Then they found in the town a wall wanting to fall, so he set it straight (18:77). The Arabic gives the wall a will: yurīdu an yanqaḍḍa, it wants to collapse. At-Tabari explains yanqaḍḍa as to drop and cave in, the verb used when a house falls down, and the same root, he notes, is used of a star's plunge from the sky. The wall does not want anything, of course. The Qur'an lends it the language of intent only to say how near to falling it had come.",
            "bn": "তারপর তাঁরা সেই জনপদে এমন এক দেয়াল পেলেন, যা পড়ে যেতে চাইছিল; তখন তিনি সেটি সোজা করে দিলেন (১৮:৭৭)। আরবি বাক্যে দেয়ালের যেন নিজের ইচ্ছা আছে: ইউরীদু আন ইয়ানকাদ্দা, সে ভেঙে পড়তে চায়। তাবারী বলেন, ইয়ানকাদ্দা মানে ধসে পড়া; ঘর ভেঙে পড়লে এই ক্রিয়াই বলা হয়। তিনি আরও বলেন, আকাশ থেকে তারা খসে পড়ার বেলায়ও একই ধাতু ব্যবহার হয়। দেয়াল তো আসলে কিছু চায় না। কুরআন তাকে ইচ্ছার ভাষা দেয় শুধু এটুকু বোঝাতে যে দেয়ালটা পড়ে যাওয়ার কত কাছে এসে গিয়েছিল।"
          },
          {
            "en": "Al-Qurtubi treats this as a clear case of figurative speech in the Qur'an. The Prophet ﷺ himself, in the narration, glossed the wall as mā'il, leaning — and to al-Qurtubi that gloss is proof that the Qur'an speaks in majāz, figurative extension, which is the view of the majority. Any act that properly belongs to a living, speaking being, he says, becomes a borrowed image when it is pinned to a stone or a beast. It means the wall stood as a leaning man stands, on the very edge of going down.",
            "bn": "কুরতুবী একে কুরআনে রূপক ভাষার স্পষ্ট উদাহরণ মনে করেন। বর্ণনায় নবী ﷺ নিজেই দেয়ালটির ব্যাখ্যা দিয়েছেন মায়িল, অর্থাৎ হেলে পড়া। কুরতুবীর কাছে এই ব্যাখ্যাই প্রমাণ যে কুরআনে মাজায, মানে রূপক অর্থে কথা আছে, আর অধিকাংশ আলিমের মতও এটাই। তিনি বলেন, যে কাজ আসলে জীবিত ও কথা বলতে পারে এমন সত্তার, তা পাথর বা পশুর সঙ্গে জুড়লে সেটা ধার করা ছবি হয়ে যায়। অর্থাৎ দেয়ালটা দাঁড়িয়ে ছিল হেলে পড়া মানুষের মতো, পড়ে যাওয়ার একেবারে কিনারে।"
          },
          {
            "en": "Not every scholar accepted that reading, and al-Qurtubi records the disagreement rather than hiding it. Some, he reports — naming Abu Ishaq al-Isfarayini and Abu Bakr Muhammad ibn Dawud al-Asbahani — denied that there is any figurative speech in the Qur'an at all, holding that the speech of Allah is better carried on its literal sense. Al-Qurtubi does not force the question closed. He lays both positions side by side, which is the honest thing to do when the learned themselves divide.",
            "bn": "সব আলিম এই ব্যাখ্যা মানেননি, আর কুরতুবী মতভেদটা লুকাননি, লিখে রেখেছেন। তিনি নাম ধরে বলেন, আবু ইসহাক আল-ইসফারায়িনী ও আবু বকর মুহাম্মাদ ইবন দাউদ আল-আসবাহানীসহ কেউ কেউ মনে করতেন, কুরআনে রূপক ভাষা একেবারেই নেই; আল্লাহর কালামকে আক্ষরিক অর্থে নেওয়াই উত্তম। কুরতুবী জোর করে প্রশ্নটার মীমাংসা করেন না। তিনি দুই মতকেই পাশাপাশি রাখেন। আলিমরা নিজেরাই যেখানে দুই ভাগ, সেখানে এটাই সৎ কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "How He Set It Straight",
          "bn": "যেভাবে তিনি দাঁড় করালেন"
        },
        "p": [
          {
            "en": "How did al-Khiḍr restore it? Fa-aqāmahu, he set it up straight (18:77). At-Tabari and Ibn Kathir read this as returning the wall to an upright, sound state. As-Sa'di goes further and has him rebuild it new. Al-Baghawi gathers the reported details: Sa'id ibn Jubayr said al-Khiḍr wiped the wall with his hand and it stood; Ibn Abbas said he pulled it down and then sat rebuilding it; as-Suddi said he laid clay and raised the wall. The wordings differ; the deed is one.",
            "bn": "খিদর দেয়ালটা ঠিক করলেন কীভাবে? ফাআকামাহু, তিনি সেটি সোজা করে দাঁড় করালেন (১৮:৭৭)। তাবারী ও ইবন কাসীরের মতে এর মানে, দেয়ালটাকে আবার খাড়া ও মজবুত করে দেওয়া। সা'দী আরও এগিয়ে বলেন, তিনি দেয়ালটা নতুন করে গেঁথে দেন। বাগভী এ নিয়ে বর্ণিত খুঁটিনাটি একসঙ্গে এনেছেন: সাঈদ ইবন জুবায়র বলেছেন, খিদর হাত বুলিয়ে দিলেন আর দেয়াল দাঁড়িয়ে গেল; ইবন আব্বাস বলেছেন, তিনি দেয়ালটা ভেঙে ফেলে বসে বসে আবার গাঁথলেন; সুদ্দী বলেছেন, কাদা লেপে দেয়াল তুললেন। বর্ণনার ভাষা আলাদা, কাজটা একই।"
          },
          {
            "en": "The narration from Ubayy ibn Ka'b keeps the most vivid picture: al-Khiḍr set the wall up with his own hand, passing his hand over it until it stood. Ibn Kathir marks this as something extraordinary — a wall on the point of falling made upright by a touch. Al-Qurtubi passes on a further report from Wahb ibn Munabbih that the wall stood a hundred cubits high, a detail he records without leaning on it. However tall it was, the striking thing is what it cost the townsfolk: nothing at all.",
            "bn": "উবাই ইবন কা'ব থেকে আসা বর্ণনায় ছবিটা সবচেয়ে জীবন্ত: খিদর নিজ হাতে দেয়ালটা দাঁড় করালেন, হাত বুলাতে বুলাতে সেটা খাড়া হয়ে গেল। ইবন কাসীর একে অসাধারণ এক ঘটনা বলেছেন: পড়ো পড়ো দেয়াল কেবল হাতের ছোঁয়ায় সোজা হয়ে গেল। কুরতুবী ওয়াহব ইবন মুনাব্বিহ থেকে আরেকটি বর্ণনাও এনেছেন, দেয়ালটা নাকি ১০০ হাত উঁচু ছিল; তবে এই তথ্যের ওপর তিনি ভর দেননি। দেয়াল যত উঁচুই হোক, আসল চমকের কথা হলো, জনপদের লোকদের এতে কিছুই খরচ হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Serving Those Who Refused",
          "bn": "যারা ফিরিয়ে দিল, তাদেরই সেবা"
        },
        "p": [
          {
            "en": "Hold the two scenes together, because the verse means them to be held. The same townsfolk who would not spare a meal now have their broken wall raised for them, free, by the very guest they turned away. Al-Khiḍr answers a refusal of bread with a work of repair. There is no scolding, no favor withdrawn, no settling of the score. The hands that were denied food do the town a kindness the town never asked for and would never repay.",
            "bn": "দুটো দৃশ্য পাশাপাশি রাখুন, কারণ আয়াত সেটাই চায়। যে জনপদের লোকেরা এক বেলা খাবারও দিল না, তাদেরই ভাঙা দেয়াল বিনা পয়সায় গেঁথে দিলেন সেই মেহমান, যাঁকে তারা ফিরিয়ে দিয়েছিল। রুটি না পাওয়ার জবাব খিদর দিলেন মেরামত করে দিয়ে। কোনো বকাঝকা নেই, কোনো অনুগ্রহ ফিরিয়ে নেওয়া নেই, শোধ তোলারও চেষ্টা নেই। যে হাত খাবার পায়নি, সেই হাতই জনপদের এমন উপকার করল, যা তারা কখনো চায়নি, কখনো শোধও করবে না।"
          },
          {
            "en": "This is the harder half of the story to live. It is easy to be generous to those who are generous back; the pull of fairness says withhold from those who withheld from you. The scene shows a servant of Allah who does not keep that account. His good is not a reply to their good, and so their refusal cannot switch it off. Whatever wisdom lay beneath the wall — and a wisdom did — the surface already teaches a way of carrying an insult.",
            "bn": "গল্পের এই অর্ধেকটা জীবনে মেনে চলাই কঠিন। যে উদার, তার সঙ্গে উদার হওয়া সহজ; ন্যায্যতার টান বলে, যে আমাকে দেয়নি, আমিও তাকে দেব না। এই দৃশ্যে দেখা যায় আল্লাহর এমন এক বান্দাকে, যিনি সেই হিসাব রাখেন না। তাঁর ভালো কাজ তাদের ভালোর জবাব ছিল না, তাই তাদের ফিরিয়ে দেওয়াও সেটা থামাতে পারেনি। দেয়ালের নিচে যে হিকমতই লুকানো থাকুক, আর সত্যিই একটা হিকমত ছিল, বাইরে যা দেখা যায় তা থেকেই শেখা যায় অপমান কীভাবে সয়ে নিতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "If You Wished, a Wage",
          "bn": "চাইলে মজুরি নিতে পারতেন"
        },
        "p": [
          {
            "en": "Then Moses speaks: if you wished, you could have taken a wage for it (18:77). It is the most reasonable sentence in the passage. They are hungry, the town has just refused them, and here is honest labor given away. Ibn Kathir spells out the logic: since they would not host us, you ought not to have worked for them for free. Al-Baghawi puts the same thought in Moses's mouth — you know we are starving and that these people gave us nothing, so you might have taken payment for your work.",
            "bn": "তারপর মূসা (আঃ) বললেন: আপনি চাইলে এর জন্য পারিশ্রমিক নিতে পারতেন (১৮:৭৭)। পুরো ঘটনায় এর চেয়ে যুক্তিসংগত কথা আর নেই। তাঁরা ক্ষুধার্ত, জনপদ এইমাত্র তাঁদের ফিরিয়ে দিয়েছে, অথচ সৎ পরিশ্রমটা বিনা পয়সায় দিয়ে দেওয়া হলো। ইবন কাসীর যুক্তিটা খুলে বলেন: ওরা যখন আমাদের মেহমানদারি করেনি, তখন ওদের জন্য বিনা মজুরিতে খাটা আপনার উচিত হয়নি। বাগভীও একই ভাবনা মূসা (আঃ)-এর মুখে দিয়েছেন: আপনি তো জানেন আমরা অভুক্ত, আর এরা আমাদের কিছুই দেয়নি; তাই কাজের বিনিময়ে মজুরি নিতে পারতেন।"
          },
          {
            "en": "At-Tabari records two ways of hearing the wage. On one reading, Moses means food: take a payment so that they feed us, since they have refused us hospitality. On the other, he means compensation for the labor itself, a fair return for setting the leaning wall right. Either way the instinct is the same — value was given and none was asked back, and Moses, seeing hunger and a fair day's work, wants the ledger balanced. It is exactly how sound human judgment reasons.",
            "bn": "তাবারী মজুরির কথাটার দুটি অর্থ উল্লেখ করেন। এক অর্থে মূসা (আঃ) খাবারের কথা বলছেন: কিছু পারিশ্রমিক নিন, যাতে ওরা আমাদের খাওয়ায়, কারণ ওরা তো মেহমানদারি করতে রাজি হয়নি। আরেক অর্থে তিনি বলছেন খোদ কাজের বিনিময়ের কথা, হেলে পড়া দেয়াল সোজা করার ন্যায্য প্রতিদান। যেটাই হোক, মনের টানটা একই: কাজ করে দেওয়া হলো অথচ বিনিময়ে কিছু চাওয়া হলো না। ক্ষুধা আর সারা দিনের সৎ খাটুনি দেখে মূসা (আঃ) হিসাবটা মেলাতে চান। সুস্থ মানুষের বিবেচনা ঠিক এভাবেই ভাবে।"
          },
          {
            "en": "Al-Qurtubi reads the wage from another angle. Moses's words, he says, show that hiring for a wage is lawful — it is the practice of prophets and of the righteous, not something beneath them. And he draws a fine distinction: this sentence came from Moses as an offer, a suggestion of what might be done, not as the sharp objection he had raised at the ship and the boy. Yet an offer, gently made, was still a speaking-out where he had promised silence.",
            "bn": "কুরতুবী মজুরির বিষয়টা দেখেন আরেক দিক থেকে। তিনি বলেন, মূসা (আঃ)-এর কথা থেকে বোঝা যায়, মজুরির বিনিময়ে কাজ করা বৈধ; এটা নবী ও নেককারদেরই রীতি, তাঁদের জন্য ছোট কাজ নয়। তিনি একটা সূক্ষ্ম পার্থক্যও দেখান: মূসা (আঃ)-এর এই কথাটা ছিল প্রস্তাব, কী করা যেত তার একটা পরামর্শ। নৌকা আর বালকের বেলায় যেমন কড়া আপত্তি তুলেছিলেন, এটা তেমন নয়। তবু নরম করে বলা প্রস্তাবও মুখ খোলাই, অথচ তিনি চুপ থাকার ওয়াদা করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Road Divided",
          "bn": "কেন পথ আলাদা হলো"
        },
        "p": [
          {
            "en": "At the ship and the boy, Moses had objected and then asked to be excused; after the boy he set his own terms: if I ask you about anything after this, then do not keep me with you (18:76). The wall is the after-this. His word about the wage, offer though it was, is the question that lands against the line he himself had drawn. In the next verse al-Khiḍr answers only, this is the parting between me and you (18:78). The road that two men walked together now divides.",
            "bn": "নৌকা ও বালকের বেলায় মূসা (আঃ) আপত্তি করেছিলেন, তারপর মাফ চেয়েছিলেন। বালকের ঘটনার পর তিনি নিজেই শর্ত দিলেন: এরপর যদি আমি আপনাকে কোনো বিষয়ে জিজ্ঞেস করি, তাহলে আর আমাকে সঙ্গে রাখবেন না (১৮:৭৬)। দেয়ালের ঘটনাই সেই 'এরপর'। মজুরি নিয়ে তাঁর কথাটা প্রস্তাব হলেও সেটাই ছিল সেই প্রশ্ন, যা তাঁর নিজের টেনে দেওয়া সীমা পেরিয়ে গেল। পরের আয়াতে খিদর শুধু বলেন, এখানেই আপনার সাথে আমার বিচ্ছেদ (১৮:৭৮)। দুজন যে পথ একসঙ্গে হেঁটেছিলেন, তা এবার দুই দিকে ভাগ হয়ে যায়।"
          },
          {
            "en": "Al-Qurtubi preserves a searching remark from Ibn Abbas about why this last time was the one that parted them. Moses's words at the ship and the boy, he said, were for the sake of Allah — protests against an apparent drowning and killing. His word at the wall was for himself, seeking a thing of this world, a wage and a meal. That, Ibn Abbas held, was the cause of the parting. The explanation al-Khiḍr promises is still to come; the tension here is not yet resolved, only named.",
            "bn": "কেন এই শেষবারেই দুজন আলাদা হয়ে গেলেন, এ নিয়ে ইবন আব্বাসের একটি গভীর কথা কুরতুবী সংরক্ষণ করেছেন। ইবন আব্বাস বলেছেন, নৌকা ও বালকের বেলায় মূসা (আঃ)-এর কথা ছিল আল্লাহর জন্য: বাহ্যত নৌকা ডুবিয়ে দেওয়া আর হত্যার বিরুদ্ধে প্রতিবাদ। দেয়ালের বেলায় তাঁর কথা ছিল নিজের জন্য, দুনিয়ার একটা জিনিস চাওয়া: মজুরি আর খাবার। ইবন আব্বাসের মতে এটাই ছিল বিচ্ছেদের কারণ। খিদর যে ব্যাখ্যার ওয়াদা দেন, তা এখনো আসেনি। এখানে টানাপোড়েনটা মেটেনি, শুধু তার নাম দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Narration and the Wish",
          "bn": "বর্ণনা ও এক আক্ষেপ"
        },
        "p": [
          {
            "en": "The whole journey is preserved in one long, sound narration in Sahih al-Bukhari, told by Ibn Abbas from Ubayy ibn Ka'b from the Prophet ﷺ. Its closing scene matches the verse: they came to a town whose people would not feed them or take them in, and found a wall about to collapse, which al-Khiḍr set upright with a pass of his hand; Moses said, if you had wished, you could have taken wages for it. Al-Bukhari places it among his sound reports.",
            "bn": "পুরো সফরের কাহিনি সহীহ বুখারীতে একটি দীর্ঘ, সহীহ বর্ণনায় সংরক্ষিত আছে। ইবন আব্বাস বর্ণনা করেছেন উবাই ইবন কা'ব থেকে, তিনি নবী ﷺ থেকে। এর শেষ দৃশ্য আয়াতের সঙ্গে মিলে যায়: তাঁরা এক জনপদে এলেন, যার লোকেরা তাঁদের খেতেও দিল না, আশ্রয়ও দিল না। সেখানে তাঁরা পড়ো পড়ো এক দেয়াল পেলেন, খিদর হাত বুলিয়ে সেটা সোজা করে দিলেন। মূসা (আঃ) বললেন, আপনি চাইলে এর জন্য মজুরি নিতে পারতেন। বুখারী বর্ণনাটি তাঁর সহীহ হাদিসগুলোর মধ্যেই রেখেছেন।"
          },
          {
            "en": "The narration ends on a wish from the Prophet ﷺ: may Allah have mercy on Moses — we would have wished that he had been patient, so that Allah might have told us more of their story. The parting is also a door closing on knowledge we do not get. Al-Khiḍr's next words promise the meaning behind the ship, the boy and the wall (18:78). That meaning belongs to the verses ahead. Here the lesson is the tension itself: service without reward, and a judgment made before the reason is known.",
            "bn": "বর্ণনাটি শেষ হয় নবী ﷺ-এর এক আক্ষেপে: আল্লাহ মূসার প্রতি রহম করুন, আমাদের মন চাইছিল তিনি যদি ধৈর্য ধরতেন, তাহলে আল্লাহ তাঁদের কাহিনির আরও কিছু আমাদের জানাতেন। তাই এই বিচ্ছেদের সঙ্গে সঙ্গে এমন এক জ্ঞানের দরজাও বন্ধ হয়ে যায়, যা আমাদের আর জানা হলো না। খিদরের পরের কথায় নৌকা, বালক আর দেয়ালের পেছনের অর্থ বলে দেওয়ার ওয়াদা আছে (১৮:৭৮)। সেই অর্থ সামনের আয়াতগুলোর বিষয়। এখানে শিক্ষাটা এই টানাপোড়েনেই: প্রতিদান ছাড়া সেবা, আর কারণ জানার আগেই রায় দিয়ে ফেলা।"
          }
        ]
      }
    ]
  },
  "18:80": {
    "sections": [
      {
        "h": {
          "en": "Two Believers and a Son",
          "bn": "দুই মুমিন ও এক সন্তান"
        },
        "p": [
          {
            "en": "Wa-amma al-ghulamu: and as for the boy. Having explained the ship in 18:79, al-Khidr turns to the second deed, which Musa (AS) had called a terrible thing in 18:74. That scene is not retold here; the verse gives only its reason. As-Sa'di fills in the missing words, the boy whom I killed, and the Muyassar does the same: the boy I killed was, in Allah's knowledge, a disbeliever, while his father and mother were believers.",
            "bn": "ওয়া আম্মাল গুলামু: আর বালকটির ব্যাপার। ১৮:৭৯ আয়াতে নৌকার ব্যাখ্যা শেষ করে খিযির এবার দ্বিতীয় ঘটনায় আসেন। এটিকেই মূসা (আঃ) ১৮:৭৪ আয়াতে গুরুতর অন্যায় বলেছিলেন। ঘটনাটা এখানে আর বলা হয় না, আয়াত শুধু তার কারণটুকু দেয়। সা'দী মাঝখানের ফাঁকা কথাটা জুড়ে দেন: যে বালককে আমি হত্যা করেছি। মুয়াসসারও তাই করে: যে বালককে আমি হত্যা করেছি, আল্লাহর জ্ঞানে সে ছিল কাফির, আর তার বাবা-মা ছিলেন মুমিন।"
          },
          {
            "en": "The order of the explanation is worth noticing. The first fact al-Khidr offers is not about the boy at all but about his parents: fa-kana abawahu mu'minayn, his parents were believers. The dual gathers mother and father under one description, and everything that follows is measured against them: what the boy would do to them, and in 18:81 what their Lord would give them in his place. The reason is told from the side of the two who would grieve.",
            "bn": "ব্যাখ্যার ক্রমটা খেয়াল করার মতো। খিযির প্রথম যে তথ্য দেন, তা বালককে নিয়ে নয়, তার মা-বাবাকে নিয়ে: ফাকানা আবাওয়াহু মু'মিনাইন, তার মা-বাবা ছিলেন মুমিন। দ্বিবচনের শব্দটি মা আর বাবাকে একই পরিচয়ে বেঁধে দেয়। এরপর যা কিছু আসে, সবই মাপা হয় তাঁদের দিক থেকে। বালক তাঁদের কী করত, আর ১৮:৮১ আয়াতে তাঁদের রব তার বদলে তাঁদের কী দেবেন। কারণটা বলা হচ্ছে সেই দুজনের দিক থেকে, যাঁরা শোক পাবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings From Two Codices",
          "bn": "দুই মুসহাফের পাঠ"
        },
        "p": [
          {
            "en": "At-Tabari's paraphrase puts the point in one line: the boy was a disbeliever and his parents believers. The commentators said the same, he adds, and it is mentioned in some of the readings. He then gives Qatadah, by two chains: in the harf of Ubayy the verse ran wa-amma al-ghulamu fa-kana kafiran wa-kana abawahu mu'minayn, as for the boy, he was a disbeliever, and his parents were believers. Al-Baghawi records the same wording as the reading of Ibn Abbas.",
            "bn": "তাবারী একটি বাক্যে আয়াতের সারকথা বলেন: বালকটি ছিল কাফির, আর তার মা-বাবা মুমিন। তাফসীরকারেরাও এ কথাই বলেছেন, তিনি যোগ করেন, আর কোনো কোনো পাঠে এটি সরাসরি আছে। তারপর তিনি দুটি সনদে কাতাদার বর্ণনা আনেন: উবাই (রাঃ)-এর পাঠে আয়াতটি ছিল ওয়া আম্মাল গুলামু ফাকানা কাফিরান ওয়া কানা আবাওয়াহু মু'মিনাইন, অর্থাৎ বালকটি ছিল কাফির, আর তার মা-বাবা ছিলেন মুমিন। বাগাভী হুবহু এই শব্দগুলো ইবন আব্বাস (রাঃ)-এর পাঠ হিসেবে উল্লেখ করেন।"
          },
          {
            "en": "The same words surface in Sahih al-Bukhari (4726), in the long narration of the journey through Sa'id ibn Jubayr. Among the explanatory remarks woven into its telling stand the words his parents were believers, and he was a disbeliever, followed by a gloss on how he would overwhelm them. The passage does not mark these remarks as the Prophet's ﷺ own words, and al-Baghawi credits the gloss to Sa'id ibn Jubayr.",
            "bn": "সহীহ বুখারীতেও (৪৭২৬) এই শব্দগুলো পাওয়া যায়। সেখানে আছে সাঈদ ইবন জুবাইরের সূত্রে সফরের দীর্ঘ বর্ণনাটি। বর্ণনার ফাঁকে ফাঁকে যে ব্যাখ্যামূলক মন্তব্য গাঁথা আছে, তার মধ্যে রয়েছে: তার মা-বাবা ছিলেন মুমিন, আর সে ছিল কাফির। এর পরেই আছে সে কীভাবে তাঁদের উপর চেপে বসত, তার ব্যাখ্যা। বর্ণনাটি এই মন্তব্যগুলোকে নবী ﷺ-এর নিজের কথা বলে চিহ্নিত করে না। আর বাগাভী ব্যাখ্যাটি সাঈদ ইবন জুবাইরের বলে উল্লেখ করেন।"
          },
          {
            "en": "A second variant touches the verb. At-Tabari says that in the codex of Abd Allah ibn Mas'ud it read fa-khafa rabbuka, so your Lord feared. Al-Qurtubi records the same reading from Ibn Mas'ud, with a report that Ubayy read fa-'alima rabbuka, so your Lord knew. The text recited in the mushaf is the one given above. Both variants make the fearing or knowing Allah's.",
            "bn": "আরেকটি পাঠভেদ ক্রিয়াপদটিকে নিয়ে। তাবারী বলেন, আবদুল্লাহ ইবন মাসঊদ (রাঃ)-এর মুসহাফে ছিল ফাখাফা রাব্বুকা, অর্থাৎ আপনার রব আশঙ্কা করলেন। কুরতুবীও ইবন মাসঊদের এই পাঠ উল্লেখ করেন, সঙ্গে একটি বর্ণনা আনেন যে উবাই পড়তেন ফাআলিমা রাব্বুকা, অর্থাৎ আপনার রব জানলেন। মুসহাফে যে পাঠ তিলাওয়াত করা হয়, তা উপরে দেওয়া পাঠটিই। দুটি পাঠভেদেই আশঙ্কা বা জানাটা আল্লাহর।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Voice Says We",
          "bn": "‘আমরা’ বলছেন কে"
        },
        "p": [
          {
            "en": "Fa-khashina is first person plural: so we feared. Al-Qurtubi sets out two views of whose word it is. One holds that it is al-Khidr's own speech. This, he says, is what the flow of the passage supports, and it is the view of many commentators; the sense is we were afraid that he would burden them. On this view, he adds, Allah had permitted al-Khidr to use his judgement in taking a life in this particular way.",
            "bn": "ফাখাশীনা: তাই আমরা আশঙ্কা করলাম। ক্রিয়াটি এসেছে ‘আমরা’-র মুখে। কথাটা কার, এ নিয়ে কুরতুবী দুটি মত উল্লেখ করেন। একটি মত হলো, এটি খিযিরের নিজের কথা। তাঁর ভাষায়, প্রসঙ্গের ধারা এ মতের পক্ষে সাক্ষ্য দেয়, আর অনেক তাফসীরকার এ মতই পোষণ করেন। তখন অর্থ দাঁড়ায়: আমরা ভয় পেলাম, সে তাঁদের উপর চেপে বসবে। এ মত অনুযায়ী, তিনি যোগ করেন, এই বিশেষ ক্ষেত্রে প্রাণ নেওয়ার ব্যাপারে আল্লাহ খিযিরকে নিজ বিবেচনায় কাজ করার অনুমতি দিয়েছিলেন।"
          },
          {
            "en": "The other view holds that the word is Allah's, and that al-Khidr voices it on His behalf. Under this view al-Qurtubi places at-Tabari's gloss, its meaning is we knew, and he adds that Ibn Abbas said the same. The readings of the previous section, your Lord feared and your Lord knew, lean the same way. Al-Qurtubi records both views without settling between them, and they are left here as he leaves them.",
            "bn": "অন্য মতটি হলো, কথাটি আল্লাহর, খিযির তাঁর পক্ষ থেকে তা বলছেন। কুরতুবী তাবারীর ব্যাখ্যাটি এই মতের অধীনেই রাখেন: এর অর্থ, আমরা জানলাম। সঙ্গে বলেন, ইবন আব্বাসও এমনটাই বলেছেন। আগের অংশের পাঠভেদ দুটি, আপনার রব আশঙ্কা করলেন আর আপনার রব জানলেন, একই দিকে ঝোঁকে। কুরতুবী দুটি মতই উল্লেখ করেন, কোনোটির পক্ষে রায় দেন না। এখানেও মত দুটি তেমনই রাখা হলো।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the passage in al-Khidr's voice. On either view the next verse keeps the same we, so we intended that their Lord should give them in exchange, and in 18:82 al-Khidr closes all three explanations with and I did not do it of my own accord. Whoever speaks the word, the knowledge behind the act came from Allah.",
            "bn": "মাআরিফুল কুরআন অংশটি খিযিরের কণ্ঠেই পড়ে। যে মতই নেওয়া হোক, পরের আয়াতেও একই ‘আমরা’ থাকে: তাই আমরা চাইলাম, তাঁদের রব তাঁদের এর বদলে দান করুন। আর ১৮:৮২ আয়াতে তিনটি ব্যাখ্যাই খিযির শেষ করেন এ কথায়: আমি এর কোনোটিই নিজের ইচ্ছায় করিনি। কথাটা যাঁরই হোক, কাজের পেছনের জ্ঞান এসেছিল আল্লাহর কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Fearing Means Knowing",
          "bn": "আশঙ্কা যখন জানার অর্থে"
        },
        "p": [
          {
            "en": "Whoever's voice it is, fear sits strangely here, since it normally means dreading something uncertain. At-Tabari meets this head on. The Arabs, he writes, turn khashya and khawf to the sense of zann, supposing, and turn these words to the sense of knowing a thing that is grasped otherwise than through the senses and sight. So his paraphrase runs: we knew that he would overwhelm them. Al-Baghawi glosses fa-khashina in one word: fa-'alimna, so we knew.",
            "bn": "কথাটা যাঁরই হোক, এখানে আশঙ্কা শব্দটি একটু খটকা জাগায়। সাধারণত আশঙ্কা হয় অনিশ্চিত কিছু নিয়ে। তাবারী প্রশ্নটির সরাসরি জবাব দেন। আরবরা খাশইয়া আর খাওফ, অর্থাৎ ভয় ও আশঙ্কার শব্দ, ধারণা অর্থে ব্যবহার করে। আবার এমন জিনিসের জ্ঞান বোঝাতেও ব্যবহার করে, যা ইন্দ্রিয় বা চোখে দেখা ছাড়া অন্য পথে জানা যায়। তাই তাবারীর ব্যাখ্যায় আয়াতের অর্থ: আমরা জানলাম যে সে তাঁদের উপর চেপে বসবে। বাগাভী ফাখাশীনার ব্যাখ্যা দেন একটিমাত্র শব্দে: ফাআলিমনা, অর্থাৎ আমরা জানলাম।"
          },
          {
            "en": "Al-Qurtubi gives a Qur'anic parallel for fear standing for knowledge: illa an yakhafa alla yuqima hududa Allah, unless they both fear that they will not keep the limits of Allah, in 2:229. He then reports a second sense, khashya as dislike, as when one says I separated the two for fear that they would fight, meaning out of dislike of it. At-Tabari records the same view from a scholar of Arabic from Basra, who held that khashina here means karihna, we disliked, because Allah does not fear.",
            "bn": "ভয় শব্দ যে জ্ঞান অর্থে আসে, কুরতুবী তার একটি কুরআনি নজির দেন: ২:২২৯ আয়াতে ইল্লা আঁই ইয়াখাফা আল্লা ইউকীমা হুদূদাল্লাহ, যদি না তারা দুজন আশঙ্কা করে যে আল্লাহর সীমা রক্ষা করতে পারবে না। এরপর তিনি দ্বিতীয় একটি অর্থ উল্লেখ করেন: খাশইয়া মানে অপছন্দ। যেমন কেউ বলে, মারামারি করবে এই ভয়ে দুজনকে আলাদা করে দিলাম, অর্থাৎ মারামারিটা অপছন্দ বলে। তাবারীও বসরার এক আরবি ভাষাবিদের কাছ থেকে এ মত উল্লেখ করেন। তাঁর মতে এখানে খাশীনা মানে কারিহনা, আমরা অপছন্দ করলাম, কারণ আল্লাহ ভয় করেন না।"
          },
          {
            "en": "Ibn Atiyya, in al-Qurtubi, offers a third account while granting that the wording resists it: it is a figure of speech, meaning that people who knew the boy's state would have feared for the parents. The passage adds that the reading your Lord feared makes the figure plain, and likens it to la'alla and 'asa, perhaps and it may be, in Allah's speech: all such hope and fear is measured by the hearers addressed, not by Him.",
            "bn": "কুরতুবী ইবন আতিয়্যার একটি তৃতীয় ব্যাখ্যাও আনেন। ইবন আতিয়্যা নিজেই মানেন, আয়াতের শব্দ এ ব্যাখ্যা সহজে মেনে নেয় না। তবু তাঁর মতে এটি রূপক: বালকের আসল অবস্থা জানলে মানুষ মা-বাবার জন্য এমন আশঙ্কাই করত। অংশটিতে আরও বলা হয়েছে, আপনার রব আশঙ্কা করলেন পাঠটিতে রূপকটা স্পষ্ট। এর তুলনা আল্লাহর বাণীতে লাআল্লা আর আসা, অর্থাৎ হয়তো ও সম্ভবত। এ ধরনের সব আশা আর আশঙ্কা মাপা হয় সম্বোধিত শ্রোতাদের দিক থেকে, আল্লাহর দিক থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawn After Him by Love",
          "bn": "ভালোবাসার টানে তার পথে"
        },
        "p": [
          {
            "en": "An yurhiqahuma: that he would overwhelm them. At-Tabari glosses it as yughshiyahuma, he would cover them over, and al-Baghawi repeats the gloss, adding al-Kalbi's, he would load it on them. Al-Qurtubi has he would burden them and impose it on them. Tughyan, at-Tabari explains, is arrogance against Allah, and kufr is disbelief in Him. Ma'arif al-Qur'an adds rebellion against the parents themselves: a son who would harass them and cause them pain.",
            "bn": "আঁই ইউরহিকাহুমা: সে তাঁদের উপর চেপে বসবে। তাবারী এর ব্যাখ্যা দেন ইউগশিয়াহুমা, অর্থাৎ সে তাঁদের ঢেকে ফেলবে। বাগাভীও এ ব্যাখ্যা আনেন, সঙ্গে কালবীর ব্যাখ্যা: সে তাঁদের উপর এর বোঝা চাপিয়ে দেবে। কুরতুবীর ভাষায়: সে তাঁদের কষ্টে ফেলবে, এ ভার তাঁদের বইতে বাধ্য করবে। তাবারী বলেন, তুগইয়ান হলো আল্লাহর বিরুদ্ধে অহংকার, আর কুফর হলো তাঁকে অস্বীকার। মাআরিফুল কুরআন এর সঙ্গে যোগ করে মা-বাবার বিরুদ্ধেও বিদ্রোহের কথা: এমন ছেলে, যে তাঁদের জ্বালাতন করবে, কষ্ট দেবে।"
          },
          {
            "en": "How could one son overwhelm two believers with disbelief? Ibn Kathir answers that their love for him would carry them into following him in it. Al-Baghawi gives the same from Sa'id ibn Jubayr: that love for him would bring them to follow him in his religion, the gloss that also stands in Sahih al-Bukhari (4726). Al-Qurtubi puts it as his love casting them into following him, so that they would stray and take his religion for their own.",
            "bn": "একটিমাত্র ছেলে দুজন মুমিনকে কীভাবে কুফরে ঢেকে ফেলতে পারে? ইবন কাসীরের জবাব: ছেলের প্রতি ভালোবাসাই তাঁদের টেনে নিয়ে যেত তার পেছনে, কুফরের পথে। বাগাভী সাঈদ ইবন জুবাইরের কাছ থেকে একই কথা আনেন: তার ভালোবাসা তাঁদের বাধ্য করত তার ধর্ম মেনে নিতে। সহীহ বুখারীর (৪৭২৬) বর্ণনায় গাঁথা ব্যাখ্যাটিও এটাই। কুরতুবীর ভাষায়, ছেলের ভালোবাসা তাঁদের ঠেলে দিত তার অনুসরণে, ফলে তাঁরা পথ হারাতেন আর তার ধর্মকেই নিজেদের ধর্ম বানিয়ে নিতেন।"
          },
          {
            "en": "The Muyassar and as-Sa'di name a second cause beside love: their need of him. As-Sa'di adds a third, that he might drive them to it, and says it had been decreed of the boy that if he reached maturity he would overwhelm them so. Ma'arif al-Qur'an sums it up: he would endanger the very faith of his parents because of their love for him.",
            "bn": "মুয়াসসার আর সা'দী ভালোবাসার পাশে দ্বিতীয় একটি কারণ বলেন: ছেলের উপর তাঁদের নির্ভরতা। সা'দী তৃতীয় আরেকটি যোগ করেন, ছেলে হয়তো তাঁদের সে দিকে তাড়িয়ে নিত। তিনি বলেন, বালকের ব্যাপারে নির্ধারিত ছিল, সে প্রাপ্তবয়স্ক হলে এভাবেই তাঁদের উপর চেপে বসত। মাআরিফুল কুরআন সারকথা বলে: তাঁদের ভালোবাসার কারণেই সে মা-বাবার ঈমানকে বিপদে ফেলত।"
          }
        ]
      },
      {
        "h": {
          "en": "Stamped a Disbeliever",
          "bn": "কুফরের মোহর নিয়েই"
        },
        "p": [
          {
            "en": "The Prophet ﷺ himself spoke of this boy. Sahih Muslim (2662), from Ubayy ibn Ka'b through Ibn Abbas, records him saying: the boy whom al-Khidr killed was stamped a disbeliever, and had he lived he would have overwhelmed his parents with transgression and disbelief. Muslim places it in his Sahih and gives no further grading. At-Tabari relays it by his own chain, and Ibn Kathir cites his version.",
            "bn": "এই বালকের কথা নবী ﷺ নিজেই বলেছেন। সহীহ মুসলিম (২৬৬২) ইবন আব্বাসের সূত্রে উবাই ইবন কা'ব (রাঃ) থেকে বর্ণনা করে, রাসূলুল্লাহ ﷺ বলেছেন: খিযির যে বালককে হত্যা করেছিলেন, তার উপর কুফরের মোহর পড়েছিল। সে বেঁচে থাকলে তার মা-বাবাকে সীমালঙ্ঘন ও কুফরে ঢেকে ফেলত। মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে এনেছেন, আলাদা কোনো মান উল্লেখ করেননি। তাবারী নিজের সনদে হাদীসটি আনেন, আর ইবন কাসীর তাঁর সেই ভাষ্যটি উল্লেখ করেন।"
          },
          {
            "en": "Read beside the verse, the narration states plainly what the verse voices as fear: the verse says we feared that he would overwhelm them, and the narration says that had he lived he would have. Its closing words take up the verse's own, tughyanan wa-kufran. Al-Qurtubi notes that the word stamped supports the outward sense that the boy had not reached maturity, while allowing that it could be said of him as a grown youth; the article on 18:74 sets out that question.",
            "bn": "আয়াতের পাশে রেখে পড়লে দেখা যায়, আয়াত যা আশঙ্কার ভাষায় বলে, হাদীস তা বলে সোজা তথ্য হিসেবে। আয়াত বলে, আমরা আশঙ্কা করলাম সে তাঁদের উপর চেপে বসবে। হাদীস বলে, সে বেঁচে থাকলে তা-ই করত। হাদীসের শেষ শব্দ দুটিও আয়াতেরই: তুগইয়ানান ওয়া কুফরান। কুরতুবী বলেন, মোহর পড়ার কথাটি বাহ্যিক এই অর্থকে সমর্থন করে যে বালকটি তখনো প্রাপ্তবয়স্ক হয়নি। তবে তিনি এটাও সম্ভব মনে করেন যে কথাটি প্রাপ্তবয়স্ক অবস্থাতেই তার সম্পর্কে বলা। এ প্রশ্নের আলোচনা আছে ১৮:৭৪ আয়াতের প্রবন্ধে।"
          },
          {
            "en": "The narration speaks of one boy, the one al-Khidr killed, whose end was known to Allah and made known to His servant. It is no rule by which anyone may read a child's face, conduct or family. Nor does it open here the wider question of what becomes of children, which this verse does not raise. The commentators on this verse draw from it only what it says about this boy and these two parents.",
            "bn": "হাদীসটি একজন বালকের কথা বলে, যাকে খিযির হত্যা করেছিলেন। তার পরিণতি আল্লাহ জানতেন, আর তিনি তা তাঁর বান্দাকে জানিয়েছিলেন। কোনো শিশুর চেহারা, আচরণ বা পরিবার দেখে তার ভবিষ্যৎ পড়ে ফেলার কোনো নিয়ম এ হাদীস নয়। শিশুদের পরিণতি নিয়ে বড় প্রশ্নটিও এখানে খোলা হচ্ছে না, কারণ এ আয়াত সে প্রশ্ন তোলে না। এ আয়াতের তাফসীরকারেরা হাদীস থেকে কেবল এটুকুই নেন: এই বালক আর এই দুজন মা-বাবা সম্পর্কে তা কী বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Grief That Guarded Faith",
          "bn": "যে শোক ঈমান আগলে রাখল"
        },
        "p": [
          {
            "en": "As-Sa'di puts the reason in al-Khidr's mouth: so I killed him, because I had been shown that, to keep safe the religion of his believing parents, and what benefit could be greater than this? He does not hide the cost. It was, he grants, a harm to them and a cutting off of their line; but Allah would give them offspring better than him. That promise is the next verse, 18:81, one better in purity and nearer in mercy, and its article takes it up.",
            "bn": "সা'দী কারণটা খিযিরের মুখেই বসিয়ে দেন: তাই আমি তাকে হত্যা করেছি, কারণ আমাকে তা জানানো হয়েছিল, যাতে তার মুমিন মা-বাবার দ্বীন নিরাপদ থাকে। এর চেয়ে বড় উপকার আর কী হতে পারে? ক্ষতিটা তিনি লুকান না। তিনি মানেন, এতে তাঁদের কষ্ট হয়েছে, তাঁদের বংশধারাও কাটা পড়েছে। কিন্তু আল্লাহ তাঁদের এর চেয়ে উত্তম সন্তান দেবেন। সেই প্রতিশ্রুতিই পরের আয়াত ১৮:৮১: পবিত্রতায় আরও উত্তম, মমতায় আরও নিকটের একজন। সে আয়াতের প্রবন্ধে এ আলোচনা আছে।"
          },
          {
            "en": "Ibn Kathir relays Qatadah, whose words the article on 18:74 also gives: the parents rejoiced at his birth and grieved at his death, and had he lived he would have been their ruin. So let a person be content with Allah's decree, for what Allah decrees for a believer in what he dislikes is better for him than what He decrees in what he loves. Ibn Kathir then cites 2:216: it may be that you dislike a thing while it is good for you.",
            "bn": "ইবন কাসীর কাতাদার কথা আনেন, যা ১৮:৭৪ আয়াতের প্রবন্ধেও আছে: ছেলেটি জন্মালে মা-বাবা খুশি হয়েছিলেন, মারা গেলে শোক করেছিলেন। অথচ সে বেঁচে থাকলে তাঁদের সর্বনাশ হতো। তাই মানুষের উচিত আল্লাহর ফায়সালায় সন্তুষ্ট থাকা। মুমিনের অপছন্দের বিষয়ে আল্লাহ যা ফায়সালা করেন, তা তার জন্য পছন্দের বিষয়ে করা ফায়সালার চেয়েও ভালো। এরপর ইবন কাসীর ২:২১৬ আয়াত উল্লেখ করেন: হতে পারে তোমরা এমন কিছু অপছন্দ করো, যা তোমাদের জন্য কল্যাণকর।"
          },
          {
            "en": "Ibn Kathir also cites a narration he calls sound on this theme, naming no collection, so it is not quoted here. A narration on that theme which is confirmed, though none of these commentators attaches it to the verse, is in Sahih Muslim (2999), from Suhayb: How wonderful is the affair of the believer! All of his affair is good, and that is so for no one but the believer. If good fortune befalls him he gives thanks, and it is good for him; if hardship befalls him he is patient, and it is good for him.",
            "bn": "এ বিষয়ে ইবন কাসীর আরেকটি বর্ণনার কথা বলেন, যাকে তিনি সহীহ বলেন। কিন্তু কোন গ্রন্থের, তা বলেননি, তাই এখানে তার শব্দ দেওয়া হলো না। একই বিষয়ে প্রমাণিত একটি বর্ণনা আছে সহীহ মুসলিমে (২৯৯৯), সুহাইব (রাঃ) থেকে। এ তাফসীরকারদের কেউ অবশ্য একে এই আয়াতের সঙ্গে যুক্ত করেননি। রাসূলুল্লাহ ﷺ বলেছেন: মুমিনের ব্যাপারটা কত বিস্ময়কর! তার সব কিছুই কল্যাণকর, আর মুমিন ছাড়া আর কারও বেলায় এমন নয়। সুখ এলে সে শোকর করে, তা তার জন্য কল্যাণ। কষ্ট এলে সে সবর করে, তা-ও তার জন্য কল্যাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Shown to Him Alone",
          "bn": "জানানো হয়েছিল শুধু তাঁকেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. Al-Khidr acted on knowledge that Allah gave to him in particular, about this one boy. The Muyassar says the boy was a disbeliever in Allah's knowledge; as-Sa'di has al-Khidr say he acted because he had been shown it; al-Qurtubi, on the view that the words are al-Khidr's, says Allah had permitted him to act in this particular way; and al-Khidr himself says in 18:82 that he did none of it of his own accord.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। খিযির কাজ করেছিলেন এমন জ্ঞানের ভিত্তিতে, যা আল্লাহ বিশেষভাবে তাঁকেই দিয়েছিলেন, একটিমাত্র বালক সম্পর্কে। মুয়াসসার বলে, বালকটি ছিল আল্লাহর জ্ঞানে কাফির। সা'দীর ভাষ্যে খিযির বলেন, তাঁকে তা জানানো হয়েছিল বলেই তিনি কাজটি করেছেন। কথাটি খিযিরের, এই মত অনুযায়ী কুরতুবী বলেন, এই বিশেষ ক্ষেত্রে আল্লাহ তাঁকে অনুমতি দিয়েছিলেন। আর খিযির নিজেই ১৮:৮২ আয়াতে বলেন, এর কোনোটিই তিনি নিজের ইচ্ছায় করেননি।"
          },
          {
            "en": "So the verse licenses no one to harm anyone on foreknowledge, suspicion or a reading of character. No parent, teacher, ruler or self-appointed guardian of faith may lift a hand against a child or an adult because of what they think that person will become. No one today can claim knowledge of that kind, and fear for someone's future is never a warrant. The article on 18:74 gives Ibn Abbas's answer to a letter on exactly this point, and it shuts the door.",
            "bn": "তাই ভবিষ্যৎ জানার দাবি, সন্দেহ বা কারও স্বভাব দেখে আন্দাজ, কোনো কিছুর জোরেই এ আয়াত কাউকে কারও ক্ষতি করার অনুমতি দেয় না। মা-বাবা, শিক্ষক, শাসক কিংবা নিজেকে ঈমানের পাহারাদার ভাবা কেউই কোনো শিশু বা বড় মানুষের গায়ে হাত তুলতে পারে না এই ভেবে যে সে ভবিষ্যতে কেমন হবে। এমন জ্ঞানের দাবি আজ কেউ করতে পারে না। আর কারও ভবিষ্যৎ নিয়ে আশঙ্কা কখনো কোনো কাজের বৈধতা দেয় না। ঠিক এ প্রশ্নে ইবন আব্বাস (রাঃ) একটি চিঠির যে জবাব দিয়েছিলেন, তা আছে ১৮:৭৪ আয়াতের প্রবন্ধে। সে জবাব এ দরজা বন্ধ করে দেয়।"
          },
          {
            "en": "Nor is the verse a verdict on any family whose child goes astray. It calls these parents believers, and the danger it describes would have reached them through their love for him. A believing home can raise a child who rebels. What it asks of the reader is to watch where their own loves are leading, and to leave to Allah what only Allah knows.",
            "bn": "কোনো পরিবারের সন্তান বিপথে গেলে এ আয়াত সে পরিবারের বিরুদ্ধে কোনো রায়ও নয়। আয়াত এই মা-বাবাকে মুমিন বলেছে। যে বিপদের কথা বলেছে, তা তাঁদের কাছে আসত ছেলের প্রতি ভালোবাসার পথ ধরে। মুমিনের ঘরেও বিদ্রোহী সন্তান বড় হতে পারে। আয়াতটি পাঠকের কাছে চায়: নিজের ভালোবাসাগুলো কোন দিকে নিয়ে যাচ্ছে তা খেয়াল রাখা, আর যা কেবল আল্লাহ জানেন তা আল্লাহর হাতেই ছেড়ে দেওয়া।"
          }
        ]
      }
    ]
  },
  "18:82": {
    "sections": [
      {
        "h": {
          "en": "The Wall Speaks Last",
          "bn": "দেয়ালের কথা সবার শেষে"
        },
        "p": [
          {
            "en": "Two things al-Khidr did had already been explained: the damaged boat and the slain boy. The wall is the third and gentlest. It belonged to two orphan boys in the city, and beneath it lay a treasure kept for them, and their father, the verse says, had been righteous. Ibn Kathir notes first a point of language: the earlier verse called the place a qaryah, a town, and here al-madinah, a city, so the two words can name one place. The reveal matches the boat and the boy: what looked like unpaid labour had a reason underground.",
            "bn": "খিযিরের দুটি কাজের ব্যাখ্যা আগেই এসে গেছে, খুঁতযুক্ত করা নৌকা আর নিহত বালক। দেয়ালটি তৃতীয়, আর সবচেয়ে কোমল। তা ছিল শহরের দুই ইয়াতীম বালকের, আর তার নিচে ছিল তাদের জন্য রাখা এক ধন। আয়াত বলছে, তাদের বাবা ছিলেন এক সৎ ব্যক্তি। ইবন কাসীর প্রথমে ছোট্ট একটা ভাষার কথা ধরিয়ে দেন। আগের আয়াতে জায়গাটাকে বলা হয়েছিল কারইয়া, জনপদ, আর এখানে বলা হচ্ছে আল-মাদীনা, শহর। এতে বোঝা যায় দুটি শব্দ একই জায়গাকে বোঝাতে পারে। ব্যাখ্যাটা নৌকা আর বালকের মতোই। যা বিনা মজুরির খাটুনি মনে হয়েছিল, মাটির নিচে তার একটা কারণ ছিল।"
          },
          {
            "en": "The order matters. Musa (AS) had objected loudest to what he could see least, and al-Khidr saved the plainest of the three mercies for the end. A wall does not cry out or bleed; propping it back up seemed his most pointless act, the very act Musa (AS) thought at least deserved a wage. So the verse that clears it also ends the whole errand, closing with the words al-Khidr had opened with: that is the interpretation of that about which you could not have patience.",
            "bn": "ক্রমটা এখানে গুরুত্বপূর্ণ। যা তিনি সবচেয়ে কম দেখতে পাচ্ছিলেন, তাতেই মূসা (আঃ)-এর আপত্তি ছিল সবচেয়ে জোরালো। আর তিনটি রহমতের মধ্যে সবচেয়ে সাদাসিধেটা খিযির রেখে দিলেন শেষে। দেয়াল কাঁদে না, তার রক্তও ঝরে না। সেটা আবার দাঁড় করিয়ে দেওয়াকে মনে হয়েছিল তাঁর সবচেয়ে অর্থহীন কাজ; অথচ মূসা (আঃ) ভেবেছিলেন, অন্তত এই কাজের জন্য মজুরি পাওয়া উচিত। তাই যে আয়াতে এর ব্যাখ্যা আসে, সেই আয়াতেই গোটা সফরের ইতি। খিযির যে কথা দিয়ে শুরু করেছিলেন, শেষও করেন সেই কথাতেই: এ হলো সেই বিষয়ের ব্যাখ্যা, যাতে আপনি ধৈর্য ধরতে পারেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Lay Beneath",
          "bn": "নিচে যা লুকানো ছিল"
        },
        "p": [
          {
            "en": "The commentators split over the kanz, the treasure. Ikrimah and Qatadah, reported by at-Tabari, read it as buried wealth, and at-Tabari himself chose this: in Arab usage kanz names stored money, so the plain sense holds unless something forces it aside. Ibn Kathir agreed it fits the context, and al-Muyassar glosses it as gold and silver. Qatadah added a note at-Tabari preserves: such buried treasure was lawful for earlier peoples though later forbidden, for Allah permits and forbids as He wills across the nations. On this reading the mercy is ordinary and concrete, an inheritance kept safe.",
            "bn": "কানয, অর্থাৎ ধন নিয়ে তাফসীরকারেরা দুই ভাগ। তাবারীর বর্ণনায় ইকরিমা ও কাতাদা এটাকে পড়েন মাটিতে পোঁতা সম্পদ হিসেবে, আর তাবারী নিজেও এটাই বেছে নেন। আরবি ব্যবহারে কানয মানে জমানো টাকা, তাই সোজা অর্থটাই টেকে যতক্ষণ না অন্য কিছু তাকে সরাতে বাধ্য করে। ইবন কাসীর মানেন যে এটা প্রসঙ্গের সঙ্গে খাপ খায়, আর মুয়াসসার সরাসরি বলে সোনা-রুপা। কাতাদার একটা কথা তাবারী রেখে দিয়েছেন, এমন পোঁতা ধন আগের জাতিদের জন্য হালাল ছিল, পরে হারাম হয়েছে। কারণ আল্লাহ জাতিভেদে যা চান হালাল করেন, যা চান হারাম করেন। এ পাঠে রহমতটা সাদামাটা আর হাতে ধরা যায়, নিরাপদে রাখা এক উত্তরাধিকার।"
          },
          {
            "en": "The other reading makes the treasure knowledge. At-Tabari lines up Sa'id bin Jubayr, Mujahid and a report from Ibn Abbas that beneath the wall lay scrolls of knowledge, kanz of ilm. Al-Baghawi, al-Qurtubi and Ibn Kathir carry a fuller form: a solid tablet of gold, inscribed with lines of counsel. The wording they preserve runs, I marvel at one certain of death, how does he rejoice; certain of the reckoning, how is he heedless; certain of provision, how does he wear himself out; and it closes with the testimony that there is no god but Allah and Muhammad is His Messenger.",
            "bn": "অন্য ব্যাখ্যায় ধনটা হলো ইলম। তাবারী সাঈদ ইবন জুবাইর, মুজাহিদ আর ইবন আব্বাস থেকে বর্ণনা এনেছেন যে দেয়ালের নিচে ছিল ইলমের সহীফা, কানযু ইলম। বাগাভী, কুরতুবী আর ইবন কাসীর এর আরও পূর্ণ রূপ এনেছেন: নিরেট সোনার এক ফলক, তাতে খোদাই করা কয়েক লাইন উপদেশ। তাঁদের বর্ণনায় কথাগুলো এমন: অবাক লাগে সেই লোককে দেখে, যে মৃত্যুকে নিশ্চিত জানে, তবু আনন্দে মাতে কী করে; হিসাবকে নিশ্চিত জানে, তবু গাফেল থাকে কী করে; রিযিককে নিশ্চিত জানে, তবু নিজেকে খাটিয়ে ক্লান্ত করে কী করে। আর শেষে আছে এই সাক্ষ্য: আল্লাহ ছাড়া কোনো ইলাহ নেই, মুহাম্মাদ ﷺ তাঁর রাসূল।"
          },
          {
            "en": "Az-Zajjaj, cited by al-Baghawi, offers the bridge: kanz unqualified means wealth, yet it may be qualified to mean a treasure of knowledge, and this golden tablet gathered both at once. Ibn Kathir reasons the same way. Even if the report of the inscribed tablet is sound, he says, it does not contradict Ikrimah, for the tablet was gold and carried great wealth besides. So the two readings need not fight. The verse leaves the treasure unnamed, and the commentators, reading with and against each other, let it stay both a fortune and a word of wisdom kept in the dark for two boys.",
            "bn": "বাগাভী যাজ্জাজের যে কথা এনেছেন, তা দুই মতের মাঝে সেতু গড়ে দেয়। কানয শব্দ এমনি বললে সম্পদ বোঝায়, তবে সঙ্গে অন্য শব্দ জুড়ে দিলে ইলমের ধনও বোঝাতে পারে, আর এই সোনার ফলকে দুটোই একসঙ্গে ছিল। ইবন কাসীরের যুক্তিও একই রকম। তিনি বলেন, খোদাই করা ফলকের বর্ণনা সহীহ হলেও তা ইকরিমার কথার বিরোধী নয়, কারণ ফলকটা ছিল সোনার, আর সঙ্গে ছিল বিপুল সম্পদও। তাই দুই ব্যাখ্যার মধ্যে লড়াইয়ের দরকার নেই। আয়াত ধনটার নাম বলে না। তাফসীরকারেরা কখনো একে অন্যের সঙ্গে মিলে, কখনো দ্বিমত করে পড়েছেন, আর ধনটাকে দুটোই থাকতে দিয়েছেন: দুই বালকের জন্য অন্ধকারে লুকিয়ে রাখা সম্পদ, আবার প্রজ্ঞার কথাও।"
          }
        ]
      },
      {
        "h": {
          "en": "A Father's Long Shadow",
          "bn": "বাবার দীর্ঘ ছায়া"
        },
        "p": [
          {
            "en": "The verse gives one reason the treasure was guarded: their father had been righteous. Ibn Abbas, in at-Tabari and again in Ibn Kathir, draws the sharp edge of it. The boys were kept safe by their father's righteousness, he says, and no righteousness of their own is mentioned at all. The care came to them through him. Ibn Kathir builds on this that a righteous person's worship reaches his offspring, in this world and the next, and Sa'id bin Jubayr reports the same from Ibn Abbas. The children inherit not only the buried gold but the shelter their father earned.",
            "bn": "ধনটা কেন রক্ষা পেল, আয়াত তার একটা কারণই বলে: তাদের বাবা ছিলেন সৎ। তাবারী ও ইবন কাসীর দুজনেই ইবন আব্বাসের যে কথা এনেছেন, তাতে বিষয়টা আরও ধারালো হয়ে ওঠে। তিনি বলেন, বালক দুটো রক্ষা পেয়েছিল বাবার সততার কারণে; তাদের নিজেদের সততার কোনো উল্লেখই নেই। যত্নটা তাদের কাছে এসেছে বাবার হাত ধরে। এর ভিত্তিতে ইবন কাসীর বলেন, সৎ মানুষের ইবাদতের সুফল তার সন্তানদের কাছেও পৌঁছায়, দুনিয়াতেও, আখিরাতেও। সাঈদ ইবন জুবাইরও ইবন আব্বাস থেকে একই কথা বর্ণনা করেছেন। সন্তানেরা শুধু মাটিতে পোঁতা সোনাই পায় না, বাবার কামানো আশ্রয়ও উত্তরাধিকারে পায়।"
          },
          {
            "en": "How far back the righteous man stood is disputed, and the sources keep it a dispute. At-Tabari carries a narration that between the boys and the forefather who saved them lay seven fathers, and that he was a weaver. Al-Baghawi reports the same seven-generations figure as one view, and al-Qurtubi states as a rule that Allah guards the righteous man in seven of his descendants. None of them pins it down further, so the safest thing to say is what the texts say: the protecting righteousness reached from somewhere up the line, near or distant, and the boys themselves are never called righteous.",
            "bn": "সৎ লোকটি কত পুরুষ আগের, তা নিয়ে মতভেদ আছে, আর সূত্রগুলোও একে মতভেদ হিসেবেই রেখেছে। তাবারী একটি বর্ণনা এনেছেন যে বালকদের আর তাদের রক্ষাকারী সেই পূর্বপুরুষের মাঝে ৭ পুরুষের ব্যবধান ছিল, আর তিনি ছিলেন তাঁতি। বাগাভীও ৭ প্রজন্মের এই সংখ্যাটা একটি মত হিসেবে উল্লেখ করেছেন। কুরতুবী একে নিয়ম হিসেবেই বলেন: সৎ মানুষের খাতিরে আল্লাহ তার ৭ পুরুষ পর্যন্ত বংশধরকে হেফাজত করেন। এর বেশি কেউ নির্দিষ্ট করে বলেননি। তাই নিরাপদ কথা সেটাই, যা সূত্রে আছে: রক্ষাকারী সততা এসেছে বংশের ওপরের দিকের কোনো একজনের কাছ থেকে, তিনি কাছের হোন বা দূরের। আর বালকদের নিজেদের কোথাও সৎ বলা হয়নি।"
          },
          {
            "en": "The commentators widen the point past this one wall. Muhammad bin al-Munkadir, quoted by al-Baghawi and in Ma'arif al-Qur'an, held that Allah guards, by a servant's righteousness, his child and his child's child, his household, and even the homes clustered around his. Al-Baghawi adds Sa'id bin al-Musayyib, who said he would remember his children in prayer and lengthen the prayer for their sake. The reading turns a hidden treasure into a working principle: a person's obedience is not spent on himself alone. It banks a shelter that outlives him and falls over people he may never meet.",
            "bn": "তাফসীরকারেরা কথাটাকে এই এক দেয়ালের বাইরেও নিয়ে যান। বাগাভী ও মাআরিফুল কুরআন মুহাম্মাদ ইবন মুনকাদিরের কথা এনেছে: বান্দার সততার কারণে আল্লাহ তার সন্তান, সন্তানের সন্তান, তার পরিবার, এমনকি তার আশপাশের ঘরবাড়িকেও হেফাজত করেন। বাগাভী সাঈদ ইবনুল মুসাইয়িবের কথাও এনেছেন। তিনি বলতেন, নামাজে তিনি সন্তানদের কথা মনে করেন আর তাদের জন্য নামাজ লম্বা করেন। এভাবে লুকানো এক ধন হয়ে ওঠে কাজের এক নীতি: মানুষের আনুগত্য কেবল তার নিজের জন্য খরচ হয় না। তা এমন এক আশ্রয় জমা করে, যা তার পরেও টিকে থাকে আর এমন মানুষদের ছায়া দেয়, যাদের সঙ্গে হয়তো তার কখনো দেখাই হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Will It Was",
          "bn": "চাওয়াটা কার ছিল"
        },
        "p": [
          {
            "en": "Read the three explanations in a row and a pattern surfaces in the verbs. Of the boat al-Khidr says I intended to cause a defect in it. Of the boy he says we intended that their Lord would give them a better child. Of the wall he says your Lord intended that they reach maturity. Ma'arif al-Qur'an, following Tafsir Mazhari, lays this out as deliberate manners of speech: the plain harm of the boat he pins on himself, the mixed act he shares in a we, and the pure good of the wall he hands wholly to Allah.",
            "bn": "তিনটি ব্যাখ্যা পরপর পড়লে ক্রিয়াপদে একটা ধরন ফুটে ওঠে। নৌকা নিয়ে খিযির বলেন, আমি সেটাকে খুঁতযুক্ত করতে চাইলাম। বালক নিয়ে বলেন, আমরা চাইলাম তাদের প্রতিপালক তাদের বদলে ভালো সন্তান দিন। আর দেয়াল নিয়ে বলেন, তোমার প্রতিপালক চাইলেন তারা যৌবনে পৌঁছাক। তাফসীরে মাযহারীর অনুসরণে মাআরিফুল কুরআন একে সাজায় ইচ্ছাকৃত আদব হিসেবে। নৌকার সোজা ক্ষতিটা তিনি চাপান নিজের ঘাড়ে, মিশ্র কাজটায় শরিক হন আমরা বলে, আর দেয়ালের নিখাদ ভালোটা পুরোপুরি তুলে দেন আল্লাহর হাতে।"
          },
          {
            "en": "As-Sa'di reads the same manners and names the model behind them. Al-Khidr ascribed the boat's defect to himself, he says, and ascribed the good to Allah, exactly as Ibrahim (AS) said and when I am sick, it is He who cures me, keeping the sickness in his own mouth and the cure in Allah's. The jinn spoke the same way, we do not know whether evil is intended for those on earth or their Lord intends good, though all of it, as-Sa'di adds, runs by Allah's decree. The etiquette is not about who truly acts; it is about how a servant speaks of Him.",
            "bn": "সাদীও এই একই আদব দেখেন, আর এর পেছনের আদর্শটা কার, তা-ও বলে দেন। তিনি বলেন, খিযির নৌকার খুঁতের দায় নিজের ঘাড়ে নিয়েছেন, আর ভালোটার সম্পর্ক জুড়েছেন আল্লাহর সঙ্গে। ঠিক যেমন ইবরাহীম (আঃ) বলেছিলেন, আর যখন আমি অসুস্থ হই, তখন তিনিই আমাকে সুস্থ করেন; অসুখের কথা বলেছেন নিজের দিকে, আরোগ্যের কথা আল্লাহর দিকে। জিনেরাও একইভাবে বলেছিল, আমরা জানি না পৃথিবীবাসীর জন্য অমঙ্গল চাওয়া হয়েছে, নাকি তাদের প্রতিপালক তাদের কল্যাণ চেয়েছেন। যদিও সাদী যোগ করেন, এর সবই চলে আল্লাহর ফয়সালায়। এই আদব আসলে কে কাজটা করেন তা নিয়ে নয়; বান্দা তাঁর কথা কীভাবে বলে, তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not of My Own Accord",
          "bn": "নিজের পক্ষ থেকে করিনি"
        },
        "p": [
          {
            "en": "One clause has carried a long debate: I did it not of my own accord. Ibn Kathir reads it as evidence that al-Khidr was a prophet. The three acts came from Allah's mercy, and al-Khidr says he was only commanded to do them; read beside the earlier a servant to whom We had given mercy and taught knowledge from Us, this is proof, Ibn Kathir writes, for those who hold he was a prophet. Al-Qurtubi reports that many took him for a prophet, and cites al-Tha'labi's judgement that the sound view is that al-Khidr is a prophet, long-lived and veiled from sight.",
            "bn": "একটি বাক্যাংশ নিয়ে দীর্ঘ বিতর্ক চলেছে: এ আমি নিজের পক্ষ থেকে করিনি। ইবন কাসীরের কাছে এটা খিযির নবী হওয়ার প্রমাণ। তিনটি কাজই এসেছে আল্লাহর রহমত থেকে, আর খিযির বলছেন, এগুলো করার আদেশই কেবল তাঁকে দেওয়া হয়েছিল। আগে বলা হয়েছিল, এক বান্দা যাকে আমরা আমাদের কাছ থেকে রহমত দিয়েছি আর নিজের কাছ থেকে ইলম শিখিয়েছি। ইবন কাসীর লেখেন, সেই কথার পাশে রেখে পড়লে এটা তাঁদের পক্ষে দলিল, যাঁরা তাঁকে নবী মানেন। কুরতুবী জানান, অনেকেই তাঁকে নবী মনে করেছেন, আর সা'লাবীর রায় উদ্ধৃত করেন: সহীহ মত হলো, খিযির একজন নবী, দীর্ঘ আয়ু পেয়েছেন, আর মানুষের চোখের আড়ালে আছেন।"
          },
          {
            "en": "As-Sa'di reads the same clause the other way. The servant they met was not a prophet but a righteous man, he holds, for the Qur'an describes him with servanthood and with mercy and knowledge given, and never names messengership or prophethood. And I did it not of my own accord, he says, points to inspiration of the kind non-prophets receive, as when Allah says We inspired the mother of Musa and your Lord inspired the bee. Ibn Kathir himself records that many went to this view, that al-Khidr was a wali and not a prophet, and closes with Allah knows best.",
            "bn": "সাদী একই বাক্যাংশ বোঝেন উল্টোভাবে। তাঁর মতে, তাঁরা যাঁর দেখা পেয়েছিলেন, তিনি নবী নন, একজন সৎ বান্দা। কারণ কুরআন তাঁর পরিচয় দিয়েছে বান্দা বলে, আর বলেছে তাঁকে রহমত ও ইলম দেওয়া হয়েছিল; রিসালাত বা নবুয়তের কথা কোথাও বলেনি। সাদীর মতে, ‘এ আমি নিজের পক্ষ থেকে করিনি’ কথাটা ইঙ্গিত করে এমন ইলহামের দিকে, যা নবী নন এমন মানুষও পান। যেমন আল্লাহ বলেন, আমরা মূসার মায়ের অন্তরে ইলহাম করলাম, আর তোমার প্রতিপালক মৌমাছিকে ইলহাম করলেন। ইবন কাসীর নিজেও লিখেছেন, অনেকে এই মত নিয়েছেন যে খিযির ছিলেন ওলী, নবী নন। আর শেষে বলেছেন, আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Wearing Hardship",
          "bn": "কষ্টের পোশাকে রহমত"
        },
        "p": [
          {
            "en": "Two words gather the whole story: a mercy from your Lord. As-Sa'di says plainly that everything al-Khidr did was a mercy from Allah, placed on the hands of His servant. The point is not only that the wall hid gold. It is that three acts which looked like vandalism, killing and wasted toil were each a kindness the eye could not yet reach. As-Sa'di ends his long commentary on the story here: these were pure decree, run through a righteous servant so that people would see Allah's gentleness in what He ordains, and rest content even with the decrees they hate.",
            "bn": "দুটি শব্দেই গোটা কাহিনির সার: তোমার প্রতিপালকের রহমত। সাদী সোজাসুজি বলেন, খিযির যা কিছু করেছেন, সবই ছিল আল্লাহর রহমত, যা তিনি তাঁর বান্দার হাত দিয়ে ঘটিয়েছেন। কথাটা শুধু এই নয় যে দেয়ালের নিচে সোনা লুকানো ছিল। কথাটা হলো, যে তিনটি কাজ দেখতে লাগছিল ভাঙচুর, হত্যা আর বৃথা খাটুনির মতো, তার প্রতিটিই ছিল এমন দয়া, যেখানে চোখ তখনো পৌঁছাতে পারেনি। কাহিনির ওপর সাদীর দীর্ঘ আলোচনা এখানেই শেষ: এগুলো ছিল নিখাদ তাকদির, এক সৎ বান্দার হাত দিয়ে কার্যকর করা, যাতে মানুষ দেখে আল্লাহর ফয়সালার ভেতরেও তাঁর কোমলতা আছে, আর যে ফয়সালা তাদের অপছন্দ, তাতেও তারা সন্তুষ্ট থাকে।"
          },
          {
            "en": "At-Tabari draws the lesson outward to the Prophet's own moment. This whole account, he says, is instruction for Muhammad ﷺ, teaching him not to hasten the punishment of the deniers who mocked him. What the eye sees may look like ease left to the wrongdoer, just as al-Khidr's acts looked wrong to Musa (AS) while he did not yet know their ends. But they were sound and right in their outcome. The mercy hidden under the wall is the same mercy hidden inside a delay: surface and end are not the same thing, and only Allah sees both at once.",
            "bn": "তাবারী শিক্ষাটাকে নিয়ে যান নবীর নিজের সময়ে। তিনি বলেন, এই পুরো বর্ণনা মুহাম্মাদ ﷺ-এর জন্য শিক্ষা: যে অস্বীকারকারীরা তাঁকে বিদ্রূপ করত, তাদের শাস্তির জন্য যেন তিনি তাড়াহুড়ো না করেন। চোখে মনে হতে পারে, জালিমকে আরামে ছেড়ে রাখা হয়েছে, ঠিক যেমন খিযিরের কাজগুলো মূসা (আঃ)-এর কাছে ভুল মনে হয়েছিল, কারণ তখনো তিনি সেগুলোর পরিণাম জানতেন না। অথচ পরিণামের বিচারে সেগুলো ছিল সঠিক ও যথার্থ। দেয়ালের নিচে লুকানো রহমত আর দেরির ভেতরে লুকানো রহমত একই। বাইরের চেহারা আর শেষ পরিণাম এক জিনিস নয়, আর দুটোকে একসঙ্গে দেখেন কেবল আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "No Warrant to Break the Law",
          "bn": "শরীয়ত ভাঙার কোনো ছাড়পত্র নেই"
        },
        "p": [
          {
            "en": "This is where the story is most often abused, so it needs saying plainly. Al-Khidr acted on knowledge given directly by Allah, and Musa (AS), holding the revealed law, was right to object at every step. Some later people twisted this into a claim that the law's general rulings bind only prophets and common people, while the friends of Allah and the elite stand freed from those texts and may act on whatever falls into their hearts. Al-Qurtubi records the claim only to bury it, quoting his teacher that this saying is heresy and disbelief, a denial of what is known of the sacred law.",
            "bn": "এখানেই কাহিনিটার সবচেয়ে বেশি অপব্যবহার হয়, তাই কথাটা সোজাসুজি বলা দরকার। খিযির কাজ করেছেন আল্লাহর সরাসরি দেওয়া ইলমের ভিত্তিতে, আর নাজিল হওয়া শরীয়ত যাঁর হাতে, সেই মূসা (আঃ) প্রতিবার আপত্তি তুলে ঠিকই করেছেন। পরে কিছু লোক একে বিকৃত করে দাবি তুলেছে: শরীয়তের সাধারণ বিধান কেবল নবী আর সাধারণ মানুষের জন্য; আল্লাহর ওলী আর খাস লোকেরা সেসব দলিল থেকে মুক্ত, তাদের অন্তরে যা আসে সে অনুযায়ী চলতে পারে। কুরতুবী দাবিটা তুলে ধরেছেন কেবল তা কবর দেওয়ার জন্য। তিনি তাঁর উস্তাদের কথা উদ্ধৃত করেন: এ কথা যিন্দিকি ও কুফর, শরীয়তের জানা বিষয়কে অস্বীকার করা।"
          },
          {
            "en": "The reason al-Qurtubi gives closes the door on any private licence. Allah's rulings, he says, are known only through His messengers, who carry His law to His creation; no one bypasses them by a feeling in the heart. Qatadah's note on the treasure runs the same way: what was lawful for earlier peoples was later forbidden, so even a practice Allah once permitted grants nothing to a later hand. Al-Khidr is no exception a person may cite for himself. And this verse condemns no living group. It reports two orphans, a buried inheritance and a righteous father, licensing nothing against anyone.",
            "bn": "কুরতুবী যে কারণ দেখান, তাতে ব্যক্তিগত ছাড়ের সব দরজা বন্ধ হয়ে যায়। তিনি বলেন, আল্লাহর বিধান জানা যায় কেবল তাঁর রাসূলদের মাধ্যমে, যাঁরা তাঁর শরীয়ত তাঁর সৃষ্টির কাছে পৌঁছে দেন। মনের কোনো অনুভূতি দিয়ে কেউ তাঁদের পাশ কাটাতে পারে না। ধন নিয়ে কাতাদার কথাও একই দিকে যায়: আগের জাতিদের জন্য যা হালাল ছিল, পরে তা হারাম হয়েছে। তাই আল্লাহ একসময় যা অনুমতি দিয়েছিলেন, তা-ও পরের কারও জন্য কোনো ছাড় তৈরি করে না। খিযিরকে কেউ নিজের পক্ষে ব্যতিক্রমের দলিল বানাতে পারে না। আর এই আয়াত জীবিত কোনো গোষ্ঠীকে দোষী করে না। আয়াতে আছে দুই ইয়াতীম, মাটির নিচে রাখা উত্তরাধিকার আর এক সৎ বাবার কথা; কারও বিরুদ্ধে কিছু বলার অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "How Firm the Reports Are",
          "bn": "বর্ণনাগুলো কতটা পোক্ত"
        },
        "p": [
          {
            "en": "It is worth being exact about what stands on solid ground. The picture of what the treasure was rests on differing reports, not on one settled sound narration. The detail that it was gold and silver is traced to Abu ad-Darda' and, in Ma'arif al-Qur'an, attributed to Tirmidhi and al-Hakim; the inscribed golden tablet is carried as a raised report through Uthman bin Affan in al-Qurtubi and al-Baghawi. Ibn Kathir treats even the tablet cautiously, writing even if it is authentic before reasoning from it. No sound hadith settles what the treasure held, so the readings stay as the commentators offer them.",
            "bn": "কোন কথা শক্ত ভিত্তির ওপর দাঁড়িয়ে আছে, তা এখানে ঠিকঠাক বলা দরকার। ধনটা কী ছিল, সে ছবি দাঁড়িয়ে আছে নানা রকম বর্ণনার ওপর, একটিমাত্র প্রতিষ্ঠিত সহীহ বর্ণনার ওপর নয়। সোনা-রুপা ছিল, এ কথা আবু দারদার সূত্রে এসেছে, আর মাআরিফুল কুরআন একে তিরমিযী ও হাকিমের বর্ণনা বলে উল্লেখ করেছে। খোদাই করা সোনার ফলকের কথা কুরতুবী ও বাগাভীতে উসমান ইবন আফফানের সূত্রে মারফূ বর্ণনা হিসেবে এসেছে। ইবন কাসীর ফলকের বর্ণনাটাও সাবধানে নিয়েছেন; এর ভিত্তিতে যুক্তি দেওয়ার আগে লিখেছেন, যদি সহীহ হয়। ধনে কী ছিল, তা কোনো সহীহ হাদিস চূড়ান্তভাবে বলে না। তাই ব্যাখ্যাগুলো তাফসীরকারেরা যেভাবে দিয়েছেন, সেভাবেই থাকে।"
          },
          {
            "en": "One quiet touch of language closes the verse. Al-Khidr had opened by promising the interpretation of what you could not have patience over, using the heavier form of the verb, tastati'; here at the end he says the lighter form, tasti'. Ibn Kathir reads the shorter word as fitting a matter now explained and eased, where the fuller word had matched a confusion still heavy and unresolved. What Musa (AS) could not bear in the dark he can bear once it is named, and the story lets its own wording lighten as the meaning at last comes clear.",
            "bn": "আয়াতটা শেষ হয় ভাষার এক নিঃশব্দ সূক্ষ্মতায়। খিযির শুরুতে ওয়াদা করেছিলেন, যে বিষয়ে আপনি ধৈর্য ধরতে পারেননি, তার ব্যাখ্যা দেবেন; সেখানে তিনি ক্রিয়ার ভারী রূপ তাসতাতি ব্যবহার করেছিলেন। আর এখানে শেষে বলেন হালকা রূপ, তাসতি। ইবন কাসীরের ব্যাখ্যায়, ছোট শব্দটা মানায় এমন বিষয়ের সঙ্গে, যা এখন খুলে বলা হয়েছে, সহজ হয়ে গেছে। আর পূর্ণ শব্দটা মিলেছিল তখনকার ভারী, অমীমাংসিত ধাঁধার সঙ্গে। অন্ধকারে মূসা (আঃ) যা সইতে পারেননি, তার নাম জানার পর তা সইতে পারেন। অর্থ যখন অবশেষে পরিষ্কার হয়, কাহিনির নিজের শব্দও তখন হালকা হয়ে আসে।"
          }
        ]
      }
    ]
  },
  "18:84": {
    "sections": [
      {
        "h": {
          "en": "An Answer That Opens With We",
          "bn": "জবাবের শুরু ‘আমি’ দিয়ে"
        },
        "p": [
          {
            "en": "They ask you about Dhul-Qarnayn; say, I will recite to you about him a report (18:83). The very next words are not his name, his people or his century. They are Inna makkanna lahu fi l-ard: Indeed, We established him upon the earth. The first actor in his story is Allah. As-Sa'di, on 18:83, says Allah recited of his affairs what carries remembrance and a lesson, and what lay beyond that He did not recite. This verse is where that chosen report begins, and it begins with a gift.",
            "bn": "তারা তোমাকে যুলকারনাইন সম্পর্কে জিজ্ঞেস করছে; বলো, আমি তোমাদের কাছে তাঁর কিছু বৃত্তান্ত পড়ে শোনাব (১৮:৮৩)। ঠিক পরের কথাগুলোতে তাঁর নাম নেই, জাতির পরিচয় নেই, যুগের উল্লেখও নেই। আছে ইন্না মাক্কান্না লাহু ফিল আরদ: নিশ্চয় আমি তাঁকে পৃথিবীতে প্রতিষ্ঠিত করেছিলাম। তাঁর কাহিনির প্রথম কর্তা আল্লাহ নিজে। সা'দী ১৮:৮৩-এর ব্যাখ্যায় বলেন, আল্লাহ তাঁর অবস্থার সেটুকুই শুনিয়েছেন যাতে উপদেশ আর শিক্ষা আছে, বাকিটা শোনাননি। বাছাই করা সেই বৃত্তান্ত শুরু হয় এই আয়াতে, আর শুরু হয় একটি দান দিয়ে।"
          },
          {
            "en": "Who asked is reported two ways. Ibn Kathir recalls that the disbelievers of Makkah sent to the People of the Book for questions to test the Prophet ﷺ, and were told to ask about a man who roamed the earth, some young men no one knew the fate of, and the spirit; then Surat al-Kahf came down. At-Tabari names the polytheists as the askers and adds that it is also said they were a group from the People of the Book. As-Sa'di leaves it as either. None of them grades the report here.",
            "bn": "প্রশ্নটা কারা করেছিল, সে বিষয়ে দুই রকম বর্ণনা আছে। ইবন কাসীর মনে করিয়ে দেন, মক্কার কাফেররা নবী ﷺ-কে পরীক্ষা করার মতো প্রশ্ন জানতে আহলে কিতাবের কাছে লোক পাঠিয়েছিল। তাদের বলা হয়েছিল তিনটি বিষয়ে জিজ্ঞেস করতে: পৃথিবী ঘুরে বেড়ানো এক ব্যক্তি, কয়েকজন যুবক যাদের পরিণতি কেউ জানে না, আর রূহ। এরপর সূরা কাহফ নাজিল হয়। তাবারী প্রশ্নকারী হিসেবে মুশরিকদের কথা বলেন, সঙ্গে যোগ করেন যে এ কথাও বলা হয়েছে, তারা ছিল আহলে কিতাবের একদল লোক। সা'দী দুটোর যেকোনোটি হতে পারে বলে রেখে দেন। এখানে তাঁদের কেউই বর্ণনাটির মান যাচাই করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground Made Level Beneath Him",
          "bn": "পায়ের নিচের মাটি সমান করা"
        },
        "p": [
          {
            "en": "What does makkanna mean? At-Tabari glosses it as watta'na: We made the ground level and settled for him. Al-Baghawi uses the related awta'na and adds a definition, that tamkin is the preparing of the means in advance. He then relays from Ali that the clouds were made subject to him, the means were stretched out for him and light was spread for him, so that night and day were alike to him. That, al-Baghawi says, is what his establishment means: travel through the land was made easy and its roads were made to yield.",
            "bn": "মাক্কান্না শব্দের অর্থ কী? তাবারী এর ব্যাখ্যা দেন ওয়াত্তা'না দিয়ে: আমি তাঁর জন্য মাটি সমান ও স্থির করে দিয়েছিলাম। বাগাভী কাছাকাছি শব্দ আওতা'না ব্যবহার করেন, সঙ্গে একটি সংজ্ঞা জোড়েন: তামকীন মানে আগে থেকে উপায়গুলো প্রস্তুত করে রাখা। এরপর তিনি আলী (রাঃ) থেকে বর্ণনা করেন, মেঘকে তাঁর অধীন করা হয়েছিল, উপায়গুলো তাঁর জন্য বিস্তৃত করা হয়েছিল, আর আলো তাঁর জন্য ছড়িয়ে দেওয়া হয়েছিল, ফলে রাত আর দিন তাঁর কাছে সমান হয়ে গিয়েছিল। বাগাভী বলেন, প্রতিষ্ঠা দানের মানে এটাই: পৃথিবীতে চলাফেরা তাঁর জন্য সহজ করা হয়েছিল, আর পথগুলো তাঁর বশে এনে দেওয়া হয়েছিল।"
          },
          {
            "en": "Ibn Kathir describes the same gift as a kingdom. Allah gave him a great and firmly held dominion with everything kings are given: establishment, troops, the instruments of war and of siege. So he ruled the easts and wests of the earth, lands yielded to him, kings bowed to him, and nations Arab and non-Arab served him. As-Sa'di puts it more briefly: Allah gave him rule, the power to pass through the regions of the earth, and the compliance of their people.",
            "bn": "ইবন কাসীর একই দানকে বর্ণনা করেন এক রাজত্ব হিসেবে। আল্লাহ তাঁকে দিয়েছিলেন বিশাল ও মজবুত সাম্রাজ্য, বাদশাহদের যা কিছু দেওয়া হয় তার সবই: প্রতিষ্ঠা, সৈন্যবাহিনী, যুদ্ধ আর অবরোধের সরঞ্জাম। ফলে তিনি পৃথিবীর পূর্ব-পশ্চিমের মালিক হলেন, দেশগুলো তাঁর অধীন হলো, বাদশাহরা মাথা নোয়াল, আরব-অনারব জাতিগুলো তাঁর সেবা করল। সা'দী কথাটা বলেন আরও সংক্ষেপে: আল্লাহ তাঁকে রাজত্ব দিয়েছিলেন, পৃথিবীর নানা অঞ্চলে প্রবেশের সামর্থ্য দিয়েছিলেন, আর সেখানকার মানুষকে তাঁর অনুগত করেছিলেন।"
          },
          {
            "en": "Ibn Kathir brings the report from Ali through al-Diya al-Maqdisi's al-Mukhtara. A man asked him how Dhul-Qarnayn reached the easts and the wests, and Ali answered: Glory be to Allah. He made the clouds subject to him, measured out the means for him, and spread out his hand. Al-Qurtubi carries a close version, and none of the three grades the report. Every verb in Ali's answer has Allah as its subject, which is the verse's own grammar: the reach was a thing done for him.",
            "bn": "আলী (রাঃ)-এর বর্ণনাটি ইবন কাসীর আনেন যিয়া আল-মাকদিসীর আল-মুখতারা গ্রন্থের সূত্রে। এক লোক তাঁকে জিজ্ঞেস করল, যুলকারনাইন পূর্ব আর পশ্চিমের প্রান্তে পৌঁছালেন কীভাবে? তিনি বললেন: সুবহানাল্লাহ! আল্লাহ মেঘকে তাঁর অধীন করে দিয়েছিলেন, তাঁর জন্য উপায়গুলো মেপে ঠিক করে দিয়েছিলেন, আর তাঁর হাত প্রশস্ত করে দিয়েছিলেন। কুরতুবীও কাছাকাছি একটি ভাষ্য আনেন, আর তিনজনের কেউই বর্ণনাটির মান বলেননি। আলী (রাঃ)-এর জবাবে প্রতিটি ক্রিয়ার কর্তা আল্লাহ, আয়াতের নিজের ব্যাকরণও তাই: তাঁর নাগাল ছিল তাঁর জন্য করে দেওয়া জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rope That Reaches",
          "bn": "যে রশি গন্তব্যে পৌঁছায়"
        },
        "p": [
          {
            "en": "Wa ataynahu min kulli shay'in sababa: and We gave him of everything a means. Al-Qurtubi goes to the root of the word. The original sabab is a rope, and the word was borrowed for anything by which one reaches something else. Al-Baghawi defines it the same way: the sabab is what brings one thing to another. Ma'arif al-Qur'an, citing al-Bahr al-Muhit, says the word covers everything harnessed to reach a goal, material instruments and resources as well as knowledge, insight and experience. A sabab is never the goal itself. It is what gets you there.",
            "bn": "ওয়া আতাইনাহু মিন কুল্লি শাইয়িন সাবাবা: আর আমি তাঁকে সব কিছুর উপায় দিয়েছিলাম। কুরতুবী শব্দটির মূলে যান। সাবাবের আসল অর্থ রশি, পরে শব্দটি ধার করা হয়েছে এমন সব কিছুর জন্য যার মাধ্যমে অন্য কিছুতে পৌঁছানো যায়। বাগাভীর সংজ্ঞাও একই: সাবাব হলো যা এক জিনিসকে আরেক জিনিসের কাছে পৌঁছে দেয়। মাআরিফুল কুরআন আল-বাহরুল মুহীতের বরাতে বলে, লক্ষ্যে পৌঁছাতে কাজে লাগানো সব কিছুই এ শব্দের আওতায়: বস্তুগত যন্ত্র ও সম্পদ যেমন, তেমনি জ্ঞান, অন্তর্দৃষ্টি আর অভিজ্ঞতাও। সাবাব নিজে কখনো গন্তব্য নয়। গন্তব্যে নিয়ে যাওয়ার পথ।"
          },
          {
            "en": "The word does not stay in this verse. The next verse is two words long, fa-atba'a sababa: so he followed a means (18:85). The same phrase, opened by then, returns at 18:89 and again at 18:92, each time before a new journey. As-Sa'di reads 18:84 and 18:85 together as a single thought. Allah gave him the means that brought him where he arrived, the means with which he could overcome lands and reach with ease the farthest settled places. Then he acted on those means. The gift comes first, and the one who receives it must follow it.",
            "bn": "শব্দটি এই আয়াতেই থেমে থাকে না। পরের আয়াতটি মাত্র দুই শব্দের, ফাআতবাআ সাবাবা: অতঃপর তিনি এক উপায় অনুসরণ করলেন (১৮:৮৫)। একই বাক্যাংশ ‘তারপর’ শব্দ দিয়ে শুরু হয়ে আবার ফিরে আসে ১৮:৮৯ ও ১৮:৯২ আয়াতে, প্রতিবার নতুন এক যাত্রার আগে। সা'দী ১৮:৮৪ ও ১৮:৮৫ মিলিয়ে একটি ভাবনা হিসেবে পড়েন। আল্লাহ তাঁকে সেসব উপায় দিয়েছিলেন যা তাঁকে গন্তব্যে পৌঁছে দিয়েছিল, যার সাহায্যে তিনি দেশের পর দেশ জয় করতে আর সহজে লোকালয়ের শেষ প্রান্তে পৌঁছাতে পারতেন। তারপর তিনি সেই উপায়গুলো কাজে লাগালেন। দান আসে আগে, আর যে পায় তাকে সেই পথ ধরে চলতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Most Read It as Knowledge",
          "bn": "অধিকাংশের মতে জ্ঞান"
        },
        "p": [
          {
            "en": "What was the means? The largest group says knowledge. Ibn Kathir names Ibn Abbas, Mujahid, Sa'id ibn Jubayr, Ikrimah, as-Suddi, Qatadah, ad-Dahhak and others for the single word ilm. At-Tabari makes it his own reading: of everything, that by which a person reaches it, and that is knowledge of it. He adds that the people of interpretation said likewise and gives his chains to Ibn Abbas, Qatadah, Ibn Zayd, Ibn Jurayj and ad-Dahhak. Al-Qurtubi's version from Ibn Abbas is fuller: of everything, a knowledge by which he could reach what he wanted.",
            "bn": "উপায়টা কী ছিল? সবচেয়ে বড় দলটি বলে: জ্ঞান। ইবন কাসীর ইবন আব্বাস, মুজাহিদ, সাঈদ ইবন জুবাইর, ইকরিমা, সুদ্দী, কাতাদা, দাহহাকসহ আরও অনেকের নাম নেন, যাঁরা সবাই এক শব্দে বলেছেন: ইলম। তাবারী এটিকে নিজের ব্যাখ্যা হিসেবেই গ্রহণ করেন: প্রতিটি জিনিসের ক্ষেত্রে যা দিয়ে তাতে পৌঁছানো যায়, আর তা হলো সে বিষয়ের জ্ঞান। তিনি বলেন, তাফসীরের আলেমরাও এমনই বলেছেন, আর ইবন আব্বাস, কাতাদা, ইবন যায়দ, ইবন জুরাইজ ও দাহহাক পর্যন্ত নিজের সনদগুলো উল্লেখ করেন। কুরতুবীর বর্ণনায় ইবন আব্বাসের কথাটি আরও পূর্ণ: প্রতিটি বিষয়ের এমন জ্ঞান, যা দিয়ে তিনি যা চাইতেন তাতে পৌঁছাতে পারতেন।"
          },
          {
            "en": "Others named something narrower. Qatadah, in a second report in Ibn Kathir, said the stations of the earth and its landmarks. Abd al-Rahman ibn Zayd ibn Aslam said it was the teaching of languages: he never marched on a people without speaking to them in their own tongue. Al-Hasan, in al-Qurtubi and al-Baghawi, said a reaching to wherever he wished. Al-Baghawi also relays that the regions of the earth were brought near to him. These readings do not cancel one another; each names one rope among many.",
            "bn": "অন্যরা আরও নির্দিষ্ট কিছুর কথা বলেছেন। ইবন কাসীরে কাতাদার দ্বিতীয় এক বর্ণনায় আছে: পৃথিবীর মনজিল আর তার চিহ্নগুলো। আবদুর রহমান ইবন যায়দ ইবন আসলাম বলেছেন, তা ছিল ভাষা শেখানো। তিনি কোনো জাতির বিরুদ্ধে অভিযানে গেলে আগে তাদের সঙ্গে তাদের নিজের ভাষায় কথা বলতেন। কুরতুবী ও বাগাভীতে হাসানের মত: যেখানে চাইতেন সেখানে পৌঁছে যাওয়ার সামর্থ্য। বাগাভী আরেকটি মতও আনেন: পৃথিবীর অঞ্চলগুলো তাঁর কাছে নিকটে এনে দেওয়া হয়েছিল। এসব ব্যাখ্যা একটি আরেকটিকে বাতিল করে না। প্রত্যেকে অনেক রশির মধ্যে একটির নাম বলেছেন।"
          },
          {
            "en": "A last pair of readings looks at what the means were for. Al-Qurtubi and al-Baghawi both record, as something said, everything that creation needs, and everything kings use to open cities and overcome enemies. Al-Muyassar takes the second as the plain sense: We gave him means and paths by which he reached what he wanted, the opening of cities, the subduing of enemies and more. So the means were knowledge, and they were also tools.",
            "bn": "শেষ দুটি ব্যাখ্যা দেখে উপায়গুলো কিসের জন্য ছিল। কুরতুবী ও বাগাভী দুজনেই ‘বলা হয়’ বলে আনেন: সৃষ্টিজগতের যা কিছু প্রয়োজন তার সবই, আর শহর জয় ও শত্রু দমনে বাদশাহরা যা কিছু কাজে লাগান তার সবই। মুয়াসসার দ্বিতীয়টিকেই সরল অর্থ হিসেবে নেয়: আমি তাঁকে এমন উপায় ও পথ দিয়েছিলাম, যা দিয়ে তিনি নিজের লক্ষ্যে পৌঁছাতেন, শহর জয়, শত্রু দমন এবং আরও অনেক কিছু। তাহলে উপায় ছিল জ্ঞানও, আবার সরঞ্জামও।"
          }
        ]
      },
      {
        "h": {
          "en": "Of Everything, Within Measure",
          "bn": "সব কিছু, তবে মাপমতো"
        },
        "p": [
          {
            "en": "Of everything sounds unlimited, and Ibn Kathir stops the reader from taking it that way. He sets beside it what the hoopoe said of the queen of Saba: wa utiyat min kulli shay', and she has been given of all things (27:23). That means, he says, of what is given to such as her among kings. So too Dhul-Qarnayn: Allah made easy for him the paths and instruments for opening regions, districts and lands, breaking enemies, humbling the kings of the earth and abasing the people of shirk. He was given, of everything, what one like him needs.",
            "bn": "‘সব কিছু’ শুনলে মনে হয় সীমাহীন, আর ইবন কাসীর পাঠককে সেভাবে বুঝতে দেন না। তিনি এর পাশে রাখেন সাবার রানি সম্পর্কে হুদহুদের কথা: ওয়া উতিয়াত মিন কুল্লি শাই, আর তাকে সব কিছুই দেওয়া হয়েছে (২৭:২৩)। এর মানে, তিনি বলেন, তার মতো বাদশাহদের যা দেওয়া হয় তার সব। যুলকারনাইনের বেলাতেও তাই। আল্লাহ তাঁর জন্য সহজ করে দিয়েছিলেন অঞ্চল, জনপদ আর দেশ জয়ের পথ ও সরঞ্জাম, শত্রুকে পরাস্ত করা, পৃথিবীর বাদশাহদের দমন করা আর শিরককারীদের অবনত করা। তাঁর মতো একজনের যা দরকার, প্রতিটি বিষয় থেকে তা-ই তাঁকে দেওয়া হয়েছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an reads of everything the same way: all things a ruler needs to run the affairs of a state. It calls him the righteous king and says Allah supplied what that time required so he could keep a just rule and extend his reach. Notice where Ibn Kathir's comparison leads. The same words, of all things, were said of a queen whom the very next verse finds prostrating to the sun with her people (27:24). Being given of everything settles nothing about a person's worth. What settles it is what the means are used for.",
            "bn": "মাআরিফুল কুরআনও ‘সব কিছু’ এভাবেই বোঝে: রাষ্ট্র চালাতে একজন শাসকের যা কিছু লাগে তার সব। মাআরিফ তাঁকে বলে নেককার বাদশাহ, আর জানায়, ন্যায়ের শাসন টিকিয়ে রাখতে ও প্রভাব বাড়াতে সেই যুগে যা প্রয়োজন ছিল আল্লাহ তাঁকে তা জুগিয়েছিলেন। ইবন কাসীরের তুলনাটা কোথায় নিয়ে যায়, খেয়াল করুন। ‘সব কিছু’ কথাটা বলা হয়েছিল এমন এক রানি সম্পর্কে, ঠিক পরের আয়াতেই যাকে তার জাতিসহ সূর্যকে সেজদা করতে দেখা যায় (২৭:২৪)। সব কিছু পাওয়া কারও মর্যাদা ঠিক করে দেয় না। মর্যাদা ঠিক হয় উপায়গুলো কোন কাজে লাগল তা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Horses Tethered to the Pleiades",
          "bn": "সুরাইয়া তারায় ঘোড়া বাঁধা"
        },
        "p": [
          {
            "en": "Large words invite large stories. Ibn Kathir reports, through Ibn Lahi'ah, that Mu'awiyah ibn Abi Sufyan asked Ka'b al-Ahbar: Is it you who says Dhul-Qarnayn used to tether his horses to the Pleiades? Ka'b replied: If I said it, Allah has said, and We gave him of everything a means. Ka'b had used the verse's of everything to vouch for what he found in his scrolls, a cavalry stabled among the stars. Mu'awiyah would not accept it, and Ibn Kathir sides with him without hesitation.",
            "bn": "বড় শব্দ বড় গল্প ডেকে আনে। ইবন কাসীর ইবন লাহীআর সূত্রে বর্ণনা করেন, মুআবিয়া ইবন আবী সুফিয়ান (রাঃ) কা'ব আল-আহবারকে জিজ্ঞেস করলেন: আপনিই কি বলেন যে যুলকারনাইন সুরাইয়া তারায় নিজের ঘোড়া বেঁধে রাখতেন? কা'ব জবাব দিলেন: যদি বলেও থাকি, আল্লাহ তো বলেছেন, আর আমি তাঁকে সব কিছুর উপায় দিয়েছিলাম। নিজের পুঁথিপত্রে যা পেয়েছিলেন, তারাদের মাঝে আস্তাবল বানানো সেই ঘোড়সওয়ার বাহিনীর পক্ষে কা'ব সাক্ষী মেনেছিলেন আয়াতের ‘সব কিছু’ কথাটাকে। মুআবিয়া (রাঃ) তা মানেননি, আর ইবন কাসীর কোনো দ্বিধা ছাড়াই তাঁর পক্ষ নেন।"
          },
          {
            "en": "Mu'awiyah's rejection, Ibn Kathir writes, is the right view, and the truth is with him. Mu'awiyah used to say of Ka'b that they would come upon falsehood in him, meaning in what he passed on, not that he knowingly invented. The trouble was his scrolls: Israelite reports, most of them changed, distorted and made up, and with the report of Allah and His Messenger we have no need of them at all. Ka'b's reading is neither sound nor fitting, for humans have no way to such things, nor to climbing the paths of the heavens.",
            "bn": "ইবন কাসীর লেখেন, মুআবিয়া (রাঃ) যা অস্বীকার করেছিলেন সেটাই সঠিক, সত্য তাঁর পক্ষেই। তিনি কা'ব সম্পর্কে বলতেন, আমরা তাঁর কথায় মিথ্যা খুঁজে পেতাম। মানে তিনি যা বর্ণনা করতেন তাতে, জেনেশুনে বানিয়ে বলতেন এমন নয়। সমস্যা ছিল তাঁর পুঁথিগুলোতে। সেগুলো ইসরাঈলী বর্ণনা, যার বেশির ভাগই বদলানো, বিকৃত আর বানানো, আর আল্লাহ ও তাঁর রাসূলের সংবাদ থাকতে এসবের কোনো প্রয়োজনই আমাদের নেই। কা'বের ব্যাখ্যা সঠিকও নয়, মানানসইও নয়। কারণ মানুষের পক্ষে এমন কিছুতে পৌঁছানোর কোনো পথ নেই, আসমানের পথ বেয়ে ওপরে ওঠারও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Names, No Verdict",
          "bn": "নাম অনেক, রায় নেই"
        },
        "p": [
          {
            "en": "The verse names no man, and the reports rushed to fill the gap. On this verse al-Qurtubi relays, without comment, a report from Uqbah ibn Amir that the Prophet ﷺ told some People of the Book that Dhul-Qarnayn began as a youth of the Romans and built a city called Alexandria. Ibn Kathir, on 18:83, judges that report weak: long, containing things that are objectionable, not soundly traced to the Prophet ﷺ, and at most a report of the Children of Israel. The commentaries consulted here trace nothing else on this verse to the Prophet ﷺ, so it has no sound hadith of its own.",
            "bn": "আয়াতে কোনো মানুষের নাম নেই, আর বর্ণনাগুলো সেই ফাঁক ভরাতে ছুটে এসেছে। এই আয়াতের ব্যাখ্যায় কুরতুবী কোনো মন্তব্য ছাড়াই উকবা ইবন আমির (রাঃ) থেকে একটি বর্ণনা আনেন। তাতে আছে, নবী ﷺ কয়েকজন আহলে কিতাবকে বলেছিলেন, যুলকারনাইন শুরুতে ছিলেন রোমের এক যুবক, আর তিনি আলেকজান্দ্রিয়া নামে এক শহর বানিয়েছিলেন। ইবন কাসীর ১৮:৮৩-এর ব্যাখ্যায় বর্ণনাটিকে দুর্বল বলেন। তাঁর মতে এটি দীর্ঘ, এতে আপত্তিকর কথা আছে, নবী ﷺ পর্যন্ত এর সূত্র সঠিক নয়, আর বড়জোর বলা যায় এটি বনী ইসরাঈলের বর্ণনা। এখানে দেখা তাফসীরগুলোতে এ আয়াত সম্পর্কে নবী ﷺ পর্যন্ত পৌঁছানো আর কিছু নেই, ফলে এ আয়াতের নিজস্ব কোনো সহীহ হাদীস নেই।"
          },
          {
            "en": "Ibn Kathir then separates two men. The man from the Romans was the second Alexander, son of Philip the Macedonian, whose minister was Aristotle, about 300 years before the Messiah. The first, the figure in the Qur'an, al-Azraqi and others place in the time of Ibrahim (AS), circling the House with him when he built it. Others do not separate them. Al-Baghawi lists two names, Marzuban ibn Marzubah the Greek and al-Iskandar ibn Filfus the Roman, and al-Qurtubi records many more, with eras ranging from the age of Ibrahim (AS) to the interval after Isa (AS).",
            "bn": "এরপর ইবন কাসীর দুজন মানুষকে আলাদা করেন। রোমের যিনি, তিনি দ্বিতীয় ইসকান্দার, মেসিডোনিয়ার ফিলিপের পুত্র, অ্যারিস্টটল ছিলেন যাঁর মন্ত্রী, আর তাঁর সময় মাসীহের প্রায় ৩০০ বছর আগে। প্রথমজন, কুরআনে যাঁর কথা, তাঁকে আজরাকী ও অন্যরা ইবরাহীম (আঃ)-এর যুগে রাখেন। ইবরাহীম (আঃ) কাবাঘর নির্মাণ করলে তিনি তাঁর সঙ্গে তাওয়াফ করেছিলেন। অন্যরা দুজনকে আলাদা করেন না। বাগাভী দুটি নাম উল্লেখ করেন: মারযুবান ইবন মারযুবা আল-ইউনানী, আর ইসকান্দার ইবন ফিলফুস আর-রূমী। কুরতুবী আরও অনেক নাম আনেন। তাঁর যুগ নিয়েও মত ছড়িয়ে আছে ইবরাহীম (আঃ)-এর সময় থেকে ঈসা (আঃ)-এর পরের বিরতিকাল পর্যন্ত।"
          },
          {
            "en": "For the title, al-Baghawi gathers the reasons given: al-Zuhri said he reached the two horns of the sun, its east and its west; or he ruled Rome and Persia; or he dreamed he held the sun by its two horns; or he had two locks of hair. At-Tabari carries Ali's report that he called his people to Allah and they struck him on the side of his head and he died; Allah revived him, and they struck the other side. Whether he was a prophet, al-Baghawi says, was disputed, and most held him a just, righteous king. None of this is settled, and the verse does not need it settled.",
            "bn": "উপাধির কারণ হিসেবে বাগাভী নানা মত একসঙ্গে আনেন। যুহরী বলেছেন, তিনি সূর্যের দুই শিং, অর্থাৎ পূর্ব ও পশ্চিম প্রান্তে পৌঁছেছিলেন। কেউ বলেছেন, তিনি রোম ও পারস্য শাসন করতেন। কেউ বলেছেন, তিনি স্বপ্নে দেখেছিলেন সূর্যের দুই শিং ধরে আছেন। কারও মতে তাঁর চুলের দুটি গোছা ছিল। তাবারী আলী (রাঃ)-এর বর্ণনা আনেন: তিনি নিজের জাতিকে আল্লাহর দিকে ডেকেছিলেন, তারা তাঁর মাথার এক পাশে আঘাত করলে তিনি মারা যান। আল্লাহ তাঁকে জীবিত করেন, তারা আবার আরেক পাশে আঘাত করে। তিনি নবী ছিলেন কি না, বাগাভী বলেন তা নিয়ে মতভেদ আছে, আর অধিকাংশের মতে তিনি ছিলেন ন্যায়পরায়ণ নেককার বাদশাহ। এর কোনোটিরই মীমাংসা হয়নি, আর আয়াতের বক্তব্যের জন্য মীমাংসার দরকারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Power Placed in the Hand",
          "bn": "হাতে তুলে দেওয়া ক্ষমতা"
        },
        "p": [
          {
            "en": "As-Sa'di draws the lesson from the pairing of gift and action. Not everyone who holds some of the means walks that path, he says, nor is everyone able to use them; when ability over the true means meets acting on it, the aim is reached. The verse adds who gives: Allah establishes, Allah grants. Power is placed in a hand and held by leave. The verse describes a ruler in his own story, by Allah's grant, and licenses no one today to claim conquest in His name, nor judges any living people. A general narration, not tied to this verse, names the trust.",
            "bn": "দান আর আমলের এই জোড় থেকে সা'দী শিক্ষাটা বের করেন। তিনি বলেন, যার কাছে কিছু উপায় আছে সে-ই যে সেই পথে চলে তা নয়, আর সবাই উপায় কাজে লাগাতেও পারে না। সত্যিকারের উপায়ের উপর সামর্থ্য আর তা দিয়ে কাজ করা যখন একসঙ্গে হয়, তখনই লক্ষ্য অর্জিত হয়। আয়াত জানিয়ে দেয় দাতা কে: প্রতিষ্ঠা দেন আল্লাহ, উপায়ও দেন আল্লাহ। ক্ষমতা হাতে তুলে দেওয়া জিনিস, তাঁর অনুমতিতেই ধরে রাখা। আয়াতটি আল্লাহর দানে নিজের কাহিনির ভেতরে এক শাসকের বর্ণনা দেয়। আজ কাউকে আল্লাহর নামে দেশ দখলের অনুমতি দেয় না, কোনো জীবিত জাতি সম্পর্কে রায়ও দেয় না। এ আয়াতের সঙ্গে যুক্ত নয় এমন এক সাধারণ বর্ণনা সেই আমানতের কথা বলে।"
          },
          {
            "en": "Sahih al-Bukhari (7138) records from Abdullah ibn Umar that Allah's Messenger ﷺ said: \"Surely! Everyone of you is a guardian and is responsible for his charges: The Imam (ruler) of the people is a guardian and is responsible for his subjects; a man is the guardian of his family (household) and is responsible for his subjects; a woman is the guardian of her husband's home and of his children and is responsible for them; and the slave of a man is a guardian of his master's property and is responsible for it. Surely, everyone of you is a guardian and responsible for his charges.\"",
            "bn": "সহীহ বুখারী (৭১৩৮) আবদুল্লাহ ইবন উমর (রাঃ) থেকে উল্লেখ করে, আল্লাহর রাসূল ﷺ বলেছেন: ‘জেনে রাখো, তোমরা প্রত্যেকেই দায়িত্বশীল, আর প্রত্যেকেই নিজের দায়িত্বাধীনদের বিষয়ে জিজ্ঞাসিত হবে। মানুষের উপর যে ইমাম, সে দায়িত্বশীল এবং নিজের প্রজাদের বিষয়ে জিজ্ঞাসিত হবে। পুরুষ তার পরিবারের দায়িত্বশীল এবং তাদের বিষয়ে জিজ্ঞাসিত হবে। নারী তার স্বামীর ঘর ও সন্তানদের দায়িত্বশীল এবং তাদের বিষয়ে জিজ্ঞাসিত হবে। মানুষের দাস তার মনিবের সম্পদের দায়িত্বশীল এবং সে বিষয়ে জিজ্ঞাসিত হবে। জেনে রাখো, তোমরা প্রত্যেকেই দায়িত্বশীল, আর প্রত্যেকেই নিজের দায়িত্বাধীনদের বিষয়ে জিজ্ঞাসিত হবে।’"
          }
        ]
      }
    ]
  },
  "18:87": {
    "sections": [
      {
        "h": {
          "en": "A King Given the Means",
          "bn": "সব উপকরণ পাওয়া এক রাজা"
        },
        "p": [
          {
            "en": "After the account of al-Khidr, the surah turns to a new figure. People had asked about him, and the answer opens plainly: \"I will recite to you about him a report\" (18:83), then \"Indeed, We established him upon the earth, and We gave him from everything a way\" (18:84). As-Sa'di stops the reader before the imagination runs ahead. The means God gave Dhul-Qarnayn, he says, were not detailed by God or His Messenger, and no report conveys them in a way that yields knowledge; so the only course is silence about them, and to pay no heed to the tellers of Israelite tales.",
            "bn": "খিযিরের ঘটনার পর সূরা নতুন এক ব্যক্তির দিকে ফেরে। লোকেরা তাঁর কথা জিজ্ঞেস করেছিল, আর জবাব শুরু হয় সোজা কথায়, ‘আমি তার বিষয় তোমাদের নিকট কিছু বর্ণনা করব’ (১৮:৮৩), এরপর ‘আমি তাকে পৃথিবীতে আধিপত্য দান করেছিলাম আর তাকে সব রকমের উপায় উপাদান দিয়েছিলাম’ (১৮:৮৪)। সাদী পাঠকের কল্পনাকে আগেই থামিয়ে দেন। আল্লাহ যুলকারনাইনকে যেসব উপায় দিয়েছিলেন, তিনি বলেন, তা আল্লাহ বা তাঁর রাসূল খুলে বলেননি, আর কোনো নির্ভরযোগ্য বর্ণনাও তা জ্ঞান দেওয়ার মতো করে পৌঁছায়নি। তাই একমাত্র পথ হলো সে বিষয়ে চুপ থাকা, আর ইসরাইলি গল্পকারদের কথায় কান না দেওয়া।"
          },
          {
            "en": "What we do know in sum is enough. As-Sa'di reads the means as strong and many, inward and outward, by which Dhul-Qarnayn came to hold a great and ordered army, subdued his enemies, and found his way to the far reaches of the earth, its east and its west. On the words \"So he followed a way\" (18:85), Ibn Kathir gathers Ibn Abbas, Mujahid and Qatadah to a single sense: he followed the routes and landmarks of the earth. This is the picture the verses build, a man of real power on the move, and now moving west.",
            "bn": "মোটামুটি যা জানি, তা-ই যথেষ্ট। সাদীর মতে সেই উপায় ছিল শক্তিশালী ও অনেক, ভেতরের ও বাইরের। এর জোরেই যুলকারনাইন গড়ে তোলেন বিশাল ও সুশৃঙ্খল বাহিনী, শত্রুদের বশে আনেন, আর পৌঁছে যান পৃথিবীর দূর প্রান্তে, পূর্বে ও পশ্চিমে। ‘একবার সে এক রাস্তা ধরল’ (১৮:৮৫) কথাটির ব্যাখ্যায় ইবন কাসীর দেখান, ইবন আব্বাস, মুজাহিদ আর কাতাদা সবাই এক অর্থ বলেছেন: সে পৃথিবীর পথঘাট আর চিহ্ন ধরে এগিয়ে চলল। আয়াতগুলো এই ছবিই আঁকে: সত্যিকারের ক্ষমতার অধিকারী এক মানুষ পথে বেরিয়েছেন, আর এবার চলেছেন পশ্চিমে।"
          }
        ]
      },
      {
        "h": {
          "en": "At the Setting of the Sun",
          "bn": "সূর্যাস্তের প্রান্তে"
        },
        "p": [
          {
            "en": "\"Until, when he reached the setting of the sun, he found it setting in a spring of murky water\" (18:86). Ibn Kathir handles the strange image with care. That Dhul-Qarnayn reached the place in the sky where the sun sets, he says, is impossible, and the storytellers' claim that he travelled so far west the sun set behind him is not true at all; most of it is drawn from the myths of the People of the Book and the fabrications of their heretics. What he saw was the sun as though it were setting in the ocean, the sight of anyone who stands on a shore at dusk.",
            "bn": "‘চলতে চলতে যখন সে সূর্যাস্তের স্থানে পৌঁছল, তখন সে সূর্যকে অস্বচ্ছ জলাশয়ে ডুবতে দেখল’ (১৮:৮৬)। এই অদ্ভুত ছবিটি ইবন কাসীর সামলান সতর্কতার সঙ্গে। যুলকারনাইন আকাশের যে জায়গায় সূর্য ডোবে সেখানে পৌঁছেছেন, এটা অসম্ভব, তিনি বলেন। আর গল্পকারদের দাবি যে তিনি এত দূর পশ্চিমে গিয়েছিলেন যে সূর্য তাঁর পেছনে ডুবল, তা মোটেই সত্য নয়। এর বেশির ভাগই আহলে কিতাবের কল্পকাহিনি আর তাদের বিভ্রান্তদের বানানো কথা। তিনি যা দেখেছিলেন তা হলো সূর্য যেন সাগরে ডুবছে, সন্ধ্যায় সাগরতীরে দাঁড়ানো যে কারও চোখেই যা ধরা পড়ে।"
          },
          {
            "en": "As-Sa'di and Ma'arif al-Qur'an give the same reason from two angles. For one who has water between himself and the western horizon, as-Sa'di notes, the sun appears to sink into the water itself though it stays high above. Ma'arif explains hami'ah as dark mud: water lying over black mud looks black, and an onlooker in open country, with no mountain or tree or building in view, feels the sun sinking into the land. And there \"he found near it a people,\" the point at which the choice that follows is set before him.",
            "bn": "সাদী আর মাআরিফুল কুরআন একই কারণ দেন দুই দিক থেকে। যার আর পশ্চিম দিগন্তের মাঝে পানি থাকে, সাদী বলেন, তার কাছে সূর্য যেন সেই পানিতেই ডুবছে মনে হয়, যদিও তা অনেক উঁচুতে। মাআরিফ ‘হামিআ’-কে ব্যাখ্যা করে কালো কাদা হিসেবে: কালো কাদার উপর জমে থাকা পানি কালো দেখায়, আর খোলা মাঠে দাঁড়ানো দর্শকের কাছে, সামনে যখন কোনো পাহাড় গাছ বা ঘরবাড়ি নেই, মনে হয় সূর্য মাটিতেই তলিয়ে যাচ্ছে। আর সেখানেই ‘সে একটি জাতির লোকেদের সাক্ষাৎ পেল’, যে মুহূর্তে তাঁর সামনে রাখা হয় পরের সিদ্ধান্তটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Punish, or Do Them Good",
          "bn": "শাস্তি, নাকি সদাচার"
        },
        "p": [
          {
            "en": "\"We said, O Dhul-Qarnayn, either you punish them or else adopt among them a way of goodness\" (18:86). Ibn Kathir reads this as real power placed in his hand together with a genuine choice: he could kill the men and take captives, or set them free, with or without ransom. As-Sa'di adds the ground for the choice. The people were, on the face of it, disbelievers or corrupt, or had something of that in them, for had they been believers who were not corrupt, no leave to punish them would have been given at all.",
            "bn": "‘আমি বললাম, হে যুলকারনাইন! তুমি তাদেরকে শাস্তি দিতে পার কিংবা তাদের সঙ্গে সদয় ব্যবহারও করতে পার’ (১৮:৮৬)। ইবন কাসীরের মতে, এখানে তাঁর হাতে সত্যিকারের ক্ষমতা দেওয়া হয়েছিল, সঙ্গে বেছে নেওয়ার সত্যিকারের এখতিয়ারও: তিনি চাইলে পুরুষদের হত্যা করে বাকিদের বন্দি করতে পারতেন, কিংবা মুক্তিপণ নিয়ে বা না নিয়ে ছেড়ে দিতে পারতেন। এই এখতিয়ার কেন দেওয়া হলো, সাদী তা-ও বলেন। বাহ্যত লোকগুলো ছিল কাফির কিংবা ফাসিক, অথবা তাদের মধ্যে এর কিছুটা ছিল। কারণ তারা যদি ফাসিক নয় এমন মুমিন হতো, তাহলে তাদের শাস্তি দেওয়ার অনুমতিই দেওয়া হতো না।"
          },
          {
            "en": "Ma'arif al-Qur'an reads his answer as the second option chosen with an order to it. He would first bring them toward faith through the message, good counsel and information; then he would punish those who stood by their disbelief and reward those who believed and did good. The verse before us is the first half of that ruling, the wrongdoer's portion. Its counterpart, the believer who does good and is met with the best (18:88), waits in the next line, and the surah lets him wait.",
            "bn": "মাআরিফুল কুরআনের মতে তিনি দ্বিতীয় পথটাই বেছে নিয়েছিলেন, তবে একটা ধাপ মেনে। প্রথমে তিনি দাওয়াত, ভালো উপদেশ আর সত্য জানিয়ে দেওয়ার মাধ্যমে তাদের ঈমানের দিকে আনবেন। তারপর যারা কুফরিতে অটল থাকবে তাদের শাস্তি দেবেন, আর যারা ঈমান আনবে ও নেক আমল করবে তাদের পুরস্কার দেবেন। আমাদের সামনের আয়াতটি সেই সিদ্ধান্তের প্রথম অর্ধেক, অন্যায়কারীর ভাগ। এর অন্য অর্ধেক, যে ঈমান আনে, নেক আমল করে আর উত্তম প্রতিদান পায় (১৮:৮৮), আছে পরের আয়াতে; সূরা তাকে সেখানেই অপেক্ষায় রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is the Wrongdoer",
          "bn": "অন্যায়কারী আসলে কে"
        },
        "p": [
          {
            "en": "\"He said, As for whoever wrongs, we will punish him\" (18:87). Here the commentators consulted for this verse speak with a single voice on who the wrongdoer is. Ibn Kathir reads man zalama as the person who persists in his disbelief and in associating others with his Lord. At-Tabari and al-Baghawi render it simply as whoever disbelieves. Al-Qurtubi has whoever stands firm upon disbelief among you. As-Sa'di glosses the wrong as being by disbelief. Al-Muyassar reads it as someone who wrongs himself by rejecting his Lord.",
            "bn": "‘সে বলল, যে ব্যক্তি যুলম করবে আমি তাকে অচিরেই শাস্তি দেব’ (১৮:৮৭)। অন্যায়কারী কে, এ প্রশ্নে এই আয়াতের জন্য দেখা তাফসীরগুলো এক সুরে কথা বলে। ইবন কাসীরের কাছে ‘মান যালামা’ মানে সেই ব্যক্তি, যে নিজের কুফরি আর রবের সঙ্গে শিরকে অটল থাকে। তাবারী আর বাগাভী সোজা বলেন, যে কুফরি করে। কুরতুবীর ভাষায়, তোমাদের মধ্যে যে কুফরির ওপর অনড় থাকে। সাদীর ব্যাখ্যায় যুলমটা হলো কুফরি। মুয়াসসার বলে, যে নিজের রবকে অস্বীকার করে নিজের ওপরই যুলম করে।"
          },
          {
            "en": "The point of that agreement matters. The wrong that draws the ruler's punishment is not a private slight against the king, nor injustice in the loose modern sense, but persistence in rejecting God after the call has reached the people. Al-Muyassar's phrase locates the first victim of the wrong inside the wrongdoer himself, the very soul that committed it. This is worth holding onto: the verse is not a warrant for a ruler to strike whoever crosses him, but a picture of judgment falling where truth was knowingly refused.",
            "bn": "এই ঐকমত্যের গুরুত্ব আছে। যে অন্যায়ের কারণে শাসক শাস্তি দেন, তা রাজার প্রতি ব্যক্তিগত অসম্মান নয়, আজকের ঢিলেঢালা অর্থে অবিচারও নয়। তা হলো দাওয়াত পৌঁছানোর পরও আল্লাহকে অস্বীকার করে যাওয়া। মুয়াসসারের কথায় দেখা যায়, এই অন্যায়ের প্রথম শিকার অন্যায়কারী নিজেই, তার সেই নফস, যে অন্যায়টা করেছে। কথাটা মনে রাখা দরকার: আয়াতটি শাসককে এই অনুমতি দেয় না যে তার বিরুদ্ধে যে-ই যাবে তাকেই সে আঘাত করবে। এ হলো এমন বিচারের ছবি, যা নেমে আসে সেখানে, যেখানে জেনেবুঝে সত্যকে ফিরিয়ে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Punishment in This Life",
          "bn": "দুনিয়ায় এক শাস্তি"
        },
        "p": [
          {
            "en": "\"We will punish him\" is the first arm of the sentence, and it lands here, in the world. Qatadah, quoted by both at-Tabari and Ibn Kathir, reads the punishing as killing. Al-Muyassar puts it in a single word, that this chastisement is in this world. So the ruler, given the choice and the power, acts on the plainest reading of his charge: whoever persists in disbelief after the call is put to death. This is the worldly half, carried out by a hand that holds real authority.",
            "bn": "‘আমি তাকে শাস্তি দেব’, বাক্যের এই প্রথম অংশ কার্যকর হয় এখানেই, দুনিয়ায়। তাবারী আর ইবন কাসীর দুজনেই কাতাদার কথা উদ্ধৃত করেন; তাঁর মতে এই শাস্তি মানে হত্যা। মুয়াসসার এক কথায় বলে, এই আযাব দুনিয়ার। তাই এখতিয়ার আর ক্ষমতা পেয়ে শাসক তাঁর দায়িত্বের সবচেয়ে সরল অর্থ মেনে কাজ করেন: দাওয়াত পাওয়ার পরও যে কুফরিতে অটল থাকে, তাকে মৃত্যুদণ্ড দেওয়া হয়। এ হলো দুনিয়ার অর্ধেক, যা কার্যকর হয় সত্যিকারের কর্তৃত্ব যাঁর হাতে, তাঁর মাধ্যমে।"
          },
          {
            "en": "Ibn Kathir also passes on two further reports about the manner of it, and it is worth naming them as reports, not as certainties. As-Suddi held that Dhul-Qarnayn heated vessels of copper and cast the wrongdoers in until they melted; Wahb ibn Munabbih held that a darkness was set upon them that entered their mouths and homes. Ibn Kathir seals each with \"and Allah knows best.\" The verse itself commits to none of this detail. It says only that the wrongdoer will be punished, and leaves the how in the transmitters' hands.",
            "bn": "এর ধরন নিয়ে ইবন কাসীর আরও দুটি বর্ণনা এনেছেন। এগুলোকে বর্ণনা বলেই উল্লেখ করা উচিত, নিশ্চিত সত্য হিসেবে নয়। সুদ্দীর মতে, যুলকারনাইন তামার পাত্র গরম করে অন্যায়কারীদের তাতে ফেলতেন, যতক্ষণ না তারা গলে যেত। ওয়াহব ইবন মুনাব্বিহর মতে, তাদের ওপর এমন এক অন্ধকার চাপিয়ে দেওয়া হতো, যা তাদের মুখে আর ঘরে ঢুকে পড়ত। ইবন কাসীর দুটির শেষেই বলেন, ‘আল্লাহই ভালো জানেন।’ আয়াত নিজে এসব খুঁটিনাটির কোনোটাই বলে না। আয়াত শুধু বলে অন্যায়কারীকে শাস্তি দেওয়া হবে; কীভাবে, সে কথা বর্ণনাকারীদের হাতে ছেড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Terror Beyond the Worst",
          "bn": "সবচেয়ে খারাপের চেয়েও কঠিন"
        },
        "p": [
          {
            "en": "\"Then he will be returned to his Lord, and He will punish him with a terrible punishment\" (18:87). At-Tabari reads the word nukr as a mighty punishment, and names it: it is the chastisement of Hell. Al-Qurtubi keeps to the same, a severe punishment in Hell, and sets its time on the Day of Resurrection. Al-Muyassar too has a mighty punishment in the Fire of Hell. The ruler's sentence, in other words, is not the end of the account; it is returned to the One before whom every ruler stands.",
            "bn": "‘অতঃপর তাকে তার প্রতিপালকের কাছে ফিরিয়ে আনা হবে, তখন তিনি তাকে কঠিন আযাব দেবেন’ (১৮:৮৭)। তাবারী ‘নুকর’ শব্দটিকে পড়েন এক বিরাট শাস্তি হিসেবে, আর তা চিনিয়ে দেন: এ জাহান্নামের আযাব। কুরতুবীও একই কথায় থাকেন, জাহান্নামে এক কঠিন শাস্তি, আর এর সময় ঠিক করেন কিয়ামতের দিন। মুয়াসসারের কাছেও তা জাহান্নামের আগুনে এক বিরাট আযাব। অন্যভাবে বললে, শাসকের রায়ই হিসাবের শেষ নয়। তা ফিরিয়ে দেওয়া হয় সেই সত্তার কাছে, যাঁর সামনে প্রতিটি শাসককেই দাঁড়াতে হয়।"
          },
          {
            "en": "Al-Baghawi reads nukr as munkar, unheard-of, and draws a sharp measure from it: it means the Fire, and the Fire is more nukr than the killing. So the two punishments stand in order, the sword here and a worse thing there, each heavier than the last. As-Sa'di says the wrongdoer attains both penalties, of this world and of the Hereafter. Ibn Kathir sees in the whole line a proof: in it is the affirming of the Return and of reward and recompense, the truth on which the ruler's justice itself rests.",
            "bn": "বাগাভী ‘নুকর’-কে পড়েন ‘মুনকার’ অর্থে, অর্থাৎ যার কথা আগে কেউ শোনেনি, আর তা থেকে একটা স্পষ্ট তুলনা টানেন: এর মানে জাহান্নামের আগুন, আর আগুন হত্যার চেয়েও বেশি ‘নুকর’। তাই দুই শাস্তি আসে পরপর: এখানে তলোয়ার, আর সেখানে এর চেয়েও ভয়ংকর কিছু, পরেরটা আগেরটার চেয়ে ভারী। সাদী বলেন, অন্যায়কারী দুই শাস্তিই পায়, দুনিয়ার আর আখিরাতের। ইবন কাসীর পুরো আয়াতটিতে একটি প্রমাণ দেখেন: এতে আখিরাতে ফিরে যাওয়া আর প্রতিদান ও প্রতিফলের সত্যতা ঘোষণা আছে, আর এই সত্যের ওপরই শাসকের ন্যায়বিচারও দাঁড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Was He a Prophet",
          "bn": "তিনি কি নবী ছিলেন"
        },
        "p": [
          {
            "en": "The Qur'an has God address him directly, \"We said, O Dhul-Qarnayn\" (18:86), and Ma'arif al-Qur'an lets that raise its question honestly. If Dhul-Qarnayn was a prophet, the address came by revelation and there is no difficulty. If his prophethood is not granted, then either he was addressed through a prophet of his time, some reports placing al-Khidr in his company, or the word for revelation is used here in its plain sense, as the Qur'an uses it of the mother of Musa (AS), who was certainly no prophet.",
            "bn": "কুরআনে আল্লাহ তাঁকে সরাসরি সম্বোধন করেছেন, ‘আমি বললাম, হে যুলকারনাইন’ (১৮:৮৬)। মাআরিফুল কুরআন এ থেকে ওঠা প্রশ্নটা খোলাখুলিই তোলে। যুলকারনাইন যদি নবী হয়ে থাকেন, তাহলে এই সম্বোধন এসেছে ওহির মাধ্যমে, এতে কোনো জটিলতা নেই। আর তাঁর নবুয়ত যদি মানা না হয়, তাহলে দুটি সম্ভাবনা। হয় তাঁর সময়ের কোনো নবীর মাধ্যমে তাঁকে সম্বোধন করা হয়েছিল; কিছু বর্ণনায় খিযিরকে তাঁর সঙ্গী বলা হয়েছে। নয়তো ওহি শব্দটা এখানে সাধারণ অর্থে এসেছে, যেমন কুরআন মূসা (আঃ)-এর মায়ের বেলায় শব্দটা ব্যবহার করেছে, অথচ তিনি নিশ্চয়ই নবী ছিলেন না।"
          },
          {
            "en": "Ma'arif then cites Abu Hayyan in al-Bahr al-Muhit against reading the matter too loosely. A command to punish and to kill, Abu Hayyan holds, cannot be issued except on the authority of revelation given to a prophet; it cannot rest on illumination or inspiration, nor on any lesser source. From this he concludes that either Dhul-Qarnayn was himself a prophet, or a prophet was present in his time through whom the command came. Ma'arif closes the discussion where careful scholarship does, with \"and Allah knows best,\" and takes no final side.",
            "bn": "বিষয়টাকে হালকাভাবে নেওয়া যে ঠিক নয়, তা বোঝাতে মাআরিফ এরপর আল-বাহরুল মুহীত থেকে আবু হাইয়ানের মত উদ্ধৃত করে। আবু হাইয়ানের মতে, শাস্তি দেওয়া বা হত্যার নির্দেশ নবীর কাছে আসা ওহি ছাড়া দেওয়া যায় না। কাশফ বা ইলহামের ওপর, কিংবা এর চেয়ে নিচু কোনো উৎসের ওপর এমন নির্দেশ দাঁড়াতে পারে না। তাই তাঁর সিদ্ধান্ত: হয় যুলকারনাইন নিজেই নবী ছিলেন, নয়তো তাঁর সময়ে কোনো নবী ছিলেন, যাঁর মাধ্যমে নির্দেশটা এসেছিল। সতর্ক আলিমরা যেখানে থামেন, মাআরিফও আলোচনাটা সেখানেই শেষ করে, ‘আল্লাহই ভালো জানেন’ বলে; চূড়ান্ত কোনো পক্ষ নেয় না।"
          },
          {
            "en": "As-Sa'di does not settle the prophethood either, but reads the closing verses as proof that Dhul-Qarnayn was among the righteous, God-befriended kings, just and knowing, since he met God's pleasure in dealing with each person as that person's case deserved. Both as-Sa'di and Ibn Kathir warn plainly against the Israelite tales that gathered around this figure. The commentators consulted here name him with no famous conqueror and pin him to no empire, and neither will we; the surah gives a title and a conduct, not a biography.",
            "bn": "সাদীও নবুয়তের প্রশ্নে চূড়ান্ত কিছু বলেন না। তবে শেষের আয়াতগুলো থেকে তিনি প্রমাণ করেন, যুলকারনাইন ছিলেন আল্লাহর ওলী, নেককার রাজাদের একজন, ন্যায়পরায়ণ ও জ্ঞানী। কারণ তিনি প্রত্যেক মানুষের সঙ্গে তার অবস্থা বুঝে আচরণ করে আল্লাহর সন্তুষ্টি অর্জন করেছিলেন। সাদী আর ইবন কাসীর দুজনেই এই ব্যক্তিকে ঘিরে জমে ওঠা ইসরাইলি গল্পের ব্যাপারে সোজাসুজি সতর্ক করেন। এখানে যেসব তাফসীর দেখা হয়েছে, সেগুলো তাঁকে কোনো বিখ্যাত বিজেতার সঙ্গে মেলায় না, কোনো সাম্রাজ্যের সঙ্গেও জুড়ে দেয় না; আমরাও তা করব না। সূরা দেয় একটি উপাধি আর একটি আচরণের ছবি, কোনো জীবনী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Justice Is Not a License",
          "bn": "ন্যায় কোনো ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly, in both directions. The verse records a ruler, given authority and a choice by God, who punished those persisting in disbelief after the call and rewarded those who believed. As-Sa'di calls his conduct siyasa shar'iyya, governance by sacred law, and it is precisely this that earned him praise, for God granted him the success to meet His pleasure. The example runs through lawful, God-given authority acting within its bounds. It is no warrant for a private person to punish, and it passes no verdict on any living individual or community.",
            "bn": "কথাটা সোজাসুজি বলা দরকার, দুই দিক থেকেই। আয়াতে আছে এমন এক শাসকের কথা, যাঁকে আল্লাহ কর্তৃত্ব আর এখতিয়ার দিয়েছিলেন। দাওয়াত পৌঁছানোর পরও যারা কুফরিতে অটল ছিল, তিনি তাদের শাস্তি দিয়েছিলেন, আর যারা ঈমান এনেছিল তাদের পুরস্কৃত করেছিলেন। সাদী তাঁর এই আচরণকে বলেন সিয়াসাতে শারইয়া, অর্থাৎ শরিয়তভিত্তিক শাসন। ঠিক এ কারণেই তিনি প্রশংসা পেয়েছেন, কারণ আল্লাহ তাঁকে নিজের সন্তুষ্টি অর্জনের তাওফিক দিয়েছিলেন। এই দৃষ্টান্ত খাটে কেবল বৈধ, আল্লাহর দেওয়া কর্তৃত্বের বেলায়, যখন তা নিজের সীমার ভেতরে থাকে। কোনো সাধারণ মানুষ নিজে শাস্তি দেবে, এর অনুমতি এখানে নেই। আর জীবিত কোনো ব্যক্তি বা জনগোষ্ঠী সম্পর্কেও এ আয়াত কোনো রায় দেয় না।"
          },
          {
            "en": "No sound hadith is narrated specifically on this verse, so none is forced into it. On the wider theme of just rule, Sahih al-Bukhari records that the Prophet ﷺ named, among those whom Allah will shade on the Day when there is no shade but His, \"a just ruler\" — a general narration about justice, not a comment tied to Dhul-Qarnayn's words. So the verse leaves us with a standard, not a sword: correct wrong within your lawful bounds, warn before you judge, and remember that the final reckoning is returned to the Lord, to whom the ruler himself will be returned.",
            "bn": "এই আয়াতের উপর নির্দিষ্টভাবে কোনো সহিহ হাদিস বর্ণিত নেই, তাই জোর করে কোনোটি এতে বসানো হয়নি। ন্যায়শাসনের বিস্তৃত বিষয়ে সহিহ বুখারিতে এসেছে যে নবী ﷺ তাঁদের মধ্যে ‘ন্যায়পরায়ণ শাসক’-কে গণ্য করেছেন, যাঁদের আল্লাহ সেদিন ছায়া দেবেন যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না। এটি ন্যায় নিয়ে এক সাধারণ বর্ণনা, যুলকারনাইনের কথার সঙ্গে বাঁধা কোনো মন্তব্য নয়। তাই আয়াত আমাদের হাতে দেয় একটি মানদণ্ড, তলোয়ার নয়: নিজের বৈধ সীমার ভেতরে অন্যায় শোধরান, বিচার করার আগে সতর্ক করুন, আর মনে রাখুন শেষ হিসাব ফিরিয়ে দেওয়া হয় সেই রবের কাছে, যাঁর কাছে শাসক নিজেও ফিরে যাবেন।"
          }
        ]
      }
    ]
  },
  "18:91": {
    "sections": [
      {
        "h": {
          "en": "The Shortest of Three Journeys",
          "bn": "তিন সফরের সবচেয়ে ছোটটি"
        },
        "p": [
          {
            "en": "Kadhalika, wa-qad ahatna bima ladayhi khubra: so it was, and We had encompassed in knowledge all that he had. Six Arabic words, and they close an episode. Each of Dhul-Qarnayn's three journeys in this surah opens the same way, with a means followed and a place reached (18:85, 18:89, 18:92). The western journey runs over three verses and carries a divine address, a choice and his answer (18:86 to 18:88). The eastern one has a single verse of arrival, and then this one.",
            "bn": "কাযালিকা, ওয়া কাদ আহাতনা বিমা লাদাইহি খুবরা: এমনই ছিল, আর তার কাছে যা কিছু ছিল, সবই আমি জ্ঞান দিয়ে ঘিরে রেখেছিলাম। আরবিতে মাত্র ছয়টি শব্দ, আর এতেই একটি পর্ব শেষ। এ সূরায় যুলকারনাইনের তিনটি সফরই শুরু হয় একই ভঙ্গিতে: একটি উপায় অনুসরণ, তারপর কোনো এক জায়গায় পৌঁছানো (১৮:৮৫, ১৮:৮৯, ১৮:৯২)। পশ্চিমের সফর চলে তিন আয়াত ধরে। সেখানে আল্লাহর সম্বোধন আছে, একটি বাছাইয়ের সুযোগ আছে, আর আছে তার জবাব (১৮:৮৬ থেকে ১৮:৮৮)। পূর্বের সফরে পৌঁছানোর কথা এক আয়াতে, তারপর শুধু এই আয়াত।"
          },
          {
            "en": "Look at what is missing. In the west he is told he may punish or do good, and he states his policy aloud. In the east no one speaks. He finds the sun rising on a people for whom, Allah says, We had made no shelter from it (18:90), and the account moves on: the next verse begins, then he followed a means (18:92), toward the two barriers. Between arrival and departure stands only this verse, tying the visit back to what came before and resting all of it inside Allah's knowledge.",
            "bn": "কী নেই, সেদিকে একবার তাকান। পশ্চিমে তাকে বলা হয়, চাইলে শাস্তি দিতে পারো, চাইলে সদয় হতে পারো, আর তিনি নিজের নীতি মুখে ঘোষণা করেন। পূর্বে কেউ কথা বলে না। তিনি দেখেন, সূর্য উঠছে এমন এক জাতির উপর, আল্লাহ বলছেন যাদের জন্য আমি রোদ থেকে কোনো আড়াল রাখিনি (১৮:৯০)। তারপরই কাহিনি এগিয়ে যায়। পরের আয়াত শুরু হয়, তারপর সে আরেক উপায় ধরল (১৮:৯২), দুই প্রাচীরের দিকে। আসা আর চলে যাওয়ার মাঝে দাঁড়িয়ে আছে কেবল এই আয়াত। এক শব্দে সফরটাকে আগের ঘটনার সঙ্গে জুড়ে দেয়, আর পুরোটা রেখে দেয় আল্লাহর জ্ঞানের ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Like the West, but How?",
          "bn": "পশ্চিমের মতো, কোন অর্থে?"
        },
        "p": [
          {
            "en": "At-Tabari reads kadhalika as part of the journey itself. Its meaning, he says, is: then he followed a means likewise, until he reached the rising of the sun; the word, in his phrase, belongs to the verb atba'a. Put plainly, the sentence runs: he followed a means until he reached the sun's rising, just as he had followed a means until he reached its setting. On this reading the comparison is between two roads. The east was reached the way the west was, by a given means patiently followed.",
            "bn": "তাবারী কাযালিকা শব্দটিকে সফরেরই অংশ ধরেন। তাঁর ব্যাখ্যায় অর্থ দাঁড়ায়: তারপর সে একইভাবে আরেক উপায় ধরল, শেষে সূর্যোদয়ের স্থানে পৌঁছল। তাঁর ভাষায়, শব্দটি আতবাআ ক্রিয়ার সঙ্গে যুক্ত। সহজ করে বললে বাক্যটা এমন: সে উপায় ধরে সূর্যোদয়ের স্থানে পৌঁছল, ঠিক যেমন উপায় ধরে পৌঁছেছিল সূর্যাস্তের স্থানে। এ পাঠে তুলনাটা দুটি পথের মধ্যে। পূর্বে পৌঁছানো হয়েছিল পশ্চিমে পৌঁছানোর মতোই, আল্লাহর দেওয়া উপায় ধৈর্যের সঙ্গে অনুসরণ করে।"
          },
          {
            "en": "Al-Baghawi records that reading under qila, it was said: as he reached the setting of the sun, so he reached its rising. Then he gives another and calls it the correct reading: as he judged among the people at the setting of the sun, so he judged among those at its rising. Here the comparison is between two verdicts, not two roads. What the ruler did in the west, punishment for the wrongdoer and the best reward and an easy word for the believer (18:87, 18:88), he did again in the east.",
            "bn": "বাগাভী ওই পাঠটি আনেন কীলা, অর্থাৎ বলা হয়েছে, এই শব্দে: যেমন সে সূর্যাস্তের স্থানে পৌঁছেছিল, তেমনি পৌঁছল সূর্যোদয়ের স্থানে। এরপর তিনি আরেকটি ব্যাখ্যা দেন এবং সেটিকেই সঠিক বলেন: সূর্যাস্তের কাছের জাতির ব্যাপারে সে যেমন ফয়সালা করেছিল, সূর্যোদয়ের কাছের জাতির ব্যাপারেও তেমনি করল। এখানে তুলনাটা দুটি পথের নয়, দুটি ফয়সালার। পশ্চিমে শাসক যা করেছিলেন, তা-ই পূর্বে আবার করলেন। যালিমের জন্য শাস্তি, আর মুমিনের জন্য উত্তম প্রতিদান ও নরম কথা (১৮:৮৭, ১৮:৮৮)।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Ibn 'Atiyya through al-Bahr al-Muhit, explains why such a reading would leave the verse so brief. The Qur'an describes the eastern people's condition, it notes, but says nothing of their faith and deeds, nor of what Dhul-Qarnayn did with them. It takes it that he dealt with them as he had dealt with the people in the west, and that telling it again was not needed, since it could be worked out from the earlier account. The two readings stand side by side, and the word carries either.",
            "bn": "মাআরিফুল কুরআন আল-বাহরুল মুহীতের সূত্রে ইবন আতিয়্যার কথা এনে বোঝায়, এমন পাঠে আয়াতটি কেন এত ছোট। কুরআন পূর্বের জাতির অবস্থা বলেছে, কিন্তু তাদের ঈমান ও আমলের কথা বলেনি, যুলকারনাইন তাদের সঙ্গে কী করেছিলেন তা-ও বলেনি। মাআরিফের ধারণা, পশ্চিমের জাতির সঙ্গে তিনি যেমন আচরণ করেছিলেন, এদের সঙ্গেও তেমনই করেছিলেন। আগের ঘটনা থেকেই তা বুঝে নেওয়া যায় বলে আবার বলার দরকার পড়েনি। দুটি পাঠ পাশাপাশি থাকে, আর শব্দটি দুটোই বহন করতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Nearness Is Meant",
          "bn": "লাদাইহি: কার কাছে?"
        },
        "p": [
          {
            "en": "Bima ladayhi: what was with him, or beside him. Whose side is meant, and what lay there, is read in several ways in the texts fetched for this verse. At-Tabari reads it of the place. We had encompassed in knowledge, he explains, what was at the rising of the sun, so that nothing there was hidden from Us: not the creatures in it, nor their conditions, nor their means, nor anything else. On his reading, the eastern people themselves stand inside the clause.",
            "bn": "বিমা লাদাইহি: যা তার সঙ্গে ছিল, বা তার পাশে। কার পাশে, আর সেখানে কী ছিল, এ আয়াতের জন্য আনা তাফসীরগুলোতে তা একাধিকভাবে পড়া হয়েছে। তাবারী এটিকে জায়গার কথা হিসেবে পড়েন। তাঁর ব্যাখ্যা: সূর্যোদয়ের স্থানে যা ছিল, তা আমি জ্ঞান দিয়ে ঘিরে রেখেছিলাম। সেখানকার কিছুই আমার কাছে গোপন ছিল না। সেখানকার সৃষ্টি নয়, তাদের অবস্থা নয়, তাদের উপায়-উপকরণ নয়, অন্য কিছুও নয়। তাঁর পাঠে পূর্বের সেই জাতিও এই বাক্যের ভেতরে এসে যায়।"
          },
          {
            "en": "Others turn the pronoun toward the man. Ibn Kathir reads it as all his conditions and the conditions of his army: none of it is hidden from Us, he writes, even though their peoples were scattered and the earth spread them far apart. Al-Baghawi lists the contents of the camp: what was with him and beside him of troops, of equipment and of instruments. The knowledge in the verse reaches the soldiers, the stores and the tools of a march across the world.",
            "bn": "অন্যরা সর্বনামটিকে মানুষটির দিকে ফেরান। ইবন কাসীরের পাঠে এর মানে তার সব অবস্থা আর তার বাহিনীর সব অবস্থা। তিনি লেখেন, এর কিছুই আমার কাছে গোপন নয়, যদিও তাদের জাতিগুলো ছড়িয়ে ছিল আর পৃথিবী তাদের দূরে দূরে সরিয়ে দিয়েছিল। বাগাভী শিবিরের জিনিসপত্রের তালিকা দেন: তার সঙ্গে আর তার পাশে যত সৈন্য, যত রসদ, যত যন্ত্রপাতি ছিল। আয়াতের জ্ঞান পৌঁছে যায় সৈনিকদের কাছে, রসদের কাছে, দুনিয়াজোড়া অভিযানের প্রতিটি হাতিয়ারের কাছে।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di read it more widely, in almost the same words: Our knowledge encompassed what he had of good and of great means, wherever he turned and travelled. The word for means, asbab, reaches back to the gift of 18:84, We gave him of everything a means, and to the means he then followed. Whichever reading one takes, nothing the clause names lay outside the knowledge it speaks of.",
            "bn": "মুয়াসসার ও সা'দী আরও বিস্তৃতভাবে পড়েন, প্রায় একই ভাষায়: সে যেদিকেই ফিরেছে, যেখানেই গেছে, তার কাছে যত কল্যাণ আর যত বড় বড় উপায়-উপকরণ ছিল, সবই আমার জ্ঞানের বেষ্টনীতে ছিল। উপায় বোঝাতে তাঁরা যে আসবাব শব্দ ব্যবহার করেন, তা ফিরে যায় ১৮:৮৪ আয়াতের দানে: আমি তাকে সব বিষয়ের উপায় দিয়েছিলাম। আর ফিরে যায় সেই উপায়ের দিকে, যা সে পরে অনুসরণ করেছিল। যে পাঠই নিন, এ বাক্য যা-ই বোঝাক, তার কিছুই সেই জ্ঞানের বাইরে ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing From Every Side",
          "bn": "সবদিক থেকে জানা"
        },
        "p": [
          {
            "en": "Khubran, the commentators agree, means knowledge. At-Tabari gives that sense and adds that the people of interpretation said the same, then names them: Mujahid, through Ibn Abi Najih by two chains, said 'ilman, knowledge, and Ibn Zayd said of the whole verse, knowledge. Ibn Kathir names Mujahid and as-Suddi for the same gloss, and al-Baghawi writes it in one word. On the meaning of the noun there is no dispute in anything fetched for this verse. The weight falls on the verb that carries it.",
            "bn": "খুবরান মানে জ্ঞান, এ নিয়ে তাফসীরকারেরা একমত। তাবারী এ অর্থ দিয়ে বলেন, ব্যাখ্যাকারেরাও এ কথাই বলেছেন, তারপর তাঁদের নাম আনেন। ইবন আবী নাজীহর মাধ্যমে দুটি সূত্রে মুজাহিদ বলেছেন, ইলমান, অর্থাৎ জ্ঞান। আর ইবন যায়দ গোটা আয়াত সম্পর্কে বলেছেন, জ্ঞান। ইবন কাসীর একই ব্যাখ্যার জন্য মুজাহিদ ও সুদ্দীর নাম নেন, আর বাগাভী এক শব্দে তা লিখে দেন। এ আয়াতের জন্য আনা কোনো লেখায় শব্দটির অর্থ নিয়ে মতভেদ নেই। ভারটা পড়ে সেই ক্রিয়ার উপর, যা শব্দটিকে বয়ে আনে।"
          },
          {
            "en": "Ahatna comes from ihata, to surround a thing and take it in from every side. The verse does not say We knew what he had, but We encompassed it, in knowledge. Ibn Kathir draws out what that rules out: We are aware of all his states, he says, and nothing of them is hidden from Us. He then brings a verse to seal the point: la yakhfa 'alayhi shay'un fi al-ardi wa la fi al-sama', nothing on earth or in the heaven is hidden from Him (3:5).",
            "bn": "আহাতনা এসেছে ইহাতা থেকে, যার মানে কোনো কিছুকে চারদিক থেকে ঘিরে ফেলা, সবদিক থেকে আয়ত্তে নেওয়া। আয়াত বলছে না যে তার কাছে যা ছিল আমি তা জানতাম। বলছে, আমি তা জ্ঞান দিয়ে ঘিরে রেখেছিলাম। এতে কী বাদ পড়ে যায়, ইবন কাসীর তা খুলে বলেন: তার সব অবস্থা আমি দেখি, এর কিছুই আমার কাছে গোপন নয়। তারপর কথাটা পাকা করতে তিনি একটি আয়াত আনেন: লা ইয়াখফা আলাইহি শাইউন ফিল আরদি ওয়ালা ফিস সামা, আসমান ও জমিনের কোনো কিছুই তাঁর কাছে গোপন নয় (৩:৫)।"
          },
          {
            "en": "The same verb, joined to knowledge, describes Allah's knowledge of all things elsewhere in the Qur'an: wa anna Allaha qad ahata bi-kulli shay'in 'ilma, and that Allah has encompassed all things in knowledge (65:12). This verse takes that general truth and sets it down on one man at one place, at the far end of a journey. It does so exactly where a reader might suppose a traveller had passed beyond anyone's notice.",
            "bn": "জ্ঞানের সঙ্গে জুড়ে একই ক্রিয়া কুরআনের অন্য জায়গায় সব কিছু সম্পর্কে আল্লাহর জ্ঞান বোঝায়: ওয়া আন্নাল্লাহা কাদ আহাতা বিকুল্লি শাইয়িন ইলমা, আর আল্লাহ সব কিছুকে জ্ঞান দিয়ে ঘিরে রেখেছেন (৬৫:১২)। এ আয়াত সেই সাধারণ সত্যটাকে নামিয়ে আনে একজন মানুষের উপর, এক জায়গায়, এক দীর্ঘ সফরের শেষ প্রান্তে। আর তা করে ঠিক সেই জায়গায়, যেখানে পাঠক ভাবতে পারতেন, মুসাফির বুঝি সবার চোখের আড়ালে চলে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Phrase Musa Once Heard",
          "bn": "মূসা (আঃ) যে কথা শুনেছিলেন"
        },
        "p": [
          {
            "en": "Khubran occurs only twice in the Qur'an, both times in this surah and both times with the verb of encompassing. The first is al-Khidr's answer to Musa (AS): wa kayfa tasbiru 'ala ma lam tuhit bihi khubra, and how can you be patient over what you have not encompassed in knowledge? (18:68). The second is this verse. The earlier phrase is said to a servant who does not encompass; the later is said by Allah of Himself, who does. The surah sets the two phrases some two dozen verses apart.",
            "bn": "খুবরান শব্দটি পুরো কুরআনে আছে মাত্র দুবার, দুবারই এই সূরায়, আর দুবারই ঘিরে ফেলার ক্রিয়ার সঙ্গে। প্রথমবার খিযিরের জবাবে, মূসা (আঃ)-কে: ওয়া কাইফা তাসবিরু আলা মা লাম তুহিত বিহি খুবরা, যে বিষয় তুমি জ্ঞান দিয়ে ঘিরে নিতে পারোনি, তাতে ধৈর্য ধরবে কীভাবে? (১৮:৬৮)। দ্বিতীয়বার এই আয়াতে। আগের কথাটি বলা হয়েছে এমন এক বান্দাকে, যিনি ঘিরে নিতে পারেননি। পরেরটি আল্লাহ বলছেন নিজের সম্পর্কে, যিনি ঘিরে রাখেন। দুটি বাক্যের মাঝে সূরাটি রেখেছে প্রায় দুই ডজন আয়াতের দূরত্ব।"
          },
          {
            "en": "No commentary fetched for this verse draws the pairing, but it is there in the wording. Musa (AS), a prophet, was told that the acts he was about to witness with his own eyes lay beyond what he had encompassed in knowledge. And no king, however many means he is given, takes in the whole of the world he crosses. Neither limit is a fault in them. It is simply the measure of a creature, and the encompassing belongs to Allah alone.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর এই জোড়াটা দেখায়নি, তবু শব্দের ভেতরেই তা আছে। মূসা (আঃ) নবী ছিলেন। তাঁকে বলা হয়েছিল, যে কাজগুলো তিনি একটু পরেই নিজের চোখে দেখবেন, সেগুলো তাঁর জ্ঞানের বেষ্টনীর বাইরে। আর কোনো রাজা যত উপায়ই পান, যে দুনিয়া তিনি পাড়ি দেন তার পুরোটা আয়ত্তে নিতে পারেন না। এ সীমা তাঁদের কারও দোষ নয়। এটাই সৃষ্টির মাপ। সবকিছু ঘিরে রাখা কেবল আল্লাহরই কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Decreed, Then Known",
          "bn": "নির্ধারিত, তারপর জানা"
        },
        "p": [
          {
            "en": "As-Sa'di opens his comment on this verse with a qualification that looks back over the whole account of Dhul-Qarnayn's strength and reach: and with all this, he writes, every bit of it was by Allah's decree for him and His knowledge of him, and that is why He said, so it was, and We had encompassed what he had. On this reading the verse guards the story from a misreading. A man who reaches the setting and the rising of the sun has not stepped outside the plan. He is walking inside it.",
            "bn": "সা'দী এ আয়াতের ব্যাখ্যা শুরু করেন একটি শর্ত জুড়ে দিয়ে, যা যুলকারনাইনের শক্তি আর নাগালের পুরো বিবরণের দিকে ফিরে তাকায়। তিনি লেখেন: এত কিছুর পরও এর সবটাই ছিল তার জন্য আল্লাহর নির্ধারণ আর তার সম্পর্কে আল্লাহর জ্ঞান অনুযায়ী। সে কারণেই তিনি বলেছেন, এমনই ছিল, আর তার কাছে যা ছিল আমি তা ঘিরে রেখেছিলাম। এ পাঠে আয়াতটি কাহিনিকে একটা ভুল বোঝা থেকে বাঁচায়। যে মানুষ সূর্যাস্ত আর সূর্যোদয়ের স্থান পর্যন্ত পৌঁছান, তিনি আল্লাহর পরিকল্পনার বাইরে পা রাখেননি। তিনি হাঁটছেন তার ভেতরেই।"
          },
          {
            "en": "The abridged English Ibn Kathir, on the verses just before, describes what that walking looked like. From the west he travelled east; at every nation he passed he subdued the people and called them to Allah, and from every nation he took what his armies needed to meet the next. Ibn Kathir's comment on this verse answers the question such a picture raises: however widely the peoples were scattered, nothing of them was hidden.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ঠিক আগের আয়াতগুলোর আলোচনায় দেখায়, সেই হাঁটা কেমন ছিল। পশ্চিম থেকে তিনি পূর্বে যাত্রা করেন। পথে যে জাতির কাছেই যেতেন, তাদের বশে এনে আল্লাহর দিকে ডাকতেন। আর প্রতিটি জাতির কাছ থেকে নিতেন পরের জাতির মোকাবিলায় তাঁর বাহিনীর যা দরকার। এমন ছবি দেখে যে প্রশ্ন জাগে, এ আয়াতে ইবন কাসীরের ব্যাখ্যা তারই জবাব: জাতিগুলো যত দূরেই ছড়িয়ে থাকুক, তাদের কিছুই গোপন ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "The People Under the Rising Sun",
          "bn": "উদীয়মান সূর্যের নিচের মানুষ"
        },
        "p": [
          {
            "en": "The verse sits close to the people of 18:90, and at-Tabari's comment on it in fact opens with reports about them. Ibn Jurayj and Qatada describe a land where no building stood, and people who went into underground shelters when the sun rose and came out once it had passed, to see to their livelihoods; Qatada introduces his with balaghana, we were told. Ibn Jurayj adds a longer tale of an army caught there, and Qatada relays, as something said, a name for the people. These remain reports, and nothing here is built on them.",
            "bn": "আয়াতটি ১৮:৯০ আয়াতের সেই জাতির খুব কাছে, আর তাবারী এ আয়াতের ব্যাখ্যা শুরুই করেন তাদের সম্পর্কে কিছু বর্ণনা দিয়ে। ইবন জুরাইজ ও কাতাদা এমন এক দেশের কথা বলেন, যেখানে কোনো ঘরবাড়ি টিকত না। সূর্য উঠলে লোকেরা মাটির নিচের আশ্রয়ে ঢুকে পড়ত, রোদ সরে গেলে বেরিয়ে এসে জীবিকার কাজে লাগত। কাতাদা তাঁর বর্ণনা শুরু করেন বালাগানা দিয়ে, অর্থাৎ আমাদের কাছে খবর পৌঁছেছে। ইবন জুরাইজ সেখানে আটকে পড়া এক বাহিনীর লম্বা কাহিনিও জোড়েন। আর কাতাদা 'বলা হয়' বলে ওই জাতির একটি নামও আনেন। এগুলো বর্ণনাই থাকে, এখানে এর উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "The Qur'an itself says only that Allah had made them no shelter from the sun, and Ma'arif al-Qur'an notes, as seen above, that it says nothing of their faith or their deeds. So this needs saying plainly. The verse describes a people as the text describes them, at one moment of a story, and licenses nothing against any living person or community. No nation or region of today may be read into it, and no judgement of anyone alive may be drawn from it. Its point is not their state but Allah's knowledge of it.",
            "bn": "কুরআন নিজে শুধু এটুকু বলে যে আল্লাহ তাদের জন্য রোদ থেকে কোনো আড়াল রাখেননি। আর মাআরিফুল কুরআন মনে করিয়ে দেয়, আগেই যেমন দেখা গেছে, তাদের ঈমান বা আমল সম্পর্কে কুরআন কিছুই বলেনি। তাই কথাটা সোজাসুজি বলা দরকার। আয়াতটি এক কাহিনির এক মুহূর্তে একটি জাতিকে ঠিক সেভাবেই বর্ণনা করে, যেভাবে পাঠে আছে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো অনুমতি দেয় না। আজকের কোনো জাতি বা অঞ্চলকে এর ভেতরে পড়া যায় না, আর আজ বেঁচে থাকা কারও সম্পর্কে এ থেকে কোনো রায় টানা যায় না। আয়াতের লক্ষ্য তাদের অবস্থা নয়, সেই অবস্থা সম্পর্কে আল্লাহর জ্ঞান।"
          },
          {
            "en": "Nor do the fetched texts bring a hadith on this verse. None of the commentaries consulted for it attaches a narration from the Prophet ﷺ, and none is forced in here. The verse is spoken in Allah's own voice, and its meaning is carried by its own words and by the verses that stand around it.",
            "bn": "এ আয়াতের জন্য আনা লেখাগুলোতে কোনো হাদীসও নেই। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো বর্ণনা যুক্ত করেনি, তাই এখানে জোর করে কিছু আনা হয়নি। আয়াতটি আল্লাহর নিজের কথা। এর অর্থ বহন করে এর নিজের শব্দগুলো আর চারপাশের আয়াতগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Known Where Nothing Is Told",
          "bn": "যেখানে কিছুই বলা হয় না"
        },
        "p": [
          {
            "en": "Read slowly, the verse is a sentence about silence. The Qur'an leaves the eastern visit almost untold, and in the same breath says that all of it was known. A human story has to choose what to show; it cuts, summarises and moves on. Allah's knowledge does not cut. Whatever the narrative passes over in a single word, whatever was done at the rising of the sun, is not passed over in His knowing. The silence belongs to the telling, never to the knowing.",
            "bn": "ধীরে পড়লে আয়াতটি নীরবতা নিয়ে একটি বাক্য। পূর্বের সফরের কথা কুরআন প্রায় বলেই না, আর একই নিঃশ্বাসে জানিয়ে দেয়, তার সবটাই জানা ছিল। মানুষের গল্পকে বেছে নিতে হয় কী দেখাবে। সে কাটে, সংক্ষেপ করে, এগিয়ে যায়। আল্লাহর জ্ঞান কিছু কাটে না। কাহিনি এক শব্দে যা পেরিয়ে যায়, সূর্যোদয়ের দেশে যা কিছু ঘটেছিল, তাঁর জানার মধ্যে তার কিছুই বাদ পড়ে না। নীরবতা কেবল বলার মধ্যে, জানার মধ্যে কখনো নয়।"
          },
          {
            "en": "Most of a life is like the eastern journey. A few scenes may be remembered by others; the rest happens far from anyone who would recount it. It asks whether what I do in the places no one reports matches what I would do in the places everyone sees, because to Him who encompasses, there is no difference between them. The far edge of the map is as open to Him as home.",
            "bn": "জীবনের বেশির ভাগটাই সেই পূর্বের সফরের মতো। কয়েকটা দৃশ্য হয়তো অন্যরা মনে রাখবে। বাকিটা ঘটে এমন জায়গায়, যেখানে তা বলে বেড়ানোর কেউ নেই। প্রশ্ন রাখে, যেখানে কেউ খবর দেয় না সেখানে আমি যা করি, আর যেখানে সবাই দেখে সেখানে যা করতাম, দুটো কি মেলে? কারণ যিনি সব ঘিরে রাখেন, তাঁর কাছে দুটোর মধ্যে কোনো তফাত নেই। মানচিত্রের শেষ প্রান্তও তাঁর কাছে ঘরের মতোই খোলা।"
          },
          {
            "en": "And bima ladayhi turns the question to what is in my own hand. Troops, equipment, instruments, means of every kind: the commentators listed what one king carried, and every item lay inside the knowledge of the One who gave it. What I carry is smaller, but it is held the same way. Time, skill, wealth, the reach of a voice: none of it is mine to use unseen. That is a warning, and also a trust, and a companionship on every road.",
            "bn": "আর বিমা লাদাইহি প্রশ্নটাকে ফিরিয়ে আনে আমার নিজের হাতে যা আছে তার দিকে। সৈন্য, রসদ, যন্ত্রপাতি, সব রকম উপায়: তাফসীরকারেরা একজন রাজার সঙ্গে থাকা জিনিসের তালিকা দিয়েছেন, আর তার প্রতিটি ছিল দাতার জ্ঞানের ভেতরে। আমার কাছে যা আছে তা অনেক ছোট, কিন্তু তা-ও একইভাবে ধরা আছে। সময়, দক্ষতা, সম্পদ, কণ্ঠের নাগাল, এর কিছুই আমি অদেখায় ব্যবহার করতে পারি না। এ কথা সতর্কবাণী, আবার আমানতও, আর প্রতিটি পথে এক সঙ্গও।"
          }
        ]
      }
    ]
  },
  "18:94": {
    "sections": [
      {
        "h": {
          "en": "The Plea from the Pass",
          "bn": "গিরিপথ থেকে আকুতি"
        },
        "p": [
          {
            "en": "The people beside the two mountain-walls could barely follow speech, as the previous verse says (18:93). al-Baghawi records that an interpreter spoke on their behalf, citing Ibn Mas'ud's reading, 'those below them said, O Dhul-Qarnayn.' al-Qurtubi identifies the speakers as a righteous nation of humankind. However their words reached him, they addressed him by the very title the Qur'an uses and set out a single, concrete fear.",
            "bn": "আগের আয়াতে বলা হয়েছে, দুই পাহাড়ের মাঝের এই জাতি কথাবার্তা তেমন বুঝত না (১৮:৯৩)। বাগভী বলেন, তাদের হয়ে একজন দোভাষী কথা বলেছিল, আর দলিল হিসেবে আনেন ইবন মাসঊদের কিরাআত: ‘তাদের নিচের লোকেরা বলল, হে যুলকারনায়ন।’ কুরতুবীর মতে যারা কথা বলছিল তারা ছিল মানুষের এক সৎ জাতি। কথা যেভাবেই তাঁর কাছে পৌঁছে থাকুক, তারা তাঁকে ডাকল কুরআনের দেওয়া সেই উপাধিতেই আর সামনে রাখল একটিমাত্র সুনির্দিষ্ট ভয়।"
          },
          {
            "en": "Their speech is a petition, not a lament. They name the harm plainly — Gog and Magog are corrupters in the land — and then propose the remedy: a barrier between themselves and the raiders. They do not ask him to fight their war or to rule over them. They ask for a wall, a lasting shield, and they offer to pay for it from their own wealth. The request is measured, practical and self-aware.",
            "bn": "তাদের কথা আরজি, বিলাপ নয়। তারা ক্ষতিটা সোজা করে বলে দেয়, ইয়াজূজ ও মাজূজ পৃথিবীতে বিপর্যয় ছড়াচ্ছে, আর তারপর সমাধানও পেশ করে: তাদের ও হামলাকারীদের মাঝে একটা বাঁধ। তারা তাঁকে তাদের হয়ে যুদ্ধ করতে বা তাদের শাসন করতে বলে না। তারা চায় একটা প্রাচীর, স্থায়ী এক আড়াল, আর নিজেদের সম্পদ থেকে তার দাম দিতে চায়। আবেদনটা মাপা, বাস্তব আর নিজেদের সীমা সম্পর্কে সচেতন।"
          },
          {
            "en": "al-Qurtubi notes that the appeal opens with courteous address, 'O Dhul-Qarnayn,' the manners of someone asking a favour rather than demanding a right. These people had watched this ruler pass through the earth and judged, rightly, that here was a man able to do what they could not. Their instinct was sound: bring the right need to the right person, and ask well.",
            "bn": "কুরতুবী বলেন, আবেদনটা শুরু হয় ভদ্র সম্বোধনে, ‘হে যুলকারনায়ন’। এ হলো অনুগ্রহ চাওয়ার আদব, অধিকার দাবি করার ভঙ্গি নয়। এই মানুষগুলো শাসকটিকে পৃথিবীজুড়ে চলতে দেখেছিল, আর ঠিকই বুঝেছিল, ইনি এমন কাজ পারেন, যা তারা নিজেরা পারে না। তাদের ভাবনা ঠিকই ছিল: সঠিক প্রয়োজন নিয়ে সঠিক মানুষের কাছে যাওয়া, আর সুন্দর করে চাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Two Peoples Are",
          "bn": "দুই জাতি আসলে কারা"
        },
        "p": [
          {
            "en": "The verse names Gog and Magog but does not describe them; the commentators supply only what the sound sources allow. They are a human people, the progeny of Adam. al-Qurtubi cites a report from Abu Hurayrah that Nuh (AS) had sons, Sam, Ham and Yafith, and that Gog and Magog descend from the line of Yafith, as others do; al-Baghawi and the historians say the same. Ma'arif adds that the Qur'an's own words make all humankind after the Flood the progeny of Nuh (37:77).",
            "bn": "আয়াত ইয়াজূজ ও মাজূজের নাম নেয়, কিন্তু তাদের বর্ণনা দেয় না; তাফসিরকারেরা কেবল ততটুকু জোগান দেন যতটুকু নির্ভরযোগ্য সূত্র অনুমোদন করে। তারা মানুষেরই এক জাতি, আদম (আঃ)-এর বংশধর। কুরতুবী আবু হুরায়রা থেকে বর্ণনা আনেন যে নূহ (আঃ)-এর ছেলে ছিল সাম, হাম ও ইয়াফিস, আর ইয়াজূজ ও মাজূজ নেমে এসেছে ইয়াফিসের ধারা থেকে, যেমন আরও অনেকে। বাগভী ও ঐতিহাসিকেরাও একই কথা বলেন। মাআরিফ যোগ করে, কুরআনের নিজের কথাই প্লাবনের পরের সব মানুষকে নূহ (আঃ)-এর বংশধর বানিয়ে দেয় (৩৭:৭৭)।"
          },
          {
            "en": "al-Qurtubi records, then rejects, a stranger report. Ka'b said they sprang from soil mingled with a discharge of Adam, so that they are kin to us through the father alone. al-Qurtubi answers that the prophets have no such discharge, and that Gog and Magog are simply of the line of Yafith, as Muqatil and others held. It is worth keeping the exchange, because it shows the early commentators sifting their own material and setting aside what would not stand.",
            "bn": "কুরতুবী একটি অদ্ভুত বর্ণনা তুলে ধরেন, আর তারপর তা বাতিল করেন। কাব বলেছিলেন, আদম (আঃ)-এর এক স্খলনের সঙ্গে মাটি মিশে তারা জন্ম নেয়, তাই তারা কেবল বাবার দিক থেকে আমাদের আত্মীয়। কুরতুবী জবাব দেন, নবীদের এমন স্খলন হয় না, আর ইয়াজূজ ও মাজূজ কেবল ইয়াফিসের ধারার লোক, যেমন মুকাতিল ও অন্যরা বলেছেন। এই আলোচনাটা রাখা দরকার, কারণ তা দেখায় আদি তাফসিরকারেরা নিজেদের উপাদান যাচাই করে যা টেকে না তা সরিয়ে রাখতেন।"
          },
          {
            "en": "What the tafsir will not allow is turning them into legend. They are a nation of human beings with a known lineage, however far it has since scattered across the earth. Their full emergence is spoken of elsewhere as a sign near the Hour, but the verse in front of us is only the people's request for a barrier, and that is where this reading stays.",
            "bn": "তবে তাদের রূপকথার চরিত্র বানিয়ে ফেলার সুযোগ তাফসির দেয় না। তারা মানুষেরই এক জাতি, যাদের বংশধারা জানা, যদিও সেই বংশ এখন পৃথিবীর নানা দিকে ছড়িয়ে গেছে। কিয়ামতের কাছাকাছি সময়ের নিদর্শন হিসেবে তাদের পুরোপুরি বেরিয়ে আসার কথা অন্য জায়গায় এসেছে। কিন্তু আমাদের সামনের আয়াতে আছে কেবল ওই জাতির বাঁধ চাওয়ার আবেদন, তাই এই আলোচনাও সেখানেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Shape of Their Corruption",
          "bn": "তাদের বিপর্যয়ের রূপ"
        },
        "p": [
          {
            "en": "The people call Gog and Magog 'corrupters in the land,' and the commentators differ over what the corruption was. as-Sa'di reads it as killing, the seizing of wealth and the like. al-Muyassar glosses it as the ruin of crops and offspring. al-Baghawi transmits from al-Kalbi that they would come out each spring, eat every green thing, carry off everything dry into their own country, and that the neighbouring people met from them severe harm and killing.",
            "bn": "লোকেরা ইয়াজূজ ও মাজূজকে বলেছে ‘পৃথিবীতে বিপর্যয় সৃষ্টিকারী’, তবে বিপর্যয়টা আসলে কী ছিল, তা নিয়ে তাফসিরকারদের মত আলাদা। সাদীর মতে তা হলো হত্যা, সম্পদ লুট আর এ জাতীয় কাজ। মুয়াসসার বলে, ফসল আর বংশ ধ্বংস করা। বাগভী কালবি থেকে বর্ণনা করেন, তারা প্রতি বসন্তে বেরিয়ে আসত, সবুজ যা পেত খেয়ে ফেলত, শুকনো যা পেত নিজেদের দেশে নিয়ে যেত, আর প্রতিবেশী জাতি তাদের হাতে ভয়ানক ক্ষতি আর হত্যার শিকার হতো।"
          },
          {
            "en": "al-Qurtubi widens the range further. Sa'id ibn Abd al-Aziz held that their corruption was the devouring of human beings; another group held it was not yet present but expected, that they would corrupt the land at their emergence, so the people sought to guard against it before it fell. al-Qurtubi lays these views side by side without deciding between them, and closes with the scholar's habit, 'and Allah knows best.'",
            "bn": "কুরতুবী পরিসরটা আরও বাড়ান। সাঈদ ইবন আবদুল আজিজের মত ছিল, তাদের বিপর্যয় ছিল মানুষ খেয়ে ফেলা; আরেক দল বলেন, তা তখনো ঘটেনি বরং আশঙ্কার বিষয় ছিল, বেরিয়ে এলে তারা পৃথিবীতে বিপর্যয় ছড়াবে, তাই লোকেরা তা নেমে আসার আগেই বাঁচার পথ খুঁজেছিল। কুরতুবী মতগুলো পাশাপাশি রাখেন, কোনোটির পক্ষে রায় না দিয়ে, আর শেষ করেন আলিমদের অভ্যাস অনুযায়ী, ‘আল্লাহই ভালো জানেন।’"
          },
          {
            "en": "Held together, the reports agree on the character of the threat even where they part on its detail: a people whose contact with their neighbours was raiding, plunder and bloodshed, a running wound rather than a single insult. That is what a barrier answers. It is not a grievance to be argued out in words, but a danger to be shut out with stone and iron.",
            "bn": "একসঙ্গে ধরলে বর্ণনাগুলো বিপদের চরিত্রে একমত, যদিও খুঁটিনাটিতে আলাদা: এমন এক জাতি যাদের সঙ্গে প্রতিবেশীর সম্পর্ক ছিল হামলা, লুট আর রক্তপাত, একটা চলমান ক্ষত, নিছক একবারের অপমান নয়। বাঁধ সেই বিপদেরই জবাব। এটা কথার লড়াইয়ে মীমাংসা করার অভিযোগ নয়, বরং পাথর আর লোহা দিয়ে আটকে দেওয়ার মতো এক বিপদ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Multitude Beyond Counting",
          "bn": "অগণিত এক জনস্রোত"
        },
        "p": [
          {
            "en": "A single sound narration bears directly on who these people are. al-Bukhari records from Abu Sa'id al-Khudri, and Muslim reports its like, that on the Day of Resurrection Allah will tell Adam to send forth the people of the Fire; of every thousand, the crushing majority are sent, and the Prophet said, 'from you but a lone soul, and from Gog and Magog a thousand.' The report is Bukhari's own, and sound.",
            "bn": "একটি সহিহ বর্ণনা সরাসরি বলে দেয় এই জাতি আসলে কারা। বুখারী আবু সাঈদ খুদরি থেকে বর্ণনা করেন, আর মুসলিমও তার অনুরূপ আনেন, কিয়ামতের দিন আল্লাহ আদম (আঃ)-কে বলবেন জাহান্নামের দল বের করে দিতে; প্রতি হাজারে বিপুল সংখ্যাগরিষ্ঠ অংশ পাঠানো হবে, আর নবী ﷺ বলেছেন, ‘তোমাদের থেকে কেবল একটি প্রাণ, আর ইয়াজূজ ও মাজূজ থেকে হাজার।’ বর্ণনাটি খোদ বুখারীর, আর সহিহ।"
          },
          {
            "en": "For our verse the hadith settles two things. Gog and Magog are a progeny of Adam, human as their neighbours were, and no myth; and their numbers are vast beyond reckoning. That second fact explains the scene at the pass. A lone people at a mountain gap could not stand against so great a multitude by their own hands, which is exactly why they sought a barrier rather than a battle.",
            "bn": "আমাদের আয়াতের জন্য হাদিসটি দুটি বিষয় মীমাংসা করে দেয়। ইয়াজূজ ও মাজূজ আদম (আঃ)-এর বংশধর, প্রতিবেশীদের মতোই মানুষ, কোনো রূপকথা নয়; আর তাদের সংখ্যা গুনে শেষ করার মতো নয়, অগণিত। এই দ্বিতীয় সত্যটাই গিরিপথের দৃশ্যটা বুঝিয়ে দেয়। পাহাড়ের ফাঁকে একলা এক জাতি নিজেদের হাতে এত বড় এক জনস্রোতের সামনে দাঁড়াতে পারত না, আর ঠিক সে কারণেই তারা যুদ্ধ নয়, একটা বাঁধ চেয়েছিল।"
          },
          {
            "en": "The fuller narrations — the wall breached, the surge across the land, the arrows loosed at the sky near the end of time — belong to Gog and Magog's release, not to this request for a barrier. They are reported soundly elsewhere, but they are another verse's business. Here the hadith serves only to fix the identity and the scale of the danger that the people have named.",
            "bn": "বাকি বিস্তারিত বর্ণনাগুলো, বাঁধ ভাঙা, জমিনজুড়ে ঢল, শেষ জমানার কাছে আকাশে তির ছোড়া, এসব ইয়াজূজ ও মাজূজের মুক্তির কথা, এই বাঁধ চাওয়ার আবেদনের নয়। এগুলো অন্যত্র সহিহভাবেই বর্ণিত, তবে তা অন্য এক আয়াতের প্রসঙ্গ। এখানে হাদিসটি কেবল সেই বিপদের পরিচয় আর মাত্রা নির্ধারণ করে, যে বিপদের নাম লোকেরা নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Tribute They Offered",
          "bn": "যে কর তারা সাধল"
        },
        "p": [
          {
            "en": "The people offer a 'kharj.' Ibn Kathir, through Ibn Jurayj from Ata from Ibn Abbas, glosses the word as a great reward: they meant to gather money among themselves and hand it to him, so that he would set a barrier between them and Gog and Magog. The offer is spontaneous and collective, a whole community pooling its wealth to buy its own protection.",
            "bn": "লোকেরা এক ‘খরজ’ দেওয়ার প্রস্তাব করে। ইবন জুরাইজ থেকে আতা হয়ে ইবন আব্বাসের সূত্রে ইবন কাসীর শব্দটির অর্থ বলেন বড় পারিশ্রমিক: তারা নিজেদের মধ্যে চাঁদা তুলে তাঁকে দিতে চেয়েছিল, যাতে তিনি তাদের আর ইয়াজূজ-মাজূজের মাঝে একটা বাঁধ গড়ে দেন। প্রস্তাবটা তাদের নিজেদের থেকেই এসেছিল, আর এসেছিল সবার পক্ষ থেকে: গোটা এক জনগোষ্ঠী নিজেদের সম্পদ এক করে নিজেদের নিরাপত্তা কিনতে চাইছে।"
          },
          {
            "en": "The word itself carries a fine distinction. al-Baghawi and al-Qurtubi note the reading 'kharaj' beside 'kharj,' and record Abu Amr's difference: kharj is what you give of your own accord, kharaj what is imposed on you; al-Azhari glosses kharaj as a levy, tribute or tax. Whichever reading is taken, the people are offering payment from their own wealth for a service to be rendered, a lawful transaction and not a bribe to bend a ruler.",
            "bn": "শব্দটার ভেতরেই একটা সূক্ষ্ম পার্থক্য আছে। বাগভী ও কুরতুবী ‘খরজ’-এর পাশাপাশি ‘খারাজ’ কিরাআতের কথাও বলেন, আর আবু আমরের করা পার্থক্যটা তুলে ধরেন: খরজ হলো যা মানুষ নিজের ইচ্ছায় দেয়, আর খারাজ হলো যা তার ওপর চাপিয়ে দেওয়া হয়। আজহারি খারাজের অর্থ বলেন কর, রাজস্ব বা খাজনা। যে কিরাআতই ধরা হোক, লোকেরা নিজেদের সম্পদ থেকে একটা কাজের বিনিময়ে দাম দিতে চাইছে। এটা বৈধ লেনদেন, শাসককে বাঁকানোর জন্য ঘুষ নয়।"
          },
          {
            "en": "as-Sa'di reads the offer as a quiet confession. By proposing to pay, the people admitted that they could not raise the barrier themselves, and recognised that this ruler could; so they set out the reason that drove them, the corruption in the land, and offered him wages to act. Their request is humble, exact, and honest about its own limits.",
            "bn": "সাদী এই প্রস্তাবকে পড়েন এক নীরব স্বীকারোক্তি হিসেবে। দাম দিতে চেয়ে লোকেরা মেনে নিল যে বাঁধটা তারা নিজেরা গড়তে পারবে না, আর বুঝল এই শাসক তা পারেন; তাই তারা যে কারণ তাদের তাড়িয়ে এনেছে তা খুলে বলল, পৃথিবীতে ছড়ানো বিপর্যয়, আর কাজটা করার জন্য তাঁকে পারিশ্রমিক সাধল। তাদের আবেদন বিনয়ী, মেপে বলা, আর নিজের সীমা নিয়ে সৎ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ruler Who Was Not Greedy",
          "bn": "লোভহীন এক শাসক"
        },
        "p": [
          {
            "en": "The request reaches a particular kind of ruler, and the next verse (18:95) records his answer; here we stay with what the appeal itself assumes. as-Sa'di describes Dhul-Qarnayn as a man neither greedy nor covetous of the world, and not a man to neglect the welfare of those under his hand. His aim was reform. The people, in choosing him, had read that character correctly.",
            "bn": "আবেদনটা পৌঁছায় বিশেষ ধরনের এক শাসকের কাছে, আর তাঁর জবাব আছে পরের আয়াতে (১৮:৯৫)। এখানে আমরা শুধু দেখব, আবেদনের ভেতরেই কী ধরে নেওয়া হয়েছে। সাদী যুলকারনায়নের পরিচয় দেন এভাবে: তিনি লোভী নন, দুনিয়ার প্রতি লালায়িতও নন, আর নিজের অধীন মানুষের কল্যাণে উদাসীন থাকার মানুষও নন। তাঁর লক্ষ্য ছিল সংশোধন। লোকেরা তাঁকে বেছে নিয়ে তাঁর এই চরিত্র ঠিকই চিনেছিল।"
          },
          {
            "en": "Ibn Kathir notes that he would answer them with kindness, righteousness and good intention. as-Sa'di supplies the ground of it: what his Lord had established him in was better for him than any tribute they could gather, and he thanked his Lord for that empowerment and ability. The strength a just ruler leans on is a trust he holds, not a prize he puts up for sale.",
            "bn": "ইবন কাসীর বলেন, তিনি তাদের জবাব দিতেন দয়া, সততা আর সৎ নিয়ত নিয়ে। সাদী তার ভিত্তিটা জোগান দেন: তাঁর রব তাঁকে যে সামর্থ্যে প্রতিষ্ঠিত করেছেন তা তাদের জড়ো করা যেকোনো করের চেয়ে তাঁর জন্য উত্তম, আর সেই ক্ষমতা ও সামর্থ্যের জন্য তিনি রবের শুকরিয়া আদায় করেছিলেন। ন্যায়পরায়ণ শাসক যে শক্তির ওপর ভর করেন, তা এক আমানত যা তিনি বহন করেন, বিক্রির জন্য তোলা কোনো পণ্য নয়।"
          },
          {
            "en": "So the verse points forward without yet arriving. It shows a people who have found the right protector, and a protector whose power comes from God; what he will answer them, and how he will build, are the work of the verses that follow. The request has already set the terms: a real need, met by God-given means in an upright hand.",
            "bn": "তাই আয়াত সামনের দিকে ইশারা করে, কিন্তু এখনো পৌঁছায় না। এটি দেখায় এমন এক জাতিকে যারা সঠিক রক্ষাকর্তা পেয়ে গেছে, আর এমন এক রক্ষাকর্তাকে যাঁর শক্তি আসে আল্লাহর কাছ থেকে; তিনি তাদের কী জবাব দেবেন আর কীভাবে গড়বেন, তা পরের আয়াতগুলোর কাজ। আবেদন এরই মধ্যে শর্ত ঠিক করে দিয়েছে: সত্যিকারের প্রয়োজন, আল্লাহর দেওয়া উপায়ে এক সৎ হাতে পূরণ হওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming No Living Nation",
          "bn": "জীবিত কোনো জাতিকে নয়"
        },
        "p": [
          {
            "en": "This must be said plainly, in case the verse is misread. Gog and Magog are the scriptural people the tafsir describes, and their full emergence the Prophet placed among the signs of the Hour. The passage licenses nothing against any present-day nation, ethnicity or community. To take the name Gog and Magog and pin it on a living people is to misuse the verse, not to explain it.",
            "bn": "কথাটা সোজাসুজি বলে রাখা দরকার, যাতে কেউ আয়াতটা ভুল না বোঝে। ইয়াজূজ ও মাজূজ ওহিতে বর্ণিত সেই জাতি, তাফসিরে যাদের বিবরণ এসেছে; আর তাদের পুরোপুরি বেরিয়ে আসাকে নবী ﷺ কিয়ামতের নিদর্শনের মধ্যে গণ্য করেছেন। আজকের কোনো জাতি, নৃগোষ্ঠী বা সম্প্রদায়ের বিরুদ্ধে কিছু করার ছাড়পত্র এই আয়াত দেয় না। ইয়াজূজ ও মাজূজের নাম কোনো জীবিত জাতির গায়ে সেঁটে দেওয়া আয়াতের ব্যাখ্যা নয়, অপব্যবহার।"
          },
          {
            "en": "The commentators themselves guarded this line. Ma'arif relays that al-Alusi, in Ruh al-Ma'ani, sharply refuted those who identified the Tatars, or in later hands modern Russia or China, with Gog and Magog, calling it a flagrant error against the sound hadith, since their true emergence comes only after the descent of Isa (AS). Even al-Qurtubi, who thought the Tatars of his own day resembled them, said no more than that they resembled them, or might be their forerunners, never that they were the emergence itself.",
            "bn": "তাফসিরকারেরা নিজেরাই এই সীমা পাহারা দিয়েছেন। মাআরিফ জানায়, আলুসি তাঁর রূহুল মাআনিতে কড়া ভাষায় তাদের খণ্ডন করেছেন, যারা তাতারদের, কিংবা পরবর্তী কালে কেউ কেউ আধুনিক রাশিয়া বা চীনকে ইয়াজূজ ও মাজূজ বলে চিহ্নিত করেছিল। তিনি একে সহিহ হাদিসের বিরুদ্ধে স্পষ্ট ভুল বলেছেন, কারণ তাদের আসল আবির্ভাব হবে কেবল ঈসা (আঃ) নেমে আসার পরে। এমনকি কুরতুবী, যিনি নিজের যুগের তাতারদের এদের মতো মনে করতেন, তিনিও এর বেশি বলেননি যে তারা এদের মতো, কিংবা হয়তো এদের অগ্রদূত। তারাই যে সেই আবির্ভাব, এমন কথা তিনি কখনো বলেননি।"
          },
          {
            "en": "The early reports that tied a branch of them to peoples the commentators knew do not license the reverse move. A settled, living nation is not to be branded with this name and then treated as fair game. The verse speaks only of what it names; it hands no reader a warrant against any people now walking the earth.",
            "bn": "প্রথম যুগের কিছু বর্ণনা এদের একটা শাখাকে তাফসিরকারদের চেনা কয়েকটি জাতির সঙ্গে মিলিয়েছিল। কিন্তু তাতে উল্টো দিকে হাঁটার সুযোগ তৈরি হয় না। থিতু হয়ে বাস করা কোনো জীবিত জাতির গায়ে এই নামের তকমা লাগিয়ে তাদের ওপর যা খুশি করা চলে না। আয়াত যা বলার তা-ই বলে। আজ পৃথিবীতে বেঁচে থাকা কোনো জাতির বিরুদ্ধে কোনো পাঠকের হাতে সে ছাড়পত্র তুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeking Shelter the Right Way",
          "bn": "আশ্রয় খোঁজার সঠিক উপায়"
        },
        "p": [
          {
            "en": "Read as it stands, the request is a small lesson in how to meet a danger. The people know their limits and say so. They name the threat exactly, instead of nursing it in silence. They seek out someone abler and upright, rather than despairing or lying down before it. And they offer to carry their fair share of the cost. Nothing here is passive, and nothing here is a bribe.",
            "bn": "আয়াতটা যেমন আছে তেমন পড়লেই দেখা যায়, এই আবেদন বিপদের মোকাবিলা করার এক ছোট্ট শিক্ষা। লোকেরা নিজেদের সীমাবদ্ধতা জানে, আর তা স্বীকারও করে। বিপদটা কী, তা তারা ঠিকঠাক খুলে বলে, চুপচাপ মনের ভেতর পুষে রাখে না। হতাশ হয়ে বা বিপদের কাছে হার মেনে বসে না থেকে তারা খুঁজে নেয় নিজেদের চেয়ে সক্ষম, সৎ একজনকে। আর খরচের ন্যায্য ভাগটা নিজেরাই বহন করতে চায়। এখানে হাত গুটিয়ে বসে থাকা নেই, ঘুষও নেই।"
          },
          {
            "en": "The barrier they ask for is a shared work: they bring the need and the funding, he brings the means God placed in his hand. Protection, in this scene, is neither magic nor a purchase; it is a just capability, sought by people humble enough to ask and honest enough to pay. The Qur'an lets that exchange stand as a model before it shows the wall rise.",
            "bn": "তারা যে প্রাচীর চায়, তা দুই পক্ষের মিলিত কাজ। তারা আনে প্রয়োজন আর খরচ, তিনি আনেন সেই উপায়, যা আল্লাহ তাঁর হাতে দিয়েছেন। এই দৃশ্যে নিরাপত্তা জাদুও নয়, টাকায় কেনা জিনিসও নয়। এ হলো ন্যায়ের পথে চালিত সামর্থ্য, আর তা চেয়ে নেয় এমন মানুষেরা, যাদের চাইবার বিনয় আছে, দাম চুকানোর সততাও আছে। প্রাচীর ওঠার দৃশ্য দেখানোর আগে কুরআন এই লেনদেনটাকে আদর্শ হিসেবে সামনে রেখে দেয়।"
          },
          {
            "en": "So the question the verse leaves with a reader is quiet and practical. When something presses that I cannot hold off alone, do I find the capable, upright help God has set within my reach, and carry my part of the load? Or do I sink into helplessness, or hunt for a shortcut to buy? The people between the mountains chose the harder, cleaner path.",
            "bn": "তাই আয়াতটা পাঠকের সামনে একটা শান্ত, বাস্তব প্রশ্ন রেখে যায়। যে বিপদ আমি একা ঠেকাতে পারি না, তা যখন চেপে বসে, তখন আল্লাহ আমার নাগালে যে সক্ষম ও সৎ সাহায্য রেখেছেন, আমি কি তা খুঁজে নিই, আর বোঝার নিজের ভাগটা কাঁধে তুলি? নাকি অসহায় হয়ে ভেঙে পড়ি, কিংবা টাকা দিয়ে কেনা যায় এমন কোনো সহজ রাস্তা খুঁজি? দুই পাহাড়ের মাঝের মানুষগুলো বেছে নিয়েছিল কঠিন, কিন্তু পরিচ্ছন্ন পথটাই।"
          }
        ]
      }
    ]
  },
  "18:96": {
    "sections": [
      {
        "h": {
          "en": "Iron Asked, Not Gold",
          "bn": "সোনা নয়, লোহা চাই"
        },
        "p": [
          {
            "en": "Atuni zubar al-hadid: bring me blocks of iron. At-Tabari reads the command as Dhul-Qarnayn speaking to the people who had asked him for a barrier, and glosses it as 'come to me with' the iron. Zubar is the plural of zubra, a piece of iron. At-Tabari relays that gloss, 'pieces of iron', through chains to Ibn Abbas, Mujahid, Abu Salih and Qatada, and in one report Qatada calls them falaq, split chunks of iron.",
            "bn": "আতূনী যুবারাল হাদীদ: আমার কাছে লোহার খণ্ড নিয়ে এসো। তাবারীর ব্যাখ্যায় যুলক্বারনায়ন কথাটা বলছেন সেই লোকদের, যারা তাঁর কাছে একটা বাঁধ চেয়েছিল। আতূনীর অর্থ তিনি করেন, লোহা নিয়ে আমার কাছে এসো। যুবার শব্দটি যুবরার বহুবচন, আর যুবরা মানে লোহার একটা টুকরা। 'লোহার টুকরা', এই অর্থ তাবারী ইবন আব্বাস, মুজাহিদ, আবু সালিহ ও কাতাদা পর্যন্ত একাধিক সূত্রে বর্ণনা করেন। এক বর্ণনায় কাতাদা এগুলোকে বলেন ফালাক, অর্থাৎ লোহার ফাড়া চাঁই।"
          },
          {
            "en": "Al-Qurtubi adds the root sense. The word's origin is gathering together: the zubra of a lion is the mass of hair heaped on its shoulders, and zabartu al-kitab means I wrote the book, gathering its letters. He calls each zubra a great piece. Ibn Kathir, citing Ibn Abbas, Mujahid and Qatada, likens the pieces to bricks, and adds under 'it is said' that each weighed a Damascene qintar or more. The Muyassar keeps it plain: give me pieces of iron.",
            "bn": "কুরতুবী শব্দের মূলে যান। এর আসল অর্থ জড়ো হওয়া। সিংহের কাঁধে যে কেশর গাদা হয়ে থাকে, তাকে বলে সিংহের যুবরা। আর যাবারতুল কিতাব মানে আমি বইটা লিখেছি, অর্থাৎ তার অক্ষরগুলো একত্র করেছি। প্রতিটি যুবরাকে তিনি বলেন বিশাল টুকরা। ইবন কাসীর ইবন আব্বাস, মুজাহিদ ও কাতাদার বরাতে টুকরাগুলোকে ইটের সঙ্গে তুলনা করেন। 'বলা হয়' কথাটি জুড়ে তিনি আরও আনেন, প্রতিটির ওজন ছিল দামেশকি এক কিনতার বা তারও বেশি। মুয়াসসার সোজা কথায় বলে: আমাকে লোহার টুকরা দাও।"
          },
          {
            "en": "Al-Qurtubi makes a sharper point about the verb. Atuni here, he says, does not ask for a gift in the sense of a present. Dhul-Qarnayn had already declined their tribute (18:95), so all that remained was to ask them to hand over the materials and to give the work of their bodies. He wanted their iron and their effort, not their wealth. As-Sa'di records the answer without comment: so they gave it to him.",
            "bn": "ক্রিয়াটি নিয়ে কুরতুবী আরও সূক্ষ্ম একটা কথা বলেন। তাঁর মতে এখানে আতূনী মানে উপহার চাওয়া নয়। যুলক্বারনায়ন আগেই তাদের দেওয়া কর ফিরিয়ে দিয়েছেন (১৮:৯৫)। কাজেই বাকি থাকল কেবল এটুকু: উপকরণ হাতে হাতে এগিয়ে দেওয়া, আর গায়ে খেটে কাজ করা। তিনি চেয়েছিলেন তাদের লোহা আর তাদের শ্রম, তাদের সম্পদ নয়। সাদী কোনো মন্তব্য ছাড়াই জবাবটা লেখেন: তারা তাঁকে তা এনে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Course Upon Course to the Summit",
          "bn": "স্তরে স্তরে চূড়া পর্যন্ত"
        },
        "p": [
          {
            "en": "Hatta idha sawa bayna as-sadafayn: until, when he had levelled the space between the two sides. At-Tabari supplies the steps the verse leaves out: they brought the iron, he set it between the two sides, until the gap between the two mountains was level with what he had placed there. He defines as-sadafan as what lies between the flanks of the two mountains and their summits. His chains gloss the word as the two mountains, from Ibn Abbas, Qatada and ad-Dahhak, and as their tops, from Mujahid.",
            "bn": "হাত্তা ইযা সাওয়া বাইনাস সাদাফাইন: শেষ পর্যন্ত যখন তিনি দুই পাশের মাঝখানটা সমান করে দিলেন। আয়াত যে ধাপগুলো উহ্য রেখেছে, তাবারী সেগুলো খুলে বলেন। তারা লোহা নিয়ে এল, তিনি তা দুই পাশের মাঝে বসাতে থাকলেন, আর এক সময় দুই পাহাড়ের মাঝের ফাঁক তাঁর বসানো লোহার সমান হয়ে গেল। আস-সাদাফান বলতে তিনি বোঝান দুই পাহাড়ের দুই পার্শ্ব আর চূড়ার মাঝের অংশ। তাঁর বর্ণনাসূত্রে ইবন আব্বাস, কাতাদা ও যাহহাক শব্দটির অর্থ করেন দুই পাহাড়, আর মুজাহিদ করেন পাহাড় দুটির চূড়া।"
          },
          {
            "en": "Al-Qurtubi relays Abu Ubayda: the two sides of a mountain, named for meeting each other. Ibn Atiyya, as he quotes him, adds that the word is used only for a pair facing one another, never for one alone. Ibn Kathir describes the method in a line: he laid the blocks one on another from the foundation until they matched the mountaintops in length and breadth. He then adds that the scholars held several views on the barrier's dimensions.",
            "bn": "কুরতুবী আবু উবাইদার কথা আনেন: সাদাফাইন হলো পাহাড়ের দুই পাশ, একে অপরের মুখোমুখি মিলেছে বলে এই নাম। তাঁর উদ্ধৃতিতে ইবন আতিয়্যা যোগ করেন, শব্দটি বলা হয় কেবল মুখোমুখি জোড়ার বেলায়, একটা পাহাড়কে একা সাদাফ বলা হয় না। ইবন কাসীর এক বাক্যে কাজের ধরনটা বলে দেন। ভিত থেকে শুরু করে তিনি খণ্ডের উপর খণ্ড রাখতে থাকলেন, যতক্ষণ না দৈর্ঘ্যে আর প্রস্থে তা পাহাড়চূড়ার সমান হলো। তারপর তিনি জানান, বাঁধের মাপ নিয়ে আলেমদের একাধিক মত আছে।"
          },
          {
            "en": "Al-Baghawi gives figures, but marks them as coming 'in the story': fifty cubits wide, two hundred high, a farsakh long. Those numbers belong to narrative reports, not to the verse or to any sound hadith. What the verse itself fixes is the shape of the task: an opening between two mountain walls, filled course by course until nothing was left open.",
            "bn": "বাগাভী মাপও দেন, তবে স্পষ্ট করে বলেন কথাটা 'কাহিনিতে' আছে: প্রস্থে পঞ্চাশ হাত, উচ্চতায় দুশো হাত, আর দৈর্ঘ্যে এক ফারসাখ। এই সংখ্যাগুলো এসেছে কাহিনিনির্ভর বর্ণনা থেকে, আয়াত বা কোনো সহীহ হাদীস থেকে নয়। আয়াত নিজে যা নিশ্চিত করে তা কাজের চেহারা: দুই পাহাড়ের দেয়ালের মাঝে একটা ফাঁক, যা স্তরে স্তরে ভরাট হলো, কোথাও এতটুকু খোলা রইল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways to Voice a Word",
          "bn": "এক শব্দ, তিন উচ্চারণ"
        },
        "p": [
          {
            "en": "The word as-sadafayn is itself read in several ways, and at-Tabari sets the forms out. The Arabs, he says, have three forms of it, and groups of readers recited each: as-sadafayn, with fatha on both letters, the reading of most readers of Medina and Kufa; as-sudufayn, with damma on both, the reading of Basra; and as-sudfayn, damma then sukun, read by some in Mecca and Kufa. He prefers the first as the best known, while allowing all three because their meanings agree.",
            "bn": "আস-সাদাফাইন শব্দটি পড়ার ধরনও একাধিক, আর তাবারী সেগুলো সাজিয়ে দেন। তাঁর ভাষায়, আরবদের মুখে শব্দটির তিনটি রূপ আছে, আর প্রতিটি রূপেই একদল কারী পড়েছেন। প্রথমটি আস-সাদাফাইন, দুই অক্ষরেই যবর, মদীনা ও কূফার অধিকাংশ কারীর কিরাআত। দ্বিতীয়টি আস-সুদুফাইন, দুই অক্ষরেই পেশ, বসরার কিরাআত। তৃতীয়টি আস-সুদফাইন, প্রথমে পেশ, পরে সাকিন, মক্কা ও কূফার কিছু কারী এভাবে পড়েছেন। প্রথম রূপটি সবচেয়ে প্রসিদ্ধ বলে তাবারী সেটিই পছন্দ করেন। তবে অর্থ এক বলে তিনটিকেই তিনি বৈধ মানেন।"
          },
          {
            "en": "Al-Qurtubi names the readers. Nafi', Hamza and al-Kisa'i read as-sadafayn, which he also reports from Umar ibn al-Khattab (RA) and Umar ibn Abd al-Aziz; Ibn Kathir, Ibn Amir and Abu Amr read as-sudufayn; Abu Bakr from Asim read as-sudfayn. Al-Baghawi gives the same list and adds Ya'qub to the second group. A related difference touches the command to bring: Abu Bakr read i'tuni, come to me, for the first atuni, give me, and al-Baghawi has Hamza join him on the second. Al-Qurtubi's verdict: all of it carries one meaning, the two facing mountains.",
            "bn": "কুরতুবী কারীদের নাম বলেন। নাফি, হামযা ও কিসাঈ পড়েছেন আস-সাদাফাইন, আর তিনি জানান এটি উমর ইবনুল খাত্তাব (রাঃ) ও উমর ইবন আবদুল আযীযেরও কিরাআত। ইবন কাসীর, ইবন আমির ও আবু আমর পড়েছেন আস-সুদুফাইন। আসিমের সূত্রে আবু বকর পড়েছেন আস-সুদফাইন। বাগাভীও একই তালিকা দেন, দ্বিতীয় দলে যোগ করেন ইয়াকুবকে। 'আনো' আদেশটি নিয়েও কাছাকাছি একটা পার্থক্য আছে। প্রথম আতূনী, অর্থাৎ আমাকে দাও, আবু বকর পড়েছেন ঈতূনী, অর্থাৎ আমার কাছে এসো। বাগাভীর বর্ণনায় দ্বিতীয়টিতে হামযাও তাঁর সঙ্গে আছেন। কুরতুবীর সিদ্ধান্ত: সবগুলোর অর্থ এক, মুখোমুখি দুই পাহাড়।"
          }
        ]
      },
      {
        "h": {
          "en": "Blow Until the Iron Burns",
          "bn": "ফুঁ দাও, লোহা জ্বলুক"
        },
        "p": [
          {
            "en": "Qala unfukhu: he said, blow. At-Tabari says the order went to the workers: blow the fire upon these pieces of iron. Then the verse skips a step, he notes, and the sense runs: so they blew, until he had made the iron between the two sides fire. The Muyassar has him tell the workers to stoke the fire until the iron was all fire. Al-Qurtubi explains ja'alahu naran as 'like fire', since iron heated enough glows as fire does.",
            "bn": "কালান ফুখূ: তিনি বললেন, ফুঁ দাও। তাবারী বলেন, আদেশটা ছিল শ্রমিকদের প্রতি: লোহার এই টুকরাগুলোর উপর আগুনে ফুঁ দাও। তিনি লক্ষ করেন, আয়াত এখানে একটা ধাপ উহ্য রেখেছে। পুরো কথাটা দাঁড়ায় এমন: তারা ফুঁ দিতে থাকল, শেষে দুই পাশের মাঝের লোহাকে তিনি আগুন বানিয়ে ফেললেন। মুয়াসসারের বর্ণনায় তিনি শ্রমিকদের আগুন উসকে দিতে বলেন, যতক্ষণ না সব লোহা আগুন হয়ে যায়। কুরতুবী জাআলাহু নারান কথাটির অর্থ করেন 'আগুনের মতো', কারণ যথেষ্ট তাপ পেলে লোহা আগুনের মতোই জ্বলে।"
          },
          {
            "en": "Al-Qurtubi describes the work in layers. A course of iron pieces and stones would be laid, then firewood and charcoal kindled on it with bellows until it grew hot. Molten copper, lead or iron, depending on one's view of qitr, was then poured over that laid course. When it had fused and hardened and its parts held fast to one another, another course was begun, until the work stood level and became a solid mountain.",
            "bn": "কুরতুবী কাজটা বর্ণনা করেন স্তর ধরে ধরে। প্রথমে লোহার টুকরা আর পাথরের একটা স্তর বসানো হতো। তার উপর লাকড়ি আর কয়লা রেখে হাপর দিয়ে আগুন জ্বালানো হতো, যতক্ষণ না সব গরম হয়ে ওঠে। তারপর সেই সাজানো স্তরের উপর ঢালা হতো গলানো তামা, সিসা বা লোহা। কোনটা, তা নির্ভর করে কিতর শব্দের কোন অর্থ ধরা হয় তার উপর। স্তরটা গলে মিশে শক্ত হয়ে গেলে, এক অংশ আরেক অংশে আটকে গেলে, শুরু হতো পরের স্তর। এভাবে চলতে চলতে কাজটা সমান হয়ে দাঁড়াল, যেন নিরেট এক পাহাড়।"
          },
          {
            "en": "Al-Baghawi, again marking it 'in the story', has charcoal and firewood placed among the iron pieces, iron on wood and wood on iron; the fire ate the wood and the copper took its place, until iron and copper held together. As-Sa'di explains the blowing as a great fire, worked with bellows to make it fierce, so as to melt the copper that would bind the iron. The verse gives only short commands; the commentators fill in the craft behind them.",
            "bn": "বাগাভী এবারও 'কাহিনিতে আছে' বলে জানান, লোহার টুকরাগুলোর ফাঁকে ফাঁকে কয়লা আর লাকড়ি রাখা হয়েছিল। লাকড়ির উপর লোহা, লোহার উপর লাকড়ি। আগুন লাকড়ি খেয়ে ফেলল, আর তার জায়গা নিল তামা, শেষে লোহা আর তামা জোড়া লেগে গেল। সাদী ফুঁ দেওয়ার ব্যাখ্যা দেন এভাবে: বিশাল আগুন জ্বালাও, হাপর চালিয়ে তা আরও তীব্র করো, যাতে লোহাকে জোড়া দেওয়ার তামা গলে যায়। আয়াত শুধু ছোট ছোট আদেশ শোনায়। তার পেছনের কারিগরি খুলে বলেন তাফসীরকারেরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Copper, Iron or Lead",
          "bn": "তামা, লোহা, না সিসা"
        },
        "p": [
          {
            "en": "Atuni ufrigh 'alayhi qitran: bring me, that I may pour qitr over it. At-Tabari glosses ifragh as pouring and qitr as copper, with chains to Ibn Abbas, Mujahid, ad-Dahhak and Qatada; Qatada adds that it was poured to bind the iron fast. Ibn Kathir names Ibn Abbas, Mujahid, Ikrima, ad-Dahhak, Qatada and as-Suddi for copper, notes that some of them added 'molten', and cites 34:12, where Allah made a spring of qitr flow for Sulayman (AS).",
            "bn": "আতূনী উফরিগ আলাইহি কিতরা: আনো, আমি এর উপর কিতর ঢেলে দিই। তাবারী ইফরাগের অর্থ করেন ঢালা, আর কিতরের অর্থ তামা। এর সূত্র তিনি নিয়ে যান ইবন আব্বাস, মুজাহিদ, যাহহাক ও কাতাদা পর্যন্ত। কাতাদা যোগ করেন, তামা ঢালা হয়েছিল লোহাকে শক্ত করে আঁকড়ে রাখতে। ইবন কাসীর তামার মতের পক্ষে নাম নেন ইবন আব্বাস, মুজাহিদ, ইকরিমা, যাহহাক, কাতাদা ও সুদ্দীর। তিনি জানান, তাঁদের কেউ কেউ 'গলিত' শব্দটাও যোগ করেছেন। সঙ্গে তিনি আনেন ৩৪:১২ আয়াত, যেখানে আল্লাহ সুলাইমান (আঃ)-এর জন্য কিতরের এক ঝরনা প্রবাহিত করেছিলেন।"
          },
          {
            "en": "The meaning is not unanimous, and the commentators say so. At-Tabari relays a Basran scholar of Arabic who held qitr to be molten iron, citing a line of poetry. Al-Qurtubi sets out three positions: most commentators say molten copper, the word coming from qatara, to drip, since melted metal drips as water does; one group says molten iron; another, among them Ibn al-Anbari, says molten lead. As-Sa'di and al-Baghawi both gloss it as molten copper.",
            "bn": "অর্থ নিয়ে সবাই একমত নন, আর তাফসীরকারেরা তা গোপনও করেন না। তাবারী বসরার এক আরবি ভাষাবিদের মত আনেন, যাঁর কাছে কিতর মানে গলিত লোহা। নিজের কথার পক্ষে তিনি এক কবিতার পঙক্তি পেশ করেন। কুরতুবী তিনটি মত সাজান। অধিকাংশ মুফাসসিরের মতে কিতর গলিত তামা। শব্দটি এসেছে কাতারা থেকে, যার অর্থ ফোঁটা ফোঁটা ঝরা, কারণ গলানো ধাতু পানির মতো ফোঁটায় ঝরে। একটি দলের মতে গলিত লোহা। আরেক দলের মতে গলিত সিসা, ইবনুল আনবারী এই দলে। সাদী ও বাগাভী দুজনেই অর্থ করেন গলিত তামা।"
          },
          {
            "en": "Whatever the metal, its purpose was the same. As-Sa'di says that once the qitr was poured, the barrier was made firm with a tremendous firmness, and the people behind it were shielded from the harm of Ya'juj and Ma'juj. Al-Qurtubi notes a shift of order in the clause: give me qitr, that I may pour it over it. The qitr belongs to both verbs, the asking and the pouring, and the pouring was the last act that turned a stack of blocks into a single wall.",
            "bn": "ধাতু যা-ই হোক, উদ্দেশ্য ছিল একটাই। সাদী বলেন, কিতর ঢালার পর বাঁধটা ভয়ানক মজবুত হয়ে গেল, আর তার ওপারের মানুষ ইয়াজূজ ও মাজূজের ক্ষতি থেকে রক্ষা পেল। কুরতুবী বাক্যটির শব্দক্রমে একটা আগপিছ লক্ষ করেন। আসল কথা হলো: আমাকে কিতর দাও, আমি তা এর উপর ঢালব। ফলে কিতর শব্দটা দুই ক্রিয়ারই অংশ, চাওয়ারও, ঢালারও। আর এই ঢালাই ছিল শেষ কাজ, যা খণ্ডের স্তূপকে বানিয়ে দিল এক অখণ্ড দেয়াল।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports, Not Coordinates",
          "bn": "বর্ণনা আছে, ঠিকানা নেই"
        },
        "p": [
          {
            "en": "What the finished wall looked like is a matter of report. Al-Qurtubi and al-Baghawi both relay Qatada: it was like a striped cloak, one band black and one band red. Ibn Kathir records, through at-Tabari's chain to Qatada, that a man told the Prophet ﷺ he had seen the barrier; asked to describe it, he said it was like a striped cloak, and the Prophet ﷺ said, 'You have seen it.' Ibn Kathir himself grades this report mursal, missing the Companion who would link Qatada to the Prophet ﷺ.",
            "bn": "তৈরি হওয়ার পর দেয়ালটা দেখতে কেমন ছিল, সে কথা জানা যায় কেবল বর্ণনা থেকে। কুরতুবী ও বাগাভী দুজনেই কাতাদার কথা আনেন: দেয়ালটা ছিল ডোরাকাটা চাদরের মতো, একটা ডোরা কালো, একটা লাল। ইবন কাসীর তাবারীর সূত্রে কাতাদা থেকে বর্ণনা করেন, এক ব্যক্তি নবী ﷺ-কে বলল, সে বাঁধটা দেখে এসেছে। তিনি বর্ণনা দিতে বললে সে বলল, ডোরাকাটা চাদরের মতো। নবী ﷺ বললেন, 'তুমি সত্যিই তা দেখেছ।' তবে ইবন কাসীর নিজেই বর্ণনাটিকে মুরসাল বলেন, অর্থাৎ কাতাদা আর নবী ﷺ-এর মাঝখানের সাহাবির নাম এতে নেই।"
          },
          {
            "en": "Where the wall stands, the commentators relate reports and do not settle it. Ibn Kathir tells of an expedition that an Abbasid caliph sent to see the barrier, whose members came back and described what they had seen. Ma'arif al-Qur'an sets the frame: what must be believed is what the Qur'an and the hadith state; the historical and geographical reports may be right or wrong, and either way they do not touch what the Qur'an says.",
            "bn": "দেয়ালটা কোথায়, এ নিয়ে তাফসীরকারেরা বর্ণনা উল্লেখ করেন, কিন্তু মীমাংসা করেন না। ইবন কাসীর এক আব্বাসী খলিফার পাঠানো এক অভিযাত্রী দলের কথা বলেন। তারা ফিরে এসে যা দেখেছিল তার বিবরণ দেয়। মাআরিফুল কুরআন বিষয়টা ঠিক জায়গায় রাখে। ঈমানের অংশ কেবল ততটুকু, যতটুকু কুরআন ও হাদীসে আছে। ইতিহাস আর ভূগোলের বর্ণনা ঠিকও হতে পারে, ভুলও হতে পারে। দুই অবস্থাতেই কুরআনের বক্তব্যে তাতে কোনো হেরফের হয় না।"
          },
          {
            "en": "So this article names no place and no people. The verse describes a barrier raised against Ya'juj and Ma'juj, a people the text names; it describes what the text describes and licenses nothing against any living nation, ethnicity or community. Fixing that name on a modern people, or matching a known wall to the verse, goes beyond every source read here. Ma'arif itself records several walls that have been proposed, and says outright that deciding which of them is Dhul-Qarnayn's has proved difficult.",
            "bn": "তাই এ লেখা কোনো জায়গা বা কোনো জাতির নাম নেয় না। আয়াতটি বলছে ইয়াজূজ ও মাজূজের বিরুদ্ধে তোলা এক বাঁধের কথা, যে জাতির নাম কুরআন নিজে নিয়েছে। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। আজকের কোনো জাতি, গোষ্ঠী বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এখনকার কোনো জাতির গায়ে এই নাম সেঁটে দেওয়া, কিংবা পরিচিত কোনো দেয়ালকে এ আয়াতের দেয়াল বলে দাবি করা, এখানে পড়া কোনো উৎসেই নেই। মাআরিফ নিজেই এমন একাধিক দেয়ালের কথা লেখে যেগুলোর নাম প্রস্তাব করা হয়েছে, আর খোলাখুলি স্বীকার করে, কোনটা যুলক্বারনায়নের দেয়াল তা ঠিক করা কঠিন হয়ে দাঁড়িয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Opening Like a Ring",
          "bn": "আংটির মতো এক ফাটল"
        },
        "p": [
          {
            "en": "One sound narration touches this barrier, though it was not said about this verse. Al-Bukhari records in his Sahih: 'Narrated Zainab bint Jahsh: That the Prophet (ﷺ) once came to her in a state of fear and said, \"None has the right to be worshipped but Allah. Woe unto the Arabs from a danger that has come near. An opening has been made in the wall of Gog and Magog like this,\" making a circle with his thumb and index finger. Zainab bint Jahsh said, \"O Allah's Messenger (ﷺ)! Shall we be destroyed even though there are pious persons among us?\" He said, \"Yes, when the evil person will increase.\"'",
            "bn": "একটি সহীহ বর্ণনা এই বাঁধের কথা ছুঁয়ে যায়, যদিও তা এ আয়াত প্রসঙ্গে বলা হয়নি। বুখারী তাঁর সহীহ গ্রন্থে বর্ণনা করেন: 'যায়নাব বিনতে জাহশ (রাঃ) থেকে বর্ণিত, নবী ﷺ একদিন ভীত অবস্থায় তাঁর কাছে এলেন এবং বললেন, \"লা ইলাহা ইল্লাল্লাহ, আল্লাহ ছাড়া কোনো ইলাহ নেই। আরবদের জন্য আফসোস, এক অনিষ্ট কাছে এসে পড়েছে। আজ ইয়াজূজ ও মাজূজের প্রাচীরে এতটুকু ফাঁক খুলে গেছে।\" এই বলে তিনি বুড়ো আঙুল আর তার পাশের আঙুল দিয়ে একটা বৃত্ত বানালেন। যায়নাব বিনতে জাহশ বলেন, আমি বললাম, \"হে আল্লাহর রাসূল, আমাদের মধ্যে নেককার লোক থাকতেও কি আমরা ধ্বংস হয়ে যাব?\" তিনি বললেন, \"হ্যাঁ, যখন পাপাচার বেড়ে যাবে।\"'"
          },
          {
            "en": "The Prophet's ﷺ word for the wall is radm, the very word Dhul-Qarnayn used for what he would build (18:95). Ma'arif al-Qur'an reports that the opening was taken in two ways: some hadith scholars read it as a real breach of that measure, others as a figure for the wall's weakening and the nearness of Ya'juj and Ma'juj's emergence. It leaves the matter to Allah, and so does this article. Either way, what the Prophet ﷺ tied to ruin was the increase of evil, not the thinning of iron.",
            "bn": "প্রাচীর বোঝাতে নবী ﷺ যে শব্দ ব্যবহার করেছেন তা রাদম। যুলক্বারনায়ন নিজের গড়ে তোলা দেয়ালের জন্য ঠিক এই শব্দটিই বলেছিলেন (১৮:৯৫)। মাআরিফুল কুরআন জানায়, ফাঁকটাকে দুইভাবে বোঝা হয়েছে। কিছু হাদীসবিশারদের মতে সত্যিই ওই মাপের একটা ফাটল খুলেছিল। অন্যদের মতে কথাটা রূপক, দেয়াল দুর্বল হয়ে আসছে আর ইয়াজূজ-মাজূজের বেরিয়ে আসার সময় ঘনিয়ে আসছে। মাআরিফ বিষয়টা আল্লাহর উপর ছেড়ে দেয়, এ লেখাও তাই করে। যেভাবেই বোঝা হোক, নবী ﷺ ধ্বংসকে জুড়েছেন পাপাচার বেড়ে যাওয়ার সঙ্গে, লোহা পাতলা হয়ে যাওয়ার সঙ্গে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Skill, Many Hands, One Lord",
          "bn": "দক্ষতা, বহু হাত, এক রব"
        },
        "p": [
          {
            "en": "Read whole, the verse is a portrait of capable leadership. Dhul-Qarnayn does not ask the people to stand aside while he works wonders, and he does not leave them to struggle alone. He gives short, exact orders: bring, blow, bring. They supply the iron, the fuel, the breath for the bellows and the strength of their backs; he supplies the knowledge of how the pieces must be stacked, heated and bound. Behind it all stands al-Qurtubi's point: he refused their money and asked for their labour.",
            "bn": "পুরো আয়াতটা একসঙ্গে পড়লে চোখে পড়ে দক্ষ নেতৃত্বের এক ছবি। যুলক্বারনায়ন লোকদের সরে দাঁড়াতে বলেননি যে তিনি একা অলৌকিক কিছু করে দেখাবেন। আবার তাদের একা লড়তেও ছেড়ে দেননি। তাঁর আদেশগুলো ছোট আর নির্দিষ্ট: আনো, ফুঁ দাও, আনো। লোহা, জ্বালানি, হাপরের দম আর গায়ের জোর এসেছে তাদের কাছ থেকে। আর টুকরাগুলো কীভাবে সাজাতে হবে, কীভাবে গরম করে জোড়া দিতে হবে, সেই জ্ঞান এসেছে তাঁর কাছ থেকে। এর পেছনে আছে কুরতুবীর সেই কথা: তিনি তাদের টাকা ফিরিয়ে দিয়ে চেয়েছিলেন তাদের শ্রম।"
          },
          {
            "en": "That pairing is the verse's quiet lesson for anyone who would protect others. A people threatened by harm needed neither a stranger's charity nor a purchased favour. They needed a skilled leader willing to work beside them, and their own readiness to give what they had. As-Sa'di's note on the result is the measure of success: the barrier held, and the people behind it were kept from harm. Protection was the aim, and cooperation is what built it.",
            "bn": "যে অন্যকে রক্ষা করতে চায়, তার জন্য এই জোড়টাই আয়াতের নীরব শিক্ষা। বিপদের মুখে থাকা মানুষগুলোর দরকার ছিল না কোনো অচেনা লোকের দান বা টাকায় কেনা অনুগ্রহ। দরকার ছিল এমন এক দক্ষ নেতার, যিনি তাদের পাশে থেকে কাজ করবেন। আর দরকার ছিল তাদের নিজেদের প্রস্তুতি, হাতে যা আছে তা দিয়ে দেওয়ার। সাফল্যের মাপকাঠি সাদীর কথাতেই পাওয়া যায়: বাঁধটা টিকে গেল, আর তার ওপারের মানুষ ক্ষতি থেকে বাঁচল। লক্ষ্য ছিল নিরাপত্তা, আর তা গড়ে দিয়েছে সহযোগিতা।"
          },
          {
            "en": "And the builder did not keep the credit. The next verse opens with his words, 'This is a mercy from my Lord' (18:98). Here, at the furnace and the pouring, the lesson is simpler. Whatever skill a person has, and whatever many hands achieve together, is a trust from Allah, to be spent on other people's safety and returned to Him in gratitude. The question is practical: what could I build with those around me?",
            "bn": "আর নির্মাতা কৃতিত্বটা নিজের কাছে রাখেননি। পরের আয়াত শুরু হয় তাঁর এই কথায়: 'এ আমার রবের রহমত' (১৮:৯৮)। এখানে, চুল্লি আর ঢালাইয়ের মুহূর্তে, শিক্ষাটা আরও সহজ। মানুষের যে দক্ষতাই থাকুক, অনেক হাত মিলে যা-ই গড়ে উঠুক, সবই আল্লাহর আমানত। তা খরচ হবে অন্যের নিরাপত্তায়, আর শুকরিয়ার সঙ্গে ফিরিয়ে দেওয়া হবে তাঁরই কাছে। প্রশ্নটা তাই একেবারে কাজের: আশপাশের মানুষদের সঙ্গে মিলে আমি কী গড়ে তুলতে পারি?"
          }
        ]
      }
    ]
  },
  "18:99": {
    "sections": [
      {
        "h": {
          "en": "Where the Story Turns",
          "bn": "যেখানে গল্প মোড় নেয়"
        },
        "p": [
          {
            "en": "The account of Dhul-Qarnayn has just closed. In 18:98 he looked at the barrier of iron and molten copper he had raised and refused to call it his own triumph: \"This is a mercy from my Lord.\" In the same breath he set its expiry, \"but when the promise of my Lord comes, He will make it level,\" and affirmed that the promise is true. Al-Baghawi notes that the emergence of Gog and Magog, once that wall falls, is itself among the signs that the Hour has drawn near. Verse 99 walks straight through that opening, from a worldly protection destined to end toward the gathering that ends everything.",
            "bn": "যুলক্বারনায়নের কাহিনি এইমাত্র শেষ হলো। ১৮:৯৮ আয়াতে তিনি নিজের গড়া লোহা আর গলিত তামার প্রাচীরের দিকে তাকিয়ে একে নিজের বিজয় বলতে রাজি হননি। তিনি বললেন, ‘এ আমার রবের এক রহমত।’ পরক্ষণেই তিনি তার মেয়াদও বেঁধে দিলেন, ‘আমার রবের ওয়াদার সময় এলে তিনি একে মাটির সঙ্গে মিশিয়ে দেবেন,’ আর জানালেন সেই ওয়াদা সত্য। বাগাভী বলছেন, প্রাচীর ভেঙে পড়ার পর ইয়াজূজ-মা’জূজের বেরিয়ে আসাটাই কিয়ামত ঘনিয়ে আসার একটি নিদর্শন। ৯৯ নম্বর আয়াত ঠিক সেই খোলা দরজা দিয়েই এগিয়ে যায়, মেয়াদ-বাঁধা এক দুনিয়াবি নিরাপত্তা থেকে সেই সমাবেশের দিকে, যা সবকিছুর ইতি টানে।"
          },
          {
            "en": "So the surah does not linger on the engineering. The wall that could not be climbed or pierced was never the point; its guaranteed collapse was. At-Tabari reads the \"day\" of this verse as the day God's promise arrives, when He levels the mountains and scatters them and leaves the earth a bare, flat plain. The lens pulls back from one king's project to the whole of creation, and the tense shifts from a finished story to a certain future. What looked like the climax of a hero's journey turns out to be a doorway onto the Day.",
            "bn": "তাই সূরা প্রাচীর বানানোর কৌশল নিয়ে থেমে থাকে না। যে দেয়াল টপকানো বা ভেদ করা যেত না, সেটাই আসল কথা ছিল না। আসল কথা ছিল তার নিশ্চিত ভেঙে পড়া। তাবারী এই আয়াতের ‘সেদিন’-কে পড়েন আল্লাহর ওয়াদার সময় আসার দিন হিসেবে, যেদিন তিনি পাহাড়গুলোকে গুঁড়িয়ে উড়িয়ে দেবেন আর জমিনকে ছেড়ে দেবেন খোলা সমতল মাঠ করে। দৃষ্টি এক বাদশাহর কীর্তি থেকে সরে গোটা সৃষ্টির দিকে যায়, আর ভাষা একটি শেষ হওয়া গল্প থেকে বদলে যায় এক নিশ্চিত ভবিষ্যতে। যা এক বীরের যাত্রার চূড়া বলে মনে হচ্ছিল, তা আসলে সেই দিনের দিকে খোলা এক দরজা।"
          },
          {
            "en": "The pivot matters for how we read what came before. Dhul-Qarnayn's whole career — the reach to the setting and the rising of the sun, the justice he dealt out, the wall he sealed with copper — was a display of God-given power used well. And the surah lets none of it stand as an end in itself. The very moment his greatest work is described, its expiry is announced, and the next line is already speaking of the Hour. Power, even the most rightly used, is shown here holding the door for something larger than itself.",
            "bn": "আগের অংশটা কীভাবে পড়ব, তার জন্যও এই মোড়টা জরুরি। যুলক্বারনায়নের গোটা জীবন ছিল আল্লাহর দেওয়া শক্তির সঠিক ব্যবহারের নমুনা: সূর্যের অস্ত ও উদয়ের প্রান্ত পর্যন্ত পৌঁছানো, তাঁর ইনসাফ, তামা দিয়ে গাঁথা সেই প্রাচীর। তবু সূরা এর কোনোটিকেই শেষ লক্ষ্য হয়ে থাকতে দেয় না। তাঁর সবচেয়ে বড় কীর্তির কথা বলামাত্রই জানিয়ে দেওয়া হলো তার মেয়াদ, আর পরের কথাটাই কিয়ামত নিয়ে। শক্তি, তা যতই সঠিকভাবে ব্যবহার হোক, এখানে নিজের চেয়ে বড় এক ঘটনার দিকে পথ দেখিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Waves Are These",
          "bn": "এই ঢেউ কাদের"
        },
        "p": [
          {
            "en": "\"And We will leave them that day surging over one another.\" The commentators split on who \"them\" are, and the split is a real one. One reading keeps the pronoun on Gog and Magog: on the day the barrier opens, they pour out in such numbers that they surge one into another. Al-Muyassar takes this plainly, reading them as left \"mixed together, from their multitude.\" Ma'arif al-Qur'an calls it the obvious sense, this being their state as they hasten down from the heights. Ibn Kathir, citing as-Suddi, has them surging over mankind itself when they emerge, an event he places before the Day of Resurrection and after the Dajjal.",
            "bn": "‘আমি তাদেরকে সেদিন এমন অবস্থায় ছেড়ে দেব যে, তারা একদল আরেক দলের উপর তরঙ্গমালার মতো পড়বে।’ ‘তারা’ বলতে কারা, তা নিয়ে তাফসীরকারেরা দুই ভাগ হয়েছেন, আর মতভেদটা সত্যিকারের। এক ব্যাখ্যায় ‘তারা’ মানে ইয়াজূজ-মা’জূজ। প্রাচীর খুলে যাওয়ার দিন তারা এত বিপুল সংখ্যায় বেরিয়ে আসবে যে একে অন্যের সঙ্গে মিশে ঢেউয়ের মতো আছড়ে পড়বে। মুয়াসসার সোজা কথায় বলছেন, সংখ্যার আধিক্যে তারা একে অন্যের সঙ্গে মিশে থাকবে। মাআরিফুল কুরআন একেই স্পষ্ট অর্থ বলেছে: উঁচু জায়গা থেকে দ্রুত নেমে আসার সময় এটাই হবে তাদের অবস্থা। ইবন কাসীর সুদ্দীর সূত্রে বলেন, বেরিয়ে এসে তারা মানুষের উপরই আছড়ে পড়বে; এ ঘটনাকে তিনি রাখেন দাজ্জালের পরে, কিয়ামতের আগে।"
          },
          {
            "en": "The other reading moves the pronoun to all creation on the Day itself. At-Tabari's own gloss is this: God leaves His servants that day so that their jinn mix with their mankind. Ibn Kathir reports it from Ibn Abbas, \"the jinn and mankind, surging one into another,\" and from Ibn Zayd, who calls the verse the very beginning of the Resurrection. Al-Qurtubi lays out three views and ranks them: he finds the reading that they are Gog and Magog at the wall's completion the most apparent, calls the all-creation reading good because the Resurrection was just mentioned, and treats the \"surging loose in the world\" reading as the most far-fetched.",
            "bn": "অন্য ব্যাখ্যায় ‘তারা’ মানে কিয়ামতের দিনের গোটা সৃষ্টি। তাবারীর নিজের ব্যাখ্যা এই: সেদিন আল্লাহ তাঁর বান্দাদের এমনভাবে ছেড়ে দেবেন যে তাদের জিন মানুষের সঙ্গে মিশে যাবে। ইবন কাসীর এ মত আনেন ইবন আব্বাস (রাঃ)-এর সূত্রে, ‘জিন আর মানুষ একে অন্যের ভেতর ঢেউয়ের মতো আছড়ে পড়বে,’ আর ইবন যায়দের সূত্রে, যিনি এই আয়াতকে বলেন কিয়ামতের একেবারে শুরু। কুরতুবী তিনটি মত সাজিয়ে সেগুলোর মধ্যে তুলনা করেন। তাঁর কাছে সবচেয়ে স্পষ্ট মনে হয় এই ব্যাখ্যা যে, এরা ইয়াজূজ-মা’জূজ, প্রাচীরের কাজ শেষ হওয়ার সময়কার কথা। গোটা সৃষ্টির ব্যাখ্যাকে তিনি ভালো বলেন, কারণ ঠিক আগেই কিয়ামতের কথা এসেছে। আর ‘দুনিয়ায় ছড়িয়ে পড়া’র ব্যাখ্যাকে তিনি সবচেয়ে দূরের সম্ভাবনা মনে করেন।"
          },
          {
            "en": "As-Sa'di holds both without deciding. The pronoun may return to Gog and Magog, surging from their sheer numbers as in 21:96, or it may return to all creation gathered on the Day, surging from the terrors and the vast earthquakes; and he reads the verses that follow, the Horn and the gathering, as evidence for the second. It is not the reader's task to force one. Both readings are carried in the tafsir, resting on the same words, and the verse is wide enough to hold them together rather than one at the cost of the other.",
            "bn": "সাদী দুটো ব্যাখ্যাই রাখেন, কোনোটাকে চূড়ান্ত করেন না। ‘তারা’ হতে পারে ইয়াজূজ-মা’জূজ, যারা নিজেদের বিপুল সংখ্যার কারণে ঢেউয়ের মতো আছড়ে পড়বে, যেমন ২১:৯৬ আয়াতে এসেছে। আবার হতে পারে কিয়ামতের দিন জড়ো হওয়া গোটা সৃষ্টি, যারা ভয়ংকর আতঙ্ক আর প্রচণ্ড ভূমিকম্পে একে অন্যের উপর আছড়ে পড়বে। পরের আয়াতগুলোর শিঙ্গা আর সমাবেশকে তিনি দ্বিতীয় অর্থের পক্ষে দলিল মনে করেন। কোনো একটিকে জোর করে বেছে নেওয়া পাঠকের কাজ নয়। দুটো ব্যাখ্যাই তাফসীরে আছে, দুটোই একই শব্দের উপর দাঁড়ানো। আয়াতের পরিসর এত প্রশস্ত যে একটিকে বাদ না দিয়ে দুটোকেই সে ধারণ করতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sea of People",
          "bn": "মানুষের সমুদ্র"
        },
        "p": [
          {
            "en": "The verb yamūj is the motion of the sea. Al-Baghawi explains it as entering one upon another \"like the waves of water,\" a crowd so dense with numbers that individuals lose their edges and merge. Al-Qurtubi presses the image further: the wave here is a borrowed picture for bewilderment and confusion, people churning against one another like those distracted by dread and fear, just as the sea's own swells collide. The word does not describe an orderly march but a mass that has lost its footing and moves only as it is pushed.",
            "bn": "‘ইয়ামূজ’ ক্রিয়াটি সমুদ্রের দোলা বোঝায়। বাগাভী এর ব্যাখ্যা করেন একে অন্যের ভেতর ঢুকে পড়া, ‘পানির ঢেউয়ের মতো।’ ভিড় এত ঘন যে আলাদা আলাদা মানুষকে আর চেনা যায় না, সবাই মিশে একাকার। কুরতুবী ছবিটাকে আরও এগিয়ে নেন। তাঁর মতে এখানে ঢেউ ধার করা এক উপমা, যা বোঝায় দিশেহারা ভাব আর বিভ্রান্তি। ভয় আর আতঙ্কে হতবুদ্ধি মানুষ একে অন্যের সঙ্গে ধাক্কা খাবে, ঠিক যেমন সমুদ্রের ঢেউ একে অন্যের গায়ে আছড়ে পড়ে। শব্দটি কোনো সুশৃঙ্খল মিছিলের ছবি আঁকে না। আঁকে এমন এক জনস্রোতের ছবি, যার পায়ের নিচের মাটি সরে গেছে, যে চলে কেবল ধাক্কা খেয়ে।"
          },
          {
            "en": "It is a precise word for a crowd stripped of the props that usually keep it in rank. On an ordinary day, people move by roads and names, by appointments and standing. This verse shows all of that gone: no lane holds, no rank keeps its place, and the multitude moves the way water moves, driven by a force outside itself. Whether the sea is Gog and Magog spilling from the broken wall or all of us assembled for the Day, the helplessness inside the picture is the same, and it is the point the metaphor was chosen to make.",
            "bn": "শব্দটা একেবারে মাপমতো। সাধারণত যেসব অবলম্বন ভিড়কে সারিতে বেঁধে রাখে, সেগুলো খসে পড়লে জনতার যে দশা হয়, এ তারই ছবি। সাধারণ দিনে মানুষ চলে রাস্তা ধরে, পরিচয় দিয়ে, সময়সূচি আর পদমর্যাদা মেনে। এই আয়াত দেখায়, সেসবের কিছুই আর নেই। কোনো সারি টেকে না, কোনো পদ নিজের জায়গায় থাকে না। জনস্রোত চলে পানির মতো, বাইরের কোনো শক্তির টানে। সমুদ্রটা ভাঙা প্রাচীর থেকে উপচে পড়া ইয়াজূজ-মা’জূজ হোক, কিংবা সেই দিনের জন্য জড়ো হওয়া আমরা সবাই, ছবির ভেতরের অসহায়ত্ব একই। আর এই অসহায়ত্ব বোঝাতেই উপমাটি বেছে নেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wall on a Timer",
          "bn": "মেয়াদ বেঁধে দেওয়া প্রাচীর"
        },
        "p": [
          {
            "en": "The wall's fall is not an accident of history but a scheduled event. Ibn Kathir, glossing the verses just before this one, records the hadith of Zaynab bint Jahsh (RA): the Prophet ﷺ woke alarmed and said, \"None has the right to be worshipped but Allah. Woe to the Arabs from an evil that has drawn near. Today a hole has been opened in the barrier of Gog and Magog like this,\" and he made a circle with his thumb and the finger next to it. Ibn Kathir grades it a sound hadith, recorded by both al-Bukhari and Muslim.",
            "bn": "প্রাচীরের পতন ইতিহাসের কোনো দুর্ঘটনা নয়, আগে থেকে ঠিক করে রাখা ঘটনা। ইবন কাসীর এর ঠিক আগের আয়াতগুলোর ব্যাখ্যায় যায়নাব বিনতে জাহশ (রাঃ)-এর হাদিসটি আনেন। নবী ﷺ ঘুম থেকে শঙ্কিত হয়ে জেগে উঠে বললেন, ‘আল্লাহ ছাড়া কোনো সত্য ইলাহ নেই। ঘনিয়ে আসা এক অনিষ্টের কারণে আরবদের জন্য দুর্ভোগ! আজ ইয়াজূজ-মা’জূজের প্রাচীরে এতটুকু ফুটো খুলে গেছে,’ এই বলে তিনি বুড়ো আঙুল আর তার পাশের আঙুল দিয়ে একটা বৃত্ত বানালেন। ইবন কাসীর একে সহিহ হাদিস বলেছেন, যা বুখারী ও মুসলিম দুজনেই বর্ণনা করেছেন।"
          },
          {
            "en": "Asked whether the righteous would perish along with the rest, the Prophet ﷺ answered, \"Yes, when the evil increases.\" The narration sits exactly where this verse sits, at the seam between a barrier that still holds and the day it gives way. Al-Baghawi's note lands here too: the emergence of Gog and Magog is a marker of the Hour's approach. The mercy Dhul-Qarnayn named in 18:98 was real, and it was always on loan; its scheduled expiry is one of the signs the passage now begins to unfold, and the hadith fixes it to a promise already given.",
            "bn": "নেককার মানুষেরাও কি বাকিদের সঙ্গে ধ্বংস হবে, এ প্রশ্নের জবাবে নবী ﷺ বললেন, ‘হ্যাঁ, যখন অনিষ্ট বেড়ে যাবে।’ এই আয়াত যেখানে দাঁড়িয়ে, বর্ণনাটিও ঠিক সেখানে: এখনো টিকে থাকা প্রাচীর আর তার ভেঙে পড়ার দিনের সন্ধিক্ষণে। বাগাভীর কথাও এখানে খাটে: ইয়াজূজ-মা’জূজের বেরিয়ে আসা কিয়ামত ঘনিয়ে আসার এক আলামত। ১৮:৯৮ আয়াতে যুলক্বারনায়ন যে রহমতের কথা বলেছিলেন, তা সত্যিই রহমত ছিল, তবে বরাবরই তা ছিল ধারে পাওয়া। তার বেঁধে দেওয়া মেয়াদ সেই নিদর্শনগুলোরই একটি, যা এই অংশ এবার একে একে খুলে দেখাতে শুরু করে। আর হাদিসটি একে জুড়ে দেয় আগেই দেওয়া এক ওয়াদার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Horn and Its Bearer",
          "bn": "শিঙ্গা ও তার বাহক"
        },
        "p": [
          {
            "en": "\"And the Horn will be blown.\" The commentators are careful about the ṣūr. At-Tabari and Ibn Kathir both anchor it in the report that it is \"a horn that is blown into,\" and both name the one who blows it as the angel Israfil. Al-Muyassar states its purpose in a word: the Horn is blown \"for the resurrection.\" The verb here is passive, nufikha, it is blown, naming no hand at all, because the sound does not belong to any creature's initiative. It comes when God commands it and not a moment before.",
            "bn": "‘আর শিঙ্গায় ফুঁক দেওয়া হবে।’ ‘সূর’ নিয়ে তাফসীরকারেরা খুব সাবধানে কথা বলেন। তাবারী আর ইবন কাসীর দুজনেই নির্ভর করেন সেই বর্ণনার উপর, যেখানে বলা হয়েছে, এটা ‘একটা শিঙ্গা, যাতে ফুঁক দেওয়া হয়।’ দুজনেই বলেন, এতে ফুঁক দেবেন ফেরেশতা ইসরাফীল। মুয়াসসার এক কথায় এর উদ্দেশ্য বলে দেন: শিঙ্গায় ফুঁক দেওয়া হবে ‘পুনরুত্থানের জন্য।’ লক্ষ করুন, ক্রিয়াটি এখানে কর্মবাচ্যে, ‘নুফিখা,’ অর্থাৎ ফুঁক দেওয়া হবে; কারও হাতের নাম নেই। কারণ এই আওয়াজ কোনো সৃষ্টির নিজের ইচ্ছায় আসে না। আল্লাহ যখন হুকুম দেবেন, তখনই আসবে, এক মুহূর্ত আগেও নয়।"
          },
          {
            "en": "As-Sa'di draws the sequence out: when Israfil blows the Horn, God returns the souls to their bodies, then musters them for the standing of the Resurrection. The blast is the hinge between the surging of one world and the gathering of the next. At-Tabari relays further narrations describing the Horn and the several blasts sounded on it, but the wordings there carry no grading I am able to confirm on this verse, so I set them aside and keep to what the commentators plainly agree on: a horn, a named bearer, and a sound that raises the dead.",
            "bn": "সাদী ধাপগুলো খুলে বলেন: ইসরাফীল যখন শিঙ্গায় ফুঁক দেবেন, আল্লাহ রূহগুলো দেহে ফিরিয়ে দেবেন, তারপর কিয়ামতের ময়দানে দাঁড় করানোর জন্য সবাইকে জড়ো করবেন। এই ফুঁকই এক জগতের ঢেউ আর পরের জগতের সমাবেশের মাঝের সংযোগ। তাবারী শিঙ্গা আর তাতে দেওয়া কয়েকটি ফুঁকের বিবরণে আরও কিছু রেওয়ায়েত আনেন। কিন্তু সেসব বর্ণনার কোনো সহিহ-দুর্বল মান আমি এই আয়াতের ক্ষেত্রে নিশ্চিত করতে পারিনি। তাই সেগুলো সরিয়ে রেখে আমি কেবল সেটুকুই ধরছি, যাতে তাফসীরকারেরা স্পষ্টভাবে একমত: একটা শিঙ্গা, নির্দিষ্ট একজন বাহক, আর মৃতদের জাগিয়ে তোলা এক আওয়াজ।"
          }
        ]
      },
      {
        "h": {
          "en": "None Left Behind",
          "bn": "কেউ বাদ পড়বে না"
        },
        "p": [
          {
            "en": "\"And We will assemble them in one assembly.\" At-Tabari reads it flatly: We gathered the whole of creation, then, for the standing of the Reckoning. Ma'arif al-Qur'an specifies who is meant, the entire creation of humans and jinn who were charged with the Shariah, brought together on the plains of the Gathering. Ibn Kathir folds in two further passages to seal the point: that the first and the last are gathered \"for the appointed meeting of a known Day\" (56:49 and 56:50), and, from this same surah, \"We gathered them and left not one of them behind\" (18:47).",
            "bn": "‘অতঃপর আমরা সবাইকে একসঙ্গে একত্রিত করব।’ তাবারী এর সোজা অর্থ করেন: তখন আমরা গোটা সৃষ্টিকে হিসাবের জন্য দাঁড় করাতে জড়ো করলাম। কাদের কথা বলা হচ্ছে, মাআরিফুল কুরআন তা স্পষ্ট করে দেয়: শরীয়তের দায়িত্ব যাদের উপর ছিল, সেই সব মানুষ আর জিন, যাদের হাশরের ময়দানে একসঙ্গে আনা হবে। কথাটা পাকা করতে ইবন কাসীর আরও দুই জায়গার আয়াত জুড়ে দেন। একটিতে আছে, আগের ও পরের সবাইকে জড়ো করা হবে ‘এক নির্দিষ্ট দিনের নির্ধারিত সময়ে’ (৫৬:৪৯ ও ৫৬:৫০)। অন্যটি এই সূরারই: ‘আমরা তাদের জড়ো করলাম আর তাদের একজনকেও বাদ দিলাম না’ (১৮:৪৭)।"
          },
          {
            "en": "The doubled word, jamaʿnāhum jamʿan, gathered them a gathering, is the Arabic way of leaving no exceptions. As-Sa'di spells out the roster: the first and the last, the disbeliever and the believer, all mustered to be questioned, reckoned and repaid for their deeds. The surging that opened the verse was a crowd without order; the gathering that closes it is a crowd under total account. It is the same multitude, moved from chaos to standing, from no rank at all to a full and open record. What began as water finding no shape ends as a court in which everyone has a place.",
            "bn": "‘জামাআনাহুম জামআন’, অর্থাৎ জড়ো করলাম পুরোপুরি জড়ো করা। একই শব্দ দুবার এনে আরবি ভাষা বুঝিয়ে দেয়, কেউ বাদ যাবে না। সাদী তালিকাটা খুলে বলেন: আগের ও পরের, কাফির ও মুমিন, সবাইকে দাঁড় করানো হবে প্রশ্ন, হিসাব আর আমলের প্রতিদানের জন্য। আয়াতের শুরুর ঢেউ ছিল সারিহীন এক ভিড়। আয়াতের শেষের সমাবেশ এমন এক ভিড়, যার প্রত্যেকের পুরো হিসাব নেওয়া হবে। জনতা একই, শুধু বিশৃঙ্খলা থেকে এসে দাঁড়িয়েছে হিসাবের কাতারে, কোনো সারি না থাকা থেকে এসে দাঁড়িয়েছে খোলা, পূর্ণ এক আমলনামার সামনে। যা শুরু হয়েছিল আকারহীন পানির মতো, তা শেষ হয় এমন এক আদালতে, যেখানে প্রত্যেকের জায়গা নির্দিষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming No Nation",
          "bn": "কাউকে চিহ্নিত না করা"
        },
        "p": [
          {
            "en": "The tafsir treats Gog and Magog as a reality the Qur'an names, a people whose emergence is a fixed sign of the Hour. It does not treat the verse as a warrant to pin that name on any living nation, tribe or region. The commentators place the event in the unseen future, after the Dajjal and before the Resurrection, when the wall falls, and not on any map a reader could draw today. To read a modern people into the verse is to claim a knowledge the mufassirūn themselves withheld, and to turn a sign of the Hour into a charge against a neighbour.",
            "bn": "তাফসীরের দৃষ্টিতে ইয়াজূজ-মা’জূজ এক বাস্তবতা, কুরআন নিজেই যাদের নাম নিয়েছে। তারা এমন এক জাতি, যাদের বেরিয়ে আসা কিয়ামতের এক নির্ধারিত নিদর্শন। কিন্তু এই নাম আজকের কোনো জীবিত জাতি, গোত্র বা অঞ্চলের গায়ে সেঁটে দেওয়ার ছাড়পত্র হিসেবে তাফসীর আয়াতটিকে দেখে না। তাফসীরকারেরা ঘটনাটিকে রাখেন গায়েবের ভবিষ্যতে, দাজ্জালের পরে ও কিয়ামতের আগে, যখন প্রাচীর ভেঙে পড়বে। আজ কেউ যে মানচিত্র আঁকতে পারে, তার কোথাও নয়। আয়াতের ভেতরে আজকের কোনো জাতিকে খুঁজে পাওয়ার মানে এমন জ্ঞানের দাবি করা, যা তাফসীরকারেরা নিজেরাই দাবি করেননি। এতে কিয়ামতের এক নিদর্শন হয়ে দাঁড়ায় প্রতিবেশীর বিরুদ্ধে অভিযোগ।"
          },
          {
            "en": "What the verse asks of a reader is not identification but expectation. It names a certainty, not a target: a wall that will fall, a horn that will sound, a gathering none escapes. The right response is the Prophet's own, reported by Zaynab (RA), alarm turned toward his own state rather than suspicion turned outward, followed by the settling of his own account before the day its settling passes out of his hands. The verse points the reader inward, to the state he will be gathered in, not outward to a name he can pin on someone else.",
            "bn": "আয়াত পাঠকের কাছে কাউকে শনাক্ত করা চায় না, চায় সামনে যা আসছে তার অপেক্ষা। আয়াত একটি নিশ্চিত ঘটনার কথা বলে, কোনো নিশানার কথা নয়: প্রাচীর ভেঙে পড়বে, শিঙ্গা বাজবে, এমন সমাবেশ হবে যা থেকে কেউ রেহাই পাবে না। সঠিক জবাব সেটাই, যা নবী ﷺ নিজে দেখিয়েছেন, যায়নাব (রাঃ)-এর বর্ণনায়। তাঁর শঙ্কা বাইরের কারও প্রতি সন্দেহ হয়ে ছোটেনি, ফিরে গেছে নিজের অবস্থার দিকে। তারপর আসে নিজের হিসাব মিটিয়ে নেওয়া, সেই দিনের আগেই, যেদিন সে হিসাব আর নিজের হাতে থাকবে না। আয়াত পাঠকের দৃষ্টি ফেরায় ভেতরের দিকে: কোন অবস্থায় তাকে জড়ো করা হবে, সেদিকে। অন্যের গায়ে সাঁটার মতো কোনো নামের দিকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Ending Leaves Us",
          "bn": "শেষটা যা রেখে যায়"
        },
        "p": [
          {
            "en": "Set beside its neighbours, the verse gains its edge. Within a few lines the surah will name \"the greatest losers in deeds,\" those whose effort in this life was wasted while they thought they were doing well (18:103 and 18:104). The Horn and the gathering are the setting in which that verdict is read out. Every wall a person raises for safety, and the barrier Dhul-Qarnayn built is the grandest example, is a mercy on a timer; and the verse quietly asks what will remain standing when the loaned things are levelled and the borrower is called.",
            "bn": "আশপাশের আয়াতগুলোর পাশে রেখে পড়লে এই আয়াতের ধার আরও স্পষ্ট হয়। কয়েক আয়াত পরেই সূরা উল্লেখ করবে ‘আমলের দিক থেকে সবচেয়ে ক্ষতিগ্রস্তদের’, যাদের দুনিয়ার সব চেষ্টা বিফলে গেছে, অথচ তারা ভাবত, তারা ভালোই করছে (১৮:১০৩ ও ১৮:১০৪)। শিঙ্গা আর সমাবেশই সেই মঞ্চ, যেখানে এই রায় পড়ে শোনানো হবে। নিরাপত্তার জন্য মানুষ যত দেয়াল তোলে, তার সবই মেয়াদ-বাঁধা রহমত; যুলক্বারনায়নের প্রাচীর তার সবচেয়ে বড় উদাহরণ। আয়াত চুপচাপ প্রশ্ন রেখে যায়: ধারে পাওয়া জিনিসগুলো যখন মাটির সঙ্গে মিশিয়ে দেওয়া হবে, আর ধার নেওয়া মানুষটিকে ডাকা হবে, তখন কী টিকে থাকবে?"
          },
          {
            "en": "The honest answer the passage points to is: only what was sent ahead. When the surging stops and the gathering forms, position, wealth and reputation are left in the crowd behind; what stands with a person is the deeds recorded to their account. So the reflection is not fear for its own sake but redirection. Build, work and protect, for Dhul-Qarnayn did all three and was praised for it; but lean, in the end, on the one thing the Horn does not scatter and the levelling does not touch, the record a servant sends before himself to the Day.",
            "bn": "এই অংশ যে খাঁটি জবাবের দিকে ইশারা করে তা হলো: কেবল যা আগে পাঠানো হয়েছে। ঢেউ থেমে গিয়ে যখন সমাবেশ গড়ে উঠবে, পদ, সম্পদ আর সুনাম পড়ে থাকবে পেছনের ভিড়ে। মানুষের পাশে দাঁড়াবে কেবল তার আমলনামায় লেখা আমল। তাই এই ভাবনার উদ্দেশ্য শুধু ভয় পাওয়া নয়, বরং জীবনের দিক ঠিক করে নেওয়া। গড়ুন, খাটুন, রক্ষা করুন; যুলক্বারনায়ন তিনটিই করেছেন, আর এর জন্য প্রশংসাও পেয়েছেন। তবে শেষ পর্যন্ত ভরসা রাখুন সেই একটি জিনিসের উপর, যা শিঙ্গার ফুঁকে ছড়িয়ে যায় না, আর সব সমান করে দেওয়ার দিনও যাকে ছুঁতে পারে না। সেটি হলো বান্দার আমলনামা, যা সে নিজের আগেই সেই দিনের দিকে পাঠিয়ে দেয়।"
          }
        ]
      }
    ]
  },
  "18:103": {
    "sections": [
      {
        "h": {
          "en": "A Question Held Out First",
          "bn": "উত্তরের আগে একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Qul hal nunabbi'ukum bil-akhsarina a'mala: say, shall We inform you of the greatest losers in their deeds? The verse holds a question and no answer. It comes straight after 18:102, where those who disbelieve are asked whether they think they can take Allah's servants as allies instead of Him, and are told that Hell has been prepared for them as a lodging. Then statement gives way to question. The listener is made to wait, and the answer arrives only in 18:104 and 18:105.",
            "bn": "কুল হাল নুনাব্বিউকুম বিল-আখসারীনা আ‘মালা: বলো, আমি কি তোমাদের জানাব, আমলের দিক থেকে সবচেয়ে বেশি ক্ষতিতে কারা? আয়াতে প্রশ্ন আছে, উত্তর নেই। এর ঠিক আগে ১৮:১০২ আয়াতে কাফিরদের জিজ্ঞেস করা হয়েছে, তারা কি ভাবে আল্লাহকে বাদ দিয়ে তাঁর বান্দাদের অভিভাবক বানিয়ে নিতে পারবে? সঙ্গে জানিয়ে দেওয়া হয়েছে, তাদের মেহমানদারির জন্য জাহান্নাম তৈরি। এরপর ঘোষণার জায়গায় আসে প্রশ্ন। শ্রোতাকে অপেক্ষায় রাখা হয়। উত্তর আসে কেবল ১৮:১০৪ ও ১৮:১০৫ আয়াতে।"
          },
          {
            "en": "What is the question for? As-Sa'di says the Prophet ﷺ is told to put it to people 'ala wajh at-tahdhir wa-l-indhar, by way of caution and warning, and he glosses the phrase as the greatest losers in deeds 'ala l-itlaq, without any qualification. The Muyassar likewise has it said to people as a warning. Al-Qurtubi hears a sharper note. The verse's meaning, he says, is tawbikh, rebuke: say to these disbelievers who worshipped other than Me that their effort and their hopes will come to nothing tomorrow. The commentators differ on the tone, and both readings stand.",
            "bn": "প্রশ্নটা কেন? সা'দী বলেন, নবী ﷺ-কে বলা হয়েছে মানুষের সামনে কথাটা রাখতে ‘আলা ওয়াজহিত তাহযীর ওয়াল ইনযার, অর্থাৎ সাবধান করা ও ভয় দেখানোর জন্য। তিনি শব্দগুচ্ছের ব্যাখ্যা দেন: কোনো শর্ত ছাড়াই আমলের দিক থেকে সবচেয়ে ক্ষতিগ্রস্ত মানুষ। মুয়াসসারও বলে, কথাটা মানুষকে সতর্ক করে বলা। কুরতুবীর কানে সুরটা আরও কড়া। তাঁর মতে আয়াতের অর্থ তাওবীখ, অর্থাৎ ভর্ৎসনা: যে কাফিররা আমাকে ছেড়ে অন্যের ইবাদত করেছে, তাদের বলে দাও, আগামীকাল তাদের চেষ্টা আর আশা দুটোই বিফল হবে। সুরটা নিয়ে তাফসীরকারদের মত ভিন্ন, আর দুটো পাঠই এখানে থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Losing on the Bargain",
          "bn": "সওদায় লোকসান"
        },
        "p": [
          {
            "en": "At-Tabari reads al-akhsarina a'malan through trade. They are, he says, those who wore themselves out in work by which they sought profit and gain, and reaped ruin and destruction from it, never reaching what they sought. They are like a man who buys goods hoping for gain and profit: his hope fails, his sale loses, and he is short-changed in the very thing he hoped would bring him gain. Al-Baghawi gives almost the same picture: they tired themselves hoping for favour and reward, and met destruction instead.",
            "bn": "আল-আখসারীনা আ‘মালান কথাটা তাবারী বোঝান ব্যবসার ভাষায়। তাঁর ব্যাখ্যায় এরা সেই লোক, যারা লাভ আর মুনাফার আশায় কাজে নিজেদের ক্লান্ত করেছে, অথচ তা থেকে পেয়েছে সর্বনাশ আর ধ্বংস। যা চেয়েছিল, তার নাগাল পায়নি। এরা যেন সেই লোক, যে লাভের আশায় মাল কিনল। আশা ভাঙল, বেচাকেনায় লোকসান হলো, আর যে জিনিসে লাভ হবে ভেবেছিল, ঠকল সেটাতেই। বাগাভীর ছবিও প্রায় একই: তারা অনুগ্রহ আর প্রতিদানের আশায় খেটে মরেছে, কিন্তু পেয়েছে ধ্বংস।"
          },
          {
            "en": "The picture is uncomfortable because the trader worked: he travelled, paid, waited and hoped. The emptiness shows only at the end, when the account is closed. The verse also says where the loss lies. It is not in wealth or in years but in a'mal, deeds. A person can lose money and recover it. A life of effort spent in the wrong direction is the kind of loss that 18:104 describes, effort that went astray in this world while its owner thought he was doing well.",
            "bn": "ছবিটা অস্বস্তির, কারণ ব্যবসায়ী খেটেছিল। সে পথ চলেছে, দাম দিয়েছে, অপেক্ষা করেছে, আশা করেছে। শূন্যতা ধরা পড়ে কেবল শেষে, যখন হিসাব মেলানো হয়। আয়াতটি ক্ষতির জায়গাও বলে দেয়: সম্পদে নয়, বছরে নয়, আমলে। টাকা গেলে আবার ফিরে পাওয়া যায়। কিন্তু ভুল দিকে খরচ হয়ে যাওয়া একটা গোটা জীবনের চেষ্টা, এ সেই ক্ষতি যার কথা ১৮:১০৪ আয়াতে আছে। দুনিয়াতেই চেষ্টা পথ হারিয়েছে, অথচ মানুষটা ভেবেছে সে ভালো কাজ করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Word Deeds Stands Alone",
          "bn": "আ‘মাল শব্দটি আলাদা কেন"
        },
        "p": [
          {
            "en": "The phrase is bil-akhsarina a'malan, with a'malan in the accusative after a superlative that carries the definite article. At-Tabari reports that the scholars of Arabic differed over why. Some of the grammarians of Basra said that once the alif and lam, and the plural ending, had been put on al-akhsarin, the word could no longer be joined to what follows in a possessive construction. Since the deeds belong to the losers, the word for deeds was set in the accusative instead.",
            "bn": "শব্দগুচ্ছটি বিল-আখসারীনা আ‘মালান। এখানে আ‘মালান এসেছে নসব অবস্থায়, যবর নিয়ে, আর তার আগের সর্বোচ্চতাবাচক শব্দে আছে আলিফ-লাম। তাবারী জানান, এর কারণ নিয়ে আরবি ভাষার পণ্ডিতদের মতভেদ আছে। বসরার কয়েকজন ব্যাকরণবিদ বলতেন, আল-আখসারীন শব্দে আলিফ-লাম আর বহুবচনের নূন বসে যাওয়ার পর পরের শব্দের সঙ্গে তাকে আর ইযাফত, অর্থাৎ সম্বন্ধপদের বাঁধনে জোড়া যায় না। অথচ আমলগুলো ক্ষতিগ্রস্তদেরই। তাই আমল শব্দটি নসব অবস্থায় বসেছে।"
          },
          {
            "en": "Another grammarian treated it as the pattern of af'al and fu'la, like al-afdal and al-fudla, al-akhsar and al-khusra. He compared the Arab phrase marartu bi-rajulin hasanin wajhan, I passed a man fine of face, where the fineness belongs both to the man and to the face. And he reported hearing the Arabs say al-awwalatu dukhulan wa-l-akhiratu khurujan, the first to enter and the last to leave. On this, he said, the rest is measured.",
            "bn": "আরেকজন ব্যাকরণবিদ একে দেখেছেন আফ‘আল ও ফু‘লা ছাঁচের শব্দ হিসেবে, যেমন আল-আফদাল ও আল-ফুদলা, আল-আখসার ও আল-খুসরা। তিনি তুলনা টেনেছেন আরবদের একটি বাক্যের সঙ্গে: মারারতু বিরাজুলিন হাসানিন ওয়াজহান, আমি সুন্দর চেহারার এক লোকের পাশ দিয়ে গেলাম। এখানে সৌন্দর্য লোকটিরও, চেহারারও। তিনি আরও জানান, তিনি আরবদের বলতে শুনেছেন: আল-আউয়ালাতু দুখূলান ওয়াল আখিরাতু খুরূজান, অর্থাৎ ঢোকায় প্রথম, বেরোনোয় শেষ। তাঁর কথায়, বাকিগুলো এর উপরেই মেপে নিতে হবে।"
          },
          {
            "en": "Whatever the grammar, the effect in the Arabic is that the loss is specified. These are not losers in general, and not losers in trade or in wealth; they are losers in their deeds. On the second grammarian's account, as with the man fine of face, the description attaches to the people and to their deeds together.",
            "bn": "ব্যাকরণের ব্যাখ্যা যা-ই হোক, আরবিতে ফল একটাই: ক্ষতিটা নির্দিষ্ট করে দেওয়া হয়েছে। এরা সাধারণভাবে ক্ষতিগ্রস্ত নয়, ব্যবসায় বা সম্পদেও নয়। এদের ক্ষতি আমলে। দ্বিতীয় ব্যাকরণবিদের ব্যাখ্যায়, সুন্দর চেহারার লোকটির মতোই, বিশেষণটা মানুষ আর তাদের আমল দুইয়ের সঙ্গেই লেগে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mus'ab Asks His Father",
          "bn": "বাবার কাছে মুস‘আবের প্রশ্ন"
        },
        "p": [
          {
            "en": "Sahih al-Bukhari (4728) records: \"Narrated Mus'ab: I asked my father, 'Was the Verse:-- Say: (O Muhammad) Shall We tell you the greatest losers in respect of their deeds? (18:103) revealed regarding Al-Haruriyya?' He said, 'No, but regarding the Jews and the Christians, for the Jews disbelieved Muhammad and the Christians disbelieved in Paradise and say that there are neither meals nor drinks therein. Al-Hururiyya are those people who break their pledge to Allah after they have confirmed that they will fulfill it,' and Sa'd used to call them Al-Fasiqin (evildoers who forsake Allah's obedience).\"",
            "bn": "সহীহ বুখারীতে (৪৭২৮) আছে, মুস‘আব বলেন: আমি আমার পিতাকে জিজ্ঞেস করলাম, ‘কুল হাল নুনাব্বিউকুম বিল-আখসারীনা আ‘মালা’ (১৮:১০৩), এরা কি হারূরিয়্যা? তিনি বললেন, না, এরা ইয়াহূদী ও নাসারা। ইয়াহূদীরা মুহাম্মাদ ﷺ-কে মিথ্যা প্রতিপন্ন করেছে। আর নাসারারা জান্নাতকে অস্বীকার করেছে, বলেছে সেখানে খাবারও নেই, পানীয়ও নেই। আর হারূরিয়্যা হলো তারা, যারা আল্লাহর সঙ্গে পাকা অঙ্গীকার করার পর তা ভেঙে ফেলে। সা‘দ (রাঃ) তাদের বলতেন আল-ফাসিকীন, অর্থাৎ আল্লাহর আনুগত্য থেকে বেরিয়ে যাওয়া লোক।"
          },
          {
            "en": "The Arabic is plainer than the English. Mus'ab recites the verse and asks only: are they the Haruriyya? The words \"revealed regarding\" belong to the translation. Al-Bukhari placed the report in his Sahih, and it is Sa'd's own explanation, the view of a Companion, not a saying of the Prophet ﷺ. Ibn Kathir and al-Qurtubi both open their comment on this verse with it. None of the tafsirs consulted here attaches a saying of the Prophet ﷺ to the verse itself.",
            "bn": "আরবি পাঠ ইংরেজি অনুবাদের চেয়ে সরল। মুস‘আব আয়াতটি পড়ে শুধু জানতে চান: এরা কি হারূরিয়্যা? ইংরেজিতে ‘এ বিষয়ে নাযিল হয়েছিল কি না’ কথাটা অনুবাদকের যোগ করা। বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন। তবে এটি সা‘দ (রাঃ)-এর নিজের ব্যাখ্যা, একজন সাহাবীর মত, নবী ﷺ-এর বাণী নয়। ইবন কাসীর ও কুরতুবী দুজনেই এ আয়াতের আলোচনা এই বর্ণনা দিয়ে শুরু করেন। এখানে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই খোদ এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো বাণী জুড়ে দেয়নি।"
          },
          {
            "en": "Sa'd's description of the Haruriyya is drawn from 2:27: those who break the covenant of Allah after contracting it. At-Tabari's version of the report carries that verse to its close: and sever what Allah has ordered to be joined, and cause corruption on earth; it is those who are the losers. The name Sa'd gave them, al-fasiqin, is the word on which 2:26 ends, just before 2:27 begins. In his answer they are still losers, but under another verse.",
            "bn": "হারূরিয়্যার যে বর্ণনা সা‘দ (রাঃ) দিয়েছেন, তা ২:২৭ আয়াতের ভাষা: যারা আল্লাহর সঙ্গে পাকা অঙ্গীকারের পর তা ভঙ্গ করে। তাবারীর বর্ণনায় আয়াতটি শেষ পর্যন্ত পড়া হয়েছে: আর আল্লাহ যা জোড়া রাখতে বলেছেন তা ছিন্ন করে, আর পৃথিবীতে অশান্তি ছড়ায়, এরাই ক্ষতিগ্রস্ত। সা‘দ (রাঃ) তাদের যে নাম দিতেন, আল-ফাসিকীন, সেই শব্দেই ২:২৬ আয়াত শেষ হয়েছে, আর ঠিক তার পরেই ২:২৭ শুরু। অর্থাৎ তাঁর উত্তরে তারা ক্ষতিগ্রস্তই, তবে অন্য এক আয়াতের আওতায়।"
          },
          {
            "en": "At-Tabari has Sa'd answer the same question in other words as well. In reports through Mansur, two of them by way of Hilal ibn Yasaf, Sa'd says they are ashab as-sawami', the people of the hermitages. In one of these he adds: but the Haruriyya are a people who swerved, so Allah made their hearts swerve, words found in 61:5. Al-Baghawi names Ibn 'Abbas alongside Sa'd as saying they are the Jews and the Christians.",
            "bn": "তাবারী দেখান, একই প্রশ্নের উত্তর সা‘দ (রাঃ) অন্য ভাষাতেও দিয়েছেন। মানসূরের সূত্রে আসা বর্ণনাগুলোতে, যার দুটি হিলাল ইবন ইয়াসাফের মাধ্যমে, সা‘দ (রাঃ) বলেন: এরা আসহাবুস সাওয়ামি‘, অর্থাৎ নির্জন উপাসনাঘরের লোক। এর একটিতে তিনি যোগ করেন: তবে হারূরিয়্যা এমন এক দল, যারা বাঁকা পথ ধরল, ফলে আল্লাহ তাদের অন্তর বাঁকা করে দিলেন। এ কথা ৬১:৫ আয়াতে আছে। বাগাভী জানান, ইবন আব্বাস (রাঃ) ও সা‘দ (রাঃ) দুজনেই বলেছেন, এরা ইয়াহূদী ও নাসারা।"
          }
        ]
      },
      {
        "h": {
          "en": "Hermitages, Scriptures and Harura'",
          "bn": "উপাসনাঘর, কিতাব আর হারূরা"
        },
        "p": [
          {
            "en": "At-Tabari says the people of interpretation differed over whom the verse means, and he sorts the reports under three headings. Some said the monks and priests. 'Ali (RA), in a report through Abu Khumaysa 'Abd Allah ibn Qays, said: they are the monks who shut themselves away in hermitages. Ad-Dahhak, asked about the verse, said: the priests and the monks. Others said all the people of the two Books, and here at-Tabari places the Sa'd report through Shu'ba, the chain that al-Bukhari also carries.",
            "bn": "তাবারী বলেন, আয়াতটি কাদের কথা বলছে, তা নিয়ে তাফসীরবিদদের মতভেদ আছে। বর্ণনাগুলো তিনি সাজান তিনটি শিরোনামে। কেউ বলেছেন: সংসারত্যাগী সন্ন্যাসী আর পাদ্রিরা। আবু খুমাইসা আবদুল্লাহ ইবন কায়সের সূত্রে আলী (রাঃ) বলেন: এরা সেই সন্ন্যাসীরা, যারা নির্জন উপাসনাঘরে নিজেদের আটকে রেখেছে। দাহহাককে আয়াতটি নিয়ে জিজ্ঞেস করা হলে তিনি বলেন: পাদ্রি আর সন্ন্যাসীরা। অন্যরা বলেছেন: দুই কিতাবের সব অনুসারী। এখানেই তাবারী শু‘বার সূত্রে সা‘দ (রাঃ)-এর বর্ণনাটি রাখেন, বুখারীতেও যে সূত্রটি আছে।"
          },
          {
            "en": "'Ali (RA) appears under this second heading too. Through Zadhan, asked about the verse, he said: they are the disbelievers among the People of the Book, whose first generations were on the truth. Then they associated partners with their Lord and innovated in their religion, striving in falsehood while reckoning they were in the right, striving in misguidance while reckoning they were guided. So their effort went astray in this world while they thought they were doing well.",
            "bn": "দ্বিতীয় শিরোনামেও আলী (রাঃ)-এর কথা আছে। যাযানের সূত্রে বর্ণিত, আয়াতটি নিয়ে জিজ্ঞেস করা হলে তিনি বলেন: এরা আহলে কিতাবের কাফিররা। তাদের পূর্বপুরুষেরা সত্যের উপর ছিল। পরে তারা রবের সঙ্গে শরীক করল, দ্বীনে নতুন নতুন জিনিস ঢোকাল। বাতিলের পেছনে খাটল আর ভাবল তারা হকের উপর আছে। গোমরাহির পেছনে খাটল আর ভাবল তারা হিদায়াতের উপর আছে। ফলে দুনিয়ার জীবনেই তাদের চেষ্টা পথ হারাল, অথচ তারা ভাবছে তারা ভালো কাজই করছে।"
          },
          {
            "en": "A third group said the people of Harura'. When Ibn al-Kawwa' asked 'Ali (RA) about the verse, 'Ali answered in one report: you, people of Harura'; in others: you and your companions; and in one: woe to you, the people of Harura' are among them. At-Tabari gives these with their chains and does not grade them. Ibn Kathir lists ad-Dahhak with 'Ali among those who said the Haruriyya, while at-Tabari's report from ad-Dahhak names the priests and the monks.",
            "bn": "তৃতীয় একটি দল বলেছেন: হারূরার লোকেরা। ইবনুল কাওয়া আলী (রাঃ)-কে আয়াতটি নিয়ে জিজ্ঞেস করলে, একটি বর্ণনায় তিনি বলেন: তোমরাই, হে হারূরাবাসী। কয়েকটিতে বলেন: তুমি আর তোমার সঙ্গীরা। আর একটিতে: আফসোস তোমার জন্য, হারূরাবাসীরা এদেরই অন্তর্ভুক্ত। তাবারী এগুলো সনদসহ এনেছেন, কোনো মান নির্ধারণ করেননি। ইবন কাসীর দাহহাককে আলী (রাঃ)-এর সঙ্গে সেই দলে রাখেন, যারা বলেছেন হারূরিয়্যা। অথচ তাবারীতে দাহহাকের বর্ণনা পাদ্রি আর সন্ন্যাসীদের কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Worker Sure of His Way",
          "bn": "নিজের পথে নিশ্চিত প্রত্যেক কর্মী"
        },
        "p": [
          {
            "en": "At-Tabari then gives his own view. The right thing to say, he writes, is that Allah meant every person who does a deed reckoning himself right in it, obedient to Allah and pleasing to Him by doing it, while by that very deed he angers Allah and turns aside from the path of the people of faith. He gives monks and deacons as examples, with others like them who strive hard in their error, while being, for all that, disbelievers in Allah, of whatever religion they were.",
            "bn": "এরপর তাবারী নিজের মত দেন। তাঁর ভাষায়, সঠিক কথা হলো: আল্লাহ এখানে বুঝিয়েছেন এমন প্রত্যেক মানুষকে, যে কোনো কাজ করে আর ভাবে সে ঠিক করছে, এ কাজে সে আল্লাহর অনুগত, তাঁকে সন্তুষ্ট করছে। অথচ ঠিক সেই কাজ দিয়েই সে আল্লাহকে অসন্তুষ্ট করছে আর ঈমানদারদের পথ থেকে সরে যাচ্ছে। উদাহরণ হিসেবে তিনি বলেন সন্ন্যাসী আর গির্জার খাদেমদের কথা, আর তাদের মতো অন্যদের, যারা নিজেদের গোমরাহির মধ্যেই প্রাণপণ খাটে। এত কিছুর পরও তারা আল্লাহকে অস্বীকারকারী, যে ধর্মেরই হোক।"
          },
          {
            "en": "Ibn Kathir reaches a wide reading by another road. 'Ali's words, he says, mean that the verse includes the Haruriyya just as it includes the Jews, the Christians and others, not that it came down about any of these in particular. The verse is Makkan, he argues, revealed before the Jews and Christians were addressed and before that group existed at all. So it is general, covering everyone who worships Allah in a way He has not approved, sure that he is right and his deed accepted, while he is wrong and his deed rejected.",
            "bn": "ইবন কাসীরও ব্যাপক অর্থে পৌঁছান, তবে অন্য পথে। তাঁর মতে আলী (রাঃ)-এর কথার অর্থ: আয়াতটি যেমন ইয়াহূদী, নাসারা ও অন্যদের শামিল করে, তেমনি হারূরিয়্যাকেও শামিল করে। এর মানে এই নয় যে বিশেষ করে এদের কারও ব্যাপারে আয়াতটি নাযিল হয়েছে। তাঁর যুক্তি, আয়াতটি মাক্কী। ইয়াহূদী ও নাসারাদের সম্বোধনের আগে, আর ওই দলটির জন্মেরও বহু আগে এটি নাযিল হয়েছে। তাই এর অর্থ সাধারণ। যে কেউ আল্লাহর ইবাদত করে এমন পথে যা তিনি পছন্দ করেননি, নিশ্চিত থাকে যে সে ঠিক আর তার আমল কবুল, অথচ সে ভুল আর তার আমল প্রত্যাখ্যাত, সে-ই এর আওতায়।"
          },
          {
            "en": "The two do not agree on the setting. At-Tabari opens by saying the Prophet ﷺ is told to say this to those of the people of the two Books who sought to trouble him and argued with him falsely; Ibn Kathir holds that the verse came in Makkah before they were addressed. Ma'arif al-Qur'an adds a further turn: the verses in their general sense take in anyone whose effort Allah ruins, yet 18:105 fixes the meaning on disbelievers who deny His signs and the meeting with Him. It names al-Qurtubi, Abu Hayyan and Mazhari as preferring that, while holding that people whose beliefs were corrupted are not left untouched.",
            "bn": "প্রেক্ষাপট নিয়ে দুজনের মত মেলে না। তাবারী শুরুতেই বলেন, নবী ﷺ-কে কথাটা বলতে বলা হয়েছে দুই কিতাবের সেই লোকদের, যারা তাঁকে কষ্ট দিতে চাইত আর অন্যায়ভাবে তাঁর সঙ্গে তর্ক করত। ইবন কাসীরের মতে আয়াতটি মাক্কায় নাযিল, তাদের সম্বোধন করার আগেই। মাআরিফুল কুরআন আরেকটি দিক যোগ করে। সাধারণ অর্থে এ আয়াতগুলো এমন যে কাউকে শামিল করে, যার চেষ্টা আল্লাহর কাছে বরবাদ। তবে ১৮:১০৫ আয়াত অর্থটাকে বেঁধে দিয়েছে সেই কাফিরদের উপর, যারা আল্লাহর নিদর্শন আর তাঁর সাক্ষাৎ অস্বীকার করে। কুরতুবী, আবু হাইয়ান ও মাযহারী এ মত পছন্দ করেছেন বলে সে জানায়। আবার এ-ও বলে, যাদের আকীদা বিগড়ে গেছে, তারাও এর বাইরে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mirage, Dust and Weary Faces",
          "bn": "মরীচিকা, ধুলো আর ক্লান্ত মুখ"
        },
        "p": [
          {
            "en": "Ibn Kathir sets three verses beside this verse. From 88:2 to 88:4, faces on that Day are humbled, working hard and exhausted, and they burn in an intensely hot Fire. In 25:23, Allah turns to what they did of deeds and makes it dust dispersed. And in 24:39, the deeds of those who disbelieved are like a mirage in a lowland, which a thirsty man thinks is water until he comes to it and finds it is nothing.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে আরও তিনটি আয়াত রাখেন। ৮৮:২ থেকে ৮৮:৪ আয়াতে আছে সেদিনের কিছু মুখের কথা: অবনত, খেটে খেটে ক্লান্ত, আর তারা জ্বলবে প্রচণ্ড উত্তপ্ত আগুনে। ২৫:২৩ আয়াতে আল্লাহ তাদের করা আমলের দিকে ফিরে সেগুলোকে বানিয়ে দেন ছড়ানো ধূলিকণা। আর ২৪:৩৯ আয়াতে কাফিরদের আমল যেন মরুভূমির মরীচিকা। পিপাসার্ত লোক তাকে পানি ভাবে, কাছে গিয়ে দেখে কিছুই নেই।"
          },
          {
            "en": "The mirage verse uses the same verb as 18:104: yahsabuhu, the thirsty man reckons it water, and yahsabuna, they reckon they are doing well. The thirsty man is not lazy. He walks towards what he thinks is water, and his error lies in what he thinks he sees. Al-Qurtubi names what empties such an effort. What voids it, he says, is either corrupt belief or showing off, al-mura'a, and what is meant in this verse is disbelief.",
            "bn": "মরীচিকার আয়াতে আর ১৮:১০৪ আয়াতে আরবিতে একই ক্রিয়া এসেছে। সেখানে ইয়াহসাবুহু: পিপাসার্ত লোক তাকে পানি মনে করে। এখানে ইয়াহসাবূনা: তারা মনে করে তারা ভালো কাজ করছে। পিপাসার্ত লোকটি অলস নয়। যাকে পানি ভাবছে, সেদিকেই সে হাঁটছে। তার ভুল তার চোখের দেখায়, পায়ের চলায় নয়। কুরতুবী বলে দেন, কী এমন চেষ্টাকে শূন্য করে দেয়। তাঁর মতে, চেষ্টা বরবাদ হয় হয় আকীদার বিকৃতিতে, নয়তো লোক দেখানোয়, যাকে বলে আল-মুরাআ। আর এ আয়াতে উদ্দেশ্য কুফর।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing It About Myself",
          "bn": "প্রশ্নটা আমার নিজের জন্য"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: people whose effort went astray while they thought they were doing well, and who, in 18:105, disbelieved in the signs of their Lord and the meeting with Him. It names no living person, community or group, and this article names none. The answers of Sa'd and 'Ali (RA) were Companions' readings, given to questioners in their own day. They give no one licence to brand any Jew, Christian or Muslim today among the greatest losers, to insult them, or to treat them unjustly.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: এমন লোক, যাদের চেষ্টা পথ হারিয়েছে অথচ তারা ভেবেছে ভালো কাজ করছে, আর ১৮:১০৫ আয়াত অনুযায়ী যারা রবের নিদর্শন ও তাঁর সাক্ষাৎ অস্বীকার করেছে। আজকের কোনো জীবিত মানুষ, সম্প্রদায় বা দলের নাম এ আয়াতে নেই, এ লেখাতেও নেই। সা‘দ (রাঃ) ও আলী (রাঃ)-এর উত্তর ছিল সাহাবীদের ব্যাখ্যা, নিজেদের সময়ের প্রশ্নকারীদের দেওয়া। আজকের কোনো ইয়াহূদী, খ্রিস্টান বা মুসলিমকে সবচেয়ে ক্ষতিগ্রস্ত বলে দাগানোর, অপমান করার বা তার উপর অবিচার করার অনুমতি এগুলো কাউকে দেয় না।"
          },
          {
            "en": "Ibn Kathir's reading points the warning where a reader can act on it: at anyone who worships Allah in a way He has not approved, sure that he is right. The question is put to \"you\", and the safest place to hear it is among my own deeds. Is what I do rooted in what Allah and His Messenger ﷺ taught, or in habit and the approval of those around me? The surah closes in 18:110 with the remedy: whoever hopes to meet his Lord, let him do righteous work and associate no one in the worship of his Lord.",
            "bn": "ইবন কাসীরের ব্যাখ্যা সতর্কবাণীটিকে এমন জায়গায় নিয়ে আসে, যেখানে পাঠক নিজে কিছু করতে পারেন: যে কেউ আল্লাহর ইবাদত করে এমন পথে যা তিনি পছন্দ করেননি, আর নিশ্চিত থাকে সে ঠিক আছে। প্রশ্নটা করা হয়েছে ‘তোমাদের’। তাই একে শোনার সবচেয়ে নিরাপদ জায়গা নিজের আমলের ভেতর। আমি যা করি, তার শিকড় কি আল্লাহ ও তাঁর রাসূল ﷺ-এর শিক্ষায়, নাকি অভ্যাসে আর আশপাশের লোকের বাহবায়? সূরাটি ১৮:১১০ আয়াতে শেষ হয় এর প্রতিকার দিয়ে: যে তার রবের সাক্ষাৎ চায়, সে যেন নেক আমল করে আর রবের ইবাদতে কাউকে শরীক না করে।"
          }
        ]
      }
    ]
  },
  "18:106": {
    "sections": [
      {
        "h": {
          "en": "The Sentence After the Scales",
          "bn": "মীযানের পরে রায়"
        },
        "p": [
          {
            "en": "This verse closes a short passage. In 18:103 the Prophet ﷺ is told to ask: shall We inform you of the greatest losers in their deeds? 18:104 answers: those whose effort went astray in the life of this world while they reckoned they were doing well. 18:105 names them as those who disbelieved in the signs of their Lord and the meeting with Him, so their deeds came to nothing, and no weight will be set up for them on the Day of Resurrection. Then the verdict: dhalika jaza'uhum jahannamu, that is their recompense, Hell.",
            "bn": "এ আয়াত দিয়ে একটি ছোট অংশ শেষ হয়। ১৮:১০৩ আয়াতে নবী ﷺ-কে প্রশ্ন করতে বলা হয়: আমলের দিক থেকে সবচেয়ে বেশি ক্ষতিগ্রস্ত কারা, তোমাদের কি জানাব? ১৮:১০৪ উত্তর দেয়: তারা, দুনিয়ার জীবনে যাদের চেষ্টা পথ হারিয়েছে, অথচ তারা ভাবছে ভালো কাজই করছে। ১৮:১০৫ তাদের পরিচয় দেয়: তারা রবের নিদর্শন আর তাঁর সঙ্গে সাক্ষাৎকে অস্বীকার করেছে, ফলে তাদের আমল নিষ্ফল হয়ে গেছে, কিয়ামতের দিন তাদের জন্য কোনো ওজনই দাঁড় করানো হবে না। তারপর আসে রায়: যালিকা জাযাউহুম জাহান্নামু, এটাই তাদের প্রতিফল, জাহান্নাম।"
          },
          {
            "en": "What does \"that\" point back to? Al-Qurtubi says dhalika refers to the withholding of the weight. He parses it as the subject, with jaza'uhum as its predicate and jahannam standing in apposition to dhalika. Al-Baghawi takes it to mean what was just mentioned, the voiding of their deeds and the meanness of their worth, and then reads a fresh sentence: their recompense is Hell. As-Sa'di glosses it as the voiding of their deeds and the denial of any weight, because of their worthlessness.",
            "bn": "\"এটাই\" শব্দটি পেছনের কোন কথার দিকে ইঙ্গিত করছে? কুরতুবী বলেন, যালিকা ইঙ্গিত করছে ওজন না দেওয়ার দিকে। ব্যাকরণে তিনি একে উদ্দেশ্য ধরেন, জাযাউহুম তার বিধেয়, আর জাহান্নাম যালিকা-র বদল। বাগাভী এর অর্থ নেন সদ্য বলা কথাটি: তাদের আমল বাতিল হওয়া আর তাদের মর্যাদার হীনতা। এরপর তিনি নতুন বাক্য শুরু করেন: তাদের প্রতিফল জাহান্নাম। সা'দী এর ব্যাখ্যা দেন আমল বাতিল হওয়া আর কোনো ওজন না পাওয়া দিয়ে, তাদের তুচ্ছতার কারণে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Charges, One Verdict",
          "bn": "দুই অভিযোগ, এক রায়"
        },
        "p": [
          {
            "en": "The cause comes in two parts. Al-Qurtubi notes that ma in bima kafaru is the kind that turns a verb into a noun: because of their disbelieving. To that is joined a second charge: and they took My signs and My messengers in mockery. At-Tabari paraphrases with a pointed word, thawabuhum, their reward is Hell, for their disbelief in Allah, their taking the verses of His Book and the proofs of His messengers as a thing to scoff at, and their mockery of His messengers.",
            "bn": "কারণটি আসে দুই ভাগে। কুরতুবী বলেন, বিমা কাফারূ-র মা শব্দটি ক্রিয়াকে বিশেষ্যে রূপ দেয়: তাদের কুফরি করার কারণে। এর সঙ্গে জুড়ে দেওয়া হয় দ্বিতীয় অভিযোগ: আর তারা আমার নিদর্শন ও আমার রাসূলদের বিদ্রূপের বিষয় বানিয়েছে। তাবারী ব্যাখ্যায় একটি তীক্ষ্ণ শব্দ বেছে নেন, সাওয়াবুহুম: তাদের পুরস্কার জাহান্নাম। কারণ তারা আল্লাহকে অস্বীকার করেছে, তাঁর কিতাবের আয়াত আর তাঁর রাসূলদের প্রমাণকে ঠাট্টার বস্তু বানিয়েছে, আর তাঁর রাসূলদের নিয়ে উপহাস করেছে।"
          },
          {
            "en": "What are \"My signs\" here? Al-Baghawi says plainly: the Qur'an. At-Tabari reads more widely, the verses of His Book and the proofs His messengers brought. Either way the verse sets the message beside its bearers, so contempt for one reaches the other. 18:105 had named disbelief in the signs and in the meeting with their Lord; this verse adds the messengers, and adds mockery. The surah has used the phrase before, in 18:56: they took My verses, and what they were warned of, in ridicule.",
            "bn": "এখানে \"আমার নিদর্শন\" বলতে কী বোঝায়? বাগাভী সোজা বলেন: কুরআন। তাবারী অর্থটা একটু প্রশস্ত করে নেন: তাঁর কিতাবের আয়াত, আর রাসূলেরা যেসব প্রমাণ নিয়ে এসেছেন। যেভাবেই পড়ুন, আয়াত বার্তাকে রাখে তার বাহকদের পাশে। একটিকে তুচ্ছ করলে অবজ্ঞা অন্যটিতেও গিয়ে পড়ে। ১৮:১০৫ আয়াতে ছিল নিদর্শন আর রবের সঙ্গে সাক্ষাৎ অস্বীকারের কথা। এ আয়াত তার সঙ্গে যোগ করে রাসূলদের, আর যোগ করে বিদ্রূপ। সূরাটি এ কথা আগেও বলেছে, ১৮:৫৬ আয়াতে: তারা আমার আয়াত আর যা দিয়ে তাদের সতর্ক করা হয়েছিল, তাকে হাসি-তামাশার বিষয় বানিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Making Light of Signs",
          "bn": "নিদর্শনকে হালকা করা"
        },
        "p": [
          {
            "en": "Al-Qurtubi defines the word in one line: al-hazʾ is al-istikhfaf wa-s-sukhriya, treating something as light and scoffing at it, and points back to his comment on 2:67. There Musa (AS) tells his people that Allah commands them to slaughter a cow, and they answer: do you take us in ridicule? He replies: I seek refuge in Allah from being among the ignorant. To turn from answering someone who asks for guidance to mockery, al-Qurtubi explains, is ignorance, and prophets are free of it.",
            "bn": "কুরতুবী শব্দটির সংজ্ঞা দেন এক লাইনে: আল-হায্উ মানে আল-ইসতিখফাফ ওয়াস-সুখরিয়া, অর্থাৎ কোনো কিছুকে হালকা ভাবা আর তা নিয়ে ঠাট্টা করা। সঙ্গে ফিরিয়ে নেন ২:৬৭ আয়াতে তাঁর আগের আলোচনায়। সেখানে মূসা (আঃ) তাঁর কওমকে জানালেন, আল্লাহ তোমাদের একটি গরু যবেহ করার আদেশ দিচ্ছেন। তারা জবাব দিল: আপনি কি আমাদের নিয়ে ঠাট্টা করছেন? তিনি বললেন: আমি আল্লাহর আশ্রয় চাই, যেন অজ্ঞদের দলে না পড়ি। কুরতুবী বুঝিয়ে দেন, যে পথ জানতে চায়, তাকে উত্তর না দিয়ে উপহাসে চলে যাওয়া অজ্ঞতা, আর নবীগণ এ দোষ থেকে মুক্ত।"
          },
          {
            "en": "From that verse al-Qurtubi draws a ruling: it is evidence that mocking the religion of Allah, the religion of the Muslims and whoever must be honoured is forbidden, that doing so is ignorance, and that the one who does it deserves the threatened punishment. Then he draws a line. Joking, al-mizah, is not mockery, since the Prophet ﷺ joked, and so did the leading scholars after him. The sin is not laughter. It is contempt aimed at what God has sent.",
            "bn": "ওই আয়াত থেকে কুরতুবী একটি বিধান বের করেন। আল্লাহর দীন, মুসলমানদের দীন এবং যাদের সম্মান করা ওয়াজিব, তাদের নিয়ে উপহাস করা নিষিদ্ধ। এটা অজ্ঞতা, আর যে তা করে সে শাস্তির হুমকির যোগ্য। তারপর তিনি একটি সীমারেখা টানেন। রসিকতা, আল-মিযাহ, উপহাস নয়। নবী ﷺ রসিকতা করতেন, তাঁর পরের ইমামরাও করতেন। গুনাহটা হাসিতে নয়। গুনাহ হলো আল্লাহ যা পাঠিয়েছেন তার প্রতি অবজ্ঞা।"
          },
          {
            "en": "As-Sa'di describes the mockery by its opposite. What is owed to the signs of Allah and His messengers, he writes, is complete faith in them, reverence for them and upholding them in the fullest way. These people turned the matter on its head, so their own affair was turned on its head: they came to ruin and were overturned into the punishment. Seen this way, ridicule is not a light offence added to disbelief. It is reverence turned inside out, and the recompense mirrors the reversal.",
            "bn": "সা'দী উপহাসকে চেনান তার বিপরীত দিয়ে। তিনি লেখেন, আল্লাহর নিদর্শন ও রাসূলদের প্রাপ্য হলো তাঁদের প্রতি পূর্ণ ঈমান, তাঁদের সম্মান করা আর পুরোপুরি তাঁদের মেনে চলা। এরা ব্যাপারটাকে উল্টে দিয়েছে, তাই তাদের নিজেদের পরিণতিও উল্টে গেছে। তারা ধ্বংস হয়েছে, মুখ থুবড়ে পড়েছে আযাবের ভেতরে। এভাবে দেখলে বিদ্রূপ কুফরির সঙ্গে জোড়া কোনো ছোটখাটো দোষ নয়। এ হলো সম্মানকে উল্টো করে পরা, আর প্রতিফলও সেই উল্টে দেওয়ারই প্রতিচ্ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom Did They Mean",
          "bn": "তাঁরা কাদের কথা বলেছেন"
        },
        "p": [
          {
            "en": "Sahih al-Bukhari (4728) records a question Mus'ab put to his father, Sa'd ibn Abi Waqqas (RA): \"I asked my father, 'Was the Verse:-- Say: (O Muhammad) Shall We tell you the greatest losers in respect of their deeds? (18:103) revealed regarding Al-Haruriyya?' He said, 'No, but regarding the Jews and the Christians, for the Jews disbelieved Muhammad and the Christians disbelieved in Paradise and say that there are neither meals nor drinks therein. Al-Hururiyya are those people who break their pledge to Allah after they have confirmed that they will fulfill it,' and Sa'd used to call them Al-Fasiqin.\"",
            "bn": "সহীহ বুখারীর ৪৭২৮ নম্বরে আছে, মুসআব তাঁর পিতা সা'দ ইবন আবী ওয়াক্কাস (রাঃ)-কে জিজ্ঞেস করেছিলেন: \"আমি আমার পিতাকে জিজ্ঞেস করলাম, 'বলো, আমলের দিক থেকে সবচেয়ে বেশি ক্ষতিগ্রস্ত কারা, তোমাদের কি জানাব? (১৮:১০৩) এরা কি হারুরিয়্যা?' তিনি বললেন, 'না, এরা ইহুদি ও খ্রিস্টান। ইহুদিরা মুহাম্মাদ ﷺ-কে মিথ্যা বলেছে, আর খ্রিস্টানরা জান্নাতকে অস্বীকার করেছে এবং বলেছে, সেখানে খাবারও নেই, পানীয়ও নেই। আর হারুরিয়্যা তারা, যারা আল্লাহর সঙ্গে পাকা অঙ্গীকারের পর তা ভঙ্গ করে।' সা'দ (রাঃ) তাদের বলতেন আল-ফাসিকীন।\""
          },
          {
            "en": "Al-Bukhari placed this report in his Sahih, and it is Sa'd's own explanation, the view of a Companion, not a saying of the Prophet ﷺ. At-Tabari's chains show Sa'd answering the same question another way: in reports through Mansur, he says they are the people of the hermitages, and in one he adds that the Haruriyya are a people who swerved, so Allah made their hearts swerve. 'Ali (RA), in a report through Abu Khumaysa, said: the monks who shut themselves away in hermitages.",
            "bn": "বুখারী এ বর্ণনাটি তাঁর সহীহতে রেখেছেন। তবে এটা সা'দ (রাঃ)-এর নিজের ব্যাখ্যা, একজন সাহাবীর মত, নবী ﷺ-এর বাণী নয়। তাবারীর সনদগুলো দেখায়, একই প্রশ্নের জবাব সা'দ (রাঃ) অন্যভাবেও দিয়েছেন। মানসূরের সূত্রে বর্ণনাগুলোতে তিনি বলেন, এরা আশ্রমবাসী সন্ন্যাসীরা। একটিতে আরও বলেন, হারুরিয়্যা এমন লোক যারা বাঁকা পথে গেছে, তাই আল্লাহও তাদের অন্তর বাঁকা করে দিয়েছেন। আর আলী (রাঃ) আবূ খুমাইসার সূত্রে এক বর্ণনায় বলেছেন: তারা সেই সন্ন্যাসীরা, যারা নিজেদের আশ্রমে বন্দি করে রেখেছে।"
          },
          {
            "en": "Other reports go elsewhere. Through Zadhan, 'Ali (RA) says they are the disbelievers of the People of the Book, whose first generations were on the truth until they associated partners with their Lord and innovated in their religion, striving in falsehood while thinking themselves rightly guided. Asked by Ibn al-Kawwa', he answered in several reports: you and your companions, or, the people of Harura' are among them. Al-Qurtubi relays from Ibn 'Abbas: the disbelievers of Makkah. The Muyassar says: the idolaters of the Prophet's people and others who strayed.",
            "bn": "অন্য বর্ণনাগুলো যায় অন্য দিকে। যাযানের সূত্রে আলী (রাঃ) বলেন, এরা আহলে কিতাবের কাফিররা। তাদের প্রথম প্রজন্ম হকের উপর ছিল, পরে তারা রবের সঙ্গে শরিক করেছে, দীনে নতুন জিনিস ঢুকিয়েছে। বাতিলের পথে তারা প্রাণপণ খাটে, আর ভাবে তারা হেদায়াতের উপর আছে। ইবনুল কাওয়া জিজ্ঞেস করলে কয়েকটি বর্ণনায় আলী (রাঃ) জবাব দেন: তুমি আর তোমার সঙ্গীরা। কোনোটিতে বলেন: হারুরার লোকেরা এদেরই অন্তর্ভুক্ত। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন: মক্কার কাফিররা। মুয়াসসার বলে: নবী ﷺ-এর কওমের মুশরিকরা এবং আরও যারা সোজা পথ হারিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wider Than Any Name",
          "bn": "যেকোনো নামের চেয়ে প্রশস্ত"
        },
        "p": [
          {
            "en": "At-Tabari, after laying out these views, gives his own. What Allah meant, he says, is every person who does a deed reckoning himself right in it, obedient to Allah and pleasing Him, while by that very deed he angers Him and leaves the path of the people of faith: monks, deacons and others like them who strive hard in their error, while being, for all that, disbelievers in Allah, of whatever religion they were. His answer widens the circle, but it keeps the condition that 18:105 sets, disbelief.",
            "bn": "মতগুলো সাজিয়ে তাবারী নিজের রায় দেন। তিনি বলেন, আল্লাহ এখানে বুঝিয়েছেন প্রত্যেক সেই মানুষকে, যে কোনো আমল করে আর ভাবে সে ঠিক পথে আছে, এ কাজে সে আল্লাহর অনুগত, তাঁর পছন্দের পথে। অথচ ঠিক সেই কাজ দিয়েই সে আল্লাহকে নারাজ করছে, ঈমানদারদের পথ ছেড়ে যাচ্ছে। যেমন সন্ন্যাসী, গির্জার সহকারী আর তাদের মতো যারা গোমরাহির পথে খুব খাটে। এর সঙ্গে তারা আল্লাহকে অস্বীকারকারীও, যে ধর্মেরই হোক। তাঁর জবাব পরিধিটা বড় করে, তবে ১৮:১০৫ যে শর্ত রেখেছে, কুফরি, সেটা ধরে রাখে।"
          },
          {
            "en": "Ibn Kathir reconciles the reports. 'Ali's words mean that the verse includes the Haruriyya just as it includes the Jews, the Christians and others, not that it was revealed about any of them in particular. The verse is Makkan, he argues, revealed before the Qur'an addressed the Jews and Christians and before the Haruriyya existed at all. So it covers everyone who worships Allah in a way He does not accept, thinking himself right and his deeds accepted, while he is mistaken and his deed rejected.",
            "bn": "ইবন কাসীর বর্ণনাগুলোর মধ্যে মিল ঘটান। আলী (রাঃ)-এর কথার অর্থ, আয়াতটি হারুরিয়্যাকেও শামিল করে, যেমন শামিল করে ইহুদি, খ্রিস্টান ও অন্যদের। এর মানে এই নয় যে আয়াতটি বিশেষভাবে এদের কারও ব্যাপারে নাযিল হয়েছে। তাঁর যুক্তি, আয়াতটি মাক্কী। কুরআন তখনো ইহুদি-খ্রিস্টানদের সম্বোধন শুরু করেনি, আর হারুরিয়্যার তখন কোনো অস্তিত্বই ছিল না। তাই এটা প্রত্যেক সেই মানুষের জন্য, যে আল্লাহর ইবাদত করে এমন পথে যা তিনি কবুল করেন না। সে ভাবে সে ঠিক আছে, তার আমল কবুল হচ্ছে, অথচ সে ভুলে আছে আর তার আমল ফেরত যাচ্ছে।"
          },
          {
            "en": "Two tensions remain. At-Tabari opens his comment by saying the address is to those of the two Peoples of the Book who argued with the Prophet ﷺ, while Ibn Kathir holds that the verse came in Makkah before they were addressed. And Ibn 'Atiyya, as al-Qurtubi relays him, says each of these particular identifications is weakened by the words that follow: those are the ones who disbelieved in the signs of their Lord and the meeting with Him. Al-Qurtubi himself says the meaning here is disbelief.",
            "bn": "দুটি টানাপোড়েন থেকে যায়। তাবারী তাঁর ব্যাখ্যা শুরু করেন এই বলে যে, সম্বোধন সেই আহলে কিতাবদের প্রতি, ইহুদি ও খ্রিস্টান, যারা নবী ﷺ-এর সঙ্গে তর্ক করত। অথচ ইবন কাসীরের মতে আয়াতটি নাযিল হয়েছে মক্কায়, তাদের সম্বোধন করার আগেই। আর কুরতুবী ইবন আতিয়্যার কথা আনেন: এই নির্দিষ্ট পরিচয়গুলোর প্রতিটিকেই দুর্বল করে দেয় পরের কথা, এরাই তারা যারা রবের নিদর্শন ও তাঁর সঙ্গে সাক্ষাৎকে অস্বীকার করেছে। কুরতুবী নিজে বলেন, এখানে উদ্দেশ্য কুফরি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Label for the Living",
          "bn": "জীবিত কারও গায়ে তকমা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: people whose deeds came to nothing because they disbelieved in the signs of their Lord and the meeting with Him, and made His signs and messengers a joke. It licenses nothing against any living person or community, Jews and Christians today included. Sa'd's answer is a Companion's reading of a description; it gives no one the right to call a living Jew or Christian one of the greatest losers, to insult them, or to deal with them unjustly.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: এমন লোক, যাদের আমল নিষ্ফল হয়েছে, কারণ তারা রবের নিদর্শন ও তাঁর সঙ্গে সাক্ষাৎকে অস্বীকার করেছে, আর তাঁর নিদর্শন ও রাসূলদের নিয়ে তামাশা করেছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না, আজকের ইহুদি ও খ্রিস্টানরাও এর বাইরে নয়। সা'দ (রাঃ)-এর জবাব আয়াতে বর্ণিত বৈশিষ্ট্যগুলোর উপর একজন সাহাবীর ব্যাখ্যা। কোনো জীবিত ইহুদি বা খ্রিস্টানকে সবচেয়ে ক্ষতিগ্রস্তদের একজন বলার, তাদের অপমান করার বা তাদের সঙ্গে অন্যায় আচরণের অধিকার এটা কাউকে দেয় না।"
          },
          {
            "en": "The same holds inside the Muslim community, and here it bites harder. 'Ali's reply to Ibn al-Kawwa' was a Companion's word to a questioner in his own day, and Ibn Kathir reads it as saying the verse includes such people, not that it was revealed about them. No Muslim group, school or movement today may be branded the greatest losers on the strength of this verse, and no Muslim may brand another. Whoever uses it as a label has turned a warning about misplaced certainty into a display of his own.",
            "bn": "মুসলিম সমাজের ভেতরেও একই কথা, আর এখানে কথাটা আরও কঠিনভাবে লাগে। ইবনুল কাওয়াকে দেওয়া আলী (রাঃ)-এর জবাব ছিল তাঁর নিজের যুগের এক প্রশ্নকারীকে একজন সাহাবীর কথা। ইবন কাসীর তা পড়েন এভাবে যে, আয়াতটি এমন লোকদেরও শামিল করে, তাদের ব্যাপারে নাযিল হয়নি। আজকের কোনো মুসলিম দল, মত বা আন্দোলনকে এ আয়াতের জোরে সবচেয়ে ক্ষতিগ্রস্ত বলে দাগানো যাবে না। কোনো মুসলমানও অন্য মুসলমানকে এভাবে দাগাতে পারে না। যে এ আয়াতকে তকমা বানায়, ভুল নিশ্চয়তা নিয়ে আসা সতর্কবাণীকে সে নিজের ভুল নিশ্চয়তার প্রদর্শনী বানিয়ে ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sure, and Still Lost",
          "bn": "নিশ্চিত, তবু পথহারা"
        },
        "p": [
          {
            "en": "The sharpest words in the passage sit in 18:104: wa-hum yahsabuna annahum yuhsinuna sun'a, while they reckon they are doing well in their work. At-Tabari explains that their work was not on guidance and uprightness but on error, done otherwise than Allah commanded, while they thought that by it they were obeying Allah. He calls this among the clearest proofs against those who claimed that no one disbelieves except by setting out to disbelieve after knowing God's oneness. Feeling sincere did not save them.",
            "bn": "এ অংশের সবচেয়ে ধারালো কথাটি ১৮:১০৪ আয়াতে: ওয়া হুম ইয়াহসাবূনা আন্নাহুম ইউহসিনূনা সুন'আ, অথচ তারা ভাবছে তারা ভালো কাজই করছে। তাবারী বুঝিয়ে দেন, তাদের আমল হেদায়াত ও সঠিকতার উপর ছিল না, ছিল গোমরাহির উপর। আল্লাহ যা আদেশ করেছেন, তা বাদ দিয়ে অন্যভাবে করা। অথচ তারা ভাবত, এভাবে তারা আল্লাহর আনুগত্য করছে। তাবারীর মতে, যারা দাবি করে যে আল্লাহর একত্ব জেনে ইচ্ছা করে অস্বীকার না করলে কেউ কাফির হয় না, তাদের বিরুদ্ধে এটা সবচেয়ে স্পষ্ট প্রমাণগুলোর একটি। মনের আন্তরিকতা তাদের বাঁচাতে পারেনি।"
          },
          {
            "en": "At-Tabari and al-Baghawi give the loss a trader's picture. The greatest losers are those who wore themselves out hoping for gain and reaped ruin instead, like a man who buys goods hoping to profit and loses on the bargain. Ibn Kathir says on 18:104 that their deeds were void, not on a law Allah had laid down and accepts, while they believed they stood on something. As-Sa'di adds a question: if even the deeds they thought good were wiped away, what of the deeds they knew were false?",
            "bn": "তাবারী ও বাগাভী এ ক্ষতির ছবি আঁকেন ব্যবসায়ীর উপমায়। সবচেয়ে ক্ষতিগ্রস্ত তারা, যারা লাভের আশায় খেটে খেটে ক্লান্ত হয়েছে, অথচ পেয়েছে ধ্বংস। যেন কেউ লাভের আশায় মাল কিনে পুরো সওদাতেই লোকসান গুনল। ইবন কাসীর ১৮:১০৪ আয়াতে বলেন, তাদের আমল ছিল বাতিল, আল্লাহর দেওয়া এবং তাঁর কবুল করা শরীয়তের উপর নয়। অথচ তারা বিশ্বাস করত তারা কোনো কিছুর উপর দাঁড়িয়ে আছে। সা'দী একটি প্রশ্ন জুড়ে দেন: যে আমলকে তারা ভালো ভেবেছে তা-ই যদি মুছে যায়, তবে যে আমলকে তারা নিজেরাই বাতিল বলে জানত, তার কী হবে?"
          },
          {
            "en": "Al-Qurtubi draws the general point on 18:103: the verse shows that some people do a deed thinking they are doing good while their effort has already been voided. What voids an effort, he says, is either corrupt belief or showing off, al-mura'a, and what is meant here is disbelief. The second cause is taken up where the surah ends, in 18:110. Here it is enough to see that a deed can be lost from either side: what a person believes, and whom they work for.",
            "bn": "কুরতুবী ১৮:১০৩ আয়াতে সাধারণ শিক্ষাটা বের করেন। আয়াতটি দেখায়, কিছু মানুষ আমল করে আর ভাবে ভালো করছে, অথচ তাদের চেষ্টা ততক্ষণে বাতিল হয়ে গেছে। তিনি বলেন, চেষ্টা বাতিল হয় দুই কারণে: হয় আকীদার বিকৃতি, নয়তো লোক দেখানো, আল-মুরাআ। আর এখানে উদ্দেশ্য কুফরি। দ্বিতীয় কারণটির আলোচনা আসে সূরার শেষে, ১৮:১১০ আয়াতে। এখানে এটুকু দেখাই যথেষ্ট যে আমল হারাতে পারে দুই দিক থেকে: মানুষ কী বিশ্বাস করে, আর কার জন্য খাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding the Mirror Up",
          "bn": "আয়না নিজের দিকে"
        },
        "p": [
          {
            "en": "The verse's strongest pull is inward. Its losers are marked not by idleness but by untested certainty: they reckon they are doing well. So the useful question is not who they were but whether my own confidence has ever been checked. Do I hold a practice because the Qur'an and the Sunnah teach it, or because I grew up with it and the people around me do it? Do I ask those with knowledge, and accept an answer I did not want? Busy hands are not proof of a heavy scale.",
            "bn": "এ আয়াতের সবচেয়ে জোরালো টান ভেতরের দিকে। এর ক্ষতিগ্রস্তদের চেনা যায় অলসতা দিয়ে নয়, যাচাই না করা নিশ্চয়তা দিয়ে: তারা ভাবে ভালো করছে। তাই কাজের প্রশ্ন এটা নয় যে তারা কারা ছিল। প্রশ্ন হলো, আমার নিজের ভরসা কি কখনো যাচাই হয়েছে? কোনো আমল কি আমি ধরে রাখি কুরআন ও সুন্নাহ তা শেখায় বলে, নাকি ছোটবেলা থেকে দেখে আসছি আর আশপাশের সবাই করে বলে? আমি কি জানা মানুষদের জিজ্ঞেস করি, আর এমন উত্তর মেনে নিই যা শুনতে চাইনি? হাত ব্যস্ত থাকা মানেই মীযান ভারী হওয়া নয়।"
          },
          {
            "en": "The second charge asks for the same honesty. Mockery rarely announces itself; it lives in the joke that makes light of a verse, a ruling or a prophet, and in the laugh that goes along. Then the very next verse, 18:107, opens another door: those who believe and do righteous deeds have the Gardens of Firdaws as a nuzul, the same word 18:102 used for the Hell prepared for the disbelievers. As-Sa'di notes the turn: having shown the end of the disbelievers and their deeds, He shows the deeds of the believers and their end.",
            "bn": "দ্বিতীয় অভিযোগও একই সততা চায়। উপহাস সাধারণত ঢাক পিটিয়ে আসে না। সে থাকে সেই রসিকতায়, যা কোনো আয়াত, বিধান বা নবীকে হালকা করে দেয়, আর সেই হাসিতে, যা তাতে তাল মেলায়। তারপর ঠিক পরের আয়াত, ১৮:১০৭, আরেকটি দরজা খোলে: যারা ঈমান আনে আর নেক আমল করে, তাদের আপ্যায়নের জন্য আছে ফিরদাউসের বাগান। নুযুল শব্দটিই ১৮:১০২ আয়াতে এসেছিল কাফিরদের জন্য প্রস্তুত জাহান্নামের বেলায়। সা'দী এই মোড়টা দেখিয়ে দেন: কাফিরদের পরিণতি আর তাদের আমলের কথা বলার পর আল্লাহ বলেন মুমিনদের আমল আর তাদের পরিণতির কথা।"
          }
        ]
      }
    ]
  },
  "18:109-110": {
    "sections": [
      {
        "h": {
          "en": "Ink for My Lord's Words",
          "bn": "রবের কালিমা লেখার কালি"
        },
        "p": [
          {
            "en": "Surah al-Kahf ends with two verses, each opening with qul, say, addressed to the Prophet ﷺ. Just before them, 18:107 and 18:108 promise those who believe and do righteous deeds the Gardens of al-Firdaws as a lodging, where they abide with no wish to move. At-Tabari, in text filed with 18:109, calls al-Firdaws the hill of Paradise, its middle and its best. Ma'arif al-Qur'an explains the missing wish to move: beside the bliss of Paradise, everything known in this world will seem trifling.",
            "bn": "সূরা আল-কাহফ শেষ হয়েছে দুটি আয়াতে, আর দুটিই শুরু হয় ‘কুল’ দিয়ে: নবী ﷺ-কে বলা হচ্ছে, বলুন। ঠিক আগে ১৮:১০৭ ও ১৮:১০৮ আয়াতে যারা ঈমান এনেছে ও নেক আমল করেছে, তাদের আপ্যায়নের জন্য আছে ফিরদাউসের বাগান। সেখানে তারা চিরকাল থাকবে, অন্য কোথাও সরে যেতে চাইবে না। ১৮:১০৯-এর ঘরে রাখা লেখায় তাবারী বলেন, ফিরদাউস জান্নাতের উঁচু টিলা, তার মাঝখান আর তার সেরা অংশ। কেন কেউ সরে যেতে চাইবে না, মাআরিফুল কুরআন তা খুলে বলে: জান্নাতের নেয়ামতের সামনে দুনিয়ায় দেখা সবকিছুই তুচ্ছ মনে হবে।"
          },
          {
            "en": "Then the image: qul law kana-l-bahru midadan li-kalimati rabbi la-nafida-l-bahru qabla an tanfada kalimatu rabbi wa law ji'na bi-mithlihi madada. Say: if the sea were ink for the words of my Lord, the sea would run out before the words of my Lord ran out, even if We brought its like as a supply. At-Tabari and Ibn Kathir supply the pen: the sea is ink for the pen that writes. Madad, at-Tabari explains, is increase; Ibn Kathir unfolds it as another sea, then another, and so on, and still the words of Allah would not run out.",
            "bn": "তারপর আসে ছবিটা: কুল লাও কানাল বাহরু মিদাদাল লি-কালিমাতি রাব্বী লানাফিদাল বাহরু কাবলা আন তানফাদা কালিমাতু রাব্বী ওয়া লাও জি'না বিমিসলিহী মাদাদা। বলুন, আমার রবের কালিমা লেখার জন্য সমুদ্র যদি কালি হতো, তবে আমার রবের কালিমা ফুরানোর আগেই সমুদ্র ফুরিয়ে যেত, যদিও তার মতো আরেকটা এনে আমি জোগান দিই। তাবারী ও ইবন কাসীর এখানে কলমটা জুড়ে দেন: সমুদ্র হবে লেখার কলমের কালি। তাবারীর ব্যাখ্যায় মাদাদ মানে বাড়তি। ইবন কাসীর সেটা খুলে বলেন: আরেক সমুদ্র, তারপর আরেক, এভাবে চলতেই থাকুক, তবুও আল্লাহর কালিমা ফুরাবে না।"
          },
          {
            "en": "Ibn Kathir, al-Baghawi, al-Qurtubi and as-Sa'di all set beside this verse its counterpart in 31:27: and if all the trees on earth were pens, and the sea, with seven seas after it to replenish it, the words of Allah would not run out. As-Sa'di folds that picture into 18:109 itself. The trees of the world, from towns, wilderness and seas, become pens; the sea is spent and the pens are broken before the words of my Lord are spent. That, he says, is something vast that no one can encompass.",
            "bn": "ইবন কাসীর, বাগাভী, কুরতুবী ও সা'দী চারজনই এ আয়াতের পাশে রাখেন ৩১:২৭ আয়াতকে: পৃথিবীর সব গাছ যদি কলম হতো, আর সমুদ্রের পরে আরও সাতটি সমুদ্র এসে তাকে জোগান দিত, তবুও আল্লাহর কালিমা শেষ হতো না। সা'দী সেই ছবিকে ১৮:১০৯-এর ভেতরেই মিশিয়ে নেন। জনপদ, প্রান্তর আর সাগরের, দুনিয়ার সব গাছ হয়ে যায় কলম। তারপর আমার রবের কালিমা ফুরানোর আগেই সমুদ্র শেষ হয়, কলমগুলো ভেঙে যায়। তাঁর ভাষায়, এ এমন বিশাল ব্যাপার, যা কেউ বেষ্টন করতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What His Words Are",
          "bn": "রবের কালিমা বলতে কী"
        },
        "p": [
          {
            "en": "The commentators gloss kalimat rabbi in several ways, and the spread is worth keeping. Ibn Kathir reads them as the words of Allah, His wisdom and His signs that point to Him. Qatada, in at-Tabari, says the sea would run dry before the words of Allah and His wisdom ran out. Al-Baghawi glosses them as His knowledge and His wisdom. The Muyassar gathers several: Allah's speech, drawn from His knowledge and wisdom, and what He revealed to His angels and messengers; it adds that the verse affirms speech as a real attribute of Allah, as befits His majesty.",
            "bn": "‘কালিমাতু রাব্বী’-র অর্থ তাফসীরকারেরা একভাবে বলেননি, আর মতগুলোর এই বিস্তারটুকুই রেখে দেওয়ার মতো। ইবন কাসীরের কাছে এ হলো আল্লাহর কালিমা, তাঁর হিকমত, আর তাঁর দিকে পথ দেখানো নিদর্শনগুলো। তাবারী কাতাদার কথা আনেন: আল্লাহর কালিমা ও হিকমত ফুরানোর আগেই সমুদ্রের পানি শেষ হয়ে যেত। বাগাভী বলেন, এ তাঁর জ্ঞান ও হিকমত। মুয়াসসার কয়েকটিকে এক জায়গায় আনে: আল্লাহর কালাম, যা তাঁর জ্ঞান ও হিকমত থেকে আসে, আর যা তিনি ফেরেশতা ও রাসূলদের কাছে ওহি করেছেন। সঙ্গে বলে, আয়াতটি প্রমাণ করে কালাম আল্লাহর প্রকৃত গুণ, যেমনটা তাঁর মহিমার উপযুক্ত।"
          },
          {
            "en": "Al-Qurtubi records a wider range. Ibn Abbas, he reports, said the words of my Lord are the admonitions of my Lord. Others took them as His eternal speech, which has no limit or end; it is one, but may be named in the plural for the many benefits it holds, and to magnify it. Others read the verse as saying that the expressions and indications pointing to the meanings of His speech would never run out. As-Suddi narrowed it to the descriptions of Paradise, and Ikrimah to the reward of whoever says la ilaha illa Allah.",
            "bn": "কুরতুবী আরও বড় পরিসর তুলে ধরেন। তাঁর বর্ণনায় ইবন আব্বাস (রাঃ) বলেছেন, আমার রবের কালিমা মানে আমার রবের উপদেশমালা। কেউ কেউ বুঝেছেন তাঁর অনাদি কালাম, যার কোনো সীমা বা শেষ নেই। কালাম একটিই, তবু তাতে যে অজস্র কল্যাণ আছে তার জন্য, আর মর্যাদা বোঝাতে, বহুবচনে বলা চলে। আরেক দলের মতে কথাটা হলো, তাঁর কালামের অর্থ বোঝায় এমন শব্দ আর ইঙ্গিত কখনো ফুরাবে না। সুদ্দী একে সীমিত করেছেন জান্নাতের বর্ণনায়, আর ইকরিমা লা ইলাহা ইল্লাল্লাহ যে বলে তার সওয়াবে।"
          },
          {
            "en": "As-Sa'di explains why the image works and where it stops. It brings a meaning close to minds: seas and trees are created, and all created things come to an end, while the speech of Allah is one of His attributes, uncreated, with neither limit nor end. Ibn Kathir quotes ar-Rabi' ibn Anas: the knowledge of all servants beside the knowledge of Allah is like a drop beside the water of all the seas. As-Sa'di's picture is smaller still: all creation's knowledge gathered would be less than what a sparrow takes in its beak at the sea's edge.",
            "bn": "ছবিটা কেন কাজ করে, আর কোথায় গিয়ে থামে, সা'দী তা বুঝিয়ে দেন। এ হলো অর্থটাকে মনের কাছাকাছি আনা। সমুদ্র আর গাছ সৃষ্ট, আর সৃষ্ট সবকিছুরই শেষ আছে। কিন্তু আল্লাহর কালাম তাঁর গুণাবলির একটি; তাঁর গুণ সৃষ্ট নয়, তার কোনো সীমা বা শেষ নেই। ইবন কাসীর রবী' ইবন আনাসের কথা আনেন: সব বান্দার জ্ঞান আল্লাহর জ্ঞানের পাশে যেন সব সমুদ্রের পানির পাশে এক ফোঁটা। সা'দীর ছবিটা আরও ছোট: সৃষ্টিকুলের সব জ্ঞান একত্র করলেও তা হবে সমুদ্রের কিনারে বসা চড়ুই ঠোঁটে যতটুকু পানি তোলে, তার চেয়েও কম।"
          }
        ]
      },
      {
        "h": {
          "en": "The Boast Behind the Verse",
          "bn": "যে দাবির জবাবে নাযিল"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both report from Ibn Abbas an occasion for the verse. In al-Qurtubi's form, when the Prophet ﷺ told the Jews they had been given of knowledge only a little, words found in 17:85, they replied: how so, when we were given the Torah, and whoever is given the Torah has been given much good? In al-Baghawi's, they said: you claim we were given wisdom, and your book says whoever is given wisdom has been given much good, as 2:269 has it, yet you say we were given only a little knowledge. Then this verse came down.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ) থেকে আয়াতটির একটি শানে নুযূল বর্ণনা করেন। কুরতুবীর রূপে, নবী ﷺ যখন ইহুদিদের বললেন যে তাদের জ্ঞান দেওয়া হয়েছে সামান্যই, যে কথা ১৭:৮৫ আয়াতে আছে, তারা জবাব দিল: তা কী করে? আমাদের তো তাওরাত দেওয়া হয়েছে, আর যাকে তাওরাত দেওয়া হয়েছে সে তো বিপুল কল্যাণ পেয়েছে! বাগাভীর রূপে তারা বলল: আপনি দাবি করেন আমাদের হিকমত দেওয়া হয়েছে, আর আপনার কিতাবেই আছে, যাকে হিকমত দেওয়া হয় সে বিপুল কল্যাণ পায় (২:২৬৯)। অথচ আপনিই বলেন আমাদের জ্ঞান সামান্য। তখন এ আয়াত নাযিল হয়।"
          },
          {
            "en": "Al-Qurtubi adds a second form under it is said: the Jews told the Prophet ﷺ he had been given wisdom and so much good, then asked how he could claim no knowledge of the spirit. The reply, he says, amounts to this: even if I was given the Qur'an and you the Torah, beside the words of Allah it is little. These are the commentators' reports. On the wording, al-Qurtubi and al-Baghawi note that Hamza and al-Kisa'i read yanfada, with ya, because the verb comes first; al-Qurtubi also records midadan, ink, in place of madadan in the codex of Ubayy.",
            "bn": "কুরতুবী ‘বলা হয়’ বলে আরেকটি রূপও আনেন। ইহুদিরা নবী ﷺ-কে বলল, আপনাকে হিকমত দেওয়া হয়েছে, আর হিকমত যে পায় সে বিপুল কল্যাণ পায়; তবু আপনি দাবি করেন রূহ সম্পর্কে আপনার জ্ঞান নেই? তাঁর মতে জবাবের মর্ম এই: আমাকে কুরআন আর তোমাদের তাওরাত দেওয়া হলেও আল্লাহর কালিমার তুলনায় তা সামান্য। এগুলো তাফসীরকারদের বর্ণনা। পাঠের প্রশ্নে কুরতুবী ও বাগাভী জানান, ক্রিয়াটি আগে আসায় হামযা ও কিসাঈ পড়েছেন ‘ইয়ানফাদা’, ইয়া দিয়ে। কুরতুবী আরও জানান, উবাই (রাঃ)-এর মুসহাফে শেষ শব্দটি ‘মাদাদা’ নয়, ‘মিদাদা’, অর্থাৎ কালি।"
          }
        ]
      },
      {
        "h": {
          "en": "Only a Man Like You",
          "bn": "তোমাদেরই মতো একজন মানুষ"
        },
        "p": [
          {
            "en": "The last verse opens with a second qul: qul innama ana basharun mithlukum yuha ilayya annama ilahukum ilahun wahid. Say: I am only a human being like you; it is revealed to me that your god is one God. At-Tabari, Ibn Kathir and the Muyassar name the first audience as the idolaters who denied his message. At-Tabari paraphrases: a man like you, of the children of Adam, with no knowledge except what Allah has taught me. Al-Qurtubi ties it to the verse before: I know only what Allah teaches me, and the knowledge of Allah cannot be counted.",
            "bn": "শেষ আয়াতটি শুরু হয় দ্বিতীয় ‘কুল’ দিয়ে: কুল ইন্নামা আনা বাশারুম মিসলুকুম ইউহা ইলাইয়া আন্নামা ইলাহুকুম ইলাহুওঁ ওয়াহিদ। বলুন, আমি তো তোমাদেরই মতো একজন মানুষ, আমার কাছে ওহি আসে যে তোমাদের ইলাহ একজনই ইলাহ। তাবারী, ইবন কাসীর ও মুয়াসসারের মতে প্রথম শ্রোতা ছিল সেই মুশরিকরা, যারা তাঁর রিসালাত অস্বীকার করেছিল। তাবারীর ভাষ্যে কথাটা এমন: আমি আদমসন্তান, তোমাদের মতোই মানুষ; আল্লাহ যা শিখিয়েছেন তার বাইরে আমার কোনো জ্ঞান নেই। কুরতুবী একে আগের আয়াতের সঙ্গে জোড়েন: আল্লাহ যা জানান কেবল তা-ই জানি, আর আল্লাহর জ্ঞান গুনে শেষ করা যায় না।"
          },
          {
            "en": "As-Sa'di lists what like you rules out: I am not a god, I have no share in the dominion, no knowledge of the unseen, and the treasuries of Allah are not with me; I am one of my Lord's servants, set above you by the revelation. Al-Baghawi reports from Ibn Abbas that Allah taught His Messenger humility here, so that he would not exalt himself over creation. Ibn Kathir hears a challenge too: whoever says I lie, let him bring the like of it, for I knew nothing of the companions of the Cave or of Dhul-Qarnayn except what Allah showed me.",
            "bn": "‘তোমাদের মতো’ কথাটা কী কী নাকচ করে, সা'দী তা গুনে দেখান: আমি ইলাহ নই, রাজত্বে আমার কোনো অংশ নেই, গায়েবের জ্ঞান নেই, আল্লাহর ভাণ্ডারও আমার কাছে নেই; আমি আমার রবের বান্দাদের একজন। তোমাদের উপর আমার শ্রেষ্ঠত্ব ওহির কারণে। বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আল্লাহ এখানে তাঁর রাসূলকে বিনয় শিখিয়েছেন, যাতে তিনি সৃষ্টির সামনে গর্ব না করেন। ইবন কাসীর এতে একটা চ্যালেঞ্জও শোনেন: যে বলে আমি মিথ্যাবাদী, সে এর মতো কিছু এনে দেখাক। গুহাবাসী বা যুলকারনাইনের কথা আল্লাহ না জানালে আমি কিছুই জানতাম না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hoping and Fearing the Meeting",
          "bn": "সাক্ষাতের আশা ও ভয়"
        },
        "p": [
          {
            "en": "Then the conclusion: fa-man kana yarju liqa'a rabbihi fal-ya'mal 'amalan salihan wa la yushrik bi-'ibadati rabbihi ahada. So whoever hopes to meet his Lord, let him do righteous work and associate no one in the worship of his Lord. The verb yarju is read two ways. At-Tabari glosses it as whoever fears his Lord on the day he meets Him, is mindful of Him over his sins, and hopes for His reward for obeying Him. He cites Sa'id ibn Jubayr: the meeting hoped for is the reward of his Lord.",
            "bn": "তারপর উপসংহার: ফামান কানা ইয়ারজূ লিকাআ রাব্বিহী ফালইয়া'মাল 'আমালান সালিহাওঁ ওয়ালা ইউশরিক বি'ইবাদাতি রাব্বিহী আহাদা। কাজেই যে তার রবের সাক্ষাৎ আশা করে, সে যেন নেক আমল করে, আর তার রবের ইবাদতে কাউকে শরীক না করে। ‘ইয়ারজূ’ ক্রিয়াটি দুইভাবে বোঝা হয়েছে। তাবারীর ব্যাখ্যায় এর মানে: যে সাক্ষাতের দিনে তার রবকে ভয় করে, গুনাহের ব্যাপারে তাঁকে মনে রেখে চলে, আর আনুগত্যের জন্য তাঁর সওয়াব আশা করে। তিনি সাঈদ ইবন জুবাইরের কথা আনেন: যে সাক্ষাতের আশা, তা আসলে রবের সওয়াবের আশা।"
          },
          {
            "en": "Al-Baghawi states the double sense outright: yarju means fears the return to Him, and it is said, hopes to see his Lord; raja', he explains, carries both fear and hope. Al-Qurtubi joins them: he hopes to see Him and for His reward, and fears His punishment. The Muyassar does the same, and Ibn Kathir keeps to reward and good recompense. The surah has just named, in 18:105, those who disbelieved in the meeting with their Lord; its last line tells whoever hopes for it what to do.",
            "bn": "বাগাভী দুটি অর্থই সরাসরি বলেন: ইয়ারজূ মানে তাঁর কাছে ফিরে যাওয়ার ভয় করে; আবার বলা হয়, রবের দর্শনের আশা রাখে। তাঁর ব্যাখ্যা, ‘রাজা’ শব্দে ভয় ও আশা দুটিই থাকে। কুরতুবী দুটিকে এক করেন: সে তাঁর দর্শন ও সওয়াবের আশা রাখে, আর তাঁর শাস্তিকে ভয় করে। মুয়াসসারও তা-ই বলে, আর ইবন কাসীর থাকেন সওয়াব ও উত্তম প্রতিদানের অর্থে। সূরাটি একটু আগে ১৮:১০৫ আয়াতে বলেছে তাদের কথা, যারা রবের সাক্ষাৎ অস্বীকার করেছে। শেষ বাক্য বলে দেয়, যে সেই সাক্ষাতের আশা রাখে, তার কী করণীয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Pillars of an Accepted Deed",
          "bn": "কবুল আমলের দুই খুঁটি"
        },
        "p": [
          {
            "en": "Ibn Kathir draws a rule from the two commands. Righteous work is what agrees with the law of Allah; associating no one means seeking the face of Allah alone. These, he writes, are the two pillars of an accepted deed: it must be sincere for Allah and correct according to the law of His Messenger ﷺ. The Muyassar and as-Sa'di gloss righteous work the same way, as-Sa'di adding the obligatory and the recommended. He names the pair ikhlas and mutaba'a, sincerity and following: whoever joins them attains what he hopes for.",
            "bn": "দুই আদেশ থেকে ইবন কাসীর একটি নীতি বের করেন। নেক আমল তা-ই, যা আল্লাহর শরীয়তের সঙ্গে মেলে; আর কাউকে শরীক না করা মানে শুধু আল্লাহর সন্তুষ্টি চাওয়া। তাঁর ভাষায়, এ দুটিই কবুল আমলের দুই রুকন: আমল হতে হবে আল্লাহর জন্য খাঁটি, আর তাঁর রাসূল ﷺ-এর শরীয়ত অনুযায়ী সঠিক। মুয়াসসার ও সা'দীও নেক আমলের মানে করেন শরীয়তের সঙ্গে মিল; সা'দী এর ভেতরে ফরজ ও মুস্তাহাব দুটিই ধরেন। জোড়াটির নাম তিনি দেন ইখলাস ও মুতাবাআ, অর্থাৎ খাঁটি নিয়ত আর অনুসরণ। যে দুটিকে একসঙ্গে ধরে, সে-ই পায় যা সে আশা করে।"
          },
          {
            "en": "At-Tabari reads the commands without dividing them into form and intention. Let him do righteous work, he explains, means let him make his worship sincerely for Allah and single Him out as Lord. A person gives Him a partner in worship, he says, when he shows off with a deed that is outwardly for Allah while meaning someone else by it; Sufyan, in a report he cites, glosses the clause as not to show off. Al-Qurtubi quotes al-Mawardi: all the commentators took the clause that way.",
            "bn": "তাবারী আদেশ দুটিকে বাইরের রূপ আর ভেতরের নিয়তে ভাগ করেন না। তাঁর ব্যাখ্যায় ‘নেক আমল করুক’ মানে ইবাদত খাঁটিভাবে আল্লাহর জন্য করুক, রব হিসেবে তাঁকেই একক মানুক। তিনি বলেন, মানুষ ইবাদতে তাঁর শরীক বানায় তখনই, যখন বাইরে থেকে আল্লাহর জন্য মনে হওয়া আমল দিয়ে লোক দেখায়, অথচ ভেতরে চায় অন্য কাউকে। তাঁর আনা এক বর্ণনায় সুফিয়ান এ অংশের মানে করেন: লোক না দেখাক। কুরতুবী মাওয়ার্দীর কথা উদ্ধৃত করেন: সব তাফসীরকার এ অংশ এভাবেই বুঝেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wanting to Be Seen",
          "bn": "যে চাইত লোকে দেখুক"
        },
        "p": [
          {
            "en": "The commentators attach an occasion to this clause, in several forms. At-Tabari and Ibn Kathir report from Tawus that a man said, in Ibn Kathir's wording: Messenger of Allah, I take my stand in battle seeking the face of Allah, and I love for my position to be seen. Ibn Kathir adds that the Prophet ﷺ gave no reply until this verse came down, and notes that Mujahid and others also transmitted it without naming a Companion. Al-Qurtubi reports from Ibn Abbas that it came down about Jundub ibn Zuhayr al-Amiri.",
            "bn": "এই শেষ অংশের সঙ্গে তাফসীরকারেরা একটি শানে নুযূল জুড়ে দেন, কয়েকটি রূপে। তাবারী ও ইবন কাসীর তাউস থেকে বর্ণনা করেন, এক লোক বলল (ইবন কাসীরের শব্দে): হে আল্লাহর রাসূল, আমি আল্লাহর সন্তুষ্টি চেয়ে যুদ্ধের ময়দানে দাঁড়াই, আবার চাই লোকে আমার অবস্থানটা দেখুক। ইবন কাসীর যোগ করেন, নবী ﷺ কোনো উত্তর দেননি, যতক্ষণ না এ আয়াত নাযিল হয়। তিনি জানান, মুজাহিদসহ আরও কয়েকজনও এটি কোনো সাহাবীর নাম ছাড়া বর্ণনা করেছেন। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন, আয়াতটি নাযিল হয় জুনদুব ইবন যুহাইর আল-আমিরী সম্পর্কে।"
          },
          {
            "en": "In al-Qurtubi's account Jundub said he did deeds for Allah but was pleased when they were seen, and the Prophet ﷺ answered that Allah is good and accepts only the good, and does not accept what has been shared. Al-Qurtubi's verdict on the reports: all of them are meant, and the verse covers them and every other deed. Ma'arif al-Qur'an cites an Ibn Abbas report about a fighter who wanted his bravery noticed, which it says al-Hakim declared sound by the standard of al-Bukhari and Muslim, and concludes that the shirk here is the hidden shirk of showing off.",
            "bn": "কুরতুবীর বর্ণনায় জুনদুব বলেছিলেন, তিনি আল্লাহর জন্য আমল করেন, তবে কেউ দেখে ফেললে খুশি হন। নবী ﷺ জবাব দিলেন: আল্লাহ পবিত্র, পবিত্র ছাড়া কিছু কবুল করেন না, আর যাতে অংশীদারি মেশানো হয়েছে তা-ও কবুল করেন না। বর্ণনাগুলো নিয়ে কুরতুবীর রায়: সবগুলোই উদ্দেশ্য, আয়াত এগুলোসহ সব আমলকেই ধরে। মাআরিফুল কুরআন ইবন আব্বাস (রাঃ) থেকে এক যোদ্ধার কথা আনে, যে চাইত লোকে তার বীরত্ব চিনুক। মাআরিফের ভাষ্যে হাকিম এটিকে বুখারী ও মুসলিমের শর্তে সহীহ বলেছেন। এ থেকে তার সিদ্ধান্ত: এখানে নিষিদ্ধ শিরক হলো লোক দেখানোর গোপন শিরক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Partner Allah Leaves",
          "bn": "যে শরীককে আল্লাহ ছেড়ে দেন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an cites from Muslim the hadith qudsi of Abu Hurayrah, which al-Baghawi also gives through his own chain. In Muslim's wording (Sahih Muslim 2985), the Messenger of Allah ﷺ said: Allah, Blessed and Exalted, said: I am the most free of partners from association; whoever does a deed in which he associates another with Me, I leave him and his association. Al-Baghawi adds, through Sufyan from Salamah from Jundub, a hadith al-Bukhari records by that route (Sahih al-Bukhari 6499): whoever seeks a hearing, Allah will make him heard; whoever shows off, Allah will show him up.",
            "bn": "মাআরিফুল কুরআন মুসলিম থেকে আবু হুরাইরা (রাঃ)-এর একটি হাদিসে কুদসী আনে, বাগাভীও যা নিজের সনদে বর্ণনা করেন। মুসলিমের ভাষ্যে (সহীহ মুসলিম ২৯৮৫) রাসূলুল্লাহ ﷺ বলেন: আল্লাহ তাবারাকা ওয়া তাআলা বলেছেন, শরীকদের মধ্যে আমিই শিরক থেকে সবচেয়ে বেশি অমুখাপেক্ষী। যে এমন আমল করে, যাতে আমার সঙ্গে অন্য কাউকে শরীক করে, আমি তাকে ও তার শিরককে ছেড়ে দিই। বাগাভী সুফিয়ান, সালামা ও জুনদুব (রাঃ)-এর সূত্রে আরেকটি হাদিস আনেন, বুখারী একই সূত্রে যা বর্ণনা করেছেন (সহীহ বুখারী ৬৪৯৯): যে লোককে শোনাতে চায়, আল্লাহ তাকে শুনিয়ে দেবেন; যে লোক দেখায়, আল্লাহ তাকে দেখিয়ে দেবেন।"
          },
          {
            "en": "Ibn Kathir and Ma'arif both cite from Ahmad's Musnad the hadith of Mahmud ibn Labid calling showing off the lesser shirk; it stands here as their citation, since Ahmad's text could not be checked. Ma'arif also guards against overreach. In Sahih Muslim (2642), Abu Dharr reports: it was said to the Messenger of Allah ﷺ, what do you think of a man who does a good deed and people praise him for it? He said: that is the believer's glad tidings, given in advance. Unsought praise, Ma'arif explains after Tafsir Mazhari, is not riya'.",
            "bn": "ইবন কাসীর ও মাআরিফ দুজনেই আহমাদের মুসনাদ থেকে মাহমুদ ইবন লাবীদ (রাঃ)-এর হাদিস উদ্ধৃত করেন, যেখানে লোক দেখানোকে বলা হয়েছে ছোট শিরক। আহমাদের মূল পাঠ মিলিয়ে দেখা যায়নি, তাই এটি এখানে তাঁদের উদ্ধৃতি হিসেবেই রইল। মাআরিফ বাড়াবাড়ির বিরুদ্ধেও সতর্ক করে। সহীহ মুসলিমে (২৬৪২) আবু যার (রাঃ) বলেন: রাসূলুল্লাহ ﷺ-কে জিজ্ঞেস করা হলো, কেউ ভালো কাজ করে আর লোকে তার প্রশংসা করে, এ ব্যাপারে আপনার কী মত? তিনি বললেন: এ মুমিনের আগাম সুসংবাদ। তাফসীরে মাযহারীর বরাতে মাআরিফ বোঝায়, না চাইতে আসা প্রশংসা রিয়া নয়।"
          },
          {
            "en": "Al-Qurtubi quotes al-Hasan: part of sincerity is to love that your good deeds stay hidden and not to love that your bad ones do, and if Allah reveals your good, to say it is His grace, not your doing. He ends al-Kahf with at-Turtushi's counsel, through Ibn al-Arabi: do not let the years go in contending with rivals and keeping company with friends, for Allah sealed the exposition with this verse. Ibn Kathir calls Mu'awiya's report that it was the last verse revealed problematic, al-Kahf being Meccan, and suggests he meant nothing later abrogated it.",
            "bn": "কুরতুবী হাসান বসরীর কথা আনেন: ইখলাসের অংশ হলো নিজের নেক কাজ গোপন থাকুক এটা ভালোবাসা, অথচ গুনাহ গোপন থাকুক এটা না চাওয়া। আর আল্লাহ যদি আপনার নেক কাজ প্রকাশ করে দেন, তবে বলা: এ তোমারই অনুগ্রহ, আমার কৃতিত্ব নয়। সূরা কাহফের তাফসীর তিনি শেষ করেন ইবনুল আরাবীর সূত্রে তুরতূশীর উপদেশ দিয়ে: প্রতিদ্বন্দ্বীর সঙ্গে লড়াই আর বন্ধুদের সঙ্গে মেলামেশায় জীবনের সময় ফুরিয়ে যেতে দেবেন না; আল্লাহ তো তাঁর বর্ণনা শেষ করেছেন এই আয়াত দিয়েই। মুআবিয়া (রাঃ)-এর উক্তি, এটিই সর্বশেষ নাযিল হওয়া আয়াত, ইবন কাসীরের মতে জটিল, কারণ কাহফ মক্কী সূরা। তাঁর ধারণা, মুআবিয়া (রাঃ) বোঝাতে চেয়েছিলেন, পরে এমন কিছু নাযিল হয়নি যা একে রহিত করে।"
          }
        ]
      }
    ]
  }
});
